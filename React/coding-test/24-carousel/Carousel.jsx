import { useState, useEffect } from "react";

export default function Carousel({ images = [], autoPlay = true, interval = 3000 }) {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  useEffect(() => {
    if (!autoPlay || images.length <= 1) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id); // reset timer on index/config change + unmount
  }, [autoPlay, interval, images.length, index]);

  if (images.length === 0) return <p>No images.</p>;

  return (
    <div style={{ position: "relative", width: 400 }}>
      <img src={images[index]} alt={`Slide ${index + 1}`} width={400} height={250} />

      <button onClick={prev} aria-label="Previous">‹</button>
      <button onClick={next} aria-label="Next">›</button>

      <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
        {images.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            style={{ width: 8, height: 8, borderRadius: "50%", border: "none", background: i === index ? "#333" : "#ccc" }}
          />
        ))}
      </div>
    </div>
  );
}
