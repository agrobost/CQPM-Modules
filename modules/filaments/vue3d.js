/* Outils communs aux deux vues 3D de la page : la scène, la caméra qu'on tourne, et les cordons de plastique.
   Chargé à la demande, après three.min.js. Le dessin n'est refait que si quelque chose change. */
const VUE3D=(()=>{
const T=THREE,CALME=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* — une scène dans une boîte de la page — */
class Vue{
  constructor(boite,{fov=30,vues,depart,cible=[0,0,0],rayon=40,rayonL=rayon,nom='',elMin=2}){
    this.boite=boite;this.vues=vues;this.elMin=elMin;
    this.r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
    this.scene=new T.Scene();this.cam=new T.PerspectiveCamera(fov,1,.5,4000);
    this.c=this.r.domElement;Object.assign(this.c.style,{display:'block',width:'100%',height:'100%',touchAction:'pan-y',cursor:'grab'});
    this.c.tabIndex=0;this.c.setAttribute('role','img');this.c.setAttribute('aria-label',nom);boite.append(this.c);
    this.e={dx:0,dy:0,dz:0,zoom:1,...vues[depart]};this.cible=new T.Vector3(...cible);this.rayon=rayon;this.rayonL=rayonL;this.point=new T.Vector3();this.avant=[];this.apres=[];this.lent=0;this.visible=false;this.att=0;
    this.boucle=this.boucle.bind(this);this.gestes();
    new ResizeObserver(()=>this.taille()).observe(boite);
    new IntersectionObserver(([x])=>{this.visible=x.isIntersecting;if(this.visible)this.demander()}).observe(boite);
    this.c.addEventListener('webglcontextrestored',()=>this.demander());
    this.taille();
  }
  taille(){const w=this.boite.clientWidth,h=this.boite.clientHeight;if(!w||!h)return;if(w===this.w&&h===this.h)return;this.w=w;this.h=h;
    this.r.setPixelRatio(Math.min(this.sobre?1.25:2,devicePixelRatio||1));this.r.setSize(w,h,false);this.cam.aspect=w/h;this.demander()}
  // place la caméra : az et el en degrés, zoom 1 = tout est visible
  viser(){const{az,el,zoom}=this.e,a=az*Math.PI/180,b=el*Math.PI/180,f=Math.tan(this.cam.fov*Math.PI/360);
    const d=this.dist=Math.max(this.rayon,this.rayonL/this.cam.aspect)/f/zoom;this.cam.position.set(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)).multiplyScalar(d);const o=this.point.set(this.e.dx,this.e.dy,this.e.dz).add(this.cible);this.cam.position.add(o);
    this.cam.up.set(-Math.sin(a)*Math.sin(b),Math.cos(b),-Math.cos(a)*Math.sin(b));this.cam.lookAt(o);this.cam.near=d/20;this.cam.far=d*8;this.cam.updateProjectionMatrix()}
  demander(){if(!this.att&&this.visible)this.att=requestAnimationFrame(this.boucle)}
  boucle(n){this.att=0;if(!this.visible||!this.w)return;let encore=false;
    if(this.va){const k=Math.min(1,(n-this.va.t0)/this.va.d),q=k<.5?2*k*k:1-2*(1-k)*(1-k);for(const c in this.va.a)this.e[c]=this.va.de[c]+(this.va.a[c]-this.va.de[c])*q;if(k<1)encore=true;else this.va=null}
    for(const f of this.avant)if(f(n))encore=true;
    this.viser();this.r.render(this.scene,this.cam);for(const f of this.apres)f();
    // un appareil qui peine passe en dessin allégé : moins de pixels, et des cordons sans bouchon
    if(this.dern&&!this.sobre){const d=n-this.dern;if(d>45&&d<400){if(++this.lent>14){this.sobre=true;this.w=0;this.taille();this.onSobre&&this.onSobre()}}else if(d<400)this.lent=Math.max(0,this.lent-1)}
    this.dern=n;if(encore)this.demander()}
  aller(nom){const v=typeof nom==='string'?this.vues[nom]:nom,a={dx:0,dy:0,dz:0,zoom:1,...v};let d=(a.az-this.e.az)%360;if(d>180)d-=360;if(d<-180)d+=360;a.az=this.e.az+d;
    if(CALME){Object.assign(this.e,a);this.va=null}else this.va={de:{...this.e},a,t0:performance.now(),d:650};this.demander()}
  tourner(dx,dy){this.va=null;this.e.az-=dx;this.e.el=Math.max(this.elMin,Math.min(90,this.e.el+dy));this.demander();this.onTourne&&this.onTourne()}
  zoomer(k){this.va=null;this.e.zoom=Math.max(.8,Math.min(8,this.e.zoom*k));this.demander()}
  gestes(){const c=this.c,P=new Map();let ec=0;
    c.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);try{c.setPointerCapture(e.pointerId)}catch{}c.style.cursor='grabbing';ec=0});
    c.addEventListener('pointermove',e=>{const a=P.get(e.pointerId);if(!a)return;const n=[e.clientX,e.clientY];
      if(P.size===1)this.tourner((n[0]-a[0])*.45,(n[1]-a[1])*.35);
      P.set(e.pointerId,n);
      if(P.size===2){const[x,y]=[...P.values()],d=Math.hypot(x[0]-y[0],x[1]-y[1]);if(ec)this.zoomer(d/ec);ec=d}});
    const fin=e=>{P.delete(e.pointerId);ec=0;if(!P.size)c.style.cursor='grab'};c.addEventListener('pointerup',fin);c.addEventListener('pointercancel',fin);
    c.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();this.zoomer(Math.exp(-e.deltaY*.01))},{passive:false});
    c.addEventListener('dblclick',()=>this.zoomer(1.5));
    c.addEventListener('keydown',e=>{const k={ArrowLeft:()=>this.tourner(12,0),ArrowRight:()=>this.tourner(-12,0),ArrowUp:()=>this.tourner(0,8),ArrowDown:()=>this.tourner(0,-8),'+':()=>this.zoomer(1.25),'=':()=>this.zoomer(1.25),'-':()=>this.zoomer(.8)}[e.key];if(k){e.preventDefault();k()}})}
}

/* — les cordons — chaque segment de trajet est une copie du même petit profilé, étirée par la carte graphique */
const LUM=new T.Vector3(-.45,.8,.55).normalize();
const profil=(()=>{ // section : flancs bombés, dessus aplati. Le dessous ne se voit jamais
  const S=[[-.47,-.5,-.95,-.3],[-.5,.05,-1,.1],[-.33,.5,-.45,.9],[.33,.5,.45,.9],[.5,.05,1,.1],[.47,-.5,.95,-.3]],n=S.length,p=[],no=[],ix=[];
  for(const t of[0,1])for(const[u,v,a,b]of S){p.push(t,u,v);no.push(a,b,0)}
  for(let i=0;i<n-1;i++)ix.push(i,i+1,n+i,i+1,n+i+1,n+i);
  for(const t of[0,1]){const d=p.length/3;for(const[u,v]of S){p.push(t,u,v);no.push(0,0,t?1:-1)}for(let i=1;i<n-1;i++)t?ix.push(d,d+i,d+i+1):ix.push(d,d+i+1,d+i)}
  return{p:new T.Float32BufferAttribute(p,3),n:new T.Float32BufferAttribute(no,3),i:new T.Uint16BufferAttribute(ix,1)}})();
const SOM=`attribute vec4 a,m;attribute float l;uniform float uL,uW,uH;varying vec3 vN,vP;varying float vV;
void main(){vec2 d=a.zw-a.xy;float L=max(length(d),1e-5);d/=L;float f=clamp((uL-l)/L,0.,1.),t=position.x*f,o=step(1e-5,f);
vec2 s=mix(m.xy,m.zw,t),p=a.xy+d*L*t+s*position.y*uW*o;vec3 n=normal.z==0.?normalize(vec3(normalize(s)*normal.x,normal.y)):vec3(d*normal.z,0.);
vec4 w=modelMatrix*vec4(p.x,position.z*uH*o,-p.y,1.);vN=mat3(modelMatrix)*vec3(n.x,n.z,-n.y);vP=w.xyz;vV=position.z;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FRA=`uniform vec3 uC,uLum;uniform float uHaut,uProf,uPuits;varying vec3 vN,vP;varying float vV;
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);float dif=max(dot(n,uLum),0.),ciel=.5+.5*n.y,creux=mix(.66,1.,smoothstep(-.5,.3,vV));
float fond=mix(1.,max(.3,exp(-max(uHaut-vP.y,0.)/uProf)),uPuits),br=pow(max(dot(n,normalize(uLum+v)),0.),36.)*.22;
gl_FragColor=vec4(uC*(.5+.24*ciel+.36*dif)*creux*fond+br*creux*fond,1.);}`;
const matiere=(coul,W,H,commun={})=>new T.ShaderMaterial({vertexShader:SOM,fragmentShader:FRA,side:T.DoubleSide,
  uniforms:{uC:{value:new T.Color(coul)},uLum:{value:LUM},uL:{value:1e9},uW:{value:W},uH:{value:H},uHaut:{value:0},uProf:{value:9},uPuits:{value:0},...commun}});
// transforme des lignes brisées en segments prêts à copier. trier(x,y) : vrai pour les segments à garder quand on allège
function cordons(lignes,trier){
  let n=0;for(const r of lignes)n+=r.length-1;
  const A=new Float32Array(n*4),M=new Float32Array(n*4),L=new Float32Array(n);let lon=0,g=0,d=n;
  for(const r of lignes){const k=r.length-1,ferme=k>2&&r[0]===r[k],no=[];
    for(let i=0;i<k;i++){const x=r[i+1][0]-r[i][0],y=r[i+1][1]-r[i][1],l=Math.hypot(x,y)||1e-6;no.push([-y/l,x/l,l])}
    const coin=(a,b)=>{if(!a||!b){const c=a||b;return[c[0],c[1]]}const c=Math.max(.35,1+a[0]*b[0]+a[1]*b[1]);return[(a[0]+b[0])/c,(a[1]+b[1])/c]}; // onglet, limité dans les angles vifs
    for(let i=0;i<k;i++){const p=r[i],q=r[i+1],u=coin(i?no[i-1]:ferme?no[k-1]:null,no[i]),v=coin(no[i],i<k-1?no[i+1]:ferme?no[0]:null);
      const j=!trier||trier((p[0]+q[0])/2,(p[1]+q[1])/2)?g++:--d;A.set([p[0],p[1],q[0],q[1]],j*4);M.set([...u,...v],j*4);L[j]=lon;lon+=no[i][2]}}
  const a=new T.InstancedBufferAttribute(A,4),m=new T.InstancedBufferAttribute(M,4),l=new T.InstancedBufferAttribute(L,1);
  const geo=c=>{const G=new T.InstancedBufferGeometry();G.setIndex(profil.i);G.setAttribute('position',profil.p);G.setAttribute('normal',profil.n);G.setAttribute('a',a);G.setAttribute('m',m);G.setAttribute('l',l);G.instanceCount=c;if(cordons.sobre)G.setDrawRange(0,30);return G};
  const plein=geo(n);return{plein,allege:trier&&g<n?geo(g):plein,n,longueur:lon,lignes}
}
// la position de la buse après avoir parcouru s mm des lignes
function buseA(lignes,s){for(const r of lignes)for(let i=1;i<r.length;i++){const x=r[i][0]-r[i-1][0],y=r[i][1]-r[i-1][1],l=Math.hypot(x,y);if(s<=l)return[r[i-1][0]+x*s/l,r[i-1][1]+y*s/l];s-=l}const f=lignes[lignes.length-1];return f?f[f.length-1]:[0,0]}
const cordon=(G,M)=>{const m=new T.Mesh(G,M);m.frustumCulled=false;return m};

/* — petites pièces communes — */
const lumieres=s=>{const h=new T.HemisphereLight(0xffffff,0xb9a98a,.62),d=new T.DirectionalLight(0xffffff,.62);d.position.copy(LUM);s.add(h,d)};
const rond=(w,h,r)=>{const s=new T.Shape(),x=w/2,y=h/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-Math.PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,Math.PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,Math.PI/2,Math.PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,Math.PI,1.5*Math.PI);return s};
// boîte aux arêtes arrondies, centrée
const bloc=(w,h,d,r=3,b=Math.min(1.2,r/2))=>{const g=new T.ExtrudeGeometry(rond(w-2*b,h-2*b,Math.max(.1,r-b)),{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:6});g.translate(0,0,-d/2+b);return g};
// buse en laiton et le bas de sa tête, pointe à l'origine, en mm
function buse(){const g=new T.Group(),lai=new T.MeshPhongMaterial({color:0xd9982a,specular:0xfff0c0,shininess:60}),gris=new T.MeshPhongMaterial({color:0x55576a,specular:0x888899,shininess:30});
  const tour=(P,m,n)=>{const q=new T.Mesh(new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),n),m);g.add(q);return q};
  tour([[0,0],[.5,0],[2.3,2.1],[2.3,2.8]],lai,32);tour([[2.3,2.8],[3.5,2.8],[3.5,5.6],[2.2,5.6]],lai,6);
  tour([[0,5.6],[1.7,5.6],[1.7,6.6],[3.6,6.6],[3.6,7.6],[1.7,7.6],[1.7,8.6],[3.6,8.6],[3.6,9.6],[1.7,9.6],[1.7,10.6],[3.6,10.6],[3.6,11.6],[0,11.6]],gris,28);return g}
return{T,Vue,bloc,matiere,cordons,cordon,buseA,buse,lumieres,rond,LUM,CALME};
})();
