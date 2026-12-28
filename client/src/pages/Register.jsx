import { Link, Navigate, useLocation } from "react-router-dom";
import { Alert, FormInput } from "../components";
import { useAppContext } from "../context/appContext";
import { registerRules } from "../utils/rules";
import useForm from "../utils/useForm";
import usePageTitle from "../utils/usePageTitle";

const Register = () => {
  const { registerUser, isSaving, user } = useAppContext();
  const { state } = useLocation();
  const { values, field, validate } = useForm(
    { username: "", email: "", password: "" },
    registerRules
  );
  usePageTitle("Register");

  if (user) return <Navigate to={state?.from || "/dashboard"} replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) registerUser(values);
  };

  return (
    <div className="container narrow">
      <h1>Register</h1>
      <form className="form short" onSubmit={handleSubmit} noValidate>
        <Alert />
        <FormInput
          labelText="Username"
          autoComplete="username"
          hint="Shown next to your posts and comments."
          {...field("username")}
        />
        <FormInput
          labelText="Email"
          type="email"
          autoComplete="email"
          {...field("email")}
        />
        <FormInput
          labelText="Password"
          type="password"
          autoComplete="new-password"
          hint="At least 5 characters."
          {...field("password")}
        />
        <div className="form-actions">
          <button className="btn" type="submit" disabled={isSaving}>
            {isSaving ? "Creating account…" : "Create account"}
          </button>
        </div>
        <p>
          Already have an account?{" "}
          <Link to="/login" state={state}>
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
