import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/image-loader.ts",
    deviceSizes: [400, 480, 640, 750, 960, 1280, 1600, 1920],
    imageSizes: [48, 96, 160, 240, 320],
  },
};

export default nextConfig;
