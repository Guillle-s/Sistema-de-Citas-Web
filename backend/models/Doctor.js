import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  especialidad: { type: String, required: true },
  telefono: String,
  correo: String
}, { timestamps: true });

export default mongoose.model("Doctor", doctorSchema);
