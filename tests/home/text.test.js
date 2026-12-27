import test from "node:test";
import assert from "node:assert/strict";
import profile from "../../src/data/profile.js";
import { splitLead, markTerms, joinWithDots } from "../../src/lib/text.js";

const bullets = profile.experience.flatMap((job) => job.bullets);

test("splitLead cuts at the first semicolon when the lead stays short", () => {
  const text = "Built the thing in Java; shipped it on time.";

  assert.deepEqual(splitLead(text), {
    lead: "Built the thing in Java;",
    rest: " shipped it on time.",
  });
});

test("splitLead uses a comma when there is no semicolon", () => {
  const text = "Cut ninety vulnerable dependency paths down to zero, showing good practice.";

  assert.deepEqual(splitLead(text), {
    lead: "Cut ninety vulnerable dependency paths down to zero,",
    rest: " showing good practice.",
  });
});

test("splitLead ignores a comma that comes too early", () => {
  const text = "Shipped Java, Python, and Go services to the whole company, on schedule.";

  assert.equal(splitLead(text).lead, "Shipped Java, Python, and Go services to the whole company,");
});

test("splitLead keeps a sentence whole when there is nowhere to cut", () => {
  assert.deepEqual(splitLead("Wrote tests."), { lead: "Wrote tests.", rest: "" });
});

test("every resume bullet keeps its exact words after the split", () => {
  assert.equal(bullets.length, 17);
  for (const bullet of bullets) {
    const { lead, rest } = splitLead(bullet);
    assert.equal(lead + rest, bullet);
    assert.ok(lead.length <= 141, `lead too long to scan (${lead.length}): ${lead}`);
    assert.ok(rest.length > 0, `no split found: ${bullet}`);
  }
});

test("markTerms marks only the named terms and loses no text", () => {
  const parts = markTerms("At Vosyn, I built services. Vosyn runs in the cloud.", ["Vosyn"]);

  assert.deepEqual(parts, [
    { text: "At ", strong: false },
    { text: "Vosyn", strong: true },
    { text: ", I built services. ", strong: false },
    { text: "Vosyn", strong: true },
    { text: " runs in the cloud.", strong: false },
  ]);
});

test("markTerms prefers the longest term and treats symbols as plain text", () => {
  const parts = markTerms("At Ernst & Young (EY), I wrote queries.", ["EY", "Ernst & Young (EY)"]);

  assert.deepEqual(parts, [
    { text: "At ", strong: false },
    { text: "Ernst & Young (EY)", strong: true },
    { text: ", I wrote queries.", strong: false },
  ]);
});

test("markTerms returns the text untouched when there are no terms", () => {
  assert.deepEqual(markTerms("Plain text.", []), [{ text: "Plain text.", strong: false }]);
});

test("joinWithDots glues each dot to the word before it, so no line starts with one", () => {
  assert.equal(joinWithDots(["Java", "Claude Code", "Go"]), "Java\u00a0\u00b7 Claude Code\u00a0\u00b7 Go");
  assert.equal(joinWithDots(["Java"]), "Java");
  assert.equal(joinWithDots([]), "");
});
