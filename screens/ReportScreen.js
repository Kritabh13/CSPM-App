// ReportsScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { Text, Card, ProgressBar } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { LineChart } from "react-native-chart-kit";
import { getReports } from "../api"; // ✅ centralized API helper

const screenWidth = Dimensions.get("window").width;

export default function ReportsScreen({ navigation }) {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch reports using API helper
  useEffect(() => {
    async function loadReports() {
      try {
        const data = await getReports();
        setReports(data);
      } catch (err) {
        console.error("Error fetching reports:", err);
      } finally {
        setLoading(false);
      }
    }
    loadReports();
  }, []);

  // 🔹 Static summary cards (optional; real summary could come from /api/scan-summary)
  const summary = {
    totalScans: reports.length,
    issuesFound: reports.reduce((acc, r) => acc + r.issues, 0),
    highRisk: reports.reduce((acc, r) => acc + r.highRisk, 0),
    resources: reports.reduce((acc, r) => acc + (r.resources || 0), 0),
  };

  // 🔹 Example chart data for visuals
  const chartData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        data: [2, 5, 3, 6],
        color: () => "#2196F3",
      },
    ],
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Scan Reports</Text>

        {/* 🔸 Summary Cards */}
        <View style={styles.summaryContainer}>
          <Card style={[styles.summaryCard, { borderLeftColor: "#2196F3" }]}>
            <Card.Content>
              <Text style={styles.summaryValue}>{summary.totalScans}</Text>
              <Text style={styles.summaryLabel}>Total Scans</Text>
            </Card.Content>
          </Card>

          <Card style={[styles.summaryCard, { borderLeftColor: "#FF9800" }]}>
            <Card.Content>
              <Text style={styles.summaryValue}>{summary.issuesFound}</Text>
              <Text style={styles.summaryLabel}>Issues Found</Text>
            </Card.Content>
          </Card>

          <Card style={[styles.summaryCard, { borderLeftColor: "#F44336" }]}>
            <Card.Content>
              <Text style={styles.summaryValue}>{summary.highRisk}</Text>
              <Text style={styles.summaryLabel}>High Risk</Text>
            </Card.Content>
          </Card>

          <Card style={[styles.summaryCard, { borderLeftColor: "#4CAF50" }]}>
            <Card.Content>
              <Text style={styles.summaryValue}>{summary.resources}</Text>
              <Text style={styles.summaryLabel}>Resources</Text>
            </Card.Content>
          </Card>
        </View>

        {/* 🔸 Issues Trend Chart */}
        <Text style={styles.sectionTitle}>Issues Trend</Text>
        <LineChart
          data={chartData}
          width={screenWidth - 32}
          height={200}
          chartConfig={{
            backgroundColor: "#fff",
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
            labelColor: () => "#666",
            strokeWidth: 2,
          }}
          bezier
          style={styles.chart}
        />

        {/* 🔸 Reports Section */}
        <Text style={styles.sectionTitle}>Recent Reports</Text>

        {loading ? (
          <ActivityIndicator size="large" color="#2196F3" />
        ) : reports.length === 0 ? (
          <Text style={{ textAlign: "center", color: "#666", marginTop: 20 }}>
            No reports available.
          </Text>
        ) : (
          reports.map((report) => (
            <Card
              key={report.id}
              style={styles.reportCard}
              onPress={() =>
                navigation.navigate("ReportDetail", { report })
              }
            >
              <Card.Content>
                <View style={styles.reportHeader}>
                  <Text style={styles.reportTitle}>{report.scanName}</Text>
                  <Text
                    style={[
                      styles.status,
                      report.status === "Completed"
                        ? styles.statusCompleted
                        : styles.statusPending,
                    ]}
                  >
                    {report.status}
                  </Text>
                </View>

                <Text style={styles.reportDate}>📅 {report.date}</Text>
                <Text style={styles.reportIssues}>
                  ⚠️ Issues Found: {report.issues}
                </Text>
                <Text style={styles.reportIssues}>
                  🔴 High Risk: {report.highRisk}
                </Text>

                <ProgressBar
                  progress={
                    report.issues > 0 ? report.highRisk / report.issues : 0
                  }
                  color="#F44336"
                  style={styles.progressBar}
                />
              </Card.Content>
            </Card>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// -----------------------------
// 💅 Styles
// -----------------------------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  scrollContent: { padding: 16 },
  title: { fontSize: 28, fontWeight: "bold", color: "#333", marginBottom: 16 },
  summaryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  summaryCard: {
    width: "48%",
    borderLeftWidth: 4,
    borderRadius: 8,
    elevation: 2,
    marginBottom: 12,
  },
  summaryValue: { fontSize: 22, fontWeight: "bold", color: "#333" },
  summaryLabel: { fontSize: 12, color: "#666", marginTop: 4 },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  chart: { borderRadius: 8, marginBottom: 24 },
  reportCard: { borderRadius: 8, marginBottom: 12, elevation: 2 },
  reportHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  reportTitle: { fontSize: 16, fontWeight: "bold", color: "#333" },
  status: {
    fontSize: 12,
    fontWeight: "bold",
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
    overflow: "hidden",
    color: "#fff",
  },
  statusCompleted: { backgroundColor: "#4CAF50" },
  statusPending: { backgroundColor: "#FFC107" },
  reportDate: { fontSize: 12, color: "#666", marginTop: 4 },
  reportIssues: { fontSize: 14, color: "#333", marginTop: 6 },
  progressBar: { marginTop: 8, height: 6, borderRadius: 4 },
});
