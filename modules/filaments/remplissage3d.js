/* Le remplissage en 3D : la pièce d'essai, cordon par cordon, comme dans l'aperçu d'un slicer.
   Les trajets viennent de motifs.js, l'affichage de vue3d.js. Ici : quelles couches montrer, dans quelle couleur, et la buse. */
const REMPLISSAGE3D=(()=>{
const{T,Vue,matiere,cordons,cordon,buseA,buse,lumieres,rond}=VUE3D,{H,W,PAS,BAS,HAUT}=MOTIFS;
const TYPES={pe:'#f07a22',pi:'#ffc21f',re:'#dd1f63',pl:'#8a5bd0'};      // paroi extérieure, paroi intérieure, remplissage, couches pleines
const LOURDS=['gyroid','honey','honey3','hatch','adaptive','support','hilbert','archi'];
const LOURD=1500,PLEIN=45;                 // segments par couche : au-delà, on allège sous le dessus. Densité : au-delà, le fond est un bloc

function creer(boite,suivi){
  const vues={biais:{az:-32,el:38},dessus:{az:0,el:90},cote:{az:0,el:4}};
  const V=new Vue(boite,{fov:28,vues,depart:'biais',rayon:27,rayonL:31.5,nom:'Pièce d\'essai en 3D, imprimée couche par couche. Flèches pour tourner, plus et moins pour zoomer.'});
  lumieres(V.scene);
  const commun={uHaut:{value:0},uProf:{value:9},uPuits:{value:1},uH:{value:H},uW:{value:W}};
  const M={},MC={};for(const t in TYPES){const c=t==='pe'?{...commun,uPuits:{value:0}}:commun;M[t]=matiere(TYPES[t],W,H,c);MC[t]=matiere(TYPES[t],W,H,c)}   // fini, et couche en cours
  // la plaque dorée, son quadrillage et l'ombre de la pièce
  const monde=new T.Group();V.scene.add(monde);
  const tx=document.createElement('canvas');tx.width=tx.height=512;const q=tx.getContext('2d');q.fillStyle='#d9a23a';q.fillRect(0,0,512,512);
  {let s=7;for(let i=0;i<26000;i++){s=(s*16807)%2147483647;const x=s%512;s=(s*16807)%2147483647;const y=s%512;q.fillStyle=i&1?'rgba(255,236,170,.16)':'rgba(96,58,0,.13)';q.fillRect(x,y,1.6,1.6)}}
  q.strokeStyle='rgba(255,248,220,.5)';q.lineWidth=3;q.strokeRect(0,0,512,512);
  const tex=new T.CanvasTexture(tx);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(.1,.1);tex.anisotropy=8;
  const pq=new T.Mesh(new T.ExtrudeGeometry(rond(84,64,5),{depth:1.4,bevelEnabled:true,bevelSize:.3,bevelThickness:.3,bevelSegments:2,curveSegments:8}),[new T.MeshPhongMaterial({map:tex,specular:0x554422,shininess:18}),new T.MeshPhongMaterial({color:0x8a6420})]);
  pq.rotation.x=-Math.PI/2;pq.position.y=-1.72;monde.add(pq);
  const om=document.createElement('canvas');om.width=256;om.height=192;{const c=om.getContext('2d');c.filter='blur(11px)';c.fillStyle='rgba(60,34,0,.62)';c.fillRect(42,42,172,108)}
  const ombre=new T.Mesh(new T.PlaneGeometry(76,57),new T.MeshBasicMaterial({map:new T.CanvasTexture(om),transparent:true,depthWrite:false}));ombre.rotation.x=-Math.PI/2;ombre.position.set(1.4,.02,-1);monde.add(ombre);
  const bu=buse();bu.visible=false;V.scene.add(bu);

  const pieces={},P=e=>pieces[e]||(pieces[e]=MOTIFS.creer(e));
  let pc=null,G=null,etat={p:'gyroid',d:15,z:1,prog:1},montre={pe:true,pi:true,re:true,pl:true},generation=0,geos=new Map(),couches=[],bloc=null,file=[],courant=[],pasMasse=0;
  const groupe=new T.Group();V.scene.add(groupe);

  const jeter=c=>{if(c){c.plein.dispose();if(c.allege!==c.plein)c.allege.dispose()}};
  // les trajets d'une couche, calculés une seule fois pour toutes les couches identiques
  function trajets(k){
    const cle=pc.cle(etat.p,etat.d,k);let c=geos.get(cle);
    if(!c){const L=pc.interieur(etat.p,etat.d,k);let n=0;for(const r of L)n+=r.length-1;c=cordons(L,n>LOURD?(x,y)=>pc.bord(x,y)>-3.4*pc.ech:null);c.lien=MOTIFS.longueur(L.filter(r=>r.lien));geos.set(cle,c)}
    return c;
  }
  function vider(){for(const c of geos.values())jeter(c);geos.clear();for(const c of couches)if(c.r)groupe.remove(c.r);couches.forEach(c=>c.r=null)}
  function monterPiece(e){
    vider();groupe.clear();couches=[];pc=P(e);
    G={pe:cordons(pc.parois[0]),pi:cordons(pc.parois[1])};
    for(let k=0;k<pc.NC;k++){const c={k,y:k*H+H/2,plein:pc.pleine(k)};
      for(const t of['pe','pi']){c[t]=cordon(G[t].plein,M[t]);c[t].position.y=c.y;groupe.add(c[t])}couches.push(c)}
    // sous les motifs très serrés, un bloc remplace les couches du fond : on n'y voit plus aucun vide
    const m=2*(W/2+PAS*1.6),f=rond(pc.LX-m,pc.LY-m,pc.RC-m/2),h=new T.Path();h.absarc(pc.TX,-pc.TY,pc.TR+m/2,0,Math.PI*2,true);f.holes.push(h);
    bloc=new T.Mesh(new T.ExtrudeGeometry(f,{depth:1,bevelEnabled:false,curveSegments:20}),new T.ShaderMaterial({uniforms:{uC:{value:new T.Color(TYPES.re)}},
      vertexShader:'varying vec3 vN,vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader:`uniform vec3 uC;varying vec3 vN,vP;void main(){float f=fract(vP.y/${H.toFixed(2)}),r=.55+.45*smoothstep(0.,.35,f)*smoothstep(1.,.75,f);gl_FragColor=vec4(uC*(vN.y>.5?.35:r*(.62+.3*max(vN.z,0.))),1.);}`}));
    bloc.rotation.x=-Math.PI/2;bloc.position.y=BAS*H;groupe.add(bloc);
    // la plaque et la vue s'adaptent à la taille de la pièce
    monde.scale.setScalar(e);commun.uProf.value=9*e;V.cible.set(0,pc.HT*.36,0);V.rayon=27*e;V.rayonL=31.5*e;
  }
  const reCouche=(k,g)=>{const c=couches[k];if(!c.r){c.r=cordon(g.plein,M[c.plein?'pl':'re']);c.r.position.y=c.y;groupe.add(c.r)}c.g=g;return c};

  // combien de couches de remplissage dessiner en entier sous la couche du dessus
  const serre=()=>etat.d>PLEIN&&LOURDS.includes(etat.p)&&pc.vrai(etat.p,etat.d)!=='plein';
  function visibilite(){
    const z=etat.z-1,s=serre(),N=s?Math.max(8,Math.round(700/etat.d)):Math.max(14,Math.round(900/etat.d));
    const sansMur=!montre.pe&&!montre.pi;
    for(const c of couches){const a=c.k<z,lourd=c.g&&c.g.plein!==c.g.allege,pres=c.k>=z-N*(lourd?1:99);
      c.pe.visible=a&&montre.pe;c.pi.visible=a&&montre.pi&&(!montre.pe||c.k>=z-4);
      if(c.r){c.r.visible=a&&(c.plein?montre.pl&&(!montre.pe&&!montre.pi||c.k>=z-1||c.k===BAS-1||!montre.re):montre.re&&(pres||(sansMur&&!s)));if(lourd)c.r.geometry=pres?c.g.plein:c.g.allege}}
    const h=Math.min(z-N,pc.NC-HAUT)-BAS;bloc.visible=s&&montre.re&&h>0;bloc.scale.z=Math.max(.01,h*H);
    commun.uHaut.value=etat.z*H;commun.uPuits.value=montre.pe||montre.pi?1:.45;
  }
  // la couche en cours : ses cordons s'allongent derrière la buse
  function enCours(){
    for(const m of courant)groupe.remove(m);courant=[];
    const k=etat.z-1,g=trajets(k),L=[['pi',G.pi],['pe',G.pe],[pc.pleine(k)?'pl':'re',g]],tot=L.reduce((s,[,c])=>s+c.longueur,0);
    let reste=etat.prog>=1?1e9:etat.prog*tot,pointe=null;
    for(const[t,c]of L){const m=cordon(c.plein,MC[t]);MC[t].uniforms.uL.value=Math.max(0,reste);m.position.y=k*H+H/2;m.visible=montre[t];groupe.add(m);courant.push(m);
      if(etat.prog<1&&reste>=0&&reste<=c.longueur)pointe=buseA(c.lignes,reste);reste-=c.longueur}
    bu.visible=!!pointe;if(pointe){bu.position.set(pointe[0],(k+1)*H+.02,-pointe[1]);bu.scale.setScalar(pc.ech)}
    return tot;
  }
  // calcule les couches manquantes par petits lots, de la plus visible à la plus cachée, sans figer la page
  function travailler(){
    if(!file.length)return false;const t0=performance.now();
    while(file.length&&performance.now()-t0<9){const k=file.shift();reCouche(k,trajets(k))}
    visibilite();if(!file.length)peser();return file.length>0;
  }
  V.avant.push(travailler);
  V.onSobre=()=>{cordons.sobre=true;const e=etat;pc=null;api.etat({...e})};
  function peser(){
    // grammes : longueur de tous les cordons × section × masse volumique du PLA
    const n=pc.NC,g=MOTIFS.masse,pe=G.pe.longueur*n,pi=G.pi.longueur*n;let re=0,nr=0,pl=0;
    // les raccords des zigzags ne comptent pas : dans un slicer les autres motifs en ont aussi, et ici on ne les dessine pas
    for(const c of couches)if(c.g){if(c.plein)pl+=c.g.longueur;else{re+=c.g.longueur-c.g.lien;nr++}}
    if(nr)re*=(n-BAS-HAUT)/nr;
    suivi({pe:g(pe),pi:g(pi),re:g(re),pl:g(pl),plein:g(pe+pi+couches[0].g.longueur*n),ech:pc.ech});
  }
  function refaire(){
    vider();suivi(null);const z=etat.z-1,s=serre(),K=s?Math.max(8,Math.round(700/etat.d)):999;
    file=[];for(let i=z;i>=0;i--)if(pc.pleine(i)||i>=z-K)file.push(i);for(let i=z+1;i<pc.NC;i++)if(pc.pleine(i)||!s)file.push(i);
  }
  const api={
    V,TYPES,
    nc:p=>P(MOTIFS.echelle(p)).NC,
    // p : motif, d : densité, z : couche (1 = la première), prog : part de la couche déjà posée
    etat(n){
      const e=MOTIFS.echelle(n.p),neuf=!pc||pc.ech!==e||n.p!==etat.p||n.d!==etat.d,av=etat.z;etat={...n};
      if(!pc||pc.ech!==e)monterPiece(e);etat.z=Math.max(1,Math.min(pc.NC,etat.z));
      if(neuf)refaire();
      else if(serre()&&av!==etat.z){const K=Math.max(8,Math.round(700/etat.d));for(let i=etat.z-1;i>=Math.max(0,etat.z-1-K);i--)if(!couches[i].r&&!file.includes(i))file.push(i)}
      enCours();visibilite();V.demander();
    },
    montrer(t,oui){montre[t]=oui;enCours();visibilite();V.demander()},
    montre
  };
  return api;
}
return{creer,TYPES};
})();
