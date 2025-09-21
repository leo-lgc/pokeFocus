import { useState } from "react";

function Timer() {
  const [isActive, setIsActive] = useState(false);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);

  const handleStart = () => {
    console.log("Iniciando o timer...");
    setSeconds(minutes * 60);
    setIsActive(true);
  };

  const handleStop = () => {
    console.log("Parando o timer...");
    setIsActive(false);
  };

  return (
    <div>
      <h2>00:00</h2>
      <input
        type="number"
        placeholder="Minutos"
        value={minutes}
        onChange={(evento) => setMinutes(parseInt(evento.target.value))}
      />

      {isActive ? (
        <button onClick={handleStop}>Parar</button>
      ) : (
        <button onClick={handleStart}>Iniciar</button>
      )}
    </div>
  );
}

export default Timer;
