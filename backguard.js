// Back button guard: one Back shows a message, a second Back within 3 s leaves the app.
(function(){
 var warned=0,t;
 function toast(){var d=document.getElementById('bgmsg');if(!d){d=document.createElement('div');d.id='bgmsg';d.style.cssText='position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:#2b2420;color:#fff;padding:12px 18px;border-radius:14px;font:600 17px system-ui;z-index:999;text-align:center;direction:rtl';d.innerHTML='اضغط رجوع مرة أخرى للخروج<br><span style="font-weight:400;font-size:14px">Press back again to exit</span>';document.body.appendChild(d)}d.style.display='block';clearTimeout(t);t=setTimeout(function(){d.style.display='none';warned=0},3000)}
 function arm(){history.pushState({bg:1},'',location.href)}
 arm();
 window.addEventListener('popstate',function(){
  if(warned){warned=0;var d=document.getElementById('bgmsg');if(d)d.style.display='none';history.back();return}
  warned=1;arm();toast()})
})();
