"use strict";
const labels={SOC:"SOC & SIEM",Cloud:"Cloud & DevSecOps",Audit:"Audit & AD",Infra:"Infrastructures",GRC:"Gouvernance"};
const statusLabels={parcours:"Issu du parcours",plan:"À réaliser / approfondir"};
const grid=document.querySelector("#projects-grid"),filters=document.querySelector("#filters"), search=document.querySelector("#search"),status=document.querySelector("#status"),count=document.querySelector("#count"),dialog=document.querySelector("#detail"), detail=document.querySelector("#detail-content");
let category="all",lastButton=null;
const create=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
const buttons=[];
for(const [id,label] of [["all","Tous"],...Object.entries(labels)]){
 const b=create("button","",label);b.type="button";b.setAttribute("aria-pressed",id==="all");b.addEventListener("click",()=>{category=id;buttons.forEach(x=>x[1].setAttribute("aria-pressed",String(x[0]===category)));render()});buttons.push([id,b]);filters.append(b);
}
const normalize=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function taglist(p){const t=create("div","tags");p.tags.forEach(v=>t.append(create("span","tag",v)));return t}
function openProject(p,button){
 lastButton=button;detail.replaceChildren();
 const cat=create("p","eyebrow",labels[p.category]);detail.append(cat,create("h2","",p.title));detail.querySelector("h2").id="detail-title";
 detail.append(create("span","state "+p.status,statusLabels[p.status]),taglist(p));
 detail.append(create("h3","","Problématique"),create("p","",p.summary),create("h3","","Contexte et contribution"),create("p","",p.context),create("h3","","Documentation et preuves à réunir"),create("p","",p.evidence));
 detail.append(create("p","notice",p.status==="parcours"?"Fiche issue du parcours : étude disponible ; vérifier les contributions et preuves dans chaque fiche.":"Projet prévu ou à approfondir : aucune réalisation ni résultat n'est revendiqué."));
 if(p.caseStudy){const link=create("a","primary","Lire l’étude de cas complète ↗");link.href=p.caseStudy;detail.append(link);}
 if(p.id<=40){const tool=create("a","secondary","Exécuter l’outil associé ↗");tool.href="labs/workbench/index.html?id="+p.id;detail.append(tool);}
 dialog.showModal();document.querySelector("#close").focus();
}
function render(){
 let q=normalize(search.value.trim());
 const items=projects.filter(p=>(category==="all"||p.category===category)&&(status.value==="all"||p.status===status.value)&&(!q||normalize([p.title,p.summary,p.context,...p.tags,labels[p.category]].join(" ")).includes(q)));
 count.textContent=items.length+" projet"+(items.length===1?"":"s")+" affiché"+(items.length===1?"":"s")+" sur "+projects.length;
 grid.replaceChildren();
 for(const p of items){
  const b=create("button","project");b.type="button";
  const top=create("div","project-top");top.append(create("span","category",labels[p.category]),create("span","state "+p.status,statusLabels[p.status]));
  b.append(top,create("h3","",p.title),create("p","",p.summary),taglist(p),create("span","open-label","Ouvrir la fiche ↗"));
  if(p.caseStudy)b.querySelector(".open-label").textContent=p.id<=40?"Étude et outil exécutable ↗":"Ouvrir l’aperçu ↗";
  b.addEventListener("click",()=>openProject(p,b));grid.append(b);
 }
 if(!items.length)grid.append(create("p","empty","Aucun projet trouvé. Essaie un autre mot-clé ou filtre."));
}
search.addEventListener("input",render);status.addEventListener("change",render);
document.querySelector("#close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener("close",()=>lastButton?.focus());
const menu=document.querySelector(".menu"),nav=document.querySelector(".navlinks");menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}));
render();
