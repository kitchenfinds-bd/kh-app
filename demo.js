// Demo mode: open any page with ?demo=1 -> nothing is sent to Firebase, everything lives only in this browser. ?demo=0 leaves demo mode.
(function(){
 var q=new URLSearchParams(location.search),F='khdemo';
 if(q.get('demo')==='1')localStorage.setItem(F,'1');
 if(q.get('demo')==='0')localStorage.removeItem(F);
 if(localStorage.getItem(F)!=='1')return;
 window.FIREBASE_CONFIG=null;
 var RX=/^(orders|fdispatch|dispatch|need|prod|counts|rphotos|staff|warehouse|config)\//;
 function wipe(){Object.keys(localStorage).filter(function(k){return RX.test(k)}).forEach(function(k){localStorage.removeItem(k)})}
 async function seed(){
  var IT=await (await fetch('items.json',{cache:'no-store'})).json(),K=function(n){return encodeURIComponent(n).replace(/\./g,'%2E')};
  var d=new Date(Date.now()+3*3600e3),t=d.toISOString().slice(0,10),y=new Date(Date.now()+3*3600e3-864e5).toISOString().slice(0,10);
  var items=IT.sale.filter(function(n){return IT.groups[n]=='مقليات'}).slice(0,5);
  Object.keys(IT.shops).forEach(function(s){
   var o={},f={},w={};items.forEach(function(n,i){var q=3+i;o[K(n)]={n:n,q:q,u:'box'};var sent=i==1?q-1:q;f[K(n)]={n:n,q:sent,adds:[{q:sent,t:Date.now()}]};if(i==1)w[K(n)]={r:'no_raw'}});
   localStorage.setItem('orders/'+y+'_'+s,JSON.stringify({shop:s,items:o}));
   localStorage.setItem('fdispatch/'+t+'_'+s,JSON.stringify({items:f,why:w,closed:true}));
  });
  localStorage.setItem('staff/safa',JSON.stringify({people:[{id:'a',n:'ريان',role:'sup',tm:'',to:''},{id:'b',n:'علي',role:'st',tm:'10:30',to:'22:30'}],log:[]}));
  location.reload()}
 window.__demoReset=function(){wipe();localStorage.removeItem('khdemo_seeded');seed()};window.__demoSeed=seed;
 if(!localStorage.getItem('khdemo_seeded')){localStorage.setItem('khdemo_seeded','1');wipe();seed()}
 document.addEventListener('DOMContentLoaded',function(){
  var b=document.createElement('div');b.dir='ltr';b.style.cssText='position:sticky;top:0;z-index:99;background:#e8602c;color:#fff;font:600 14px system-ui;padding:6px 10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap';
  b.innerHTML='<span style="flex:1">DEMO — nothing is saved to the real system</span><button style="font-size:13px;padding:4px 8px;border:0;border-radius:8px" onclick="__demoSeed()">Sample data</button><button style="font-size:13px;padding:4px 8px;border:0;border-radius:8px" onclick="__demoReset()">Reset</button><button style="font-size:13px;padding:4px 8px;border:0;border-radius:8px" onclick="localStorage.removeItem(\'khdemo\');location.href=location.pathname+location.search.replace(/[?&]demo=1/,\'\')">Exit</button>';
  document.body.insertBefore(b,document.body.firstChild)})
})();
