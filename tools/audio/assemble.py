# assemble.py LEVEL : build dialogue MP3s + chunk MP3s for a level from clips, write manifest
import sys, json, glob, subprocess, numpy as np, os, re
L=int(sys.argv[1]); SR=24000
OUT=f'/home/user/work/out/hsk-{L}'; os.makedirs(OUT+'/frases',exist_ok=True)
B=json.load(open('/home/user/work/batches.json'))
items={}
for b in B:
    if b['level']!=L: continue
    c=json.load(open(f"/home/user/work/cut-{b['n']:02d}.json"))
    for it in c['items']: items[it['name']]=(b['kind'],it)
TARGET=10**(-20/20)
def load(name):
    x=np.fromfile(f'/home/user/work/clips/{name}.f32',np.float32)
    H=240; n=len(x)//H
    e=np.sqrt((x[:n*H].reshape(n,H)**2).mean(1)+1e-12)
    act=e[e>10**(-40/20)]
    g=TARGET/np.sqrt((act**2).mean()) if len(act) else 1
    g=min(g,4.0)
    y=x*g
    # 15 ms fades
    f=int(0.015*SR); r=np.linspace(0,1,f,dtype=np.float32)
    y[:f]*=r; y[-f:]*=r[::-1]
    return y
def enc(y,path):
    y=np.clip(y,-0.99,0.99)
    p=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','40k','-ar',str(SR),path],input=y.astype(np.float32).tobytes())
    assert p.returncode==0
sil=lambda s: np.zeros(int(s*SR),np.float32)
man={'dialogues':{},'chunks':[]}
# dialogues
dl={}
for name,(k,it) in items.items():
    if k=='dlg': dl.setdefault(it['id'],[]).append((it['i'],name,it))
for did,lst in dl.items():
    lst.sort()
    parts=[sil(0.3)]; starts=[]; t=0.3
    for i,(idx,name,it) in enumerate(lst):
        if i: parts.append(sil(0.45)); t+=0.45
        y=load(name); starts.append(round(t,2)); parts.append(y); t+=len(y)/SR
    parts.append(sil(0.4)); t+=0.4
    enc(np.concatenate(parts),f'{OUT}/{did}.mp3')
    man['dialogues'][did]={'starts':starts,'end':round(t,2),'lines':[it['text'] for _,_,it in lst],'cer':[it.get('cer') for _,_,it in lst]}
for name,(k,it) in items.items():
    if k=='chunk':
        y=np.concatenate([sil(0.15),load(name),sil(0.25)])
        enc(y,f'{OUT}/frases/{name}.mp3')
        man['chunks'].append({'id':name,'text':it['text'],'cer':it.get('cer'),'dur':round(len(y)/SR,2)})
json.dump(man,open(f'{OUT}/manifest.json','w'),ensure_ascii=False,indent=0)
print('level',L,'dialogues',len(man['dialogues']),'chunks',len(man['chunks']))
