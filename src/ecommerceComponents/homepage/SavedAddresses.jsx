import React, { useContext, useState } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

const SavedAddresses = () => {
  const {user} = useContext(AuthContext)
  const [addresses, setAddresses] = useState(user?.address || []);
  const [editingIndex, setEditingIndex] = useState(null);
  const [newAddress, setNewAddress] = useState({
    label: "",
    street: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
    phone: "",
  });

  const handleChange = (e, index) => {
    const { name, value } = e.target;
    const updated = [...addresses];
    updated[index][name] = value;
    setAddresses(updated);
  };

  const handleNewChange = (e) => {
    const { name, value } = e.target;
    setNewAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const res = await axios.put(`/api/v1/user/${user._id}`, { address: addresses });
      setAddresses(res.data.user.address);
      setEditingIndex(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (index) => {
    const updated = addresses.filter((_, i) => i !== index);
    try {
      const res = await axios.put(`/api/v1/users/${user._id}`, { address: updated });
      setAddresses(res.data.user.address);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdd = async () => {
    const updated = [...addresses, newAddress];
    try {
      const res = await axios.put(`/api/v1/user/${user._id}`, { address: updated });
      setAddresses(res.data.user.address);
      setNewAddress({
        label: "",
        street: "",
        city: "",
        state: "",
        country: "",
        pincode: "",
        phone: "",
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white p-4 md:p-6 rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Saved Addresses</h2>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 bg-[#C21807] text-white px-4 py-2 rounded-md hover:bg-[#2c3e6e] transition"
        >
          <FaPlus /> Add New
        </button>
      </div>

      {/* Addresses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {addresses.length === 0 && (
          <p className="text-gray-600 text-center col-span-full">
            No saved addresses yet.
          </p>
        )}
        {addresses.map((addr, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg shadow-sm p-4 flex flex-col justify-between bg-gray-50"
          >
            {editingIndex === index ? (
              <div className="space-y-2">
                {Object.keys(addr).map((key) => (
                  <input
                    key={key}
                    name={key}
                    value={addr[key]}
                    onChange={(e) => handleChange(e, index)}
                    placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-[#C21807] focus:border-[#C21807]"
                  />
                ))}
                <div className="flex justify-end gap-2 mt-2">
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-[#C21807] text-white rounded-md text-sm hover:bg-[#2c3e6e]"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingIndex(null)}
                    className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md text-sm hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <p className="text-lg font-semibold text-gray-800">{addr.label}</p>
                  <p className="text-sm text-gray-600">{addr.street}</p>
                  <p className="text-sm text-gray-600">
                    {addr.city}, {addr.state}, {addr.country}
                  </p>
                  <p className="text-sm text-gray-600">Pincode: {addr.pincode}</p>
                  <p className="text-sm text-gray-600">Phone: {addr.phone}</p>
                </div>
                <div className="flex justify-end gap-3 mt-3">
                  <button
                    onClick={() => setEditingIndex(index)}
                    className="text-blue-600 hover:text-blue-800 transition"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="text-red-600 hover:text-red-800 transition"
                  >
                    <FaTrash />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Add New Address Form (mobile-first responsive) */}
      <div className="mt-6 border-t pt-4">
        <h3 className="text-lg font-semibold mb-3 text-gray-800">Add New Address</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.keys(newAddress).map((key) => (
            <input
              key={key}
              name={key}
              value={newAddress[key]}
              onChange={handleNewChange}
              placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-[#C21807] focus:border-[#C21807]"
            />
          ))}
        </div>
        <button
          onClick={handleAdd}
          className="mt-4 w-full md:w-auto bg-[#C21807] text-white px-6 py-2 rounded-md hover:bg-[#2c3e6e] transition"
        >
          Save Address
        </button>
      </div>
    </div>
  );
};

export default SavedAddresses;
