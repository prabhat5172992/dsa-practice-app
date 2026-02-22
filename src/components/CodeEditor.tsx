import React, { useRef } from "react";
import { Language } from "../types";
import { LANG_CONFIG } from "../data/constants";

interface Props {
  code: string;
  language: Language;
  isRunning: boolean;
  onChange: (code: string) => void;
  onRun: () => void;
  onReset: () => void;
}

const CodeEditor: React.FC<Props> = ({
  code,
  language,
  isRunning,
  onChange,
  onRun,
  onReset,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const langCfg = LANG_CONFIG[language];
  const lineCount = code.split("\n").length;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>): void => {
    if (e.key === "Tab") {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const newCode = code.substring(0, start) + "  " + code.substring(end);
      onChange(newCode);
      // Restore cursor position after React re-render
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 2;
          textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
  };

  return (
    <div style={styles.editorPanel}>
      {/* Editor Header */}
      <div style={styles.editorHeader}>
        <div style={styles.editorTabs}>
          <span style={{ ...styles.editorTab, color: langCfg.color }}>
            solution.{langCfg.extension}
          </span>
        </div>
        <div style={styles.editorActions}>
          <button style={styles.resetBtn} onClick={onReset} disabled={isRunning}>
            ↺ Reset
          </button>
          <button
            style={{ ...styles.runBtn, opacity: isRunning ? 0.7 : 1 }}
            onClick={onRun}
            disabled={isRunning}
          >
            {isRunning ? <span style={styles.spinner}>⟳</span> : "▶ Run Code"}
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div style={styles.editorWrapper}>
        <div style={styles.lineNumbers}>
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i} style={styles.lineNum}>
              {i + 1}
            </div>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          style={styles.codeEditor}
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
        />
      </div>
    </div>
  );
};

const styles = {
  editorPanel: {
    background: "#0d0d14",
    border: "1px solid #1e1e2e",
    borderRadius: "12px",
    overflow: "hidden" as const,
    flex: 1,
    display: "flex",
    flexDirection: "column" as const,
    minHeight: "340px",
  },
  editorHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "8px 14px",
    background: "#080810",
    borderBottom: "1px solid #1a1a2e",
    flexShrink: 0,
  },
  editorTabs: {
    display: "flex",
    gap: "8px",
  },
  editorTab: {
    fontSize: "12px",
    padding: "2px 10px",
    borderRadius: "4px",
    background: "#1a1a2e",
    border: "1px solid #2a2a3e",
  },
  editorActions: {
    display: "flex",
    gap: "8px",
  },
  resetBtn: {
    padding: "5px 12px",
    borderRadius: "6px",
    border: "1px solid #2a2a3e",
    background: "transparent",
    color: "#666",
    cursor: "pointer" as const,
    fontSize: "12px",
    transition: "all 0.15s",
    fontFamily: "inherit",
  },
  runBtn: {
    padding: "5px 16px",
    borderRadius: "6px",
    border: "none",
    background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
    color: "#fff",
    cursor: "pointer" as const,
    fontSize: "12px",
    fontWeight: "600" as const,
    transition: "all 0.15s",
    fontFamily: "inherit",
  },
  spinner: {
    display: "inline-block",
    animation: "spin 0.8s linear infinite",
  },
  editorWrapper: {
    display: "flex",
    flex: 1,
    overflow: "hidden" as const,
  },
  lineNumbers: {
    background: "#080810",
    padding: "14px 0 14px 12px",
    minWidth: "38px",
    userSelect: "none" as const,
    borderRight: "1px solid #1a1a2e",
    overflowY: "hidden" as const,
    flexShrink: 0,
  },
  lineNum: {
    color: "#333",
    fontSize: "12px",
    lineHeight: "1.6",
    textAlign: "right" as const,
    paddingRight: "8px",
  },
  codeEditor: {
    flex: 1,
    background: "#080810",
    color: "#c8b9ff",
    border: "none",
    outline: "none",
    padding: "14px 16px",
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    fontSize: "12.5px",
    lineHeight: "1.6",
    resize: "none" as const,
    tabSize: 2,
    overflowY: "auto" as const,
  },
} satisfies Record<string, React.CSSProperties>;

export default CodeEditor;
