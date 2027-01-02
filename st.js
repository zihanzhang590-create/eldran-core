/* @eld-ver:8.6.1 */
var _ELD_ST_MEM=(topWin.__eldLsMem||(topWin.__eldLsMem={}));
function _stPurgeBloat(){
try{['eld_hot_mod_hb','eld_hot_mod_st','eld_hot_mod_bt','eld_hot_mod_cc','eld_hot_mod_cc_css'].forEach(function(bk){try{topWin.localStorage.removeItem(bk);}catch(e){}});}catch(e){}
}
function _stLsGet(k){
if(Object.prototype.hasOwnProperty.call(_ELD_ST_MEM,k))return _ELD_ST_MEM[k];
try{var v=topWin.localStorage.getItem(k);if(v!==null)_ELD_ST_MEM[k]=v;return v;}catch(e){return null;}
}
function _stLsSet(k,v){
var s=String(v);
_ELD_ST_MEM[k]=s;
try{topWin.localStorage.setItem(k,s);return true;}catch(e){
_stPurgeBloat();
try{topWin.localStorage.setItem(k,s);return true;}catch(e2){return false;}
}
}
function _stLsDel(k){
delete _ELD_ST_MEM[k];
try{topWin.localStorage.removeItem(k);}catch(e){}
}
function ensureCfCss(){var SID='eld-craft-studio-style';var oldCf=doc.getElementById(SID);if(oldCf&&oldCf.getAttribute('data-v')==='8452')return;if(oldCf)oldCf.remove();var stEl=doc.createElement('style');stEl.id=SID;stEl.setAttribute('data-v','8452');stEl.textContent='.eld-cf-sticky-rep{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:6px 10px;background:linear-gradient(90deg,rgba(42,32,14,.97),rgba(20,30,22,.97));border-top:1px solid #d4af37;border-bottom:1px solid rgba(212,175,55,.28);font-size:10.5px;color:#fff0c2;flex-shrink:0;}.eld-gal-chip{display:inline-flex;align-items:center;border-radius:3px;border:1px solid #4a3d26;background:#16120c;overflow:hidden;}.eld-gal-chip button{border:none !important;background:transparent !important;border-radius:0 !important;}.eld-gal-favbtn{padding:2px 4px !important;font-size:9.5px !important;cursor:pointer;color:#b8a57a;border-left:1px solid rgba(255,255,255,.08) !important;}.eld-gal-favbtn.is-fav{color:#ff6b96 !important;}.eld-gal-cmpbtn{padding:2px 4px !important;font-size:9px !important;cursor:pointer;color:#8cc8ff;border-left:1px solid rgba(255,255,255,.08) !important;}.eld-fish-hero{position:relative;overflow:hidden;border-radius:6px;padding:8px 10px;margin-bottom:6px;border:1px solid #3c6e8c;background:linear-gradient(135deg,#091c2b 0%,#0f324a 55%,#091c29 100%);box-shadow:inset 0 0 18px rgba(102,204,255,.12);}.eld-fish-hero.bm-rift{border-color:#7c56b8;background:linear-gradient(135deg,#120b24 0%,#261447 55%,#0e0a1f 100%);box-shadow:inset 0 0 18px rgba(176,128,255,.18);}.eld-fish-hero.bm-sky{border-color:#c9a64e;background:linear-gradient(135deg,#0f1e30 0%,#1f3e59 55%,#2b2512 100%);box-shadow:inset 0 0 18px rgba(255,224,130,.16);}.eld-fish-hero.bm-inferno{border-color:#b8422a;background:linear-gradient(135deg,#240a08 0%,#45140c 55%,#1c0808 100%);box-shadow:inset 0 0 18px rgba(255,112,67,.18);}.eld-fish-htop{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:5px;}.eld-fish-bname{font-size:12px;font-weight:bold;color:#f5e9c8;text-shadow:0 1px 4px rgba(0,0,0,.6);}.eld-fish-pools{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px;}.eld-fish-pp{padding:2px 7px;border-radius:12px;font-size:9.5px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.32);color:#c8dce8;cursor:pointer;transition:all .15s;}.eld-fish-pp.act{border-color:#ffe082;background:rgba(212,175,55,.24);color:#fff2bd;font-weight:bold;}.eld-fish-stam-row{display:flex;align-items:center;gap:6px;font-size:9.5px;color:#d6edf8;}.eld-fish-stam-bar{flex:1;height:7px;border-radius:4px;background:rgba(0,0,0,.48);border:1px solid rgba(255,255,255,.15);overflow:hidden;}.eld-fish-stam-fill{height:100%;border-radius:3px;transition:width .25s ease;}.eld-fish-rod{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;padding:6px 8px;border-radius:5px;background:linear-gradient(90deg,#121820,#1a222b);border:1px solid #354b5e;margin-bottom:6px;}.eld-fish-ench{display:inline-block;padding:1px 5px;border-radius:3px;font-size:8.5px;background:#192b3b;border:1px solid #48789e;color:#9ee0ff;margin-left:3px;}.eld-fish-gauges{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;}.eld-fish-g{padding:5px 7px;border-radius:4px;background:#0b1219;border:1px solid #26394a;}.eld-fish-gh{display:flex;justify-content:space-between;font-size:9.5px;color:#b8d7eb;margin-bottom:3px;}.eld-fish-gbar{height:5px;border-radius:3px;background:#182430;overflow:hidden;}.eld-fish-gfill{height:100%;border-radius:3px;}.eld-fish-baits{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:6px;}@media(max-width:440px){.eld-fish-baits{grid-template-columns:repeat(2,1fr);}}.eld-fish-bcard{padding:5px 6px;border-radius:5px;border:1px solid #2c3d4d;background:#0d141c;cursor:pointer;text-align:left;transition:all .15s;color:#d6e4f0;}.eld-fish-bcard:hover:not(.dis){border-color:#72a4cc;background:#13202d;}.eld-fish-bcard.sel{border-color:#f0c960;background:linear-gradient(135deg,#26200e,#171d26);box-shadow:0 0 8px rgba(240,201,96,.22);}.eld-fish-bcard.dis{opacity:.42;cursor:not-allowed;}.eld-fish-bn{font-size:9.5px;font-weight:bold;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.eld-fish-bm{font-size:8.5px;color:#8fb0c7;display:flex;justify-content:space-between;margin-top:2px;}.eld-fish-log{max-height:132px;overflow-y:auto;background:#090d12;border:1px solid #243546;border-radius:5px;padding:6px 8px;margin-bottom:6px;font-size:10px;line-height:1.55;}.eld-fish-li{padding:2px 4px;border-bottom:1px dashed rgba(255,255,255,.06);border-radius:3px;}.eld-fish-li.ft0{color:#c4cdd6;}.eld-fish-li.ft1{color:#8be3a5;}.eld-fish-li.ft2{color:#7cc8ff;}.eld-fish-li.ft3{color:#d39bff;background:rgba(160,92,240,.08);}.eld-fish-li.ft4{color:#ffe082;font-weight:bold;background:rgba(240,195,70,.12);border-left:2px solid #ffd54f;}.eld-fish-haul{padding:7px 9px;border-radius:6px;border:1px solid #9e7e38;background:linear-gradient(135deg,#19150b,#11161f);margin-bottom:6px;}.eld-fish-king{display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border-radius:10px;background:rgba(240,195,70,.16);border:1px solid #d4af37;color:#ffe699;font-size:9.5px;margin:4px 0;}.eld-wd-hero{padding:8px 10px;border-radius:6px;border:1px solid #7d3c42;background:linear-gradient(135deg,#1d0d11 0%,#2b151a 55%,#140d14 100%);margin-bottom:6px;}.eld-wd-card{padding:7px 8px;border-radius:5px;border:1px solid #4a3538;background:#140e10;margin-bottom:5px;}.eld-wd-card.sel{border-color:#e0a856;background:#1f1612;}.eld-wd-acts{display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;}.eld-cf-wrap,.eld-cf-wrap *{box-sizing:border-box !important}.eld-cf-wrap{width:100%;max-width:420px;margin:10px auto;background:linear-gradient(180deg,#17130c 0%,#0b0906 100%);border:1px solid #8a7243;border-radius:5px;padding:10px;font-family:Georgia,"Songti SC",serif;color:#d6c69c;font-size:11px;box-shadow:0 5px 18px rgba(0,0,0,.65);user-select:none;contain:layout style}.eld-cf-hd{flex-shrink:0;display:flex;justify-content:space-between;align-items:center;gap:6px;padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid #3d3421}.eld-cf-tt{font-size:13px;font-weight:bold;color:#f3e7c6;letter-spacing:1.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.eld-cf-x{flex-shrink:0;cursor:pointer;color:#f3e7c6;border:1px solid #8a7243;background:#2b1e12;border-radius:3px;padding:4px 10px;font-size:11.5px;font-family:inherit;line-height:1.2;touch-action:manipulation}.eld-cf-x:active{background:#4a321a;color:#fff}.eld-cf-scroll{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;padding-right:1px}.eld-cf-foot{flex-shrink:0;padding-top:7px;margin-top:6px;border-top:1px solid #3d3421}.eld-cf-foot-btn{width:100%;cursor:pointer;padding:7px;background:#261e12;border:1px solid #8a7243;border-radius:3px;color:#f0e4c3;font-family:inherit;font-size:11.5px;letter-spacing:2px;touch-action:manipulation}.eld-cf-foot-btn:active{background:#3d2f1a;color:#fff}.eld-cf-meta{display:flex;flex-wrap:wrap;gap:4px;font-size:9.5px;margin-bottom:6px}.eld-cf-pill{padding:1px 6px;border-radius:2px;background:#1e1810;border:1px solid #4a3d26;color:#d9b56c}.eld-cf-pill.ok{border-color:#3c7349;background:#122417;color:#9be0a8}.eld-cf-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;margin-bottom:6px}.eld-est-subtabs{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:6px}.eld-est-law{margin:3px 0;background:#100d08;border:1px solid #3a2f1d;border-radius:3px;padding:4px 6px}.eld-est-law summary{cursor:pointer;font-size:10.5px;color:#f0e4c3;display:flex;justify-content:space-between;align-items:center;list-style:none}.eld-est-law.sup{border-color:#7a2b2b;background:#1a0d0d}.eld-est-law.sup summary{color:#ffb3b3}.eld-est-law-b{margin-top:4px;padding-top:4px;border-top:1px dashed #2e2618;font-size:9.5px;color:#bfb086;line-height:1.45}.eld-est-bcard{background:#120f09;border:1px solid #332a1a;border-radius:3px;padding:5px 7px;margin-bottom:4px;font-size:10px}.eld-mini-pm{cursor:pointer;padding:1px 7px;border-radius:2px;border:1px solid #7a6238;background:#241c0e;color:#ffe699;font-size:11px;font-weight:bold}.eld-mini-pm:disabled{opacity:.35;cursor:not-allowed}.eld-cf-tab{cursor:pointer;text-align:center;font-size:10.5px;padding:5px 2px;background:#1a150e;border:1px solid #3d3421;border-radius:2px;color:#a89164;touch-action:manipulation}.eld-cf-tab.act{border-color:#c9a24a;background:#2b2111;color:#fff2c2;font-weight:bold}.eld-cf-list{max-height:175px;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:5px;margin-bottom:6px;padding-right:2px}.eld-cf-item{cursor:pointer;background:#130f0a;border:1px solid #332b1c;border-radius:3px;padding:6px 8px;touch-action:manipulation}.eld-cf-item.sel{border-color:#d4af37;background:#211a0f}.eld-cf-item.lock{opacity:.52}.eld-cf-itop{display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:2px}.eld-cf-inm{font-weight:bold;color:#f0e4c3;font-size:11px}.eld-cf-itag{font-size:9px;padding:0 5px;border-radius:2px;background:#211a0f;border:1px solid #5c4b2e;color:#e3c16f;white-space:nowrap}.eld-cf-imats{font-size:9.5px;color:#a6956c;line-height:1.4}.eld-cf-imats .ok{color:#8ad69a}.eld-cf-imats .no{color:#e0867c}.eld-cf-box{background:#120e09;border:1px solid #4a3d26;border-radius:3px;padding:7px 8px;margin-bottom:5px}.eld-cf-rate{display:flex;justify-content:space-between;align-items:center;font-size:11px;margin-bottom:5px;flex-wrap:wrap;gap:4px}.eld-cf-opts{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;font-size:10px;color:#c9b98f}.eld-cf-opts label{display:inline-flex;align-items:center;gap:3px;cursor:pointer}.eld-cf-btn{width:100%;cursor:pointer;padding:7px;border-radius:3px;font-family:inherit;font-size:12px;letter-spacing:1.5px;font-weight:bold;border:1px solid #c9a24a;background:#362712;color:#fff2c2;touch-action:manipulation}.eld-cf-btn:disabled{opacity:.42;cursor:not-allowed}.eld-cf-rep{background:#0e0b07;border:1px solid #5c4b2e;border-radius:3px;padding:7px;margin-top:6px}.eld-cf-rep pre{margin:4px 0 6px;white-space:pre-wrap;font-family:inherit;font-size:10px;line-height:1.45;color:#d6c69c;max-height:130px;overflow-y:auto}.eld-cf-acts{display:grid;grid-template-columns:1fr 1fr;gap:6px}.eld-cf-sbtn{cursor:pointer;padding:6px;border-radius:2px;font-family:inherit;font-size:11px;border:1px solid #8a7243;background:#261e12;color:#f0e4c3;touch-action:manipulation}.eld-cf-sbtn.pri{background:#3b2b14;border-color:#c9a24a;color:#fff;font-weight:bold}.eld-cf-inp{width:100%;background:#0d0b08;border:1px solid #453822;border-radius:2px;color:#e3d6ae;font-family:inherit;font-size:11px;padding:4px 6px;margin-top:3px}#eld-cf-modal{position:fixed !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;width:100% !important;height:100% !important;height:100dvh !important;margin:0 !important;z-index:2147483001 !important;background:rgba(6,5,3,.82) !important;display:flex !important;align-items:center !important;justify-content:center !important;padding:54px 10px 20px !important;box-sizing:border-box !important;touch-action:manipulation}#eld-cf-modal .eld-cf-host{width:100%;max-width:420px;max-height:100%;display:flex;flex-direction:column;overflow:hidden;margin:0}#eld-cf-modal .eld-cf-wrap{margin:0;width:100%;max-height:100%;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 8px 28px rgba(0,0,0,.85)}body.eld-pc-mode .eld-cf-wrap,body.eld-pc-mode #eld-cf-modal .eld-cf-host{max-width:580px !important;font-size:12.5px !important;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}body.eld-pc-mode .eld-cf-tt{font-size:15px}body.eld-pc-mode .eld-cf-tab{font-size:12px;padding:6px 4px}body.eld-pc-mode .eld-cf-inm,body.eld-pc-mode .eld-cf-inp,body.eld-pc-mode .eld-cf-sbtn{font-size:12.5px}body.eld-pc-mode .eld-cf-imats,body.eld-pc-mode .eld-cf-meta,body.eld-pc-mode .eld-est-bcard{font-size:11.5px}body.eld-pc-mode .eld-cf-btn{font-size:13.5px;padding:8px}body.eld-skin-frost .eld-cf-wrap{background:linear-gradient(180deg,#111b27 0%,#080d14 100%);border-color:#78a8cf;color:#d6e6f5;}body.eld-skin-frost .eld-cf-tt{color:#f0f7ff;}body.eld-skin-frost .eld-cf-box,body.eld-skin-frost .eld-est-bcard,body.eld-skin-frost .eld-cf-item{background:#0c141f;border-color:#355675;}body.eld-skin-frost .eld-cf-tab{background:#101a26;border-color:#2d4a66;color:#93b8d6;}body.eld-skin-frost .eld-cf-tab.act{background:#1b2f45;border-color:#d4bc7c;color:#fff6d6;}body.eld-skin-frost .eld-cf-btn,body.eld-skin-frost .eld-cf-sbtn.pri{background:#1b324a;border-color:#98c4e8;color:#f5fbff;}body.eld-skin-crimson .eld-cf-wrap{background:linear-gradient(180deg,#1d0e14 0%,#0d0609 100%);border-color:#a8465a;color:#e8ccd4;}body.eld-skin-crimson .eld-cf-tt{color:#ffe4ec;}body.eld-skin-crimson .eld-cf-box,body.eld-skin-crimson .eld-est-bcard,body.eld-skin-crimson .eld-cf-item{background:#14090d;border-color:#592230;}body.eld-skin-crimson .eld-cf-tab{background:#1a0c11;border-color:#4d1e2a;color:#c991a0;}body.eld-skin-crimson .eld-cf-tab.act{background:#33121d;border-color:#e06c85;color:#fff0f5;}body.eld-skin-crimson .eld-cf-btn,body.eld-skin-crimson .eld-cf-sbtn.pri{background:#3d1522;border-color:#e06c85;color:#fff0f5;}.eld-est-banner{position:relative;width:100%;aspect-ratio:16/9;max-height:168px;border-radius:4px;overflow:hidden;margin-bottom:6px;border:1px solid rgba(207,162,76,.62);background:#0c0a07;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.55);touch-action:manipulation;}.eld-est-banner img{width:100% !important;height:100% !important;max-width:none !important;max-height:none !important;object-fit:cover !important;display:block !important;margin:0 !important;padding:0 !important;border:none !important;border-radius:0 !important;}.eld-est-bgrad{position:absolute;left:0;right:0;bottom:0;padding:20px 8px 5px;background:linear-gradient(180deg,transparent 0%,rgba(8,6,4,.48) 42%,rgba(8,6,4,.92) 100%);pointer-events:none;display:flex;justify-content:space-between;align-items:flex-end;gap:6px;}.eld-est-bzoom{position:absolute;right:5px;top:5px;padding:1px 6px;border-radius:9px;background:rgba(10,9,7,.76);border:1px solid rgba(212,175,55,.55);color:#ffe49e;font-size:9px;pointer-events:none;}body.eld-skin-frost .eld-est-banner{border-color:rgba(114,164,204,.65);}body.eld-skin-frost .eld-est-bzoom{border-color:rgba(114,164,204,.65);color:#d6ecff;}body.eld-skin-crimson .eld-est-banner{border-color:rgba(184,72,96,.68);}body.eld-skin-crimson .eld-est-bzoom{border-color:rgba(184,72,96,.68);color:#ffd0de;}.eld-cf-tabs{display:grid !important;grid-template-columns:repeat(4,1fr) !important;gap:4px !important;margin-bottom:5px !important;}.eld-cf-grp{padding:6px 4px !important;font-size:11px !important;font-weight:bold;border-radius:5px;border:1px solid #6b5836;background:linear-gradient(180deg,#1f190f,#120e08);color:#d9c79b;text-align:center;cursor:pointer;user-select:none;touch-action:manipulation;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.eld-cf-grp.act{border-color:#f0cf78;background:linear-gradient(180deg,#4c3817,#2b1f0c);color:#fff6d6;box-shadow:0 0 8px rgba(240,207,120,.28);}.eld-cf-subtabs{display:flex;flex-wrap:wrap;gap:3px;margin:0 0 7px;padding:4px;background:rgba(12,10,7,.82);border:1px solid #3c311f;border-radius:5px;}.eld-cf-subtabs .eld-cf-tab{flex:1 1 auto;min-width:58px;padding:4px 5px;font-size:10px;text-align:center;}.eld-wiki-card{background:#120f0a;border:1px solid #453823;border-radius:5px;padding:7px 9px;margin-bottom:6px;font-size:10px;line-height:1.6;color:#dfd2b0;}.eld-wiki-card b{color:#ffe291;}body.eld-skin-frost .eld-cf-grp{border-color:#446e91;background:#101d2c;color:#c2ddf2;}body.eld-skin-frost .eld-cf-grp.act{border-color:#8cc8f5;background:#1c3652;color:#fff;}body.eld-skin-crimson .eld-cf-grp{border-color:#782d40;background:#210c14;color:#f0c2d0;}body.eld-skin-crimson .eld-cf-grp.act{border-color:#eb738f;background:#4a1728;color:#fff;}.eld-cf-wrap{position:relative;border-radius:3px !important;border-color:#8a7142 !important;background:radial-gradient(120% 42% at 50% 0%,rgba(212,175,55,.11) 0%,transparent 62%),linear-gradient(180deg,#18140d 0%,#0b0906 100%) !important;box-shadow:0 10px 28px rgba(0,0,0,.76),inset 0 1px 0 rgba(255,236,184,.14) !important;overflow:hidden}.eld-cf-wrap::before,.eld-cf-wrap::after{content:"";position:absolute;width:10px;height:10px;pointer-events:none;z-index:3;opacity:.76}.eld-cf-wrap::before{top:3px;left:3px;border-top:1.5px solid #d4af37;border-left:1.5px solid #d4af37}.eld-cf-wrap::after{bottom:3px;right:3px;border-bottom:1.5px solid #d4af37;border-right:1.5px solid #d4af37}.eld-cf-hd{position:relative;background:linear-gradient(180deg,#221b10,#15100a) !important;border-bottom-color:rgba(201,162,74,.34) !important}.eld-cf-hd::after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,.55),transparent);pointer-events:none}.eld-cf-tt{text-shadow:0 1px 6px rgba(240,210,130,.24)}.eld-cf-tab{border-radius:2px !important;background:linear-gradient(180deg,#211a10,#16110b) !important;transition:border-color .14s,color .14s}.eld-cf-tab.act{border-color:#d4af37 !important;border-bottom:2px solid #ffe082 !important;background:linear-gradient(180deg,#332714,#22190d) !important;color:#fff4cc !important}.eld-cf-box{border-radius:2px !important;background:linear-gradient(180deg,rgba(24,19,13,.94),rgba(14,11,8,.97)) !important;border-color:#4f4128 !important;box-shadow:inset 0 1px 0 rgba(255,240,200,.04)}.eld-cf-btn{border-radius:2px !important;background:linear-gradient(180deg,#3b2c15,#261c0d) !important;border-color:#c9a24a !important;box-shadow:inset 0 1px 0 rgba(255,236,184,.18),0 2px 8px rgba(0,0,0,.45);transition:border-color .14s,transform .08s,box-shadow .14s}.eld-cf-btn:hover:not(:disabled){border-color:#ffe082 !important;box-shadow:0 0 12px rgba(212,175,55,.26),inset 0 1px 0 rgba(255,244,200,.24);transform:translateY(-0.5px)}.eld-cf-sbtn{border-radius:2px !important;transition:border-color .14s,background .14s}.eld-cf-sbtn.pri{background:linear-gradient(180deg,#3a2b14,#261b0c) !important;border-color:#d4af37 !important;color:#fff2c2 !important}.eld-est-bcard{border-radius:2px !important;border-left:3px solid #59482a !important;background:linear-gradient(180deg,rgba(25,20,13,.95),rgba(15,12,8,.97)) !important;transition:border-color .14s}.eld-est-bcard.has-cnt{border-left-color:#d4af37 !important}.eld-est-bcard.can-upg{border-left-color:#57c485 !important}.eld-est-bcard.is-lack{border-left-color:#8f433c !important}.eld-dg-hero{position:relative;border-radius:3px;padding:8px 10px;margin-bottom:6px;border:1px solid #8a6234;border-left:3px solid #f0b256;background:radial-gradient(110% 60% at 15% 0%,rgba(232,148,58,.18),transparent 62%),linear-gradient(135deg,#1c130a 0%,#26180c 55%,#120d08 100%);box-shadow:inset 0 1px 0 rgba(255,220,150,.14)}.eld-dg-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:6px}.eld-dg-st{padding:3px 6px;border-radius:2px;font-size:9.5px;text-align:center;border:1px solid #4a3a24;background:rgba(14,10,7,.75);color:#a89670;cursor:pointer;touch-action:manipulation;transition:border-color .14s,background .14s}.eld-dg-st:hover:not(.done){border-color:#d4af37;color:#ffe699}.eld-dg-st.done{border-color:#4cb378;background:linear-gradient(180deg,#132b1c,#0c1c12);color:#b8f5cf;font-weight:bold}.eld-voy-hero{position:relative;border-radius:3px;padding:8px 10px;margin-bottom:6px;border:1px solid #3c79a6;border-left:3px solid #6ec9f5;background:radial-gradient(110% 60% at 15% 0%,rgba(79,195,247,.18),transparent 62%),linear-gradient(135deg,#091926 0%,#102b40 55%,#08141e 100%);box-shadow:inset 0 1px 0 rgba(180,234,255,.15)}.eld-voy-meter{height:6px;background:rgba(0,0,0,.5);border:1px solid rgba(110,201,245,.32);border-radius:2px;overflow:hidden;margin-top:4px}.eld-voy-mfill{height:100%;transition:width .25s ease}.eld-voy-rcard{cursor:pointer;padding:6px 8px;margin-bottom:4px;border-radius:2px;background:linear-gradient(180deg,#121a21,#0c1217);border:1px solid #2f4a5e;border-left:3px solid #3d637d;transition:border-color .14s,background .14s}.eld-voy-rcard.sel{background:linear-gradient(135deg,#112938,#0c1c28);border-color:#5ec4f2;border-left-color:#8ce0ff;box-shadow:0 0 10px rgba(94,196,242,.18)}body.eld-skin-frost .eld-cf-wrap{border-color:#6a9dc4 !important;background:radial-gradient(120% 42% at 50% 0%,rgba(115,180,230,.15),transparent 62%),linear-gradient(180deg,#121d2b,#090f17) !important}body.eld-skin-frost .eld-cf-wrap::before{border-top-color:#9ed8ff;border-left-color:#9ed8ff}body.eld-skin-frost .eld-cf-wrap::after{border-bottom-color:#9ed8ff;border-right-color:#9ed8ff}body.eld-skin-crimson .eld-cf-wrap{border-color:#a84458 !important;background:radial-gradient(120% 42% at 50% 0%,rgba(196,68,96,.16),transparent 62%),linear-gradient(180deg,#1f0e15,#0d0609) !important}body.eld-skin-crimson .eld-cf-wrap::before{border-top-color:#ff8fa8;border-left-color:#ff8fa8}body.eld-skin-crimson .eld-cf-wrap::after{border-bottom-color:#ff8fa8;border-right-color:#ff8fa8}.eld-fg-filt{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:7px;}.eld-fg-fbtn{background:#120f0a;border:1px solid #493c23;color:#cbb88f;font-size:10px;padding:3px 8px;cursor:pointer;font-weight:bold;clip-path:polygon(0 0,calc(100% - 5px) 0,100% 5px,100% 100%,5px 100%,0 calc(100% - 5px));}.eld-fg-fbtn.on{background:linear-gradient(180deg,#3a2c14,#22190c);border-color:#e2c06b;color:#ffe699;}.eld-enc-hero{background:linear-gradient(135deg,#130f19 0%,#18120c 55%,#10151f 100%);border:1px solid #6b5428;padding:8px 9px;margin-bottom:7px;position:relative;}.eld-enc-hero::before{content:\'\';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,#e2c06b,#b784ff,#e2c06b,transparent);}.eld-enc-sttl{font-size:10px;color:#e6c770;font-weight:bold;letter-spacing:.5px;margin-bottom:5px;display:flex;justify-content:space-between;align-items:center;gap:6px;}.eld-enc-eqbar{display:grid;grid-template-columns:repeat(auto-fit,minmax(122px,1fr));gap:5px;margin-bottom:2px;}.eld-enc-eqcard{background:#0e0c0a;border:1px solid #3c311e;padding:5px 7px;cursor:pointer;transition:border-color .15s,background .15s;text-align:left;}.eld-enc-eqcard:hover{border-color:#a88743;}.eld-enc-eqcard.on{background:linear-gradient(180deg,#251d11,#151009);border-color:#f0cf78;box-shadow:inset 0 0 0 1px rgba(240,207,120,.25);}.eld-enc-eqtop{display:flex;justify-content:space-between;align-items:center;font-size:9.5px;color:#b8a57d;margin-bottom:2px;}.eld-enc-eqslot{font-size:9px;padding:0 4px;border:1px solid #594624;color:#ffd97d;background:#1b150b;}.eld-enc-eqnm{font-size:10.5px;font-weight:bold;color:#f5ebd4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.eld-enc-eqins{font-size:9px;color:#b999ff;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.eld-enc-modes{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px;}.eld-enc-mbtn{background:#120f0b;border:1px solid #483b24;color:#c9b890;padding:5px 7px;cursor:pointer;font-size:10px;text-align:left;}.eld-enc-mbtn.on{background:linear-gradient(135deg,#2a1f10,#1d142a);border-color:#e5c36d;color:#fff0be;}.eld-enc-mbtn b{display:block;font-size:10.5px;color:#ffe082;margin-bottom:1px;}.eld-enc-mbtn.blind.on{border-color:#b888ff;background:linear-gradient(135deg,#221536,#181226);}.eld-enc-mbtn.blind.on b{color:#dfc2ff;}.eld-enc-cats{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px;}.eld-enc-cat{background:#13100b;border:1px solid #463a24;color:#c7b58c;font-size:10px;padding:3px 7px;cursor:pointer;font-weight:bold;}.eld-enc-cat.on{background:linear-gradient(180deg,#3b2d14,#22180b);border-color:#f0cf78;color:#ffe9a3;}.eld-enc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;max-height:245px;overflow-y:auto;padding-right:2px;margin-bottom:7px;}@media(max-width:520px){.eld-enc-grid{grid-template-columns:1fr;}}.eld-enc-card{background:#110e0a;border:1px solid #3c311f;padding:6px 7px;cursor:pointer;position:relative;display:flex;flex-direction:column;gap:3px;}.eld-enc-card:hover{border-color:#9e7e3c;}.eld-enc-card.sel{background:linear-gradient(145deg,#241c10,#1a1324);border-color:#f0cf78;box-shadow:0 0 8px rgba(240,207,120,.18);}.eld-enc-card.lock{opacity:.58;}.eld-enc-ctop{display:flex;justify-content:space-between;align-items:center;gap:4px;}.eld-enc-cname{font-size:11px;font-weight:bold;color:#ffe599;}.eld-enc-ctag{font-size:9px;padding:1px 4px;border:1px solid #5a4827;color:#d6c294;background:#1a150c;white-space:nowrap;}.eld-enc-cout{font-size:9.5px;color:#e6dcc3;line-height:1.35;}.eld-enc-cmats{font-size:9px;color:#a99974;line-height:1.35;}.eld-enc-cmats .ok{color:#9be0a8;font-weight:bold;}.eld-enc-cmats .no{color:#ff9e96;}.eld-enc-badge{font-size:8.5px;padding:0 4px;border-radius:1px;margin-left:3px;}.eld-enc-badge.new{background:#2d1946;border:1px solid #b584ff;color:#e5ceff;}.eld-enc-badge.warn{background:#3a210c;border:1px solid #e6a23c;color:#ffd899;}.eld-enc-gembar{display:flex;flex-wrap:wrap;gap:4px;margin:5px 0 7px;padding:6px;background:#0e0c14;border:1px solid #4d3d66;}.eld-enc-gem{background:#161221;border:1px solid #483963;color:#d8ccf0;font-size:9.5px;padding:3px 6px;cursor:pointer;}.eld-enc-gem.on{background:#2b1f44;border-color:#e8c76c;color:#fff0be;font-weight:bold;}.eld-enc-prev{background:linear-gradient(90deg,#120f0b,#1b1426,#120f0b);border:1px solid #7d6230;padding:6px 8px;margin-bottom:7px;font-size:10px;}.eld-enc-prow{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:3px;}.eld-enc-old{color:#b7a889;background:#0c0a08;padding:2px 6px;border:1px solid #352b1b;}.eld-enc-arr{color:#f0cf78;font-weight:bold;}.eld-enc-new{color:#ffe699;background:#20180d;padding:2px 6px;border:1px solid #d4af37;font-weight:bold;}.eld-enc-warn{margin-top:4px;font-size:9.5px;color:#ffcc80;background:#28190b;border-left:2px solid #f0a500;padding:3px 6px;}.eld-orp-card{padding:7px 8px;border-radius:3px;border:1px solid #594630;border-left:3px solid #d8a4b8;background:linear-gradient(180deg,#1a1412,#110d0c);margin-bottom:5px;}.eld-orp-card.yan{border-color:#8a3a52;border-left-color:#ff789e;background:linear-gradient(180deg,#211118,#130a0e);}.eld-crs-card{padding:7px 8px;border-radius:3px;border:1px solid #5e4c2e;border-left:3px solid #e6a84c;background:linear-gradient(180deg,#19140d,#100d09);margin-bottom:6px;}';doc.head.appendChild(stEl);}
var CRAFTS=[
{k:'forge',t:'⚒️ 锻造',kw:/锻造|铁匠/,holy:/铁砧堡|龙脊王城|夜宴王都|暗影炼金|苍风圣原|风泉|鞍铠|腐骨|地火|熔炉|熔岩锻炉|栖龙峰|秘窟龙堡|龙巢|铁匠|千炉铁坊|灰烬熔炉大城|焦铜皇都|灰烬黑曜公馆/,boost:'矮人淬火油'},
{k:'alchemy',t:'🧪 炼金',kw:/炼金|药剂/,holy:/奥蕾莉亚|夜宴王都|暗影炼金|血法书斋|荧光花谷|霜花暖穹|极光温巢|龙巢|界隙天坠湖|无源星湖|裂穹之镜|天坠湖|盘蛇温泉谷|草药岩棚|炼金|蒸馏|药香村|炽窑星琉璃|星琉璃岛|维涅齐亚|绯伞菌都|暗红孢林|灰烬枯菌谷/,boost:'星辉稳定剂'},
{k:'enchant',t:'✨ 附魔',kw:/附魔|铭文/,holy:/阿卡迪亚|夜宴王都|暗影炼金|黑曜蕈城|暗月|树根集市|银叶工坊|血法书斋|极光温巢|星辉龙眠|界隙天坠湖|无源星湖|裂穹之镜|天坠湖|星陨悬庭|观星书库|星母圣殿|铭文|魔导塔|星辉秘塔|炽窑星琉璃|星琉璃岛|维涅齐亚|千炉铁坊|猩红悬宫|往生账房|黑曜星门回廊/,boost:'星辉稳定剂'},
{k:'tech',t:'⚙️ 技师',kw:/技师|魔导匠|魔导大师|魔导宗师/,holy:/科洛诺斯|锈钥匙|黑市|夜宴王都|沉没星辉|齿轮|船坞|技师|炽窑星琉璃|星琉璃岛|维涅齐亚/,boost:'发条校准仪'},
{k:'tailor',t:'🧵 裁缝',kw:/裁缝|制革/,holy:/维尔薇特|纺都|蛛网|黑曜蕈城|暗月|苍风圣原|风泉|鞍铠|裁缝/,boost:'月光防裂丝蜡'},
{k:'cook',t:'🍖 料理',kw:/料理|厨/,holy:/蔚蓝港|渔火村|夜昙|紫雾幻谷|血堡|绯月|美食|酒馆|灶台/,boost:'蔚蓝秘制高汤底'},
{k:'custom',t:'📐 自创',kw:null,holy:/铁砧堡|奥蕾莉亚|阿卡迪亚|科洛诺斯|蔚蓝港|维尔薇特|炽窑星琉璃|维涅齐亚/,boost:'星辉稳定剂'},
{k:'fish',t:'🎣 垂钓',kw:null,holy:/月钩岬|蔚蓝港|鲜鳞湾|银锚湾|潮风港|碎星海湾|界隙天坠湖|无源星湖|裂穹之镜|天坠湖|熔岩暗海|焦铁浮岛|暗砂渡口/,boost:''},
{k:'auth',t:'✦ 觉醒',kw:null,holy:/协会|大圣堂|圣坛|星盘/,boost:''},
{k:'estate',t:'🏛️ 领地',kw:null,holy:/领|庄园|堡/,boost:''}
];
var TIER_NAMES=['普通/凡铁','精良/精铸','稀有/魔导','珍稀/史诗','传说/圣遗'];
var EXP_BY_TIER=[{min:3,max:8,cap:4,pct:0},{min:15,max:40,cap:14,pct:0},{min:80,max:200,cap:29,pct:0},{min:500,max:1500,cap:49,pct:0},{min:0,max:0,cap:99,pct:1}];

var V62_EXTRA_TABS=[
{k:'journal',t:'📒 手账'},
{k:'trade',t:'📈 商情'},
{k:'shop',t:'🏪 门店'},
{k:'dungeon',t:'🗝️ 遗迹'},
{k:'voyage',t:'⛵ 远洋'},
{k:'warden',t:'⚖️ 典狱署'},
{k:'church',t:'⛪ 圣殿教务'},
{k:'orphanage',t:'🕊️ 孤儿院'},
{k:'crisis',t:'🌍 洲际局势'}
];
var VOYAGE_ROUTES=[
{id:'near',n:'近海商道',path:'圣火港 ↔ 潮风港 ↔ 银锚湾 ↔ 蔚蓝港',rate:35,lv:'Lv.4–14',monsters:['刃鳍锯鲨群(Lv.6·普通×3)','浅海剑鱼妖(Lv.8·普通×2)','礁岩巨章鱼(Lv.12·精英)'],events:[0,0,3,4,5,9,11]},
{id:'outlaw',n:'法外外海',path:'赤礁自由港 ↔ 沉雾黑礁湾 ↔ 断锚流放岛',rate:60,lv:'Lv.12–24',monsters:['腐潮幽灵水母群(Lv.14·普通×3)','铁甲寄居巨蟹(Lv.16·精英)','深海狂暴海妖兽(Lv.20·精英)'],events:[0,0,1,1,2,3,5,10,11]},
{id:'shatter',n:'碎星渊海与沉船带',path:'碎星海湾 ↔ 潮歌雾礁市 ↔ 迷雾沉船坟场',rate:70,lv:'Lv.16–30',monsters:['铁甲寄居巨蟹(Lv.16·精英)','深海狂暴海妖兽(Lv.20·精英)','雷鳞海蛇王(Lv.24·精英)','骸骨沉船魔鳐(Lv.26·精英)','永夜幽灵船“黑潮号”(Lv.28·首领)'],events:[0,0,0,2,3,6,7,8,11]},
{id:'abyss',n:'极东星陨危海',path:'星陨环礁与外海深渊',rate:85,lv:'Lv.26–45',monsters:['雷鳞海蛇王(Lv.24·精英)','骸骨沉船魔鳐(Lv.26·精英)','海渊克拉肯(Lv.30·首领)','深海利维坦(Lv.40·首领)'],events:[0,0,0,1,2,6,7,5,11]}
];
var VOYAGE_EVENTS=[
{id:0,t:'🐙 海怪破浪袭船',bt:'sea',d:'海面骤然翻涌，对应海域海怪直扑船体！须立即切入【战区：海战】守船迎敌，击杀掉落高价海怪核与珍稀素材。'},
{id:1,t:'🏴‍☠️ 私掠海盗围猎',bt:'sea',d:'法外武装帆舰挂黑旗逼停勒索 20% 货款或开炮强攻；持【黑旗客卿印】、黑帆声望或高阶威压可免战甚至反收保护费。'},
{id:2,t:'⛈️ 暴风雷暴抢险',bt:'none',d:'黑云压顶巨浪掀天！舵手与水手检定掌舵避浪：有总舵手/铭文帆可无损提速，否则船体受损 10%–20% 或漂至未知荒礁。'},
{id:3,t:'📦 漂流魔导货箱',bt:'none',d:'海面浮现失事商船的密封铁箱，捞起随机获 15–45 金币、中级药水或古海图残片（25% 概率暗藏寄生巨蟹偷袭）。'},
{id:4,t:'🆘 红旗商船求援',bt:'sea',d:'帝国或中立商船挂红旗正遭海怪/海盗围攻，驰援解围可大涨【商界】与【人族】声望并获 25–60 金谢礼。'},
{id:5,t:'🏝️ 无主荒礁登岸',bt:'none',d:'发现海图未标的新生珊瑚礁/天然良湾，可登岛采集珍稀矿草寻宝，甚至直接圈湾筑堤新建第 7 类【独立海湾/港口资产】！'},
{id:6,t:'👻 幽灵船“黑潮号”擦肩',bt:'sea',d:'浓雾中现身燃着幽绿魂火的不死帆舰，可静默避航、以圣光破魔轰击夺宝，或与幽灵船长做禁忌灵魂交易。'},
{id:7,t:'🤿 水下沉船秘宝',bt:'under',d:'海床发现沉没古舰，穿戴避水装备或降下【魔导潜水钟】潜入打捞，直接转入【战区：水下】对抗守宝海怪夺宝。'},
{id:8,t:'🧜 人鱼/潮歌浮水易市',bt:'none',d:'友善人鱼巡逻队或雾礁商舟浮出水面，可用陆地香料/甜点低价换取深海珍珠、避水药与海渊情报。'},
{id:9,t:'⚓ 银帆舰队例行稽查',bt:'none',d:'近海遇玛琳娜麾下巡洋舰查验货舱与船籍（走私违禁品或携带黑奴须靠伪造铜牌、行贿或全速突围）。'},
{id:10,t:'🕯️ 走私接头暗哨',bt:'none',d:'夜幕中三盏幽蓝灯笼闪动，可临时低价买进【重型魔导舰炮弹】或接取高酬隐秘急运单。'},
{id:11,t:'🌌 奇观海象（极光潮/荧光鱼群）',bt:'none',d:'万顷海面泛起梦幻极光荧光潮！全船士气 +12、垂钓稀有珍鱼概率翻倍，全员魔力自然回满。'}
];
function getVoyKey(rtId,leg,dayTag){
var cid='def';try{var c=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();cid=String((c&&c.chatId)||'def');}catch(e){}
return 'eld_voy_v1_'+cid+'_'+dayTag+'_'+rtId+'_l'+leg;
}
function loadVoyRoll(rtId,leg,dayTag){try{return JSON.parse(_stLsGet(getVoyKey(rtId,leg,dayTag))||'null');}catch(e){return null;}}
function saveVoyRoll(rtId,leg,dayTag,obj){try{_stLsSet(getVoyKey(rtId,leg,dayTag),JSON.stringify(obj));}catch(e){}}
var TRADE_ROUTES=[
{id:'silk',n:'黄金西境丝绸道',path:'圣都 ↔ 银溪渡 ↔ 罗布尔 ↔ 暮色峡谷 ↔ 夜宴王都',buy:'圣都甜点/晚风谷红酒/月光锦/药水',sell:'暗影蛛丝/黑晶/黑可可挞/鬼火灯',base:28,risk:'中（灰风/豺狼人）',sea:false},
{id:'spice',n:'鎏金沙海香料道',path:'蔚蓝港 ↔ 沙棘驿 ↔ 绯砂绿洲 ↔ 树根集市',buy:'万年寒冰/海盐/精灵花酿/精铸兵甲',sell:'赤沙香料/幻蜃琉璃/太阳红宝石/丝绸',base:32,risk:'中高（赤蝎帮/沙暴）',sea:false},
{id:'snow',n:'极北雪脊寒晶道',path:'霜铁要塞 ↔ 铁砧堡 ↔ 银霜镇 ↔ 龙脊王城外市',buy:'烈麦酒/蔚蓝辣粉/糖霜甜点/星象奇巧',sell:'北境寒铁/万年寒冰/寒霜魔晶/雪狐皮',base:36,risk:'高（暴雪/雪线稽查）',sea:false},
{id:'coast',n:'东海碧涛近海线',path:'圣火港 ↔ 潮风港 ↔ 月钩岬 ↔ 银锚湾 ↔ 蔚蓝港',buy:'海味鱼干/造船木料/珍珠/鲜鳞海产',sell:'内环麦酒/药草/工艺器械/精盐',base:20,risk:'低（海雾/偶发海盗）',sea:true},
{id:'shadow',n:'灰帆暗影黑市道',path:'罗布尔锈钥匙 ↔ 沉钟暗市 ↔ 黑暗森林 ↔ 黑曜蕈城',buy:'伪造路引/禁魔钥匙/毒草/暗影矿',sell:'禁忌卷轴/发光黑曜蕈/血族秘酒/古遗物',base:44,risk:'极高（审判庭/黑吃黑）',sea:false},
{id:'ocean',n:'东海星帆远洋航线',path:'银锚湾 ↔ 赤礁自由港 ↔ 迷雾沉船坟场 ↔ 星陨环礁',buy:'远洋淡水/舰炮弹/淡水干粮/精铸器',sell:'沉船古银币/深海星泪/秘海香料/珊瑚奇珍',base:48,risk:'高（幽灵船/海怪/风暴）',sea:true},
{id:'canal',n:'沉钟暗渠与苍月秘道',path:'圣都地下暗渠 ↔ 苍月孤堡 ↔ 绯月古堡群',buy:'圣都细纱/艺术孤本/防晒香膏/精致甜品',sell:'百年绯红血酒/夜昙香露/暗月宝石',base:38,risk:'高（圣灯夜巡/血猎）',sea:false}
];
var TRADE_EVENTS=[
'极北寒潮南下：寒铁与万年冰块紧缺，雪脊/沙海差价暴涨！',
'圣都深秋沙龙季：丝绸、甜点与百年血酒收购价全线上扬！',
'东海海雾弥漫：近海航运放缓，但远洋珍稀香料与沉船古货翻红！',
'西境军需补仓：铁砧堡与罗布尔兵甲/药水走货极快，商队护卫抢手！',
'精灵树根集市开市：世界树花酿与自然草药迎来丰收平价窗口！',
'赤礁自由港黑帆齐聚：暗影黑市与星帆远洋线暴利飙升，劫道风险同步抬升！',
'银溪渡水位平稳：全陆商道运费回落，适合稳健批量出货！'
];
var DUNGEON_PRESETS=[
{id:'dg_mossmine',n:'一阶·苔石狼嗥古矿窟（Lv.1–4）',lv:3,env:'罗布尔与橡木镇交界断层岩坡·昏暗古矿道(需照明/铁轨塌方机关)',loots:['精铁矿×3','魔兽碎晶×2','低级生命药水','【凡铁】满配兵刃']},
{id:'dg_sluice',n:'二阶·潮蚀沉钟旧水闸（Lv.5–9）',lv:8,env:'潮风港南白垩海崖·6h潮汐涨落水闸(浅水雷+25%/泄水铜轮)',loots:['百炼冷钢×2','完整魔晶','沉船古银币袋','【精铸】锻造/裁缝蓝图']},
{id:'dg_sunspire',n:'三阶·炽沙日轮太阳碑廊（Lv.10–16）',lv:14,env:'赤沙大荒漠东北缘·🔥炽热沙窟(需炎抗/黄铜日晷三镜)',loots:['赤沙烈焰晶核','星辉秘银×2','古代残缺符文','【魔导】升阶主材']},
{id:'dg_frostlair',n:'四阶·冰脊古龙眠寒窟（Lv.18–26）',lv:23,env:'凛冬圣脊银霜镇西北·❄️绝对极寒冰窟(需御寒/冰棱震落/融龙棺)',loots:['北境寒铁×3','极地冰晶×2','亚龙鳞片','高纯度魔晶结晶']},
{id:'dg_starabyss',n:'五阶·太古星辉裂隙深渊（Lv.28–45+）',lv:36,env:'沉没星辉神殿底层·🌙重力以太轮换深渊(残星三碑/军势团本)',loots:['太古圣遗铭片','霸主核心','【史诗】神兵图纸','星辉铭契终极养料']},
{id:'dg_bloodcrypt',n:'六阶·猩红灾厄血狱（Lv.45–56）',lv:52,env:'永夜魔境沉骨裂谷·🩸血雾噬疗(非血族疗-25%/破三赤月血印碑)',loots:['🔥【全大陆唯一】炼狱黑曜古星门解锁(终幕血池后·Lv.30+/7日CD)','真祖凝血魔晶','【史诗】暗夜神兵胚材','40–90金血库']},
{id:'dg_goldtomb',n:'七阶·沉沙黄金太阳王陵（Lv.58–70）',lv:64,env:'赤沙枯骨沙峡流沙核心·☀️永昼炙阳(无高阶炎抗每幕-12%HP/十二星官沙漏)',loots:['【传说】太阳金精','星陨遗兵升阶核心','太古太阳铭文','120–240金古王库']},
{id:'dg_abyssal_trench',n:'八阶·海渊归墟古神殿（Lv.72–82）',lv:76,env:'东海星陨环礁海眼·🌊万米水压(水下独立战区/舰炮+潜海双线协同)',loots:['【神话】海渊神鳞','传奇舰船主炮核','深海星泪神石','220–400金海渊藏']},
{id:'dg_celestial_vault',n:'九阶·苍穹星蚀裁决圣殿（Lv.85–95+ 终局团本）',lv:90,env:'高空星蚀裂隙核心·🌌星蚀律法(单回合禁复技/同步破四象石碑)',loots:['【神话】创世星核','全属性突破圣印','终局史诗尊号','400–800金太古天库']},
{id:'holy_crypt',n:'圣都旧城区古墓穴 · 封魔井（Lv.2–15）',lv:8,env:'圣都地下·阴冷死灵墓道',loots:['尸毒腺体','怨灵魂火碎屑','古代银币袋','【精铸】旧纪元佩剑']},
{id:'wreck_sea',n:'迷雾沉船坟场（Lv.15–30）',lv:20,env:'东海外海·水下沉船群',loots:['沉船古银币箱','魔导舰炮残件','深海珍珠×3','【魔导】航海星盘']},
{id:'atoll_abyss',n:'星陨环礁深渊（Lv.30–50）',lv:36,env:'东海极东·太古深渊秘塔',loots:['深海星泪×2','太古星陨金属','【史诗】海渊遗珍','专长残卷']},
{id:'custom_dg',n:'自定义秘境 / 地牢',lv:12,env:'当前所在未知地下城',loots:['完整魔晶','古代残缺符文','稀世材料','【魔导】秘境遗物']}
];
function v62Hash(str){var h=2166136261;for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0);}
function getCart(){if(!Array.isArray(topWin.__eldActionCart))topWin.__eldActionCart=[];return topWin.__eldActionCart;}
function addCartItem(tag,rep){
if(!rep)return;
var c=getCart();
c.push({tag:tag||'行动',text:String(rep).trim()});
if(c.length>12)c.shift();
}
function buildCartMerged(){
var c=getCart();
if(!c.length)return '';
var L=['【🧺 本轮综合行动同步汇总（共 '+c.length+' 项 · 跨面板合并）】'];
c.forEach(function(it,idx){
L.push('——— ['+(idx+1)+'] '+it.tag+' ———');
L.push(it.text);
});
L.push('——— 以上共 '+c.length+' 项行动请合并承接描写于同一轮城镇/休整剧情中，并在文末输出 1 份完整 28 行 [StatusPanel] 与 <UpdateVariable> 一次性汇总同步所有金币、行囊、资产与状态变化（切勿重复扣加）。———');
return L.join('\n');
}
function calcMondayCountdown(ts){
var s=String(ts||'');
var wm=s.match(/周([一二三四五六日天])/);
var hm=s.match(/(\d{1,2})\s*[:：]\s*(\d{2})/);
var curH=hm?(parseInt(hm[1],10)+parseInt(hm[2],10)/60):12;
var dMap={'一':1,'二':2,'三':3,'四':4,'五':5,'六':6,'日':7,'天':7};
var dow=wm?(dMap[wm[1]]||1):0;
if(!dow)return '未知（未检测到星期）';
var remH=(dow===1&&curH<8)?(8-curH):(((8-dow)%7||7)*24+(8-curH));
var dd=Math.floor(remH/24),hh=Math.round(remH%24);
if(hh===24){dd++;hh=0;}
return (dd>0?(dd+'天 '):'')+hh+'小时（周一 08:00 自动结周税与周俸）';
}
function getWeeklyTradeMarket(st){
var wk=getGameWeekId(st.时间||'')||'412-11-w1';
var seed=v62Hash('eld_trade_'+wk);
var evIdx=seed%TRADE_EVENTS.length;
var bizRep=(st.声望&&st.声望.商界!=null)?Number(st.声望.商界):0;
var rows=TRADE_ROUTES.map(function(rt,idx){
var rH=v62Hash(wk+'_'+rt.id+'_'+idx);
var delta=((rH%64)-18);
if(evIdx===0&&(rt.id==='snow'||rt.id==='spice'))delta+=16;
if(evIdx===1&&(rt.id==='silk'||rt.id==='canal'))delta+=14;
if(evIdx===2&&rt.id==='ocean')delta+=15;
if(evIdx===3&&(rt.id==='silk'||rt.id==='snow'))delta+=12;
if(evIdx===5&&(rt.id==='shadow'||rt.id==='ocean'))delta+=18;
delta=Math.max(-20,Math.min(55,delta));
var _hasCoinNose=Array.isArray(st.专长)&&st.专长.some(function(x){return String(x||'').indexOf('铜臭嗅觉')!==-1;});var effMargin=Math.max(5,Math.round((rt.base*(1+delta/100)+(bizRep>=50?6:0))*(_hasCoinNose?1.15:1)));
return Object.assign({},rt,{delta:delta,effMargin:effMargin,hot:delta>=20,cold:delta<=-8});
});
return {wk:wk,eventTxt:TRADE_EVENTS[evIdx],bizRep:bizRep,rows:rows};
}
function getDgKey(dgId,actNo,wk){
var cid='def';try{var c=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();cid=String((c&&c.chatId)||'def');}catch(e){}
return 'eld_dg_v1_'+cid+'_'+dgId+'_'+wk+'_a'+actNo;
}
function loadDgRoll(dgId,actNo,wk){try{return JSON.parse(_stLsGet(getDgKey(dgId,actNo,wk))||'null');}catch(e){return null;}}
function saveDgRoll(dgId,actNo,wk,obj){try{_stLsSet(getDgKey(dgId,actNo,wk),JSON.stringify(obj));}catch(e){}}
var RECIPES={
forge:[
{n:'兵甲修缮（恢复+40%耐久）',tier:0,mp:5,min:30,mats:[['精铁矿/精铁碎料/百炼冷钢',1,0]],out:'选定武器、副手盾牌或防具恢复 +40% 耐久（无失败风险）',repair:true},
{n:'【凡铁】制式兵刃/铁甲',tier:0,mp:8,min:90,mats:[['精铁矿',2,0],['粗木柄/兽皮/荒野魔兽毛皮',1,0]],out:'凡铁武装（×1.0 / 减伤25%）'},
{n:'【精铸】冷锻长剑/影钢双匕/符文战锤',tier:1,mp:15,min:180,mats:[['百炼冷钢',2,0],['完整魔晶',1,1],['恶狼尖牙/稀有魔兽筋骨',1,0]],out:'精铸武器（×1.25，附破甲/寒霜武器技）'},
{n:'【精铸】游侠猎弓/刺客双镰/长柄战戟/祭司圣锤',tier:1,mp:15,min:180,mats:[['百炼冷钢',2,0],['完整魔晶',1,1],['粗木柄/狮鹫羽/恶狼尖牙',1,0]],out:'全职业细分精铸兵器（×1.25，精准契合分支准入）'},
{n:'【精良】精钢采矿镐 / 精准剥皮刀',tier:1,mp:10,min:90,mats:[['百炼冷钢',1,0],['粗木柄',1,0]],out:'常备行囊工具：大幅提升挖矿与魔兽解体战利品成色'},
{n:'【精铸】精钢半身甲/边防重胸甲',tier:1,mp:15,min:180,mats:[['百炼冷钢',3,0],['厚实雪熊皮/霜鬃狼皮',1,0],['完整魔晶',1,1]],out:'精铸重甲防具（减伤45%+重甲物理+8%，附【防具】铁壁架势）'},
{n:'【凡铁】制式铁木圆盾 / 边防铁鸢盾',tier:0,mp:8,min:90,mats:[['精铁矿',2,0],['粗木柄/兽皮/荒野魔兽毛皮',1,0]],out:'凡铁副手盾（400挡伤池 · 解锁持盾防御与弹反）'},
{n:'【精铸】白狮精钢鸢盾 / 精钢圆盾 / 铁砧塔盾',tier:1,mp:15,min:180,mats:[['百炼冷钢',3,0],['完整魔晶',1,1],['厚实雪熊皮/霜鬃狼皮',1,0]],out:'精铸副手盾（800~1350挡伤池 · 1槽 · 附【盾技】举盾撞击）'},
{n:'【魔导】秘银星辉鸢盾 / 圣辉壁垒塔盾',tier:2,mp:26,min:300,mats:[['星辉秘银',3,1],['高纯度魔晶结晶',1,1],['亚龙鳞片/古代合金外壳',1,0]],out:'魔导副手盾（2200~2970挡伤池 · 2槽 · 附【盾技】星辉护盾墙）'},
{n:'【史诗】龙鳞圣壁塔盾 / 星辰骑士鸢盾',tier:3,mp:40,min:480,mats:[['真龙鳞片',2,1],['星辉秘银',4,1],['高纯度魔晶结晶',2,1]],out:'史诗副手盾（4500~6075挡伤池 · 3槽 · 附【盾技】不动圣壁）'},
{n:'【狱】焦铜熔炉壁垒盾（炼狱超阶）',tier:3,mp:45,min:540,mats:[['冥渊残金',2,1],['赤狱真火核',1,1],['百炼冷钢',4,0]],out:'炼狱超阶副手盾（6500挡伤池 · 3槽 · 附【盾技】熔炉焦盾震）'},
{n:'【凡铁】防身副手短刃 / 副手短匕（副手双持）',tier:0,mp:8,min:80,mats:[['精铁矿',1,0],['粗木柄/兽皮/荒野魔兽毛皮',1,0]],out:'凡铁副手短刃（自动25%轻斩连携 · 解锁【双刃合击】 · 无盾池）'},
{n:'【精铸】影钢副手短剑 / 钩爪副匕（副手双持）',tier:1,mp:14,min:150,mats:[['百炼冷钢',2,0],['完整魔晶',1,1],['恶狼尖牙/稀有魔兽筋骨',1,0]],out:'精铸副手短刃（1槽 · 自动27%轻斩 · 可与主手跨属性触发元素反应）'},
{n:'【魔导】星辉双持短刃 / 秘银袖剑（副手双持）',tier:2,mp:22,min:240,mats:[['星辉秘银',2,1],['高纯度魔晶结晶',1,1],['熔岩核/极地冰晶/暗影蛛丝',1,1]],out:'魔导副手短刃（2槽 · 自动30%轻斩 · 适配【协奏共鸣】铭文）'},
{n:'【史诗】龙牙裂影副刃（副手双持）',tier:3,mp:34,min:360,mats:[['真龙鳞片/亚龙鳞片',2,1],['霸主级魔兽核心/霸主核心',1,1],['星辉秘银',3,1]],out:'史诗副手短刃（3槽 · 自动32%轻斩 · 顶级双持搭档）'},
{n:'【精铸】星纹魔导书 / 白百合圣典（副手法器）',tier:1,mp:15,min:160,mats:[['精灵月光锦/优质亚麻',2,0],['完整魔晶',1,1],['魔导墨水',1,0]],out:'精铸副手法器（1槽 · 法伤/治疗+9% · 耗蓝-10% · 解锁【法典回流】）'},
{n:'【魔导】星辉秘法典 / 晨曦圣约录（副手法器）',tier:2,mp:24,min:240,mats:[['高阶魔导丝绸/暗影蛛丝',2,1],['高纯度魔晶结晶',1,1],['古代残缺符文',1,1]],out:'魔导副手法器（2槽 · 法伤/治疗+11% · 耗蓝-10% · 强效回流）'},
{n:'【史诗】太古星轨魔典 / 圣光真言典（副手法器）',tier:3,mp:36,min:360,mats:[['高阶魔导丝绸',3,1],['霸主级魔兽核心/霸主核心',1,1],['古代残缺符文',2,1],['星辉秘银',2,1]],out:'史诗副手法器（3槽 · 法伤/治疗+14% · 耗蓝-10% · 顶级回流）'},

{n:'【精铸】猎魔钢剑 / 猎魔银剑（猎魔人双剑·不占副手）',tier:1,mp:18,min:210,mats:[['百炼冷钢',2,0],['星辉秘银',2,1],['高纯冷银锭',2,1],['完整魔晶',1,1]],out:'猎魔人双剑（钢剑斩人/兽+18%暴+8%，银剑斩魔/血族/龙/灵体+35%挂抑愈，战中0回合切换且不占副手）'},
{n:'【魔导】狼派猎魔双剑（钢/银）（猎魔人双剑·不占副手）',tier:2,mp:26,min:300,mats:[['北境寒铁',2,0],['星辉秘银',3,1],['高纯冷银锭',2,1],['高纯度魔晶结晶',1,1]],out:'魔导猎魔双剑（×1.50 · 钢/银0回合自由切换，副手留给五印徽记）'},
{n:'【精铸】狼派五印徽记（猎魔人副手法印）',tier:1,mp:16,min:180,mats:[['星辉秘银',2,1],['完整魔晶',1,1],['古代残缺符文/魔兽碎晶',1,0]],out:'猎魔人副手法印（1槽 · 法印强度+16% · 消耗⚡活力施放五印，0耗MP）'},
{n:'【魔导】狮鹫五印法焦 / 熊派昆恩护印（猎魔人副手法印）',tier:2,mp:24,min:260,mats:[['星辉秘银',3,1],['高纯度魔晶结晶',1,1],['古代残缺符文',1,1]],out:'魔导猎魔副手法印（2槽 · 法印强度+28% · 指定专精法印威力+20%且耗活力-10⚡）'},
{n:'【魔导】灼炎重剑/寒霜龙骨矛/星辉秘银杖',tier:2,mp:24,min:270,mats:[['北境寒铁/星辉秘银',3,0],['高纯度魔晶结晶',1,1],['熔岩核/极地冰晶/狮鹫羽',1,1]],out:'魔导神兵（×1.5，附元素武器技）'},
{n:'【魔导】亚龙鳞重战甲',tier:2,mp:24,min:270,mats:[['亚龙鳞片',3,1],['北境寒铁',2,0],['高纯度魔晶结晶',1,1]],out:'魔导重甲（减伤60%，附【防具】龙鳞壁垒）'},
{n:'【魔导】双管银弹手铳',tier:2,mp:25,min:300,mats:[['星辉秘银',3,1],['魔导齿轮',2,0],['高纯度魔晶结晶',1,1]],out:'猎魔魔导火铳（附【武器】双管银弹齐射）'},
{n:'【凡铁】桦木铁钩钓竿',tier:0,mp:6,min:60,mats:[['精铁矿',1,0],['粗木柄/麻线',2,0]],out:'入门钓竿（贵重鱼1.0%｜奇物0.4%｜0附魔槽）'},
{n:'【精铸】百炼发条碳木竿',tier:1,mp:14,min:150,mats:[['百炼冷钢',1,0],['魔导齿轮/韧木',2,0],['完整魔晶',1,1]],out:'精铸钓竿（贵重鱼2.2%｜奇物0.7%｜1附魔槽）'},
{n:'【魔导】星辉秘银导魔竿',tier:2,mp:22,min:240,mats:[['星辉秘银',2,1],['高纯度魔晶结晶',1,1],['暗影蛛丝/狮鹫羽',1,1]],out:'魔导神竿（贵重鱼3.5%｜奇物1.0%｜2附魔槽）'},
{n:'【史诗】龙筋星陨海王竿',tier:3,mp:34,min:360,mats:[['亚龙鳞片/真龙鳞片',2,1],['霸主级魔兽核心/霸主核心',1,1],['星辉秘银',4,1],['古代残缺符文',2,1]],out:'史诗海王竿（贵重鱼4.8%｜奇物1.5%｜3附魔槽）'},
{n:'【凡铁】铁掌马蹄 / 熟皮铁片马铠',tier:0,mp:8,min:90,mats:[['精铁矿',2,0],['荒野魔兽毛皮',1,0]],out:'坐骑/人马凡铁武装（马蹄×1.0 / 马铠减伤25%）'},
{n:'【精铸】破甲钢蹄 / 锁子战马铠',tier:1,mp:15,min:180,mats:[['百炼冷钢',3,0],['厚实雪熊皮/霜鬃狼皮',1,0],['完整魔晶',1,1]],out:'坐骑/人马精铸武装（钢蹄×1.25 / 马铠减伤45%）'},
{n:'【精铸】铁镫冲锋鞍',tier:1,mp:16,min:180,mats:[['百炼冷钢',2,0],['霜鬃狼皮',2,0],['完整魔晶',1,1]],out:'独立马鞍槽（骑乘免伤+10%·闪避+8%·人骑合击+10%）'},
{n:'【魔导】逐风秘银重马铠 / 逐风秘银战鞍',tier:2,mp:24,min:270,mats:[['北境寒铁/星辉秘银',3,0],['狮鹫羽/暗影蛛丝',2,1],['高纯度魔晶结晶',1,1]],out:'马铠减伤60%｜战鞍免伤+15%·闪避+12%·合击+20%·赶路-20%'},
{n:'【史诗】圣辉龙鳞重马铠 / 星辉龙纹王鞍',tier:3,mp:35,min:360,mats:[['亚龙鳞片/真龙鳞片',2,1],['霸主级魔兽核心/霸主核心',1,1],['星辉秘银',4,1],['古代残缺符文',2,1]],out:'马铠减伤75%｜王鞍免伤+20%·闪避+16%·合击+30%·合击双回10%MP'},
{n:'【精铸】精雕饰品（赤铜战戒/白百合银链/猎血耳坠）',tier:1,mp:14,min:150,mats:[['百炼冷钢/星辉秘银',1,0],['完整魔晶',1,1]],out:'精铸饰品（1宝石槽·可佩戴/赠礼+好感/刻名定情）'},
{n:'【魔导】星辉秘银戒 / 血月红玉吊坠 / 苍风银铃脚链',tier:2,mp:22,min:240,mats:[['星辉秘银',2,1],['高纯度魔晶结晶',1,1],['狮鹫羽/暗影蛛丝',1,1]],out:'魔导饰品（金属托2宝石槽·苍风脚链闪+8%赶路-15%）'},
{n:'【魔导】星液琉璃坠（界隙天坠湖特产）',tier:2,mp:22,min:240,mats:[['星辉秘银',2,1],['星液蒸馏纯露/高纯度魔晶结晶',1,1],['紫水晶/月长石',1,1]],out:'魔导饰品（2宝石槽·每回合自动回蓝+4%·闪避+5%）'},
{n:'【魔导】星轨引坠（浮空岛星裔信物）',tier:2,mp:22,min:240,mats:[['星辉秘银',2,1],['反重力星辉碎片/反重力晶石/高纯度魔晶结晶',1,1],['月长石',1,1]],out:'魔导饰品（2宝石槽·闪避+5%·每回合自动回蓝+4%）'},
{n:'【史诗】龙心秘银王冠 / 深海星泪项链 / 白荆棘圣誓戒',tier:3,mp:34,min:360,mats:[['真龙鳞片/深海星光珍珠/星辉秘银',2,1],['霸主级魔兽核心/霸主核心',1,1],['高纯度魔晶结晶',2,1]],out:'史诗传奇饰品（3宝石槽·顶级属性与定情信物）'},
{n:'【史诗】龙炎裁决大剑/凛冬王庭重甲',tier:3,mp:35,min:360,mats:[['真龙鳞片/太古龙心',1,1],['霸主级魔兽核心/霸主核心',1,1],['星辉秘银',5,1],['古代残缺符文',2,1]],out:'史诗传奇兵甲（×1.8 / 减伤75%）'},
{n:'⚡【史诗】星隙裂界细剑（裂界真伤 · 锻造三阶+附魔三阶）',tier:3,mp:38,min:420,mats:[['太古星陨核/星陨矿核/反重力星辉碎片',1,1],['霸主级魔兽核心/霸主核心',1,1],['星辉秘银',5,1],['古代残缺符文',3,1]],out:'特殊真伤神兵（单手×1.80｜25%总伤转无视甲盾真实伤害，不吃暴击翻倍，专破铁桶高盾）'},
{n:'⚡🔱【狱】赤曜断律重戟（裂界真伤 · 地狱千炉铁坊独占 · 锻造四阶+附魔三阶）',tier:4,mp:48,min:480,mats:[['冥渊残金',3,1],['绯曜星髓',3,1],['赤狱真火核',2,1],['精炼炭渊黑曜/精炼玄黑曜石',4,1]],out:'超阶真伤重戟（双手×2.15｜25%总伤转无视甲盾真实伤害，不吃暴击翻倍，破盾断律）'},
{n:'🔥【黑曜传送星门】跨界筑门（需Lv.30+·锻造/技师三阶大师+附魔三阶大师）',tier:3,mp:48,min:480,mats:[['精炼玄黑曜石',12,1],['太古星陨核/高阶深渊魔核/霸主核心',2,1],['真龙心血/永渊魔精/太古龙心',1,1],['幽火引魂砂',4,1],['空间稳态秘银锭/星辉秘银',6,1]],out:'于领地/魔巢/龙巢星门祭坛或冥府骨殿构筑通往【炽渊炼狱】的星门（另耗300金·7天冷却·受赤狱禁离令阻拦）'},
{n:'⚔️【狱】烬渊断岳重刃（战士/龙骑·地狱千炉铁坊独占·锻造四阶宗师+附魔三阶）',tier:4,mp:45,min:420,mats:[['冥渊残金',3,1],['绯曜星髓',2,1],['赤狱真火核',2,1],['精炼炭渊黑曜/精炼玄黑曜石',4,1]],out:'独立超阶【狱】×2.15全族可用｜【🔥熔骨破军】无视20%甲·3层余烬灼甲触发+35%熔岩爆破·必破架势防御'},
{n:'🏹【狱】赤曜贯星猎弓（游侠·地狱千炉铁坊独占·锻造四阶宗师+附魔三阶）',tier:4,mp:45,min:420,mats:[['冥渊残金',3,1],['绯曜星髓',2,1],['赤狱真火核',2,1],['精炼炭渊黑曜/精炼玄黑曜石',4,1]],out:'独立超阶【狱】×2.15全族可用｜【🎯业火锁魂】无视掩护/闪避惩罚·暴击+15%/暴伤+25%·暴击溅射邻敌45%业火伤'},
{n:'🗡️【狱】黑曜噬影双刃（刺客·地狱千炉铁坊独占·锻造四阶宗师+附魔三阶）',tier:4,mp:45,min:420,mats:[['冥渊残金',3,1],['绯曜星髓',2,1],['赤狱真火核',2,1],['精炼炭渊黑曜/精炼玄黑曜石',4,1]],out:'独立超阶【狱】×2.15全族可用｜【🩸影狱斩杀】对HP<45%目标+35%伤·暴击/击杀回12%HP+15%MP并获闪避'},
{n:'🔮【狱】焦穹星陨魔杖（法师·地狱千炉铁坊独占·锻造四阶宗师+附魔三阶）',tier:4,mp:45,min:420,mats:[['冥渊残金',3,1],['绯曜星髓',2,1],['赤狱真火核',2,1],['幽火冥晶/高纯度魔晶结晶',3,1]],out:'独立超阶【狱】×2.15全族可用｜【🌋炽渊过载】法术耗蓝-25%/法伤+18%·每2次施法下次免费触发40%狱火双咏'},
{n:'🕯️【狱】赤契引魂冥典（咒术师·地狱千炉铁坊独占·锻造四阶宗师+附魔三阶）',tier:4,mp:45,min:420,mats:[['冥渊残金',3,1],['绯曜星髓',2,1],['赤狱真火核',2,1],['幽火引魂砂/幽火冥晶',3,1]],out:'独立超阶【狱】×2.15全族可用｜【⛓️血契蚀灵】控制+18%/异常+1T/吸血15%·敌每挂1负面增伤+10%(上限+30%)'},
{n:'✨【狱】灰烬赎罪圣锤（祭司·地狱千炉铁坊独占·锻造四阶宗师+附魔三阶）',tier:4,mp:45,min:420,mats:[['冥渊残金',3,1],['绯曜星髓',2,1],['赤狱真火核',2,1],['红伞幽孢精华/幽火冥晶',3,1]],out:'独立超阶【狱】×2.15全族可用｜【🔥灰烬逆生】疗盾+22%·护盾带25%赤焰反甲真伤·净化赋全队+12%狱火增伤'},
{n:'🛡️【狱】黑曜焦铁重铠（全族免疫炼狱虚弱·锻造四阶宗师+附魔三阶）',tier:4,mp:42,min:420,mats:[['冥渊残金',3,1],['精炼炭渊黑曜/精炼玄黑曜石',6,1],['赤狱真火核',2,1]],out:'独立超阶【狱】减伤80%·炎暗减25%·【🔥赤狱适应】表界全种族穿戴100%免疫地狱位面虚弱与易伤！'}
],
alchemy:[
{n:'止血绷带',tier:0,mp:4,min:20,mats:[['止血草',1,0],['干净亚麻布/亚麻布',1,0]],out:'回25生命并止流血'},
{n:'低级生命药水',tier:1,mp:8,min:35,mats:[['止血草',2,0],['魔兽碎晶',1,0]],out:'立即恢复 60 生命'},
{n:'低级魔力药水',tier:1,mp:8,min:35,mats:[['发光浆果/薄荷叶',2,0],['魔兽碎晶',1,0]],out:'立即恢复 50 魔力'},
{n:'净化解毒剂',tier:1,mp:10,min:40,mats:[['安神草',2,0],['毒囊/尸毒腺体',1,0]],out:'解除毒素/尸毒/麻痹并回30HP'},
{n:'【大蒜白银涂油】',tier:1,mp:10,min:45,mats:[['星辉秘银粉',1,0],['浓缩大蒜精萃',2,0]],out:'1战对血族/暗夜+30%伤并封吸血'},
{n:'燕子魔药',tier:1,mp:10,min:40,mats:[['止血草',2,0],['魔兽碎晶',1,0],['安神草',1,0]],out:'猎魔人魔药（毒性+20%）：立回22%HP，4回合每回合再回10%HP（常规体可饮但带微毒）'},
{n:'雷霆魔药',tier:1,mp:12,min:45,mats:[['火绒草/恶狼尖牙',2,0],['魔兽碎晶',1,0]],out:'猎魔人魔药（毒性+25%）：整场剑术伤+30%、暴击+15%'},
{n:'褐枭魔药',tier:1,mp:12,min:45,mats:[['薄荷叶/发光浆果',2,0],['魔兽碎晶',1,0]],out:'猎魔人魔药（毒性+20%）：立回+40⚡活力，整场每回合活力回复+25'},
{n:'白蜂蜜魔药',tier:1,mp:10,min:40,mats:[['安神草',2,0],['薄荷叶/止血草',1,0]],out:'猎魔清毒剂：清零毒性并回25%HP（同时清空魔药增益）'},
{n:'高等猎魔剑油',tier:2,mp:14,min:55,mats:[['星辉秘银粉',1,0],['毒囊/浓缩大蒜精萃',1,0],['完整魔晶',1,1]],out:'猎魔人剑油（0毒性）：全战双剑对魔物/血族/龙/灵体+25%并挂流血'},
{n:'【抗寒暖身药剂】/【炎抗清凉药剂】',tier:1,mp:10,min:45,mats:[['火绒草/寒霜薄荷',1,0],['魔兽碎晶',1,0]],out:'4小时免疫严寒/灼热侵蚀'},
{n:'狂熊力量药剂',tier:1,mp:10,min:45,mats:[['止血草/火绒草',2,0],['魔兽碎晶',1,0],['恶狼尖牙/霜鬃恶狼肉',1,0]],out:'整场战斗物理与战技伤害 +25%'},
{n:'疾风迅捷药水',tier:1,mp:10,min:45,mats:[['薄荷叶/发光浆果',2,0],['魔兽碎晶',1,0]],out:'整场战斗闪避率提升至 35%'},
{n:'麻痹毒液涂油',tier:1,mp:10,min:45,mats:[['毒囊/尸毒腺体',1,0],['安神草/发光苔藓',1,0]],out:'整场战斗攻击附带毒素/麻痹侵蚀'},
{n:'闪光致盲药瓶',tier:1,mp:10,min:40,mats:[['磷光魔晶粉/发光浆果',2,0],['魔兽碎晶',1,0]],out:'投掷令敌方全体致盲 1 回合并打断蓄力'},
{n:'强酸腐蚀药瓶',tier:1,mp:10,min:45,mats:[['毒囊/洁净史莱姆核心',1,0],['低纯度魔石/魔兽碎晶',1,0]],out:'投掷令目标护甲减伤减半且防具战损加倍'},
{n:'猫眼夜视药水',tier:1,mp:8,min:35,mats:[['发光浆果/发光苔藓',2,0],['魔兽碎晶',1,0]],out:'4小时黑暗洞穴/地渊夜视清晰无碍'},
{n:'暗影隐匿药水',tier:2,mp:16,min:60,mats:[['月露花瓣/发光苔藓',2,0],['暗影蛛丝',1,1],['完整魔晶',1,1]],out:'大幅强化潜行隐匿，大幅提升开战先手偷袭率'},
{n:'夜雾防晒香膏',tier:1,mp:8,min:35,mats:[['安神草/薄荷叶',2,0],['月露花瓣/树胶',1,0]],out:'涂抹后 6 小时令血族免除白昼烈日灼烧掉血'},
{n:'中级生命药水',tier:2,mp:16,min:60,mats:[['精炼红草汁',2,0],['完整魔晶',1,1]],out:'立即恢复 250 生命'},
{n:'中级魔力药水',tier:2,mp:16,min:60,mats:[['月露花瓣',2,0],['完整魔晶',1,1]],out:'立即恢复 200 魔力'},
{n:'水下呼吸魔药',tier:1,mp:10,min:40,mats:[['月露花瓣/发光浆果',1,0],['海藻杂物袋/深海鱼肉/银鳞沙丁鱼',1,0],['魔兽碎晶',1,0]],out:'4小时自由水下呼吸，可下潜深海沉船与人鱼宫殿'},
{n:'山茶木护角油 / 绯砂玫瑰香露',tier:1,mp:8,min:35,mats:[['发光浆果/月露花瓣',2,0],['树胶/止血草',1,0]],out:'精致香露/护角油，赠予鹿裔/狐裔/贵族大幅加好感'},
{n:'铁皮硬化药剂',tier:2,mp:16,min:55,mats:[['亚龙鳞片/厚实雪熊皮',1,1],['完整魔晶',1,1]],out:'战中饮用立即获 25% 最大生命厚盾（战斗V3.22.0实算）'},
{n:'圣光解咒露',tier:2,mp:18,min:60,mats:[['大圣堂圣水/圣水',1,0],['安神草',2,0],['完整魔晶',1,1]],out:'战中回40HP并一键清除毒/血/燃/寒/晕/抑愈（V3.22.0实算）'},
{n:'【低级经验药水】',tier:2,mp:24,min:120,mats:[['高纯度魔晶结晶',1,1],['精英魔兽精血/星液蒸馏纯露',1,1],['月露花瓣',2,0]],out:'限Lv.1–14｜获20%EXP(封顶300)｜饮后锁7日以太饱和CD'},
{n:'【圣水破魔银油】',tier:2,mp:16,min:60,mats:[['大圣堂圣水/圣水',1,0],['星辉秘银粉/秘银粉',1,0]],out:'1战对不死/魔族+30%伤压再生'},
{n:'【炽昼圣焰闪光弹】',tier:2,mp:18,min:60,mats:[['磷光魔晶粉',1,0],['星辉秘银粉',1,0],['完整魔晶',1,1]],out:'全体致盲1回合+强挂血族2回合烈日灼烧'},
{n:'高级生命/魔力药水',tier:3,mp:26,min:90,mats:[['生命泉水/高阶红草精华/星光花露',1,1],['高纯度魔晶结晶',1,1]],out:'恢复 800 HP 或 600 MP'},
{n:'龙息抗性合剂',tier:3,mp:24,min:90,mats:[['亚龙鳞片',1,1],['熔岩核/极地冰晶',1,1],['高纯度魔晶结晶',1,1]],out:'整场战斗对龙息/巨龙吐息减伤 25%（战斗V3.22.0实算）'},
{n:'【中级经验药水】',tier:3,mp:34,min:180,mats:[['高纯度魔晶结晶',2,1],['古代残缺符文/古代符文粉',2,1],['亚龙血晶/地牢核心/霸主级魔兽核心',1,1]],out:'限Lv.15–29｜获35%EXP(封顶1800)｜饮后锁7日以太饱和CD'},
{n:'【浓缩以太秘药】',tier:4,mp:50,min:300,mats:[['高纯度魔晶结晶',4,1],['太古龙心/泰坦炉心/星陨矿核',1,1],['精灵圣泉水/生命泉水',1,1]],out:'限Lv.45以下·全生限3瓶｜常规升1级，高倍职按1倍10×Lv²结算'},
{n:'🌸【绯铃花蜜通明露】',tier:1,mp:10,min:40,mats:[['绯铃花蜜',1,0],['晨露草/止血草/薄荷叶',1,0]],out:'回45MP并附3回合【五感通明】(闪避+12%·暴击+12%·易识破陷阱密道)'},
{n:'❄️【雪兔冰心回春酿】',tier:2,mp:16,min:55,mats:[['雪兔酿',1,0],['冰霜水晶/极地冰晶/完整魔晶',1,1]],out:'回60%HP/MP，且令【重伤休养】伙伴额外缩减1天不可出战期'},
{n:'🧚【妖精晶泪秘药（希露稀释版）】',tier:2,mp:18,min:60,mats:[['森林妖精之泪/妖精之泪',1,1],['精灵圣泉水/生命泉水/大圣堂圣水',1,0]],out:'去除燥热副作用：外敷止血生肌，内服稳回420HP+160MP并解常规毒'},
{n:'🔮【星纹留影琉璃珠】',tier:1,mp:12,min:45,mats:[['星陨礁砂/星纹琉璃胚',1,0],['月光粉尘/发光浆果/魔导墨水',1,0]],out:'维涅齐亚独家：永久封存30秒动态画面与情话，赠礼大幅加好感或跨洋卖18–35金'},
{n:'🫧【海月微光琉璃灯】',tier:2,mp:16,min:60,mats:[['发光星藻/发光苔藓',2,0],['星纹琉璃胚/完整魔晶',1,0]],out:'水陆两用永明提灯：潜入潮汐沉城或深海地牢自动驱暗并缓回魔力'},
{n:'🍷【凝霜赤菌酿】炼狱解热救命露（绯伞孢林特产）',tier:2,mp:18,min:90,mats:[['红伞幽孢精华/红伞孢子',2,0],['冰魄晶/极地冰晶/泉水',1,0]],out:'表界族入狱救命药酿：饮用后24h将【炽渊压迫虚弱】减半至-10%/+10%（彻底免疫仍须穿【狱】防具）'}
],
enchant:[
{n:'武器铭文：【锋锐/破甲】',tag:'锋锐',cat:'weapon',slot:'w',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['精钢粉/百炼冷钢',1,0]],out:'无视50%防具减伤｜赋予【武器】破甲重锋斩(14MP)',sk:'【武器】破甲重锋斩(14MP)',blindPool:'weapon'},
{n:'武器铭文：【贯穿】',tag:'贯穿',cat:'weapon',slot:'w',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['狮鹫羽/恶狼尖牙',1,0]],out:'弓弩/长矛/法杖穿甲50%｜赋予【武器】贯穿魔矢(16MP)',sk:'【武器】贯穿魔矢(16MP)',blindPool:'weapon'},
{n:'武器铭文：【烈焰】',tag:'烈焰',cat:'weapon',slot:'w',excl:'welem',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['熔岩核/火核',1,0]],out:'火元素附魔：克冰/史莱姆/花灵+30%｜赋予【武器】烈焰附魔斩(14MP)',sk:'【武器】烈焰附魔斩(14MP)',blindPool:'weapon'},
{n:'武器铭文：【极寒】',tag:'极寒',cat:'weapon',slot:'w',excl:'welem',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['极地冰晶/冰晶矿石',1,0]],out:'冰元素附魔：克火/熔岩+30%挂寒霜｜赋予【武器】霜冻穿刺(14MP)',sk:'【武器】霜冻穿刺(14MP)',blindPool:'weapon'},
{n:'武器铭文：【破魔/圣祝】',tag:'破魔',cat:'weapon',slot:'w',excl:'welem',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['大圣堂圣水/圣水',1,0]],out:'圣光破魔：对不死/魔族+30%伤｜赋予【武器】圣光破魔刃(16MP)',sk:'【武器】圣光破魔刃(16MP)',blindPool:'weapon'},
{n:'武器铭文：【气旋横扫】',tag:'气旋横扫',cat:'weapon',slot:'w',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['古代残缺符文/狮鹫羽',1,0]],out:'剑/长柄群攻铭文｜赋予【武器】气旋横扫斩(18MP·群)',sk:'【武器】气旋横扫斩(18MP·群)',blindPool:'weapon'},
{n:'武器铭文：【震荡】',tag:'震荡',cat:'weapon',slot:'w',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['岩石魔像核/重铁矿/精铁矿',1,0]],out:'重武/盾击退断咏｜赋予【武器】震荡破防击(14MP)',sk:'【武器】震荡破防击(14MP)',blindPool:'weapon'},
{n:'武器铭文：【嗜血饮刃】',tag:'嗜血饮刃',cat:'weapon',slot:'w',isNew:true,tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['精英魔兽精血/恶狼尖牙',1,0]],out:'被动吸血：普攻与单体重击12%生命偷取（对流血目标翻倍24%！）',blindPool:'weapon'},
{n:'暗夜铭文：【银辉蚀血】',tag:'银辉蚀血',cat:'weapon',slot:'w',excl:'welem',tier:2,mp:22,min:180,mats:[['完整魔晶',1,1],['星辉秘银粉',2,0],['浓缩大蒜精萃',1,0]],out:'常规0惩罚｜对血族/暗夜+25%且吸血减半｜赋予【武器】银辉蚀血斩(16MP)',sk:'【武器】银辉蚀血斩(16MP)',blindPool:'weapon'},
{n:'暗夜铭文：【炽昼封蝠】',tag:'炽昼封蝠',cat:'weapon',slot:'w',tier:2,mp:22,min:180,mats:[['完整魔晶',1,1],['星光碎晶',2,0],['古代残缺符文',1,1]],out:'破血族夜幕加持+15%（可作第二槽共存）｜赋予【武器】炽昼锁蝠光(16MP)',sk:'【武器】炽昼锁蝠光(16MP)',blindPool:'weapon'},
{n:'武器铭文：【汲蓝】',tag:'汲蓝',cat:'weapon',slot:'w',tier:2,mp:22,min:180,mats:[['高纯度魔晶结晶',1,1],['星液蒸馏纯露/月露花瓣',1,0]],out:'被动续航：战斗中亲手击杀敌人立即回复10%最大魔力（V3.22.0实算）',blindPool:'weapon'},
{n:'被动铭文：【以太自愈】',tag:'以太自愈',cat:'weapon',slot:'any',tier:3,mp:30,min:240,mats:[['高纯度魔晶结晶',1,1],['古代残缺符文',1,1]],out:'三阶大师专属：全兵甲/副手永久免疫耐久磨损，自动修复裂痕'},
{n:'盾牌铭文：【反震壁垒】',tag:'反震壁垒',cat:'offhand',slot:'o',isNew:true,tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['岩石魔像核/亚龙鳞片/亚龙碎鳞',1,0]],out:'盾牌专属被动：持盾格挡/弹反成功时反震敌方18%伤害并削弱其下次攻势',blindPool:'offhand'},
{n:'副手铭文：【协奏共鸣】',tag:'协奏共鸣',cat:'offhand',slot:'o',isNew:true,tier:2,mp:22,min:180,mats:[['高纯度魔晶结晶',1,1],['星光碎晶/狮鹫羽',1,0]],out:'副手短刃/轻弩/法器专属：副手连携威力+25%，副手铭文触发异常率翻倍',blindPool:'offhand'},
{n:'副手铭文：【烈焰】（副手连招）',tag:'烈焰',cat:'offhand',slot:'o',excl:'welem',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['熔岩核/火核',1,0]],out:'刻于副手短刃/手弩：副手轻斩附火伤，配主手极寒可一回合打通【融化】！',blindPool:'offhand'},
{n:'副手铭文：【极寒】（副手连招）',tag:'极寒',cat:'offhand',slot:'o',excl:'welem',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['极地冰晶/冰晶矿石',1,0]],out:'刻于副手短刃/手弩：副手轻斩附冰伤挂寒霜，配主手烈焰直接引爆【融化】！',blindPool:'offhand'},
{n:'防具铭文：【坚壁】',tag:'坚壁',cat:'armor',slot:'a',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['亚龙鳞片/亚龙碎鳞/岩石魔像核',1,0]],out:'强力护盾防具铭文｜赋予【防具】魔导护盾(16MP)',sk:'【防具】魔导护盾(16MP)',blindPool:'armor'},
{n:'防具铭文：【炎抗】',tag:'炎抗',cat:'armor',slot:'a',excl:'aelem',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['熔岩核/火核/防火龙皮粉',1,0]],out:'抗火/龙焰、免疫火山灼热｜赋予【防具】炎抗守护壁(14MP)',sk:'【防具】炎抗守护壁(14MP)',blindPool:'armor'},
{n:'防具铭文：【御寒】',tag:'御寒',cat:'armor',slot:'a',excl:'aelem',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['寒霜魔晶/极地冰晶',1,0]],out:'抗冰霜、免疫极寒冻伤｜赋予【防具】暖流守护结界(14MP)',sk:'【防具】暖流守护结界(14MP)',blindPool:'armor'},
{n:'防具铭文：【偏折】',tag:'偏折',cat:'armor',slot:'a',excl:'aelem',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['暗影蛛丝/古代残缺符文',1,0]],out:'偏折远程弹道｜赋予【防具】魔力偏折护盾(16MP)',sk:'【防具】魔力偏折护盾(16MP)',blindPool:'armor'},
{n:'防具铭文：【荆棘】',tag:'荆棘',cat:'armor',slot:'a',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['尖刺魔兽棘骨/恶狼尖牙',1,0]],out:'受近战常驻反弹15%（开盾25%·叠上限35%）｜赋予【防具】荆棘反震护盾(16MP)',sk:'【防具】荆棘反震护盾(16MP)',blindPool:'armor'},
{n:'防具铭文：【疾步迅影】',tag:'疾步迅影',cat:'armor',slot:'a',isNew:true,tier:1,mp:16,min:130,mats:[['完整魔晶',1,1],['狮鹫羽/猫裔风绒',1,0]],out:'闪避+8% · 潜行先手+12% · 重甲潜行罚降至-5%｜赋予【防具】迅影步法(10MP)',sk:'【防具】迅影步法(10MP)',blindPool:'armor'},
{n:'防具铭文：【魔导汲盾】',tag:'魔导汲盾',cat:'armor',slot:'a',isNew:true,tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['星液蒸馏纯露/蓝宝石/月露花瓣',1,0]],out:'被动续航：每受击1次回4%最大魔力，受法术/元素伤额外生8%护盾！',blindPool:'armor'},
{n:'防具铭文：【净毒】',tag:'净毒',cat:'armor',slot:'a',excl:'aelem',tier:1,mp:18,min:150,mats:[['完整魔晶',1,1],['净化解毒剂',2,0]],out:'抗毒抗尸毒｜赋予【防具】微光净化术(14MP)',sk:'【防具】微光净化术(14MP)',blindPool:'armor'},
{n:'防具铭文：【炽昼封蝠】（护身）',tag:'炽昼封蝠',cat:'armor',slot:'a',excl:'aelem',tier:2,mp:22,min:180,mats:[['完整魔晶',1,1],['星光碎晶',2,0],['古代残缺符文',1,1]],out:'强抗血族啃咬与魅惑凝视｜赋予【防具】炽昼驱影环(14MP)',sk:'【防具】炽昼驱影环(14MP)',blindPool:'armor'},
{n:'浮空铭文：【反重力星纹】',tag:'反重力星纹',cat:'armor',slot:'a',tier:2,mp:24,min:180,mats:[['反重力星辉碎片/反重力晶石/星辉钻',1,1],['古代残缺符文',1,1]],out:'浮空岛独门防具/饰品铭文：常驻闪避+6%且免疫常规高空坠落伤',blindPool:'armor'},
{n:'💎 饰品宝石镶嵌 / 无损换珠',cat:'gem',slot:'j',tier:0,mp:6,min:30,mats:[['红宝石/蓝宝石/绿宝石/紫水晶/黄玉/琥珀/月长石/黑曜石/星辉钻',1,0]],out:'将下方选定宝石镶入精铸(1槽)/魔导(2槽)/史诗(3槽)金属饰品，战斗V3.22.0实算',gemSocket:true},
{n:'饰品铭文：【聚财】',tag:'聚财',cat:'gem',slot:'j',tier:2,mp:20,min:150,mats:[['完整魔晶',1,1],['黄玉/琥珀',1,1]],out:'饰品专属被动：战后搜刮战利品金币额外+15%（不占武器战力槽）'},
{n:'🪞【破幻星镜佩饰】',cat:'gem',slot:'j',tier:2,mp:22,min:150,mats:[['星纹琉璃胚/星陨礁砂',1,0],['星辉秘银粉/完整魔晶',1,1],['蓝宝石/紫水晶/月长石',1,0]],out:'维涅齐亚独家饰品：识破常规幻术与迷雾，抗魅惑+25%并微升法术/暴击命中'},
{n:'品阶升阶：【凡铁】→【精铸】',cat:'upgrade',slot:'any',upFrom:'凡铁',upTo:'精铸',tier:1,mp:16,min:120,mats:[['完整魔晶',1,1],['魔导墨水',1,0]],out:'目标武装升阶为【精铸】（武器×1.25/防具45%/解锁1附魔槽）'},
{n:'品阶升阶：【精铸】→【魔导】',cat:'upgrade',slot:'any',upFrom:'精铸',upTo:'魔导',tier:2,mp:26,min:240,mats:[['高纯度魔晶结晶',1,1],['古代残缺符文',1,1]],out:'目标武装升阶为【魔导】（武器×1.50/防具60%/解锁2附魔槽）'},
{n:'钓竿铭文：【海之眷属Ⅰ】',tag:'海之眷属Ⅰ',cat:'rod',slot:'r',tier:1,mp:16,min:120,mats:[['完整魔晶',1,1],['星光珍珠粉/魔导墨水',1,0]],out:'鱼外珍贵道具爆率 +0.6%（总率封顶5%）'},
{n:'钓竿铭文：【海之眷属Ⅱ】',tag:'海之眷属Ⅱ',cat:'rod',slot:'r',tier:2,mp:22,min:180,mats:[['高纯度魔晶结晶',1,1],['星光珍珠粉/深海星光珍珠',1,0]],out:'鱼外珍贵道具爆率 +1.2%（总率封顶5%）'},
{n:'钓竿铭文：【海之眷属Ⅲ】',tag:'海之眷属Ⅲ',cat:'rod',slot:'r',tier:3,mp:30,min:240,mats:[['高纯度魔晶结晶',2,1],['深海星光珍珠',1,1],['古代残缺符文',1,1]],out:'鱼外珍贵道具爆率 +2.0%（总率封顶5%）'},
{n:'钓竿铭文：【诱鳞秘纹Ⅰ】',tag:'诱鳞秘纹Ⅰ',cat:'rod',slot:'r',tier:1,mp:16,min:120,mats:[['完整魔晶',1,1],['荧光鱼鳞粉/发光浆果/魔导墨水',1,0]],out:'贵重鱼类咬钩率 +0.8%（总率封顶10%）'},
{n:'钓竿铭文：【诱鳞秘纹Ⅱ】',tag:'诱鳞秘纹Ⅱ',cat:'rod',slot:'r',tier:2,mp:22,min:180,mats:[['高纯度魔晶结晶',1,1],['荧光鱼鳞粉/发光浆果',2,0]],out:'贵重鱼类咬钩率 +1.6%（总率封顶10%）'},
{n:'钓竿铭文：【诱鳞秘纹Ⅲ】',tag:'诱鳞秘纹Ⅲ',cat:'rod',slot:'r',tier:3,mp:30,min:240,mats:[['高纯度魔晶结晶',2,1],['古代残缺符文',1,1],['荧光鱼鳞粉/深海星光珍珠',1,0]],out:'贵重鱼类咬钩率 +2.5%（总率封顶10%）'},
{n:'钓竿铭文：【静水凝神】',tag:'静水凝神',cat:'rod',slot:'r',tier:2,mp:20,min:150,mats:[['完整魔晶',1,1],['安神草',2,0]],out:'单竿耗时-20%且每竿耐力消耗由10降至8'},
{n:'🔥【黑曜传送星门 · 跨界空间锚定阵】',cat:'rod',slot:'none',tier:3,mp:48,min:480,mats:[['精炼玄黑曜石',12,1],['太古星陨核/高阶深渊魔核/霸主核心',2,1],['真龙心血/永渊魔精/太古龙心',1,1],['幽火引魂砂',4,1],['空间稳态秘银锭/星辉秘银',6,1]],out:'需Lv.30+附魔三阶+锻造/技师三阶，刻阵点火通往【炽渊炼狱】（另耗300金·7天CD）'}
],
tech:[
{n:'【发条捕兽夹】/【便携魔导照明灯】',tier:0,mp:6,min:40,mats:[['精铁碎料/精铁矿',1,0],['魔兽碎晶/基础弹簧',1,0]],out:'基础陷阱或持久照明灯'},
{n:'【炼金爆裂弹】',tier:1,mp:10,min:60,mats:[['魔兽碎晶',2,0],['火药粉',1,0]],out:'投掷全体95破甲伤（军势双倍）'},
{n:'【魔导烟雾弹】',tier:1,mp:8,min:45,mats:[['低纯度魔石',1,0],['煤灰/树胶',1,0]],out:'战中投掷掩护全队脱战'},
{n:'【炼金秘银散弹】',tier:1,mp:12,min:60,mats:[['星辉秘银粉',1,0],['火药粉',1,0],['魔兽碎晶',1,0]],out:'对血族/暗夜全体120破甲+禁再生'},
{n:'【遗迹魔晶探测罗盘】/【发条抓钩发射器】',tier:1,mp:14,min:120,mats:[['魔导齿轮',2,0],['魔兽碎晶/精钢钩爪',2,0]],out:'永久探宝/攀崖探索器械'},
{n:'【精铸】发条连发手弩',tier:1,mp:18,min:180,mats:[['魔导齿轮',2,0],['完整魔晶',1,1]],out:'精铸单手连弩（附【武器】发条三连射）'},
{n:'【雷霆震荡地雷】',tier:2,mp:18,min:120,mats:[['完整魔晶',1,1],['魔导齿轮',1,0],['古代合金片/古代合金外壳',1,1]],out:'投掷全体150破甲伤+麻痹'},
{n:'【精良】魔导自动渔轮',tier:1,mp:12,min:90,mats:[['魔导齿轮',2,0],['完整魔晶',1,1]],out:'常备行囊自动生效：交互垂钓单竿耗时额外 -15%'},
{n:'【精良】发条侦察雀',tier:1,mp:12,min:90,mats:[['魔导齿轮',1,0],['狮鹫羽',1,1],['低纯度魔石',1,0]],out:'开战前侦察敌阵，死斗潜行先手成功率 +10%（V3.22.0实算）'},
{n:'【稀有】避水呼吸面罩',tier:2,mp:18,min:150,mats:[['古代合金片/百炼冷钢',1,0],['魔导齿轮',2,0],['完整魔晶',1,1]],out:'永久免药自由水下呼吸，畅游沉船坟场与海底人鱼宫殿'},
{n:'【稀有】恒温魔导营帐',tier:2,mp:18,min:150,mats:[['厚实雪熊皮',1,0],['熔岩核/极地冰晶',1,1],['完整魔晶',1,1]],out:'雪山/极北/荒漠野外过夜彻底免除严寒或灼热环境掉血'},
{n:'【稀有】便携星辉滑翔翼',tier:2,mp:20,min:180,mats:[['暗影蛛丝',2,1],['狮鹫羽',2,1],['魔导齿轮',2,0]],out:'无飞行坐骑旅者的悬崖急降神器，滑翔免疫高空坠落伤'},
{n:'【稀有】重型魔导舰炮弹',tier:2,mp:16,min:100,mats:[['火药粉',3,0],['完整魔晶',2,1],['精铁矿',2,0]],out:'远洋海战与守城军势重型爆发炮弹'},
{n:'【魔导】微型防卫魔导偶（Lv.8队友）',tier:3,mp:32,min:360,mats:[['古代合金外壳',2,1],['魔导齿轮',4,0],['高纯度魔晶结晶',1,1]],out:'可写入 /队友 栏的Lv.8炼金傀儡伙伴'},
{n:'🧭【星隙星象六分仪】',tier:2,mp:20,min:150,mats:[['星纹琉璃胚/完整魔晶',1,1],['魔导齿轮',2,0]],out:'跨洋航海神器：穿越极东星蚀雾带100%免迷航，风暴损船风险减半'}
],
tailor:[
{n:'轻甲法袍修缮（恢复+40%耐久）',tier:0,mp:5,min:30,mats:[['荒野魔兽毛皮/霜鬃狼皮/麻线',1,0]],out:'选定轻甲/法袍恢复 +40% 耐久（无失败风险）',repair:true},
{n:'【凡铁】硬皮猎装',tier:0,mp:8,min:90,mats:[['荒野魔兽毛皮',2,0],['麻线',1,0]],out:'轻便凡铁皮甲（减伤25%）'},
{n:'【精铸】霜鬃御寒狼皮甲',tier:1,mp:14,min:150,mats:[['霜鬃狼皮',2,0],['厚实雪熊皮',1,0],['低纯度魔石',1,0]],out:'精铸御寒轻甲（减伤45%，抗雪山严寒）'},
{n:'【精铸】暗影潜行斗篷',tier:1,mp:16,min:180,mats:[['暗影蛛丝',1,1],['霜鬃狼皮',1,0],['完整魔晶',1,1]],out:'精铸潜行装（减伤45%，附【防具】影幕隐匿）'},
{n:'【精铸】月光亚麻法袍',tier:1,mp:16,min:180,mats:[['精灵月光锦/月光锦/优质亚麻',2,0],['完整魔晶',1,1],['发光苔藓',1,0]],out:'精铸法袍（减伤45%，附【防具】魔力偏折护盾）'},
{n:'【精良】扩充魔导行囊',tier:1,mp:14,min:120,mats:[['厚实雪熊皮',1,0],['完整魔晶',1,1]],out:'行囊负重扩容翻倍'},
{n:'【魔导】暗夜蛛丝战衣/星辉秘银法袍',tier:2,mp:24,min:240,mats:[['暗影蛛丝',3,1],['高纯度魔晶结晶',1,1],['狮鹫羽/古代残缺符文',1,1]],out:'魔导轻甲/法袍（减伤60%，附魔导丝幕偏折）'},
{n:'【凡铁】行军皮鞍',tier:0,mp:8,min:80,mats:[['荒野魔兽毛皮',2,0],['麻线',1,0]],out:'独立马鞍槽（解锁普通马匹骑乘｜免伤+5%·闪避+5%）'},
{n:'【精铸】苍原风纹软马衣',tier:1,mp:15,min:160,mats:[['霜鬃狼皮',2,0],['精灵月光锦/月光锦/优质亚麻',1,0],['完整魔晶',1,1]],out:'坐骑/人马轻灵风抗马铠（减伤45%）'},
{n:'【魔导】苍原誓约织锦鞍',tier:2,mp:24,min:240,mats:[['暗影蛛丝/精灵月光锦',3,1],['高纯度魔晶结晶',1,1],['狮鹫羽',1,1]],out:'人马定情尊享战鞍（免伤+18%·闪避+14%·人马合击+25%·不损尊严）'},
{n:'【精良】雪狐绒极寒斗篷',tier:1,mp:12,min:110,mats:[['厚实雪熊皮',1,0],['霜鬃狼皮',1,0]],out:'免除雪山与极北日常严寒掉血侵蚀'},
{n:'【精良】赤狐清凉防沙纱衣',tier:1,mp:12,min:110,mats:[['精灵月光锦/优质亚麻',2,0],['寒霜薄荷',1,0]],out:'免除赤沙大荒漠白昼烈日灼热侵蚀'},
{n:'【精良】鹿皮消音猎靴',tier:1,mp:12,min:100,mats:[['荒野魔兽毛皮',2,0],['安神草',1,0]],out:'步履轻盈无声，潜行偷袭成功率 +10%（V3.22.0实算）'},
{n:'【精良】暗夜蕾丝遮阳披肩',tier:1,mp:14,min:120,mats:[['暗影蛛丝',1,1],['精灵月光锦/月光锦',1,0]],out:'血族白昼平替遮阳伞，解放双手免烈日灼烧掉血'},
{n:'【精良】特制魔导箭袋 / 药囊',tier:1,mp:12,min:100,mats:[['霜鬃狼皮',1,0],['完整魔晶',1,1]],out:'优化随身箭矢与药剂收纳，远行补给更轻便'},
{n:'【魔导】浮空星羽礼披',tier:2,mp:22,min:210,mats:[['暗影蛛丝/高阶魔导丝绸',2,1],['反重力星辉碎片/反重力晶石/狮鹫羽',1,1],['高纯度魔晶结晶',1,1]],out:'仿星裔轻盈礼披（闪避+6%且减缓坠落冲击）'},
{n:'【史诗】星辉银叶王袍/永夜魅影礼裙',tier:3,mp:34,min:360,mats:[['高阶魔导丝绸',4,1],['霸主级魔兽核心/霸主核心',1,1],['高纯度魔晶结晶',2,1]],out:'史诗顶配礼装（减伤75%）'},
{n:'🔔【双生铃风纱发带】',tier:2,mp:18,min:120,mats:[['暗影蛛丝/精灵月光锦/魔蚕丝',1,1],['绯铃花蜜',1,0]],out:'轻灵饰品发带：提升野外敏锐度与自然秘裔阵营初见好感'},
{n:'🛡️【狱】暗砂逐影狱装（轻甲·全族免疫炼狱虚弱·裁缝四阶宗师+附魔三阶）',tier:4,mp:42,min:420,mats:[['冥渊残金',2,1],['红伞幽孢精华',3,1],['高阶魔导丝绸/暗影蛛丝',4,1],['赤狱真火核',2,1]],out:'独立超阶【狱】减伤80%·闪避+10%·炎暗减25%·【🔥赤狱适应】100%免疫地狱位面虚弱与易伤！'},
{n:'🛡️【狱】赤曜灰烬法袍（布甲·全族免疫炼狱虚弱·裁缝四阶宗师+附魔三阶）',tier:4,mp:42,min:420,mats:[['冥渊残金',2,1],['绯曜星髓',2,1],['高阶魔导丝绸/暗影蛛丝',4,1],['幽火引魂砂/幽火冥晶',3,1]],out:'独立超阶【狱】减伤80%·回蓝+20%·炎暗减25%·【🔥赤狱适应】100%免疫地狱位面虚弱与易伤！'}
],
cook:[
{n:'【炭烤野猪排】',tier:0,mp:3,min:30,mats:[['腐牙野猪肉',1,0]],out:'恢复 40 生命，消疲劳'},
{n:'【发光浆果肉干】',tier:0,mp:3,min:30,mats:[['普通兽肉/腐牙野猪肉',1,0],['发光浆果',2,0]],out:'恢复 20 生命与 20 魔力'},
{n:'【热辣狼肉炖菜】',tier:1,mp:6,min:40,mats:[['霜鬃恶狼肉',1,0]],out:'回90生命+30魔力，2h【暖身】'},
{n:'【冰糖史莱姆果冻】',tier:1,mp:6,min:40,mats:[['洁净史莱姆核心/凝胶/史莱姆核心',1,0]],out:'回80魔力，3h【凝神】加速回蓝'},
{n:'🍖【黑曜岩板炙兽肉 & 红伞蜜烤孢子】（地狱炭火暗肴）',tier:2,mp:10,min:60,mats:[['熔鳞火鱼/魔兽肉/霜鬃恶狼肉',1,0],['红伞孢子/红伞幽孢精华',1,0]],out:'灰烬城招牌暗肴：回220HP+80MP，附6h抗热蚀与稳魂火Buff'},
{n:'【秘制炙烤雪熊掌】',tier:2,mp:12,min:55,mats:[['寒脊雪熊掌',1,1]],out:'回220HP，4h【熊力+15%物伤 & 免疫严寒】'},
{n:'【香煎狮鹫胸排】',tier:2,mp:12,min:55,mats:[['雷翼狮鹫肉',1,1]],out:'回180HP+120MP，4h【轻捷加速闪避】'},
{n:'【蔚蓝港海怪铁板烧】',tier:2,mp:12,min:50,mats:[['海怪触须/深海鱼肉',1,0]],out:'回150HP+100MP，4h【强抗毒/尸毒】'},
{n:'【海盐银枪鱼浓汤】',tier:0,mp:4,min:25,mats:[['深海银枪鱼/银鳞沙丁鱼/碎礁红鲷',1,0]],out:'回55生命+35魔力，驱寒暖胃'},
{n:'【雾隐灵泉菌菇锅】',tier:1,mp:8,min:40,mats:[['止血草',1,0],['发光浆果',1,0],['普通兽肉/腐牙野猪肉',1,0]],out:'全队回90生命并附3小时抗毒护佑'},
{n:'【沙海孜然烤羊排】',tier:1,mp:8,min:40,mats:[['普通兽肉/霜鬃恶狼肉',1,0],['火绒草',1,0]],out:'回120生命，4h免疫沙海灼热并微增物攻'},
{n:'【极光冰鳍鲑生脍】',tier:2,mp:12,min:45,mats:[['极光冰鳍鲑/星纹海鲈',1,0],['寒霜薄荷',1,0]],out:'回160HP+140MP，4h【星海澄明】暴击与法伤微增'},
{n:'【界隙星液星尘布丁】',tier:2,mp:14,min:50,mats:[['星液蒸馏纯露',1,1],['洁净史莱姆核心/史莱姆核心',1,0],['发光浆果',1,0]],out:'回280魔力，3h脱战冥想回蓝翻倍'},
{n:'【月钩岬豪华百鱼宴】',tier:3,mp:22,min:80,mats:[['极光冰鳍鲑/碎星人鱼泪鱼/深海鱼肉',2,0],['蔚蓝秘制高汤底',1,0]],out:'全队回70%血蓝，6h全队物/法伤 +15%'},
{n:'【红莲熔岩亚龙炙烤】',tier:3,mp:20,min:75,mats:[['双足飞龙嫩肉/地行龙嫩肉',1,1]],out:'4人全队回60%血蓝，6h【龙血沸腾全伤+20%】'},
{n:'🌸【绯铃花蜜玫瑰盐酥】',tier:1,mp:6,min:35,mats:[['绯铃花蜜',1,0],['玫瑰岩盐',1,0]],out:'甜咸高原名点：全队12h精力充沛探险耐力消耗减半，门店茶肆溢价招牌'},
{n:'❄️【雪兔微醺冰米冻】',tier:1,mp:6,min:35,mats:[['雪兔酿',1,0],['霜雪灵米/发光浆果',1,0]],out:'极北冰甜名品：驱除酷暑焦躁，赠换毛期雪兔裔或极北角色好感+8'}
]
};
var CUSTOM_TEMPLATES=[
{tier:0,mats:[['精铁矿/止血草/荒野魔兽毛皮',2,0],['粗木柄/麻线/辅料',1,0]],mp:8,min:60,spec:'凡铁×1.0/减伤25%或回25–40'},
{tier:1,mats:[['百炼冷钢/霜鬃狼皮/精炼红草汁',2,0],['完整魔晶',1,1]],mp:16,min:150,spec:'精铸×1.25/减伤45%（1铭文槽）'},
{tier:2,mats:[['北境寒铁/星辉秘银/暗影蛛丝',3,1],['高纯度魔晶结晶',1,1],['熔岩核/极地冰晶/亚龙鳞片',1,1]],mp:24,min:240,spec:'魔导×1.5/减伤60%（2铭文槽）'},
{tier:3,mats:[['真龙鳞片/太古龙心/古代合金外壳',1,1],['霸主级魔兽核心/霸主核心',1,1],['星辉秘银',5,1],['古代残缺符文',2,1]],mp:35,min:360,spec:'史诗×1.8/减伤75%（3铭文槽）'}
];
function cleanName(s){return String(s||'').replace(/^[【\[\(（]+|[】\]\)）]+$/g,'').trim();}
function getCraftLevels(st){
var lvMap={forge:0,alchemy:0,enchant:0,tech:0,tailor:0,cook:0};
(Array.isArray(st.副职)?st.副职:[]).forEach(function(s){
var str=String(s||'');
var t=str.indexOf('宗师')!==-1?4:str.indexOf('大师')!==-1?3:str.indexOf('匠师')!==-1?2:str.indexOf('见习')!==-1?1:0;
CRAFTS.forEach(function(c){if(c.kw&&c.kw.test(str))lvMap[c.k]=Math.max(lvMap[c.k],t);});
});
return lvMap;
}
function countBag(st){
var map={};
(Array.isArray(st.随身物品)?st.随身物品:[]).forEach(function(it){
var s=String(it||'').trim(),q=s.match(/^(.+?)\s*[×xX*]\s*(\d+)$/);
var rawIt=q?q[1].trim():s,qty=q?(parseInt(q[2],10)||1):1;
var noPar=rawIt.replace(/[（(][^）)]*[）)]/g,'').trim();
var isGear=/^【(?:凡铁|精铸|魔导|史诗|准圣遗|圣遗|禁忌|狱)(?:·传家)?】/.test(noPar)&&/剑|刀|斧|锤|枪|戟|矛|弓|弩|铳|匕|刃|杖|典|扇|宝珠|铃|鞭|镰|琴|钓[竿杆]|甲|铠|袍|裙|斗篷|战衣|猎装|盾|鞍|戒|链|坠|耳|冠|胸针|护符/.test(noPar);
if(isGear||/镶[：:]/.test(rawIt))return;
var nm=cleanName(noPar.replace(/^【[^】]+】/,'').trim());
if(nm)map[nm]=(map[nm]||0)+qty;
});
return map;
}
function bagHas(bag,matName){
var parts=String(matName||'').split('/'),tot=0,ks=Object.keys(bag);
for(var j=0;j<ks.length;j++){
var k=ks[j];
for(var i=0;i<parts.length;i++){
var p=parts[i].trim();if(!p)continue;
if(k===p){tot+=bag[k];break;}
var idx=k.indexOf(p);
if(p.length>=2&&idx!==-1){
var tail=k.slice(idx+p.length);
if(!/^[粉碎残胚袋壳渣杖剑匕矛竿袍甲戒链坠冠耳]/.test(tail)){tot+=bag[k];break;}
}
}
}
return tot;
}
function checkOwnShopHere(st,locStr){
var _ownAsts=normAssetArr(st&&st.不动资产);if(!_ownAsts.length)return false;
var curLoc=String(locStr||'');
return _ownAsts.some(function(x){
var s=String(x||'');
if(!/熔炉|温室|温巢|书房|书斋|工坊|酒坊|锻炉|船坞|龙眠坛|菌圃|图腾坛/.test(s))return false;
var nm=s.split('{')[0].trim().split('·')[0].trim();
return (nm&&curLoc.indexOf(nm)!==-1)||/自家|领地|主堡|庄园|血堡|龙巢|栖巢|龙堡|魔巢|魔窟|巢堡|工坊/.test(curLoc);
});
}

var FISH_RODS=[
{k:'凡铁',n:'【凡铁】桦木铁钩钓竿',fb:1.0,tb:0.4,slots:0},
{k:'精铸',n:'【精铸】百炼发条碳木竿',fb:2.2,tb:0.7,slots:1},
{k:'魔导',n:'【魔导】星辉秘银导魔竿',fb:3.5,tb:1.0,slots:2},
{k:'史诗',n:'【史诗】龙筋星陨海王竿',fb:4.8,tb:1.5,slots:3},
{k:'圣遗',n:'【圣遗】海渊神恩圣钓竿',fb:6.0,tb:2.0,slots:0}
];
var FISH_BAITS=[
{k:'none',n:'无饵空钩（免费）',match:null,min:18,fb:0,tb:0,free:true},
{k:'worm',n:'【普通】蚯蚓面团',match:/蚯蚓面团/,min:14,fb:0.5,tb:0.1},
{k:'fine',n:'【精良】海虾磷光饵',match:/海虾磷光饵|荧光海虾/,min:11,fb:1.6,tb:0.5},
{k:'rare',n:'【稀有】月露星粉诱饵',match:/月露星粉诱饵/,min:9,fb:3.0,tb:1.0},
{k:'epic',n:'【珍稀】深海魔晶秘饵',match:/深海魔晶秘饵/,min:7,fb:4.5,tb:1.6},
{k:'leg',n:'【传说】海渊龙涎圣饵',match:/海渊龙涎圣饵/,min:5,fb:6.0,tb:2.2}
];
var FISH_EXP={0:3,1:12,2:45,3:180,4:600};
var FISH_TNAME=['普通','精良','稀有','珍稀','传说'];
var FISH_POOL={
0:[{n:'银鳞沙丁鱼',p:2,mn:1,mx:3},{n:'碧潮青花鱼',p:3,mn:1,mx:4},{n:'银溪白条鱼',p:2,mn:1,mx:2},{n:'碎礁红鲷',p:4,mn:1,mx:5},{n:'海藻斑鳕',p:4,mn:2,mx:6}],
1:[{n:'深海银枪鱼',p:10,mn:3,mx:10},{n:'金斑珊瑚鲷',p:12,mn:2,mx:8},{n:'星纹海鲈',p:15,mn:3,mx:12},{n:'寒溪虹鳟',p:14,mn:2,mx:7},{n:'月光墨乌贼',p:16,mn:2,mx:6}],
2:[{n:'极光冰鳍鲑',p:40,mn:4,mx:15},{n:'火山赤焰鳗',p:45,mn:3,mx:12},{n:'月影水晶鱿',p:50,mn:3,mx:10},{n:'翡翠剑吻鱼',p:55,mn:6,mx:20},{n:'苍蓝风暴金枪',p:60,mn:10,mx:30}],
3:[{n:'碎星人鱼泪鱼',p:150,mn:3,mx:10},{n:'雷暴剑旗王',p:180,mn:15,mx:40},{n:'深渊幽光鲟',p:200,mn:12,mx:35},{n:'白金霜鳞龙鱼',p:250,mn:8,mx:25}],
4:[{n:'太古星辉龙鲤',p:800,mn:15,mx:40},{n:'海渊冠冕皇带鱼',p:1000,mn:25,mx:60},{n:'星穹魔导鳐',p:1200,mn:20,mx:50}]
};
var TREAS_POOL=[
{t:0,w:48,items:['浸水旧皮靴','魔兽碎晶','止血绷带','海藻杂物袋','锈蚀铜币袋(5银)']},
{t:1,w:30,items:['低级生命药水','低级魔力药水','净化解毒剂','完整魔晶','【精铸】潮汐短匕','沉船古银币袋(25银)']},
{t:2,w:15,items:['中级生命药水','中级魔力药水','高纯度魔晶结晶','【魔导】沧溟长剑','【魔导】海雾轻甲','古代残缺符文']},
{t:3,w:5.5,items:['高级生命药水','宗师保底护符','【史诗】海王银纹战刃','【专长】残页·沉海秘卷','【低级经验药水】']},
{t:4,w:1.5,items:['太古圣遗铭片','【浓缩以太秘药】','【圣遗】海渊神恩圣钓竿(传闻残图)','太古星辉遗兵沉海线索']}
];
var RIFT_FISH_POOL={
0:[{n:'星鳞银鲦',p:3,mn:1,mx:3},{n:'浮雾透明虾鱼',p:4,mn:1,mx:4},{n:'琉璃灯鱼',p:4,mn:1,mx:3}],
1:[{n:'星翼浮鱼',p:14,mn:2,mx:8},{n:'棱镜小水母',p:16,mn:2,mx:6},{n:'紫雾晶鲈',p:18,mn:3,mx:10}],
2:[{n:'幽紫界隙鳗',p:50,mn:3,mx:12},{n:'折光水晶鲤',p:55,mn:4,mx:15},{n:'浮莲星纹鲷',p:60,mn:5,mx:18}],
3:[{n:'碎星棱镜锦鲤',p:200,mn:5,mx:18},{n:'虚空月鳞龙鱼',p:260,mn:8,mx:25}],
4:[{n:'界隙浮空龙鳐',p:1100,mn:20,mx:50},{n:'天裂星穹皇鲤',p:1300,mn:15,mx:40}]
};
var RIFT_TREAS_POOL=[
{t:0,w:46,items:['星辉碎矿片','魔兽碎晶','止血绷带','异界漂流玻璃瓶（空）','星液湿苔包']},
{t:1,w:30,items:['低级魔力药水','星液蒸馏纯露','完整魔晶','紫水晶','倒生玻璃柳风铃','异界漂流金属怀表（失灵彩蛋）']},
{t:2,w:16,items:['中级魔力药水','高纯度魔晶结晶','月长石','【魔导】星液琉璃坠','古代残缺符文','失落位面残页（异界秘闻）']},
{t:3,w:6.2,items:['高级魔力药水','星辉钻','宗师保底护符','【低级经验药水】','【专长】残页·星界观测录']},
{t:4,w:1.8,items:['太古圣遗铭片','【浓缩以太秘药】','高纯星辉钻','异界裂隙核心残片']}
];
var SKY_FISH_POOL={
0:[{n:'云羽银鲦',p:3,mn:1,mx:3},{n:'虹沫飞鱼',p:4,mn:1,mx:4},{n:'绵云小水母',p:4,mn:1,mx:3}],
1:[{n:'星铃浮游鱼',p:15,mn:2,mx:8},{n:'晴空琉璃鳗',p:18,mn:3,mx:10}],
2:[{n:'彩翼云海风鳐',p:55,mn:4,mx:15},{n:'碎星虹光云鲤',p:65,mn:5,mx:18}],
3:[{n:'天瀑玉鳞云龙鱼',p:240,mn:8,mx:24}],
4:[{n:'太古星穹云皇鳐',p:1250,mn:18,mx:45}]
};
var SKY_TREAS_POOL=[
{t:0,w:46,items:['云雾星尘砂','魔兽碎晶','止血绷带','云绒羽毛团']},
{t:1,w:30,items:['低级魔力药水','云顶星露茶','完整魔晶','月长石','云绒舒芙蕾松饼']},
{t:2,w:16,items:['中级魔力药水','高纯度魔晶结晶','反重力星辉碎片','【魔导】星轨引坠','古代残缺符文']},
{t:3,w:6.2,items:['高级魔力药水','星辉钻','宗师保底护符','【专长】残页·星穹古卷']},
{t:4,w:1.8,items:['太古圣遗铭片','高纯星辉钻','旧纪元星穹核心残片']}
];
var INF_FISH_POOL={
0:[{n:'炭壳赤虾',p:6,mn:1,mx:3},{n:'灰烬盲鳅',p:8,mn:1,mx:4},{n:'余烬火鲦',p:9,mn:1,mx:4}],
1:[{n:'熔鳞火鱼',p:28,mn:2,mx:9},{n:'赤渊骨晶鳗',p:34,mn:3,mx:12}],
2:[{n:'黑曜甲壳熔蟹',p:85,mn:4,mx:16},{n:'赤曜残金蚌',p:110,mn:5,mx:18}],
3:[{n:'焦铁炽焰渊鳐',p:360,mn:9,mx:28}],
4:[{n:'太古熔海赤鳞火龙鱼',p:1650,mn:20,mx:50}]
};
var INF_TREAS_POOL=[
{t:0,w:44,items:['精炼炭渊黑曜','红伞孢子','赤曜魂币袋(5赤币)','焦骨炙肉干']},
{t:1,w:30,items:['凝霜赤菌酿','幽火冥晶','赤曜魂币袋(15赤币)','红伞幽孢精华']},
{t:2,w:17,items:['精炼玄黑曜石','赤狱真火核','赤曜魂币袋(35赤币)','幽火引魂砂']},
{t:3,w:7.0,items:['冥渊残金碎粒','赤曜魂核','高阶幻形面具(遮掩体征)','【狱】蓝图残卷']},
{t:4,w:2.0,items:['冥渊残金','绯曜星髓','赤曜秘宝匣']}
];
function isInfernoWater(str){return /炽渊炼狱|赤狱|熔岩暗海|焦铁浮岛|暗砂渡口|灰河|灰烬熔炉/.test(String(str||''));}
function isRiftWater(str){return /界隙天坠湖|无源星湖|裂穹之镜|天坠湖/.test(String(str||''));}
function isSkyWater(str){return /悬空天瀑|虹环灵池|星陨悬庭|浮空岛|云海鱼池/.test(String(str||''));}
function fmtMoney(sil){sil=Math.max(0,Math.floor(sil));var g=Math.floor(sil/100),s=sil%100;return g>0?(g+'金'+(s>0?s+'银':'')):(s+'银');}
function parseGameMin(ts){
var m=String(ts||'').match(/(\d+)\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日[^\d]*(\d{1,2}):(\d{2})/);
if(!m)return null;
var y=parseInt(m[1],10),mo=parseInt(m[2],10),d=parseInt(m[3],10),h=parseInt(m[4],10),mi=parseInt(m[5],10);
return (((y*12+mo)*31+d)*24+h)*60+mi;
}
function getChatKey(){try{var c=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();return 'eld_fish_v1_'+String((c&&c.chatId)||'def');}catch(e){return 'eld_fish_v1_def';}}
function loadFishSt(st){
var k=getChatKey(),fs={stam:100,exhaustMin:null};
try{var raw=JSON.parse(_stLsGet(k)||'null');if(raw&&typeof raw.stam==='number')fs=raw;}catch(e){}
var curMin=parseGameMin(st.时间||''),hasFatigue=/垂钓疲惫/.test(st.状态||'');
if(fs.stam<=0&&fs.exhaustMin!=null&&curMin!=null&&(curMin-fs.exhaustMin)>=1440&&!hasFatigue){fs.stam=100;fs.exhaustMin=null;saveFishSt(fs);}
if(hasFatigue){fs.stam=0;if(fs.exhaustMin==null&&curMin!=null)fs.exhaustMin=curMin;}
return fs;
}
function saveFishSt(fs){try{_stLsSet(getChatKey(),JSON.stringify(fs));}catch(e){}}
function baitBagCnt(bag,b){
if(b.free)return 999;
var tot=bagHas(bag,b.n.replace(/【[^】]+】/g,''));
if(b.match){var ks=Object.keys(bag),mTot=0;for(var i=0;i<ks.length;i++){if(b.match.test(ks[i]))mTot+=bag[ks[i]]*(/诱饵罐/.test(ks[i])?3:1);}if(mTot>tot)tot=mTot;}
return tot;
}
function detectRod(st){
var rawBag=Array.isArray(st.随身物品)?st.随身物品:(typeof st.随身物品==='string'&&st.随身物品&&st.随身物品!=='空'&&st.随身物品!=='无'?st.随身物品.split(/[、,，;；|｜]/):[]);
var pool=[].concat(rawBag,st.武器?[st.武器]:[]);
var best=null,bestRank=-1;
for(var i=0;i<pool.length;i++){
var s=String(pool[i]||'');if(!/钓[竿杆]|鱼[竿杆]|渔[竿杆]|海王[竿杆]|碳木[竿杆]|导魔[竿杆]|发条[竿杆]|神[竿杆]|竹[竿杆]|木[竿杆]/.test(s)||/残图|图纸|线索|蓝图|传闻/.test(s))continue;
var rk=(s.indexOf('【圣遗】')!==-1||/圣钓竿/.test(s))?4:(s.indexOf('【史诗】')!==-1||/海王[竿杆]/.test(s))?3:(s.indexOf('【魔导】')!==-1||/导魔[竿杆]/.test(s))?2:(s.indexOf('【精铸】')!==-1||/碳木[竿杆]|发条[竿杆]/.test(s))?1:0;
if(rk>bestRank){bestRank=rk;best=s;}
}
var base=FISH_RODS[Math.max(0,bestRank)];
var seaLv=best?(/海之眷属\s*(?:Ⅲ|3|III)/i.test(best)?3:/海之眷属\s*(?:Ⅱ|2|II)/i.test(best)?2:/海之眷属/.test(best)?1:0):0;
var lureLv=best?(/诱鳞秘纹\s*(?:Ⅲ|3|III)/i.test(best)?3:/诱鳞秘纹\s*(?:Ⅱ|2|II)/i.test(best)?2:/诱鳞秘纹/.test(best)?1:0):0;
var calm=best?/静水凝神/.test(best):false;
return{hasRod:!!best,raw:best||base.n,rank:Math.max(0,bestRank),base:base,seaLv:seaLv,lureLv:lureLv,calm:calm};
}
function rollFishOnce(rod,bait,wth,hasLucky,poolType){
var fp=poolType==='inferno'?INF_FISH_POOL:(poolType==='sky'?SKY_FISH_POOL:(poolType==='rift'||poolType===true?RIFT_FISH_POOL:FISH_POOL)),tp=poolType==='inferno'?INF_TREAS_POOL:(poolType==='sky'?SKY_TREAS_POOL:(poolType==='rift'||poolType===true?RIFT_TREAS_POOL:TREAS_POOL));
var seaB=[0,0.6,1.2,2.0][rod.seaLv]||0,lureB=[0,0.8,1.6,2.5][rod.lureLv]||0;
var tRate=Math.min(5.0,+(rod.base.tb+bait.tb+seaB).toFixed(2));
var pRate=Math.min(10.0,+(rod.base.fb+bait.fb+lureB).toFixed(2));
var wBoost=/雷暴|暴雨|暴雪|极光|星雾/.test(wth||'')?1.15:1;
function doRoll(){
var r=Math.random()*100;
if(r<tRate){
var tw=0;for(var i=0;i<tp.length;i++)tw+=tp[i].w;
var x=Math.random()*tw,pick=tp[0];
for(var j=0;j<tp.length;j++){x-=tp[j].w;if(x<=0){pick=tp[j];break;}}
var itm=pick.items[Math.floor(Math.random()*pick.items.length)];
return{kind:'item',tier:pick.t,name:itm,kg:0,val:0,exp:FISH_EXP[pick.t]};
}
if(r<tRate+pRate){
var pr=Math.random()*100,ft=pr<(6*wBoost)?4:(pr<(26*wBoost)?3:2);
var ls=fp[ft],f=ls[Math.floor(Math.random()*ls.length)];
var kg=f.mn+Math.floor(Math.random()*(f.mx-f.mn+1));
return{kind:'fish',tier:ft,name:f.n,kg:kg,val:f.p*kg,exp:FISH_EXP[ft]};
}
var nf=Math.random()<(0.32+rod.rank*0.07)?1:0,nls=fp[nf],f0=nls[Math.floor(Math.random()*nls.length)];
var kg0=f0.mn+Math.floor(Math.random()*(f0.mx-f0.mn+1));
return{kind:'fish',tier:nf,name:f0.n,kg:kg0,val:f0.p*kg0,exp:FISH_EXP[nf]};
}
var a=doRoll();
if(hasLucky){var b=doRoll();if((b.kind==='item'?b.tier+0.5:b.tier)>(a.kind==='item'?a.tier+0.5:a.tier))a=b;}
return a;
}


function parseAuthRoster(st){
var plName='主角';try{var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(cx&&cx.name1)plName=cx.name1;}catch(e){}
var list=[{id:'player_main',role:'主角',field:'',name:plName,lv:Math.max(1,Number(st.等级)||1),race:String(st.种族||'纯血人族').trim(),job:String(st.职业||'未认证').trim(),bag:(Array.isArray(st.随身物品)?st.随身物品:[]).join(' '),status:String(st.状态||'')}];
[['伴侣','伴侣'],['队友','队友'],['仆从','仆从'],['奴隶','奴隶'],['坐骑','坐骑']].forEach(function(rf){
var arr=Array.isArray(st[rf[0]])?st[rf[0]]:[];
arr.forEach(function(str,idx){
var m=String(str||'').trim().match(/^([^{]+)\{([^}]+)\}$/);if(!m)return;
var p=m[2].split(/[|｜]/).map(function(x){return x.trim();});
var lvM=(p[1]||'').match(/(\d+)/),lv=lvM?parseInt(lvM[1],10):1;
var rjStr=String(p[2]||'').trim(),race=rjStr,job='未认证';
var kjs=['圣·龙之子','龙之子','圣·龙骑士','圣·战士','圣·游侠','圣·刺客','圣·法师','圣·咒术师','圣·祭司','龙骑士','战士','游侠','刺客','法师','咒术师','祭司','亚龙血脉','未认证','魔兽','野兽'];
for(var ki=0;ki<kjs.length;ki++){var jb=kjs[ki],re=new RegExp('^(.*?)\\s*·\\s*'+jb.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?:\\s*[（(][^）)]*[）)])?$');var rm=rjStr.match(re);if(rm){var bm=rjStr.match(/[（(]([^）)]+)[）)]$/);race=rm[1].trim()||'未知';job=bm?(jb+'（'+bm[1].trim()+'）'):jb;break;}}
list.push({id:rf[0]+'_'+idx+'_'+m[1].trim(),role:rf[1],field:'/'+rf[0],name:m[1].trim(),lv:lv,race:race,job:job,bag:(p[3]||'')+' '+(p[4]||''),status:''});
});
});
return list;
}
function getAuthRecFor(tid){try{return JSON.parse(_stLsGet(getAuthKey()+'_'+(tid==='player_main'?'':tid))||'null')||(tid==='player_main'?loadAuthRec():null);}catch(e){return null;}}
function saveAuthRecFor(tid,o){try{if(tid==='player_main')saveAuthRec(o);else _stLsSet(getAuthKey()+'_'+tid,JSON.stringify(o));}catch(e){}}
var AUTH_JOBS=[
{k:'战士',hp0:150,dh:35,mp0:30,dm:10,sk:'【战技】裂甲重斩(8MP)',hsk:'【圣技】圣光裂天斩(12MP·群)',hhp0:220,hdh:50,hmp0:50,hdm:16},
{k:'游侠',hp0:120,dh:25,mp0:45,dm:15,sk:'【战技】疾风连射(8MP)',hsk:'【圣技】辉光流星矢(12MP)',hhp0:175,hdh:38,hmp0:70,hdm:22},
{k:'刺客',hp0:115,dh:25,mp0:50,dm:15,sk:'【战技】淬毒突刺(10MP)',hsk:'【圣技】圣裁影袭(14MP)',hhp0:165,hdh:36,hmp0:75,hdm:24},
{k:'法师',hp0:90,dh:18,mp0:90,dm:35,sk:'【魔法】元素火球(12MP)',hsk:'【圣技】炽阳神罚炮(16MP)',hhp0:135,hdh:28,hmp0:135,hdm:50},
{k:'咒术师',hp0:95,dh:20,mp0:85,dm:32,sk:'【咒术】暗影侵蚀(12MP)',hsk:'【圣技】净世圣言烙印(16MP)',hhp0:140,hdh:30,hmp0:125,hdm:46},
{k:'祭司',hp0:110,dh:22,mp0:80,dm:30,sk:'【神术】微光治愈(15MP)',hsk:'【圣技】神恩大圣愈(18MP·群)',hhp0:160,hdh:34,hmp0:120,hdm:45}
];
function getAuthKey(){try{var c=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();return 'eld_jobauth_v1_'+String((c&&c.chatId)||'def');}catch(e){return 'eld_jobauth_v1_def';}}
function loadAuthRec(){try{return JSON.parse(_stLsGet(getAuthKey())||'null');}catch(e){return null;}}
function saveAuthRec(o){try{_stLsSet(getAuthKey(),JSON.stringify(o));}catch(e){}}

var BRANCH_DATA={
'战士':[
{n:'盾剑壁垒',w:'剑/斧/锤+盾',fx:'克制轻刃/常规弓弩(攻+15%/受-15%)',sks:[[5,'【战技】举盾猛击(14MP)'],[15,'【战技】不动铁壁阵(22MP·群)'],[25,'【奥义】狮心壁垒反击剑(62MP·群)']]},
{n:'重刃破甲',w:'双手重剑/战斧/重锤',fx:'克制盾剑壁垒/重甲(攻+20%/穿甲20%)',sks:[[5,'【战技】裂地碎甲劈(18MP)'],[15,'【战技】重岳崩山砸(24MP)'],[25,'【奥义】陨岳裂空斩(62MP·群)']]},
{n:'长柄控距',w:'长枪/战戟/骑枪',fx:'克制重刃破甲/冲锋魔兽(攻+15%/首轮压敌-15%)',sks:[[5,'【战技】长锋横扫阵(16MP·群)'],[15,'【战技】回马贯阵枪(22MP)'],[25,'【奥义】苍穹裂阵长枪舞(64MP·群)']]},
{n:'灵巧轻刃',w:'细剑/轻剑/弯刀',fx:'克制长柄/法系(攻+15%/对长柄重刃12%闪避)',sks:[[5,'【战技】燕返双连闪(14MP)'],[15,'【战技】灵剑破隙舞(22MP)'],[25,'【奥义】绯刃千影绝舞(62MP)']]}
],
'游侠':[
{n:'苍穹狙击',w:'长弓/猎弓',fx:'对无盾/轻甲+15%伤，狙击必挂流血',sks:[[5,'【战技】追风穿心矢(16MP)'],[15,'【战技】贯风星坠矢(24MP)'],[25,'【奥义】星辉贯云矢(64MP)']]},
{n:'荒野驯猎',w:'猎弓/猎刀/钓竿',fx:'对魔兽/亚龙+15%伤，我方兽宠坐骑+15%',sks:[[5,'【战技】裂风狩兽箭(14MP)'],[15,'【战技】百兽共鸣合击(22MP·群)'],[25,'【奥义】荒野兽王围猎矢(64MP·群)']]},
{n:'机巧弩铳',w:'连发弩/魔导火铳',fx:'无视盾剑格挡，对重甲+15%穿甲',sks:[[5,'【战技】连发穿甲齐射(16MP)'],[15,'【战技】爆裂齿轮箭雨(24MP·群)'],[25,'【奥义】星轨魔导炮轰击(66MP·群)']]}
],
'刺客':[
{n:'暗影绝杀',w:'双匕/暗刃',fx:'首回合/破隐+25%伤，对法系+15%',sks:[[5,'【战技】瞬影封喉刃(18MP)'],[15,'【战技】影袭连斩(22MP)'],[25,'【奥义】无光终幕影杀(66MP)']]},
{n:'毒刃机关',w:'淬毒匕/暗器手弩',fx:'毒与流血升至7%并降敌受疗20%',sks:[[5,'【战技】蚀骨毒雾弹(16MP·群)'],[15,'【战技】千毒引爆刃(22MP)'],[25,'【奥义】万毒绝息灭杀阵(65MP·群)']]},
{n:'决斗剑舞',w:'细剑/双镰/餐刃',fx:'常驻12%闪避，对长柄/法系+15%',sks:[[5,'【战技】绯影华尔兹(14MP)'],[15,'【战技】双刃绝命交错(22MP)'],[25,'【奥义】月下玫瑰剑舞曲(64MP)']]}
],
'法师':[
{n:'元素轰炸',w:'元素法杖/魔典',fx:'群攻溅射升至75%(受刺客伤+10%)',sks:[[5,'【魔法】爆炎火雨(18MP·群)'],[15,'【魔法】炽雷天罚阵(24MP·群)'],[25,'【大魔法】炼狱星火天坠(75MP·群)']]},
{n:'冰霜控场',w:'冰晶法杖/魔典',fx:'冰控率+20%并附迟缓(敌伤-10%)',sks:[[5,'【魔法】凛冬冰棺锁(20MP)'],[15,'【魔法】霜晶碎裂爆(24MP·群)'],[25,'【大魔法】绝对零度永冻域(72MP·群)']]},
{n:'秘法护阵',w:'星辉权杖/折扇',fx:'护盾+20%且破盾反震15%',sks:[[5,'【魔法】星辰奥术盾(18MP·群)'],[15,'【魔法】风障折射星环(22MP·群)'],[25,'【大魔法】太古星穹圣域阵(72MP·群)']]}
],
'咒术师':[
{n:'血魅惑心',w:'魔典/折扇/宝珠',fx:'吸血升至38%',sks:[[5,'【咒术】猩红蚀心咒(16MP)'],[15,'【咒术】迷梦魅惑领域(22MP·群)'],[25,'【奥义】绯月惑心盛宴(68MP·群)']]},
{n:'封印削弱',w:'法典/银鞭/权杖',fx:'封控率+25%且破招附15%真伤',sks:[[5,'【咒术】沉默禁魔印(16MP)'],[15,'【咒术】失序律令枷锁(24MP)'],[25,'【奥义】太古律法终焉封(70MP·群)']]},
{n:'死灵唤骨',w:'骨铃/死灵杖',fx:'死灵毒升至7%且穿甲15%',sks:[[5,'【咒术】蚀魂腐骨咒(18MP)'],[15,'【咒术】骸骨尖刺牢笼(24MP·群)'],[25,'【奥义】灾厄凋零咏叹(70MP·群)']]}
],
'祭司':[
{n:'晨曦纯愈',w:'祈祷圣杖/法典',fx:'全治疗量+20%',sks:[[5,'【神术】晨露圣光愈(16MP)'],[15,'【神术】生命圣泉咏叹(26MP·群)'],[25,'【奥义】神圣复苏圣咏(65MP·群)']]},
{n:'圣盾结界',w:'圣杖/竖琴/圣徽',fx:'护盾+20%且盾阵抗群伤-10%',sks:[[5,'【神术】圣辉穹顶盾(20MP·群)'],[15,'【神术】白百合绝对结界(28MP·群)'],[25,'【奥义】天穹圣域大庇护(68MP·群)']]},
{n:'战牧惩戒',w:'战锤/钝器/圣矛',fx:'惩戒神术与钝击伤+35%·破魔15%·圣力灌注·治疗+15%',sks:[[5,'【神术】破魔战锤光击(16MP)'],[15,'【神术】净世圣光贯枪(26MP)'],[25,'【奥义】炽阳圣裁天罚锤(70MP·群)']]}
],
'猎魔人':[
{n:'狼学派',w:'钢/银双剑＋五印徽记',fx:'剑伤+8%·法印强度+12%·活力回复+5/回合',sks:[[5,'【战技】狼牙剑印斩(14MP)'],[15,'【战技】白狼连环旋斩(22MP·群)'],[25,'【奥义】凯尔莫罕终焉双斩(64MP)']]},
{n:'猫学派',w:'钢/银双剑＋轻甲',fx:'轻甲暴击+12%·暴伤+20%·闪避+8%',sks:[[5,'【战技】猫影瞬步连刃(14MP)'],[15,'【战技】迅猫割喉绝击(22MP)'],[25,'【奥义】绯猫影刃终舞(64MP)']]},
{n:'狮鹫学派',w:'钢/银双剑＋五印法焦',fx:'法印强度+28%·活力回复+12/回合',sks:[[5,'【战技】狮鹫双印共振(16MP·群)'],[15,'【战技】秘印超载爆破(24MP·群)'],[25,'【奥义】五印归一·狂猎裁决(68MP·群)']]},
{n:'熊学派',w:'钢/银双剑＋重甲',fx:'开战+1肾上腺素·昆恩+25%·重甲减伤8%且免活力惩罚',sks:[[5,'【战技】拜年重劈(14MP)'],[15,'【战技】巨熊破盾怒斩(22MP)'],[25,'【奥义】凛冬熊王碎岳斩(64MP·群)']]}
]
};
var EST_BLD=[
{k:'farm',n:'良田麦海',ic:'🌾',man:8,cost:18,rev:250,upk:20,food:300,unit:'产粮',uQty:300,uSuff:'KG',good:'优质小麦(50KG/袋)',gQty:6,gVal:40,desc:'周产+300KG粮并贡献田赋，防断粮'},
{k:'horse',n:'战马牧场',ic:'🐎',man:6,cost:30,rev:350,upk:50,food:0,unit:'存马',uQty:12,uSuff:'匹马',good:'精良军马',gQty:1,gVal:280,desc:'繁育军马，降骑兵招募费30%并产军马入公仓'},
{k:'pasture',n:'畜牧牧场',ic:'🐑',man:6,cost:24,rev:300,upk:30,food:120,unit:'存畜',uQty:40,uSuff:'头',good:'精纺羊毛与奶酪箱',gQty:2,gVal:95,desc:'周产奶肉羊毛与辅粮(+120KG/周)'},
{k:'vine',n:'月光葡萄园',ic:'🍇',man:8,cost:45,rev:600,upk:80,food:0,unit:'产酒',uQty:2,uSuff:'桶酒',good:'月光陈酿葡萄酒',gQty:2,gVal:240,desc:'酿造名酒入公仓，宴客或调拨商行+60%暴利'},
{k:'herb',n:'药草温室',ic:'🌿',man:5,cost:40,rev:500,upk:70,food:0,unit:'产草',uQty:4,uSuff:'捆草',good:'高纯炼金药草捆',gQty:4,gVal:90,desc:'产炼金药草入公仓，自家炼金工坊+15%成功率'},
{k:'forge',n:'锻造熔炉',ic:'⚒️',man:5,cost:45,rev:300,upk:60,food:0,unit:'工坊',uQty:1,uSuff:'座炉',good:'精炼寒铁锭',gQty:2,gVal:120,desc:'自家锻造工坊+15%成功率，免费修私兵装备'},
{k:'quarry',n:'伐木采石场',ic:'🪵',man:10,cost:25,rev:280,upk:40,food:0,unit:'建材',uQty:1,uSuff:'处',good:'精选建筑石木箱',gQty:2,gVal:85,desc:'新建/扩建其他设施造价永久 -15%'},
{k:'market',n:'领地集市',ic:'🏪',man:8,cost:55,rev:450,upk:80,food:0,unit:'商税',uQty:1,uSuff:'市',good:'',gQty:0,gVal:0,desc:'周繁荣+2，过境商税随繁荣度倍增'},
{k:'barrack',n:'骑士兵营',ic:'🛡️',man:4,cost:40,rev:0,upk:100,food:0,unit:'编制',uQty:20,uSuff:'席',desc:'守备私兵编制上限 +20人，支持战阵演训'},
{k:'dtower',n:'驯龙高塔',ic:'🐉',man:6,cost:120,rev:0,upk:150,food:0,unit:'龙坪',uQty:1,uSuff:'塔',desc:'圣·龙骑士/契约真龙起降高塔，威慑宵小'}
];
var BLD_BLD=[
{k:'cellar',n:'恒温地下血窖',ic:'🍷',man:4,cost:38,rev:550,upk:70,food:2,unit:'产血酒',uQty:2,uSuff:'瓶/周',good:'百年绯红蔷薇血酒',gQty:2,gVal:220,desc:'每周窖藏百年血酒入公仓，解血渴且暴利'},
{k:'bmanor',n:'采血庄园',ic:'🩸',man:8,cost:24,rev:360,upk:35,food:4,unit:'供血',uQty:4,uSuff:'份/周',good:'保鲜红露血浆瓶',gQty:3,gVal:80,desc:'温和庇护采血领民，稳定供应血税与新鲜血源'},
{k:'ward',n:'暗影警戒结界塔',ic:'🌑',man:4,cost:42,rev:150,upk:60,food:0,unit:'结界',uQty:1,uSuff:'座',good:'',gQty:0,gVal:0,desc:'遮蔽圣殿侦查并预警猎魔人与审判庭突袭'},
{k:'bats',n:'黑曜蝠巢',ic:'🦇',man:4,cost:36,rev:100,upk:75,food:0,unit:'卫队',uQty:20,uSuff:'席',good:'',gQty:0,gVal:0,desc:'夜行卫队编制上限 +20人，暗夜侦察范围翻倍'},
{k:'shade',n:'遮阳秘银回廊',ic:'☂️',man:4,cost:32,rev:120,upk:45,food:0,unit:'廊道',uQty:1,uSuff:'段',good:'',gQty:0,gVal:0,desc:'血堡全域白昼免烈日灼烧与倦怠，周威望 +1'},
{k:'canal',n:'沉钟暗渠私港',ic:'🕯️',man:6,cost:55,rev:680,upk:90,food:0,unit:'暗线',uQty:1,uSuff:'港',good:'圣都暗渠走私奇货',gQty:2,gVal:260,desc:'直通圣都与夜宴王都暗渠，高溢价销赃与情报'},
{k:'bstudy',n:'血法秘仪书斋',ic:'🔮',man:4,cost:45,rev:280,upk:65,food:0,unit:'工坊',uQty:1,uSuff:'斋',good:'血法浓缩魔晶粉',gQty:2,gVal:140,desc:'血堡专属炼金/附魔工坊（成功率 +15%）'},
{k:'ball',n:'绯月假面宴会厅',ic:'🌹',man:6,cost:50,rev:420,upk:85,food:0,unit:'宴厅',uQty:1,uSuff:'厅',good:'',gQty:0,gVal:0,desc:'周威望 +3，举办血族夜宴提升血庭声望'}
];
var SHP_BLD=[
{k:'branch',n:'跨城分号',ic:'🏪',man:4,cost:30,rev:480,upk:70,food:0,unit:'铺面',uQty:1,uSuff:'间',good:'各地特产礼盒',gQty:2,gVal:130,desc:'拓展跨城零售网络，稳步提升周营业额'},
{k:'wagon',n:'魔导货车队',ic:'🐎',man:4,cost:28,rev:420,upk:60,food:0,unit:'运力',uQty:1,uSuff:'队',good:'跨陆大宗商货箱',gQty:2,gVal:160,desc:'扩大跨区货运吞吐量，每周产商货入公仓'},
{k:'escort',n:'常备护镖营',ic:'🛡️',man:4,cost:34,rev:0,upk:80,food:0,unit:'护卫',uQty:12,uSuff:'人',good:'',gQty:0,gVal:0,desc:'大幅降低商道劫匪风险，护卫编制 +12人'},
{k:'black',n:'黑市暗线',ic:'🕯️',man:4,cost:36,rev:580,upk:85,food:0,unit:'暗渠',uQty:1,uSuff:'线',good:'黑市稀缺违禁件',gQty:1,gVal:280,desc:'高暴利走私违禁古物与魔晶，须防检控司稽查'},
{k:'vault',n:'寄售珍宝阁',ic:'💎',man:3,cost:42,rev:500,upk:75,food:0,unit:'展柜',uQty:1,uSuff:'阁',good:'',gQty:0,gVal:0,desc:'自家工坊造物免抽成寄售 (+20%售价 · 限每周3–5件防滞销)'},
{k:'cold',n:'恒温酒药冷库',ic:'🧊',man:3,cost:32,rev:320,upk:50,food:0,unit:'冷库',uQty:1,uSuff:'库',good:'冰镇珍稀鲜货箱',gQty:2,gVal:140,desc:'鲜鱼、药草与极北冰块保鲜不坏，利润+15%'},
{k:'mirror',n:'跨城传讯镜',ic:'🪞',man:2,cost:48,rev:350,upk:65,food:0,unit:'商脉',uQty:1,uSuff:'镜',good:'',gQty:0,gVal:0,desc:'周商脉 +3，提前捕捉各地紧缺行情'},
{k:'dock',n:'远洋联营船席',ic:'⚓',man:5,cost:65,rev:760,upk:110,food:0,unit:'航线',uQty:1,uSuff:'席',good:'外海香料珍宝箱',gQty:2,gVal:310,desc:'直通东海外海与领地公仓调货 (+60%跨陆溢价)'}
];
var DRG_BLD=[
{k:'dforge',n:'熔岩锻炉',ic:'🔥',man:5,cost:45,rev:480,upk:70,food:0,unit:'工坊',uQty:1,uSuff:'炉',good:'北境寒铁龙锻锭',gQty:2,gVal:180,desc:'引火山地火淬炼，自家龙巢锻造工坊成功率 +15%'},
{k:'adome',n:'极光温巢',ic:'❄️',man:4,cost:42,rev:420,upk:60,food:0,unit:'暖穹',uQty:1,uSuff:'座',good:'极光寒霜魔晶',gQty:2,gVal:170,desc:'透明冰晶恒温穹顶，自家炼金/附魔工坊成功率 +15%'},
{k:'hotspr',n:'地热灵泉',ic:'♨️',man:3,cost:30,rev:320,upk:40,food:0,unit:'温巢',uQty:1,uSuff:'泉',good:'熔岩暖玉暖手石',gQty:2,gVal:120,desc:'舒缓极寒并吸引拉弥亚/雪狐商客，周龙威 +2'},
{k:'hatch',n:'龙巢孵育池',ic:'🥚',man:4,cost:50,rev:300,upk:75,food:0,unit:'孵育',uQty:2,uSuff:'蛋',good:'高纯龙晶碎簇',gQty:2,gVal:190,desc:'安全收容孵化野生亚龙蛋，亚龙护卫编制上限 +15'},
{k:'dmarket',n:'宝窟外市',ic:'💎',man:5,cost:55,rev:720,upk:90,food:0,unit:'商脉',uQty:1,uSuff:'市',good:'极北冰火珍货箱',gQty:2,gVal:260,desc:'《金秤公约》特许驼铃外市，周收高额魔晶税'},
{k:'dwatch',n:'高空龙哨',ic:'🪽',man:4,cost:36,rev:120,upk:65,food:0,unit:'警戒',uQty:1,uSuff:'哨',good:'',gQty:0,gVal:0,desc:'联结地热升流航道预警偷蛋贼与龙骑团，龙卫战力强化'},
{k:'daltar',n:'星辉龙眠坛',ic:'✨',man:3,cost:70,rev:350,upk:85,food:0,unit:'龙眠',uQty:1,uSuff:'坛',good:'太古星辉晶粉',gQty:1,gVal:320,desc:'强化高阶【龙眠】修行(8h额外+6%EXP)并周龙威 +3'}
];
var SUP_LAWS=[
{n:'《忠诚誓约法》',d:'严禁通敌叛国、私联永夜魔境或煽动反叛帝国（违者逆罪削爵抄产处斩）。'},
{n:'《圣约禁邪法》',d:'严禁私设深渊祭坛、炼制亡灵军团或窝藏残星邪教（违者押审判庭黑曜地牢）。'},
{n:'《护使尊圣法》',d:'严禁擅杀皇室特使、检控御史与圣裔尊位（违者直列帝国最高通缉）。'},
{n:'《公民人身保护法》',d:'严禁强掳或非法奴役持牌帝国公民与合法归化亚人（违者按重罪削爵罚产）。'},
{n:'《契约人权与禁虐圣法》',d:'白石公馆专属女仆与晨露契约所自愿契约奴均实行终身唯一主人制、严禁退换转卖，严禁任何非自愿虐待或折磨（违者按帝国重罪削爵押入铁棘塔）。'}
];
var BLOOD_SUP_LAWS=[
{n:'《禁食同类律》',d:'严禁吸食同为纯血/受拥绯红血族之血（违者触发 35% 血脉反噬并遭猩红议会处决）。'},
{n:'《夜幕隐匿律》',d:'严禁在人族大城肆意屠戮暴露血巢招惹白荆棘圣殿远征军（违者削夺血爵）。'},
{n:'《暗渠保密律》',d:'严禁向外族泄露沉钟暗渠、血雾带坐标与血庭密道（违者由血律裁决团追杀）。'},
{n:'《血庭尊序律》',d:'严禁违抗永夜猩红之母与猩红圣约议会最高法令（违者剥夺血堡封地）。'}
];
var SHP_SUP_LAWS=[
{n:'《金秤驼铃公约》',d:'严禁持牌商行伪造银币或克扣金秤标尺（违者全大陆商会联合封杀）。'},
{n:'《护商不斩令》',d:'各域商路互保驼铃商队，违约伏击合法商队将遭雇佣兵与领主联军清剿。'}
];
var DRG_SUP_LAWS=[
{n:'《龙血尊严律》',d:'严禁在极北龙巢内以铁链鞍具奴役同脉真龙或勾结帝国北线龙骑团偷窃龙蛋（违者遭蒂娜皇室三大龙兵团清剿）。'},
{n:'《极北守望律》',d:'极北各龙巢领主在雪线遭袭或异界灾厄爆发时须响应赤焰王庭召集（护卫极北冻原共荣）。'}
];
var LOC_LAWS=[
{cat:'税赋令',opts:[
{n:'轻税仁政',fx:'总收入 -20%｜周民心 +4｜周繁荣 +1',d:'减轻领民田赋负担，极易迈入【万民归心】吸引周边流民投奔。',revM:0.8,upkM:1,mor:+4,pro:+1},
{n:'标准什二税',fx:'总收入基准｜周民心 +0｜收支稳健',d:'沿袭圣辉帝国通用什二税制，民心平稳无额外波动。',revM:1.0,upkM:1,mor:0,pro:0},
{n:'苛捐重税',fx:'总收入 +40%｜周民心 -8｜周繁荣 -1',d:'竭泽而渔榨取高额周税；若民心跌破40触发怠工，跌破20将引发暴动或督查院弹劾！',revM:1.4,upkM:1,mor:-8,pro:-1}
]},
{cat:'族群令',opts:[
{n:'纯血清律',fx:'周民心 +1｜保守派贵族与教廷好感提升',d:'仅招收纯血帝国公民定居，治安单纯但人口扩张较慢。',revM:1.0,upkM:1,mor:+1,pro:0},
{n:'亚人特区',fx:'农牧收入 +12%｜每周自发增员 +2人｜周繁荣 +1',d:'合法接纳持牌猫/犬/兔/鹿裔定居务农侦察，快速补足设施人手缺口。',revM:1.12,upkM:1,mor:+1,pro:+1},
{n:'灰线招贤',fx:'工坊与商税 +25%｜督查院/审判庭暗访警戒上升',d:'暗中延揽矮人、赤狐乃至异族秘匠入驻领地，暴利但须谨防巡查官贝拉突查。',revM:1.25,upkM:1,mor:0,pro:+2}
]},
{cat:'治安令',opts:[
{n:'明法赏罚',fx:'周民心 +2｜领地治安稳定',d:'依帝国总法公正断案，领民安居乐业、盗贼敛迹。',revM:1.0,upkM:1,mor:+2,pro:0},
{n:'私狱劳役',fx:'总维护支出 -25%｜周民心 -3',d:'将抓获的匪徒与哥布林关入城堡地牢充作修路开荒苦役，大降维护成本。',revM:1.0,upkM:0.75,mor:-3,pro:0},
{n:'严酷特权',fx:'总维护支出 -15%｜周民心 -6｜督查院高危预警',d:'推行领主铁腕酷刑统治，压榨劳力但极易积累民怨并招来封地督查院调查。',revM:1.0,upkM:0.85,mor:-6,pro:-1}
]},
{cat:'产业令',opts:[
{n:'免税自由集市',fx:'周繁荣 +3｜商税 +15%｜人头基础税 -5%',d:'吸引七大陆行商落脚交易，加速提升领地繁荣度。',revM:1.08,upkM:1,mor:+1,pro:+3},
{n:'名酒药草专营',fx:'葡萄园与药草温室收入 +30%',d:'由领主府统一收购并直供圣都/奥蕾莉亚，高附加值产业暴涨。',revM:1.0,upkM:1,mor:0,pro:+1,specBoost:1.3},
{n:'骑士演武津贴',fx:'守备私兵战力 +1阶｜军饷支出 +20%',d:'重金操练领地卫队，战时入[BattleStart]军势战斗力大幅跃升。',revM:1.0,upkM:1.2,mor:+1,pro:0}
]}
];
var BLOOD_LOC_LAWS=[
{cat:'采血令',opts:[
{n:'温和采血令',fx:'血税 -15%｜周威望 +4｜采血领民忠诚稳固',d:'按月定量献血抵税并赐予丰厚口粮与庇护，领民心甘情愿追随血堡。',revM:0.85,upkM:1,mor:+4,pro:+1},
{n:'标准血税令',fx:'血税基准｜周威望 +0｜秩序平稳',d:'沿袭绯月血庭传统献血额度，收支与威望平衡。',revM:1.0,upkM:1,mor:0,pro:0},
{n:'猩红榨血令',fx:'血税 +38%｜周威望 -7｜高暴动与逃亡风险',d:'高频强行抽血榨干庄园，暴利但极易招来血猎清剿与领民逃散。',revM:1.38,upkM:1,mor:-7,pro:-1}
]},
{cat:'夜幕令',opts:[
{n:'隐匿夜幕令',fx:'维护 -10%｜极低圣殿暴露风险',d:'严格管制夜行卫队与血奴外出，隐秘发育。',revM:1.0,upkM:0.9,mor:+1,pro:0},
{n:'假面沙龙令',fx:'周威望 +3｜收入 +15%',d:'定期邀各方血族贵族赴宴品酒，扩充人脉与高价酒贸。',revM:1.15,upkM:1.05,mor:+3,pro:+2},
{n:'暗渠商通令',fx:'收入 +25%｜暗渠走私暴利',d:'借沉钟暗渠大肆向人族黑市输出血酒与魔晶，须防血律裁决团抽查。',revM:1.25,upkM:1.05,mor:0,pro:+2}
]}
];
var SHP_LOC_LAWS=[
{cat:'商道令',opts:[
{n:'薄利多销',fx:'周商誉 +4｜净利 -10%',d:'以公道口碑迅速抢占市场，商誉高阶触发客流红利。',revM:0.9,upkM:1,mor:+4,pro:+2},
{n:'金秤守信',fx:'商誉稳健｜收入基准',d:'严格遵循金秤商约，全大陆各城邦畅行无阻。',revM:1.0,upkM:1,mor:+1,pro:+1},
{n:'暴利囤奇',fx:'收入 +35%｜周商誉 -5',d:'逢灾哄抬紧缺货价，短期暴富但易遭公会投诉与同行抵制。',revM:1.35,upkM:1,mor:-5,pro:0}
]},
{cat:'渠道令',opts:[
{n:'良心商道',fx:'周商誉 +2｜零稽查风险',d:'专注合法特产与工艺寄售，深受领主与市政厅欢迎。',revM:1.0,upkM:1,mor:+2,pro:+1},
{n:'特产跨区专营',fx:'收入 +18%｜周商脉 +2',d:'打通极北/沙海/林海跨区高差价商线。',revM:1.18,upkM:1.05,mor:0,pro:+2},
{n:'灰帆暗渠走私',fx:'收入 +30%｜检控司稽查警戒上升',d:'暗中经手违禁古物、龙鳞与黑市秘药，暴利高危。',revM:1.3,upkM:1.05,mor:-3,pro:+2}
]}
];
var DRG_LOC_LAWS=[
{cat:'宝窟税律',opts:[
{n:'仁厚庇护令',fx:'总收入 -15%｜周龙威 +4｜受庇亚龙忠诚极高',d:'轻税善待龙巢内的雪狐匠人与受庇亚龙，极易吸引流浪亚龙归附。',revM:0.85,upkM:1,mor:+4,pro:+1},
{n:'龙威威严',fx:'总收入基准｜周龙威 +1｜秩序平稳',d:'沿袭蒂娜皇室古制征收魔晶与宝窟供奉，威严稳固。',revM:1.0,upkM:1,mor:+1,pro:0},
{n:'霸道夺珍令',fx:'总收入 +35%｜周龙威 -6｜外客戒惧',d:'重征过境商队奇珍与魔晶矿税，暴利但令雪狐与驼铃商队却步。',revM:1.35,upkM:1,mor:-6,pro:-1}
]},
{cat:'外市令',opts:[
{n:'善待受庇亚龙',fx:'周龙威 +2｜维护 -10%',d:'禁止在龙巢内歧视劣血亚龙，提升龙卫与巡哨凝聚力。',revM:1.0,upkM:0.9,mor:+2,pro:+1},
{n:'外客献晶入市',fx:'收入 +20%｜周龙威 +1',d:'开放驼铃外市欢迎人族/矮人/拉弥亚奇商以美酒甜点换寒铁魔晶。',revM:1.2,upkM:1.05,mor:+1,pro:+2},
{n:'闭巢潜修令',fx:'维护 -20%｜龙眠潜修清静',d:'谢绝外客打扰，缩减开支专注宝窟潜修与龙巢防御。',revM:0.9,upkM:0.8,mor:+1,pro:0}
]}
];

var SHOP_TYPES=[
{id:'smith',ic:'⚔️',n:'武器防具工坊',craft:'锻造/附魔',craftTab:'forge',craftRe:/锻造|铁匠|附魔|铭文/,craftMentor:'铁砧堡铁匠铺 / 圣都黑炉街工坊',baseRev:48,margin:0.38,hook:'承接冒险者修甲、开刃与铭文急单，黑炉街/要塞地段客流加成 +25%',goods:['【精铸】精钢武器','【精铸】护胸甲','矮人磨刀修甲包','附魔铭文石']},
{id:'alch',ic:'🧪',n:'炼金魔药屋',craft:'炼金',craftTab:'alchemy',craftRe:/炼金|魔药|药师/,craftMentor:'奥蕾莉亚炼金塔 / 科洛诺斯学院',baseRev:44,margin:0.42,hook:'可与大圣堂施疗院或佣兵团签周供药单，战事/地牢热潮期销量暴涨',goods:['高级生命药水','圣光解咒露','岩肤护盾合剂','龙息抗性合剂']},
{id:'cafe',ic:'🍰',n:'甜点茶肆 · 特色酒馆',craft:'料理',craftTab:'cook',craftRe:/料理|烹饪|厨师|酿酒/,craftMentor:'圣都甜点街 / 银溪渡橡木酒馆',baseRev:40,margin:0.44,hook:'街区客流最稳，附带【风闻情报采集】与熟客闲聊奇遇',goods:['蜜烤羊排与麦酒','绯铃花蜜千层酥','雪兔酿微醺特调','龙焰炙烤串']},
{id:'lux',ic:'💍',n:'奇珍饰品 · 华服裁缝阁',craft:'裁缝/镶嵌',craftTab:'tailor',craftRe:/裁缝|织造|附魔|镶嵌|珠宝/,craftMentor:'维尔薇特丝绸阁 / 圣都贵妇沙龙',baseRev:56,margin:0.46,hook:'客单价与毛利双冠，节庆期间与圣都/海港贵妇圈极易触发爆单',goods:['镶宝秘银饰品','星绸定制礼服','精灵织雾披风','玫瑰香薰礼盒']},
{id:'mount',ic:'🐎',n:'宠兽 · 坐骑驿坊',craft:'驯兽/锻造',craftTab:'forge',craftRe:/锻造|驯兽|铁匠|皮匠/,craftMentor:'战歌原野马场 / 铁砧堡鞍具坊',baseRev:46,margin:0.39,hook:'主营马铠马鞍与战马/魔宠寄养，商道枢纽与边陲开拓带刚需',goods:['【精铸】钢片战马铠','双人军用鞍具','魔兽营养草料','驯兽哨与护蹄铁']},
{id:'pawn',ic:'🗝️',n:'暗巷杂货 · 黑市典当行',craft:'鉴宝/技师',craftTab:'tech',craftRe:/技师|机关|锻造|附魔|鉴宝/,craftMentor:'罗布尔沉钟暗市 / 黑礁湾拍卖行',baseRev:58,margin:0.48,hook:'罗布尔/黑礁湾/枯骨沙峡专属：收售孤品遗物免皇室税，高利伴暗巷风波',goods:['古遗迹残片','无主魔导配件','匿踪披风与伪造路引','绝版奇珍孤品']}
];
var SHOP_ZONES=[
{id:'holy_cap',nodeId:'holy_cap',city:'圣都',aliases:/圣都|银辉王都|帝都|白百合/,n:'圣都 · 圣辉商贸街',rent:25,buy:520,mult:1.55,tax:0.12},
{id:'aurelia',nodeId:'aurelia',city:'奥蕾莉亚',aliases:/奥蕾莉亚/,n:'奥蕾莉亚 · 魔导学街',rent:18,buy:360,mult:1.30,tax:0.09},
{id:'robul',nodeId:'robul',city:'罗布尔',aliases:/罗布尔|沉钟/,n:'罗布尔 · 沉钟商巷',rent:16,buy:320,mult:1.25,tax:0.04},
{id:'silveranchor',nodeId:'silveranchor',city:'银锚湾',aliases:/银锚湾|银锚|东海大港/,n:'银锚湾 · 海港长街',rent:16,buy:320,mult:1.25,tax:0.05},
{id:'crimson_desert',nodeId:'crimson_desert',city:'绯砂绿洲',aliases:/绯砂绿洲|绯砂/,n:'绯砂绿洲 · 沙舟商市',rent:16,buy:320,mult:1.25,tax:0.05},
{id:'mirror_lake',nodeId:'mirror_lake',city:'银溪渡',aliases:/银溪渡|银溪/,n:'银溪渡 · 中环商道街',rent:12,buy:240,mult:1.05,tax:0.08},
{id:'bell_city',nodeId:'bell_city',city:'晨钟城',aliases:/晨钟城|晨钟/,n:'晨钟城 · 钟楼市集',rent:12,buy:240,mult:1.05,tax:0.08},
{id:'anvil',nodeId:'anvil',city:'铁砧堡',aliases:/铁砧堡|铁砧|黑炉/,n:'铁砧堡 · 黑炉匠街',rent:10,buy:200,mult:1.10,tax:0.06},
{id:'silverfrost',nodeId:'silverfrost',city:'银霜镇',aliases:/银霜镇|银霜/,n:'银霜镇 · 雪线商坊',rent:10,buy:200,mult:1.00,tax:0.06},
{id:'oak_town',nodeId:'oak_town',city:'橡木镇',aliases:/橡木镇|橡木/,n:'橡木镇 · 边陲集市',rent:6,buy:120,mult:0.85,tax:0.05}
];
function resolveShopZone(sh,st){
var zId=sh&&sh.zoneId||'';
var exact=SHOP_ZONES.find(function(z){return z.id===zId;});
if(exact)return exact;
var probe=String((sh&&sh.name)||'')+' '+String((sh&&sh.rawZone)||'');
for(var i=0;i<SHOP_ZONES.length;i++){if(SHOP_ZONES[i].aliases&&SHOP_ZONES[i].aliases.test(probe))return SHOP_ZONES[i];}
if(zId==='cap')return SHOP_ZONES[0];
if(zId==='hub')return SHOP_ZONES[2];
if(zId==='front')return SHOP_ZONES[9];
return SHOP_ZONES[5];
}
var SHOP_PRICES=[
{id:'low',n:'薄利走量',pM:0.85,volM:1.35,repD:+0.2,tip:'价格×0.85 · 客流+35% · 口碑快涨(+0.2★/周) · 存货消耗最快(~14%/日)'},
{id:'mid',n:'平价稳流',pM:1.00,volM:1.00,repD:+0.1,tip:'标准市价 · 客流与口碑均衡(+0.1★/周) · 存货消耗适中(~10%/日)'},
{id:'high',n:'精品高溢价',pM:1.30,volM:0.78,repD:0,reqRep:3.0,tip:'价格×1.30 · 需口碑≥3.0★ · 高毛利 · 存货消耗较慢(~8%/日)'},
{id:'vip',n:'限量竞拍',pM:1.65,volM:0.58,repD:-0.1,reqRep:4.0,tip:'价格×1.65 · 需口碑≥4.0★ · 仅适配手作/稀缺货 · 存货消耗最慢(~6%/日)'}
];
var SHOP_RECRUIT_POOL=[
{id:'rec_mila',n:'交际花掌柜·阿曼达',race:'纯血人族',age:24,wage:6,tier:2,bio:'曾任圣都玫瑰沙龙首席招待，极擅维系贵客与打听风闻',perk:'客单价 +15% · 熟客回头率飙升',revM:1.15,costM:1.00,isCraft:false},
{id:'rec_borin',n:'矮人匠徒·博林',race:'矮人',age:34,wage:5,tier:1,bio:'铁砧堡出师的稳重锻造手，懂得挑拣精钢与日常修甲',perk:'工匠打理 · 损耗 -6% · 解锁手作渠道',revM:1.08,costM:0.94,isCraft:true},
{id:'rec_evelyn',n:'半精灵账房·艾洛伊',race:'半精灵',age:26,wage:5,tier:1,bio:'曾在金秤商行实习三年，对账目与客单溢价嗅觉敏锐',perk:'账目零差错 · 客单 +10% · 成本 -4%',revM:1.10,costM:0.96,isCraft:false},
{id:'rec_marcus',n:'退役百夫长·马库斯',race:'纯血人族',age:41,wage:6,tier:2,bio:'北境边军退役老兵，往柜台后一站便无人敢来闹事收保护费',perk:'铁壁护店 · 免疫地痞勒索与盗窃 · 客单 +5%',revM:1.05,costM:1.00,isCraft:false},
{id:'rec_tina',n:'赤狐买手·茜娅',race:'赤狐兽人',age:22,wage:7,tier:2,bio:'走遍沙海与商道的精明货郎，总能从行商手里压出底价',perk:'进货砍价 -9% · 营收 +9% · 易淘稀缺货',revM:1.09,costM:0.91,isCraft:false},
{id:'rec_greta',n:'退役施疗药师·玛尔塔',race:'纯血人族',age:46,wage:6,tier:2,bio:'白露溪修道院退下的老药师，配药稳重且深受街坊信赖',perk:'药师亲掌 · 客单 +12% · 解锁手作渠道',revM:1.12,costM:0.95,isCraft:true},
{id:'rec_violetta',n:'镜海织锦娘·卡洛塔',race:'纯血人族',age:25,wage:6,tier:2,bio:'维涅齐亚流落大陆的裁缝名手，审美出众极受贵妇追捧',perk:'华服审美 · 客单 +14% · 解锁手作渠道',revM:1.14,costM:0.97,isCraft:true},
{id:'rec_coco',n:'猫裔茶艺师·麦茶',race:'猫裔',age:19,wage:4,tier:1,bio:'手脚麻利爱笑的猫耳姑娘，泡茶待客极具亲和力',perk:'客流亲和 +11% · 低薪稳健',revM:1.11,costM:1.00,isCraft:false},
{id:'rec_harold',n:'旧商队镖头·哈罗德',race:'犬裔',age:38,wage:6,tier:1,bio:'跑过十年极北商路的忠厚镖头，懂货源也能守店',perk:'护店稳货 · 进货 -6% · 免失窃',revM:1.06,costM:0.94,isCraft:false},
{id:'rec_leo',n:'精灵鉴宝学徒·利奥',race:'精灵',age:29,wage:6,tier:2,bio:'阿卡迪亚旁听生，擅长辨认古遗迹残片与宝石成色',perk:'鉴宝慧眼 · 客单 +13% · 成本 -4%',revM:1.13,costM:0.96,isCraft:true}
];
var SHOP_MGRS_LEGACY=[
{id:'hire_clerk',n:'雇佣·稳重账房老班',wage:4,perk:'账目零差错 · 损耗 -5% · 防偷盗',revM:1.03,costM:0.96,isCraft:false},
{id:'hire_charm',n:'雇佣·交际花掌柜阿曼达',wage:6,perk:'客单价 +14% · 熟客回头率飙升',revM:1.14,costM:1.00,isCraft:false},
{id:'hire_guard',n:'雇佣·退役铁壁护店官',wage:6,perk:'免疫地痞勒索与暗巷打劫 · 治安稳固',revM:1.04,costM:1.00,isCraft:false},
{id:'hire_sharp',n:'雇佣·精明赤狐买手',wage:7,perk:'进货砍价 -8% · 易淘到低价稀缺货',revM:1.08,costM:0.92,isCraft:false}
];
var SHOP_PARTNER_GUILDS=[
{id:'g_frost',name:'银霜商行（白露联营）',loc:'极北·银霜镇 / 白露溪',npc:'银霜商行执事',reqBiz:15,fee:40,rate:0.50,perk:'极北霜花蜜/寒铁稳供 · 进货成本 50%'},
{id:'g_scale',name:'金秤皇家商会',loc:'圣都·中环商贸区',npc:'金秤执事 / 商会总管',reqBiz:20,fee:50,rate:0.52,perk:'圣都百货全品类稳供 · 进货成本 52%'},
{id:'g_fox',name:'赤狐沙舟联行',loc:'绯砂绿洲 / 罗布尔',npc:'赤狐行商掌柜',reqBiz:15,fee:40,rate:0.50,perk:'玫瑰岩盐/荒漠香料直调 · 进货成本 50%'}
];
var SHOP_VIP_ORDERS=[
{id:'vo1',client:'圣殿巡逻分队后勤官',title:'急订 12 份【精铸修甲与止血补给包】',need:'smith|alch',pay:38,rep:+0.3,desc:'三日内交付，额外赠圣都治安好感',bagLabel:'【精铸】兵甲/修甲包 或 生命/止血药水',bagRe:/修甲|补给包|生命药水|止血|【(?:精铸|魔导|史诗)】.*(?:剑|甲|盾|刃|枪|斧)/,craftTab:'forge',stockCost:35,guildBuyCost:17,howToGet:'① 点「⚒️ 去工坊制作」锻造精铸件或炼制止血药水；② 保持货架存货 ≥35% 直接从库存配货打包；③ 已解锁商行直供可垫资 17 金急调代配'},
{id:'vo2',client:'鎏金商行大小姐随从',title:'定制【霜月晚宴限定华服与宝石胸针】',need:'lux',pay:54,rep:+0.4,desc:'要求精品以上品质，口碑极速飙升',bagLabel:'星绸/礼服/披风 或 宝石/秘银饰品',bagRe:/礼服|华服|披风|胸针|吊坠|项链|戒指|宝石|丝绸|星绸|饰品/,craftTab:'tailor',stockCost:35,guildBuyCost:24,howToGet:'① 点「⚒️ 去工坊制作」在裁缝/附魔台缝制华服或饰品；② 保持货架存货 ≥35% 直接从门店柜台配齐；③ 已解锁商行直供可垫资 24 金急调代配'},
{id:'vo3',client:'银溪渡商队大镖头',title:'紧急采购【双人马鞍×3 + 高阶护蹄铁】',need:'mount|smith',pay:42,rep:+0.3,desc:'商队明晨启程，加付 25% 加急运费',bagLabel:'马鞍 / 马铠 / 护蹄铁 / 精铸铁件',bagRe:/马鞍|马铠|鞍具|蹄铁|【(?:精铸|魔导|史诗)】|精钢|秘银/,craftTab:'forge',stockCost:35,guildBuyCost:19,howToGet:'① 点「⚒️ 去工坊制作」在锻造台打造马铠/精钢件；② 保持货架存货 ≥35% 直接从驿坊库存配货；③ 已解锁商行直供可垫资 19 金急调代配'},
{id:'vo4',client:'学者巷匿名神秘藏家',title:'悬赏代寻/鉴定【古代星辉残片孤品】',need:'pawn|lux',pay:65,rep:+0.3,desc:'高额封口费与黑市暗线情报一条',bagLabel:'遗迹残片 / 魔晶 / 魔导配件 / 孤品奇珍',bagRe:/残片|遗物|古物|魔晶|魔导|孤品|核心|矿石|原质|星辉/,craftTab:'tech',stockCost:40,guildBuyCost:29,howToGet:'① 前往「🗝️ 遗迹探索」或黑市淘古遗迹残片/魔导配件，或在技师台拼装魔导件；② 保持典当存货 ≥40% 从镇店藏品调货；③ 已解锁商行直供可垫资 29 金跨黑市急寻'},
{id:'vo5',client:'冒险者协会 C 级小队',title:'包场庆功宴 + 10 份便携行军干粮',need:'cafe|alch',pay:32,rep:+0.4,desc:'顺带打听到一条邻近地牢暗室风闻',bagLabel:'任意料理/干粮/花茶/酒水 或 恢复药水',bagRe:/羊排|干粮|麦酒|花蜜|千层|雪兔酿|烤串|花茶|甜点|料理|药水|合剂/,craftTab:'cook',stockCost:30,guildBuyCost:14,howToGet:'① 点「⚒️ 去工坊制作」在料理台烹制大餐或干粮；② 保持门店存货 ≥30% 现场备餐打包；③ 已解锁商行直供可垫资 14 金直调食材办席'}
];
function getShopGameDay(ts){
var m=String(ts||'').match(/(\d+)\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/);
if(!m)return 0;
return (parseInt(m[1],10)||0)*372+(parseInt(m[2],10)||0)*31+(parseInt(m[3],10)||0);
}
function getShopBagList(st){
var out=[];
[st&&st.随身物品,st&&st.行囊].forEach(function(arr){
if(Array.isArray(arr))arr.forEach(function(x){var s=String(x||'').trim();if(s&&s!=='无'&&s!=='空'&&out.indexOf(s)===-1)out.push(s);});
});
return out;
}
function isPlayerAtShop(sh,st){
var loc=String((st&&st.所在地)||'').trim();
if(!loc||loc==='未知')return true;
var zn=resolveShopZone(sh,st);
if(sh&&sh.name&&loc.indexOf(sh.name)!==-1)return true;
if(zn.city&&loc.indexOf(zn.city)!==-1)return true;
if(zn.aliases&&zn.aliases.test(loc))return true;
return false;
}
function isPlayerAtEstate(est,st){
var loc=String((st&&st.所在地)||'').trim();
if(!loc||loc==='未知'||!est)return true;
var en=String(est.name||'').trim(),ez=String(est.zone||'').trim();
if(en&&loc.indexOf(en)!==-1)return true;
var enCore=en.replace(/(?:庄园|领地|男爵领|子爵领|伯爵领|公爵领|自由领|自治领|商行|血堡|龙巢|魔巢|海湾|港|号|领)$/,'').trim();
if(enCore.length>=2&&loc.indexOf(enCore)!==-1)return true;
var toks=ez.split(/[·•\s\/、，,()（）]+/).map(function(x){return x.trim();}).filter(function(x){return x.length>=2&&!/^(?:东境|西境|北境|南境|极北|东海|荒漠|永夜|炼狱|近郊|西郊|南郊|北郊|外郊|中环|内环)$/.test(x);});
for(var i=0;i<toks.length;i++){
if(loc.indexOf(toks[i])!==-1)return true;
if(/圣都|帝都|银辉王都/.test(toks[i])&&/圣都|帝都|银辉王都|白百合/.test(loc))return true;
}
if(/白百合|圣赐|晨露/.test(en)&&/圣都|帝都|银辉王都|白百合|晨露/.test(loc))return true;
return false;
}
function calcShopRecruitMeta(sh,st){
var rep=Math.max(1,Math.min(5,Number(sh&&sh.rep)||3));
var rObj=(st&&st.声望)||{};
var biz=Number(rObj.商界||0);
var maxFac=Math.max(Number(rObj.人族||0),Number(rObj.龙族||0),Number(rObj.魔族||0),Number(rObj.炼狱||0),0);
var score=(rep-1)*16+Math.max(0,biz)*0.6+maxFac*0.25;
var cnt=score>=72?4:(score>=46?3:(score>=22?2:1));
var tier2Rate=score>=60?0.72:(score>=35?0.45:0.20);
return {rep:rep,biz:biz,maxFac:maxFac,score:Math.round(score),cnt:cnt,tier2Rate:tier2Rate};
}
function rollShopApplicants(sh,st){
var meta=calcShopRecruitMeta(sh,st);
var hired=Array.isArray(sh&&sh.hiredMgrs)?sh.hiredMgrs:[];
var avail=SHOP_RECRUIT_POOL.filter(function(p){return !hired.some(function(h){return h.id===p.id||h.n===p.n;});});
var t2=avail.filter(function(p){return p.tier>=2;}),t1=avail.filter(function(p){return p.tier<2;});
var picked=[],used={};
for(var i=0;i<meta.cnt;i++){
var wantT2=(Math.random()<meta.tier2Rate)&&t2.some(function(x){return !used[x.id];});
var pool=(wantT2?t2:t1).filter(function(x){return !used[x.id];});
if(!pool.length)pool=avail.filter(function(x){return !used[x.id];});
if(!pool.length)break;
var pick=pool[Math.floor(Math.random()*pool.length)];
used[pick.id]=1;picked.push(pick);
}
return {meta:meta,list:picked};
}
function getShopKey(){return getWhKey()+'_shops_v1';}
function loadShopData(){
try{var raw=_stLsGet(getShopKey());if(raw){var o=JSON.parse(raw);if(o&&Array.isArray(o.list))return o;}}catch(e){}
return {list:[],selId:''};
}
function saveShopData(o){try{_stLsSet(getShopKey(),JSON.stringify(o));}catch(e){}}
function parseShopsFromStatus(st){
var out=[];
normAssetArr(st&&st.不动资产).forEach(function(raw){
var s=(typeof topWin.__eldT2S==='function'?topWin.__eldT2S(String(raw||'')):String(raw||'')).trim();
var bi=s.indexOf('{');if(bi===-1)return;
var nm=s.slice(0,bi).trim(),inner=s.slice(bi+1).replace(/\}\s*$/,'');
if(!/门店|店长[：:]|货源[：:]|定价[：:]/.test(inner))return;
var tpId=/炼金|魔药/.test(inner)?'alch':(/茶肆|甜点|酒馆|料理/.test(inner)?'cafe':(/饰品|华服|裁缝|奇珍/.test(inner)?'lux':(/宠兽|坐骑|驿坊|马铠/.test(inner)?'mount':(/典当|黑市|暗巷/.test(inner)?'pawn':'smith'))));
var zId='';
var probeZ=nm+' '+inner;
for(var zi=0;zi<SHOP_ZONES.length;zi++){if(SHOP_ZONES[zi].aliases&&SHOP_ZONES[zi].aliases.test(probeZ)){zId=SHOP_ZONES[zi].id;break;}}
if(!zId)zId=/圣都|王都|核心/.test(inner)?'holy_cap':(/罗布尔|港|绿洲|沙海/.test(inner)?'robul':(/中环|商道/.test(inner)?'mirror_lake':'oak_town'));
var own=/自有|买断/.test(inner),lvM=inner.match(/([123])阶/),lv=lvM?parseInt(lvM[1],10):1;
var mgrM=inner.match(/店长[：:]([^|｜}]+)/),srcM=inner.match(/货源[：:]([^|｜}]+)/),prM=inner.match(/定价[：:]([^|｜}]+)/),repM=inner.match(/口碑[：:](\d+(?:\.\d+)?)/),stkM=inner.match(/库存[：:]([^|｜}]+)/);
var srcT=srcM?srcM[1].trim():'本地散批';
var srcMode=/手作/.test(srcT)?'craft':(/跨区|稀缺/.test(srcT)?'cross':(/商行|直供/.test(srcT)?'guild':'local'));
var prT=prM?prM[1].trim():'平价稳流';
var prId=/薄利/.test(prT)?'low':(/溢价|精品/.test(prT)?'high':(/竞拍|限量/.test(prT)?'vip':'mid'));
var stkPct=80;
if(stkM){
var spM=stkM[1].match(/(\d+)\s*%/);
if(spM)stkPct=Math.max(0,Math.min(100,parseInt(spM[1],10)));
else if(/断货|空|售罄/.test(stkM[1]))stkPct=0;
else if(/告急|紧缺|缺货/.test(stkM[1]))stkPct=15;
else if(/偏低|不足|半空/.test(stkM[1]))stkPct=35;
}
var gNm=(srcT.match(/[（(]([^）)]+)[）)]/)||[])[1]||'';
var uGld=(srcMode==='guild'||srcMode==='cross')&&gNm?[gNm]:[];
out.push({id:'st_'+nm,name:nm,typeId:tpId,zoneId:zId,rawZone:inner.split(/[|｜]/)[0]||'',owned:own,lv:lv,mgr:mgrM?mgrM[1].trim():'亲自看店',hiredMgrs:[],recruitPool:[],srcMode:srcMode,guildName:gNm,unlockedGuilds:uGld,unlockedCross:(srcMode==='cross'),priceId:prId,rep:repM?parseFloat(repM[1]):3.0,stockPct:stkPct,crossBatch:(srcMode==='cross'?stkPct:0),lastStockDay:getShopGameDay(st&&st.时间||''),craftItem:'',fromStat:true});
});
return out;
}
function getMergedShops(st){
var db=loadShopData(),stList=parseShopsFromStatus(st),byNm={};
var dirty=false;
db.list.forEach(function(x){
if(typeof x.stockPct!=='number'||isNaN(x.stockPct)){x.stockPct=80;dirty=true;}
if(!Array.isArray(x.unlockedGuilds)){x.unlockedGuilds=(x.guildName&&(x.srcMode==='guild'||x.srcMode==='cross'))?[x.guildName]:[];dirty=true;}
if(!Array.isArray(x.hiredMgrs)){x.hiredMgrs=[];dirty=true;}
if(!Array.isArray(x.recruitPool)){x.recruitPool=[];dirty=true;}
if(!SHOP_ZONES.some(function(z){return z.id===x.zoneId;})){x.zoneId=resolveShopZone(x,st).id;dirty=true;}
if(typeof x.crossBatch!=='number'||isNaN(x.crossBatch)){x.crossBatch=(x.srcMode==='cross'?x.stockPct:0);dirty=true;}
if(typeof x.lastStockDay!=='number'){x.lastStockDay=getShopGameDay(st&&st.时间||'');dirty=true;}
byNm[x.name]=x;
});
stList.forEach(function(sx){if(!byNm[sx.name]){db.list.push(sx);byNm[sx.name]=sx;dirty=true;}});
var curDay=getShopGameDay(st&&st.时间||'');
if(curDay>0){
db.list.forEach(function(sh){
if(!sh.lastStockDay){sh.lastStockDay=curDay;dirty=true;return;}
var dd=curDay-sh.lastStockDay;
if(dd>0){
var isSelf=/亲自/.test(sh.mgr||'');
if(!isSelf||isPlayerAtShop(sh,st)){
var burn=getShopDailyBurn(sh,st);
var drop=Math.min(100,Math.round(Math.min(14,dd)*burn));
sh.stockPct=Math.max(0,Math.round((Number(sh.stockPct)||0)-drop));
if(sh.crossBatch>0)sh.crossBatch=Math.max(0,Math.round(sh.crossBatch-drop));
}
sh.lastStockDay=curDay;
dirty=true;
}
});
}
if(dirty)saveShopData(db);
return db;
}
topWin.__eldGetShopMapPins=function(){
try{
var st=getLatestStat()||{},list=getMergedShops(st).list||[];
return list.map(function(sh){
var zn=resolveShopZone(sh,st),tp=SHOP_TYPES.find(function(x){return x.id===sh.typeId;})||SHOP_TYPES[0];
return {id:sh.id,name:sh.name,nodeId:zn.nodeId,city:zn.city,zoneName:zn.n,typeIc:tp.ic,typeName:tp.n,lv:sh.lv||1,rep:Number(sh.rep||3).toFixed(1),stockPct:typeof sh.stockPct==='number'?Math.round(sh.stockPct):80};
});
}catch(e){return [];}
};
function getShopCandidates(st,sh){
var out=[{id:'self',n:'亲自看店（需本人在本店所在城镇·零薪资·口碑×1.5）',wage:0,perk:'老板亲临 · 零抽成 · 可亲自打铁/炼药/谈单 · 口碑成长最快（离城须委任店长，否则暂歇）',revM:1.12,costM:0.98,isCraft:false,isSelf:true}];
[['伴侣','🌹伴侣·'],['队友','⚔️队友·'],['仆从','🏛️仆从·'],['亲眷','🏠亲眷·']].forEach(function(g){
(Array.isArray(st&&st[g[0]])?st[g[0]]:[]).forEach(function(raw){
var nm=String(raw||'').split('{')[0].trim();if(!nm||nm==='无')return;
var isCraft=/铁匠|锻造|炼金|附魔|裁缝|料理|技师/.test(raw),isChar=/魅魔|圣女|精灵|女仆|王女|女爵|花灵|狐|养女|义妹/.test(raw),isWar=/战士|圣骑|骑士|龙|魔狼/.test(raw);
var perk=isCraft?'工匠亲掌 · 定制单溢价 +25% · 解锁手作渠道':(isChar?'魅力待客 · 客单价 +15% · 熟客云集':(isWar?'武力震慑 · 免疫地痞勒索与盗窃':'忠心代管 · 离店照常营业免薪资'));
out.push({id:'npc_'+nm,n:g[1]+nm+'（免薪委托店长）',wage:0,perk:perk,revM:(isChar?1.15:(isCraft?1.14:1.06)),costM:(isCraft?0.94:1.00),isCraft:isCraft});
});
});
var hired=Array.isArray(sh&&sh.hiredMgrs)?sh.hiredMgrs:[];
hired.forEach(function(h){
if(!out.some(function(x){return x.id===h.id;}))out.push(Object.assign({},h,{n:'雇佣·'+h.n+'（周薪'+h.wage+'金）',isHired:true}));
});
if(sh&&sh.mgr&&!/亲自/.test(sh.mgr)&&!out.some(function(x){return x.id===sh.mgr||x.n.indexOf(sh.mgr)!==-1;})){
var leg=SHOP_MGRS_LEGACY.find(function(l){return l.id===sh.mgr||l.n.indexOf(sh.mgr)!==-1;})||SHOP_RECRUIT_POOL.find(function(p){return p.id===sh.mgr||p.n.indexOf(sh.mgr)!==-1;});
if(leg)out.push(Object.assign({},leg,{n:'雇佣·'+leg.n.replace(/^雇佣·/,'')+'（周薪'+leg.wage+'金）',isHired:true}));
}
return out;
}
function getGuildSupplyList(st,sh){
var out=[];
var signed=Array.isArray(sh&&sh.unlockedGuilds)?sh.unlockedGuilds:[];
normAssetArr(st&&st.不动资产).forEach(function(raw){
var eo=parseAssetObj(raw);
if(eo&&eo.kind==='shp')out.push({name:eo.name,own:true,unlocked:true,rate:0.45,lbl:'✅ 自有商行直供 · '+eo.name+'（进货成本 45%·零中间商）'});
});
SHOP_PARTNER_GUILDS.forEach(function(pg){
var isUnl=(signed.indexOf(pg.name)!==-1);
out.push({id:pg.id,name:pg.name,own:false,unlocked:isUnl,rate:pg.rate,loc:pg.loc,npc:pg.npc,reqBiz:pg.reqBiz,fee:pg.fee,perk:pg.perk,lbl:(isUnl?'✅ 已签约 · ':'🔒 未签约 · ')+pg.name+'（进货成本 '+Math.round(pg.rate*100)+'%）'});
});
return out;
}
function getShopChannelState(sh,st){
var tp=SHOP_TYPES.find(function(x){return x.id===sh.typeId;})||SHOP_TYPES[0];
var bizRep=(st&&st.声望&&st.声望.商界!=null)?Number(st.声望.商界):0;
var allEsts=normAssetArr(st&&st.不动资产).map(parseAssetObj).filter(Boolean);
var ownGuilds=allEsts.filter(function(e){return e.kind==='shp';});
var gList=getGuildSupplyList(st,sh);
var availGuilds=gList.filter(function(g){return g.unlocked;});
var guildUnlocked=availGuilds.length>0;
var hasCrossFleet=allEsts.some(function(e){return (e.kind==='shp'&&(e.assetLv||1)>=2)||e.kind==='sea'||e.kind==='prt';});
var zoneSet={};
allEsts.forEach(function(e){
var z=String(e.zone||'')+' '+String(e.name||'');
var dk=/极北|雪山|龙脊|银霜/.test(z)?'north':(/东海|港|海湾|潮风|月钩/.test(z)?'sea':(/荒漠|绯砂|沙海|绿洲/.test(z)?'desert':(/永夜|血堡|黑暗|魔境/.test(z)?'dark':(/炼狱|炽渊|赤狱/.test(z)?'hell':'east'))));
zoneSet[dk]=1;
});
var zoneCnt=Object.keys(zoneSet).length;
var crossUnlocked=!!(hasCrossFleet||zoneCnt>=2||sh.unlockedCross);
var profTxt=(Array.isArray(st&&st.副职)?st.副职.join(' '):String(st&&st.副职||''));
var hasProf=!!(tp.craftRe&&tp.craftRe.test(profTxt));
var mgrs=getShopCandidates(st,sh);
var curMg=mgrs.find(function(x){return x.n.indexOf(sh.mgr)!==-1||x.id===sh.mgr;})||mgrs[0];
var hasCraftMgr=!!(curMg&&curMg.isCraft);
var bagAll=getShopBagList(st);
var bagCrafts=bagAll.filter(function(it){return /【(?:精铸|魔导|史诗|圣遗|禁忌)】|药水|合剂|解咒|礼服|华服|披风|马铠|马鞍|鞍具|千层|羊排|花茶|雪兔酿|烤串|饰品|胸针|吊坠|残片|魔导配件/.test(it);});
var craftUnlocked=!!(hasProf||hasCraftMgr||bagCrafts.length>0||sh.srcMode==='craft');
var activeGuild=availGuilds.find(function(g){return g.name===sh.guildName;})||availGuilds[0]||null;
return {
  tp:tp,bizRep:bizRep,ownGuilds:ownGuilds,gList:gList,availGuilds:availGuilds,activeGuild:activeGuild,
  hasCrossFleet:hasCrossFleet,zoneCnt:zoneCnt,hasProf:hasProf,hasCraftMgr:hasCraftMgr,bagCrafts:bagCrafts,
  local:{unlocked:true,rate:0.65},
  guild:{unlocked:guildUnlocked,rate:activeGuild?activeGuild.rate:0.50},
  cross:{unlocked:crossUnlocked,rate:activeGuild?Math.min(0.55,activeGuild.rate+0.05):0.52},
  craft:{unlocked:craftUnlocked,rate:0.06}
};
}
function getShopDailyBurn(sh,st){
var pr=SHOP_PRICES.find(function(x){return x.id===sh.priceId;})||SHOP_PRICES[1];
var mgrs=getShopCandidates(st,sh);
var mg=mgrs.find(function(x){return x.n.indexOf(sh.mgr)!==-1||x.id===sh.mgr;})||mgrs[0];
var lvB=1+(Math.max(1,Math.min(3,sh.lv||1))-1)*0.15;
var ownSup=normAssetArr(st&&st.不动资产).some(function(raw){var e=parseAssetObj(raw);return e&&e.kind==='shp';});
var base=10*(pr.volM||1)*lvB*(mg.costM||1)*((sh.srcMode==='guild'&&ownSup)?0.78:1);
return Math.max(4,Math.min(22,Math.round(base)));
}
function calcShopEcon(sh,st){
var tp=SHOP_TYPES.find(function(x){return x.id===sh.typeId;})||SHOP_TYPES[0];
var zn=resolveShopZone(sh,st);
var pr=SHOP_PRICES.find(function(x){return x.id===sh.priceId;})||SHOP_PRICES[1];
var mgrs=getShopCandidates(st,sh);
var mg=mgrs.find(function(x){return x.n.indexOf(sh.mgr)!==-1||x.id===sh.mgr;})||mgrs[0];
var ch=getShopChannelState(sh,st);
var atShop=isPlayerAtShop(sh,st);
var isSelfMgr=!!(mg&&mg.isSelf)||/亲自/.test(sh.mgr||'');
var ownerAway=(isSelfMgr&&!atShop);
var effSrc=sh.srcMode||'local';
if(effSrc==='guild'&&!ch.guild.unlocked)effSrc='local';
if(effSrc==='cross'&&!ch.cross.unlocked)effSrc=ch.guild.unlocked?'guild':'local';
if(effSrc==='craft'&&!ch.craft.unlocked)effSrc='local';
var stockPct=Math.max(0,Math.min(100,typeof sh.stockPct==='number'?Math.round(sh.stockPct):80));
var crossBatch=Math.max(0,Math.min(100,typeof sh.crossBatch==='number'?Math.round(sh.crossBatch):0));
var crossActive=(effSrc==='cross'&&crossBatch>0);
var stockMult=stockPct>=50?1.00:(stockPct>=20?0.72:(stockPct>=1?0.40:0.10));
var stockLabel=stockPct>=50?'🟢 货源充足':(stockPct>=20?'🟡 货架偏空(营收×72%)':(stockPct>=1?'🟠 严重缺货(营收×40%)':'🔴 断货歇业(营收×10%)'));
var stockCol=stockPct>=50?'#7be094':(stockPct>=20?'#ffd54f':(stockPct>=1?'#ff9800':'#ff6b6b'));
var lvM=[1,1.0,1.65,2.45][Math.max(1,Math.min(3,sh.lv||1))];
var repM=0.75+(Math.min(5,Math.max(1,Number(sh.rep)||3))-1)*0.15;
var srcRevM=effSrc==='cross'?(crossActive?1.72:1.12):(effSrc==='craft'?1.45:(effSrc==='guild'?1.12:1.0));
var cogsRate=effSrc==='craft'?0.06:(effSrc==='guild'?ch.guild.rate:(effSrc==='cross'?ch.cross.rate:0.65));
cogsRate=Math.max(0.05,cogsRate*(mg.costM||1));
var repPenalty=(pr.reqRep&&(Number(sh.rep)||3)<pr.reqRep)?0.68:1.0;
var _hasCoinSh=Array.isArray(st&&st.专长)&&st.专长.some(function(x){return String(x||'').indexOf('铜臭嗅觉')!==-1;});
var grossFull=Math.round(tp.baseRev*zn.mult*lvM*repM*pr.pM*pr.volM*srcRevM*(mg.revM||1)*repPenalty*(_hasCoinSh?1.15:1));
var gross=ownerAway?0:Math.round(grossFull*stockMult);
var cogs=ownerAway?0:Math.round(gross*cogsRate);
var rent=sh.owned?0:Math.round(zn.rent*(sh.lv===3?1.8:(sh.lv===2?1.35:1)));
var tax=(sh.typeId==='pawn'||ownerAway)?0:Math.round(gross*zn.tax);
var wage=mg.wage||0;
var net=gross-cogs-rent-tax-wage;
var dailyBurn=getShopDailyBurn(sh,st);
var restockNeed=Math.max(0,100-stockPct);
var restockCost=effSrc==='craft'?0:(restockNeed>0?Math.max(3,Math.round(grossFull*cogsRate*0.65*(restockNeed/100))):0);
return {tp:tp,zn:zn,pr:pr,mg:mg,ch:ch,effSrc:effSrc,atShop:atShop,isSelfMgr:isSelfMgr,ownerAway:ownerAway,gross:gross,grossFull:grossFull,cogs:cogs,rent:rent,tax:tax,wage:wage,net:net,cogsPct:Math.round(cogsRate*100),repWarn:repPenalty<1,stockPct:stockPct,crossBatch:crossBatch,crossActive:crossActive,stockMult:stockMult,stockLabel:stockLabel,stockCol:stockCol,dailyBurn:dailyBurn,restockNeed:restockNeed,restockCost:restockCost};
}
function formatShopStatLine(sh,se){
var stkTag=se.stockPct>=50?'充足':(se.stockPct>=20?'偏低':(se.stockPct>=1?'告急':'断货'));
var srcLbl=se.effSrc==='craft'?'自家手作':(se.effSrc==='cross'?'跨区稀缺调货('+((sh.guildName||se.ch.activeGuild&&se.ch.activeGuild.name)||'专线')+')':(se.effSrc==='guild'?'商行直供('+((sh.guildName||se.ch.activeGuild&&se.ch.activeGuild.name)||'商行')+')':'本地散批'));
return sh.name+'{门店·'+se.zn.n+'|'+se.tp.n+'·'+sh.lv+'阶('+(sh.owned?'自有':'租赁')+')|店长:'+sh.mgr+'|货源:'+srcLbl+'|定价:'+se.pr.n+'|口碑:'+Number(sh.rep||3).toFixed(1)+'★|周营业额:'+se.gross+'金|库存:'+se.stockPct+'%('+stkTag+')|周净利:'+se.net+'金}';
}
function buildShopBannerHtml(typeId,title,subTxt,st){
if(typeof topWin.__eldGetLocBannerUrls!=='function')return '';
var cid='shop_'+(typeId||'smith');
var wantNt=!!(typeof topWin.__eldIsNightTime==='function'&&topWin.__eldIsNightTime(st.时间||''));
var urls=topWin.__eldGetLocBannerUrls(cid,true,wantNt);
if(!urls||!urls.length)return '';
var fb=esc(urls.slice(1).join('|')),sub=(wantNt?'🌙 夜色内景 ｜ ':'☀️ 白昼内景 ｜ ')+subTxt;
return '<div class="eld-est-banner" data-cf-act="est-view-img" data-est-nm="'+esc(title)+'" data-est-fac="n" data-est-url="'+esc(urls[0])+'" data-est-fb="'+fb+'" data-est-sub="'+esc(sub)+'" style="margin-bottom:6px;">'
+'<img src="'+esc(urls[0])+'" data-fb="'+fb+'" alt="'+esc(title)+'" referrerpolicy="no-referrer" loading="lazy" onload="window.__eldPinCdn&&window.__eldPinCdn(this)" onerror="var fb=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);var bn=this.parentNode;if(fb.length){var nx=fb.shift();this.setAttribute(\'data-fb\',fb.join(\'|\'));this.src=nx;if(bn){bn.setAttribute(\'data-est-url\',nx);bn.setAttribute(\'data-est-fb\',fb.join(\'|\'));}}else if(bn){bn.style.display=\'none\';}">'
+'<div class="eld-est-bcap"><div class="eld-est-bnm">'+esc(title)+'</div><div class="eld-est-bsub">'+esc(sub)+'</div></div><span class="eld-est-bzoom">🔍 赏内景</span></div>';
}

function getWhKey(){try{var c=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();return 'eld_wh_v2_'+String((c&&c.chatId)||'def');}catch(e){return 'eld_wh_v2_def';}}
function getGameWeekId(ts){
var m=String(ts||'').match(/(\d+)\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/);
if(!m)return '';
var y=parseInt(m[1],10),mo=parseInt(m[2],10),d=parseInt(m[3],10);
var wm=String(ts||'').match(/周([一二三四五六日天])/);
var wi=wm?({'一':0,'二':1,'三':2,'四':3,'五':4,'六':5,'日':6,'天':6}[wm[1]]||0):0;
return y+'_'+((y*372+mo*31+d)-wi);
}
function loadWhAll(){
try{
var raw=JSON.parse(_stLsGet(getWhKey())||'null');
if(raw&&typeof raw==='object'&&raw.byAsset)return Object.assign({priv:[],byAsset:{}},raw);
var leg=JSON.parse(_stLsGet(getWhKey().replace('eld_wh_v2_','eld_wh_v1_'))||'null');
if(leg&&typeof leg==='object')return {priv:Array.isArray(leg.priv)?leg.priv:[],byAsset:{_default:{pub:Array.isArray(leg.pub)?leg.pub:[],staff:leg.staff||{acct:'',stew:'',drill:''},lastHarvWeek:''}}};
}catch(e){}
return {priv:[],byAsset:{}};
}
function saveWhAll(all){try{_stLsSet(getWhKey(),JSON.stringify(all));}catch(e){}}
function loadWhData(assetName){
var all=loadWhAll(),k=String(assetName||'_default');
var a=all.byAsset[k]||all.byAsset._default||{pub:[],staff:{acct:'',stew:'',drill:''},lastHarvWeek:'',lawDetails:{},gold:0,recWeek:'',recPopUsed:0,recGuardUsed:0,ecoMode:'auto',settleCur:'gold'};
return {pub:Array.isArray(a.pub)?a.pub:[],priv:Array.isArray(all.priv)?all.priv:[],staff:Object.assign({acct:'',stew:'',drill:''},a.staff||{}),lastHarvWeek:a.lastHarvWeek||'',lawDetails:Object.assign({},a.lawDetails||{}),gold:Math.max(0,Number(a.gold)||0),recWeek:a.recWeek||'',recPopUsed:Math.max(0,Number(a.recPopUsed)||0),recGuardUsed:Math.max(0,Number(a.recGuardUsed)||0),ecoMode:a.ecoMode||'auto',settleCur:a.settleCur||'gold'};
}
function saveWhData(o,assetName){
var all=loadWhAll(),k=String(assetName||'_default');
all.priv=Array.isArray(o.priv)?o.priv:[];
all.byAsset[k]={pub:Array.isArray(o.pub)?o.pub:[],staff:Object.assign({acct:'',stew:'',drill:''},o.staff||{}),lastHarvWeek:o.lastHarvWeek||'',lawDetails:Object.assign({},o.lawDetails||{}),gold:Math.max(0,Number(o.gold)||0),recWeek:o.recWeek||'',recPopUsed:Math.max(0,Number(o.recPopUsed)||0),recGuardUsed:Math.max(0,Number(o.recGuardUsed)||0),ecoMode:o.ecoMode||'auto',settleCur:o.settleCur||'gold'};
saveWhAll(all);
}

var SEA_BLD=[
{k:'cargo',n:'远洋大货舱',ic:'📦',man:2,cost:35,rev:480,upk:50,food:0,unit:'货舱',uQty:1,uSuff:'舱',good:'远洋珍稀香料箱',gQty:2,gVal:140,desc:'大幅提升航运运力与周航运利'},
{k:'quarters',n:'扩建水手舱',ic:'🛏️',man:1,cost:30,rev:120,upk:40,food:0,unit:'舱位',uQty:8,uSuff:'人位',good:'',gQty:0,gVal:0,desc:'每座额外提升最大船员编制 +8 人（养更多炮手）'},
{k:'divebell',n:'魔导潜水钟',ic:'🤿',man:2,cost:65,rev:420,upk:60,food:0,unit:'打捞',uQty:1,uSuff:'具',good:'深海珍珠与沉船银币',gQty:2,gVal:180,desc:'深海打捞暴利，且为全员提供沉船水下生还避水保障'},
{k:'msail',n:'顺风铭文帆',ic:'⛵',man:1,cost:70,rev:520,upk:50,food:0,unit:'风帆',uQty:1,uSuff:'套',good:'',gQty:0,gVal:0,desc:'远洋航速+35%，海战闪避提升'},
{k:'ram',n:'北境寒铁撞角',ic:'🔱',man:2,cost:55,rev:220,upk:45,food:0,unit:'撞角',uQty:1,uSuff:'具',good:'',gQty:0,gVal:0,desc:'大幅强化海战撞击威慑与破海怪护甲'},
{k:'galley',n:'远洋鲜食厨房',ic:'🍲',man:2,cost:28,rev:180,upk:35,food:0,unit:'补给',uQty:1,uSuff:'间',good:'柠檬腌鲜海味箱',gQty:3,gVal:60,desc:'周士气 +3，远航杜绝坏血病与哗变'}
];
var SEA_SUP_LAWS=[
{n:'《圣辉海商总法 / 东海海规》',d:'帝国注册船只严禁贩卖人口、严禁无故炮击持牌商船；黑帆船只须遵守《赤礁自由港海规》（港内禁火拼、严禁弃船员于荒礁）。'},
{n:'《船在人在守船律》',d:'海战遇敌优先守护船体，船毁沉海时唯海洋血脉或携避水道具可弃船转入水下血战。'}
];
var SEA_LOC_LAWS=[
{cat:'分红与航纪',opts:[
{n:'公允分红令',fx:'周航运利 -12%｜周士气 +4',d:'海贸盈利按股分红，水手忠心死战、士气长盛。',revM:0.88,upkM:1,mor:+4,pro:+1},
{n:'护商特许令',fx:'周航运利 +10%｜正规港免查',d:'悬挂海务护商旗，稳接帝国与商会高价押运单。',revM:1.10,upkM:1,mor:+1,pro:+2},
{n:'黑帆私掠令',fx:'周航运利 +30%｜周士气 -2｜通缉风险',d:'专劫海盗与敌国船队，暴利惊人但易招帝国海军围剿。',revM:1.30,upkM:1.1,mor:-2,pro:+1}
]},
{cat:'操炮与战备',opts:[
{n:'炮术精训令',fx:'水手维护 +15%｜海战炮威 +10%',d:'每日实弹演练装填，强化舰炮齐射效率。',revM:1.0,upkM:1.15,mor:+1,pro:+1},
{n:'铁腕军纪令',fx:'维护 -10%｜周士气 -1',d:'严明船规省耗节流，适合高危远洋航线。',revM:1.0,upkM:0.9,mor:-1,pro:0}
]}
];
var FREE_SUP_LAWS=[
{n:'《化外万族主权自治（0皇室税·无圣法督查）》',d:'领地屹立于圣辉帝国与魔境王庭疆域之外，彻底免缴皇室税、废除人族纯血阶序且无督查院越境查法；一切自治宪章、百族秩序与公私契约皆由领主与各族议会凭实力自主拍板！'},
{n:'《百族契约雇佣自由（化外无门槛）》',d:'化外自治领招募异族工匠、多族自由佣兵、雪狐/赤狐掌柜、矮人铁匠、森精灵游侠及魔裔顾问均零身份门槛；跨陆商道与多产联营畅通！（注：若另需跨海/跨境礼聘圣都【白石女仆协会】或【晨露自愿契约所】人族职员，仅在升至 Lv.2 拓荒堡垒后凭契约保证书开放。）'}
];
var LAIR_BLD=[
{k:'hatchery',n:'孵化温巢',ic:'🥚',man:4,cost:26,rev:240,upk:40,food:0,unit:'增兵',uQty:18,uSuff:'席',good:'浓缩魔物营养髓',gQty:2,gVal:85,desc:'加速繁育魔仆与魔卫，巢穴守备编制上限 +18 人'},
{k:'fungus',n:'毒瘴菌圃',ic:'🍄',man:4,cost:22,rev:340,upk:35,food:0,unit:'产菌',uQty:3,uSuff:'筐',good:'幽光剧毒菌菇筐',gQty:3,gVal:90,desc:'免耕地下魔物食粮与毒药材基地，自家炼金工坊成功率 +15%'},
{k:'boneforge',n:'骸骨工坊',ic:'🦴',man:5,cost:38,rev:380,upk:55,food:0,unit:'工坊',uQty:1,uSuff:'座',good:'精淬魔骨兵甲料',gQty:2,gVal:135,desc:'拆解战利品重铸魔骨兵甲，自家锻造/技师工坊成功率 +15%'},
{k:'crystvein',n:'魔晶矿脉',ic:'💎',man:5,cost:45,rev:560,upk:70,food:0,unit:'采晶',uQty:2,uSuff:'簇',good:'幽暗高纯魔晶簇',gQty:2,gVal:195,desc:'挖掘地脉魔晶供吞晶进化与暗市高价流通，魔巢核心财源'},
{k:'trapmaze',n:'陷阱迷道',ic:'🕸️',man:3,cost:32,rev:120,upk:45,food:0,unit:'防卫',uQty:1,uSuff:'道',good:'',gQty:0,gVal:0,desc:'毒针、蛛网与落石暗道，魔巢防务战力 +25% 专坑讨伐队'},
{k:'lootvault',n:'战利品黑窖',ic:'🗝️',man:4,cost:48,rev:640,upk:80,food:0,unit:'销赃',uQty:1,uSuff:'窖',good:'黑市销赃战利品箱',gQty:2,gVal:240,desc:'经罗布尔锈钥匙与灰帆暗线清洗遗物矿产，高额周净利'},
{k:'totem',n:'荒野图腾坛',ic:'🔥',man:3,cost:58,rev:300,upk:75,food:0,unit:'图腾',uQty:1,uSuff:'坛',good:'凝煞魔魂晶石',gQty:1,gVal:270,desc:'凝聚荒野煞气使周魔威 +3，支持魔物血脉祭礼与荒野职业认证'}
];
var LAIR_SUP_LAWS=[
{n:'《弱肉强食与巢主铁律（0皇室税）》',d:'魔巢彻底独立于人类帝国法典与教廷管辖之外，0 皇室税、无督查院越境查法；一切秩序唯凭巢主实力与魔威压制（魔威跌破 20 将引发群魔暴动篡位）。'},
{n:'《暗穴隐匿戒》',d:'尽量避开在圣都近郊高调劫掠屠村而暴露主洞口坐标，否则将招来白荆棘圣殿骑士团或高阶冒险者讨伐队大规模清剿。'}
];
var LAIR_LOC_LAWS=[
{cat:'统御巢规',opts:[
{n:'庇护群魔令',fx:'总收入 -14%｜周魔威 +4｜流浪魔物归附',d:'公平分配矿晶、菌粮与战利品，群魔死心塌地追随巢主，极易迈入【魔威滔天】。',revM:0.86,upkM:1,mor:+4,pro:+1},
{n:'魔威统御',fx:'总收入基准｜周魔威 +1｜秩序稳固',d:'赏罚分明、强者居上，收支与魔威平衡增长。',revM:1.0,upkM:1,mor:+1,pro:0},
{n:'血腥压榨令',fx:'总收入 +38%｜维护 -15%｜周魔威 -7',d:'强征魔晶与战利品并克扣魔仆口粮，短期暴利但极易引发暴动与逃散。',revM:1.38,upkM:0.85,mor:-7,pro:-1}
]},
{cat:'暗市与掠夺令',opts:[
{n:'暗穴休养生息',fx:'收入 -5%｜维护 -15%｜周魔威 +2｜低讨伐警戒',d:'隐蔽洞口专注挖矿种菌与进化发育，大幅压低维护与人类讨伐队关注。',revM:0.95,upkM:0.85,mor:+2,pro:0},
{n:'魔晶供奉',fx:'收入 +15%｜周魔威 +1｜稳定暗市销路',d:'经罗布尔锈钥匙与灰帆暗线以矿晶毒菌换取金币与军备，稳健创收。',revM:1.15,upkM:1.0,mor:+1,pro:+2},
{n:'商道劫掠令',fx:'收入 +32%｜维护 +10%｜周魔威 -2｜赏金悬赏风险',d:'遣精锐魔卫截杀过境商队与冒险者小队充实黑窖，暴利高危易招帝国通缉。',revM:1.32,upkM:1.10,mor:-2,pro:+2}
]},
{cat:'战备演训令',opts:[
{n:'群魔狩猎演武',fx:'巢卫战力 +1阶｜维护 +18%｜周魔威 +2',d:'每周组织魔卫围猎演练与陷阱协同，战时入[BattleStart]魔卫军势战力大幅跃升。',revM:1.0,upkM:1.18,mor:+2,pro:0},
{n:'吞晶节能令',fx:'维护 -12%｜收支稳健',d:'以廉价毒菌与矿晶残渣供养魔卫，压缩巢穴日常军饷开支。',revM:1.0,upkM:0.88,mor:0,pro:0}
]}
];
var FREE_LOC_LAWS=[
{cat:'化外税赋与筹饷',opts:[
{n:'轻徭薄赋',fx:'总收入 -15%｜周民心 +4｜周繁荣 +2',d:'减免荒原拓荒摊派，各族流民、佣兵与匠人纷至沓来，极易迈入【万族归心】。',revM:0.85,upkM:1,mor:+4,pro:+2},
{n:'自由互市',fx:'总收入 +5%｜周民心 +1｜周繁荣 +2',d:'免去繁苛人头税，仅按过境货栈与大集微抽互市规费，商旅兴旺且收支稳健。',revM:1.05,upkM:1,mor:+1,pro:+2},
{n:'铁血征调',fx:'总收入 +38%｜维护 -10%｜周民心 -7',d:'战时高压摊派军资与重赋，短期财力暴涨，但易致自由民外流与佣兵哗变。',revM:1.38,upkM:0.90,mor:-7,pro:-1}
]},
{cat:'万族融治令',opts:[
{n:'万族平等宪章',fx:'总收入 +12%｜周民心 +3｜周繁荣 +2',d:'彻底废除人族与异族血统高下，亚人、矮人、精灵、魔裔乃至温和魔物皆凭本事立足，每周期稳定吸引百族定居。',revM:1.12,upkM:1,mor:+3,pro:+2},
{n:'灰线招贤',fx:'总收入 +25%｜周繁荣 +3｜邻境势力忌惮',d:'公开延揽被各方通缉的矮人秘匠、暗精灵学者、炼金怪才与流浪强者入驻，工坊与商税大涨。',revM:1.25,upkM:1,mor:0,pro:+3},
{n:'强者为尊契约',fx:'总收入 +15%｜维护 -15%｜周民心 -1',d:'奉行荒原实力契约，以战功与实力分配话语权，大幅削减行政耗费并吸引兽人及好战佣兵团投奔。',revM:1.15,upkM:0.85,mor:-1,pro:+1}
]},
{cat:'边疆治安令',opts:[
{n:'公允契约仲裁',fx:'周民心 +2｜周繁荣 +1｜多族共议断案',d:'设立由各族代表共治的契约仲裁庭，彻底摆脱圣都教会与旧贵族私审，护商保民。',revM:1.0,upkM:1,mor:+2,pro:+1},
{n:'佣兵共治巡防',fx:'守备战力 +1阶｜维护 +15%｜周民心 +1',d:'重金聘请多族自由佣兵团轮值巡边，强势威慑强盗、捕奴团与越境探子。',revM:1.0,upkM:1.15,mor:+1,pro:+1},
{n:'法外黑市宽容',fx:'总收入 +22%｜维护 -10%｜周民心 -2｜周繁荣 +2',d:'默许走私货栈、灰帆销赃与无主遗物暗市流通并按成抽头，暴利高危但客流汹涌。',revM:1.22,upkM:0.90,mor:-2,pro:+2}
]},
{cat:'化外产业令',opts:[
{n:'免税百族大集',fx:'总收入 +10%｜周民心 +1｜周繁荣 +3',d:'面向七大陆行商与化外诸族开放定期免税大集，繁荣度飙升。',revM:1.10,upkM:1,mor:+1,pro:+3},
{n:'秘药酿酒特产专营',fx:'葡萄园与药草温室收入 +30%｜周繁荣 +1',d:'统一品控并经灰帆商路外销果酒、炼金草药与各族风物，高附加值产业暴涨。',revM:1.0,upkM:1,mor:0,pro:+1,specBoost:1.3},
{n:'战备屯田令',fx:'总收入 -5%｜维护 -15%｜周民心 +1',d:'推行军民混编轮耕与边塞囤粮，大幅压缩守备军饷与设施维护耗费。',revM:0.95,upkM:0.85,mor:+1,pro:0}
]}
];
var PRT_BLD=[
{k:'pier',n:'深水泊位栈桥',ic:'⚓',man:4,cost:35,rev:360,upk:50,food:0,unit:'增泊',uQty:4,uSuff:'位',good:'',gQty:0,gVal:0,desc:'扩充最大泊位容量与来船吞吐量'},
{k:'drydock',n:'干船坞船厂',ic:'🔧',man:5,cost:55,rev:620,upk:90,food:0,unit:'代修',uQty:1,uSuff:'坞',good:'船坞精修盈余料箱',gQty:2,gVal:150,desc:'代修外船赚取高额金币，自家舰船享半价极速维修'},
{k:'customs',n:'海关税仓与保税栈',ic:'📦',man:4,cost:45,rev:520,upk:70,food:0,unit:'保税',uQty:1,uSuff:'栈',good:'保税转口珍货箱',gQty:2,gVal:180,desc:'关税实收率 +15% 并扩充港仓容积'},
{k:'battery',n:'海防岸炮台',ic:'💣',man:4,cost:50,rev:100,upk:85,food:0,unit:'岸防',uQty:1,uSuff:'台',good:'',gQty:0,gVal:0,desc:'港口防务战力 +25%，强势击退海盗与海怪袭港'},
{k:'lighthouse',n:'魔导灯塔与气象塔',ic:'🗼',man:3,cost:60,rev:460,upk:75,food:0,unit:'夜航',uQty:1,uSuff:'塔',good:'',gQty:0,gVal:0,desc:'夜航与海雾吞吐 +20%，每周港誉额外 +1'},
{k:'tavern',n:'海员酒馆与补给站',ic:'🍺',man:3,cost:30,rev:380,upk:45,food:0,unit:'补给',uQty:1,uSuff:'站',good:'远洋淡水干粮补给箱',gQty:3,gVal:70,desc:'招募水手与靠泊补给创收，每周港誉 +1'}
];
var PRT_SUP_LAWS=[
{n:'《海湾港口双轨定位（独立第7类资产）》',d:'完全独立于领地与自治领之外，不占领地名额。帝国特许商港享银帆舰队庇护（缴10%皇室海税）；法外/自由荒湾 0爵位、0皇室税、全种族自治，须自建水师与岸防炮！'},
{n:'《刚性清淤维护铁律》',d:'若金库与随身断供致港口堤坝灯塔维护欠费，泊位淤塞减半且港誉暴跌 -15；自家舰船靠泊本港享 0关税+半价极速修船+免费补给。'}
];
var PRT_LOC_LAWS=[
{cat:'港务秩序',opts:[
{n:'港内禁斗',fx:'周港誉 +2｜商船停泊安全度提升',d:'严禁任何舰船与佣兵在港区内私斗火拼，迅速积累商贸口碑。',revM:1.0,upkM:1.0,mor:+2,pro:+1},
{n:'铁腕缉私令',fx:'维护 +12%｜压制走私损耗',d:'水师昼夜巡湾查验暗舱，配合高税率可大幅减少走私漏税。',revM:1.08,upkM:1.12,mor:-1,pro:0},
{n:'法外黑帆庇护',fx:'收入 +22%｜周港誉 -2｜通缉船客流增',d:'允许海盗、走私船与通缉犯交保护费入港藏船销赃，暴利高危。',revM:1.22,upkM:1.05,mor:-2,pro:+2}
]},
{cat:'商贸招徕',opts:[
{n:'公允关税',fx:'周港誉 +2｜来船稳健增长',d:'公开透明的泊位与装卸规费，深受东海商队与金秤商会信赖。',revM:1.0,upkM:1.0,mor:+2,pro:+1},
{n:'远洋补给特惠',fx:'收入 -8%｜周港誉 +4｜水手招募易',d:'低价供应淡水干粮与修船木料，吸引远洋大船频繁挂靠。',revM:0.92,upkM:0.95,mor:+4,pro:+2},
{n:'暗夜走私抽成',fx:'收入 +28%｜周港誉 -4｜帝国海军关注',d:'暗中放行违禁魔导件与古货抽头，暴利但易招银帆舰队暗查。',revM:1.28,upkM:1.05,mor:-4,pro:+1}
]}
];
var ASSET_TIERS={
est:[
{lv:1,n:'Lv.1·开拓村领',popMax:80,maxFacLv:1,revM:1.0,cost:0,reqPop:0,reqPro:0,mats:[]},
{lv:2,n:'Lv.2·男爵石堡',popMax:160,maxFacLv:2,revM:1.12,cost:80,reqPop:50,reqPro:45,mats:[{k:'石木/精铁',re:/精铁矿|建筑石木|铁锭|寒铁/,q:4}]},
{lv:3,n:'Lv.3·子爵商领',popMax:300,maxFacLv:2,revM:1.25,cost:260,reqPop:110,reqPro:65,mats:[{k:'完整魔晶',re:/完整魔晶|魔晶/,q:3},{k:'百炼冷钢',re:/百炼冷钢|精钢|寒铁/,q:4}]},
{lv:4,n:'Lv.4·伯爵重镇',popMax:550,maxFacLv:3,revM:1.40,cost:650,reqPop:220,reqPro:82,mats:[{k:'高纯魔晶',re:/高纯度魔晶|魔晶结晶/,q:3},{k:'古代残缺符文',re:/古代残缺符文|符文/,q:2}]},
{lv:5,n:'✦圣阶·圣裔/大公圣领',popMax:800,maxFacLv:3,revM:1.55,cost:1600,reqPop:380,reqPro:92,facDisc:0.85,mats:[{k:'圣辉/真龙重材',re:/高纯度魔晶|星辉秘银|真龙鳞/,q:4}],holyTop:true}
],
free:[
{lv:1,n:'Lv.1·荒野哨寨',popMax:70,maxFacLv:1,revM:1.0,cost:0,reqPop:0,reqPro:0,mats:[]},
{lv:2,n:'Lv.2·拓荒堡垒',popMax:150,maxFacLv:2,revM:1.15,cost:160,reqPop:45,reqPro:40,mats:[{k:'石木/精铁',re:/精铁矿|建筑石木|铁锭|寒铁/,q:4}]},
{lv:3,n:'Lv.3·自由领主城',popMax:280,maxFacLv:2,revM:1.30,cost:420,reqPop:100,reqPro:62,mats:[{k:'完整魔晶',re:/完整魔晶|魔晶/,q:3},{k:'百炼冷钢',re:/百炼冷钢|精钢|寒铁/,q:4}]},
{lv:4,n:'Lv.4·边境自治公国',popMax:500,maxFacLv:3,revM:1.45,cost:1100,reqPop:200,reqPro:80,mats:[{k:'高纯魔晶',re:/高纯度魔晶|魔晶结晶/,q:3},{k:'古代残缺符文',re:/古代残缺符文|符文/,q:2}]},
{lv:5,n:'Lv.5·👑自由王城',popMax:800,maxFacLv:3,revM:1.55,cost:2400,reqPop:450,reqPro:92,reqGuard:200,reqRep:70,facDisc:0.85,mats:[{k:'星辉秘银',re:/星辉秘银|秘银/,q:6},{k:'高纯魔晶',re:/高纯度魔晶|魔晶结晶/,q:6},{k:'古代残缺符文',re:/古代残缺符文|符文/,q:4}]}
],
drg:[
{lv:1,n:'一阶·幼栖岩窟',popMax:35,maxFacLv:1,revM:1.0,cost:0,reqPop:0,reqPro:0,mats:[]},
{lv:2,n:'二阶·秘窟龙堡',popMax:80,maxFacLv:2,revM:1.18,cost:260,reqPop:25,reqPro:60,mats:[{k:'北境寒铁',re:/北境寒铁|寒铁/,q:4}]},
{lv:3,n:'三阶·赤曜王巢',popMax:160,maxFacLv:2,revM:1.35,cost:650,reqPop:60,reqPro:75,mats:[{k:'高纯魔晶',re:/高纯度魔晶|魔晶结晶/,q:3},{k:'亚龙鳞片',re:/亚龙鳞|龙鳞/,q:4}]},
{lv:4,n:'四阶·太古穹顶圣巢',popMax:320,maxFacLv:3,revM:1.55,cost:1600,reqPop:120,reqPro:88,mats:[{k:'真龙鳞片',re:/真龙鳞|龙鳞/,q:2},{k:'古代残缺符文',re:/古代残缺符文|符文/,q:3}]},
{lv:5,n:'✦圣阶·双界龙庭',popMax:500,maxFacLv:3,revM:1.75,cost:3000,reqPop:200,reqPro:95,mats:[{k:'太古龙晶/星辉秘银',re:/星辉秘银|龙晶|高纯度魔晶/,q:4}],holyTop:true}
],
shp:[
{lv:1,n:'Lv.1·地方铺面',popMax:20,maxFacLv:1,revM:1.0,cost:0,reqPop:0,reqPro:0,reqBiz:0,mats:[]},
{lv:2,n:'Lv.2·区域商行',popMax:45,maxFacLv:2,revM:1.18,cost:150,reqPop:16,reqPro:55,reqBiz:20,mats:[]},
{lv:3,n:'Lv.3·金秤特许商行',popMax:90,maxFacLv:2,revM:1.38,cost:480,reqPop:36,reqPro:75,reqBiz:50,mats:[{k:'完整魔晶',re:/完整魔晶|魔晶/,q:3}]},
{lv:4,n:'Lv.4·传奇商业财团',popMax:200,maxFacLv:3,revM:1.65,cost:1500,reqPop:75,reqPro:90,reqBiz:80,mats:[{k:'高纯魔晶',re:/高纯度魔晶|魔晶结晶/,q:3}]}
],
sea:[
{lv:1,n:'Lv.1·单桅武装快船',popMax:16,sail:4,hullMax:800,maxCan:2,maxCanTier:'精铸',maxFacLv:1,revM:1.0,cost:0,reqPop:0,reqPro:0,mats:[]},
{lv:2,n:'Lv.2·双桅武装商船',popMax:40,sail:8,hullMax:1600,maxCan:6,maxCanTier:'魔导',maxFacLv:2,revM:1.25,cost:180,reqPop:14,reqPro:0,mats:[{k:'百炼冷钢',re:/百炼冷钢|精钢|寒铁/,q:4},{k:'完整魔晶',re:/完整魔晶|魔晶/,q:2}]},
{lv:3,n:'Lv.3·魔导巡洋帆舰',popMax:85,sail:16,hullMax:2800,maxCan:12,maxCanTier:'史诗',maxFacLv:2,revM:1.55,cost:420,reqPop:32,reqPro:0,mats:[{k:'北境寒铁',re:/北境寒铁|寒铁/,q:5},{k:'高纯魔晶',re:/高纯度魔晶|魔晶结晶/,q:2}]},
{lv:4,n:'Lv.4·传奇星帆旗舰',popMax:160,sail:28,hullMax:4500,maxCan:20,maxCanTier:'史诗',maxFacLv:3,revM:2.00,cost:1200,reqPop:65,reqPro:0,mats:[{k:'星辉秘银',re:/星辉秘银|秘银/,q:6},{k:'高纯魔晶',re:/高纯度魔晶|魔晶结晶/,q:4},{k:'古代残缺符文',re:/古代残缺符文|符文/,q:3}]}
],
bld:[
{lv:1,n:'Lv.1·暗夜男爵堡',popMax:60,maxFacLv:1,revM:1.0,cost:0,reqPop:0,reqPro:0,mats:[]},
{lv:2,n:'Lv.2·双塔子爵堡',popMax:120,maxFacLv:2,revM:1.18,cost:160,reqPop:45,reqPro:60,mats:[]},
{lv:3,n:'Lv.3·绯月伯爵古堡',popMax:240,maxFacLv:2,revM:1.35,cost:450,reqPop:95,reqPro:75,mats:[{k:'高纯魔晶',re:/高纯度魔晶|魔晶结晶/,q:2}]},
{lv:4,n:'Lv.4·永夜亲王血城',popMax:450,maxFacLv:3,revM:1.55,cost:1200,reqPop:180,reqPro:88,mats:[{k:'高纯魔晶',re:/高纯度魔晶|魔晶结晶/,q:4}]}
],
prt:[
{lv:1,n:'Lv.1·荒湾木栈',popMax:30,berthMax:4,wkShips:12,baseMaint:600,maxFacLv:1,revM:1.0,cost:0,reqPop:0,reqPro:0,mats:[]},
{lv:2,n:'Lv.2·商贸良港',popMax:65,berthMax:10,wkShips:30,baseMaint:1500,maxFacLv:2,revM:1.25,cost:240,reqPop:0,reqPro:50,mats:[{k:'建筑石木',re:/建筑石木|石木/,q:6},{k:'精铁矿',re:/精铁矿|精铁|铁锭/,q:4}]},
{lv:3,n:'Lv.3·铁甲深水港',popMax:130,berthMax:22,wkShips:65,baseMaint:3200,maxFacLv:3,revM:1.55,cost:620,reqPop:0,reqPro:72,mats:[{k:'百炼冷钢',re:/百炼冷钢|精钢|寒铁/,q:6},{k:'完整魔晶',re:/完整魔晶|魔晶/,q:4}]},
{lv:4,n:'Lv.4·沧海自由枢纽',popMax:240,berthMax:45,wkShips:140,baseMaint:6500,maxFacLv:3,revM:2.00,cost:1500,reqPop:0,reqPro:88,facDisc:0.85,mats:[{k:'星辉秘银',re:/星辉秘银|秘银/,q:5},{k:'高纯魔晶',re:/高纯度魔晶|魔晶结晶/,q:4},{k:'古代残缺符文',re:/古代残缺符文|符文/,q:3}]}
],
lair:[
{lv:1,n:'Lv.1·荒野魔窟',popMax:45,maxFacLv:1,revM:1.0,cost:0,reqPop:0,reqPro:0,mats:[]},
{lv:2,n:'Lv.2·暗影巢堡',popMax:100,maxFacLv:2,revM:1.18,cost:180,reqPop:35,reqPro:58,mats:[{k:'完整魔晶',re:/完整魔晶|魔晶/,q:3}]},
{lv:3,n:'Lv.3·魔物王穴',popMax:200,maxFacLv:2,revM:1.38,cost:480,reqPop:85,reqPro:74,mats:[{k:'高纯魔晶',re:/高纯度魔晶|魔晶结晶/,q:3},{k:'暗影黑曜晶/寒铁',re:/暗影黑曜晶|黑曜|寒铁/,q:4}]},
{lv:4,n:'Lv.4·深渊魔城',popMax:400,maxFacLv:3,revM:1.60,cost:1350,reqPop:165,reqPro:88,facDisc:0.85,mats:[{k:'高纯魔晶',re:/高纯度魔晶|魔晶结晶/,q:5},{k:'古代残缺符文',re:/古代残缺符文|符文/,q:3}]}
]
};
function detectAssetLv(kind,castle,isHoly){
var s=String(castle||'');
if(kind==='est'&&(isHoly||/圣阶|圣赐|圣辉|大公圣领/.test(s)))return 5;
if(kind==='free'&&/自由王城|王城/.test(s))return 5;
if(kind==='drg'&&/圣阶|双界龙庭/.test(s))return 5;
var m=s.match(/Lv\.?\s*(\d+)/i);if(m)return Math.max(1,Math.min(5,parseInt(m[1],10)));
if(/四阶|伯爵重镇|狮心纹章城堡|伯爵大庄园|太古穹顶|传奇|旗舰|亲王|公国|沧海自由枢纽|自由枢纽|深渊魔城/.test(s))return 4;
if(/三阶|子爵|赤曜王巢|金秤特许|巡洋|自由领主城|伯爵古堡|铁甲深水港|深水港|魔物王穴/.test(s))return 3;
if(/二阶|男爵石堡|男爵堡|秘窟龙堡|区域商行|双桅|拓荒堡垒|双塔|商贸良港|暗影巢堡/.test(s))return 2;
return 1;
}
function getTierDef(kind,lv){var arr=ASSET_TIERS[kind]||ASSET_TIERS.est;return arr.find(function(x){return x.lv===lv;})||arr[0];}
function getShipEffCan(est){
if(!est||est.kind!=='sea')return {eff:0,tot:0,sail:4};
var td=getTierDef('sea',est.assetLv||1),sail=td.sail||4,tot=est.cannons||0;
var eff=Math.min(tot,Math.max(0,Math.floor(((est.pop||0)-sail)/2)));
return {eff:eff,tot:tot,sail:sail,idle:Math.max(0,tot-eff)};
}
function countAssetMat(st,wh,re){
var tot=0;
function addArr(arr){(arr||[]).forEach(function(x){var s=typeof x==='string'?x:(x&&x.n?(x.n+'×'+(x.q||1)):'');if(re.test(s)){var qm=s.match(/[×xX*]\s*(\d+)/);tot+=(qm?parseInt(qm[1],10):1);}});}
addArr(st&&st.随身物品);addArr(wh&&wh.pub);addArr(wh&&wh.priv);
return tot;
}

function getBldList(kind){return kind==='prt'?PRT_BLD:(kind==='sea'?SEA_BLD:(kind==='lair'?LAIR_BLD:(kind==='drg'?DRG_BLD:(kind==='bld'?BLD_BLD:(kind==='shp'?SHP_BLD:EST_BLD)))));}
function getSupList(kind){return kind==='prt'?PRT_SUP_LAWS:(kind==='sea'?SEA_SUP_LAWS:(kind==='lair'?LAIR_SUP_LAWS:(kind==='free'?FREE_SUP_LAWS:(kind==='drg'?DRG_SUP_LAWS:(kind==='bld'?BLOOD_SUP_LAWS:(kind==='shp'?SHP_SUP_LAWS:SUP_LAWS))))));}
function getLawCats(kind){return kind==='prt'?PRT_LOC_LAWS:(kind==='sea'?SEA_LOC_LAWS:(kind==='lair'?LAIR_LOC_LAWS:(kind==='free'?FREE_LOC_LAWS:(kind==='drg'?DRG_LOC_LAWS:(kind==='bld'?BLOOD_LOC_LAWS:(kind==='shp'?SHP_LOC_LAWS:LOC_LAWS))))));}

function normAssetArr(raw){
var src=Array.isArray(raw)?raw:(typeof raw==='string'&&raw.trim()&&raw.trim()!=='无'?[raw]:[]);
var out=[];
src.forEach(function(item){
var s=String(item||'').trim();if(!s||s==='无')return;
var cur='',dp=0;
for(var i=0;i<s.length;i++){
var ch=s[i];
if(ch==='{')dp++;else if(ch==='}'&&dp>0)dp--;
if(dp===0&&(ch===';'||ch==='；')){if(cur.trim())out.push(cur.trim());cur='';continue;}
cur+=ch;
}
if(cur.trim())out.push(cur.trim());
});
return out;
}
function parseAssetObj(raw){
var s=(typeof topWin.__eldT2S==='function'?topWin.__eldT2S(String(raw||'')):String(raw||'')).trim(),bi=s.indexOf('{');
if(bi===-1)return null;
var nm=s.slice(0,bi).trim(),inner=s.slice(bi+1).replace(/\}\s*$/,''),ps=inner.split(/[|｜]/).map(function(x){return x.trim();});
if(ps.length<4)return null;
if(/^门店|业态[：:]|店长[：:]|货源[：:]|定价[：:]/.test(inner))return null;
var kind=/泊位[：:]|港誉[：:]|港建[：:]|港规[：:]/.test(inner)?'prt':(/船体[：:]|船员[：:]|周航运利[：:]|船规[：:]/.test(inner)?'sea':(/魔威[：:]|魔仆[：:]|巢规[：:]|魔窟[：:]/.test(inner)||/魔巢|魔窟/.test(ps[1]||'')?'lair':(/龙威[：:]|巢律[：:]|宝窟[：:]/.test(inner)?'drg':(/采血领民[：:]|供血仆[：:]|血律[：:]/.test(inner)?'bld':(/雇员[：:]|商誉[：:]|商规[：:]/.test(inner)?'shp':(/自治法[：:]|自由自治领|化外领|自由王城/.test(inner)?'free':(/(?:^|[|｜])(?:领民|人口|领地人口|庄园人口|居民|庄户|农户|人数|民心|粮储|内法)[：:]/.test(inner)||/庄园|领地|男爵|子爵|伯爵|侯爵|公爵|圣赐|主堡|封地/.test(nm+' '+(ps[0]||'')+' '+(ps[1]||''))?'est':'')))))));
if(!kind)return null;
var _isHolyA=(kind==='est'||kind==='drg')&&/圣赐|圣辉|圣焰|教廷|圣阶|双界龙庭/.test(s);
var _aLv=detectAssetLv(kind,ps[1]||'',_isHolyA),_td0=getTierDef(kind,_aLv);
var _isImpPort=(kind==='prt')&&/帝国特许|帝国港|圣火港|潮风港|银锚湾|蔚蓝港|银帆/.test(s)&&!/荒湾|法外|自由荒湾|碎星|赤礁|沉雾|断锚/.test(s);
var o={kind:kind,name:nm,rawFull:s,zone:ps[0]||'',castle:ps[1]||'',assetLv:_aLv,pop:kind==='prt'?(_td0.popMax||30):(kind==='sea'?12:(kind==='est'||kind==='free'?45:(kind==='bld'?36:(kind==='lair'?24:12)))),crewMax:_td0.popMax||16,berthUsed:3,berthMax:_td0.berthMax||4,wkShips:_td0.wkShips||12,tariff:10,isImpPort:_isImpPort,morale:kind==='prt'?65:72,prosp:kind==='prt'?65:48,food:(kind==='est'||kind==='free')?1200:(kind==='bld'?8:0),foodLabel:'',hullHp:_td0.hullMax||800,hullMax:_td0.hullMax||800,cannons:kind==='sea'?2:0,cannonTier:'凡铁',hullTier:'加固橡木壳',guardN:kind==='prt'?10:(kind==='shp'?6:12),guardLv:5,guardTxt:kind==='prt'?'10人·Lv.5水师':(kind==='sea'?'水手Lv.5':'12人·Lv.4卫队'),blds:{},bldLvs:{},laws:[],customLaws:[],isHoly:_isHolyA};
var bList=getBldList(kind),lCats=getLawCats(kind),allStdLaws=[];
lCats.forEach(function(c){c.opts.forEach(function(op){allStdLaws.push(op.n);});});
for(var i=2;i<ps.length;i++){
var seg=ps[i];
if(/^泊位[：:]/.test(seg)){var bmS=seg.match(/(\d+)\s*\/\s*(\d+)/);if(bmS){o.berthUsed=parseInt(bmS[1],10);o.berthMax=parseInt(bmS[2],10);}var wsM=seg.match(/周泊\s*(\d+)/);if(wsM)o.wkShips=parseInt(wsM[1],10);}
else if(/^税率[：:]/.test(seg)){var tmS=seg.match(/(\d+)/);if(tmS)o.tariff=Math.max(5,Math.min(25,parseInt(tmS[1],10)));}
else if(/^船体[：:]/.test(seg)){var hmS=seg.match(/(\d+)\s*\/\s*(\d+)/);if(hmS){o.hullHp=parseInt(hmS[1],10);o.hullMax=parseInt(hmS[2],10);}}
else if(/^火炮[：:]/.test(seg)){var cmS=seg.match(/(\d+)/);if(cmS)o.cannons=parseInt(cmS[1],10);if(/史诗/.test(seg))o.cannonTier='史诗';else if(/魔导/.test(seg))o.cannonTier='魔导';else if(/精铸/.test(seg))o.cannonTier='精铸';else o.cannonTier='凡铁';}
else if(/^(?:领民|人口|领地人口|庄园人口|居民|庄户|农户|人数|采血领民|供血仆|雇员|眷属|亚龙|船员|魔仆|魔物)[：:]/.test(seg)){var m=seg.match(/(\d+)(?:\s*\/\s*(\d+))?/);if(m){o.pop=parseInt(m[1],10);if(m[2])o.crewMax=parseInt(m[2],10);}}
else if(/^(?:民心|威望|商誉|龙威|魔威|士气|港誉)[：:]/.test(seg)){var m2=seg.match(/(-?\d+)/);if(m2){o.morale=Math.max(0,Math.min(100,parseInt(m2[1],10)));if(kind==='prt')o.prosp=o.morale;}}
else if(/^(?:繁荣|商脉)[：:]/.test(seg)){var m3=seg.match(/(\d+)/);if(m3)o.prosp=Math.max(0,Math.min(100,parseInt(m3[1],10)));}
else if(/^(?:粮储|血窖|货仓|宝窟|魔窟|港仓)[：:]/.test(seg)){
var fv=seg.replace(/^(?:粮储|血窖|货仓|宝窟|魔窟|港仓)[：:]/,'').trim();o.foodLabel=fv;
var m4=fv.match(/(\d+)/);
if(m4){var fNum=parseInt(m4[1],10);o.food=((kind==='est'||kind==='free')&&/份|捆/.test(fv)&&!/KG/i.test(fv))?(fNum*10):fNum;}
}
else if(/^(?:收支|周净税|周税收|周净利|周血税|周航运利|周矿利)[：:]/.test(seg)){o.rawRevStr=seg.replace(/^(?:收支|周净税|周税收|周净利|周血税|周航运利|周矿利)[：:]/,'').trim();}
else if(/^(?:守备|护卫|武装|水师)[：:]/.test(seg)){if(kind==='sea'&&/(\d+)\s*门/.test(seg)&&!o.cannons){o.cannons=parseInt(RegExp.$1,10);if(/魔导/.test(seg))o.cannonTier='魔导';else if(/精铸/.test(seg))o.cannonTier='精铸';}
o.guardTxt=seg.replace(/^(?:守备|护卫|武装|水师)[：:]/,'').trim();
var gm=o.guardTxt.match(/(\d+)\s*人/),lm=o.guardTxt.match(/Lv\.?\s*(\d+)/i);
if(gm)o.guardN=parseInt(gm[1],10);if(lm)o.guardLv=parseInt(lm[1],10);
}
else if(/^(?:基建|设施|商路|改装|港建)[：:]/.test(seg)){if(kind==='sea'){if(/星辉/.test(seg))o.hullTier='星辉结界壳';else if(/魔导护壳/.test(seg))o.hullTier='魔导护壳';else if(/寒铁/.test(seg))o.hullTier='北境寒铁肋板';}
var bRaw=seg.replace(/^(?:基建|设施|商路|改装|港建)[：:]/,'').trim();
var bClean=bRaw.replace(/战马牧场(?:\s*[×xX*]\s*\d+)?|牧马场/g,'');
var kwMap={farm:/麦田|良田|农田/,horse:/战马|牧马|养马|马厩/,pasture:/牧场|畜牧|长毛羊|羊群|奶牛/,vine:/葡萄|酒坊/,herb:/药草|药田|温室/,forge:/熔炉|铁匠/,quarry:/伐木|采石/,market:/集市|商栈/,barrack:/兵营/,dtower:/驯龙高塔/,cellar:/血窖/,bmanor:/采血庄园/,ward:/结界/,bats:/蝠巢/,shade:/遮阳|回廊/,canal:/暗渠/,bstudy:/书斋|血法/,ball:/宴会/,branch:/分号|铺面/,wagon:/货车|马车|商队/,escort:/护镖/,black:/黑市|暗线/,vault:/珍宝阁|寄售/,cold:/冷库/,mirror:/传讯镜/,dock:/船席|联营/,dforge:/熔岩锻炉|地火锻/,adome:/极光温巢|冰晶穹/,hotspr:/地热灵泉|温泉/,hatch:/孵育池|龙蛋/,dmarket:/宝窟外市|驼铃外市/,dwatch:/高空龙哨|龙哨/,daltar:/龙眠坛|龙眠祭坛/,cargo:/远洋大?货舱|防水货舱|货舱/,quarters:/扩建水手舱|水手舱/,divebell:/魔导潜水钟|潜水钟/,msail:/顺风铭文帆|破浪铭文帆|铭文帆/,ram:/北境寒铁撞角|寒铁撞角|撞角/,galley:/远洋鲜食厨房|厨房/,pier:/栈桥|泊位/,drydock:/干船坞|船厂/,customs:/海关|税仓|保税/,battery:/岸炮|海防炮/,lighthouse:/灯塔|气象塔/,tavern:/海员酒馆|补给站|水站/,hatchery:/孵化温巢|温巢|孵育/,fungus:/毒瘴菌圃|菌圃|毒菌/,boneforge:/骸骨工坊|骨坊/,crystvein:/魔晶矿脉|矿脉|魔晶矿/,trapmaze:/陷阱迷道|迷道|陷阱/,lootvault:/战利品黑窖|战利品窖|黑窖/,totem:/荒野图腾坛|图腾坛|魔威坛/};
bList.forEach(function(bd){
var re1=new RegExp(bd.n+'(?:\\s*Lv\\.?\\s*(\\d+))?\\s*[×xX*]\\s*(\\d+)','i'),re2=new RegExp(bd.n+'(?:\\s*Lv\\.?\\s*(\\d+))?','i');
var src=(bd.k==='pasture')?bClean:bRaw;
var mm=src.match(re1);
if(mm){if(mm[1])o.bldLvs[bd.k]=Math.max(1,Math.min(3,parseInt(mm[1],10)));o.blds[bd.k]=parseInt(mm[2],10);}
else{
var m2=src.match(re2);
if(m2){if(m2[1])o.bldLvs[bd.k]=Math.max(1,Math.min(3,parseInt(m2[1],10)));o.blds[bd.k]=1;}
else if(kwMap[bd.k]&&kwMap[bd.k].test(src)){
var km=src.match(new RegExp('(?:'+kwMap[bd.k].source+')(?:\\s*Lv\\.?\\s*(\\d+))?(?:\\s*[×xX*]\\s*(\\d+))?','i'));
if(km&&km[1])o.bldLvs[bd.k]=Math.max(1,Math.min(3,parseInt(km[1],10)));
o.blds[bd.k]=(km&&km[2])?parseInt(km[2],10):1;
}
}
});
}
else if(/^(?:内法|自治法|血律|商规|巢律|巢规|船规|旗帜|港规)[：:]/.test(seg)){
var lRaw=seg.replace(/^(?:内法|自治法|血律|商规|巢律|巢规|船规|旗帜|港规)[：:]/,'').trim();
lRaw.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean).forEach(function(tok){
if(kind==='free'){var _fm={'轻税仁政':'轻徭薄赋','标准什二税':'自由互市','苛捐重税':'铁血征调','纯血清律':'万族平等宪章','亚人特区':'万族平等宪章','明法赏罚':'公允契约仲裁','私狱劳役':'法外黑市宽容','严酷特权':'法外黑市宽容','免税自由集市':'免税百族大集','名酒药草专营':'秘药酿酒特产专营','骑士演武津贴':'佣兵共治巡防'};if(_fm[tok])tok=_fm[tok];}
var matched=allStdLaws.find(function(sn){return tok.indexOf(sn)!==-1;});
if(matched){if(o.laws.indexOf(matched)===-1)o.laws.push(matched);}
else if(!/^无$|^基础|^默认/.test(tok)&&o.customLaws.indexOf(tok)===-1){o.customLaws.push(tok);}
});
}
}
if(!Object.keys(o.blds).length){if(kind==='prt'){o.blds.pier=1;o.blds.tavern=1;}else if(kind==='est'){o.blds.farm=2;o.blds.horse=1;}else if(kind==='free'){o.blds.farm=2;o.blds.quarry=1;}else if(kind==='sea'){o.blds.cargo=1;}else if(kind==='bld'){o.blds.cellar=1;o.blds.bmanor=2;}else if(kind==='drg'){o.blds.hotspr=1;o.blds.dmarket=1;}else if(kind==='lair'){o.blds.fungus=1;o.blds.crystvein=1;o.blds.trapmaze=1;o.blds.lootvault=1;}else{o.blds.branch=1;o.blds.wagon=1;}}
if(kind==='sea'){o.crewMax=Math.max(o.crewMax||0,(_td0.popMax||16)+(o.blds.quarters||0)*8);}
lCats.forEach(function(cat,ci){
if(ci<3&&!cat.opts.some(function(op){return o.laws.indexOf(op.n)!==-1;}))o.laws.push(ci===0&&cat.opts[1]?cat.opts[1].n:cat.opts[0].n);
});
return o;
}
var EST_ECO_MODES=[
{k:'auto',n:'🔄 自动识别（按种族/领地名）'},
{k:'normal',n:'🏛️ 常规活人军制（吃粮发饷）'},
{k:'undead',n:'💀 死灵军制（0粮·魂火维系-70%·唤灵起骸）'},
{k:'construct',n:'⚙️ 构装军制（0粮·魔能维系-50%·零怠工）'},
{k:'elemental',n:'✨ 元素生态（0粮·晶核维系-50%·熔炉+15%）'},
{k:'infernal',n:'🔥 炼狱生态（0皇税·熔炉+15%·可选赤币）'},
{k:'sylvan',n:'🌿 森灵生态（粮耗-35%·温室/菌圃产灵露）'},
{k:'slime',n:'🫧 史莱姆生态（0凡粮·分裂增殖-30%）'},
{k:'marine',n:'🌊 海洋眷族（港/舰维护-25%·航运+15%）'},
{k:'nomad',n:'🐎 游牧骑兵（牧场产粮+50%·防务+15%骑兵）'},
{k:'subterranean',n:'⚒️ 地渊矿匠（矿/炉产出+20%·造价-10%）'},
{k:'charm',n:'💜 魅影夜宴（商行/自治+12%·招贤-15%）'}
];
function getRaceEstateTrait(stObj,est,wh){
var manualMode=(wh&&wh.ecoMode&&wh.ecoMode!=='auto')?String(wh.ecoMode):'';
var k=manualMode||'';
if(!k){
  var enProbe=String((est&&est.name)||'')+' '+String((est&&est.guardTxt)||'')+' '+String((est&&est.zone)||'');
  var rcProbe=String((stObj&&stObj.种族)||'')+' '+String((stObj&&stObj.职业)||'');
  if(/亡灵|骷髅|骸骨|死灵|冥府|幽魂|不死|骨兵|巫妖/.test(enProbe))k='undead';
  else if(/傀儡|发条|构装|魔导偶|人偶/.test(enProbe))k='construct';
  else if(/炽渊|炼狱|赤渊|灰烬|冥灯/.test(enProbe))k='infernal';
  else if(/史莱姆|凝胶/.test(enProbe))k='slime';
  else if(/不死冥裔|怨灵|幽魂|食尸鬼|骷髅|巫妖|亡灵/.test(rcProbe))k='undead';
  else if(/魔导人偶|发条偶|石像鬼|机械天使|傀儡术士/.test(rcProbe))k='construct';
  else if(/熔岩火灵|极地冰元素|火灵|冰元素/.test(rcProbe))k='elemental';
  else if(/曜角太古真魔|烬火贵裔|冥灯烛裔|夜光菌灵|三尾狱犬/.test(rcProbe))k='infernal';
  else if(/森精灵|森妖花灵|花灵|森林妖精/.test(rcProbe))k='sylvan';
  else if(/史莱姆/.test(rcProbe))k='slime';
  else if(/人鱼|深海海怪|海怪|琉璃水母/.test(rcProbe))k='marine';
  else if(/人马|战兽人|熊裔|狮裔|蛮牛|赤狐|雪狐/.test(rcProbe))k='nomad';
  else if(/矮人|暗精灵|狗头人/.test(rcProbe))k='subterranean';
  else if(/魅魔|月光蛾/.test(rcProbe))k='charm';
  else k='normal';
}
var base={k:k,manual:!!manualMode,name:'常规活人军制',badge:'',c:'#bfb086',foodMult:1.0,noFood:false,foodTileLbl:'🌾 粮储',foodTileVal:'',guardPayMult:1.0,guardPayLbl:'军饷',maintMult:1.0,facDiscMult:1.0,defMult:1.0,revMult:1.0,popCostMult:1.0,gdCostMult:1.0,minPopMor:50,minGdMor:45,morAdd:0,zeroCrownTax:false,noSloth:false,infernalCoin:false,recTitle:'📯 招兵买马 · 四锁募民与扩编',recPopLbl:'募',recLocLbl:'🛡️ 本地征兵',recMercLbl:'⚔️ 外聘精锐',legionTag:'',aiNote:''};
if(k==='undead'){
  return Object.assign(base,{name:'💀 死灵军制',badge:'💀 死灵军制：0凡粮·魂火维系(-70%)·低价起骸',c:'#c9a8ff',foodMult:0,noFood:true,foodTileLbl:'💀 魂火储量',foodTileVal:'冥尘/魂火充沛（0凡粮）',guardPayMult:0.30,guardPayLbl:'魂火维系',popCostMult:0.65,gdCostMult:0.65,minPopMor:20,minGdMor:20,noSloth:true,recTitle:'💀 唤灵起骸 · 魂火塑兵',recPopLbl:'唤灵补',recLocLbl:'🦴 骸骨起兵',recMercLbl:'💀 招魂精锐',legionTag:'骸骨死灵军团',aiNote:'【生态适配·💀死灵军制】麾下亡灵/骷髅不耗凡粮、不领金币军饷，仅耗低额魂火/骨粉维系，唤灵起骸免温饱门槛；正文描写严禁出现骷髅排队领面包发薪水等出戏桥段！'});
}
if(k==='construct'){
  return Object.assign(base,{name:'⚙️ 构装军制',badge:'⚙️ 构装军制：0凡粮·魔能维护(-50%)·工坊+10%·零怠工',c:'#8ec5eb',foodMult:0,noFood:true,foodTileLbl:'⚙️ 魔能储芯',foodTileVal:'发条/晶核充沛（0凡粮）',guardPayMult:0.50,guardPayLbl:'魔能维护',maintMult:0.85,minPopMor:20,minGdMor:20,noSloth:true,recTitle:'⚙️ 构装装配 · 魔导列装',recPopLbl:'装配',recLocLbl:'🔧 产线改装',recMercLbl:'⚙️ 精铸机兵',legionTag:'魔导构装卫队',aiNote:'【生态适配·⚙️构装军制】构装偶/人偶昼夜无休、不耗凡粮、不领薪饷，仅耗魔晶润滑与工坊维护。'});
}
if(k==='elemental'){
  return Object.assign(base,{name:'✨ 元素生态',badge:'✨ 元素生态：0凡粮·晶核维系(-50%)·熔炉魔晶+15%',c:'#80deea',foodMult:0,noFood:true,foodTileLbl:'✨ 晶核储量',foodTileVal:'元素涌流自给（0凡粮）',guardPayMult:0.50,guardPayLbl:'晶核维系',minPopMor:25,minGdMor:25,noSloth:true,recTitle:'✨ 凝聚元素 · 灵核扩编',recPopLbl:'凝聚',recLocLbl:'✨ 分流灵核',recMercLbl:'🔥 召唤高阶元素',legionTag:'元素魔卫军团',aiNote:'【生态适配·✨元素生态】元素生命体不食谷物、不领军饷，以魔晶灵脉维系身躯。'});
}
if(k==='infernal'){
  return Object.assign(base,{name:'🔥 炼狱生态',badge:'🔥 炼狱生态：0皇室税·熔炉+15%·周威+2·可选赤币结算',c:'#ff8a7a',guardPayLbl:'赤渊军费',morAdd:2,zeroCrownTax:true,infernalCoin:true,legionTag:'赤渊狱裔战团',aiNote:'【生态适配·🔥炼狱生态】赤渊领地不向人族皇室纳税，熔炉/锻造产出+15%，支持按炼狱赤币(1:1金币)或金币结算周收益。'});
}
if(k==='sylvan'){
  return Object.assign(base,{name:'🌿 森灵生态',badge:'🌿 森灵生态：粮耗-35%·温室/菌圃产灵露·周心+2',c:'#9be0a8',foodMult:0.65,morAdd:2,aiNote:'【生态适配·🌿森灵生态】森灵/花灵以草药温室与林圃灵露自然供养，凡粮消耗降低35%，免强造麦田。'});
}
if(k==='slime'){
  return Object.assign(base,{name:'🫧 史莱姆生态',badge:'🫧 史莱姆生态：0凡粮·分裂增殖-30%·周威+2',c:'#a8f0e8',foodMult:0,noFood:true,foodTileLbl:'🫧 凝胶魔池',foodTileVal:'营养液/魔晶自给（0凡粮）',guardPayMult:0.55,guardPayLbl:'凝胶供养',popCostMult:0.70,gdCostMult:0.70,minPopMor:25,minGdMor:25,morAdd:2,recTitle:'🫧 凝胶分裂 · 巢群增殖',recPopLbl:'分裂',recLocLbl:'🫧 凝核分化',recMercLbl:'💎 高阶粘液卫',legionTag:'史莱姆粘液军团',aiNote:'【生态适配·🫧史莱姆生态】史莱姆靠凝胶营养液与魔晶分裂增殖，不耗凡粮与常规金币军饷。'});
}
if(k==='marine'){
  return Object.assign(base,{name:'🌊 海洋眷族',badge:'🌊 海洋眷族：港/舰维护-25%·航运收益+15%',c:'#78c6f7',maintMult:(est&&(est.kind==='prt'||est.kind==='sea'))?0.75:1.0,revMult:(est&&(est.kind==='prt'||est.kind==='sea'))?1.15:1.0,aiNote:'【生态适配·🌊海洋眷族】海族掌管港口/舰船享潮汐庇护，维护费-25%、航运收益+15%。'});
}
if(k==='nomad'){
  return Object.assign(base,{name:'🐎 游牧骑兵',badge:'🐎 游牧骑兵：牧场产粮+50%·骑兵防务+15%',c:'#ffd57a',defMult:1.15,legionTag:'游牧铁骑卫队',aiNote:'【生态适配·🐎游牧骑兵】牧场产粮+50%，守备军天然列装骑兵机动编制（防务+15%）。'});
}
if(k==='subterranean'){
  return Object.assign(base,{name:'⚒️ 地渊矿匠',badge:'⚒️ 地渊矿匠：矿/炉产出+20%·设施造价-10%',c:'#e0b878',facDiscMult:0.90,aiNote:'【生态适配·⚒️地渊矿匠】矮人/暗精灵/狗头人精擅采矿锻造，矿场与锻炉产出+20%、设施造价-10%。'});
}
if(k==='charm'){
  return Object.assign(base,{name:'💜 魅影夜宴',badge:'💜 魅影夜宴：商行/自治+12%·招贤募民-15%',c:'#e0b0ff',revMult:(est&&(est.kind==='shp'||est.kind==='free'||est.kind==='est'))?1.12:1.0,popCostMult:0.85,aiNote:'【生态适配·💜魅影夜宴】魅魔/月光蛾裔凭夜宴商脉吸金，商行与自治领收益+12%、招贤募民费-15%。'});
}
return base;
}
function calcAssetEcon(est,wh){
var bList=getBldList(est.kind),lCats=getLawCats(est.kind),usedMan=0,bldRev=0,bldUpk=0,foodProd=0,hasQuarry=((est.kind==='est'||est.kind==='free')&&(est.blds.quarry||0)>0);
var _stEco=null,_bizRepEco=0,_allEco=[];try{_stEco=getLatestStat();_bizRepEco=(_stEco&&_stEco.声望&&_stEco.声望.商界!=null)?Number(_stEco.声望.商界):0;_allEco=normAssetArr(_stEco&&_stEco.不动资产);}catch(e){}
var eco=getRaceEstateTrait(_stEco,est,wh);
var lawObjs=[];
lCats.forEach(function(cat){var f=cat.opts.find(function(op){return est.laws.indexOf(op.n)!==-1;});if(f)lawObjs.push(f);});
var specM=lawObjs.some(function(l){return l.specBoost;})?1.3:1.0;
var _tDef=getTierDef(est.kind,est.assetLv||1),_tierRevM=_tDef.revM||1;
var _lvManM=[1,1,1.6,2.3],_lvRevM=[1,1,1.85,2.85],_lvUpkM=[1,1,1.5,2.1];
if(est.kind==='sea'){var _shInfo=getShipEffCan(est);usedMan=_shInfo.sail+_shInfo.eff*2;bldRev+=Math.round((est.assetLv||1)*650+_shInfo.eff*120);bldUpk+=Math.round(est.pop*18+(est.cannons||0)*25);}
var _prtInfo=null;
if(est.kind==='prt'){
var _trf=Math.max(5,Math.min(25,est.tariff||10));
var _trfVolM=_trf<=9?1.25:(_trf<=15?1.0:Math.max(0.45,1-(_trf-15)*0.045));
var _lhM=(est.blds.lighthouse||0)>0?1.20:1.0;
var _pierAdd=(est.blds.pier||0)*4*Math.max(1,(est.bldLvs&&est.bldLvs.pier)||1);
var _bMax=(_tDef.berthMax||4)+_pierAdd;
var _pWdr=/太古海神灯塔|深海珊瑚灯塔/.test(est.rawFull||'');
var _effShips=Math.max(2,Math.round(((_tDef.wkShips||12)+_pierAdd*2.5)*_trfVolM*_lhM*(_pWdr?1.35:1.0)));
var _custM=((est.blds.customs||0)>0?1.15:1.0)*(_pWdr?1.20:1.0);
var _stfP=(wh&&wh.staff)||{};
var _smugPen=(_trf>=16&&!_stfP.drill)?0.85:1.0;
var _tariffRev=Math.round(_effShips*_trf*12*_custM*_smugPen);
var _berthRev=Math.round(_effShips*18);
var _dockBonus=(_stfP.stew&&(est.blds.drydock||0)>0)?Math.round((est.blds.drydock||0)*185):0;
var _mgrM=_stfP.acct?1.15:1.0;
bldRev+=Math.round((_tariffRev+_berthRev)*_mgrM)+_dockBonus;
bldUpk+=(_tDef.baseMaint||600);
_prtInfo={tariff:_trf,berthMax:_bMax,effShips:_effShips,tariffRev:_tariffRev,berthRev:_berthRev,smugRisk:(_trf>=16&&!_stfP.drill),morTrf:(_trf<=9?3:(_trf<=15?1:(_trf<=20?-3:-6)))};
}
bList.forEach(function(bd){
var cnt=est.blds[bd.k]||0;if(cnt<=0)return;
var flv=Math.max(1,Math.min(3,(est.bldLvs&&est.bldLvs[bd.k])||1));
usedMan+=Math.round(bd.man*_lvManM[flv])*cnt;
var r=Math.round(bd.rev*_lvRevM[flv])*cnt;
if(bd.k==='market')r=Math.round(r*(1+est.prosp/100));
if((bd.k==='vine'||bd.k==='herb')&&specM>1)r=Math.round(r*specM);
if(eco.k==='construct'&&/forge|mine|quarry|boneforge|dforge|work/.test(bd.k))r=Math.round(r*1.10);
if((eco.k==='elemental'||eco.k==='infernal')&&/forge|dforge|boneforge|crystal|mine/.test(bd.k))r=Math.round(r*1.15);
if(eco.k==='subterranean'&&/mine|quarry|forge|dforge|boneforge/.test(bd.k))r=Math.round(r*1.20);
bldRev+=r;bldUpk+=Math.round(bd.upk*_lvUpkM[flv])*cnt;
var bf=Math.round((bd.food||0)*_lvRevM[flv])*cnt;
if(eco.k==='nomad'&&/pasture|ranch/.test(bd.k))bf=Math.round(bf*1.50);
if(eco.k==='sylvan'&&/herb|fungus|grove/.test(bd.k))bf+=Math.round(150*_lvRevM[flv])*cnt;
foodProd+=bf;
});
var freeMan=est.pop-usedMan;
var foodNeed=(est.kind==='est'||est.kind==='free')?Math.round((est.pop*5+est.guardN*8)*eco.foodMult):0;
var morTier=est.morale>=90?{n:'✦ 万民归心',m:1.25,fp:1,c:'#9be0a8'}:est.morale>=70?{n:'● 安居乐业',m:1.10,fp:1,c:'#b8e8d8'}:est.morale>=40?{n:'○ 勉强温饱',m:1.0,fp:1,c:'#e3d6ae'}:est.morale>=20?{n:'⚠️ 怨声载道(怠工)',m:0.70,fp:0.5,c:'#ffd54f'}:{n:'🔥 揭竿造反(税收归零)',m:0,fp:0.25,c:'#ff7b72'};
if(eco.noSloth&&est.morale>=20&&est.morale<40){morTier={n:'● 绝对服从（无怠工）',m:1.0,fp:1,c:'#c9a8ff'};}
if(est.kind==='bld')morTier.n=est.morale>=90?'✦ 永夜敬畏':est.morale>=70?'● 暗夜威严':est.morale>=40?'○ 血巢平稳':est.morale>=20?'⚠️ 血仆怠惰':'🔥 血巢哗变';
if(est.kind==='shp')morTier.n=est.morale>=90?'✦ 金秤名号':est.morale>=70?'● 商誉卓著':est.morale>=40?'○ 信用平稳':est.morale>=20?'⚠️ 商誉受损':'🔥 商行停业';
if(est.kind==='drg')morTier.n=est.morale>=90?'✦ 太古龙威':est.morale>=70?'● 龙庭敬仰':est.morale>=40?'○ 龙巢安稳':est.morale>=20?'⚠️ 眷属散漫':'🔥 宝窟动荡';
if(est.kind==='sea')morTier.n=est.morale>=90?'✦ 劈波斩浪':est.morale>=70?'● 士气高昂':est.morale>=40?'○ 航行平稳':est.morale>=20?'⚠️ 船员躁动':'🔥 哗变危局';
if(est.kind==='prt')morTier.n=est.morale>=90?'✦ 沧海明珠':est.morale>=70?'● 商船云集':est.morale>=40?'○ 港务平稳':est.morale>=20?'⚠️ 商客流失':'🔥 淤塞荒废';
if(est.kind==='free')morTier.n=est.morale>=90?'✦ 万族归心':est.morale>=70?'● 百族安居':est.morale>=40?'○ 自治平稳':est.morale>=20?(eco.noSloth?'● 绝对服从':'⚠️ 自由民离心'):'🔥 边疆兵变';
if(est.kind==='lair')morTier.n=est.morale>=90?'✦ 魔威滔天':est.morale>=70?'● 群魔臣服':est.morale>=40?'○ 巢穴平稳':est.morale>=20?(eco.noSloth?'● 死忠服从':'⚠️ 魔仆躁动'):'🔥 群魔叛乱';
if(est.kind==='est'||est.kind==='free')foodProd=Math.round(foodProd*morTier.fp);
var revM=morTier.m*_tierRevM*eco.revMult,upkM=1.0,morDelta=eco.morAdd||0,proDelta=0;
lawObjs.forEach(function(l){revM*=l.revM;upkM*=l.upkM;morDelta+=l.mor;proDelta+=l.pro;});
if(est.kind==='est'||est.kind==='free'){if((est.blds.market||0)>0)proDelta+=2*(est.blds.market||0);if(est.morale>=90)proDelta+=3;else if(est.morale>=70)proDelta+=1;else if(est.morale<40&&!eco.noSloth)proDelta-=2;}
if(est.kind==='bld'&&(est.blds.ball||0)>0)morDelta+=3*(est.blds.ball||0);
if(est.kind==='bld'&&(est.blds.shade||0)>0)morDelta+=1*(est.blds.shade||0);
if(est.kind==='shp'&&(est.blds.mirror||0)>0)proDelta+=3*(est.blds.mirror||0);
if(est.kind==='drg'&&(est.blds.hotspr||0)>0)morDelta+=2*(est.blds.hotspr||0);
if(est.kind==='drg'&&(est.blds.daltar||0)>0)morDelta+=3*(est.blds.daltar||0);
if(est.kind==='lair'&&(est.blds.totem||0)>0)morDelta+=3*(est.blds.totem||0);
if(est.kind==='prt'){morDelta+=(_prtInfo?_prtInfo.morTrf:0)+((est.blds.lighthouse||0)>0?1:0)+((est.blds.tavern||0)>0?1:0);}
var stf=(wh&&wh.staff)||{};
var staffRevM=(est.kind==='prt')?1.0:((stf.acct||stf.helm)?1.12:1.0);
if(est.kind!=='prt'&&(stf.stew||stf.bosun))morDelta+=3;
var proTier=(est.kind==='bld')?{n:'血窖稳固',m:1.0,popAdd:0,c:'#f0bcc6'}:(est.kind==='lair')?{n:'魔窟兴盛',m:1.0,popAdd:0,c:'#d7a8ff'}:(est.kind==='drg')?{n:'宝窟充盈',m:1.05,popAdd:0,c:'#ffe082'}:(est.prosp>=90?{n:'✦ 繁华名城(+15%收·名士投效)',m:1.15,popAdd:3,c:'#ffe680'}:est.prosp>=80?{n:'★ 商贸鼎盛(+10%收·刷魔导商)',m:1.10,popAdd:2,c:'#9be0a8'}:est.prosp>=60?{n:'● 市井兴旺(周+2人·刷精铸货)',m:1.0,popAdd:2,c:'#a8ebd8'}:est.prosp>=40?{n:'○ 商道初通(商队补给)',m:1.0,popAdd:0,c:'#d6c69c'}:{n:'· 初创开拓',m:1.0,popAdd:0,c:'#a6956c'});
var zoneM=(est.kind==='est')?(/一等|圣都近郊|金鸢尾/.test(est.zone)?1.6:/二等|内环/.test(est.zone)?1.3:/三等|中环/.test(est.zone)?1.1:1.0):1.0;
var baseHead=est.kind==='prt'?0:(est.pop*(est.kind==='est'?12:(est.kind==='lair'?14:(est.kind==='shp'?25:15))));
var _bizM=(est.kind==='shp'||est.kind==='sea'||est.kind==='prt')?(_bizRepEco>=80?1.15:(_bizRepEco>=50?1.08:1.0)):1.0;
var _ecHasLand=_allEco.some(function(x){return /(?:领民|人口|民心|粮储|内法|采血领民|供血仆|龙威|魔威|魔仆|巢规|自治法|自由自治领|自由王城|血律)[：:]/.test(String(x||''));});
var _ecHasShp=_allEco.some(function(x){return /(?:雇员|商誉|商规)[：:]/.test(String(x||''));});
var _ecHasSea=_allEco.some(function(x){return /(?:船体|船员|船规)[：:]/.test(String(x||''));});
var _ecHasPrt=_allEco.some(function(x){return /(?:泊位|港誉|港建|港规)[：:]/.test(String(x||''));});
var _synM=1.0;if(_ecHasLand&&_ecHasShp&&(est.kind==='est'||est.kind==='free'||est.kind==='drg'||est.kind==='bld'||est.kind==='lair'||est.kind==='shp'))_synM*=1.15;if(_ecHasShp&&_ecHasSea&&est.kind==='sea')_synM*=1.20;if(_ecHasPrt&&_ecHasShp&&(est.kind==='prt'||est.kind==='shp'))_synM*=1.15;
var _rfW=est.rawFull||'',_wdrM=1.0;if((est.kind==='est'&&/白百合星辉大圣堂/.test(_rfW))||(est.kind==='free'&&/万族议会穹顶/.test(_rfW))||(est.kind==='drg'&&/赤曜星辰龙殿/.test(_rfW))||(est.kind==='bld'&&/永夜绯月圣殿/.test(_rfW))||(est.kind==='lair'&&/太古魔渊王座/.test(_rfW)))_wdrM=1.20;else if((est.kind==='shp'&&/金秤圣贸总塔/.test(_rfW))||(est.kind==='sea'&&/太古星帆核心/.test(_rfW)))_wdrM=1.25;
var _gB=(typeof topWin.__eldCalcGarrisonBonus==='function')?topWin.__eldCalcGarrisonBonus(est.name,est.kind,_stEco,stf):{garrM:1.0,morAdd:0,hazRed:0,names:[],tags:[]};
morDelta+=(_gB.morAdd||0);
var _isXmas=/12月(?:24|25)日/.test(String((_stEco&&_stEco.时间)||''));
var _xmasM=(_isXmas&&est.kind==='shp')?1.15:1.0;
if(_isXmas&&est.kind==='est')morDelta+=3;
var grossRev=Math.round((baseHead+bldRev)*zoneM*revM*staffRevM*proTier.m*_bizM*_synM*_wdrM*_gB.garrM*_xmasM);
var rawGuardPay=(est.kind==='sea')?0:Math.round(est.guardN*(est.kind==='drg'?(6+est.guardLv*2):(est.kind==='lair'?(8+est.guardLv*3):((est.kind==='est'||est.kind==='free')?(12+est.guardLv*4):(10+est.guardLv*5))))*upkM);
var guardPay=Math.round(rawGuardPay*eco.guardPayMult);
var maintCost=Math.round(bldUpk*upkM*eco.maintMult);
var crownTax=(eco.zeroCrownTax||est.kind==='free'||est.kind==='lair'||est.kind==='sea'||(est.kind==='prt'&&!est.isImpPort))?0:Math.round(grossRev*(est.kind==='prt'?0.10:(est.isHoly?0.05:(est.kind==='est'?0.10:0.05))));
var grossExp=guardPay+maintCost+crownTax;
var netRev=grossRev-grossExp;
var hasKnightLaw=lawObjs.some(function(l){return l.n==='骑士演武津贴'||l.n==='佣兵共治巡防'||l.n==='群魔狩猎演武';});
var drillBonus=(stf.drill?2:0)+(hasKnightLaw?1:0);
var effGuardLv=est.guardLv+drillBonus;
var barrCap=(est.kind==='shp'?12:20)+(est.blds.barrack||0)*20+(est.blds.bats||0)*20+(est.blds.escort||0)*12+(est.blds.hatch||0)*15+(est.blds.hatchery||0)*18;
var fortMul=1+((est.blds.ward||0)+(est.blds.dtower||0)+(est.blds.dwatch||0))*0.2+((est.blds.battery||0)+(est.blds.trapmaze||0))*0.25+(est.blds.totem||0)*0.15;
var defScore=Math.round(est.guardN*(10+effGuardLv*6)*fortMul*eco.defMult);
var _legNm=eco.legionTag||(est.kind==='prt'?'港口缉私水师':est.kind==='lair'?'巢穴魔卫军团':est.kind==='drg'?'龙卫与亚龙军团':est.kind==='bld'?'夜行卫队':est.kind==='shp'?'商行护镖营':est.kind==='free'?'化外自由佣兵卫队':'领地守备军');
var battleLegionStr=est.name+_legNm+' | '+est.guardN+'人 | Lv.'+effGuardLv+' | '+(eco.k==='undead'?'亡灵战士':eco.k==='construct'?'魔导构装':eco.k==='nomad'?'骑兵':est.kind==='drg'?'亚龙血脉':est.kind==='bld'?'刺客':est.kind==='lair'?'魔物战士':'战士');
var buffs=[];
if(eco.badge)buffs.push({t:eco.badge,c:eco.c});
buffs.push({t:morTier.n+(morTier.m!==1?(' ×'+morTier.m):''),c:morTier.m>=1?'#9be0a8':(morTier.m>0?'#ffd54f':'#ff7b72')});
if(est.kind!=='bld'&&est.prosp>=40)buffs.push({t:proTier.n,c:proTier.c});
if(stf.acct)buffs.push({t:(est.kind==='prt'?'⚓港务总管(':est.kind==='sea'?'🧭总舵手(':est.kind==='lair'?'🗝️黑窖军师(':'🧮大账房(')+stf.acct+(est.kind==='prt'?') +15%关税泊位':est.kind==='sea'?') +12%航运·船闪+10%':') +12%收'),c:'#a8ebd8'});
if(stf.stew)buffs.push({t:(est.kind==='prt'?'🔧船坞大匠(':est.kind==='sea'?'⚓水手长(':est.kind==='lair'?'🔥巢穴大萨满(':'🏛️总管家(')+stf.stew+(est.kind==='prt'?') 港建-20%·修船+30%':') +3周'+(est.kind==='sea'?'士气':est.kind==='lair'?'魔威':est.kind==='drg'?'龙威':est.kind==='bld'?'威望':est.kind==='shp'?'商誉':'民心')),c:'#a8ebd8'});
if(stf.drill)buffs.push({t:(est.kind==='prt'?'🛡️缉私水师长(':est.kind==='sea'?'💣首席炮长(':est.kind==='lair'?'⚔️督战头目(':'⚔️教头(')+stf.drill+(est.kind==='prt'?') 水师Lv+2·禁走私':est.kind==='sea'?') 炮伤+15%·暴15%':') 守备Lv+2'),c:'#ffe082'});
if(est.kind==='prt'&&!est.isImpPort)buffs.push({t:'🌊自由荒湾 0皇室海税',c:'#9be0a8'});
if(est.kind==='prt'&&_ecHasSea)buffs.push({t:'⚓自船免税·半价极速修船',c:'#8ec5eb'});
if(est.kind==='prt'&&_prtInfo&&_prtInfo.smugRisk)buffs.push({t:'⚠️高税走私损耗(需缉私水师长)',c:'#ffb74d'});
if(_bizM>1)buffs.push({t:'⚖️商界声望 +'+Math.round((_bizM-1)*100)+'%',c:'#ffe680'});
if(_synM>1)buffs.push({t:'✦跨产联营 +'+Math.round((_synM-1)*100)+'%',c:'#9be0a8'});
if(_gB.garrM>1)buffs.push({t:'👥留守岗位 +'+Math.round((_gB.garrM-1)*100)+'%('+_gB.names.join('/')+')'+(_gB.hazRed?'·避险-'+_gB.hazRed+'%':''),c:'#9be0a8'});
if(_isXmas&&est.kind==='shp')buffs.push({t:'🎄白荆棘圣诞商潮 +15%',c:'#ffe680'});
if(_isXmas&&est.kind==='est')buffs.push({t:'🎄白荆棘圣诞节 民心+3',c:'#9be0a8'});
if(est.kind==='free')buffs.push({t:'🏕️化外自治 0皇室税',c:'#9be0a8'});
if(hasKnightLaw)buffs.push({t:'🛡️演武津贴 守备Lv+1',c:'#ffe082'});
if(hasQuarry)buffs.push({t:'🪵采石场 造价-15%',c:'#9be0a8'});
if((est.kind==='est'||est.kind==='free')&&(est.blds.forge||0)>0)buffs.push({t:'⚒️自家熔炉 锻造+15%',c:'#c9e1f0'});
if((est.kind==='est'||est.kind==='free')&&(est.blds.herb||0)>0)buffs.push({t:'🌿自家温室 炼金+15%',c:'#c9e1f0'});
if(est.kind==='bld'&&(est.blds.shade||0)>0)buffs.push({t:'☂️遮阳回廊 全域免日灼',c:'#f0bcc6'});
if(est.kind==='bld'&&(est.blds.bstudy||0)>0)buffs.push({t:'🔮血法书斋 炼金附魔+15%',c:'#f0bcc6'});
if(est.kind==='shp'&&(est.blds.vault||0)>0)buffs.push({t:'💎珍宝阁 造物寄售+20%(限3–5件/周)',c:'#9be0a8'});
if(est.kind==='drg'&&(est.blds.dforge||0)>0)buffs.push({t:'🔥熔岩锻炉 锻造+15%',c:'#ffb74d'});
if(est.kind==='drg'&&(est.blds.adome||0)>0)buffs.push({t:'❄️极光温巢 炼金附魔+15%',c:'#9ad6ff'});
if(est.kind==='drg'&&(est.blds.daltar||0)>0)buffs.push({t:'✨龙眠坛 8h龙眠+6%EXP',c:'#ffe082'});
if(est.kind==='lair')buffs.push({t:'👹荒野魔巢 0皇室税',c:'#d7a8ff'});
if(est.kind==='lair'&&(est.blds.boneforge||0)>0)buffs.push({t:'🦴骸骨工坊 锻造/技师+15%',c:'#e0c2ff'});
if(est.kind==='lair'&&(est.blds.fungus||0)>0)buffs.push({t:'🍄毒瘴菌圃 炼金+15%',c:'#9be0a8'});
if(est.kind==='lair'&&(est.blds.trapmaze||0)>0)buffs.push({t:'🕸️陷阱迷道 防务+25%',c:'#ffd57a'});
if(est.kind==='lair'&&(est.blds.totem||0)>0)buffs.push({t:'🔥荒野图腾坛 周魔威+3',c:'#ffab91'});
if((est.kind==='est'||est.kind==='free')&&!eco.noFood&&(est.food<=0||foodProd<foodNeed))buffs.push({t:'⚠️粮食赤字预警',c:'#ff8a80'});
if(lawObjs.some(function(l){return /苛捐|灰线|严酷|榨血|走私|劫掠|压榨/.test(l.n);})||(est.kind!=='free'&&est.kind!=='lair'&&est.customLaws&&est.customLaws.length))buffs.push({t:(est.kind==='lair'?'🚨冒险者讨伐警戒中':est.kind==='free'?'⚠️邻境势力关注中':'🚨巡查/稽查关注中'),c:'#ffb74d'});
return {eco:eco,usedMan:usedMan,freeMan:freeMan,prtInfo:_prtInfo,facDisc:((_tDef.facDisc||1)*(est.kind==='prt'&&stf.stew?0.80:1)*eco.facDiscMult),foodProd:foodProd,foodNeed:foodNeed,foodNet:foodProd-foodNeed,morTier:morTier,proTier:proTier,grossRev:grossRev,guardPay:guardPay,maintCost:maintCost,crownTax:crownTax,grossExp:grossExp,netRev:netRev,morDelta:morDelta,proDelta:proDelta,hasQuarry:hasQuarry,drillBonus:drillBonus,effGuardLv:effGuardLv,barrCap:barrCap,defScore:defScore,battleLegionStr:battleLegionStr,buffs:buffs};
}
function calcRecruitInfo(est,wh,ec,curWeekId){
var eco=(ec&&ec.eco)||getRaceEstateTrait(null,est,wh);
var _td=getTierDef(est.kind,est.assetLv||1);
var popMax=(est.kind==='sea')?Math.max(est.crewMax||0,_td.popMax||16):(_td.popMax||80);
var lawsArr=(Array.isArray(est.laws)?est.laws:[]).concat(Array.isArray(est.customLaws)?est.customLaws:[]);
var goodRe=/轻税仁政|亚人特区|免税自由集市|轻徭薄赋|自由互市|万族平等宪章|灰线招贤|免税百族大集|温和采血令|龙庭庇护|低税招徕|仁善|招贤|平权|庇护/;
var harshRe=/苛捐重税|猩红榨血令|严酷|劫掠|压榨|血税重征/;
var goodLaws=lawsArr.filter(function(x){return goodRe.test(String(x||''));});
var harshLaws=lawsArr.filter(function(x){return harshRe.test(String(x||''));});
var isProKind=(est.kind==='est'||est.kind==='free'||est.kind==='shp'||est.kind==='prt');
var baseCap=isProKind?(est.prosp>=80?30:(est.prosp>=60?18:(est.prosp>=40?10:5))):(est.morale>=85?22:(est.morale>=70?12:5));
var lawCapAdd=Math.min(2,goodLaws.length)*5;
var popWeekCap=baseCap+lawCapAdd;
var sameWk=!!(curWeekId&&wh&&wh.recWeek===curWeekId);
var popUsed=sameWk?(wh.recPopUsed||0):0;
var gdUsed=sameWk?(wh.recGuardUsed||0):0;
var popCapLeft=Math.max(0,popMax-est.pop);
var popLeft=Math.max(0,Math.min(popCapLeft,popWeekCap-popUsed));
var gdWeekCap=Math.max(5,Math.floor((ec.barrCap||20)*0.35));
var gdCapLeft=Math.max(0,(ec.barrCap||20)-est.guardN);
var gdLeft=Math.max(0,Math.min(gdCapLeft,gdWeekCap-gdUsed));
var mult=1.0;
if(est.morale>=80)mult-=0.25;
if(goodLaws.length>0)mult-=0.15*goodLaws.length;
if(mult<0.60)mult=0.60;
if(harshLaws.length>0)mult+=0.60;
var basePop=(est.kind==='shp'||est.kind==='sea')?4:3;
var popUnit=Math.max(1,Math.round(basePop*mult*eco.popCostMult));
var gLv=Math.max(1,Number(est.guardLv)||5);
var gdLocalUnit=Math.max(1,Math.round((2+gLv*0.45)*mult*eco.gdCostMult));
var gdMercUnit=Math.max(2,Math.round((3+gLv*0.80)*mult*eco.gdCostMult));
var popOkMor=(est.morale>=eco.minPopMor);
var gdOkMor=(est.morale>=eco.minGdMor);
var foodBlocked=((est.kind==='est'||est.kind==='free')&&!eco.noFood&&(ec.foodNet<0));
return {eco:eco,popMax:popMax,popWeekCap:popWeekCap,popUsed:popUsed,popCapLeft:popCapLeft,popLeft:popLeft,popUnit:popUnit,popOkMor:popOkMor,foodBlocked:foodBlocked,gdWeekCap:gdWeekCap,gdUsed:gdUsed,gdCapLeft:gdCapLeft,gdLeft:gdLeft,gdLocalUnit:gdLocalUnit,gdMercUnit:gdMercUnit,gdOkMor:gdOkMor,mult:mult,goodLaws:goodLaws,harshLaws:harshLaws,moraleDisc:(est.morale>=80),lawCapAdd:lawCapAdd,isProKind:isProKind};
}
function fmtAsset10(est,ec){
var bList=getBldList(est.kind),bParts=[];
bList.forEach(function(bd){
var c=est.blds[bd.k]||0;if(c<=0)return;
var _fl=(est.bldLvs&&est.bldLvs[bd.k])||1,_lm=[1,1,1.6,2.3][_fl],_rm=[1,1,1.85,2.85][_fl];
bParts.push(bd.n+(_fl>1?('Lv.'+_fl):'')+'×'+c+'('+Math.round(bd.man*_lm)*c+'人'+(bd.uQty?('·'+bd.unit+Math.round(bd.uQty*_rm)*c+bd.uSuff):'')+')');
});
var allLaws=est.laws.concat(est.customLaws||[]);
var netSign=ec.netRev>=0?('+'+fmtMoney(ec.netRev)):('-'+fmtMoney(Math.abs(ec.netRev)));
var revStr='入'+fmtMoney(ec.grossRev)+'-出'+fmtMoney(ec.grossExp)+'=净'+netSign;
if(est.kind==='prt'){
var _pInf=ec.prtInfo||{tariff:est.tariff||10,berthMax:est.berthMax||4,effShips:est.wkShips||12};
return est.name+'{'+[est.zone,est.castle,'泊位:'+Math.min(est.berthUsed||3,_pInf.berthMax)+'/'+_pInf.berthMax+'(周泊'+_pInf.effShips+'艘)','港誉:'+est.morale+'/100','税率:'+_pInf.tariff+'%','港仓:'+(est.foodLabel||'淡水粮草充足'),'水师:'+est.guardTxt,'收支:'+revStr,'港建:'+(bParts.length?bParts.join('、'):'深水泊位栈桥Lv.1×1'),'港规:'+(allLaws.length?allLaws.join('、'):'港内禁斗、公允关税')].join('|')+'}';
}
if(est.kind==='sea'){
var _hMitPct=/星辉/.test(est.hullTier)?'75%':/魔导/.test(est.hullTier)?'60%':/寒铁/.test(est.hullTier)?'45%':'25%';
var _mods=[(est.hullTier||'加固橡木壳')+'('+_hMitPct+')'].concat(bParts);
return est.name+'{'+[est.zone,est.castle,'船体:'+est.hullHp+'/'+est.hullMax,'船员:'+est.pop+'/'+Math.max(est.crewMax||0,(getTierDef('sea',est.assetLv||1).popMax||16)+(est.blds.quarters||0)*8),'士气:'+est.morale+'/100','火炮:'+(est.cannons||0)+'门·'+(est.cannonTier||'凡铁'),'武装:'+est.guardTxt,'收支:'+revStr,'改装:'+_mods.join('、'),'船规:'+(allLaws.length?allLaws.join('、'):'护商特许令')].join('|')+'}';
}
if(est.kind==='free'){
return est.name+'{'+[est.zone,est.castle,'领民:'+est.pop+'人','民心:'+est.morale+'/100','繁荣:'+est.prosp+'/100','粮储:'+est.food+'KG','守备:'+est.guardTxt,'收支:'+revStr,'基建:'+(bParts.length?bParts.join('、'):'荒野据点'),'自治法:'+(allLaws.length?allLaws.join('、'):'自由互市')].join('|')+'}';
}
if(est.kind==='bld'){
return est.name+'{'+[est.zone,est.castle,'采血领民:'+est.pop+'人','威望:'+est.morale+'/100','血窖:'+est.food+'瓶','守备:'+est.guardTxt,'收支:'+revStr,'设施:'+(bParts.length?bParts.join('、'):'基础古堡'),'血律:'+(allLaws.length?allLaws.join('、'):'温和采血令')].join('|')+'}';
}
if(est.kind==='drg'){
return est.name+'{'+[est.zone,est.castle,'眷属:'+est.pop+'人','龙威:'+est.morale+'/100','宝窟:'+(est.foodLabel||('金币与魔晶('+est.food+'晶)')),'守备:'+est.guardTxt,'收支:'+revStr,'设施:'+(bParts.length?bParts.join('、'):'基础龙巢'),'巢律:'+(allLaws.length?allLaws.join('、'):'龙威威严')].join('|')+'}';
}
if(est.kind==='lair'){
return est.name+'{'+[est.zone,est.castle,'魔仆:'+est.pop+'人','魔威:'+est.morale+'/100','魔窟:'+(est.foodLabel||('暗影魔晶与战利品('+est.food+'晶)')),'守备:'+est.guardTxt,'收支:'+revStr,'设施:'+(bParts.length?bParts.join('、'):'基础魔窟'),'巢规:'+(allLaws.length?allLaws.join('、'):'魔威统御')].join('|')+'}';
}
if(est.kind==='shp'){
return est.name+'{'+[est.zone,est.castle,'雇员:'+est.pop+'人','商誉:'+est.morale+'/100','商脉:'+est.prosp+'/100','货仓:'+(est.foodLabel||'常备货箱'),'护卫:'+est.guardTxt,'收支:'+revStr,'商路:'+(bParts.length?bParts.join('、'):'基础总铺'),'商规:'+(allLaws.length?allLaws.join('、'):'金秤守信')].join('|')+'}';
}
return est.name+'{'+[est.zone,est.castle,'领民:'+est.pop+'人','民心:'+est.morale+'/100','繁荣:'+est.prosp+'/100','粮储:'+est.food+'KG','守备:'+est.guardTxt,'收支:'+revStr,'基建:'+(bParts.length?bParts.join('、'):'基础主堡'),'内法:'+(allLaws.length?allLaws.join('、'):'标准什二税')].join('|')+'}';
}


var WARDEN_BOUNTIES=[
{id:'wb_bandit',nm:'「断指」巴洛（黑鸦暗市拐卖头目）',lv:10,tier:'C级通缉',loc:'罗布尔北郊废磨坊 / 沉钟暗市外围',crime:'拐卖亚人平民、抗拒城防缉拿',gold:35,merit:'刑狱功勋 +15',note:'建议开【🪢留手】或【⛓️制服俘虏】生擒押回，赏金+40%（升至 49 金）！'},
{id:'wb_pirate',nm:'「黑鲨」加文（黑帆海盗团劫掠副首领）',lv:16,tier:'B级通缉',loc:'圣火港南礁暗洞 / 断锚流放岛',crime:'劫掠帝国商船、杀害水师巡兵',gold:75,merit:'刑狱功勋 +28',note:'生擒可押入 B1 潮汐水牢提审，撬出黑帆补给暗线与脏银藏匿点！'},
{id:'wb_tax',nm:'奥古斯特·冯·格雷斯（潜逃度支贪官）',lv:14,tier:'B级通缉',loc:'银溪渡私宅 / 蔚蓝港商船泊位',crime:'侵吞北线军粮税银 800 金、伪造关防',gold:65,merit:'刑狱功勋 +25（检控/度支双好评）',note:'押入 3F 贵族单间审讯可追回失窃军粮款，小心其背后保守派贵族说情贿赂。'},
{id:'wb_valen',nm:'「铁爪」雷蒙（叛将瓦伦旧部逃逸校尉）',lv:24,tier:'A级重犯',loc:'暮色峡谷废哨 / 西境断崖荒堡',crime:'策动铁棘塔越狱内应、勾结外寇',gold:140,merit:'刑狱功勋 +45（卡珊德拉好感+10）',note:'高危重犯！可凭【黑铁缉捕令】调动 10–30 名黑甲狱卒协同围捕。'},
{id:'wb_cult',nm:'「灰烬传道者」马尔科（残星暗教潜伏魔导）',lv:32,tier:'S级绝密',loc:'圣都下城废弃排水道 / 碎星暗礁',crime:'散布暗教魔粉、策划城防血祭',gold:240,merit:'刑狱功勋 +70（女皇/审判庭嘉奖）',note:'务必戴上【抑魔海铁重镣】封魔押解，押入铁棘塔与卡珊德拉联合主审！'}
];
var DEFAULT_INMATES=[
{id:'in_valen',nm:'「铁棘旧部」雷克',cell:'2F 重犯区·07号牢',lv:18,crime:'叛将瓦伦死党 · 晨间放风煽动闹事',mood:'桀骜抗拒',hint:'适合【严刑管教/水牢禁闭】杀鸡儆猴，或【提审逼供】挖出城外余党接头点'},
{id:'in_pirate',nm:'「独眼」布鲁诺（黑帆舵手）',cell:'B1 潮汐水牢·02号栅',lv:15,crime:'海盗劫商 · 嘴硬拒交代沉船赃款',mood:'顽固沉默',hint:'可【审讯提审】逼问赃银下落，或走【死囚收编】令其供出东海暗礁航道'},
{id:'in_noble',nm:'奥托子爵（涉案贵族）',cell:'3F 贵族单间·03号室',lv:12,crime:'走私违禁魔导粉 · 企图行贿脱罪',mood:'心存侥幸',hint:'严办可得清望与卡珊德拉敬重；若走暗箱轨亦可敲诈高额保释罚金（高风险）'},
{id:'in_mireille',nm:'「断秤算师」米蕾娅',cell:'2F 重犯区·04号牢',lv:11,crime:'疑遭银溪渡税关假账栽赃入狱（冤案）',mood:'冷静克制',hint:'推荐【核卷平反/提审翻案】，助其洗冤不仅立下大功，更能赢得顶级财务鬼才投效！'},
{id:'in_suningxue',nm:'「雪冠质女」苏凝雪（北境小公主）',cell:'3F 贵族单间·01号室',lv:6,crime:'北境雪冠领寒晶矿税摩擦落败 · 停战抵押质女',mood:'见美色秒滑跪（极度颜控）',hint:'审判庭与卡珊德拉连审三天撬不开的软钉子，见高颜值旅者却会当场狂抖无关鸡毛蒜皮情报；可走【提审套话/核卷保释/担保软禁】领回自家庄园！'}
];
function _wdChatId(){
try{var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();return String((cx&&cx.chatId)||'def');}catch(e){return 'def';}
}
function _wdCoreNm(s){
return String(s||'').replace(/[（(][^）)]*[）)]/g,'').replace(/[\s「」『』·]/g,'').trim();
}
function _wdFindBountyByName(nm){
var cn=_wdCoreNm(nm);if(!cn)return null;
return WARDEN_BOUNTIES.find(function(b){return _wdCoreNm(b.nm)===cn;})||null;
}
function _wdReadDoneRaw(){
try{var raw=_stLsGet('eld_warden_done_v1_'+_wdChatId());if(raw){var o=JSON.parse(raw);if(o&&typeof o==='object'&&!Array.isArray(o))return o;}}catch(e){}
return {};
}
function saveWardenDone(map){
try{_stLsSet('eld_warden_done_v1_'+_wdChatId(),JSON.stringify(map||{}));}catch(e){}
}
function loadWardenDone(inmatesOpt){
var done=_wdReadDoneRaw(),changed=false;
var list=Array.isArray(inmatesOpt)?inmatesOpt:loadPrisonInmates();
list.forEach(function(im){
  if(!im)return;
  var bid=im.bountyId||'';
  if(!bid){var mb=_wdFindBountyByName(im.nm);if(mb)bid=mb.id;}
  if(bid&&!done[bid]){done[bid]={status:'captured',at:Date.now(),inmateId:im.id||''};changed=true;}
});
if(changed)saveWardenDone(done);
return done;
}
function loadPrisonInmates(){
try{
  var cid=_wdChatId(),k='eld_prison_v1_'+cid,raw=_stLsGet(k);
  if(raw){
    var a=JSON.parse(raw);
    if(Array.isArray(a)&&a.length){
      var dirty=false;
      var mk='eld_prison_v778_snx_'+cid;
      if(!_stLsGet(mk)){
        if(!a.some(function(x){return x&&x.id==='in_suningxue';})){
          var snx=DEFAULT_INMATES.find(function(x){return x.id==='in_suningxue';});
          if(snx){a.push(Object.assign({},snx));dirty=true;}
        }
        _stLsSet(mk,'1');
      }
      var seen={},dedup=[];
      for(var i=0;i<a.length;i++){
        var im=a[i];if(!im||!im.nm){dirty=true;continue;}
        if(im.id==='in_pirate'&&im.nm.indexOf('巴克')!==-1){im.nm='「独眼」布鲁诺（黑帆舵手）';dirty=true;}
        if(!im.bountyId){var mb=_wdFindBountyByName(im.nm);if(mb){im.bountyId=mb.id;dirty=true;}}
        var dk=im.bountyId?('b:'+im.bountyId):((im.id&&!/^in_\d{10,}$/.test(im.id))?('id:'+im.id):('nm:'+_wdCoreNm(im.nm)));
        if(seen[dk]!==undefined){
          dirty=true;
          var prev=dedup[seen[dk]];
          var prevFresh=(prev.mood==='戴镣押解刚入狱');
          var curProg=(im.mood&&im.mood!=='戴镣押解刚入狱');
          if(prevFresh&&curProg)dedup[seen[dk]]=im;
        }else{
          seen[dk]=dedup.length;dedup.push(im);
        }
      }
      if(dirty){
        _stLsSet(k,JSON.stringify(dedup));
        var dmap=_wdReadDoneRaw(),dchg=false;
        dedup.forEach(function(x){if(x.bountyId&&!dmap[x.bountyId]){dmap[x.bountyId]={status:'captured',at:Date.now(),inmateId:x.id};dchg=true;}});
        if(dchg)saveWardenDone(dmap);
      }
      return dedup;
    }
  }
}catch(e){}
return DEFAULT_INMATES.map(function(x){return Object.assign({},x);});
}
function savePrisonInmates(arr){
try{_stLsSet('eld_prison_v1_'+_wdChatId(),JSON.stringify(arr));}catch(e){}
}


var ENC_GEMS=[
  {n:'红宝石',fx:'物伤/火伤+8%'},
  {n:'蓝宝石',fx:'法伤/冰水+8%·回蓝+3%'},
  {n:'绿宝石',fx:'受疗+15%·抗毒血50%'},
  {n:'紫水晶',fx:'暴击+6%·控场+10%'},
  {n:'黄玉',fx:'闪避+6%·搜刮金币+15%'},
  {n:'月长石',fx:'护盾+12%·减血族倦怠'},
  {n:'黑曜石',fx:'穿甲+10%·抗敌暴蓄力-20%'},
  {n:'星辉钻',fx:'全伤+10%·每战免死锁1HP'}
];
var ENC_CATS=[
  {k:'weapon',t:'⚔️ 武器'},
  {k:'offhand',t:'🛡️ 盾与副手'},
  {k:'armor',t:'🥋 防具'},
  {k:'gem',t:'💎 宝石饰品'},
  {k:'upgrade',t:'⬆️ 升阶'},
  {k:'rod',t:'🎣 钓竿秘阵'}
];
var ENC_WELEM=['烈焰','极寒','破魔','圣祝','银辉蚀血'];
var ENC_AELEM=['炎抗','御寒','偏折','净毒','炽昼封蝠'];
function parseEncEquip(raw){
  var s=String(raw||'').trim();
  if(!s||/^(无|空|空手|无盾|未装备)$/.test(s))return {raw:s||'无',empty:true,tier:'',maxSlots:0,baseName:s||'无',tags:[],metaTags:[],gems:[]};
  var tier=/【(?:圣遗|准圣遗)(?:·传家)?】/.test(s)?'圣遗':(/【狱(?:·传家)?】/.test(s)?'狱':(/【(?:史诗|禁忌)(?:·传家)?】/.test(s)?'史诗':(/【魔导(?:·传家)?】/.test(s)?'魔导':(/【精铸(?:·传家)?】/.test(s)?'精铸':(/【凡铁(?:·传家)?】/.test(s)?'凡铁':'')))));
  var maxSlots=(tier==='圣遗'||tier==='狱'||tier==='史诗')?3:(tier==='魔导'?2:(tier==='精铸'?1:0));
  var m=s.match(/^([^（(]+)[（(]([^）)]+)[）)]$/);
  var baseName=m?m[1].trim():s,inner=m?m[2].trim():'';
  var parts=inner?inner.split(/[·・,，\/|｜]/).map(function(x){return x.trim();}).filter(Boolean):[];
  var tags=[],metaTags=[],gems=[];
  parts.forEach(function(p){
    if(/^镶[:：]/.test(p)){gems=p.replace(/^镶[:：]/,'').split(/[·・,，、]/).filter(Boolean);}
    else if(/^(耐久|破损|未穿戴|已卸下|传家)/.test(p)){metaTags.push(p);}
    else{tags.push(p);}
  });
  return {raw:s,empty:false,tier:tier,maxSlots:maxSlots,baseName:baseName,tags:tags,metaTags:metaTags,gems:gems};
}
function getEncTargets(st){
  var wRaw=String((st&&st.武器)||'空手').trim(),oRaw=String((st&&st.副手)||'无').trim();
  if((!oRaw||oRaw==='无')&&/[|｜]\s*(?:副手|盾牌|盾)[：:]/.test(wRaw)){
    var mm=wRaw.match(/[|｜]\s*(?:副手|盾牌|盾)[：:]\s*(.+)$/);
    if(mm){oRaw=mm[1].trim();wRaw=wRaw.slice(0,mm.index).trim();}
  }
  var rod=detectRod(st||{});
  return [
    {k:'w',lbl:'⚔️ 主手武器',field:'/武器',defCat:'weapon',info:parseEncEquip(wRaw)},
    {k:'o',lbl:'🛡️ 副手武装',field:'/副手',defCat:'offhand',info:parseEncEquip(oRaw)},
    {k:'a',lbl:'🥋 穿戴防具',field:'/防具',defCat:'armor',info:parseEncEquip(String((st&&st.防具)||'无'))},
    {k:'j',lbl:'💎 佩戴饰品',field:'/饰品',defCat:'gem',info:parseEncEquip(String((st&&st.饰品)||'无'))},
    {k:'r',lbl:'🎣 随身钓竿',field:'/随身物品',defCat:'rod',info:parseEncEquip(rod&&rod.hasRod?rod.raw:'无')}
  ];
}
function buildEncPreview(eqInfo,rec,gemName,overrideTag){
  if(!eqInfo||eqInfo.empty||!rec)return {ok:false,next:'',warn:'请先选择一件已装备的武装作为刻阵载体'};
  if(rec.slot==='none')return {ok:true,next:rec.n,warn:''};
  if(rec.upTo){
    if(eqInfo.tier==='圣遗')return {ok:false,next:eqInfo.raw,warn:'【圣遗】不可改写品阶'};
    var nextUp=eqInfo.raw.indexOf('【'+rec.upFrom)!==-1?eqInfo.raw.replace('【'+rec.upFrom,'【'+rec.upTo):('【'+rec.upTo+'】'+eqInfo.raw.replace(/^【[^】]+】/,''));
    return {ok:true,next:nextUp,warn:(eqInfo.tier&&eqInfo.tier!==rec.upFrom)?('当前品阶为【'+eqInfo.tier+'】，常规升阶需从【'+rec.upFrom+'】升起'):''};
  }
  if(rec.gemSocket){
    var gList=eqInfo.gems.slice(),gMax=Math.max(1,eqInfo.maxSlots||1),warnG='';
    if(gList.length>=gMax){warnG='饰品宝石槽已满（'+gList.length+'/'+gMax+'），将无损替换首颗旧宝石【'+gList[0]+'】并退回行囊';gList[0]=gemName||'红宝石';}
    else{gList.push(gemName||'红宝石');}
    var segs=['镶:'+gList.join('·')].concat(eqInfo.tags,eqInfo.metaTags);
    return {ok:true,next:eqInfo.baseName+'（'+segs.join('·')+'）',warn:warnG};
  }
  var tag=overrideTag||rec.tag||'';
  if(!tag)return {ok:true,next:rec.n,warn:''};
  if(eqInfo.tier==='圣遗')return {ok:false,next:eqInfo.raw,warn:'【圣遗】为天赐唯一神装，不可覆写铭文'};
  var tags=eqInfo.tags.slice(),warn='';
  if(tags.indexOf(tag)!==-1)warn='该装备已刻有【'+tag+'】，重复刻写将刷新灵纹';
  else{
    var exclArr=rec.excl==='welem'?ENC_WELEM:(rec.excl==='aelem'?ENC_AELEM:null);
    if(exclArr){
      var hitEx=tags.find(function(x){return exclArr.indexOf(x)!==-1;});
      if(hitEx){tags=tags.filter(function(x){return x!==hitEx;});warn='⚠️ 属性互斥：刻写【'+tag+'】将覆盖原属性铭文【'+hitEx+'】';}
    }
    if(eqInfo.maxSlots===0&&eqInfo.tier==='凡铁'){warn='⚠️ 【凡铁】装备为 0 铭文槽，建议先用「⬆️ 升阶」升至【精铸】再刻写';}
    else if(eqInfo.maxSlots>0&&tags.length>=eqInfo.maxSlots){var rep0=tags.shift();warn=(warn?warn+'；':'')+'⚠️ 槽位已满（'+eqInfo.maxSlots+'/'+eqInfo.maxSlots+'），将替换旧铭文【'+rep0+'】';}
    tags.push(tag);
  }
  var allSegs=tags.slice();
  if(eqInfo.gems.length)allSegs.unshift('镶:'+eqInfo.gems.join('·'));
  allSegs=allSegs.concat(eqInfo.metaTags);
  return {ok:true,next:eqInfo.baseName+'（'+allSegs.join('·')+'）',warn:warn};
}
function getBlindPool(slotKey,myTier){
  var poolK=(slotKey==='a')?'armor':((slotKey==='o')?'offhand':'weapon');
  return (RECIPES.enchant||[]).filter(function(r){return r.blindPool===poolK&&r.tier<=Math.max(1,myTier+1);});
}
function matchForgeCat(r,cat){
  if(!cat||cat==='all')return true;
  var nm=String(r.n||'');
  if(cat==='offhand')return /盾|副手|魔导书|圣典|秘法典|魔典|真言典|双持/.test(nm);
  if(cat==='armor')return /甲|铠|鞍|马蹄|修缮/.test(nm)&&!/盾/.test(nm);
  if(cat==='acc')return /饰品|戒|吊坠|脚链|王冠|项链|琉璃坠|引坠|钓竿|海王竿|星门|采矿镐|剥皮刀/.test(nm);
  if(cat==='weapon')return !/盾|副手|魔导书|圣典|秘法典|魔典|真言典|双持|甲|铠|鞍|马蹄|饰品|戒|吊坠|脚链|王冠|项链|琉璃坠|引坠|钓竿|海王竿|星门|采矿镐|剥皮刀|修缮/.test(nm);
  return true;
}

function renderStudio(host,initTab,facHint,isModal){
ensureCfCss();
var _ei=parseInt(facHint,10);var state={tab:initTab||'forge',selIdx:0,ignoreBag:false,useBoost:false,useCharm:false,fac:facHint||'',cName:'',cType:'forge',cTier:1,cDesc:'',report:'',_comboBonus:0,_mpCut:1,_poisonBonus:false,fBait:'none',fRodOverride:-1,fPool:'auto',fLogs:[],fCasts:0,fMin:0,fExp:0,fVal:0,fUsedBaits:{},fCatches:[],fAuto:false,fTimer:null,galOpen:false,galQ:'',galFac:'all',aJob:'战士',aBr:'',aTarget:'player_main',aMode:'',aInitDone:false,eSub:'ov',eIdx:(isNaN(_ei)||_ei<0?0:_ei),eTargetName:(isNaN(_ei)&&facHint?String(facHint):''),eDrafts:{},eObj:null,eOrigBlds:null,eCostG:0,eVaultNetIn:0,eVaultSpend:0,eChanges:[],eCustLaw:'',eCustLawDesc:'',giftTo:'',whSnap:null,privInDone:{},whDirty:false,whSubmitted:false,selPub:{},selPrivOut:{},selPrivIn:{},trSel:'silk',trCap:50,dgId:'dg_mossmine',dgLight:true,dgScout:false,voyRt:'near',voyLeg:1,cartOpen:false,jSub:(initTab==='cloud'?'cloud':(initTab==='wiki'?'wiki':(initTab==='pigeon'?'pigeon':'ov'))),wikiCat:'exp',wikiQ:'',pigeonNote:'',wSub:'hunt',wSelInmate:'',wNote:'',chSub:(initTab==='church'&&(facHint==='shop'||facHint==='council')?facHint:'devotion'),chExAmt:10,chTarget:'',wNewNm:'',wNewCrime:'',encSlot:'w',encCat:'weapon',encMode:'target',encGem:'红宝石',forgeCat:'all',grpMem:{craft:'forge',biz:'estate',adv:'fish',journal:'journal'}};if(state.tab==='cloud'||state.tab==='wiki'||state.tab==='pigeon'){state.jSub=state.tab;state.tab='journal';}function autoPickDungeon(){try{var _locD=String((getLatestStat()||{}).所在地||'');var _dMap=[['dg_mossmine',/苔石|狼嗥|荒草狼穴|灰岩狼穴/],['dg_sluice',/潮蚀|沉钟旧|水闸|断塔毒蛛/],['dg_sunspire',/炽沙|灼沙|太阳碑廊/],['dg_frostlair',/冰脊|龙眠寒窟|冰脊寒窟/],['dg_starabyss',/太古星辉|星辉裂隙|星辉神殿/],['dg_bloodcrypt',/猩红.*血狱|沉骨回廊/],['dg_goldtomb',/太阳王陵|黄金王陵/],['dg_abyssal_trench',/海渊归墟|沉没古神殿|归墟海眼/],['dg_celestial_vault',/苍穹星蚀|裁决圣殿/],['holy_crypt',/古墓穴|旧城排水道|封魔井/],['wreck_sea',/沉船坟场|迷雾沉船/]];for(var _di=0;_di<_dMap.length;_di++){if(_dMap[_di][1].test(_locD)){state.dgId=_dMap[_di][0];break;}}}catch(e){}}if(state.tab==='dungeon')autoPickDungeon();if(isModal){topWin.__eldCfBeforeClose=function(){/* V7.9.1 BUG7 fix: never auto-rollback private warehouse on close; explicit reset button only */};}
function getActiveRec(){
if(state.tab==='custom'){
var tp=CUSTOM_TEMPLATES[state.cTier]||CUSTOM_TEMPLATES[1];
return{n:state.cName.trim()||('自定义'+TIER_NAMES[state.cTier]+'造物'),tier:state.cTier,mp:tp.mp,min:tp.min,mats:tp.mats,out:state.cDesc.trim()||tp.spec,isCustom:true};
}
if(state.tab==='enchant'&&state.encMode==='blind'){
var _bLbl=state.encSlot==='a'?'防具词条池':(state.encSlot==='o'?'盾与副手词条池':'武器词条池');
return {n:'🎲 灵感盲刻（'+_bLbl+' · 随机1条同阶词条）',isBlind:true,cat:state.encSlot==='a'?'armor':(state.encSlot==='o'?'offhand':'weapon'),slot:state.encSlot,tier:1,mp:14,min:100,mats:[['完整魔晶',1,1],['魔导墨水',1,0]],out:'省去稀缺定向催化剂！前端真随机抽签1条适用铭文（自动避开已刻词条）'};
}
var list=RECIPES[state.tab]||[];
if(state.selIdx>=list.length)state.selIdx=0;
return list[state.selIdx]||list[0]||null;
}
function calcOdds(rec,myTier,hasHoly){
if(!rec)return{blocked:'未选择配方',base:0,crit:0,fin:0,canBoom:false};
if(rec.repair||rec.gemSocket)return{blocked:'',base:100,crit:0,fin:100,canBoom:false};
if(rec.tier===0){var b0=myTier>=1?98:95;return{blocked:'',base:b0,crit:myTier>=1?20:5,fin:Math.min(98,b0+(hasHoly?15:0)+(state.useBoost?15:0)),canBoom:false};}
if(myTier===0)return{blocked:'未认证该门工艺，基础手艺仅限【普通/凡铁】',base:0,crit:0,fin:0,canBoom:false};
if(/浓缩以太秘药/.test(rec.n||'')&&(myTier<4||!hasHoly))return{blocked:'【浓缩以太秘药】须炼金四阶·宗师且身处炼金圣地/界隙湖方可提纯',base:0,crit:0,fin:0,canBoom:false};
if(rec.tier>myTier+1)return{blocked:'跨阶 ≥2 阶，禁止强行开工',base:0,crit:0,fin:0,canBoom:false};
var base=myTier>rec.tier?98:(myTier===rec.tier?75:35);var comboB=state._comboBonus||0;
var crit=myTier>rec.tier?20:(myTier===rec.tier?10:5);
var cap=myTier>rec.tier?98:95;
return{blocked:'',base:base,crit:crit,fin:Math.min(cap,base+(hasHoly?15:0)+(state.useBoost?15:0)+comboB),canBoom:(rec.tier===myTier+1),comboB:comboB};
}
var _lastDrawTab='';
function _loadGalFavs(){try{var a=JSON.parse(_stLsGet('eld_gal_favs')||'[]');var m={};if(Array.isArray(a))a.forEach(function(k){m[k]=1;});return m;}catch(e){return {};}}
function _toggleGalFav(nm){var m=_loadGalFavs();if(m[nm])delete m[nm];else m[nm]=1;try{_stLsSet('eld_gal_favs',JSON.stringify(Object.keys(m)));}catch(e){}return !!m[nm];}
function _openGalCompare(nm,fac){
  try{
    var old=doc.getElementById('eld-gal-cmp-ov');if(old)old.remove();
    var vs=(typeof topWin.__eldGetPortraitVariants==='function')?topWin.__eldGetPortraitVariants(nm):[];
    var rmV=vs.find(function(v){return v.style==='rm';})||null;
    var zjV=vs.find(function(v){return v.style==='nai5b';})||vs.find(function(v){return v.style==='nai5';})||null;
    var ov=doc.createElement('div');ov.id='eld-gal-cmp-ov';
    ov.style.cssText='position:fixed;inset:0;z-index:2147483001;background:rgba(6,5,4,.88);display:flex;align-items:center;justify-content:center;padding:10px;box-sizing:border-box;';
    var mkPane=function(lbl,v){
      if(!v||!v.urls||!v.urls.length)return '<div style="flex:1;min-width:140px;padding:18px 10px;text-align:center;border:1px dashed #4a3d26;color:#9c8a63;font-size:11px;">'+lbl+'<br><small>该角色暂无此画风</small></div>';
      var fb=esc(v.urls.slice(1).join('|'));
      return '<div style="flex:1;min-width:140px;display:flex;flex-direction:column;align-items:center;gap:5px;background:#14100b;border:1px solid #7a6236;border-radius:4px;padding:7px;">'
        +'<div style="font-size:11px;font-weight:bold;color:#ffe699;">'+lbl+' <span style="font-weight:normal;font-size:9.5px;color:#cbb98f;">('+esc(v.label||v.style)+')</span></div>'
        +'<img src="'+esc(v.urls[0])+'" data-fb="'+fb+'" onerror="var f=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);if(f.length){this.src=f.shift();this.setAttribute(\'data-fb\',f.join(\'|\'));}" style="width:100%;max-height:66vh;object-fit:contain;border-radius:3px;background:#0b0907;">'
        +'</div>';
    };
    ov.innerHTML='<div style="width:min(760px,96vw);max-height:92vh;overflow:auto;background:linear-gradient(180deg,#1a150e,#100d09);border:1px solid #d4af37;border-radius:5px;padding:12px;box-shadow:0 12px 40px rgba(0,0,0,.85);">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px;padding-bottom:6px;border-bottom:1px solid #4a3d26;">'
      +'<span style="font-size:13px;font-weight:bold;color:#fff0c2;">⚖️ 双画风同屏对比 · '+esc(nm)+'</span>'
      +'<button type="button" id="eld-cmp-x" style="cursor:pointer;background:#2a1b14;border:1px solid #a67c3c;color:#f5e2ad;border-radius:3px;padding:3px 9px;font-size:11px;">✕ 关闭</button></div>'
      +'<div style="display:flex;gap:10px;flex-wrap:wrap;">'+mkPane('💎 RM 精绘',rmV)+mkPane('🌟 NAI 5·B (自己)',zjV)+'</div></div>';
    ov.onclick=function(ev){if(ev.target===ov||ev.target.id==='eld-cmp-x')ov.remove();};
    doc.body.appendChild(ov);
  }catch(e){}
}

function _renderHost(htmlStr){
  var _ps=host.querySelector('.eld-cf-scroll'),_sy=(_ps&&_lastDrawTab===state.tab)?_ps.scrollTop:0;
  _lastDrawTab=state.tab;
  if(isModal&&state.report&&htmlStr.indexOf('<div class="eld-cf-foot">')!==-1){
    var _sBar='<div class="eld-cf-sticky-rep"><span>📜 指令已就绪 · 无需下拉即可快捷发送</span><span style="display:flex;gap:5px;"><button type="button" class="eld-cf-sbtn" data-cf-act="fill" style="border-color:#d4af37;color:#ffe8a6;">📝 填入输入框</button><button type="button" class="eld-cf-sbtn" data-cf-act="send" style="border-color:#68b890;background:#132a1d;color:#d2ffe8;font-weight:bold;">🚀 直接发送</button></span></div>';
    htmlStr=htmlStr.replace('<div class="eld-cf-foot">',_sBar+'<div class="eld-cf-foot">');
  }
  host.innerHTML=htmlStr;
  if(_sy>0){var _ns=host.querySelector('.eld-cf-scroll');if(_ns)_ns.scrollTop=_sy;}
}
function draw(){
var st=getLatestStat(),clvs=getCraftLevels(st),bag=countBag(st);
var curMp=(st.魔力&&st.魔力.当前!=null)?Number(st.魔力.当前):15;
var activeK=(state.tab==='custom')?state.cType:state.tab;
var clvCombo=detectCraftCombo((Array.isArray(st.副职)?st.副职:[]).join('、'));
var comboMatch=(clvCombo&&((clvCombo.indexOf('神兵铸魔师')!==-1&&(activeK==='forge'||activeK==='enchant'))||(clvCombo.indexOf('构装锻造师')!==-1&&(activeK==='forge'||activeK==='tech'))||(clvCombo.indexOf('以太秘药学者')!==-1&&(activeK==='alchemy'||activeK==='enchant'))||(clvCombo.indexOf('星轨魔导匠')!==-1&&(activeK==='enchant'||activeK==='tech'))));
state._comboBonus=comboMatch?8:0;
state._mpCut=(clvCombo&&clvCombo.indexOf('神兵铸魔师')!==-1&&(activeK==='forge'||activeK==='enchant'))?0.8:1;
state._poisonBonus=!!(clvCombo&&clvCombo.indexOf('淬毒秘银匠')!==-1&&(activeK==='alchemy'||activeK==='forge'));
var cMeta=CRAFTS.find(function(x){return x.k===activeK;})||CRAFTS[0];
var myTier=clvs[activeK]||0;
var tierLbl=['未认证(基础手艺)','一阶·见习','二阶·匠师','三阶·大师','四阶·宗师'][myTier];
var locStr=(state.fac||'')+' '+(st.所在地||'');
var hasHoly=!!(cMeta.holy&&cMeta.holy.test(locStr))||checkOwnShopHere(st,locStr);
var boostCnt=bagHas(bag,cMeta.boost),charmCnt=bagHas(bag,'宗师保底护符');
var preRec=getActiveRec(),preOd=calcOdds(preRec,myTier,hasHoly);
if((preOd&&preOd.base>=95)||(boostCnt<=0&&!state.ignoreBag))state.useBoost=false;
if(charmCnt<=0&&!state.ignoreBag)state.useCharm=false;
var _cartNow=getCart();
var _NAV_GROUPS=[
{g:'craft',t:'⚒️ 百工造物',subs:['forge','alchemy','enchant','tech','tailor','cook','custom']},
{g:'biz',t:'🏛️ 产业政务',subs:['estate','shop','trade','warden','church','orphanage']},
{g:'adv',t:'🧭 冒险探索',subs:['fish','dungeon','voyage','auth','crisis']},
{g:'journal',t:'📒 手账·工具',subs:['journal']}
];
var _ALL_TAB_META={};
CRAFTS.forEach(function(c){_ALL_TAB_META[c.k]=c.t;});
V62_EXTRA_TABS.forEach(function(c){_ALL_TAB_META[c.k]=c.t;});
var _curGrp='craft';
for(var _gi=0;_gi<_NAV_GROUPS.length;_gi++){if(_NAV_GROUPS[_gi].subs.indexOf(state.tab)!==-1){_curGrp=_NAV_GROUPS[_gi].g;state.grpMem[_curGrp]=state.tab;break;}}
var tabsH=_NAV_GROUPS.map(function(gr){
var dot=(gr.g==='journal'&&topWin.__eldCloudNotice)?' <span style="color:#ff8080;">●</span>':'';
return '<div class="eld-cf-grp'+(gr.g===_curGrp?' act':'')+'" data-cf-grp="'+gr.g+'">'+gr.t+dot+'</div>';
}).join('');
var _curGrpObj=_NAV_GROUPS.find(function(x){return x.g===_curGrp;})||_NAV_GROUPS[0];
var _extraTabsH='';
if(_curGrp==='journal'){
var _jSubs=[['ov','🧭 总览与羁绊'],['wiki','📖 规则速查(0T)'],['pigeon','🕊️ 驿鸽来信'],['cloud','☁️ 热更与视听']];
_extraTabsH='<div class="eld-cf-subtabs">'+_jSubs.map(function(js){return '<div class="eld-cf-tab'+(state.jSub===js[0]?' act':'')+'" data-cf-jsub="'+js[0]+'" style="border-color:#4c6e85;color:#cde8fa;">'+js[1]+'</div>';}).join('')+'</div>';
}else{
_extraTabsH='<div class="eld-cf-subtabs">'+_curGrpObj.subs.map(function(sk){return '<div class="eld-cf-tab'+(sk===state.tab?' act':'')+'" data-cf-tab="'+sk+'">'+(_ALL_TAB_META[sk]||sk)+'</div>';}).join('')+'</div>';
}
var _cartBarH=_cartNow.length?('<div class="eld-cf-box" style="border-color:#c9a24a;background:#1a150b;margin-top:6px;"><div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;"><span style="font-size:10.5px;font-weight:bold;color:#ffe680;">🧺 本轮行动暂存单（已暂存 '+_cartNow.length+' 项 · 合并单轮发给AI）</span><div style="display:flex;gap:4px;flex-wrap:wrap;"><button type="button" class="eld-cf-sbtn" data-cf-act="cart-toggle" style="padding:2px 6px;font-size:9.5px;">'+(state.cartOpen?'收起明细':'展开明细')+'</button><button type="button" class="eld-cf-sbtn pri" data-cf-act="cart-fill" style="padding:2px 7px;font-size:9.5px;">📋 合并填入</button><button type="button" class="eld-cf-sbtn" data-cf-act="cart-send" style="padding:2px 7px;font-size:9.5px;">⚡ 合并发送</button><button type="button" class="eld-cf-sbtn" data-cf-act="cart-clear" style="padding:2px 6px;font-size:9.5px;color:#ff9e9e;">清空</button></div></div>'+(state.cartOpen?('<div style="margin-top:5px;border-top:1px dashed #4a3d26;padding-top:4px;font-size:9.5px;color:#d6c69c;max-height:110px;overflow:auto;">'+_cartNow.map(function(ci,idxC){return '<div style="padding:2px 0;"><b>'+(idxC+1)+'. ['+esc(ci.tag)+']</b> '+esc(ci.text.split('\n')[0].slice(0,55))+'</div>';}).join('')+'</div>'):'')+'</div>'):'';

if(state.tab==='journal'){
if(state.jSub==='wiki'){
var _WIKI_DATA={
feat:{t:'✦ 13资质与20专长',items:[
{h:'6 大正统先天资质（限装 1 枚 · 可奇遇重塑）',b:'<b>凡骨</b>（后天专长上限升至 5 枚）｜<b>磐石铁骨</b>（护盾+15%、防具减伤+6%）｜<b>星辉魔导脉</b>（耗蓝-15%、回合末回蓝5%）｜<b>影隼灵瞳</b>（暴击+12%、闪避+8%）｜<b>狂血战魂</b>（每损10%血全伤+5%最高+45%）｜<b>命运眷顾者</b>（暴击/闪避/控场各+6%）。'},
{h:'7 大奇诡异禀资质（正负双刃剑）',b:'<b>三只手</b>（潜行+12%/搜刮+25%/首击窃银｜城卫警惕·重甲罚翻倍）｜<b>夜行孤蝠</b>（夜/地牢全伤+15%/闪+10%/回蓝5%｜正午露天伤-10%/闪-6%）｜<b>试药怪胎</b>（免毒/饮药+30%｜受圣疗-20%）｜<b>魔力过载脉</b>（法咒+18%/法暴+8%｜≥18MP 20%反噬5%HP换下击必暴）｜<b>嗜痛狂徒</b>（掉血18%转盾+回6%MP｜闪避锁0%）｜<b>铜臭嗅觉</b>（商贸/门店+15%/搜刮+20%｜血上限-8%）｜<b>花言巧语</b>（说服/议价/好感+25%｜物理直伤-8%）。'},
{h:'20 项后天战斗专长（常规限 4 枚 / 凡骨 5 枚）',b:'<b>盾体武斗(6)</b>：以盾为刃 / 绝境反击 / 血祭燃魂 / 重甲压制 / 铁壁弹反 / 元素庇护盾。<br><b>暴击连击(4)</b>：极速二连 / 致命要害 / 嗜血追猎 / 毒血引爆。<br><b>奥术元素(4)</b>：法术默发 / 元素共鸣 / 奥术超魔 / 圣泉余晖。<br><b>幸运奇策(4)</b>：命运双骰 / 药剂专家 / 破绽洞察 / 孤狼死斗。<br><b>奇技双持(2)</b>：探囊取物（解锁【🤏妙手空空】窃金惊愕）/ 双刃协奏（副手连携+15%·命中返蓝15%）。'}
]},
exp:{t:'📊 升级、三币与信仰',items:[
{h:'经验公式（×Lv²）',b:'常规职业 <b>10×Lv²</b>｜曜角太古真魔 <b>18×Lv²(1.8×)</b>｜炼狱四族/龙骑士/单脉龙之子 <b>20×Lv²(2.0×)</b>｜双血脉真龙/龙之子 <b>25×Lv²</b>｜圣职/圣·龙骑/堕落魔龙 <b>30×Lv²</b>｜深渊双脉圣·龙之子 <b>40×Lv²</b>。'},
{h:'生命 / 魔力上限（Lv.1初 / 每级成长）',b:'未认证(100,15 / +20,+5)｜战士(150,30 / +35,+10)｜游侠(120,45 / +25,+15)｜刺客(115,50 / +25,+15)｜法师(90,90 / +18,+35)｜咒术(95,85 / +20,+32)｜祭司(110,80 / +22,+30)｜龙骑(190,70 / +44,+22)｜圣战(220,50 / +50,+16)｜圣游(175,70 / +38,+22)｜圣刺(165,75 / +36,+24)｜圣法(135,135 / +28,+50)｜圣咒(140,125 / +30,+46)｜圣祭(160,120 / +34,+45)｜圣龙骑(240,95 / +56,+30)｜龙之子(197,76 / +45,+24)｜圣·龙之子(244,102 / +58,+32)｜曜角太古真魔(162,60 / +48,+26)。'},
{h:'⛪ CK3 六阶信仰奉献 × 三币防混记汇率',b:'四大宗派（白荆棘正教/太古龙裔古誓/暗夜绯月秘仪/赤曜血典）独立于世俗爵位，设 Lv.-1 绝罚 ~ Lv.5 尘世圣范；Lv.3+ 可推动枢机议会 6 大帝国方略。<br><b>三币独立</b>：🪙 金/银（常规）｜✝️ 圣辉币（1=2金，捐换2.5金➔1币+2奉献）｜🔥 炼狱赤币（灰烬钱庄平价 1=1金，表界暗市 10% 跨界费）。'}
]},
gear:{t:'💎 品阶、副手与真伤',items:[
{h:'武器倍率 / 防具减伤（含【狱】与裂界真伤）',b:'空手 ×0.8 / 无甲 0%｜凡铁·幼爪 ×1.0 / 25%｜精铸·钢爪 ×1.25 / 45%｜魔导·魔爪 ×1.5 / 60%｜史诗·古爪 ×1.8 / 75%｜禁忌 ×1.9｜准圣遗 ×2.1 / 79%｜<b>【狱】超阶 ×2.15 / 80%（免炼狱位面虚弱）</b>｜圣遗·太古龙鳞 ×2.2 / 82%。<br><b>⚡裂界真伤</b>：25% 伤害转为穿甲穿盾紫金真伤（不吃暴击翻倍，仍受跨 10 级反无双锁 1 伤约束）。'},
{h:'副手四大生态 × 双向挡刀与技能熟练度',b:'<b>副手</b>：盾牌（圆5%/鸢8%/塔12%常驻减伤+弹反+叠【🛡️盾势反击】下击+30%伤穿甲35%）｜短刃（25%–34%追击+双刃合击）｜轻弩（无视闪避冷枪+速射）｜法器（法疗+8%–16%·省蓝10%）。<br><b>挡刀/熟练</b>：战斗支持常驻「🛡️替友挡刀」与濒危「🚨危急截击」暂停抢救（含手操队友A护B）；技能分 5 阶（初学→娴熟→精通→化境→✦极意），满阶觉醒专属异变！'},
{h:'饰品八大宝石实算 & 元素反应',b:'红宝石(物/火+8%)｜蓝宝石(法/冰水+8%·回蓝3%)｜绿宝石(受疗+15%·50%抗毒血)｜紫水晶(暴击+6%·控+10%)｜黄玉/琥珀(闪避+6%·搜刮+15%)｜月长石(护盾+12%·减半血族倦怠)｜黑曜石(穿甲+10%·抗敌暴/蓄力-20%)｜星辉钻(全伤+10%·每战免死锁1HP)。<br>五象克制：火➔冰/木➔风➔岩➔雷➔水➔火（克+25%）；冰+火=融化(+25%)｜水+雷=感电(溅射35%)｜风+元素=扩散｜岩+元素=结晶。'}
]},
craft:{t:'⚒️ 副职、十大领地生态',items:[
{h:'六艺认证门槛与 15 大联合徽章',b:'民生三艺（锻造/裁缝/料理）：Lv.3+（1.5–2.5金）；高精三艺：技师 Lv.5+(5金)｜炼金 Lv.5+且MP≥80(6金)｜附魔 Lv.5+且MP≥120+魔力感知(8金)。降阶98%/同阶75%/跨+1阶35%（≥86炸炉，保底护符防炸）。任意两门达二阶·匠师点亮 15 联合徽章。'},
{h:'💀 十大种族领地军制生态（自动适配 · 可手动切）',b:'<b>亡灵</b>（0耗粮·魂火维系×0.30·唤灵起骸×0.65·士气≥20免倦怠）｜<b>构装</b>（0粮·魔晶维护）｜<b>元素</b>（0粮·元素凝形）｜<b>炼狱</b>（0王冠税·锻造+15%·支持🔥赤币入账）｜<b>森灵/史莱姆/海洋/游牧/地渊/魅魔</b>均于领地总览自动切换，彻底告别亡灵骷髅发粮饷出戏感！'}
]},
venizia:{t:'🪞 维涅齐亚与炽渊炼狱',items:[
{h:'镜海白城·维涅齐亚（双轨跨海 · 假面豁免）',b:'周一/四 15金星隙客船或自驾舰船/太古星帆跨海；2金领【公证假面】豁免艾大陆通缉；白昼跨洋商贸与星琉璃工坊(+10%)，21:00 入夜开启发光水母运河、沉潮暗阁黑市与潮汐沉城；二月千面狂欢周 / 五月海婚大典 / 九月星藻漂灯夜。'},
{h:'🔥 炽渊炼狱（里世界 · 唯三入口 · 五大下界族）',b:'入口：死斗0HP残魂坠狱 / 六阶猩红灾厄血狱野生古星门 / Lv.30+ 双三阶大师自建黑曜星门。表界入狱受位面虚弱（穿【狱】防具100%免疫）；下界五族（曜角太古真魔/烬火贵裔/冥灯烛裔/夜光菌灵/三尾狱犬裔）压制大陆魔族并克制圣裔，出境需赤曜通行印。'}
]},
fest:{t:'🎉 岁时节庆与秘裔灵体',items:[
{h:'艾尔德兰八大岁时节庆',b:'<b>春夏</b>：1/15–17 极光龙祭｜3/15 & 4/12–14 白百合圣咏节/春巡礼｜6/21 狮心建国祭比武｜7/20–22 东海噬星大潮（奇物翻倍）。<br><b>秋冬</b>：9/28 丰收金穗节｜10/31–11/2 绯月假面夜宴｜11/12 鲜鳞湾千舟渔火祭｜12/24–25 白荆棘圣诞节（夜市8折/好感×1.5）。'},
{h:'三大自然秘裔 × 机械天使/灵体恶魔',b:'<b>三大纯女自然秘裔</b>：绯铃角魔(绯铃花海)｜极北雪兔裔(寒镜雪洼)｜森林妖精(铃兰荫林)。<br><b>灵体共鸣（上限 4 灵体）</b>：未附身 72h 倒计时；附身后继承宿主面板（Lv.10+投影，Lv.30+常驻显形且每战替挡1次致死伤50%），好感 60/80/100 解锁【灵体合体技】。'}
]}
};
var _wkC=_WIKI_DATA[state.wikiCat]||_WIKI_DATA.feat;
var _wkQ=String(state.wikiQ||'').trim().toLowerCase();
var _wkCards=[];
if(_wkQ){
Object.keys(_WIKI_DATA).forEach(function(k){_WIKI_DATA[k].items.forEach(function(it){if((it.h+it.b).toLowerCase().indexOf(_wkQ)!==-1)_wkCards.push('<div class="eld-wiki-card"><div style="font-weight:bold;color:#ffe680;margin-bottom:2px;">'+_WIKI_DATA[k].t.split(' ')[0]+' '+it.h+'</div><div>'+it.b+'</div></div>');});});
}else{
_wkCards=_wkC.items.map(function(it){return '<div class="eld-wiki-card"><div style="font-weight:bold;color:#ffe680;margin-bottom:2px;">✦ '+it.h+'</div><div>'+it.b+'</div></div>';});
}
var wBody='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH
+'<div class="eld-cf-box" style="border-color:#72a4cc;background:#0d1520;">'
+'<div style="font-size:11px;font-weight:bold;color:#9ad6ff;margin-bottom:5px;">📖 0 Token 随身规则速查卡（免问 AI 省轮次）</div>'
+'<input id="cf-wiki-q" class="eld-cf-inp" placeholder="输入关键词跨类检索（如：圣职 / 宝石 / 炸炉 / 圣诞 / 雪兔 / 灵体）" value="'+esc(state.wikiQ||'')+'" style="margin-bottom:6px;">'
+'<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px;">'+Object.keys(_WIKI_DATA).map(function(k){return '<button type="button" class="eld-cf-sbtn" data-cf-act="wiki-cat" data-wk="'+k+'" style="padding:2px 7px;font-size:9.5px;'+(state.wikiCat===k&&!_wkQ?'border-color:#ffe082;color:#ffe082;background:#261f10;':'')+'">'+_WIKI_DATA[k].t+'</button>';}).join('')+'</div>'
+(_wkCards.length?_wkCards.join(''):'<div style="font-size:10px;color:#8a7a55;padding:6px;">未检索到匹配词条，可换更简短关键词。</div>')
+'</div>'+_cartBarH;
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">📒 冒险手账 · 随身规则速查</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div><div class="eld-cf-scroll">'+wBody+'</div>'+(isModal?'<div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>':'')+'</div>');
return;
}
if(state.jSub==='pigeon'){
var _pgAway=[],_pgIn=[];
[['伴侣','🌹'],['队友','⚔️'],['仆从','🏛️'],['亲眷','🏠']].forEach(function(rf){
(Array.isArray(st[rf[0]])?st[rf[0]]:[]).forEach(function(raw){
var sR=String(raw||'').trim(),nmR=sR.split('{')[0].trim();if(!nmR||nmR==='无')return;
var awM=sR.match(/不在场\s*[（(]([^）)]+)[）)]/);
if(awM||/不在场/.test(sR))_pgAway.push({nm:nmR,role:rf[0],ic:rf[1],loc:awM?awM[1]:'留守据点'});
else _pgIn.push({nm:nmR,role:rf[0],ic:rf[1]});
});
});
var _pgEsts=normAssetArr(st&&st.不动资产).map(parseAssetObj).filter(Boolean);
var _pgShops=getMergedShops(st).list;
var pBody='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH
+(function(){
var _domCur='all';try{_domCur=_stLsGet('eld_wb_domain')||'all';}catch(e){}
return '<div class="eld-cf-box" style="border-color:#4dd0e1;background:#0a1820;">'
+'<div style="font-size:11px;font-weight:bold;color:#8be9f5;margin-bottom:5px;">🌐 活跃大陆世界书域切换（V7.0 零串台防爆 Token 引擎）</div>'
+'<div style="font-size:9.5px;color:#c9e8f0;line-height:1.55;margin-bottom:6px;">跨海游玩时可一键休眠另一大陆的纯本地地标条目（<b>始终保留全部常驻规则、UID 531 防重名墙、全局系统、伴侣随行、UID 121、≥9000 与 [自建] 条目</b>），随时 0.2 秒无损切换！</div>'
+'<div style="display:flex;gap:5px;flex-wrap:wrap;">'
+'<button type="button" class="eld-cf-sbtn'+(_domCur==='all'?' pri':'')+'" data-cf-act="wb-dom-set" data-dom="all">🌍 三界全开</button>'
+'<button type="button" class="eld-cf-sbtn'+(_domCur==='eldran'?' pri':'')+'" data-cf-act="wb-dom-set" data-dom="eldran">🏰 专注艾尔德兰（休眠镜海+炼狱）</button>'
+'<button type="button" class="eld-cf-sbtn'+(_domCur==='venizia'?' pri':'')+'" data-cf-act="wb-dom-set" data-dom="venizia" style="border-color:#4dd0e1;">🪞 专注维涅齐亚（休眠艾陆+炼狱）</button>'
+'<button type="button" class="eld-cf-sbtn'+(_domCur==='inferno'?' pri':'')+'" data-cf-act="wb-dom-set" data-dom="inferno" style="border-color:#d9483b;color:'+(_domCur==='inferno'?'#fff':'#ffb4a8')+';">🔥 专注炽渊炼狱（唤醒炼狱·休眠表界）</button>'
+'</div><div id="cf-dom-msg" style="font-size:9.5px;color:#9be0a8;margin-top:5px;">当前模式：<b>'+(_domCur==='eldran'?'🏰 专注艾尔德兰（炼狱0 Token）':(_domCur==='venizia'?'🪞 专注维涅齐亚':(_domCur==='inferno'?'🔥 专注炽渊炼狱（UID 576–605 唤醒）':'🌍 三界全开')))+'</b></div></div>';
})()
+'<div class="eld-cf-box" style="border-color:#c9a24a;background:#161108;">'
+'<div style="font-size:11px;font-weight:bold;color:#ffe082;margin-bottom:4px;">🕊️ 驿鸽来信 & 领地邸报（让留守爱人与产业真正活起来 · 联动 UID 530）</div>'
+'<div style="font-size:10px;color:#d6c69c;line-height:1.6;margin-bottom:6px;">旅途在外或周一休整时，一键查收由风铃雀/白鸽送来的留守伴侣短家书、名下庄园/商行/港口/门店近况邸报与远方旧友邀约（0 常驻开销，点击才触发 UID 530）。</div>'
+'<div style="font-size:10px;color:#b8d8f0;margin-bottom:4px;">• 检测到留守人员（'+_pgAway.length+'人）：'+(_pgAway.length?_pgAway.map(function(x){return x.ic+' <b>'+esc(x.nm)+'</b>('+esc(x.loc)+')';}).join(' ｜ '):'<span style="color:#8a7a55;">暂无留守人员（也可查收远方高好感旧友来信）</span>')+'</div>'
+'<div style="font-size:10px;color:#b8d8f0;margin-bottom:6px;">• 名下产业/门店（'+(_pgEsts.length+_pgShops.length)+'处）：'+((_pgEsts.length||_pgShops.length)?_pgEsts.map(function(e){return '🏰 '+esc(e.name);}).concat(_pgShops.map(function(s){return '🏪 '+esc(s.name);})).join('、'):'<span style="color:#8a7a55;">暂无产业</span>')+'</div>'
+'<input id="cf-pigeon-note" class="eld-cf-inp" placeholder="可选：想特别寄信给谁 / 打听哪处领地或哪位旧友近况（留空由AI自动挑最鲜活的对象）" value="'+esc(state.pigeonNote||'')+'" style="margin-bottom:6px;">'
+'<div style="display:flex;gap:5px;flex-wrap:wrap;">'
+'<button type="button" class="eld-cf-sbtn pri" data-cf-act="pigeon-fill">🕊️ 填入查收驿鸽来信</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="pigeon-cart">🧺 加入行动暂存单</button>'
+'</div></div>'+_cartBarH;
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">🕊️ 驿鸽来信与领地邸报</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div><div class="eld-cf-scroll">'+pBody+'</div>'+(isModal?'<div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>':'')+'</div>');
return;
}
if(state.jSub==='cloud'){
var _hs=topWin.__eldHotUpdateState||null;
var _isHot=!!(_hs&&_hs.repo);
var _sfxOn=true,_autoBgmOn=true,_offCheckOn=true;
try{_sfxOn=_stLsGet('eld_sfx_on')!=='0';_autoBgmOn=_stLsGet('eld_auto_bgm')!=='0';_offCheckOn=_stLsGet('eld_off_ver_chk')!=='0';}catch(e){}
var _cdnNames=['testingcf.jsdelivr','fastly.jsdelivr','cdn.jsdelivr','raw.githubusercontent'];
var _pinIdx=(typeof topWin.__eldBestCdnIdx==='number')?topWin.__eldBestCdnIdx:0;
var _curVerTxt=_isHot?(_hs.curTag||(_hs.manifest&&_hs.manifest.version)||'v8.6.1'):'V8.6.1（完整离线版）';
var _latVerTxt=_isHot?(_hs.latestTag||(_hs.manifest&&_hs.manifest.version)||'检测中...'):(topWin.__eldCloudNotice?('V'+topWin.__eldCloudNotice+'（云端发现新版）'):'点击下方按钮只读检测');
var cBody='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH
+'<div class="eld-cf-box" style="border-color:#72a4cc;background:#0c1520;">'
+'<div style="font-size:11px;font-weight:bold;color:#9ad6ff;margin-bottom:5px;">☁️ 云端热更中心 & 运行状态（'+(_isHot?'云端热更底包模式':'完整离线包模式')+'）</div>'
+'<div style="font-size:10px;color:#d6e8f5;line-height:1.7;">'
+'• 当前运行版本：<b>'+esc(_curVerTxt)+'</b>（核心 ver 119 · 战斗 V3.27.0 · 352具名NPC · 677条世界书 · 2,003张立绘 · 509实景 · 7首本地秒播切歌）<br>'
+'• 云端最新版本：<b id="cf-cloud-ver" style="color:#ffe082;">'+esc(_latVerTxt)+'</b><br>'
+'• 当前钉选 CDN 线路：<b style="color:#9be0a8;">'+esc(_cdnNames[_pinIdx]||_cdnNames[0])+'</b>（四线容灾自动切换）<br>'
+'• 世界书热更保护红线：自动保留 <b>UID 121</b>（旅者初始设定）、<b>UID ≥ 9000</b> 与所有含 <b>[自建]</b> 条目'
+'</div>'
+'<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:7px;">'
+(_isHot
?('<button type="button" class="eld-cf-sbtn pri" data-cf-act="hot-check-wb">📚 核对 / 无损升级世界书</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="hot-sync-cn">📝 同步创作者注释</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="hot-clear-reload" style="border-color:#d47a5a;color:#ffd0be;">🧹 清模块缓存强制重拉</button>')
:('<button type="button" class="eld-cf-sbtn pri" data-cf-act="off-check-ver">🔍 检查云端最新版本（只读）</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="off-chk-toggle">每周静默提醒：'+(_offCheckOn?'✅开':'⚪关')+'</button>'))
+'</div><div id="cf-cloud-msg" style="font-size:9.5px;color:#9be0a8;margin-top:5px;"></div></div>'
+(function(){var _spOn=!!(topWin.__eldMvuSplitMode&&topWin.__eldMvuSplitMode.isOn());return '<div class="eld-cf-box" style="border-color:'+(_spOn?'#a584ff':'#5a4a2c')+';background:#130f1a;">'+'<div style="font-size:11px;font-weight:bold;color:#dfc2ff;margin-bottom:5px;">🔄 MVU 变量解析模式（防变量污染 · 省 ~4,600 正文 Token）</div>'+'<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:4px;">'+'<button type="button" class="eld-cf-sbtn" data-cf-act="mvu-split-toggle" style="border-color:'+(_spOn?'#b584ff':'#8a703c')+';color:'+(_spOn?'#f0e2ff':'#ffe082')+';">'+(_spOn?'🧠 当前：额外模型解析（已停用正文读 UID 5 · 纯MVU渲染状态栏）':'📜 当前：随正文输出（默认 · 正文直读 UID 5）')+'</button>'+'</div><div id="cf-mvu-split-msg" style="font-size:9.5px;color:#cbbde8;line-height:1.55;">• 开启<b>额外模型解析</b>后：自动关闭正文世界书 <b>UID 5</b>（防正文 AI 误写/污染变量且省 ~4,600 Token），由你的额外变量模型写入 MVU，前端自动纯靠 MVU 渲染黑金锐锋状态栏！<br>• 随时可一键切回「随正文输出」并自动恢复开启 UID 5。</div></div>';})()
+(function(){var _hmOn=!!(topWin.__eldHardMode&&topWin.__eldHardMode.isOn());return '<div class="eld-cf-box" style="border-color:'+(_hmOn?'#e85a3c':'#5a4a2c')+';background:'+(_hmOn?'#1d0f0d':'#15110c')+';">'+'<div style="font-size:11px;font-weight:bold;color:'+(_hmOn?'#ffad99':'#ffd59e')+';margin-bottom:5px;">🔥 困难模式 · 世界书常驻条目（UID 676）</div>'+'<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:4px;">'+'<button type="button" class="eld-cf-sbtn" data-cf-act="hard-mode-toggle" style="border-color:'+(_hmOn?'#ff6b4a':'#8a703c')+';color:'+(_hmOn?'#ffe0d6':'#ffe082')+';">'+(_hmOn?'🔥 当前：已开启（高危挑战 · 拒绝宝宝巴士强度）':'🛡️ 当前：标准模式（点击开启困难模式）')+'</button>'+'</div><div id="cf-hard-mode-msg" style="font-size:9.5px;color:#d6c0b2;line-height:1.55;">• 开启后自动启用世界书常驻条目<b>【困难模式】（UID 676）</b>：引导正文 AI 放弃同级喂饭，常态安排多敌协同与越阶强敌压迫（保留区域生态层次，不搞全员满级神仙）。<br>• 开局捏人面板与此处均可随时自由勾选切换。</div></div>';})()
+(function(){var _pt=(topWin.__eldProseTheme&&topWin.__eldProseTheme.get())||'auto';var _opts=[['auto','✨ 自动联动（三红自动炽红/常规随皮肤）'],['sanhong','🩸 三红炽红敕令'],['gold','⚜️ 黑金典雅'],['frost','❄️ 霜雪清冽'],['violet','✧ 星紫秘法'],['off','⚪ 关闭美化框']];return '<div class="eld-cf-box" style="border-color:#c4455e;background:linear-gradient(135deg,#1a0c11,#130e0b);">'+'<div style="font-size:11px;font-weight:bold;color:#ff9ab0;margin-bottom:5px;">🎨 正文整体美化 × 🩸三红（TRANS-AM）专属赤红联动</div>'+'<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:5px;">'+_opts.map(function(o){return '<button type="button" class="eld-cf-sbtn" data-cf-ptheme="'+o[0]+'" style="border-color:'+(_pt===o[0]?'#ff7597':'#4d373d')+';background:'+(_pt===o[0]?'#3a1420':'#160d10')+';color:'+(_pt===o[0]?'#ffe0e8':'#d2b6be')+';">'+o[1]+'</button>';}).join('')+'</div>'+'<div style="font-size:9.5px;color:#d6b8bf;line-height:1.5;">• <b>自动联动（推荐）</b>：三红预设自动亮起<b>专属赤红敕令框</b>（完美兼容中英/中日双语不碎框）；非三红则按玩家最新所在地自动切色（圣都金 / 魔族紫 / 龙域蓝 / 血族·炼狱红），亦可在<b>悬浮球展开行</b>一键循环切换！</div><div style=\"margin-top:5px;\"><button type=\"button\" class=\"eld-cf-sbtn\" data-cf-locauto=\"1\" style=\"border-color:'+(topWin.__eldProseTheme&&topWin.__eldProseTheme.isLocAuto&&!topWin.__eldProseTheme.isLocAuto()?'#665c4e':'#62b886')+';background:'+(topWin.__eldProseTheme&&topWin.__eldProseTheme.isLocAuto&&!topWin.__eldProseTheme.isLocAuto()?'#171410':'#11241a')+';color:'+(topWin.__eldProseTheme&&topWin.__eldProseTheme.isLocAuto&&!topWin.__eldProseTheme.isLocAuto()?'#aaa08e':'#c8ffe0')+';\">📍 地点自动切换正文美化：'+(topWin.__eldProseTheme&&topWin.__eldProseTheme.isLocAuto&&!topWin.__eldProseTheme.isLocAuto()?'⚪ 已关闭（仅随皮肤/三红）':'✅ 已开启（圣都金/魔族紫/龙域蓝/血族红）')+'</button></div></div>';})()
+(function(){
  var _tp=(topWin.__eldProseTypo&&topWin.__eldProseTypo.get())||{fs:0,lh:0,dropcap:false};
  var _wxOn=!(topWin.__eldWxFx&&!topWin.__eldWxFx.isOn());
  var _fsBtns=[[0,'默认'],[14,'14px'],[15,'15px'],[16,'16px'],[17,'17px'],[18,'18px']].map(function(o){
    var act=(_tp.fs===o[0]);
    return '<button type="button" class="eld-cf-sbtn" data-cf-pfs="'+o[0]+'" style="padding:2px 7px;font-size:10px;border-color:'+(act?'#e6c065':'#4a3d26')+';background:'+(act?'#2b2112':'#14100b')+';color:'+(act?'#fff0c2':'#b8a57a')+';">'+o[1]+'</button>';
  }).join('');
  var _lhBtns=[[0,'默认'],[1.65,'紧凑 1.65'],[1.85,'舒适 1.85'],[2.05,'宽松 2.05']].map(function(o){
    var act=(Math.abs((_tp.lh||0)-o[0])<0.02);
    return '<button type="button" class="eld-cf-sbtn" data-cf-plh="'+o[0]+'" style="padding:2px 7px;font-size:10px;border-color:'+(act?'#e6c065':'#4a3d26')+';background:'+(act?'#2b2112':'#14100b')+';color:'+(act?'#fff0c2':'#b8a57a')+';">'+o[1]+'</button>';
  }).join('');
  return '<div class="eld-cf-box" style="border-color:#6b5836;background:linear-gradient(135deg,#18140d,#110e0a);">'
    +'<div style="font-size:11px;font-weight:bold;color:#f2d88f;margin-bottom:5px;">📖 正文阅读排版 & 🌦️ 实景天气氛围粒子</div>'
    +'<div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-bottom:5px;"><span style="font-size:10px;color:#cbb98f;">字号：</span>'+_fsBtns+'</div>'
    +'<div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-bottom:6px;"><span style="font-size:10px;color:#cbb98f;">行距：</span>'+_lhBtns+'</div>'
    +'<div style="display:flex;gap:5px;flex-wrap:wrap;">'
    +'<button type="button" class="eld-cf-sbtn" data-cf-pdc="1" style="border-color:'+(_tp.dropcap?'#e6c065':'#4a3d26')+';background:'+(_tp.dropcap?'#2b2112':'#14100b')+';color:'+(_tp.dropcap?'#fff0c2':'#b8a57a')+';">✨ 首段烫金首字下沉：'+(_tp.dropcap?'✅ 开启':'⚪ 关闭')+'</button>'
    +'<button type="button" class="eld-cf-sbtn" data-cf-wxfx="1" style="border-color:'+(_wxOn?'#64b8f0':'#4a3d26')+';background:'+(_wxOn?'#10202e':'#14100b')+';color:'+(_wxOn?'#d0eeff':'#b8a57a')+';">🌦️ 实景天气微粒子（雪/雨/火星/星尘）：'+(_wxOn?'✅ 开启':'⚪ 关闭')+'</button>'
    +'</div></div>';
})()
+'<div class="eld-cf-box" style="border-color:#c9a24a;background:#161108;">'
+'<div style="font-size:11px;font-weight:bold;color:#ffe082;margin-bottom:5px;">🎵 视听沉浸感开关（7曲加权智能切歌 · 本地缓存秒播 · 本地音效）</div>'
+'<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:5px;">'
+'<button type="button" class="eld-cf-sbtn pri" data-cf-act="bgm-local-mgr">📥 本地音乐缓存与秒播管理</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="sfx-toggle" style="border-color:'+(_sfxOn?'#7be094':'#555')+';">🔊 WebAudio 交互音效：'+(_sfxOn?'✅开启':'⚪静音')+'</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="sfx-test">🔔 试听史诗音效</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="autobgm-toggle" style="border-color:'+(_autoBgmOn?'#ffe082':'#555')+';">🎧 智能自动切歌：'+(_autoBgmOn?'✅开启（播完/换景自动切）':'⚪单曲循环')+'</button>'
+'</div>'
+'<div style="font-size:9.5px;color:#c9b98f;line-height:1.55;">• <b>本地音乐缓存（IndexedDB 持久化 · 0ms 秒播）</b>：一键将 7 首原声缓存至酒馆本地（不占 localStorage 配额），点击开局即刻零延迟奏响《Ⅶ·云海乐章》并离线可用。<br>• <b>WebAudio 交互音效</b>：锻造出货/大成功、垂钓上钩、3.0% 圣职星盘金光、战斗暴击与合体技均触发纯本地合成音效（0 KB 素材）。<br>• <b>智能自动切歌（默认开启）</b>：涵盖 7 首精选曲目（含新曲《深渊方舟》《古风吟游》《云海乐章》微高权重），曲终自动防连播切换，进入战斗、炼狱/深渊、酒馆/维涅齐亚、圣都/悬庭亦自动柔和淡入淡出切歌；关闭后改为单曲循环。</div></div>'
+_cartBarH;
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">☁️ 云端热更中心与视听设置</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div><div class="eld-cf-scroll">'+cBody+'</div>'+(isModal?'<div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>':'')+'</div>');
return;
}
var _estsJ=normAssetArr(st&&st.不动资产).map(parseAssetObj).filter(Boolean);
var _jTotNet=0,_jTotVault=0,_jTotGuard=0;
var _jShops=getMergedShops(st).list,_jShopNet=0,_jShopRows=_jShops.map(function(sh){var se=calcShopEcon(sh,st);_jShopNet+=se.net;return '<div style="display:flex;justify-content:space-between;font-size:10px;padding:3px 0;border-bottom:1px dashed #2e2618;"><span><b>'+se.tp.ic+' '+esc(sh.name)+'</b> <span style="color:#a6956c;">('+esc(se.tp.n)+'·'+(sh.owned?'自有':'租赁')+'·'+sh.lv+'阶·★'+Number(sh.rep||3).toFixed(1)+')</span></span><span style="color:'+(se.net>=0?'#9be0a8':'#ff9a8b')+';">周净 '+(se.net>=0?'+':'-')+Math.abs(se.net)+'金｜'+esc(sh.mgr.slice(0,8))+'</span></div>';}).join('');
var _jAssetRows=_estsJ.map(function(eo){
var _jw=loadWhData(eo.name),_je=calcAssetEcon(eo,_jw);
_jTotNet+=_je.netRev;_jTotVault+=(_jw.gold||0);_jTotGuard+=(eo.kind==='sea'?eo.pop:eo.guardN);
return '<div style="display:flex;justify-content:space-between;font-size:10px;padding:3px 0;border-bottom:1px dashed #2e2618;"><span><b>'+esc(eo.name)+'</b> <span style="color:#a6956c;">('+esc(eo.zone)+'·'+esc(eo.castle.split('·')[0])+')</span></span><span style="color:'+(_je.netRev>=0?'#9be0a8':'#ff9a8b')+';">周净 '+(_je.netRev>=0?'+':'-')+fmtMoney(Math.abs(_je.netRev))+'｜库'+(_jw.gold||0)+'金</span></div>';
}).join('');
var _awayList=[],_injList=[],_inList=[];
[['伴侣','🌹'],['队友','⚔️'],['仆从','🏛️'],['亲眷','🏠'],['奴隶','⛓️'],['坐骑','🐎']].forEach(function(rf){
(Array.isArray(st[rf[0]])?st[rf[0]]:[]).forEach(function(raw){
var sR=String(raw||'').trim(),nmR=sR.split('{')[0].trim();if(!nmR)return;
var injM=sR.match(/重伤休养至([^|)）}]+)/);
if(injM)_injList.push(rf[1]+nmR+'（休养至 '+injM[1]+'）');
var awM=sR.match(/不在场\s*[（(]([^）)]+)[）)]/);
if(awM)_awayList.push(rf[1]+nmR+' ➔ <b>'+esc(awM[1])+'</b>');
else if(/不在场/.test(sR))_awayList.push(rf[1]+nmR+' ➔ <b>留守未随行</b>');
else _inList.push(rf[1]+nmR);
});
});
var _qArr=(Array.isArray(st.任务)?st.任务:[]);
var _qHtml=_qArr.length?_qArr.map(function(qs){
var qNm=String(qs).split('{')[0].trim(),qIn=(String(qs).match(/\{([^}]+)\}/)||[0,''])[1];
var pM=qIn.match(/进度[：:]([^|｜]+)/),dM=qIn.match(/期限[：:]([^|｜]+)/),rM=qIn.match(/奖励[：:]([^|｜]+)/);
return '<div style="padding:3px 0;border-bottom:1px dashed #2e2618;font-size:10px;"><b style="color:#ffe699;">📜 '+esc(qNm)+'</b>'+(pM?' <span style="color:#9be0a8;">['+esc(pM[1].trim())+']</span>':'')+(dM?' <span style="color:#ffb74d;">⏰ '+esc(dM[1].trim())+'</span>':'')+(rM?'<div style="color:#bfb086;font-size:9.5px;">奖：'+esc(rM[1].trim())+'</div>':'')+'</div>';
}).join(''):'<div style="font-size:10px;color:#8a7a55;">当前暂无进行中的悬赏或任务。</div>';
var _bizJ=(st.声望&&st.声望.商界!=null)?st.声望.商界:0;
var jBody='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH
+'<div class="eld-cf-box" style="border-color:#6b88a8;background:#0d141c;">'
+'<div style="font-size:11px;font-weight:bold;color:#9ad6ff;margin-bottom:4px;">🧭 本档冒险手账总览（零 Token 实时汇总）</div>'
+'<div style="font-size:10px;color:#d6e8f5;line-height:1.65;">'
+'• 当前坐标：<b>'+esc(st.所在地||'未知')+'</b> ｜ 时刻：<b>'+esc(st.时间||'未知')+'</b><br>'
+'• 距周一结算：<b style="color:#ffe082;">'+esc(calcMondayCountdown(st.时间||''))+'</b><br>'
+'• 随身资金：<b>'+(st.财富?st.财富.金币:0)+'金 '+(st.财富?st.财富.银币:0)+'银</b> ｜ 资产总金库：<b>'+_jTotVault+'金</b> ｜ 商界声望：<b>'+_bizJ+'</b>'
+'</div></div>'
+'<div class="eld-cf-box"><div style="font-size:10.5px;font-weight:bold;color:#ffe082;margin-bottom:4px;">🏛️ 名下不动资产汇总（'+_estsJ.length+'处 · 周总净利 '+(_jTotNet>=0?'+':'-')+fmtMoney(Math.abs(_jTotNet))+' · 总兵员 '+_jTotGuard+'人）</div>'
+(_jAssetRows||'<div style="font-size:10px;color:#8a7a55;">尚未置办领地、商行、舰船、血堡或龙巢。</div>')+(_jShopRows?('<div style="margin-top:5px;padding-top:4px;border-top:1px solid #3f3422;"><div style="font-size:10px;color:#ffd57a;font-weight:bold;margin-bottom:2px;">🏪 名下独立门店（'+_jShops.length+' 家 · 合计周净 '+(_jShopNet>=0?'+':'-')+Math.abs(_jShopNet)+' 金）</div>'+_jShopRows+'</div>'):'')+'</div>'
+'<div class="eld-cf-box"><div style="font-size:10.5px;font-weight:bold;color:#a8ebd8;margin-bottom:4px;">👥 队伍与留守坐标（随行 '+_inList.length+' 人 ｜ 留守 '+_awayList.length+' 人）</div>'
+'<div style="font-size:10px;color:#d6c69c;line-height:1.6;">'
+'• 在场随行：'+(_inList.length?_inList.map(esc).join('、'):'仅主角独行')+'<br>'
+'• 留守分布：'+(_awayList.length?_awayList.join(' ｜ '):'无留守人员')
+(_injList.length?('<br><span style="color:#ff9a8b;">• 🩹 重伤休养禁战：'+_injList.map(esc).join('、')+'</span>'):'')
+'</div></div>'
+'<div class="eld-cf-box"><div style="font-size:10.5px;font-weight:bold;color:#f3d27a;margin-bottom:4px;">📌 挂起任务与期限倒计时（'+_qArr.length+'项）</div>'+_qHtml+'</div>'
+(function(){
var _chArr=[];try{var _ck='eld_chron_'+String((topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext().chatId)||'def');_chArr=JSON.parse(_stLsGet(_ck)||'[]');if(!Array.isArray(_chArr))_chArr=[];if(typeof topWin.__eldSanitizeChronicle==='function'){var _sanC=topWin.__eldSanitizeChronicle(_chArr);if(_sanC.length!==_chArr.length){_chArr=_sanC;_stLsSet(_ck,JSON.stringify(_chArr));}}}catch(e){}
var _chH=_chArr.length?_chArr.slice(-12).reverse().map(function(it){return '<div style="font-size:9.5px;padding:2px 0;border-bottom:1px dashed #292216;color:#d6c69c;"><span style="color:#a6956c;">['+esc(it.t||'近期')+']</span> '+esc(it.e)+'</div>';}).join(''):'<div style="font-size:9.5px;color:#8a7a55;">推进剧情后自动记录升级、封爵、新资产、伴侣入队与好感突破节点。</div>';
var _bonds=[];
[['伴侣','🌹'],['队友','⚔️'],['仆从','🏛️'],['亲眷','🏠'],['奴隶','⛓️'],['坐骑','🐎']].forEach(function(rf){
(Array.isArray(st[rf[0]])?st[rf[0]]:[]).forEach(function(raw){
var nm=String(raw).split('{')[0].trim(),fm=String(raw).match(/好感[：:]\s*(-?\d+)\s*\/\s*(\d+)/);
if(nm&&nm!=='无'){var fv=fm?parseInt(fm[1],10):0,fmax=fm?parseInt(fm[2],10):100;var pct=Math.max(0,Math.min(100,Math.round(fv*100/Math.max(1,fmax))));var _bUrls=(typeof topWin.__eldGetPortraitUrls==='function'?topWin.__eldGetPortraitUrls(nm):[]);var _bu=_bUrls[0]||'',_bFb=esc(_bUrls.slice(1).join('|'));var _bAva=_bu?('<div class="eld-bond-ava" data-vn-spk="'+esc(nm)+'" data-vn-fac="'+esc((topWin.__eldNpcFac&&topWin.__eldNpcFac[nm])||'n')+'" data-vn-url="'+esc(_bu)+'" data-vn-fb="'+_bFb+'" style="flex:0 0 30px;width:30px;height:40px;border-radius:3px;overflow:hidden;border:1px solid #c9a24a;cursor:pointer;position:relative;background:#0e0b08;"><img referrerpolicy="no-referrer" src="'+esc(_bu)+'" data-fb="'+_bFb+'" loading="eager" onload="window.__eldPinCdn&&window.__eldPinCdn(this)" style="width:100% !important;height:100% !important;max-width:none !important;min-width:100% !important;margin:0 !important;padding:0 !important;border:none !important;object-fit:cover !important;object-position:50% 6% !important;transform:scale(1.8);transform-origin:50% 8%;display:block !important;" onerror="var fb=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);var p=this.parentNode;if(fb.length){var nx=fb.shift();this.setAttribute(\'data-fb\',fb.join(\'|\'));this.src=nx;if(p){p.setAttribute(\'data-vn-url\',nx);p.setAttribute(\'data-vn-fb\',fb.join(\'|\'));}}else if(p){p.style.display=\'none\';}"></div>'):'';_bonds.push('<div style="padding:4px 6px;background:#14100a;border:1px solid #453823;border-radius:3px;font-size:9.5px;display:flex;align-items:center;gap:6px;">'+_bAva+'<div style="flex:1;min-width:0;"><div style="display:flex;justify-content:space-between;"><b>'+rf[1]+' '+esc(nm)+'</b><span style="color:#ff9ab5;">♥ '+fv+'/'+fmax+'</span></div><div style="position:relative;height:5px;background:#241c10;border-radius:2px;overflow:hidden;margin-top:3px;"><div style="height:100%;width:'+pct+'%;background:linear-gradient(90deg,#a83254,#ff7aa2);"></div><span style="position:absolute;left:40%;top:0;bottom:0;width:1px;background:rgba(255,230,150,.5);"></span><span style="position:absolute;left:60%;top:0;bottom:0;width:1px;background:rgba(255,230,150,.6);"></span><span style="position:absolute;left:80%;top:0;bottom:0;width:1px;background:rgba(255,215,120,.8);"></span></div><div style="font-size:8px;color:#b89c78;margin-top:2px;">'+(fv>=100?'<span style="color:#ffe680;">✦ 100 誓约圆满</span>':(fv>=80?'距 100 誓约差 '+(100-fv)+' 点':(fv>=60?'距 80 托付差 '+(80-fv)+' 点':(fv>=40?'距 60 隐秘差 '+(60-fv)+' 点':'距 40 信任差 '+(40-fv)+' 点'))))+'</div></div></div>');}
});
});
var _lvJ=Number(st.等级||1),_goldJ=(st.财富?Number(st.财富.金币||0):0)+_jTotVault,_ptnJ=(Array.isArray(st.伴侣)?st.伴侣.filter(function(x){return x&&x!=='无';}).length:0),_repH=(st.声望&&st.声望.人族!=null)?Number(st.声望.人族):0,_repD=(st.声望&&st.声望.龙族!=null)?Number(st.声望.龙族):0,_vcJ=(Array.isArray(st.副职)?st.副职.join(' '):'');
var _achs=[
{ic:'🌱',n:'初出茅庐',ok:_lvJ>=5,d:'等级≥Lv.5'},
{ic:'⚔️',n:'王庭强者',ok:_lvJ>=20,d:'等级≥Lv.20'},
{ic:'👑',n:'绝世传说',ok:_lvJ>=40,d:'等级≥Lv.40'},
{ic:'🏰',n:'开疆拓土',ok:_estsJ.length>=1,d:'持有≥1处不动资产'},
{ic:'🌐',n:'跨产巨擘',ok:_estsJ.length>=2,d:'同时持有≥2处资产'},
{ic:'🌊',n:'沧海港主',ok:_estsJ.some(function(x){return x.kind==='prt';}),d:'执掌独立海湾港口'},
{ic:'💰',n:'富可敌国',ok:_goldJ>=1000,d:'随身+金库≥1000金'},
{ic:'🌹',n:'红颜知己',ok:_ptnJ>=1,d:'拥有≥1位伴侣'},
{ic:'🐉',n:'双界宠儿',ok:_repH>=40&&_repD>=20,d:'人族≥40且龙族≥20'},
{ic:'⚒️',n:'工艺宗匠',ok:/匠师|大师|宗师/.test(_vcJ),d:'任一副职达二阶匠师+'}
];
var _achLit=_achs.filter(function(a){return a.ok;}).length;
var _achH='<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:4px;">'+_achs.map(function(a){return '<div style="padding:3px 6px;border-radius:3px;font-size:9.5px;border:1px solid '+(a.ok?'#c9a24a':'#332b1c')+';background:'+(a.ok?'#21190c':'#100d08')+';opacity:'+(a.ok?'1':'0.52')+';"><b>'+a.ic+' '+a.n+'</b>'+(a.ok?' <span style="color:#9be0a8;">✦</span>':'')+'<div style="font-size:8.5px;color:#a6956c;">'+a.d+'</div></div>';}).join('')+'</div>';
var _rumArr=[];try{var _cxR=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();var _rk='eld_rumors_'+String((_cxR&&_cxR.chatId)||'def');_rumArr=JSON.parse(_stLsGet(_rk)||'[]');if(!Array.isArray(_rumArr))_rumArr=[];if(_cxR&&Array.isArray(_cxR.chat)){var _rChanged=false;for(var _ri=Math.max(0,_cxR.chat.length-15);_ri<_cxR.chat.length;_ri++){var _cm=_cxR.chat[_ri];if(!_cm||_cm.is_user)continue;var _msR=String(_cm.mes||'');var _rMs=_msR.match(/【(?:风闻|大陆风闻|号外|传闻|商情异动|时局|通缉)】[^\n\r]{3,140}/g)||[];_rMs.forEach(function(rm){rm=rm.trim();if(rm&&!_rumArr.some(function(x){return x.e===rm;})){_rumArr.push({t:String(st.时间||'近期').replace(/^[^0-9]*\d+年/,'').split('·')[0].trim(),e:rm});_rChanged=true;}});}if(_rumArr.length>20)_rumArr=_rumArr.slice(-20);if(_rChanged)_stLsSet(_rk,JSON.stringify(_rumArr));}}catch(e){}
var _rumH=_rumArr.length?_rumArr.slice(-8).reverse().map(function(it){return '<div style="font-size:9.5px;padding:2px 0;border-bottom:1px dashed #2e2618;color:#e6d9b8;"><span style="color:#a6956c;">['+esc(it.t||'近期')+']</span> '+esc(it.e)+'</div>';}).join(''):'<div style="font-size:9.5px;color:#8a7a55;">暂无归档风闻；在酒馆或布告栏打听时自动收录【风闻/号外/传闻/通缉/商情异动】。</div>';
var _pmap={};try{_pmap=JSON.parse(_stLsGet('eld_npc_portraits')||'{}')||{};}catch(e){}
var _pKeys=Object.keys(_pmap);
var _vnOn=true,_stOn=true,_cdnOn=true,_arrOn=true,_vnStyle='nai5b',_vnPins={};try{_vnOn=_stLsGet('eld_vn_dlg')!=='0';_stOn=_stLsGet('eld_vn_stage')!=='0';_cdnOn=_stLsGet('eld_vn_cdn')!=='0';_arrOn=_stLsGet('eld_loc_card')!=='0';_vnStyle=(typeof topWin.__eldGetVnStyle==='function')?topWin.__eldGetVnStyle():'nai5b';_vnPins=(typeof topWin.__eldGetVnPins==='function')?topWin.__eldGetVnPins():{};}catch(e){}var _pinCnt=Object.keys(_vnPins).length;var _mfInfo=topWin.__eldNai5Mf||null,_mfInfoB=topWin.__eldNai5bMf||null;var _p4Cnt=topWin.__eldPortrait4Set?Object.keys(topWin.__eldPortrait4Set).length:0;var _n5aTot=((_mfInfo&&_mfInfo.totalFiles)?_mfInfo.totalFiles:330)+(_p4Cnt*2);var _n5bTot=((_mfInfoB&&_mfInfoB.totalFiles)?_mfInfoB.totalFiles:445)+(_p4Cnt*2);var _pSetL=Array.isArray(topWin.__eldPortraitSet)?topWin.__eldPortraitSet:[];var _allPicTot=0;if(typeof topWin.__eldGetPortraitVariants==='function'&&_pSetL.length){for(var _pi0=0;_pi0<_pSetL.length;_pi0++){var _pvs0=topWin.__eldGetPortraitVariants(_pSetL[_pi0]);for(var _pj0=0;_pj0<_pvs0.length;_pj0++){if(_pvs0[_pj0].style!=='custom')_allPicTot++;}}}else{_allPicTot=(_pSetL.length||286)+_n5aTot+_n5bTot;}var _mfStatTxt=(_mfInfo&&_mfInfo.totalFiles&&_mfInfoB&&_mfInfoB.totalFiles)?('双索引就绪：风A '+(_mfInfo.multiCount+_p4Cnt)+'双/'+_n5aTot+'张 · 风B '+(_mfInfoB.multiCount+_p4Cnt)+'双/'+_n5bTot+'张'):((_mfInfo&&_mfInfo.totalFiles)?('风A已就绪('+_mfInfo.multiCount+'双) · 风B按需加载'):((_mfInfoB&&_mfInfoB.totalFiles)?('风B已就绪('+_mfInfoB.multiCount+'双) · 风A按需加载'):'双索引按需加载（未就绪时仅拉主图零404）'));
function _buildGalGridHtml(qStr,facK){
var all=(Array.isArray(topWin.__eldPortraitSet)?topWin.__eldPortraitSet:[]),fm=topWin.__eldNpcFac||{},ft=topWin.__eldFacTheme||{};
var favs=_loadGalFavs();
var q=String(qStr||'').trim().toLowerCase();
var list=all.filter(function(nm){
var fc=fm[nm]||'n';
if(facK==='fav'&&!favs[nm])return false;
else if(facK&&facK!=='all'&&facK!=='fav'&&fc!==facK)return false;
if(q&&nm.toLowerCase().indexOf(q)===-1)return false;
return true;
});
if(!list.length)return '<div style="font-size:9px;color:#8a7a55;padding:4px;">'+(facK==='fav'?'尚未收藏立绘，点击任意角色旁的 ♡ 即可加入我的收藏。':'未匹配到对应立绘。')+'</div>';
return '<div style="display:flex;flex-wrap:wrap;gap:4px;max-height:175px;overflow-y:auto;padding-top:4px;">'+list.map(function(nm){
var fc=fm[nm]||'n',th=ft[fc]||{ic:'👤',ac:'#9ad6ff'};
var vs=(typeof topWin.__eldGetPortraitVariants==='function')?topWin.__eldGetPortraitVariants(nm).filter(function(vx){return vx.style!=='custom';}):[];
var _cAll=vs.length||3,_mA=' <span style="color:'+(_cAll>=6?'#ff9ec6':(_cAll>=5?'#ffca7a':(_cAll>=4?'#ffe082':'#9bc4e2')))+';font-size:8px;">×'+_cAll+'</span>';
var hasBoth=vs.some(function(v){return v.style==='rm';})&&vs.some(function(v){return v.style==='nai5b'||v.style==='nai5';});
var isF=!!favs[nm];
return '<span class="eld-gal-chip" style="border-color:'+th.ac+';">'
  +'<button type="button" class="eld-cf-sbtn" data-cf-act="gal-view" data-gal-nm="'+esc(nm)+'" data-gal-fac="'+esc(fc)+'" style="padding:2px 5px;font-size:9px;color:#f0e8d4;">'+th.ic+' '+esc(nm)+_mA+'</button>'
  +'<button type="button" class="eld-gal-favbtn'+(isF?' is-fav':'')+'" data-cf-act="gal-fav" data-gal-nm="'+esc(nm)+'" title="'+(isF?'取消收藏':'加入❤️我的收藏')+'">'+(isF?'❤️':'♡')+'</button>'
  +(hasBoth?('<button type="button" class="eld-gal-cmpbtn" data-cf-act="gal-cmp" data-gal-nm="'+esc(nm)+'" data-gal-fac="'+esc(fc)+'" title="RM vs 自己 双画风左右对比">⚖️</button>'):'')
  +'</span>';
}).join('')+'</div>';
}
var _custListH=_pKeys.length?('<div style="margin-top:5px;border-top:1px dashed #2e455c;padding-top:4px;display:flex;flex-direction:column;gap:3px;">'+_pKeys.map(function(pk){
return '<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;font-size:9.5px;background:#0a121a;padding:2px 5px;border-radius:3px;border:1px solid #263d54;"><span style="color:#d6ecff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><b>'+esc(pk)+'</b> <span style="color:#7895ad;">'+esc(String(_pmap[pk]).slice(0,28))+'</span></span><span style="display:flex;gap:3px;flex-shrink:0;"><button type="button" class="eld-cf-sbtn" data-cf-act="npc-prev" data-npc-nm="'+esc(pk)+'" style="padding:1px 5px;font-size:8.5px;">🔍</button><button type="button" class="eld-cf-sbtn" data-cf-act="npc-del" data-npc-nm="'+esc(pk)+'" style="padding:1px 5px;font-size:8.5px;border-color:#a84444;color:#ffb4b4;">✕</button></span></div>';
}).join('')+'</div>'):'';
return '<div class="eld-cf-box"><div style="font-size:10.5px;font-weight:bold;color:#ffb8cc;margin-bottom:4px;">💞 羁绊关系墙（'+_bonds.length+'位核心人物）</div>'+(_bonds.length?'<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:4px;">'+_bonds.join('')+'</div>':'<div style="font-size:9.5px;color:#8a7a55;">结识伴侣、队友或随侍后自动生成羁绊好感墙。</div>')+'</div>'
+'<div class="eld-cf-box"><div style="font-size:10.5px;font-weight:bold;color:#ffe680;margin-bottom:4px;">🏅 艾尔德兰传奇里程碑（已点亮 '+_achLit+'/10）</div>'+_achH+'</div>'+(function(){var _bagAll=String((st.武器||'')+' '+(st.防具||'')+' '+(Array.isArray(st.随身物品)?st.随身物品.join(' '):''));var _relList=['黎明断誓','蚀月银牙','逐星之羽','星陨残卷','裂穹残脊'];var _relGot=_relList.filter(function(r){return _bagAll.indexOf(r)!==-1;});var _estRaw=(Array.isArray(st.不动资产)?st.不动资产.join(' '):'');var _wList=['白百合星辉大圣堂','万族议会穹顶','太古海神灯塔','赤曜星辰龙殿','金秤圣贸总塔','太古星帆','永夜绯月圣殿','太古魔渊王座'];var _wGot=_wList.filter(function(w){return _estRaw.indexOf(w)!==-1;});var _chTxt=(_chArr||[]).map(function(x){return x.e||'';}).join(' ')+_bagAll;var _cultList=['猩红渴肉','永黯虚空','灰烬灾疫','阿斯特拉'];var _cultHit=_cultList.filter(function(c){return _chTxt.indexOf(c)!==-1;});return '<div class="eld-cf-box" style="border-color:#9b7ad6;background:#130e1c;"><div style="font-size:10.5px;font-weight:bold;color:#e0c6ff;margin-bottom:4px;">🌌 终局三大长线挑战链（Lv.35–100 · 联动 UID 528）</div><div style="font-size:9.5px;color:#d6c8eb;line-height:1.65;">• 🕯️ <b>四大暗教与星陨大贤者围剿</b>：已涉足/追踪 <b>'+_cultHit.length+'/4</b>'+(_cultHit.length?'（'+_cultHit.join('·')+'）':'（Lv.25+ 酒馆/大圣堂可追查三大暗教与残星幕后）')+'<br>• ⚔️ <b>五大太古星辉遗兵共鸣</b>：已收集 <b>'+_relGot.length+'/5</b>'+(_relGot.length?'（'+_relGot.join('·')+'）':'（黎明断誓/蚀月银牙/逐星之羽/星陨残卷/裂穹残脊）')+'<br>• 🏛️ <b>八大满阶大陆奇观与万族峰会</b>：已落成 <b>'+_wGot.length+'/8</b>'+(_wGot.length?'（'+_wGot.join('·')+'）':'（任一满阶资产建成奇观即触发万族使节盛典）')+'</div></div>';})()
+'<div class="eld-cf-box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:4px;"><strong style="font-size:10.5px;color:#a8ebd8;">📖 旅者编年史时间轴（近 '+Math.min(12,_chArr.length)+' 条）</strong><button type="button" class="eld-cf-sbtn" data-cf-act="chron-rebuild" style="padding:2px 6px;font-size:9px;" title="按本聊天真实状态栏楼层重新核对去重">🧹 核对重建</button></div>'+_chH+'</div>'
+'<div class="eld-cf-box" style="border-color:#8a7243;background:#141008;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:4px;"><strong style="font-size:10.5px;color:#ffd98a;">📰 大陆风闻录（自动收录近 '+_rumArr.length+' 条）</strong><button type="button" class="eld-cf-sbtn" data-cf-act="rumor-ask" style="padding:2px 6px;font-size:9px;">🍺 填入打听风闻</button></div>'+_rumH+'</div>'
+'<div class="eld-cf-box" style="border-color:#c9a24a;background:#161108;">'
+'<div style="font-size:10.5px;font-weight:bold;color:#ffe082;margin-bottom:4px;">📂 命途存档与跨卡迁移中心（多聊天防串档 · 世界书对齐 · 一键全导入）</div>'
+'<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:4px;">'
+'<button type="button" class="eld-cf-sbtn pri" data-cf-act="fv-open" style="border-color:#f0cf78;color:#fff4cc;background:linear-gradient(90deg,#3a2b12,#59411b);">📂 打开命途存档与迁移中心</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="fv-snap" style="border-color:#5ca86c;color:#c9f7d4;">💾 立即快照本聊天</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="fv-exp">📤 一键导出当前存档 .json</button>'
+'</div>'
+'<div id="cf-arch-msg" style="font-size:9.5px;color:#b8aa88;line-height:1.45;">已按聊天 ID 独立隔离保存最近 8 档（绝不互覆盖），并支持 4 个固定槽、导入旧 .jsonl 后一键对齐世界书/双仓及全量冷备导出。</div></div>'
+'<div class="eld-cf-box" style="border-color:#72a4cc;background:#0d1620;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;margin-bottom:4px;"><strong style="font-size:10.5px;color:#9ad6ff;">🖼️ NPC 全身立绘（四画风 RM/5·B/5·A/4.5）与 GAL 管理</strong>'
+'<div style="display:flex;gap:4px;flex-wrap:wrap;">'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="vn-toggle" style="padding:2px 6px;">GAL框：'+(_vnOn?'✅开':'⚪关')+'</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="stage-toggle" style="padding:2px 6px;">楼顶全身舞台：'+(_stOn?'✅开':'⚪关')+'</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="cdn-toggle" style="padding:2px 6px;">官方图床：'+(_cdnOn?'✅开':'⚪关')+'</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="arr-toggle" style="padding:2px 6px;">抵达名片：'+(_arrOn?'✅开':'⚪关')+'</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="ui-scale-open" style="padding:2px 6px;border-color:#e2be5a;color:#ffe494;">📐 排版与缩放</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="orb-reset" style="padding:2px 6px;border-color:#72a4cc;color:#d6ecff;">📍 复位悬浮球</button>'
+'</div></div>'
+'<div style="font-size:9.5px;color:#bfd8ee;line-height:1.5;margin-bottom:4px;">• 原生适配 <b>2:3 全身立绘（640×936 .webp）</b>：楼顶全身舞台 + 对话锁脸 + 大图灯箱 ◀/▶ 切图与常用锁定。<br>• 已内置 <b>'+((Array.isArray(topWin.__eldPortraitSet)&&topWin.__eldPortraitSet.length)||340)+' 位 NPC '+(topWin.__eldRmActive?'四画风立绘（RM 精绘 + NAI 5·B + NAI 5·A + NAI 4.5 · 共 '+_allPicTot+' 张，单人 1–9 张）':'四画风通道立绘（RM/5·B/5·A/4.5 · 共 '+_allPicTot+' 张，单人 1–5 张）')+'＋ 509 张实景横幅 ＋ 18 张岁时庆典大景 ＋ 4 张高清重绘舆图（分仓全锁 40 位 commit 防 403 · 四线 CDN · 无 RM 图角色自动回落零裂图！）</b>。</div>'+'<div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin-bottom:5px;padding:4px 5px;background:#081018;border:1px solid #2b455e;border-radius:4px;"><span style="font-size:9px;color:#9ad6ff;">默认画风：</span>'+[['rm','💎 RM 精绘'],['nai5b','🌟 NAI 5·B'],['nai5','✨ NAI 5·A'],['nai45','🎨 NAI 4.5'],['rand','🎲 跨画风随机']].map(function(sp){return '<button type="button" class="eld-cf-sbtn" data-cf-act="vn-style" data-vn-style="'+sp[0]+'" style="padding:2px 6px;font-size:9px;'+(_vnStyle===sp[0]?'border-color:#ffe082;color:#ffe082;background:#261f10;':'')+'">'+sp[1]+'</button>';}).join('')+(_vnStyle==='rand'?'<button type="button" class="eld-cf-sbtn" data-cf-act="vn-reroll" style="padding:2px 6px;font-size:9px;border-color:#9b80d4;color:#e0d0ff;">↻ 洗牌</button>':'')+'<button type="button" class="eld-cf-sbtn" data-cf-act="vn-mf-reload" style="padding:2px 6px;font-size:9px;">🔄 刷新多图索引</button>'+(_pinCnt?'<button type="button" class="eld-cf-sbtn" data-cf-act="vn-pins-clear" style="padding:2px 6px;font-size:9px;border-color:#c9a24a;color:#ffe699;">📌 清空常用('+_pinCnt+')</button>':'')+'<span id="cf-mf-stat" style="font-size:8.5px;color:#8fb8d6;">'+_mfStatTxt+'</span></div>'
+'<div style="display:grid;grid-template-columns:90px 1fr;gap:4px;margin-bottom:4px;">'
+'<input id="cf-npc-nm" class="eld-cf-inp" placeholder="NPC名(如科莱特)">'
+'<input id="cf-npc-url" class="eld-cf-inp" placeholder="图片直链 https://...（留空点保存则清除）"></div>'
+'<div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap;">'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="npc-save" style="border-color:#72a4cc;color:#d6ecff;">💾 保存立绘直链</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="gal-toggle" style="border-color:#c9a24a;color:#ffe699;">'+(state.galOpen?'▾ 收起内置图鉴':'▸ 检索 '+((Array.isArray(topWin.__eldPortraitSet)&&topWin.__eldPortraitSet.length)||340)+' 位内置图鉴')+'</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="fest-gal" style="border-color:#f0cf78;color:#fff2c2;background:#2b200e;">🎉 18大庆典画廊</button>'
+'<span style="font-size:9px;color:#8fb8d6;">已自定义 '+_pKeys.length+' 位</span></div>'
+_custListH
+(state.galOpen?('<div style="margin-top:6px;padding-top:5px;border-top:1px dashed #2e455c;">'
+'<input id="cf-gal-q" class="eld-cf-inp" placeholder="输入人名检索（按需点选才加载大图，平时 0 内存）" value="'+esc(state.galQ||'')+'" style="margin-bottom:4px;">'
+'<div style="display:flex;gap:3px;flex-wrap:wrap;margin-bottom:2px;">'+[['all','全部'],['fav','❤️收藏('+Object.keys(_loadGalFavs()).length+')'],['h','⚜️帝国'],['d','🐉龙族'],['m','🦇魔族'],['e','🌿精灵'],['s','🌊海洋'],['c','✨星域/云羊'],['v','🪞镜海'],['i','🔥炼狱'],['n','⚖️中立']].map(function(fp){return '<button type="button" class="eld-cf-sbtn" data-cf-act="gal-fac" data-gal-fac="'+fp[0]+'" style="padding:1px 5px;font-size:8.5px;'+(state.galFac===fp[0]?'border-color:#ffe082;color:#ffe082;background:#261f10;':'')+'">'+fp[1]+'</button>';}).join('')+'</div>'
+'<div id="cf-gal-grid">'+_buildGalGridHtml(state.galQ,state.galFac)+'</div></div>'):'')
+'</div>';
})();
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">📒 艾尔德兰 · 本档冒险手账总览</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+jBody+_cartBarH+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>'):(jBody+_cartBarH))+'</div>');return;
}


if(state.tab==='shop'){
var _sdb=getMergedShops(st),_sList=_sdb.list;
if(state.eTargetName&&_sList.length){var _hitSh=_sList.find(function(x){return x.name===state.eTargetName;});if(_hitSh){_sdb.selId=_hitSh.id;saveShopData(_sdb);}state.eTargetName='';}
if(!state.shopNewMode&&_sList.length){
if(!_sdb.selId||!_sList.some(function(x){return x.id===_sdb.selId;}))_sdb.selId=_sList[0].id;
}
var _curSh=(!state.shopNewMode&&_sList.length)?(_sList.find(function(x){return x.id===_sdb.selId;})||_sList[0]):null;
var _mgrOpts=getShopCandidates(st,_curSh),_gOpts=getGuildSupplyList(st,_curSh);
var _ownGOpts=_gOpts.filter(function(g){return g.own;});
var _shBarH='<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px;align-items:center;">'
+_sList.map(function(sx){
var _t0=SHOP_TYPES.find(function(a){return a.id===sx.typeId;})||SHOP_TYPES[0];
var _act=(!state.shopNewMode&&_curSh&&_curSh.id===sx.id);
var _sp0=typeof sx.stockPct==='number'?Math.round(sx.stockPct):80;
return '<button type="button" class="eld-cf-sbtn'+(_act?' pri':'')+'" data-shop-pick="'+esc(sx.id)+'" style="padding:3px 8px;font-size:10px;">'+_t0.ic+' '+esc(sx.name)+'（'+sx.lv+'阶·存'+_sp0+'%）</button>';
}).join('')
+'<button type="button" class="eld-cf-sbtn'+(state.shopNewMode||!_sList.length?' pri':'')+'" data-cf-act="shop-new-toggle" style="padding:3px 8px;font-size:10px;border-color:#7fb88a;color:#c7f2d0;">➕ 盘店开张（租/买）</button></div>';

var _shBody='';
if(state.shopNewMode||!_curSh){
var _ntId=state.shNewType||'smith',_nzId=state.shNewZone||'mirror_lake',_nOwn=!!state.shNewOwn,_nMgr=state.shNewMgr||'self',_nGuild=state.shNewGuild||(_ownGOpts[0]?_ownGOpts[0].name:'');
var _ntp=SHOP_TYPES.find(function(x){return x.id===_ntId;})||SHOP_TYPES[0];
var _nzn=SHOP_ZONES.find(function(x){return x.id===_nzId;})||SHOP_ZONES[5];
var _openCost=_nOwn?_nzn.buy:(_nzn.rent*2);
var _newBan=buildShopBannerHtml(_ntId,_ntp.ic+' '+_ntp.n+'（业态内景预览）',_nzn.n+' · '+_ntp.craft,st);
_shBody=_newBan+'<div class="eld-cf-box" style="border-color:#c9a24a;">'
+'<div style="font-size:11px;font-weight:bold;color:#ffe680;margin-bottom:5px;">🏪 盘下新门店 · 明确落户城镇与独立零售经营</div>'
+'<div style="font-size:9.5px;color:#bfb086;line-height:1.55;margin-bottom:7px;">• 支持<b>先租后买</b>、<b>亲自看店或委任伴侣/队友/仆从/亲眷/招聘雇员</b>；选定确切城镇落户后自动在<b>大陆舆图</b>标出门店位置并支持一键导航回店！</div>'
+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px;">'
+'<div><div style="font-size:9.5px;color:#d6c69c;margin-bottom:2px;">门店招牌名</div><input type="text" id="eld-sh-nm" value="'+esc(state.shNewName||(_ntp.n.split(' ')[0]+'·星辉铺'))+'" style="width:100%;box-sizing:border-box;background:#0e0c08;border:1px solid #59492c;color:#f5ebd0;border-radius:3px;padding:4px 6px;font-size:10.5px;"></div>'
+'<div><div style="font-size:9.5px;color:#d6c69c;margin-bottom:2px;">产权方式</div><div style="display:flex;gap:4px;"><button type="button" class="eld-cf-sbtn'+(!_nOwn?' pri':'')+'" data-cf-act="shop-new-rent" style="flex:1;padding:4px;font-size:10px;">租铺起步（首付'+(_nzn.rent*2)+'金·周租'+_nzn.rent+'金）</button><button type="button" class="eld-cf-sbtn'+(_nOwn?' pri':'')+'" data-cf-act="shop-new-buy" style="flex:1;padding:4px;font-size:10px;">直接买断（'+_nzn.buy+'金·免周租）</button></div></div></div>'
+'<div style="font-size:9.5px;color:#d6c69c;margin-bottom:3px;">1. 选择六大细分业态（点击实时预览昼夜内景）</div>'
+'<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:4px;margin-bottom:6px;">'+SHOP_TYPES.map(function(tp){
var _sel=(tp.id===_ntId);
return '<div data-shop-new-type="'+tp.id+'" style="cursor:pointer;padding:5px 6px;border-radius:3px;border:1px solid '+(_sel?'#d4af37':'#3a2f1d')+';background:'+(_sel?'#221c10':'#120f0a')+';"><div style="font-size:10.5px;font-weight:bold;color:#f3e7c6;">'+tp.ic+' '+tp.n+'</div><div style="font-size:9px;color:#a6956c;">联动：'+tp.craft+'｜基准毛利 '+Math.round(tp.margin*100)+'%</div></div>';
}).join('')+'</div>'
+'<div style="font-size:9px;color:#9be0a8;margin-bottom:6px;">✦ 业态特色：'+esc(_ntp.hook)+'</div>'
+'<div style="font-size:9.5px;color:#d6c69c;margin-bottom:3px;">2. 选择确切落户城镇（对应舆图真实坐标）</div>'
+'<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:4px;margin-bottom:6px;max-height:145px;overflow-y:auto;">'+SHOP_ZONES.map(function(zn){
var _sel=(zn.id===_nzId);
return '<div data-shop-new-zone="'+zn.id+'" style="cursor:pointer;padding:4px 6px;border-radius:3px;border:1px solid '+(_sel?'#d4af37':'#3a2f1d')+';background:'+(_sel?'#221c10':'#120f0a')+';font-size:9.5px;"><b style="color:#f3e7c6;">📍 '+zn.n+'</b><div style="color:#a6956c;font-size:8.5px;">周租 '+zn.rent+'金 · 买断 '+zn.buy+'金 · 客流×'+zn.mult+'</div></div>';
}).join('')+'</div>'
+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:7px;">'
+'<div><div style="font-size:9.5px;color:#d6c69c;margin-bottom:2px;">3. 老板 / 委托店长（含伴侣/队友/仆从/亲眷）</div><select id="eld-sh-mgr" style="width:100%;background:#0e0c08;border:1px solid #59492c;color:#f5ebd0;border-radius:3px;padding:4px;font-size:10px;">'+_mgrOpts.map(function(m){return '<option value="'+esc(m.id)+'"'+(_nMgr===m.id?' selected':'')+'>'+esc(m.n)+'</option>';}).join('')+'</select></div>'
+'<div><div style="font-size:9.5px;color:#d6c69c;margin-bottom:2px;">4. 初始供货方式</div><select id="eld-sh-gld" style="width:100%;background:#0e0c08;border:1px solid #59492c;color:#f5ebd0;border-radius:3px;padding:4px;font-size:10px;"><option value="">本地散批（65%成本·开业后可签约商行）</option>'+_ownGOpts.map(function(g){return '<option value="'+esc(g.name)+'"'+(_nGuild===g.name?' selected':'')+'>'+esc(g.lbl)+'</option>';}).join('')+'</select></div></div>'
+'<button type="button" class="eld-cf-btn" data-cf-act="shop-create">🎉 签契挂牌开张（启动资金 '+_openCost+' 金 · 生成同步开店指令）</button></div>';
}else{
var _se=calcShopEcon(_curSh,st);
var _ch=_se.ch;
var _curBan=buildShopBannerHtml(_curSh.typeId,_se.tp.ic+' '+_curSh.name,_se.tp.n+' · '+_curSh.lv+'阶 · '+_se.zn.n,st);
var _wkId=getGameWeekId(st.时间||'')||'W1';
var _wkLk=topWin.__eldWeekLock;
var _allPdDone=!!(_wkLk&&_wkLk.isClaimed(_wkId,'allPayday','all'));
var _shSettleDone=_allPdDone||(_curSh.lastSettleWeek===_wkId)||!!(_wkLk&&_wkLk.isClaimed(_wkId,'shops',_curSh.id));
var _shVipDone=(_curSh.lastVipWeek===_wkId)||!!(_wkLk&&_wkLk.isClaimed(_wkId,'shopVip',_curSh.id));
var _canUndoSettle=(!_allPdDone&&!!(_wkLk&&_wkLk.canUndo(_wkId,'shops',_curSh.id)));
var _canUndoVip=!!(_wkLk&&_wkLk.canUndo(_wkId,'shopVip',_curSh.id));
var _vSeed=0;for(var _vi=0;_vi<(_curSh.name+_wkId).length;_vi++)_vSeed=(_vSeed*31+(_curSh.name+_wkId).charCodeAt(_vi))&0xffff;
var _matchOrders=SHOP_VIP_ORDERS.filter(function(o){return o.need.indexOf(_curSh.typeId)!==-1;});
var _vipOrd=(_matchOrders.length?_matchOrders:SHOP_VIP_ORDERS)[_vSeed%(_matchOrders.length||SHOP_VIP_ORDERS.length)];
var _buyCost=_se.zn.buy,_upgCost=_curSh.lv===1?160:(_curSh.lv===2?340:0);
var _bagAll=getShopBagList(st);
var _bagCrafts=_ch.bagCrafts;
var _vipBagHit=_bagAll.find(function(x){return _vipOrd.bagRe&&_vipOrd.bagRe.test(x);})||'';
var _vipAccepted=(_curSh.vipAcceptedWeek===_wkId)&&!_shVipDone;
var _vipStockOk=(_se.stockPct>=(_vipOrd.stockCost||35));
var _vipGuildOk=!!_ch.guild.unlocked;
var _vipMode=state.shopVipMode||(_vipBagHit?'bag':(_vipStockOk?'stock':(_vipGuildOk?'guild':'bag')));
if(_vipMode==='bag'&&!_vipBagHit&&_vipStockOk&&!state.shopVipMode)_vipMode='stock';
var _vipCanSubmit=(_vipMode==='bag'&&!!_vipBagHit)||(_vipMode==='stock'&&_vipStockOk)||(_vipMode==='guild'&&_vipGuildOk);
var _recMeta=calcShopRecruitMeta(_curSh,st);
var _recPool=Array.isArray(_curSh.recruitPool)?_curSh.recruitPool:[];

// Build channel unlock guide box when player clicks a locked channel (or opens extra signing)
var _guideH='';
if(state.shopGuide==='guild'){
_guideH='<div style="margin-top:5px;padding:6px;background:#101520;border:1px solid #4e6d99;border-radius:4px;font-size:9.5px;line-height:1.55;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><strong style="color:#9ad6ff;">🔒 商行直供 · 渠道获取与签约指引</strong><button type="button" class="eld-cf-sbtn" data-shop-guide="" style="padding:1px 6px;font-size:8.5px;">收起</button></div>'
+'<div style="color:#cbdbe8;margin-bottom:4px;">• <b>途径 1（最省 · 45%成本）</b>：名下置办自有商行（如金穗微风/鎏金驼铃），自动解锁免签约。当前自有商行：<b>'+_ch.ownGuilds.length+' 家</b>。<br>• <b>途径 2（签约联营 · 50%~52%成本）</b>：前往下方对应城镇找商行执事签约（当前商界声望：<b style="color:#ffe082;">'+_ch.bizRep+'</b>，声望达标或付签约费即可签契）：</div>'
+SHOP_PARTNER_GUILDS.map(function(pg){
var _isS=_ch.availGuilds.some(function(g){return g.name===pg.name;});
var _repOk=(_ch.bizRep>=pg.reqBiz);
return '<div style="display:flex;justify-content:space-between;align-items:center;gap:5px;padding:4px 5px;margin-bottom:3px;background:#0a0e16;border:1px solid '+(_isS?'#4c8559':'#2b3c55')+';border-radius:3px;">'
+'<div style="min-width:0;"><div style="color:#f3e7c6;font-weight:bold;">'+(_isS?'✅ ':'🔒 ')+esc(pg.name)+'</div><div style="font-size:8.5px;color:#9bb6cf;">📍 '+esc(pg.loc)+' · 找 <b>'+esc(pg.npc)+'</b></div><div style="font-size:8.5px;color:'+(_repOk?'#9be0a8':'#e6c07b')+';">'+esc(pg.perk)+'（'+(_repOk?'商界≥'+pg.reqBiz+'已达标·免押金签约':'商界需≥'+pg.reqBiz+' 或 付签约费 '+pg.fee+'金')+'）</div></div>'
+(_isS?'<span style="color:#9be0a8;font-size:9px;flex-shrink:0;">已签约</span>':'<button type="button" class="eld-cf-sbtn" data-shop-sign="'+pg.id+'" style="padding:3px 6px;font-size:9px;border-color:#68a0d8;color:#d6ecff;flex-shrink:0;">🤝 签约洽谈</button>')+'</div>';
}).join('')+'</div>';
}else if(state.shopGuide==='cross'){
var _crRepOk=(_ch.bizRep>=40&&_ch.guild.unlocked);
_guideH='<div style="margin-top:5px;padding:6px;background:#171022;border:1px solid #7d5ca8;border-radius:4px;font-size:9.5px;line-height:1.55;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><strong style="color:#e0c6ff;">🔒 跨区稀缺调货（×1.72 溢价）· 商路打通指引</strong><button type="button" class="eld-cf-sbtn" data-shop-guide="" style="padding:1px 6px;font-size:8.5px;">收起</button></div>'
+'<div style="color:#d6c8eb;margin-bottom:5px;">需具备跨大陆运力或打通异域产区专线（<b>满足以下任一即解锁</b>）：<br>'
+(_ch.hasCrossFleet?'✅':'⬜')+' <b>方式 1</b>：名下持有 <b>2阶跨陆商行 / 舰船 / 海湾港口</b>（自有跨陆运力）<br>'
+(_ch.zoneCnt>=2?'✅':'⬜')+' <b>方式 2</b>：名下同时持有 <b>≥2 个不同大区</b> 的不动资产（当前覆盖 <b>'+_ch.zoneCnt+'</b> 个大区）<br>'
+(_crRepOk?'✅':'⬜')+' <b>方式 3</b>：已解锁「商行直供」且 <b>商界声望 ≥ 40</b>（当前 '+_ch.bizRep+'/40）➔ 前往 <b>极北·银霜镇</b>（霜花蜜/寒铁）、<b>东海·月钩岬/银锚湾</b>（东海珍珠）或 <b>荒漠·绯砂绿洲</b>（玫瑰岩盐）找当地大镖头/船长打通专线（打点费 60 金）</div>'
+'<div style="display:flex;gap:4px;flex-wrap:wrap;">'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="shop-cross-open" style="padding:3px 8px;font-size:9px;border-color:#b287f0;color:#efe0ff;">🗺️ 发起打通跨区特产商路'+(_crRepOk?'（已达标 · 60金签契）':'（生成前往产区接洽指令）')+'</button>'
+'<button type="button" class="eld-cf-sbtn" data-shop-jump="trade" style="padding:3px 7px;font-size:9px;">📈 查看七大商路行情</button></div></div>';
}else if(state.shopGuide==='craft'){
_guideH='<div style="margin-top:5px;padding:6px;background:#121912;border:1px solid #4c8559;border-radius:4px;font-size:9.5px;line-height:1.55;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><strong style="color:#a8ebd8;">🔒 自家手作精品（0进货本）· 解锁指引</strong><button type="button" class="eld-cf-sbtn" data-shop-guide="" style="padding:1px 6px;font-size:8.5px;">收起</button></div>'
+'<div style="color:#cbe8d4;margin-bottom:5px;">满足以下任一条件即自动解锁零成本手作货架：<br>'
+(_ch.hasProf?'✅':'⬜')+' <b>方式 1</b>：主角习得本业态副职（<b>'+esc(_se.tp.craft)+'</b> · 拜师地点：<b>'+esc(_se.tp.craftMentor)+'</b>）<br>'
+(_ch.hasCraftMgr?'✅':'⬜')+' <b>方式 2</b>：委任具备<b>工匠词条</b>的伴侣/队友/仆从/亲眷/雇员担任本店店长<br>'
+(_bagCrafts.length?'✅':'⬜')+' <b>方式 3</b>：行囊中持有亲手打造/炼制的成品（当前匹配 <b>'+_bagCrafts.length+'</b> 件）</div>'
+'<button type="button" class="eld-cf-sbtn pri" data-shop-jump="'+esc(_se.tp.craftTab||'forge')+'" style="padding:3px 8px;font-size:9px;">⚒️ 立即前往「工艺工坊」亲手制作</button></div>';
}

var _repInfoH=state.shopRepInfo?('<div style="background:#17130a;border:1px solid #8a6e38;border-radius:4px;padding:5px 7px;margin-bottom:6px;font-size:9px;line-height:1.55;color:#e6dcc0;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;"><strong style="color:#ffe082;">★ 门店口碑增减全渠道（当前 ★'+Number(_curSh.rep||3).toFixed(1)+' / 5.0 · 影响客流、高溢价门槛与招聘人才）</strong><button type="button" class="eld-cf-sbtn" data-cf-act="shop-rep-info" style="padding:1px 5px;font-size:8.5px;">收起</button></div>'
+'<span style="color:#9be0a8;">📈 涨口碑途径</span>：① 交付每周大客户定制单 <b>+0.3★~+0.4★</b>（最快）；② 定价选「薄利走量」周结 <b>+0.2★</b> /「平价稳流」周结 <b>+0.1★</b>；③ 老板亲临看店营业周结额外 <b>+0.1★</b>；④ 上架自家手作精品触发好评。<br>'
+'<span style="color:#ff9a8b;">📉 掉口碑风险</span>：① 断货歇业(0%)周结 <b>-0.3★</b> / 严重缺货(<20%)周结 <b>-0.1★</b>；②「限量竞拍」周结 <b>-0.1★</b>；③ 口碑不足硬开高溢价客流直降 32%。</div>'):'';

var _zoneEditH=state.shopZoneEdit?('<div style="display:flex;gap:4px;align-items:center;margin-bottom:6px;padding:4px 6px;background:#10141c;border:1px solid #486285;border-radius:4px;font-size:9px;">'
+'<span style="color:#9ad6ff;flex-shrink:0;">📍 定锚具体城镇：</span>'
+'<select id="eld-sh-cur-zone" style="flex:1;background:#0a0e14;border:1px solid #486285;color:#f0f6ff;border-radius:3px;padding:3px;font-size:9.5px;">'+SHOP_ZONES.map(function(z){return '<option value="'+z.id+'"'+(_se.zn.id===z.id?' selected':'')+'>'+esc(z.n)+'（周租'+z.rent+'金·客流×'+z.mult+'）</option>';}).join('')+'</select>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="shop-zone-toggle" style="padding:2px 6px;font-size:8.5px;">完成</button></div>'):'';

var _awayBannerH=_se.ownerAway?('<div style="background:#2b1114;border:1px solid #c94252;border-radius:4px;padding:6px 7px;margin-bottom:6px;font-size:9.5px;line-height:1.5;color:#ffd0d5;">'
+'<b>⏸️ 老板当前不在【'+esc(_se.zn.city)+'】· 无人看店已暂歇（周营收 0 金，仍须付周租）！</b><div style="font-size:8.5px;color:#f0b0b8;margin:2px 0 4px;">您当前位于「'+esc(st.所在地||'外地')+'」，设定「亲自看店」时须本人在门店所在城镇方可营业；离城请委任伴侣/队友/仆从/亲眷或招聘店长代管！</div>'
+'<div style="display:flex;gap:4px;flex-wrap:wrap;"><button type="button" class="eld-cf-sbtn pri" data-cf-act="shop-nav-back" style="padding:2.5px 7px;font-size:9px;">🧭 一键导航回【'+esc(_se.zn.city)+'】看店</button><button type="button" class="eld-cf-sbtn" data-cf-act="shop-recruit" style="padding:2.5px 7px;font-size:9px;border-color:#d4af37;color:#ffe699;">📣 立即发布招聘店长</button></div></div>'):'';

var _restockDisabled=(_se.effSrc==='craft'?(!_bagCrafts.length&&_se.stockPct>=95):(_se.stockPct>=95&&(_se.effSrc!=='cross'||_se.crossBatch>=60)));
var _restockLbl=_se.effSrc==='craft'?(_bagCrafts.length?'📦 上架手作补货（+45% · 0金）':'⚒️ 行囊无手作（点此去工坊）'):(_restockDisabled?'✅ 货架存货充足（'+_se.stockPct+'%）':('📦 '+(_se.effSrc==='cross'?'跨区调货补满':(_se.effSrc==='guild'?'商行直供补满':'本地散批补满'))+'（+'+_se.restockNeed+'% · -'+_se.restockCost+'金）'));

_shBody=_curBan+'<div class="eld-cf-box" style="border-color:#c9a24a;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">'
+'<div><span style="font-size:12px;font-weight:bold;color:#ffe680;">'+_se.tp.ic+' '+esc(_curSh.name)+'</span> <span style="font-size:9.5px;padding:1px 5px;border-radius:3px;background:#261e10;border:1px solid #8a6e38;color:#f3d88c;">'+_se.tp.n+' · '+_curSh.lv+'阶'+(_curSh.owned?' · 自有产权':' · 租赁铺')+'</span></div>'
+'<div style="display:flex;align-items:center;gap:4px;"><span style="font-size:10.5px;font-weight:bold;color:#ffd54f;">口碑 ★'+Number(_curSh.rep||3).toFixed(1)+' / 5.0</span><button type="button" class="eld-cf-sbtn" data-cf-act="shop-rep-info" style="padding:1px 5px;font-size:8.5px;color:#ffe082;border-color:#8a6e38;">ⓘ 口碑明细</button></div></div>'
+'<div style="display:flex;justify-content:space-between;align-items:center;gap:5px;flex-wrap:wrap;font-size:9.5px;color:#bfb086;margin-bottom:5px;">'
+'<span>📍 <b style="color:#f5e6be;">'+esc(_se.zn.n)+'</b>（'+(_se.atShop?'<span style="color:#9be0a8;">🟢 本人在场</span>':'<span style="color:#ffab91;">🟡 当前离店</span>')+'）</span>'
+'<div style="display:flex;gap:3px;flex-wrap:wrap;">'
+(!_se.atShop?'<button type="button" class="eld-cf-sbtn pri" data-cf-act="shop-nav-back" style="padding:1.5px 6px;font-size:8.5px;">🧭 一键导航回店</button>':'')
+'<button type="button" class="eld-cf-sbtn" data-shop-map="'+_se.zn.nodeId+'" style="padding:1.5px 6px;font-size:8.5px;border-color:#5b8bb0;color:#c8e6ff;">🗺️ 舆图位置</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="shop-zone-toggle" style="padding:1.5px 6px;font-size:8.5px;">📍 定锚城镇</button>'
+'</div></div>'
+_zoneEditH+_repInfoH+_awayBannerH
+'<div style="font-size:9px;color:#a89b78;margin-bottom:5px;">✦ '+esc(_se.tp.hook)+'</div>'

+'<div style="background:#100e09;border:1px solid '+(_se.stockPct<20?'#c94252':(_se.stockPct<50?'#b88b35':'#3f5a44'))+';border-radius:4px;padding:5px 7px;margin-bottom:6px;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;font-size:9.5px;margin-bottom:3px;gap:4px;flex-wrap:wrap;"><b style="color:'+_se.stockCol+';">📦 货架存货：'+_se.stockPct+'%（'+_se.stockLabel+'）</b><span style="color:#b8aa88;font-size:8.5px;">日耗约 -'+_se.dailyBurn+'%/天（随游戏日期与营业递减）</span></div>'
+'<div style="height:6px;background:#241e14;border-radius:3px;overflow:hidden;"><div style="height:100%;width:'+_se.stockPct+'%;background:'+_se.stockCol+';transition:width .25s;"></div></div>'
+(_se.effSrc==='cross'?('<div style="font-size:8.5px;margin-top:3px;color:'+(_se.crossActive?'#d8b8ff':'#ffab91')+';">'+(_se.crossActive?('✨ 跨区稀缺特产在售余量：<b>'+_se.crossBatch+'%</b>（×1.72 稀缺溢价生效中）'):'⚠️ 跨区稀缺特产已售罄！当前仅按普通溢价计算，请点下方「跨区调货补满」运入新货恢复 ×1.72 溢价！')+'</div>'):'')
+'</div>'

+'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:7px;text-align:center;">'
+'<div style="background:#120f0a;border:1px solid #3a2f1d;border-radius:3px;padding:4px;"><div style="font-size:9px;color:#a6956c;">预估周营收'+(_se.ownerAway?'<span style="color:#ff6b6b;">(暂歇)</span>':(_se.stockMult<1?('<span style="color:#ff9800;">×'+Math.round(_se.stockMult*100)+'%</span>'):''))+'</div><div style="font-size:11px;font-weight:bold;color:#f5e6be;">'+_se.gross+' 金</div></div>'
+'<div style="background:#120f0a;border:1px solid #3a2f1d;border-radius:3px;padding:4px;"><div style="font-size:9px;color:#a6956c;">进货成本('+_se.cogsPct+'%)</div><div style="font-size:11px;font-weight:bold;color:#e6b89c;">-'+_se.cogs+' 金</div></div>'
+'<div style="background:#120f0a;border:1px solid #3a2f1d;border-radius:3px;padding:4px;"><div style="font-size:9px;color:#a6956c;">租/税/薪</div><div style="font-size:11px;font-weight:bold;color:#e6a89c;">-'+(_se.rent+_se.tax+_se.wage)+' 金</div></div>'
+'<div style="background:#141a10;border:1px solid '+(_se.net>=0?'#4c8559':'#8a4545')+';border-radius:3px;padding:4px;"><div style="font-size:9px;color:#b8d8be;">预估周净利</div><div style="font-size:11.5px;font-weight:bold;color:'+(_se.net>=0?'#9be0a8':'#ff9a8b')+';">'+(_se.net>=0?'+':'-')+Math.abs(_se.net)+' 金</div></div></div>'

+'<div style="background:#13100b;border:1px solid #3a2f1d;border-radius:4px;padding:6px;margin-bottom:6px;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;margin-bottom:4px;"><span style="font-size:10px;font-weight:bold;color:#f3d88c;">👤 老板 / 委托店长（含亲眷 · 已录用雇员）</span><div style="display:flex;gap:3px;">'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="shop-recruit" style="padding:2px 7px;font-size:8.5px;border-color:#d4af37;color:#ffe699;">📣 发布招聘（引'+_recMeta.cnt+'人上门）</button>'
+(_se.mg&&_se.mg.isHired?'<button type="button" class="eld-cf-sbtn" data-cf-act="shop-fire" style="padding:2px 6px;font-size:8.5px;border-color:#8a3535;color:#ff9e9e;">🚪 解雇</button>':'')
+'</div></div>'
+'<select id="eld-sh-cur-mgr" style="width:100%;background:#0e0c08;border:1px solid #59492c;color:#f5ebd0;border-radius:3px;padding:4px;font-size:10px;margin-bottom:3px;">'+_mgrOpts.map(function(m){var _ms=(m.id===_curSh.mgr||m.n.indexOf(_curSh.mgr)!==-1);return '<option value="'+esc(m.id)+'"'+(_ms?' selected':'')+'>'+esc(m.n)+'</option>';}).join('')+'</select>'
+'<div style="font-size:9px;color:#9be0a8;">✦ 店长词条：'+esc(_se.mg.perk)+'</div>'
+(_recPool.length?('<div style="margin-top:5px;padding:5px;background:#0e1218;border:1px solid #486285;border-radius:4px;font-size:9px;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:4px;flex-wrap:wrap;"><strong style="color:#9ad6ff;">📣 本次上门应聘者（口碑 ★'+_recMeta.rep.toFixed(1)+' + 商界 '+_recMeta.biz+' ➔ 吸引 '+_recPool.length+' 人）</strong><div style="display:flex;gap:3px;"><button type="button" class="eld-cf-sbtn" data-cf-act="shop-recruit-rp" style="padding:1px 5px;font-size:8.5px;color:#ffe082;">📜 演绎面试剧情</button><button type="button" class="eld-cf-sbtn" data-cf-act="shop-recruit-close" style="padding:1px 5px;font-size:8.5px;">收起</button></div></div>'
+_recPool.map(function(ap){
return '<div style="display:flex;justify-content:space-between;align-items:center;gap:5px;padding:4px 5px;margin-bottom:3px;background:#090c11;border:1px solid '+(ap.tier>=2?'#9c7b38':'#29374a')+';border-radius:3px;">'
+'<div style="min-width:0;"><div style="color:#f5e6be;font-weight:bold;">'+(ap.tier>=2?'🌟 ':'👤 ')+esc(ap.n)+' <span style="color:#9bb6cf;font-weight:normal;font-size:8.5px;">('+esc(ap.race)+' · '+ap.age+'岁 · 周薪 '+ap.wage+'金)</span></div><div style="font-size:8.5px;color:#b8aa88;">'+esc(ap.bio)+'</div><div style="font-size:8.5px;color:#9be0a8;">✦ '+esc(ap.perk)+'</div></div>'
+'<button type="button" class="eld-cf-sbtn pri" data-shop-hire="'+esc(ap.id)+'" style="padding:3px 7px;font-size:8.5px;flex-shrink:0;">✅ 录用</button></div>';
}).join('')+'</div>'):'')
+'</div>'

+'<div style="background:#13100b;border:1px solid #3a2f1d;border-radius:4px;padding:6px;margin-bottom:6px;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:4px;"><span style="font-size:10px;font-weight:bold;color:#f3d88c;">🚚 供货渠道与「商行联动」（须解锁方可使用）</span><span style="font-size:8.5px;color:#a6956c;">点 🔒 查看获取指引</span></div>'
+'<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:4px;margin-bottom:5px;">'
+'<button type="button" class="eld-cf-sbtn'+(_se.effSrc==='local'?' pri':'')+'" data-shop-src="local" style="padding:4px;font-size:9.5px;">🧺 本地散批（65%成本）</button>'
+'<button type="button" class="eld-cf-sbtn'+(_se.effSrc==='guild'?' pri':'')+'" data-shop-src="guild" data-shop-locked="'+(_ch.guild.unlocked?'0':'1')+'" style="padding:4px;font-size:9.5px;'+(_ch.guild.unlocked?'':'opacity:.72;border-style:dashed;color:#b8b0a0;')+'">'+(_ch.guild.unlocked?('🐪 商行直供（'+Math.round(_ch.guild.rate*100)+'%成本）'):'🔒 商行直供（未解锁·点看指引）')+'</button>'
+'<button type="button" class="eld-cf-sbtn'+(_se.effSrc==='cross'?' pri':'')+'" data-shop-src="cross" data-shop-locked="'+(_ch.cross.unlocked?'0':'1')+'" style="padding:4px;font-size:9.5px;'+(_ch.cross.unlocked?'':'opacity:.72;border-style:dashed;color:#b8b0a0;')+'">'+(_ch.cross.unlocked?'✨ 跨区稀缺调货（×1.72溢价）':'🔒 跨区调货（未解锁·点看指引）')+'</button>'
+'<button type="button" class="eld-cf-sbtn'+(_se.effSrc==='craft'?' pri':'')+'" data-shop-src="craft" data-shop-locked="'+(_ch.craft.unlocked?'0':'1')+'" style="padding:4px;font-size:9.5px;'+(_ch.craft.unlocked?'':'opacity:.72;border-style:dashed;color:#b8b0a0;')+'">'+(_ch.craft.unlocked?'⚒️ 自家手作精品（0进货本）':'🔒 自家手作（未解锁·点看指引）')+'</button></div>'
+((_se.effSrc==='guild'||_se.effSrc==='cross')&&_ch.availGuilds.length?('<div style="display:flex;gap:4px;align-items:center;"><select id="eld-sh-cur-gld" style="flex:1;background:#0e0c08;border:1px solid #59492c;color:#f5ebd0;border-radius:3px;padding:4px;font-size:9.5px;">'+_ch.availGuilds.map(function(g){return '<option value="'+esc(g.name)+'"'+((_curSh.guildName||(_ch.activeGuild&&_ch.activeGuild.name))===g.name?' selected':'')+'>'+esc(g.lbl)+'</option>';}).join('')+'</select><button type="button" class="eld-cf-sbtn" data-shop-guide="guild" style="padding:3px 6px;font-size:8.5px;flex-shrink:0;">➕ 签更多商行</button></div>'):'')
+(_se.effSrc==='craft'?('<div style="font-size:9px;color:#b8dcf2;margin-top:3px;">'+(_bagCrafts.length?('行囊可上架手作（点选后点下方补货上架，+45%库存 · 0金）：<div>'+_bagCrafts.slice(0,6).map(function(x){return '<span data-shop-craft="'+esc(x)+'" style="cursor:pointer;display:inline-block;padding:1.5px 6px;margin:3px 3px 0 0;border-radius:3px;border:1px solid '+((_curSh.craftItem||_bagCrafts[0])===x?'#ffd54f':'#4a6378')+';background:'+((_curSh.craftItem||_bagCrafts[0])===x?'#29210e':'#101820')+';color:#e6f2ff;">'+esc(String(x).slice(0,22))+'</span>';}).join('')+'</div>'):'行囊暂无可上架手作成品：<button type="button" class="eld-cf-sbtn" data-shop-jump="'+esc(_se.tp.craftTab||'forge')+'" style="padding:1px 6px;font-size:8.5px;margin-left:3px;">⚒️ 去工坊制作</button>')+'</div>'):'')
+_guideH
+'</div>'

+'<div style="background:#13100b;border:1px solid #3a2f1d;border-radius:4px;padding:6px;margin-bottom:6px;">'
+'<div style="font-size:10px;font-weight:bold;color:#f3d88c;margin-bottom:4px;">🏷️ 货架定价策略'+(_se.repWarn?' <span style="color:#ff9a8b;font-weight:normal;">(⚠️ 当前口碑不足，高溢价会掉客流！)</span>':'')+'</div>'
+'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;">'+SHOP_PRICES.map(function(p){
return '<button type="button" class="eld-cf-sbtn'+(_curSh.priceId===p.id?' pri':'')+'" data-shop-price="'+p.id+'" title="'+esc(p.tip)+'" style="padding:4px 2px;font-size:9.5px;">'+p.n+'</button>';
}).join('')+'</div><div style="font-size:9px;color:#a6956c;margin-top:3px;">'+esc(_se.pr.tip)+'</div></div>'

+'<div style="background:#18140b;border:1px dashed #8a6e38;border-radius:4px;padding:6px;margin-bottom:7px;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;"><b style="color:#ffe082;">📜 本周大客户定制单（'+esc(_vipOrd.client)+'）</b><span style="color:#9be0a8;font-weight:bold;">报酬 +'+_vipOrd.pay+'金 · 口碑+'+_vipOrd.rep+'★</span></div>'
+'<div style="font-size:9.5px;color:#e6dcc0;margin:2px 0;">'+esc(_vipOrd.title)+' — <span style="color:#a6956c;">'+esc(_vipOrd.desc)+'</span></div>'
+'<div style="font-size:8.5px;color:#b8c8d8;margin-bottom:4px;">💡 <b>筹备指引</b>：'+esc(_vipOrd.howToGet)+'</div>'
+(_shVipDone?('<div style="display:flex;gap:5px;align-items:center;margin-top:3px;"><button type="button" class="eld-cf-sbtn" disabled style="padding:3px 8px;font-size:9.5px;opacity:.68;">🔒 本周定制单已交付（下周一解锁）</button>'+(_canUndoVip?'<button type="button" class="eld-cf-sbtn" data-cf-act="shop-undo-vip" style="padding:2px 6px;font-size:9px;">↩ 误点撤销</button>':'')+'</div>'):(
!_vipAccepted?('<button type="button" class="eld-cf-sbtn" data-cf-act="shop-vip-accept" style="margin-top:2px;padding:4px 9px;font-size:9.5px;border-color:#c9a24a;color:#ffe680;">📋 接下此定制单（免费接单 · 不锁死可筹备）</button>'):(
'<div style="background:#100d07;border:1px solid #4a3d24;border-radius:3px;padding:5px;margin-top:4px;font-size:9px;">'
+'<div style="color:#ffe082;font-weight:bold;margin-bottom:4px;">📦 已接单 · 选择交付方式并验货提交（真正填入/发送后才锁定）：</div>'
+'<div style="display:flex;flex-direction:column;gap:3px;margin-bottom:5px;">'
+'<div data-vip-mode="bag" style="cursor:pointer;padding:4px 6px;border-radius:3px;border:1px solid '+(_vipMode==='bag'?'#e6c065':'#332b1c')+';background:'+(_vipMode==='bag'?'#241d10':'#120f09')+';display:flex;justify-content:space-between;align-items:center;gap:4px;">'
+'<div><b style="color:'+(_vipBagHit?'#9be0a8':'#ffb4a8')+';">'+(_vipBagHit?'✅':'❌')+' 方案 A · 🎒 行囊成品直交（纯赚 +'+_vipOrd.pay+'金）</b><div style="color:#b8aa88;font-size:8.5px;">'+(_vipBagHit?('已匹配行囊成品：【'+esc(_vipBagHit)+'】'):('缺少：'+esc(_vipOrd.bagLabel)))+'</div></div>'
+(!_vipBagHit?('<button type="button" class="eld-cf-sbtn" data-shop-jump="'+esc(_vipOrd.craftTab||'forge')+'" style="padding:2px 6px;font-size:8.5px;flex-shrink:0;">⚒️ 去工坊做</button>'):'')+'</div>'
+'<div data-vip-mode="stock" style="cursor:pointer;padding:4px 6px;border-radius:3px;border:1px solid '+(_vipMode==='stock'?'#e6c065':'#332b1c')+';background:'+(_vipMode==='stock'?'#241d10':'#120f09')+';">'
+'<b style="color:'+(_vipStockOk?'#9be0a8':'#ffb4a8')+';">'+(_vipStockOk?'✅':'❌')+' 方案 B · 📦 门店现货打包交付（耗存货 -'+_vipOrd.stockCost+'% · 纯赚 +'+_vipOrd.pay+'金）</b>'
+'<div style="color:#b8aa88;font-size:8.5px;">'+(_vipStockOk?('当前存货 '+_se.stockPct+'% 充足，可直接从货架抽调打包交付'):('当前存货仅 '+_se.stockPct+'%（需 ≥'+_vipOrd.stockCost+'%，请先点下方补货！）'))+'</div></div>'
+'<div data-vip-mode="guild" style="cursor:pointer;padding:4px 6px;border-radius:3px;border:1px solid '+(_vipMode==='guild'?'#e6c065':'#332b1c')+';background:'+(_vipMode==='guild'?'#241d10':'#120f09')+';">'
+'<b style="color:'+(_vipGuildOk?'#9be0a8':'#a6956c')+';">'+(_vipGuildOk?'✅':'🔒')+' 方案 C · 🐪 合作商行急调代配（垫资 -'+_vipOrd.guildBuyCost+'金 · 净赚 +'+(_vipOrd.pay-_vipOrd.guildBuyCost)+'金 + 口碑）</b>'
+'<div style="color:#b8aa88;font-size:8.5px;">'+(_vipGuildOk?('由【'+esc((_ch.activeGuild&&_ch.activeGuild.name)||'合作商行')+'】紧急调货配齐，省心稳赚差价与人脉'):'须先解锁「商行直供」渠道方可使用商行代配')+'</div></div>'
+'</div>'
+'<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">'
+'<button type="button" class="eld-cf-sbtn'+(_vipCanSubmit?' pri':'')+'" data-cf-act="shop-vip-submit"'+(_vipCanSubmit?'':' disabled')+' style="padding:4px 10px;font-size:9.5px;'+(_vipCanSubmit?'border-color:#7be094;color:#d6ffdf;':'opacity:.55;')+'">'+(_vipCanSubmit?'📦 确认提交交付（生成结款预览）':'⚠️ 当前所选方案未就绪')+'</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="shop-vip-cancel" style="padding:3px 7px;font-size:9px;color:#cfb894;">✖ 暂缓/放弃接单</button></div></div>'
)))+'</div>'

+'<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:4px;">'
+'<button type="button" class="eld-cf-btn" data-cf-act="shop-open-day"'+((_se.stockPct<=0||_se.ownerAway)?' disabled':'')+' style="padding:6px 4px;font-size:10px;'+((_se.stockPct<=0||_se.ownerAway)?'opacity:.55;':'')+'">'+(_se.ownerAway?'⏸️ 老板离城（先回店或委任店长）':(_se.stockPct<=0?'🚫 已断货（请先补货再营业）':('🔔 开门营业（耗货 -'+_se.dailyBurn+'% · 迎客/口碑）')))+'</button>'
+'<button type="button" class="eld-cf-btn" data-cf-act="shop-restock"'+(_restockDisabled?' disabled':'')+' style="padding:6px 4px;font-size:10px;background:linear-gradient(180deg,#203344,#14222e);border-color:#5b8bb0;color:#d4eeff;'+(_restockDisabled?'opacity:.6;':'')+'">'+_restockLbl+'</button>'
+(_shSettleDone?('<button type="button" class="eld-cf-sbtn" disabled style="padding:6px 4px;font-size:10px;opacity:.7;">🔒 '+(_allPdDone?'已随周一总账结清':'本周已结账（下周一解锁）')+'</button>'):('<button type="button" class="eld-cf-btn" data-cf-act="shop-settle" style="padding:6px 4px;font-size:10px;background:linear-gradient(180deg,#233a27,#162619);border-color:#5fa86e;color:#d6f7dd;">💰 周营业结账（预估 '+(_se.net>=0?'+':'-')+Math.abs(_se.net)+' 金）</button>'))
+(!_curSh.owned?('<button type="button" class="eld-cf-btn" data-cf-act="shop-buyout" style="padding:6px 4px;font-size:10px;">🏛️ 买断旺铺产权（'+_buyCost+'金·免周租）</button>'):(_upgCost?('<button type="button" class="eld-cf-btn" data-cf-act="shop-upgrade" style="padding:6px 4px;font-size:10px;">⬆️ 扩建升阶至 '+(_curSh.lv+1)+' 阶（'+_upgCost+'金）</button>'):'<button type="button" class="eld-cf-sbtn" disabled style="padding:6px 4px;font-size:10px;opacity:.7;">👑 已达 3 阶旗舰名店</button>'))
+'</div>'+(_canUndoSettle?'<div style="margin-top:4px;text-align:right;"><button type="button" class="eld-cf-sbtn" data-cf-act="shop-undo-settle" style="padding:2px 7px;font-size:9px;">↩ 60秒内误点未发撤销周结</button></div>':'')+'</div>';
}

var _shRepH=state.report?('<div class="eld-cf-rep">'+(state.pendingShopCommit?'<div style="font-size:9px;color:#9be0a8;margin-bottom:4px;padding:3px 6px;background:#102216;border:1px solid #3c7349;border-radius:3px;">📌 <b>待发送预览（尚未上锁/扣库存）</b>：点下方「填入/发送/暂存」后正式生效；直接关闭不会误锁！</div>':'')+'<pre>'+esc(state.report)+'</pre><div class="eld-cf-acts"><button type="button" class="eld-cf-sbtn pri" data-cf-act="fill">📋 填入输入框</button><button type="button" class="eld-cf-sbtn" data-cf-act="send">⚡ 填入并发送</button><button type="button" class="eld-cf-sbtn" data-cf-act="cart-add" style="border-color:#c9a24a;color:#ffe680;">➕ 暂存合并</button></div></div>'):'';
var shIn='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH+_shBarH+_shBody+_shRepH+_cartBarH;
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">🏪 独立门店经营 · 渠道/存货/定制中枢</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+shIn+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>'):shIn)+'</div>');
return;
}

if(state.tab==='trade'){
var _mk=getWeeklyTradeMarket(st),_selRt=_mk.rows.find(function(x){return x.id===state.trSel;})||_mk.rows[0];
var _trCap=Math.max(10,Math.min(5000,parseInt(state.trCap,10)||50));
var _estProf=Math.max(1,Math.round(_trCap*_selRt.effMargin/100));
var _trRows=_mk.rows.map(function(rt){
var _sel=(rt.id===_selRt.id);
var _col=rt.hot?'#9be0a8':(rt.cold?'#ff9a8b':'#ffe082');
return '<div data-tr-pick="'+rt.id+'" style="cursor:pointer;padding:5px 7px;margin-bottom:4px;border-radius:3px;background:'+(_sel?'#211b10':'#120f0a')+';border:1px solid '+(_sel?'#d4af37':'#3a2f1d')+';">'
+'<div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;"><strong style="color:#f3e7c6;">'+(rt.sea?'⚓ ':'🐪 ')+esc(rt.n)+'</strong><span style="color:'+_col+';font-weight:bold;">行情 '+(rt.delta>=0?'+':'')+rt.delta+'%（预估毛利 '+rt.effMargin+'%）</span></div>'
+'<div style="font-size:9.5px;color:#a6956c;margin-top:2px;">路线：'+esc(rt.path)+' ｜ 风险：'+esc(rt.risk)+'</div>'
+'<div style="font-size:9.5px;color:#d6c69c;margin-top:1px;">去程宜收：'+esc(rt.buy)+' ➔ 返程抢手：'+esc(rt.sell)+'</div></div>';
}).join('');
var tBody='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH
+'<div class="eld-cf-box" style="border-color:#c9a24a;background:#1a150b;">'
+'<div style="font-size:10.5px;font-weight:bold;color:#ffe680;margin-bottom:3px;">📈 本周七大商路动态行情（周期：'+esc(_mk.wk)+' · 自动按周刷新防S/L）</div>'
+'<div style="font-size:10px;color:#f3e7c6;line-height:1.55;">📣 <b>本周商情风向</b>：'+esc(_mk.eventTxt)+'<br>⚖️ 当前商界声望：<b>'+_mk.bizRep+'</b>'+(_mk.bizRep>=50?' <span style="color:#9be0a8;">（商界高誉：跑商毛利额外 +6%）</span>':'')+'</div></div>'
+_trRows
+'<div class="eld-cf-box"><div style="font-size:10px;color:#ffe082;margin-bottom:4px;">💰 拟定本趟跑商计划：<b>'+esc(_selRt.n)+'</b>（投入本金 <b>'+_trCap+' 金</b> ➔ 顺利抵达预估净赚约 <b style="color:#9be0a8;">+'+_estProf+' 金</b>）</div>'
+'<div style="display:flex;gap:5px;align-items:center;margin-bottom:5px;flex-wrap:wrap;"><span style="font-size:10px;color:#bfb086;">本金(金)：</span><input type="number" id="cf-tr-cap" class="eld-cf-inp" value="'+_trCap+'" min="10" max="5000" style="width:90px;margin:0;padding:3px 6px;"><button type="button" class="eld-cf-btn" data-cf-act="trade-gen" style="flex:1;padding:4px 8px;">📜 生成跑商启程同步指令</button></div>'
+(state.report?'<div class="eld-cf-rep"><pre>'+esc(state.report)+'</pre><div class="eld-cf-acts"><button type="button" class="eld-cf-sbtn pri" data-cf-act="fill">📋 填入输入框</button><button type="button" class="eld-cf-sbtn" data-cf-act="send">⚡ 填入并发送</button><button type="button" class="eld-cf-sbtn" data-cf-act="cart-add" style="border-color:#c9a24a;color:#ffe680;">🧺 加入暂存单</button></div></div>':'')+'</div>';
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">📈 七大商路每周动态行情板</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+tBody+_cartBarH+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>'):(tBody+_cartBarH))+'</div>');return;
}

if(state.tab==='dungeon'){
var _dgObj=DUNGEON_PRESETS.find(function(x){return x.id===state.dgId;})||DUNGEON_PRESETS[0];
var _dgWk=getGameWeekId(st.时间||'')||'412-11-w1';
var _hasDouble=(Array.isArray(st.专长)&&st.专长.some(function(x){return /命运双骰/.test(x);}))||false;
var _hasPerc=(Array.isArray(st.技能)&&st.技能.some(function(x){return /魔力感知|暗影潜行|破绽嗅探/.test(x);}))||false;
var _dgBonus=(state.dgLight?10:0)+(state.dgScout?10:0)+(_hasPerc?12:0)+(/游侠|刺客/.test(st.职业||'')?10:0);
var _a1=loadDgRoll(_dgObj.id,1,_dgWk),_a2=loadDgRoll(_dgObj.id,2,_dgWk),_a3=loadDgRoll(_dgObj.id,3,_dgWk);
function fmtActCard(no,title,desc,rec){
return '<div class="eld-cf-box" style="border-color:'+(rec?'#3c7349':'#4a3d26')+';"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;"><strong style="color:#ffe699;font-size:10.5px;">'+title+'</strong>'
+(rec?'<span class="eld-cf-pill ok" style="font-size:9px;">🔒 已锁骰 '+rec.roll+'/100</span>':'<button type="button" class="eld-cf-sbtn pri" data-dg-roll="'+no+'" style="padding:2px 8px;font-size:9.5px;">🎲 锁骰检定</button>')
+'</div><div style="font-size:9.5px;color:#a6956c;margin-top:2px;">'+desc+'</div>'
+(rec?('<div style="font-size:10px;color:#e3d6ae;margin-top:4px;padding-top:3px;border-top:1px dashed #3a2f1d;">'+esc(rec.summary)+'</div>'):'')+'</div>';
}
var _dgDoneCnt=(_a1?1:0)+(_a2?1:0)+(_a3?1:0);
var dBody='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH
+'<div class="eld-dg-hero"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:5px;"><strong style="color:#ffe4a0;font-size:11.5px;">🗝️ '+esc(_dgObj.n)+'</strong><span style="font-size:9.5px;color:#9be0a8;background:rgba(16,36,24,.78);border:1px solid #3c7349;border-radius:2px;padding:1px 6px;">检定 +'+_dgBonus+'%'+(_hasDouble?' · 🎲双骰':'')+'</span></div>'
+'<select class="eld-cf-inp" id="cf-dg-sel" style="margin-bottom:5px;">'+DUNGEON_PRESETS.map(function(dp){return '<option value="'+dp.id+'"'+(dp.id===_dgObj.id?' selected':'')+'>'+esc(dp.n)+' · '+esc(dp.env)+'</option>';}).join('')+'</select>'
+'<div style="display:flex;gap:8px;flex-wrap:wrap;font-size:9.5px;color:#e6d4ad;">'
+'<label><input type="checkbox" id="cf-dg-light"'+(state.dgLight?' checked':'')+'> 🔦 照明/夜视(+10%)</label>'
+'<label><input type="checkbox" id="cf-dg-scout"'+(state.dgScout?' checked':'')+'> 🗡️ 前出探路(+10%)</label>'
+'<span style="color:#d4b882;margin-left:auto;">本周三幕进度 <b>'+_dgDoneCnt+'/3</b></span></div>'
+'<div class="eld-dg-steps">'
+'<div class="eld-dg-st'+(_a1?' done':'')+'"'+(_a1?' title="第一幕已锁骰"':' data-dg-roll="1" title="点击快捷锁骰检定第一幕"')+'>'+(_a1?'✓ ':'① ')+'外围侦察</div>'
+'<div class="eld-dg-st'+(_a2?' done':'')+'"'+(_a2?' title="第二幕已锁骰"':' data-dg-roll="2" title="点击快捷锁骰检定第二幕"')+'>'+(_a2?'✓ ':'② ')+'中层机关</div>'
+'<div class="eld-dg-st'+(_a3?' done':'')+'"'+(_a3?' title="第三幕已锁骰"':' data-dg-roll="3" title="点击快捷锁骰检定第三幕"')+'>'+(_a3?'✓ ':'③ ')+'底层宝箱</div>'
+'</div></div>'
+fmtActCard(1,'第一幕 · 外围警戒与侦察（决定 [BattleStart] 先手）','成功可获【先手：尝试偷袭】资格；暴露转为正面；无照明大失败反遭【遇袭】。',_a1)
+fmtActCard(2,'第二幕 · 中层机关与暗门破译','破译古代魔导陷阱或发掘隐藏密室，避免全队耗血并解锁密室补给。',_a2)
+fmtActCard(3,'第三幕 · 底层宝箱品阶与首领异动','按掷骰客观裁定底层宝箱成色（凡铁/精铸/魔导/史诗遗物）与首领惊动状态。',_a3)
+'<div class="eld-cf-box"><button type="button" class="eld-cf-btn" data-cf-act="dg-report"'+((_a1||_a2||_a3)?'':' disabled')+'>📜 生成遗迹三幕探索同步报告</button>'
+(state.report?'<div class="eld-cf-rep"><pre>'+esc(state.report)+'</pre><div class="eld-cf-acts"><button type="button" class="eld-cf-sbtn pri" data-cf-act="fill">📋 填入输入框</button><button type="button" class="eld-cf-sbtn" data-cf-act="send">⚡ 填入并发送</button><button type="button" class="eld-cf-sbtn" data-cf-act="cart-add" style="border-color:#c9a24a;color:#ffe680;">🧺 加入暂存单</button></div></div>':'')+'</div>';
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">🗝️ 艾尔德兰 · 遗迹三幕锁骰探索</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+dBody+_cartBarH+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>'):(dBody+_cartBarH))+'</div>');return;
}

if(state.tab==='voyage'){
var _vRt=VOYAGE_ROUTES.find(function(x){return x.id===state.voyRt;})||VOYAGE_ROUTES[0];
var _vWth=(String(st.时间||'').split(/\s*[·•]\s*/)[2]||'晴');
var _vBadW=/雷暴|暴雨|海雾|暴雪/.test(_vWth);
var _vHazRed=0,_vHazNms=[];
try{
if(typeof topWin.__eldCalcGarrisonBonus==='function'){
normAssetArr(st&&st.不动资产).map(parseAssetObj).forEach(function(ao){
if(!ao||(ao.kind!=='prt'&&ao.kind!=='sea'))return;
var gb=topWin.__eldCalcGarrisonBonus(ao.name,ao.kind,st,(loadWhData(ao.name)||{}).staff);
if(gb&&gb.hazRed>0){if(gb.hazRed>_vHazRed)_vHazRed=gb.hazRed;gb.names.forEach(function(n0){if(_vHazNms.indexOf(n0)===-1)_vHazNms.push(n0);});}
});
}
}catch(e){}
var _vEffRate=Math.max(15,Math.min(95,_vRt.rate+(_vBadW?15:0)-_vHazRed));
var _vDay=(String(st.时间||'').match(/\d+年\d+月\d+日/)||['412年11月10日'])[0];
var _vRec=loadVoyRoll(_vRt.id,state.voyLeg,_vDay);
var _vHasDb=(Array.isArray(st.专长)&&st.专长.some(function(x){return /命运双骰/.test(x);}));
var _vShips=normAssetArr(st&&st.不动资产).map(parseAssetObj).filter(function(x){return x&&x.kind==='sea';});
var _vShipTxt=_vShips.length?_vShips.map(function(sp){var se=getShipEffCan(sp);return sp.name+'(船体'+sp.hullHp+'/'+sp.hullMax+'·有效炮'+se.eff+'/'+se.tot+'·'+sp.cannonTier+')';}).join('；'):'未持有私船（雇乘商船）';
var _vCards=VOYAGE_ROUTES.map(function(r){
var _sel=(r.id===_vRt.id);
return '<div data-voy-pick="'+r.id+'" class="eld-voy-rcard'+(_sel?' sel':'')+'">'
+'<div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;"><strong style="color:#dff5ff;">⚓ '+esc(r.n)+'</strong><span style="color:'+(r.rate>=70?'#ff9a8b':r.rate>=60?'#ffd54f':'#9be0a8')+';font-weight:bold;">遭遇率 '+r.rate+'%｜'+esc(r.lv)+'</span></div>'
+'<div style="font-size:9.5px;color:#a5c4d8;margin-top:2px;">航线：'+esc(r.path)+'</div>'
+'<div style="font-size:9px;color:#83a4ba;margin-top:1px;">活跃海怪：'+esc(r.monsters.slice(0,3).join('、'))+'</div></div>';
}).join('');
var _vBarCol=_vEffRate>=70?'linear-gradient(90deg,#c94a38,#ff7b6b)':(_vEffRate>=50?'linear-gradient(90deg,#c98a2c,#ffd54f)':'linear-gradient(90deg,#2c8a66,#6ee0aa)');
var vBody='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH
+'<div class="eld-voy-hero">'
+'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px;"><strong style="font-size:11px;color:#b8ebff;">⛵ 东海与碎星海湾 · 远洋航线雷达</strong><span style="font-size:9.5px;color:#ffe680;">'+weatherIcon(_vWth)+' '+esc(_vWth)+(_vHasDb?' · 🎲双骰':'')+'</span></div>'
+'<div style="font-size:9.5px;color:#d6eef5;line-height:1.55;">• 座舰：<b>'+esc(_vShipTxt)+'</b><br>• 有效遭遇率：<b style="color:#ffe082;">'+_vEffRate+'%</b>'+(_vBadW?' <span style="color:#ff9a8b;">（恶劣海况 +15%）</span>':'')+(_vHazRed>0?(' <span style="color:#9be0a8;">（海务避险 -'+_vHazRed+'%）</span>'):'')+'</div>'
+'<div class="eld-voy-meter"><div class="eld-voy-mfill" style="width:'+_vEffRate+'%;background:'+_vBarCol+';"></div></div></div>'
+_vCards
+'<div class="eld-cf-box"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;flex-wrap:wrap;"><span style="font-size:10px;color:#ffe082;">航段序号（每半日~1日判定1次）：</span><div style="display:flex;gap:3px;">'+[1,2,3,4].map(function(lg){return '<button type="button" class="eld-cf-sbtn'+(state.voyLeg===lg?' pri':'')+'" data-voy-leg="'+lg+'" style="padding:2px 7px;font-size:9.5px;">第'+lg+'航段</button>';}).join('')+'</div></div>'
+(_vRec?('<div style="padding:6px 8px;background:#0e1b24;border:1px solid #3c7349;border-radius:3px;font-size:10px;color:#e3f5ff;margin-bottom:5px;"><b>🔒 本航段已锁骰（'+_vRec.roll+'/100 · '+(_vRec.hit?'触发遭遇':'风平浪静')+'）：</b><div style="margin-top:3px;line-height:1.5;">'+esc(_vRec.summary)+'</div></div>'):'<button type="button" class="eld-cf-btn" data-cf-act="voy-roll">🎲 摇骰判定本航段海上遭遇（锁骰防S/L）</button>')
+(_vRec?'<button type="button" class="eld-cf-btn" data-cf-act="voy-report" style="margin-top:4px;">📜 生成远洋遭遇同步报告（含海战/水下接口）</button>':'')
+(state.report?'<div class="eld-cf-rep"><pre>'+esc(state.report)+'</pre><div class="eld-cf-acts"><button type="button" class="eld-cf-sbtn pri" data-cf-act="fill">📋 填入输入框</button><button type="button" class="eld-cf-sbtn" data-cf-act="send">⚡ 填入并发送</button><button type="button" class="eld-cf-sbtn" data-cf-act="cart-add" style="border-color:#c9a24a;color:#ffe680;">🧺 加入暂存单</button></div></div>':'')+'</div>';
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">⛵ 艾尔德兰 · 远洋航海锁骰</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+vBody+_cartBarH+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>'):(vBody+_cartBarH))+'</div>');return;
}

if(state.tab==='church'){
  var _fm=topWin.__eldFaithMeta||{sects:{},thresh:[0,100,350,800,1600,3000],stipend:[0,0,15,35,70,120],calc:function(){return {sect:'无',lv:0,pts:0,rank:'未入教',meta:null,nextPts:100,stipend:0};}};
  var _fi=_fm.calc(st);
  var _wf=(st.财富&&typeof st.财富==='object')?st.财富:{};
  var _gAmt=Math.max(0,parseInt(_wf.金币||0,10)||0),_sAmt=Math.max(0,parseInt(_wf.银币||0,10)||0);
  var _shAmt=Math.max(0,parseInt(_wf.圣辉币||0,10)||0),_rdAmt=Math.max(0,parseInt(_wf.赤币||0,10)||0);
  var _locNow=String(st.所在地||'未知');
  var _inInferno=/炽渊|炼狱|灰烬|熔岩|赤曜|焦铜/.test(_locNow);
  var _disc=(_fi.lv>=2)?0.9:1;
  var _wkLock=topWin.__eldWeekLock;
  var _wkKey=(_wkLock&&_wkLock.getWeekId)?_wkLock.getWeekId(st.时间||''):'wk0';
  var _didMass=(_wkLock&&_wkLock.isClaimed)?_wkLock.isClaimed(_wkKey,'church','mass'):false;
  var _didAlms=(_wkLock&&_wkLock.isClaimed)?_wkLock.isClaimed(_wkKey,'church','alms'):false;
  var _didStip=(_wkLock&&_wkLock.isClaimed)?_wkLock.isClaimed(_wkKey,'church','stipend'):false;
  var _pct=(_fi.lv>=5)?100:(_fi.lv<0?0:Math.min(100,Math.round((_fi.pts/(_fi.nextPts||100))*100)));
  var _heroCol=(_fi.meta&&_fi.meta.bd)||'#c9a24a';

  var _chTop='<div class="eld-cf-box" style="border-color:'+_heroCol+';background:linear-gradient(135deg,rgba(32,26,14,.96),rgba(15,12,10,.98));">'
    +'<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">'
    +'<div style="font-size:13px;font-weight:bold;color:'+((_fi.meta&&_fi.meta.col)||'#f5e2ad')+';">'+(_fi.meta?_fi.meta.ic:'⛪')+' '+esc(_fi.sect==='无'?'尚未立誓入教（自由旅者）':(_fi.sect+' · '+_fi.rank))+' <span style="font-size:10px;padding:1px 6px;border-radius:2px;border:1px solid '+_heroCol+';background:rgba(0,0,0,.35);">奉献 Lv.'+_fi.lv+'</span></div>'
    +'<div style="font-size:10px;color:#d6c69c;">奉献值：<b>'+_fi.pts+'</b>'+(_fi.nextPts?(' / '+_fi.nextPts+'（下一阶）'):'（尘世满阶）')+'</div></div>'
    +'<div style="height:6px;background:rgba(255,255,255,.08);border-radius:2px;overflow:hidden;margin-bottom:8px;"><div style="height:100%;width:'+_pct+'%;background:linear-gradient(90deg,#a67c2e,'+_heroCol+',#fff0b8);"></div></div>'
    +'<div style="display:flex;flex-wrap:wrap;gap:6px;font-size:10.5px;">'
    +'<span style="padding:2px 7px;border-radius:2px;background:#1c170f;border:1px solid #6b5836;color:#f2d88f;">🪙 世俗财富：<b>'+_gAmt+'金 '+_sAmt+'银</b></span>'
    +'<span style="padding:2px 7px;border-radius:2px;background:#241e10;border:1px solid #d4af37;color:#fff2cc;">✝️ 圣辉币：<b>'+_shAmt+'</b> <small style="opacity:.78;">(1=2金)</small></span>'
    +'<span style="padding:2px 7px;border-radius:2px;background:#2a0e14;border:1px solid #d9465a;color:#ffc4cc;">🔥 炼狱赤币：<b>'+_rdAmt+'</b> <small style="opacity:.78;">(官方1=1金 · 暗市10%费)</small></span>'
    +'</div></div>';

  var _chTabs='<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">'
    +[['devotion','✝️ 信仰晋阶与教务'],['hunt','⚔️ 异端狩猎榜'],['shop','⚖️ 教廷内府与三币换汇'],['council','👑 枢机议会与帝国方略']].map(function(tb){
      var act=(state.chSub===tb[0]);
      return '<button type="button" class="eld-cf-sbtn" data-ch-sub="'+tb[0]+'" style="border-color:'+(act?'#e6c065':'#4a3d26')+';background:'+(act?'#2b2112':'#14100b')+';color:'+(act?'#fff0c2':'#b8a57a')+';font-weight:'+(act?'bold':'normal')+';">'+tb[1]+'</button>';
    }).join('')+'</div>';

  var _chBody='';
  if(state.chSub==='devotion'){
    if(_fi.lv<0){
      _chBody+='<div class="eld-cf-box" style="border-color:#d94050;background:rgba(56,12,18,.85);"><div style="color:#ffccd2;font-weight:bold;font-size:11.5px;margin-bottom:4px;">☠️ 当前处于【绝罚/叛道状态 (Lv.-1)】</div><div style="font-size:10px;color:#f0b8be;margin-bottom:6px;">教廷内府与圣辉币已冻结，人族城邦卫队将对你严格盘查。可前往大圣堂/圣坛苦修赎罪并捐献赎罪金恢复信徒身份。</div><button type="button" class="eld-cf-sbtn" data-cf-act="ch-act" data-ch-op="atone" style="border-color:#ff7888;color:#ffe0e5;">🕯️ 赴圣坛苦修赎罪（耗 80 金 ➔ 重置 Lv.0）</button></div>';
    }
    if(_fi.sect==='无'){
      _chBody+='<div class="eld-cf-box"><div style="font-size:11px;font-weight:bold;color:#f2d88f;margin-bottom:5px;">🕊️ 择定信仰宗派（开启 CK3 式独立奉献等级权力轨道）</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:6px;">'
        +[['白荆棘正教','✝️ 圣辉帝国国教 · 教廷内府与帝国方略核心'],['太古龙裔古誓','🐉 极北龙庭古誓 · 龙族与龙骑士专属圣阶'],['暗夜绯月秘仪','🌙 血族/魔境秘仪 · 永夜血月议席与暗影圣物'],['赤曜血典信徒','🔥 炽渊炼狱律典 · 赤曜王庭铁血法阶']].map(function(sc){
          return '<button type="button" class="eld-cf-sbtn" data-cf-act="ch-oath" data-ch-sect="'+sc[0]+'" style="text-align:left;padding:7px 8px;line-height:1.45;"><b>'+sc[0]+'</b><br><span style="font-size:9.5px;opacity:.82;">'+sc[1]+'</span></button>';
        }).join('')+'</div></div>';
    }else{
      _chBody+='<div class="eld-cf-box"><div style="font-size:11px;font-weight:bold;color:#f2d88f;margin-bottom:6px;">🕯️ 本周宗教事务（接入周防重刷锁 · 攒奉献值与圣辉币）</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">'
        +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-act" data-ch-op="mass"'+(_didMass?' disabled style="opacity:.45;"':' style="border-color:#d4af37;color:#fff0c2;"')+'>'+(_didMass?'✅ 本周已完成弥撒祈福':'⛪ 参与圣光弥撒/圣坛祈祷（+35奉献 · +8圣辉币 · 满MP）')+'</button>'
        +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-act" data-ch-op="alms"'+(_didAlms?' disabled style="opacity:.45;"':' style="border-color:#68b890;color:#d2ffe8;"')+'>'+(_didAlms?'✅ 本周已完成义诊赈济':'🕊️ 施疗院义诊 / 护教巡行（+45奉献 · +10圣辉币）')+'</button>'
        +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-act" data-ch-op="donate25" style="border-color:#c9a24a;color:#f5e2ad;">💰 圣坛布施 25金（+30奉献 · +8圣辉币）</button>'
        +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-act" data-ch-op="donate100" style="border-color:#e6b84c;color:#fff2cc;">💎 盛大奉献 100金（+125奉献 · +35圣辉币）</button>'
        +(_fi.lv>=2?('<button type="button" class="eld-cf-sbtn" data-cf-act="ch-act" data-ch-op="stipend"'+(_didStip?' disabled style="opacity:.45;"':' style="border-color:#f0cf78;background:#2a2110;color:#fff3c4;"')+'>'+(_didStip?'✅ 本周教廷补贴已领':'👑 领取本周教廷补贴（+'+_fi.stipend+' 圣辉币）')+'</button>'):'<span style="font-size:10px;color:#9c8a63;align-self:center;">（Lv.2 圣约执事起每周可领圣辉币补贴）</span>')
        +'</div>'
        +'<div style="font-size:9.5px;color:#a89878;">如需改宗换派：<select id="cf-ch-resect" style="width:auto;display:inline-block;padding:2px 6px;font-size:10px;background:#120f0a;color:#e3d6ae;border:1px solid #4a3d26;">'
        +['白荆棘正教','太古龙裔古誓','暗夜绯月秘仪','赤曜血典信徒'].filter(function(x){return x!==_fi.sect;}).map(function(x){return '<option value="'+x+'">'+x+'</option>';}).join('')
        +'</select> <button type="button" class="eld-cf-sbtn" data-cf-act="ch-resect" style="padding:2px 7px;font-size:9.5px;">改宗立誓（奉献值折半）</button></div></div>';
    }
    var _tierPerks=[
      [0,'0','参与弥撒祈福、施疗院义诊、圣坛布施与三币换汇'],
      [1,'100','解锁教廷内府初级圣物补给；领地建教堂民心额外 +5'],
      [2,'350','教廷内府 9 折＋解锁【精铸】圣职专武；周领 15 圣辉币；轻罪免审 1 次'],
      [3,'800','教廷议会提案权＋解锁【魔导】圣殿神装与驱魔骑士半价雇佣；周领 35 圣辉币'],
      [4,'1600','枢机圣议长（与奥菲莉亚/薇薇安平坐论政）＋【史诗】镇库神兵＋颁布【绝罚令】；周领 70 圣辉币'],
      [5,'3000','尘世圣范·活圣者＋神圣催化剂秘宝＋【停战敕令/圣战远征】左右帝国格局；全领地民心锁≥85；周领 120 圣辉币']
    ];
    _chBody+='<div class="eld-cf-box"><div style="font-size:11px;font-weight:bold;color:#f2d88f;margin-bottom:5px;">📜 CK3 奉献等级特权阶梯</div>'
      +_tierPerks.map(function(tp){
        var reach=(_fi.lv>=tp[0]),cur=(_fi.lv===tp[0]);
        var tNm=(_fi.meta&&_fi.meta.tiers&&_fi.meta.tiers[String(tp[0])])||('Lv.'+tp[0]);
        return '<div style="display:flex;gap:6px;align-items:baseline;padding:3px 6px;margin-bottom:3px;border-radius:2px;font-size:10px;border-left:3px solid '+(cur?'#ffe082':(reach?'#5aa878':'#3d3421'))+';background:'+(cur?'rgba(62,48,20,.65)':'rgba(18,15,11,.65)')+';color:'+(reach?'#f0e2be':'#8c7d60')+';">'
          +'<b style="min-width:112px;">Lv.'+tp[0]+' '+esc(tNm)+'</b><span style="min-width:46px;opacity:.78;">≥'+tp[1]+'</span><span>'+tp[2]+'</span></div>';
      }).join('')+'</div>';
  }else if(state.chSub==='hunt'){
    _chBody+='<div class="eld-cf-box" style="border-color:#c95e52;background:linear-gradient(135deg,rgba(42,16,14,.94),rgba(16,11,10,.98));">'
      +'<div style="font-size:11.5px;font-weight:bold;color:#ffb4a8;margin-bottom:4px;">⚔️ 审判庭 · 异端狩猎榜（高奉献值直冲阶梯 · 悬赏重犯缉捕）</div>'
      +'<div style="font-size:9.5px;color:#dfd0a8;line-height:1.55;">由白荆棘教廷审判庭（薇薇安）颁布的高危异端通缉令。执行狩猎交割证物或生擒活口押交圣都，可一次性斩获极高 <b>/信仰/奉献值</b> 与大量 <b>✝️ 圣辉币</b>；若觉卷宗另有蹊跷，亦可自行暗访查证。</div></div>'
      +'<div class="eld-cf-box" style="border-color:#e6c065;background:linear-gradient(135deg,rgba(32,26,18,.95),rgba(14,16,24,.97));">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">'
      +'<span style="font-size:11.5px;font-weight:bold;color:#ffe699;">🏆 顶格通缉 · 「白翼叛徒」含光（Lv.22 · 战士[灵巧轻刃]）</span>'
      +'<span style="font-size:9.5px;padding:1px 6px;border-radius:2px;border:1px solid #d9534f;background:#331214;color:#ffb4a8;">极高奉献 · 击杀+320 / 生擒+450</span></div>'
      +'<div style="font-size:9.5px;color:#d6e4f2;line-height:1.55;margin-bottom:6px;">'
      +'• <b>目标卷宗</b>：前【审判之手】外勤剑士，浅金长发、琥珀眼眸、身着雪白细棉方领白蕾丝长裙与浅冰蓝腰带、颈悬极光冰晶吊坠。<br>'
      +'• <b>通缉缘由</b>：据北境急报，此女于雪原清剿行动中临阵叛变、疑设伏勾结异类致同僚支援小队全员覆灭，更公然通敌投靠极北霜雪古龙、私携审判庭秘物与同僚银徽叛逃入龙域禁地，现踞守极北 <b>【霜花暖穹】</b> 拒不受审。教廷裁定其为十恶不赦的叛教重犯「白翼叛徒」，无论格杀或生擒押审均予顶格重赏。<br>'
      +'• <b>悬赏回报</b>：⚔️ 击杀带回证物 <b>+320 奉献值 · +60 圣辉币 · +150 金 · 人族声望+25</b>（龙族-35）；⛓️ 战中留手生擒押交审判庭 <b>+450 奉献值 · +85 圣辉币 · +200 金 · 人族声望+30</b>（龙族-40·白龙反扑）。</div>'
      +'<div style="display:flex;flex-wrap:wrap;gap:5px;">'
      +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-hunt" data-hunt-op="hg_kill" style="border-color:#d9534f;color:#ffb8b0;">⚔️ 接令追猎击杀（+320奉献 · +60圣辉币）</button>'
      +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-hunt" data-hunt-op="hg_cap" style="border-color:#e6b84c;background:#2e220d;color:#fff2c2;font-weight:bold;">⛓️ 留手生擒押审（+450奉献 · +85圣辉币）</button>'
      +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-hunt" data-hunt-op="hg_save" style="border-color:#6ec9f5;color:#d6f2ff;">🕊️ 私下暗访 · 查明北境隐情</button>'
      +'</div></div>'
      +'<div class="eld-cf-box" style="border-color:#7d559e;">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">'
      +'<span style="font-size:11px;font-weight:bold;color:#e0c2ff;">🕯️ 重点通缉 · 永黯虚空圣会双首领（克洛维斯 / 维斯塔）</span>'
      +'<span style="font-size:9.5px;color:#ffe082;">+260 奉献值 · +45 圣辉币 · +120 金</span></div>'
      +'<div style="font-size:9.5px;color:#cbb98f;line-height:1.5;margin-bottom:5px;">常驻中环废弃【晦日修道院】与圣都下城地下忏悔室，白荆棘教廷头号叛教邪教魁首。</div>'
      +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-hunt" data-hunt-op="clovis" style="border-color:#9e6be8;color:#ebd6ff;">⚔️ 接领晦日修道院清剿令</button></div>'
      +'<div class="eld-cf-box" style="border-color:#8a4334;">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">'
      +'<span style="font-size:11px;font-weight:bold;color:#ffb8a1;">🩸 净城狩猎 · 猩红渴肉圣龛 / 残星教团暗探</span>'
      +'<span style="font-size:9.5px;color:#ffe082;">+150 奉献值 · +25 圣辉币 · +80 金</span></div>'
      +'<div style="font-size:9.5px;color:#cbb98f;line-height:1.5;margin-bottom:5px;">协同审判庭净城小队（薇薇安/诺拉）清剿圣都暗渠邪教密坛与流窜的残星执事。</div>'
      +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-hunt" data-hunt-op="cult" style="border-color:#c95e52;color:#ffd0ca;">⚔️ 接领净城异端清剿令</button></div>';
  }else if(state.chSub==='shop'){
    var _amt=Math.max(1,parseInt(state.chExAmt||10,10)||10);
    _chBody+='<div class="eld-cf-box" style="border-color:#c9a24a;"><div style="font-size:11px;font-weight:bold;color:#ffe299;margin-bottom:5px;">💱 三币透明换汇柜台（独立分账 · 严禁把赤币混记为金币！）</div>'
      +'<div style="font-size:10px;color:#d6c69c;margin-bottom:6px;line-height:1.55;">• <b>✝️ 圣辉币</b>：教廷司库基准 <b>1 圣辉币 = 2 金币</b>（捐换 <code>2.5金➔1圣辉币+2奉献</code>；折现 <code>1圣辉币➔2金</code>）。<br>• <b>🔥 炼狱赤币</b>：灰烬钱庄官方平价 <b>1 赤币 = 1 金币</b>；表界血契暗市跨界换汇收 <b>10% 跨界手续费</b>（当前位置：<b>'+esc(_locNow)+'</b>'+(_inInferno?' · 可享炼狱官方1:1平价':' · 表界走暗市10%跨界费')+'）。</div>'
      +'<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;"><span style="font-size:10.5px;color:#e3d6ae;">兑换基数：</span>'
      +'<input id="cf-ch-amt" type="number" min="1" max="9999" value="'+_amt+'" style="width:76px;padding:3px 6px;font-size:11px;background:#110e09;border:1px solid #5c4b2e;color:#f5e2ad;border-radius:2px;">'
      +[10,50,100].map(function(n){return '<button type="button" class="eld-cf-sbtn" data-cf-act="ch-setamt" data-amt="'+n+'" style="padding:2px 7px;font-size:10px;">'+n+'</button>';}).join('')+'</div>'
      +'<div style="display:flex;flex-wrap:wrap;gap:5px;">'
      +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-ex" data-ex-op="g2sh" style="border-color:#d4af37;color:#fff2cc;">🪙→✝️ 捐换圣辉币（'+Math.ceil(_amt*2.5)+'金 ➔ '+_amt+'圣辉币 +'+(_amt*2)+'奉献）</button>'
      +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-ex" data-ex-op="sh2g" style="border-color:#c9a24a;color:#f5e2ad;">✝️→🪙 司库折现金币（'+_amt+'圣辉币 ➔ '+(_amt*2)+'金）</button>'
      +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-ex" data-ex-op="r2g_off" style="border-color:#e05a6a;color:#ffd0d6;">🔥→🪙 灰烬钱庄平价（'+_amt+'赤币 ➔ '+_amt+'金）</button>'
      +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-ex" data-ex-op="g2r_off" style="border-color:#e05a6a;color:#ffd0d6;">🪙→🔥 灰烬钱庄平价（'+_amt+'金 ➔ '+_amt+'赤币）</button>'
      +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-ex" data-ex-op="r2g_bm" style="border-color:#9e4a7a;color:#f5d0e8;">🌒 表界暗市卖赤币（'+_amt+'赤币 ➔ '+Math.max(1,Math.floor(_amt*0.9))+'金 · 扣10%费）</button>'
      +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-ex" data-ex-op="g2r_bm" style="border-color:#9e4a7a;color:#f5d0e8;">🌒 表界暗市买赤币（'+Math.ceil(_amt*1.1)+'金 ➔ '+_amt+'赤币 · 含10%费）</button>'
      +'</div></div>';

    var _chGoods=[
      {id:'hw',lv:0,cost:6,nm:'祝圣驱魔圣水×3',tag:'消耗品',desc:'教廷大圣堂祝圣，对魔族/血族/亡灵破防并净化中低阶暗影诅咒'},
      {id:'oil',lv:1,cost:12,nm:'晨曦白百合急救圣油×2',tag:'消耗品',desc:'迅速抚平重伤、清除剧毒并回复 50% 生命与魔力'},
      {id:'tome',lv:2,cost:38,nm:'【精铸】白百合祈礼法典（圣祝）',tag:'副手法器',desc:'圣职者/祭司副手极品：法疗 +12%、施法省蓝 10%'},
      {id:'shd',lv:2,cost:42,nm:'【精铸】银辉圣约鸢盾（坚壁）',tag:'副手盾牌',desc:'高耐久圣殿骑士盾：挡伤池 +20%、常驻暗影减伤 15%'},
      {id:'stf',lv:3,cost:95,nm:'【魔导】晨曦裁决圣杖（破魔·圣祝）',tag:'主手法杖',desc:'大圣堂魔导工坊秘铸，神圣/元素破魔威力暴涨'},
      {id:'arm',lv:3,cost:105,nm:'【魔导】白荆棘圣殿胸甲（坚壁·偏折）',tag:'重甲防具',desc:'物魔双防兼备，穿戴后免疫常规暗影侵蚀与恐惧'},
      {id:'ham',lv:4,cost:210,nm:'【史诗】圣火天罚战锤（破魔·震荡）',tag:'史诗重武',desc:'审判庭镇库神兵，对魔/血/邪龙具备毁灭性破甲晕眩'},
      {id:'rob',lv:4,cost:220,nm:'【史诗】星辉庇护大圣袍（魔导汲盾·以太自愈）',tag:'史诗法袍',desc:'枢机议长专属圣袍，施法生盾＋每回合自动回蓝回血'},
      {id:'cat',lv:5,cost:320,nm:'【史诗】白荆棘圣约圣遗匣（神圣附魔催化剂）',tag:'镇库秘宝',desc:'可于星辉附魔台 100% 赋予顶阶神圣铭文，亦为教廷极品信物'}
    ];
    _chBody+='<div class="eld-cf-box"><div style="font-size:11px;font-weight:bold;color:#fff0c2;margin-bottom:5px;">🏛️ 教廷内府圣职军需库'+(_fi.lv>=2?' <span style="color:#8be9b5;">（Lv.2+ 尊享 9 折）</span>':'')+'</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:6px;">'
      +_chGoods.map(function(g){
        var p=Math.max(1,Math.round(g.cost*_disc));
        var lock=(_fi.lv<g.lv||_fi.lv<0);
        var noCoin=(_shAmt<p);
        return '<div style="padding:7px 8px;border-radius:3px;border:1px solid '+(lock?'#3a3226':'#755f32')+';background:'+(lock?'rgba(18,15,12,.55)':'rgba(26,21,13,.88)')+';opacity:'+(lock?'.62':'1')+';">'
          +'<div style="display:flex;justify-content:space-between;gap:4px;font-size:10.5px;font-weight:bold;color:#f5e2ad;"><span>'+esc(g.nm)+'</span><span style="color:#ffe082;white-space:nowrap;">✝️ '+p+'</span></div>'
          +'<div style="font-size:9px;color:#b8a57a;margin:3px 0 5px;line-height:1.45;">['+g.tag+' · 需 Lv.'+g.lv+'] '+esc(g.desc)+'</div>'
          +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-buy" data-ch-gid="'+g.id+'"'+(lock?' disabled':'')+' style="width:100%;font-size:10px;border-color:'+(lock?'#444':(noCoin?'#8a4444':'#d4af37'))+';color:'+(lock?'#888':(noCoin?'#f0a8a8':'#fff2cc'))+';">'+(lock?('🔒 需奉献 Lv.'+g.lv):(noCoin?('✝️ 圣辉币不足（缺 '+(p-_shAmt)+'）'):'✝️ 兑换此圣物'))+'</button></div>';
      }).join('')+'</div></div>';
  }else{
    var _edicts=[
      {id:'tolerate',lv:3,pts:150,sh:40,nm:'《亚人归化宽容敕令》',eff:'缓和审判庭对归化亚人盘查，领地与商行合法公开招募亚人/精灵雇员；白百合派（赛西莉亚/芭芭拉）好感大涨'},
      {id:'tithe',lv:3,pts:150,sh:50,nm:'《全境什一税减免令》',eff:'减免帝国庄园与平民坊什一税负，名下全领地民心 +12、繁荣度 +8，人族声望大幅提升'},
      {id:'hosp',lv:3,pts:120,sh:35,nm:'《施疗院与慈幼所扩建案》',eff:'在圣都及各领地兴建白百合施疗院，后续每周额外获奉献值 +20 与全境民心稳步上扬'},
      {id:'crusade',lv:4,pts:200,sh:60,nm:'《白荆棘圣战动员令》',eff:'号召帝国骑士团与圣殿军联合清剿指定魔境据点或绝恶红颜，雇佣圣殿骑士享半价且全军附带【圣光破魔】'},
      {id:'truce',lv:4,pts:250,sh:80,nm:'《极北停战祈愿书》',eff:'以银辉旧约促成圣辉帝国与极北龙族信仰和谈，缓和人龙五重信仰死结，龙族声望 +25、北境边贸暴涨'},
      {id:'excomm',lv:4,pts:300,sh:100,nm:'《白荆棘绝罚令》',eff:'点名裁决任意敌对贵族领主、黑心商会或邪教反派，剥夺其合法庇护、冻结其帝国商路并挂全境通缉！'}
    ];
    _chBody+='<div class="eld-cf-box" style="border-color:#d4af37;"><div style="font-size:11px;font-weight:bold;color:#fff0c2;margin-bottom:4px;">👑 枢机议会与帝国宗教方略（Lv.3 可提案 · Lv.4+ 主导表决 · Lv.5 一言定鼎）</div>'
      +'<div style="font-size:10px;color:#cbb98f;margin-bottom:6px;">当前议会权柄：<b>'+(_fi.lv>=5?'🌟 尘世圣范（一言定鼎帝国方略）':(_fi.lv>=4?'👑 枢机圣议长（与奥菲莉亚/薇薇安平坐表决）':(_fi.lv>=3?'📜 白荆棘圣勋爵（拥有议会旁听与提案权）':'🔒 尚未进入议会（需提升至奉献 Lv.3 以上）')))+'</b></div>'
      +'<input id="cf-ch-target" type="text" placeholder="选填：指定方略作用对象/目标领地/被绝罚敌人（如：铁棘领、耶洗别、极北霜铁线）" value="'+esc(state.chTarget||'')+'" style="width:100%;box-sizing:border-box;margin-bottom:7px;padding:5px 8px;font-size:11px;background:#110e09;border:1px solid #5c4b2e;color:#f5e2ad;border-radius:2px;">'
      +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:6px;">'
      +_edicts.map(function(ed){
        var lock=(_fi.lv<ed.lv||_fi.lv<0);
        return '<div style="padding:7px 8px;border-radius:3px;border:1px solid '+(lock?'#3a3226':'#a68438')+';background:'+(lock?'rgba(18,15,12,.55)':'rgba(30,24,14,.9)')+';opacity:'+(lock?'.62':'1')+';">'
          +'<div style="font-size:11px;font-weight:bold;color:#ffe699;margin-bottom:3px;">'+ed.nm+' <span style="font-size:9px;color:#d6c69c;font-weight:normal;">(需 Lv.'+ed.lv+')</span></div>'
          +'<div style="font-size:9.5px;color:#cbb98f;line-height:1.45;margin-bottom:5px;">'+ed.eff+'</div>'
          +'<button type="button" class="eld-cf-sbtn" data-cf-act="ch-edict" data-ch-eid="'+ed.id+'"'+(lock?' disabled':'')+' style="width:100%;font-size:10px;border-color:'+(lock?'#444':'#e6c065')+';color:'+(lock?'#888':'#fff3c4')+';">'+(lock?('🔒 需奉献 Lv.'+ed.lv):('👑 发起方略（耗 '+ed.pts+'奉献 + '+ed.sh+'圣辉币）'))+'</button></div>';
      }).join('')+'</div></div>';
  }

  var _chRepH=state.report?('<div class="eld-cf-rep"><div class="eld-cf-reph"><span>📜 待提交教务/换汇/方略指令</span><span style="display:flex;gap:4px;"><button type="button" class="eld-cf-sbtn" data-cf-act="fill">📝 填入输入框</button><button type="button" class="eld-cf-sbtn" data-cf-act="send" style="border-color:#68b890;color:#d2ffe8;">🚀 直接发送</button></span></div><textarea class="eld-cf-repta" rows="7" readonly style="width:100%;box-sizing:border-box;margin-top:5px;padding:7px 9px;font-size:11px;line-height:1.55;background:#0e0b08;border:1px solid #5c4b2e;color:#f0e2be;border-radius:3px;font-family:inherit;resize:vertical;">'+esc(state.report)+'</textarea></div>'):'';
  var _churchBody='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH+_chTop+_chTabs+_chBody+_chRepH;
  _renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">⛪ 艾尔德兰 · 圣殿教务与信仰中枢</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+_churchBody+_cartBarH+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>'):(_churchBody+_cartBarH))+'</div>');
  return;
}

if(state.tab==='orphanage'){
  var _oRepH=(st.声望&&st.声望.人族!=null)?Number(st.声望.人族):0;
  var _oGold=(st.财富&&st.财富.金币!=null)?Number(st.财富.金币):0;
  var _oEst=Array.isArray(st.不动资产)?st.不动资产.filter(function(x){return x&&x!=='无';}):[];
  var _oKin=Array.isArray(st.亲眷)?st.亲眷.filter(function(x){return x&&x!=='无';}):[];
  var _oRace=String(st.种族||'纯血人族'),_oTitle=String(st.爵位||'无'),_oJob=String(st.职业||'未认证');
  var _isDarkRace=/魔族|血族|吸血鬼|魅魔|魔物|亡灵|骸骨|食尸鬼|炼狱|曜角|烬火|冥灯|菌灵|狱犬|暗影/.test(_oRace);
  var _hasPatron=/圣·|祭司|圣职|圣骑士/.test(_oJob)||/爵|领主|候爵|侯爵|公爵|伯爵|子爵|男爵|骑士|圣勋/.test(_oTitle)||_oRepH>=30;
  var _okRep=(_oRepH>=0),_okHome=(_oEst.length>=1),_okGold=(_oGold>=50),_okRace=(!_isDarkRace||_hasPatron);
  var _canAdopt=(_okRep&&_okHome&&_okGold&&_okRace);
  var _oGirls=[
    {id:'angelica',nm:'安洁莉卡',age:'18岁 · 纯血人族',tag:'🩸 表象文静 · 领养后重度病娇极度依赖',yan:true,desc:'三岁失孤入白百合院，100%清白身世。院内是乖巧安静的银白发白瓷少女；一旦被领养便将全部生存意义死死绑在你身上，敏感多疑、极度畏惧被抛弃，稍遭冷落或晚归便会自伤/淋雨/绝食渴求你 0 距离时刻贴身陪伴。'},
    {id:'lydia',nm:'莉迪亚',age:'18岁 · 纯血人族',tag:'⚔️ 骑士遗孤 · 倔强护主（战士/骑士苗子）',yan:false,desc:'北境战死下级骑士遗孤，100%清白身世。银灰高马尾、嘴硬心软，立誓学会握剑替收留自己的人守住宅邸与背后，被摸头夸奖时会瞬间红透耳尖。'},
    {id:'sophie',nm:'苏菲',age:'18岁 · 半精灵',tag:'✨ 观星孤女 · 静谧绘星（法师/书记苗子）',yan:false,desc:'林间精灵学者托孤，100%清白身世。茶发绿眸配微尖精灵耳，沉默温柔，爱在窗边手绘星图与抄录你的游历见闻，悄悄把安神茶与画卷放在枕边。'},
    {id:'hannah',nm:'汉娜',age:'18岁 · 纯血人族',tag:'🌿 草药厨娘 · 庄园暖阳（祭司/料理苗子）',yan:false,desc:'乡间采药人遗孤，100%清白身世。蜜糖双低丸子头与俏皮淡雀斑，最怕你在外饿肚子受伤，擅长把宅邸厨房与草药圃打理得温暖妥帖。'},
    {id:'ruby',nm:'露比',age:'18岁 · 垂耳兔裔',tag:'📚 害羞书虫 · 细心账房（商账/辅助苗子）',yan:false,desc:'合法归化兔裔商贩遗孤，100%清白身世。樱粉短发雪白垂耳架圆眼镜，初见胆小爱拿兔耳挡脸，领养后极其认真地帮你核对领地商铺账目与物资。'}
  ];
  var _oHeader='<div class="eld-cf-box" style="border-color:#c98fa3;background:linear-gradient(135deg,#1d1218,#14110e);">'
    +'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:5px;"><strong style="color:#ffd8e6;font-size:11.5px;">🕊️ 圣都下城 · 白百合慈幼院（孤儿院领养审核）</strong><span class="eld-cf-pill" style="border-color:#b87890;color:#ffe0ec;">已收养亲眷：'+_oKin.length+' 位</span></div>'
    +'<div style="font-size:9.5px;color:#d9c4cc;line-height:1.5;margin-bottom:6px;">院长「妈妈」<b>特蕾莎（34岁）</b>、知心大姐姐<b>格蕾丝（22岁）</b>与驻院修女<b>艾玛</b>共同守望此院；五位临届离院的 18 岁少女皆为 <b>100% 清白干净身世 · Lv.1 零起步培养</b>，领养后自动写入 <code>/亲眷</code> 并在状态栏「🏠 家族亲眷」追踪成长。</div>'
    +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:9.5px;margin-bottom:6px;">'
    +'<div class="eld-cf-pill'+(_okRep?' ok':'')+'" style="'+(_okRep?'':'border-color:#9e3c3c;color:#ffb4b4;')+'">'+(_okRep?'✅':'❌')+' 人族声望 ≥ 0（当前 '+_oRepH+'）</div>'
    +'<div class="eld-cf-pill'+(_okHome?' ok':'')+'" style="'+(_okHome?'':'border-color:#9e3c3c;color:#ffb4b4;')+'">'+(_okHome?'✅':'❌')+' 稳固居所/房产（当前 '+_oEst.length+' 处）</div>'
    +'<div class="eld-cf-pill'+(_okGold?' ok':'')+'" style="'+(_okGold?'':'border-color:#9e3c3c;color:#ffb4b4;')+'">'+(_okGold?'✅':'❌')+' 资产 ≥ 50G + 20G善款（当前 '+_oGold+'G）</div>'
    +'<div class="eld-cf-pill'+(_okRace?' ok':'')+'" style="'+(_okRace?'':'border-color:#c98a38;color:#ffdca3;')+'">'+(_okRace?'✅':'⚠️')+' 种族审核：'+esc(_oRace)+(_isDarkRace?(_hasPatron?'（已获特批资质）':'（需声望≥30/保荐/80G善捐特批）'):'（常规通过）')+'</div>'
    +'</div>'
    +'<div style="display:flex;gap:4px;flex-wrap:wrap;">'
    +'<button type="button" class="eld-cf-sbtn pri" data-cf-act="orp-visit" data-orp-who="院长特蕾莎" style="font-size:9.5px;padding:3.5px 7px;">🤍 拜访院长「妈妈」特蕾莎</button>'
    +'<button type="button" class="eld-cf-sbtn" data-cf-act="orp-visit" data-orp-who="大姐姐格蕾丝" style="font-size:9.5px;padding:3.5px 7px;">🧵 找知心大姐姐格蕾丝</button>'
    +'<button type="button" class="eld-cf-sbtn" data-cf-act="orp-donate" style="font-size:9.5px;padding:3.5px 7px;border-color:#5ca874;color:#c2f5d2;">🌾 捐20G冬粮善款（+人族声望）</button>'
    +'</div></div>';
  var _oListH=_oGirls.map(function(g){
    var _already=_oKin.some(function(k){return String(k).indexOf(g.nm)!==-1;});
    return '<div class="eld-orp-card'+(g.yan?' yan':'')+'">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;"><strong style="color:'+(g.yan?'#ffadc6':'#ffe4ad')+';font-size:11px;">'+(g.yan?'🥀 ':'🌷 ')+esc(g.nm)+' <span style="font-weight:normal;font-size:9px;color:#bda99c;">('+esc(g.age)+')</span></strong>'
      +'<span class="eld-cf-pill" style="font-size:8.5px;'+(g.yan?'border-color:#b8486c;color:#ffc4d6;':'')+'">'+(_already?'🏠 已接回家中':esc(g.tag))+'</span></div>'
      +'<div style="font-size:9.5px;color:#d8c8be;line-height:1.48;margin:4px 0 5px;">'+esc(g.desc)+'</div>'
      +'<div style="display:flex;gap:5px;flex-wrap:wrap;">'
      +'<button type="button" class="eld-cf-sbtn" data-cf-act="orp-chat" data-orp-id="'+g.id+'" style="font-size:9.5px;padding:3px 7px;">💬 院内探望相处</button>'
      +(_already
        ?'<button type="button" class="eld-cf-sbtn pri" data-cf-act="orp-care" data-orp-id="'+g.id+'" style="font-size:9.5px;padding:3px 7px;">🏠 回家陪伴培养</button>'
        :(_canAdopt
          ?'<button type="button" class="eld-cf-sbtn pri" data-cf-act="orp-adopt" data-orp-id="'+g.id+'" style="font-size:9.5px;padding:3px 7px;">📜 递交领养申请（20G安家善款）</button>'
          :(_okRep&&_okHome&&_okGold&&_isDarkRace&&!_hasPatron
            ?'<button type="button" class="eld-cf-sbtn" data-cf-act="orp-adopt-sp" data-orp-id="'+g.id+'" style="font-size:9.5px;padding:3px 7px;border-color:#d99a44;color:#ffe2a8;">🕯️ 申请特殊种族家访特批（80G善捐）</button>'
            :'<button type="button" class="eld-cf-sbtn" disabled style="font-size:9.5px;padding:3px 7px;opacity:.5;">🔒 未达领养审核门槛</button>')))
      +'</div></div>';
  }).join('');
  var _oRepBox=state.report?('<div class="eld-cf-rep"><div class="eld-cf-reph"><span>📜 待提交白百合孤儿院指令</span><span style="display:flex;gap:4px;"><button type="button" class="eld-cf-sbtn" data-cf-act="fill">📝 填入输入框</button><button type="button" class="eld-cf-sbtn" data-cf-act="send" style="border-color:#68b890;color:#d2ffe8;">🚀 直接发送</button></span></div><textarea class="eld-cf-repta" rows="7" readonly style="width:100%;box-sizing:border-box;margin-top:5px;padding:7px 9px;font-size:11px;line-height:1.55;background:#0e0b08;border:1px solid #5c4b2e;color:#f0e2be;border-radius:3px;font-family:inherit;resize:vertical;">'+esc(state.report)+'</textarea></div>'):'';
  var _orpBody='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH+_oHeader+_oListH+_oRepBox;
  _renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">🕊️ 圣都白百合孤儿院 · 领养与亲眷中枢</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+_orpBody+_cartBarH+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>'):(_orpBody+_cartBarH))+'</div>');
  return;
}

if(state.tab==='crisis'){
  var _CRISES=[
    {id:'dragon_war',ic:'🐉',nm:'龙穹铁幕 · 人龙二次圣战前夜',stage:'边境磨刀霍霍',desc:'圣辉帝国鹰派元老增兵北境霜脊哨所，极北红龙军团在冰原上空集结试飞，北境军资与药剂价格已涨 30%。',acts:[['⚔️ 投效帝国北境军','join_emp'],['🐉 驰援极北龙庭','join_drg'],['🕊️ 双边密使斡旋','mediate'],['💰 倒卖战时军资','profit']]},
    {id:'blood_tide',ic:'🦇',nm:'绯月潮汐 · 永夜黑帆南侵',stage:'西海戒严对峙',desc:'双绯月盈潮期间永夜暗幕南扩，百艘血族与魅魔黑帆冥舰骚扰潮风港至银锚湾航线，海防总署与血猎团紧急征召。',acts:[['⚓ 协防沿海与血猎团','def_sea'],['🦇 响应永夜血月征召','join_night'],['🕯️ 暗线高价走私物资','smuggle']]},
    {id:'inferno_rift',ic:'🔥',nm:'赤曜裂穹 · 地核炼狱灰烬裂隙',stage:'熔潮位面震荡',desc:'赤沙荒漠枯骨峡与边境火山带裂开灰烬裂隙，炭灰魔兽涌出表界，极品炼狱曜晶与黑曜残器亦随熔潮喷涌。',acts:[['🛡️ 协同驱魔团封印裂隙','seal_rift'],['💎 深入裂隙淘金夺宝','loot_rift'],['👑 借熔潮扩张炼狱势力','rule_rift']]},
    {id:'mirror_blockade',ic:'🪞',nm:'镜海封锁令 · 皇家舰队与维涅齐亚关税战',stage:'东海商路震荡',desc:'帝国皇家舰队在镜海外海强征 40% 惩罚性关税，维涅齐亚白镜总督议会断供反制，星藻琉璃与异域香料差价翻倍。',acts:[['⛵ 突破封锁护航走私','run_block'],['📜 纵横双边商战套利','arb_trade'],['⚔️ 领取私掠/缉私委任','privateer']]},
    {id:'holy_curia',ic:'⛪',nm:'白荆棘枢机暗变 · 圣都元老院与教廷倾轧',stage:'内城暗潮汹涌',desc:'圣辉皇宫、大圣堂与元老院围绕圣税、亚人归化法案与边境军权激烈博弈，各派正暗中重金拉拢新兴勋贵与强者。',acts:[['👑 介入宫廷/教廷站队','pick_curia'],['🕵️ 暗查黑幕倒卖密信','spy_curia'],['⚖️ 暗中庇护下城平民','guard_low']]}
  ];
  var _crsIntro='<div class="eld-cf-box" style="border-color:#c99846;background:linear-gradient(135deg,#1d160c,#12100d);">'
    +'<div style="font-weight:bold;color:#ffe494;font-size:11.5px;margin-bottom:3px;">🌍 艾尔德兰 · 洲际局势风向盘（0 Token · 100% 自由不按头）</div>'
    +'<div style="font-size:9.5px;color:#d6c6a2;line-height:1.5;">五大国度/位面级暗线随时间自主演进。你可以随时点选下方任意立场<b>切入史诗大事件</b>（站队参战、外交斡旋、大发战争财），也可以<b>完全无视、继续悠闲恋爱种田冒险</b>——本风向盘绝不强行绑架你的主线自由！</div></div>';
  var _crsList=_CRISES.map(function(c){
    return '<div class="eld-crs-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;"><strong style="color:#ffe28f;font-size:11px;">'+c.ic+' '+esc(c.nm)+'</strong><span class="eld-cf-pill" style="font-size:8.5px;border-color:#b86b3a;color:#ffc99e;">🔥 '+esc(c.stage)+'</span></div>'
      +'<div style="font-size:9.5px;color:#d6c8ad;line-height:1.48;margin:4px 0 6px;">'+esc(c.desc)+'</div>'
      +'<div style="display:flex;gap:4px;flex-wrap:wrap;">'+c.acts.map(function(a){return '<button type="button" class="eld-cf-sbtn" data-cf-act="crs-pick" data-crs-id="'+c.id+'" data-crs-op="'+a[1]+'" data-crs-lbl="'+esc(a[0])+'" style="font-size:9.5px;padding:3px 7px;">'+esc(a[0])+'</button>';}).join('')
      +'<button type="button" class="eld-cf-sbtn" data-cf-act="crs-news" data-crs-id="'+c.id+'" style="font-size:9.5px;padding:3px 7px;border-color:#5a6e7d;color:#bfe0f5;">📰 仅打听战报</button>'
      +'</div></div>';
  }).join('');
  var _crsRepH=state.report?('<div class="eld-cf-rep"><div class="eld-cf-reph"><span>📜 待提交洲际局势行动指令</span><span style="display:flex;gap:4px;"><button type="button" class="eld-cf-sbtn" data-cf-act="fill">📝 填入输入框</button><button type="button" class="eld-cf-sbtn" data-cf-act="send" style="border-color:#68b890;color:#d2ffe8;">🚀 直接发送</button></span></div><textarea class="eld-cf-repta" rows="7" readonly style="width:100%;box-sizing:border-box;margin-top:5px;padding:7px 9px;font-size:11px;line-height:1.55;background:#0e0b08;border:1px solid #5c4b2e;color:#f0e2be;border-radius:3px;font-family:inherit;resize:vertical;">'+esc(state.report)+'</textarea></div>'):'';
  var _crsBody='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH+_crsIntro+_crsList+_crsRepH;
  _renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">🌍 洲际局势风向盘 · 国度级大事件</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+_crsBody+_cartBarH+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>'):(_crsBody+_cartBarH))+'</div>');
  return;
}

if(state.tab==='warden'){
var _wTitle=String(st.爵位||'无'),_wBagTxt=(Array.isArray(st.随身物品)?st.随身物品.join(' '):'');
var _isCoWarden=/联席典狱长|执刑典狱长|典狱长/.test(_wTitle);
var _isHunterOff=/缉捕巡察官/.test(_wTitle);
var _isJrOff=/铁棘见习刑官|刑官/.test(_wTitle);
var _hasWBadge=/铁棘黑铁缉捕令/.test(_wBagTxt)||_isCoWarden||_isHunterOff||_isJrOff;
var _wRoleLbl=_isCoWarden?'👑 铁棘塔联席典狱长（与卡珊德拉侯爵双长共治 · 管制/外缉全权）':(_isHunterOff?'⚔️ 帝国缉捕巡察官（持黑铁缉捕令 · 全境捕逃＋10名黑甲狱卒）':(_isJrOff?'🛡️ 铁棘见习刑官（2F牢区巡监＋押解）':'📜 赏金协捕义士（可协办缉拿立功，赴铁棘塔或检控司即可转正授官）'));
var _inmates=loadPrisonInmates();
var _wDone=loadWardenDone(_inmates);
var _openBounties=WARDEN_BOUNTIES.filter(function(b){return !_wDone[b.id];}).length;
if(!state.wSelInmate&&_inmates.length)state.wSelInmate=_inmates[0].id;
var _curIn=_inmates.find(function(x){return x.id===state.wSelInmate;})||_inmates[0]||null;
var _wTabs='<div style="display:flex;gap:5px;margin-bottom:6px;">'
+'<button type="button" class="eld-cf-sbtn'+(state.wSub==='hunt'?' pri':'')+'" data-cf-wsub="hunt" style="flex:1;">🏹 全境通缉缉捕榜 ('+_openBounties+'/'+WARDEN_BOUNTIES.length+')</button>'
+'<button type="button" class="eld-cf-sbtn'+(state.wSub==='cell'?' pri':'')+'" data-cf-wsub="cell" style="flex:1;">⛓️ 铁棘塔在押管教 ('+_inmates.length+')</button>'
+'</div>';
var _wInner='';
if(state.wSub==='hunt'){
var _sortedBounties=WARDEN_BOUNTIES.slice().sort(function(a,b){return (_wDone[a.id]?1:0)-(_wDone[b.id]?1:0);});
_wInner='<div style="font-size:9.5px;color:#d8c4a0;margin-bottom:5px;line-height:1.5;">💡 <b>缉捕铁律</b>：领令出塔追踪目标，战中开启【🪢留手】或【⛓️制服俘虏】生擒押回铁棘塔，赏金与官职功勋 <b>+40%</b>！（已押解入狱或击杀结案的通缉犯将自动销案锁定，不可重复领赏）</div>'
+_sortedBounties.map(function(b){
var _dn=_wDone[b.id]||null;
if(_dn){
  var _isKill=(_dn.status==='killed');
  var _hasInm=_inmates.some(function(im){return im&&(im.bountyId===b.id||_wdCoreNm(im.nm)===_wdCoreNm(b.nm));});
  return '<div class="eld-wd-card" style="opacity:.68;border-color:#3a5240;background:#101511;">'
  +'<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;"><strong style="color:#9be0a8;font-size:10.5px;">✅ '+esc(b.nm)+'</strong><span class="eld-cf-pill ok">'+(_isKill?'已击杀结案':'已押解入狱')+' · Lv.'+b.lv+'</span></div>'
  +'<div style="font-size:9.5px;color:#9eb2a1;margin-top:3px;line-height:1.45;">⚖️ 罪状：'+esc(b.crime)+'<br>📜 状态：<b>'+(_isKill?'已核验击杀证物并结案领赏':'已生擒押入铁棘塔在押名册并签押归档')+'</b>（悬赏已结清，不可重复领取）</div>'
  +'<div class="eld-wd-acts"><span class="eld-cf-pill ok" style="padding:3px 7px;">🔒 悬赏已结案</span>'+(_hasInm?'<button type="button" class="eld-cf-sbtn" data-cf-act="wd-goto-inmate" data-wb-id="'+b.id+'">⛓️ 前往在押管教查看</button>':'')+'</div></div>';
}
return '<div class="eld-wd-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:4px;"><strong style="color:#ffe082;font-size:10.5px;">🎯 '+esc(b.nm)+'</strong><span class="eld-cf-pill" style="border-color:#b85a4a;color:#ffb4a8;">'+esc(b.tier)+' · Lv.'+b.lv+'</span></div>'
+'<div style="font-size:9.5px;color:#c9b998;margin-top:3px;line-height:1.45;">📍 出没：'+esc(b.loc)+'<br>⚖️ 罪状：'+esc(b.crime)+'<br>💰 悬赏：<b>'+b.gold+' 金</b>（生擒 '+Math.round(b.gold*1.4)+' 金）｜'+esc(b.merit)+'</div>'
+'<div style="font-size:9px;color:#9cc2d9;margin-top:2px;">'+esc(b.note)+'</div>'
+'<div class="eld-wd-acts"><button type="button" class="eld-cf-sbtn pri" data-cf-act="wd-hunt" data-wb-id="'+b.id+'">⚔️ 领黑铁缉捕令出塔追捕</button><button type="button" class="eld-cf-sbtn" data-cf-act="wd-book-bounty" data-wb-id="'+b.id+'">⛓️ 已生擒 · 押解入狱归案</button><button type="button" class="eld-cf-sbtn" data-cf-act="wd-kill-bounty" data-wb-id="'+b.id+'" style="border-color:#8a5248;color:#f0c4bc;">🗡️ 已击杀 · 交证结案</button></div></div>';
}).join('')
+'<div class="eld-cf-box" style="margin-top:6px;border-color:#8a624a;"><div style="font-size:10px;font-weight:bold;color:#ffd599;margin-bottom:4px;">⛓️ 押解任意已擒罪犯入铁棘塔（录入在押名册）</div>'
+'<div style="display:grid;grid-template-columns:1fr 1.3fr;gap:4px;margin-bottom:4px;"><input id="cf-wd-newnm" class="eld-cf-inp" placeholder="罪犯姓名(如:疤脸匪首)" value="'+esc(state.wNewNm||'')+'" style="margin:0;"><input id="cf-wd-newcr" class="eld-cf-inp" placeholder="罪名/抓获地点" value="'+esc(state.wNewCrime||'')+'" style="margin:0;"></div>'
+'<button type="button" class="eld-cf-sbtn pri" data-cf-act="wd-book-custom">📥 登记入狱并生成押解结算</button></div>';
}else{
_wInner='<div style="display:flex;flex-direction:column;gap:4px;margin-bottom:6px;">'+_inmates.map(function(im){
var isS=(_curIn&&_curIn.id===im.id);
return '<div class="eld-wd-card'+(isS?' sel':'')+'" data-cf-winm="'+esc(im.id)+'" style="cursor:pointer;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;"><strong style="color:'+(isS?'#ffe680':'#e6d8b8')+';font-size:10.5px;">⛓️ '+esc(im.nm)+'</strong><span style="font-size:9px;color:#a8c8dc;">'+esc(im.cell)+' · Lv.'+im.lv+'</span></div>'
+'<div style="font-size:9.5px;color:#bfa98a;margin-top:2px;">罪状：'+esc(im.crime)+'｜当前态度：<b>'+esc(im.mood)+'</b></div>'
+(im.hint?'<div style="font-size:8.5px;color:#8eb5cf;margin-top:2px;">💡 '+esc(im.hint)+'</div>':'')
+'</div>';
}).join('')+'</div>'
+(_curIn?('<div class="eld-cf-box" style="border-color:#9e545c;background:#1a0f12;">'
+'<div style="font-size:10.5px;font-weight:bold;color:#ffccd2;margin-bottom:4px;">⚖️ 执刑管教台 · 当前对象：'+esc(_curIn.nm)+'（'+esc(_curIn.cell)+'）</div>'
+'<input id="cf-wd-note" class="eld-cf-inp" placeholder="补充执刑/审讯/处置细节（选填，如：先问瓦伦城外暗桩再关水牢）" value="'+esc(state.wNote||'')+'" style="margin-bottom:5px;">'
+'<div class="eld-wd-acts">'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="wd-exec" data-wd-op="punish" style="border-color:#c95050;color:#ffc4c4;">⛓️ 严刑管教 / 水牢禁闭 / 苦役</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="wd-exec" data-wd-op="interrogate" style="border-color:#d49a4a;color:#ffe4a8;">🕯️ 提审逼供（挖线索/赃款）</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="wd-exec" data-wd-op="pardon" style="border-color:#5ca86c;color:#c9f7d4;">📜 核卷平反 / 减刑特赦</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="wd-exec" data-wd-op="recruit" style="border-color:#72a4cc;color:#cfeaff;">🗡️ 死囚甄别收编为线人/私兵</button>'
+'<button type="button" class="eld-cf-sbtn pri" data-cf-act="wd-exec" data-wd-op="cassandra">🍮 赴顶层狱长厅向卡珊德拉核卷</button>'
+'</div></div>'):'');
}
var _wRepH=state.report?('<div class="eld-cf-rep" style="margin-top:6px;"><pre>'+esc(state.report)+'</pre><div class="eld-cf-acts"><button type="button" class="eld-cf-sbtn pri" data-cf-act="fill">📋 填入输入框</button><button type="button" class="eld-cf-sbtn" data-cf-act="send">⚡ 填入并发送</button><button type="button" class="eld-cf-sbtn" data-cf-act="cart-add" style="border-color:#c9a24a;color:#ffe680;">🧺 加入暂存单</button></div></div>'):'';
var wardenBody='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH
+'<div class="eld-wd-hero">'
+'<div style="font-size:11.5px;font-weight:bold;color:#ffdede;margin-bottom:3px;">⚖️ 圣辉帝国 · 铁棘塔典狱署（双典狱长共治中枢）</div>'
+'<div style="font-size:9.5px;color:#e6c4c4;line-height:1.55;">• <b>当前权限</b>：'+_wRoleLbl+(_hasWBadge?' <span style="color:#ffe082;">[持有黑铁缉捕令]</span>':'')+'<br>'
+'• <b>双长分工</b>：【卡珊德拉侯爵】掌内狱总制、海崖防务与刑律终审（治理）；你执掌全境通缉缉捕、押解归案与 B1–3F 提审管教惩罚（管制）。</div>'
+'</div>'+_wTabs+_wInner+_wRepH;
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">⚖️ 艾尔德兰 · 铁棘塔典狱署</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+wardenBody+_cartBarH+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>'):(wardenBody+_cartBarH))+'</div>');
return;
}

if(state.tab==='fish'){
var fs=loadFishSt(st),rod=detectRod(st),curMin=parseGameMin(st.时间||''),hasFat=/垂钓疲惫/.test(st.状态||'');
if(state.ignoreBag&&state.fRodOverride>=0){var ob=FISH_RODS[state.fRodOverride]||FISH_RODS[0];rod={hasRod:true,raw:ob.n,rank:state.fRodOverride,base:ob,seaLv:0,lureLv:0,calm:false};}
var baitObj=FISH_BAITS.find(function(b){return b.k===state.fBait;})||FISH_BAITS[0];
var baitCnt=baitObj.free?999:Math.max(0,baitBagCnt(bag,baitObj)-(state.fUsedBaits[baitObj.n]||0));
if(!baitObj.free&&baitCnt<=0&&!state.ignoreBag){state.fBait='none';baitObj=FISH_BAITS[0];}
var seaB=[0,0.6,1.2,2.0][rod.seaLv]||0,lureB=[0,0.8,1.6,2.5][rod.lureLv]||0;
var tRate=Math.min(5.0,+(rod.base.tb+baitObj.tb+seaB).toFixed(2));
var pRate=Math.min(10.0,+(rod.base.fb+baitObj.fb+lureB).toFixed(2));
var hasAutoReel=bagHas(bag,'魔导自动渔轮')>0;
var castCost=rod.calm?8:10,castMin=Math.max(4,Math.round(baitObj.min*(rod.calm?0.8:1)*(hasAutoReel?0.85:1)));
var remCdH=(fs.stam<=0&&fs.exhaustMin!=null&&curMin!=null)?Math.max(0,Math.ceil((1440-(curMin-fs.exhaustMin))/60)):(hasFat?24:0);
var isCdLock=(fs.stam<=0||hasFat),canCast=!isCdLock&&(rod.hasRod||state.ignoreBag);
var wthStr=(String(st.时间||'').split(/\s*[·•]\s*/)[2]||'晴');
var _wLoc=(state.fac||'')+' '+(st.所在地||'');
var curPool=state.fPool==='inferno'?'inferno':(state.fPool==='sky'?'sky':(state.fPool==='rift'?'rift':(state.fPool==='normal'?'normal':(isInfernoWater(_wLoc)?'inferno':(isSkyWater(_wLoc)?'sky':(isRiftWater(_wLoc)?'rift':'normal'))))));
var curPoolMeta={
  normal:{cls:'bm-normal',ic:'🌊',nm:'常规海河水域',sub:'月钩岬 · 东海 · 天镜湖 · 银溪'},
  rift:{cls:'bm-rift',ic:'🌌',nm:'界隙天坠湖 · 异界星液鱼池',sub:'星液奇鱼 + 异界漂流奇物'},
  sky:{cls:'bm-sky',ic:'☁️',nm:'悬空天瀑 · 云海虹环灵池',sub:'云海奇鱼 + 星穹遗物'},
  inferno:{cls:'bm-inferno',ic:'🔥',nm:'炽渊熔岩暗海 · 焦铁浮岛鱼池',sub:'熔鳞火鱼 + 冥渊残金蚌'}
}[curPool];
var stamPct=Math.max(0,Math.min(100,fs.stam));
var stamCol=stamPct>50?'linear-gradient(90deg,#39a86b,#7be3a5)':(stamPct>20?'linear-gradient(90deg,#d49a35,#ffd56b)':'linear-gradient(90deg,#c93e3e,#ff7b72)');
var poolPillsH=[['auto','🧭 自动'],['normal','🌊 海河'],['rift','🌌 星液湖'],['sky','☁️ 云海'],['inferno','🔥 炼狱熔海']].map(function(pp){
  return '<button type="button" class="eld-fish-pp'+(state.fPool===pp[0]?' act':'')+'" data-cf-fpool="'+pp[0]+'">'+pp[1]+'</button>';
}).join('');
var rodTierCol={凡铁:'#b0bac5',精铸:'#8be3a5',魔导:'#7cc8ff',史诗:'#d39bff',圣遗:'#ffe082'}[rod.base.k]||'#ffe082';
var rodEnchH=(rod.seaLv>0?'<span class="eld-fish-ench">🌊海之眷属 Lv.'+rod.seaLv+'</span>':'')+(rod.lureLv>0?'<span class="eld-fish-ench">✨诱鳞秘纹 Lv.'+rod.lureLv+'</span>':'')+(rod.calm?'<span class="eld-fish-ench">🧘静水凝神 -20%耗</span>':'')+(hasAutoReel?'<span class="eld-fish-ench">⚙️自动渔轮 -15%时</span>':'');
var rodSelH=state.ignoreBag?('<select class="eld-cf-inp" id="cf-frod" style="margin:0 0 6px;">'+FISH_RODS.map(function(r,ri){return '<option value="'+ri+'"'+(ri===(state.fRodOverride>=0?state.fRodOverride:rod.rank)?' selected':'')+'>借用/现买钓竿：'+esc(r.n)+'</option>';}).join('')+'</select>'):'';
var baitIcons={none:'🪝',worm:'🪱',fine:'🦐',rare:'✨',epic:'🔮',leg:'👑'};
var baitCardsH='<div class="eld-fish-baits">'+FISH_BAITS.map(function(b){
  var cnt=b.free?'∞':Math.max(0,baitBagCnt(bag,b)-(state.fUsedBaits[b.n]||0));
  var dis=!b.free&&cnt<=0&&!state.ignoreBag;
  var sel=(b.k===state.fBait);
  var shortN=b.n.replace(/^【[^】]+】/,'').replace(/（免费）/,'');
  return '<button type="button" class="eld-fish-bcard'+(sel?' sel':'')+(dis?' dis':'')+'" data-cf-fbait="'+b.k+'"'+(dis?' disabled':'')+' title="'+esc(b.n)+' · 贵重+'+b.fb+'% · 奇物+'+b.tb+'%">'
    +'<div class="eld-fish-bn">'+(baitIcons[b.k]||'🎣')+' '+esc(shortN)+'</div>'
    +'<div class="eld-fish-bm"><span>⏱'+b.min+'分</span><span>'+(b.fb>0?('+'+b.fb+'%'):'空钩')+' · 余'+cnt+'</span></div>'
    +'</button>';
}).join('')+'</div>';
var fLogH=state.fLogs.length?('<div class="eld-fish-log">'+state.fLogs.slice(-14).reverse().map(function(l){
  var tc=/\[传说\]/.test(l)?'ft4':(/\[珍稀\]/.test(l)?'ft3':(/\[稀有\]/.test(l)?'ft2':(/\[精良\]/.test(l)?'ft1':'ft0')));
  return '<div class="eld-fish-li '+tc+'">'+esc(l)+'</div>';
}).join('')+'</div>'):'<div class="eld-fish-log" style="color:#6c8599;text-align:center;padding:12px 6px;">🌊 水面波光微漾，选好水域与鱼饵后点击下方【抛竿垂钓】即可落钩～</div>';
var haulH='';
if(state.fCasts>0){
  var bestF=null,tCnts=[0,0,0,0,0];
  state.fCatches.forEach(function(c){tCnts[c.tier||0]++;if(c.kind==='fish'&&(!bestF||c.tier>bestF.tier||(c.tier===bestF.tier&&c.kg>bestF.kg)))bestF=c;});
  var tierColors=['#c4cdd6','#8be3a5','#7cc8ff','#d39bff','#ffe082'];
  var tBadges=tCnts.map(function(cnt,ti){return cnt>0?('<span style="display:inline-block;padding:1px 6px;border-radius:10px;font-size:9px;border:1px solid '+tierColors[ti]+';color:'+tierColors[ti]+';margin-right:3px;">'+FISH_TNAME[ti]+'×'+cnt+'</span>'):'';}).join('');
  haulH='<div class="eld-fish-haul">'
    +'<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;margin-bottom:4px;">'
    +'<strong style="font-size:10.5px;color:#ffe699;">🏆 本轮渔获战利品（'+state.fCasts+' 竿 · '+state.fMin+' 分钟）</strong>'
    +'<span style="font-size:10px;color:#9be0a8;">估值 <b style="color:#ffe082;">'+fmtMoney(state.fVal)+'</b> ｜ <b>+'+state.fExp+' EXP</b></span></div>'
    +(bestF?'<div class="eld-fish-king">👑 本轮鱼王：['+FISH_TNAME[bestF.tier]+'] '+esc(bestF.name)+' · '+bestF.kg+'KG（值'+fmtMoney(bestF.val)+'）</div>':'')
    +(tBadges?'<div style="margin:3px 0 6px;">'+tBadges+'</div>':'')
    +'<button type="button" class="eld-cf-btn" data-cf-act="fish-finish" style="margin-bottom:5px;background:linear-gradient(90deg,#3d2d10,#594118);border-color:#e0bc60;color:#fff2c2;">📜 收杆结束垂钓 · 生成结算报告</button>'
    +(state.report?'<div class="eld-cf-rep"><pre>'+esc(state.report)+'</pre><div class="eld-cf-acts"><button type="button" class="eld-cf-sbtn pri" data-cf-act="fill">📋 填入输入框</button><button type="button" class="eld-cf-sbtn" data-cf-act="send">⚡ 填入并发送</button><button type="button" class="eld-cf-sbtn" data-cf-act="cart-add" style="border-color:#c9a24a;color:#ffe680;">🧺 加入暂存单</button></div></div>':'')
    +'</div>';
}
var fishBody='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH
+'<div class="eld-fish-hero '+curPoolMeta.cls+'">'
+'<div class="eld-fish-htop"><span class="eld-fish-bname">'+curPoolMeta.ic+' '+curPoolMeta.nm+'</span><span style="font-size:9.5px;color:#d6e8f5;">📍 '+esc(state.fac||st.所在地||'水域')+' · '+weatherIcon(wthStr)+' '+esc(wthStr)+'</span></div>'
+'<div style="font-size:9px;color:#b2cadc;margin-bottom:5px;">'+curPoolMeta.sub+'</div>'
+'<div class="eld-fish-pools">'+poolPillsH+'</div>'
+'<div class="eld-fish-stam-row"><span>⚡ 垂钓耐力</span><div class="eld-fish-stam-bar"><div class="eld-fish-stam-fill" style="width:'+stamPct+'%;background:'+stamCol+';"></div></div><strong style="color:'+(isCdLock?'#ff8a80':'#ffe699')+';">'+fs.stam+'/100'+(isCdLock?' (CD '+remCdH+'h)':'')+'</strong></div>'
+'</div>'
+'<div class="eld-fish-rod">'
+'<div style="font-size:10.5px;">🎣 <span style="padding:1px 5px;border-radius:3px;border:1px solid '+rodTierCol+';color:'+rodTierCol+';font-size:9px;margin-right:3px;">'+esc(rod.hasRod?rod.base.k:'无竿')+'</span><strong style="color:#f5e6c4;">'+esc(rod.hasRod?rod.raw:'未持有钓竿（可锻造或勾选借用）')+'</strong>'+rodEnchH+'</div>'
+'<span style="font-size:9.5px;color:#9cc2d9;">⏳ '+castMin+'分/竿 · -'+castCost+'耐</span>'
+'</div>'+rodSelH
+'<div class="eld-fish-gauges">'
+'<div class="eld-fish-g"><div class="eld-fish-gh"><span>🐟 贵重鱼率</span><b style="color:#7cc8ff;">'+pRate+'% / 10%</b></div><div class="eld-fish-gbar"><div class="eld-fish-gfill" style="width:'+Math.min(100,Math.round(pRate*10))+'%;background:linear-gradient(90deg,#2b7ab8,#69c9ff);"></div></div></div>'
+'<div class="eld-fish-g"><div class="eld-fish-gh"><span>🎁 惊喜奇物</span><b style="color:#ffe082;">'+tRate+'% / 5%</b></div><div class="eld-fish-gbar"><div class="eld-fish-gfill" style="width:'+Math.min(100,Math.round(tRate*20))+'%;background:linear-gradient(90deg,#a67b26,#ffe082);"></div></div></div>'
+'</div>'
+baitCardsH
+'<div class="eld-cf-opts" style="margin-bottom:5px;"><label><input type="checkbox" data-cf-opt="ignoreBag"'+(state.ignoreBag?' checked':'')+'> 借用/现买现场钓具鱼饵（支持试钓全品阶钓竿）</label></div>'
+'<div style="display:grid;grid-template-columns:1.2fr 1fr;gap:6px;margin-bottom:6px;">'
+'<button type="button" class="eld-cf-btn" data-cf-act="fish-cast"'+(canCast&&!state.fAuto?'':' disabled')+' style="background:linear-gradient(90deg,#16455e,#1f6685);border-color:#5eb8e0;color:#e6f7ff;font-weight:bold;">'+(isCdLock?'⛔ 耐力归零(CD '+remCdH+'h)':!rod.hasRod&&!state.ignoreBag?'🎣 行囊无钓竿':'🎣 抛竿落钩 (-'+castCost+'耐)')+'</button>'
+'<button type="button" class="eld-cf-btn" data-cf-act="fish-auto"'+(canCast||state.fAuto?'':' disabled')+' style="'+(state.fAuto?'background:linear-gradient(90deg,#5c1b1b,#822626);border-color:#ff7b72;color:#ffdcdc;':'background:#132430;border-color:#48789e;color:#cde8fa;')+'">'+(state.fAuto?'⏹ 停止挂机连钓':'⏳ 自动挂机连钓')+'</button>'
+'</div>'+fLogH+haulH;
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">🎣 艾尔德兰 · 交互垂钓台 V2</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'<span class="eld-cf-pill">'+esc(state.fac||'水域')+'</span>')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+fishBody+_cartBarH+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>'):(fishBody+_cartBarH))+'</div>');
return;
}
if(state.tab==='auth'){
var roster=parseAuthRoster(st);
if(!state.aInitDone&&state.fac&&state.fac.indexOf('@@')!==-1){
state.aInitDone=true;
var fPs=state.fac.split('@@');
state.fac=fPs[0]||'职业觉醒星盘';
if(fPs[1]){
var wantNm=fPs[1].trim();
var hitT=roster.find(function(x){return x.name===wantNm||x.name.indexOf(wantNm)!==-1||wantNm.indexOf(x.name)!==-1;});
if(hitT)state.aTarget=hitT.id;
}
if(fPs[2])state.aMode=fPs[2].trim();
}
var tgtObj=roster.find(function(x){return x.id===state.aTarget;})||roster[0];
state.aTarget=tgtObj.id;
var isPl=(tgtObj.id==='player_main');
var curR=tgtObj.race,curJ=tgtObj.job,curLv=tgtObj.lv;
var isWyvT=/亚龙|飞龙|地行龙/.test(curR);
var isDrgAwake=(/真龙觉醒|觉醒真龙/.test(state.aMode)||(isWyvT&&curLv>=30));
var isHtrA=/猎魔人|猎魔徽|五印徽记|狼学派|猫学派|狮鹫学派|熊学派|血猎|狩魔人|绯月狩王|见习夜哨/.test(tgtObj.bag+' '+tgtObj.status+' '+curJ);
var isPureOrd=(curR==='纯血人族'||curR==='人类')&&!/傀儡术士/.test(curR)&&!isHtrA;
var isUncert=(curJ==='未认证');
var recA=getAuthRecFor(tgtObj.id);
if(recA&&!state.report)state.report=recA.report||'';
var tgtSelH='<div style="margin-bottom:5px;"><div style="font-size:9.5px;color:#a89670;margin-bottom:2px;">👤 认证 / 分支对象（自动读取对应主角或伙伴折叠卡数值）：</div><select class="eld-cf-inp" id="cf-atarget" style="margin:0;">'+roster.map(function(u){return '<option value="'+esc(u.id)+'"'+(u.id===tgtObj.id?' selected':'')+'>['+u.role+'] '+esc(u.name)+'（Lv.'+u.lv+' · '+esc(u.race)+' · '+esc(u.job)+'）</option>';}).join('')+'</select></div>';
var aOpts=AUTH_JOBS.map(function(j){return '<option value="'+j.k+'"'+(j.k===state.aJob?' selected':'')+'>'+j.k+'（伴生：'+j.sk+'）</option>';}).join('');
var authBox='';
var isDcT=/龙之子|半龙人/.test(curR)||/龙之子/.test(curJ);
var isObsT=/曜角太古真魔|曜角真魔/.test(curR)||/曜角太古真魔/.test(curJ);
if(isObsT){
authBox='<div class="eld-cf-box" style="border-color:#d43838;background:#220b0d;"><div style="font-size:11.5px;font-weight:bold;color:#ff9e94;margin-bottom:4px;">🔥 曜角太古真魔 · 独立魔皇血脉（'+esc(curJ)+' · Lv.'+curLv+'）</div><div style="font-size:10px;color:#e6c2be;line-height:1.5;">• ['+esc(tgtObj.name)+'] 为炽渊炼狱太古王族血脉，独立免认证无分支（1.8× 升级经验 · 全兵器免跨职），无需人类协会星盘认证，随级自动领悟 8 门专属【魔皇】战技与【赤曜真魔解放】。</div></div>';
}else if(isDcT){
authBox='<div class="eld-cf-box" style="border-color:#d4af37;background:#1e180c;"><div style="font-size:11.5px;font-weight:bold;color:#ffe680;margin-bottom:4px;">🐉✨ 双源龙之子独立血脉（'+esc(curJ)+' · Lv.'+curLv+'）</div><div style="font-size:10px;color:#d6c69c;line-height:1.5;">• ['+esc(tgtObj.name)+'] 为独立无分支双源半龙人，血脉即职业，无需人类协会星盘认证，全兵器免跨职，随级自动领悟专属 16 门半龙/圣龙技能树。</div></div>';
}else if(isWyvT&&!isDrgAwake){
authBox='<div class="eld-cf-box" style="border-color:#9e472a;background:#21120c;"><div style="font-size:11.5px;font-weight:bold;color:#ffbc8f;margin-bottom:4px;">🐉 劣血亚龙血脉（Lv.'+curLv+' · 禁人类六职与分支）</div><div style="font-size:10px;color:#d6c69c;line-height:1.5;">• ['+esc(tgtObj.name)+'] 为劣血亚龙，走五阶龙爪/龙鳞与专属龙血脉技能树，无需人类六职认证。<br>• 达到 <b>Lv.30+</b> 并完成【陨龙圣崖·真龙觉醒试炼】后，此面板将解锁【✨ 亚龙觉醒纯血真龙 · 一次性择职与分支补领】！</div></div>';
}else if(isWyvT&&isDrgAwake){
var drgBrList=BRANCH_DATA[state.aJob]||[];
if(!state.aBr||!drgBrList.some(function(x){return x.n===state.aBr;}))state.aBr=drgBrList[0]?drgBrList[0].n:'';
var brOptsD=drgBrList.map(function(b){return '<option value="'+esc(b.n)+'"'+(b.n===state.aBr?' selected':'')+'>'+esc(b.n)+'（'+esc(b.fx)+'）</option>';}).join('');
var _trialChk=!!(state.drgTrialOk||/真龙觉醒|觉醒真龙/.test(state.aMode));authBox='<div class="eld-cf-box" style="border-color:#f0c960;background:#241a0a;"><div style="font-size:12px;font-weight:bold;color:#ffe680;margin-bottom:4px;">🐉✨ 亚龙逆天蜕变 · 纯血真龙化形觉醒（Lv.'+curLv+'）</div><div style="font-size:9.5px;color:#d6c69c;margin-bottom:5px;">['+esc(tgtObj.name)+'] 已达 Lv.30+ 觉醒门槛。完成【陨龙圣崖·龙祖幻影】试炼并补全眉心【星芒血印】化为纯血真龙后，请选择人类职业与专精分支，一次性补发 Lv.'+curLv+' 以下全部已解锁门槛技：</div><label style="display:flex;align-items:flex-start;gap:5px;font-size:9.5px;color:#ffd580;margin:4px 0 6px;cursor:pointer;"><input type="checkbox" id="cf-drg-trial"'+(_trialChk?' checked':'')+' style="margin-top:2px;"><span>我确认已在剧情中凑齐太古龙心/3枚霸主龙晶并击败陨龙圣崖龙祖幻影</span></label><select class="eld-cf-inp" id="cf-ajob" style="margin-bottom:5px;">'+aOpts+'</select><select class="eld-cf-inp" id="cf-abr" style="margin-bottom:6px;">'+brOptsD+'</select><button type="button" class="eld-cf-btn" data-cf-act="drg-awake">🌟 完成真龙觉醒 · 择职并一次性补领门槛技</button></div>';
}else{
authBox=recA?('<div class="eld-cf-box" style="border-color:'+(recA.isHoly?'#f0c960':'#4a8db8')+';background:'+(recA.isHoly?'#291e09':'#0e1b26')+';"><div style="font-size:12px;font-weight:bold;color:'+(recA.isHoly?'#ffe680':'#9ad6ff')+';margin-bottom:4px;">'+(recA.isHoly?'🌟 冲天金色圣光爆发！圣职者血脉觉醒！':'✨ 柔和银蓝星辉亮起 · 常规职业认证完成')+'</div><div style="font-size:10px;color:#d6c69c;">['+esc(tgtObj.name)+'] 星盘判定已锁定（掷骰：'+recA.roll+' / 100.0｜圣职门槛 ≤ 3.0%｜职业：<b>'+esc(recA.finalJob)+'</b>），严禁刷新重抽。</div></div>'):('<div class="eld-cf-box"><div style="font-size:10.5px;color:#f3e7c6;margin-bottom:4px;">🔮 为 ['+esc(tgtObj.name)+'] 选择拟认证的基础职业，按掌感应星盘/圣坛：</div><select class="eld-cf-inp" id="cf-ajob" style="margin-bottom:6px;">'+aOpts+'</select><div style="font-size:9.5px;color:#bfb086;margin-bottom:6px;line-height:1.45;">• <b>三轨星盘认证</b>：人族/中立➔协会星盘或大圣堂圣坛｜魔族/血族/暗精灵➔黑曜碑/幽影祭坛/暗影星盘｜荒野魔物➔古星辉残碑或血月图腾石。<br>• <b>圣职纯血硬锁</b>：仅常规纯血人族（非傀儡术士/非血猎）拥有 <b>固定 3.0%</b> 圣职觉醒率，异族/魔物锁死 <b>0%</b>。<br>• 当前资格：'+(isPureOrd?'<span style="color:#9be0a8;">✅ 符合常规纯血圣血感应资格（3.0%）</span>':'<span style="color:#ffab91;">⛔ 非纯血/傀儡术士/血猎，圣职概率 0%（仅常规认证）</span>')+'</div><button type="button" class="eld-cf-btn" data-cf-act="auth-roll"'+(isUncert?'':' disabled')+'>'+(isUncert?'✦ 按掌感应星盘（每角色永久限 1 次）':'🔒 ['+esc(tgtObj.name)+'] 已认证：'+esc(curJ))+'</button></div>');
}
var baseJClean=curJ.replace(/[（(][^）)]*[）)]/g,'').replace(/^圣·/,'').trim();
var curBrM=curJ.match(/[（(]([^）)]+)[）)]/),curBrName=curBrM?curBrM[1].trim():'';
var brList=(isWyvT||isObsT)?[]:(BRANCH_DATA[baseJClean]||[]);
var brHtml='';
if(!isUncert&&brList.length){
var canPickBr=(curLv>=5);
brHtml='<div class="eld-cf-box" style="margin-top:6px;"><div style="font-size:11px;font-weight:bold;color:#ffe082;margin-bottom:4px;">⚔️ ['+esc(tgtObj.name)+'] Lv.5 职业分支专精抉择（'+(curBrName?('当前：'+esc(curBrName)+'｜切换需 20 金'):(canPickBr?'已达 Lv.'+curLv+'，可免费择定分支！':'需达到 Lv.5 解锁分支（当前 Lv.'+curLv+'）'))+'）</div>'
+brList.map(function(b){
var isCur=(curBrName===b.n),unlockSks=b.sks.filter(function(s){return curLv>=s[0];}).map(function(s){return s[1];}).join('、');
return '<div class="eld-est-bcard" style="'+(isCur?'border-color:#c9a24a;background:#1f180c;':'')+'"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;"><strong>'+esc(b.n)+' <span style="font-size:9px;color:#a8ebd8;">['+esc(b.w)+']</span></strong>'+(isCur?'<span style="font-size:9.5px;color:#ffe680;">✅ 当前分支</span>':'<button type="button" class="eld-cf-sbtn pri" data-br-pick="'+esc(b.n)+'"'+(canPickBr?'':' disabled')+' style="padding:2px 8px;font-size:9.5px;">'+(curBrName?'切分支(20金)':'✦ 选定分支')+'</button>')+'</div><div style="font-size:9.5px;color:#c9be9e;">克制特性：'+esc(b.fx)+'</div><div style="font-size:9px;color:#9be0a8;">Lv.'+curLv+'可领专属技：'+(unlockSks?esc(unlockSks):'Lv.5 解锁 '+esc(b.sks[0][1]))+'</div></div>';
}).join('')+'</div>';
}
var authBody='<div class="eld-cf-meta"><span class="eld-cf-pill">对象：'+esc(tgtObj.name)+' ('+tgtObj.role+')</span><span class="eld-cf-pill">Lv.'+curLv+' · '+esc(curR)+'</span><span class="eld-cf-pill">职业：'+esc(curJ)+'</span></div><div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH+''+tgtSelH+authBox+brHtml+(state.report?'<div class="eld-cf-rep"><div style="color:#f3d27a;font-weight:bold;font-size:11px;">📜 职业认证 / 分支同步报告</div><pre>'+esc(state.report)+'</pre><div class="eld-cf-acts"><button type="button" class="eld-cf-sbtn pri" data-cf-act="fill">📋 填入输入框</button><button type="button" class="eld-cf-sbtn" data-cf-act="send">⚡ 填入并发送</button><button type="button" class="eld-cf-sbtn" data-cf-act="cart-add" style="border-color:#c9a24a;color:#ffe680;">🧺 加入暂存单</button></div></div>':'');
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">✦ 艾尔德兰 · 职业觉醒与分支星盘</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'<span class="eld-cf-pill">'+esc(state.fac||'协会星盘')+'</span>')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+authBody+_cartBarH+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>'):(authBody+_cartBarH))+'</div>');
return;
}
if(state.tab==='estate'){
var _normAsts=normAssetArr(st.不动资产);
var rawEsts=_normAsts.map(parseAssetObj).filter(Boolean);
if(!rawEsts.length){
var noEstB='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH+'<div class="eld-cf-box" style="text-align:center;padding:16px 10px;color:#bfb086;">🏛️ 当前名下暂无可管辖的领地、化外自治领、魔巢、商行、血堡或真龙龙巢。<br><span style="font-size:9.5px;color:#8a7a55;">（拥有领地/化外领/魔巢/商行/血堡/真龙龙巢后，可在此统筹设施、存粮/魔窟/宝窟、自定义法律、零Token公私双仓与留守委任！）</span></div>';
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">🏛️ 资产政务与双仓总览</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+noEstB+_cartBarH+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>'):(noEstB+_cartBarH))+'</div>');
return;
}
if(!state.eObj){
if(state.eTargetName){
var _tn=(typeof topWin.__eldT2S==='function'?topWin.__eldT2S(String(state.eTargetName)):String(state.eTargetName)).trim();
var _fi=rawEsts.findIndex(function(x){return x.name===_tn;});
if(_fi<0)_fi=rawEsts.findIndex(function(x){return x.name.indexOf(_tn)!==-1||_tn.indexOf(x.name)!==-1;});
if(_fi>=0)state.eIdx=_fi;
state.eTargetName='';
}
if(state.eIdx<0||state.eIdx>=rawEsts.length)state.eIdx=0;
var _dKey=rawEsts[state.eIdx].name;
if(state.eDrafts&&state.eDrafts[_dKey]){
var _dr=state.eDrafts[_dKey];state.eObj=_dr.eObj;state.eOrigBlds=_dr.eOrigBlds;state.eCostG=_dr.eCostG;state.eVaultNetIn=_dr.eVaultNetIn;state.eVaultSpend=_dr.eVaultSpend;state.eChanges=_dr.eChanges;
}else{
state.eObj=JSON.parse(JSON.stringify(rawEsts[state.eIdx]));
state.eOrigBlds=JSON.parse(JSON.stringify(rawEsts[state.eIdx].blds||{}));
state.eCostG=0;state.eVaultNetIn=0;state.eVaultSpend=0;state.eChanges=[];state.privInDone={};if(!state.whSnap)state.whSnap=JSON.stringify(loadWhAll());
}
}
var est=state.eObj,wh=loadWhData(est.name),ec=calcAssetEcon(est,wh),myGold=(st.财富&&st.财富.金币!=null)?Number(st.财富.金币):0;
var curWeekId=getGameWeekId(st.时间||''),harvLocked=!!(curWeekId&&wh.lastHarvWeek===curWeekId);
var hasTradeAsset=(est.kind==='shp')||rawEsts.some(function(x){return x.kind==='shp';})||_normAsts.some(function(s){return /船员[：:]|周航运利[：:]/.test(s);});
var kLbl=est.kind==='prt'?{ic:'🌊',ttl:'独立海湾与港口政务面板',pop:'港务人手',mor:'港誉',pro:'泊位/税率',proV:(ec.prtInfo?(Math.min(est.berthUsed||3,ec.prtInfo.berthMax)+'/'+ec.prtInfo.berthMax+'位 · '+ec.prtInfo.tariff+'%'):'3/4 · 10%'),lawT:'《海湾港口双轨与维护铁律》',locT:'港规（含自定义）',audit:est.isImpPort?'帝国海务总署 / 银帆舰队':'法外自由自治（须防海盗/海怪）'}:est.kind==='sea'?{ic:'⚓',ttl:'舰船政务与改造面板',pop:'船员',mor:'士气',pro:'船体',proV:est.hullHp+'/'+est.hullMax,lawT:'《海商总法与东海海规》',locT:'船长船规（含自定义）',audit:'港口海务总署 / 自由港海规'}:est.kind==='lair'?{ic:'👹',ttl:'魔巢政务与魔窟双仓（魔物专属）',pop:'魔仆',mor:'魔威',pro:'魔窟',proV:(est.foodLabel||(est.food+'晶')),lawT:'《荒野弱肉强食与巢主铁律》',locT:'魔巢巢规（含自定义）',audit:'无帝国督查（高调劫掠将招冒险者讨伐队）'}:est.kind==='free'?{ic:'🏕️',ttl:'自由自治领政务（化外万族免税）',pop:'领民',mor:'民心',pro:'繁荣',proV:est.prosp+'/100',lawT:'《化外万族主权自治》',locT:'万族自治法典（去人族偏置·完全自主）',audit:'无帝国督查院越境查法（仅受领民与邻境自然博弈）'}:est.kind==='drg'?{ic:'🐉',ttl:'真龙龙巢政务与宝窟双仓',pop:'眷属',mor:'龙威',pro:'宝窟',proV:(est.foodLabel||(est.food+'晶')),lawT:'《极北龙庭祖律》',locT:'龙巢巢律（含自定义）',audit:'极北【赤焰王庭·蒂娜皇室】督察'}:est.kind==='bld'?{ic:'🦇',ttl:'暗夜血堡政务与双仓',pop:'采血领民',mor:'威望',pro:'血窖',proV:est.food+'瓶',lawT:'《猩红圣约血律》',locT:'血堡血律（含自定义）',audit:'血庭【血律裁决团】定期巡查'}:est.kind==='shp'?{ic:'⚖️',ttl:'商行经营与双仓',pop:'雇员',mor:'商誉',pro:'商脉',proV:est.prosp+'/100',lawT:'《金秤商约总则》',locT:'商行商规（含自定义）',audit:'帝国检控司/商会联合稽查'}:{ic:'🏰',ttl:'领地政务与双仓总览',pop:'领民',mor:'民心',pro:'繁荣',proV:est.prosp+'/100',lawT:'《圣辉帝国总法》',locT:'领地内法（含自定义）',audit:'圣都【帝国封地督查院·贝拉】每周查法'};
var estSelH=rawEsts.length>1?('<select class="eld-cf-inp" id="cf-esel" style="margin-bottom:5px;">'+rawEsts.map(function(x,xi){return '<option value="'+xi+'"'+(xi===state.eIdx?' selected':'')+'>管辖资产：'+esc(x.name)+'（'+esc(x.zone)+'）</option>';}).join('')+'</select>'):'';
var atEst=isPlayerAtEstate(est,st);
var estLocBarH=atEst?('<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;padding:4px 7px;margin-bottom:5px;border-radius:3px;background:#101f14;border:1px solid #3c7349;font-size:9px;color:#9be0a8;"><span>🟢 <b>领主亲临本地</b>（'+esc(st.所在地||est.name)+' · 颁布法律/建设升阶/私仓实物存取/征兵全权限开放）</span></div>'):('<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;padding:5px 7px;margin-bottom:5px;border-radius:3px;background:#26180f;border:1px solid #b86a35;font-size:9px;color:#ffd5a8;"><span>🟡 <b>领主当前在外</b>（位于：'+esc(st.所在地||'外地')+'）｜✅ 远程可用：<b>领钱/周结/查账/公仓变现/外交</b> ｜ 🔒 须返领亲办：<b>颁布或废除法律、扩建升阶、私仓/金库实物存取、征兵</b></span><button type="button" class="eld-cf-sbtn pri" data-cf-act="est-nav-back" style="padding:2px 7px;font-size:8.5px;flex-shrink:0;">🧭 一键启程返回【'+esc(est.name)+'】</button></div>');
var _tNow=getTierDef(est.kind,est.assetLv||1);
var subTabs=estLocBarH+'<div class="eld-est-subtabs" style="grid-template-columns:repeat(3,1fr);gap:3px;">'
+'<div class="eld-cf-tab'+(state.eSub==='ov'?' act':'')+'" data-esub="ov">📊 账本('+esc(_tNow.n.split('·')[0])+')</div>'
+'<div class="eld-cf-tab'+(state.eSub==='bld'?' act':'')+'" data-esub="bld">🏗️ '+(est.kind==='sea'?'火炮/改造':'设施')+'('+ec.usedMan+'/'+est.pop+')</div>'
+'<div class="eld-cf-tab'+(state.eSub==='upg'?' act':'')+'" data-esub="upg">⬆️ 升阶目标</div>'
+'<div class="eld-cf-tab'+(state.eSub==='law'?' act':'')+'" data-esub="law">⚖️ '+(est.kind==='sea'?'船规':est.kind==='lair'?'巢规':est.kind==='free'?'自治法':'法律')+'</div>'
+'<div class="eld-cf-tab'+(state.eSub==='wh'?' act':'')+'" data-esub="wh">📦 双仓/委任</div>'
+'<div class="eld-cf-tab'+(state.eSub==='port'?' act':'')+'" data-esub="port">🌐 总览/合并('+rawEsts.length+')</div></div>';
var subBody='';
var walletAvail=Math.max(0,myGold-state.eCostG-(state.eVaultNetIn||0));var availGold=walletAvail+(wh.gold||0);
if(state.eSub==='ov'){
var _prtTariffBox='';
if(est.kind==='prt'&&ec.prtInfo){
var _tf=ec.prtInfo.tariff,_tfHint=_tf<=9?'🟢 低税招徕（周泊船量 +25%｜周港誉 +3｜商界缓涨）':(_tf<=15?'🟡 均衡标准（收支稳健｜周港誉 +1）':'🔴 重税暴利（单船关税大涨，但客流萎缩、周港誉 '+ec.prtInfo.morTrf+' 且滋生走私）');
_prtTariffBox='<div style="background:#0c1c24;border:1px solid #3ea0b5;border-radius:3px;padding:6px 8px;margin-bottom:6px;font-size:10px;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;"><strong style="color:#9ee8f7;">📊 港口关税税率滑块（5%–25%）</strong><span id="cf-prt-tariff-val" style="color:#ffe082;font-weight:bold;font-size:11px;">当前 '+_tf+'%（周泊 '+ec.prtInfo.effShips+' 艘）</span></div>'
+'<input type="range" id="cf-prt-tariff" min="5" max="25" value="'+_tf+'" style="width:100%;accent-color:#4fc3f7;cursor:pointer;">'
+'<div id="cf-prt-tariff-hint" style="font-size:9.5px;color:#bfeaf5;margin-top:2px;">'+_tfHint+'</div></div>';
}
var buffStrip='<div style="display:flex;flex-wrap:wrap;gap:3px;margin-bottom:6px;">'+ec.buffs.map(function(bf){return '<span style="font-size:9px;padding:1px 5px;border-radius:2px;background:#14100a;border:1px solid '+bf.c+';color:'+bf.c+';">'+esc(bf.t)+'</span>';}).join('')+'</div>';
var nbrArr=(Array.isArray(st.邻领)?st.邻领:[]);
var _eldEstDom=function(e){
var ez=String((e&&e.name||'')+' '+(e&&e.zone||'')+' '+(e&&e.castle||''));
if(e.kind==='drg')return 'drg';
if(e.kind==='bld')return 'bld';
if(e.kind==='lair')return 'lair';
if(e.kind==='prt'||e.kind==='sea')return 'sea';
if(/维涅齐亚|镜海|运河/.test(ez))return 'ven';
if(/荒漠|赤沙|绯砂|沙棘|盐泉|红岩狮|枯骨/.test(ez))return 'des';
if(e.kind==='free')return /极北|雪山/.test(ez)?'drg':(/永夜|魔境|黑暗/.test(ez)?'bld':'free');
if(e.kind==='shp')return /跨区|跨陆/.test(ez)?'shp_cross':'man';
return 'man';
};
var _eldNbrDom=function(ns){
var s=String(ns||'');
if(/赤焰圣冠庄园|寒晶白鸽圣庄|雷曜黑石圣庄|辉金霜焰圣苑|熔穹圣雷堡庄|极夜冰雷圣邸|圣渊黑玫庄园|赫斯缇亚|克莉丝塔|雷欧妮|阿芙罗拉|伊格妮丝|西尔维娜|索拉娅/.test(s))return 'man';
if(/龙庭|龙巢|龙脊|赤焰|极北|雪线|冰脊|霜花|霜焰|白龙|红龙|黑龙|法芙娜|阿斯塔莉亚|银霜/.test(s))return 'drg';
if(/绯月|苍月|暗影|永夜|魔宫|血堡|血雾|紫雾|暗精灵|黑曜|蕾蒂西亚|卡蜜拉|莫甘娜/.test(s))return 'bld';
if(/魔窟|魔巢|腐骨|灰岩|哥布林|豺狼|黑暗森林|盘蛇|骸骨荒原|暮色峡谷|魔物/.test(s))return 'lair';
if(/维涅齐亚|镜海|大运河|总督府|黑天鹅|海月/.test(s))return 'ven';
if(/荒漠|赤沙|绯砂|绿洲|沙棘|盐泉|红岩狮|枯骨|赤蝎|绯夜/.test(s))return 'des';
if(/东海|银锚|潮风|月钩|蔚蓝|碎星|人鱼|黑礁|断锚|潮歌|风帆|海湾|海港|岛/.test(s))return 'sea';
if(/白露|铁橡|银桥|晨风|金穗|黑荆棘|白狮|静铃|黑礁海崖|月影|白石天平|月光晚风|琉璃泉|曜金星辉|帝国|圣都|圣庄|男爵|子爵|伯爵|侯爵|公爵|圣赐|内环|中环|西境|橡木|晨钟|奥蕾莉亚|赛西莉亚|薇薇安|奥古斯都|洛兰|加雷斯|克蕾雅/.test(s))return 'man';
if(/罗布尔|化外|灰风|自由领|自由寨|边境/.test(s))return 'free';
return 'unk';
};
var _myDom=_eldEstDom(est),_matchedNbrs=[],_hiddenNbrN=0;
nbrArr.forEach(function(ns,ni){
var _s=String(ns||'');
var _ownM=_s.match(/(?:所属|属|邻接|关联)[：:@]\s*([^|｜}\]]+)/);
var _ok=false;
if(_ownM){
var _ow=_ownM[1].trim();
_ok=(est.name.indexOf(_ow)!==-1||_ow.indexOf(est.name)!==-1);
}else{
var _nd=_eldNbrDom(_s);
if(_myDom==='drg')_ok=(_nd==='drg');
else if(_myDom==='bld')_ok=(_nd==='bld'||_nd==='lair');
else if(_myDom==='lair')_ok=(_nd==='lair'||_nd==='free'||_nd==='bld');
else if(_myDom==='sea')_ok=(_nd==='sea'||_nd==='ven');
else if(_myDom==='ven')_ok=(_nd==='ven'||_nd==='sea');
else if(_myDom==='des')_ok=(_nd==='des'||_nd==='free');
else if(_myDom==='free')_ok=(_nd==='free'||_nd==='man'||_nd==='lair'||_nd==='des');
else if(_myDom==='shp_cross')_ok=(_nd==='man'||_nd==='free'||_nd==='des'||_nd==='sea');
else _ok=(_nd==='man'||_nd==='free'||(_nd==='drg'&&est.isHoly&&/龙堡|霜铁|北线/.test(est.name+est.zone))||(_nd==='unk'&&rawEsts.length<=1));
}
if(_ok)_matchedNbrs.push({ns:_s,ni:ni});else _hiddenNbrN++;
});
var _dipLbl1=_myDom==='drg'?'🐉龙域互市':(_myDom==='bld'?'🩸血庭互市':(_myDom==='lair'?'👹黑窖交易':(_myDom==='sea'?'⚓通航互市':'🤝通商')));
var _dipLbl2=_myDom==='drg'?'🛡️龙庭联防':(_myDom==='bld'?'🦇暗夜盟约':(_myDom==='lair'?'⚔️巢域结盟':(_myDom==='sea'?'🛡️海路护航':'🛡️联防')));
var nbrBox=(_matchedNbrs.length||_hiddenNbrN)?('<div style="background:#0d0e17;border:1px solid #485085;border-radius:3px;padding:6px 8px;margin-top:6px;font-size:10px;"><div style="color:#b8c7ff;font-weight:bold;margin-bottom:4px;">🗺️ 【'+esc(est.name)+'】同域邻领外交速览（'+_matchedNbrs.length+'位可交互'+(_hiddenNbrN?' · 已隔离 '+_hiddenNbrN+' 处跨区邻领':'')+'）</div>'+(_matchedNbrs.length?_matchedNbrs.map(function(it){var ns=it.ns,ni=it.ni,nNm=ns.split('{')[0].trim(),nIn=ns.slice(ns.indexOf('{')+1).replace(/\}\s*$/,'').split(/[|｜]/);var ld=nIn[1]||'',rl=nIn[2]||'';var _wEng=topWin.__eldNpcWallet,_tObj=(_wEng&&typeof _wEng.getEstateTreasury==='function')?_wEng.getEstateTreasury(nNm,ns,ld):null,_tTxt=_tObj?(_wEng.fmtText(_tObj)):'';return '<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;padding:4px 0;border-bottom:1px dashed #252947;"><div style="min-width:0;"><div><strong style="color:#dce2ff;">'+esc(nNm)+'</strong> <span style="color:#9da8e0;font-size:9px;">'+esc(ld)+' · '+esc(rl)+'</span></div>'+(_tTxt?('<div style="color:#f0cf7b;font-size:9px;margin-top:1px;">🏦 府库：<b style="color:#ffe8a3;">'+esc(_tTxt)+'</b> <span style="color:#8f96b8;">（吞并全额缴获）</span></div>'):'')+'</div><div style="display:flex;gap:3px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;"><button type="button" class="eld-cf-sbtn" data-nbr-act="trade:'+ni+'" style="padding:1px 5px;font-size:9px;">'+_dipLbl1+'</button><button type="button" class="eld-cf-sbtn" data-nbr-act="ally:'+ni+'" style="padding:1px 5px;font-size:9px;">'+_dipLbl2+'</button><button type="button" class="eld-cf-sbtn" data-nbr-act="annex:'+ni+'" style="padding:1px 5px;font-size:9px;border-color:#c94252;color:#ffb8c0;" title="整军征伐吞并该邻领，成功后 100% 全额缴获其领地府库四币">⚔️ 征伐吞并</button></div></div>';}).join(''):'<div style="color:#8f96b8;font-size:9.5px;padding:2px 0;">当前资产所在域（'+esc(est.zone)+'）暂无直接相邻的邻领；其余 '+_hiddenNbrN+' 处邻领归属名下其他领地，已自动隔离防串台。</div>')+(function(){
if(_myDom!=='man')return '';
var _sdcAll=[
['赤焰圣冠庄园','赫斯缇亚·单脉炽焰红(东崖5km)'],
['寒晶白鸽圣庄','克莉丝塔·单脉霜雪白(北麓7km)'],
['雷曜黑石圣庄','雷欧妮·单脉暗雷黑(西北9km)'],
['辉金霜焰圣苑','阿芙罗拉·双脉辉金霜焰(东北11km)'],
['熔穹圣雷堡庄','伊格妮丝·双脉雷炎熔穹(东南崖9km)'],
['极夜冰雷圣邸','西尔维娜·双脉极夜冰雷(西南8km)'],
['圣渊黑玫庄园','索拉娅·深渊魔龙(南郊谷10km)']
];
var _haveTxt=_matchedNbrs.map(function(x){return x.ns;}).join(' ');
var _miss=_sdcAll.filter(function(it){return _haveTxt.indexOf(it[0])===-1;});
if(!_miss.length)return '';
return '<details style="margin-top:5px;border-top:1px dashed #39406e;padding-top:4px;"><summary style="cursor:pointer;color:#f3cf7a;font-size:9.5px;user-select:none;">🐉✨ 帝都七圣龙庄园 · 递帖建交（尚有 '+_miss.length+' 座未纳邻领）</summary><div style="margin-top:4px;display:flex;flex-direction:column;gap:3px;">'+_miss.map(function(it){return '<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;"><span style="color:#d6dfff;font-size:9px;"><b>'+esc(it[0])+'</b> · '+esc(it[1])+'</span><button type="button" class="eld-cf-sbtn" data-sdc-inv="'+esc(it[0])+'|'+esc(it[1])+'" style="padding:1px 6px;font-size:9px;flex-shrink:0;">✉️ 递帖建交</button></div>';}).join('')+'</div></details>';
})()+'</div>'):'';
var _estBanH='';
(function(){
if(typeof topWin.__eldGetLocBannerUrls!=='function')return;
var _en=String((est.name||'')+' '+(est.zone||'')+' '+(est.castle||''));
var _eCid='',_eFac='h';
if(/晨露领|白石男爵/.test(_en)){_eCid='est_baron_west';_eFac='h';}
else if(/银溪南岸|子爵商道|子爵堡/.test(_en)){_eCid='est_viscount_mid';_eFac='h';}
else if(/紫薇晴坡|伯爵大庄园|伯爵堡/.test(_en)){_eCid='est_count_inner';_eFac='h';}
else if(/白百合圣赐/.test(_en)){_eCid='est_holy_grant';_eFac='h';}
else if(/圣焰龙堡/.test(_en)){_eCid='est_holydk_fort';_eFac='d';}
else if(/灰风自由/.test(_en)){_eCid='est_freehold';_eFac='n';}
else if(/霜焰悬崖/.test(_en)){_eCid='est_drg_cliff';_eFac='d';}
else if(/赤曜秘窟/.test(_en)){_eCid='est_drg_keep';_eFac='d';}
else if(/绯雾暗夜|绯雾血堡/.test(_en)){_eCid='est_blood_manor';_eFac='m';}
else if(/金穗微风/.test(_en)){_eCid='est_shop_mid';_eFac='n';}
else if(/鎏金驼铃/.test(_en)){_eCid='est_guild_cross';_eFac='n';}
else if(/星帆号/.test(_en)){_eCid='est_ship_sloop';_eFac='s';}
else if(/破浪号/.test(_en)){_eCid='est_ship_brig';_eFac='s';}
else if(/风帆荒湾|风帆湾/.test(_en)){_eCid='sea_sailbay';_eFac='s';}
else if(est.kind==='prt'){_eCid='sea_sailbay';_eFac='s';}
else if(est.kind==='sea'){_eCid=(est.assetLv||1)>=2?'est_ship_brig':'est_ship_sloop';_eFac='s';}
else if(est.kind==='shp'){_eCid=(est.assetLv||1)>=2?'est_guild_cross':'est_shop_mid';_eFac='n';}
else if(est.kind==='bld'){_eCid='est_blood_manor';_eFac='m';}
else if(est.kind==='drg'){_eCid=(est.assetLv||1)>=2?'est_drg_keep':'est_drg_cliff';_eFac='d';}
else if(est.kind==='lair'){_eCid=(topWin.__eldV710LocReady?((est.assetLv||1)>=3?'est_lair_citadel':'est_lair_cave'):(/史莱姆|溶洞|凝胶/.test(_en)?'slime_cavern':(/冥府|白骨|骸骨|亡灵|不死|幽魂|怨灵/.test(_en)?'bone_wastes':(/梦魇|裂梦/.test(_en)?'dream_abyss':(/腐骨|灰岩/.test(_en)?'rotbone_hills':(/蛛|阿剌克涅|黑暗森林/.test(_en)?'dark_forest':((est.assetLv||1)>=4?'abyss_canyon':'rotbone_hills')))))));_eFac='m';}
else if(est.kind==='free'){_eCid='est_freehold';_eFac='n';}
else{_eCid=est.isHoly?(/龙/.test(_en)?'est_holydk_fort':'est_holy_grant'):((est.assetLv||1)>=4?'est_count_inner':((est.assetLv||1)>=3?'est_viscount_mid':'est_baron_west'));_eFac='h';}
var _eWantNt=!!(typeof topWin.__eldIsNightTime==='function'&&topWin.__eldIsNightTime(st.时间||'')&&topWin.__eldNightSet&&topWin.__eldNightSet[_eCid]);
var _eUrls=topWin.__eldGetLocBannerUrls(_eCid,true,_eWantNt);
if(!_eUrls.length)return;
var _eFb=esc(_eUrls.slice(1).join('|'));
var _eSub=(_eWantNt?'🌙 夜色 ｜ ':'')+kLbl.ic+' '+est.zone+' · '+est.castle;
_estBanH='<div class="eld-est-banner" data-cf-act="est-view-img" data-est-nm="'+esc(est.name)+'" data-est-fac="'+_eFac+'" data-est-url="'+esc(_eUrls[0])+'" data-est-fb="'+_eFb+'" data-est-sub="'+esc(_eSub)+'">'
+'<img src="'+esc(_eUrls[0])+'" data-fb="'+_eFb+'" alt="'+esc(est.name)+'" referrerpolicy="no-referrer" loading="eager" onload="window.__eldPinCdn&&window.__eldPinCdn(this)" onerror="var fb=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);var bn=this.parentNode;if(fb.length){var nx=fb.shift();this.setAttribute(\'data-fb\',fb.join(\'|\'));this.src=nx;if(bn){bn.setAttribute(\'data-est-url\',nx);bn.setAttribute(\'data-est-fb\',fb.join(\'|\'));}}else if(bn){var _fbH=bn.parentNode&&bn.parentNode.querySelector(\'.eld-est-fbhd\');bn.remove();if(_fbH)_fbH.style.display=\'block\';}">'
+'<span class="eld-est-bzoom">🔍 赏大图</span>'
+'<div class="eld-est-bgrad"><div><strong style="color:#fff5d6;font-size:11.5px;text-shadow:0 1px 4px #000;">'+kLbl.ic+' '+esc(est.name)+'</strong><div style="font-size:9px;color:#ecd090;text-shadow:0 1px 3px #000;">'+esc(est.zone)+' · '+esc(est.castle)+'</div></div><span style="font-size:9.5px;color:'+ec.morTier.c+';font-weight:bold;text-shadow:0 1px 3px #000;flex-shrink:0;">'+esc(ec.morTier.n)+'</span></div></div>';
})();
var _ecoCur=(wh&&wh.ecoMode)||'auto';
var _ecoBar='<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;background:#110e09;border:1px solid #4a3d26;border-left:2.5px solid '+ec.eco.c+';border-radius:2px;padding:4px 7px;margin-bottom:6px;font-size:9.5px;">'
+'<span style="color:'+ec.eco.c+';font-weight:bold;">🧬 领地军制生态：'+esc(ec.eco.name)+(ec.eco.manual?'（手动）':'（自动）')+'</span>'
+'<select id="cf-est-eco" style="background:#0c0a07;border:1px solid #6b5836;color:#f5e2ad;border-radius:2px;padding:2px 5px;font-size:9.5px;max-width:190px;">'+EST_ECO_MODES.map(function(m){return '<option value="'+esc(m.k)+'"'+(_ecoCur===m.k?' selected':'')+'>'+esc(m.n)+'</option>';}).join('')+'</select></div>';
var _infCur=(wh&&wh.settleCur==='red')?'red':'gold';
var _infCurBtn=ec.eco.infernalCoin?(' <button type="button" class="eld-cf-sbtn" data-cf-act="est-toggle-cur" style="padding:1px 6px;font-size:9px;border-color:#d9483b;color:'+(_infCur==='red'?'#ffb4a8':'#ffe680')+';margin-left:4px;">'+(_infCur==='red'?'🔥 按炼狱赤币入账 ↻':'🪙 按金币入账 ↻')+'</button>'):'';
subBody='<div class="eld-cf-box">'
+_estBanH
+'<div class="eld-est-fbhd"'+(_estBanH?' style="display:none;"':'')+'><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;"><strong style="color:#ffe699;font-size:11.5px;">'+kLbl.ic+' '+esc(est.name)+'</strong><span style="font-size:9.5px;color:'+ec.morTier.c+';font-weight:bold;">'+ec.morTier.n+'</span></div><div style="font-size:9.5px;color:#a6956c;margin-bottom:5px;">'+esc(est.zone)+' · '+esc(est.castle)+'</div></div>'
+buffStrip+_ecoBar+_prtTariffBox
+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;font-size:10px;margin-bottom:6px;">'
+'<div style="background:#0e0b07;padding:4px 6px;border:1px solid #2e2618;border-radius:2px;">👥 '+kLbl.pop+'：<b>'+est.pop+'人</b>（空闲 <b style="color:'+(ec.freeMan<0?'#ff7b72':'#9be0a8')+';">'+ec.freeMan+'</b>）</div>'
+'<div style="background:#0e0b07;padding:4px 6px;border:1px solid #2e2618;border-radius:2px;">❤️ '+kLbl.mor+'：<b>'+est.morale+'/100</b>（周'+((ec.morDelta>=0?'+':'')+ec.morDelta)+'）</div>'
+'<div style="background:#0e0b07;padding:4px 6px;border:1px solid #2e2618;border-radius:2px;">✨ '+kLbl.pro+'：<b>'+kLbl.proV+'</b>'+((est.kind!=='bld'&&est.kind!=='drg'&&est.kind!=='lair')?'（周'+((ec.proDelta>=0?'+':'')+ec.proDelta)+'）':'')+'</div>'
+((est.kind==='est'||est.kind==='free')?(ec.eco.noFood?('<div style="background:#0e0b07;padding:4px 6px;border:1px solid #3d3252;border-radius:2px;color:'+ec.eco.c+';">'+ec.eco.foodTileLbl+'：<b>'+esc(ec.eco.foodTileVal)+'</b></div>'):('<div style="background:#0e0b07;padding:4px 6px;border:1px solid #2e2618;border-radius:2px;">🌾 粮储：<b>'+est.food+'KG</b>（产'+ec.foodProd+'/耗'+ec.foodNeed+'KG）</div>')):'<div style="background:#0e0b07;padding:4px 6px;border:1px solid #2e2618;border-radius:2px;">📦 公仓存货：<b>'+wh.pub.length+'种</b>｜私仓 <b>'+wh.priv.length+'件</b></div>')+'</div>'
+((est.kind==='est'||est.kind==='free')&&!ec.eco.noFood&&(est.food<=0||ec.foodNet<0)?'<div style="font-size:9.5px;color:#ff9a8b;background:#2b1212;border:1px solid #7a2b2b;padding:3px 6px;border-radius:2px;margin-bottom:5px;">⚠️ 粮食预警：当前周产粮 '+ec.foodProd+'KG 低于周耗粮 '+ec.foodNeed+'KG，请扩建【良田麦海】(+300KG)或【畜牧牧场】(+120KG)！</div>':'')
+'<div style="background:#0d1218;border:1px solid #354c66;border-radius:3px;padding:5px 8px;font-size:10px;line-height:1.55;margin-bottom:6px;">'
+'<div style="color:#9ad6ff;font-weight:bold;margin-bottom:2px;">🛡️ 防务战力评定 · 综合战力 <span style="color:#ffe082;">'+ec.defScore+'</span></div>'
+'<div>• 现役守备：<b>'+est.guardN+'/'+ec.barrCap+'人</b>｜基础 Lv.'+est.guardLv+(ec.drillBonus>0?' ➔ <b style="color:#9be0a8;">有效 Lv.'+ec.effGuardLv+'（+'+ec.drillBonus+'阶）</b>':'')+'</div>'
+'<div style="font-size:9px;color:#8fb8d6;">• 参战军势串：'+esc(ec.battleLegionStr)+'</div></div>'
+'<div style="background:#0c0a07;border:1px solid #4a3d26;border-radius:3px;padding:6px 8px;font-size:10px;line-height:1.6;">'
+'<div style="color:#e3c16f;font-weight:bold;margin-bottom:2px;">💰 每周财政明细账本'+(wh.staff&&wh.staff.acct?' <span style="color:#9be0a8;font-size:9px;">['+(est.kind==='prt'?'港务总管':est.kind==='sea'?'总舵手':est.kind==='lair'?'黑窖军师':'大账房')+' '+esc(wh.staff.acct)+' +'+(est.kind==='prt'?'15':'12')+'%]</span>':'')+_infCurBtn+'</div>'
+'<div>• 总收入：<b style="color:#9be0a8;">+'+fmtMoney(ec.grossRev)+'</b>（基础+建筑 × '+kLbl.mor+'/繁荣/法令/委任倍率）</div>'
+'<div>• 总支出：<b style="color:#ff9a8b;">-'+fmtMoney(ec.grossExp)+'</b>（'+esc(ec.eco.guardPayLbl)+' '+fmtMoney(ec.guardPay)+' + 维护 '+fmtMoney(ec.maintCost)+' + 上缴 '+fmtMoney(ec.crownTax)+'）</div>'
+'<div style="border-top:1px dashed #3d3421;margin-top:3px;padding-top:3px;">• 周净收入：<b style="font-size:11.5px;color:'+(ec.netRev>=0?'#ffe680':'#ff7b72')+';">'+(ec.netRev>=0?('+'+fmtMoney(ec.netRev)):('-'+fmtMoney(Math.abs(ec.netRev))))+'</b>'+(ec.eco.infernalCoin&&_infCur==='red'?' <span style="font-size:9.5px;color:#ff9e8a;">（按 1:1 折算入账 🔥 炼狱赤币）</span>':'')+'</div>'+(function(){var _curRS='入'+fmtMoney(ec.grossRev)+'-出'+fmtMoney(ec.grossExp)+'=净'+(ec.netRev>=0?('+'+fmtMoney(ec.netRev)):('-'+fmtMoney(Math.abs(ec.netRev))));return (est.rawRevStr&&est.rawRevStr!==_curRS)?('<div style="margin-top:3px;font-size:9.5px;color:#ffd54f;opacity:.9;">⚡ 状态栏账面：'+esc(est.rawRevStr)+'（因等阶/委任/法令/生态变动，点下方【同步本资产指令】即可对齐）</div>'):'';})()+'</div>'
+(function(){
var rc=calcRecruitInfo(est,wh,ec,curWeekId);
var pTags=[];
if(rc.moraleDisc)pTags.push('<span style="color:#9be0a8;">✦'+kLbl.mor+'≥80(-25%)</span>');
if(rc.goodLaws.length)pTags.push('<span style="color:#8ec5eb;">⚖️良法×'+rc.goodLaws.length+'(-'+Math.min(40,rc.goodLaws.length*15)+'%·周额+'+rc.lawCapAdd+')</span>');
if(rc.harshLaws.length)pTags.push('<span style="color:#ff8a80;">⚠️苛政(+60%价·强募-2'+kLbl.mor+')</span>');
if(ec.eco.popCostMult<1||ec.eco.gdCostMult<1)pTags.push('<span style="color:'+ec.eco.c+';">'+esc(ec.eco.name)+'折扣</span>');
if(!pTags.length)pTags.push('<span style="color:#a6956c;">标准定价（升'+kLbl.mor+'≥80或颁良法最高6折）</span>');
var popBlockMsg=!atEst?('🔒 领主当前不在本领地，暂禁远程征兵/募民，请点击顶部「🧭 一键启程返回」亲临领地办理！'):(!rc.popOkMor?('⚠️ '+kLbl.mor+'不足'+ec.eco.minPopMor+'（当前'+est.morale+'），声望低迷暂禁扩员，请先稳住'+kLbl.mor+'！'):rc.foodBlocked?('⚠️ 粮食赤字（周净'+ec.foodNet+'KG），养不起新人口，请先扩建良田/牧场！'):(rc.popCapLeft<=0?('✦ 已达当前阶位'+kLbl.pop+'上限（'+rc.popMax+'人），请前往【⬆️ 升阶目标】提升阶位！'):(rc.popLeft<=0?('⏳ 本周扩员额度已用尽（'+rc.popUsed+'/'+rc.popWeekCap+'人），提升'+(rc.isProKind?'繁荣度':'威望')+'或颁布良法可提高周额！'):'')));
var popBtns=[1,5,10].map(function(n){
var cost=n*rc.popUnit,ok=(atEst&&rc.popOkMor&&!rc.foodBlocked&&rc.popLeft>=n&&availGold>=cost);
return '<button type="button" class="eld-cf-sbtn'+(ok?' pri':'')+'" data-erec="pop:'+n+'"'+(ok?'':' disabled')+' style="font-size:9.5px;padding:3px 7px;">➕ '+esc(ec.eco.recPopLbl)+kLbl.pop+' +'+n+'人（'+cost+'金）</button>';
}).join('');
var gdSec='';
if(est.kind!=='sea'){
var gdBlockMsg=!atEst?('🔒 领主当前不在本地，暂禁远程征兵'):(!rc.gdOkMor?('⚠️ '+kLbl.mor+'不足'+ec.eco.minGdMor+'暂禁扩编守备'):rc.foodBlocked?('⚠️ 粮食赤字暂禁扩兵'):(rc.gdCapLeft<=0?('🔒 已达兵营容量上限（'+ec.barrCap+'人），请增建兵营/护卫营'):(rc.gdLeft<=0?('⏳ 本周扩编军额已满（'+rc.gdUsed+'/'+rc.gdWeekCap+'人）'):'')));
var gdBtns=[1,5].map(function(n){
var cLoc=n*rc.gdLocalUnit,okLoc=(atEst&&rc.gdOkMor&&!rc.foodBlocked&&rc.gdLeft>=n&&ec.freeMan>=n&&availGold>=cLoc);
return '<button type="button" class="eld-cf-sbtn" data-erec="gdl:'+n+'"'+(okLoc?'':' disabled')+' style="font-size:9px;padding:2.5px 6px;" title="从空闲'+kLbl.pop+'转化，成本更省">'+esc(ec.eco.recLocLbl)+' +'+n+'（'+cLoc+'金）</button>';
}).join('')+[1,5].map(function(n){
var cMerc=n*rc.gdMercUnit,okMerc=(atEst&&rc.gdOkMor&&!rc.foodBlocked&&rc.gdLeft>=n&&availGold>=cMerc);
return '<button type="button" class="eld-cf-sbtn" data-erec="gdm:'+n+'"'+(okMerc?'':' disabled')+' style="font-size:9px;padding:2.5px 6px;border-color:#a67c3b;color:#ffe699;" title="直接征召/唤灵精锐，不扣'+kLbl.pop+'">'+esc(ec.eco.recMercLbl)+' +'+n+'（'+cMerc+'金）</button>';
}).join('');
gdSec='<div style="border-top:1px dashed #3d3421;margin-top:5px;padding-top:5px;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;font-size:9.5px;color:#b8d6eb;margin-bottom:3px;flex-wrap:wrap;gap:4px;"><span>🛡️ 扩编守备（Lv.'+est.guardLv+'）· 本周军额 <b>'+(rc.gdWeekCap-rc.gdUsed)+'/'+rc.gdWeekCap+'</b>（兵营余 '+rc.gdCapLeft+'）</span><span>转化 '+rc.gdLocalUnit+'金/人｜精锐 '+rc.gdMercUnit+'金/人</span></div>'
+(gdBlockMsg?'<div style="font-size:9px;color:#ffb74d;margin-bottom:3px;">'+gdBlockMsg+'</div>':'')
+'<div style="display:flex;flex-wrap:wrap;gap:4px;">'+gdBtns+'</div></div>';
}
return '<div class="eld-est-recbox" style="background:linear-gradient(180deg,#15120c,#0e0b07);border:1px solid #6b5836;border-left:3px solid #d4af37;border-radius:3px;padding:6px 8px;margin-top:6px;font-size:10px;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;margin-bottom:3px;"><strong style="color:#ffe082;font-size:10.5px;">'+esc(ec.eco.recTitle)+'</strong><span style="font-size:9px;color:#d6c69c;">可用资金 <b>'+availGold+'金</b>（优先扣金库）</span></div>'
+'<div style="font-size:9px;margin-bottom:4px;line-height:1.5;display:flex;flex-wrap:wrap;gap:5px;align-items:center;"><span>👥 本周扩员余 <b>'+rc.popLeft+'</b>/'+rc.popWeekCap+'人（上限 '+est.pop+'/'+rc.popMax+'）</span>｜<span>单价 <b>'+rc.popUnit+'金/人</b></span>｜'+pTags.join(' ')+'</div>'
+(popBlockMsg?'<div style="font-size:9.5px;color:#ffab91;background:#26130f;border:1px solid #6e2d24;border-radius:2px;padding:2.5px 6px;margin-bottom:4px;">'+popBlockMsg+'</div>':'')
+'<div style="display:flex;flex-wrap:wrap;gap:4px;">'+popBtns+'</div>'
+gdSec+'</div>';
})()+nbrBox+'</div>';
}else if(state.eSub==='bld'){
var bListUI=getBldList(est.kind),_tCurB=getTierDef(est.kind,est.assetLv||1),_maxFL=_tCurB.maxFacLv||1;
var _awayBldBan=!atEst?'<div style="background:#2b1114;border:1px solid #c94252;border-radius:4px;padding:5px 7px;margin-bottom:6px;font-size:9.5px;color:#ffd0d5;">🔒 <b>领主当前不在本地，暂禁远程兴建、拆除或升阶设施！</b>请点击顶部「🧭 一键启程返回」亲临现场监工。</div>':'';
var _shipGunH='';
if(est.kind==='sea'){
var _se=getShipEffCan(est),_cOrds=['凡铁','精铸','魔导','史诗'],_cIdx=Math.max(0,_cOrds.indexOf(est.cannonTier||'凡铁')),_maxCIdx=Math.max(0,_cOrds.indexOf(_tCurB.maxCanTier||'精铸'));
var _nextCT=_cIdx<_maxCIdx?_cOrds[_cIdx+1]:'',_cUpgCost=(_cIdx+1)*45;
var _hOrds=['加固橡木壳','北境寒铁肋板','魔导护壳','星辉结界壳'],_hIdx=Math.max(0,_hOrds.indexOf(est.hullTier||'加固橡木壳')),_nextHT=_hIdx<Math.min(3,(est.assetLv||1))?_hOrds[_hIdx+1]:'',_hUpgCost=(_hIdx+1)*60;
_shipGunH='<div class="eld-cf-box" style="border-color:#4a8db8;background:#0b1722;margin-bottom:5px;">'
+'<div style="font-size:11px;font-weight:bold;color:#8ec5eb;margin-bottom:4px;">💣 舰炮与船壳改装（每 2 名空闲水手操 1 门有效火炮 · 操帆基数 '+_se.sail+' 人）</div>'
+'<div style="font-size:10px;color:#d6eef5;line-height:1.6;">• 当前有效火炮：<b style="color:#9be0a8;">'+_se.eff+' 门</b> / 已装 '+_se.tot+' 门（上限 '+(_tCurB.maxCan||2)+' 门）'+(_se.idle>0?(' ｜ <span style="color:#ff9e9e;">⚠️ '+_se.idle+' 门缺人哑炮！</span>'):'')+'<br>• 火炮品阶：<b>'+esc(est.cannonTier||'凡铁')+'</b> ｜ 船壳装甲：<b>'+esc(est.hullTier||'加固橡木壳')+'</b>（船体 '+est.hullHp+'/'+est.hullMax+'）</div>'
+'<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:5px;">'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="sea-add-can"'+((atEst&&_se.tot<(_tCurB.maxCan||2)&&availGold>=35)?'':' disabled')+' style="font-size:9.5px;padding:3px 7px;">➕ 增装火炮(35金)</button>'
+(_nextCT?('<button type="button" class="eld-cf-sbtn" data-cf-act="sea-upg-can"'+((atEst&&availGold>=_cUpgCost)?'':' disabled')+' style="font-size:9.5px;padding:3px 7px;">⬆️ 升炮阶➔'+_nextCT+'('+_cUpgCost+'金)</button>'):'<span style="font-size:9.5px;color:#a6956c;">炮阶已达本船级上限</span>')
+(_nextHT?('<button type="button" class="eld-cf-sbtn" data-cf-act="sea-upg-hull"'+((atEst&&availGold>=_hUpgCost)?'':' disabled')+' style="font-size:9.5px;padding:3px 7px;">🛡️ 换船壳➔'+_nextHT+'('+_hUpgCost+'金)</button>'):'')
+(est.hullHp<est.hullMax?('<button type="button" class="eld-cf-sbtn pri" data-cf-act="sea-repair"'+((atEst&&availGold>=15)?'':' disabled')+' style="font-size:9.5px;padding:3px 7px;">🔧 船坞全修(15金)</button>'):'')
+'</div></div>';
}
var _rcBld=calcRecruitInfo(est,wh,ec,curWeekId);
subBody=_awayBldBan+_shipGunH+'<div class="eld-cf-meta"><span class="eld-cf-pill'+(ec.freeMan>=0?' ok':'')+'">👥 空闲'+kLbl.pop+'：'+ec.freeMan+' / '+est.pop+'</span><span class="eld-cf-pill'+(availGold>0?' ok':'')+'">💰 可用金币：'+availGold+' / '+myGold+'金</span><span class="eld-cf-pill ok">🏗️ 设施上限 Lv.'+_maxFL+'</span>'+(ec.hasQuarry?'<span class="eld-cf-pill ok">🪵 采石场-15%</span>':'')+(_rcBld.popLeft>0?'<span class="eld-cf-pill" data-esub="ov" style="cursor:pointer;border-color:#d4af37;color:#ffe699;">📯 去招人(余'+_rcBld.popLeft+'·'+_rcBld.popUnit+'金/人)</span>':'')+'</div>'
+bListUI.map(function(bd){
var _flv=Math.max(1,Math.min(3,(est.bldLvs&&est.bldLvs[bd.k])||1)),_nxLv=_flv<3?_flv+1:0,_lm=[1,1,1.6,2.3],_rm=[1,1,1.85,2.85],_um=[1,1,1.5,2.1],_curMan=Math.round(bd.man*_lm[_flv]),_curRev=Math.round(bd.rev*_rm[_flv]),_curUpk=Math.round(bd.upk*_um[_flv]),_exMan=_nxLv?((Math.round(bd.man*_lm[_nxLv])-_curMan)*(est.blds[bd.k]||0)):0,_upC=_nxLv?Math.max(5,Math.round(bd.cost*(_nxLv===2?1.2:2.0)*(est.blds[bd.k]||1))):0;
var cnt=est.blds[bd.k]||0,effCost=Math.max(1,Math.round(bd.cost*(ec.hasQuarry&&bd.k!=='quarry'?0.85:1)*(ec.facDisc||1)));
var lackMan=(ec.freeMan<_curMan),lackGold=(availGold<effCost),canAdd=(atEst&&!lackMan&&!lackGold);
var disTip=!atEst?'🔒需返领':(lackMan?('缺'+(_curMan-ec.freeMan)+'人'):(lackGold?('缺'+(effCost-availGold)+'金'):''));
var _bcCls=(atEst&&cnt>0&&_nxLv&&_nxLv<=_maxFL&&ec.freeMan>=_exMan&&availGold>=_upC)?' can-upg':(cnt>0?' has-cnt':((lackMan||lackGold)?' is-lack':''));return '<div class="eld-est-bcard'+_bcCls+'"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;"><strong>'+bd.ic+' '+bd.n+(_flv>1?' <span style="font-size:9px;color:#8ec5eb;border:1px solid #3c6e91;padding:0 3px;border-radius:2px;">Lv.'+_flv+'</span>':'')+' <span style="color:#ffe082;">×'+cnt+'</span>'+(cnt>0&&bd.uQty?' <span style="font-size:9px;color:#9be0a8;">['+bd.unit+Math.round(bd.uQty*_rm[_flv])*cnt+bd.uSuff+']</span>':'')+'</strong><div style="display:flex;align-items:center;gap:4px;">'+(disTip?'<span style="font-size:9px;color:#ff9a8b;">'+disTip+'</span>':'')+'<button type="button" class="eld-mini-pm" data-ebld="'+bd.k+'" data-edir="-1"'+((!atEst||cnt<=0)?' disabled':'')+'>−</button><button type="button" class="eld-mini-pm" data-ebld="'+bd.k+'" data-edir="1"'+(canAdd?'':' disabled')+'>+</button>'+(cnt>0&&_nxLv?('<button type="button" class="eld-cf-sbtn" data-efac-upg="'+bd.k+'"'+((atEst&&_nxLv<=_maxFL&&ec.freeMan>=_exMan&&availGold>=_upC)?'':' disabled')+' style="padding:1px 5px;font-size:9px;margin-left:2px;">'+(_nxLv>_maxFL?('🔒Lv.'+_nxLv+'(需资产升阶)'):('⬆️Lv.'+_nxLv+'('+_upC+'金/+'+_exMan+'人)'))+'</button>'):(cnt>0?'<span style="font-size:9px;color:#ffe082;">Lv.'+_flv+'满</span>':''))+'</div></div><div style="font-size:9.5px;color:#a6956c;">需'+_curMan+'人｜造价'+effCost+'金｜周入'+fmtMoney(_curRev)+'/维'+fmtMoney(_curUpk)+'｜'+bd.desc+'</div></div>';
}).join('');
}
else if(state.eSub==='upg'){
var _tiersU=ASSET_TIERS[est.kind]||ASSET_TIERS.est,_curLvU=est.assetLv||1,_curTU=getTierDef(est.kind,_curLvU);
var _nxtTU=_tiersU.find(function(x){return x.lv===_curLvU+1;});
var _bizRep=(st.声望&&st.声望.商界!=null)?Number(st.声望.商界):0;
subBody=(!atEst?'<div style="background:#2b1114;border:1px solid #c94252;border-radius:4px;padding:5px 7px;margin-bottom:6px;font-size:9.5px;color:#ffd0d5;">🔒 <b>领主当前不在本地，暂禁远程办理资产升阶与奇观奠基！</b>请点击顶部「🧭 一键启程返回」亲临主持。</div>':'')
+'<div class="eld-cf-box" style="border-color:#d4af37;"><div style="font-size:12px;font-weight:bold;color:#ffe082;margin-bottom:4px;">⬆️ '+esc(est.name)+' · 当前阶位：'+esc(_curTU.n)+'</div>'
+'<div style="font-size:10px;color:#d6c69c;line-height:1.6;">• 当前加成：'+kLbl.pop+'上限 <b>'+_curTU.popMax+'</b> ｜ 设施上限 <b>Lv.'+_curTU.maxFacLv+'</b> ｜ 全局倍率 <b>×'+_curTU.revM.toFixed(2)+'</b>'+(est.kind==='prt'?(' ｜ 最大泊位 <b>'+_curTU.berthMax+'位</b> · 基准周泊 <b>'+_curTU.wkShips+'艘</b> · 基础维护 <b>'+fmtMoney(_curTU.baseMaint)+'</b>'):'')+(est.kind==='sea'?(' ｜ 船体上限 <b>'+_curTU.hullMax+'</b> · 最大炮位 <b>'+_curTU.maxCan+'门</b> · 炮阶上限 <b>'+_curTU.maxCanTier+'</b>'):'')+(_curTU.facDisc&&_curTU.facDisc<1?' ｜ <b style="color:#9be0a8;">全设施造价 -15%</b>':'')+'</div></div>';
if(!_nxtTU){
var _WONDER_MAP={est:{n:'🏛️ 白百合星辉大圣堂',cost:3200,fx:'全局收益+20% · 守备+2阶 · 尊号「圣辉柱石」'},free:{n:'👑 万族议会穹顶',cost:3200,fx:'全局收益+20% · 万族招贤 · 尊号「自由王城之主」'},prt:{n:'🗼 太古海神灯塔',cost:2800,fx:'全港免海怪风暴 · 来船+35% · 关税+20%'},drg:{n:'🐉 赤曜星辰龙殿',cost:3800,fx:'龙眠EXP+10% · 魔晶翻倍 · 尊号「双界龙庭之主」'},lair:{n:'👹 太古魔渊王座',cost:2800,fx:'全局收益+20% · 魔威锁满100 · 巢卫+2阶 · 尊号「万魔之主」'},shp:{n:'⚖️ 金秤圣贸总塔',cost:2600,fx:'跨陆免税 · 全商路+25% · 尊号「金秤大班」'},bld:{n:'🩸 永夜绯月圣殿',cost:2600,fx:'全域血雾遮阳 · 血酒翻倍 · 威望锁满100'},sea:{n:'⛵ 太古星帆核心',cost:2400,fx:'船体+1500 · 炮威+30% · 深海古迹直航'}};
var _wd=_WONDER_MAP[est.kind]||_WONDER_MAP.est;
subBody+='<div class="eld-cf-box" style="border-color:#3c7349;background:#101f14;color:#9be0a8;font-size:11px;text-align:center;">'+(est.kind==='free'?'👑 已登顶化外终局【自由王城】，全面对标帝国 ✦圣阶领地（0皇室税·全设施造价-15%）！':'✦ 已达本资产体系最高阶位！')+'</div>'+'<div class="eld-cf-box" style="border-color:#d4af37;background:linear-gradient(180deg,#241b0c,#120e07);">'+'<div style="font-size:11.5px;font-weight:bold;color:#ffe680;margin-bottom:3px;">✨ 满阶终局奇观工程：'+_wd.n+'</div>'+'<div style="font-size:10px;color:#e3d2a4;line-height:1.55;">• 造价：<b>'+_wd.cost+' 金</b>（可用随身+金库合计：<b>'+availGold+' 金</b>）<br>• 永久世界级奇观被动：'+_wd.fx+'</div>'+(function(){var _wBuilt=String(est.rawFull||'').indexOf(_wd.n)!==-1||(_wd.n==='太古海神灯塔'&&String(est.rawFull||'').indexOf('深海珊瑚灯塔')!==-1);return '<button type="button" class="eld-cf-sbtn" data-cf-act="est-wonder" style="margin-top:6px;width:100%;border-color:#f0c960;color:#fff2c2;"'+((!atEst||_wBuilt||availGold<_wd.cost)?' disabled':'')+'>'+(!atEst?'🔒 须返领亲自主持奇观奠基':(_wBuilt?('✅ 奇观【'+_wd.n+'】已落成'):(availGold>=_wd.cost?('🏛️ 斥资 '+_wd.cost+' 金兴建【'+_wd.n+'】并生成指令'):('资金尚差 '+(_wd.cost-availGold)+' 金'))))+'</button></div>';})();
}else{
var _reqList=[],_allOk=true;
var _gOk=(availGold>=_nxtTU.cost);if(!_gOk)_allOk=false;
_reqList.push({ok:_gOk,t:'💰 金币（随身+金库）：'+availGold+' / '+_nxtTU.cost+' 金'+(_gOk?'':'（缺 '+(_nxtTU.cost-availGold)+' 金）')});
if(_nxtTU.reqPop>0){var _pOk=(est.pop>=_nxtTU.reqPop);if(!_pOk)_allOk=false;_reqList.push({ok:_pOk,t:'👥 '+kLbl.pop+'人数：'+est.pop+' / '+_nxtTU.reqPop+' 人'+(_pOk?'':'（还差 '+(_nxtTU.reqPop-est.pop)+' 人）')});}
if(_nxtTU.reqPro>0){var _pv=(est.kind==='drg'||est.kind==='bld'||est.kind==='prt'||est.kind==='lair')?est.morale:est.prosp,_prOk=(_pv>=_nxtTU.reqPro);if(!_prOk)_allOk=false;_reqList.push({ok:_prOk,t:'📈 '+(est.kind==='prt'?'港誉':est.kind==='lair'?'魔威':est.kind==='drg'?'龙威':est.kind==='bld'?'威望':est.kind==='shp'?'商脉':'繁荣')+'：'+_pv+' / '+_nxtTU.reqPro});}
if(_nxtTU.reqGuard>0){var _gdOk=(est.guardN>=_nxtTU.reqGuard);if(!_gdOk)_allOk=false;_reqList.push({ok:_gdOk,t:'🛡️ 守备兵力：'+est.guardN+' / '+_nxtTU.reqGuard+' 人'});}
if(_nxtTU.reqRep>0){var _rObj=st.声望||{},_maxRep=Math.max(Number(_rObj.人族)||0,Number(_rObj.龙族)||0,Number(_rObj.魔族)||0,Number(_rObj.商界)||0),_rpOk=(_maxRep>=_nxtTU.reqRep);if(!_rpOk)_allOk=false;_reqList.push({ok:_rpOk,t:'🌟 任意一维声望：'+_maxRep+' / '+_nxtTU.reqRep});}
if(_nxtTU.reqBiz>0){var _bOk=(_bizRep>=_nxtTU.reqBiz);if(!_bOk)_allOk=false;_reqList.push({ok:_bOk,t:'⚖️ 商界声望：'+_bizRep+' / '+_nxtTU.reqBiz});}
(_nxtTU.mats||[]).forEach(function(mt){var _have=countAssetMat(st,wh,mt.re),_mOk=(_have>=mt.q);if(!_mOk)_allOk=false;_reqList.push({ok:_mOk,t:'🪨 '+mt.k+'（行囊+双仓）：'+_have+' / '+mt.q+(_mOk?'':'（缺 '+(mt.q-_have)+'）')});});
subBody+='<div class="eld-cf-box"><div style="font-size:11px;font-weight:bold;color:#f5deb0;margin-bottom:5px;">🎯 下一目标阶位：'+esc(_nxtTU.n)+'</div>'
+'<div style="font-size:10px;color:#9be0a8;margin-bottom:6px;">升阶解锁：'+kLbl.pop+'上限→<b>'+_nxtTU.popMax+'</b> ｜ 设施上限→<b>Lv.'+_nxtTU.maxFacLv+'</b> ｜ 收益倍率→<b>×'+_nxtTU.revM.toFixed(2)+'</b>'+(est.kind==='sea'?(' ｜ 船体→<b>'+_nxtTU.hullMax+'HP</b> · 炮位→<b>'+_nxtTU.maxCan+'门</b>'):'')+'</div>'
+_reqList.map(function(rq){return '<div style="font-size:10px;padding:3px 6px;margin-bottom:3px;border-radius:3px;background:'+(rq.ok?'#112416;color:#9be0a8;border:1px solid #3c7349;':'#261111;color:#ff9e9e;border:1px solid #8a3232;')+'">'+(rq.ok?'✅ ':'❌ ')+esc(rq.t)+'</div>';}).join('')
+'<button type="button" class="eld-cf-sbtn pri" data-cf-act="asset-upgrade-tier"'+((atEst&&_allOk)?'':' disabled')+' style="width:100%;margin-top:6px;padding:6px;font-size:11px;">'+(!atEst?'🔒 领主在外，须返领亲办升阶':(_allOk?('⬆️ 立即升阶至【'+esc(_nxtTU.n)+'】并生成同步指令填入输入框'):'🔒 尚有条件未达标（请先补齐上方红项）'))+'</button></div>';
}
subBody+='<div class="eld-cf-box" style="opacity:.88;"><div style="font-size:10.5px;font-weight:bold;color:#e3c16f;margin-bottom:4px;">📜 全阶位成长路线图</div>'
+_tiersU.map(function(tr){return '<div style="font-size:9.5px;color:'+(tr.lv===_curLvU?'#ffe082;font-weight:bold;':'#a6956c;')+'margin-bottom:2px;">'+(tr.lv===_curLvU?'▶ ':'○ ')+esc(tr.n)+'：上限'+tr.popMax+'人｜设施Lv.'+tr.maxFacLv+'｜倍率×'+tr.revM.toFixed(2)+(tr.hullMax?('｜船体'+tr.hullMax+'·'+tr.maxCan+'炮'):'')+'</div>';}).join('')+'</div>';
}
else if(state.eSub==='port'){
var _totNet=0,_totVault=0,_totGuard=0,_hasLand=false,_hasShp=false,_hasSea=false,_hasPrt=false,_ships=[];
var _rowsP=rawEsts.map(function(ax,ai){
var _aObj=(state.eObj&&state.eObj.name===ax.name)?state.eObj:(state.eDrafts[ax.name]?state.eDrafts[ax.name].eObj:ax);
var _aw=loadWhData(_aObj.name),_ae=calcAssetEcon(_aObj,_aw);
_totNet+=_ae.netRev;_totVault+=(_aw.gold||0);_totGuard+=(_aObj.kind==='sea'?_aObj.pop:_aObj.guardN);
if(/est|free|drg|bld|lair/.test(_aObj.kind))_hasLand=true;
if(_aObj.kind==='shp')_hasShp=true;
if(_aObj.kind==='prt')_hasPrt=true;
if(_aObj.kind==='sea'){_hasSea=true;_ships.push(_aObj);}
var _icA=_aObj.kind==='prt'?'🌊':_aObj.kind==='sea'?'⚓':_aObj.kind==='lair'?'👹':_aObj.kind==='free'?'🏕️':_aObj.kind==='drg'?'🐉':_aObj.kind==='bld'?'🦇':_aObj.kind==='shp'?'⚖️':'🏰';
return '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 7px;margin-bottom:4px;background:#14100a;border:1px solid '+(_aObj.name===est.name?'#d4af37':'#3d3421')+';border-radius:3px;font-size:10px;"><div><b>'+_icA+' '+esc(_aObj.name)+'</b> <span style="color:#a6956c;">['+esc(getTierDef(_aObj.kind,_aObj.assetLv||1).n)+']</span><br><span style="color:#9be0a8;">周净 '+fmtMoney(_ae.netRev)+'</span> ｜ 金库 '+(_aw.gold||0)+'金</div><button type="button" class="eld-cf-sbtn" data-port-sw="'+ai+'" style="font-size:9.5px;padding:2px 7px;">切换管理</button></div>';
}).join('');
var _synTags=[];
if(_hasLand&&_hasShp)_synTags.push('✦ 产销一体联营（领地/龙巢+商行：周净利 +15%）');
if(_hasShp&&_hasSea)_synTags.push('✦ 远洋直航联营（商行+舰船：周航运利 +20%）');
if(_hasPrt&&_hasShp)_synTags.push('🌊 海陆免税通商（港口+商行：双方周净利各 +15%）');
if(_hasPrt&&_hasSea)_synTags.push('⚓ 自家舰船靠泊自家港口：0关税 + 半价极速修船 + 免费补给');
if(_ships.length>=2)_synTags.push('⚓ 远洋舰队已成军（共 '+_ships.length+' 艘舰船，海战可全舰队联合作战）');
var _mergePeers=rawEsts.filter(function(x){return x.name!==est.name&&x.kind===est.kind&&/est|free|shp|drg|prt|lair/.test(est.kind);});
var _mergeHtml=_mergePeers.length?('<div class="eld-cf-box" style="border-color:#8a621c;"><div style="font-size:10.5px;font-weight:bold;color:#ffe082;margin-bottom:4px;">🤝 同类资产物理合并扩编（并入当前：'+esc(est.name)+'）</div><div style="font-size:9.5px;color:#bfb086;margin-bottom:5px;">将同类副资产的人口、设施、金库金币与公私仓全部并入主资产并移除副资产，省栏位冲高阶！</div>'+_mergePeers.map(function(mp){return '<button type="button" class="eld-cf-sbtn" data-port-merge="'+esc(mp.name)+'" style="margin:2px 4px 2px 0;font-size:9.5px;">🤝 将【'+esc(mp.name)+'】并入【'+esc(est.name)+'】</button>';}).join('')+'</div>'):'';
var _xferPeers=rawEsts.filter(function(x){return x.name!==est.name;});
var _xferHtml=(_xferPeers.length&&(wh.gold||0)>=10)?('<div class="eld-cf-box"><div style="font-size:10.5px;font-weight:bold;color:#8ec5eb;margin-bottom:4px;">💸 跨资产金库无损互调（当前金库 '+(wh.gold||0)+' 金）</div>'+_xferPeers.map(function(xp){return '<button type="button" class="eld-cf-sbtn" data-port-xfer="'+esc(xp.name)+'" style="margin:2px 4px 2px 0;font-size:9.5px;">➡️ 调 50金(或全额) ➔ '+esc(xp.name)+'</button>';}).join('')+'</div>'):'';
subBody='<div class="eld-cf-meta"><span class="eld-cf-pill ok">🌐 总资产 '+rawEsts.length+' 处</span><span class="eld-cf-pill ok">💰 周总净利 '+fmtMoney(_totNet)+'</span><span class="eld-cf-pill ok">🏦 总金库 '+_totVault+' 金</span><span class="eld-cf-pill">⚔️ 总可调兵员 '+_totGuard+' 人</span></div>'
+(_synTags.length?('<div class="eld-cf-box" style="border-color:#3c7349;background:#101f14;color:#9be0a8;font-size:10px;line-height:1.6;">'+_synTags.map(esc).join('<br>')+'</div>'):'')
+_rowsP+_mergeHtml+_xferHtml;
}

else if(state.eSub==='law'){
var supListUI=getSupList(est.kind),locListUI=getLawCats(est.kind),lawMap=wh.lawDetails||{};
var lawNoun=(est.kind==='prt')?'港规':(est.kind==='sea')?'船规':(est.kind==='lair')?'巢规':(est.kind==='free')?'自治法':(est.kind==='drg')?'巢律':(est.kind==='bld')?'血律':(est.kind==='shp')?'商规':'领地内法';
subBody=(!atEst?'<div style="background:#2b1114;border:1px solid #c94252;border-radius:4px;padding:5px 7px;margin-bottom:6px;font-size:9.5px;color:#ffd0d5;">🔒 <b>领主当前不在本领地，暂禁远程颁布或废除'+lawNoun+'！</b>请点击上方「🧭 一键启程返回」亲临领地后用印颁行。</div>':'')
+'<div style="font-size:10px;color:#ff9e9e;font-weight:bold;margin-bottom:3px;">🔒 '+kLbl.lawT+'（全境锁定红线 · 巡查依据：'+kLbl.audit+'）</div>'
+supListUI.map(function(sl){return '<details class="eld-est-law sup"><summary><span>⚖️ '+sl.n+'</span><span style="font-size:9px;">[强制遵守]</span></summary><div class="eld-est-law-b">'+sl.d+'</div></details>';}).join('')
+'<div class="eld-cf-box" style="margin:7px 0 5px;border-color:#8a7243;"><div style="font-size:10px;color:#ffe082;font-weight:bold;margin-bottom:4px;">✍️ 自主立法 · 颁布自定义'+lawNoun+'（法律名＋具体条文）</div>'
+'<input class="eld-cf-inp" id="cf-custlaw" style="margin:0 0 4px;" placeholder="法律名称，如：《领内免税夜市令》 / 《异族匠人庇护法》" value="'+esc(state.eCustLaw)+'">'
+'<textarea class="eld-cf-inp" id="cf-custlaw-desc" rows="2" style="margin:0 0 4px;resize:vertical;" placeholder="具体法律条文内容（选填，将零Token存档并在巡查官查法时完整呈交AI审阅）">'+esc(state.eCustLawDesc)+'</textarea>'
+'<button type="button" class="eld-cf-sbtn pri" data-cf-act="add-custlaw"'+(atEst?'':' disabled title="须亲临领地现场签署颁布"')+' style="width:100%;'+(atEst?'':'opacity:.5;')+'">'+(atEst?('📜 颁布并写入'+lawNoun+'法典'):'🔒 须亲临领地方可颁布自定义法典')+'</button>'
+((est.customLaws&&est.customLaws.length)?('<div style="margin-top:6px;">'+est.customLaws.map(function(cl,ci){var det=lawMap[cl]||'（无附加细则，由领主与巡查官现场阐释）';return '<details class="eld-est-law" style="border-color:#c9a24a;background:#1f180c;"><summary><span>✍️ '+esc(cl)+'</span><span style="font-size:9px;color:#ffe082;">[自定法]</span></summary><div class="eld-est-law-b"><div style="margin-bottom:4px;">'+esc(det)+'</div><button type="button" class="eld-cf-sbtn" data-del-claw="'+ci+'"'+(atEst?'':' disabled title="须亲临领地现场废除"')+' style="padding:2px 7px;font-size:9.5px;border-color:#8a3535;color:#ff9e9e;'+(atEst?'':'opacity:.45;')+'">'+(atEst?'🗑️ 废除此法':'🔒 须返领废除')+'</button></div></details>';}).join('')+'</div>'):'<div style="font-size:9px;color:#8a7a55;margin-top:4px;">暂无自定义法典（若条文触碰总法红线，周一/周四巡查官将率队上门核查！）</div>')+'</div>'
+'<div style="font-size:10px;color:#e3c16f;font-weight:bold;margin:5px 0 3px;">📜 标准'+kLbl.locT+'</div>'
+locListUI.map(function(cat){
return '<div style="font-size:9.5px;color:#a89670;margin:4px 0 2px;">【'+cat.cat+'】</div>'+cat.opts.map(function(op){
var on=(est.laws.indexOf(op.n)!==-1);
return '<details class="eld-est-law"'+(on?' style="border-color:#c9a24a;background:#1f180c;"':'')+'><summary><span>'+(on?'✅ ':'○ ')+op.n+'</span><span style="font-size:9px;color:#d9b56c;">'+op.fx.split('｜')[0]+'</span></summary><div class="eld-est-law-b"><div>'+op.d+'</div><div style="color:#9be0a8;margin:3px 0;">影响：'+op.fx+'</div>'+(on?'<span style="font-size:9.5px;color:#ffe680;">✦ 当前已生效</span>':'<button type="button" class="eld-cf-sbtn pri" data-elaw-cat="'+cat.cat+'" data-elaw-n="'+op.n+'"'+(atEst?'':' disabled title="须亲临领地现场颁布"')+' style="padding:3px 8px;font-size:10px;'+(atEst?'':'opacity:.5;')+'">'+(atEst?'📜 颁布此法':'🔒 须亲临领地颁布')+'</button>')+'</div></details>';
}).join('');
}).join('');
}else{
var bagArr=(Array.isArray(st.随身物品)?st.随身物品:[]).filter(function(x){return x&&x!=='空'&&x!=='无';});
var rosterNames=[];['伴侣','队友','仆从','亲眷'].forEach(function(rk){(Array.isArray(st[rk])?st[rk]:[]).forEach(function(rs){var nm=String(rs).split('{')[0].trim();if(nm&&rosterNames.indexOf(nm)===-1)rosterNames.push(nm);});});
var _allWhStf=loadWhAll().byAsset||{};var _roleNms=(est.kind==='prt')?{acct:'港务总管',stew:'船坞大匠',drill:'缉私水师长'}:(est.kind==='sea')?{acct:'总舵手',stew:'水手长',drill:'首席炮长'}:(est.kind==='lair')?{acct:'黑窖军师',stew:'巢穴大萨满',drill:'督战头目'}:{acct:'大账房',stew:'总管家',drill:'守备教头'};
function findStaffBusy(rn,slotK){
var sKeys=['acct','stew','drill'];
for(var i=0;i<sKeys.length;i++){if(sKeys[i]!==slotK&&wh.staff[sKeys[i]]===rn)return '本处·'+_roleNms[sKeys[i]];}
var aKeys=Object.keys(_allWhStf);
for(var ai=0;ai<aKeys.length;ai++){var ak=aKeys[ai];if(ak===est.name||ak==='_default')continue;var as=_allWhStf[ak]&&_allWhStf[ak].staff;if(!as)continue;for(var j=0;j<sKeys.length;j++){if(as[sKeys[j]]===rn)return ak+'·'+_roleNms[sKeys[j]];}}
return '';
}
function mkStfOpts(cur,slotK){return '<option value="">（未委任）</option>'+rosterNames.map(function(rn){var busy=findStaffBusy(rn,slotK);return '<option value="'+esc(rn)+'"'+(cur===rn?' selected':'')+(busy?' disabled':'')+'>'+esc(rn)+(busy?'（已任:'+esc(busy)+'）':'')+'</option>';}).join('');}
var pubSelCnt=Object.keys(state.selPub).filter(function(k){return state.selPub[k]&&wh.pub[k];}).length;
var privOutSelCnt=Object.keys(state.selPrivOut).filter(function(k){return state.selPrivOut[k]&&wh.priv[k];}).length;
var privInSelCnt=Object.keys(state.selPrivIn).filter(function(k){return state.selPrivIn[k]&&bagArr[k]&&!state.privInDone[k];}).length;
var availBagCnt=bagArr.filter(function(_,bi){return !state.privInDone[bi];}).length;
subBody='<div class="eld-cf-box" style="margin-bottom:6px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><strong style="color:#ffe082;font-size:10.5px;">📦 公仓 · '+esc(est.name)+'产业存货（零Token · 远程可结算变现）</strong><button type="button" class="eld-cf-sbtn pri" data-cf-act="wh-harvest"'+(harvLocked?' disabled':'')+' style="padding:2px 7px;font-size:9.5px;'+(harvLocked?'opacity:.5;cursor:not-allowed;':'')+'">'+(harvLocked?'✅ 本周已入库':'📥 结算本周产出')+'</button></div>'
+(wh.pub.length?('<div style="display:flex;flex-wrap:wrap;gap:3px;margin-bottom:4px;"><button type="button" class="eld-cf-sbtn" data-cf-act="wh-pub-all" style="padding:1px 6px;font-size:9px;">☑ 全选/取消</button><button type="button" class="eld-cf-sbtn" data-cf-act="wh-pub-bsell"'+(pubSelCnt?'':' disabled')+' style="padding:1px 6px;font-size:9px;">💰批量变现('+pubSelCnt+')</button><button type="button" class="eld-cf-sbtn" data-cf-act="wh-pub-btake"'+(pubSelCnt&&atEst?'':' disabled')+' style="padding:1px 6px;font-size:9px;">🎒批量支取('+pubSelCnt+')</button><button type="button" class="eld-cf-sbtn pri" data-cf-act="wh-pub-bship"'+(pubSelCnt&&hasTradeAsset?'':' disabled')+' style="padding:1px 6px;font-size:9px;">🚢批量调拨('+pubSelCnt+')</button></div>'+wh.pub.map(function(it,idx){return '<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;padding:3px 0;border-bottom:1px dashed #2e2618;font-size:9.5px;"><label style="display:flex;align-items:center;gap:4px;cursor:pointer;min-width:0;"><input type="checkbox" data-wh-ck="pub:'+idx+'"'+(state.selPub[idx]?' checked':'')+'><span>'+esc(it.n)+' <b style="color:#ffe082;">×'+it.q+'</b> <span style="color:#8f856d;">('+fmtMoney(it.v*it.q)+')</span></span></label><div style="display:flex;gap:2px;flex-shrink:0;"><button type="button" class="eld-cf-sbtn" data-wh-pub="sell:'+idx+'" style="padding:1px 4px;font-size:8.5px;">💰</button><button type="button" class="eld-cf-sbtn" data-wh-pub="take:'+idx+'"'+(atEst?'':' disabled title="支取实物进随身行囊须亲临本地"')+' style="padding:1px 4px;font-size:8.5px;'+(atEst?'':'opacity:.4;')+'">🎒</button><button type="button" class="eld-cf-sbtn pri" data-wh-pub="ship:'+idx+'"'+(hasTradeAsset?'':' disabled title="需名下有商行或舰船"')+' style="padding:1px 4px;font-size:8.5px;'+(hasTradeAsset?'':'opacity:.4;')+'">🚢</button></div></div>';}).join('')):'<div style="font-size:9.5px;color:#8a7a55;">公仓暂无未变现货物（每周可点击右上角「结算本周产出」一次！）</div>')+'</div>'
+'<div class="eld-cf-box" style="margin-bottom:6px;border-color:#8a6d3b;">'
+'<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;margin-bottom:4px;"><strong style="color:#ffe082;font-size:10.5px;">'+(est.kind==='drg'?'🐉 宝窟金库（可直接用于建设龙巢设施）':est.kind==='lair'?'👹 魔窟黑窖金库（可直接用于扩建魔巢设施）':'💰 资产金库（建房自动优先扣除）')+'</strong><span style="font-size:10.5px;color:#9be0a8;">存金：<b style="color:#ffe082;">'+(wh.gold||0)+' 金</b>｜随身可存：<b>'+walletAvail+' 金</b></span></div>'
+(!atEst?'<div style="font-size:8.5px;color:#ffb74d;margin-bottom:4px;">🔒 现钱随身携带，仅亲临本领地时可存入/提取现款（远程仍可领周收益及查看存金）。</div>':'')
+'<div style="display:flex;flex-wrap:wrap;gap:4px;">'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="wh-gold-in10"'+(atEst&&walletAvail>=10?'':' disabled')+' style="padding:2px 6px;font-size:9px;">📥 存10金</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="wh-gold-in50"'+(atEst&&walletAvail>=50?'':' disabled')+' style="padding:2px 6px;font-size:9px;">📥 存50金</button>'
+'<button type="button" class="eld-cf-sbtn pri" data-cf-act="wh-gold-inall"'+(atEst&&walletAvail>0?'':' disabled')+' style="padding:2px 6px;font-size:9px;">📥 全存随身金</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="wh-gold-out10"'+(atEst&&(wh.gold||0)>=10?'':' disabled')+' style="padding:2px 6px;font-size:9px;">📤 取10金</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="wh-gold-out50"'+(atEst&&(wh.gold||0)>=50?'':' disabled')+' style="padding:2px 6px;font-size:9px;">📤 取50金</button>'
+'<button type="button" class="eld-cf-sbtn" data-cf-act="wh-gold-outall"'+(atEst&&(wh.gold||0)>0?'':' disabled')+' style="padding:2px 6px;font-size:9px;">📤 全部取出</button>'
+'</div><div style="font-size:8.8px;color:#a89a74;margin-top:3px;">提示：公仓变现所得金币自动直接计入本金库（无需出窗即可立刻用于兴建建筑），兴建建筑时系统优先消耗金库金币，不足再由随身金币补足。</div></div>'
+'<div class="eld-cf-box" style="margin-bottom:6px;"><div style="color:#a8ebd8;font-weight:bold;font-size:10.5px;margin-bottom:4px;">'+(est.kind==='drg'?'🧳 宝窟珍藏私仓（自由存取装备与奇珍 · 点击[取出]即可拿回行囊）':est.kind==='lair'?'👹 魔窟密窖私仓（自由存取战利品与珍稀装备 · 点击[取出]拿回行囊）':'🔐 私仓 · 领主私人宝库（支持单件[取出]/[存入]与批量全取）')+'</div>'
+(!atEst?'<div style="font-size:8.5px;color:#ffb74d;margin-bottom:4px;">🔒 实物须亲临本地存取（远程可查阅存品清单）。</div>':'')
+'<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:3px;flex-wrap:wrap;"><span style="font-size:9.5px;color:#bfb086;">私库存品（'+wh.priv.length+'件 · 💾即存即保不吞物）：</span><div style="display:flex;gap:3px;"><button type="button" class="eld-cf-sbtn" data-cf-act="wh-priv-bout"'+(atEst&&privOutSelCnt?'':' disabled')+' style="padding:1px 6px;font-size:9px;">🎒批量取出('+privOutSelCnt+')</button><button type="button" class="eld-cf-sbtn pri" data-cf-act="wh-priv-allout"'+(atEst&&wh.priv.length?'':' disabled')+' style="padding:1px 6px;font-size:9px;">🎒一键全取</button></div></div>'
+(wh.priv.length?'<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px;">'+wh.priv.map(function(pi,idx){return '<span style="display:inline-flex;align-items:center;gap:3px;background:#141a18;border:1px solid '+(state.selPrivOut[idx]?'#66d1b6':'#2f4740')+';border-radius:2px;padding:2px 5px;font-size:9px;"><label style="display:inline-flex;align-items:center;gap:3px;cursor:pointer;margin:0;"><input type="checkbox" data-wh-ck="pout:'+idx+'"'+(state.selPrivOut[idx]?' checked':'')+'><span>'+esc(pi)+'</span></label><button type="button" class="eld-cf-sbtn" data-wh-priv-out="'+idx+'"'+(atEst?'':' disabled')+' style="padding:1px 5px;font-size:8.5px;margin-left:3px;color:#9be0a8;border-color:#3f7a68;'+(atEst?'':'opacity:.4;')+'">取出</button></span>';}).join('')+'</div>':'<div style="font-size:9px;color:#7a705a;margin-bottom:5px;">私仓空空如也</div>')
+'<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:3px;flex-wrap:wrap;"><span style="font-size:9.5px;color:#bfb086;">当前行囊（可存'+availBagCnt+'件）：</span><div style="display:flex;gap:3px;"><button type="button" class="eld-cf-sbtn" data-cf-act="wh-priv-bin"'+(atEst&&privInSelCnt?'':' disabled')+' style="padding:1px 6px;font-size:9px;">📥批量存入('+privInSelCnt+')</button><button type="button" class="eld-cf-sbtn pri" data-cf-act="wh-priv-allin"'+(atEst&&availBagCnt?'':' disabled')+' style="padding:1px 6px;font-size:9px;">📥一键全存</button></div></div>'
+(bagArr.length?'<div style="display:flex;flex-wrap:wrap;gap:4px;">'+bagArr.map(function(bi,idx){var usedP=!!state.privInDone[idx];return '<span style="display:inline-flex;align-items:center;gap:3px;background:#17130d;border:1px solid '+(usedP?'#332b1c':(state.selPrivIn[idx]?'#c9a24a':'#4a3d26'))+';border-radius:2px;padding:2px 5px;font-size:9px;'+(usedP?'opacity:.4;':'')+'"><label style="display:inline-flex;align-items:center;gap:3px;margin:0;'+(usedP?'':'cursor:pointer;')+'"><input type="checkbox" data-wh-ck="pin:'+idx+'"'+(state.selPrivIn[idx]&&!usedP?' checked':'')+(usedP?' disabled':'')+'><span>'+(usedP?'✓ ':'')+esc(bi)+'</span></label>'+(!usedP?'<button type="button" class="eld-cf-sbtn" data-wh-priv-in="'+idx+'"'+(atEst?'':' disabled')+' style="padding:1px 5px;font-size:8.5px;margin-left:3px;color:#ffe082;border-color:#8a6d3b;'+(atEst?'':'opacity:.4;')+'">存入</button>':'')+'</span>';}).join('')+'</div>':'<div style="font-size:9px;color:#7a705a;">当前行囊为空</div>')+'</div>'
+'<div class="eld-cf-box"><div style="color:#f3d27a;font-weight:bold;font-size:10.5px;margin-bottom:4px;">👥 留守人事委任槽（含伴侣/队友/仆从/亲眷 · 大账房+12%收｜总管家+3'+kLbl.mor+'｜守备教头Lv+2）</div>'
+'<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;font-size:9.5px;">'
+'<div><div style="color:#bfb086;margin-bottom:2px;">'+(est.kind==='prt'?'⚓ 港务总管(+15%关税泊位)':est.kind==='sea'?'🧭 总舵手(+12%利·闪+10%)':est.kind==='lair'?'🗝️ 黑窖军师(+12%周收)':'大账房(+12%周收)')+'</div><select class="eld-cf-inp" id="cf-stf-acct" style="margin:0;padding:3px;">'+mkStfOpts(wh.staff.acct,'acct')+'</select></div>'
+'<div><div style="color:#bfb086;margin-bottom:2px;">'+(est.kind==='prt'?'🔧 船坞大匠(港建-20%·修+30%)':est.kind==='sea'?'⚓ 水手长(+3士气·水手+2级)':est.kind==='lair'?'🔥 巢穴大萨满(+3周魔威)':'总管家(+3周'+kLbl.mor+')')+'</div><select class="eld-cf-inp" id="cf-stf-stew" style="margin:0;padding:3px;">'+mkStfOpts(wh.staff.stew,'stew')+'</select></div>'
+'<div><div style="color:#bfb086;margin-bottom:2px;">'+(est.kind==='prt'?'🛡️ 缉私水师长(水师Lv+2·禁走私)':est.kind==='sea'?'💣 首席炮长(炮伤+15%·暴15%)':est.kind==='lair'?'⚔️ 督战头目(巢卫Lv+2)':'守备教头(战力Lv+2)')+'</div><select class="eld-cf-inp" id="cf-stf-drill" style="margin:0;padding:3px;">'+mkStfOpts(wh.staff.drill,'drill')+'</select></div>'
+'</div></div>';
}
var estBody='<div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH+''+estSelH+subTabs+subBody
+'<div class="eld-cf-box" style="margin-top:6px;"><div style="font-size:10px;color:#f3d27a;margin-bottom:4px;">📋 本次拟变更：'+(state.eChanges.length?esc(state.eChanges.slice(-5).join('；')):'暂无改动（可直接生成本周账本汇总）')+(state.eCostG>0?'｜需耗建设费 '+state.eCostG+' 金':'')+'</div>'
+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;"><button type="button" class="eld-cf-btn" data-cf-act="est-report">📜 生成资产与仓库同步报告</button><button type="button" class="eld-cf-sbtn" data-cf-act="est-reset">↺ 重置未提交改动</button></div>'
+(state.report?'<div class="eld-cf-rep"><pre>'+esc(state.report)+'</pre><div class="eld-cf-acts"><button type="button" class="eld-cf-sbtn pri" data-cf-act="fill">📋 填入输入框</button><button type="button" class="eld-cf-sbtn" data-cf-act="send">⚡ 填入并发送</button><button type="button" class="eld-cf-sbtn" data-cf-act="cart-add" style="border-color:#c9a24a;color:#ffe680;">🧺 加入暂存单</button></div></div>':'')+'</div>';
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">'+kLbl.ic+' 艾尔德兰 · '+kLbl.ttl+'</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+estBody+_cartBarH+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭</button></div>'):(estBody+_cartBarH))+'</div>');
return;
}
var rec=getActiveRec(),bodyH='';
if(state.tab==='custom'){
var tpl=CUSTOM_TEMPLATES[state.cTier]||CUSTOM_TEMPLATES[1];
bodyH='<div class="eld-cf-box" style="margin-bottom:6px;"><div style="font-size:10px;color:#e3c16f;margin-bottom:4px;">📐 自定义蓝图推演（严守品阶锁死、数值守恒与底材等价）</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;"><select class="eld-cf-inp" id="cf-ctype">'+CRAFTS.slice(0,6).map(function(c){return '<option value="'+c.k+'"'+(c.k===state.cType?' selected':'')+'>工艺：'+c.t+'</option>';}).join('')+'</select><select class="eld-cf-inp" id="cf-ctier">'+[0,1,2,3].map(function(t){return '<option value="'+t+'"'+(t===state.cTier?' selected':'')+'>目标：'+TIER_NAMES[t]+'</option>';}).join('')+'</select></div><input class="eld-cf-inp" id="cf-cname" placeholder="输入自创造物名（如：【精铸】苍银细剑）" value="'+esc(state.cName)+'"><input class="eld-cf-inp" id="cf-cdesc" placeholder="期望特性（限同阶标准：'+esc(tpl.spec)+'）" value="'+esc(state.cDesc)+'"><div style="font-size:9.5px;color:#a6956c;margin-top:4px;">等价底材模板：'+tpl.mats.map(function(m){return m[0]+'×'+m[1]+(m[2]?'[核心]':'');}).join(' + ')+'</div></div>';
}else if(state.tab==='enchant'){
var _etgs=getEncTargets(st),_curT=_etgs.find(function(x){return x.k===state.encSlot;})||_etgs[0];
var _allEnc=RECIPES.enchant||[];
if(state.encMode==='target'){
  var _catItems=_allEnc.map(function(r,i){return {r:r,i:i};}).filter(function(x){return x.r.cat===state.encCat;});
  if(_catItems.length&&!_catItems.some(function(x){return x.i===state.selIdx;})){state.selIdx=_catItems[0].i;rec=_allEnc[state.selIdx];}
}
var _eqCardsH=_etgs.map(function(tg){
  var inf=tg.info,slotStr=inf.empty?'空槽':(inf.maxSlots>0?(inf.tags.length+'/'+inf.maxSlots+'槽'):(inf.tier==='凡铁'?'0槽·可升阶':'—'));
  var insStr=inf.empty?'未装备':(inf.tags.length?('铭文：'+inf.tags.join('·')):(inf.gems.length?('镶：'+inf.gems.join('·')):'尚无铭文'));
  return '<button type="button" class="eld-enc-eqcard'+(tg.k===state.encSlot?' on':'')+'" data-enc-slot="'+tg.k+'"><div class="eld-enc-eqtop"><span>'+tg.lbl+'</span><span class="eld-enc-eqslot">'+slotStr+'</span></div><div class="eld-enc-eqnm" title="'+esc(inf.raw)+'">'+esc(inf.baseName)+'</div><div class="eld-enc-eqins">'+esc(insStr)+'</div></button>';
}).join('');
var _modeH='<div class="eld-enc-modes">'
  +'<button type="button" class="eld-enc-mbtn'+(state.encMode==='target'?' on':'')+'" data-enc-mode="target"><b>🎯 催化剂定向刻写（100% 锁定）</b>通用魔晶 + 对应催化剂精准刻出目标词条</button>'
  +'<button type="button" class="eld-enc-mbtn blind'+(state.encMode==='blind'?' on':'')+'" data-enc-mode="blind"><b>🎲 灵感盲刻（省催化剂 · 抽签）</b>仅耗完整魔晶+墨水，随机觉醒1条适用铭文</button>'
  +'</div>';
var _midH='';
if(state.encMode==='blind'){
  var _bPool=getBlindPool(state.encSlot,myTier);
  _midH='<div class="eld-enc-prev" style="border-color:#7c56b8;"><div class="eld-enc-sttl" style="color:#dfc2ff;"><span>🎲 灵感盲刻词条池（针对：'+esc(_curT.lbl)+'）</span><span>共 '+_bPool.length+' 条候选</span></div>'
    +'<div style="font-size:9.5px;color:#d6c7ed;line-height:1.5;">可随机觉醒：'+(_bPool.length?_bPool.map(function(x){return '【'+esc(x.tag)+'】';}).join(' '):'请先切换至 主手 / 副手 / 防具 槽位进行盲刻')+'</div>'
    +'<div style="font-size:9px;color:#a896c7;margin-top:3px;">※ 盲刻自动避开该装备已刻词条；消耗 完整魔晶×1 + 魔导墨水×1（14MP·100分），性价比极高！</div></div>';
}else{
  var _catsH='<div class="eld-enc-cats">'+ENC_CATS.map(function(c){
    return '<button type="button" class="eld-enc-cat'+(c.k===state.encCat?' on':'')+'" data-enc-cat="'+c.k+'">'+c.t+'</button>';
  }).join('')+'</div>';
  var _catList=_allEnc.map(function(r,idx){return {r:r,idx:idx};}).filter(function(x){return x.r.cat===state.encCat;});
  var _cardsH='<div class="eld-enc-grid">'+_catList.map(function(item){
    var r=item.r,idx=item.idx,locked=(r.tier>=1&&myTier===0)||(r.tier>myTier+1);
    var mHtml=r.mats.map(function(m){var hv=bagHas(bag,m[0]),ok=(hv>=m[1]||state.ignoreBag);return '<span class="'+(ok?'ok':'no')+'">'+esc(m[0])+'×'+m[1]+(state.ignoreBag?'':'('+hv+')')+'</span>';}).join(' + ');
    var hasDup=r.tag&&_curT.info.tags.indexOf(r.tag)!==-1;
    var badges=(r.isNew?'<span class="eld-enc-badge new">NEW</span>':'')+(hasDup?'<span class="eld-enc-badge warn">已刻</span>':'');
    return '<div class="eld-enc-card'+(idx===state.selIdx?' sel':'')+(locked?' lock':'')+'" data-cf-idx="'+idx+'"><div class="eld-enc-ctop"><span class="eld-enc-cname">'+esc(r.n.replace(/^[^：]+：/,''))+badges+'</span><span class="eld-enc-ctag">'+(r.gemSocket?'镶嵌':TIER_NAMES[r.tier])+'·'+r.mp+'MP</span></div><div class="eld-enc-cout">'+esc(r.out)+'</div><div class="eld-enc-cmats">催化剂：'+mHtml+'</div></div>';
  }).join('')+'</div>';
  var _gemH=(rec&&rec.gemSocket)?('<div class="eld-enc-gembar"><div style="width:100%;font-size:9.5px;color:#e5ceff;font-weight:bold;margin-bottom:2px;">💎 选择本次镶入饰品的宝石（自动写入报告并同步战斗实算）：</div>'+ENC_GEMS.map(function(g){
    var hvG=bagHas(bag,g.n);
    return '<button type="button" class="eld-enc-gem'+(state.encGem===g.n?' on':'')+'" data-enc-gem="'+g.n+'">'+g.n+'（'+g.fx+(state.ignoreBag?'':'｜余'+hvG)+'）</button>';
  }).join('')+'</div>'):'';
  _midH=_catsH+_cardsH+_gemH;
}
var _prevObj=state.encMode==='blind'?{ok:!_curT.info.empty,next:_curT.info.baseName+'（'+(_curT.info.tags.concat(['🎲随机新铭文']).join('·'))+'）',warn:_curT.info.empty?'请先选择一件已装备的武器/副手/防具':(_curT.info.tier==='凡铁'?'⚠️ 【凡铁】为0槽，建议先升阶至【精铸】再刻写':'')}:buildEncPreview(_curT.info,rec,state.encGem,'');
var _prevH='<div class="eld-enc-prev"><div class="eld-enc-sttl"><span>③ 🔮 星辉刻阵成品预览（'+esc(_curT.field)+'）</span><span style="color:#a99974;font-weight:normal;">'+(state.encMode==='blind'?'掷骰成功自动揭晓词条':'精准同步 MVU 括号后缀')+'</span></div>'
  +'<div class="eld-enc-prow"><span class="eld-enc-old">'+esc(_curT.info.raw)+'</span><span class="eld-enc-arr">➔</span><span class="eld-enc-new">'+esc(_prevObj.next||'请选择目标武装')+'</span></div>'
  +(_prevObj.warn?'<div class="eld-enc-warn">'+esc(_prevObj.warn)+'</div>':'')+'</div>';
bodyH='<div class="eld-enc-hero"><div class="eld-enc-sttl"><span>① 锁定附魔对象（点击自动匹配槽位与词条）</span><span style="color:#b999ff;font-weight:normal;">V7.9.0 星辉铭文台</span></div><div class="eld-enc-eqbar">'+_eqCardsH+'</div></div>'
  +_modeH+_midH+_prevH;
}else{
var list=RECIPES[state.tab]||[];
var _fgFiltH='';
if(state.tab==='forge'){
  var _fCats=[{k:'all',t:'全部'},{k:'weapon',t:'⚔️ 主手兵器'},{k:'offhand',t:'🛡️ 盾牌与副手'},{k:'armor',t:'🥋 重甲与马具'},{k:'acc',t:'💎 饰品与工具'}];
  _fgFiltH='<div class="eld-fg-filt">'+_fCats.map(function(fc){return '<button type="button" class="eld-fg-fbtn'+(state.forgeCat===fc.k?' on':'')+'" data-fg-cat="'+fc.k+'">'+fc.t+'</button>';}).join('')+'</div>';
}
bodyH=_fgFiltH+'<div class="eld-cf-list">'+list.map(function(r,idx){
if(state.tab==='forge'&&!matchForgeCat(r,state.forgeCat))return '';
var locked=(r.tier>=1&&myTier===0)||(r.tier>myTier+1);
var mHtml=r.mats.map(function(m){
var hv=bagHas(bag,m[0]),ok=(hv>=m[1]||state.ignoreBag);
return '<span class="'+(ok?'ok':'no')+'">'+esc(m[0])+'×'+m[1]+(state.ignoreBag?'':'('+hv+')')+'</span>';
}).join(' + ');
return '<div class="eld-cf-item'+(idx===state.selIdx?' sel':'')+(locked?' lock':'')+'" data-cf-idx="'+idx+'"><div class="eld-cf-itop"><span class="eld-cf-inm">'+esc(r.n)+'</span><span class="eld-cf-itag">'+(r.gemSocket?'镶嵌':r.repair?'修缮':TIER_NAMES[r.tier])+' · '+r.mp+'MP</span></div><div class="eld-cf-imats">材料：'+mHtml+'<br>效果：'+esc(r.out)+'</div></div>';
}).join('')+'</div>';
}
var od=calcOdds(rec,myTier,hasHoly);
var matsOk=!rec||state.ignoreBag||rec.mats.every(function(m){return bagHas(bag,m[0])>=m[1];});
var effMp=rec?Math.max(1,Math.round(rec.mp*(state._mpCut||1))):0;
var mpOk=!rec||(curMp>=effMp);
var canGo=!od.blocked&&matsOk&&mpOk;
var rateTxt=od.blocked?('⛔ '+od.blocked):(rec&&rec.gemSocket?'💎 100% 稳定镶嵌/无损换珠（无失败风险）':rec&&rec.repair?'🎯 100% 稳定修缮（无失败风险）':('🎯 成功率 '+od.fin+'%（大成功 '+od.crit+'%'+(od.canBoom?'｜≥86炸炉':'')+'）'));
var rateBox='<div class="eld-cf-box"><div class="eld-cf-rate"><span>当前选中：<strong style="color:#ffe082;">'+esc(rec?rec.n:'无')+'</strong></span><span style="color:'+(od.blocked?'#ff8a80':od.fin>=75?'#9be0a8':od.fin>=50?'#ffd54f':'#ffab91')+';font-weight:bold;">'+rateTxt+'</span></div><div class="eld-cf-opts">'+
(!(rec&&(rec.repair||rec.gemSocket))?'<label><input type="checkbox" data-cf-opt="boost"'+(state.useBoost?' checked':'')+((od.base>=95||(boostCnt<=0&&!state.ignoreBag))?' disabled':'')+'> 投入【'+cMeta.boost+'】'+(od.base>=95?'(已达上限无需增幅)':'(+15%'+(state.ignoreBag?'':'｜余'+boostCnt)+')')+'</label>':'')+
(od.canBoom?'<label><input type="checkbox" data-cf-opt="charm"'+(state.useCharm?' checked':'')+(charmCnt<=0&&!state.ignoreBag?' disabled':'')+'> 【宗师保底护符】(防炸炉'+(state.ignoreBag?'':'｜余'+charmCnt)+')</label>':'')+
'<label><input type="checkbox" data-cf-opt="ignoreBag"'+(state.ignoreBag?' checked':'')+'> 现买/借用现场材料</label>'+((function(){var rns=[];['伴侣','队友','仆从','亲眷','奴隶','坐骑'].forEach(function(rk){(Array.isArray(st[rk])?st[rk]:[]).forEach(function(rs){var n=String(rs).split('{')[0].trim();if(n&&rns.indexOf(n)===-1)rns.push(n);});});return rns.length?('<label style="display:inline-flex;align-items:center;gap:4px;">'+(rec&&rec.repair?'🔧 修缮对象：':'🎁 赠予：')+'<select id="cf-gift" style="background:#120f0a;color:#ffe082;border:1px solid #594a2e;font-size:10px;padding:1px 4px;"><option value="">'+(rec&&rec.repair?'主角自身装备(武器/防具/马铠)':'自用入行囊')+'</option>'+rns.map(function(n){return '<option value="'+esc(n)+'"'+(state.giftTo===n?' selected':'')+'>'+esc(n)+(rec&&rec.repair?'的装备':'换装')+'</option>';}).join('')+'</select></label>'):'';})())+'</div>'+
'<button type="button" class="eld-cf-btn" data-cf-act="roll"'+(canGo?'':' disabled')+'>'+(od.blocked?'⛔ 阶位不足':!matsOk?'📦 行囊原料不足（可勾选现买材料）':!mpOk?'💧 魔力不足（需 '+effMp+' MP，当前 '+curMp+'）':(rec&&rec.gemSocket?'💎 执行宝石镶嵌/换珠（耗 '+effMp+'MP · '+rec.min+'分）':rec&&rec.repair?'🔧 执行兵甲修缮（耗 '+effMp+'MP · '+rec.min+'分）':'🔥 启动工坊掷骰制作（耗 '+effMp+'MP · '+rec.min+'分）'))+'</button>'+
(state.report?'<div class="eld-cf-rep"><div style="color:#f3d27a;font-weight:bold;font-size:11px;">📜 工艺造物结算报告</div><pre>'+esc(state.report)+'</pre><div class="eld-cf-acts"><button type="button" class="eld-cf-sbtn pri" data-cf-act="fill">📋 填入输入框</button><button type="button" class="eld-cf-sbtn" data-cf-act="send">⚡ 填入并发送</button><button type="button" class="eld-cf-sbtn" data-cf-act="cart-add" style="border-color:#c9a24a;color:#ffe680;">🧺 加入暂存单</button></div></div>':'')+
'</div>';
var innerBody='<div class="eld-cf-meta"><span class="eld-cf-pill">阶位：'+tierLbl+'</span><span class="eld-cf-pill">MP：'+curMp+'</span>'+(clvCombo?'<span class="eld-cf-pill ok" style="border-color:#f0c960;color:#fff2b2;">'+esc(clvCombo)+(state._comboBonus?' +8%':'')+'</span>':'')+'<span class="eld-cf-pill'+(hasHoly?' ok':'')+'">'+(hasHoly?'🏛️ 圣地/本族/自家工坊 +15%':'🏕️ 常规场地 +0%')+'</span></div><div class="eld-cf-tabs">'+tabsH+'</div>'+_extraTabsH+''+bodyH+rateBox;
var _hlBox='<div class="eld-cf-box" style="border-color:#c9a24a;background:#171309;margin-top:6px;">'+'<div style="font-size:11px;font-weight:bold;color:#ffe082;margin-bottom:4px;">⚜️ 传家本命武装铭刻（1%耐久永不碎裂 · 自家工坊免费修）</div>'+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:4px;">'+'<select id="cf-hl-slot" class="eld-cf-inp"><option value="w">⚔️ 武器：'+esc(st.武器||'空手')+'</option><option value="a">🛡️ 防具：'+esc(st.防具||'无')+'</option></select>'+'<input id="cf-hl-name" class="eld-cf-inp" placeholder="传家赐名（如：霜焰玫瑰枪）"></div>'+'<input id="cf-hl-motto" class="eld-cf-inp" style="margin-bottom:5px;" placeholder="铭刻誓言 / 斩敌记名（如：斩深渊魔龙于雪脊·护双界所爱）">'+'<button type="button" class="eld-cf-sbtn" data-cf-act="craft-heirloom" style="width:100%;border-color:#d4af37;color:#ffe680;">⚜️ 生成【传家本命铭刻】工坊指令（耗星辉秘银×2+高纯魔晶×2+80金）</button></div>';
innerBody+=_hlBox;
_renderHost('<div class="eld-cf-wrap"><div class="eld-cf-hd"><span class="eld-cf-tt">⚒️ 艾尔德兰 · 交互工艺工坊</span>'+(isModal?'<button type="button" class="eld-cf-x" data-cf-act="close">✕ 关闭</button>':'<span class="eld-cf-pill">'+esc(state.fac||'现场工坊')+'</span>')+'</div>'+(isModal?('<div class="eld-cf-scroll">'+innerBody+_cartBarH+'</div><div class="eld-cf-foot"><button type="button" class="eld-cf-foot-btn" data-cf-act="close">收 起 并 关 闭 工 坊</button></div>'):(innerBody+_cartBarH))+'</div>');
}
function stopAutoFish(){if(state.fTimer){clearInterval(state.fTimer);state.fTimer=null;}state.fAuto=false;}
function doOneFishCast(){
var st=getLatestStat(),bag=countBag(st),fs=loadFishSt(st),rod=detectRod(st),curMin=parseGameMin(st.时间||''),hasFat=/垂钓疲惫/.test(st.状态||'');
if(fs.stam<=0||hasFat){stopAutoFish();draw();return false;}
if(state.ignoreBag&&state.fRodOverride>=0){var ob=FISH_RODS[state.fRodOverride]||FISH_RODS[0];rod={hasRod:true,raw:ob.n,rank:state.fRodOverride,base:ob,seaLv:0,lureLv:0,calm:false};}
if(!rod.hasRod&&!state.ignoreBag){stopAutoFish();draw();return false;}
var baitObj=FISH_BAITS.find(function(b){return b.k===state.fBait;})||FISH_BAITS[0];
if(!baitObj.free&&!state.ignoreBag){
var used=state.fUsedBaits[baitObj.n]||0,hv=baitBagCnt(bag,baitObj);
if(hv-used<=0){stopAutoFish();state.fLogs.push('⚠️ '+baitObj.n+' 已耗尽，自动停止挂机！');draw();return false;}
state.fUsedBaits[baitObj.n]=used+1;
}else if(!baitObj.free){state.fUsedBaits[baitObj.n]=(state.fUsedBaits[baitObj.n]||0)+1;}
var hasLucky=Array.isArray(st.专长)&&st.专长.some(function(x){return String(x).indexOf('命运双骰')!==-1;});
var wthStr=(String(st.时间||'').split(/\s*[·•]\s*/)[2]||'晴');
var _wLoc2=(state.fac||'')+' '+(st.所在地||'');
var usePool=state.fPool==='inferno'?'inferno':(state.fPool==='sky'?'sky':(state.fPool==='rift'?'rift':(state.fPool==='normal'?'normal':(isInfernoWater(_wLoc2)?'inferno':(isSkyWater(_wLoc2)?'sky':(isRiftWater(_wLoc2)?'rift':'normal'))))));
var res=rollFishOnce(rod,baitObj,wthStr,hasLucky,usePool);
var hasReel2=bagHas(bag,'魔导自动渔轮')>0;
var cost=rod.calm?8:10,mins=Math.max(4,Math.round(baitObj.min*(rod.calm?0.8:1)*(hasReel2?0.85:1)));
fs.stam=Math.max(0,fs.stam-cost);
if(fs.stam<=0){fs.exhaustMin=curMin;stopAutoFish();}
saveFishSt(fs);
state.fCasts++;state.fMin+=mins;state.fExp+=res.exp;state.fVal+=res.val;state.fCatches.push(res);
if(res.kind==='fish')state.fLogs.push('🐟 ['+FISH_TNAME[res.tier]+'] '+res.name+' '+res.kg+'KG（值'+fmtMoney(res.val)+'｜+'+res.exp+'EXP）');
else state.fLogs.push('🎁✨ 惊喜海捞 ['+FISH_TNAME[res.tier]+'] '+res.name+'（+'+res.exp+'EXP）！');
if(fs.stam<=0)state.fLogs.push('⛔ 垂钓耐力已耗尽（0/100），进入 24 小时冷却 CD！');
draw();return fs.stam>0;
}
function buildFishReport(){
var st=getLatestStat(),fs=loadFishSt(st),rod=detectRod(st);
if(state.ignoreBag&&state.fRodOverride>=0){var ob=FISH_RODS[state.fRodOverride]||FISH_RODS[0];rod={hasRod:true,raw:ob.n+'（借用/现场）',rank:state.fRodOverride,base:ob,seaLv:0,lureLv:0,calm:false};}
var fishList=state.fCatches.filter(function(c){return c.kind==='fish';});
var itemList=state.fCatches.filter(function(c){return c.kind==='item';});
var baitLines=Object.keys(state.fUsedBaits).map(function(k){return k+'×'+state.fUsedBaits[k];});
var L=['【西幻垂钓结算报告 · 共垂钓 '+state.fCasts+' 竿】'];
var _wLoc3=(state.fac||'')+' '+(st.所在地||'');
var repPool=state.fPool==='inferno'?'inferno':(state.fPool==='sky'?'sky':(state.fPool==='rift'?'rift':(state.fPool==='normal'?'normal':(isInfernoWater(_wLoc3)?'inferno':(isSkyWater(_wLoc3)?'sky':(isRiftWater(_wLoc3)?'rift':'normal'))))));
L.push('垂钓水域：'+(state.fac||st.所在地||(repPool==='inferno'?'炽渊熔岩暗海':repPool==='sky'?'星陨悬庭·悬空天瀑':repPool==='rift'?'界隙天坠湖':'当前水域'))+(repPool==='inferno'?'（🔥炽渊熔岩暗海鱼池）':repPool==='sky'?'（☁️云海悬瀑鱼池）':repPool==='rift'?'（🌌界隙星液鱼池）':'')+'｜使用钓竿：'+rod.raw+'｜推进耗时：约 '+state.fMin+' 分钟');
L.push('剩余垂钓耐力：'+fs.stam+'/100'+(fs.stam<=0?'（⛔ 已归零！请在 /状态 写入「垂钓疲惫(CD24h)」，满24h前不可再钓）':''));
if(baitLines.length)L.push('消耗鱼饵：'+baitLines.join('、')+(state.ignoreBag?'（如现场采买请同步扣对应银币）':'（请从 /随身物品 扣除；若行囊记为「荧光海虾诱饵罐」则每罐折抵 3 份精良海虾磷光饵）'));
L.push('鱼获清单（整数KG计价｜总市值 '+fmtMoney(state.fVal)+'）：'+(fishList.length?fishList.map(function(f){return '['+FISH_TNAME[f.tier]+']'+f.name+'('+f.kg+'KG·值'+fmtMoney(f.val)+')';}).join('、'):'无'));
if(itemList.length)L.push('🎁 鱼类外惊喜海捞：'+itemList.map(function(it){return '['+FISH_TNAME[it.tier]+']'+it.name;}).join('、')+'（请存入 /随身物品）');
L.push('固定品阶经验总计：+'+state.fExp+' EXP（仅按品阶定额发放，不看重量不做百分比）');
L.push('请承接以上垂钓收获生动描写垂钓过程（若交付月钩岬悬赏栏或蔚蓝港收购请按对应溢价结算并更新 /任务），并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable> 同步时间、状态、行囊与经验变动。');
state.report=L.join('\n');draw();
}
host.onclick=function(ev){
var t=ev.target;if(t&&t.nodeType===3)t=t.parentElement;if(!t)return;

var esubEl=t.closest&&t.closest('[data-esub]');
if(esubEl){state.eSub=esubEl.getAttribute('data-esub');draw();return;}
var _fpBtn=t.closest&&t.closest('[data-cf-fpool]');
if(_fpBtn){state.fPool=_fpBtn.getAttribute('data-cf-fpool')||'auto';draw();return;}
var _fbBtn=t.closest&&t.closest('[data-cf-fbait]');
if(_fbBtn&&!_fbBtn.disabled){state.fBait=_fbBtn.getAttribute('data-cf-fbait')||'none';draw();return;}
var _wsBtn=t.closest&&t.closest('[data-cf-wsub]');
if(_wsBtn){state.wSub=_wsBtn.getAttribute('data-cf-wsub')||'hunt';state.report='';draw();return;}
var _wiBtn=t.closest&&t.closest('[data-cf-winm]');
if(_wiBtn){state.wSelInmate=_wiBtn.getAttribute('data-cf-winm')||'';state.report='';draw();return;}
var brPickEl=t.closest&&t.closest('[data-br-pick]');
if(brPickEl){
var stB=getLatestStat(),rB=parseAuthRoster(stB),uB=rB.find(function(x){return x.id===state.aTarget;})||rB[0];
var isPlB=(uB.id==='player_main'),curJB=uB.job,curLvB=uB.lv;
var bBase=curJB.replace(/[（(][^）)]*[）)]/g,'').trim(),bCore=bBase.replace(/^圣·/,'').trim();
var oldBrM=curJB.match(/[（(]([^）)]+)[）)]/),oldBrN=oldBrM?oldBrM[1].trim():'';
var newBrN=brPickEl.getAttribute('data-br-pick'),bDef=(BRANCH_DATA[bCore]||[]).find(function(x){return x.n===newBrN;});
if(bDef&&curLvB>=5){
var oldDef=oldBrN?(BRANCH_DATA[bCore]||[]).find(function(x){return x.n===oldBrN;}):null;
var gainSks=bDef.sks.filter(function(s){return curLvB>=s[0];}).map(function(s){return s[1];});
var rmSks=oldDef?oldDef.sks.map(function(s){return s[1];}):[];
state.report=[
'【✦ Lv.5 职业分支专精同步报告 · 对象：'+uB.name+'（'+uB.role+' · Lv.'+curLvB+'）】',
isPlB?('职业更新：/职业 replace 为「'+bBase+'（'+newBrN+'）」'+(oldBrN?'（切换分支请自 /财富/金币 扣除 20 金）':'（首次择定分支免费！）')):('伙伴折叠卡更新（'+uB.field+' 中 ['+uB.name+']）：将职业段更新为「'+uB.race+' · '+bBase+'（'+newBrN+'）」'+(oldBrN?'（切换分支扣 20 金）':'（首次择定分支免费！）')),
'分支克制特性：'+bDef.fx+'｜推荐兵器：'+bDef.w,
(isPlB?'领悟专属技（insert /技能）：':'写入 ['+uB.name+'] 技能段：')+gainSks.join('、'),
(rmSks.length?((isPlB?'移除旧分支专属技（remove /技能）：':'自 ['+uB.name+'] 技能段移除旧分支技：')+rmSks.join('、')):''),
'请承接以上 ['+uB.name+'] 的分支觉醒/切换仪式生动描写，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable> 同步'+(isPlB?'主角':'该伙伴折叠卡')+'的职业与技能变动。'
].filter(Boolean).join('\n');
draw();
}
return;
}
var nbrActEl=t.closest&&t.closest('[data-nbr-act]');
if(nbrActEl&&state.eObj){
var nPs=nbrActEl.getAttribute('data-nbr-act').split(':'),nKind=nPs[0],nIdx=parseInt(nPs[1],10);
var stN=getLatestStat(),nRaw=(Array.isArray(stN.邻领)?stN.邻领:[])[nIdx];
if(nRaw){
var nNm=String(nRaw).split('{')[0].trim(),_eN=state.eObj.name,_eK=state.eObj.kind;
if(nKind==='annex'){
var _nIn=String(nRaw).slice(String(nRaw).indexOf('{')+1).replace(/\}\s*$/,'').split(/[|｜]/);
var _wEng=topWin.__eldNpcWallet,_tObj=(_wEng&&typeof _wEng.getEstateTreasury==='function')?_wEng.getEstateTreasury(nNm,String(nRaw),_nIn[1]||''):null;
var _tParts=[];
if(_tObj){if(_tObj.g>0)_tParts.push('金币 +'+_tObj.g);if(_tObj.s>0)_tParts.push('银币 +'+_tObj.s);if(_tObj.sh>0)_tParts.push('圣辉币 +'+_tObj.sh);if(_tObj.r>0)_tParts.push('赤币 +'+_tObj.r);}
var _tLoot=_tParts.length?_tParts.join('、'):'府库已空';
state.eChanges.push('由【'+_eN+'】整军向同域邻领【'+nNm+'】发起【⚔️ 征伐吞并】战令（请按双方守备与领主战力触发 [BattleStart] 决战或迫降谈判；吞并成功后 100% 全额缴获其领地府库：'+_tLoot+'，严格按币种分账同步至 /财富/金币、/财富/银币、/财富/圣辉币、/财富/赤币，并将该领地从 /邻领 移除或并入名下 /不动资产）');
}else{
var _tAct=_eK==='drg'?'遣眷属商议龙域互市与魔晶易货':(_eK==='bld'?'遣血使商议暗夜血庭互市':(_eK==='lair'?'遣头目商议黑窖易货与掠道分账':(_eK==='prt'||_eK==='sea'?'派船队商议通航互市与免税泊位':'派使商议通商互市与余粮换货')));
var _aAct=_eK==='drg'?'提议龙域守望与雪线联防协定':(_eK==='bld'?'提议永夜暗影互助盟约':(_eK==='lair'?'提议荒野巢域互不侵犯协定':(_eK==='prt'||_eK==='sea'?'提议东海航路联合护航协定':'派使提议双边联防协定')));
state.eChanges.push('由【'+_eN+'】向同域邻领【'+nNm+'】'+(nKind==='trade'?_tAct:_aAct));
}
state.report='';draw();
}
return;
}
var sdcInvEl=t.closest&&t.closest('[data-sdc-inv]');
if(sdcInvEl&&state.eObj){
var sp=String(sdcInvEl.getAttribute('data-sdc-inv')||'').split('|'),sm=sp[0]||'',sl=sp[1]||'';
if(sm){
state.eChanges.push('由【'+state.eObj.name+'】遣专使持礼帖前往帝都七圣龙星环【'+sm+'】（'+sl+'）拜会建交，提议纳入邻领外交并开启通商联防');
state.report='';draw();
}
return;
}
var delClEl=t.closest&&t.closest('[data-del-claw]');
if(delClEl&&state.eObj){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var dci=parseInt(delClEl.getAttribute('data-del-claw'),10);
if(!isNaN(dci)&&state.eObj.customLaws&&state.eObj.customLaws[dci]){
var rmn=state.eObj.customLaws.splice(dci,1)[0];
var whRm=loadWhData(state.eObj.name);if(whRm.lawDetails&&whRm.lawDetails[rmn]){delete whRm.lawDetails[rmn];saveWhData(whRm,state.eObj.name);state.whDirty=true;}
state.eChanges.push('废除自定义法令【'+rmn+'】');state.report='';draw();
}
return;
}
var whPubEl=t.closest&&t.closest('[data-wh-pub]');
if(whPubEl&&state.eObj){
var wParts=whPubEl.getAttribute('data-wh-pub').split(':'),wAct=wParts[0],wIdx=parseInt(wParts[1],10),whD=loadWhData(state.eObj.name);
if(wAct==='take'&&!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var item=whD.pub[wIdx];
if(item){
if(wAct==='ship'){
var stSh=getLatestStat(),estsSh=normAssetArr(stSh&&stSh.不动资产).map(parseAssetObj).filter(Boolean);
var okTr=(state.eObj.kind==='shp')||estsSh.some(function(x){return x.kind==='shp';})||(normAssetArr(stSh&&stSh.不动资产).some(function(s){return /船员[：:]|周航运利[：:]/.test(s);}));
if(!okTr)return;
}
whD.pub.splice(wIdx,1);
var _addS=wAct==='sell'?(item.v*item.q):(wAct==='ship'?Math.round(item.v*item.q*1.6):0),_addG=Math.floor(_addS/100);
if(_addG>0)whD.gold=(whD.gold||0)+_addG;
saveWhData(whD,state.eObj.name);state.whDirty=true;state.selPub={};
var _addRem=_addS%100,_addNote=_addG>0?('其中'+_addG+'金已直入本地金库·勿重加/财富/金币'+(_addRem>0?'，仅零头+'+_addRem+'银请delta/财富/银币':'')):('+'+_addRem+'银请delta/财富/银币');
if(wAct==='sell'){state.eChanges.push('公仓变现【'+item.n+'×'+item.q+'】(总'+fmtMoney(_addS)+'：'+_addNote+')');}
else if(wAct==='take'){state.eChanges.push('自公仓支取【'+item.n+'×'+item.q+'】入 /随身物品');}
else if(wAct==='ship'){state.eChanges.push('公仓调拨【'+item.n+'×'+item.q+'】走自家商行/远洋高溢价售出(总'+fmtMoney(_addS)+'：'+_addNote+')');}
state.report='';draw();
}
return;
}
var whPinEl=t.closest&&t.closest('[data-wh-priv-in]');
if(whPinEl&&state.eObj){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var stW=getLatestStat(),bagW=(Array.isArray(stW.随身物品)?stW.随身物品:[]).filter(function(x){return x&&x!=='空'&&x!=='无';});
var biW=parseInt(whPinEl.getAttribute('data-wh-priv-in'),10),itNm=bagW[biW];
if(itNm&&!state.privInDone[biW]){state.privInDone[biW]=true;var whD2=loadWhData(state.eObj.name);whD2.priv.push(itNm);saveWhData(whD2,state.eObj.name);state.whDirty=true;state.eChanges.push('存入私仓【'+itNm+'】(请从 /随身物品 remove)');state.report='';draw();}
return;
}
var whPoutEl=t.closest&&t.closest('[data-wh-priv-out]');
if(whPoutEl&&state.eObj){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var poIdx=parseInt(whPoutEl.getAttribute('data-wh-priv-out'),10),whD3=loadWhData(state.eObj.name),poNm=whD3.priv[poIdx];
if(poNm){whD3.priv.splice(poIdx,1);saveWhData(whD3,state.eObj.name);state.whDirty=true;state.selPrivOut={};var stB0=getLatestStat(),bg0=(Array.isArray(stB0.随身物品)?stB0.随身物品:[]).filter(function(x){return x&&x!=='空'&&x!=='无';});bg0.forEach(function(x,xi){if(x===poNm&&state.privInDone[xi])delete state.privInDone[xi];});state.eChanges.push('自私仓支取【'+poNm+'】(请 insert 入 /随身物品)');state.report='';draw();}
return;
}
var ebldEl=t.closest&&t.closest('[data-ebld]');
if(ebldEl&&state.eObj){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var bk=ebldEl.getAttribute('data-ebld'),dir=parseInt(ebldEl.getAttribute('data-edir'),10)||0;
var bd=getBldList(state.eObj.kind).find(function(x){return x.k===bk;});
if(bd){
var ec0=calcAssetEcon(state.eObj,loadWhData(state.eObj.name)),curC=state.eObj.blds[bk]||0;
var effC=Math.max(1,Math.round(bd.cost*(ec0.hasQuarry&&bk!=='quarry'?0.85:1)*(ec0.facDisc||1)));
var origC=(state.eOrigBlds&&state.eOrigBlds[bk])||0;
var whB0=loadWhData(state.eObj.name),vGold0=whB0.gold||0,stG=getLatestStat(),curGold0=(stG.财富&&stG.财富.金币!=null)?Number(stG.财富.金币):0,pAvail0=Math.max(0,curGold0-state.eCostG-(state.eVaultNetIn||0)),availG0=pAvail0+vGold0;
var _addFlv=Math.max(1,Math.min(3,(state.eObj.bldLvs&&state.eObj.bldLvs[bk])||1)),_addMan=Math.round(bd.man*[1,1,1.6,2.3][_addFlv]);
if(dir>0&&ec0.freeMan>=_addMan&&availG0>=effC){
var fromV=Math.min(vGold0,effC),fromP=effC-fromV;
if(fromV>0){whB0.gold=vGold0-fromV;saveWhData(whB0,state.eObj.name);state.whDirty=true;state.eVaultSpend=(state.eVaultSpend||0)+fromV;}
state.eObj.blds[bk]=curC+1;if(state.eObj.kind==='sea'&&bk==='quarters')state.eObj.crewMax=(getTierDef('sea',state.eObj.assetLv||1).popMax||16)+(state.eObj.blds.quarters||0)*8;state.eCostG+=fromP;
state.eChanges.push('新建'+bd.n+'(-'+effC+'金'+(fromV>0?('：金库'+fromV+'金'+(fromP>0?'+随身'+fromP+'金':'')):'')+')');
}
else if(dir<0&&curC>0){
state.eObj.blds[bk]=curC-1;
if(curC>origC){
var refP=Math.min(state.eCostG,effC),refV=Math.min(state.eVaultSpend||0,effC-refP);
state.eCostG=Math.max(0,state.eCostG-refP);
if(refV>0){whB0.gold=(whB0.gold||0)+refV;saveWhData(whB0,state.eObj.name);state.whDirty=true;state.eVaultSpend=Math.max(0,(state.eVaultSpend||0)-refV);}
state.eChanges.push('撤回新建'+bd.n+'(+'+effC+'金)');
}else{state.eChanges.push('拆除'+bd.n);}
}
state.report='';draw();
}
return;
}
var erecEl=t.closest&&t.closest('[data-erec]');
if(erecEl&&state.eObj){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var _rp=String(erecEl.getAttribute('data-erec')||'').split(':'),_rType=_rp[0],_rN=parseInt(_rp[1],10)||0;
if(_rN>0){
var _whR=loadWhData(state.eObj.name),_ecR=calcAssetEcon(state.eObj,_whR),_stR=getLatestStat(),_wkR=getGameWeekId((_stR&&_stR.时间)||'');
var _rc=calcRecruitInfo(state.eObj,_whR,_ecR,_wkR);
var _vG=_whR.gold||0,_myG=(_stR&&_stR.财富&&_stR.财富.金币!=null)?Number(_stR.财富.金币):0,_pAv=Math.max(0,_myG-state.eCostG-(state.eVaultNetIn||0)),_avG=_pAv+_vG;
var _costR=0,_okR=false,_lblR='';
var _ecoR=(_ecR&&_ecR.eco)||getRaceEstateTrait(_stR,state.eObj,_whR);
if(_rType==='pop'){
_costR=_rN*_rc.popUnit;_okR=(_rc.popOkMor&&!_rc.foodBlocked&&_rc.popLeft>=_rN&&_avG>=_costR);
if(_okR){
state.eObj.pop+=_rN;
if(_wkR){if(_whR.recWeek!==_wkR){_whR.recWeek=_wkR;_whR.recPopUsed=0;_whR.recGuardUsed=0;}_whR.recPopUsed=(_whR.recPopUsed||0)+_rN;}
_lblR=(_ecoR.k==='undead'?'唤灵补仆 +':_ecoR.k==='construct'?'装配构装人手 +':_ecoR.k==='slime'?'凝胶分裂补仆 +':'花钱募民/雇员 +')+_rN+'人';
}
}else if((_rType==='gdl'||_rType==='gdm')&&state.eObj.kind!=='sea'){
var _isLoc=(_rType==='gdl');
_costR=_rN*(_isLoc?_rc.gdLocalUnit:_rc.gdMercUnit);
_okR=(_rc.gdOkMor&&!_rc.foodBlocked&&_rc.gdLeft>=_rN&&(!_isLoc||_ecR.freeMan>=_rN)&&_avG>=_costR);
if(_okR){
if(_isLoc)state.eObj.pop=Math.max(0,state.eObj.pop-_rN);
state.eObj.guardN=(state.eObj.guardN||0)+_rN;
if(state.eObj.guardTxt&&/\d+\s*人/.test(state.eObj.guardTxt))state.eObj.guardTxt=state.eObj.guardTxt.replace(/\d+\s*人/,state.eObj.guardN+'人');
else state.eObj.guardTxt=state.eObj.guardN+'人·Lv.'+(state.eObj.guardLv||5)+(_ecoR.k==='undead'?'骸骨卫队':_ecoR.k==='construct'?'构装卫队':'卫队');
if(_wkR){if(_whR.recWeek!==_wkR){_whR.recWeek=_wkR;_whR.recPopUsed=0;_whR.recGuardUsed=0;}_whR.recGuardUsed=(_whR.recGuardUsed||0)+_rN;}
_lblR=(_isLoc?(_ecoR.recLocLbl+' +'):(_ecoR.recMercLbl+' +'))+_rN+'人';
}
}
if(_okR){
var _fVR=Math.min(_vG,_costR),_fPR=_costR-_fVR;
if(_fVR>0){_whR.gold=_vG-_fVR;state.eVaultSpend=(state.eVaultSpend||0)+_fVR;}
saveWhData(_whR,state.eObj.name);state.whDirty=true;state.eCostG+=_fPR;
var _morPen='';
if(_rc.harshLaws.length){state.eObj.morale=Math.max(0,state.eObj.morale-2);_morPen='·苛政强募民心-2';}
state.eChanges.push(_lblR+'(-'+_costR+'金'+(_fVR>0?('：金库'+_fVR+'金'+(_fPR>0?'+随身'+_fPR+'金':'')):'')+_morPen+')');
state.report='';if(topWin.__eldSfx)topWin.__eldSfx.play('coin');draw();
}
}
return;
}
var elawEl=t.closest&&t.closest('[data-elaw-n]');
if(elawEl&&state.eObj){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var lcat=elawEl.getAttribute('data-elaw-cat'),ln=elawEl.getAttribute('data-elaw-n');
var cDef=getLawCats(state.eObj.kind).find(function(x){return x.cat===lcat;});
if(cDef){
var cNames=cDef.opts.map(function(o){return o.n;});
state.eObj.laws=state.eObj.laws.filter(function(x){return cNames.indexOf(x)===-1;});
state.eObj.laws.push(ln);state.eChanges.push('颁布【'+ln+'】');state.report='';draw();
}
return;
}
var grpEl=t.closest&&t.closest('[data-cf-grp]');
if(grpEl){stopAutoFish();var _gk=grpEl.getAttribute('data-cf-grp');state.tab=(state.grpMem&&state.grpMem[_gk])||(_gk==='biz'?'estate':(_gk==='adv'?'fish':(_gk==='journal'?'journal':'forge')));state.selIdx=0;state.report='';state.pendingShopCommit=null;if(state.tab==='dungeon')autoPickDungeon();if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var jsubEl=t.closest&&t.closest('[data-cf-jsub]');
if(jsubEl){state.jSub=jsubEl.getAttribute('data-cf-jsub')||'ov';if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var tabEl=t.closest&&t.closest('[data-cf-tab]');
if(tabEl){stopAutoFish();state.tab=tabEl.getAttribute('data-cf-tab');state.selIdx=0;state.report='';state.pendingShopCommit=null;if(state.tab==='dungeon')autoPickDungeon();if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var idxEl=t.closest&&t.closest('[data-cf-idx]');
if(idxEl){state.selIdx=parseInt(idxEl.getAttribute('data-cf-idx'),10)||0;state.report='';draw();return;}
var _encSlotEl=t.closest&&t.closest('[data-enc-slot]');
if(_encSlotEl){state.encSlot=_encSlotEl.getAttribute('data-enc-slot')||'w';var _tg0=getEncTargets(getLatestStat()).find(function(x){return x.k===state.encSlot;});if(_tg0&&state.encMode==='target'){state.encCat=_tg0.defCat;var _fi=(RECIPES.enchant||[]).findIndex(function(r){return r.cat===state.encCat;});if(_fi>=0)state.selIdx=_fi;}state.report='';if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var _encModeEl=t.closest&&t.closest('[data-enc-mode]');
if(_encModeEl){state.encMode=_encModeEl.getAttribute('data-enc-mode')||'target';state.report='';if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var _encCatEl=t.closest&&t.closest('[data-enc-cat]');
if(_encCatEl){state.encCat=_encCatEl.getAttribute('data-enc-cat')||'weapon';var _fi2=(RECIPES.enchant||[]).findIndex(function(r){return r.cat===state.encCat;});if(_fi2>=0)state.selIdx=_fi2;state.report='';if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var _encGemEl=t.closest&&t.closest('[data-enc-gem]');
if(_encGemEl){state.encGem=_encGemEl.getAttribute('data-enc-gem')||'红宝石';state.report='';draw();return;}
var _ptBtn=t.closest&&t.closest('[data-cf-ptheme]');
if(_ptBtn){var _ptv=_ptBtn.getAttribute('data-cf-ptheme')||'auto';if(topWin.__eldProseTheme&&typeof topWin.__eldProseTheme.set==='function')topWin.__eldProseTheme.set(_ptv);else{try{_stLsSet('eld_prose_theme',_ptv);}catch(e){}}if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var _locAutoBtn=t.closest&&t.closest('[data-cf-locauto]');
if(_locAutoBtn){if(topWin.__eldProseTheme&&typeof topWin.__eldProseTheme.setLocAuto==='function'){topWin.__eldProseTheme.setLocAuto(!topWin.__eldProseTheme.isLocAuto());}if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var _pfsBtn=t.closest&&t.closest('[data-cf-pfs]');
if(_pfsBtn){if(topWin.__eldProseTypo)topWin.__eldProseTypo.set({fs:parseFloat(_pfsBtn.getAttribute('data-cf-pfs')||'0')||0});if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var _plhBtn=t.closest&&t.closest('[data-cf-plh]');
if(_plhBtn){if(topWin.__eldProseTypo)topWin.__eldProseTypo.set({lh:parseFloat(_plhBtn.getAttribute('data-cf-plh')||'0')||0});if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var _pdcBtn=t.closest&&t.closest('[data-cf-pdc]');
if(_pdcBtn){if(topWin.__eldProseTypo){var _cg=topWin.__eldProseTypo.get();topWin.__eldProseTypo.set({dropcap:!_cg.dropcap});}if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var _wxBtn=t.closest&&t.closest('[data-cf-wxfx]');
if(_wxBtn){if(topWin.__eldWxFx)topWin.__eldWxFx.set(!topWin.__eldWxFx.isOn());if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var _chSubEl=t.closest&&t.closest('[data-ch-sub]');
if(_chSubEl){state.chSub=_chSubEl.getAttribute('data-ch-sub')||'devotion';state.report='';if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var _fgCatEl=t.closest&&t.closest('[data-fg-cat]');
if(_fgCatEl){state.forgeCat=_fgCatEl.getAttribute('data-fg-cat')||'all';var _fi3=(RECIPES.forge||[]).findIndex(function(r){return matchForgeCat(r,state.forgeCat);});if(_fi3>=0)state.selIdx=_fi3;state.report='';draw();return;}
var _facUpgEl=t.closest&&t.closest('[data-efac-upg]');
if(_facUpgEl&&state.eObj){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var _fbk=_facUpgEl.getAttribute('data-efac-upg'),_fbd=getBldList(state.eObj.kind).find(function(x){return x.k===_fbk;});
if(_fbd){
var _cntF=state.eObj.blds[_fbk]||0,_flv0=Math.max(1,Math.min(3,(state.eObj.bldLvs&&state.eObj.bldLvs[_fbk])||1)),_nxL=_flv0+1;
var _tMaxFL=getTierDef(state.eObj.kind,state.eObj.assetLv||1).maxFacLv||1;
var _lm0=[1,1,1.6,2.3],_exM=(Math.round(_fbd.man*_lm0[_nxL])-Math.round(_fbd.man*_lm0[_flv0]))*_cntF;
var _uCost=Math.max(5,Math.round(_fbd.cost*(_nxL===2?1.2:2.0)*_cntF));
var _whU=loadWhData(state.eObj.name),_ecU=calcAssetEcon(state.eObj,_whU),_stU=getLatestStat(),_myGU=(_stU.财富&&_stU.财富.金币!=null)?Number(_stU.财富.金币):0;
var _pAvU=Math.max(0,_myGU-state.eCostG-(state.eVaultNetIn||0)),_avGU=_pAvU+(_whU.gold||0);
if(_cntF>0&&_nxL<=_tMaxFL&&_ecU.freeMan>=_exM&&_avGU>=_uCost){
var _fVU=Math.min(_whU.gold||0,_uCost),_fPU=_uCost-_fVU;
if(_fVU>0){_whU.gold=(_whU.gold||0)-_fVU;saveWhData(_whU,state.eObj.name);state.whDirty=true;state.eVaultSpend=(state.eVaultSpend||0)+_fVU;}
if(!state.eObj.bldLvs)state.eObj.bldLvs={};
state.eObj.bldLvs[_fbk]=_nxL;if(state.eObj.kind==='sea'&&_fbk==='quarters'){var _qRm=[1,1,1.85,2.85][_nxL];state.eObj.crewMax=(getTierDef('sea',state.eObj.assetLv||1).popMax||16)+Math.round(8*_qRm)*_cntF;}state.eCostG+=_fPU;
state.eChanges.push('升级'+_fbd.n+'至Lv.'+_nxL+'(-'+_uCost+'金·增耗'+_exM+'人)');state.report='';draw();
}
}
return;
}
var _swEl=t.closest&&t.closest('[data-port-sw]');
if(_swEl){
if(state.eObj){state.eDrafts[state.eObj.name]={eObj:state.eObj,eOrigBlds:state.eOrigBlds,eCostG:state.eCostG,eVaultNetIn:state.eVaultNetIn,eVaultSpend:state.eVaultSpend,eChanges:state.eChanges};}
state.eIdx=parseInt(_swEl.getAttribute('data-port-sw'),10)||0;state.eObj=null;state.eSub='ov';draw();return;
}
var _xfEl=t.closest&&t.closest('[data-port-xfer]');
if(_xfEl&&state.eObj){
var _toNm=_xfEl.getAttribute('data-port-xfer'),_wFrom=loadWhData(state.eObj.name),_amtX=Math.min(50,_wFrom.gold||0);
if(_toNm&&_amtX>0){
var _wTo=loadWhData(_toNm);_wFrom.gold=(_wFrom.gold||0)-_amtX;_wTo.gold=(_wTo.gold||0)+_amtX;
saveWhData(_wFrom,state.eObj.name);saveWhData(_wTo,_toNm);state.whDirty=true;
state.eChanges.push('金库互调：向【'+_toNm+'】划转 '+_amtX+' 金');draw();
}
return;
}
var _mgEl=t.closest&&t.closest('[data-port-merge]');
if(_mgEl&&state.eObj){
var _subNm=_mgEl.getAttribute('data-port-merge'),_stM=getLatestStat(),_allM=normAssetArr(_stM&&_stM.不动资产).map(parseAssetObj).filter(Boolean);
var _subO=_allM.find(function(x){return x.name===_subNm&&x.kind===state.eObj.kind;});
if(_subO){
var _wMain=loadWhData(state.eObj.name),_wSub=loadWhData(_subO.name);
state.eObj.pop+=_subO.pop;state.eObj.food+=(_subO.food||0);state.eObj.guardN+=(_subO.guardN||0);
if(state.eObj.guardTxt&&/\d+\s*人/.test(state.eObj.guardTxt))state.eObj.guardTxt=state.eObj.guardTxt.replace(/\d+\s*人/,state.eObj.guardN+'人');
else state.eObj.guardTxt=state.eObj.guardN+'人·Lv.'+(state.eObj.guardLv||5)+'卫队';
Object.keys(_subO.blds||{}).forEach(function(bk){state.eObj.blds[bk]=(state.eObj.blds[bk]||0)+(_subO.blds[bk]||0);});
_wMain.gold=(_wMain.gold||0)+(_wSub.gold||0);_wSub.gold=0;
_wMain.pub=(_wMain.pub||[]).concat(_wSub.pub||[]);_wSub.pub=[];_wSub.staff={acct:'',stew:'',drill:''};
saveWhData(_wMain,state.eObj.name);
var _allDel=loadWhAll();if(_allDel&&_allDel.byAsset&&_allDel.byAsset[_subO.name]){delete _allDel.byAsset[_subO.name];saveWhAll(_allDel);}
state.whDirty=true;
var _ecM=calcAssetEcon(state.eObj,_wMain),_strM=fmtAsset10(state.eObj,_ecM);
var _mgRep='【🤝 同类资产合并扩编指令】\n已将副资产【'+_subO.name+'】的人口(+'+_subO.pop+')、设施、金库与双仓全部并入主资产【'+state.eObj.name+'】！\n1. 请自 /不动资产 remove 移除【'+_subO.name+'】；\n2. 请将 /不动资产 中【'+state.eObj.name+'】replace 更新为：\n'+_strM;
state.report=_mgRep;fillBox(_mgRep,false);state.whSubmitted=true;state.whDirty=false;draw();
}
return;
}

var _vPickEl=t.closest&&t.closest('[data-voy-pick]');
if(_vPickEl){state.voyRt=_vPickEl.getAttribute('data-voy-pick');state.report='';draw();return;}
var _vLegEl=t.closest&&t.closest('[data-voy-leg]');
if(_vLegEl){state.voyLeg=parseInt(_vLegEl.getAttribute('data-voy-leg'),10)||1;state.report='';draw();return;}
var _trPickEl=t.closest&&t.closest('[data-tr-pick]');
if(_trPickEl){state.trSel=_trPickEl.getAttribute('data-tr-pick');state.report='';draw();return;}
var _dgRollEl=t.closest&&t.closest('[data-dg-roll]');
if(_dgRollEl){
var _actNo=parseInt(_dgRollEl.getAttribute('data-dg-roll'),10)||1;
var _stD=getLatestStat()||{},_dgO=DUNGEON_PRESETS.find(function(x){return x.id===state.dgId;})||DUNGEON_PRESETS[0];
var _dgW=getGameWeekId(_stD.时间||'')||'412-11-w1';
if(loadDgRoll(_dgO.id,_actNo,_dgW)){draw();return;}
var _hasDb=(Array.isArray(_stD.专长)&&_stD.专长.some(function(x){return /命运双骰/.test(x);}));
var _hasPc=(Array.isArray(_stD.技能)&&_stD.技能.some(function(x){return /魔力感知|暗影潜行|破绽嗅探/.test(x);}));
var _bns=(state.dgLight?10:0)+(state.dgScout?10:0)+(_hasPc?12:0)+(/游侠|刺客/.test(_stD.职业||'')?10:0);
var _r1=1+Math.floor(Math.random()*100),_r2=_hasDb?(1+Math.floor(Math.random()*100)):_r1;
var _rawR=Math.max(_r1,_r2),_score=Math.min(100,_rawR+_bns);
var _sum='';
if(_actNo===1){
if(_score>=72)_sum='✨ 侦察大成功（修正'+_score+'）：摸清守卫盲区，本幕遇敌可合法标记 [BattleStart] 先手：尝试偷袭！';
else if(_score>=38)_sum='👀 平稳潜入（修正'+_score+'）：未惊动暗哨但未能绕背，遇敌按先手：正面 开战。';
else _sum='🚨 盲区惊动（修正'+_score+'）：视线受阻踩响碎石惊动伏兵，本幕遇敌须标记 先手：遇袭！';
}else if(_actNo===2){
if(_score>=78)_sum='🗝️ 完美破译+发现暗门（修正'+_score+'）：无伤解除魔导机关并发现隐藏密室（获中级药水×1 + '+_dgO.loots[0]+'×1）！';
else if(_score>=42)_sum='⚙️ 成功拆解机关（修正'+_score+'）：顺利通过中层机关廊道，全队无伤。';
else _sum='💥 触发暗箭陷阱（修正'+_score+'）：虽勉强避开要害但遭擦伤（建议主角 /生命/当前 -12%，仍可继续前进）。';
}else{
if(_score>=82)_sum='👑 传说级秘藏（修正'+_score+'）：开出珍稀战利品【'+_dgO.loots[2]+'】＋【'+_dgO.loots[3]+'】＋古代金币 15–35 金！';
else if(_score>=48)_sum='💎 精良秘宝（修正'+_score+'）：开出【'+_dgO.loots[1]+'】＋【'+_dgO.loots[0]+'】＋银币 60–150 银！';
else _sum='📦 常规残藏（修正'+_score+'）：宝箱大半受潮，仅获【'+_dgO.loots[0]+'】与零散银币 20–50 银，且震动惊动底层守卫！';
}
saveDgRoll(_dgO.id,_actNo,_dgW,{roll:_rawR,score:_score,dbl:_hasDb,summary:_sum});
if(topWin.__eldSfx)topWin.__eldSfx.play(_score>=78?'epic':'click');
draw();return;
}


function commitPendingShopAction(){
var pc=state.pendingShopCommit;
if(!pc)return;
state.pendingShopCommit=null;
var _stC=getLatestStat()||{},_dbC=getMergedShops(_stC),_wkLkC=topWin.__eldWeekLock;
if(pc.type==='create'&&pc.newShop){
_dbC.list.push(pc.newShop);_dbC.selId=pc.newShop.id;saveShopData(_dbC);state.shopNewMode=false;return;
}
var _shC=_dbC.list.find(function(x){return x.id===pc.shopId;})||_dbC.list[0];
if(!_shC)return;
var _curDC=getShopGameDay(_stC.时间||'');if(_curDC>0)_shC.lastStockDay=_curDC;
if(pc.type==='open-day'){
var _dr=Math.max(4,Number(pc.burn)||10);
_shC.stockPct=Math.max(0,Math.round((Number(_shC.stockPct)||0)-_dr));
if(_shC.crossBatch>0)_shC.crossBatch=Math.max(0,Math.round(_shC.crossBatch-_dr));
}else if(pc.type==='restock'){
if(pc.mode==='craft'){
_shC.stockPct=Math.min(100,Math.round((Number(_shC.stockPct)||0)+45));
}else{
_shC.stockPct=100;
if(pc.mode==='cross')_shC.crossBatch=100;
}
}else if(pc.type==='settle'){
_shC.lastSettleWeek=pc.wkId;
if(_wkLkC)_wkLkC.markClaimed(pc.wkId,'shops',_shC.id);
_shC.rep=Math.min(5.0,Math.max(1.0,+((Number(_shC.rep)||3)+(Number(pc.repD)||0)).toFixed(1)));
var _wBurn=(pc.dailyBurn===0)?0:Math.max(15,Math.min(50,Math.round((Number(pc.dailyBurn)||10)*3.5)));
_shC.stockPct=Math.max(0,Math.round((Number(_shC.stockPct)||0)-_wBurn));
if(_shC.crossBatch>0)_shC.crossBatch=Math.max(0,Math.round(_shC.crossBatch-_wBurn));
}else if(pc.type==='vip-submit'){
_shC.lastVipWeek=pc.wkId;_shC.vipAcceptedWeek='';
if(_wkLkC)_wkLkC.markClaimed(pc.wkId,'shopVip',_shC.id);
_shC.rep=Math.min(5.0,+((Number(_shC.rep)||3)+(Number(pc.repD)||0.3)).toFixed(1));
if(pc.vipMode==='stock'){
var _sCost=Math.max(10,Number(pc.stockCost)||35);
_shC.stockPct=Math.max(0,Math.round((Number(_shC.stockPct)||0)-_sCost));
if(_shC.crossBatch>0)_shC.crossBatch=Math.max(0,Math.round(_shC.crossBatch-_sCost));
}
}else if(pc.type==='buyout'){
_shC.owned=true;
}else if(pc.type==='upgrade'){
_shC.lv=Math.min(3,(Number(_shC.lv)||1)+1);
}else if(pc.type==='guild-sign'&&pc.guildName){
if(!Array.isArray(_shC.unlockedGuilds))_shC.unlockedGuilds=[];
if(_shC.unlockedGuilds.indexOf(pc.guildName)===-1)_shC.unlockedGuilds.push(pc.guildName);
_shC.srcMode='guild';_shC.guildName=pc.guildName;state.shopGuide='';
}else if(pc.type==='cross-open'){
_shC.unlockedCross=true;_shC.srcMode='cross';state.shopGuide='';
}
saveShopData(_dbC);
}
var _spPick=t.closest&&t.closest('[data-shop-pick]');
if(_spPick){var _dbp=getMergedShops(getLatestStat()||{});_dbp.selId=_spPick.getAttribute('data-shop-pick');saveShopData(_dbp);state.shopNewMode=false;state.shopGuide='';state.shopVipMode='';state.report='';state.pendingShopCommit=null;if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var _spNT=t.closest&&t.closest('[data-shop-new-type]');
if(_spNT){state.shNewType=_spNT.getAttribute('data-shop-new-type');state.shNewName='';draw();return;}
var _spNZ=t.closest&&t.closest('[data-shop-new-zone]');
if(_spNZ){state.shNewZone=_spNZ.getAttribute('data-shop-new-zone');draw();return;}
var _spGuide=t.closest&&t.closest('[data-shop-guide]');
if(_spGuide){state.shopGuide=_spGuide.getAttribute('data-shop-guide')||'';draw();return;}
var _spJump=t.closest&&t.closest('[data-shop-jump]');
if(_spJump){var _jt=_spJump.getAttribute('data-shop-jump')||'forge';state.tab=_jt;state.report='';state.pendingShopCommit=null;if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var _spVipM=t.closest&&t.closest('[data-vip-mode]');
if(_spVipM){state.shopVipMode=_spVipM.getAttribute('data-vip-mode')||'bag';state.report='';state.pendingShopCommit=null;if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;}
var _spSign=t.closest&&t.closest('[data-shop-sign]');
if(_spSign){
var _stSg=getLatestStat()||{},_dbSg=getMergedShops(_stSg),_shSg=_dbSg.list.find(function(x){return x.id===_dbSg.selId;})||_dbSg.list[0];
var _pg=SHOP_PARTNER_GUILDS.find(function(x){return x.id===_spSign.getAttribute('data-shop-sign');});
if(_shSg&&_pg){
var _bizS=(_stSg.声望&&_stSg.声望.商界!=null)?Number(_stSg.声望.商界):0;
var _freeS=(_bizS>=_pg.reqBiz);
state.pendingShopCommit={type:'guild-sign',shopId:_shSg.id,guildName:_pg.name};
state.report=['【🤝 门店商行直供 · 签约联营指令】','门店：'+_shSg.name+'｜目标合作商行：【'+_pg.name+'】','前往地点：'+_pg.loc+'｜对接人：'+_pg.npc,'签约条件：'+(_freeS?('当前商界声望 '+_bizS+' ≥ '+_pg.reqBiz+'，凭商誉免押金签约（0金）'):('当前商界声望 '+_bizS+' < '+_pg.reqBiz+'，须支付签约押金 -'+_pg.fee+' 金（若剧情议价成功可酌减）')),'签约权益：'+_pg.perk+'（解锁本店「🐪 商行直供」渠道，后续补货成本骤降！）','请演绎前往【'+_pg.loc+'】拜会【'+_pg.npc+'】洽谈供货契约的生动剧情，'+(_freeS?'无需扣押金，':'扣除 /财富/金币 -'+_pg.fee+'，')+'并在文末更新 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();
}
return;
}
var _spSrc=t.closest&&t.closest('[data-shop-src]');
if(_spSrc){
var _stSr=getLatestStat()||{},_dbs=getMergedShops(_stSr),_cs=_dbs.list.find(function(x){return x.id===_dbs.selId;})||_dbs.list[0];
var _wantSrc=_spSrc.getAttribute('data-shop-src');
if(_cs){
var _chS=getShopChannelState(_cs,_stSr);
var _isUnl=(_wantSrc==='local')||(_wantSrc==='guild'&&_chS.guild.unlocked)||(_wantSrc==='cross'&&_chS.cross.unlocked)||(_wantSrc==='craft'&&_chS.craft.unlocked);
if(!_isUnl){
state.shopGuide=(state.shopGuide===_wantSrc?'':_wantSrc);
state.report='';state.pendingShopCommit=null;
if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;
}
_dbs.selId=_cs.id;_cs.srcMode=_wantSrc;state.shopGuide='';
if((_cs.srcMode==='guild'||_cs.srcMode==='cross')&&(!_cs.guildName||!_chS.availGuilds.some(function(g){return g.name===_cs.guildName;}))){
if(_chS.activeGuild)_cs.guildName=_chS.activeGuild.name;
}
saveShopData(_dbs);state.report='';state.pendingShopCommit=null;if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();
}
return;
}
var _spPr=t.closest&&t.closest('[data-shop-price]');
if(_spPr){var _dbpr=getMergedShops(getLatestStat()||{}),_cpr=_dbpr.list.find(function(x){return x.id===_dbpr.selId;})||_dbpr.list[0];if(_cpr){_dbpr.selId=_cpr.id;_cpr.priceId=_spPr.getAttribute('data-shop-price');saveShopData(_dbpr);state.report='';state.pendingShopCommit=null;if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();}return;}
var _spCr=t.closest&&t.closest('[data-shop-craft]');
if(_spCr){var _dbc=getMergedShops(getLatestStat()||{}),_cc=_dbc.list.find(function(x){return x.id===_dbc.selId;})||_dbc.list[0];if(_cc){_dbc.selId=_cc.id;_cc.craftItem=_spCr.getAttribute('data-shop-craft');saveShopData(_dbc);if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();}return;}
var _spMap=t.closest&&t.closest('[data-shop-map]');
if(_spMap){
var _mNodeId=_spMap.getAttribute('data-shop-map')||'';
state.pendingShopCommit=null;
if(isModal)closeModal();
if(topWin.__eldBgm&&typeof topWin.__eldBgm.openHandbook==='function'){topWin.__eldBgm.openHandbook('atlas',_mNodeId);}
return;
}
var _spHire=t.closest&&t.closest('[data-shop-hire]');
if(_spHire){
var _stH2=getLatestStat()||{},_dbH2=getMergedShops(_stH2),_shH2=_dbH2.list.find(function(x){return x.id===_dbH2.selId;})||_dbH2.list[0];
var _apId=_spHire.getAttribute('data-shop-hire')||'';
if(_shH2&&_apId){
var _ap=(Array.isArray(_shH2.recruitPool)?_shH2.recruitPool:[]).find(function(x){return x.id===_apId;})||SHOP_RECRUIT_POOL.find(function(x){return x.id===_apId;});
if(_ap){
if(!Array.isArray(_shH2.hiredMgrs))_shH2.hiredMgrs=[];
if(!_shH2.hiredMgrs.some(function(h){return h.id===_ap.id;}))_shH2.hiredMgrs.push({id:_ap.id,n:_ap.n,race:_ap.race,age:_ap.age,wage:_ap.wage,tier:_ap.tier,bio:_ap.bio,perk:_ap.perk,revM:_ap.revM,costM:_ap.costM,isCraft:!!_ap.isCraft});
_shH2.mgr=_ap.n;
_shH2.recruitPool=(Array.isArray(_shH2.recruitPool)?_shH2.recruitPool:[]).filter(function(x){return x.id!==_ap.id;});
saveShopData(_dbH2);
var _seH2=calcShopEcon(_shH2,_stH2),_statH2=formatShopStatLine(_shH2,_seH2);
state.pendingShopCommit=null;
state.report=['【🤝 门店招聘面试 · 正式录用新店长】','门店：'+_shH2.name+'（'+_seH2.zn.n+'）','录用人选：【'+_ap.n+'】（'+_ap.race+' · '+_ap.age+'岁 · 周薪 '+_ap.wage+' 金）','履历背景：'+_ap.bio,'掌柜专长：'+_ap.perk,'（本录用已在面板即时生效，后续也可随时切换其他亲眷/伴侣或点「🚪 解雇」调整）','请演绎当场敲定契约、交接钥匙与账本的生动入职剧情，并同步 /不动资产：',_statH2,'文末输出完整 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
if(topWin.__eldSfx)topWin.__eldSfx.play('coin');
draw();
}
}
return;
}

var actEl=t.closest&&t.closest('[data-cf-act]');
if(actEl){
var act=actEl.getAttribute('data-cf-act');
if(act==='close'){state.pendingShopCommit=null;stopAutoFish();closeModal();return;}

if(act==='est-nav-back'&&state.eObj){
var _stEB=getLatestStat()||{};
state.report=['【🧭 启程返回名下领地/资产】','当前所在：'+(_stEB.所在地||'外地')+' ➔ 目标返回：【'+state.eObj.name+'】（'+state.eObj.zone+'）','返回目的：亲临本地坐镇处理政务（颁布/废除领地内法、扩建升阶设施、金库与私仓实物存取、征兵扩编等须领主亲办事务）。','请描写一路动身返抵【'+state.eObj.name+'】的简明行旅与留守管家/卫队迎驾场景，同步推进 /时间 并将 /所在地 更新为「'+state.eObj.name+'（'+state.eObj.zone+'）」，文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
if(topWin.__eldSfx)topWin.__eldSfx.play('click');
draw();return;
}
if(act==='shop-rep-info'){state.shopRepInfo=!state.shopRepInfo;draw();return;}
if(act==='shop-zone-toggle'){state.shopZoneEdit=!state.shopZoneEdit;draw();return;}
if(act==='shop-new-toggle'){state.shopNewMode=!state.shopNewMode;state.report='';state.pendingShopCommit=null;draw();return;}
if(act==='shop-new-rent'){state.shNewOwn=false;draw();return;}
if(act==='shop-new-buy'){state.shNewOwn=true;draw();return;}
if(act==='shop-create'){
var _stS=getLatestStat(),_nmEl=host.querySelector('#eld-sh-nm'),_mgEl=host.querySelector('#eld-sh-mgr'),_glEl=host.querySelector('#eld-sh-gld');
var _sNm=(_nmEl&&_nmEl.value.trim())||'星辉杂货铺',_tpId=state.shNewType||'smith',_znId=state.shNewZone||'aurelia',_own=!!state.shNewOwn;
var _mgId=(_mgEl&&_mgEl.value)||'self',_glNm=(_glEl&&_glEl.value)||'';
var _tp=SHOP_TYPES.find(function(x){return x.id===_tpId;})||SHOP_TYPES[0],_zn=resolveShopZone({zoneId:_znId},_stS);
var _mgObj=getShopCandidates(_stS).find(function(x){return x.id===_mgId;})||getShopCandidates(_stS)[0];
var _cost=_own?_zn.buy:(_zn.rent*2);
var _newSh={id:'sh_'+Date.now(),name:_sNm,typeId:_tpId,zoneId:_zn.id,owned:_own,lv:1,mgr:_mgObj.isSelf?'亲自看店':_mgObj.n.split('（')[0],srcMode:(_glNm?'guild':'local'),guildName:_glNm,unlockedGuilds:(_glNm?[_glNm]:[]),unlockedCross:false,priceId:'mid',rep:3.0,stockPct:80,crossBatch:0,lastStockDay:getShopGameDay(_stS&&_stS.时间||''),craftItem:'',hiredMgrs:[],recruitPool:[]};
var _seN=calcShopEcon(_newSh,_stS);
var _statFmt=formatShopStatLine(_newSh,_seN);
state.pendingShopCommit={type:'create',newShop:_newSh};
state.report=['【🏪 独立门店盘店开张同步指令】','店名：'+_sNm+'｜业态：'+_tp.n+'（1阶）｜地段：'+_zn.n,'产权：'+(_own?'直接买断（永久免周租）':'租赁起步（首付两周押租，后续周租 '+_zn.rent+' 金）')+'｜本次启动资金：-'+_cost+' 金','掌柜委任：'+_newSh.mgr+'（'+_mgObj.perk+'）','供货渠道：'+(_glNm?'自有商行直供【'+_glNm+'】（进货成本 45%）':'本地散批（65% 成本 · 开业后可签约商行/打通跨区商路）')+'｜初始货架存货：80%（充足）','请演绎签契挂牌开张与首批街坊登门的生动剧情，扣除 /财富/金币 -'+_cost+'，并将下方条目写入 /不动资产：',_statFmt,'文末输出完整 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
draw();return;
}
if(act==='shop-recruit'||act==='shop-recruit-close'||act==='shop-recruit-rp'||act==='shop-fire'||act==='shop-nav-back'||act==='shop-open-day'||act==='shop-restock'||act==='shop-settle'||act==='shop-vip-accept'||act==='shop-vip-cancel'||act==='shop-vip-submit'||act==='shop-vip-order'||act==='shop-buyout'||act==='shop-upgrade'||act==='shop-undo-settle'||act==='shop-undo-vip'||act==='shop-cross-open'){
var _stA=getLatestStat(),_dbA=getMergedShops(_stA),_shA=_dbA.list.find(function(x){return x.id===_dbA.selId;})||_dbA.list[0];
if(!_shA)return;
var _wkA=getGameWeekId(_stA.时间||'')||'W1',_wkLkA=topWin.__eldWeekLock;
var _seA=calcShopEcon(_shA,_stA);
var _chA=_seA.ch;
if(act==='shop-recruit'){
var _rolled=rollShopApplicants(_shA,_stA);
_shA.recruitPool=(_rolled&&Array.isArray(_rolled.list))?_rolled.list:[];saveShopData(_dbA);state.report='';state.pendingShopCommit=null;
if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;
}else if(act==='shop-recruit-close'){
_shA.recruitPool=[];saveShopData(_dbA);draw();return;
}else if(act==='shop-recruit-rp'){
var _rpList=Array.isArray(_shA.recruitPool)?_shA.recruitPool:[];
if(!_rpList.length){draw();return;}
var _rmR=calcShopRecruitMeta(_shA,_stA);
state.pendingShopCommit=null;
state.report=['【📣 门店张贴招聘启事 · 应聘者上门面试剧情】','门店：'+_shA.name+'（'+_seA.zn.n+' · 口碑 ★'+_rmR.rep.toFixed(1)+' · 商界声望 '+_rmR.biz+'）','受本店口碑与老板声望吸引，今日共有 '+_rpList.length+' 位应聘者前来应试：'].concat(_rpList.map(function(ap,ai){return (ai+1)+'. 【'+ap.n+'】（'+ap.race+'·'+ap.age+'岁·期望周薪 '+ap.wage+' 金）：'+ap.bio+'｜专长：'+ap.perk;})).concat(['请演绎这 '+_rpList.length+' 位应聘者依次登门自我介绍与展示本领的生动面试剧情（后续可在门店面板直接点「✅ 录用」委任），文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。']).join('\n');
if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;
}else if(act==='shop-fire'){
var _oldMgr=_shA.mgr;
if(Array.isArray(_shA.hiredMgrs))_shA.hiredMgrs=_shA.hiredMgrs.filter(function(h){return h.n!==_oldMgr&&_oldMgr.indexOf(h.n)===-1;});
_shA.mgr='亲自看店';saveShopData(_dbA);state.report='';state.pendingShopCommit=null;
if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;
}else if(act==='shop-nav-back'){
state.pendingShopCommit=null;
state.report=['【🧭 一键导航 · 启程返回名下门店】','当前所在：'+(_stA.所在地||'外地')+' ➔ 目标门店：【'+_shA.name+'】（位于 '+_seA.zn.n+' · 城镇：'+_seA.zn.city+'）','返回目的：回到门店所在城镇亲自坐镇看店、核验库存、接待大客户或面试招聘店长。','请描写动身启程抵达【'+_seA.zn.city+'】推开【'+_shA.name+'】店门的简明旅途场景，同步推进 /时间 并将 /所在地 更新为「'+_seA.zn.city+' · '+_shA.name+'」，文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;
}else if(act==='shop-undo-settle'){
if(_wkLkA&&_wkLkA.canUndo(_wkA,'shops',_shA.id)&&topWin.confirm('仅限误点后尚未发送给 AI 时撤销，确认解锁本店本周结账？')){
_wkLkA.undo(_wkA,'shops',_shA.id);if(_shA.lastSettleWeek===_wkA)_shA.lastSettleWeek='';saveShopData(_dbA);state.report='';state.pendingShopCommit=null;
}
draw();return;
}else if(act==='shop-undo-vip'){
if(_wkLkA&&_wkLkA.canUndo(_wkA,'shopVip',_shA.id)&&topWin.confirm('仅限误点后尚未发送给 AI 时撤销，确认解锁本店本周定制单？')){
_wkLkA.undo(_wkA,'shopVip',_shA.id);if(_shA.lastVipWeek===_wkA)_shA.lastVipWeek='';saveShopData(_dbA);state.report='';state.pendingShopCommit=null;
}
draw();return;
}else if(act==='shop-vip-accept'){
_shA.vipAcceptedWeek=_wkA;saveShopData(_dbA);state.report='';state.pendingShopCommit=null;if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();return;
}else if(act==='shop-vip-cancel'){
_shA.vipAcceptedWeek='';saveShopData(_dbA);state.report='';state.pendingShopCommit=null;draw();return;
}else if(act==='shop-cross-open'){
var _crOk=(_chA.bizRep>=40&&_chA.guild.unlocked);
state.pendingShopCommit={type:'cross-open',shopId:_shA.id};
state.report=['【🗺️ 门店打通跨区稀缺特产商路指令】','门店：'+_shA.name+'（'+_seA.tp.n+'）｜当前商界声望：'+_chA.bizRep,'推荐接洽产区与对接人：极北·银霜镇（霜花蜜/寒铁商队镖头）｜东海·月钩岬/银锚湾（东海珍珠船长）｜荒漠·绯砂绿洲（赤狐沙舟领队）','打点契约费用：'+(_crOk?'-60 金（商界声望≥40 且已签商行，直接批复跨区配额）':'-60 金（须先在产区完成押镖/试单赢得当地行商认可）'),'打通后即可解锁本店「✨ 跨区稀缺调货」，此后每次跨区调货补仓即挂起稀缺特产享 ×1.72 溢价！','请演绎派使或亲赴异域产区签下跨区稀缺供货专线契约的剧情，扣除 /财富/金币 -60，并在文末更新 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
draw();return;
}else if(act==='shop-open-day'){
if(_seA.ownerAway||_seA.stockPct<=0){draw();return;}
var _isSelf=/亲自/.test(_shA.mgr);
var _afterStk=Math.max(0,_seA.stockPct-_seA.dailyBurn);
var _simSh=Object.assign({},_shA,{stockPct:_afterStk});
var _statAfter=formatShopStatLine(_simSh,calcShopEcon(_simSh,_stA));
state.pendingShopCommit={type:'open-day',shopId:_shA.id,burn:_seA.dailyBurn};
state.report=['【🔔 门店开门营业 · 接待熟客与店面经营】','门店：'+_shA.name+'（'+_seA.tp.n+' · '+_shA.lv+'阶 · '+_seA.zn.n+' · 口碑 ★'+Number(_shA.rep||3).toFixed(1)+'）','当前掌柜：'+_shA.mgr+'（'+(_isSelf?'老板亲自坐镇看店，零抽成且口碑成长×1.5':'委托店长全权照料：'+_seA.mg.perk)+'）','当前货架策略：'+_seA.pr.n+'｜本日预计耗货：-'+_seA.dailyBurn+'%（营业后存货 '+_seA.stockPct+'% ➔ '+_afterStk+'%）','主营货品：'+(_shA.craftItem?_shA.craftItem+'（自家手作招牌）':_seA.tp.goods.join('、')),'请演绎今日开门迎客的鲜活街区日常（熟客闲聊风闻、讨价还价、或大主顾光临），结算当日小额营收与口碑微增，并同步 /不动资产：',_statAfter,'文末输出完整 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
}else if(act==='shop-restock'){
if(_seA.effSrc==='craft'&&!_chA.bagCrafts.length){
state.tab=_seA.tp.craftTab||'forge';state.report='';state.pendingShopCommit=null;draw();return;
}
var _pickItem=_shA.craftItem||(_chA.bagCrafts[0]||'');
var _newStk=_seA.effSrc==='craft'?Math.min(100,_seA.stockPct+45):100;
var _simR=Object.assign({},_shA,{stockPct:_newStk,crossBatch:(_seA.effSrc==='cross'?100:_shA.crossBatch)});
var _statR=formatShopStatLine(_simR,calcShopEcon(_simR,_stA));
state.pendingShopCommit={type:'restock',shopId:_shA.id,mode:_seA.effSrc};
state.report=['【📦 门店补货 / 渠道调货同步指令】','门店：'+_shA.name+'（'+_seA.tp.n+'）｜当前渠道：'+(_seA.effSrc==='cross'?'✨ 跨区稀缺特产直调（×1.72 溢价）':(_seA.effSrc==='guild'?'🐪 商行大宗直供（'+_seA.cogsPct+'% 进货本）':(_seA.effSrc==='craft'?'⚒️ 自家手作精品上架（0 金进货本）':'🧺 本地散批补货（65% 成本）'))),'补货来源：'+(_seA.effSrc==='craft'?('从 /随身物品 上架【'+(_pickItem||'自造精品')+'】×1'):((_shA.guildName||(_chA.activeGuild&&_chA.activeGuild.name))||'本地行商批发')),'存货变化：'+_seA.stockPct+'% ➔ '+_newStk+'%'+(_seA.effSrc==='cross'?'（✨ 稀缺特产余量补满至 100%，×1.72 溢价全面激活！）':'')+'｜本次补货支出：'+(_seA.effSrc==='craft'?'0 金（请从 /随身物品 remove【'+(_pickItem||'对应手作')+'】）':('-'+_seA.restockCost+' 金（请 delta /财富/金币 -'+_seA.restockCost+'）')),'请演绎货车/掌柜交接货单、清点补齐货架或将手作精品摆上招牌柜台的剧情，并同步 /不动资产：',_statR,'文末输出完整 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
}else if(act==='shop-settle'){
if((_wkLkA&&(_wkLkA.isClaimed(_wkA,'allPayday','all')||_wkLkA.isClaimed(_wkA,'shops',_shA.id)))||_shA.lastSettleWeek===_wkA){draw();return;}
var _repDelta=_seA.ownerAway?0:((_seA.pr.repD||0)+(/亲自/.test(_shA.mgr)?0.1:0)+(_seA.stockPct===0?-0.3:(_seA.stockPct<20?-0.1:0)));
var _nextRep=Math.min(5.0,Math.max(1.0,+((Number(_shA.rep)||3)+_repDelta).toFixed(1)));
var _wBurnS=_seA.ownerAway?0:Math.max(15,Math.min(50,Math.round(_seA.dailyBurn*3.5)));
var _nextStkS=Math.max(0,_seA.stockPct-_wBurnS);
var _simS=Object.assign({},_shA,{rep:_nextRep,stockPct:_nextStkS});
var _statS=formatShopStatLine(_simS,calcShopEcon(_simS,_stA));
state.pendingShopCommit={type:'settle',shopId:_shA.id,wkId:_wkA,repD:_repDelta,dailyBurn:_seA.ownerAway?0:_seA.dailyBurn};
state.report=['【💰 独立门店周营业结账同步指令】','门店：'+_shA.name+'（'+_seA.tp.n+' · '+_shA.lv+'阶 · 店长：'+_shA.mgr+'）','库存核算状态：'+(_seA.ownerAway?'⏸️ 老板不在店暂歇（未营业 · 0 耗货）':(_seA.stockPct+'%（'+_seA.stockLabel+'）➔ 本周出货后剩余 '+_nextStkS+'%')),'周流水明细：毛营收 +'+_seA.gross+' 金 ｜ 进货成本('+_seA.cogsPct+'%) -'+_seA.cogs+' 金 ｜ 房租 -'+_seA.rent+' 金 ｜ 商税 -'+_seA.tax+' 金 ｜ 店长薪资 -'+_seA.wage+' 金','👉 本周纯利：'+(_seA.net>=0?'+':'-')+Math.abs(_seA.net)+' 金（最新口碑：★'+_nextRep.toFixed(1)+'）','请演绎掌柜呈报周账本与分红交割，/财富/金币 结算 '+(_seA.net>=0?'+':'-')+Math.abs(_seA.net)+' 金，并更新 /不动资产：',_statS,'文末输出完整 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
}else if(act==='shop-vip-submit'||act==='shop-vip-order'){
if((_wkLkA&&_wkLkA.isClaimed(_wkA,'shopVip',_shA.id))||_shA.lastVipWeek===_wkA){draw();return;}
var _vsA=0;for(var _vi2=0;_vi2<(_shA.name+_wkA).length;_vi2++)_vsA=(_vsA*31+(_shA.name+_wkA).charCodeAt(_vi2))&0xffff;
var _mOrd=SHOP_VIP_ORDERS.filter(function(o){return o.need.indexOf(_shA.typeId)!==-1;});
var _voA=(_mOrd.length?_mOrd:SHOP_VIP_ORDERS)[_vsA%(_mOrd.length||SHOP_VIP_ORDERS.length)];
var _bagA=getShopBagList(_stA);
var _bagHitA=_bagA.find(function(x){return _voA.bagRe&&_voA.bagRe.test(x);})||'';
var _vMode=state.shopVipMode||(_bagHitA?'bag':(_seA.stockPct>=(_voA.stockCost||35)?'stock':(_chA.guild.unlocked?'guild':'bag')));
if(_vMode==='bag'&&!_bagHitA){draw();return;}
if(_vMode==='stock'&&_seA.stockPct<(_voA.stockCost||35)){draw();return;}
if(_vMode==='guild'&&!_chA.guild.unlocked){draw();return;}
var _netVipPay=(_vMode==='guild')?(_voA.pay-_voA.guildBuyCost):_voA.pay;
var _nextRepV=Math.min(5.0,+((Number(_shA.rep)||3)+_voA.rep).toFixed(1));
var _nextStkV=(_vMode==='stock')?Math.max(0,_seA.stockPct-(_voA.stockCost||35)):_seA.stockPct;
var _simV=Object.assign({},_shA,{rep:_nextRepV,stockPct:_nextStkV});
var _statV=formatShopStatLine(_simV,calcShopEcon(_simV,_stA));
var _fulfillTxt=_vMode==='bag'?('🎒 行囊成品直交：从 /随身物品 提交【'+_bagHitA+'】×1，全额结款 +'+_voA.pay+' 金'):(_vMode==='stock'?('📦 门店现货打包交付：消耗门店存货 -'+_voA.stockCost+'%（'+_seA.stockPct+'% ➔ '+_nextStkV+'%），全额结款 +'+_voA.pay+' 金'):('🐪 合作商行【'+((_chA.activeGuild&&_chA.activeGuild.name)||'联营商行')+'】急调代配：货款总收 +'+_voA.pay+' 金 ➖ 商行采购成本 -'+_voA.guildBuyCost+' 金 ＝ 净赚 +'+_netVipPay+' 金'));
state.pendingShopCommit={type:'vip-submit',shopId:_shA.id,wkId:_wkA,repD:_voA.rep,vipMode:_vMode,stockCost:_voA.stockCost||35};
state.report=['【📜 门店大客户定制单 · 验货交付结款指令】','门店：'+_shA.name+'（掌柜：'+_shA.mgr+'）','委托方：'+_voA.client+'｜单目：'+_voA.title,'交付方式：'+_fulfillTxt,'收益结算：/财富/金币 +'+_netVipPay+' 金 · 门店口碑 +'+_voA.rep+'★（升至 ★'+_nextRepV.toFixed(1)+'）｜附加：'+_voA.desc,'请演绎客户上门验货、满意结款并留下专属人脉/风闻钩子的剧情，同步 /财富/金币 +'+_netVipPay+(_vMode==='bag'?('、remove /随身物品【'+_bagHitA+'】'):'')+' 及最新 /不动资产：',_statV,'文末输出完整 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
}else if(act==='shop-buyout'){
var _boC=_seA.zn.buy;
var _simB=Object.assign({},_shA,{owned:true});
var _statB=formatShopStatLine(_simB,calcShopEcon(_simB,_stA));
state.pendingShopCommit={type:'buyout',shopId:_shA.id};
state.report=['【🏛️ 门店旺铺产权买断指令】','门店：'+_shA.name+'（'+_seA.zn.n+'）｜买断总价：-'+_boC+' 金（此后永久免周租，解锁 2–3 阶扩建！）','请扣除 /财富/金币 -'+_boC+'，演绎去市政厅/商会过户地契的剧情，并更新 /不动资产：',_statB,'文末输出完整 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
}else if(act==='shop-upgrade'&&_shA.lv<3){
var _upC=_shA.lv===1?160:340;
var _simU=Object.assign({},_shA,{lv:_shA.lv+1});
var _statU=formatShopStatLine(_simU,calcShopEcon(_simU,_stA));
state.pendingShopCommit={type:'upgrade',shopId:_shA.id};
state.report=['【⬆️ 门店扩建升阶指令】','门店：'+_shA.name+' 升阶至 '+(_shA.lv+1)+' 阶（'+(_shA.lv===1?'双层招牌店 · 客流×1.65':'三阶旗舰名店 · 客流×2.45')+'）｜扩建造价：-'+_upC+' 金','请扣除 /财富/金币 -'+_upC+'，演绎装潢扩建与新店重张剪彩剧情，并更新 /不动资产：',_statU,'文末输出完整 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
}
draw();return;
}

if(act==='est-wonder'&&state.eObj){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var _wm={est:{n:'白百合星辉大圣堂',cost:3200,fx:'全局收益+20%·守备+2阶·尊号「圣辉柱石」'},free:{n:'万族议会穹顶',cost:3200,fx:'全局收益+20%·万族招贤·尊号「自由王城之主」'},prt:{n:'太古海神灯塔',cost:2800,fx:'全港免风暴海怪·来船+35%·关税+20%'},drg:{n:'赤曜星辰龙殿',cost:3800,fx:'龙眠EXP+10%·魔晶翻倍·尊号「双界龙庭之主」'},lair:{n:'太古魔渊王座',cost:2800,fx:'全局收益+20%·魔威锁满100·巢卫+2阶·尊号「万魔之主」'},shp:{n:'金秤圣贸总塔',cost:2600,fx:'跨陆免税·全商路+25%·尊号「金秤大班」'},bld:{n:'永夜绯月圣殿',cost:2600,fx:'全域血雾遮阳·血酒翻倍·威望锁满100'},sea:{n:'太古星帆核心',cost:2400,fx:'船体+1500·炮威+30%·深海古迹直航'}};
var _w0=_wm[state.eObj.kind]||_wm.est;
if(String(state.eObj.rawFull||'').indexOf(_w0.n)!==-1||(_w0.n==='太古海神灯塔'&&String(state.eObj.rawFull||'').indexOf('深海珊瑚灯塔')!==-1))return;
var _whW=loadWhData(state.eObj.name),_stW=getLatestStat(),_myGW=(_stW.财富&&_stW.财富.金币!=null)?Number(_stW.财富.金币):0;
var _pAvW=Math.max(0,_myGW-state.eCostG-(state.eVaultNetIn||0)),_avGW=_pAvW+(_whW.gold||0);
if(_avGW<_w0.cost)return;
var _fVW=Math.min(_whW.gold||0,_w0.cost),_fPW=_w0.cost-_fVW;
if(_fVW>0){_whW.gold=(_whW.gold||0)-_fVW;saveWhData(_whW,state.eObj.name);state.whDirty=true;state.eVaultSpend=(state.eVaultSpend||0)+_fVW;}
state.eCostG+=_fPW;state.eObj.rawFull=(state.eObj.rawFull||'')+' 奇观·'+_w0.n;
var _payNote=(_fVW>0?('已自本地资产金库直扣 '+_fVW+' 金'+(_fPW>0?('，剩余 '+_fPW+' 金请 delta /财富/金币 -'+_fPW):'，随身金币净变动 0 金（请勿重复扣除 /财富/金币）')):('请 delta /财富/金币 -'+_fPW+' 金'));
var _repW=['【满阶终局奇观兴建指令 · '+state.eObj.name+'】','奇观名称：【'+_w0.n+'】｜总造价：'+_w0.cost+' 金','💰 扣款明细：'+_payNote,'奇观效果：'+_w0.fx,'请演绎盛大的奇观落成奠基典礼，将「奇观·'+_w0.n+'」铭刻入该资产基建/设施/港建/改装栏，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable> 同步变动。'].join('\n');
state.report=_repW;fillBox(_repW,false);state.whSubmitted=true;state.whDirty=false;draw();return;
}
if(act==='craft-heirloom'){
var _sl=(host.querySelector('#cf-hl-slot')||{}).value||'w',_hn=((host.querySelector('#cf-hl-name')||{}).value||'').trim(),_hm=((host.querySelector('#cf-hl-motto')||{}).value||'').trim();
var _stH=getLatestStat(),_baseEq=_sl==='a'?(_stH.防具||'无'):(_stH.武器||'空手');
var _repH=['【传家本命武装铭刻指令 · 工艺工坊】','目标部位：'+(_sl==='a'?'防具':'武器')+'｜原武装：'+_baseEq,'传家赐名：'+(_hn||'沿用原名')+'（写入格式须保持原【品阶】前缀不变，将“传家”记入括号内，如【史诗】霜焰玫瑰枪（传家·烈焰））','铭刻誓言 / 斩敌记名：'+(_hm||'以星辉秘银镌刻血誓，永伴征途'),'消耗工料：星辉秘银×2、高纯度魔晶×2、工坊费 80 金（请按实际行囊/财富扣除）','【传家特性】：最低锁定 1% 耐久永不碎裂且自家工坊免费修复；若需跨品阶追升仍须按《星辉铭契武装法则》集齐首领核心与等级门槛重铸（100%保留传家誓言与附魔）。','请生动描写本命武装淬火铭刻的仪式感，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable> 同步 /'+(_sl==='a'?'防具':'武器')+' 与工料扣除。'].join('\n');
state.report=_repH;draw();return;
}
if(act==='vn-toggle'){
try{var _curV=_stLsGet('eld_vn_dlg')!=='0';_stLsSet('eld_vn_dlg',_curV?'0':'1');doc.body.classList.toggle('eld-vn-off',_curV);}catch(e){}
draw();if(typeof topWin.__eldStatusScan==='function')setTimeout(topWin.__eldStatusScan,60);return;
}
if(act==='stage-toggle'){
try{var _curS=_stLsGet('eld_vn_stage')!=='0';_stLsSet('eld_vn_stage',_curS?'0':'1');doc.body.classList.toggle('eld-stage-off',_curS);}catch(e){}
draw();if(typeof topWin.__eldRefreshPortraits==='function')topWin.__eldRefreshPortraits();if(typeof topWin.__eldStatusScan==='function')setTimeout(topWin.__eldStatusScan,60);return;
}
if(act==='cdn-toggle'){
try{var _curC=_stLsGet('eld_vn_cdn')!=='0';_stLsSet('eld_vn_cdn',_curC?'0':'1');}catch(e){}
if(typeof topWin.__eldRefreshPortraits==='function')topWin.__eldRefreshPortraits();
draw();if(typeof topWin.__eldStatusScan==='function')setTimeout(topWin.__eldStatusScan,80);return;
}
if(act==='vn-style'){
var _ns=t.getAttribute('data-vn-style')||'nai5b';
try{_stLsSet('eld_vn_style',_ns);}catch(e){}
if(_ns==='rand')topWin.__eldRandPick={};
if(typeof topWin.__eldRefreshPortraits==='function')topWin.__eldRefreshPortraits();
draw();if(typeof topWin.__eldStatusScan==='function')setTimeout(topWin.__eldStatusScan,80);return;
}
if(act==='vn-reroll'){
topWin.__eldRandPick={};
if(typeof topWin.__eldRefreshPortraits==='function')topWin.__eldRefreshPortraits();
draw();if(typeof topWin.__eldStatusScan==='function')setTimeout(topWin.__eldStatusScan,80);return;
}
if(act==='vn-mf-reload'){
var _ms=host.querySelector('#cf-mf-stat');if(_ms)_ms.textContent='正在并行拉取 NAI 5·A / 5·B 双索引...';
if(typeof topWin.__eldFetchNai5Manifest==='function'){
topWin.__eldFetchNai5Manifest(true).then(function(ok){if(!ok){var _ms2=host.querySelector('#cf-mf-stat');if(_ms2)_ms2.textContent='⚠️ 索引拉取失败（可稍后重试，主图不受影响）';}else{draw();}});
}return;
}
if(act==='vn-pins-clear'){
try{_stLsDel('eld_vn_pins');}catch(e){}
if(typeof topWin.__eldRefreshPortraits==='function')topWin.__eldRefreshPortraits();
draw();if(typeof topWin.__eldStatusScan==='function')setTimeout(topWin.__eldStatusScan,80);return;
}
if(act==='npc-save'){
var _nm=(host.querySelector('#cf-npc-nm')?host.querySelector('#cf-npc-nm').value:'').trim(),_ur=(host.querySelector('#cf-npc-url')?host.querySelector('#cf-npc-url').value:'').trim();
if(_nm){
try{var _pm=JSON.parse(_stLsGet('eld_npc_portraits')||'{}')||{};if(_ur)_pm[_nm]=_ur;else delete _pm[_nm];_stLsSet('eld_npc_portraits',JSON.stringify(_pm));}catch(e){}
if(typeof topWin.__eldRefreshPortraits==='function')topWin.__eldRefreshPortraits(_nm);
draw();if(typeof topWin.__eldStatusScan==='function')setTimeout(topWin.__eldStatusScan,80);
}
return;
}
if(act==='arr-toggle'){
try{var _curA=_stLsGet('eld_loc_card')!=='0';_stLsSet('eld_loc_card',_curA?'0':'1');}catch(e){}
if(typeof topWin.__eldRefreshArrivals==='function')topWin.__eldRefreshArrivals();
draw();return;
}
if(act==='ui-scale-open'){
if(typeof topWin.__eldOpenUiSettings==='function')topWin.__eldOpenUiSettings();
return;
}
if(act==='orb-reset'){
if(typeof topWin.__eldResetOrbPos==='function')topWin.__eldResetOrbPos();
try{t.textContent='✅ 已复位悬浮球';setTimeout(function(){draw();},1200);}catch(e){}
return;
}
if(act==='wiki-cat'){state.wikiCat=actEl.getAttribute('data-wk')||'exp';state.wikiQ='';draw();return;}
if(act==='pigeon-fill'||act==='pigeon-cart'){
var _pSt=getLatestStat(),_pAw=[],_pEs=normAssetArr(_pSt&&_pSt.不动资产).map(function(x){return String(x).split('{')[0].trim();}).filter(Boolean);
[['伴侣','🌹'],['队友','⚔️'],['仆从','🏛️'],['亲眷','🏠']].forEach(function(rf){(Array.isArray(_pSt[rf[0]])?_pSt[rf[0]]:[]).forEach(function(raw){var sR=String(raw||'').trim(),nm=sR.split('{')[0].trim(),mA=sR.match(/不在场\s*[（(]([^）)]+)[）)]/);if(nm&&(mA||/不在场/.test(sR)))_pAw.push(nm+(mA?'('+mA[1]+')':''));});});
var _pInEl=host.querySelector('#cf-pigeon-note');var _pNote=(_pInEl?_pInEl.value.trim():'')||(state.pigeonNote||'');
var _pTxt='【🕊️ 查收驿鸽来信与领地邸报】\n在当前驻地休整片刻，取下刚落窗沿的驿鸽/风铃雀信筒，展开来自远方的留守伴侣短家书与产业近况邸报。'
+(_pAw.length?('\n留守人员参考：'+_pAw.join('、')):'')
+(_pEs.length?('\n名下资产参考：'+_pEs.join('、')):'')
+(_pNote?('\n特别关注对象/事项：'+_pNote):'')
+'\n（请结合各角色性格与近况写出鲜活短家书与2–3条领地/商行/旧友动态钩子，不强塞强制任务。）';
if(topWin.__eldSfx)topWin.__eldSfx.play('coin');
if(act==='pigeon-cart'){addCartItem('🕊️ 驿鸽来信',_pTxt);draw();return;}
fillBox(_pTxt,false);if(isModal)closeModal();return;
}
if(act==='mvu-split-toggle'){
var _curSp=!!(topWin.__eldMvuSplitMode&&topWin.__eldMvuSplitMode.isOn());
var _nextSp=!_curSp;
if(topWin.__eldMvuSplitMode&&typeof topWin.__eldMvuSplitMode.set==='function'){
  Promise.resolve(topWin.__eldMvuSplitMode.set(_nextSp)).then(function(res){
    draw();var _mEl=host.querySelector('#cf-mvu-split-msg');if(_mEl&&res&&res.msg)_mEl.innerHTML='<span style="color:#9be0a8;">✅ '+esc(res.msg)+'</span>';
  });
}else{try{_stLsSet('eld_mvu_split_mode',_nextSp?'1':'0');}catch(e){}draw();}
return;}
if(act==='hard-mode-toggle'){
var _curHm=!!(topWin.__eldHardMode&&topWin.__eldHardMode.isOn());
var _nextHm=!_curHm;
if(topWin.__eldHardMode&&typeof topWin.__eldHardMode.set==='function'){
  Promise.resolve(topWin.__eldHardMode.set(_nextHm)).then(function(res){
    draw();var _hEl=host.querySelector('#cf-hard-mode-msg');if(_hEl&&res&&res.msg)_hEl.innerHTML='<span style="color:#9be0a8;">✅ '+esc(res.msg)+'</span>';
  });
}else{try{_stLsSet('eld_hard_mode',_nextHm?'1':'0');}catch(e){}draw();}
return;}
if(act==='bgm-local-mgr'){
if(topWin.__eldBgm&&typeof topWin.__eldBgm.openLocalModal==='function'){topWin.__eldBgm.openLocalModal(true);}
return;}
if(act==='sfx-toggle'){
var _sfOn=true;try{_sfOn=_stLsGet('eld_sfx_on')!=='0';_stLsSet('eld_sfx_on',_sfOn?'0':'1');}catch(e){}
if(!_sfOn&&topWin.__eldSfx)topWin.__eldSfx.play('click');
draw();return;
}
if(act==='sfx-test'){if(topWin.__eldSfx)topWin.__eldSfx.play('epic',true);return;}
if(act==='autobgm-toggle'){
var _abOn=true;try{_abOn=_stLsGet('eld_auto_bgm')!=='0';_stLsSet('eld_auto_bgm',_abOn?'0':'1');}catch(e){}
if(topWin.__eldBgm&&typeof topWin.__eldBgm.syncScene==='function')topWin.__eldBgm.syncScene();
draw();return;
}
if(act==='hot-check-wb'){
var _cm1=host.querySelector('#cf-cloud-msg');
if(typeof topWin.__eldCheckWbUpdate==='function'){if(_cm1)_cm1.textContent='⏳ 正在核对当前绑定世界书与云端最新条目...';topWin.__eldCheckWbUpdate(true).then(function(shown){if(_cm1)_cm1.textContent=shown?'✅ 已在页面顶部弹出世界书无损更新窗口！':'✅ 当前世界书已是最新版本！';}).catch(function(e){if(_cm1)_cm1.textContent='❌ 核对失败：'+e;});}
return;
}
if(act==='hot-sync-cn'){
var _cm2=host.querySelector('#cf-cloud-msg');
if(typeof topWin.__eldSyncCreatorNotes==='function'){if(_cm2)_cm2.textContent='⏳ 正在检查并同步创作者注释与版本号...';topWin.__eldSyncCreatorNotes();setTimeout(function(){if(_cm2)_cm2.textContent='✅ 已触发创作者注释与版本号同步校验。';},800);}
return;
}
if(act==='hot-clear-reload'){
try{['eld_hot_ver','eld_hot_mod_core','eld_hot_mod_bt','eld_hot_mod_cc','eld_hot_mod_cc_css','eld_hot_mod_hb','eld_hot_mod_st'].forEach(function(k){topWin.localStorage.removeItem(k);});}catch(e){}
try{if(topWin.__eldHotMem){['bt','cc','cc_css','core','hb','st'].forEach(function(k){delete topWin.__eldHotMem[k];});}}catch(e){}
var _reloaded=false;
function _doReload(){if(_reloaded)return;_reloaded=true;topWin.location.reload();}
try{
  if(topWin.indexedDB&&typeof topWin.indexedDB.deleteDatabase==='function'){
    var _dr=topWin.indexedDB.deleteDatabase('eldran_hot_idb_v1');
    _dr.onsuccess=_doReload;_dr.onerror=_doReload;_dr.onblocked=_doReload;
    setTimeout(_doReload,500);
    return;
  }
}catch(e){}
_doReload();return;
}
if(act==='off-check-ver'){
var _cm3=host.querySelector('#cf-cloud-msg');if(_cm3)_cm3.textContent='⏳ 正在只读探测云端 manifest.json...';
if(typeof topWin.__eldCheckCloudVer==='function'){topWin.__eldCheckCloudVer(true).then(function(res){var _cv=host.querySelector('#cf-cloud-ver');if(_cv&&res&&res.version)_cv.textContent='V'+res.version+(res.hasNew?'（发现新版！）':'（已是最新）');if(_cm3)_cm3.textContent=res&&res.ok?(res.hasNew?('✨ 云端已发布 V'+res.version+'，可前往社区换取新版或切用云端热更正式底包！'):'✅ 当前完整离线版已是最新 V'+res.version+'！'):'⚠️ 网络未连通或探测超时，离线游玩不受影响。';});}
return;
}
if(act==='off-chk-toggle'){
try{var _oc=_stLsGet('eld_off_ver_chk')!=='0';_stLsSet('eld_off_ver_chk',_oc?'0':'1');}catch(e){}
draw();return;
}
if(act==='wb-dom-set'){
var _dm=t.getAttribute('data-dom')||'all';
var _dmsg=host.querySelector('#cf-dom-msg');
var _th=(topWin.TavernHelper||topWin);
if(typeof _th.getCharWorldbookNames!=='function'||typeof _th.updateWorldbookWith!=='function'){
  if(_dmsg)_dmsg.textContent='⚠️ 当前环境未检测到酒馆助手 v4 世界书接口（离线预览不受影响）。';
  return;
}
try{
  if(_dmsg)_dmsg.textContent='⏳ 正在无损切换活跃大陆世界书域...';
  Promise.resolve(_th.getCharWorldbookNames('current')).then(function(_wbMeta){
    var _wbNm=(_wbMeta&&_wbMeta.primary)||'';
    if(!_wbNm){if(_dmsg)_dmsg.textContent='⚠️ 当前角色卡未绑定主世界书。';return;}
    var _partyStr='';
    try{var _stD=(typeof topWin.__eldGetStat==='function')?topWin.__eldGetStat():{};['伴侣','队友','仆从','奴隶','坐骑','灵体','亲眷'].forEach(function(k){if(Array.isArray(_stD[k]))_partyStr+=' '+_stD[k].join(' ');});}catch(e){}
    var _prevSlept=[];try{_prevSlept=JSON.parse(_stLsGet('eld_wb_slept_uids')||'[]');if(!Array.isArray(_prevSlept))_prevSlept=[];}catch(e){}
    var _prevMap={};_prevSlept.forEach(function(u){_prevMap[Number(u)]=1;});
    var _newSlept=[], _cntS=0, _cntW=0;
    function _isDis(e){return ('enabled' in e)?!e.enabled:!!(e.disabled||e.disable);}
    function _setDis(e,dis){e.enabled=!dis;if('disabled' in e||!('enabled' in e))e.disabled=!!dis;if('disable' in e)e.disable=!!dis;}
    return _th.updateWorldbookWith(_wbNm, function(entries){
      if(!Array.isArray(entries))return entries;
      for(var i=0;i<entries.length;i++){
        var e=entries[i];if(!e)continue;
        var u=Number(e.uid), cm=String(e.name||e.comment||'');
        var isConst=!!(e.constant||(e.strategy&&e.strategy.type==='constant'));
        if(isConst || u===121 || u===6 || u>=9000 || cm.indexOf('[自建]')!==-1) continue;
        if(u>=576 && u<=605){
          if(_dm==='eldran' || _dm==='venizia'){ if(!_isDis(e)){ _setDis(e,true); _cntS++; } }
          else { if(_isDis(e)){ _setDis(e,false); _cntW++; } }
        } else if(u>=532 && u<=560){
          if(_dm==='eldran' || _dm==='inferno'){ if(!_isDis(e)){ _setDis(e,true); _cntS++; } }
          else { if(_isDis(e)){ _setDis(e,false); _cntW++; } }
        } else if(u<531){
          if(_dm==='venizia' || _dm==='inferno'){
            var isLocalLoc=/^\[(?:地标|城邦|区域|酒馆|风物|节庆)/.test(cm);
            if(isLocalLoc && !_isDis(e)){
              var keepP=false;
              if(_partyStr){var kws=(e.strategy&&Array.isArray(e.strategy.keys))?e.strategy.keys:(Array.isArray(e.keys)?e.keys:(Array.isArray(e.key)?e.key:[]));for(var ki=0;ki<kws.length;ki++){if(kws[ki]&&kws[ki].length>=2&&_partyStr.indexOf(kws[ki])!==-1){keepP=true;break;}}}
              if(!keepP){ _setDis(e,true); _newSlept.push(u); _cntS++; }
            }
          } else {
            if(_prevMap[u] && _isDis(e)){ _setDis(e,false); _cntW++; }
          }
        }
      }
      return entries;
    }).then(function(){
      try{
        _stLsSet('eld_wb_domain', _dm);
        _stLsSet('eld_wb_slept_uids', JSON.stringify((_dm==='venizia'||_dm==='inferno')?_newSlept:[]));
      }catch(e){}
      if(topWin.__eldSfx)topWin.__eldSfx.play('ui');
      draw();
      var _dm2=host.querySelector('#cf-dom-msg');
      if(_dm2)_dm2.innerHTML='✅ 切换完成：已休眠 <b>'+_cntS+'</b> 条、唤醒 <b>'+_cntW+'</b> 条（全部常驻/规则/伴侣/UID 121/自建条目 100% 完好）。';
    });
  }).catch(function(err){
    if(_dmsg)_dmsg.textContent='❌ 切换失败：'+err;
  });
}catch(e){if(_dmsg)_dmsg.textContent='❌ 切换异常：'+e;}
return;
}
if(act==='chron-rebuild'){
if(typeof topWin.__eldRebuildChronicle==='function')topWin.__eldRebuildChronicle();
if(topWin.__eldSfx)topWin.__eldSfx.play('click');
draw();return;
}
if(act==='rumor-ask'){
fillBox('步入当地酒馆或查阅协会布告栏，向酒保与过往行商打听当地与大陆近期最新【风闻】、商情异动与时局动向。',false);
if(isModal)closeModal();return;
}
if(act==='npc-del'){
var _dnm=t.getAttribute('data-npc-nm')||'';
if(_dnm){try{var _pmD=JSON.parse(_stLsGet('eld_npc_portraits')||'{}')||{};delete _pmD[_dnm];_stLsSet('eld_npc_portraits',JSON.stringify(_pmD));}catch(e){}if(typeof topWin.__eldRefreshPortraits==='function')topWin.__eldRefreshPortraits(_dnm);draw();if(typeof topWin.__eldStatusScan==='function')setTimeout(topWin.__eldStatusScan,80);}
return;
}
if(act==='npc-prev'){
var _pnm=t.getAttribute('data-npc-nm')||'';
var _pu=(typeof topWin.__eldGetPortraitUrls==='function')?topWin.__eldGetPortraitUrls(_pnm):[];
if(_pu.length&&typeof topWin.__eldOpenPortraitLightbox==='function')topWin.__eldOpenPortraitLightbox(_pnm,(topWin.__eldNpcFac&&topWin.__eldNpcFac[_pnm])||'n',_pu[0],_pu.slice(1).join('|'));
return;
}
if(act==='fest-gal'){if(typeof topWin.__eldOpenFestGallery==='function')topWin.__eldOpenFestGallery();return;}
if(act==='gal-toggle'){state.galOpen=!state.galOpen;draw();return;}
if(act==='gal-fac'){state.galFac=(t.closest('[data-gal-fac]')||t).getAttribute('data-gal-fac')||'all';draw();return;}
if(act==='est-view-img'){var _eu=actEl.getAttribute('data-est-url')||'';if(_eu&&typeof topWin.__eldOpenPortraitLightbox==='function')topWin.__eldOpenPortraitLightbox(actEl.getAttribute('data-est-nm')||'',actEl.getAttribute('data-est-fac')||'h',_eu,actEl.getAttribute('data-est-fb')||'',actEl.getAttribute('data-est-sub')||'');return;}
if(act==='gal-fav'){
var _fnm=(t.closest('[data-gal-nm]')||t).getAttribute('data-gal-nm')||'';
if(_fnm){_toggleGalFav(_fnm);if(topWin.__eldSfx)topWin.__eldSfx.play('click');draw();}
return;
}
if(act==='gal-cmp'){
var _cel=t.closest('[data-gal-nm]')||t;
var _cnm=_cel.getAttribute('data-gal-nm')||'',_cf=_cel.getAttribute('data-gal-fac')||'n';
if(_cnm)_openGalCompare(_cnm,_cf);
return;
}
if(act==='gal-view'){
var _gn=t.getAttribute('data-gal-nm')||'',_gf=t.getAttribute('data-gal-fac')||'n';
var _gu=(typeof topWin.__eldGetPortraitUrls==='function')?topWin.__eldGetPortraitUrls(_gn):[];
if(_gu.length&&typeof topWin.__eldOpenPortraitLightbox==='function')topWin.__eldOpenPortraitLightbox(_gn,_gf,_gu[0],_gu.slice(1).join('|'));
return;
}
if(act==='fv-open'){if(topWin.__eldFateVault&&topWin.__eldFateVault.openDrawer){topWin.__eldFateVault.openDrawer({fromCreator:false,tab:'chats'});}else{var _m0=host.querySelector('#cf-arch-msg');if(_m0)_m0.textContent='⚠️ 请确认已启用艾尔德兰轻量核心脚本';}return;}
if(act==='fv-snap'){(async function(){var _m1=host.querySelector('#cf-arch-msg');if(topWin.__eldFateVault&&topWin.__eldFateVault.snapshotCurrentChat){var _sn=await topWin.__eldFateVault.snapshotCurrentChat(true);if(_m1)_m1.textContent=_sn?('✅ 已刷新本聊天独立快照：'+_sn.name+'（'+_sn.summary+'）'):'⚠️ 当前暂无状态栏可快照';}})();return;}
if(act==='fv-exp'){(async function(){var _m2=host.querySelector('#cf-arch-msg');if(topWin.__eldFateVault&&topWin.__eldFateVault.exportCurrentQuick){var _ex=await topWin.__eldFateVault.exportCurrentQuick();if(_m2)_m2.textContent='✅ 已导出冷备文件：红玫瑰存档_'+(_ex&&_ex.name||'traveler')+'.json';}})();return;}
if(act==='arch-pick'){var _fi=host.querySelector('#cf-arch-file');if(_fi)_fi.click();return;}
if(act==='arch-copy'){
var _taC=host.querySelector('#cf-arch-ta'),_msC=host.querySelector('#cf-arch-msg');
if(_taC&&_taC.value.trim()){try{navigator.clipboard.writeText(_taC.value);}catch(e){_taC.select();doc.execCommand('copy');}if(_msC)_msC.textContent='✅ 已复制到剪贴板！';}
else if(_msC)_msC.textContent='⚠️ 文本框为空，请先点「📤 导出」';
return;
}
if(act==='arch-exp'||act==='arch-imp'||act==='arch-resume'){
(async function(){
var _taA=host.querySelector('#cf-arch-ta'),_msA=host.querySelector('#cf-arch-msg');
var _th=topWin.TavernHelper;
if(!_th||typeof _th.getLorebookEntries!=='function'){if(_msA)_msA.textContent='⚠️ 未检测到酒馆助手世界书 API';return;}
var _bk='';try{if(_th.getCurrentCharPrimaryLorebook)_bk=(await _th.getCurrentCharPrimaryLorebook())||'';}catch(e){}
if(!_bk){try{var _cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(_cx&&_cx.characters&&_cx.characterId!=null)_bk=(_cx.characters[_cx.characterId].data&&_cx.characters[_cx.characterId].data.extensions&&_cx.characters[_cx.characterId].data.extensions.world)||'';}catch(e){}}
if(!_bk&&_th.getLorebooks){try{var _bs=await _th.getLorebooks();if(Array.isArray(_bs))_bk=_bs.find(function(x){return typeof x==='string'&&x.indexOf('红玫瑰与白荆棘')!==-1;})||'';}catch(e){}}
if(!_bk)_bk='红玫瑰与白荆棘_世界书_V7.8.2完整版';
var _isA=function(x){var nm=String((x&&(x.comment||x.name))||'');return nm==='[档案] 旅者初始设定'||nm.indexOf('旅者初始设定')!==-1||nm.indexOf('旅者初始档案')!==-1;};
if(act==='arch-exp'){
var _ls=await _th.getLorebookEntries(_bk),_ex=Array.isArray(_ls)?_ls.find(_isA):null;
var _whS=loadWhAll(),_chS=null,_ptS=null,_rmS=null,_skpS=null;try{var _cxE=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();var _cidE=String((_cxE&&_cxE.chatId)||'def');_chS=JSON.parse(_stLsGet('eld_chron_'+_cidE)||'null');_rmS=JSON.parse(_stLsGet('eld_rumors_'+_cidE)||'null');_ptS=JSON.parse(_stLsGet('eld_npc_portraits')||'null');_skpS=JSON.parse(_stLsGet('eld_sk_prof_v1_'+_cidE)||'null');}catch(e){}
var _latSp='';try{var _cxSp=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(_cxSp&&Array.isArray(_cxSp.chat)){for(var _si=_cxSp.chat.length-1;_si>=0;_si--){var _ms=_cxSp.chat[_si]&&_cxSp.chat[_si].mes;if(typeof _ms==='string'){var _mm=_ms.match(/\[StatusPanel\][\s\S]*?\[\/StatusPanel\]/i);if(_mm){_latSp=_mm[0];break;}}}}}catch(e){}
var _vsS='',_vpS=null;try{_vsS=_stLsGet('eld_vn_style')||'';_vpS=JSON.parse(_stLsGet('eld_vn_pins')||'null');}catch(e){}var _pk={eld_archive_v:3,exportedAt:new Date().toISOString().slice(0,16),comment:'[档案] 旅者初始设定',content:_ex?String(_ex.content||''):'',latestPanel:_latSp,wh:_whS,chron:_chS,rumors:_rmS,portraits:_ptS,skProf:_skpS,vnStyle:_vsS,vnPins:_vpS};
var _js=JSON.stringify(_pk,null,2);
if(_taA)_taA.value=_js;
try{var _bl=new Blob([_js],{type:'application/json;charset=utf-8'}),_a=doc.createElement('a');_a.href=URL.createObjectURL(_bl);_a.download='旅者初始档案_艾尔德兰.json';doc.body.appendChild(_a);_a.click();setTimeout(function(){URL.revokeObjectURL(_a.href);_a.remove();},800);}catch(e){}
if(_msA)_msA.textContent=_ex?'✅ 已导出世界书【'+_bk+'】中的「[档案] 旅者初始设定」及双仓快照（可点复制备份）':'⚠️ 当前世界书暂无 [档案] 旅者初始设定，已导出双仓快照';
}else{
var _raw=(_taA?_taA.value:'').trim();if(!_raw){if(_msA)_msA.textContent='⚠️ 请先将之前导出的档案 JSON 粘贴到文本框中';return;}
var _pkI=null;try{_pkI=JSON.parse(_raw);}catch(e){_pkI={eld_archive_v:1,content:_raw};}
if(_pkI&&_pkI.entries&&typeof _pkI.entries==='object'){var _ks=Object.keys(_pkI.entries);if(_ks.length)_pkI={eld_archive_v:1,content:String(_pkI.entries[_ks[0]].content||'')};}
var _done=[];
if(_pkI&&_pkI.content){
var _ls2=await _th.getLorebookEntries(_bk),_ex2=Array.isArray(_ls2)?_ls2.find(_isA):null;
var _pl={comment:'[档案] 旅者初始设定',name:'[档案] 旅者初始设定',keys:[],key:[],content:_pkI.content,enabled:true,disable:false,constant:true,type:'constant',prevent_recursion:true,preventRecursion:true,position:'before_char',insertion_order:12,order:12};
if(_ex2){
var _mg=Object.assign({},_ex2,_pl);_mg.uid=_ex2.uid;
if(_th.setLorebookEntries)await _th.setLorebookEntries(_bk,[_mg]);
else if(_th.updateLorebookEntriesWith)await _th.updateLorebookEntriesWith(_bk,function(es){return es.map(function(x){return x.uid===_ex2.uid?_mg:x;});});
}else if(_th.createLorebookEntries){await _th.createLorebookEntries(_bk,[_pl]);}
_done.push('已直写世界书【'+_bk+'】');
}
if(_pkI&&_pkI.wh){saveWhAll(_pkI.wh);_done.push('已恢复领地双仓/委任');}
try{var _cxI=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();var _cidI=String((_cxI&&_cxI.chatId)||'def');if(_pkI&&Array.isArray(_pkI.chron)&&_pkI.chron.length){_stLsSet('eld_chron_'+_cidI,JSON.stringify(_pkI.chron));_done.push('已恢复编年史');}if(_pkI&&Array.isArray(_pkI.rumors)&&_pkI.rumors.length){_stLsSet('eld_rumors_'+_cidI,JSON.stringify(_pkI.rumors));_done.push('已恢复风闻录');}if(_pkI&&_pkI.portraits&&typeof _pkI.portraits==='object'){_stLsSet('eld_npc_portraits',JSON.stringify(_pkI.portraits));_done.push('已恢复自定义立绘');}if(_pkI&&_pkI.vnStyle){_stLsSet('eld_vn_style',String(_pkI.vnStyle));_done.push('已恢复画风偏好');}if(_pkI&&_pkI.vnPins&&typeof _pkI.vnPins==='object'){_stLsSet('eld_vn_pins',JSON.stringify(_pkI.vnPins));_done.push('已恢复常用立绘锁定');}if(_pkI&&_pkI.skProf&&typeof _pkI.skProf==='object'&&Object.keys(_pkI.skProf).length){var _curSk=JSON.parse(_stLsGet('eld_sk_prof_v1_'+_cidI)||'{}')||{};Object.keys(_pkI.skProf).forEach(function(_ok){_curSk[_ok]=Object.assign({},_curSk[_ok]||{},_pkI.skProf[_ok]||{});});_stLsSet('eld_sk_prof_v1_'+_cidI,JSON.stringify(_curSk));_done.push('已恢复技能熟练度');}if(typeof topWin.__eldRefreshPortraits==='function')topWin.__eldRefreshPortraits();}catch(e){}
if(_pkI&&_pkI.content){var _nmm=String(_pkI.content).match(/姓名\/称号[：:]\s*([^\n\r]+)/);if(_nmm&&_nmm[1]&&_nmm[1].indexOf('{{user}}')===-1){try{var _cxUn=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();_stLsSet('eld_player_name_'+String((_cxUn&&_cxUn.chatId)||'def'),_nmm[1].trim());}catch(e){}}}
if(act==='arch-resume'){
var _archC=(_pkI&&_pkI.content)?String(_pkI.content):'';
if(!_archC){var _lsR=await _th.getLorebookEntries(_bk),_exR=Array.isArray(_lsR)?_lsR.find(_isA):null;if(_exR&&_exR.content)_archC=String(_exR.content);}
var _spR=(_pkI&&_pkI.latestPanel)?String(_pkI.latestPanel):'';
if(!_spR&&_raw){var _rmSp=_raw.match(/\[StatusPanel\][\s\S]*?\[\/StatusPanel\]/i);if(_rmSp)_spR=_rmSp[0];}
if(!_spR&&_archC){
var _gA=function(re,df){var m=_archC.match(re);return (m&&m[1])?m[1].trim():df;};
var _lvR=parseInt(_gA(/初始等级[：:]\s*Lv\.?\s*(\d+)/i,'1'),10)||1,_hpR=parseInt(_gA(/生命上限[：:]\s*(\d+)/,'100'),10)||100,_mpR=parseInt(_gA(/魔力上限[：:]\s*(\d+)/,'15'),10)||15;
var _rcR=_gA(/种族血脉[：:]\s*([^\n\r]+)/,'纯血人族'),_jbR=_gA(/认证职业[：:]\s*([^｜|\n\r]+)/,'未认证');
var _isDualR=/霜焰|霜烬|红白|双生|辉金|雷炎|极夜|冰雷/.test(_rcR);
var _eMulR=(_jbR.indexOf('圣·龙骑士')!==-1)?40:(_jbR.indexOf('圣·龙之子')!==-1?((_isDualR||/深渊魔龙/.test(_rcR))?40:30):(_jbR.indexOf('龙之子')!==-1?(/深渊魔龙/.test(_rcR)?30:(_isDualR?25:20)):((_jbR.indexOf('圣·')===0||/堕落魔龙/.test(_rcR))?30:(_isDualR?25:(_jbR.indexOf('龙骑士')!==-1?20:10)))));
var _stPt=_gA(/降临起点[：:]\s*([^\n\r]+)/,''),_ptM=_stPt.match(/^([^（(]+?)(?:\s*[（(]([^）)]+)[）)])?$/);
var _locR=_gA(/开局地点[：:]\s*([^｜|\n\r]+)/,(_ptM&&_ptM[1]?_ptM[1].trim():'罗布尔 · 南门'));
var _timR=_gA(/开局时间[：:]\s*([^\n\r]+)/,(_ptM&&_ptM[2]?_ptM[2].trim():'银辉纪元412年11月7日(周日) · 17:40 · 晴'));
_spR=['['+'StatusPanel]','等级：Lv.'+_lvR+' · '+_rcR+' · '+_jbR,'爵位：'+_gA(/爵位尊位[：:]\s*([^｜|\n\r]+)/,'无'),'生命：'+_hpR+' / '+_hpR,'魔力：'+_mpR+' / '+_mpR,'经验：0 / '+Math.max(10,_lvR*_lvR*_eMulR),'武器：'+_gA(/初始武器[：:]\s*([^｜|\n\r]+)/,'空手'),'防具：'+_gA(/初始防具[：:]\s*([^｜|\n\r]+)/,'无'),'马铠：'+_gA(/专属马铠[：:]\s*([^｜|\n\r]+)/,'无'),'饰品：'+_gA(/初始饰品[：:]\s*([^｜|\n\r]+)/,'无'),'技能：'+_gA(/初始技能[：:]\s*([^\n\r]+)/,'【基础】全力挥击(3MP)'),'专长：'+_gA(/先天资质与专长[：:]\s*([^\n\r]+)/,'无').replace(/无（[^）]*）/,'无'),'副职：'+_gA(/工艺副职[^：:]*[：:]\s*([^｜|\n\r]+)/,'无'),'财富：'+(parseInt(_gA(/初始财富[：:]\s*(\d+)\s*金/,'0'),10)||0)+'金 '+(parseInt(_gA(/初始财富[：:]\s*\d+\s*金\s*(\d+)\s*银/,'0'),10)||0)+'银','声望：人族 '+(parseInt(_gA(/人族\s*([+-]?\d+)/,'0'),10)||0)+'｜龙族 '+(parseInt(_gA(/龙族\s*([+-]?\d+)/,'0'),10)||0)+'｜魔族 '+(parseInt(_gA(/魔族\s*([+-]?\d+)/,'0'),10)||0)+'｜商界 '+(parseInt(_gA(/商界\s*([+-]?\d+)/,'0'),10)||0),'状态：健康','所在：'+_locR,'时间：'+_timR,'行囊：'+_gA(/初始行囊[：:]\s*([^\n\r]+)/,'空'),'不动资产：无','邻领：无','伴侣：无','队友：无','仆从：无','奴隶：无','坐骑：无','在场人物：无','任务：无','['+'/StatusPanel]'].join('\n');
}
if(!_spR){if(_msA)_msA.textContent='⚠️ 请先粘贴导出档案 JSON 或确认世界书已有「[档案] 旅者初始设定」';return;}
var _rMsg='✦ **【跨版旧档续玩 · 已保留世界书「[档案] 旅者初始设定」且未做任何覆盖】**\n\n时光在星盘微光中无缝衔接，你带着既有记忆、羁绊与行囊重返艾尔德兰大陆。\n\n*（请直接输入你的下一步行动或承接上一话剧情，叙事者将严格遵照世界书中的旅者档案与下方状态栏继续展开。）*\n\n'+_spR;
if(_th.setChatMessages){await _th.setChatMessages([{message_id:0,message:_rMsg}],{refresh:'affected'});if(typeof topWin.__eldCoreScan==='function')setTimeout(topWin.__eldCoreScan,250);if(isModal)closeModal();return;}
}
if(_msA)_msA.textContent=_done.length?('✅ 导入成功：'+_done.join(' ｜ ')+' ➔ 可点「🚀 跳过0号楼直接续玩」直接进游戏！'):'⚠️ 未解析到有效档案内容';
}
})();
return;
}


if(act==='cart-add'){
if(state.report){
var _tMap={forge:'锻造',alchemy:'炼金',enchant:'附魔',tech:'技师',tailor:'裁缝',cook:'料理',custom:'自创造物',fish:'垂钓',auth:'觉醒星盘',estate:'资产政务',trade:'跑商计划',shop:'门店经营',dungeon:'遗迹探索',voyage:'远洋遭遇'};
addCartItem(_tMap[state.tab]||'行动',state.report);
if(state.tab==='estate'){state.whSubmitted=true;state.whDirty=false;}
if(state.tab==='shop'){commitPendingShopAction();}
state.report='';draw();
}
return;
}
if(act==='cart-toggle'){state.cartOpen=!state.cartOpen;draw();return;}
if(act==='cart-clear'){topWin.__eldActionCart=[];state.cartOpen=false;draw();return;}
if(act==='cart-fill'||act==='cart-send'){
var _mTxt=buildCartMerged();
if(_mTxt){
if(!fillBox(_mTxt,act==='cart-send'))alert('未找到酒馆输入框，请手动复制。');
else{topWin.__eldActionCart=[];state.cartOpen=false;if(isModal)closeModal();}
}
return;
}
if(act==='trade-gen'){
var _stT=getLatestStat(),_mkT=getWeeklyTradeMarket(_stT),_rtT=_mkT.rows.find(function(x){return x.id===state.trSel;})||_mkT.rows[0];
var _capT=Math.max(10,Math.min(5000,parseInt(state.trCap,10)||50)),_prT=Math.max(1,Math.round(_capT*_rtT.effMargin/100));
state.report=[
'【📈 每周动态跑商启程计划 · 周期 '+_mkT.wk+'】',
'选定商路：'+_rtT.n+'（'+_rtT.path+'）',
'本周商情：'+_mkT.eventTxt,
'行情波动：'+(_rtT.delta>=0?'+':'')+_rtT.delta+'%｜投入本金：'+_capT+' 金｜顺利抵港预估毛利：约 +'+_prT+' 金（商界声望 '+_mkT.bizRep+'）',
'采买清单：'+_rtT.buy+' ➔ 目标返程热销：'+_rtT.sell,
'沿途风险等级：'+_rtT.risk+'（请结合当前时间、天气、护卫与行商牌演进商路见闻或劫道遭遇，结货后同步 /财富 与 /声望/商界）。'
].join('\n');
draw();return;
}
if(act==='voy-roll'){
var _stV=getLatestStat(),_vRtR=VOYAGE_ROUTES.find(function(x){return x.id===state.voyRt;})||VOYAGE_ROUTES[0];
var _vDayR=(String(_stV.时间||'').match(/\d+年\d+月\d+日/)||['412年11月10日'])[0];
if(loadVoyRoll(_vRtR.id,state.voyLeg,_vDayR)){draw();return;}
var _vWthR=(String(_stV.时间||'').split(/\s*[·•]\s*/)[2]||'晴'),_vBadR=/雷暴|暴雨|海雾|暴雪/.test(_vWthR);
var _vHazR=0;
try{
if(typeof topWin.__eldCalcGarrisonBonus==='function'){
normAssetArr(_stV&&_stV.不动资产).map(parseAssetObj).forEach(function(ao){
if(!ao||(ao.kind!=='prt'&&ao.kind!=='sea'))return;
var gb=topWin.__eldCalcGarrisonBonus(ao.name,ao.kind,_stV,(loadWhData(ao.name)||{}).staff);
if(gb&&gb.hazRed>_vHazR)_vHazR=gb.hazRed;
});
}
}catch(e){}
var _vRateR=Math.max(15,Math.min(95,_vRtR.rate+(_vBadR?15:0)-_vHazR));
var _vDbR=(Array.isArray(_stV.专长)&&_stV.专长.some(function(x){return /命运双骰/.test(x);}));
var _vRoll=1+Math.floor(Math.random()*100);
var _vHit=(_vRoll<=_vRateR);
var _vObj=null,_vSum='',_vMon='',_vDbNote='';
if(!_vHit){
_vSum='🌤️ 顺风平稳航行（掷骰 '+_vRoll+' > '+_vRateR+'%）：海面波澜不惊，顺利推进本段航程，船员士气平稳。';
}else{
var _evPool=_vRtR.events.slice();
if(_vBadR){_evPool.push(0,0,6);}
var _evId=_evPool[Math.floor(Math.random()*_evPool.length)];
if(_vDbR&&(_evId===0||_evId===1||_evId===2||_evId===6)){
var _evId2=_evPool[Math.floor(Math.random()*_evPool.length)];
if(_evId2!==0&&_evId2!==1&&_evId2!==2&&_evId2!==6){_evId=_evId2;_vDbNote='（🎲命运双骰逢凶化吉重抽）';}
}
_vObj=VOYAGE_EVENTS.find(function(x){return x.id===_evId;})||VOYAGE_EVENTS[0];
if(_evId===0){
_vMon=_vRtR.monsters[Math.floor(Math.random()*_vRtR.monsters.length)];
_vSum=_vObj.t+_vDbNote+' — 刷出海怪：【'+_vMon+'】！'+_vObj.d;
}else{_vSum=_vObj.t+_vDbNote+' — '+_vObj.d;}
}
saveVoyRoll(_vRtR.id,state.voyLeg,_vDayR,{roll:_vRoll,hit:_vHit,evId:_vObj?_vObj.id:-1,bt:_vObj?_vObj.bt:'none',mon:_vMon,summary:_vSum,wth:_vWthR});
draw();return;
}
if(act==='voy-report'){
var _stVR=getLatestStat(),_vRtVR=VOYAGE_ROUTES.find(function(x){return x.id===state.voyRt;})||VOYAGE_ROUTES[0];
var _vDayVR=(String(_stVR.时间||'').match(/\d+年\d+月\d+日/)||['412年11月10日'])[0];
var _vRecVR=loadVoyRoll(_vRtVR.id,state.voyLeg,_vDayVR);
if(!_vRecVR)return;
var _vShipsVR=normAssetArr(_stVR&&_stVR.不动资产).map(parseAssetObj).filter(function(x){return x&&x.kind==='sea';});
var _shipLine=_vShipsVR.length?_vShipsVR.map(function(sp){var se=getShipEffCan(sp);return sp.name+' | 船体:'+sp.hullHp+'/'+sp.hullMax+' | 有效火炮:'+se.eff+'/'+se.tot+' | 炮阶:'+sp.cannonTier+' | 船壳:'+sp.hullTier;}).join('；'):'雇乘商船 | 船体:800/800 | 有效火炮:2/2 | 炮阶:凡铁 | 船壳:凡铁';
var _vL=['【⛵ 远洋航海动态遭遇锁骰报告 · 第'+state.voyLeg+'航段】','航线区域：'+_vRtVR.n+'（'+_vRtVR.path+'）｜天象：'+_vRecVR.wth,'锁骰结果：'+_vRecVR.roll+'/100 ➔ '+_vRecVR.summary];
if(_vRecVR.bt==='sea'){
_vL.push('⚔️ 战斗联动指引：请先描写遭遇瞬间并直接输出 [BattleStart]（战区：海战｜船只：'+_shipLine+'｜环境：'+_vRtVR.n+'·'+_vRecVR.wth+(_vRecVR.mon?('｜敌方核心：'+_vRecVR.mon):'')+'），切勿正文写死胜负！');
}else if(_vRecVR.bt==='under'){
_vL.push('🤿 水下打捞指引：若决定穿戴避水装备/潜水钟下潜遇敌，请输出 [BattleStart]（战区：水下｜环境：'+_vRtVR.n+'水下沉船带）。');
}else{
_vL.push('请承接以上锁骰遭遇生动描写航海分镜，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable> 同步时间、财富、行囊与舰船状态。');
}
state.report=_vL.join('\n');draw();return;
}
if(act==='dg-report'){
var _stDR=getLatestStat(),_dgOR=DUNGEON_PRESETS.find(function(x){return x.id===state.dgId;})||DUNGEON_PRESETS[0],_wkDR=getGameWeekId(_stDR.时间||'')||'412-11-w1';
var _rL=['【🗝️ 遗迹三幕探索锁骰结算报告】','探索地点：'+_dgOR.n+'（'+_dgOR.env+'）','准备状态：'+(state.dgLight?'已备照明/夜视':'无照明盲区')+'｜'+(state.dgScout?'已派前出探路':'常规推进')];
[1,2,3].forEach(function(no){var rec=loadDgRoll(_dgOR.id,no,_wkDR);if(rec)_rL.push('第'+no+'幕 [锁骰 '+rec.roll+'/100'+(rec.dbl?'·双骰':'')+']：'+rec.summary);});
_rL.push('请严格承接以上锁骰结果描写遗迹探索分镜（遇敌按第一幕结果标定 [BattleStart] 先手），并在文末同步 [StatusPanel] 与 <UpdateVariable>。');
state.report=_rL.join('\n');draw();return;
}


if(act==='wd-goto-inmate'){
  var _gId=(t.closest('[data-wb-id]')||t).getAttribute('data-wb-id'),_gb=WARDEN_BOUNTIES.find(function(x){return x.id===_gId;});
  var _gInms=loadPrisonInmates(),_gHit=_gInms.find(function(im){return im&&(im.bountyId===_gId||(_gb&&_wdCoreNm(im.nm)===_wdCoreNm(_gb.nm)));});
  if(_gHit)state.wSelInmate=_gHit.id;
  state.wSub='cell';draw();return;
}
if(act==='wd-hunt'){
  var _wbId=(t.closest('[data-wb-id]')||t).getAttribute('data-wb-id'),_wb=WARDEN_BOUNTIES.find(function(x){return x.id===_wbId;})||WARDEN_BOUNTIES[0];
  var _wDoneH=loadWardenDone();
  if(_wDoneH[_wb.id]){
    state.report='⚠️ 通缉目标【'+_wb.nm+'】已结案（'+(_wDoneH[_wb.id].status==='killed'?'已击杀领赏':'已生擒押解入铁棘塔')+'），不可重复领取黑铁缉捕令与悬赏！';
    draw();return;
  }
  var _stW=getLatestStat(),_tW=String(_stW.爵位||'无');
  var _escort=/联席典狱长|典狱长/.test(_tW)?'30名黑甲狱卒协同围捕':(/缉捕巡察官/.test(_tW)?'10名黑甲狱卒随行押阵':'持令单骑或携随行伙伴缉捕');
  state.report=['【⚖️ 铁棘塔典狱署 · 全境缉捕行动令】','执刑人身份：'+_tW+'｜部署兵力：'+_escort,'通缉目标：'+_wb.nm+'（'+_wb.tier+' · Lv.'+_wb.lv+'）','最后出没地点：'+_wb.loc,'悬赏罪状：'+_wb.crime,'赏金与功勋：击杀 '+_wb.gold+' 金｜生擒活口押回铁棘塔 '+Math.round(_wb.gold*1.4)+' 金（+40%）｜'+_wb.merit,'战术指引：'+_wb.note,'请承接此缉捕令推进追踪与抓捕剧情（交火时按规则展开 [BattleStart] 以便玩家开启【🪢留手/⛓️制服俘虏】生擒押回），并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
  draw();return;
}
if(act==='wd-kill-bounty'){
  var _wkId=(t.closest('[data-wb-id]')||t).getAttribute('data-wb-id'),_wbK=WARDEN_BOUNTIES.find(function(x){return x.id===_wkId;})||WARDEN_BOUNTIES[0];
  var _inmsK=loadPrisonInmates(),_wDoneK=loadWardenDone(_inmsK);
  if(_wDoneK[_wbK.id]){
    state.report='⚠️ 通缉目标【'+_wbK.nm+'】已结案（'+(_wDoneK[_wbK.id].status==='killed'?'已击杀领赏':'已生擒押入铁棘塔')+'），不可重复领赏！';
    draw();return;
  }
  _wDoneK[_wbK.id]={status:'killed',at:Date.now()};
  saveWardenDone(_wDoneK);
  state.report=['【⚔️ 铁棘塔典狱署 · 悬赏重犯击杀交证结案】','已击杀目标：'+_wbK.nm+'（'+_wbK.tier+' · Lv.'+_wbK.lv+'）','原定罪状：'+_wbK.crime,'结算建议：已向铁棘塔典狱署呈验击杀证物并由【卡珊德拉侯爵】签押销案；核发击杀赏金 +'+_wbK.gold+' 金与 '+_wbK.merit+'（该通缉令已永久销案锁定，不可重复领取）。','请承接交证领赏与销案剧情，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
  draw();return;
}
if(act==='wd-book-bounty'||act==='wd-book-custom'){
  var _inms=loadPrisonInmates(),_wDoneB=loadWardenDone(_inms),_bnm='',_bcr='',_blv=14,_bgold=40,_bid='';
  if(act==='wd-book-bounty'){
    var _wb2=WARDEN_BOUNTIES.find(function(x){return x.id===(t.closest('[data-wb-id]')||t).getAttribute('data-wb-id');})||WARDEN_BOUNTIES[0];
    _bnm=_wb2.nm;_bcr=_wb2.crime;_blv=_wb2.lv;_bgold=Math.round(_wb2.gold*1.4);_bid=_wb2.id;
  }else{
    var _iNm=host.querySelector('#cf-wd-newnm'),_iCr=host.querySelector('#cf-wd-newcr');
    _bnm=(_iNm?_iNm.value.trim():'')||'无名通缉悍匪';_bcr=(_iCr?_iCr.value.trim():'')||'抗法拒捕·生擒押回';
    var _mbC=_wdFindBountyByName(_bnm);
    if(_mbC){_bid=_mbC.id;_bnm=_mbC.nm;_blv=_mbC.lv;_bgold=Math.round(_mbC.gold*1.4);if(!_iCr||!_iCr.value.trim())_bcr=_mbC.crime;}
    state.wNewNm='';state.wNewCrime='';
  }
  var _dupInm=_inms.find(function(im){return im&&((_bid&&im.bountyId===_bid)||_wdCoreNm(im.nm)===_wdCoreNm(_bnm));});
  if(_dupInm||(_bid&&_wDoneB[_bid])){
    if(_dupInm){state.wSelInmate=_dupInm.id;state.wSub='cell';}
    if(_bid&&!_wDoneB[_bid]){_wDoneB[_bid]={status:'captured',at:Date.now(),inmateId:_dupInm?_dupInm.id:''};saveWardenDone(_wDoneB);}
    state.report='⚠️ 【'+_bnm+'】'+(_dupInm?'已在铁棘塔在押名册中（已自动定位至其牢房档案）':'已结案销榜')+'，不可重复押解入狱或重复领取悬赏！';
    draw();return;
  }
  var _newId='in_'+Date.now();
  var _rec={id:_newId,nm:_bnm,cell:'2F 重犯区·新押单间',lv:_blv,crime:_bcr,mood:'戴镣押解刚入狱',hint:'可立即提审逼供、转押 B1 潮汐水牢或交卡珊德拉复核归档'};
  if(_bid)_rec.bountyId=_bid;
  _inms.unshift(_rec);
  savePrisonInmates(_inms);
  if(_bid){_wDoneB[_bid]={status:'captured',at:Date.now(),inmateId:_newId};saveWardenDone(_wDoneB);}
  state.wSelInmate=_newId;state.wSub='cell';
  state.report=['【⛓️ 铁棘塔典狱署 · 罪犯生擒押解归案入狱】','入狱罪犯：'+_bnm+'（Lv.'+_blv+'）｜关押位置：2F 重犯区·新押单间（已加锁抑魔海铁手铐）','核定罪状：'+_bcr,'结算建议：已由铁棘塔证物库收押随身兵器，向总狱长【卡珊德拉侯爵】交接签押归档；生擒赏金 +'+_bgold+' 金（请按实际战果核发）与刑狱功勋记入档案'+(_bid?'（该通缉令已自动销案锁定，不可重复领赏）':'')+'。','请承接押解入狱与卡珊德拉交接剧情，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
  draw();return;
}
if(act==='ch-oath'||act==='ch-resect'){
  var st=getLatestStat()||{};
  var _ns=(act==='ch-oath')?((t.closest('[data-ch-sect]')||t).getAttribute('data-ch-sect')||'白荆棘正教'):((host.querySelector('#cf-ch-resect')&&host.querySelector('#cf-ch-resect').value)||'白荆棘正教');
  var _fm0=topWin.__eldFaithMeta,_fi0=_fm0?_fm0.calc(st):{sect:'无',lv:0,pts:0};
  var _newPts=(act==='ch-resect')?Math.floor((_fi0.pts||0)*0.5):Math.max(10,_fi0.pts||0);
  var _newLv=(act==='ch-resect')?0:Math.max(0,_fi0.lv||0);
  state.report=[
    '【⛪ 圣殿立誓 · '+(act==='ch-resect'?'改宗入教':'正式宣誓入教')+'】',
    '信仰宗派：'+_ns+(act==='ch-resect'?'（原宗派：'+_fi0.sect+'，奉献值折半保留 '+_newPts+' 点）':'（正式开启 CK3 奉献等级轨道，初始奉献值 +10）'),
    'MVU 更新：/信仰/宗派 ➔ "'+_ns+'"；/信仰/奉献等级 ➔ '+_newLv+'；/信仰/奉献值 ➔ '+_newPts+'。',
    '请描写庄严的宣誓入教仪式与在场神职/见证者反应，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'
  ].join('\n');
  if(topWin.__eldSfx)topWin.__eldSfx.play('epic');
  draw();return;
}
if(act==='ch-act'){
  var st=getLatestStat()||{};
  var _cop=((t.closest('[data-ch-op]')||t).getAttribute('data-ch-op'))||'mass';
  var _fm1=topWin.__eldFaithMeta,_fi1=_fm1?_fm1.calc(st):{sect:'白荆棘正教',lv:0,pts:0,stipend:0};
  var _wkL=topWin.__eldWeekLock,_wkK=(_wkL&&_wkL.getWeekId)?_wkL.getWeekId(st.时间||''):'wk0';
  if(_cop==='mass'){
    if(_wkL&&_wkL.markClaimed)_wkL.markClaimed(_wkK,'church','mass');
    state.report=['【⛪ 宗教事务 · 圣光弥撒 / 圣坛祈祷】','宗派：'+_fi1.sect+'（当前奉献 Lv.'+_fi1.lv+' · '+_fi1.pts+'点）','效果：魔力恢复至上限 + 获得半日【轻度暗影抗性】；/信仰/奉献值 +35；/财富/圣辉币 +8（独立记入圣辉币，不混入金币）。','请描写大圣堂或圣坛弥撒的庄严氛围，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>（若奉献值达标同步晋升 /信仰/奉献等级）。'].join('\n');
  }else if(_cop==='alms'){
    if(_wkL&&_wkL.markClaimed)_wkL.markClaimed(_wkK,'church','alms');
    state.report=['【🕊️ 宗教事务 · 施疗院义诊赈济 / 护教巡行】','宗派：'+_fi1.sect+'（当前奉献 Lv.'+_fi1.lv+' · '+_fi1.pts+'点）','效果：/信仰/奉献值 +45；/财富/圣辉币 +10；白百合温情派/民众风评提升。','请描写赈济义诊或护教巡行剧情，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
  }else if(_cop==='donate25'||_cop==='donate100'){
    var _dg=(_cop==='donate100'?100:25),_dp=(_cop==='donate100'?125:30),_dsh=(_cop==='donate100'?35:8);
    state.report=['【💰 宗教事务 · 圣坛布施捐献】','支出：/财富/金币 -'+_dg+' 金','回报：/信仰/奉献值 +'+_dp+'；/财富/圣辉币 +'+_dsh+'（严禁混入金币栏）。','请描写教廷司库登记布施功德簿与赐予圣辉币剧情，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
  }else if(_cop==='stipend'){
    if(_wkL&&_wkL.markClaimed)_wkL.markClaimed(_wkK,'church','stipend');
    state.report=['【👑 教廷周俸 · 领取奉献等级补贴】','阶位：'+_fi1.sect+' · '+_fi1.rank+'（Lv.'+_fi1.lv+'）','入账：/财富/圣辉币 +'+(_fi1.stipend||15)+' 圣辉币（本周已锁防重领）。','请简述司库发放本周圣辉币补贴，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
  }else if(_cop==='atone'){
    state.report=['【🕯️ 赎罪苦修 · 解除绝罚令】','支出：/财富/金币 -80 金；于大圣堂/圣坛完成公开忏悔苦修。','MVU 更新：/信仰/奉献等级 ➔ 0（恢复凡俗信众身份，解冻教廷内府与圣辉币权限）。','请描写大圣堂赎罪仪式，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
  }
  if(topWin.__eldSfx)topWin.__eldSfx.play('click');
  draw();return;
}
if(act==='ch-setamt'){
  state.chExAmt=Math.max(1,parseInt((t.closest('[data-amt]')||t).getAttribute('data-amt')||'10',10)||10);
  draw();return;
}
if(act==='ch-ex'){
  var _aEl=host.querySelector('#cf-ch-amt');
  var _amt=Math.max(1,parseInt((_aEl?_aEl.value:state.chExAmt)||10,10)||10);
  state.chExAmt=_amt;
  var _eop=((t.closest('[data-ex-op]')||t).getAttribute('data-ex-op'))||'g2sh';
  var _exMap={
    g2sh:['🪙→✝️ 教廷内府捐换圣辉币','支出：/财富/金币 -'+Math.ceil(_amt*2.5)+' 金','入账：/财富/圣辉币 +'+_amt+' 圣辉币；/信仰/奉献值 +'+(_amt*2)],
    sh2g:['✝️→🪙 教廷司库圣辉币折现（官方 1:2）','支出：/财富/圣辉币 -'+_amt+' 圣辉币','入账：/财富/金币 +'+(_amt*2)+' 金'],
    r2g_off:['🔥→🪙 炼狱灰烬钱庄官方平价兑金（1:1）','支出：/财富/赤币 -'+_amt+' 赤币','入账：/财富/金币 +'+_amt+' 金（三币严格独立分账）'],
    g2r_off:['🪙→🔥 炼狱灰烬钱庄官方平价兑赤币（1:1）','支出：/财富/金币 -'+_amt+' 金','入账：/财富/赤币 +'+_amt+' 赤币（三币严格独立分账）'],
    r2g_bm:['🌒 表界血契暗市跨界卖赤币（官方1:1 · 扣10%跨界费）','支出：/财富/赤币 -'+_amt+' 赤币','入账：/财富/金币 +'+Math.max(1,Math.floor(_amt*0.9))+' 金'],
    g2r_bm:['🌒 表界血契暗市跨界买赤币（官方1:1 · 含10%跨界费）','支出：/财富/金币 -'+Math.ceil(_amt*1.1)+' 金','入账：/财富/赤币 +'+_amt+' 赤币']
  };
  var _em=_exMap[_eop]||_exMap.g2sh;
  state.report=['【💱 三币换汇结算 · '+_em[0]+'】',_em[1],_em[2],'【防混记铁律】请严格按上述独立路径更新 /财富/金币、/财富/圣辉币、/财富/赤币，切勿把赤币或圣辉币混入金币，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
  if(topWin.__eldSfx)topWin.__eldSfx.play('coin');
  draw();return;
}
if(act==='ch-buy'){
  var st=getLatestStat()||{};
  var _gid=((t.closest('[data-ch-gid]')||t).getAttribute('data-ch-gid'))||'';
  var _fm2=topWin.__eldFaithMeta,_fi2=_fm2?_fm2.calc(st):{lv:0};
  var _disc2=(_fi2.lv>=2)?0.9:1;
  var _gDict={
    hw:{c:6,nm:'祝圣驱魔圣水×3'},oil:{c:12,nm:'晨曦白百合急救圣油×2'},tome:{c:38,nm:'【精铸】白百合祈礼法典（圣祝）'},
    shd:{c:42,nm:'【精铸】银辉圣约鸢盾（坚壁）'},stf:{c:95,nm:'【魔导】晨曦裁决圣杖（破魔·圣祝）'},
    arm:{c:105,nm:'【魔导】白荆棘圣殿胸甲（坚壁·偏折）'},ham:{c:210,nm:'【史诗】圣火天罚战锤（破魔·震荡）'},
    rob:{c:220,nm:'【史诗】星辉庇护大圣袍（魔导汲盾·以太自愈）'},cat:{c:320,nm:'【史诗】白荆棘圣约圣遗匣（神圣附魔催化剂）'}
  };
  var _gi=_gDict[_gid];
  if(_gi){
    var _gp=Math.max(1,Math.round(_gi.c*_disc2));
    state.report=['【🏛️ 教廷内府军需兑换】','物品：'+_gi.nm,'支出：/财富/圣辉币 -'+_gp+' 圣辉币'+(_fi2.lv>=2?'（已享 Lv.2+ 9折）':''),'入囊：/随身物品 新增 "'+_gi.nm+'"（严格写于 /随身物品）。','请描写教廷内府执事交接圣物剧情，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
    if(topWin.__eldSfx)topWin.__eldSfx.play('epic');
    draw();return;
  }
}
if(act==='ch-edict'){
  var st=getLatestStat()||{};
  var _eid=((t.closest('[data-ch-eid]')||t).getAttribute('data-ch-eid'))||'';
  var _tEl=host.querySelector('#cf-ch-target');state.chTarget=_tEl?_tEl.value.trim():'';
  var _fm3=topWin.__eldFaithMeta,_fi3=_fm3?_fm3.calc(st):{sect:'白荆棘正教',lv:3,rank:'白荆棘圣勋爵'};
  var _eDict={
    tolerate:{pts:150,sh:40,nm:'《亚人归化宽容敕令》',eff:'缓和审判庭盘查，领地与商行可合法招募亚人/精灵雇员，赛西莉亚/芭芭拉好感大涨'},
    tithe:{pts:150,sh:50,nm:'《全境什一税减免令》',eff:'全领地民心 +12、繁荣度 +8，帝国人族声望大幅提升'},
    hosp:{pts:120,sh:35,nm:'《施疗院与慈幼所扩建案》',eff:'在圣都及各领地兴建白百合施疗院，此后每周额外获得奉献值 +20 与民心提升'},
    crusade:{pts:200,sh:60,nm:'《白荆棘圣战动员令》',eff:'联合帝国骑士团与圣殿军清剿指定魔境/绝恶目标，圣殿骑士半价雇佣且全军附带【圣光破魔】'},
    truce:{pts:250,sh:80,nm:'《极北停战祈愿书》',eff:'以银辉旧约推动帝国与极北龙族信仰和谈，龙族声望 +25、北境边贸利润暴涨'},
    excomm:{pts:300,sh:100,nm:'《白荆棘绝罚令》',eff:'剥夺目标合法庇护、冻结帝国商路并挂全境圣殿悬赏通缉'}
  };
  var _ed=_eDict[_eid];
  if(_ed){
    state.report=[
      '【👑 枢机议会 · 帝国宗教方略表决】',
      '提案人：'+_fi3.sect+' · '+_fi3.rank+'（奉献 Lv.'+_fi3.lv+'）',
      '方略敕令：'+_ed.nm+(state.chTarget?('｜指定目标：'+state.chTarget):''),
      '消耗：/信仰/奉献值 -'+_ed.pts+'；/财富/圣辉币 -'+_ed.sh+' 圣辉币',
      '格局影响：'+_ed.eff,
      '请描写大圣堂枢机议会（奥菲莉亚/薇薇安/赛西莉亚或对应宗派高层）的激烈辩论与表决落槌，落实帝国格局与领地/声望变化，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'
    ].join('\n');
    if(topWin.__eldSfx)topWin.__eldSfx.play('epic');
    draw();return;
  }
}
if(act==='ch-hunt'){
  var st=getLatestStat()||{};
  var _hop=((t.closest('[data-hunt-op]')||t).getAttribute('data-hunt-op'))||'hg_cap';
  var _fmH=topWin.__eldFaithMeta,_fiH=_fmH?_fmH.calc(st):{sect:'白荆棘正教',lv:0,pts:0};
  if(_hop==='hg_kill'){
    state.report=[
      '【⚔️ 审判庭 · 异端狩猎令（追猎击杀 · 「白翼叛徒」含光）】',
      '接令身份：'+_fiH.sect+'（当前奉献 Lv.'+_fiH.lv+' · '+_fiH.pts+'点）',
      '通缉目标：含光（Lv.22 · 纯血人族 · 战士[灵巧轻刃] · 前【审判之手】成员）｜常驻：极北龙域 · 霜花暖穹 / 极光结界塔',
      '猎杀与结算规则：交锋须严格展开 [BattleStart] 结算（在霜花暖穹境内动武可能惊动霜雪白龙挚友驰援）；成功击杀并携证物（极光冰晶吊坠 / 审判之手银徽）返圣都审判庭交割后，立即结算 /信仰/奉献值 +320、/财富/圣辉币 +60、/财富/金币 +150、/声望/人族 +25（同时 /声望/龙族 -35 并与极北白龙结仇）。',
      '请承接此异端狩猎令推进极北追踪与对峙剧情，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'
    ].join('\n');
  }else if(_hop==='hg_cap'){
    state.report=[
      '【⛓️ 审判庭 · 异端狩猎令（留手生擒押审 · 「白翼叛徒」含光）】',
      '接令身份：'+_fiH.sect+'（当前奉献 Lv.'+_fiH.lv+' · '+_fiH.pts+'点）',
      '通缉目标：含光（Lv.22 · 纯血人族 · 战士[灵巧轻刃] · 前【审判之手】成员）｜常驻：极北龙域 · 霜花暖穹 / 极光结界塔',
      '生擒与高额奉献规则：交锋须展开 [BattleStart] 并开启【🪢 留手活捉】制服生擒；将含光押解回圣都审判庭（薇薇安 / 抑魔黑曜地牢）归案后，按高危重犯最高规格结算 /信仰/奉献值 +450、/财富/圣辉币 +85、/财富/金币 +200、/声望/人族 +30（若奉献值跨阶同步晋升 /信仰/奉献等级；同时 /声望/龙族 -40 并触发白龙一族反扑）。',
      '请承接此异端缉捕令推进极北追踪与生擒剧情，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'
    ].join('\n');
  }else if(_hop==='hg_save'){
    state.report=[
      '【🕊️ 极北暗访 · 查探「白翼叛徒」含光一案隐情】',
      '行动方向：暂不急于凭圣都通缉令动武，自行前往极北【冰晶峡谷 · 极光结界塔】与【霜花暖穹】一带暗中查访前【审判之手】剑士【含光】的行踪与当年北境支援小队覆灭一案的蛛丝马迹；亲眼见到本人后再凭事实自由抉择立场（揭开真相昭雪结伴，或改意执行缉捕）。',
      '请承接此暗访行程，先从踏入极北雪线或暗访线索自然切入（严格遵守世界书 UID 673 含光原设演绎），并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'
    ].join('\n');
  }else if(_hop==='clovis'){
    state.report=[
      '【🕯️ 审判庭 · 异端狩猎令（清剿永黯虚空圣会双首领）】',
      '接令身份：'+_fiH.sect+'（当前奉献 Lv.'+_fiH.lv+' · '+_fiH.pts+'点）',
      '通缉目标：晦日大祭司【克洛维斯】＆ 咏晦盲女【维斯塔】｜据点：中环废弃晦日修道院 / 圣都下城地下忏悔室',
      '结算回报：清剿或生擒单人交割审判庭可获 /信仰/奉献值 +260、/财富/圣辉币 +45、/财富/金币 +120、/声望/人族 +20（遇敌须展开 [BattleStart] 结算）。',
      '请承接此异端清剿令推进潜入调查与交锋剧情，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'
    ].join('\n');
  }else{
    state.report=[
      '【🩸 审判庭 · 净城异端清剿令（猩红渴肉圣龛 / 残星教团暗探）】',
      '接令身份：'+_fiH.sect+'（当前奉献 Lv.'+_fiH.lv+' · '+_fiH.pts+'点）',
      '行动任务：协同审判庭净城小队（薇薇安 / 诺拉）清剿圣都地下排水道或边境邪教据点，捣毁违禁血肉圣龛与残星执事。',
      '结算回报：清剿完成结算 /信仰/奉献值 +150、/财富/圣辉币 +25、/财富/金币 +80、/声望/人族 +12（遇敌须展开 [BattleStart] 结算）。',
      '请承接此净城清剿令推进剧情，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'
    ].join('\n');
  }
  if(topWin.__eldSfx)topWin.__eldSfx.play('epic');
  draw();return;
}

if(act==='orp-visit'||act==='orp-donate'||act==='orp-chat'||act==='orp-adopt'||act==='orp-adopt-sp'||act==='orp-care'){
  var _oMap={
    angelica:{nm:'安洁莉卡',race:'纯血人族',desc:'表面文静乖巧的白瓷少女，被领养后暴露重度依赖病娇本性、害怕被抛弃而渴求0距离贴身陪伴',init:'安洁莉卡{关系:养女|依赖:85/100|好感:55/100|Lv.1·纯血人族·未认证|状态:重度依赖·寸步不离|所在:随侍宅邸}'},
    lydia:{nm:'莉迪亚',race:'纯血人族',desc:'没落骑士遗孤，银灰短马尾、倔强守礼、立誓学会握剑护主',init:'莉迪亚{关系:养女|依赖:55/100|好感:50/100|Lv.1·纯血人族·未认证|状态:刻苦习剑·倔强护主|所在:随侍宅邸}'},
    sophie:{nm:'苏菲',race:'半精灵',desc:'安静内敛的半精灵观星少女，擅长手绘星图与抄写见闻',init:'苏菲{关系:养女|依赖:60/100|好感:52/100|Lv.1·半精灵·未认证|状态:静心绘星·温柔依赖|所在:随侍宅邸}'},
    hannah:{nm:'汉娜',race:'纯血人族',desc:'元气暖心的草药厨娘少女，擅长熬汤药与打理庄园果蔬',init:'汉娜{关系:养女|依赖:62/100|好感:55/100|Lv.1·纯血人族·未认证|状态:操持厨务·元气满满|所在:随侍宅邸}'},
    ruby:{nm:'露比',race:'垂耳兔裔',desc:'害羞细心的垂耳兔小书虫，戴圆眼镜擅长核对账目与记事',init:'露比{关系:养女|依赖:65/100|好感:52/100|Lv.1·垂耳兔裔·未认证|状态:认真记账·害羞黏人|所在:随侍宅邸}'}
  };
  var _oid=((t.closest('[data-orp-id]')||t).getAttribute('data-orp-id'))||'';
  var _og=_oMap[_oid]||null;
  if(act==='orp-visit'){
    var _who=((t.closest('[data-orp-who]')||t).getAttribute('data-orp-who'))||'院长特蕾莎';
    state.report=['【🕊️ 探访圣都下城 · 白百合孤儿院】','前往白百合慈幼院拜访【'+_who+'】，探望院内孩童并了解五位临届离院的 18 岁待领养少女（安洁莉卡/莉迪亚/苏菲/汉娜/露比）的近况。','请描写温馨细腻的院内日常与'+_who+'的互动，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
    draw();return;
  }
  if(act==='orp-donate'){
    state.report=['【🌾 白百合孤儿院 · 捐赠冬粮善款】','向圣都白百合孤儿院院长【特蕾莎】捐赠 20 金币冬粮与棉衣善款（同步扣减 /财富/金币 -20，提升 /声望/人族 +6，增进特蕾莎、格蕾丝与艾玛好感）。','请描写特蕾莎感动致谢与院内孩子们欢呼的暖心剧情，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
    draw();return;
  }
  if(act==='orp-chat'&&_og){
    state.report=['【💬 白百合孤儿院 · 探望相处】','在白百合孤儿院花圃/暖舍中与 18 岁待领养少女【'+_og.nm+'】（'+_og.race+' · '+_og.desc+'）单独相处谈心，请大姐姐格蕾丝或院长特蕾莎顺带介绍她的习惯与心愿。','请细腻描写与'+_og.nm+'的互动，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
    draw();return;
  }
  if(act==='orp-care'&&_og){
    state.report=['【🏠 家族亲眷 · 贴身陪伴与培养】','回到居所贴身陪伴已领养的亲眷少女【'+_og.nm+'】，为她购置新衣/传授技能/安抚情绪并推进日常养成（同步更新 /亲眷 中她的依赖、好感与成长状态）。','请细腻描写二人温馨/亲密的居家日常，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
    draw();return;
  }
  if((act==='orp-adopt'||act==='orp-adopt-sp')&&_og){
    var _isSp=(act==='orp-adopt-sp'),_fee=_isSp?80:20;
    state.report=[
      '【📜 圣都白百合孤儿院 · 正式领养审核与签契】',
      '拟领养少女：【'+_og.nm+'】（18岁 · '+_og.race+' · Lv.1 零起步培养 · 100%清白身世）',
      '审核方式：'+(_isSp?'特殊种族特别家访特批（向白百合慈幼院捐赠 80 金币善款并立下善待监护誓约，经院长特蕾莎核验通过）':'常规资质核验通过（声望/稳固居所/资产达标，缴纳 20 金币安家善款）'),
      '变量同步：/财富/金币 -'+_fee+'；/声望/人族 +'+(_isSp?10:5)+'；**保持 28 行 [StatusPanel] 不变**，在 `<JSONPatch>` 中向 `/亲眷` 新增：`"'+_og.init+'"`。',
      (_oid==='angelica'?'⚠️ 人物内核提示：安洁莉卡在院内极度文静乖巧，一旦真正签完领养文书踏入你的家门，她积压十五年的极度缺爱与分离焦虑会立刻爆发为重度依赖型病娇——死死抓着你的衣袖不肯松手，生怕自己被退回或抛弃，迫切需要你的 0 距离贴身安抚！':'请描写院长特蕾莎慈爱叮嘱、大姐姐格蕾丝含泪帮她收拾小包袱、以及带'+_og.nm+'回家的温情一幕！'),
      '文末请严格输出 28 行 [StatusPanel] 与 <UpdateVariable>。'
    ].join('\n');
    if(topWin.__eldSfx)topWin.__eldSfx.play('epic');
    draw();return;
  }
}

if(act==='crs-pick'||act==='crs-news'){
  var _cNames={dragon_war:'龙穹铁幕·人龙二次圣战前夜',blood_tide:'绯月潮汐·永夜黑帆南侵',inferno_rift:'赤曜裂穹·地核炼狱灰烬裂隙',mirror_blockade:'镜海封锁令·维涅齐亚关税风云',holy_curia:'白荆棘枢机暗变·圣都权力倾轧'};
  var _cid2=((t.closest('[data-crs-id]')||t).getAttribute('data-crs-id'))||'dragon_war';
  var _cnm=_cNames[_cid2]||_cid2;
  if(act==='crs-news'){
    state.report=['【📰 打听洲际大事件战报】','向往来商旅、酒馆情报贩或信使打听【'+_cnm+'】的最新战况、各方动向与物价行情（仅打听消息，保持完全自由立场，绝不强制卷入）。','请结合世界观暗线生动汇报当前局势进展，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
    draw();return;
  }
  var _clbl=((t.closest('[data-crs-lbl]')||t).getAttribute('data-crs-lbl'))||'主动介入';
  state.report=[
    '【🌍 洲际国度大事件 · 玩家自主切入】',
    '目标局势：【'+_cnm+'】',
    '旅者自选立场：'+_clbl,
    '自由度约束：完全尊重旅者所选立场与行事风格，后续仍允许随时倒戈、退场或顺势牟利，严禁强行按头！',
    '请以史诗感拉开该洲际大事件的切入序幕（引出关键势力使者/前线战报/暗市机会），并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'
  ].join('\n');
  if(topWin.__eldSfx)topWin.__eldSfx.play('epic');
  draw();return;
}

if(act==='wd-exec'){
  var _op=((t.closest('[data-wd-op]')||t).getAttribute('data-wd-op'))||'punish',_inms2=loadPrisonInmates(),_im=_inms2.find(function(x){return x.id===state.wSelInmate;})||_inms2[0];
  var _nEl=host.querySelector('#cf-wd-note'),_extraN=(_nEl?_nEl.value.trim():'');state.wNote=_extraN;
  if(_op==='cassandra'){
    state.report=['【🍮 铁棘塔顶层狱长厅 · 双典狱长联席核卷】','议题：与女总狱长【卡珊德拉侯爵】共同核验今日 B1–3F 在押名册、防务布岗与全境通缉卷宗'+(_extraN?('；重点商议：'+_extraN):''),'共治氛围：她主内狱总制与海崖防务，你主外缉逃犯与牢区管制；若已近深夜换岗后，海崖露台上或许正摆着她藏起来的蔚蓝港海盐焦糖布丁……','请描写顶层狱长厅的双典狱长共治互动与卡珊德拉好感变化，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
    draw();return;
  }
  if(_im){
    var _opMap={
      punish:{ttl:'⛓️ 狱中严刑管教与刑律惩戒',act:'对其执行合规铁棘刑律（转入 B1 潮汐水牢禁闭 / 加锁抑魔海铁重镣 / 海崖采石苦役加罚），以儆效尤压服牢区气焰',mood:'震慑屈服'},
      interrogate:{ttl:'🕯️ 铁棘塔审讯室提审逼供',act:'提押至 2F 密闭审讯室独立审讯，施压套取幕后主使、暗市接头暗号或隐藏赃款坐标',mood:'心理防线动摇'},
      pardon:{ttl:'📜 复核案卷平反 / 减刑特赦',act:'调阅高等法院与检控司原始卷宗，对冤案发起平反翻案或对立功者呈请卡珊德拉联署减刑特赦',mood:'感激涕零'},
      recruit:{ttl:'🗡️ 死囚甄别收编（线人 / 私兵）',act:'单独提审并权衡利弊，将其收编为潜伏黑市的眼线或戴罪立功的领地死士（须向卡珊德拉备案或秘行担责）',mood:'立誓效命'}
    }[_op];
    _im.mood=_opMap.mood;savePrisonInmates(_inms2);
    var _snxTip=(_im.id==='in_suningxue')?'\n角色联动提示：苏凝雪是极度颜控的北境软萌小公主，见高颜值/气度出众的执刑者会瞬间扔掉包袱、捧着锁链喊「终于撑到美人计了！我招我招我全都招！」并狂抖无关鸡毛蒜皮情报，暗中还会施展【霜雪微幻术】撒娇黏人求担保领回庄园。':'';
    state.report=['【'+_opMap.ttl+' · 铁棘塔管制令】','处置对象：'+_im.nm+'（'+_im.cell+' · Lv.'+_im.lv+'）','原定罪状：'+_im.crime,'执刑内容：'+_opMap.act+(_extraN?('；执刑补充：'+_extraN):''),'规则提示：严格按《圣辉帝国法典》与双典狱长共治法则演进；合理立威获卡珊德拉敬重与牢区秩序，若滥刑过界或私纵死囚可能引发卡珊德拉冷脸问责或检控司朱迪思追查。'+_snxTip,'请生动描写狱中管教/提审/处置过程与罪犯反应，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable>。'].join('\n');
    draw();return;
  }
}

if(act==='fish-cast'){if(topWin.__eldSfx)topWin.__eldSfx.play('fish');doOneFishCast();return;}
if(act==='fish-auto'){if(state.fAuto){stopAutoFish();draw();}else{state.fAuto=true;if(doOneFishCast()){state.fTimer=setInterval(function(){if(!state.fAuto||!host.isConnected){stopAutoFish();return;}if(!doOneFishCast())stopAutoFish();},480);}draw();}return;}
if(act==='fish-finish'){stopAutoFish();buildFishReport();return;}
if(act==='drg-awake'){
var chkTrial=host.querySelector('#cf-drg-trial');if(chkTrial&&!chkTrial.checked&&!state.drgTrialOk){state.report='⚠️ 尚未勾选确认完成【陨龙圣崖·真龙觉醒试炼】（须在剧情中凑齐太古龙心或3枚霸主龙晶并击败龙祖幻影后再提交觉醒）。';draw();return;}
var stD=getLatestStat(),rD=parseAuthRoster(stD),uD=rD.find(function(x){return x.id===state.aTarget;})||rD[0];
var isPlD=(uD.id==='player_main'),curLvD=uD.lv,jDefD=AUTH_JOBS.find(function(x){return x.k===state.aJob;})||AUTH_JOBS[0];
var bDefD=(BRANCH_DATA[jDefD.k]||[]).find(function(x){return x.n===state.aBr;})||(BRANCH_DATA[jDefD.k]||[])[0];
var isDualD=/霜焰|霜烬|雷炎|极夜|冰雷/.test(uD.race);
var newRaceD=/极夜|冰雷/.test(uD.race)?'极夜冰雷龙裔[真龙]':/雷炎/.test(uD.race)?'雷炎熔穹龙裔[真龙]':/霜焰|霜烬/.test(uD.race)?'辉金霜焰龙裔[真龙]':/白龙|霜雪|冰霜|霜翼|寒冰/.test(uD.race)?'霜雪白龙裔[真龙]':/黑龙|暗雷|雷翼|暗影|黑翼/.test(uD.race)?'暗雷黑龙裔[真龙]':'炽焰红龙裔[真龙]';
var nHpD=jDefD.hp0+jDefD.dh*(curLvD-1),nMpD=jDefD.mp0+jDefD.dm*(curLvD-1),nExpD=(isDualD?25:10)*curLvD*curLvD;
var brSksD=bDefD?bDefD.sks.filter(function(s){return curLvD>=s[0];}).map(function(s){return s[1];}):[];
var allSksD=[jDefD.sk].concat(brSksD);
state.report=[
'【🐉✨ 亚龙逆天觉醒纯血真龙 · 化形择职与门槛技一次性补领报告】',
'觉醒对象：'+uD.name+'（'+uD.role+' · Lv.'+curLvD+'）｜洗礼圣地：'+(state.fac||'极北·陨龙圣崖'),
'血脉蜕变：'+(isPlD?'/种族 replace 为':'更新 ['+uD.name+'] 折叠卡种族为')+'「'+newRaceD+'」（正式解锁自由化形人形，龙化沿用【'+(curLvD>=50?'太古龙鳞/太古龙爪':'古鳞/古爪')+'】；人形请按需换装人类兵甲）',
'择定职业与分支：'+jDefD.k+(bDefD?('（'+bDefD.n+'）'):'')+'｜新上限：生命 '+nHpD+'/'+nHpD+'｜魔力 '+nMpD+'/'+nMpD+'｜升级所需：'+nExpD,
'一次性补发 Lv.'+curLvD+' 以下全部已解锁职业/分支门槛技：'+allSksD.join('、')+'（龙化形态仍保留全部本源龙技/龙息！）',
(isPlD?'【双形态解锁】：人形现已开放六大职业与人类防具/兵器，战斗点击🐉龙化自动切换龙鳞+龙爪+巨龙技能组！':'【伴侣晋升提示】：若 ['+uD.name+'] 达成救赎誓约且好感 ≥80，可顺势移入 /伴侣 栏并卸去坐骑限制！'),
'请承接以上震撼人心的破茧化形与首次觉醒描写，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable> 完整同步血脉、职业、血蓝上限与技能变动。'
].join('\n');
draw();return;
}
if(act==='auth-roll'){
var stA=getLatestStat(),rA=parseAuthRoster(stA),uA=rA.find(function(x){return x.id===state.aTarget;})||rA[0];
var isPlA=(uA.id==='player_main'),curR=uA.race,curJ=uA.job,curLv=uA.lv;
if(curJ!=='未认证'||getAuthRecFor(uA.id)){draw();return;}
var isPureOrd=(curR==='纯血人族'||curR==='人类')&&!/傀儡术士/.test(curR)&&!/猎魔人|猎魔徽|五印徽记|狼学派|猫学派|狮鹫学派|熊学派|血猎|狩魔人|绯月狩王|见习夜哨/.test(uA.bag+' '+uA.status+' '+curJ);
var jDef=AUTH_JOBS.find(function(x){return x.k===state.aJob;})||AUTH_JOBS[0];
var roll=+(Math.random()*100).toFixed(2);
var isHoly=(isPureOrd&&roll<=3.0);
var finJob=isHoly?('圣·'+jDef.k):jDef.k;
var nHp=isHoly?(jDef.hhp0+jDef.hdh*(curLv-1)):(jDef.hp0+jDef.dh*(curLv-1));
var nMp=isHoly?(jDef.hmp0+jDef.hdm*(curLv-1)):(jDef.mp0+jDef.dm*(curLv-1));
var isDualR=/霜焰|霜烬|雷炎|极夜|冰雷/.test(curR),isAbR=/堕落魔龙/.test(curR);
var nExp=(isHoly?30:(isAbR?30:(isDualR?25:10)))*curLv*curLv;
var nSk=isHoly?jDef.hsk:jDef.sk;
var rep=[
(isHoly?'【职业觉醒星盘结算 · 🌟 冲天金色圣光！圣职者血脉觉醒！】':'【职业觉醒星盘结算 · ✨ 银蓝星辉认证成功】')+'（对象：'+uA.name+' · '+uA.role+'）',
'认证场所：'+(state.fac||stA.所在地||'职业觉醒星盘')+'｜掷骰：'+roll+' / 100.0（圣职门槛 ≤ 3.0%，不受命运双骰影响，该角色已永久锁定）',
'最终职业：'+finJob+'（Lv.'+curLv+'）｜升级所需经验：'+nExp,
'新血蓝上限：生命 '+nHp+'/'+nHp+'｜魔力 '+nMp+'/'+nMp,
'替换伴生技：将【基础】全力挥击(3MP) 替换为 '+nSk,
isPlA?(isHoly?'【圣裔天命】：/爵位 同步 replace 为「圣裔尊位（凌驾世俗百爵）」，冲天金光将迅速惊动教廷与审判庭前来接引受封（大圣堂登册当日发放圣赐庄园+50金+随侍管家）！':(/黑曜|幽影|黑市|暗影星盘|残碑|图腾|晶簇|星陨悬庭|星辉白玉城|星母圣殿|七浮岩/.test(state.fac||stA.所在地||'')||/魔裔|魅魔|血族|吸血鬼|血奴|魔狼|暗精灵|梦魇|哥布林|史莱姆|不死|冥裔|食尸鬼|怨灵|幽魂|豺狼人|食人魔|狗头人|拉弥亚|阿剌克涅|火灵|冰元素|亚龙|魔兽|海怪|星裔|星民|云羊/.test(curR)?'【暗夜/原初职业觉醒】：已通过本族/暗影契约完成职业认证（无需人类协会铁牌），正式获准按本职业准入持械与施放职业技能。':'【合法持械】：免费获颁【协会·F级黑铁牌】入 /随身物品，正式获准按本职业准入佩戴兵器。')):('【伙伴折叠卡同步】：请同步更新 '+uA.field+' 中 ['+uA.name+'] 的职业、生命/魔力上限、升级所需经验与伴生技能。'),
'请承接以上星盘精确判定生动描写觉醒仪式，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable> 同步变动。'
].join('\n');
if(topWin.__eldSfx)topWin.__eldSfx.play(isHoly?'epic':'craft');
saveAuthRecFor(uA.id,{roll:roll,isHoly:isHoly,finalJob:finJob,report:rep});
state.report=rep;draw();return;
}


if(/^(sea-add-can|sea-upg-can|sea-upg-hull|sea-repair)$/.test(act)&&state.eObj&&state.eObj.kind==='sea'){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var _whS=loadWhData(state.eObj.name),_stS=getLatestStat(),_myGS=(_stS.财富&&_stS.财富.金币!=null)?Number(_stS.财富.金币):0;
var _pAvS=Math.max(0,_myGS-state.eCostG-(state.eVaultNetIn||0)),_avGS=_pAvS+(_whS.gold||0);
var _tS=getTierDef('sea',state.eObj.assetLv||1);
function spendS(cost,note){
var fv=Math.min(_whS.gold||0,cost),fp=cost-fv;
if(fv>0){_whS.gold=(_whS.gold||0)-fv;saveWhData(_whS,state.eObj.name);state.whDirty=true;state.eVaultSpend=(state.eVaultSpend||0)+fv;}
state.eCostG+=fp;state.eChanges.push(note+'(-'+cost+'金)');state.report='';draw();
}
if(act==='sea-add-can'&&(state.eObj.cannons||0)<(_tS.maxCan||2)&&_avGS>=35){state.eObj.cannons=(state.eObj.cannons||0)+1;spendS(35,'增装1门船炮');}
else if(act==='sea-upg-can'){var _co=['凡铁','精铸','魔导','史诗'],_ci=Math.max(0,_co.indexOf(state.eObj.cannonTier||'凡铁')),_mc=Math.max(0,_co.indexOf(_tS.maxCanTier||'精铸')),_cc=(_ci+1)*45;if(_ci<_mc&&_avGS>=_cc){state.eObj.cannonTier=_co[_ci+1];spendS(_cc,'全舰炮阶升至'+state.eObj.cannonTier);}}
else if(act==='sea-upg-hull'){var _ho=['加固橡木壳','北境寒铁肋板','魔导护壳','星辉结界壳'],_hi=Math.max(0,_ho.indexOf(state.eObj.hullTier||'加固橡木壳')),_hc=(_hi+1)*60;if(_hi<Math.min(3,state.eObj.assetLv||1)&&_avGS>=_hc){state.eObj.hullTier=_ho[_hi+1];spendS(_hc,'船壳升级为'+state.eObj.hullTier);}}
else if(act==='sea-repair'&&state.eObj.hullHp<state.eObj.hullMax&&_avGS>=15){state.eObj.hullHp=state.eObj.hullMax;spendS(15,'船坞修满船体HP');}
return;
}
if(act==='asset-upgrade-tier'&&state.eObj){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var _tiersA=ASSET_TIERS[state.eObj.kind]||ASSET_TIERS.est,_nxA=_tiersA.find(function(x){return x.lv===(state.eObj.assetLv||1)+1;});
if(_nxA){
var _whA=loadWhData(state.eObj.name),_stA=getLatestStat(),_myGA=(_stA.财富&&_stA.财富.金币!=null)?Number(_stA.财富.金币):0;
var _pAvA=Math.max(0,_myGA-state.eCostG-(state.eVaultNetIn||0)),_avGA=_pAvA+(_whA.gold||0);
if(_avGA>=_nxA.cost){
var _fVA=Math.min(_whA.gold||0,_nxA.cost),_fPA=_nxA.cost-_fVA;
if(_fVA>0){_whA.gold=(_whA.gold||0)-_fVA;saveWhData(_whA,state.eObj.name);state.whDirty=true;state.eVaultSpend=(state.eVaultSpend||0)+_fVA;}
state.eCostG+=_fPA;state.eObj.assetLv=_nxA.lv;state.eObj.castle=_nxA.n;
if(state.eObj.kind==='sea'){state.eObj.hullMax=_nxA.hullMax;state.eObj.hullHp=_nxA.hullMax;state.eObj.crewMax=_nxA.popMax;}
if(state.eObj.kind==='prt'){state.eObj.berthMax=_nxA.berthMax;state.eObj.wkShips=_nxA.wkShips;state.eObj.pop=Math.max(state.eObj.pop,_nxA.popMax);}
var _matTxt=(_nxA.mats||[]).map(function(m){return m.k+'×'+m.q;}).join('、');
state.eChanges.push('⬆️ 资产升阶至【'+_nxA.n+'】(-'+_nxA.cost+'金'+(_matTxt?('·耗材:'+_matTxt):'')+')');
var _ecN=calcAssetEcon(state.eObj,_whA),_strN=fmtAsset10(state.eObj,_ecN);
var _netW=-(state.eCostG||0)-(state.eVaultNetIn||0);
var _upRep='【⬆️ 资产升阶完成同步指令】\n资产：'+state.eObj.name+' 正式升阶为【'+_nxA.n+'】！\n'+(_matTxt?('请自 /随身物品 或公仓扣除消耗材料：'+_matTxt+'\n'):'')+(_fVA>0?('🏦 已自本地资产金库直扣 '+_fVA+' 金'+(_netW===0?'（随身金币净变动 0 金，请勿重复扣除 /财富/金币）':'')+'\n'):'')+(_netW!==0?('💰 随身金币净变动（仅执行1次 delta /财富/金币）：'+(_netW>0?'+':'')+_netW+' 金\n'):'')+'请 replace /不动资产 中对应条目为：\n'+_strN;
state.report=_upRep;fillBox(_upRep,false);state.whSubmitted=true;state.whDirty=false;draw();
}
}
return;
}


if(act==='est-reset'){if(state.whDirty&&state.whSnap){try{saveWhAll(JSON.parse(state.whSnap));}catch(e){}}state.eObj=null;state.eCostG=0;state.eVaultNetIn=0;state.eVaultSpend=0;state.eChanges=[];state.privInDone={};state.selPub={};state.selPrivOut={};state.selPrivIn={};state.whDirty=false;state.report='';draw();return;}
if(act==='add-custlaw'&&state.eObj){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var clTxt=String(state.eCustLaw||'').replace(/[|｜{}；;]/g,'').trim().replace(/^[《<]+|[》>]+$/g,'').trim();
var clDesc=String(state.eCustLawDesc||'').replace(/[\r\n]+/g,' ').trim();
if(clTxt){
if(!state.eObj.customLaws)state.eObj.customLaws=[];
if(state.eObj.customLaws.indexOf(clTxt)===-1)state.eObj.customLaws.push(clTxt);
var whL=loadWhData(state.eObj.name);whL.lawDetails=whL.lawDetails||{};
if(clDesc)whL.lawDetails[clTxt]=clDesc;
saveWhData(whL,state.eObj.name);state.whDirty=true;
state.eChanges.push('颁布自定义法令【'+clTxt+'】'+(clDesc?'（'+clDesc.slice(0,28)+(clDesc.length>28?'…':'')+'）':''));
state.eCustLaw='';state.eCustLawDesc='';state.report='';draw();
}
return;
}
if(act==='wh-pub-all'&&state.eObj){
var whPA=loadWhData(state.eObj.name),allOn=whPA.pub.length>0&&whPA.pub.every(function(_,i){return !!state.selPub[i];});
state.selPub={};if(!allOn)whPA.pub.forEach(function(_,i){state.selPub[i]=true;});draw();return;
}
if((act==='wh-pub-bsell'||act==='wh-pub-btake'||act==='wh-pub-bship')&&state.eObj){
if(act==='wh-pub-btake'&&!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var whPB=loadWhData(state.eObj.name),idxs=Object.keys(state.selPub).map(Number).filter(function(i){return state.selPub[i]&&whPB.pub[i];}).sort(function(a,b){return b-a;});
if(idxs.length){
if(act==='wh-pub-bship'){
var stBS=getLatestStat(),estsBS=normAssetArr(stBS&&stBS.不动资产).map(parseAssetObj).filter(Boolean);
var okTrB=(state.eObj.kind==='shp')||estsBS.some(function(x){return x.kind==='shp';})||(normAssetArr(stBS&&stBS.不动资产).some(function(s){return /船员[：:]|周航运利[：:]/.test(s);}));
if(!okTrB)return;
}
var totV=0,nms=[];
idxs.forEach(function(i){var it=whPB.pub.splice(i,1)[0];if(it){nms.push(it.n+'×'+it.q);totV+=it.v*it.q;}});
var _bS=act==='wh-pub-bsell'?totV:(act==='wh-pub-bship'?Math.round(totV*1.6):0),_bG=Math.floor(_bS/100);
if(_bG>0)whPB.gold=(whPB.gold||0)+_bG;
saveWhData(whPB,state.eObj.name);state.whDirty=true;state.selPub={};
var _bRem=_bS%100,_bNote=_bG>0?('其中'+_bG+'金已直入本地金库·勿重加/财富/金币'+(_bRem>0?'，仅零头+'+_bRem+'银请delta/财富/银币':'')):('+'+_bRem+'银请delta/财富/银币');
if(act==='wh-pub-bsell')state.eChanges.push('公仓批量变现【'+nms.join('、')+'】(总'+fmtMoney(_bS)+'：'+_bNote+')');
else if(act==='wh-pub-btake')state.eChanges.push('公仓批量支取【'+nms.join('、')+'】入 /随身物品');
else state.eChanges.push('公仓批量调拨【'+nms.join('、')+'】走自家商行/远洋高溢价售出(总'+fmtMoney(_bS)+'：'+_bNote+')');
state.report='';draw();
}
return;
}
if((act==='wh-priv-bout'||act==='wh-priv-allout')&&state.eObj){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var whPO=loadWhData(state.eObj.name);
var oIdxs=(act==='wh-priv-allout')?whPO.priv.map(function(_,i){return i;}).reverse():Object.keys(state.selPrivOut).map(Number).filter(function(i){return state.selPrivOut[i]&&whPO.priv[i];}).sort(function(a,b){return b-a;});
if(oIdxs.length){
var outNms=[];
oIdxs.forEach(function(i){var nm=whPO.priv.splice(i,1)[0];if(nm)outNms.push(nm);});
saveWhData(whPO,state.eObj.name);state.whDirty=true;state.selPrivOut={};
var stBO=getLatestStat(),bgO=(Array.isArray(stBO.随身物品)?stBO.随身物品:[]).filter(function(x){return x&&x!=='空'&&x!=='无';});outNms.forEach(function(onm){bgO.forEach(function(x,xi){if(x===onm&&state.privInDone[xi])delete state.privInDone[xi];});});
state.eChanges.push('自私仓批量支取【'+outNms.reverse().join('、')+'】(请 insert 入 /随身物品)');
state.report='';draw();
}
return;
}
if((act==='wh-priv-bin'||act==='wh-priv-allin')&&state.eObj){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var stPI=getLatestStat(),bagPI=(Array.isArray(stPI.随身物品)?stPI.随身物品:[]).filter(function(x){return x&&x!=='空'&&x!=='无';});
var iIdxs=(act==='wh-priv-allin')?bagPI.map(function(_,i){return i;}).filter(function(i){return !state.privInDone[i];}):Object.keys(state.selPrivIn).map(Number).filter(function(i){return state.selPrivIn[i]&&bagPI[i]&&!state.privInDone[i];});
if(iIdxs.length){
var whPI=loadWhData(state.eObj.name),inNms=[];
iIdxs.forEach(function(i){state.privInDone[i]=true;whPI.priv.push(bagPI[i]);inNms.push(bagPI[i]);});
saveWhData(whPI,state.eObj.name);state.whDirty=true;state.selPrivIn={};
state.eChanges.push('批量存入私仓【'+inNms.join('、')+'】(请从 /随身物品 remove)');
state.report='';draw();
}
return;
}
if(act==='wh-harvest'&&state.eObj){
var stH=getLatestStat(),wkH=getGameWeekId(stH.时间||''),whH=loadWhData(state.eObj.name);
if(wkH&&whH.lastHarvWeek===wkH){draw();return;}
var bLH=getBldList(state.eObj.kind),added=[];
bLH.forEach(function(bd){
var cnt=state.eObj.blds[bd.k]||0;
if(cnt>0&&bd.good&&bd.gQty>0){
var _hFlv=Math.max(1,Math.min(3,(state.eObj.bldLvs&&state.eObj.bldLvs[bd.k])||1)),totQ=Math.max(1,Math.round(bd.gQty*[1,1,1.85,2.85][_hFlv]*cnt));
var ex=whH.pub.find(function(x){return x.n===bd.good;});
if(ex)ex.q+=totQ;else whH.pub.push({n:bd.good,q:totQ,v:bd.gVal||50});
added.push(bd.good+'×'+totQ);
}
});
if(wkH)whH.lastHarvWeek=wkH;
saveWhData(whH,state.eObj.name);state.whDirty=true;
if(added.length)state.eChanges.push('本周产业产出入公仓（'+added.join('、')+'）');
state.report='';draw();return;
}
if(/^wh-gold-(in|out)/.test(act)&&state.eObj){
if(!isPlayerAtEstate(state.eObj,getLatestStat())){draw();return;}
var whG=loadWhData(state.eObj.name),stGG=getLatestStat(),myG0=(stGG.财富&&stGG.财富.金币!=null)?Number(stGG.财富.金币):0,pAv=Math.max(0,myG0-state.eCostG-(state.eVaultNetIn||0));
if(act.indexOf('wh-gold-in')===0){
var amtI=act==='wh-gold-inall'?pAv:(act==='wh-gold-in50'?50:10);amtI=Math.min(amtI,pAv);
if(amtI>0){whG.gold=(whG.gold||0)+amtI;saveWhData(whG,state.eObj.name);state.whDirty=true;state.eVaultNetIn=(state.eVaultNetIn||0)+amtI;state.eChanges.push('存入'+(state.eObj.kind==='drg'?'宝窟':state.eObj.kind==='lair'?'魔窟':'资产')+'金库 +'+amtI+'金');state.report='';draw();}
}else{
var vAv=whG.gold||0,amtO=act==='wh-gold-outall'?vAv:(act==='wh-gold-out50'?50:10);amtO=Math.min(amtO,vAv);
if(amtO>0){whG.gold=vAv-amtO;saveWhData(whG,state.eObj.name);state.whDirty=true;state.eVaultNetIn=(state.eVaultNetIn||0)-amtO;state.eChanges.push('自'+(state.eObj.kind==='drg'?'宝窟':state.eObj.kind==='lair'?'魔窟':'资产')+'金库取出 +'+amtO+'金');state.report='';draw();}
}
return;
}
if(act==='est-toggle-cur'&&state.eObj){
var whC=loadWhData(state.eObj.name);whC.settleCur=(whC.settleCur==='red'?'gold':'red');saveWhData(whC,state.eObj.name);state.whDirty=true;state.report='';draw();return;
}
if(act==='est-report'&&state.eObj){
var whR=loadWhData(state.eObj.name),ecR=calcAssetEcon(state.eObj,whR),str10=fmtAsset10(state.eObj,ecR);
var kTitle=state.eObj.kind==='prt'?'独立海湾与港口政务同步报告':state.eObj.kind==='sea'?'远洋舰船政务与改造同步报告':state.eObj.kind==='lair'?'魔巢政务与魔窟双仓同步报告（魔物专属）':state.eObj.kind==='free'?'自由自治领政务同步报告（化外万族自治）':state.eObj.kind==='drg'?'真龙龙巢政务与宝窟同步报告':state.eObj.kind==='bld'?'暗夜血堡政务与仓库同步报告':state.eObj.kind==='shp'?'商行经营与仓库同步报告':'领地政务与仓库同步报告';
var RL=['【'+kTitle+'】'];
RL.push('管辖资产：'+state.eObj.name+'（'+state.eObj.zone+'）'+(ecR.eco&&ecR.eco.k!=='normal'?('｜🧬 '+ecR.eco.name):''));
if(ecR.eco&&ecR.eco.aiNote)RL.push(ecR.eco.aiNote);
if(state.eChanges.length)RL.push('本次举措与仓库存取：'+state.eChanges.join('；')+(state.eVaultSpend>0?'（已自本地'+(state.eObj.kind==='drg'?'宝窟':state.eObj.kind==='lair'?'魔窟':'资产')+'金库直扣 '+state.eVaultSpend+' 金）':''));
var _netWallG=-(state.eCostG||0)-(state.eVaultNetIn||0);
if(_netWallG!==0)RL.push('💰 随身金币净变动（请仅按此汇总执行 1 次 delta /财富/金币，勿重复扣加）：'+(_netWallG>0?('+'+_netWallG):String(_netWallG))+' 金');
RL.push((state.eObj.kind==='drg'?'宝窟金库结余':state.eObj.kind==='lair'?'魔窟金库结余':'资产金库结余')+'：'+(whR.gold||0)+' 金｜私仓存品：'+(whR.priv.length?whR.priv.length+' 件':'空'));
if(state.eObj.kind==='est'||state.eObj.kind==='free'){
  if(ecR.eco&&ecR.eco.noFood)RL.push(ecR.eco.foodTileLbl+'：'+ecR.eco.foodTileVal+'（无需消耗凡人谷物粮草）');
  else RL.push('粮储收支：当前 '+state.eObj.food+' KG（周产 '+ecR.foodProd+' KG / 周耗 '+ecR.foodNeed+' KG，净 '+(ecR.foodNet>=0?'+':'')+ecR.foodNet+' KG）');
}
if(state.eObj.kind==='sea'){var _seR=getShipEffCan(state.eObj);RL.push('舰船战备：船体 '+state.eObj.hullHp+'/'+state.eObj.hullMax+'｜有效火炮 '+_seR.eff+'/'+_seR.tot+' 门('+state.eObj.cannonTier+')｜船壳 '+state.eObj.hullTier);}
if(state.eObj.kind==='prt'&&ecR.prtInfo){RL.push('港口运作：泊位 '+Math.min(state.eObj.berthUsed||3,ecR.prtInfo.berthMax)+'/'+ecR.prtInfo.berthMax+'（周吞吐 '+ecR.prtInfo.effShips+' 艘）｜关税 '+ecR.prtInfo.tariff+'%｜周港誉变动 '+(ecR.morDelta>=0?'+':'')+ecR.morDelta);}
if(state.eObj.customLaws&&state.eObj.customLaws.length){
var ldMap=whR.lawDetails||{};
var audTip=state.eObj.kind==='est'?'（⚠️ 若触碰圣辉总法红线，周一/周四【帝国封地督查院·贝拉】将率队查法！）':state.eObj.kind==='drg'?'（⚠️ 若触碰《龙血尊严律》红线，极北【赤焰王庭·蒂娜皇室督察】将介入问责！）':state.eObj.kind==='bld'?'（⚠️ 若触碰猩红血律红线，血庭【血律裁决团】将上门核查！）':'';
RL.push('自定义法典生效中（供巡查官核验）：'+state.eObj.customLaws.map(function(cn){var cn0=String(cn).replace(/^[《<]+|[》>]+$/g,'').trim();return '《'+cn0+'》'+(ldMap[cn]?('：'+ldMap[cn]):(ldMap[cn0]?('：'+ldMap[cn0]):''));}).join('；')+audTip);
}
RL.push('防务战力评定：综合战力 '+ecR.defScore+'｜现役 '+state.eObj.guardN+'/'+ecR.barrCap+'人｜有效 Lv.'+ecR.effGuardLv+'｜可直接入[BattleStart]我方军势：'+ecR.battleLegionStr);
var _rLbl=(state.eObj.kind==='prt')?{acct:'港务总管',stew:'船坞大匠',drill:'缉私水师长'}:(state.eObj.kind==='sea')?{acct:'总舵手',stew:'水手长',drill:'首席炮长'}:(state.eObj.kind==='lair')?{acct:'黑窖军师',stew:'巢穴大萨满',drill:'督战头目'}:{acct:'大账房',stew:'总管家',drill:'守备教头'};var stfArr=[];if(whR.staff.acct)stfArr.push(_rLbl.acct+':'+whR.staff.acct);if(whR.staff.stew)stfArr.push(_rLbl.stew+':'+whR.staff.stew);if(whR.staff.drill)stfArr.push(_rLbl.drill+':'+whR.staff.drill);
if(stfArr.length)RL.push('留守人事委任：'+stfArr.join('｜'));
var _curNote=(ecR.eco&&ecR.eco.infernalCoin&&whR.settleCur==='red')?'（🔥 炼狱生态已选按 1:1 折算入账 /财富/炼狱赤币，严禁混记入金币！）':'';
RL.push('每周精细财政：总收入 +'+fmtMoney(ecR.grossRev)+' ➖ 总支出 -'+fmtMoney(ecR.grossExp)+'（'+(ecR.eco?ecR.eco.guardPayLbl:'军饷')+' '+fmtMoney(ecR.guardPay)+' + 维护 '+fmtMoney(ecR.maintCost)+' + 上缴 '+fmtMoney(ecR.crownTax)+'） ＝ 周净收入 '+(ecR.netRev>=0?('+'+fmtMoney(ecR.netRev)):('-'+fmtMoney(Math.abs(ecR.netRev))))+_curNote);
var _wkER=getGameWeekId((getLatestStat()||{}).时间||'');
if(_wkER&&topWin.__eldWeekLock&&topWin.__eldWeekLock.isClaimed(_wkER,'allPayday','all')){
RL.push('⚠️ 【防重复结算锁】：本周周一总收益已结清！本次报告仅同步建设、仓库与法典变动，严禁再次发放本周领地周净收入。');
}
RL.push('最新 /不动资产 '+((state.eObj.kind==='bld'||state.eObj.kind==='drg'||state.eObj.kind==='lair')?'9':'10')+'段标准值（请 replace 同步）：');
RL.push(str10);
RL.push('请承接以上政务、仓库存取与管家回报生动描写运转与对抗剧情，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable> 同步不动资产、财富与行囊变动。');
state.report=RL.join('\n');draw();return;
}

if(act==='fill'||act==='send'){if(!fillBox(state.report,act==='send'))alert('未找到酒馆输入框，请手动复制。');else{if(state.tab==='estate'){state.whSubmitted=true;state.whDirty=false;}if(state.tab==='shop'){commitPendingShopAction();}if(isModal)closeModal();}return;}
if(act==='roll'){
var st=getLatestStat(),clvs=getCraftLevels(st),curLv=Number(st.等级)||1,curHp=(st.生命&&st.生命.当前!=null)?Number(st.生命.当前):100,maxHp=(st.生命&&st.生命.上限!=null)?Number(st.生命.上限):100;
var activeK=(state.tab==='custom')?state.cType:state.tab,cMeta=CRAFTS.find(function(x){return x.k===activeK;})||CRAFTS[0],myTier=clvs[activeK]||0;
var locStr=(state.fac||'')+' '+(st.所在地||''),hasHoly=!!(cMeta.holy&&cMeta.holy.test(locStr))||checkOwnShopHere(st,locStr);
var rec=getActiveRec();if(!rec)return;
var rCombo=detectCraftCombo((Array.isArray(st.副职)?st.副职:[]).join('、'));
state._comboBonus=(rCombo&&((rCombo.indexOf('神兵铸魔师')!==-1&&(activeK==='forge'||activeK==='enchant'))||(rCombo.indexOf('构装锻造师')!==-1&&(activeK==='forge'||activeK==='tech'))||(rCombo.indexOf('以太秘药学者')!==-1&&(activeK==='alchemy'||activeK==='enchant'))||(rCombo.indexOf('星轨魔导匠')!==-1&&(activeK==='enchant'||activeK==='tech'))))?8:0;
var rMpCost=Math.max(1,Math.round(rec.mp*((rCombo&&rCombo.indexOf('神兵铸魔师')!==-1&&(activeK==='forge'||activeK==='enchant'))?0.8:1)));
var rPoisonEx=(rCombo&&rCombo.indexOf('淬毒秘银匠')!==-1&&/涂油|银油|爆裂弹|秘银散弹|闪光弹|震荡地雷|毒雾|毒箭/.test(rec.n));
var od=calcOdds(rec,myTier,hasHoly);if(od.blocked)return;
if(rec.gemSocket){
var _gTgt=getEncTargets(st).find(function(x){return x.k==='j';})||getEncTargets(st)[3];
var _gPrev=buildEncPreview(_gTgt.info,rec,state.encGem||'红宝石','');
state.report=['【星辉附魔台 · 💎 饰品宝石镶嵌/换珠结算 · ✅ 完成】','镶入宝石：'+String(state.encGem||'红宝石')+'｜目标饰品：'+_gTgt.info.raw,'消耗魔力：-'+rMpCost+' MP｜推进耗时：约 '+rec.min+' 分钟','宝石变动：从 /随身物品 扣除【'+String(state.encGem||'红宝石')+'】×1'+(state.ignoreBag?'（如现场采买请同步扣对应金币）':'')+'（若满槽无损换珠，请将拆下的旧宝石返还至 /随身物品）','饰品精确同步（replace /饰品）：'+(_gPrev.ok?_gPrev.next:('更新目标饰品括号内（镶:'+String(state.encGem||'红宝石')+'）')),'成长结算：+0 EXP｜熟练度 +0（战斗面板 V3.22.0 自动实算全部宝石属性）','请承接以上结果简短描写镶嵌打磨过程，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable> 同步时间、魔力、宝石与饰品变动。'].join('\n');
draw();return;
}
if(rec.repair){
var rMats=rec.mats.map(function(m){return m[0]+'×'+m[1];}).join('、');
state.report=['【工艺工坊修缮结算 · ✅ 修缮完成】','工艺类型：'+cMeta.t+'｜项目：'+rec.n,'消耗魔力：-'+rMpCost+' MP'+(rMpCost<rec.mp?'（神兵铸魔师-20%）':'')+'｜推进耗时：约 '+rec.min+' 分钟','扣除材料：'+rMats+(state.ignoreBag?'（如现场采买请同步扣对应银币）':'（请从 /随身物品 remove）'),'修缮对象：'+(state.giftTo?('伙伴/坐骑 ['+state.giftTo+'] 的受损武器/防具/副手盾牌（请同步更新其折叠卡耐久后缀）'):'主角自身受损装备（武器 / 副手 / 防具 / 马铠，请同步 replace 更新对应耐久后缀）'),'修缮效果：目标装备耐久度恢复 +'+(detectCraftCombo((Array.isArray(st.副职)?st.副职:[]).join('、')).indexOf('复合兵甲宗匠')!==-1?60:40)+'%（最高 100%，满耐久省略后缀）；+0 EXP｜熟练度 +0','请承接以上结果简短描写修缮过程，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable> 同步时间、魔力、材料与装备耐久后缀。'].join('\n');
draw();return;
}
var hasLucky=Array.isArray(st.专长)&&st.专长.some(function(x){return String(x).indexOf('命运双骰')!==-1;});
var r1=1+Math.floor(Math.random()*100),r2=hasLucky?(1+Math.floor(Math.random()*100)):r1;
var roll=hasLucky?Math.min(r1,r2):r1;
var luckyTxt=hasLucky?('（🎲命运双骰 '+r1+'/'+r2+' 取优）'):'';
var isCrit=(roll<=od.crit),isOk=(roll<=od.fin);
var savedByCharm=(!isOk&&od.canBoom&&state.useCharm&&roll>=86);
var isBoom=(!isOk&&od.canBoom&&!state.useCharm&&roll>=86);
var expDef=EXP_BY_TIER[rec.tier]||EXP_BY_TIER[0],gainExp=0;
if(isOk&&myTier>=1&&curLv<=expDef.cap)gainExp=expDef.pct>0?'升级所需100%':(expDef.min+Math.floor(Math.random()*(expDef.max-expDef.min+1)));
var addProf=(isOk&&myTier>=1&&myTier<4&&rec.tier>=myTier);
var usedMats=rec.mats.map(function(m){return m[0]+'×'+m[1];});
var baseCons=rec.mats.filter(function(m){return !m[2];}).map(function(m){return m[0]+'×'+m[1];});
var coreSaved=rec.mats.filter(function(m){return m[2];}).map(function(m){return m[0]+'×'+m[1];});
if(state.useBoost)usedMats.push(cMeta.boost+'×1');
if(state.useCharm&&od.canBoom)usedMats.push('宗师保底护符×1');
var lines=['【工艺工坊造物结算 · '+(isCrit?'✨ 大成功！':isOk?'✅ 制作成功！':isBoom?'💥 越阶炸炉/碎胚！':'💨 普通失败（保全核心主材）')+'】'];
lines.push('工艺类型：'+cMeta.t+'（当前阶位：'+['基础手艺','见习','匠师','大师','宗师'][myTier]+'）｜目标：'+rec.n+'（'+TIER_NAMES[rec.tier]+'）');
lines.push('判定详情：基础'+od.base+'%'+(hasHoly?' + 设施15%':'')+(state.useBoost?' + '+cMeta.boost+'15%':'')+(od.comboB?' + 合徽'+od.comboB+'%':'')+' = 最终成功率 '+od.fin+'%｜掷骰：'+roll+' / 100'+luckyTxt+(od.canBoom?'（≥86炸炉）':''));
lines.push('消耗魔力：-'+rMpCost+' MP'+(rMpCost<rec.mp?'（神兵铸魔师-20%）':'')+'｜推进耗时：约 '+rec.min+' 分钟');
if(isOk){
lines.push('扣除材料：'+usedMats.join('、')+(state.ignoreBag?'（如现场采买请同步扣对应金币/银币）':'（请从 /随身物品 remove）'));
if(state.tab==='enchant'){
var _eTg=getEncTargets(st).find(function(x){return x.k===state.encSlot;})||getEncTargets(st)[0];
var _chosenRec=rec,_blindNote='';
if(rec.isBlind){
  var _bp=getBlindPool(state.encSlot,myTier);
  var _bpFresh=_bp.filter(function(x){return _eTg.info.tags.indexOf(x.tag)===-1;});
  var _srcPool=_bpFresh.length?_bpFresh:_bp;
  _chosenRec=_srcPool.length?_srcPool[Math.floor(Math.random()*_srcPool.length)]:rec;
  _blindNote='🎲 灵感盲刻觉醒词条：【'+(_chosenRec.tag||_chosenRec.n)+'】！\n';
}
var _ePrev=buildEncPreview(_eTg.info,_chosenRec,state.encGem,_chosenRec.tag||'');
lines.push(_blindNote+'刻阵结果：'+(_chosenRec.n||rec.n)+(isCrit?' 【✨ 大成功星辉共鸣：免除本次耗蓝或附微幅灵光！】':'')+'（'+(_chosenRec.out||rec.out)+'）');
if(_eTg&&!_eTg.info.empty&&_ePrev.ok&&_chosenRec.slot!=='none'){
  lines.push('装备精确同步（replace '+_eTg.field+'）：'+_eTg.info.raw+' ➔ '+_ePrev.next);
}
if(_chosenRec.sk){lines.push('技能栏联动：请将 '+_chosenRec.sk+' 写入 /技能（若原装备有旧同部位主动铭文技请覆盖替换）。');}
if(state.giftTo){lines.push('【🎁 为伙伴刻写铭文】：请将本次铭文同步写入【'+state.giftTo+'】的对应装备后缀并提升好感 +4~+8！');}
}else{
lines.push('成品产出：'+rec.n+(rPoisonEx?' ×2（✦淬毒秘银匠涂油/爆弹产量+1）':'')+(isCrit?' 【✨ 大成功优良成色：可附微幅优良词条或免除本次耗蓝】':'')+'（'+rec.out+'）'+(state.giftTo?('\n【🎁 亲手赠予伙伴养成】：请将此成品直接赠予【'+state.giftTo+'】换装（同步更新其武器/防具或独立马鞍槽并提升好感 +4~+8）！'):''));
}
lines.push('经验与熟练度：+'+gainExp+' EXP'+(addProf?'｜/副职 '+cMeta.t+' 熟练度 +1！':'（未达升阶品阶或基础手艺，不加熟练度）'));
}else if(isBoom){
var hpLoss=Math.max(5,Math.round(maxHp*0.1));
var boomEx=state.useBoost?('、'+cMeta.boost+'×1'):'';
lines.push('炸炉代价：基础辅材全扣'+(boomEx?'（含'+boomEx.slice(1)+'）':'')+'，并损毁 1 份核心主材（'+(coreSaved[0]||usedMats[0])+'）；制作者受轻度灼伤（/生命/当前 -'+hpLoss+'，剩余 '+Math.max(1,curHp-hpLoss)+'/'+maxHp+'）！');
lines.push('经验与熟练度：+0 EXP｜熟练度 +0');
}else{
var failEx=[];if(baseCons.length)failEx.push(baseCons.join('、'));if(state.useBoost)failEx.push(cMeta.boost+'×1');if(state.useCharm&&od.canBoom)failEx.push('宗师保底护符×1'+(savedByCharm?'（成功抵挡炸炉！）':''));
lines.push('失败扣材：仅扣除 '+(failEx.length?failEx.join('、'):'魔力与时间')+'，核心稀有主材（'+(coreSaved.length?coreSaved.join('、'):'无')+'）100% 保全退回！');
lines.push('副产物：获得 1 件【残次品·'+rec.n.replace(/【[^】]+】/g,'')+'】（可半价售出或拆解回料）；+0 EXP｜熟练度 +0');
}
if(rec.isCustom)lines.push('【自创造物红线】：成品命名须带标准【品阶】前缀，数值严格对齐同阶基准与底材等价原则。');
lines.push('请承接以上精确掷骰结果生动描写手作过程，并在文末输出 28 行 [StatusPanel] 与 <UpdateVariable> 同步时间、魔力、材料、成品、经验与副职熟练度变化。');
if(topWin.__eldSfx)topWin.__eldSfx.play((isCrit||rec.tier>=3)?'epic':(isOk?'craft':'alert'));
state.report=lines.join('\n');
draw();
}
}
};
host.onchange=function(ev){
var t=ev.target;if(!t)return;
if(t.id==='eld-sh-cur-mgr'){var _stM=getLatestStat(),_dbm=getMergedShops(_stM),_cm=_dbm.list.find(function(x){return x.id===_dbm.selId;})||_dbm.list[0];if(_cm){var _mo=getShopCandidates(_stM,_cm).find(function(x){return x.id===t.value;});_cm.mgr=_mo?(_mo.isSelf?'亲自看店':_mo.n.split('（')[0]):'亲自看店';saveShopData(_dbm);state.report='';state.pendingShopCommit=null;draw();}return;}
if(t.id==='eld-sh-cur-zone'){var _stZ=getLatestStat(),_dbz=getMergedShops(_stZ),_cz=_dbz.list.find(function(x){return x.id===_dbz.selId;})||_dbz.list[0];if(_cz&&SHOP_ZONES.some(function(z){return z.id===t.value;})){_cz.zoneId=t.value;saveShopData(_dbz);state.report='';state.pendingShopCommit=null;draw();}return;}
if(t.id==='eld-sh-cur-gld'){var _dbg=getMergedShops(getLatestStat()),_cg=_dbg.list.find(function(x){return x.id===_dbg.selId;})||_dbg.list[0];if(_cg){_cg.guildName=t.value||'';saveShopData(_dbg);state.report='';state.pendingShopCommit=null;draw();}return;}
var whCk=t.getAttribute&&t.getAttribute('data-wh-ck');
if(whCk){var cp=whCk.split(':'),ckK=cp[0],ckI=cp[1];if(ckK==='pub')state.selPub[ckI]=!!t.checked;else if(ckK==='pout')state.selPrivOut[ckI]=!!t.checked;else if(ckK==='pin')state.selPrivIn[ckI]=!!t.checked;draw();return;}
var opt=t.getAttribute&&t.getAttribute('data-cf-opt');
if(opt==='boost'){state.useBoost=!!t.checked;draw();}
else if(opt==='charm'){state.useCharm=!!t.checked;draw();}
else if(opt==='ignoreBag'){state.ignoreBag=!!t.checked;draw();}
else if(t.id==='cf-ctype'){state.cType=t.value;state.report='';draw();}
else if(t.id==='cf-ctier'){state.cTier=parseInt(t.value,10)||0;state.report='';draw();}
else if(t.id==='cf-fpool'){state.fPool=t.value;draw();}
else if(t.id==='cf-fbait'){state.fBait=t.value;draw();}
else if(t.id==='cf-frod'){state.fRodOverride=parseInt(t.value,10);draw();}
else if(t.id==='cf-drg-trial'){state.drgTrialOk=!!t.checked;return;}
if(t.id==='cf-ajob'){state.aJob=t.value;state.aBr='';draw();}
else if(t.id==='cf-abr'){state.aBr=t.value;draw();}
else if(t.id==='cf-dg-sel'){state.dgId=t.value;state.report='';draw();}
else if(t.id==='cf-dg-light'){state.dgLight=!!t.checked;draw();}
else if(t.id==='cf-dg-scout'){state.dgScout=!!t.checked;draw();}
else if(t.id==='cf-atarget'){state.aTarget=t.value;state.drgTrialOk=false;state.report='';draw();}
else if(t.id==='cf-esel'){if(state.eObj){state.eDrafts[state.eObj.name]={eObj:state.eObj,eOrigBlds:state.eOrigBlds,eCostG:state.eCostG,eVaultNetIn:state.eVaultNetIn,eVaultSpend:state.eVaultSpend,eChanges:state.eChanges};}var ni=parseInt(t.value,10)||0;state.eIdx=ni;state.eObj=null;state.eChanges=[];state.privInDone={};state.selPub={};state.selPrivOut={};state.selPrivIn={};state.report='';draw();}
else if(t.id==='cf-gift'){state.giftTo=t.value;}
else if(t.id==='cf-arch-file'){var _af=t.files&&t.files[0];if(_af){var _fr=new FileReader();_fr.onload=function(){var _taF=host.querySelector('#cf-arch-ta'),_msF=host.querySelector('#cf-arch-msg');if(_taF)_taF.value=String(_fr.result||'');if(_msF)_msF.textContent='已载入文件：'+_af.name+'，请点「📥 粘贴并直写世界书」完成导入！';};_fr.readAsText(_af,'utf-8');}}
else if(t.id==='cf-est-eco'&&state.eObj){var whEco=loadWhData(state.eObj.name);whEco.ecoMode=String(t.value||'auto');saveWhData(whEco,state.eObj.name);state.whDirty=true;var _em=EST_ECO_MODES.find(function(x){return x.k===whEco.ecoMode;});state.eChanges.push('切换领地军制生态为：'+(_em?_em.n:whEco.ecoMode));state.report='';draw();}
else if(t.id==='cf-prt-tariff'&&state.eObj){var _ntf=Math.max(5,Math.min(25,parseInt(t.value,10)||10));state.eObj.tariff=_ntf;state.eChanges.push('调整港口关税至 '+_ntf+'%');state.report='';draw();}
else if(t.id==='cf-stf-acct'||t.id==='cf-stf-stew'||t.id==='cf-stf-drill'){if(!state.eObj)return;var whS=loadWhData(state.eObj.name);var sk=t.id.replace('cf-stf-',''),nv=t.value;
if(nv){var _allS=loadWhAll().byAsset||{},_dup='';['acct','stew','drill'].forEach(function(k0){if(k0!==sk&&whS.staff[k0]===nv)_dup='本处';});Object.keys(_allS).forEach(function(ak){if(ak!==state.eObj.name&&ak!=='_default'&&_allS[ak]&&_allS[ak].staff){['acct','stew','drill'].forEach(function(k0){if(_allS[ak].staff[k0]===nv)_dup=ak;});}});if(_dup){draw();return;}}
whS.staff[sk]=nv;saveWhData(whS,state.eObj.name);state.whDirty=true;state.eChanges.push('委任'+((state.eObj.kind==='prt'?{acct:'港务总管',stew:'船坞大匠',drill:'缉私水师长'}:state.eObj.kind==='sea'?{acct:'总舵手',stew:'水手长',drill:'首席炮长'}:state.eObj.kind==='lair'?{acct:'黑窖军师',stew:'巢穴大萨满',drill:'督战头目'}:{acct:'大账房',stew:'总管家',drill:'守备教头'})[sk])+'：'+(nv||'卸任'));draw();}
};
host.oninput=function(ev){
var t=ev.target;if(!t)return;
if(t.id==='cf-wiki-q'){state.wikiQ=t.value||'';draw();setTimeout(function(){var wi=host.querySelector('#cf-wiki-q');if(wi){wi.focus();wi.selectionStart=wi.selectionEnd=wi.value.length;}},0);return;}
if(t.id==='cf-pigeon-note'){state.pigeonNote=t.value||'';return;}
if(t.id==='cf-gal-q'){
state.galQ=t.value||'';
var _gg=host.querySelector('#cf-gal-grid');
if(_gg){
var _allG=(Array.isArray(topWin.__eldPortraitSet)?topWin.__eldPortraitSet:[]),_fmG=topWin.__eldNpcFac||{},_ftG=topWin.__eldFacTheme||{};
var _qG=state.galQ.trim().toLowerCase(),_fkG=state.galFac||'all';
var _lstG=_allG.filter(function(nm){var fc=_fmG[nm]||'n';if(_fkG!=='all'&&fc!==_fkG)return false;if(_qG&&nm.toLowerCase().indexOf(_qG)===-1)return false;return true;});
_gg.innerHTML=_lstG.length?'<div style="display:flex;flex-wrap:wrap;gap:3px;max-height:140px;overflow-y:auto;padding-top:4px;">'+_lstG.map(function(nm){var fc=_fmG[nm]||'n',th=_ftG[fc]||{ic:'👤',ac:'#9ad6ff'};var _cAll=(typeof topWin.__eldGetPortraitVariants==='function')?topWin.__eldGetPortraitVariants(nm).filter(function(vx){return vx.style!=='custom';}).length:3,_mA=' <span style="color:'+(_cAll>=6?'#ff9ec6':(_cAll>=5?'#ffca7a':(_cAll>=4?'#ffe082':'#9bc4e2')))+';font-size:8px;">×'+_cAll+'</span>';return '<button type="button" class="eld-cf-sbtn" data-cf-act="gal-view" data-gal-nm="'+esc(nm)+'" data-gal-fac="'+esc(fc)+'" style="padding:2px 5px;font-size:9px;border-color:'+th.ac+';color:#f0e8d4;">'+th.ic+' '+esc(nm)+_mA+'</button>';}).join('')+'</div>':'<div style="font-size:9px;color:#8a7a55;padding:4px;">未匹配到对应立绘。</div>';
}
return;
}
if(t.id==='cf-tr-cap')state.trCap=parseInt(t.value,10)||50;
else if(t.id==='cf-cname')state.cName=t.value;
else if(t.id==='cf-cdesc')state.cDesc=t.value;
else if(t.id==='cf-custlaw')state.eCustLaw=t.value;
else if(t.id==='cf-custlaw-desc')state.eCustLawDesc=t.value;
else if(t.id==='cf-prt-tariff'&&state.eObj){var _ltf=Math.max(5,Math.min(25,parseInt(t.value,10)||10));state.eObj.tariff=_ltf;var _vl=host.querySelector('#cf-prt-tariff-val'),_hl=host.querySelector('#cf-prt-tariff-hint');if(_vl)_vl.textContent='当前 '+_ltf+'%（松手实时重算收支）';if(_hl)_hl.textContent=_ltf<=9?'🟢 低税招徕（周泊船量 +25%｜周港誉 +3｜商界缓涨）':(_ltf<=15?'🟡 均衡标准（收支稳健｜周港誉 +1）':'🔴 重税暴利（单船关税大涨，但客流萎缩且易滋生走私）');}
};
draw();
}
function closeModal(){
if(typeof topWin.__eldCfBeforeClose==='function'){try{topWin.__eldCfBeforeClose();}catch(e){}topWin.__eldCfBeforeClose=null;}
var ns=doc.querySelectorAll('#eld-cf-modal');for(var i=0;i<ns.length;i++)ns[i].remove();
if(topWin.__eldCfEsc){try{doc.removeEventListener('keydown',topWin.__eldCfEsc);}catch(e){}topWin.__eldCfEsc=null;}
}
function openModal(initTab,fac){
if(topWin.__eldBgm&&typeof topWin.__eldBgm.closeHandbook==='function')topWin.__eldBgm.closeHandbook();
if(doc.getElementById('eld-cf-modal')){closeModal();return;}
var m=doc.createElement('div');m.id='eld-cf-modal';
var inner=doc.createElement('div');inner.className='eld-cf-host';
m.appendChild(inner);
var tx=0,ty=0;
m.addEventListener('touchstart',function(e){if(e.touches&&e.touches.length===1){tx=e.touches[0].clientX;ty=e.touches[0].clientY;}},{passive:true});
m.addEventListener('touchend',function(e){if(e.target===m&&e.changedTouches&&e.changedTouches.length&&Math.abs(e.changedTouches[0].clientX-tx)<12&&Math.abs(e.changedTouches[0].clientY-ty)<12){if(e.cancelable)e.preventDefault();closeModal();}});
m.addEventListener('click',function(e){if(e.target===m)closeModal();});
topWin.__eldCfEsc=function(e){if(e&&e.key==='Escape'){if(doc.getElementById('eld-vn-lightbox'))return;closeModal();}};
doc.addEventListener('keydown',topWin.__eldCfEsc);
doc.body.appendChild(m);
renderStudio(inner,initTab||'forge',fac||'',true);
}
function mapTypeKey(s){if(/炼金|药/.test(s))return 'alchemy';if(/附魔|铭文/.test(s))return 'enchant';if(/技师|发条|机械/.test(s))return 'tech';if(/裁缝|制革|缝/.test(s))return 'tailor';if(/料理|烹饪|厨/.test(s))return 'cook';if(/自创|蓝图/.test(s))return 'custom';return 'forge';}
var busy=false;
function scanCraft(){
if(!isCurrentCard()){closeModal();return;}
if(busy)return;busy=true;
try{
var chat=doc.getElementById('chat');if(!chat)return;
var mesList=chat.querySelectorAll('.mes');
for(var i=Math.max(0,mesList.length-3);i<mesList.length;i++){
var te=mesList[i].querySelector('.mes_text');if(!te)continue;
var ms=te.querySelectorAll('.eld-craft-mount');
if(ms.length){ms.forEach(function(m){if(m.getAttribute('data-cv')!=='2'){m.setAttribute('data-cv','2');renderStudio(m,m.getAttribute('data-ct')||'forge',decodeURIComponent(m.getAttribute('data-cf')||''),false);}});continue;}
var tc=te.textContent||'';
var hasC=(tc.indexOf('[CraftStart]')!==-1&&tc.indexOf('[/CraftStart]')!==-1);
var hasF=(tc.indexOf('[FishStart]')!==-1&&tc.indexOf('[/FishStart]')!==-1);
var hasA=(tc.indexOf('[JobAuth]')!==-1&&tc.indexOf('[/JobAuth]')!==-1);
var hasT=(tc.indexOf('[TradeStart]')!==-1&&tc.indexOf('[/TradeStart]')!==-1);
var hasD=(tc.indexOf('[DungeonStart]')!==-1&&tc.indexOf('[/DungeonStart]')!==-1);
var hasV=(tc.indexOf('[VoyageStart]')!==-1&&tc.indexOf('[/VoyageStart]')!==-1);
if(hasC||hasF||hasA||hasT||hasD||hasV){
var detOpen=[];te.querySelectorAll('details').forEach(function(d){detOpen.push(!!d.open);});
var html=te.innerHTML;
if(hasC){
html=html.replace(/\[CraftStart\]([\s\S]*?)\[\/CraftStart\]/gi,function(_,body){
var raw=String(body||'').replace(/<[^>]+>/g,' ').trim();
var tm=raw.match(/类型[：:]\s*([^｜|\n]+)/),fm=raw.match(/设施[：:]\s*([^｜|\n]+)/);
return '<div class="eld-craft-mount" data-ct="'+mapTypeKey(tm?tm[1]:raw)+'" data-cf="'+encodeURIComponent(fm?fm[1].trim():'')+'"></div>';
});
}
if(hasF){
html=html.replace(/\[FishStart\]([\s\S]*?)\[\/FishStart\]/gi,function(_,body){
var raw=String(body||'').replace(/<[^>]+>/g,' ').trim();
var wm=raw.match(/水域[：:]\s*([^｜|\n]+)/);
return '<div class="eld-craft-mount" data-ct="fish" data-cf="'+encodeURIComponent(wm?wm[1].trim():raw)+'"></div>';
});
}
if(hasT){html=html.replace(/\[TradeStart\]([\s\S]*?)\[\/TradeStart\]/gi,function(){return '<div class="eld-craft-mount" data-ct="trade" data-cf=""></div>';});}
if(hasD){html=html.replace(/\[DungeonStart\]([\s\S]*?)\[\/DungeonStart\]/gi,function(){return '<div class="eld-craft-mount" data-ct="dungeon" data-cf=""></div>';});}
if(hasV){html=html.replace(/\[VoyageStart\]([\s\S]*?)\[\/VoyageStart\]/gi,function(){return '<div class="eld-craft-mount" data-ct="voyage" data-cf=""></div>';});}
if(hasA){
html=html.replace(/\[JobAuth\]([\s\S]*?)\[\/JobAuth\]/gi,function(_,body){
var raw=String(body||'').replace(/<[^>]+>/g,' ').trim();
var pm=raw.match(/场所[：:]\s*([^｜|\n]+)/),tm=raw.match(/(?:对象|角色|伙伴)[：:]\s*([^｜|\n]+)/),mm=raw.match(/类型[：:]\s*([^｜|\n]+)/);
var pack=(pm?pm[1].trim():raw)+'@@'+(tm?tm[1].trim():'')+'@@'+(mm?mm[1].trim():'');
return '<div class="eld-craft-mount" data-ct="auth" data-cf="'+encodeURIComponent(pack)+'"></div>';
});
}
te.innerHTML=html;
if(detOpen.length)te.querySelectorAll('details').forEach(function(d,di){if(detOpen[di])d.open=true;});
te.querySelectorAll('.eld-craft-mount').forEach(function(m){m.setAttribute('data-cv','2');renderStudio(m,m.getAttribute('data-ct')||'forge',decodeURIComponent(m.getAttribute('data-cf')||''),false);});
if(typeof topWin.__eldStatusScan==='function')topWin.__eldStatusScan();
}
}
}finally{busy=false;}
}
return {openModal:openModal,closeModal:closeModal,scan:scanCraft};