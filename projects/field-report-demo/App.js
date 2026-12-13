import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  View,
} from "react-native";

const CHECKS = [
  { id: "entrance", title: "Entrance clear", detail: "Access routes and entry points" },
  { id: "lighting", title: "Lighting working", detail: "Visible lights and switches" },
  { id: "signage", title: "Signage visible", detail: "Directional and information signs" },
  { id: "equipment", title: "Equipment present", detail: "Expected basic equipment" },
];

const OPTIONS = [
  { value: "PASS", label: "Pass" },
  { value: "REVIEW", label: "Review" },
];

export default function App() {
  const [answers, setAnswers] = useState({});
  const [notes, setNotes] = useState("");

  const summary = useMemo(() => {
    const values = CHECKS.map((item) => answers[item.id]);
    return {
      total: CHECKS.length,
      reviewed: values.filter(Boolean).length,
      passed: values.filter((value) => value === "PASS").length,
      review: values.filter((value) => value === "REVIEW").length,
    };
  }, [answers]);

  const complete = summary.reviewed === summary.total;

  const report = useMemo(() => {
    const lines = CHECKS.map((item) => {
      return item.title + ": " + (answers[item.id] || "Not reviewed");
    });
    return [
      "COMMUNITY FACILITY REVIEW",
      "Reference: DEMO-REPORT-001",
      "",
      ...lines,
      "",
      "General notes: " + (notes.trim() || "None"),
      "",
      "This is a fictional demonstration report.",
    ].join("\n");
  }, [answers, notes]);

  function updateAnswer(id, value) {
    setAnswers((current) => ({ ...current, [id]: value }));
  }

  function resetForm() {
    setAnswers({});
    setNotes("");
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#10243d" />
      <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>FIELD WORKFLOW / DEMO</Text>
          <Text style={styles.title}>Digital Field Report</Text>
          <Text style={styles.subtitle}>
            A guided checklist that turns observations into a structured report.
          </Text>
          <View style={styles.heroMeta}>
            <View style={styles.metaDot} />
            <Text style={styles.metaText}>FICTIONAL SCENARIO · LOCAL ONLY</Text>
          </View>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>Review progress</Text>
            <Text style={styles.summaryCount}>{summary.reviewed}/{summary.total}</Text>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: (summary.reviewed / summary.total) * 100 + "%" },
              ]}
            />
          </View>
          <View style={styles.statsRow}>
            <SummaryStat label="Passed" value={summary.passed} tone="success" />
            <SummaryStat label="Review" value={summary.review} tone="warning" />
            <SummaryStat label="Pending" value={summary.total - summary.reviewed} tone="neutral" />
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Checklist</Text>
          <Text style={styles.sectionCaption}>Select a result for each item</Text>
        </View>

        {CHECKS.map((item, index) => {
          const selected = answers[item.id];
          return (
            <View key={item.id} style={styles.checkCard}>
              <View style={styles.checkTop}>
                <View style={styles.numberCircle}>
                  <Text style={styles.numberText}>0{index + 1}</Text>
                </View>
                <View style={styles.checkCopy}>
                  <Text style={styles.checkTitle}>{item.title}</Text>
                  <Text style={styles.checkDetail}>{item.detail}</Text>
                </View>
                {selected ? (
                  <View style={[styles.statusPill, selected === "PASS" ? styles.passPill : styles.reviewPill]}>
                    <Text style={[styles.statusText, selected === "PASS" ? styles.passText : styles.reviewText]}>
                      {selected}
                    </Text>
                  </View>
                ) : (
                  <View style={styles.pendingPill}>
                    <Text style={styles.pendingText}>PENDING</Text>
                  </View>
                )}
              </View>
              <View style={styles.optionsRow}>
                {OPTIONS.map((option) => (
                  <Pressable
                    key={option.value}
                    accessibilityRole="button"
                    accessibilityState={{ selected: selected === option.value }}
                    onPress={() => updateAnswer(item.id, option.value)}
                    style={[
                      styles.optionButton,
                      selected === option.value && (
                        option.value === "PASS" ? styles.passSelected : styles.reviewSelected
                      ),
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        selected === option.value && styles.optionTextSelected,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          );
        })}

        <View style={styles.notesCard}>
          <Text style={styles.inputLabel}>General notes</Text>
          <Text style={styles.inputHint}>Add fictional observations for this demo.</Text>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Write a short note..."
            placeholderTextColor="#8b9aab"
            multiline
            textAlignVertical="top"
            style={styles.notesInput}
          />
        </View>

        <View style={styles.reportCard}>
          <View style={styles.reportHeader}>
            <View>
              <Text style={styles.reportEyebrow}>OUTPUT</Text>
              <Text style={styles.reportTitle}>Report preview</Text>
            </View>
            <View style={[styles.statusPill, complete ? styles.passPill : styles.pendingPill]}>
              <Text style={[styles.statusText, complete ? styles.passText : styles.pendingText]}>
                {complete ? "READY" : "INCOMPLETE"}
              </Text>
            </View>
          </View>
          {complete ? (
            <Text selectable style={styles.reportText}>{report}</Text>
          ) : (
            <Text style={styles.reportPlaceholder}>
              Complete all four checklist items to generate the report preview.
            </Text>
          )}
        </View>

        <View style={styles.footerRow}>
          <Text style={styles.footerNote}>Prototype only · No data is uploaded</Text>
          <Pressable accessibilityRole="button" onPress={resetForm} style={styles.resetButton}>
            <Text style={styles.resetText}>Reset demo</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SummaryStat({ label, value, tone }) {
  const valueStyle = tone === "success"
    ? styles.successValue
    : tone === "warning"
      ? styles.warningValue
      : styles.neutralValue;

  return (
    <View style={styles.stat}>
      <Text style={[styles.statValue, valueStyle]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f1f5f9" },
  page: { padding: 18, paddingBottom: 42, maxWidth: 760, width: "100%", alignSelf: "center" },
  hero: { backgroundColor: "#10243d", borderRadius: 20, padding: 22, marginTop: 8, marginBottom: 16 },
  eyebrow: { color: "#78d7c5", fontSize: 10, fontWeight: "800", letterSpacing: 1.8, marginBottom: 12 },
  title: { color: "#ffffff", fontSize: 27, fontWeight: "800" },
  subtitle: { color: "#c5d3e2", fontSize: 13, lineHeight: 20, marginTop: 8, maxWidth: 430 },
  heroMeta: { flexDirection: "row", alignItems: "center", marginTop: 18 },
  metaDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#78d7c5", marginRight: 8 },
  metaText: { color: "#9db1c7", fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  summaryCard: { backgroundColor: "#ffffff", borderRadius: 16, padding: 17, marginBottom: 22, borderWidth: 1, borderColor: "#e1e8f0" },
  summaryHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  summaryTitle: { color: "#20344c", fontSize: 15, fontWeight: "800" },
  summaryCount: { color: "#2563a6", fontSize: 15, fontWeight: "800" },
  progressTrack: { height: 7, borderRadius: 8, backgroundColor: "#e6edf4", overflow: "hidden" },
  progressFill: { height: 7, borderRadius: 8, backgroundColor: "#22a47a" },
  statsRow: { flexDirection: "row", justifyContent: "space-around", marginTop: 16 },
  stat: { alignItems: "center", flex: 1 },
  statValue: { fontSize: 22, fontWeight: "800" },
  statLabel: { color: "#7a899a", fontSize: 11, marginTop: 3 },
  successValue: { color: "#16835c" },
  warningValue: { color: "#b7791f" },
  neutralValue: { color: "#62758a" },
  sectionHeading: { marginBottom: 10 },
  sectionTitle: { color: "#1d3048", fontSize: 19, fontWeight: "800" },
  sectionCaption: { color: "#7b899a", fontSize: 12, marginTop: 4 },
  checkCard: { backgroundColor: "#ffffff", borderRadius: 14, padding: 15, marginBottom: 10, borderWidth: 1, borderColor: "#e1e8f0" },
  checkTop: { flexDirection: "row", alignItems: "center" },
  numberCircle: { width: 31, height: 31, borderRadius: 10, backgroundColor: "#eaf2fb", alignItems: "center", justifyContent: "center", marginRight: 11 },
  numberText: { color: "#3569a8", fontSize: 10, fontWeight: "800" },
  checkCopy: { flex: 1 },
  checkTitle: { color: "#23374e", fontSize: 14, fontWeight: "700" },
  checkDetail: { color: "#8795a5", fontSize: 10, marginTop: 3 },
  statusPill: { borderRadius: 18, paddingHorizontal: 9, paddingVertical: 5 },
  passPill: { backgroundColor: "#e3f5ec" },
  reviewPill: { backgroundColor: "#fff2dd" },
  pendingPill: { backgroundColor: "#edf1f5", borderRadius: 18, paddingHorizontal: 9, paddingVertical: 5 },
  statusText: { fontSize: 9, fontWeight: "800", letterSpacing: 0.4 },
  passText: { color: "#16794b" },
  reviewText: { color: "#a45b08" },
  pendingText: { color: "#6d7d90", fontSize: 9, fontWeight: "800" },
  optionsRow: { flexDirection: "row", gap: 8, marginTop: 13 },
  optionButton: { flex: 1, borderRadius: 9, borderWidth: 1, borderColor: "#dce5ef", paddingVertical: 9, alignItems: "center", backgroundColor: "#fbfcfe" },
  passSelected: { backgroundColor: "#e3f5ec", borderColor: "#74c69d" },
  reviewSelected: { backgroundColor: "#fff2dd", borderColor: "#e7bd72" },
  optionText: { color: "#64758a", fontSize: 11, fontWeight: "700" },
  optionTextSelected: { color: "#20344c" },
  notesCard: { backgroundColor: "#ffffff", borderRadius: 14, padding: 16, marginTop: 8, borderWidth: 1, borderColor: "#e1e8f0" },
  inputLabel: { color: "#23374e", fontSize: 14, fontWeight: "800" },
  inputHint: { color: "#8795a5", fontSize: 11, marginTop: 4, marginBottom: 10 },
  notesInput: { minHeight: 82, borderRadius: 10, borderWidth: 1, borderColor: "#dce5ef", backgroundColor: "#f8fafc", padding: 12, color: "#20344c", fontSize: 13 },
  reportCard: { backgroundColor: "#ffffff", borderRadius: 14, padding: 17, marginTop: 14, borderWidth: 1, borderColor: "#d9e5ef" },
  reportHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  reportEyebrow: { color: "#3569a8", fontSize: 9, fontWeight: "800", letterSpacing: 1.5 },
  reportTitle: { color: "#20344c", fontSize: 17, fontWeight: "800", marginTop: 3 },
  reportText: { color: "#42566d", fontSize: 12, lineHeight: 19, backgroundColor: "#f7fafc", borderRadius: 10, padding: 13 },
  reportPlaceholder: { color: "#8291a3", fontSize: 12, lineHeight: 18, backgroundColor: "#f7fafc", borderRadius: 10, padding: 13 },
  footerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 18 },
  footerNote: { color: "#8a98a8", fontSize: 10 },
  resetButton: { paddingHorizontal: 13, paddingVertical: 9, borderRadius: 9, borderWidth: 1, borderColor: "#bdcad8" },
  resetText: { color: "#34506f", fontSize: 11, fontWeight: "700" },
});
