import React from "react";
import { Topic } from "../types";

interface Props {
  topics: Topic[];
  selectedTopicId: string;
  onSelect: (topicId: string) => void;
}

const TopicSelector: React.FC<Props> = ({ topics, selectedTopicId, onSelect }) => {
  return (
    <div style={styles.topicTabs}>
      {topics.map((t) => {
        const isActive = selectedTopicId === t.id;
        return (
          <button
            key={t.id}
            style={{ ...styles.topicTab, ...(isActive ? styles.topicTabActive : {}) }}
            onClick={() => onSelect(t.id)}
            title={t.description}
          >
            <span style={styles.topicTabIcon}>{t.icon}</span>
            <span>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
};

const styles = {
  topicTabs: {
    display: "flex",
    gap: "4px",
    overflowX: "auto" as const,
    // hide scrollbar cross-browser
    scrollbarWidth: "none" as const,
  },
  topicTab: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    padding: "4px 10px",
    borderRadius: "6px",
    border: "1px solid transparent",
    background: "transparent",
    color: "#666",
    cursor: "pointer" as const,
    fontSize: "12px",
    whiteSpace: "nowrap" as const,
    transition: "all 0.15s",
    fontFamily: "inherit",
  },
  topicTabActive: {
    background: "#1a1a2e",
    border: "1px solid #7c3aed40",
    color: "#a78bfa",
  },
  topicTabIcon: {
    fontSize: "11px",
  },
} satisfies Record<string, React.CSSProperties>;

export default TopicSelector;
