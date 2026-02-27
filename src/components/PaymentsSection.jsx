import { motion } from "framer-motion";
import { CheckCircle, Music, MessageCircle } from "lucide-react";
import card from "../assets/card.png";

export default function PaymentsSection() {
  return (
    <section className="w-full bg-[#f8f9fb] py-24">

      <div className="max-w-[1600px] mx-auto px-6 md:px-16 space-y-24">

        {/* ================= TOP SECTION ================= */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT CARDS */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative flex justify-center"
          >
            <div className="relative w-[500px] h-[350px]">

              {/* CARD 1 */}
              <div className="absolute top-0 left-0 w-[240px] h-[260px] bg-white rounded-2xl shadow-md p-4">
                <p className="font-semibold">Sent!</p>
                <p className="text-sm text-gray-400">06 Feb at 12:00am</p>

                <div className="mt-4 text-orange-400 font-semibold">
                  Spotify
                </div>

                <div className="mt-4 text-xs text-gray-400">
                  Transaction ID:
                </div>
                <div className="mt-1 text-sm">59589962565</div>

                <button className="mt-4 bg-gray-100 px-3 py-2 rounded-lg text-sm">
                  Transaction History
                </button>
              </div>

              {/* CARD 2 */}
              <div className="absolute top-0 right-0 w-[200px] h-[150px] bg-white rounded-2xl shadow-md p-4">
                <p className="text-gray-500 text-sm">Balance</p>
                <p className="font-bold">$3560.00</p>

                <button className="mt-3 text-orange-400 text-sm">
                  Details
                </button>
              </div>

              {/* CARD 3 */}
              <div className="absolute bottom-0 left-20 w-[260px] h-[90px] bg-white rounded-2xl shadow-md p-4 text-sm flex items-center gap-3">
                <img
                  src={card}
                  alt="user"
                  className="w-8 h-8 rounded-full"
                />
                <p>
                  You have received{" "}
                  <span className="font-semibold">$350.00</span>
                </p>
              </div>

            </div>
          </motion.div>

          {/* RIGHT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
              Virtual payment & credit cards with built-in rules
            </h2>

            <p className="mt-6 text-gray-500 max-w-[430px]">
              Activate your free Bankrate account to unlock our most premium tools and content.
            </p>

            <button className="mt-8 bg-[#6C63FF] text-white px-8 py-3 rounded-full">
              Get Started
            </button>
          </motion.div>
        </div>

        {/* ================= BOTTOM SECTION ================= */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
              Easily control your billing & invoice
            </h2>

            <p className="mt-6 text-gray-500 max-w-[430px]">
              Activate your free Bankrate account to unlock our most premium tools and content.
            </p>

            {/* LIST */}
            <div className="mt-6 grid grid-cols-2 gap-4 text-gray-700">
              {[
                "Create an invoice",
                "Get paid fast globally",
                "Payment request",
                "Simplified Transaction",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle className="text-green-500" size={18} />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT CARDS */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative flex justify-center"
          >
            <div className="relative w-[400px] h-[400px]">

              {/* MAIN CARD */}
              <div className="absolute bottom-0 left-0 w-[300px] h-[200px] bg-[#0F172A] text-white rounded-2xl p-6">
                <img src={card} alt="" />
              </div>

              {/* TRANSACTION CARD (UPDATED) */}
              <div className="absolute top-0 right-0 w-[280px] bg-white rounded-2xl shadow-md p-4">
                <p className="font-semibold text-gray-800">Transactions</p>

                <div className="mt-4 space-y-4 text-sm">

                  {/* SPOTIFY */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                        <Music size={16} />
                      </div>
                      <div>
                        <p className="font-medium">Spotify Premium</p>
                        <p className="text-xs text-gray-400">
                          April 06 • 16:23 PM
                        </p>
                      </div>
                    </div>
                    <p className="font-medium">-$28.69</p>
                  </div>

                  {/* NETFLIX */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
                        N
                      </div>
                      <div>
                        <p className="font-medium">Netflix Subscription</p>
                        <p className="text-xs text-gray-400">
                          April 12 • 14:16 PM
                        </p>
                      </div>
                    </div>
                    <p className="font-medium">-$15.00</p>
                  </div>

                  {/* SLACK */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-white">
                        <MessageCircle size={16} />
                      </div>
                      <div>
                        <p className="font-medium">Slack Annual Fee</p>
                        <p className="text-xs text-gray-400">
                          April 19 • 11:20 AM
                        </p>
                      </div>
                    </div>
                    <p className="font-medium">-$36.89</p>
                  </div>

                </div>
              </div>

              {/* VISA CARD */}
              <div className="absolute bottom-0 right-0 w-[240px] bg-white rounded-xl shadow-md p-3 text-sm flex justify-between">
                <span className="font-semibold">VISA</span>
                <span className="text-gray-600">-$2856.50</span>
              </div>

            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}