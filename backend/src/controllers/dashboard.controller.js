const Expense = require("../models/Expense");

exports.getDashboardSummary = async (req, res) => {
  try {
    const { role, userId } = req;

    const filter = role === "User" ? { userId } : {};

    const expenses = await Expense.find(filter).populate(
      "userId",
      "username email"
    );

    /* ==========================
       PAYMENT SUMMARY
    ========================== */
    const paymentSummary = {
      total: 0,
      paid: 0,
      notPaid: 0,
      willPayLater: 0,
      waitingApproval: 0,
    };

    /* ==========================
       PRODUCT SUMMARY
    ========================== */
    const byProduct = {
      "Namma Ooru Taxi": 0,
      "VM Fleets": 0,
      "VM Routes": 0,
      "VM Trackers": 0,
      "Others": 0,
    };

    /* ==========================
       EXPENSE TYPE
    ========================== */
    const byItem = {
      "Fuel Expense": 0,
      "Food Expense": 0,
      "Hotel Stay Expense": 0,
      "Travel Ticket Expense": 0,
      "Office Maintenance": 0,
      "Employee Welfare": 0,
      "Other Expense": 0,
    };

    /* ==========================
       PAYMENT MODE
    ========================== */
    const byPaymentMode = {
      Cash: 0,
      "Credit Card": 0,
      GPay: 0,
    };

    /* ==========================
       BY PERSON (USERNAME)
    ========================== */
    const byPerson = {};

    expenses.forEach((e) => {
      const amount = e.amount || 0;
      paymentSummary.total += amount;

      /* ---- PAYMENT STATUS ---- */
      if (e.approvalStatus === "Approved") {
        if (e.paymentStatus === "Paid") {
          paymentSummary.paid += amount;
        } else if (e.paymentStatus === "Not Paid") {
          paymentSummary.notPaid += amount;
        } else if (e.paymentStatus === "Will Pay Later") {
          paymentSummary.willPayLater += amount;
        }
      } else if (
        e.approvalStatus === "Pending" ||
        e.approvalStatus === "Draft"
      ) {
        paymentSummary.waitingApproval += amount;
      }

      /* ---- PRODUCT ---- */
      if (byProduct[e.expenseTo] !== undefined) {
        byProduct[e.expenseTo] += amount;
      } else {
        byProduct["Others"] += amount;
      }

      /* ---- ITEM ---- */
      if (byItem[e.expenseType] !== undefined) {
        byItem[e.expenseType] += amount;
      }

      /* ---- PAYMENT MODE ---- */
      if (byPaymentMode[e.paymentMode] !== undefined) {
        byPaymentMode[e.paymentMode] += amount;
      }

      /* ---- BY PERSON (USERNAME) ---- */
      const username = e.userId?.username || "Unknown";

      if (!byPerson[username]) {
        byPerson[username] = 0;
      }
      byPerson[username] += amount;
    });

    res.json({
      paymentSummary,
      byProduct,
      byItem,
      byPaymentMode,
      byPerson,
    });
  } catch (err) {
    res.status(500).json({ message: "Dashboard error" });
  }
};
