import { useState } from "react";
import { useAppContext } from "../context/appContext";
import { formatDate } from "../utils/posts";
import useForm from "../utils/useForm";
import { commentRules } from "../utils/rules";
import ConfirmDelete from "./ConfirmDelete";
import FormInput from "./FormInput";

const EditComment = ({ comment, onSaved, onCancel }) => {
  const { editComment, isSaving } = useAppContext();
  const fieldName = `comment-${comment._id}`;
  const { values, field, validate } = useForm(
    { [fieldName]: comment.commentContent },
    { [fieldName]: commentRules.comment }
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const content = values[fieldName].trim();
    if (await editComment(comment._id, content)) onSaved(content);
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <FormInput
        labelText="Edit comment"
        multiline
        rows="3"
        autoFocus
        {...field(fieldName)}
      />
      <div className="form-actions">
        <button className="btn" type="submit" disabled={isSaving}>
          Save comment
        </button>
        <button className="text-btn" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

const Comment = ({ comment, onEdited, onDeleted }) => {
  const { user, deleteComment } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);

  const handleSaved = (commentContent) => {
    onEdited({ ...comment, commentContent });
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (await deleteComment(comment._id)) onDeleted(comment._id);
  };

  return (
    <li className="comment with-margin">
      <div className="margin-note">
        <p className="post-author">{comment.username}</p>
        <p>
          <time dateTime={comment.createdAt}>
            {formatDate(comment.createdAt)}
          </time>
        </p>
      </div>
      {isEditing ? (
        <EditComment
          comment={comment}
          onSaved={handleSaved}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <div>
          <p className="comment-text">{comment.commentContent}</p>
          {user?.username === comment.username && (
            <div className="actions">
              <button
                type="button"
                className="text-btn"
                onClick={() => setIsEditing(true)}
              >
                Edit<span className="sr-only"> comment</span>
              </button>
              <ConfirmDelete item="comment" onConfirm={handleDelete} />
            </div>
          )}
        </div>
      )}
    </li>
  );
};

export default Comment;
