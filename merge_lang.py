#!/usr/bin/env python3
import json, re, sys, os
BASE=os.path.expanduser('~/workspace/suyenini-deploy')
def nums(x):
    if isinstance(x,str): return re.findall(r'\d+(?:\.\d+)?',x)
    if isinstance(x,list):
        out=[]
        for v in x: out+=nums(v)
        return out
    if isinstance(x,dict):
        out=[]
        for k,v in x.items():
            if k not in ('d','l'): out+=nums(v)
        return out
    return []
def merge(code):
    src=json.load(open(f'{BASE}/recipes-en.json'))
    out=[]
    for i in range(14):
        out+=json.load(open(f'{BASE}/{code}-work/out/chunk-{i:02d}.json'))
    assert len(out)==882, (code,len(out))
    bad=[]
    for i,(a,b) in enumerate(zip(src,out)):
        if list(a.keys())!=list(b.keys()): bad.append((i,'keys'))
        for k in ('d','y','l','m','p'):
            if a.get(k)!=b.get(k): bad.append((i,k))
        if len(a['g'])!=len(b['g']) or any(len(x[1])!=len(y[1]) for x,y in zip(a['g'],b['g'])): bad.append((i,'groups'))
        if len(a['t'])!=len(b['t']): bad.append((i,'steps'))
        if nums(a)!=nums(b): bad.append((i,'numbers',nums(a),nums(b)))
    hangul=sum(1 for r in out for s in [r['n']]+r['t'] if re.search(r'[가-힣]',s))
    print(code,'count',len(out),'bad',len(bad),bad[:5],'hangul_strings',hangul)
    json.dump(out,open(f'{BASE}/recipes-{code}.json','w'),ensure_ascii=False,indent=1)
    return bad
if __name__=='__main__':
    for code in sys.argv[1:]: merge(code)
