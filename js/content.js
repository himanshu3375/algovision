// Learning content and quiz-independent data.
const DETAILS = {
  bubble: { group:'Sorting', name:'Bubble Sort',
    explain:'Bubble Sort repeatedly steps through the array, compares each pair of neighbors, and swaps them if they are in the wrong order. Larger values "bubble" toward the end with every pass.',
    example:'Imagine tidying a shelf of books by comparing each neighboring pair and swapping until nothing is out of place.',
    pseudo:'for i from 0 to n-1\n  for j from 0 to n-i-2\n    if arr[j] > arr[j+1]\n      swap(arr[j], arr[j+1])',
    c:{best:'O(n)', avg:'O(n\u00B2)', worst:'O(n\u00B2)', space:'O(1)'},
    pros:['Simple to understand and implement','Can detect an already-sorted array in one pass'],
    cons:['Very slow on large datasets','Rarely used outside teaching'] },
  selection: { group:'Sorting', name:'Selection Sort',
    explain:'Selection Sort divides the array into a sorted and unsorted part, repeatedly finds the smallest element in the unsorted part, and moves it to the end of the sorted part.',
    example:'Like picking the smallest card from a spread hand, one at a time, and placing it in order.',
    pseudo:'for i from 0 to n-1\n  min = i\n  for j from i+1 to n-1\n    if arr[j] < arr[min]\n      min = j\n  swap(arr[i], arr[min])',
    c:{best:'O(n\u00B2)', avg:'O(n\u00B2)', worst:'O(n\u00B2)', space:'O(1)'},
    pros:['Simple, predictable number of swaps','Works well when writes are costly'],
    cons:['Always O(n\u00B2) even if already sorted','Slower than Insertion Sort in practice'] },
  insertion: { group:'Sorting', name:'Insertion Sort',
    explain:'Insertion Sort builds a sorted section one element at a time, taking each new element and inserting it into its correct position among the already-sorted elements.',
    example:'Like sorting a hand of playing cards — you pick up each new card and slot it into place among the ones you\u2019re already holding.',
    pseudo:'for i from 1 to n-1\n  key = arr[i]\n  j = i - 1\n  while j >= 0 and arr[j] > key\n    arr[j+1] = arr[j]\n    j = j - 1\n  arr[j+1] = key',
    c:{best:'O(n)', avg:'O(n\u00B2)', worst:'O(n\u00B2)', space:'O(1)'},
    pros:['Fast on nearly-sorted data','Simple and stable'],
    cons:['Slow on large, unsorted datasets'] },
  merge: { group:'Sorting', name:'Merge Sort',
    explain:'Merge Sort splits the array in half recursively until each piece has one element, then merges the pieces back together in sorted order.',
    example:'Like splitting a deck of cards into halves repeatedly, then merging pairs of small sorted piles back into larger sorted piles.',
    pseudo:'mergeSort(arr, lo, hi):\n  if lo < hi\n    mid = (lo + hi) / 2\n    mergeSort(arr, lo, mid)\n    mergeSort(arr, mid+1, hi)\n    merge(arr, lo, mid, hi)',
    c:{best:'O(n log n)', avg:'O(n log n)', worst:'O(n log n)', space:'O(n)'},
    pros:['Consistently fast, even in the worst case','Stable sort'],
    cons:['Uses extra memory for merging'] },
  quick: { group:'Sorting', name:'Quick Sort',
    explain:'Quick Sort picks a pivot element, partitions the array so smaller values sit before it and larger values after, then recursively sorts each side.',
    example:'Like picking one person as a reference height and splitting a line into "shorter" and "taller" groups, then repeating within each group.',
    pseudo:'quickSort(arr, lo, hi):\n  if lo < hi\n    p = partition(arr, lo, hi)\n    quickSort(arr, lo, p-1)\n    quickSort(arr, p+1, hi)',
    c:{best:'O(n log n)', avg:'O(n log n)', worst:'O(n\u00B2)', space:'O(log n)'},
    pros:['Fast in practice, low memory overhead','Widely used as a general-purpose sort'],
    cons:['Worst case is quadratic on unlucky pivots'] },
  linear: { group:'Searching', name:'Linear Search',
    explain:'Linear Search checks every element in order, one at a time, until it finds the target or reaches the end of the array.',
    example:'Like scanning a shelf of unsorted books from left to right until you find the title you want.',
    pseudo:'for i from 0 to n-1\n  if arr[i] == target\n    return i\nreturn -1',
    c:{best:'O(1)', avg:'O(n)', worst:'O(n)', space:'O(1)'},
    pros:['Works on any array, sorted or not','Simple to implement'],
    cons:['Slow on large arrays compared to Binary Search'] },
  binary: { group:'Searching', name:'Binary Search',
    explain:'Binary Search repeatedly looks at the middle element of a sorted array and eliminates the half that cannot contain the target, narrowing the search fast.',
    example:'Like looking up a name in a phone book by opening to the middle and deciding which half to search next.',
    pseudo:'lo = 0, hi = n-1\nwhile lo <= hi\n  mid = (lo + hi) / 2\n  if arr[mid] == target: return mid\n  else if arr[mid] < target: lo = mid+1\n  else: hi = mid-1\nreturn -1',
    c:{best:'O(1)', avg:'O(log n)', worst:'O(log n)', space:'O(1)'},
    pros:['Very fast on large sorted arrays'],
    cons:['Requires the array to be sorted first'] },
  bfs: { group:'Graph', name:'Breadth-First Search',
    explain:'Breadth-First Search explores a graph level by level: it visits the start node, then all of its neighbors, then all of their unvisited neighbors, using a queue to track what to visit next.',
    example:'Like ripples spreading out from a stone dropped in water — everything one step away is reached before anything two steps away.',
    pseudo:'BFS(start):\n  queue = [start]; visited = {start}\n  while queue is not empty\n    node = queue.dequeue()\n    for each neighbor of node\n      if neighbor not in visited\n        visited.add(neighbor)\n        queue.enqueue(neighbor)',
    c:{best:'O(V+E)', avg:'O(V+E)', worst:'O(V+E)', space:'O(V)'},
    pros:['Finds the shortest path in an unweighted graph','Explores methodically, level by level'],
    cons:['Uses more memory than DFS for wide graphs'] },
  dfs: { group:'Graph', name:'Depth-First Search',
    explain:'Depth-First Search dives as deep as possible along one path before backtracking, using a stack (or recursion) to remember where to return to.',
    example:'Like exploring a maze by always taking a new turn and only backtracking once you hit a dead end.',
    pseudo:'DFS(start):\n  stack = [start]; visited = {}\n  while stack is not empty\n    node = stack.pop()\n    if node not in visited\n      visited.add(node)\n      for each neighbor of node\n        if neighbor not in visited\n          stack.push(neighbor)',
    c:{best:'O(V+E)', avg:'O(V+E)', worst:'O(V+E)', space:'O(V)'},
    pros:['Uses less memory than BFS on wide graphs','Natural fit for problems like cycle detection'],
    cons:['Does not guarantee the shortest path'] },
  dijkstra: { group:'Graph', name:"Dijkstra's Algorithm",
    explain:'Dijkstra\u2019s Algorithm finds the shortest distance from a start node to every other node in a weighted graph, always expanding the closest unvisited node next.',
    example:'Like a GPS finding the fastest route by always continuing from whichever reachable intersection currently has the shortest known travel time.',
    pseudo:'Dijkstra(start):\n  dist[start] = 0, all others = \u221E\n  while unvisited nodes remain\n    u = unvisited node with smallest dist\n    mark u visited\n    for each neighbor v of u with weight w\n      if dist[u] + w < dist[v]\n        dist[v] = dist[u] + w',
    c:{best:'O(E log V)', avg:'O(E log V)', worst:'O(E log V)', space:'O(V)'},
    pros:['Guarantees the shortest path in graphs with non-negative weights'],
    cons:['Does not work correctly with negative edge weights'] },
};

Object.assign(DETAILS, {
  heap: { group:'Sorting', name:'Heap Sort',
    explain:'Heap Sort arranges the array as a max-heap, a binary tree in which every parent is at least as large as its children, then moves the largest value to the end again and again.',
    example:'Like a knockout bracket: the champion is removed, and only the affected branch is replayed to find the next one.',
    pseudo:'', c:{best:'O(n log n)', avg:'O(n log n)', worst:'O(n log n)', space:'O(1)'},
    pros:['O(n log n) even in the worst case','Sorts in place'], cons:['Not stable','Often slower than Quick Sort in practice'] },
  counting: { group:'Sorting', name:'Counting Sort',
    explain:'Counting Sort counts how many times each value occurs, turns the counts into positions, and writes each element straight to its place. It works on integers in a limited range.',
    example:'Like sorting exam papers marked out of 10 into eleven trays.',
    pseudo:'', c:{best:'O(n + k)', avg:'O(n + k)', worst:'O(n + k)', space:'O(n + k)'},
    pros:['Faster than comparison sorts when the range k is small','Stable'], cons:['Needs integer keys','Wasteful when the range is large'] },
});
// The best case of binary-search-independent facts that the original text simplified.
DETAILS.bubble.pros = ['Simple to understand and implement','Stops after one pass on already-sorted input','Stable'];
DETAILS.dijkstra.c = {best:'O((V+E) log V)', avg:'O((V+E) log V)', worst:'O((V+E) log V)', space:'O(V+E)'};

// why it is used, how it works (steps), real applications
const MORE = {
  bubble:['To teach comparing and swapping, or to check that data is already sorted.',['Compare each neighbouring pair.','Swap the pair if the left value is larger.','After a pass, the largest unsorted value is at the end.','Stop when a pass makes no swaps.'],['Teaching','Very small or nearly sorted lists']],
  selection:['When writing to memory costs much more than reading.',['Scan the unsorted part for its smallest value.','Swap it to the front of that part.','Grow the sorted part by one and repeat.'],['Small embedded systems','Memory where writes are costly']],
  insertion:['It is very quick on small or nearly sorted data.',['Treat the first item as sorted.','Take the next item as the key.','Shift larger items right.','Drop the key into the gap.'],['Sorting records as they arrive','The small-range step inside library sorts such as Timsort']],
  merge:['It guarantees O(n log n) and keeps equal items in order.',['Split the range in half.','Sort each half the same way.','Merge the halves by repeatedly taking the smaller front item.'],['Sorting files too large for memory','Sorting linked lists']],
  quick:['It is usually very fast and needs little extra memory.',['Choose a pivot (here, the last item).','Move smaller items to its left.','Put the pivot between the two sides.','Sort each side.'],['General-purpose library sorting','Finding the k-th smallest item (Quickselect)']],
  heap:['It gives a guaranteed O(n log n) without extra memory.',['Build a max-heap from the array.','Swap the root with the last heap item.','Shrink the heap and sift the new root down.','Repeat until one item is left.'],['Priority queues','Fallback in introsort']],
  counting:['It beats comparison sorts for small integer ranges.',['Count each value.','Add up the counts to get end positions.','Place items from right to left, which keeps ties in order.','Copy the result back.'],['Sorting marks or ages','A building block of Radix Sort']],
  linear:['It works on unsorted data with no preparation.',['Start at index 0.','Compare the item with the target.','Stop on a match, or move to the next item.'],['Searching short lists','Unsorted or one-off data']],
  binary:['It halves the search space at every step.',['Keep a low and high boundary.','Check the middle item.','Discard the half that cannot hold the target.','Repeat until found or the range is empty.'],['Looking up sorted records','Finding the first bad version in a history']],
  bfs:['To find the fewest edges between two nodes.',['Put the start node in a queue.','Remove the front node.','Add its undiscovered neighbours to the back.','Repeat until the queue is empty.'],['Unweighted shortest paths','Web crawling','Friend-of-friend suggestions']],
  dfs:['To explore whole paths, for example to detect cycles.',['Put the start node on a stack.','Pop the top node and visit it if new.','Push its unvisited neighbours.','Repeat until the stack is empty.'],['Cycle detection','Maze solving','Topological sorting']],
  dijkstra:['To find cheapest routes when no edge weight is negative.',['Set the start distance to 0 and others to infinity.','Visit the closest unvisited node.','Improve its neighbours’ distances.','Repeat until all reachable nodes are visited.'],['Map routing','Network routing protocols']],
};
const GRAPH_PSEUDO = {
  bfs:`queue = [start]; mark start @@start
while queue is not empty
  node = queue.dequeue() @@visit
  for each neighbor of node
    if not marked: mark and enqueue @@edge
done @@done`,
  dfs:`stack = [start] @@start
while stack is not empty
  node = stack.pop()
  if node not visited: visit it @@visit
    for each unvisited neighbor
      stack.push(neighbor) @@edge
done @@done`,
  dijkstra:`dist[start] = 0, others = ∞ @@start
while a reachable node is unvisited
  u = unvisited node with smallest dist @@visit
  for each neighbor v of u with weight w
    if dist[u] + w < dist[v]
      dist[v] = dist[u] + w @@edge
done @@done`
};
