'use strict';

const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const de = new URLSearchParams(location.search).get('lang') === 'de';
const t = (fr, german) => de ? german : fr;
const locale = t('fr-FR','de-DE');
if (de) {
  document.documentElement.lang = 'de';
  document.title = 'Anthony Meisburger — Zauberer im Elsass | Show & Close-up';
  $$('[data-de]').forEach(node => node.textContent=node.dataset.de);
  $$('[data-aria-de]').forEach(node => node.setAttribute('aria-label',node.dataset.ariaDe));
  $('.lang-btn span').textContent = 'DE';
}
$('.languages a[lang='+document.documentElement.lang+']').classList.add('active');

const paths = {
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7.5 3v4m9-4v4M3 10.5h18M8 15h.1M12 15h.1M16 15h.1"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.5 12h19"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  mail:'<rect x="2.2" y="4.6" width="19.6" height="14.8" rx="2.6"/><path d="m3 6 8 6.1q1 .7 2 0L21 6"/>',
  pin:'<path d="M12 22S4.4 15 4.4 9.5a7.6 7.6 0 1 1 15.2 0C19.6 15 12 22 12 22Z"/><circle cx="12" cy="9.5" r="2.65"/>',
  prev:'<path d="m15 6-6 6 6 6"/>',
  next:'<path d="m9 6 6 6-6 6"/>',
  play:'<path d="M6 4Q6 2 8 3l13 8q1.6 1 0 2L8 21Q6 22 6 20z" fill="currentColor" stroke="none"/>',
  pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',
  menu:'<path d="M3 7h18M3 13h18M10 19h11"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  close:'<path d="m5 5 14 14m0-14L5 19"/>',
  book:'<path d="M2 4.7Q7 3 12 6q5-3 10-1.3v14Q17 17 12 20q-5-3-10-1.3ZM12 6v14"/>',
  phone:'<path d="M8.2 3.8 10 8c.5 1.4-1.4 2.4-2.2 3.2a13 13 0 0 0 5 5c.8-.8 1.8-2.7 3.2-2.2l4.2 1.8c1.7.7.9 3.9.1 4.7-5 5-21.8-11.8-16.8-16.8.8-.8 4-1.6 4.7.1Z"/>',
  facebook:'<path fill="currentColor" stroke="none" d="M13.8 22V13.4h3.1l.5-3.5h-3.6V7.5q0-2 2-2h1.8V2.4C16.9 2.3 16 2 14.5 2c-2.9 0-4.9 1.8-4.9 5V10h-3v3.4h3V22Z"/>',
  pen:'<path d="M4 20l5-1 12-12q1-1 0-2l-2-2q-1-1-2 0L5 15zM15 5l4 4M4 20h15"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>'
};
const icon = name => '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
$$('[data-icon]').forEach(el => el.outerHTML=icon(el.dataset.icon));

const langButton=$('.lang-btn'), burger=$('.burger'), menu=$('#menu');
function toggleLanguage(open) {
  langButton.setAttribute('aria-expanded',open);
  $('#languages').hidden=!open;
  $$('.languages a').forEach(a=>a.hash=location.hash);
}
function toggleMenu(open) {
  menu.classList.toggle('open',open);
  burger.setAttribute('aria-expanded',open);
  burger.innerHTML=icon(open?'close':'menu');
}
langButton.onclick=()=>toggleLanguage($('#languages').hidden);
burger.onclick=()=>toggleMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{
  if(!e.target.closest('.lang')) toggleLanguage(false);
  if(!e.target.closest('.burger')) toggleMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){toggleLanguage(false);toggleMenu(false);}
});
const slides=$$('.slide');
let current=0;
function moveSlide(step){
  current=(current+step+slides.length)%slides.length;
  slides.forEach((s,i)=>s.classList.toggle('active',current===i));
  $('.progress span').textContent=String(current+1).padStart(2,'0');
  $('.rail').style.setProperty('--offset',(current*100)+'%');
}
$$('[data-move]').forEach(button=>button.onclick=()=>moveSlide(+button.dataset.move));
function onSwipe(el,fn) {
  let x,y;
  el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;},{passive:true});
  el.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
    if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.7)fn(dx>0?-1:1);
  },{passive:true});
}
onSwipe($('.hero'),moveSlide);
for(let n=0;n<55;n++){
  const p=document.createElement('i'),size=.9+Math.random()*1.7;
  p.style.cssText=`left:${Math.random()*64}%;top:${5+Math.random()*86}%;width:${size}px;height:${size}px;opacity:${.22+Math.random()*.55};animation-delay:-${Math.random()*10}s`;
  $('.motes').append(p);
}

const programs=[
  {name:'Close-up',sub:t('Magie de proximité','Tischzauberei'),img:204,
   intro:t('Pendant le cocktail ou entre deux plats, je passe de groupe en groupe. Une carte change de place, un anneau se libère. Tout se joue à quelques centimètres des yeux de vos invités, parfois même dans leurs mains.','Beim Empfang oder zwischen den Gängen gehe ich von Tisch zu Tisch. Eine Karte wandert, ein Ring löst sich. Alles geschieht direkt vor den Augen Ihrer Gäste, manchmal sogar in ihren Händen.'),
   detail:t('Une formule pour les mariages, les repas de famille, les soirées d’entreprise, les salons professionnels et les inaugurations.','Für Hochzeiten, Familienfeste, Firmenfeiern, Messen und Eröffnungen.')},
  {name:t('Magie de scène','Bühnenmagie'),sub:t('Spectacle tout public','Eine Show für alle'),img:96,
   intro:t('Les anneaux s’entrelacent et les spectateurs deviennent mes complices. Sur scène, je mêle humour et illusions visuelles dans un spectacle où petits et grands ont leur rôle à jouer.','Ringe verketten sich und die Zuschauer werden zu meinen Mitspielern. Die Show verbindet Humor und visuelle Illusionen. Kinder und Erwachsene machen mit.'),
   detail:t('Pour les fêtes de village, arbres de Noël, écoles, associations, comités des fêtes et repas de fin d’année. Le programme s’adapte à votre public et à votre salle.','Für Dorffeste, Weihnachtsfeiern, Schulen, Vereine und Jahresabschlussfeiern. Ich passe das Programm Ihrem Publikum und Ihrem Veranstaltungsort an.')},
  {name:t('Magie pour enfants','Kinderzauberei'),sub:t('Anniversaires dès 6 ans','Geburtstage ab 6 Jahren'),img:149,
   intro:t('À partir de 6 ans, les enfants montent sur scène à mes côtés, proposent des solutions et font eux-mêmes de la magie. Les rires et les surprises rythment le spectacle.','Ab sechs Jahren dürfen Kinder mit auf die Bühne kommen, Lösungen vorschlagen und selbst zaubern. Lachen und Staunen begleiten die ganze Show.'),
   detail:t('Pour un goûter d’anniversaire, la formule comprend un spectacle de 45 minutes et des sculptures sur ballons. J’interviens aussi dans les écoles et les accueils périscolaires.','Das Geburtstagsprogramm umfasst 45 Minuten Zaubershow und Ballonfiguren. Ich trete auch in Schulen und in der Nachmittagsbetreuung auf.')}
];
const imgPath=id=>'images/album/'+id+'.webp';
$('#program').innerHTML=programs.map((s,i)=>`<button class="service" data-service="${i}"><img loading="lazy" src="${imgPath(s.img)}" alt=""><span><h3>${s.name}</h3><p>${s.sub}</p></span><span class="circle">${icon('plus')}</span></button>`).join('');
const videos=[
  ['hfZfOnnsuis',121,'Anthony Meisburger, magicien d’Alsace'],
  ['BC5qiAa3718',93,'Votre Alsace, avec Delphine Wespiser et Anthony'],
  ['auWxnVFg15s',28,'Anthony, magicien d’Alsace'],
  ['PuhndZsxj7o',95],['up5WwCn3ukA',31],['W_98F0B3wRE',159],['JFDVnmjd1LU',100],['8uK6QbjXRCo',29]
];
const videoTitle=i=>videos[i][2]||t('Anthony Meisburger · Vidéo ','Anthony Meisburger · Video ')+(i+1);
const panel=$('#panel'),viewer=$('#viewer');
const closeBtn=`<button class="circle close" aria-label="${t('Fermer','Schließen')}" data-close>${icon('close')}</button>`;
function showPanel(name,html,style=''){
  panel.className=style;
  panel.innerHTML=closeBtn+'<div class="dialog-head"><h2 id="panel-title">'+name+'</h2></div>'+html;
  if(!panel.open)panel.showModal();
  else $('.close',panel).focus({preventScroll:true});
  panel.scrollTop=0;
}
function showViewer(html){
  viewer.innerHTML=closeBtn+'<div class="viewer-body">'+html+'</div>';
  if(!viewer.open)viewer.showModal();
}
[panel,viewer].forEach(dialog=>{
  dialog.onclick=e=>{
    if(e.target.closest('[data-close]')||e.target.classList.contains('viewer-body'))dialog.close();
    if(e.target===dialog){
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
    }
  };
  dialog.addEventListener('close',()=>dialog.replaceChildren());
});
const quoteButton=(service='')=>`<button class="button primary" data-quote="${service}">${icon('calendar')}${t('Demander un devis','Angebot anfragen')}</button>`;
function service(i){
  const s=programs[i];
  showPanel(s.name,`<div class="detail"><img src="${imgPath(s.img)}" alt=""><p>${s.intro}</p><p>${s.detail}</p></div>${quoteButton(i)}`);
}
function play(i){
  const title=videoTitle(i),id=videos[i][0];
  showViewer(`<iframe title="${title}" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
    <div class="vid-info"><span>${title}</span><a class="under" href="https://www.youtube.com/watch?v=${id}" rel="noopener" target="_blank">${t('Voir sur YouTube','Auf YouTube ansehen')}</a></div>`);
}
function poster(book){
  const src=book?'images/plaquette.png':t('images/affiche.jpg','images/affiche-de.webp');
  const label=book?t('Plaquette des prestations','Broschüre'):t('Affiche','Plakat');
  showViewer(`<img src="${src}" alt="${label}"><div class="viewer-controls"><a class="under" href="${src}" target="_blank" rel="noopener">${t('Agrandir','Vergrößern')}</a><a href="${src}" download class="under">${t('Télécharger','Herunterladen')}</a></div>`);
}

const gallery=$('#gallery');
const smallSelection=[96,204,82,28,159].map(id=>photos.find(p=>p.id===id));
function photoTile(p,small=false){
  return `<button class="tile" data-photo="${p.id}" aria-label="${t('Agrandir la photo','Foto vergrößern')} ${p.id}"><img loading="lazy" alt="" src="images/${small?'thumb':'album'}/${p.id}.webp"><span class="zoom">${icon('expand')}</span></button>`;
}
function showMedia(isVideos){
  gallery.classList.toggle('videos',isVideos);
  $$('.media-switch a').forEach((a,i)=>a.classList.toggle('active',i===Number(isVideos)));
  $('.show-all').hidden=isVideos;
  gallery.innerHTML=isVideos?videos.map((v,i)=>`<button class="tile video" data-video="${i}" aria-label="${videoTitle(i)}" title="${videoTitle(i)}"><img loading="lazy" alt="" src="${imgPath(v[1])}"><span class="play">${icon('play')}</span></button>`).join(''):smallSelection.map(p=>photoTile(p)).join('');
  activeSection();
}

const sections=$$('main section[id]');
function activeSection(){
  const y=window.innerHeight*.38;
  let active='#'+sections.filter(s=>s.getBoundingClientRect().top<=y).at(-1)?.id;
  if(active==='#photos' && gallery.classList.contains('videos'))active='#videos';
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)active='#contact';
  $$('#menu a,.contact-link').forEach(a=>{
    a.classList.toggle('active',a.hash===active);
    if(a.hash===active)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
function navigateMedia(hash){
  showMedia(hash==='#videos');
  $('#photos').scrollIntoView();
}
window.addEventListener('scroll',activeSection,{passive:true});
window.addEventListener('hashchange',()=>{if(['#videos','#photos'].includes(location.hash))navigateMedia(location.hash);});
$$('a[href="#videos"],a[href="#photos"]').forEach(a=>a.onclick=e=>{
  e.preventDefault();
  if(location.hash!==a.hash)history.pushState(null,'',a.hash);
  navigateMedia(a.hash);
});
showMedia(location.hash==='#videos');
if(location.hash==='#videos')window.addEventListener('load',()=>$('#photos').scrollIntoView({behavior:'instant'}));

let filteredPhotos=photos,position=0,timer;
const groupNames=[t('Toutes','Alle'),t('Actualités','Aktuelles'),t('Événements','Veranstaltungen'),t('Diaporama','Diashow'),t('Entre magiciens','Zauberkünstler')];
function archive(){
  showPanel(t('Album photo','Fotoalbum'),`<div class="filters">${groupNames.map((g,i)=>'<button data-group="'+i+'">'+g+'</button>').join('')}</div>
    <div class="photo-grid"></div><button class="button secondary more"></button>`,'archive');
  const grid=$('.photo-grid'),more=$('.more');
  let done=0;
  function showNext(){
    grid.insertAdjacentHTML('beforeend',filteredPhotos.slice(done,done+24).map(p=>photoTile(p,true)).join(''));
    done=grid.children.length;
    more.hidden=done>=filteredPhotos.length;
    more.textContent=t('Voir plus de photos','Weitere Fotos')+' ('+done+' / '+filteredPhotos.length+')';
  }
  more.onclick=showNext;
  $$('[data-group]').forEach((b,i)=>b.onclick=()=>{
    $$('[data-group]').forEach(el=>{el.classList.toggle('active',b===el);el.setAttribute('aria-pressed',el===b);});
    filteredPhotos=i===0?photos:photos.filter(p=>p.groups.includes(i-1));
    grid.replaceChildren();
    done=0;
    showNext();
  });
  $('[data-group]').click();
}
function browse(step){
  if(!$('.current-photo',viewer))return;
  position=(position+step+filteredPhotos.length)%filteredPhotos.length;
  const p=filteredPhotos[position];
  const image=$('.current-photo',viewer);
  image.src=imgPath(p.id);
  image.alt=p.alt||'Anthony Meisburger';
  $('.viewer-controls span',viewer).textContent=(position+1)+' / '+filteredPhotos.length;
}
function lightbox(id,inArchive){
  if(!inArchive)filteredPhotos=photos;
  position=filteredPhotos.findIndex(p=>p.id===id);
  showViewer(`<img class="current-photo" alt=""><div class="viewer-controls">
    <button class="circle prev" aria-label="${t('Précédente','Zurück')}">${icon('prev')}</button>
    <span aria-live="polite"></span><button class="circle next" aria-label="${t('Suivante','Weiter')}">${icon('next')}</button>
    <button class="circle auto"></button></div>`);
  const auto=$('.auto',viewer);
  function toggleAuto(){
    if(timer){clearInterval(timer);timer=null;}else timer=setInterval(()=>browse(1),3750);
    auto.innerHTML=icon(timer?'pause':'play');
    auto.setAttribute('aria-label',timer?t('Pause','Pause'):t('Lancer le diaporama','Diashow starten'));
  }
  auto.innerHTML=icon('play');
  auto.setAttribute('aria-label',t('Lancer le diaporama','Diashow starten'));
  auto.onclick=toggleAuto;
  $('.prev',viewer).onclick=()=>browse(-1);
  $('.next',viewer).onclick=()=>browse(1);
  browse(0);
}
viewer.addEventListener('close',()=>{clearInterval(timer);timer=null;});
viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight')browse(1);
  if(e.key==='ArrowLeft')browse(-1);
});
onSwipe(viewer,browse);
$('#all-photos').onclick=archive;


const selectedMessages=[0,5,2,6,3];
let reviewIndex=0;
function showReview(step){
  reviewIndex=(reviewIndex+step+selectedMessages.length)%selectedMessages.length;
  const entry=messages[selectedMessages[reviewIndex]];
  $('blockquote').textContent=t('« ','„')+entry.message+t(' »','“');
  $('.attribution').textContent=entry.name;
}
$$('[data-review]').forEach(b=>b.onclick=()=>showReview(+b.dataset.review));
showReview(0);
const norm=s=>s.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
function guestbook(){
  showPanel(t('Livre d’or','Gästebuch'),`${$('.leave').outerHTML}
    <input type="search" aria-label="${t('Rechercher dans les messages','Einträge durchsuchen')}" placeholder="${t('Rechercher un nom, une ville, une date…','Name, Stadt oder Datum suchen…')}">
    <p role="status" class="results note"></p>
    <div id="entries"></div>
    <button class="button secondary more">${t('Charger plus de messages','Mehr Einträge laden')}</button>`,'guest');
  const input=$('.guest input'),more=$('.guest .more'),entries=$('#entries');
  let done=0, filtered=messages;
  const normalized=messages.map(e=>norm([e.name,e.date,e.message].join(' ')));
  function nextPage(){
    for(const entry of filtered.slice(done,done+10)){
      const article=document.createElement('article');
      article.className='result';
      const header=document.createElement('p'), date=document.createElement('small'), content=document.createElement('p');
      header.textContent=entry.name;
      date.textContent=entry.date;
      header.append(date);
      content.textContent=entry.message;
      article.append(header,content);
      entries.append(article);
    }
    done=entries.children.length;
    more.hidden=done>=filtered.length;
  }
  more.onclick=nextPage;
  function search(){
    const term=norm(input.value);
    filtered=messages.filter((e,i)=>normalized[i].includes(term));
    $('.results').textContent=filtered.length===0?t('Aucun message trouvé.','Keine Einträge gefunden.'):filtered.length+(filtered.length===1?t(' message',' Eintrag'):t(' messages',' Einträge'));
    entries.replaceChildren();
    done=0;nextPage();
  }
  input.oninput=search;
  search();
}
$('#all-reviews').onclick=guestbook;

function quote(chosen){
  const today=new Date();
  const minimum=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  const eventNames=[t('Mariage','Hochzeit'),t('Anniversaire','Geburtstag'),t('Soirée d’entreprise','Firmenfeier'),t('École, association ou commune','Schule, Verein oder Gemeinde'),t('Autre événement','Andere Veranstaltung')];
  const options=arr=>arr.map(x=>'<option>'+x+'</option>').join('');
  showPanel(t('Demande de devis','Angebot anfragen'),`<form>
    <div class="form-row">
      <label>${t('Votre nom','Ihr Name')} *<input autocomplete="name" name="person" required maxlength="90" pattern=".*\\S.*"></label>
      <label>${t('Votre e-mail','Ihre E-Mail-Adresse')} *<input autocomplete="email" name="email" type="email" maxlength="160" required></label>
    </div>
    <div class="form-row">
      <label>${t('Événement','Anlass')}<select name="occasion"><option value="">${t('À préciser','Noch offen')}</option>${options(eventNames)}</select></label>
      <label>${t('Prestation','Programm')}<select name="service"><option>${t('À définir ensemble','Beratung gewünscht')}</option>${options(programs.map(s=>s.name))}</select></label>
    </div>
    <div class="form-row">
      <label>${t('Date souhaitée','Wunschtermin')}<input type="date" name="date" min="${minimum}"></label>
      <label>${t('Ville ou lieu','Ort')}<input name="place" maxlength="95" placeholder="${t('Lieu de réception','Veranstaltungsort')}"></label>
    </div>
    <label>${t('Votre message','Ihre Nachricht')}<textarea name="details" maxlength="750" rows="3" placeholder="${t('Nombre d’invités, âge des enfants, horaires…','Anzahl der Gäste, Alter der Kinder, Uhrzeit …')}"></textarea></label>
    <p class="note">${t('* Champs obligatoires. La demande s’ouvre dans votre messagerie pour relecture et envoi à Anthony.','* Pflichtfelder. Prüfen und senden Sie die Anfrage anschließend in Ihrem E-Mail-Programm.')}</p>
    <button type="submit" class="button primary">${icon('mail')}${t('Préparer mon e-mail','E-Mail vorbereiten')}</button>
    <p class="note">${t('Ou par téléphone au','Oder telefonisch unter')} <a class="under" href="tel:+33686698825">${t('06 86 69 88 25','+33 6 86 69 88 25')}</a></p>
  </form>`);
  const form=$('form',panel);
  if(chosen!=='')form.elements.service.selectedIndex=Number(chosen)+1;
  form.onsubmit=e=>{
    e.preventDefault();
    const d=Object.fromEntries(new FormData(form));
    const date=d.date && new Date(d.date+'T12:00:00').toLocaleDateString(locale,{dateStyle:'long'});
    const subject=t('Demande de devis','Angebotsanfrage')+' — '+[d.occasion||d.service,d.place,date].filter(Boolean).join(' · ');
    const body=[t('Bonjour Anthony,','Hallo Anthony,'),'',t('Je souhaite un devis pour mon événement.','Bitte senden Sie mir ein Angebot für meine Veranstaltung.'),'',d.occasion,d.service,date,d.place,'',d.details,'',t('Merci,','Vielen Dank,'),d.person,d.email].filter(s=>s!==undefined).join('\n').replace(/\n{3,}/g,'\n\n');
    const href='mailto:anthony.magie@laposte.net?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    if(!$('.manual',form)){
      form.insertAdjacentHTML('beforeend',`<div class="manual"><p class="note">${t('Si votre messagerie ne s’ouvre pas, copiez ce texte et envoyez-le à','Falls Ihr E-Mail-Programm nicht startet, senden Sie diesen Text an')} <a class="under" href="mailto:anthony.magie@laposte.net">anthony.magie@laposte.net</a>.</p><textarea readonly rows="5" aria-label="${t('Demande à copier','Anfrage zum Kopieren')}"></textarea></div>`);
    }
    $('.manual textarea',form).value=subject+'\n\n'+body;
    $('.manual',form).scrollIntoView({block:'nearest'});
    window.location.href=href;
  };
}
$('#legal').onclick=()=>showPanel(t('Mentions légales','Impressum'),`<div class="detail">
  <p>Anthony Meisburger<br>Village-Neuf, Haut-Rhin, France<br>SIRET 538 596 966 00019<br><a href="mailto:anthony.magie@laposte.net">anthony.magie@laposte.net</a></p>
  <p>${t('Les textes, photos, vidéos et autres éléments de ce site sont protégés par le droit d’auteur. Le portrait d’accueil est une création assistée par IA à partir de photos d’Anthony.','Texte, Fotos, Videos und andere Inhalte sind urheberrechtlich geschützt. Das Titelbild wurde mithilfe von KI auf Basis von Fotos von Anthony gestaltet.')}</p>
  <p>${t('Le formulaire de devis prépare un e-mail sur votre appareil. Les vidéos sont chargées depuis YouTube à la demande. Les nouveaux témoignages sont recueillis sur le livre d’or du site d’origine.','Die Angebotsanfrage öffnet Ihr E-Mail-Programm. YouTube-Videos werden erst nach einem Klick geladen. Neue Einträge werden im Gästebuch der ursprünglichen Website erfasst.')}</p>
  </div>`);
document.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(!button)return;
  const data=button.dataset;
  if('quote' in data)quote(data.quote);
  if('service' in data)service(Number(data.service));
  if('video' in data)play(Number(data.video));
  if('photo' in data)lightbox(Number(data.photo),!!button.closest('.archive'));
  if('poster' in data)poster(data.poster==='book');
});
