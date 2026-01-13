import { motion } from "framer-motion";
import { container, itemUp } from "../animations/fadeStagger";

const features = [
  {
    title: "Gym",
    text: "Modern gym with professional equipment.",
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MXxzZWFyY2h8Mnx8Zml0bmVzcyUyMGd5bXx8MHx8fHwxNjE5MDg4NDky&ixlib=rb-1.2.1&q=80&w=1080",
  },
  {
    title: "Restaurant",
    text: "Delicious meals prepared by expert chefs.",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "In-room Buffet",
    text: "Fresh breakfast served directly to your room.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Prepared for You",
    text: "Personalized service for every guest.",
    image:
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Porter Service",
    text: "Comfortable luggage handling assistance.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Warm Towels",
    text: "Relax with warm spa towels after skiing.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
  },
];

export default function AdvantagesSection() {
  return (
    <section
      id="pricing"   // ✅ REQUIRED FOR NAVBAR
      className="py-28 bg-white"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="max-w-7xl mx-auto px-6"
      >
        {/* Heading */}
        <motion.div variants={itemUp} className="text-center mb-16">
          <h5 className="uppercase tracking-widest text-sm mb-4">
            About us
          </h5>
          <h2 className="text-3xl md:text-4xl font-bold">
            Advantages of our resort
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-14">
          {features.map((item, index) => (
            <motion.div
              key={index}
              variants={itemUp}
              className="text-center group"
            >
              <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <h6 className="font-semibold mb-3">
                {item.title}
              </h6>

              <p className="text-sm text-gray-600 max-w-xs mx-auto">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
