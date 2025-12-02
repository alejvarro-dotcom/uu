const form = document.getElementById('registerForm');

function showToast(msg){
  const t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style,{position:'fixed',left:'50%',top:'18px',transform:'translateX(-50%)',background:'rgba(2,6,23,0.9)',color:'#eaf6ff',padding:'10px 16px',borderRadius:'10px',zIndex:9999});
  document.body.appendChild(t);
  setTimeout(()=> t.remove(),3000);
}

form.addEventListener('submit', e=>{
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  const pwd = document.getElementById('password').value;
  const confirm = document.getElementById('confirm').value;

  if(!username){ return showToast('Introduce un nombre de usuario') }
  if(!email){ return showToast('Introduce un email válido') }
  if(pwd.length < 6){ return showToast('La contraseña debe tener al menos 6 caracteres') }
  if(pwd !== confirm){ return showToast('Las contraseñas no coinciden') }

  // Demo: aquí podrías hacer fetch('/api/register', {...})
  showToast('Cuenta creada correctamente (modo demo)');
  form.reset();
  // ir a la página de inicio de sesión para que el usuario inicie sesión
  setTimeout(()=> { window.location.href = 'signin.html'; }, 800);
});
