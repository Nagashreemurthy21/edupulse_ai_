import { useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import CounselorDashboard from "./pages/CounselorDashboard";

function AppContent() {
  const { user } = useContext(AuthContext);

  if (!user) return <Login />;
  if (user.role === "student") return <StudentDashboard />;
  return <CounselorDashboard />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
