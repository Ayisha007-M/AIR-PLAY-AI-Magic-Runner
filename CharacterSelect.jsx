import React, { useState } from "react";
import "./CharacterSelect.css";

const characters = [
{
id: 1,
name: "Shinchan",
description: "Super Speed\nRun faster and escape obstacles!",
image: "https://www.pngplay.com/wp-content/uploads/12/Shin-Chan-PNG-Images-HD.png",
},
{
id: 2,
name: "Sofiya",
description: "The Clever Mouse\nMagic Power\nUse magic to collect extra coins!",
image: "https://www.inspireuplift.com/resizer/?image=https://cdn.inspireuplift.com/uploads/images/seller_products/30041/1706668479_Sofia21.png&width=800&height=800&quality=90&format=auto&fit=pad",
},
{
id: 3,
name: "Pikachu",
description: "Thunder Power\nGet a powerful speed boost!",
image: "https://i.pinimg.com/originals/27/ab/93/27ab93d58dad0e06f62f7694ba2f07c7.jpg",
},
{
id: 4,
name: "Spiderman",
description: "Spider Jump\nJump over difficult obstacles!",
image: "https://i.pinimg.com/474x/e6/4d/71/e64d7145faf55b3830c9744f4a2a5cba.jpg",
},
{
id: 5,
name: "Hulk",
description: "Super Strength\nBreak obstacles on your way!",
image: "https://pngfre.com/wp-content/uploads/hulk-39-1-1024x820.png",
},


];

function CharacterSelect({ onBack, onContinue }) {
const [selectedCharacter, setSelectedCharacter] = useState(null);

const handleContinue = () => {
if (!selectedCharacter) {
alert("Please select your favourite character!");
return;
}


onContinue(selectedCharacter);


};

return ( <div className="character-page">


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

  <main className="character-main">

    <button className="character-back" onClick={onBack}>
      ← Back
    </button>

    <section className="character-heading">
      <h1>Choose Your Character</h1>
      <p>
        Pick your favourite cartoon character and get ready for an
        exciting adventure!
      </p>
    </section>

    <section className="character-grid">

      {characters.map((character) => (
        <div
          key={character.id}
          className={`character-card ${
            selectedCharacter?.id === character.id ? "selected" : ""
          }`}
          onClick={() => setSelectedCharacter(character)}
        >

          <div className="character-image">
            <img
              src={character.image}
              alt={character.name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>

          <h2>{character.name}</h2>
          <p>{character.description}</p>

          <button
            className="select-character-btn"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCharacter(character);
            }}
          >
            {selectedCharacter?.id === character.id
              ? "✓ Selected"
              : "Select Character"}
          </button>

        </div>
      ))}

    </section>

    {selectedCharacter && (
      <div className="selected-message">
        ✨ {selectedCharacter.name} is your selected character!
      </div>
    )}

    <div className="character-bottom">
      <button
        className="continue-character-btn"
        onClick={handleContinue}
      >
        Continue →
      </button>
    </div>

  </main>
</div>


);
}

export default CharacterSelect;