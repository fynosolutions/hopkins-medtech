// GA4 (property 567482441) + Microsoft Clarity + click events. Runs only on the production hostname,
// so Vercel previews and local builds never send data. IDs are public by design.
const GA_ID = 'G-YDK5Q86FDP';
const CLARITY_ID = 'zodrutuxzp';
const code = `(function(){
if(!/^(www\\.)?hopkinsmedtech\\.com$/.test(location.hostname))return;
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;
gtag('js',new Date());gtag('config','${GA_ID}');
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);
(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${CLARITY_ID}");
function where(el){if(el.closest('header'))return 'header';if(el.closest('footer'))return 'footer';if(el.closest('.detail-sidebar'))return 'sidebar';var n=el.closest('main [id]');if(n&&n.id!=='main')return n.id;var sec=el.closest('section'),c=sec&&[].filter.call(sec.classList,function(x){return x!=='container'&&x!=='section'})[0];return c||'main'}
document.addEventListener('click',function(e){var a=e.target instanceof Element&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'',ev=
/^mailto:/i.test(h)?'email_click':/^tel:/i.test(h)?'call_click':/#(how-to-apply|application-information)$/.test(h)?'apply_click':null;
if(ev)gtag('event',ev,{click_location:where(a),link_url:h})},true);
})();`;
export function Analytics(){return <script id="site-analytics" dangerouslySetInnerHTML={{__html:code}}/>}
