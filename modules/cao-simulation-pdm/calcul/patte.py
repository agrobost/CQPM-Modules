"""Patte du vantail : géométrie exacte (gmsh/OCC) + éléments finis 3D tétra à 10 noeuds. Unités mm, N, MPa."""
import gmsh, numpy as np, scipy.sparse as sp, sys, time, json, math
E, NU = 210000., .3
P = dict(L=100., H=60., e=7., t=7., r=7., b=34., h=33., d=12., xv=38., zv=19., dv=9., R=8.)
def geo(p, lc, lf, ordre=2):
    g = gmsh; g.initialize(); g.option.setNumber('General.Terminal', 0); g.model.add('p'); o = g.model.occ
    L,H,e,t,r,b,h = (p[k] for k in 'L H e t r b h'.split()); R = p['R']; top = 60.
    # section en T dans le plan (y,z), extrudee selon x
    def pt(x,y,z): return o.addPoint(x,y,z)
    x0 = -L/2; pts = [(0,-H/2),(e,-H/2),(e,-t/2-r),(e+r,-t/2),(top,-t/2),(top,t/2),(e+r,t/2),(e,t/2+r),(e,H/2),(0,H/2)]
    q = [pt(x0,*c) for c in pts]; c1 = pt(x0,e+r,-t/2-r); c2 = pt(x0,e+r,t/2+r); l = []
    for i in range(10):
        a, b2 = q[i], q[(i+1)%10]
        if i == 2: l.append(o.addCircleArc(a,c1,b2))
        elif i == 6: l.append(o.addCircleArc(a,c2,b2))
        else: l.append(o.addLine(a,b2))
    s = o.addPlaneSurface([o.addCurveLoop(l)]); T = [x for x in o.extrude([(2,s)], L,0,0) if x[0]==3]
    # gabarit : semelle + oreille (profil dans le plan x,y), extrude selon z
    z0 = -H/2-1; B = o.addBox(x0-1,-1,z0, L+2, 1+e, H+2)
    w = b/2
    def P2(x,y): return o.addPoint(x,y,z0)
    if R > 0:
        a = [P2(-w-R,e), P2(-w,e+R), P2(-w,h), P2(w,h), P2(w,e+R), P2(w+R,e), P2(w+R,e-3), P2(-w-R,e-3)]
        L2 = [o.addCircleArc(a[0],P2(-w-R,e+R),a[1]), o.addLine(a[1],a[2]), o.addCircleArc(a[2],P2(0,h),P2(0,h+w))]
        top_ = o.getEntities(0)[-1][1]
        L2 += [o.addCircleArc(top_,o.addPoint(0,h,z0),a[3]), o.addLine(a[3],a[4]), o.addCircleArc(a[4],P2(w+R,e+R),a[5]), o.addLine(a[5],a[6]), o.addLine(a[6],a[7]), o.addLine(a[7],a[0])]
    else:
        a = [P2(-w,e-3), P2(-w,h), P2(w,h), P2(w,e-3)]; tp = P2(0,h+w); ce = P2(0,h)
        L2 = [o.addLine(a[0],a[1]), o.addCircleArc(a[1],ce,tp), o.addCircleArc(tp,ce,a[2]), o.addLine(a[2],a[3]), o.addLine(a[3],a[0])]
    o.synchronize()
    s2 = o.addPlaneSurface([o.addCurveLoop(L2)]); V = [x for x in o.extrude([(2,s2)],0,0,H+2) if x[0]==3]
    U,_ = o.fuse([(3,B)], V); I,_ = o.intersect(T, U)
    tr = [(3,o.addCylinder(0,h,-H, 0,0,2*H, p['d']/2))]
    for sx in (-1,1):
        for sz in (-1,1): tr.append((3,o.addCylinder(sx*p['xv'],-1,sz*p['zv'],0,e+2,0,p['dv']/2)))
    I,_ = o.cut(I, tr)
    # empreintes des rondelles (diametre 16) sur la face superieure de la semelle
    dk = []
    for sx in (-1,1):
        for sz in (-1,1): dk.append((2,o.addDisk(sx*p['xv'],e,sz*p['zv'],8,8,zAxis=[0,1,0])))
    I,_ = o.fragment(I, dk); o.synchronize()
    ex = [x for x in g.model.getEntities(2) if not g.model.getAdjacencies(2,x[1])[0].size]
    if ex: o.remove(ex, recursive=True); o.synchronize()
    v = g.model.getEntities(3); assert len(v)==1, [(x, g.model.occ.getMass(*x), g.model.getBoundingBox(*x)) for x in v]
    def surf(f): return [s for _,s in g.model.getEntities(2) if f(g.model.getBoundingBox(2,s))]
    eps=1e-3; pose = surf(lambda B: B[4]<eps)
    trou = surf(lambda B: abs(B[0]+p['d']/2)<.05 and abs(B[3]-p['d']/2)<.05 and B[1]>e+1)
    rond = surf(lambda B: abs(B[1]-e)<eps and abs(B[4]-e)<eps and B[3]-B[0]<16.1 and B[3]-B[0]>15.9 and B[5]-B[2]<16.1)
    assert len(rond)==4 and trou and pose, (len(rond),len(trou),len(pose))
    # taille : fin sur les conges et l'angle, moyen ailleurs
    f = g.model.mesh.field; n=[]
    crb = []
    for d_,c in g.model.getEntities(1):
        B = g.model.getBoundingBox(1,c)
        if B[1] > e-eps and B[4] < e+max(R,r)+eps and max(abs(B[0]),abs(B[3])) < w+R+eps and (B[3]-B[0] < R+.1 or True) and min(abs(B[0]),abs(B[3]))>w-eps: crb.append(c)
    F1 = f.add('Distance'); f.setNumbers(F1,'CurvesList',crb); f.setNumber(F1,'Sampling',40)
    F2 = f.add('Threshold'); f.setNumber(F2,'InField',F1); f.setNumber(F2,'SizeMin',lf); f.setNumber(F2,'SizeMax',lc); f.setNumber(F2,'DistMin',.8 if R>0 else .3); f.setNumber(F2,'DistMax',14)
    F3 = f.add('Distance'); f.setNumbers(F3,'SurfacesList',trou); F4=f.add('Threshold'); f.setNumber(F4,'InField',F3); f.setNumber(F4,'SizeMin',max(lf,1.3)); f.setNumber(F4,'SizeMax',lc); f.setNumber(F4,'DistMin',1); f.setNumber(F4,'DistMax',14)
    tv = [c for d_,c in g.model.getEntities(1) if (lambda B: B[3]-B[0]<16.2 and B[3]-B[0]>8.8 and abs(abs(B[0]+B[3])/2-p['xv'])<.1)(g.model.getBoundingBox(1,c))]
    F6 = f.add('Distance'); f.setNumbers(F6,'CurvesList',tv); f.setNumber(F6,'Sampling',60); F7=f.add('Threshold'); f.setNumber(F7,'InField',F6); f.setNumber(F7,'SizeMin',min(lc,2.0)); f.setNumber(F7,'SizeMax',lc); f.setNumber(F7,'DistMin',.5); f.setNumber(F7,'DistMax',12)
    F5 = f.add('Min'); f.setNumbers(F5,'FieldsList',[F2,F4,F7]); f.setAsBackgroundMesh(F5)
    for k in ('MeshSizeExtendFromBoundary','MeshSizeFromPoints','MeshSizeFromCurvature'): g.option.setNumber('Mesh.'+k,0)
    g.option.setNumber('Mesh.MeshSizeMax',lc); g.model.mesh.generate(3); g.model.mesh.setOrder(ordre)
    if ordre==2: g.model.mesh.optimize('HighOrder')
    nt, X, _ = g.model.mesh.getNodes(); idx = np.zeros(int(nt.max())+1,int); idx[nt.astype(int)] = np.arange(len(nt)); X = X.reshape(-1,3)
    k3, k2, nn3, nn2 = ((11,9,10,6) if ordre==2 else (4,2,4,3))
    te = idx[g.model.mesh.getElementsByType(k3)[1].astype(int)].reshape(-1,nn3)
    def tris(S): return np.vstack([idx[g.model.mesh.getElementsByType(k2,s)[1].astype(int)].reshape(-1,nn2) for s in S])
    out = dict(X=X, te=te, tri=tris([s for _,s in g.model.getEntities(2)]), pose=tris(pose), trou=tris(trou), rond=tris(rond), vol=g.model.occ.getMass(3,v[0][1]), cg=g.model.occ.getCenterOfMass(3,v[0][1]))
    g.finalize(); return out
# --- elements
a_,b_ = .5854101966249685,.1381966011250105
G4 = np.array([[a_,b_,b_,b_],[b_,a_,b_,b_],[b_,b_,a_,b_],[b_,b_,b_,a_]])
AR = [(0,1),(1,2),(0,2),(0,3),(2,3),(1,3)]   # ordre gmsh tet10
def dN(l):  # derivees par rapport a l1..l4 -> (10,4)
    D = np.zeros((10,4))
    for i in range(4): D[i,i] = 4*l[i]-1
    for k,(i,j) in enumerate(AR): D[4+k,i]=4*l[j]; D[4+k,j]=4*l[i]
    return D
C = np.zeros((6,6)); la=E*NU/((1+NU)*(1-2*NU)); mu=E/(2*(1+NU)); C[:3,:3]=la; C[range(3),range(3)]+=2*mu; C[range(3,6),range(3,6)]=mu
dL = np.array([[-1,-1,-1],[1,0,0],[0,1,0],[0,0,1]],float)
def Bmat(X,te,l):
    D = dN(l)@dL; J = np.einsum('eni,nj->eij',X[te],D); dt = np.linalg.det(J); iJ = np.linalg.inv(J); g = np.einsum('nj,eji->eni',D,iJ)
    B = np.zeros((len(te),6,30)); n=np.arange(10)
    B[:,0,3*n]=g[:,:,0];B[:,1,3*n+1]=g[:,:,1];B[:,2,3*n+2]=g[:,:,2]
    B[:,3,3*n]=g[:,:,1];B[:,3,3*n+1]=g[:,:,0];B[:,4,3*n+1]=g[:,:,2];B[:,4,3*n+2]=g[:,:,1];B[:,5,3*n]=g[:,:,2];B[:,5,3*n+2]=g[:,:,0]
    return B, dt
def raideur(m):
    X,te=m['X'],m['te']; Ke=0
    for l in G4:
        B,dt=Bmat(X,te,l); Ke=Ke+np.einsum('eki,kl,elj,e->eij',B,C,B,dt/24,optimize=True)
    d=(3*te[:,:,None]+np.arange(3)).reshape(len(te),30); I=np.repeat(d,30,1).ravel(); J=np.tile(d,(1,30)).ravel()
    return sp.csr_matrix((Ke.ravel(),(I,J)),shape=(3*len(X),)*2)
def aire(m,S):  # integrale des fonctions de forme sur des triangles T6 -> poids aux noeuds
    X=m['X'];w=np.zeros(len(X)); 
    for l in [(2/3,1/6,1/6),(1/6,2/3,1/6),(1/6,1/6,2/3)]:
        N=np.array([l[i]*(2*l[i]-1) for i in range(3)]+[4*l[0]*l[1],4*l[1]*l[2],4*l[0]*l[2]])
        D=np.zeros((6,3)); 
        for i in range(3): D[i,i]=4*l[i]-1
        for k,(i,j) in enumerate([(0,1),(1,2),(0,2)]): D[3+k,i]=4*l[j];D[3+k,j]=4*l[i]
        D=D@np.array([[-1,-1],[1,0],[0,1]],float); T=np.einsum('eni,nj->eij',X[S],D); A=np.linalg.norm(np.cross(T[:,:,0],T[:,:,1]),axis=1)/6
        np.add.at(w,S,A[:,None]*N)
    return w
def resout(m,K,fixe,charges):
    import pyamg
    n=3*len(m['X']); bl=np.zeros(n,bool); nf=np.unique(fixe); [bl.__setitem__(3*nf+k,True) for k in range(3)]; li=np.flatnonzero(~bl)
    A=K[li][:,li].tocsr(); X=m['X']; x,y,z=(X-X.mean(0)).T/50; RB=np.zeros((n,6)); 
    RB[0::3,0]=RB[1::3,1]=RB[2::3,2]=1; RB[0::3,3]=-y;RB[1::3,3]=x;RB[1::3,4]=-z;RB[2::3,4]=y;RB[0::3,5]=z;RB[2::3,5]=-x
    ml=pyamg.smoothed_aggregation_solver(A.tobsr((3,3)) if len(li)%3==0 else A,B=RB[li],max_coarse=300); U=[]
    for f in charges:
        u=np.zeros(n); u[li]=ml.solve(f[li],tol=1e-8,accel='cg',maxiter=300); assert np.linalg.norm(A@u[li]-f[li])<1e-6*np.linalg.norm(f[li]); U.append(u)
    return U
def contraintes(m,u):  # aux noeuds, moyenne ponderee par le volume, calcul direct aux noeuds
    X,te=m['X'],m['te']; ue=u.reshape(-1,3)[te].reshape(len(te),30); S=np.zeros((len(X),6)); W=np.zeros(len(X)); 
    sg=[]
    for l in G4: B,dt=Bmat(X,te,l); sg.append(np.einsum('kl,elj,ej->ek',C,B,ue,optimize=True))
    sg=np.array(sg); inv=np.linalg.inv(G4); co=np.einsum('ng,gek->nek',inv,sg)   # extrapole aux 4 sommets
    v=dt/6; 
    al=[co[i] for i in range(4)]+[(co[i]+co[j])/2 for i,j in AR]
    for k in range(10): np.add.at(S,te[:,k],al[k]*v[:,None]); np.add.at(W,te[:,k],v)
    return S/W[:,None]
def vm(s): return np.sqrt(.5*((s[:,0]-s[:,1])**2+(s[:,1]-s[:,2])**2+(s[:,2]-s[:,0])**2)+3*(s[:,3]**2+s[:,4]**2+s[:,5]**2))
def calcule(R,lc,lf,**kw):
    p={**P,'R':R,**kw}; t0=time.time(); m=geo(p,lc,lf); K=raideur(m); w=aire(m,m['trou']); n=len(m['X']); ch=[]
    for k in (0,1): f=np.zeros(3*n); f[k::3]=w/w.sum(); ch.append(f)
    r={'m':m,'p':p,'K':K,'ch':ch}
    for nom,fx in (('pose',m['pose']),('vis',m['rond'])): 
        U=resout(m,K,fx,ch); r[nom]=[(u,contraintes(m,u)) for u in U]
    r['dt']=time.time()-t0; return r
