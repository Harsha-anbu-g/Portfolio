/* A lead longer than this is no quicker to scan than the whole sentence. */
const LONGEST_LEAD = 140;
/* A comma earlier than this usually sits inside a list, not at the end of a thought. */
const EARLIEST_COMMA = 40;

const cutAfter = (text, index) => ({ lead: text.slice(0, index + 1), rest: text.slice(index + 1) });

/* Splits a sentence into what was done and the detail behind it, so a list can be
   skimmed. The words never change: lead + rest is always the original text. */
export function splitLead(text) {
  const semicolon = text.indexOf(";");
  if (semicolon > 0 && semicolon < LONGEST_LEAD) return cutAfter(text, semicolon);

  const comma = text.indexOf(", ", EARLIEST_COMMA);
  if (comma > 0) return cutAfter(text, comma);

  return { lead: text, rest: "" };
}

const escapeForRegex = (term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* Breaks a text into parts and flags the ones that match a term, longest term first. */
export function markTerms(text, terms) {
  if (terms.length === 0) return [{ text, strong: false }];

  const longestFirst = [...terms].sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(${longestFirst.map(escapeForRegex).join("|")})`);

  return text
    .split(pattern)
    .filter(Boolean)
    .map((part) => ({ text: part, strong: terms.includes(part) }));
}

/* "Java · Python · Go". Each dot is glued to the word before it, so no line starts with one. */
export const joinWithDots = (items) => items.join("\u00a0\u00b7 ");
