import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";

interface Chauffeur {
  id: string;
  nom: string;
  cin: string;
  nPermis: string;
  dateDebut: string;
}

export default function ChauffeursScreen() {
  const [chauffeurs, setChauffeurs] = useState([
    { id: "1", nom: "Yasine Malwah", cin: "11223344", nPermis: "237592", dateDebut: "25/06/2025" },
    { id: "2", nom: "Eya Aloui", cin: "11552362", nPermis: "652312", dateDebut: "25/06/2025" },
    { id: "3", nom: "Bechir Malwah", cin: "14251632", nPermis: "963252", dateDebut: "24/06/2025" },
  ]);

  const renderItem = ({ item }: { item: Chauffeur }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{item.nom}</Text>
      <Text style={styles.cell}>{item.cin}</Text>
      <Text style={styles.cell}>{item.nPermis}</Text>
      <Text style={styles.cell}>{item.dateDebut}</Text>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.editBtn}>
          <Text style={{ color: "#fff" }}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteBtn}>
          <Text style={{ color: "#fff" }}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Liste des chauffeurs</Text>
        <TouchableOpacity style={styles.addBtn}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Add +</Text>
        </TouchableOpacity>
      </View>

      {/* Table header */}
      <View style={styles.tableHeader}>
        <Text style={styles.headerCell}>Nom</Text>
        <Text style={styles.headerCell}>CIN</Text>
        <Text style={styles.headerCell}>N° permis</Text>
        <Text style={styles.headerCell}>Date début</Text>
        <Text style={styles.headerCell}>Action</Text>
      </View>

      <FlatList
        data={chauffeurs}
        renderItem={renderItem}
        keyExtractor={(item: Chauffeur) => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#f2f2f2" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  title: { fontSize: 20, fontWeight: "bold" },
  addBtn: { backgroundColor: "#FFA500", padding: 10, borderRadius: 8 },
  tableHeader: { flexDirection: "row", backgroundColor: "#ddd", padding: 10 },
  headerCell: { flex: 1, fontWeight: "bold" },
  row: { flexDirection: "row", backgroundColor: "#fff", marginBottom: 2, padding: 10, alignItems: "center" },
  cell: { flex: 1 },
  actions: { flexDirection: "row", flex: 1, justifyContent: "space-around" },
  editBtn: { backgroundColor: "green", padding: 5, borderRadius: 5 },
  deleteBtn: { backgroundColor: "red", padding: 5, borderRadius: 5 },
});
