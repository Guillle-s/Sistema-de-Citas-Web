import express from "express";
import Doctor from "../models/Doctor.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const docs = await Doctor.find();
  res.json(docs);
});

router.post("/", async (req, res) => {
  try {
    const doc = new Doctor(req.body);
    await doc.save();
    res.status(201).json(doc);
  } catch (err) {
    res.status(400).json({ message: "Error al crear doctor", error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updated = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error al actualizar", error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ message: "Doctor eliminado" });
  } catch (err) {
    res.status(400).json({ message: "Error al eliminar", error: err.message });
  }
});

export default router;
