const BASE = "http://localhost:8080/api/resumes";

export const saveResume = (data) =>
  fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then((r) => r.json());

export const updateResume = (id, data) =>
  fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then((r) => r.json());

export const getAllResumes = () => fetch(BASE).then((r) => r.json());

export const deleteResume = (id) =>
  fetch(`${BASE}/${id}`, { method: "DELETE" });