// js/validate.js
async function hashText(text){
  const enc = new TextEncoder();
  const data = enc.encode(text);
  const h = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(h)).map(b=>b.toString(16).padStart(2,'0')).join('');
}

function getUsers(){
  try { return JSON.parse(localStorage.getItem('users_demo')||'[]'); }
  catch(e){ return []; }
}
function saveUsers(users){ localStorage.setItem('users_demo', JSON.stringify(users)); }
function setSession(email,name){ localStorage.setItem('session_demo', JSON.stringify({email,name,ts:Date.now()})); }
function getSession(){ try{ return JSON.parse(localStorage.getItem('session_demo')) }catch(e){ return null } }

// Registro
document.addEventListener('DOMContentLoaded', ()=>{
  const regForm = document.getElementById('registerForm');
  if(regForm){
    regForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const name = document.getElementById('nombre').value.trim();
      const email = document.getElementById('correo').value.trim().toLowerCase();
      const p1 = document.getElementById('pass1').value;
      const p2 = document.getElementById('pass2').value;
      if(!name || !email || !p1){ alert('Completa todos los campos'); return; }
      if(p1 !== p2){ alert('Las contraseñas no coinciden'); return; }
      const users = getUsers();
      if(users.find(u=>u.email===email)){ alert('Ya existe una cuenta con ese correo'); return; }
      const ph = await hashText(p1);
      users.push({name,email,password:ph,created:Date.now()});
      saveUsers(users);
      setSession(email,name);
      alert('Registro exitoso. Sesión iniciada.');
      location.href = 'index.html';
    });
  }

  // Login
  const logForm = document.getElementById('loginForm');
  if(logForm){
    logForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const pwd = document.getElementById('loginPass').value;
      const users = getUsers();
      const user = users.find(u=>u.email===email);
      if(!user){ alert('Usuario no encontrado'); return; }
      const ph = await hashText(pwd);
      if(ph !== user.password){ alert('Contraseña incorrecta'); return; }
      setSession(user.email,user.name);
      alert('¡Bienvenido, '+user.name+'!');
      location.href = 'index.html';
    });
  }

  // Protección simple de páginas
  const body = document.body;
  if(body && body.dataset && body.dataset.requireLogin === 'true'){
    const s = getSession();
    if(!s){ alert('Debes iniciar sesión para ver esta página'); location.href = 'login.html'; }
  }
});
