const empty = { institution: "", degree: "", year: "" };

export default function StepEducation({ data, update }) {
  const list = data.educations;

  const add = () => update({ educations: [...list, { ...empty }] });
  const remove = (i) => update({ educations: list.filter((_, idx) => idx !== i) });
  const change = (i, key, val) => {
    const next = list.map((item, idx) => idx === i ? { ...item, [key]: val } : item);
    update({ educations: next });
  };

  return (
    <div className="form-section">
      <h2>Education</h2>
      {list.map((edu, i) => (
        <div className="sub-card" key={i}>
          <label>Institution<input value={edu.institution} onChange={(e) => change(i, "institution", e.target.value)} /></label>
          <label>Degree<input value={edu.degree} onChange={(e) => change(i, "degree", e.target.value)} /></label>
          <label>Year<input value={edu.year} onChange={(e) => change(i, "year", e.target.value)} placeholder="2020" /></label>
          <button className="btn-danger" onClick={() => remove(i)}>Remove</button>
        </div>
      ))}
      <button className="btn-secondary" onClick={add}>+ Add Education</button>
    </div>
  );
}