import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // año del build para el © del footer: se calcula una vez acá y Next lo inserta como texto fijo
  // en el bundle (nada de new Date() en el render, que con Cache Components rompe el prerender)
  env: {
    ANIO_BUILD: String(new Date().getFullYear()),
  },
  partialPrefetching: true,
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
