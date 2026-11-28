import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyButton({ value, label }) {
  const [state, setState] = useState("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("unavailable");
    }
  }

  return <div className="copy-action">
    <button type="button" className="button button-small" onClick={copy}>
      {state === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}{label}
    </button>
    <span className="copy-status" role="status">{state === "copied" ? "Copied" : state === "unavailable" ? "Select the text to copy it." : ""}</span>
  </div>;
}
