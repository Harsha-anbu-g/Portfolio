import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import profile from "../../src/data/profile.js";
import { LADDER, LADDER_RULE } from "../../src/data/towinly/ladder.js";
import { handleOf, hostOf } from "../../src/lib/links.js";

const ROOT = new URL("../..", import.meta.url).pathname;
const EM_DASH = "\u2014";

function everyString(value) {
  if (typeof value === "string") return [value];
  if (value && typeof value === "object") return Object.values(value).flatMap(everyString);
  return [];
}

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? filesUnder(path) : [path];
  });
}

const project = (start) => profile.projects.find((item) => item.title.startsWith(start));

test("no em dash and no city name in anything the profile shows", () => {
  for (const text of everyString(profile)) {
    assert.ok(!text.includes(EM_DASH), `em dash in: ${text}`);
    assert.ok(!text.includes("Montreal"), `city name in: ${text}`);
  }
});

test("no em dash and no city name in the home page code", () => {
  const paths = [...["src/components", "src/lib", "src/styles"].flatMap((dir) => filesUnder(join(ROOT, dir))), join(ROOT, "index.html")];
  for (const path of paths) {
    const source = readFileSync(path, "utf8");
    assert.ok(!source.includes(EM_DASH), `em dash in ${path}`);
    assert.ok(!source.includes("Montreal"), `city name in ${path}`);
  }
});

test("every local picture the home page names exists", () => {
  const PICTURE = /^\/.+\.(webp|png|jpe?g|svg)$/;
  const inComponents = filesUnder(join(ROOT, "src/components"))
    .flatMap((path) => [...readFileSync(path, "utf8").matchAll(/"([^"]+)"/g)])
    .map(([, text]) => text);
  const pictures = [...everyString(profile), ...inComponents].filter((text) => PICTURE.test(text));

  assert.ok(pictures.includes("/profile-banner.webp"));
  assert.ok(pictures.length >= 10);
  for (const picture of pictures) {
    assert.ok(existsSync(join(ROOT, "public", picture)), `missing ${picture}`);
  }
});

test("the headline and job titles match the resume", () => {
  assert.equal(profile.title, "Software Engineer");
  assert.deepEqual(
    profile.experience.map((job) => job.role),
    [
      "Backend Developer",
      "Data Assurance Analyst",
      "Software Developer (Java)",
    ]
  );
});

/* Fingerprints of wording the owner approved. A failure means a word, a comma or the order
   changed: if that was the owner's wish, put the new fingerprint here. */
const fingerprint = (value) =>
  createHash("sha256").update(JSON.stringify(value)).digest("hex").slice(0, 16);

test("the job bullets are the approved ones, word for word", () => {
  assert.equal(fingerprint(profile.experience.map((job) => job.bullets)), "6f65659a4368786a");
});

test("the Towinly project bullets are the approved ones, word for word", () => {
  assert.equal(fingerprint(project("Towinly").bullets), "f3a9ec64282a5cc8");
});

test("the About text is the approved one, word for word", () => {
  assert.equal(fingerprint(profile.about), "a2f4fe9ff79a5274");
});

test("handleOf reads the account name from a profile address", () => {
  assert.equal(handleOf(profile.contact.linkedin), "harsha-anbu-gowri");
  assert.equal(handleOf("https://www.instagram.com/harsha._.ag/"), "harsha._.ag");
});

test("the Towinly numbers are the ones on the resume", () => {
  const metrics = Object.fromEntries(
    project("Towinly").metrics.map((metric) => [metric.label, metric.value])
  );

  assert.deepEqual(metrics, {
    "Commits (Web + iOS)": "1,310",
    "REST Endpoints": "129",
    "Automated Tests": "2,493",
    "iOS Screens": "57",
    "Flyway Migrations": "65",
    "Database Indexes": "47",
  });
});

test("the Towinly address reads exactly www.towinly.com", () => {
  assert.equal(hostOf(project("Towinly").live), "www.towinly.com");
});

test("Towinly is a project: not in the jobs, and nothing says founder", () => {
  assert.ok(profile.experience.every((job) => job.company !== "Towinly"));

  const shown = [
    ...everyString(profile),
    ...["src/components", "src/towinly", "src/data/towinly"]
      .flatMap((dir) => filesUnder(join(ROOT, dir)))
      .filter((path) => /\.(jsx?|json|html)$/.test(path))
      .map((path) => readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "")),
  ];
  for (const text of shown) {
    assert.doesNotMatch(text, /founder|investor|funders|first hundred/i);
    assert.doesNotMatch(text, /linkedin\.com\/company\/towinly|instagram\.com\/towinly/i);
  }
});

test("the trust ladder has its seven steps and the rule", () => {
  assert.equal(LADDER.length, 7);
  assert.equal(LADDER[0].name, "Just Connected");
  assert.equal(LADDER.at(-1).name, "Fully Trusted");
  assert.ok(LADDER_RULE.length > 0);
});

test("the benchmark has one time per query for every process count", () => {
  const { processes, queries } = project("Distributed").benchmark;

  assert.deepEqual(processes, [4, 5, 6, 7, 8, 9, 10]);
  assert.deepEqual(queries.map((query) => query.id), ["Q1", "Q2", "Q3", "Q4"]);
  for (const query of queries) {
    assert.equal(query.seconds.length, processes.length);
    assert.ok(query.seconds.every((seconds) => seconds > 0));
  }
});

test("the benchmark agrees with the numbers written in the project text", () => {
  const { benchmark, bullets } = project("Distributed");
  const q4 = benchmark.queries.find((query) => query.id === "Q4").seconds;

  assert.ok(bullets.some((bullet) => bullet.includes(`Q4: ${q4[0]}s \u2192 ${q4.at(-1)}s`)));
});

test("Deep Work stays in the menu data and out of the page links", () => {
  assert.equal(profile.deepWorkLink.href, "/deep-work/");
  assert.ok(profile.navLinks.every((link) => link.href.startsWith("#")));
});
