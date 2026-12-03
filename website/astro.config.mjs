import { defineConfig } from "astro/config";

// A static site: plain HTML and CSS, plus one small script for the scroll animations.
export default defineConfig({
	// Served by GitHub Pages at nebula.rune.ai (used for canonical and social links).
	site: "https://nebula.rune.ai",
	base: "/",
	build: { inlineStylesheets: "auto" },
	devToolbar: { enabled: false },
	image: { layout: "constrained" },
	vite: { build: { assetsInlineLimit: 0 } },
});
