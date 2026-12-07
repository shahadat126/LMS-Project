
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../services/api";

function CourseDetails() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await api.get(`core/course/${id}/`);
        setCourse(response.data);
      } catch (err) {
        console.error("Course details error:", err);
        setError(
          err.response?.data?.detail ||
          "Unable to load course details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        Loading course details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  if (!course) return null;

  return (
    <div className="container py-5">
      <div className="card shadow-sm">
        {course.banner && (
          <img
            src={course.banner}
            className="card-img-top"
            alt={course.title}
            style={{ maxHeight: "350px", objectFit: "cover" }}
          />
        )}

        <div className="card-body p-4">
          <h2>{course.title}</h2>

          <p className="text-muted">
            {course.description}
          </p>

          <hr />

          <p><strong>Price:</strong> ৳{course.price}</p>
          <p><strong>Duration:</strong> {course.duration} hours</p>
          <p><strong>Category:</strong> {course.category}</p>
          <p><strong>Instructor ID:</strong> {course.instructor}</p>
          <p>
            <strong>Status:</strong>{" "}
            {course.is_active ? "Active" : "Inactive"}
          </p>

          <Link
            to="/admin/courses"
            className="btn btn-secondary mt-3"
          >
            Back to Courses
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;
