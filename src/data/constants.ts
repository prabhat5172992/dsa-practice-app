import { Difficulty, Language } from "../types";

export const DIFFICULTY_COLORS: Record<
  Difficulty,
  { bg: string; text: string; border: string }
> = {
  Easy:   { bg: "#1a3a2a", text: "#4ade80", border: "#166534" },
  Medium: { bg: "#3a2a0a", text: "#fbbf24", border: "#92400e" },
  Hard:   { bg: "#3a0a0a", text: "#f87171", border: "#991b1b" },
};

export const LANG_CONFIG: Record<
  Language,
  { label: string; icon: string; color: string; extension: string }
> = {
  javascript: { label: "JavaScript", icon: "JS", color: "#f7df1e", extension: "js" },
  python:     { label: "Python",     icon: "PY", color: "#3572A5", extension: "py" },
  golang:     { label: "Go",         icon: "GO", color: "#00ADD8", extension: "go" },
};
