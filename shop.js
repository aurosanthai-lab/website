const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const path=n=>(n>=100?'showcase/'+(n-100):'photos/'+n)+'.webp'
function button(parent,label,click){
 const b=document.createElement('button')
 b.textContent=label
 b.onclick=click
 $(parent).append(b)
}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('header').addEventListener('click',e=>{if(e.target.closest('a')&&$('nav').classList.contains('open'))$('#menu').click()})
const tanks = [
"3-0 3-0 3-10","3-6 3-6 4-10","6-3 3-10 4-7","7-3 3-7 5-7","7-2 5-0 5-7","7-5 5-1 6-7","8-9 5-2 6-7","10-0 5-4 6-7","10-6 5-6 6-7","10-6 6-3 6-7","10-9 6-6 6-7","11-10 6-6 6-7","12-6 6-8 6-7","12-4 7-0 6-7","12-10 7-0 6-7","11-10 7-0 7-7","12-7 7-0 7-7","13-6 7-0 7-7","14-3 7-0 7-7","15-0 7-0 7-7","15-10 7-0 7-7","16-8 7-0 7-7"
].map((row,i)=>(i===0?'500 L':(i===13?12.5:i>13?i-1:i)+' KL')+' · '+row.split(' ').map(v=>v.replace('-','′')+'″').join(' × '))
const products=[
 ['Prefabricated homes','Homes',141,'Custom layouts and finishes. Larger homes can be built on site.',['10 × 25 ft · 250 sq ft']],
 ['Readymade toilets','Sanitation',128,'Choose your fittings, tiles and exterior colour.',['Indian','Western'].flatMap(t=>[t+' · 3.5 × 3.75 × 6.5 ft',t+' · 3.75 × 4 × 6.5 ft'])],
 ['Overhead tanks','Water',137,'For rooftops and elevated structures, subject to a structural and site check.',tanks],
 ['Water tanks','Water',101,'Factory or site construction for homes, farms and industry.',tanks],
 ['Septic tanks','Sanitation',147,'Underground installation with a chamber layout tailored to your site.',tanks],
 ['BIO septic tanks','Sanitation',148,'Includes one treatment tank and 1 kg of BIO bacteria.',tanks],
 ['Combined toilet blocks','Sanitation',134,'Custom partitions, wash areas, urinals and Indian or Western fittings.',['10 × 12 ft · 120 sq ft']],
 ['RCC rings','Drainage',143,'2 in walls for soak pits, wells and inspection chambers.',[1,2,3,4,5].map(x=>x+' ft diameter')],
 ['RCC pipes','Drainage',30,'For stormwater, agricultural and underground drainage.',['1 ft diameter · 6.5 ft long','2 ft diameter · 6.5 ft long']]
]
const cart=new Map()
function renderShop(type){
 $('#stock').replaceChildren()
 products.forEach(([name,group,img,desc,opts],id)=>{
 if(type!=='All'&&group!==type)return
 const card=document.createElement('article')
 card.innerHTML='<button type="button" class="productPhoto" aria-label="Enlarge '+name+'"><img src="'+path(img)+'" alt="'+name+'"></button><div><h3>'+name+'</h3><p>'+desc+'</p><label>'+(opts===tanks?'Capacity · L × W × H':'Model / size')+'<select>'+[...opts,'Custom'].map(o=>'<option>'+o+'</option>').join('')+'</select></label><form><input aria-label="Quantity" type="number" min="1" max="9999" value="1" required><button class="buy">Add to quote +</button></form><a target="_blank" rel="noopener">Ask for a discount on WhatsApp ↗</a></div>'
 $('#stock').append(card)
 card.querySelector('.productPhoto').onclick=()=>{
 const photo=$('#detail img')
 photo.src=path(img);photo.alt=name
 $('#detail strong').textContent=name
 $('#detail').showModal()
 }
 const select=card.querySelector('select'),qty=card.querySelector('input'),link=card.querySelector('a')
 const description=()=>name+' — '+select.value
 link.onclick=e=>{if(!qty.reportValidity())return e.preventDefault();link.href=wa('Could you offer a discount for '+qty.value+' × '+description()+'?')}
 card.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 const key=description()
 cart.set(key,(cart.get(key)||0)+Number(qty.value))
 refresh()
 $('#basket').scrollIntoView()
 }
 })
}
const wa=msg=>'https://wa.me/919787332777?text='+encodeURIComponent('Hello Auro Santhai, '+msg)
function refresh(){
 $('#lines').textContent=cart.size?'':'Select a product above to start your quote.'
 $('#count').textContent=[...cart.values()].reduce((a,b)=>a+b,0)
 for(const [key,n] of cart){
 const line=document.createElement('div')
 line.textContent=n+' × '+key
 $('#lines').append(line)
 const remove=document.createElement('button')
 remove.textContent='Remove'
 remove.onclick=()=>{cart.delete(key);refresh()}
 line.append(remove)
 }
 $('#order').hidden=!cart.size
 $('#notice').textContent=''
}
$('#order').onsubmit=e=>{
 e.preventDefault()
 const [town,notes]=all('#order input')
 const msg=(e.submitter?.value==='discount'?'please review a discount for this order':$('#count').textContent>1?'please send a bulk quotation':'please send a quotation')+' including delivery and taxes.\n'+[...cart].map(([k,n])=>n+' × '+k).join('\n')+'\nDelivery: '+town.value+'\n'+notes.value
 window.open(wa(msg),'_blank','noopener')
}
for(const name of ['All','Homes','Sanitation','Water','Drainage'])button('#types',name,()=>{all('#types button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===name));renderShop(name)})
$('#types button').click()
refresh()
const payment=$('#payment'),result=$('#result')
let lookup=0
payment.oninput=()=>{lookup++;result.replaceChildren()}
payment.onsubmit=async e=>{
 e.preventDefault()
 const ticket=++lookup
 result.textContent='Checking payment…'
 try{
 if(location.protocol==='file:')throw Error()
 const response=await fetch('/api/payment?id='+encodeURIComponent(payment.querySelector('input').value),{cache:'no-store'})
 const data=await response.json()
 if(ticket!==lookup)return
 if(!response.ok)throw Error()
 if(data.status!=='created'){result.textContent=data.status==='paid'?'This quote has already been paid.':'This payment link is unavailable. Please contact us.';return}
 const a=document.createElement('a')
 a.href=data.url
 a.textContent='Pay '+new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(data.amount/100)+' via Razorpay ↗'
 result.replaceChildren(a)
 }catch{
 if(ticket===lookup)result.textContent='Unable to verify this payment ID. Check the ID or contact us for your approved payment link.'
 }
}

