import { useAppContext } from "../context/appContext";
import { blogRules } from "../utils/rules";
import useForm from "../utils/useForm";
import Alert from "./Alert";
import FormInput from "./FormInput";

// Used to write a new post and to edit an old one.
// onSubmit resolves to true when the post was saved.
const BlogForm = ({ blog, submitText, onSubmit, children }) => {
  const { isSaving } = useAppContext();
  const { values, field, validate, reset } = useForm(
    { title: blog?.title || "", content: blog?.content || "" },
    blogRules
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const saved = await onSubmit(values);
    if (saved && !blog) reset();
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Alert />
      <FormInput labelText="Title" {...field("title")} />
      <FormInput
        labelText="Post"
        multiline
        rows="14"
        hint="Leave an empty line between paragraphs. To add code, put a line with three backticks (```) before and after it."
        {...field("content")}
      />
      <div className="form-actions">
        <button className="btn" type="submit" disabled={isSaving}>
          {submitText}
        </button>
        {children}
      </div>
    </form>
  );
};

export default BlogForm;
