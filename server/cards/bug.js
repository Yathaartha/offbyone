export default [
  {
    id: 'bg-binary-search', difficulty: 'easy', topic: 'Binary Search',
    title: 'Binary Search', lc: 704, slug: 'binary-search',
    prompt: 'This sometimes never finishes. Tap the line to fix.',
    code: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid
        else:
            hi = mid - 1
    return -1`,
    bugLine: 8, fix: '            lo = mid + 1',
    why: 'When `lo` and `hi` are next to each other, `mid` equals `lo`, so `lo = mid` changes nothing and the loop spins forever. `mid` was already checked, so step past it.',
    remember: 'Every pass must shrink the range. Test with two items.',
  },
  {
    id: 'bg-merge-lists', difficulty: 'easy', topic: 'Linked List',
    title: 'Merge Two Sorted Lists', lc: 21, slug: 'merge-two-sorted-lists',
    prompt: 'The merged list starts with an extra node. Tap the line to fix.',
    code: `def merge(a, b):
    dummy = tail = ListNode()
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy`,
    bugLine: 10, fix: '    return dummy.next',
    why: 'The dummy node is only a handle that saves you from treating the first node as a special case. The real list begins right after it.',
    remember: 'Dummy head in, `dummy.next` out.',
  },
  {
    id: 'bg-symmetric-tree', difficulty: 'easy', topic: 'Trees',
    title: 'Symmetric Tree', lc: 101, slug: 'symmetric-tree',
    prompt: 'It should check that the tree mirrors itself. Tap the line to fix.',
    code: `def is_symmetric(root):
    def mirror(a, b):
        if not a or not b:
            return a is b
        return (a.val == b.val
            and mirror(a.left, b.left)
            and mirror(a.right, b.left))
    return mirror(root.left, root.right)`,
    bugLine: 6, fix: '            and mirror(a.left, b.right)',
    why: 'In a mirror, the outer children face each other and so do the inner ones: left pairs with right. Comparing left with left checks whether the subtrees are the same.',
    remember: 'Mirror: left goes with right. Same tree: left goes with left.',
  },
  {
    id: 'bg-valid-palindrome', difficulty: 'easy', topic: 'Two Pointers',
    title: 'Valid Palindrome', lc: 125, slug: 'valid-palindrome',
    prompt: 'It should ignore case and punctuation, but rejects “Abba”. Tap the line to fix.',
    code: `def is_palindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        if not s[l].isalnum():
            l += 1
        elif not s[r].isalnum():
            r -= 1
        elif s[l] != s[r]:
            return False
        else:
            l, r = l + 1, r - 1
    return True`,
    bugLine: 8, fix: '        elif s[l].lower() != s[r].lower():',
    why: '`"A"` and `"a"` are different characters, so compare them in the same case. The punctuation handling above is already right.',
    remember: 'Reread the statement for case, spaces and punctuation.',
  },
  {
    id: 'bg-max-subarray', difficulty: 'medium', topic: 'Dynamic Programming',
    title: 'Maximum Subarray', lc: 53, slug: 'maximum-subarray',
    prompt: 'It gives the wrong answer for [-3, -1, -2]. Tap the line to fix.',
    code: `def max_subarray(nums):
    best = 0
    cur = 0
    for n in nums:
        cur = max(n, cur + n)
        best = max(best, cur)
    return best`,
    bugLine: 2, fix: '    best = nums[0]',
    why: 'The subarray can’t be empty, so the answer here is −1. Starting `best` at 0 means no negative sum can ever beat it.',
    remember: 'Start a running max from a real value or −infinity, not 0.',
  },
  {
    id: 'bg-subsets', difficulty: 'medium', topic: 'Backtracking',
    title: 'Subsets', lc: 78, slug: 'subsets',
    prompt: 'Every subset in the result comes out empty. Tap the line to fix.',
    code: `def subsets(nums):
    out, path = [], []
    def dfs(i):
        if i == len(nums):
            out.append(path)
            return
        path.append(nums[i])
        dfs(i + 1)
        path.pop()
        dfs(i + 1)
    dfs(0)
    return out`,
    bugLine: 5, fix: '            out.append(path[:])',
    why: 'Without a copy, `out` holds the same list many times. By the end, backtracking has popped everything from it, so every entry shows the same empty list.',
    remember: 'Backtracking: append a copy of the path.',
  },
  {
    id: 'bg-num-islands', difficulty: 'medium', topic: 'Graphs',
    title: 'Number of Islands', lc: 200, slug: 'number-of-islands',
    prompt: 'Islands on opposite edges get counted as one. Tap the line to fix.',
    code: `def num_islands(grid):
    m, n = len(grid), len(grid[0])
    def sink(r, c):
        if r >= m or c >= n:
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
    bugLine: 4, fix: '        if not (0 <= r < m and 0 <= c < n):',
    why: 'In Python, `grid[-1]` is the last row, not an error. So walking off the top quietly comes back at the bottom and joins separate islands.',
    remember: 'Check both ends of a grid. Python’s negative indexes wrap around.',
  },
  {
    id: 'bg-longest-substring', difficulty: 'medium', topic: 'Sliding Window',
    title: 'Longest Substring Without Repeating Characters', lc: 3,
    slug: 'longest-substring-without-repeating-characters',
    prompt: 'It returns 3 for “abba” instead of 2. Tap the line to fix.',
    code: `def longest(s):
    last = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best`,
    bugLine: 6, fix: '            left = max(left, last[ch] + 1)',
    why: 'At the final "a", its last position is index 0, which is already outside the window. Jumping there drags `left` backward and lets the repeated "b" back in.',
    remember: 'A window’s left edge never moves backward.',
  },
  {
    id: 'bg-coin-change', difficulty: 'medium', topic: 'Dynamic Programming',
    title: 'Coin Change', lc: 322, slug: 'coin-change',
    prompt: 'It should return the fewest coins, but always returns 0. Tap the line to fix.',
    code: `def coin_change(coins, amount):
    dp = [0] * (amount + 1)
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] < inf else -1`,
    bugLine: 2, fix: '    dp = [0] + [inf] * amount',
    why: 'Starting at 0 claims that every amount needs zero coins, and `min` can’t improve on that. Only amount 0 costs nothing; the rest are unreachable until proven otherwise.',
    remember: 'For a minimum, start at infinity. Only the base case is 0.',
  },
  {
    id: 'bg-eval-rpn', difficulty: 'medium', topic: 'Stack',
    title: 'Evaluate Reverse Polish Notation', lc: 150, slug: 'evaluate-reverse-polish-notation',
    prompt: 'Adding works, but 7 − 2 comes out as −5. Tap the line to fix.',
    code: `def eval_rpn(tokens):
    ops = {
        "+": lambda a, b: a + b,
        "-": lambda a, b: a - b,
        "*": lambda a, b: a * b,
        "/": lambda a, b: int(a / b),
    }
    stack = []
    for t in tokens:
        if t in ops:
            a, b = stack.pop(), stack.pop()
            stack.append(ops[t](a, b))
        else:
            stack.append(int(t))
    return stack[0]`,
    bugLine: 11, fix: '            b, a = stack.pop(), stack.pop()',
    why: 'The top of the stack is the second operand, because it was pushed last. Order doesn’t matter for + and ×, which is why the bug hides until you subtract or divide.',
    remember: 'A stack hands values back in reverse: right operand first.',
  },
  {
    id: 'bg-merge-intervals', difficulty: 'medium', topic: 'Greedy & Intervals',
    title: 'Merge Intervals', lc: 56, slug: 'merge-intervals',
    prompt: 'It gives [1, 4] for [[1, 10], [2, 4]]. Tap the line to fix.',
    code: `def merge(intervals):
    intervals.sort()
    out = [intervals[0]]
    for start, end in intervals[1:]:
        if start <= out[-1][1]:
            out[-1][1] = end
        else:
            out.append([start, end])
    return out`,
    bugLine: 6, fix: '            out[-1][1] = max(out[-1][1], end)',
    why: 'Sorting by start says nothing about the ends. An interval can sit completely inside the previous one, so keep whichever end is later.',
    remember: 'Always test the case where one interval contains another.',
  },
  {
    id: 'bg-trap', difficulty: 'hard', topic: 'Two Pointers',
    title: 'Trapping Rain Water', lc: 42, slug: 'trapping-rain-water',
    prompt: 'The total is wrong for some inputs. Tap the line to fix.',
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
            total += lmax - height[r]
            r -= 1
    return total`,
    bugLine: 11, fix: '            total += rmax - height[r]',
    why: 'On the right side, the wall that limits the water is the tallest one seen from the right, which is `rmax`. It was updated a line earlier and then never used.',
    remember: 'In mirrored branches, check that every name got mirrored.',
  },
  {
    id: 'bg-window-max', difficulty: 'hard', topic: 'Sliding Window',
    title: 'Sliding Window Maximum', lc: 239, slug: 'sliding-window-maximum',
    prompt: 'Now and then it reports a value that has already left the window of size `k`. Tap the line to fix.',
    code: `def max_window(nums, k):
    q, out = deque(), []
    for i, n in enumerate(nums):
        while q and nums[q[-1]] <= n:
            q.pop()
        q.append(i)
        if q[0] < i - k:
            q.popleft()
        if i >= k - 1:
            out.append(nums[q[0]])
    return out`,
    bugLine: 7, fix: '        if q[0] <= i - k:',
    why: 'The window ending at `i` covers `i - k + 1` through `i`. So index `i - k` is already out, and `<` lets it stay one step too long.',
    remember: 'A window of size k ending at i starts at i − k + 1.',
  },
  {
    id: 'bg-edit-distance', difficulty: 'hard', topic: 'Dynamic Programming',
    title: 'Edit Distance', lc: 72, slug: 'edit-distance',
    prompt: 'The recurrence is right, but the answers are wrong. Tap the line to fix.',
    code: `def edit_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1)] * (m + 1)
    for i in range(m + 1):
        for j in range(n + 1):
            if i == 0 or j == 0:
                dp[i][j] = i + j
            elif a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(
                    dp[i - 1][j],
                    dp[i][j - 1],
                    dp[i - 1][j - 1])
    return dp[m][n]`,
    bugLine: 3, fix: '    dp = [[0] * (n + 1) for _ in range(m + 1)]',
    why: 'Multiplying a list of lists repeats the same inner list, so all rows are one row and each write changes every row. A comprehension builds a new row each time.',
    remember: '`[[0] * n] * m` is one row shown m times.',
  },
  {
    id: 'bg-climb-stairs', difficulty: 'easy', topic: 'Dynamic Programming',
    title: 'Climbing Stairs', lc: 70, slug: 'climbing-stairs',
    prompt: 'It says there are 3 ways to climb 2 stairs, but there are 2. Tap the line to fix.',
    code: `def climb(n):
    one_back, now = 1, 1
    for _ in range(n):
        one_back, now = now, one_back + now
    return now`,
    bugLine: 3, fix: '    for _ in range(n - 1):',
    why: '`now` starts as the answer for 1 stair, so only n − 1 steps are left. Looping n times returns the answer for one stair too many.',
    remember: 'Say what your variables hold before the loop, then count the steps.',
  },
  {
    id: 'bg-remove-duplicates', difficulty: 'easy', topic: 'Two Pointers',
    title: 'Remove Duplicates from Sorted Array', lc: 26, slug: 'remove-duplicates-from-sorted-array',
    prompt: 'It returns 1 for [1, 2, 3] instead of 3. Tap the line to fix.',
    code: `def remove_duplicates(nums):
    write = 1
    for read in range(1, len(nums)):
        if nums[read] != nums[write]:
            nums[write] = nums[read]
            write += 1
    return write`,
    bugLine: 4, fix: '        if nums[read] != nums[write - 1]:',
    why: '`write` is the next free slot, so the last number you kept is at `write - 1`. At the start both pointers are on the same item, which always equals itself.',
    remember: '`write` is the next empty slot. The last kept item is one before it.',
  },
  {
    id: 'bg-min-depth', difficulty: 'easy', topic: 'Trees',
    title: 'Minimum Depth of Binary Tree', lc: 111, slug: 'minimum-depth-of-binary-tree',
    prompt: 'It returns 1 for a root with a single child. Tap the line to fix.',
    code: `def min_depth(root):
    if not root:
        return 0
    left = min_depth(root.left)
    right = min_depth(root.right)
    if not left or not right:
        return 1 + min(left, right)
    return 1 + min(left, right)`,
    bugLine: 7, fix: '        return 1 + max(left, right)',
    why: 'A missing child isn’t a leaf, so its depth of 0 must not win. When one side is empty, the path has to go down the other, and `max` picks that one.',
    remember: 'A leaf has no children at all. One child is not a leaf.',
  },
  {
    id: 'bg-linked-cycle', difficulty: 'easy', topic: 'Linked List',
    title: 'Linked List Cycle', lc: 141, slug: 'linked-list-cycle',
    prompt: 'It finds a cycle in lists that have none. Tap the line to fix.',
    code: `def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next
        if slow is fast:
            return True
    return False`,
    bugLine: 5, fix: '        fast = fast.next.next',
    why: 'Both pointers start together and move at the same speed, so they always match. The fast one has to move two steps, so that meeting again proves there is a loop.',
    remember: 'Slow moves one, fast moves two.',
  },
  {
    id: 'bg-diameter', difficulty: 'easy', topic: 'Trees',
    title: 'Diameter of Binary Tree', lc: 543, slug: 'diameter-of-binary-tree',
    prompt: 'The diameter is counted in edges, but this is always one too high. Tap the line to fix.',
    code: `def diameter(root):
    best = 0
    def depth(node):
        nonlocal best
        if not node:
            return 0
        left = depth(node.left)
        right = depth(node.right)
        best = max(best, left + right + 1)
        return 1 + max(left, right)
    depth(root)
    return best`,
    bugLine: 9, fix: '        best = max(best, left + right)',
    why: '`left` and `right` count the nodes on each side, which equals the edges from this node down each side. Adding 1 counts this node too, giving nodes instead of edges.',
    remember: 'Edges or nodes? A path of k nodes has k − 1 edges.',
  },
  {
    id: 'bg-container', difficulty: 'medium', topic: 'Two Pointers',
    title: 'Container With Most Water', lc: 11, slug: 'container-with-most-water',
    prompt: 'It misses the best pair of walls. Tap the line to fix.',
    code: `def max_area(height):
    l, r = 0, len(height) - 1
    best = 0
    while l < r:
        low = min(height[l], height[r])
        best = max(best, low * (r - l))
        if height[l] > height[r]:
            l += 1
        else:
            r -= 1
    return best`,
    bugLine: 7, fix: '        if height[l] < height[r]:',
    why: 'This moves the taller wall and keeps the shorter one, which is the one limiting the water. The width shrinks and the level can’t rise, so nothing gets better.',
    remember: 'Always give up the shorter wall.',
  },
  {
    id: 'bg-rotate-image', difficulty: 'medium', topic: 'Arrays & Hashing',
    title: 'Rotate Image', lc: 48, slug: 'rotate-image',
    prompt: 'It should rotate the grid by 90°, but only mirrors each row. Tap the line to fix.',
    code: `def rotate(m):
    n = len(m)
    for i in range(n):
        for j in range(n):
            m[i][j], m[j][i] = m[j][i], m[i][j]
    for row in m:
        row.reverse()`,
    bugLine: 4, fix: '        for j in range(i + 1, n):',
    why: 'Going over the whole grid swaps every pair twice, which puts everything back. Swap only the cells above the diagonal.',
    remember: 'Transpose in place: visit each pair once.',
  },
  {
    id: 'bg-product-except-self', difficulty: 'medium', topic: 'Arrays & Hashing',
    title: 'Product of Array Except Self', lc: 238, slug: 'product-of-array-except-self',
    prompt: 'The first number in the result is wrong. Tap the line to fix.',
    code: `def product_except_self(nums):
    n = len(nums)
    out = [1] * n
    for i in range(1, n):
        out[i] = out[i - 1] * nums[i - 1]
    right = 1
    for i in range(n - 1, 0, -1):
        out[i] *= right
        right *= nums[i]
    return out`,
    bugLine: 7, fix: '    for i in range(n - 1, -1, -1):',
    why: '`range` stops before its end value, so this never reaches index 0. To include 0 when counting down, the end has to be -1.',
    remember: 'Counting down to 0 is `range(n - 1, -1, -1)`.',
  },
  {
    id: 'bg-daily-temps', difficulty: 'medium', topic: 'Stack',
    title: 'Daily Temperatures', lc: 739, slug: 'daily-temperatures',
    prompt: 'It should say how many days until it gets warmer. Tap the line to fix.',
    code: `def daily(temps):
    out = [0] * len(temps)
    stack = []
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            j = stack.pop()
            out[j] = i
        stack.append(i)
    return out`,
    bugLine: 7, fix: '            out[j] = i - j',
    why: '`i` is the day it gets warmer, not how long you wait for it. The wait is the distance between the two days, which is why the stack holds indices rather than temperatures.',
    remember: 'Keep indices on the stack so you can measure distance.',
  },
  {
    id: 'bg-search-range', difficulty: 'medium', topic: 'Binary Search',
    title: 'Find First and Last Position in Sorted Array', lc: 34, slug: 'find-first-and-last-position-of-element-in-sorted-array',
    prompt: 'It should return the first and last index of `target`, or [-1, -1]. Tap the line to fix.',
    code: `def search_range(nums, target):
    def first_at_least(x):
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < x:
                lo = mid + 1
            else:
                hi = mid - 1
        return lo
    start = first_at_least(target)
    end = first_at_least(target + 1) - 1
    return [start, end] if start <= end else [-1, -1]`,
    bugLine: 9, fix: '                hi = mid',
    why: '`nums[mid]` is at least x here, so `mid` may be the very index you want. `hi` is exclusive in this version, so `hi = mid - 1` skips a position nobody has checked.',
    remember: 'With an exclusive `hi`, shrink with `hi = mid`.',
  },
  {
    id: 'bg-course-schedule-ii', difficulty: 'medium', topic: 'Graphs',
    title: 'Course Schedule II', lc: 210, slug: 'course-schedule-ii',
    prompt: 'Each pair is (course, prerequisite). It finds no order even when there is one. Tap the line to fix.',
    code: `def find_order(n, pairs):
    graph = defaultdict(list)
    need = [0] * n
    for course, pre in pairs:
        graph[course].append(pre)
        need[course] += 1
    q = deque(i for i in range(n) if need[i] == 0)
    order = []
    while q:
        done = q.popleft()
        order.append(done)
        for nxt in graph[done]:
            need[nxt] -= 1
            if need[nxt] == 0:
                q.append(nxt)
    return order if len(order) == n else []`,
    bugLine: 5, fix: '        graph[pre].append(course)',
    why: 'Finishing a prerequisite unlocks the courses that need it, so the edge must run from `pre` to `course`. Here the edges point backward, and nothing is ever unlocked.',
    remember: 'Say the edge out loud: “finishing A unlocks B” is A → B.',
  },
  {
    id: 'bg-word-search', difficulty: 'medium', topic: 'Backtracking',
    title: 'Word Search', lc: 79, slug: 'word-search',
    prompt: 'It misses words after a failed attempt. Tap the line to fix.',
    code: `def exist(board, word):
    m, n = len(board), len(board[0])
    def go(r, c, i):
        if i == len(word):
            return True
        if not (0 <= r < m and 0 <= c < n):
            return False
        if board[r][c] != word[i]:
            return False
        board[r][c] = "#"
        hit = (go(r+1, c, i+1) or go(r, c+1, i+1)
            or go(r-1, c, i+1) or go(r, c-1, i+1))
        board[r][c] = "#"
        return hit
    return any(go(r, c, 0) for r in range(m)
               for c in range(n))`,
    bugLine: 13, fix: '        board[r][c] = word[i]',
    why: 'The “#” marks a cell as used on the current path only. When the path is done, put the letter back, or later paths will find it missing.',
    remember: 'Backtracking: choose, explore, undo.',
  },
  {
    id: 'bg-max-product', difficulty: 'medium', topic: 'Dynamic Programming',
    title: 'Maximum Product Subarray', lc: 152, slug: 'maximum-product-subarray',
    prompt: 'It returns 3 for [-2, 3, -4] instead of 24. Tap the line to fix.',
    code: `def max_product(nums):
    best = hi = lo = nums[0]
    for n in nums[1:]:
        ends = (n, hi * n)
        hi, lo = max(ends), min(ends)
        best = max(best, hi)
    return best`,
    bugLine: 4, fix: '        ends = (n, hi * n, lo * n)',
    why: 'By the last number, the smallest product so far is -6. Multiplied by -4 it becomes 24, the largest. The code keeps `lo` but never uses it.',
    remember: 'Two negatives make a positive, so carry the minimum too.',
  },
  {
    id: 'bg-top-k-frequent', difficulty: 'medium', topic: 'Heap',
    title: 'Top K Frequent Elements', lc: 347, slug: 'top-k-frequent-elements',
    prompt: 'It returns the least common numbers. Tap the line to fix.',
    code: `def top_k(nums, k):
    heap = []
    for num, count in Counter(nums).items():
        heappush(heap, (-count, num))
        if len(heap) > k:
            heappop(heap)
    return [num for _, num in heap]`,
    bugLine: 4, fix: '        heappush(heap, (count, num))',
    why: '`heappop` removes the smallest entry. With negative counts, that is the most common number, which you want to keep. With plain counts, the rarest one is dropped.',
    remember: 'To keep the k largest, use a min-heap and pop the smallest.',
  },
  {
    id: 'bg-network-delay', difficulty: 'medium', topic: 'Graphs',
    title: 'Network Delay Time', lc: 743, slug: 'network-delay-time',
    prompt: 'It should return when the last node gets the signal, or -1. Tap the line to fix.',
    code: `def delay(times, n, k):
    graph = defaultdict(list)
    for u, v, w in times:
        graph[u].append((v, w))
    dist = {}
    heap = [(0, k)]
    while heap:
        d, node = heappop(heap)
        if node in dist:
            continue
        dist[node] = d
        for nxt, w in graph[node]:
            heappush(heap, (w, nxt))
    if len(dist) < n:
        return -1
    return max(dist.values())`,
    bugLine: 13, fix: '            heappush(heap, (d + w, nxt))',
    why: 'Dijkstra orders nodes by their total distance from the start. Pushing only `w` forgets the road already travelled, which is closer to Prim’s algorithm for a spanning tree.',
    remember: 'Dijkstra pushes `d + w`. Prim pushes `w`.',
  },
  {
    id: 'bg-first-missing', difficulty: 'hard', topic: 'Arrays & Hashing',
    title: 'First Missing Positive', lc: 41, slug: 'first-missing-positive',
    prompt: 'It never finishes for [1, 1]. Tap the line to fix.',
    code: `def first_missing(nums):
    n = len(nums)
    for i in range(n):
        while (0 < nums[i] <= n
                and nums[i] != i + 1):
            j = nums[i] - 1
            nums[i], nums[j] = nums[j], nums[i]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1`,
    bugLine: 5, fix: '                and nums[nums[i] - 1] != nums[i]):',
    why: 'The second 1 wants slot 0, but a 1 is already there, so the same two values are swapped forever. Ask whether the target slot already holds the right number.',
    remember: 'Test swap loops with duplicates.',
  },
  {
    id: 'bg-serialize-tree', difficulty: 'hard', topic: 'Trees',
    title: 'Serialize and Deserialize Binary Tree', lc: 297, slug: 'serialize-and-deserialize-binary-tree',
    prompt: 'The tree can’t be rebuilt from this string. Tap the line to fix.',
    code: `def serialize(root):
    out = []
    def go(node):
        if not node:
            out.append("#")
            return
        out.append(str(node.val))
        go(node.left)
        go(node.right)
    go(root)
    return "".join(out)

def deserialize(data):
    vals = iter(data.split())
    def build():
        val = next(vals)
        if val == "#":
            return None
        node = TreeNode(int(val))
        node.left = build()
        node.right = build()
        return node
    return build()`,
    bugLine: 11, fix: '    return " ".join(out)',
    why: 'Without a separator, 1 followed by 2 looks just like 12, and `split()` finds no spaces to split on. The two functions have to agree on the format.',
    remember: 'Test with values of more than one digit.',
  },
  {
    id: 'bg-n-queens', difficulty: 'hard', topic: 'Backtracking',
    title: 'N-Queens II', lc: 52, slug: 'n-queens-ii',
    prompt: 'It counts the wrong number of boards. Tap the line to fix.',
    code: `def total_queens(n):
    def place(r, cols, up, down):
        if r == n:
            return 1
        total = 0
        for c in range(n):
            if c in cols or r+c in up or r+c in down:
                continue
            total += place(r + 1, cols | {c},
                           up | {r+c}, down | {r-c})
        return total
    return place(0, set(), set(), set())`,
    bugLine: 7, fix: '            if c in cols or r+c in up or r-c in down:',
    why: 'Cells on a “/” diagonal share r + c, and cells on a “\\” diagonal share r − c. `down` stores r − c, so looking up r + c in it checks the wrong thing.',
    remember: 'One diagonal keeps r + c the same, the other r − c.',
  },
  {
    id: 'bg-missing-number', difficulty: 'easy', topic: 'Bit Manipulation',
    title: 'Missing Number', lc: 268, slug: 'missing-number',
    prompt: 'The list holds all but one of the numbers 0 to n. This returns 1 for [3, 0, 1] instead of 2. Tap the line to fix.',
    code: `def missing_number(nums):
    res = 0
    for i, n in enumerate(nums):
        res ^= i ^ n
    return res`,
    bugLine: 2, fix: '    res = len(nums)',
    why: 'Each number should cancel against its index, but the indices only go up to n − 1. The number n has no partner unless you put it in at the start.',
    remember: 'n items have indices 0 to n − 1. Handle n itself separately.',
  },
  {
    id: 'bg-reverse-bits', difficulty: 'easy', topic: 'Bit Manipulation',
    title: 'Reverse Bits', lc: 190, slug: 'reverse-bits',
    prompt: 'It should reverse all 32 bits, but returns 1 for the input 1. Tap the line to fix.',
    code: `def reverse_bits(n):
    res = 0
    while n:
        res = (res << 1) | (n & 1)
        n >>= 1
    return res`,
    bugLine: 3, fix: '    for _ in range(32):',
    why: 'The loop stops when only leading zeros are left, but those must become trailing zeros in the result. Always shift 32 times.',
    remember: 'With a fixed width, leading zeros count too.',
  },
  {
    id: 'bg-trie-search', difficulty: 'medium', topic: 'Tries',
    title: 'Implement Trie (Prefix Tree)', lc: 208, slug: 'implement-trie-prefix-tree',
    prompt: 'After adding only “apple”, a search for “app” returns True. Tap the line to fix.',
    code: `class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["end"] = True

    def search(self, word):
        node = self.root
        for ch in word:
            if ch not in node:
                return False
            node = node[ch]
        return True`,
    bugLine: 17, fix: '        return "end" in node',
    why: 'Getting through all the letters only proves that some word starts this way. A whole word must also end here, and that is what the marker is for.',
    remember: 'Prefix: the path exists. Word: the path exists and ends here.',
  },
  {
    id: 'bg-jump-game-ii', difficulty: 'medium', topic: 'Greedy & Intervals',
    title: 'Jump Game II', lc: 45, slug: 'jump-game-ii',
    prompt: 'It returns 3 jumps for [2, 3, 1, 1, 4], but 2 are enough. Tap the line to fix.',
    code: `def jump(nums):
    jumps = end = far = 0
    for i in range(len(nums)):
        far = max(far, i + nums[i])
        if i == end:
            jumps += 1
            end = far
    return jumps`,
    bugLine: 3, fix: '    for i in range(len(nums) - 1):',
    why: 'The last index is the goal, and you never jump from it. When the current jump ends exactly there, the loop counts one jump too many.',
    remember: 'You arrive at the last index. You don’t leave it.',
  },
  {
    id: 'bg-meeting-rooms', difficulty: 'easy', topic: 'Greedy & Intervals',
    title: 'Meeting Rooms', lc: 252, slug: 'meeting-rooms',
    prompt: 'One person can attend 9 to 10 and then 10 to 11, but this says no. Tap the line to fix.',
    code: `def can_attend(meetings):
    meetings.sort()
    for i in range(1, len(meetings)):
        if meetings[i][0] <= meetings[i - 1][1]:
            return False
    return True`,
    bugLine: 4, fix: '        if meetings[i][0] < meetings[i - 1][1]:',
    why: 'A meeting that starts the moment another ends doesn’t clash with it. Whether touching ends count as overlap changes from problem to problem, so check the statement.',
    remember: 'Ask whether touching ends overlap, then pick < or <=.',
  },
];
