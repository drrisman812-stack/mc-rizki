import {useEffect,useState} from 'react';import {motion,AnimatePresence} from 'framer-motion';import Lenis from 'lenis';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {CFG,SV} from './content.js';import {scene} from './scene.js';gsap.registerPlugin(ScrollTrigger);
const NAV=[['tentang','Tentang'],['layanan','Layanan'],['galeri','Galeri'],['video','Video'],['ulasan','Ulasan'],['booking','Booking'],['kontak','Kontak']];
const FIELDS=[['nama','Nama lengkap'],['hp','Nomor WhatsApp Anda','tel'],['email','Email (opsional)','email'],['jenis','Jenis acara','s'],['tgl','Tanggal acara','date'],['jam','Jam mulai','time'],['lok','Lokasi acara'],['tamu','Perkiraan tamu','number'],['dur','Durasi (jam)','number'],['tema','Tema / konsep acara'],['bhs','Bahasa','b'],['info','Catatan tambahan']],OPT=['email','tema','info','bhs'];
const Sec=({id,dk,children})=><section id={id} className={dk?'dk':''}>{children}</section>;
const H=({a,b})=><h2 data-rv>{a} <i className="gold">{b}</i></h2>;
function Booking(){const[v,setV]=useState({bhs:'Indonesia'}),[er,setEr]=useState({}),[out,setOut]=useState('');
const go=()=>{const d=new Date(),td=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),e={};
FIELDS.forEach(([k])=>{const x=(v[k]||'').trim();let m='';if(!x&&!OPT.includes(k))m='Wajib diisi';else if(k==='hp'&&!/^(\+62|62|0)8\d{7,12}$/.test(x))m='Contoh: 081234567890';else if(k==='email'&&x&&!/^\S+@\S+\.\S+$/.test(x))m='Format email belum benar';else if(k==='tgl'&&x<td)m='Tanggal sudah lewat';else if((k==='tamu'||k==='dur')&&!/^[1-9]\d*$/.test(x))m='Isi angka lebih dari 0';if(m)e[k]=m});
setEr(e);if(Object.keys(e).length)return setOut('');
setOut(['Halo, saya ingin menanyakan ketersediaan MC.','',...FIELDS.map(([k,l])=>`${l}: ${(v[k]||'').trim()||'-'}`),'','Mohon info ketersediaan dan paket. Terima kasih.'].join('\n'))};
const link=/^\d{9,15}$/.test(CFG.wa)&&'https://wa.me/'+CFG.wa+'?text='+encodeURIComponent(out);
return <><div className="g" data-rv>{FIELDS.map(([k,l,t='text'])=><label key={k}>{l}
{t==='s'?<select value={v[k]||''} onChange={e=>setV({...v,[k]:e.target.value})} aria-invalid={!!er[k]}><option value="">Pilih</option>{SV.map(s=><option key={s[0]}>{s[0]}</option>)}</select>
:t==='b'?<select value={v[k]} onChange={e=>setV({...v,[k]:e.target.value})}><option>Indonesia</option><option>Inggris</option><option>Dwibahasa</option></select>
:<input type={t} value={v[k]||''} onChange={e=>setV({...v,[k]:e.target.value})} aria-invalid={!!er[k]}/>}<small>{er[k]}</small></label>)}</div>
<p><button className="btn" onClick={go}>Susun pesan WhatsApp</button></p>
{out&&<div role="status"><p>Periksa pesan ini, lalu buka WhatsApp dan tekan kirim. Jadwal belum terkonfirmasi sampai MC membalas.</p><pre>{out}</pre>{link?<a className="btn pill" href={link} target="_blank" rel="noopener noreferrer">Buka WhatsApp ↗</a>:<p className="dim">Nomor WhatsApp MC belum diatur di src/content.js.</p>}</div>}</>}
function Reviews(){const[rv,setRv]=useState(()=>{try{return JSON.parse(localStorage.getItem('ulasan')||'[]')}catch{return[]}}),[f,setF]=useState({n:'',p:'',k:SV[0][0],r:5}),[e,setE]=useState({});
const send=()=>{const x={n:f.n.trim()<2&&'Isi nama Anda',p:f.p.trim().length<10&&'Tulis minimal 10 karakter'};setE(x);if(x.n||x.p)return;const l=[{...f,n:f.n.trim(),p:f.p.trim()},...rv];setRv(l);try{localStorage.setItem('ulasan',JSON.stringify(l))}catch{}setF({...f,p:''})};
return <div className="g"><div>{rv.length?rv.map((x,i)=><div className="cm" key={i}><p className="mono">{'★'.repeat(x.r)} · {x.k}</p><p>{x.p}</p><p className="mono">— {x.n}</p></div>):<div className="cm"><p>Belum ada ulasan. Jadilah yang pertama.</p></div>}</div>
<div><label>Nama<input maxLength={60} value={f.n} onChange={x=>setF({...f,n:x.target.value})}/></label><small>{e.n}</small>
<label>Jenis acara<select value={f.k} onChange={x=>setF({...f,k:x.target.value})}>{SV.map(s=><option key={s[0]}>{s[0]}</option>)}</select></label>
<label>Penilaian<select value={f.r} onChange={x=>setF({...f,r:+x.target.value})}>{[5,4,3,2,1].map(n=><option key={n}>{n}</option>)}</select></label>
<label>Kesan dan saran<textarea rows={4} maxLength={500} value={f.p} onChange={x=>setF({...f,p:x.target.value})}/></label><small>{e.p}</small>
<button className="btn" onClick={send}>Kirim ulasan</button><small className="dim">Tersimpan di perangkat ini. Agar tampil untuk semua pengunjung perlu database.</small></div></div>}
export default function App(){const pic=CFG.portrait,vid=CFG.video,[open,setOpen]=useState(false),[no,setNo]=useState(0),[cat,setCat]=useState('Semua');
useEffect(()=>{try{scene(document.getElementById('bg'))}catch(e){console.warn('3D tidak tersedia',e)}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;let lenis;
if(!still){lenis=new Lenis({anchors:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const ctx=gsap.context(()=>{if(!still){gsap.utils.toArray('[data-rv]').forEach(el=>gsap.from(el,{y:44,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
gsap.to('#pic',{yPercent:10,ease:'none',scrollTrigger:{trigger:'#beranda',scrub:true,start:'top top',end:'bottom top'}});
gsap.to('.mq div',{xPercent:-50,ease:'none',scrollTrigger:{trigger:'.mq',scrub:1,start:'top bottom',end:'bottom top'}})}
gsap.utils.toArray('main section').forEach((s,i)=>ScrollTrigger.create({trigger:s,start:'top 50%',end:'bottom 50%',onToggle:x=>x.isActive&&setNo(i)}))});
return()=>{ctx.revert();lenis&&lenis.destroy();gsap.ticker.lagSmoothing(500)}},[]);
const photos=CFG.photos.filter(p=>cat==='Semua'||p.cat===cat);
return <>
<canvas id="bg" aria-hidden="true"/><div id="no" aria-hidden="true">0{no+1} / 08</div>
<header><a className="lg" href="#beranda">{CFG.name}</a><button id="mb" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button>
<AnimatePresence initial={false}>{(open||true)&&<motion.nav className={open?'o':''} initial={false} animate={{opacity:1}} onClick={()=>setOpen(false)}>{NAV.map(([a,b])=><a key={a} href={'#'+a}>{b}</a>)}</motion.nav>}</AnimatePresence></header>
<main>
<section id="beranda"><div id="pic">{pic?<img src={pic} alt={'Foto '+CFG.name}/>:<div className="pp"><svg viewBox="0 0 100 120" aria-hidden="true"><defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d4af61" stopOpacity=".55"/><stop offset="1" stopColor="#d4af61" stopOpacity="0"/></linearGradient></defs><circle cx="50" cy="32" r="17" fill="url(#gs)"/><path d="M12 120C12 78 30 62 50 62s38 16 38 58z" fill="url(#gs)"/></svg><span className="mono">Foto MC Anda di sini</span></div>}</div>
<div id="hero"><motion.p className="mono gold" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.1}}>— Master of Ceremony · Pernikahan &amp; Perayaan</motion.p>
<motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{delay:.25,duration:1}}>Hadir,<br/><i className="gold">dan berkesan.</i></motion.h1>
<motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7}}>Kami menjaga alur, suasana, dan setiap detik acara Anda, dengan hangat, tertata, dan berkelas.</motion.p>
<motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.9}}><a className="btn pill" href="#booking">Tanyakan jadwal ↗</a></motion.p></div>
<div id="cards">{[['01','Pernikahan','Akad hingga resepsi, tenang dan hangat.','#layanan'],['02','Momen','Foto dan video keseruan acara.','#galeri'],['03','Kesan Klien','Cerita dari mereka yang pernah dipandu.','#ulasan']].map(([n,t,d,h],i)=>
<motion.a key={n} className="card" href={h} initial={{opacity:0,y:50}} animate={{opacity:1,y:0}} transition={{delay:1+i*.15,duration:.8}} whileHover={{y:-8}} whileTap={{scale:.98}}><span className="mono">{n}</span><b>↗</b><h3>{t}</h3><p>{d}</p></motion.a>)}</div></section>
<div className="mq" aria-hidden="true"><div>PERNIKAHAN ✦ ULANG TAHUN ✦ KORPORAT ✦ ACARA ISTIMEWA ✦ PERNIKAHAN ✦ ULANG TAHUN ✦ KORPORAT ✦ ACARA ISTIMEWA ✦ </div></div>
<Sec id="tentang" dk><H a="Hadir" b="sepenuhnya"/><p className="w" data-rv>Seorang MC bukan sekadar membacakan susunan acara. Ia membaca suasana, menjaga ritme, dan memastikan setiap tamu merasa disambut.</p>{CFG.about&&<p className="w dim" data-rv>{CFG.about}</p>}</Sec>
<Sec id="layanan"><H a="Untuk setiap" b="perayaan"/><div>{SV.map(([t,d],i)=><motion.div className="ln" key={t} data-rv whileHover={{x:14}}><span className="mono">0{i+1}</span><h3>{t}</h3><span className="gold">↗</span><p>{d}</p></motion.div>)}</div></Sec>
<Sec id="galeri" dk><H a="Momen" b="di panggung"/><div className="f" data-rv>{['Semua',...SV.map(s=>s[0])].map(c=><button key={c} aria-pressed={c===cat} onClick={()=>setCat(c)}>{c}</button>)}</div>
<div className="g" data-rv>{(photos.length?photos:Array(6).fill(null)).map((p,i)=><motion.div className="ph" key={i} whileHover={{scale:1.03}}>{p?<img src={p.src} alt={p.alt||'Foto acara'} loading="lazy"/>:'Foto asli acara'}</motion.div>)}</div>
</Sec>
<Sec id="video"><H a="Keseruan" b="acara"/><div className="ph" style={{aspectRatio:'16/9'}} data-rv>{vid?<video controls preload="metadata" playsInline src={vid}/>:'Video keseruan acara belum ditambahkan'}</div></Sec>
<Sec id="ulasan" dk><H a="Kesan &amp;" b="saran"/><Reviews/></Sec>
<Sec id="booking"><H a="Ceritakan" b="acara Anda"/><Booking/></Sec>
<Sec id="kontak" dk><H a="Mari" b="berbincang"/><div className="tiles" data-rv>
{[['IG','Instagram',CFG.ig&&'https://instagram.com/'+CFG.ig,'Buka profil'],['WA','WhatsApp',CFG.wa&&'https://wa.me/'+CFG.wa,'Chat MC']].map(([n,t,u,l])=><motion.div className="card" key={n} whileHover={{y:-6}}><span className="mono">{n}</span><h3>{t}</h3>{u?<a className="btn" href={u} target="_blank" rel="noopener noreferrer">{l} ↗</a>:<p className="mono dim">[belum diatur di src/content.js]</p>}</motion.div>)}
<motion.div className="card" whileHover={{y:-6}}><span className="mono">@</span><h3>{CFG.city}</h3><p className="dim">{CFG.email}</p></motion.div></div></Sec>
</main><footer><div className="lg gold">THE ART OF PRESENCE</div><p className="mono dim">{CFG.name} · Professional Master of Ceremony</p></footer></>}
