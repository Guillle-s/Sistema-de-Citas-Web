import express from "express";
import Paciente from "../models/Paciente.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const list = await Paciente.find();
  res.json(list);
});

router.post("/", async (req, res) => {
  try {
    const p = new Paciente(req.body);
    await p.save();
    res.status(201).json(p);
  } catch (err) {
    res.status(400).json({ message: "Error al crear paciente", error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updated = await Paciente.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error al actualizar paciente", error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Paciente.findByIdAndDelete(req.params.id);
    res.json({ message: "Paciente eliminado" });
  } catch (err) {
    res.status(400).json({ message: "Error al eliminar paciente", error: err.message });
  }
});

export default router;
