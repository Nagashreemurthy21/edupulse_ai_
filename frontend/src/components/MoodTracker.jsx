import { useState } from "react";
import { api } from "../api";

export default function MoodTracker() {
  const [mood, setMood] = useState(60);
  const [risk, setRisk] = useState("");

  const submit = async () => {
    const res = await api.post("/student/mood", {
      text: `Mood level ${mood}`,
      attendance: 72,
      marks: 38,
    });
    setRisk(res.data.risk);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border-l-8 border-indigo-600">
      <h2 className="text-2xl font-extrabold text-gray-800 mb-6">
        🧠 Mood & Stress Level
      </h2>

      <input
        type="range"
        min="0"
        max="100"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        className="w-full accent-indigo-600"
      />

      <div className="flex justify-between text-sm font-semibold text-gray-500 mt-2">
        <span>Low</span>
        <span>High</span>
      </div>

      <p className="mt-6 text-lg text-gray-700">
        Current Mood Score:
        <span className="ml-2 font-extrabold text-indigo-700 text-2xl">
          {mood}
        </span>
      </p>

      <button
        onClick={submit}
        className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold text-lg transition"
      >
        Analyze Risk
      </button>

      {risk && (
        <div className="mt-5 text-center text-xl font-extrabold text-indigo-700">
          Risk Level: {risk}
        </div>
      )}
    </div>
  );
}
