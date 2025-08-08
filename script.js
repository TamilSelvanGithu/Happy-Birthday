// Simple interactive birthday site script

// Helper: read URL param ?name=...
function getQueryParam(key){
  const url = new URL(window.location.href);
  return url.searchParams.get(key);
}

// Set name in DOM
function setName(name){
  const clean = (name || "").trim();
  const display = clean || "Ponvishnuvarthini J";
  document.getElementById("namePlaceholder").textContent = display;
  document.getElementById("title").textContent = `Happy Birthday, ${display}`;
  document.getElementById("greeting").innerHTML = `Happy Birthday, <span id="namePlaceholder2">${display}</span>`;
}

// Confetti
function throwConfetti(){
  // Use canvas-confetti (loaded from CDN)
  if(window.confetti){
    // multiple bursts
    const duration = 1500;
    const end = Date.now() + duration;
    (function frame(){
      window.confetti({
        particleCount: 6,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      window.confetti({
        particleCount: 6,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    }());
  } else {
    alert("Confetti library not loaded.");
  }
}

// Share fallback
async function sharePage(){
  const name = document.getElementById("namePlaceholder").textContent;
  const shareText = `Happy Birthday ${name}! Open this link: ${window.location.href}`;
  if(navigator.share){
    try{
      await navigator.share({title:`Happy Birthday ${name}`, text: shareText, url: window.location.href});
    }catch(e){ /* user canceled or failed */ }
  } else {
    // copy to clipboard fallback
    try{
      await navigator.clipboard.writeText(shareText);
      alert("Share text copied to clipboard — paste into WhatsApp/Telegram to send!");
    }catch(e){
      prompt("Copy this link to share:", window.location.href);
    }
  }
}

// Music controls
const bgSong = document.getElementById("bgSong");
const playBtn = document.getElementById("playSongBtn");

function updatePlayButton(){
  if(!bgSong || bgSong.children.length === 0){
    playBtn.disabled = true;
    playBtn.textContent = "No Song";
    return;
  }
  playBtn.disabled = false;
  playBtn.textContent = bgSong.paused ? "▶️ Play Song" : "⏸️ Pause Song";
}

playBtn.addEventListener("click", ()=>{
  if(bgSong.paused) bgSong.play();
  else bgSong.pause();
  updatePlayButton();
});
if(bgSong){
  bgSong.addEventListener('play', updatePlayButton);
  bgSong.addEventListener('pause', updatePlayButton);
  bgSong.addEventListener('ended', updatePlayButton);
  updatePlayButton();
}

// Wire up UI
document.getElementById("confettiBtn").addEventListener("click", throwConfetti);
document.getElementById("shareBtn").addEventListener("click", sharePage);

const setBtn = document.getElementById("setNameBtn");
const nameInput = document.getElementById("nameInput");
setBtn.addEventListener("click", ()=>{
  setName(nameInput.value);
  // add name to URL so it's shareable
  const url = new URL(window.location.href);
  url.searchParams.set('name', nameInput.value || '');
  window.history.replaceState({}, '', url);
});
nameInput.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter'){ setBtn.click(); }
});

// Auto populate from URL param
const suggestedName = getQueryParam('name');
if(suggestedName){
  setName(decodeURIComponent(suggestedName));
  nameInput.value = decodeURIComponent(suggestedName);
} else {
  setName("Ponvishnuvarthini J");
}

// small UX: trigger confetti shortly after load
window.addEventListener('load', ()=>{
  // subtle delay
  setTimeout(()=>{ try{ throwConfetti(); } catch(e){} }, 700);
});
