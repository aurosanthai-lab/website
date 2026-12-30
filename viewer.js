const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const path=n=>(n>=100?'showcase/'+(n-100):'photos/'+n)+'.webp'
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('header').addEventListener('click',e=>{if(e.target.closest('a')&&$('nav').classList.contains('open'))$('#menu').click()})
$('#quote').onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(e.target)
 window.open('https://wa.me/919787332777?text='+encodeURIComponent('Hello Auro Santhai, please quote for '+data.get('product')+'. '+data.get('project')),'_blank','noopener')
}
const groups={'Modular cabins':[141,2,1],'Water tanks':[137,101],'Sanitation units':[134,123,139,129,124,125,126,127,128,131,132],'Interiors':[136,111,108,112,109,110,113],'Delivery':[106,105,107],'RCC rings':[143,31],'RCC pipes':[30,28],'Septic tanks':[147,148]}
const names=Object.keys(groups),photos=Array.from({length:Math.max(...Object.values(groups).map(a=>a.length))},(_,i)=>Object.values(groups).map(a=>a[i]).filter(Boolean)).flat()
function button(parent,html,click){
 const b=document.createElement('button')
 b.innerHTML=html;b.onclick=click;$(parent).append(b);return b
}
const light=$('#light'),category=n=>names.find(k=>groups[k].includes(n))
let list,index,preview=-1
const mode=$('#mode')
function photoMode(){
 if(preview<0)return
 preview=-1
 $('.feature').prepend(stage);stage.setAttribute('aria-label',heroNames[current])
 $('#light img').hidden=false
 mode.textContent='View 3D model'
 draw()
}
light.onclose=photoMode
mode.onclick=()=>{
 if(preview>=0)return photoMode()
 const n=list[index]
 preview=n===136?1:[1,2,3,3,1,0,4,2][names.indexOf(category(n))]
 $('#light img').hidden=true
 light.insertBefore(stage,$('#light img'))
 mode.textContent='Back to photo'
 stage.setAttribute('aria-label',heroNames[preview]+' · drag to rotate')
 draw()
}
function show(i){
 photoMode()
 index=(i+list.length)%list.length
 $('#light img').alt=category(list[index])
 $('#light img').src=path(list[index])
 $('#light span').textContent=category(list[index])+' · '+(index+1)+' / '+list.length
 if(!light.open)light.showModal()
}
$('#light div button').onclick=()=>show(index-1)
$('#light div button:last-child').onclick=()=>show(index+1)
light.onkeydown=e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)}
all('dialog').forEach(d=>d.firstElementChild.onclick=()=>d.close())
function filter(name){
 list=groups[name]||photos;requestAnimationFrame(schedule)
 $('#gallery').classList.remove('expanded')
 $('#more').hidden=list.length<=8
 $('#more').onclick=()=>{$('#more').hidden=true;$('#gallery').classList.add('expanded');schedule()}
 all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===name))
 $('#gallery').replaceChildren()
 list.forEach((n,i)=>button('#gallery','<img loading="lazy" src="'+path(n)+'" alt="'+category(n)+' photo '+(i+1)+'">',()=>show(i)))
}
;['All',...names].forEach(name=>button('#filters',name,()=>filter(name)))
names.slice(0,4).forEach((name,i)=>button('.grid','<strong>0'+(i+1)+'</strong><img loading="lazy" alt="" src="'+path(groups[name][0])+'">'+name+'<span>View projects ↗</span>',()=>{filter(name);$('#projects').scrollIntoView()}))
filter('All')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let current=-1, position=0, travel=0, draw, finish=0
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.add('reveal');observer.unobserve(entry.target)}
}))
all('#products,#projects,#about,footer').forEach(el=>observer.observe(el))
function select(i){
 finish=i
 
 $('#finish').textContent=i?'White & steel':'Cream & wood'
 all('.switch button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 draw?.()
}
all('.switch button').forEach((b,i)=>b.onclick=()=>{select(i)})
const stage=$('#stage')
const story=$('#story'), hero=$('.hero')
const heroNames=['Concrete rings',...names.slice(0,3),'Pipes & rings']
$('#productPhotos').onclick=()=>{
 const key=['RCC rings','Modular cabins','Water tanks','Sanitation units','RCC pipes'][current]
 filter(key);show(0)
}
$('#ringPhotos').onclick=()=>{$('#quote select').value='Concrete rings';$('#contact').scrollIntoView()}
const titles=['Concrete<br>Rings','Modular<br>Cabins','Water<br>Tanks','Sanitation<br>Units','Pipes &amp;<br>Rings']
const copy=['Precast concrete rings for drainage and sanitation projects across Puducherry and Tamil Nadu.','Explore our modular cabins in two finishes. Drag the model to see the roof, awning and window details.',
 'Explore rooftop water storage and underground sumps for homes, farms and commercial sites.',
 'See how individual precast toilet units can stand alone or form a row for larger worksites.',
 'Compare concrete pipes and rings for drainage and site infrastructure. Ask us about sizes for your project.']
function change(i){
 current=i
 if(!motion.matches) for(const el of all(".copy h1,.copy p,#item")) el.animate([{opacity:.25,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}],{duration:340,easing:"ease-out"})
 $('.copy small').textContent='0'+(i+1)+' / 05 · '+(i?'Ferrocement':'Precast concrete');$('#item').textContent=heroNames[i]
 stage.setAttribute('aria-label',heroNames[preview>=0?preview:i])
 $('.copy h1').innerHTML=titles[i]+'<em>.</em>'
 $('.copy p').textContent=copy[i]
 $('.switch').hidden=i!==1; $('#ringPhotos').hidden=i!==0
 all('#steps button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
}
const rail=$('#products'),track=$('#track')
const clamp=x=>Math.max(0,Math.min(1,x))
let visualY=scrollY, lastTime=0
const journey=$('#journey'),scenePanel=$('#scene')
const cards=all('.grid button')
const localPhoto=$('.localPhoto img'), localText=$('.localText')
const limit=x=>Math.max(-1,Math.min(1,x))
let updateFilm=()=>{}
function parallax(){
 updateFilm()
 const lag=scrollY-visualY, vh=innerHeight, vw=innerWidth
 const enabled=!motion.matches
 const phase=el=>enabled?limit((vh/2-lag-el.getBoundingClientRect().top-el.offsetHeight/2)/vh):0
 const pin=(el,child)=>enabled?clamp((-lag-el.getBoundingClientRect().top)/Math.max(1,el.offsetHeight-child.offsetHeight)):0
 const range=Math.max(0,track.scrollWidth-vw+vw*.05)
 const fraction=pin(rail,$('#rail'))
 const journeyTime=pin(journey,scenePanel)
 const shift=phase($('#statement')),about=phase($('#about')),contact=phase($('#contact'))
 const ticker=phase($('.ticker')),project=phase($('#projects h2').parentElement)
 const photos=all('#gallery button')
 const centers=photos.map(el=>enabled&&el.offsetHeight?limit((vh*.5-lag-el.getBoundingClientRect().top-el.offsetHeight*.5)/vh):0)
 const distance=range*fraction
 const cardOffsets=cards.map(el=>enabled?limit((el.offsetLeft+el.offsetWidth/2-distance-vw/2)/vw):0)
 $('#meter').style.width=100*visualY/Math.max(1,document.documentElement.scrollHeight-vh)+'%'
 track.style.transform='translate3d('+-distance+'px,0,0)'
 cards.forEach((el,i)=>{
 const x=cardOffsets[i]
 el.style.transform='perspective(1200px) rotateY('+(-x*20)+'deg) translateY('+Math.abs(x)*5+'vh) scale('+(1-Math.abs(x)*.12)+')'
 el.querySelector('img').style.objectPosition=(50-x*42)+'% '+(50+x*38)+'%'
 })
 localPhoto.style.transform='translate3d(0,'+shift*10+'%,0) scale('+(1+.065*Math.abs(shift))+')'
 localText.style.transform='translate3d(0,'+(-shift*Math.min(44,vw*.045))+'px,0)'
 const t=journeyTime
 scenePanel.firstElementChild.style.transform='translate3d(0,'+(t-.5)*16+'%,0) scale('+(1+t*.34)+')'
 scenePanel.querySelector('h2').style.transform='translate3d('+t*6+'vw,'+(-t*24)+'vh,0)'
 all('.prints img').forEach((img,i)=>{
 const p=clamp((t-i*.3)/.62)
 img.style.transform='translate3d(0,'+((1-p)*125-p*(i?4:vw<800?29:6))+'vh,0) rotate('+(i?6:-7)+'deg)'
 })
 $('#projects h2').style.transform='translateX('+project*4+'vw)'
 photos.forEach((el,i)=>{
 const x=centers[i],dir=i%2?1:-1
 el.firstElementChild.style.transform='perspective(900px) rotateX('+x*dir*8+'deg) translateY('+x*dir*4+'%) scale('+(enabled?1.11:1)+')'
 })
 $('#about figure img').style.transform='translateY('+about*11+'%) scale('+(1+Math.abs(about)*.22)+')'
 $('#about>div').style.transform='translateY('+about*(vw<800?4:12)+'vh)'
 $('.ticker').style.transform='translateX('+(-22-ticker*24)+'%)'
 $('#contact').style.setProperty('--lift',Math.min(0,contact)*-14+'vh')
 $('#contact').style.backgroundPosition=(50+contact*45)+'% 50%'
}
let separation=0
const ringSpan=()=>motion.matches?0:.9
const stopAt=i=>i===0?0:(i+ringSpan())/(4.35+ringSpan())
$('#down').onclick=()=>window.scrollTo({top:story.offsetTop+stopAt(current+1)*(story.offsetHeight-hero.offsetHeight),behavior:motion.matches?'instant':'smooth'})
function sync(){
 parallax()
 const length=story.offsetHeight-hero.offsetHeight
 const storyProgress=clamp((visualY-scrollY-story.getBoundingClientRect().top)/length)
 const raw=storyProgress*(4.35+ringSpan())
 const split=clamp(raw/.9)
 separation=motion.matches?0:split*split*(3-2*split)
 travel=Math.max(0,raw-ringSpan())
 hero.style.setProperty('--split',separation)
 const i=Math.min(4,Math.floor(travel+.5))
 if(current!==i)change(i)
 const x=Math.min(4,travel), f=Math.max(0,Math.min(1,(x%1-.13)/.74))
 position=motion.matches?i:Math.floor(x)+f*f*f*(10+f*(-15+6*f))

 const depth=motion.matches?0:Math.sin(travel*Math.PI*2)
 hero.style.setProperty('--drift',depth+'')
 hero.style.setProperty('--angle',motion.matches?'0deg':(travel*60+separation*80)+'deg')
 hero.style.setProperty('--progress',100*storyProgress+'%')
 if(story.getBoundingClientRect().bottom>=0)draw?.()
}
heroNames.forEach((n,i)=>button('#steps','<em>0'+(i+1)+'</em> '+n,()=>{
 window.scrollTo({top:scrollY+story.getBoundingClientRect().top+(story.offsetHeight-hero.offsetHeight)*stopAt(i),behavior:motion.matches?'instant':'smooth'})
}))
let pending=false
function schedule(){
 if(pending)return
 pending=true
 requestAnimationFrame(now=>{
 pending=false
 const dt=Math.min(35,now-lastTime)
 lastTime=now
 const delta=scrollY-visualY
 visualY=motion.matches||Math.abs(delta)<.25||Math.abs(delta)>innerHeight*1.4?scrollY:visualY+delta*(1-Math.exp(-dt/78))
 sync()
 if(visualY!==scrollY)schedule()
 })
}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
motion.onchange=schedule
sync()
try{init()}catch(err){
 console.error(err)
 const images=[141,1,137,134,123].map(n=>{
 const img=document.createElement('img')
 img.src=path(n);img.alt='';return img
 })
 stage.replaceChildren(...images)
 draw=()=>{
 images[1].src=path(1+finish)
 images.forEach((img,i)=>{
 const d=i-position
 img.style.opacity=Math.max(0,1-Math.abs(d))
 img.style.transform='translateY('+d*45+'%) scale('+(1-Math.abs(d)*.15)+')'
 })
 }
}
sync()
function init(){
 const T=THREE,r=new T.WebGLRenderer({alpha:true,antialias:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(33,1,.1,100)
 stage.append(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
 const sun=new T.DirectionalLight(0xfff0d8,2.35)
 sun.position.set(-4,7,4)
 r.shadowMap.enabled=true
 r.shadowMap.type=T.PCFSoftShadowMap
 sun.castShadow=true
 sun.shadow.mapSize.set(1024,1024)
 sun.shadow.normalBias=.012
 sun.shadow.bias=-.00035
 const rim=new T.DirectionalLight(0xaccaff,1.5)
 rim.position.set(4,3,-4)
 scene.add(sun,rim,new T.HemisphereLight(0xf3f7ff,0xd5d3d2,1.62))
 const textures={}
 for(const [key,url] of Object.entries(surfaceMaps)){
 const map=new T.TextureLoader().load(url,()=>draw?.())
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 map.wrapS=map.wrapT=T.MirroredRepeatWrapping
 if(key==='cement'||key==='stone')map.repeat.set(2,1.5)
 textures[key]=map
 }
 const concrete=new T.MeshStandardMaterial({map:textures.cement,bumpMap:textures.cement,bumpScale:.034,roughness:.95,color:0xffffff})
 const models=names.slice(0,4).map(()=>new T.Group())
 scene.add(...models)
 let group=models[0]
 const black=0x303339
 function box(w,h,d,x,y,z,color=black){
 const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color}))
 m.castShadow=m.receiveShadow=true
 m.position.set(x,y,z);group.add(m);return m
 }
 const body=box(5,2.8,3,0,0,0)
 box(5.1,.2,3.1,0,1.5,0)
 box(5.05,.09,3.05,0,-1.41,0)
 box(1.12,2.18,.1,-.95,-.34,1.54)
 const door=box(.91,2,.06,-.95,-.4,1.59)
 door.material.color.set(0xffffff);door.material.map=textures.wood
 door.material.roughness=.73
 body.material.bumpMap=textures.paint
 body.material.bumpScale=.03
 body.material.map=textures.paint
 box(.19,.025,.075,-.65,-.25,1.655)
 box(.03,.12,.035,-.58,-.28,1.64)
 function windowFrame(x,z){
 box(1,1.25,.09,x,.09,z)
 const sign=Math.sign(z)
 const pane=box(.85,1.07,.04,x,.09,z+sign*.05,0xffffff)
 pane.material.map=textures.glass
 pane.material.roughness=.28
 box(.03,1.1,.04,x,.09,z+sign*.09)
 box(.87,.028,.04,x,.1,z+sign*.09)
 }
 windowFrame(.7,1.53);windowFrame(0,-1.53)
 box(4,.045,.65,-.1,1,1.8,0xededeb)
 for(const x of [-1.85,-.1,1.65]){
 box(.04,.045,.6,x,.95,1.8)
 box(.04,.04,.64,x,.81,1.78).rotation.x=-.5
 }
 box(.24,.1,.1,-.95,1.18,1.54,0xfff6df)

 box(4,.035,.04,-.1,.955,2.08)
 box(.27,.135,.055,-.95,1.18,1.51,0x868889)
 const cement=0xbab6ae
 function ring(radius,tube,x,y,z,arc=Math.PI*2){
 const m=new T.Mesh(new T.TorusGeometry(radius,tube,10,36,arc),new T.MeshStandardMaterial({color:0x766959,metalness:.25}))
 m.position.set(x,y,z);m.castShadow=true;group.add(m);return m
 }
 group=models[1]
 box(4,2.45,2.85,0,.28,0,cement)
 box(4.09,.18,2.94,0,1.57,0,0xaaa69d)
 box(.96,.035,.9,.85,1.68,0,0x474540)
 box(.9,.065,.85,.85,1.72,0x0,0x78756e)
 for(const x of [-1.45,1.45]) for(const z of [-1.16,1.16])ring(.12,.017,x,1.66,z,Math.PI)
 for(const y of [-.72,1.25]){
 ring(.075,.024,1.4,y,1.46)
 box(.11,.11,.01,1.4,y,1.43,0x151519)
 }
 box(4.05,.11,2.89,0,-.9,0,0x938e86)
 for(const x of [-1.8,0,1.8])box(.27,.85,2.8,x,-1.35,0,0x99958f)
 group=models[2]
 const booths=[]
 for(const x of [-.98,.98]){
 const start=group.children.length
 box(1.87,3.4,1.94,x,0,0,cement)
 box(1.94,.14,2.08,x,1.75,0,0x938e86)
 box(1.94,.17,2,x,-1.72,0,0x827f79)
 for(const side of [-1,1]){
 box(.12,3.35,.11,x+side*.85,0,.98,cement)
 box(.017,.19,.53,x+side*.94,1.36,0,0x242325)
 }
 box(1.16,2.94,.045,x,-.17,.98,0x303030)
 box(1.12,2.9,.07,x,-.17,1,0x918f89)
 box(1.16,.4,.06,x,1.49,.99,0xffefcf);for(let k=-3;k<=3;k++)box(.057,.24,.04,x+k*.15,1.49,1.03,0x151519)
 for(const y of [-1,1])box(.35,.055,.045,x+.41,y,1.05,0xdadada)
 box(.31,.05,.08,x-.46,0,1.05,0xb6b6af);box(.09,.13,.05,x-.45,-.08,1.07,0x995727)
 booths.push(group.children.slice(start))
 }
 for(const m of models[1].children){
 if(m.geometry.type!=='BoxGeometry')continue
 const {width,height}=m.geometry.parameters
 if(width>=.8||height>.5)m.material.color.set(height>2?0xffefd9:0x344962)
 }
 group=models[3]
 const profile=[[.68,-1.92],[.695,-1.95],[.785,-1.95],[.8,-1.93],[.8,1.93],[.785,1.95],[.695,1.95],[.68,1.92],[.68,-1.92]].map(p=>new T.Vector2(...p))
 const geometry=new T.LatheGeometry(profile,80)
 const colors=[]
 for(let j=0;j<geometry.attributes.position.count;j++){
 const v=[.12,.75,1,1,1,1,.75,.12,.12][j%profile.length]
 colors.push(v,v,v)
 }
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const pipeMat=concrete.clone()
 pipeMat.side=T.DoubleSide;pipeMat.vertexColors=true
 pipeMat.map=pipeMat.bumpMap=null
 pipeMat.color.set(0x49869b)
 for(const [x,y] of [[-.82,-.7],[.82,-.7],[0,.72]]){
 const pipe=new T.Mesh(geometry,pipeMat)
 pipe.castShadow=pipe.receiveShadow=true;pipe.rotation.x=Math.PI/2;pipe.position.set(x,y,0);group.add(pipe)
 }

 // Two sizes of stacked precast rings with bevelled rims and shaded bores.
 const rings=new T.Group()
 scene.add(rings)
 models.unshift(rings)
 const ringMat=concrete.clone()
 ringMat.vertexColors=true
 ringMat.map=ringMat.bumpMap=null
 ringMat.color.set(0x86c4c7)
 for(const [radius,x,z,count] of [[1.2,-1.39,-.51,3],[1.52,1.36,.42,4]]){
 const section=[
 [radius-.14,-.47,.22],[radius-.02,-.47,.44],[radius,-.445,.76],
 [radius,-.39,.96],[radius,.41,1],[radius,.453,.93],[radius-.018,.47,1],
 [radius-.124,.47,1],[radius-.15,.45,.83],[radius-.15,.36,.71],
 [radius-.15,.06,.51],[radius-.15,-.44,.24],[radius-.14,-.47,.22]]
 const geo=new T.LatheGeometry(section.map(([r,h])=>new T.Vector2(r,h)),128)
 const shades=[]
 for(let j=0;j<geo.attributes.position.count;j++){
 const [r,h,v]=section[j%section.length]
 shades.push(v,v,v)
 geo.attributes.uv.setXY(j,geo.attributes.uv.getX(j)*2.6,(h+.5)*.58)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 for(let row=0;row<count;row++){
 const piece=new T.Mesh(geo,ringMat)
 piece.castShadow=piece.receiveShadow=true
 piece.position.set(x,-1.32+row*.944,z)
 piece.rotation.y=row*1.81
 piece.userData={start:piece.position.clone(),row,count}
 rings.add(piece)
 }
 }
 const finishes={
 123:[0x32363e,0xeab34e,0x434851],124:[0xaab1bb,0x959da6,0xffffff],125:[0xffbf00,0x999999,0xffffff],126:[0x076ccc,0xddeeff,0xffffff],127:[0xffddb1,0x523629,0x523629],128:[0xffffff,0x830829,0x830829],129:[0xfff6e8,0x102f59,0x102f59],131:[0xda1922,0xda1922,0xffffff],139:[0x11834b,0xffffff,0xffffff]}
 mode.hidden=false
 let yaw=-.53,pitch=.28,zoom=1,previous=0
 draw=()=>{
 const w=stage.clientWidth,h=stage.clientHeight
 if(!w||!h)return
 const pos=preview<0?position:preview
 const spread=preview<0?separation*(1-clamp(pos)):0
 const palette=preview===3&&finishes[list[index]]
 booths.forEach((parts,j)=>{
 const [wall,trim,panel]=palette||(j?[0xffe4c1,0x815039,0xd95920]:[0xfff3dd,0x38485b,0x096379])
 parts.forEach((m,k)=>{
 m.visible=!palette||!j
 m.userData.origin??=m.position.x
 m.position.x=m.userData.origin+(palette ? .98 : 0)
 if(k===9)m.material.color.set(palette?trim:0xffefcf);if([0,1,2,3,5,8].includes(k))m.material.color.set(!k?wall:k===8?panel:trim)
 })
 })
 for(const piece of rings.children){
 const {start,row,count}=piece.userData
 const side=count===3?-1:1
 const depth=row/(count-1)
 const lift=spread*(.82+.18*depth)
 piece.position.copy(start)
 piece.position.y+=(row-(count-1)/2)*.83*lift
 piece.position.x+=side*(.24+depth*.42)*lift
 piece.position.z+=side*(.55-depth*1.12)*lift
 piece.rotation.y=row*1.81+side*lift*(.5+depth)
 piece.rotation.z=side*lift*(depth-.5)*.23
 }
 models.forEach((m,i)=>{
 const d=i-pos, amount=Math.abs(d)
 m.visible=amount<1
 const turn=preview>=0||motion.matches?0:travel-i
 m.rotation.y=-turn*.88+d*.53+(i===0?spread*.52:0)
 m.rotation.x=d*.22
 m.position.set(d*2.45,-d*3.65,-amount*1.3)
 m.scale.setScalar((1-amount*.36)*(i===0?1-spread*.27:1))
 })
 body.material.color.set(finish?0xf2fbff:0xfff7e9)
 door.material.map=finish?textures.steel:textures.wood
 if(parseInt(r.domElement.style.width)!==w||parseInt(r.domElement.style.height)!==h)r.setSize(w,h);cam.aspect=w/h
 const distance=(Math.max(10,(palette ? 6.4 : 12)/cam.aspect)+Math.max(0,1-pos)*1.55)/zoom
 cam.position.setFromSphericalCoords(distance,Math.PI/2-Math.min(1.46,pitch+.21*Math.max(0,1-pos)),yaw)
 cam.lookAt(0,0,0);cam.updateProjectionMatrix();r.render(scene,cam)
 }

 new ResizeObserver(draw).observe(stage)
 stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId)}
 stage.onpointermove=e=>{
 if(stage.hasPointerCapture(e.pointerId)){
 yaw-=e.movementX*.012;pitch=T.MathUtils.clamp(pitch+e.movementY*.009,0,1.45);draw()
 }}
 

}



const room=$('#screen img:last-child')
updateFilm=()=>{
 const section=$('#filmStory'),panel=$('#material')
 const progress=motion.matches?1:clamp((visualY-scrollY-section.getBoundingClientRect().top)/(section.offsetHeight-panel.offsetHeight))
 panel.style.setProperty('--phase',progress)
 room.style.opacity=clamp((progress-.15)*2)
}
schedule()
const crane=document.createElement('div')
crane.id='crane'
crane.hidden=true
crane.setAttribute('aria-hidden','true')
crane.innerHTML="<svg viewBox=\"0 0 76 86\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<defs><linearGradient id=\"cast\"><stop stop-color=\"#93959f\"/><stop offset=\".35\" stop-color=\"#f5f4ee\"/><stop offset=\"1\" stop-color=\"#888691\"/></linearGradient></defs>\n<g stroke=\"#171329\" stroke-width=\"2\">\n<path d=\"M8 18L49 3 69 18M45 18L49 3 53 18\"/>\n<path d=\"M45 20H53V62H45Z M6 16H72V22H6Z\" fill=\"#19172d\"/>\n<path d=\"M38 62H60V66H38Z\" fill=\"#9085ad\"/>\n<path d=\"M61 21H72V29H61Z\" fill=\"#69539e\"/>\n<path d=\"M36 22H45V32H35V26Z\" fill=\"#ab9afe\"/>\n</g>\n<path stroke=\"#e6e1ff\" stroke-width=\".9\" d=\"M8 17L49 3 69 17M45 17L49 3 53 17\"/>\n<path stroke=\"#86f8bd\" stroke-width=\"1.35\" d=\"M6 16H72V22H6ZM9 22L15 16 21 22 27 16 33 22 39 16 45 22 51 16 57 22 63 16 69 22M45 23V61H53V23M45 23L53 31 45 39 53 47 45 55 52 61M53 23L45 31 53 39 45 47 53 55 46 61\"/>\n<path fill=\"#1b2437\" d=\"M37 24H43V29H36Z\"/>\n<path stroke=\"#fff\" d=\"M64 23V27M68 23V27\"/>\n<g id=\"load\">\n<path id=\"cable\" d=\"M16 22V52\" stroke=\"#201a30\" stroke-width=\"3\"/>\n<path id=\"wire\" d=\"M16 22V52\" stroke=\"#e5e4e2\" stroke-width=\"1.15\"/>\n<g id=\"cabin\">\n<path d=\"M5 12L16 0 27 12\" stroke=\"#151329\" stroke-width=\"2.6\"/>\n<path d=\"M5 12L16 0 27 12\" stroke=\"#d7d6d8\" stroke-width=\"1.15\"/>\n<rect x=\"13\" y=\"-4\" width=\"6\" height=\"6\" rx=\"2\" fill=\"#a684ff\" stroke=\"#131023\"/>\n<path d=\"M3 12L23 14V30L3 28Z\" fill=\"#f9edda\" stroke=\"#151329\"/>\n<path d=\"M23 14L30 11V26L23 30Z\" fill=\"#ac9e91\" stroke=\"#151329\"/>\n<path d=\"M2 12L10 9 31 11 23 15Z\" fill=\"#635a72\" stroke=\"#151329\" stroke-width=\"1.6\"/>\n<path d=\"M6 17L12 17.5V29L6 28Z\" fill=\"#ad6035\" stroke=\"#322327\"/>\n<path d=\"M15 18L21 18.5V24L15 23.5Z\" fill=\"#83b5cb\" stroke=\"#242636\" stroke-width=\"1.4\"/>\n<path d=\"M18 18V24M3 28L23 30 30 26\" stroke=\"#222338\"/>\n</g></g>\n<circle cx=\"49\" cy=\"3\" r=\"1.8\" fill=\"#ff806e\"/>\n<circle cx=\"6\" cy=\"19\" r=\"5\" fill=\"#171329\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle cx=\"6\" cy=\"19\" r=\"2.8\" fill=\"#83f3ac\"/>\n</svg>"
document.body.append(crane)
const fine=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
let swing=0,velocity=0,anim=0,oldY=scrollY,mx=-1,my=-1
let rope=52, desired=52, lastSwing=0
function sway(now){
 const dt=Math.min(.032,(now-lastSwing)/1000)
 lastSwing=now
 velocity+=(-43*swing-5.6*velocity)*dt
 swing=limit((swing+velocity*dt)/14)*14
 rope+=(desired-rope)*(1-Math.exp(-8*dt))
 for(const line of [$('#wire'),$('#cable')])line.setAttribute('d','M16 22V'+rope)
 $('#load').setAttribute('transform','rotate('+swing+' 16 22)')
 $('#cabin').setAttribute('transform','translate(0 '+rope+') rotate('+(-swing*.85)+' 16 0)')
 anim=Math.abs(swing)+Math.abs(velocity)+Math.abs(rope-desired)>.06?requestAnimationFrame(sway):0
}
function pushCrane(force){
 velocity=limit((velocity+force)/85)*85
 if(!anim){lastSwing=performance.now();anim=requestAnimationFrame(sway)}
}
function hideCrane(){
 crane.hidden=true
 document.documentElement.classList.remove('craneOn')
}
function pointAt(el){
 if(!fine.matches||!el||el.closest('input,textarea,select,dialog,video,[contenteditable]')||light.open)return hideCrane()
 crane.hidden=false
 document.documentElement.classList.add('craneOn')
 crane.style.transform='translate3d('+(mx-4.5)+'px,'+(my-14.25)+'px,0)'
}
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return hideCrane()
 mx=e.clientX;my=e.clientY
 pointAt(e.target)
 if(!crane.hidden)pushCrane(e.movementX*.45)
})
addEventListener('scroll',()=>{
 if(mx>=0&&fine.matches){
 pointAt(document.elementFromPoint(mx,my))
 if(!crane.hidden){desired=42+10*Math.cos(scrollY*.005);pushCrane(0)}
 }
 oldY=scrollY
},{passive:true})
document.documentElement.addEventListener('pointerleave',()=>{mx=-1;hideCrane()})
fine.onchange=hideCrane
addEventListener('blur',hideCrane)
light.addEventListener('focusin',hideCrane)


let tilted
function resetTilt(){
 if(!tilted)return
 for(const key of ['--tilt','--rx','--ry']) tilted.style.removeProperty(key)
 tilted=null
}
document.addEventListener('pointermove',e=>{
 const img=e.target.closest('#gallery img,.grid img,#about img,.localPhoto img,.prints img,#scene>img,#light img')
 if(img!==tilted)resetTilt()
 if(!img||motion.matches)return
 tilted=img
 const r=img.getBoundingClientRect()
 const x=limit(2*(e.clientX-r.left)/r.width-1),y=limit(2*(e.clientY-r.top)/r.height-1)
 if(light.contains(img)){
 img.style.setProperty('--rx',-y*9+'deg')
 img.style.setProperty('--ry',x*10+'deg')
 }else img.style.setProperty('--tilt',[-y,x,0,Math.hypot(x,y)*4+'deg'].join(' '))
})
document.addEventListener('pointerup',resetTilt)
document.addEventListener('pointercancel',resetTilt)
document.addEventListener('pointerleave',resetTilt)

