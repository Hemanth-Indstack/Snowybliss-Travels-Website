import { useEffect, useState } from "react";

const images = [
  "https://img.freepik.com/premium-photo/skiing-elevation-airborne-thrills-mountain-majesty_1085618-128.jpg",
  "https://wallpapercrafter.com/desktop/1404-mountains-clouds-snow-sky-peaks-4k.jpg",
  "https://images.wallpapersden.com/image/download/ski-mountains-snow_Z2doZmiUmZqaraWkpJRnamtlrWZrZWU.jpg",
  "https://tse1.mm.bing.net/th/id/OIP.9ODAzTNSUpmt4o-hFyps4wHaFN?pid=ImgDet&w=60&h=60&c=7&dpr=1.3&rs=1&o=7&rm=3",
  "https://th.bing.com/th/id/OIP.cAwFn6ykqy_tY8q7eHr5-QHaEo?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
];

export default function GallerySection() {
  const [current, setCurrent] = useState(0);
  const [next, setNext] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(next);
      setNext((next + 1) % images.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [next]);

  const goNext = () => {
    const n = (current + 1) % images.length;
    setCurrent(n);
    setNext((n + 1) % images.length);
  };

  const goPrev = () => {
    const p = current === 0 ? images.length - 1 : current - 1;
    setCurrent(p);
    setNext((p + 1) % images.length);
  };

  return (
    <section
      id="events"   // ✅ REQUIRED FOR NAVBAR
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* FRAME */}
        <div className="relative h-[450px] rounded-3xl overflow-hidden">
          {/* CURRENT IMAGE */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${images[current]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* PRELOADED NEXT IMAGE */}
          <div
            className="absolute inset-0 opacity-0"
            style={{
              backgroundImage: `url(${images[next]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/25" />
        </div>

        {/* CONTROLS */}
        <button
          onClick={goPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black w-12 h-12 rounded-full flex items-center justify-center shadow"
        >
          ‹
        </button>

        <button
          onClick={goNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black w-12 h-12 rounded-full flex items-center justify-center shadow"
        >
          ›
        </button>
      </div>
    </section>
  );
}
