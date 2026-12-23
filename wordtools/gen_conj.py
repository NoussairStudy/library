# Generate wordtools/conj.json with verbecc (LGPL-3.0): pip install verbecc wordfreq; python gen_conj.py 1000
import json, logging, sys, re
logging.disable(logging.WARNING)
from verbecc import CompleteConjugator
c=CompleteConjugator(lang='fr')
ranked=[v for v in json.load(open(__import__('os').path.join(__import__('os').path.dirname(__file__),'verbs-ranked.json'))) if '-' not in v and ' ' not in v]
N=int(sys.argv[1]) if len(sys.argv)>1 else 1000
top=ranked[:N]
top=[v for v in top if v not in ('harper','falloir','pleuvoir','neiger')]
PRONOM={"s'appeler":"to be called (je m'appelle = my name is)","se lever":"to get up","se coucher":"to go to bed","se laver":"to wash (yourself)","s'habiller":"to get dressed","se réveiller":"to wake up","se promener":"to go for a walk","se reposer":"to rest","s'asseoir":"to sit down","se souvenir":"to remember","se dépêcher":"to hurry","s'amuser":"to have fun","s'occuper":"to take care of, to be busy with","se sentir":"to feel","se marier":"to get married","s'intéresser":"to be interested (in)","se trouver":"to be (located)","se préparer":"to get ready","s'inscrire":"to sign up, to register","se présenter":"to introduce yourself","s'installer":"to settle (in a place)","se brosser":"to brush (teeth, hair)","se maquiller":"to put on make-up","se raser":"to shave","se doucher":"to take a shower","s'entendre":"to get along","se tromper":"to make a mistake","s'arrêter":"to stop","se passer":"to happen","se rappeler":"to remember","s'excuser":"to apologise","se perdre":"to get lost","s'inquiéter":"to worry","se fâcher":"to get angry","se détendre":"to relax"}
top=top+list(PRONOM)
HASP={'hurler','harceler','haïr','hausser','heurter','hacher','hanter','hasarder','hâter','hisser','haleter','hennir'}
dic=json.load(open('/home/user/library/wordtools/dict.json'))
for e in dic:
    if e[2]=='verbe':
        l=e[1].replace("se ","").replace("s'","")
        if l in ranked and l not in top: top.append(l)
WANT=[('indicatif','présent','pres'),('indicatif','passé-composé','pc'),('indicatif','imparfait','imp'),('indicatif','futur-simple','fut'),('indicatif','plus-que-parfait','pqp'),('conditionnel','présent','cond'),('subjonctif','présent','subj'),('imperatif','imperatif-présent','impe')]
def merge(m,f):
    if m==f or f is None: return m
    if f==m+'e': return m+'(e)'
    if m.endswith('s') and f==m[:-1]+'es': return m[:-1]+'(e)s'
    if m.endswith('s') and f==m+'es': return m+'(es)'
    return m+' / '+f
out=[]; 
for v in top:
    d=json.loads(str(c.conjugate(v)))
    if d['verb'].get('predicted'): continue
    M=d['moods']; rec={'i':v,'en':d['verb'].get('translation_en','')}
    try: rec['pp']=M['participe']['participe-passé'][0]['c'][0]; rec['pr']=M['participe']['participe-présent'][0]['c'][0]
    except Exception: pass
    for mood,tense,key in WANT:
        rows=M.get(mood,{}).get(tense)
        if not rows: continue
        def pick(p,n,g):
            for r in rows:
                if r.get('p')==p and r.get('n')==n and r.get('g') in (g,None) and 'on' not in r.get('pr','').split():
                    return r['c'][0]
            return None
        def row(p,n):
            return merge(pick(p,n,'m'), pick(p,n,'f'))
        if key=='impe':
            rec[key]=[merge(pick('2','s','m'),pick('2','s','f')),merge(pick('1','p','m'),pick('1','p','f')),merge(pick('2','p','m'),pick('2','p','f'))]
            continue
        def third(n):
            m=pick('3',n,'m'); f=pick('3',n,'f')
            if m is None: return f
            if f is None: return m
            ms=m.split(' '); fs=f.split(' ')
            # pronoun is the token containing il/ils (after optional "que")
            def body(x):
                t=x.split(' ')
                i=0
                if t[0]=='que': i=1
                return ' '.join(t[i+1:]) if not t[i].startswith("qu'") else ' '.join(t[i+1:])
            def pron(x):
                t=x.split(' '); return ' '.join(t[:2]) if t[0]=='que' else t[0]
            if body(m)==body(f):
                pm=pron(m); pf=pron(f)
                joined = pm+'/'+(pf.split("qu'")[-1].split(' ')[-1])
                if n=='s': joined = joined+'/on'
                return joined+' '+body(m)
            return m+', '+f
        rec[key]=[row('1','s'),row('2','s'),third('s'),row('1','p'),row('2','p'),third('p')]
    if v in PRONOM: rec['en']=PRONOM[v]
    if v in HASP:
        for k in list(rec):
            if isinstance(rec[k],list): rec[k]=[(re.sub(r"^(que )?j'(?=h)", lambda mm:(mm.group(1) or '')+'je ', x) if x else x) for x in rec[k]]
    if v in ('passer','monter','descendre','sortir','rentrer','retourner','remonter','ressortir'):
        rec['note']="Avec un complément d'objet, on utilise avoir : j'ai "+rec.get('pp','')+" ... (With an object, use avoir.)"
    if any(k in rec and (None in rec[k] or any('-/' in (x or '') for x in rec[k])) for k in ['pres','pc','imp','fut','pqp','cond','subj','impe']): print('skip broken',v); continue
    out.append(rec)
out.append({'i':'pleuvoir','en':'to rain (il pleut = it is raining)','pp':'plu','only3':True,'pres':['il pleut'],'pc':['il a plu'],'imp':['il pleuvait'],'fut':['il pleuvra'],'pqp':['il avait plu'],'cond':['il pleuvrait'],'subj':["qu'il pleuve"]})
out.append({'i':'neiger','en':'to snow (il neige = it is snowing)','pp':'neigé','only3':True,'pres':['il neige'],'pc':['il a neigé'],'imp':['il neigeait'],'fut':['il neigera'],'pqp':['il avait neigé'],'cond':['il neigerait'],'subj':["qu'il neige"]})
out.append({'i':'falloir','en':'to be necessary, must (il faut = you must / we need)','pp':'fallu','only3':True,'pres':['il faut'],'pc':['il a fallu'],'imp':['il fallait'],'fut':['il faudra'],'pqp':['il avait fallu'],'cond':['il faudrait'],'subj':["qu'il faille"]})
json.dump(out,open(__import__('os').path.join(__import__('os').path.dirname(__file__),'conj.json'),'w'),ensure_ascii=False,separators=(',',':'))
print(len(out))
