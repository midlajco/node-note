import express from "express"
import { getNotes,createNote,deleteNote,updateNote } from "../controllers/noteController.js";

const router =express.Router();

router.post("/",createNote);
router.get("/",getNotes);
router.put("/",updateNote);
router.delete("/",deleteNote);

export default router