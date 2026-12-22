
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTransactions = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get("/transactions");

      setTransactions(
        Array.isArray(res.data) ? res.data : []
      );
    } catch (err) {
      console.error(err.response?.data || err.message);
      setError(
        err.response?.data?.message ||
          "Unable to load your transaction history."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  const badgeColor = (status) => {
    switch (String(status || "").toLowerCase()) {
      case "completed":
        return "success";
      case "pending":
        return "warning";
      case "failed":
      case "rejected":
        return "danger";
      default:
        return "secondary";
    }
  };

  const formatAmount = (amount) => {
    const value = Number(amount);

    return Number.isFinite(value)
      ? `KES ${value.toLocaleString("en-KE", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`
      : "KES 0.00";
  };

  return (
    <>
      <Navbar />

      <div className="container py-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
          <div>
            <h3 className="fw-bold mb-1">
              Transaction History
            </h3>

            <p className="text-muted mb-0">
              View your deposits, withdrawals and other transactions.
            </p>
          </div>

          <button
            className="btn btn-outline-success rounded-3"
            onClick={loadTransactions}
            disabled={loading}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Refresh
          </button>
        </div>

        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-header bg-dark text-white p-3 rounded-top-4">
            <h5 className="mb-0">
              Your Transactions
            </h5>
          </div>

          <div className="card-body p-3 p-md-4">
            {loading ? (
              <div className="text-center py-5">
                <div
                  className="spinner-border text-success"
                  role="status"
                >
                  <span className="visually-hidden">
                    Loading...
                  </span>
                </div>

                <p className="text-muted mt-3 mb-0">
                  Loading transactions...
                </p>
              </div>
            ) : error ? (
              <div className="alert alert-danger rounded-3">
                <p className="mb-2">{error}</p>

                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={loadTransactions}
                >
                  Try Again
                </button>
              </div>
            ) : transactions.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-receipt display-4 text-muted"></i>

                <h5 className="mt-3">
                  No Transactions Yet
                </h5>

                <p className="text-muted mb-0">
                  Your transaction history will appear here.
                </p>
              </div>
            ) : (
              <>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-muted small">
                    {transactions.length} transaction(s)
                  </span>
                </div>

                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Type</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Reference</th>
                        <th>Date</th>
                      </tr>
                    </thead>

                    <tbody>
                      {transactions.map((tx) => (
                        <tr key={tx._id}>
                          <td className="text-capitalize fw-semibold">
                            {tx.type || "-"}
                          </td>

                          <td className="fw-semibold text-nowrap">
                            {formatAmount(tx.amount)}
                          </td>

                          <td>
                            <span
                              className={`badge bg-${badgeColor(
                                tx.status
                              )} text-capitalize`}
                            >
                              {tx.status || "Unknown"}
                            </span>
                          </td>

                          <td className="text-muted small">
                            {tx.reference || "-"}
                          </td>

                          <td className="text-nowrap small">
                            {tx.createdAt &&
                            !Number.isNaN(
                              new Date(tx.createdAt).getTime()
                            )
                              ? new Date(
                                  tx.createdAt
                                ).toLocaleString()
                              : "-"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
