import type { Config } from "tailwindcss";

const colors = require("./src/utils/styles/theme/colors.json");
const fontSize = require("./src/utils/styles/theme/fonts.json");
const boxShadow = require("./src/utils/styles/theme/shadows.json");

const fontKeys = Object.keys(fontSize);
const fontSafeList = [...fontKeys.map((font) => `text-${font}`), ...fontKeys.map((font) => `md:text-${font}`)];

const config: Config = {
    safelist: [...fontSafeList],
    content: ["./src/features/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
    darkMode: "class",
    theme: {
        screens: {
            "2xl": { max: "1535px" },
            xl: { max: "1279px" },
            lg: { max: "1023px" },
            md: { max: "767px" },
            sm: { max: "579px" },
            xs: { max: "359px" },
        },
        extend: {
            colors,
            fontSize,
            boxShadow,
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
                inter: ["var(--font-inter)", "sans-serif"],
            },
            backgroundImage: {
                "gradient-120": "linear-gradient(120deg, var(--tw-gradient-stops))",
                "radial-gradient": "radial-gradient(circle at center, var(--tw-gradient-stops) 10%)",
            },
            borderRadius: {
                "3xl": "1.25rem",
                "4xl": "1.5rem",
                "5xl": "1.75rem",
            },
            spacing: {
                4.5: "1.125rem",
                5.5: "1.375rem",
                9: "2.25rem",
                17: "4.25rem",
                18: "4.5rem",
            },
            margin: {
                navbar: "4.25rem",
            },
            height: {
                navbar: "4.25rem",
            },
            maxWidth: {
                default: "1280px",
            },
        },
    },
    plugins: [require("tailwindcss-debug-screens")],
};
export default config;
