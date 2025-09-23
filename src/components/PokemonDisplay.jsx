import React from "react";
import "./PokemonDisplay.css";

function PokemonDisplay({ pokemon, onReset }) {
  if (!pokemon) {
    return <p>Não foi possivel chocar o Pokemon...</p>;
  }
  return (
    <div className="pokemon-display">
      <h2>
        Parabéns! Você chocou um{" "}
        {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}!
      </h2>
      <img
        className="pokedex-entry"
        src={pokemon.sprite}
        alt={pokemon.name}
        style={{ width: "200px" }}
      />
      <br />
      <button className="timer-button" onClick={onReset}>
        Focar novamente
      </button>
    </div>
  );
}

export default PokemonDisplay;
