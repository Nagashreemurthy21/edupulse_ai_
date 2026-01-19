export default function RiskMeter() {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border-l-8 border-red-500">
      <h2 className="text-2xl font-extrabold text-gray-800 mb-6">
        📊 Academic Risk Indicator
      </h2>

      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-green-100 border border-green-300">
          <p className="text-lg font-bold text-green-700">Low Risk</p>
          <p className="text-sm text-green-600">
            Student is stable and performing well
          </p>
        </div>

        <div className="p-4 rounded-xl bg-yellow-100 border border-yellow-300">
          <p className="text-lg font-bold text-yellow-700">Medium Risk</p>
          <p className="text-sm text-yellow-600">
            Needs monitoring and guidance
          </p>
        </div>

        <div className="p-4 rounded-xl bg-red-100 border border-red-300">
          <p className="text-lg font-bold text-red-700">High Risk</p>
          <p className="text-sm text-red-600">
            Immediate counselor intervention required
          </p>
        </div>
      </div>
    </div>
  );
}
