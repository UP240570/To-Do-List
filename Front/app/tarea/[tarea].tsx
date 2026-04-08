import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, Text, View, Image, StyleSheet } from "react-native";

export default function TareaDetailScreen() {
  const params = useLocalSearchParams();
  const [tareaData, setTareaData] = useState<any>(null);

  useEffect(() => {
    console.log("Entre en pantalla");
    getTareaData();
  }, []);

  const getTareaData = async () => {
    try {
      const URL = `http://172.20.10.2:3000/todo/${params.tarea}`;
      const response = await fetch(URL);

      if (response.ok) {
        const data = await response.json();
        setTareaData(data);
      } else {
        console.log("Bad request");
      }
    } catch (error) {
      console.log("Ocurrió un error");
    }
  };

  if (!tareaData) {
    return <Text style={styles.loading}>Cargando...</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <Text style={styles.title}>
        {tareaData.title}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Descripción:</Text>
        <Text style={styles.value}>{tareaData.description}</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f2f2f2"
  },

  loading: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 20
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
    textTransform: "capitalize"
  },

  image: {
    width: 200,
    height: 200,
    marginBottom: 20
  },

  card: {
    width: "100%",
    backgroundColor: "#107be5",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: "center"
  },

  label: {
    fontSize: 16,
    color: "white",
    fontWeight: "bold"
  },

  value: {
    fontSize: 18,
    color: "white"
  }

});