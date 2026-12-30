import sys; sys.path.insert(0,sys.argv[1]); from patte import *
import warnings, base64; warnings.filterwarnings('ignore')
nom,R,lc,lf,cas=sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),float(sys.argv[5]),sys.argv[6].split(',')
F=3300; th=math.atan2(160,1000)
r=calcule(R,lc,lf); m=r['m']; X=m['X']; t3=m['tri'][:,:3]; sn=np.unique(t3); inv=np.full(len(X),-1); inv[sn]=np.arange(len(sn)); T=inv[t3]
# triangles orientes vers l'exterieur : volume signe positif attendu ; on oriente par propagation
P=X[sn]; from collections import defaultdict
ar=defaultdict(list)
for i,(a,b,c) in enumerate(T):
    for e in ((a,b),(b,c),(c,a)): ar[tuple(sorted(e))].append(i)
vu=np.zeros(len(T),bool); T=T.copy(); pile=[0]; vu[0]=True
def ori(t,e): a,b,c=t; return e in ((a,b),(b,c),(c,a))
while pile:
    i=pile.pop()
    a,b,c=T[i]
    for e in ((a,b),(b,c),(c,a)):
        for j in ar[tuple(sorted(e))]:
            if not vu[j]:
                if ori(tuple(T[j]),e): T[j]=T[j][::-1]
                vu[j]=True; pile.append(j)
assert vu.all()
V=np.einsum('ij,ij->i',P[T[:,0]],np.cross(P[T[:,1]],P[T[:,2]])).sum()/6
if V<0: T=T[:,::-1]
def b64(a): return base64.b64encode(a.tobytes()).decode()
o={'R':R,'n':len(sn),'nt':len(T),'noeuds':len(X),'elements':len(m['te']),'vol':round(m['vol'],1),'cg':[round(c,3) for c in m['cg']],'pos':b64(np.round(P*500).astype('<i2')),'tri':b64(T.astype('<u2')),'cas':{}}
for c in cas:
    L=[]
    for u,s in r[c]:
        d=u.reshape(-1,3)[sn]; q=s[sn]; md=np.abs(d).max(); ms=np.abs(q).max()
        L.append({'d':float('%.6g'%md),'s':float('%.6g'%ms),'dep':b64(np.round(d/md*127).astype('i1')),'con':b64(np.round(q/ms*32767).astype('<i2') if c=='vis' else np.round(q/ms*127).astype('i1')),'o':2 if c=='vis' else 1})
    u=F*(math.cos(th)*r[c][0][0]+math.sin(th)*r[c][1][0]); s=F*(math.cos(th)*r[c][0][1]+math.sin(th)*r[c][1][1]); v=vm(s)[sn]; dm=np.linalg.norm(u.reshape(-1,3)[sn],axis=1).max()
    # reactions : somme des efforts nodaux
    Rr=(r['K']@u).reshape(-1,3); fx=np.unique(m['pose'] if c=='pose' else m['rond']); rea=Rr[fx].sum(0)
    o['cas'][c]={'u':L,'max':round(float(v.max()),1),'dep':round(float(dm),4),'reac':[round(float(x),1) for x in rea]}
    print(nom,c,o['cas'][c]['max'],o['cas'][c]['dep'],o['cas'][c]['reac'],P[v.argmax()].round(1))
open(sys.argv[7],'w').write(json.dumps(o,separators=(',',':'))); print(nom,len(sn),len(T),len(m['te']),'masse',m['vol']*7.85e-6,len(open(sys.argv[7]).read()))
