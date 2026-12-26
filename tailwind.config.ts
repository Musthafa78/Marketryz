import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { brand: "#2563EB", navy: "#0B1630", ai: "#7C3AED", cyan: "#06B6D4", ink: "#101828", muted: "#667085", line: "#E4E7EC", mist: "#F5F7FA", ember: "#4F46E5" },
    fontFamily: { sans: ["Plus Jakarta Sans Variable", "Inter", "system-ui", "sans-serif"] },
    maxWidth: { wrap: "80rem" },
  } },
  plugins: [],
} satisfies Config;
