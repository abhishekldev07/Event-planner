const $ = (q,root=document) => root.querySelector(q)
const all = q => [...document.querySelectorAll(q)]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const params = new URLSearchParams(location.search)
const header = $('.mast')
function syncHeader(){
  header.classList.toggle('scrolled',scrollY>25)
}
syncHeader()
addEventListener('scroll',syncHeader,{passive:true})

const menu = $('#menu')
const toggle = $('.menu-toggle')
toggle.onclick=()=>{
  toggle.setAttribute('aria-expanded','true')
  menu.showModal()
  $('.close',menu).focus()
}
menu.onclose=()=>toggle.setAttribute('aria-expanded','false')
for(const dialog of all('dialog')){
  $('.close',dialog).onclick=()=>dialog.close()
  dialog.addEventListener('click',event=>{
    if(event.target===dialog) dialog.close()
  })
}

if(!reduced.matches && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(isIntersecting){
        target.classList.remove('waiting')
        observer.unobserve(target)
      }
    }
  },{rootMargin:'100px'})
  for(const element of all('.reveal')){
    if(element.getBoundingClientRect().top>innerHeight) element.classList.add('waiting')
    observer.observe(element)
  }
}

const video=$('video')
if(video){
  const player=$('.player')
  const portrait=matchMedia('(max-aspect-ratio: 4/5)').matches
  const path=portrait?'assets/portrait':'assets/film'
  video.poster=path+'.jpg?v=3'
  video.muted=true
  function state(playing){
    player.setAttribute('aria-label',playing?'Pause video':'Play video')
    player.classList.toggle('paused',!playing)
  }
  function play(){
    if(!video.hasAttribute('src')) video.src=path+'.mp4?v=3'
    video.play().catch(()=>state(false))
  }
  video.onplaying=()=>{
    video.classList.add('playing')
    state(true)
  }
  video.onpause=()=>state(false)
  video.ontimeupdate=()=>{
    if(video.duration) $('.progress span').style.transform='scaleX('+video.currentTime/video.duration+')'
  }
  video.onerror=()=>{
    video.classList.remove('playing')
    $('.playback').hidden=true
  }
  player.onclick=()=>video.paused?play():video.pause()
  state(false)
  if(!reduced.matches) play()
  reduced.addEventListener('change',()=>{ if(reduced.matches) video.pause() })
}

all('details').forEach((item,i)=>{
  item.ontoggle=()=>{
    if(!item.open) return
    all('.pictures figure').forEach((photo,n)=>photo.classList.toggle('active',i===n))
    all('details').forEach(other=>{ if(item!==other) other.open=false })
  }
})

const arch=$('.service-arch')
if(arch){
  const stage=$('.arch-stage',arch)
  const slides=all('.arch-slide')
  const captions=all('.arch-captions>div')
  const controls=$('.arch-controls',arch)
  const count=slides.length
  const number=n=>String(n).padStart(2,'0')
  let current=0,start

  function move(step){
    const focusedSlide=document.activeElement.closest('.arch-slide')
    const focusedSide=focusedSlide?.dataset.position
    const focusedLink=document.activeElement.closest('.arch-captions')
    current=(current+step+count)%count
    slides.forEach((slide,i)=>{
      const position=['center','next','prev'][(i-current+count)%count]
      // Fade the far side photo as it crosses behind the arch.
      if(position!=='center' && slide.dataset.position!=='center' && !reduced.matches){
        slide.animate([{opacity:1},{opacity:0,offset:.18},{opacity:0,offset:.68},{opacity:1}],{duration:810})
      }
      slide.dataset.position=position
      captions[i].hidden=i!==current
    })
    $('span',controls).textContent=number(current+1)+' / '+number(count)
    if(focusedSide) $('[data-position="'+focusedSide+'"] a',stage).focus({preventScroll:true})
    if(focusedLink) $('a',captions[current]).focus({preventScroll:true})
  }

  for(const slide of slides){
    const link=$('a',slide)
    link.setAttribute('role','button')
    link.onkeydown=e=>{
      if(e.key===' '){e.preventDefault();link.click()}
    }
    link.onclick=e=>{
      e.preventDefault()
      move(slide.dataset.position==='next'?1:-1)
    }
  }
  controls.hidden=false
  $('button:first-child',controls).onclick=()=>move(-1)
  $('button:last-child',controls).onclick=()=>move(1)
  arch.onkeydown=e=>{
    if(e.altKey || e.ctrlKey || e.metaKey) return
    if(e.key==='ArrowRight' || e.key==='ArrowLeft'){
      e.preventDefault()
      move(e.key==='ArrowRight'?1:-1)
    }
  }
  stage.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
  stage.ontouchcancel=()=>start=null
  stage.ontouchend=e=>{
    if(!start) return
    const dx=e.changedTouches[0].clientX-start.clientX
    const dy=e.changedTouches[0].clientY-start.clientY
    start=null
    if(Math.abs(dx)>38 && Math.abs(dx)>Math.abs(dy)) move(dx<0?1:-1)
  }
}

const viewer=$('#viewer')
if(viewer){
  const buttons=all('.gallery button')
  const filters=all('.filters button')
  const image=$('img',viewer)
  let visible=buttons,position=0,start
  function filter(category){
    visible=buttons.filter(b=>category==='all'||b.dataset.type===category)
    buttons.forEach(b=>b.hidden=!visible.includes(b))
    $('.gallery').classList.toggle('filtered',category!=='all')
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)))
    if(!reduced.matches) $('.gallery').animate([{opacity:.35},{opacity:1}],{duration:380})
  }
  function show(index){
    position=(index+visible.length)%visible.length
    const original=$('img',visible[position])
    image.src=original.src
    image.alt=original.alt
    $('output',viewer).textContent=(position+1)+' / '+visible.length
    if(!reduced.matches) image.animate([{opacity:.4},{opacity:1}],{duration:300})
  }
  buttons.forEach(b=>b.onclick=()=>{
    show(visible.indexOf(b))
    viewer.showModal()
  })
  filters.forEach(b=>b.onclick=()=>{
    filter(b.dataset.filter)
    history.replaceState(null,'','?filter='+b.dataset.filter+'#album')
  })
  if(filters.some(b=>b.dataset.filter===params.get('filter'))) filter(params.get('filter'))
  $('.next').onclick=()=>show(position+1)
  $('.prev').onclick=()=>show(position-1)
  viewer.onkeydown=e=>{
    if(e.key==='ArrowRight') show(position+1)
    if(e.key==='ArrowLeft') show(position-1)
  }
  viewer.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
  viewer.ontouchend=e=>{
    if(!start) return
    const end=e.changedTouches[0]
    const dx=end.clientX-start.clientX
    if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(end.clientY-start.clientY)) show(position-Math.sign(dx))
    start=null
  }
}

const form=$('form')
if(form){
  const draft=$('#draft')
  const text=$('textarea',draft)
  const status=$('[role=status]',draft)
  const service=params.get('service')
  const choices=['Wedding','','Birthday or party','Corporate event','']
  if(service && /^[0-4]$/.test(service)) form.elements.type.value=choices[service]
  const now=new Date()
  form.elements.date.min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
  form.onsubmit=e=>{
    e.preventDefault()
    const fields=new FormData(form)
    const read=key=>fields.get(key).trim()
    text.value=[
      `Hello Plan Your Events, I’m ${read('name')}. I’d like to discuss my event.`,
      '','Event: '+read('type'),'Date: '+(read('date')||'To be decided'),
      'Location: '+(read('location')||'To be decided'),'Phone: '+read('phone'),
      '',read('vision')
    ].join('\n').trim()
    status.textContent=''
    draft.showModal()
  }
  $('#copy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(text.value)
      status.textContent='Copied. Paste your message into Instagram or Facebook.'
    }catch{
      text.focus()
      text.select()
      status.textContent='Select Copy on your device to copy the highlighted message.'
    }
  }
}
