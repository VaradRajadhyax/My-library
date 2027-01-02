{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W=n=>$(`[data-w=${n}]`);
const say=(el,h)=>{el.innerHTML=h};

/* Which version is shown: for one block, or for all */
const setView=(b,v)=>{b.dataset.view=v;$$('.seg button',b).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===v))};
$$('.block').forEach(b=>$$('.seg button',b).forEach(x=>x.onclick=()=>{setView(b,x.dataset.v);$$('.bar .seg button').forEach(y=>y.setAttribute('aria-pressed',false))}));
$$('.bar .seg button').forEach(x=>x.onclick=()=>{
  const here=$$('.block').find(b=>b.getBoundingClientRect().bottom>130),top=here.getBoundingClientRect().top;
  $$('.block').forEach(b=>setView(b,x.dataset.v));$$('.bar .seg button').forEach(y=>y.setAttribute('aria-pressed',y===x));
  if(top<innerHeight)scrollBy(0,here.getBoundingClientRect().top-top)});

/* Graphs */
const wide=el=>Math.min(640,el.clientWidth||600);
const share=el=>{const w=wide(el),h=290,L=44,B=46,T=26,v=[35,40,45,50,55,60,65,50,25,20,15],st=(w-L-4)/11,y=p=>h-B-p/70*(h-B-T);
  el.innerHTML=`<svg viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="Cart A's share of customers at each stall. It rises from 35% at stall 0 to 65% at stall 0.6, is 50% at 0.7, and falls to 15% at stall 1"><g font-size="13" fill="currentColor">${[0,20,40,60].map(p=>`<path d="M${L} ${y(p)}H${w}" stroke="var(--line)"/><text x="${L-8}" y="${y(p)+4}" text-anchor="end">${p}%</text>`).join('')}${v.map((p,i)=>`<rect x="${L+i*st+3}" y="${y(p)}" width="${st-6}" height="${y(0)-y(p)}" fill="${i===6?'var(--acc)':'var(--mute)'}" opacity="${i===6?1:.55}"/><text x="${L+i*st+st/2}" y="${h-B+18}" text-anchor="middle">${i%10?'.'+i:i/10}</text>`).join('')}<text x="${L+6.5*st}" y="${y(65)-7}" text-anchor="middle" font-weight="600">65%</text><text x="${L+7.5*st+4}" y="${y(50)-7}" text-anchor="middle">B here</text><text x="${L+5.5*st}" y="${h-6}" text-anchor="middle">Where cart A stands (km)</text></g></svg>`};
const solve=(a,c1,c2)=>{let q=(a-2*c1+c2)/3,r=(a-2*c2+c1)/3;if(q<=0){q=0;r=(a-c2)/2}else if(r<=0){r=0;q=(a-c1)/2}return[q,r]};
const f1=n=>String(Math.round(n*10)/10);
const cournot=(el,c1,c2)=>{const w=Math.min(520,el.clientWidth||440),h=Math.min(w,400),L=46,B=46,T=12,R=14,x=q=>L+q/100*(w-L-R),y=q=>h-B-q/100*(h-B-T),[q,r]=solve(100,c1,c2);
  el.innerHTML=`<svg viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="Best response lines of two firms. They meet where firm 1 makes ${f1(q)} and firm 2 makes ${f1(r)}"><g font-size="13" fill="currentColor">${[0,20,40,60,80,100].map(t=>`<path d="M${x(t)} ${y(0)}V${y(100)}M${x(0)} ${y(t)}H${x(100)}" stroke="var(--line)"/><text x="${x(t)}" y="${y(0)+18}" text-anchor="middle">${t}</text>${t?`<text x="${L-8}" y="${y(t)+4}" text-anchor="end">${t}</text>`:''}`).join('')}<g fill="none" stroke-width="3"><path d="M${x(0)} ${y(100-c1)}L${x((100-c1)/2)} ${y(0)}" stroke="var(--acc)"/><path d="M${x(0)} ${y((100-c2)/2)}L${x(100-c2)} ${y(0)}" stroke="var(--c2)" stroke-dasharray="8 5"/></g><path d="M${x(0)} ${y(r)}H${x(q)}V${y(0)}" fill="none" stroke="currentColor" stroke-dasharray="2 4"/><circle cx="${x(q)}" cy="${y(r)}" r="7" stroke="var(--bg)" stroke-width="2"/><text x="${x(50)}" y="${y(94)}" fill="var(--acc)" font-weight="600">Firm 1’s best response</text><path d="M${x(40)} ${y(95.5)}H${x(48)}" stroke="var(--acc)" stroke-width="3"/><text x="${x(50)}" y="${y(84)}" fill="var(--c2)" font-weight="600">Firm 2’s best response</text><path d="M${x(38)} ${y(85.5)}H${x(48)}" stroke="var(--c2)" stroke-width="3" stroke-dasharray="8 5"/><text x="${x(50)}" y="${h-6}" text-anchor="middle">q₁, made by firm 1</text><text transform="translate(13 ${y(50)}) rotate(-90)" text-anchor="middle">q₂, made by firm 2</text></g></svg>`;return[q,r]};
const cw=W('cournot'),drawC=()=>{const a=+$('#c1').value,b=+$('#c2').value;$('#o1').textContent=a;$('#o2').textContent=b;
  const[q,r]=cournot($('.chart',cw),a,b),p=100-q-r;
  say($('.readout',cw),`Firm 1 makes <b>${f1(q)}</b>, firm 2 makes <b>${f1(r)}</b>, and the price is <b>${f1(p)}</b>.${q&&r?'':` Firm ${q?2:1}’s cost is too high to produce anything.`}`)};
$('#c1').oninput=$('#c2').oninput=drawC;
const drawAll=()=>{$$('[data-chart=share]').forEach(share);$$('[data-chart=cournot-still]').forEach(e=>cournot(e,10,10));drawC()};
const ro=new ResizeObserver(()=>requestAnimationFrame(drawAll));$$('.show').filter(e=>$('.chart',e)).forEach(e=>ro.observe(e));drawAll();

/* Flashcards */
{const cards=[['Pass by value','A function receives copies of its arguments'],['Stack frame','Memory for one function call. Gone when the function returns'],['Base case','The case that ends a recursion'],['Linker','Joins object files and libraries into one executable']];
const el=W('flash');let i=0,back=false,left=[0,1,2,3];
const draw=f=>{if(!left.length){el.innerHTML=`<p><b>All four known.</b></p><div class="row"><button data-a="again">Start again</button></div>`}
  else{const c=cards[left[i]];el.innerHTML=`<button class="card" data-a="flip"><span><small>${back?'Meaning':'Term'}, click to turn over</small>${c[+back]}</span></button><div class="row">${back?'<button data-a="know">I knew it</button><button data-a="next">Show it again later</button>':''}<span class="aside">${left.length} of 4 cards left</span></div>`}
  if(f)$('button',el)?.focus()};
el.onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;if(a==='flip')back=!back;if(a==='know'){left.splice(i,1);i%=left.length||1;back=false}if(a==='next'){i=(i+1)%left.length;back=false}if(a==='again'){left=[0,1,2,3];i=0;back=false}draw(true)};draw()}

/* Quick check */
{const el=W('check'),o=['4','3','It is not defined'],out=document.createElement('p');out.setAttribute('aria-live','polite');
o.forEach((t,i)=>{const b=document.createElement('button');b.className='opt';b.textContent=t;b.onclick=()=>{$$('.opt',el).forEach(x=>x.classList.remove('right','wrong'));b.classList.add(i===1?'right':'wrong');say(out,i===1?'<b>Correct.</b> The function changes its own copy. The caller’s <code>x</code> stays 3.':'<b>Not quite.</b> Ask yourself which <code>x</code> the function can reach. Try again.')};el.append(b)});el.append(out)}

/* Week quiz */
{const Q=[['What does the compiler need in order to check a function call?',['The function’s definition','The linker’s output','The function’s declaration'],2,'The declaration gives the name and types. The linker needs the definition later.'],['When does a function’s stack frame disappear?',['When the function returns','When the program ends','When <code>free</code> is called'],0,'A frame lasts as long as its call.'],['Why does endless recursion crash when <code>while (1)</code> does not?',['It uses the CPU more','Every call adds a stack frame','C does not allow recursion'],1,'The stack runs out of space. A plain loop uses no more memory.']];
const el=W('week');el.innerHTML=Q.map((q,i)=>`<fieldset><legend>${i+1}. ${q[0]}</legend>${q[1].map((t,j)=>`<label class="opt"><input type="radio" name="w${i}" id="w${i}-${j}" value="${j}"><span>${t}</span></label>`).join('')}<p class="why"></p></fieldset>`).join('')+'<div class="row"><button>Mark my answers</button><button type="reset">Clear</button><output aria-live="polite"></output></div>';
const clear=()=>{$$('.opt',el).forEach(x=>x.classList.remove('right','wrong'));$$('.why',el).forEach(x=>x.textContent='');$('output',el).textContent=''};
el.onsubmit=e=>{e.preventDefault();clear();let n=0,miss=0;Q.forEach((q,i)=>{const c=$(`input[name=w${i}]:checked`,el),f=$$('fieldset',el)[i];if(!c){miss++;return}const ok=+c.value===q[2];n+=ok;if(!ok)c.parentNode.classList.add('wrong');$$('.opt',f)[q[2]].classList.add('right');say($('.why',f),`<b>${ok?'Correct.':'Not quite.'}</b> ${q[3]}`)});
  $('output',el).textContent=`${n} of 3 correct.${miss?` ${miss} not answered yet.`:''}`};el.onreset=clear}

/* Fill in the blank */
{const el=W('blank');el.onsubmit=e=>{e.preventDefault();const a=$('#blank-a'),b=$('#blank-b'),x=a.value.replace(/\s/g,'')==='11101111',y=b.value.trim()==='9';[[a,x],[b,y]].forEach(([i,ok])=>i.className=i.value?(ok?'right':'wrong'):'');
  $('output',el).textContent=x&&y?'Both correct.':!a.value&&!b.value?'Type your answers first.':[!x&&'First: invert the bits of 0001 0001, then add 1.',!y&&'Second: counting starts at 0.'].filter(Boolean).join(' ')}}

/* Match the pairs */
{const P=[['<code>while</code>','May run zero times'],['<code>do … while</code>','Runs at least once'],['<code>break</code>','Leaves the loop'],['<code>continue</code>','Goes to the next round']],ord=[3,0,1,2],el=W('match'),box=$('.match',el),out=$('output',el);let pick=null,n=0;
const start=()=>{pick=null;n=0;out.textContent='';box.innerHTML=P.map((p,i)=>`<button data-l="${i}" aria-pressed="false">${p[0]}</button><button data-r="${ord[i]}">${P[ord[i]][1]}</button>`).join('')};
box.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.l){$$('[data-l]',box).forEach(x=>x.setAttribute('aria-pressed',x===b));pick=b;out.textContent='';return}
  if(!pick){out.textContent='Choose a statement on the left first.';return}
  if(pick.dataset.l===b.dataset.r){const t='('+'ABCD'[n++]+') ';[pick,b].forEach(x=>{x.classList.add('right');x.disabled=true;x.setAttribute('aria-pressed',false);x.prepend(t)});pick=null;out.textContent=n===4?'All four matched.':'Correct.'}else out.textContent='Not that one. Try another meaning.'};
$('[data-reset]',el).onclick=start;start()}

/* Put in order */
{const S=['Find the largest power of 2 that fits, and write 1','Subtract it from the number','Try the next lower power: 1 if it fits, 0 if not','Repeat down to the last place, 2⁰'],el=W('order'),ol=$('.order',el),out=$('output',el);let o=[1,3,0,2];
const draw=()=>{ol.innerHTML=o.map((s,i)=>`<li><span>${S[s]}</span><button data-i="${i}" data-d="-1" aria-label="Move up"${i?'':' disabled'}>↑</button><button data-i="${i}" data-d="1" aria-label="Move down"${i<3?'':' disabled'}>↓</button></li>`).join('')};
ol.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,d=+b.dataset.d,s=o[i];[o[i],o[i+d]]=[o[i+d],o[i]];draw();out.textContent='';const l=ol.children[i+d];($(`[data-d="${d}"]:not(:disabled)`,l)||$('button:not(:disabled)',l)).focus()};
$('[data-check]',el).onclick=()=>{const n=o.filter((s,i)=>s===i).length;[...ol.children].forEach((l,i)=>l.className=o[i]===i?'right':'wrong');out.textContent=n===4?'Correct order.':`${n} of 4 in the right place.`};draw()}

/* Anything with Back, Next and Start again. With play, it also runs by itself */
const steps=(el,n,draw,play)=>{let i=0,timer=0;const bar=document.createElement('div');bar.className='row';bar.innerHTML='<button class="primary">Next step</button><button>Back</button><button>Start again</button><span class="aside"></span>';el.append(bar);const[a,b,c]=$$('button',bar);
  let P,speed;if(play){const r=document.createElement('div');r.className='row';r.innerHTML='<button class="primary" data-play>Play</button><label class="speed">Speed <select><option value="3000">Slow</option><option value="1700" selected>Normal</option><option value="800">Fast</option></select></label>';bar.before(r);P=$('button',r);speed=$('select',r);a.classList.remove('primary');
    P.onclick=()=>{if(timer)return stop();if(i===n-1)go(0);P.textContent='Pause';tick()};speed.onchange=()=>{if(timer){clearTimeout(timer);tick()}}}
  const stop=()=>{clearTimeout(timer);timer=0;if(P)P.textContent=i===n-1?'Play again':'Play'},tick=()=>{timer=setTimeout(()=>{if(!el.offsetParent)return stop();go(i+1);i===n-1?stop():tick()},+speed.value)};
  const go=k=>{i=k;draw(i);a.disabled=i===n-1;b.disabled=c.disabled=!i;$('span',bar).textContent=`Step ${i+1} of ${n}`};a.onclick=()=>{go(Math.min(n-1,i+1));stop()};b.onclick=()=>{go(Math.max(0,i-1));stop()};c.onclick=()=>{go(0);stop()};go(0)};

/* Recursion, factorial(4) */
{const el=W('stack');el.innerHTML='<p class="readout" aria-live="polite"></p><div class="stack"></div>';const val=[24,6,2,1];
steps(el,7,k=>{const down=k<4,depth=down?k+1:7-k,fr=[];for(let j=0;j<depth;j++){const top=j===depth-1;fr.push(`<div class="frame ${top?(down?'top':'back'):''}"><b>factorial(${4-j})</b><span>${top?(down?(j===3?'base case: returns 1':'running'):`${4-j} × ${val[j+1]} = ${val[j]}`):`waits for factorial(${3-j})`}</span></div>`)}
  const t=down?(k===0?'<code>main</code> calls <code>factorial(4)</code>.':k<3?`It needs <code>factorial(${4-k})</code> first, so a new frame is added.`:'<code>factorial(1)</code> is the base case. Nothing more to wait for.'):k<6?`<code>factorial(${k-3})</code> returned ${val[7-k]} and its frame is gone. Now <code>factorial(${k-2})</code> can finish.`:'<code>factorial(3)</code> returned 6. The first call gives the answer, <b>24</b>.';
  say($('.readout',el),t);say($('.stack',el),fr.join(''))},true)}

/* Code tracer */
{const el=W('trace'),src=$('#code .web pre code').innerHTML.split('\n'),M=[3,8,2,5],T=[[3,,,'The array gets its four values.'],[4,,0,'<b>sum</b> starts at 0.']];let s=0;
for(let i=0;i<=4;i++){T.push([5,i,s,i<4?`Is ${i} &lt; 4? Yes, so the body runs.`:'Is 4 &lt; 4? No, so the loop ends.']);if(i<4){s+=M[i];T.push([6,i,s,`${s-M[i]} + ${M[i]} = ${s}`])}}T.push([8,,s,'Prints <b>Sum = 18</b>.']);
el.innerHTML='<div class="tracer"><pre></pre><div><div class="cells"></div><table class="num"><tbody></tbody></table><p class="readout" aria-live="polite"></p></div></div>';
steps(el,T.length,k=>{const[l,i,v,t]=T[k];say($('pre',el),src.map((x,j)=>`<div class="${j===l?'now':''}">${x||' '}</div>`).join(''));say($('.cells',el),M.map((m,j)=>`<span class="${j===i&&l===6?'hit':''}">${m}</span>`).join(''));say($('tbody',el),`<tr><th>i</th><td>${i??'not in use'}</td></tr><tr><th>sum</th><td>${v??'not set yet'}</td></tr>`);say($('.readout',el),t)})}

/* Calculator */
{const el=W('calc'),I=['c','i','j'].map(k=>$('#calc-'+k)),draw=()=>{const[C,i,j]=I.map(x=>x.value===''?NaN:+x.value),r=$('.readout',el),g=$('.grid',el);
  if(![C,i,j].every(Number.isInteger)||C<1||C>8||i<0||i>3||j<0){g.innerHTML='';r.textContent='Use whole numbers: C from 1 to 8, i from 0 to 3, j from 0.';return}
  if(j>=C){g.innerHTML='';r.textContent=`With ${C} column${C>1?'s':''}, the last column is ${C-1}.`;return}
  const p=i*C+j;say(r,`${i} × ${C} + ${j} = position <b>${p}</b>, which is ${p} × 4 = <b>${p*4}</b> bytes from the start.`);g.style.gridTemplateColumns=`repeat(${C},1fr)`;g.innerHTML=Array.from({length:C*4},(_,n)=>`<span class="${n===p?'hit':n<p?'skip':''}">${n}</span>`).join('')};
I.forEach(x=>x.oninput=draw);draw()}

/* Copy button */
{const el=W('copy'),pre=$('pre',el),d=document.createElement('div');d.className='copy';pre.before(d);d.append(pre);const b=document.createElement('button');b.textContent='Copy';d.append(b);b.onclick=async()=>{try{await navigator.clipboard.writeText(pre.textContent.trim());b.textContent='Copied'}catch{getSelection().selectAllChildren(pre);b.textContent='Press Ctrl+C'}setTimeout(()=>b.textContent='Copy',2000)}}

/* Tabs */
{const V=[['No brackets','x * x','20.0 / 2 + 3 * 2 + 3','19','Wrong. It should be 0.8.'],['Around x','(x) * (x)','20.0 / (2 + 3) * (2 + 3)','20','Wrong. It should be 0.8.'],['Around everything','((x) * (x))','20.0 / ((2 + 3) * (2 + 3))','0.8','Right.']],el=W('tabs');
el.innerHTML=`<div role="tablist" aria-label="Versions of SQR">${V.map((v,i)=>`<button role="tab" id="tab${i}" aria-controls="tp">${v[0]}</button>`).join('')}</div><div role="tabpanel" id="tp"></div>`;const t=$$('[role=tab]',el);
const go=(i,f)=>{const v=V[i];t.forEach((x,j)=>{x.setAttribute('aria-selected',i===j);x.tabIndex=i===j?0:-1});$('#tp').setAttribute('aria-labelledby','tab'+i);say($('#tp'),`<pre><code>#define SQR(x) ${v[1]}</code></pre><p style="margin-top:12px"><code>20.0 / SQR(2 + 3)</code> becomes <code>${v[2]}</code></p><p>Result: <b>${v[3]}</b>. ${v[4]}</p>`);if(f)t[i].focus()};
t.forEach((x,i)=>{x.onclick=()=>go(i);x.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:2}[e.key];if(d){e.preventDefault();go((i+d)%3,true)}}});go(0)}

/* Zoom */
{const el=W('zoom'),d=$('dialog',el);$('.zoomer',el).onclick=()=>d.showModal();$('[data-close]',d).onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}}

/* Sound */
{const F=[[250,'1 cycle'],[1000,'4 cycles'],[4000,'16 cycles']],wave=(f,c)=>{let p='';for(let x=0;x<=300;x++)p+=(x?'L':'M')+x+' '+(35-28*Math.sin(x/300*f*.004*2*Math.PI)).toFixed(1);return`<svg viewBox="0 0 300 70" role="img" aria-label="${f} hertz: ${c} in 4 milliseconds"><path d="M0 35H300" stroke="var(--line)"/><path d="${p}" fill="none" stroke="var(--acc)" stroke-width="2"/></svg>`};let ctx;
$$('.tones').forEach(t=>{const still=t.classList.contains('still');t.innerHTML=F.map(([f,c])=>`<div>${still?`<b>${f.toLocaleString('en')} Hz</b>`:`<button data-f="${f}">Play ${f.toLocaleString('en')} Hz</button>`}${wave(f,c)}<span class="aside">${c} in 4 ms</span></div>`).join('');
t.onclick=e=>{const f=+e.target.dataset.f;if(!f)return;ctx??=new AudioContext();ctx.resume();const o=ctx.createOscillator(),g=ctx.createGain(),n=ctx.currentTime;o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.12,n+.03);g.gain.setValueAtTime(.12,n+.95);g.gain.linearRampToValueAtTime(0,n+1);o.connect(g).connect(ctx.destination);o.start(n);o.stop(n+1)}})}

/* ---- Extra blocks ---- */
const radio=(el,names,on)=>{const r=document.createElement('div');r.className='row picks';r.innerHTML=names.map(n=>`<button aria-pressed="false">${n}</button>`).join('');el.append(r);const b=$$('button',r),go=i=>{b.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));on(i)};b.forEach((x,i)=>x.onclick=()=>go(i));return go};
const add=(el,tag,cls,live)=>{const d=document.createElement(tag);d.className=cls;if(live)d.setAttribute('aria-live','polite');el.append(d);return d};

/* Practice problem */
{const el=W('practice'),H=['Independent means you can multiply the probabilities.','The three cases add up to 1, so find “neither” and “both” first.','For the standard deviation, find the expected value of the square, then subtract the square of 180.'],b=$('[data-hint]',el),s=$('[data-sol]',el);let n=0;
b.onclick=()=>{const p=document.createElement('p');p.innerHTML=`<b>Hint ${n+1}.</b> ${H[n++]}`;$('.hints',el).append(p);b.textContent='Show another hint';b.disabled=n===H.length};
s.onclick=()=>{const o=$('.sol',el);o.hidden=!o.hidden;s.setAttribute('aria-expanded',!o.hidden);s.textContent=o.hidden?'Show the solution':'Hide the solution'}}

/* Tree */
{const el=W('tree'),open=[0,0,0],f=add(el,'div','fig'),row=add(el,'div','row'),out=add(el,'p','readout',1);row.innerHTML=['A','B','C'].map(x=>`<button aria-pressed="false">Open move ${x}</button>`).join('')+'<button>Close all</button>';const b=$$('button',row);
const draw=i=>{f.innerHTML=FIG.tree(open);b.slice(0,3).forEach((x,j)=>{x.setAttribute('aria-pressed',!!open[j]);x.textContent=`${open[j]?'Close':'Open'} move ${'ABC'[j]}`});const all=open.every(Boolean);say(out,all?'Max picks the largest of 4, 2 and 3. So Max plays <b>A</b>, worth 4.':i>=0&&open[i]?`After move ${'ABC'[i]}, Min picks the smallest: <b>${Math.min(...FIG.treeData[i])}</b>.`:'Min moves after Max. Open each move to see what Min would leave.')};
b.forEach((x,i)=>x.onclick=()=>{if(i===3)open.fill(0);else open[i]^=1;draw(i)});draw()}

/* Time chart */
{const el=W('gantt'),go=radio(el,FIG.orders.map(o=>o[0]),i=>{f.innerHTML=FIG.gantt(i);const w=FIG.waits(i).map(x=>x[1]);say(out,`Waits: ${w.join(' + ')} = ${w.reduce((a,b)=>a+b)}, divided by 4 jobs. Average wait: <b>${w.reduce((a,b)=>a+b)/4}</b> cycles.`)}),f=add(el,'div','fig after'),out=add(el,'p','readout',1);go(0);
add(el,'p','aside').textContent='“Shortest first” is our addition. The first two orders are the lecture’s.'}

/* Heat map */
{const el=W('heat');el.innerHTML=FIG.heat(true);const out=add(el,'p','readout',1),show=k=>{const[i,j]=k.split(',').map(Number),v=FIG.corr[i][j],a=Math.abs(v);$$('[data-c]',el).forEach(c=>c.classList.toggle('hit',c.dataset.c===k));say(out,i===j?`<b>${FIG.names[i]}</b> with itself is always 1.`:`<b>${FIG.names[i]}</b> and <b>${FIG.names[j]}</b>: ${FIG.num(v)}. ${a<.15?'Almost no link.':v>0?`They tend to rise together${a<.4?', but weakly':''}.`:`When one rises, the other tends to fall${a<.4?', but weakly':''}.`}`)};
const cells=$$('[data-c]',el);cells.forEach((c,n)=>{c.tabIndex=n===2?0:-1;c.onmouseenter=c.onfocus=c.onclick=()=>show(c.dataset.c);c.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1,ArrowDown:5,ArrowUp:-5}[e.key],t=cells[n+d];if(!d)return;e.preventDefault();if(!t||Math.abs(d)===1&&(n/5|0)!==((n+d)/5|0))return;c.tabIndex=-1;t.tabIndex=0;t.focus()}});show('0,2');
add(el,'p','aside').textContent='Point at a cell, or move with the arrow keys. Blue is positive, orange is negative. 1,599 red wines.'}
{const el=W('kmap'),f=add(el,'div','fig'),go=radio(el,[...FIG.terms.map(t=>t[0]),'All groups'],i=>{f.innerHTML=FIG.kmap(i===3?[1,1,1]:[0,1,2].map(j=>j===i));say(out,i===3?'F = <b>A + B′D′ + BC′D</b>. Eleven 1s became three short terms.':`<b>${FIG.terms[i][0]}</b>: ${FIG.terms[i][1]}`)}),out=add(el,'p','readout',1);go(3)}

/* Network diagram */
{const el=W('net'),f=add(el,'div','scroll'),out=add(el,'p','readout',1),draw=i=>{const l=FIG.net[i];$$('button',f).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));say(out,`<b>${l[0]}</b>, ${l[3]}. ${l[4]}`)};f.innerHTML=FIG.netFig(1);f.onclick=e=>{const b=e.target.closest('button');if(b)draw(+b.dataset.l)};draw(1);add(el,'p','aside').textContent='Choose a layer. Each bar’s height follows the picture’s width, and its thickness follows the number of channels.'}

/* Before and after */
{const el=W('ba');el.innerHTML=`<div class="ba"><img src="${MEDIA.noisy}" width="360" height="225" alt="A drawing of a sailing boat covered in black and white specks"><img class="top" width="360" height="225" alt=""><i></i></div><label class="slide">Drag to compare<input type="range" min="0" max="100" value="50"></label>`;const top=$('.top',el),r=$('input',el),d=()=>{top.style.clipPath=`inset(0 0 0 ${r.value}%)`;$('i',el).style.left=r.value+'%';r.setAttribute('aria-valuetext',`${r.value}% before, ${100-r.value}% after`)};r.oninput=d;
const out=document.createElement('p'),go=radio(el,['Median filter','Gaussian filter'],i=>{top.src=i?MEDIA.gauss:MEDIA.median;top.alt=i?'After the Gaussian filter, the specks are smeared into grey spots':'After the median filter, almost all specks are gone and the edges are sharp';out.innerHTML=i?'<b>Gaussian, 3 × 3.</b> It averages the specks into their neighbours, so they smear.':'<b>Median, 3 × 3.</b> It takes the middle value of nine, so a lone black or white speck is never chosen.'});out.className='readout';out.setAttribute('aria-live','polite');el.append(out);go(0);d()}

/* Dijkstra */
{const el=W('dijkstra'),f=add(el,'div','fig'),out=add(el,'p','readout tall',1);steps(el,FIG.dsteps.length,k=>{f.innerHTML=FIG.graph(FIG.dsteps[k]);say(out,FIG.dsteps[k].t)},true);add(el,'p','aside').textContent='The number beside each node is its best distance so far. Yellow: being visited. Blue with ✓: finished.'}

/* Game table */
{const el=W('game'),f=add(el,'div','fig'),row=add(el,'div','row'),out=add(el,'p','readout tall',1),K='LRUD',N=['If 2 plays Left','If 2 plays Right','If 1 plays Up','If 1 plays Down'],S=['Player 1 compares 4 and 2, so <b>Up</b> is best.','Player 1 compares 8 and 6, so <b>Up</b> is best.','Player 2 compares 4 and 2, so <b>Left</b> is best.','Player 2 compares 8 and 6, so <b>Left</b> is best.'];let on='';
row.innerHTML=N.map(n=>`<button aria-pressed="false">${n}</button>`).join('');const draw=i=>{f.innerHTML=FIG.game(on);$$('button',row).forEach((b,j)=>b.setAttribute('aria-pressed',on.includes(K[j])));say(out,on.length===4?'Only <b>(Up, Left)</b> has both numbers underlined, so it is the Nash equilibrium. Yet both would get more at (Down, Right).':i>=0&&on.includes(K[i])?S[i]:'Find the best response to each choice. Player 1 picks the row and gets the first number.')};
$$('button',row).forEach((b,i)=>b.onclick=()=>{on=on.includes(K[i])?on.replace(K[i],''):on+K[i];draw(i)});draw()}

/* Circuit */
{const el=W('circuit'),v=[1,0],row=add(el,'div','row'),two=add(el,'div','two after');row.innerHTML='<button role="switch"></button><button role="switch"></button>';two.innerHTML='<figure></figure><table class="num"><thead><tr><th>A</th><th>B</th><th>Sum</th><th>Carry</th></tr></thead><tbody></tbody></table>';const out=add(el,'p','readout',1);
const draw=()=>{const[a,b]=v;$$('button',row).forEach((x,i)=>{x.setAttribute('aria-checked',!!v[i]);x.textContent=`Input ${'AB'[i]}: ${v[i]}`});$('figure',two).innerHTML=FIG.adder(a,b);$('tbody',two).innerHTML=[0,1,2,3].map(n=>{const p=n>>1,q=n&1;return`<tr class="${p===a&&q===b?'now':''}"><td>${p}</td><td>${q}</td><td>${p^q}</td><td>${p&q}</td></tr>`}).join('');say(out,`${a} + ${b} = ${a+b}, which is <b>${a&b}${a^b}</b> in binary: carry ${a&b}, sum ${a^b}.`)};
$$('button',row).forEach((x,i)=>x.onclick=()=>{v[i]^=1;draw()});draw()}

/* Listen and look */
{const el=W('listen');el.innerHTML=`<div class="row"><button class="primary">Play</button></div>${FIG.sound(MEDIA.wave,MEDIA.spec)}<label class="slide">Position<input type="range" min="0" max="195" value="0"></label>`;const b=$('button',el),r=$('input',el),line=$('em',el),D=1.95;let ctx,buf,src,t0=0,at=0,raf;
const mark=t=>{at=t;line.style.left=t/D*100+'%';r.value=t*100;r.setAttribute('aria-valuetext',`${t.toFixed(1)} seconds, ${['ah','ee','oo'][Math.min(2,t/.65|0)]}`)},stop=()=>{if(src){src.onended=null;try{src.stop()}catch{}}src=null;cancelAnimationFrame(raf);b.textContent='Play'};
const run=()=>{if(!el.offsetParent)return stop();const t=ctx.currentTime-t0;if(t>=D){stop();mark(0);return}mark(Math.max(0,t));raf=requestAnimationFrame(run)};
const play=async()=>{ctx??=new AudioContext();await ctx.resume();if(!buf){const s=atob(MEDIA.sound.split(',')[1]),u=Uint8Array.from(s,c=>c.charCodeAt(0));buf=await ctx.decodeAudioData(u.buffer)}stop();src=ctx.createBufferSource();src.buffer=buf;src.connect(ctx.destination);src.start(0,at);t0=ctx.currentTime-at;b.textContent='Pause';run()};
b.onclick=()=>src?stop():play();r.oninput=()=>{const p=!!src;stop();mark(Math.min(+r.value/100,D-.01));if(p)play()};mark(0);
const p=add(el,'p','');p.innerHTML='The dark bands are the mouth’s resonances. They sit at different heights in each vowel, and that is how we tell vowels apart.';add(el,'p','aside').textContent='Made by a computer: a buzz, like the vocal cords, passed through three resonances, like the mouth.'}

/* Reflection, kept in this browser only */
{const el=W('reflect'),t=$('textarea',el),k='my-library-sample-reflection';try{t.value=localStorage.getItem(k)||''}catch{}t.oninput=()=>{try{localStorage.setItem(k,t.value);$('.aside',el).textContent='Saved only in this browser. Nobody else can see it.'}catch{$('.aside',el).textContent='This browser does not let the page save your answer.'}}}
}
