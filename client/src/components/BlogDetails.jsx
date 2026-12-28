import "../styles/article.css";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/appContext";
import { formatDate, readingTime } from "../utils/posts";
import ConfirmDelete from "./ConfirmDelete";
import PostBody from "./PostBody";

const BlogDetails = ({ blog }) => {
  const { user, deleteBlog } = useAppContext();
  const navigate = useNavigate();

  // usernames are unique, and the register response has no _id to compare
  const isAuthor = user?.username === blog.username;

  const handleDelete = async () => {
    if (await deleteBlog(blog._id)) navigate("/dashboard");
  };

  return (
    <article className="article with-margin">
      <h1>{blog.title}</h1>
      <div className="margin-note">
        <p className="post-author">{blog.username}</p>
        <p>
          <time dateTime={blog.createdAt}>{formatDate(blog.createdAt)}</time>
        </p>
        <p>{readingTime(blog.content)}</p>
        {isAuthor && (
          <div className="actions">
            <Link className="text-btn" to={`/blog/edit-blog/${blog._id}`}>
              Edit<span className="sr-only"> post</span>
            </Link>
            <ConfirmDelete item="post" onConfirm={handleDelete} />
          </div>
        )}
      </div>
      <PostBody content={blog.content} />
    </article>
  );
};

export default BlogDetails;
