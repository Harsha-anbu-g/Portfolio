import test from "node:test";
import assert from "node:assert/strict";
import { buildContactMail, copyText, firstBlank, mailAsText, openEmailApp, phoneHref } from "../../src/lib/contact.js";

const form = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Backend role",
  message: "Hello,\nare you free on Tuesday & Wednesday?",
};

test("buildContactMail writes a readable message with the sender's details", () => {
  const mail = buildContactMail("me@example.com", form);

  assert.equal(mail.to, "me@example.com");
  assert.equal(mail.subject, "Backend role");
  assert.equal(
    mail.body,
    "Name: Ada Lovelace\nEmail: ada@example.com\n\nHello,\nare you free on Tuesday & Wednesday?"
  );
});

test("buildContactMail encodes the link so symbols and line breaks survive", () => {
  const { href } = buildContactMail("me@example.com", form);
  const [address, query] = href.replace("mailto:", "").split("?");
  const params = new URLSearchParams(query);

  assert.equal(address, "me@example.com");
  assert.equal(params.get("subject"), "Backend role");
  assert.equal(params.get("body"), buildContactMail("me@example.com", form).body);
  assert.ok(!href.includes("\n"));
  assert.ok(!href.includes("+"), "mail apps show a plus sign instead of a space");
});

test("buildContactMail falls back to a subject that names the sender", () => {
  const mail = buildContactMail("me@example.com", { ...form, subject: "   " });

  assert.equal(mail.subject, "Portfolio contact from Ada Lovelace");
});

test("buildContactMail trims stray spaces and leaves the form values alone", () => {
  const typed = { ...form, name: "  Ada Lovelace " };

  const mail = buildContactMail("me@example.com", typed);

  assert.ok(mail.body.startsWith("Name: Ada Lovelace\n"));
  assert.equal(typed.name, "  Ada Lovelace ");
});

test("openEmailApp opens the link in the same tab", () => {
  const location = { href: "" };

  openEmailApp({ href: "mailto:me@example.com" }, location);

  assert.equal(location.href, "mailto:me@example.com");
});

test("copyText reports success only when the browser copied the text", async () => {
  const copied = [];
  const working = { writeText: async (text) => copied.push(text) };
  const blocked = { writeText: async () => { throw new Error("denied"); } };

  assert.equal(await copyText("hello", working), true);
  assert.deepEqual(copied, ["hello"]);
  assert.equal(await copyText("hello", blocked), false);
  assert.equal(await copyText("hello", undefined), false);
});

test("mailAsText gives the whole email as text to paste somewhere else", () => {
  const mail = buildContactMail("me@example.com", { ...form, message: "Hello" });

  assert.equal(
    mailAsText(mail),
    "To: me@example.com\nSubject: Backend role\n\nName: Ada Lovelace\nEmail: ada@example.com\n\nHello"
  );
});

test("phoneHref keeps the plus sign and the digits only", () => {
  assert.equal(phoneHref("+1 555-010-9999"), "tel:+15550109999");
});

test("firstBlank finds an answer made of spaces and passes real ones", () => {
  assert.equal(firstBlank({ ...form, message: " \n " }, ["name", "message"]), "message");
  assert.equal(firstBlank({ ...form, subject: "" }, ["name", "message"]), undefined);
});
