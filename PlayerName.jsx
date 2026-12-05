
import React, { useState } from "react";
import "./PlayerName.css";

function PlayerName({ onBack, onStart }) {
  const [playerName, setPlayerName] = useState("");

  const handleStart = () => {
    if (!playerName.trim()) {
      alert("Please enter your name!");
      return;
    }

    onStart(playerName.trim());
  };

  return (
    <div className="player-page">
      <div className="corner-decoration top-left"></div>
      <div className="corner-decoration top-right"></div>
      <div className="corner-decoration bottom-left"></div>
      <div className="corner-decoration bottom-right"></div>

      <header className="how-header">
        <div className="how-logo">
          <span>Air Play AI</span>
          <strong>Magic Runner</strong>
        </div>
      </header>

      <main className="player-main">
        <button className="player-back" onClick={onBack}>
          ← Back
        </button>

        <div className="player-card">
          <h1>Ready for the Adventure?</h1>

          <p className="player-subtitle">
            Enter your name and get ready to run!
          </p>

          <div className="player-character">
            <img
              src="https://tse3.mm.bing.net/th/id/OIP.3lF8OtDzwWj7pCMpJOe5lgHaF2?r=0&w=760&h=600&rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Shinchan"
            />
          </div>

          <h2>Shinchan</h2>

          <div className="player-input-section">
            <label>Enter Your Name</label>

            <input
              type="text"
              placeholder="Your name..."
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              maxLength={20}
            />
          </div>

          <button
            className="start-game-btn"
            onClick={handleStart}
          >
            ▶ START GAME
          </button>
        </div>
      </main>
    </div>
  );
}

export default PlayerName;
