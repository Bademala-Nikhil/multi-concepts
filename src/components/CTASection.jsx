import { motion } from "framer-motion";
import { CreditCard, Tag, Wallet, BarChart } from "lucide-react";

export default function CTASection() {
  return (
    <section className="w-full py-24 bg-[#f8f9fb] relative overflow-hidden">

      {/* BACKGROUND CIRCLE */}
      <div className="absolute inset-0 flex justify-center items-center">
        <div className="w-[700px] h-[700px] bg-gray-200 rounded-full opacity-40 blur-3xl"></div>
      </div>

      {/* CONTENT */}
      <div className="relative max-w-[1600px] mx-auto px-6 flex flex-col items-center text-center">

        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-gray-800"
        >
          We’ll Handle the{" "}
          <span className="text-orange-400 relative">
            Money
            {/* CIRCLE STROKE */}
            <span className="absolute -inset-2 border-2 border-orange-300 rounded-full"></span>
          </span>
        </motion.h2>

        {/* SUBTITLE */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 max-w-[509px] text-gray-500"
        >
          Activate your free Bankrate account to unlock our most premium tools and content.
        </motion.p>

        {/* BUTTON */}
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-[#6C63FF] text-white px-8 py-3 rounded-full hover:scale-105 transition"
        >
          Get Started
        </motion.button>

        {/* FLOATING ICONS */}

        {/* LEFT TOP */}
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [12, 18, 12] }}
          transition={{ repeat: Infinity, duration: 5 }}
          className="hidden md:flex absolute top-10 left-20 w-20 h-20 bg-white rounded-xl shadow-lg items-center justify-center"
        >
          <CreditCard className="text-indigo-500" />
        </motion.div>

        {/* RIGHT TOP */}
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [-5, -10, -5] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="hidden md:flex absolute top-10 right-20 w-20 h-20 bg-white rounded-xl shadow-lg items-center justify-center"
        >
          <Tag className="text-orange-400" />
        </motion.div>

        {/* LEFT BOTTOM */}
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [-15, -20, -15] }}
          transition={{ repeat: Infinity, duration: 5 }}
          className="hidden md:flex absolute bottom-10 left-20 w-20 h-20 bg-white rounded-xl shadow-lg items-center justify-center"
        >
          <Wallet className="text-indigo-400" />
        </motion.div>

        {/* RIGHT BOTTOM */}
        <motion.div
          animate={{ y: [0, 10, 0], rotate: [14, 18, 14] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="hidden md:flex absolute bottom-10 right-20 w-20 h-20 bg-white rounded-xl shadow-lg items-center justify-center"
        >
          <BarChart className="text-pink-400" />
        </motion.div>

      </div>
    </section>
  );
}