import { Note } from "../models/note.js";

export const createNote = async (req, res) => {
  try {
    const { title, description } = req.body;

    // Validate title
    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    // Validate description
    if (!description || !description.trim()) {
      return res.status(400).json({
        message: "Description is required",
      });
    }

    // Save note
    const newNote = await Note.create({
      title,
      description,
    });

    res.status(201).json({
      message: "Note added successfully",
      note: newNote,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};
export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find();
    res.send(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const updateNote = async (req, res) => {
  try {
    const id = req.params.id;

    const updatedNote = await Note.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators:true
    });
    if (!updatedNote) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.json({
      message: "Note updated successfully",
      note: updatedNote,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedNote = await Note.findByIdAndDelete(id);

    if (!deletedNote) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.json({
      message: "Note deleted successfully",
      deletedNote,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};
