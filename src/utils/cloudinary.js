export const optimizeCloudinaryUrl = (url) => {
  if (!url || typeof url !== "string") return url;

  if (!url.includes("res.cloudinary.com")) return url;

  const parts = url.split("/upload/");
  if (parts.length !== 2) return url;

  // Detect if the URL is a video
  const isVideo =
    url.includes("/video/") ||
    url.match(/\.(mp4|webm|mov|ogg)$/i);

  // Apply correct Cloudinary transformations
  const transformation = isVideo
    ? "f_auto,q_auto:eco"   // Video optimization
    : "f_auto,q_auto";      // Image optimization

  return `${parts[0]}/upload/${transformation}/${parts[1]}`;
};
