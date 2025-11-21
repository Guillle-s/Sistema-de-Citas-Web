import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "claveultrasecreta";

// Registro
router.post("/register", async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;
    if(!nombre || !email || !password) return res.status(400).json({ message: "Faltan datos" });
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Usuario ya existe" });

    const newUser = new User({ nombre, email, password, rol });
    await newUser.save();
    res.status(201).json({ message: "Usuario registrado" });
  } catch (err) {
    res.status(500).json({ message: "Error al registrar", error: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if(!email || !password) return res.status(400).json({ message: "Faltan datos" });

    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({ message: "Usuario no encontrado" });

    const valid = await bcrypt.compare(password, user.password);
    if(!valid) return res.status(401).json({ message: "Contraseña incorrecta" });

    const token = jwt.sign({ id: user._id, rol: user.rol, nombre: user.nombre }, JWT_SECRET, { expiresIn: "4h" });
    res.json({ token, rol: user.rol, nombre: user.nombre });
  } catch (err) {
    res.status(500).json({ message: "Error al iniciar sesión", error: err.message });
  }
});

export default router;
