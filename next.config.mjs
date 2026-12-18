/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static website: `npm run build` writes plain HTML/CSS/JS to /out
  output: "export",
  // /about/ → about/index.html, so pages work on any static host
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
};

export default nextConfig;
