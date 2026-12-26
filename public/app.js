/* hukum bacaan: dihitung dari huruf dan harakat teks Kemenag (riwayat Hafs) */
const H_INFO={
 izh:['Izhar halqi','Bunyi nun dibaca jelas, tanpa dengung tambahan.','q'],
 idg:['Idgham bighunnah','Bunyi nun dilebur ke huruf berikutnya, disertai dengung 2 harakat.','d'],
 idb:['Idgham bilaghunnah','Bunyi nun dilebur ke huruf berikutnya, tanpa dengung.','l'],
 iql:['Iqlab','Bunyi nun berubah menjadi mim samar, dengung 2 harakat.','d'],
 ikh:['Ikhfa haqiqi','Bunyi nun disamarkan menuju huruf berikutnya, dengung 2 harakat.','d'],
 mut:['Izhar mutlaq','Nun dan huruf sesudahnya dalam satu kata: dibaca jelas.','q'],
 iks:['Ikhfa syafawi','Mim disamarkan sebelum ba, dengung 2 harakat.','d'],
 idm:['Idgham mimi','Mim dilebur ke mim berikutnya, dengung 2 harakat.','d'],
 izs:['Izhar syafawi','Mim dibaca jelas dengan bibir tertutup.','q'],
 ghn:['Ghunnah','Nun atau mim bertasydid: tahan dengung 2 harakat.','d'],
 qls:['Qalqalah sughra','Huruf mati di tengah bacaan: dipantulkan ringan.','q'],
 qlk:['Qalqalah kubra','Bila berhenti di huruf ini: pantulkan lebih jelas.','q'],
 sya:['Alif lam syamsiyah','Lam tidak dibaca, langsung ke huruf bertasydid.','l'],
 qmr:['Alif lam qamariyah','Lam dibaca jelas.','q'],
 jtb:['Lam Allah dibaca tebal','Lafaz Allah sesudah fathah atau dhammah.','p'],
 jtp:['Lam Allah dibaca tipis','Lafaz Allah sesudah kasrah.','n'],
 mth:['Mad thabi‘i','Panjang 2 harakat.','n'],
 mwj:['Mad wajib muttashil','Mad bertemu hamzah dalam satu kata: panjang 4–5 harakat.','p'],
 mja:['Mad jaiz munfashil','Mad bertemu hamzah di kata berikutnya: panjang 4–5 harakat.','p'],
 mlz:['Mad lazim','Mad bertemu huruf mati atau bertasydid: panjang 6 harakat.','p'],
 msq:['Mad shilah qashirah','Ha kata ganti dipanjangkan 2 harakat saat disambung.','n'],
 mst:['Mad shilah thawilah','Ha kata ganti bertemu hamzah: panjang 4–5 harakat.','p'],
 mar:['Mad ‘aridh lissukun','Bila berhenti di akhir: panjang 2, 4, atau 6 harakat.','p'],
 mlin:['Mad lin','Bila berhenti: bunyi “au/ai” boleh dipanjangkan 2, 4, atau 6.','n'],
 miw:['Mad ‘iwadh','Bila berhenti: fathatain dibaca fathah panjang 2 harakat.','n'],
 rtb:['Ra tebal (tafkhim)','Pangkal lidah terangkat, suara ra penuh.','p'],
 rtp:['Ra tipis (tarqiq)','Ra dibaca ringan.','n'],
 skt:['Saktah','Berhenti sejenak tanpa mengambil napas.','q']};
const H_WAQAF={'\u06d6':['ۖ','Boleh berhenti, menyambung lebih utama.'],'\u06d7':['ۗ','Boleh berhenti, berhenti lebih utama.'],'\u06d8':['ۘ','Harus berhenti.'],'\u06d9':['ۙ','Jangan berhenti di sini (di akhir ayat boleh).'],'\u06da':['ۚ','Boleh berhenti atau menyambung.'],'\u06db':['ۛ','Berhenti di salah satu tanda titik tiga, tidak keduanya.'],'\u06e9':['۩','Ayat sajdah.']};
function urai(teks){const L=[];let baru=true;
 for(let i=0;i<teks.length;i++){const c=teks[i];
  if(/\s/.test(c)){baru=true;continue}
  if(/[\u0621-\u063a\u0641-\u064a]/.test(c)||(c==='\u0640'&&/[\u0654\u0655]/.test(teks[i+1]||''))){L.push({h:c,m:'',i,j:i+1,awal:baru,w:''});baru=false}
  else if(L.length){const x=L[L.length-1];
   if(/[\u06d6\u06d7\u06d9-\u06db\u06e9]/.test(c))x.w+=c;
   else{x.m+=c;if(x.j===i)x.j=i+1}}}
 let n=0;L.forEach((x,k)=>{if(x.awal&&k)n++;x.kata=n});return L}
const punya=(x,s)=>!!x&&[...x.m].some(c=>s.includes(c));
const FAT='\u064e',DAM='\u064f\u0657',KAS='\u0650\u0656',SUK='\u0652',TAS='\u0651',TNW='\u064b\u064c\u064d',MADD='\u0653\u06e4',VOK=FAT+DAM+KAS+TNW+'\u0670';
const hamzah=x=>!!x&&('ءأإؤئ'.includes(x.h)||x.h==='\u0640'||/[\u0654\u0655]/.test(x.m)||(x.h==='ا'&&punya(x,VOK)));
function hukum(teks){const L=urai(teks),R=[],ada=(k,j,x)=>R.push({k,j,x}),akhir=L.length-1;
 const diam=x=>!!x&&!x.m.replace(/[\u06df\u06e0\u06e2\u08d6]/g,'')&&'اىو'.includes(x.h);
 const lanjut=k=>{let j=k+1;while(j<=akhir&&!L[j].m&&'اى'.includes(L[j].h))j++;return j<=akhir?j:-1};
 /* huruf hidup sebelum k, untuk tebal/tipis */
 const vokal=k=>{for(let j=k;j>=0;j--){const x=L[j];if(punya(x,KAS))return 'i';if(punya(x,FAT+'\u064b\u0670'))return 'a';if(punya(x,DAM+'\u064c'))return 'u'}return 'a'};
 /* huruf terakhir yang dibaca saat berhenti */
 let ujung=akhir;if(ujung>0&&!L[ujung].m.replace(/[\u06df\u06e0\u06e2\u08d6]/g,'')&&'اى'.includes(L[ujung].h)&&(punya(L[ujung-1],'\u064b')||L[ujung-1].h==='و'))ujung--;
 const fathatain=punya(L[ujung],'\u064b')&&L[ujung].h!=='ة';
 L.forEach((x,k)=>{const p=L[k-1],nx=L[k+1],stop=k===ujung;
  const nun=x.h==='ن'&&punya(x,SUK),tan=punya(x,TNW);
  if(x.m.includes('\u06dc'))ada('skt',k,x);
  if((nun||tan)&&!x.m.includes('\u06dc')){const j=lanjut(k);
   if(j>=0){const y=L[j];
    if(!(y.h==='ا'&&!punya(y,VOK+SUK))){
     if(hamzah(y)||'هحخعغ'.includes(y.h))ada('izh',k);
     else if(y.h==='ب')ada('iql',k);
     else if('ينمو'.includes(y.h))ada(nun&&y.kata===x.kata?'mut':'idg',k);
     else if('لر'.includes(y.h))ada('idb',k);
     else ada('ikh',k)}}}
  if(x.h==='م'&&punya(x,SUK)&&nx)ada(nx.h==='ب'?'iks':nx.h==='م'?'idm':'izs',k);
  if('نم'.includes(x.h)&&punya(x,TAS))ada('ghn',k);
  if('قطبجد'.includes(x.h)){if(stop&&!fathatain)ada('qlk',k);else if(punya(x,SUK))ada('qls',k)}
  /* lafaz Allah dan alif lam */
  const allah=x.h==='ل'&&punya(x,TAS)&&punya(x,'\u0670')&&nx&&nx.h==='ه'&&p&&p.h==='ل';
  if(allah)ada(vokal(k-2)==='i'?'jtp':'jtb',k);
  if(x.h==='ل'&&p&&p.h==='ا'&&!punya(p,VOK+SUK)&&nx&&nx.kata===x.kata&&(p.awal||(L[k-2]&&'وفبك'.includes(L[k-2].h)&&L[k-2].awal))){
   if(punya(x,SUK))ada('qmr',k);else if(!x.m&&punya(nx,TAS)&&!(nx.h==='ل'&&punya(nx,'\u0670')))ada('sya',k)}
  /* ra */
  if(x.h==='ر'){let t;
   if(k===akhir&&!punya(x,TAS)&&p){t=(punya(p,KAS)||(p.h==='ي'&&!punya(p,VOK)))?'rtp':((punya(p,SUK)&&vokal(k-2)==='i')?'rtp':vokal(k-1)==='i'?'rtp':'rtb')}
   else if(punya(x,KAS))t='rtp';
   else if(punya(x,FAT+DAM+'\u064b\u064c\u0670'))t='rtb';
   else if(punya(x,SUK))t=(vokal(k-1)==='i'&&!(nx&&'خصضغطقظ'.includes(nx.h)&&nx.kata===x.kata))?'rtp':'rtb';
   if(t)ada(t,k)}
  /* mad */
  const madd=punya(x,MADD);
  const washal=x.h==='ا'&&(x.awal||(p&&p.awal&&'وفك'.includes(p.h)))&&nx&&nx.h==='ل'&&nx.kata===x.kata;
  const alami=!washal&&!punya(x,VOK+SUK+TAS)&&p&&((x.h==='ا'||x.h==='ى')&&punya(p,FAT)||x.h==='و'&&punya(p,DAM)||(x.h==='ي'||x.h==='ى')&&punya(p,KAS));
  const tegak=punya(x,'\u0670\u0656\u0657'),shilah=x.h==='ه'&&punya(x,'\u0656\u0657')&&x.awal===false&&(!nx||nx.kata!==x.kata);
  if(madd){const y=nx&&(!nx.m&&'ا'===nx.h?L[k+2]:nx);
   if(shilah)ada('mst',k);
   else if(y&&hamzah(y))ada(y.kata===x.kata?'mwj':'mja',k);
   else if(y&&punya(y,TAS+SUK))ada('mlz',k);else ada('mja',k)}
  else if(shilah){if(!stop)ada('msq',k)}
  else if(alami||tegak){const seb=!fathatain&&!(!L[ujung].m&&'اى'.includes(L[ujung].h))&&k===ujung-1&&L[ujung].kata===x.kata&&!punya(x,TAS);
   if(punya(p,'\u0670')&&alami){}else ada(seb?'mar':'mth',k)}
  else if('وي'.includes(x.h)&&punya(x,SUK)&&punya(p,FAT)&&k===ujung-1)ada('mlin',k);
  if(punya(x,'\u064b')&&(k===ujung||k===ujung-1&&!L[ujung].m)&&x.h!=='ة')ada('miw',k);
 });
 L.forEach((x,k)=>{for(const c of x.w)if(H_WAQAF[c])R.push({k:'w',c,j:k})});
 return {L,R}}
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={g(k,d){try{return JSON.parse(localStorage.getItem('ja-'+k))??d}catch(e){return d}},s(k,v){try{localStorage.setItem('ja-'+k,JSON.stringify(v))}catch(e){}}};
const hafal=store.g('hafal',{}),trk=store.g('trk',{}),fav=store.g('fav',{}),set=Object.assign({perhari:2,target:'',jam:'subuh',guru:false,ghari:'6',gjam:'08:00',ingat:true,adj:0,lat:-6.2383,lng:106.9756,kota:'Bekasi'},store.g('set',{}));
let z=store.g('z',1),rep=store.g('rep',3),mode=store.g('mode',''),tw=store.g('tw',1),saring=store.g('saring','semua');
const {S,OFF,IMG,COVER,TJ,INTI}=DATA,by=Object.fromEntries(S.map(s=>[s.n,s])),p3=n=>String(n).padStart(3,'0');
const hit=s=>s.ayat.filter((_,i)=>hafal[s.n+':'+(i+1)]).length,lulus=s=>hit(s)===s.ayat.length;
const bar=(a,b)=>`<div class="bar"><i style="width:${100*a/b}%"></i></div>`;
const head=(h,p,back,ke='#home',nm='Beranda')=>`<header>${back?`<a href="${ke}">‹ ${nm}</a>`:''}<h1>${h}</h1><p>${p}</p></header>`;
const hati=s=>`<button class="hati${fav[s.n]?' on':''}" data-fav="${s.n}" aria-pressed="${!!fav[s.n]}" aria-label="Favorit ${s.nama}">${fav[s.n]?'♥':'♡'}</button>`;
const cocok=s=>saring==='belum'?!lulus(s):saring==='fav'?!!fav[s.n]:true;
const saringan=()=>`<div class="chips seg" role="group" aria-label="Saring surah">${[['semua','Semua'],['belum',`Belum hafal (${S.filter(s=>!lulus(s)).length})`],['fav',`♥ Favorit (${S.filter(s=>fav[s.n]).length})`]].map(x=>`<button data-saring="${x[0]}" class="${saring===x[0]?'on':''}" aria-pressed="${saring===x[0]}">${x[1]}</button>`).join('')}</div>`;
const daftar=buat=>{let o='';[...new Set(S.map(s=>s.bag))].forEach(b=>{const l=S.filter(s=>s.bag===b&&cocok(s));if(l.length)o+=`<h2>${b}</h2>${buat(l)}`});return o||`<div class="card">${saring==='fav'?'Belum ada favorit. Ketuk ♡ pada surah.':'Alhamdulillah, semua surah sudah ditandai hafal.'}</div>`};
/* teks ayat dan warna tajwid */
function arab(s,v){const src=s.ayat[v-1][0],i=src.indexOf('<mark>'),raw=src.replace(/<\/?mark>/g,''),a=i,b=i<0?-1:src.indexOf('</mark>')-6;
 const sp=tw?TJ[s.n][v-1]:[],cut=[...new Set([0,raw.length,a,b,...sp.flatMap(x=>[x[0],x[1]])])].filter(x=>x>=0&&x<=raw.length).sort((x,y)=>x-y);
 let out='';for(let k=0;k<cut.length-1;k++){const x=cut[k],y=cut[k+1],r=sp.find(q=>x>=q[0]&&x<q[1]);if(x===a)out+='<mark>';out+=r?`<span class="tj-${r[2]}">${raw.slice(x,y)}</span>`:raw.slice(x,y);if(y===b)out+='</mark>'}
 return out}
const WARNA=[['p','Panjang 4–6','Mad wajib, jaiz, dan lazim: dipanjangkan lebih dari dua harakat.'],['n','Panjang','Mad yang umumnya dua harakat; di akhir ayat saat berhenti boleh lebih.'],['d','Dengung','Ghunnah, ikhfa, idgham bighunnah, iqlab: tahan dengungnya.'],['q','Memantul','Qalqalah pada ق ط ب ج د ketika sukun.'],['l','Lebur','Idgham tanpa dengung: huruf pertama masuk ke huruf berikutnya.'],['x','Tidak dibaca','Huruf yang dilewati saat menyambung.']];
const legenda=()=>tw?`<details class="card"><summary>Arti warna</summary>${WARNA.map(w=>`<p class="lg"><b class="tj-${w[0]}">● ${w[1]}</b><br>${w[2]}</p>`).join('')}<p><a href="#tajwid">Pelajari tajwid dan makhraj ›</a></p></details>`:'';
const pilihWarna=()=>`<div class="chips seg" role="group" aria-label="Warna teks"><button data-tw="0" class="${tw?'':'on'}" aria-pressed="${!tw}">Hitam putih</button><button data-tw="1" class="${tw?'on':''}" aria-pressed="${!!tw}">Warna tajwid</button><button data-z="-0.1" aria-label="Perkecil huruf">A−</button><button data-z="0.1" aria-label="Perbesar huruf">A+</button></div>`;
const rg=g=>g.a===g.b?g.a:g.a+'–'+g.b;
const BSM='<div class="arab bsm">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</div>';
const tile=s=>`<div class="tile${lulus(s)?' lulus':''}"><a href="#s${s.n}"><img src="${IMG[s.n]}" alt="" loading="lazy"><div><b>${s.nama}</b><small>${lulus(s)?'✓ Sudah hafal':hit(s)+' dari '+s.ayat.length+' ayat'}</small>${bar(hit(s),s.ayat.length)}</div></a>${hati(s)}</div>`;
let deferred=null;
const terpasang=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const bisaPasang=!!document.querySelector('link[rel=manifest]');
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
const pasang=()=>!bisaPasang?'':`<div class="card pasang">${terpasang()?'':`<b>Pasang di ponsel</b><p>${ios?'Buka di <b>Safari</b>, tekan tombol Bagikan, lalu <i>Tambah ke Layar Utama</i>.':deferred?'Sekali ketuk, ikonnya muncul di layar utama.':'Buka di <b>Chrome</b>, tekan menu ⋮, lalu <i>Instal aplikasi</i> atau <i>Tambahkan ke layar utama</i>.'}</p>${deferred?'<button class="pri" id="install">Instal aplikasi</button> ':''}`}<button id="bagi">Bagikan ke teman</button> <span id="bg" role="status"></span></div>`;
function fase(n=new Date){const j=jadwal(n),[subuh,terbit,,ashar,maghrib,isya]=j.map(x=>x.t),m=+n;
 if(m<subuh||m>=isya)return['malam','#060b20','#1c2b58','#0f1834'];
 if(m<terbit)return['fajar','#1f2657','#b35f6b','#f6e9ee'];
 if(m<+terbit+4*36e5)return['pagi','#14619f','#4b95c4','#eaf6fd'];
 if(m<ashar)return['siang','#0a4f99','#2783c4','#e6f3fc'];
 if(m<maghrib-40*6e4)return['sore','#2a558c','#b06c2c','#fbf1e2'];
 return['senja','#33245f','#b84e32','#f7e8e6']}
const SALAM={malam:'Malam yang tenang',fajar:'Waktu fajar',pagi:'Selamat pagi',siang:'Selamat siang',sore:'Selamat sore',senja:'Waktu senja'};
function mendatang(){const n=new Date;return [...agenda(n),...agenda(tambah(n,1))].filter(e=>e.t>n).sort((a,b)=>a.t-b.t).slice(0,3)}
const nm=j=>j.replace('Waktu shalat ','Shalat ').replace('Hafalan Jendela Amma','Hafalan');
function home(){
 const n=new Date,f=fase(n),t=sasaran(),w=berikut(),last=by[store.g('last',0)],sisa=Math.ceil((w.t-n)/6e4),hr=S[Math.floor((n-n.getTimezoneOffset()*6e4)/864e5)%S.length],suka=S.filter(s=>fav[s.n]);
 const izin=window.Notification&&Notification.permission==='granted';
 return `<header class="langit">${f[0]==='malam'?'<div class="bintang"></div>':''}<h1>${DATA.LOGO?`<img class="logo" src="${DATA.LOGO}" alt="">`:''}Jendela Amma</h1><p>${SALAM[f[0]]} · ${set.kota}<br>${n.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})} · ${hijri(n,{day:'numeric',month:'long',year:'numeric'})}</p><div id="busur">${busur()}</div><div class="hitung"><small>Menuju ${w.nama} ${jm(w.t)}</small><b data-cd></b></div></header><main>${sisa<=10?`<div class="awas" role="alert">🔔 <b>${sisa} menit lagi ${w.nama}.</b> Mari bersiap wudhu.</div>`:''}<a class="card besar pdn" href="#video"><b>▶ Panduan</b><br>Tonton cara memakai aplikasi</a>
<div class="card"><h3>Pengingat berikutnya</h3>${mendatang().map((e,i)=>`<div class="wkt${i?'':' on'}"><span>⏰ ${nm(e.j)}${e.t.getDate()!==n.getDate()?' (besok)':''}</span><b>${jm(e.t)}</b></div>`).join('')}${set.ingat&&izin?'':'<div class="chips"><button class="pri" id="aktif">🔔 Aktifkan pengingat</button></div>'}</div>
<div class="card"><h3>Hafalan hari ini</h3><p>${t.teks}</p>${t.s?`<a class="btn pri" href="#s${t.s.n}.${t.v}">Mulai menghafal</a>`:''}${last?` <a class="btn" href="#s${last.n}">Lanjutkan ${last.nama}</a>`:''}</div>
<a class="card th" href="#t${hr.n}"><img src="${IMG[hr.n]}" alt=""><span><small>Tadabbur hari ini · ${hr.nama}</small><b>${INTI[hr.n][0]}</b></span></a>
${suka.length?`<div class="card"><h3>♥ Surah favorit</h3><div class="chips">${suka.map(s=>`<a class="btn" href="#s${s.n}">${s.nama}${lulus(s)?' ✓':''}</a>`).join('')}</div></div>`:''}
${pasang()}</main>`}
const aksiSurah=s=>`<div class="chips">${hati(s)}<button class="lulus-b${lulus(s)?' on':''}" data-lulus="${s.n}" aria-pressed="${lulus(s)}">${lulus(s)?'✓ Sudah hafal':'○ Tandai sudah hafal'}</button></div>`;
const tampilan=(s,h)=>`<div class="chips seg"><a class="btn${h?'':' on'}" href="#s${s.n}">Belajar</a><a class="btn${h?' on':''}" href="#h${s.n}">1 halaman</a><a class="btn" href="#t${s.n}">Tadabbur</a></div>`;
function surah(s){
 const i=S.indexOf(s),prev=S[i-1],next=S[i+1];
 let ay='';s.adegan.forEach((g,k)=>{ay+=`<div class="scene" id="g${g.a}"><div><small>Adegan ${k+1} · ayat ${rg(g)}</small><b>${g.l}</b></div><button data-play="${g.a},${g.b}">▶ Putar</button></div>`;
  for(let v=g.a;v<=g.b;v++){const a=s.ayat[v-1];ay+=`<article class="ayat" data-v="${v}"><div class="t"><span>QS. ${s.nama} [${s.n}]: ${v}</span><button data-play="${v},${v}" aria-label="Putar ayat ${v}">▶ Dengar</button></div><div class="arab" lang="ar">${arab(s,v)}</div>${blokHk(s,v)}<div class="awal" lang="ar">${a[3]} …</div><div class="kunci"><span class="a" lang="ar">${a[4][0]}</span><span><i>${a[4][1]}</i> · <b>${a[4][2]}</b></span></div><div class="latin">${a[1]}</div><div class="arti">${a[2]}</div><div class="b"><label><input type="checkbox" data-h="${v}" ${hafal[s.n+':'+v]?'checked':''}> Hafal</label><a class="btn" href="#t${s.n}.${v}">Tadabbur ›</a></div></article>`}});
 return head(s.nama,`${s.judul} · ${s.ayat.length} ayat`,1)+`<main>${aksiSurah(s)}${tampilan(s)}<img class="hero-img" src="${IMG[s.n]}" alt="Ilustrasi Surat ${s.nama}">
<details class="card" open><summary>Cerita</summary>${s.cerita.map(p=>`<p>${p}</p>`).join('')}</details>
<div class="card"><b>🔑 Kata kunci hafalan</b><p>Lihat kata kunci keluar satu per satu, lalu uji ingatan.</p><button class="pri" data-kk="1">✨ Keluarkan kata kunci</button></div>
<div class="chips"><button class="pri" data-play="1,${s.ayat.length}">▶ Putar surat</button><select id="rep" aria-label="Jumlah ulang">${[1,3,7,10,20].map(n=>`<option value="${n}" ${n==rep?'selected':''}>Ulang ${n}×</option>`).join('')}</select></div>
<h2>Ayat</h2>${pilihWarna()}${legenda()}${saklarHk()}<div class="chips" id="modes">${[['','Lengkap'],['m-arti','Arti saja'],['m-awal','Kata awal'],['m-kk','Kata kunci'],['m-arab','Arab saja']].map(m=>`<button data-mode="${m[0]}" class="${m[0]===mode?'on':''}">${m[1]}</button>`).join('')}</div>
<div id="ayat" class="${mode}">${BSM}${ay}</div>
<details class="card"><summary>Frasa kunci</summary>${s.frasa.map(f=>`<div class="fr"><div class="a" lang="ar">${f[1]}</div><i>${f[2]}</i><br><b>${f[3]}</b> <a href="#s${s.n}.${f[0]}">(ayat ${f[0]})</a></div>`).join('')}</details>
<details class="card"><summary>Ingat kembali</summary><p>${s.tanya}</p>${s.jawab?`<p><b>Jawaban:</b> ${s.jawab}</p>`:''}</details>
<div class="pn">${prev?`<a class="btn" href="#s${prev.n}">‹ ${prev.nama}</a>`:'<span></span>'}${next?`<a class="btn" href="#s${next.n}">${next.nama} ›</a>`:''}</div></main>`}
function halaman(s){
 return head(s.nama,'Satu halaman · ketuk ayat untuk mendengar',1,'#s'+s.n,s.nama)+`<main>${aksiSurah(s)}${tampilan(s,1)}${pilihWarna()}${legenda()}
<div class="mushaf${tw?'':' mono'}" lang="ar" dir="rtl">${BSM}<p>${s.ayat.map((_,i)=>`<span class="m-ay" data-v="${i+1}" tabindex="0" role="button">${arab(s,i+1).replace(/<\/?mark>/g,'')}<span class="no">${(i+1).toLocaleString('ar-EG')}</span></span>`).join(' ')}</p></div>
<div class="chips"><button class="pri" data-play="1,${s.ayat.length}">▶ Putar surat</button></div></main>`}
function tadList(){return head('Tadabbur','Pahami pesannya, lalu kembali ke ayatnya')+`<main>${saringan()}${daftar(l=>l.map(s=>`<div class="row${lulus(s)?' lulus':''}"><a href="#t${s.n}"><b>${s.nama}${lulus(s)?' ✓':''}</b><small>${INTI[s.n][0]}</small></a>${hati(s)}</div>`).join(''))}</main>`}
function bahasa(s){const[v,j,t]=DATA.BHS[s.n];
 return `<div class="card bhs"><h3>Keindahan bahasa</h3><p><b>${j}</b></p><div class="arab" lang="ar">${arab(s,v)}</div><p>${t}</p><a class="btn" href="#s${s.n}.${v}">Buka ayat ${v} ›</a><p><small>Dicocokkan dengan Ibnu 'Asyur, At-Tahrir wa At-Tanwir.</small></p></div>`}
function petaKonsep(s){const d=DATA.DALAM[s.n];
 return `<div class="card pk"><h3>Peta konsep</h3><p><small>Ketuk kotak untuk membaca penjelasannya.</small></p>
 <div class="pk-akar"><small>${s.nama} · ${d[0]}</small><b>${INTI[s.n][0]}</b></div>
 <ol class="pk-batang">${s.adegan.map((g,i)=>`<li><button data-peta="${g.a}"><em>${i+1}</em><span><b>${g.l}</b><small>Ayat ${rg(g)}</small></span></button><ul>${d[1][i].map(x=>`<li>${x}</li>`).join('')}</ul></li>`).join('')}</ol>
 <div class="pk-buah"><small>Buahnya</small><b>${s.bekal}</b></div>
 <p class="pk-kait"><b>Kaitan surah.</b> ${d[2]}</p></div>`}
function frasaPenting(s){const d=DATA.DALAM[s.n][3];
 return `<h2>Frasa penting</h2>`+d.map((f,i)=>{const a=s.ayat[f[0]-1];return `<details class="card fp"${i?'':' open'}><summary><span class="a" lang="ar">${a[4][0]}</span><span><b>${a[4][2]}</b><small>Ayat ${f[0]}</small></span></summary>
 <div class="arab fp-ayat" lang="ar">${arab(s,f[0])}</div><p class="fp-arti">${a[2]}</p><p>${f[1]}</p><div class="q"><b>Amalkan</b><br>${f[2]}</div><a class="btn" href="#s${s.n}.${f[0]}">Buka ayat ${f[0]} ›</a></details>`}).join('')}
function tadabbur(s){const i=S.indexOf(s),next=S[i+1];
 return head('Tadabbur '+s.nama,s.judul,1,'#tadabbur','Tadabbur')+`<main>${aksiSurah(s)}<div class="chips"><a class="btn pri" href="#s${s.n}">Buka ayat</a><a class="btn" href="#h${s.n}">1 halaman</a></div>
<div class="card inti"><small>${INTI[s.n][2]} · ${s.ayat.length} ayat</small><h3>${INTI[s.n][0]}</h3><p>${INTI[s.n][1]}</p></div>
${petaKonsep(s)}${bahasa(s)}${frasaPenting(s)}<h2>Penjelasan per kelompok ayat</h2>
${s.adegan.map(g=>`<section class="card tp" id="p${g.a}"><small>Ayat ${rg(g)}</small><h3>${g.l}</h3><p>${g.p}</p>${s.ayat.slice(g.a-1,g.b).map((a,k)=>`<a class="tk" data-t="${g.a+k}" href="#s${s.n}.${g.a+k}"><span class="a" lang="ar">${a[4][0]}</span><span><b>${a[4][2]}</b><small>Buka ayat ${g.a+k} ›</small></span></a>`).join('')}</section>`).join('')}
<div class="card"><h3>Renungan</h3><p>${s.tad}</p><div class="q"><b>Muhasabah</b><br>${s.muh}</div><div class="q"><b>Bawa pulang</b><br>${s.bekal}</div></div>
${next?`<div class="pn"><span></span><a class="btn" href="#t${next.n}">${next.nama} ›</a></div>`:''}</main>`}
function progres(){const b=S.filter(s=>!lulus(s));
 return head('Hafalan','Ceklis surah, lalu setor dan ulangi')+`<main><div class="card"><b>${S.length-b.length} dari ${S.length} surah sudah hafal</b>${bar(S.length-b.length,S.length)}<p>${sasaran().teks}</p></div>${saringan()}<h2>Pilih surah</h2>${daftar(l=>`<div class="grid">${l.map(tile).join('')}</div>`)}<h2>Catatan setor dan ulang</h2>${daftar(l=>l.map(s=>`<div class="card hf${lulus(s)?' lulus':''}"><div class="row0"><a href="#s${s.n}"><b>${s.nama}</b><small>${hit(s)}/${s.ayat.length} ayat</small></a>${hati(s)}</div><div class="chips"><button class="lulus-b${lulus(s)?' on':''}" data-lulus="${s.n}">${lulus(s)?'✓ Hafal':'○ Tandai hafal'}</button><a class="btn" href="#t${s.n}">Tadabbur</a></div><div class="trk">${[['setor','Sudah setor'],['h3','Ulang hari ke-3'],['h7','Ulang hari ke-7']].map(k=>`<label><input type="checkbox" data-trk="${s.n}-${k[0]}" ${trk[s.n+'-'+k[0]]?'checked':''}> ${k[1]}</label>`).join('')}</div></div>`).join(''))}</main>`}
function info(){return head('Lainnya','Tajwid, panduan, pasang, dan sumber')+'<main><a class="card besar pdn" href="#video"><b>▶ Panduan</b><br>Tonton cara memakai aplikasi</a><a class="card besar" href="#tajwid"><b>Tajwid dan Makhraj ›</b><br>Makhraj, sifat huruf, hukum bacaan, arti warna</a>'+kartuSinkron()+pasang()+`<div class="card"><b>Audio untuk dipakai tanpa internet</b><p>Sekitar 20 MB. Unduh sekali lewat Wi-Fi.</p><button class="pri" id="unduh">Unduh semua audio</button> <span id="st" role="status"></span></div>`+$('#panduan').innerHTML+'</main>'}
function tajwid(){return head('Tajwid dan Makhraj','Makhraj, sifat, latihan. Praktikkan di depan guru.',1,'#info','Lainnya')+`<main>${DATA.MATERI}
<details class="card"><summary>Arti warna pada ayat</summary>${WARNA.map(w=>`<p class="lg"><b class="tj-${w[0]}">● ${w[1]}</b><br>${w[2]}</p>`).join('')}</details>
<p><small>Makhraj dan sifat disusun ulang dari Rifan Ardianto, Lc, <i>Makharijul Huruf dan Sifat-sifatnya</i> (Silsilah Ilmu Tajwid, Buku 1), ngajimudah.id. Hukum bacaan dari Abuzaky, <i>Tuntunan Tahsin &amp; Kaidah Tajwid</i>, 2008. Diagram dibuat khusus untuk aplikasi ini dan bersifat skematis.</small></p></main>`}
/* animasi kata kunci */
const tenang=matchMedia('(prefers-reduced-motion: reduce)').matches;let K=null;
const tunggu=ms=>new Promise(r=>setTimeout(r,ms));
function tutupKK(){if(!K)return;K=null;stop();$('#kk').remove();document.body.style.overflow=''}
const chip=(a,i)=>`<button class="chip" data-c="${i}"><em>${i+1}</em><span class="a" lang="ar">${a[4][0]}</span><i dir="ltr">${a[4][1]}</i><small dir="ltr">${a[4][2]}</small></button>`;
function bukaKK(s){stop();document.body.style.overflow='hidden';
 document.body.insertAdjacentHTML('beforeend',`<div id="kk" role="dialog" aria-label="Kata kunci ${s.nama}"><div class="kh"><b>🔑 ${s.nama}</b><span id="kn" role="status"></span><button data-k="x" aria-label="Tutup">✕</button></div><div id="panggung"></div><div class="rantai" id="rk" dir="rtl"></div><div class="kf"><button data-k="jeda">❚❚ Jeda</button><button data-k="suara" aria-pressed="false">🔈 Suara mati</button><button data-k="semua">Lihat semua</button></div></div>`);
 K={s,i:0,jeda:false,suara:false};jalan(K)}
const bunyi=(s,v)=>new Promise(r=>{q={n:s.n,a:v,b:v,v,left:1,done:r};go()});
async function jalan(k){const s=k.s;
 while(K===k&&k.i<s.ayat.length){const i=k.i,a=s.ayat[i];
  $('#kn').textContent=`${i+1} / ${s.ayat.length}`;
  $('#panggung').innerHTML=`<small>Ayat ${i+1}</small><div class="arab" lang="ar">${arab(s,i+1)}</div><p>${a[2]}</p>`;
  const suara=k.suara?bunyi(s,i+1):null;
  await tunggu(900);if(K!==k||k.i!==i)continue;
  const m=$('#panggung mark');m.classList.add('nyala');await tunggu(1100);
  while(K===k&&k.jeda)await tunggu(200);
  if(K!==k||k.i!==i)continue;
  $('#rk').insertAdjacentHTML('beforeend',chip(a,i));const c=$('#rk').lastElementChild;c.scrollIntoView({block:'nearest'});
  if(!tenang){const f=m.getClientRects()[0],t=c.getBoundingClientRect(),g=document.createElement('span');g.className='terbang';g.lang='ar';g.textContent=m.textContent;document.body.append(g);
   const w=g.offsetWidth/2,h=g.offsetHeight/2;c.style.visibility='hidden';
   await g.animate([{transform:`translate(${f.x+f.width/2-w}px,${f.y+f.height/2-h}px) scale(1)`},{transform:`translate(${innerWidth/2-w}px,${(f.y+t.y)/2-h}px) scale(1.7) rotate(-4deg)`,offset:.45},{transform:`translate(${t.x+t.width/2-w}px,${t.y+t.height/2-h}px) scale(.8)`}],{duration:1100,easing:'ease-in-out',fill:'forwards'}).finished;
   g.remove();c.style.visibility='';c.classList.add('pop')}
  if(suara&&k.suara)await suara;
  await tunggu(500);if(K===k&&k.i===i)k.i++}
 if(K===k&&!k.selesai)selesai(k)}
function selesai(k){k.selesai=1;k.i=k.s.ayat.length;stop();$$('.terbang').forEach(x=>x.remove());
 $('#kn').textContent=`${k.s.ayat.length} kata kunci`;$('#rk').innerHTML=k.s.ayat.map(chip).join('');
 $('#panggung').innerHTML='<p><b>Rangkaian lengkap.</b> Baca berurutan dari kanan, lalu tekan <i>Uji ingatan</i>. Ketuk kotak untuk membukanya.</p>';
 $('.kf').innerHTML='<button data-k="uji">Uji ingatan</button><button data-k="ulang">↻ Ulangi</button><button data-k="x">Selesai</button>'}
function aksiKK(t){const d=t.dataset,k=K;
 if(d.k==='x')tutupKK();
 else if(d.k==='jeda'){k.jeda=!k.jeda;t.textContent=k.jeda?'▶ Lanjut':'❚❚ Jeda';if(k.suara)k.jeda?audio.pause():audio.play().catch(()=>{})}
 else if(d.k==='suara'){k.suara=!k.suara;t.textContent=k.suara?'🔊 Suara hidup':'🔈 Suara mati';t.setAttribute('aria-pressed',k.suara);if(k.suara)bunyi(k.s,k.i+1);else stop()}
 else if(d.k==='semua')selesai(k);
 else if(d.k==='uji'){const u=$('#rk').classList.toggle('uji');t.textContent=u?'Buka semua':'Uji ingatan';$$('.chip.buka').forEach(x=>x.classList.remove('buka'))}
 else if(d.k==='ulang'){tutupKK();bukaKK(k.s)}
 else if(d.c!==undefined){if($('#rk').classList.contains('uji'))t.classList.toggle('buka');else if(k.selesai)bunyi(k.s,+d.c+1)}}
/* waktu shalat (perhitungan astronomi, kriteria Kemenag: Subuh 20°, Isya 18°, ikhtiyat 2 menit) */
const R=Math.PI/180,fix=(a,b)=>a-b*Math.floor(a/b);
function matahari(jd){const d=jd-2451545,g=(357.529+.98560028*d)*R,q=280.459+.98564736*d,L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-.00000036*d)*R;
 const ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/R/15;return{dek:Math.asin(Math.sin(e)*Math.sin(L)),eq:q/15-fix(ra,24)}}
function jadwal(tgl){const y=tgl.getFullYear(),m=tgl.getMonth()+1,d=tgl.getDate(),lat=set.lat*R,tz=-tgl.getTimezoneOffset()/60;
 const jd=Date.UTC(y,m-1,d)/86400000+2440587.5-set.lng/360;
 const tengah=t=>fix(12-matahari(jd+t/24).eq,24);
 const sudut=(a,t,arah)=>{const s=matahari(jd+t/24).dek,x=(-Math.sin(a*R)-Math.sin(s)*Math.sin(lat))/(Math.cos(s)*Math.cos(lat));return tengah(t)+arah*Math.acos(Math.max(-1,Math.min(1,x)))/R/15};
 const ashar=t=>{const s=matahari(jd+t/24).dek;return sudut(-Math.atan(1/(1+Math.tan(Math.abs(lat-s))))/R,t,1)};
 return [['Subuh',sudut(20,5,-1),2],['Terbit',sudut(.833,6,-1),-2],['Dzuhur',tengah(12),3],['Ashar',ashar(15),2],['Maghrib',sudut(.833,18,1),2],['Isya',sudut(18,19,1),2]]
  .map(([nama,h,i])=>({nama,t:new Date(y,m-1,d,0,Math.ceil((h+tz-set.lng/15)*60+i-(nama==='Terbit'?1:0)))}))}
const jm=t=>String(t.getHours()).padStart(2,'0')+'.'+String(t.getMinutes()).padStart(2,'0');
const tambah=(t,n)=>new Date(t.getFullYear(),t.getMonth(),t.getDate()+n);
function berikut(){const n=new Date;return [...jadwal(n),...jadwal(tambah(n,1))].find(x=>x.nama!=='Terbit'&&x.t>n)}
const BULAN_H=['Muharam','Safar','Rabiulawal','Rabiulakhir','Jumadilawal','Jumadilakhir','Rajab','Syakban','Ramadan','Syawal','Zulkaidah','Zulhijah'];
const hijri=(t,o)=>{try{const p={};new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(new Date(t.getFullYear(),t.getMonth(),t.getDate()+set.adj,12)).forEach(x=>p[x.type]=x.value);
 return o.month?`${p.day} ${BULAN_H[p.month-1]} ${parseInt(p.year)} H`:p.day}catch(e){return ''}};
/* target hafalan */
function sasaran(){const sisa=[];S.forEach(s=>s.ayat.forEach((_,i)=>{if(!hafal[s.n+':'+(i+1)])sisa.push([s,i+1])}));
 if(!sisa.length)return{teks:'Alhamdulillah, seluruh Juz 30 sudah ditandai hafal. Jaga dengan murajaah.'};
 let n=set.perhari,akhir;const kini=tambah(new Date,0),tg=set.target?new Date(set.target+'T00:00'):null;
 if(tg&&tg>=kini){const hr=Math.round((tg-kini)/864e5)+1;n=Math.ceil(sisa.length/hr);akhir=tg}else akhir=tambah(kini,Math.ceil(sisa.length/n)-1);
 const [s,v]=sisa[0];
 return{s,v,n,akhir,teks:`${n} ayat sehari, mulai ${s.nama} ayat ${v}. Perkiraan selesai ${akhir.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}.`}}
function jamHafal(tgl){if(/^\d/.test(set.jam)){const[h,m]=set.jam.split(':');return new Date(tgl.getFullYear(),tgl.getMonth(),tgl.getDate(),+h,+m)}
 const x=jadwal(tgl).find(x=>x.nama.toLowerCase()===set.jam);return new Date(+x.t+20*60e3)}
const HARI=['Ahad','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
function busur(){const n=new Date,j=jadwal(n),a=j[0].t,b=j[5].t,pos=t=>{const f=Math.max(0,Math.min(1,(t-a)/(b-a))),w=Math.PI*(1-f);return[180+150*Math.cos(w),170-140*Math.sin(w)]};
 const[sx,sy]=pos(n),malam=n<j[1].t||n>j[4].t;
 return `<svg viewBox="0 0 360 200" role="img" aria-label="Perjalanan waktu shalat hari ini"><path class="jalur" d="M30 170A150 140 0 0 1 330 170"/><path class="lewat" pathLength="100" style="stroke-dasharray:${100*Math.max(0,Math.min(1,(n-a)/(b-a)))} 100" d="M30 170A150 140 0 0 1 330 170"/>${j.filter(x=>x.nama!=='Terbit').map(x=>{const[px,py]=pos(x.t);return `<circle class="ttk${x.t<=n?' sdh':''}" cx="${px}" cy="${py}" r="5"/><text x="${px}" y="${py+(py>150?20:-10)}">${x.nama}</text>`}).join('')}
<g class="surya${malam?' bulan':''}" style="transform:translate(${sx}px,${sy}px)"><circle class="sinar" r="11"/><circle r="9"/></g></svg>`}
let bln=0,pilih=null;
function kalender(){const n=new Date,f=new Date(n.getFullYear(),n.getMonth()+bln,1),jml=new Date(f.getFullYear(),f.getMonth()+1,0).getDate(),t=sasaran();
 let o=HARI.map(h=>`<b>${h.slice(0,3)}</b>`).join('')+'<span></span>'.repeat(f.getDay());
 for(let d=1;d<=jml;d++){const x=new Date(f.getFullYear(),f.getMonth(),d),ini=x.toDateString()===n.toDateString(),h=x>=tambah(n,0)&&t.akhir&&x<=t.akhir,g=set.guru&&x.getDay()===+set.ghari,selesai=t.akhir&&x.toDateString()===t.akhir.toDateString();
  o+=`<button data-tgl="${d}" aria-label="Tanggal ${d}" class="${ini?'ini ':''}${h?'haf ':''}${g?'guru ':''}${selesai?'akhir ':''}${pilih&&+pilih===+x?'dipilih':''}">${d}<small>${hijri(x,{day:'numeric'})}</small></button>`}
 return `<div class="card"><div class="kh2"><button data-bln="-1" aria-label="Bulan sebelumnya">‹</button><b>${f.toLocaleDateString('id-ID',{month:'long',year:'numeric'})}</b><button data-bln="1" aria-label="Bulan berikutnya">›</button></div><div class="kal">${o}</div><p><small><span class="kt haf"></span>hari hafalan <span class="kt guru"></span>murajaah ustadz <span class="kt akhir"></span>target selesai. Angka kecil = tanggal Hijriah. Ketuk tanggal untuk melihat jadwalnya.</small></p></div>`}
function shalat(){const n=new Date,d=pilih||tambah(n,0),j=jadwal(d),w=berikut(),izin=window.Notification&&Notification.permission==='granted';
 return head('Kalender','Jadwal tiap tanggal, target hafalan, dan pengaturan pengingat')+`<main>${kalender()}
<div class="card"><h3>${d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</h3><p><small>${hijri(d,{day:'numeric',month:'long',year:'numeric'})} · ${set.kota}</small></p>${j.map(x=>`<div class="wkt${+x.t===+w.t?' on':''}"><span>${x.nama}</span><b>${jm(x.t)}</b></div>`).join('')}${set.guru&&d.getDay()===+set.ghari?`<div class="wkt"><span>Murajaah dengan ustadz</span><b>${set.gjam.replace(':','.')}</b></div>`:''}<div class="chips"><button id="lokasi">📍 Pakai lokasi saya</button></div><p id="lk" role="status"><small>Dihitung di ponsel dengan kriteria Kemenag. Cocokkan dengan jadwal masjid setempat.</small></p></div>
<div class="card set"><h3>Target hafalan</h3><label>Ayat per hari<select data-set="perhari">${[1,2,3,5,7].map(v=>`<option ${v==set.perhari?'selected':''}>${v}</option>`).join('')}</select></label><label>Atau selesai pada tanggal<input type="date" data-set="target" value="${set.target}"></label><label>Waktu menghafal<select data-set="jam">${[['subuh','Sesudah Subuh'],['dzuhur','Sesudah Dzuhur'],['ashar','Sesudah Ashar'],['maghrib','Sesudah Maghrib'],['isya','Sesudah Isya']].map(v=>`<option value="${v[0]}" ${v[0]===set.jam?'selected':''}>${v[1]}</option>`).join('')}</select></label><p>${sasaran().teks}</p></div>
<div class="card set"><label class="cek"><input type="checkbox" data-set="guru" ${set.guru?'checked':''}> Ada jadwal murajaah dengan ustadz (boleh tidak)</label>${set.guru?`<label>Hari<select data-set="ghari">${HARI.map((h,i)=>`<option value="${i}" ${i==set.ghari?'selected':''}>${h}</option>`).join('')}</select></label><label>Jam<input type="time" data-set="gjam" value="${set.gjam}"></label>`:''}</div>
<div class="card set"><h3>Pengingat</h3>${set.ingat&&izin?'<span class="aktif">🔔 Pengingat aktif</span>':'<button class="pri" id="aktif">🔔 Aktifkan pengingat</button>'}<label class="cek"><input type="checkbox" data-set="ingat" ${set.ingat?'checked':''}> Berbunyi selama aplikasi terbuka</label><p>Agar tetap berbunyi saat aplikasi ditutup, simpan ke Kalender ponsel (30 hari ke depan).</p><button class="pri" id="ics">📅 Simpan ke Kalender ponsel</button></div>
<div class="card set"><label>Koreksi tanggal Hijriah<select data-set="adj">${[-2,-1,0,1,2].map(v=>`<option value="${v}" ${v==set.adj?'selected':''}>${v>0?'+':''}${v} hari</option>`).join('')}</select></label></div></main>`}
function agenda(tgl){const e=jadwal(tgl).filter(x=>x.nama!=='Terbit').map(x=>({t:x.t,j:'Waktu shalat '+x.nama,m:0}));
 const t=sasaran();if(t.s)e.push({t:jamHafal(tgl),j:`Hafalan Jendela Amma: ${t.n} ayat`,m:0});
 if(set.guru&&tgl.getDay()===+set.ghari){const[h,m]=set.gjam.split(':');e.push({t:new Date(tgl.getFullYear(),tgl.getMonth(),tgl.getDate(),+h,+m),j:'Murajaah dengan ustadz',m:60})}
 return e}
function ics(){const f=d=>d.toISOString().replace(/[-:]|\.\d+/g,'');let o=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Jendela Amma//ID','CALSCALE:GREGORIAN'];
 for(let i=0;i<30;i++)agenda(tambah(new Date,i)).forEach((e,k)=>{if(e.t<new Date)return;o.push('BEGIN:VEVENT',`UID:ja-${f(tambah(new Date,i)).slice(0,8)}-${k}@jendela`,`DTSTAMP:${f(new Date)}`,`DTSTART:${f(e.t)}`,`DTEND:${f(new Date(+e.t+15*60e3))}`,`SUMMARY:${e.j}`,'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${e.j}`,`TRIGGER:-PT${e.m}M`,'END:VALARM','END:VEVENT')});
 return o.concat('END:VCALENDAR').join('\r\n')}
let cek=Date.now(),lama='';
function detak(){const n=new Date,w=berikut(),s=Math.max(0,Math.round((w.t-n)/1000));$$('[data-cd]').forEach(x=>x.textContent=[s/3600,s/60%60,s%60].map(v=>String(Math.floor(v)).padStart(2,'0')).join(':'));
 if(set.ingat){const a=agenda(n),pra=a.filter(e=>e.j.startsWith('Waktu')).map(e=>({t:e.t,j:'10 menit lagi '+e.j.replace('Waktu shalat ',''),m:10}));const e=[...pra,...a].find(e=>{const t=+e.t-e.m*60e3;return t>cek&&t<=+n});if(e)ingatkan(e.j)}
 const kunci=w.nama+(Math.ceil((w.t-n)/6e4)<=10)+fase(n)[0];const ganti=lama&&lama!==kunci;lama=kunci;cek=+n;if(ganti&&/^(|#home)$/.test(location.hash))render(true);
 if($('#busur')&&n.getSeconds()===0)($('#busur').innerHTML=busur());cek=+n}
let ac;
function nada(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();[0,.45,.9].forEach(d=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+d;o.frequency.value=880;g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.4)})}catch(e){}}
function ingatkan(j){$('#ingat b').textContent=j;$('#ingat').hidden=false;nada();navigator.vibrate?.([300,150,300]);
 if(window.Notification&&Notification.permission==='granted')navigator.serviceWorker?.ready.then(r=>r.showNotification('Jendela Amma',{body:j,icon:'icons/192.png'})).catch(()=>{})}
/* navigasi */
let halLalu='';
/* panduan video */
const BAB=[[0, "Pembukaan"], [16, "Memasang di HP"], [28, "Memilih surah"], [33, "1. Pahami cerita"], [41, "2. Dengar dan tirukan"], [57, "3. Kata kunci"], [86, "4. Uji ingatan"], [102, "Sembunyikan teks"], [118, "Hukum bacaan"], [130, "Tadabbur"], [138, "5. Setor dan murajaah"], [147, "Kalender shalat"], [153, "Tanpa internet"], [171, "Penutup"]];
function video(){return head('Panduan','Cara memakai aplikasi, dengan suara')+`<main><div class="card"><video id="vid" controls playsinline preload="metadata" poster="video/sampul.jpg" src="video/panduan-1.mp4"></video><p><small>Sekitar 3 menit. Keraskan volume. Pertama kali perlu internet.</small></p></div><h2>Loncat ke bagian</h2><div class="bab">${BAB.map(b=>`<button data-bab="${b[0]}">▶ ${b[1]}</button>`).join('')}</div></main>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-bab]'),v=$('#vid');if(b&&v){v.currentTime=+b.dataset.bab;v.play();v.scrollIntoView({behavior:'smooth',block:'center'})}});
function render(tetap){
 const h=location.hash.slice(1)||'home',m=h.match(/^([sht])(\d+)(?:\.(\d+))?$/),s=m&&by[m[2]],y=scrollY;tutupKK();stop();
 $('#view').innerHTML=s?({s:surah,h:halaman,t:tadabbur})[m[1]](s):({progres,info,video,tajwid,shalat,tadabbur:tadList}[h]||home)();
 const f=fase(),st=document.documentElement.style;document.body.className=h==='home'?'beranda f-'+f[0]:'';['--l1','--l2','--tint'].forEach((k,i)=>st.setProperty(k,f[i+1]));
 const tab=s?(m[1]==='t'?'tadabbur':'progres'):h==='tajwid'||h==='video'?'info':h;
 $$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+tab));
 if(s&&m[1]!=='t'){store.s('last',s.n);muat(s.n).catch(()=>{})}
 detak();
 if(tetap===true)return scrollTo(0,y);
 scrollTo(0,0);
 if(s&&m[3]){const v=+m[3];const el=m[1]==='t'?$(`[data-t="${v}"]`):$(`[data-v="${v}"]`);if(el){el.classList.add('sorot');el.scrollIntoView({block:'center'})}}}
/* audio */
const audio=new Audio(),cache={},muatan={};let q=null,url;
const muat=n=>muatan[n]||(muatan[n]=fetch(`audio/${p3(n)}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>cache[n]=b).catch(e=>{delete muatan[n];throw e}));
function stop(){q=null;audio.pause();$('#player').hidden=true;$$('.main').forEach(x=>x.classList.remove('main'))}
function gagal(e){if(e?.name==='AbortError')return;q?.done?.();stop();$('#player').hidden=false;$('#now').textContent='Audio belum bisa diputar. Tekan ▶ sekali lagi.'}
function go(){const c=q;if(!c)return;
 if(c.v>c.b){if(--c.left>0)c.v=c.a;else{stop();return c.done?.()}}
 if(!cache[c.n])return void muat(c.n).then(()=>{if(q===c)go()},gagal);
 if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob([cache[c.n].slice(OFF[c.n][c.v-1],OFF[c.n][c.v])],{type:'audio/mpeg'}));audio.src=url;audio.play().catch(gagal);
 $('#player').hidden=!!K;$('#now').textContent=`${by[c.n].nama} · ayat ${c.v}`;
 $$('.main').forEach(x=>x.classList.remove('main'));const el=$(`[data-v="${c.v}"]`);if(el&&!K){el.classList.add('main');el.scrollIntoView({block:'center'})}}
audio.onended=()=>{if(q){q.v++;go()}};
/* aksi */
const zoom=d=>{z=Math.min(1.5,Math.max(.85,z+d));document.documentElement.style.setProperty('--z',z);store.s('z',z)};
const kini=()=>by[location.hash.match(/\d+/)?.[0]];
/* kupas huruf */
let hk=store.g('hk',0),KP=null;
const namaH=x=>x.h==='ة'?'ت':hamzah(x)?'ء':x.h==='ى'?(punya(x,SUK+VOK)?'ي':'ا'):x.h==='ه'?'هـ':x.h;
const bersih=(s,v)=>s.ayat[v-1][0].replace(/<\/?mark>/g,'');
function potongan(t,L,r){const x=L[r.j],kata=n=>{const a=L.find(y=>y.kata===n);if(!a)return'';const b=L.find(y=>y.kata===n+1);return t.slice(a.i,b?b.i:t.length).trim()};
 const sambung=['izh','idg','idb','iql','ikh','iks','idm','izs','mja','mst'].includes(r.k)&&!L.slice(r.j+1).some(y=>y.kata===x.kata&&y.m);
 return kata(x.kata)+(sambung?' '+kata(x.kata+1):'')}
function daftarHk(s,v,semua){const t=bersih(s,v),{L,R}=hukum(t);
 return R.filter(r=>r.k!=='w'&&(semua||r.k!=='mth')).map(r=>`<button class="hkc hk-${H_INFO[r.k][2]}" data-kupas="${v}" data-j="${r.j}"><span class="a" lang="ar">${potongan(t,L,r)}</span><span>${H_INFO[r.k][0]}</span></button>`).join('')}
const blokHk=(s,v)=>`${hk?`<div class="hkd">${daftarHk(s,v)||'<small>Tidak ada hukum khusus di ayat ini.</small>'}</div>`:''}<button class="kupas" data-kupas="${v}">🔍 Kupas huruf ayat ${v}</button>`;
const saklarHk=()=>`<div class="chips"><button class="${hk?'pri':''}" data-hk="1" aria-pressed="${!!hk}">${hk?'✓ Hukum bacaan tampil':'Tampilkan hukum bacaan'}</button></div>`;
function tutupKP(){if(!KP)return;KP=null;$('#kp').remove();document.body.style.overflow=''}
function bukaKP(s,v,j){tutupKP();stop();const t=bersih(s,v),{L,R}=hukum(t);KP={s,v,t,L,R};document.body.style.overflow='hidden';
 let ay='',akhirI=0;L.forEach((x,k)=>{const r=R.find(q=>q.j===k&&q.k!=='w'&&q.k!=='mth');ay+=t.slice(akhirI,x.i)+`<span class="hh${r?' hk-'+H_INFO[r.k][2]:''}" data-c="${k}">${t.slice(x.i,x.j)}</span>`;akhirI=x.j});ay+=t.slice(akhirI);
 document.body.insertAdjacentHTML('beforeend',`<div id="kp" role="dialog" aria-label="Kupas huruf"><div class="kh"><b>${s.nama} : ${v}</b><button data-tutup="1" aria-label="Tutup">✕ Tutup</button></div><div class="isi"><p><small>Ketuk huruf pada ayat, atau ketuk nama hukum di bawah.</small></p><div class="arab besar-ar" lang="ar" dir="rtl">${ay}</div><div id="kp-info" aria-live="polite"></div><h3>Hukum bacaan ayat ini</h3><div class="hkd">${daftarHk(s,v,true)}</div><p><small>Dihitung otomatis dari harakat teks (riwayat Hafs). Cocokkan dengan guru.</small></p></div></div>`);
 KP.pilih=c=>{const x=L[c];$$('#kp .hh').forEach(e=>e.classList.toggle('pilih',+e.dataset.c===c));
  const h=DATA.HURUF.find(q=>q[0]===namaH(x)),rs=R.filter(q=>q.j===c);
  $('#kp-info').innerHTML=`<div class="card">${rs.map(q=>q.k==='w'?`<p><b>Tanda waqaf ${H_WAQAF[q.c][0]}</b><br>${H_WAQAF[q.c][1]}</p>`:`<p><b class="hk-${H_INFO[q.k][2]}">${H_INFO[q.k][0]}</b><br>${H_INFO[q.k][1]}<br><span class="arab kcl" lang="ar">${potongan(t,L,q)}</span></p>`).join('')||'<p>Huruf ini dibaca sesuai harakatnya.</p>'}<button class="pri" data-play="${v},${v}">▶ Dengar ayat</button></div>${h?'<div class="card">'+h[1]+'</div>':''}`;
  $('#kp-info').scrollIntoView({behavior:'smooth',block:'nearest'})};
 if(j!==undefined)KP.pilih(j)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-kupas],[data-hk],#kp [data-c],#kp [data-tutup]');if(!t)return;const d=t.dataset;
 if(d.tutup){stop();tutupKP()}else if(d.hk){hk=hk?0:1;store.s('hk',hk);render(true)}
 else if(t.closest('#kp'))KP.pilih(+(d.c??d.j));
 else bukaKP(kini(),+d.kupas,d.j===undefined?undefined:+d.j)});
addEventListener('hashchange',tutupKP);
document.addEventListener('click',e=>{const t=e.target.closest('[data-hf]');if(!t)return;const k=$('#kartu-huruf');k.innerHTML=DATA.HURUF[t.dataset.hf][1];k.hidden=false;$$('[data-hf]').forEach(x=>x.setAttribute('aria-pressed',x===t));k.scrollIntoView({behavior:'smooth',block:'start'})});
document.addEventListener('click',async e=>{const t=e.target.closest('button,.ayat,.m-ay,mark,label,input,a');if(!t)return;const s=kini(),d=t.dataset;
 if(t.closest('#kk'))aksiKK(t);
 else if(t.tagName==='MARK'){const v=t.closest('[data-v]');if(v&&!t.closest('.m-kk'))location.hash=`t${s.n}.${v.dataset.v}`;else v?.classList.toggle('buka')}
 else if(d.fav){fav[d.fav]?delete fav[d.fav]:fav[d.fav]=1;store.s('fav',fav);render(true)}
 else if(d.lulus){const x=by[d.lulus],l=lulus(x);if(l&&!confirm(`Hapus tanda hafal Surat ${x.nama}?`))return;x.ayat.forEach((_,i)=>l?delete hafal[x.n+':'+(i+1)]:hafal[x.n+':'+(i+1)]=1);store.s('hafal',hafal);render(true)}
 else if(d.saring){saring=d.saring;store.s('saring',saring);render(true)}
 else if(d.tw!==undefined){tw=+d.tw;store.s('tw',tw);render(true)}
 else if(d.peta)$('#p'+d.peta).scrollIntoView({block:'start'});
 else if(d.tgl){const k=new Date;pilih=new Date(k.getFullYear(),k.getMonth()+bln,+d.tgl);render(true)}
 else if(d.bln){bln+=+d.bln;render(true)}
 else if(d.kk)bukaKK(s);
 else if(d.play){const[a,b]=d.play.split(',').map(Number);q={n:s.n,a,b,v:a,left:rep};go()}
 else if(t.classList.contains('m-ay')){const v=+d.v;q={n:s.n,a:v,b:v,v,left:rep};go()}
 else if(d.mode!==undefined){mode=d.mode;store.s('mode',mode);$('#ayat').className=mode;$$('[data-mode]').forEach(x=>x.classList.toggle('on',x===t));$$('.ayat').forEach(x=>x.classList.remove('buka'))}
 else if(d.z)zoom(+d.z);
 else if(t.id==='stop')stop();
 else if(t.id==='tutup-ingat')$('#ingat').hidden=true;
 else if(t.id==='aktif'){set.ingat=true;store.s('set',set);nada();const izin=window.Notification?await Notification.requestPermission():'denied';if(izin==='granted')render(true);else t.textContent='✓ Berbunyi saat aplikasi terbuka'}
 else if(t.id==='lokasi'){$('#lk').textContent='Mencari lokasi…';if(!navigator.geolocation)return $('#lk').textContent='Ponsel ini tidak memberi lokasi.';navigator.geolocation.getCurrentPosition(p=>{Object.assign(set,{lat:+p.coords.latitude.toFixed(3),lng:+p.coords.longitude.toFixed(3),kota:'Lokasi saya'});store.s('set',set);render(true)},()=>$('#lk').textContent='Lokasi tidak diizinkan. Tetap memakai '+set.kota+'.')}
 else if(t.id==='ics'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics()],{type:'text/calendar'}));a.download='jendela-amma-pengingat.ics';a.click();t.textContent='✓ Berkas dibuat. Buka berkasnya, lalu pilih Kalender.'}
 else if(t.id==='install'&&deferred){deferred.prompt();deferred=null}
 else if(t.id==='bagi'){const url=location.origin+location.pathname;if(navigator.share)navigator.share({title:'Jendela Amma',text:'Hafal Juz 30 lewat cerita, tadabbur, dan kata kunci',url}).catch(()=>{});else (navigator.clipboard?.writeText(url)||Promise.reject()).then(()=>$('#bg').textContent='Tautan disalin.',()=>$('#bg').textContent=url)}
 else if(t.id==='unduh'){t.disabled=true;let k=0;try{const c=await caches.open('ja-audio-af');for(const x of S){const u=`audio/${p3(x.n)}.mp3`;if(!await c.match(u))await c.add(u);$('#st').textContent=`${++k} / ${S.length} surat`}$('#st').textContent='Selesai. Siap dipakai tanpa internet.'}catch(err){$('#st').textContent='Belum bisa diunduh di sini. Buka versi terpasang, lalu coba lagi.';t.disabled=false}}
 else if(t.classList.contains('ayat'))t.classList.toggle('buka')});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;
 if(t.id==='rep'){rep=+t.value;store.s('rep',rep)}
 if(d.h){const s=kini(),k=s.n+':'+d.h;t.checked?hafal[k]=1:delete hafal[k];store.s('hafal',hafal);const b=$('[data-lulus]');if(b){const l=lulus(s);b.classList.toggle('on',l);b.textContent=l?'✓ Sudah hafal':'○ Tandai sudah hafal'}}
 if(d.trk){trk[d.trk]=t.checked;store.s('trk',trk)}
 if(d.set){set[d.set]=t.type==='checkbox'?t.checked:['perhari','adj'].includes(d.set)?+t.value:t.value;if(d.set==='perhari')set.target='';store.s('set',set);if(d.set==='ingat'&&t.checked&&window.Notification)Notification.requestPermission();render(true)}});
/* sinkron antar gadget */
const SYNC_URL='https://sinkron.masihkahadaasa.com/',HURUF='23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const ATUR={perhari:2,target:'',jam:'subuh',guru:false,ghari:'6',gjam:'08:00'};
let kode=store.g('kode',''),status='',antre,sibuk;
const rapi=k=>k.slice(0,5)+'-'+k.slice(5);
function datar(){const o={};for(const k in hafal)o['h:'+k]=1;for(const k in fav)o['f:'+k]=1;for(const k in trk)if(trk[k])o['t:'+k]=1;
 const m=store.g('meta',{});for(const k in ATUR)if(set[k]!==ATUR[k]||m['s:'+k])o['s:'+k]=set[k];return o}
function catat(){const m=store.g('meta',{}),o=datar(),t=Date.now();let baru=0;
 for(const k in o)if(!m[k]||m[k][0]!==o[k]){m[k]=[o[k],t];baru=1}
 for(const k in m)if(!(k in o)&&m[k][0]!==0&&k[0]!=='s'){m[k]=[0,t];baru=1}
 if(baru)store.s('meta',m);return baru}
function terap(items){const m=store.g('meta',{});for(const k in items)if(!m[k]||items[k][1]>m[k][1])m[k]=items[k];
 const sebelum=JSON.stringify([hafal,fav,trk,set]),peta={h:hafal,f:fav,t:trk};
 for(const k in m){const j=k[0],n=k.slice(2),v=m[k][0];if(j==='s'){if(n in ATUR)set[n]=v}else if(v)peta[j][n]=j==='t'?true:1;else delete peta[j][n]}
 store.s('meta',m);store.s('hafal',hafal);store.s('fav',fav);store.s('trk',trk);store.s('set',set);
 return sebelum!==JSON.stringify([hafal,fav,trk,set])}
const tulis=t=>{status=t;const e=$('#sst');if(e)e.textContent=t};
async function sinkron(baru){if(!kode)return false;if(sibuk){antreSinkron();return false}sibuk=true;const dipakai=kode;
 try{catat();tulis('Menyinkronkan…');
  const r=await fetch(SYNC_URL,{method:'POST',keepalive:true,headers:{'content-type':'application/json'},body:JSON.stringify({kode:dipakai,baru:!!baru||!!store.g('pending',0),items:store.g('meta',{})})});
  if(dipakai!==kode)return false;
  if(r.status===404){tulis('Kode tidak ditemukan. Periksa lagi.');return 404}
  if(!r.ok)throw 0;const d=await r.json();catat();const ubah=terap(d.items);store.s('pending',0);
  tulis('✓ Tersinkron '+new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}));
  if(ubah&&!q&&!K&&!/^(INPUT|SELECT)$/.test(document.activeElement?.tagName))render(true);return true}
 catch(e){tulis('Belum tersambung. Akan dicoba lagi saat ada internet.');return false}
 finally{sibuk=false}}
const antreSinkron=()=>{clearTimeout(antre);antre=setTimeout(sinkron,2500)};
const kartuSinkron=()=>`<div class="card sinkron"><b>Sinkron antar gadget</b>${kode?`<p>Kode Anda:</p><p class="kode">${rapi(kode)}</p><p>Masukkan kode ini di gadget lain. Jangan dibagikan kepada orang lain.</p><button class="pri" data-sk="kirim">Kirim kode ke gadget saya</button> <button data-sk="kini">Sinkronkan sekarang</button> <button data-sk="putus">Putuskan</button>`:`<p>Catatan hafalan, favorit, dan target bisa dibuka di HP atau tablet lain. Tanpa email dan password.</p><button class="pri" data-sk="buat">Buat kode baru</button><p><label for="skode">Sudah punya kode?</label><br><input id="skode" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="14" placeholder="ABCDE-FGHJK"> <button data-sk="masuk">Pakai kode</button></p>`}<p id="sst" role="status">${status}</p></div>`;
async function pakai(masukan){const k=masukan.toUpperCase().replace(/[^A-Z0-9]/g,'');
 if(k.length!==10||[...k].some(c=>!HURUF.includes(c)))return tulis('Kode terdiri dari 10 huruf dan angka. Periksa lagi.');
 kode=k;store.s('meta',{});store.s('pending',0);const h=await sinkron();
 if(h===true){store.s('kode',kode);render(true)}else{kode='';store.s('meta',{});const s=status;render(true);tulis(s)}}
function aksiSinkron(a){
 if(a==='buat'){kode=[...crypto.getRandomValues(new Uint32Array(10))].map(n=>HURUF[n%HURUF.length]).join('');store.s('kode',kode);store.s('meta',{});store.s('pending',1);status='';render(true);sinkron()}
 else if(a==='masuk')pakai($('#skode').value);
 else if(a==='kini')sinkron();
 else if(a==='putus'){if(!confirm('Putuskan sinkron di gadget ini? Catatan di gadget ini tetap ada. Simpan dulu kodenya bila ingin menyambung lagi.'))return;kode='';status='';store.s('kode','');store.s('meta',{});store.s('pending',0);render(true)}
 else if(a==='kirim'){const t='Kode sinkron Jendela Amma saya: '+rapi(kode)+'\nBuka jendela.masihkahadaasa.com, pilih Lainnya, lalu Pakai kode.';
  if(navigator.share)navigator.share({text:t}).catch(()=>{});else (navigator.clipboard?.writeText(rapi(kode))||Promise.reject()).then(()=>tulis('Kode disalin.'),()=>tulis('Catat kode di atas.'))}}
document.addEventListener('click',e=>{const t=e.target.closest('[data-sk]');if(t)return aksiSinkron(t.dataset.sk);setTimeout(()=>{if(kode&&catat())antreSinkron()},50)});
document.addEventListener('change',()=>setTimeout(()=>{if(kode&&catat())antreSinkron()},50));
document.addEventListener('visibilitychange',()=>{if(kode)sinkron()});addEventListener('hashchange',()=>{if(kode&&/^(#home|#progres|#info)?$/.test(location.hash))antreSinkron()});addEventListener('online',()=>sinkron());
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;if(/^(#home|#info)?$/.test(location.hash))render(true)});
addEventListener('appinstalled',()=>{deferred=null});addEventListener('hashchange',()=>render());zoom(0);render();setInterval(detak,1000);if(kode)sinkron();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
