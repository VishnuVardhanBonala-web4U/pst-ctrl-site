import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build the whole site as plain HTML/CSS/JS files into the `out` folder.
  // No server needed: it can be hosted for free (Cloudflare Pages, Netlify, GitHub Pages).
  output: "export",

  // Saves `/en/services` as `/en/services/index.html`, which every free host serves correctly.
  trailingSlash: true,

  // Image resizing needs a server, so images are used as they are.
  // Keep images small (WebP, correct size) before adding them to the `public` folder.
  images: {
    unoptimized: true,
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
