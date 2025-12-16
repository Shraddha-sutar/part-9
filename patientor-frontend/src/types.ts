export interface Diagnosis {
  code: string;
  name: string;
  latin?: string;
}

export type Gender = "male" | "female" | "other";

export interface Patient {
  id: string;
  name: string;
  ssn: string;
  occupation: string;
  gender: Gender;
  dateOfBirth: string;
  entries: Entry[];
}

// Non-sensitive patient info
export type NonSensitivePatient = Omit<Patient, "ssn" | "entries">;

// Base Entry type
interface BaseEntry {
  id: string;
  date: string;
  description: string;
  specialist: string;
  diagnosisCodes?: Array<Diagnosis['code']>;
}

// HealthCheck Entry
export interface HealthCheckEntry extends BaseEntry {
  type: "HealthCheck";
  healthCheckRating: number;
}

// Hospital Entry
export interface HospitalEntry extends BaseEntry {
  type: "Hospital";
  discharge: {
    date: string;
    criteria: string;
  };
}

// Occupational Healthcare Entry
export interface OccupationalHealthcareEntry extends BaseEntry {
  type: "OccupationalHealthcare";
  employerName: string;
}

// Union type of all entries
export type Entry = HealthCheckEntry | HospitalEntry | OccupationalHealthcareEntry;


// NewEntry type (without id, used when posting to backend)
export type NewEntry = Omit<Entry, "id">;
