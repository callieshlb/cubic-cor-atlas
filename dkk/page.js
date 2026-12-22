"use strict";(function(){var D=window.DKK,F=D.frames,i=0,q=function(s){return document.getElementById(s)},COL={ok:"#ffffff",raw:"#ffe14d",bad:"#ff3b6b"};
if(!F.length){q("cap").textContent="No picture has passed its precision check yet.";["in","out","rg"].forEach(function(b){q(b).disabled=true});q("pane").remove();return}
function draw(){var f=F[i],s="",l="";q("im").src="img/"+f.key+".png";
if(i+1<F.length){var r=F[i+1].h/f.h;s+='<rect x="'+(-r)+'" y="'+(-r)+'" width="'+2*r+'" height="'+2*r+'" fill="none" stroke="#fff" stroke-width=".005" stroke-dasharray=".02 .015"/>'}
D.rings.forEach(function(g){var m=Math.max.apply(0,g.pts.map(function(p){return Math.max(Math.abs(p[0]),Math.abs(p[1]))}))/f.h;if(m<.97&&m>.12){l+='<li><span class="sw ring" style="border-color:'+COL[g.kind]+'"></span>'+g.name+'</li>';
if(q("rg").checked)g.pts.forEach(function(p){["#000","" ].forEach(function(c,n){s+='<circle cx="'+p[0]/f.h+'" cy="'+(-p[1]/f.h)+'" r=".035" fill="none" stroke="'+(c||COL[g.kind])+'" stroke-width="'+(n?.008:.016)+'"/>'})})}});
q("ov").innerHTML=s;q("rl").innerHTML=l;var t=(f.und+f.cap+f.per).toLocaleString("en");
q("cap").innerHTML="Half-width in ε: <b>"+f.label+"</b>. Undecided: "+f.und.toLocaleString("en")+" of "+t+" pixels. In an attracting cycle: "+f.per.toLocaleString("en")+".";
q("out").disabled=i===0;q("in").disabled=i===F.length-1;[].forEach.call(q("lv").children,function(b,n){b.setAttribute("aria-pressed",n===i)})}
F.forEach(function(f,n){var b=document.createElement("button");b.innerHTML=f.label;b.setAttribute("aria-label","half-width level "+(n+1));b.onclick=function(){i=n;draw()};q("lv").appendChild(b)});
q("in").onclick=function(){if(i<F.length-1){i++;draw()}};q("out").onclick=function(){if(i){i--;draw()}};q("rg").onchange=draw;draw()})();
