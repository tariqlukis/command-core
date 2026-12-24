
const game=document.querySelector('#game'), loading=document.querySelector('#loading'),
statusText=document.querySelector('#status'),progress=document.querySelector('progress'),
retry=document.querySelector('#retry'),full=document.querySelector('#full');
retry.onclick=()=>location.reload();
function fail(reason){
 console.error(reason);
 loading.hidden=false;progress.hidden=true;retry.hidden=false;
 statusText.textContent='Could not start Command Core. Check your connection and try a browser with WebGL 2 enabled.';
}
const loader=document.createElement('script');
loader.src='Build/CommandCore.loader.js?v=3CEE781691';
loader.onerror=()=>fail('Unable to load Unity');
loader.onload=()=>createUnityInstance(game,{
 dataUrl:'Build/CommandCore.data.unityweb?v=3CEE781691',
 frameworkUrl:'Build/CommandCore.framework.js.unityweb?v=3CEE781691',
 codeUrl:'Build/CommandCore.wasm.unityweb?v=3CEE781691',
 streamingAssetsUrl:'StreamingAssets',
 companyName:'Tariq Lukis',productName:'Command Core',productVersion:'1.0',
 devicePixelRatio:Math.min(window.devicePixelRatio||1,1.5)
},v=>{progress.value=v; statusText.textContent=v>=.9?'Starting Command Core…':'Loading Command Core · '+Math.round(v*100)+'%'}).then(instance=>{
 loading.hidden=true;game.focus({preventScroll:true});
 if(document.fullscreenEnabled) {
   full.onclick=()=>document.getElementById('stage').requestFullscreen().catch(console.warn);
   full.disabled=false;
 } else full.hidden=true;
}).catch(fail);
full.disabled=true;
document.body.append(loader);
window.addEventListener('keydown',e=>{if(document.activeElement===game && ['ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault()});
