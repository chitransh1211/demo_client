import { useState, useContext, useRef, useEffect } from "react";
import { useAppConfig } from "../../context/AppConfigContext";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import Blockies from "react-blockies";

const AvatarMenue = ({ mobile = false }) => {
  const [state, setState] = useState(false);
  const profileRef = useRef();
  const { user, logoutUser } = useContext(AuthContext);

  const navigation = [
    { title: "About", path: "javascript:void(0)" },
    { title: "Orders", path: "/user-orders" },
    { title: "Settings", path: "/profile" },
  ];

  useEffect(() => {
    const handleDropDown = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setState(false);
      }
    };
    document.addEventListener("click", handleDropDown);
    return () => document.removeEventListener("click", handleDropDown);
  }, []);

  if (mobile) {
    // In mobile, render just profile/menu as rows
    return (
      <ul className="bg-white rounded shadow-md border p-2">
        {navigation.map((item, idx) => (
          <li key={idx}>
            <a
              className="block text-gray-600 hover:text-gray-900 py-2"
              href={item.path}
            >
              {item.title}
            </a>
          </li>
        ))}
        <button
          onClick={logoutUser}
          className="block w-full text-left text-gray-600 hover:text-gray-900 border-t py-2"
        >
          Logout
        </button>
      </ul>
    );
  }

  // Desktop: avatar and animated dropdown
  return (
    <div className="relative">
      <button
        ref={profileRef}
        className="w-7 font-bold h-7 outline-none rounded-full flex items-center justify-center text-white font-bold text-lg shadow"
        onClick={() => setState(!state)}
        aria-label="Open profile menu"
      >
        <img src="/user.png" />
      </button>
      {/* Animated Dropdown */}
      <div
        className={`absolute top-14 right-0 mt-2 w-52 z-50 
          ${
            state
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }
          transition-all duration-200 ease-out
        `}
        style={{
          boxShadow: "0 8px 32px rgba(50,50,100,.12)",
        }}
      >
        <ul className="bg-white border rounded shadow-lg overflow-hidden">
          {navigation.map((item, idx) => (
            <Link key={idx} to={item.path}>
              <li className="block text-gray-600 hover:text-gray-900 px-4 py-3 transition">
                {item.title}
              </li>
            </Link>
          ))}
          <button
            className="block w-full text-left bg-[#c52a3d] text-white text-sm px-2 py-0.5 shadow font-bold min-w-[20px] text-center
              transition-all duration-150 hover:bg-white hover:text-[#c52a3d]"
            onClick={logoutUser}
          >
            Logout
          </button>
        </ul>
      </div>
    </div>
  );
};

export default AvatarMenue;
