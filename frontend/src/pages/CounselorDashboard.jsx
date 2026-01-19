import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";

export default function CounselorDashboard() {
  return (
    <>
      <Navbar title="Counselor Dashboard" />
      <div className="p-6 grid md:grid-cols-3 gap-6">
        <StatCard title="Total Students" value="120" />
        <StatCard title="High Risk" value="7" color="red" />
        <StatCard title="Medium Risk" value="15" color="yellow" />
      </div>
    </>
  );
}
