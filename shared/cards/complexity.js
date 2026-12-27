export default [
  {
    id: 'cx-contains-duplicate', difficulty: 'easy', topic: 'Arrays & Hashing',
    title: 'Contains Duplicate', lc: 217, slug: 'contains-duplicate', ask: 'time',
    prompt: 'What is the time complexity?',
    code: `def has_duplicate(nums):
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] == nums[j]:
                return True
    return False`,
    options: ['O(n²)', 'O(n)', 'O(n log n)', 'O(2ⁿ)'],
    why: 'With no duplicates, every pair gets compared: n(n − 1)/2 checks. Starting `j` at `i + 1` halves the work, but a constant factor doesn’t change the class.',
    remember: 'Checking every pair is O(n²), even when you skip the repeats.',
  },
  {
    id: 'cx-two-sum-slice', difficulty: 'easy', topic: 'Arrays & Hashing',
    title: 'Two Sum', lc: 1, slug: 'two-sum', ask: 'time',
    prompt: 'Only one loop here. What is the time complexity?',
    code: `def two_sum(nums, target):
    for i, n in enumerate(nums):
        rest = nums[i + 1:]
        if target - n in rest:
            j = rest.index(target - n)
            return [i, i + 1 + j]`,
    options: ['O(n²)', 'O(n)', 'O(n log n)', 'O(1)'],
    why: 'The slice copies up to n items and `in` on a list scans them one by one. Both hide an O(n) loop inside the loop you can see.',
    remember: '`in` is O(n) on a list and O(1) on average on a set or dict.',
  },
  {
    id: 'cx-valid-anagram', difficulty: 'easy', topic: 'Arrays & Hashing',
    title: 'Valid Anagram', lc: 242, slug: 'valid-anagram', ask: 'time',
    prompt: 'Both strings have length n. What is the time complexity?',
    code: `def is_anagram(s, t):
    return sorted(s) == sorted(t)`,
    options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
    why: 'Sorting dominates at O(n log n); the comparison afterwards is only O(n). Counting letters instead would bring the whole thing down to O(n).',
    remember: 'If you sort, you pay at least O(n log n).',
  },
  {
    id: 'cx-binary-search', difficulty: 'easy', topic: 'Binary Search',
    title: 'Binary Search', lc: 704, slug: 'binary-search', ask: 'time',
    prompt: 'What is the time complexity?',
    code: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(1)'],
    why: 'Each pass throws away half of what is left. You can halve n only about log₂ n times before nothing remains.',
    remember: 'Halving the search space each step means O(log n).',
  },
  {
    id: 'cx-climbing-stairs', difficulty: 'easy', topic: 'Dynamic Programming',
    title: 'Climbing Stairs', lc: 70, slug: 'climbing-stairs', ask: 'time',
    prompt: 'What is the tightest of these bounds on the running time?',
    code: `def climb(n):
    if n <= 2:
        return n
    return climb(n - 1) + climb(n - 2)`,
    options: ['O(2ⁿ)', 'O(n)', 'O(n²)', 'O(n!)'],
    why: 'Each call makes two more, and the tree is up to n levels deep. The exact growth is about 1.6ⁿ, which O(2ⁿ) bounds. Caching results leaves only n distinct calls, so it drops to O(n).',
    remember: 'Branches to the power of depth. Memoize when branches repeat.',
  },
  {
    id: 'cx-max-depth-space', difficulty: 'easy', topic: 'Trees',
    title: 'Maximum Depth of Binary Tree', lc: 104, slug: 'maximum-depth-of-binary-tree', ask: 'space',
    prompt: 'What is the space complexity? The tree has n nodes and height h.',
    code: `def max_depth(root):
    if not root:
        return 0
    left = max_depth(root.left)
    right = max_depth(root.right)
    return 1 + max(left, right)`,
    options: ['O(h)', 'O(1)', 'O(n²)', 'O(2ʰ)'],
    why: 'The call stack holds one frame per level on the current path. That is O(log n) for a balanced tree and O(n) for one that is a straight line.',
    remember: 'Recursion costs space: count the deepest call stack.',
  },
  {
    id: 'cx-3sum', difficulty: 'medium', topic: 'Two Pointers',
    title: '3Sum', lc: 15, slug: '3sum', ask: 'time',
    prompt: 'What is the time complexity?',
    code: `def three_sum(nums):
    nums.sort()
    out = set()
    for i in range(len(nums)):
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s < 0:
                l += 1
            elif s > 0:
                r -= 1
            else:
                out.add((nums[i], nums[l], nums[r]))
                l += 1
    return out`,
    options: ['O(n²)', 'O(n³)', 'O(n log n)', 'O(n² log n)'],
    why: 'For each `i`, the two pointers move toward each other and take O(n) steps in total. That is n passes of O(n). The O(n log n) sort is smaller, so it drops out.',
    remember: 'Fixing one value and running two pointers on the rest is O(n²).',
  },
  {
    id: 'cx-group-anagrams', difficulty: 'medium', topic: 'Arrays & Hashing',
    title: 'Group Anagrams', lc: 49, slug: 'group-anagrams', ask: 'time',
    prompt: 'There are n words, each up to k letters. What is the time complexity?',
    code: `def group(words):
    groups = defaultdict(list)
    for w in words:
        key = "".join(sorted(w))
        groups[key].append(w)
    return list(groups.values())`,
    options: ['O(n · k log k)', 'O(n log n)', 'O(n · k)', 'O(n² · k)'],
    why: 'Sorting one word costs O(k log k), and it happens once per word. The words themselves are never sorted against each other, so there is no log n.',
    remember: 'Name every input size. Here there are two: n words and k letters.',
  },
  {
    id: 'cx-longest-substring', difficulty: 'medium', topic: 'Sliding Window',
    title: 'Longest Substring Without Repeating Characters', lc: 3,
    slug: 'longest-substring-without-repeating-characters', ask: 'time',
    prompt: 'A loop inside a loop. What is the time complexity?',
    code: `def longest(s):
    window = set()
    left = best = 0
    for right, ch in enumerate(s):
        while ch in window:
            window.remove(s[left])
            left += 1
        window.add(ch)
        best = max(best, right - left + 1)
    return best`,
    options: ['O(n)', 'O(n²)', 'O(n log n)', 'O(2ⁿ)'],
    why: '`left` only ever moves forward, so across the whole run the inner loop executes at most n times. Each character enters the window once and leaves at most once.',
    remember: 'Count total pointer moves, not nested loops.',
  },
  {
    id: 'cx-kth-largest', difficulty: 'medium', topic: 'Heap',
    title: 'Kth Largest Element in an Array', lc: 215, slug: 'kth-largest-element-in-an-array', ask: 'time',
    prompt: 'What is the time complexity?',
    code: `def kth_largest(nums, k):
    heap = []
    for n in nums:
        heappush(heap, n)
        if len(heap) > k:
            heappop(heap)
    return heap[0]`,
    options: ['O(n log k)', 'O(n log n)', 'O(n · k)', 'O(k log n)'],
    why: 'The heap never holds more than k + 1 items, so each push or pop costs O(log k). That happens n times.',
    remember: 'A heap operation costs the log of the heap’s size, not the input’s.',
  },
  {
    id: 'cx-subsets', difficulty: 'medium', topic: 'Backtracking',
    title: 'Subsets', lc: 78, slug: 'subsets', ask: 'time',
    prompt: 'What is the time complexity?',
    code: `def subsets(nums):
    out, path = [], []
    def dfs(i):
        if i == len(nums):
            out.append(path[:])
            return
        path.append(nums[i])
        dfs(i + 1)
        path.pop()
        dfs(i + 1)
    dfs(0)
    return out`,
    options: ['O(n · 2ⁿ)', 'O(n²)', 'O(n!)', 'O(n · log n)'],
    why: 'Every number is either in or out, which gives 2ⁿ subsets. Copying each one with `path[:]` costs up to n more.',
    remember: 'Take-or-skip choices give 2ⁿ. Then add the cost of copying.',
  },
  {
    id: 'cx-num-islands', difficulty: 'medium', topic: 'Graphs',
    title: 'Number of Islands', lc: 200, slug: 'number-of-islands', ask: 'time',
    prompt: 'The grid is m by n. What is the time complexity?',
    code: `def num_islands(grid):
    m, n = len(grid), len(grid[0])
    def sink(r, c):
        if not (0 <= r < m and 0 <= c < n):
            return
        if grid[r][c] != "1":
            return
        grid[r][c] = "0"
        sink(r + 1, c)
        sink(r - 1, c)
        sink(r, c + 1)
        sink(r, c - 1)
    count = 0
    for r in range(m):
        for c in range(n):
            if grid[r][c] == "1":
                count += 1
                sink(r, c)
    return count`,
    options: ['O(m · n)', 'O((m · n)²)', 'O(4^(m · n))', 'O(m + n)'],
    why: 'Each land cell is turned to `"0"` the first time it is reached, so it is expanded only once, with four constant-time neighbor checks.',
    remember: 'Graph search with a visited mark is O(nodes + edges).',
  },
  {
    id: 'cx-coin-change', difficulty: 'medium', topic: 'Dynamic Programming',
    title: 'Coin Change', lc: 322, slug: 'coin-change', ask: 'time',
    prompt: 'There are c coins and the target amount is a. What is the time complexity?',
    code: `def coin_change(coins, amount):
    dp = [0] + [inf] * amount
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a:
                dp[a] = min(dp[a], dp[a - coin] + 1)
    return dp[amount] if dp[amount] < inf else -1`,
    options: ['O(a · c)', 'O(a + c)', 'O(cᵃ)', 'O(a log c)'],
    why: 'There is one state for each amount up to a, and each state tries every coin once with constant work.',
    remember: 'DP time is the number of states times the work per state.',
  },
  {
    id: 'cx-koko', difficulty: 'medium', topic: 'Binary Search',
    title: 'Koko Eating Bananas', lc: 875, slug: 'koko-eating-bananas', ask: 'time',
    prompt: 'There are n piles and the largest holds m bananas. What is the time complexity?',
    code: `def min_speed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        hours = sum(ceil(p / mid) for p in piles)
        if hours <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    options: ['O(n log m)', 'O(n log n)', 'O(n · m)', 'O(log(n · m))'],
    why: 'The binary search runs over speeds from 1 to m, so it takes log m rounds. Each round adds up the hours across all n piles.',
    remember: 'Binary search on the answer: log(range) times the cost of one check.',
  },
  {
    id: 'cx-merge-k-lists', difficulty: 'hard', topic: 'Heap',
    title: 'Merge k Sorted Lists', lc: 23, slug: 'merge-k-sorted-lists', ask: 'time',
    prompt: 'There are k non-empty lists with N items in total. What is the time complexity?',
    code: `def merge(lists):
    heap = [(l[0], i, 0)
            for i, l in enumerate(lists)]
    heapify(heap)
    out = []
    while heap:
        val, i, j = heappop(heap)
        out.append(val)
        if j + 1 < len(lists[i]):
            nxt = lists[i][j + 1]
            heappush(heap, (nxt, i, j + 1))
    return out`,
    options: ['O(N log k)', 'O(N log N)', 'O(N · k)', 'O(k log N)'],
    why: 'The heap holds at most one item from each list, so its size stays at k or less. Every one of the N items is pushed once and popped once at O(log k).',
    remember: 'Merging k sorted things with a heap is O(N log k).',
  },
  {
    id: 'cx-n-queens', difficulty: 'hard', topic: 'Backtracking',
    title: 'N-Queens II', lc: 52, slug: 'n-queens-ii', ask: 'time',
    prompt: 'Which bound best describes the search?',
    code: `def total_queens(n):
    cols, d1, d2 = set(), set(), set()
    def place(r):
        if r == n:
            return 1
        found = 0
        for c in range(n):
            if (c in cols or r - c in d1
                    or r + c in d2):
                continue
            cols.add(c); d1.add(r - c); d2.add(r + c)
            found += place(r + 1)
            cols.remove(c)
            d1.remove(r - c)
            d2.remove(r + c)
        return found
    return place(0)`,
    options: ['O(n!)', 'O(2ⁿ)', 'O(n³)', 'O(n²)'],
    why: 'The first row has n choices, the next at most n − 1 because a column is taken, then n − 2, and so on. Diagonals prune more, but n! is the standard bound.',
    remember: 'One fewer choice at each level means factorial.',
  },
  {
    id: 'cx-trap-space', difficulty: 'hard', topic: 'Two Pointers',
    title: 'Trapping Rain Water', lc: 42, slug: 'trapping-rain-water', ask: 'space',
    prompt: 'What is the extra space complexity?',
    code: `def trap(height):
    l, r = 0, len(height) - 1
    lmax = rmax = total = 0
    while l < r:
        if height[l] < height[r]:
            lmax = max(lmax, height[l])
            total += lmax - height[l]
            l += 1
        else:
            rmax = max(rmax, height[r])
            total += rmax - height[r]
            r -= 1
    return total`,
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
    why: 'It keeps five numbers no matter how long the input is. The prefix and suffix maximum version is also O(n) time but needs two O(n) arrays.',
    remember: 'Two pointers can often replace prefix arrays and save O(n) space.',
  },
  {
    id: 'cx-edit-distance', difficulty: 'hard', topic: 'Dynamic Programming',
    title: 'Edit Distance', lc: 72, slug: 'edit-distance', ask: 'time',
    prompt: 'The words have lengths m and n. What is the time complexity?',
    code: `def edit_distance(a, b):
    @cache
    def go(i, j):
        if i == len(a):
            return len(b) - j
        if j == len(b):
            return len(a) - i
        if a[i] == b[j]:
            return go(i + 1, j + 1)
        return 1 + min(go(i + 1, j),
                       go(i, j + 1),
                       go(i + 1, j + 1))
    return go(0, 0)`,
    options: ['O(m · n)', 'O(3^(m + n))', 'O(m + n)', 'O(m² · n²)'],
    why: 'Without `@cache` this would be exponential. With it, each (i, j) pair is solved once with constant work, and there are about m · n pairs.',
    remember: 'With memoization, count distinct arguments rather than calls.',
  },
  {
    id: 'cx-window-max', difficulty: 'hard', topic: 'Sliding Window',
    title: 'Sliding Window Maximum', lc: 239, slug: 'sliding-window-maximum', ask: 'time',
    prompt: 'The window has size k. What is the time complexity?',
    code: `def max_window(nums, k):
    q, out = deque(), []
    for i, n in enumerate(nums):
        while q and nums[q[-1]] <= n:
            q.pop()
        q.append(i)
        if q[0] <= i - k:
            q.popleft()
        if i >= k - 1:
            out.append(nums[q[0]])
    return out`,
    options: ['O(n)', 'O(n · k)', 'O(n log k)', 'O(k²)'],
    why: 'Each index joins the deque once and leaves at most once, so all the popping adds up to at most n across the whole run.',
    remember: 'Monotonic deque or stack: one push and at most one pop each, so O(n).',
  },
  {
    id: 'cx-missing-number-space', difficulty: 'easy', topic: 'Bit Manipulation',
    title: 'Missing Number', lc: 268, slug: 'missing-number', ask: 'space',
    prompt: 'How much extra space does this use?',
    code: `def missing_number(nums):
    res = len(nums)
    for i, n in enumerate(nums):
        res ^= i ^ n
    return res`,
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
    why: 'There is one running number, however long the list is. `enumerate` hands out pairs one at a time and never builds a list of them.',
    remember: 'A fixed number of variables is O(1) space.',
  },
  {
    id: 'cx-is-subsequence', difficulty: 'easy', topic: 'Two Pointers',
    title: 'Is Subsequence', lc: 392, slug: 'is-subsequence', ask: 'time',
    prompt: 'Here s has length m and t has length n. What is the time complexity?',
    code: `def is_subsequence(s, t):
    i = 0
    for ch in t:
        if i < len(s) and s[i] == ch:
            i += 1
    return i == len(s)`,
    options: ['O(n)', 'O(m · n)', 'O(m log n)', 'O(2ⁿ)'],
    why: 'The loop runs once per letter of `t`, and `i` only ever moves forward. Two inputs don’t mean you multiply: nothing here loops over `s` for each letter of `t`.',
    remember: 'Multiply only when one loop really runs inside the other.',
  },
  {
    id: 'cx-climb-memo-space', difficulty: 'easy', topic: 'Dynamic Programming',
    title: 'Climbing Stairs', lc: 70, slug: 'climbing-stairs', ask: 'space',
    prompt: 'Caching makes this O(n) time. What is the space complexity?',
    code: `@cache
def climb(n):
    if n <= 2:
        return n
    return climb(n - 1) + climb(n - 2)`,
    options: ['O(n)', 'O(1)', 'O(2ⁿ)', 'O(n²)'],
    why: 'The cache keeps one answer per value of n, and the call stack goes about n deep on the way to the base case. Each is O(n). A loop with two variables would need only O(1).',
    remember: 'Memoization buys time with space: one entry per state.',
  },
  {
    id: 'cx-recent-calls', difficulty: 'easy', topic: 'Arrays & Hashing',
    title: 'Number of Recent Calls', lc: 933, slug: 'number-of-recent-calls', ask: 'time',
    prompt: '`times` is a plain list. What is the worst-case total time for n calls to `ping`?',
    code: `class RecentCounter:
    def __init__(self):
        self.times = []

    def ping(self, t):
        self.times.append(t)
        while self.times[0] < t - 3000:
            self.times.pop(0)
        return len(self.times)`,
    options: ['O(n²)', 'O(n)', 'O(n log n)', 'O(1)'],
    why: 'Each item is removed at most once, which sounds like O(n). But `pop(0)` shifts every remaining item left, so one removal can cost O(n). With a `deque`, `popleft` is O(1) and the total is O(n).',
    remember: 'Need a queue? Use `deque`. `list.pop(0)` is O(n).',
  },
  {
    id: 'cx-diameter-naive', difficulty: 'easy', topic: 'Trees',
    title: 'Diameter of Binary Tree', lc: 543, slug: 'diameter-of-binary-tree', ask: 'time',
    prompt: 'What is the worst-case time for a tree with n nodes?',
    code: `def height(node):
    if not node:
        return 0
    return 1 + max(height(node.left),
                   height(node.right))

def diameter(root):
    if not root:
        return 0
    through = height(root.left) + height(root.right)
    return max(through, diameter(root.left),
               diameter(root.right))`,
    options: ['O(n²)', 'O(n)', 'O(log n)', 'O(2ⁿ)'],
    why: 'Every node asks for heights, and each request walks the whole subtree again. In a tree that is a straight line, that adds up to n + (n − 1) + … steps. Returning the height while updating a best value visits each node once, for O(n).',
    remember: 'Recomputing heights at every node is the classic O(n²) tree trap.',
  },
  {
    id: 'cx-sqrt', difficulty: 'easy', topic: 'Binary Search',
    title: 'Sqrt(x)', lc: 69, slug: 'sqrtx', ask: 'time',
    prompt: 'What is the time complexity in terms of x?',
    code: `def my_sqrt(x):
    lo, hi = 0, x
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if mid * mid <= x:
            lo = mid
        else:
            hi = mid - 1
    return lo`,
    options: ['O(log x)', 'O(√x)', 'O(x)', 'O(1)'],
    why: 'The range starts with x candidates and halves on every pass. Trying 1, 2, 3… until the square is too big would be O(√x).',
    remember: 'You can binary search over answers, not just over arrays.',
  },
  {
    id: 'cx-range-sum', difficulty: 'easy', topic: 'Arrays & Hashing',
    title: 'Range Sum Query – Immutable', lc: 303, slug: 'range-sum-query-immutable', ask: 'time',
    prompt: 'You build this once from n numbers, then call `sum_range` q times. What is the total time?',
    code: `class NumArray:
    def __init__(self, nums):
        self.pre = [0]
        for n in nums:
            self.pre.append(self.pre[-1] + n)

    def sum_range(self, l, r):
        return self.pre[r + 1] - self.pre[l]`,
    options: ['O(n + q)', 'O(n · q)', 'O(q log n)', 'O(n²)'],
    why: 'Building the prefix sums takes one pass, O(n). After that every query is a single subtraction, O(1). Adding up the range each time would cost O(n · q).',
    remember: 'Many range sums on a fixed list: prefix sums.',
  },
  {
    id: 'cx-top-k-frequent', difficulty: 'medium', topic: 'Heap',
    title: 'Top K Frequent Elements', lc: 347, slug: 'top-k-frequent-elements', ask: 'time',
    prompt: 'What is the worst-case time for n numbers?',
    code: `def top_k(nums, k):
    heap = []
    for num, count in Counter(nums).items():
        heappush(heap, (count, num))
        if len(heap) > k:
            heappop(heap)
    return [num for _, num in heap]`,
    options: ['O(n log k)', 'O(n log n)', 'O(n · k)', 'O(k log n)'],
    why: 'Counting is O(n). Then up to n distinct values go through a heap that never holds more than k + 1 items, so each push or pop costs O(log k).',
    remember: 'A heap capped at size k costs log k, not log n.',
  },
  {
    id: 'cx-permutations', difficulty: 'medium', topic: 'Backtracking',
    title: 'Permutations', lc: 46, slug: 'permutations', ask: 'time',
    prompt: 'What is the time complexity for n distinct numbers?',
    code: `def permute(nums):
    out = []
    def go(i):
        if i == len(nums):
            out.append(nums[:])
            return
        for j in range(i, len(nums)):
            nums[i], nums[j] = nums[j], nums[i]
            go(i + 1)
            nums[i], nums[j] = nums[j], nums[i]
    go(0)
    return out`,
    options: ['O(n · n!)', 'O(n · 2ⁿ)', 'O(n³)', 'O(nⁿ)'],
    why: 'There are n choices for the first spot, n − 1 for the next, and so on: n! results. Copying each one takes O(n). Taking or skipping each item would give 2ⁿ, but here the order matters.',
    remember: 'Subsets grow as 2ⁿ. Orderings grow as n!.',
  },
  {
    id: 'cx-search-matrix-ii', difficulty: 'medium', topic: 'Two Pointers',
    title: 'Search a 2D Matrix II', lc: 240, slug: 'search-a-2d-matrix-ii', ask: 'time',
    prompt: 'Rows and columns are both sorted. What is the time for an m × n matrix?',
    code: `def search(grid, target):
    r, c = 0, len(grid[0]) - 1
    while r < len(grid) and c >= 0:
        if grid[r][c] == target:
            return True
        if grid[r][c] > target:
            c -= 1
        else:
            r += 1
    return False`,
    options: ['O(m + n)', 'O(m · n)', 'O(log(m · n))', 'O(m log n)'],
    why: 'Every step drops one whole column or one whole row. There are only n columns and m rows to drop, so the walk ends after at most m + n steps.',
    remember: 'Start at the top-right corner: each look rules out a row or a column.',
  },
  {
    id: 'cx-rotate-image-space', difficulty: 'medium', topic: 'Arrays & Hashing',
    title: 'Rotate Image', lc: 48, slug: 'rotate-image', ask: 'space',
    prompt: 'How much extra space does this use for an n × n grid?',
    code: `def rotate(m):
    n = len(m)
    for i in range(n):
        for j in range(i + 1, n):
            m[i][j], m[j][i] = m[j][i], m[i][j]
    for row in m:
        row.reverse()`,
    options: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'],
    why: 'Swaps happen inside the grid, and `row.reverse()` works in place. It still takes O(n²) time, because every cell moves. Writing `row[::-1]` instead would copy a row and use O(n).',
    remember: '`.reverse()` edits in place. `[::-1]` makes a copy.',
  },
  {
    id: 'cx-course-schedule', difficulty: 'medium', topic: 'Graphs',
    title: 'Course Schedule', lc: 207, slug: 'course-schedule', ask: 'time',
    prompt: 'There are V courses and E prerequisite pairs. What is the time complexity?',
    code: `def can_finish(n, pairs):
    graph = defaultdict(list)
    need = [0] * n
    for course, pre in pairs:
        graph[pre].append(course)
        need[course] += 1
    q = deque(i for i in range(n) if need[i] == 0)
    done = 0
    while q:
        done += 1
        for nxt in graph[q.popleft()]:
            need[nxt] -= 1
            if need[nxt] == 0:
                q.append(nxt)
    return done == n`,
    options: ['O(V + E)', 'O(V · E)', 'O(V²)', 'O(E log V)'],
    why: 'Each course enters the queue at most once. The inner loop follows each pair at most once over the whole run, not once per course. So you add the two instead of multiplying.',
    remember: 'BFS or DFS on an adjacency list is O(V + E).',
  },
  {
    id: 'cx-daily-temps', difficulty: 'medium', topic: 'Stack',
    title: 'Daily Temperatures', lc: 739, slug: 'daily-temperatures', ask: 'time',
    prompt: 'There is a while loop inside a for loop. What is the time complexity?',
    code: `def daily(temps):
    out = [0] * len(temps)
    stack = []
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            j = stack.pop()
            out[j] = i - j
        stack.append(i)
    return out`,
    options: ['O(n)', 'O(n²)', 'O(n log n)', 'O(log n)'],
    why: 'Each index is pushed once and popped at most once. The inner loop can run long on one day, but over the whole list it runs at most n times.',
    remember: 'Pushed once, popped once: a monotonic stack is O(n).',
  },
  {
    id: 'cx-lis-dp', difficulty: 'medium', topic: 'Dynamic Programming',
    title: 'Longest Increasing Subsequence', lc: 300, slug: 'longest-increasing-subsequence', ask: 'time',
    prompt: 'What is the time complexity?',
    code: `def length_of_lis(nums):
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`,
    options: ['O(n²)', 'O(n)', 'O(n log n)', 'O(2ⁿ)'],
    why: 'There are n answers to fill in, and each looks back at every earlier one. Swapping that look-back for a binary search over the best tails gives O(n log n).',
    remember: 'DP time = number of states × work per state.',
  },
  {
    id: 'cx-word-break', difficulty: 'medium', topic: 'Dynamic Programming',
    title: 'Word Break', lc: 139, slug: 'word-break', ask: 'time',
    prompt: '`words` is a set and s has length n. What is the worst-case time, counting the slices?',
    code: `def word_break(s, words):
    n = len(s)
    ok = [True] + [False] * n
    for i in range(1, n + 1):
        for j in range(i):
            if ok[j] and s[j:i] in words:
                ok[i] = True
                break
    return ok[n]`,
    options: ['O(n³)', 'O(n²)', 'O(n)', 'O(2ⁿ)'],
    why: 'There are about n²/2 pairs of i and j. For each one, `s[j:i]` copies and hashes up to n letters. The set lookup is O(1) only after that work is done.',
    remember: 'Slicing and hashing a string of length n costs O(n).',
  },
  {
    id: 'cx-lca-bst', difficulty: 'medium', topic: 'Trees',
    title: 'Lowest Common Ancestor of a BST', lc: 235, slug: 'lowest-common-ancestor-of-a-binary-search-tree', ask: 'time',
    prompt: 'The search tree has n nodes and height h. What is the tightest worst-case time?',
    code: `def lca(root, p, q):
    while root:
        if p.val < root.val and q.val < root.val:
            root = root.left
        elif p.val > root.val and q.val > root.val:
            root = root.right
        else:
            return root`,
    options: ['O(h)', 'O(1)', 'O(n log n)', 'O(h²)'],
    why: 'Each step goes down one level and never comes back. That is O(log n) when the tree is balanced, but O(n) when it is a straight line.',
    remember: 'One path down a tree is O(h). Don’t assume h is log n.',
  },
  {
    id: 'cx-unique-paths-space', difficulty: 'medium', topic: 'Dynamic Programming',
    title: 'Unique Paths', lc: 62, slug: 'unique-paths', ask: 'space',
    prompt: 'The grid has m rows and n columns. How much space does this use?',
    code: `def unique_paths(m, n):
    row = [1] * n
    for _ in range(m - 1):
        for c in range(1, n):
            row[c] += row[c - 1]
    return row[-1]`,
    options: ['O(n)', 'O(m · n)', 'O(m + n)', 'O(1)'],
    why: 'Each cell needs only the one above it and the one to its left. Before the update, `row[c]` still holds the value from above, so one row is enough. Time is still O(m · n).',
    remember: 'If a DP row only needs the row before it, keep one row.',
  },
  {
    id: 'cx-pow-two-calls', difficulty: 'medium', topic: 'Binary Search',
    title: 'Pow(x, n)', lc: 50, slug: 'powx-n', ask: 'time',
    prompt: 'n is halved on each call. What is the time complexity?',
    code: `def power(x, n):
    if n == 0:
        return 1
    if n % 2:
        return x * power(x, n - 1)
    return power(x, n // 2) * power(x, n // 2)`,
    options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n²)'],
    why: 'The depth is O(log n), but each halving makes two identical calls, so the calls double as n halves and add up to about n. Saving the half in a variable and squaring it makes it O(log n).',
    remember: 'Halving is only log n if you recurse once.',
  },
  {
    id: 'cx-first-missing-positive', difficulty: 'hard', topic: 'Arrays & Hashing',
    title: 'First Missing Positive', lc: 41, slug: 'first-missing-positive', ask: 'time',
    prompt: 'What is the time complexity?',
    code: `def first_missing(nums):
    n = len(nums)
    for i in range(n):
        while (0 < nums[i] <= n
                and nums[nums[i] - 1] != nums[i]):
            j = nums[i] - 1
            nums[i], nums[j] = nums[j], nums[i]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1`,
    options: ['O(n)', 'O(n²)', 'O(n log n)', 'O(n · max(nums))'],
    why: 'Every swap puts one number in its final slot, and numbers already in place never move again. So there are at most n swaps in total, however they are spread over the outer loop.',
    remember: 'For nested loops, ask how often the inner step can run in total.',
  },
  {
    id: 'cx-longest-path-matrix', difficulty: 'hard', topic: 'Graphs',
    title: 'Longest Increasing Path in a Matrix', lc: 329, slug: 'longest-increasing-path-in-a-matrix', ask: 'time',
    prompt: 'What is the time complexity for an m × n grid?',
    code: `def longest_path(g):
    m, n = len(g), len(g[0])
    @cache
    def go(r, c):
        best = 1
        for x, y in ((r+1, c), (r-1, c),
                     (r, c+1), (r, c-1)):
            if (0 <= x < m and 0 <= y < n
                    and g[x][y] > g[r][c]):
                best = max(best, 1 + go(x, y))
        return best
    return max(go(r, c) for r in range(m)
               for c in range(n))`,
    options: ['O(m · n)', 'O(4^(m · n))', 'O((m · n)²)', 'O(m + n)'],
    why: 'The cache means each cell is worked out once, and it checks only four neighbors. Without the cache, the same paths would be walked again and again and the time would be exponential.',
    remember: 'With memoization, count distinct states, not calls.',
  },
  {
    id: 'cx-median-insort', difficulty: 'hard', topic: 'Heap',
    title: 'Find Median from Data Stream', lc: 295, slug: 'find-median-from-data-stream', ask: 'time',
    prompt: 'What does one call to `add` cost when n numbers are stored?',
    code: `class MedianFinder:
    def __init__(self):
        self.nums = []

    def add(self, num):
        i = bisect_left(self.nums, num)
        self.nums.insert(i, num)

    def median(self):
        n = len(self.nums)
        a = self.nums[(n - 1) // 2]
        return (a + self.nums[n // 2]) / 2`,
    options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'],
    why: 'Finding the position is O(log n), but `insert` has to shift everything after it, which is O(n). Two heaps bring adding down to O(log n) and keep the median at O(1).',
    remember: 'Finding a spot in a sorted list is cheap. Inserting there isn’t.',
  },
  {
    id: 'cx-counting-bits', difficulty: 'easy', topic: 'Bit Manipulation',
    title: 'Counting Bits', lc: 338, slug: 'counting-bits', ask: 'time',
    prompt: 'It counts the 1 bits of every number from 0 to n. What is the time complexity?',
    code: `def count_bits(n):
    bits = [0] * (n + 1)
    for i in range(1, n + 1):
        bits[i] = bits[i >> 1] + (i & 1)
    return bits`,
    options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(n²)'],
    why: '`i >> 1` is i without its last bit, and its count is already in the list. So each number takes O(1). Counting the bits of every number from scratch would be O(n log n).',
    remember: 'Dropping the last bit gives a smaller number you have already solved.',
  },
  {
    id: 'cx-reverse-bits', difficulty: 'easy', topic: 'Bit Manipulation',
    title: 'Reverse Bits', lc: 190, slug: 'reverse-bits', ask: 'time',
    prompt: 'n is a 32-bit number. What is the time complexity?',
    code: `def reverse_bits(n):
    res = 0
    for _ in range(32):
        res = (res << 1) | (n & 1)
        n >>= 1
    return res`,
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
    why: 'The loop always runs 32 times, whatever n is. A fixed amount of work is constant, even when the constant isn’t 1.',
    remember: 'A loop with a fixed count is O(1).',
  },
  {
    id: 'cx-trie-prefix', difficulty: 'medium', topic: 'Tries',
    title: 'Implement Trie (Prefix Tree)', lc: 208, slug: 'implement-trie-prefix-tree', ask: 'time',
    prompt: 'The trie holds n words. What does looking up a prefix of length L cost?',
    code: `def starts_with(root, prefix):
    node = root
    for ch in prefix:
        if ch not in node:
            return False
        node = node[ch]
    return True`,
    options: ['O(L)', 'O(n)', 'O(n · L)', 'O(L log n)'],
    why: 'Each letter is one dict lookup, and the walk never looks at words that start differently. Whether there are ten words or ten million makes no difference.',
    remember: 'A trie lookup depends on the word’s length, not on how many words there are.',
  },
  {
    id: 'cx-merge-intervals', difficulty: 'medium', topic: 'Greedy & Intervals',
    title: 'Merge Intervals', lc: 56, slug: 'merge-intervals', ask: 'time',
    prompt: 'What is the time complexity?',
    code: `def merge(intervals):
    out = []
    for start, end in sorted(intervals):
        if out and start <= out[-1][1]:
            out[-1][1] = max(out[-1][1], end)
        else:
            out.append([start, end])
    return out`,
    options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
    why: 'The loop is a single O(n) pass, but `sorted` runs before it and costs O(n log n). The larger cost wins.',
    remember: 'Most interval problems cost one sort plus one pass.',
  },
  {
    id: 'cx-jump-game-ii', difficulty: 'medium', topic: 'Greedy & Intervals',
    title: 'Jump Game II', lc: 45, slug: 'jump-game-ii', ask: 'time',
    prompt: 'It finds the fewest jumps to the end. What is the time complexity?',
    code: `def jump(nums):
    jumps = end = far = 0
    for i in range(len(nums) - 1):
        far = max(far, i + nums[i])
        if i == end:
            jumps += 1
            end = far
    return jumps`,
    options: ['O(n)', 'O(n²)', 'O(n · max(nums))', 'O(2ⁿ)'],
    why: 'It never tries individual jumps. It only tracks how far the current jump and the next one can reach, so each index is visited once. A DP that tries every jump from every index would be O(n²).',
    remember: 'Reach as far as you can, and count a jump only when you must.',
  },
];
