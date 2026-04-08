import { useLocalSearchParams, router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";

export default function EditarTarea() {
  const params = useLocalSearchParams();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    getTarea();
  }, []);

  // 🔹 Traer los datos de la tarea
  const getTarea = async () => {
    try {
      const URL = `http://172.16.100.191:3000/todo/${params.edit || params.tarea}`;
      const response = await fetch(URL);

      if (response.ok) {
        const data = await response.json();
        setTitle(data.title);
        setDescription(data.description);
      } else {
        console.log("Error al traer la tarea");
      }
    } catch (error) {
      console.log("Error al cargar", error);
    }
  };

  // 🔹 Guardar cambios
  const actualizarTarea = async () => {
    try {
      const URL = `http://172.16.100.191:3000/editar/${params.edit || params.tarea}`; // <-- ✅ corregido

      const response = await fetch(URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title,
          description: description,
        }),
      });

      if (response.ok) {
        console.log("Tarea actualizada");
        router.back(); // regresar
      } else {
        console.log("Error al actualizar");
      }
    } catch (error) {
      console.log("Error al actualizar", error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Editar Tarea</Text>

      <TextInput style={styles.input} value={title} onChangeText={setTitle} />
      <TextInput
        style={styles.input}
        value={description}
        onChangeText={setDescription}
      />

      <Pressable style={styles.button} onPress={actualizarTarea}>
        <Text style={{ color: "#fff" }}>Guardar cambios</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 24, marginBottom: 10 },
  input: { backgroundColor: "#fff", padding: 12, borderRadius: 10, marginBottom: 10 },
  button: { backgroundColor: "#1e88e5", padding: 15, borderRadius: 10, alignItems: "center" },
});