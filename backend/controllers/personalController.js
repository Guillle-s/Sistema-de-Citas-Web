import Personal from "../models/Personal.js";

export const listPersonal = async (req, res) => {
  const items = await Personal.find();
  res.json(items);
};

export const createPersonal = async (req, res) => {
  const data = req.body;
  // validaciones mínimas
  if (!data.nombre || !data.area || !data.puesto) return res.status(400).json({ error: "nombre, area y puesto son requeridos" });
  // evitar duplicados por nombre o cédula
  const exists = await Personal.findOne({ nombre: data.nombre });
  if (exists) return res.status(400).json({ error: "Ya existe personal con ese nombre" });
  const nuevo = new Personal(data);
  await nuevo.save();
  res.json(nuevo);
};

export const updatePersonal = async (req, res) => {
  const { id } = req.params;
  const updated = await Personal.findByIdAndUpdate(id, req.body, { new: true });
  res.json(updated);
};

export const deletePersonal = async (req, res) => {
  const { id } = req.params;
  const p = await Personal.findById(id);
  if (!p) return res.status(404).json({ error: "No encontrado" });
  if (p.ocupado) return res.status(400).json({ error: "No se puede eliminar personal ocupado" });
  await Personal.findByIdAndDelete(id);
  res.json({ message: "Eliminado" });
};
