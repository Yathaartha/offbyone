export default [
  {
    id: 'bl-two-sum', difficulty: 'easy', topic: 'Arrays & Hashing',
    title: 'Two Sum', lc: 1, slug: 'two-sum',
    prompt: 'Return the indices of the two numbers that add up to `target`.',
    code: `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        ____`,
    options: ['seen[n] = i', 'seen[i] = n', 'seen[target - n] = i', 'seen[n] = target'],
    why: 'You look numbers up by value and need their index back, so the value is the key and the index is what you store.',
    remember: 'The dict key is what you search by. The value is what you need back.',
  },
  {
    id: 'bl-valid-parens', difficulty: 'easy', topic: 'Stack',
    title: 'Valid Parentheses', lc: 20, slug: 'valid-parentheses',
    prompt: 'Return whether every bracket is closed in the right order.',
    code: `def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch not in pairs:
            stack.append(ch)
        elif not stack or ____:
            return False
    return not stack`,
    options: ['stack.pop() != pairs[ch]', 'stack[-1] != pairs[ch]', 'stack.pop() == pairs[ch]', 'stack.pop() != ch'],
    why: 'A closing bracket has to match the most recent open one, and that one is now used up. Peeking with `stack[-1]` never removes it, so even `"()"` would end with a full stack.',
    remember: 'Most recent first is a stack. Pop as you match.',
  },
  {
    id: 'bl-binary-search', difficulty: 'easy', topic: 'Binary Search',
    title: 'Binary Search', lc: 704, slug: 'binary-search',
    prompt: 'Find `target` in a sorted list. Note where `hi` starts.',
    code: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while ____:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    options: ['lo <= hi', 'lo < hi', 'lo != hi', 'lo < hi - 1'],
    why: '`hi` is the last valid index, so when `lo == hi` there is still one item left to check. With `lo < hi` you would miss it.',
    remember: 'Inclusive `hi` goes with `<=`. Exclusive `hi` goes with `<`.',
  },
  {
    id: 'bl-reverse-list', difficulty: 'easy', topic: 'Linked List',
    title: 'Reverse Linked List', lc: 206, slug: 'reverse-linked-list',
    prompt: 'Reverse the list in place and return the new head.',
    code: `def reverse_list(head):
    prev = None
    while head:
        nxt = head.next
        ____
        prev = head
        head = nxt
    return prev`,
    options: ['head.next = prev', 'prev.next = head', 'nxt.next = head', 'head = prev'],
    why: 'Save the next node, point the current one backward, then step forward. `nxt` is saved first because this line overwrites the only link to the rest of the list.',
    remember: 'Save next, flip, advance prev, advance head.',
  },
  {
    id: 'bl-invert-tree', difficulty: 'easy', topic: 'Trees',
    title: 'Invert Binary Tree', lc: 226, slug: 'invert-binary-tree',
    prompt: 'Mirror the tree and return its root.',
    code: `def invert(root):
    if not root:
        return None
    root.left, root.right = ____
    return root`,
    options: ['invert(root.right), invert(root.left)', 'invert(root.left), invert(root.right)', 'root.right, root.left', 'root.left, root.right'],
    why: 'Swap the children and invert each one too. Swapping without the recursive calls fixes only the top level.',
    remember: 'Trust the recursion: assume it works on the children, then combine.',
  },
  {
    id: 'bl-buy-sell', difficulty: 'easy', topic: 'Sliding Window',
    title: 'Best Time to Buy and Sell Stock', lc: 121, slug: 'best-time-to-buy-and-sell-stock',
    prompt: 'Buy once, sell later, and return the largest profit.',
    code: `def max_profit(prices):
    low = inf
    best = 0
    for price in prices:
        low = min(low, price)
        best = ____
    return best`,
    options: ['max(best, price - low)', 'max(best, low - price)', 'best + price - low', 'price - low'],
    why: 'If you sold today, the best you could do is today’s price minus the lowest price so far. Keep the largest of those.',
    remember: 'Carry the best earlier value along instead of looking back for it.',
  },
  {
    id: 'bl-longest-consecutive', difficulty: 'medium', topic: 'Arrays & Hashing',
    title: 'Longest Consecutive Sequence', lc: 128, slug: 'longest-consecutive-sequence',
    prompt: 'Find the length of the longest run of consecutive values in O(n).',
    code: `def longest(nums):
    s = set(nums)
    best = 0
    for n in s:
        if ____:
            end = n
            while end + 1 in s:
                end += 1
            best = max(best, end - n + 1)
    return best`,
    options: ['n - 1 not in s', 'n - 1 in s', 'n + 1 not in s', 'n + 1 in s'],
    why: 'Only count upward from the start of a run, meaning a number with nothing just below it. Every number is then walked once, which keeps it O(n).',
    remember: 'Start work only at the beginning of a run to avoid repeating it.',
  },
  {
    id: 'bl-house-robber', difficulty: 'medium', topic: 'Dynamic Programming',
    title: 'House Robber', lc: 198, slug: 'house-robber',
    prompt: 'Take the largest total without taking two neighbors.',
    code: `def rob(nums):
    prev, cur = 0, 0
    for n in nums:
        prev, cur = cur, ____
    return cur`,
    options: ['max(cur, prev + n)', 'max(prev, cur + n)', 'cur + n', 'prev + n'],
    why: 'At each house you either skip it and keep `cur`, or take it and add `n` to the best total from two houses back, which is `prev`.',
    remember: 'Take or skip: max(skip it, take it + best before the conflict).',
  },
  {
    id: 'bl-rotated-search', difficulty: 'medium', topic: 'Binary Search',
    title: 'Search in Rotated Sorted Array', lc: 33, slug: 'search-in-rotated-sorted-array',
    prompt: 'The sorted list was rotated. Find `target` in O(log n).',
    code: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if ____:
                hi = mid - 1
            else:
                lo = mid + 1
        elif nums[mid] < target <= nums[hi]:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    options: ['nums[lo] <= target < nums[mid]', 'target < nums[mid]', 'nums[lo] <= target', 'nums[mid] < target <= nums[hi]'],
    why: 'The left half is sorted here, so you can test whether the target lies inside it, but you need both ends. A small target may be below `nums[mid]` and still sit in the rotated right half.',
    remember: 'One half is always sorted. Check the target against both its ends.',
  },
  {
    id: 'bl-subarray-sum', difficulty: 'medium', topic: 'Arrays & Hashing',
    title: 'Subarray Sum Equals K', lc: 560, slug: 'subarray-sum-equals-k',
    prompt: 'Count the subarrays that add up to `k`. Values may be negative.',
    code: `def subarray_sum(nums, k):
    seen = {0: 1}
    total = count = 0
    for n in nums:
        total += n
        count += ____
        seen[total] = seen.get(total, 0) + 1
    return count`,
    options: ['seen.get(total - k, 0)', 'seen.get(k - total, 0)', 'seen.get(total, 0)', 'seen.get(k, 0)'],
    why: 'A subarray ending here sums to k when an earlier prefix equals `total - k`. Add however many times that prefix has appeared.',
    remember: 'Subarray sum = prefix now − prefix earlier.',
  },
  {
    id: 'bl-validate-bst', difficulty: 'medium', topic: 'Trees',
    title: 'Validate Binary Search Tree', lc: 98, slug: 'validate-binary-search-tree',
    prompt: 'Check that every node respects all of its ancestors.',
    code: `def valid(node, lo=-inf, hi=inf):
    if not node:
        return True
    if not lo < node.val < hi:
        return False
    return (valid(node.left, ____)
        and valid(node.right, node.val, hi))`,
    options: ['lo, node.val', '-inf, node.val', 'node.val, hi', 'lo, hi'],
    why: 'Going left tightens the upper limit to this node’s value but keeps the lower limit from above. Resetting it to `-inf` would forget the ancestors.',
    remember: 'BST checks pass a range down. Comparing with the parent isn’t enough.',
  },
  {
    id: 'bl-course-schedule', difficulty: 'medium', topic: 'Graphs',
    title: 'Course Schedule', lc: 207, slug: 'course-schedule',
    prompt: 'Return whether all `n` courses can be finished. Each pair is (course, prerequisite).',
    code: `def can_finish(n, prereqs):
    graph = defaultdict(list)
    indeg = [0] * n
    for course, pre in prereqs:
        graph[pre].append(course)
        indeg[course] += 1
    queue = [c for c in range(n) if not indeg[c]]
    done = 0
    while queue:
        cur = queue.pop()
        done += 1
        for nxt in graph[cur]:
            indeg[nxt] -= 1
            if ____:
                queue.append(nxt)
    return done == n`,
    options: ['indeg[nxt] == 0', 'indeg[nxt] == 1', 'indeg[cur] == 0', 'nxt not in queue'],
    why: 'A course is ready only when its last prerequisite is done. Courses in a cycle never reach zero, so `done` falls short of `n`.',
    remember: 'Topological sort: release a node when its in-degree hits zero.',
  },
  {
    id: 'bl-combination-sum', difficulty: 'medium', topic: 'Backtracking',
    title: 'Combination Sum', lc: 39, slug: 'combination-sum',
    prompt: 'List the unique combinations that add up to `target`. Numbers can be reused.',
    code: `def combos(nums, target):
    out, path = [], []
    def dfs(start, left):
        if left == 0:
            out.append(path[:])
        if left <= 0:
            return
        for i in range(start, len(nums)):
            path.append(nums[i])
            dfs(____, left - nums[i])
            path.pop()
    dfs(0, target)
    return out`,
    options: ['i', 'i + 1', 'start', '0'],
    why: 'Passing `i` allows the same number again but never an earlier one, so [2, 3] and [3, 2] don’t both appear. `i + 1` would forbid reuse.',
    remember: 'Recurse with `i` to reuse, or with `i + 1` to use each once.',
  },
  {
    id: 'bl-lru-cache', difficulty: 'medium', topic: 'Linked List',
    title: 'LRU Cache', lc: 146, slug: 'lru-cache',
    prompt: 'When the cache is over capacity, drop the least recently used key.',
    code: `class LRUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.data = OrderedDict()

    def get(self, key):
        if key not in self.data:
            return -1
        self.data.move_to_end(key)
        return self.data[key]

    def put(self, key, value):
        self.data[key] = value
        self.data.move_to_end(key)
        if len(self.data) > self.cap:
            ____`,
    options: ['self.data.popitem(last=False)', 'self.data.popitem()', 'self.data.pop(key)', 'self.data.clear()'],
    why: 'Every use moves a key to the end, so the oldest one is at the front. `popitem()` removes from the end by default, which would drop the key you just added.',
    remember: 'LRU = hash map + ordered list. `OrderedDict` is both.',
  },
  {
    id: 'bl-lis', difficulty: 'medium', topic: 'Binary Search',
    title: 'Longest Increasing Subsequence', lc: 300, slug: 'longest-increasing-subsequence',
    prompt: 'Find the length of the longest strictly increasing subsequence in O(n log n).',
    code: `def length_of_lis(nums):
    tails = []
    for n in nums:
        i = ____
        if i == len(tails):
            tails.append(n)
        else:
            tails[i] = n
    return len(tails)`,
    options: ['bisect_left(tails, n)', 'bisect_right(tails, n)', 'len(tails)', 'tails.index(n)'],
    why: '`tails[i]` is the smallest ending of any run of length i + 1. `bisect_left` makes an equal value replace itself; `bisect_right` would add it again and count duplicates as increasing.',
    remember: 'Strictly increasing uses `bisect_left`. Non-decreasing uses `bisect_right`.',
  },
  {
    id: 'bl-min-window', difficulty: 'hard', topic: 'Sliding Window',
    title: 'Minimum Window Substring', lc: 76, slug: 'minimum-window-substring',
    prompt: 'Find the shortest piece of `s` that contains every letter of `t`, counting repeats.',
    code: `def min_window(s, t):
    need = Counter(t)
    missing = len(t)
    left, best = 0, ""
    for right, ch in enumerate(s):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        while missing == 0:
            size = right - left + 1
            if not best or size < len(best):
                best = s[left:right + 1]
            need[s[left]] += 1
            if ____:
                missing += 1
            left += 1
    return best`,
    options: ['need[s[left]] > 0', 'need[s[left]] == 0', 'need[s[left]] >= 0', 's[left] in t'],
    why: 'Spare letters push `need` below zero. Only when giving one back makes it positive are you actually short. `s[left] in t` would stop shrinking even when you hold extras.',
    remember: 'Grow until valid, shrink while valid, record as you shrink.',
  },
  {
    id: 'bl-histogram', difficulty: 'hard', topic: 'Stack',
    title: 'Largest Rectangle in Histogram', lc: 84, slug: 'largest-rectangle-in-histogram',
    prompt: 'Find the area of the largest rectangle that fits under the bars.',
    code: `def largest(heights):
    heights = heights + [0]
    stack, best = [], 0
    for i, h in enumerate(heights):
        while stack and heights[stack[-1]] >= h:
            height = heights[stack.pop()]
            left = stack[-1] if stack else -1
            best = max(best, height * ____)
        stack.append(i)
    return best`,
    options: ['(i - left - 1)', '(i - left)', '(i - left + 1)', 'i'],
    why: 'Bar `i` is the first shorter one on the right and `left` is the first shorter one on the left. The rectangle covers everything strictly between them.',
    remember: 'The count strictly between two indices is right − left − 1.',
  },
  {
    id: 'bl-max-path-sum', difficulty: 'hard', topic: 'Trees',
    title: 'Binary Tree Maximum Path Sum', lc: 124, slug: 'binary-tree-maximum-path-sum',
    prompt: 'Find the largest sum along any path. It doesn’t have to pass through the root.',
    code: `def max_path_sum(root):
    best = -inf
    def gain(node):
        nonlocal best
        if not node:
            return 0
        left = max(gain(node.left), 0)
        right = max(gain(node.right), 0)
        best = max(best, node.val + left + right)
        return ____
    gain(root)
    return best`,
    options: ['node.val + max(left, right)', 'node.val + left + right', 'max(left, right)', 'best'],
    why: 'A path can bend at a node using both sides, which `best` records. But what you hand to the parent must be a single line, so it can use only one side.',
    remember: 'What you record and what you return can be different things.',
  },
  {
    id: 'bl-majority', difficulty: 'easy', topic: 'Arrays & Hashing',
    title: 'Majority Element', lc: 169, slug: 'majority-element',
    prompt: 'One value fills more than half the list. Find it with O(1) space.',
    code: `def majority(nums):
    count = 0
    for n in nums:
        if count == 0:
            cand = n
        count += ____
    return cand`,
    options: ['1 if n == cand else -1', '1 if n == cand else 0', '1 if n != cand else 0', '1'],
    why: 'A matching value votes for the candidate and any other value cancels a vote. If nothing ever cancels, the first candidate can never be replaced.',
    remember: 'Boyer–Moore: same value +1, different value −1.',
  },
  {
    id: 'bl-hamming-weight', difficulty: 'easy', topic: 'Bit Manipulation',
    title: 'Number of 1 Bits', lc: 191, slug: 'number-of-1-bits',
    prompt: 'Count the 1 bits in n, looping once per 1 bit.',
    code: `def hamming_weight(n):
    count = 0
    while n:
        n &= ____
        count += 1
    return count`,
    options: ['n - 1', 'n >> 1', '1', '~n'],
    why: 'Subtracting 1 flips the lowest 1 bit to 0 and every 0 below it to 1. ANDing with the original wipes out exactly that one bit.',
    remember: '`n & (n - 1)` clears the lowest 1 bit.',
  },
  {
    id: 'bl-first-bad-version', difficulty: 'easy', topic: 'Binary Search',
    title: 'First Bad Version', lc: 278, slug: 'first-bad-version',
    prompt: 'Every version after the first bad one is bad too. Find the first bad one.',
    code: `def first_bad(n, is_bad):
    lo, hi = 1, n
    while lo < hi:
        mid = (lo + hi) // 2
        if is_bad(mid):
            hi = ____
        else:
            lo = mid + 1
    return lo`,
    options: ['mid', 'mid - 1', 'mid + 1', 'lo'],
    why: 'If `mid` is bad, it could be the first bad one, so it has to stay in the range. With `mid - 1` you can throw the answer away.',
    remember: 'Never drop `mid` while it could still be the answer.',
  },
  {
    id: 'bl-path-sum', difficulty: 'easy', topic: 'Trees',
    title: 'Path Sum', lc: 112, slug: 'path-sum',
    prompt: 'Is there a path from the root to a leaf that adds up to `target`?',
    code: `def has_path(root, target):
    if not root:
        return False
    if not root.left and not root.right:
        return ____
    rest = target - root.val
    return (has_path(root.left, rest)
        or has_path(root.right, rest))`,
    options: ['root.val == target', 'target == 0', 'root.val == 0', 'True'],
    why: '`target` has had every ancestor subtracted, but not this leaf yet. So the leaf itself must equal what is left.',
    remember: 'Check at the leaf, and know whether its value is counted yet.',
  },
  {
    id: 'bl-middle-node', difficulty: 'easy', topic: 'Linked List',
    title: 'Middle of the Linked List', lc: 876, slug: 'middle-of-the-linked-list',
    prompt: 'Return the middle node. With an even count, return the second of the two.',
    code: `def middle(head):
    slow = fast = head
    while ____:
        slow = slow.next
        fast = fast.next.next
    return slow`,
    options: ['fast and fast.next', 'fast.next and fast.next.next', 'fast.next', 'fast'],
    why: '`fast` can land on the last node or step past it, so check both before jumping two. Also asking for `fast.next.next` stops early and returns the first middle.',
    remember: '`while fast and fast.next` is the standard fast-pointer guard.',
  },
  {
    id: 'bl-merge-sorted-array', difficulty: 'easy', topic: 'Two Pointers',
    title: 'Merge Sorted Array', lc: 88, slug: 'merge-sorted-array',
    prompt: '`a` holds m sorted numbers plus n empty slots. Merge the n numbers of `b` into it.',
    code: `def merge(a, m, b, n):
    i, j, k = m - 1, n - 1, m + n - 1
    while ____:
        if i >= 0 and a[i] > b[j]:
            a[k] = a[i]
            i -= 1
        else:
            a[k] = b[j]
            j -= 1
        k -= 1`,
    options: ['j >= 0', 'i >= 0', 'i >= 0 and j >= 0', 'k > 0'],
    why: 'Once `b` is used up, whatever remains of `a` is already in place. The reverse isn’t true: if `a` runs out first, the rest of `b` still has to be copied.',
    remember: 'Fill from the back, and stop when `b` is empty.',
  },
  {
    id: 'bl-min-stack', difficulty: 'medium', topic: 'Stack',
    title: 'Min Stack', lc: 155, slug: 'min-stack',
    prompt: 'A stack that can also report its smallest value in O(1).',
    code: `class MinStack:
    def __init__(self):
        self.st = []  # (value, min so far)

    def push(self, val):
        low = ____ if self.st else val
        self.st.append((val, low))

    def pop(self):
        self.st.pop()

    def top(self):
        return self.st[-1][0]

    def get_min(self):
        return self.st[-1][1]`,
    options: ['min(val, self.st[-1][1])', 'min(val, self.st[-1][0])', 'self.st[-1][1]', 'val'],
    why: 'The smallest value so far is either the new one or the smallest below it, which sits in slot 1. Slot 0 is only the value below, and that may not be the smallest.',
    remember: 'Store the answer so far next to each item, and pop undoes it for free.',
  },
  {
    id: 'bl-find-min-rotated', difficulty: 'medium', topic: 'Binary Search',
    title: 'Find Minimum in Rotated Sorted Array', lc: 153, slug: 'find-minimum-in-rotated-sorted-array',
    prompt: 'A sorted list of distinct numbers was rotated. Find the smallest.',
    code: `def find_min(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > ____:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]`,
    options: ['nums[hi]', 'nums[lo]', 'nums[0]', 'nums[mid + 1]'],
    why: 'If the middle is bigger than the right end, the drop is somewhere to the right. Comparing with the left end fails when the range isn’t rotated at all, like [1, 2, 3].',
    remember: 'Rotated minimum: compare the middle with the right end.',
  },
  {
    id: 'bl-level-order', difficulty: 'medium', topic: 'Trees',
    title: 'Binary Tree Level Order Traversal', lc: 102, slug: 'binary-tree-level-order-traversal',
    prompt: 'Return the values one level at a time.',
    code: `def level_order(root):
    out = []
    q = deque([root] if root else [])
    while q:
        level = []
        for _ in range(____):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        out.append(level)
    return out`,
    options: ['len(q)', 'len(level)', 'len(out)', '2'],
    why: 'When a level begins, the queue holds exactly that level. `range` reads the length once, so the children added during the loop wait for the next round.',
    remember: 'BFS by level: fix the queue length before you start popping.',
  },
  {
    id: 'bl-kth-smallest-bst', difficulty: 'medium', topic: 'Trees',
    title: 'Kth Smallest Element in a BST', lc: 230, slug: 'kth-smallest-element-in-a-bst',
    prompt: 'Return the kth smallest value in a binary search tree.',
    code: `def kth_smallest(root, k):
    stack = []
    while True:
        while root:
            stack.append(root)
            root = root.left
        root = stack.pop()
        k -= 1
        if k == 0:
            return root.val
        root = ____`,
    options: ['root.right', 'root.left', 'stack[-1]', 'None'],
    why: 'In-order means left, node, right. The left side is finished and the node was just counted, so the right side comes next.',
    remember: 'In-order traversal of a BST visits values in sorted order.',
  },
  {
    id: 'bl-trie', difficulty: 'medium', topic: 'Tries',
    title: 'Implement Trie (Prefix Tree)', lc: 208, slug: 'implement-trie-prefix-tree',
    prompt: 'Store words so you can look up whole words and prefixes.',
    code: `class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word):
        node = self.root
        for ch in word:
            node = ____
        node["end"] = True

    def find(self, text):
        node = self.root
        for ch in text:
            if ch not in node:
                return None
            node = node[ch]
        return node

    def search(self, word):
        return "end" in (self.find(word) or {})

    def starts_with(self, prefix):
        return self.find(prefix) is not None`,
    options: ['node.setdefault(ch, {})', 'node.get(ch, {})', 'node[ch]', '{}'],
    why: '`setdefault` returns the child, first creating it and attaching it if it is missing. `get` hands back a new dict that is never attached, so the word is lost.',
    remember: 'Insert creates missing children. Search never does.',
  },
  {
    id: 'bl-redundant-connection', difficulty: 'medium', topic: 'Graphs',
    title: 'Redundant Connection', lc: 684, slug: 'redundant-connection',
    prompt: 'A tree got one extra edge. Return the edge that closes the loop.',
    code: `def redundant(edges):
    parent = list(range(len(edges) + 1))
    def find(x):
        while parent[x] != x:
            x = parent[x]
        return x
    for a, b in edges:
        if find(a) == find(b):
            return [a, b]
        ____`,
    options: ['parent[find(a)] = find(b)', 'parent[a] = find(b)', 'parent[a] = b', 'parent[b] = a'],
    why: 'Join the two groups at their roots. Setting `parent[a]` directly overwrites the link from `a` to its old group and splits that group apart.',
    remember: 'Union connects roots, never the nodes themselves.',
  },
  {
    id: 'bl-decode-ways', difficulty: 'medium', topic: 'Dynamic Programming',
    title: 'Decode Ways', lc: 91, slug: 'decode-ways',
    prompt: 'A is 1, B is 2, … Z is 26. In how many ways can the digits be decoded?',
    code: `def num_decodings(s):
    a, b = 0, 1
    for i, ch in enumerate(s):
        ways = b if ch != "0" else 0
        if i and ____:
            ways += a
        a, b = b, ways
    return b`,
    options: ['10 <= int(s[i - 1:i + 1]) <= 26', '1 <= int(s[i - 1:i + 1]) <= 26', '10 < int(s[i - 1:i + 1]) <= 26', '10 <= int(s[i - 1:i + 1]) < 26'],
    why: 'A two-digit letter runs from 10 (J) to 26 (Z), both included. Starting at 1 would accept “06”, but a code can’t begin with zero.',
    remember: 'Test the edges: “06”, “10” and “26”.',
  },
  {
    id: 'bl-lcs', difficulty: 'medium', topic: 'Dynamic Programming',
    title: 'Longest Common Subsequence', lc: 1143, slug: 'longest-common-subsequence',
    prompt: 'Find the length of the longest subsequence the two strings share.',
    code: `def lcs(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                best = dp[i - 1][j - 1] + 1
            else:
                best = ____
            dp[i][j] = best
    return dp[m][n]`,
    options: ['max(dp[i - 1][j], dp[i][j - 1])', 'max(dp[i - 1][j], dp[i - 1][j - 1])', 'dp[i - 1][j - 1]', 'dp[i - 1][j]'],
    why: 'When the letters differ, at least one of them isn’t used. Drop the last letter of `a` or of `b`, and keep the better result. Dropping both is never better than dropping one.',
    remember: 'Match: go diagonal. No match: best of up and left.',
  },
  {
    id: 'bl-gas-station', difficulty: 'medium', topic: 'Greedy & Intervals',
    title: 'Gas Station', lc: 134, slug: 'gas-station',
    prompt: 'Find the station from which you can drive the full circle, or -1.',
    code: `def can_complete(gas, cost):
    if sum(gas) < sum(cost):
        return -1
    tank = start = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:
            start = ____
            tank = 0
    return start`,
    options: ['i + 1', 'start + 1', 'i', '0'],
    why: 'If you run dry after station i, no station between `start` and i works either: from `start` you reached each of them with a tank of zero or more. So jump straight past i.',
    remember: 'When a stretch fails, skip all of it, not just its first step.',
  },
  {
    id: 'bl-char-replacement', difficulty: 'medium', topic: 'Sliding Window',
    title: 'Longest Repeating Character Replacement', lc: 424, slug: 'longest-repeating-character-replacement',
    prompt: 'Change up to k letters. How long can a run of one letter get?',
    code: `def longest(s, k):
    count = Counter()
    l = best = 0
    for r, ch in enumerate(s):
        count[ch] += 1
        while ____ > k:
            count[s[l]] -= 1
            l += 1
        best = max(best, r - l + 1)
    return best`,
    options: ['r - l + 1 - max(count.values())', 'r - l - max(count.values())', 'max(count.values())', 'r - l + 1'],
    why: 'Keep the most common letter and change the rest. The number to change is the window size, `r - l + 1`, minus the count of that letter.',
    remember: 'Letters to change = window size − most common count.',
  },
  {
    id: 'bl-generate-parens', difficulty: 'medium', topic: 'Backtracking',
    title: 'Generate Parentheses', lc: 22, slug: 'generate-parentheses',
    prompt: 'List every valid string made of n pairs of brackets.',
    code: `def generate(n):
    out = []
    def go(s, opened, closed):
        if len(s) == 2 * n:
            out.append(s)
            return
        if opened < n:
            go(s + "(", opened + 1, closed)
        if ____:
            go(s + ")", opened, closed + 1)
    go("", 0, 0)
    return out`,
    options: ['closed < opened', 'closed <= opened', 'closed < n', 'opened < closed'],
    why: 'You can only close a bracket that is still open. Checking `closed < n` limits the count but still lets a string begin with “)”.',
    remember: 'Prune early: never build a prefix that can’t become valid.',
  },
  {
    id: 'bl-remove-nth', difficulty: 'medium', topic: 'Linked List',
    title: 'Remove Nth Node From End of List', lc: 19, slug: 'remove-nth-node-from-end-of-list',
    prompt: 'Remove the nth node from the end in one pass.',
    code: `def remove_nth(head, n):
    dummy = ListNode(0, head)
    slow = fast = dummy
    for _ in range(____):
        fast = fast.next
    while fast:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next`,
    options: ['n + 1', 'n', 'n - 1', 'n + 2'],
    why: 'To delete a node you have to stop on the one before it. A gap of n + 1 leaves `slow` there when `fast` runs off the end.',
    remember: 'To delete a node, land on the one before it.',
  },
  {
    id: 'bl-lca', difficulty: 'medium', topic: 'Trees',
    title: 'Lowest Common Ancestor of a Binary Tree', lc: 236, slug: 'lowest-common-ancestor-of-a-binary-tree',
    prompt: 'Find the deepest node that has both p and q below it (or is one of them).',
    code: `def lca(root, p, q):
    if not root or root is p or root is q:
        return root
    left = lca(root.left, p, q)
    right = lca(root.right, p, q)
    if left and right:
        return root
    return ____`,
    options: ['left or right', 'left and right', 'root', 'None'],
    why: 'If only one side found something, pass it up: it is either the answer or one of the two nodes. Returning `root` would claim a find where there was none.',
    remember: 'Found on both sides: this is it. On one side: pass it up.',
  },
  {
    id: 'bl-longest-valid-parens', difficulty: 'hard', topic: 'Stack',
    title: 'Longest Valid Parentheses', lc: 32, slug: 'longest-valid-parentheses',
    prompt: 'Find the length of the longest stretch of well-formed brackets.',
    code: `def longest_valid(s):
    stack, best = [-1], 0
    for i, ch in enumerate(s):
        if ch == "(":
            stack.append(i)
            continue
        stack.pop()
        if not stack:
            ____
        else:
            best = max(best, i - stack[-1])
    return best`,
    options: ['stack.append(i)', 'stack.append(-1)', 'stack.append(i - 1)', 'best = 0'],
    why: 'The bottom of the stack marks the last position that can’t be part of a valid stretch. An unmatched “)” becomes the new marker, and lengths are measured from it.',
    remember: 'Keep the index just before the valid stretch at the bottom of the stack.',
  },
  {
    id: 'bl-median-stream', difficulty: 'hard', topic: 'Heap',
    title: 'Find Median from Data Stream', lc: 295, slug: 'find-median-from-data-stream',
    prompt: '`lo` holds the smaller half as negatives, so it acts as a max-heap.',
    code: `class MedianFinder:
    def __init__(self):
        self.lo, self.hi = [], []

    def add(self, num):
        lo, hi = self.lo, self.hi
        heappush(lo, -num)
        heappush(hi, -heappop(lo))
        if len(hi) > len(lo):
            heappush(lo, ____)

    def median(self):
        if len(self.lo) > len(self.hi):
            return -self.lo[0]
        return (self.hi[0] - self.lo[0]) / 2`,
    options: ['-heappop(hi)', 'heappop(hi)', '-hi[0]', 'hi[0]'],
    why: 'Move the smallest item of the upper half down: pop it so it isn’t in both halves, and flip its sign because `lo` stores negatives.',
    remember: 'Python’s heap is a min-heap. Negate values to get a max-heap.',
  },
  {
    id: 'bl-regex', difficulty: 'hard', topic: 'Dynamic Programming',
    title: 'Regular Expression Matching', lc: 10, slug: 'regular-expression-matching',
    prompt: '`.` matches any letter and `*` means zero or more of the one before it.',
    code: `def is_match(s, p):
    @cache
    def go(i, j):
        if j == len(p):
            return i == len(s)
        hit = i < len(s) and p[j] in (s[i], ".")
        if p[j + 1:j + 2] == "*":
            return go(i, j + 2) or (hit and ____)
        return hit and go(i + 1, j + 1)
    return go(0, 0)`,
    options: ['go(i + 1, j)', 'go(i + 1, j + 2)', 'go(i + 1, j + 1)', 'go(i, j + 1)'],
    why: 'With a star you either skip the pair, `go(i, j + 2)`, or use up one letter and stay on the same pair so it can match again. Moving j forward would allow only one match.',
    remember: 'Star: skip it, or eat one letter and stay.',
  },
  {
    id: 'bl-power-of-two', difficulty: 'easy', topic: 'Bit Manipulation',
    title: 'Power of Two', lc: 231, slug: 'power-of-two',
    prompt: 'Return whether n is a power of two, without a loop.',
    code: `def is_power_of_two(n):
    return n > 0 and ____`,
    options: ['n & (n - 1) == 0', 'n & (n + 1) == 0', 'n & 1 == 0', 'n ^ (n - 1) == 0'],
    why: 'A power of two has exactly one 1 bit. Clearing the lowest 1 bit with `n & (n - 1)` then leaves nothing. `n & 1 == 0` only says that n is even.',
    remember: 'Powers of two have a single 1 bit.',
  },
  {
    id: 'bl-single-number-ii', difficulty: 'medium', topic: 'Bit Manipulation',
    title: 'Single Number II', lc: 137, slug: 'single-number-ii',
    prompt: 'Every number appears three times except one. Find it with O(1) space.',
    code: `def single_number(nums):
    res = 0
    for bit in range(32):
        ones = sum((n >> bit) & 1 for n in nums)
        if ____:
            res |= 1 << bit
    return res if res < 2**31 else res - 2**32`,
    options: ['ones % 3', 'ones % 2', 'ones == 3', 'ones > 3'],
    why: 'The tripled numbers add 0 or 3 to each bit’s count. Whatever is left after dividing by 3 comes from the single number. The last line turns the 32-bit result back into a negative number when needed.',
    remember: 'Count each bit on its own, modulo the number of repeats.',
  },
  {
    id: 'bl-replace-words', difficulty: 'medium', topic: 'Tries',
    title: 'Replace Words', lc: 648, slug: 'replace-words',
    prompt: 'Replace each word with the shortest root it starts with.',
    code: `def replace_words(roots, sentence):
    trie = {}
    for root in roots:
        node = trie
        for ch in root:
            node = node.setdefault(ch, {})
        node["end"] = root
    def shorten(word):
        node = trie
        for ch in word:
            if ____:
                break
            node = node[ch]
        return node.get("end", word)
    return " ".join(map(shorten, sentence.split()))`,
    options: ['ch not in node or "end" in node', 'ch not in node', '"end" in node', 'ch in node'],
    why: 'Stop for either of two reasons: the trie has no such letter, or a root has just been completed. Without the second check you walk on and return a longer root.',
    remember: 'Walking down a trie meets shorter words first.',
  },
  {
    id: 'bl-word-dictionary', difficulty: 'medium', topic: 'Tries',
    title: 'Design Add and Search Words', lc: 211, slug: 'design-add-and-search-words-data-structure',
    prompt: 'In a search, “.” matches any single letter.',
    code: `class WordDictionary:
    def __init__(self):
        self.root = {}

    def add(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["end"] = {}

    def search(self, word):
        def go(node, i):
            if i == len(word):
                return "end" in node
            if word[i] == ".":
                return any(go(kid, i + 1)
                           for kid in ____)
            kid = node.get(word[i])
            return kid is not None and go(kid, i + 1)
        return go(self.root, 0)`,
    options: ['node.values()', 'node.keys()', 'node', 'self.root.values()'],
    why: 'A dot could be any letter, so try every child of the current node. The children are the dict’s values. Its keys are only the letters.',
    remember: 'A wildcard in a trie means branching into every child.',
  },
  {
    id: 'bl-assign-cookies', difficulty: 'easy', topic: 'Greedy & Intervals',
    title: 'Assign Cookies', lc: 455, slug: 'assign-cookies',
    prompt: 'Each child needs a cookie at least as big as their greed. How many children can be happy?',
    code: `def content_children(greed, cookies):
    greed.sort()
    i = 0
    for size in sorted(cookies):
        if i < len(greed) and ____:
            i += 1
    return i`,
    options: ['size >= greed[i]', 'size > greed[i]', 'size <= greed[i]', 'size == greed[i]'],
    why: 'Give each cookie to the least greedy child still waiting, if it is big enough. If it isn’t, it is too small for everyone else too, so move on to a bigger one.',
    remember: 'Greedy matching: sort both sides and serve the easiest first.',
  },
  {
    id: 'bl-insert-interval', difficulty: 'medium', topic: 'Greedy & Intervals',
    title: 'Insert Interval', lc: 57, slug: 'insert-interval',
    prompt: 'Add an interval to a sorted list and merge what overlaps. Touching ends count as overlap.',
    code: `def insert(ranges, new):
    out, i, n = [], 0, len(ranges)
    while i < n and ranges[i][1] < new[0]:
        out.append(ranges[i])
        i += 1
    while i < n and ____:
        new = [min(new[0], ranges[i][0]),
               max(new[1], ranges[i][1])]
        i += 1
    return out + [new] + ranges[i:]`,
    options: ['ranges[i][0] <= new[1]', 'ranges[i][0] < new[1]', 'ranges[i][1] <= new[1]', 'ranges[i][0] <= new[0]'],
    why: 'The first loop has skipped everything that ends before the new interval starts. After that, a range overlaps as long as it starts no later than the new one ends.',
    remember: 'Two ranges overlap when each starts before the other ends.',
  },
  {
    id: 'bl-non-overlapping', difficulty: 'medium', topic: 'Greedy & Intervals',
    title: 'Non-overlapping Intervals', lc: 435, slug: 'non-overlapping-intervals',
    prompt: 'Remove as few intervals as possible so that none overlap.',
    code: `def erase_overlap(intervals):
    removed, last = 0, -inf
    intervals.sort(key=lambda x: ____)
    for start, end in intervals:
        if start >= last:
            last = end
        else:
            removed += 1
    return removed`,
    options: ['x[1]', 'x[0]', 'x[1] - x[0]', '-x[1]'],
    why: 'Keeping the interval that ends first leaves the most room for the rest. Sorting by start can keep one that starts early and blocks everything after it. A short interval can still overlap two others.',
    remember: 'To fit in the most intervals, sort by end.',
  },
];
