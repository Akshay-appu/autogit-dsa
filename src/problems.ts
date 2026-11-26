export interface DsaProblem {
  id: string;
  title: string;
  topic: string;
  platform: 'LeetCode' | 'GeeksforGeeks' | 'HackerRank' | 'Custom';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  url: string;
}

export const BUILTIN_PROBLEMS: DsaProblem[] = [
  // Arrays & Hashing
  { id: 'lc-two-sum', title: 'Two Sum', topic: 'Arrays & Hashing', platform: 'LeetCode', difficulty: 'Easy', url: 'https://leetcode.com/problems/two-sum/' },
  { id: 'lc-contains-duplicate', title: 'Contains Duplicate', topic: 'Arrays & Hashing', platform: 'LeetCode', difficulty: 'Easy', url: 'https://leetcode.com/problems/contains-duplicate/' },
  { id: 'lc-valid-anagram', title: 'Valid Anagram', topic: 'Arrays & Hashing', platform: 'LeetCode', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-anagram/' },
  { id: 'lc-group-anagrams', title: 'Group Anagrams', topic: 'Arrays & Hashing', platform: 'LeetCode', difficulty: 'Medium', url: 'https://leetcode.com/problems/group-anagrams/' },
  { id: 'gfg-kadanes-algorithm', title: "Kadane's Algorithm", topic: 'Arrays & Hashing', platform: 'GeeksforGeeks', difficulty: 'Medium', url: 'https://www.geeksforgeeks.org/problems/kadanes-algorithm-1587115620/1' },
  { id: 'hr-simple-array-sum', title: 'Simple Array Sum', topic: 'Arrays & Hashing', platform: 'HackerRank', difficulty: 'Easy', url: 'https://www.hackerrank.com/challenges/simple-array-sum/problem' },

  // Two Pointers
  { id: 'lc-valid-palindrome', title: 'Valid Palindrome', topic: 'Two Pointers', platform: 'LeetCode', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-palindrome/' },
  { id: 'lc-3sum', title: '3Sum', topic: 'Two Pointers', platform: 'LeetCode', difficulty: 'Medium', url: 'https://leetcode.com/problems/3sum/' },
  { id: 'lc-container-most-water', title: 'Container With Most Water', topic: 'Two Pointers', platform: 'LeetCode', difficulty: 'Medium', url: 'https://leetcode.com/problems/container-with-most-water/' },

  // Sliding Window
  { id: 'lc-best-time-stock', title: 'Best Time to Buy and Sell Stock', topic: 'Sliding Window', platform: 'LeetCode', difficulty: 'Easy', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
  { id: 'lc-longest-substr', title: 'Longest Substring Without Repeating Characters', topic: 'Sliding Window', platform: 'LeetCode', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
  { id: 'gfg-subarray-sum', title: 'Indexes of Subarray Sum', topic: 'Sliding Window', platform: 'GeeksforGeeks', difficulty: 'Medium', url: 'https://www.geeksforgeeks.org/problems/subarray-with-given-sum-1587115621/1' },

  // Stack
  { id: 'lc-valid-parentheses', title: 'Valid Parentheses', topic: 'Stack', platform: 'LeetCode', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-parentheses/' },
  { id: 'lc-min-stack', title: 'Min Stack', topic: 'Stack', platform: 'LeetCode', difficulty: 'Medium', url: 'https://leetcode.com/problems/min-stack/' },
  { id: 'hr-balanced-brackets', title: 'Balanced Brackets', topic: 'Stack', platform: 'HackerRank', difficulty: 'Medium', url: 'https://www.hackerrank.com/challenges/balanced-brackets/problem' },

  // Binary Search
  { id: 'lc-binary-search', title: 'Binary Search', topic: 'Binary Search', platform: 'LeetCode', difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-search/' },
  { id: 'lc-search-rotated', title: 'Search in Rotated Sorted Array', topic: 'Binary Search', platform: 'LeetCode', difficulty: 'Medium', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
  { id: 'gfg-binary-search', title: 'Binary Search (GFG)', topic: 'Binary Search', platform: 'GeeksforGeeks', difficulty: 'Easy', url: 'https://www.geeksforgeeks.org/problems/binary-search-1587115620/1' },

  // Linked List
  { id: 'lc-reverse-linked-list', title: 'Reverse Linked List', topic: 'Linked List', platform: 'LeetCode', difficulty: 'Easy', url: 'https://leetcode.com/problems/reverse-linked-list/' },
  { id: 'lc-merge-two-lists', title: 'Merge Two Sorted Lists', topic: 'Linked List', platform: 'LeetCode', difficulty: 'Easy', url: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
  { id: 'lc-linked-list-cycle', title: 'Linked List Cycle', topic: 'Linked List', platform: 'LeetCode', difficulty: 'Easy', url: 'https://leetcode.com/problems/linked-list-cycle/' },

  // Trees
  { id: 'lc-invert-binary-tree', title: 'Invert Binary Tree', topic: 'Trees', platform: 'LeetCode', difficulty: 'Easy', url: 'https://leetcode.com/problems/invert-binary-tree/' },
  { id: 'lc-max-depth-tree', title: 'Maximum Depth of Binary Tree', topic: 'Trees', platform: 'LeetCode', difficulty: 'Easy', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
  { id: 'lc-level-order', title: 'Binary Tree Level Order Traversal', topic: 'Trees', platform: 'LeetCode', difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },

  // Heaps & Greedy
  { id: 'lc-kth-largest', title: 'Kth Largest Element in an Array', topic: 'Heaps & Greedy', platform: 'LeetCode', difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
  { id: 'lc-jump-game', title: 'Jump Game', topic: 'Heaps & Greedy', platform: 'LeetCode', difficulty: 'Medium', url: 'https://leetcode.com/problems/jump-game/' },

  // Graphs
  { id: 'lc-number-of-islands', title: 'Number of Islands', topic: 'Graphs', platform: 'LeetCode', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-islands/' },
  { id: 'gfg-bfs-graph', title: 'BFS of Graph', topic: 'Graphs', platform: 'GeeksforGeeks', difficulty: 'Easy', url: 'https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1' },

  // Dynamic Programming
  { id: 'lc-climbing-stairs', title: 'Climbing Stairs', topic: 'Dynamic Programming', platform: 'LeetCode', difficulty: 'Easy', url: 'https://leetcode.com/problems/climbing-stairs/' },
  { id: 'lc-coin-change', title: 'Coin Change', topic: 'Dynamic Programming', platform: 'LeetCode', difficulty: 'Medium', url: 'https://leetcode.com/problems/coin-change/' }
];