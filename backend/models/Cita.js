import mongoose from "mongoose";

const citaSchema = new mongoose.Schema({
  pacienteId: { type: mongoose.Schema.Types.ObjectId, ref: "Paciente", required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  motivo: { type: String, required: true },
  fecha: { type: String, required: true }, // p. ej. '2025-11-20'
  hora: { type: String, required: true }   // p. ej. '09:30'
}, { timestamps: true });

export default mongoose.model("Cita", citaSchema);
