import { useState } from "react";

export default function StepSkills({ data, update }) {
  const [input, setInput] = useState("");

  const add = () => {
    if (!input.trim()) return;
    update({ skills: [...data.skills, input.trim()] });
    setInput("");
  };

  const remove = (i) =>
    update({ skills: data.skills.filter((_, idx) => idx !== i) });

  return (
    <div className="form-section">
      <h2>Skills</h2>
      <div className="skill-input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="e.g. React, Java, SQL"
        />
        <button className="btn-primary" onClick={add}>Add</button>
      </div>
      <div className="skill-tags">
        {data.skills.map((s, i) => (
          <span className="skill-tag" key={i}>
            {s} <button onClick={() => remove(i)}>×</button>
          </span>
        ))}
      </div>
    </div>
  );
}