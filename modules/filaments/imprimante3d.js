/* L'imprimante de l'onglet Comprendre, en 3D : une machine fermée à plateau descendant, avec son chargeur de quatre bobines.
   Machine de principe, aux proportions simplifiées : ce n'est le plan d'aucun modèle. Cotes en mm, y vers le haut.
   Le temps, la couche et la couleur viennent de la page : ici on ne fait que les montrer. */
const IMPRIMANTE3D=(()=>{
const{T,Vue,bloc,matiere,cordons,cordon,buseA,buse,lumieres,rond}=VUE3D;
const FIL={p:'#d3185c',c:'#17915a',f:'#f5a800',x:'#2b62e0'};
const HC=112,U=HC/190;                     // hauteur du cactus à l'écran, un peu agrandi ; sa silhouette est dessinée sur 190 unités
const YB=127,PURGE=[76,-40];               // hauteur de la pointe de la buse, et poste de purge (x, z)

function creer(boite){
  const V=new Vue(boite,{fov:26,elMin:-4,cible:[0,115,0],rayon:199,rayonL:150,depart:'machine',nom:'Imprimante 3D fermée qui dépose un cactus en pot couche par couche, sous un boîtier de quatre bobines. Flèches pour tourner, plus et moins pour zoomer.',
    vues:{machine:{az:-27,el:7},buse:{az:-20,el:24,zoom:3.2,dy:16}}});
  const S=V.scene,M=(c,o={})=>new T.MeshPhongMaterial({color:c,specular:0x222226,shininess:24,...o}),pose=(g,m,x=0,y=0,z=0,p=S)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);p.add(q);return q};
  const tube=(r,l,m,x,y,z,axe='y',p=S,n=18)=>{const g=new T.CylinderGeometry(r,r,l,n);if(axe==='x')g.rotateZ(Math.PI/2);if(axe==='z')g.rotateX(Math.PI/2);return pose(g,m,x,y,z,p)};
  const ciel=new T.HemisphereLight(0xffffff,0x8d8577,.72),jour=new T.DirectionalLight(0xffffff,.6);jour.position.set(-.5,.9,.75);S.add(ciel,jour);
  const lampe=new T.PointLight(0xfff3dc,.3,420,1.2);lampe.position.set(-20,158,60);S.add(lampe);
  const theme=()=>{const n=document.documentElement.dataset.theme,s=n?n==='dark':matchMedia('(prefers-color-scheme: dark)').matches;ciel.intensity=s?.5:.78;jour.intensity=s?.35:.6;V.demander()};
  V.avant.push(()=>{coque.visible=V.e.zoom<1.9});
  theme();matchMedia('(prefers-color-scheme: dark)').addEventListener('change',theme);new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

  const graph=M(0x34353f),noir=M(0x1d1e24),gris=M(0x55576a),acier=M(0xb9bcc8,{specular:0xffffff,shininess:70}),creme=new T.MeshBasicMaterial({color:0xf6ead0}),creme2=new T.MeshBasicMaterial({color:0xe9d8b4}),sol=new T.MeshBasicMaterial({color:0xd8c497});
  const verre=o=>new T.MeshPhongMaterial({color:0xcfe0ea,transparent:true,opacity:o,specular:0xffffff,shininess:120,depthWrite:false,side:T.DoubleSide});

  /* — le châssis — la coque s'efface quand on regarde de près */
  const coque=new T.Group();S.add(coque);
  pose(bloc(208,36,192,9,2),graph,0,-19,-2);                                        // socle
  for(const x of[-84,84])for(const z of[-78,74])tube(9,7,noir,x,-40,z);             // pieds
  for(const x of[-97,97])for(const z of[-91,87])pose(bloc(14,184,14,4),graph,x,90,z,z>0?coque:S);// montants
  pose(bloc(208,22,14,5),graph,0,189,-91,coque);pose(bloc(208,14,14,5),graph,0,193,87,coque);
  for(const x of[-97,97])pose(bloc(14,22,192,5),graph,x,189,-2,coque);
  pose(new T.BoxGeometry(182,3,166),graph,0,198,-2,coque);                          // dessus
  pose(new T.BoxGeometry(180,2,164),creme,0,195.5,-2,coque);
  pose(new T.BoxGeometry(182,180,3),graph,0,89,-94);pose(new T.BoxGeometry(180,178,2),creme,0,89,-91.4);  // fond
  pose(new T.BoxGeometry(3,180,166),graph,101,89,-2);pose(new T.BoxGeometry(2,178,164),creme2,98.4,89,-2); // droite
  pose(new T.BoxGeometry(180,2,164),sol,0,0,-2);
  pose(new T.BoxGeometry(1.6,178,164),verre(.16),-101,89,-2,coque);                       // vitre de gauche
  const porte=pose(new T.BoxGeometry(180,178,1.6),verre(.1),0,89,93,coque);porte.renderOrder=5;
  {const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),g=q.createLinearGradient(0,0,128,128);g.addColorStop(.3,'rgba(255,255,255,0)');g.addColorStop(.34,'rgba(255,255,255,.5)');g.addColorStop(.43,'rgba(255,255,255,.35)');g.addColorStop(.45,'rgba(255,255,255,0)');g.addColorStop(.49,'rgba(255,255,255,.3)');g.addColorStop(.52,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,128,128);
   const r=pose(new T.PlaneGeometry(180,178),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:.42,depthWrite:false}),0,89,94.2,coque);r.renderOrder=6}
  pose(bloc(5,46,6,2.4),acier,84,92,97,coque);                                            // poignée
  pose(new T.BoxGeometry(120,3,3),new T.MeshBasicMaterial({color:0xfffbe8}),0,192,76,coque); // bande lumineuse
  const ec=document.createElement('canvas');ec.width=256;ec.height=112;const eq=ec.getContext('2d'),et=new T.CanvasTexture(ec);                 // écran
  pose(bloc(62,28,5,3),noir,-64,-19,95);pose(new T.PlaneGeometry(56,24.5),new T.MeshBasicMaterial({map:et}),-64,-19,97.7);
  tube(3.4,2,new T.MeshBasicMaterial({color:0xffc730}),88,-19,95,'z');
  {const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d'),g=q.createRadialGradient(128,128,40,128,128,128);g.addColorStop(0,'rgba(40,22,0,.5)');g.addColorStop(.62,'rgba(40,22,0,.34)');g.addColorStop(1,'rgba(40,22,0,0)');q.fillStyle=g;q.fillRect(0,0,256,256);
   const o=pose(new T.PlaneGeometry(340,320),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}),0,-43.4,0);o.rotation.x=-Math.PI/2;o.renderOrder=-1}

  /* — le chargeur de bobines — */
  const bobines={};
  pose(bloc(204,30,150,10,2.5),graph,0,215,-10,coque);pose(new T.BoxGeometry(186,4,132),noir,0,230,-10,coque);
  {const flasque=()=>{const s=new T.Shape();s.absarc(0,0,33,0,Math.PI*2);for(let i=0;i<3;i++){const a=i*Math.PI*2/3,h=new T.Path();for(let k=0;k<=10;k++){const b=a+.18+k/10*1.72;h[k?'lineTo':'moveTo'](26*Math.cos(b),26*Math.sin(b))}for(let k=10;k>=0;k--){const b=a+.26+k/10*1.56;h.lineTo(13*Math.cos(b),13*Math.sin(b))}h.closePath();s.holes.push(h)}
     const t=new T.Path();t.absarc(0,0,7,0,Math.PI*2);s.holes.push(t);const g=new T.ExtrudeGeometry(s,{depth:1.8,bevelEnabled:false,curveSegments:36});g.rotateY(Math.PI/2);return g};
   const F=flasque(),bl=M(0xf1ede2);
   ['p','c','f','x'].forEach((k,i)=>{const g=new T.Group();g.position.set(-69+46*i,246,-10);const fil=M(FIL[k],{shininess:40});
     pose(F,bl,-17,0,0,g);pose(F,bl,15.2,0,0,g);tube(28.5,30.4,fil,0,0,0,'x',g,44);
     for(let j=-3;j<=3;j++){const a=new T.TorusGeometry(28.6,.55,5,44);a.rotateY(Math.PI/2);pose(a,M(FIL[k],{shininess:60,specular:0x666666}),j*4.3,0,0,g)}coque.add(g);bobines[k]=g});
   const p=new T.Shape();p.moveTo(-72,0);p.lineTo(72,0);p.lineTo(72,14);p.bezierCurveTo(72,42,52,54,26,54);p.lineTo(-40,54);p.bezierCurveTo(-60,54,-72,44,-72,24);p.lineTo(-72,0);
   const g=new T.ExtrudeGeometry(p,{depth:198,bevelEnabled:true,bevelSize:2,bevelThickness:2,bevelSegments:2,curveSegments:14});g.rotateY(-Math.PI/2);g.translate(99,230,-10);
   const c=pose(g,new T.MeshPhongMaterial({color:0x8b93a6,transparent:true,opacity:.2,specular:0xffffff,shininess:90,depthWrite:false}),0,0,0,coque);c.renderOrder=7}

  /* — les axes : deux rails, le portique, la tête — */
  for(const x of[-84,84]){tube(3,166,acier,x,166,-2,'z');pose(new T.BoxGeometry(5,3,166),gris,x,175,-2)}
  const port=new T.Group();S.add(port);tube(4.2,168,M(0x23242b,{shininess:60}),0,166,0,'x',port);tube(1.6,168,acier,0,172,3.4,'x',port);
  for(const x of[-84,84])pose(bloc(15,17,24,3),gris,x,167,0,port);
  const tete=new T.Group();S.add(tete);
  pose(bloc(38,44,26,6,2),gris,0,157,13,tete);pose(bloc(30,31,3,4),M(0x6b6e82),0,160,26.6,tete);
  {const v=pose(new T.TorusGeometry(9.5,1.3,8,36),noir,0,161,28.4,tete);v.scale.z=.6;tube(8.8,1,noir,0,161,28,'z',tete);const h=pose(new T.CylinderGeometry(2.6,2.6,1.6,20),gris,0,161,28.6,tete);h.rotation.x=Math.PI/2;
   for(let i=0;i<7;i++){const a=i*Math.PI*2/7,q=pose(new T.BoxGeometry(6.4,2.2,.8),gris,5.4*Math.cos(a),161+5.4*Math.sin(a),28.6,tete);q.rotation.z=a+.55}}
  const bu=buse();bu.position.y=YB;bu.scale.setScalar(1.35);tete.add(bu);
  tube(3.4,10,acier,0,183,9,'y',tete);
  const gaine=new T.Mesh(new T.BufferGeometry(),M(FIL.p,{shininess:60}));S.add(gaine);
  tube(4.5,8,acier,0,193,-62,'y',coque);

  /* — le plateau et ses trois vis — */
  const lit=new T.Group();S.add(lit);
  const tx=document.createElement('canvas');tx.width=tx.height=512;{const q=tx.getContext('2d');q.fillStyle='#dba02c';q.fillRect(0,0,512,512);let s=7;const al=()=>(s=(s*16807)%2147483647)/2147483647;
    for(let i=0;i<30000;i++){q.fillStyle=i&1?'rgba(255,238,170,.2)':'rgba(96,58,0,.15)';q.fillRect(al()*512,al()*512,2,2)}q.strokeStyle='rgba(255,248,220,.4)';q.lineWidth=2;for(let i=1;i<8;i++){q.beginPath();q.moveTo(i*64,0);q.lineTo(i*64,512);q.moveTo(0,i*64);q.lineTo(512,i*64);q.stroke()}
    const g=q.createRadialGradient(256,256,60,256,256,170);g.addColorStop(0,'rgba(50,26,0,.6)');g.addColorStop(1,'rgba(50,26,0,0)');q.fillStyle=g;q.fillRect(0,0,512,512)}
  const ta=new T.CanvasTexture(tx);ta.anisotropy=8;
  const pq=new T.Mesh(new T.ExtrudeGeometry(rond(132,132,5),{depth:1.4,bevelEnabled:false,curveSegments:8}),[M(0xffffff,{map:ta,specular:0x554422}),M(0x9a7024)]);{const u=pq.geometry.attributes.uv,p=pq.geometry.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/132+.5,p.getY(i)/132+.5)}
  pq.rotation.x=-Math.PI/2;pq.position.y=-1.4;lit.add(pq);
  const tapis=bloc(134,134,5,5,1);tapis.rotateX(-Math.PI/2);pose(tapis,noir,0,-4.2,0,lit);
  pose(bloc(162,7,16,3),gris,0,-10.4,0,lit);pose(bloc(16,7,86,3),gris,0,-10.4,-38,lit);
  const vt=document.createElement('canvas');vt.width=vt.height=32;{const q=vt.getContext('2d');q.fillStyle='#c9ccd6';q.fillRect(0,0,32,32);q.strokeStyle='#757887';q.lineWidth=9;for(const d of[-32,0,32]){q.beginPath();q.moveTo(-4,36+d);q.lineTo(36,-4+d);q.stroke()}}
  const vis=new T.CanvasTexture(vt);vis.wrapS=vis.wrapT=T.RepeatWrapping;vis.repeat.set(1,28);const mv=M(0xffffff,{map:vis,specular:0xffffff,shininess:60});
  for(const[x,z]of[[-78,0],[78,0],[0,-78]]){tube(3.2,150,mv,x,76,z);tube(7,11,acier,x,-10.4,z,'y',lit);tube(6.5,6,noir,x,3,z)}

  /* — la purge — */
  const bac=new T.Group();bac.position.set(PURGE[0]+3,1,PURGE[1]);S.add(bac);pose(new T.BoxGeometry(24,2,44),noir,0,1,0,bac);for(const s of[-1,1]){pose(new T.BoxGeometry(24,13,2),noir,0,7.5,21*s,bac);pose(new T.BoxGeometry(2,13,44),noir,11*s,7.5,0,bac)}
  const crottes=[0,1].map(i=>{const g=new T.Group();[[0,0,0,3.6],[2.6,1.4,1.5,2.8],[-2.4,1,-1.6,2.9],[.4,2.8,-.4,2.5]].forEach(([x,y,z,r],j)=>pose(new T.SphereGeometry(r,14,10),M(j%2?[FIL.p,FIL.c][i]:[FIL.c,FIL.f][i],{shininess:60}),x,y,z,g));g.visible=false;S.add(g);return g});

  /* — le cactus, cordon par cordon — */
  const MF={},MC={},larg={value:2},haut={value:2};for(const k in FIL){MF[k]=matiere(FIL[k],1,1,{uW:larg,uH:haut});MC[k]=matiere(FIL[k],1,1,{uW:larg,uH:haut})}
  let couches=[],pas=2,cour=null;const pile=new T.Group();lit.add(pile);
  // contours d'une couche : le pot, le tronc côtelé et ses bras, la fleur
  function contours(h,segs){
    const c=segs.find(s=>s[0]<0&&s[1]>0)||segs[0],k=c[2],L=[],tr=k==='c'?Math.min(-c[0],c[1],h<.4?33:h<.8?33:99)*U:0;
    for(const s of segs)if(s!==c)L.push({x:(s[0]+s[1])/2*U,r:()=>(s[1]-s[0])/2*U});
    if(k==='p')L.unshift({x:0,r:()=>c[1]*U});
    else if(k==='f')L.unshift({x:0,r:t=>c[1]*U*(1+.2*Math.cos(5*t))});
    else{const cote=(e,cs)=>{if(e<=tr*1.02||cs<=0)return 0;const R=12*U,a=e-R,b=a*cs,d=b*b-a*a+R*R;return d>0?b+Math.sqrt(d):cs>0&&a*Math.sqrt(1-cs*cs)<R?R/Math.sqrt(1-cs*cs+1e-9):0};
      const gx=-c[0]*U,dx=c[1]*U;L.unshift({x:0,r:t=>{const cs=Math.cos(t),sn=Math.abs(Math.sin(t));let r=tr*(1+.07*Math.cos(9*t));
        for(const[e,q]of[[dx,cs],[gx,-cs]])if(e>tr*1.02&&q>0){const R=12*U,a=e-R,d=q*q*a*a-a*a+R*R;r=Math.max(r,d>=0?q*a+Math.sqrt(d):sn>1e-4&&R/sn*q<=a?R/sn:0)}return r}})}
    return{k,L}}
  function couche(j,N,coupe){
    const h=(j+.5)/N,{k,L}=contours(h,coupe(h)),W=larg.value,pw=W*.9,o=[],n=72;
    const plein=[.25,.33].some(b=>h<b&&h>b-2.2/N)||h>.78||j<2||(h>.33&&h<.36);
    for(const f of L){for(const e of[W/2,W/2+pw]){const P=[];for(let i=0;i<n;i++){const t=2*Math.PI*i/n,r=Math.max(.3,f.r(t)-e);P.push([f.x+r*Math.cos(t),r*Math.sin(t)])}P.push(P[0]);if(f.r(.3)>e)o.push(P)}
      const E=W/2+1.7*pw,sp=plein?pw:pw*4.2,d=(j%2?-1:1)*Math.PI/4,dx=Math.cos(d),dy=Math.sin(d),dans=(x,y)=>{const r=Math.hypot(x,y);return r<f.r(Math.atan2(y,x))-E};
      for(let q=-Math.floor(42/sp);q*sp<42;q++){let run=null;const P=u=>[u*dx-q*sp*dy,u*dy+q*sp*dx],pos=q&1?-1:1;for(let u=-42;u<=42;u+=.8){const[x,y]=P(u*pos);if(dans(x,y)){run=run||[[x+f.x,y]];run[1]=[x+f.x,y]}else if(run){if(run[1]&&Math.hypot(run[1][0]-run[0][0],run[1][1]-run[0][1])>.8)o.push(run);run=null}}}}
    return{k,...cordons(o)}}

  const PT=new T.Vector3();let teinte='',der='';
  const ecran=(p,cur,tot)=>{const s=Math.round(p*100)+'|'+cur;if(s===der)return;der=s;eq.fillStyle='#12131a';eq.fillRect(0,0,256,112);eq.fillStyle='#fff';eq.font='800 40px "M PLUS Rounded 1c",system-ui,sans-serif';eq.fillText(Math.round(p*100)+' %',16,52);eq.font='700 19px "Atkinson Hyperlegible",sans-serif';eq.fillStyle='#c9c4d3';eq.textAlign='right';eq.fillText(cur+' / '+tot,240,48);eq.textAlign='left';
    eq.fillStyle='#3a3b47';eq.fillRect(16,74,224,18);eq.fillStyle='#ffc730';eq.fillRect(16,74,224*p,18);et.needsUpdate=true};

  // étiquettes accrochées aux pièces
  const cal=document.createElement('div');cal.className='etiq';boite.append(cal);
  const ET=[ // nom, point visé, où (0 partout, 1 de près, 2 de loin), hauteur du trait en px (0 : posée dessus)
    ['chargeur de bobines',()=>[0,215,66],2,0],['tête',()=>[tete.position.x-17,160,tete.position.z+20],2,'g'],['tête',()=>[tete.position.x+4,150,tete.position.z+28],1,0],['buse',()=>[tete.position.x-4,YB+4,tete.position.z+3],1,'g'],
    ['plateau chauffant',()=>[-30,lit.position.y-4,68],0,-30],['chambre fermée',()=>[52,8,80],2,0],['purge',()=>[PURGE[0]+3,12,PURGE[1]+22],2,30],['cordons de plastique',()=>[-34*Math.min(1,HC/190*1.7),lit.position.y+HC*.12,18],1,-34]]
    .map(([n,p,v,d])=>{const e=document.createElement('span');e.textContent=n;if(!d)e.className='nu';cal.append(e);return{e,p,v,d}});
  V.apres.push(()=>{if(cal.hidden)return;const pres=V.e.zoom>1.9,mis=[];for(const{e,p,v,d}of ET){PT.set(...p()).project(V.cam);const x=(PT.x+1)/2*V.w,y=(1-PT.y)/2*V.h,b=v===1&&!pres||v===2&&pres||x<8||x>V.w-8||y<20||y>V.h-8;e.hidden=b;if(b)continue;
      const l=e.offsetWidth,cote=d==='g',g=Math.max(4,cote?x-l-22:Math.min(V.w-l-4,x-l/2));let h=d>0?y-26-d:d<0?y-d:y-13;for(const m of mis)if(Math.abs(m[1]-h)<27&&g<m[0]+m[2]+6&&m[0]<g+l+6)h=m[1]+(d<0?28:-28);if(h+26>V.h){e.hidden=true;continue}mis.push([g,h,l]);
      e.style.transform=`translate(${g.toFixed(1)}px,${h.toFixed(1)}px)`;const s=(k,v)=>e.style.setProperty(k,typeof v==='string'?v:v.toFixed(1)+'px');s('--x',cote?l:x-g);s('--t',cote?y-h:d<0?y-h:'100%');s('--l',cote?Math.max(0,x-g-l):2);s('--h',cote?2:d?Math.abs(d<0?h-y:y-h-26):0)}});

  return{V,
    noms(oui){cal.hidden=!oui;V.demander()},
    batir(N,coupe){for(const c of couches){pile.remove(c.m);c.plein.dispose()}pas=HC/N;haut.value=pas;larg.value=Math.max(2,pas*1.12);cour=null;
      couches=[...Array(N)].map((_,j)=>{const c=couche(j,N,coupe);c.m=cordon(c.plein,MF[c.k]);c.m.position.y=(j+.5)*pas;c.m.visible=false;pile.add(c.m);return c})},
    // j : couche en cours, f : part déjà faite, ch : changement de couleur de `de` vers `c`, g : chute des deux purges (0 à 1)
    etat({j,f,ch,de,c,fini,t,g,p,cur,tot}){
      couches.forEach((q,i)=>{q.m.visible=fini||i<=j-(ch?1:0);q.m.material=MF[q.k]});
      let x,z;const L=couches[j],bout=l=>l[l.length-1];
      const deb=q=>{const a=q.lignes[0][0];return[a[0],-a[1]]},fin=q=>{const l=bout(q.lignes),a=bout(l);return[a[0],-a[1]]};
      if(fini)[x,z]=PURGE;
      else if(ch){const a=fin(couches[j-1]),b=deb(L),k=f<.22?f/.22:f<.8?1:(1-f)/.2,o=f<.8?a:b,s=k*k*(3-2*k);x=o[0]+(PURGE[0]-o[0])*s;z=o[1]+(PURGE[1]-o[1])*s}
      else{const s=f*L.longueur;L.m.material=MC[L.k];MC[L.k].uniforms.uL.value=s;const a=buseA(L.lignes,s);x=a[0];z=-a[1]}
      const n=fini?couches.length:ch?j:j+Math.min(1,f*6),y=YB-n*pas;lit.position.y=y;vis.offset.set(y/8,0);
      tete.position.set(x,0,z);port.position.z=z;
      const act=ch&&f<.5?de:c;if(act!==teinte){teinte=act;gaine.material.color.set(FIL[act])}
      gaine.geometry.dispose();gaine.geometry=new T.TubeGeometry(new T.CatmullRomCurve3([[0,197,-62],[0,190,-62],[x*.35,186,-46+z*.2],[x*.85,192,z-8],[x,187,z+9]].map(p=>new T.Vector3(...p))),26,2.1,8);
      for(const k in bobines)if(k===act)bobines[k].rotation.x=t*1.1;
      crottes.forEach((m,i)=>{const v=g[i];m.visible=v>=0;if(v>=0)m.position.set(PURGE[0]+(i?4:0),YB-6+(6.5+(i?4:0)-YB+6)*v*v,PURGE[1]+(i?9:-3))});
      ecran(p,cur,tot);V.demander()}
  };
}
return{creer};
})();
