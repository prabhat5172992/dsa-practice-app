import React from "react";
import { ExecutionResult } from "../types";

interface Props {
  result: ExecutionResult;
}

const OutputPanel: React.FC<Props> = ({ result }) => {
  const { result: userOutput, expected, passed } = result;

  return (
    <div style={styles.outputPanel} className="fade-in">
      <div style={styles.outputHeader}>
        <span style={styles.outputTitle}>Output</span>
        <span
          style={{
            ...styles.resultBadge,
            background: passed ? "#0d2b1a" : "#2b0d0d",
            color: passed ? "#4ade80" : "#f87171",
            border: `1px solid ${passed ? "#166534" : "#991b1b"}`,
          }}
        >
          {passed ? "✓ Passed" : "✗ Failed"}
        </span>
      </div>

      <div style={styles.outputGrid}>
        <div style={styles.outputBox}>
          <div style={styles.outputLabel}>Your Output</div>
          <pre style={styles.outputCode}>{userOutput}</pre>
        </div>
        <div style={styles.outputBox}>
          <div style={styles.outputLabel}>Expected</div>
          <pre style={{ ...styles.outputCode, color: "#4ade80" }}>{expected}</pre>
        </div>
      </div>

      {!passed && (
        <p style={styles.outputNote}>
          ℹ This is a simulated environment. Your actual solution logic would run here.
          Implement the <code style={{ color: "#a78bfa" }}>// TODO</code> sections to
          match the expected output.
        </p>
      )}
    </div>
  );
};

const styles = {
  outputPanel: {
    background: "#0d0d14",
    border: "1px solid #1e1e2e",
    borderRadius: "12px",
    padding: "16px",
  },
  outputHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "12px",
  },
  outputTitle: {
    fontSize: "13px",
    fontWeight: "600" as const,
    color: "#888",
    textTransform: "uppercase" as const,
    letterSpacing: "0.06em",
  },
  resultBadge: {
    padding: "3px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600" as const,
  },
  outputGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  },
  outputBox: {
    background: "#080810",
    border: "1px solid #1a1a2e",
    borderRadius: "8px",
    padding: "12px",
  },
  outputLabel: {
    fontSize: "10px",
    color: "#555",
    textTransform: "uppercase" as const,
    letterSpacing: "0.08em",
    marginBottom: "6px",
  },
  outputCode: {
    margin: 0,
    fontSize: "12px",
    color: "#9999cc",
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    whiteSpace: "pre-wrap" as const,
    wordBreak: "break-all" as const,
  },
  outputNote: {
    margin: "12px 0 0",
    color: "#555",
    fontSize: "11px",
    lineHeight: "1.5",
    padding: "8px 12px",
    background: "#0a0a12",
    borderRadius: "6px",
    border: "1px solid #1a1a2e",
  },
} satisfies Record<string, React.CSSProperties>;

export default OutputPanel;
