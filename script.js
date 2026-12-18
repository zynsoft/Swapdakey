(function(){
var $=function(i){return document.getElementById(i)};
var D={name:"Mitsuha",theme:"mitsuha",e:{},dont:{v:5,items:[{t:"Don’t waste money!",m:"😠",d:0},{t:"No dialect!",m:"😝",d:0},{t:"Don’t be late!",m:"💥",d:0},{t:"Don’t talk like a girl!",m:"💢",d:0}]}};
try{var s=localStorage.getItem("swapdiary");if(s)D=Object.assign(D,JSON.parse(s))}catch(e){}
function save(){try{localStorage.setItem("swapdiary",JSON.stringify(D))}catch(e){}}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var view="diary",cur=new Date(),key=null,tm,MOODS=["☀","☁","🌧","🌙","⭐","💫","🔥","🌸"],EMO=["😊","😆","🥹","😴","😠","😳","😭","🥰","😎","🤔","🎬","🍰","☕","🚉","📚","🎧","☄️","🌃","❤️","✨"];
var W=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],M=["January","February","March","April","May","June","July","August","September","October","November","December"];
function k(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function pd(s){var a=s.split("-");return new Date(+a[0],a[1]-1,+a[2])}
var today=k(new Date());
function theme(){document.documentElement.dataset.t=D.theme==="taki"?"taki":"";$("av").textContent=D.theme==="taki"?"☄":"♡";$("sw").textContent=D.theme==="taki"?"⇄ Be Mitsuha":"⇄ Be Taki";$("nm").value=D.name}
function sub(){var n=Object.keys(D.e).length;$("sub").textContent=n+(n===1?" entry":" entries")+" · "+W[new Date().getDay()]+", "+M[new Date().getMonth()]+" "+new Date().getDate()}
function ind(){var b=document.querySelector(".tabs button.on");if(b){$("ind").style.left=b.offsetLeft+"px";$("ind").style.width=b.offsetWidth+"px"}}
function render(){
  document.querySelectorAll(".tabs button").forEach(function(b){b.classList.toggle("on",b.dataset.v===view)});
  ind();sub();$("fab").style.display=view==="dont"?"none":"";
  var h="";
  if(view==="diary"){
    var ks=Object.keys(D.e).sort().reverse();
    if(!ks.length)h='<div class="empty"><span class="big">☄️</span>Your diary is empty.<br>Tap ✎ and write what happened today.</div>';
    ks.forEach(function(x,i){var e=D.e[x],d=pd(x);h+='<div class="row" data-k="'+x+'" style="animation-delay:'+Math.min(i,10)*60+'ms"><div class="day"><b>'+d.getDate()+'</b><i>'+W[d.getDay()]+'</i></div><div class="t"><b>'+esc(e.t||"Untitled")+'</b><span>'+esc(e.x||"")+'</span></div><div class="mo">'+(e.m||"")+'</div></div>'});
  }else if(view==="cal"){
    var y=cur.getFullYear(),mo=cur.getMonth(),f=new Date(y,mo,1).getDay(),n=new Date(y,mo+1,0).getDate();
    h='<div class="cal-h"><button data-n="-1" aria-label="Previous month">‹</button><b>'+M[mo]+" "+y+'</b><button data-n="1" aria-label="Next month">›</button></div><div class="grid">';
    W.forEach(function(w){h+='<div class="w">'+w+'</div>'});
    for(var i=0;i<f;i++)h+='<div class="d x"></div>';
    for(var j=1;j<=n;j++){var kk=y+"-"+String(mo+1).padStart(2,"0")+"-"+String(j).padStart(2,"0"),e=D.e[kk];h+='<button class="d'+(e?" has":"")+(kk===today?" td":"")+'" data-k="'+kk+'" data-m="'+(e&&e.m?e.m:"")+'">'+j+'</button>'}
    h+='</div><div class="leg">Colored days have an entry. Tap any day to write.</div>';
  }else{
    h='<div class="dh"><h2>Don’ts List <span class="ver">Ver.'+D.dont.v+'</span></h2><small>'+D.dont.items.filter(function(i){return i.d}).length+"/"+D.dont.items.length+' kept</small></div>';
    D.dont.items.forEach(function(it,i){h+='<div class="dt'+(it.d?" done":"")+'" style="animation-delay:'+i*70+'ms"><button class="ck" data-c="'+i+'" aria-label="Mark done">'+(it.d?"✓":"")+'</button><span>'+esc(it.t)+'</span><b class="em">'+it.m+'</b><button class="rm" data-r="'+i+'" aria-label="Remove">✕</button></div>'});
    h+='<div class="add"><input id="ni" maxlength="50" placeholder="Don’t… add a new rule"><button id="na">Add</button></div>';
  }
  $("mn").innerHTML=h;
}
function toast(t){var e=$("ts");e.textContent=t;e.classList.add("on");setTimeout(function(){e.classList.remove("on")},1600)}
function open(x){
  key=x;var d=pd(x),e=D.e[x]||{};
  $("shm").textContent=M[d.getMonth()]+" "+d.getFullYear();$("shn").textContent=d.getDate();$("shw").textContent=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][d.getDay()];
  $("ti").value=e.t||"";$("tx").value=e.x||"";$("b4").textContent=e.m||"☀";
  $("sheet").classList.add("open");$("pk").classList.remove("show");
  setTimeout(function(){if(!e.x)$("tx").focus()},450);
}
function commit(){
  if(!key)return;var t=$("ti").value.trim(),x=$("tx").value,m=D.e[key]&&D.e[key].m;
  if(!t&&!x.trim()&&!m){delete D.e[key]}else{D.e[key]={t:t,x:x,m:m||""}}
  save();var v=$("sv");v.classList.add("on");clearTimeout(tm);tm=setTimeout(function(){v.classList.remove("on")},900);
}
function close(){commit();$("sheet").classList.remove("open");key=null;render()}
function ins(c){var t=$("tx"),a=t.selectionStart||t.value.length;t.value=t.value.slice(0,a)+c+t.value.slice(t.selectionEnd||a);t.focus();t.selectionStart=t.selectionEnd=a+c.length;commit()}
$("tabs").addEventListener("click",function(e){var v=e.target.dataset.v;if(v){view=v;render();$("mn").scrollTop=0}});
$("mn").addEventListener("click",function(e){
  var t=e.target,r=t.closest("[data-k]");
  if(r){open(r.dataset.k);return}
  if(t.dataset.n){cur=new Date(cur.getFullYear(),cur.getMonth()+ +t.dataset.n,1);render();return}
  if(t.dataset.c!==undefined){var it=D.dont.items[+t.dataset.c];it.d=it.d?0:1;save();render();return}
  if(t.dataset.r!==undefined){D.dont.items.splice(+t.dataset.r,1);D.dont.v++;save();render();return}
  if(t.id==="na")addRule();
});
function addRule(){var i=$("ni"),v=i.value.trim();if(!v)return;if(!/^don.?t|^no |^never/i.test(v))v="Don’t "+v;D.dont.items.push({t:v,m:["😠","💢","💥","😝","😤"][D.dont.items.length%5],d:0});D.dont.v++;save();render();toast("Rule added · Ver."+D.dont.v)}
$("mn").addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="ni")addRule()});
$("fab").onclick=function(){open(view==="cal"?k(cur):today)};
$("cl").onclick=close;
$("ti").oninput=$("tx").oninput=function(){clearTimeout(tm);tm=setTimeout(commit,500)};
$("b1").onclick=function(){$("pk").classList.toggle("show")};
$("pk").innerHTML=EMO.map(function(c){return"<button>"+c+"</button>"}).join("");
$("pk").onclick=function(e){if(e.target.tagName==="BUTTON"){ins(e.target.textContent);$("pk").classList.remove("show")}};
$("b2").onclick=function(){ins("✨")};$("b3").onclick=function(){ins("❤️")};
$("b4").onclick=function(){var e=D.e[key]||(D.e[key]={t:"",x:"",m:""});var i=MOODS.indexOf(e.m);e.m=MOODS[(i+1)%MOODS.length];$("b4").textContent=e.m;commit()};
$("dl").onclick=function(){var b=$("dl");if(!b.classList.contains("arm")){b.classList.add("arm");b.textContent="Delete?";setTimeout(function(){b.classList.remove("arm");b.textContent="🗑"},2500);return}
  b.classList.remove("arm");b.textContent="🗑";delete D.e[key];save();$("sheet").classList.remove("open");key=null;render();toast("Entry deleted")};
$("sw").onclick=function(){var p=$("ph");p.classList.add("flip");setTimeout(function(){D.theme=D.theme==="taki"?"mitsuha":"taki";if(D.name==="Mitsuha"||D.name==="Taki")D.name=D.theme==="taki"?"Taki":"Mitsuha";save();theme();ind()},450);setTimeout(function(){p.classList.remove("flip")},920)};
$("nm").onchange=function(){D.name=this.value.trim()||"Me";save()};
window.addEventListener("resize",ind);
theme();render();setTimeout(ind,300);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ind);
})();
