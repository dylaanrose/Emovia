// node --test src/components/ds/trace-logo.test.ts — le port doit dessiner le même logo que le design system.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { tracerLogo } from "./trace-logo.ts";

const source = readFileSync(new URL("../../../../Design system - Emovia Agency/components/bundle.js", import.meta.url), "utf8");
const fenetre: { Emovia?: { logo(o: { etirement: number }): string } } = {};
new Function("window", source)(fenetre);

for (const k of [1, 1.7, 2.4]) {
  test(`logo identique au design system, étirement ${k}`, () => {
    const { viewBox, traces } = tracerLogo(k);
    const corps = traces
      .map((t) =>
        t.transform
          ? `<path fill="currentColor" transform="${t.transform}" d="${t.d}"/>`
          : `<path fill-rule="evenodd" fill="currentColor" d="${t.d}"/>`,
      )
      .join("");
    assert.equal(`<svg class="em-logo" viewBox="${viewBox}" role="img" aria-label="Emovia">${corps}</svg>`, fenetre.Emovia!.logo({ etirement: k }));
  });
}
