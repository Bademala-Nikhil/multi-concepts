import { motion } from "framer-motion";
import { ShieldCheck, Star, Lock } from "lucide-react";

export default function Features() {
  const cards = [
    {
      icon: <ShieldCheck size={28} className="text-indigo-500" />,
      title: "Safe Banking",
      desc: "Activate your free Bankrates account to unlock your most premium.",
      bg: "bg-indigo-100",
    },
    {
      icon: <Star size={28} className="text-yellow-500" />,
      title: "Easy to Use",
      desc: "Activate your free Bankrates account to unlock your most premium.",
      bg: "bg-yellow-100",
      highlight: true,
    },
    {
      icon: <Lock size={28} className="text-orange-400" />,
      title: "Secured Money",
      desc: "Activate your free Bankrates account to unlock your most premium.",
      bg: "bg-orange-100",
    },
  ];

  return (
    <section className="w-full py-20 bg-[#f8f9fb]">

      {/* CONTAINER */}
      <div className="max-w-[1170px] mx-auto px-6">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Some of our Premium Features
          </h2>

          <p className="mt-4 text-gray-500 max-w-[566px] mx-auto">
            Activate your free Bankrate account to unlock our most premium tools and content.
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className={`relative bg-white rounded-3xl p-8 shadow-md transition ${
                card.highlight
                  ? "shadow-xl scale-105"
                  : "hover:shadow-xl"
              }`}
            >

              {/* RED GLOW BACKGROUND FOR CENTER CARD */}
              {card.highlight && (
                <div className="absolute -inset-4 bg-red-500/20 blur-3xl rounded-3xl -z-10"></div>
              )}

              {/* ICON */}
              <div className={`w-14 h-14 flex items-center justify-center rounded-xl ${card.bg}`}>
                {card.icon}
              </div>

              {/* TITLE */}
              <h3 className="mt-6 text-xl font-semibold text-gray-800">
                {card.title}
              </h3>

              {/* DESC */}
              <p className="mt-3 text-gray-500 text-sm leading-relaxed">
                {card.desc}
              </p>

              {/* LINK */}
              <div className="mt-6 flex items-center gap-2 text-indigo-500 cursor-pointer hover:gap-3 transition-all">
                Learn More →
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}