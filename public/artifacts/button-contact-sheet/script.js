(function client(){
 const D=JSON.parse(document.getElementById("d").textContent),R=document.querySelector(".zs");
 const h=(t,a={},...k)=>{const e=document.createElement(t);for(const[n,v]of Object.entries(a))e.setAttribute(n,v);e.append(...k);return e};
 const sv=(t,a)=>{const e=document.createElementNS("http://www.w3.org/2000/svg",t);for(const[n,v]of Object.entries(a||{}))e.setAttribute(n,v);return e};
 const bc=m=>D.extra[m.base]||D.cards[m.base];
 let theme="light",state="";
 // Draws one of the app's buttons inside copies of its real ancestors, so the app's own rules style it.
 const draw=(s,o={})=>{let host=h("div",{class:"zs-c"});const top=host;const gap=t=>{const x=document.createElement(t||"i");x.style.setProperty("display","none","important");return x};
  for(const c of s.chain){const e=document.createElement(c.t);for(const[k,v]of c.a)e.setAttribute(k,v);if(e.classList.contains("napkin-ui")||e.hasAttribute("data-theme"))e.dataset.theme=theme;e.style.setProperty("display","contents","important");if(c.s[0])host.append(gap());host.append(e);if(c.s[1])host.append(gap());host=e}
  const T=document.createElement("template");T.innerHTML=s.html;const b=T.content.firstElementChild;b.removeAttribute("data-src");b.tabIndex=-1;if(b.tagName==="A")b.removeAttribute("href");
  if(o.text){b.textContent=o.text}if(o.inner)b.replaceChildren(...o.inner);
  s.sibs.forEach((t,i)=>host.append(i===s.idx?b:gap(t)));
  const P=(k,v)=>b.style.setProperty(k,v,"important");P("margin","0");P("translate","none");P("transform","none");P("align-self","center");P("inset","auto");P("grid-area","auto");if(getComputedStyle(b).position!=="static")P("position","relative");
  if(s.icon){P("width",s.box[0]+"px");P("height",s.box[1]+"px");P("flex","none")}else{P("width",s.w?s.w+"px":"max-content");P("max-width","100%")}
  if(s.op){P("opacity","1");b.dataset.op=""}for(const[k,v]of Object.entries(o.css||{}))P(k,v);b.dataset.zb="";return h("div",{class:"zs-b","aria-hidden":"true"},top)};
 const hex=c=>{const n=(c.match(/[\d.]+/g)||[]).map(Number);const a=c.startsWith("color(")?n.slice(0,3).map(x=>x*255):n.slice(0,3);if(n[3]===0||c==="transparent")return null;return"#"+a.map(x=>Math.round(x).toString(16).padStart(2,"0")).join("")+(n[3]<1?" at "+Math.round(n[3]*100)+"%":"")};
 const WT={400:"regular",500:"medium",600:"semibold"},FULL=["A4","A5","A6","B3","B5","L12","D3b"];
 const px=v=>Math.round(parseFloat(v)*10)/10;
 const isIcon=e=>e.tagName==="svg"||e.classList.contains("napkin-product-icon")||getComputedStyle(e).maskImage!=="none";
 const facts=(b,c)=>{const s=getComputedStyle(b),B=b.getBoundingClientRect(),f={h:Math.round(B.height),w:Math.round(B.width)};
  const p=["Top","Right","Bottom","Left"].map(k=>px(s["padding"+k]));f.p=p;
  // Measured distances from the button's edges to its text or icon, for the guide lines.
  {const rs=[];const tw=document.createTreeWalker(b,4);while(tw.nextNode())if(tw.currentNode.data.trim()){const g=document.createRange();g.selectNodeContents(tw.currentNode);const q=g.getBoundingClientRect();if(q.width>1&&!tw.currentNode.parentElement.closest("svg"))rs.push(q)}
   for(const e of b.querySelectorAll("*"))if(isIcon(e)){const q=e.getBoundingClientRect();if(q.width&&q.width<60)rs.push(q)}
   if(rs.length)f.in=[Math.min(...rs.map(q=>q.left))-B.left,Math.min(...rs.map(q=>q.top))-B.top,B.right-Math.max(...rs.map(q=>q.right)),B.bottom-Math.max(...rs.map(q=>q.bottom))];/* fonts sit a little off centre in their own box */if(f.in&&Math.abs(f.in[1]-f.in[3])<=3)f.in[1]=f.in[3]=(f.in[1]+f.in[3])/2}
  const r=parseFloat(s.borderTopLeftRadius);f.r=r>=B.height/2-.5?"pill":r?String(px(r)):"none";
  const ra=document.createRange();ra.selectNodeContents(b);const word=b.textContent.trim()&&!c.icon;f.text=word?px(s.fontSize)+" "+(WT[s.fontWeight]||s.fontWeight):null;
  const ks=[...b.querySelectorAll("*")];const ic=ks.find(isIcon);f.ic=ic&&ic.getBoundingClientRect().width<60&&Math.round(ic.getBoundingClientRect().width);if(ic)ic.dataset.zk="";f.fg=hex(getComputedStyle(!word&&ic||b).color);
  const inner=ks.find(e=>{const k=e.getBoundingClientRect();return!isIcon(e)&&k.width>=B.width*.4&&k.height>=B.height*.4&&hex(getComputedStyle(e).backgroundColor)});
  if(inner)inner.dataset.zi="";f.bg=hex(s.backgroundColor)||(inner&&hex(getComputedStyle(inner).backgroundColor));
  f.bd=parseFloat(s.borderTopWidth)&&s.borderTopStyle!=="none"?px(s.borderTopWidth)+" "+hex(s.borderTopColor):null;
  const bs=s.boxShadow==="none"&&inner?getComputedStyle(inner).boxShadow:s.boxShadow;const sh=bs.match(/^(rgba?\([^)]*\)|color\([^)]*\)) (.*)$/);f.sh=sh?sh[2].split(",")[0].replace(/(\d)px/g,"$1").replace(/ 0( inset)?$/,"$1")+", "+hex(sh[1]):null;
  f.full=FULL.includes(c.id);f.fit=!f.full&&!c.icon;
  const os=parseFloat(s.outlineWidth)&&s.outlineStyle!=="none";f.ol=os?px(s.outlineWidth)+" "+hex(s.outlineColor):null;f.op=+s.opacity<1?Math.round(s.opacity*100):null;
  if(sh&&/inset/.test(bs)&&/ (\d{3})px/.test(sh[2])){f.ov=hex(sh[1]);f.sh=null}const g=s.backgroundImage==="none"&&inner?getComputedStyle(inner).backgroundImage:s.backgroundImage;if(g!=="none"&&!/url/.test(g))f.ov??=hex((g.match(/(rgba?|color)\([^)]*\)/)||["transparent"])[0]);return f};
 // Everything visible about a button, to tell whether a state changes it at all.
 const SG=["color","backgroundColor","backgroundImage","boxShadow","opacity","outlineStyle","outlineWidth","outlineColor","borderTopColor","textDecorationLine","filter","visibility","display"];
 const sig=b=>JSON.stringify([b,...b.querySelectorAll("*")].flatMap(e=>["","::before","::after"].map(q=>{const s=getComputedStyle(e,q||null);return q&&s.content==="none"?0:SG.map(k=>k==="color"&&(q||e.children.length&&![...e.childNodes].some(n=>n.nodeType===3&&n.data.trim()))||k==="borderTopColor"&&!parseFloat(s.borderTopWidth)||k==="outlineColor"&&s.outlineStyle==="none"?0:s[k])})));
 const apply=b=>{if(state==="disabled"){if(b.tagName==="BUTTON")b.setAttribute("disabled","");if("op"in b.dataset){b.style.removeProperty("opacity");if(+getComputedStyle(b).opacity===0)b.style.setProperty("opacity","1","important")}}else if(state&&state!=="selected"){b.classList.add("zz-"+state);if(state==="active")b.classList.add("zz-hover")}};
 let map,lines,dims,F,on=null;
 // A button with nothing visible around it gets a faint dashed edge, so its real size and corners can be seen.
 const dash=b=>{b.querySelectorAll(":scope>.zs-dash").forEach(e=>e.remove());const s=getComputedStyle(b),page=getComputedStyle(pop).backgroundColor,a=x=>{const m=x.match(/[\d.]+/g)||[];return x==="transparent"||(m.length>3&&+m[3]===0)};
  const clear=(a(s.backgroundColor)||s.backgroundColor===page)&&s.backgroundImage==="none",edge=["Top","Right","Bottom","Left"].some(k=>parseFloat(s["border"+k+"Width"])&&s["border"+k+"Style"]!=="none"&&!a(s["border"+k+"Color"]))||s.boxShadow!=="none"||(s.outlineStyle!=="none"&&parseFloat(s.outlineWidth)>0);
  if(!clear||edge||+s.opacity===0)return;if(s.position==="static")b.style.setProperty("position","relative","important");b.append(h("span",{class:"zs-dash","aria-hidden":"true"}))};
 const say=f=>["Height "+f.h,"width "+(f.full?"fills its row":f.w),f.text?"text "+f.text:"","padding top "+f.p[0]+", right "+f.p[1]+", bottom "+f.p[2]+", left "+f.p[3],"corner "+f.r,f.bg?"fill "+f.bg:"no fill",f.bd?"border "+f.bd:"",f.sh?"shadow "+f.sh:""].filter(Boolean).join(", ");
 const node=(id,c,o)=>{const alt=state==="selected"&&c.sel&&!(o&&o.after&&!o.own);if(alt)c={...c,...c.sel};const n=h("div",{class:"zs-node"+(id[0]==="f"?" zs-fin":""),tabindex:"0",role:"img","data-id":id});n.append(draw(c,o||{}));if(o&&o.name)n.append(h("span",{class:"zs-name","aria-hidden":"true"},o.name));if(alt)n.dataset.alt="";if(o&&o.u)n.append(o.u);
  n.addEventListener("pointerenter",e=>e.pointerType!=="touch"&&show(id));n.addEventListener("pointerleave",e=>e.pointerType!=="touch"&&hide());n.addEventListener("focus",()=>show(id));n.addEventListener("blur",hide);if(D.cards[id.replace(/^n/,"")]&&!/^[mf]/.test(id)){const c0=id.replace(/^n/,"");n.setAttribute("role","button");n.classList.add("zs-can");n.addEventListener("click",()=>openShot(c0,id));n.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openShot(c0,id)}})}
  else if(/^[mf]/.test(id)){const go=()=>{const k=+id.slice(1),M=id[0]==="m"?D.merges[k]:null;const zb=n.querySelector("[data-zb]");const ex=M&&(M.comp==="ToolbarButton"?{own:1,say:"Built on Button. Each toolbar keeps the size it has today. A note's text formatting is 60 × 52 at every width. Attachments and the summary editor are 54 × 42 above 900px and 60 × 52 at 900px or less."}:M.comp==="GhostDestructiveButton"?{css:{},say:"Built on Button's ghost variant. It turns the label or icon red, for an action that removes something."}:M.comp==="SubtleButton"?{css:{"background-color":"var(--napkin-colour-surface-secondary)",color:"var(--napkin-colour-text-tertiary)"},say:"Built on Button. It sets a lighter fill and grey text, for a button that sits inside a hint or notice."}:M.comp==="RowButton"?{css:{width:"280px","justify-content":"flex-start","text-align":"start"},say:"Built on Button. It fills the width of its container and starts its label at the left."}:M.comp==="LargeButton"?{css:{},say:"Built on Button. It adds the large size, which Button no longer has."}:M.own?{own:1,say:"The recording bar keeps its own width and height with class names, which no size prop gives."}:/2x small$/.test(M.name)&&M.f===1?{css:{"background-color":"var(--napkin-colour-ref-color-neutral-10)",color:"var(--napkin-colour-ref-color-neutral-900)"},say:"It sits on top of pictures, so a class name keeps it white in both modes."}:/, 44$/.test(M.name)?{css:{width:"2.75rem",height:"2.75rem"},cls:"size-(--napkin-size-hit-target-minimum)",say:"The chat send button stays 44px to match the message box beside it. It uses size=\"icon\" and the chat screen sets its width and height."}:null);openTry(id,M?{variant:D.finals[M.f].v,size:M.own?"icon":M.size||"default",shape:M.shape||"pill"}:{variant:D.finals[k].v},ex,zb,M&&M.comp)};n.setAttribute("role","button");n.classList.add("zs-can");n.addEventListener("click",go);n.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})}return n};
 // Clicking a merged or final button opens a tester: the PR's own class names and compiled CSS, one dropdown per prop.
 const PROPS={variant:["default","secondary","tertiary","ghost","destructive","link"],size:["xs","sm","default","icon","icon-sm","icon-xs","icon-2xs"],shape:["pill","rounded"],disabled:["false","true"]};
 const ICON={icon:20,"icon-sm":20,"icon-xs":20,"icon-2xs":16};
 const openTry=(src0,v0,ex,zb,comp)=>{const PR=comp==="SubtleButton"||comp==="GhostDestructiveButton"?{shape:PROPS.shape,disabled:PROPS.disabled}:comp==="LargeButton"||comp==="RowButton"?{variant:PROPS.variant,shape:PROPS.shape,disabled:PROPS.disabled}:comp==="ToolbarButton"?{tsize:["54 × 42","60 × 52"],disabled:PROPS.disabled}:PROPS;hide();pop.zsGo=null;from=src0;const IC=".napkin-product-icon,.napkin-note-icon,svg";
  // What the clicked button holds: its own icon or label, drawn again in the tester.
  const cs=zb?getComputedStyle(zb):null,zi=zb&&zb.querySelector(IC),zt=zb?zb.textContent.trim():"",ls=cs&&parseFloat(cs.letterSpacing)?(parseFloat(cs.letterSpacing)/parseFloat(cs.fontSize))+"em":"",zw=zi?zi.getBoundingClientRect().width:0,own=ex&&ex.own&&cs?Object.fromEntries(["background-color","background-image","color","border-top-left-radius","border-top-right-radius","border-bottom-left-radius","border-bottom-right-radius","box-shadow","width","height","padding-left","padding-right","font-size","font-weight"].map(k=>[k,k==="width"?zb.getBoundingClientRect().width+"px":k==="height"?zb.getBoundingClientRect().height+"px":cs.getPropertyValue(k)])):null;
  const icon=n=>{if(!zi)return null;const e=zi.cloneNode(true),s=getComputedStyle(zi);for(const k of["transform","rotate","scale"])if(s[k]&&s[k]!=="none")e.style[k]=s[k];const w=own||n===true?zw:n;e.style.width=e.style.height=w+"px";e.style.flex="none";return e};
  if(zb&&!zt&&zi&&!v0.size)v0={...v0,size:"icon"};const v0s=JSON.stringify({variant:"default",size:"default",shape:"pill",...v0});const v={variant:"default",size:"default",shape:"pill",disabled:"false",...v0},stage=h("div",{class:"zs-try"}),code=h("p",{class:"zs-use"}),why=h("p",{class:"zs-why"}),sel={};
  const paint=()=>{const b=h("button",{type:"button","data-slot":"button",class:D.bv[(comp==="GhostDestructiveButton"?"ghost-destructive":v.variant)+"|"+v.size+"|"+v.shape]});if(v.disabled==="true"){b.disabled=true;b.dataset.disabled=""}
   const orig=JSON.stringify({variant:v.variant,size:v.size,shape:v.shape})===v0s,keep=ex&&orig;if(keep||comp&&ex)for(const[k,x]of Object.entries(own||ex.css))b.style.setProperty(k,x);const n=ICON[v.size];
   if(n){b.setAttribute("aria-label",zt||"Add");const i=icon(orig&&zw?true:n);if(i)b.append(i);else{const g=sv("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":1.5,"stroke-linecap":"round","aria-hidden":"true"});g.append(sv("path",{d:"M12 5v14M5 12h14"}));b.append(g)}}
   else if(zb&&zt&&!(own&&keep)){for(const k of zb.childNodes){if(k.nodeType===1&&k.matches(".zs-dash"))continue;if(k.nodeType===1&&k.matches(IC)){b.append(icon(orig&&zw?true:16))}else b.append(k.cloneNode(true))}}
   else if(zb&&zt){b.append(...[...zb.childNodes].filter(k=>!(k.nodeType===1&&k.matches(".zs-dash"))).map(k=>k.cloneNode(true)))}
   else{const i=icon(16);if(i)b.append(i);b.append("Button")}
   if(ls)b.style.letterSpacing=ls;if(comp==="ToolbarButton"&&v.tsize==="60 × 52"){b.style.setProperty("width","60px");b.style.setProperty("height","52px")}const w=h("div",{class:"napkin-ui","data-theme":theme});w.append(b);stage.replaceChildren(w);dash(b);
   // A component's tester shows the Button it is built from above it, with an arrow down to the component.
   if(comp){const pb=b.cloneNode(true);pb.querySelectorAll(".zs-dash").forEach(e=>e.remove());pb.removeAttribute("style");if(ls)pb.style.letterSpacing=ls;pb.className=D.bv[v.variant+"|"+(comp==="SubtleButton"?v.size:n?"icon":"default")+"|"+v.shape];const i=pb.querySelector(IC);if(i&&n)i.style.width=i.style.height=n+"px";pb.tabIndex=-1;
    const ar=sv("svg",{class:"zs-arrow",width:6,height:44,viewBox:"0 0 6 44","aria-hidden":"true"});ar.append(sv("path",{d:"M3 0V41"}),sv("circle",{cx:3,cy:41.5,r:2.5}));w.prepend(pb,ar);dash(pb);stage.classList.add("zs-stack")}
   code.textContent="<Button"+(v.variant==="default"?"":` variant="${v.variant}"`)+(v.size==="default"?"":` size="${v.size}"`)+(v.shape==="pill"||v.variant==="link"?"":` shape="${v.shape}"`)+(keep?` className="${ex.cls}"`:"")+(v.disabled==="true"?" disabled":"")+(n?' aria-label="Add"':"")+">";
   const link=v.variant==="link";if(sel.shape){sel.shape.disabled=link;sel.shape.parentElement.classList.toggle("off",link)}
   why.textContent=[ex&&(keep||comp)&&ex.say,ex&&!keep&&!comp&&"The props now set its look, so its own class names are dropped.",link&&"A link has no shape, so shape is ignored.",link&&n&&"A link also drops the side padding.",n&&"Icon sizes need an aria-label."].filter(Boolean).join(" ")};
  const row=h("div",{class:"zs-props"});for(const[k,os]of Object.entries(PR)){const e=h("select",{});for(const o of os){const x=h("option",{value:o},o);if(o===v[k])x.selected=true;e.append(x)}e.addEventListener("change",()=>{v[k]=e.value;paint()});sel[k]=e;row.append(h("label",{},"["+(k==="tsize"?"size":k)+"]",e))}
  pop.replaceChildren(stage,row,...(comp?[h("p",{class:"zs-cname"},h("code",{},comp))]:[]),why);paint();pop.setAttribute("aria-label","Try the Button's props. Press Escape to close.");pop.showModal();(sel.variant||sel.tsize||sel.shape).focus()};
 // Clicking an original opens its two screenshots from the running web app, in the theme the map is showing.
 let from=null;
 const pop=h("dialog",{class:"zs-shot"});pop.addEventListener("click",e=>{if(e.target===pop)pop.close()});pop.addEventListener("close",()=>{const n=from&&at(from);from=null;if(n){n.focus({preventScroll:true});hide()}});
 const openShot=(id,src0)=>{hide();from=src0;const s=D.shots[id]||{};
  // One entry per place the button was photographed; the first is the one drawn on the map.
  const locs=[{k:"",name:s.name,at:s.at},...(s.more||[])];let cur=0,mv=false;
  const pic=(k,t,L)=>{const nm=mv?`${id}@clip-${k}-light`:`${id}${L.k?"~"+L.k:""}-${k}-${theme}`;return h("figure",{},h("figcaption",{},t),h("img",{src:`shots/${nm}.webp`,alt:`${t.slice(1,-1)}: ${L.name||D.cards[id].title}, ${L.at||"the app"}, ${theme} theme`,width:560,height:340}))};
  const play=s.clip?h("button",{type:"button",class:"zs-play","aria-pressed":"false"},h("b",{},"Motion")):null;const two=h("div",{class:"zs-two"}),bar=h("div",{class:"zs-locs",role:"group","aria-label":"Places this button appears"});
  const show=i=>{if(i!==cur)mv=false;cur=(i+locs.length)%locs.length;if(play){play.hidden=cur!==0;play.setAttribute("aria-pressed",String(mv))}const L=locs[cur];two.replaceChildren(pic("before","[Before]",L),pic("after","[After]",L));[...bar.querySelectorAll("button:not(.zs-play)")].forEach((b,j)=>b.setAttribute("aria-pressed",j===cur?"true":"false"));
};
  if(locs.length>1){locs.forEach((L,i)=>{const b=h("button",{type:"button"},h("b",{},L.name||"Place "+(i+1)),h("small",{"aria-hidden":"true"},"["+(i+1)+"]"));b.title=L.at||"";b.setAttribute("aria-keyshortcuts",String(i+1));b.addEventListener("click",()=>show(i));bar.append(b)});
   bar.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();show(cur+(e.key==="ArrowRight"?1:-1));bar.querySelectorAll("button")[cur].focus()}})}
  if(play){play.addEventListener("click",()=>{mv=!mv;show(cur)});bar.append(play)}if(s.ok){pop.replaceChildren(...(locs.length>1||play?[bar]:[]),two);pop.zsGo=locs.length>1?i=>{if(i<locs.length)show(i)}:null;show(0)}else pop.replaceChildren(h("p",{},s.why||"Not taken yet."));
  pop.append(table(id));pop.setAttribute("aria-label",id+" "+D.cards[id].title+", before and after. Press Escape to close.");pop.showModal()};
 const home=id=>D.merges.find(m=>m.from.includes(id));
 // The original's own label or icon inside the new button.
 const after=id=>{const m=home(id),c=D.cards[id];if(m.own)return node("n"+id,c,{after:1,own:1});const T=document.createElement("template");T.innerHTML=(id==="F16"?D.cards.F15:c).html;/* F16 draws its cross in CSS, so borrow the same cross from F15 */const e=T.content.firstElementChild,ic=m.icon&&e.querySelector(".napkin-product-icon,.napkin-note-icon,svg");if(ic&&m.size==="icon-2xs")ic.dataset.iconSize="small";
  return node("n"+id,bc(m),{after:1,inner:ic?[ic]:[...e.childNodes],css:{...m.css,...(m.icon?{}:{gap:"var(--napkin-space-2)"}),...(m.comp==="RowButton"&&c.w?{width:c.w+"px"}:{})}})};
 const at=id=>map.querySelector('[data-id="'+id+'"]');
 const rel=e=>{const r=e.getBoundingClientRect(),m=map.getBoundingClientRect();return{l:r.left-m.left,t:r.top-m.top,r:r.right-m.left,b:r.bottom-m.top,w:r.width,h:r.height,cx:(r.left+r.right)/2-m.left,cy:(r.top+r.bottom)/2-m.top}};
 function render(){map&&map.remove();on=null;F={};R.dataset.view=theme;lines=sv("svg",{class:"zs-lines","aria-hidden":"true"});map=h("main",{class:"zs-map"},lines,h("div",{class:"zs-heads","aria-hidden":"true"},...["After","Before","Merged","Primitive"].map(t=>h("span",{},h("i",{},t)))));sc.append(map);
  // A merge that is a component built on Button carries its name, and its second size where it has one.
  const mn=k=>{const m=D.merges[k],u=m.comp?h("div",{class:"zs-comp","aria-hidden":"true"},h("small",{},"[Component]"),h("code",{},m.comp)):null,n=node("m"+k,bc(m),{text:m.icon?null:m.name,name:m.icon&&!m.comp?m.name:null,css:m.css,u});
   if(m.also){const two=h("div",{class:"zs-also","aria-hidden":"true"},draw({...bc(m),box:m.also}));two.querySelectorAll("[data-zb]").forEach(b=>{b.removeAttribute("data-zb");b.dataset.zb2="";if(state)apply(b)});n.append(two)}return n};
  D.finals.forEach((f,i)=>{const m=D.merges[f.ms[0]],u=f.add?h("div",{class:"zs-u","aria-hidden":"true"},h("b",{},"Not in shadcn")):null;
   map.append(h("div",{class:"zs-f"},h("div",{},...f.ms.map(k=>h("div",{class:"zs-g"},h("div",{class:"zs-col"},...D.merges[k].from.map(x=>h("div",{class:"zs-pair"},after(x),node(x,D.cards[x])))),h("div",{class:"zs-col"},mn(k))))),node("f"+i,bc(m),{text:m.icon?null:f.name,name:m.icon?f.name:null,css:m.css,u})))});
  // A card with a second size shows it beside the first, in the order its tag names them.
  for(const x of D.alone){const k=D.cards[x],two=k.also?h("div",{class:"zs-also","aria-hidden":"true"},draw({...k,box:k.also})):null;if(two&&state)two.querySelectorAll("[data-zb]").forEach(apply);map.append(h("div",{class:"zs-g zs-out"},h("div",{class:"zs-col"+(two?" zs-row":"")},node(x,k),...(two?[two]:[])),h("span",{class:"zs-tag"},k.tag)))}
  // Some icons are turned by the original button's own rules, such as the send arrow.
  if(state)map.querySelectorAll("[data-zx]").forEach(apply);
  const turn=(from,to)=>{const k=".napkin-product-icon,.napkin-note-icon,svg",a=at(from).querySelector("[data-zb]").querySelector(k),b=at(to).querySelector("[data-zb]").querySelector(k);if(!a||!b)return;const s=getComputedStyle(a);for(const p of["rotate","transform"])if(s[p]!=="none")b.style.setProperty(p,s[p],"important")};
  D.merges.forEach((m,i)=>{for(const x of m.from)turn(x,"n"+x);if(m.icon)turn(m.from[0],"m"+i)});
  let has=0;
  for(const n of map.querySelectorAll(".zs-node")){const id=n.dataset.id,aft=id[0]==="n",m=aft?home(id.slice(1)):id[0]==="m"?D.merges[id.slice(1)]:id[0]==="f"&&D.merges[D.finals[id.slice(1)].ms[0]],c=m?{icon:bc(m).icon,id:aft?id.slice(1):""}:D.cards[id],b=n.querySelector("[data-zb]");
   if(state){const s0=sig(b);apply(b);const no=!("alt"in n.dataset)&&sig(b)===s0;n.classList.toggle("no",no);if(!no&&!m)has++;if(state==="selected"?!no:no)n.append(h("span",{class:"zs-ns","aria-hidden":"true"},no?"no style":"selected"))}
   F[id]=facts(b,c);n.setAttribute("aria-label",(id[0]==="f"?D.finals[id.slice(1)].name+" variant, sizes "+[...new Set(D.finals[id.slice(1)].ms.map(k=>D.merges[k].size).filter(Boolean))].join(", ")+(D.finals[id.slice(1)].ms.some(k=>D.merges[k].shape)?", shapes pill and rounded":""):aft?id.slice(1)+" after, "+use(D.finals[m.f].v,m.size,m.shape):m?m.name+", merges "+m.from.join(", "):id+", "+c.title+", "+c.where)+". "+say(F[id])+(n.classList.contains("no")?". No style for this state":""))}
  note.textContent=state?has+" of "+Object.keys(D.cards).length+" have a "+{hover:"hover",active:"pressed","focus-visible":"focus",selected:"selected",disabled:"disabled"}[state]+" style":"";
  map.querySelectorAll("[data-zb],[data-zb2]").forEach(dash);wire()}
 const use=(v,s,p)=>"<Button"+(v==="default"?"":` variant="${v}"`)+(s&&s!=="default"?` size="${s}"`:"")+(p?` shape="${p}"`:"")+">";
 function wire(){lines.replaceChildren();map.querySelectorAll(".zs-idl").forEach(e=>e.remove());const link=(a,b,col,x2,ya,yb)=>{const x1=a[1],xs=Math.min(Math.max(col,x1),x2-24),k=(x2-xs)/2,g=sv("g",{"data-a":a[0],"data-b":b});g.append(sv("path",{d:`M${x1} ${ya}H${xs}C${xs+k} ${ya} ${x2-k} ${yb} ${x2} ${yb}`}),sv("circle",{cx:x1,cy:ya,r:2.5}),sv("circle",{cx:x2,cy:yb,r:2.5}));lines.append(g)};
  const z=id=>rel(at(id).querySelector("[data-zb]")),right=id=>z(id).r+10;
  D.merges.forEach((m,i)=>{const M=z("m"+i),S=m.from.map(x=>z(x)),col=Math.max(...S.map(s=>s.r))+10;m.from.forEach((id,j)=>link([id,S[j].r+10],"m"+i,col,M.l-10,S[j].cy,M.cy))});
  D.finals.forEach((f,i)=>{const T=z("f"+i),col=Math.max(...f.ms.map(k=>right("m"+k)));f.ms.forEach(k=>link(["m"+k,right("m"+k)],"f"+i,col,T.l-10,z("m"+k).cy,T.cy));
   // Out past the right edge at each row's height, then back in on the left to the new button.
   const W=map.clientWidth,x1=T.r+10,x=right("f"+i),bend=Math.max(x,T.l+158);for(const id of f.ms.flatMap(k=>D.merges[k].from)){const N=z("n"+id),k=(W-bend)*.62,g=sv("g",{"data-a":"f"+i,"data-b":"n"+id});g.append(sv("path",{d:`M${x} ${T.cy}H${bend}C${bend+k} ${T.cy} ${W-k} ${N.cy} ${W} ${N.cy}M0 ${N.cy}H${N.l-10}`}),sv("circle",{cx:x,cy:T.cy,r:2.5}),sv("circle",{cx:N.l-10,cy:N.cy,r:2.5}));lines.append(g);{const e=h("span",{class:"zs-id zs-idl","aria-hidden":"true"},id);e.style.top=N.cy-20+"px";e.style.left=Math.max(4,Math.min(40,N.l-48))+"px";map.append(e)}}})
  // Buttons that stay outside Button get the same lead-in line and number, and no line onwards.
  for(const id of D.alone){const N=z(id),g=sv("g",{"data-a":id,"data-b":id});g.append(sv("path",{d:`M0 ${N.cy}H${N.l-10}`}),sv("circle",{cx:N.l-10,cy:N.cy,r:2.5}));lines.append(g);const e=h("span",{class:"zs-id zs-idl","aria-hidden":"true"},id);e.style.top=N.cy-20+"px";e.style.left="40px";map.append(e)}}
 function hide(){on=null;map.querySelectorAll(".on").forEach(e=>e.classList.remove("on"));map.querySelectorAll(".zs-dim").forEach(e=>e.remove())}
 const short=t=>t.replace("--napkin-","").replace(/^colour-/,"");
 // [text, kind]: t token, l written as a number, u browser default, a automatic, z zero
 const src=(id,k)=>{const s=state&&(D.tok[state]||{})[id];return s&&k in s?s[k]:((D.tok[""]||{})[id]||{})[k]};
 const val=x=>x?x[1]==="t"?h("code",{},x[0].map(short).join(" + ")):x[1]==="u"?h("em",{class:"q"},"browser default"):x[1]==="p"?h("em",{class:"q"},"set by its container"):x[1]==="d"?h("em",{class:"q"},"inherited default"):h("em",{class:"x"},"hardcoded"):"";
 function row(k,...v){return h("div",{class:"zs-r"},h("span",{},k),h("div",{},...v.filter(Boolean)))}
 const colour=(hx,s)=>{if(!hx)return[h("em",{class:"q"},"none")];const w=h("i",{class:"zs-sw"});w.style.setProperty("--c",hx.replace(/ at (\d+)%/,(_, p)=>Math.round(p*2.55).toString(16).padStart(2,"0")));return[w,val(s),h("small",{},hx.replace(" at "," · "))]};
 const num=(n,s)=>[h("b",{},String(n)),n===0||n==="0"||n==="none"||!s?null:val(s)];
 // One row per property, today beside after. Rows that change are darker.
 function table(id){const n="n"+id,ids=at(n)?[id,n]:[id],cell={
   Fill:x=>colour(F[x].bg,src(x,"fill")),
   Text:x=>F[x].text?colour(F[x].fg,src(x,"fg")):null,Icon:x=>F[x].text?null:colour(F[x].fg,src(x,"fg")),
   Border:x=>F[x].bd?colour(F[x].bd.split(" ").slice(1).join(" "),src(x,"bd")):null,
   Shadow:x=>F[x].sh?[val(src(x,"sh")),h("small",{},F[x].sh)]:null,
   "Text size":x=>F[x].text?num(F[x].text.split(" ")[0],src(x,"fs")):null,Weight:x=>F[x].text?num(F[x].text.split(" ").slice(1).join(" "),src(x,"fw")):null,
   Height:x=>num(F[x].h,src(x,"h")),Width:x=>F[x].full?[h("em",{class:"q"},"fills its row")]:F[x].text?[h("b",{},String(F[x].w)),h("small",{},"from its content")]:num(F[x].w,src(x,"w")),
   Padding:x=>num(F[x].p[3]===F[x].p[1]?F[x].p[3]:F[x].p[3]+" left, "+F[x].p[1]+" right",src(x,"px")),Corner:x=>num(F[x].r,src(x,"r")),Motion:x=>{const m=(D.shots[id]||{}).mo;return m?[h("b",{},m[x===id?0:1])]:null}};
  const T=h("div",{class:"zs-t",role:"table"});if(!(D.shots[id]||{}).ok&&ids.length>1)T.append(h("div",{role:"row",class:"hd"},h("span",{}),h("div",{role:"columnheader"},"[Before]"),h("div",{role:"columnheader"},"[After]")));
  for(const[k,f]of Object.entries(cell)){const v=ids.map(f);if(v.every(x=>!x))continue;const t=v.map(x=>(x||[]).filter(Boolean).map(e=>e.textContent).join());T.append(h("div",{role:"row",class:ids.length>1&&t[0]!==t[1]?"df":""},h("span",{role:"rowheader"},k),...v.map(x=>h("div",{role:"cell"},...(x||[h("em",{class:"q"},"none")]).filter(Boolean)))))}
  return T}
 // Measurements in the style of a design tool's inspect view: a bracket for height, tinted side padding, small value chips.
 // Values that differ between before and after are drawn in the accent colour; equal ones stay grey.
 function guides(id,other){const f=F[id],o=F[other]||f,b=at(id).querySelector("[data-zb]"),B=rel(b),g=sv("g"),R=Math.round,sq=!f.text&&Math.abs(f.w-f.h)<=2;dims.append(g);
  const pad=f.in&&!sq&&!f.full?[R(f.in[0]),R(f.in[2])]:null,op=o.in?[R(o.in[0]),R(o.in[2])]:[];
  const ln=(x1,y1,x2,y2,ch)=>g.append(sv("line",{x1,y1,x2,y2,class:ch?"ch":""}));
  // chip: a rounded label; a is where (x,y) sits on it: m middle, s start, e end
  const chip=(x,y,t,ch,a)=>{const e=sv("text",{x:0,y});e.textContent=t;const r=sv("rect",{class:"chip"+(ch?" ch":""),y:y-8,height:16,rx:4});g.append(r,e);if(ch)e.setAttribute("class","ch");const w=Math.max(18,e.getComputedTextLength()+9),l=a==="s"?x:a==="e"?x-w:x-w/2;r.setAttribute("x",l);r.setAttribute("width",w);e.setAttribute("x",l+w/2);return w};
  // Height: a bracket on the side facing the other column, its value sitting on the bracket so the two columns can sit close.
  {const sd=id[0]==="n"||!home(id)?1:-1,x=(sd>0?B.r:B.l)+sd*14,ch=sq?f.h!==o.h||f.w!==o.w:f.h!==o.h;ln(x,B.t+.5,x,B.b-.5,ch);ln(x-3,B.t+.5,x+3,B.t+.5,ch);ln(x-3,B.b-.5,x+3,B.b-.5,ch);chip(x,B.cy,f.h,ch,"m")}
  if(pad&&pad[0]>1&&pad[1]>1){const s=getComputedStyle(b),cp=sv("clipPath",{id:"zc"+id}),rx=Math.min(parseFloat(s.borderTopLeftRadius)||0,B.h/2);cp.append(sv("rect",{x:B.l,y:B.t,width:B.w,height:B.h,rx}));g.append(cp);g.style.setProperty("--in",s.color);
   const xs=[B.l+f.in[0]/2,B.r-f.in[2]/2];if(xs[1]-xs[0]<26){xs[0]=B.cx-13;xs[1]=B.cx+13}
   [[B.l,f.in[0]],[B.r-f.in[2],f.in[2]]].forEach(([x,w],i)=>{const ch=pad[i]!==op[i];g.append(sv("rect",{class:"pad"+(ch?" ch":""),x,y:B.t,width:w,height:B.h,"clip-path":`url(#zc${id})`}));chip(xs[i],B.t-13,pad[i],ch,"m")})}
  // Type and icon sizes as one quiet line underneath.
  {const e=sv("text",{class:"cap",x:B.cx,y:B.b+15,"text-anchor":"middle"}),part=(k,v,ch)=>{if(e.childNodes.length)e.append(" · ");e.append(k+" ");const t=sv("tspan",{class:ch?"ch":"v"});t.textContent=v;e.append(t)};
   /* icon-only but not square: width matters too */if(!f.text&&!sq&&!f.full)part("Width",f.w,f.w!==o.w);const ts=f.text&&f.text.split(" ")[0];if(ts)part("Text",ts,ts!==(o.text||"").split(" ")[0]);if(f.ic)part("Icon",f.ic,f.ic!==o.ic);if(f.full){if(e.childNodes.length)e.append(" · ");e.append("Full width")}if(e.childNodes.length)g.append(e)}}
 function show(id){hide();on=id;const o0=id.replace(/^n/,""),k=id[0],isM=k==="m",isF=k==="f",pair=!isM&&!isF;
  const ms=isF?D.finals[id.slice(1)].ms:isM?[+id.slice(1)]:D.merges.flatMap((m,i)=>m.from.includes(o0)?[i]:[]),lit=new Set([id]);if(pair&&home(o0))lit.add(o0).add("n"+o0);for(const i of ms){lit.add("m"+i).add("f"+D.merges[i].f);if(!pair)D.merges[i].from.forEach(x=>lit.add(x).add("n"+x))}
  for(const x of lit)at(x).classList.add("on");for(const g of lines.children)if(lit.has(g.dataset.a)&&lit.has(g.dataset.b))g.classList.add("on");
  dims=sv("svg",{class:"zs-dim","aria-hidden":"true"});map.append(dims);if(pair){if(home(o0)){guides(o0,"n"+o0);guides("n"+o0,o0)}else guides(id)}}
 const thumbs=[],seg=(name,label,opts,on,keys)=>{const th=h("span",{class:"zs-th","aria-hidden":"true"}),f=h("fieldset",{},h("legend",{class:"zs-sr"},label),th);/* the pill slides to the checked option */const put=()=>{const l=f.querySelector("label:has(:checked)");th.style.left=l.offsetLeft+"px";th.style.width=l.offsetWidth+"px"};thumbs.push(put);f.addEventListener("change",put);opts.forEach(([v,t],i)=>{const r=h("input",{type:"radio",name,value:v});r.checked=!i;r.addEventListener("change",()=>on(v));const l=h("label",{},r,t);if(keys){r.setAttribute("aria-keyshortcuts",String(i+1));l.append(h("small",{"aria-hidden":"true"},"["+(i+1)+"]"))}f.append(l)});return f};
 const note=h("p",{role:"status",class:"zs-sr"}),sc=h("div",{class:"zs-sc"});
 const states=seg("zst","State",[["","Default"],["hover","Hover"],["active","Pressed"],["focus-visible","Focus"],["selected","Selected"],["disabled","Disabled"]],v=>{state=v;render()},true);
 R.append(h("h1",{class:"zs-sr"},"Button merge map"),sc,h("div",{class:"zs-fade","aria-hidden":"true"}),h("div",{class:"zs-top zs-bot"},note,states),pop);render();
 // Lamp theme toggle, built once so its transition survives a redraw.
 {const b=h("button",{class:"zl",type:"button","aria-pressed":"false","aria-label":"Dark mode","aria-keyshortcuts":"7"}),i=sv("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"});
  i.append(sv("path",{class:"zl-beam",d:"M4.2 11.5H9.5L8 21.2H1.1Z"}),sv("path",{class:"zl-beam",d:"M14.5 11.5H19.8L22.9 21.2H16Z"}),sv("path",{class:"zl-lamp",d:"M6.2 2.5H17.8A4.7 4.7 0 0 1 22.5 7.2V9.4A1 1 0 0 1 21.5 10.4H13.4V16.6C13.4 18.3 14.2 19.2 15.5 19.6V21.2H8.5V19.6C9.8 19.2 10.6 18.3 10.6 16.6V10.4H2.5A1 1 0 0 1 1.5 9.4V7.2A4.7 4.7 0 0 1 6.2 2.5Z"}));b.append(i,h("small",{"aria-hidden":"true"},"[7]"));
  const set=on=>b.setAttribute("aria-pressed",on);set(theme==="dark");
  b.addEventListener("click",()=>{const on=b.getAttribute("aria-pressed")!=="true";set(on);b.toggleAttribute("data-lit",on);if(b.matches(":hover"))b.setAttribute("data-held","");theme=on?"dark":"light";render()});
  b.addEventListener("pointerleave",()=>b.removeAttribute("data-held"));b.addEventListener("animationend",()=>b.removeAttribute("data-lit"));
  R.querySelector(".zs-bot").append(b)}

 const place=()=>thumbs.forEach(f=>f());place();document.fonts.ready.then(()=>{render();place()});addEventListener("resize",place);let z;addEventListener("resize",()=>{clearTimeout(z);z=setTimeout(()=>{hide();wire()},60)});
 addEventListener("keydown",e=>{if(e.key==="Escape")hide();/* in the screenshot view, numbers switch the place */if(pop.open&&pop.zsGo&&/^[1-9]$/.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!/^(SELECT|INPUT)$/.test(e.target.tagName)){e.preventDefault();pop.zsGo(e.key-1)}/* 7 switches light and dark */if(e.key==="7"&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!pop.open&&!/^(SELECT|INPUT|TEXTAREA)$/.test(e.target.tagName)){e.preventDefault();R.querySelector(".zl").click()}/* 1 to 6 switch the state */if(/^[1-6]$/.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!pop.open){const r=states.querySelectorAll("input")[e.key-1];if(!r.checked){r.checked=true;r.dispatchEvent(new Event("change",{bubbles:true}))}}});document.addEventListener("click",e=>{if(e.target.closest(".zs-map"))e.preventDefault()},true);
})()
