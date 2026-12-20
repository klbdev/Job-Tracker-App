interface Props {
  label: string;
  name: string;
  required?: boolean;
  maxWidth?: string;
}

function DateInput({ label, name, required, maxWidth }: Props) {
  return (
    <div className="mb-3" style={{ maxWidth: `${maxWidth}px` }}>
      <label htmlFor={name} className="form-label">
        {label}
        {required && <span className="text-danger"> *</span>}
      </label>
      <input
        id={name}
        type="date"
        name={name}
        className="form-control"
        required={required}
      />
    </div>
  );
}

export default DateInput;
