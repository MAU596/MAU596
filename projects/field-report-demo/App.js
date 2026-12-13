import React, {useState} from "react";
import {ScrollView, Text, View, Pressable, TextInput, StyleSheet} from "react-native";

const items = ["Entrance clear", "Lighting working", "Signage visible", "Equipment present"];
export default function App() {
  const [values, setValues] = useState({});
  const [notes, setNotes] = useState("");
  const done = items.every(item => values[item]);
  const report = items.map(item => item + ": " + (values[item] || "Pending")).join("\n");
  return <ScrollView contentContainerStyle={s.page}>
    <Text style={s.title}>Community facility review</Text>
    <Text>Fictional learning scenario • local state only</Text>
    {items.map(item => <View key={item} style={s.card}>
      <Text style={s.label}>{item}</Text>
      <View style={s.row}>{["Pass", "Review"].map(value =>
        <Pressable key={value} accessibilityRole="button"
          accessibilityState={{selected: values[item] === value}}
          onPress={() => setValues(old => ({...old, [item]: value}))}
          style={[s.button, values[item] === value && s.selected]}>
          <Text>{value}</Text>
        </Pressable>)}</View>
    </View>)}
    <TextInput style={s.card} value={notes} onChangeText={setNotes} placeholder="Fictional notes" multiline/>
    <Text style={s.label}>{done ? "Report preview" : "Complete every item to generate the report"}</Text>
    {done && <Text selectable style={s.card}>{report + "\nNotes: " + notes}</Text>}
    <Pressable style={s.button} onPress={() => {setValues({}); setNotes("");}}><Text>Reset</Text></Pressable>
  </ScrollView>;
}
const s = StyleSheet.create({
  page:{padding:24,paddingTop:56,backgroundColor:"#f1f5f9",flexGrow:1},
  title:{fontSize:25,fontWeight:"700",marginBottom:10},
  card:{padding:16,backgroundColor:"white",borderRadius:12,marginVertical:8},
  label:{fontSize:16,fontWeight:"600",marginVertical:8},
  row:{flexDirection:"row",gap:10},
  button:{padding:12,borderRadius:8,backgroundColor:"#e2e8f0",marginTop:8},
  selected:{backgroundColor:"#93c5fd"}
});
