
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post("/auth/forgot-password", {
        email: email.trim(),
      });

      alert(res.data.message);
      setEmail("");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to process your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center py-5">
      <div
        className="card shadow-lg border-0 mx-auto"
        style={{
          maxWidth: 450,
          width: "100%",
          borderRadius: "16px",
        }}
      >
        <div className="card-body p-4 p-md-5">

          <div className="text-center mb-4">
            <div
              className="rounded-circle bg-success-subtle text-success d-inline-flex align-items-center justify-content-center mb-3"
              style={{
                width: 65,
                height: 65,
                fontSize: 28,
              }}
            >
              <i className="bi bi-shield-lock"></i>
            </div>

            <h3 className="fw-bold">
              Forgot Password?
            </h3>

            <p className="text-muted">
              Scholarise Enterprise
            </p>

            <p className="text-muted small">
              Enter the email address registered to your account.
              If password recovery is available, you will receive
              instructions to reset your password.
            </p>
          </div>

          <form onSubmit={submit}>
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Email Address
              </label>

              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-success btn-lg w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  ></span>
                  Sending...
                </>
              ) : (
                <>
                  <i className="bi bi-envelope me-2"></i>
                  Send Reset Link
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-4">
            <Link
              to="/"
              className="text-decoration-none fw-semibold text-success"
            >
              <i className="bi bi-arrow-left me-2"></i>
              Back to Login
            </Link>
          </div>

          <hr className="my-4" />

          <p className="text-center text-muted small mb-0">
            Scholarise Enterprise
            <br />
            Secure Account Recovery
          </p>

        </div>
      </div>
    </div>
  );
}