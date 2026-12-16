import {writeFileSync} from 'node:fs'
import {photos, services, beliefs, letters} from './content.js'
import {layout, photo, closing, button, arrow, branch, num, social, phone, stars, monogram} from './layout.js'

function build(page,html){
  writeFileSync(`docs/${page}.html`,layout(page,html))
}
writeFileSync('docs/icon.svg',monogram.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"').replace('0 0 132 68','-10 -43 152 152').replace('<path','<rect x="-10" y="-43" width="152" height="152" fill="#49272c"/><path').replaceAll('currentColor','#f8e8c8'))
writeFileSync('docs/.nojekyll','')

const featuredServices = [
  ['sage-portrait','Weddings','Wedding <em>planning</em>'],
  ['garden-roses','Décor','Event <em>design &amp; décor</em>'],
  ['dinner-dusk','Celebrations','Private <em>celebrations</em>']
]

build('index',`
<section class="film dark">
  <picture class="cover"><source media="(max-aspect-ratio: 4/5)" srcset="assets/portrait.jpg?v=3"><img alt="" fetchpriority="high" src="assets/film.jpg?v=3"></picture>
  <video muted autoplay loop playsinline aria-hidden="true" preload="none" poster="assets/film.jpg?v=3"></video>
  <div class="opening">
    <p class="eyebrow">Wedding &amp; Event Planning</p>
    <h1>Your moments.<br><em>Beautifully planned.</em></h1>
    <p class="intro">Celebrations shaped around you, so you can be <br class="wide">present for every moment.</p>
    <div class="actions">${button("Let’s Plan Your Event")}${button("Explore Our Work","work.html","link")}</div>
  </div>
  <div class="film-foot">
    <a href="#welcome" class="scroll">Scroll to explore</a>
    <div class="playback"><div class="progress"><span></span></div><button class="player" aria-label="Pause video"><i></i></button></div>
  </div>
</section>
<section id="welcome" class="welcome pad">
  <div class="stack">${photo('garden','reveal') }${photo('flower-canopy','inset reveal',false,'24vw')}</div>
  <div class="copy">
    <p class="eyebrow">Plan Your Events</p>
    <h2>More than a <em>beautiful setting.</em></h2>
    <p>It’s the few quiet minutes you have together. The friends who stay at the table long after dinner. The way your parents get to enjoy it all with you.</p>
    <p>We plan weddings and events in Kathmandu with those moments in mind, from the way a room feels to the way the day unfolds.</p>
    ${button('About Us','about.html','link')}
  </div>
</section>
<section class="selected pad">
  <div class="section-title"><div><p class="eyebrow">Selected celebrations</p><h2>From our <em>album.</em></h2></div>${button('View All Our Work','work.html','link')}</div>
  <div class="selection">
    ${[['wedding','The garland exchange','moments'],['rose-mandap','Under the flowers','decor'],['sunset-terrace','Dinner at dusk','details']].map(([name,label,filter])=>`<a href="work.html?filter=${filter}#album">${photo(name,'reveal',false,'(max-width:700px) 75vw, 35vw')}<span>${label} ${arrow}</span></a>`).join('')}
  </div>
</section>
<section class="belief dark">
  <div class="pictures">${beliefs.map(([,name],i)=>photo(name,'cover '+(i===0?'active':''))).join('')}</div>
  <div class="chapters">
    <p class="eyebrow">Our philosophy</p>
    <h2>What makes it <em>yours?</em></h2>
    ${beliefs.map(([title,,text],i)=>`<details name="belief" ${i===0?'open':''}><summary><small>${num(i)}</small>${title}</summary><p>${text}</p></details>`).join('')}
  </div>
</section>
<section class="service-arch" id="our-services" aria-labelledby="arch-label" aria-roledescription="carousel">
  <p class="eyebrow" id="arch-label">Our services</p>
  <div class="arch-stage">
    ${featuredServices.map(([image,label],i)=>`<div class="arch-slide" data-position="${['center','next','prev'][i]}">
      ${photo(image,'',false,i===0?'(max-width: 670px) 125vw, (max-width: 820px) 67vw, (max-width: 1660px) 54vw, 885px':'(max-width: 670px) 76vw, (max-width: 820px) 44vw, (max-width: 1660px) 38vw, 622px')}
      <a href="services.html#service-${i}">${label} ${arrow}</a>
    </div>`).join('')}
  </div>
  <div class="arch-captions" aria-live="polite" aria-atomic="true">
    ${featuredServices.map(([,label,title],i)=>`<div${i?' hidden':''}><h2>${title}</h2>
      <a class="link" href="services.html#service-${i}" aria-label="Discover more about ${label}">Discover more ${arrow}</a></div>`).join('')}
  </div>
  <div class="arch-controls" hidden>
    <button aria-label="Previous service">${arrow}</button>
    <span>01 / ${num(featuredServices.length-1)}</span>
    <button aria-label="Next service">${arrow}</button>
  </div>
</section>
<section class="quote pad">
  ${stars}
  <blockquote>“You handled every small thing so calmly, even when I was panicking. <em>I actually got to enjoy my own wedding because of you.</em>”</blockquote>
  <span class="eyebrow">A PYE wedding client</span>
  ${button('Read Client Stories','stories.html','link')}
</section>
${closing('sparkler-entry','It starts with <em>a conversation.</em>')}`)

build('about',`
<section class="about-start pad">
  <div><p class="eyebrow">About Plan Your Events</p>
    <h1>Made personal.<br><em>From the start.</em></h1>
    <p>When you picture your wedding, who do you see? That’s the question we love to start with.</p>
    ${button('What matters to us','#values','link')}
  </div>
  ${photo('garland','reveal',true)}
</section>
<section class="manifesto dark">
  <div class="detail-pair">${photo('jewels','reveal') }${photo('marigolds','reveal')}</div>
  <div>${branch}<h2>We want you to remember <em>being there.</em></h2>
  <p>On your wedding day, you should be the one holding a hand, not the one holding a checklist. We take care of the timing, the setting and the small decisions along the way.</p></div>
</section>
<section class="values pad" id="values">
  <p class="eyebrow">What matters to us</p>
  <h2>It’s how it <em>feels.</em></h2>
  <div class="value-grid">
    ${photo('garden','reveal')}
    <div>${[['Your own traditions','We listen for the memories and rituals that matter to your family. They give us a starting point for everything from the flowers to the order of the day.'],['Comfort in the details','Can your grandparents see the ceremony from their seats? Can old friends find a quiet place to talk? Those questions are part of our design.'],['Time together','A thoughtfully planned celebration has room for the unexpected. We keep track of what comes next, so you can linger over a hug or stay for one more song.']].map(([h,p],i)=>`<article class="reveal"><small>${num(i)}</small><h3>${h}</h3><p>${p}</p></article>`).join('')}
    ${button('Explore Our Work','work.html','link')}</div>
  </div>
</section>
${closing('arch','What would feel <em>like you?</em>')}`)

build('services',`
<section class="service-start dark">
  ${photo('garlands','cover',true,'100vw')}
  <div><p class="eyebrow">Our services</p><h1>Every detail.<br><em>Taken care of.</em></h1></div>
  <a href="#services" class="scroll">Discover our services</a>
</section>
<section class="services-list pad" id="services">
  ${services.map(([title,img,desc],i)=>`<article id="service-${i}">
    ${photo(img,'reveal')}
    <div class="copy"><small>${num(i)}</small><h2>${title}</h2><p>${desc}</p>${button('Enquire about this service','contact.html?service='+i,'link')}</div>
  </article>`).join('')}
</section>
<section class="journey pad dark">
  <p class="eyebrow">Planning together</p><h2>How it <em>could unfold.</em></h2>
  <ol>${['Share your vision','Shape the celebration','Bring it all together','Enjoy your day'].map((item,i)=>`<li class="reveal"><small>${num(i)}</small>${item}</li>`).join('')}</ol>
  ${button("Let’s Talk")}
</section>`)

build('work',`
<section class="work-start dark">
  ${photo('arch','',true,'30vw') }${photo('wedding','',true)}${photo('marigolds','',true,'30vw')}
  <div><p class="eyebrow">The PYE portfolio</p><h1>Our <em>work.</em></h1></div>
</section>
<section class="album pad" id="album">
  <h2>A closer look <em>at the day.</em></h2>
  <p>From the flowers waiting at the entrance to the smiles as you walk in.</p>
  <div class="filters" role="group" aria-label="Filter gallery">
    ${Object.entries({all:'All celebrations',moments:'Wedding moments',decor:'Event decor',details:'Little details'}).map(([id,label])=>`<button data-filter="${id}" aria-pressed="${id==='all'}">${label}</button>`).join('')}
  </div>
  <div class="gallery">
    ${['garden','canopy','jewels','garland','arch','crimson','terrace','wedding','marigolds','yellow','sunflowers','birthday','welcome','ivory','proposal','roses','outdoors','white-neon','blush','garlands'].map(name=>[name,photos[name]]).map(([name,[,,alt,type]])=>`<button data-type="${type}" aria-label="Enlarge photo of ${alt}">${photo(name,'',false,'(max-width:700px) 75vw, 55vw')}</button>`).join('')}
  </div>
</section>
<dialog id="viewer" aria-label="Celebration photographs">
  <button class="close" aria-label="Close photo"></button>
  <button class="prev" aria-label="Previous photo">${arrow}</button>
  <img alt="">
  <button class="next" aria-label="Next photo">${arrow}</button>
  <output aria-live="polite"></output>
</dialog>
${closing('crimson')}`)

build('stories',`
<section class="story-start">
  ${photo('blush','reveal',true,'30vw')}
  <div><p class="eyebrow">Client stories</p><h1>In their<br><em>own words.</em></h1><p>Notes from our clients, long after the last guests have gone home.</p></div>
  ${photo('roses','reveal',true,'30vw')}
</section>
<section class="letters">
  ${letters.map(([lead,...rest],i)=>`<article class="letter ${i===1?'dark':''}">
    ${i===1?photo('terrace','reveal'):i===2?photo('canopy','reveal'):''}
    <div>${stars}<blockquote><h2>“${lead}”</h2>${rest.map(p=>`<p>${p}</p>`).join('')}</blockquote><span class="eyebrow">Wedding client</span></div>
  </article>`).join('')}
  <p class="note">Shared as excerpts from client messages. The stars are decorative.</p>
</section>
${closing('white-neon','Let’s plan <em>your celebration.</em>')}`)

build('contact',`
<section class="enquiry">
  <div class="invitation dark">
    ${photo('arch','cover',true)}
    <div><p class="eyebrow">Plan your event</p><h1>Tell us what<br>you’re <em>dreaming of.</em></h1>
    <p>Whether you have a date or just an idea, we’d love to hear it.</p></div>
  </div>
  <div class="form-side">
    <h2>Start a <em>conversation.</em></h2>
    <p>Prepare a message here, then share it with us on Instagram or Facebook.</p>
    <form>
      <label>Full name<input name="name" autocomplete="name" required maxlength="80" pattern=".*\u005CS.*"></label>
      <label>Phone number<input type="tel" name="phone" autocomplete="tel" required maxlength="24" pattern="(?=(?:[^0-9]*[0-9]){7,})[0-9 +\u005C-\u005C(\u005C)]+" title="Enter at least seven digits"></label>
      <label>Event type<select name="type" required><option value="">Select an event</option>${['Wedding','Reception','Pre-wedding celebration','Birthday or party','Corporate event','Other'].map(t=>`<option>${t}</option>`).join('')}</select></label>
      <label>Event date <span>(optional)</span><input type="date" name="date"></label>
      <label class="full">Event location <span>(optional)</span><input name="location" maxlength="150"></label>
      <label class="full">Your vision <span>(optional)</span><textarea name="vision" rows="3" maxlength="700"></textarea></label>
      <button class="button">Prepare Enquiry ${arrow}</button>
    </form>
    <div class="direct"><div>${phone}<p>Kathmandu, Nepal</p></div><div class="social">${social}</div></div>
  </div>
</section>
<dialog id="draft" aria-labelledby="draft-heading"><button class="close" aria-label="Close enquiry"></button>
  <h2 id="draft-heading">Your <em>enquiry.</em></h2>
  <p>Nothing has been sent. Copy your message, open either profile and paste it into a direct message.</p>
  <textarea aria-label="Enquiry message" rows="8" readonly></textarea>
  <button class="button" id="copy">Copy Message</button>
  <p role="status"></p><div class="social">${social}</div>
</dialog>`)

