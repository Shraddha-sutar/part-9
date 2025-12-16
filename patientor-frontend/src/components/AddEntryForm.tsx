import React, { useState } from "react";
import { Entry, Diagnosis } from "../types";
import axios from "axios";

interface Props {
  patientId: string;
  onAdded: (entry: Entry) => void;
  diagnoses: Diagnosis[];
}

const AddEntryForm: React.FC<Props> = ({ patientId, onAdded, diagnoses }) => {
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [type, setType] = useState<"HealthCheck" | "Hospital" | "OccupationalHealthcare">("HealthCheck");
  const [healthCheckRating, setHealthCheckRating] = useState<number>(0);
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);
  const [employerName, setEmployerName] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      let newEntry: Entry = {
        date,
        description,
        specialist,
        type,
        diagnosisCodes: diagnosisCodes.length > 0 ? diagnosisCodes : undefined,
        ...(type === "HealthCheck" && { healthCheckRating }),
        ...(type === "OccupationalHealthcare" && { employerName }),
      } as Entry;

      const { data } = await axios.post<Entry>(`http://localhost:3001/api/patients/${patientId}/entries`, newEntry);
      onAdded(data);
      // reset form
      setDate("");
      setDescription("");
      setSpecialist("");
      setType("HealthCheck");
      setHealthCheckRating(0);
      setDiagnosisCodes([]);
      setEmployerName("");
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response) {
        alert(error.response.data.error);
      } else {
        alert("Unknown error occurred");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Date:</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      </div>

      <div>
        <label>Description:</label>
        <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} required />
      </div>

      <div>
        <label>Specialist:</label>
        <input type="text" value={specialist} onChange={(e) => setSpecialist(e.target.value)} required />
      </div>

      <div>
        <label>Type:</label>
        <select value={type} onChange={(e) => setType(e.target.value as any)}>
          <option value="HealthCheck">HealthCheck</option>
          <option value="Hospital">Hospital</option>
          <option value="OccupationalHealthcare">OccupationalHealthcare</option>
        </select>
      </div>

      {type === "HealthCheck" && (
        <div>
          <label>Health Check Rating (0-3):</label>
          <input type="number" min={0} max={3} value={healthCheckRating} onChange={(e) => setHealthCheckRating(Number(e.target.value))} />
        </div>
      )}

      {type === "OccupationalHealthcare" && (
        <div>
          <label>Employer Name:</label>
          <input type="text" value={employerName} onChange={(e) => setEmployerName(e.target.value)} />
        </div>
      )}

      <div>
        <label>Diagnosis Codes:</label>
        <select multiple value={diagnosisCodes} onChange={(e) => setDiagnosisCodes(Array.from(e.target.selectedOptions, o => o.value))}>
          {diagnoses.map(d => (
            <option key={d.code} value={d.code}>{d.code} - {d.name}</option>
          ))}
        </select>
      </div>

      <button type="submit">Add Entry</button>
    </form>
  );
};

export default AddEntryForm;
