import mongoose from "mongoose";

const pacienteSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  edad: { type: Number, required: true },
  telefono: String,
  correo: String
}, { timestamps: true });

export default mongoose.model("Paciente", pacienteSchema);
