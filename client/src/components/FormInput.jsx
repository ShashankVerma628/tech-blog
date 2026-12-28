import "../styles/form.css";

const FormInput = ({
  name,
  labelText,
  error,
  hint,
  type = "text",
  multiline,
  ...rest
}) => {
  const Field = multiline ? "textarea" : "input";
  const note = error || hint;

  return (
    <div className={`form-input ${error ? "has-error" : ""}`}>
      <label htmlFor={name}>{labelText}</label>
      <Field
        id={name}
        name={name}
        type={multiline ? undefined : type}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? `${name}-note` : undefined}
        {...rest}
      />
      {note && (
        <p id={`${name}-note`} className="form-note">
          {note}
        </p>
      )}
    </div>
  );
};

export default FormInput;
