import { useEffect, useRef, useState } from "react";
import { useAppContext } from "../context/appContext";

// A delete button that asks once more before it calls onConfirm.
const ConfirmDelete = ({ item, onConfirm }) => {
  const { isSaving } = useAppContext();
  const [isAsking, setIsAsking] = useState(false);
  const deleteButton = useRef(null);
  const keepButton = useRef(null);
  const wasAsking = useRef(false);

  // keep keyboard focus in place while the buttons swap
  useEffect(() => {
    if (isAsking) keepButton.current.focus();
    else if (wasAsking.current) deleteButton.current.focus();
    wasAsking.current = isAsking;
  }, [isAsking]);

  if (!isAsking) {
    return (
      <button
        type="button"
        className="text-btn"
        ref={deleteButton}
        onClick={() => setIsAsking(true)}
      >
        Delete<span className="sr-only"> {item}</span>
      </button>
    );
  }

  return (
    <div className="confirm" role="group" aria-label={`Delete this ${item}?`}>
      <p>Delete this {item}? You cannot undo this.</p>
      <button
        type="button"
        className="text-btn danger"
        disabled={isSaving}
        onClick={onConfirm}
      >
        Yes, delete
      </button>
      <button
        type="button"
        className="text-btn"
        ref={keepButton}
        onClick={() => setIsAsking(false)}
      >
        Keep it
      </button>
    </div>
  );
};

export default ConfirmDelete;
