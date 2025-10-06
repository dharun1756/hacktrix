import React from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext.jsx";
import Login from "./pages/login.jsx";
import StudentDashboard from "./pages/studentDashboard.jsx";
import StaffDashboard from "./pages/staffDashboard.jsx";
import SeperateDashboard from "./pages/seperateDashboard.jsx";

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

function AppContent() {
  const { user } = useAuth();

  if (!user) {
    return <Login />;
  }

  // Route based on user role
  switch (user.role) {
    case "student":
      return <StudentDashboard user={user} />;
    case "staff":
      return <StaffDashboard user={user} />;
    case "admin":
      return <SeperateDashboard user={user} />;
    default:
      return <StudentDashboard user={user} />;
  }
}

export default App;
