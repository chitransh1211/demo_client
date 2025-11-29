import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import { GrUserAdmin } from "react-icons/gr";
import { FaCheckCircle } from "react-icons/fa";

function RegisterComponent() {
  const { registerUser } = useContext(AuthContext);

  const [isPasswordValidated, setIsPasswordValidated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setformData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    isAdmin: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setformData((prevData) => {
      const newData = {
        ...prevData,
        [name]: type === "checkbox" ? checked : value,
      };

      if (name === "password" || name === "confirmPassword") {
        setIsPasswordValidated(
          newData.password.length > 0 &&
            newData.password === newData.confirmPassword
        );
      }

      return newData;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await registerUser(formData); // wait for async response
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false); // reset loading state
    }
  };

  return (
    <section className="bg-white">
      <div className="lg:grid lg:min-h-screen lg:grid-cols-12">
        {/* Side Image */}
        <aside className="relative block h-16 lg:order-last lg:col-span-5 lg:h-full xl:col-span-6">
          <img
            alt="School front"
            src="https://images.unsplash.com/photo-1605106702734-205df224ecce?auto=format&fit=crop&w=870&q=80"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </aside>

        {/* Form */}
        <main className="flex items-center justify-center px-8 py-8 sm:px-12 lg:col-span-7 lg:px-16 lg:py-12 xl:col-span-6">
          <div className="max-w-xl lg:max-w-3xl">
            <GrUserAdmin className="w-10 h-10 text-[#2A1E5C]" />

            <h1 className="mt-6 text-2xl font-bold text-[#2A1E5C] sm:text-3xl md:text-4xl">
              Welcome to Laurels School International, Indore (M.P.)
            </h1>

            <p className="mt-4 leading-relaxed text-gray-500">
              Visitor Management System - Admin Panel
            </p>

            <h2 className="mt-6 text-lg font-bold text-gray-900 sm:text-xl md:text-xl">
              Register for a new Admin Account
            </h2>

            <form
              onSubmit={handleSubmit}
              className="mt-8 grid grid-cols-6 gap-6"
            >
              {/* Full Name */}
              <div className="col-span-6 sm:col-span-3">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  onChange={handleChange}
                  value={formData.name}
                  className="mt-1 w-full rounded-md border-gray-400 bg-white text-sm text-gray-700 shadow-xs"
                />
              </div>

              {/* Email */}
              <div className="col-span-6">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  onChange={handleChange}
                  value={formData.email}
                  className="mt-1 w-full rounded-md border-gray-400 bg-white text-sm text-gray-700 shadow-xs"
                />
              </div>

              {/* Phone */}
              <div className="col-span-6">
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700"
                >
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  onChange={handleChange}
                  value={formData.phone}
                  className="mt-1 w-full rounded-md border-gray-400 bg-white text-sm text-gray-700 shadow-xs"
                />
              </div>

              {/* Password */}
              <div className="col-span-6 sm:col-span-3">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  onChange={handleChange}
                  value={formData.password}
                  className="mt-1 w-full rounded-md border-gray-400 bg-white text-sm text-gray-700 shadow-xs"
                />
              </div>

              {/* Confirm Password */}
              <div className="col-span-6 sm:col-span-3">
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-gray-700"
                >
                  Confirm Password
                </label>
                <div className="mt-1 flex items-center gap-x-2">
                  <input
                    type="password"
                    name="confirmPassword"
                    onChange={handleChange}
                    value={formData.confirmPassword}
                    className="w-full rounded-md border border-gray-400 bg-white text-sm text-gray-700 shadow-xs px-3 py-2"
                  />
                  {isPasswordValidated && (
                    <FaCheckCircle className="w-4 h-4 text-green-800" />
                  )}
                </div>
              </div>

              {/* Admin Checkbox */}
              <div className="col-span-6">
                <label htmlFor="isAdmin" className="flex gap-4">
                  <input
                    type="checkbox"
                    id="isAdmin"
                    name="isAdmin"
                    checked={formData.isAdmin}
                    onChange={handleChange}
                    className="size-5 rounded-md border-gray-400 bg-white shadow-xs"
                  />
                  <span className="text-sm text-gray-700">Are you a Faculty?</span>
                </label>
              </div>

              {/* Submit + Login Link */}
              <div className="col-span-6 sm:flex sm:items-center sm:gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className={`inline-block shrink-0 rounded-md border border-[#2A1E5C] px-12 py-3 text-sm font-medium transition ${
                    loading
                      ? "bg-gray-400 text-white cursor-not-allowed"
                      : "bg-[#2A1E5C] text-white hover:bg-transparent hover:text-[#2A1E5C]"
                  }`}
                >
                  {loading ? "Creating..." : "Create an account"}
                </button>

                <p className="mt-4 text-sm text-gray-500 sm:mt-0">
                  Already have an account?{" "}
                  <Link to="/login" className="text-gray-700 underline">
                    Log in
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </main>
      </div>
    </section>
  );
}

export default RegisterComponent;
