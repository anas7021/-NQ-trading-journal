const $=i=>document.getElementById(i);
const M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const okl=u=>/^https:\/\//.test(u||"");
const fd=t=>{const[a,b]=t.split(" ");const[y,m,d]=a.split("-");let[h,mi,s]=b.split(":");h=+h;const ap=h>=12?"PM":"AM";h=h%12||12;return d+" "+M[m-1]+" "+y+" · "+h+":"+mi+(s?":"+s:"")+" "+ap};
const f=n=>(n>=0?"+":"−")+"$"+Math.abs(n).toFixed(2);
const cl=n=>n>0?"g":"r";
let trades=[];const KEY="nqj_trades_draft";
const srt=()=>trades.sort((a,b)=>b.c.localeCompare(a.c));
let own=false;
const MN=["January","February","March","April","May","June","July","August","September","October","November","December"];
function mhead(k){const ts=trades.filter(t=>t.c.slice(0,7)===k);const s=ts.reduce((a,t)=>a+t.p,0);const[y,m]=k.split("-");return `<tr class="mh"><td colspan="12"><span class="mn">${MN[m-1]} ${y}</span><span class="ms">${ts.length} trades · <b class="${cl(s)}">${f(s)}</b></span></td></tr>`}
function render(){
 const wins=trades.filter(t=>t.p>0),loss=trades.filter(t=>t.p<=0);
 let cur=0,maxL=0,cw=0,maxW=0;
 [...trades].reverse().forEach(t=>{if(t.p<=0){cur++;cw=0;maxL=Math.max(maxL,cur)}else{cw++;cur=0;maxW=Math.max(maxW,cw)}});
 const n=trades.length,total=trades.reduce((a,t)=>a+t.p,0),wr=n?wins.length/n*100:0;
 const avg=a=>a.length?a.reduce((x,t)=>x+t.p,0)/a.length:0;
 const card=(l,v,c,x)=>`<div class="c"><small>${l}</small><b class="${c||""}">${v}</b>${x||""}</div>`;
 $("stats").innerHTML=card("Net PnL",f(total),cl(total))+card("Win rate",wr.toFixed(1)+"%","",`<div class="bar"><i style="width:${wr}%"></i></div>`)+card("Trades",n)+card("Wins",wins.length,"g")+card("Losses",loss.length,"r")+card("Max loss streak",maxL,"r")+card("Current loss streak",cur,cur?"r":"")+card("Max win streak",maxW,"g")+card("Avg win",f(avg(wins)),"g")+card("Avg loss",f(avg(loss)),"r")+card("Best trade",f(n?Math.max(...trades.map(t=>t.p)):0),"g");
 $("rows").innerHTML=trades.map((t,i)=>{
  const b=okl(t.link)?`<a class="btn" href="${esc(t.link)}" target="_blank" rel="noopener">View chart ↗</a>`:`<span class="na">—</span>`;
  const ed=own?`<input class="li" data-id="${esc(t.id)}" placeholder="paste link" value="${esc(t.link||"")}">`:"";
  const mk=t.c.slice(0,7);const hd=(i===0||trades[i-1].c.slice(0,7)!==mk)?mhead(mk):"";
  return hd+`<tr><td style="color:var(--mut)">${n-i}</td><td><b>${esc(t.s)}</b><span class="tag ${t.d}">${t.d=="L"?"Long":"Short"}</span></td><td class="m">${fd(t.o)}</td><td class="m">${fd(t.c)}</td><td class="m">${own?`<input class="rk" type="number" step="0.01" data-risk="${esc(t.id)}" placeholder="0.00" value="${esc(t.risk===undefined?"":t.risk)}">`:(t.risk!==undefined&&t.risk!==""?"$"+Number(t.risk).toFixed(2):"—")}</td><td class="m ${cl(t.p)}">${f(t.p)}</td><td>${own?`<select class="rs ${t.res||""}" data-res="${esc(t.id)}"><option value="">—</option><option class="oTP"${t.res=="TP"?" selected":""}>TP</option><option class="oSL"${t.res=="SL"?" selected":""}>SL</option></select>`:(t.res?`<span class="rp ${t.res}">${t.res}</span>`:"—")}</td><td>${b}${ed}</td><td>${own?`<select class="rs ${t.plan||""}" data-plan="${esc(t.id)}"><option value="">—</option><option class="oYES"${t.plan=="YES"?" selected":""}>YES</option><option class="oNO"${t.plan=="NO"?" selected":""}>NO</option></select>`:(t.plan?`<span class="rp ${t.plan}">${t.plan}</span>`:"—")}</td><td class="nc">${own?`<input class="nt" data-mist="${esc(t.id)}" placeholder="what went wrong…" value="${esc(t.mistake||"")}">`:esc(t.mistake||"")}</td><td class="nc">${own?`<input class="nt" data-note="${esc(t.id)}" placeholder="mistake & reason…" value="${esc(t.note||"")}">`:esc(t.note||"")}</td><td class="own-only"><button class="x" data-del="${esc(t.id)}">✕</button></td></tr>`}).join("");
}
function save(){
 if(!own)return;
 try{localStorage.setItem(KEY,JSON.stringify(trades));$("msg").textContent="Saved in this browser. To publish for everyone: click “Download trades.json”, replace data/trades.json in GitHub and commit."}
 catch(e){$("msg").textContent="Could not save in this browser."}
}
$("rows").addEventListener("change",e=>{
 const i=e.target.dataset&&e.target.dataset.id;if(!i)return;
 const v=e.target.value.trim();
 if(v&&!okl(v)){$("msg").textContent="Link must start with https://";return}
 trades.find(t=>t.id===i).link=v;save();
});
$("rows").addEventListener("change",e=>{const i=e.target.dataset&&e.target.dataset.note;if(!i)return;trades.find(t=>t.id===i).note=e.target.value.trim();save();});
$("rows").addEventListener("change",e=>{const d=e.target.dataset||{};const k=d.risk?"risk":d.res?"res":null;if(!k)return;const t=trades.find(x=>x.id===(d.risk||d.res));if(!t)return;t[k]=k==="risk"?e.target.value.trim():e.target.value;save();});
$("rows").addEventListener("change",e=>{const i=e.target.dataset&&e.target.dataset.plan;if(!i)return;trades.find(t=>t.id===i).plan=e.target.value;save();});
$("rows").addEventListener("change",e=>{const i=e.target.dataset&&e.target.dataset.mist;if(!i)return;trades.find(t=>t.id===i).mistake=e.target.value.trim();save();});
$("rows").addEventListener("click",e=>{
 const b=e.target.closest("[data-del]");if(!b)return;
 if(b.dataset.arm!=="1"){b.dataset.arm="1";b.textContent="Sure?";return}
 trades=trades.filter(t=>t.id!==b.dataset.del);render();save();
});
$("add").addEventListener("click",()=>{
 const o=$("fo").value,c=$("fc").value,p=parseFloat($("fp").value),l=$("fl").value.trim();
 if(!o||!c||isNaN(p)){$("msg").textContent="Fill in opened, closed and PnL.";return}
 if(l&&!okl(l)){$("msg").textContent="Link must start with https://";return}
 const T=x=>x.replace("T"," ")+(x.length<17?":00":"");
 trades.push({id:"n"+Date.now(),s:$("fs").value,d:$("fd").value,o:T(o),c:T(c),p:p,link:l,risk:$("fr").value.trim(),res:$("fz").value,plan:$("fq").value});
 srt();render();save();
});
$("dl").addEventListener("click",()=>{
 const bl=new Blob([JSON.stringify(trades,null,2)],{type:"application/json"});
 const l=document.createElement("a");l.href=URL.createObjectURL(bl);l.download="trades.json";l.click();
});
$("rst").addEventListener("click",()=>{
 if($("rst").dataset.arm!=="1"){$("rst").dataset.arm="1";$("rst").textContent="Sure?";return}
 try{localStorage.removeItem(KEY)}catch(e){}
 location.reload();
});
async function boot(){
 let pub=[];
 try{const r=await fetch("data/trades.json",{cache:"no-store"});pub=await r.json()}catch(e){}
 try{
  if(location.hash==="#edit")localStorage.setItem("nqj_owner","1");
  if(location.hash==="#view")localStorage.removeItem("nqj_owner");
  own=localStorage.getItem("nqj_owner")==="1";
 }catch(e){own=location.hash==="#edit"}
 let d=pub;
 if(own){try{const x=localStorage.getItem(KEY);if(x)d=JSON.parse(x)}catch(e){}}
 trades=d;trades.forEach((t,i)=>{t.id=t.id||"t"+i});srt();
 if(own){$("adm").hidden=false;document.body.className="own"}
 render();
}
boot();

