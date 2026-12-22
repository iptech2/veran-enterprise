
import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import AdminNavbar from "../components/AdminNavbar";
import api from "../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [investments, setInvestments] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [manualDeposits, setManualDeposits] = useState([]);

  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const formatKES = (amount) =>
    `KES ${Number(amount || 0).toLocaleString("en-KE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const statusClass = (status) => {
    switch (String(status || "").toLowerCase()) {
      case "approved":
      case "completed":
      case "active":
      case "success":
        return "bg-success";

      case "pending":
      case "processing":
        return "bg-warning text-dark";

      case "rejected":
      case "failed":
      case "cancelled":
        return "bg-danger";

      default:
        return "bg-secondary";
    }
  };

  /* ===========================
      LOAD DASHBOARD
  =========================== */

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const [
        statsRes,
        usersRes,
        investmentsRes,
        transactionsRes,
        withdrawalsRes,
        manualDepositsRes,
      ] = await Promise.all([
        api.get("/admin/dashboard"),
        api.get("/admin/users"),
        api.get("/admin/investments"),
        api.get("/admin/transactions"),
        api.get("/admin/withdrawals"),
        api.get("/manual-deposits/admin/pending"),
      ]);

      setStats(statsRes.data || {});
      setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);
      setInvestments(
        Array.isArray(investmentsRes.data) ? investmentsRes.data : []
      );
      setTransactions(
        Array.isArray(transactionsRes.data) ? transactionsRes.data : []
      );
      setWithdrawals(
        Array.isArray(withdrawalsRes.data) ? withdrawalsRes.data : []
      );
      setManualDeposits(
        Array.isArray(manualDepositsRes.data)
          ? manualDepositsRes.data
          : []
      );
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to load admin dashboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  /* ===========================
      WITHDRAWAL APPROVE / REJECT
  =========================== */

  const updateWithdrawal = async (id, status) => {
    const confirmed = window.confirm(
      `Are you sure you want to ${status} this withdrawal request?`
    );

    if (!confirmed) return;

    try {
      await api.put(`/admin/withdrawals/${id}`, {
        status,
      });

      alert(`Withdrawal ${status} successfully.`);
      await loadDashboard();
    } catch (err) {
      alert(err.response?.data?.message || "Operation failed.");
    }
  };

  /* ===========================
      MANUAL DEPOSIT APPROVE
  =========================== */

  const approveManualDeposit = async (id) => {
    const confirmed = window.confirm(
      "Confirm that you have independently verified the M-Pesa transaction and reference before approving this deposit. The user's wallet will be credited."
    );

    if (!confirmed) return;

    try {
      await api.put(`/manual-deposits/admin/${id}/approve`);

      alert("Manual deposit approved and wallet credited.");

      await loadDashboard();
    } catch (err) {
      console.error(err.response?.data || err.message);

      alert(
        err.response?.data?.message ||
          "Failed to approve manual deposit."
      );
    }
  };

  /* ===========================
      MANUAL DEPOSIT REJECT
  =========================== */

  const rejectManualDeposit = async (id) => {
    const adminNote = window.prompt(
      "Enter a reason for rejecting this deposit:"
    );

    if (adminNote === null) return;

    try {
      await api.put(`/manual-deposits/admin/${id}/reject`, {
        adminNote:
          adminNote.trim() ||
          "Deposit rejected by administrator.",
      });

      alert("Manual deposit rejected.");

      await loadDashboard();
    } catch (err) {
      console.error(err.response?.data || err.message);

      alert(
        err.response?.data?.message ||
          "Failed to reject manual deposit."
      );
    }
  };

  /* ===========================
      FINANCIAL OVERVIEW
  =========================== */

  const pendingWithdrawals = withdrawals.filter(
    (item) =>
      String(item.status || "").toLowerCase() === "pending"
  ).length;

  const activeInvestments = investments.filter(
    (item) =>
      String(item.status || "").toLowerCase() === "active"
  ).length;

  const recordedInvestmentAmount = investments.reduce(
    (total, item) => total + (Number(item.amount) || 0),
    0
  );

  /* ===========================
      LOADING
  =========================== */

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
              Loading Scholarise Dashboard...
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
              <h2 className="fw-bold">Dashboard</h2>

              <p className="text-muted mb-0">
                Welcome to the Scholarise Enterprise Administration Panel.
              </p>
            </div>

            <button
              className="btn btn-outline-primary mt-2"
              onClick={loadDashboard}
              disabled={loading}
            >
              ↻ Refresh Dashboard
            </button>
          </div>

          {/* STATISTICS */}

          <div className="row g-3 mb-4">

            <div className="col-lg-3 col-md-6">
              <div className="card shadow border-0 bg-primary text-white h-100">
                <div className="card-body">
                  <h6>Total Users</h6>
                  <h2>{stats.users || 0}</h2>
                  <small>Registered accounts</small>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="card shadow border-0 bg-success text-white h-100">
                <div className="card-body">
                  <h6>Total Wallet Balance</h6>
                  <h4>{formatKES(stats.totalBalance)}</h4>
                  <small>Reported account balances</small>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="card shadow border-0 bg-warning h-100">
                <div className="card-body">
                  <h6>Total Investments</h6>
                  <h2>{stats.investments || 0}</h2>
                  <small>Investment records</small>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="card shadow border-0 bg-dark text-white h-100">
                <div className="card-body">
                  <h6>Total Transactions</h6>
                  <h2>{stats.transactions || 0}</h2>
                  <small>Recorded transactions</small>
                </div>
              </div>
            </div>

          </div>

          {/* INVESTMENT OVERVIEW */}

          <div className="card shadow border-0 mb-4">
            <div className="card-header fw-bold">
              Investment Overview
            </div>

            <div className="card-body">
              <div className="row g-3">

                <div className="col-md-4">
                  <div className="p-3 rounded bg-light h-100">
                    <small className="text-muted">
                      Active Investment Records
                    </small>
                    <h4 className="fw-bold text-success mt-2">
                      {activeInvestments}
                    </h4>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="p-3 rounded bg-light h-100">
                    <small className="text-muted">
                      Recorded Investment Amount
                    </small>
                    <h4 className="fw-bold text-primary mt-2">
                      {formatKES(recordedInvestmentAmount)}
                    </h4>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="p-3 rounded bg-light h-100">
                    <small className="text-muted">
                      Pending Withdrawals
                    </small>
                    <h4 className="fw-bold text-danger mt-2">
                      {pendingWithdrawals}
                    </h4>
                  </div>
                </div>

              </div>

              <p className="text-muted small mt-3 mb-0">
                Investment amounts are calculated from the investment
                records returned by the server. They are not company
                revenue or verified cash holdings.
              </p>
            </div>
          </div>

          {/* MANUAL M-PESA DEPOSITS */}

          <div className="card shadow mb-4">

            <div className="card-header fw-bold d-flex justify-content-between align-items-center flex-wrap gap-2">
              <span>Manual M-Pesa Deposit Requests</span>

              <span className="badge bg-warning text-dark">
                {manualDeposits.length} Pending
              </span>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">

                <thead className="table-light">
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Phone Used</th>
                    <th>Amount</th>
                    <th>Till</th>
                    <th>Reference</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {manualDeposits.length === 0 ? (
                    <tr>
                      <td
                        colSpan="8"
                        className="text-center text-muted py-4"
                      >
                        No pending manual deposits.
                      </td>
                    </tr>
                  ) : (
                    manualDeposits.map((item) => (
                      <tr key={item._id}>

                        <td>
                          <strong>
                            {item.user?.fullName ||
                              item.user?.name ||
                              "Unknown User"}
                          </strong>
                        </td>

                        <td>{item.user?.email || "-"}</td>

                        <td>{item.phone || "-"}</td>

                        <td className="fw-bold">
                          {formatKES(item.amount)}
                        </td>

                        <td>
                          <span className="badge bg-dark">
                            {item.tillNumber || "-"}
                          </span>
                        </td>

                        <td>
                          <small>{item.reference || "-"}</small>
                        </td>

                        <td>
                          {item.createdAt
                            ? new Date(
                                item.createdAt
                              ).toLocaleString()
                            : "-"}
                        </td>

                        <td>
                          <div className="d-flex gap-2">

                            <button
                              className="btn btn-success btn-sm"
                              onClick={() =>
                                approveManualDeposit(item._id)
                              }
                            >
                              Approve
                            </button>

                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() =>
                                rejectManualDeposit(item._id)
                              }
                            >
                              Reject
                            </button>

                          </div>
                        </td>

                      </tr>
                    ))
                  )}
                </tbody>

              </table>
            </div>
          </div>

          {/* USERS */}

          <div className="card shadow mb-4">

            <div className="card-header fw-bold">
              Registered Users
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">

                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Balance</th>
                    <th>Role</th>
                  </tr>
                </thead>

                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center py-4">
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user._id}>
                        <td>
                          {user.fullName || user.name || "-"}
                        </td>

                        <td>{user.email || "-"}</td>

                        <td className="fw-semibold">
                          {formatKES(user.balance)}
                        </td>

                        <td>
                          <span className="badge bg-primary">
                            {user.role || "user"}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>

              </table>
            </div>
          </div>

          {/* INVESTMENTS */}

          <div className="card shadow mb-4">

            <div className="card-header fw-bold">
              Investment Records
            </div>

            <div className="table-responsive">
              <table className="table table-striped align-middle mb-0">

                <thead className="table-light">
                  <tr>
                    <th>User</th>
                    <th>Package</th>
                    <th>Amount</th>
                    <th>Profit</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {investments.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-4">
                        No investment records found.
                      </td>
                    </tr>
                  ) : (
                    investments.map((item) => (
                      <tr key={item._id}>

                        <td>
                          {item.user?.fullName ||
                            item.user?.name ||
                            "Unknown User"}
                        </td>

                        <td>{item.package?.name || "-"}</td>

                        <td>{formatKES(item.amount)}</td>

                        <td>{formatKES(item.profit)}</td>

                        <td>
                          <span className={`badge ${statusClass(item.status)}`}>
                            {item.status || "Unknown"}
                          </span>
                        </td>

                      </tr>
                    ))
                  )}
                </tbody>

              </table>
            </div>
          </div>

          {/* TRANSACTIONS */}

          <div className="card shadow mb-4">

            <div className="card-header fw-bold">
              Transaction History
            </div>

            <div className="table-responsive">
              <table className="table table-striped align-middle mb-0">

                <thead className="table-light">
                  <tr>
                    <th>User</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center py-4">
                        No transactions found.
                      </td>
                    </tr>
                  ) : (
                    transactions.map((trx) => (
                      <tr key={trx._id}>

                        <td>
                          {trx.user?.fullName ||
                            trx.user?.name ||
                            "Unknown User"}
                        </td>

                        <td>{trx.type || "-"}</td>

                        <td>{formatKES(trx.amount)}</td>

                        <td>
                          <span className={`badge ${statusClass(trx.status)}`}>
                            {trx.status || "Unknown"}
                          </span>
                        </td>

                      </tr>
                    ))
                  )}
                </tbody>

              </table>
            </div>
          </div>

          {/* WITHDRAWALS */}

          <div className="card shadow mb-4">

            <div className="card-header fw-bold d-flex justify-content-between align-items-center">
              <span>Withdrawal Requests</span>

              <span className="badge bg-warning text-dark">
                {pendingWithdrawals} Pending
              </span>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">

                <thead className="table-light">
                  <tr>
                    <th>User</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {withdrawals.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center py-4">
                        No withdrawal requests found.
                      </td>
                    </tr>
                  ) : (
                    withdrawals.map((item) => (
                      <tr key={item._id}>

                        <td>
                          {item.user?.fullName ||
                            item.user?.name ||
                            "Unknown User"}
                        </td>

                        <td className="fw-semibold">
                          {formatKES(item.amount)}
                        </td>

                        <td>
                          <span className={`badge ${statusClass(item.status)}`}>
                            {item.status || "Unknown"}
                          </span>
                        </td>

                        <td>
                          {String(item.status || "").toLowerCase() === "pending" && (
                            <div className="d-flex gap-2">

                              <button
                                className="btn btn-success btn-sm"
                                onClick={() =>
                                  updateWithdrawal(item._id, "approved")
                                }
                              >
                                Approve
                              </button>

                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() =>
                                  updateWithdrawal(item._id, "rejected")
                                }
                              >
                                Reject
                              </button>

                            </div>
                          )}
                        </td>

                      </tr>
                    ))
                  )}
                </tbody>

              </table>
            </div>
          </div>

          {/* ADMIN NOTICE */}

          <div className="alert alert-warning mt-4">
            <strong>Financial Administration Notice:</strong>
            {" "}Always verify deposit references against the actual
            M-Pesa transaction records before crediting a user's wallet.
            Review withdrawal details before approving payments.
            Keep accurate records of all financial operations.
          </div>

          <div className="text-center text-muted small py-3">
            Scholarise Enterprise Administration Panel
          </div>

        </div>
      </div>
    </div>
  );
}