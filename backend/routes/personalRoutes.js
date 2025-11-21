import express from "express";
import { listPersonal, createPersonal, updatePersonal, deletePersonal } from "../controllers/personalController.js";
import auth from "../middleware/auth.js"; // protege si quieres
const router = express.Router();

router.get("/", listPersonal);
router.post("/", /*auth,*/ createPersonal); // opcional auth
router.put("/:id", /*auth,*/ updatePersonal);
router.delete("/:id", /*auth,*/ deletePersonal);

export default router;
