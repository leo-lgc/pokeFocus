import { useState, useEffect } from "react";
import "./Timer.css";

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
    setSeconds(minutes * 60);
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
      <h2 className="timer-display">{formatTime(seconds)}</h2>
      <div className="timer-controls">
        <input
          className="timer-input"
          type="number"
          placeholder="Minutos"
          value={minutes}
          onChange={(evento) => setMinutes(parseInt(evento.target.value))}
        />
        <img
          src="https://cdn.jsdelivr.net/gh/msikma/pokesprite@master/icons/key-item/mystery-egg.png"
          alt="Egg"
          className={isActive ? "egg-active egg-image" : "egg-image"}
          style={{ marginBottom: "1.5rem", width: "120px" }}
        />

        {isActive ? (
          <button className="timer-button" onClick={handleStop}>
            Parar
          </button>
        ) : (
          <button className="timer-button" onClick={handleStart}>
            Iniciar
          </button>
        )}
      </div>
    </div>
  );
}

export default Timer;
