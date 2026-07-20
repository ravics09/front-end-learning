import { useState, useEffect } from "react";

/** An auto-filling progress bar that stops (and cleans up) at 100%. */
export default function AutoProgressBar({ stepMs = 300 }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(id);
          return 100;
        }
        return p + 10;
      });
    }, stepMs);
    return () => clearInterval(id); // cleanup on unmount
  }, [stepMs]);

  return (
    <div
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{ background: "#eee", height: 8, borderRadius: 4 }}
    >
      <div style={{ width: `${progress}%`, height: 8, background: "seagreen", transition: "width .2s" }} />
    </div>
  );
}
