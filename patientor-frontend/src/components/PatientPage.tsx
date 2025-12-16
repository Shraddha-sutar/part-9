import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Patient, Entry, Diagnosis } from "../types";
import AddEntryForm from "./AddEntryForm";

const PatientPage: React.FC = () => {
  const { id } = useParams();
  const patientId = id as string;

  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);

  useEffect(() => {
    const fetchPatient = async () => {
      const { data } = await axios.get<Patient>(`http://localhost:3001/api/patients/${patientId}`);
      setPatient(data);
    };

    const fetchDiagnoses = async () => {
      const { data } = await axios.get<Diagnosis[]>(`http://localhost:3001/api/diagnoses`);
      setDiagnoses(data);
    };

    fetchPatient();
    fetchDiagnoses();
  }, [patientId]);

  const handleEntryAdded = (entry: Entry) => {
    if (patient) {
      setPatient({ ...patient, entries: [...patient.entries, entry] });
    }
  };

  if (!patient) return <div>Loading...</div>;

  return (
    <div>
      <h2>{patient.name}</h2>
      <p>SSN: {patient.ssn}</p>
      <p>Occupation: {patient.occupation}</p>
      <p>Gender: {patient.gender}</p>

      <h3>Entries</h3>
      {patient.entries.map((entry, idx) => (
        <div key={idx}>
          <p>Date: {entry.date}</p>
          <p>Description: {entry.description}</p>
          <p>Specialist: {entry.specialist}</p>
          {entry.type === "HealthCheck" && <p>Health Check Rating: {entry.healthCheckRating}</p>}
          {entry.type === "OccupationalHealthcare" && <p>Employer: {entry.employerName}</p>}
          {entry.type === "Hospital" && entry.discharge && (
            <p>Discharge: {entry.discharge.date} - {entry.discharge.criteria}</p>
          )}
          {entry.diagnosisCodes && (
            <ul>
              {entry.diagnosisCodes.map(code => (
                <li key={code}>{code} - {diagnoses.find(d => d.code === code)?.name}</li>
              ))}
            </ul>
          )}
        </div>
      ))}

      <h3>Add Entry</h3>
      <AddEntryForm patientId={patientId} onAdded={handleEntryAdded} diagnoses={diagnoses} />
    </div>
  );
};

export default PatientPage;
