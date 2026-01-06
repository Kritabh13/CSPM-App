// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const {
  S3Client,
  ListBucketsCommand,
  GetBucketAclCommand,
  GetPublicAccessBlockCommand,
  GetBucketPolicyCommand
} = require('@aws-sdk/client-s3');
const { EC2Client, DescribeSecurityGroupsCommand } = require('@aws-sdk/client-ec2');

const simulatedFindings = require('./awsFindings'); // <-- new

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const REGION = process.env.AWS_REGION || 'us-east-1';

// AWS clients
const s3 = new S3Client({ region: REGION });
const ec2 = new EC2Client({ region: REGION });

// ----------------------
// In-memory store
let scanSummary = {
  totalScans: 0,
  issuesFound: 0,
  highRisk: 0,
  resources: 0
};

let reports = [];

// ----------------------
// Helpers for simulation
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getRandomSimulatedFindings(count = 10) {
  return shuffle(simulatedFindings).slice(0, count);
}

function mapFindingToIssue(finding) {
  return {
    // CSPM fields
    id: finding.id,
    title: finding.title,
    severity: finding.severity,
    category: finding.category,
    description: finding.description,
    recommendation: finding.recommendation,
    resource: finding.resource || null,

    // Legacy fields (so existing UI keeps working)
    resourceType: finding.category,
    issue: finding.title,
    details: {}
  };
}

// ----------------------
// Real AWS scan: S3
async function scanS3() {
  const issues = [];
  let bucketCount = 0;

  try {
    const bucketsResp = await s3.send(new ListBucketsCommand({}));
    const buckets = bucketsResp.Buckets || [];
    bucketCount = buckets.length;

    for (const b of buckets) {
      const bucketName = b.Name;
      let isPublic = false;
      let details = {
        bucket: bucketName,
        publicAcl: false,
        publicPolicy: false,
        publicAccessBlock: null
      };

      // PublicAccessBlock
      try {
        const pab = await s3.send(new GetPublicAccessBlockCommand({ Bucket: bucketName }));
        details.publicAccessBlock = pab.PublicAccessBlockConfiguration || {};
      } catch (err) {
        details.publicAccessBlock = null;
      }

      // ACL
      try {
        const acl = await s3.send(new GetBucketAclCommand({ Bucket: bucketName }));
        const grants = acl.Grants || [];
        const publicGrant = grants.find(g => {
          if (!g.Grantee) return false;
          const uri = g.Grantee.URI || '';
          const displayName = g.Grantee.DisplayName || '';
          return uri.includes('AllUsers') || uri.includes('AuthenticatedUsers') || displayName === 'AllUsers';
        });
        if (publicGrant) {
          details.publicAcl = true;
          isPublic = true;
        }
      } catch (err) {
        // ignore
      }

      // Policy
      try {
        const pol = await s3.send(new GetBucketPolicyCommand({ Bucket: bucketName }));
        if (pol && pol.Policy) {
          const policy = JSON.parse(pol.Policy);
          if (policy.Statement && Array.isArray(policy.Statement)) {
            const pub = policy.Statement.find(st => {
              const effectOk = st.Effect === 'Allow';
              const principalAll =
                st.Principal === '*' ||
                (st.Principal && (st.Principal.AWS === '*' || st.Principal.AWS === ['*']));
              return effectOk && principalAll;
            });
            if (pub) {
              details.publicPolicy = true;
              isPublic = true;
            }
          }
        }
      } catch (err) {
        // ignore
      }

      if (isPublic) {
        issues.push({
          // CSPM-style
          id: `AWS-S3-001-${bucketName}`,
          title: 'Public S3 Bucket',
          severity: 'High',
          category: 'S3',
          resource: bucketName,
          description:
            'This S3 bucket is publicly accessible via ACL or bucket policy. Public access can expose sensitive data to anyone on the internet.',
          recommendation:
            'Block public access to the bucket, review bucket policies and ACLs, and restrict access only to required IAM principals or VPC endpoints.',

          // Legacy
          resourceType: 'S3',
          issue: 'Publicly accessible bucket (ACL or Policy)',
          details
        });
      }
    }
  } catch (err) {
    console.error('S3 scan error', err);
  }

  return { bucketCount, issues };
}

// ----------------------
// Real AWS scan: EC2 SGs
async function scanEC2() {
  const issues = [];
  let securityGroupCount = 0;

  try {
    const resp = await ec2.send(new DescribeSecurityGroupsCommand({}));
    const groups = resp.SecurityGroups || [];
    securityGroupCount = groups.length;

    for (const g of groups) {
      const groupId = g.GroupId;
      const groupName = g.GroupName;

      const openPerms = (g.IpPermissions || []).filter(p => {
        const ipv4Open = (p.IpRanges || []).some(r => r.CidrIp === '0.0.0.0/0');
        const ipv6Open = (p.Ipv6Ranges || []).some(r => r.CidrIpv6 === '::/0');
        return ipv4Open || ipv6Open;
      });

      if (openPerms.length > 0) {
        const ports = openPerms
          .map(p => {
            const from = p.FromPort === undefined ? 'all' : p.FromPort;
            const to = p.ToPort === undefined ? 'all' : p.ToPort;
            return `${from}-${to}`;
          })
          .join(', ');

        issues.push({
          // CSPM-style
          id: `AWS-EC2-001-${groupId}`,
          title: `Open Security Group: ${groupName}`,
          severity: 'High',
          category: 'EC2',
          resource: `${groupName} (${groupId})`,
          description:
            'This security group allows inbound traffic from 0.0.0.0/0 or ::/0, exposing services directly to the public internet.',
          recommendation:
            'Restrict inbound rules to specific trusted IP ranges or private networks and use bastion hosts or VPN for admin access.',

          // Legacy
          resourceType: 'SecurityGroup',
          issue: `Security Group allows traffic from 0.0.0.0/0 or ::/0 on ports ${ports}`,
          details: { group: g, openPorts: ports }
        });
      }
    }
  } catch (err) {
    console.error('EC2 scan error', err);
  }

  return { securityGroupCount, issues };
}

// ----------------------
// Routes
// ----------------------
app.get('/api/scan-summary', (req, res) => res.json(scanSummary));

app.get('/api/reports', (req, res) => {
  res.json({ reports });
});

app.post('/api/start-scan', async (req, res) => {
  try {
    const scanStart = new Date().toISOString();

    // Real AWS scans
    const [s3Result, ec2Result] = await Promise.all([scanS3(), scanEC2()]);
    const realIssues = [...s3Result.issues, ...ec2Result.issues];

    // Simulated CSPM issues (always present)
    const simulated = getRandomSimulatedFindings(10).map(mapFindingToIssue);

    // Hybrid result: real + simulated
    const combinedIssues = [...realIssues, ...simulated];

    const issuesCount = combinedIssues.length;
    const highRiskCount = combinedIssues.filter(
      i => i.severity === 'High' || i.severity === 'Critical'
    ).length;

    const resourcesCount =
      (s3Result.bucketCount || 0) + (ec2Result.securityGroupCount || 0);

    const newReport = {
      id: reports.length + 1,
      scanName: `AWS Scan #${reports.length + 1}`,
      date: new Date().toISOString(),
      issues: issuesCount,
      highRisk: highRiskCount,
      resources: resourcesCount,
      status: 'Completed',
      raw: combinedIssues,
      summary: {
        s3Buckets: s3Result.bucketCount,
        securityGroups: ec2Result.securityGroupCount
      },
      startedAt: scanStart,
      finishedAt: new Date().toISOString()
    };

    reports.unshift(newReport);
    scanSummary.totalScans += 1;
    scanSummary.issuesFound += issuesCount;
    scanSummary.highRisk += highRiskCount;
    scanSummary.resources = resourcesCount;

    return res.json({
      message: 'Hybrid scan completed (real AWS + simulated CSPM findings)',
      scan: newReport,
      updatedSummary: scanSummary
    });
  } catch (err) {
    console.error('start-scan failed', err);
    return res.status(500).json({ error: 'Scan failed', details: err.message });
  }
});

// Health route
app.get('/', (req, res) => res.send('CSPM backend (AWS hybrid mode) is running'));

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
