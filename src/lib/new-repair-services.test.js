import { describe, expect, test } from "bun:test";
import { newRepairServices } from "./new-repair-services";
import { classifyContactLink, isPreviewHost, isOfficialHost } from "./analytics";

const words = s => [s.intro.join(" "), ...s.sections.flatMap(x => [...(x.paragraphs ?? []), ...(x.items ?? []).flatMap(i => [i.title, i.text])]), ...s.steps.flatMap(x => [x.title, x.text]), ...s.questions.flatMap(x => [x.q, x.a])].join(" ").split(/\s+/).filter(Boolean).length;

for (const s of newRepairServices) {
  describe(s.path, () => {
    test("has at least 600 words", () => expect(words(s)).toBeGreaterThanOrEqual(600));
    test("H1 contains Cascavel", () => expect(s.h1).toContain("Cascavel"));
    test("title ≤ 60 and description ≤ 155", () => {
      expect(Array.from(s.title).length).toBeLessThanOrEqual(60);
      expect(Array.from(s.description).length).toBeLessThanOrEqual(155);
    });
  });
}

test("titles and descriptions are unique", () => {
  expect(new Set(newRepairServices.map(s => s.title)).size).toBe(4);
  expect(new Set(newRepairServices.map(s => s.description)).size).toBe(4);
});

test("GA4 events classify WhatsApp and phone links", () => {
  expect(classifyContactLink("https://wa.me/5545999130659")).toBe("clique_whatsapp");
  expect(classifyContactLink("tel:+5545999130659")).toBe("clique_telefone");
  expect(classifyContactLink("/contato")).toBeNull();
});

test("noindex only on lovable.app; analytics only on official domain", () => {
  expect(isPreviewHost("hidraumil.lovable.app")).toBe(true);
  expect(isPreviewHost("hidraumil.com.br")).toBe(false);
  expect(isOfficialHost("hidraumil.com.br")).toBe(true);
  expect(isOfficialHost("hidraumil.lovable.app")).toBe(false);
});
