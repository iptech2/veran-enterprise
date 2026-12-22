
import Navbar from "../components/Navbar";

export default function About() {
  return (
    <>
      <Navbar />

      <div className="container py-5">

        {/* PAGE INTRODUCTION */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">
            About Scholarise Enterprise
          </h1>

          <p className="lead text-muted">
            Empowering individuals through digital investment solutions,
            financial awareness and responsible wealth management.
          </p>
        </div>

        <div className="row g-4">

          {/* WHO WE ARE */}
          <div className="col-lg-6">
            <div className="card shadow h-100">
              <div className="card-body p-4">

                <h3>Who We Are</h3>

                <p>
                  Scholarise Enterprise is a digital investment platform
                  designed to provide users with access to investment
                  packages and convenient online account management.
                </p>

                <p>
                  Our platform enables registered users to fund their
                  accounts, explore available investment packages,
                  monitor account activity and submit withdrawal requests
                  through a centralized dashboard.
                </p>

                <p>
                  We aim to make investment account management accessible,
                  convenient and transparent through technology.
                </p>

              </div>
            </div>
          </div>

          {/* OUR MISSION */}
          <div className="col-lg-6">
            <div className="card shadow h-100">
              <div className="card-body p-4">

                <h3>Our Mission</h3>

                <p>
                  To provide accessible digital investment services
                  supported by technology, transparency and responsible
                  financial practices.
                </p>

                <p>
                  We strive to give users clear information about
                  investment opportunities, account transactions,
                  applicable charges and investment conditions so
                  they can make informed decisions.
                </p>

              </div>
            </div>
          </div>

          {/* SECURITY */}
          <div className="col-lg-4">
            <div className="card shadow text-center h-100">
              <div className="card-body p-4">

                <h2>🔒</h2>

                <h5>Account Security</h5>

                <p>
                  We prioritize responsible handling of account
                  information and encourage users to protect their
                  passwords and login credentials.
                </p>

              </div>
            </div>
          </div>

          {/* CONVENIENCE */}
          <div className="col-lg-4">
            <div className="card shadow text-center h-100">
              <div className="card-body p-4">

                <h2>⚡</h2>

                <h5>Convenience</h5>

                <p>
                  Manage your account, review transactions, fund your
                  wallet and submit withdrawal requests through
                  one digital platform.
                </p>

              </div>
            </div>
          </div>

          {/* INVESTMENT MANAGEMENT */}
          <div className="col-lg-4">
            <div className="card shadow text-center h-100">
              <div className="card-body p-4">

                <h2>📈</h2>

                <h5>Investment Management</h5>

                <p>
                  Access available investment packages and monitor
                  your investment records and account activity
                  conveniently.
                </p>

              </div>
            </div>
          </div>

        </div>

        {/* HOW THE PLATFORM WORKS */}
        <div className="card shadow mt-5">
          <div className="card-body p-4">

            <h3 className="fw-bold mb-4 text-center">
              How Scholarise Works
            </h3>

            <div className="row g-4 text-center">

              <div className="col-md-3">
                <h2>👤</h2>
                <h5>Create an Account</h5>
                <p className="text-muted">
                  Register and provide the required account information.
                </p>
              </div>

              <div className="col-md-3">
                <h2>💳</h2>
                <h5>Fund Your Wallet</h5>
                <p className="text-muted">
                  Follow the available payment instructions to fund
                  your account.
                </p>
              </div>

              <div className="col-md-3">
                <h2>📊</h2>
                <h5>Explore Investments</h5>
                <p className="text-muted">
                  Review available packages, terms, duration and
                  associated risks before making a decision.
                </p>
              </div>

              <div className="col-md-3">
                <h2>💰</h2>
                <h5>Manage Withdrawals</h5>
                <p className="text-muted">
                  Monitor your account balance and submit withdrawal
                  requests subject to the applicable conditions.
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* INVESTMENT RESPONSIBILITY */}
        <div className="card shadow mt-5 border-warning">
          <div className="card-body p-4">

            <h3 className="fw-bold">
              Important Investment Information
            </h3>

            <p>
              Investing involves financial risk. The value of an
              investment may increase or decrease, and you may lose
              some or all of the money invested.
            </p>

            <ul>
              <li>
                Review each investment package carefully before
                committing your money.
              </li>
              <li>
                Understand the investment amount, duration,
                potential returns, fees and withdrawal conditions.
              </li>
              <li>
                Do not invest money you cannot afford to lose.
              </li>
              <li>
                Never share your password, PIN or sensitive
                account information with anyone.
              </li>
              <li>
                Keep records of deposits, investments and
                withdrawal transactions.
              </li>
              <li>
                Contact official support if you notice an
                unfamiliar or suspicious transaction.
              </li>
            </ul>

            <div className="alert alert-warning mb-0">
              <strong>Risk Notice:</strong> No investment return
              should be assumed to be guaranteed. Past performance
              does not guarantee future results. Always understand
              the risks before investing.
            </div>

          </div>
        </div>

        {/* TRANSPARENCY */}
        <div className="card shadow mt-4">
          <div className="card-body p-4">

            <h3 className="fw-bold">
              Transparency and Trust
            </h3>

            <p>
              We believe users should have access to clear information
              about how the platform operates. Investment conditions,
              payment procedures, applicable fees and withdrawal
              requirements should be reviewed before transactions
              are made.
            </p>

            <p className="mb-0">
              Users should also read the platform's Terms and Conditions
              and Privacy Policy before registering or investing.
            </p>

          </div>
        </div>

        {/* DISCLAIMER */}
        <div className="text-center mt-5">
          <p className="small text-muted">
            Scholarise Enterprise provides a digital platform for
            investment account management. This page is informational
            and does not constitute personal financial advice or a
            guarantee of investment returns. Please independently
            assess the risks and verify the platform's legal and
            regulatory status before investing.
          </p>
        </div>

      </div>
    </>
  );
}
