export const measurementId = ''
type EventName = 'survey_start'|'vote_cast'|'survey_complete'|'survey_resume'|'survey_progress'
type AnalyticsWindow = Window & {dataLayer?:unknown[],gtag?:(...args:unknown[])=>void}
const key='minik_family_analytics_consent'
export const preference=()=>{try{return localStorage.getItem(key)}catch{return null}}
let enabled=false, initialized=false
export function consent(value:'yes'|'no'){
 try{localStorage.setItem(key,value)}catch{}
 const w=window as AnalyticsWindow
 if(!measurementId)return
 const disabledKey='ga-disable-'+measurementId
 ;(w as unknown as Record<string,unknown>)[disabledKey]=value==='no'
 enabled=value==='yes'
 if(!enabled){
  if(initialized)w.gtag?.('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
  for(const part of document.cookie.split(';')){
   const cookie=part.split('=')[0].trim()
   if(cookie.startsWith('minik_ga')){
    for(const domain of ['', '; Domain='+location.hostname]){
     document.cookie=cookie+'=; Max-Age=0; Path=/'+domain
    }
   }
  }
  return
 }
 if(initialized){w.gtag?.('consent','update',{analytics_storage:'granted'});return}
 initialized=true
 w.dataLayer=w.dataLayer||[]
 w.gtag=function(){w.dataLayer!.push(arguments)}
 w.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
 w.gtag('consent','update',{analytics_storage:'granted'})
 w.gtag('js',new Date())
 let referrer=''
 try{if(document.referrer)referrer=new URL(document.referrer).origin+'/'}catch{}
 w.gtag('config',measurementId,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+'/',page_title:'Minik Bir İsim',page_referrer:referrer,cookie_domain:location.hostname,cookie_prefix:'minik',...(new URLSearchParams(location.search).get('analytics_debug')==='1'?{debug_mode:true}:{})})
 w.gtag('event','page_view',{page_location:location.origin+'/',page_title:'Minik Bir İsim',page_referrer:referrer})
 const script=document.createElement('script')
 script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(measurementId)
 document.head.appendChild(script)
}
export function track(event:EventName,turn?:number,seconds?:number){
 if(!enabled||preference()!=='yes')return
 const safe=typeof turn==='number'&&Number.isInteger(turn)&&turn>=0&&turn<=36?{round_number:turn}:{}
 ;(window as AnalyticsWindow).gtag?.('event',event,{...safe,...(typeof seconds==='number'&&Number.isFinite(seconds)?{response_seconds:Math.max(0,Math.min(3600,Math.round(seconds)))}:{})})
}
