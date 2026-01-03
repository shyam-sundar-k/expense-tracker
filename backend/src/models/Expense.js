const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ❌ REMOVED: expenseBy (no longer needed)

    expenseType: {
      type: String,
      required: true,
    },

    expenseTo: {
      type: String,
      required: true,
    },

    particulars: {
      type: String,
    },

    remarks: {
      type: String,
    },

    paymentMode: {
      type: String,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    approvalStatus: {
      type: String,
      enum: ["Draft", "Pending", "Approved", "Rejected"],
      default: "Draft",
    },

    paymentStatus: {
      type: String,
      enum: ["Paid", "Not Paid", "Will Pay Later"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Expense", expenseSchema);
