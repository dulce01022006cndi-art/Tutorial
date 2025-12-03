// js/app.js
window.addEventListener("load", () => {
    const loader = document.getElementById("loading-screen");
    setTimeout(() => {
        loader.style.display = "none";
    }, 2500);
});

document.addEventListener('DOMContentLoaded', ()=>{
  const sessionRaw = localStorage.getItem('session_demo');
  if(!sessionRaw) return;
  try{
    const s = JSON.parse(sessionRaw);
    // Insertar saludo y logout en el header si existe
    const nav = document.querySelector('.nav');
    if(nav){
      const span = document.createElement('span');
      span.textContent = 'Hola, ' + (s.name || s.email);
      span.style.marginLeft = '12px';
      span.style.fontWeight = '600';
      nav.appendChild(span);

      const btn = document.createElement('button');
      btn.textContent = 'Cerrar sesión';
      btn.style.marginLeft = '12px';
      btn.style.padding = '6px 10px';
      btn.style.borderRadius = '8px';
      btn.style.border = 'none';
      btn.style.cursor = 'pointer';
      btn.style.background = 'transparent';
      btn.style.color = '#fff';
      btn.onclick = ()=>{
        localStorage.removeItem('session_demo');
        location.href = 'login.html';
      }
      nav.appendChild(btn);
    }
  }catch(e){}
});
