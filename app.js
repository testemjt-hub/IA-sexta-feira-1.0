// Sexta-Feira frontend (pt-BR)
// Usa /api/chat para comunicação segura com OpenAI (servidor deve ter a chave)
const chatEl = document.getElementById('chat');
const btnSpeak = document.getElementById('btnSpeak');
const btnStop = document.getElementById('btnStop');
const btnClear = document.getElementById('btnClear');
const btnSend = document.getElementById('btnSend');
const textInput = document.getElementById('textInput');
const thinkingEl = document.getElementById('thinking');

let recognition;
let listening = false;

// face canvas simple animation
const canvas = document.getElementById('faceCanvas');
const ctx = canvas.getContext('2d');
let mouthOpen = 0;

function drawFace(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  // head
  ctx.fillStyle = '#cfe8ff';
  ctx.beginPath();
  ctx.ellipse(160,120,110,120,0,0,Math.PI*2);
  ctx.fill();
  // eyes
  ctx.fillStyle = '#001';
  ctx.beginPath();
  ctx.ellipse(120,90,14,12,0,0,Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(200,90,14,12,0,0,Math.PI*2);
  ctx.fill();
  // mouth
  ctx.fillStyle = '#a00';
  let h = 8 + mouthOpen*32;
  ctx.beginPath();
  ctx.ellipse(160,170,48,h,0,0,Math.PI*2);
  ctx.fill();
}
function animate(){
  mouthOpen *= 0.85;
  drawFace();
  requestAnimationFrame(animate);
}
animate();

// Speech recognition (webkit)
if('webkitSpeechRecognition' in window || 'SpeechRecognition' in window){
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.lang = 'pt-BR';
  recognition.interimResults = false;
  recognition.onresult = (e) => {
    const text = e.results[0][0].transcript;
    addMessage('user', text);
    sendToServer(text);
  };
  recognition.onend = () => { listening=false; btnSpeak.textContent='🎤 Falar'; };
}

// Speech synthesis
function speakText(text){
  if(!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = 'pt-BR';
  utt.onstart = () => { mouthOpen = 1.5; thinkingEl.classList.add('hidden'); };
  utt.onend = () => { mouthOpen = 0; };
  window.speechSynthesis.speak(utt);
}

// UI helpers
function addMessage(who, text){
  const el = document.createElement('div');
  el.className = 'bubble ' + (who==='user'?'user':'ai');
  el.textContent = text;
  chatEl.appendChild(el);
  chatEl.scrollTop = chatEl.scrollHeight;
}

// server communication
async function sendToServer(message){
  thinkingEl.classList.remove('hidden');
  try{
    const res = await fetch('/api/chat', {
      method:'POST',
      headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify({message})
    });
    const data = await res.json();
    const reply = data.reply || 'Desculpe, sem resposta.';
    addMessage('ai', reply);
    speakText(reply);
  }catch(err){
    addMessage('ai','Erro de conexão: '+err.message);
  }finally{
    thinkingEl.classList.add('hidden');
  }
}

// event handlers
btnSpeak.onclick = () => {
  if(!recognition) { alert('Seu navegador não suporta reconhecimento de voz.'); return; }
  if(!listening){ recognition.start(); listening=true; btnSpeak.textContent='… ouvindo'; }
  else { recognition.stop(); listening=false; btnSpeak.textContent='🎤 Falar'; }
};
btnStop.onclick = () => { window.speechSynthesis.cancel(); mouthOpen=0; };
btnClear.onclick = () => { chatEl.innerHTML=''; };
btnSend.onclick = () => {
  const t = textInput.value.trim(); if(!t) return;
  addMessage('user', t);
  textInput.value='';
  sendToServer(t);
};

// allow pressing Enter
textInput.addEventListener('keydown', (e)=>{ if(e.key==='Enter'){ btnSend.click(); }});
