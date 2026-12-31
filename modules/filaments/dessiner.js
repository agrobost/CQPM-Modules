/* L'onglet Dessiner. Ici : les cotes du support de capteur, dans ses deux versions, et de quoi tracer son contour.
   La vue 3D (dessiner3d.js) et les dessins à plat partent des mêmes nombres. */
const SUPPORT=(()=>{
// Repère de la pièce en place, en mm : x vers l'arrière, y vers le haut. Un sommet = [x, y, rayon].
// Semelle de 7 mm, paroi et visière de 5 mm, largeur 30 mm, axe du capteur à 47 mm, soit 40 mm au-dessus de la semelle.
const LARG=30,AXE=47,EP=5;
const ratee=[[-36,0,0],[5,0,0],[5,11.3,0],[12.6,11.3,0],[12.6,14.3,0],[11.9,15.3,0],[11,15.3,0],[11,14.3,0],[5,14.3,0],[5,19.7,0],[11,19.7,0],[11,18.7,0],[11.9,18.7,0],[12.6,19.7,0],[12.6,22.7,0],[5,22.7,0],[5,65,0],[-22,65,0],[-22,60,0],[0,60,0],[0,7,0],[-36,7,0]];
const CLIP=[[5,12.5,1.5],[22.2,12.5,.4],[22.6,13.4,.3],[19.9,15.3,.4],[18.9,14.3,.3],[5,14.3,1],[5,19.7,1],[18.9,19.7,.3],[19.9,18.7,.4],[22.6,20.6,.3],[22.2,21.5,.4],[5,21.5,1.5]];
const corrigee=[[-36,0,2],[5,0,2],...CLIP,[5,65,2],[-22,65,1.5],[-22,60,1.5],[0,60,4],[0,7,5],[-36,7,2]];

// contour fermé, en retrait de d vers l'intérieur : un angle sortant perd d sur son rayon, un angle rentrant le gagne
function contour(S,d=0,pas=.9){
  const n=S.length,E=S.map((a,i)=>{const b=S[(i+1)%n],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);return[x/l,y/l]}),P=[];
  for(let i=0;i<n;i++){const e=E[(i+n-1)%n],f=E[i],s=S[i],c=e[0]*f[1]-e[1]*f[0],o=e[0]*f[0]+e[1]*f[1];
    if(Math.abs(c)<1e-6){P.push([s[0]-e[1]*d,s[1]+e[0]*d]);continue}
    // sommet décalé : croisement des deux droites décalées
    const k=d*(1-o)/c,v=[s[0]-e[1]*d-e[0]*k,s[1]+e[0]*d-e[1]*k],r=c>0?Math.max(0,s[2]-d):s[2]?s[2]+d:0;
    if(r<.05){P.push(v);continue}
    const an=Math.atan2(c,o),t=r*Math.tan(Math.abs(an)/2),q=c>0?1:-1,x=v[0]-e[0]*t,y=v[1]-e[1]*t,cx=x-e[1]*r*q,cy=y+e[0]*r*q,m=Math.max(2,Math.ceil(Math.abs(an)*Math.max(r/pas,3.2)));
    for(let j=0;j<=m;j++){const a=an*j/m,C=Math.cos(a),D=Math.sin(a),u=x-cx,w=y-cy;P.push([cx+u*C-w*D,cy+u*D+w*C])}}
  P.push(P[0]);return P;
}
// Un angle rentrant multiplie la contrainte par K, selon le rapport rayon / épaisseur : courbe lue dans le guide Bayer « Snap-Fit Joints for Plastics », figure 9
const COURBE=[[.08,3.05],[.1,2.83],[.2,2.25],[.3,1.94],[.4,1.75],[.5,1.64],[.6,1.55],[.7,1.49],[.8,1.46],[1,1.42],[1.2,1.37],[1.4,1.33]];
const K=q=>{if(q<=COURBE[0][0])return COURBE[0][1];for(let i=1;i<COURBE.length;i++){const[a,u]=COURBE[i-1],[b,v]=COURBE[i];if(q<=b)return u+(v-u)*(q-a)/(b-a)}return 1.33};
// Effort (N) que la paroi supporte à 40 mm de son pied, pièce pleine : F = R·b·e² / (6·L·K). R, contrainte au seuil du PETG de Prusa : 47 MPa le long des fils, 30 MPa entre les couches
const BRAS=40,PETG={fil:47,couche:30},effort=(R,r)=>R*LARG*EP*EP/(6*BRAS*K(r/EP));
const rupture={r:effort(PETG.couche,0),c:effort(PETG.fil,5)};
return{LARG,AXE,EP,BRAS,PETG,ratee,corrigee,CLIP,contour,K,COURBE,effort,rupture};
})();

/* ===== Les dessins à plat ===== */
const DESSINS=(()=>{
const{contour,ratee,corrigee,LARG,AXE}=SUPPORT,f1='#d3185c',n1=v=>+v.toFixed(1),chemin=(P,z='')=>'M'+P.map(p=>n1(p[0])+' '+n1(p[1])).join('L')+z;
const teinte=k=>{const m=c=>Math.round(Math.max(0,Math.min(255,c*k)));return`rgb(${m(211)},${m(24)},${m(92)})`};

// La pièce vue en perspective, dans un des trois sens d'impression, avec ses couches. sens : debout, dos, couche. relevee : imprimée couchée puis remise en place
function posee(sens,{prof=corrigee,ech=2.4,az=-34,el=25,pas=1.5,cx=160,cy=178,plateau=true,supports=true,effort=true,relevee=false}={}){
  const lisse=relevee||sens==='couche';
  const O=contour(prof,0,2).slice(0,-1),Z=LARG/2,a=az*Math.PI/180,b=el*Math.PI/180,C=[Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)],R=[Math.cos(a),0,-Math.sin(a)],U=[-Math.sin(a)*Math.sin(b),Math.cos(b),-Math.cos(a)*Math.sin(b)];
  const T={debout:([x,y,z])=>[x+9,y,z],dos:([x,y,z])=>[y-32,22.6-x,z],couche:([x,y,z])=>[x+8,z+Z,32-y]}[sens];
  const dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2],P=p=>[cx+ech*dot(p,R),cy-ech*dot(p,U)],o0=T([0,0,0]),dir=n=>T(n).map((v,i)=>v-o0[i]);
  const couches=Q=>{const h=Q.map(p=>p[1]),m=Math.min(...h),M=Math.max(...h);let s='';if(M-m<.2)return s;for(let y=Math.ceil(m/pas)*pas;y<M-.05;y+=pas){if(y<=m+.05)continue;const X=[];Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length];if((p[1]-y)*(q[1]-y)<0){const t=(y-p[1])/(q[1]-p[1]);X.push([p[0]+(q[0]-p[0])*t,y,p[2]+(q[2]-p[2])*t])}});X.sort((p,q)=>dot(p,R)-dot(q,R));for(let i=0;i+1<X.length;i+=2)s+=chemin([P(X[i]),P(X[i+1])])}return s};
  const L=[.3,.86,.42],ton=n=>teinte(.62+.5*Math.max(0,dot(n,L))),face=(Q,n,l=couches(Q))=>{const c=ton(n);return`<path d="${chemin(Q.map(P),'Z')}" fill="${c}" stroke="${c}" stroke-width=".6" stroke-linejoin="round"/>`+(l?`<path d="${l}" stroke="#4b0020" stroke-opacity=".42" stroke-width=".8" fill="none"/>`:'')};
  const items=[];
  O.forEach((p,i)=>{const q=O[(i+1)%O.length],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,n=dir([(q[1]-p[1])/l,-(q[0]-p[0])/l,0]);if(dot(n,C)<=.01)return;const Q=[[p[0],p[1],-Z],[q[0],q[1],-Z],[q[0],q[1],Z],[p[0],p[1],Z]].map(T);let co;if(lisse){co='';for(let z=pas-Z;z<Z-.1;z+=pas)co+=chemin([P(T([p[0],p[1],z])),P(T([q[0],q[1],z]))])}items.push([Q.reduce((s,v)=>s+dot(v,C),0)/4,face(Q,n,co)])});
  // supports : des tiges verticales sous ce qui flotte
  if(supports){const tige=(p,q)=>items.push([(dot(p,C)+dot(q,C))/2+.5,`<path d="${chemin([P(p),P(q)])}" stroke="#b3aa95" stroke-width="1.3"/>`]);
    if(sens==='debout')for(let z=-13.5;z<=13.6;z+=5.4){for(let x=-20;x<=-1;x+=4.6)tige(T([x,7,z]),T([x,60,z]));for(let x=8;x<=21;x+=4.4)tige(T([x,0,z]),T([x,12.5,z]))}
    if(sens==='dos')for(let z=-13.5;z<=13.6;z+=5.4)for(let y=2;y<=64;y+=4.7)if(y<11.5||y>22.5){const p=T([5,y,z]);tige([p[0],0,p[2]],p)}}
  items.sort((p,q)=>p[0]-q[0]);
  // la tranche, face au lecteur ou en dessus : toujours la plus proche
  const cap=O.map(([x,y])=>T([x,y,Z])),n=dir([0,0,1]);let t=face(cap,n,lisse?'':undefined);
  if(lisse)for(let k=1;k<4;k++){const d=.84*k;t+=`<path d="${chemin(contour(k<2?prof:prof.filter(s=>s[0]<=5),d,2).map(([x,y])=>P(T([x,y,Z]))),'Z')}" stroke="#4b0020" stroke-opacity=".42" stroke-width=".8" fill="none"/>`}
  let s='';
  if(plateau){const q=(x,z,y=0)=>P([x,y,z]),w=47,d=36;s+=`<path d="${chemin([q(-w,d),q(w,d),q(w,d,-2.4),q(-w,d,-2.4)],'Z')}" fill="#96691b"/><path d="${chemin([q(-w,-d),q(-w,d),q(-w,d,-2.4),q(-w,-d,-2.4)],'Z')}" fill="#aa7a22"/><path d="${chemin([q(-w,-d),q(w,-d),q(w,d),q(-w,d)],'Z')}" fill="#dba02c"/>`;
    let g='';for(let i=-2;i<=2;i++)g+=chemin([q(i*18,-d),q(i*18,d)])+(Math.abs(i)<2?chemin([q(-w,i*18),q(w,i*18)]):'');s+=`<path d="${g}" stroke="#fff3cf" stroke-opacity=".5" stroke-width="1"/>`;
    const sol=sens==='couche'?O.map(([x,y])=>[x,y,-Z]):sens==='debout'?[[-36,0,-Z],[5,0,-Z],[5,0,Z],[-36,0,Z]]:[[22.6,12,-Z],[22.6,22,-Z],[22.6,22,Z],[22.6,12,Z]];s+=`<path d="${chemin(sol.map(p=>{const v=T(p);return P([v[0]+3.2,0,v[2]-1.6])}),'Z')}" fill="#3a2200" fill-opacity=".34" stroke="#3a2200" stroke-opacity=".16" stroke-width="7" stroke-linejoin="round"/>`}
  s+=items.map(i=>i[1]).join('')+t;
  if(effort){const p=P(T([-29,AXE,0])),q=P(T([-2,AXE,0]));s+=fleche(p,q)}
  return s}
// une flèche d'effort, du point p au point q
function fleche(p,q,{ep=7,c='#1f1f25',tete=17}={}){const x=q[0]-p[0],y=q[1]-p[1],l=Math.hypot(x,y),u=x/l,v=y/l,b=[q[0]-u*tete,q[1]-v*tete],k=tete*.62,e=ep/2;
  return`<path d="${chemin([[p[0]-v*e,p[1]+u*e],[b[0]-v*e,b[1]+u*e],[b[0]-v*k,b[1]+u*k],q,[b[0]+v*k,b[1]-u*k],[b[0]+v*e,b[1]-u*e],[p[0]+v*e,p[1]-u*e]],'Z')}" fill="${c}" stroke="#fffaf0" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke"/>`}
return{posee,fleche,chemin,teinte};
})();


/* ===== L'onglet Dessiner : la pièce à deux versions ===== */
{
const S=$('#dessiner'),I=s=>S.querySelector(s),{rupture,BRAS,EP}=SUPPORT;
// les six points : titre et texte pour la version ratée, puis pour la corrigée, et la règle qui va avec
const POINTS=[
 ['couches','Couches en travers de l\'effort','Imprimée debout, la pièce est un empilement de tranches posées à plat. Le chariot pousse, et il décolle deux tranches au pied de la paroi.','Couches dans le sens de l\'effort','Imprimée couchée, chaque couche dessine tout le profil, de la semelle à la visière. L\'effort suit les fils au lieu de tirer sur les soudures.'],
 ['angles','Angle vif au pied','La contrainte y est triplée, juste à l\'endroit où les couches sont le moins solides.','Congé de 5 mm','Aussi grand que l\'épaisseur de la paroi, il ramène la surcharge de 3 à 1,4.'],
 ['vide','Visière dans le vide','Debout, la visière n\'a rien dessous. Les premiers fils pendent, ou il faut des supports à casser.','Plus rien dans le vide','Couchée, la visière fait partie du profil. Chaque couche repose sur la précédente, sans aucun support.'],
 ['jeux','Trou de 12 pour un capteur de 12','Le trou sort plus petit que dessiné et son sommet s\'affaisse. Le capteur n\'entre pas.','Trou de 12,4 en goutte','0,4 mm de jeu pour le capteur. La pointe est tournée vers le haut pendant l\'impression : la voûte tient toute seule.'],
 ['inserts','Vis dans le plastique','La vis arrache un peu de matière à chaque démontage. Après quelques fois, elle tourne dans le vide.','Inserts en laiton','Posés à chaud par-dessous, ils offrent un vrai filetage en métal. La vis serre la tôle contre le laiton, pas contre le plastique.'],
 ['clips','Clip court et épais','Pour laisser passer le câble, chaque doigt doit s\'ouvrir de 0,8 mm. À 6 mm de long et 3 mm d\'épaisseur, le plastique s\'étire de 10 % : le doigt casse au premier essai.','Clip long et fin','14 mm de long, 1,8 mm d\'épaisseur : le plastique ne s\'étire que de 1,1 %. Il s\'ouvre et revient en place.']];
let ver='r',vue='place',pt=0,F=0,k=null,v=null;
const seg=I('#des-v'),vues=I('#des-vues'),force=I('.des-f'),haut=I('.des-h'),txt=I('#des-t'),liste=I('#des-p');
liste.innerHTML=POINTS.map((_,i)=>`<li><button type="button" aria-expanded="false"><b>${i+1}</b><span></span></button><div hidden></div></li>`).join('');
const lis=[...liste.children];
const E=()=>(ver==='r'?1400:1500)*30*125/12,fleche=()=>F*BRAS**3/(3*E());
function dire(){
  const casse=ver==='r'&&F>=rupture.r;let t;
  if(vue==='plateau'){const n=ver==='r'?325:150,N=ver==='r'?108:50,c=k===null?N:Math.max(1,Math.ceil(k));I('#des-ho').textContent=c+' sur '+N;
    t=ver==='r'?`Debout : ${n} couches de 0,2 mm. La visière et le clip démarrent dans le vide, le premier fil n'a rien pour se poser.`:`Couchée : ${n} couches de 0,2 mm. Toutes ont le même dessin, un seul profil, et rien ne dépasse.`}
  else{I('#des-fo').textContent=Math.round(F)+NB+'N';
    t=F<1?'Le chariot arrive en face du capteur. Pousse-le trop loin, pour voir.':casse?`Cassée à ${Math.round(rupture.r)} N, l'équivalent de 3 kg. La paroi s'est ouverte entre deux couches, juste dans l'angle vif.`:ver==='r'?`La paroi plie de ${nf(fleche(),1)} mm. L'effort tire sur la soudure entre deux couches, au pied.`:F>=100?`À 100 N, la paroi plie de ${nf(fleche(),1)} mm et tient encore. D'après le calcul, elle casse vers ${Math.round(rupture.c)} N, trois fois plus que l'autre.`:`La paroi plie de ${nf(fleche(),1)} mm et tient. Les fils portent l'effort d'un bout à l'autre.`}
  txt.innerHTML=fr(t);txt.classList.toggle('mal',casse&&vue==='place');
}
function maj(){
  const r=ver==='r';lis.forEach((li,i)=>{const p=POINTS[i],on=pt===i+1,[b,d]=li.children;b.setAttribute('aria-expanded',on);b.children[1].innerHTML=fr(p[r?1:3]);d.hidden=!on;d.innerHTML=on?`<p>${fr(p[r?2:4])} <a href="#${p[0]}">Voir la règle ${i+1}</a></p>`:''});
  S.dataset.ver=ver;for(const b of vues.children)b.setAttribute('aria-pressed',b.dataset.v===vue);
  I('#des-lf').hidden=vue!=='place';I('#des-lh').hidden=vue==='place';haut.max=r?108:50;haut.value=k===null?haut.max:k;remplir(haut);remplir(force);dire()}
const choisir=n=>{pt=pt===n?0:n;if(vue!=='place'){vue='place';v&&v.vue('place')}if(pt>2&&F){F=0;force.value=0;v&&v.force(0)}v&&v.point(pt||null);maj()};
seg.addEventListener('change',e=>{ver=e.target.value;k=null;if(v)v.version(ver);maj()});
vues.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.v===vue){v&&(vue==='plateau'?v.imprimer():v.V.aller('place'));return}vue=b.dataset.v;pt=0;k=null;if(F){F=0;force.value=0;v&&v.force(0)}v&&v.vue(vue);maj()});
force.addEventListener('input',()=>{F=+force.value;if(pt>2){pt=0;v&&v.point(null)}v&&v.force(F);maj()});
haut.addEventListener('input',()=>{k=+haut.value;v&&v.couche(k);dire()});
liste.addEventListener('click',e=>{const b=e.target.closest('button');if(b)choisir(lis.indexOf(b.parentNode)+1)});
// le dessin à plat, pendant le chargement et sans WebGL : les deux versions, dans leur sens d'impression
I('#des-2').innerHTML=`<g transform="translate(-8 52)">${DESSINS.posee('debout',{prof:SUPPORT.ratee,supports:false,plateau:false})}</g><g transform="translate(262 52)">${DESSINS.posee('debout',{plateau:false,supports:false,relevee:true})}</g><g text-anchor="middle"><text x="140" y="292">ratée</text><text x="410" y="292">corrigée</text></g>`;
maj();
let demande=false;
const vue3=async()=>{if(vueActive!=='dessiner'||demande)return;demande=true;
  try{await charger3D();await script('dessiner3d.js');const b=I('#des-3');b.hidden=false;v=DESSINER3D.creer(b);I('#des-2').style.display='none';vues.hidden=false;
    v.onPoint=choisir;v.quand=c=>{k=c;haut.value=c;remplir(haut);dire()};v.version(ver);if(F)v.force(F);if(pt)v.point(pt);maj();
  }catch(e){console.warn('Vue 3D indisponible :',e&&e.message||e);I('#des-3').hidden=true}};
document.addEventListener('vue',()=>setTimeout(vue3,60));setTimeout(vue3,60);
}

/* ===== L'onglet Dessiner : les six règles =====
   Vus en coupe, les fils font 0,45 mm de large et 0,2 mm de haut. Le jaune marque la partie d'un fil qui est dans le vide. */
{
const S=$('#dessiner'),I=s=>S.querySelector(s),{K,COURBE,effort,rupture}=SUPPORT,{posee,fleche,chemin}=DESSINS;
const F='#d3185c',FO='#a70f46',JA='#ffc730',EN='#1f1f25',GO='#6d7080',LA='#dba02c',n1=v=>+v.toFixed(1),n2=v=>nf(v,2).replace(/0$/,'');
const mil='text-anchor="middle"',fin='text-anchor="end"',blanc='style="fill:#fff"';
const T=(x,y,t,o='')=>`<text x="${n1(x)}" y="${n1(y)}" ${o}>${fr(t)}</text>`;
const metal=(id,h=1)=>`<linearGradient id="${id}"${h?'':' x1="0" y1="0" x2="1" y2="1"'}><stop offset="0" stop-color="${h?'#858896':'#eef0f5'}"/><stop offset="${h?.34:.5}" stop-color="${h?'#f4f5f8':'#b9bcc8'}"/><stop offset="1" stop-color="#858896"/></linearGradient>`;
// un fil vu en bout, et une pile de couches vue de côté : R = liste de [début, hauteur, fin]
const coupe=(x,y)=>`<rect x="${n1(x)}" y="${n1(y)}" width="45" height="20" rx="9.2" fill="${F}" stroke="${FO}" stroke-width="1.4"/>`;
const rangs=(R,e)=>{let a='',b='';for(const[x,y,z]of R){if(z-x<e)continue;a+=`M${n1(x+e/2)} ${n1(y)}H${n1(z-e/2)}`;b+=`M${n1(x+e/2)} ${n1(y+e*.34)}H${n1(z-e/2)}`}return`<g fill="none" stroke-linecap="round"><path d="${a}" stroke="${F}" stroke-width="${e+.3}"/><path d="${b}" stroke="#000" stroke-opacity=".2" stroke-width="${n1(e*.3)}"/></g>`};
const table=(x,y,w)=>`<rect x="${x}" y="${y}" width="${w}" height="9" rx="3" fill="${LA}"/>`;
const trait=(d,c=EN,w=1.8)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// une petite flèche de (x, y) vers (u, v), et deux cotes, à plat et debout
const vers=(x,y,u,v,c=EN,w=2)=>{const l=Math.hypot(u-x,v-y),a=(u-x)/l,b=(v-y)/l,t=3+w*1.9;return trait(`M${n1(x)} ${n1(y)}L${n1(u-a*t*.7)} ${n1(v-b*t*.7)}`,c,w)+`<path d="M${n1(u)} ${n1(v)}L${n1(u-a*t-b*t*.55)} ${n1(v-b*t+a*t*.55)}L${n1(u-a*t+b*t*.55)} ${n1(v-b*t-a*t*.55)}z" fill="${c}"/>`};
const cote=(x1,x2,y,c)=>trait(`M${n1(x1)} ${n1(y)}H${n1(x2)}M${n1(x1)} ${n1(y-5)}v10M${n1(x2)} ${n1(y-5)}v10`,c);
const coteV=(x,y1,y2,c)=>trait(`M${n1(x)} ${n1(y1)}V${n1(y2)}M${n1(x-5)} ${n1(y1)}h10M${n1(x-5)} ${n1(y2)}h10`,c);
const barres=(el,L)=>el.innerHTML=L.map(([n,p,v,h])=>`<div class="bar${h?' hl':''}"><span class="bn">${fr(n)}</span><span class="tr"><i style="width:${n1(p)}%"></i></span><span class="bv">${fr(v)}</span></div>`).join('');
const suivre=(r,f)=>{r.addEventListener('input',f);document.addEventListener('restaure',f);f()};

/* — 1. le sens des couches — */
I('#des-s1').innerHTML=posee('debout',{cy:172});I('#des-s2').innerHTML=posee('dos',{cy:163});I('#des-s3').innerHTML=posee('couche',{cy:163});
barres(I('#des-b1'),[['PLA, Bambu Lab',35/39*100,'90 %'],['PLA, Prusament',37.6/50.8*100,'74 %'],['PLA carbone, Bambu Lab',26/38*100,'68 %'],['PETG, Prusament',30/47*100,'64 %'],['Au choc, PLA Bambu Lab',13.8/26.6*100,'52 %',1],['Au choc, PLA Prusament',5/12.7*100,'39 %',1]]);
{const e=39,fil=x=>`<rect x="${n1(x)}" y="16" width="${e}" height="84" rx="9" fill="${F}" stroke="${FO}" stroke-width="1.6"/>`+trait(`M${n1(x+e*.36)} 27V89`,'#ffffff48',7);
 I('#des-ep').innerHTML=[[80,'0,9 mm',[0,1]],[215,'1,1 mm : un vide',[0,1.44]],[356,'1,35 mm',[0,1,2]]].map(([c,t,P])=>{const w=(P[P.length-1]+1)*e,x=c-w/2;return P.map(p=>fil(x+p*e)).join('')+(P[1]>1?`<rect x="${n1(x+e+2)}" y="17" width="${n1(e*.44-4)}" height="82" fill="${JA}"/>`:'')+cote(x,x+w,115)+T(c,140,t,mil)}).join('')}

/* — 2. l'angle — */
{
// Le pied de la paroi, à 18 points par mm. Les lignes sont celles d'un fluide qui tournerait dans la pièce : psi vaut 0 sur le bord intérieur, 1 sur le bord extérieur
const CX=315,CY=165,W=90,H=125,X2=CX+W,Y2=CY+H,RE=36,PAS=5,OX=-10,NX=Math.round((X2-OX)/PAS)+2,NY=Math.round((Y2-OX)/PAS)+2;
function lignes(p){
  const g=new Float32Array(NX*NY),lib=[];
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const x=OX+i*PAS,y=OX+j*PAS,k=j*NX+i;
    const dehors=x>=X2||y>=Y2||(x>X2-RE&&y>Y2-RE&&Math.hypot(x-X2+RE,y-Y2+RE)>=RE),creux=x<=CX&&y<=CY&&!(x>CX-p&&y>CY-p&&Math.hypot(x-CX+p,y-CY+p)>p);
    if(dehors)g[k]=1;else if(creux)g[k]=0;else{g[k]=x<CX-p?(y-CY)/H:y<CY-p?(x-CX)/W:.5;if(i&&j)lib.push(k)}}
  for(let t=0;t<130;t++)for(const k of lib)g[k]+=1.86*((g[k-1]+g[k+1]+g[k-NX]+g[k+NX])/4-g[k]);
  const psi=(x,y)=>{const u=(x-OX)/PAS,v=(y-OX)/PAS,i=Math.min(NX-2,u|0),j=Math.min(NY-2,v|0),a=u-i,b=v-j,k=j*NX+i;return(g[k]*(1-a)+g[k+1]*a)*(1-b)+(g[k+NX]*(1-a)+g[k+NX+1]*a)*b};
  // des coupes en travers de la pièce : le long de la semelle, en éventail dans l'angle, puis le long de la paroi
  const C=[],bx=CX-p,by=CY-p;
  for(let i=0;i<9;i++)C.push([-9+(bx+9)*i/9,CY,0,H]);
  for(let i=0;i<=12;i++){const a=Math.PI/2*(1-i/12),c=Math.cos(a),s=Math.sin(a);C.push([bx+c*p,by+s*p,c,s,1])}
  for(let i=1;i<=6;i++)C.push([CX,by-(by+9)*i/6,W,0]);
  return[.09,.22,.36,.5,.64,.78,.91].map(q=>{const L=[];for(const[x,y,a,b,ev]of C){let m=1;if(ev){m=Math.min(a>.01?(X2-x)/a:1e3,b>.01?(Y2-y)/b:1e3)}
      let pt=null,av=0;for(let n=1;n<=60;n++){const t=m*n/60,v=n===60?1:psi(x+a*t,y+b*t);if(v>=q){const z=t-m/60*(v-q)/Math.max(1e-6,v-av);pt=[x+a*z,y+b*z];break}av=v}if(pt)L.push(pt)}return L});
}
const lisse=P=>{let d=`M${n1(P[0][0])} ${n1(P[0][1])}`;for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],e=P[Math.min(P.length-1,i+2)];d+=`C${n1(b[0]+(c[0]-a[0])/6)} ${n1(b[1]+(c[1]-a[1])/6)} ${n1(c[0]-(e[0]-b[0])/6)} ${n1(c[1]-(e[1]-b[1])/6)} ${n1(c[0])} ${n1(c[1])}`}return d};
const an=I('#des-an'),ck=I('#des-ck'),r=I('#des-r'),X=q=>62+q/1.4*356,Y=k=>158-(k-1)/2.2*142;
const fond=[1,2,3].map(k=>trait(`M62 ${n1(Y(k))}H418`,'#1f1f2530',1.5)+T(50,Y(k)+5,'× '+k,fin)).join('')+[0,.5,1].map(q=>trait(`M${n1(X(q))} 158v6`)+T(X(q),181,nf(q,q===.5?1:0),mil)).join('')+T(418,202,'rayon ÷ épaisseur',fin)+trait('M62 158H418',EN,2)+trait(lisse(COURBE.map(([q,k])=>[X(q),Y(k)])),F,6);
suivre(r,()=>{const R=+r.value,q=R/5,k=K(q),p=R*18,s=(1-Math.SQRT1_2)*p,ax=CX-s,ay=CY-s,op=Math.max(0,Math.min(1,(k-1.3)/1.5));
  an.innerHTML=`<defs><radialGradient id="des-ch1"><stop offset="0" stop-color="#fff6c2"/><stop offset=".3" stop-color="${JA}"/><stop offset="1" stop-color="${JA}" stop-opacity="0"/></radialGradient><clipPath id="des-cl1"><path d="M${CX} -10V${n1(CY-p)}A${p} ${p} 0 0 1 ${n1(CX-p)} ${CY}H-10V${Y2}H${X2-RE}A${RE} ${RE} 0 0 0 ${X2} ${Y2-RE}V-10Z"/></clipPath></defs>`+
   `<rect x="-10" y="${Y2}" width="460" height="14" fill="#a6a8b3"/>`+trait(`M-10 ${Y2+1.5}H450`,'#ffffff99',2)+`<g clip-path="url(#des-cl1)"><rect x="-10" y="-10" width="460" height="320" fill="${F}"/><circle cx="${n1(ax)}" cy="${n1(ay)}" r="${n1(26+op*46)}" fill="url(#des-ch1)" opacity="${op.toFixed(2)}"/>${lignes(p).map(L=>trait(lisse(L),'#ffffffdd',2.6)).join('')}</g>`+
   fleche([214,40],[306,40],{ep:10,tete:24})+T(206,46,'effort',fin)+
   (R?trait(`M${n1(CX-p)} ${n1(CY-p)}L${n1(ax)} ${n1(ay)}`,EN,2)+`<circle cx="${n1(CX-p)}" cy="${n1(CY-p)}" r="3.2" fill="${EN}"/>`+T(R<3?CX-p-9:(CX-p+ax)/2-14,R<3?CY-p+5:(CY-p+ay)/2+18,'R '+nf(R,R%1?1:0),fin):trait(`M222 118L${CX-6} ${CY-4}`,EN,2)+T(216,117,'angle vif',fin));
  const x=Math.max(q,.08);ck.innerHTML=fond+`<path d="M${n1(X(x))} ${n1(Y(k))}V158" stroke="${EN}" stroke-width="1.6" stroke-dasharray="4 4"/><circle cx="${n1(X(x))}" cy="${n1(Y(k))}" r="9" fill="${EN}" stroke="#fffaf0" stroke-width="3"/>`+T(X(x)+16,Y(k)-(k>2.6?5:11),'K = '+n2(k));
  I('#des-ro').textContent=R?nf(R,R%1?1:0)+NB+'mm':'angle vif';I('#des-k').textContent='×'+NB+n2(k);I('#des-fe').textContent=Math.round(effort(47,R))+NB+'N';r.setAttribute('aria-valuetext',R?nf(R,1)+' millimètres':'angle vif')});
barres(I('#des-b2'),[['Debout, angle vif',30,0],['Couchée, angle vif',47,0],['Debout, congé 5 mm',30,5],['Couchée, congé 5 mm',47,5]].map(([n,m,R],i)=>[n,effort(m,R)/rupture.c*100,Math.round(effort(m,R))+' N',i===3]));
// un bord posé sur le plateau : le congé, puis le chanfrein. f donne le retrait à la hauteur y
const e=11,bord=(ox,f,nom)=>{const L=[];let s='',av=null;for(let i=0;i<11;i++){const y=172-(i+.5)*e,x=ox+f((i+.5)*e);if(av===null||av-x<3)L.push([x,y,ox+176]);
    else{const d=av-x,m=d>e*1.4?7:0;L.push([av,y,ox+176]);s+=trait(`M${n1(av+7)} ${y}Q${n1(av-d*.3)} ${y} ${n1(x+e/2)} ${n1(y+m)}`,F,e+.3)+trait(`M${n1(av-1)} ${y}Q${n1(av-d*.3)} ${y} ${n1(x+e/2)} ${n1(y+m)}`,JA,5.5)}av=x}return rangs(L,e)+s+T(ox+92,34,nom,mil)};
I('#des-ch').innerHTML=table(12,172,416)+bord(30,y=>y<76?76-Math.sqrt(76*76-(76-y)**2):0,'congé')+bord(238,y=>Math.max(0,76-y),'chanfrein à 45°')+T(220,202,'plateau',mil);
}

/* — 3. le vide — */
{
const pe=I('#des-pe'),a=I('#des-a');
suivre(a,()=>{const g=+a.value,A=g*Math.PI/180,d=20*Math.tan(A),vide=Math.min(1,d/45),n=Math.max(2,Math.min(8,Math.floor(222/Math.max(d,1)))),bas=262,x0=66,mou=vide>.5?Math.pow((vide-.5)/.5,1.3)*13:0;let s='';
  for(let i=0;i<3+n;i++){const k=Math.max(0,i-2),x=x0+k*d,y=bas-20*(i+1),der=mou*(k?Math.min(1.6,.6+k*.25):0);
    s+=coupe(x,y+der*.35);
    if(k&&d>=45)s+=trait(`M${n1(x+45)} ${n1(y+10)}q30 2 40 ${n1(26+k*6)}q4 18 -6 26`,F,12)+trait(`M${n1(x+51)} ${n1(y+11)}q24 2 34 ${n1(26+k*6)}`,JA,5);
    else s+=`<g${der>1?` transform="rotate(${n1(der*1.5)} ${n1(x+45)} ${n1(y+10)})"`:''}>`+coupe(x+45,y+der*.5)+(k&&d>1?`<rect x="${n1(x+90-Math.min(d,42)-1)}" y="${n1(y+4+der*.5)}" width="${n1(Math.min(d,42)-2)}" height="12" rx="${n1(Math.min(6,Math.max(1,(d-2)/2)))}" fill="${JA}"/>`:'')+'</g>'}
  const px=x0+98,py=bas-60,ex=px+Math.sin(A)*150,ey=py-Math.cos(A)*150,rr=96,am=A/2,lx=px+(rr+2)*Math.sin(am),ly=py-(rr+2)*Math.cos(am);
  s+=`<path d="M${px} ${py}v-150" stroke="${EN}" stroke-width="2" stroke-dasharray="6 5"/>`+(g?trait(`M${px} ${py}L${n1(ex)} ${n1(ey)}`,EN,2.4)+trait(`M${px} ${py-rr}A${rr} ${rr} 0 0 1 ${n1(px+rr*Math.sin(A))} ${n1(py-rr*Math.cos(A))}`,EN,2):'')+`<rect x="${n1(lx-23)}" y="${n1(ly-15)}" width="46" height="28" rx="14" fill="${EN}"/>`+T(lx+1,ly+5,g+'°',mil+' '+blanc);
  pe.innerHTML=table(20,bas,400)+s+T(420,291,'plateau',fin);
  I('#des-ao').textContent=g+'°';a.setAttribute('aria-valuetext',g+' degrés');
  I('#des-pv').textContent=fr(d>=45?'Le fil tombe':Math.round((1-vide)*100)+' % du fil est porté');
  I('#des-pt').textContent=fr((g?`À ${g}°, chaque fil dépasse de ${nf(d/100,2)} mm, en jaune sur le dessin. `:'La paroi est droite : chaque fil est posé en entier sur le précédent. ')+(g<=45?'Le dessous sort propre, sans support.':g<=60?'Ça passe souvent, mais le dessous devient rugueux.':g<=65?'Le bord pend. Seules les machines les mieux ventilées y arrivent.':g<=75?'Presque tout le fil est dans le vide. Il faut un support, ou une autre forme.':'Rien ne porte le fil. Il faut un support, ou une autre forme.'))});
// quatre formes sans support, en couches vues de côté
const e=5.2,bas=146,N=20,y=i=>bas-(i+.5)*e,Q=(id,s)=>I(id).innerHTML=`<rect width="240" height="170" rx="14" fill="var(--air)"/>`+table(8,bas,224)+s;
{const R=[],r=30,c=92,bloc=(ox,f)=>{for(let i=0;i<N;i++){const w=f(c-y(i));w>1?R.push([ox,y(i),ox+48-w],[ox+48+w,y(i),ox+96]):R.push([ox,y(i),ox+96])}},rond=h=>Math.sqrt(Math.max(0,r*r-h*h));
 bloc(16,h=>h>r*.72?0:rond(h));bloc(128,h=>h>r*.707?r*1.414-h:rond(h));
 Q('#des-q1',rangs(R,e)+trait('M43 73q21 24 42 0M46 71q18 15 36 0',F,4.6)+T(64,30,'rond',mil)+T(176,30,'en goutte',mil))}
{const R=[];for(let i=0;i<N-2;i++)i<12?R.push([22,y(i),78],[162,y(i),218]):i>12&&R.push([22,y(i),218]);
 Q('#des-q2',rangs(R,e)+trait(`M25 ${n1(y(12))}H78Q120 ${n1(y(12)+9)} 162 ${n1(y(12))}H215`,F,e+.3)+cote(81,159,108)+T(120,130,'10 mm',mil))}
{const R=[];for(let i=0;i<N;i++){R.push([16,y(i),i<10?50:104]);R.push([134,y(i),Math.min(222,168+Math.max(0,i-4)*e)])}
 Q('#des-q3',rangs(R,e)+trait('M50 97q34 0 46 20M50 99q26 3 33 25',F,4.6)+T(60,30,'plat',mil)+T(178,30,'à 45°',mil))}
{const R=[];for(let i=0;i<5;i++)R.push([14,y(i),114],[126,y(i),226]);for(let i=0;i<5;i++)R.push([66,44+i*e,174]);let b='',o='';for(let i=0;i<6;i++){const x=107+i*e;b+=`M${n1(x)} 70V101`;o+=`M${n1(x+1.7)} 70V101`}let f='';for(let i=0;i<9;i++)f+=`M117 ${48+i*4}l6 1.6`;
 Q('#des-q4',rangs(R,e)+trait(b,F,e+.2)+trait(o,'#00000033',1.6)+`<rect x="116.500" y="38" width="7" height="48" fill="#c3c6d0" stroke="${GO}" stroke-width="1"/>${trait(f,GO,1.1)}<rect x="110" y="30" width="20" height="11" rx="2.500" fill="${GO}"/>`+T(20,64,'vissé')+T(64,112,'',mil))}
}

/* — 4. les jeux — */
{
const je=I('#des-je'),d=I('#des-d'),J=()=>S.querySelector('input[name=des-jeu]:checked').value;
const MOT={'0.1':'Il se monte au maillet et ne bouge plus.','0.25':'Il entre à la main, juste, et reste en place.','0.4':'Il coulisse et se démonte sans outil.','0.5':'Il tourne et coulisse sans frotter.'};
const maj=()=>{const D=+d.value,j=+J(),t=D+j,r=30+(D-3)/37*26,g=Math.max(1.6,j*9),cx=126,cy=124,px=j/2*150,x0=332-px/2,bx=cx+r+g/2;
  let an='';for(let i=0;i<3;i++)an+=`<circle cx="${cx}" cy="${cy}" r="${n1(r+g+8+i*16)}" fill="none" stroke="${F}" stroke-width="16"/><circle cx="${cx}" cy="${cy}" r="${n1(r+g+4.500+i*16)}" fill="none" stroke="#fff" stroke-opacity=".26" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${n1(r+g+16+i*16)}" fill="none" stroke="${FO}" stroke-width="1.400"/>`;
  let f='';for(let i=0;i<3;i++){const x=x0+px+i*67.500;f+=`<rect x="${n1(x)}" y="30" width="67.500" height="200" fill="${F}" stroke="${FO}" stroke-width="2"/>`+trait(`M${n1(x+22)} 30V230`,'#ffffff42',13)}
  const u=[88*Math.cos(2.35),88*Math.sin(2.35)];
  je.innerHTML=`<defs>${metal('des-ga',0)}<clipPath id="des-lo"><circle cx="332" cy="${cy}" r="88"/></clipPath></defs>${an}<circle cx="${cx}" cy="${cy}" r="${n1(r+g)}" fill="#fffaf0" stroke="${FO}" stroke-width="1.400"/><circle cx="${cx}" cy="${cy}" r="${n1(r)}" fill="url(#des-ga)" stroke="${GO}" stroke-width="1.600"/>`+
   trait(`M${n1(bx+9)} ${cy-12}L${n1(332+u[0])} ${n1(cy-u[1])}M${n1(bx+9)} ${cy+12}L${n1(332+u[0])} ${n1(cy+u[1])}`,EN,2)+`<circle cx="${n1(bx)}" cy="${cy}" r="15" fill="none" stroke="${EN}" stroke-width="3"/>`+
   `<g clip-path="url(#des-lo)"><rect x="240" y="30" width="200" height="200" fill="#fffaf0"/><rect x="230" y="30" width="${n1(x0-230)}" height="200" fill="url(#des-ga)" stroke="${GO}" stroke-width="2.500"/>${f}</g><circle cx="332" cy="${cy}" r="88" fill="none" stroke="${EN}" stroke-width="5"/>`+
   vers(x0-34,cy,x0-1,cy)+vers(x0+px+34,cy,x0+px+1,cy)+T(cx,262,'axe de '+nf(D,D%1?1:0)+' mm',mil)+T(332,246,nf(j/2,3).replace(/0+$/,'')+' mm',mil)+T(332,264,'de chaque côté',mil);
  const q=Math.abs(t*10-Math.round(t*10))>.01?2:1;
  I('#des-do').textContent=nf(D,D%1?1:0)+NB+'mm';I('#des-jr').textContent=fr(`Dessine un trou de ${nf(t,q)} mm`);I('#des-jt').textContent=fr(`${nf(D,D%1?1:0)} mm, plus ${n2(j)} mm de jeu. ${MOT[J()]} Corrige ensuite d'après ta jauge.`)};
suivre(d,maj);I('#des-j').addEventListener('change',maj);
// le trou qui rétrécit
{const cx=140,cy=98,r=66;let f='';for(let i=0;i<9;i++){const a=.35+i*.62,c=Math.cos(a),s=Math.sin(a);f+=vers(cx+c*56,cy+s*56,cx+c*37,cy+s*37)}
 const b=-.42,bx=cx+r*Math.cos(b),by=cy+r*Math.sin(b);
 I('#des-tr').innerHTML=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${F}" stroke-width="27"/><circle cx="${cx}" cy="${cy}" r="${r-5}" fill="none" stroke="#fff" stroke-opacity=".26" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="${r-13.5}" fill="none" stroke="${FO}" stroke-width="1.600"/><circle cx="${cx}" cy="${cy}" r="${r+13.5}" fill="none" stroke="${FO}" stroke-width="1.600"/><circle cx="${cx}" cy="${cy}" r="${r-4.5}" fill="none" stroke="${EN}" stroke-width="2.400" stroke-dasharray="7 5"/>${f}<g transform="translate(${n1(bx)} ${n1(by)})"><circle r="21" fill="#c98716" stroke="#8a5a10" stroke-width="1.500"/><circle r="13" fill="#e9b45a"/><circle r="5.500" fill="${EN}"/></g>`+
  trait(`M${n1(cx+92*Math.cos(-.12))} ${n1(cy+92*Math.sin(-.12))}A92 92 0 0 1 ${n1(cx+92*Math.cos(.16))} ${n1(cy+92*Math.sin(.16))}`,EN,2.6)+vers(cx+92*Math.cos(.1),cy+92*Math.sin(.1),cx+92*Math.cos(.26),cy+92*Math.sin(.26),EN,2.6)+
  T(262,60,'buse')+trait(`M254 56L${n1(bx+24)} ${n1(by-3)}`)+T(262,134,'bord dessiné')+`<path d="M254 129H${n1(cx+Math.sqrt((r-4.5)**2-31*31))}" stroke="${EN}" stroke-width="1.800" stroke-dasharray="7 5"/>`+T(262,164,'bord imprimé')+trait(`M254 159L${n1(cx+(r-13.5)*Math.cos(.86))} ${n1(cy+(r-13.5)*Math.sin(.86))}`)}
// la jauge, en perspective
{const px=(x,z,y=0)=>[34+x+z*.42,142-z*.36-y],P=(...L)=>chemin(L,'Z'),h=27,L=350,D=84,t=a=>a.map(n1).join(' ');let s=`<path d="${P(px(0,0),px(L,0),px(L,0,h),px(0,0,h))}" fill="${FO}"/><path d="${P(px(L,0),px(L,D),px(L,D,h),px(L,0,h))}" fill="#8a0b39"/><path d="${P(px(0,0,h),px(L,0,h),px(L,D,h),px(0,D,h))}" fill="${F}"/>`;
 for(let y=5.4;y<h-1;y+=5.4)s+=trait(`M${t(px(0,0,y))}L${t(px(L,0,y))}L${t(px(L,D,y))}`,'#00000030',1.3);
 for(let i=0;i<6;i++){const[x,y]=px(36+i*56,50,h),q=px(36+i*56,0,h);s+=`<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="19" ry="8.500" fill="#4b0020"/><path d="M${n1(x-19)} ${n1(y)}a19 8.500 0 0 0 38 0a19 5.500 0 0 1 -38 0" fill="#7d0a34"/>`+T(q[0],q[1]+19,nf(10+i/10,1),mil+' '+blanc)}
 const[x,y]=px(36+3*56,50,h);s+=`<path d="M${n1(x-17.5)} ${n1(y-64)}V${n1(y)}a17.500 7.800 0 0 0 35 0V${n1(y-64)}z" fill="url(#des-ga2)" stroke="${GO}" stroke-width="1"/><ellipse cx="${n1(x)}" cy="${n1(y-64)}" rx="17.500" ry="7.800" fill="#eceef3" stroke="${GO}" stroke-width="1"/>`;
 I('#des-ja').innerHTML=`<defs>${metal('des-ga2')}</defs>`+s+T(x+28,y-46,'axe de 10 mm')+T(209,174,'diamètre dessiné, en mm',mil)}
}

/* — 5. les inserts, en coupe — */
{
const y0=130,def=k=>`<defs><pattern id="des-pf${k}" y="${y0}" width="22" height="10" patternUnits="userSpaceOnUse"><rect width="22" height="10" fill="${FO}"/><rect x=".7" y=".7" width="20.600" height="8.600" rx="4.300" fill="${F}"/></pattern><linearGradient id="des-gl${k}"><stop offset="0" stop-color="#a8741a"/><stop offset=".3" stop-color="#f7d68a"/><stop offset=".62" stop-color="#d9982a"/><stop offset="1" stop-color="#8a5a10"/></linearGradient>${metal('des-gs'+k)}</defs>`;
const bloc=k=>`<rect x="36" y="${y0}" width="248" height="120" fill="url(#des-pf${k})"/>${trait(`M36 ${y0}V250M284 ${y0}V250M36 ${y0}H284`,FO,2.5)}<path d="M132 ${y0-1.5}V224H188V${y0-1.5}z" fill="#fffaf0"/>${trait(`M132 ${y0}V224H188V${y0}`,FO,2)}`;
// l'insert : deux bandes moletées et une gorge. ouvert : la moitié avant est enlevée, on voit le filetage
const insert=(k,x,y,ouvert)=>{const w=64,h=80;let m='',z='';for(let i=-28;i<=28;i+=7)m+=`M${x+i} ${y+2}l4 ${h*.36}M${x+i+4} ${y+h*.6}l-4 ${h*.36}`;for(let i=0;i<11;i++)z+=`M${x-21} ${n1(y+3+i*7.4)}l5 3.700l-5 3.700M${x+21} ${n1(y+3+i*7.4)}l-5 3.700l5 3.700`;
  return`<path d="M${x-w/2} ${y}h${w}v${h*.4}h-3v${h*.16}h3v${h*.44}h-3l-3 4h${-(w-12)}l-3 -4h-3v${-h*.44}h3v${-h*.16}h-3z" fill="url(#des-gl${k})" stroke="#7a4e0c" stroke-width="1.400"/>`+trait(m,'#7a4e0c99',1.8)+(ouvert?`<rect x="${x-21}" y="${y}" width="42" height="${h+4}" fill="#6b430a"/>`+trait(z,'#f3cf7c',1.4):'')};
I('#des-i1').innerHTML=def(1)+bloc(1)+insert(1,160,28)+cote(128,192,16)+T(206,30,'insert M3')+T(206,50,'Ø 4,6 mm')+coteV(114,28,112)+T(104,75,'5,7',fin)+vers(160,115,160,130,EN,2.6)+cote(133,187,162)+T(160,183,'4,0',mil)+coteV(206,y0,224,'#fff')+T(217,182,'6,7',blanc);
I('#des-i2').innerHTML=def(2)+bloc(2)+`<radialGradient id="des-fe2"><stop offset="0" stop-color="#ffb02e" stop-opacity=".95"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient><ellipse cx="160" cy="158" rx="80" ry="60" fill="url(#des-fe2)"/>`+insert(2,160,94,true)+`<path d="M108 ${y0}q3 -9 11 -9h9v9zM212 ${y0}q-3 -9 -11 -9h-9v9z" fill="#ff7a4a" stroke="${FO}" stroke-width="1.500"/>`+
 `<path d="M145 -8h30v50l-4 42l-4 54h-14l-4 -54l-4 -42z" fill="url(#des-gs2)" stroke="${GO}" stroke-width="1.500"/>`+trait('M146 42h28',GO,1.5)+vers(114,46,114,84,EN,3)+T(192,34,'fer à souder')+T(192,54,'230 °C, PLA');
{let f='';for(let i=0;i<14;i++)f+=`M145 ${80+i*8.6}l30 4`;const h=x=>`M${x} ${y0}l22 -30`;
 I('#des-i3').innerHTML=def(3)+bloc(3)+insert(3,160,y0,true)+`<path d="M20 100H137V${y0}H20zM183 100H300V${y0}H183z" fill="#c3c6d0" stroke="${GO}" stroke-width="2"/>`+trait([24,52,80,108,190,218,246,274].map(h).join(''),'#6d708088',2)+
  `<path d="M144 70h32v128l-4 5h-24l-4 -5z" fill="url(#des-gs3)" stroke="${GO}" stroke-width="1.500"/>`+trait(f,GO,1.6)+`<rect x="125" y="50" width="70" height="50" rx="5" fill="url(#des-gs3)" stroke="${GO}" stroke-width="1.500"/><path d="M148 50v21h24v-21z" fill="#4b4d59"/>`+vers(112,176,112,140,'#fff',3.4)+vers(208,176,208,140,'#fff',3.4)+T(160,36,'vis M3',mil)+T(28,90,'tôle')+T(208,90,'trou 3,4')}
// sans insert : écrou prisonnier, vis dans le plastique, vis traversante. Dessinés autour de x = 0, puis agrandis
{const vis=l=>{let f='';for(let i=0;i<l/5-1;i++)f+=`M-7 ${35+i*5}l14 2.200`;return`<path d="M-7 31h14v${l}l-3 3h-8l-3 -3z" fill="url(#des-gs4)" stroke="${GO}" stroke-width="1"/>`+trait(f,GO,1.1)+`<rect x="-15" y="12" width="30" height="20" rx="3" fill="url(#des-gs4)" stroke="${GO}" stroke-width="1.200"/><path d="M-6 12v9h12v-9z" fill="#4b4d59"/>`};
 const ecrou=y=>`<rect x="-18" y="${y}" width="36" height="14" rx="2" fill="url(#des-gs4)" stroke="${GO}" stroke-width="1.200"/>`+trait(`M-9 ${y+1}v12M9 ${y+1}v12`,GO,1.2),tole=`<path d="M-84 32h75v14h-75zM9 32h75v14h-75z" fill="#c3c6d0" stroke="${GO}" stroke-width="1.500"/>`;
 const vue=(id,b,creux,suite)=>I(id).innerHTML=`<defs><pattern id="${id.slice(1)}p" y="46" width="16" height="7" patternUnits="userSpaceOnUse"><rect width="16" height="7" fill="${FO}"/><rect x=".5" y=".5" width="15" height="6" rx="3" fill="${F}"/></pattern></defs><g transform="translate(160 0) scale(1.42)"><rect x="-72" y="46" width="144" height="${b-46}" fill="url(${id}p)" stroke="${FO}" stroke-width="2"/><path d="${creux}" fill="#fffaf0" stroke="${FO}" stroke-width="1.500"/>${tole}${suite}</g>`;
 vue('#des-i4',128,'M-9 46v33h-12v18h12v20h18v-20h12v-18h-12v-33z',vis(78)+ecrou(81));
 vue('#des-i5',128,'M-5 46v68h10v-68z',vis(62));
 vue('#des-i6',104,'M-9 46v58h18v-58z',`<rect x="-24" y="104" width="48" height="4" fill="#8b8e9b" stroke="${GO}" stroke-width=".8"/>`+vis(96)+ecrou(108));
 I('#des-i4').insertAdjacentHTML('afterbegin',`<defs>${metal('des-gs4')}</defs>`)}
}

/* — 6. le clip — */
{
const cl=I('#des-cl'),L=I('#des-cll'),h=I('#des-clh'),y=I('#des-cly'),b=I('#des-cp'),LIM={PETG:[5.1*.7,1500],PLA:[2.9*.7,2200]};let t=0,anim=0;
const etat=()=>{const l=+L.value,e=+h.value,f=+y.value,eps=150*e*f/(l*l),[u,E]=LIM[S.querySelector('input[name=des-cm]:checked').value];return{l,e,f,eps,u,s:u*.6,P:10*e*e*E*eps/100/(6*l)}};
// t : 0, le bord arrive ; vers 0,5 il est sur le crochet ; 1, il est passé
function tracer(){const o=etat(),P=12,x0=58,xb=x0+o.l*P,H=o.e*P,cy=142,F2=o.f*P,casse=o.eps>o.u,b0=Math.min(xb+116,394),bx=mix(b0,xb-47,t),pt=xb+28,av=bx,ar=bx+45,tr=(b0-pt+13)/(b0-xb+47);
  let fl=0;if(av<pt&&ar>xb)fl=av>xb+6?Math.min(1,(pt-av)/22):ar>xb+4?1:Math.max(0,(ar-xb)/4);
  const rompu=casse&&t>tr,k=rompu?0:fl*(F2+2),v=x=>k*(3*o.l*P*x*x-x*x*x)/(2*(o.l*P)**3),A=[],B=[];
  for(let i=0;i<=24;i++){const x=i/24*o.l*P,d=v(x);A.push([x0+x,cy+d]);B.unshift([x0+x,cy+H+d])}
  const pen=k*1.5/(o.l*P),d=v(o.l*P),cr=[[xb,cy-F2-2+d],[xb+5,cy-F2-2+d+pen*5],[xb+28,cy+H*.3+d+pen*28],[xb+26,cy+H+d+pen*26]],R=Math.min(18,H*.5+5),dents=[0,6,-3,5,0].map((e,i)=>[x0+R+e,cy+H*i/4]),doigt=chemin(rompu?[...A.filter(p=>p[0]>x0+R+6),...cr,...B.filter(p=>p[0]>x0+R+6),...[...dents].reverse()]:[...A,...cr,...B],'Z'),chaud=Math.min(1,o.eps/o.u)*(rompu?0:fl),chute=rompu?Math.min(1,(t-tr)/.4):0,hx=x0+Math.min(o.l*P*.4,90);
  cl.innerHTML=`<defs><linearGradient id="des-ra"><stop offset="0" stop-color="${JA}"/><stop offset="1" stop-color="${JA}" stop-opacity="0"/></linearGradient><linearGradient id="des-rb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#30323c"/><stop offset=".28" stop-color="#6b6e7d"/><stop offset="1" stop-color="#3b3d48"/></linearGradient><clipPath id="des-cd"><path d="${doigt}"/></clipPath></defs>`+
   `<path d="M-2 46H${x0-6}q6 0 6 6V${cy-R}Q${x0} ${cy} ${x0+R} ${cy}${rompu?chemin(dents).replace('M','L'):'V'+n1(cy+H)}Q${x0} ${n1(cy+H)} ${x0} ${n1(cy+H+R)}V240q0 6 -6 6H-2z" fill="${F}" stroke="${FO}" stroke-width="1.600"/>`+
   `<g${chute?` transform="translate(${n1(chute*14)} ${n1(chute*chute*(262-cy-H))}) rotate(${n1(chute*12)} ${x0+60} ${cy})"`:''}><path d="${doigt}" fill="${F}" stroke="${FO}" stroke-width="1.600" stroke-linejoin="round"/><g clip-path="url(#des-cd)"><rect x="${x0}" y="${cy-6}" width="${n1(o.l*P*.6)}" height="${n1(H*.38+6)}" fill="url(#des-ra)" opacity="${chaud.toFixed(2)}"/>${trait([.25,.5,.75].map(q=>chemin(A.map(([a,c])=>[a,c+H*q]))).join(''),'#4b002050',1.4)}</g></g>`+
   `<path d="M${n1(bx)} -4H${n1(bx+45)}V${n1(cy-6)}q0 4 -4 4H${n1(bx+4)}q-4 0 -4 -4z" fill="url(#des-rb)" stroke="${EN}" stroke-width="1.600"/>`+
   (t<.02?fleche([bx-6,60],[bx-60,60],{ep:9,tete:20,c:EN})+cote(x0,xb,cy+H+36)+T((x0+xb)/2,cy+H+60,'L',mil)+vers(hx,cy-26,hx,cy-1)+vers(hx,cy+H+26,hx,cy+H+1)+T(hx-9,cy-14,'h',fin)+T(Math.min(xb+139,417),cy+18,'bord',mil)+vers(xb-16,cy-F2-28,xb-16,cy-F2-2)+trait(`M${n1(xb-26)} ${n1(cy-F2-2)}H${n1(xb-3)}`)+T(xb-24,cy-F2-14,'y',fin):'')+T(28,72,'pièce',mil+' '+blanc)}
const maj=()=>{anim++;t=0;b.textContent='Enfoncer le clip';const o=etat(),p=v=>Math.min(99,v/o.u*50),ok=o.eps<=o.s,une=o.eps<=o.u;I('#des-clo').textContent=o.l+NB+'mm';I('#des-cho').textContent=nf(o.e,1)+NB+'mm';I('#des-cyo').textContent=nf(o.f,1)+NB+'mm';
  I('#des-jg').innerHTML=fr(`<div class="jl"><p class="num grand">Étirement : ${nf(o.eps,1)} %</p><p><strong>${ok?'Il s\'ouvre et se referme souvent.':une?'Bon pour un montage unique.':'Trop étiré : il casse, ou reste plié.'}</strong> ${ok?'Tu restes sous la limite des ouvertures répétées.':une?'À force de l\'ouvrir, il s\'abîmerait.':'Allonge-le, amincis-le, ou réduis le crochet.'}${une?` Large de 10 mm, il plie avec ${o.P<10?nf(o.P,1):Math.round(o.P)} N.`:''}</p></div><div class="ja" role="img" aria-label="Étirement de ${nf(o.eps,1)} %. Limite : ${nf(o.s,1)} % pour un usage répété, ${nf(o.u,1)} % pour une seule fois."><i class="j1" style="width:${p(o.s)}%"><span>souvent</span></i><i class="j2" style="width:${p(o.u)-p(o.s)}%"><span>une fois</span></i><i class="j3"><span>trop</span></i><b style="left:${p(o.eps)}%"></b></div><div class="je"><span style="left:${p(o.s)}%">${nf(o.s,1)} %</span><span style="left:${p(o.u)}%">${nf(o.u,1)} %</span></div>`);tracer()};
for(const e of[L,h,y])e.addEventListener('input',maj);S.querySelectorAll('input[name=des-cm]').forEach(e=>e.addEventListener('change',maj));document.addEventListener('restaure',maj);
b.addEventListener('click',()=>{const id=++anim;if(t>=1){t=0;b.textContent='Enfoncer le clip';tracer();return}const bout=()=>{t=1;b.textContent='Recommencer';tracer()};if(CALME)return bout();const t0=performance.now();const pas=n=>{if(id!==anim)return;t=Math.min(1,(n-t0)/2400);if(t<1){tracer();requestAnimationFrame(pas)}else bout()};requestAnimationFrame(pas)});
maj();
// trois doigts : imprimé debout, couché, aminci vers le bout
{const mur=x=>`<path d="M${x} 22h20q4 0 4 4V52q0 8 8 8V84q-8 0 -8 8v24q0 4 -4 4h-20z" fill="${F}" stroke="${FO}" stroke-width="1.500"/>`,D=(x,e)=>`M${x+30} 60H${x+104}V46h5l19 ${e>15?20:16}L${x+127} ${60+e}H${x+104}L${x+30} 84z`;
 const doigt=(x,e,l,i)=>`<clipPath id="des-d${i}"><path d="${D(x,e)}"/></clipPath><path d="${D(x,e)}" fill="${F}" stroke="${FO}" stroke-width="1.500" stroke-linejoin="round"/><g clip-path="url(#des-d${i})">${trait(l,'#4b002060',1.5)}</g>`;
 let v='',h='',a='';for(let i=0;i<20;i++)v+=`M${38+i*5} 40v60`;for(let i=0;i<6;i++)h+=`M182 ${48+i*6}h110`;for(let i=0;i<6;i++)a+=`M328 ${n1(48+i*6)}L402 ${n1(54+i*3)}h30`;
 I('#des-c2').innerHTML=mur(6)+`<g transform="translate(9 9) rotate(15 36 60)">${doigt(6,24,v,1)}</g><path d="M36 60l5 6l-5 6l6 6l-5 6" fill="none" stroke="#fffaf0" stroke-width="4"/>`+
  mur(152)+doigt(152,24,h,2)+mur(298)+doigt(298,12,a,3)+T(72,150,'debout',mil)+T(72,169,'1,8 %',mil)+T(218,150,'couché',mil)+T(218,169,'3,6 %',mil)+T(364,150,'aminci',mil)+T(364,169,'+ 60 % de course',mil)}
}
}
