export default function StepPersonal({ data, update }) {
  const field = (key) => ({
    value: data[key],
    onChange: (e) => update({ [key]: e.target.value }),
  });

  return (
    <div className="form-section">
      <h2>Personal Info</h2>
      <label>Full Name<input {...field("fullName")} placeholder="John Doe" /></label>
      <label>Email<input {...field("email")} placeholder="john@email.com" /></label>
      <label>Phone<input {...field("phone")} placeholder="+91 9876543210" /></label>
      <label>Address<input {...field("address")} placeholder="Mumbai, India" /></label>
      <label>Summary<textarea {...field("summary")} rows={4} placeholder="Brief professional summary..." /></label>
    </div>
  );
}