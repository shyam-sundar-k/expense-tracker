import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [username, setUsername] = useState(""); // NEW
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("User");
  const [branch, setBranch] = useState("Main Branch");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch {
      setError("Failed to load users");
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }
    fetchUsers();
  }, [navigate]);

  /* ==========================
     CREATE USER
  ========================== */
  const createUser = async (e) => {
    e.preventDefault();

    try {
      await API.post("/users", {
        name,
        username, // ✅ send username
        email,
        password,
        role,
        branch,
      });

      setName("");
      setUsername("");
      setEmail("");
      setPassword("");
      setRole("User");
      setBranch("Main Branch");

      fetchUsers();
    } catch {
      alert("Failed to create user");
    }
  };

  return (
    <div className="page">
      <h2 className="page-title">User Management</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* ==========================
          CREATE USER FORM
      ========================== */}
      <div className="form-card">
        <h3>Create User</h3>

        <form onSubmit={createUser} className="form-grid">
          <input
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            placeholder="Username (unique)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="User">User</option>
            <option value="Accountant">Accountant</option>
            <option value="Admin">Admin</option>
          </select>

          <input
            placeholder="Branch"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
          />

          <button type="submit" className="primary-btn">
            Create User
          </button>
        </form>
      </div>

      {/* ==========================
          USERS TABLE
      ========================== */}
      <div className="table-wrapper" style={{ marginTop: "24px" }}>
        <table className="expense-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Branch</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.username}</td>
                <td>{u.email}</td>

                <td>
                  <select
                    value={u.role}
                    onChange={(e) =>
                      API.put(`/users/${u._id}`, {
                        role: e.target.value,
                      }).then(fetchUsers)
                    }
                  >
                    <option value="User">User</option>
                    <option value="Accountant">Accountant</option>
                    <option value="Admin">Admin</option>
                  </select>
                </td>

                <td>
                  <select
                    value={u.status || "Active"}
                    onChange={(e) =>
                      API.put(`/users/${u._id}`, {
                        status: e.target.value,
                      }).then(fetchUsers)
                    }
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </td>

                <td>
                  <input
                    value={u.branch || ""}
                    onChange={(e) =>
                      API.put(`/users/${u._id}`, {
                        branch: e.target.value,
                      }).then(fetchUsers)
                    }
                  />
                </td>

                <td>
                  <button
                    className="action-btn action-danger"
                    onClick={() => {
                      if (window.confirm("Delete this user?")) {
                        API.delete(`/users/${u._id}`).then(fetchUsers);
                      }
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
