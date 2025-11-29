import React, { useContext, useState, useCallback } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import { useAppConfig } from "../context/AppConfigContext";
import Loading from "../ecommerceComponents/Loading";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { IoMdClose } from "react-icons/io";

function AuthModal({ showAuthModal, setShowAuthModal }) {
  const { config } = useAppConfig();
  const { loginUser, registerUser, authLoading, registerLoading, user } = useContext(AuthContext);
  const [isRegistering, setIsRegistering] = useState(false);

  const [loginCredentials, setLoginCredentials] = useState({ phone: "", password: "" });
  const [registerForm, setRegisterForm] = useState({ name: "", phone: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleLoginChange = (e) =>
    setLoginCredentials((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleRegisterChange = (e) =>
    setRegisterForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      await loginUser(loginCredentials.phone, loginCredentials.password);
      setShowAuthModal(false);
    } catch (error) {
      console.error(error);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser({
        name: registerForm.name.trim(),
        phone: registerForm.phone.trim(),
        email: registerForm.email?.trim() || undefined,
        password: registerForm.password,
      });
      setShowAuthModal(false);
      setIsRegistering(false);
      setRegisterForm({ name: "", phone: "", email: "", password: "" });
    } catch (error) {
      console.error(error);
    }
  };

  if (!showAuthModal || user) return null;
  if (authLoading) return <Loading />;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
          showAuthModal ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setShowAuthModal(false)}
      />

      {/* Sliding Panel */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white shadow-2xl z-50 transform transition-transform duration-500 ease-in-out ${
          showAuthModal ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          type="button"
          className="absolute top-4 right-6 text-gray-500 hover:text-[#C21807] text-2xl transition"
          onClick={() => setShowAuthModal(false)}
          aria-label="Close modal"
        >
          <IoMdClose />
        </button>

        <div className="flex flex-col justify-center h-full px-8 py-10 overflow-y-auto">
          <div className="text-center mb-8">
            <img
              src={config?.[0].logo}
              width={120}
              height={50}
              alt="Logo"
              className="mx-auto"
            />
            <p className="mt-3 text-[#C21807] font-semibold text-sm">
              Artfully Crafted for your Timeless Skin
            </p>
          </div>

          {!isRegistering ? (
            <form onSubmit={handleLoginSubmit} className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-800 text-center mb-4">Log In</h2>

              <div>
                <label htmlFor="loginPhone" className="block text-sm font-medium text-gray-700">
                  Mobile Number
                </label>
                <div className="mt-1 relative">
                  <input
                    type="tel"
                    id="loginPhone"
                    name="phone"
                    value={loginCredentials.phone}
                    onChange={handleLoginChange}
                    className="w-full border border-gray-400 bg-white text-sm text-gray-700 px-3 py-2"
                    required
                  />
                  {loginCredentials.phone.length === 10 && (
                    <FaCheckCircle className="w-4 h-4 text-green-700 absolute right-3 top-3" />
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="loginPassword" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="relative mt-1">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="loginPassword"
                    name="password"
                    value={loginCredentials.password}
                    onChange={handleLoginChange}
                    className="w-full border border-gray-400 bg-white text-sm text-gray-700 px-3 py-2 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute inset-y-0 right-2 flex items-center text-gray-500"
                  >
                    {showPassword ? (
                      <AiOutlineEyeInvisible className="w-5 h-5" />
                    ) : (
                      <AiOutlineEye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading || loginCredentials.phone.length !== 10}
                className="w-full py-2 text-md font-medium bg-[#C21807] text-white rounded hover:bg-[#3c1580] transition active:scale-95 disabled:opacity-50"
              >
                {authLoading ? "Logging in..." : "Login"}
              </button>

              <p className="text-center text-sm text-gray-600">
                Don’t have an account?{" "}
                <button
                  type="button"
                  className="text-[#C21807] underline hover:text-[#2a1073]"
                  onClick={() => setIsRegistering(true)}
                >
                  Register
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-800 text-center mb-4">Register</h2>

              <div>
                <label htmlFor="Name" className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  id="Name"
                  name="name"
                  value={registerForm.name}
                  onChange={handleRegisterChange}
                  className="mt-1 w-full border border-gray-400 bg-white text-sm text-gray-700 px-3 py-2"
                  required
                />
              </div>

              <div className="relative">
                <label htmlFor="Phone" className="block text-sm font-medium text-gray-700">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  id="Phone"
                  name="phone"
                  value={registerForm.phone}
                  onChange={handleRegisterChange}
                  className="mt-1 w-full border border-gray-400 bg-white text-sm text-gray-700 px-3 py-2"
                  required
                />
                {registerForm.phone.length === 10 && (
                  <FaCheckCircle className="w-4 h-4 text-green-700 absolute right-3 top-9" />
                )}
              </div>

              <div>
                <label htmlFor="Email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  id="Email"
                  name="email"
                  value={registerForm.email}
                  onChange={handleRegisterChange}
                  className="mt-1 w-full border border-gray-400 bg-white text-sm text-gray-700 px-3 py-2"
                />
              </div>

              <div>
                <label htmlFor="Password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="relative mt-1">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="Password"
                    name="password"
                    value={registerForm.password}
                    onChange={handleRegisterChange}
                    className="w-full border border-gray-400 bg-white text-sm text-gray-700 px-3 py-2 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-2 flex items-center text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <AiOutlineEyeInvisible className="w-5 h-5" />
                    ) : (
                      <AiOutlineEye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={registerLoading || registerForm.phone.length !== 10}
                className="w-full py-2 text-md font-medium bg-[#C21807] text-white rounded hover:bg-[#3c1580] transition active:scale-95 disabled:opacity-50"
              >
                {registerLoading ? "Registering..." : "Register"}
              </button>

              <p className="text-center text-sm text-gray-600">
                Already have an account?{" "}
                <button
                  type="button"
                  className="text-[#C21807] underline hover:text-[#2a1073]"
                  onClick={() => setIsRegistering(false)}
                >
                  Login
                </button>
              </p>
            </form>
          )}
        </div>
      </aside>
    </>
  );
}

export default AuthModal;
