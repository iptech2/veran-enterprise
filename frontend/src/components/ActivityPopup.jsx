
import { useEffect, useState } from "react";
import api from "../services/api";

const phoneNumbers = [
  "071X XXX 482",
  "072X XXX 193",
  "074X XXX 625",
  "079X XXX 318",
  "070X XXX 754",
  "011X XXX 246",
  "071X XXX 825",
  "072X XXX 641",
  "073X XXX 592",
  "074X XXX 817",
  "075X XXX 364",
  "076X XXX 928",
  "077X XXX 451",
  "078X XXX 736",
  "079X XXX 205",
  "010X XXX 583",
  "011X XXX 924",
  "070X XXX 618",
  "071X XXX 357",
  "072X XXX 806",
  "073X XXX 149",
  "074X XXX 532",
  "075X XXX 781",
  "076X XXX 294",
  "077X XXX 613",
  "078X XXX 405",
  "079X XXX 862",
  "010X XXX 347",
  "011X XXX 758",
  "070X XXX 931",
];

const investmentAmounts = [
  5000, 8000, 10000, 15000, 20000, 25000,
  600, 40000, 50000, 500, 100
];

const withdrawalAmounts = [
  1000, 15000, 2500, 40000, 5000, 8000,
  10000, 15000, 20000, 560.7600, 1100
];

const randomItem = (items) =>
  items[Math.floor(Math.random() * items.length)];

const formatAmount = (amount) =>
  Number(amount || 0).toLocaleString("en-KE");

function getTimeAgo(date) {
  const timestamp = new Date(date).getTime();

  if (!Number.isFinite(timestamp)) return "Recently";

  const seconds = Math.floor(
    (Date.now() - timestamp) / 1000
  );

  if (seconds < 0) return "Recently";
  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24) return `${hours} hours ago`;

  const days = Math.floor(hours / 24);

  if (days < 30) return `${days} days ago`;

  const months = Math.floor(days / 30);

  if (months < 12) return `${months} months ago`;

  return `${Math.floor(months / 12)} years ago`;
}

/*
====================================
SIMULATED ACTIVITY
====================================
*/

function createSimulatedActivity() {
  const isInvestment = Math.random() < 0.6;
  const phone = randomItem(phoneNumbers);

  if (isInvestment) {
    return {
      type: "investment",
      title: "Scholarise Enterprise",
      description: `A user invested KES ${formatAmount(
        randomItem(investmentAmounts)
      )} in Growth Plus.`,
      phone,
      icon: "📈",
      source: "simulated",
    };
  }

  return {
    type: "withdrawal",
    title: "Scholarise Enterprise",
    description: `A user withdrew KES ${formatAmount(
      randomItem(withdrawalAmounts)
    )}.`,
    phone,
    icon: "💸",
    source: "simulated",
  };
}

/*
====================================
FORMAT REAL ACTIVITY
====================================
*/

function formatRealActivity(item) {
  const isInvestment = item.type === "investment";

  return {
    type: item.type,
    title: "Scholarise Enterprise",
    description: isInvestment
      ? `An investor placed KES ${formatAmount(
          item.amount
        )} in ${item.packageName || "an investment package"}.`
      : `An investor successfully withdrew KES ${formatAmount(
          item.amount
        )}.`,
    phone: item.phone || "****",
    icon: isInvestment ? "📈" : "💸",
    timeAgo: getTimeAgo(item.createdAt),
    source: "real",
  };
}

/*
====================================
ACTIVITY POPUP COMPONENT
====================================
*/

function ActivityPopup() {
  const [activity, setActivity] = useState(null);
  const [visible, setVisible] = useState(false);
  const [realActivities, setRealActivities] = useState([]);

  /*
  ====================================
  FETCH REAL ACTIVITY
  ====================================
  */

  useEffect(() => {
    let cancelled = false;

    const fetchActivities = async () => {
      try {
        const response = await api.get("/activity");

        if (!cancelled && response.data?.success) {
          setRealActivities(
            Array.isArray(response.data.activities)
              ? response.data.activities
              : []
          );
        }
      } catch (error) {
        console.error(
          "Unable to fetch public activity:",
          error.message
        );
      }
    };

    fetchActivities();

    const refreshInterval = setInterval(
      fetchActivities,
      60000
    );

    return () => {
      cancelled = true;
      clearInterval(refreshInterval);
    };
  }, []);

  /*
  ====================================
  POPUP SCHEDULER
  ====================================
  */

  useEffect(() => {
    let showTimer;
    let hideTimer;
    let cancelled = false;

    const createNextActivity = () => {
      const showReal =
        realActivities.length > 0 &&
        Math.random() < 0.65;

      if (showReal) {
        const selected = randomItem(realActivities);
        setActivity(formatRealActivity(selected));
      } else {
        setActivity(createSimulatedActivity());
      }

      setVisible(true);
    };

    const scheduleActivity = () => {
      showTimer = setTimeout(() => {
        if (cancelled) return;

        createNextActivity();

        hideTimer = setTimeout(() => {
          if (cancelled) return;

          setVisible(false);

          showTimer = setTimeout(() => {
            if (!cancelled) {
              scheduleActivity();
            }
          }, 12000 + Math.random() * 8000);
        }, 5000);
      }, 3000);
    };

    scheduleActivity();

    return () => {
      cancelled = true;
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [realActivities]);

  if (!activity) return null;

  return (
    <div
      className={`position-fixed start-0 bottom-0 m-3 p-3 bg-white shadow-lg rounded-3 border activity-popup ${
        visible
          ? "activity-popup-show"
          : "activity-popup-hide"
      }`}
      style={{
        zIndex: 9999,
        width: "min(340px, calc(100vw - 24px))",
        transition: "all 0.4s ease",
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0)"
          : "translateY(20px)",
        pointerEvents: visible ? "auto" : "none",
        borderLeft: "4px solid #198754",
      }}
    >
      <div className="d-flex align-items-start gap-3">
        <div
          className="rounded-circle bg-light p-2"
          style={{ fontSize: "23px" }}
        >
          {activity.icon}
        </div>

        <div className="flex-grow-1">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <strong className="text-dark small">
              Scholarise Enterprise
            </strong>

            <button
              type="button"
              className="btn-close"
              style={{ fontSize: "10px" }}
              onClick={() => setVisible(false)}
              aria-label="Close notification"
            />
          </div>

          <div className="small fw-semibold text-success mb-1">
            {activity.phone}
          </div>

          <p className="text-secondary small mb-2">
            {activity.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ActivityPopup;
