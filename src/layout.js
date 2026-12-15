import {pages,photos} from './content.js'

export const arrow = '<svg class="arrow" width="22" height="16" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M1 8h21m-7-7 7 7-7 7"/></svg>'
export const branch = `<svg class="branch" viewBox="0 0 54 49" fill="none" stroke="currentColor" aria-hidden="true"><path d="M8 44Q33 27 39 4M15 39Q36 39 48 26M26 28Q18 23 19 11"/><path fill="currentColor" d="M24 25Q13 22 17 6Q25 12 24 25M34 18Q34 6 42 2Q42 13 34 18M33 22Q40 12 51 15Q45 23 33 22M20 38Q31 35 36 45Q25 46 20 38M13 40Q4 38 3 26Q14 30 13 40M39 34Q41 26 51 25Q47 32 39 34"/></svg>`
export const monogram = `<svg class="monogram" viewBox="0 0 132 68" fill="currentColor" aria-hidden="true">
<path d="M1 17H24C53 17 53 45 23 45H17V58Q17 64 25 64V65H1V64Q8 64 8 58V23Q8 18 1 18ZM17 18.5V43.5H21C39 43.5 38 18.5 22 18.5Z" fill-rule="evenodd"/>
<path d="M33 17H60V18Q52 18 55 24L68 44L80 24Q83 18 75 18V17H93V18Q86 18 82 24L69 46V58Q69 64 77 64V65H52V64Q60 64 60 58V46L45 24Q41 18 33 18Z"/>
<path d="M81 17H126L128 30H127Q123 18.5 111 18.5H98V40H106Q115 40 116 31H117V51H116Q115 41.5 106 41.5H98V58Q98 63.5 104 63.5H113Q125 63.5 130 51H131L128 65H82V64Q89 64 89 58V24Q89 18 81 18Z"/>
<g class="leaf"><path d="M67 39Q63 13 78 3M66 28Q65 18 58 14" fill="none" stroke="currentColor" stroke-width=".85"/><path d="M69 16Q68 5 80 1Q79 12 69 16M65 23Q55 22 54 11Q64 12 65 23M67 27Q68 18 76 17Q75 25 67 27"/></g></svg>`
const brand=`<a class="brand" aria-label="Plan Your Events home" href="./">${monogram}<span>Plan Your Events</span></a>`
const links=(active)=>Object.entries(pages).slice(0,5).map(([key,[label]])=>`<a href="${key==='index'?'./':key+'.html'}"${key===active?' aria-current="page"':''}>${label}</a>`).join('')
export const button=(label="Plan Your Event",url="contact.html",style="button")=>`<a class="${style}" href="${url}">${label}${arrow}</a>`
export const social=`<a href="https://www.instagram.com/plan.your.events/" target="_blank" rel="noopener">Instagram ${arrow}</a><a href="https://www.facebook.com/profile.php?id=61573269964644&amp;sk=photos" target="_blank" rel="noopener">Facebook ${arrow}</a>`
export const phone='<a href="tel:+9779824885588">+977 982 488 5588</a>'
export const stars='<span class="stars" aria-hidden="true">★ ★ ★ ★ ★</span>'
export const num=i=>String(i+1).padStart(2,'0')

export function photo(name,cls='',eager=false,sizes='(max-width: 700px) 100vw, 50vw'){
  const [w,h,alt]=photos[name]
  const revision=['flower-canopy','dinner-dusk','rose-banquet'].includes(name)?'?v=3':''
  return `<figure class="photo ${cls}"><img src="assets/${name}.webp${revision}" srcset="assets/${name}-sm.webp${revision} 540w, assets/${name}.webp${revision} ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async"></figure>`
}

export function closing(image='garlands',heading='Let’s talk about <em>your day.</em>'){
  return `<section class="closing dark">${photo(image,'cover',false,image==='sparkler-entry'?'(max-width: 1100px) 1100px, 100vw':'100vw')}<div>${branch}<h2>${heading}</h2>${button("Let’s Plan Your Event")}</div></section>`
}

export function layout(id,content){
  const [,title,description]=pages[id]
  const base=process.env.SITE_URL || 'https://abhishekldev07.github.io/Event-planner/'
  const url=new URL(id==='index'?'':id+'.html',base).href
  const dark=['index','services','work'].includes(id)
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | Plan Your Events</title>
<meta name="description" content="${description}">
<meta property="og:title" content="${title} | Plan Your Events">
<meta property="og:type" content="website">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${new URL('assets/share.jpg',base).href}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="icon.svg" type="image/svg+xml">
${['serif','italic','sans'].map(font=>`<link rel="preload" href="assets/${font}.woff2" as="font" crossorigin>`).join('')}
<link href="style.css${id==="index"?"?v=3":""}" rel="stylesheet">
<script src="site.js${id==="index"?"?v=3":""}" defer></script>
</head>
<body class="${id}">
<a class="skip" href="#main">Skip to content</a>
<header class="mast ${dark?'transparent':''}">
  ${brand}
  <nav aria-label="Main">${links(id)}</nav>
  ${button('Plan Your Event','contact.html','outline')}
  <button class="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
</header>
<dialog id="menu" aria-label="Site navigation">
  <div class="menu-bar">${brand}<button class="close" aria-label="Close menu"></button></div>
  <nav aria-label="Mobile">${links(id)}${button()}</nav>
  <div class="social">${social}</div>
</dialog>
<main id="main">${content}</main>
<footer>
  <div class="foot-top"><div>${brand}<p>Thoughtful weddings and events<br>in Kathmandu, Nepal.</p></div>
  <nav aria-label="Footer">${links(id)}</nav>
  <div class="touch"><span class="eyebrow">Get in touch</span>${phone}<div class="social">${social}</div></div>
  ${button('Plan Your Event','contact.html','outline')}</div>
  <div class="fine"><span>© ${new Date().getFullYear()} Plan Your Events</span><a href="#main">Back to top ↑</a></div>
</footer>
</body>
</html>`
}
