"use strict";(function(){var COL={ok:"#ffffff",raw:"#ffe14d",bad:"#ff3b6b"},draws={},ids=[];
window.DKK.forEach(function(D){var F=D.frames,i=0,S=document.getElementById("p-"+D.id),q=function(s){return S.querySelector(s)},rg=q(".rg");ids.push(D.id);
if(!F.length){q(".cap").textContent="No picture has passed its precision check yet.";q(".pane").remove();[].forEach.call(S.querySelectorAll(".ctl"),function(e){e.remove()});draws[D.id]=function(){};return}
function draw(){var f=F[i],s="",l="";q(".im").src="img/"+f.key+".png";
if(i+1<F.length){var r=F[i+1].h/f.h;["#000","#fff"].forEach(function(c,n){s+='<rect x="'+(-r)+'" y="'+(-r)+'" width="'+2*r+'" height="'+2*r+'" fill="none" stroke="'+c+'" stroke-width="'+(n?.005:.008)+'"'+(n?' stroke-dasharray=".02 .015"':'')+'/>'})}
D.rings.forEach(function(g){var m=Math.max.apply(0,g.pts.map(function(p){return Math.max(Math.abs(p[0]),Math.abs(p[1]))}))/f.h;if(m<.97&&m>.1){l+='<li><span class="sw ring" style="border-color:'+COL[g.kind]+'"></span>'+g.name+'</li>';
if(!rg||rg.checked)g.pts.forEach(function(p){["#000",""].forEach(function(c,n){s+='<circle cx="'+p[0]/f.h+'" cy="'+(-p[1]/f.h)+'" r=".03" fill="none" stroke="'+(c||COL[g.kind])+'" stroke-width="'+(n?.008:.016)+'"/>'})})}});
q(".ov").innerHTML=s;q(".rl").innerHTML=l;var t=f.und+f.cap+f.per,n=function(a){return a.toLocaleString("en")};
q(".cap").innerHTML="Half-width in t: <b>"+f.label+"</b>. Captured: "+n(f.cap)+" of "+n(t)+" pixels. In an attracting cycle: "+n(f.per)+". Undecided: "+n(f.und)+".";
q(".out").disabled=i===0;q(".in").disabled=i===F.length-1;[].forEach.call(q(".lv").children,function(b,n){b.setAttribute("aria-pressed",n===i)})}
F.forEach(function(f,n){var b=document.createElement("button");b.innerHTML=f.label;b.setAttribute("aria-label","half-width level "+(n+1));b.onclick=function(){i=n;draw()};q(".lv").appendChild(b)});
q(".in").onclick=function(){if(i<F.length-1){i++;draw()}};q(".out").onclick=function(){if(i){i--;draw()}};if(rg)rg.onchange=draw;draws[D.id]=draw});
function show(a,push){if(ids.indexOf(a)<0)a=ids[0];ids.forEach(function(b){var on=b===a,t=document.getElementById("t-"+b);document.getElementById("p-"+b).hidden=!on;t.setAttribute("aria-selected",on);t.tabIndex=on?0:-1});draws[a]();if(push)history.replaceState(null,"","#"+a)}
ids.forEach(function(a,n){var t=document.getElementById("t-"+a);t.onclick=function(){show(a,true)};t.onkeydown=function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(d){var b=ids[(n+d+ids.length)%ids.length];show(b,true);document.getElementById("t-"+b).focus()}}});
window.addEventListener("hashchange",function(){show(location.hash.slice(1))});show(location.hash.slice(1))})();
