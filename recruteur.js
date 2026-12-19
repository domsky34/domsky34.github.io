"use strict";
const base="https://domsky34.github.io/recruteur.html";
async function copy(url,button){const status=document.getElementById("copy-status");try{await navigator.clipboard.writeText(url);status.textContent="Lien copié : "+url;button.textContent="Lien copié";setTimeout(()=>{button.textContent=button.id==="copy-page"?"Copier le lien recruteur":"Copier le lien ciblé"},1800)}catch{status.textContent="Copie automatique indisponible. Lien à copier manuellement : "+url;status.scrollIntoView({block:"nearest"})}}
document.getElementById("copy-page").addEventListener("click",e=>copy(base,e.currentTarget));
document.querySelectorAll(".copy-role").forEach(button=>button.addEventListener("click",()=>{const role=button.dataset.role;if(["soc","grc","cloud","infra"].includes(role))copy(base+"#"+role,button)}));
document.getElementById("print").addEventListener("click",()=>window.print());
