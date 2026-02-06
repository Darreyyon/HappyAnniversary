const pages = document.querySelectorAll('.page');
let current = 0;

/* ================= PAGE NAV ================= */
function nextPage(){
  pages[current].classList.remove('active');
  current++;

  if(current < pages.length){
    pages[current].classList.add('active');

    // kalau masuk halaman countdown → confetti
    if(pages[current].querySelector('#countdownBox')){
      setTimeout(launchConfetti, 600);
    }
  }
}

/* ================= LETTER ================= */
function openLetter(){
  document.querySelector('.envelope').classList.toggle('open');
}

/* ================= COUNTDOWN ================= */
const target = new Date("February 6, 2026 07:10:00").getTime();
const daysEl = document.getElementById("days");
const timeEl = document.getElementById("time");

setInterval(()=>{
  if(!daysEl || !timeEl) return;

  const now = Date.now();
  const diff = target - now;

  if(diff <= 0){
    daysEl.innerText = "0";
    timeEl.innerText = "00:00:00";
    return;
  }

  const d = Math.floor(diff / (1000*60*60*24));
  const h = Math.floor((diff / (1000*60*60)) % 24);
  const m = Math.floor((diff / (1000*60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  daysEl.innerText = d;
  timeEl.innerText =
    `${String(h).padStart(2,'0')}:`+
    `${String(m).padStart(2,'0')}:`+
    `${String(s).padStart(2,'0')}`;
},1000);

/* ================= CONFETTI ================= */
function launchConfetti(){
  const box = document.getElementById("countdownBox");
  const confetti = document.getElementById("confetti");
  if(!box || !confetti) return;

  const rect = box.getBoundingClientRect();
  const cx = rect.left + rect.width/2;
  const cy = rect.top + rect.height/2;

  for(let i=0;i<40;i++){
    const el = document.createElement("div");
    el.className = "confetti-heart";
    el.innerHTML = Math.random() > 0.5 ? "💗" : "🌸";

    el.style.left = cx+"px";
    el.style.top = cy+"px";
    el.style.setProperty("--x", (Math.random()*400-200)+"px");
    el.style.setProperty("--y", (Math.random()*400-200)+"px");

    confetti.appendChild(el);
    setTimeout(()=>el.remove(),1800);
  }
}

/* ================= BACKGROUND HEARTS ================= */
function createHeart(){
  const el = document.createElement("span");
  el.innerHTML="💗";
  el.style.left=Math.random()*100+"vw";
  el.style.fontSize=Math.random()*20+10+"px";
  el.style.animationDuration=Math.random()*5+5+"s";
  document.getElementById("hearts").appendChild(el);
  setTimeout(()=>el.remove(),10000);
}

function createFlower(){
  const el=document.createElement("span");
  el.innerHTML="🌸";
  el.style.left=Math.random()*100+"vw";
  el.style.fontSize=Math.random()*25+15+"px";
  el.style.animationDuration=Math.random()*6+6+"s";
  document.getElementById("flowers").appendChild(el);
  setTimeout(()=>el.remove(),12000);
}

setInterval(createHeart,300);
setInterval(createFlower,600);

/* ================= PHOTO STACK ================= */
const stack = document.getElementById("photoStack");
if(stack){
  stack.addEventListener("click",()=>{
    const img=stack.children[0];
    img.classList.add("to-back");

    setTimeout(()=>{
      img.classList.remove("to-back");
      img.classList.add("go-back");
    },400);

    setTimeout(()=>{
      img.classList.remove("go-back");
      stack.appendChild(img);
    },900);
  });
}

function goToFlowers(){
  window.location.href = "flowers.html";
}
if (pages[current].querySelector('#countdownBox')) {
  setTimeout(() => {
    launchConfetti();
  }, 400);
}

