import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { BlogDetails, Comments, Notice } from "../components";
import { useAppContext } from "../context/appContext";
import usePageTitle from "../utils/usePageTitle";

const BlogPage = () => {
  const { id } = useParams();
  const { getSingleBlog, singleBlog, singleBlogStatus } = useAppContext();
  usePageTitle(singleBlog?.title);

  useEffect(() => {
    getSingleBlog(id);
  }, [getSingleBlog, id]);

  if (singleBlogStatus === "missing") {
    return (
      <div className="container">
        <Notice as="h1" title="This post does not exist">
          It may have been deleted. <Link to="/">See all posts</Link>
        </Notice>
      </div>
    );
  }

  if (singleBlogStatus === "error") {
    return (
      <div className="container">
        <Notice
          as="h1"
          title="The post did not load"
          onRetry={() => getSingleBlog(id)}
        >
          The server took too long to answer. It may work on a second try.
        </Notice>
      </div>
    );
  }

  // singleBlog can still be the previous post on the first render
  if (singleBlog?._id !== id) {
    return (
      <p className="container page-status" role="status">
        Loading post…
      </p>
    );
  }

  return (
    <div className="container">
      <BlogDetails blog={singleBlog} />
      <Comments blogId={id} />
    </div>
  );
};

export default BlogPage;
