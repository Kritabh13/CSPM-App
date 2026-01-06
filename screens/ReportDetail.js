import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, Card, Chip } from 'react-native-paper';

export default function ReportDetail({ route, navigation }) {
  const { report } = route.params;
  const issues = (report && report.raw) || [];

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <Text style={styles.title}>{report.scanName}</Text>
          <Text>Date: {new Date(report.date).toLocaleString()}</Text>
          <Text>Issues: {report.issues} • High Risk: {report.highRisk}</Text>
        </Card.Content>
      </Card>

      {issues.length === 0 ? (
        <Text style={{ margin: 16 }}>No issues found in this scan.</Text>
      ) : (
        issues.map((issue, idx) => (
          <Card
            key={idx}
            style={styles.issueCard}
            onPress={() => navigation.navigate("IssueDetails", { issue })}
          >
            <Card.Content>

              {/* Top Row */}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontWeight: 'bold' }}>
                  {issue.category || issue.resourceType} —
                </Text>

                <Chip
                  textStyle={{ color: "#fff", fontWeight: "bold" }}
                  style={{
                    backgroundColor:
                      issue.severity === "Critical" ? "#b00020" :
                      issue.severity === "High" ? "#d32f2f" :
                      issue.severity === "Medium" ? "#f9a825" :
                      "#7e57c2"
                  }}
                >
                  {issue.severity}
                </Chip>
              </View>

              {/* Title */}
              <Text style={{ marginTop: 8, fontWeight: '600' }}>
                {issue.title || issue.issue}
              </Text>

              {/* Small subtle resource text */}
              {issue.resource ? (
                <Text style={{ marginTop: 4, color: "#777" }}>
                  Resource: {issue.resource}
                </Text>
              ) : null}

            </Card.Content>
          </Card>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 12 },
  headerCard: { marginBottom: 12 },
  title: { fontSize: 18, fontWeight: 'bold' },
  issueCard: { marginBottom: 12 }
});
