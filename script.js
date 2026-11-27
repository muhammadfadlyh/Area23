/* ============ DAFTAR FOTO — ganti src dengan path foto kalian ============
   Contoh: src: "foto/liburan1.jpg"  (kosong = gambar pengganti)        */
const FOTO=[
 {title:"Mampir di Hygeia",date:"28 Juni 2026",album:"Momen",src:"foto/mampir-hygeia.jpg",ar:0.56},
 {title:"Selfie malam rame-rame",date:"Kenangan AREA_23",album:"Momen",src:"foto/selfie-malam.jpg",ar:1.78},
 {title:"Angkat tangan di pantai",date:"Kenangan AREA_23",album:"Pantai",src:"foto/pantai-angkat-tangan.jpg",ar:0.56},
 {title:"Selfie di tepi pantai",date:"Kenangan AREA_23",album:"Pantai",src:"foto/pantai-selfie-1.jpg",ar:1.34},
 {title:"Senyum basah-basahan",date:"Kenangan AREA_23",album:"Pantai",src:"foto/pantai-selfie-2.jpg",ar:1.34},
 {title:"Selfie ",date:"Kenangan AREA_23",album:"Momen",src:"foto/selfie-warung.jpg",ar:0.75},
 {title:"Makan bareng satu meja",date:"Kenangan AREA_23",album:"Makan-makan",src:"foto/makan-bersama-1.jpg",ar:0.75},
 {title:"Kompak berbusana muslim",date:"Kenangan AREA_23",album:"Momen",src:"foto/kompak-busana-1.jpg",ar:0.67},
 {title:"Pose kedua yang lebih santai",date:"Kenangan AREA_23",album:"Momen",src:"foto/kompak-busana-2.jpg",ar:0.67},
 {title:"Makan lesehan di rumah",date:"Kenangan AREA_23",album:"Makan-makan",src:"foto/makan-lesehan.jpg",ar:0.75},
 {title:"Berbaris di bawah pohon",date:"Kenangan AREA_23",album:"Pendakian",src:"foto/lapangan-pepohonan.jpg",ar:0.75},
 {title:"Siap berangkat mendaki",date:"Kenangan AREA_23",album:"Pendakian",src:"foto/siap-berangkat.jpg",ar:0.75},
 {title:"Santai di depan tenda",date:"Kenangan AREA_23",album:"Pendakian",src:"foto/tenda-biru.jpg",ar:1.78},
 {title:"Jalan sore bareng",date:"Kenangan AREA_23",album:"Momen",src:"foto/sore-di-jalan.jpg",ar:0.75},
 {title:"main ke sekolah",date:"Kenangan AREA_23",album:"Sekolah",src:"foto/kaos-biru-sekolah.jpg",ar:0.75},
 {title:"buka bersama",date:"Kenangan AREA_23",album:"Makan-makan",src:"foto/makan-rooftop.jpg",ar:0.75},
 {title:"Peace berjajar di dalam rumah",date:"Kenangan AREA_23",album:"Momen",src:"foto/peace-di-dapur.jpg",ar:1.33},
 {title:"Kompak kaos biru",date:"Kenangan AREA_23",album:"Sekolah",src:"foto/kompak-kaos-biru.jpg",ar:0.75},
 {title:"Seragam putih, tangan terangkat",date:"Kenangan AREA_23",album:"Sekolah",src:"foto/seragam-putih.jpg",ar:0.75},
 {title:"Pose seru di lapangan",date:"Kenangan AREA_23",album:"Sekolah",src:"foto/pose-lapangan.jpg",ar:0.56}
];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let tema=get("a23t","neon"),view=get("a23v","grid"),album="Semua",cari="",list=[],pos=0,fi=0,timer=null,likes=get("a23l",{});

/* Gambar pengganti */
const ph=i=>{const h=(i*47+200)%360;return `<svg class="ph" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h} 80% 68%)"/><stop offset="1" stop-color="hsl(${h+60} 70% 36%)"/></linearGradient></defs><rect width="400" height="400" fill="url(#g${i})"/><circle cx="${110+(i*37)%180}" cy="120" r="46" fill="#fff" opacity=".75"/><path d="M0 330Q100 240 200 310T400 280V400H0Z" fill="#000" opacity=".25"/><path d="M0 370Q120 300 240 360T400 340V400H0Z" fill="#000" opacity=".35"/></svg>`};
const img=f=>f.src?`<img src="${f.src}" alt="${f.title}" loading="lazy">`:ph(f.i);

/* Confetti */
const cv=$("#fx"),cx=cv.getContext("2d");let P=[],run=0;
const fit=()=>{cv.width=innerWidth;cv.height=innerHeight};fit();addEventListener("resize",fit);
function burst(x,y,n=44){const a=getComputedStyle(root).getPropertyValue("--accent").trim(),c=[a,"#ffd23f","#3ec6ff","#ff6b9d","#fff"];for(let i=0;i<n;i++)P.push({x,y,vx:(Math.random()-.5)*11,vy:Math.random()*-10-2,r:Math.random()*6+3,c:c[i%5],l:70+Math.random()*30});if(!run){run=1;loop()}}
function loop(){cx.clearRect(0,0,cv.width,cv.height);P=P.filter(p=>p.l-->0);P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;cx.globalAlpha=Math.min(1,p.l/30);cx.fillStyle=p.c;cx.fillRect(p.x,p.y,p.r,p.r*.6)});if(P.length)requestAnimationFrame(loop);else{run=0;cx.clearRect(0,0,cv.width,cv.height)}}

/* Intro */
$("#introTitle").innerHTML=[..."AREA_23"].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join("");
$("#enter").onclick=e=>{$("#intro").classList.add("out");burst(e.clientX,e.clientY,70);setTimeout(()=>$("#intro").remove(),1000)};

/* Tema & tampilan */
function setTema(t){tema=t;root.dataset.theme=t;set("a23t",t);$$("#themes .pill").forEach(b=>b.classList.toggle("on",b.dataset.t===t))}
function setView(v){view=v;set("a23v",v);document.body.classList.toggle("v-flow",v==="flow");$$("#views .pill").forEach(b=>b.classList.toggle("on",b.dataset.v===v));render()}
$$("#themes .pill").forEach(b=>b.onclick=e=>{setTema(b.dataset.t);burst(e.clientX,e.clientY,26)});
$$("#views .pill").forEach(b=>b.onclick=()=>setView(b.dataset.v));

/* Render */
function render(){
  const al=["Semua",...new Set(FOTO.map(f=>f.album))];
  $("#filters").innerHTML=al.map(a=>`<button class="pill ${a===album?"on":""}" data-a="${a}">${a}</button>`).join("");
  $$("#filters .pill").forEach(b=>b.onclick=()=>{album=b.dataset.a;render()});
  list=FOTO.map((f,i)=>({...f,i})).filter(f=>(album==="Semua"||f.album===album)&&f.title.toLowerCase().includes(cari));
  const g=$("#gallery");g.className="gallery view-"+view;
  g.innerHTML=list.length?list.map((f,n)=>{const k=likes[f.title]||{c:0,m:0},ar=Math.min(1.5,Math.max(.7,f.ar||1));
    return `<div class="card" tabindex="0" role="button" aria-label="Buka ${f.title}" data-n="${n}" style="--n:${n};--rot:${(f.i*7%9)-4}deg;--ar:${ar}">
    <span class="pic">${img(f)}<span class="glare"></span><button class="heart ${k.m?"liked":""}" data-n="${n}" aria-label="Suka">&#9829; ${k.c||""}</button></span>
    <span class="cap"><b>${f.title}</b><small>${f.date}</small></span></div>`}).join(""):`<div class="empty">Tidak ada foto yang cocok.</div>`;
  fi=Math.min(fi,Math.max(list.length-1,0));
  if(view==="flow")flow();
  stats();
}
function stats(){const t=Object.values(likes).reduce((a,k)=>a+k.c,0);cnt($("#sf"),FOTO.length);cnt($("#sa"),new Set(FOTO.map(f=>f.album)).size);cnt($("#sl"),t)}
function cnt(el,to){const from=+el.textContent;if(from===to)return;let s=null;const st=t=>{s??=t;const p=Math.min((t-s)/700,1);el.textContent=Math.round(from+(to-from)*p);if(p<1)requestAnimationFrame(st)};requestAnimationFrame(st)}

/* Suka */
function suka(f,x,y){const k=likes[f.title]||{c:0,m:0};k.m=!k.m;k.c=Math.max(0,k.c+(k.m?1:-1));likes[f.title]=k;set("a23l",likes);if(k.m)burst(x,y,30);render();if(!$("#lb").hidden)isi()}

/* Interaksi kartu: tilt + klik */
const gal=$("#gallery");
gal.addEventListener("mousemove",e=>{const c=e.target.closest(".card");if(!c||view==="flow")return;const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;c.style.setProperty("--rx",(.5-py)*16+"deg");c.style.setProperty("--ry",(px-.5)*16+"deg");c.style.setProperty("--gx",px*100+"%");c.style.setProperty("--gy",py*100+"%")});
gal.addEventListener("mouseout",e=>{const c=e.target.closest(".card");if(c){c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")}});
gal.addEventListener("click",e=>{const h=e.target.closest(".heart");if(h){e.stopPropagation();suka(list[+h.dataset.n],e.clientX,e.clientY);return}
  const c=e.target.closest(".card");if(!c)return;const n=+c.dataset.n;if(view==="flow"&&n!==fi){fi=n;flow()}else buka(n)});
gal.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.classList.contains("card"))buka(+e.target.dataset.n)});

/* Coverflow 3D */
function flow(){$$(".card",gal).forEach((c,i)=>{const d=i-fi,a=Math.abs(d);c.style.transform=`translateX(${d*60}%) translateZ(${-a*130}px) rotateY(${-d*38}deg) scale(${1-Math.min(a,3)*.05})`;c.style.zIndex=100-a;c.style.opacity=a>3?0:1;c.style.pointerEvents=a>3?"none":"auto"})}
const mv=d=>{if(!list.length)return;fi=Math.max(0,Math.min(list.length-1,fi+d));flow()};
$("#fp").onclick=()=>mv(-1);$("#fn").onclick=()=>mv(1);
let sx=null;gal.addEventListener("pointerdown",e=>{if(view==="flow")sx=e.clientX});
addEventListener("pointerup",e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50){mv(e.clientX<sx?1:-1)}sx=null});
gal.addEventListener("wheel",e=>{if(view==="flow"&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();mv(e.deltaX>0?1:-1)}},{passive:false});

/* Lightbox + slideshow */
const lb=$("#lb");
function buka(n){pos=n;isi();lb.hidden=false;document.body.style.overflow="hidden"}
function tutup(){lb.hidden=true;document.body.style.overflow="";stop()}
function isi(){const f=list[pos];if(!f)return;$("#lbimg").innerHTML=img(f);$("#lt").textContent=f.title;$("#lm").textContent=`${f.album} · ${f.date} · ${pos+1}/${list.length}`;
  const k=likes[f.title]||{c:0,m:0},h=$("#lh");h.textContent=(k.m?"Disukai":"Suka")+(k.c?" ("+k.c+")":"");h.classList.toggle("liked",!!k.m);
  const d=$("#ld");f.src?(d.href=f.src,d.style.display=""):d.style.display="none";
  const b=$("#bar");b.classList.remove("go");void b.offsetWidth;if(timer)b.classList.add("go")}
const geser=d=>{pos=(pos+d+list.length)%list.length;isi()};
function start(){if(!list.length)return;if(lb.hidden)buka(0);stop();timer=setInterval(()=>geser(1),3500);$("#lplay").textContent="Berhenti";isi()}
function stop(){clearInterval(timer);timer=null;$("#lplay").textContent="Putar otomatis";$("#bar").classList.remove("go")}
$("#lx").onclick=tutup;$("#lp").onclick=()=>{geser(-1);timer&&start()};$("#ln").onclick=()=>{geser(1);timer&&start()};
$("#lplay").onclick=()=>timer?stop():start();$("#play").onclick=start;
$("#lh").onclick=e=>suka(list[pos],e.clientX,e.clientY);
lb.onclick=e=>{if(e.target===lb)tutup()};
let tx=null;lb.addEventListener("touchstart",e=>tx=e.touches[0].clientX);lb.addEventListener("touchend",e=>{if(tx!==null&&Math.abs(e.changedTouches[0].clientX-tx)>50)geser(e.changedTouches[0].clientX<tx?1:-1);tx=null});
addEventListener("keydown",e=>{if(lb.hidden){if(view==="flow"){if(e.key==="ArrowRight")mv(1);if(e.key==="ArrowLeft")mv(-1)}return}
  if(e.key==="Escape")tutup();if(e.key==="ArrowRight")geser(1);if(e.key==="ArrowLeft")geser(-1);if(e.key===" "){e.preventDefault();timer?stop():start()}});

/* Cari & tambah foto */
$("#q").oninput=e=>{cari=e.target.value.toLowerCase().trim();render()};
function tambah(files){[...files].filter(f=>f.type.startsWith("image/")).forEach(f=>FOTO.unshift({title:f.name.replace(/\.[^.]+$/,""),date:"Baru ditambah",album:"Candid",src:URL.createObjectURL(f)}));album="Semua";render()}
$("#file").onchange=e=>tambah(e.target.files);
let dc=0;addEventListener("dragenter",e=>{e.preventDefault();dc++;$("#drop").classList.add("on")});
addEventListener("dragleave",()=>{if(--dc<=0)$("#drop").classList.remove("on")});
addEventListener("dragover",e=>e.preventDefault());
addEventListener("drop",e=>{e.preventDefault();dc=0;$("#drop").classList.remove("on");tambah(e.dataTransfer.files)});

/* Pesan & kesan */
const warna=["#fff3a8","#ffc4dd","#bfe9ff","#c9f2c7","#e5d0ff"];
let notes=get("a23n",[{n:"Rina",m:"Jam kosong paling juara. Kangen banget!"},{n:"Dimas",m:"Naik gunung bareng itu momen terbaik."},{n:"Sari",m:"Terima kasih sudah jadi keluarga kedua."}]);
function rn(){$("#notes").innerHTML=notes.map((x,i)=>`<div class="note" style="--bgc:${warna[i%5]};--rot:${(i*5%7)-3}deg">${x.m.replace(/</g,"&lt;")}<b>— ${x.n.replace(/</g,"&lt;")}</b></div>`).join("")}
$("#kirim").onclick=e=>{const n=$("#nm").value.trim(),m=$("#ms").value.trim();if(!n||!m){(n?$("#ms"):$("#nm")).focus();return}notes.unshift({n,m});set("a23n",notes.slice(0,30));$("#nm").value=$("#ms").value="";rn();burst(e.clientX,e.clientY,36)};
rn();

/* Hero: parallax mouse, glow, klik judul */
const gl=$("#glow");addEventListener("mousemove",e=>{gl.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$$(".fl").forEach(f=>{const d=+getComputedStyle(f).getPropertyValue("--d");f.style.transform=`translate(${x*d*-2}px,${y*d*-2}px) rotate(${d/2}deg)`})});
const FOTO_HERO=["foto/pantai-selfie-2.jpg","foto/kompak-kaos-biru.jpg","foto/tenda-biru.jpg","foto/kompak-busana-2.jpg"];
$$(".fl").forEach((f,i)=>f.innerHTML=FOTO_HERO[i]?`<img src="${FOTO_HERO[i]}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 35%;display:block">`:ph(i+20));
$("#title").onclick=e=>burst(e.clientX,e.clientY,90);

setTema(tema);setView(view);
