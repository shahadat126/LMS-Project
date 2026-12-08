
import { useEffect, useState } from "react";
import api from "../services/api";

function Profile() {
  const [profile, setProfile] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    mobile_no: "",
    role: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch logged-in user's profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("users/profile/");
        setProfile(response.data);
      } catch (err) {
        console.error("Profile loading error:", err);

        setError(
          err.response?.data?.detail ||
          "Unable to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await api.patch("users/profile/", {
        first_name: profile.first_name,
        last_name: profile.last_name,
        email: profile.email,
        mobile_no: profile.mobile_no,
      });

      setProfile(response.data.profile);

      setSuccess(
        response.data.message || "Profile updated successfully."
      );

    } catch (err) {
      console.error("Profile update error:", err);

      const errorData = err.response?.data;

      if (errorData && typeof errorData === "object") {
        const messages = Object.entries(errorData)
          .map(([field, message]) => {
            const detail = Array.isArray(message)
              ? message.join(", ")
              : message;

            return `${field}: ${detail}`;
          })
          .join(" | ");

        setError(messages || "Unable to update profile.");
      } else {
        setError("Unable to update profile.");
      }

    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
        <p className="mt-3">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="container py-5">

      {/* Page Header */}
      <div className="mb-4">
        <h2 className="fw-bold">My Profile</h2>
        <p className="text-muted">
          View and manage your personal information.
        </p>
      </div>

      <div className="row justify-content-center">

        {/* Profile Information Card */}
        <div className="col-lg-4 mb-4">

          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center p-4">

              <div
                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                style={{
                  width: "100px",
                  height: "100px",
                  fontSize: "38px",
                }}
              >
                {profile.username?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <h4 className="fw-bold mb-1">
                {profile.first_name || profile.last_name
                  ? `${profile.first_name} ${profile.last_name}`.trim()
                  : profile.username}
              </h4>

              <p className="text-muted mb-3">
                @{profile.username}
              </p>

              <span className="badge bg-primary px-3 py-2 text-uppercase">
                {profile.role}
              </span>

              <hr />

              <div className="text-start">
                <p className="mb-2">
                  <strong>Username:</strong> {profile.username}
                </p>

                <p className="mb-2">
                  <strong>Email:</strong> {profile.email || "Not provided"}
                </p>

                <p className="mb-0">
                  <strong>Mobile:</strong> {profile.mobile_no || "Not provided"}
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Edit Profile Form */}
        <div className="col-lg-8">

          <div className="card shadow-sm border-0">

            <div className="card-header bg-white p-3">
              <h5 className="fw-bold mb-0">
                Edit Profile Information
              </h5>
            </div>

            <div className="card-body p-4">

              {error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )}

              {success && (
                <div className="alert alert-success">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      First Name
                    </label>

                    <input
                      type="text"
                      name="first_name"
                      className="form-control"
                      value={profile.first_name}
                      onChange={handleChange}
                      placeholder="Enter first name"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Last Name
                    </label>

                    <input
                      type="text"
                      name="last_name"
                      className="form-control"
                      value={profile.last_name}
                      onChange={handleChange}
                      placeholder="Enter last name"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Username
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      value={profile.username}
                      disabled
                    />

                    <small className="text-muted">
                      Username cannot be changed.
                    </small>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={profile.email}
                      onChange={handleChange}
                      placeholder="Enter email address"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Mobile Number
                    </label>

                    <input
                      type="text"
                      name="mobile_no"
                      className="form-control"
                      value={profile.mobile_no}
                      onChange={handleChange}
                      placeholder="Enter mobile number"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      User Role
                    </label>

                    <input
                      type="text"
                      className="form-control text-uppercase"
                      value={profile.role}
                      disabled
                    />

                    <small className="text-muted">
                      Role cannot be changed here.
                    </small>
                  </div>

                </div>

                <hr />

                <div className="d-flex justify-content-end">

                  <button
                    type="submit"
                    className="btn btn-primary px-4"
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Updating...
                      </>
                    ) : (
                      "Save Changes"
                    )}
                  </button>

                </div>

              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Profile;
