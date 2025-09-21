import { useState, useEffect } from "react";

function Timer({ onStart, onComplete, onStop }) {
  const [isActive, setIsActive] = useState(false);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);

  console.log("Segundos restantes:", seconds);

  useEffect(() => {
    if (isActive && seconds > 0) {
      const interval = setInterval(() => {
        setSeconds((s) => s - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else if (seconds === 0 && isActive) {
      onComplete();
      setIsActive(false);
    }
  }, [isActive, seconds, onComplete]);

  const handleStart = () => {
    console.log("Iniciando o timer...");
    setSeconds(1);
    setIsActive(true);
    onStart();
  };

  const handleStop = () => {
    console.log("Parando o timer...");
    setIsActive(false);
    onStop();
  };

  const formatTime = (time) => {
    const min = Math.floor(time / 60);
    const sec = time % 60;
    return `${min.toString().padStart(2, "0")}:${sec
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div>
      <h2>{formatTime(seconds)}</h2>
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
