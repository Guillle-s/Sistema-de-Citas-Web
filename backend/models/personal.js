import mongoose from "mongoose";

const personalSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  area: { type: String, required: true },
  puesto: { type: String, required: true }, // Doctor, Enfermero, Otro
  fecha_nacimiento: String,
  tipo_contratacion: String,
  sexo: String,
  ultimo_grado_estudio: String,
  especialidad: String,
  posgrado: String,
  cedula_profesional: String,
  domicilio: String,
  telefono: String,
  correo_electronico: String,
  fecha_ingreso: String,
  ocupado: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Personal", personalSchema);
