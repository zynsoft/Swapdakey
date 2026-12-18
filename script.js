(function(){
var $=function(i){return document.getElementById(i)};
var D={e:{},dont:{v:5,items:[{t:"Don’t waste money!",d:0},{t:"No dialect!",d:0},{t:"Don’t be late!",d:0},{t:"Don’t talk like a girl!",d:0}]}};
try{var s=localStorage.getItem("swapdiary");if(s)D=Object.assign(D,JSON.parse(s))}catch(e){}
function save(){try{localStorage.setItem("swapdiary",JSON.stringify(D))}catch(e){}}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var W=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],WF=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],M=["January","February","March","April","May","June","July","August","September","October","November","December"];
var MOODS=["☀","☁","🌧","🌙","⭐","💫","🔥","🌸"],EMO=["😊","😆","🥹","😴","😠","😳","😭","🥰","😎","🤔","🎬","🍰","☕","🚉","📚","🎧","☄️","🌃","❤️","✨"];
function k(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function pd(s){var a=s.split("-");return new Date(+a[0],a[1]-1,+a[2])}
var today=k(new Date()),view="entries",cd=today,cur=new Date(),tmr,anim="",busy=0;
var IC='<svg viewBox="0 0 24 24"><path d="M7 18a4 4 0 010-8 5 5 0 019.5-1A4.5 4.5 0 0117 18z"/></svg><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 14a5 5 0 008 0M9 9.5h.01M15 9.5h.01"/></svg><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';
function toast(t){var e=$("ts");e.textContent=t;e.classList.add("on");setTimeout(function(){e.classList.remove("on")},1600)}

function commit(){
  if(view!=="diary"||!$("ti"))return;
  var t=$("ti").value.trim(),x=$("tx").value,o=D.e[cd]||{},m=o.m||"";
  if(!t&&!x.trim()&&!m){delete D.e[cd]}else{D.e[cd]={t:t,x:x,m:m,tm:o.tm||new Date().toTimeString().slice(0,5)}}
  save();
}
function go(v,a){commit();view=v;anim=a||"";render()}

function render(){
  document.querySelectorAll("#seg button").forEach(function(b){b.classList.toggle("on",b.dataset.v===view)});
  var mn=$("mn"),h="";mn.className=view;
  $("ttl").textContent=view==="cal"?M[cur.getMonth()]+" "+cur.getFullYear():"Diary";
  $("ttl").style.display=view==="diary"?"none":"";
  if(view==="entries"){
    h='<div class="row dn" data-dont="1"><div class="day"><b>☰</b></div><div class="t"><small>Rules</small><b>Don’ts List Ver.'+D.dont.v+'</b></div></div>';
    var ks=Object.keys(D.e).sort().reverse();
    if(!ks.length)h+='<div class="empty"><span>☄️</span>Your diary is empty.<br>Open the Diary tab and write today’s entry.</div>';
    ks.forEach(function(x,i){var e=D.e[x],d=pd(x);h+='<div class="row" data-k="'+x+'" style="animation-delay:'+Math.min(i+1,10)*70+'ms"><div class="day"><b>'+d.getDate()+'</b><i>'+W[d.getDay()]+'.</i></div><div class="t"><small>'+(e.tm||"")+'</small><b>'+esc(e.t||"Untitled")+(e.m?" "+e.m:"")+'</b></div><div class="ic">'+IC+'</div></div>'});
  }else if(view==="cal"){
    var y=cur.getFullYear(),mo=cur.getMonth(),f=new Date(y,mo,1).getDay(),n=new Date(y,mo+1,0).getDate();
    h='<div class="cal" id="cal"><div class="cal-h"><button data-n="-1" aria-label="Previous month">‹</button><b>'+M[mo]+'</b><button data-n="1" aria-label="Next month">›</button></div><div class="wk">'+W.map(function(w){return"<div>"+w+"</div>"}).join("")+'</div><div class="grid">';
    for(var i=0;i<f;i++)h+='<div class="d x"></div>';
    for(var j=1;j<=n;j++){var kk=y+"-"+String(mo+1).padStart(2,"0")+"-"+String(j).padStart(2,"0");h+='<button class="d'+(D.e[kk]?" has":"")+(kk===today?" td":"")+'" data-k="'+kk+'"><span>'+j+'</span></button>'}
    h+='</div></div>';
  }else{
    var d=pd(cd),e=D.e[cd]||{};
    h='<div class="dp '+anim+'"><div class="dh" id="dh"><small>'+M[d.getMonth()]+'</small><div class="n">'+d.getDate()+'</div><div class="w">'+WF[d.getDay()]+'</div><i class="hint"></i></div><div class="paper"><input id="ti" placeholder="Title" maxlength="40" value="'+esc(e.t||"")+'"><textarea id="tx" placeholder="What happened today?">'+esc(e.x||"")+'</textarea></div><div class="bar"><div class="pick" id="pk">'+EMO.map(function(c){return"<button>"+c+"</button>"}).join("")+'</div><button data-a="cal" aria-label="Calendar">▦</button><button data-a="today" aria-label="Today">＋</button><button data-a="write" aria-label="Write">✎</button><button data-a="emo" aria-label="Emoji">☺</button><button data-a="mood" aria-label="Mood">'+(e.m||"☀")+'</button><button data-a="del" id="dl" aria-label="Delete">🗑</button></div></div>';
  }
  mn.innerHTML=h;mn.scrollTop=0;anim="";
}
function dontOpen(){
  var h='<div class="sh"><h2>Don’ts List Ver.'+D.dont.v+'</h2><button id="dx" aria-label="Close">✕</button></div><div class="sb">';
  D.dont.items.forEach(function(it,i){h+='<div class="dt'+(it.d?" done":"")+'" style="animation-delay:'+i*70+'ms"><button class="ck" data-c="'+i+'" aria-label="Done">'+(it.d?"✓":"")+'</button><span>'+esc(it.t)+'</span><button class="rm" data-r="'+i+'" aria-label="Remove">✕</button></div>'});
  h+='<div class="add"><input id="ni" maxlength="50" placeholder="Don’t… add a new rule"><button id="na">Add</button></div></div>';
  $("sheet").innerHTML=h;$("sheet").classList.add("open");
}
function addRule(){var v=$("ni").value.trim();if(!v)return;if(!/^don.?t|^no |^never/i.test(v))v="Don’t "+v;D.dont.items.push({t:v,d:0});D.dont.v++;save();dontOpen();toast("Rule added · Ver."+D.dont.v)}
function shift(n){commit();var d=pd(cd);d.setDate(d.getDate()+n);cd=k(d);anim=n>0?"su":"sd";render()}

$("seg").onclick=function(e){var v=e.target.dataset.v;if(v){if(v==="diary")cd=cd||today;go(v,v==="diary"?"su":"")}};
$("mn").addEventListener("click",function(e){
  if(busy)return;var t=e.target,b=t.closest("button"),r=t.closest("[data-k]");
  if(t.closest("[data-dont]")){dontOpen();return}
  if(b&&b.dataset.n){cur=new Date(cur.getFullYear(),cur.getMonth()+ +b.dataset.n,1);render();return}
  if(r&&(view==="entries"||view==="cal")){cd=r.dataset.k;go("diary","su");return}
  if(b&&b.dataset.a){var a=b.dataset.a;
    if(a==="cal"){commit();var d=pd(cd);cur=new Date(d.getFullYear(),d.getMonth(),1);go("cal")}
    else if(a==="today"){commit();cd=today;anim="su";render()}
    else if(a==="write"){$("tx").focus()}
    else if(a==="emo"){$("pk").classList.toggle("show")}
    else if(a==="mood"){var e2=D.e[cd]||(D.e[cd]={t:"",x:"",m:"",tm:new Date().toTimeString().slice(0,5)});e2.m=MOODS[(MOODS.indexOf(e2.m)+1)%MOODS.length];save();b.textContent=e2.m;commit()}
    else if(a==="del"){if(!b.classList.contains("arm")){b.classList.add("arm");b.textContent="Delete?";setTimeout(function(){b.classList.remove("arm");b.textContent="🗑"},2500)}else{delete D.e[cd];save();toast("Entry deleted");render()}}
    return}
  if(t.closest("#pk")&&b){var x=$("tx"),p=x.selectionStart||x.value.length;x.value=x.value.slice(0,p)+b.textContent+x.value.slice(x.selectionEnd||p);$("pk").classList.remove("show");commit()}
});
$("mn").addEventListener("input",function(){clearTimeout(tmr);tmr=setTimeout(commit,500)});
$("sheet").addEventListener("click",function(e){var t=e.target;
  if(t.id==="dx"){$("sheet").classList.remove("open");render();return}
  if(t.dataset.c!==undefined){var it=D.dont.items[+t.dataset.c];it.d=it.d?0:1;save();dontOpen()}
  if(t.dataset.r!==undefined){D.dont.items.splice(+t.dataset.r,1);D.dont.v++;save();dontOpen()}
  if(t.id==="na")addRule()});
$("sheet").addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="ni")addRule()});
// swipe gestures: calendar swipe up -> day page, day page header swipe -> next/previous day
var sx,sy,on=null;
$("mn").addEventListener("pointerdown",function(e){if(e.target.closest("#cal")||e.target.closest("#dh")){on=e.target.closest("#cal")?"cal":"dh";sx=e.clientX;sy=e.clientY}});
window.addEventListener("pointerup",function(e){
  if(!on)return;var dx=e.clientX-sx,dy=e.clientY-sy,w=on;on=null;
  if(Math.abs(dy)<50&&Math.abs(dx)<50)return;
  busy=1;setTimeout(function(){busy=0},350);
  if(w==="cal"){
    if(Math.abs(dy)>Math.abs(dx)&&dy<0){var t=new Date();cd=(t.getMonth()===cur.getMonth()&&t.getFullYear()===cur.getFullYear())?today:k(new Date(cur.getFullYear(),cur.getMonth(),1));go("diary","su")}
    else if(Math.abs(dx)>Math.abs(dy)){cur=new Date(cur.getFullYear(),cur.getMonth()+(dx<0?1:-1),1);render()}
  }else if(Math.abs(dy)>Math.abs(dx)){shift(dy<0?1:-1)}
});
window.addEventListener("pointercancel",function(){on=null});
render();
})();
