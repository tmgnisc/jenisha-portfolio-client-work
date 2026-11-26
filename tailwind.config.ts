import type { Config } from "tailwindcss";

const config: Config = {
  // Scan the app shell + any new React components for Tailwind classes.
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
  ],
  // IMPORTANT: preflight is disabled on purpose.
  // The ported site ships Webflow's own normalize/reset + component styles.
  // Tailwind's preflight would override Webflow margins/box-sizing/etc. and
  // visibly change the UI. Tailwind utilities remain available for new work.
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
