import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";

export default function LoginModal({ close, openSignup }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let err = {};

    if (!form.email.endsWith("@gmail.com")) {
      err.email = "Email must be @gmail.com";
    }

    const passRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!passRegex.test(form.password)) {
      err.password = "Password must contain uppercase & number";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Login Success");
      close();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white w-[90%] max-w-md p-8 rounded-2xl relative"
      >

        {/* CLOSE */}
        <button onClick={close} className="absolute right-4 top-4">
          <X />
        </button>

        <h2 className="text-3xl text-orange-500 text-center font-bold">
          Login
        </h2>

        <form onSubmit={submit} className="mt-6 space-y-4">

          <input
            type="text"
            placeholder="Enter your email"
            className="w-full p-3 border rounded-lg"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full p-3 border rounded-lg"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password}</p>
          )}

          <button className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg">
            Login
          </button>
        </form>

        <p className="text-center mt-4">
          Don’t have an account?{" "}
          <span
            onClick={openSignup}
            className="text-orange-500 cursor-pointer"
          >
            Sign Up
          </span>
        </p>
      </motion.div>
    </div>
  );
}