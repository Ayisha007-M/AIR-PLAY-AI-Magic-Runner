import React from "react";
import "./HowToPlay.css";

function HowToPlay({ onBack, onContinue }) {
  const gestures = [
    {
      icon: "✋🏻",
      title: "Move Left",
      description: "Move your hand\nto the left",
      color: "green"
    },
    {
      icon: "🤚🏻",
      title: "Move Right",
      description: "Move your hand\nto the right",
      color: "blue"
    },
    {
      icon: "🙌🏻",
      title: "Jump",
      description: "Raise your hand\nup",
      color: "green"
    },
    {
      icon: "✊🏻",
      title: "Slide",
      description: "Make a fist\ndown",
      color: "blue"
    }
  ];

  return (
    <div className="how-page">

      {/* Decorative Corners */}
      <div className="corner-decoration top-left"></div>
      <div className="corner-decoration top-right"></div>
      <div className="corner-decoration bottom-left"></div>
      <div className="corner-decoration bottom-right"></div>

      {/* Header */}
      <header className="how-header">

        <div className="how-logo">
          <span> Air Play AI </span>
          <strong>Magic Runner</strong>
        </div>

      </header>

      {/* Main Content */}
      <main className="how-main">

        <div className="how-title">
          <h1>How to Play</h1>
          <p>Use your hand gestures to control your character</p>
        </div>

        {/* Gesture Cards */}
        <div className="gesture-container">

          {gestures.map((gesture, index) => (
            <div className="gesture-card" key={index}>

              <div className={`gesture-icon ${gesture.color}`}>
                <span>{gesture.icon}</span>
              </div>

              <h2>{gesture.title}</h2>

              <p>{gesture.description}</p>

            </div>
          ))}

        </div>

        {/* Bottom Buttons */}
        <div className="how-actions">

          <button
            className="back-button"
            onClick={onBack}
          >
            ← Back
          </button>

          <button
            className="start-button"
            onClick={onContinue}
          >
            ✦ Start Game
          </button>

        </div>

      </main>

    </div>
  );
}

export default HowToPlay;