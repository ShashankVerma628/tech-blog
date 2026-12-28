import "../styles/feedback.css";

// Used for empty, error and not found states.
const Notice = ({ title, children, onRetry, as: Heading = "h2" }) => {
  return (
    <div className="notice">
      <Heading>{title}</Heading>
      <p>{children}</p>
      {onRetry && (
        <button type="button" className="btn" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
};

export default Notice;
