import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function IssueDetailsScreen({ route }) {
  const { issue } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{issue.title}</Text>

      <View style={styles.row}>
        <Text style={styles.category}>{issue.category}</Text>
        <View style={[styles.badge, getSeverityStyle(issue.severity)]}>
          <Text style={styles.badgeText}>{issue.severity}</Text>
        </View>
      </View>

      {issue.resource && (
        <>
          <Text style={styles.sectionTitle}>Resource</Text>
          <Text style={styles.text}>{issue.resource}</Text>
        </>
      )}

      <Text style={styles.sectionTitle}>Description</Text>
      <Text style={styles.text}>{issue.description || "No description available"}</Text>

      <Text style={styles.sectionTitle}>Recommendation</Text>
      <Text style={styles.text}>{issue.recommendation || "No recommendation available"}</Text>
    </ScrollView>
  );
}

const getSeverityStyle = severity => {
  switch (severity) {
    case "Critical": return { backgroundColor: "#b00020" };
    case "High": return { backgroundColor: "#d32f2f" };
    case "Medium": return { backgroundColor: "#f9a825" };
    default: return { backgroundColor: "#7e57c2" };
  }
};

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  category: { fontSize: 16, color: "#444" },
  badge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 8 },
  badgeText: { color: "white", fontWeight: "bold" },
  sectionTitle: { marginTop: 18, fontSize: 16, fontWeight: "bold" },
  text: { fontSize: 15, marginTop: 6, color: "#333" }
});
