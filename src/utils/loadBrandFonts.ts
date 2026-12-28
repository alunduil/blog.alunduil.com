import { readFile } from "node:fs/promises";

import type { Font, FontWeight } from "satori";

// One name so the header wordmark and the OG card cannot drift onto
// different faces. Changing it means installing the matching @fontsource
// package.
export const BRAND_FONT = "IBM Plex Sans";

// Fontsource names its packages and files after the family, lowercased and
// hyphenated.
const FAMILY = BRAND_FONT.toLowerCase().replaceAll(" ", "-");

const WEIGHTS: FontWeight[] = [400, 700];

// Covers Latin-1 and general punctuation. Wider text needs latin-ext as well.
const SUBSET = "latin";

const FORMAT = "woff2";

function faceFile(weight: FontWeight): URL {
  return new URL(
    import.meta.resolve(
      `@fontsource/${FAMILY}/files/${FAMILY}-${SUBSET}-${weight}-normal.${FORMAT}`
    )
  );
}

async function readFace(weight: FontWeight): Promise<Font> {
  return { name: BRAND_FONT, weight, data: await readFile(faceFile(weight)) };
}

let cached: Promise<Font[]> | undefined;

function loadBrandFonts(): Promise<Font[]> {
  return (cached ??= Promise.all(WEIGHTS.map(weight => readFace(weight))));
}

export default loadBrandFonts;
