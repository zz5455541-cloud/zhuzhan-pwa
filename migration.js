(function(){
  function migrate(){try{
    const values={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('travel-app-'))values[k]=localStorage.getItem(k);}
    const error=AndroidApp.captureLegacy(JSON.stringify(values));if(error)throw Error(error);
    localStorage.removeItem('travel-app-ai');localStorage.removeItem('travel-app-sync-token');localStorage.removeItem('travel-app-update');
    AndroidApp.openCurrent();
  }catch(e){document.getElementById('message').textContent='升级暂停，旧行程仍保留。'+e.message;}}
  document.getElementById('retry').onclick=migrate;migrate();
})();
