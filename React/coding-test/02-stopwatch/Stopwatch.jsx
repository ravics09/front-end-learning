import { useState, useRef, useEffect } from "react";

export default function Stopwatch() {
  const [ms, setMs] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);
  const startRef = useRef(0);

  const start = () => {
    if (running) return;
    setRunning(true);
    startRef.current = Date.now() - ms; // resume from current elapsed
    intervalRef.current = setInterval(() => {
      setMs(Date.now() - startRef.current);
    }, 10);
  };

  const pause = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
  };

  const stop = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setMs(0);
  };

  // Safety net: clear the interval if the component unmounts while running.
  useEffect(() => () => clearInterval(intervalRef.current), []);

  const format = (t) => {
    const mm = String(Math.floor(t / 60000)).padStart(2, "0");
    const ss = String(Math.floor((t % 60000) / 1000)).padStart(2, "0");
    const cs = String(Math.floor((t % 1000) / 10)).padStart(2, "0");
    return `${mm}:${ss}:${cs}`;
  };

  return (
    <div>
      <h1>{format(ms)}</h1>
      <button onClick={start} disabled={running}>Start</button>
      <button onClick={pause} disabled={!running}>Pause</button>
      <button onClick={stop}>Stop</button>
    </div>
  );
}
