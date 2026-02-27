import { motion } from "framer-motion";
import { Apple, Play } from "lucide-react";

export default function AppCTASection() {
  return (
    <section className="w-full py-24 bg-[#f8f9fb]">
      <div className="max-w-[1170px] mx-auto px-6">

        {/* MAIN CONTAINER */}
        <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-[#6C63FF] to-[#7C8CFF] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between">

          {/* ================= LEFT CONTENT ================= */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="max-w-[510px] text-white"
          >
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Are you ready to use this Application?
            </h2>

            <p className="mt-6 text-white/80">
              Activate your free Bankrate account to unlock our most premium tools and content.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4 mt-8">

              {/* APP STORE */}
              <button className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-full hover:scale-105 transition">
                <Apple />
                <div className="text-left text-xs leading-tight">
                  <p>Download on the</p>
                  <p className="font-semibold">App Store</p>
                </div>
              </button>

              {/* PLAY STORE */}
              <button className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-full hover:scale-105 transition">
                <Play />
                <div className="text-left text-xs leading-tight">
                  <p>Android app on</p>
                  <p className="font-semibold">Google play</p>
                </div>
              </button>

            </div>
          </motion.div>

          {/* ================= RIGHT MOBILE MOCKUP ================= */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative mt-12 md:mt-0 flex justify-center"
          >

            {/* PHONE */}
            <div className="relative w-[300px] h-[620px] bg-[#F5F6FA] rounded-[45px] shadow-[0_20px_60px_rgba(0,0,0,0.2)] overflow-hidden">

              {/* STATUS BAR */}
              <div className="flex justify-between px-6 pt-3 text-xs text-gray-700">
                <span>9:41</span>
                <div className="flex gap-1">
                  📶 📡 🔋
                </div>
              </div>

              {/* HEADER */}
              <div className="flex items-center justify-between px-5 mt-3">
                <h1 className="font-bold text-lg">
                  <span className="text-[#6C63FF]">E</span>
                  <span className="text-orange-400">- WALLET</span>
                </h1>

                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow">
                    🔍
                  </div>
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow">
                    🔔
                  </div>
                </div>
              </div>

              {/* BALANCE CARD */}
              <div className="mx-5 mt-5 bg-gradient-to-r from-[#6C63FF] to-[#7C8CFF] text-white rounded-3xl p-5 shadow-lg">

                <div className="flex justify-between items-center">
                  <p className="text-sm opacity-80">Account Balance</p>
                  <div className="w-8 h-8 border border-white/30 rounded-lg flex items-center justify-center">
                    📊
                  </div>
                </div>

                <h2 className="text-2xl font-bold mt-2">$34,010.00</h2>
                <p className="text-xs mt-1 opacity-80">+2.5%</p>

                {/* ACTION BUTTONS */}
                <div className="flex gap-3 mt-5">
                  <button className="flex-1 bg-white text-gray-800 py-2 rounded-xl shadow flex items-center justify-center gap-2">
                    ⬇️ Deposit
                  </button>
                  <button className="flex-1 bg-white text-gray-800 py-2 rounded-xl shadow flex items-center justify-center gap-2">
                    ⬆️ Withdraw
                  </button>
                </div>

              </div>

              {/* FAVORITES */}
              <div className="px-5 mt-5 flex justify-between items-center">
                <p className="font-semibold text-gray-800">Favorites</p>
                <p className="text-blue-500 text-sm">See All</p>
              </div>

              {/* CARDS */}
              <div className="px-5 mt-3 flex gap-4 overflow-hidden">

                {/* USD */}
                <div className="w-[140px] bg-white rounded-2xl p-3 shadow">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-orange-300 rounded-full flex items-center justify-center text-white">
                      $
                    </div>
                    <div>
                      <p className="font-semibold">USD</p>
                      <p className="text-xs text-gray-400">Bitcoin</p>
                    </div>
                  </div>

                  <div className="mt-3 h-16 bg-orange-100 rounded-lg"></div>

                  <div className="flex justify-between mt-3 text-sm">
                    <span className="font-semibold">$20,788</span>
                    <span className="text-orange-400">+0.25%</span>
                  </div>
                </div>

                {/* ETH */}
                <div className="w-[140px] bg-white rounded-2xl p-3 shadow">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                      ◆
                    </div>
                    <div>
                      <p className="font-semibold">ETH</p>
                      <p className="text-xs text-gray-400">Ethereum</p>
                    </div>
                  </div>

                  <div className="mt-3 h-16 bg-orange-100 rounded-lg"></div>

                  <div className="flex justify-between mt-3 text-sm">
                    <span className="font-semibold">$21,543</span>
                    <span className="text-orange-400">+1.56%</span>
                  </div>
                </div>

              </div>

              {/* BOTTOM FADE */}
              <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-[#F5F6FA] to-transparent"></div>

            </div>

          </motion.div>

          {/* STAR SHAPES */}
          <div className="hidden md:block absolute top-10 right-40 w-6 h-6 bg-orange-300 rotate-45"></div>
          <div className="hidden md:block absolute top-20 right-20 w-10 h-10 bg-orange-300 rotate-45 opacity-70"></div>

        </div>
      </div>
    </section>
  );
}