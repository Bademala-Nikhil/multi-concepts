import { motion } from "framer-motion";
import { Play } from "lucide-react";
import hero from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="w-full min-h-screen flex items-center pt-28">
      
      {/* CONTAINER WIDTH */}
<div className="max-w-[1600px] mx-auto w-full grid md:grid-cols-2 gap-16 lg:gap-24 xl:gap-32 px-6 md:px-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >
          {/* TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold leading-tight text-gray-800"
          >
            Make Your Online <br />
            Bank More <br />
            <span className="text-[#F4A261] relative">
              Faster
              {/* underline */}
              <span className="absolute left-0 bottom-1 w-full h-2 bg-orange-200 -z-10 rounded"></span>
            </span>{" "}
            & Smooth
          </motion.h1>

          {/* LIST */}
          <ul className="mt-6 space-y-3 text-gray-600 text-sm md:text-base">
            {[
              "Automate your corporate finance management",
              "Save time on expense reports",
              "Truly optimize your accounting process",
            ].map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.2 }}
              >
                ✔ {item}
              </motion.li>
            ))}
          </ul>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center md:items-start gap-5 mt-10 justify-center md:justify-start"
          >
            <button className="bg-[#6C63FF] hover:scale-105 transition text-white px-8 py-3 rounded-full shadow-lg w-full sm:w-auto">
              Get Started
            </button>

            <div className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-black transition">
              <div className="w-9 h-9 flex items-center justify-center rounded-full border hover:scale-110 transition">
                <Play size={16} />
              </div>
              Watch Demo
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative w-full max-w-[600px] flex justify-center">

            {/* BACKGROUND BLOCK */}
            <div
              className="
                hidden md:block
                absolute
                w-[561px] h-[474px]
                bg-[#6C63FF]
                top-[180px] right-0
                rounded-tl-[48px] rounded-tr-[44px]
                z-0
              "
            ></div>

            {/* IMAGE */}
            <motion.img
              src={hero}
              alt="hero"
              className="
                relative z-10
                w-[260px]
                sm:w-[320px]
                md:w-[420px]
                xl:w-[494px]
              "
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            />

            {/* FLOATING ICON TOP */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="
                absolute z-20
                top-0 right-10
                bg-white shadow-lg rounded-xl p-3
              "
            >
              💰
            </motion.div>

            {/* FLOATING ICON BOTTOM */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="
                absolute z-20
                bottom-0 left-0
                bg-white shadow-lg rounded-xl p-3
              "
            >
              💳
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}