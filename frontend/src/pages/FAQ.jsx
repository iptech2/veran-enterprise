
import { useState } from "react";
import Navbar from "../components/Navbar";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How do I create an account?",
      answer: (
        <>
          Click the Register button and complete the registration form.
          Provide your correct details, including a valid email address
          and phone number. Once registered, log in to access your
          Scholarise dashboard.
        </>
      ),
    },
    {
      question: "Why do I need to provide my email address?",
      answer: (
        <>
          Your email address is important for receiving platform
          communications, including account notifications, deposit
          and withdrawal updates, investment updates, and other
          important announcements. Please provide an active email
          address that you can access.
        </>
      ),
    },
    {
      question: "How do I deposit money?",
      answer: (
        <>
          Navigate to the Wallet or Deposit page, enter the amount
          you want to deposit and your M-Pesa phone number.
          Submit the request and approve the STK Push on your phone.
        </>
      ),
    },
    {
      question: "When is my wallet credited?",
      answer: (
        <>
          Your wallet is credited after Safaricom confirms a
          successful payment and the platform processes the
          transaction. An initiated STK Push does not automatically
          mean that your deposit has succeeded.
        </>
      ),
    },
    {
      question: "How do investments work?",
      answer: (
        <>
          Browse the available investment packages and carefully
          review their terms, including the minimum amount,
          duration, ROI and withdrawal conditions. Select a package
          that meets your requirements and monitor your investment
          through your dashboard. Returns are not guaranteed.
        </>
      ),
    },
    {
      question: "How do I withdraw my earnings?",
      answer: (
        <>
          Visit the relevant withdrawal section, check your
          available withdrawal amount and package conditions,
          then submit your request. Withdrawals are subject to
          the applicable processing and approval procedures.
        </>
      ),
    },
    {
      question: "How do I get support?",
      answer: (
        <>
          If you need assistance, have a question about your account,
          or experience a deposit or withdrawal problem, contact
          our support team through our official WhatsApp channel.

          <div className="mt-3">
            <a
              href="https://wa.me/qr/JSXNIJSUMUP7A1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success"
            >
              <i className="bi bi-whatsapp me-2"></i>
              Contact WhatsApp Support
            </a>
          </div>

          <p className="text-muted small mt-3 mb-0">
            When contacting support, provide relevant transaction
            details where necessary. Never share your password,
            PIN or OTP.
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <div className="text-center mb-5">
          <span className="badge bg-success-subtle text-success mb-3 px-3 py-2">
            SCHOLARISE ENTERPRISE
          </span>

          <h1 className="fw-bold">
            Frequently Asked Questions
          </h1>

          <p className="text-muted">
            Find helpful answers and guidance about using
            the Scholarise platform.
          </p>
        </div>

        <div
          className="mx-auto"
          style={{ maxWidth: "850px" }}
        >
          <div className="accordion">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  className="accordion-item mb-3 border rounded shadow-sm overflow-hidden"
                  key={index}
                >
                  <h2 className="accordion-header">
                    <button
                      type="button"
                      className={`accordion-button ${
                        isOpen ? "" : "collapsed"
                      }`}
                      onClick={() =>
                        setOpenIndex(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      style={{
                        fontWeight: 600,
                        backgroundColor: isOpen
                          ? "rgba(25, 135, 84, 0.06)"
                          : "white",
                      }}
                    >
                      <span className="me-2 text-success">
                        {String(index + 1).padStart(2, "0")}.
                      </span>

                      {faq.question}
                    </button>
                  </h2>

                  <div
                    id={`faq-answer-${index}`}
                    className={`accordion-collapse collapse ${
                      isOpen ? "show" : ""
                    }`}
                  >
                    <div className="accordion-body text-muted">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-5 p-4 rounded bg-light">
            <h5 className="fw-bold">
              Still need assistance?
            </h5>

            <p className="text-muted mb-3">
              Our support team is available to help you
              with questions and platform-related issues.
            </p>

            <a
              href="https://wa.me/qr/JSXNIJSUMUP7A1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success"
            >
              <i className="bi bi-whatsapp me-2"></i>
              Get Support
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
