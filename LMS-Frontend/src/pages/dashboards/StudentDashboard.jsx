import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function StudentDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="container py-5">
      <h1>Student Dashboard</h1>

      <div className="card p-4 mt-4">
        <h4>Welcome, {user.username}!</h4>
        <p>Your role: {user.role}</p>

        <p>You can explore and learn courses.</p>
        <Link to="/student/profile" className="btn btn-outline-primary">
          My Profile
        </Link>
        <Link to="/student/courses" className="btn btn-success me-2">
          <i className="bi bi-book me-2"></i>
          Courses
        </Link>
        <Link to="/student/my-courses" className="btn btn-primary">
          My Courses
        </Link>
        <Link to="/student/payment-history" className="btn btn-outline-primary">
          Payment History
        </Link>
        <Link to="/student/certificates">My Certificates</Link>

        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default StudentDashboard;
