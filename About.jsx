import React from "react";
import "./About.css";


function About({ onBack }) {
  return (
    <div className="about-page">

      {/* Decorative Corners */}
      <div className="about-corner top-left"></div>
      <div className="about-corner top-right"></div>
      <div className="about-corner bottom-left"></div>
      <div className="about-corner bottom-right"></div>

      {/* Header */}
      <header className="about-header">
        <div className="about-logo">
          <span>Air Play AI</span>
          <strong>Magic Runner</strong>
        </div>
      </header>

      {/* Main Content */}
      <main className="about-main">

        <div className="about-title">
          <h1>About Our Game</h1>
          <p>Discover the Magic Behind Your Gaming Adventure!</p>
        </div>
     

        {/* Introduction */}
        <section className="about-intro">

          <div className="about-game-icon">
            🏃‍♂️
          </div>

          <div className="about-intro-text">
            <h2>Welcome to Air Play AI Magic Runner!</h2>

            <p>
              Air Play AI Magic Runner is an exciting endless running game
              where players control their character using hand gestures
              through a webcam. Run, jump, slide and collect coins while
              avoiding obstacles on your adventurous journey.
            </p>
          </div>

        </section>

        {/* Information Cards */}
        <section className="about-cards">

          <div className="about-card">
            <div className="about-card-icon">🎯</div>
            <h2>Our Objective</h2>
            <p>
              Make gaming more interactive by allowing players to control
              the runner using simple hand movements.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-icon">✨</div>
            <h2>Special Features</h2>
            <p>
              Hand gesture controls, exciting obstacles, coin collection,
              character selection and score tracking.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-icon">🎮</div>
            <h2>Our Experience</h2>
            <p>
              Enjoy an entertaining running adventure with fun challenges,
              quick movements and interactive gameplay.
            </p>
          </div>

        </section>

       
        {/* Back Button */}
        <div className="about-actions">
          <button onClick={onBack}>
            ← Back to Home
          </button>
        </div>

      </main>

    </div>
  );
}

export default About;