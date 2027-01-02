/* Drawings used both by build.mjs (still versions) and by page.js (interactive versions). Each returns SVG or HTML text. */
const FIG=(()=>{
const svg=(w,h,label,body,max=w)=>`<svg viewBox="0 0 ${w} ${h}" style="max-width:${max}px" role="img" aria-label="${label}">${body}</svg>`;
const T=(x,y,t,o='')=>`<text x="${x}" y="${y}" fill="currentColor" ${o}>${t}</text>`;
const mid='text-anchor="middle"';

/* Minimax tree. open: which Min nodes are open */
const treeData=[[4,9,7],[2,6,5],[8,3,10]];
const tree=(open=[1,1,1])=>{const all=open.every(Boolean),X=i=>95+i*175,v=treeData.map(l=>Math.min(...l)),best=v.indexOf(Math.max(...v));let g='';
 treeData.forEach((l,i)=>{const x=X(i),win=all&&i===best;g+=`<path d="M270 52L${x} 104" stroke="currentColor" stroke-width="${win?4:1.5}"/>`+T((270+x)/2+(i===0?-14:i===2?14:12),i===1?84:74,'ABC'[i],`font-weight="600" ${mid}`);
  if(open[i])l.forEach((n,j)=>{const lx=x+(j-1)*50,hit=n===v[i];g+=`<path d="M${x} 130L${lx} 178" stroke="currentColor" stroke-width="${hit?3:1.2}"/><circle cx="${lx}" cy="195" r="18" fill="${hit?'var(--yel)':'var(--bg)'}" stroke="currentColor" stroke-width="1.5"/>`+T(lx,200,n,mid)});
  g+=`<rect x="${x-44}" y="100" width="88" height="34" rx="4" fill="${open[i]?'var(--blue)':'var(--bg)'}" stroke="currentColor" stroke-width="1.5"/>`+T(x,122,`Min: ${open[i]?v[i]:'?'}`,`font-weight="600" ${mid}`)});
 g+=`<rect x="220" y="16" width="100" height="36" rx="4" fill="${all?'var(--grn)':'var(--bg)'}" stroke="currentColor" stroke-width="1.5"/>`+T(270,39,`Max: ${all?v[best]:'?'}`,`font-weight="600" ${mid}`);
 return svg(540,222,`Game tree. ${treeData.map((l,i)=>`Move ${'ABC'[i]}: ${open[i]?`values ${l.join(', ')}, so Min gives ${v[i]}`:'closed'}`).join('. ')}.${all?` Max takes ${v[best]}`:''}`,`<g font-size="15">${g}</g>`)};

/* Schedules */
const jobs={P1:7,P2:4,P3:2,P4:5},orders=[['As they arrived',['P1','P2','P3','P4']],['Long job last',['P2','P3','P4','P1']],['Shortest first',['P3','P2','P4','P1']]];
const waits=o=>{let t=0;return orders[o][1].map(p=>{const s=t;t+=jobs[p];return[p,s,jobs[p]]})};
const fills={P1:'var(--blue)',P2:'var(--yel)',P3:'var(--grn)',P4:'var(--vio)'};
const gantt=o=>{const u=29,w=waits(o);let g=w.map(([p,s,d])=>`<rect x="${10+s*u}" y="8" width="${d*u}" height="48" fill="${fills[p]}" stroke="currentColor" stroke-width="1.5"/>`+T(10+(s+d/2)*u,38,p,`font-weight="600" ${mid}`)).join('');
 for(let i=0;i<=18;i++)g+=`<path d="M${10+i*u} 56v${w.some(x=>x[1]===i)||i===18?10:5}" stroke="currentColor"/>`+(w.some(x=>x[1]===i)||i===18?T(10+i*u,84,i,mid):'');
 return svg(545,110,w.map(([p,s,d])=>`${p} runs from ${s} to ${s+d}`).join('. '),`<g font-size="15">${g}${T(271,106,'CPU cycles',`font-size="14" ${mid}`)}</g>`)};
const signals=()=>{const A=[0,1,1,0,0,1,1,0],B=[0,0,1,1,0,1,0,0],F=A.map((a,i)=>a&B[i]),row=(y,n,v)=>{let p='';v.forEach((b,i)=>{const Y=y+(b?0:26);p+=(i?'V':`M70 `)+Y+`H${70+(i+1)*56}`});return T(8,y+19,n,'font-weight="600"')+`<path d="${p}" fill="none" stroke="${n==='A AND B'?'var(--acc)':'currentColor'}" stroke-width="2.5"/>`};
 let g='';for(let i=0;i<=8;i++)g+=`<path d="M${70+i*56} 6V150" stroke="var(--line)" stroke-dasharray="3 4"/>`;
 return svg(526,156,'Signals A, B and A AND B over eight steps. A is high in steps 2, 3, 6 and 7. B is high in steps 3, 4 and 6. The output is high in steps 3 and 6',`<g font-size="14">${g}${row(12,'A',A)}${row(62,'B',B)}${row(112,'A AND B',F).replace('x="8"','x="0" textLength="62"')}</g>`)};

/* Correlations, computed from the 1,599 red wines */
const names=['fixed acidity','citric acid','pH','alcohol','quality'],corr=[[1,.67,-.68,-.06,.12],[.67,1,-.54,.11,.23],[-.68,-.54,1,.21,-.06],[-.06,.11,.21,1,.48],[.12,.23,-.06,.48,1]];
const num=n=>n.toFixed(2).replace('-','−');
const heat=live=>`<div class="scroll"><table class="heat num"><thead><tr><td></td>${names.map(n=>`<th scope="col">${n}</th>`).join('')}</tr></thead><tbody>${corr.map((r,i)=>`<tr><th scope="row">${names[i]}</th>${r.map((v,j)=>`<td ${live?`data-c="${i},${j}"`:''} style="background:color-mix(in oklab,var(${v<0?'--c2':'--acc'}) ${Math.round(Math.abs(v)*48)}%,var(--bg))">${num(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/* Karnaugh map of F = A + B'D' + BC'D */
const gray=['00','01','11','10'],F=(r,c)=>{const[a,b]=gray[r],[x,d]=gray[c];return a==='1'||(b==='0'&&d==='0')||(b==='1'&&x==='0'&&d==='1')};
const terms=[['A','Two whole rows, eight 1s. Only A stays the same.'],['B′D′','The four corners touch when the map wraps around. B and D stay 0.'],['BC′D','Two 1s, one above the other. A changes, so it drops out.']];
const kmap=(on=[1,1,1])=>{const X=c=>104+c*56,Y=r=>58+r*46;let g=T(50,50,'AB','font-weight="600"')+T(216,16,'CD',`font-weight="600" ${mid}`);
 gray.forEach((v,i)=>g+=T(X(i)+28,46,v,mid)+T(66,Y(i)+28,v));
 for(let r=0;r<4;r++)for(let c=0;c<4;c++)g+=`<rect x="${X(c)}" y="${Y(r)}" width="56" height="46" fill="none" stroke="var(--line)"/>`+T(X(c)+28,Y(r)+29,F(r,c)?1:0,`${mid} ${F(r,c)?'font-weight="700"':'opacity=".55"'}`);
 const R=(x,y,w,h,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="none" stroke-width="3.5" ${s}/>`;
 if(on[0])g+=R(X(0)+5,Y(2)+5,214,82,'stroke="var(--acc)"');
 if(on[1])for(const[c,r]of[[0,0],[3,0],[0,3],[3,3]])g+=R(X(c)+11,Y(r)+10,34,27,'stroke="var(--c2)" stroke-dasharray="7 4"');
 if(on[2])g+=R(X(1)+9,Y(1)+6,38,80,'stroke="var(--st)" stroke-dasharray="2 4"');
 return svg(340,250,'Karnaugh map with eleven 1s. Group A covers the rows 11 and 10. Group B′D′ covers the four corners. Group BC′D covers column 01 in rows 01 and 11',`<g font-size="15">${g}</g>`)};

/* AlexNet */
const net=[['Input',227,3,'227 × 227 × 3','A colour picture: 227 by 227 points, with red, green and blue.'],['Conv 1',55,96,'55 × 55 × 96','96 filters of 11 × 11, moving 4 points at a time: (227 − 11) ÷ 4 + 1 = 55.'],['Pool',27,96,'27 × 27 × 96','Keeps the largest value nearby. Width and height halve. The channels stay.'],['Conv 2',27,256,'27 × 27 × 256','256 filters of 5 × 5, with padding 2, so the width stays 27.'],['Pool',13,256,'13 × 13 × 256','Halves the width and height again.'],['Conv 3, 4',13,384,'13 × 13 × 384','Two layers of 384 filters. The size does not change.'],['Conv 5',13,256,'13 × 13 × 256','256 filters. The size does not change.'],['Pool',6,256,'6 × 6 × 256','The last pooling: 6 × 6 × 256 = 9,216 numbers, laid out as one list.'],['Output',0,0,'1,000','Three fully connected layers end in 1,000 numbers, one for each class. Softmax turns them into probabilities.']];
const netFig=(on=-1)=>`<div class="net">${net.map((l,i)=>`<${on<0?'div':`button type="button" data-l="${i}" aria-pressed="${on===i}"`} class="layer"><i style="height:${l[1]?Math.round(14+Math.sqrt(l[1])*7.2):118}px;width:${l[2]?Math.round(6+Math.sqrt(l[2])*1.9):8}px"></i><b>${l[0]}</b><span>${l[1]?l[3].replace(/ × (\d+)$/,'<br>× $1'):l[3]+'<br>&nbsp;'}</span></${on<0?'div':'button'}>`).join('')}</div>`;

/* Dijkstra */
const pos=[[50,110],[170,45],[170,175],[330,45],[330,175],[450,110]],edges=[[0,1,2],[0,2,4],[1,2,1],[1,3,7],[2,4,3],[3,4,2],[4,5,5],[3,5,1]],I=Infinity;
const dsteps=(()=>{const d=[0,I,I,I,I,I],done=[],out=[{cur:-1,d:[...d],done:[],ch:[],t:'Node 0 is the start, so its distance is 0. We know nothing about the others yet.'}];
 while(done.length<6){const u=[0,1,2,3,4,5].filter(i=>!done.includes(i)).sort((a,b)=>d[a]-d[b])[0],ch=[],say=[];
  for(const[a,b,w]of edges){const v=a===u?b:b===u?a:-1;if(v<0||done.includes(v))continue;const n=d[u]+w;if(n<d[v]){say.push(`node ${v} is now ${d[u]} + ${w} = ${n}${d[v]<I?`, better than ${d[v]}`:''}`);d[v]=n;ch.push(v)}}
  done.push(u);out.push({cur:u,d:[...d],done:[...done],ch,t:`Visit node ${u}, at distance ${d[u]}.`+(say.length?' Through it, '+say.join(', and ')+'.':done.length===6?' Every node is visited, so we are done.':' It improves nothing.')})}
 return out})();
const inf=n=>n===I?'∞':n;
const graph=(s={cur:-1,d:[],done:[],ch:[]})=>{let g=edges.map(([a,b,w])=>{const[x,y]=pos[a],[X,Y]=pos[b],near=s.cur===a||s.cur===b,mx=(x+X)/2,my=(y+Y)/2;return`<path d="M${x} ${y}L${X} ${Y}" stroke="currentColor" stroke-width="${near?4:1.5}"/><circle cx="${mx}" cy="${my}" r="11" fill="var(--bg)"/>`+T(mx,my+5,w,mid)}).join('');
 pos.forEach(([x,y],i)=>{const dn=s.done.includes(i),c=i===s.cur;g+=`<circle cx="${x}" cy="${y}" r="20" fill="${c?'var(--yel)':dn?'var(--blue)':'var(--bg)'}" stroke="currentColor" stroke-width="${c?3.5:1.5}"/>`+T(x,y+5,i,`font-weight="600" ${mid}`);if(s.d.length)g+=T(x+(i===5?0:0),y<100||i===0||i===5?y-28:y+38,`${inf(s.d[i])}${dn?' ✓':''}`,`font-weight="700" fill-opacity="1" ${mid}`)});
 return svg(500,226,'Network of six nodes. Distances: '+edges.map(([a,b,w])=>`${a} to ${b} is ${w}`).join(', '),`<g font-size="15">${g}</g>`)};
const dijkstrarows=()=>dsteps.map(s=>`<tr><td>${s.cur<0?'start':s.cur}</td>${s.d.map((v,i)=>`<td>${s.ch.includes(i)?`<b>${inf(v)}</b>`:inf(v)}</td>`).join('')}</tr>`).join('');

/* Game table. show: any of 'L','R' (player 1 answers) and 'U','D' (player 2 answers) */
const pay={UL:[4,4],UR:[8,2],DL:[2,8],DR:[6,6]};
const game=(show='LRUD')=>{const c=k=>{const[a,b]=pay[k],o1=pay[(k[0]==='U'?'D':'U')+k[1]][0],o2=pay[k[0]+(k[1]==='L'?'R':'L')][1],u1=show.includes(k[1])&&a>o1,u2=show.includes(k[0])&&b>o2;return`<td class="${u1&&u2?'eq':''}"><span class="${u1?'br':''}">${a}</span>, <span class="${u2?'br':''}">${b}</span></td>`};
 return`<div class="scroll"><table class="game"><thead><tr><td></td><th scope="col">Player 2: Left</th><th scope="col">Player 2: Right</th></tr></thead><tbody><tr><th scope="row">Player 1: Up</th>${c('UL')}${c('UR')}</tr><tr><th scope="row">Player 1: Down</th>${c('DL')}${c('DR')}</tr></tbody></table></div>`};

/* TCP handshake */
const handshake=()=>{const m=[[60,110,'SYN, seq = x',1],[120,170,'SYN + ACK, seq = y, ack = x + 1',0],[180,230,'ACK, seq = x + 1, ack = y + 1',1]];
 return svg(520,262,'Host A sends SYN with sequence number x. Host B replies with SYN and ACK, sequence number y, acknowledging x plus 1. Host A sends ACK, acknowledging y plus 1',`<defs><marker id="mx" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs><g font-size="15">${T(70,22,'Host A',`font-weight="600" ${mid}`)}${T(450,22,'Host B',`font-weight="600" ${mid}`)}<path d="M70 34V254M450 34V254" stroke="currentColor" stroke-width="2"/>${m.map(([a,b,t,r])=>`<path d="M${r?72:448} ${a}L${r?446:74} ${b}" stroke="currentColor" stroke-width="2" marker-end="url(#mx)"/><text transform="translate(260 ${(a+b)/2-9}) rotate(${r?7.6:-7.6})" ${mid} fill="currentColor">${t}</text>`).join('')}</g>`)};

/* Half adder */
const adder=(a,b)=>{const live=a!==undefined,s=a^b,c=a&b,w=(d,v)=>`<path d="${d}" stroke="${live&&v?'var(--acc)':'currentColor'}" stroke-width="${live&&v?4.5:1.5}" fill="none"/>`,val=(x,y,v)=>live?T(x,y,v,'font-weight="700"'):'';
 return svg(460,180,live?`Half adder with A = ${a} and B = ${b}. Sum is ${s}, carry is ${c}`:'Half adder: inputs A and B go to an XOR gate giving the sum, and to an AND gate giving the carry',`<g>${w('M40 40H206M110 40V120H200',a)}${w('M40 70H206M80 70V150H200',b)}${w('M290 55H360',s)}${w('M280 135H360',c)}<g fill="var(--bg)" stroke="currentColor" stroke-width="1.5"><path d="M200 25Q225 55 200 85Q255 85 290 55Q255 25 200 25Z"/><path d="M191 25Q216 55 191 85" fill="none"/><path d="M200 105H245A30 30 0 0 1 245 165H200Z"/></g><circle cx="110" cy="40" r="4" fill="currentColor"/><circle cx="80" cy="70" r="4" fill="currentColor"/></g><g font-size="15">${T(6,45,'A')}${T(6,75,'B')}${val(22,45,a)}${val(22,75,b)}${T(368,60,'Sum')}${T(368,140,'Carry')}${val(420,60,s)}${val(420,140,c)}${T(228,60,'XOR')}${T(216,140,'AND')}</g>`)};

/* Sound wave above its spectrogram. wave: 325 heights */
const sound=(wave,spec,id='')=>`<div class="sound" ${id}><svg viewBox="0 0 650 96" preserveAspectRatio="none" role="img" aria-label="Sound wave of three vowels, each about half a second long"><path d="${wave.map((v,i)=>`M${i*2+1} ${(48-v*70).toFixed(1)}V${(48+v*70+.6).toFixed(1)}`).join('')}" stroke="var(--acc)" stroke-width="1.6"/></svg><img src="${spec}" width="650" height="180" alt="Spectrogram. In ah the two lowest dark bands are close together, near 700 and 1,100 hertz. In ee one is near 300 and the next near 2,300. In oo they are near 300 and 900"><div class="names">${['“ah”','“ee”','“oo”'].map((n,i)=>`<b style="left:${i*33.33+13.5}%">${n}</b>`).join('')}</div><em></em></div><p class="aside axis">Left to right: 2 seconds. Bottom to top of the spectrogram: 0 to 3,500 hertz.</p>`;

/* A form, drawn simply */
const screen=()=>{const n=(x,y,k)=>`<circle cx="${x}" cy="${y}" r="12" fill="var(--ink)"/><text x="${x}" y="${y+5}" ${mid} fill="var(--bg)" font-weight="700">${k}</text>`,box=(x,y,w,h,f='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${f}" stroke="currentColor" stroke-width="1.3"/>`;
 return svg(400,322,'Simplified form: search box, Create cluster heading, cluster type Standard, Jupyter Notebook ticked, Internal IP only not ticked, and a Create button',`${box(1,1,398,320,'var(--bg)')}<path d="M1 50H399" stroke="currentColor"/><g font-size="15">${box(44,12,220,28)}${T(54,31,'Dataproc')}${n(24,26,1)}${n(24,78,2)}${T(44,83,'Create cluster on Compute Engine','font-weight="700"')}${n(24,122,3)}${T(44,127,'Cluster type')}${box(160,107,220,30)}${T(170,127,'Standard')}${n(24,172,4)}${box(44,162,20,20,'var(--blue)')}<path d="M48 172l5 5 8-11" fill="none" stroke="currentColor" stroke-width="2.2"/>${T(76,177,'Jupyter Notebook')}${n(24,220,5)}${box(44,210,20,20)}${T(76,225,'Internal IP only')}${n(24,280,6)}${box(44,262,110,36,'var(--acc)')}<text x="99" y="285" ${mid} fill="var(--on)" font-weight="600">Create</text></g>`)};
return{tree,treeData,gantt,waits,orders,signals,heat,corr,names,num,kmap,terms,net,netFig,graph,dsteps,dijkstrarows,game,handshake,adder,sound,screen}})();
