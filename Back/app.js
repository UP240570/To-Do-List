const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());

// 🔌 Conexión a MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "todo_app",
});

db.connect((err) => {
  if (err) {
    console.log("Error conexión:", err);
  } else {
    console.log("Conectado a MySQL");
  }
});

// 📥 GET - obtener tareas
app.get("/todo", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(result); // 👈 incluye completed
    }
  });
});

// 📤 POST - crear tarea
app.post("/crear", (req, res) => {
  const { title, description } = req.body;

  db.query(
    "INSERT INTO tasks (title, description) VALUES (?, ?)",
    [title, description],
    (err, result) => {
      if (err) {
        res.status(500).send(err);
      } else {
        res.json({ message: "Tarea creada" });
      }
    }
  );
});

app.get("/todo/:title", (req, res) => {
  const { title } = req.params;

  db.query(
    "SELECT * FROM tasks WHERE title = ?",
    [title],
    (err, result) => {
      if (err) {
        res.status(500).send(err);
      } else {
        if (result.length === 0) {
          return res.status(404).json({ message: "No encontrada" });
        }

        res.json(result[0]); // 👈 una sola tarea
      }
    }
  );
});


app.delete("/eliminar/:title", (req, res) => {

  // 🔥 AQUÍ VA
  let title = req.params.title;
title.replace(/%20/g, " ");

  console.log("TITLE LIMPIO:", title);

  db.query(
    "DELETE FROM tasks WHERE title = ?",
    [title],
    (err, result) => {
      if (err) {
        console.error("ERROR:", err);
        return res.status(500).send(err);
      }

      res.json({ message: "Tarea eliminada" });
    }
  );
});

app.put("/editar/:title", async (req, res) => {
  const { title } = req.params;
  const { title: newTitle, description, completed } = req.body;

  try {
    const query = `
      UPDATE tasks 
      SET title = ?, description = ?, completed = ?
      WHERE title = ?
    `;

    await db.query(query, [newTitle, description, completed, title]);

    res.send("Tarea actualizada");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error");
  }
});

// ▶️ correr servidor
app.listen(3000, "0.0.0.0", () => {
  console.log("Servidor en puerto 3000");
});