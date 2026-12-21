import { useNavigate, Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname;

  // Form states
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // UI states
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const loggedInUser = await login(username, password);

      let dashboardPath = "";

      if (loggedInUser.role === "admin") {
        dashboardPath = "/admin/dashboard";
      } else if (loggedInUser.role === "teacher") {
        dashboardPath = "/teacher/dashboard";
      } else if (loggedInUser.role === "student") {
        dashboardPath = "/student/dashboard";
      } else {
        setError("Invalid user role.");
        return;
      }

      // Return to previous page if available
      navigate(from || dashboardPath, { replace: true });
    } catch (error) {
      console.error("LOGIN ERROR:", error.response?.data || error.message);

      setError(
        error.response?.data?.detail ||
          "Login failed. Please check your username and password.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Header */}
        <div className="text-center mb-4">
          <i className="bi bi-mortarboard-fill login-icon"></i>

          <h2 className="fw-bold mt-2">Welcome Back!</h2>

          <p className="text-muted">
            Sign in to continue your learning journey
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Username */}
          <div className="mb-3">
            <label className="form-label">Username</label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-2">
            <label className="form-label">Password</label>

            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                <i
                  className={showPassword ? "bi bi-eye-slash" : "bi bi-eye"}
                ></i>
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-end mb-3">
            <Link to="/forgot-password" className="text-decoration-none">
              Forgot Password?
            </Link>
          </div>

          {/* Error Message */}
          {error && <div className="alert alert-danger mt-3">{error}</div>}

          {/* Login Button */}
          <div className="d-grid mt-3">
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>
        </form>

        {/* Register Link */}
        <div className="text-center mt-4">
          <p className="text-muted">
            Don't have an account?{" "}
            <Link to="/register" className="text-decoration-none">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
