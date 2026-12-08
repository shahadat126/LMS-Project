import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function TeacherDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="container py-5">
      <h1>Teacher Dashboard</h1>

      <div className="card p-4 mt-4">
        <h4>Welcome, {user.username}!</h4>
        <p>Your role: {user.role}</p>

        <p>You can manage your courses and lessons.</p>
        <Link to="/teacher/courses/create" className="btn btn-primary">
          <i className="bi bi-plus-circle me-2"></i>
          Create New Course
        </Link>
        <Link to="/teacher/profile" className="btn btn-outline-primary">
          My Profile
        </Link>
        <Link to="/teacher/courses" className="btn btn-success me-2">
          <i className="bi bi-book me-2"></i>
          Manage Courses
        </Link>

        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default TeacherDashboard;
