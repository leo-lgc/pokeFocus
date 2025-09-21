import React from "react";

function PokemonDisplay({ pokemon, onReset }) {
  if (!pokemon) {
    return <p>Não foi possivel chocar o Pokemon...</p>;
  }
  return (
    <div>
      <h2>
        Parabéns! Você chocou um{" "}
        {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}!
      </h2>
      <img src={pokemon.sprite} alt={pokemon.name} style={{ width: "125px" }} />
      <br />
      <button onClick={onReset}>Focar novamente</button>
    </div>
  );
}

export default PokemonDisplay;
