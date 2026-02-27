import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";
import { motion } from "framer-motion";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 bg-white z-50 shadow-sm">

      {/* WIDTH FIX HERE */}
      <div className="max-w-[1400px] xl:max-w-[1600px] mx-auto flex items-center justify-between px-6 md:px-10 py-4">

        {/* LOGO */}
        <img src={logo} alt="logo" className="h-10" />

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex gap-10 text-gray-700">
  {["Home", "About", "Services", "Features"].map((item, i) => (
    <motion.a
      key={i}
      href="#"
      whileHover={{ scale: 1.1 }}
      className="cursor-pointer transition-colors duration-300 hover:text-orange-400"
    >
      {item}
    </motion.a>
  ))}
</nav>

        <button className="hidden md:block bg-orange-400 hover:bg-[#6C63FF] hover:scale-105 transition duration-300 text-white px-6 py-2 rounded-full shadow">
  Sign Up
</button>

        {/* MOBILE MENU */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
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
            <button className="bg-orange-400 text-white py-2 rounded-full">
              Sign Up
            </button>
          </div>
        </motion.div>
      )}
    </header>
  );
}