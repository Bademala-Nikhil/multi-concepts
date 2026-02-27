import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter } from "lucide-react";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="w-full bg-[#f8f9fb] py-20">

      {/* CONTAINER */}
      <div className="max-w-[1170px] mx-auto px-6">

        {/* TOP */}
        <div className="grid md:grid-cols-4 gap-12">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {/* LOGO */}
            <img src={logo} alt="logo" className="h-12" />

            {/* TEXT */}
            <p className="mt-4 text-gray-500 max-w-[292px]">
              Open an account in minutes, get full financial control for much longer.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4 mt-6">

              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer hover:bg-[#6C63FF] hover:text-white transition">
                <Facebook size={18} />
              </div>

              <div className="w-12 h-12 rounded-full bg-[#6C63FF] text-white flex items-center justify-center cursor-pointer">
                <Instagram size={18} />
              </div>

              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer hover:bg-[#6C63FF] hover:text-white transition">
                <Twitter size={18} />
              </div>

            </div>
          </motion.div>

          {/* PRODUCT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-semibold text-lg text-gray-800">Product</h3>
            <ul className="mt-4 space-y-3 text-gray-500">
              {["Features", "Security", "Get App", "Nightly"].map((item, i) => (
                <li key={i} className="cursor-pointer hover:text-black transition">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* STATUS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="font-semibold text-lg text-gray-800">Status</h3>
            <ul className="mt-4 space-y-3 text-gray-500">
              {["Get Involved", "About", "Media Kit", "Blog"].map((item, i) => (
                <li key={i} className="cursor-pointer hover:text-black transition">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ABOUT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="font-semibold text-lg text-gray-800">About</h3>
            <ul className="mt-4 space-y-3 text-gray-500">
              {["Jobs", "Press", "Affiliate", "Kontist Foundation"].map((item, i) => (
                <li key={i} className="cursor-pointer hover:text-black transition">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>

        {/* DIVIDER */}
        <div className="border-t mt-12 pt-6 text-center text-gray-400 text-sm">
          All rights reserved @devsnet.com
        </div>

      </div>
    </footer>
  );
}