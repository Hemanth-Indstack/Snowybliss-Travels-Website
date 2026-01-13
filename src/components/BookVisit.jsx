import { motion } from "framer-motion";
import { container, itemUp } from "../animations/fadeStagger";

export default function BookVisit() {
  return (
    <section
      id="about"   // ✅ REQUIRED FOR NAVBAR
      className="py-24 bg-white"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
      >
        {/* IMAGE */}
        <motion.div variants={itemUp}>
          <div
            className="w-full h-[520px] rounded-3xl"
            style={{
              backgroundImage:
                "url(https://hips.hearstapps.com/hmg-prod/images/snow-holidays-1-1636041539.jpg?crop=1.00xw:0.800xh;0,0.0764xh&resize=980:*)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </motion.div>

        {/* TEXT CONTENT */}
        <motion.div variants={itemUp}>
          <h5 className="uppercase tracking-widest text-sm mb-4">
            The Resort
          </h5>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Book a Visit
          </h2>

          <p className="text-gray-600 leading-relaxed mb-8 max-w-xl">
            At vero eos et accusam et justo duo dolores et ea rebum.
            Stet clita kasd gubergren, no sea takimata sanctus est
            Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet,
            consetetur sadipscing elitr, sed diam nonumy eirmod tempor
            invidunt ut labore et dolore magna aliquyam erat.
          </p>

          <a
            href="#contact"
            className="inline-block bg-primary text-black px-8 py-3 font-medium"
          >
            Make a Reservation
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
