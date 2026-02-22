import React from "react";
import { Question, Topic } from "../types";
import { DIFFICULTY_COLORS } from "../data/constants";

interface Props {
  question: Question;
  topic: Topic;
  showHint: boolean;
  onToggleHint: () => void;
}

const ProblemPanel: React.FC<Props> = ({ question, topic, showHint, onToggleHint }) => {
  const dc = DIFFICULTY_COLORS[question.difficulty];

  return (
    <div style={styles.problemPanel}>
      {/* Header */}
      <div style={styles.problemHeader}>
        <div>
          <h2 style={styles.problemTitle}>{question.title}</h2>
          <div style={styles.problemMeta}>
            <span
              style={{
                ...styles.diffBadge,
                background: dc.bg,
                color: dc.text,
                border: `1px solid ${dc.border}`,
              }}
            >
              {question.difficulty}
            </span>
            <span style={styles.topicBreadcrumb}>
              {topic.icon} {topic.label}
            </span>
          </div>
        </div>
        <button style={styles.hintBtn} onClick={onToggleHint}>
          {showHint ? "✕ Hide Hint" : "💡 Show Hint"}
        </button>
      </div>

      {/* Description */}
      <p style={styles.description}>{question.description}</p>

      {/* I/O */}
      <div style={styles.ioGrid}>
        <div style={styles.ioBox}>
          <div style={styles.ioLabel}>Sample Input</div>
          <code style={styles.ioCode}>{question.sampleInput}</code>
        </div>
        <div style={styles.ioBox}>
          <div style={styles.ioLabel}>Expected Output</div>
          <code style={styles.ioCode}>{question.expectedOutput}</code>
        </div>
      </div>

      {/* Hint */}
      {showHint && (
        <div style={styles.hintBox} className="fade-in">
          <span style={styles.hintLabel}>💡 Hint</span>
          <p style={styles.hintText}>{question.hint}</p>
        </div>
      )}
    </div>
  );
};

const styles = {
  problemPanel: {
    background: "#0d0d14",
    border: "1px solid #1e1e2e",
    borderRadius: "12px",
    padding: "20px",
  },
  problemHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "12px",
    gap: "12px",
  },
  problemTitle: {
    margin: 0,
    fontSize: "17px",
    fontWeight: "600" as const,
    color: "#e2e2e8",
    letterSpacing: "-0.01em",
  },
  problemMeta: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "6px",
  },
  diffBadge: {
    display: "inline-block",
    padding: "1px 8px",
    borderRadius: "10px",
    fontSize: "10px",
    fontWeight: "600" as const,
    letterSpacing: "0.03em",
    width: "fit-content",
  },
  topicBreadcrumb: {
    fontSize: "11px",
    color: "#555",
    padding: "2px 8px",
    background: "#1a1a2a",
    borderRadius: "4px",
  },
  hintBtn: {
    padding: "6px 12px",
    borderRadius: "6px",
    border: "1px solid #2a2a1a",
    background: "#1a1a0a",
    color: "#fbbf24",
    cursor: "pointer" as const,
    fontSize: "11px",
    flexShrink: 0,
    fontFamily: "inherit",
    whiteSpace: "nowrap" as const,
  },
  description: {
    margin: "0 0 14px",
    color: "#9999aa",
    lineHeight: "1.6",
    fontSize: "13px",
  },
  ioGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  },
  ioBox: {
    background: "#080810",
    border: "1px solid #1a1a2e",
    borderRadius: "8px",
    padding: "12px",
  },
  ioLabel: {
    fontSize: "10px",
    color: "#555",
    textTransform: "uppercase" as const,
    letterSpacing: "0.08em",
    marginBottom: "6px",
  },
  ioCode: {
    fontSize: "12px",
    color: "#a78bfa",
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    wordBreak: "break-all" as const,
  },
  hintBox: {
    marginTop: "12px",
    background: "#1a1400",
    border: "1px solid #3a3000",
    borderRadius: "8px",
    padding: "12px 14px",
  },
  hintLabel: {
    display: "block",
    fontSize: "10px",
    color: "#fbbf24",
    textTransform: "uppercase" as const,
    letterSpacing: "0.08em",
    marginBottom: "4px",
  },
  hintText: {
    margin: 0,
    color: "#ccaa55",
    fontSize: "12px",
    lineHeight: "1.5",
  },
} satisfies Record<string, React.CSSProperties>;

export default ProblemPanel;
