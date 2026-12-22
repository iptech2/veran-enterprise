
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import {
  FaUsers,
  FaMoneyBillWave,
  FaGift,
  FaCopy,
  FaCheckCircle,
  FaShareAlt,
} from "react-icons/fa";

export default function Referrals() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  // ==========================
  // LOAD REFERRALS
  // ==========================

  const loadReferrals = async () => {
    try {
      const res = await api.get("/referrals");
      setData(res.data);
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to load referrals."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReferrals();
  }, []);

  // ==========================
  // COPY REFERRAL LINK
  // ==========================

  const copyLink = async () => {
    if (!data?.referralLink) {
      alert("Referral link is unavailable.");
      return;
    }

    try {
      await navigator.clipboard.writeText(data.referralLink);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch (err) {
      alert("Unable to copy referral link. Please copy it manually.");
    }
  };

  // ==========================
  // WHATSAPP SHARING
  // ==========================

  const shareWhatsApp = () => {
    if (!data?.referralLink) return;

    const message = encodeURIComponent(
      `Join me on Scholarise Enterprise using my referral link: ${data.referralLink}`
    );

    window.open(
      `https://wa.me/?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // ==========================
  // LOADING
  // ==========================

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="container py-5 text-center">
          <div
            className="spinner-border text-success"
            role="status"
          />

          <h5 className="mt-3">
            Loading Referral Dashboard...
          </h5>
        </div>
      </>
    );
  }

  if (!data) {
    return (
      <>
        <Navbar />

        <div className="container py-5 text-center">
          <h4>Unable to load referrals.</h4>

          <button
            className="btn btn-success mt-3"
            onClick={() => {
              setLoading(true);
              loadReferrals();
            }}
          >
            Try Again
          </button>
        </div>
      </>
    );
  }

  const referrals = Array.isArray(data.referrals)
    ? data.referrals
    : [];

  return (
    <>
      <Navbar />

      <div className="container py-4">

        {/* HEADER */}

        <div className="mb-4">
          <h2 className="fw-bold">
            Referral Dashboard
          </h2>

          <p className="text-muted">
            Track your referrals and view your referral information.
          </p>
        </div>

        {/* STATISTICS */}

        <div className="row">

          {/* TOTAL REFERRALS */}

          <div className="col-md-4 mb-3">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">

                <FaUsers
                  size={30}
                  className="text-primary mb-3"
                />

                <h6 className="text-muted">
                  Total Referrals
                </h6>

                <h2 className="fw-bold">
                  {Number(data.totalReferrals) || 0}
                </h2>

              </div>
            </div>
          </div>

          {/* REFERRAL EARNINGS */}

          <div className="col-md-4 mb-3">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">

                <FaMoneyBillWave
                  size={30}
                  className="text-success mb-3"
                />

                <h6 className="text-muted">
                  Referral Earnings
                </h6>

                <h2 className="fw-bold text-success">
                  KES{" "}
                  {(Number(data.referralEarnings) || 0).toLocaleString()}
                </h2>

              </div>
            </div>
          </div>

          {/* REFERRAL CODE */}

          <div className="col-md-4 mb-3">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">

                <FaGift
                  size={30}
                  className="text-warning mb-3"
                />

                <h6 className="text-muted">
                  Your Referral Code
                </h6>

                <h3 className="fw-bold text-primary">
                  {data.referralCode || "Unavailable"}
                </h3>

              </div>
            </div>
          </div>

        </div>

        {/* REFERRAL LINK */}

        <div className="card shadow-sm border-0 mb-4">

          <div className="card-body p-4">

            <h5 className="fw-bold mb-2">
              <FaShareAlt className="me-2 text-success" />
              Share Your Referral Link
            </h5>

            <p className="text-muted">
              Share your referral link with others.
            </p>

            <label className="form-label fw-semibold">
              Referral Link
            </label>

            <div className="input-group">

              <input
                type="text"
                className="form-control"
                value={data.referralLink || ""}
                readOnly
              />

              <button
                type="button"
                className="btn btn-success"
                onClick={copyLink}
                disabled={!data.referralLink}
              >
                {copied ? (
                  <>
                    <FaCheckCircle className="me-1" />
                    Copied
                  </>
                ) : (
                  <>
                    <FaCopy className="me-1" />
                    Copy
                  </>
                )}
              </button>

            </div>

            <button
              type="button"
              className="btn btn-outline-success mt-3"
              onClick={shareWhatsApp}
              disabled={!data.referralLink}
            >
              <FaShareAlt className="me-2" />
              Share on WhatsApp
            </button>

          </div>

        </div>

        {/* REFERRALS TABLE */}

        <div className="card shadow-sm border-0">

          <div className="card-header bg-white py-3">
            <h5 className="fw-bold mb-0">
              My Referrals
            </h5>
          </div>

          <div className="table-responsive">

            <table className="table table-hover align-middle mb-0">

              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Balance</th>
                </tr>
              </thead>

              <tbody>

                {referrals.length > 0 ? (
                  referrals.map((user) => (
                    <tr key={user._id}>
                      <td className="fw-semibold">
                        {user.fullName}
                      </td>

                      <td>
                        {user.email}
                      </td>

                      <td>
                        {user.phone}
                      </td>

                      <td className="fw-semibold text-success">
                        KES{" "}
                        {(Number(user.balance) || 0).toLocaleString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="text-center text-muted py-4"
                    >
                      No referrals yet.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </>
  );
}
