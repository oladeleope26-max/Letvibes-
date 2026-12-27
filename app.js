firebase.initializeApp({apiKey:"AIzaSyB0PZxUfSikzWPwA88eoJTl7v0KEmODemw",authDomain:"letvibes-f21dd.firebaseapp.com",projectId:"letvibes-f21dd",appId:"1:9482536274:web:2e2e65c7cc3d187110668b"});
var auth=firebase.auth(),db=firebase.firestore(),sign=true,me="",uid="",room="",roomTitle="",users=[],groups=[],reqs=[],friends=[],all=[],stats=[],typers=[],sel=null,rec=null,chunks=[],typeTimer=null;
function $(i){return document.getElementById(i)}
function tog(){sign=!sign;$("btn").innerText=sign?"Sign Up":"Login";$("mode").innerText=sign?"Create account":"Welcome back";$("tog").innerText=sign?"Already have account? Login":"No account? Sign Up";$("err").innerText=""}
function go(){var u=$("user").value.trim().toLowerCase(),p=$("pass").value;
if(!/^[a-z0-9_]+$/.test(u)||u.length<3)return $("err").innerText="Username: letters, numbers, _ only, at least 3";
if(p.length<6)return $("err").innerText="Password at least 6 characters";
$("err").innerText="Loading...";
(sign?auth.createUserWithEmailAndPassword(u+"@letvibes.app",p):auth.signInWithEmailAndPassword(u+"@letvibes.app",p))
.then(function(c){db.collection("users").doc(c.user.uid).set({username:u,online:true,lastSeen:Date.now()},{merge:true})})
.catch(function(e){$("err").innerText=e.code=="auth/email-already-in-use"?"Username already taken":(e.code=="auth/invalid-credential"?"Wrong username or password":e.message)})}
function presence(on){if(uid)db.collection("users").doc(uid).set({online:on,lastSeen:Date.now()},{merge:true})}
setInterval(function(){if(uid&&!document.hidden)presence(true)},20000);
document.addEventListener("visibilitychange",function(){presence(!document.hidden)});
window.addEventListener("beforeunload",function(){presence(false)});
auth.onAuthStateChanged(function(u){$("profile").classList.add("h");
if(!u){$("auth").classList.remove("h");$("home").classList.add("h");$("chat").classList.add("h");uid="";return}
uid=u.uid;me=u.email.split("@")[0];$("auth").classList.add("h");$("home").classList.remove("h");presence(true);
db.collection("users").doc(uid).set({username:me,online:true,lastSeen:Date.now()},{merge:true});
db.collection("users").onSnapshot(function(s){users=[];s.forEach(function(d){var x=d.data();x.uid=d.id;users.push(x)});draw();updateSub()});
db.collection("groups").onSnapshot(function(s){groups=[];s.forEach(function(d){var x=d.data();x.id=d.id;groups.push(x)});draw()});
db.collection("requests").where("to","==",uid).onSnapshot(function(s){reqs=[];s.forEach(function(d){var x=d.data();x.id=d.id;reqs.push(x)});draw()});
db.collection("friends").where("users","array-contains",uid).onSnapshot(function(s){friends=[];s.forEach(function(d){friends.push(d.data())});draw();drawStatus()});
db.collection("status").onSnapshot(function(s){stats=[];s.forEach(function(d){var x=d.data();x.id=d.id;stats.push(x)});drawStatus()});
db.collection("typing").onSnapshot(function(s){typers=[];s.forEach(function(d){typers.push(d.data())});updateSub()});
db.collection("messages").onSnapshot(function(s){all=[];s.forEach(function(d){var x=d.data();x.id=d.id;all.push(x)});
all.sort(function(a,b){return ts(a)-ts(b)});draw();if(room)renderMsgs()})});
function ts(m){return m.createdAt?m.createdAt.seconds:9999999999}
function isFriend(id){return friends.some(function(f){return f.users.indexOf(id)>-1})}
function isOnline(u){return u.online&&u.lastSeen&&(Date.now()-u.lastSeen<45000)}
function seenTxt(u){if(isOnline(u))return"🟢 online";if(!u.lastSeen)return"offline";
var d=new Date(u.lastSeen);return"last seen "+d.toLocaleDateString()+" "+d.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}
function av(u){var inner=u.photoUrl?'<img src="'+u.photoUrl+'">':(u.username||"?")[0].toUpperCase();
return '<div class="av">'+inner+(isOnline(u)?'<span class="dot"></span>':'')+'</div>'}
function lastMsg(r){var a=all.filter(function(m){return m.room==r});return a.length?a[a.length-1]:null}
function unread(r){var seen=+localStorage.getItem("seen_"+uid+"_"+r)||0;
return all.filter(function(m){return m.room==r&&m.uid!=uid&&ts(m)>seen}).length}
function preview(l){return l?(l.image?"📷 Photo":l.audio?"🎤 Voice note":l.text):"Tap to chat"}
function row(r,title,avatar,btn,sub){var l=lastMsg(r),n=unread(r);
return '<div class="item" onclick="openC(\''+r+'\',\''+title.replace(/'/g,"")+'\')">'+avatar+'<div class="mid"><b>'+title+'</b><div class="prev">'+(sub?sub+" • ":"")+preview(l)+'</div></div>'+(btn||'')+(n?'<div class="badge">'+n+'</div>':'')+'</div>'}
function draw(){if(!uid)return;var q=($("search").value||"").trim().toLowerCase().replace("@","");
var h=row("global","Global Chat",'<div class="av">G</div>');
var myGroups=groups.filter(function(g){return g.members&&g.members.indexOf(uid)>-1});
if(myGroups.length){h+='<div class="sec">My Groups</div>';myGroups.forEach(function(g){h+=row("group_"+g.id,g.name,'<div class="av">'+g.name