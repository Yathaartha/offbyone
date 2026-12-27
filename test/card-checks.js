// Python checks for every card with code. For 'blank' and 'bug' cards the right
// answer must pass and everything else must fail, so distractors are really wrong.
const lists = 'to = lambda xs: ListNode(xs[0], to(xs[1:])) if xs else None\ndef out(n):\n    r = []\n    while n: r.append(n.val); n = n.next\n    return r\n';
const T = 'T = lambda v, l=None, r=None: TreeNode(v, l, r)\n';

export const checks = {
  'cx-contains-duplicate': 'assert has_duplicate([1,2,1]) and not has_duplicate([1,2])',
  'cx-two-sum-slice': 'assert two_sum([3,2,4],6)==[1,2]',
  'cx-valid-anagram': 'assert is_anagram("abc","cab") and not is_anagram("a","b")',
  'cx-binary-search': 'assert [search([1,3,5],x) for x in (1,3,5,4)]==[0,1,2,-1]',
  'cx-climbing-stairs': 'assert climb(5)==8',
  'cx-max-depth-space': T + 'assert max_depth(T(1,T(2,T(3))))==3',
  'cx-3sum': 'assert three_sum([-1,0,1,2,-1,-4])=={(-1,-1,2),(-1,0,1)}',
  'cx-group-anagrams': 'assert group(["ab","ba","c"])==[["ab","ba"],["c"]]',
  'cx-longest-substring': 'assert longest("abcabcbb")==3 and longest("abba")==2',
  'cx-kth-largest': 'assert kth_largest([3,2,1,5,6,4],2)==5',
  'cx-subsets': 'assert len(subsets([1,2,3]))==8',
  'cx-num-islands': 'assert num_islands([list("101"),list("000"),list("101")])==4',
  'cx-coin-change': 'assert coin_change([1,2,5],11)==3 and coin_change([2],3)==-1',
  'cx-koko': 'assert min_speed([3,6,7,11],8)==4',
  'cx-merge-k-lists': 'assert merge([[1,4],[1,3],[2]])==[1,1,2,3,4]',
  'cx-n-queens': 'assert total_queens(6)==4',
  'cx-trap-space': 'assert trap([0,1,0,2,1,0,1,3,2,1,2,1])==6',
  'cx-edit-distance': 'assert edit_distance("horse","ros")==3',
  'cx-window-max': 'assert max_window([1,3,-1,-3,5,3,6,7],3)==[3,3,5,5,6,7]',

  'bl-two-sum': 'assert two_sum([2,7,11,15],9)==[0,1] and two_sum([3,2,4],6)==[1,2]',
  'bl-valid-parens': 'assert is_valid("([]){}") and not is_valid("(]") and not is_valid("(")',
  'bl-binary-search': 'assert [search([1,3,5],x) for x in (1,3,5,4)]==[0,1,2,-1] and search([5],5)==0',
  'bl-reverse-list': lists + 'assert out(reverse_list(to([1,2,3])))==[3,2,1]',
  'bl-invert-tree': T + 'r=invert(T(1,T(2,T(4),T(5)),T(3)))\nassert (r.left.val,r.right.val,r.right.left.val,r.right.right.val)==(3,2,5,4)',
  'bl-buy-sell': 'assert max_profit([7,1,5,3,6,4])==5 and max_profit([3,2,1])==0',
  'bl-longest-consecutive': 'assert longest([100,4,200,1,3,2])==4 and longest([5])==1',
  'bl-house-robber': 'assert rob([2,7,9,3,1])==12 and rob([2,1,1,2])==4',
  'bl-rotated-search': 'n=[4,5,6,7,0,1,2]\nassert [search(n,x) for x in n]==list(range(7)) and search(n,3)==-1\nn=[6,7,0,1,2,4,5]\nassert [search(n,x) for x in n]==list(range(7))',
  'bl-subarray-sum': 'assert subarray_sum([1,1,1],2)==2 and subarray_sum([1,-1,0],0)==3 and subarray_sum([3,4,7,2,-3,1,4,2],7)==4',
  'bl-validate-bst': T + 'assert valid(T(2,T(1),T(3))) and not valid(T(5,T(1),T(7,T(4),T(8)))) and not valid(T(5,T(6)))',
  'bl-course-schedule': 'assert can_finish(4,[(1,0),(2,0),(3,1),(3,2)]) and not can_finish(2,[(0,1),(1,0)])',
  'bl-combination-sum': 'assert sorted(combos([2,3,6,7],7))==[[2,2,3],[7]] and len(combos([2,3,5],8))==3',
  'bl-lru-cache': 'c=LRUCache(2)\nc.put(1,1);c.put(2,2)\nassert c.get(1)==1\nc.put(3,3)\nassert (c.get(1),c.get(2),c.get(3))==(1,-1,3)',
  'bl-lis': 'assert length_of_lis([10,9,2,5,3,7,101,18])==4 and length_of_lis([7,7,7])==1',
  'bl-min-window': 'assert min_window("ADOBECODEBANC","ABC")=="BANC" and min_window("AAB","AB")=="AB" and min_window("a","aa")==""',
  'bl-histogram': 'assert largest([2,1,5,6,2,3])==10 and largest([2,4])==4',
  'bl-max-path-sum': T + 'assert max_path_sum(T(-10,T(9),T(20,T(15),T(7))))==42 and max_path_sum(T(1,T(2,T(3),T(4)),T(5)))==12',

  'bg-binary-search': 'assert [search([1,3,5],x) for x in (1,3,5,4)]==[0,1,2,-1]',
  'bg-merge-lists': lists + 'assert out(merge(to([1,2,4]),to([1,3])))==[1,1,2,3,4]',
  'bg-symmetric-tree': T + 'assert is_symmetric(T(1,T(2,T(3),T(4)),T(2,T(4),T(3)))) and not is_symmetric(T(1,T(2,None,T(3)),T(2,None,T(3))))',
  'bg-valid-palindrome': 'assert is_palindrome("Abba") and is_palindrome("A man, a plan, a canal: Panama") and not is_palindrome("race a car")',
  'bg-max-subarray': 'assert max_subarray([-3,-1,-2])==-1 and max_subarray([-2,1,-3,4,-1,2,1,-5,4])==6',
  'bg-subsets': 'assert sorted(subsets([1,2]))==[[],[1],[1,2],[2]]',
  'bg-num-islands': 'assert num_islands([list("101"),list("000"),list("101")])==4',
  'bg-longest-substring': 'assert longest("abba")==2 and longest("abcabcbb")==3',
  'bg-coin-change': 'assert coin_change([1,2,5],11)==3 and coin_change([2],3)==-1',
  'bg-eval-rpn': 'assert eval_rpn(["7","2","-"])==5 and eval_rpn(["4","13","5","/","+"])==6',
  'bg-merge-intervals': 'assert merge([[1,10],[2,4]])==[[1,10]] and merge([[8,9],[1,3],[2,6]])==[[1,6],[8,9]]',
  'bg-trap': 'assert trap([0,1,0,2,1,0,1,3,2,1,2,1])==6 and trap([4,2,0,3,2,5])==9',
  'bg-window-max': 'assert max_window([1,3,-1,-3,5,3,6,7],3)==[3,3,5,5,6,7] and max_window([9,1,1,1],2)==[9,1,1]',
  'bg-edit-distance': 'assert edit_distance("horse","ros")==3 and edit_distance("intention","execution")==5',

  'cx-missing-number-space': 'assert missing_number([3,0,1])==2 and missing_number([0,1])==2',
  'cx-is-subsequence': 'assert is_subsequence("abc","ahbgdc") and not is_subsequence("axc","ahbgdc")',
  'cx-climb-memo-space': 'assert climb(30)==1346269',
  'cx-recent-calls': 'c=RecentCounter()\nassert [c.ping(t) for t in (1,100,3001,3002)]==[1,2,3,3]',
  'cx-diameter-naive': T + 'assert diameter(T(1,T(2,T(4),T(5)),T(3)))==3 and diameter(T(1))==0',
  'cx-sqrt': 'assert [my_sqrt(x) for x in (0,1,3,4,8,9)]==[0,1,1,2,2,3]',
  'cx-range-sum': 'a=NumArray([-2,0,3,-5,2,-1])\nassert (a.sum_range(0,2),a.sum_range(2,5),a.sum_range(0,5))==(1,-1,-3)',
  'cx-top-k-frequent': 'assert sorted(top_k([1,1,1,2,2,3],2))==[1,2]',
  'cx-permutations': 'assert len({tuple(p) for p in permute([1,2,3,4])})==24',
  'cx-search-matrix-ii': 'g=[[1,4,7],[2,5,8],[3,6,9]]\nassert all(search(g,x) for x in range(1,10)) and not search(g,0) and not search(g,10)',
  'cx-rotate-image-space': 'm=[[1,2,3],[4,5,6],[7,8,9]]\nrotate(m)\nassert m==[[7,4,1],[8,5,2],[9,6,3]]',
  'cx-course-schedule': 'assert can_finish(2,[(1,0)]) and not can_finish(2,[(0,1),(1,0)])',
  'cx-daily-temps': 'assert daily([73,74,75,71,69,72,76,73])==[1,1,4,2,1,1,0,0]',
  'cx-lis-dp': 'assert length_of_lis([10,9,2,5,3,7,101,18])==4',
  'cx-word-break': 'assert word_break("leetcode",{"leet","code"}) and not word_break("catsandog",{"cats","dog","sand","and","cat"})',
  'cx-lca-bst': T + 'a,b=T(2),T(4)\nr=T(6,T(3,a,b),T(8))\nassert lca(r,a,b).val==3 and lca(r,a,r.right) is r',
  'cx-unique-paths-space': 'assert unique_paths(3,7)==28 and unique_paths(3,2)==3',
  'cx-pow-two-calls': 'assert power(2,10)==1024 and power(3,5)==243',
  'cx-first-missing-positive': 'assert [first_missing(x) for x in ([1,2,0],[3,4,-1,1],[7,8,9],[1,1])]==[3,2,1,2]',
  'cx-longest-path-matrix': 'assert longest_path([[9,9,4],[6,6,8],[2,1,1]])==4',
  'cx-median-insort': 'm=MedianFinder()\nr=[]\nfor x in (5,1,3,2): m.add(x); r.append(m.median())\nassert r==[5,3,3,2.5]',

  'bl-majority': 'assert majority([1,1,2,2,2])==2 and majority([2,2,1])==2 and majority([3,3,4])==3',
  'bl-hamming-weight': 'assert hamming_weight(11)==3 and hamming_weight(128)==1 and hamming_weight(0)==0',
  'bl-first-bad-version': 'assert all(first_bad(n,lambda v:v>=b)==b for n in range(1,9) for b in range(1,n+1))',
  'bl-path-sum': T + 'r=T(5,T(4,T(11,T(7),T(2))),T(8))\nassert has_path(r,22) and has_path(r,13) and not has_path(r,20) and not has_path(r,5)',
  'bl-middle-node': lists + 'assert middle(to([1,2,3,4,5])).val==3 and middle(to([1,2,3,4])).val==3 and middle(to([1])).val==1',
  'bl-merge-sorted-array': 'def t(a,b):\n    x=a+[0]*len(b); merge(x,len(a),b,len(b)); return x\nassert t([1,2,3],[2,5,6])==[1,2,2,3,5,6] and t([2],[1])==[1,2] and t([4,5],[1,2])==[1,2,4,5] and t([1],[])==[1]',
  'bl-min-stack': 's=MinStack()\nr=[]\nfor x in (1,3,2,0): s.push(x); r.append(s.get_min())\ns.pop()\nassert r==[1,1,1,0] and s.top()==2 and s.get_min()==1',
  'bl-find-min-rotated': 'n=[1,2,3,4,5]\nassert all(find_min(n[i:]+n[:i])==1 for i in range(5))',
  'bl-level-order': T + 'assert level_order(T(3,T(9),T(20,T(15),T(7))))==[[3],[9,20],[15,7]] and level_order(None)==[]',
  'bl-kth-smallest-bst': T + 'r=T(3,T(1,None,T(2)),T(4))\nassert [kth_smallest(r,k) for k in (1,2,3,4)]==[1,2,3,4]',
  'bl-trie': 't=Trie()\nt.insert("apple");t.insert("apt")\nassert t.search("apple") and not t.search("app") and t.starts_with("app") and t.search("apt") and not t.starts_with("b")',
  'bl-redundant-connection': 'assert redundant([[1,2],[1,3],[2,3]])==[2,3] and redundant([[1,2],[3,2],[1,3]])==[1,3] and redundant([[1,2],[2,3],[3,4],[1,4],[1,5]])==[1,4]',
  'bl-decode-ways': 'assert [num_decodings(s) for s in ("12","226","06","10","26","27","2101")]==[2,3,0,1,2,1,1]',
  'bl-lcs': 'assert lcs("abcde","ace")==3 and lcs("a","ab")==1 and lcs("ab","a")==1 and lcs("abc","def")==0',
  'bl-gas-station': 'assert can_complete([1,2,3,4,5],[3,4,5,1,2])==3 and can_complete([3,1,5],[2,3,4])==2 and can_complete([2,3,4],[3,4,3])==-1',
  'bl-char-replacement': 'assert longest("ABAB",2)==4 and longest("AABABBA",1)==4',
  'bl-generate-parens': 'assert sorted(generate(3))==sorted(["((()))","(()())","(())()","()(())","()()()"]) and generate(1)==["()"]',
  'bl-remove-nth': lists + 'assert out(remove_nth(to([1,2,3,4,5]),2))==[1,2,3,5] and out(remove_nth(to([1]),1))==[] and out(remove_nth(to([1,2]),2))==[2]',
  'bl-lca': T + 'a,b,c=T(6),T(4),T(1)\nl=T(5,a,T(2,None,b))\nr=T(3,l,c)\nassert lca(r,l,c) is r and lca(r,l,b) is l and lca(r,a,b) is l',
  'bl-longest-valid-parens': 'assert [longest_valid(s) for s in ("(()",")()())","())()","","()(()")]==[2,4,2,0,2]',
  'bl-median-stream': 'm=MedianFinder()\nr=[]\nfor x in (5,1,3,2,8): m.add(x); r.append(m.median())\nassert r==[5,3,3,2.5,3]',
  'bl-regex': 'assert is_match("aa","a*") and is_match("aab","c*a*b") and is_match("ab",".*") and not is_match("aa","a") and not is_match("ab",".*c") and is_match("aaa","a*a")',

  'bg-climb-stairs': 'assert [climb(n) for n in (1,2,3,4,5)]==[1,2,3,5,8]',
  'bg-remove-duplicates': 'def t(a):\n    k=remove_duplicates(a); return a[:k]\nassert t([1,2,3])==[1,2,3] and t([1,1,2])==[1,2] and t([0,0,1,1,1,2,2,3])==[0,1,2,3]',
  'bg-min-depth': T + 'assert min_depth(T(1,T(2)))==2 and min_depth(T(3,T(9),T(20,T(15),T(7))))==2 and min_depth(None)==0',
  'bg-linked-cycle': lists + 'a=to([1,2,3])\nassert not has_cycle(a)\na.next.next.next=a.next\nassert has_cycle(a)',
  'bg-diameter': T + 'assert diameter(T(1,T(2,T(4),T(5)),T(3)))==3 and diameter(T(1))==0',
  'bg-container': 'assert max_area([1,8,6,2,5,4,8,3,7])==49 and max_area([1,1])==1',
  'bg-rotate-image': 'm=[[1,2,3],[4,5,6],[7,8,9]]\nrotate(m)\nassert m==[[7,4,1],[8,5,2],[9,6,3]]',
  'bg-product-except-self': 'assert product_except_self([1,2,3,4])==[24,12,8,6]',
  'bg-daily-temps': 'assert daily([73,74,75,71,69,72,76,73])==[1,1,4,2,1,1,0,0]',
  'bg-search-range': 'n=[5,7,7,8,8,10]\nassert [search_range(n,x) for x in (8,6,5,10,7)]==[[3,4],[-1,-1],[0,0],[5,5],[1,2]] and search_range([],0)==[-1,-1]',
  'bg-course-schedule-ii': 'assert find_order(2,[(1,0)])==[0,1] and find_order(3,[(0,1),(1,2)])==[2,1,0] and find_order(2,[(0,1),(1,0)])==[]',
  'bg-word-search': 'assert exist([["a","a"],["b","a"]],"aab") and exist([list("ABCE"),list("SFCS"),list("ADEE")],"SEE") and not exist([list("ABCE"),list("SFCS"),list("ADEE")],"ABCB")',
  'bg-max-product': 'assert max_product([-2,3,-4])==24 and max_product([2,3,-2,4])==6 and max_product([-2,0,-1])==0',
  'bg-top-k-frequent': 'assert sorted(top_k([1,1,1,2,2,3],2))==[1,2]',
  'bg-network-delay': 'assert delay([[2,1,1],[2,3,1],[3,4,1]],4,2)==2 and delay([[1,2,1]],2,2)==-1',
  'bg-first-missing': 'assert [first_missing(x) for x in ([1,2,0],[3,4,-1,1],[7,8,9],[1,1])]==[3,2,1,2]',
  'bg-serialize-tree': T + 's=serialize(T(1,T(23),T(4,T(-5))))\nr=deserialize(s)\nassert serialize(r)==s and (r.val,r.left.val,r.right.val,r.right.left.val)==(1,23,4,-5)',
  'bg-n-queens': 'assert [total_queens(n) for n in (1,4,5,6)]==[1,2,10,4]',

  'cx-counting-bits': 'assert count_bits(5)==[0,1,1,2,1,2]',
  'cx-reverse-bits': 'assert reverse_bits(1)==2**31 and reverse_bits(43261596)==964176192',
  'cx-trie-prefix': 't={"a":{"b":{}}}\nassert starts_with(t,"ab") and not starts_with(t,"b")',
  'cx-merge-intervals': 'assert merge([[8,9],[1,3],[2,6]])==[[1,6],[8,9]]',
  'cx-jump-game-ii': 'assert jump([2,3,1,1,4])==2 and jump([0])==0',
  'bl-power-of-two': 'assert [n for n in range(-2,40) if is_power_of_two(n)]==[1,2,4,8,16,32]',
  'bl-single-number-ii': 'assert single_number([2,2,3,2])==3 and single_number([0,1,0,1,0,1,99])==99 and single_number([-2,-2,1,1,-2,1,-4])==-4',
  'bl-replace-words': 'assert replace_words(["cat","bat","rat"],"the cattle was rattled by the battery")=="the cat was rat by the bat" and replace_words(["a","aa"],"aab c")=="a c"',
  'bl-word-dictionary': 'd=WordDictionary()\nfor w in ("bad","dad","mad"): d.add(w)\nassert [d.search(w) for w in ("pad","bad",".ad","b..","ba","b.","....")]==[False,True,True,True,False,False,False]',
  'bl-assign-cookies': 'assert content_children([1,2,3],[1,1])==1 and content_children([1,2],[1,2,3])==2 and content_children([2,1],[3,3])==2',
  'bl-insert-interval': 'assert insert([[1,3],[6,9]],[2,5])==[[1,5],[6,9]] and insert([[1,2],[3,5],[6,7],[8,10],[12,16]],[4,8])==[[1,2],[3,10],[12,16]] and insert([],[5,7])==[[5,7]]',
  'bl-non-overlapping': 'assert erase_overlap([[1,100],[11,22],[1,11],[2,12]])==2 and erase_overlap([[1,10],[11,20],[9,12]])==1 and erase_overlap([[1,2],[2,3]])==0',
  'bg-missing-number': 'assert missing_number([3,0,1])==2 and missing_number([0,1])==2',
  'bg-reverse-bits': 'assert reverse_bits(1)==2**31 and reverse_bits(43261596)==964176192',
  'bg-trie-search': 't=Trie()\nt.insert("apple")\nassert t.search("apple") and not t.search("app") and not t.search("b")',
  'bg-jump-game-ii': 'assert jump([2,3,1,1,4])==2 and jump([0])==0 and jump([2,3,0,1,4])==2',
  'bg-meeting-rooms': 'assert can_attend([[10,11],[9,10]]) and not can_attend([[0,30],[5,10]])',
};

// What LeetCode provides, plus a step limit so a wrong option that loops
// forever counts as a failure instead of hanging the test.
export const prelude = `
import sys
from math import inf, ceil
from collections import Counter, OrderedDict, defaultdict, deque
from heapq import heapify, heappop, heappush
from bisect import bisect_left, bisect_right
from functools import cache
class ListNode:
    def __init__(self, val=0, next=None): self.val, self.next = val, next
class TreeNode:
    def __init__(self, val=0, left=None, right=None): self.val, self.left, self.right = val, left, right
def passes(source):
    steps = 0
    def trace(frame, event, arg):
        nonlocal steps
        steps += 1
        if steps > 200000: raise TimeoutError
        return trace
    code = compile(source, "card", "exec")
    sys.settrace(trace)
    try:
        exec(code, dict(globals()))
        return True
    except Exception:
        return False
    finally:
        sys.settrace(None)
`;
