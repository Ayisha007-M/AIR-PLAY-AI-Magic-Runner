
import React, { useState } from "react";
import "./App.css";

import HowToPlay from "./HowToPlay";
import About from "./About";
import CharacterSelect from "./CharacterSelect";
import PlayerName from "./PlayerName";
import Game from "./Game/Game";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [playerName, setPlayerName] = useState("");

  // How to Play Page
  if (currentPage === "how") {
    return (
      <HowToPlay
        onBack={() => setCurrentPage("home")}
        onContinue={() => setCurrentPage("character")}
      />
    );
  }

  // About Page
  if (currentPage === "about") {
    return (
      <About onBack={() => setCurrentPage("home")} />
    );
  }

  // Character Selection Page
  if (currentPage === "character") {
    return (
      <CharacterSelect
        onBack={() => setCurrentPage("how")}
        onContinue={(character) => {
          setSelectedCharacter(character);
          setCurrentPage("player");
        }}
      />
    );
  }

  // Player Name Page
  if (currentPage === "player") {
    return (
      <PlayerName
        character={selectedCharacter}
        onBack={() => setCurrentPage("character")}
        onStart={(name) => {
          setPlayerName(name);
          setCurrentPage("game");
        }}
      />
    );
  }

  // 3D Game Page
  if (currentPage === "game") {
    return (
      <Game
  character={selectedCharacter}
  playerName={playerName}
  onBack={() => setCurrentPage("home")}
/>
    );
  }

  // Home Page
  return (
    <div className="home-page">

      <nav className="navbar">
        <h1>Every Step is a Magical Step...</h1>

        <div className="nav-links">
          <a href="#home" onClick={(e) => {
            e.preventDefault();
            setCurrentPage("home");
          }}>
            🏠 Home
          </a>

          <a href="#how-to-play" onClick={(e) => {
            e.preventDefault();
            setCurrentPage("how");
          }}>
            How to Play
          </a>

          <a href="#about" onClick={(e) => {
            e.preventDefault();
            setCurrentPage("about");
          }}>
            About ♥
          </a>
        </div>
      </nav>

      <section className="hero-section">

        <div className="hero-content">
          <div className="game-title">
            <h1>
              AIR PLAY AI
              <span>Magic Runner</span>
            </h1>

            <p>Run • Jump • Collect • Be Magic!</p>
          </div>

          <div className="hero-buttons">
            <button
              className="play-button"
              onClick={() => setCurrentPage("how")}
            >
              <span>▶</span> Play Now
            </button>

            <button
              className="how-button"
              onClick={() => setCurrentPage("how")}
            >
              ✦ How to Play
            </button>
          </div>
        </div>

        <div className="hero-character"></div>

      </section>

      <footer className="footer">
        <div className="footer-left">
          Designed by Ayisha💚
        </div>

        <div className="footer-right">
          <span>Your Adventure Begins Here</span>
          <span>💗</span>
        </div>
      </footer>

    </div>
  );
}

export default App;
