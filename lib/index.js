import { readFile, readdir } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import z from "@deepseek-ai/schemastery";

//#region lib/types/index.js
/**
 * @deepseek-ai/cupcakke-cover — node half.
 *
 * Registers a `/cupcakke` webserver prefix that serves the album-cover assets
 * bundled inside this package (`assets/`): an `index.json` listing plus the
 * image files themselves. The browser half renders the Appearance-row picker
 * and applies the frosted-glass background. The package is fully
 * self-contained: copying the whole folder into any profile's node_modules
 * and adding one loader row reproduces the exact same effect.
 */
const name = "cupcakke-cover";
/** Services required before the route seat can be claimed. */
const inject = ["webServer"];
const Config = z.object({
	albumsRoot: z.string().description("Album-cover directory override; defaults to the plugin's own assets/ folder.")
});
/** Image extensions accepted in the listing. */
const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif"]);
/** Fallback MIME per extension (content sniffing overrides this). */
const MIME = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp",
	".gif": "image/gif",
	".svg": "image/svg+xml"
};
/** Absolute path of this package's bundled album-cover assets. */
const BUNDLED_ASSETS = fileURLToPath(new URL("../assets/", import.meta.url));
/** Resolve the album root: config override, else the bundled assets folder. */
function albumsRoot(config) {
	return config.albumsRoot ? config.albumsRoot : BUNDLED_ASSETS;
}
/** Sniff the real image content type from the leading bytes (extensions lie on this machine). */
function sniffMime(head) {
	if (head.length >= 8 && head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47) return "image/png";
	if (head.length >= 3 && head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) return "image/jpeg";
	if (head.length >= 4 && head[0] === 0x52 && head[1] === 0x49 && head[2] === 0x46 && head[3] === 0x46) return "image/webp";
	return void 0;
}
function sendJson(res, status, payload) {
	const body = JSON.stringify(payload);
	res.writeHead(status, {
		"content-type": "application/json; charset=utf-8",
		"cache-control": "no-cache"
	});
	res.end(body);
}
/**
 * Build the cover listing: `[{ name, file, url }]` sorted by name.
 * @param root - absolute albums directory.
 * @returns the listing array.
 */
async function listCovers(root) {
	const entries = [];
	try {
		for (const entry of await readdir(root)) {
			if (!IMAGE_EXT.has(extname(entry).toLowerCase())) continue;
			const file = entry;
			const name2 = entry.slice(0, entry.length - extname(entry).length);
			entries.push({
				name: name2,
				file,
				url: `/cupcakke/${encodeURIComponent(file)}`
			});
		}
	} catch {
		/* missing/unreadable root -> empty listing */
	}
	return entries.sort((a, b) => a.name.localeCompare(b.name));
}
/**
 * Serve the `/cupcakke` prefix: `index.json` = cover listing, any other path =
 * one album file (traversal-guarded, content-sniffed MIME).
 */
async function serve(req, res, root) {
	if (req.method !== "GET" && req.method !== "HEAD") {
		res.writeHead(405);
		res.end();
		return;
	}
	let pathname;
	try {
		pathname = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname);
	} catch {
		res.writeHead(400);
		res.end();
		return;
	}
	if (pathname === "/cupcakke/index.json") {
		if (req.method === "HEAD") {
			res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
			res.end();
			return;
		}
		sendJson(res, 200, await listCovers(root));
		return;
	}
	if (!pathname.startsWith("/cupcakke/")) {
		res.writeHead(404);
		res.end();
		return;
	}
	const rel = pathname.slice("/cupcakke/".length);
	const target = resolve(normalize(join(root, rel)));
	if (target !== root && !target.startsWith(root + sep)) {
		res.writeHead(403);
		res.end();
		return;
	}
	try {
		const body = await readFile(target);
		const mime = sniffMime(body.subarray(0, 12)) ?? MIME[extname(target).toLowerCase()] ?? "application/octet-stream";
		res.writeHead(200, {
			"content-type": mime,
			"cache-control": "public, max-age=3600"
		});
		res.end(req.method === "HEAD" ? void 0 : body);
	} catch {
		res.writeHead(404);
		res.end();
	}
}
/**
 * Plugin body: register the albums route over the bundled assets.
 * @param ctx - plugin context carrying the webServer service.
 * @param config - validated {@link Config}.
 */
function apply(ctx, config) {
	const root = resolve(albumsRoot(config));
	ctx.effect(() => ctx.webServer.register({
		kind: "prefix",
		path: "/cupcakke",
		handler: (req, res) => void serve(req, res, root).catch(() => {
			res.writeHead(500);
			res.end();
		})
	}), "cupcakke-cover: albums route");
}
//#endregion
export { Config, apply, inject, name };
