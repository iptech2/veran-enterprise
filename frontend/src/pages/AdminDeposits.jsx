
import { useEffect, useMemo, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import AdminNavbar from "../components/AdminNavbar";
import api from "../services/api";

export default function AdminDeposits() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [deposits, setDeposits] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const formatKES = (amount) =>
    `KES ${Number(amount || 0).toLocaleString("en-KE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    return Number.isNaN(parsedDate.getTime())
      ? "-"
      : parsedDate.toLocaleString();
  };

  const getStatusClass = (value) => {
    switch (String(value || "").toLowerCase()) {
      case "completed":
        return "bg-success";

      case "pending":
        return "bg-warning text-dark";

      case "failed":
      case "rejected":
        return "bg-danger";

      default:
        return "bg-secondary";
    }
  };

  /* ==========================
      LOAD DEPOSITS
  ========================== */

  const loadDeposits = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get("/admin/deposits");

      setDeposits(
        Array.isArray(res.data?.deposits)
          ? res.data.deposits
          : []
      );

      setStats(res.data?.stats || {});
    } catch (err) {
      console.error(err.response?.data || err.message);
      setError(
        err.response?.data?.message ||
          "Failed to load deposit records. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDeposits();
  }, []);

  /* ==========================
      FILTER DEPOSITS
  ========================== */

  const filteredDeposits = useMemo(() => {
    const term = search.trim().toLowerCase();

    return deposits.filter((deposit) => {
      const matchesSearch = [
        deposit.user?.fullName,
        deposit.user?.name,
        deposit.user?.email,
        deposit.phone,
        deposit.reference,
      ].some((value) =>
        String(value || "").toLowerCase().includes(term)
      );

      const matchesStatus =
        status === "all" ||
        String(deposit.status || "").toLowerCase() === status;

      return matchesSearch && matchesStatus;
    });
  }, [deposits, search, status]);

  /* ==========================
      SUMMARY
  ========================== */

  const completedAmount = Number(stats.completedAmount) || 0;
  const completedCount = Number(stats.completedTransactions) || 0;
  const pendingCount = Number(stats.pendingTransactions) || 0;
  const failedCount = Number(stats.failedTransactions) || 0;

  if (loading) {
    return (
      <div className="d-flex">
        <AdminSidebar
          isOpen={sidebarOpen}
          toggleSidebar={toggleSidebar}
        />

        <div className="flex-grow-1">
          <AdminNavbar toggleSidebar={toggleSidebar} />

          <div className="container-fluid p-5 text-center">
            <div className="spinner-border text-primary" />
            <h5 className="mt-3">
              Loading Scholarise Deposit Records...
            </h5>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex">

      <AdminSidebar
        isOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
      />

      <div className="flex-grow-1 bg-light">

        <AdminNavbar toggleSidebar={toggleSidebar} />

        <div className="container-fluid p-4">

          {/* HEADER */}

          <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold mb-1">
                💵 M-Pesa Deposits
              </h2>

              <p className="text-muted mb-0">
                Scholarise Enterprise deposit monitoring and transaction history.
              </p>
            </div>

            <button
              className="btn btn-outline-primary mt-2"
              onClick={loadDeposits}
              disabled={loading}
            >
              ↻ Refresh Deposits
            </button>
          </div>

          {/* SUMMARY CARDS */}

          <div className="row g-3 mb-4">

            <div className="col-xl-3 col-md-6">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">
                  <h6 className="text-muted">
                    Completed Deposit Amount
                  </h6>

                  <h4 className="fw-bold text-success">
                    {formatKES(completedAmount)}
                  </h4>

                  <small className="text-muted">
                    Successfully completed deposits
                  </small>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">
                  <h6 className="text-muted">
                    Completed Transactions
                  </h6>

                  <h3 className="fw-bold text-success">
                    {completedCount}
                  </h3>

                  <small className="text-muted">
                    Successful deposit records
                  </small>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">
                  <h6 className="text-muted">
                    Pending Transactions
                  </h6>

                  <h3 className="fw-bold text-warning">
                    {pendingCount}
                  </h3>

                  <small className="text-muted">
                    Awaiting processing
                  </small>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">
                  <h6 className="text-muted">
                    Failed Transactions
                  </h6>

                  <h3 className="fw-bold text-danger">
                    {failedCount}
                  </h3>

                  <small className="text-muted">
                    Failed deposit records
                  </small>
                </div>
              </div>
            </div>

          </div>

          {/* ERROR */}

          {error && (
            <div className="alert alert-danger d-flex justify-content-between align-items-center flex-wrap gap-2">
              <span>{error}</span>

              <button
                className="btn btn-sm btn-outline-danger"
                onClick={loadDeposits}
              >
                Try Again
              </button>
            </div>
          )}

          {/* DEPOSIT HISTORY */}

          <div className="card shadow-sm border-0">

            <div className="card-header bg-white py-3">
              <h5 className="fw-bold mb-0">
                Deposit History
              </h5>
            </div>

            {/* SEARCH AND FILTER */}

            <div className="card-body border-bottom">

              <div className="row g-3 align-items-center">

                <div className="col-lg-6">
                  <input
                    className="form-control"
                    placeholder="Search user, email, phone or receipt..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="col-lg-3">
                  <select
                    className="form-select"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="all">All Statuses</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>

                <div className="col-lg-3 text-lg-end">
                  <span className="badge bg-primary fs-6">
                    {filteredDeposits.length} Records
                  </span>
                </div>

              </div>

            </div>

            {/* TABLE */}

            <div className="table-responsive">

              <table className="table table-hover table-striped align-middle mb-0">

                <thead className="table-light">
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Amount</th>
                    <th>M-Pesa Receipt</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredDeposits.length === 0 ? (

                    <tr>
                      <td
                        colSpan="7"
                        className="text-center text-muted py-5"
                      >
                        {deposits.length === 0
                          ? "No deposit records available."
                          : "No deposits match your search or selected filter."}
                      </td>
                    </tr>

                  ) : (

                    filteredDeposits.map((deposit) => (

                      <tr key={deposit._id}>

                        <td className="fw-semibold">
                          {deposit.user?.fullName ||
                            deposit.user?.name ||
                            "Unknown User"}
                        </td>

                        <td>
                          {deposit.user?.email || "-"}
                        </td>

                        <td>
                          {deposit.phone || "-"}
                        </td>

                        <td className="fw-bold">
                          {formatKES(deposit.amount)}
                        </td>

                        <td>
                          <code>
                            {deposit.reference || "-"}
                          </code>
                        </td>

                        <td>
                          <span
                            className={`badge ${getStatusClass(
                              deposit.status
                            )}`}
                          >
                            {deposit.status || "Unknown"}
                          </span>
                        </td>

                        <td>
                          <small>
                            {formatDate(deposit.createdAt)}
                          </small>
                        </td>

                      </tr>

                    ))

                  )}

                </tbody>

              </table>

            </div>

            {/* FOOTER */}

            <div className="card-footer bg-white text-muted small">
              Showing {filteredDeposits.length} of {deposits.length} deposit records.
              Financial figures are based on records returned by the server.
            </div>

          </div>

          {/* FINANCIAL NOTICE */}

          <div className="alert alert-warning mt-4">
            <strong>Financial Verification:</strong>{" "}
            A deposit marked as completed should be supported by a
            verified payment record. Do not treat pending deposits
            as confirmed funds. Reconcile M-Pesa receipts with actual
            payment records before making financial decisions.
          </div>

          <div className="text-center text-muted small py-3">
            Scholarise Enterprise Administration
          </div>

        </div>
      </div>
    </div>
  );
}