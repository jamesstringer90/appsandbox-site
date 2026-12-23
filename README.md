# App Sandbox website

This checkout serves the 15 pages in [sitemap.xml](sitemap.xml) and their interactive desktops. The site uses root-relative links. Serve the checkout at the root of an HTTP origin with directory indexes enabled. The generated files are committed, so a static host needs no build step or external asset service.

## Hosting

- Keep the repository’s `CNAME` and `.nojekyll` for GitHub Pages. Configure other hosts to use `404.html` for missing pages.
- Serve `.gz` and `.bin` files as opaque bytes, without setting `Content-Encoding: gzip` on the stored payload. The scene decoders decompress the data themselves.
- The SDK, fonts, scripts, textures and meshes are local. Installer buttons link to version 0.1.19 on GitHub Releases. [checksums.json](checksums.json) lists the published hashes and sizes.
- For the original download proxy, legacy redirects and HTTP headers, run `node worker/build.mjs` and deploy `dist/worker.mjs` as a module Worker. This build restores the same-origin installer links and streams only the files in [worker/packages.json](worker/packages.json).

## Editing and validation

Use Node.js 22.14+ or 24. No npm packages are required.

| Editable inputs | Generated files |
| --- | --- |
| [Orbit Studio](source/orbit-studio/) including Suzanne | `motion/design-build.js` |
| [Client guide](source/client-guide.mjs) and `motion/app-documents.js` | `motion/client-guide.js` |
| [PULSE](motion/pulse/) scripts | `motion/pulse/scene.js` |
| [Game](motion/game/) scripts and `motion/desktops.js` | `motion/game/scene.js` |
| `404/index.html` | `404.html` |

After editing these inputs, run `node source/build.mjs`. Run `node source/check.mjs` to rebuild, check for stale outputs, validate page references and mesh layouts, and test the Worker routes and download metadata. Commit regenerated files with their inputs.

The desktop, game, PULSE, orbital workshop and standalone playtest each use their own assets. Keep the files for embedded and standalone experiences together, including the separate texture sets.

## Credits

See [LICENSE](LICENSE), [asset credits](licenses/ATTRIBUTION.txt), the [asset map](licenses/ASSET-MAP.txt), [Inter](media/OFL.txt) and [xterm.js](motion/xterm-LICENSE.txt). Orbit Studio includes Suzanne geometry from Blender. Its [source](source/orbit-studio/main.js), [modification notice](motion/ATTRIBUTION.txt) and [GPL](motion/suzanne-GPL.txt) accompany the runtime. The credits record the original provenance and outstanding redistribution questions for third-party artwork.
