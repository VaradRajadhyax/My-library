import fs from 'fs';import katex from 'katex';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const hl=s=>s.replace(/(\/\*.*?\*\/)|("(?:\\.|[^"])*"|<\w+\.h>)|(#\w+|\b(?:int|void|char|for|if|else|while|do|return|double|float|short)\b)|(\b(?:0x)?[\dA-F]*\d[\dA-F.]*\b)|([&<>])/g,(m,c,s,k,n,e)=>c?`<span class="c">${esc(m)}</span>`:s?`<span class="s">${esc(m)}</span>`:k?`<span class="k">${m}</span>`:n?`<span class="n">${m}</span>`:esc(m));
const tex=(t,d)=>katex.renderToString(t,{displayMode:d,throwOnError:true});
const cell=(x,y,w,h,cls,t,op='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cls}" stroke="currentColor" stroke-width="1.5"/>${t?`<text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" fill="currentColor">${t}</text>`:''}`;
const endian=(()=>{const row=(y,n,b)=>`<text x="0" y="${y+28}" fill="currentColor" font-weight="600">${n}</text>`+b.map((v,i)=>cell(120+i*84,y,84,44,v==='12'?'var(--blue)':'none',v)).join('');return`<svg viewBox="0 0 460 170" role="img" aria-label="Big endian stores 12 34 56 78 at addresses 0 to 3. Little endian stores 78 56 34 12"><g font-size="15">${row(6,'Big endian',['12','34','56','78'])}${row(74,'Little endian',['78','56','34','12'])}${[0,1,2,3].map(i=>`<text x="${162+i*84}" y="142" text-anchor="middle" fill="var(--mute)">${i}</text>`).join('')}<text x="0" y="142" fill="var(--mute)">Address</text></g></svg>`})();
let nS=0;const struct=()=>{const id='h'+nS++,u=19,X=30,row=(y,n,tot,f)=>{let g=`<text x="${X}" y="${y-10}" fill="currentColor" font-weight="600">${n}: ${tot} bytes</text><rect x="${X}" y="${y}" width="${tot*u}" height="40" fill="url(#${id})"/>`;for(const[s,l,t]of f)g+=`<rect x="${X+s*u}" y="${y}" width="${l*u}" height="40" fill="var(--blue)" stroke="currentColor" stroke-width="1.5"/><text x="${X+(s+l/2)*u}" y="${y+25}" text-anchor="middle" fill="currentColor">${t}</text>`;for(let i=0;i<=tot;i++)g+=`<path d="M${X+i*u} ${y+40}v${i%8?4:9}" stroke="currentColor"/>${i%8?'':`<text x="${X+i*u}" y="${y+64}" text-anchor="middle" fill="var(--mute)">${i}</text>`}`;return g+`<rect x="${X}" y="${y}" width="${tot*u}" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>`};
return`<svg viewBox="0 0 660 210" role="img" aria-label="In the order char, short, int, float, double the structure takes 24 bytes with 5 bytes of gaps. In the order char, int, short, double, float it takes 32 bytes with 13 bytes of gaps"><defs><pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="var(--mute)" stroke-width="2"/></pattern></defs><g font-size="14">${row(28,'First order',24,[[0,1,'a'],[2,2,'b'],[4,4,'int c'],[8,4,'float d'],[16,8,'double e']])}${row(132,'Second order',32,[[0,1,'a'],[4,4,'int c'],[8,2,'b'],[16,8,'double e'],[24,4,'float d']])}</g></svg>`};
const html=s=>s.replace(/```\w*\n([\s\S]*?)\n```/g,(_,c)=>`<pre tabindex="0"><code>${hl(c)}</code></pre>`).replace(/\$\$([^$]+)\$\$/g,(_,t)=>tex(t,true)).replace(/\$([^$\n]+)\$/g,(_,t)=>tex(t,false)).replace('{{endian}}',()=>endian).replace(/\{\{struct\}\}/g,struct).trim();
const groups=[];let b,part;
for(const l of fs.readFileSync('blocks.txt','utf8').split('\n')){let m;
 if(m=l.match(/^=== (\w+) \| (.*)/))groups.push({kind:m[1],name:m[2],blocks:[]});
 else if(m=l.match(/^@@ (.*)/)){const[id,name,use,st]=m[1].split(' | ');b={id,name,use,st};groups.at(-1).blocks.push(b);part=null}
 else if(m=l.match(/^@(web|pdf|md|ans|note)\b ?(.*)/)){part=m[1];b[part]=m[2]||''}
 else if(part)b[part]+=(b[part]?'\n':'')+l}
const slug=s=>'group-'+s.toLowerCase().replace(/\W+/g,'-');
const seg='<button data-v="web" aria-pressed="true">Web page</button><button data-v="pdf" aria-pressed="false">PDF</button><button data-v="md" aria-pressed="false">Markdown</button>';
const answers=[];
const block=b=>{const ans=b.ans&&html(b.ans);if(ans)answers.push(`<li><b>${b.name}.</b> ${ans}</li>`);
return`<section class="block" id="${b.id}" data-view="web"><div class="meta"><h3>${b.name}<span class="tag ${b.st}">${b.st==='new'?'New':'In use'}</span></h3><p>${b.use}</p><div class="seg" role="group" aria-label="Show ${b.name} as">${seg}</div></div><div class="show"><div class="pane web${b.pdf?'':' pdf'}">${html(b.web)}</div>${b.pdf?`<div class="pane pdf">${html(b.pdf)}${ans?`<div class="ans"><span>Printed with the other answers at the end:</span>${ans}</div>`:''}</div>`:'<p class="same">Looks the same on the web page and in the PDF.</p>'}<div class="pane md"><pre tabindex="0"><code>${esc(b.md.trim())}</code></pre>${b.note?`<p class="aside">${b.note}</p>`:''}</div></div></section>`};
const body=groups.map(g=>`<h2 id="${slug(g.name)}">${g.name}</h2>\n${g.blocks.map(block).join('\n')}`).join('\n');
const idx=k=>groups.filter(g=>g.kind===k).map(g=>`<nav aria-label="${g.name}"><h3>${g.name}</h3>${g.blocks.map(b=>`<a href="#${b.id}">${b.name}</a>`).join('')}</nav>`).join('');
const cdn='https://cdn.jsdelivr.net/npm/',css=['katex@0.16.22/dist/katex.min.css',...['400','400-italic','600','700'].map(w=>`@fontsource/ibm-plex-sans@5.2.6/${w}.css`),'@fontsource/ibm-plex-mono@5.2.6/400.css','@fontsource/ibm-plex-mono@5.2.6/600.css'];
const n=groups.flatMap(g=>g.blocks),hot=fs.readFileSync('hot.html','utf8');
const page=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Note block samples</title>
<meta name="claude:search" content="A catalogue of ${n.length} blocks for study notes, such as code, formulas, callouts, flashcards, quizzes and graphs with sliders. Each sample can be switched between web page, PDF and Markdown. Plain black on white, like a component or pattern library.">
<meta name="viewport" content="width=device-width,initial-scale=1">
${css.map(c=>`<link rel="stylesheet" href="${cdn}${c}">`).join('\n')}
<style>\n${fs.readFileSync('page.css','utf8')}</style></head><body>
<header class="w"><h1>Note block samples</h1><p class="onpaper">How each of the ${n.length} blocks looks in a PDF. The plain look is only for this sample. Each course gets its own theme later.</p><p class="screen">All ${n.length} blocks from the list, with content from your courses. Use the three buttons to see each one as a web page, in the PDF, or as the Markdown you would write. The plain look is only for this page. Each course gets its own theme later.</p><p class="aside screen"><b>In use</b>: already in the MLOps or C Programming notes. <b>New</b>: not used yet.</p></header>
<div class="w index"><div class="span">Web page, PDF and Markdown</div>${idx('shared')}<div class="span">Interactive on the web page, still in the PDF</div>${idx('web')}</div>
<div class="bar"><div class="w"><div class="seg" role="group" aria-label="Show every block as">${seg}</div><span class="aside lab">for every block</span><nav class="jump" aria-label="Groups">${groups.map(g=>`<a href="#${slug(g.name)}">${g.name}</a>`).join('')}</nav></div></div>
<main class="w">\n${body}\n<section class="answers"><h2>Answers</h2><ul>${answers.join('')}</ul></section></main>
<footer class="w"><h3>Not settled yet</h3><ul><li><b>Fill in the blank, Match the pairs and Put the steps in order</b> have no file format in <code>docs/architecture.md</code>. Quizzes and flashcards do.</li><li><b>Graphs, redrawn figures and drawings</b> need a folder for their picture files.</li></ul></footer>
<script>\n${fs.readFileSync('page.js','utf8')}</script>
<!--end--></body></html>`;
fs.writeFileSync('index.html',page.replace('<!--end-->',()=>hot));
/* The same page with fonts and styles inside it, so that it opens without internet */
const woff=(dir,css)=>css.replace(/\/\*[\s\S]*?\*\//g,'').replace(/@font-face\s*{[^}]*}/g,f=>{const u=f.match(/url\(([^)]+\.woff2)\)/)?.[1].replace(/["']/g,'');if(!u||/cyrillic|vietnamese/.test(u))return'';return f.replace(/src:[^;}]*/,`src:url(data:font/woff2;base64,${fs.readFileSync(dir+u).toString('base64')}) format("woff2")`)});
const inline=css.map(c=>{const f='node_modules/'+c.replace(/@[\d.]+\//,'/');return`<style>${woff(f.slice(0,f.lastIndexOf('/')+1),fs.readFileSync(f,'utf8'))}</style>`}).join('\n');
fs.writeFileSync('note-block-samples.html',page.replace(/(<link rel="stylesheet"[^>]*>\n?)+/,()=>inline+'\n'));
console.log(n.length,answers.length,fs.statSync('index.html').size,fs.statSync('note-block-samples.html').size)
