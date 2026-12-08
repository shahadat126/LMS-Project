
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import AdminDashboard from "./pages/dashboards/AdminDashboard";
import TeacherDashboard from "./pages/dashboards/TeacherDashboard";
import StudentDashboard from "./pages/dashboards/StudentDashboard";

import ProtectedRoute from "./routes/ProtectedRoute";
import Unauthorized from "./pages/Unauthorized";

import CreateCourse from "./pages/courses/CreateCourse";
import CourseList from "./pages/courses/CourseList";
import EditCourse from "./pages/courses/EditCourse";
import CategoryList from "./pages/categories/CategoryList";
import CreateCategory from "./pages/categories/CreateCategory";
import EditCategory from "./pages/categories/EditCategory";
import CourseDetails from "./pages/courses/CourseDetails";

import PaymentManagement from "./pages/admin/PaymentManagement";
import UserManagement from "./pages/admin/UserManagement";

import StudentLearning from "./pages/student/StudentLearning";
import CourseCatalog from "./pages/student/CourseCatalog";
import StudentCourseDetails from "./pages/student/StudentCourseDetails";
import PaymentForm from "./pages/student/PaymentForm";
import MyCourses from "./pages/student/MyCourses";
import PaymentHistory from "./pages/student/PaymentHistory";
import StudentCertificates from "./pages/student/StudentCertificates";

import Profile from "./pages/Profile";

import AppLayout from "./components/AppLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/reset-password/:uid/:token"
          element={<ResetPassword />}
        />

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route element={<AppLayout />}>

            <Route
              path="/admin/profile"
              element={<Profile />}
            />

            <Route
              path="/admin/dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="/admin/users"
              element={<UserManagement />}
            />

            <Route
              path="/admin/courses/create"
              element={<CreateCourse />}
            />

            <Route
              path="/admin/courses"
              element={<CourseList />}
            />

            <Route
              path="/admin/courses/edit/:id"
              element={<EditCourse />}
            />

            <Route
              path="/admin/categories"
              element={<CategoryList />}
            />

            <Route
              path="/admin/categories/create"
              element={<CreateCategory />}
            />

            <Route
              path="/admin/categories/edit/:id"
              element={<EditCategory />}
            />

            <Route
              path="/admin/courses/:id"
              element={<CourseDetails />}
            />

            <Route
              path="/admin/payments"
              element={<PaymentManagement />}
            />

          </Route>
        </Route>

        {/* Teacher Routes */}
        <Route element={<ProtectedRoute allowedRoles={["teacher"]} />}>
          <Route element={<AppLayout />}>

            <Route
              path="/teacher/profile"
              element={<Profile />}
            />

            <Route
              path="/teacher/dashboard"
              element={<TeacherDashboard />}
            />

            <Route
              path="/teacher/courses/create"
              element={<CreateCourse />}
            />

            <Route
              path="/teacher/courses"
              element={<CourseList />}
            />

            <Route
              path="/teacher/courses/edit/:id"
              element={<EditCourse />}
            />

            <Route
              path="/teacher/courses/:id"
              element={<CourseDetails />}
            />

          </Route>
        </Route>

        {/* Student Routes */}
        <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
          <Route element={<AppLayout />}>

            <Route
              path="/student/dashboard"
              element={<StudentDashboard />}
            />

            <Route
              path="/student/profile"
              element={<Profile />}
            />

            <Route
              path="/student/courses"
              element={<CourseCatalog />}
            />

            <Route
              path="/student/courses/:id"
              element={<StudentCourseDetails />}
            />

            <Route
              path="/student/payment/:enrollmentId"
              element={<PaymentForm />}
            />

            <Route
              path="/student/my-courses"
              element={<MyCourses />}
            />

            <Route
              path="/student/payment-history"
              element={<PaymentHistory />}
            />

            <Route
              path="/student/learn/:courseId"
              element={<StudentLearning />}
            />

            <Route
              path="/student/certificates"
              element={<StudentCertificates />}
            />

          </Route>
        </Route>

        {/* Unauthorized */}
        <Route
          path="/unauthorized"
          element={<Unauthorized />}
        />

        {/* Unknown Route */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
