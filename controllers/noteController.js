import { Note } from "../models/note.js";

export const createNote = async (req, res,next) => {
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
    next(error)
  }
};
export const getNotes = async (req, res,next) => {
  try {
    const notes = await Note.find();
    res.send(notes);
  } catch (error) {
    next(error)
  }
};
export const updateNote = async (req, res,next) => {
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
  next(error)
  }
};
export const deleteNote = async (req, res,next) => {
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
   next(error)
  }
};
