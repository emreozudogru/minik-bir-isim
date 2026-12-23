'use client'
import {useEffect,useState,useRef} from 'react'
import AnalyticsConsent from './analytics-consent'
import {track,consent} from '../lib/analytics'
import {names,pairs} from '../lib/names'
export default function Page(){
 const [s,set]=useState<any>(null),[busy,lock]=useState(false),[error,err]=useState(false),[name,edit]=useState('')
 const shownAt=useRef(0)
 async function send(data?:any){
 if(busy)return
 lock(true);err(false)
 try{
 const res=await fetch('/api/oy',data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{cache:'no-store'})
 if(!res.ok)throw Error()
 const next=await res.json()
 if(data&&typeof data.name==='string')consent(data.name.trim()?'yes':'no')
 if(next.started)track('survey_start')
 if(next.recorded){track('vote_cast',next.n,shownAt.current?(Date.now()-shownAt.current)/1000:undefined);if([9,18,27].includes(next.n))track('survey_progress',next.n);if(next.n===pairs.length)track('survey_complete',next.n)}
 if(!data&&typeof next.n==='number'&&next.n<pairs.length)track('survey_resume',next.n)
 shownAt.current=Date.now()
 set(next)
 }catch{err(true)}finally{lock(false)}
 }
 useEffect(()=>{send()},[])
 return <main><div className="brand"><span>♥</span> Minik Bir İsim</div>
 <section><img className="bear" src="/balloon.svg" alt=""/>
 {!s? <p>{error?<button onClick={()=>send()}>Tekrar dene</button>:'Hazırlanıyor…'}</p>:
 s.n===undefined?<><h1>Adı ne olsun?</h1><p>Oğlumuza isim seçiyoruz. Her turda iki isimden<br className="wide"/> en çok hoşuna gideni seçerek bize destek ol.</p>
 <form onSubmit={e=>{e.preventDefault();send({name})}}>
 <label htmlFor="who">Sen kimsin? <small>İsteğe bağlı</small></label>
 <input id="who" value={name} onChange={e=>edit(e.target.value)} maxLength={40} placeholder="Adın ya da takma adın" autoComplete="off"/>
 <button disabled={busy}>{busy?'Hazırlanıyor…':'Oylamaya başla'}</button>
 <button type="button" className="skip" disabled={busy} onClick={()=>send({name:''})}>İsimsiz devam et</button>
 </form><aside>9 isim   •   36 karşılaştırma</aside></>:s.options?
 <><h1>Hangisi daha güzel?</h1><p>Oğlumuza daha çok yakıştırdığın isme dokun.</p>
 <div className="choices" key={s.n}>{s.options.map((i:number)=><button key={i} disabled={busy} onClick={()=>send({turn:s.n,choice:i})}>{names[i]}<small>Özudoğru</small></button>)}<em>ya da</em></div>
 <aside>{s.n+1} / {pairs.length}</aside><progress value={s.n} max={pairs.length}/><p className="note">Oyların kaydediliyor. Bu tarayıcıda kaldığın yerden devam edebilirsin.</p></>:
 <><h1>Teşekkür ederiz!</h1><p>36 seçimin de kaydedildi. Oğlumuzun ismini seçerken yanımızda olduğun için çok mutluyuz.</p><strong>Öznur & Emre</strong></>}
 {error&&<p role="alert">Bağlantını ve çerez izinlerini kontrol edip tekrar dene.</p>}
 </section>
 {s && s.n===undefined && <footer className="privacy-note">Adınla katılırsan Google Analytics ziyaretini ve anket ilerlemeni ölçer. Adın Google’a gönderilmez. İsimsiz katılırsan Analytics kapalı kalır.</footer>}
 <AnalyticsConsent/></main>
}
