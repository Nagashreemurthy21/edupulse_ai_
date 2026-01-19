import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

import Hero from "./components/Hero";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";

function App() {
  const { authType } = useContext(AuthContext);

  if (authType === null) return <Hero />;

  if (authType === "login") return <Login />;

  if (authType === "student") return <StudentDashboard />;

  return <Hero />;
}

export default App;
