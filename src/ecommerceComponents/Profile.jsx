import React, { useState, useEffect, useContext } from "react";
import { FaPencilAlt } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import Success from "./Success";

const EditProfilePage = () => {
  const { user, updateLoggedInUser, setUpdateSuccessMsg } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [editFields, setEditFields] = useState({
    name: false,
    email: false,
    phone: false,
  });

  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    }
  }, [user]);

  const toggleEditField = (field) =>
    setEditFields((prev) => ({ ...prev, [field]: !prev[field] }));

  const handleInputChange = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    try {
      await updateLoggedInUser({
        id: user._id,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      });
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setUpdateSuccessMsg("");
      }, 4000);
    } catch (err) {
      console.error("Failed to update user", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-10 px-6 sm:px-8 text-black">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* -------- Header -------- */}
        <div className="text-center mb-4">
          <h1 className="text-3xl font-extrabold text-gray-900">Edit Profile</h1>
          <div className="w-16 h-1 bg-[#000000] mx-auto mt-2 rounded-full" />
          <p className="text-gray-500 mt-2 text-sm">Manage your personal details securely</p>
        </div>

        {/* -------- Profile Info -------- */}
        <section className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200">
          <h2 className="text-xl font-semibold mb-2 text-gray-800 flex items-center gap-2">
            Profile Information
          </h2>
          <div className="w-10 h-[3px] bg-[#000000] rounded-full mb-6"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { label: "Name", field: "name" },
              { label: "Email", field: "email", type: "email" },
              { label: "Phone", field: "phone" },
            ].map(({ label, field, type = "text" }) => (
              <div key={field} className="relative">
                <label className="block text-sm font-medium text-gray-600 mb-2">{label}</label>
                <input
                  type={type}
                  value={formData[field]}
                  disabled={!editFields[field]}
                  onChange={(e) => handleInputChange(field, e.target.value)}
                  className={`w-full px-4 py-2.5 border rounded-md text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#000000] focus:border-transparent transition-all duration-200 ${
                    !editFields[field]
                      ? "bg-gray-100 text-gray-400 border-dashed cursor-not-allowed"
                      : "bg-white border-gray-300"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => toggleEditField(field)}
                  className="absolute right-3 top-[38px] text-gray-400 hover:text-[#000000] transition"
                  title={`Edit ${label}`}
                >
                  <FaPencilAlt />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* -------- Password Change -------- */}
        <section className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200">
          <h2 className="text-xl font-semibold mb-2 text-gray-800">Change Password</h2>
          <div className="w-10 h-[3px] bg-[#000000] rounded-full mb-6"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { label: "Old Password", field: "oldPassword" },
              { label: "New Password", field: "newPassword" },
              { label: "Confirm Password", field: "confirmPassword" },
            ].map(({ label, field }) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  {label}
                </label>
                <input
                  type="password"
                  value={formData[field]}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      [field]: e.target.value,
                    }))
                  }
                  placeholder={`Enter ${label}`}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#000000] focus:border-transparent transition-all duration-200"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end mt-8">
            <button
              onClick={handleSubmit}
              className="px-8 py-2.5 bg-[#000000] text-white font-small hover:bg-opacity-70 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Save Changes
            </button>
          </div>
        </section>
      </div>

      <Success isVisible={showSuccess} />
    </div>
  );
};

export default EditProfilePage;
