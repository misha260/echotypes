const layers=[7,9,10,11,20,21,33,32,22,31,24,26,25,23,12,28,29,30,0,8,19,16,18,17,13,15,14,0]
function profile(i){
 const [name,user]=artists[i],a=document.createElement('a')
 a.href='https://'+(user.startsWith('!')?'www.instagram.com/'+user.slice(1):'t.me/'+user)
 a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',name+(i===26?' (guitar live)':''))
 a.textContent=name;return a
}
for(let i of [8,28,29]){
 trio.append(profile(i))
 let a=profile(i);a.textContent='';credits.append(a)
}
const around=[0,1,2,3,6,10,9,18]
const below=layers.map((_,i)=>i).filter(i=>!around.includes(i))
layers.forEach((layer,i)=>{
 const a=profile(i),j=Math.floor(i/2),sign=i%2?1:-1
 a.className='artist'+(i===27?' handle':'')
 a.style.cssText='--x:'+ (50+sign*(21+Math.min(10,j*1.25)+(i*7%9)))+'%;--m:'+(50+sign*(28+Math.min(5,j)+(i*3%4)))+'%;--tilt:'+((i*7%11)-5)+'deg;top:'+((j+.48+(i*7%5)*.045)*100/14)+'%'
 if(layer){
 let img=new Image();img.alt=artists[i][0];img.loading='lazy';img.src=layer+'.webp';a.replaceChildren(img)
 }else if(i===27)a.innerHTML='unknwn.<wbr>user296765771'
 const k=around.indexOf(i)
 if(k>=0){
  a.classList.add('flank')
  a.style.setProperty('--side',k%2?'1':'-1')
  a.style.setProperty('--level',Math.floor(k/2))
 }else a.style.order=below.indexOf(i)+1
 rows.append(a)
})
Object.values(promos).forEach((code,i)=>{
 const b=presents.appendChild(document.createElement('button'))
 b.setAttribute('aria-label','Подарок '+(i+1))
 b.innerHTML='<img loading="lazy" src="present.svg" alt="">'
 b.onclick=()=>{localStorage.promo=code;sync();found.textContent='Тестовый код '+code+' · без скидки'}
})
shirts.innerHTML='<div class="tee"><a href="'+photos.black+'" target="_blank" rel="noopener"><img width="1280" height="1221" loading="lazy" alt="Чёрная футболка Echotypes, открыть фото" src="'+photos.black+'"></a></div><a class="order" target="_blank" rel="noopener">Оставь предзаказ <span class="fairy">Telegram</span></a>'
function sync(){
 let promo;try{promo=localStorage.promo}catch{}
 const code=Object.values(promos).includes(promo)?promo:''
 const msg='Привет! Хочу предзаказать чёрную футболку echo.types.'+(code?' Тестовый код '+code+'.':'')
 shirts.querySelector('.order').href='https://t.me/'+(telegramRecipient?telegramRecipient+'?':'share/url?url=echo.types&')+'text='+encodeURIComponent(msg)
}
sync()
const mask=document.createElement('canvas'),ctx=mask.getContext('2d',{willReadFrequently:true})
logo.decode().then(()=>{mask.width=logo.naturalWidth;mask.height=logo.naturalHeight;ctx.drawImage(logo,0,0)})
function dot(x,y,d,cls){
 let el=field.appendChild(document.createElement('i'));el.className=cls;el.style.cssText='left:'+x+'%;top:'+y+'%;width:'+d+'px;height:'+d+'px';return el
}
field.onclick=e=>{
 let r=field.getBoundingClientRect(),l=logo.getBoundingClientRect(),X=e.detail?e.clientX:l.left+l.width*.47,Y=e.detail?e.clientY:l.top+l.height*.46
 let hit=ctx.getImageData((X-l.left)*mask.width/l.width,(Y-l.top)*mask.height/l.height,1,1).data[3]>20
 let x=100*(X-r.left)/r.width,y=100*(Y-r.top)/r.height,ball=dot(x,y,20,'ball')
 ball.animate([{left:'56%',top:'109%',scale:3.5},{left:(x+56)/2+'%',top:(y+109)/2-24+'%',scale:2},{scale:1}],{duration:360,easing:'ease-out'}).onfinish=()=>{
 ball.remove()
 if(hit)logo.animate([{rotate:'0deg'},{rotate:'5deg'},{rotate:'-4deg'},{rotate:'0deg'}],300)
 for(let j=0;j<12;j++){
 let d=dot(x,y,j?3+Math.random()*9:29,'splat'),a=j*2.4
 d.animate(j?[{transform:'translate(0)'},{transform:'translate('+Math.cos(a)*45+'px,'+Math.sin(a)*45+'px)'},{transform:'translate('+Math.cos(a)*62+'px,'+(Math.sin(a)*60+35)+'px)',opacity:0}]:[{scale:1.2},{scale:1},{opacity:0,translate:'-50% 30%'}],j?480:hit?6500:2200).onfinish=()=>d.remove()
 }}
}
const leaf=new Image()
leaf.src='leaf.webp'
let unfolded=false
const wishes=[['Пусть последний трек','окажется предпоследним.'],['Пусть в новом году','тебя услышат.'],['Пусть по дороге домой','пойдёт первый снег.'],['Пусть рядом будут те,','с кем можно до пяти утра.'],
 ['Пусть тебе всегда','оставляют место у окна.'],
 ['Пусть трек из черновиков','споют хором.'],
 ['Пусть хватит смелости','написать первым.'],
 ['Пусть твоё «когда-нибудь»','случится этой зимой.'],
 ['Пусть дома тебя ждут','и ставят чайник.'],
 ['Пусть однажды в толпе','ты услышишь свой бит.']]
function drawWish(){
 const key='echo.wish.2026'
 try{
  const saved=localStorage.getItem(key)
  if(saved!==null && /^(0|[1-9][0-9]*)$/.test(saved) && Number(saved)<wishes.length)return Number(saved)
 }catch{}
 const pick=Math.floor(Math.random()*wishes.length)
 try{localStorage.setItem(key,String(pick))}catch{}
 return pick
}
const wishIndex=drawWish()
function card(){
 const i=wishIndex
 post.innerHTML='<button class="letter" aria-expanded="false"><canvas width="1400" height="758"></canvas><span></span></button><div class="controls"><button class="order" id="save">Скачать PNG ↓</button></div>'
 const cv=post.querySelector('canvas'),g=cv.getContext('2d'),letter=post.querySelector('.letter'),dl=post.querySelector('#save')
 function fold(){
  letter.setAttribute('aria-expanded',String(unfolded))
  letter.querySelector('span').textContent=unfolded?'убрать в конверт':'достань открытку ↑'
  letter.setAttribute('aria-label',unfolded?wishes[i].join(' ')+' Убрать в конверт':'Достать открытку')
  post.querySelector('.controls').hidden=!unfolded
 }
 letter.onclick=()=>{unfolded=!unfolded;fold()};fold()
 g.drawImage(leaf,0,0,1400,758)
 g.drawImage(logo,96,80,290,586)
 g.textAlign='center';g.fillStyle=['#bf2119','#18623a','#353a78','#a32850'][i%4]
 g.font='86px hand';g.fillText('echo.types',830,196)
 g.fillStyle='#171715';g.font='137px ru,hand'
 wishes[i].forEach((v,j)=>g.fillText(v,844,390+j*151,806))
 dl.onclick=()=>{let a=document.createElement('a');a.download='echo-'+i+'.png';a.href=cv.toDataURL();a.click()}
}
Promise.all([leaf.decode(),logo.decode(),document.fonts.load('137px ru','Пусть'),document.fonts.load('86px hand')]).then(()=>card()).catch(()=>{post.textContent='Обнови страницу, чтобы загрузить открытки.'})
let active=!matchMedia('(prefers-reduced-motion:reduce)').matches,last=0
function flake(x,y,fall){let el=document.body.appendChild(document.createElement('span'));el.className=fall?'flake powder':'flake';el.textContent=fall?'':'✳︎';el.style.cssText='left:'+x+'px;top:'+y+'px;'+(fall?'--diameter:'+(3+Math.random()*5)+'px':'color:#dc2820')
 el.animate([{opacity:.9},{transform:'translate(24px,'+(fall?110:3)+'vh) rotate(160deg)',opacity:fall?.7:0}],fall?4500+Math.random()*3000:680).onfinish=()=>el.remove()}
function toggle(){snow.textContent='снег '+(active?'●':'○');document.querySelectorAll('.flake').forEach(el=>el.remove());last=performance.now()}
snow.onclick=()=>{active=!active;toggle()};toggle()
setInterval(()=>{if(active&&!document.hidden&&(performance.now()-last)%24000<8000)flake(Math.random()*innerWidth,-24,true)},220)
let prev=0;window.onpointermove=e=>{if(active&&e.pointerType==='mouse'&&performance.now()-prev>55){prev=performance.now();flake(e.clientX,e.clientY,false)}}
