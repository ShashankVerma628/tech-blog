import { useEffect } from "react";
import { Blog, Notice } from "../components";
import { useAppContext } from "../context/appContext";
import { newestFirst } from "../utils/posts";
import usePageTitle from "../utils/usePageTitle";

const Home = () => {
  const { getBlogs, allBlogs, allBlogsStatus } = useAppContext();
  usePageTitle();

  useEffect(() => {
    getBlogs();
  }, [getBlogs]);

  // when coming back to this page, show the posts we already have
  if (allBlogsStatus === "loading" && allBlogs.length === 0) {
    return (
      <div className="cover-loading">
        <p className="container" role="status">
          Loading posts…
        </p>
      </div>
    );
  }

  if (allBlogsStatus === "error") {
    return (
      <div className="container">
        <Notice as="h1" title="The posts did not load" onRetry={getBlogs}>
          The server took too long to answer. It may work on a second try.
        </Notice>
      </div>
    );
  }

  if (allBlogs.length === 0) {
    return (
      <div className="container">
        <Notice as="h1" title="No posts yet">
          Log in and write the first one from your dashboard.
        </Notice>
      </div>
    );
  }

  const [latest, ...older] = newestFirst(allBlogs);

  return (
    <>
      <h1 className="sr-only">Latest posts</h1>
      <Blog blog={latest} isCover />
      <div className="container post-list">
        {older.map((blog) => (
          <Blog key={blog._id} blog={blog} />
        ))}
      </div>
    </>
  );
};

export default Home;
