(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rs=n=>"Rs. "+n.toLocaleString(),page=document.body.dataset.page||"";
const fine=matchMedia("(pointer:fine)").matches,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const NAV=[["index.html","Home","ගෙදර","home"],["menu.html","Menu","මෙනුව","menu"],["branches.html","Branches","ශාඛා","branches"],["about.html","Our story","අපේ කතාව","about"]];
let si=false;try{si=localStorage.lm_lang=="si"}catch(e){}
/* ---------- shell ---------- */
document.body.insertAdjacentHTML("afterbegin",`<div id="pt" class="start"><i></i><i></i><i></i><i></i></div><div id="prog"></div><div class="cur"></div><div class="ring"></div>
<header class="nav"><a href="index.html" aria-label="Lunu Mirisa home"><img class="lg" src="assets/logo.webp" alt="Lunu Mirisa"></a><button class="burger" aria-label="Menu"><i></i><i></i></button>
<nav class="links">${NAV.map(n=>`<a class="l ${n[3]==page?"on":""}" href="${n[0]}" data-en="${n[1]}" data-si="${n[2]}">${n[1]}</a>`).join("")}<button class="chip" id="lang">${si?"English":"සිංහල"}</button><button class="chip" id="cartBtn">🛒 <span data-en="Order" data-si="ඇණවුම">Order</span><b id="cnt">0</b></button><a class="btn" href="reservations.html" data-en="Reserve a table" data-si="මේසයක් වෙන්කරන්න">Reserve a table</a></nav></header>`);
document.body.insertAdjacentHTML("beforeend",`<footer><div class="wrap"><div class="cols"><div><img class="lg" src="assets/logo.webp" alt=""><p style="color:var(--mut);max-width:20rem">ගමේ රසට ගමේ කෑම. Village food, cooked the village way, in three branches.</p></div>
<div><h4>Explore</h4>${NAV.map(n=>`<a href="${n[0]}">${n[1]}</a>`).join("")}<a href="reservations.html">Reserve a table</a></div>
<div><h4>Branches</h4>${LM.BR.map(b=>`<a href="branches.html">${b.n}</a>`).join("")}</div>
<div><h4>Order</h4><a href="#" id="fwa">WhatsApp</a><a href="menu.html">Full menu</a></div></div>
<p class="cp">© Lunu Mirisa · Website concept by <b>Shinen</b> (shinen.co)</p></div></footer>
<aside id="cart" aria-label="Your order"><h2 style="font-size:2.4rem">Your order</h2><ul id="cl"></ul><p id="tot" style="font-weight:600;margin-bottom:.8rem"></p><button class="btn g" id="wa" style="justify-content:center">Send order on WhatsApp</button><button class="chip" id="cc" style="margin-top:.7rem">Close</button></aside><div class="toast" id="toast"></div>`);
const root=document.documentElement;
/* ---------- page transition ---------- */
addEventListener("load",()=>{setTimeout(()=>{$("#pt").className="out";document.body.classList.add("loaded")},80)});
addEventListener("pageshow",e=>{if(e.persisted){$("#pt").className="out"}});
document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||a.target||e.ctrlKey||e.metaKey)return;const u=new URL(a.href,location.href);if(u.origin!=location.origin&&u.protocol!="file:"||u.pathname==location.pathname&&u.hash||/^(tel|mailto|https?:)/.test(a.getAttribute("href"))&&u.origin!=location.origin)return;if(a.getAttribute("href")=="#"||u.pathname==location.pathname)return;e.preventDefault();$("#pt").className="in";setTimeout(()=>location.href=a.href,650)});
/* ---------- header ---------- */
const hd=$("header.nav");addEventListener("scroll",()=>{hd.classList.toggle("s",scrollY>30);const h=root.scrollHeight-innerHeight;$("#prog").style.width=(scrollY/h*100||0)+"%";$$("[data-par]").forEach(e=>{if(!calm)e.style.transform=`translateY(${scrollY*e.dataset.par}px)`})},{passive:true});
$(".burger").onclick=function(){this.classList.toggle("on");$(".links").classList.toggle("on")};
/* ---------- cursor, sparks, spotlight ---------- */
let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,lt=0;
addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY;root.style.setProperty("--mx",mx+"px");root.style.setProperty("--my",my+"px");if(!fine||calm)return;const n=Date.now();if(n-lt<40)return;lt=n;spark(mx,my,1)});
function spark(x,y,k){for(let i=0;i<k;i++){const s=document.createElement("i");s.className="sp";const c=Math.random()<.5?"#ef4444":"#22c55e";s.style.cssText=`left:${x}px;top:${y}px;background:${c};box-shadow:0 0 12px 2px ${c};--dx:${(Math.random()-.5)*(k>1?160:40)}px;--dy:${(Math.random()-.5)*(k>1?160:40)-(k>1?0:30)}px`;document.body.append(s);setTimeout(()=>s.remove(),900)}}
if(fine){const c=$(".cur"),r=$(".ring");(function f(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;c.style.transform=`translate(${mx}px,${my}px)`;r.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(f)})();
document.addEventListener("pointerover",e=>r.classList.toggle("h",!!e.target.closest("a,button,.tilt,input,select")));
if(!calm)document.addEventListener("click",e=>spark(e.clientX,e.clientY,14))}
/* ---------- magnetic + tilt ---------- */
if(fine&&!calm){document.addEventListener("pointermove",e=>{$$(".btn").forEach(b=>{const r=b.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;b.style.transform=Math.hypot(x,y)<90?`translate(${x*.25}px,${y*.35}px)`:""})});
document.addEventListener("pointermove",e=>{const t=e.target.closest(".tilt");$$(".tilt").forEach(x=>{if(x!==t)x.style.transform=""});if(!t)return;const r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;t.style.transform=`perspective(900px) rotateY(${(px-.5)*12}deg) rotateX(${(.5-py)*12}deg) scale(1.02)`;t.style.setProperty("--gx",px*100+"%");t.style.setProperty("--gy",py*100+"%")})}
/* ---------- split text, reveal, counters ---------- */
$$(".split").forEach(el=>{let i=0;el.innerHTML=el.innerHTML.split(/(<[^>]+>)/).map(t=>t[0]=="<"?t:t.split(/(\s+)/).map(w=>/\S/.test(w)?`<span class="w"><span style="--i:${i++}">${w}</span></span>`:w).join("")).join("")});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);if(e.target.dataset.n)count(e.target)}}),{threshold:.15});
window.observe=()=>$$(".rv:not(.in),.split:not(.in),.step:not(.in),[data-n]:not(.in)").forEach(e=>io.observe(e));observe();
function count(e){const t=+e.dataset.n;let n=0;const iv=setInterval(()=>{n+=Math.max(1,Math.ceil(t/40));if(n>=t){n=t;clearInterval(iv)}e.textContent=n+(e.dataset.s||"")},40)}
/* ---------- language ---------- */
function lang(){$$("[data-si]").forEach(e=>{if(!e.dataset.en)e.dataset.en=e.textContent;e.textContent=si?e.dataset.si:e.dataset.en});$("#lang").textContent=si?"English":"සිංහල";document.documentElement.lang=si?"si":"en"}
$("#lang").onclick=()=>{si=!si;try{localStorage.lm_lang=si?"si":"en"}catch(e){}lang()};if(si)lang();
/* ---------- cart ---------- */
let cart={};try{cart=JSON.parse(localStorage.lm_cart||"{}")}catch(e){}
const find=n=>LM.FLAT.find(d=>d.n==n);
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),1700)}
function draw(){const k=Object.keys(cart).filter(n=>find(n));$("#cnt").textContent=k.reduce((s,n)=>s+cart[n],0);let tot=0;$("#cl").innerHTML=k.length?k.map(n=>{const d=find(n);tot+=d.p*cart[n];return`<li><span>${n}<br><small style="color:var(--mut)">${rs(d.p)}</small></span><span><button data-m="${n}" aria-label="Remove one">−</button> ${cart[n]} <button data-a="${n}" aria-label="Add one">+</button></span></li>`}).join(""):"<li style='color:var(--mut)'>Your order is empty. Add a dish from the menu.</li>";$("#tot").textContent=k.length?"Total: "+rs(tot):"";try{localStorage.lm_cart=JSON.stringify(cart)}catch(e){}}
window.LMadd=n=>{cart[n]=(cart[n]||0)+1;draw();toast("Added: "+n)};window.LMtoast=toast;window.LMdraw=draw;
document.addEventListener("click",e=>{const t=e.target.closest("[data-add],[data-a],[data-m]");if(!t)return;if(t.dataset.add)LMadd(t.dataset.add);if(t.dataset.a)LMadd(t.dataset.a);if(t.dataset.m){cart[t.dataset.m]--;if(!cart[t.dataset.m])delete cart[t.dataset.m];draw()}});
$("#cartBtn").onclick=()=>$("#cart").classList.add("on");$("#cc").onclick=()=>$("#cart").classList.remove("on");
$("#wa").onclick=()=>{const k=Object.keys(cart);if(!k.length)return toast("Add a dish first");let tot=0;const l=k.map(n=>{const d=find(n);tot+=d.p*cart[n];return`• ${cart[n]} × ${n}`}).join("\n");open(`https://wa.me/${LM.WA}?text=${encodeURIComponent("Hi Lunu Mirisa, I'd like to order:\n"+l+"\nTotal: "+rs(tot))}`)};
$("#fwa").onclick=e=>{e.preventDefault();open(`https://wa.me/${LM.WA}`)};
draw();
/* ---------- helpers for pages ---------- */
LM.hot=s=>'<i class="chd"></i>'.repeat(s);
LM.open=b=>{if(!b.h)return["Call to confirm hours","#9db8a3"];const h=+new Date().toLocaleString("en-GB",{timeZone:"Asia/Colombo",hour:"2-digit",hour12:false});return h>=b.h[0]&&h<b.h[1]?["Open now · until "+(b.h[1]>12?b.h[1]-12:b.h[1])+" PM","#4ade80"]:["Closed · opens "+b.h[0]+" AM","#f87171"]};
LM.sparkAt=spark;
})();
