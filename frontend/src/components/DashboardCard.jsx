const DashboardCard = ({ title, value }) => {
  return (
    <div className="dashboard-card">
      <div className="dashboard-card-title">{title}</div>
      <div className="dashboard-card-value">
        ₹ {Number(value || 0).toFixed(2)}
      </div>
    </div>
  );
};

export default DashboardCard;
