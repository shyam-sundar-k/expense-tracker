import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  let role = null;

  if (token) {
    try {
      role = JSON.parse(atob(token.split(".")[1])).role;
    } catch {}
  }

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (!token) return null;

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="navbar-brand">Expense Tracker</span>

        <Link to="/dashboard" className="nav-link">
          Dashboard
        </Link>

        <Link to="/add-expense" className="nav-link">
          Add Expense
        </Link>

        <Link to="/view-expenses" className="nav-link">
          View Expenses
        </Link>

        {role === "Admin" && (
          <Link to="/users" className="nav-link">
            Users
          </Link>
        )}
      </div>

      <div className="navbar-right">
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
