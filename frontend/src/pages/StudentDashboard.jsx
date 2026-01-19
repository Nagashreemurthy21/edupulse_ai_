import { useState } from "react";
import "../App.css";

export default function StudentDashboard() {
  const [submitted, setSubmitted] = useState(false);

  const [mood, setMood] = useState("");
  const [stress, setStress] = useState(5);
  const [anxiety, setAnxiety] = useState(5);
  const [sleep, setSleep] = useState(6);
  const [attendance, setAttendance] = useState(80);
  const [marks, setMarks] = useState(70);
  const [pressure, setPressure] = useState(5);

  if (submitted) {
    return (
      <div className="dashboard-page">
        <div className="result-card">
          <h2>Wellbeing Analysis Result</h2>
          <p><b>Risk Level:</b> Medium</p>
          <p>
            Indicators suggest moderate stress and academic pressure.
            Early support is recommended.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <h1 className="dashboard-title">Student Wellbeing Check</h1>

        <div className="form-group">
          <label>Mood today</label>
          <input
            placeholder="e.g. tired, anxious, okay, happy"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Stress Level: {stress}/10</label>
          <input
            type="range"
            min="1"
            max="10"
            value={stress}
            onChange={(e) => setStress(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Anxiety Level: {anxiety}/10</label>
          <input
            type="range"
            min="1"
            max="10"
            value={anxiety}
            onChange={(e) => setAnxiety(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Sleep Hours (avg)</label>
          <input
            type="number"
            value={sleep}
            onChange={(e) => setSleep(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Attendance %</label>
          <input
            type="number"
            value={attendance}
            onChange={(e) => setAttendance(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Recent Academic Score %</label>
          <input
            type="number"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Academic Pressure: {pressure}/10</label>
          <input
            type="range"
            min="1"
            max="10"
            value={pressure}
            onChange={(e) => setPressure(e.target.value)}
          />
        </div>

        <button className="analyze-btn" onClick={() => setSubmitted(true)}>
          Analyze Wellbeing
        </button>
      </div>
    </div>
  );
}
