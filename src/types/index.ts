export type Language = "javascript" | "python" | "golang";
export type Difficulty = "Easy" | "Medium" | "Hard";

export interface StarterCode {
  javascript: string;
  python: string;
  golang: string;
}

export interface Question {
  id: string;
  title: string;
  difficulty: Difficulty;
  description: string;
  sampleInput: string;
  expectedOutput: string;
  hint: string;
  starterCode: StarterCode;
}

export interface Topic {
  id: string;
  icon: string;
  label: string;
  description: string;
  questions: Question[];
}

export interface DSAData {
  topics: Topic[];
}

export interface ExecutionResult {
  result: string;
  expected: string;
  passed: boolean;
}

export interface MockExecutionMap {
  [questionId: string]: {
    javascript: string;
    python: string;
    golang: string;
  };
}
