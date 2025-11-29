import React from "react";
import { optimizeCloudinaryUrl } from "../utils/cloudinary";

export default function LazyVideo({ src, className, style, ...rest }) {
  const optimizedSrc = optimizeCloudinaryUrl(src);

  return (
    <video
      src={optimizedSrc}
      loading="lazy"
      playsInline
      className={className}
      style={{ contentVisibility: "auto", ...style }}
      {...rest}
    />
  );
}
