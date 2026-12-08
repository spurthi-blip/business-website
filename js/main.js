var IMG={"logo-square":"assets/img/logo-square.jpg","blossom-pearl-bracelet":"assets/img/blossom-pearl-bracelet.jpg","bow-charm-bracelet":"assets/img/bow-charm-bracelet.jpg","bow-pearl-drape":"assets/img/bow-pearl-drape.jpg","bow-watch":"assets/img/bow-watch.jpg","butterfly-bracelet":"assets/img/butterfly-bracelet.jpg","crimson-charm-bracelet":"assets/img/crimson-charm-bracelet.jpg","crimson-watch":"assets/img/crimson-watch.jpg","cross-drape":"assets/img/cross-drape.jpg","custom-chain":"assets/img/custom-chain.jpg","custom-charms":"assets/img/custom-charms.jpg","custom-keychain":"assets/img/custom-keychain.jpg","custom-necklace":"assets/img/custom-necklace.jpg","dagger-drape":"assets/img/dagger-drape.jpg","dark-rosy-necklace":"assets/img/dark-rosy-necklace.jpg","eclipse-drip":"assets/img/eclipse-drip.jpg","gothic-drop":"assets/img/gothic-drop.jpg","grey-cross-drape":"assets/img/grey-cross-drape.jpg","heart-lace-choker":"assets/img/heart-lace-choker.jpg","heartbreaker":"assets/img/heartbreaker.jpg","indigo-moth-bracelet":"assets/img/indigo-moth-bracelet.jpg","logo-circle":"assets/img/logo-circle.jpg","pearl-heart-locket":"assets/img/pearl-heart-locket.jpg","phone-charms":"assets/img/phone-charms.jpg","red-chain":"assets/img/red-chain.jpg","red-layered-drape":"assets/img/red-layered-drape.jpg","review1":"assets/img/review1.jpg","review2":"assets/img/review2.jpg","review3":"assets/img/review3.jpg","review4":"assets/img/review4.jpg","spiderweb-necklace":"assets/img/spiderweb-necklace.jpg","star-bracelet":"assets/img/star-bracelet.jpg","star-moon-bracelet":"assets/img/star-moon-bracelet.jpg","star-pearl-chain":"assets/img/star-pearl-chain.jpg","sun-charm-necklace":"assets/img/sun-charm-necklace.jpg","sunset-bracelet":"assets/img/sunset-bracelet.jpg"};
var P=[
["dark-rosy-necklace","Dark rosy necklace","Necklaces","Red and black beads with a silver rose charm.",1],
["heartbreaker","Heartbreaker's weapon necklace","Necklaces","Crystal beads with a sword-through-heart charm."],
["eclipse-drip","Eclipse drip necklace","Necklaces","Layered pale beads, flower beads and a moon charm."],
["cross-drape","Cross drape necklace","Necklaces","Black and grey beads draped with a silver cross."],
["grey-cross-drape","Grey chain cross necklace","Necklaces","Grey and black beads on draped chains."],
["spiderweb-necklace","Spiderweb necklace","Necklaces","Triple strand of black beads with a web charm."],
["sun-charm-necklace","Sun charm necklace","Necklaces","Red beads and clear flower beads with a sun charm."],
["dagger-drape","Dagger drape necklace","Necklaces","Red and black beads with dagger charms."],
["red-layered-drape","Crimson layered chain","Necklaces","Red and black beads with swooping chains."],
["red-chain","Red and grey beaded chain","Necklaces","Glass beads with hanging chain details."],
["heart-lace-choker","Heart charm choker","Necklaces","Black beads on two strands with a filigree heart."],
["pearl-heart-locket","Pearl heart necklace","Necklaces","Long pearl strand with a heart pendant."],
["bow-pearl-drape","Pearl bow drape","Necklaces","White beads on draped chains with a bow charm."],
["star-pearl-chain","Star and pearl chain","Necklaces","Fine chain studded with pearls and stars."],
["gothic-drop","Gothic drop collection","Necklaces","The gothic drop: webs, daggers, roses and moons."],
["sunset-bracelet","Sunset bracelet","Bracelets","Orange and white stones on a draped chain."],
["bow-charm-bracelet","Bow charm bracelet","Bracelets","Sky blue beads with bow, heart and bird charms."],
["star-bracelet","Star charm bracelet","Bracelets","Grey stones and clear chips with a star charm."],
["butterfly-bracelet","Butterfly bracelet","Bracelets","Pink and pearl beads with a butterfly charm."],
["blossom-pearl-bracelet","Blossom pearl bracelet","Bracelets","Pink flowers and pearls."],
["indigo-moth-bracelet","Indigo moth bracelet","Bracelets","Deep purple stones with a moth charm."],
["crimson-charm-bracelet","Crimson charm bracelet","Bracelets","Red and black beads with a heart charm."],
["star-moon-bracelet","Star and moon bracelet","Bracelets","Clear stars and soft pink and white beads."],
["bow-watch","Bow watch bracelet","Bracelets","A watch face framed by glass bows."],
["crimson-watch","Crimson watch bracelet","Bracelets","Red and black beads around a watch face."],
["phone-charms","Moon and star phone charms","Charms","Phone charms with a moon and a star."]
];
var $=function(i){return document.getElementById(i)};
var wish=[],cur=null,toastT;
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on')},3200)}
function dm(text){
 if(navigator.clipboard)navigator.clipboard.writeText(text).catch(function(){});
 toast('Message copied. Paste it in our Instagram DMs.');
 setTimeout(function(){window.open('https://ig.me/m/virosajewels','_blank','noopener')},900)}
var cats=['All','Necklaces','Bracelets','Charms'],active='All';
function chips(){$('chips').innerHTML='';cats.forEach(function(c){var b=document.createElement('button');b.className='chip';b.textContent=c;b.setAttribute('aria-pressed',c===active);b.onclick=function(){active=c;chips();grid()};$('chips').appendChild(b)})}
function grid(){var g=$('grid');g.innerHTML='';P.forEach(function(p,i){
 if(active!=='All'&&p[2]!==active)return;
 var c=document.createElement('div');c.style.position='relative';
 c.innerHTML='<button class="card" aria-label="View '+p[1]+'"><img loading="lazy" src="'+IMG[p[0]]+'" alt="'+p[1]+'">'+(p[4]?'<span class="tag">Sold out</span>':'')+'<span class="meta"><b>'+p[1]+'</b><small>'+p[2].replace(/s$/,'')+'</small></span></button><button class="heart" aria-label="Save '+p[1]+'">'+(wish.indexOf(i)>-1?'♥':'♡')+'</button>';
 c.firstChild.onclick=function(){open_(i)};
 c.lastChild.onclick=function(){fav(i);grid()};
 g.appendChild(c)})}
function fav(i){var k=wish.indexOf(i);if(k>-1)wish.splice(k,1);else{wish.push(i);toast('Saved '+P[i][1])}$('wc').textContent=wish.length;if(cur===i)$('ds').textContent=wish.indexOf(i)>-1?'♥ Saved':'♡ Save'}
function open_(i){cur=i;var p=P[i];$('di').src=IMG[p[0]];$('di').alt=p[1];$('dn').textContent=p[1];$('dd').textContent=p[3]+(p[4]?' This one has sold out, but ask about something similar.':'');$('ds').textContent=wish.indexOf(i)>-1?'♥ Saved':'♡ Save';$('dlg').showModal()}
$('dx').onclick=function(){$('dlg').close()};
$('dlg').addEventListener('click',function(e){if(e.target===this)this.close()});
$('ds').onclick=function(){fav(cur);grid()};
$('dm').onclick=function(){dm('Hi Virosa! I would like to ask about the "'+P[cur][1]+'". Is it available, and what is the price?')};
function wlist(){var l=$('wl');l.innerHTML=wish.length?'':'<p>Nothing saved yet. Tap a heart on any piece.</p>';wish.forEach(function(i){var d=document.createElement('div');d.className='wl';d.innerHTML='<img src="'+IMG[P[i][0]]+'" alt=""><span>'+P[i][1]+'</span><button aria-label="Remove '+P[i][1]+'">✕</button>';d.lastChild.onclick=function(){fav(i);grid();wlist()};l.appendChild(d)});$('wsend').disabled=!wish.length}
$('wishbtn').onclick=function(){wlist();$('wd').showModal()};
$('wx').onclick=function(){$('wd').close()};
$('wsend').onclick=function(){dm('Hi Virosa! I saved these pieces: '+wish.map(function(i){return P[i][1]}).join(', ')+'. Are they available, and what are the prices?')};
$('bp').onclick=function(){dm('Hi Virosa! I would love to hear about body pieces when they launch.')};
$('rv').onclick=function(){dm('Hi Virosa! I would like to leave a review. ')};
$('menu').onclick=function(){var o=$('nav').classList.toggle('open');this.setAttribute('aria-expanded',o)};
$('nav').addEventListener('click',function(e){if(e.target.tagName==='A')$('nav').classList.remove('open')});
/* bead builder */
var cols=[['Garnet red','#a1121f'],['Jet black','#141012'],['Pearl','#f1ece4'],['Rose pink','#eba3b8'],['Sky blue','#8fb8e6'],['Violet','#5b3f9a'],['Smoke grey','#8a8a96']],strand=[];
cols.forEach(function(c){var b=document.createElement('button');b.type='button';b.className='sw';b.style.background=c[1];b.title=c[0];b.setAttribute('aria-label','Add '+c[0]+' bead');b.onclick=function(){if(strand.length>=14)return toast('That is a full strand!');strand.push(c);draw()};$('pal').appendChild(b)});
var chs=[['Heart charm','♥'],['Star charm','★'],['Moon charm','☾'],['Cross charm','✝'],['Flower charm','✿'],['Snowflake charm','❄'],['Sparkle charm','✦']];
chs.forEach(function(c){var b=document.createElement('button');b.type='button';b.className='sw charm';b.textContent=c[1];b.title=c[0];b.setAttribute('aria-label','Add '+c[0]);b.onclick=function(){if(strand.length>=14)return toast('That is a full strand!');strand.push([c[0],'',c[1]]);draw()};$('cpal').appendChild(b)});
function draw(){var s=$('strand');s.innerHTML=strand.length?'':'<span>Your strand is empty. Pick a bead or charm.</span>';strand.forEach(function(c){var d=document.createElement('span');d.className=c[2]?'bead charm':'bead';if(c[2])d.textContent=c[2];else d.style.background=c[1];d.title=c[0];s.appendChild(d)})}
$('undo').onclick=function(){strand.pop();draw()};$('clear').onclick=function(){strand=[];draw()};
$('usebuild').onclick=function(){if(!strand.length)return toast('Add a few beads first.');$('d').value='Bead pattern, in order: '+strand.map(function(c){return c[0]}).join(', ')+'. '+$('d').value;toast('Pattern added to your request below.');$('d').focus()};
/* form */
$('cform').onsubmit=function(e){e.preventDefault();var bad=0;
 [['n','en','Enter your name.'],['h','eh','Enter your Instagram handle or phone number.']].forEach(function(f){var ok=$(f[0]).value.trim().length>1;$(f[1]).textContent=ok?'':f[2];if(!ok)bad=1});
 $('eo').textContent=$('ok').checked?'':'Please tick the box to continue.';if(!$('ok').checked)bad=1;
 if(bad)return;
 var m='Hi Virosa! Custom order request\nName: '+$('n').value.trim()+'\nContact: '+$('h').value.trim()+'\nItem: '+$('t').value+'\nColour mood: '+$('s').value+'\nIdea: '+($('d').value.trim()||'Open to your suggestions');
 var o=$('out');o.style.display='block';o.textContent='Your request is ready. Send this in our Instagram DMs:\n\n'+m;o.scrollIntoView({behavior:'smooth',block:'center'});dm(m)};
(function(){var st=$('stage'),L=[['heartbreaker',3,3,116,'-4deg','0s'],['dark-rosy-necklace',64,0,106,'5deg','-1s'],['bow-charm-bracelet',76,35,98,'-3deg','-2s'],['cross-drape',66,70,118,'4deg','-3s'],['eclipse-drip',37,81,102,'-5deg','-4s'],['phone-charms',2,66,108,'3deg','-5s'],['butterfly-bracelet',-3,34,94,'-4deg','-2.5s'],['spiderweb-necklace',37,-2,90,'5deg','-1.5s']];
L.forEach(function(a){var i=document.createElement('img');i.src=IMG[a[0]];i.alt='';i.style.cssText='left:'+a[1]+'%;top:'+a[2]+'%;width:'+a[3]+'px;--r:'+a[4]+';--d:'+a[5];st.appendChild(i)});
var g=document.createElement('img');g.className='logo';g.src=IMG['logo-square'];g.alt='Virosa logo';st.appendChild(g)})();
chips();grid();
