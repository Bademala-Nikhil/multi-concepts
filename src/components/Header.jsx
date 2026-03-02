import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";
import { motion } from "framer-motion";

export default function Header({ openSignup, openLogin }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 bg-white z-50 shadow-sm">

      <div className="max-w-[1600px] mx-auto flex items-center justify-between px-6 py-4">

        {/* LOGO */}
        <img src={logo} alt="logo" className="h-10" />

        {/* MENU */}
        <nav className="hidden md:flex gap-10 text-gray-700">
          {["Home", "About", "Services", "Features"].map((item, i) => (
            <motion.a
              key={i}
              href="#"
              whileHover={{ scale: 1.1 }}
              className="hover:text-orange-400 transition"
            >
              {item}
            </motion.a>
          ))}
        </nav>

        {/* SIGNUP BUTTON (FIX HERE) */}
        <button
          onClick={openSignup}   // 🔥 IMPORTANT FIX
          className="hidden md:block bg-orange-400 hover:bg-[#6C63FF] transition text-white px-6 py-2 rounded-full"
        >
          Sign Up
        </button>

        {/* MOBILE MENU */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white px-6 pb-4"
        >
          <div className="flex flex-col gap-4">

            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Services</a>
            <a href="#">Features</a>

            <button
              onClick={openSignup}
              className="bg-orange-400 text-white py-2 rounded-full"
            >
              Sign Up
            </button>

            {/* OPTIONAL LOGIN */}
            <button
              onClick={openLogin}
              className="border py-2 rounded-full"
            >
              Login
            </button>

          </div>
        </motion.div>
      )}
    </header>
  );
}