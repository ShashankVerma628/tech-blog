import "../styles/comments.css";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/appContext";
import Comment from "./Comment";

const Comments = ({ blogId }) => {
  const { getComments, user } = useAppContext();
  const [comments, setComments] = useState([]);
  const [status, setStatus] = useState("loading");

  const loadComments = useCallback(async () => {
    setStatus("loading");
    try {
      setComments(await getComments(blogId));
      setStatus("ready");
    } catch (error) {
      setStatus("error");
    }
  }, [blogId, getComments]);

  useEffect(() => {
    loadComments();
  }, [loadComments]);

  const handleEdited = (edited) =>
    setComments(comments.map((c) => (c._id === edited._id ? edited : c)));

  const handleDeleted = (id) =>
    setComments(comments.filter((c) => c._id !== id));

  const count = comments.length;
  const isReady = status === "ready";

  return (
    <section className="comments" aria-labelledby="comments-title">
      <div className="comments-header">
        <h2 id="comments-title">
          {isReady && count > 0
            ? `${count} comment${count > 1 ? "s" : ""}`
            : "Comments"}
        </h2>
        <Link className="btn" to={`/add-comment/${blogId}`}>
          {user ? "Add a comment" : "Log in to comment"}
        </Link>
      </div>

      {status === "loading" && (
        <p className="comments-note" role="status">
          Loading comments…
        </p>
      )}
      {status === "error" && (
        <p className="comments-note">
          The comments did not load.{" "}
          <button type="button" className="text-btn" onClick={loadComments}>
            Try again
          </button>
        </p>
      )}
      {isReady && count === 0 && (
        <p className="comments-note">Nobody has commented on this post yet.</p>
      )}
      {isReady && count > 0 && (
        <ul>
          {comments.map((comment) => (
            <Comment
              key={comment._id}
              comment={comment}
              onEdited={handleEdited}
              onDeleted={handleDeleted}
            />
          ))}
        </ul>
      )}
    </section>
  );
};

export default Comments;
