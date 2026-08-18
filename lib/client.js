window.__ModuleLoader__.load({
	id: "cupcakke-cover",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		const { jsx, jsxs, Fragment } = react_jsx_runtime;
		const { useSyncExternalStore, useEffect, useState } = react;
		//#region frosted-background stylesheet
		const FROSTED_TAG = "cupcakke-cover/frosted.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(FROSTED_TAG) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "cupcakke-cover";
			tag.dataset.pluginCss = FROSTED_TAG;
			tag.textContent = `
/* cupcakke-cover: frosted-glass album background + palette adaptation.
   Everything is scoped under html[data-cc-cover]; no cover selected = inert. */
html[data-cc-cover] body {
	--dsw-alias-bg-base: var(--cc-glass-base, rgba(26, 26, 32, 0.34));
	--dsw-alias-bg-layer-1: var(--cc-glass-layer, rgba(34, 34, 42, 0.42));
	--dsw-alias-bg-layer-2: var(--cc-glass-layer, rgba(34, 34, 42, 0.42));
	--dsw-alias-bg-layer-3: var(--cc-glass-layer, rgba(34, 34, 42, 0.42));
	--dsw-alias-bg-mask-1: var(--cc-glass-mask, rgba(8, 8, 12, 0.42));
	--dsw-alias-bg-mask-2: var(--cc-glass-mask, rgba(8, 8, 12, 0.46));
	--dsw-alias-bg-mask-3: var(--cc-glass-mask, rgba(8, 8, 12, 0.52));
	--dsw-alias-bg-overlay: var(--cc-glass-layer, rgba(34, 34, 42, 0.42));
	--dsw-alias-bg-module-platform: var(--cc-glass-panel, rgba(32, 32, 40, 0.48));
	--dsw-alias-bg-multi-select: var(--cc-glass-layer, rgba(34, 34, 42, 0.42));
	--dsw-specific-sidebar-fill: var(--cc-glass-sidebar, rgba(28, 28, 36, 0.38));
	--dsw-specific-sidebar-nav-item-hover: var(--cc-interactive-hover, rgba(128, 128, 140, 0.14));
	--dsw-specific-sidebar-nav-item-active: var(--cc-glass-panel, rgba(32, 32, 40, 0.48));
	--dsw-specific-sidebar-nav-item-active-accent: var(--cc-accent, #4f8cff);
	--dsw-specific-input-major: var(--cc-glass-panel, rgba(32, 32, 40, 0.48));
	--dsw-specific-selector: var(--cc-glass-panel, rgba(32, 32, 40, 0.48));
	--dsw-specific-bubble: var(--cc-glass-bubble, rgba(46, 96, 255, 0.4));
	--dsw-specific-tip: var(--cc-glass-panel, rgba(32, 32, 40, 0.48));
	--dsw-specific-menu: var(--cc-glass-panel, rgba(32, 32, 40, 0.48));
	--dsw-alias-state-success-primary: var(--cc-accent, #4f8cff);
	--dsw-alias-state-business-primary: var(--cc-accent, #4f8cff);
	--dsw-alias-border-l1: var(--cc-glass-border, rgba(255, 255, 255, 0.14));
	--dsw-alias-border-l2: var(--cc-glass-border, rgba(255, 255, 255, 0.14));
	--dsw-alias-border-l2-darkmode-thin: var(--cc-glass-border, rgba(255, 255, 255, 0.14));
	--dsw-alias-border-l3: var(--cc-glass-border-strong, rgba(255, 255, 255, 0.2));
	--dsw-alias-border-l4: var(--cc-glass-border-strong, rgba(255, 255, 255, 0.2));
	--dsw-alias-brand-primary: var(--cc-accent, #4f8cff);
	--dsw-alias-label-primary: var(--cc-text, #ececef);
	--dsw-alias-label-secondary: var(--cc-text-secondary, rgba(236, 236, 239, 0.68));
	--dsw-alias-label-tertiary: var(--cc-text-secondary, rgba(236, 236, 239, 0.68));
	--dsw-alias-label-caption: var(--cc-text-secondary, rgba(236, 236, 239, 0.68));
	--dsw-alias-label-dimmed: var(--cc-text-dimmed, rgba(236, 236, 239, 0.5));
	--dsw-alias-button-primary-fill: var(--cc-accent, #4f8cff);
	--dsw-alias-button-primary-hover: color-mix(in srgb, var(--cc-accent, #4f8cff) 82%, #000);
	--dsw-alias-button-primary-dimmed: color-mix(in srgb, var(--cc-accent, #4f8cff) 26%, transparent);
	--dsw-alias-button-contrast-fill: var(--cc-accent-contrast, #ffffff);
	--dsw-alias-button-floating-fill: var(--cc-glass-panel, rgba(32, 32, 40, 0.48));
	--dsw-alias-button-elevated-fill: var(--cc-glass-layer, rgba(34, 34, 42, 0.42));
	--dsw-alias-button-tool-bar-fill: var(--cc-glass-layer, rgba(34, 34, 42, 0.5));
	--dsw-alias-interactive-bg-hover: var(--cc-interactive-hover, rgba(128, 128, 140, 0.14));
	--dsw-alias-interactive-bg-active: var(--cc-interactive-active, rgba(128, 128, 140, 0.22));
	--dsw-alias-interactive-bg-hover-accent: var(--cc-accent-soft, rgba(79, 140, 255, 0.28));
	--dsw-alias-markdown-inline-code: var(--cc-glass-layer, rgba(34, 34, 42, 0.42));
	--dsw-alias-markdown-code-block: var(--cc-glass-code, rgba(16, 16, 22, 0.48));
	--dsw-alias-markdown-code-block-banner: var(--cc-glass-code-banner, rgba(26, 26, 34, 0.58));
	accent-color: var(--cc-accent, #4f8cff);
}
/* frosted-glass backdrop: the cover, heavily blurred, darkened, slightly zoomed */
html[data-cc-cover] body::before {
	content: "";
	position: fixed;
	inset: 0;
	z-index: -2;
	background:
		linear-gradient(var(--cc-glass-tint, rgba(8, 8, 14, 0.28)), var(--cc-glass-tint, rgba(8, 8, 14, 0.28))) center / 100% 100% no-repeat,
		var(--cc-bg-image, none) center / cover no-repeat;
	transform: scale(1.1);
	filter: blur(10px) saturate(1.3);
}
/* centered album artwork on frosted glass: light frost + glass frame */
html[data-cc-cover] body::after {
	content: "";
	position: fixed;
	left: 50%;
	top: 50%;
	transform: translate(-50%, -50%);
	z-index: -1;
	width: min(74vw, 56vh);
	height: min(74vw, 56vh);
	background-image: var(--cc-bg-image, none);
	background-size: cover;
	background-position: center;
	border-radius: 18px;
	box-shadow: 0 30px 90px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.14);
	filter: saturate(1.15);
}
/* the app frame is a glass pane: it frosts whatever sits behind it */
html[data-cc-cover] [data-slot="root"] > div {
	backdrop-filter: blur(5px) saturate(1.4);
}
html[data-cc-cover] ::selection {
	background: var(--cc-accent-soft, rgba(79, 140, 255, 0.32));
	color: var(--cc-accent-contrast, #ffffff);
}
`;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region settings-row stylesheet
		const ROW_TAG = "cupcakke-cover/row.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(ROW_TAG) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "cupcakke-cover";
			tag.dataset.pluginCss = ROW_TAG;
			tag.textContent = `
.cc-row { border-bottom: 1px solid var(--dsw-alias-border-l2); display: flex; flex-direction: column; gap: 12px; padding: 16px 0; }
.cc-head { display: flex; flex-direction: column; gap: 2px; }
.cc-title { color: var(--dsw-alias-label-primary); font-size: 14px; line-height: 22px; }
.cc-sub { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.cc-grid { display: flex; flex-wrap: wrap; gap: 10px; }
.cc-chip {
	box-sizing: border-box;
	border: 1px solid var(--dsw-alias-border-l2);
	background: transparent;
	color: var(--dsw-alias-label-primary);
	border-radius: 12px;
	padding: 8px;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 6px;
	cursor: pointer;
	width: 96px;
	font: inherit;
}
.cc-chip:hover:not(.cc-selected) { background: var(--dsw-alias-interactive-bg-hover); }
.cc-chip.cc-selected { border-color: var(--cc-accent, var(--dsw-alias-brand-primary)); box-shadow: 0 0 0 2px var(--cc-accent-soft, transparent); }
.cc-thumb { width: 80px; height: 80px; object-fit: cover; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); display: block; }
.cc-noneThumb { width: 80px; height: 80px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); display: flex; align-items: center; justify-content: center; font-size: 28px; color: var(--dsw-alias-label-secondary); }
.cc-name { font-size: 12px; line-height: 16px; max-width: 80px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cc-hint { color: var(--dsw-alias-label-secondary); font-size: 13px; }
`;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region logo-replacement stylesheet
		const LOGO_TAG = "cupcakke-cover/logo.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(LOGO_TAG) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "cupcakke-cover";
			tag.dataset.pluginCss = LOGO_TAG;
			tag.textContent = `
/* Replace the top-left "DeepSeek Harness" brand mark with the cupcakke logo.
   Gated on :has() — a browser without it keeps the original wordmark. */
@supports selector(:has(*)) {
	/* wide sidebar: hide the wordmark svg, paint the logo onto its button
	   (explicit height — the hidden svg was the button's only sizing child).
	   --cc-logo-image is pinned by loadLogo() as a data: URL so the logo
	   renders regardless of the server's content-type. */
	[data-slot="sidebar"] svg[viewBox="0 0 182 24"] { display: none; }
	[data-slot="sidebar"] button:has(> svg[viewBox="0 0 182 24"]) {
		height: 44px;
		background-image: var(--cc-logo-image, url("/cupcakke/logo/deekpsee.svg"));
		background-size: contain;
		background-position: left center;
		background-repeat: no-repeat;
	}
	/* collapsed rail: hide the whale fish, show the logo in the toggle button */
	[data-slot="sidebar"] svg[viewBox="0 0 23.16 17.04"] { display: none; }
	[data-slot="sidebar"] button:has(> svg[viewBox="0 0 23.16 17.04"]) {
		position: relative;
	}
	[data-slot="sidebar"] button:has(> svg[viewBox="0 0 23.16 17.04"])::before {
		content: "";
		position: absolute;
		inset: 0;
		background-image: var(--cc-logo-image, url("/cupcakke/logo/deekpsee.svg"));
		background-size: contain;
		background-position: center;
		background-repeat: no-repeat;
		border-radius: 50%;
	}
}
`;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region durable selection (browser-local; the host settings seam only exposes allowlisted namespaces)
		const STORAGE_KEY = "cupcakke.cover";
		const CHANGE_EVENT = "cupcakke:cover";
		const listeners = /* @__PURE__ */ new Set();
		function readCover() {
			try {
				return localStorage.getItem(STORAGE_KEY) ?? "";
			} catch {
				return "";
			}
		}
		function writeCover(file) {
			try {
				localStorage.setItem(STORAGE_KEY, file);
			} catch {
				/* storage unavailable — session-only */
			}
		}
		function clearCover() {
			try {
				localStorage.removeItem(STORAGE_KEY);
			} catch {
				/* ignore */
			}
		}
		function notifyCover() {
			for (const listener of [...listeners]) listener();
		}
		/** Subscribe to cover changes (same-tab custom event + cross-tab storage events). */
		function subscribeCover(listener) {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		}
		/**
		* Apply (or clear) the cover: toggles `data-cc-cover` on <html>, points the
		* background at the album file, re-derives the palette, and notifies the row.
		* @param file - cover file name (e.g. "Eden.png"), or empty to disable.
		*/
		function applyCover(file) {
			const root = document.documentElement;
			if (!file) {
				root.removeAttribute("data-cc-cover");
				return;
			}
			const url = "/cupcakke/" + encodeURIComponent(file);
			root.setAttribute("data-cc-cover", file);
			root.style.setProperty("--cc-bg-image", `url("${url}")`);
			void samplePalette(url).then((palette) => {
				if (palette !== null) applyPalette(palette);
			}).catch(() => {
				/* keep the CSS fallback palette */
			});
		}
		/**
		* Persist and apply a selection. No-op writes are still applied so the
		* palette re-derives deterministically.
		* @param file - cover file name, or empty to clear.
		*/
		function selectCover(file) {
			if (file) writeCover(file);
			else clearCover();
			applyCover(file);
			notifyCover();
		}
		//#endregion
		//#region palette sampling
		function rgbToHsl(r, g, b) {
			r /= 255;
			g /= 255;
			b /= 255;
			const max = Math.max(r, g, b);
			const min = Math.min(r, g, b);
			const l = (max + min) / 2;
			if (max === min) return [0, 0, l];
			const d = max - min;
			const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
			let h;
			if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
			else if (max === g) h = (b - r) / d + 2;
			else h = (r - g) / d + 4;
			return [h * 60, s, l];
		}
		function relativeLuminance(r, g, b) {
			const f = (v) => {
				const c = v / 255;
				return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
			};
			return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
		}
		function loadImage(url) {
			return new Promise((resolve, reject) => {
				const img = new Image();
				img.decoding = "async";
				img.onload = () => resolve(img);
				img.onerror = () => reject(new Error("image load failed"));
				img.src = url;
			});
		}
		/**
		* Downscale the cover to a 48x48 grid and derive { accent, hue, sat, isDark }.
		* The accent is the most "colorful" pixel; the tint hue follows it; text
		* polarity follows the average lightness.
		*/
		async function samplePalette(url) {
			const img = await loadImage(url);
			const size = 48;
			const canvas = document.createElement("canvas");
			canvas.width = size;
			canvas.height = size;
			const g = canvas.getContext("2d", { willReadFrequently: true });
			g.drawImage(img, 0, 0, size, size);
			const data = g.getImageData(0, 0, size, size).data;
			let sumR = 0, sumG = 0, sumB = 0, lumSum = 0, n = 0;
			let best = null, bestScore = -1;
			for (let i = 0; i < data.length; i += 4) {
				const r = data[i], gr = data[i + 1], b = data[i + 2], a = data[i + 3];
				if (a < 125) continue;
				const [h, s, l] = rgbToHsl(r, gr, b);
				sumR += r;
				sumG += gr;
				sumB += b;
				lumSum += l;
				n += 1;
				if (s > 0.18 && l > 0.15 && l < 0.85) {
					const score = s * (1 - Math.abs(l - 0.5));
					if (score > bestScore) {
						bestScore = score;
						best = [r, gr, b];
					}
				}
			}
			if (n === 0) return null;
			const avgL = lumSum / n;
			const accent = best === null ? [Math.round(sumR / n), Math.round(sumG / n), Math.round(sumB / n)] : best;
			const [ah, as] = rgbToHsl(accent[0], accent[1], accent[2]);
			return {
				accent,
				hue: Math.round(ah),
				sat: Math.min(1, Math.max(0.35, as)),
				isDark: avgL < 0.45
			};
		}
		/** Write the derived palette onto the CSS custom properties. */
		function applyPalette(palette) {
			const root = document.documentElement;
			const [ar, ag, ab] = palette.accent;
			const accentContrast = relativeLuminance(ar, ag, ab) > 0.5 ? "#141418" : "#ffffff";
			const text = palette.isDark ? "#ececf0" : "#17171c";
			const textSecondary = palette.isDark ? "rgba(236,236,240,0.72)" : "rgba(23,23,28,0.68)";
			const sat = Math.round(palette.sat * 100);
			root.style.setProperty("--cc-accent", `rgb(${ar},${ag},${ab})`);
			root.style.setProperty("--cc-accent-contrast", accentContrast);
			root.style.setProperty("--cc-accent-soft", `rgba(${ar},${ag},${ab},0.28)`);
			root.style.setProperty("--cc-text", text);
			root.style.setProperty("--cc-text-secondary", textSecondary);
			root.style.setProperty("--cc-glass-tint", palette.isDark ? `hsla(${palette.hue},${Math.round(sat * 0.45)}%,8%,0.26)` : `hsla(${palette.hue},${Math.round(sat * 0.45)}%,96%,0.24)`);
			root.style.setProperty("--cc-glass-base", palette.isDark ? `hsla(${palette.hue},${Math.round(sat * 0.22)}%,13%,0.4)` : `hsla(${palette.hue},${Math.round(sat * 0.22)}%,93%,0.4)`);
			root.style.setProperty("--cc-glass-layer", palette.isDark ? `hsla(${palette.hue},${Math.round(sat * 0.2)}%,19%,0.38)` : `hsla(${palette.hue},${Math.round(sat * 0.2)}%,88%,0.38)`);
			root.style.setProperty("--cc-glass-sidebar", palette.isDark ? `hsla(${palette.hue},${Math.round(sat * 0.24)}%,15%,0.42)` : `hsla(${palette.hue},${Math.round(sat * 0.24)}%,91%,0.42)`);
			root.style.setProperty("--cc-glass-panel", palette.isDark ? `hsla(${palette.hue},${Math.round(sat * 0.22)}%,22%,0.46)` : `hsla(${palette.hue},${Math.round(sat * 0.22)}%,86%,0.46)`);
			root.style.setProperty("--cc-glass-mask", palette.isDark ? "rgba(6, 6, 10, 0.42)" : "rgba(10, 10, 14, 0.3)");
			root.style.setProperty("--cc-glass-code", palette.isDark ? `hsla(${palette.hue},${Math.round(sat * 0.14)}%,9%,0.5)` : `hsla(${palette.hue},${Math.round(sat * 0.14)}%,90%,0.5)`);
			root.style.setProperty("--cc-glass-code-banner", palette.isDark ? `hsla(${palette.hue},${Math.round(sat * 0.16)}%,13%,0.58)` : `hsla(${palette.hue},${Math.round(sat * 0.16)}%,88%,0.6)`);
			root.style.setProperty("--cc-glass-bubble", palette.isDark ? `hsla(${palette.hue},${Math.round(sat * 0.32)}%,24%,0.5)` : `hsla(${palette.hue},${Math.round(sat * 0.22)}%,90%,0.58)`);
			root.style.setProperty("--cc-glass-border", palette.isDark ? `hsla(${palette.hue},${Math.round(sat * 0.3)}%,72%,0.16)` : `hsla(${palette.hue},${Math.round(sat * 0.3)}%,26%,0.16)`);
			root.style.setProperty("--cc-glass-border-strong", palette.isDark ? `hsla(${palette.hue},${Math.round(sat * 0.3)}%,72%,0.24)` : `hsla(${palette.hue},${Math.round(sat * 0.3)}%,26%,0.24)`);
			root.style.setProperty("--cc-interactive-hover", palette.isDark ? "rgba(236,236,240,0.1)" : "rgba(23,23,28,0.08)");
			root.style.setProperty("--cc-interactive-active", palette.isDark ? "rgba(236,236,240,0.18)" : "rgba(23,23,28,0.14)");
			root.style.setProperty("--cc-text-dimmed", palette.isDark ? "rgba(236,236,240,0.5)" : "rgba(23,23,28,0.5)");
		}
		//#endregion
		//#region locale dictionaries
		/** `cupcakke` namespace dictionaries (the settings row's copy). */
		const zh = {
			"row.title": "Cupcakke 封面背景",
			"row.subtitle": "选择专辑封面作为背景（磨砂玻璃质感，控件自动适配封面色调）",
			"row.none": "默认背景",
			"row.loading": "读取封面中…",
			"row.failed": "封面列表加载失败"
		};
		const en = {
			"row.title": "Cupcakke cover background",
			"row.subtitle": "Use an album cover as the background (frosted glass, controls tinted to match)",
			"row.none": "Default",
			"row.loading": "Loading covers…",
			"row.failed": "Failed to load covers"
		};
		//#endregion
		//#region settings row
		/**
		* Appearance-row picker: a chip per album cover plus a "default" chip.
		* Reads the durable cover selection and writes it straight back.
		* @param props - composed slot props ({ t } via the inject factory).
		* @returns the row element tree.
		*/
		function CoverRow({ t }) {
			const selected = useSyncExternalStore(subscribeCover, readCover);
			const [covers, setCovers] = useState(null);
			const [failed, setFailed] = useState(false);
			useEffect(() => {
				let alive = true;
				fetch("/cupcakke/index.json", { headers: { accept: "application/json" } })
					.then((response) => {
						if (!response.ok) throw new Error(String(response.status));
						return response.json();
					})
					.then((list) => {
						if (alive) setCovers(list);
					})
					.catch(() => {
						if (alive) setFailed(true);
					});
				return () => {
					alive = false;
				};
			}, []);
			const chip = (file, thumb, label, key) => jsxs("button", {
				type: "button",
				className: "cc-chip" + (selected === file ? " cc-selected" : ""),
				"aria-pressed": selected === file,
				onClick: () => selectCover(file),
				children: [thumb, jsx("span", { className: "cc-name", children: label })]
			}, key);
			return jsxs("div", {
				className: "cc-row",
				children: [
					jsxs("div", {
						className: "cc-head",
						children: [jsx("div", { className: "cc-title", children: t("row.title") }), jsx("div", { className: "cc-sub", children: t("row.subtitle") })]
					}),
					jsx("div", {
						className: "cc-grid",
						children: covers === null
							? jsx("div", { className: "cc-hint", children: failed ? t("row.failed") : t("row.loading") })
							: jsxs(Fragment, {
								children: [
									chip("", jsx("div", { className: "cc-noneThumb", children: "\u2298" }), t("row.none"), "none"),
									covers.map((item) => chip(item.file, jsx("img", { className: "cc-thumb", src: item.url, alt: item.name, loading: "lazy" }), item.name, item.file))
								]
							})
					})
				]
			});
		}
		//#endregion
		//#region client plugin body
		const NS = "cupcakke";
		const inject = ["slots", "locale"];
		/** Logo asset URL served by the plugin's own route. */
		const LOGO_URL = "/cupcakke/logo/deekpsee.svg";
		/**
		* Fetch the logo and pin it as an inline `data:` URL on `--cc-logo-image`.
		* The running host serves `.svg` as octet-stream (the MIME map addition
		* only lands after a restart), which Chrome refuses to decode as an image;
		* a data: URL carries its own MIME and always renders. Re-runs on every
		* page load, so swapping the asset file is picked up on refresh.
		*/
		function loadLogo() {
			if (typeof document === "undefined") return;
			const root = document.documentElement;
			fetch(LOGO_URL, { headers: { accept: "image/svg+xml" } })
				.then((response) => {
					if (!response.ok) throw new Error(String(response.status));
					return response.text();
				})
				.then((svgText) => {
					root.style.setProperty("--cc-logo-image", `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgText)}")`);
				})
				.catch(() => {
					/* keep the CSS fallback url() */
				});
		}
		/**
		* Client plugin body: register the dictionaries, apply the persisted cover
		* at boot, keep it in sync across tabs, and seat the Appearance-row picker
		* into the General section's item slot.
		* @param ctx - client cordis context.
		*/
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, { zh, en }), "cupcakke-cover: dictionaries");
			const sync = () => {
				applyCover(readCover());
				notifyCover();
			};
			ctx.effect(() => {
				if (typeof window === "undefined") return;
				const onStorage = (event) => {
					if (event.key === STORAGE_KEY) sync();
				};
				const onChange = () => sync();
				window.addEventListener("storage", onStorage);
				window.addEventListener(CHANGE_EVENT, onChange);
				return () => {
					window.removeEventListener("storage", onStorage);
					window.removeEventListener(CHANGE_EVENT, onChange);
				};
			}, "cupcakke-cover: change listeners");
			applyCover(readCover());
			loadLogo();
			ctx.slots.inject("settings.general.item", () => ctx.slots.register({
				name: "settings.general.item",
				id: "cupcakke-cover",
				order: 20,
				locale: NS,
				inject: () => ({})
			}, CoverRow));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
