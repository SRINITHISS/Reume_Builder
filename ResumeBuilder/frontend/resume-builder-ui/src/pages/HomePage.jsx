import { useEffect, useState } from "react";
import { getAllResumes, deleteResume } from "../api/resumeApi";

export default function HomePage({ onNew, onEdit }) {
  const [resumes, setResumes] = useState([]);

  const load = () => getAllResumes().then(setResumes).catch(() => {});

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this resume?")) {
      await deleteResume(id);
      load();
    }
  };

  return (
    <div className="home-page">
      <div className="home-header">
        <h1>Resume Builder</h1>
        <button className="btn-primary" onClick={onNew}>+ New Resume</button>
      </div>

      {resumes.length === 0 ? (
        <p className="empty-msg">No resumes yet. Create your first one!</p>
      ) : (
        <div className="resume-list">
          {resumes.map((r) => (
            <div className="resume-card" key={r.id}>
              <div>
                <h3>{r.fullName || "Unnamed"}</h3>
                <p>{r.email}</p>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button className="btn-secondary" onClick={() => onEdit(r)}>Edit</button>
                <button className="btn-danger" onClick={() => handleDelete(r.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}