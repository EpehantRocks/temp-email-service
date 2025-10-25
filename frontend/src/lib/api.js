import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

export const generateAddress = () => axios.get(`${API_BASE}/api/generate`).then(r => r.data);
export const fetchEmails = (address) => axios.get(`${API_BASE}/api/emails/${encodeURIComponent(address)}`).then(r => r.data.emails);
export const deleteEmail = (id) => axios.delete(`${API_BASE}/api/emails/${id}`).then(r => r.data);
export const deleteByAddress = (address) => axios.delete(`${API_BASE}/api/address/${encodeURIComponent(address)}`).then(r => r.data);
