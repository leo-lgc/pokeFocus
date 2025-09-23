import { useState } from "react";
import { useEffect } from "react";
import { fetchRandomPokemon } from "./services/pokemonService";
import Pokedex from "./components/Pokedex";
import Timer from "./components/Timer";
import "./App.css";
import PokemonDisplay from "./components/PokemonDisplay";

function App() {
  const [sessionStatus, setSessionStatus] = useState("idle"); // idle, focusing or success]
  const [hatchedPokemon, setHatchedPokemon] = useState(null);
  const [pokedex, setPokedex] = useState(() => {
    const savedPokedex = localStorage.getItem("pokedex-collection");
    return savedPokedex ? JSON.parse(savedPokedex) : [];
  });

  useEffect(() => {
    if (pokedex.length > 0) {
      localStorage.setItem("pokedex-collection", JSON.stringify(pokedex));
      console.log("Pokedex atualizada:", pokedex);
    }
  }, [pokedex]);

  const handleSessionStart = () => {
    setSessionStatus("focusing");
  };

  const handleSessionComplete = async () => {
    const pokemon = await fetchRandomPokemon();
    if (pokemon) {
      setHatchedPokemon(pokemon);
      setPokedex((prevPokedex) => {
        const isAlreadyCaught = prevPokedex.some(
          (p) => p.name === pokemon.name
        );
        if (!isAlreadyCaught) {
          return [...prevPokedex, pokemon];
        }
        return prevPokedex; // Se já foi pego, retorna a lista sem alterações
      });
      setSessionStatus("success");
      console.log("Pokémon obtido:", pokemon.name);
    }
  };

  const handleSessionStop = () => {
    setSessionStatus("idle");
  };

  console.log("Status da sessão:", sessionStatus);

  return (
    <div className="App">
      <div className="main-content">
        <h1>PokeFocus</h1>
        {sessionStatus === "success" ? (
          <PokemonDisplay
            pokemon={hatchedPokemon}
            onReset={handleSessionStop}
          />
        ) : (
          <Timer
            onStart={handleSessionStart}
            onComplete={handleSessionComplete}
            onStop={handleSessionStop}
          />
        )}
      </div>
      <Pokedex collection={pokedex} />
    </div>
  );
}

export default App;
