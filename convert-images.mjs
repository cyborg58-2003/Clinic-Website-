/**
 * convert-images.mjs
 * Converts all PNGs in public/ to optimized WebP with clean, readable names.
 * Resizes each to a sensible max dimension for web use.
 */
import sharp from "sharp";
import { existsSync, unlinkSync } from "fs";
import { resolve } from "path";

const pub = resolve("public");

// Map: [source file] -> [new clean name, max width (px), quality]
// Keep existing webp files (dr.webp, drAbout.webp, dr_transparent.webp, hero_back_with_dr.webp) as-is
const conversions = [
  // ── Hero / large backgrounds ──────────────────────────────────
  { src: "hero_back_with_dr.png", out: "hero-bg.webp", w: 1920, q: 82 },
  { src: "cta_bg.png", out: "cta-bg.webp", w: 1920, q: 80 },

  // ── Logo ──────────────────────────────────────────────────────
  { src: "logo.png", out: "logo.webp", w: 400, q: 90 },

  // ── Doctor portraits (already webp, skip) ────────────────────
  // dr.webp, drAbout.webp, dr_transparent.webp → already optimised

  // ── Specialty icons (home page grid) ─────────────────────────
  { src: "asthetic_gyne.png", out: "icon-aesthetic-gyne.webp", w: 400, q: 85 },
  { src: "asthethic_treatment.png", out: "icon-aesthetic-treatment.webp", w: 400, q: 85 },
  { src: "gynelocial_care.png", out: "icon-gynecological-care.webp", w: 400, q: 85 },
  { src: "obsethits-care.png", out: "icon-obstetrics-care.webp", w: 400, q: 85 },

  // ── Treatment images ─────────────────────────────────────────
  { src: "botox.png", out: "treatment-botox.webp", w: 600, q: 85 },
  { src: "dermal_fillers.png", out: "treatment-dermal-fillers.webp", w: 600, q: 85 },
  { src: "hydrafacial.png", out: "treatment-hydrafacial.webp", w: 600, q: 85 },
  { src: "laser.png", out: "treatment-laser.webp", w: 600, q: 85 },

  // ── "Why choose us" / trust icons ────────────────────────────
  { src: "boeard_certifoed.png", out: "icon-board-certified.webp", w: 400, q: 85 },
  { src: "pateint-centred.png", out: "icon-patient-centred.webp", w: 400, q: 85 },
  { src: "privacy.png", out: "icon-privacy.webp", w: 400, q: 85 },
  { src: "pioneer.png", out: "icon-pioneer.webp", w: 400, q: 85 },
  { src: "experience.png", out: "icon-experience.webp", w: 400, q: 85 },
  { src: "attient_target.png", out: "icon-patient-target.webp", w: 400, q: 85 },
  { src: "rating_star.png", out: "icon-rating.webp", w: 400, q: 85 },

  // ── Avatars ───────────────────────────────────────────────────
  { src: "avatar_sana.png", out: "avatar-sana.webp", w: 200, q: 85 },
  { src: "avatar_maryam.png", out: "avatar-maryam.webp", w: 200, q: 85 },
  { src: "avatar_fatima.png", out: "avatar-fatima.webp", w: 200, q: 85 },
];

let passed = 0,
  skipped = 0,
  failed = 0;

for (const { src, out, w, q } of conversions) {
  const srcPath = resolve(pub, src);
  const outPath = resolve(pub, out);

  if (!existsSync(srcPath)) {
    console.warn(`  SKIP  ${src} — not found`);
    skipped++;
    continue;
  }

  try {
    const info = await sharp(srcPath)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: q, effort: 5 })
      .toFile(outPath);

    const origKB = Math.round(
      existsSync(srcPath) ? (await sharp(srcPath).toBuffer()).length / 1024 : 0,
    );
    console.log(`  OK    ${src.padEnd(30)} → ${out.padEnd(38)} (${info.size}B → webp)`);
    passed++;
  } catch (e) {
    console.error(`  FAIL  ${src}: ${e.message}`);
    failed++;
  }
}

console.log(`\nDone: ${passed} converted, ${skipped} skipped, ${failed} failed.`);
