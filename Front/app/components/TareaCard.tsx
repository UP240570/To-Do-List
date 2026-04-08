import { View, Text, Pressable, TextInput, StyleSheet } from "react-native";
import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

interface TareaCardProps {
  title: string;
  description: string;
  completed: boolean;
  onDelete: (title: string) => void;
  onUpdate: (oldTitle: string, newTitle: string, newDesc: string) => void; // para actualizar desde el padre
  onToggle: (title: string) => void; // para marcar/desmarcar como completado
}

export default function TareaCard(props: TareaCardProps) {
  const [editing, setEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(props.title);
  const [newDesc, setNewDesc] = useState(props.description);

  return (
    <View style={styles.card}>

  {/* ✅ CHECKBOX */}
  <Pressable
    onPress={() => props.onToggle(props.title)}
    style={[
      styles.checkbox,
      props.completed && styles.checkboxActive
    ]}
  />

  {editing ? (
        // 🔹 Formulario de edición inline
        <View style={{ flex: 1 }}>
          <TextInput
            style={styles.input}
            value={newTitle}
            onChangeText={setNewTitle}
          />
          <TextInput
            style={styles.input}
            value={newDesc}
            onChangeText={setNewDesc}
          />
        </View>
      ) : (
        // 🔹 Mostrar título normal
        <Text
  style={[
    styles.text,
    props.completed && styles.textDone
  ]}
>
  {props.title}
</Text>
      )}

      {/* 🔥 Botones */}
      <View style={styles.buttons}>
        {editing ? (
          // 🔹 Guardar / Cancelar
          <>
            <Pressable
              style={styles.btnGray}
              onPress={() => {
                props.onUpdate(props.title, newTitle, newDesc); // llamar API
                setEditing(false);
              }}
            >
              <Ionicons name="checkmark" size={20} color="black" />
            </Pressable>
            <Pressable
              style={styles.btnRed}
              onPress={() => {
                setEditing(false);
                setNewTitle(props.title);
                setNewDesc(props.description);
              }}
            >
              <Ionicons name="close" size={20} color="white" />
            </Pressable>
          </>
        ) : (
          <>
            <Pressable
  onPress={() => router.push(`/tarea/${props.title}`)}
  style={({ pressed }) => [
    styles.btnGray,
    pressed && { opacity: 0.5 }
  ]}
>
  <Ionicons name="eye" size={20} color="black" />
</Pressable>

            <Pressable
              style={styles.btnYellow}
              onPress={() => setEditing(true)}
            >
              <Ionicons name="create" size={20} color="black" />
            </Pressable>

            <Pressable
              style={styles.btnRed}
              onPress={() => props.onDelete(props.title)}
            >
              <Ionicons name="trash" size={20} color="white" />
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    margin: 10,
  },
  text: {
    fontSize: 16,
    flex: 1,
  },
  buttons: {
    flexDirection: "row",
  },
  btnGray: {
    backgroundColor: "#ccc",
    padding: 8,
    borderRadius: 8,
    marginLeft: 6,
  },
  btnYellow: {
    backgroundColor: "#ffc107",
    padding: 8,
    borderRadius: 8,
    marginLeft: 6,
  },
  btnRed: {
    backgroundColor: "#f44336",
    padding: 8,
    borderRadius: 8,
    marginLeft: 6,
  },
  input: {
    backgroundColor: "#f0f0f0",
    padding: 6,
    borderRadius: 6,
    marginBottom: 5,
  },
  checkbox: {
  width: 22,
  height: 22,
  borderWidth: 2,
  borderColor: "#1e88e5",
  borderRadius: 6,
  marginRight: 10,
},

checkboxActive: {
  backgroundColor: "#1e88e5",
},

textDone: {
  textDecorationLine: "line-through",
  color: "gray",
},
});