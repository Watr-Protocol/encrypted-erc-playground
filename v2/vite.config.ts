import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { nodePolyfills } from "vite-plugin-node-polyfills";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
	plugins: [
		react(),
		nodePolyfills({
			include: ["crypto", "buffer", "stream", "util", "process"],
			globals: {
				Buffer: true,
				global: true,
				process: true,
			},
		}),
	],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./", import.meta.url)),
			"node:crypto": "crypto",
			"node:buffer": "buffer",
			"node:stream": "stream",
			"node:util": "util",
			"node:process": "process",
		},
	},
	server: {
		port: 3001,
		open: true,
	},
	build: {
		outDir: "dist",
		sourcemap: true,
	},
});