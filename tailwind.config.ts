import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}"], theme: { extend: { colors: { ink: "#090B10", panel: "#11141C", elevated: "#1A1E28", gold: "#F5B942" }, fontFamily: { sans: ["Inter", "sans-serif"] } } }, plugins: [] } satisfies Config;
