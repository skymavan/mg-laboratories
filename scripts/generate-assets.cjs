/* eslint-disable */
// Generates static brand assets (icons + OpenGraph image) with sharp.
// Run via: pnpm generate:assets  (after pnpm install)
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const BRAND = "#1f9d6b";
const BRAND_DEEP = "#155e3f";
const TEAL = "#1d9fae";

const PUBLIC = path.resolve(__dirname, "..", "public");
const APP = path.resolve(__dirname, "..", "src", "app");

function crossSvg(size, bgFill, markFill) {
  const s = size;
  const stroke = Math.round(s * 0.16);
  const pad = stroke;
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
      <rect width="${s}" height="${s}" rx="${Math.round(s * 0.22)}" fill="${bgFill}"/>
      <circle cx="${s / 2}" cy="${s / 2}" r="${Math.round(s * 0.17)}" fill="${markFill}"/>
      <path d="M${s / 2} ${pad} v ${s - pad * 2} M${pad} ${s / 2} h ${s - pad * 2}"
        stroke="${bgFill}" stroke-width="${stroke}" stroke-linecap="round"/>
    </svg>`,
  );
}

function ogSvg() {
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${BRAND_DEEP}"/>
          <stop offset="0.55" stop-color="${BRAND}"/>
          <stop offset="1" stop-color="${TEAL}"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <g opacity="0.16" fill="#ffffff">
        ${Array.from({ length: 12 }, (_, r) =>
          Array.from({ length: 22 }, (_, c) =>
            `<circle cx="${60 + c * 52}" cy="${50 + r * 50}" r="2.4"/>`,
          ).join(""),
        ).join("")}
      </g>
      <g transform="translate(96 150)">
        <rect width="92" height="92" rx="24" fill="#ffffff" opacity="0.95"/>
        <circle cx="46" cy="46" r="20" fill="${BRAND_DEEP}"/>
        <path d="M46 18 v56 M18 46 h56" stroke="#ffffff" stroke-width="13" stroke-linecap="round"/>
      </g>
      <text x="96" y="340" font-family="Arial, Helvetica, sans-serif" font-size="92" font-weight="700" fill="#ffffff" letter-spacing="-3">MG Laboratories</text>
      <text x="98" y="406" font-family="Arial, Helvetica, sans-serif" font-size="38" font-weight="500" fill="#eafff5">Science you can trust, care you can feel.</text>
      <text x="98" y="486" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="500" fill="#bfeee0">Mother &amp; Child Health  ·  Respiratory Care  ·  Wellness</text>
    </svg>`,
  );
}

function pngToIco(pngBuffer, width, height) {
  // Minimal ICO container wrapping a single PNG entry.
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type = icon
  header.writeUInt16LE(1, 4); // count
  const entry = Buffer.alloc(16);
  // 0 means 256; otherwise store the byte-sized dimension.
  entry.writeUInt8(width >= 256 ? 0 : width, 0); // width
  entry.writeUInt8(height >= 256 ? 0 : height, 1); // height
  entry.writeUInt8(0, 2); // color count
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // planes
  entry.writeUInt16LE(32, 6); // bit count
  entry.writeUInt32LE(pngBuffer.length, 8); // bytes in res
  entry.writeUInt32LE(22, 12); // image offset (6 + 16)
  return Buffer.concat([header, entry, pngBuffer]);
}

async function main() {
  fs.mkdirSync(PUBLIC, { recursive: true });
  fs.mkdirSync(APP, { recursive: true });

  await sharp(crossSvg(512, BRAND, "#ffffff")).png().toFile(path.join(APP, "icon.png"));
  await sharp(crossSvg(180, BRAND, "#ffffff")).png().toFile(path.join(APP, "apple-icon.png"));

  const faviconPng = await sharp(crossSvg(48, BRAND_DEEP, "#ffffff")).png().toBuffer();
  fs.writeFileSync(path.join(APP, "favicon.ico"), pngToIco(faviconPng, 48, 48));

  await sharp(ogSvg()).png().toFile(path.join(PUBLIC, "opengraph-image.png"));

  // Logo mark for footer/header fallback
  await sharp(crossSvg(160, "#ffffff", BRAND)).png().toFile(path.join(PUBLIC, "media", "logo.png"));

  console.log("Assets generated: icon.png, apple-icon.png, favicon.ico, opengraph-image.png, media/logo.png");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
