import "../styles/posts.css";
import { Link } from "react-router-dom";
import { excerpt, formatDate, readingTime } from "../utils/posts";

// One row in a list of posts. The newest post on the home page is the "cover".
const Blog = ({ blog, isCover = false }) => {
  return (
    <article className={isCover ? "post cover" : "post"}>
      <div className="margin-note">
        <p className="post-author">{blog.username}</p>
        <p>
          <time dateTime={blog.createdAt}>{formatDate(blog.createdAt)}</time>
        </p>
        <p>{readingTime(blog.content)}</p>
      </div>
      <div className="post-main">
        <h2>
          <Link to={`/blog/${blog._id}`}>{blog.title}</Link>
        </h2>
        <p>{excerpt(blog.content, isCover ? 280 : 180)}</p>
      </div>
    </article>
  );
};

export default Blog;
