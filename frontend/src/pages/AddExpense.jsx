import { useEffect, useState } from "react";
import API from "../services/api";

const AddExpense = () => {
  const [userInfo, setUserInfo] = useState({
    username: "",
    email: "",
    role: "",
  });

  const [expenseType, setExpenseType] = useState("");
  const [expenseTo, setExpenseTo] = useState("");
  const [particulars, setParticulars] = useState("");
  const [remarks, setRemarks] = useState("");
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [amount, setAmount] = useState(0);

  /* ==========================
     LOAD LOGGED-IN USER
  ========================== */
  useEffect(() => {
    try {
      const token = JSON.parse(
        atob(localStorage.getItem("token").split(".")[1])
      );

      setUserInfo({
        username: token.username,
        email: token.email,
        role: token.role,
      });
    } catch {
      setUserInfo({ username: "", email: "", role: "" });
    }
  }, []);

  /* ==========================
     SUBMIT EXPENSE
  ========================== */
  const submitExpense = async (e) => {
    e.preventDefault();

    try {
      await API.post("/expenses", {
        expenseType,
        expenseTo,
        particulars,
        remarks,
        paymentMode,
        amount,
      });

      alert("Expense added successfully");

      setExpenseType("");
      setExpenseTo("");
      setParticulars("");
      setRemarks("");
      setPaymentMode("Cash");
      setAmount(0);
    } catch {
      alert("Failed to add expense");
    }
  };

  const now = new Date();

  return (
    <div className="page add-expense-page">
      <h2 className="page-title">Add Expense</h2>

      <div className="add-expense-wrapper">
        <div className="add-expense-card">
          <h3>New Expense</h3>

          {/* USER INFO */}
          <p>
            <strong>Entered By:</strong>{" "}
            {userInfo.username} ({userInfo.email})
          </p>

          <p>
            <strong>Date:</strong> {now.toISOString().slice(0, 10)} |{" "}
            <strong>Time:</strong> {now.toLocaleTimeString()}
          </p>

          {/* FORM */}
          <form onSubmit={submitExpense} className="add-expense-form">
            <label>Expense Type</label>
            <select
              value={expenseType}
              onChange={(e) => setExpenseType(e.target.value)}
              required
            >
              <option value="">Select expense type</option>
              <option>Fuel Expense</option>
              <option>Food Expense</option>
              <option>Hotel Stay Expense</option>
              <option>Travel Ticket Expense</option>
              <option>Office Maintenance</option>
              <option>Employee Welfare</option>
              <option>Other Expense</option>
            </select>

            <label>Product</label>
            <select
              value={expenseTo}
              onChange={(e) => setExpenseTo(e.target.value)}
              required
            >
              <option value="">Select product</option>
              <option>Namma Ooru Taxi</option>
              <option>VM Fleets</option>
              <option>VM Routes</option>
              <option>VM Trackers</option>
              <option>Others</option>
            </select>

            <label>Particulars</label>
            <input
              placeholder="Expense description"
              value={particulars}
              onChange={(e) => setParticulars(e.target.value)}
            />

            <label>Remarks</label>
            <input
              placeholder="Optional remarks"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />

            <label>Payment Mode</label>
            <select
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
            >
              <option>Cash</option>
              <option>GPay</option>
              <option>Credit Card</option>
            </select>

            <label>Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              required
            />

            <button type="submit" className="primary-btn">
              Save Expense
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddExpense;
