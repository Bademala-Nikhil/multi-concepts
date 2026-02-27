import { motion } from "framer-motion";

// IMPORT YOUR LOGOS
import airbnb from "../assets/alibaba.png";
import amazon from "../assets/amazon.png";
import netflix from "../assets/netflix.png";
import adobe from "../assets/clipart.png";
import upwork from "../assets/udemy.png";
import slack from "../assets/slack.png";

export default function PartnersSection() {
  return (
    <section className="w-full bg-[#f8f9fb] py-24 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-16 grid md:grid-cols-2 gap-16 items-center">

        {/* ================= LEFT SIDE ================= */}
        <div className="flex justify-center">
          <div className="relative w-[350px] h-[350px] md:w-[500px] md:h-[500px]">

            {/* LIGHT GLOW (OPTIONAL) */}
            <div className="absolute inset-0 bg-gray-200 opacity-20 blur-3xl rounded-full"></div>

            {/* DOTTED CIRCLE */}
            <div className="absolute inset-10 border border-dashed rounded-full opacity-30"></div>

            {/* CENTER (AIRBNB) */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full shadow-lg flex items-center justify-center">
                <img src={airbnb} alt="airbnb" className="w-10 md:w-12" />
              </div>
            </motion.div>

            {/* TOP */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-20 md:w-28 md:h-28 bg-white rounded-full shadow-lg flex items-center justify-center"
            >
              <img src={adobe} alt="adobe" className="w-10 md:w-14" />
            </motion.div>

            {/* LEFT */}
            <motion.div
              animate={{ x: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center"
            >
              <img src={amazon} alt="amazon" className="w-10" />
            </motion.div>

            {/* RIGHT */}
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center"
            >
              <img src={slack} alt="slack" className="w-10" />
            </motion.div>

            {/* BOTTOM LEFT */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute bottom-0 left-10 w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center"
            >
              <img src={netflix} alt="netflix" className="w-10" />
            </motion.div>

            {/* BOTTOM RIGHT */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute bottom-0 right-10 w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center"
            >
              <img src={upwork} alt="upwork" className="w-10" />
            </motion.div>

          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
            The most sophisticated banking ever
          </h2>

          <p className="mt-6 text-gray-500 max-w-[539px]">
            E-wallet makes it easy for you to make payments through your mobile phone easily without having to leave the house. We use the most advanced systems so security is guaranteed.
          </p>

          <button className="mt-8 bg-[#6C63FF] text-white px-8 py-3 rounded-full hover:scale-105 transition">
            Get Started
          </button>
        </motion.div>

      </div>
    </section>
  );
}