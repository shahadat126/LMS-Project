import { useAuth } from "../../context/AuthContext";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCourses, setTotalCourses] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categories, setCategories] = useState([]);

  const createCourseUrl =
    user?.role === "admin"
      ? "/admin/courses/create"
      : "/teacher/courses/create";
  const editCourseUrl = (id) =>
    user?.role === "admin"
      ? `/admin/courses/edit/${id}`
      : `/teacher/courses/edit/${id}`;

  const fetchCategories = async () => {
    try {
      const response = await api.get("core/category/");
      const data = response.data.results ?? response.data;

      setCategories(data);
    } catch (err) {
      console.error("Category fetching error:", err);
    }
  };

  // Fetch courses from Django API

  const fetchCourses = async (
    page = 1,
    search = searchTerm,
    category = selectedCategory,
  ) => {
    try {
      setLoading(true);
      setError("");

      const params = {
        page: page,
      };

      if (search.trim()) {
        params.search = search.trim();
      }

      if (category) {
        params.category = category;
      }

      const response = await api.get("core/course/", {
        params,
      });

      setCourses(response.data.results || []);
      setCurrentPage(page);

      const count = response.data.count || 0;

      setTotalCourses(count);
      setTotalPages(Math.ceil(count / 5));
    } catch (err) {
      console.error("Course fetching error:", err);

      setError(err.response?.data?.detail || "Unable to load courses.");
    } finally {
      setLoading(false);
    }
  };

  // Run when component loads
  useEffect(() => {
    fetchCourses();
    fetchCategories();
  }, []);

  const handleToggleStatus = async (course) => {
    const newStatus = !course.is_active;

    try {
      const response = await api.patch(`core/course/${course.id}/`, {
        is_active: newStatus,
      });

      setCourses((previousCourses) =>
        previousCourses.map((item) =>
          item.id === course.id ? { ...item, ...response.data } : item,
        ),
      );

      alert(
        newStatus
          ? "Course activated successfully!"
          : "Course deactivated successfully!",
      );
    } catch (err) {
      console.error(
        "Course status update error:",
        err.response?.data || err.message,
      );

      alert(err.response?.data?.detail || "Unable to update course status.");
    }
  };

  const handleDelete = async (courseId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await api.delete(`core/course/${courseId}/`);

      // Remove deleted course from the current list
      setCourses((previousCourses) =>
        previousCourses.filter((course) => course.id !== courseId),
      );

      alert("Course deleted successfully!");
    } catch (err) {
      console.error("Course deletion error:", err);

      alert(err.response?.data?.detail || "Unable to delete course.");
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2">Loading courses...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error}</div>

        <button className="btn btn-primary" onClick={fetchCourses}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Course Management</h2>
          <p className="text-muted mb-0">Manage your LMS courses</p>
        </div>

        <Link to={createCourseUrl} className="btn btn-primary">
          <i className="bi bi-plus-circle me-2"></i>
          Create Course
        </Link>
      </div>

      {/* Search and Category Filter */}

      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <label className="form-label">Search Course</label>

          <input
            type="text"
            className="form-control"
            placeholder="Enter course title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                fetchCourses(1, searchTerm, selectedCategory);
              }
            }}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Filter by Category</label>

          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => {
              const value = e.target.value;
              setSelectedCategory(value);
              fetchCourses(1, searchTerm, value);
            }}
          >
            <option value="">All Categories</option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.title}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-2 d-flex align-items-end">
          <button
            className="btn btn-primary w-100"
            onClick={() => fetchCourses(1, searchTerm, selectedCategory)}
          >
            Search
          </button>
          
        </div>
        <div className="col-md-2 d-flex align-items-end">
          <button
            className="btn btn-outline-secondary"
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("");
              fetchCourses(1, "", "");
            }}
          >
            Reset Filters
          </button>
        </div>

      </div>

      {/* Course Table */}
      <div className="card shadow-sm">
        <div className="card-body">
          {courses.length === 0 ? (
            <div className="text-center py-5">
              <h5>No courses found</h5>
              <p className="text-muted">Create your first course.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Banner</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Instructor</th>
                    <th>Price</th>
                    <th>Duration</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {courses.map((course) => (
                    <tr key={course.id}>
                      <td>
                        {course.banner ? (
                          <img
                            src={course.banner}
                            alt={course.title}
                            style={{
                              width: "70px",
                              height: "50px",
                              objectFit: "cover",
                            }}
                          />
                        ) : (
                          <span className="text-muted">No image</span>
                        )}
                      </td>

                      <td className="fw-semibold">{course.title}</td>

                      <td>
                        {typeof course.category === "object"
                          ? course.category.title
                          : course.category}
                      </td>
                      <td>
                        <div>{course.instructor_name || "N/A"}</div>
                        <small className="text-muted">
                          @{course.instructor_username || "unknown"}
                        </small>
                      </td>

                      <td>৳{course.price}</td>

                      <td>{course.duration}</td>

                      <td>
                        <span
                          className={`badge ${
                            course.is_active ? "bg-success" : "bg-secondary"
                          }`}
                        >
                          {course.is_active ? "Active" : "Inactive"}
                        </span>

                        <button
                          className={`btn btn-sm ms-2 ${
                            course.is_active ? "btn-warning" : "btn-success"
                          }`}
                          onClick={() => handleToggleStatus(course)}
                        >
                          {course.is_active ? "Deactivate" : "Activate"}
                        </button>
                      </td>

                      <td>
                        <Link
                          to={
                            user?.role === "admin"
                              ? `/admin/courses/${course.id}`
                              : `/teacher/courses/${course.id}`
                          }
                          className="btn btn-info btn-sm me-2"
                        >
                          View Details
                        </Link>
                        <Link
                          to={editCourseUrl(course.id)}
                          className="btn btn-sm btn-warning"
                        >
                          <i className="bi bi-pencil-square me-1"></i>
                          Edit
                        </Link>
                        <button
                          className="btn btn-danger btn-sm ms-2"
                          onClick={() => handleDelete(course.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {/* Pagination */}
          {totalCourses > 0 && (
            <div className="d-flex justify-content-between align-items-center mt-4">
              <p className="mb-0 text-muted">Total Courses: {totalCourses}</p>

              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-outline-primary btn-sm"
                  disabled={currentPage === 1}
                  onClick={() => fetchCourses(currentPage - 1)}
                >
                  Previous
                </button>

                <span className="fw-semibold">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  className="btn btn-outline-primary btn-sm"
                  disabled={currentPage === totalPages}
                  onClick={() => fetchCourses(currentPage + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseList;
