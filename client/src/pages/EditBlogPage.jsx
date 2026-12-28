import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { BlogForm, Notice } from "../components";
import { useAppContext } from "../context/appContext";
import usePageTitle from "../utils/usePageTitle";

const EditBlogPage = () => {
  const { blogId } = useParams();
  const navigate = useNavigate();
  const { user, singleBlog, singleBlogStatus, editBlog, getSingleBlog } =
    useAppContext();
  usePageTitle("Edit post");

  useEffect(() => {
    getSingleBlog(blogId);
  }, [getSingleBlog, blogId]);

  const handleEdit = async (values) => {
    const saved = await editBlog(blogId, values);
    if (saved) navigate(`/blog/${blogId}`);
    return saved;
  };

  const renderContent = () => {
    if (singleBlogStatus === "missing") {
      return (
        <Notice title="This post does not exist">
          It may have been deleted.{" "}
          <Link to="/dashboard">Go to your dashboard</Link>
        </Notice>
      );
    }
    if (singleBlogStatus === "error") {
      return (
        <Notice
          title="The post did not load"
          onRetry={() => getSingleBlog(blogId)}
        >
          The server took too long to answer. It may work on a second try.
        </Notice>
      );
    }
    if (singleBlogStatus === "loading" || singleBlog?._id !== blogId) {
      return <p role="status">Loading post…</p>;
    }
    if (singleBlog.username !== user.username) {
      return (
        <Notice title="You cannot edit this post">
          Only {singleBlog.username} can change it.{" "}
          <Link to={`/blog/${blogId}`}>Read the post</Link>
        </Notice>
      );
    }
    return (
      <BlogForm
        blog={singleBlog}
        submitText="Save changes"
        onSubmit={handleEdit}
      >
        <Link className="text-btn" to={`/blog/${blogId}`}>
          Cancel
        </Link>
      </BlogForm>
    );
  };

  return (
    <div className="container narrow">
      <h1>Edit post</h1>
      {renderContent()}
    </div>
  );
};

export default EditBlogPage;
