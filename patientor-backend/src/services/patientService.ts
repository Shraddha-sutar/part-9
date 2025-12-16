import patients from "../data/patients";
import { Patient, NonSensitivePatient, Entry } from "../types";
import { v1 as uuid } from "uuid";

const getNonSensitivePatients = (): NonSensitivePatient[] => {
  return patients.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id, name, dateOfBirth, gender, occupation
  }));
};

const getPatientById = (id: string): Patient | undefined => {
  return patients.find(p => p.id === id);
};

const addPatient = (patient: Omit<Patient, "id" | "entries">): Patient => {
  const newPatient: Patient = {
    id: uuid(),
    entries: [],
    ...patient
  };
  patients.push(newPatient);
  return newPatient;
};

const addEntry = (id: string, entry: Omit<Entry, "id">): Entry => {
  const patient = patients.find(p => p.id === id);
  if (!patient) throw new Error("Patient not found");

  const newEntry: Entry = {
    id: uuid(),
    ...entry
  };

  patient.entries.push(newEntry);
  return newEntry;
};

export default { getNonSensitivePatients, getPatientById, addPatient, addEntry };
