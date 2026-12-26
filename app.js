'use strict';
// ---------- THEME ----------
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
function applyTheme(t){
  root.setAttribute('data-theme', t);
  themeToggle.textContent = t === 'light' ? '☀️' : '🌙';
  try{ localStorage.setItem('av-theme', t); }catch(e){}
}
let savedTheme = 'dark';
try{ savedTheme = localStorage.getItem('av-theme') || 'dark'; }catch(e){}
applyTheme(savedTheme);
themeToggle.addEventListener('click', ()=>{
  applyTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
});


// ---------- NAV (the URL hash keeps the page, so Back and bookmarks work) ----------
const sections = ['home','algorithms','details','visualizer','quiz','about'];
function go(page, algo){
  const hash = '#' + page + (algo ? '/' + algo : '');
  if (location.hash === hash) route(); else location.hash = hash;
}
function route(){
  let [page, algo] = location.hash.slice(1).split('/');
  if (!sections.includes(page)) page = 'home';
  pause();
  sections.forEach(s => document.getElementById(s).style.display = s === page ? '' : 'none');
  document.querySelectorAll('.navlinks a, .mobilemenu a').forEach(a => a.classList.toggle('active', a.dataset.go === page));
  document.getElementById('mobileMenu').classList.remove('open');
  if (page === 'details') renderDetails(DETAILS[algo] ? algo : currentDetail);
  if (page === 'visualizer' && DETAILS[algo] && algo !== algoSelect.value){ algoSelect.value = algo; loadAlgo(); }
  window.scrollTo(0, 0);
}
document.querySelectorAll('button[data-go]').forEach(el => el.addEventListener('click', () => go(el.dataset.go)));
document.getElementById('hamburgerBtn').addEventListener('click', () => document.getElementById('mobileMenu').classList.toggle('open'));

// ---------- PROGRESS (localStorage) ----------
function loadProgress(){
  try{ return JSON.parse(localStorage.getItem('av-progress')) || {algos:[], quizBest:null}; }
  catch(e){ return {algos:[], quizBest:null}; }
}
function saveProgress(p){ try{ localStorage.setItem('av-progress', JSON.stringify(p)); }catch(e){} }
function renderProgress(){
  const p = loadProgress();
  document.getElementById('statAlgos').textContent = p.algos.length;
  document.getElementById('statQuiz').textContent = p.quizBest===null ? '—' : p.quizBest+' / 10';
  document.getElementById('statLast').textContent = p.algos.length ? p.algos[p.algos.length-1] : 'None yet';
}
function markAlgoExplored(name){
  const p = loadProgress();
  p.algos = p.algos.filter(a=>a!==name);
  p.algos.push(name);
  saveProgress(p);
  renderProgress();
}
function markQuizScore(score){
  const p = loadProgress();
  if(p.quizBest===null || score>p.quizBest) p.quizBest = score;
  saveProgress(p);
  renderProgress();
}
renderProgress();


// ---------- ALGORITHMS CATALOG ----------
const ALGORITHMS = [
  {id:'linear', name:'Linear Search', cat:'Searching', diff:'Beginner', time:'O(n)', space:'O(1)', desc:'Checks each element in order until the target turns up.'},
  {id:'binary', name:'Binary Search', cat:'Searching', diff:'Beginner', time:'O(log n)', space:'O(1)', desc:'Repeatedly halves a sorted array to close in on the target.'},
  {id:'bubble', name:'Bubble Sort', cat:'Sorting', diff:'Beginner', time:'O(n²)', space:'O(1)', desc:'Repeatedly swaps adjacent elements that are out of order.'},
  {id:'selection', name:'Selection Sort', cat:'Sorting', diff:'Beginner', time:'O(n²)', space:'O(1)', desc:'Picks the smallest remaining element on every pass.'},
  {id:'insertion', name:'Insertion Sort', cat:'Sorting', diff:'Beginner', time:'O(n²)', space:'O(1)', desc:'Builds up a sorted section one element at a time.'},
  {id:'merge', name:'Merge Sort', cat:'Sorting', diff:'Intermediate', time:'O(n log n)', space:'O(n)', desc:'Splits the array in half, sorts each half, then merges.'},
  {id:'quick', name:'Quick Sort', cat:'Sorting', diff:'Intermediate', time:'O(n log n)', space:'O(log n)', desc:'Partitions around a pivot and recurses on each side.'},
  {id:'heap', name:'Heap Sort', cat:'Sorting', diff:'Intermediate', time:'O(n log n)', space:'O(1)', desc:'Builds a max-heap, then repeatedly removes the largest value.'},
  {id:'counting', name:'Counting Sort', cat:'Sorting', diff:'Intermediate', time:'O(n+k)', space:'O(n+k)', desc:'Counts each value instead of comparing elements.'},
  {id:'bfs', name:'Breadth-First Search', cat:'Graph', diff:'Intermediate', time:'O(V+E)', space:'O(V)', desc:'Explores a graph level by level using a queue.'},
  {id:'dfs', name:'Depth-First Search', cat:'Graph', diff:'Intermediate', time:'O(V+E)', space:'O(V)', desc:'Explores a graph by diving deep before backtracking.'},
  {id:'dijkstra', name:"Dijkstra's Algorithm", cat:'Graph', diff:'Advanced', time:'O(E log V)', space:'O(V)', desc:'Finds shortest paths from a source using a priority queue.'},
];
let activeCat = 'All', activeDiff = 'All';
const catChips = document.getElementById('catChips');
const diffChips = document.getElementById('diffChips');
['All','Sorting','Searching','Graph'].forEach(c=>{
  const el = document.createElement('button'); el.className='chip'+(c==='All'?' active':''); el.textContent=c;
  el.addEventListener('click',()=>{ activeCat=c; [...catChips.children].forEach(x=>x.classList.toggle('active',x===el)); renderCatalog(); });
  catChips.appendChild(el);
});
['All','Beginner','Intermediate','Advanced'].forEach(d=>{
  const el = document.createElement('button'); el.className='chip'+(d==='All'?' active':''); el.textContent=d;
  el.addEventListener('click',()=>{ activeDiff=d; [...diffChips.children].forEach(x=>x.classList.toggle('active',x===el)); renderCatalog(); });
  diffChips.appendChild(el);
});
document.getElementById('algoSearch').addEventListener('input', renderCatalog);
function renderCatalog(){
  const q = document.getElementById('algoSearch').value.trim().toLowerCase();
  const grid = document.getElementById('algoGrid');
  grid.innerHTML = '';
  ALGORITHMS.filter(a=>
    (activeCat==='All'||a.cat===activeCat) &&
    (activeDiff==='All'||a.diff===activeDiff) &&
    (!q || a.name.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q))
  ).forEach(a=>{
    const card = document.createElement('div'); card.className='algo-card';
    card.innerHTML = `<span class="algo-tag">${a.cat}</span><h3>${a.name}</h3><p>${a.desc}</p>
      <div class="algo-meta"><span>Difficulty <b>${a.diff}</b></span><span>Time <b>${a.time}</b></span><span>Space <b>${a.space}</b></span></div>`;
    const btn = document.createElement('button'); btn.className='btn btn-primary btn-sm';
    btn.textContent = 'Visualize';
    btn.addEventListener('click', ()=>go('visualizer', a.id));
    const row = document.createElement('div'); row.className='row';
    const dbtn = document.createElement('button'); dbtn.className='link-btn'; dbtn.textContent='Learn';
    dbtn.addEventListener('click', ()=>go('details', a.id));
    row.append(btn, dbtn);
    card.appendChild(row);
    grid.appendChild(card);
  });
  if(!grid.children.length){ grid.innerHTML = '<p style="color:var(--sub)">No algorithms match those filters.</p>'; }
}
renderCatalog();


// ---------- SHARED ----------
const $ = id => document.getElementById(id);
const algoSelect = $('algoSelect'), sizeSlider = $('sizeSlider'), speedSlider = $('speedSlider');
const stage = $('stage'), graphStageEl = $('graphStage'), targetInput = $('targetInput'), startNodeSelect = $('startNodeSelect');
const LANGS = {pseudo:'Pseudocode', java:'Java', python:'Python', cpp:'C++'};
const isGraph = id => id in GRAPH_PSEUDO;
const isSearch = id => id === 'linear' || id === 'binary';
let data = [], steps = [], stepIndex = 0, timer = null, lang = 'pseudo';
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const codeHTML = src => parseCode(src).map(l => `<li data-keys="${l.keys.join(' ')}">${esc(l.text) || ' '}</li>`).join('');

const GRAPH = {
  nodes: [
    {id:'A', x:70, y:70}, {id:'B', x:210, y:40}, {id:'C', x:360, y:60}, {id:'D', x:520, y:50},
    {id:'E', x:140, y:190}, {id:'F', x:310, y:190}, {id:'G', x:470, y:190}, {id:'H', x:590, y:140},
    {id:'I', x:230, y:290}
  ],
  edges: [
    {a:'A',b:'B',w:4}, {a:'A',b:'E',w:2}, {a:'B',b:'C',w:5}, {a:'B',b:'F',w:3},
    {a:'C',b:'D',w:2}, {a:'C',b:'G',w:6}, {a:'D',b:'H',w:3}, {a:'E',b:'F',w:4},
    {a:'F',b:'G',w:2}, {a:'G',b:'H',w:4}, {a:'F',b:'I',w:6}, {a:'E',b:'I',w:5}
  ]
};
const ADJ = {};
GRAPH.nodes.forEach(n=>ADJ[n.id]=[]);
GRAPH.edges.forEach(e=>{ ADJ[e.a].push({to:e.b,w:e.w}); ADJ[e.b].push({to:e.a,w:e.w}); });

function buildGraphSVG(){
  const ns = 'http://www.w3.org/2000/svg';
  graphStageEl.innerHTML = '';
  GRAPH.edges.forEach(e=>{
    const n1 = GRAPH.nodes.find(n=>n.id===e.a), n2 = GRAPH.nodes.find(n=>n.id===e.b);
    const line = document.createElementNS(ns,'line');
    line.setAttribute('id', `gedge-${e.a}-${e.b}`);
    line.setAttribute('x1', n1.x); line.setAttribute('y1', n1.y);
    line.setAttribute('x2', n2.x); line.setAttribute('y2', n2.y);
    line.setAttribute('class','gedge-line');
    graphStageEl.appendChild(line);
    const wt = document.createElementNS(ns,'text');
    wt.setAttribute('x', (n1.x+n2.x)/2); wt.setAttribute('y', (n1.y+n2.y)/2 - 6);
    wt.setAttribute('class','gedge-weight'); wt.textContent = e.w;
    graphStageEl.appendChild(wt);
  });
  GRAPH.nodes.forEach(n=>{
    const circle = document.createElementNS(ns,'circle');
    circle.setAttribute('id', `gnode-${n.id}`);
    circle.setAttribute('cx', n.x); circle.setAttribute('cy', n.y); circle.setAttribute('r', 20);
    circle.setAttribute('class','gnode-circle');
    graphStageEl.appendChild(circle);
    const label = document.createElementNS(ns,'text');
    label.setAttribute('x', n.x); label.setAttribute('y', n.y);
    label.setAttribute('class','gnode-label'); label.textContent = n.id;
    graphStageEl.appendChild(label);
    const dist = document.createElementNS(ns,'text');
    dist.setAttribute('id', `gdist-${n.id}`);
    dist.setAttribute('x', n.x); dist.setAttribute('y', n.y+34);
    dist.setAttribute('class','gdist-label'); dist.style.display='none';
    graphStageEl.appendChild(dist);
  });
}
/*start*/startNodeSelect.innerHTML = GRAPH.nodes.map(n=>`<option value="${n.id}">${n.id}</option>`).join('');
buildGraphSVG();

function bfsSteps(start){
  const out=[]; const visited=new Set([start]); const queue=[start]; const order=[];
  out.push({current:null, visited:[], frontier:queue.slice(), activeEdge:null, dist:null, msg:`Start BFS at ${start}`});
  while(queue.length){
    const node = queue.shift();
    out.push({current:node, visited:order.slice(), frontier:queue.slice(), activeEdge:null, dist:null, msg:`Visiting ${node}`});
    order.push(node);
    ADJ[node].map(x=>x.to).sort().forEach(nb=>{
      if(!visited.has(nb)){
        visited.add(nb); queue.push(nb);
        out.push({current:node, visited:order.slice(), frontier:queue.slice(), activeEdge:{a:node,b:nb}, dist:null, msg:`Discovered ${nb} from ${node}`});
      }
    });
  }
  out.push({current:null, visited:order.slice(), frontier:[], activeEdge:null, dist:null, msg:`BFS order: ${order.join(' \u2192 ')}`});
  return out;
}
function dfsSteps(start){
  const out=[]; const visited=new Set(); const stack=[start]; const order=[];
  out.push({current:null, visited:[], frontier:stack.slice(), activeEdge:null, dist:null, msg:`Start DFS at ${start}`});
  while(stack.length){
    const node = stack.pop();
    if(visited.has(node)) continue;
    visited.add(node);
    out.push({current:node, visited:order.slice(), frontier:stack.slice(), activeEdge:null, dist:null, msg:`Visiting ${node}`});
    order.push(node);
    ADJ[node].map(x=>x.to).sort().reverse().forEach(nb=>{
      if(!visited.has(nb)){
        stack.push(nb);
        out.push({current:node, visited:order.slice(), frontier:stack.slice(), activeEdge:{a:node,b:nb}, dist:null, msg:`Pushed ${nb}`});
      }
    });
  }
  out.push({current:null, visited:order.slice(), frontier:[], activeEdge:null, dist:null, msg:`DFS order: ${order.join(' \u2192 ')}`});
  return out;
}
function dijkstraSteps(start){
  const out=[]; const dist={}; GRAPH.nodes.forEach(n=>dist[n.id]=Infinity); dist[start]=0;
  const visited=new Set(); const order=[];
  out.push({current:null, visited:[], frontier:[], activeEdge:null, dist:{...dist}, msg:`Start Dijkstra at ${start}`});
  while(visited.size < GRAPH.nodes.length){
    let u=null, best=Infinity;
    GRAPH.nodes.forEach(n=>{ if(!visited.has(n.id) && dist[n.id]<best){ best=dist[n.id]; u=n.id; } });
    if(u===null) break;
    visited.add(u); order.push(u);
    out.push({current:u, visited:order.slice(), frontier:[], activeEdge:null, dist:{...dist}, msg:`Visiting ${u} (distance ${dist[u]})`});
    ADJ[u].forEach(({to,w})=>{
      if(!visited.has(to) && dist[u]+w < dist[to]){
        dist[to] = dist[u]+w;
        out.push({current:u, visited:order.slice(), frontier:[], activeEdge:{a:u,b:to}, dist:{...dist}, msg:`Relax ${u}\u2192${to}: distance ${dist[to]}`});
      }
    });
  }
  out.push({current:null, visited:order.slice(), frontier:[], activeEdge:null, dist:{...dist}, msg:`Dijkstra complete from ${start}`});
  return out;
}
function buildGraphSteps(algo, start){
  const tag = list => list.map((s,i)=>({...s, key: i===0 ? 'start' : i===list.length-1 ? 'done' : !s.activeEdge ? 'visit' : 'edge'}));
  if(algo==='bfs') return tag(bfsSteps(start));
  if(algo==='dfs') return tag(dfsSteps(start));
  if(algo==='dijkstra') return tag(dijkstraSteps(start));
  return [];
}

function renderGraphStep(){
  const step = steps[stepIndex];
  GRAPH.nodes.forEach(n=>{
    const circle = document.getElementById('gnode-'+n.id);
    if(!circle) return;
    circle.classList.remove('current','visited','frontier');
    if(step.current===n.id) circle.classList.add('current');
    else if(step.visited && step.visited.includes(n.id)) circle.classList.add('visited');
    else if(step.frontier && step.frontier.includes(n.id)) circle.classList.add('frontier');
    const distEl = document.getElementById('gdist-'+n.id);
    if(distEl){
      const dv = step.dist ? step.dist[n.id] : null;
      if(dv!=null && dv<Infinity){ distEl.textContent = dv; distEl.style.display=''; }
      else distEl.style.display='none';
    }
  });
  GRAPH.edges.forEach(e=>{
    const line = document.getElementById(`gedge-${e.a}-${e.b}`);
    if(!line) return;
    const active = step.activeEdge && ((step.activeEdge.a===e.a&&step.activeEdge.b===e.b)||(step.activeEdge.a===e.b&&step.activeEdge.b===e.a));
    line.classList.toggle('active', !!active);
  });
}

// ---------- PLAYER ----------
['Sorting','Searching','Graph'].forEach(group => {
  const og = document.createElement('optgroup'); og.label = group;
  ALGORITHMS.filter(a => a.cat === group).forEach(a => og.appendChild(new Option(a.name, a.id)));
  algoSelect.appendChild(og);
});
algoSelect.value = 'bubble';

function message(text, bad){ $('inputMsg').textContent = text || ''; $('inputMsg').classList.toggle('bad', !!bad); }
function randomData(n){ return Array.from({length:n}, () => 5 + Math.floor(Math.random() * 95)); }

function loadAlgo(keepData){
  const id = algoSelect.value, graph = isGraph(id);
  stage.style.display = graph ? 'none' : '';
  graphStageEl.style.display = graph ? 'block' : 'none';
  ['sizeCtrlGroup','customForm','randomizeBtn'].forEach(x => $(x).style.display = graph ? 'none' : '');
  $('graphCtrlGroup').style.display = graph ? 'flex' : 'none';
  $('targetRow').style.display = isSearch(id) ? 'flex' : 'none';
  message('');
  if (!graph){
    if (!keepData || !data.length) data = randomData(+sizeSlider.value);
    if (id === 'counting' && Math.max(...data) - Math.min(...data) > 100) data = randomData(+sizeSlider.value);
    if (id === 'binary'){ data = data.slice().sort((x,y) => x - y); message('Binary Search needs sorted data, so the array is shown in order.'); }
    if (isSearch(id)) targetInput.value = data[Math.floor(Math.random() * data.length)];
  }
  $('langTabs').innerHTML = '';
  Object.keys(graph ? {pseudo:1} : LANGS).forEach(k => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = LANGS[k]; b.dataset.lang = k;
    b.addEventListener('click', () => { lang = k; showCode(); render(); });
    $('langTabs').appendChild(b);
  });
  showCode();
  regenerate();
}
function showCode(){
  const id = algoSelect.value, l = isGraph(id) ? 'pseudo' : lang;
  [...$('langTabs').children].forEach(b => b.classList.toggle('active', b.dataset.lang === l));
  $('codeLines').innerHTML = codeHTML(isGraph(id) ? GRAPH_PSEUDO[id] : CODE[id][l]);
}
function regenerate(){
  pause();
  const id = algoSelect.value;
  if (isSearch(id) && !/^-?\d+$/.test(targetInput.value.trim())){
    message('Enter a whole number as the target.', true); steps = []; 
  } else {
    steps = isGraph(id) ? buildGraphSteps(id, startNodeSelect.value) : traceAlgorithm(id, data, Number(targetInput.value));
  }
  stepIndex = 0;
  $('scrubber').max = Math.max(steps.length - 1, 0);
  render();
}

function renderBars(step){
  const lo = Math.min(0, ...data), span = Math.max(...data, 1) - lo;
  const dense = step.a.length > 24;
  stage.classList.toggle('dense', dense);
  // In Merge Sort, i and j index the L and R copies, not the main array.
  const PTR = algoSelect.value === 'merge' ? ['k','lo','mid','hi'] : ['i','j','k','lo','mid','hi','min','end','child'];
  stage.innerHTML = step.a.map((v, i) => {
    const cls = step.hl[i] || (step.sorted.includes(i) ? 'sorted' : '');
    const ptr = PTR.filter(p => step.vars[p] === i).join(' ');
    return `<div class="col"><div class="track"><div class="bar ${cls}" style="height:${8 + (v - lo) / span * 82}%"><span class="val">${v}</span></div></div><span class="idx">${i}</span><span class="ptr">${ptr}</span></div>`;
  }).join('');
  $('auxArea').innerHTML = (step.aux || []).map(r =>
    `<div class="aux"><span class="aux-label">${r.label}</span>${r.values.map((v, i) => `<span class="cell${i === r.active ? ' on' : ''}">${v}</span>`).join('')}</div>`).join('');
}

function renderGraphExtras(step){
  const waiting = step.frontier || [];
  $('auxArea').innerHTML = algoSelect.value === 'dijkstra' ? '' :
    `<div class="aux"><span class="aux-label">${algoSelect.value === 'bfs' ? 'queue' : 'stack'}</span>${waiting.map(x => `<span class="cell">${x}</span>`).join('') || '<span class="aux-label">empty</span>'}</div>`;
}

function render(){
  const id = algoSelect.value, step = steps[stepIndex];
  $('stepCount').textContent = stepIndex;
  $('stepTotal').textContent = Math.max(steps.length - 1, 0);
  $('scrubber').value = stepIndex;
  $('prevBtn').disabled = stepIndex === 0;
  $('stepBtn').disabled = stepIndex >= steps.length - 1;
  $('startBtn').disabled = steps.length < 2;
  if (!step){ stage.innerHTML = ''; $('auxArea').innerHTML = ''; $('statusText').textContent = ''; $('varRow').innerHTML = ''; return; }
  $('statusText').textContent = step.msg;
  if (isGraph(id)){
    renderGraphStep(); renderGraphExtras(step);
    $('compLabel').textContent = 'Visited'; $('swapLabel').textContent = 'Waiting';
    const seen = new Set(step.visited); if (step.current) seen.add(step.current);
    $('compCount').textContent = seen.size; $('swapCount').textContent = new Set(step.frontier.filter(x => !seen.has(x))).size;
    $('varRow').innerHTML = step.current ? `<span class="var">node = <b>${step.current}</b></span>` : '';
  } else {
    renderBars(step);
    $('compLabel').textContent = 'Comparisons';
    $('swapLabel').textContent = ['merge','counting','insertion'].includes(id) ? 'Writes' : 'Swaps';
    $('compCount').textContent = step.comps; $('swapCount').textContent = step.moves;
    $('varRow').innerHTML = Object.entries(step.vars).map(([k,v]) => `<span class="var">${k} = <b>${v}</b></span>`).join('');
  }
  let first = null;
  $('codeLines').querySelectorAll('li').forEach(li => {
    const on = !!step.key && li.dataset.keys.split(' ').includes(step.key);
    li.classList.toggle('on', on); if (on && !first) first = li;
  });
  const box = $('codeLines');
  if (first && (first.offsetTop < box.scrollTop || first.offsetTop > box.scrollTop + box.clientHeight - 24)) box.scrollTop = first.offsetTop - box.clientHeight / 3;
}

function pause(){ clearTimeout(timer); timer = null; }
function seek(i){ stepIndex = Math.max(0, Math.min(i, steps.length - 1)); render(); }
function explored(){ markAlgoExplored(ALGORITHMS.find(a => a.id === algoSelect.value).name); }
function tick(){
  seek(stepIndex + 1);
  timer = stepIndex < steps.length - 1 ? setTimeout(tick, delay()) : null;
}
function delay(){ return Math.round(1500 * Math.pow(0.965, speedSlider.value)); } // about 1.4 s down to 40 ms

$('startBtn').addEventListener('click', () => {
  if (timer || steps.length < 2) return;
  if (stepIndex >= steps.length - 1) stepIndex = 0;
  explored(); tick();
});
$('pauseBtn').addEventListener('click', pause);
$('stepBtn').addEventListener('click', () => { pause(); if (stepIndex === 0) explored(); seek(stepIndex + 1); });
$('prevBtn').addEventListener('click', () => { pause(); seek(stepIndex - 1); });
$('resetBtn').addEventListener('click', () => { pause(); seek(0); });
$('scrubber').addEventListener('input', e => { pause(); seek(+e.target.value); });
$('randomizeBtn').addEventListener('click', () => loadAlgo());
sizeSlider.addEventListener('change', () => loadAlgo());
algoSelect.addEventListener('change', () => go('visualizer', algoSelect.value));
targetInput.addEventListener('input', () => { message(''); regenerate(); });
startNodeSelect.addEventListener('change', regenerate);
$('customForm').addEventListener('submit', e => {
  e.preventDefault();
  const parts = $('customInput').value.split(/[\s,]+/).filter(Boolean), id = algoSelect.value;
  const nums = parts.map(Number);
  if (parts.length < 2 || parts.length > 40) return message('Enter between 2 and 40 numbers, separated by commas or spaces.', true);
  if (!parts.every(p => /^-?\d+$/.test(p)) || nums.some(v => v < -999 || v > 999)) return message('Use whole numbers from -999 to 999.', true);
  if (id === 'counting' && Math.max(...nums) - Math.min(...nums) > 100) return message('For Counting Sort, keep the largest and smallest values within 100 of each other.', true);
  data = nums; loadAlgo(true);
});

// ---------- LEARN ----------
let currentDetail = 'bubble', learnLang = 'java';
function buildSidebar(){
  const sb = $('detailsSidebar');
  ['Sorting','Searching','Graph'].forEach(group => {
    const lbl = document.createElement('div'); lbl.className = 'sidebar-label'; lbl.textContent = group; sb.appendChild(lbl);
    ALGORITHMS.filter(a => a.cat === group).forEach(a => {
      const item = document.createElement('button'); item.className = 'sidebar-item'; item.dataset.id = a.id; item.textContent = a.name;
      item.addEventListener('click', () => go('details', a.id)); sb.appendChild(item);
    });
  });
}
function compareHTML(){
  const sample = [42,7,93,18,65,3,77,29,54,11,88,36,61,24,70,15];
  const rows = ALGORITHMS.filter(a => a.cat === 'Sorting').map(a => { const e = traceAlgorithm(a.id, sample).at(-1); return {a, comps:e.comps, moves:e.moves}; });
  const max = Math.max(...rows.flatMap(r => [r.comps, r.moves]));
  const bar = (v, c) => `<div class="cbar"><i class="${c}" style="width:${v / max * 85}%"></i><span>${v}</span></div>`;
  return `<h4>Compare the sorting algorithms</h4>
    <p class="sub">Measured on the same 16 numbers: <span class="key k1">comparisons</span> <span class="key k2">swaps or writes</span></p>
    <div class="compare-chart">${rows.map(r => `<div class="crow${r.a.id === currentDetail ? ' me' : ''}"><span>${r.a.name}</span><div>${bar(r.comps,'k1')}${bar(r.moves,'k2')}</div></div>`).join('')}</div>`;
}
function growthHTML(){
  const fns = [['O(log n)', n => Math.log2(n)], ['O(n)', n => n], ['O(n log n)', n => n * Math.log2(n)], ['O(n²)', n => n * n]];
  const max = 32 * 32;
  // square-root vertical scale keeps the slower-growing curves visible
  const y = v => 190 - Math.sqrt(v / max) * 175;
  return `<h4>How complexity grows</h4><svg class="growth" viewBox="0 0 420 220" role="img" aria-label="Growth of common complexities for n from 2 to 32">
    <line x1="30" y1="190" x2="330" y2="190"/><line x1="30" y1="10" x2="30" y2="190"/>
    ${fns.map(([name, f], i) => { const pts = []; for (let n = 2; n <= 32; n++) pts.push(`${30 + (n - 2) * 10},${y(f(n)).toFixed(1)}`);
      return `<polyline class="g${i}" points="${pts.join(' ')}"/><text x="338" y="${y(f(32)) + 4}">${name}</text>`; }).join('')}
    <text x="30" y="208">n = 2</text><text x="298" y="208">n = 32</text></svg>
    <p class="sub">Vertical axis uses a square-root scale so that small values stay visible.</p>`;
}
function renderDetails(id){
  currentDetail = id;
  const d = DETAILS[id], [why, how, uses] = MORE[id];
  document.querySelectorAll('.sidebar-item').forEach(el => el.classList.toggle('active', el.dataset.id === id));
  const list = (arr, tag = 'ul') => `<${tag}>${arr.map(x => `<li>${x}</li>`).join('')}</${tag}>`;
  const codeBlock = CODE[id]
    ? `<h4>Pseudocode</h4><ol class="code-lines plain">${codeHTML(CODE[id].pseudo)}</ol>
       <h4>Working code</h4><div class="chip-row" id="learnTabs">${['java','python','cpp'].map(k => `<button class="chip${k === learnLang ? ' active' : ''}" data-lang="${k}">${LANGS[k]}</button>`).join('')}</div>
       <ol class="code-lines plain">${codeHTML(CODE[id][learnLang])}</ol>`
    : `<h4>Pseudocode</h4><div class="code-block">${esc(d.pseudo)}</div>`;
  $('detailsContent').innerHTML = `<h3>${d.name}</h3><p class="sub">${d.explain}</p>
    <h4>Why use it</h4><p class="sub">${why}</p>
    <h4>How it works, step by step</h4>${list(how, 'ol')}
    <h4>Everyday picture</h4><p class="sub">${d.example}</p>
    <h4>Real-world applications</h4>${list(uses)}
    ${codeBlock}
    <h4>Complexity</h4><table class="complexity-table">${[['Best case',d.c.best],['Average case',d.c.avg],['Worst case',d.c.worst],['Extra space',d.c.space]].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>
    <h4>Advantages</h4>${list(d.pros)}<h4>Limitations</h4>${list(d.cons)}
    <button class="tryit-btn" id="tryItBtn">Try it Yourself »</button>
    ${d.group === 'Sorting' ? compareHTML() : ''}${growthHTML()}`;
  $('tryItBtn').addEventListener('click', () => go('visualizer', id));
  document.querySelectorAll('#learnTabs button').forEach(b => b.addEventListener('click', () => { learnLang = b.dataset.lang; renderDetails(id); }));
}

// ---------- QUIZ ----------
const QUIZ = [
  {q:'What is the time complexity of Binary Search?', opts:['O(n)','O(log n)','O(n log n)','O(1)'], a:1},
  {q:'Which data structure uses LIFO order?', opts:['Queue','Stack','Linked List','Array'], a:1},
  {q:'Which sort has the best worst-case time complexity?', opts:['Bubble Sort','Selection Sort','Merge Sort','Insertion Sort'], a:2},
  {q:'What does BFS use to track which node to visit next?', opts:['Stack','Queue','Priority Queue','Array'], a:1},
  {q:'What is the space complexity of Bubble Sort?', opts:['O(1)','O(n)','O(n log n)','O(n²)'], a:0},
  {q:'Which structure connects nodes using pointers instead of indices?', opts:['Array','Linked List','Hash Map','Matrix'], a:1},
  {q:'Binary Search requires the input array to be…', opts:['Reversed','Sorted','Unique values only','A perfect square length'], a:1},
  {q:'What does DFS use, conceptually, to explore a graph?', opts:['A queue','A stack (or recursion)', 'A hash map','A sorted array'], a:1},
  {q:'Which algorithm finds shortest paths in a weighted graph?', opts:["Dijkstra's Algorithm",'Binary Search','Bubble Sort','DFS'], a:0},
  {q:'Quick Sort\u2019s average-case time complexity is…', opts:['O(n²)','O(n)','O(n log n)','O(log n)'], a:2},
];
let quizIdx = 0, quizScore = 0, quizAnswered = false;
const quizPanel = document.getElementById('quizPanel');

function renderQuiz(){
  if(quizIdx >= QUIZ.length){
    quizPanel.innerHTML = `<div class="quiz-result">
        <div style="color:var(--sub)">Quiz complete</div>
        <div class="score">${quizScore} / ${QUIZ.length}</div>
        <button class="btn btn-primary btn-sm" id="quizRestart">Restart Quiz</button>
      </div>`;
    markQuizScore(quizScore);
    document.getElementById('quizRestart').addEventListener('click', ()=>{ quizIdx=0; quizScore=0; renderQuiz(); });
    return;
  }
  const item = QUIZ[quizIdx];
  quizAnswered = false;
  quizPanel.innerHTML = `<div class="quiz-progress">Question ${quizIdx+1} of ${QUIZ.length} &middot; Score ${quizScore}</div>
    <p class="quiz-q">${item.q}</p>
    <div id="quizOpts"></div>
    <button class="btn btn-ghost btn-sm" id="quizNext" style="display:none;">Next Question</button>`;
  const optsWrap = document.getElementById('quizOpts');
  item.opts.forEach((opt,i)=>{
    const b = document.createElement('button');
    b.className = 'quiz-opt'; b.textContent = opt;
    b.addEventListener('click', ()=>{
      if(quizAnswered) return;
      quizAnswered = true;
      [...optsWrap.children].forEach((c,ci)=>{
        c.disabled = true;
        if(ci===item.a) c.classList.add('correct');
        else if(ci===i) c.classList.add('wrong');
      });
      if(i===item.a) quizScore++;
      document.getElementById('quizNext').style.display = 'inline-block';
    });
    optsWrap.appendChild(b);
  });
  document.getElementById('quizNext').addEventListener('click', ()=>{ quizIdx++; renderQuiz(); });
}
renderQuiz();

buildSidebar();
loadAlgo();
window.addEventListener('hashchange', route);
route();
