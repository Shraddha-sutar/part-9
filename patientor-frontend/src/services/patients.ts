import axios from "axios";
import { NonSensitivePatient } from "../types";

const baseUrl = "http://localhost:3001/api/patients";

const getPatients = async (): Promise<NonSensitivePatient[]> => {
  const { data } = await axios.get<NonSensitivePatient[]>(baseUrl);
  return data;
};

export default {
  getPatients
};
