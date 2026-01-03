const Expense = require("../models/Expense");

/* ==========================
   GET EXPENSES
========================== */
exports.getExpenses = async (req, res) => {
  try {
    const filter = req.role === "User" ? { userId: req.userId } : {};

    const expenses = await Expense.find(filter)
      .populate("userId", "email username name")
      .sort({ createdAt: -1 });

    res.json(expenses);
  } catch {
    res.status(500).json({ message: "Failed to fetch expenses" });
  }
};

/* ==========================
   ADD EXPENSE
========================== */
exports.addExpense = async (req, res) => {
  try {
    const {
      expenseType,
      expenseTo,
      paymentMode,
      amount,
      particulars,
      remarks,
    } = req.body;

    const expense = await Expense.create({
      userId: req.userId,          // 🔒 owner decided by backend
      expenseType,
      expenseTo,
      paymentMode,
      amount,
      particulars,
      remarks,
      approvalStatus: "Draft",
    });

    res.status(201).json(expense);
  } catch {
    res.status(500).json({ message: "Failed to add expense" });
  }
};

/* ==========================
   UPDATE EXPENSE
========================== */
exports.updateExpense = async (req, res) => {
  if (!["Admin", "Accountant"].includes(req.role)) {
    return res.status(403).json({ message: "Not allowed" });
  }

  const expense = await Expense.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(expense);
};

/* ==========================
   DELETE EXPENSE
========================== */
exports.deleteExpense = async (req, res) => {
  if (!["Admin", "Accountant"].includes(req.role)) {
    return res.status(403).json({ message: "Not allowed" });
  }

  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};

/* ==========================
   PUSH FOR APPROVAL
========================== */
exports.pushForApproval = async (req, res) => {
  const expense = await Expense.findById(req.params.id);
  expense.approvalStatus = "Pending";
  await expense.save();

  res.json({ message: "Pushed for approval" });
};

/* ==========================
   APPROVE EXPENSE
========================== */
exports.approveExpense = async (req, res) => {
  if (!["Admin", "Accountant"].includes(req.role)) {
    return res.status(403).json({ message: "Admin only" });
  }

  const expense = await Expense.findById(req.params.id);
  expense.approvalStatus = "Approved";
  expense.paymentStatus = req.body.paymentStatus;
  await expense.save();

  res.json({ message: "Approved" });
};

/* ==========================
   REJECT EXPENSE
========================== */
exports.rejectExpense = async (req, res) => {
  if (!["Admin", "Accountant"].includes(req.role)) {
    return res.status(403).json({ message: "Admin only" });
  }

  const expense = await Expense.findById(req.params.id);
  expense.approvalStatus = "Rejected";
  expense.paymentStatus = undefined;
  await expense.save();

  res.json({ message: "Rejected" });
};
