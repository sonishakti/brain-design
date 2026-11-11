/* Sample data for the explorations viewer. Copy to data.js and replace everything.
   Three concepts, two screens, light and dark, and a drawn baseline for Compare. */
document.head.insertAdjacentHTML('beforeend',`<style>
.demo{--bg:#f7f6f2;--ink:#1d1c1a;--mute:#6f6c66;--soft:#1d1c1a14;--hi:#2f6f5e;width:1440px;height:900px;display:grid;background:var(--bg);color:var(--ink);font:15px/1.4 Georgia,"Times New Roman",serif}
.demo.dark{--bg:#151514;--ink:#eceae4;--mute:#9b9891;--soft:#eceae41f;--hi:#7fc7b2}
.demo.side{grid-template-columns:240px 1fr}.demo.rail{grid-template-columns:72px 1fr}.demo.top{grid-template-rows:64px 1fr}
.demo nav{display:flex;gap:10px;padding:20px;border:0 solid var(--soft)}
.demo.side nav,.demo.rail nav{flex-direction:column;border-right-width:1px}.demo.top nav{align-items:center;border-bottom-width:1px}
.demo nav b{font-size:18px;margin:0 24px 12px 0}.demo.rail nav b{font-size:0}.demo.rail nav b::before{content:"";display:block;width:32px;height:32px;border-radius:50%;background:var(--hi)}
.demo nav i{height:12px;width:120px;border-radius:6px;background:var(--soft)}.demo.rail nav i{width:32px;height:32px}
.demo main{padding:40px 56px;display:grid;grid-template-rows:auto auto 1fr;gap:28px;min-width:0}
.demo h1{margin:0;font-size:40px;font-weight:400;letter-spacing:-.01em}.demo h1 small{display:block;font-size:14px;color:var(--mute)}
.demo .row{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.demo .tile{padding:20px;border-radius:var(--r);border:1px solid var(--soft)}.demo.fill .tile{border-color:transparent;background:var(--soft)}
.demo .tile u{display:block;text-decoration:none;font-size:13px;color:var(--mute)}.demo .tile s{text-decoration:none;font:500 34px/1.2 ui-monospace,Menlo,monospace}
.demo .list{border-radius:var(--r);border:1px solid var(--soft);padding:8px 20px;overflow:hidden}.demo.fill .list{border-color:transparent;background:var(--soft)}
.demo .list p{display:flex;justify-content:space-between;margin:0;padding:14px 0;border-bottom:1px solid var(--soft)}.demo .list p span{color:var(--mute)}
.demo.was .tile,.demo.was .list{border-style:dashed}
</style>`);
const DEMO_ROWS=[['Invoice 1042','Paid'],['Invoice 1041','Due in 3 days'],['Invoice 1040','Paid'],['Invoice 1039','Overdue'],['Invoice 1038','Paid']];
const demo=(cls,r,screen,dark)=>`<div class="demo ${cls}${dark?' dark':''}" style="--r:${r}px">
 <nav><b>Ledger</b><i></i><i></i><i></i><i></i></nav>
 <main><h1>${screen.id==='home'?'Good morning':'Invoice 1041'}<small>${screen.name}</small></h1>
 <div class="row">${[['Open','12'],['Due this week','4'],['Overdue','1']].map(([l,n])=>`<div class="tile"><u>${l}</u><s>${n}</s></div>`).join('')}</div>
 <div class="list">${DEMO_ROWS.map(([a,b])=>`<p>${a}<span>${b}</span></p>`).join('')}</div></main></div>`;

window.EXPLORE={
 title:'Sample explorations',key:'sample-r1',size:[1440,900],
 groups:[{id:'kept',name:'Earlier picks'},{id:'new',name:'New'}],
 concepts:[
  {id:'plain',name:'Plain',group:'kept',lede:'Top navigation, hairline boxes, square corners.',meta:[['After','Print'],['Nav','Top']],cls:'top',r:0},
  {id:'cards',name:'Cards',group:'new',lede:'A sidebar and soft filled cards.',meta:[['After','Dashboards'],['Nav','Sidebar']],cls:'side fill',r:16},
  {id:'rail',name:'Rail',group:'new',lede:'An icon rail gives the page the width.',meta:[['After','Tools'],['Nav','Icon rail']],cls:'rail',r:8}],
 screens:[{id:'home',name:'Home page',short:'Home'},{id:'detail',name:'Invoice detail',short:'Detail'}],
 render:(c,s,dark)=>demo(c.cls,c.r,s,dark),
 baseline:{name:'Current build',render:(s,dark)=>demo('side was',4,s,dark)}
};
