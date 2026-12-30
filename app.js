'use strict';
document.documentElement.classList.remove('no-js');
const $ = (query, el = document) => el.querySelector(query);
const $$ = (query, el = document) => [...el.querySelectorAll(query)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const handIcon = (id, cls = '') => '<svg class="' + cls + '" aria-hidden="true"><use href="#'+id+'"/></svg>';
const products = [
  ['milk','Малина','в белом и молочном шоколаде','#f8c5d5','#83062f',-9,
    'Сначала чувствуется мягкий вкус молочного шоколада, затем тает белый слой, а в конце остаётся малиновая кислинка.'],
  ['dark','Малина','в белом и тёмном шоколаде','#f0a2bd','#83062f',9,
    'Насыщенный вкус какао с лёгкой горчинкой, тонкий слой белого шоколада и прохладная малина в самой середине.'],
  ['matcha','Малина','в белом шоколаде с матча','#dce9b8','#33462a',-8,
    'В белом шоколаде — зелёный чай матча. Его травянистый вкус оттеняет сладость шоколада и яркую кислинку целой ягоды.'],
  ['lite','Малина','в шоколаде без сахара','#ffcfc0','#8a1924',8,
    'Белый и молочный шоколад с мальтитолом обволакивают целую малину. Узнаешь знакомое сочетание сливочной сладости и ягодной кислинки?'],
  ['wildmilk','Земляника','в молочном шоколаде','#fcb1a7','#912334',-10,
    'Лесная земляника в оболочке из молочного шоколада. Под хрустящим слоем — аромат маленькой летней ягоды.'],
  ['wildwhite','Земляника','в белом шоколаде','#ffc8d3','#912334',8,
    'Нежный белый шоколад подчёркивает цветочные нотки лесной земляники. Особенно хорош, когда ягода внутри чуть оттает.'],
  ['honeywhite','Жимолость','в белом шоколаде','#d4c8f4','#4e2770',-9,
    'У жимолости характерная кислинка и лёгкая терпкость. Белый шоколад смягчает их и оставляет сливочное послевкусие.'],
  ['honeymilk','Жимолость','в молочном шоколаде','#ede1f8','#4e2770',10,
    'Вкус тёмной северной ягоды и молочный шоколад. Сладкая оболочка хрустит, а внутри — сочная жимолость.'],
  ['banana','Банан','в молочном шоколаде','#ffe4a8','#8a4625',-8,
    'Кусочки банана под слоем молочного шоколада. Дай десерту немного оттаять в холодильнике, чтобы серединка стала кремовой.']
].map(([id, name, desc, tone, ink, turn, story])=>({id,name,desc,tone,ink,turn,story}));

const stores = [
  ['Перекрёсток','https://www.perekrestok.ru/cat/b/68021/frambini'],
  ['Яндекс Лавка','https://lavka.yandex.ru/good/malina-v-belom-i-molochnom-shokolade-frambini-bystrozamorozhennaya-130-gram','milk'],
  ['Лента','https://lenta.com/search/frambini/'],
  ['Пятёрочка','https://5ka.ru/search/?text=frambini'],
  ['Азбука вкуса','https://av.ru/search?freeText=фрамбини'],
  ['Ашан','https://www.auchan.ru/brand/frambini/'],
  ['Деликатеска','https://www.delikateska.ru/search?query=фрамбини'],
  ['Ozon','https://www.ozon.ru/product/malina-v-belom-i-molochnom-shokolade-bez-sahara-130-g-frambini-zamorozhennaya-1775911846/','lite']
];
const modal = $('#modal');
const photo = $('#photo');
const body = $('.dialog-body');
const rail = $('#rail');
const nav = $('#nav');
const menu = $('.burger');
const header = $('.header');
const dots = $('.track div');
const small = matchMedia('(max-width:760px)');
let currentFilter = 'Все';

function setNav(open) {
  header.classList.toggle('opened', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open?'Закрыть меню':'Меню');
  nav.inert = small.matches && !open;
}
setNav(false);
menu.addEventListener('click', e => {
  const opening=!header.classList.contains('opened');
  setNav(opening);
  if(opening && e.detail===0) requestAnimationFrame(()=>nav.querySelector('a').focus({preventScroll:true}));
});
document.addEventListener('click', e => {
  if (!menu.contains(e.target) && header.classList.contains('opened')) setNav(false);
});
header.addEventListener('focusout', e=> {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) setNav(false);
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && header.classList.contains('opened')) {setNav(false);menu.focus();}
});
let headerFrame=0;
function pinHeader(){
  headerFrame=0;
  const y=window.scrollY;
  if (y>window.innerHeight*.64 && !header.classList.contains('pinned')) header.classList.add('pinned');
  if (y<=0) header.classList.remove('pinned');
}
window.addEventListener('scroll',()=>{
  if (!headerFrame) headerFrame=requestAnimationFrame(pinHeader);
},{passive:true});
pinHeader();

// The two edges and the text baseline share a wave so the ribbon loops without seams.
function ribbon(){
  const step = 360;
  const wave = top => 'M0 '+top+(' q180 -34 360 0 t360 0').repeat(2);
  const items = ['Бельгийский шоколад','Целая ягода','Шоковая заморозка','Ручной отбор ягод'];
  const line = items.map((item,i)=>{
    const start = step*i;
    const turn = i%2 ? 10.7 : -10.7;
    return '<text><textPath href="#baseline" startOffset="'+(start+180)*1.006+'" text-anchor="middle">'+item+'</textPath></text>' +
    '<g transform="translate('+start+' 64) rotate('+turn+')" color="#ffcbdd"><use href="#twinkle" x="-14" y="-16" height="32" width="28"/></g>';
  }).join('');
  const track = '<svg aria-hidden="true" viewBox="0 0 1440 128" width="1440" height="128" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">'+
   '<path d="'+wave(24)+' v80 q-180 34-360 0 t-360 0 q-180 34-360 0 t-360 0Z" fill="currentColor"/>'+line+'</svg>';
  $('.defs').insertAdjacentHTML('beforeend','<path id="baseline" d="'+wave(72)+'" fill="none"/>');
  $('.ribbon-waves').innerHTML=track.repeat(3);
}
ribbon();

const hero=$('.hero');
const mainArt=$('.hero-main');
let heroVisible=true,lightMotion=false;
function pauseMotion(){
  hero.classList.toggle('paused', lightMotion || !heroVisible || document.hidden);
}
document.addEventListener('visibilitychange',pauseMotion);
if (matchMedia('(hover:hover) and (pointer:fine)').matches){
  const accents=$$('.float');
  const distances=[7,6,-6];
  let dx=0,dy=0,frame=0;
  const place=()=>{
    frame=0;
    for (let i=0;i<accents.length;i++) {
      const d=distances[i];
      accents[i].style.translate=(dx*d).toFixed(2)+'px '+(dy*d).toFixed(2)+'px';
    }
  };
  function move(x,y) {
    dx=x;dy=y;
    if (!frame) frame=requestAnimationFrame(place);
  }
  mainArt.addEventListener('pointermove',e=>{
    if(!lightMotion && !reduced.matches && heroVisible && !document.hidden && e.pointerType!=='touch')
      move(2*e.clientX/innerWidth-1,2*e.clientY/innerHeight-1);
  },{passive:true});
  mainArt.addEventListener('pointerleave',()=>move(0,0));
  reduced.addEventListener('change',()=>move(0,0));
}

const candy = $('.float-c');
candy.addEventListener('click', () => {
  const open = candy.getAttribute('aria-pressed') === 'true';
  candy.setAttribute('aria-pressed',String(!open));
  candy.setAttribute('aria-label',open ? 'Раскусить ягоду' : 'Показать целую ягоду');
});
const observer = new IntersectionObserver(([entry])=>{
  heroVisible=entry.isIntersecting;
  pauseMotion();
});
observer.observe(hero);

// Sample only after loading. Retire background loops on sustained frame loss,
// preserving the current poses, tap feedback, swiping and all controls.
function checkMotion(){
  if (reduced.matches || document.hidden || !heroVisible) return;
  let start, count=0, slowWindows=0, windows=0;
  function sample(t){
    if (reduced.matches || document.hidden || !heroVisible || document.querySelector('dialog[open]')) return;
    if (start===undefined){
      start=t;
      slowWindows=0;
      count=0;
    } else count++;
    if(t-start>=1100){
      const fps=count*1000/(t-start);
      slowWindows=fps<38?slowWindows+1:0;
      if(slowWindows===2){
        lightMotion=true;
        pauseMotion();
        return;
      }
      if(++windows===3) return;
      start=t;
      count=0;
    }
    requestAnimationFrame(sample);
  }
  requestAnimationFrame(sample);
}
window.addEventListener('load',()=>setTimeout(checkMotion,750),{once:true});

function styleOf(item) {return '--tone:'+item.tone+';--ink:'+item.ink+';--turn:'+item.turn+'deg';}
const imageWidths = {
  milk:726, dark:1122, matcha:747, lite:729, wildmilk:760,
  wildwhite:761, honeywhite:758, honeymilk:760, banana:753
};
function pack(item, lazy=true){
  const path='art/studio/'+item.id;
  const previewWidth=item.id==='dark'?720:460;
  const sizes=lazy
    ? '(max-width:540px) 48vw, (max-width:900px) 28vw, min(18vw,315px)'
    : '(max-width:760px) min(50vw,290px), min(31vw,300px)';
  return '<img class="product-img '+item.id+'" src="'+path+'-s.webp" sizes="'+sizes+'" '+
    'srcset="'+path+'-s.webp '+previewWidth+'w, '+path+'.webp '+imageWidths[item.id]+'w" '+
    'alt="" '+(lazy?'loading="lazy" decoding="async"':'fetchpriority="high"')+'>';
}
function enlarge(id) {
  const p=products.find(item=>item.id===id);
  if (!p) return;
  const image=$('img',photo);
  photo.style.setProperty('--tone',p.tone);
  image.alt='Frambini — '+p.name+' '+p.desc;
  image.src='art/studio/'+p.id+'.webp';
  photo.showModal();
}
photo.addEventListener('click',()=>photo.close());
photo.addEventListener('close',()=>$('img',photo).removeAttribute('src'));
function renderShelf() {
  const list = products.filter(p=>currentFilter==='Все'||currentFilter===p.name);
  rail.innerHTML=list.map(p=>'<button class="flavour" style="'+styleOf(p)+'" data-product="'+p.id+'" aria-haspopup="dialog">'+
    '<span class="poster">'+handIcon('twinkle','spark')+pack(p)+handIcon('star','spark')+
    '<span class="circle">'+handIcon('plus')+'</span></span><span class="name">'+p.name+'</span><span class="desc">'+p.desc+'</span></button>').join('');
  rail.scrollLeft=0;
  $('#filter-result').textContent='Вкусов в подборке — '+list.length;
  sizeShelf();
}
const prev=$('.prev'), next=$('.next'), railControls=$('.rail-controls');
let railFrame=0, range=0, viewWidth=0, pageStep=0;
function sizeShelf(){
  const cols = parseInt(getComputedStyle(rail).getPropertyValue('--cols'), 10);
  rail.classList.toggle('short',rail.childElementCount<=cols);
  viewWidth=rail.clientWidth;
  const total=rail.scrollWidth;
  range=Math.max(0,total-viewWidth);
  pageStep=(rail.firstElementChild.getBoundingClientRect().width+parseFloat(getComputedStyle(rail).columnGap))*cols;
  railControls.hidden=range<=1;
  dots.style.width=(100*viewWidth/Math.max(1,total))+'%';
  updateRail();
}
function updateRail(){
  railFrame=0;
  const x=Math.min(range,Math.max(0,rail.scrollLeft));
  dots.style.transform='translate3d('+(100*x/Math.max(1,viewWidth))+'%,0,0)';
  if(prev.disabled !== (x<1)) prev.disabled=x<1;
  if(next.disabled !== (x>range-2)) next.disabled=x>range-2;
}
function stepShelf(dir) {
  rail.scrollBy({left:dir*pageStep,behavior:reduced.matches?'auto':'smooth'});
}
prev.addEventListener('click',()=>stepShelf(-1));
next.addEventListener('click',()=>stepShelf(1));
rail.addEventListener('scroll',()=>{
  if(!railFrame) railFrame=requestAnimationFrame(updateRail);
},{passive:true});
$$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  currentFilter = button.dataset.filter;
  $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(button===b)));
  rail.classList.add('refresh');
  renderShelf();
}));
renderShelf();
new ResizeObserver(sizeShelf).observe(rail);
small.addEventListener('change',()=>setNav(false));

const stories = [
  'В сердцевине — целая ягода. Малину отбирают вручную и быстро замораживают, чтобы сохранить её вкус и лёгкую кислинку.',
  'Тонкий слой белого шоколада ложится прямо на малину. Он тает во рту и смягчает кислинку ягоды.',
  'Снаружи — тёмный бельгийский шоколад. Именно он хрустит при первом укусе и добавляет лёгкую горчинку какао.'
];
$$('[data-layer]').forEach(button=>button.addEventListener('click',()=>{
  const i=button.dataset.layer;
  $$('.inside [data-layer]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.layer===i)));
  $('.anatomy').dataset.active=i;
  $('.layer-copy').textContent=stories[i];
  if(!reduced.matches){
    $('.layer-copy').animate([{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:280});
  }
}));

function openModal(type,html){
  modal.className=type;
  body.innerHTML=html;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  $('.dismiss').focus({preventScroll:true});
}
const quiz = {
  start: {
    title: 'Чего хочется?',
    art: 'cup', options: [
      ['heartline','Нежной сладости','soft'],
      ['bramble','Яркой кислинки','tart'],
      ['magic','Чего-то необычного','curious']
    ]
  },
  soft: {
    title: 'Какой аромат ближе?',
    art: 'bowl', options: [
      ['heartline','Спелого банана','banana'],
      ['bramble','Лесной земляники','wildwhite'],
      ['jar','Малины со сливками','milk']
    ]
  },
  tart: {
    title: 'Чем оттенить кислинку?',
    art: 'bar', options: [
      ['pod','Горчинкой тёмного шоколада','dark'],
      ['heartline','Молочным шоколадом','honeymilk'],
      ['star','Нежным белым шоколадом','honeywhite']
    ]
  },
  curious: {
    title: 'Что попробуем?',
    art: 'berry', options: [
      ['magic','Ягоду с чаем матча','matcha'],
      ['bramble','Лесную ягоду с какао','wildmilk'],
      ['jar','Шоколад без сахара','lite']
    ]
  }
};

function showQuestion(step) {
  const page = quiz[step];
  const first = step === 'start';
  const actions = page.options.map(([symbol, text, next]) =>
    '<button type="button" class="quiz-choice" data-quiz="'+next+'">'+handIcon(symbol)+text+'</button>'
  ).join('');
  openModal('quiz-view',
    '<div class="quiz-visual '+(first?'':'second')+'" aria-hidden="true">'+
      '<img class="drawing" src="art/'+page.art+'.webp" alt="">'+
      handIcon('star','q-spark')+handIcon('heartline','q-spark')+
    '</div><div class="quiz-copy">'+
      '<div class="quiz-meta"><span class="progress" aria-hidden="true"><i class="on"></i><i class="'+(first?'':'on')+'"></i></span>Вопрос '+(first?'1':'2')+' из 2</div>'+
      '<h2 id="modal-title">'+page.title+'</h2>'+actions+
      (first?'':'<button type="button" class="text-btn" data-quiz="start">К первому вопросу</button>')+
    '</div>');
}

function detail(id, result=false) {
  const p=products.find(item=>item.id===id);
  if(!p) return;
  const intro = result ? '<div class="quiz-caption">'+handIcon('magic')+'Твой вкус Frambini</div>' : '';
  const retry = result ? '<button class="text-btn" data-quiz="start">Пройти ещё раз</button>' : '';
  openModal('product-view'+(result?' result-view':''),
    '<button type="button" class="product-art" style="'+styleOf(p)+'" data-zoom="'+p.id+'" aria-haspopup="dialog" aria-label="Увеличить фото упаковки">'+
    handIcon('star','spark')+pack(p,false)+handIcon('twinkle','spark')+
    '<span class="zoom-hint">'+handIcon('zoom')+'</span></button>'+
    '<div class="info">'+intro+'<h2 id="modal-title">'+p.name+'<span>'+p.desc+'</span></h2><p>'+p.story+'</p>'+
    '<div class="result-actions"><button class="pill" data-stores data-from="'+p.id+'"'+(result?' data-result':'')+'>'+
    handIcon('pin')+'Где купить</button>'+retry+'</div></div>');
}

function storeList(from,result=false){
  const list=stores.filter(([, ,specific])=>!from||!specific||specific===from).map(([name,link])=>
    '<a href="'+link+'" rel="noopener" target="_blank">'+name+'</a>').join('');
  const back = result ? 'data-quiz="'+from+'">Вернуться к результату' : 'data-product="'+from+'">Вернуться к описанию';
  openModal('shop-view',
  '<h2 id="modal-title">Где купить?</h2>'+
  '<p>Выбери магазин и укажи свой адрес на его сайте. Ассортимент зависит от региона.</p>'+
  '<div class="stores">'+list+'</div><a class="all-stores" href="https://frambini.ru/buy" target="_blank" rel="noopener">Все магазины Frambini</a>'+
  (from?'<button class="text-btn" '+back+'</button>':''));
}

$$('.fact-toggle').forEach(button=>{
  const card = button.closest('.fact');
  const more = $('.fact-more',card);
  const label = button.getAttribute('aria-label');
  const setFact = expanded => {
    button.setAttribute('aria-expanded',String(expanded));
    button.setAttribute('aria-label', expanded?'Свернуть подробности':label);
    card.classList.toggle('expanded',expanded);
    more.hidden=!expanded;
  };
  button.addEventListener('click',()=>setFact(more.hidden));
  button.addEventListener('keydown',e=>{if(e.key==='Escape')setFact(false)});
});

document.addEventListener('click', e=>{
  const zoom=e.target.closest('[data-zoom]');
  if(zoom){enlarge(zoom.dataset.zoom);return;}
  const selection = e.target.closest('[data-quiz]');
  if(selection){
    const value=selection.dataset.quiz;
    if(Object.hasOwn(quiz,value)) showQuestion(value);
    else detail(value,true);
    return;
  }
  const product = e.target.closest('[data-product]');
  const buy=e.target.closest('[data-stores]');
  if(product){detail(product.dataset.product);return;}
  if(buy){e.preventDefault();storeList(buy.dataset.from,buy.hasAttribute("data-result"));return;}
  if(e.target.closest('.dismiss'))modal.close();
  if(e.target===modal){
    const r=modal.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
  }
});
