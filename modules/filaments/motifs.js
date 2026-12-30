/* Motifs de remplissage : les trajets de la buse dans la pièce d'essai, en millimètres.
   Ce fichier ne dessine rien : la vue 3D (remplissage3d.js) et la vue de secours à plat lisent les mêmes trajets.

   L'espacement des lignes vient de la densité d. Une famille de lignes parallèles tous les e/d remplit la part d du volume.
   Deux familles : 2e/d. Trois familles : 3e/d. Avec e, le pas de lignes jointives, calculé plus bas. */
const MOTIFS=(()=>{
const H=.2,W=.45;                          // hauteur de couche et largeur de ligne, buse de 0,4 mm
const PAS=W-H*(1-Math.PI/4);               // deux lignes aux flancs arrondis se touchent à ce pas : 0,407 mm
const PAROIS=2,BAS=3,HAUT=5;               // parois, couches pleines dessous et dessus
const E=W/2+(PAROIS-.5)*PAS;               // le remplissage s'arrête ici : il mord sur la paroi intérieure
const PLA=1.24e-3;                         // g/mm³
const RAD=Math.PI/180,R3=Math.sqrt(3);
const GYR=2.43;                            // période de la gyroïde × densité / e : mesurée sur les trajets, voir la fiche
const VAG=1+(Math.SQRT2-1)/4;              // hachures et nid d'abeille 3D : longueur moyenne d'une ligne ondulée, rapportée à une ligne droite
const TOURNE=5,GLISSE=.4,PEAU=3,PRISE=1.5; // zigzags : rotation (°) et décalage (mm) par couche, épaisseur de la peau et recouvrement (mm)
const PLEINS=['conc','rect','align','hilbert','archi','octa'];        // les seuls motifs qui existent à 100 %

function creer(ech=1){                     // ech : agrandissement de la pièce
  const LX=50*ech,LY=34*ech,RC=6*ech,TX=11*ech,TY=0,TR=6*ech,NC=Math.round(16*ech/H),HT=NC*H;
  const D=Math.hypot(LX,LY)/2;
  // distance à la surface, négative dans la matière. L'origine est au centre de la pièce, z part du plateau
  const sdr=(x,y)=>{const a=Math.abs(x)-LX/2+RC,b=Math.abs(y)-LY/2+RC;return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-RC};
  const bord=(x,y)=>Math.max(sdr(x,y),TR-Math.hypot(x-TX,y-TY));
  const dedans=(x,y)=>bord(x,y)<-E;

  // garde de la ligne P ce qui tombe dans la zone à remplir
  function couper(o,P,ok,pas=.9){
    const t=ok?(x,y)=>dedans(x,y)&&ok(x,y):dedans;let run=null,p=null,pi=false;
    const garder=r=>{let l=0;for(let i=1;i<r.length;i++)l+=Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1]);if(l>W)o.push(r)};
    const couture=(a,b)=>{let i=a,u=b;for(let k=0;k<9;k++){const q=[(i[0]+u[0])/2,(i[1]+u[1])/2];if(t(q[0],q[1]))i=q;else u=q}return i};
    const point=(q,sommet)=>{const qi=t(q[0],q[1]);
      if(qi&&pi){if(sommet)run.push(q)}else if(qi)run=p?[couture(q,p)].concat(sommet?[q]:[]):[q];else if(pi){run.push(couture(p,q));garder(run);run=null}
      p=q;pi=qi};
    for(let i=0;i<P.length;i++){
      if(!i){point(P[0],1);continue}
      const a=P[i-1],b=P[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/pas));
      for(let j=1;j<=n;j++)point([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n],j===n);
    }
    if(run){const f=P[P.length-1],g=run[run.length-1];if(f!==g)run.push(f);garder(run)}
  }
  // lignes parallèles : direction deg, une tous les sp, décalées de off ; ok(x,y,k) filtre la ligne numéro k
  function fam(o,deg,sp,off,ok,pas){
    const a=deg*RAD,dx=Math.cos(a),dy=Math.sin(a),nx=-dy,ny=dx;
    for(let k=Math.ceil((-D-off)/sp);k*sp+off<=D;k++){const s=off+k*sp;let A=[nx*s-dx*D,ny*s-dy*D],B=[nx*s+dx*D,ny*s+dy*D];if(k&1)[A,B]=[B,A];couper(o,[A,B],ok&&((x,y)=>ok(x,y,k)),pas)}
  }
  // nid d'abeille : chaque trajet zigzague, et les parois communes sont tracées deux fois, côte à côte
  function abeille(o,f){
    const d=PAS/f,c=2*d/R3,y0=d/R3,xo=PAS/2,yo=xo/R3,per=2*(y0+c),n=Math.ceil(D/d)+1;
    for(let i=-n;i<=n;i++){
      const g=i*d+xo,r=(i+1)*d-xo,[a,b]=i&1?[r,g]:[g,r],P=[];
      for(let y=-Math.ceil(D/per)*per;y<D;y+=per)P.push([b,y+yo],[a,y+y0-yo],[a,y+y0+c+yo],[b,y+2*y0+c-yo]);
      if(i&1)P.reverse();couper(o,P);
    }
  }
  // gyroïde : sin x cos y + sin y cos z + sin z cos x = 0, coupée à la hauteur z
  function gyroide(o,f,z){
    const P=GYR*PAS/f,k=2*Math.PI/P,Z=z*k,sZ=Math.sin(Z),cZ=Math.cos(Z),hor=Math.abs(sZ)<=Math.abs(cZ),n=Math.ceil(2*D/P*24),m=Math.ceil(D/P)+1;
    for(let q=-m;q<=m;q++)for(const sg of[1,-1]){
      const pts=[];
      for(let i=0;i<=n;i++){
        const u=-D+2*D*i/n,X=u*k;let A,B,C;
        if(hor){A=Math.sin(X);B=cZ;C=-sZ*Math.cos(X)}else{A=sZ;B=Math.cos(X);C=-cZ*Math.sin(X)}
        const R=Math.hypot(A,B);let ph=Math.atan2(B,A);if(!hor&&A<0&&ph<0)ph+=2*Math.PI;
        const v=(ph+sg*Math.acos(Math.max(-1,Math.min(1,R?C/R:0)))+2*Math.PI*q)/k;pts.push(hor?[u,v]:[v,u]);
      }
      if(q*2+(sg>0)&1)pts.reverse();const r=[];couper(r,pts,null,9);for(const l of r)o.push(alleger(l,.035));
    }
  }
  // zigzag : au bout d'une ligne, la buse longe la paroi jusqu'à la ligne voisine. Ces raccords portent la marque lien
  function zigzag(o,deg,sp,off,ok){
    const L=[],e=.01;fam(L,deg,sp,off,ok);let f=null;
    while(L.length){
      let m=2.6*sp,q=0,fin=0,joint=false;
      if(f)L.forEach((r,i)=>{for(const b of[0,1]){const p=b?r[r.length-1]:r[0],l=Math.hypot(p[0]-f[0],p[1]-f[1]);if(l<m){m=l;q=i;fin=b;joint=true}}});
      const[r]=L.splice(q,1);if(fin)r.reverse();
      if(joint&&m>.05){const g=r[0],n=Math.ceil(m/.8),P=[f],b0=bord(f[0],f[1]),b1=bord(g[0],g[1]);
        for(let i=1;i<n;i++){let x=f[0]+(g[0]-f[0])*i/n,y=f[1]+(g[1]-f[1])*i/n;
          for(let j=0;j<3;j++){const v=bord(x,y)-b0-(b1-b0)*i/n;x-=v*(bord(x+e,y)-bord(x-e,y))/(2*e);y-=v*(bord(x,y+e)-bord(x,y-e))/(2*e)}P.push([x,y])}
        P.push(g);P.lien=1;o.push(P)}
      o.push(r);f=r[r.length-1];
    }
  }
  // lignes ondulées en trapèze, une tous les a, voisines en opposition. t : amplitude de -1 à 1, 0 = lignes droites.
  // Les traits obliques sont à 45° et aux mêmes endroits dans les deux sens : on peut passer de l'un à l'autre sans rien poser dans le vide
  function vagues(o,deg,a,t,sens){
    const c=Math.cos(deg*RAD),s=Math.sin(deg*RAD),n=Math.ceil(D/a)+1,u=sens/2,p=(1-Math.abs(t))*a/2;
    for(let j=-n;j<=n;j++){const P=[];
      for(let m=-n;m<=n;m++){const v=(j+u)*a+((m+j+sens)&1?-1:1)*t*a/2;for(const x of p>.01?[(m+u)*a-p,(m+u)*a+p]:[(m+u)*a]){const[X,Y]=sens?[v,x]:[x,v];P.push([X*c-Y*s,X*s+Y*c])}}
      if(j&1)P.reverse();const q=[];couper(q,t?P:[P[0],P[P.length-1]]);o.push(...q)}
  }
  // nid d'abeille 3D : des octaèdres tronqués empilés. L'onde s'inverse sur une hauteur a/√2, puis le sens change
  function abeille3(o,f,z){const a=VAG*PAS/f,h=z*Math.SQRT2/a,i=Math.floor(h),t=.5-(h-i);vagues(o,0,a,i&1?-t:t,i&1)}
  // hachures croisées : des lignes droites sur une hauteur a, puis elles ondulent sur une hauteur a pour changer de sens
  function hachures(o,f,z){const a=VAG*PAS/f,h=z/a,i=Math.floor(h/2),r=h-2*i;vagues(o,45,a,r<1?0:r<1.5?2*(r-1):2*(2-r),(i+(r>=1.5))&1)}
  // courbe de Hilbert : un seul trait qui passe dans toutes les cases d'un quadrillage de pas sp
  function hilbert(o,sp){
    const N=2**Math.ceil(Math.log2(2*D/sp)),P=[],c=Math.SQRT1_2*sp;
    for(let i=0;i<N*N;i++){let x=0,y=0,t=i;for(let s=1;s<N;s*=2){const a=1&(t>>1),b=1&(t^a);if(!b){if(a){x=s-1-x;y=s-1-y}[x,y]=[y,x]}x+=s*a;y+=s*b;t>>=2}x-=(N-1)/2;y-=(N-1)/2;P.push([c*(x-y),c*(x+y)])}
    couper(o,P);
  }
  // les deux spirales avancent de sp à chaque tour. L'octagramme : deux carrés croisés, donc une étoile à huit pointes
  function archimede(o,sp){const P=[];for(let t=0;t*sp/(2*Math.PI)<D;t+=Math.min(.5,.7/Math.max(.1,t*sp/(2*Math.PI))))P.push([sp*t/(2*Math.PI)*Math.cos(t),sp*t/(2*Math.PI)*Math.sin(t)]);const r=[];couper(r,P,null,9);for(const l of r)o.push(alleger(l,.02))}
  function octagramme(o,sp){const P=[];for(let i=0;i*sp/16<D;i++){const r=i*sp/16*(i&1?1/Math.cos(Math.PI/8):Math.SQRT2);P.push([r*Math.cos(i*Math.PI/8),r*Math.sin(i*Math.PI/8)])}couper(o,P)}
  // cubique : des cubes d'arête a posés sur une pointe. Trois familles de plans perpendiculaires, coupées à la hauteur z
  const AZ=[90,210,330].map(d=>[Math.cos(d*RAD)*Math.sqrt(2/3),Math.sin(d*RAD)*Math.sqrt(2/3),1/R3]);
  function cubique(o,f,z,adapte){                 // adapte : 1 = serré près de toute la surface, 2 = serré sous le dessus seulement
    const s=3*PAS/f,a=s*Math.sqrt(2/3);
    [0,120,240].forEach((deg,i)=>fam(o,deg,s,-z/Math.SQRT2,adapte&&((x,y,m)=>{
      // le plan numéro m coupe en deux des cubes d'arête c. Il n'est tracé que dans ceux que la surface de la pièce traverse
      let c=a;do c*=2;while(m&&!(m&1)&&(m/=2,1));if(!m)return true;
      const q=AZ.map(n=>Math.floor((n[0]*x+n[1]*y+n[2]*z)/c));q[i]=Math.floor(m/2);return touche(c,q,adapte);
    }),Math.min(a/2,ech)));
  }
  const cubes=new Map();
  function touche(c,q,ad){
    let N=cubes.get(c*ad);if(!N)cubes.set(c*ad,N=new Map());
    const cle=((q[0]+512)*1024+q[1]+512)*1024+q[2]+512;let v=N.get(cle);if(v!==undefined)return v;let dans=0,hors=0;
    for(let i=0;i<=6;i++)for(let j=0;j<=6;j++)for(let k=0;k<=6;k++){const u=[q[0]+i/6,q[1]+j/6,q[2]+k/6],p=[0,1,2].map(e=>c*(u[0]*AZ[0][e]+u[1]*AZ[1][e]+u[2]*AZ[2][e]));const b=bord(p[0],p[1]);if(ad===1)Math.max(b,-p[2],p[2]-HT)<0?dans++:hors++;else if(b<0)p[2]<TOIT?dans++:hors++}
    N.set(cle,v=!!(dans&&hors));return v;
  }
  const TOIT=(NC-HAUT)*H;
  // éclair : sous le dessus plein, un point d'appui tous les e/d, relié à l'appui ou à la paroi la plus proche.
  // En descendant, chaque branche recule d'une couche à l'autre de H × tan 40° : rien n'est posé dans le vide
  const foudre=new Map();
  function arbres(f){
    let T=foudre.get(f);if(T)return T;
    const p=Math.max(.6,PAS/f),R=alea(97),N=[],e=.01;
    for(let j=-Math.ceil(D/p);j*p*.866<D;j++)for(let i=-Math.ceil(D/p);i*p<D;i++){const x=(i+(j&1)/2+(R()-.5)*.55)*p,y=(j*.866+(R()-.5)*.55)*p,b=bord(x,y);if(b<-E-.15*p)N.push({x,y,b:-b-E,h:0,pere:null})}
    N.sort((a,b)=>a.b-b.b);
    N.forEach((n,i)=>{let m=n.b*.8,q=null;for(let j=0;j<i;j++){const d=Math.hypot(N[j].x-n.x,N[j].y-n.y);if(d<m){m=d;q=N[j]}}
      if(!q){const gx=(bord(n.x+e,n.y)-bord(n.x-e,n.y))/(2*e),gy=(bord(n.x,n.y+e)-bord(n.x,n.y-e))/(2*e);q={x:n.x+gx*n.b,y:n.y+gy*n.b,h:0,mur:1}}
      n.pere=q;n.l=Math.hypot(q.x-n.x,q.y-n.y)});
    for(let i=N.length;i--;){const n=N[i],h=n.h+n.l;if(h>n.pere.h||!n.pere.aine){n.pere.h=h;n.pere.aine=n}}
    foudre.set(f,T=N);return T;
  }
  function eclair(o,f,k){
    const recul=(NC-HAUT-1-k)*H*Math.tan(40*RAD),T=arbres(f);
    for(const n of T){if(n.aine&&n.aine.h+n.aine.l>recul&&n.h>=recul)continue;    // le trait part d'une pointe, ou d'une branche coupée
      if(n.h+n.l<=recul)continue;
      const t=Math.max(0,recul-n.h)/n.l,P=[[n.x+(n.pere.x-n.x)*t,n.y+(n.pere.y-n.y)*t]];
      let c=n;for(;;){const q=c.pere;P.push([q.x,q.y]);if(q.mur||q.aine!==c)break;c=q}
      o.push(P)}
  }
  // concentrique : des boucles à distance constante des parois
  function boucles(o,sp){
    const g=Math.max(.2*ech,Math.min(.5*ech,sp/2)),nx=Math.ceil(LX/g),ny=Math.ceil(LY/g),N=nx+1,F=new Float32Array(N*(ny+1));let mn=0;
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const v=bord(i*g-LX/2,j*g-LY/2);F[j*N+i]=v;if(v<mn)mn=v}
    for(let lv=E+sp-PAS/2;lv<-mn;lv+=sp){
      const S=[],P=new Map();
      const pt=(i,j,h)=>{const k=(j*N+i)*2+h;if(!P.has(k)){const a=F[j*N+i]+lv,b=(h?F[(j+1)*N+i]:F[j*N+i+1])+lv,t=a/(a-b);P.set(k,h?[i*g-LX/2,(j+t)*g-LY/2]:[(i+t)*g-LX/2,j*g-LY/2])}return k};
      for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
        const q=(F[j*N+i]+lv<0?8:0)|(F[j*N+i+1]+lv<0?4:0)|(F[(j+1)*N+i+1]+lv<0?2:0)|(F[(j+1)*N+i]+lv<0?1:0);
        if(!q||q===15)continue;
        const h=()=>pt(i,j,0),d=()=>pt(i+1,j,1),b=()=>pt(i,j+1,0),c=()=>pt(i,j,1);
        switch(q){case 1:case 14:S.push([c(),b()]);break;case 2:case 13:S.push([b(),d()]);break;case 3:case 12:S.push([c(),d()]);break;case 4:case 11:S.push([h(),d()]);break;case 5:S.push([c(),h()],[b(),d()]);break;case 6:case 9:S.push([h(),b()]);break;case 7:case 8:S.push([c(),h()]);break;case 10:S.push([h(),d()],[c(),b()]);break}
      }
      const r=[];chainer(S,P,r);for(const l of r)o.push(alleger(l,.03*ech));
    }
  }
  // un contour décalé vers l'intérieur de la matière, fermé
  function contour(o,k){
    const d=W/2+k*PAS,r=RC-d,a=LX/2-RC,b=LY/2-RC,P=[],n=10*Math.ceil(Math.sqrt(ech));
    [[a,-b,-90],[a,b,0],[-a,b,90],[-a,-b,180]].forEach(([x,y,g])=>{for(let i=0;i<=n;i++){const t=(g+90*i/n)*RAD;P.push([x+r*Math.cos(t),y+r*Math.sin(t)])}});
    P.push(P[0]);o.push(P);
    const m=4*n,T=[];for(let i=0;i<=m;i++){const t=-2*Math.PI*i/m;T.push([TX+(TR+d)*Math.cos(t),TY+(TR+d)*Math.sin(t)])}
    T[m]=T[0];o.push(T);
  }

  const pleine=k=>k<BAS||k>=NC-HAUT;
  // ce qui remplit vraiment : à 100 %, la plupart des motifs laissent la place à des lignes croisées serrées
  const vrai=(p,d)=>d>=100&&(p==='rect'||!PLEINS.includes(p))?'plein':p;
  // deux couches de même clé ont les mêmes trajets
  const cle=(p,d,k)=>{if(pleine(k)||vrai(p,d)==='plein')return'plein'+(k&1);return p==='rect'||p==='line'?p+d+(k&1):p==='zigzag'?p+d+'k'+k%36:FIXES.includes(p)?p+d:p+d+'k'+k};
  const FIXES=['grid','triangles','trihex','honey','align','conc','hilbert','archi','octa'];
  function interieur(p,d,k){
    const o=[],f=d/100,s=PAS/f,z=(k+.5)*H;
    if(pleine(k)||vrai(p,d)==='plein')fam(o,k&1?135:45,PAS,0);
    else if(p==='grid'){fam(o,45,2*s,0);fam(o,135,2*s,0)}
    else if(p==='rect')fam(o,k&1?135:45,s,0);
    else if(p==='triangles')for(const a of[0,60,120])fam(o,a,3*s,0);
    else if(p==='trihex'){fam(o,0,3*s,0);fam(o,60,3*s,0);fam(o,120,3*s,1.5*s)}
    else if(p==='honey')abeille(o,f);
    else if(p==='cubic')cubique(o,f,z);
    else if(p==='adaptive')cubique(o,f,z,1);
    else if(p==='gyroid')gyroide(o,f,z);
    else if(p==='lightning')eclair(o,f,k);
    else if(p==='conc')boucles(o,s);
    else if(p==='align')fam(o,45,s,0);
    else if(p==='line'){const a=(k&1?135:45)*RAD,x=Math.cos(a),y=Math.sin(a),n=Math.ceil(D/s)+1;   // une ligne sur deux part de biais, d'une voisine à l'autre
      for(let i=-n;i<=n;i++){const g=i&1?s-PAS:0,P=[[-1,i*s-g],[1,i*s+g]].map(([u,v])=>[x*u*D-y*v,y*u*D+x*v]);couper(o,i&1?P.reverse():P)}}
    else if(p==='zigzag')zigzag(o,(k&1?135:45)+TOURNE*k,s,0);
    else if(p==='crosszag')zigzag(o,k&1?135:45,s,GLISSE*k%s);
    else if(p==='lockedzag'){zigzag(o,k&1?135:45,s,GLISSE*k%s,(x,y)=>bord(x,y)>-E-PEAU);zigzag(o,k&1?135:45,s,0,(x,y)=>bord(x,y)<-E-PEAU+PRISE)}
    else if(p==='lattice'){fam(o,45,2*s,z%(2*s));fam(o,45,2*s,-z%(2*s))}
    else if(p==='honey3')abeille3(o,f,z);
    else if(p==='hatch')hachures(o,f,z);
    else if(p==='support')cubique(o,f,z,2);
    else if(p==='hilbert')hilbert(o,s);
    else if(p==='archi')archimede(o,s);
    else if(p==='octa')octagramme(o,s);
    return o;
  }
  const parois=[];for(let k=0;k<PAROIS;k++){const o=[];contour(o,k);parois.push(o)}   // la première est à l'extérieur
  return{ech,LX,LY,RC,TX,TY,TR,NC,HT,bord,pleine,vrai,cle,interieur,parois};
}

/* — outils — */
const longueur=L=>L.reduce((s,r)=>{for(let i=1;i<r.length;i++)s+=Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1]);return s},0);
// ces deux motifs se montrent sur une pièce plus grande : dans une petite, ils se confondent avec le cubique
const echelle=p=>p==='adaptive'||p==='support'?2.5:1;
const masse=l=>l*H*PAS*PLA;                // longueur de ligne en mm, résultat en g de PLA
function alea(a){return()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
// retire les points qui ne changent pas la courbe de plus de tol (Douglas-Peucker)
function alleger(P,tol){
  const n=P.length,g=new Uint8Array(n),pile=[[0,n-1]];g[0]=g[n-1]=1;
  if(n>3&&P[0]===P[n-1]){const m=n>>1;g[m]=1;pile[0]=[0,m];pile.push([m,n-1])}
  while(pile.length){const[a,b]=pile.pop(),[x,y]=P[a],dx=P[b][0]-x,dy=P[b][1]-y,l=Math.hypot(dx,dy)||1e-9;let m=tol,q=-1;
    for(let i=a+1;i<b;i++){const d=Math.abs((P[i][0]-x)*dy-(P[i][1]-y)*dx)/l;if(d>m){m=d;q=i}}
    if(q>0){g[q]=1;pile.push([a,q],[q,b])}}
  return P.filter((_,i)=>g[i]);
}
function chainer(S,P,o){
  const adj=new Map();S.forEach((s,i)=>{for(const k of s){const l=adj.get(k);if(l)l.push(i);else adj.set(k,[i])}});
  const pris=new Uint8Array(S.length);
  for(let i=0;i<S.length;i++){if(pris[i])continue;pris[i]=1;const L=[S[i][0],S[i][1]];
    for(const av of[0,1]){let k=av?L[0]:L[L.length-1];
      for(;;){const l=adj.get(k);let nx=-1;for(const s of l)if(!pris[s]){nx=s;break}if(nx<0)break;pris[nx]=1;const s=S[nx],k2=s[0]===k?s[1]:s[0];if(av)L.unshift(k2);else L.push(k2);k=k2}}
    if(L.length>2)o.push(L.map(k=>P.get(k)))}
}
return{creer,echelle,longueur,masse,H,W,PAS,PAROIS,BAS,HAUT,PLEINS};
})();
