import axios from "axios";
import { Entry, NewEntry, Patient } from "../types";

const handleEntryAdded = (
  newEntry: NewEntry,
  patientId: string,
  setPatient: React.Dispatch<React.SetStateAction<Patient | null>>
) => {
  axios
    .post<Entry>(`http://localhost:3001/api/patients/${patientId}/entries`, newEntry)
    .then(res => {
      setPatient(prev =>
        prev ? { ...prev, entries: prev.entries.concat(res.data) } : prev
      );
    })
    .catch(e => {
      console.error(e);
      alert("Failed to add entry");
    });
};

export default handleEntryAdded;
