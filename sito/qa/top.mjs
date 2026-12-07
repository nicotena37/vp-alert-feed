import fs from 'fs';
import ts from '/opt/node22/lib/node_modules/typescript/lib/typescript.js';
const out=new Set(); const decl={};
for(const f of process.argv.slice(2)){
 const src=fs.readFileSync(f,'utf8');
 const sf=ts.createSourceFile(f,src,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
 for(const st of sf.statements){
   const add=(n,kind)=>{out.add(n);const ln=sf.getLineAndCharacterOfPosition(st.getStart()).line+1;(decl[n]=decl[n]||[]).push(`${f.split('_')[0]}:${ln}:${kind}`)};
   if(ts.isFunctionDeclaration(st)&&st.name)add(st.name.text,'function');
   else if(ts.isVariableStatement(st))for(const d of st.declarationList.declarations){const k=(st.declarationList.flags&ts.NodeFlags.Const)?'const':(st.declarationList.flags&ts.NodeFlags.Let)?'let':'var';if(ts.isIdentifier(d.name))add(d.name.text,k);}
   else if(ts.isClassDeclaration(st)&&st.name)add(st.name.text,'class');
   // window.X = assignments
 }
 // also window.X = 
 const re=/window\.([A-Za-z_$][\w$]*)\s*=[^=]/g;let m;while((m=re.exec(src)))out.add(m[1]);
}
fs.writeFileSync('topnames.json',JSON.stringify([...out]));
for(const [n,l] of Object.entries(decl)) if(l.length>1) console.log(n,l.join(' | '));
