import { useEffect, useState } from "react";
import API from "../services/api";

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);

  const [expenseBy, setExpenseBy] = useState("");
  const [expenseType, setExpenseType] = useState("");
  const [expenseTo, setExpenseTo] = useState("");
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("Paid");
  const [remarks, setRemarks] = useState("");

  const fetchExpenses = async () => {
    const res = await API.get("/expenses");
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const addExpense = async (e) => {
    e.preventDefault();

    await API.post("/expenses", {
      expenseBy,
      expenseType,
      expenseTo,
      paymentMode,
      amount,
      status,
      remarks,
    });

    setExpenseBy("");
    setExpenseType("");
    setExpenseTo("");
    setPaymentMode("Cash");
    setAmount("");
    setStatus("Paid");
    setRemarks("");

    fetchExpenses();
  };

  return (
    <div>
      <h2>Expenses</h2>

      <form onSubmit={addExpense}>
        <input placeholder="Expense By" value={expenseBy}
          onChange={(e) => setExpenseBy(e.target.value)} />

        <input placeholder="Expense Type" value={expenseType}
          onChange={(e) => setExpenseType(e.target.value)} />

        <input placeholder="Expense To" value={expenseTo}
          onChange={(e) => setExpenseTo(e.target.value)} />

        <select value={paymentMode}
          onChange={(e) => setPaymentMode(e.target.value)}>
          <option>Cash</option>
          <option>Card</option>
          <option>UPI</option>
          <option>Bank</option>
        </select>

        <input type="number" placeholder="Amount" value={amount}
          onChange={(e) => setAmount(e.target.value)} />

        <select value={status}
          onChange={(e) => setStatus(e.target.value)}>
          <option>Paid</option>
          <option>Not Paid</option>
          <option>Pending</option>
        </select>

        <input placeholder="Remarks" value={remarks}
          onChange={(e) => setRemarks(e.target.value)} />

        <button>Add Expense</button>
      </form>

      <hr />

      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>By</th>
            <th>Type</th>
            <th>To</th>
            <th>Mode</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map(e => (
            <tr key={e._id}>
              <td>{e.expenseBy}</td>
              <td>{e.expenseType}</td>
              <td>{e.expenseTo}</td>
              <td>{e.paymentMode}</td>
              <td>{e.amount}</td>
              <td>{e.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Expenses;
