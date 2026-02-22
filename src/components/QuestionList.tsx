import React from "react";
import { Question, Topic } from "../types";
import { DIFFICULTY_COLORS } from "../data/constants";

interface Props {
  topic: Topic;
  selectedQuestionId: string;
  onSelect: (questionId: string) => void;
}

const QuestionList: React.FC<Props> = ({ topic, selectedQuestionId, onSelect }) => {
  return (
    <aside style={styles.sidebar}>
      <div style={styles.sidebarHeader}>
        <span style={styles.sidebarTitle}>
          {topic.icon} {topic.label}
        </span>
        <span style={styles.sidebarCount}>{topic.questions.length} problems</span>
      </div>

      <div style={styles.questionList}>
        {topic.questions.map((q: Question, i: number) => {
          const dc = DIFFICULTY_COLORS[q.difficulty];
          const isActive = q.id === selectedQuestionId;
          return (
            <button
              key={q.id}
              style={{ ...styles.questionItem, ...(isActive ? styles.questionItemActive : {}) }}
              onClick={() => onSelect(q.id)}
            >
              <div style={styles.questionNum}>{String(i + 1).padStart(2, "0")}</div>
              <div style={styles.questionMeta}>
                <div style={styles.questionTitle}>{q.title}</div>
                <span
                  style={{
                    ...styles.diffBadge,
                    background: dc.bg,
                    color: dc.text,
                    border: `1px solid ${dc.border}`,
                  }}
                >
                  {q.difficulty}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: "280px",
    minWidth: "280px",
    background: "#0d0d14",
    borderRight: "1px solid #1e1e2e",
    display: "flex",
    flexDirection: "column" as const,
    height: "100%",
    overflow: "hidden" as const,
  },
  sidebarHeader: {
    padding: "14px 16px 10px",
    borderBottom: "1px solid #1e1e2e",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexShrink: 0,
  },
  sidebarTitle: {
    fontSize: "13px",
    fontWeight: "600" as const,
    color: "#c4b5fd",
  },
  sidebarCount: {
    fontSize: "11px",
    color: "#555",
    background: "#1a1a2a",
    padding: "2px 8px",
    borderRadius: "10px",
  },
  questionList: {
    overflowY: "auto" as const,
    flex: 1,
    padding: "8px",
  },
  questionItem: {
    display: "flex",
    gap: "10px",
    width: "100%",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid transparent",
    background: "transparent",
    color: "#888",
    cursor: "pointer" as const,
    textAlign: "left" as const,
    transition: "all 0.15s",
    marginBottom: "4px",
    fontFamily: "inherit",
  },
  questionItemActive: {
    background: "#1a1227",
    border: "1px solid #7c3aed40",
    color: "#e2e2e8",
  },
  questionNum: {
    fontSize: "11px",
    color: "#444",
    fontWeight: "600" as const,
    paddingTop: "1px",
    flexShrink: 0,
  },
  questionMeta: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "4px",
    minWidth: 0,
  },
  questionTitle: {
    fontSize: "12px",
    fontWeight: "500" as const,
    lineHeight: "1.3",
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
} satisfies Record<string, React.CSSProperties>;

export default QuestionList;
