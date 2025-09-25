import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["openweathermap.org"], // izinkan load gambar dari domain ini
  },
};

export default nextConfig;
