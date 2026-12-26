import sys,json,re,base64,io,glob,os,html,shutil,hashlib
sys.path[:0]=['/home/claude/v2/build','/home/claude/build']
from PIL import Image,ImageDraw,ImageFilter
# pakai ulang data dan konversi Latin dari pembangun ebook
B=open('/home/claude/v2/build/build.py').read()
exec(B[:B.index('import glob,os\nIM=')])
exec(B[B.index('BAG=['):B.index('body=[];toc=')])
from c3 import T
from kata import K
from paham import P
def words(t):
    out=[]
    for w in t.split():
        if out and (not re.search('[\u0621-\u064a\u0671]',w) or out[-1]=='۞'): out[-1]+=' '+w
        else: out.append(w)
    return out
lt=lambda t:re.sub(r'\{(.+?)\}',r'<u>\1</u>',E(t,quote=False))
ns={}
A=open('/home/claude/v2/build/art2.py').read()
exec(A[:A.index('assert sum(len')].replace('/v2/art/audio/','/v2/app/audio/').replace('/home/claude/au/r/data/Ghamadi_40kbps/','/home/claude/au/alafasy/'),ns)
off=ns['off']
assert sum(len(v)-1 for v in off.values())==564
m=lambda s:E(s,quote=False).replace('ﷺ','<span class="sw">ﷺ</span>')
IM={int(os.path.basename(f)[:3]):f for f in glob.glob('/home/claude/v2/il/[0-9]*.png')}
def jpg(f,w,out):
    im=Image.open(f).convert('RGB'); im.thumbnail((w,w)); im.save(out,'JPEG',quality=74)
os.chdir('/home/claude/v2/app')
for n,f in IM.items(): jpg(f,960,f'img/{n:03d}.jpg')
jpg('/home/claude/v2/il/cover.png',960,'img/cover.jpg')
S_=[];no=0
for bn,hi,lo,_ in BAG:
    for n in range(hi,lo-1,-1):
        title,story,scenes,bekal,tanya=S[n];jw=''
        mm=re.search(r'\s*\((?:jawab: )?([^)]*)\)$',tanya)
        if mm and n in(109,84): jw=mm[1];tanya=tanya[:mm.start()]
        ad=[]
        for sc in scenes.split('|'):
            r,l=sc.split(':',1);x,_,y=r.partition('-');ad.append({'a':int(x),'b':int(y or x),'l':m(l),'p':m(P[n].split('|')[len(ad)])})
        ay=[]
        for v,q in enumerate(D[n],1):
            r,la,ar_=K[n].split(';')[v-1].split('|');x,_,y=r.partition('-');x,y=int(x),int(y or x)
            W=words(q['verse_arabic']); key=' '.join(W[x:y+1])
            arab=' '.join([E(z) for z in W[:x]]+['<mark>'+E(key)+'</mark>']+[E(z) for z in W[y+1:]])
            w=q['verse_arabic'].split()
            ay.append([arab,conv(latin[n][v-1]['tr']),E(q['verse_bahasa']),w[1] if w[0]=='۞' else w[0],[E(key),lt(la),E(ar_,quote=False)]])
        S_.append(dict(n=n,bag=bn.replace('Jendela ','Bagian: '),nama=NM[n],judul=title,cerita=[m(p) for p in story.split('\n\n')],adegan=ad,ayat=ay,frasa=frasa[n],bekal=m(bekal),tanya=m(tanya),jawab=m(jw),tad=m(T[n][0]),muh=m(T[n][1])))
assert len(S_)==37
_mk=json.load(open('/home/claude/v2/tajwid/makhraj.json'))
TJ=json.load(open('/home/claude/v2/tajwid/tj.json'))
data=dict(BHS=json.load(open('/home/claude/v2/tajwid/bahasa.json')),DALAM=json.load(open('/home/claude/v2/tajwid/dalam.json')),HURUF=json.load(open('/home/claude/v2/tajwid/huruf.json')),MATERI=json.load(open('/home/claude/v2/tajwid/materi.json')),INTI=json.load(open('/home/claude/v2/tajwid/inti.json')),TJ=TJ,S=S_,OFF=off,IMG={n:f'img/{n:03d}.jpg' for n in IM},COVER='img/cover.jpg',LOGO='icons/192.png')
refs='''<div class="card"><b>Cara belajar satu surat</b><ol><li>Lihat gambar, baca cerita.</li><li>Baca penjelasan adegan, lalu tekan <i>Keluarkan kata kunci</i> dan hafalkan rangkaiannya.</li><li>Dengar satu adegan 3–7 kali.</li><li>Tirukan per ayat, lalu sambung.</li><li>Tutup teks (<i>Kata awal</i>), tulis atau ucapkan.</li><li>Setor kepada guru atau teman, uji lagi hari ke-3 dan ke-7.</li></ol><p>Ketuk ayat yang tertutup untuk membukanya.</p></div>
<div class="card"><b>Huruf Latin</b><p>aa, ii, uu dibaca panjang. Garis bawah: <u>h</u> = ح, <u>sh</u> = ص, <u>dh</u> = ض, <u>th</u> = ط, <u>zh</u> = ظ, <u>dz</u> = ذ. Latin hanya alat bantu; benarkan bacaan lewat audio dan guru.</p></div>
<div class="card"><b>Sumber teks, audio, gambar</b><ul><li>Teks Arab dan terjemahan: mushaf Kementerian Agama RI (paket data <i>quran-kemenag</i>).</li><li>Transliterasi: <i>Al-Quran-ID-API</i> (bachors), disesuaikan secara otomatis.</li><li>Audio: Mishary Rashid Alafasy, potongan per ayat koleksi EveryAyah (everyayah.com).</li><li>Huruf Arab: Scheherazade New (SIL, lisensi OFL).</li><li>Penanda warna tajwid: data <i>Quran.com</i> (teks uthmani tajweed) melalui paket <i>react-native-quran-tajweed</i> (MIT), dipindahkan otomatis ke teks Kemenag. Sebagian kecil huruf mungkin tidak tertandai; cocokkan dengan mushaf tajwid dan guru.</li><li>Rujukan tema tadabbur: modul <i>Quran Mapping</i> Juz 30 (merujuk Syaikh Adil Muhammad Khalil, <i>The Clear Quran</i>, dan <i>Tafhim al-Quran</i>), ditulis ulang dengan bahasa sendiri.</li><li>Peta konsep, kaitan antarsurah, dan pendalaman frasa: disusun dengan merujuk Lilyan Puspita dkk., <i>Quran Mapping/Quran Roadmap</i> Juz 30 (Pustaka Saga), dirumuskan ulang dengan bahasa sendiri. Renungan dan amalan adalah susunan aplikasi ini; periksakan kepada guru.</li><li>Keindahan bahasa: terinspirasi Ahmad Sachowi dan Saiful Rachman Tarigan, <i>Tafsir Keajaiban Bahasa Al-Qur\'an</i> (2026), dipilih dan dicocokkan dengan Ibnu \'Asyur, <i>At-Tahrir wa At-Tanwir</i>, lalu ditulis ulang.</li><li>Ilustrasi: disediakan penyusun.</li></ul></div>
<div class="card"><b>Rujukan tafsir, tadabbur, dan hafalan</b><ul><li>As-Sa‘di, <i>Tafseer as-Sa‘di</i>, jilid 10.</li><li>HAMKA, <i>Tafsir Al-Azhar</i>, Juz 30.</li><li>Abu Hafizhah Irfan, <i>Tafsir Juz ‘Amma</i>.</li><li>Farhan Abdul Majiid, <i>Tadabbur Al Quran: Surat Al Fatihah dan Juz ‘Amma</i>, 2023.</li><li>Omar Suleiman dan Ismail Kamdar, <i>Qur’an 30 for 30</i>.</li><li><i>Quran Roadmap</i>, Pustaka Saga, 2025.</li><li><i>Tadabbur: Langkah Praktis Bersama Al-Quran</i>, Seri 1, Qurota.</li><li>LPMQ Kementerian Agama RI, <i>Juz ‘Amma Isyarat Metode Kitabah</i>.</li><li>Nor Kandir, <i>Agar Hafal 30 Juz Seperti Al-Fatihah</i>, Pustaka Syabab, 2021.</li><li>Hj Mohamad Idrakisyah, <i>Juz Amma</i>.</li></ul><p><small>Penjelasan ayat per adegan disusun dengan mengacu antara lain pada <i>Quran Roadmap</i> (Juz 30) dan ditulis dengan bahasa sendiri. Kata kunci tiap ayat adalah pilihan penyusun sebagai alat bantu hafalan. Cerita dan tadabbur ditulis ulang sebagai sari, bukan kutipan, dan belum dicocokkan baris demi baris dengan semua rujukan. Periksa hadis dan tafsir pada sumber aslinya sebelum disampaikan dalam kajian.</small></p></div>
<div class="card"><p>Disusun oleh Agung Sapta Adi, Cherryfarm Institute</p><p><a href="https://masihkahadaasa.com/">masihkahadaasa.com</a> · <a href="https://cherryfarm.masihkahadaasa.com/">Kumpulan Ebook</a></p></div>'''
font=base64.b64encode(open('/home/claude/build/f/package/files/scheherazade-new-arabic-400-normal.woff2','rb').read()).decode()
css=f"@font-face{{font-family:SchN;src:url(data:font/woff2;base64,{font}) format('woff2')}}\n"+open('../src/style.css').read()
js=open('../src/app.js').read()
def page(head,style,scripts):
    return f'''<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Jendela Amma</title>
<meta name="claude:search" content="Jendela Amma: aplikasi belajar menghafal Juz 30 lewat cerita, tadabbur, teks ayat, dan audio. Pengguna memutar ayat, menutup teks untuk menguji, dan mencentang hafalan.">
{head}{style}</head><body>
<div id="view"></div><div id="panduan" hidden>{refs}</div>
<div id="player" hidden><span id="now" role="status"></span><button id="stop">■ Stop</button></div>
<div id="ingat" role="alert" hidden><b></b><button id="tutup-ingat">Tutup</button></div>
<nav><a href="#home"><span>⌂</span>Beranda</a><a href="#tadabbur"><span>✎</span>Tadabbur</a><a href="#progres"><span>✓</span>Hafalan</a><a href="#shalat"><span>▦</span>Kalender</a><a href="#info"><span>☰</span>Lainnya</a></nav>
{scripts}</body></html>'''
dj='const DATA='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';'
open('data.js','w').write(dj); open('app.js','w').write(js); open('style.css','w').write(css)
open('index.html','w').write(page('<meta name="theme-color" content="#1F5F7A"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icons/48.png"><link rel="apple-touch-icon" href="icons/180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Jendela Amma"><meta name="description" content="Hafal Juz 30 lewat cerita, tadabbur, dan kata kunci"><meta property="og:title" content="Jendela Amma"><meta property="og:description" content="Hafal Juz 30 lewat cerita, tadabbur, dan kata kunci"><meta property="og:type" content="website"><meta property="og:url" content="https://jendela.masihkahadaasa.com/"><meta property="og:image" content="https://jendela.masihkahadaasa.com/img/bagikan.png">','<link rel="stylesheet" href="style.css">','<script src="data.js"></script><script src="app.js"></script>'))
os.system('cd /home/claude/v2 && python3 logo/buat.py')
json.dump({"id":"./","name":"Jendela Amma — Hafalan Juz 30","short_name":"Jendela Amma","description":"Menghafal Juz 30 lewat cerita dan tadabbur","lang":"id","start_url":"./","scope":"./","display":"standalone","orientation":"portrait","background_color":"#F1F8F6","theme_color":"#1F5F7A","icons":[{"src":"icons/192.png","sizes":"192x192","type":"image/png"},{"src":"icons/512.png","sizes":"512x512","type":"image/png"},{"src":"icons/512m.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open('manifest.webmanifest','w'),ensure_ascii=False,indent=1)
shell=['./','index.html','style.css','app.js','data.js','manifest.webmanifest','icons/48.png','icons/180.png','icons/192.png','icons/512.png','img/cover.jpg']+[f'img/{n:03d}.jpg' for n in sorted(IM)]
ver=hashlib.sha1((dj+js+css).encode()).hexdigest()[:8]
open('sw.js','w').write(f'''const V='ja-{ver}',SHELL={json.dumps(shell)};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ja-')&&x!==V&&x!=='ja-audio-af').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
const video=u.pathname.endsWith('.mp4'),nama=video||u.pathname.endsWith('.mp3')?'ja-audio-af':V;
e.respondWith(caches.open(nama).then(async c=>{{let x=await c.match(u.pathname);if(!x&&!video)x=await c.match(r);if(!x){{x=await fetch(video?u.pathname:r);if(x.status===200)await c.put(video?u.pathname:r,x.clone())}}
const g=video&&x.status===200&&/bytes=(\\d*)-(\\d*)/.exec(r.headers.get('range')||'');if(!g)return x;
const d=await x.arrayBuffer(),a=+g[1]||0,z=g[2]?Math.min(+g[2],d.byteLength-1):d.byteLength-1;
return new Response(d.slice(a,z+1),{{status:206,headers:{{'Content-Type':'video/mp4','Content-Range':`bytes ${{a}}-${{z}}/${{d.byteLength}}`,'Content-Length':z-a+1,'Accept-Ranges':'bytes'}}}})}}))}});
''')
os.makedirs('video',exist_ok=True)
shutil.copy('/home/claude/v2/video/Tutorial-Jendela-Amma.mp4','video/panduan-1.mp4');shutil.copy('/home/claude/v2/video/sampul.jpg','video/sampul.jpg')
open('PASANG.txt','w').write('''Jendela Amma - cara menayangkan dan memasang

1. Unggah SELURUH isi folder ini ke satu alamat HTTPS, misalnya folder /jendela-amma/ di situs Anda
   atau proyek Cloudflare Pages baru (Upload assets, seret foldernya).
2. Buka alamat itu di Chrome ponsel, tunggu halaman terbuka penuh.
3. Menu (titik tiga) > Instal aplikasi / Tambahkan ke layar utama.
4. Di aplikasi: menu Sumber > Unduh semua audio, agar bisa dipakai tanpa internet.

Membuka index.html langsung dari berkas ponsel tidak akan bisa dipasang dan audionya tidak berbunyi.
''')
# pratinjau satu berkas untuk artifact (audio tetap berkas terpisah)
u=lambda f:'data:image/jpeg;base64,'+base64.b64encode(open(f,'rb').read()).decode()
pv=dict(data,LOGO='data:image/png;base64,'+base64.b64encode(open('icons/192.png','rb').read()).decode(),IMG={n:u(f'img/{n:03d}.jpg') for n in IM},COVER=u('img/cover.jpg'))
safe=lambda s:s.replace('</','<\\/')
open('/home/claude/v2/art/index.html','w').write(page('',f'<style>{css}</style>','<script>const DATA='+safe(json.dumps(pv,ensure_ascii=False,separators=(',',':')))+';</script><script>'+js.replace("if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});","")+'</script>'))
os.system('cd /home/claude/v2 && rm -f Jendela-Amma-Aplikasi.zip && zip -qr Jendela-Amma-Aplikasi.zip app')
print(ver,os.path.getsize('/home/claude/v2/Jendela-Amma-Aplikasi.zip')//1024//1024,'MB',os.path.getsize('/home/claude/v2/art/index.html')//1024,'KB')
