export default function ResumePreview({ data }) {
  return (
    <div className="preview">
      <div className="preview-header">
        <h1>{data.fullName || "Your Name"}</h1>
        <div className="preview-contact">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.address && <span>{data.address}</span>}
        </div>
      </div>

      {data.summary && (
        <section>
          <h3>Summary</h3>
          <p>{data.summary}</p>
        </section>
      )}

      {data.experiences?.length > 0 && (
        <section>
          <h3>Experience</h3>
          {data.experiences.map((e, i) => (
            <div className="preview-item" key={i}>
              <div className="preview-item-header">
                <strong>{e.role}</strong>
                <span>{e.startDate}{e.endDate ? ` – ${e.endDate}` : ""}</span>
              </div>
              <div className="preview-company">{e.company}</div>
              <p>{e.description}</p>
            </div>
          ))}
        </section>
      )}

      {data.educations?.length > 0 && (
        <section>
          <h3>Education</h3>
          {data.educations.map((e, i) => (
            <div className="preview-item" key={i}>
              <div className="preview-item-header">
                <strong>{e.degree}</strong>
                <span>{e.year}</span>
              </div>
              <div className="preview-company">{e.institution}</div>
            </div>
          ))}
        </section>
      )}

      {data.skills?.length > 0 && (
        <section>
          <h3>Skills</h3>
          <div className="preview-skills">
            {data.skills.map((s, i) => <span className="preview-skill" key={i}>{s}</span>)}
          </div>
        </section>
      )}
    </div>
  );
}