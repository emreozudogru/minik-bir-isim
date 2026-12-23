import {env} from 'cloudflare:workers'
import {names,pairs} from '../../lib/names'
export const metadata={title:'Oylama sonuçları | Minik Bir İsim',robots:'noindex,nofollow',alternates:{canonical:'/sonuclar'}}
export const dynamic='force-dynamic'
export default async function Results(){
 const {results}=await env.DB.prepare('SELECT person,pair,winner,nickname FROM family_votes JOIN family_participants ON person=id').all<any>()
 const voters=new Map<string,{name:string,n:number,wins:number[]}>()
 const list=names.map(name=>({name,n:0,w:0,score:0}))
 for(const v of results){
 const a=voters.get(v.person)||{name:v.nickname||'İsimsiz',n:0,wins:names.map(()=>0)}
 a.n++;a.wins[v.winner]++;voters.set(v.person,a)
 for(const i of pairs[v.pair])list[i].n++
 list[v.winner].w++
 }
 for(const l of list)l.score=l.n?100*l.w/l.n:0
 const people=[...voters.values()]
 return <article><h1>Oylama sonuçları</h1><p>{people.length} katılımcı · {results.length} oy · {people.filter(a=>a.n===pairs.length).length} tamamlayan</p>
 <table><thead><tr><th>İsim</th><th>Seçildi</th><th>Gösterildi</th><th>Puan</th></tr></thead><tbody>{list.sort((a,b)=>b.score-a.score||b.w-a.w||b.n-a.n||a.name.localeCompare(b.name,'tr')).map(l=><tr key={l.name}><td><b>{l.name}</b></td><td>{l.w}</td><td>{l.n}</td><td>{l.n?l.score.toFixed(1).replace('.',','):'—'}</td></tr>)}</tbody></table>
 <p className="note">Puan, ismin gösterildiği eşleşmelerde seçilme yüzdesidir. Yarım kalan anketlerdeki oylar da sayılır.</p>
 <details open><summary>Katılımcılar ve favorileri ({people.length})</summary>{people.map((a,i)=><div className="voter" key={i}><span>{a.name}<small>{a.n}/36 tur</small></span><span>{names.filter((_,k)=>a.wins[k]===Math.max(...a.wins)).join(' · ')}<small>{Math.max(...a.wins)} kez seçildi</small></span></div>)}</details></article>
}
