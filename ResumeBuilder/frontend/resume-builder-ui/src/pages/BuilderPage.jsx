import { useState } from "react";
import StepPersonal from "../components/StepPersonal";
import StepExperience from "../components/StepExperience";
import StepEducation from "../components/StepEducation";
import StepSkills from "../components/StepSkills";
import ResumePreview from "../components/ResumePreview";
import { saveResume, updateResume } from "../api/resumeApi";
import { generatePDF } from "../utils/pdfExport";

const STEPS = ["Personal", "Experience", "Education", "Skills"];

const empty = {
  fullName: "", email: "", phone: "", address: "", summary: "",
  experiences: [], educations: [], skills: [],
};

export default function BuilderPage({ goHome, initial }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initial || empty);
  const [saved, setSaved] = useState(false);

  const update = (patch) => setData((d) => ({ ...d, ...patch }));

  const handleSave = async () => {
    try {
      let result;
      if (data.id) result = await updateResume(data.id, data);
      else result = await saveResume(data);
      setData(result);       // store returned id for future updates
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      alert("Failed to save. Is the backend running?");
    }
  };

  const stepProps = { data, update };

  return (
    <div className="builder-page">
      <div className="builder-left">
        <button className="back-btn" onClick={goHome}>← Back</button>

        <div className="step-tabs">
          {STEPS.map((s, i) => (
            <button
              key={s}
              className={`step-tab ${step === i ? "active" : ""}`}
              onClick={() => setStep(i)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="step-body">
          {step === 0 && <StepPersonal {...stepProps} />}
          {step === 1 && <StepExperience {...stepProps} />}
          {step === 2 && <StepEducation {...stepProps} />}
          {step === 3 && <StepSkills {...stepProps} />}
        </div>

        <div className="builder-actions">
          {step > 0 && (
            <button className="btn-secondary" onClick={() => setStep(step - 1)}>Back</button>
          )}
          {step < 3 && (
            <button className="btn-primary" onClick={() => setStep(step + 1)}>Next</button>
          )}
          {step === 3 && (
            <>
              <button className="btn-secondary" onClick={handleSave}>
                {saved ? "Saved ✓" : "Save"}
              </button>
              <button className="btn-primary" onClick={() => generatePDF(data)}>
                Download PDF
              </button>
            </>
          )}
        </div>
      </div>

      <div className="builder-right">
        <ResumePreview data={data} />
      </div>
    </div>
  );
}