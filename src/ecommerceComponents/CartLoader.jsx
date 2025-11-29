import React from "react";

// Loader Variants
const LoaderVariants = {
  spinner: ({ color }) => (
    <div
      style={{
        width: 40,
        height: 40,
        border: `4px solid ${color}40`,
        borderTop: `4px solid ${color}`,
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
      }}
    />
  ),
  dots: ({ color }) => (
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: color,
            animation: `dotAnim 1.2s infinite`,
            animationDelay: `${i * 0.15}s`,
          }}
        />
      ))}
    </div>
  ),
  pulse: ({ color }) => (
    <div
      style={{
        width: 18,
        height: 18,
        borderRadius: "50%",
        background: color,
        animation: "pulseAnim 1.4s infinite",
      }}
    />
  ),
  ring: ({ color }) => (
    <svg width="40" height="40" viewBox="0 0 40 40">
      <circle
        cx="20"
        cy="20"
        r="16"
        stroke={`${color}40`}
        strokeWidth="4"
        fill="none"
      />
      <circle
        cx="20"
        cy="20"
        r="16"
        stroke={color}
        strokeWidth="4"
        fill="none"
        strokeDasharray="100 60"
        strokeDashoffset="0"
        style={{ animation: "ringRotate 1.4s linear infinite" }}
      />
    </svg>
  ),
  bars: ({ color }) => (
    <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 24 }}>
      {[6, 12, 6, 18, 6].map((h, i) => (
        <div
          key={i}
          style={{
            width: 4,
            height: h,
            background: color,
            animation: `barsAnim ${0.9 + i * 0.15}s infinite ease-in-out`,
          }}
        />
      ))}
    </div>
  ),
  wave: ({ color }) => (
    <div style={{ display: "flex", gap: 4, alignItems: "center", height: 20 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            width: 6,
            height: 20,
            background: color,
            borderRadius: 3,
            animation: `waveAnim 1s infinite`,
            animationDelay: `${i * 0.13}s`,
          }}
        />
      ))}
    </div>
  ),
  flip: ({ color }) => (
    <div
      style={{
        width: 32,
        height: 32,
        perspective: "60px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 24,
          height: 24,
          background: color,
          borderRadius: 4,
          animation: "flipAnim 1.2s infinite",
        }}
      />
    </div>
  ),
  grid: ({ color }) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 4,
        width: 40,
        height: 40,
      }}
    >
      {[...Array(9)].map((_, i) => (
        <div
          key={i}
          style={{
            width: 10,
            height: 10,
            background: color,
            borderRadius: 2,
            animation: "gridAnim 1.1s infinite",
            animationDelay: `${i * 0.06}s`,
          }}
        />
      ))}
    </div>
  ),
  hourglass: ({ color }) => (
    <div style={{ position: "relative", width: 24, height: 24 }}>
      <div
        style={{
          width: 24,
          height: 24,
          borderLeft: `4px solid ${color}`,
          borderRight: `4px solid ${color}`,
          borderBottom: `4px solid ${color}`,
          borderRadius: "50%",
          position: "absolute",
          top: 0,
          animation: "hourglass 1.3s infinite cubic-bezier(.44,2.38,.57,.92)",
        }}
      />
    </div>
  ),
  circular: ({ color }) => (
    <svg width="40" height="40" viewBox="0 0 40 40">
      <circle
        cx="20"
        cy="20"
        r="16"
        stroke={`${color}40`}
        strokeWidth="4"
        fill="none"
      />
      <circle
        cx="20"
        cy="20"
        r="16"
        stroke={color}
        strokeWidth="4"
        fill="none"
        strokeDasharray="80 60"
        strokeDashoffset="0"
        style={{ animation: "rotateCirc 2s linear infinite" }}
      />
    </svg>
  ),
};

// Keyframes as a single style element
const LoaderKeyframes = () => (
  <style>
    {`
      @keyframes spin {0% {transform: rotate(0deg);} 100% {transform: rotate(360deg);}}
      @keyframes dotAnim {0%,100% {transform: scale(1); opacity: 0.6;} 50% {transform: scale(1.5); opacity:1;}}
      @keyframes pulseAnim {0% {transform: scale(1);} 50% {transform: scale(1.4); opacity: 0.6;} 100% {transform: scale(1); opacity:1;}}
      @keyframes ringRotate {100% {stroke-dashoffset: 160;}}
      @keyframes barsAnim {0%,100% {transform: scaleY(0.3);} 40% {transform: scaleY(1);}}
      @keyframes waveAnim {0%,100% {transform: scaleY(0.7);} 40% {transform: scaleY(1.5);}}
      @keyframes flipAnim {0% {transform: rotateY(0);} 50% {transform: rotateY(180deg);} 100% {transform: rotateY(360deg);}}
      @keyframes gridAnim {0%,100% {opacity:0.3;} 50% {opacity:1;}}
      @keyframes hourglass {0% {transform: rotate(0deg);} 100% {transform: rotate(180deg);}}
      @keyframes rotateCirc {100% {stroke-dashoffset: 140;}}
    `}
  </style>
);

export default function Loader({ loaderName = "spinner", loaderColor = "#000000", bgColor = "rgba(0,0,0,0.25)" }) {
  const LoaderComponent = LoaderVariants[loaderName] || LoaderVariants.spinner;

  return (
    <>
      <LoaderKeyframes />
      <div
        style={{
          position: "fixed",
          inset: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: bgColor,
          zIndex: 2000,
        }}
      >
        <LoaderComponent color={loaderColor} />
      </div>
    </>
  );
}
