import express from "express";
import patientService from "../services/patientService";

const router = express.Router();

router.get("/", (_req, res) => {
  res.send(patientService.getNonSensitivePatients());
});

router.get("/:id", (req, res) => {
  const patient = patientService.getPatientById(req.params.id);
  if (patient) res.send(patient);
  else res.status(404).send({ error: "Patient not found" });
});

router.post("/", (req, res) => {
  try {
    const newPatient = patientService.addPatient(req.body);
    res.json(newPatient);
  } catch (e: any) {
    res.status(400).send({ error: e.message });
  }
});

router.post("/:id/entries", (req, res) => {
  try {
    const entry = patientService.addEntry(req.params.id, req.body);
    res.json(entry);
  } catch (e: any) {
    res.status(400).send({ error: e.message });
  }
});

export default router;
