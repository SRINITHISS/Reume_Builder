const empty = { company: "", role: "", startDate: "", endDate: "", description: "" };

export default function StepExperience({ data, update }) {
  const list = data.experiences;

  const add = () => update({ experiences: [...list, { ...empty }] });
  const remove = (i) => update({ experiences: list.filter((_, idx) => idx !== i) });
  const change = (i, key, val) => {
    const next = list.map((item, idx) => idx === i ? { ...item, [key]: val } : item);
    update({ experiences: next });
  };

  return (
    <div className="form-section">
      <h2>Work Experience</h2>
      {list.map((exp, i) => (
        <div className="sub-card" key={i}>
          <label>Company<input value={exp.company} onChange={(e) => change(i, "company", e.target.value)} /></label>
          <label>Role<input value={exp.role} onChange={(e) => change(i, "role", e.target.value)} /></label>
          <div className="row-2">
            <label>Start<input value={exp.startDate} onChange={(e) => change(i, "startDate", e.target.value)} placeholder="Jan 2022" /></label>
            <label>End<input value={exp.endDate} onChange={(e) => change(i, "endDate", e.target.value)} placeholder="Present" /></label>
          </div>
          <label>Description<textarea value={exp.description} rows={3} onChange={(e) => change(i, "description", e.target.value)} /></label>
          <button className="btn-danger" onClick={() => remove(i)}>Remove</button>
        </div>
      ))}
      <button className="btn-secondary" onClick={add}>+ Add Experience</button>
    </div>
  );
}