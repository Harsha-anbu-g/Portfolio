/* Returns a function that maps a value from one range onto another. */
export function linearScale([fromStart, fromEnd], [toStart, toEnd]) {
  const ratio = (toEnd - toStart) / (fromEnd - fromStart);
  return (value) => toStart + (value - fromStart) * ratio;
}

const round = (value) => Number(value.toFixed(2));

/* Draws straight lines through the points, as an SVG path. */
export function linePath(points) {
  return points.map(({ x, y }, index) => `${index === 0 ? "M" : "L"}${round(x)} ${round(y)}`).join("");
}

/* The index of the stop closest to a position. */
export function nearestIndex(stops, position) {
  return stops.reduce(
    (best, stop, index) => (Math.abs(stop - position) < Math.abs(stops[best] - position) ? index : best),
    0
  );
}
