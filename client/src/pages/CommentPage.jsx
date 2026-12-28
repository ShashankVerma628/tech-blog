import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Alert, FormInput } from "../components";
import { useAppContext } from "../context/appContext";
import { commentRules } from "../utils/rules";
import useForm from "../utils/useForm";
import usePageTitle from "../utils/usePageTitle";

const CommentPage = () => {
  const { blogId } = useParams();
  const navigate = useNavigate();
  const { addComment, isSaving, singleBlog, getSingleBlog } = useAppContext();
  const { values, field, validate } = useForm({ comment: "" }, commentRules);
  usePageTitle("Add a comment");

  // the post is only missing when this page was opened directly
  const blog = singleBlog?._id === blogId ? singleBlog : null;
  const needsBlog = !blog;
  useEffect(() => {
    if (needsBlog) getSingleBlog(blogId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blogId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const added = await addComment({ commentContent: values.comment, blogId });
    if (added) navigate(`/blog/${blogId}`);
  };

  return (
    <div className="container narrow">
      <h1>Add a comment</h1>
      {blog && (
        <p className="page-intro">
          On <Link to={`/blog/${blogId}`}>{blog.title}</Link>
        </p>
      )}
      <form className="form" onSubmit={handleSubmit} noValidate>
        <Alert />
        <FormInput
          labelText="Your comment"
          multiline
          rows="6"
          {...field("comment")}
        />
        <div className="form-actions">
          <button className="btn" type="submit" disabled={isSaving}>
            Add comment
          </button>
          <Link className="text-btn" to={`/blog/${blogId}`}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default CommentPage;
