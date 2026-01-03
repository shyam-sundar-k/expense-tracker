import { useEffect, useState } from "react";
import API from "../services/api";
import ExcelJS from "exceljs";

const ViewExpenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [role, setRole] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [paymentSelection, setPaymentSelection] = useState({});

  /* ==========================
     FETCH EXPENSES
  ========================== */
  const fetchExpenses = async () => {
    try {
      const res = await API.get("/expenses");
      setExpenses(res.data);
    } catch {
      alert("Failed to load expenses");
    }
  };

  /* ==========================
     LOAD ROLE + DATA
  ========================== */
  useEffect(() => {
    fetchExpenses();
    try {
      const token = JSON.parse(
        atob(localStorage.getItem("token").split(".")[1])
      );
      setRole(token.role);
    } catch {
      setRole("");
    }
  }, []);

  /* ==========================
     STATUS BADGE
  ========================== */
  const statusBadgeClass = (e) => {
    if (e.approvalStatus === "Draft") return "badge badge-draft";
    if (e.approvalStatus === "Pending") return "badge badge-pending";
    if (e.approvalStatus === "Rejected") return "badge badge-rejected";
    if (e.approvalStatus === "Approved") {
      if (e.paymentStatus === "Paid") return "badge badge-paid";
      if (e.paymentStatus === "Not Paid") return "badge badge-notpaid";
      return "badge badge-willpay";
    }
    return "badge";
  };

  /* ==========================
     EXPORT TO EXCEL (SAFE)
  ========================== */
  const exportToExcel = async () => {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Expenses");

    sheet.columns = [
      { header: "Date", key: "date", width: 15 },
      { header: "Time", key: "time", width: 15 },
      { header: "Expense By", key: "expenseBy", width: 20 },
      { header: "Expense Type", key: "expenseType", width: 25 },
      { header: "Product", key: "expenseTo", width: 20 },
      { header: "Particulars", key: "particulars", width: 30 },
      { header: "Payment Mode", key: "paymentMode", width: 15 },
      { header: "Amount", key: "amount", width: 15 },
      { header: "Approval Status", key: "approvalStatus", width: 20 },
      { header: "Payment Status", key: "paymentStatus", width: 20 },
    ];

    expenses.forEach((e) => {
      const createdAt = new Date(e.createdAt);

      sheet.addRow({
        date: createdAt.toLocaleDateString(),
        time: createdAt.toLocaleTimeString(),
        expenseBy: e.expenseBy || "",
        expenseType: e.expenseType || "",
        expenseTo: e.expenseTo || "",
        particulars: e.particulars || "",
        paymentMode: e.paymentMode || "",
        amount: e.amount || 0,
        approvalStatus: e.approvalStatus,
        paymentStatus: e.paymentStatus || "",
      });
    });

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Expenses_Report.xlsx";
    link.click();
  };

  return (
    <div className="page">
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <h2 className="page-title">View Expenses</h2>

        <button
          className="action-btn action-primary"
          onClick={exportToExcel}
        >
          Export to Excel
        </button>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="expense-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Expense By</th>
                <th>Expense Type</th>
                <th>Product</th>
                <th>Particulars</th>
                <th>Payment Mode</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Approval</th>
                <th>Payment Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {expenses.length === 0 && (
                <tr>
                  <td colSpan="11" align="center">
                    No expenses found
                  </td>
                </tr>
              )}

              {expenses.map((e) => (
                <tr key={e._id}>
                  <td>{e.createdAt?.slice(0, 10)}</td>

                  {[
                    "expenseBy",
                    "expenseType",
                    "expenseTo",
                    "particulars",
                    "paymentMode",
                  ].map((field) => (
                    <td key={field}>
                      {editingId === e._id ? (
                        <input
                          value={editData[field] || ""}
                          onChange={(ev) =>
                            setEditData({
                              ...editData,
                              [field]: ev.target.value,
                            })
                          }
                        />
                      ) : (
                        e[field] || "-"
                      )}
                    </td>
                  ))}

                  <td>
                    {editingId === e._id ? (
                      <input
                        type="number"
                        value={editData.amount}
                        onChange={(ev) =>
                          setEditData({
                            ...editData,
                            amount: Number(ev.target.value),
                          })
                        }
                      />
                    ) : (
                      `₹ ${e.amount ?? 0}`
                    )}
                  </td>

                  <td>
                    <span className={statusBadgeClass(e)}>
                      {e.approvalStatus === "Approved"
                        ? e.paymentStatus
                        : e.approvalStatus}
                    </span>
                  </td>

                  {/* APPROVAL */}
                  <td className="approval-cell">
                    {role === "User" && e.approvalStatus === "Draft" && (
                      <button
                        className="action-btn action-primary"
                        onClick={async () => {
                          await API.put(`/expenses/${e._id}/push`);
                          fetchExpenses();
                        }}
                      >
                        Push
                      </button>
                    )}

                    {["Admin", "Accountant"].includes(role) &&
                      e.approvalStatus === "Pending" && (
                        <>
                          <button
                            className="action-btn action-success"
                            onClick={async () => {
                              await API.put(`/expenses/${e._id}/approve`, {
                                paymentStatus:
                                  paymentSelection[e._id] || "Paid",
                              });
                              fetchExpenses();
                            }}
                          >
                            Approve
                          </button>

                          <button
                            className="action-btn action-danger"
                            onClick={async () => {
                              await API.put(`/expenses/${e._id}/reject`);
                              fetchExpenses();
                            }}
                          >
                            Reject
                          </button>
                        </>
                      )}
                  </td>

                  {/* PAYMENT */}
                  <td className="payment-cell">
                    {["Admin", "Accountant"].includes(role) &&
                      e.approvalStatus === "Pending" && (
                        <select
                          value={paymentSelection[e._id] || "Paid"}
                          onChange={(ev) =>
                            setPaymentSelection({
                              ...paymentSelection,
                              [e._id]: ev.target.value,
                            })
                          }
                        >
                          <option>Paid</option>
                          <option>Not Paid</option>
                          <option>Will Pay Later</option>
                        </select>
                      )}

                    {e.approvalStatus === "Approved" && (
                      <span className="badge badge-paid">
                        {e.paymentStatus}
                      </span>
                    )}
                  </td>

                  {/* ACTIONS */}
                  <td className="edit-cell">
                    {["Admin", "Accountant"].includes(role) && (
                      <>
                        {editingId === e._id ? (
                          <>
                            <button
                              className="action-btn action-success"
                              onClick={async () => {
                                await API.put(`/expenses/${e._id}`, editData);
                                setEditingId(null);
                                fetchExpenses();
                              }}
                            >
                              Save
                            </button>

                            <button
                              className="action-btn"
                              onClick={() => setEditingId(null)}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            className="action-btn"
                            onClick={() => {
                              setEditingId(e._id);
                              setEditData({
                                expenseBy: e.expenseBy || "",
                                expenseType: e.expenseType || "",
                                expenseTo: e.expenseTo || "",
                                particulars: e.particulars || "",
                                paymentMode: e.paymentMode || "",
                                amount: e.amount || 0,
                              });
                            }}
                          >
                            Edit
                          </button>
                        )}

                        <button
                          className="action-btn action-danger"
                          onClick={async () => {
                            if (window.confirm("Delete this expense?")) {
                              await API.delete(`/expenses/${e._id}`);
                              fetchExpenses();
                            }
                          }}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p style={{ marginTop: 12, fontSize: 12, color: "#6b7280" }}>
        {role === "User"
          ? "You can export only your expenses"
          : "You can export all user expenses"}
      </p>
    </div>
  );
};

export default ViewExpenses;
