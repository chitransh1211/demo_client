import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { FaCheckCircle, FaTimes } from "react-icons/fa";
import Loading from "../ecommerceComponents/Loading";
import { useAppConfig } from "../context/AppConfigContext";
import RegisterComponent from "../ecommerceComponents/Register";

function LoginComponent({setShowAuthModal, showAuthModal}) {
  console.log(setShowAuthModal);
  const { config } = useAppConfig();
  const { loginUser, authLoading } = useContext(AuthContext);
  const [credentials, setCredentials] = useState({ phone: "", password: "" });
  const [showRegister, setShowRegister] = useState(false);

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    loginUser(credentials.phone, credentials.password);
  };

  if (authLoading) {
    return <Loading />;
  }

  // If "Register Here" is clicked, render Register component
  if (showRegister) {

    return <RegisterComponent setShowAuthModal={setShowAuthModal} setShowRegister={setShowRegister} />;
  }

  return (
    <section className="bg-white w-max relative ">
      {/* Close icon (top right, absolutely positioned) */}
      <button
        className="absolute top-4 right-6 text-gray-400 hover:text-[#c52a3d] text-xl transition z-10"
        style={{ outline: "none" }}
        onClick={() => {
          console.log("Closing login modal");
          setShowAuthModal(false);
        }}
        aria-label="Close Login"
      >
        <FaTimes />
      </button>
      <main className="flex items-center justify-center px-8 py-8 sm:px-12 lg:col-span-7 lg:px-16 lg:py-12 xl:col-span-6">
        <div className="max-w-xl lg:max-w-3xl">
          <a className="block text-[#2A1E5C]" href="#">
            <span className="sr-only">Home</span>
            <a href="javascript:void(0)">
              <img
                src={config?.logo}
                width={120}
                height={50}
                alt="Logo"
              />
            </a>
          </a>

          <p className="mt-4 leading-relaxed text-gray-500">
            Artfully Crafted for your Timeless Skin
          </p>
          <h1 className="mt-6 text-lg font-bold text-gray-900 sm:text-xl md:text-xl">
            Log In
          </h1>

          <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-6 gap-6">
            {/* Phone Number */}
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
                  value={credentials.phone}
                  onChange={handleChange}
                  className="w-full rounded-md border border-gray-400 bg-white text-sm text-gray-700 shadow-xs px-3 py-2"
                />
                {credentials.phone.length === 10 && (
                  <FaCheckCircle className="w-4 h-4 text-green-800" />
                )}
              </div>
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
                value={credentials.password}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-gray-400 bg-white text-sm text-gray-700 shadow-xs px-3 py-2"
              />
            </div>

            {/* Submit */}
            <div className="col-span-6 sm:flex sm:items-center sm:gap-4">
              <button
                type="submit"
                disabled={authLoading}
                className={`inline-block shrink-0 bg-[#484444] px-12 py-3 text-sm font-medium text-white transition`}
              >
                {authLoading ? "Logging in..." : "Log In"}
              </button>

              <p className="mt-4 text-sm text-gray-500 sm:mt-0">
                Do not have an account?
                <button
                  type="button"
                  onClick={() => setShowRegister(true)}
                  className="text-[gray-700] underline ml-1 hover:text-[#c52a3d]"
                >
                  Register Here
                </button>
              </p>
            </div>
          </form>
        </div>
      </main>
    </section>
  );
}

export default LoginComponent;
