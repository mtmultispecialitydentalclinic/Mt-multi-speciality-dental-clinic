export function getOptimizedCloudinaryUrl(
  url: string | null | undefined,
  options?: { width?: number; height?: number; crop?: string }
): string {
  if (!url) return "";
  if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
    return url;
  }
  const transforms = ["f_auto", "q_auto:best"];
  if (options?.width) transforms.push(`w_${options.width}`);
  if (options?.height) transforms.push(`h_${options.height}`);
  if (options?.crop) transforms.push(`c_${options.crop}`);

  return url.replace("/upload/", `/upload/${transforms.join(",")}/`);
}
