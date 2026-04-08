import { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from "react-native";
import getTareas  from "./index"; // Asegúrate de exportar esta función en index.tsx

export default function FormTarea() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const crearTarea = async () => {
    try {
      const URL = "http://172.20.10.2:3000/crear"; // 👈 MISMA IP

      const response = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          description: description,
        }),
      });

      const data = await response.json();
      console.log("RESPUESTA:", data);

      // limpiar inputs
      setTitle("");
      setDescription("");

      // 🔥 refrescar lista automáticamente
      getTareas();

    } catch (error) {
      console.log("Error:", error);
    }
  };


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crear Tarea</Text>

      {/* 🔹 INPUT TITLE */}
      <TextInput
        style={styles.input}
        placeholder="Título..."
        value={title}
        onChangeText={setTitle}
      />

      {/* 🔹 INPUT DESCRIPTION */}
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Descripción..."
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
      />

      {/* 🔥 BOTÓN CREAR */}
      <Pressable style={styles.button} onPress={crearTarea}>
        <Text style={styles.buttonText}>Agregar tarea</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});