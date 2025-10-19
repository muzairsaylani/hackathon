import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
// import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import Features from "./pages/Features";
import Contact from "./pages/Contact";
// import Profile from "./pages/Profile.jsx";
import NotFound from "./pages/NotFound.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import UploadReport from "./pages/UploadReport.jsx";
import AddVitals from "./pages/AddVitals.jsx";
import ViewReport from "./pages/ViewReport.jsx";
import Timeline from "./pages/Timeline.jsx";
function App() {
  return (
    <Router>
      {/* <Navbar /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
<Route
        path="/upload-report"
        element={
          <ProtectedRoute>
            <UploadReport />
          </ProtectedRoute>
        }
      /><Route
        path="/add-vitals"
        element={
          <ProtectedRoute>
            <AddVitals />
          </ProtectedRoute>
        }
      /><Route
        path="/view-report"
        element={
          <ProtectedRoute>
            <ViewReport />
          </ProtectedRoute>
        }
      /><Route
        path="/timeline"
        element={
          <ProtectedRoute>
            <Timeline />
          </ProtectedRoute>
        }
      />
      {/* 404 route */}
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
