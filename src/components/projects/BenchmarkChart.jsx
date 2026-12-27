import { useState } from "react";
import { linearScale, linePath, nearestIndex } from "../../lib/chart";

const Y_MAX = 200;
const Y_TICKS = [0, 50, 100, 150, 200];
const LEAD_QUERY = "Q4";
/* Q1 and Q2 run almost on top of each other, so they share one name. Each name sits in
   the empty part of the plot next to its line. With enlarged text the plot has no room for
   the label, so it moves to the numbers underneath (chart.css). */
const LINE_NAMES = [
  { id: "Q3", text: "Q3", label: "User analytics", place: "above-end" },
  { id: "Q4", text: "Q4", label: "Top-K ranking", place: "below-end" },
  { id: "Q1", text: "Q1 and Q2", label: "Count filtering", place: "above-start" },
];

/* Both scales work in percent, so the plot fits any width without measuring it. */
const toTop = linearScale([0, Y_MAX], [100, 0]);

function pointsFor(query, toLeft) {
  return query.seconds.map((seconds, index) => ({ x: toLeft(index), y: toTop(seconds) }));
}

const Grid = () =>
  Y_TICKS.map((tick) => (
    <span key={tick} className="bench-tick" style={{ top: `${toTop(tick)}%` }}>
      {tick}
    </span>
  ));

const Lines = ({ queries, toLeft }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    {queries.map((query) => (
      <path
        key={query.id}
        className={query.id === LEAD_QUERY ? "bench-line is-lead" : "bench-line"}
        d={linePath(pointsFor(query, toLeft))}
      />
    ))}
  </svg>
);

/* The dots sit on the lines at the chosen number of processes. */
const Markers = ({ queries, left, selected }) => (
  <>
    <span className="bench-cursor" style={{ left: `${left}%` }} />
    {queries.map((query) => (
      <span
        key={query.id}
        className={query.id === LEAD_QUERY ? "bench-dot is-lead" : "bench-dot"}
        style={{ left: `${left}%`, top: `${toTop(query.seconds[selected])}%` }}
      />
    ))}
  </>
);

const LineNames = ({ queries }) =>
  LINE_NAMES.map(({ id, text, label, place }) => (
    <span
      key={id}
      className={id === LEAD_QUERY ? "bench-name is-lead" : "bench-name"}
      data-place={place}
      style={{ top: `${toTop(queries.find((query) => query.id === id).seconds.at(-1))}%` }}
    >
      {text}<span className="bench-label"> {label}</span>
    </span>
  ));

/* The slider is the chart's own axis. */
const ProcessSlider = ({ processes, queries, selected, onSelect, onPress }) => (
  <div className="bench-axis" onClick={onPress}>
    <input
      type="range"
      min={0}
      max={processes.length - 1}
      step={1}
      value={selected}
      onChange={(event) => onSelect(Number(event.target.value))}
      aria-label="Number of processes"
      aria-valuetext={`${processes[selected]} processes: ${queries
        .map((query) => `${query.id} ${query.seconds[selected]} seconds`)
        .join(", ")}`}
    />
    <div className="bench-counts" aria-hidden="true">
      {processes.map((count, index) => (
        <span key={count} className={index === selected ? "is-selected" : undefined}>{count}</span>
      ))}
    </div>
  </div>
);

const Readout = ({ processes, queries, selected }) => (
  <p className="bench-readout" aria-hidden="true">
    <span>With {processes[selected]} processes</span>
    {queries.map((query) => (
      <span key={query.id} className={query.id === LEAD_QUERY ? "is-lead" : undefined}>
        {query.id} <span className="bench-moved-label">{query.label} </span>
        <b>{query.seconds[selected]} s</b>
      </span>
    ))}
  </p>
);

/* The same numbers for screen readers. The wrapper is what hides it: a table never
   shrinks below its content, so hiding the table itself would widen the page. */
const DataTable = ({ processes, queries }) => (
  <div className="visually-hidden">
    <table>
      <caption>Seconds to finish each query, by number of processes</caption>
      <thead>
        <tr>
          <th scope="col">Query</th>
          {processes.map((count) => (
            <th key={count} scope="col">{count} processes</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {queries.map((query) => (
          <tr key={query.id}>
            <th scope="row">{query.id}: {query.label}</th>
            {query.seconds.map((seconds, index) => (
              <td key={processes[index]}>{seconds}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* How long the four queries took as processes were added. Drag the slider, use the arrow
   keys, point at the plot with a mouse, or tap it. A finger passing over it only scrolls. */
export default function BenchmarkChart({ benchmark }) {
  const { processes, queries } = benchmark;
  const lastIndex = processes.length - 1;
  const [selected, setSelected] = useState(lastIndex);
  const toLeft = linearScale([0, lastIndex], [0, 100]);

  const selectNearest = (event) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const stops = processes.map((_, index) => toLeft(index));
    setSelected(nearestIndex(stops, ((event.clientX - left) / width) * 100));
  };

  const followMouse = (event) => {
    if (event.pointerType === "mouse") selectNearest(event);
  };

  return (
    <figure className="bench">
      <figcaption>
        <strong>Seconds to finish each query</strong>
        <span>3 million rows, 4 to 10 processes</span>
      </figcaption>

      <div className="bench-body">
        <div className="bench-plot" aria-hidden="true" onPointerMove={followMouse} onClick={selectNearest}>
          <Grid />
          <Lines queries={queries} toLeft={toLeft} />
          <Markers queries={queries} left={toLeft(selected)} selected={selected} />
          <LineNames queries={queries} />
        </div>
        <ProcessSlider
          processes={processes}
          queries={queries}
          selected={selected}
          onSelect={setSelected}
          onPress={selectNearest}
        />
      </div>
      <Readout processes={processes} queries={queries} selected={selected} />
      <DataTable processes={processes} queries={queries} />
    </figure>
  );
}
