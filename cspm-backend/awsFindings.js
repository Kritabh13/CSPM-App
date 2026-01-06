// awsFindings.js
// Curated AWS CSPM findings used in simulation mode

module.exports = [
  // ---------- IAM (10) ----------
  {
    id: "AWS-IAM-001",
    title: "IAM User Without MFA",
    severity: "Critical",
    category: "IAM",
    description: "This IAM user account does not have Multi-Factor Authentication enabled, increasing the risk of account takeover if credentials are compromised.",
    recommendation: "Enable MFA for all IAM users, especially privileged users and administrators."
  },
  {
    id: "AWS-IAM-002",
    title: "Root Access Keys Active",
    severity: "Critical",
    category: "IAM",
    description: "The root account has active access keys. The root user has full permissions and should not be used for routine operations.",
    recommendation: "Delete all root access keys and use individual IAM users with least-privilege permissions instead."
  },
  {
    id: "AWS-IAM-003",
    title: "Overly Permissive IAM Policy Using Wildcards",
    severity: "High",
    category: "IAM",
    description: "An IAM policy grants full access using wildcard actions or resources (\"*\"). This violates the principle of least privilege.",
    recommendation: "Replace wildcard actions and resources with specific permissions that match actual requirements."
  },
  {
    id: "AWS-IAM-004",
    title: "IAM User With Unused Access Keys",
    severity: "Medium",
    category: "IAM",
    description: "This IAM user has access keys that have not been used for more than 90 days, increasing the risk if those keys are exposed.",
    recommendation: "Disable or delete unused access keys and regularly review credential usage."
  },
  {
    id: "AWS-IAM-005",
    title: "IAM User Without Password Rotation Policy",
    severity: "Medium",
    category: "IAM",
    description: "No password rotation policy is enforced for IAM users, which can lead to long-lived credentials and higher compromise risk.",
    recommendation: "Configure an IAM password policy that enforces periodic password rotation and complexity requirements."
  },
  {
    id: "AWS-IAM-006",
    title: "IAM User With Console Access But No MFA",
    severity: "High",
    category: "IAM",
    description: "An IAM user has console login permission but MFA is not enabled, making the account vulnerable to password-based attacks.",
    recommendation: "Require MFA for all console users and enforce it via IAM or AWS Organizations policies."
  },
  {
    id: "AWS-IAM-007",
    title: "Stale IAM User Not Used for Over 180 Days",
    severity: "Medium",
    category: "IAM",
    description: "This IAM user has not been used for more than 180 days. Stale identities increase the attack surface unnecessarily.",
    recommendation: "Disable or delete unused IAM users and follow a lifecycle process for deprovisioning accounts."
  },
  {
    id: "AWS-IAM-008",
    title: "Role Trust Policy Allows Broad Account Assumption",
    severity: "High",
    category: "IAM",
    description: "An IAM role trust policy is configured to allow assumption from a wide range of principals, potentially even all accounts.",
    recommendation: "Restrict the role trust policy to only the specific AWS accounts, roles, or services that require access."
  },
  {
    id: "AWS-IAM-009",
    title: "Policies Attached Directly to IAM Users",
    severity: "Low",
    category: "IAM",
    description: "Permissions are attached directly to IAM users instead of groups or roles, making permission management complex and error-prone.",
    recommendation: "Use IAM groups and roles to assign permissions, and avoid attaching policies directly to individual users."
  },
  {
    id: "AWS-IAM-010",
    title: "IAM Policy Allows PassRole for All Roles",
    severity: "High",
    category: "IAM",
    description: "An IAM policy allows iam:PassRole on all roles, which can be abused to escalate privileges by passing highly privileged roles.",
    recommendation: "Restrict iam:PassRole to only the specific roles that a user or service must pass."
  },

  // ---------- S3 (8) ----------
  {
    id: "AWS-S3-001",
    title: "Public S3 Bucket",
    severity: "Critical",
    category: "S3",
    description: "An S3 bucket is publicly accessible, which can expose sensitive data to anyone on the internet.",
    recommendation: "Block public access to the bucket, review bucket policies and ACLs, and restrict access to only authorized principals."
  },
  {
    id: "AWS-S3-002",
    title: "S3 Bucket Without Encryption at Rest",
    severity: "High",
    category: "S3",
    description: "The S3 bucket does not enforce server-side encryption, risking data exposure if storage media is compromised.",
    recommendation: "Enable server-side encryption using SSE-S3 or SSE-KMS for all objects stored in the bucket."
  },
  {
    id: "AWS-S3-003",
    title: "S3 Bucket Versioning Disabled",
    severity: "Medium",
    category: "S3",
    description: "Versioning is disabled on this S3 bucket, reducing the ability to recover from accidental or malicious deletions or overwrites.",
    recommendation: "Enable versioning on S3 buckets that store important or critical data."
  },
  {
    id: "AWS-S3-004",
    title: "S3 Bucket Access Logging Disabled",
    severity: "Low",
    category: "S3",
    description: "Server access logging is disabled, making it harder to audit access to objects in the bucket.",
    recommendation: "Enable S3 server access logging and send logs to a dedicated logging bucket."
  },
  {
    id: "AWS-S3-005",
    title: "S3 Bucket Not Using Block Public Access",
    severity: "High",
    category: "S3",
    description: "Block Public Access settings are not enabled, increasing the chance of accidental public exposure.",
    recommendation: "Enable S3 Block Public Access at the bucket and account level whenever possible."
  },
  {
    id: "AWS-S3-006",
    title: "S3 Bucket Allows Public READ via ACL",
    severity: "High",
    category: "S3",
    description: "The bucket ACL allows READ access to Everyone, exposing object contents publicly.",
    recommendation: "Remove public grants from the ACL and use IAM or bucket policies with least privilege."
  },
  {
    id: "AWS-S3-007",
    title: "S3 Bucket Allows Public WRITE via ACL",
    severity: "Critical",
    category: "S3",
    description: "The bucket ACL allows WRITE access to Everyone, allowing attackers to upload, modify, or delete objects.",
    recommendation: "Remove public WRITE grants from the ACL immediately and restrict access to authorized identities only."
  },
  {
    id: "AWS-S3-008",
    title: "S3 Bucket Without Lifecycle Management",
    severity: "Low",
    category: "S3",
    description: "No lifecycle rules are configured, which may lead to uncontrolled storage growth and higher costs.",
    recommendation: "Define lifecycle policies to transition or expire objects based on data retention requirements."
  },

  // ---------- EC2 / SG (8) ----------
  {
    id: "AWS-EC2-001",
    title: "Security Group Allows SSH From Anywhere",
    severity: "Critical",
    category: "EC2",
    description: "A security group allows SSH (port 22) from 0.0.0.0/0, exposing the instance to brute-force attacks.",
    recommendation: "Restrict SSH access to specific IP ranges or use a bastion host or VPN for administrative access."
  },
  {
    id: "AWS-EC2-002",
    title: "Unencrypted EBS Volume",
    severity: "High",
    category: "EC2",
    description: "An attached EBS volume is not encrypted, increasing the risk of data exposure if the volume is compromised.",
    recommendation: "Enable EBS encryption using KMS and ensure new volumes are encrypted by default."
  },
  {
    id: "AWS-EC2-003",
    title: "Security Group Allows RDP From Anywhere",
    severity: "Critical",
    category: "EC2",
    description: "A security group allows RDP (port 3389) from 0.0.0.0/0, exposing Windows instances to internet attacks.",
    recommendation: "Restrict RDP access to trusted IPs or use remote access solutions like VPN or bastion hosts."
  },
  {
    id: "AWS-EC2-004",
    title: "Security Group Allows All Inbound Traffic",
    severity: "Critical",
    category: "EC2",
    description: "A security group rule allows all inbound protocols and ports from any source, significantly increasing attack surface.",
    recommendation: "Replace open inbound rules with specific rules for only required protocols and IP ranges."
  },
  {
    id: "AWS-EC2-005",
    title: "EC2 Instance Without IAM Role",
    severity: "Medium",
    category: "EC2",
    description: "An EC2 instance does not use an IAM role and may rely on hardcoded credentials or manual access keys.",
    recommendation: "Attach an IAM role with least-privilege permissions to the instance instead of embedding credentials."
  },
  {
    id: "AWS-EC2-006",
    title: "Outdated EC2 AMI in Use",
    severity: "Medium",
    category: "EC2",
    description: "The EC2 instance uses an outdated AMI that may lack recent security patches and hardening.",
    recommendation: "Migrate workloads to updated AMIs and regularly patch operating systems and applications."
  },
  {
    id: "AWS-EC2-007",
    title: "Publicly Exposed EC2 Instance Without WAF",
    severity: "High",
    category: "EC2",
    description: "An EC2 instance is directly exposed to the internet without a Web Application Firewall in front.",
    recommendation: "Place internet-facing workloads behind AWS WAF and load balancers, and minimize direct exposure."
  },
  {
    id: "AWS-EC2-008",
    title: "EC2 Instance Without Detailed Monitoring",
    severity: "Low",
    category: "EC2",
    description: "Detailed monitoring (1-minute metrics) is not enabled, reducing visibility into performance and security anomalies.",
    recommendation: "Enable detailed monitoring in CloudWatch for production-critical EC2 instances."
  },

  // ---------- RDS (6) ----------
  {
    id: "AWS-RDS-001",
    title: "Publicly Accessible RDS Instance",
    severity: "High",
    category: "RDS",
    description: "The RDS instance is publicly accessible, allowing direct internet connectivity to the database.",
    recommendation: "Disable public accessibility and place RDS instances in private subnets with restricted access."
  },
  {
    id: "AWS-RDS-002",
    title: "RDS Instance Without Encryption",
    severity: "High",
    category: "RDS",
    description: "The RDS database is not encrypted at rest, risking data exposure if storage is compromised.",
    recommendation: "Enable encryption at rest for RDS using KMS-managed keys for new instances."
  },
  {
    id: "AWS-RDS-003",
    title: "RDS Instance Without Automated Backups",
    severity: "Medium",
    category: "RDS",
    description: "Automated backups are disabled, limiting the ability to perform point-in-time recovery.",
    recommendation: "Enable automated backups with an appropriate retention period for critical databases."
  },
  {
    id: "AWS-RDS-004",
    title: "RDS Instance Without Multi-AZ Deployment",
    severity: "Medium",
    category: "RDS",
    description: "The RDS instance is deployed in a single AZ, increasing risk of downtime if that AZ fails.",
    recommendation: "For production workloads, enable Multi-AZ deployment to improve availability and resilience."
  },
  {
    id: "AWS-RDS-005",
    title: "RDS Logging Not Enabled",
    severity: "Low",
    category: "RDS",
    description: "Database audit or error logs are not exported, reducing visibility into access and query activities.",
    recommendation: "Enable appropriate logging (slow query, general logs, error logs) and export them to CloudWatch Logs."
  },
  {
    id: "AWS-RDS-006",
    title: "Weak RDS Password Policy",
    severity: "Medium",
    category: "RDS",
    description: "The database allows weak or non-rotated credentials, increasing the likelihood of credential compromise.",
    recommendation: "Use strong, unique passwords and rotate them regularly or integrate with AWS Secrets Manager."
  },

  // ---------- CloudTrail / Logging (5) ----------
  {
    id: "AWS-LOG-001",
    title: "CloudTrail Not Enabled in All Regions",
    severity: "High",
    category: "Logging",
    description: "CloudTrail is not recording activity in all regions, leaving gaps in audit coverage.",
    recommendation: "Configure an organization-wide or account-wide multi-region CloudTrail for full visibility."
  },
  {
    id: "AWS-LOG-002",
    title: "CloudTrail Logs Not Encrypted With KMS",
    severity: "Medium",
    category: "Logging",
    description: "CloudTrail logs are not encrypted using KMS, which may violate compliance or security best practices.",
    recommendation: "Enable KMS encryption for CloudTrail log files stored in S3."
  },
  {
    id: "AWS-LOG-003",
    title: "CloudTrail Log File Validation Disabled",
    severity: "Medium",
    category: "Logging",
    description: "Log file integrity validation is disabled, making it harder to detect tampering with CloudTrail logs.",
    recommendation: "Enable log file validation in CloudTrail to ensure integrity of audit logs."
  },
  {
    id: "AWS-LOG-004",
    title: "No CloudWatch Alarms for Security Events",
    severity: "Medium",
    category: "Logging",
    description: "There are no CloudWatch alarms configured for high-risk security events or API calls.",
    recommendation: "Create CloudWatch metrics and alarms for critical CloudTrail events, such as root usage and IAM changes."
  },
  {
    id: "AWS-LOG-005",
    title: "CloudTrail Logs Not Archived for Long-Term Retention",
    severity: "Low",
    category: "Logging",
    description: "CloudTrail logs are not stored with long-term retention, limiting forensic investigation and compliance.",
    recommendation: "Configure S3 lifecycle policies and dedicated logging buckets to retain logs for the required period."
  },

  // ---------- VPC / Network (5) ----------
  {
    id: "AWS-VPC-001",
    title: "VPC Flow Logs Disabled",
    severity: "High",
    category: "VPC",
    description: "VPC Flow Logs are disabled, reducing visibility into network traffic and potential malicious connections.",
    recommendation: "Enable VPC Flow Logs for all critical VPCs and store logs in CloudWatch or S3 for analysis."
  },
  {
    id: "AWS-VPC-002",
    title: "Overly Permissive Network ACL",
    severity: "Medium",
    category: "VPC",
    description: "A Network ACL allows all inbound and outbound traffic, which does not provide any network-layer filtering.",
    recommendation: "Tighten NACL rules to only allow required traffic and deny everything else by default."
  },
  {
    id: "AWS-VPC-003",
    title: "Public Subnet Without NAT Gateway Segregation",
    severity: "Medium",
    category: "VPC",
    description: "Instances in public subnets access the internet directly, increasing exposure of workloads.",
    recommendation: "Use private subnets with NAT Gateways for outbound internet traffic where possible."
  },
  {
    id: "AWS-VPC-004",
    title: "Internet Gateway Attached to Sensitive Subnet",
    severity: "High",
    category: "VPC",
    description: "An internet gateway is attached to a VPC where sensitive resources are directly reachable.",
    recommendation: "Place sensitive resources in private subnets and restrict internet access using controlled egress paths."
  },
  {
    id: "AWS-VPC-005",
    title: "Missing VPC Endpoints for AWS Services",
    severity: "Low",
    category: "VPC",
    description: "Traffic to AWS services is routed over the public internet instead of private VPC endpoints.",
    recommendation: "Configure VPC interface or gateway endpoints for frequently used AWS services to keep traffic private."
  },

  // ---------- EKS / Containers (4) ----------
  {
    id: "AWS-EKS-001",
    title: "EKS Cluster Public Endpoint Enabled",
    severity: "High",
    category: "EKS",
    description: "The EKS control plane endpoint is publicly accessible, which may expose cluster management to the internet.",
    recommendation: "Restrict the EKS API endpoint to specific CIDR ranges or use private endpoint access where possible."
  },
  {
    id: "AWS-EKS-002",
    title: "EKS Nodes With Excessive IAM Permissions",
    severity: "High",
    category: "EKS",
    description: "Worker nodes are associated with roles that grant more permissions than needed, increasing compromise impact.",
    recommendation: "Limit node IAM roles to the minimal set of permissions required for node and pod operation."
  },
  {
    id: "AWS-EKS-003",
    title: "EKS Cluster Without RBAC Hardening",
    severity: "Medium",
    category: "EKS",
    description: "Role-Based Access Control (RBAC) is not properly configured, potentially allowing broad permissions inside the cluster.",
    recommendation: "Define fine-grained RBAC roles and bindings, and avoid using cluster-admin permissions for normal workloads."
  },
  {
    id: "AWS-EKS-004",
    title: "EKS Workloads Running as Root",
    severity: "High",
    category: "EKS",
    description: "Containers are running with root privileges, which can be abused if a workload is compromised.",
    recommendation: "Use PodSecurityPolicies or Pod Security Standards to restrict containers from running as root."
  },

  // ---------- KMS / Encryption (2) ----------
  {
    id: "AWS-KMS-001",
    title: "KMS Key Rotation Disabled",
    severity: "Medium",
    category: "KMS",
    description: "Automatic rotation is disabled for some KMS keys, increasing risk if a key is ever exposed.",
    recommendation: "Enable automatic key rotation for customer-managed KMS keys that protect sensitive data."
  },
  {
    id: "AWS-KMS-002",
    title: "Unused KMS Keys Still Enabled",
    severity: "Low",
    category: "KMS",
    description: "Customer-managed KMS keys that are no longer used remain active, increasing management overhead and attack surface.",
    recommendation: "Disable or schedule deletion of unused KMS keys after verifying they are no longer required."
  },

  // ---------- Backup / Resilience (2) ----------
  {
    id: "AWS-BACKUP-001",
    title: "No Central AWS Backup Plan",
    severity: "Medium",
    category: "Backup",
    description: "There is no centralized backup plan defined for critical resources, which may lead to inconsistent backups.",
    recommendation: "Use AWS Backup to define backup plans and policies for RDS, EBS, DynamoDB, and other resources."
  },
  {
    id: "AWS-BACKUP-002",
    title: "Publicly Shared EBS or RDS Snapshots",
    severity: "High",
    category: "Backup",
    description: "Some snapshots are publicly shared, which can expose full copies of your data to anyone.",
    recommendation: "Review all shared snapshots and remove public access, limiting sharing to specific AWS accounts only."
  }
];
