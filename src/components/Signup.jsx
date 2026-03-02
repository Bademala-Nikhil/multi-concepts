import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!form.email.endsWith("@gmail.com")) {
      newErrors.email = "Email must be @gmail.com";
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!passwordRegex.test(form.password)) {
      newErrors.password =
        "Password must be 6 chars, include uppercase & number";
    }

    if (form.password !== form.confirm) {
      newErrors.confirm = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Signup Successful 🚀");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-400 to-blue-500 p-4">

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white w-full max-w-md rounded-2xl p-8 shadow-xl"
      >
        <h2 className="text-3xl font-bold text-center text-green-500">
          Sign Up
        </h2>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">

          {/* NAME */}
          <div>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full p-3 border rounded-lg mt-1"
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
          </div>

          {/* EMAIL */}
          <div>
            <label>Email</label>
            <input
              type="text"
              placeholder="Enter your email"
              className="w-full p-3 border rounded-lg mt-1"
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
              placeholder="Create password"
              className="w-full p-3 border rounded-lg mt-1"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password}</p>
            )}
          </div>

          {/* CONFIRM */}
          <div>
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              className="w-full p-3 border rounded-lg mt-1"
              onChange={(e) =>
                setForm({ ...form, confirm: e.target.value })
              }
            />
            {errors.confirm && (
              <p className="text-red-500 text-sm">{errors.confirm}</p>
            )}
          </div>

          {/* BUTTON */}
          <button className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-green-500 to-teal-500 hover:scale-105 transition">
            Sign Up
          </button>
        </form>

        <p className="text-center mt-4">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/")}
            className="text-green-500 cursor-pointer font-semibold"
          >
            Login
          </span>
        </p>
      </motion.div>
    </div>
  );
}