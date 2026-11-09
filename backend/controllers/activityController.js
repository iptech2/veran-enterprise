
const Investment = require("../models/Investment");
const Withdrawal = require("../models/Withdrawal");

// Mask phone numbers before returning public activity.
const maskPhone = (phone) => {
  if (!phone) return "****";

  const digits = String(phone).replace(/\D/g, "");

  if (digits.length < 7) return "****";

  return `${digits.slice(0, 4)}****${digits.slice(-2)}`;
};

// GET PUBLIC ACTIVITY
exports.getPublicActivity = async (req, res) => {
  try {
    const [investments, withdrawals] = await Promise.all([
      Investment.find({
        status: { $in: ["active", "completed"] },
      })
        .populate("user", "phone")
        .populate("package", "name title")
        .sort({ createdAt: -1 })
        .limit(15)
        .lean(),

      Withdrawal.find({
        status: "paid",
      })
        .populate("user", "phone")
        .sort({ processedAt: -1, updatedAt: -1 })
        .limit(15)
        .lean(),
    ]);

    const investmentActivities = investments.map((investment) => ({
      id: investment._id,
      type: "investment",
      amount: investment.amount,
      packageName:
        investment.package?.name ||
        investment.package?.title ||
        "Investment Package",
      phone: maskPhone(investment.user?.phone),
      createdAt: investment.createdAt,
      source: "real",
    }));

    const withdrawalActivities = withdrawals.map((withdrawal) => ({
      id: withdrawal._id,
      type: "withdrawal",
      amount: withdrawal.amount,
      phone: maskPhone(
        withdrawal.phone || withdrawal.user?.phone
      ),
      createdAt:
        withdrawal.processedAt ||
        withdrawal.updatedAt ||
        withdrawal.createdAt,
      source: "real",
    }));

    const activities = [
      ...investmentActivities,
      ...withdrawalActivities,
    ]
      .sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      )
      .slice(0, 20);

    return res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (error) {
    console.error("PUBLIC ACTIVITY ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve activity at the moment.",
    });
  }
};
