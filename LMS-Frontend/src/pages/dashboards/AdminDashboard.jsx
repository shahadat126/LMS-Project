import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

function AdminDashboard() {
  const { user, logout } = useAuth();

  const [stats, setStats] = useState({
    users: 0,
    courses: 0,
    categories: 0,
    payments: 0,
    pendingPayments: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [
          usersResponse,
          coursesResponse,
          categoriesResponse,
          paymentsResponse,
        ] = await Promise.all([
          api.get("users/"),
          api.get("core/course/"),
          api.get("core/category/"),
          api.get("core/payment/"),
        ]);

        const users = usersResponse.data;
        const courses = coursesResponse.data.results ?? coursesResponse.data;
        const categories =
          categoriesResponse.data.results ?? categoriesResponse.data;
        const payments = paymentsResponse.data.results ?? paymentsResponse.data;

        setStats({
          users: users.length,
          courses: courses.length,
          categories: categories.length,
          payments: payments.length,
          pendingPayments: payments.filter(
            (payment) => payment.status === "pending",
          ).length,
        });
      } catch (err) {
        console.error("Dashboard data loading failed:", err);
        setError("Failed to load dashboard information.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Admin Dashboard</h2>
          <p className="text-muted mb-0">Welcome, {user?.username}!</p>
        </div>

        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary"></div>
          <p className="mt-2">Loading dashboard...</p>
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        <>
          <div className="row g-4 mb-5">
            <div className="col-md-4 col-lg">
              <div className="card shadow-sm p-3">
                <h6 className="text-muted">Total Users</h6>
                <h2>{stats.users}</h2>
              </div>
            </div>

            <div className="col-md-4 col-lg">
              <div className="card shadow-sm p-3">
                <h6 className="text-muted">Total Courses</h6>
                <h2>{stats.courses}</h2>
              </div>
            </div>

            <div className="col-md-4 col-lg">
              <div className="card shadow-sm p-3">
                <h6 className="text-muted">Categories</h6>
                <h2>{stats.categories}</h2>
              </div>
            </div>

            <div className="col-md-4 col-lg">
              <div className="card shadow-sm p-3">
                <h6 className="text-muted">Total Payments</h6>
                <h2>{stats.payments}</h2>
              </div>
            </div>

            <div className="col-md-4 col-lg">
              <div className="card shadow-sm p-3">
                <h6 className="text-muted">Pending Payments</h6>
                <h2 className="text-warning">{stats.pendingPayments}</h2>
              </div>
            </div>
          </div>
        </>
      )}

      <h4 className="mb-3">Management</h4>

      <div className="d-flex flex-wrap gap-3">
        <Link to="/admin/users" className="btn btn-info">
          <i className="bi bi-people me-2"></i>
          Manage Users
        </Link>
        <Link to="/admin/profile" className="btn btn-outline-primary">
          My Profile
        </Link>
        <Link to="/admin/categories" className="btn btn-primary">
          Manage Categories
        </Link>

        <Link to="/admin/courses/create" className="btn btn-primary">
          Create New Course
        </Link>

        <Link to="/admin/courses" className="btn btn-success">
          Manage Courses
        </Link>

        <Link to="/admin/payments" className="btn btn-outline-primary">
          Payment Management
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboard;
