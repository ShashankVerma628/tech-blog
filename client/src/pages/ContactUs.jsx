import usePageTitle from "../utils/usePageTitle";

const ContactUs = () => {
  usePageTitle("Contact");
  return (
    <div className="container narrow">
      <h1>Contact</h1>
      <p className="page-intro">
        Tech Blog is built and run by Shashank Verma.
      </p>
      <dl className="contact-list">
        <dt>Something is broken</dt>
        <dd>
          <a href="https://github.com/ShashankVerma628/tech-blog/issues">
            Open an issue on GitHub
          </a>{" "}
          and say which page you were on.
        </dd>
        <dt>Anything else</dt>
        <dd>
          <a href="https://www.linkedin.com/in/verma-shashank/">
            Send a message on LinkedIn
          </a>
        </dd>
      </dl>
    </div>
  );
};

export default ContactUs;
