// LetVibes theme only, safe for original app
var THEMES={
Default:{bg:"#ece5dd",me:"#d9fdd3",other:"#ffffff"},
Pink:{bg:"#ffe4ec",me:"#ff8fab",other:"#ffffff"},
Purple:{bg:"#ede7f6",me:"#b39ddb",other:"#ffffff"},
Blue:{bg:"#e3f2fd",me:"#90caf9",other:"#ffffff"},
Green:{bg:"#e8f5e9",me:"#a5d6a7",other:"#ffffff"},
Orange:{bg:"#fff3e0",me:"#ffcc80",other:"#ffffff"},
Dark:{bg:"#0b141a",me:"#005c4b",other:"#1f2c34"},
Black:{bg:"#000000",me:"#1f2c34",other:"#111b21"}
};
function themeKey(){return "theme_"+uid+"_"+room}
function applyTheme(){
  var name=localStorage.getItem(themeKey())||"Default";
  var t=THEMES[name]||THEMES.Default;
  var chat=document.getElementById("chat");
  if(!chat)return;
  chat.style.background=t.bg;
  chat.style.backgroundImage="none";
  var s=document.getElementById("themeStyle");
  if(!s){s=document.createElement("style");s.id="themeStyle";document.head.appendChild(s)}
  s.innerHTML="#chat .me{background:"+t.me+"!important}#chat .msg:not(.me){background:"+t.other+"!important}";
}
function pickTheme(){
  closeChatMenu();
  var opts=Object.keys(THEMES).map(function(n){return{label:n,value:n}});
  showOptions("Chat theme",opts,function(v){
    localStorage.setItem(themeKey(),v);
    applyTheme();
    toast("Theme: "+v);
  });
}
// Add Chat theme button to chat menu
(function(){
  var drop=document.querySelector("#chatMenuWrap .drop");
  if(drop&&!document.getElementById("cmTheme")){
    var b=document.createElement("button");
    b.id="cmTheme";
    b.innerText="Chat theme";
    b.onclick=pickTheme;
    drop.insertBefore(b,drop.firstChild);
  }
  // Apply theme after original openC runs, without replacing its logic
  var oldOpenC=openC;
  openC=function(r,t){oldOpenC(r,t);applyTheme()};
})();