# optimisation topologique 2D (SIMP, filtre de densité), console encastrée à gauche, effort vers le bas au milieu à droite
import numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sl, json, sys
nx,ny,vol,p,rm=48,24,.42,3.,1.7
def lk(nu=.3):
    k=np.array([1/2-nu/6,1/8+nu/8,-1/4-nu/12,-1/8+3*nu/8,-1/4+nu/12,-1/8-nu/8,nu/6,1/8-3*nu/8]); i=[[0,1,2,3,4,5,6,7],[1,0,7,6,5,4,3,2],[2,7,0,5,6,3,4,1],[3,6,5,0,7,2,1,4],[4,5,6,7,0,1,2,3],[5,4,3,2,1,0,7,6],[6,3,4,1,2,7,0,5],[7,2,1,4,3,6,5,0]]
    return 1/(1-nu**2)*k[np.array(i)]
KE=lk(); N=2*(nx+1)*(ny+1); ed=np.zeros((nx*ny,8),int)
for ex in range(nx):
    for ey in range(ny):
        n1=(ny+1)*ex+ey; n2=(ny+1)*(ex+1)+ey; ed[ex*ny+ey]=[2*n1+2,2*n1+3,2*n2+2,2*n2+3,2*n2,2*n2+1,2*n1,2*n1+1]
I=np.kron(ed,np.ones((8,1),int)).ravel(); J=np.kron(ed,np.ones((1,8),int)).ravel()
r,c,v=[],[],[]
for i in range(nx):
    for j in range(ny):
        for k in range(max(0,i-2),min(nx,i+3)):
            for l in range(max(0,j-2),min(ny,j+3)):
                w=rm-np.hypot(i-k,j-l)
                if w>0: r.append(i*ny+j); c.append(k*ny+l); v.append(w)
H=sp.csr_matrix((v,(r,c))); Hs=np.asarray(H.sum(1)).ravel()
F=np.zeros(N); F[2*((ny+1)*nx+ny//2)+1]=-1; fix=np.arange(2*(ny+1)); fr=np.setdiff1d(np.arange(N),fix)
x=np.full(nx*ny,vol); xp=x.copy(); fr_=[]
for it in range(81):
    if it in (0,3,6,10,18,34,80): fr_.append(''.join(str(int(round(9*a))) for a in xp.reshape(nx,ny).T.ravel()))
    K=sp.csc_matrix(((KE.ravel()[None]*(1e-9+xp[:,None]**p)).ravel(),(I,J)),shape=(N,N)); U=np.zeros(N); U[fr]=sl.spsolve(K[fr][:,fr],F[fr])
    ce=np.einsum('ij,jk,ik->i',U[ed],KE,U[ed]); C=((1e-9+xp**p)*ce).sum(); dc=-p*xp**(p-1)*ce; dv=np.ones_like(x); dc=H@(dc/Hs); dv=H@(dv/Hs); a,b=0,1e9
    while (b-a)/(a+b+1e-30)>1e-4:
        m=.5*(a+b); y=np.clip(np.clip(x*np.sqrt(np.maximum(0,-dc/dv/m)),x-.2,x+.2),0,1); yp=H@y/Hs
        if yp.mean()>vol: a=m
        else: b=m
    x,xp=y,yp
    if it%20==0: print(it,C)
json.dump(fr_,open(sys.argv[1],'w')); g=fr_[-1]
for j in range(0,ny): print(''.join('#' if int(g[j*nx+i])>4 else '.' for i in range(nx)))
