import { Link, Navigate, useLocation } from "react-router-dom";
import { Alert, FormInput } from "../components";
import { useAppContext } from "../context/appContext";
import { loginRules } from "../utils/rules";
import useForm from "../utils/useForm";
import usePageTitle from "../utils/usePageTitle";

const Login = () => {
  const { loginUser, isSaving, user } = useAppContext();
  const { state } = useLocation();
  const { values, field, validate } = useForm(
    { email: "", password: "" },
    loginRules
  );
  usePageTitle("Log in");

  if (user) return <Navigate to={state?.from || "/dashboard"} replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) loginUser(values);
  };

  return (
    <div className="container narrow">
      <h1>Log in</h1>
      <form className="form short" onSubmit={handleSubmit} noValidate>
        <Alert />
        <FormInput
          labelText="Email"
          type="email"
          autoComplete="email"
          {...field("email")}
        />
        <FormInput
          labelText="Password"
          type="password"
          autoComplete="current-password"
          {...field("password")}
        />
        <div className="form-actions">
          <button className="btn" type="submit" disabled={isSaving}>
            {isSaving ? "Logging in…" : "Log in"}
          </button>
        </div>
        <p>
          No account yet?{" "}
          <Link to="/register" state={state}>
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
