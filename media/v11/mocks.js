/* The little screens that open when you hover a project on the map.
   SPEC gives each project a template and its content. "vid", "shots", "phones" and "wide" are real captures; everything else is a drawn mockup. */
(function(){
"use strict";
function E(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function each(a,f){return a.map(f).join("")}
function A(i,s,c,x){return '<div class="a '+(c||"")+'" style="--i:'+i+(x?";"+x:"")+'">'+s+'</div>'}
function svg(s,c){return '<svg class="mv '+(c||"")+'" viewBox="0 0 320 178">'+s+'</svg>'}
function T(x,y,s,c,i){return '<text x="'+x+'" y="'+y+'" class="'+(c||"")+(i===undefined?"":" a")+'"'+(i===undefined?"":' style="--i:'+i+'"')+'>'+E(s)+'</text>'}
function dr(d,c,i){return '<path d="'+d+'" pathLength="1" class="dr '+(c||"")+'" style="--i:'+(i||0)+'"/>'}
function win(t,b,c){return '<div class="mwin '+(c||"")+'"><div class="mbar"><i></i><i></i><i></i><b>'+E(t)+'</b></div><div class="mbody">'+b+'</div></div>'}
function chip(s){var m={"!":"hi","~":"md","+":"ok"}[s[0]];return m?'<em class="'+m+'">'+E(s.slice(1))+'</em>':E(s)}
function rnd(n){var s=Math.sin(n*127.1+11.7)*43758.5;return s-Math.floor(s)}

var M={
  /* real captures */
  vid:function(n){return '<div class="mreal"><video src="media/loops/'+n+'.mp4" poster="media/loops/'+n+'.webp" muted loop playsinline '+(M.calm?"":"autoplay")+'></video></div>'},
  shots:function(d,a){return '<div class="mreal n'+a.length+' '+d+'">'+each(a,function(s,i){return '<img alt="" src="media/shots/'+d+'/'+s+'.webp" style="--i:'+i+'">'})+'</div>'},
  phones:function(a){return '<div class="mfan n'+a.length+'">'+each(a,function(s,i){return '<img class="a" alt="" src="media/v11/apps/'+s+'.webp" style="--i:'+i+'">'})+'</div>'},
  wide:function(a){return '<div class="mreal n'+a.length+'">'+each(a,function(s,i){return '<img alt="" src="media/v11/apps/'+s+'.webp" style="--i:'+i+'">'})+'</div>'},

  /* conversations and agents */
  chat:function(t,m){return win(t,'<div class="mchat">'+each(m,function(s,i){return s[0]==="›"?A(i*4,E(s.slice(1)),"u"):s[0]==="#"?A(i*4,E(s.slice(1)),"tool"):A(i*4,E(s),"b")})+'</div>')},
  duo:function(a,b,m){return '<div class="mduo"><div class="who"><b>'+E(a)+'</b><i></i><b>'+E(b)+'</b></div>'+each(m,function(s,i){return A(2+i*4,E(s),i%2?"r":"l")})+'</div>'},
  hub:function(c,n){var s="",o="",k=n.length;n.forEach(function(l,i){var th=-Math.PI/2+i/k*2*Math.PI+(k%2?0:Math.PI/k),x=160+Math.cos(th)*112,y=100+Math.sin(th)*70;s+=dr("M160 100L"+x+" "+y,"or",i);s+='<circle r="3" class="pulse"><animateMotion dur="1.6s" begin="'+(i*.23)+'s" repeatCount="indefinite" path="'+(i%2?"M160 100L"+x+" "+y:"M"+x+" "+y+"L160 100")+'"/></circle>';var w=l.length*5.7+16;o+='<g class="a" style="--i:'+(i+1)+'"><rect x="'+(x-w/2)+'" y="'+(y-11)+'" width="'+w+'" height="22" rx="7" class="bx"/>'+T(x,y+4,l,"m")+'</g>'});var w=c.length*6.6+24;return '<svg class="mv full" viewBox="0 0 320 200">'+s+o+'<rect x="'+(160-w/2)+'" y="85" width="'+w+'" height="30" rx="10" class="fo"/>'+T(160,104,c,"m k b")+'</svg>'},
  flow:function(t,n,out,loop){var k=n.length,w=296/k,s="";n.forEach(function(l,i){var x=12+i*w;s+='<g class="a" style="--i:'+i*2+'"><rect x="'+(x+3)+'" y="26" width="'+(w-14)+'" height="38" rx="9" class="'+(i===k-1?"fo":"bx")+'"/>'+T(x+w/2-4,49,l,"m"+(i===k-1?" k b":""))+'</g>';if(i<k-1)s+=dr("M"+(x+w-10)+" 45h12","or",i*2+1)});
    if(loop)s+=dr("M"+(12+(k-.5)*w-4)+" 66v14H"+(12+(loop-.5)*w-4)+"v-12","or",k*2)+T((12+(k-.5)*w+12+(loop-.5)*w)/2,93,"revise","m d",k*2);
    else s+='<circle r="3.5" class="pulse"><animateMotion dur="2.2s" repeatCount="indefinite" path="M20 45H300"/></circle>';
    return win(t,svg(s)+'<div class="mout">'+each(out,function(l,i){return A(k*2+i,(i?"":"<b>")+E(l)+(i?"":"</b>"))})+'</div>')},
  graph:function(l,q){var P=[[160,82],[72,44],[250,40],[58,122],[262,126],[160,28],[160,140],[110,98],[212,86]],s="",o="",L=[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[7,3],[7,1],[8,2],[8,4],[0,7],[0,8]];L.forEach(function(e,i){var a=P[e[0]],b=P[e[1]];s+=dr("M"+a+"L"+b,i%3?"":"or",i*.6)});P.forEach(function(p,i){var t=l[i];o+='<g class="a" style="--i:'+i+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(i?t?8:4:14)+'" class="'+(i?i%2?"fp":"fo":"fo")+'"/>'+(t?T(p[0],p[1]+(i?20:26),t,"m"):"")+'</g>'});return '<div class="mgraph">'+svg(s+o)+A(3,E(q),"q")+'</div>'},

  /* business screens */
  table:function(t,c,r){return win(t,'<div class="mtab" style="--c:'+c.length+'">'+each(c,function(h){return '<b>'+E(h)+'</b>'})+each(r,function(w,i){return each(w,function(v){return '<span class="a" style="--i:'+(i*2+1)+'">'+chip(v)+'</span>'})})+'</div>',"lt")},
  board:function(t,c){return win(t,'<div class="mcols">'+each(c,function(k,i){return '<div><b>'+E(k[0])+'</b>'+each(k.slice(1),function(s,j){return A(i*2+j*2,E(s),(i===1&&!j)?"hot":"")})+'</div>'})+'</div>',"lt")},
  list:function(t,r,c){return win(t,'<div class="mlist">'+each(r,function(w,i){return A(i*2,'<i>'+E(w[2]||w[0][0])+'</i><span><b>'+E(w[0])+'</b><small>'+E(w[1])+'</small></span>'+(w[3]?chip(w[3]):""))})+'</div>',c||"lt")},
  cards:function(q,c){return '<div class="mask">'+A(0,'<span class="ty">'+E(q)+'</span>',"q")+'<div>'+each(c,function(k,i){return A(5+i*2,'<b>'+E(k[0])+'</b>'+E(k[1]),i?"":"hot")})+'</div></div>'},
  otp:function(t,s,c){return '<div class="motp"><b>'+E(t)+'</b><small>'+E(s)+'</small><div>'+each(c.split(""),function(d,i){return '<i class="a" style="--i:'+(i*2+2)+'">'+d+'</i>'})+'</div>'+A(15,"Verified","ok")+'</div>'},
  doc:function(t,l,side,sign){return '<div class="mdoc"><div class="pg"><b>'+E(t)+'</b>'+each(l,function(s,i){return A(i,E(s),s[0]==="•"?"":"p")})+(sign?'<svg viewBox="0 0 120 40">'+dr("M6 28C14 6 24 4 22 18S12 38 22 32 38 10 44 14 34 34 46 28 58 16 62 20 58 32 70 26 84 14 90 20 96 30 114 18","sg",6)+'</svg>':"")+'</div><div class="sd">'+each(side,function(s,i){return A(4+i*3,chip(s))})+'</div></div>'},
  split:function(a,x,b,y){return '<div class="msplit"><div><b>'+E(a)+'</b>'+each(x,function(s,i){return A(i,E(s))})+'</div><div class="on"><b>'+E(b)+'</b>'+each(y,function(s,i){return A(6+i*2,E(s))})+'</div></div>'},
  kpi:function(t,k,b){return win(t,'<div class="mkpi">'+each(k,function(s,i){return A(i,'<small>'+E(s[0])+'</small><b>'+E(s[1])+'</b>')})+'</div><div class="mbars sm">'+each(b,function(v,i){return '<i style="--h:'+v+'%;--i:'+(i+3)+'"></i>'})+'</div>',"lt")},
  score:function(n,l,c){return '<div class="mscore"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" class="tr"/><circle cx="60" cy="60" r="48" pathLength="100" class="rg" style="--v:'+n+'"/><text x="60" y="66" class="m">'+E(n)+'</text><text x="60" y="84" class="m s">'+E(l)+'</text></svg><div>'+each(c,function(s,i){return A(3+i*2,chip(s))})+'</div></div>'},
  map:function(p,c){var s='<path class="st" d="M0 52H320M0 118H320M70 0V178M168 0V178M250 0V178M0 160L140 0M190 178L320 60"/>'+dr("M"+p.map(function(q){return q[0]+" "+q[1]}).join("L"),"or th",2);p.forEach(function(q,i){s+='<g class="a" style="--i:'+i*2+'"><circle cx="'+q[0]+'" cy="'+q[1]+'" r="13" class="halo"/><circle cx="'+q[0]+'" cy="'+q[1]+'" r="5.5" class="'+(i?"fp":"fo")+'"/>'+T(q[0],q[1]-13,q[2],"m b")+'</g>'});return '<div class="mgraph map">'+svg(s)+A(4,E(c),"q")+'</div>'},

  /* code */
  term:function(l){return '<div class="mterm">'+each(l,function(s,i){return A(i*3,E(s),s[0]==="$"||s[0]===">"?"c":"")})+'<u></u></div>'},
  code:function(f,l,r){return win(f,'<div class="mcode">'+each(l,function(s,i){return A(i,'<i>'+(i+1)+'</i>'+E(s).replace(/(#.*|\/\/.*)$/,'<s>$1</s>').replace(/\b(def|return|class|let|fn|if|for|import|from|SELECT|FROM|WHERE|GROUP BY|ORDER BY|LIMIT|JOIN|ON|public|print|while|async|await|const)\b/g,"<b>$1</b>"))})+'</div>'+(r?A(l.length+3,E(r),"run"):""))},

  /* charts */
  line:function(t,v,n,sub){var k=v.length,d=v.map(function(y,i){return (i?"L":"M")+(14+i*292/(k-1)).toFixed(1)+" "+(120-y).toFixed(1)}).join(""),c=Math.round(k*.68),x=14+c*292/(k-1);return win(t,svg('<path class="st" d="M14 30H306M14 75H306M14 120H306"/>'+(sub?'<rect x="'+x+'" y="14" width="'+(306-x)+'" height="112" class="fc"/>'+T(x+6,26,sub,"d"):"")+dr(d,"or th",1)+'<circle cx="306" cy="'+(120-v[k-1])+'" r="5" class="fo a" style="--i:14"/>'+T(14,150,n,"b")))},
  bars:function(t,v,l){return win(t,'<div class="mbars">'+each(v,function(h,i){return '<i style="--h:'+h+'%;--i:'+i+'"><small>'+E(l[i]||"")+'</small></i>'})+'</div>')},
  curve:function(t){var d="M10 128C70 128 82 24 130 24S200 116 310 126";return win(t,svg('<path d="'+d+'V130H10Z" class="fc a" style="--i:6"/>'+dr(d,"or th",0)+each([["ALE",138,4],["P90",214,7],["P95",248,9]],function(m){return dr("M"+m[1]+" 22V130","dash",m[2])+T(m[1],16,m[0],"m b",m[2])})+T(14,150,"10,000 simulated years of losses","d")))},
  scatter:function(t,ax){var s="";for(var i=0;i<54;i++){var g=i%3,x=[96,190,240][g]+(rnd(i)-.5)*80,y=[96,54,112][g]+(rnd(i+60)-.5)*50;s+='<circle cx="'+x+'" cy="'+y+'" r="'+(2+rnd(i+9)*3.4)+'" class="a '+["fo","fp","fg"][g]+'" style="--i:'+i*.2+'"/>'}return win(t,svg('<path class="st" d="M40 14V136H308M40 136L16 156"/>'+s+T(300,150,ax[0],"e d")+T(46,22,ax[1],"d")+(ax[2]?T(24,166,ax[2],"d"):"")))},
  radial:function(t){var s="";for(var i=0;i<48;i++){var a=i/48*6.283,r=34+14+rnd(i)*36;s+=dr("M"+(160+Math.cos(a)*32)+" "+(84+Math.sin(a)*32)+"L"+(160+Math.cos(a)*r)+" "+(84+Math.sin(a)*r),i%4?"wd":"or wd",i*.25)}return win(t,svg('<g class="spin">'+s+'</g>'+T(160,88,"12 months","m b")))},
  star:function(t,l,a,b){function pg(v,c,i){return '<path d="M'+v.map(function(r,k){var th=-Math.PI/2+k/v.length*6.283;return (105+Math.cos(th)*r*.66).toFixed(1)+" "+(84+Math.sin(th)*r*.66).toFixed(1)}).join("L")+'Z" class="a '+c+'" style="--i:'+i+'"/>'}return win(t,svg(pg(l.map(function(){return 100}),"st",0)+pg(l.map(function(){return 55}),"st",0)+pg(a[1],"po",3)+pg(b[1],"pp",7)+each(l,function(s,k){var th=-Math.PI/2+k/l.length*6.283;return T(105+Math.cos(th)*78,88+Math.sin(th)*76,s,"m d")})+T(222,72,a[0],"b o",4)+T(222,96,b[0],"b",8)))},
  heat:function(t){var s="";for(var y=0;y<5;y++)for(var x=0;x<5;x++)s+='<i class="a" style="--i:'+(x+y)+';--o:'+((x+5-y)/9).toFixed(2)+'"></i>';return win(t,'<div class="mheat"><div>'+s+'</div><p class="a" style="--i:8"><b>Likelihood × impact</b><br>Profile agent<br>Heatmap agent<br>Register agent<br>Control agent</p></div>')},
  gantt:function(t,r){return win(t,'<div class="mgantt">'+each(r,function(w,i){return '<b>'+E(w[0])+'</b><div>'+each(w[1],function(b,j){return '<i class="g'+j%4+'" style="--x:'+b[0]+'%;--w:'+b[1]+'%;--i:'+(j*2+i)+'">'+b[2]+'</i>'})+'</div>'})+'</div>')},
  net:function(t,o){var L=[4,6,6,1],s="",n="";L.forEach(function(k,c){for(var i=0;i<k;i++){var x=50+c*62,y=80+(i-(k-1)/2)*22;if(c)for(var j=0;j<L[c-1];j++)s+='<path class="nl" d="M'+(x-62)+" "+(80+(j-(L[c-1]-1)/2)*22)+"L"+x+" "+y+'" style="--i:'+(c*3+rnd(i*7+j)*3)+'"/>';n+='<circle cx="'+x+'" cy="'+y+'" r="6.5" class="a '+(c===3?"fo":"fp")+'" style="--i:'+c*3+'"/>'}});return win(t,svg(s+n+T(250,77,o[0],"b",11)+T(250,93,o[1],"d",12)))},

  /* phones we draw */
  phone:function(t,big,sub,rows,ring){return '<div class="mph"><div class="ph a" style="--i:0"><b>'+E(t)+'</b>'+(ring?'<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" class="tr"/><circle cx="60" cy="60" r="48" pathLength="100" class="rg" style="--v:'+ring+'"/><text x="60" y="65" class="m">'+E(big)+'</text><text x="60" y="82" class="m s">'+E(sub)+'</text></svg>':'<h6>'+E(big)+'</h6><small>'+E(sub)+'</small><p></p><p></p>')+'</div><div class="ph two a" style="--i:3">'+each(rows,function(r,i){return A(5+i*2,'<b>'+E(r[0])+'</b>'+(r[1]?chip(r[1]):""))})+'</div></div>'},

  /* sound */
  wave:function(t,s,c){var w="";for(var i=0;i<44;i++)w+='<i style="--h:'+(12+rnd(i+t.length)*88*Math.sin(Math.PI*(i+1)/45))+'%;--i:'+(i%9)+'"></i>';return '<div class="mwave"><b>'+E(t)+'</b><div>'+w+'</div>'+each(s,function(l,i){return A(3+i*5,E(l),i===(c||0)?"on":"")})+'</div>'},

  /* cameras */
  cam:function(k,c){var H=function(x,y,f){var o="",D=[[-34,-18],[-19,-56],[-3,-64],[13,-58],[29,-42]];D.forEach(function(d,i){var a=[x+d[0]*f*.55,y+d[1]*.52],b=[x+d[0]*f,y+d[1]];o+=dr("M"+x+" "+(y+16)+"L"+a+"L"+b,"or th",i)+'<circle cx="'+a[0]+'" cy="'+a[1]+'" r="3" class="fp"/><circle cx="'+b[0]+'" cy="'+b[1]+'" r="'+(k==="iron"?7:4)+'" class="fo glow"/>'});return o+'<circle cx="'+x+'" cy="'+(y+16)+'" r="4" class="fp"/>'},s="";
    if(k==="iron")s=H(92,112,1)+H(228,112,-1)+'<circle cx="160" cy="84" r="17" class="halo"/>';
    if(k==="hand")s='<g class="wag">'+H(74,100,1)+'</g><path class="st" d="M150 142H306"/><g class="hop"><rect x="196" y="116" width="18" height="26" rx="4" class="fo"/></g><rect x="244" y="122" width="22" height="20" rx="3" class="fp"/><rect x="190" y="62" width="60" height="12" rx="3" class="bx"/>';
    if(k==="draw")s=dr("M60 116C60 40 128 40 128 86S84 130 96 84 170 30 186 74 172 130 210 108 236 48 262 62","or tk",0)+'<circle r="7" class="fp glow"><animateMotion dur="3.4s" repeatCount="indefinite" path="M60 116C60 40 128 40 128 86S84 130 96 84 170 30 186 74 172 130 210 108 236 48 262 62"/></circle>';
    if(k==="cube")s=[0,1,2,3,4,5,6,7,8].map(function(i){return '<rect x="'+(106+i%3*36)+'" y="'+(28+Math.floor(i/3)*36)+'" width="33" height="33" rx="6" class="a '+["fo","fp","fg","fp","fo","fo","fg","fp","fo"][i]+'" style="--i:'+i*1.4+'"/>'}).join("");
    return '<div class="mcam">'+svg('<path class="cn" d="M14 34V18H30M290 18H306V34M306 142V158H290M30 158H14V142"/>'+s)+'<span>'+E(c)+'</span></div>'},

  /* worlds */
  cube:function(){function f(c){var s="";for(var i=0;i<9;i++)s+='<i class="c'+Math.floor(rnd(i*3+c.length*5+c.charCodeAt(0))*4)+'"></i>';return '<div class="'+c+'">'+s+'</div>'}return '<div class="mcube"><div class="q3">'+f("fr")+f("bk")+f("rt")+f("lf")+f("tp")+f("bt")+'</div><figure>'+A(4,"Scan")+A(6,"Simulate")+A(8,"Solve","hot")+'</figure></div>'},
  mall:function(){return '<div class="mmall"><div>'+[0,1,2].map(function(f){return '<section class="a" style="--i:'+f*3+';--f:'+f+'">'+"<i></i>".repeat(8)+'</section>'}).join("")+'</div><figure>'+A(4,"Level 3")+A(5,"Level 2","hot")+A(6,"Level 1")+'</figure></div>'},
  ring:function(){return '<div class="mring">'+svg('<g class="bob"><ellipse cx="160" cy="112" rx="52" ry="44" class="rgx"/><path d="M160 18L190 42 160 74 130 42Z" class="gem"/><path d="M130 42H190M160 18L149 42 160 74 171 42Z" class="gl"/></g><ellipse cx="160" cy="166" rx="50" ry="5" class="sh"/>')+'<span>Drag to turn</span></div>'},
  forest:function(){var s="";for(var i=0;i<9;i++)s+='<i style="--d:'+i+';--s:'+(i%2?1:-1)+'"></i>';return '<div class="mforest">'+s+'<b>Keep walking</b></div>'},
  flip:function(){return '<div class="mflip">'+[0,1,2].map(function(i){return '<div style="--i:'+i*3+'"><i></i><b></b><b></b></div>'}).join("")+'</div>'},
  pix:function(){return '<div class="mpix">'+svg('<rect y="140" width="320" height="38" class="gr"/><path class="st" d="M0 140H320"/>'+[[60,82],[84,82],[108,82],[214,66],[238,66]].map(function(b,i){return '<rect x="'+b[0]+'" y="'+b[1]+'" width="22" height="22" rx="2" class="'+(i%2?"fp":"bx")+'"/>'}).join("")+'<circle cx="95" cy="68" r="7" class="fo a" style="--i:4"/><g class="run"><rect x="0" y="112" width="20" height="28" rx="4" class="fo"/><rect x="11" y="118" width="4" height="4" class="k"/></g>'+T(12,18,"Blood sugar","b"))+'<div class="mt"><i></i></div></div>'},

  night:function(r){return '<div class="mnight"><u></u><b>Night 2</b><small>The village sleeps. Someone does not.</small><div>'+each(r,function(s,i){return A(2+i*2,E(s),i===1?"hot":"")})+'</div></div>'},
  kernel:function(){return M.term(["gdt ........ ok","idt ........ ok","paging ..... ok","keyboard ... ok","> hello from ring 0"])},

  /* pages and prints */
  book:function(t,a,b,n){return '<div class="mbook '+(b||"")+'"><div class="cv a" style="--i:0"><b>'+E(t)+'</b><u></u><small>'+E(a)+'</small></div><div class="st">'+A(3,E(n))+(b==="comic"?'<div class="pn a" style="--i:5"><i></i><i></i><i></i></div>':"<p></p><p></p><p></p><p></p>")+'</div></div>'},
  paper:function(t,v,l){return '<div class="mpaper"><div class="a" style="--i:0"><small>'+E(v)+'</small><b>'+E(t)+'</b><section>'+"<i></i>".repeat(14)+'</section></div>'+(l?'<figure>'+each(l,function(s,i){return A(3+i*3,E(s))})+'</figure>':"")+'</div>'},
  seats:function(){var s="";for(var i=0;i<48;i++)s+='<i class="a '+(i===27||i===28?"hot":rnd(i)>.62?"tk":"")+'" style="--i:'+(i%12)*.5+'"></i>';return '<div class="mseat"><u></u><div>'+s+'</div><b class="a" style="--i:9">Row C, seats 4 and 5</b></div>'},
  cal:function(){var s="";for(var i=0;i<35;i++)s+='<i class="a '+(i%9===3?"po":i===16?"hot":"")+'" style="--i:'+(i%7+Math.floor(i/7))*.6+'">'+(i<31?i+1:"")+'</i>';return win("January, in movies",'<div class="mcal">'+s+'</div>',"lt")},
  gen:function(){var s="";for(var i=0;i<12;i++)s+='<i style="--i:'+i+'"><b></b></i>';return win("Decoder output",'<div class="mgen">'+s+'</div>')},

};

/* name: [template, ...content] */
var SPEC={
"DTOP":["hub","Digital trust",["Profile","Risks","Controls","Policies","Evidence","Threats"]],
"Multi-agent risk pipeline":["heat","Risk heatmap"],
"TOON agent services":["split","JSON",['{ "risks": [','  { "id": 1,','    "level": "high" },','  { "id": 2,','    "level": "low" }',"] }"],"TOON",["risks[2]{id,level}:","  1,high","  2,low","Same data, fewer tokens"]],
"Remote A2A profile agents":["hub","A2A client",["Business","Security","Technology"]],
"Policy personalization engine":["doc","Access Control Policy",["• Purpose and scope","• Roles and duties","• Password rules","• Review every year"],["+Tailored","Version 4","Version 3","Golden copy"]],
"Compliance knowledge graph":["graph",["Regulation","Control","Article","Policy","Evidence"],"Citation checked by three models"],
"Neo4j MCP server":["graph",["Vendor","System","Owner","Risk","Data"],"“Which vendors touch this system?”"],
"Threat modelling & risk register":["curve","Loss distribution"],
"Plain-language register writer":["split","Technical",["SQLi via unsanitised","input in the auth","endpoint, CVSS 9.1"],"For executives",["A login form flaw","could let someone read","customer records.","Fix it this week."]],
"Governed meeting assistant":["doc","Meeting minutes",["• Decision: ship on Friday [1]","• Owner: ██████ [2]","• Next review in two weeks [3]"],["+Attested","~PII redacted","Access logged"]],
"Cognito MFA service":["otp","Two-step sign in","Enter the code from your app","482913"],
"Keycloak auth backend":["table","Realm users",["User","Role","Token"],[["analyst","reader","+active"],["auditor","reader","+active"],["admin","owner","~expiring"],["service","machine","!revoked"]]],
"PDF e-signature":["doc","Service agreement",["The parties agree to","the terms set out below","and sign here:"],["+Sealed","PAdES","MFA passed"],1],
"Embedded signing":["doc","Statement of work",["Prepared for signature","inside the page"],["Upload","Sign","+Certified copy"],1],
"Email verifier API":["list","POST /verify",[["ana@example.com","Mailbox answers","@","+real"],["test@example.net","Accepts everything","@","~unsure"],["nobody@example.org","No such mailbox","@","!fake"]]],
"DTOP mobile":["phone","Trust score","82","of 100",[["Open risks","!4"],["Controls","+61"],["Policies","+12"],["Reviews","~2"]],82],
"AI-native hospital platform":["list","AI control room",[["PII filter","Masks names before the model","P","+on"],["Injection guard","Prompt blocked and logged","I","!stopped"],["Human approval","Discharge note waiting","H","~1 waiting"],["Hallucination log","Every answer is traceable","L","+on"]]],
"Behavioral health urgent care":["table","Consent check",["Role","Record","Access"],[["Therapist","Care plan","+allowed"],["Front desk","Visit time","+allowed"],["Front desk","Therapy note","!denied"],["Billing","Therapy note","!denied"]]],
"Telecom digital twin":["map",[[82,112,"Tower down"],[168,52,"Crew 2"],[250,118,"Depot"]],"Impact zone drawn, crew dispatched"],
"ServiceNow docs MCP server":["chat","Docs over MCP",["›How do I set up an AI agent?","#search_docs(“AI agent setup”)","Found 3 pages. Start with roles, then create the agent."]],
"ServiceNow-backed MFA":["otp","Confirm it's you","Secret stored encrypted","730264"],
"A2A handshake API":["duo","Client","ServiceNow agent",["hi","Hello! How can I help?"]],
"Bulk incident creator":["table","incidents.csv",["Row","Short description","State"],[["1","Printer offline","+created"],["2","VPN drops daily","+created"],["3","Mail delayed","+created"],["4","Badge reader","~sending"]]],
"TaskMission":["board","Sprint board",[["To do","Write tests","Fix header"],["Doing","Login flow","API docs"],["Done","Set up repo","Pick colours"]]],
"Healthcare microservices":["hub","Gateway",["Patients","Appointments","Billing","Alerts"]],
"Healthcare dashboard":["kpi","Clinic today",[["Patients","128"],["Visits","34"],["Beds free","9"]],[40,62,54,78,70,88,60,45]],
"Patient records API":["code","app.py",["@app.route('/patients/<id>')","def patient(id):","    row = db.get(id)","    return jsonify(row)"],"200 OK   { \"id\": 7, \"ward\": \"B\" }"],
"Patient system":["list","Patients",[["Patient 001","Checked in","1","+ward B"],["Patient 002","Waiting","2","~triage"],["Patient 003","Discharged","3"]]],
"Appointment system":["gantt","Today's rooms",[["Room 1",[[2,24,"9:00"],[34,20,"10:30"],[66,26,"1:00"]]],["Room 2",[[12,30,"9:30"],[52,22,"11:30"]]],["Room 3",[[0,18,"9:00"],[28,34,"10:00"],[74,20,"2:00"]]]]],
"Prescription system":["list","Prescription",[["Tablet A","One after breakfast","☼","+30 days"],["Tablet B","One before bed","☾","+14 days"],["Refill","Ask the doctor first","↻","~due"]]],

"Reddit insights reporter":["duo","Reddit agent","Docs agent",["Top 3 themes from the thread","Writing the report","Here are the quotes","Saved to Google Docs"]],
"Vacation planner":["list","Lisbon, 4 days",[["Flight","Direct, morning","✈","+picked"],["Stay","Near the old town","⌂","+picked"],["Day 1","Tram, tiles, sunset","1"],["Day 2","Sintra by train","2"]]],
"Currency & stocks pair":["duo","Forex analyst","Market analyst",["The dollar is firming","Then exporters gain","Agreed, watch the rate","Report ready"]],
"Travel & weather stylist":["duo","Trip planner","Stylist",["Edinburgh, Friday to Sunday","Rain both days","Lots of walking","Raincoat, boots, one scarf"]],
"Multi-server MCP client":["hub","MCP client",["Playwright","Airbnb","DuckDuckGo","Weather","Gmail"]],
"Amazon product analyst":["flow","Which headphones?",["Planner","Retriever","Analyzer","Finalizer"],["Best value: option B","Longer battery, same sound, lower price"]],
"Reflective research agent":["flow","Research run",["Search","Draft","Critique","Report"],["","Every claim gets a second look"],2],
"SQL generation agent":["code","query.sql",["SELECT region, sum(total)","FROM orders","WHERE year = 2025","GROUP BY region","ORDER BY 2 DESC"],"Checked: columns exist, query is read-only"],
"Chart generator":["cards","Coffee sales by quarter, as bars",[["Draft 1","Labels overlap"],["Draft 2","Wrong order"],["Final","Clean, sorted, done"]]],
"Tool-choosing agent":["chat","Pick a tool",["›What's 18% of 2,450?","#calculator(2450 * 0.18)","441","›Thanks!","No tool needed. Any time."]],
"Content writing agents":["flow","Blog post",["Outline","Write","Edit","Judge"],["","Goes round until the judge is happy"],2],
"Startup builder chain":["flow","From idea to plan",["Idea","Market","Product","Plan"],["Plan ready","Problem, buyer, first version, first 90 days"]],
"Portfolio generator":["cards","Build a site for a UX designer",[["Hero","Name, line, photo"],["Work","Three case studies"],["Contact","One clear button"]]],
"Stock visualizer agent":["line","“Chart the last six months”",[20,34,28,46,40,58,52,70,64,84],"Sample data"],
"Startup copilot":["cards","An app that lends tools to neighbours",[["MVP","List, borrow, return"],["Risks","Trust, damage, supply"],["Launch","One street at a time"]]],
"Microservice analyzer":["term",["$ analyze ./orders-service","reading 48 files","├ api      routes, auth","├ worker   queue consumer","└ store    postgres","Orders flow in through api,","worker settles them."]],
"Gemini Neo4j agent":["graph",["Person","Film","City","Genre","Year"],"MATCH (p)-[:ACTED_IN]->(f)"],
"Movie agent":["list","Movie card",[["Synopsis","A heist, but backwards","▶"],["Cast","Five leads, one twist","★"],["Verdict","Watch it twice","✓","+go"]],"dk"],
"Recipe agent":["cards","Dinner from rice, eggs and spinach",[["Dish","Spinach egg fried rice"],["Time","20 minutes, one pan"],["Tip","Use yesterday's rice"]]],
"Stock price agent":["line","Price and summary",[30,26,38,44,40,52,60,56,68],"Sample data. “Steady climb, light volume.”"],
"GitHub summarizer":["cards","github.com/you/some-repo",[["What","A tiny web server"],["How","Router, cache, worker"],["Start","npm install, npm start"]]],

"RAG pipeline from scratch":["flow","Five steps",["Ingest","Embed","Store","Retrieve","Answer"],["Swap any step","Providers plug in, MCP server on top"]],
"Screenplay search":["chat","Ask the script",["›Where do they first meet?","#faiss: 4 scenes, best on page 12","INT. TRAIN, NIGHT. She takes the only empty seat."]],
"Onboarding chatbot":["chat","New here?",["›How do I get a laptop?","Raise a hardware request. It usually goes to IT first.","#model: Groq, switch to Ollama"]],
"Serverless blog generator":["flow","POST /blog",["Gateway","Lambda","Llama 3","S3"],["Post saved","blog/why-sleep-matters.txt"]],
"YouTube & web summarizer":["wave","youtube.com/watch…",["Transcript read","300-word summary ready"],1],
"Trip itinerary RAG":["list","From your notes",[["Morning","The bakery you bookmarked","☼"],["Noon","Museum, tickets in PDF","◫"],["Evening","Dinner your friend suggested","☾"]]],
"Conversational doc Q&A":["chat","lease.pdf",["›Can I keep a cat?","Yes, with written consent. Clause 9.","›And a dog?","Same clause, same answer."]],
"SQL chat":["chat","shop.db",["›Who bought the most last month?","#SELECT name, count(*) …","Customer 114, with nine orders."]],
"Search engine agent":["hub","Question",["Arxiv","Wikipedia","Web search"]],
"MathGPT":["chat","Step by step",["›3 pens and a $4 book cost $10. One pen?","3p + 4 = 10","3p = 6, so p = 2","Each pen costs $2."]],
"Mock interview prep":["wave","Tell me about a hard bug",["Good: clear start and finish","Add: what you learned"],1],
"Tour recommender":["map",[[66,120,"Old market"],[150,60,"Fort"],[246,104,"Beach at six"]],"Three stops, one afternoon"],
"Code assistant":["code","fix.py",["def mean(xs):","    # empty list crashed here","    if not xs: return 0","    return sum(xs)/len(xs)"],"Fixed: handles an empty list"],
"Gemma full stack":["chat","Gemma, on this machine",["›Are you online?","No. I run on your laptop.","#local, nothing leaves the device"]],
"Multi-LLM voice assistant":["wave","Listening",["GPT","Gemini","Claude is answering"],2],
"Zoom live translator":["split","Heard",["“Let's move the","launch to Tuesday.”"],"Traducido",["«Pasemos el","lanzamiento","al martes.»"]],
"Smart summary agent":["split","Long",["████████████","██████████████","████████ ██████","█████████████","██████████"],"Short",["The three lines","you actually","needed."]],
"Resume ATS checker":["score","78","match",["+Python","+AWS","~Docker is thin","!No metrics"]],
"Personal LLM":["wide",["llm1"]],

"ForgeUI":["shots","forgeui",["morph-brutalism","morph-aurora","morph-liquid-glass","morph-cyber"]],
"InboxPulse":["shots","inboxpulse",["02-dashboard","03-categories","04-dangerous","05-drawer"]],
"Mathra":["shots","mathra",["01-empty","02-typing-3","05-stream-3","05-stream-6"]],
"Prixie":["shots","prixie",["02-heard","03-streamA-25","04-streamA-55","05-modeA"]],
"Resonate":["shots","resonate",["02-analysis","03-pitch","05-stems","06-mixer"]],
"gOS":["shots","gos",["phase-patchv2_default_boot","phase21_three_windows","phase24_calc_19","phase26_menu_over_window"]],
"GlobalStocks":["vid","globalstocks"],"PDFcraft":["vid","pdfcraft"],"CognaBite":["vid","cognabite"],"Playlist Bridge":["vid","playlistbridge"],"Watch Party":["vid","watchparty"],
"LyricBurn":["wave","verse_2.mp4",["வணக்கம் சென்னை","Vanakkam Chennai"],1],
"Read Aloud for VS Code":["code","notes.md",["# Release notes","The parser is faster now.","Two old bugs are gone.","Nothing else changed."],"▶ Reading line 2, offline"],
"Teams transcriber":["wave","Call detected",["Speaker 1: shall we start?","Speaker 2: yes, go ahead"],1],
"Jewel Ledger":["table","Day book",["Item","Weight","Entry"],[["Ring, 22k","4.2 g","+sale"],["Chain, 18k","11.0 g","~order"],["Old gold","6.5 g","!purchase"],["Bangle, 22k","9.8 g","+sale"]]],
"Rate alert bot":["chat","Rate alert",["›/watch USDINR above my level","Watching. I'll ping you once.","USD/INR just crossed your level."]],
"Lifetime cost calculator":["line","Savings by age",[8,16,26,38,52,66,80,90,84,74,62],"Sample plan","retired"],
"Parapersona":["star","Personality report",["Curious","Calm","Bold","Warm","Exact"],["You",[90,60,72,84,66]],["Average",[55,60,50,58,52]]],

"simple-os":["kernel"],
"Gauthiii language":["code","hello.gv",["let name = \"world\"","fn greet(n) {","  print(\"hello \" + n)","}","greet(name)"],"lexer → parser → interpreter → hello world"],
"Mall3D":["mall"],"Jewel3D":["ring"],"Forest corridor":["forest"],"Cubelab":["cube"],"RedPumpkin":["flip"],"Mario DiaCare":["pix"],
"Hand-controlled Mario":["cam","hand","Palm up: jump"],
"Multiplayer Snake":["phones",["game1","game2","game3"]],
"Refactored Werewolves":["night",["Villager","Werewolf","Witch","Villager"]],

"Tweet sentiment pipeline":["wide",["twitterSenti3"]],
"Fine-tuned BLIP":["wide",["blip1"]],
"Fine-tuned T5":["wide",["t51"]],
"Purchase prediction ANN":["net","Will they buy?",["Likely","to buy"]],
"Playlist prediction":["bars","Which playlist fits?",[34,88,52,22,41],["Chill","Gym","Drive","Sleep","Party"]],
"Stock prediction":["line","LSTM forecast",[24,30,26,42,38,50,60,54,66,72,70,82],"Sample data","forecast"],
"Image generation VAE":["gen"],
"AI fitness tracker":["wide",["fitness2","fitness4","fitness5"]],
"Iron Man hands":["cam","iron","Two hands tracked"],
"Air drawing":["cam","draw","Drawing"],
"Speech recognition":["wave","recording.wav",["the quick brown fox","jumps over the lazy dog"],1],
"Wafer scheduling":["gantt","Johnson's Rule",[["Etch",[[0,14,"C"],[14,20,"A"],[34,26,"D"],[60,16,"B"]]],["Coat",[[14,20,"C"],[34,24,"A"],[60,18,"D"],[78,14,"B"]]]]],
"Subreddit scraper":["table","posts.csv",["Post","Votes","Replies"],[["What are you building?","412","96"],["Weekly thread","120","310"],["Show your setup","873","154"]]],

"Stepper":["phone","Today","7,412","steps",[["Streak","+12 days"],["Badge","~new"],["Distance","5.3 km"],["Goal","10,000"]],74],
"CrateDig":["phone","Now digging","Side B","★★★★ “Better than side A”",[["Your crate","128"],["Reviews","41"],["Friends","+3 new"],["Wishlist","9"]]],
"Pocket Pantry":["phone","Milk, 1 litre","Cheapest","App B, tonight",[["App A","!higher"],["App B","+lowest"],["App C","~close"],["Basket","6 items"]]],
"Domestic help app":["phone","This week","5 of 6","visits done",[["Cooking","+done"],["Cleaning","+done"],["Laundry","~today"],["Leave","Sat"]],83],
"FindPlaylist":["phones",["spotify1","spotify2","spotify4"]],
"SteveBot":["phones",["bot1","bot2","bot3"]],
"SpenTrak":["phones",["sms1","sms2","sms4"]],
"SRM Guru":["phones",["class1","class2","class3"]],
"ArtisTree":["phones",["artistree1","artistree2","artistree3"]],
"Atoms":["phones",["atoms1","atoms2","atoms3"]],
"JC Messenger":["phones",["messenger4","messenger3"]],
"Cryptify":["phones",["cryptify4","cryptify5","cryptify7"]],
"Joint Club":["phones",["jc1","jc3"]],
"Factors":["phones",["factors1","factors2"]],
"Chord Shifter":["phones",["chordify1","chordify2"]],

"Bus tracker":["map",[[60,132,"Bus 7"],[150,66,"Library"],[252,96,"Main gate"]],"Bus 7 is two stops away"],
"Bus tracking API":["code","GET /buses/7",["{","  \"bus\": 7,","  \"lat\": 12.82,","  \"lng\": 80.04,","  \"next\": \"Library\"","}"],"200 OK"],
"Movie booking":["seats"],
"Product service":["list","GET /products",[["Desk lamp","sku-104","L","+in stock"],["Notebook","sku-211","N","+in stock"],["Kettle","sku-318","K","~low"]]],
"RESTful web services":["table","Endpoints",["Verb","Path","Reply"],[["GET","/users","+200"],["POST","/users","+201"],["GET","/users/99","!404"],["DELETE","/users/4","+204"]]],
"JPA example":["split","Java",["@Entity","class Course {","  @Id long id;","  String name;","}"],"Table",["COURSE","id    bigint","name  varchar"]],
"Spotify automator":["wave","Track 14 of 60",["Skipped","Skipped","Keeping this one"],2],
"Cinematic calendar":["cal"],
"Book review page":["book","The Unfinished Plot","A novel","","Reader reviews"],
"This portfolio":["cards","How many versions does it take?",[["1 to 7","Learning out loud"],["8 to 10","The film years"],["11","You are here"]]],

"F1 safety evolution":["line","Seventy years of safety",[88,80,84,66,70,48,40,26,20,12,14,8],"Illustration: risk falls as rules arrive"],
"Superhero data":["star","Pick two heroes",["Power","Speed","Mind","Armour","Skill"],["Hero A",[92,58,64,88,60]],["Hero B",[52,94,82,40,86]]],
"Spotify radial chart":["radial","A year of listening"],
"Spotify 3D scatter":["scatter","Tracks in space",["energy","mood","tempo"]],
"Music dashboard":["scatter","Brush to filter",["popularity","energy"]],
"Finance transitions":["bars","Year by year",[28,40,36,55,62,58,76,90],["’17","’18","’19","’20","’21","’22","’23","’24"]],

"RSIS cipher paper":["paper","Reverse Swap Index Shifting","IEEE AIIoT 2024",["Reverse","Swap","Index","Shift"]],
"RAG vs. MCP paper":["split","RAG",["1  Embed the question","2  Fetch close passages","3  Answer from them","","Knows what was indexed"],"MCP",["1  Pick a tool","2  Call it live","3  Answer from the result","","Knows what it can reach"]],
"Suspicious activity detection":["list","Flagged for review",[["Post 1","Everyday chatter","1","+clear"],["Post 2","Repeats, new account","2","~check"],["Post 3","Matches a known pattern","3","!flag"]]],
"Applied cryptography":["duo","Alice","Bob",["gᵃ mod p","gᵇ mod p","Same key, never sent","AES from here"]],
"Software security labs":["term",["$ ./challenge","password: ****************","segfault at 0x41414141","$ python3 solve.py","flag{found_it}"]],
"Software testing (SVVT)":["term",["$ mvn test","✓ boundary values","✓ branch coverage","✓ equivalence classes","✗ null input","1 failing. Good, that's the point."]],
"The Unfinished Plot":["book","The Unfinished Plot","Volume one","","Chapter one"],
"Marmavirivakkam Cinemas":["book","Marmavirivakkam Cinemas","Comic series","comic","Panel by panel"]
};
window.MOCKS={
  html:function(n){var s=SPEC[n];return s&&M[s[0]]?'<div class="mk"><div class="mi">'+M[s[0]].apply(null,s.slice(1))+'</div></div>':""},
  real:function(n){var s=SPEC[n];return !!s&&/^(vid|shots|phones|wide)$/.test(s[0])},
  has:function(n){return !!SPEC[n]},
  calm:function(v){M.calm=v}
};
})();
