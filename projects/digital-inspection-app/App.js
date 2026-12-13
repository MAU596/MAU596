import React, { useMemo, useState } from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, Pressable, View } from "react-native";

const INITIAL_ITEMS = [
  { id: "body", title: "Exterior bodywork", description: "Panels, bumpers and visible exterior condition" },
  { id: "glass", title: "Glass and mirrors", description: "Windscreen, windows and mirrors" },
  { id: "lights", title: "Lighting", description: "Headlights, indicators and rear lights" },
  { id: "tyres", title: "Tyres and wheels", description: "Visible tyre and wheel condition" },
  { id: "interior", title: "Interior", description: "Seats, dashboard and cabin condition" },
  { id: "safety", title: "Safety equipment", description: "Basic safety equipment presence" },
];

const OPTIONS = [
  { value: "OK", label: "OK", color: "#16794b", background: "#e7f5ed" },
  { value: "ATTENTION", label: "Needs attention", color: "#a45b08", background: "#fff3df" },
  { value: "UNCHECKED", label: "Not checked", color: "#526174", background: "#edf1f5" },
];

export default function App() {
  const [results, setResults] = useState({});
  const [notes, setNotes] = useState("");
  const [reference, setReference] = useState("DEMO-VEHICLE-001");

  const counts = useMemo(() => {
    const values = INITIAL_ITEMS.map((item) => results[item.id] || "UNCHECKED");
    return {
      total: INITIAL_ITEMS.length,
      ok: values.filter((value) => value === "OK").length,
      attention: values.filter((value) => value === "ATTENTION").length,
      unchecked: values.filter((value) => value === "UNCHECKED").length,
    };
  }, [results]);

  function setItemResult(id, value) {
    setResults((current) => ({ ...current, [id]: value }));
  }

  function resetInspection() {
    setResults({});
    setNotes("");
    setReference("DEMO-VEHICLE-001");
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f4f7fb" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>MOBILE APP DEMO</Text>
          <Text style={styles.title}>Digital Inspection</Text>
          <Text style={styles.subtitle}>A simple, structured condition checklist.</Text>
        </View>

        <View style={styles.panel}>
          <Text style={styles.label}>Reference ID</Text>
          <TextInput value={reference} onChangeText={setReference} style={styles.input} placeholder="Enter a demo reference" autoCapitalize="characters" />
          <Text style={styles.helper}>Use fictional references only. No personal or customer data.</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Inspection progress</Text>
          <View style={styles.summaryRow}>
            <SummaryValue value={counts.ok} label="OK" color="#16794b" />
            <SummaryValue value={counts.attention} label="Attention" color="#a45b08" />
            <SummaryValue value={counts.unchecked} label="Not checked" color="#526174" />
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${((counts.ok + counts.attention) / counts.total) * 100}%` }]} />
          </View>
          <Text style={styles.helper}>{counts.total - counts.unchecked} of {counts.total} items reviewed</Text>
        </View>

        <Text style={styles.sectionTitle}>Inspection checklist</Text>
        {INITIAL_ITEMS.map((item) => {
          const selected = results[item.id] || "UNCHECKED";
          const selectedOption = OPTIONS.find((option) => option.value === selected);
          return (
            <View key={item.id} style={styles.itemCard}>
              <View style={styles.itemHeading}>
                <View style={styles.itemText}>
                  <Text style={styles.itemTitle}>{item.title}</Text>
                  <Text style={styles.itemDescription}>{item.description}</Text>
                </View>
                <View style={[styles.statusPill, { backgroundColor: selectedOption.background }]}>
                  <Text style={[styles.statusText, { color: selectedOption.color }]}>{selectedOption.label}</Text>
                </View>
              </View>
              <View style={styles.optionRow}>
                {OPTIONS.map((option) => (
                  <Pressable key={option.value} onPress={() => setItemResult(item.id, option.value)} style={[styles.optionButton, selected === option.value && styles.optionSelected]}>
                    <Text style={[styles.optionLabel, selected === option.value && styles.optionLabelSelected]}>{option.label}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          );
        })}

        <View style={styles.panel}>
          <Text style={styles.label}>General notes</Text>
          <TextInput value={notes} onChangeText={setNotes} style={[styles.input, styles.notes]} placeholder="Add general observations..." multiline textAlignVertical="top" />
        </View>

        <View style={styles.footerActions}>
          <Pressable onPress={resetInspection} style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Reset demo</Text>
          </Pressable>
          <View style={styles.demoBadge}><Text style={styles.demoBadgeText}>LOCAL DEMO · NO DATA UPLOAD</Text></View>
        </View>
        <Text style={styles.disclaimer}>Educational prototype. Not an official vehicle inspection, safety certification or maintenance record.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function SummaryValue({ value, label, color }) {
  return (
    <View style={styles.summaryValue}>
      <Text style={[styles.summaryNumber, { color }]}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f4f7fb' },
  container: { padding: 20, paddingBottom: 40, maxWidth: 760, width: '100%', alignSelf: 'center' },
  header: { marginBottom: 22, marginTop: 10 },
  eyebrow: { color: '#3569a8', fontSize: 11, fontWeight: '800', letterSpacing: 1.5, marginBottom: 8 },
  title: { color: '#14263d', fontSize: 30, fontWeight: '800' },
  subtitle: { color: '#607086', fontSize: 14, marginTop: 6 },
  panel: { backgroundColor: '#ffffff', borderRadius: 16, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: '#e3eaf2' },
  label: { color: '#24364b', fontWeight: '700', fontSize: 13, marginBottom: 8 },
  input: { backgroundColor: '#f8fafc', borderWidth: 1, borderColor: '#dce5ef', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, color: '#17283e', fontSize: 14 },
  helper: { color: '#8290a2', fontSize: 11, marginTop: 8 },
  summaryCard: { backgroundColor: '#142b47', borderRadius: 18, padding: 18, marginBottom: 24 },
  summaryTitle: { color: '#ffffff', fontSize: 16, fontWeight: '700', marginBottom: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  summaryValue: { alignItems: 'center', flex: 1 },
  summaryNumber: { fontSize: 25, fontWeight: '800' },
  summaryLabel: { color: '#d2deeb', fontSize: 11, marginTop: 3 },
  progressTrack: { height: 7, borderRadius: 8, backgroundColor: '#36506d', overflow: 'hidden' },
  progressFill: { height: 7, backgroundColor: '#69c49a', borderRadius: 8 },
  sectionTitle: { color: '#172b43', fontSize: 19, fontWeight: '800', marginBottom: 12 },
  itemCard: { backgroundColor: '#ffffff', borderRadius: 14, padding: 15, marginBottom: 11, borderWidth: 1, borderColor: '#e3eaf2' },
  itemHeading: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 },
  itemText: { flex: 1 },
  itemTitle: { color: '#1d3048', fontSize: 15, fontWeight: '700' },
  itemDescription: { color: '#7b899a', fontSize: 11, marginTop: 4 },
  statusPill: { borderRadius: 20, paddingHorizontal: 9, paddingVertical: 5 },
  statusText: { fontSize: 10, fontWeight: '800' },
  optionRow: { flexDirection: 'row', gap: 7, marginTop: 14 },
  optionButton: { flex: 1, borderWidth: 1, borderColor: '#dce5ef', borderRadius: 9, paddingVertical: 9, alignItems: 'center' },
  optionSelected: { backgroundColor: '#eaf2fb', borderColor: '#3569a8' },
  optionLabel: { color: '#68788c', fontSize: 10, fontWeight: '600' },
  optionLabelSelected: { color: '#1d4f87', fontWeight: '800' },
  notes: { minHeight: 90 },
  footerActions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 2 },
  secondaryButton: { borderWidth: 1, borderColor: '#b8c7d8', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 11 },
  secondaryButtonText: { color: '#34506f', fontSize: 12, fontWeight: '700' },
  demoBadge: { backgroundColor: '#e6f4ec', borderRadius: 8, paddingHorizontal: 9, paddingVertical: 7 },
  demoBadgeText: { color: '#187247', fontSize: 9, fontWeight: '800', letterSpacing: 0.4 },
  disclaimer: { color: '#8a97a7', fontSize: 10, lineHeight: 15, marginTop: 18, textAlign: 'center' },
});