/** @type {import('next').NextConfig} */
// import { setupDevPlatform } from "@cloudflare/next-on-pages/next-dev";

const nextConfig = {
  reactStrictMode: false, // Disable React Strict Mode
  images: {
    domains: ["static.joinbelive.com", "static.joinhype.live", "imagedelivery.net"], // Add external image domains here
  },
};

// if (process.env.NODE_ENV === "development") {
//   await setupDevPlatform();
// }

export default nextConfig;
