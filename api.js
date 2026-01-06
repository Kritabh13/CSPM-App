// api.js
import axios from "axios";

// ⚠️ Change this if testing on a real phone or emulator
const BASE_URL = "https://larae-excessive-exothermically.ngrok-free.dev";

export const getScanSummary = async () => {
  const res = await axios.get(`${BASE_URL}/api/scan-summary`);
  return res.data;
};

export const startNewScan = async () => {
  const res = await axios.post(`${BASE_URL}/api/start-scan`);
  return res.data;
};

export const getReports = async () => {
  const res = await axios.get(`${BASE_URL}/api/reports`);
  return res.data.reports;
};
