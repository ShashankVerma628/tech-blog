import "../styles/feedback.css";
import { useEffect } from "react";
import { useAppContext } from "../context/appContext";

// Shows why the last submit failed, inside the form it belongs to.
const Alert = () => {
  const { alertText, clearAlert } = useAppContext();

  // do not carry an old error over to another page
  useEffect(() => clearAlert, [clearAlert]);

  return (
    <div role="alert">
      {alertText && <p className="alert">{alertText}</p>}
    </div>
  );
};

export default Alert;
