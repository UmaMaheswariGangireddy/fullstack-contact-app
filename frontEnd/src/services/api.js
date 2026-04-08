import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // change if needed
});

export const createContact = (data) => API.post("/contacts", data);
export const getContacts = () => API.get("/contacts");
export const getSingleContact = (id) => API.get(`/contacts/${id}`);
export const updateContact = (id, data) => API.put(`/contacts/${id}`, data);
export const deleteContact = (id) => API.delete(`/contacts/${id}`);