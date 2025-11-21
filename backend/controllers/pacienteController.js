import Paciente from "../models/Paciente.js";
import Personal from "../models/Personal.js";

/**
 * obtener lista de pacientes
 */
export const listPacientes = async (req, res) => {
  const pacientes = await Paciente.find().populate("personal_asignado");
  res.json(pacientes);
};

/**
 * crear paciente:
 * body: { nombre, edad, enfermedad, seguro_social, area, personal_ids: [idDoctor, idEnfermero] }
 * La lógica busca la primera camilla libre en el área, la asigna y marca a los personales como ocupados.
 */
export const createPaciente = async (req, res) => {
  try {
    const { nombre, edad, enfermedad, seguro_social, area, personal_ids } = req.body;
    if (!nombre || !area) return res.status(400).json({ error: "nombre y area son requeridos" });

    // Obtener estado de camillas para área: en este diseño almacenamos camillas dinámicamente
    // Para simpleza, aquí calculamos camillas ocupadas contando pacientes existentes por area
    const pacientesEnArea = await Paciente.find({ area });
    const camillasTotalesPorArea = {
      "Urgencias": 5,
      "Hospitalización": 10,
      "UCI": 3,
      "Medicina General": 8
    };
    const total = camillasTotalesPorArea[area] ?? 5;
    const ocupadas = pacientesEnArea.length;
    if (ocupadas >= total) return res.status(400).json({ error: `No hay camillas disponibles en ${area}` });

    // Asignar primera camilla libre: tomamos (ocupadas + 1)
    const camillaAsignada = ocupadas + 1;

    // Validar personal a asignar (si vienen IDs)
    const personalObjs = [];
    if (Array.isArray(personal_ids)) {
      for (const pid of personal_ids) {
        const per = await Personal.findById(pid);
        if (!per) return res.status(400).json({ error: `Personal con id ${pid} no encontrado` });
        if (per.ocupado) return res.status(400).json({ error: `Personal ${per.nombre} ya está ocupado` });
        if (per.area !== area) return res.status(400).json({ error: `Personal ${per.nombre} no pertenece al área ${area}` });
        personalObjs.push(per);
      }
    }

    // crear paciente
    const paciente = new Paciente({
      nombre, edad, enfermedad, seguro_social, area,
      camilla: camillaAsignada,
      personal_asignado: personalObjs.map(p=>p._id)
    });
    await paciente.save();

    // marcar personal como ocupado
    for (const p of personalObjs) {
      p.ocupado = true;
      await p.save();
    }

    const pacientePop = await Paciente.findById(paciente._id).populate("personal_asignado");
    res.json(pacientePop);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error creando paciente" });
  }
};

/**
 * dar de alta (liberar camilla y personal). 
 * Implementación: elimina el registro del paciente y libera personal si no está asignado a otros pacientes.
 * Endpoint: PUT /api/pacientes/:id/alta
 */
export const altaPaciente = async (req, res) => {
  try {
    const { id } = req.params;
    const paciente = await Paciente.findById(id).populate("personal_asignado");
    if (!paciente) return res.status(404).json({ error: "Paciente no encontrado" });

    // liberar camilla logic: en este modelo eliminar paciente es suficiente,
    // pero necesitamos liberar personal si ya no están asignados a otros pacientes
    const personalList = paciente.personal_asignado || [];

    // eliminar paciente
    await Paciente.findByIdAndDelete(id);

    // para cada personal, comprobar si sigue asignado en otros pacientes
    for (const p of personalList) {
      const asignadoEnOtros = await Paciente.findOne({ personal_asignado: p._id });
      if (!asignadoEnOtros) {
        const per = await Personal.findById(p._id);
        if (per) {
          per.ocupado = false;
          await per.save();
        }
      }
    }

    res.json({ message: "Paciente dado de alta y recursos liberados" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al dar de alta" });
  }
};

/**
 * eliminar paciente (sin liberar personal automáticamente) - opcional
 */
export const deletePaciente = async (req, res) => {
  const { id } = req.params;
  await Paciente.findByIdAndDelete(id);
  res.json({ message: "Paciente eliminado" });
};
