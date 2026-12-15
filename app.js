// Configuration: ajouter le lien Calendly ici quand il est prêt
const CALENDLY_URL = "https://calendly.com/mowconcept-info/30min";
const CONTACT_EMAIL = "info@mowconcept.ch";

// Menu mobile
const b=document.querySelector(".burger"),m=document.querySelector(".menu");
if(b){b.addEventListener("click",()=>m.classList.toggle("open"));m.addEventListener("click",e=>{if(e.target.tagName==="A")m.classList.remove("open")})}

// Avant / après
document.querySelectorAll(".ba").forEach(el=>{
  const r=el.querySelector("input"),a=el.querySelector(".after"),bar=el.querySelector(".bar");
  const set=v=>{a.style.clipPath=`inset(0 0 0 ${v}%)`;bar.style.left=v+"%"};
  r.addEventListener("input",()=>set(r.value));set(50);
});

// Consentement cookies
const KEY="mow_consent";
const cc=document.getElementById("cc");
function consent(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function setConsent(v){try{localStorage.setItem(KEY,v)}catch(e){}if(cc)cc.style.display="none";applyConsent()}
function applyConsent(){
  const box=document.getElementById("calendly-box");
  if(!box||!CALENDLY_URL)return;
  if(consent()==="all"){
    if(!box.dataset.loaded){box.dataset.loaded=1;
      const s=document.createElement("script");s.src="https://assets.calendly.com/assets/external/widget.js";s.async=true;document.body.appendChild(s);
      box.innerHTML=`<div class="calendly-inline-widget" data-url="${CALENDLY_URL}" style="min-width:300px;height:700px"></div>`;
      // recharge le widget une fois le script chargé
    }
  } else {
    box.innerHTML=`<p class="note">Le calendrier de réservation est fourni par Calendly, qui peut déposer des cookies. <a href="#" id="allow-cal">Autoriser et afficher le calendrier</a> ou utilisez le formulaire ci-dessus.</p>`;
    const l=document.getElementById("allow-cal");if(l)l.onclick=e=>{e.preventDefault();setConsent("all")};
  }
}
if(cc){if(!consent())cc.style.display="block";
  document.getElementById("cc-ok").onclick=()=>setConsent("all");
  document.getElementById("cc-no").onclick=()=>setConsent("essential");}
document.querySelectorAll("[data-cookies]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();if(cc)cc.style.display="block"}));
applyConsent();
if(!CALENDLY_URL){const box=document.getElementById("calendly-box");if(box)box.remove()}

// Formulaire de réservation -> ouvre le client mail avec le message prérempli
const f=document.getElementById("resa");
if(f){f.addEventListener("submit",e=>{
  e.preventDefault();
  if(f.website.value)return; // anti-spam
  const d=Object.fromEntries(new FormData(f));
  const body=[`Nom : ${d.nom}`,`Téléphone : ${d.tel}`,`Email : ${d.email}`,`Service : ${d.service}`,`Localité : ${d.lieu}`,`Date souhaitée : ${d.date||"à convenir"}`,`Urgence : ${d.urgence?"Oui":"Non"}`,"",d.message||""].join("\n");
  const subj=`Demande de réservation : ${d.service}${d.urgence?" (URGENT)":""}`;
  location.href=`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  document.getElementById("ok").style.display="block";
})}

// Visionneuse photos
const lb=document.createElement("div");lb.id="lb";lb.innerHTML="<img alt=''>";document.body.appendChild(lb);
document.querySelectorAll("[data-lb]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();lb.querySelector("img").src=a.href;lb.querySelector("img").alt=a.querySelector("img").alt;lb.style.display="grid"}));
lb.addEventListener("click",()=>lb.style.display="none");
document.addEventListener("keydown",e=>{if(e.key==="Escape")lb.style.display="none"});
