import {labs,execute} from "./engine.mjs";
const $=id=>document.getElementById(id);
let current, latest=null;
const catalog=typeof projects!=="undefined"?projects:[];
const meta=id=>catalog.find(x=>x.id===id)||{title:"Projet "+id,category:"",caseStudy:""};
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function el(type,text,cls){let n=document.createElement(type);n.textContent=text;if(cls)n.className=cls;return n}
function showList(){const term=norm($("filter").value.trim()),category=$("category").value;
 let matches=labs.filter(l=>(!category||meta(l.id).category===category)&&norm(l.title+" "+meta(l.id).title+" "+l.description).includes(term));
 $("count").textContent=matches.length+" modules";
 $("modules").replaceChildren(...matches.map(l=>{let b=el("button",String(l.id).padStart(2,"0")+" · "+meta(l.id).title,"wb-module");b.type="button";b.setAttribute("aria-pressed",String(current?.id===l.id));b.addEventListener("click",()=>select(l.id));return b}));
}
function select(id){current=labs.find(l=>l.id===Number(id))||labs[0];latest=null;const m=meta(current.id);
 $("module-head").replaceChildren(el("p",m.title,"eyebrow"),el("h2",current.title),el("p",current.description));
 $("input").value=JSON.stringify(current.input,null,2);$("status").textContent="Prêt — exemple synthétique chargé.";$("result").textContent="Exécutez le traitement pour afficher le résultat.";$("export").disabled=true;
 $("case-link").href=m.caseStudy?"../../"+m.caseStudy:"../../index.html#projets";
 let u=new URL(location.href);u.searchParams.set("id",current.id);history.replaceState(null,"",u);
 showList();
}
function run(){latest=null;$("export").disabled=true;try{let raw=$("input").value;if(raw.length>150000)throw Error("Entrée trop volumineuse (150 000 caractères maximum).");let input=JSON.parse(raw);let result=execute(current.id,input);latest={module:current.id,title:current.title,input,result,mode:"Calcul local sur données saisies"};$("result").textContent=JSON.stringify(result,null,2);$("status").textContent="Traitement exécuté avec succès — résultat calculé à partir de l’entrée.";$("export").disabled=false}catch(e){$("status").textContent="Erreur : "+e.message;$("result").textContent="Aucun résultat valide."}}
$("run").addEventListener("click",run);$("reset").addEventListener("click",()=>select(current.id));$("filter").addEventListener("input",showList);$("category").addEventListener("change",showList);
$("input").addEventListener("input",()=>{latest=null;$("export").disabled=true;$("status").textContent="Entrée modifiée : relancez le traitement.";});
$("export").addEventListener("click",()=>{if(!latest)return;let url=URL.createObjectURL(new Blob([JSON.stringify(latest,null,2)],{type:"application/json"})),a=document.createElement("a");a.href=url;a.download="domsky-module-"+latest.module+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
select(new URLSearchParams(location.search).get("id")||1);
