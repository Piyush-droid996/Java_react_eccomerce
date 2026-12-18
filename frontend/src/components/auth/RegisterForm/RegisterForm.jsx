import { useState } from "react";
import { register } from "../../../api/authApi";
import { useNavigate, Link } from "react-router-dom";
import "../AuthForm.css";

function RegisterForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage("");

    try {
      await register(formData);
      navigate("/login");
    } catch {
      setErrorMessage("We couldn’t create your account. Check your details and try again.");
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Join EazyStore</p>
        <h1>Create your account</h1>
        <p className="auth-description">Your account is created with standard customer access.</p>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="register-first-name">First name</label>
              <input
                id="register-first-name"
                className="form-control"
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                autoComplete="given-name"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="register-last-name">Last name</label>
              <input
                id="register-last-name"
                className="form-control"
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                autoComplete="family-name"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="register-email">Email address</label>
              <input
                id="register-email"
                className="form-control"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                className="form-control"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                minLength={8}
                maxLength={20}
                required
              />
            </div>

            {errorMessage && <p className="form-message form-message-error" role="alert">{errorMessage}</p>}
            <button className="btn btn-primary w-100" type="submit" disabled={submitting}>
              {submitting ? "Creating account…" : "Create account"}
            </button>
          </form>

          <div className="text-center mt-3">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
      </div>
    </section>
  );
}

export default RegisterForm;
