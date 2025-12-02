// Configuración de intentos
const MAX_ATTEMPTS = 5; // intentos permitidos
const LOCK_MINUTES = 5; // minutos de bloqueo
const STORAGE_ATT = 'login_failedAttempts';
const STORAGE_LOCK = 'login_lockUntil';

const form = document.getElementById('loginForm');
const statusInfo = document.getElementById('statusInfo');

function getFailed(){ return parseInt(localStorage.getItem(STORAGE_ATT) || '0',10) }
function setFailed(n){ localStorage.setItem(STORAGE_ATT, String(n)) }
function clearFailed(){ localStorage.removeItem(STORAGE_ATT) }
function getLockUntil(){ const v = localStorage.getItem(STORAGE_LOCK); return v ? parseInt(v,10) : 0 }
function setLockUntil(ts){ localStorage.setItem(STORAGE_LOCK, String(ts)) }
function clearLock(){ localStorage.removeItem(STORAGE_LOCK) }

function remainingLockSeconds(){ const until = getLockUntil(); if(!until) return 0; return Math.max(0, Math.ceil((until - Date.now())/1000)); }

function showToast(msg){
  const t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style,{position:'fixed',left:'50%',top:'18px',transform:'translateX(-50%)',background:'rgba(2,6,23,0.9)',color:'#eaf6ff',padding:'10px 16px',borderRadius:'10px',zIndex:9999});
  document.body.appendChild(t);
  setTimeout(()=> t.remove(),2500);
}

function updateStatus(){
  const failed = getFailed();
  const rem = remainingLockSeconds();
  if(rem>0){
    const min = Math.ceil(rem/60);
    statusInfo.textContent = `Bloqueado. Intenta de nuevo en ${min} minuto(s).`;
  } else if(failed>0){
    statusInfo.textContent = `Intentos fallidos: ${failed} / ${MAX_ATTEMPTS}`;
  } else {
    statusInfo.textContent = `Máx. ${MAX_ATTEMPTS} intentos, bloqueo ${LOCK_MINUTES} minutos (cliente, demo)`;
  }
}

// Inicializar estado
if(remainingLockSeconds()<=0){ clearLock() }
updateStatus();

form.addEventListener('submit', e=>{
  e.preventDefault();

  const lockRem = remainingLockSeconds();
  if(lockRem>0){
    const mins = Math.ceil(lockRem/60);
    return showToast(`Cuenta temporalmente bloqueada. Espera ${mins} min.`);
  }

  const user = document.getElementById('user').value.trim();
  const pwd = document.getElementById('password').value;
  if(!user){ return showToast('Introduce usuario o email') }
  if(!pwd){ return showToast('Introduce la contraseña') }

  // DEMO: credenciales válidas son user: demo, password: demo123
  const valid = (user === 'demo' && pwd === 'demo123');

  if(valid){
    clearFailed(); clearLock(); updateStatus();
    showToast('Inicio de sesión correcto (demo)');
    // redirigir a verificación
    setTimeout(()=> { window.location.href = 'verificacion.html'; }, 700);
  } else {
    // fallo: contar intentos
    let failed = getFailed() + 1;
    setFailed(failed);
    if(failed >= MAX_ATTEMPTS){
      const until = Date.now() + LOCK_MINUTES*60*1000;
      setLockUntil(until);
      showToast(`Has excedido ${MAX_ATTEMPTS} intentos. Bloqueado ${LOCK_MINUTES} minutos.`);
    } else {
      showToast(`Credenciales incorrectas. Intentos: ${failed} / ${MAX_ATTEMPTS}`);
    }
    updateStatus();
  }
});
