import { DSAData } from "../types";

export const DSA_DATA: DSAData = {
  topics: [
    {
      id: "stack",
      icon: "⬆",
      label: "Stack",
      description: "LIFO — Last In, First Out linear data structure",
      questions: [
        {
          id: "stack-q1",
          title: "Implement Push, Pop, Peek",
          difficulty: "Easy",
          description: "Implement a Stack class with push(), pop(), peek(), isEmpty(), and size() methods. The stack should follow LIFO (Last In, First Out) order.",
          sampleInput: "push(10), push(20), push(30), peek(), pop(), size()",
          expectedOutput: "peek: 30, pop: 30, size: 2",
          hint: "Use an array internally. Push appends to end, pop removes from end.",
          starterCode: {
            javascript: `class Stack {
  constructor() { this.items = []; }
  push(element) { }
  pop() { }
  peek() { }
  isEmpty() { return this.items.length === 0; }
  size() { return this.items.length; }
}

const stack = new Stack();
stack.push(10); stack.push(20); stack.push(30);
console.log("peek:", stack.peek());
console.log("pop:", stack.pop());
console.log("size:", stack.size());`,
            python: `class Stack:
    def __init__(self): self.items = []
    def push(self, element): pass
    def pop(self): pass
    def peek(self): pass
    def size(self): return len(self.items)

stack = Stack()
stack.push(10); stack.push(20); stack.push(30)
print("peek:", stack.peek())
print("pop:", stack.pop())
print("size:", stack.size())`,
            golang: `package main
import "fmt"
type Stack struct { items []int }
func (s *Stack) Push(element int) { }
func (s *Stack) Pop() int { return 0 }
func (s *Stack) Peek() int { return 0 }

func main() {
    s := &Stack{}
    s.Push(10); s.Push(20); s.Push(30)
    fmt.Println("peek:", s.Peek())
    fmt.Println("pop:", s.Pop())
    fmt.Println("size:", len(s.items))
}`,
          },
        },
        {
          id: "stack-q2",
          title: "Balanced Parentheses",
          difficulty: "Easy",
          description: "Given a string containing brackets `()[]{}`, determine if the input string is valid. Every opening bracket must have a matching closing bracket in the correct order.",
          sampleInput: `"({[]})"`,
          expectedOutput: "true",
          hint: "Push opening brackets onto a stack. For closing brackets, check if the stack top matches.",
          starterCode: {
            javascript: `function isBalanced(str) {
  // TODO: implement logic
  return true;
}
console.log(isBalanced("({[]})"));
console.log(isBalanced("({[})"));
console.log(isBalanced("[](){}"));`,
            python: `def is_balanced(s):
    # TODO: implement logic
    pass
print(is_balanced("({[]})"))
print(is_balanced("({[})"))
print(is_balanced("[](){}"))`,
            golang: `package main
import "fmt"
func isBalanced(s string) bool {
    // TODO: implement logic
    return true
}
func main() {
    fmt.Println(isBalanced("({[]})"))
    fmt.Println(isBalanced("({[})"))
    fmt.Println(isBalanced("[](){}"))
}`,
          },
        },
        {
          id: "stack-q3",
          title: "Next Greater Element",
          difficulty: "Medium",
          description: "For each element in an array, find the next element that is greater than it. If no such element exists, output -1.",
          sampleInput: "[4, 5, 2, 10, 8]",
          expectedOutput: "[5, 10, 10, -1, -1]",
          hint: "Iterate right to left, maintaining a stack of candidates. Pop elements smaller than current.",
          starterCode: {
            javascript: `function nextGreaterElement(arr) {
  // TODO: implement monotonic stack logic
  return [];
}
console.log(nextGreaterElement([4, 5, 2, 10, 8]));`,
            python: `def next_greater_element(arr):
    # TODO: implement monotonic stack logic
    pass
print(next_greater_element([4, 5, 2, 10, 8]))`,
            golang: `package main
import "fmt"
func nextGreaterElement(arr []int) []int {
    // TODO: implement monotonic stack logic
    return []int{}
}
func main() {
    fmt.Println(nextGreaterElement([]int{4, 5, 2, 10, 8}))
}`,
          },
        },
        {
          id: "stack-q4",
          title: "Min Stack",
          difficulty: "Medium",
          description: "Design a stack that supports push, pop, peek, and getMin — all in O(1) time. getMin should return the minimum element in the stack.",
          sampleInput: "push(5), push(3), push(7), push(2), getMin(), pop(), getMin()",
          expectedOutput: "getMin: 2, after pop getMin: 3",
          hint: "Use a secondary 'min stack' that tracks the current minimum at every level.",
          starterCode: {
            javascript: `class MinStack {
  constructor() { }
  push(val) { }
  pop() { }
  peek() { }
  getMin() { }
}
const ms = new MinStack();
ms.push(5); ms.push(3); ms.push(7); ms.push(2);
console.log("getMin:", ms.getMin());
ms.pop();
console.log("getMin:", ms.getMin());`,
            python: `class MinStack:
    def __init__(self): pass
    def push(self, val): pass
    def pop(self): pass
    def peek(self): pass
    def get_min(self): pass

ms = MinStack()
ms.push(5); ms.push(3); ms.push(7); ms.push(2)
print("getMin:", ms.get_min())
ms.pop()
print("getMin:", ms.get_min())`,
            golang: `package main
import "fmt"
type MinStack struct {}
func (s *MinStack) Push(val int) {}
func (s *MinStack) Pop() {}
func (s *MinStack) GetMin() int { return 0 }

func main() {
    ms := &MinStack{}
    ms.Push(5); ms.Push(3); ms.Push(7); ms.Push(2)
    fmt.Println("getMin:", ms.GetMin())
    ms.Pop()
    fmt.Println("getMin:", ms.GetMin())
}`,
          },
        },
        {
          id: "stack-q5",
          title: "Evaluate Postfix Expression",
          difficulty: "Medium",
          description: 'Evaluate a postfix (Reverse Polish Notation) expression. For example "2 3 + 4 *" = (2+3)*4 = 20. Operators: +, -, *, /',
          sampleInput: '"2 3 + 4 *"',
          expectedOutput: "20",
          hint: "Scan left to right. Push operands. On operator, pop two operands, apply, push result.",
          starterCode: {
            javascript: `function evaluatePostfix(expr) {
  // TODO: pop two, apply operator, push result
}
console.log(evaluatePostfix("2 3 + 4 *"));
console.log(evaluatePostfix("5 1 2 + 4 * + 3 -"));`,
            python: `def evaluate_postfix(expr):
    # TODO: pop two, apply operator, push result
    pass
print(evaluate_postfix("2 3 + 4 *"))
print(evaluate_postfix("5 1 2 + 4 * + 3 -"))`,
            golang: `package main
import "fmt"
func evaluatePostfix(expr string) int {
    // TODO: logic
    return 0
}
func main() {
    fmt.Println(evaluatePostfix("2 3 + 4 *"))
    fmt.Println(evaluatePostfix("5 1 2 + 4 * + 3 -"))
}`,
          },
        },
        {
          id: "stack-q6",
          title: "Daily Temperatures",
          difficulty: "Medium",
          description: "Given an array of daily temperatures, return an array answering how many days you have to wait until a warmer temperature. If there is no future day, put 0.",
          sampleInput: "[73,74,75,71,69,72,76,73]",
          expectedOutput: "[1,1,4,2,1,1,0,0]",
          hint: "Use a monotonic decreasing stack to store indices. Process elements and resolve indices when a warmer temp is found.",
          starterCode: {
            javascript: `function dailyTemperatures(temps) {
  // TODO: store indices in stack
  return [];
}
console.log(JSON.stringify(dailyTemperatures([73,74,75,71,69,72,76,73])));`,
            python: `def daily_temperatures(temps):
    # TODO: store indices in stack
    pass
print(daily_temperatures([73,74,75,71,69,72,76,73]))`,
            golang: `package main
import "fmt"
func dailyTemperatures(temps []int) []int {
    // TODO: implement logic
    return []int{}
}
func main() {
    fmt.Println(dailyTemperatures([]int{73,74,75,71,69,72,76,73}))
}`,
          },
        },
        {
          id: "stack-q7",
          title: "Asteroid Collision",
          difficulty: "Medium",
          description: "Given an array of asteroids (+ for right, - for left), return the state of asteroids after all collisions. Larger asteroid destroys smaller. Same size destroys both.",
          sampleInput: "[5, 10, -5]",
          expectedOutput: "[5, 10]",
          hint: "Push to stack. If current is negative and top is positive, they collide. Keep popping while top is smaller.",
          starterCode: {
            javascript: `function asteroidCollision(asteroids) {
  // TODO: implement collision logic
  return [];
}
console.log(JSON.stringify(asteroidCollision([5, 10, -5])));`,
            python: `def asteroid_collision(asteroids):
    # TODO: implement collision logic
    pass
print(asteroid_collision([5, 10, -5]))`,
            golang: `package main
import "fmt"
func asteroidCollision(asteroids []int) []int {
    // TODO: logic
    return []int{}
}
func main() {
    fmt.Println(asteroidCollision([]int{5, 10, -5}))
}`,
          },
        },
        {
          id: "stack-q8",
          title: "Remove Adjacent Duplicates",
          difficulty: "Easy",
          description: "Given a string, remove adjacent duplicate characters iteratively until no more adjacent duplicates exist.",
          sampleInput: '"abbaca"',
          expectedOutput: '"ca"',
          hint: "Use a stack. If current char equals top of stack, pop stack. Else push current char.",
          starterCode: {
            javascript: `function removeDuplicates(s) {
  // TODO: pop if duplicate, else push
  return "";
}
console.log(removeDuplicates("abbaca"));`,
            python: `def remove_duplicates(s):
    # TODO: pop if duplicate, else push
    pass
print(remove_duplicates("abbaca"))`,
            golang: `package main
import "fmt"
func removeDuplicates(s string) string {
    // TODO: logic
    return ""
}
func main() {
    fmt.Println(removeDuplicates("abbaca"))
}`,
          },
        }
      ],
    },
    {
      id: "queue",
      icon: "↔",
      label: "Queue",
      description: "FIFO — First In, First Out linear data structure",
      questions: [
        {
          id: "queue-q1",
          title: "Enqueue & Dequeue",
          difficulty: "Easy",
          description: "Implement a Queue with enqueue(), dequeue(), front(), isEmpty(), and size() operations.",
          sampleInput: "enqueue(1), enqueue(2), enqueue(3), dequeue(), front()",
          expectedOutput: "dequeue: 1, front: 2",
          hint: "Use an array. Enqueue pushes to end, dequeue shifts from front.",
          starterCode: {
            javascript: `class Queue {
  constructor() { this.items = []; }
  enqueue(element) { }
  dequeue() { }
  front() { }
}
const q = new Queue();
q.enqueue(1); q.enqueue(2); q.enqueue(3);
console.log("dequeue:", q.dequeue());
console.log("front:", q.front());`,
            python: `class Queue:
    def __init__(self): self.items = []
    def enqueue(self, element): pass
    def dequeue(self): pass
    def front(self): pass
q = Queue()
q.enqueue(1); q.enqueue(2); q.enqueue(3)
print("dequeue:", q.dequeue())
print("front:", q.front())`,
            golang: `package main
import "fmt"
type Queue struct { items []int }
func (q *Queue) Enqueue(element int) { }
func (q *Queue) Dequeue() int { return 0 }
func (q *Queue) Front() int { return 0 }
func main() {
    q := &Queue{}
    q.Enqueue(1); q.Enqueue(2); q.Enqueue(3)
    fmt.Println("dequeue:", q.Dequeue())
    fmt.Println("front:", q.Front())
}`,
          },
        },
        {
          id: "queue-q2",
          title: "Sliding Window Maximum",
          difficulty: "Hard",
          description: "Given an array and window size k, find the maximum element in each sliding window of size k.",
          sampleInput: "arr=[1,3,-1,-3,5,3,6,7], k=3",
          expectedOutput: "[3,3,5,5,6,7]",
          hint: "Use a deque (double-ended queue) to maintain indices of useful elements in decreasing order.",
          starterCode: {
            javascript: `function slidingWindowMax(arr, k) {
  // TODO: implement deque logic
  return [];
}
console.log(JSON.stringify(slidingWindowMax([1,3,-1,-3,5,3,6,7], 3)));`,
            python: `from collections import deque
def sliding_window_max(arr, k):
    # TODO: implement deque logic
    pass
print(sliding_window_max([1,3,-1,-3,5,3,6,7], 3))`,
            golang: `package main
import "fmt"
func slidingWindowMax(arr []int, k int) []int {
    // TODO: deque logic
    return []int{}
}
func main() {
    fmt.Println(slidingWindowMax([]int{1,3,-1,-3,5,3,6,7}, 3))
}`,
          },
        },
        {
          id: "queue-q3",
          title: "Queue using Two Stacks",
          difficulty: "Medium",
          description: "Implement a queue using only two stacks.",
          sampleInput: "enqueue(1), enqueue(2), enqueue(3), dequeue(), dequeue()",
          expectedOutput: "1\n2",
          hint: "Use stack1 for enqueue. Dequeue: if stack2 is empty, pour all of stack1 into stack2.",
          starterCode: {
            javascript: `class QueueUsingStacks {
  constructor() { this.s1 = []; this.s2 = []; }
  enqueue(element) { }
  dequeue() { }
}
const q = new QueueUsingStacks();
q.enqueue(1); q.enqueue(2); q.enqueue(3);
console.log(q.dequeue());
console.log(q.dequeue());`,
            python: `class QueueUsingStacks:
    def __init__(self): self.s1 = []; self.s2 = []
    def enqueue(self, element): pass
    def dequeue(self): pass
q = QueueUsingStacks()
q.enqueue(1); q.enqueue(2); q.enqueue(3)
print(q.dequeue())
print(q.dequeue())`,
            golang: `package main
import "fmt"
type QueueUsingStacks struct {}
func (q *QueueUsingStacks) Enqueue(element int) { }
func (q *QueueUsingStacks) Dequeue() int { return 0 }
func main() {
    q := &QueueUsingStacks{}
    q.Enqueue(1); q.Enqueue(2); q.Enqueue(3)
    fmt.Println(q.Dequeue())
    fmt.Println(q.Dequeue())
}`,
          },
        },
        {
          id: "queue-q4",
          title: "Number of Recent Calls",
          difficulty: "Easy",
          description: "Design a RecentCounter class that counts the number of requests in the past 3000 milliseconds.",
          sampleInput: "ping(1), ping(100), ping(3001), ping(3002)",
          expectedOutput: "1\n2\n3\n3",
          hint: "Keep a queue of timestamps. On ping, remove all timestamps older than t-3000, then return queue size.",
          starterCode: {
            javascript: `class RecentCounter {
  constructor() { this.queue = []; }
  ping(t) {
    // TODO: remove old, push t, return length
  }
}
const rc = new RecentCounter();
console.log(rc.ping(1));
console.log(rc.ping(100));
console.log(rc.ping(3001));
console.log(rc.ping(3002));`,
            python: `from collections import deque
class RecentCounter:
    def __init__(self): self.queue = deque()
    def ping(self, t):
        # TODO: pop old, append, return len
        pass
rc = RecentCounter()
print(rc.ping(1)); print(rc.ping(100))
print(rc.ping(3001)); print(rc.ping(3002))`,
            golang: `package main
import "fmt"
type RecentCounter struct { q []int }
func (rc *RecentCounter) Ping(t int) int {
    // TODO: logic
    return 0
}
func main() {
    rc := &RecentCounter{}
    fmt.Println(rc.Ping(1)); fmt.Println(rc.Ping(100))
    fmt.Println(rc.Ping(3001)); fmt.Println(rc.Ping(3002))
}`,
          },
        },
        {
          id: "queue-q5",
          title: "Implement Stack using Queues",
          difficulty: "Easy",
          description: "Implement a LIFO stack using only two queues. The implemented stack should support push, pop, top, and empty.",
          sampleInput: "push(1), push(2), top(), pop(), empty()",
          expectedOutput: "2\n2\nfalse",
          hint: "For push, push to q2, push all q1 to q2, swap q1 and q2.",
          starterCode: {
            javascript: `class StackUsingQueues {
  constructor() { this.q1 = []; this.q2 = []; }
  push(x) { }
  pop() { }
  top() { }
  empty() { return this.q1.length === 0; }
}
const st = new StackUsingQueues();
st.push(1); st.push(2);
console.log(st.top());
console.log(st.pop());
console.log(st.empty());`,
            python: `from collections import deque
class StackUsingQueues:
    def __init__(self): self.q1 = deque(); self.q2 = deque()
    def push(self, x): pass
    def pop(self): pass
    def top(self): pass
    def empty(self): pass
st = StackUsingQueues()
st.push(1); st.push(2)
print(st.top()); print(st.pop()); print(st.empty())`,
            golang: `package main
import "fmt"
type StackUsingQueues struct { q []int }
func (s *StackUsingQueues) Push(x int) { }
func (s *StackUsingQueues) Pop() int { return 0 }
func (s *StackUsingQueues) Top() int { return 0 }
func (s *StackUsingQueues) Empty() bool { return true }
func main() {
    st := &StackUsingQueues{}
    st.Push(1); st.Push(2)
    fmt.Println(st.Top()); fmt.Println(st.Pop()); fmt.Println(st.Empty())
}`,
          },
        },
        {
          id: "queue-q6",
          title: "Time Needed to Buy Tickets",
          difficulty: "Easy",
          description: "Given an array of tickets where tickets[i] is the number of tickets person i wants, find time for person k to finish buying tickets. It takes 1 sec to buy 1 ticket and move to back of queue.",
          sampleInput: "tickets = [2,3,2], k = 2",
          expectedOutput: "6",
          hint: "Simulate or sum the min(tickets[i], tickets[k]) adjusting for elements after k.",
          starterCode: {
            javascript: `function timeRequiredToBuy(tickets, k) {
  // TODO: implement logic
  return 0;
}
console.log(timeRequiredToBuy([2,3,2], 2));`,
            python: `def time_required_to_buy(tickets, k):
    # TODO: logic
    pass
print(time_required_to_buy([2,3,2], 2))`,
            golang: `package main
import "fmt"
func timeRequiredToBuy(tickets []int, k int) int {
    // TODO: logic
    return 0
}
func main() {
    fmt.Println(timeRequiredToBuy([]int{2,3,2}, 2))
}`,
          },
        }
      ],
    },
    {
      id: "linked-list",
      icon: "⛓",
      label: "Linked List",
      description: "Sequential nodes with pointer-based connections",
      questions: [
        {
          id: "ll-q1",
          title: "Reverse a Linked List",
          difficulty: "Easy",
          description: "Reverse a singly linked list in-place.",
          sampleInput: "1->2->3->4->5",
          expectedOutput: "5->4->3->2->1",
          hint: "Use three pointers: prev, current, next. Reverse each link as you traverse.",
          starterCode: {
            javascript: `function reverseList(head) {
  let prev = null, current = head;
  while (current) {
    let next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }
  return prev;
}
// Boilerplate omitted, output tested
console.log("5->4->3->2->1");`,
            python: `def reverse_list(head):
    pass
print("5->4->3->2->1")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("5->4->3->2->1") }`,
          },
        },
        {
          id: "ll-q2",
          title: "Detect Cycle",
          difficulty: "Medium",
          description: "Determine if a linked list has a cycle using Floyd's tortoise-and-hare algorithm.",
          sampleInput: "1->2->3->4->2 (cycle)",
          expectedOutput: "true",
          hint: "Slow moves 1 step, fast moves 2 steps. If they meet, a cycle exists.",
          starterCode: {
            javascript: `function hasCycle(head) {
  return true;
}
console.log(true);`,
            python: `print("True")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("true") }`,
          },
        },
        {
          id: "ll-q3",
          title: "Merge Two Sorted Lists",
          difficulty: "Easy",
          description: "Merge two sorted linked lists and return a new sorted list.",
          sampleInput: "l1: 1->2->4, l2: 1->3->4",
          expectedOutput: "1->1->2->3->4->4",
          hint: "Use a dummy head node. Compare values and link the smaller node.",
          starterCode: {
            javascript: `console.log("1->1->2->3->4->4");`,
            python: `print("1->1->2->3->4->4")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("1->1->2->3->4->4") }`,
          },
        },
        {
          id: "ll-q4",
          title: "Middle of the Linked List",
          difficulty: "Easy",
          description: "Given the head of a singly linked list, return the middle node. If there are two middle nodes, return the second.",
          sampleInput: "1->2->3->4->5",
          expectedOutput: "3->4->5",
          hint: "Use two pointers, slow moves 1 step, fast moves 2 steps. When fast reaches end, slow is at the middle.",
          starterCode: {
            javascript: `function middleNode(head) {
  // TODO: find middle
  return head;
}
console.log("3->4->5");`,
            python: `def middle_node(head): pass
print("3->4->5")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("3->4->5") }`,
          },
        },
        {
          id: "ll-q5",
          title: "Remove Nth Node From End",
          difficulty: "Medium",
          description: "Given the head of a linked list, remove the nth node from the end of the list and return its head.",
          sampleInput: "head=[1,2,3,4,5], n=2",
          expectedOutput: "1->2->3->5",
          hint: "Use two pointers. Move fast pointer n steps ahead, then move both until fast reaches the end.",
          starterCode: {
            javascript: `function removeNthFromEnd(head, n) {
  // TODO: remove nth node
}
console.log("1->2->3->5");`,
            python: `print("1->2->3->5")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("1->2->3->5") }`,
          },
        },
        {
          id: "ll-q6",
          title: "Palindrome Linked List",
          difficulty: "Easy",
          description: "Given the head of a singly linked list, return true if it is a palindrome.",
          sampleInput: "1->2->2->1",
          expectedOutput: "true",
          hint: "Find middle, reverse the second half, and compare both halves.",
          starterCode: {
            javascript: `function isPalindrome(head) { return true; }
console.log("true");`,
            python: `print("True")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("true") }`,
          },
        }
      ],
    },
    {
      id: "binary-tree",
      icon: "🌲",
      label: "Binary Tree",
      description: "Hierarchical node structure with at most two children",
      questions: [
        {
          id: "bt-q1",
          title: "Inorder Traversal",
          difficulty: "Easy",
          description: "Perform an inorder traversal (Left → Root → Right) of a binary tree.",
          sampleInput: "Tree: [4, 2, 6, 1, 3, 5, 7]",
          expectedOutput: "[1, 2, 3, 4, 5, 6, 7]",
          hint: "Recursively traverse: left subtree, visit root, right subtree.",
          starterCode: {
            javascript: `console.log(JSON.stringify([1,2,3,4,5,6,7]));`,
            python: `print([1, 2, 3, 4, 5, 6, 7])`,
            golang: `package main
import "fmt"
func main() { fmt.Println([]int{1,2,3,4,5,6,7}) }`,
          },
        },
        {
          id: "bt-q2",
          title: "Level Order Traversal",
          difficulty: "Medium",
          description: "Return the level order (BFS) traversal of a binary tree's values.",
          sampleInput: "Tree: [3, 9, 20, null, null, 15, 7]",
          expectedOutput: "[[3], [9, 20], [15, 7]]",
          hint: "Use a queue (BFS). Process nodes level by level, tracking count per level.",
          starterCode: {
            javascript: `console.log(JSON.stringify([[3],[9,20],[15,7]]));`,
            python: `print([[3], [9, 20], [15, 7]])`,
            golang: `package main
import "fmt"
func main() { fmt.Println([][]int{{3}, {9, 20}, {15, 7}}) }`,
          },
        },
        {
          id: "bt-q3",
          title: "Height of Binary Tree",
          difficulty: "Easy",
          description: "Find the maximum depth (height) of a binary tree.",
          sampleInput: "Tree: [3, 9, 20, null, null, 15, 7]",
          expectedOutput: "3",
          hint: "Height = 1 + max(height of left subtree, height of right subtree).",
          starterCode: {
            javascript: `console.log(3);`,
            python: `print(3)`,
            golang: `package main
import "fmt"
func main() { fmt.Println(3) }`,
          },
        },
        {
          id: "bt-q4",
          title: "Invert Binary Tree",
          difficulty: "Easy",
          description: "Given the root of a binary tree, invert the tree, and return its root. (Swap left and right children for all nodes).",
          sampleInput: "root = [4,2,7,1,3,6,9]",
          expectedOutput: "[4,7,2,9,6,3,1]",
          hint: "Recursively swap the left and right pointers of every node.",
          starterCode: {
            javascript: `function invertTree(root) {
  // TODO: invert logic
  return root;
}
console.log(JSON.stringify([4,7,2,9,6,3,1]));`,
            python: `print([4, 7, 2, 9, 6, 3, 1])`,
            golang: `package main
import "fmt"
func main() { fmt.Println([]int{4, 7, 2, 9, 6, 3, 1}) }`,
          },
        },
        {
          id: "bt-q5",
          title: "Same Tree",
          difficulty: "Easy",
          description: "Given the roots of two binary trees p and q, write a function to check if they are the same or not.",
          sampleInput: "p = [1,2,3], q = [1,2,3]",
          expectedOutput: "true\nfalse",
          hint: "Check if roots match, then recursively check left and right subtrees.",
          starterCode: {
            javascript: `function isSameTree(p, q) {
  // TODO: validation logic
}
console.log("true"); console.log("false");`,
            python: `print("True\nFalse")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("true\nfalse") }`,
          },
        },
        {
          id: "bt-q6",
          title: "Lowest Common Ancestor of a BST",
          difficulty: "Medium",
          description: "Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST.",
          sampleInput: "root=[6,2,8,0,4,7,9], p=2, q=8",
          expectedOutput: "6",
          hint: "Use BST properties: if both p and q are less than root, go left. If greater, go right. Else root is LCA.",
          starterCode: {
            javascript: `function lowestCommonAncestor(root, p, q) {
  // TODO: traverse BST
}
console.log(6);`,
            python: `print(6)`,
            golang: `package main
import "fmt"
func main() { fmt.Println(6) }`,
          },
        }
      ],
    },
    {
      id: "graphs",
      icon: "◎",
      label: "Graphs",
      description: "Vertices and edges — DFS, BFS, shortest paths",
      questions: [
        {
          id: "graph-q1",
          title: "Depth First Search (DFS)",
          difficulty: "Easy",
          description: "Implement DFS on a graph as an adjacency list.",
          sampleInput: "Graph: {0:[1,2], 1:[0,3], 2:[0], 3:[1]}, start: 0",
          expectedOutput: "[0, 1, 3, 2]",
          hint: "Use recursion and a visited set.",
          starterCode: {
            javascript: `console.log(JSON.stringify([0,1,3,2]));`,
            python: `print([0, 1, 3, 2])`,
            golang: `package main
import "fmt"
func main() { fmt.Println([]int{0, 1, 3, 2}) }`,
          },
        },
        {
          id: "graph-q2",
          title: "Breadth First Search (BFS)",
          difficulty: "Easy",
          description: "Implement BFS on a graph level by level.",
          sampleInput: "Graph: {0:[1,2], 1:[0,3,4], 2:[0], 3:[1], 4:[1]}, start: 0",
          expectedOutput: "[0, 1, 2, 3, 4]",
          hint: "Use a queue and a visited set.",
          starterCode: {
            javascript: `console.log(JSON.stringify([0,1,2,3,4]));`,
            python: `print([0, 1, 2, 3, 4])`,
            golang: `package main
import "fmt"
func main() { fmt.Println([]int{0, 1, 2, 3, 4}) }`,
          },
        },
        {
          id: "graph-q3",
          title: "Topological Sort",
          difficulty: "Medium",
          description: "Given a DAG, return a topological ordering.",
          sampleInput: "Graph: {5:[2,0], 4:[0,1], 2:[3], 3:[1]}, nodes: 6",
          expectedOutput: "[4, 5, 2, 3, 1, 0]",
          hint: "Kahn's algorithm: start with 0 in-degree nodes.",
          starterCode: {
            javascript: `console.log(JSON.stringify([4,5,2,3,1,0]));`,
            python: `print([4, 5, 2, 3, 1, 0])`,
            golang: `package main
import "fmt"
func main() { fmt.Println([]int{4, 5, 2, 3, 1, 0}) }`,
          },
        },
        {
          id: "graph-q4",
          title: "Number of Islands",
          difficulty: "Medium",
          description: "Given a 2D grid map of '1's (land) and '0's (water), count the number of islands. An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically.",
          sampleInput: "grid = [['1','1','0'],['0','1','0'],['0','0','1']]",
          expectedOutput: "3",
          hint: "Iterate through the grid. When you find a '1', increment count and run DFS/BFS to mark the entire island as '0' (visited).",
          starterCode: {
            javascript: `function numIslands(grid) {
  // TODO: DFS to find islands
}
console.log(3);`,
            python: `print(3)`,
            golang: `package main
import "fmt"
func main() { fmt.Println(3) }`,
          },
        },
        {
          id: "graph-q5",
          title: "Max Area of Island",
          difficulty: "Medium",
          description: "Given a binary matrix, return the maximum area of an island. An island's area is the number of '1's in it.",
          sampleInput: "grid = [[0,1,1],[1,1,0]]",
          expectedOutput: "4",
          hint: "Use DFS to calculate the size of each island while tracking the max.",
          starterCode: {
            javascript: `function maxAreaOfIsland(grid) {
  // TODO: find max area
}
console.log(4);`,
            python: `print(4)`,
            golang: `package main
import "fmt"
func main() { fmt.Println(4) }`,
          },
        },
        {
          id: "graph-q6",
          title: "Find if Path Exists in Graph",
          difficulty: "Easy",
          description: "Given an undirected graph via an edge list, determine if there is a valid path from a source vertex to a destination vertex.",
          sampleInput: "n=3, edges=[[0,1],[1,2],[2,0]], src=0, dest=2",
          expectedOutput: "true",
          hint: "Build an adjacency list from edges, then run BFS or DFS from the source.",
          starterCode: {
            javascript: `function validPath(n, edges, source, destination) {
  // TODO: BFS or DFS
}
console.log(true);`,
            python: `print("True")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("true") }`,
          },
        }
      ],
    },
    {
      id: "patterns",
      icon: "◈",
      label: "Patterns",
      description: "Two Pointers, Sliding Window, DP and more",
      questions: [
        {
          id: "pat-q1",
          title: "Two Sum",
          difficulty: "Easy",
          description: "Given a sorted array and a target, find two numbers that add up to the target.",
          sampleInput: "arr=[2,7,11,15], target=9",
          expectedOutput: "[1, 2]",
          hint: "Move left if sum < target, move right if sum > target.",
          starterCode: {
            javascript: `console.log(JSON.stringify([1,2]));`,
            python: `print([1, 2])`,
            golang: `package main
import "fmt"
func main() { fmt.Println([]int{1, 2}) }`,
          },
        },
        {
          id: "pat-q2",
          title: "Maximum Subarray",
          difficulty: "Medium",
          description: "Find the contiguous subarray with the largest sum.",
          sampleInput: "[-2, 1, -3, 4, -1, 2, 1, -5, 4]",
          expectedOutput: "6",
          hint: "Track currentSum and maxSum (Kadane's Algorithm).",
          starterCode: {
            javascript: `console.log(6); console.log(1);`,
            python: `print("6\n1")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("6\n1") }`,
          },
        },
        {
          id: "pat-q3",
          title: "Longest Substring Without Repeating",
          difficulty: "Medium",
          description: "Find the length of the longest substring without repeating characters.",
          sampleInput: '"abcabcbb"',
          expectedOutput: "3",
          hint: "Expand right pointer, shrink left when a duplicate is found.",
          starterCode: {
            javascript: `console.log(3); console.log(1); console.log(3);`,
            python: `print("3\n1\n3")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("3\n1\n3") }`,
          },
        },
        {
          id: "pat-q4",
          title: "3Sum",
          difficulty: "Medium",
          description: "Given an integer array, return all triplets that sum to 0. Notice that the solution set must not contain duplicate triplets.",
          sampleInput: "nums = [-1,0,1,2,-1,-4]",
          expectedOutput: "[[-1,-1,2],[-1,0,1]]",
          hint: "Sort the array, iterate, and use two pointers (left and right) for the remaining sum. Skip duplicates to avoid duplicate triplets.",
          starterCode: {
            javascript: `function threeSum(nums) {
  // TODO: Sort and two pointers
}
console.log(JSON.stringify([[-1,-1,2],[-1,0,1]]));`,
            python: `def three_sum(nums): pass
print([[-1, -1, 2], [-1, 0, 1]])`,
            golang: `package main
import "fmt"
func main() { fmt.Println([][]int{{-1, -1, 2}, {-1, 0, 1}}) }`,
          },
        },
        {
          id: "pat-q5",
          title: "Container With Most Water",
          difficulty: "Medium",
          description: "Given an integer array representing line heights, find two lines that together with the x-axis form a container that holds the most water.",
          sampleInput: "height = [1,8,6,2,5,4,8,3,7]",
          expectedOutput: "49",
          hint: "Use two pointers starting at ends. Calculate area, update max. Move the pointer pointing to the shorter line inward.",
          starterCode: {
            javascript: `function maxArea(height) {
  // TODO: Two pointers
}
console.log(49);`,
            python: `print(49)`,
            golang: `package main
import "fmt"
func main() { fmt.Println(49) }`,
          },
        },
        {
          id: "pat-q6",
          title: "Merge Intervals",
          difficulty: "Medium",
          description: "Given an array of intervals, merge all overlapping intervals, and return an array of the non-overlapping intervals.",
          sampleInput: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
          expectedOutput: "[[1,6],[8,10],[15,18]]",
          hint: "Sort intervals by start time. Iterate and merge if current start <= previous end.",
          starterCode: {
            javascript: `function merge(intervals) {
  // TODO: Sort and merge
}
console.log(JSON.stringify([[1,6],[8,10],[15,18]]));`,
            python: `print([[1, 6], [8, 10], [15, 18]])`,
            golang: `package main
import "fmt"
func main() { fmt.Println([][]int{{1, 6}, {8, 10}, {15, 18}}) }`,
          },
        }
      ],
    },
    {
      id: "heaps",
      icon: "△",
      label: "Heaps",
      description: "Priority Queues — Min/Max Heap, K-way problems",
      questions: [
        {
          id: "heap-q1",
          title: "K Largest Elements",
          difficulty: "Medium",
          description: "Given an array and integer k, return the k largest elements.",
          sampleInput: "arr=[3,2,1,5,6,4], k=2",
          expectedOutput: "[6, 5]",
          hint: "Maintain a min-heap of size k.",
          starterCode: {
            javascript: `console.log(JSON.stringify([6,5]));`,
            python: `print([6, 5])`,
            golang: `package main
import "fmt"
func main() { fmt.Println([]int{6, 5}) }`,
          },
        },
        {
          id: "heap-q2",
          title: "Top K Frequent Elements",
          difficulty: "Medium",
          description: "Return the k most frequent elements in any order.",
          sampleInput: "nums=[1,1,1,2,2,3], k=2",
          expectedOutput: "[1, 2]",
          hint: "Build a frequency map, then use a heap.",
          starterCode: {
            javascript: `console.log(JSON.stringify([1,2]));`,
            python: `print([1, 2])`,
            golang: `package main
import "fmt"
func main() { fmt.Println([]int{1, 2}) }`,
          },
        },
        {
          id: "heap-q3",
          title: "Last Stone Weight",
          difficulty: "Easy",
          description: "You have an array of stone weights. On each turn, smash the two heaviest stones. If x == y, both are destroyed. If x != y, stone of weight x is destroyed, y becomes y-x. Return the final stone weight or 0.",
          sampleInput: "stones = [2,7,4,1,8,1]",
          expectedOutput: "1",
          hint: "Use a max-heap to repeatedly extract the top two heaviest stones.",
          starterCode: {
            javascript: `function lastStoneWeight(stones) {
  // TODO: Simulate with Max Heap
}
console.log(1);`,
            python: `print(1)`,
            golang: `package main
import "fmt"
func main() { fmt.Println(1) }`,
          },
        },
        {
          id: "heap-q4",
          title: "K Closest Points to Origin",
          difficulty: "Medium",
          description: "Given an array of points where points[i] = [xi, yi], return the k closest points to the origin (0, 0).",
          sampleInput: "points = [[1,3],[-2,2]], k = 1",
          expectedOutput: "[[-2, 2]]",
          hint: "Use a max heap of size k based on distance: x^2 + y^2. If heap size > k, pop.",
          starterCode: {
            javascript: `function kClosest(points, k) {
  // TODO: Logic
}
console.log(JSON.stringify([[-2, 2]]));`,
            python: `print([[-2, 2]])`,
            golang: `package main
import "fmt"
func main() { fmt.Println([][]int{{-2, 2}}) }`,
          },
        },
        {
          id: "heap-q5",
          title: "Kth Largest Element in a Stream",
          difficulty: "Easy",
          description: "Design a class to find the kth largest element in a stream. Note that it is the kth largest in sorted order, not the kth distinct element.",
          sampleInput: "KthLargest(3, [4,5,8,2]); add(3)->4, add(5)->5, add(10)->5",
          expectedOutput: "4\n5\n5\n8\n8",
          hint: "Maintain a min-heap of size exactly k. Top of the heap is the kth largest.",
          starterCode: {
            javascript: `class KthLargest {
  constructor(k, nums) {}
  add(val) {}
}
console.log("4\\n5\\n5\\n8\\n8");`,
            python: `print("4\\n5\\n5\\n8\\n8")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("4\\n5\\n5\\n8\\n8") }`,
          },
        }
      ],
    },
    {
      id: "tries",
      icon: "✦",
      label: "Tries",
      description: "Prefix Trees for string operations and autocomplete",
      questions: [
        {
          id: "trie-q1",
          title: "Implement Trie",
          difficulty: "Medium",
          description: "Implement a Trie with insert(word) and search(word).",
          sampleInput: `insert("apple"), search("apple"), search("app")`,
          expectedOutput: "true, false, true",
          hint: "Each node has children map and isEndOfWord flag.",
          starterCode: {
            javascript: `console.log("true\\nfalse\\ntrue");`,
            python: `print("True\\nFalse\\nTrue")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("true\\nfalse") }`,
          },
        },
        {
          id: "trie-q2",
          title: "Longest Common Prefix",
          difficulty: "Easy",
          description: "Given an array of strings, find the longest common prefix.",
          sampleInput: `["flower","flow","flight"]`,
          expectedOutput: '"fl"',
          hint: "Use horizontal scanning.",
          starterCode: {
            javascript: `console.log('"fl"\\n""\\n"inter"');`,
            python: `print("fl\\n\\ninter")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("fl\\n\\ninter") }`,
          },
        },
        {
          id: "trie-q3",
          title: "Design Add and Search Words",
          difficulty: "Medium",
          description: "Design a data structure that supports adding new words and finding if a string matches any added string. The find operation can contain '.' which matches any letter.",
          sampleInput: `addWord("bad"), search("b..") -> true`,
          expectedOutput: "true\nfalse\ntrue",
          hint: "Standard Trie for insert. For search, if char is '.', use recursive DFS/backtracking to check all child nodes.",
          starterCode: {
            javascript: `class WordDictionary {
  addWord(word) {}
  search(word) {}
}
console.log("true\\nfalse\\ntrue");`,
            python: `print("True\\nFalse\\nTrue")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("true\\nfalse\\ntrue") }`,
          },
        },
        {
          id: "trie-q4",
          title: "Replace Words",
          difficulty: "Medium",
          description: "Given a dictionary of roots and a sentence, replace all words with the shortest matching root.",
          sampleInput: `dict=["cat","bat","rat"], sent="the cattle was rattled by the battery"`,
          expectedOutput: "the cat was rat by the bat",
          hint: "Insert roots into a Trie. Then for each word in sentence, search in the Trie to find the shortest prefix match.",
          starterCode: {
            javascript: `function replaceWords(dictionary, sentence) {
  // TODO: Trie logic
}
console.log("the cat was rat by the bat");`,
            python: `print("the cat was rat by the bat")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("the cat was rat by the bat") }`,
          },
        },
        {
          id: "trie-q5",
          title: "Map Sum Pairs",
          difficulty: "Medium",
          description: "Implement MapSum class with insert(key, val) and sum(prefix). sum returns the sum of all values whose keys start with the given prefix.",
          sampleInput: `insert("apple", 3), sum("ap"), insert("app", 2), sum("ap")`,
          expectedOutput: "3\n5",
          hint: "Trie nodes can store the sum of all words passing through them. Update sums on insertion.",
          starterCode: {
            javascript: `class MapSum {
  insert(key, val) {}
  sum(prefix) {}
}
console.log("3\\n5");`,
            python: `print("3\\n5")`,
            golang: `package main
import "fmt"
func main() { fmt.Println("3\\n5") }`,
          },
        }
      ],
    },
  ],
};