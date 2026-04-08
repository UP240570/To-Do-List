import { useEffect, useState } from "react";
import {ScrollView, TextInput, StyleSheet, Pressable, Text,} from "react-native";
import TareaCard from "./components/TareaCard";
import { Ionicons } from "@expo/vector-icons";

export default function Index() {
  const [results, setResults] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  useEffect(() => { 
    console.log("Entre en pantalla"); 
    getTareas(); 
  }, []);

  const getTareas = async () => {
    try {
      const URL = "http://172.20.10.2:3000/todo";

      const response = await fetch(URL, {method: "GET"  });

      if (response.ok) {
        const data = await response.json();
        setResults(data);
      } else {
        console.error("Error en la respuesta del servidor");
      }
    } catch (error) {
      console.error("Error al obtener las tareas:");
    }
  };

  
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

const eliminarTarea = async (title: string) => {
  try {
    const URL = `http://172.20.10.2:3000/eliminar/${title}`;

    const response = await fetch(URL, {
      method: "DELETE",
    });

    const text = await response.text();
    console.log("ELIMINADO:", text);

    // 🔥 refrescar lista
    getTareas();

  } catch (error) {
    console.log("Error al eliminar:", error);
  }
};


const editarTarea = async (oldTitle: string, newTitle: string, newDescription: string) => {
  try {
    const URL = `http://172.20.10.2:3000/editar/${oldTitle}`;
    const response = await fetch(URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, description: newDescription }),
    });

    const text = await response.text();
    console.log("Editado:", text);

    getTareas(); // refrescar lista
  } catch (error) {
    console.log("Error al editar:", error);
  }
};

const toggleTarea = async (title: string) => {
  try {
    const tarea = results.find(t => t.title === title);
    if (!tarea) return;

    const URL = `http://172.20.10.2:3000/editar/${title}`;

    await fetch(URL, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: tarea.title,
        description: tarea.description,
        completed: !tarea.completed,
      }),
    });

    // 🔥 actualizar UI
    setResults(prev =>
      prev.map(t =>
        t.title === title
          ? { ...t, completed: !tarea.completed }
          : t
      )
    );

  } catch (error) {
    console.log(error);
  }
};
  return (
    <ScrollView>


    <TextInput
        style={styles.TextInput}
        placeholder="Título..."
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.TextInput}
        placeholder="Descripción..."
        value={description}
        onChangeText={setDescription}
      />

      <Pressable style={styles.button} onPress={crearTarea}>
        <Ionicons name="add" size={20} color="black" />
        
      </Pressable>


      {results.map((item) => (
  <TareaCard
    key={item.title}
    title={item.title}
    description={item.description}
    completed={item.completed}
    onDelete={eliminarTarea}
    onUpdate={editarTarea}
    onToggle={toggleTarea} // 👈 AQUÍ VA
  />
))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  TextInput: {
    height: 40, 
    borderColor: "gray", 
    borderWidth: 1, 
    marginBottom: 20, 
    paddingHorizontal: 10, 
    width: "60%", 
    alignSelf: "center", 
    borderRadius: 12, 
    alignItems: "center", 

  },

  button: {
    backgroundColor: "#10c5e5",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,       
    margin:  10,
    width: "5%",
    alignSelf: "center",
    alignItems: "center",
  }
  
});
