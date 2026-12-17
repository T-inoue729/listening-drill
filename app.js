const $=s=>document.querySelector(s),KEY='listen-drill-v1',app=$('#app');
let st={};try{st=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
st.cfg=Object.assign({real:0,hid:0,rate:.9,gr:5},st.cfg||{});st.miss=st.miss||{};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}},sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const G={5:{name:'Lv1 入門',data:DATA5,modes:[
  ['①応答を選ぶ','会話の最後の発言への返事を3つから選ぶ','a'],
  ['②会話の内容一致','会話と質問を聞いて、4つから選ぶ','b'],
  ['③イラスト問題','絵に合う英文を3つから選ぶ','i'],
  ['④聞き取り穴うめ','文を聞いて、空所に入る語を4つから選ぶ','d']]},
 4:{name:'Lv2 基礎',data:DATA4,modes:[
  ['①応答を選ぶ','会話の最後の発言への返事を3つから選ぶ','a'],
  ['②会話の内容一致','会話と質問を聞いて、4つから選ぶ','b'],
  ['③文章の内容一致','文章と質問を聞いて、4つから選ぶ','c'],
  ['④聞き取り穴うめ','文を聞いて、空所に入る語を4つから選ぶ','d']]},
 3:{name:'Lv3 標準',data:DATA3,modes:[
  ['①応答を選ぶ','会話の最後の発言への返事を3つから選ぶ','a'],
  ['②会話の内容一致','会話と質問を聞いて、4つから選ぶ','b'],
  ['③文章の内容一致','文章と質問を聞いて、4つから選ぶ','c'],
  ['④聞き取り穴うめ','文を聞いて、空所に入る語を4つから選ぶ','d']]},
 2:{name:'Lv4 応用',data:DATA2,modes:[
  ['①会話の内容一致','会話と質問を聞いて、4つから選ぶ','b'],
  ['②文章の内容一致','文章と質問を聞いて、4つから選ぶ','c'],
  ['③聞き取り穴うめ','文を聞いて、空所に入る語を4つから選ぶ','d']]},
 1:{name:'Lv5 発展',data:DATA1,modes:[
  ['①会話の内容一致','会話と質問を聞いて、4つから選ぶ','b'],
  ['②文章の内容一致','文章と質問を聞いて、4つから選ぶ','c'],
  ['③聞き取り穴うめ','文を聞いて、空所に入る語・熟語を4つから選ぶ','d']]},
 9:{name:'Lv6 上級',data:DATA9,modes:[
  ['①会話の内容一致','会話と質問を聞いて、4つから選ぶ','b'],
  ['②文章の内容一致','文章と質問を聞いて、4つから選ぶ','c'],
  ['③聞き取り穴うめ','文を聞いて、空所に入る語・熟語を4つから選ぶ','d']]}};
const wrong=(d,pick,o)=>{const w=(typeof W!=='undefined'&&W[d.id])||[];if(!w.length)return'';
 return`<div class="exp wr"><b>ほかの選択肢が違う理由</b>${o.filter(k=>k!==d.a).map(k=>{const r=w[k<d.a?k:k-1];return r?`<p class="${k===pick?'me':''}"><b>${k===pick?'あなたの答え → ':''}× ${d.c[k]}</b><br>${r}</p>`:''}).join('')}</div>`};
const NAME={a:'応答',b:'会話の内容',c:'文章の内容',i:'イラスト',d:'聞き取り'};
const tts='speechSynthesis'in window;
function vfor(g){const v=tts?speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang)):[],us=v.filter(x=>/en[-_]US/i.test(x.lang)),p=us.length?us:v;
 const f=/female|samantha|zira|aria|jenny|karen|allison|ava|google us english/i,m=/^(?!.*female).*(male|david|mark|daniel|alex|guy|fred|tom)/i;
 return(g==='M'?p.find(x=>m.test(x.name)):p.find(x=>f.test(x.name)))||p[0]}
let token=0;
function say(lines,rate){const my=++token;return new Promise(res=>{if(!tts||!lines.length)return res();speechSynthesis.cancel();let i=0;
 const next=()=>{if(my!==token||i>=lines.length)return res();const[g,t]=lines[i++],u=new SpeechSynthesisUtterance(t);u.lang='en-US';const v=vfor(g);if(v)u.voice=v;u.rate=rate;u.pitch=g==='M'?.8:g==='F'?1.15:1;u.onend=()=>setTimeout(next,g==='N'?600:380);u.onerror=()=>res();speechSynthesis.speak(u)};next()})}
const stop=()=>{token++;tts&&speechSynthesis.cancel()};
const NUM=['One.','Two.','Three.','Four.'];
/* 1回目の放送（選択肢の前）と，選択肢の読み上げ */
const body=d=>d.t==='a'?d.s:d.t==='b'?[...d.s,['N',d.q]]:d.t==='c'?[['N',d.s],['N',d.q]]:d.t==='d'?[['N',d.s]]:[];
const opts=(d,o)=>(d.t==='a'||d.t==='i')?o.map((x,i)=>['N',NUM[i]+' '+d.c[x]]):[];
const THINK={a:'会話を聞いたら、まず自分で「どう返事するか」を考えよう',b:'聞いたら、質問の答えを自分で考えよう',c:'聞いたら、質問の答えを自分で考えよう',d:'聞いたら、空所に入る語を自分で考えよう',i:'絵を見て、英語でどう言うか考えよう'};
const ask={a:'会話を聞いて、最後の発言への返事を選びましょう。',b:'会話と質問を聞いて、答えを選びましょう。',c:'文章と質問を聞いて、答えを選びましょう。',i:'絵を見て、ふさわしい英文を選びましょう。',d:'文を聞いて、空所に入る語を選びましょう。'};
const ST=(g,t)=>'s'+g+t;
function home(){stop();const c=st.cfg,g=G[c.gr],nm=g.data.filter(d=>st.miss[d.id]).length;
 app.innerHTML=`<h1>英語リスニングドリル<small>聞いて、考えてから、選択肢を見る</small></h1>${tts?'':'<p class="exp b">この端末は音声合成に未対応です。別のブラウザで開いてください。</p>'}<p class="note">音声は、お使いの端末の読み上げ機能で再生されます。fifteen と fifty のような聞き分けは、端末によって聞き取りにくいことがあります。不安なときは、本物の英語音声にも触れておきましょう。</p>
 <div class="tabs">${[5,4,3,2,1,9].map(n=>`<button class="tab" data-g="${n}" aria-pressed="${c.gr===n}">${G[n].name}<br><small>${G[n].data.length}問</small></button>`).join('')}</div>
 <div class="set"><label><input type="checkbox" id="real" ${c.real?'checked':''}> 本番モード（放送は2回まで）</label><label><input type="checkbox" id="hid" ${c.hid?'checked':''}> 選択肢の文字を隠す（応答・イラスト）</label><br>速度 <select id="rate">${[.7,.8,.9,1,1.1,1.2,1.3,1.4,1.5].map(r=>`<option ${r==c.rate?'selected':''}>${r}</option>`).join('')}</select>　<a href="#" id="tst">音声テスト</a></div>
 <div class="menu">${g.modes.map((m,i)=>{const s=st[ST(c.gr,m[2])]||{ok:0,ng:0},t=s.ok+s.ng;return`<button class="card" data-m="${m[2]}"><b>${m[0]}</b><span>${m[1]}</span><em>${t?`正答率 ${Math.round(100*s.ok/t)}%（${t}問）`:'未挑戦'}</em></button>`}).join('')}
 <button class="card" id="rv" ${nm?'':'disabled'}><b>⑤間違えた問題の復習</b><span>間違えた問題だけを出題（正解すると消えます）</span><em>${nm?'復習待ち：'+nm+'問':'復習する問題はありません'}</em></button></div><p class="foot"><a href="#" id="rs">${g.name}の記録をリセット</a>　<a href="#" id="ex">記録を書き出す</a>　<a href="#" id="im">記録を読み込む</a></p><div id="bk" hidden><p id="bkh" class="note"></p><textarea id="bkt" rows="4"></textarea><div class="row"><button class="card" id="bkok"></button><button class="card" id="bkx">閉じる</button></div><p id="bkm" aria-live="polite"></p></div>`;
 backup();
 const cf=()=>{c.real=+$('#real').checked;c.hid=+$('#hid').checked;c.rate=+$('#rate').value;save()};
 ['real','hid','rate'].forEach(i=>$('#'+i).onchange=cf);
 app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{c.gr=+b.dataset.g;save();home()});
 $('#tst').onclick=e=>{e.preventDefault();say([['F','Hello. This is a sound check.'],['M','Can you hear me clearly?']],c.rate)};
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>quiz(b.dataset.m));$('#rv').onclick=()=>quiz('r');
 $('#rs').onclick=e=>{e.preventDefault();if(confirm(g.name+'の記録を消しますか？（他のレベルの記録は消えません）')){g.data.forEach(d=>delete st.miss[d.id]);Object.keys(st).filter(k=>k.startsWith('s'+c.gr)).forEach(k=>delete st[k]);save();home()}};
}
function backup(){
 const enc=o=>{const u=new TextEncoder().encode(JSON.stringify(o));let s='';u.forEach(c=>s+=String.fromCharCode(c));return btoa(s)};
 const dec=t=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s+/g,'')),c=>c.charCodeAt(0))));
 let mode='';const open=m=>{mode=m;$('#bk').hidden=false;$('#bkm').textContent='';const t=$('#bkt');
  if(m==='ex'){$('#bkh').textContent='この文字列を全部コピーして、メモなどに保存してください。';t.value=enc({app:'listen-drill',v:1,st:{miss:st.miss,...Object.fromEntries(Object.entries(st).filter(([k])=>/^s\d/.test(k)))}});t.readOnly=true;$('#bkok').textContent='コピーする'}
  else{$('#bkh').textContent='書き出した文字列を貼り付けて「読み込む」を押してください。';t.value='';t.readOnly=false;$('#bkok').textContent='読み込む'}};
 $('#ex').onclick=e=>{e.preventDefault();open('ex')};$('#im').onclick=e=>{e.preventDefault();open('im')};$('#bkx').onclick=()=>{$('#bk').hidden=true};
 $('#bkok').onclick=async()=>{
  if(mode==='ex'){try{await navigator.clipboard.writeText($('#bkt').value);$('#bkm').textContent='コピーしました'}catch(e){$('#bkt').select();$('#bkm').textContent='選択しました。コピーしてください'}return}
  let o;try{o=dec($('#bkt').value);if(o.app!=='listen-drill'||!o.st)throw 0}catch(e){$('#bkm').textContent='読み込めません。文字列を確認してください。';return}
  Object.assign(st.miss,o.st.miss||{});for(const k of Object.keys(o.st)){if(!/^s\d/.test(k))continue;const a=st[k]||{ok:0,ng:0},b=o.st[k];if((b.ok+b.ng)>(a.ok+a.ng))st[k]=b}
  save();$('#bkm').textContent='記録を読み込みました';setTimeout(home,800)};
}
function quiz(kind){const c=st.cfg,pool=G[c.gr].data;let L=kind==='r'?pool.filter(d=>st.miss[d.id]):pool.filter(d=>d.t===kind);L=sh(L).slice(0,10);if(!L.length)return home();
 let i=0,ok=0,ng=[];
 const show=()=>{stop();const d=L[i],o=sh(d.c.map((_,k)=>k)),hide=c.hid&&(d.t==='a'||d.t==='i'),spoken=d.t==='a'||d.t==='i';let played=0,done=0,shown=0;const max=c.real?2:99;
  const pic=d.t==='i'?`<div class="pic">${d.pic}</div>`:'';
  const blank=d.t==='d'?`<div class="blank">${d.s.replace(d.c[d.a],'<u>　　　　</u>')}</div>`:'';
  app.innerHTML=`<div class="bar"><a href="#" id="bk">← 戻る</a><span>${i+1} / ${L.length}</span></div><div class="q"><span class="tag">${NAME[d.t]}</span>${ask[d.t]}</div>${pic}${blank}
  ${d.t==='i'?'':'<button class="play" id="pl">▶ 再生</button>'}
  <button class="think" id="th"><b>${THINK[d.t]}</b><small>考えたら、タップして選択肢を見る</small></button>
  <div id="chw" hidden>${spoken?'<button class="play sub" id="po">▶ 選択肢を聞く</button>':''}<div class="ch">${o.map((k,j)=>`<button data-k="${k}" lang="en" ${hide?`aria-label="選択肢${j+1}"`:''}>${'1234'[j]}. ${hide?'':d.c[k]}</button>`).join('')}</div></div><div id="fb" aria-live="polite"></div>`;
  $('#bk').onclick=e=>{e.preventDefault();home()};
  const pl=$('#pl'),lab=()=>{if(!pl)return;pl.textContent=played>=max?'再生は終了しました':played?`▶ もう一度聞く（${c.real?(max-played)+'回まで':'何度でも'}）`:'▶ 再生';pl.disabled=played>=max};
  const play=async()=>{if(played>=max)return;played++;pl.disabled=true;pl.textContent='🔊 再生中…';await say(body(d),c.rate);if(!done)lab()};
  if(pl)pl.onclick=play;
  $('#th').onclick=()=>{if(pl&&!played&&d.t!=='d'){/* 聞く前に選択肢は見せない */$('#th small').textContent='先に ▶ 再生 で聞いてから、考えよう';return}shown=1;$('#th').hidden=true;$('#chw').hidden=false;$('#chw').scrollIntoView({block:'nearest',behavior:'smooth'});if(spoken)say(opts(d,o),c.rate)};
  if($('#po'))$('#po').onclick=()=>say(opts(d,o),c.rate);
  app.querySelectorAll('.ch button').forEach(b=>b.onclick=()=>{if(done)return;done=1;stop();const k=+b.dataset.k,good=k===d.a;
   if(pl){pl.disabled=true;pl.textContent='回答済み'}if($('#po'))$('#po').hidden=true;
   app.querySelectorAll('.ch button').forEach((x,j)=>{x.disabled=true;x.textContent='1234'[j]+'. '+d.c[o[j]];x.removeAttribute('aria-label');const kk=+x.dataset.k;if(kk===d.a)x.classList.add('ok');else if(kk===k)x.classList.add('ng')});
   const s=st[ST(c.gr,d.t)]=st[ST(c.gr,d.t)]||{ok:0,ng:0};good?(s.ok++,ok++,delete st.miss[d.id]):(s.ng++,ng.push(d),st.miss[d.id]=1);save();
   const sc=(d.t==='b'||d.t==='a')?d.s.map(([g,t])=>`<p><b>${g==='F'?'Woman':'Man'}:</b> ${t}</p>`).join('')+(d.t==='b'?`<p><b>Q:</b> ${d.q}</p>`:''):d.t==='c'?`<p>${d.s}</p><p><b>Q:</b> ${d.q}</p>`:d.t==='d'?`<p>${d.s}</p>`:'';
   $('#fb').innerHTML=`<div class="exp ${good?'g':'b'}"><b>${good?'正解！':'不正解'}</b>　<span class="tag">${d.ty}</span><br>正解：${d.c[d.a]}<br>${d.e}</div>${wrong(d,k,o)}${sc?`<div class="exp scr">${sc}</div>`:''}<button class="play" id="rp">▶ もう一度聞く（答え合わせ）</button><button class="next">${i+1<L.length?'次へ':'結果を見る'}</button>`;
   $('#rp').onclick=()=>say([...body(d),...opts(d,d.c.map((_,k)=>k))],c.rate);$('.next').onclick=()=>{++i<L.length?show():end()}})};
 const end=()=>{stop();const left=pool.filter(d=>st.miss[d.id]).length;app.innerHTML=`<h1>結果</h1><p class="score">${ok} / ${L.length}</p>${ng.length?`<h2>間違えた問題</h2>${ng.map(d=>`<div class="rv"><span class="tag">${d.ty}</span> ${d.q||(d.t==='d'?d.s:d.t==='a'?d.s[d.s.length-1][1]:'（イラスト問題）')}<br>正解：${d.c[d.a]}</div>`).join('')}`:'<p>全問正解です！</p>'}<p class="foot">復習待ち：あと${left}問</p><div class="row"><button class="card" id="ag">もう一度</button><button class="card" id="hm">ホームへ</button></div>`;$('#ag').onclick=()=>quiz(kind);$('#hm').onclick=home};
 show();
}
home();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
