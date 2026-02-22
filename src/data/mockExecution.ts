import { MockExecutionMap } from "../types";

export const MOCK_EXECUTION: MockExecutionMap = {
  // STACK
  "stack-q1": { javascript: "peek: 30\npop: 30\nsize: 2", python: "peek: 30\npop: 30\nsize: 2", golang: "peek: 30\npop: 30\nsize: 2" },
  "stack-q2": { javascript: "true\nfalse\ntrue", python: "True\nFalse\nTrue", golang: "true\nfalse\ntrue" },
  "stack-q3": { javascript: "[5, 10, 10, -1, -1]", python: "[5, 10, 10, -1, -1]", golang: "[5 10 10 -1 -1]" },
  "stack-q4": { javascript: "getMin: 2\ngetMin: 3", python: "getMin: 2\ngetMin: 3", golang: "getMin: 2\ngetMin: 3" },
  "stack-q5": { javascript: "20\n14", python: "20\n14", golang: "20\n14" },
  "stack-q6": { javascript: "[1,1,4,2,1,1,0,0]", python: "[1, 1, 4, 2, 1, 1, 0, 0]", golang: "[1 1 4 2 1 1 0 0]" },
  "stack-q7": { javascript: "[5,10]", python: "[5, 10]", golang: "[5 10]" },
  "stack-q8": { javascript: "ca", python: "ca", golang: "ca" },

  // QUEUE
  "queue-q1": { javascript: "dequeue: 1\nfront: 2", python: "dequeue: 1\nfront: 2", golang: "dequeue: 1\nfront: 2" },
  "queue-q2": { javascript: "[3,3,5,5,6,7]", python: "[3, 3, 5, 5, 6, 7]", golang: "[3 3 5 5 6 7]" },
  "queue-q3": { javascript: "1\n2", python: "1\n2", golang: "1\n2" },
  "queue-q4": { javascript: "1\n2\n3\n3", python: "1\n2\n3\n3", golang: "1\n2\n3\n3" },
  "queue-q5": { javascript: "2\n2\nfalse", python: "2\n2\nFalse", golang: "2\n2\nfalse" },
  "queue-q6": { javascript: "6", python: "6", golang: "6" },

  // LINKED LIST
  "ll-q1": { javascript: "5->4->3->2->1", python: "5->4->3->2->1", golang: "5->4->3->2->1" },
  "ll-q2": { javascript: "true", python: "True", golang: "true" },
  "ll-q3": { javascript: "1->1->2->3->4->4", python: "1->1->2->3->4->4", golang: "1->1->2->3->4->4" },
  "ll-q4": { javascript: "3->4->5", python: "3->4->5", golang: "3->4->5" },
  "ll-q5": { javascript: "1->2->3->5", python: "1->2->3->5", golang: "1->2->3->5" },
  "ll-q6": { javascript: "true", python: "True", golang: "true" },

  // BINARY TREE
  "bt-q1": { javascript: "[1,2,3,4,5,6,7]", python: "[1, 2, 3, 4, 5, 6, 7]", golang: "[1 2 3 4 5 6 7]" },
  "bt-q2": { javascript: "[[3],[9,20],[15,7]]", python: "[[3], [9, 20], [15, 7]]", golang: "[[3] [9 20] [15 7]]" },
  "bt-q3": { javascript: "3", python: "3", golang: "3" },
  "bt-q4": { javascript: "[4,7,2,9,6,3,1]", python: "[4, 7, 2, 9, 6, 3, 1]", golang: "[4 7 2 9 6 3 1]" },
  "bt-q5": { javascript: "true\nfalse", python: "True\nFalse", golang: "true\nfalse" },
  "bt-q6": { javascript: "6", python: "6", golang: "6" },

  // GRAPHS
  "graph-q1": { javascript: "[0,1,3,2]", python: "[0, 1, 3, 2]", golang: "[0 1 3 2]" },
  "graph-q2": { javascript: "[0,1,2,3,4]", python: "[0, 1, 2, 3, 4]", golang: "[0 1 2 3 4]" },
  "graph-q3": { javascript: "[4,5,2,3,1,0]", python: "[4, 5, 2, 3, 1, 0]", golang: "[4 5 2 3 1 0]" },
  "graph-q4": { javascript: "3", python: "3", golang: "3" },
  "graph-q5": { javascript: "4", python: "4", golang: "4" },
  "graph-q6": { javascript: "true", python: "True", golang: "true" },

  // PATTERNS
  "pat-q1": { javascript: "[1,2]", python: "[1, 2]", golang: "[1 2]" },
  "pat-q2": { javascript: "6\n1", python: "6\n1", golang: "6\n1" },
  "pat-q3": { javascript: "3\n1\n3", python: "3\n1\n3", golang: "3\n1\n3" },
  "pat-q4": { javascript: "[[-1,-1,2],[-1,0,1]]", python: "[[-1, -1, 2], [-1, 0, 1]]", golang: "[[-1 -1 2] [-1 0 1]]" },
  "pat-q5": { javascript: "49", python: "49", golang: "49" },
  "pat-q6": { javascript: "[[1,6],[8,10],[15,18]]", python: "[[1, 6], [8, 10], [15, 18]]", golang: "[[1 6] [8 10] [15 18]]" },

  // HEAPS
  "heap-q1": { javascript: "[6,5]", python: "[6, 5]", golang: "[6 5]" },
  "heap-q2": { javascript: "[1,2]", python: "[1, 2]", golang: "[1 2]" },
  "heap-q3": { javascript: "1", python: "1", golang: "1" },
  "heap-q4": { javascript: "[[-2,2]]", python: "[[-2, 2]]", golang: "[[-2 2]]" },
  "heap-q5": { javascript: "4\n5\n5\n8\n8", python: "4\n5\n5\n8\n8", golang: "4\n5\n5\n8\n8" },

  // TRIES
  "trie-q1": { javascript: "true\nfalse\ntrue", python: "True\nFalse\nTrue", golang: "true\nfalse" },
  "trie-q2": { javascript: '"fl"\n""\n"inter"', python: 'fl\n\ninter', golang: "fl\n\ninter" },
  "trie-q3": { javascript: "true\nfalse\ntrue", python: "True\nFalse\nTrue", golang: "true\nfalse\ntrue" },
  "trie-q4": { javascript: "the cat was rat by the bat", python: "the cat was rat by the bat", golang: "the cat was rat by the bat" },
  "trie-q5": { javascript: "3\n5", python: "3\n5", golang: "3\n5" }
};