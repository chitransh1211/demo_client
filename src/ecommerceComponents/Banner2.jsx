import React, { useState, useEffect } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { useAppConfig } from "../context/AppConfigContext";

const SLIDE_DURATION = 350; // animation duration in ms

const Banner = () => {
  const { config } = useAppConfig();
  const messages = config?.[0]?.topSlider || [];

  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 600);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 600);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const moveSlide = (dir) => {
    if (animating || messages.length === 0) return;

    setDirection(dir);
    setAnimating(true);

    // After animation ends, update current index and stop animating
    setTimeout(() => {
      setCurrent((prev) =>
        dir === 1
          ? (prev + 1) % messages.length
          : (prev - 1 + messages.length) % messages.length
      );
      setAnimating(false);
    }, SLIDE_DURATION);
  };

  return (
    <div
      style={{
        width: "100%",
        background: "#000000",
        minHeight: 44,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        fontFamily: "inherit",
        position: "relative",
        zIndex: 1,
        paddingLeft: 12,
        paddingRight: 12,
        boxSizing: "border-box",
      }}
    >
      {isMobile ? (
        <div
          style={{
            width: "100%",
            overflow: "hidden",
            whiteSpace: "nowrap",
            position: "relative",
            color: "#fff",
            fontWeight: 500,
            fontSize: 14,
            lineHeight: "28px",
          }}
        >
          <div
            style={{
              display: "inline-block",
              animation: "marquee 200s linear infinite",
            }}
          >
            {messages.join("  •  ")}&nbsp;&nbsp;&nbsp;&nbsp;{messages.join("  •  ")}
          </div>

          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-100%); }
            }
          `}</style>
        </div>
      ) : (
        <>
          <button
            aria-label="Previous"
            onClick={() => moveSlide(-1)}
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: 22,
              cursor: animating ? "not-allowed" : "pointer",
              marginRight: 8,
              flexShrink: 0,
            }}
            disabled={animating}
          >
            <IoIosArrowDown />
          </button>

          <div
            style={{
              overflow: "hidden",
              height: 28,
              width: "80%",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: "100%",
                whiteSpace: "nowrap",
                textAlign: "center",
                fontSize: 18,
                color: "#fff",
                fontWeight: 500,
                lineHeight: "28px",
                transition: animating
                  ? `transform ${SLIDE_DURATION}ms cubic-bezier(0.4,0,0.2,1)`
                  : "none",
                transform: animating
                  ? `translateY(${direction === 1 ? "-100%" : "100%"})`
                  : "translateY(0)",
              }}
            >
              {messages[current]}
            </div>

            {animating && (
              <div
                style={{
                  position: "absolute",
                  width: "100%",
                  textAlign: "center",
                  color: "#fff",
                  fontWeight: 500,
                  fontSize: 18,
                  lineHeight: "28px",
                  whiteSpace: "nowrap",
                  top: direction === 1 ? "100%" : "-100%",
                  transform: "translateY(0)",
                  transition: `transform ${SLIDE_DURATION}ms cubic-bezier(0.4,0,0.2,1)`,
                }}
              >
                {
                  messages[
                    direction === 1
                      ? (current + 1) % messages.length
                      : (current - 1 + messages.length) % messages.length
                  ]
                }
              </div>
            )}
          </div>

          <button
            aria-label="Next"
            onClick={() => moveSlide(1)}
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: 22,
              cursor: animating ? "not-allowed" : "pointer",
              marginLeft: 8,
              flexShrink: 0,
            }}
            disabled={animating}
          >
            <IoIosArrowUp />
          </button>
        </>
      )}
    </div>
  );
};

export default Banner;
