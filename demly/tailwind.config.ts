import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        demly: {
          blue: "#1E6FD9",
          blueDark: "#144F9E",
          blueDeep: "#0C2E5C",
          ink: "#0B1220",
          paper: "#FFFFFF",
          mist: "#F3F7FD",
          line: "#DCE7F7",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      borderRadius: {
        block: "6px",
      },
    },
  },
  plugins: [],
};
export default config;
