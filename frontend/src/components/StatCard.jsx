export default function StatCard({ title, value, color }) {
  const colors = {
    red: "text-red-600",
    yellow: "text-yellow-600",
    green: "text-green-600",
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-500">{title}</p>
      <h2 className={`text-3xl font-bold ${colors[color]}`}>
        {value}
      </h2>
    </div>
  );
}
