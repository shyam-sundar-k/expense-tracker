const DashboardSection = ({ title, children }) => {
  return (
    <div style={{ marginBottom: "30px" }}>
      <h3 style={{ marginBottom: "12px" }}>{title}</h3>
      <div style={styles.grid}>{children}</div>
    </div>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "16px",
  },
};

export default DashboardSection;
