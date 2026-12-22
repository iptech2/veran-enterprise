
import { useState } from "react";
import api from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (loading) return;

    const cleanIdentifier = identifier.trim();

    if (!cleanIdentifier) {
      alert("Please enter your phone number or email address.");
      return;
    }

    if (!password) {
      alert("Please enter your password.");
      return;
    }

    const isEmail = cleanIdentifier.includes("@");

    const loginData = {
      ...(isEmail
        ? { email: cleanIdentifier.toLowerCase() }
        : { phone: cleanIdentifier }),
      password,
    };

    setLoading(true);

    try {
      const res = await api.post("/auth/login", loginData);

      const { token, user } = res.data;

      if (!token || !user) {
        throw new Error("Invalid login response");
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }

    } catch (err) {
      console.error("Login error:", err);

      alert(
        err.response?.data?.message ||
        "Login failed. Please check your phone number or email and password."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div
        className="container d-flex justify-content-center align-items-center py-5"
        style={{
          minHeight: "85vh",
          backgroundColor: "#f8faf9",
        }}
      >
        <div
          className="card shadow-lg p-4 p-md-5 border-0 rounded-4"
          style={{
            width: "420px",
            maxWidth: "100%",
            borderTop: "4px solid #198754",
          }}
        >
          <div className="text-center mb-4">
            <div
              className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
              style={{
                width: "70px",
                height: "70px",
                backgroundColor: "#e8f5e9",
                color: "#198754",
                fontSize: "30px",
              }}
            >
              <i className="bi bi-person-lock"></i>
            </div>

            <h3 className="fw-bold mb-2">
              Welcome Back
            </h3>

            <p
              className="fw-semibold mb-2"
              style={{ color: "#198754" }}
            >
              SCHOLARISE ENTERPRISE
            </p>

            <p className="text-muted small mb-0">
              Sign in to access your account and dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin}>
            {/* PHONE NUMBER OR EMAIL */}

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Phone Number or Email Address
              </label>

              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Enter phone number or email"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                autoComplete="username"
                required
                disabled={loading}
              />
            </div>

            {/* PASSWORD */}

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Password
              </label>

              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control form-control-lg"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  disabled={loading}
                />

                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  disabled={loading}
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  <i
                    className={
                      showPassword
                        ? "bi bi-eye-slash"
                        : "bi bi-eye"
                    }
                  ></i>
                </button>
              </div>
            </div>

            {/* FORGOT PASSWORD */}

            <div className="text-end mb-4">
              <Link
                to="/forgot-password"
                className="text-success text-decoration-none small fw-semibold"
              >
                Forgot Password?
              </Link>
            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="btn btn-success btn-lg w-100 rounded-3 fw-semibold"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  ></span>
                  Logging in...
                </>
              ) : (
                <>
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Login
                </>
              )}
            </button>

            {/* REGISTER */}

            <div className="text-center mt-4">
              <span className="text-muted">
                Don't have an account?
              </span>{" "}

              <Link
                to="/register"
                className="text-success fw-bold text-decoration-none"
              >
                Create Account
              </Link>
            </div>
          </form>

          <hr className="my-4" />

          <div className="text-center">
            <small className="text-muted">
              <i className="bi bi-shield-lock me-1"></i>
              Secure Account Access
            </small>
          </div>
        </div>
      </div>
    </>
  );
}