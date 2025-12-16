// EntryDetails.tsx
import React from "react";
import { Entry, Diagnosis } from "../types";

interface Props {
  entry: Entry;
  diagnoses: Diagnosis[];
}

const EntryDetails: React.FC<Props> = ({ entry, diagnoses }) => {

  const getDiagnosisName = (code: string): string => {
    const found = diagnoses.find(d => d.code === code);
    return found ? found.name : "";
  };

  switch (entry.type) {
    case "HealthCheck":
      return (
        <div style={{ border: "1px solid black", padding: "8px", marginBottom: "8px" }}>
          <strong>{entry.date}</strong>
          <p>{entry.description}</p>
          <p>Health rating: {entry.healthCheckRating}</p>

          {entry.diagnosisCodes && (
            <ul>
              {entry.diagnosisCodes.map(code => (
                <li key={code}>
                  {code} {getDiagnosisName(code)}
                </li>
              ))}
            </ul>
          )}
        </div>
      );

    case "OccupationalHealthcare":
      return (
        <div style={{ border: "1px solid black", padding: "8px", marginBottom: "8px" }}>
          <strong>{entry.date}</strong>
          <p>{entry.description}</p>
          <p>Employer: {entry.employerName}</p>

          {entry.diagnosisCodes && (
            <ul>
              {entry.diagnosisCodes.map(code => (
                <li key={code}>
                  {code} {getDiagnosisName(code)}
                </li>
              ))}
            </ul>
          )}
        </div>
      );

    case "Hospital":
      return (
        <div style={{ border: "1px solid black", padding: "8px", marginBottom: "8px" }}>
          <strong>{entry.date}</strong>
          <p>{entry.description}</p>
          <p>
            Discharge: {entry.discharge.date} – {entry.discharge.criteria}
          </p>

          {entry.diagnosisCodes && (
            <ul>
              {entry.diagnosisCodes.map(code => (
                <li key={code}>
                  {code} {getDiagnosisName(code)}
                </li>
              ))}
            </ul>
          )}
        </div>
      );

    default:
      return assertNever(entry);
  }
};

const assertNever = (value: never): never => {
  throw new Error(`Unhandled entry type: ${JSON.stringify(value)}`);
};

export default EntryDetails;
