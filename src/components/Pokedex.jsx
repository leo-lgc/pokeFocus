import React from "react";
import "./Pokedex.css";

function Pokedex({ collection }) {
  return (
    <aside className="pokedex-container">
      <h3>Sua Pokédex({collection.length})</h3>
      <div className="pokedex-grid">
        {collection.map((pokemon) => (
          <div className="pokedex-entry" key={pokemon.name}>
            <img src={pokemon.sprite} alt={pokemon.name} />
            <span>{pokemon.name}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default Pokedex;
