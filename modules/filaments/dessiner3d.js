/* Le support de capteur de l'onglet Dessiner, en 3D : la même pièce imprimée debout (ratée) puis couchée (corrigée).
   Les cotes viennent de SUPPORT (dessiner.js), l'affichage de vue3d.js. Repère : x vers l'arrière, y vers le haut, z vers le lecteur, en mm.
   Un cordon à l'écran vaut trois couches réelles de 0,2 mm. */
const DESSINER3D=(()=>{
const{T,Vue,bloc,matiere,cordons,cordon,buseA,buse,lumieres,rond,CALME}=VUE3D,{contour,CLIP,AXE,LARG}=SUPPORT;
const W=5/6,H=.6,Z=LARG/2,FIL='#d3185c',NB_R=108,NB_C=50,PIED=12;     // cordon, puis nombre de couches debout et couchée ; la semelle debout en compte 12
const BRAS=40,I=30*125/12;                                            // bras de levier (mm) et inertie de la paroi (mm⁴)

/* — un cordon fermé dessous : ici on voit la pièce de tous les côtés — */
const profil=(()=>{const S=[[-.47,-.5,-.95,-.3],[-.5,.05,-1,.1],[-.33,.5,-.45,.9],[.33,.5,.45,.9],[.5,.05,1,.1],[.47,-.5,.95,-.3]],B=[[.47,-.5,0,-1],[-.47,-.5,0,-1]],p=[],n=[],ix=[];
  const bande=L=>{const d=p.length/3,k=L.length;for(const t of[0,1])for(const[u,v,a,b]of L){p.push(t,u,v);n.push(a,b,0)}for(let i=0;i<k-1;i++)ix.push(d+i,d+i+1,d+k+i,d+i+1,d+k+i+1,d+k+i)};
  bande(S);bande(B);for(const t of[0,1]){const d=p.length/3;for(const[u,v]of S){p.push(t,u,v);n.push(0,0,t?1:-1)}for(let i=1;i<5;i++)t?ix.push(d,d+i,d+i+1):ix.push(d,d+i+1,d+i)}
  return{p:new T.Float32BufferAttribute(p,3),n:new T.Float32BufferAttribute(n,3),i:new T.Uint16BufferAttribute(ix,1)}})();
const tresse=lignes=>{const c=cordons(lignes.filter(l=>l.length>1)),G=c.plein;G.setIndex(profil.i);G.setAttribute('position',profil.p);G.setAttribute('normal',profil.n);if(cordons.sobre)G.setDrawRange(0,36);return c};

/* — les trajets de chaque couche — */
// hachures à 45° d'un rectangle, en évitant des trous ronds [x, y, r]
function hachures(x0,x1,y0,y1,sens,trous=[]){const o=[],m=2*W-.1,k=Math.SQRT1_2,R=Math.hypot(x1-x0,y1-y0)/2,cx=(x0+x1)/2,cy=(y0+y1)/2,ok=(x,y)=>x>x0+m&&x<x1-m&&y>y0+m&&y<y1-m&&trous.every(([a,b,r])=>Math.hypot(x-a,y-b)>r+W);
  for(let q=-Math.ceil(R/W);q*W<=R;q++){let run=null;const s=q&1?-1:1;for(let u=-R;u<=R;u+=.3){const x=cx+u*s*k-q*W*k*sens,y=cy+u*s*k*sens+q*W*k;if(ok(x,y)){run=run||[[x,y],[x,y]];run[1]=[x,y]}else if(run){if(Math.hypot(run[1][0]-run[0][0],run[1][1]-run[0][1])>.4)o.push(run);run=null}}if(run)o.push(run)}return o}
const rond2=(x,y,r)=>{const P=[];for(let i=0;i<16;i++)P.push([x+r*Math.cos(i*Math.PI/8),y+r*Math.sin(i*Math.PI/8)]);P.push(P[0]);return P};
const cadre=(x0,x1,y0,y1,n)=>{const S=[[x0,y0,.35],[x1,y0,.35],[x1,y1,.35],[x0,y1,.35]],o=[];for(let k=0;k<n;k++){const d=(k+.5)*W;if(x1-x0>2*d+.2&&y1-y0>2*d+.2)o.push(contour(S,d))}return o};
// debout : la couche j est une tranche horizontale. Le doigt du haut du clip est à part : il casse
function debout(j){const y=(j+.5)*H,s=j%2?1:-1,o=[];let doigt=null;
  if(j<PIED){const t=[[-22,9,1.25],[-22,-9,1.25]];o.push(...cadre(-36,5,-Z,Z,2),...t.map(([a,b,r])=>rond2(a,b,r+W/2)),...hachures(-36,5,-Z,Z,s,t));return{o,doigt}}
  if(y>=60){o.push(...cadre(-22,5,-Z,Z,2),...hachures(-22,5,-Z,Z,s));return{o,doigt}}
  const c=y>41&&y<52.4?Math.sqrt(36-(y-AXE)**2):0;                     // le trou rond de 12 mm
  if(c>.3)o.push(...cadre(0,5,-Z,-c,3),...cadre(0,5,c,Z,3));else o.push(...cadre(0,5,-Z,Z,3));
  if(y>11.3&&y<14.3)o.push(...cadre(5,12.6,-Z,Z,2),...hachures(5,12.6,-Z,Z,s));
  if(y>14.3&&y<15.3)o.push(...cadre(11,12.5,-Z,Z,1));
  if(y>18.7&&y<19.7)doigt=cadre(11,12.5,-Z,Z,1);
  if(y>19.7&&y<22.7)doigt=[...cadre(5,12.6,-Z,Z,2),...hachures(5,12.6,-Z,Z,s)];
  return{o,doigt}}
// couchée : la couche j est une tranche du profil. Le trou du capteur y ouvre la paroi, les trous d'insert ouvrent la semelle
const goutte=z=>{const r=6.2,p=r*Math.SQRT1_2;return z<=-r?0:z<=p?Math.sqrt(r*r-z*z):z<8.2?r*Math.SQRT2-z:0};
function couchee(j){const z=(j+.5)*H-Z,c=goutte(z),e=Math.sqrt(Math.max(0,4-(Math.abs(z)-9)**2)),o=[];
  const h=c>.3,g=e>.4,xg=g?-22+e:-36,rg=g?.2:2,haut=[[5,65,2],[-22,65,1.5],[-22,60,1.5],[0,60,4]];
  const pied=k=>[[xg,0,rg],[5,0,2],...(k?[]:CLIP),...(h?[[5,AXE-c,.2],[0,AXE-c,.2]]:haut),[0,7,5],[xg,7,rg]];
  for(let k=0;k<3;k++){const d=(k+.5)*W;o.push(contour(pied(k),d));if(h)o.push(contour([[0,AXE+c,.2],[5,AXE+c,.2],...haut],d));if(g&&-22-e+36>2*d+.3)o.push(contour([[-36,0,2],[-22-e,0,.2],[-22-e,7,.2],[-36,7,2]],d))}
  // le cœur de la semelle et des deux angles : des fils qui suivent le congé
  for(const r of[8,8.95,9.8,10.6]){const P=[];for(let a=-90;a<=0;a+=7.5){const x=-5+r*Math.cos(a*Math.PI/180),y=12+r*Math.sin(a*Math.PI/180);if(x<2.3&&y>2.7)P.push([x,y])}
    if(r<9){const x0=xg+(g?2.6:3.4);P.unshift([Math.min(-6,x0),12-r]);P[0][0]=x0;if(g)o.push([[-33.2,12-r],[-22-e-2.6,12-r]].filter((p,i,q)=>q[1][0]-q[0][0]>.6))}o.push(P)}
  if(!h||c<8)for(const r of[6.95,7.8]){const P=[];for(let a=0;a<=90;a+=7.5){const x=-4+r*Math.cos(a*Math.PI/180),y=56+r*Math.sin(a*Math.PI/180);if(x<2.3&&y<62.3)P.push([x,y])}o.push(P)}
  return o}

function creer(boite){
  const vues={place:{az:-38,el:15},plateau:{az:-32,el:30},plateauC:{az:-32,el:36,dy:-14},
    1:{az:-58,el:9,zoom:2.5,dx:6,dy:-17,dz:9},2:{az:-34,el:14,zoom:3.4,dx:4,dy:-22,dz:11},3:{az:-52,el:-9,zoom:1.9,dx:-6,dy:22,dz:2},4:{az:-72,el:5,zoom:2.9,dx:6,dy:17,dz:1},5:{az:-34,el:-26,zoom:1.9,dx:-14,dy:-31,dz:0},6:{az:40,el:13,zoom:2.7,dx:17,dy:-13,dz:2}};
  const V=new Vue(boite,{fov:24,vues,depart:'place',cible:[-5,27,0],rayon:50,rayonL:52,elMin:-40,nom:'Support de capteur en 3D, fait de cordons de plastique framboise : une semelle, une paroi verticale percée et une visière. Flèches pour tourner, plus et moins pour zoomer.'});
  lumieres(V.scene);
  const S=V.scene,M=(c,o={})=>new T.MeshPhongMaterial({color:c,specular:0x222226,shininess:26,...o}),pose=(g,m,x=0,y=0,z=0,p=S)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);p.add(q);return q};
  const cyl=(r,l,m,x,y,z,axe='y',p=S,n=28,r2=r)=>{const g=new T.CylinderGeometry(r2,r,l,n);if(axe==='x')g.rotateZ(-Math.PI/2);if(axe==='z')g.rotateX(Math.PI/2);return pose(g,m,x,y,z,p)};
  const toile=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.anisotropy=8;return t};
  const plast=M(FIL,{specular:0x4a2030,shininess:34}),acier=M(0xb9bcc8,{specular:0xffffff,shininess:70}),graph=M(0x34353f),noir=M(0x1d1e24),laiton=M(0xd9982a,{specular:0xfff0c0,shininess:60});

  /* — la matière des cordons : elle plie avec la paroi, et pend là où rien ne la porte — */
  const uF={value:0},uEI={value:1500*I};
  const fil=(o={})=>{const m=matiere(FIL,W,H,o.uL?{uL:o.uL}:{});Object.assign(m.uniforms,{uF,uEI,uS:{value:o.pend||0}});
    m.vertexShader=m.vertexShader.replace('uniform float uL,uW,uH;','uniform float uL,uW,uH,uF,uEI,uS;')
      .replace('vN=mat3',`w.y-=uS*pow(clamp(-w.x/22.,0.,1.),1.4)*(.62+.38*sin(w.z*1.25+w.x*.8));float e=max(w.y-7.2,0.),q=min(e,${BRAS}.);w.x+=uF*(${3*BRAS}.*q*q-q*q*q+${3*BRAS*BRAS}.*(e-q))/(6.*uEI);vN=mat3`);return m};
  const MF=fil(),uL={value:1e9},MC=fil({uL}),MP=[fil({pend:2.4}),fil({pend:1.5}),fil({pend:.8}),fil({pend:.3})];

  /* — la pièce ratée : la semelle, puis tout ce qui se décolle d'un bloc — */
  const R=new T.Group(),Rh=new T.Group(),Rd=new T.Group(),coucheR=[],coucheC=[];S.add(R);Rh.position.set(5,PIED*H,0);R.add(Rh);Rh.add(Rd);
  for(let j=0;j<NB_R;j++){const{o,doigt}=debout(j),g=tresse(o),m=cordon(g.plein,MF),b=j<PIED;m.position.set(b?0:-5,(j+.5)*H-(b?0:PIED*H),0);(b?R:Rh).add(m);
    const c={g,m,mat:j>=100&&j<104?MP[j-100]:MF};m.material=c.mat;
    if(doigt){const q=tresse(doigt);c.d=cordon(q.plein,MF);c.d.position.set(-5,(j+.5)*H-PIED*H,0);Rd.add(c.d)}coucheR.push(c)}
  // les fils qui pendent sous la visière, sous le clip et en haut du trou
  const pendu=(P,r=.42,p=Rh)=>{const q=pose(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(([x,y,z])=>new T.Vector3(x-5,y-PIED*H,z))),40,r,7),plast,0,0,0,p);return q};
  const mou=[];
  for(const[a,b,c]of[[14.2,20.8,6.8],[12.6,18.4,4.6],[10.4,14.5,5.6],[7.4,16.2,3.2]])mou.push(pendu([[-.4,60.2,-a],[-b*.5,60.2-c*.55,-a+.5],[-b,60-c*.8,-a*.72],[-b-.6,60-c,0],[-b,60-c*.86,a*.7],[-b*.52,60.2-c*.5,a-.4],[-.4,60.2,a]]));
  for(const x of[.6,2.4,4.3])mou.push(pendu([[x,51.9,-4.6],[x,50.8-x*.12,-1.6],[x,50.6-x*.16,1.2],[x,51.9,4.6]],.4));
  mou.push(pendu([[5.3,11.4,-13],[9,10.2,-12],[12,9.4,-3],[11.6,9.8,8],[8,10.6,13],[5.3,11.4,13.6]],.4));

  /* — la pièce corrigée, bâtie couchée puis relevée — */
  const C=new T.Group(),Ci=new T.Group();S.add(C);C.add(Ci);
  {const deja=new Map();for(let j=0;j<NB_C;j++){const z=(j+.5)*H-Z,cle=Math.abs(z)>11.2?'plein':j,g=deja.get(cle)||tresse(couchee(j));deja.set(cle,g);const m=cordon(g.plein,MF);m.position.y=(j+.5)*H;Ci.add(m);coucheC.push({g,m,mat:MF})}}
  // la face qui touchait le plateau : lisse et grenée, comme la plaque
  const grain=toile(256,256,q=>{q.fillStyle='#d3185c';q.fillRect(0,0,256,256);let s=11;const al=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<9000;i++){q.fillStyle=i&1?'rgba(255,190,214,.16)':'rgba(70,0,26,.16)';q.fillRect(al()*256,al()*256,2,2)}});grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(.06,.06);
  const peau=new T.MeshPhongMaterial({map:grain,specular:0x33121c,shininess:12,side:T.DoubleSide});
  const plaqueDe=(P,trous=[])=>{const s=new T.Shape(P.slice(0,-1).map(([x,y])=>new T.Vector2(x,y)));for(const[x,y,r]of trous){const h=new T.Path();h.absarc(x,y,r,0,Math.PI*2);s.holes.push(h)}const g=new T.ShapeGeometry(s,10);g.rotateX(-Math.PI/2);return g};
  pose(plaqueDe(contour(SUPPORT.corrigee,.12)),peau,0,.05,0,Ci);
  pose(plaqueDe(contour([[-36,-Z,.4],[5,-Z,.4],[5,Z,.4],[-36,Z,.4]],.1),[[-22,9,1.3],[-22,-9,1.3]]),peau,0,.05,0,R);

  /* — ce qui l'entoure en service : la tôle, les vis, le capteur, son câble et le chariot — */
  const place=new T.Group();S.add(place);
  const brosse=toile(256,128,q=>{q.fillStyle='#aeb1bd';q.fillRect(0,0,256,128);let s=5;const al=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<900;i++){q.fillStyle=`rgba(${i&1?'255,255,255':'60,62,74'},${(.05+.09*al()).toFixed(2)})`;const x=al()*256,y=al()*128,l=60+al()*120;q.fillRect(x,y,l,1);q.fillRect(x-256,y,l,1)}});brosse.wrapS=brosse.wrapT=T.RepeatWrapping;brosse.repeat.set(.012,.03);
  const tole=pose(new T.ExtrudeGeometry(rond(76,50,7),{depth:2.1,bevelEnabled:true,bevelSize:.3,bevelThickness:.2,bevelSegments:2,curveSegments:10}),[new T.MeshPhongMaterial({map:brosse,specular:0x888888,shininess:40}),M(0x7f8290)],-11,-2.4,0,place);tole.rotation.x=-Math.PI/2;
  const tache=(P,w,h,flou,al)=>{const k=4,t=toile(w*k,h*k,q=>{q.shadowColor=`rgba(35,24,20,${al})`;q.shadowBlur=flou*k;q.shadowOffsetX=5000;q.fillStyle='#000';q.beginPath();P.forEach(([x,y],i)=>q[i?'lineTo':'moveTo']((x+w/2)*k-5000,(y+h/2)*k));q.closePath();q.fill()});const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;return m};
  const rect=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
  {const o=tache(rect(-27,16,-16,17),80,48,5,.75);o.position.set(-9,.04,0);place.add(o)}
  const vis=new T.Group();place.add(vis);const filet=toile(32,32,q=>{q.fillStyle='#c9ccd6';q.fillRect(0,0,32,32);q.strokeStyle='#6d7080';q.lineWidth=9;for(const d of[-32,0,32]){q.beginPath();q.moveTo(-4,36+d);q.lineTo(36,-4+d);q.stroke()}});filet.wrapS=filet.wrapT=T.RepeatWrapping;
  const vissee=(n,m)=>{const t=filet.clone();t.needsUpdate=true;t.repeat.set(1,n);return M(0xffffff,{map:t,specular:0xffffff,shininess:60,...m})};
  const insert=new T.Group(),debris=new T.Group();place.add(insert,debris);
  for(const z of[9,-9]){const g=new T.Group();g.position.set(-22,0,z);vis.add(g);cyl(1.5,9,vissee(16),0,1.4,0,'y',g);cyl(2.75,3,acier,0,-4.6,0,'y',g);cyl(1.45,.4,noir,0,-6.02,0,'y',g,6);
    const i=new T.Group();i.position.set(-22,0,z);insert.add(i);const stries=toile(64,64,q=>{q.fillStyle='#d9982a';q.fillRect(0,0,64,64);for(let x=0;x<64;x+=8){q.fillStyle='rgba(90,52,0,.55)';q.fillRect(x,0,3,24);q.fillRect(x+3,38,3,26);q.fillStyle='rgba(255,240,190,.5)';q.fillRect(x+4,0,1.6,24);q.fillRect(x,38,1.6,26)}q.fillStyle='#b97f1c';q.fillRect(0,25,64,12)});stries.wrapS=T.RepeatWrapping;stries.repeat.set(3,1);
    const tu=new T.Shape();tu.absarc(0,0,2.3,0,Math.PI*2);const tr=new T.Path();tr.absarc(0,0,1.45,0,Math.PI*2);tu.holes.push(tr);
    for(const y of[.02,5.7]){const q=pose(new T.ShapeGeometry(tu,24),M(0xe0a53c,{specular:0xfff0c0,shininess:60,side:T.DoubleSide}),0,y,0,i);q.rotation.x=Math.PI/2}
    const co=new T.CylinderGeometry(2.3,2.3,5.7,30,1,true);pose(co,M(0xffffff,{map:stries,specular:0xfff0c0,shininess:50}),0,2.85,0,i);const ci=new T.CylinderGeometry(1.45,1.45,5.7,20,1,true);pose(ci,M(0x8a5a10,{side:T.BackSide}),0,2.85,0,i);
    // les copeaux arrachés par la vis, dans la version ratée
    for(let k=0;k<7;k++){const a=k*2.4,h=-1.2+k*.62,q=pose(new T.TubeGeometry(new T.CatmullRomCurve3([[1.5*Math.cos(a),h,1.5*Math.sin(a)],[2.3*Math.cos(a+.5),h-.5,2.3*Math.sin(a+.5)],[2.5*Math.cos(a+1.1),h-1.3,2.5*Math.sin(a+1.1)]].map(p=>new T.Vector3(...p))),8,.22,5),plast,-22,0,z,debris)}}

  // le capteur, monté sur un pivot au pied de la paroi : il suit la pièce quand elle plie ou casse
  const pivot=new T.Group(),cap=new T.Group();pivot.position.set(5,PIED*H,0);place.add(pivot);pivot.add(cap);
  {const nickel=vissee(24);nickel.map.rotation=0;const b=new T.CylinderGeometry(6,6,37,44);b.rotateZ(-Math.PI/2);pose(b,nickel,7,0,0,cap);
   const nez=[[0,-7],[4.4,-7],[5.3,-6.2],[5.3,-2],[5.6,-2]].map(p=>new T.Vector2(...p)),l=new T.LatheGeometry(nez,40);l.rotateZ(-Math.PI/2);pose(l,M(0xf5a800,{specular:0x665533,shininess:50,side:T.DoubleSide}),-9.5,0,0,cap);
   cyl(5.75,2.4,noir,26.7,0,0,'x',cap,40);const led=cyl(5.85,1,new T.MeshBasicMaterial({color:0xffb400}),28.4,0,0,'x',cap,40);cap.led=led;cyl(5.6,1.6,noir,29.7,0,0,'x',cap,40,4.4);cyl(3.4,3,noir,31.8,0,0,'x',cap,24,2.9);
   const six=new T.Shape();for(let i=0;i<6;i++)six[i?'lineTo':'moveTo'](9.4*Math.cos(i*Math.PI/3+.3),9.4*Math.sin(i*Math.PI/3+.3));const tr=new T.Path();tr.absarc(0,0,5.9,0,Math.PI*2);six.holes.push(tr);
   const ecrou=new T.ExtrudeGeometry(six,{depth:3.1,bevelEnabled:true,bevelSize:.42,bevelThickness:.45,bevelSegments:2,curveSegments:24});ecrou.rotateY(Math.PI/2);
   const ni=M(0xc6cad4,{specular:0xffffff,shininess:80});for(const x of[-6.95,3.75]){const q=pose(ecrou,ni,x,0,0,cap);q.rotation.x=x>0?.4:0}
   for(const x of[-2.9,2.9])cyl(8.6,.8,acier,x,0,0,'x',cap,40)}
  const gaine=pose(new T.BufferGeometry(),M(0x2a2b33,{specular:0x555560,shininess:40}),0,0,0,place);
  const bout=new T.Group();place.add(bout);cyl(2.3,46,gaine.material,0,0,0,'z',bout,24);for(const z of[23.05,-23.05])cyl(1.2,.1,M(0xc77a3a,{specular:0xffe0c0,shininess:60}),0,0,z,'z',bout,18);
  const chariot=new T.Group();place.add(chariot);{pose(bloc(21,21,3.4,3,.6),M(0xc3c6d0,{specular:0xffffff,shininess:60}),-1.7,0,0,chariot).rotation.y=Math.PI/2;pose(bloc(14,14,4,2.4,.6),noir,-5,0,0,chariot).rotation.y=Math.PI/2;pose(bloc(18,12,12,2.4,.8),graph,-15.5,0,0,chariot);
   const f=new T.Shape([[-7,-1.5],[1.5,-1.5],[1.5,-4],[7,0],[1.5,4],[1.5,1.5],[-7,1.5]].map(p=>new T.Vector2(...p)));pose(new T.ShapeGeometry(f),new T.MeshBasicMaterial({color:0xffc730}),-15.5,0,6.06,chariot);const h=pose(new T.ShapeGeometry(f),new T.MeshBasicMaterial({color:0xffc730}),-15.5,6.06,0,chariot);h.rotation.x=-Math.PI/2}

  /* — le plateau doré de l'imprimante et la buse — */
  const table=new T.Group();S.add(table);
  const or=toile(512,512,q=>{q.fillStyle='#d9a23a';q.fillRect(0,0,512,512);let s=7;const al=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<26000;i++){q.fillStyle=i&1?'rgba(255,236,170,.16)':'rgba(96,58,0,.13)';q.fillRect(al()*512,al()*512,1.6,1.6)}q.strokeStyle='rgba(255,248,220,.5)';q.lineWidth=3;q.strokeRect(0,0,512,512)});or.wrapS=or.wrapT=T.RepeatWrapping;or.repeat.set(.05,.05);
  const pq=pose(new T.ExtrudeGeometry(rond(104,96,7),{depth:1.8,bevelEnabled:true,bevelSize:.3,bevelThickness:.3,bevelSegments:2,curveSegments:8}),[new T.MeshPhongMaterial({map:or,specular:0x554422,shininess:18}),M(0x8a6420)],-8,-2.1,0,table);pq.rotation.x=-Math.PI/2;
  const omR=tache(rect(-28,14,-16,17),96,88,5,.7),omC=tache(contour(SUPPORT.corrigee,-.5).map(([x,y])=>[x+8,-(y-32)+1.5]),96,88,5,.7);for(const o of[omR,omC]){o.position.set(-8,.04,0);table.add(o)}
  const bu=buse();S.add(bu);

  /* — l'état — chaque valeur glisse vers sa cible — */
  const A={pl:0,cap:0,vi:0,cas:0,F:0,ch:1},B={...A};let ver='r',vue='place',couche=null,sens=0,t0=0,impression=null,quand=null,pt=null;
  const E_={r:1400*I,c:1500*I},RUPT=SUPPORT.rupture;
  const d=new T.Vector3();
  function placer(){
    const r=ver==='r',k=A.pl*A.pl*(3-2*A.pl),serv=A.pl<.04,plat=A.pl>.96;
    R.visible=r;C.visible=!r;place.visible=serv;table.visible=plat;omR.visible=r;omC.visible=!r;
    // couchée sur le plateau, elle tourne de 90° et recule pour rester au centre
    C.rotation.x=Math.PI/2*(1-k);C.position.set(0,0,-Z*(1-k)+32*k);
    const F=serv?A.F:0,cas=r?A.cas:0,EI=E_[ver];uEI.value=EI;uF.value=F*(1-cas);
    Rh.rotation.z=pivot.rotation.z=-.4*cas;Rh.position.x=pivot.position.x=5+1.4*cas;Rh.position.y=pivot.position.y=PIED*H+.25*cas;
    const L=BRAS-.2,th=F*(1-cas)*L*L/(2*EI),de=F*(1-cas)*L**3/(3*EI);
    cap.position.set(-2.5+de+A.cap*40,AXE-PIED*H,0);cap.rotation.z=-th;
    vis.position.y=-15*A.vi;insert.visible=!r;insert.position.y=-7*A.vi;debris.visible=r&&A.vi>.05;debris.position.y=-15*A.vi;tole.visible=A.vi<.05;
    // le doigt cassé du clip est tombé sur la tôle
    Rd.visible=A.vi<.05;Rd.position.set(serv&&r?16:0,serv&&r?-19.8:0,0);Rd.rotation.set(0,serv&&r?.35:0,0);
    // le nez du capteur, là où le chariot appuie
    const n=d.set(-16.5,0,0);cap.updateWorldMatrix(true,false);cap.localToWorld(n);const nx=n.x,ny=n.y;
    chariot.position.set(nx-3*(1-Math.min(1,A.F/3))-60*(1-A.ch),AXE+(ny-AXE)*.4,0);chariot.visible=A.ch>.03;cap.led.material.color.set(A.ch>.9?0xffb400:0x5a4a20);
    if(serv){const f=cap.localToWorld(new T.Vector3(33,0,0)),g=cap.localToWorld(new T.Vector3(41,-.5,1)),x=r?9.5:16.2,y=17,q=r?[x+9,9,16]:[x+7,18.5,20];
      gaine.visible=A.cap<.05&&A.vi<.05&&pt!==6;bout.visible=pt===6;bout.position.set(r?25:16.2,17,0);cap.visible=A.cap<.9;gaine.geometry.dispose();gaine.geometry=new T.TubeGeometry(new T.CatmullRomCurve3([[f.x,f.y,f.z],[g.x,g.y,g.z],[(g.x+x)/2+13,34,8],[x+12,23,17],q,...(r?[[x+4,3.2,2],[x+6,2.7,-16],[x+16,2.7,-26]]:[[x,y,13],[x,y,0],[x,y,-15],[x+3,15,-26]])].map(p=>new T.Vector3(...p))),70,2.3,12)}
    // l'impression en cours
    const N=r?NB_R:NB_C,co=r?coucheR:coucheC,c=plat&&couche!==null?couche:N,i=Math.floor(c),f=c-i;let pointe=null;
    co.forEach((q,j)=>{q.m.visible=j<i||j===i&&f>0;q.m.material=j===i&&f>0?MC:q.mat;if(q.d)q.d.visible=j<i});
    if(i<N&&f>0){const g=co[i].g,s=f*g.longueur;uL.value=s;pointe=buseA(g.lignes,s)}
    mou.forEach((m,j)=>m.visible=i>(j<4?100:j<7?87:20));
    bu.visible=plat&&i<N;if(bu.visible){const p=pointe||[0,0];bu.position.set(p[0],(i+1)*H+.05,(r?0:32)-p[1])}
  }
  V.avant.push(n=>{const dt=Math.min(.05,(n-t0)/1000);t0=n;let bouge=false;
    for(const k in A){const e=B[k]-A[k];if(Math.abs(e)<.002*(k==='F'?50:1)||CALME){A[k]=B[k];continue}
      A[k]+=k==='pl'?Math.sign(e)*Math.min(Math.abs(e),dt/.75):e*(1-Math.exp(-dt/(k==='cas'?.09:.12)));bouge=true}
    if(impression!==null&&A.pl===1){const N=ver==='r'?NB_R:NB_C;impression+=dt*N/6;couche=Math.min(N,impression);if(couche>=N){couche=N;impression=null}else bouge=true;quand&&quand(couche)}
    placer();return bouge});
  V.onSobre=()=>{cordons.sobre=true;for(const c of[...coucheR,...coucheC])c.g.plein.setDrawRange(0,36)};

  /* — les six repères, posés sur la pièce — */
  const cal=document.createElement('div');cal.className='rep3';boite.append(cal);
  const REP=[[2.5,29,Z],[1.5,9.5,Z],[-21,62.5,8],[-1,35.5,-4],[-22,7.4,9],[16,22,Z]],reps=REP.map((p,i)=>{const b=document.createElement('button');b.type='button';b.textContent=i+1;b.setAttribute('aria-label','Point '+(i+1));b.addEventListener('click',()=>api.onPoint&&api.onPoint(i+1));cal.append(b);return b});
  const bulle=document.createElement('span');bulle.className='force';cal.append(bulle);
  V.apres.push(()=>{const on=A.pl<.04;cal.classList.toggle('loin',!on);reps.forEach((b,i)=>{let[x,y,z]=REP[i];if(ver==='r'){if(i===5)x=9.5,y=13;if(i===1)x=.5,y=7.4}
      if(i===4&&A.vi>.5){x=-33;y=-4;z=12}if(ver==='r'&&A.cas&&y>PIED*H-.5&&i!==4){d.set(x-5,y-PIED*H,z);Rh.updateWorldMatrix(true,false);Rh.localToWorld(d)}else d.set(x,y,z);if(ver==='c'&&y>8)d.x+=uF.value*((y-7.2)**2)*(120-(y-7.2))/(6*uEI.value);
      d.project(V.cam);const u=(d.x+1)/2*V.w,v=(1-d.y)/2*V.h;b.hidden=!on||u<12||v<12||u>V.w-12||v>V.h-12;b.style.transform=`translate(${(u-15).toFixed(1)}px,${(v-15).toFixed(1)}px)`;b.setAttribute('aria-pressed',pt===i+1)});
    d.set(chariot.position.x-15.5,AXE+7,0).project(V.cam);const u=(d.x+1)/2*V.w,v=(1-d.y)/2*V.h;bulle.hidden=!on||A.F<.5||pt!==null&&V.e.zoom>1.4;bulle.textContent=Math.round(B.F)+'\u00a0N';bulle.style.transform=`translate(${Math.max(6,u-bulle.offsetWidth/2).toFixed(1)}px,${(v-38).toFixed(1)}px)`});

  const api={V,NB:{r:NB_R,c:NB_C},
    version(v){ver=v;A.cas=B.cas=0;api.force(B.F);A.F=B.F;if(vue==='plateau'){api.imprimer();V.aller(ver==='c'?'plateauC':'plateau')}V.demander()},
    vue(v){if(v===vue)return;vue=v;B.pl=v==='plateau'?1:0;if(v==='plateau'){pt=null;B.cap=B.vi=0;B.ch=1;couche=CALME?null:0;impression=CALME?null:0;quand&&quand(couche??api.NB[ver])}else{impression=null;couche=null}V.aller(v==='plateau'&&ver==='c'?'plateauC':v);V.demander()},
    imprimer(){couche=CALME?null:0;impression=CALME?null:0;V.demander()},
    couche(k){impression=null;couche=k;V.demander()},
    force(F){B.F=F;B.cas=ver==='r'&&F>=RUPT.r?1:0;if(B.cas)A.F=F;V.demander()},
    point(n){pt=n;B.cap=n===4?1:0;B.vi=n===5?1:0;B.ch=n===3||n===4||n===5||n===6?0:1;V.aller(n?String(n):'place');V.demander()},
    set quand(f){quand=f},onPoint:null};
  placer();return api;
}
return{creer};
})();
