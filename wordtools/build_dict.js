// Build the site dictionary: glossary/fr.tsv + JOBS list from lesson 1. Output: [[fr, lemma, type, en], ...]
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..','lessons');
const rows=[],seen=new Set();
function add(r){const k=r[0]+'|'+r[3];if(seen.has(k))return;seen.add(k);rows.push(r);}
fs.readFileSync(path.join(root,'glossary','fr.tsv'),'utf8').split('\n').forEach(l=>{if(!l||l[0]==='#')return;const c=l.split('\t');if(c.length===4)add(c);});
const src=fs.readFileSync(path.join(root,'src','l01-content.js'),'utf8');
const ctx={window:{},console};vm.createContext(ctx);vm.runInContext(src+';this.JOBS=JOBS;',ctx);
const frs=new Set(rows.map(r=>r[0]));
ctx.JOBS.forEach(([en,m,f])=>{
  if(m===f){ if(!frs.has(m)) add([m,m,'métier',en+' (man or woman)']); }
  else { if(!frs.has(m)) add([m,m,'métier, m.',en+' (man)']); if(!frs.has(f)) add([f,m,'métier, f.',en+' (woman)']); }
});
const LG=['ar','es','fa','ru','pt','zh'],tr={};
fs.readFileSync(path.join(root,'glossary','tr.tsv'),'utf8').split('\n').forEach(l=>{if(!l||l[0]==='#')return;const c=l.split('\t');if(c.length===7){const o={};LG.forEach((g,i)=>{if(c[i+1])o[g]=c[i+1];});tr[c[0]]=o;}});
let missing=0; rows.forEach(r=>{ if(tr[r[0]]) r[4]=tr[r[0]]; else missing++; }); if(missing) console.log('rows without translations:',missing);
fs.writeFileSync(path.join(__dirname,'dict.json'),JSON.stringify(rows));
console.log(rows.length,'entries',fs.statSync(path.join(__dirname,'dict.json')).size,'bytes');
