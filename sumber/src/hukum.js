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
