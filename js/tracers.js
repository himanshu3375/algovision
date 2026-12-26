// Each tracer runs the real algorithm and records one snapshot per meaningful action.
function traceAlgorithm(algo, input, target){
  const a = input.slice(), steps = [], sorted = new Set(), n = a.length;
  let comps = 0, moves = 0, aux = null;
  const snap = (key, msg, hl = {}, vars = {}) => steps.push({
    a: a.slice(), key, msg, hl, vars, comps, moves, sorted: [...sorted],
    aux: aux && aux.map(r => ({label: r.label, values: r.values.slice(), active: r.active}))
  });
  const swap = (i, j) => { [a[i], a[j]] = [a[j], a[i]]; moves++; };
  const mark = (i, j, cls) => ({[i]: cls, [j]: cls});
  const all = () => { for (let i = 0; i < n; i++) sorted.add(i); };
  snap(null, 'Press Play, or use Next to go one step at a time.');

  const run = {
    bubble(){
      for (let i = 0; i < n - 1; i++){
        let swapped = false;
        snap('outer', `Pass ${i + 1}: the largest unsorted value will move to the end.`, {}, {i});
        for (let j = 0; j < n - i - 1; j++){
          comps++; const bigger = a[j] > a[j+1];
          snap('compare', `Is ${a[j]} > ${a[j+1]}? ${bigger ? 'Yes, so swap them.' : 'No, leave them.'}`, mark(j, j+1, 'compare'), {i, j});
          if (bigger){ swap(j, j+1); swapped = true; snap('swap', `Swapped: ${a[j]} now comes before ${a[j+1]}.`, mark(j, j+1, 'swap'), {i, j}); }
        }
        sorted.add(n - 1 - i);
        if (!swapped){ all(); snap('early', 'No swaps in this pass, so the array is already sorted.', {}, {i}); break; }
      }
    },
    selection(){
      for (let i = 0; i < n - 1; i++){
        let min = i;
        snap('outer', `Find the smallest value from index ${i} onward.`, {[i]: 'pivot'}, {i, min});
        for (let j = i + 1; j < n; j++){
          comps++;
          snap('compare', `Is ${a[j]} < current minimum ${a[min]}?`, {[min]: 'pivot', [j]: 'compare'}, {i, j, min});
          if (a[j] < a[min]){ min = j; snap('newmin', `New minimum: ${a[min]} at index ${min}.`, {[min]: 'pivot'}, {i, j, min}); }
        }
        const same = i === min; if (!same) swap(i, min); sorted.add(i);
        snap('swap', same ? `${a[i]} is already in place.` : `Swap the minimum ${a[i]} into index ${i}.`, mark(i, min, 'swap'), {i, min});
      }
    },
    insertion(){
      for (let i = 1; i < n; i++){
        const key = a[i]; let j = i - 1;
        aux = [{label: 'key', values: [key]}];
        snap('outer', `Take ${key} as the key and find its place on the left.`, {[i]: 'pivot'}, {i, j});
        while (j >= 0){
          comps++; const bigger = a[j] > key;
          snap('compare', `Is ${a[j]} > key ${key}? ${bigger ? 'Yes, shift it right.' : 'No, stop here.'}`, {[j]: 'compare'}, {i, j});
          if (!bigger) break;
          a[j+1] = a[j]; moves++; j--;
          snap('shift', `Shifted ${a[j+2]} one place right.`, {[j+2]: 'swap'}, {i, j});
        }
        a[j+1] = key; moves++;
        snap('place', `Place key ${key} at index ${j + 1}.`, {[j+1]: 'swap'}, {i, j});
      }
      aux = null;
    },
    merge(){
      const sort = (lo, hi) => {
        const range = {}; for (let x = lo; x <= hi; x++) range[x] = 'range';
        if (lo >= hi){ aux = null; snap('call', `One element (index ${lo}) is already sorted.`, range, {lo, hi}); return; }
        const mid = Math.floor((lo + hi) / 2);
        aux = null; snap('split', `Split indices ${lo}–${hi} at ${mid}.`, range, {lo, mid, hi});
        sort(lo, mid); sort(mid + 1, hi);
        const L = a.slice(lo, mid + 1), R = a.slice(mid + 1, hi + 1);
        let i = 0, j = 0, k = lo;
        const show = () => aux = [{label: 'L', values: L, active: i}, {label: 'R', values: R, active: j}];
        show(); snap('copy', `Copy both sorted halves of ${lo}–${hi} before merging.`, range, {lo, mid, hi});
        const put = (v, key, from) => { a[k] = v; moves++; show(); snap(key, `Write ${v} from ${from} to index ${k}.`, {...range, [k]: 'swap'}, {i, j, k}); k++; };
        while (i < L.length && j < R.length){
          comps++; show();
          snap('compare', `Compare L[${i}] = ${L[i]} with R[${j}] = ${R[j]}.`, {...range, [k]: 'compare'}, {i, j, k});
          if (L[i] <= R[j]) put(L[i++], 'takeL', 'L'); else put(R[j++], 'takeR', 'R');
        }
        while (i < L.length) put(L[i++], 'restL', 'L');
        while (j < R.length) put(R[j++], 'restR', 'R');
      };
      sort(0, n - 1); aux = null;
    },
    quick(){
      const sort = (lo, hi) => {
        if (lo >= hi){ if (lo === hi){ sorted.add(lo); snap('call', `Index ${lo} is alone, so it is in place.`, {}, {lo, hi}); } return; }
        const p = a[hi]; let i = lo;
        snap('pivot', `Pivot is ${p} (last item of ${lo}–${hi}).`, {[hi]: 'pivot'}, {lo, hi, i});
        for (let j = lo; j < hi; j++){
          comps++;
          snap('compare', `Is ${a[j]} < pivot ${p}?`, {[hi]: 'pivot', [j]: 'compare'}, {i, j});
          if (a[j] < p){ swap(i, j); snap('swap', `Yes: move ${a[i]} into the smaller side at index ${i}.`, {[hi]: 'pivot', ...mark(i, j, 'swap')}, {i, j}); i++; }
        }
        swap(i, hi); sorted.add(i);
        snap('place', `Pivot ${p} moves to index ${i}, its final position.`, mark(i, hi, 'swap'), {i, lo, hi});
        snap('recurse', `Now sort each side of index ${i}.`, {}, {lo, p: i, hi});
        sort(lo, i - 1); sort(i + 1, hi);
      };
      sort(0, n - 1);
    },
    heap(){
      const sift = (i, size) => {
        while (2*i + 1 < size){
          let c = 2*i + 1;
          if (c + 1 < size){ comps++; const right = a[c+1] > a[c]; if (right) c++;
            snap('child', `Larger child of index ${i} is ${a[c]}.`, {[i]: 'pivot', [c]: 'compare'}, {i, child: c, size}); }
          comps++; const ok = a[i] >= a[c];
          snap('compare', `Is parent ${a[i]} >= child ${a[c]}? ${ok ? 'Yes, heap order holds.' : 'No, swap.'}`, {[i]: 'pivot', [c]: 'compare'}, {i, child: c, size});
          if (ok) return;
          swap(i, c); snap('swap', `Swapped parent and child.`, mark(i, c, 'swap'), {i, child: c, size}); i = c;
        }
      };
      for (let i = Math.floor(n/2) - 1; i >= 0; i--){ snap('build', `Build max-heap: sift down index ${i}.`, {[i]: 'pivot'}, {i}); sift(i, n); }
      for (let end = n - 1; end > 0; end--){
        swap(0, end); sorted.add(end);
        snap('extract', `Move the maximum ${a[end]} to index ${end}.`, mark(0, end, 'swap'), {end});
        sift(0, end);
      }
    },
    counting(){
      const lo = Math.min(...a), hi = Math.max(...a);
      snap('range', `Values range from ${lo} to ${hi}.`, {}, {lo, hi});
      const count = Array(hi - lo + 1).fill(0), out = Array(n).fill('');
      const labels = count.map((_, i) => i + lo);
      const show = (ci, oi) => aux = [{label: 'value', values: labels, active: ci}, {label: 'count', values: count, active: ci}, {label: 'out', values: out, active: oi}];
      show(); snap('init', `Create ${count.length} counters, all zero.`);
      for (let i = 0; i < n; i++){ const c = a[i] - lo; count[c]++; show(c); snap('count', `Count ${a[i]}.`, {[i]: 'compare'}, {i}); }
      for (let i = 1; i < count.length; i++){ count[i] += count[i-1]; show(i); snap('prefix', `${count[i]} items are <= ${i + lo}.`, {}, {i}); }
      for (let i = n - 1; i >= 0; i--){ const c = a[i] - lo, pos = --count[c]; out[pos] = a[i]; moves++; show(c, pos); snap('place', `Put ${a[i]} at out[${pos}].`, {[i]: 'compare'}, {i, pos}); }
      for (let i = 0; i < n; i++) a[i] = out[i];
      moves += n; all(); show(); snap('copy', 'Copy the output back into the array.');
    },
    linear(){
      for (let i = 0; i < n; i++){
        comps++;
        snap('compare', `Is a[${i}] = ${a[i]} equal to ${target}?`, {[i]: 'compare'}, {i, target});
        if (a[i] === target){ snap('found', `Found ${target} at index ${i}.`, {[i]: 'found'}, {i, target}); return; }
      }
      snap('notfound', `${target} is not in the array.`, {}, {target});
    },
    binary(){
      let lo = 0, hi = n - 1;
      const window = extra => { const h = {}; for (let x = 0; x < n; x++) if (x < lo || x > hi) h[x] = 'out'; return {...h, ...extra}; };
      snap('init', `Search the whole sorted array for ${target}.`, {}, {lo, hi, target});
      while (lo <= hi){
        const mid = Math.floor((lo + hi) / 2);
        snap('mid', `Middle index of ${lo}–${hi} is ${mid}.`, window({[mid]: 'pivot'}), {lo, mid, hi});
        comps++;
        snap('compare', `Compare a[${mid}] = ${a[mid]} with ${target}.`, window({[mid]: 'compare'}), {lo, mid, hi});
        if (a[mid] === target){ snap('found', `Found ${target} at index ${mid}.`, window({[mid]: 'found'}), {mid}); return; }
        if (a[mid] < target){ lo = mid + 1; snap('right', `${a[mid]} is too small: keep the right half.`, window(), {lo, hi}); }
        else { hi = mid - 1; snap('left', `${a[mid]} is too big: keep the left half.`, window(), {lo, hi}); }
      }
      snap('notfound', `${target} is not in the array.`, window(), {lo, hi});
    }
  };
  run[algo]();
  if (algo !== 'linear' && algo !== 'binary'){ aux = algo === 'counting' ? aux : null; all(); snap(null, 'Sorted!'); }
  return steps;
}
if (typeof module !== 'undefined') module.exports = {traceAlgorithm};
