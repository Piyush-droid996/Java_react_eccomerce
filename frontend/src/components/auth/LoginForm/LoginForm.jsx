import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as loginApi } from "../../../api/authApi";
import { useAuth } from "../../../context/AuthContext";
import "../AuthForm.css";

function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage("");

    try {
      const response = await loginApi(formData);
      login(response.data.token, response.data.role);
      navigate("/");
    } catch {
      setErrorMessage("We couldn’t sign you in. Check your details and try again.");
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h1>Sign in to EazyStore</h1>
        <p className="auth-description">Access your cart and order history.</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              name="email"
              className="form-control"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
            />
          </div>

          {errorMessage && <p className="form-message form-message-error" role="alert">{errorMessage}</p>}
          <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <div className="text-center mt-3">
          <span>New to EazyStore? </span>
          <Link to="/register">Register</Link>
        </div>
      </div>
    </section>
  );
}

export default LoginForm;
