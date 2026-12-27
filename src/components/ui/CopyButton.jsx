import { useEffect, useState } from "react";
import { copyText } from "../../lib/contact";
import Icon from "./Icon";

const RESET_AFTER_MS = 2500;
const RESULT_LABELS = { copied: "Copied", failed: "Couldn't copy" };

/* Copies a piece of text and says so in place, for eyes and for screen readers. */
export default function CopyButton({ text, label, className = "" }) {
  const [result, setResult] = useState("");

  useEffect(() => {
    if (!result) return undefined;
    const timer = setTimeout(() => setResult(""), RESET_AFTER_MS);
    return () => clearTimeout(timer);
  }, [result]);

  const copy = async () => {
    const worked = await copyText(text);
    setResult(worked ? "copied" : "failed");
  };

  return (
    <button type="button" className={`copy-button ${className}`.trim()} onClick={copy}>
      <Icon name={result === "copied" ? "check" : "copy"} size={16} />
      <span aria-live="polite">{RESULT_LABELS[result] ?? label}</span>
    </button>
  );
}
