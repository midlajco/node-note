import express from "express";
import noteRoutes from "./routes/noteRouter.js"

import { connectDB } from "./config/db.js";
import { Note } from "./models/note.js";

import "dotenv/config";
import { createNote, deleteNote, getNotes, updateNote } from "./controllers/noteController.js";
const app = express();

app.use(express.json());
app.use("/notes",noteRoutes);

app.get("/", (req, res) => {
  res.send("hi");
});


const startServer = async () => {
  await connectDB();

  app.listen(3000, () => {
    console.log("running");
  });
};

startServer();
