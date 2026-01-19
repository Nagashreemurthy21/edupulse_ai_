import Navbar from "../components/Navbar";
import MoodTracker from "../components/MoodTracker";
import RiskMeter from "../components/RiskMeter";
import Chatbot from "../components/Chatbot";

export default function StudentDashboard() {
  return (
    <div className="min-h-screen">
      <Navbar title="Student Wellbeing Dashboard" />

      <div className="px-10 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <MoodTracker />
        <RiskMeter />
        <Chatbot />
      </div>
    </div>
  );
}
