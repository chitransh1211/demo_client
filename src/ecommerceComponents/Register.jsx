import React, { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { useAppConfig } from "../context/AppConfigContext";
import { FaTimes } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";

function RegisterComponent({ setShowRegister, setShowAuthModal }) {
  const { config } = useAppConfig();
  const { registerUser } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerUser(formData); // wait for async response
    } catch (error) {
      console.error(error);
    } finally {
      setFormData({
        name: "", phone: "", email: "", password: ""
      }); // reset form fields
    }
  };
  useEffect(() => {
    setShowAuthModal(false);
  }, []);

  return (
    <section className="bg-white w-max">
      <button
        className="absolute top-4 right-6 text-gray-400 hover:text-[#c52a3d] text-xl transition z-10"
        style={{ outline: "none" }}
        onClick={() => {
          console.log("Closing login modal");
          setShowRegister(false);
        }}
        aria-label="Close Login"
      >
        <FaTimes />
      </button>
      <main className="flex items-center justify-center px-8 py-8 sm:px-12 lg:col-span-7 lg:px-16 lg:py-12 xl:col-span-6">
        <div className="max-w-xl lg:max-w-3xl">
          {/* Logo */}
          <a className="block text-[#2A1E5C]" href="#">
            <span className="sr-only">Home</span>
            <a href="javascript:void(0)">
              <img
                src={config?.logo || "https://www.floatui.com/logo.svg"}
                width={120}
                height={50}
                alt="Logo"
              />
            </a>
          </a>

          <p className="mt-4 leading-relaxed text-gray-500">
            Join us and start shopping today!
          </p>
          <h1 className="mt-6 text-lg font-bold text-gray-900 sm:text-xl md:text-xl">
            Register
          </h1>

          <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-6 gap-6">
            {/* Name */}
            <div className="col-span-6 sm:col-span-3">
              <label
                htmlFor="Name"
                className="block text-sm font-medium text-gray-700"
              >
                Full Name
              </label>
              <input
                type="text"
                id="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-400 bg-white text-sm text-gray-700 shadow-xs px-3 py-2"
              />
            </div>

            {/* Phone */}
            <div className="col-span-6 sm:col-span-3">
              <label
                htmlFor="Phone"
                className="block text-sm font-medium text-gray-700"
              >
                Mobile Number
              </label>
              <div className="mt-1 flex items-center gap-x-2">
                <input
                  type="tel"
                  id="Phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-md border border-gray-400 bg-white text-sm text-gray-700 shadow-xs px-3 py-2"
                />
                {formData.phone.length === 10 && (
                  <FaCheckCircle className="w-4 h-4 text-green-800" />
                )}
              </div>
            </div>

            {/* Email (optional) */}
            <div className="col-span-6 sm:col-span-3">
              <label
                htmlFor="Email"
                className="block text-sm font-medium text-gray-700"
              >
                Email (Optional)
              </label>
              <input
                type="email"
                id="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-400 bg-white text-sm text-gray-700 shadow-xs px-3 py-2"
              />
            </div>

            {/* Password */}
            <div className="col-span-6 sm:col-span-3">
              <label
                htmlFor="Password"
                className="block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <input
                type="password"
                id="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-400 bg-white text-sm text-gray-700 shadow-xs px-3 py-2"
              />
            </div>

            {/* Submit */}
            <div className="col-span-6 sm:flex sm:items-center sm:gap-4">
              <button
                type="submit"
                className={`inline-block shrink-0 bg-[#484444] px-12 py-3 text-sm font-medium text-white transition`}
              >
                Register
              </button>

              <p className="mt-4 text-sm text-gray-500 sm:mt-0">
                Already have an account?
                <Link
                  className="text-[gray-700] underline ml-1 hover:text-[#c52a3d]"
                  onClick={() => setShowRegister(false)}
                >
                  Log In Here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </main>
    </section>
  );
}

export default RegisterComponent;
