import React from "react";
import { optimizeCloudinaryUrl } from "../utils/cloudinary";

export default function LazyImage({ src, alt, className, style, ...rest }) {
  const optimizedSrc = optimizeCloudinaryUrl(src);

  return (
    <img
      src={optimizedSrc}
      alt={alt}
      decoding="async"
      className={className}
      style={{ contentVisibility: "auto", ...style }}
      {...rest}
    />
  );
}
