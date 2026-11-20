/* Gonagamuwa Stores 5.0 — frontend-only enhancements.
   No database schema, PIN or backup/restore implementation is modified here. */
(() => {
  'use strict';
  // WebView2 Chromium zoom; scoped to app UI and PIN, not printed bills outside app.
  const zoomKey='gonagamuwa_v5_zoom';
  const limit=x=>Math.max(80,Math.min(130,Math.round(x/10)*10));
  let zoom=100;
  try {zoom=limit(Number(localStorage.getItem(zoomKey))||100)}catch(_){zoom=100}
  function setZoom(value){
    zoom=limit(value);
    for(const id of ['appRoot','loginGate']){
      const element=document.getElementById(id);
      if(element)element.style.zoom=zoom+'%';
    }
    const output=document.getElementById('zoomValue');if(output)output.textContent=zoom+'%';
    try{localStorage.setItem(zoomKey,String(zoom))}catch(_){}
  }
  document.getElementById('zoomOutBtn')?.addEventListener('click',()=>setZoom(zoom-10));
  document.getElementById('zoomInBtn')?.addEventListener('click',()=>setZoom(zoom+10));
  document.getElementById('zoomResetBtn')?.addEventListener('click',()=>setZoom(100));
  setZoom(zoom);

  // Destructive record confirmation; intentionally separate from legacy
  // Backup Restore, data reset, billing and confirmation dialogs.
  const dialog=document.getElementById('v5DeleteDialog');
  const message=document.getElementById('v5DeleteMessage');
  const yes=document.getElementById('v5DeleteProceed');
  const no=document.getElementById('v5DeleteCancel');
  let pendingResolve=null;
  let lastFocus=null;
  function finish(result){
    if(!pendingResolve)return;
    const resolve=pendingResolve;pendingResolve=null;
    if(dialog.open)dialog.close();
    if(lastFocus?.isConnected)lastFocus.focus();
    resolve(result);
  }
  yes.addEventListener('click',()=>finish(true));
  no.addEventListener('click',()=>finish(false));
  dialog.addEventListener('cancel',event=>{event.preventDefault();finish(false)});
  dialog.addEventListener('click',event=>{if(event.target===dialog)finish(false)});
  window.confirmV5Delete=(description)=>new Promise(resolve=>{
    if(pendingResolve){resolve(false);return}
    lastFocus=document.activeElement;
    message.textContent=String(description||'මෙම සටහන මකා දමන්නද?');
    pendingResolve=resolve;
    try{dialog.showModal();no.focus()}
    catch(error){pendingResolve=null;resolve(false);console.error('Confirmation dialog unavailable',error)}
  });

})();
