if(window.top!==window.self){try{window.top.location=window.self.location}catch(e){document.documentElement.hidden=true}}
var bill=document.getElementById('bill');
function calc(){
  var v=+bill.value, save=Math.round(v*12*0.7), kw=Math.max(1,Math.round(v/1500));
  document.getElementById('b').textContent=v.toLocaleString();
  document.getElementById('s').textContent=save.toLocaleString();
  document.getElementById('k').textContent=kw;
  
}
bill.addEventListener('input',calc);calc();
var formStart=Date.now();
document.getElementById('f').addEventListener('submit',function(e){
  e.preventDefault();
  var ok=document.getElementById('ok');
  if(document.getElementById('hp').value){return}
  if(Date.now()-formStart<3000){ok.textContent='Please check your details and try again.';return}
  try{var h=JSON.parse(sessionStorage.getItem('dip_sends')||'[]').filter(function(x){return Date.now()-x<3600000});
    if(h.length>=3){ok.textContent='Too many requests. Please call us instead: 09692114810.';return}
    h.push(Date.now());sessionStorage.setItem('dip_sends',JSON.stringify(h))}catch(x){}
  var nm=document.getElementById('n').value.trim(),em=document.getElementById('e').value.trim();
  if(!/^[A-Za-z\u00C0-\u024F .'-]{2,60}$/.test(nm)){ok.textContent='Please enter a valid name (letters only).';return}
  if(em.length>100||!/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(em)){ok.textContent='Please enter a valid email address.';return}
  ok.textContent='Thanks, '+nm+'. If your email app did not open, please email rjmanubag3@gmail.com or call 09692114810.';
  var a=document.createElement('a');a.href='mailto:rjmanubag3@gmail.com?subject='+encodeURIComponent('Solar quote request')+'&body='+encodeURIComponent('Name: '+nm+'\nEmail: '+em);a.click();
  this.reset();formStart=Date.now();
});
var GALLERY=[]; /* add more items: {type:'image'|'video', src:'/_blob/ID', caption:'Text'} */
(function(){var c=['Installation team mounting solar panels on a rooftop','Securing panels to the mounting rails','Wiring and microinverter setup on the roof','Rooftop solar panel array','Installation team on site with cabling'];
  document.querySelectorAll('.bgfx img').forEach(function(im,i){GALLERY.push({type:'image',src:im.getAttribute('src'),caption:c[i]||''})})})();
GALLERY.unshift({type:'image',src:'images/work1.jpg',caption:'DIP hybrid inverter and LiFePO4 batteries installed, with our team'},{type:'image',src:'images/work2.jpg',caption:'Our installers carrying a panel onto the mounting rails'},{type:'image',src:'images/work3.jpg',caption:'Rooftop solar array installed on a metal roof'});
Array.prototype.splice.apply(GALLERY,[3,0].concat([{type:'image',src:'images/job01.jpg',caption:'DIPOWER solar inverter with a 51.2V 300Ah DIP Power battery'},{type:'image',src:'images/job02.jpg',caption:'Three hybrid inverters connected to a bank of DIP Power batteries'},{type:'image',src:'images/job03.jpg',caption:'Three solar inverters with a DIP Power 51.2V 15kWh battery'},{type:'image',src:'images/job04.jpg',caption:'DIP Power battery being configured with a laptop on site'},{type:'image',src:'images/job05.jpg',caption:'DIPOWER inverter with protection box and DIP Power battery'},{type:'image',src:'images/job06.jpg',caption:'Two hybrid inverters with a battery bank and copper busbar wiring'},{type:'image',src:'images/job07.jpg',caption:'DIPOWER solar inverter and DIP Power battery installed indoors'},{type:'image',src:'images/job08.jpg',caption:'Battery bank and inverter wiring on site'},{type:'image',src:'images/job09.jpg',caption:'Four DIP Power 51.2V 15kWh batteries with a hybrid inverter'},{type:'image',src:'images/job10.jpg',caption:'Large DIP Power battery bank with inverters and distribution box'},{type:'image',src:'images/job11.jpg',caption:'DIPOWER solar inverter with a 51.2V 15kWh DIP Power battery'},{type:'image',src:'images/job12.jpg',caption:'Two DIP Power 51.2V 15kWh batteries connected to an inverter'}]));
var slIdx=0,slTimer=null,slN=0;
function slGo(i,user){var tr=document.getElementById('slTrack');if(!slN)return;slIdx=(i+slN)%slN;tr.style.transform='translateX(-'+(slIdx*100)+'%)';
  document.querySelectorAll('#slDots .dot').forEach(function(x,k){x.classList.toggle('on',k===slIdx)});
  tr.querySelectorAll('video').forEach(function(v){v.pause()});if(user)slReset()}
function slReset(){clearInterval(slTimer);if(window.matchMedia('(prefers-reduced-motion:reduce)').matches||slN<2)return;
  slTimer=setInterval(function(){var gv=document.querySelector('[data-view="gallery"]');if(!gv||gv.hidden||slHold)return;slGo(slIdx+1,false)},5000)}
var slHold=false;
function drawGal(){
  var tr=document.getElementById('slTrack'),dots=document.getElementById('slDots');tr.textContent='';dots.textContent='';
  slN=GALLERY.length;
  GALLERY.forEach(function(it,i){
    var s=document.createElement('figure');s.className='sl';
    if(it.type==='video'){var v=document.createElement('video');v.controls=true;v.preload='metadata';v.src=it.src;s.appendChild(v)}
    else{var b=document.createElement('img');b.className='bl';b.src=it.src;b.alt='';b.setAttribute('aria-hidden','true');
      var m=document.createElement('img');m.className='mn';m.src=it.src;m.alt=it.caption||'Solar installation';s.appendChild(b);s.appendChild(m)}
    if(it.caption){var c=document.createElement('figcaption');c.textContent=it.caption;s.appendChild(c)}
    tr.appendChild(s);
    var d=document.createElement('button');d.className='dot';d.setAttribute('aria-label','Go to photo '+(i+1));d.addEventListener('click',function(){slGo(i,true)});dots.appendChild(d);
  });
  slGo(0,false);slReset();
}
(function(){var sl=document.getElementById('slider'),x0=null;
  document.getElementById('slPrev').addEventListener('click',function(){slGo(slIdx-1,true)});
  document.getElementById('slNext').addEventListener('click',function(){slGo(slIdx+1,true)});
  sl.addEventListener('mouseenter',function(){slHold=true});sl.addEventListener('mouseleave',function(){slHold=false});
  sl.addEventListener('focusin',function(){slHold=true});sl.addEventListener('focusout',function(){slHold=false});
  sl.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')slGo(slIdx-1,true);if(e.key==='ArrowRight')slGo(slIdx+1,true)});
  sl.addEventListener('pointerdown',function(e){x0=e.clientX});
  sl.addEventListener('pointerup',function(e){if(x0===null)return;var dx=e.clientX-x0;x0=null;if(Math.abs(dx)>50)slGo(slIdx+(dx<0?1:-1),true)});
})();
drawGal();
var TESTIMONIALS=[]; /* add only REAL reviews with the customer's permission: {quote:'Their words', who:'Homeowner, Cebu'} */
(function(){var sec=document.getElementById('reviews');
  if(!TESTIMONIALS.length){sec.remove();return}
  var g=document.getElementById('tgrid');
  TESTIMONIALS.forEach(function(t){var c=document.createElement('figure');c.className='tcard';var q=document.createElement('blockquote');q.textContent='\u201c'+t.quote+'\u201d';var w=document.createElement('figcaption');w.textContent=t.who||'Customer';c.appendChild(q);c.appendChild(w);g.appendChild(c)});
})();
(function(){var svg=document.getElementById('bp'),btn=document.getElementById('bpPlay'),tilt=document.getElementById('bpTilt'),stage=document.getElementById('bpStage');
var playing=!window.matchMedia('(prefers-reduced-motion:reduce)').matches;
function set(){stage.classList.toggle('paused',!playing);btn.textContent=playing?'Pause':'Play';btn.setAttribute('aria-pressed',String(playing));try{if(playing){svg.unpauseAnimations()}else{svg.pauseAnimations()}}catch(e){}}
btn.addEventListener('click',function(){playing=!playing;set()});
tilt.addEventListener('input',function(){stage.style.transform='perspective(1100px) rotateX('+tilt.value+'deg) rotateZ('+(-tilt.value/2)+'deg)'});
set();})();
document.querySelectorAll('.tile').forEach(function(t){var el=t.firstElementChild;
  t.addEventListener('pointermove',function(e){var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--ry',(x*26).toFixed(1)+'deg');el.style.setProperty('--rx',(-y*26).toFixed(1)+'deg')});
  function rs(){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')}
  t.addEventListener('pointerleave',rs);t.addEventListener('pointercancel',rs)});
/* ---------- Shop app ---------- */
var SHOW_PRICES=true; /* set to false to hide prices and totals again */
var SHOP_PRICES={panel630:5500,inv4:15000,inv6:35000,inv10:65000,bat256:45000,bat512:82000,bat300:92000};
var SHOP_IDS=['panel630','inv4','inv6','inv10','bat256','bat512','bat300','bat335'];
(function(){
  var MAIL='rjmanubag3@gmail.com',SMS='+639692114810';
  function peso(n){return '\u20b1'+Number(n).toLocaleString('en-PH')}
  function $(id){return document.getElementById(id)}
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
  var cart=[];try{cart=JSON.parse(localStorage.getItem('dip_cart')||'[]');if(!Array.isArray(cart))cart=[]}catch(e){cart=[]}
  cart=cart.filter(function(i){return i&&SHOP_IDS.indexOf(i.id)>-1&&i.qty>0}).map(function(i){return {id:i.id,name:String(i.name).slice(0,80),qty:Math.min(99,Math.floor(i.qty))}});
  var drawer=$('cart'),ov=$('cartOverlay'),body=$('cartBody'),foot=$('cartFoot'),title=$('cartTitle'),count=$('cartCount'),toastEl=$('toast'),formStart=0;
  function save(){try{localStorage.setItem('dip_cart',JSON.stringify(cart))}catch(e){}}
  function nItems(){return cart.reduce(function(a,i){return a+i.qty},0)}
  function total(){return cart.reduce(function(a,i){return a+i.qty*(SHOP_PRICES[i.id]||0)},0)}
  function badge(){var n=nItems();count.textContent=n;count.hidden=!n;var tc=$('tabCount');if(tc){tc.textContent=n;tc.hidden=!n}}
  function toast(t){toastEl.textContent=t;toastEl.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){toastEl.hidden=true},1800)}
  function add(id,name){var f=cart.filter(function(c){return c.id===id})[0];if(f){f.qty=Math.min(99,f.qty+1)}else{cart.push({id:id,name:name,qty:1})}save();badge();toast(name+' added')}
  function chg(id,d){var f=cart.filter(function(c){return c.id===id})[0];if(!f)return;f.qty=Math.min(99,f.qty+d);if(f.qty<1)cart=cart.filter(function(c){return c.id!==id});save();badge();showCart()}
  function openCart(){drawer.hidden=false;ov.hidden=false;document.body.classList.add('noscroll');showCart();$('cartClose').focus()}
  function closeCart(){drawer.hidden=true;ov.hidden=true;document.body.classList.remove('noscroll');$('cartBtn').focus()}
  function showCart(){
    body.textContent='';foot.textContent='';title.textContent=SHOW_PRICES?'Your cart':'Your quote basket';
    if(!cart.length){var e=el('div','cart-empty');e.appendChild(el('p','','Nothing here yet. Browse our solar panels, inverters and batteries and tap Add to cart.'));var b=el('a','btn','Browse products');b.href='#products';b.addEventListener('click',closeCart);e.appendChild(b);body.appendChild(e);return}
    cart.forEach(function(it){
      var r=el('div','ci'),info=el('div','ci-info');info.appendChild(el('strong','',it.name));
      if(SHOW_PRICES&&SHOP_PRICES[it.id])info.appendChild(el('span','',peso(SHOP_PRICES[it.id])+' each'));
      var q=el('div','qty'),m=el('button','','\u2212'),p=el('button','','+');
      m.type='button';p.type='button';m.setAttribute('aria-label','Decrease quantity of '+it.name);p.setAttribute('aria-label','Increase quantity of '+it.name);
      m.addEventListener('click',function(){chg(it.id,-1)});p.addEventListener('click',function(){chg(it.id,1)});
      q.appendChild(m);q.appendChild(el('span','',String(it.qty)));q.appendChild(p);
      var x=el('button','ci-x','Remove');x.type='button';x.addEventListener('click',function(){cart=cart.filter(function(c){return c.id!==it.id});save();badge();showCart()});
      r.appendChild(info);r.appendChild(q);r.appendChild(x);body.appendChild(r)});
    if(SHOW_PRICES){var t=el('div','ci-total');t.appendChild(el('span','','Total'));t.appendChild(el('strong','',peso(total())));foot.appendChild(t)}
    foot.appendChild(el('p','cart-note',SHOW_PRICES?'Delivery and installation are confirmed by our team.':'We will reply with a written quote. No payment is needed now.'));
    var go=el('button','btn',SHOW_PRICES?'Checkout':'Request quote');go.type='button';go.addEventListener('click',showCheckout);foot.appendChild(go);
  }
  function showCheckout(){
    body.textContent='';foot.textContent='';title.textContent=SHOW_PRICES?'Checkout':'Request your quote';formStart=Date.now();
    var pay=SHOW_PRICES?'<label>Preferred payment<select id="opay"><option>Cash</option><option>Bank transfer</option><option>GCash</option></select></label>':'';
    body.innerHTML='<form id="oform" novalidate><input class="hp" id="ohp" tabindex="-1" autocomplete="off" aria-hidden="true">'+
    '<label>Full name<input id="on" maxlength="60" autocomplete="name"></label>'+
    '<label>Mobile number<input id="op" maxlength="20" inputmode="tel" autocomplete="tel"></label>'+
    '<label>Email (optional)<input id="oe" type="email" maxlength="100" autocomplete="email"></label>'+
    '<label>Delivery or pick-up<select id="of"><option>Delivery</option><option>Pick-up</option></select></label>'+
    '<label>Address and city<textarea id="oa" maxlength="200" rows="2" autocomplete="street-address"></textarea></label>'+pay+
    '<label class="chk"><input type="checkbox" id="oi"> I also want installation by DIP Power</label>'+
    '<label>Notes (optional)<textarea id="ono" maxlength="300" rows="2"></textarea></label>'+
    '<p class="ferr" id="oerr" role="alert"></p><button class="btn" type="submit">'+(SHOW_PRICES?'Place order request':'Send quote request')+'</button><button class="btn alt" type="button" id="oback">Back to '+(SHOW_PRICES?'cart':'basket')+'</button></form>';
    $('oback').addEventListener('click',showCart);
    $('oform').addEventListener('submit',function(e){e.preventDefault();submit()});
    $('on').focus();
  }
  function submit(){
    var err=$('oerr');function bad(m){err.textContent=m}
    if($('ohp').value)return;
    if(Date.now()-formStart<3000){bad('Please check your details and try again.');return}
    try{var h=JSON.parse(sessionStorage.getItem('dip_orders')||'[]').filter(function(x){return Date.now()-x<3600000});
      if(h.length>=3){bad('Too many requests. Please call us: 09692114810.');return}
      h.push(Date.now());sessionStorage.setItem('dip_orders',JSON.stringify(h))}catch(x){}
    var nm=$('on').value.trim(),ph=$('op').value.trim(),em=$('oe').value.trim(),ad=$('oa').value.trim(),no=$('ono').value.trim();
    if(!/^[A-Za-z\u00C0-\u024F .'-]{2,60}$/.test(nm)){bad('Please enter your full name (letters only).');return}
    if(!/^[0-9+() -]{7,20}$/.test(ph)){bad('Please enter a valid mobile number.');return}
    if(em&&!/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(em)){bad('Please enter a valid email or leave it blank.');return}
    if($('of').value==='Delivery'&&ad.length<5){bad('Please enter your delivery address.');return}
    ad=ad.replace(/[<>]/g,'');no=no.replace(/[<>]/g,'');
    var ref='DIP-'+new Date().toISOString().slice(2,10).replace(/-/g,'')+'-'+Math.floor(1000+Math.random()*9000);
    var L=['DIP Power '+(SHOW_PRICES?'order request ':'quote request ')+ref,'Name: '+nm,'Phone: '+ph];
    if(em)L.push('Email: '+em);
    L.push($('of').value+(ad?': '+ad:''));
    if(SHOW_PRICES&&$('opay'))L.push('Payment: '+$('opay').value);
    if($('oi').checked)L.push('Installation: Yes, please');
    if(no)L.push('Notes: '+no);
    L.push('Items:');
    cart.forEach(function(i){L.push('- '+i.qty+' x '+i.name+(SHOW_PRICES&&SHOP_PRICES[i.id]?' ('+peso(SHOP_PRICES[i.id]*i.qty)+')':''))});
    if(SHOW_PRICES)L.push('Total: '+peso(total()));
    var txt=L.join('\n');
    cart=[];save();badge();done(nm,ref,txt);
  }
  function done(nm,ref,txt){
    body.textContent='';foot.textContent='';title.textContent='Almost done!';
    var d=el('div','done');d.appendChild(el('h4','','Thank you, '+nm.split(' ')[0]+'!'));
    d.appendChild(el('p','','Your request number is '+ref+'. Tap one button below to send it to us. We will then contact you to confirm stock, price, delivery and installation.'));
    d.appendChild(el('pre','',txt));body.appendChild(d);
    var a=el('a','btn','Send by email');a.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Order '+ref)+'&body='+encodeURIComponent(txt);foot.appendChild(a);
    var t=el('a','btn alt','Send by text message');t.href='sms:'+SMS+'?&body='+encodeURIComponent(txt);foot.appendChild(t);
    var c=el('button','btn alt','Copy request');c.type='button';c.addEventListener('click',function(){try{navigator.clipboard.writeText(txt).then(function(){toast('Copied')})}catch(e){toast('Please select and copy the text')}});foot.appendChild(c);
    var x=el('button','btn alt','Close');x.type='button';x.addEventListener('click',closeCart);foot.appendChild(x);
  }
  document.querySelectorAll('.prod').forEach(function(c,i){
    var id=SHOP_IDS[i];if(!id)return;
    var h=c.querySelector('h3'),name=h.textContent,tx=c.querySelector('.txt'),link=tx.querySelector('a.btn');
    if(SHOW_PRICES&&SHOP_PRICES[id])tx.insertBefore(el('p','price',peso(SHOP_PRICES[id])),h.nextSibling);
    if(id==='bat335'){link.textContent='Ask about availability';return}
    var b=el('button','btn add','Add to cart');b.type='button';b.addEventListener('click',function(){add(id,name)});
    tx.insertBefore(b,link);link.classList.add('alt');link.textContent='Ask a question';
  });
  $('cartBtn').addEventListener('click',openCart);$('tabCart').addEventListener('click',openCart);$('cartClose').addEventListener('click',closeCart);ov.addEventListener('click',closeCart);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!drawer.hidden)closeCart()});
  badge();
})();
var names=['home','products','how','savings','gallery','about','contact'];
function route(){
  var h=location.hash.replace('#','');
  if(names.indexOf(h)<0)h='home';
  document.querySelectorAll('.view').forEach(function(el){el.hidden=el.dataset.view!==h});
  document.querySelectorAll('nav a,.tabbar a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+h)});
  document.title=(h==='home'?'':h.charAt(0).toUpperCase()+h.slice(1)+' – ')+'DIP Power';
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);route();
(function(){var b=document.getElementById('installBtn'),h=document.getElementById('iosHint'),dp=null;
  if(!b)return;
  if(window.matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;b.classList.add('show')});
  window.addEventListener('appinstalled',function(){b.classList.remove('show')});
  if(/iphone|ipad|ipod/i.test(navigator.userAgent))b.classList.add('show');
  b.addEventListener('click',function(){if(dp){dp.prompt();dp.userChoice.then(function(){dp=null;b.classList.remove('show')})}else if(h){h.hidden=!h.hidden}});
})();
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
