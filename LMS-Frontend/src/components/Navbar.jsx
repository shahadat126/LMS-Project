
import { useState } from "react";
import { NavLink,useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const role = user?.role;

  const menuItems = {
    admin: [
      { label: "Dashboard", path: "/admin/dashboard" },
      { label: "Users", path: "/admin/users" },
      { label: "Categories", path: "/admin/categories" },
      { label: "Courses", path: "/admin/courses" },
      { label: "Create Course", path: "/admin/courses/create" },
      { label: "Payments", path: "/admin/payments" },
      { label: "Profile", path: "/admin/profile" },
    ],

    teacher: [
      { label: "Dashboard", path: "/teacher/dashboard" },
      { label: "My Courses", path: "/teacher/courses" },
      { label: "Create Course", path: "/teacher/courses/create" },
      { label: "Profile", path: "/teacher/profile" },
    ],

    student: [
      { label: "Dashboard", path: "/student/dashboard" },
      { label: "Course Catalog", path: "/student/courses" },
      { label: "My Courses", path: "/student/my-courses" },
      { label: "Payment History", path: "/student/payment-history" },
      { label: "Certificates", path: "/student/certificates" },
      { label: "Profile", path: "/student/profile" },
    ],

    guest: [
      { label: "Course Catalog", path: "/student/courses" },
    ],
  };

  const links = menuItems[role] || menuItems.guest;

  const dashboardPath =
    role === "admin"
      ? "/admin/dashboard"
      : role === "teacher"
        ? "/teacher/dashboard"
        : role === "student"
          ? "/student/dashboard"
          : "/student/courses";

  const handleLogout = async () => {
  setMenuOpen(false);

  // First navigate to public Course Catalog
  navigate("/student/courses", { replace: true });

  // Then clear authentication
  await logout();
};

  return (
    <nav className="navbar navbar-expand-lg lms-navbar sticky-top">
      <div className="container-fluid px-lg-4">

        {/* Brand */}
        <NavLink
          className="navbar-brand lms-brand"
          to={dashboardPath}
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-icon">
            <i className="bi bi-mortarboard-fill"></i>
          </span>
          LMS
          <span className="brand-dot">.</span>
        </NavLink>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler lms-toggler"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-controls="mainNavbar"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation */}
        <div
          className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}
          id="mainNavbar"
        >
          <ul className="navbar-nav mx-lg-auto my-3 my-lg-0">

            {links.map((item) => (
              <li className="nav-item mx-lg-1" key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path.endsWith("/courses")}
                  className={({ isActive }) =>
                    `nav-link lms-nav-link ${isActive ? "active" : ""}`
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}

          </ul>

          {/* Guest User */}
          {!user ? (
            <div className="lms-user-section">

              <NavLink
                to="/login"
                className="btn btn-outline-primary me-2"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="btn btn-primary"
                onClick={() => setMenuOpen(false)}
              >
                Register
              </NavLink>

            </div>
          ) : (

            /* Authenticated User */
            <div className="lms-user-section">

              <div className="lms-user-info">

                {user?.profile_image ? (
                  <img
                    src={user.profile_image}
                    alt="Profile"
                    className="lms-navbar-avatar"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <i className="bi bi-person-circle"></i>
                )}

                <span>{user?.username}</span>

                <span className="lms-role">{role}</span>

              </div>

              <button
                className="lms-logout-btn"
                onClick={handleLogout}
              >
                <i className="bi bi-box-arrow-right me-1"></i>
                Logout
              </button>

            </div>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
