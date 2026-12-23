'use client'
import {useEffect,useState} from 'react'
import {consent,preference,measurementId} from '../lib/analytics'
export default function AnalyticsConsent(){
 const [open,setOpen]=useState(false)
 useEffect(()=>{
  if(!measurementId)return
  const saved=preference()
  if(saved==='yes'||saved==='no')consent(saved)
 },[])
 if(!measurementId)return null
 function choose(value:'yes'|'no'){consent(value);setOpen(false)}
 return open?<button className="cookie-settings" onClick={()=>setOpen(false)}>Çerezleri kapat</button>:null
}
