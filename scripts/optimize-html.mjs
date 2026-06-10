import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const spaDir = path.resolve(root, "dist/spa");

const criticalCss = `
<style data-ncr-critical-css>
*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#d8e0ea}html{line-height:1.5;-webkit-text-size-adjust:100%;scroll-behavior:smooth}body{margin:0;background:#f7f9fc;color:#1f2d3d;font-family:"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:20px;line-height:1.78;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}a{color:inherit;text-decoration:inherit}button{font:inherit;cursor:pointer;background:transparent}img{display:block;max-width:100%;height:auto}p,h1,h2,h3,dl,dd{margin:0}strong{font-weight:700}:where(p,span,li,h1,h2,h3,h4,h5,h6,a,button,label,td,th){overflow-wrap:anywhere;word-break:break-word}[hidden]{display:none!important}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.fixed{position:fixed}.inset-x-0{left:0;right:0}.bottom-0{bottom:0}.bottom-20{bottom:5rem}.right-4{right:1rem}.z-\[100\]{z-index:100}.z-\[99\]{z-index:99}.translate-y-full{transform:translateY(100%)}.translate-y-2{transform:translateY(.5rem)}.opacity-0{opacity:0}.pointer-events-none{pointer-events:none}#root>div{display:flex;min-height:100vh;flex-direction:column}header{position:sticky;top:0;z-index:50;border-bottom:1px solid #d8e0ea;background:#fff}header>div{height:56px;max-width:1140px;margin:0 auto;padding:0 16px;display:flex;align-items:center;justify-content:space-between;gap:16px}header a{display:flex;align-items:center;flex-shrink:0}header img{width:150px;max-width:calc(100vw - 88px);object-fit:contain}header button{display:flex;height:36px;width:36px;align-items:center;justify-content:center;border:1px solid #d8e0ea;border-radius:6px;color:#0d2848}header button span{font-size:20px;line-height:1}header nav:not([data-mobile-nav]){display:none}header [data-mobile-nav]{border-top:1px solid #d8e0ea;background:#fff;padding:8px 20px}header [data-mobile-nav] a{display:block;border-bottom:1px solid #e8edf3;padding:12px 0;font-size:17px;font-weight:600;color:#1f2d3d}main{flex:1;padding-bottom:4rem}#top{max-width:1140px;margin:0 auto;padding:14px 20px 0}#top>div{display:grid;align-items:start;gap:24px}#top h1{font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:clamp(29px,4.6vw,44px);font-weight:800;line-height:1.1;color:#0d2848}#top>div>div:first-child>div:first-of-type{margin-top:16px;display:flex;align-items:center;gap:10px;border-top:1px solid #e8edf3;border-bottom:1px solid #e8edf3;padding:12px 0}#top>div>div:first-child>div:first-of-type>span{display:block;height:34px;width:34px;flex-shrink:0;overflow:hidden;border-radius:9999px;border:1px solid #d8e0ea}#top>div>div:first-child>div:first-of-type img{height:100%;width:100%;object-fit:cover;object-position:top;transform:scale(1.25)}#top>div>div:first-child>div:first-of-type>div{font-size:15px;line-height:1.25}#top>div>div:first-child>div:first-of-type>div>div:last-child{font-size:13px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#8a9aae}#top>div>div:first-child>p{margin-top:16px;font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:clamp(19px,3vw,24px);font-weight:700;line-height:1.28;color:#0d2848}#top>div>div:first-child>div:nth-of-type(2){margin-top:20px;font-size:17px;line-height:1.72;color:#1f2d3d}#top>div>div:first-child>div:nth-of-type(3){margin-top:20px;border:1px solid rgba(30,84,184,.25);border-radius:6px;background:#f0f6fc;padding:16px;box-shadow:0 2px 8px rgba(13,40,72,.045)}#top>div>div:first-child>div:nth-of-type(3)>div{font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#1e54b8}#top>div>div:first-child>div:nth-of-type(3)>p{margin-top:4px;font-size:17px;line-height:1.65;color:#1f2d3d}#top aside{border:1px solid #d8e0ea;border-top:3px solid #1e54b8;border-radius:0 0 6px 6px;background:#fff;padding:20px;text-align:center;box-shadow:0 2px 8px rgba(13,40,72,.045)}#top aside>a:first-child{display:inline-flex;align-items:center;gap:6px;border-radius:9999px;background:#5076d9;padding:4px 12px;color:#fff;font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}#top aside>a:nth-of-type(2){display:block;margin-top:16px;font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:26px;font-weight:800;color:#0d2848}#top aside>div{margin-top:12px;display:flex;align-items:center;justify-content:center;gap:12px}#top aside>div>a{display:block;flex-shrink:0;border:1px solid #d8e0ea;border-radius:6px;background:#fff;padding:4px;box-shadow:0 2px 8px rgba(13,40,72,.045)}#top aside>div img{height:56px;width:56px;object-fit:contain}#top aside>div>div{text-align:left}#top aside>div>div>div:first-child{font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:34px;font-weight:800;line-height:1;color:#0d2848}#top aside [data-cta=hero-card-offer]{margin-top:16px;display:flex;min-height:48px;width:100%;align-items:center;justify-content:center;border-radius:6px;background:linear-gradient(#ed7d31,#d96d24);padding:14px 16px;color:#fff;font-size:17px;font-weight:700;box-shadow:0 4px 14px rgba(30,84,184,.18)}#top aside>a:last-of-type{display:block;margin-top:12px;border-radius:6px;background:#fef5e7;padding:8px 12px;color:#d96d24;font-size:14px;font-weight:700}#top aside>p{margin-top:16px;font-size:16px;line-height:1.625;color:#5a6b80}[data-sticky-cta]{border-top:1px solid rgba(255,255,255,.1);background:rgba(13,31,56,.97);backdrop-filter:blur(12px);transition:transform .3s}[data-sticky-cta]>div{max-width:1140px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px calc(env(safe-area-inset-bottom) + 10px)}[data-sticky-cta] img{height:40px;width:40px;flex-shrink:0;border-radius:6px;background:#fff;object-fit:contain;padding:2px}[data-sticky-cta] a{display:flex;min-height:46px;align-items:center;justify-content:center;border-radius:6px;background:linear-gradient(#ed7d31,#d96d24);padding:10px 16px;color:#fff;font-size:16px;font-weight:700;box-shadow:0 4px 14px rgba(30,84,184,.18)}footer{margin-top:44px;width:100%;background:#0d1827;color:#c2cedb}footer>div{max-width:1140px;margin:0 auto;padding:0 20px}@supports(content-visibility:auto){main>section:not(#top){content-visibility:auto;contain-intrinsic-size:800px}}@media (min-width:640px){body{font-size:19px}header>div{height:64px;padding:0 24px}#top{padding-left:28px;padding-right:28px;padding-top:20px}#top aside{padding:24px}footer>div{padding-left:28px;padding-right:28px}}@media (min-width:768px){header nav:not([data-mobile-nav]){display:flex;align-items:center;gap:28px}header [data-menu-toggle]{display:none!important}header [data-mobile-nav]{display:none!important}}@media (min-width:1024px){body{font-size:18.5px}header>div{height:72px}header img{width:205px}#top>div{grid-template-columns:minmax(0,1.15fr) 310px;gap:40px;align-items:flex-start}#top aside{position:sticky;top:82px;align-self:flex-start}}
</style>`;

const staticUiScript = `
<script data-ncr-static-ui>
(function(){
  var menuButton=document.querySelector('[data-menu-toggle]');
  var menu=document.querySelector('[data-mobile-nav]');
  var menuIcon=document.querySelector('[data-menu-icon]');
  if(menuButton&&menu){
    menuButton.addEventListener('click',function(){
      var expanded=menuButton.getAttribute('aria-expanded')==='true';
      menuButton.setAttribute('aria-expanded',String(!expanded));
      menu.hidden=expanded;
      if(menuIcon) menuIcon.textContent=expanded?'☰':'✕';
    });
    menu.addEventListener('click',function(event){
      if(event.target&&event.target.closest&&event.target.closest('a')){
        menu.hidden=true;
        menuButton.setAttribute('aria-expanded','false');
        if(menuIcon) menuIcon.textContent='☰';
      }
    });
  }
  var sticky=document.querySelector('[data-sticky-cta]');
  var back=document.querySelector('[data-back-to-top]');
  var footer=document.getElementById('site-footer');
  var heroTargets=[].slice.call(document.querySelectorAll('[data-hero-offer]'));
  var heroVisible=true;
  var footerVisible=false;
  var ticking=false;
  function footerInView(){
    if(!footer) return false;
    return footerVisible || footer.getBoundingClientRect().top < (window.innerHeight - 40);
  }
  function update(){
    ticking=false;
    var fallbackPastHero=window.scrollY>520;
    var show=(heroTargets.length ? !heroVisible : fallbackPastHero) && !footerInView();
    if(sticky){ sticky.classList.toggle('translate-y-full',!show); }
    if(back){
      var showBack=window.scrollY>700 && !footerInView();
      back.classList.toggle('pointer-events-none',!showBack);
      back.classList.toggle('translate-y-2',!showBack);
      back.classList.toggle('opacity-0',!showBack);
    }
  }
  function requestUpdate(){
    if(!ticking){ ticking=true; window.requestAnimationFrame(update); }
  }
  if('IntersectionObserver' in window && heroTargets.length){
    var states=new Map();
    heroTargets.forEach(function(el){ states.set(el,true); });
    var heroObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){ states.set(entry.target,entry.isIntersecting && entry.intersectionRatio>0); });
      heroVisible=Array.from(states.values()).some(Boolean);
      requestUpdate();
    },{threshold:0,rootMargin:'0px 0px -12% 0px'});
    heroTargets.forEach(function(el){ heroObserver.observe(el); });
  }
  if('IntersectionObserver' in window && footer){
    var footerObserver=new IntersectionObserver(function(entries){
      footerVisible=entries.some(function(entry){ return entry.isIntersecting; });
      requestUpdate();
    },{threshold:0,rootMargin:'0px 0px -20% 0px'});
    footerObserver.observe(footer);
  }
  if(sticky||back){
    update();
    window.addEventListener('scroll',requestUpdate,{passive:true});
    window.addEventListener('resize',requestUpdate,{passive:true});
  }
  if(back){
    back.addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}); });
  }
})();
</script>`;

function walkHtmlFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtmlFiles(fullPath));
    if (entry.isFile() && entry.name.endsWith(".html")) out.push(fullPath);
  }
  return out;
}

function optimizeHtml(html) {
  // Remove the production React bundle from prerendered pages. The pages are
  // fully static after prerendering; small inline scripts below handle the only
  // interactions needed for the header menu, sticky CTA, back-to-top, and tracking.
  html = html.replace(/\s*<script type="module" crossorigin src="[^"]*\/assets\/index-[^"]+\.js"><\/script>/, "");
  html = html.replace(/\s*<link rel="modulepreload" crossorigin href="[^"]+">/g, "");

  html = html.replace(
    /<link rel="stylesheet" crossorigin href="([^"]*\/assets\/index-[^"]+\.css)">/,
    (_match, href) => `<script data-ncr-css-loader>
(function(){
  var href=${JSON.stringify(href)};
  function loadCss(){
    if(document.querySelector('link[data-ncr-full-css]')) return;
    var link=document.createElement('link');
    link.rel='stylesheet';
    link.href=href;
    link.crossOrigin='anonymous';
    link.setAttribute('data-ncr-full-css','true');
    document.head.appendChild(link);
  }
  window.addEventListener('load',function(){setTimeout(loadCss,300);},{once:true});
})();
</script>
    <noscript><link rel="stylesheet" crossorigin href="${href}"></noscript>`,
  );

  if (!html.includes("data-ncr-critical-css")) {
    html = html.replace("</head>", `${criticalCss}\n  </head>`);
  }

  if (!html.includes("data-ncr-static-ui")) {
    html = html.replace("</body>", `${staticUiScript}\n  </body>`);
  }

  return html;
}

for (const filePath of walkHtmlFiles(spaDir)) {
  const original = fs.readFileSync(filePath, "utf8");
  const optimized = optimizeHtml(original);
  fs.writeFileSync(filePath, optimized);
  console.log(`optimized ${path.relative(spaDir, filePath)}`);
}
