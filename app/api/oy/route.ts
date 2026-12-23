import {env} from 'cloudflare:workers'
import {names,pairs} from '../../../lib/names'
const reply=(data:any,cookie='',status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store',...(cookie?{'Set-Cookie':'minik_family='+cookie+'; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax; Secure'}:{})}})
export async function GET(req:Request){
 const id=req.headers.get('cookie')?.match(/(?:^|; *)minik_family=([a-f0-9-]{36})(?:;|$)/)?.[1]
 if(!id)return reply({},crypto.randomUUID())
 return state(id)
}
async function state(id:string,body?:any){
 const db=env.DB
 let started=false,recorded=false
 if(body && typeof body.name==='string'){
 let pool=pairs.map((_,i)=>i),queue:number[]=[]
 while(pool.length){
 const last=pairs[queue[queue.length-1]]||[]
 const preferred=pool.filter(i=>pairs[i].every(n=>!last.includes(n)))
 const options=preferred.length?preferred:pool
 const k=options[Math.floor(Math.random()*options.length)]
 queue.push(Math.random()<.5?k:~k);pool.splice(pool.indexOf(k),1)
 }
 const created=await db.prepare('INSERT OR IGNORE INTO family_participants VALUES(?,?,?)').bind(id,body.name.trim().slice(0,40),JSON.stringify(queue)).run()
 started=created.meta.changes===1
 }
 const user=await db.prepare('SELECT queue,(SELECT count(*) FROM family_votes WHERE person=?) AS n FROM family_participants WHERE id=?').bind(id,id).first<any>()
 if(!user)return reply({})
 let n=user.n
 const q=JSON.parse(user.queue)
 const options=()=>q[n]<0?[...pairs[~q[n]]].reverse():pairs[q[n]]
 if(n<q.length && body?.turn===n && options().includes(body.choice)){
 const saved=await db.prepare('INSERT OR IGNORE INTO family_votes VALUES(?,?,?,?)').bind(id,n,q[n]<0?~q[n]:q[n],body.choice).run()
 recorded=saved.meta.changes===1
 n++
 }
 return reply({n,options:options(),started,recorded})
}
export async function POST(req:Request){
 const id=req.headers.get('cookie')?.match(/(?:^|; *)minik_family=([a-f0-9-]{36})(?:;|$)/)?.[1]
 if(!id||!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('sec-fetch-site')==='cross-site')return reply({},'',403)
 return state(id,await req.json())
}
