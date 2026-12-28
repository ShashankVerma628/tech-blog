import "../styles/dashboard.css";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { BlogForm } from "../components";
import { useAppContext } from "../context/appContext";
import { formatDate, newestFirst } from "../utils/posts";
import usePageTitle from "../utils/usePageTitle";

const Dashboard = () => {
  const { getUserBlogs, userBlogs, userBlogsStatus, addBlog } = useAppContext();
  usePageTitle("Dashboard");

  useEffect(() => {
    getUserBlogs();
  }, [getUserBlogs]);

  const handleAdd = async (blog) => {
    const added = await addBlog(blog);
    if (added) getUserBlogs();
    return added;
  };

  const count = userBlogs.length;

  return (
    <div className="container dashboard">
      <section aria-labelledby="write-title">
        <h1 id="write-title">Write a post</h1>
        <BlogForm submitText="Publish post" onSubmit={handleAdd} />
      </section>

      <section className="your-posts" aria-labelledby="posts-title">
        <h2 id="posts-title">
          Your posts{count > 0 && <span className="count"> ({count})</span>}
        </h2>
        {userBlogsStatus === "loading" && count === 0 && (
          <p role="status">Loading your posts…</p>
        )}
        {userBlogsStatus === "error" && (
          <p>
            Your posts did not load.{" "}
            <button type="button" className="text-btn" onClick={getUserBlogs}>
              Try again
            </button>
          </p>
        )}
        {userBlogsStatus === "ready" && count === 0 && (
          <p>Posts you publish will be listed here.</p>
        )}
        <ul>
          {newestFirst(userBlogs).map((blog) => (
            <li key={blog._id}>
              <Link className="your-post-title" to={`/blog/${blog._id}`}>
                {blog.title}
              </Link>
              <p>
                <time dateTime={blog.createdAt}>
                  {formatDate(blog.createdAt)}
                </time>
                <Link className="text-btn" to={`/blog/edit-blog/${blog._id}`}>
                  Edit<span className="sr-only"> {blog.title}</span>
                </Link>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Dashboard;
