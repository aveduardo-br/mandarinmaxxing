# Build generation batches: per level, per voice, ~1500 chars, never splitting a lesson.
import re, json, sys
REPO='/home/user/mandarinmaxxing'
MAX=1500
def clean(t): return t.replace('[','').replace(']','')
out=[]
for n in range(1,5):
    # dialogues: lines per voice, grouped by lesson
    lessons={}
    did=None
    for l in open(f'{REPO}/dialogues/hsk-{n}.md',encoding='utf-8'):
        m=re.match(r'^## (\d+-\d+)([a-z]) \|',l)
        if m: did=m.group(1)+m.group(2); les=m.group(1); idx=0; continue
        m=re.match(r'^([AB]) \| (.*?) \|',l)
        if m and did:
            lessons.setdefault(les,{'A':[],'B':[]})[m.group(1)].append({'id':did,'i':idx,'text':clean(m.group(2))}); idx+=1
    for v in 'AB':
        cur=[];size=0
        for les,d in lessons.items():
            items=d[v]; s=sum(len(x['text'])+2 for x in items)
            if cur and size+s>MAX:
                out.append({'level':n,'kind':'dlg','voice':v,'items':cur}); cur=[];size=0
            cur+=items; size+=s
        if cur: out.append({'level':n,'kind':'dlg','voice':v,'items':cur})
    # chunks (Evan = B)
    cur=[];size=0;cnt={}
    for l in open(f'{REPO}/skills/mandarinmaxxing/chunks/hsk-{n}.md',encoding='utf-8'):
        p=l.rstrip('\n').split(' | ')
        if len(p)>=4 and re.match(r'^\d+-\d+\.\d+$',p[0]):
            k=cnt[p[0]]=cnt.get(p[0],0)+1
            t=clean(p[1]); it={'id':f'{p[0]}-{k}','text':t}
            if cur and size+len(t)+2>MAX:
                out.append({'level':n,'kind':'chunk','voice':'B','items':cur}); cur=[];size=0
            cur.append(it); size+=len(t)+2
    if cur: out.append({'level':n,'kind':'chunk','voice':'B','items':cur})
for i,b in enumerate(out):
    b['n']=i; b['prompt']='\n\n'.join(x['text'] for x in b['items'])
json.dump(out,open('/home/user/work/batches.json','w'),ensure_ascii=False,indent=0)
tot=sum(len(b['prompt']) for b in out)
print(len(out),'batches',tot,'chars',tot/2,'credits')
for b in out: print(b['n'],b['level'],b['kind'],b['voice'],len(b['items']),len(b['prompt']))
