"use client";

import { useEffect, useMemo, useState } from "react";

interface Command {
  label: string;
  hint?: string;
  action: () => void;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const commands: Command[] = useMemo(
    () => [
      { label: "Go to: Timeline", hint: "#timeline", action: () => (window.location.hash = "timeline") },
      { label: "Go to: How the pipeline is built", hint: "#pipeline-story", action: () => (window.location.hash = "pipeline-story") },
      { label: "Go to: Projects", hint: "#projects", action: () => (window.location.hash = "projects") },
      { label: "Go to: Skills", hint: "#skills", action: () => (window.location.hash = "skills") },
      { label: "Go to: Now", hint: "#now", action: () => (window.location.hash = "now") },
      { label: "Go to: About", hint: "#about", action: () => (window.location.hash = "about") },
      {
        label: "Copy email address",
        hint: "massad.raza@outlook.com",
        action: () => navigator.clipboard.writeText("massad.raza@outlook.com"),
      },
      {
        label: "Open resume",
        hint: "/resume.pdf",
        action: () => window.open("/resume.pdf", "_blank"),
      },
    ],
    []
  );

  const filtered = useMemo(
    () => commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase())),
    [commands, query]
  );

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        setQuery("");
        setSelected(0);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!open) return null;

  function runSelected(cmd: Command) {
    cmd.action();
    setOpen(false);
  }

  function onInputKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((s) => Math.min(filtered.length - 1, s + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((s) => Math.max(0, s - 1));
    } else if (e.key === "Enter" && filtered[selected]) {
      runSelected(filtered[selected]);
    }
  }

  return (
    <div className="palette-overlay" onClick={() => setOpen(false)}>
      <div className="palette" onClick={(e) => e.stopPropagation()}>
        <input
          autoFocus
          className="palette-input"
          placeholder="Jump to a section, copy email, open resume…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          onKeyDown={onInputKeyDown}
        />
        <ul className="palette-list">
          {filtered.length === 0 && <li className="palette-empty">No matches</li>}
          {filtered.map((cmd, i) => (
            <li
              key={cmd.label}
              className={i === selected ? "palette-item palette-item-active" : "palette-item"}
              onMouseEnter={() => setSelected(i)}
              onClick={() => runSelected(cmd)}
            >
              <span>{cmd.label}</span>
              {cmd.hint && <span className="palette-hint">{cmd.hint}</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
