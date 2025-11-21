import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: "username y password son requeridos" });
  const existing = await User.findOne({ username });
  if (existing) return res.status(400).json({ error: "Usuario ya existe" });
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  const u = new User({ username, password: hash });
  await u.save();
  res.json({ message: "Usuario creado" });
};

export const login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(400).json({ error: "Usuario o contraseña incorrectos" });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ error: "Usuario o contraseña incorrectos" });
  const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "8h" });
  res.json({ token });
};
