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

/* Anything with Back, Next and Start again */
const steps=(el,n,draw)=>{let i=0;const bar=document.createElement('div');bar.className='row';bar.innerHTML='<button class="primary">Next step</button><button>Back</button><button>Start again</button><span class="aside"></span>';el.append(bar);const[a,b,c]=$$('button',bar);
  const go=k=>{i=k;draw(i);a.disabled=i===n-1;b.disabled=c.disabled=!i;$('span',bar).textContent=`Step ${i+1} of ${n}`};a.onclick=()=>go(i+1);b.onclick=()=>go(i-1);c.onclick=()=>go(0);go(0)};

/* Recursion, factorial(4) */
{const el=W('stack');el.innerHTML='<p class="readout" aria-live="polite"></p><div class="stack"></div>';const val=[24,6,2,1];
steps(el,7,k=>{const down=k<4,depth=down?k+1:7-k,fr=[];for(let j=0;j<depth;j++){const top=j===depth-1;fr.push(`<div class="frame ${top?(down?'top':'back'):''}"><b>factorial(${4-j})</b><span>${top?(down?(j===3?'base case: returns 1':'running'):`${4-j} × ${val[j+1]} = ${val[j]}`):`waits for factorial(${3-j})`}</span></div>`)}
  const t=down?(k===0?'<code>main</code> calls <code>factorial(4)</code>.':k<3?`It needs <code>factorial(${4-k})</code> first, so a new frame is added.`:'<code>factorial(1)</code> is the base case. Nothing more to wait for.'):k<6?`<code>factorial(${k-3})</code> returned ${val[7-k]} and its frame is gone. Now <code>factorial(${k-2})</code> can finish.`:'<code>factorial(3)</code> returned 6. The first call gives the answer, <b>24</b>.';
  say($('.readout',el),t);say($('.stack',el),fr.join(''))})}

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
}
