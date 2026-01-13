import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { container, itemUp } from "../animations/fadeStagger";

function StatCard({ value, suffix, label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });

  const count = useMotionValue(0);
  const display = useTransform(count, (v) =>
    suffix ? `${Math.round(v)}${suffix}` : Math.round(v)
  );

  useEffect(() => {
    if (isInView) {
      animate(count, value, {
        duration: 2,
        ease: "easeOut",
      });
    }
  }, [isInView, value, count]);

  return (
    <motion.div
      ref={ref}
      variants={itemUp}
      className="bg-[#2f3a44] rounded-3xl px-10 py-12 text-center text-white"
      whileInView={{ scale: [0.95, 1] }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <motion.h3
        className="text-4xl font-bold mb-3"
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {display}
      </motion.h3>

      <p className="text-sm text-white/80 max-w-xs mx-auto">
        {label}
      </p>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-28 bg-white">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10"
      >
        <StatCard
          value={2000}
          suffix="+"
          label="Sample text. Click to select the Text Element."
        />
        <StatCard
          value={66}
          label="Sample text. Click to select the Text Element."
        />
        <StatCard
          value={10}
          label="Sample text. Click to select the Text Element."
        />
      </motion.div>
    </section>
  );
}
