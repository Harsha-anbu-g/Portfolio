/* Keeps a visitor's place on the page. React draws the page after the browser has looked for
   it, so on its own a reload can land at the top and an address like /#about can miss.
   A place is measured from a heading, because opened texts are folded again after a reload
   and everything below them moves up. */
const HEADINGS = "main h2, main h3";
/* A heading counts as passed once it is this close to the top of the window. A menu link stops
   its heading a little higher than this, below the menu bar. */
const READING_LINE_PX = 160;

/**
 * Describe a position on the page by the last heading at or above it. Heading -1 is the page's top.
 * `room` is the distance from that heading to the next one, or null under the last heading.
 */
export function placeAt(headingTops, top) {
  const heading = headingTops.findLastIndex((headingTop) => headingTop <= top);
  const start = headingTops[heading] ?? 0;
  const next = headingTops[heading + 1];
  return { heading, below: top - start, room: next === undefined ? null : next - start };
}

/**
 * Where a saved place is now, or null if it cannot be used. When the text there has folded away,
 * it is the end of the same section, with the next heading `lookahead` further down.
 */
export function topOf(headingTops, place, lookahead) {
  const isUsable = Number.isInteger(place?.heading) && place.heading < headingTops.length && Number.isFinite(place.below);
  if (!isUsable) return null;
  const start = headingTops[place.heading] ?? 0;
  const room = placeAt(headingTops, start).room;
  const hasFolded = room !== null && room < place.room;
  return start + (hasFolded ? Math.min(place.below, Math.max(0, room - lookahead)) : place.below);
}

const headingTops = () =>
  [...document.querySelectorAll(HEADINGS)].map((heading) => heading.getBoundingClientRect().top + window.scrollY);

/* Two visits to the page in one tab each keep their own place, so each one is numbered in the
   browser's history. The place itself cannot go there: Chrome drops what is added on leaving. */
function numberVisit() {
  if (window.history.state?.visit) return;
  window.history.replaceState({ ...window.history.state, visit: Date.now() }, "");
}

const placeKey = () => `home-place-${window.history.state?.visit}`;

/* Storage can be switched off in the browser. The browser's own memory then does the job. */
function readPlace() {
  try {
    return JSON.parse(sessionStorage.getItem(placeKey()));
  } catch {
    return null;
  }
}

/** Returns whether the place could be saved. */
function savePlace() {
  try {
    sessionStorage.setItem(placeKey(), JSON.stringify(placeAt(headingTops(), window.scrollY + READING_LINE_PX)));
    return true;
  } catch {
    return false;
  }
}

/* Reload and Back return to the saved place. Any other visit goes to the section named in
   the address, if there is one. */
function goToPlace() {
  const [visit] = performance.getEntriesByType("navigation");
  const isReturning = visit?.type === "reload" || visit?.type === "back_forward";
  const top = isReturning ? topOf(headingTops(), readPlace(), window.innerHeight / 2) : null;
  if (top !== null) {
    window.scrollTo({ top: top - READING_LINE_PX, behavior: "instant" });
    return;
  }
  document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
}

/* The browser puts a page back at the old number of pixels, sometimes after goToPlace has run.
   So that is off from leaving until the visitor's next tap or key press. From then on it is
   needed again, for Back between two sections of this page. */
const leave = () => {
  if (savePlace()) window.history.scrollRestoration = "manual";
};
const settle = () => {
  window.history.scrollRestoration = "auto";
};

/* Safari can run this before the page's styles have arrived, when every height is still wrong. */
const stylesArrived = () =>
  Promise.all(
    [...document.querySelectorAll('link[rel="stylesheet"]')]
      .filter((link) => !link.sheet)
      .map((link) => new Promise((done) => ["load", "error"].forEach((name) => link.addEventListener(name, done, { once: true })))),
  );

/* Call once the page is drawn. Returns a cleanup. */
export function keepScrollPlace() {
  const stop = new AbortController();
  stylesArrived().then(() => {
    if (stop.signal.aborted) return;
    goToPlace();
    numberVisit();
    [["pagehide", leave], ["hashchange", numberVisit], ["pointerdown", settle], ["keydown", settle]].forEach(([name, listener]) =>
      window.addEventListener(name, listener, { signal: stop.signal }),
    );
  });
  return () => stop.abort();
}
