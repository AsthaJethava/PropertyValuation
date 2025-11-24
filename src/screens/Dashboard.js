import React from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import Header from "../components/Header";
import colors from "../theme/colors";

export default function Dashboard({ route, navigation }) {
  const { email } = route.params;

  const valuations = [
    { id: "1", name: "Residential Property - Ahmedabad" },
    { id: "2", name: "Commercial Shop - Gandhinagar" },
    { id: "3", name: "Plot - Surat" },
  ];

  return (
    <View style={styles.wrapper}>
      <Header />

      <View style={styles.container}>
        <View style={styles.topRow}>
          <Text style={styles.title}>Dashboard</Text>

          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => navigation.navigate("StartValuation")}
          >
            <Text style={styles.addText}>Add Property Valuation</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.welcome}>Welcome, {email}</Text>

        <Text style={styles.section}>Processed Valuations</Text>

        <FlatList
          data={valuations}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardText}>
                {item.id}. {item.name}
              </Text>
            </View>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: colors.white,
  },
  container: {
    padding: 20,
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  title: {
    fontSize: 24,
    color: colors.darkBlue,
    fontWeight: "700",
  },
  addBtn: {
    backgroundColor: colors.darkBlue,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
  },
  addText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "600",
  },
  welcome: {
    textAlign: "center",
    marginVertical: 15,
    fontSize: 18,
    fontWeight: "600",
    color: colors.textPrimary,
  },
  section: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.darkBlue,
    marginBottom: 10,
  },
  card: {
    borderWidth: 1,
    borderColor: colors.border,
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  cardText: {
    fontSize: 14,
    color: colors.textPrimary,
  },
});
