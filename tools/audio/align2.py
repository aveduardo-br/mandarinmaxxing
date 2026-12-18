# align2.py raw.mp3 batch_index : ASR-guided alignment. Islands between silences are transcribed; DP assigns
# consecutive islands to lines by pinyin edit distance. Writes clips + cut-XX.json (with asr/cer per line).
import sys, json, subprocess, numpy as np, os, re
os.dup2(os.open(os.devnull,os.O_WRONLY),2)
import sherpa_onnx
from pypinyin import lazy_pinyin
raw, bi = sys.argv[1], int(sys.argv[2])
b = json.load(open('/home/user/work/batches.json'))[bi]
SR=24000; H=240
pcm = subprocess.run(['ffmpeg','-v','error','-i',raw,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout
x = np.frombuffer(pcm, np.int16).astype(np.float32)/32768
n=len(x)//H
db = 20*np.log10(np.sqrt((x[:n*H].reshape(n,H)**2).mean(1)+1e-12))
sil = db < -50
runs=[];i=0
while i<n:
    if sil[i]:
        j=i
        while j<n and sil[j]: j+=1
        runs.append((i,j)); i=j
    else: i+=1
gaps=[r for r in runs if r[0]>0 and r[1]<n and r[1]-r[0]>=10]
first=runs[0][1] if runs and runs[0][0]==0 else 0
last=runs[-1][0] if runs and runs[-1][1]==n else n
isl=[]; s=first
for g in gaps:
    if g[0]>s: isl.append((s,g[0],(g[1]-g[0])/100)); s=g[1]
isl.append((s,last,0.0))
M='/home/user/work/asr/sherpa-onnx-paraformer-zh-small-2024-03-09'
rec=sherpa_onnx.OfflineRecognizer.from_paraformer(paraformer=f'{M}/model.int8.onnx',tokens=f'{M}/tokens.txt',num_threads=4)
def asr(segs):
    st=[]
    for a,z in segs:
        s_=rec.create_stream(); s_.accept_waveform(SR,np.concatenate([np.zeros(2400,np.float32),x[a*H:z*H],np.zeros(2400,np.float32)])); st.append(s_)
    for s_ in st: rec.decode_stream(s_)
    return [''.join(c for c in s_.result.text if '\u4e00'<=c<='\u9fff') for s_ in st]
itext=asr([(a,z) for a,z,_ in isl])
if os.environ.get("DBG"): print(isl[:5], itext[:5])
LAT={'Hana':'哈娜','Ana':'阿娜','Leo':'利奥'}
def han(t):
    for k,v in LAT.items(): t=t.replace(k,v)
    return ''.join(c for c in t if '\u4e00'<=c<='\u9fff')
ipy=[lazy_pinyin(t) for t in itext]
items=b['items']; N=len(items); C=len(isl)
lpy=[lazy_pinyin(han(it['text'])) for it in items]
def lev(a,b_):
    d=list(range(len(b_)+1))
    for i_,ca in enumerate(a,1):
        p=d[:]; d[0]=i_
        for j,cb in enumerate(b_,1): d[j]=min(p[j]+1,d[j-1]+1,p[j-1]+(ca!=cb))
    return d[-1]
SPAN=12
INF=1e9
best=[[INF]*(C+1) for _ in range(N+1)]; back=[[0]*(C+1) for _ in range(N+1)]
best[0][0]=0
for k in range(N):
    for p in range(C):
        if best[k][p]>=INF: continue
        acc=[]
        for q in range(p+1,min(C,p+SPAN)+1):
            acc=acc+ipy[q-1]
            if len(acc)>len(lpy[k])*2+6: break
            c=lev(lpy[k],acc)
            gap=isl[q-1][2] if q<C else 1.0
            cost=best[k][p]+c+ (0 if q==C else 0.6*max(0,0.35-gap)*10/3.5)
            if c==0 and len(lpy[k])==0: cost+=0
            if cost<best[k+1][q]: best[k+1][q]=cost; back[k+1][q]=p
q=C; path=[]
for k in range(N,0,-1):
    p=back[k][q]; path.append((p,q)); q=p
path=path[::-1]
os.makedirs('/home/user/work/clips',exist_ok=True)
bad=[]
for it,(p,q),ref in zip(items,path,lpy):
    s0=max(0,isl[p][0]-8); t0=min(n,isl[q-1][1]+15)
    name=f"{it['id']}-{it['i']:02d}" if 'i' in it else it['id']
    x[s0*H:t0*H].tofile(f'/home/user/work/clips/{name}.f32')
    hyp=sum((ipy[j] for j in range(p,q)),[])
    e=lev(ref,hyp)/max(len(ref),1)
    it.update(name=name,dur=(t0-s0)/100,asr=''.join(itext[p:q]),cer=round(e,2))
    if e>0.34: bad.append((name,it['text'],it['asr'],round(e,2)))
print(f'b{bi:02d} lines {N} islands {C} cost {best[N][C]:.0f} mismatch {len(bad)}')
for z in bad: print('  ',z)
json.dump(b,open(f'/home/user/work/cut-{bi:02d}.json','w'),ensure_ascii=False)
