/* ====== CONFIGURACIÓN: edita aquí productos y contacto ====== */
const CFG={wa:'573184316599',social:[]}; // social: [{name:'Instagram',url:'https://...'}] solo enlaces reales
const PRODUCTS=[
{id:'brillo-elegante',name:'Aretes Brillo Elegante',price:28000,desc:'Un diseño delicado y sofisticado que destaca por sus detalles brillantes y su caída elegante.',images:['assets/producto-01-a.jpg','assets/producto-01-b.jpg','assets/detalle-01-a.jpg','assets/detalle-01-b.jpg']},
{id:'cristal-geometrico',name:'Aretes Cristal Geométrico',price:28000,desc:'Un diseño moderno con detalles decorativos y reflejos que aportan personalidad a cualquier ocasión.',images:['assets/producto-02-a.jpg','assets/detalle-02-a.jpg','assets/detalle-02-b.jpg']}];
const GALLERY=['assets/producto-02-a.jpg','assets/detalle-01-a.jpg','assets/producto-01-a.jpg','assets/detalle-02-a.jpg','assets/producto-01-b.jpg','assets/detalle-02-b.jpg'];
/* ============================================================ */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cop=n=>'$'+n.toLocaleString('es-CO')+' COP';
const MSG={hi:'Hola, estoy interesado/a en conocer los productos de Vástago Jewelry. ¿Me podrían dar más información?',promo:'Hola, quiero el mío. Me interesan los aretes de Vástago Jewelry ($28.000 COP).'};
const wa=m=>`https://wa.me/${CFG.wa}?text=${encodeURIComponent(m)}`;
const P={bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',msg:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',gem:'<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',feather:'<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><path d="M16 8 2 22M17.5 15H9"/>',spark:'<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2Z"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',zoom:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>'};
const ic=(n,s=20)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const icons=()=>$$('[data-ic]').forEach(e=>e.innerHTML=ic(e.dataset.ic,+e.dataset.s||20));
const wlinks=()=>$$('[data-wa]').forEach(a=>a.href=wa(MSG[a.dataset.wa]));
/* Carrito */
let cart=[];try{cart=JSON.parse(localStorage.getItem('vastago-cart')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('vastago-cart',JSON.stringify(cart))}catch(e){}};
const items=()=>cart.map(l=>({...PRODUCTS.find(p=>p.id===l.id),qty:l.qty})).filter(i=>i.name);
let tt;const toast=t=>{const e=$('#toast');e.innerHTML=ic('spark',16)+' '+t;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),2300)};
function renderCart(){const it=items(),total=it.reduce((s,i)=>s+i.price*i.qty,0),n=it.reduce((s,i)=>s+i.qty,0),b=$('#badge');
 b.hidden=!n;b.textContent=n;
 $('#cl').innerHTML=it.length?it.map(i=>`<div class="li"><img src="${i.images[0]}" alt="${i.name}"><div><h4>${i.name}</h4><p class="pr">${cop(i.price)}</p><div class="qty s"><button data-q="${i.id}" data-d="-1" aria-label="Menos">${ic('minus',14)}</button><span>${i.qty}</span><button data-q="${i.id}" data-d="1" aria-label="Más">${ic('plus',14)}</button></div></div><button class="icon" data-rm="${i.id}" aria-label="Eliminar ${i.name}">${ic('trash',18)}</button></div>`).join(''):'<p class="empty">Tu carrito está vacío. Descubre nuestra colección.</p>';
 const m='Hola, quiero comprar en Vástago Jewelry:\n'+it.map(i=>`• ${i.qty} x ${i.name} (${cop(i.price*i.qty)})`).join('\n')+`\nTotal: ${cop(total)}`;
 $('#cf').innerHTML=it.length?`<div class="tot"><span>Total</span><b>${cop(total)}</b></div><a class="btn wa w" target="_blank" rel="noreferrer" href="${wa(m)}">${ic('msg',18)} Finalizar por WhatsApp</a><p class="note">El pago se coordina directamente por WhatsApp.</p>`:'';}
function add(id,q=1){const l=cart.find(x=>x.id===id);l?l.qty+=q:cart.push({id,qty:q});save();renderCart();toast(PRODUCTS.find(p=>p.id===id).name+' agregado al carrito');const b=$('#badge');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
$('#cl').addEventListener('click',e=>{const q=e.target.closest('[data-q]'),r=e.target.closest('[data-rm]');
 if(q){const l=cart.find(x=>x.id===q.dataset.q);l.qty+=+q.dataset.d;if(l.qty<1)cart=cart.filter(x=>x!==l)}else if(r)cart=cart.filter(x=>x.id!==r.dataset.rm);else return;save();renderCart()});
/* Overlays */
const open=id=>{$(id).classList.add('open');document.body.style.overflow='hidden'},close=()=>{$$('.ov.open').forEach(o=>o.classList.remove('open'));document.body.style.overflow=''};
$$('.ov').forEach(o=>o.addEventListener('click',e=>{if(e.target===o||e.target.closest('[data-close]'))close()}));
addEventListener('keydown',e=>e.key==='Escape'&&close());
$('#cartBtn').onclick=()=>open('#cart');
/* Catálogo */
$('#grid').innerHTML=PRODUCTS.map((p,i)=>`<article class="card reveal" style="--d:${i*.12}s"><button class="ph" data-open="${p.id}" aria-label="Ver ${p.name}"><img src="${p.images[0]}" alt="${p.name}" loading="lazy"><span class="shine"></span><span class="zoom">${ic('zoom',18)}</span></button><div class="cb"><h3>${p.name}</h3><p class="pr">${cop(p.price)}</p><p class="sm">${p.desc}</p><div class="cbtn"><button class="btn dark-b" data-open="${p.id}">Ver producto</button><a class="btn wa" target="_blank" rel="noreferrer" href="${wa(`Hola, quiero comprar: 1 x ${p.name} (${cop(p.price)} c/u). ¿Está disponible?`)}">${ic('msg',16)} Consultar por WhatsApp</a></div></div></article>`).join('');
let cur,qty=1;
function showImg(s){const m=$('#pmMain');m.style.opacity=0;setTimeout(()=>{m.src=s;m.style.opacity=1},180);$$('#pmTh button').forEach(b=>b.classList.toggle('on',b.dataset.s===s))}
function setQty(n){qty=Math.max(1,n);$('#qv').textContent=qty;$('#pmWa').href=wa(`Hola, quiero comprar: ${qty} x ${cur.name} (${cop(cur.price)} c/u). ¿Está disponible?`)}
$('#grid').addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(!b)return;cur=PRODUCTS.find(p=>p.id===b.dataset.open);
 $('#pmName').textContent=cur.name;$('#pmPrice').textContent=cop(cur.price);$('#pmDesc').textContent=cur.desc;
 $('#pmTh').innerHTML=cur.images.map((s,i)=>`<button data-s="${s}" aria-label="Foto ${i+1}"><img src="${s}" alt=""></button>`).join('');
 $('#pmMain').alt=cur.name;$('#pmMain').src=cur.images[0];$$('#pmTh button')[0].classList.add('on');setQty(1);open('#pm')});
$('#pmTh').addEventListener('click',e=>{const b=e.target.closest('button');b&&showImg(b.dataset.s)});
$('#qm').onclick=()=>setQty(qty-1);$('#qp').onclick=()=>setQty(qty+1);
$('#pmAdd').onclick=()=>{add(cur.id,qty);close();setTimeout(()=>open('#cart'),350)};
$('#pmMain').style.transition='opacity .25s';
/* Galería */
$('#mas').innerHTML=GALLERY.map((s,i)=>`<div class="m m${i} reveal" style="--d:${i*.08}s"><button data-z="${s}" aria-label="Ampliar imagen"><img src="${s}" alt="Lookbook Vástago ${i+1}" loading="lazy"></button></div>`).join('');
$('#mas').addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(b){$('#lbImg').src=b.dataset.z;open('#lb')}});
/* Marquesina, redes */
$('#mq').innerHTML=('<span>ELEGANCIA EN CADA DETALLE</span><span>◆</span><span>DETALLES QUE HABLAN DE TI</span><span>◆</span>').repeat(8);
$('#social').innerHTML=CFG.social.map(s=>`<a href="${s.url}" target="_blank" rel="noreferrer">${s.name}</a>`).join('');
/* Menú y partículas */
const mob=$('#mob'),bg=$('#burger');bg.onclick=()=>{const o=mob.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.querySelector('span').innerHTML=ic(o?'x':'menu',24)};
mob.onclick=e=>{if(e.target.tagName==='A'){mob.classList.remove('open');bg.querySelector('span').innerHTML=ic('menu',24)}};
$('#sparks').innerHTML=Array.from({length:22},(_,i)=>`<span class="sp" style="left:${i*53%100}%;top:${i*37%100}%;animation-delay:${i%7*.9}s;animation-duration:${6+i%5*2}s"></span>`).join('');
/* Scroll: nav + parallax + reveal */
const logo=$('#hlogo'),hero=$('.hero'),g1=$('.g1');let tk=false;
const onS=()=>{tk=false;const y=scrollY;$('#nav').classList.toggle('sc',y>40);if(y<innerHeight){logo.style.translate=`0 ${y*.12}px`;g1.style.translate=`0 ${y*.25}px`}};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});onS();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -50px'});
$$('.reveal').forEach(e=>io.observe(e));
/* Inclinación 3D del logo y brillo que sigue al cursor */
if(matchMedia('(hover:hover)').matches){const im=logo.querySelector('img');
 hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;im.style.transform=`rotateY(${x*10}deg) rotateX(${-y*8}deg)`});
 hero.addEventListener('mouseleave',()=>im.style.transform='');
 document.addEventListener('mousemove',e=>{const t=e.target.closest('.card,.m,.pil,.ccard');if(t){const r=t.getBoundingClientRect();t.style.setProperty('--mx',e.clientX-r.left+'px');t.style.setProperty('--my',e.clientY-r.top+'px')}})}
/* Inicio */
icons();wlinks();renderCart();
addEventListener('load',()=>setTimeout(()=>$('#intro').classList.add('off'),900));
setTimeout(()=>$('#intro').classList.add('off'),3500);
