import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Text, Card, Surface, IconButton } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getScanSummary, startNewScan } from '../api'; // <- use api.js helpers

export default function HomeScreen({ navigation }) {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSummary();
  }, []);

  async function loadSummary() {
    setLoading(true);
    try {
      const data = await getScanSummary();
      setStats([
        { title: 'Total Scans', value: data.totalScans ?? 0, icon: 'magnify-scan', color: '#2196F3' },
        { title: 'Issues Found', value: data.issuesFound ?? 0, icon: 'alert-circle', color: '#FF9800' },
        { title: 'High Risk', value: data.highRisk ?? 0, icon: 'alert', color: '#F44336' },
        { title: 'Resources', value: data.resources ?? 0, icon: 'server', color: '#4CAF50' }
      ]);
    } catch (err) {
      console.error('loadSummary failed', err);
      Alert.alert('Error', 'Failed to load summary');
    } finally {
      setLoading(false);
    }
  }

  async function handleStartScan() {
    setLoading(true);
    try {
      const res = await startNewScan();
      Alert.alert('Scan finished', res.message || 'Scan completed');
      // update stats from returned summary
      const updated = res.updatedSummary || (await getScanSummary());
      setStats([
        { title: 'Total Scans', value: updated.totalScans ?? 0, icon: 'magnify-scan', color: '#2196F3' },
        { title: 'Issues Found', value: updated.issuesFound ?? 0, icon: 'alert-circle', color: '#FF9800' },
        { title: 'High Risk', value: updated.highRisk ?? 0, icon: 'alert', color: '#F44336' },
        { title: 'Resources', value: updated.resources ?? 0, icon: 'server', color: '#4CAF50' }
      ]);
      // navigate to report detail with returned scan object
      if (res.scan) navigation.navigate('ReportDetail', { report: res.scan });
    } catch (err) {
      console.error('startScan failed', err);
      Alert.alert('Error', 'Failed to start scan');
    } finally {
      setLoading(false);
    }
  }

  const quickActions = [
    { title: 'Start New Scan', subtitle: 'Scan your cloud infrastructure', icon: 'play-circle', color: '#2196F3', onPress: handleStartScan },
    { title: 'View Reports', subtitle: 'Check scan results and analytics', icon: 'chart-line', color: '#4CAF50', onPress: () => navigation.navigate('Report') },
    { title: 'Security Dashboard', subtitle: 'Monitor security posture', icon: 'shield-check', color: '#FF9800', onPress: () => Alert.alert('Todo', 'Security Dashboard coming soon!') },
    { title: 'Settings', subtitle: 'Configure scan parameters', icon: 'cog', color: '#9C27B0', onPress: () => Alert.alert('Todo', 'Settings coming soon!') }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Welcome back!</Text>
            <Text style={styles.subtitle}>Cloud Security Posture Management</Text>
          </View>
          <IconButton icon="logout" size={24} onPress={() => navigation.replace('Login')} style={styles.logoutButton} />
        </View>

        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>Overview</Text>
          {loading ? (
            <ActivityIndicator size="large" color="#2196F3" />
          ) : (
            <View style={styles.statsGrid}>
              {stats.map((stat, index) => (
                <Surface key={index} style={[styles.statCard, { borderLeftColor: stat.color }]}>
                  <IconButton icon={stat.icon} size={20} iconColor={stat.color} />
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statTitle}>{stat.title}</Text>
                </Surface>
              ))}
            </View>
          )}
        </View>

        <View style={styles.actionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity key={index} onPress={action.onPress}>
                <Card style={[styles.actionCard, { borderLeftColor: action.color }]}>
                  <Card.Content style={styles.actionContent}>
                    <IconButton icon={action.icon} size={24} iconColor={action.color} />
                    <View style={styles.actionText}>
                      <Text style={styles.actionTitle}>{action.title}</Text>
                      <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                    </View>
                    <IconButton icon="chevron-right" size={20} iconColor="#666" />
                  </Card.Content>
                </Card>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  scrollContent: { padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  welcomeText: { fontSize: 28, fontWeight: 'bold', color: '#333' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  logoutButton: { margin: 0 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 16 },
  statsContainer: { marginBottom: 24 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  statCard: { width: '48%', padding: 16, marginBottom: 12, borderRadius: 8, borderLeftWidth: 4, elevation: 2 },
  statValue: { fontSize: 24, fontWeight: 'bold', color: '#333', marginTop: 8 },
  statTitle: { fontSize: 12, color: '#666', marginTop: 4 },
  actionsContainer: { marginBottom: 24 },
  actionsGrid: { gap: 12 },
  actionCard: { borderRadius: 8, borderLeftWidth: 4, elevation: 2 },
  actionContent: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  actionText: { flex: 1, marginLeft: 8 },
  actionTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  actionSubtitle: { fontSize: 12, color: '#666', marginTop: 2 },
});
