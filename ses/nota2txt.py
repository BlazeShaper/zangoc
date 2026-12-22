import json,glob,os
for f in glob.glob('nota/*.json'):
    d=json.load(open(f));o=[]
    for bar,k in d['seq']:
        p=d['pat'][k]
        for t in p['n'].split():
            b,m,du,v=map(float,t.split(':'));o.append((p['i'],bar*d['beats']+b,m,du,v))
    o.sort(key=lambda x:(x[0],x[1]))
    with open(f[:-4]+'txt','w') as g:
        g.write(f"{d['bpm']} {d['bars']*d['beats']}\n");[g.write("%s %.4f %g %.4f %g\n"%x) for x in o]
    print(d['name'],len(o),round(d['bars']*d['beats']*60/d['bpm'],1),'sn')
