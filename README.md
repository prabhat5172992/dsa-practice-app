# DSA Lab — React + TypeScript Practice App

A dark-themed, terminal-aesthetic DSA practice platform with 20+ problems across 8 topics, multi-language support, and simulated code execution.

---

## 🗂 Project Structure

```
dsa-practice-app/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── netlify.toml
└── src/
    ├── main.tsx                    # Entry point
    ├── App.tsx                     # Root layout & state
    ├── types/
    │   └── index.ts                # TypeScript interfaces
    ├── data/
    │   ├── dsaData.ts              # All topics & questions
    │   ├── mockExecution.ts        # Mock output per question/language
    │   └── constants.ts            # Difficulty colors, language config
    ├── components/
    │   ├── TopicSelector.tsx       # Header topic tabs
    │   ├── QuestionList.tsx        # Sidebar question list
    │   ├── ProblemPanel.tsx        # Problem description + hint
    │   ├── CodeEditor.tsx          # Textarea editor with line numbers
    │   ├── OutputPanel.tsx         # Result comparison panel
    │   └── MarkdownParser.ts       # Utility to parse .md → Topic data
    └── styles/
        └── global.css              # Reset + animations + scrollbars
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### 3. Build for production

```bash
npm run build
```

---

## ☁️ Deploy to Netlify

### Option A — Netlify CLI

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Option B — Netlify Dashboard

1. Push this repo to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → "Add new site" → "Import an existing project"
3. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click Deploy

The `netlify.toml` already handles SPA redirects for you.

---

## ✨ Features

| Feature | Details |
|---|---|
| **8 Topics** | Stack, Queue, Linked List, Binary Tree, Graphs, Patterns, Heaps, Tries |
| **20+ Problems** | Easy / Medium / Hard difficulties |
| **3 Languages** | JavaScript, Python, Go — with per-language starter code |
| **Code Editor** | Line numbers, Tab key indent, Reset button |
| **Mock Execution** | Simulated run with pass/fail comparison |
| **Hints** | Toggle per-question hints |
| **Collapsible Sidebar** | More space for the editor |

---

## 🔧 Adding More Questions

Edit `src/data/dsaData.ts` and add entries to any topic's `questions` array:

```ts
{
  id: "stack-q6",
  title: "Your New Problem",
  difficulty: "Hard",
  description: "...",
  sampleInput: "...",
  expectedOutput: "...",
  hint: "...",
  starterCode: {
    javascript: `// JS starter code`,
    python: `# Python starter code`,
    golang: `// Go starter code`,
  },
}
```

Then add a matching entry in `src/data/mockExecution.ts`:

```ts
"stack-q6": {
  javascript: "expected output here",
  python: "expected output here",
  golang: "expected output here",
},
```

---

## 📦 Loading Topics from Markdown Files

`src/components/MarkdownParser.ts` exports a `loadMarkdownTopic` function you can use to dynamically load `.md` files:

```ts
import { loadMarkdownTopic } from "./components/MarkdownParser";

const topic = await loadMarkdownTopic(
  "/data/stack.md",
  "stack",
  "Stack",
  "⬆"
);
```

Place your `.md` files in `public/data/` and they'll be served statically.

---

## 🎨 Customization

- **Colors & theme** — edit `src/styles/global.css` and inline styles in each component
- **Add a real code runner** — replace the mock timeout in `App.tsx` `handleRun` with a call to a Judge0 API or similar
- **Add Monaco Editor** — install `@monaco-editor/react` and replace `CodeEditor.tsx` textarea with `<Editor />`
