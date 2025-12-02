const form = document.getElementById('verifyForm');
const codeInput = document.getElementById('code');
const verifyBtn = document.getElementById('verifyBtn');
const resendBtn = document.getElementById('resendBtn');

function showToast(msg, time=2500){
  const t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style,{position:'fixed',left:'50%',top:'18px',transform:'translateX(-50%)',background:'rgba(2,6,23,0.9)',color:'#eaf6ff',padding:'10px 16px',borderRadius:'10px',zIndex:9999});
  document.body.appendChild(t);
  setTimeout(()=> t.remove(),time);
}

// Simulación: código correcto
const CORRECT_CODE = '123456';
let attempts = 0;

form.addEventListener('submit', e=>{
  e.preventDefault();
  const code = codeInput.value.trim();
  if(!code){ return showToast('Introduce el código') }
  verifyBtn.disabled = true;
  verifyBtn.textContent = 'Verificando...';

  // simulamos una petición
  setTimeout(()=>{
    if(code === CORRECT_CODE){
      showToast('Código correcto. Cuenta verificada.');
      // mostrar estado y redirigir al home
      verifyBtn.textContent = 'Correcto';
      setTimeout(()=> { window.location.href = 'home.html'; }, 800);
    } else {
      attempts += 1;
      showToast('Código incorrecto. Intenta de nuevo.');
      verifyBtn.textContent = 'VERIFICANDO...';
      if(attempts >= 3){
        showToast('Demasiados intentos. Revisa tu correo o reenvía el código.');
      }
    }
    verifyBtn.disabled = false;
  }, 900);
});

resendBtn.addEventListener('click', ()=>{
  // simulamos reenvío y bloqueo corto del botón
  resendBtn.disabled = true;
  showToast('Código reenviado (modo demo)');
  let wait = 20; // segundos
  const orig = resendBtn.textContent;
  resendBtn.textContent = `espera ${wait}s`;
  const iv = setInterval(()=>{
    wait -= 1;
    if(wait<=0){ clearInterval(iv); resendBtn.disabled = false; resendBtn.textContent = orig; }
    else resendBtn.textContent = `espera ${wait}s`;
  }, 1000);
});
