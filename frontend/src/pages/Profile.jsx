
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { FaSignOutAlt, FaEye, FaEyeSlash } from "react-icons/fa";

export default function Profile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  // ==========================
  // LOGOUT
  // ==========================

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/", { replace: true });
  };

  // ==========================
  // LOAD PROFILE
  // ==========================

  const loadProfile = async () => {
    try {
      const res = await api.get("/users/profile");

      setProfile(res.data);

      setForm({
        fullName: res.data.fullName || "",
        email: res.data.email || "",
        phone: res.data.phone || "",
      });

    } catch (err) {
      console.log(err);
      alert("Failed to load profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  // ==========================
  // UPDATE PROFILE
  // ==========================

  const updateProfile = async (e) => {
    e.preventDefault();

    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
      alert("Please complete all profile fields.");
      return;
    }

    try {
      setSaving(true);

      await api.put("/users/profile", form);

      alert("Profile updated successfully.");

      await loadProfile();

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // ==========================
  // CHANGE PASSWORD
  // ==========================

  const changePassword = async (e) => {
    e.preventDefault();

    if (
      !password.currentPassword ||
      !password.newPassword ||
      !password.confirmPassword
    ) {
      alert("Please complete all password fields.");
      return;
    }

    if (password.newPassword.length < 6) {
      alert("Your new password must contain at least 6 characters.");
      return;
    }

    if (password.newPassword !== password.confirmPassword) {
      alert("New password and confirmation do not match.");
      return;
    }

    try {
      setChangingPassword(true);

      await api.put("/users/change-password", password);

      alert("Password changed successfully.");

      setPassword({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to change password."
      );
    } finally {
      setChangingPassword(false);
    }
  };

  // ==========================
  // PASSWORD VISIBILITY
  // ==========================

  const togglePassword = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  // ==========================
  // LOADING
  // ==========================

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="container mt-5 text-center">
          <div
            className="spinner-border text-success"
            role="status"
          />

          <h5 className="mt-3">
            Loading Profile...
          </h5>
        </div>
      </>
    );
  }

  if (!profile) {
    return (
      <>
        <Navbar />

        <div className="container py-5 text-center">
          <h4>Unable to load your profile.</h4>

          <button
            className="btn btn-primary mt-3"
            onClick={loadProfile}
          >
            Try Again
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container py-4">

        {/* PAGE HEADER */}

        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

          <div>
            <h2 className="fw-bold mb-1">
              My Profile
            </h2>

            <p className="text-muted mb-0">
              Manage your Scholarise account information.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-danger"
            onClick={logout}
          >
            <FaSignOutAlt className="me-2" />
            Logout
          </button>

        </div>

        <div className="row">

          {/* LEFT SIDE */}

          <div className="col-lg-4">

            <div className="card shadow border-0 mb-4">

              <div className="card-body text-center">

                <img
                  src={
                    profile.profilePhoto ||
                    "https://via.placeholder.com/150"
                  }
                  alt="Profile"
                  className="rounded-circle mb-3"
                  width="140"
                  height="140"
                  style={{
                    objectFit: "cover",
                    border: "4px solid #198754",
                  }}
                />

                <h4 className="fw-bold">
                  {profile.fullName}
                </h4>

                <p className="text-muted">
                  {profile.email}
                </p>

                <hr />

                <p className="fw-bold mb-2">
                  Wallet Balance
                </p>

                <h3 className="text-success fw-bold">
                  KES{" "}
                  {(Number(profile.balance) || 0).toLocaleString()}
                </h3>

                <hr />

                <p className="fw-bold mb-2">
                  Referral Code
                </p>

                <h5 className="text-primary">
                  {profile.referralCode || "Not Available"}
                </h5>

                <hr />

                <p className="fw-bold mb-2">
                  Account Role
                </p>

                <span className="badge bg-dark">
                  {profile.role}
                </span>

                <hr />

                <p className="fw-bold mb-2">
                  Joined
                </p>

                <p className="mb-0">
                  {profile.createdAt
                    ? new Date(profile.createdAt).toLocaleDateString()
                    : "Not Available"}
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="col-lg-8">

            {/* PROFILE INFORMATION */}

            <div className="card shadow border-0 mb-4">

              <div className="card-header bg-white py-3">
                <h5 className="fw-bold mb-0">
                  Profile Information
                </h5>
              </div>

              <div className="card-body">

                <form onSubmit={updateProfile}>

                  <div className="mb-3">

                    <label className="form-label fw-semibold">
                      Full Name
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          fullName: e.target.value,
                        })
                      }
                      required
                    />

                  </div>

                  <div className="mb-3">

                    <label className="form-label fw-semibold">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className="form-control"
                      value={form.email}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          email: e.target.value,
                        })
                      }
                      required
                    />

                  </div>

                  <div className="mb-3">

                    <label className="form-label fw-semibold">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      className="form-control"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          phone: e.target.value,
                        })
                      }
                      required
                    />

                  </div>

                  <button
                    type="submit"
                    className="btn btn-success"
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>

                </form>

              </div>

            </div>

            {/* CHANGE PASSWORD */}

            <div className="card shadow border-0 mb-4">

              <div className="card-header bg-white py-3">
                <h5 className="fw-bold mb-0">
                  Change Password
                </h5>
              </div>

              <div className="card-body">

                <form onSubmit={changePassword}>

                  {/* CURRENT PASSWORD */}

                  <div className="mb-3">

                    <label className="form-label fw-semibold">
                      Current Password
                    </label>

                    <div className="input-group">

                      <input
                        type={
                          showPasswords.current
                            ? "text"
                            : "password"
                        }
                        className="form-control"
                        value={password.currentPassword}
                        onChange={(e) =>
                          setPassword({
                            ...password,
                            currentPassword: e.target.value,
                          })
                        }
                        required
                      />

                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => togglePassword("current")}
                      >
                        {showPasswords.current
                          ? <FaEyeSlash />
                          : <FaEye />}
                      </button>

                    </div>

                  </div>

                  {/* NEW PASSWORD */}

                  <div className="mb-3">

                    <label className="form-label fw-semibold">
                      New Password
                    </label>

                    <div className="input-group">

                      <input
                        type={
                          showPasswords.new
                            ? "text"
                            : "password"
                        }
                        className="form-control"
                        value={password.newPassword}
                        onChange={(e) =>
                          setPassword({
                            ...password,
                            newPassword: e.target.value,
                          })
                        }
                        minLength={6}
                        required
                      />

                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => togglePassword("new")}
                      >
                        {showPasswords.new
                          ? <FaEyeSlash />
                          : <FaEye />}
                      </button>

                    </div>

                    <small className="text-muted">
                      Minimum 6 characters.
                    </small>

                  </div>

                  {/* CONFIRM PASSWORD */}

                  <div className="mb-3">

                    <label className="form-label fw-semibold">
                      Confirm New Password
                    </label>

                    <div className="input-group">

                      <input
                        type={
                          showPasswords.confirm
                            ? "text"
                            : "password"
                        }
                        className="form-control"
                        value={password.confirmPassword}
                        onChange={(e) =>
                          setPassword({
                            ...password,
                            confirmPassword: e.target.value,
                          })
                        }
                        minLength={6}
                        required
                      />

                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => togglePassword("confirm")}
                      >
                        {showPasswords.confirm
                          ? <FaEyeSlash />
                          : <FaEye />}
                      </button>

                    </div>

                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={changingPassword}
                  >
                    {changingPassword
                      ? "Changing Password..."
                      : "Change Password"}
                  </button>

                </form>

              </div>

            </div>

            {/* ACCOUNT LOGOUT */}

            <div className="card shadow border-0 mb-4">

              <div className="card-body">

                <h5 className="fw-bold">
                  Account
                </h5>

                <p className="text-muted">
                  Logout from your Scholarise account on this device.
                </p>

                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={logout}
                >
                  <FaSignOutAlt className="me-2" />
                  Logout
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}
