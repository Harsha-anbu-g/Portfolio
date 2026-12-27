import { useEffect, useRef } from "react";
import { LADDER, LADDER_RULE } from "../../data/towinly/ladder";
import { drawOnFirstView } from "../../lib/motion";

/* The idea Towinly is built on: a staircase on laptops, plain layers on smaller screens.
   The words come from the app and are always visible; only the staircase's edges draw
   themselves, once. */
export default function TrustLadder() {
  const stepsRef = useRef(null);

  useEffect(() => drawOnFirstView(stepsRef.current), []);

  return (
    <div className="ladder">
      <h3 className="featured-subhead">The Trust Ladder</h3>
      <p className="ladder-rule">{LADDER_RULE}</p>
      <ol ref={stepsRef} className="ladder-steps">
        {LADDER.map((step, index) => (
          <li key={step.id} style={{ "--step": index }}>
            <span className="ladder-name">
              <span className="ladder-number">{index + 1}</span>
              {step.name}
            </span>
            <span className="ladder-what">{step.what}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
