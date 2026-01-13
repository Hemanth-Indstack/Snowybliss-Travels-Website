import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef } from "react";
import { container, itemUp } from "../animations/fadeStagger";

export default function AboutHero() {
  const rating = useMotionValue(0);
  const rounded = useTransform(rating, (v) => Number(v.toFixed(1)));
  const hasAnimated = useRef(false);

  return (
    <section
      id="home"   // ✅ HOME TARGET FIXED
      className="min-h-screen flex items-center relative"
      style={{
        backgroundImage:
          "url(https://images.pexels.com/photos/140234/pexels-photo-140234.jpeg?auto=compress&cs=tinysrgb&w=1600)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12"
      >
        {/* LEFT CONTENT */}
        <motion.div variants={itemUp} className="text-white">
          <h5 className="uppercase tracking-widest text-sm mb-4">
            About Us
          </h5>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Ski, Relax, Repeat
          </h1>

          <p className="max-w-lg mb-8 text-white/90">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr,
            sed diam nonumy eirmod tempor invidunt ut labore et dolore
            magna aliquyam erat.
          </p>

          <a
            href="#contact"
            className="inline-block bg-primary text-black px-8 py-3 font-medium"
          >
            Our Contact
          </a>
        </motion.div>

        {/* RIGHT CARD */}
        <motion.div variants={itemUp} className="flex md:justify-end">
          <motion.div
            className="bg-white rounded-2xl px-10 py-12 text-center max-w-xs"
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            onViewportEnter={() => {
              if (!hasAnimated.current) {
                animate(rating, 5, {
                  duration: 1.6,
                  ease: "easeOut",
                });
                hasAnimated.current = true;
              }
            }}
          >
            {/* ⭐ GOLD STARS */}
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  viewBox="0 0 24 24"
                  className="w-6 h-6"
                  fill="#FFD700"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>

            {/* RATING */}
            <motion.h3 className="text-4xl font-bold mb-2">
              {rounded}
            </motion.h3>

            <p className="text-sm text-gray-600">
              User review
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
