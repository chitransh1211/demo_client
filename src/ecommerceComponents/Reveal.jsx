import React, { useEffect, useRef, useState } from "react";

const Reveal = ({ children, direction = "right" }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect(); // only run once
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  const baseClasses =
    "transition-all duration-500 ease-out transform opacity-0";
  const visible = "opacity-100 translate-x-0";

  const hiddenDirection =
    direction === "right"
      ? "translate-x-20"
      : direction === "left"
      ? "-translate-x-20"
      : "translate-y-10";

  return (
    <div
      ref={ref}
      className={`${baseClasses} ${
        isVisible ? visible : hiddenDirection
      }`}
    >
      {children}
    </div>
  );
};

export default Reveal;
