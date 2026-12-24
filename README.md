# App Sandbox website

This checkout serves 17 pages in five languages (85 URLs) listed in [sitemap.xml](sitemap.xml) and their interactive desktops. The site uses root-relative links. Serve the checkout at the root of an HTTP origin with directory indexes enabled. The generated files are committed, so a static host needs no build step or external asset service.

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
| [PULSE](motion/pulse/) scripts | `motion/pulse/scene.js` |
| [Game](motion/game/) scripts and `motion/desktops.js` | `motion/game/scene.js` |
| `404/index.html` | `404.html` |

After editing these inputs, run `node source/build.mjs`. Run `node source/check.mjs` to rebuild, check for stale outputs, validate page references and mesh layouts, and test the Worker routes and download metadata. Commit regenerated files with their inputs.

The desktop, game, PULSE, orbital workshop and standalone playtest each use their own assets. Keep the files for embedded and standalone experiences together, including the separate texture sets.

## Languages

English is served at the root. Simplified Chinese, Traditional Chinese, Japanese and Korean use `/zh-cn/`, `/zh-tw/`, `/ja/` and `/ko/`. The header menu remembers the selected language. On an unprefixed URL, the saved choice takes priority over the browser language. Use `?lang=en` to select English.

The [localization sources](source/localization/) include the page catalogs and demo translations. To reproduce this release, use the English commit immediately before localization as the input. Run from the repository root with Python 3, Beautiful Soup 4, html5lib, lxml, opencc-python-reimplemented and Node.js installed.

```sh
work=$(mktemp -d)
mkdir -p "$work/english-source"
git archive b3ec71e0888c08f7b38bccda38cbe76f34555e0e | tar -xf - -C "$work/english-source"
cp -R source/localization "$work/"
cp favicon.ico favicon-32x32.png favicon-96x96.png apple-touch-icon.png "$work/english-source/"
for locale in ja ko zh-cn zh-tw; do
  mkdir -p "$work/dist/$locale"
  cp -R "$locale/media" "$work/dist/$locale/"
done
(cd "$work/localization" && python3 build.py && python3 verify.py && node checklang.cjs)
```

Review changes in `$work/dist` against the checkout before copying them over. Carry forward any subsequent English edits in the input first. The language catalogs use the IDs in `strings.json`. To regenerate the translated cards and diagrams, run `inkscape icon.svg -w 120 -o icon.png` and `node artwork.cjs` in the temporary localization folder with ImageMagick 7 and Noto Sans CJK installed.

## Credits

See [LICENSE](LICENSE), [asset credits](licenses/ATTRIBUTION.txt), the [asset map](licenses/ASSET-MAP.txt), [Inter](media/OFL.txt) and [xterm.js](motion/xterm-LICENSE.txt). Orbit Studio includes Suzanne geometry from Blender. Its [source](source/orbit-studio/main.js), [modification notice](motion/ATTRIBUTION.txt) and [GPL](motion/suzanne-GPL.txt) accompany the runtime. The credits record the original provenance and outstanding redistribution questions for third-party artwork.
