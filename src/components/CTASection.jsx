import { motion } from "framer-motion";
import { container, itemUp } from "../animations/fadeStagger";

export default function CTASection() {
  return (
    <section
      className="relative py-32"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1600&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay (Nicepage style) */}
      <div className="absolute inset-0 bg-black/55" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="relative max-w-4xl mx-auto px-6 text-center text-white"
      >
        <motion.h2
          variants={itemUp}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          Discover Snowy Bliss
        </motion.h2>

        <motion.p
          variants={itemUp}
          className="text-white/90 max-w-2xl mx-auto mb-10"
        >
          Experience unforgettable winter adventures, breathtaking
          mountain views, and premium resort comfort designed just
          for you.
        </motion.p>

        <motion.a
          variants={itemUp}
          href="#contact"
          className="inline-block bg-primary text-black px-10 py-4 font-medium"
        >
          Make a Reservation
        </motion.a>
      </motion.div>
    </section>
  );
}
