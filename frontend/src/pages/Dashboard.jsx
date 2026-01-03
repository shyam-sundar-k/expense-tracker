import { useEffect, useState } from "react";
import API from "../services/api";
import DashboardCard from "../components/DashboardCard";

const Dashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/dashboard/summary")
      .then((res) => setData(res.data))
      .catch(() => alert("Dashboard load failed"));
  }, []);

  if (!data) {
    return (
      <div className="page dashboard">
        <p>Loading dashboard...</p>
      </div>
    );
  }

  const {
    paymentSummary = {},
    byProduct = {},
    byItem = {},
    byPaymentMode = {},
    byPerson = {},
  } = data;

  return (
    <div className="page dashboard">
      {/* HEADER */}
      <div className="dashboard-header">
        <div>
          <h2 className="dashboard-title">Expense Dashboard</h2>
          <p className="dashboard-subtitle">This month summary</p>
        </div>
      </div>

      {/* PAYMENT SUMMARY */}
      <div className="card">
        <h3 className="section-title">Payment Summary</h3>
        <div className="card-grid">
          <DashboardCard title="Total Expense" value={paymentSummary.total || 0} />
          <DashboardCard title="Paid" value={paymentSummary.paid || 0} />
          <DashboardCard title="Not Paid" value={paymentSummary.notPaid || 0} />
          <DashboardCard title="Will Pay Later" value={paymentSummary.willPayLater || 0} />
          <DashboardCard title="Waiting Approval" value={paymentSummary.waitingApproval || 0} />
        </div>
      </div>

      {/* EXPENSE BY PRODUCT */}
      <div className="card">
        <h3 className="section-title">Total Expense by Product</h3>
        <div className="card-grid">
          {[
            "Namma Ooru Taxi",
            "VM Fleets",
            "VM Routes",
            "VM Trackers",
            "Others",
          ].map((key) => (
            <DashboardCard
              key={key}
              title={key}
              value={byProduct[key] || 0}
            />
          ))}
        </div>
      </div>

      {/* EXPENSE BY ITEM */}
      <div className="card">
        <h3 className="section-title">Total Expense by Item</h3>
        <div className="card-grid">
          {Object.entries(byItem).map(([key, value]) => (
            <DashboardCard key={key} title={key} value={value || 0} />
          ))}
        </div>
      </div>

      {/* PAYMENT MODE */}
      <div className="card">
        <h3 className="section-title">Expense by Payment Mode</h3>
        <div className="card-grid">
          {Object.entries(byPaymentMode).map(([key, value]) => (
            <DashboardCard key={key} title={key} value={value || 0} />
          ))}
        </div>
      </div>

      {/* EXPENSE BY PERSON (USERNAME) */}
      <div className="card">
        <h3 className="section-title">Expense by Person</h3>
        <div className="card-grid">
          {Object.keys(byPerson).length === 0 ? (
            <p>No data available</p>
          ) : (
            Object.entries(byPerson).map(([username, value]) => (
              <DashboardCard
                key={username}
                title={username}
                value={value || 0}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
