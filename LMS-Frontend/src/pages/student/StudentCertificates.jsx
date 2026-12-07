
import { useEffect, useState } from "react";
import api from "../../services/api";

function StudentCertificates() {
    const [certificates, setCertificates] = useState([]);
    const [selectedCertificate, setSelectedCertificate] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch student's certificates
    const fetchCertificates = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("core/certificate/");

            setCertificates(response.data);
        } catch (err) {
            console.error("Certificate fetch error:", err);

            setError(
                err.response?.data?.detail ||
                "Failed to load certificates."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCertificates();
    }, []);

    // Fetch certificate details
    const handleViewCertificate = async (enrollmentId) => {
        try {
            setError("");

            const response = await api.get(
                `core/certificate/${enrollmentId}/`
            );

            setSelectedCertificate(response.data);
        } catch (err) {
            console.error("Certificate detail error:", err);

            setError(
                err.response?.data?.detail ||
                "Failed to load certificate details."
            );
        }
    };

    if (loading) {
        return (
            <div className="container mt-5 text-center">
                <div className="spinner-border text-primary"></div>
                <p className="mt-2">Loading certificates...</p>
            </div>
        );
    }

    return (
        <div className="container py-4">

            <h2 className="mb-4">
                My Certificates
            </h2>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {certificates.length === 0 ? (
                <div className="alert alert-info">
                    You have no certificates yet.
                    Complete a course to receive your certificate.
                </div>
            ) : (
                <div className="row">

                    {certificates.map((certificate) => (
                        <div
                            className="col-md-6 col-lg-4 mb-4"
                            key={certificate.id}
                        >
                            <div className="card h-100 shadow-sm">

                                <div className="card-body">

                                    <h5 className="card-title">
                                        {certificate.course_title}
                                    </h5>

                                    <p className="text-muted mb-2">
                                        Student: {certificate.student_name}
                                    </p>

                                    <p className="mb-2">
                                        Instructor: {
                                            certificate.instructor_name
                                        }
                                    </p>

                                    <p className="mb-2">
                                        Progress: {certificate.progress}%
                                    </p>

                                    <span className="badge bg-success mb-3">
                                        Certificate Eligible
                                    </span>

                                    <button
                                        className="btn btn-primary w-100"
                                        onClick={() =>
                                            handleViewCertificate(
                                                certificate.id
                                            )
                                        }
                                    >
                                        View Certificate
                                    </button>

                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            )}

            {/* Certificate Details */}

            {selectedCertificate && (
                <div className="card shadow mt-4 border-primary">

                    <div className="card-body text-center p-4">

                        <h3 className="text-primary mb-3">
                            Certificate of Completion
                        </h3>

                        <p>This certificate is awarded to</p>

                        <h2>
                            {selectedCertificate.student_name}
                        </h2>

                        <p>For successfully completing</p>

                        <h4 className="text-success">
                            {selectedCertificate.course_title}
                        </h4>

                        <p className="mt-3">
                            Instructor: {
                                selectedCertificate.instructor_name
                            }
                        </p>

                        <p>
                            Total Mark: {
                                selectedCertificate.total_mark
                            }
                        </p>

                        <p className="text-muted">
                            Completed on: {
                                new Date(
                                    selectedCertificate.updated_at
                                ).toLocaleDateString()
                            }
                        </p>

                        <button
                            className="btn btn-secondary mt-3"
                            onClick={() => setSelectedCertificate(null)}
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}

export default StudentCertificates;
