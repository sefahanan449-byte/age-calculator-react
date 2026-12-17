export default function DateInput({ label, placeholder, value, onChange, error }) {
  const id = label.toLowerCase();
  return (
    <div className={`field ${error ? "error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <p className="error-msg">{error}</p>}
    </div>
  );
}