import express from "express";
import Cita from "../models/Cita.js";

const router = express.Router();

// listar
router.get("/", async (req, res) => {
  try {
    const citas = await Cita.find().populate("pacienteId").populate("doctorId");
    res.json(citas);
  } catch (err) {
    res.status(500).json({ message: "Error al listar citas", error: err.message });
  }
});

// crear
router.post("/", async (req, res) => {
  try {
    const cita = new Cita(req.body);
    await cita.save();
    res.status(201).json(cita);
  } catch (err) {
    res.status(400).json({ message: "Error al crear cita", error: err.message });
  }
});

// actualizar
router.put("/:id", async (req, res) => {
  try {
    const updated = await Cita.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error al actualizar cita", error: err.message });
  }
});

// eliminar
router.delete("/:id", async (req, res) => {
  try {
    await Cita.findByIdAndDelete(req.params.id);
    res.json({ message: "Cita eliminada" });
  } catch (err) {
    res.status(400).json({ message: "Error al eliminar cita", error: err.message });
  }
});

export default router;
