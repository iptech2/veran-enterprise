
import Navbar from "../components/Navbar";

export default function Terms() {
  return (
    <>
      <Navbar />

      <div className="container py-5">
        <div className="text-center mb-5">
          <h1 className="fw-bold">
            Terms & Conditions
          </h1>

          <p className="text-muted">
            Please read these terms carefully before using Scholarise Enterprise.
          </p>

          <small className="text-muted">
            Last updated: December 2026
          </small>
        </div>

        <div className="card shadow border-0 rounded-4">
          <div className="card-body p-4 p-md-5">
            <h4>1. Acceptance of Terms</h4>

            <p>
              By creating an account or using Scholarise Enterprise,
              you agree to comply with these Terms and Conditions.
              If you do not agree with these terms, you should not
              use the platform.
            </p>

            <hr />

            <h4>2. User Responsibilities</h4>

            <p>Users are responsible for:</p>

            <ul>
              <li>Providing accurate and truthful registration information.</li>
              <li>Keeping their account passwords and login credentials secure.</li>
              <li>Not sharing their accounts or login credentials with unauthorized persons.</li>
              <li>Using the platform honestly and lawfully.</li>
              <li>Complying with applicable laws and regulations.</li>
              <li>Providing a valid email address and phone number for account communication.</li>
            </ul>

            <hr />

            <h4>3. Deposits</h4>

            <p>
              Deposits made through M-Pesa are credited to a user's
              platform wallet only after successful transaction
              confirmation and verification.
            </p>

            <p>
              Users should ensure that payment details and transaction
              information are accurate. A payment request or submitted
              transaction message does not, by itself, constitute
              confirmation that a deposit has been received.
            </p>

            <hr />

            <h4>4. Withdrawals</h4>

            <p>
              Withdrawal requests are subject to review and verification
              before processing. Processing times may vary depending on
              verification requirements, payment provider availability,
              and operational conditions.
            </p>

            <p>
              Users must provide accurate withdrawal details.
              Requests may be delayed or declined where additional
              verification is required or where applicable rules
              prohibit processing.
            </p>

            <hr />

            <h4>5. Investment Risk</h4>

            <p>
              Any investment activity involves financial risk, including
              the possible loss of capital. Past performance or
              displayed projections should not be treated as a
              guarantee of future results.
            </p>

            <p>
              Users should carefully review the available investment
              package details, applicable terms, durations, and risks
              before committing funds. No return or profit should be
              considered guaranteed unless supported by legally
              enforceable and verified contractual terms.
            </p>

            <hr />

            <h4>6. Account Suspension and Termination</h4>

            <p>
              Scholarise Enterprise may restrict, suspend, or terminate
              accounts associated with suspected fraud, impersonation,
              abusive conduct, unauthorized access, or unlawful
              activities, subject to applicable laws and relevant
              verification procedures.
            </p>

            <hr />

            <h4>7. Limitation of Liability</h4>

            <p>
              To the extent permitted by applicable law, Scholarise
              Enterprise shall not be responsible for losses arising
              from inaccurate information supplied by users, network
              failures, third-party service interruptions, or
              circumstances beyond its reasonable control.
            </p>

            <p>
              Nothing in these terms excludes liability that cannot
              legally be excluded under applicable law.
            </p>

            <hr />

            <h4>8. Changes to These Terms</h4>

            <p>
              These Terms & Conditions may be updated periodically.
              Where appropriate, users will be notified of significant
              changes. Continued use of the platform after changes
              take effect constitutes acceptance of the revised terms,
              subject to applicable law.
            </p>

            <hr />

            <h4>9. Communication and Notifications</h4>

            <p>
              Users should provide a valid email address and phone
              number during registration. Scholarise Enterprise may
              use the registered contact details to communicate
              account updates, deposit confirmations, withdrawal
              updates, investment information, and important
              platform notices.
            </p>

            <hr />

            <h4>10. Contact and Support</h4>

            <p>
              For assistance or questions concerning these terms,
              users may contact Scholarise Enterprise through its
              official WhatsApp support channel.
            </p>

            <p>
              <a
                href="https://wa.me/qr/JSXNIJSUMUP7A1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success rounded-3"
              >
                Contact Support on WhatsApp
              </a>
            </p>

            <p className="text-muted small mb-0">
              Scholarise Enterprise reserves the right to update
              these terms in accordance with applicable laws.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
