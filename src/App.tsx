import { useState, useEffect } from "react";
import TopicSelector from "./components/TopicSelector";
import QuestionList from "./components/QuestionList";
import ProblemPanel from "./components/ProblemPanel";
import CodeEditor from "./components/CodeEditor";
import OutputPanel from "./components/OutputPanel";
import { DSA_DATA } from "./data/dsaData";
import { MOCK_EXECUTION } from "./data/mockExecution";
import { LANG_CONFIG } from "./data/constants";
import { ExecutionResult, Language } from "./types";

const App: React.FC = () => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>("stack");
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>("stack-q1");
  const [language, setLanguage] = useState<Language>("javascript");
  const [code, setCode] = useState<string>("");
  const [output, setOutput] = useState<ExecutionResult | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);

  const selectedTopic = DSA_DATA.topics.find((t) => t.id === selectedTopicId)!;
  const selectedQuestion = selectedTopic?.questions.find((q) => q.id === selectedQuestionId)!;

  // Reset editor when question or language changes
  useEffect(() => {
    if (selectedQuestion) {
      setCode(selectedQuestion.starterCode[language] ?? "");
      setOutput(null);
      setShowHint(false);
    }
  }, [selectedQuestionId, language]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleTopicSelect = (topicId: string): void => {
    const topic = DSA_DATA.topics.find((t) => t.id === topicId)!;
    setSelectedTopicId(topicId);
    setSelectedQuestionId(topic.questions[0].id);
    setOutput(null);
    setShowHint(false);
  };

  const handleQuestionSelect = (questionId: string): void => {
    setSelectedQuestionId(questionId);
    setOutput(null);
    setShowHint(false);
  };

  const handleRun = (): void => {
    setIsRunning(true);
    setOutput(null);

    setTimeout(() => {
      const mockResult: string =
        MOCK_EXECUTION[selectedQuestionId]?.[language] ??
        "// No mock output available for this question";

      const expected: string = selectedQuestion?.expectedOutput ?? "";

      const normalize = (s: string): string =>
        s.replace(/["\s]/g, "").toLowerCase();

      const passed: boolean = normalize(mockResult) === normalize(expected);

      setOutput({ result: mockResult, expected, passed });
      setIsRunning(false);
    }, 900);
  };

  const handleReset = (): void => {
    setCode(selectedQuestion.starterCode[language]);
    setOutput(null);
  };

  return (
    <div style={styles.root}>
      {/* ── Header ── */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          {/* Logo */}
          <div style={styles.logo}>
            <span style={styles.logoIcon}>⟨/⟩</span>
            <span style={styles.logoText}>
              DSA<span style={styles.logoAccent}>Lab</span>
            </span>
          </div>

          <div style={styles.headerDivider} />

          {/* Topic Selector */}
          <TopicSelector
            topics={DSA_DATA.topics}
            selectedTopicId={selectedTopicId}
            onSelect={handleTopicSelect}
          />
        </div>

        {/* Language Picker — Object.keys cast to Language[] is the correct
            pattern here because LANG_CONFIG is typed as Record<Language, ...> */}
        <div style={styles.langPicker}>
          {(Object.keys(LANG_CONFIG) as Language[]).map((key) => {
            const cfg = LANG_CONFIG[key];
            const isActive = language === key;
            return (
              <button
                key={key}
                style={{
                  ...styles.langBtn,
                  ...(isActive
                    ? { borderColor: cfg.color, color: cfg.color, background: "#0d0d1a" }
                    : {}),
                }}
                onClick={() => setLanguage(key)}
              >
                <span
                  style={{
                    ...styles.langIcon,
                    background: isActive ? cfg.color : "#333",
                    color: isActive ? "#000" : "#888",
                  }}
                >
                  {cfg.icon}
                </span>
                {cfg.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* ── Main Layout ── */}
      <div style={styles.mainLayout}>
        {/* Sidebar: Question List */}
        <div
          style={{
            ...styles.sidebarWrapper,
            width: sidebarOpen ? "280px" : "0px",
            minWidth: sidebarOpen ? "280px" : "0px",
          }}
        >
          {sidebarOpen && (
            <QuestionList
              topic={selectedTopic}
              selectedQuestionId={selectedQuestionId}
              onSelect={handleQuestionSelect}
            />
          )}
        </div>

        {/* Sidebar Toggle */}
        <button
          style={{ ...styles.sidebarToggle, left: sidebarOpen ? "280px" : "0px" }}
          onClick={() => setSidebarOpen((prev) => !prev)}
          title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {sidebarOpen ? "◂" : "▸"}
        </button>

        {/* Main Content */}
        <main style={styles.main}>
          {selectedQuestion && (
            <>
              <ProblemPanel
                question={selectedQuestion}
                topic={selectedTopic}
                showHint={showHint}
                onToggleHint={() => setShowHint((h) => !h)}
              />

              <CodeEditor
                code={code}
                language={language}
                isRunning={isRunning}
                onChange={setCode}
                onRun={handleRun}
                onReset={handleReset}
              />

              {output && <OutputPanel result={output} />}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

// ─── STYLES ──────────────────────────────────────────────────────────────────
// CSS union-typed properties (flexDirection, position, overflow, etc.) must be
// narrowed with `as const` so TypeScript doesn't widen them to `string`.
// Using `satisfies Record<string, React.CSSProperties>` gives us both type
// safety and correct property-level narrowing.

const styles = {
  root: {
    height: "100vh",
    display: "flex",
    flexDirection: "column" as const,
    background: "#0a0a0f",
    color: "#e2e2e8",
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    overflow: "hidden" as const,
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 16px",
    height: "52px",
    background: "#0d0d14",
    borderBottom: "1px solid #1e1e2e",
    flexShrink: 0,
    gap: "16px",
    zIndex: 100,
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    flex: 1,
    minWidth: 0,
    overflow: "hidden" as const,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    flexShrink: 0,
  },
  logoIcon: {
    fontSize: "16px",
    color: "#7c3aed",
    fontWeight: "bold" as const,
  },
  logoText: {
    fontSize: "15px",
    fontWeight: "700" as const,
    color: "#e2e2e8",
    letterSpacing: "0.05em",
  },
  logoAccent: {
    color: "#7c3aed",
  },
  headerDivider: {
    width: "1px",
    height: "24px",
    background: "#1e1e2e",
    flexShrink: 0,
  },
  langPicker: {
    display: "flex",
    gap: "6px",
    flexShrink: 0,
  },
  langBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "4px 10px",
    borderRadius: "6px",
    border: "1px solid #1e1e2e",
    background: "transparent",
    color: "#666",
    cursor: "pointer" as const,
    fontSize: "12px",
    transition: "all 0.15s",
    fontFamily: "inherit",
  },
  langIcon: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "18px",
    height: "18px",
    borderRadius: "3px",
    fontSize: "9px",
    fontWeight: "bold" as const,
    flexShrink: 0,
  },
  mainLayout: {
    display: "flex",
    flex: 1,
    overflow: "hidden" as const,
    position: "relative" as const,
  },
  sidebarWrapper: {
    transition: "width 0.2s ease, min-width 0.2s ease",
    overflow: "hidden" as const,
    flexShrink: 0,
  },
  sidebarToggle: {
    position: "absolute" as const,
    top: "16px",
    zIndex: 50,
    width: "20px",
    height: "40px",
    background: "#1e1e2e",
    border: "1px solid #2a2a3e",
    borderLeft: "none",
    borderRadius: "0 4px 4px 0",
    color: "#666",
    cursor: "pointer" as const,
    fontSize: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "left 0.2s ease",
    fontFamily: "inherit",
  },
  main: {
    flex: 1,
    overflow: "auto" as const,
    padding: "16px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "12px",
  },
} satisfies Record<string, React.CSSProperties>;

export default App;
