import { useState } from "react";

// Field values plus the checks that run on submit.
// rules: { fieldName: (value) => "what is wrong" or a falsy value }
const useForm = (initialValues, rules) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const validate = () => {
    const found = {};
    Object.keys(rules).forEach((name) => {
      const message = rules[name](values[name].trim());
      if (message) found[name] = message;
    });
    setErrors(found);

    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) document.getElementById(firstInvalid)?.focus();
    return !firstInvalid;
  };

  const reset = () => setValues(initialValues);

  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: handleChange,
  });

  return { values, field, validate, reset };
};

export default useForm;
