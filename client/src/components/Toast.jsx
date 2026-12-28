import "../styles/feedback.css";
import { useAppContext } from "../context/appContext";

const Toast = () => {
  const { toast } = useAppContext();
  return (
    <div className="toast-area" role="status">
      {toast && <p className={`toast ${toast.type}`}>{toast.text}</p>}
    </div>
  );
};

export default Toast;
