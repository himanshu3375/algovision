// Source shown in the visualizer and on Learn pages.
// A trailing "@@key" ties a line to the animation steps that use the same key.
const CODE = {
bubble: {
pseudo:`for i from 0 to n-2 @@outer
  swapped = false @@outer
  for j from 0 to n-i-2
    if a[j] > a[j+1] @@compare
      swap a[j], a[j+1]; swapped = true @@swap
  if not swapped: stop @@early`,
java:`static void bubbleSort(int[] a) {
  for (int i = 0; i < a.length - 1; i++) { @@outer
    boolean swapped = false; @@outer
    for (int j = 0; j < a.length - i - 1; j++) {
      if (a[j] > a[j + 1]) { @@compare
        int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; @@swap
        swapped = true; @@swap
      }
    }
    if (!swapped) break; @@early
  }
}`,
python:`def bubble_sort(a):
    for i in range(len(a) - 1): @@outer
        swapped = False @@outer
        for j in range(len(a) - i - 1):
            if a[j] > a[j + 1]: @@compare
                a[j], a[j + 1] = a[j + 1], a[j] @@swap
                swapped = True @@swap
        if not swapped: @@early
            break @@early`,
cpp:`void bubbleSort(vector<int>& a) {
  for (int i = 0; i + 1 < (int)a.size(); i++) { @@outer
    bool swapped = false; @@outer
    for (int j = 0; j + 1 < (int)a.size() - i; j++) {
      if (a[j] > a[j + 1]) { @@compare
        swap(a[j], a[j + 1]); @@swap
        swapped = true; @@swap
      }
    }
    if (!swapped) break; @@early
  }
}`},
selection: {
pseudo:`for i from 0 to n-2 @@outer
  min = i @@outer
  for j from i+1 to n-1
    if a[j] < a[min] @@compare
      min = j @@newmin
  swap a[i], a[min] @@swap`,
java:`static void selectionSort(int[] a) {
  for (int i = 0; i < a.length - 1; i++) { @@outer
    int min = i; @@outer
    for (int j = i + 1; j < a.length; j++)
      if (a[j] < a[min]) @@compare
        min = j; @@newmin
    int t = a[i]; a[i] = a[min]; a[min] = t; @@swap
  }
}`,
python:`def selection_sort(a):
    for i in range(len(a) - 1): @@outer
        smallest = i @@outer
        for j in range(i + 1, len(a)):
            if a[j] < a[smallest]: @@compare
                smallest = j @@newmin
        a[i], a[smallest] = a[smallest], a[i] @@swap`,
cpp:`void selectionSort(vector<int>& a) {
  for (int i = 0; i + 1 < (int)a.size(); i++) { @@outer
    int mn = i; @@outer
    for (int j = i + 1; j < (int)a.size(); j++)
      if (a[j] < a[mn]) @@compare
        mn = j; @@newmin
    swap(a[i], a[mn]); @@swap
  }
}`},
insertion: {
pseudo:`for i from 1 to n-1 @@outer
  key = a[i]; j = i-1 @@outer
  while j >= 0 and a[j] > key @@compare
    a[j+1] = a[j] @@shift
    j = j-1 @@shift
  a[j+1] = key @@place`,
java:`static void insertionSort(int[] a) {
  for (int i = 1; i < a.length; i++) { @@outer
    int key = a[i], j = i - 1; @@outer
    while (j >= 0 && a[j] > key) { @@compare
      a[j + 1] = a[j]; @@shift
      j--; @@shift
    }
    a[j + 1] = key; @@place
  }
}`,
python:`def insertion_sort(a):
    for i in range(1, len(a)): @@outer
        key, j = a[i], i - 1 @@outer
        while j >= 0 and a[j] > key: @@compare
            a[j + 1] = a[j] @@shift
            j -= 1 @@shift
        a[j + 1] = key @@place`,
cpp:`void insertionSort(vector<int>& a) {
  for (int i = 1; i < (int)a.size(); i++) { @@outer
    int key = a[i], j = i - 1; @@outer
    while (j >= 0 && a[j] > key) { @@compare
      a[j + 1] = a[j]; @@shift
      j--; @@shift
    }
    a[j + 1] = key; @@place
  }
}`},
merge: {
pseudo:`mergeSort(a, lo, hi):
  if lo >= hi: return @@call
  mid = (lo + hi) / 2 @@split
  mergeSort(a, lo, mid) @@split
  mergeSort(a, mid+1, hi) @@split
  L = a[lo..mid]; R = a[mid+1..hi] @@copy
  while L and R both have items:
    if L[i] <= R[j]: @@compare
      a[k] = L[i] @@takeL
    else: a[k] = R[j] @@takeR
  copy the rest of L @@restL
  copy the rest of R @@restR`,
java:`static void mergeSort(int[] a, int lo, int hi) {
  if (lo >= hi) return; @@call
  int mid = (lo + hi) / 2; @@split
  mergeSort(a, lo, mid); @@split
  mergeSort(a, mid + 1, hi); @@split
  int[] L = java.util.Arrays.copyOfRange(a, lo, mid + 1); @@copy
  int[] R = java.util.Arrays.copyOfRange(a, mid + 1, hi + 1); @@copy
  int i = 0, j = 0, k = lo; @@copy
  while (i < L.length && j < R.length) {
    if (L[i] <= R[j]) @@compare
      a[k++] = L[i++]; @@takeL
    else a[k++] = R[j++]; @@takeR
  }
  while (i < L.length) a[k++] = L[i++]; @@restL
  while (j < R.length) a[k++] = R[j++]; @@restR
}`,
python:`def merge_sort(a, lo, hi):
    if lo >= hi: @@call
        return @@call
    mid = (lo + hi) // 2 @@split
    merge_sort(a, lo, mid) @@split
    merge_sort(a, mid + 1, hi) @@split
    L, R = a[lo:mid + 1], a[mid + 1:hi + 1] @@copy
    i, j, k = 0, 0, lo @@copy
    while i < len(L) and j < len(R):
        if L[i] <= R[j]: @@compare
            a[k] = L[i]; i += 1 @@takeL
        else:
            a[k] = R[j]; j += 1 @@takeR
        k += 1
    while i < len(L): @@restL
        a[k] = L[i]; i += 1; k += 1 @@restL
    while j < len(R): @@restR
        a[k] = R[j]; j += 1; k += 1 @@restR`,
cpp:`void mergeSort(vector<int>& a, int lo, int hi) {
  if (lo >= hi) return; @@call
  int mid = (lo + hi) / 2; @@split
  mergeSort(a, lo, mid); @@split
  mergeSort(a, mid + 1, hi); @@split
  vector<int> L(a.begin() + lo, a.begin() + mid + 1); @@copy
  vector<int> R(a.begin() + mid + 1, a.begin() + hi + 1); @@copy
  size_t i = 0, j = 0; int k = lo; @@copy
  while (i < L.size() && j < R.size()) {
    if (L[i] <= R[j]) @@compare
      a[k++] = L[i++]; @@takeL
    else a[k++] = R[j++]; @@takeR
  }
  while (i < L.size()) a[k++] = L[i++]; @@restL
  while (j < R.size()) a[k++] = R[j++]; @@restR
}`},
quick: {
pseudo:`quickSort(a, lo, hi):
  if lo >= hi: return @@call
  pivot = a[hi]; i = lo @@pivot
  for j from lo to hi-1
    if a[j] < pivot @@compare
      swap a[i], a[j]; i = i+1 @@swap
  swap a[i], a[hi] @@place
  quickSort(a, lo, i-1) @@recurse
  quickSort(a, i+1, hi) @@recurse`,
java:`static void quickSort(int[] a, int lo, int hi) {
  if (lo >= hi) return; @@call
  int pivot = a[hi], i = lo; @@pivot
  for (int j = lo; j < hi; j++) {
    if (a[j] < pivot) { @@compare
      int t = a[i]; a[i] = a[j]; a[j] = t; @@swap
      i++; @@swap
    }
  }
  int t = a[i]; a[i] = a[hi]; a[hi] = t; @@place
  quickSort(a, lo, i - 1); @@recurse
  quickSort(a, i + 1, hi); @@recurse
}`,
python:`def quick_sort(a, lo, hi):
    if lo >= hi: @@call
        return @@call
    pivot, i = a[hi], lo @@pivot
    for j in range(lo, hi):
        if a[j] < pivot: @@compare
            a[i], a[j] = a[j], a[i] @@swap
            i += 1 @@swap
    a[i], a[hi] = a[hi], a[i] @@place
    quick_sort(a, lo, i - 1) @@recurse
    quick_sort(a, i + 1, hi) @@recurse`,
cpp:`void quickSort(vector<int>& a, int lo, int hi) {
  if (lo >= hi) return; @@call
  int pivot = a[hi], i = lo; @@pivot
  for (int j = lo; j < hi; j++) {
    if (a[j] < pivot) { @@compare
      swap(a[i], a[j]); @@swap
      i++; @@swap
    }
  }
  swap(a[i], a[hi]); @@place
  quickSort(a, lo, i - 1); @@recurse
  quickSort(a, i + 1, hi); @@recurse
}`},
heap: {
pseudo:`for i from n/2-1 down to 0: siftDown(i, n) @@build
for end from n-1 down to 1:
  swap a[0], a[end] @@extract
  siftDown(0, end) @@extract

siftDown(i, size):
  while 2i+1 < size
    c = 2i+1
    if c+1 < size and a[c+1] > a[c]: c = c+1 @@child
    if a[i] >= a[c]: return @@compare
    swap a[i], a[c]; i = c @@swap`,
java:`static void heapSort(int[] a) {
  for (int i = a.length / 2 - 1; i >= 0; i--) @@build
    siftDown(a, i, a.length); @@build
  for (int end = a.length - 1; end > 0; end--) {
    int t = a[0]; a[0] = a[end]; a[end] = t; @@extract
    siftDown(a, 0, end); @@extract
  }
}
static void siftDown(int[] a, int i, int size) {
  while (2 * i + 1 < size) {
    int c = 2 * i + 1;
    if (c + 1 < size && a[c + 1] > a[c]) c++; @@child
    if (a[i] >= a[c]) return; @@compare
    int t = a[i]; a[i] = a[c]; a[c] = t; @@swap
    i = c; @@swap
  }
}`,
python:`def heap_sort(a):
    for i in range(len(a) // 2 - 1, -1, -1): @@build
        sift_down(a, i, len(a)) @@build
    for end in range(len(a) - 1, 0, -1):
        a[0], a[end] = a[end], a[0] @@extract
        sift_down(a, 0, end) @@extract

def sift_down(a, i, size):
    while 2 * i + 1 < size:
        c = 2 * i + 1
        if c + 1 < size and a[c + 1] > a[c]: @@child
            c += 1 @@child
        if a[i] >= a[c]: @@compare
            return @@compare
        a[i], a[c] = a[c], a[i] @@swap
        i = c @@swap`,
cpp:`void siftDown(vector<int>& a, int i, int size) {
  while (2 * i + 1 < size) {
    int c = 2 * i + 1;
    if (c + 1 < size && a[c + 1] > a[c]) c++; @@child
    if (a[i] >= a[c]) return; @@compare
    swap(a[i], a[c]); @@swap
    i = c; @@swap
  }
}
void heapSort(vector<int>& a) {
  int n = a.size();
  for (int i = n / 2 - 1; i >= 0; i--) @@build
    siftDown(a, i, n); @@build
  for (int end = n - 1; end > 0; end--) {
    swap(a[0], a[end]); @@extract
    siftDown(a, 0, end); @@extract
  }
}`},
counting: {
pseudo:`lo = min(a); hi = max(a) @@range
count = zeros(hi - lo + 1) @@init
for x in a: count[x-lo]++ @@count
for i from 1: count[i] += count[i-1] @@prefix
for x in a, right to left:
  out[--count[x-lo]] = x @@place
copy out back into a @@copy`,
java:`static void countingSort(int[] a) {
  int lo = a[0], hi = a[0]; @@range
  for (int x : a) { lo = Math.min(lo, x); hi = Math.max(hi, x); } @@range
  int[] count = new int[hi - lo + 1], out = new int[a.length]; @@init
  for (int x : a) count[x - lo]++; @@count
  for (int i = 1; i < count.length; i++) count[i] += count[i - 1]; @@prefix
  for (int i = a.length - 1; i >= 0; i--)
    out[--count[a[i] - lo]] = a[i]; @@place
  System.arraycopy(out, 0, a, 0, a.length); @@copy
}`,
python:`def counting_sort(a):
    lo, hi = min(a), max(a) @@range
    count, out = [0] * (hi - lo + 1), [0] * len(a) @@init
    for x in a: @@count
        count[x - lo] += 1 @@count
    for i in range(1, len(count)): @@prefix
        count[i] += count[i - 1] @@prefix
    for x in reversed(a):
        count[x - lo] -= 1 @@place
        out[count[x - lo]] = x @@place
    a[:] = out @@copy`,
cpp:`void countingSort(vector<int>& a) {
  int lo = *min_element(a.begin(), a.end()); @@range
  int hi = *max_element(a.begin(), a.end()); @@range
  vector<int> count(hi - lo + 1), out(a.size()); @@init
  for (int x : a) count[x - lo]++; @@count
  for (size_t i = 1; i < count.size(); i++) count[i] += count[i - 1]; @@prefix
  for (int i = (int)a.size() - 1; i >= 0; i--)
    out[--count[a[i] - lo]] = a[i]; @@place
  a = out; @@copy
}`},
linear: {
pseudo:`for i from 0 to n-1
  if a[i] == target @@compare
    return i @@found
return -1 @@notfound`,
java:`static int linearSearch(int[] a, int target) {
  for (int i = 0; i < a.length; i++) {
    if (a[i] == target) @@compare
      return i; @@found
  }
  return -1; @@notfound
}`,
python:`def linear_search(a, target):
    for i in range(len(a)):
        if a[i] == target: @@compare
            return i @@found
    return -1 @@notfound`,
cpp:`int linearSearch(const vector<int>& a, int target) {
  for (int i = 0; i < (int)a.size(); i++) {
    if (a[i] == target) @@compare
      return i; @@found
  }
  return -1; @@notfound
}`},
binary: {
pseudo:`lo = 0; hi = n-1 @@init
while lo <= hi
  mid = (lo + hi) / 2 @@mid
  if a[mid] == target: return mid @@compare @@found
  if a[mid] < target: lo = mid+1 @@right
  else: hi = mid-1 @@left
return -1 @@notfound`,
java:`static int binarySearch(int[] a, int target) {
  int lo = 0, hi = a.length - 1; @@init
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2; @@mid
    if (a[mid] == target) return mid; @@compare @@found
    if (a[mid] < target) lo = mid + 1; @@right
    else hi = mid - 1; @@left
  }
  return -1; @@notfound
}`,
python:`def binary_search(a, target):
    lo, hi = 0, len(a) - 1 @@init
    while lo <= hi:
        mid = (lo + hi) // 2 @@mid
        if a[mid] == target: @@compare
            return mid @@found
        if a[mid] < target: @@right
            lo = mid + 1 @@right
        else: @@left
            hi = mid - 1 @@left
    return -1 @@notfound`,
cpp:`int binarySearch(const vector<int>& a, int target) {
  int lo = 0, hi = (int)a.size() - 1; @@init
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2; @@mid
    if (a[mid] == target) return mid; @@compare @@found
    if (a[mid] < target) lo = mid + 1; @@right
    else hi = mid - 1; @@left
  }
  return -1; @@notfound
}`}
};

// Turn a snippet into [{text, keys}] lines.
function parseCode(src){
  return src.split('\n').map(line => {
    const keys = [...line.matchAll(/@@(\w+)/g)].map(m => m[1]);
    return {text: line.replace(/\s*@@\w+/g, ''), keys};
  });
}
if (typeof module !== 'undefined') module.exports = {CODE, parseCode};
