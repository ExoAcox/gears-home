import react from "@vitejs/plugin-react";
import path from "path";
import magicalSvg from "vite-plugin-magical-svg";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
    plugins: [react(), magicalSvg({ target: "react" })],
    resolve: {
        alias: {
            "@app": path.join(__dirname, "./src/app/[lang]"),
            "@features": path.join(__dirname, "./src/features"),
            "@components": path.join(__dirname, "./src/components"),
            "@utils": path.join(__dirname, "./src/utils"),
            "@hooks": path.join(__dirname, "./src/utils/hooks"),
            "@libs": path.join(__dirname, "./src/utils/libs"),
            "@api": path.join(__dirname, "./src/utils/api"),
            "@functions": path.join(__dirname, "./src/utils/functions"),
            "@styles": path.join(__dirname, "./src/utils/styles"),
            "@constants": path.join(__dirname, "./src/utils/constants"),
            "@public": path.join(__dirname, "./public"),
            "@images": path.join(__dirname, "./public/images"),
        },
    },
    test: {
        globals: true,
        environment: "jsdom",
        setupFiles: "./setupTest.js",
        exclude: [...configDefaults.exclude, "**/build/**"],
        watchExclude: [...configDefaults.watchExclude, "**/build/**"],
        coverage: {
            all: true,
            exclude: [".next/**", "**/__tests__/**", "**/**.d.ts"],
            include: ["**/app/**", "**/features/**", "**/components/**", "**/utils/**"],
            reporter: ["html", "lcov"],
        },
    },
});
