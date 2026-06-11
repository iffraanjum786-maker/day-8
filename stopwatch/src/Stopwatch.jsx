import { useState, useRef } from "react";

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  const startTimer = () => {
    if (intervalRef.current !== null) return;

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setSeconds(0);
  };

  const formatTime = () => {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");

    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <div className="stopwatch-container">
      <h1>Stopwatch</h1>

      <div className="time">{formatTime()}</div>

      <div className="button-group">
        <button className="start" onClick={startTimer}>
          Start
        </button>

        <button className="stop" onClick={stopTimer}>
          Stop
        </button>

        <button className="reset" onClick={resetTimer}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default Stopwatch;