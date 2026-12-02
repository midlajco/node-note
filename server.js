import express from "express";

import { connectDB } from "./db.js";
import { Note } from "./models/note.js";

import "dotenv/config";
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("hi");
});

app.post("/notes", async (req, res) => {
    try {
        const { title, description } = req.body;

        // Validate title
        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        // Validate description
        if (!description || !description.trim()) {
            return res.status(400).json({
                message: "Description is required"
            });
        }

        // Save note
        const newNote = await Note.create({
            title,
            description
        });

        res.status(201).json({
            message: "Note added successfully",
            note: newNote
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
});

app.get("/notes", async (req, res) => {
  try {
    const notes = await Note.find();
    res.send(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.delete("/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedNote = await Note.findByIdAndDelete(id);

    if (!deletedNote) {
      return res.status(404).json({
        message: "Note not found"
      });
    }

    res.json({
      message: "Note deleted successfully",
      deletedNote
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
});

app.put("/notes/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const updatedNote = await Note.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        res.json({
            message: "Note updated successfully",
            note: updatedNote
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


const startServer = async () => {
  await connectDB();

  app.listen(3000, () => {
    console.log("running");
  });
};

startServer();
