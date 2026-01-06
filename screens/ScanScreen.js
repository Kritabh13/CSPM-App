import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert, Animated } from 'react-native';
import { Text, Card, Button, ProgressBar, IconButton, Chip, Surface, Divider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const scanResults = [
  { 
    resource: "VM-01", 
    issue: "Public SSH port open", 
    severity: "High",
    category: "Network Security",
    description: "SSH port 22 is exposed to the internet without proper access controls",
    recommendation: "Implement VPN access or IP whitelisting for SSH connections"
  },
  { 
    resource: "Storage-01", 
    issue: "No encryption enabled", 
    severity: "Medium",
    category: "Data Protection",
    description: "Storage bucket does not have encryption at rest enabled",
    recommendation: "Enable server-side encryption for all storage buckets"
  },
  { 
    resource: "DB-01", 
    issue: "Weak password policy", 
    severity: "Low",
    category: "Access Control",
    description: "Database password policy does not meet security standards",
    recommendation: "Implement stronger password requirements and multi-factor authentication"
  },
  { 
    resource: "API-Gateway", 
    issue: "Missing rate limiting", 
    severity: "Medium",
    category: "API Security",
    description: "API endpoints lack rate limiting protection against abuse",
    recommendation: "Implement rate limiting and DDoS protection"
  },
  { 
    resource: "CloudTrail", 
    issue: "Logging disabled", 
    severity: "High",
    category: "Monitoring",
    description: "CloudTrail logging is not enabled for this region",
    recommendation: "Enable CloudTrail logging for all regions and services"
  }
];

const scanSteps = [
  "Initializing scan...",
  "Connecting to cloud provider...",
  "Discovering resources...",
  "Analyzing security configurations...",
  "Checking compliance policies...",
  "Generating report...",
  "Scan complete!"
];

export default function ScanScreen({ navigation }) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanComplete, setScanComplete] = useState(false);
  const [results, setResults] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [scanStats, setScanStats] = useState({ total: 0, scanned: 0, issues: 0 });
  const [expandedCard, setExpandedCard] = useState(null);
  const [pulseAnim] = useState(new Animated.Value(1));

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setScanComplete(false);
    setResults([]);
    setCurrentStep(0);
    setScanStats({ total: 0, scanned: 0, issues: 0 });

    // Start pulse animation
    const pulse = () => {
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]).start(pulse);
    };
    pulse();

    // Simulate scan progress with steps
    let stepIndex = 0;
    const stepInterval = setInterval(() => {
      setCurrentStep(stepIndex);
      stepIndex++;
      if (stepIndex >= scanSteps.length) {
        clearInterval(stepInterval);
      }
    }, 1000);

    const progressInterval = setInterval(() => {
      setScanProgress(prev => {
        const newProgress = prev + 0.05;
        setScanStats({
          total: 156,
          scanned: Math.floor(newProgress * 156),
          issues: Math.floor(newProgress * 5)
        });
        
        if (newProgress >= 1) {
          clearInterval(progressInterval);
          clearInterval(stepInterval);
          setIsScanning(false);
          setScanComplete(true);
          setResults(scanResults);
          setScanStats({ total: 156, scanned: 156, issues: 5 });
          return 1;
        }
        return newProgress;
      });
    }, 200);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return '#F44336';
      case 'Medium': return '#FF9800';
      case 'Low': return '#4CAF50';
      default: return '#666';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'High': return 'alert';
      case 'Medium': return 'alert-circle';
      case 'Low': return 'information';
      default: return 'help';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Network Security': return 'network';
      case 'Data Protection': return 'shield-lock';
      case 'Access Control': return 'account-key';
      case 'API Security': return 'api';
      case 'Monitoring': return 'monitor';
      default: return 'security';
    }
  };

  const toggleCardExpansion = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  const getSeverityCount = () => {
    const counts = { High: 0, Medium: 0, Low: 0 };
    results.forEach(result => {
      counts[result.severity]++;
    });
    return counts;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <IconButton
          icon="arrow-left"
          size={24}
          onPress={() => navigation.goBack()}
        />
        <Text style={styles.headerTitle}>Security Scan</Text>
        <IconButton
          icon="help-circle-outline"
          size={24}
          onPress={() => Alert.alert('Help', 'This scan analyzes your cloud infrastructure for security vulnerabilities and compliance issues.')}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {!scanComplete && (
          <View>
            {/* Scan Status Card */}
            <Card style={styles.scanCard}>
              <Card.Content style={styles.scanContent}>
                <Animated.View style={[styles.scanIconContainer, { transform: [{ scale: pulseAnim }] }]}>
                  <IconButton 
                    icon="magnify-scan" 
                    size={48} 
                    iconColor="#2196F3" 
                    style={styles.scanIcon}
                  />
                </Animated.View>
                <Text style={styles.scanTitle}>
                  {isScanning ? 'Scanning Cloud Infrastructure...' : 'Ready to Scan'}
                </Text>
                <Text style={styles.scanSubtitle}>
                  {isScanning 
                    ? 'Analyzing your cloud resources for security vulnerabilities' 
                    : 'Click the button below to start scanning your cloud infrastructure'
                  }
                </Text>
                
                {isScanning && (
                  <View style={styles.progressContainer}>
                    <View style={styles.stepContainer}>
                      <Text style={styles.currentStep}>
                        {scanSteps[currentStep] || 'Processing...'}
                      </Text>
                    </View>
                    <ProgressBar 
                      progress={scanProgress} 
                      color="#2196F3" 
                      style={styles.progressBar}
                    />
                    <View style={styles.progressStats}>
                      <Text style={styles.progressText}>
                        {Math.round(scanProgress * 100)}% Complete
                      </Text>
                      <Text style={styles.statsText}>
                        {scanStats.scanned} of {scanStats.total} resources scanned
                      </Text>
                    </View>
                  </View>
                )}

                <Button
                  mode="contained"
                  onPress={startScan}
                  disabled={isScanning}
                  style={styles.scanButton}
                  icon={isScanning ? "stop" : "play"}
                >
                  {isScanning ? 'Stop Scan' : 'Start Scan'}
                </Button>
              </Card.Content>
            </Card>

            {/* Scan Info Card */}
            <Card style={styles.infoCard}>
              <Card.Content>
                <Text style={styles.infoTitle}>What will be scanned?</Text>
                <View style={styles.infoList}>
                  <View style={styles.infoItem}>
                    <IconButton icon="server" size={20} iconColor="#4CAF50" />
                    <Text style={styles.infoText}>Virtual Machines & Containers</Text>
                  </View>
                  <View style={styles.infoItem}>
                    <IconButton icon="database" size={20} iconColor="#2196F3" />
                    <Text style={styles.infoText}>Databases & Storage</Text>
                  </View>
                  <View style={styles.infoItem}>
                    <IconButton icon="network" size={20} iconColor="#FF9800" />
                    <Text style={styles.infoText}>Network Security Groups</Text>
                  </View>
                  <View style={styles.infoItem}>
                    <IconButton icon="shield-check" size={20} iconColor="#9C27B0" />
                    <Text style={styles.infoText}>IAM & Access Policies</Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          </View>
        )}

        {scanComplete && (
          <View style={styles.resultsContainer}>
            {/* Results Summary */}
            <Card style={styles.summaryCard}>
              <Card.Content>
                <View style={styles.resultsHeader}>
                  <Text style={styles.resultsTitle}>Scan Complete</Text>
                  <Chip 
                    icon="check-circle" 
                    style={[styles.statusChip, { backgroundColor: '#E8F5E8' }]}
                    textStyle={{ color: '#4CAF50' }}
                  >
                    Success
                  </Chip>
                </View>
                <Text style={styles.resultsSubtitle}>
                  Scanned {scanStats.total} resources • Found {results.length} security issues
                </Text>
                
                <View style={styles.severitySummary}>
                  {Object.entries(getSeverityCount()).map(([severity, count]) => (
                    <Surface key={severity} style={[styles.severityCard, { borderLeftColor: getSeverityColor(severity) }]}>
                      <Text style={[styles.severityCount, { color: getSeverityColor(severity) }]}>{count}</Text>
                      <Text style={styles.severityLabel}>{severity}</Text>
                    </Surface>
                  ))}
                </View>
              </Card.Content>
            </Card>

            {/* Detailed Results */}
            <Text style={styles.sectionTitle}>Security Issues</Text>
            {results.map((result, index) => (
              <Card key={index} style={styles.resultCard}>
                <Card.Content>
                  <View style={styles.resultHeader}>
                    <View style={styles.resourceInfo}>
                      <IconButton 
                        icon={getCategoryIcon(result.category)} 
                        size={20} 
                        iconColor={getSeverityColor(result.severity)} 
                      />
                      <View>
                        <Text style={styles.resourceName}>{result.resource}</Text>
                        <Text style={styles.categoryText}>{result.category}</Text>
                      </View>
                    </View>
                    <Chip
                      icon={getSeverityIcon(result.severity)}
                      style={[styles.severityChip, { backgroundColor: getSeverityColor(result.severity) + '20' }]}
                      textStyle={{ color: getSeverityColor(result.severity) }}
                    >
                      {result.severity}
                    </Chip>
                  </View>
                  
                  <Text style={styles.issueTitle}>{result.issue}</Text>
                  <Text style={styles.issueDescription}>{result.description}</Text>
                  
                  <Button
                    mode="text"
                    onPress={() => toggleCardExpansion(index)}
                    style={styles.expandButton}
                    icon={expandedCard === index ? "chevron-up" : "chevron-down"}
                  >
                    {expandedCard === index ? 'Show Less' : 'Show Details'}
                  </Button>
                  
                  {expandedCard === index && (
                    <View style={styles.expandedContent}>
                      <Divider style={styles.divider} />
                      <Text style={styles.recommendationTitle}>Recommendation:</Text>
                      <Text style={styles.recommendationText}>{result.recommendation}</Text>
                    </View>
                  )}
                </Card.Content>
              </Card>
            ))}

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <Button
                mode="outlined"
                onPress={() => navigation.navigate('Report')}
                style={styles.actionButton}
                icon="chart-line"
              >
                View Detailed Report
              </Button>
              <Button
                mode="contained"
                onPress={startScan}
                style={styles.actionButton}
                icon="refresh"
              >
                Run New Scan
              </Button>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'white',
    elevation: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  scrollContent: {
    padding: 16,
  },
  scanCard: {
    borderRadius: 16,
    elevation: 6,
    marginBottom: 16,
    backgroundColor: 'white',
  },
  scanContent: {
    alignItems: 'center',
    padding: 24,
  },
  scanIconContainer: {
    marginBottom: 16,
  },
  scanIcon: {
    margin: 0,
  },
  scanTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 8,
  },
  scanSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  progressContainer: {
    width: '100%',
    marginBottom: 24,
  },
  stepContainer: {
    marginBottom: 16,
  },
  currentStep: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2196F3',
    textAlign: 'center',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 12,
  },
  progressStats: {
    alignItems: 'center',
  },
  progressText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  statsText: {
    fontSize: 12,
    color: '#666',
  },
  scanButton: {
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  infoCard: {
    borderRadius: 12,
    elevation: 2,
    backgroundColor: 'white',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  infoList: {
    gap: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  resultsContainer: {
    marginTop: 16,
  },
  summaryCard: {
    borderRadius: 16,
    elevation: 4,
    marginBottom: 20,
    backgroundColor: 'white',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  statusChip: {
    borderRadius: 16,
  },
  resultsSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  severitySummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  severityCard: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    alignItems: 'center',
    elevation: 2,
  },
  severityCount: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  severityLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  resultCard: {
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
    backgroundColor: 'white',
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  resourceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  resourceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginLeft: 8,
  },
  categoryText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 8,
    marginTop: 2,
  },
  severityChip: {
    borderRadius: 12,
  },
  issueTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  issueDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  expandButton: {
    alignSelf: 'flex-start',
  },
  expandedContent: {
    marginTop: 12,
  },
  divider: {
    marginVertical: 12,
  },
  recommendationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  recommendationText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    fontStyle: 'italic',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    borderRadius: 8,
  },
});
