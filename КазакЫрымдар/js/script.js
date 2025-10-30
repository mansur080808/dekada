const data = [
  {
    id: "yrm1",
    title: "Қолға көрпе-кері жабу",
    category: "Үй-жайлылық",
    short: "Қонақ келгенде қолға көрпе-жамылғыны кері жабу — жамандықтан қорғану деген ырым.",
    text: "Қазақ халқы келу-кету, тұру-отыру жағдайларында көрпе-жамылғыға ерекше мән берген. Көрпе-керегені кері жабу — үйге жат алды дегенді білдіріп, жаман көзден немесе арам ойдан сақтандыру мақсатында жасалған. Бұл ырым кейде оңтүстік өңірлерде қонаққа құрмет көрсету формасы ретінде де қарастырылады.",
    origin: "Тұрмыстық дәстүр; ауызша ұрпақтан-ұрпаққа жеткен."
  },
  {
    id: "yrm2",
    title: "Аяқ шаншып кетсе — қонақ күтіңіз",
    category: "Қонақжайлылық",
    short: "Аяқ шаншып кетсе немесе аяқтың ұшы тартса — қонақ күту туралы ырым.",
    text: "Көп өңірде аяқтың тартылуы немесе шаншуы — жақын арада қонақтың келетініне белгі ретінде түсіндіріледі. Бұл физиологиялық құбылысты әлеуметтік түсінікпен байланыстырып, күтпеген келезекте қуаныш күтуге әкелген.",
    origin: "Ауыздан-тұтқалы дәстүр."
  },
  {
    id: "yrm3",
    title: "Үйге алғаш кіргенде оң жақ аяқпен",
    category: "Ырымдар",
    short: "Үйге алғаш кіргенде оң жақ аяқпен қадам басу — сәттілік әкелсін деген тілек.",
    text: "Көп мәдениеттерде, соның ішінде қазақ дәстүрінде де үйге алғаш кірген кезде оң аяқпен басу сәттілік пен бақ әкелсін деген сеніммен байланысты. Бұл әрекет символикалық түрде дұрыс бағытты таңдау және игілікке ұмтылуды білдіреді.",
    origin: "Ауызша дәстүр, күнделікті тәртіп."
  },
  {
    id: "yrm4",
    title: "Бас киімді үстелге қоюға болмайды",
    category: "Әдеп",
    short: "Бас киімді үстелге немесе төсекте қою — ұят деп саналады.",
    text: "Бас киім қазақ қоғамында құрмет пен мәртебенің белгісі болғандықтан оны үстелге немесе төсекте қою ұят саналған. Бұл ырым әдеп пен таза тәртіпті сақтауды көздейді.",
    origin: "Әдеп және сенімдер."
  },
  {
    id: "yrm5",
    title: "Жаңа үйге кіргенде от жағу",
    category: "Тәрбие",
    short: "Жаңа үйге кіргенде от жағу — үйге жылы, береке болсын деген тілек.",
    text: "От — үйдің жылуы мен беріктігінің символы болғандықтан жаңа пәтерге немесе үйге кіргенде от жағу дәстүрі бар. Бұл от дәстүрі отбасылық ынтымақ пен табысқа бағытталған.",
    origin: "Көрісу және тұрмыстық рәсімдер."
  }
];

const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));
const cardsEl = $('#cards');
const template = document.getElementById('card-template');
const countEl = $('#count');
const searchInput = $('#search');
const categoryFilter = $('#categoryFilter');
const sortBy = $('#sortBy');
const themeToggle = $('#themeToggle');
const favoritesBtn = $('#favoritesBtn');
const favoritesPanel = $('#favoritesPanel');
const favList = $('#favList');
const closeFav = $('#closeFav');
const clearFav = $('#clearFav');
const modal = $('#modal');
const modalTitle = $('#modalTitle');
const modalCategory = $('#modalCategory');
const modalText = $('#modalText');
const modalOrigin = $('#modalOrigin');
const modalClose = $('#modalClose');
const modalFav = $('#modalFav');
const yearEl = $('#year');
let favorites = JSON.parse(localStorage.getItem('fav_yrm')) || [];
let currentItem = null;

function init(){
  yearEl.textContent = new Date().getFullYear();
  populateCategories();
  renderCards(data);
  renderFavPanel();
  attachEvents();
  applyTheme(localStorage.getItem('theme') || 'light');
}

function populateCategories(){
  const cats = Array.from(new Set(data.map(d=>d.category))).sort();
  cats.forEach(c=>{
    const o = document.createElement('option');
    o.value = c;
    o.textContent = c;
    categoryFilter.appendChild(o);
  });
}

function renderCards(items){
  cardsEl.innerHTML = '';
  items.forEach(item=>{
    const node = template.content.cloneNode(true);
    const article = node.querySelector('.card');
    node.querySelector('.card-title').textContent = item.title;
    node.querySelector('.card-short').textContent = item.short;
    const detailBtn = node.querySelector('.detail-btn');
    const favBtn = node.querySelector('.fav-btn');
    favBtn.textContent = favorites.includes(item.id) ? '♥' : '♡';
    detailBtn.addEventListener('click', ()=>openModal(item));
    favBtn.addEventListener('click', ()=>toggleFav(item, favBtn));
    cardsEl.appendChild(node);
  });
  countEl.textContent = items.length;
}

function openModal(item){
  currentItem = item;
  modalTitle.textContent = item.title;
  modalCategory.textContent = item.category;
  modalText.textContent = item.text;
  modalOrigin.textContent = item.origin;
  modal.setAttribute('aria-hidden','false');
  modalFav.textContent = favorites.includes(item.id) ? '♥ Таңдаулылардан өшіру' : '♡ Таңдаулыларға қосу';
}

function closeModal(){
  modal.setAttribute('aria-hidden','true');
  currentItem = null;
}

function toggleFav(item, btnNode){
  if(favorites.includes(item.id)){
    favorites = favorites.filter(id=>id!==item.id);
    btnNode && (btnNode.textContent = '♡');
  } else {
    favorites.push(item.id);
    btnNode && (btnNode.textContent = '♥');
  }
  localStorage.setItem('fav_yrm', JSON.stringify(favorites));
  renderFavPanel();
  if(modal.getAttribute('aria-hidden') === 'false') modalFav.textContent = favorites.includes(item.id) ? '♥ Таңдаулылардан өшіру' : '♡ Таңдаулыларға қосу';
}

function renderFavPanel(){
  favList.innerHTML = '';
  if(favorites.length === 0){
    const li = document.createElement('li');
    li.textContent = 'Таңдаулылар бос';
    favList.appendChild(li);
    return;
  }
  favorites.forEach(id=>{
    const item = data.find(d=>d.id === id);
    if(!item) return;
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = item.title;
    span.style.cursor = 'pointer';
    span.addEventListener('click', ()=>{ openModal(item); });
    const btn = document.createElement('button');
    btn.textContent = 'Өшіру';
    btn.addEventListener('click', ()=>{
      favorites = favorites.filter(x=>x!==id);
      localStorage.setItem('fav_yrm', JSON.stringify(favorites));
      renderFavPanel();
      renderCards(filteredItems());
    });
    li.appendChild(span);
    li.appendChild(btn);
    favList.appendChild(li);
  });
}

function attachEvents(){
  searchInput.addEventListener('input', ()=>renderCards(filteredItems()));
  categoryFilter.addEventListener('change', ()=>renderCards(filteredItems()));
  sortBy.addEventListener('change', ()=>renderCards(filteredItems()));
  themeToggle.addEventListener('click', ()=>toggleTheme());
  favoritesBtn.addEventListener('click', ()=>{ favoritesPanel.classList.add('open'); favoritesPanel.setAttribute('aria-hidden','false'); });
  closeFav.addEventListener('click', ()=>{ favoritesPanel.classList.remove('open'); favoritesPanel.setAttribute('aria-hidden','true'); });
  clearFav.addEventListener('click', ()=>{ favorites = []; localStorage.setItem('fav_yrm', JSON.stringify(favorites)); renderFavPanel(); renderCards(filteredItems()); });
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });
  modalFav.addEventListener('click', ()=>{ if(currentItem) toggleFav(currentItem); renderCards(filteredItems()); });
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeModal(); });
}

function filteredItems(){
  const q = searchInput.value.trim().toLowerCase();
  const cat = categoryFilter.value;
  let items = data.filter(d=>{
    const matchQ = q === '' || (d.title + ' ' + d.short + ' ' + d.text).toLowerCase().includes(q);
    const matchCat = cat === 'all' || d.category === cat;
    return matchQ && matchCat;
  });
  const s = sortBy.value;
  if(s === 'az') items.sort((a,b)=>a.title.localeCompare(b.title));
  else if(s === 'za') items.sort((a,b)=>b.title.localeCompare(a.title));
  return items;
}

function toggleTheme(){
  const curr = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(curr);
  localStorage.setItem('theme', curr);
}

function applyTheme(name){
  if(name === 'dark') document.documentElement.setAttribute('data-theme','dark');
  else document.documentElement.removeAttribute('data-theme');
}

init();