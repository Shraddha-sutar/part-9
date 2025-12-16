import { Patient, Gender } from "../types";

const patients: Patient[] = [
  {
    id: "1",
    name: "John Doe",
    ssn: "123-45-6789",
    dateOfBirth: "1980-01-01",
    gender: Gender.Male,
    occupation: "Engineer",
    entries: []
  },
  {
    id: "2",
    name: "Jane Smith",
    ssn: "987-65-4321",
    dateOfBirth: "1990-05-20",
    gender: Gender.Female,
    occupation: "Teacher",
    entries: []
  }
];

export default patients;
