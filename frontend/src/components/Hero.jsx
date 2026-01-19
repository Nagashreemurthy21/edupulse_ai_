import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "../App.css";

export default function Hero() {
  const { setAuthType } = useContext(AuthContext);

  return (
    <div className="hero-page">
      <div className="hero-card">
        <h1 className="hero-title">EduPulse AI</h1>

        <p className="hero-subtitle">
          AI-powered early warning system for student mental health
          <br />
          and academic success
        </p>

        <div className="hero-actions">
          <button
            className="hero-btn primary"
            onClick={() => setAuthType("login")}
          >
            Login
          </button>

          <button
            className="hero-btn secondary"
            onClick={() => setAuthType("register")}
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
