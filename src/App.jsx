import { useState } from "react";
import { fetchRandomPokemon } from "./services/pokemonService";
import Timer from "./components/Timer";
import "./App.css";
import PokemonDisplay from "./components/PokemonDisplay";

function App() {
  const [sessionStatus, setSessionStatus] = useState("idle"); // idle, focusing or success]
  const [hatchedPokemon, setHatchedPokemon] = useState(null);

  const handleSessionStart = () => {
    setSessionStatus("focusing");
  };

  const handleSessionComplete = async () => {
    const pokemon = await fetchRandomPokemon();
    setHatchedPokemon(pokemon);
    setSessionStatus("success");
    console.log("Pokémon obtido:", pokemon.name);
  };

  const handleSessionStop = () => {
    setSessionStatus("idle");
  };

  console.log("Status da sessão:", sessionStatus);

  return (
    <div className="App">
      <h1>PokeFocus</h1>
      {sessionStatus === "success" ? (
        <PokemonDisplay pokemon={hatchedPokemon} onReset={handleSessionStop} />
      ) : (
        <Timer
          onStart={handleSessionStart}
          onComplete={handleSessionComplete}
          onStop={handleSessionStop}
        />
      )}
    </div>
  );
}

export default App;
