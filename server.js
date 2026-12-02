import express from "express";

import { connectDB } from "./config/db.js";
import { Note } from "./models/note.js";

import "dotenv/config";
import { createNote, deleteNote, getNotes, updateNote } from "./controllers/noteController.js";
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("hi");
});

app.post("/notes",createNote)

app.get("/notes",getNotes);


app.delete("/notes/:id",deleteNote);

app.put("/notes/:id",updateNote);


const startServer = async () => {
  await connectDB();

  app.listen(3000, () => {
    console.log("running");
  });
};

startServer();
