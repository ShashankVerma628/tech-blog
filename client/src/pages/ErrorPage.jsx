import { Link } from "react-router-dom";
import { Notice } from "../components";
import usePageTitle from "../utils/usePageTitle";

const ErrorPage = () => {
  usePageTitle("Page not found");
  return (
    <div className="container">
      <Notice as="h1" title="There is no page at this address">
        Check the link for a typo, or <Link to="/">see all posts</Link>.
      </Notice>
    </div>
  );
};

export default ErrorPage;
