import { FaTint, FaStar, FaMicroscope, FaRecycle } from "react-icons/fa";
import { TbPerfume } from "react-icons/tb";

const features = [
  { icon: <FaTint size={40} />, label: "Hydrates the skin" },
  { icon: <FaStar size={40} />, label: "Promotes brighter skin tone" },
  { icon: <FaMicroscope size={40} />, label: "Clinically tested & proven" },
  { icon: <TbPerfume size={40} />, label: "Scented & Gentle on Skin" },
  { icon: <FaRecycle size={40} />, label: "Eco-Friendly Packaging" },
];

export default function IconList() {
  return (
    <div className="flex flex-wrap justify-center gap-8 py-6">
      {features.map((item, idx) => (
        <div
          key={idx}
          className="flex flex-col items-center text-center w-32"
        >
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 text-gray-700">
            {item.icon}
          </div>
          <span className="mt-2 text-sm text-gray-700">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
