/**
 * MarkdownParser
 *
 * Utility for parsing DSA markdown files into structured JSON data.
 * This is used if you want to load topics dynamically from .md files
 * instead of using the static dsaData.ts.
 *
 * Expected Markdown Format per question:
 *
 * ### Q1. Title
 * **Difficulty:** Easy | Medium | Hard
 * **Description:** ...
 * **Input:** ...
 * **Output:** ...
 * **Hint:** ...
 *
 * ```javascript
 * // starter code here
 * ```
 */

import { Question, Topic, Difficulty } from "../types";

interface ParsedQuestion {
  id: string;
  title: string;
  difficulty: Difficulty;
  description: string;
  sampleInput: string;
  expectedOutput: string;
  hint: string;
  starterCode: { javascript: string; python: string; golang: string };
}

/**
 * Parse a raw markdown string into a Topic object.
 * @param markdown - raw markdown file content
 * @param topicId - identifier for this topic (e.g. "stack")
 * @param topicLabel - display label (e.g. "Stack")
 * @param topicIcon - emoji icon (e.g. "⬆")
 */
export function parseMarkdownToTopic(
  markdown: string,
  topicId: string,
  topicLabel: string,
  topicIcon: string
): Topic {
  const questions = extractQuestions(markdown, topicId);
  return {
    id: topicId,
    icon: topicIcon,
    label: topicLabel,
    description: extractDescription(markdown),
    questions,
  };
}

/** Extract the first paragraph after the H1 as the topic description */
function extractDescription(markdown: string): string {
  const lines = markdown.split("\n");
  let inHeader = false;
  for (const line of lines) {
    if (line.startsWith("# ")) { inHeader = true; continue; }
    if (inHeader && line.trim() && !line.startsWith("#")) return line.trim();
  }
  return "";
}

/** Extract all questions from the markdown */
function extractQuestions(markdown: string, topicId: string): ParsedQuestion[] {
  const questions: ParsedQuestion[] = [];

  // Split on question headers like "### Q1." or "### 1.1"
  const questionBlocks = markdown.split(/(?=###\s)/);

  let qIndex = 0;
  for (const block of questionBlocks) {
    if (!block.trim() || !block.startsWith("###")) continue;

    const titleMatch = block.match(/^###\s+[\d.]+\s+(.+)/m);
    if (!titleMatch) continue;

    const title = titleMatch[1].trim();
    const difficulty = extractField(block, "Difficulty") as Difficulty || "Medium";
    const description = extractField(block, "Description") || extractFirstParagraph(block);
    const sampleInput = extractField(block, "Input") || extractField(block, "Sample Input") || "";
    const expectedOutput = extractField(block, "Output") || extractField(block, "Expected Output") || "";
    const hint = extractField(block, "Hint") || "";

    const jsCode = extractCodeBlock(block, "javascript") || extractCodeBlock(block, "js") || "";
    const pyCode = extractCodeBlock(block, "python") || "";
    const goCode = extractCodeBlock(block, "golang") || extractCodeBlock(block, "go") || "";

    qIndex++;
    questions.push({
      id: `${topicId}-q${qIndex}`,
      title,
      difficulty,
      description,
      sampleInput,
      expectedOutput,
      hint,
      starterCode: {
        javascript: jsCode,
        python: pyCode,
        golang: goCode,
      },
    });
  }

  return questions;
}

/** Extract a named field like **Description:** value */
function extractField(block: string, fieldName: string): string {
  const regex = new RegExp(`\\*\\*${fieldName}:\\*\\*\\s*(.+)`, "i");
  const match = block.match(regex);
  return match ? match[1].trim() : "";
}

/** Extract first non-header paragraph from a block */
function extractFirstParagraph(block: string): string {
  const lines = block.split("\n");
  const paragraphLines: string[] = [];
  let started = false;

  for (const line of lines) {
    if (line.startsWith("#")) continue;
    if (line.startsWith("```")) break;
    if (line.startsWith("**")) continue;
    if (line.trim()) {
      started = true;
      paragraphLines.push(line.trim());
    } else if (started && paragraphLines.length > 0) {
      break;
    }
  }

  return paragraphLines.join(" ");
}

/** Extract a fenced code block by language */
function extractCodeBlock(block: string, language: string): string {
  const regex = new RegExp("```" + language + "\\n([\\s\\S]*?)```", "i");
  const match = block.match(regex);
  return match ? match[1].trimEnd() : "";
}

/**
 * Utility: load a .md file via fetch and parse it into a Topic.
 * Usage in a React component:
 *
 *   const topic = await loadMarkdownTopic('/data/stack.md', 'stack', 'Stack', '⬆');
 */
export async function loadMarkdownTopic(
  url: string,
  topicId: string,
  topicLabel: string,
  topicIcon: string
): Promise<Topic> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load markdown from ${url}`);
  const markdown = await res.text();
  return parseMarkdownToTopic(markdown, topicId, topicLabel, topicIcon);
}
