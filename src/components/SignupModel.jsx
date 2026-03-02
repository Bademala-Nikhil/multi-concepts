import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";

export default function SignupModal({ close, openLogin }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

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

    if (form.password !== form.confirm) {
      err.confirm = "Passwords do not match";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Signup Success");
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

        <h2 className="text-3xl text-green-500 text-center font-bold">
          Sign Up
        </h2>

        <form onSubmit={submit} className="mt-6 space-y-4">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="text"
            placeholder="Email"
            className="w-full p-3 border rounded-lg"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-lg"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password}</p>
          )}

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full p-3 border rounded-lg"
            onChange={(e) =>
              setForm({ ...form, confirm: e.target.value })
            }
          />
          {errors.confirm && (
            <p className="text-red-500 text-sm">{errors.confirm}</p>
          )}

          <button className="w-full py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg">
            Sign Up
          </button>
        </form>

        <p className="text-center mt-4">
          Already have an account?{" "}
          <span
            onClick={openLogin}
            className="text-green-500 cursor-pointer"
          >
            Login
          </span>
        </p>
      </motion.div>
    </div>
  );
}