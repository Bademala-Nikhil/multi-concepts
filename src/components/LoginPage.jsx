import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // VALIDATION
  const validate = () => {
    let newErrors = {};

    // EMAIL VALIDATION
    if (!form.email.endsWith("@gmail.com")) {
      newErrors.email = "Email must be @gmail.com";
    }

    // PASSWORD VALIDATION
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!passwordRegex.test(form.password)) {
      newErrors.password =
        "Password must be 6 chars, include uppercase & number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Login Successful 🚀");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 p-4">

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white w-full max-w-md rounded-2xl p-8 shadow-xl"
      >
        <h2 className="text-3xl font-bold text-center text-orange-500">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">

          {/* EMAIL */}
          <div>
            <label>Email</label>
            <input
              type="text"
              placeholder="Enter your email"
              className="w-full p-3 border rounded-lg mt-1 focus:outline-none"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full p-3 border rounded-lg mt-1"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password}</p>
            )}
          </div>

          {/* BUTTON */}
          <button className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-orange-500 to-red-500 hover:scale-105 transition">
            Login
          </button>
        </form>

        <p className="text-center mt-4">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-orange-500 cursor-pointer font-semibold"
          >
            Sign Up
          </span>
        </p>
      </motion.div>
    </div>
  );
}