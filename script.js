const headline=document.querySelector('h1 span')
function fit(){headline.style.transform='scaleX('+headline.parentElement.clientWidth/headline.offsetWidth+')'}
document.fonts.ready.then(fit);window.addEventListener('resize',fit);fit()
function tick(){document.querySelector('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST'}
tick();setInterval(tick,1000)
const places=[
['Vidhana Soudha','Karnataka’s legislature meets here. Stand on the public pavement along Dr B. R. Ambedkar Road and look up at the dome. Across the road, the red façade of Attara Kacheri, home to the Karnataka High Court, gives you a second landmark in the same view.','Vidhana Soudha'],
['Cubbon Park','Leave the wide paths for a shaded loop around the bandstand. Look for the red walls of the State Central Library, then take a seat under the trees before heading back towards the metro.','Cubbon Park bandstand'],
['Masala dose','Ask for a masala dose at a darshini, a quick-service eatery. Break through the crisp edge first, then scoop up the potato filling with a little coconut chutney. Finish with filter coffee in a steel tumbler.','darshini near Church Street']]
const modal=document.querySelector('dialog')
document.querySelectorAll('.card').forEach((card,i)=>card.onclick=()=>{
 const [name,copy,query]=places[i]
 modal.querySelector('img').src=card.querySelector('img').src
 modal.querySelector('h3').textContent=name
 modal.querySelector('p').textContent=copy
 modal.querySelector('a').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query+', Bengaluru')
 modal.showModal()
})
document.querySelector('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
const walks=[
['Granite & red brick','Vidhana Soudha Metro Station','Attara Kacheri','State Central Library Cubbon Park','Start at Vidhana Soudha metro. Take in the High Court from the street, then head into Cubbon Park towards the library.'],
['Under the trees','Cubbon Park Metro Station','Cubbon Park Bandstand','State Central Library Cubbon Park','Walk from Cubbon Park metro to the bandstand. Follow the shaded paths south to the library and stop for a break on a park bench.'],
['Bookshops & breakfast','Mahatma Gandhi Road Metro Station','Church Street','Blossom Book House Church Street','Leave MG Road metro for Church Street. Stop for a dose and filter coffee along the way, then set aside some time to explore the shelves at Blossom.']]
for(const [label,start,via,end,copy] of walks){
 const params=new URLSearchParams({api:1,origin:start+', Bengaluru',waypoints:via+', Bengaluru',destination:end+', Bengaluru',travelmode:'walking'})
 document.querySelector('#routes').insertAdjacentHTML('beforeend','<details><summary>'+label+'</summary><p>'+copy+'</p><a class="map" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?'+params+'">Open walk in Maps ↗</a></details>')
}
