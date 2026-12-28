// LetVibes features v19
(function(){
try{
var drop=document.querySelector("#chatMenuWrap .drop")||document.querySelector("#chatMenuWrap .box")||document.getElementById("chatMenuWrap");
if(drop && !document.getElementById("themeMenuBtn")){
var top=document.createElement("div");
top.innerHTML=
'<button id="themeMenuBtn" onclick="closeChatMenu();openTheme()">Chat theme</button>'+
'<button onclick="mediaList()">Media, links and docs</button>'+
'<button onclick="clearChat()">Clear chat</button>'+
'<button onclick="exportChat()">Export chat</button>'+
'<button onclick="addShortcut()">Add shortcut</button><hr>';
drop.insertBefore(top,drop.firstChild);
}
}catch(e){console.log("menu inject",e)}

window.THEMES={
default:{name:"Default",bg:"linear-gradient(#ece5dd,#ece5dd)",bubble:"#d9fdd3"},
blue:{name:"Blue",bg:"linear-gradient(180deg,#bfe3ff,#e8f6ff 55%,#ffffff)",bubble:"#cfe8ff"},
midnight:{name:"Midnight",bg:"linear-gradient(180deg,#05070d,#101827)",bubble:"#26324a"},
sunset:{name:"Sunset canyon",bg:"linear-gradient(180deg,#7b1e3b,#c94f6d 45%,#f2a65a)",bubble:"#f6c6d8"},
desert:{name:"Desert sun",bg:"linear-gradient(180deg,#2b2118,#8a5a2b 45%,#e8b36a)",bubble:"#f3d2a0"},
ocean:{name:"Ocean cliff",bg:"linear-gradient(180deg,#0b4f5c,#14919b 55%,#bfeef2)",bubble:"#bfe8ef"},
hologram:{name:"Hologram",bg:"linear-gradient(160deg,#2a0a4a,#7c3aed 50%,#ec4899)",bubble:"#e9d5ff"},
deepsea:{name:"Deep sea",bg:"linear-gradient(180deg,#042f3e,#0e7490 60%,#67e8f9)",bubble:"#a5f3fc"},
rose:{name:"Rose",bg:"linear-gradient(180deg,#ffe4ec,#fff1f2)",bubble:"#fecdd3"},
forest:{name:"Forest",bg:"linear-gradient(180deg,#123524,#1f6f43 60%,#d1fae5)",bubble:"#bbf7d0"}};
window.THEME_SECTIONS=[["Featured",["default","blue","midnight"]],["Nature",["sunset","desert","ocean"]],["Live",["hologram","deepsea","rose","forest"]]];
window.themesMap={};window.themeMode="bubble";

try{
var st=document.createElement("style");
st.innerHTML=
"#themePage{height:100%;display:flex;flex-direction:column;background:#fff;overflow:auto}"+
".themeTabs{display:flex;gap:34px;padding:18px 24px 8px;font-size:17px}"+
".themeTab{cursor:pointer;padding-bottom:8px;color:#3b4a54}"+
".themeTab.on{font-weight:bold;color:#111;border-bottom:3px solid #111}"+
".themeSec{font-size:19px;font-weight:bold;padding:22px 18px 12px}"+
".themeRow{display:flex;gap:14px;overflow:auto;padding:2px 18px 8px}"+
".themeCard{width:128px;height:218px;border-radius:18px;flex-shrink:0;position:relative;overflow:hidden;cursor:pointer}"+
".themeCard .inB{position:absolute;left:12px;top:34px;width:72px;height:34px;background:#fff;border-radius:10px;border-top-left-radius:2px}"+
".themeCard .outB{position:absolute;right:12px;top:86px;width:72px;height:34px;border-radius:10px;border-top-right-radius:2px}"+
".themeCard .inB2{position:absolute;left:12px;top:138px;width:58px;height:28px;background:#fff;border-radius:10px}"+
".themeCheck{position:absolute;right:10px;bottom:10px;width:30px;height:30px;background:#111;color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold}"+
".themeName{text-align:center;font-size:13px;color:#54656f;padding-top:7px;width:128px}"+
".sys{align-self:center;background:#fff;color:#54656f;font-size:12px;padding:6px 12px;border-radius:9px;margin:8px 0;text-align:center}"+
".deleted{font-style:italic;color:#667781}"+
".shortRow{display:flex;gap:10px;overflow:auto;padding:10px 14px 2px}"+
".shortChip{background:#e7f6f0;color:#008069;border-radius:22px;padding:9px 13px;white-space:nowrap;font-weight:bold;cursor:pointer}"+
"body.dark #themePage{background:#1f2c34;color:#e9edef}";
document.head.appendChild(st);
var ts=document.createElement("style");ts.id="themeStyle";document.head.appendChild(ts);

var page=document.createElement("div");
page.id="themePage";page.className="h";
page.innerHTML=
'<header><button onclick="closeTheme()" style="background:transparent;color:inherit;font-size:24px">←</button>'+
'<b style="flex:1;font-size:22px">Chat theme</b><button class="dots" onclick="resetTheme()">⋮</button></header>'+
'<div class="themeTabs"><div id="tabBubble" class="themeTab on" onclick="setThemeMode(\'bubble\')">Chat bubble</div>'+
'<div id="tabWall" class="themeTab" onclick="setThemeMode(\'wallpaper\')">Wallpaper</div></div>'+
'<div id="themeList"></div>'+
'<div style="padding:24px 18px"><label style="display:block;background:#111;color:#fff;text-align:center;padding:15px;border-radius:24px;font-weight:bold;cursor:pointer">🖼 Upload wallpaper photo'+
'<input id="wallPhoto" type="file" accept="image/*" class="h" onchange="uploadWallpaper()"></label>'+
'<button onclick="resetTheme()" style="width:100%;margin-top:12px;background:#f0f2f5;color:#111">Reset to default</button></div>';
document.body.appendChild(page);
}catch(e){console.log("theme page",e)}

window.curTheme=function(){return themesMap[room]||{}};
window.applyTheme=function(){
try{
if(!room||!document.getElementById("chat"))return;
var t=curTheme(),bg=THEMES[t.bgTheme]||THEMES.default;
var bubble=THEMES[t.bubbleTheme||t.bgTheme]||THEMES.default;
document.getElementById("chat").style.background=t.wallpaperImage?"url("+t.wallpaperImage+") center/cover":bg.bg;
document.getElementById("themeStyle").innerHTML=".me{background:"+bubble.bubble+"!important}";
}catch(e){}
};
window.openTheme=function(){
if(room=="global"&&!isAdmin())return toast("Only @oladele can change Announcements theme");
document.getElementById("chat").classList.add("h");
document.getElementById("themePage").classList.remove("h");
renderThemes();
};
window.closeTheme=function(){
document.getElementById("themePage").classList.add("h");
document.getElementById("chat").classList.remove("h");
applyTheme();renderMsgs();
};
window.setThemeMode=function(m){
themeMode=m;
document.getElementById("tabBubble").classList.toggle("on",m=="bubble");
document.getElementById("tabWall").classList.toggle("on",m=="wallpaper");
renderThemes();
};
window.renderThemes=function(){
var t=curTheme();
var selected=themeMode=="bubble"?(t.bubbleTheme||t.bgTheme||"default"):(t.bgTheme||"default");
var h="";
THEME_SECTIONS.forEach(function(sec){
h+='<div class="themeSec">'+sec[0]+'</div><div class="themeRow">';
sec[1].forEach(function(key){
var th=THEMES[key];
h+='<div><div class="themeCard" onclick="pickTheme(\''+key+'\')" style="background:'+th.bg+'">'+
'<div class="inB"></div><div class="outB" style="background:'+th.bubble+'"></div><div class="inB2"></div>'+
(selected==key&&!t.wallpaperImage?'<div class="themeCheck">✓</div>':'')+
'</div><div class="themeName">'+th.name+'</div></div>';
});
h+='</div>';
});
document.getElementById("themeList").innerHTML=h;
};
window.themeChangedMsg=function(){
try{db.collection("messages").add({room:room,system:true,
text:"🎨 @"+me+" changed the chat theme",username:me,uid:uid,
createdAt:firebase.firestore.FieldValue.serverTimestamp()});}catch(e){}
};
window.pickTheme=function(key){
var update={updatedBy:me,updatedAt:Date.now()};
if(themeMode=="bubble")update.bubbleTheme=key;
else{update.bgTheme=key;update.wallpaperImage=""}
db.collection("chatThemes").doc(room).set(update,{merge:true}).then(function(){
toast(THEMES[key].name+" theme applied");themeChangedMsg();
});
};
window.uploadWallpaper=function(){
var f=document.getElementById("wallPhoto").files[0];
document.getElementById("wallPhoto").value="";if(!f)return;
shrink(f,800,function(data){
db.collection("chatThemes").doc(room).set({wallpaperImage:data,updatedBy:me},{merge:true})
.then(function(){toast("Wallpaper applied");themeChangedMsg()});
});
};
window.resetTheme=function(){
db.collection("chatThemes").doc(room).set(
{bgTheme:"default",bubbleTheme:"default",wallpaperImage:"",updatedBy:me},{merge:true})
.then(function(){toast("Theme reset")});
};
window.exportChat=function(){
closeChatMenu();
var msgs=all.filter(function(m){return m.room==room&&alive(m)&&ts(m)>clearedAt(room)});
var lines=["LetVibes chat export: "+document.getElementById("title").innerText,"Exported: "+new Date().toLocaleString(),""];
msgs.forEach(function(m){
var when=m.createdAt?new Date(m.createdAt.seconds*1000).toLocaleString():"";
var body=m.system?m.text:m.deleted?"Deleted message":m.image?"[Photo] "+(m.text||""):m.audio?"[Voice note]":(m.text||"");
lines.push("["+when+"] @"+m.username+": "+body);
});
var blob=new Blob([lines.join("\n")],{type:"text/plain"});
var file=new File([blob],"letvibes-chat.txt",{type:"text/plain"});
if(navigator.canShare&&navigator.canShare({files:[file]}))
navigator.share({title:"Export chat",files:[file]}).catch(function(){});
else{
var a=document.createElement("a");a.href=URL.createObjectURL(blob);
a.download="letvibes-chat.txt";a.click();toast("Chat exported");
}
};
window.addShortcut=function(){
closeChatMenu();
var a=stored("shortcuts");
if(!a.some(function(s){return s.r==room}))a.unshift({r:room,title:document.getElementById("title").innerText});
saveStored("shortcuts",a);
var p=pins();if(p.indexOf(room)<0){p.push(room);saveStored("pins",p)}
toast("Shortcut added to Chats");draw();
};
window.removeShortcut=function(r){
saveStored("shortcuts",stored("shortcuts").filter(function(s){return s.r!=r}));
draw();toast("Shortcut removed");
};

try{
db.collection("chatThemes").onSnapshot(function(s){
themesMap={};s.forEach(function(d){themesMap[d.id]=d.data()});
applyTheme();
var tp=document.getElementById("themePage");
if(tp&&!tp.classList.contains("h"))renderThemes();
},function(e){console.log("themes listen",e)});
}catch(e){console.log(e)}

// Overrides, each protected
try{
delMsg=function(){
var id=sel.id;closeMenu();
showDialog("Delete this message for everyone?",null,"","Delete",function(){
db.collection("messages").doc(id).update({deleted:true,text:"",image:"",audio:"",reactions:{},edited:false});
toast("Message deleted");
});
};
}catch(e){}
try{
preview=function(l){
return l?(l.deleted?"🚫 Deleted message":l.image?"📷 Photo":l.audio?"🎤 Voice note":l.text):"Tap to chat";
};
}catch(e){}
try{
lastMsg=function(r){
var a=all.filter(function(m){return m.room==r&&!m.system&&!isBlocked(m.uid)&&alive(m)&&ts(m)>clearedAt(r)});
return a[a.length-1]||null;
};
}catch(e){}
try{
renderMsgs=function(){
var box=document.getElementById("msgs");box.innerHTML="";var lastDay="";
all.filter(function(m){return m.room==room&&!isBlocked(m.uid)&&alive(m)&&ts(m)>clearedAt(room)}).forEach(function(m){
var dl=dayLabel(m);
if(dl!=lastDay){lastDay=dl;var c=document.createElement("div");c.className="day";c.innerText=dl;box.appendChild(c)}
if(m.system){var s=document.createElement("div");s.className="sys";s.innerText=m.text;box.appendChild(s);return}
var d=document.createElement("div");d.className="msg"+(m.uid==uid?" me":"");d.setAttribute("data-id",m.id);
var h="";if(room=="global"||room.indexOf("group_")==0)h+='<div class="name">@'+m.username+'</div>';
if(m.deleted)h+='<div class="deleted">🚫 '+(m.uid==uid?"You deleted this message":"This message was deleted")+'</div>';
else{
if(m.forwarded)h+='<div class="small">Forwarded</div>';
if(m.replyText)h+='<div class="quote"><b style="color:#00a884">@'+m.replyName+'</b><div class="qtxt"></div></div>';
if(m.image)h+='<img src="'+m.image+'">';if(m.audio)h+='<audio controls src="'+m.audio+'"></audio>';
h+='<div class="txt"></div>';
if(m.reactions&&Object.values(m.reactions).length)h+='<div>'+Object.values(m.reactions).join(" ")+'</div>';
}
h+='<div class="time">'+msgTime(m)+tickFor(m)+'</div>';
d.innerHTML=h;var txt=d.querySelector(".txt");if(txt)txt.innerText=m.text||"";
if(m.replyText&&!m.deleted)d.querySelector(".qtxt").innerText=m.replyText;
d.onclick=function(e){if(e.target.tagName!="AUDIO"&&!m.deleted)openMenu(m,d)};
box.appendChild(d);
});
box.scrollTop=99999;
if(!document.getElementById("chat").classList.contains("h"))
localStorage.setItem("seen_"+uid+"_"+room,Math.floor(Date.now()/1000));
};
}catch(e){}
try{
var oldOpenC=openC;
openC=function(r,t){oldOpenC(r,t);applyTheme();};
}catch(e){}
try{
var oldDraw=draw;
draw=function(){
oldDraw();
try{
if(!uid||(document.getElementById("search").value||"").trim())return;
var shortcuts=stored("shortcuts");
if(!shortcuts.length)return;
var h='<div class="sec">Shortcuts</div><div class="shortRow">';
shortcuts.forEach(function(s){
h+='<div class="shortChip" onclick="openC(\''+s.r+'\',\''+s.title.replace(/'/g,"")+'\')">⚡ '+s.title+
' <span onclick="event.stopPropagation();removeShortcut(\''+s.r+'\')">✕</span></div>';
});
h+='</div>';
var list=document.getElementById("list");
list.innerHTML=h+list.innerHTML;
}catch(e){}
};
}catch(e){}

setTimeout(function(){try{toast("Features ready")}catch(e){}},800);
})();