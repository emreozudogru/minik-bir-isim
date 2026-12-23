import "./globals.css"
const url='https://minik-bir-isim.susp.us/'
const title='Adı ne olsun? | Minik Bir İsim'
const description='Oğlumuza isim seçiyoruz. Her turda sana iki isim göstereceğiz. İçine en çok sineni seçerek bize yardımcı olur musun?'
const image=url+'minik-bir-isim.png'
export const metadata={
 metadataBase:new URL(url),title,description,robots:'noindex,nofollow',alternates:{canonical:url},
 icons:{icon:[{url:'/favicon.svg',type:'image/svg+xml'},{url:'/balloon-48.png',sizes:'48x48',type:'image/png'}],apple:'/apple-touch-icon.png',shortcut:'/favicon.ico'},
 manifest:'/site.webmanifest',applicationName:'Minik Bir İsim',
 openGraph:{title,description,url,type:'website',locale:'tr_TR',siteName:'Minik Bir İsim',images:[{url:image,width:1200,height:630,alt:'Sıcak hava balonunda bir ayıcık ve Adı ne olsun? yazısı'}]},
 twitter:{card:'summary_large_image',title,description,images:[image]}
}
export const viewport={width:'device-width',initialScale:1,themeColor:'#a7dcf1'}
export default function Layout({children}:any){return <html lang="tr"><body>{children}</body></html>}
