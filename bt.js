/* @eld-ver:8.6.2 */
(function(){
var topWin=window;try{while(topWin.parent&&topWin.parent!==topWin){if(topWin.parent.document)topWin=topWin.parent;else break;}}catch(e){}
var doc=document,topDoc=topWin.document||document;
var _BT_MEM=(topWin.__eldLsMem||(topWin.__eldLsMem={}));
function _btLsGet(k){if(typeof topWin.__eldLsGet==='function')return topWin.__eldLsGet(k);if(Object.prototype.hasOwnProperty.call(_BT_MEM,k))return _BT_MEM[k];try{var v=topWin.localStorage.getItem(k);if(v!==null)_BT_MEM[k]=v;return v;}catch(e){return null;}}
function _btLsSet(k,v){if(typeof topWin.__eldLsSet==='function')return topWin.__eldLsSet(k,v);var s=String(v);_BT_MEM[k]=s;try{topWin.localStorage.setItem(k,s);return true;}catch(e){try{if(typeof topWin.__eldPurgeLsBloat==='function')topWin.__eldPurgeLsBloat(false);topWin.localStorage.setItem(k,s);return true;}catch(e2){return false;}}}
function _btLsDel(k){if(typeof topWin.__eldLsDel==='function')return topWin.__eldLsDel(k);delete _BT_MEM[k];try{topWin.localStorage.removeItem(k);}catch(e){}}
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function fillBox(t,send){var ta=topDoc.getElementById('send_textarea');if(!ta)return false;ta.value=t;ta.dispatchEvent(new Event('input',{bubbles:true}));ta.dispatchEvent(new Event('change',{bubbles:true}));ta.focus();if(send)setTimeout(function(){var b=topDoc.getElementById('send_but');if(b)b.click();},120);return true;}

function ensureBtCss(){var SID='eld-battle-system-style';var old=doc.getElementById(SID);if(old&&old.getAttribute('data-v')==='3280')return;if(old)old.remove();var stEl=doc.createElement('style');stEl.id=SID;stEl.setAttribute('data-v','3280');stEl.textContent='@keyframes eldBtFloat{0%{opacity:0;transform:translate(-50%,8px) scale(.82)}18%{opacity:1;transform:translate(-50%,-4px) scale(1.08)}75%{opacity:1;transform:translate(-50%,-24px) scale(1)}100%{opacity:0;transform:translate(-50%,-36px) scale(.94)}}@keyframes eldBtShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-4px)}40%{transform:translateX(4px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}.eld-bt-unit.fx-shake{animation:eldBtShake .2s ease-out;box-shadow:0 0 12px rgba(255,96,96,.55) !important;border-color:#ff6b6b !important;}.eld-bt-fx-pop{position:absolute;left:50%;top:14px;z-index:12;pointer-events:none;font-size:12.5px;font-weight:900;white-space:nowrap;text-shadow:0 1px 4px rgba(0,0,0,.95),0 0 8px rgba(0,0,0,.85);animation:eldBtFloat .95s ease-out forwards;}.eld-bt-fx-pop.fx-dmg{color:#ff7b7b;}.eld-bt-fx-pop.fx-crit{color:#ffd54f;font-size:14.5px;text-shadow:0 0 10px rgba(255,152,0,.9),0 1px 4px #000;}.eld-bt-fx-pop.fx-true{color:#df9bff;font-size:12px;top:2px;text-shadow:0 0 9px rgba(186,85,255,.95),0 1px 3px #000;}.eld-bt-fx-pop.fx-heal{color:#69f0ae;}.eld-bt-fx-pop.fx-sh{color:#80d8ff;}.eld-bt-fx-pop.fx-ev{color:#d8e6f2;font-size:11.5px;}.eld-bt-buffs{display:flex;flex-wrap:wrap;gap:3px;margin-top:3px;}.eld-bt-bchip{font-size:8.5px;padding:0 4px;border-radius:2px;line-height:1.45;border:1px solid #4a3d26;background:rgba(20,16,12,.88);color:#e3d6ae;white-space:nowrap;}.eld-bt-bchip.b-pos{border-color:#4b9e72;background:rgba(16,40,28,.9);color:#b8ffd8;}.eld-bt-bchip.b-neg{border-color:#b84242;background:rgba(48,14,16,.9);color:#ffc4c4;}.eld-bt-bchip.b-sp{border-color:#b88832;background:rgba(46,34,12,.92);color:#ffe89e;}.eld-bt-bchip.b-arc{border-color:#9e5ce6;background:rgba(34,16,52,.92);color:#e6c8ff;}.eld-bt-btn.cover-btn{border-color:#4b9e72;border-left:2.5px solid #82e6b0;background:linear-gradient(180deg,#122920,#0c1c16);color:#c8ffe0;}.eld-bt-btn.cover-btn:hover:not(:disabled){border-color:#82e6b0;background:linear-gradient(180deg,#17382b,#10261d);box-shadow:0 0 10px rgba(105,240,174,.22);}.eld-bt-mini-btn.cov-on{border-color:#69f0ae;background:linear-gradient(180deg,#153829,#0d241a);color:#b8ffd8;font-weight:bold;}.eld-bt-int-card{margin:4px 0 6px;padding:9px 10px;background:radial-gradient(120% 80% at 50% 0%,rgba(232,83,74,.24),transparent 68%),linear-gradient(180deg,#291011,#16090a);border:1.5px solid #e8534a;border-left:3.5px solid #ffe074;border-radius:3px;box-shadow:0 0 18px rgba(232,83,74,.32),inset 0 1px 0 rgba(255,220,160,.16);animation:eldBtPulse 1.5s ease-in-out infinite;}.eld-bt-int-hdr{font-size:12px;font-weight:bold;color:#ffe680;letter-spacing:.8px;margin-bottom:4px;display:flex;justify-content:space-between;align-items:center;gap:6px;}.eld-bt-int-desc{font-size:10.5px;color:#f5d6cf;line-height:1.5;margin-bottom:7px;}.eld-bt-int-acts{display:flex;flex-direction:column;gap:5px;}.eld-bt-int-btn{cursor:pointer;touch-action:manipulation;padding:6px 9px;border-radius:2px;font-family:inherit;font-size:11px;font-weight:bold;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:6px;border:1px solid #d4af37;background:linear-gradient(90deg,#3d2b10,#261a0a);color:#fff2c2;transition:transform .08s,box-shadow .14s;}.eld-bt-int-btn:hover{box-shadow:0 0 12px rgba(212,175,55,.35);transform:translateY(-0.5px);}.eld-bt-int-btn.skip{border-color:#664642;background:linear-gradient(180deg,#211312,#160d0c);color:#c9a6a0;font-weight:normal;justify-content:center;font-size:10px;}@keyframes eldBtPulse{0%,100%{box-shadow:0 0 0 1px rgba(255,152,0,.38),0 0 10px rgba(255,138,0,.18)}50%{box-shadow:0 0 0 1px rgba(255,193,7,.78),0 0 16px rgba(255,138,0,.38)}}@keyframes eldBtLowHp{0%,100%{filter:brightness(1)}50%{filter:brightness(1.28)}}@keyframes eldBtShim{0%{transform:translateX(-140%) skewX(-22deg)}45%,100%{transform:translateX(260%) skewX(-22deg)}}.eld-bt-wrap{--bt-bdr:#78613a;--bt-acc:#d4af37;--bt-glow:rgba(212,175,55,.11);--bt-axis:#7a633b;position:relative;width:100%;max-width:448px;margin:10px auto;background:radial-gradient(120% 55% at 50% 0%,var(--bt-glow) 0%,transparent 65%),linear-gradient(180deg,#17130c 0%,#0c0a07 100%);border:1px solid var(--bt-bdr);border-radius:3px;padding:11px;font-family:Georgia,"Songti SC",serif;color:#d6c69c;font-size:11px;box-shadow:0 8px 24px rgba(0,0,0,.68),inset 0 1px 0 rgba(255,236,184,.12);user-select:none;overflow:hidden}.eld-bt-wrap::before,.eld-bt-wrap::after{content:"";position:absolute;width:11px;height:11px;pointer-events:none;z-index:2;border-color:var(--bt-acc);opacity:.78}.eld-bt-wrap::before{top:3px;left:3px;border-top:1.5px solid var(--bt-acc);border-left:1.5px solid var(--bt-acc)}.eld-bt-wrap::after{bottom:3px;right:3px;border-bottom:1.5px solid var(--bt-acc);border-right:1.5px solid var(--bt-acc)}.eld-bt-wrap.zn-inferno{--bt-bdr:#8c3c2e;--bt-acc:#e86446;--bt-glow:rgba(217,72,59,.19);--bt-axis:#a84432;background:radial-gradient(120% 52% at 50% 0%,var(--bt-glow) 0%,transparent 64%),linear-gradient(180deg,#1c0e0b 0%,#0d0706 100%)}.eld-bt-wrap.zn-frost{--bt-bdr:#467496;--bt-acc:#8ad2ff;--bt-glow:rgba(92,179,230,.17);--bt-axis:#4f85ad;background:radial-gradient(120% 52% at 50% 0%,var(--bt-glow) 0%,transparent 64%),linear-gradient(180deg,#101a24 0%,#080d14 100%)}.eld-bt-wrap.zn-night{--bt-bdr:#6d4a8a;--bt-acc:#c494f5;--bt-glow:rgba(154,88,214,.17);--bt-axis:#7d559e;background:radial-gradient(120% 52% at 50% 0%,var(--bt-glow) 0%,transparent 64%),linear-gradient(180deg,#171020 0%,#0a070f 100%)}.eld-bt-wrap.zn-sea{--bt-bdr:#367199;--bt-acc:#6ec9f5;--bt-glow:rgba(56,158,212,.18);--bt-axis:#3d7fa8;background:radial-gradient(120% 52% at 50% 0%,var(--bt-glow) 0%,transparent 64%),linear-gradient(180deg,#0c1924 0%,#070e15 100%)}.eld-bt-wrap.zn-sky{--bt-bdr:#a68842;--bt-acc:#ffe28a;--bt-glow:rgba(232,193,96,.18);--bt-axis:#b8974a;background:radial-gradient(120% 52% at 50% 0%,var(--bt-glow) 0%,transparent 64%),linear-gradient(180deg,#171522 0%,#0c0b12 100%)}.eld-bt-wrap.zn-desert{--bt-bdr:#946b38;--bt-acc:#f0b256;--bt-glow:rgba(219,144,58,.16);--bt-axis:#a6793e;background:radial-gradient(120% 52% at 50% 0%,var(--bt-glow) 0%,transparent 64%),linear-gradient(180deg,#1c140b 0%,#0e0a06 100%)}.eld-bt-head{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:0 2px 8px;margin-bottom:8px;border-bottom:1px solid rgba(201,162,74,.28);position:relative}.eld-bt-head::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:1px;background:linear-gradient(90deg,transparent,var(--bt-acc),transparent);opacity:.42}.eld-bt-title{font-size:13px;font-weight:bold;color:#f5ead0;letter-spacing:1.6px;text-shadow:0 1px 8px rgba(240,210,130,.24)}.eld-bt-env{font-size:10px;color:#c2b086;background:rgba(26,21,14,.88);border:1px solid rgba(122,99,59,.65);border-radius:2px;padding:2px 6px;box-shadow:inset 0 1px 0 rgba(255,255,255,.05)}.eld-bt-tmod{margin:0 0 7px;padding:4px 8px;background:linear-gradient(90deg,rgba(212,175,55,.09),rgba(18,14,9,.85) 65%);border:1px solid rgba(122,99,59,.45);border-left:3px solid var(--bt-acc);border-radius:2px;font-size:9.5px;color:#ebd8a7;line-height:1.45}.eld-bt-sea{margin:0 0 7px;padding:6px 8px;background:linear-gradient(135deg,#091a28,#0d2538);border:1px solid #3f82b5;border-left:3px solid #6ec9f5;border-radius:2px;font-size:10px;color:#c9e8ff;box-shadow:inset 0 0 14px rgba(79,195,247,.08)}.eld-bt-legion{background:linear-gradient(180deg,#16110b,#100c08);border:1px solid #594828;border-radius:2px;padding:6px 8px;margin-bottom:8px;box-shadow:inset 0 1px 0 rgba(255,236,184,.06)}.eld-bt-legion-top{display:flex;justify-content:space-between;align-items:center;font-size:10px;margin-bottom:4px;gap:4px;flex-wrap:wrap}.eld-bt-legion-bar{display:flex;height:8px;background:#1a150e;border:1px solid #443822;border-radius:2px;overflow:hidden;box-shadow:inset 0 1px 2px rgba(0,0,0,.7)}.eld-bt-legion-ally{background:linear-gradient(90deg,#2d6e43,#4db370)}.eld-bt-legion-enemy{background:linear-gradient(90deg,#9e2b22,#d6453a)}.eld-bt-arena{display:grid;grid-template-columns:1fr 34px 1fr;gap:6px;align-items:stretch;margin-bottom:8px}.eld-bt-col{display:flex;flex-direction:column;gap:5px;min-width:0}.eld-bt-col-hdr{font-size:9.5px;letter-spacing:1.4px;color:#a8966b;text-align:center;padding:2px 0 3px;border-bottom:1px solid rgba(122,99,59,.32);background:linear-gradient(90deg,transparent,rgba(212,175,55,.06),transparent)}.eld-bt-col-hdr.en-hdr{color:#c98a82;border-bottom-color:rgba(176,68,58,.32);background:linear-gradient(90deg,transparent,rgba(209,75,65,.07),transparent)}.eld-bt-vs-col{display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative}.eld-bt-vs-line{position:absolute;top:0;bottom:0;width:1px;background:linear-gradient(180deg,transparent,var(--bt-axis) 28%,var(--bt-acc) 50%,var(--bt-axis) 72%,transparent);opacity:.85}.eld-bt-vs-badge{position:relative;z-index:1;width:27px;height:27px;background:linear-gradient(135deg,#241a0f,#120d08);border:1.5px solid var(--bt-acc);transform:rotate(45deg);display:flex;align-items:center;justify-content:center;box-shadow:0 0 12px rgba(212,175,55,.26),inset 0 0 6px rgba(0,0,0,.65)}.eld-bt-vs-badge::before{content:"";position:absolute;inset:2.5px;border:1px solid rgba(255,236,184,.35);pointer-events:none}.eld-bt-vs-badge span{transform:rotate(-45deg);font-size:9.5px;font-weight:bold;color:#fae096;letter-spacing:.5px;text-shadow:0 1px 4px rgba(0,0,0,.85)}.eld-bt-rnd{position:relative;z-index:1;margin-top:11px;font-size:9px;font-weight:bold;letter-spacing:.6px;color:#e3d0a0;background:linear-gradient(180deg,#1f1810,#110d08);padding:1px 5px;border:1px solid rgba(201,162,74,.55);border-radius:2px;box-shadow:0 2px 6px rgba(0,0,0,.55)}.eld-bt-unit{background:linear-gradient(180deg,rgba(28,22,15,.94),rgba(17,13,9,.96));border:1px solid #3f3523;border-left:3px solid #6e5a36;border-radius:2px;padding:6px 7px;position:relative;transition:border-color .16s,box-shadow .16s,background .16s;box-shadow:inset 0 1px 0 rgba(255,240,200,.05),0 2px 6px rgba(0,0,0,.35)}.eld-bt-unit.ally-main{border-color:#786238;border-left:3px solid #d4af37;background:linear-gradient(180deg,rgba(36,28,17,.96),rgba(20,15,10,.98))}.eld-bt-unit.ally-sel{border-color:#e8c770;border-left:3px solid #ffe48f;box-shadow:0 0 0 1px rgba(255,224,130,.32),0 0 14px rgba(227,193,111,.22),inset 0 1px 0 rgba(255,244,200,.14)}.eld-bt-unit.enemy-card{cursor:pointer;border-left:1px solid #4a2a26;border-right:3px solid #8a342c;background:linear-gradient(180deg,rgba(28,17,15,.94),rgba(17,10,9,.96))}.eld-bt-unit.enemy-card:hover:not(.dead){border-color:#a8463e;border-right-color:#e8534a}.eld-bt-unit.locked{border-color:#d9534f;border-right:3px solid #ff6b61;background:linear-gradient(180deg,rgba(42,19,17,.96),rgba(23,11,10,.98));box-shadow:0 0 0 1px rgba(232,83,74,.32),0 0 14px rgba(217,83,79,.22),inset 0 1px 0 rgba(255,180,170,.12)}.eld-bt-unit.charging{border-color:#ff9800;border-right:3px solid #ffb74d;background:linear-gradient(180deg,#2c190a,#1a0f07);animation:eldBtPulse 1.6s ease-in-out infinite}.eld-bt-unit.dead{opacity:.42;filter:grayscale(.55)}.eld-bt-unit.benched{opacity:.52;border-style:dashed}.eld-bt-u-top{display:flex;justify-content:space-between;align-items:center;gap:3px;margin-bottom:2px}.eld-bt-u-name{font-weight:bold;color:#f5ebd0;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 2px rgba(0,0,0,.65)}.eld-bt-u-tag{font-size:8.5px;padding:0 4px;border-radius:2px;background:#211a0f;border:1px solid #4f4128;color:#d4b363;white-space:nowrap;line-height:1.45}.eld-bt-u-tag.boss{color:#ff9a92;border-color:#9e3128;background:linear-gradient(180deg,#381412,#240c0b);font-weight:bold}.eld-bt-u-tag.elite{color:#ffe074;border-color:#9c7a28;background:linear-gradient(180deg,#30250e,#211909)}.eld-bt-u-tag.blood{color:#ff9aa6;border-color:#7a2632;background:#291015}.eld-bt-u-tag.partner{color:#ffd6e3;border-color:#c95f80;background:#301420}.eld-bt-mode{font-size:9.5px;padding:1.5px 6px;border-radius:2px;font-weight:bold;border:1px solid #785f32;background:linear-gradient(180deg,#2b2112,#1c150b);color:#f0cf78;box-shadow:inset 0 1px 0 rgba(255,236,184,.12)}.eld-bt-mode.spar{border-color:#4d8a6e;background:linear-gradient(180deg,#163024,#0d1f17);color:#9be0c2}.eld-bt-mode.endure{border-color:#4a8db8;background:linear-gradient(180deg,#142838,#0c1824);color:#b8e2ff}.eld-bt-u-tag.sh-dur{color:#c2e8ff;border-color:#3f7599;background:#0f2130}.eld-bt-u-tag.sh-guard{color:#a8eeff;border-color:#4fc3f7;background:#0e2a3d;font-weight:bold}.eld-bt-u-tag.sh-parry{color:#ffe680;border-color:#e6b84c;background:#36250c;font-weight:bold}.eld-bt-empty-box{background:#1c120d;border:1px dashed #b85d43;border-radius:2px;padding:8px;text-align:center;color:#f0b8a8;font-size:10.5px;line-height:1.5}.eld-bt-mini-btn{cursor:pointer;touch-action:manipulation;font-size:9px;padding:1.5px 5px;border-radius:2px;border:1px solid #635132;background:linear-gradient(180deg,#261e13,#19130c);color:#d9b562;white-space:nowrap;transition:border-color .14s,background .14s,color .14s}.eld-bt-mini-btn:hover{border-color:#c9a24a;color:#fff0bd}.eld-bt-mini-btn.dragon-on{border-color:#d9534f;background:linear-gradient(180deg,#3b1814,#260f0c);color:#ffb4a1;font-weight:bold}.eld-bt-mini-btn.man-on{border-color:#5bb89a;background:linear-gradient(180deg,#17332a,#0f221c);color:#b2f2dd}.eld-bt-mini-btn.tog-blood{border-color:#d9534f;background:#331214;color:#ff9aa6;font-weight:bold}.eld-bt-mini-btn.tog-meta{border-color:#9b6be8;background:#1f1333;color:#e0c2ff;font-weight:bold}.eld-bt-mini-btn.tog-pup{border-color:#78a8d8;background:#101f30;color:#c2e4ff;font-weight:bold}.eld-bt-mini-btn.tog-pup-cd{border-color:#b84a4a;background:#2b1114;color:#ff9aa6;font-weight:bold}.eld-bt-feats{display:flex;flex-wrap:wrap;gap:3px;margin-bottom:5px;font-size:9px}.eld-bt-fchip{padding:0.5px 4.5px;border-radius:2px;background:rgba(30,24,16,.9);border:1px solid #59482a;color:#e3c16f}.eld-bt-away{font-size:9.5px;color:#998d75;background:rgba(16,13,9,.85);border:1px dashed #3d3323;border-radius:2px;padding:3px 7px;margin-bottom:6px}.eld-bt-u-sub{font-size:9.5px;color:#9c8c67;margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.eld-bt-bar-row{display:flex;align-items:center;gap:5px;font-size:9px;margin-top:2.5px}.eld-bt-bar-bg{flex:1;height:7px;background:#130f0a;border:1px solid #3b3120;border-radius:1.5px;overflow:hidden;display:flex;position:relative;box-shadow:inset 0 1px 3px rgba(0,0,0,.78)}.eld-bt-bar-bg.mp-bg{height:5px}.eld-bt-bar-bg::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 24.4%,rgba(0,0,0,.3) 24.4% 25.4%);pointer-events:none;z-index:2}.eld-bt-bar-hp{height:100%;background:linear-gradient(90deg,#7a1d18 0%,#c4352b 65%,#e35448 100%);box-shadow:inset 0 1px 0 rgba(255,200,195,.32);flex-shrink:0;transition:width .22s ease}.eld-bt-bar-hp.hp-low{background:linear-gradient(90deg,#6e1111,#d92b2b);animation:eldBtLowHp 1.15s ease-in-out infinite}.eld-bt-bar-sh{height:100%;background:linear-gradient(90deg,#bce6ff,#f5fcff);box-shadow:inset 1px 0 0 rgba(12,16,24,.5),0 0 6px rgba(200,238,255,.7);flex-shrink:0;transition:width .22s ease}.eld-bt-bar-sh.thorn{background:linear-gradient(90deg,#c8ffdc,#f5fff8);box-shadow:inset 1px 0 0 rgba(12,16,24,.5),0 0 6px rgba(135,235,165,.8)}.eld-bt-sh-num{color:#e8f8ff;font-weight:bold;margin-left:2px;font-size:8.5px;text-shadow:0 0 4px rgba(158,224,255,.45)}.eld-bt-bar-mp{height:100%;background:linear-gradient(90deg,#1d4f85 0%,#3884cf 72%,#5eaaf5 100%);box-shadow:inset 0 1px 0 rgba(210,236,255,.32);flex-shrink:0;transition:width .22s ease}.eld-bt-bar-bg.stm-bg{height:5px;border-color:#594418}.eld-bt-bar-stm{height:100%;background:linear-gradient(90deg,#a86d10 0%,#e6a92e 65%,#ffe066 100%);box-shadow:inset 0 1px 0 rgba(255,248,200,.4);flex-shrink:0;transition:width .22s ease}.eld-bt-wmeta{display:flex;align-items:center;justify-content:space-between;gap:4px;margin-top:2px;font-size:8.5px;color:#d6c08a}.eld-bt-adr{display:inline-flex;align-items:center;gap:2px}.eld-bt-adr-pip{width:7px;height:7px;border-radius:1px;transform:rotate(45deg);border:1px solid #8a312c;background:#1f0d0d;display:inline-block}.eld-bt-adr-pip.on{background:linear-gradient(135deg,#ff6b57,#c92626);border-color:#ffaa9e;box-shadow:0 0 5px rgba(255,82,68,.75)}.eld-bt-tox{color:#7de89c;font-size:8.3px}.eld-bt-tox.hi{color:#ff8a80;font-weight:bold}.eld-bt-wbar{margin:0 0 6px;padding:6px 7px;background:linear-gradient(135deg,rgba(26,21,14,.96),rgba(18,16,24,.96));border:1px solid #786238;border-left:3px solid #e6b84c;border-radius:2px}.eld-bt-wbar-top{display:flex;justify-content:space-between;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:5px;font-size:9.5px;color:#ebd8a7}.eld-bt-blade-btn{cursor:pointer;touch-action:manipulation;font-family:inherit;font-size:10px;font-weight:bold;padding:2.5px 8px;border-radius:2px;border:1px solid #9e8a5c;background:linear-gradient(180deg,#2b251c,#191510);color:#f5ebd0;transition:all .14s}.eld-bt-blade-btn:hover{border-color:#ffe082;box-shadow:0 0 8px rgba(230,184,76,.28)}.eld-bt-blade-btn.silver{border-color:#98c4e8;background:linear-gradient(180deg,#18293a,#0e1824);color:#d9f2ff;box-shadow:0 0 8px rgba(130,200,255,.22)}.eld-bt-blade-btn.warn{border-color:#ff9800;animation:eldBtPulse 1.5s ease-in-out infinite}.eld-bt-sign-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}.eld-bt-sign-btn{cursor:pointer;touch-action:manipulation;font-family:inherit;padding:4px 3px;border-radius:2px;border:1px solid #59482a;background:linear-gradient(180deg,#241d13,#15110b);color:#f2e6c8;text-align:center;display:flex;flex-direction:column;align-items:center;gap:1px;transition:all .14s;font-size:9.5px;line-height:1.25}.eld-bt-sign-btn:hover:not(:disabled){transform:translateY(-1px);border-color:#e6b84c;box-shadow:0 0 8px rgba(230,184,76,.24)}.eld-bt-sign-btn:disabled{opacity:.36;cursor:not-allowed;filter:grayscale(.45)}.eld-bt-sign-btn.s-igni{border-color:#b84c28;background:linear-gradient(180deg,#30160d,#1c0c07);color:#ffcfb8}.eld-bt-sign-btn.s-quen{border-color:#c99c2e;background:linear-gradient(180deg,#30250c,#1c1607);color:#fff0b8}.eld-bt-sign-btn.s-aard{border-color:#4b8cb8;background:linear-gradient(180deg,#112433,#0a1620);color:#c8ebff}.eld-bt-sign-btn.s-yrden{border-color:#8a4cc9;background:linear-gradient(180deg,#251336,#150b21);color:#e6ccff}.eld-bt-sign-btn.s-axii{border-color:#479e6d;background:linear-gradient(180deg,#10291c,#091a11);color:#c4ffe0}.eld-bt-sign-btn.rage{border-color:#e8534a;box-shadow:0 0 7px rgba(232,83,74,.32)}.eld-bt-sign-cost{font-size:8px;color:#ffd57a;opacity:.92}.eld-bt-yrden-ban{margin:0 0 6px;padding:4px 8px;background:linear-gradient(90deg,rgba(138,76,201,.22),rgba(24,14,36,.92));border:1px solid #9b5ce6;border-left:3px solid #d7a6ff;border-radius:2px;font-size:9.5px;color:#ebd4ff}.eld-bt-sk-main{display:flex;align-items:center;gap:3px;min-width:0;flex:1;overflow:hidden}.eld-bt-sk-nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:0 1 auto}.eld-bt-pf-tag{font-size:8px;padding:0 3.5px;border-radius:1.5px;border:1px solid #665230;background:#261d0f;color:#ebd083;vertical-align:middle;white-space:nowrap;flex-shrink:0;line-height:1.45}.eld-bt-pf-tag.t0{border-color:#443926;background:#18130c;color:#a89872}.eld-bt-pf-tag.mut{border-color:#f2cc63;background:linear-gradient(90deg,#4a340b,#755213);color:#fff8d6;font-weight:bold;box-shadow:0 0 6px rgba(242,204,99,.25)}.eld-bt-btn.has-pf{flex-direction:column;align-items:stretch;gap:3px;padding:4.5px 6.5px 4px}.eld-bt-sk-top{display:flex;justify-content:space-between;align-items:center;gap:4px;width:100%;min-width:0}.eld-bt-pf-bar{display:flex;align-items:center;gap:3.5px;width:100%;line-height:1}.eld-bt-pf-l{font-size:8px;white-space:nowrap;flex-shrink:0;font-weight:bold;letter-spacing:.2px}.eld-bt-pf-l.nxt{font-weight:normal;opacity:.75}.eld-bt-pf-trk{display:block;position:relative;flex:1;min-width:26px;height:4.5px;background:#0c0f12;border:1px solid #3c464f;border-radius:1.5px;overflow:hidden;box-shadow:inset 0 1px 2px rgba(0,0,0,.78)}.eld-bt-pf-trk::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(0,0,0,.18)),repeating-linear-gradient(90deg,transparent 0,transparent calc(25% - 1px),rgba(0,0,0,.3) calc(25% - 1px),rgba(0,0,0,.3) 25%)}.eld-bt-pf-fl{display:block;height:100%;border-radius:1px;transition:width .24s ease}.eld-bt-pf-n{font-size:7.8px;color:#bfb088;white-space:nowrap;flex-shrink:0;font-variant-numeric:tabular-nums}.eld-bt-pf-bar.pf-t0 .eld-bt-pf-l.cur{color:#9de8d2}.eld-bt-pf-bar.pf-t0 .eld-bt-pf-trk{border-color:#3f7566}.eld-bt-pf-bar.pf-t0 .eld-bt-pf-fl{background:linear-gradient(90deg,#4c9683,#7cd4bc)}.eld-bt-pf-bar.pf-t1 .eld-bt-pf-l.cur{color:#62f0cd}.eld-bt-pf-bar.pf-t1 .eld-bt-pf-trk{border-color:#25806c}.eld-bt-pf-bar.pf-t1 .eld-bt-pf-fl{background:linear-gradient(90deg,#1b7562,#36c4a3)}.eld-bt-pf-bar.pf-t2 .eld-bt-pf-l.cur{color:#9ac6ff}.eld-bt-pf-bar.pf-t2 .eld-bt-pf-trk{border-color:#396cb5}.eld-bt-pf-bar.pf-t2 .eld-bt-pf-fl{background:linear-gradient(90deg,#234f94,#508de8)}.eld-bt-pf-bar.pf-t3 .eld-bt-pf-l.cur{color:#dfbaff}.eld-bt-pf-bar.pf-t3 .eld-bt-pf-trk{border-color:#783db8}.eld-bt-pf-bar.pf-t3 .eld-bt-pf-fl{background:linear-gradient(90deg,#52248c,#9c56e8)}.eld-bt-pf-bar.pf-t4 .eld-bt-pf-l.cur{color:#ffe88a;text-shadow:0 0 5px rgba(245,204,96,.45)}.eld-bt-pf-bar.pf-t4 .eld-bt-pf-trk{border-color:#e6bc55;box-shadow:0 0 5px rgba(240,201,96,.3)}.eld-bt-pf-bar.pf-t4 .eld-bt-pf-fl{background:linear-gradient(90deg,#8c3b0e,#d69120 55%,#ffe46b)}.eld-bt-bar-num{min-width:46px;text-align:right;color:#c9ba91;font-variant-numeric:tabular-nums;font-size:8.8px}.eld-bt-cap-badge{display:inline-block;margin-top:3px;font-size:9px;color:#ffe074;background:linear-gradient(90deg,#33260f,#241a0a);border:1px solid #c9a24a;border-radius:2px;padding:1.5px 6px;cursor:pointer;font-weight:bold}.eld-bt-log{background:linear-gradient(180deg,#0c0906,#100d09);border:1px solid #382e1d;border-top-color:#4d3f27;border-radius:2px;padding:6px 7px;max-height:106px;overflow-y:auto;font-size:10.5px;line-height:1.48;color:#bfb088;margin-bottom:8px;box-shadow:inset 0 2px 8px rgba(0,0,0,.6)}.eld-bt-log::-webkit-scrollbar{width:4px}.eld-bt-log::-webkit-scrollbar-track{background:#0e0b07}.eld-bt-log::-webkit-scrollbar-thumb{background:#5c4b2e;border-radius:2px}.eld-bt-log .eld-lg-ln{margin-bottom:3px;padding:2px 5px 2px 6px;border-left:2px solid #453823;border-bottom:1px dotted rgba(92,75,46,.22);border-radius:1px}.eld-bt-log .eld-lg-ln:last-child{margin-bottom:0;border-bottom:none;color:#f2e6c7;background:rgba(255,236,184,.04)}.eld-bt-log .eld-lg-ln.lg-atk{border-left-color:#c98a3a}.eld-bt-log .eld-lg-ln.lg-def{border-left-color:#4fa3d9;color:#cfe7f7}.eld-bt-log .eld-lg-ln.lg-heal{border-left-color:#4cb378;color:#c2ebd2}.eld-bt-log .eld-lg-ln.lg-debuff{border-left-color:#cf4a44;color:#f2c7c2}.eld-bt-log .eld-lg-ln.lg-prof{border-left-color:#f0c960;background:rgba(212,175,55,.08);color:#ffeaa8}.eld-bt-ctrl{border-top:1px solid rgba(201,162,74,.32);padding-top:7px}.eld-bt-ctrl-hdr{display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#b8a67c;margin-bottom:6px;padding:4px 7px;background:linear-gradient(90deg,rgba(212,175,55,.1),rgba(20,16,10,.65) 68%);border:1px solid rgba(110,90,54,.4);border-left:2.5px solid var(--bt-acc);border-radius:2px;gap:4px;flex-wrap:wrap}.eld-bt-skills{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px}.eld-bt-btn{position:relative;overflow:hidden;cursor:pointer;touch-action:manipulation;background:linear-gradient(180deg,#231c12,#17120b);border:1px solid #5c4b2e;border-left:2.5px solid #8c7344;border-radius:2px;color:#ede0ba;font-family:inherit;font-size:10.5px;padding:5.5px 7px;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:4px;transition:border-color .14s,background .14s,transform .08s,box-shadow .14s;box-shadow:inset 0 1px 0 rgba(255,240,200,.06)}.eld-bt-btn:hover:not(:disabled){border-color:#c9a24a;background:linear-gradient(180deg,#2c2316,#1e170e);box-shadow:0 0 10px rgba(212,175,55,.16),inset 0 1px 0 rgba(255,244,210,.14);transform:translateY(-0.5px)}.eld-bt-btn:active:not(:disabled){transform:translateY(0.5px);filter:brightness(.94)}.eld-bt-btn:disabled{opacity:.38;cursor:not-allowed;filter:grayscale(.35)}.eld-bt-btn.def-btn{border-color:#3f7599;border-left:2.5px solid #5cb4eb;background:linear-gradient(180deg,#132433,#0c1721);color:#cceaff}.eld-bt-btn.def-btn:hover:not(:disabled){border-color:#6ec9f5;background:linear-gradient(180deg,#193145,#10202e);box-shadow:0 0 10px rgba(92,180,235,.22)}.eld-bt-btn.parry-btn{border-color:#b89235;border-left:2.5px solid #ffe074;background:linear-gradient(90deg,#2d220e,#422f11);color:#fff3c4;font-weight:bold}.eld-bt-btn.parry-btn:hover:not(:disabled){border-color:#ffe074;box-shadow:0 0 12px rgba(240,200,80,.28)}.eld-bt-btn.aoe-atk{border-color:#824d29;border-left:2.5px solid #db6c35;background:linear-gradient(180deg,#261810,#1a100a)}.eld-bt-btn.aoe-atk:hover:not(:disabled){border-color:#e88246;box-shadow:0 0 10px rgba(219,108,53,.22)}.eld-bt-btn.heal-btn{border-color:#3a7554;border-left:2.5px solid #57c485;background:linear-gradient(180deg,#12241a,#0c1711);color:#d0f5de}.eld-bt-btn.shd-btn{border-color:#3e7496;border-left:2.5px solid #6ec9f5;background:linear-gradient(180deg,#122230,#0c161f);color:#d0eeff}.eld-bt-btn.ult-btn{border-color:#9e78d9;border-left:2.5px solid #f0c960;background:linear-gradient(90deg,#241636,#1c1329 70%,#2a1d14);color:#fff4d1;box-shadow:inset 0 1px 0 rgba(255,232,160,.16)}.eld-bt-btn.ult-btn:hover:not(:disabled){border-color:#f0c960;box-shadow:0 0 14px rgba(182,130,255,.28),0 0 8px rgba(240,201,96,.2)}.eld-bt-btn.cap-btn{background:linear-gradient(90deg,#2e220d,#423012,#2e220d);border-color:#d4af37;border-left:2.5px solid #ffe48f;color:#ffe699;font-weight:bold;justify-content:center}.eld-bt-btn.bond-btn{background:linear-gradient(90deg,#2e1420,#471d2f,#2e1420);border:1px solid #d96b8a;border-left:3px solid #ff9eb8;color:#ffe0ea;font-weight:bold;justify-content:center;box-shadow:0 0 12px rgba(217,107,138,.2),inset 0 1px 0 rgba(255,214,227,.18)}.eld-bt-btn.bond-btn::after,.eld-bt-btn.spirit-btn::after{content:"";position:absolute;top:0;bottom:0;left:0;width:36%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.13),transparent);pointer-events:none;animation:eldBtShim 4.6s ease-in-out infinite}.eld-bt-btn.spirit-btn{font-weight:bold;justify-content:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.16)}.eld-bt-tag-scope{font-size:8.5px;padding:0.5px 3.5px;border-radius:1.5px;border:1px solid #59492c;background:rgba(15,12,8,.65);color:#c7b482;flex-shrink:0}.eld-bt-tag-scope.aoe{border-color:#ad502f;color:#ffb496;background:#2e160e}.eld-bt-tag-scope.ult{border-color:#d4af37;color:#ffe680;background:#33240c;font-weight:bold}.eld-bt-items{display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding-top:2px}.eld-bt-ptgt{cursor:pointer;background:linear-gradient(180deg,#202418,#151810);border:1px solid #637340;border-radius:2px;color:#d9e8ad;font-family:inherit;font-size:10px;padding:3.5px 6.5px;transition:border-color .14s}.eld-bt-ptgt:hover{border-color:#a2bd66}.eld-bt-ibtn{cursor:pointer;background:linear-gradient(180deg,#182115,#11170f);border:1px solid #44613b;border-radius:2px;color:#bfe0b1;font-family:inherit;font-size:10px;padding:3.5px 7.5px;transition:border-color .14s,transform .08s}.eld-bt-ibtn:hover{border-color:#72a862;transform:translateY(-0.5px)}.eld-bt-ibtn.atk-item{background:linear-gradient(180deg,#2b1712,#1c0f0c);border-color:#8a4334;color:#ffb8a1}.eld-bt-ibtn.buf-item{background:linear-gradient(180deg,#1e1b2e,#14121f);border-color:#695899;color:#d9cdf5}.eld-bt-rbtn{cursor:pointer;background:linear-gradient(180deg,#261614,#1a0f0e);border:1px solid #753c34;border-radius:2px;color:#ebaba2;font-family:inherit;font-size:10px;padding:3.5px 8px;margin-left:auto;transition:border-color .14s}.eld-bt-rbtn:hover{border-color:#c95e52;color:#ffd0ca}.eld-bt-end{background:linear-gradient(180deg,#1a140c,#110d08);border:1px solid #967b45;border-top:2.5px solid #d4af37;border-radius:2px;padding:9px;box-shadow:0 4px 16px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,236,184,.12)}.eld-bt-end.out-win{border-color:#b89442;border-top-color:#ffe074;background:radial-gradient(100% 60% at 50% 0%,rgba(212,175,55,.14),transparent 65%),linear-gradient(180deg,#1d160c,#110d08)}.eld-bt-end.out-lose{border-color:#9e3830;border-top-color:#e8534a;background:radial-gradient(100% 60% at 50% 0%,rgba(217,72,59,.16),transparent 65%),linear-gradient(180deg,#1f0e0d,#110808)}.eld-bt-end.out-spar{border-color:#498a6b;border-top-color:#6ee0aa;background:radial-gradient(100% 60% at 50% 0%,rgba(77,179,112,.12),transparent 65%),linear-gradient(180deg,#101d16,#0a120e)}.eld-bt-end.out-esc{border-color:#477ca3;border-top-color:#78c6f7;background:radial-gradient(100% 60% at 50% 0%,rgba(79,163,217,.12),transparent 65%),linear-gradient(180deg,#0f1a24,#091017)}.eld-bt-end-title{font-size:12.5px;font-weight:bold;color:#f5d782;margin-bottom:4px;letter-spacing:1px;text-shadow:0 1px 6px rgba(240,200,90,.28)}.eld-bt-end.out-lose .eld-bt-end-title{color:#ff9a92}.eld-bt-end-body{font-size:10.5px;line-height:1.52;color:#dfd0a8;white-space:pre-wrap;background:#0c0906;border:1px solid #362c1c;padding:7px 8px;border-radius:2px;margin-bottom:8px;max-height:160px;overflow-y:auto;box-shadow:inset 0 2px 6px rgba(0,0,0,.55)}.eld-bt-end-acts{display:grid;grid-template-columns:1fr 1fr;gap:6px}.eld-bt-sbtn{cursor:pointer;padding:6.5px 8px;border-radius:2px;font-family:inherit;font-size:11px;text-align:center;border:1px solid #8a7243;background:linear-gradient(180deg,#2b2214,#1d160d);color:#f2e6c8;transition:border-color .14s,transform .08s}.eld-bt-sbtn:hover{border-color:#d4af37;transform:translateY(-0.5px)}.eld-bt-sbtn.primary{background:linear-gradient(180deg,#4d3818,#33240f);border-color:#d9b052;color:#fff8e0;font-weight:bold;box-shadow:0 0 10px rgba(212,175,55,.2)}.eld-bt-u-tag.mounted{color:#ffe699;background:#2e220c;border-color:#d4af37}.eld-bt-btn.mount-btn{border-color:#c9a24a;border-left:2.5px solid #ffe082;background:linear-gradient(90deg,#2a1f0d,#3d2b10);color:#fff2c2;font-weight:bold}.eld-bt-btn.mount-combo{border-color:#e6a84c;border-left:3px solid #ffe699;background:linear-gradient(90deg,#38220d,#593212);color:#fff6d1;font-weight:bold}.eld-bt-mbar{margin:5px 0;padding:5px 7px;background:rgba(18,15,10,.92);border:1px solid #594828;border-left:2.5px solid #d4af37;border-radius:2px;font-size:10px}.eld-bt-mbar-hd{display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:4px;color:#ffe082;font-weight:bold;flex-wrap:wrap}.eld-bt-mchip{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:2px;font-size:9.5px;cursor:pointer;border:1px solid #4a3d26;background:#1a150e;color:#bfb086;user-select:none}.eld-bt-mchip.on{border-color:#d4af37;background:#2d220d;color:#fff2c2;font-weight:bold}.eld-bt-mchip.rid{border-color:#4d7a6e;background:#12241d;color:#a8ebd8}.eld-bt-u-tag.edrg{color:#ffab91;background:#2d1410;border-color:#d9534f}body.eld-pc-mode .eld-bt-wrap{max-width:660px;padding:15px;font-size:13px;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}body.eld-pc-mode .eld-bt-title{font-size:15.5px}body.eld-pc-mode .eld-bt-u-name,body.eld-bt-mode .eld-bt-btn{font-size:12.5px}body.eld-pc-mode .eld-bt-u-sub,body.eld-bt-mode .eld-bt-bar-row,body.eld-bt-mode .eld-bt-ctrl-hdr,body.eld-bt-mode .eld-bt-log{font-size:11.5px}body.eld-pc-mode .eld-bt-log{max-height:136px}body.eld-pc-mode .eld-bt-ibtn,body.eld-bt-mode .eld-bt-rbtn,body.eld-bt-mode .eld-bt-sbtn{font-size:12px;padding:5.5px 9.5px}body.eld-pc-mode .eld-bt-end-body{font-size:12px;max-height:200px}body.eld-skin-frost .eld-bt-wrap{--bt-bdr:#6a9dc4;--bt-acc:#9ed8ff;--bt-glow:rgba(115,180,230,.18);background:radial-gradient(120% 55% at 50% 0%,var(--bt-glow),transparent 65%),linear-gradient(180deg,#121d2b 0%,#090f17 100%);color:#d6e6f5}body.eld-skin-frost .eld-bt-head{border-bottom-color:#2d4a66}body.eld-skin-frost .eld-bt-title{color:#eef7ff}body.eld-skin-frost .eld-bt-env,body.eld-skin-frost .eld-bt-unit,body.eld-skin-frost .eld-bt-log{background:#0e1824;border-color:#2c4b68}body.eld-skin-frost .eld-bt-btn,body.eld-skin-frost .eld-bt-sbtn{background:linear-gradient(180deg,#182a3d,#111e2c);border-color:#4b799e;color:#e6f4ff}body.eld-skin-crimson .eld-bt-wrap{--bt-bdr:#a84458;--bt-acc:#ff8fa8;--bt-glow:rgba(196,68,96,.18);background:radial-gradient(120% 55% at 50% 0%,var(--bt-glow),transparent 65%),linear-gradient(180deg,#1f0e15 0%,#0d0609 100%);color:#ead0d8}body.eld-skin-crimson .eld-bt-head{border-bottom-color:#4d1d2b}body.eld-skin-crimson .eld-bt-title{color:#ffe6ee}body.eld-skin-crimson .eld-bt-env,body.eld-skin-crimson .eld-bt-unit,body.eld-skin-crimson .eld-bt-log{background:#180a10;border-color:#4d1d2b}body.eld-skin-crimson .eld-bt-btn,body.eld-skin-crimson .eld-bt-sbtn{background:linear-gradient(180deg,#30121c,#210c13);border-color:#8a3346;color:#ffe4ec}';doc.head.appendChild(stEl);}
try{doc.documentElement.dataset.eldBtVer='8.6.2';}catch(e){}
function _btNormCoins(w){var g=Math.max(0,parseInt(w&&w.g||0,10)||0),s=Math.max(0,parseInt(w&&w.s||0,10)||0),sh=Math.max(0,parseInt(w&&w.sh||0,10)||0),r=Math.max(0,parseInt(w&&w.r||0,10)||0);if(s>=100){g+=Math.floor(s/100);s=s%100;}return {g:g,s:s,sh:sh,r:r,noWallet:!!(w&&w.noWallet)};}
function _btFmtWallet(w){if(!w||w.noWallet)return '';var pts=[];if(w.g>0)pts.push(w.g+'金');if(w.s>0)pts.push(w.s+'银');if(w.sh>0)pts.push(w.sh+'圣辉币');if(w.r>0)pts.push(w.r+'赤币');return pts.join(' ');}
function _btWalletSum(w){return !w?0:((w.g||0)*100+(w.s||0)+(w.sh||0)*200+(w.r||0)*100);}
function _btGetNpcWallet(nm,lv,infoTxt,expW){
  try{if(topWin.__eldNpcWallet&&typeof topWin.__eldNpcWallet.get==='function'){var w0=topWin.__eldNpcWallet.get(nm,lv,infoTxt,expW?('财富:'+expW):'','');return _btNormCoins(w0);}}catch(e){}
  var sub=String(expW||'').trim();
  if(sub){if(/^(?:无|空|0|空空如也)$/.test(sub))return {g:0,s:0,sh:0,r:0,noWallet:false};var gm=sub.match(/(\d+)\s*金(?:币)?/),sm=sub.match(/(\d+)\s*银(?:币)?/),shm=sub.match(/(\d+)\s*(?:圣辉币|圣辉|奉献币|奉献)/),rm=sub.match(/(\d+)\s*(?:赤币|赤曜魂币|赤曜币|赤曜)/);if(gm||sm||shm||rm)return _btNormCoins({g:gm?gm[1]:0,s:sm?sm[1]:0,sh:shm?shm[1]:0,r:rm?rm[1]:0,noWallet:false});}
  var p=String(nm||'')+' '+String(infoTxt||'');
  var isHum=/人族|人类|精灵|矮人|亚人|兽人|猫耳|狼族|魔狼族|兔耳|狐妖|魅魔|血族|吸血鬼|龙裔|龙之子|半龙|真龙|巨龙|天使|恶魔|真魔|人鱼|人马|魔裔|妖精|哥布林|狗头人|豺狼人|食人魔|骑士|卫兵|刺客|法师|祭司|盗贼|强盗|海盗|商|领主|爵|教|佣兵|学者|工匠|店长|酒保|贵族|公主|王子|皇|长老|执事|修女|主教|枢机|团长|铁匠|旅者|冒险者/.test(p);
  if(!isHum&&/野猪|史莱姆|蜘蛛|沙蝎|巨虫|水母|锯鲨|巨蟹|海蛇|魔鳐|海怪|克拉肯|利维坦|狮鹫|奇美拉|秃鹫|雪怪|腐牙|魔兽|野兽|亚龙|飞龙|地行龙|岩石魔像|魔像|火灵|冰元素|怨灵|食尸鬼|骷髅|骸骨|花灵|阿尔劳涅|战马|霜鬃狼|雪熊|荒野狼/.test(p))return {g:0,s:0,sh:0,r:0,noWallet:true};
  var lvN=Math.max(1,parseInt(lv,10)||1),h=2166136261,sn=String(nm||'');for(var i=0;i<sn.length;i++){h^=sn.charCodeAt(i);h=Math.imul(h,16777619);}h=h>>>0;
  var mul=/首领|BOSS|领主|公爵|伯爵|王|皇|枢机|大主教|富商|团长|真龙|巨龙/.test(p)?2.65:(/精英|队长|骑士|法师|刺客|盗贼|强盗|海盗|主教|祭司|修女/.test(p)?1.22:(/哥布林|狗头人|乞丐|奴隶/.test(p)?0.32:1));
  var bs=Math.round((16+lvN*13+Math.pow(Math.min(lvN,50),1.42)*4.2)*mul*(0.78+((h%45)/100)));
  var sh=/教廷|圣堂|修女|祭司|圣骑士|主教|枢机|白荆棘|圣女|裁决|神官|圣辉|教会|天使/.test(p)?Math.max(1,Math.min(60,Math.round((1+lvN*0.22)*(mul>=2?2.1:1)))):0;
  var isInf=/炽渊|炼狱|赤狱|真魔|赤曜|暗砂渡口|焦铜|灰烬熔炉|魂灯|暗炉|血契暗市|魔宫|狱卒|魔将/.test(p);
  var r=isInf?Math.max(2,Math.min(180,Math.round(bs/85))):(/恶魔|魅魔|魔族|魔裔|血族|吸血鬼|暗市|黑市|走私|盗贼团/.test(p)?Math.max(1,Math.min(45,Math.round(1+lvN*0.18))):0);
  if(isInf)bs=Math.round(bs*0.55);
  return _btNormCoins({g:Math.floor(bs/100),s:bs%100,sh:sh,r:r,noWallet:false});
}
function _btStealFromEnemy(st,e,rMin,rMax,alwaysSpecial){
  if(!e||!e.wallet||e.wallet.noWallet)return {empty:true,noWallet:true,text:''};
  var w=e.wallet,curSilv=(w.g||0)*100+(w.s||0),curSh=w.sh||0,curR=w.r||0;
  if(curSilv<=0&&curSh<=0&&curR<=0)return {empty:true,noWallet:false,text:''};
  var rat=rMin+Math.random()*Math.max(0,rMax-rMin);
  var stSilv=curSilv>0?Math.min(curSilv,Math.max(1,Math.round(curSilv*rat))):0;
  var stSh=(curSh>0&&(alwaysSpecial||Math.random()<0.65))?Math.min(curSh,Math.max(1,Math.round(curSh*rat))):0;
  var stR=(curR>0&&(alwaysSpecial||Math.random()<0.65))?Math.min(curR,Math.max(1,Math.round(curR*rat))):0;
  if(stSilv===0&&stSh===0&&stR===0){if(curSh>0)stSh=1;else if(curR>0)stR=1;}
  var remSilv=Math.max(0,curSilv-stSilv);
  w.g=Math.floor(remSilv/100);w.s=remSilv%100;w.sh=Math.max(0,curSh-stSh);w.r=Math.max(0,curR-stR);
  var got=_btNormCoins({g:Math.floor(stSilv/100),s:stSilv%100,sh:stSh,r:stR});
  if(!st.stolenLoot)st.stolenLoot={g:0,s:0,sh:0,r:0};
  var nTot=_btNormCoins({g:st.stolenLoot.g+got.g,s:st.stolenLoot.s+got.s,sh:st.stolenLoot.sh+got.sh,r:st.stolenLoot.r+got.r});
  st.stolenLoot={g:nTot.g,s:nTot.s,sh:nTot.sh,r:nTot.r};
  if(!st.stolenByEnemy)st.stolenByEnemy={};
  var prev=st.stolenByEnemy[e.name]||{g:0,s:0,sh:0,r:0,base:e.walletInit||null};
  var nPrev=_btNormCoins({g:prev.g+got.g,s:prev.s+got.s,sh:prev.sh+got.sh,r:prev.r+got.r});
  st.stolenByEnemy[e.name]={g:nPrev.g,s:nPrev.s,sh:nPrev.sh,r:nPrev.r,base:prev.base||e.walletInit||null};
  return {empty:false,g:got.g,s:got.s,sh:got.sh,r:got.r,text:_btFmtWallet(got)};
}
function _btPersistWalletDrain(nm){
  try{if(topWin.__eldNpcWallet&&typeof topWin.__eldNpcWallet.drain==='function')topWin.__eldNpcWallet.drain(nm);}catch(e){}
}
function _btPersistStolenOnEscape(st){
  if(!st||st._escapeStolenPersisted||!st.stolenByEnemy)return;
  st._escapeStolenPersisted=true;
  try{
    if(topWin.__eldNpcWallet&&typeof topWin.__eldNpcWallet.spend==='function'){
      Object.keys(st.stolenByEnemy).forEach(function(nm){
        var rec=st.stolenByEnemy[nm];
        if(rec&&((rec.g||0)+(rec.s||0)+(rec.sh||0)+(rec.r||0)>0))topWin.__eldNpcWallet.spend(nm,rec,rec.base);
      });
    }
  }catch(e){}
}
function _btUi(pc){doc.body.classList.toggle('eld-pc-mode',!!pc);}
function _btSkin(sk){doc.body.classList.remove('eld-skin-frost','eld-skin-crimson');if(sk==='frost'||sk==='crimson')doc.body.classList.add('eld-skin-'+sk);}
var _curBtSc=1,_lastBtCss='__INIT__',_btRsTm=null,_btLastH=0;
function _btReqResize(){if(_btRsTm)clearTimeout(_btRsTm);_btRsTm=setTimeout(function(){_btRsTm=null;try{var h=(doc.body&&doc.body.scrollHeight)||0;if(Math.abs(h-_btLastH)<=2)return;_btLastH=h;if(window.TavernHelper&&typeof window.TavernHelper.adjustIframeHeight==='function')window.TavernHelper.adjustIframeHeight();}catch(e){}},120);}
function _btScale(sc){var n=parseFloat(sc);if(!isFinite(n)||n<0.75||n>1.65)n=1;var cssTxt=(Math.abs(n-1)<0.005)?'':('.eld-bt-wrap{zoom:'+n+' !important;max-width:min(100%,'+Math.round(440*Math.max(1,Math.min(n,1.35)))+'px) !important;box-sizing:border-box !important;}body.eld-pc-mode .eld-bt-wrap{max-width:min(100%,'+Math.round(640*Math.max(1,Math.min(n,1.35)))+'px) !important;}');if(Math.abs(n-_curBtSc)<0.005&&cssTxt===_lastBtCss)return;_curBtSc=n;_lastBtCss=cssTxt;doc.documentElement.style.setProperty('--eld-ui-scale',String(n));var sid='eld-bt-scale-css',se=doc.getElementById(sid);if(!se){se=doc.createElement('style');se.id=sid;if(doc.head)doc.head.appendChild(se);}if(se.textContent!==cssTxt)se.textContent=cssTxt;_btReqResize();}
window.addEventListener('message',function(ev){if(!ev||!ev.data)return;if(ev.data.type==='eld_ui_mode')_btUi(ev.data.pc);else if(ev.data.type==='eld_ui_skin')_btSkin(ev.data.skin);else if(ev.data.type==='eld_ui_scale')_btScale(ev.data.scale);});
try{_btUi((topDoc&&topDoc.body)?topDoc.body.classList.contains('eld-pc-mode'):(window.innerWidth>=680));if(topDoc&&topDoc.body){_btSkin(topDoc.body.classList.contains('eld-skin-frost')?'frost':(topDoc.body.classList.contains('eld-skin-crimson')?'crimson':'gold'));}try{var _sc0=topWin&&topWin.localStorage&&_btLsGet('eld_ui_scale');if(_sc0)_btScale(parseFloat(_sc0));}catch(e){}window.parent.postMessage({type:'eld_ask_ui_mode'},'*');window.parent.postMessage({type:'eld_ask_ui_skin'},'*');if(window.top&&window.top!==window.parent){window.top.postMessage({type:'eld_ask_ui_mode'},'*');window.top.postMessage({type:'eld_ask_ui_skin'},'*');}}catch(e){}
var VIT={'未认证':[80,20,10,5],'战士':[115,35,20,10],'魔兽':[115,35,20,10],'亚龙血脉':[115,35,20,10],'野兽':[115,35,20,10],'游侠':[95,25,30,15],'刺客':[90,25,35,15],'法师':[72,18,55,35],'咒术师':[75,20,53,32],'祭司':[88,22,50,30],'龙骑士':[146,44,48,22],'猎魔人':[122,36,36,16],'圣·战士':[170,50,34,16],'圣·游侠':[137,38,48,22],'圣·刺客':[129,36,51,24],'圣·法师':[107,28,85,50],'圣·咒术师':[110,30,79,46],'圣·祭司':[126,34,75,45],'圣·龙骑士':[184,56,65,30],'龙之子':[152,45,52,24],'圣·龙之子':[188,56,70,32],'曜角太古真魔':[162,48,60,26],'曜角真魔':[162,48,60,26]};
var KMP={'回旋剑舞':8,'拜年重劈':16,'狼牙剑印斩':14,'白狼连环旋斩':22,'凯尔莫罕终焉双斩':64,'猫步断筋旋斩':14,'迅影剑舞连刺':22,'噬影白刃风暴':64,'狮鹫双印共振':16,'秘印超载爆破':24,'五印归一·狂猎裁决':66,'巨熊破盾怒斩':22,'凛冬熊王碎岳斩':64,'白狼剑舞旋斩':22,'双剑五印·狂猎终幕':64,'灾疫凋零箭':26,'深渊原质裂爪':12,'紫雷星渊护壁':18,'星渊空间扭曲':24,'深渊紫雷星息':28,'永夜星渊崩裂':82,'霜翼断星刺':18,'麻痹毒牙':8,'绯瞳魅惑凝视':16,'麻痹蛇毒雾':18,'龙翼回旋御壁':16,'圣焰龙翼御壁':18,'弑龙星陨贯心破':78,'白荆棘圣陨灭龙破':88,'弑龙星陨贯心枪':78,'白荆棘圣陨灭龙枪':88,'龙锋破阵突':12,'圣焰龙锋破阵':16,'龙炎疾风破':22,'双龙贯天终焉破':75,'红翼星轨齐射':14,'三重绯红过载炮':26,'三红天穹歼灭辉':75,'微光安神咒':8,'荒原诱捕哨':12,'笑刃撕喉':16,'盐晶穿甲弩':16,'流沙烟幕筒':10,'银丝缚刃网':18,'毒纱千针雨':22,'矿镐敲膝':10,'金爪铁壁撞':14,'铁釜闷锅砸':18,'滚油烈焰泼':22,'熊绒暖愈壁':18,'冬炉圣盾歌':22,'糖霜冰晶弹':12,'凝冻果冻壁':16,'雾叶安神露':14,'萤花催眠雾':18,'骨灯招魂印':20,'千年碑文锁':24,'银鬃弹反斩':16,'狼牙破阵盾':20,'虹琉折射光':18,'炽窑星芒爆':24,'赤铁重锻锤':18,'狱炉焚铁震':24,'举盾撞击':10,'星辉护盾墙':16,'不动圣壁':22,'熔炉焦盾震':24,'白荆棘圣盾天幕':28,'绯梦极乐魔域':82,'律令光鞭':12,'虚伪祈愈':14,'麻痹毒针':12,'霜雪障眼雾':14,'连环裂肤鞭':14,'贵族私兵齐射令':18,'高空乱羽齐射':22,'蚀骨毒矢雨':22,'血海狂刃连斩':58,'绯蝎剧毒沙暴':24,'海妖溺亡挽歌':26,'亡灵骨海唤潮':26,'永眠篡魂冰狱':72,'黑曜裂渊爪':10,'赤焰魔尾扫':10,'赤曜焚甲斩':16,'血契噬魂锁':22,'熔海崩雷狱':32,'渎圣赤火裁决':42,'太古曜角灭世炎':68,'赤曜焚冠天倾破':85,'熔金余烬斩':10,'千炉赤铁壁':18,'天炉星陨锻灭破':48,'血白引魂火':10,'暗砂往生缚':20,'万灯归烬镇魂域':50,'绯伞荧孢雾':10,'凝霜赤菌圣露':18,'绯梦巨伞永夜绽':46,'三尾燃烬撕咬':10,'冥门禁离锁链':18,'刻耳柏洛斯焚门狩':50,'白鸽霜华愈':16,'畸变血肉缝合阵':28,'永黯熄光终焉咏':76,'灾疫灰雾扩散':26,'炽轮齿轮审判光':28,'圣枢天穹断罪辉':80,'微光星羽裁决':24,'绯渊蚀灵魔啸':28,'堕星深渊狂宴':82,'夜语惑心刺':16,'龙血破锋斩':8,'圣焰龙锋斩':10,'逆鳞撕裂爪':10,'圣鳞撕裂爪':12,'半龙真影吐息':18,'圣龙真影吐息':20,'龙翼瞬掠突':16,'圣翼瞬掠突':16,'龙鳞覆甲壁':18,'圣龙覆甲壁':20,'龙爪碎岳绝击':24,'圣裁龙爪贯星破':26,'太古真影灭世息':68,'圣龙真影天罚息':74,'双源龙皇·苍穹破':84,'圣龙双源·旧约终焉':88,'举盾猛击':14,'不动铁壁阵':22,'狮心壁垒反击剑':62,'裂地碎甲劈':18,'重岳崩山砸':24,'陨岳裂空斩':62,'长锋横扫阵':16,'回马贯阵枪':22,'苍穹裂阵长枪舞':64,'燕返双连闪':14,'灵剑破隙舞':22,'绯刃千影绝舞':62,'追风穿心矢':16,'贯风星坠矢':24,'星辉贯云矢':64,'裂风狩兽箭':14,'百兽共鸣合击':22,'荒野兽王围猎矢':64,'连发穿甲齐射':16,'爆裂齿轮箭雨':24,'星轨魔导炮轰击':66,'瞬影封喉刃':18,'影袭连斩':22,'无光终幕影杀':66,'蚀骨毒雾弹':16,'千毒引爆刃':22,'万毒绝息灭杀阵':65,'绯影华尔兹':14,'双刃绝命交错':22,'月下玫瑰剑舞曲':64,'爆炎火雨':18,'炽雷天罚阵':24,'炼狱星火天坠':75,'凛冬冰棺锁':20,'霜晶碎裂爆':24,'绝对零度永冻域':72,'星辰奥术盾':18,'风障折射星环':22,'太古星穹圣域阵':72,'猩红蚀心咒':16,'迷梦魅惑领域':22,'绯月惑心盛宴':68,'沉默禁魔印':16,'失序律令枷锁':24,'太古律法终焉封':70,'蚀魂腐骨咒':18,'骸骨尖刺牢笼':24,'晨露圣光愈':16,'生命圣泉咏叹':26,'圣辉穹顶盾':20,'白百合绝对结界':28,'天穹圣域大庇护':68,'破魔战锤光击':16,'净世圣光贯枪':26,'炽阳圣裁天罚锤':70,'全力挥击':3,'魔力感知':4,'疾步闪避':6,'暗影潜行':6,'裂甲重斩':8,'疾风连射':8,'战地急救':8,'淬毒突刺':10,'元素火球':12,'暗影侵蚀':12,'圣光裂天斩':12,'辉光流星矢':12,'龙枪破阵突':12,'圣裁影袭':14,'微光治愈':15,'炽阳神罚炮':16,'净世圣言烙印':16,'旋风横扫':16,'鹰眼狙击':16,'圣焰龙枪破阵':16,'神恩大圣愈':18,'圣光庇护盾':20,'血肉枯萎':20,'碎骨重锤':22,'雷霆锁链':22,'冰霜禁锢':24,'断筋背刺':24,'真红龙息':24,'深渊重力场':25,'圣裁之矛':32,'炎龙破军斩':60,'永夜绝杀':65,'星陨爆裂':75,'圣王天罚终焉剑':80,'神圣复苏圣咏':65,'海王银线缚浪斩':64,'世界树星陨裁决':80,'海渊安魂曲狂潮':80,'红莲天坠':75,'灭世雷狱狂潮':70,'永夜终焉乐章':90,'太古泰坦歼灭炮':78,'棱镜光束':12,'以太微醺迷雾':16,'界隙星瀑天坠':78,'星辉微矢':8,'反重力星环':16,'流光星陨箭':24,'云绒暖愈':8,'绵云缓冲盾':16,'星露云茶甘霖':24,'蓬松云海庇护幕':68,'绝对零度雪雾':30,'荆棘缠绕':8,'花露生命滋养':24,'深海潮汐漩涡':24,'海妖安魂治愈曲':24,'幽紫梦魇领域':24,'永眠幻狱终焉':70,'霜焰双爪突':10,'霜焰融爆息':22,'霜焰守护壁':18,'晨曦霜焰天坠':78,'敏捷猫爪':6,'紫雾迷梦咒':18,'月华净化术':22,'英灵圣盾壁垒':24,'猩红血契汲取':22,'绯月蝠影突袭':24,'黑曜毒影连刃':18,'魔导激光射线':12,'星辉偏折力场':18,'熔炉重锤震':16,'苍风贯阵长矛突':18,'疾蹄狂风连突':24,'万蹄风神裂穹破':76,'花铃清音波':8,'绯铃花露愈':16,'双生铃心共鸣':20,'漫山绯铃盛花域':68,'雪雾隐匿':8,'雪酿暖梦愈':16,'寒月雪米护幕':20,'极北雪兔酩酊舞':66,'妖精低空掠影':6,'妖精泣露急救':15,'怪力橡果重拳':14,'林海妖精狂怒拳':65,'赤狼护体罡':16,'赤狼裂月劈':24};
var POTS={'止血绷带':{t:'heal',hp:25,mp:0,clr:'bleed'},'低级生命药水':{t:'heal',hp:60,mp:0},'中级生命药水':{t:'heal',hp:250,mp:0},'高级生命药水':{t:'heal',hp:800,mp:0},'低级魔力药水':{t:'heal',hp:0,mp:50},'中级魔力药水':{t:'heal',hp:0,mp:200},'高级魔力药水':{t:'heal',hp:0,mp:600},'净化解毒剂':{t:'heal',hp:30,mp:0,clr:'all'},'狂熊力量药剂':{t:'buff',k:'atk'},'疾风迅捷药水':{t:'buff',k:'spd'},'麻痹毒液涂油':{t:'oil',k:'psn'},'圣水破魔银油':{t:'oil',k:'holy'},'大蒜白银涂油':{t:'oil',k:'silver'},'猎魔剑油':{t:'oil',k:'witcher'},'高等猎魔剑油':{t:'oil',k:'witcher'},'燕子魔药':{t:'witcher_pot',k:'swallow',tox:25},'雷霆魔药':{t:'witcher_pot',k:'thunder',tox:25},'褐枭魔药':{t:'witcher_pot',k:'owl',tox:20},'白蜂蜜魔药':{t:'witcher_pot',k:'honey',tox:0},'炼金爆裂弹':{t:'bomb',dmg:95},'雷霆震荡地雷':{t:'bomb',dmg:150},'炼金秘银散弹':{t:'silverbomb',dmg:120},'闪光致盲药瓶':{t:'flash',dmg:20},'炽昼圣焰闪光弹':{t:'sunflash',dmg:35},'强酸腐蚀药瓶':{t:'acid',dmg:45},'魔导烟雾弹':{t:'smoke',dmg:0},'铁皮硬化药剂':{t:'shield',pct:0.25},'圣光解咒露':{t:'heal',hp:40,mp:0,clr:'curse'},'龙息抗性合剂':{t:'buff',k:'drgRes'}};
function cleanItem(n){return String(n||'').replace(/^[【\[\(（]+|[】\]\)）]+$/g,'').trim();}
function baseJob(j){return String(j||'未认证').replace(/[（(][^）)]*[）)]/g,'').trim()||'未认证';}
function isHoly(j){return baseJob(j).indexOf('圣·')===0;}
function isObsidianInfernal(r,j){return /曜角太古真魔|曜角真魔/.test(String(r||'')+' '+String(j||''));}
function isInfernoRace(r,j){return /曜角太古真魔|曜角真魔|烬火贵裔|灰烬圣裔|冥灯烛裔|渡魂灯灵|夜光菌灵|绯伞菌灵|炭灰菌灵|三尾狱犬裔|刻耳柏洛斯裔/.test(String(r||'')+' '+String(j||''));}
function isHolyOrAngel(u){if(!u)return false;return isHoly(u.job)||!!u.posAngel||/机械天使|圣枢|天使|三红娘|艾克西亚/.test(String(u.race||'')+' '+String(u.name||''));}
function hasHellArmor(u){return !!(u&&!u.aUnworn&&(u.aDur==null||u.aDur>0)&&/【狱(?:·传家)?】/.test(String(u.armor||'')));}
function hasHellWeapon(u){return !!(u&&!u.wUnworn&&(u.wDur==null||u.wDur>0)&&/【狱(?:·传家)?】/.test(String(u.weapon||'')));}
function getHellWpnKind(u){if(!hasHellWeapon(u))return '';var w=String(u.weapon||'');if(/烬渊断岳|断岳重刃|断岳/.test(w))return 'warrior';if(/赤曜贯星|贯星猎弓|贯星/.test(w))return 'ranger';if(/黑曜噬影|噬影双刃|噬影/.test(w))return 'assassin';if(/焦穹星陨|星陨魔杖|星陨/.test(w))return 'mage';if(/赤契引魂|引魂冥典|赤契/.test(w))return 'warlock';if(/灰烬赎罪|赎罪圣锤|赎罪/.test(w))return 'priest';var bj=baseJob(u.job||'').replace(/^圣·/,'');return bj==='战士'||bj==='龙骑士'||bj==='猎魔人'?'warrior':bj==='游侠'?'ranger':bj==='刺客'?'assassin':bj==='法师'?'mage':bj==='咒术师'?'warlock':bj==='祭司'?'priest':'generic';}
function hasFrostBrew(u,st){return !!(u&&(u.frostBrewT>0||/凝霜赤菌酿|凝霜冥露/.test(String(u.statusTxt||'')+' '+String((st&&st.env)||''))));}

function isDualDragon(r){var s=String(r||'');return (/霜焰|霜烬|红白|双生|辉金|雷炎|极夜|冰雷/.test(s))&&(isDragon(s)||isWyvern(s));}
function getDualKind(r){var s=String(r||'');if(/极夜|冰雷/.test(s))return 'icethunder';if(/雷炎/.test(s))return 'firethunder';if(/霜焰|霜烬|红白|辉金|双生/.test(s))return 'fireice';return '';}
function dragonClawMult(lv){return lv>=50?2.1:lv>=30?1.8:lv>=15?1.5:lv>=5?1.25:1.0;}
function dragonScaleMit(lv){return lv>=50?0.82:lv>=30?0.75:lv>=15?0.60:lv>=5?0.45:0.25;}
function getDragonFormSkills(u){
var lv=(u&&u.lv)||1,s=((u&&u.race)||'')+' '+((u&&u.name)||''),dk=getDualKind(s),res=[];
if(/堕落魔龙/.test(s)){res=['【龙技】深渊噬血爪(10MP)'];if(lv>=5)res.push('【龙息】深渊黑焰息(26MP·群)');if(lv>=15)res.push('【咒术】深渊重力碾压(28MP)');if(lv>=25)res.push('【奥义】灭世魔龙天灾(85MP·群)');return res;}
if(dk==='icethunder'){res=['【龙技】冰雷瞬爪袭(10MP)'];if(lv>=5)res.push('【龙息】极夜超导息(24MP·群)');if(lv>=15)res.push('【龙技】暗冰风暴翼(22MP·群)');if(lv>=25)res.push('【奥义】极夜永冻雷域(80MP·群)');return res;}
if(dk==='firethunder'){res=['【龙技】熔雷裂地爪(10MP)'];if(lv>=5)res.push('【龙息】雷炎超载息(24MP·群)');if(lv>=15)res.push('【龙技】熔穹雷翼俯冲(22MP)');if(lv>=25)res.push('【奥义】灭世熔雷天罚(80MP·群)');return res;}
if(dk==='fireice'){res=['【龙技】霜焰双爪突(10MP)'];if(lv>=5)res.push('【龙息】霜焰融爆息(22MP·群)');if(lv>=15)res.push('【龙技】霜焰守护壁(18MP)');if(lv>=25)res.push('【奥义】晨曦霜焰天坠(78MP·群)');return res;}
if(/白龙|银龙|霜雪/.test(s)&&!/红龙|炽焰/.test(s)){res=['【龙技】霜爪撕裂(8MP)'];if(lv>=5)res.push('【龙息】寒霜冰息(18MP·群)');if(lv>=15)res.push('【龙技】冰晶翼风暴(22MP·群)');if(lv>=25)res.push('【奥义】绝对零度冰息(68MP·群)');return res;}
if(/黑龙|暗雷/.test(s)){res=['【龙技】雷牙猛扑(8MP)'];if(lv>=5)res.push('【龙息】暗雷震荡息(18MP·群)');if(lv>=15)res.push('【龙技】雷霆裂地爪(22MP)');if(lv>=25)res.push('【奥义】紫电雷狱咆哮(70MP·群)');return res;}
res=['【龙技】灼爪扑袭(8MP)'];if(lv>=5)res.push('【龙息】炽焰龙息(18MP·群)');if(lv>=15)res.push('【龙技】爆炎俯冲爪(22MP)');if(lv>=25)res.push('【奥义】炼狱红莲龙息(72MP·群)');return res;
}
function getUnitActiveSkills(u){if(!u)return[];if(u.dragonForm&&isDragon(u.race))return getDragonFormSkills(u);var arr=Array.isArray(u.skills)?u.skills.slice():[];if(hasIntactShield(u)&&u.shSkill){var _sn=u.shSkill.split('(')[0];if(!arr.some(function(x){return String(x||'').indexOf(_sn)!==-1;}))arr.push(u.shSkill);}if(u.offKind&&u.offSkill&&!isTwoHandWeapon(u.weapon)){var _on=u.offSkill.split('(')[0];if(!arr.some(function(x){return String(x||'').indexOf(_on)!==-1;}))arr.push(u.offSkill);}if(hasFeat(u,'探囊取物')){if(!arr.some(function(x){return String(x||'').indexOf('妙手空空')!==-1;}))arr.push('【奇技】妙手空空(6MP)');}return arr;}
function expMult(j,r){var bj=baseJob(j),rc=String(r||'');if(isObsidianInfernal(rc,bj))return 18;if(isInfernoRace(rc,bj))return 20;if(bj==='圣·龙之子')return (/霜焰|霜烬|雷炎|极夜|冰雷|深渊魔龙/.test(rc)?40:30);if(bj==='龙之子')return (/深渊魔龙/.test(rc)?30:(/霜焰|霜烬|雷炎|极夜|冰雷/.test(rc)?25:20));if(bj==='圣·龙骑士')return 40;if(isHoly(bj)||/堕落魔龙/.test(rc))return 30;if(isDualDragon(rc))return 25;return (bj==='龙骑士'||bj==='猎魔人')?20:10;}
function calcVitals(lv,j,r){if(isObsidianInfernal(r,j)){var oi=VIT['曜角太古真魔'];return{hp:oi[0]+lv*oi[1],mp:oi[2]+lv*oi[3]};}var t=VIT[baseJob(j)]||VIT['未认证'];var hp=t[0]+lv*t[1],mp=t[2]+lv*t[3];if(isInfernoRace(r,j)){hp=Math.round(hp*1.25);mp=Math.round(mp*1.25);}return{hp:hp,mp:mp};}
function baseAtk(lv,j,r){if(isObsidianInfernal(r,j))return 19+9*lv;j=baseJob(j);var v=0;if(j==='圣·龙骑士'||j==='圣·龙之子')v=22+10*lv;else if(j==='龙之子')v=18+8.5*lv;else if(/^圣·(战士|游侠|刺客)/.test(j))v=20+9*lv;else if(/^圣·(祭司|法师|咒术师)/.test(j))v=16+7*lv;else if(j==='龙骑士')v=17+8*lv;else if(j==='猎魔人')v=15+7.2*lv;else if(/^(战士|游侠|刺客|魔兽|野兽|亚龙血脉)/.test(j))v=12+6*lv;else if(/^(法师|咒术师)/.test(j))v=8+3*lv;else v=10+4*lv;return isInfernoRace(r,j)?Math.round(v*1.2*10)/10:v;}
function magAtk(lv,j,r){if(isObsidianInfernal(r,j))return 18+8.5*lv;j=baseJob(j);var v=0;if(j==='圣·龙骑士'||j==='圣·龙之子')v=20+9*lv;else if(j==='龙之子')v=16+7.5*lv;else if(/^圣·(祭司|法师|咒术师)/.test(j))v=22+9.5*lv;else if(j==='龙骑士')v=15+7*lv;else if(j==='猎魔人')v=14+6.8*lv;else if(/^(法师|咒术师)/.test(j))v=14+6.5*lv;else if(j==='祭司')v=12+5.5*lv;else v=Math.max(baseAtk(lv,j),12+5.5*lv);return isInfernoRace(r,j)?Math.round(v*1.2*10)/10:v;}
function useMag(a,sk){if(!sk)return false;if(/魔法|大魔法|咒术|神术|龙息|法印/.test(sk.type))return true;if(/圣技|奥义|武器/.test(sk.type)&&/(法师|咒术师|祭司)/.test(baseJob(a.job)))return true;return false;}
function wMult(w){var s=String(w||'');return /【圣遗(?:·传家)?】/.test(s)?2.2:/【狱(?:·传家)?】/.test(s)?2.15:/【(?:准圣遗|太古龙爪)(?:·传家)?】/.test(s)?2.1:/【禁忌(?:·传家)?】/.test(s)?1.9:/【(?:史诗|古爪)(?:·传家)?】/.test(s)?1.8:/【(?:魔导|魔爪)(?:·传家)?】/.test(s)?1.5:/【(?:精铸|钢爪)(?:·传家)?】/.test(s)?1.25:/【(?:凡铁|幼爪)(?:·传家)?】/.test(s)?1:0.8;}
function aMit(a){var s=String(a||'');return /【(?:圣遗|太古龙鳞)(?:·传家)?】/.test(s)?0.82:/【狱(?:·传家)?】/.test(s)?0.80:/【准圣遗(?:·传家)?】/.test(s)?0.79:/【(?:史诗|禁忌|古鳞)(?:·传家)?】/.test(s)?0.75:/【(?:魔导|魔鳞)(?:·传家)?】/.test(s)?0.6:/【(?:精铸|坚鳞)(?:·传家)?】/.test(s)?0.45:/【(?:凡铁|幼鳞)(?:·传家)?】/.test(s)?0.25:0;}
function isWitcherDualWeapon(w){var s=String(w||'');return /猎魔双剑|猎魔钢剑|猎魔银剑|钢剑\s*[\/／·]\s*(?:【[^】]+】)?[^\/／]*银剑|银剑\s*[\/／·]\s*(?:【[^】]+】)?[^\/／]*钢剑/.test(s);}
function isTwoHandWeapon(w){
  var s=String(w||'').replace(/[（(][^）)]*[）)]/g,'').trim();
  if(!s||/^(空手|无|赤手|无武器)$/.test(s)||isWitcherDualWeapon(w))return false;
  return /重剑|大剑|巨剑|巨斧|双手|双匕|双刃|双短|双镰|长弓|猎弓|银叶长弓|圣羽长弓|双管|战戟|长戟|大锤|巨棒|双手锤|巨镰|巨斧/.test(s);
}
function isShieldItem(s){
  var t=String(s||'').replace(/[（(][^）)]*[）)]/g,'').trim();
  if(!t||/^(无|空|无盾|未装备)$/.test(t))return false;
  return /盾|圆盾|鸢盾|塔盾|壁垒盾|圣盾|魔盾|焦盾|护盾牌/.test(t);
}
function isWitcherSignOffhand(s){
  var t=String(s||'').trim();
  if(!t||/^(无|空|无盾|未装备)$/.test(t))return false;
  return /法印|印记|五印|狼派徽|猫派徽|狮鹫徽|熊派徽|青草印|猎魔徽记|伊格尼|昆恩|阿尔德|亚登|亚克席/.test(t);
}
function splitWeaponAndOffhand(wRaw,offRaw){
  var w=String(wRaw||'空手').trim(),off=String(offRaw||'无').trim(),parsedOff='';
  if(w){
    var mOff=w.match(/[|｜]\s*(?:副手|盾牌|盾|法印|印记)[：:]\s*(.+)$/);
    if(mOff){parsedOff=mOff[1].trim();w=w.slice(0,mOff.index).trim()||'空手';}
    else{
      var mPl=w.match(/^(.+?)\s*[＋+]\s*((?:【[^】]+】)?[^＋+]*(?:盾|法印|印记|五印|狼派徽|猫派徽|狮鹫徽|熊派徽|猎魔徽记|魔导书|圣典|法典|副手|手弩|短刃|匕首)[^＋+]*)$/);
      if(mPl){w=mPl[1].trim()||'空手';parsedOff=mPl[2].trim();}
    }
  }
  if(parsedOff){
    if(!off||off==='无'||off==='空'){off=parsedOff;}
    else{
      var oHasD=/耐久\s*\d+\s*%|破损\s*0/.test(off),pHasD=/耐久\s*\d+\s*%|破损\s*0/.test(parsedOff);
      if(!oHasD&&pHasD)off=parsedOff;
    }
  }
  return {weapon:w||'空手',offhand:off||'无'};
}
function getArmorWeight(u){
  if(!u||(u.dragonForm&&isDragon(u.race))||isWyvern(u.race))return 'none';
  if(u.aUnworn||u.aDur<=0)return 'none';
  var a=String(u.armor||'').replace(/[（(][^）)]*[）)]/g,'').trim();
  if(!a||/^(无|无甲|空|赤身)$/.test(a))return 'none';
  if(/重甲|板甲|全身铠|重铠|半身甲|重胸甲|重鳞|魔铠|重战甲|焦铁重铠|锁子甲|铁甲/.test(a))return 'heavy';
  if(/皮甲|猎装|轻甲|风衣|斗篷|夜行|战衣|蛛丝|轻胸甲|软马铠|狱装|鳞甲/.test(a))return 'light';
  if(/法袍|礼裙|礼装|舞衣|女仆|丝绒|长裙|短裙|软裙|软袍|布装|祭司袍|王袍|修女|短衫|纱裙|舞裙|白袍|长袍|牧袍|袍/.test(a))return 'cloth';
  return 'light';
}
function isNonHeavyJob(u){
  if(!u||isDragonChild(u.race,u.job)||isObsidianInfernal(u.race,u.job))return false;
  var bj=baseJob(u.job||'').replace(/^圣·/,'');
  return bj==='法师'||bj==='咒术师'||bj==='刺客'||bj==='游侠';
}
function parseShieldMeta(raw,feats){
  var s=String(raw||'').trim();
  var empty={hasShield:false,raw:'无',tier:'',shape:'',poolMax:0,pool:0,dur:0,unbrk:false,unworn:false,parryB:0,refRate:0.35,breakKeep:0.50,skill:''};
  if(!isShieldItem(s))return empty;
  var unworn=/未穿戴|已卸下|未佩戴|未持/.test(s);
  var isRelic=/【(?:圣遗|准圣遗)(?:·传家)?】/.test(s),isHell=/【狱(?:·传家)?】/.test(s),isEpic=/【(?:史诗|禁忌)(?:·传家)?】/.test(s),isMag=/【魔导(?:·传家)?】/.test(s),isFine=/【精铸(?:·传家)?】/.test(s);
  var tier=isRelic?'圣遗':(isHell?'狱':(isEpic?'史诗':(isMag?'魔导':(isFine?'精铸':'凡铁'))));
  var basePool=isRelic?999999:(isHell?6500:(isEpic?4500:(isMag?2200:(isFine?1000:400))));
  var clean=s.replace(/[（(][^）)]*[）)]/g,'');
  var isRound=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(clean),isTower=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(clean);
  var shape=isRound?'圆盾':(isTower?'塔盾':'鸢盾');
  var poolMul=isRound?0.80:(isTower?1.35:1.0);
  var hasStone=Array.isArray(feats)&&feats.some(function(x){return String(x||'').indexOf('磐石铁骨')!==-1;});
  var poolMax=isRelic?999999:Math.round(basePool*poolMul*(hasStone?1.20:1.0));
  var dur=100;if(/破损\s*0%?|耐久\s*0%/.test(s))dur=0;else{var dm=s.match(/耐久\s*(\d+)\s*%/);if(dm)dur=Math.max(0,Math.min(100,parseInt(dm[1],10)));}
  var unbrk=isRelic||/以太自愈|传家/.test(s);
  var skill=isRelic?'【盾技】白荆棘圣盾天幕(28MP·群)':(isHell?'【盾技】熔炉焦盾震(24MP)':(isEpic?'【盾技】不动圣壁(22MP·群)':(isMag?'【盾技】星辉护盾墙(16MP)':(isFine?'【盾技】举盾撞击(10MP)':''))));
  return {hasShield:true,raw:s,tier:tier,shape:shape,poolMax:poolMax,pool:isRelic?999999:Math.round(poolMax*dur/100),dur:dur,unbrk:unbrk,unworn:unworn,parryB:(isRound?0.10:(isTower?-0.10:0)),refRate:(isRound?0.40:(isTower?0.30:0.35)),breakKeep:(isTower?0.60:0.50),skill:skill};
}
function hasIntactShield(u){
  if(!u||!u.hasShield||u.shUnworn||(u.dragonForm&&isDragon(u.race))||isWyvern(u.race))return false;
  if(isTwoHandWeapon(u.weapon))return false;
  return u.shUnbrk||(u.shPool>0&&u.shDur>0);
}
function parseOffhandMeta(raw,mainW){
  var s=String(raw||'').trim();
  var empty={offKind:'',offRaw:'无',offTier:'',offFollow:0,offElem:'',offResonance:false,offLifesteal:false,offPoison:false,offBleed:false,offMagB:0,offSkill:'',offSignPow:0,offSignFocus:''};
  if(!s||/^(无|空|空手|无盾|未装备)$/.test(s)||isShieldItem(s)||/未穿戴|已卸下|未佩戴|未持/.test(s))return empty;
  if(isTwoHandWeapon(mainW))return empty;
  var isRelic=/【(?:圣遗|准圣遗)(?:·传家)?】/.test(s),isHell=/【狱(?:·传家)?】/.test(s),isEpic=/【(?:史诗|禁忌)(?:·传家)?】/.test(s),isMag=/【魔导(?:·传家)?】/.test(s),isFine=/【精铸(?:·传家)?】/.test(s);
  var tier=isRelic?'圣遗':(isHell?'狱':(isEpic?'史诗':(isMag?'魔导':(isFine?'精铸':'凡铁'))));
  if(isWitcherSignOffhand(s)){
    var spMap={'凡铁':0.08,'精铸':0.16,'魔导':0.28,'史诗':0.42,'狱':0.50,'圣遗':0.58};
    var foc=/伊格尼/.test(s)?'igni':(/昆恩/.test(s)?'quen':(/阿尔德/.test(s)?'aard':(/亚登/.test(s)?'yrden':(/亚克席/.test(s)?'axii':''))));
    return {offKind:'sign',offRaw:s,offTier:tier,offFollow:0,offElem:'',offResonance:/协奏共鸣|五印共振/.test(s),offLifesteal:false,offPoison:false,offBleed:false,offMagB:0,offSkill:'',offSignPow:(spMap[tier]||0.08)+(/协奏共鸣|五印共振/.test(s)?0.06:0),offSignFocus:foc};
  }
  var clean=s.replace(/[（(][^）)]*[）)]/g,'');
  var kind='';
  if(/手弩|轻弩|短弩|连弩|手铳|魔铳|银弹铳|火铳/.test(clean))kind='xbow';
  else if(/魔导书|圣典|法典|秘法典|魔典|真言典|圣约录|宝珠|水晶球|巫偶|圣徽|法珠|星镜/.test(clean))kind='tome';
  else if(/短刃|短剑|副匕|匕首|副刃|手斧|钩爪|袖剑|短镰|短刀|小刀|折刃|双持|长剑|细剑|弯刀|刺剑/.test(clean))kind='blade';
  if(!kind)return empty;
  var flMap={'凡铁':0.25,'精铸':0.27,'魔导':0.30,'史诗':0.32,'狱':0.34,'圣遗':0.34};
  var mgMap={'凡铁':0.08,'精铸':0.09,'魔导':0.11,'史诗':0.14,'狱':0.16,'圣遗':0.16};
  var el=/烈焰|火|炎|赤曜/.test(s)?'fire':(/极寒|冰|霜/.test(s)?'ice':(/雷|电/.test(s)?'thunder':(/水|潮/.test(s)?'water':'')));
  var sk=kind==='blade'?'【副手】双刃合击(10MP)':(kind==='xbow'?'【副手】副手速射(8MP)':'【副手】法典回流(0MP)');
  return {offKind:kind,offRaw:s,offTier:tier,offFollow:kind==='blade'?(flMap[tier]||0.25):(kind==='xbow'?0.20:0),offElem:el,offResonance:/协奏共鸣/.test(s),offLifesteal:/嗜血饮刃/.test(s),offPoison:/毒/.test(s),offBleed:/流血|锯齿|裂影/.test(s),offMagB:kind==='tome'?(mgMap[tier]||0.08):0,offSkill:sk,offSignPow:0,offSignFocus:''};
}
function isNightOrDarkEnv(st){
  if(!st)return false;
  if(st.timePhase==='night')return true;
  var es=String(st.env||'')+' '+String((st.stat&&st.stat.所在地)||'');
  return /地下|地牢|地窟|暗窟|洞穴|永夜|地渊|冥|炼狱|灰烬|墓穴|夜/.test(es);
}
function isMagicStrike(a,sk){
  if(sk&&(/魔法|大魔法|咒术|神术|龙息|法印/.test(sk.type||'')||/火球|火雨|雷链|吐息|龙息|天坠|神罚|冰棺|永冻|漩涡|迷雾|星陨|射线|光束|暗星|咒|印|瘟|腐骨/.test(sk.name||'')))return true;
  return !!(a&&!sk&&/法师|咒术师/.test(baseJob(a.job||'')));
}
function calcParryChance(u,src){
  if(!hasIntactShield(u))return 0;
  if(src&&(src.lv-u.lv>=10))return 0;
  var p=0.50+(u.shParryB||0),ub=getBranch(u);
  if(ub==='盾剑壁垒')p+=0.10;else if(ub==='灵巧轻刃'||ub==='决斗剑舞')p+=0.08;
  if(hasFeat(u,'铁壁弹反'))p+=0.15;
  if(src){
    if(getBranch(src)==='重刃破甲'||isGiant(src)||src.charging)p-=0.18;
    if(src.lv>u.lv)p-=(src.lv-u.lv)*0.03;
  }
  var stK=u.parryStreak||0;
  if(stK>0)p-=stK*(hasFeat(u,'铁壁弹反')?0.075:0.15);
  var cap=hasFeat(u,'铁壁弹反')?0.85:0.80;
  return Math.max(0.15,Math.min(cap,+p.toFixed(3)));
}
function consumeShieldPool(u,dmg,logs){
  if(!u||!u.hasShield||dmg<=0)return 0;
  if(u.shUnbrk)return dmg;
  var take=Math.min(u.shPool||0,Math.max(1,Math.round(dmg)));
  u.shPool=Math.max(0,(u.shPool||0)-take);
  u.shDur=u.shPool<=0?0:Math.max(1,Math.min(100,Math.ceil(u.shPool*100/Math.max(1,u.shPoolMax||1))));
  if(u.shPool<=0&&logs){logs.push('💥🛡️ 【盾牌碎裂！】['+u.name+'] 的副手盾牌挡伤池耗尽（耐久0%），本战暂停格挡/弹反与盾技！');}
  return take;
}
function parseEqMeta(s){
var str=String(s||'').trim(),unworn=/未穿戴|已卸下|未佩戴/.test(str);
var isNone=!str||/^(空手|粗布短衫|无甲|无)$/.test(str.replace(/[（(][^）)]*[）)]/g,'').trim());
var unbrk=isNone||/【(?:圣遗|准圣遗|幼爪|钢爪|魔爪|古爪|太古龙爪|幼鳞|坚鳞|魔鳞|古鳞|太古龙鳞)】|星辉契约|星辉铭契|黎明断誓|蚀月银牙|逐星之羽|星陨残卷|裂穹残脊|以太自愈|利爪|坚甲|巨拳|鳞甲|厚鳞|皮肉|毛皮/.test(str);
var dur=100;if(/破损\s*0%?|耐久\s*0%/.test(str))dur=0;else{var m=str.match(/耐久\s*(\d+)\s*%/);if(m)dur=Math.max(0,Math.min(100,parseInt(m[1],10)));}
var loss=/【凡铁(?:·传家)?】/.test(str)?4:/【精铸(?:·传家)?】/.test(str)?2.5:/【魔导(?:·传家)?】/.test(str)?1.5:/【(?:史诗|禁忌)(?:·传家)?】/.test(str)?1:0;
return{unworn:unworn,dur:dur,unbrk:unbrk||loss===0,isHeirloom:/传家/.test(str),loss:loss,isIron:/【凡铁(?:·传家)?】/.test(str),isHeavy:/重甲|板甲|全身铠|重铠|重鳞|重胸甲/.test(str)};
}
function durScale(d){return d>=60?1:(d>=30?0.85:(d>=1?0.6:0));}
function isCrossClassWeapon(job,weapon,race){
var w=String(weapon||'').trim();
if(!w||/^(空手|无|赤手|无武器)$/.test(w)||/【(?:圣遗|准圣遗|狱)(?:·传家)?】/.test(w)||isDragonChild(race,job)||isObsidianInfernal(race,job))return false;
if(/爪|獠牙|利爪|触手|巨拳|巨颚|毒牙|本源核|龙息|龙爪|炮核|骨刺|兽爪|角质|巨棒|尾针|火球|马蹄|钢蹄|裂蹄|神蹄/.test(w))return false;
if(/亚龙|飞龙|地行龙|魔兽|海怪|火灵|冰元素|史莱姆|花灵|哥布林|食人魔|豺狼人|骸骨|食尸鬼|怨灵|魔像|人偶|灵体恶魔/.test(race||'')&&!/【(?:凡铁|精铸|魔导|史诗|禁忌)(?:·传家)?】/.test(w))return false;
var bj=baseJob(job).replace(/^圣·/,'');
if(bj==='未认证')return !/农具|木棍|铁锹|采药镰|钓[竿杆]|鱼[竿杆]|渔[竿杆]|海王[竿杆]|碳木[竿杆]|导魔[竿杆]|发条[竿杆]|神[竿杆]|竹[竿杆]|木[竿杆]/.test(w);
if(bj==='战士')return !/剑|刀|斧|锤|枪|戟|盾|棒|棍|鞭|镰|矛|刃/.test(w);
if(bj==='猎魔人')return !/剑|刀|刃|匕|弩|铳|链|爪|双剑|钢剑|银剑/.test(w);
if(bj==='游侠')return !/弓|弩|铳|猎刀|短刀|短刃|钓[竿杆]|鱼[竿杆]|渔[竿杆]|海王[竿杆]|碳木[竿杆]|导魔[竿杆]|发条[竿杆]|神[竿杆]|竹[竿杆]|木[竿杆]|鞭/.test(w);
if(bj==='刺客')return !/匕|短刃|暗刃|餐刃|短剑|细剑|双镰|镰|手弩|暗器|剔骨|餐刀|算筹|双刃|短刀|银链|残刃|银牙/.test(w);
if(bj==='法师')return !/杖|典|扇|宝珠|球|铭文笔|笔|浑天仪|魔晶|书|残卷/.test(w);
if(bj==='咒术师')return !/杖|典|扇|骨铃|铃|鞭|宝珠|球|丝梭|梭|浑天仪|魔晶|短匕|残卷|细剑/.test(w);
if(bj==='祭司')return !/杖|圣徽|典|琴|竖琴|锤|棍|棒|圣矛|采药镰|镰/.test(w);
if(bj==='龙骑士')return !/枪|戟|重剑|大剑|长剑|巨剑|龙鳞盾|盾|矛/.test(w);
if(bj==='亚龙血脉'||/亚龙|飞龙|地行龙/.test(race||''))return !/爪|牙|息|【(?:幼爪|钢爪|魔爪|古爪|太古龙爪)】/.test(w);
return false;
}
function effWMult(u){if(!u)return 0.8;if(u.dragonForm&&isDragon(u.race))return dragonClawMult(u.lv||1);if(isWyvern(u.race))return Math.max(wMult(u.weapon),dragonClawMult(u.lv||1));if(isDragonChild(u.race,u.job)){if(u.wUnworn||u.wDur<=0||!u.weapon||/^(空手|无|赤手)$/.test(String(u.weapon).trim()))return dragonClawMult(u.lv||1);return wMult(u.weapon)*durScale(u.wDur);}if(u.wUnworn||u.wDur<=0)return 0.8;if(isCrossClassWeapon(u.job,u.weapon,u.race))return 0.65*durScale(u.wDur);return wMult(u.weapon)*durScale(u.wDur);}
function effAMit(u){if(!u)return 0;if(u.dragonForm&&isDragon(u.race))return dragonScaleMit(u.lv||1);if(isWyvern(u.race))return Math.max(aMit(u.armor),dragonScaleMit(u.lv||1));var m1=(u.aUnworn||u.aDur<=0)?0:(aMit(u.armor)*durScale(u.aDur));if(isDragonChild(u.race,u.job)){var skM=dragonChildSkinMit(u.lv||1);return m1>0?Math.min(0.85,1-(1-m1)*(1-skM*0.5)):skM;}var hasB=!!(isCentaur(u)&&u.barding&&!/^(?:无|无甲|空)$/.test(String(u.barding).trim())&&!u.bUnworn&&u.bDur>0);var m2=hasB?(aMit(u.barding)*durScale(u.bDur)):0;if(m1>0&&m2>0)return Math.min(0.82,m1*0.65+m2*0.55);return Math.max(m1,m2);}
function hasFeat(u,k){if(!u||!Array.isArray(u.feats)||!u.feats.length)return false;for(var i=0;i<u.feats.length;i++){if(String(u.feats[i]||'').indexOf(k)!==-1)return true;}return false;}
function rollChance(u,p){if(p<=0)return false;if(p>=1)return true;if(hasFeat(u,'命运双骰'))return Math.random()<p||Math.random()<p;return Math.random()<p;}
function isLoneWolf(st,u){return !!(u&&u.id==='player_main'&&hasFeat(u,'孤狼死斗')&&st&&Array.isArray(st.allies)&&st.allies.slice(1).filter(function(x){return x.active&&x.status==='alive'&&x.hp>0;}).length===0);}
var ELEM_BEATS={fire:'ice',ice:'wind',wind:'earth',earth:'thunder',thunder:'water',water:'fire'};
var ELEM_ICONS={fire:'🔥',ice:'❄️',wind:'🌪️',earth:'🪨',thunder:'⚡',water:'💧'};
function getAtkElem(a,sk){
if(sk&&sk.elem)return sk.elem;
var sn=sk?String(sk.name||''):'',ws=(!a.dragonForm&&!a.wUnworn&&a.wDur>0)?String(a.weapon||''):'';
var s=sn+' '+ws;
if(isDragonChild(a.race,a.job)&&(a.dkFormT>0||/真影|撕裂爪|灭世息|天罚息|苍穹破|旧约终焉|龙锋斩|破锋斩/.test(sn)))return getDcBloodElem(a);
if(/霜焰/.test(sn))return '';
if(/极夜超导|极夜永冻/.test(sn))return 'ice';
if(/熔穹雷/.test(sn))return 'thunder';
if(/火|炎|焰|灼|熔|烈阳|红莲|爆炎|龙息|超新星/.test(sn)&&!/冰|寒|霜|暗雷|雪/.test(sn))return 'fire';
if(/冰|霜|冻|寒|雪雾|绝对零度|永冻|荆棘|藤|花|木|翡翠|自然/.test(sn))return 'ice';
if(/风|飓|气旋|风暴|裂风|穿云|羽刃/.test(sn))return 'wind';
if(/岩|土|地震|震地|山岳|星陨|陨石|重力|崩碎/.test(sn))return 'earth';
if(/雷|电|暗雷|霆/.test(sn))return 'thunder';
if(/水|潮|海啸|浪|泉|雨|漩涡/.test(sn)&&!/火雨|箭雨/.test(sn))return 'water';
if(/烈焰|焰脉|灼炎|熔岩|赤焰|龙炎|焰纹|炎龙|红莲/.test(ws))return 'fire';
if(/极寒|寒霜|冰霜|霜冻|凛冬|冰晶|寒铁/.test(ws))return 'ice';
if(/疾风|风暴|风行|飓风/.test(ws))return 'wind';
if(/岩石|大地|磐岩|重岩/.test(ws))return 'earth';
if(/雷|电|暗雷/.test(ws))return 'thunder';
if(/海|潮汐|深海|水/.test(ws))return 'water';
return '';
}
function getTargetInnateElem(t){
if(!t)return '';
var tn=(t.race||'')+' '+(t.name||'');
if(isDualDragon(tn))return '';
if(/火灵|熔岩|赤焰|红龙|熔砂|烈焰/.test(tn))return 'fire';
if(/冰元素|极地冰霜|雪怪|冰狼|雪熊|白龙|冰晶|史莱姆|花灵|阿尔劳涅|树精/.test(tn))return 'ice';
if(/狮鹫|哈比|疾风|风暴/.test(tn))return 'wind';
if(/岩石|魔像|泰坦|地行龙|巨虫/.test(tn))return 'earth';
if(/黑龙|暗雷|雷翼/.test(tn))return 'thunder';
if(/人鱼|海怪|克拉肯|利维坦|海妖|剑鱼|章鱼|棱镜水龙蜥|棱镜亚龙蜥|裂隙吞星鳐|异界星海巨兽|浮空星翼蝠鲼|棱镜水母/.test(tn))return 'water';
return '';
}
var PROF_TIERS=['初学','娴熟','精通','化境','极意'];
var PROF_DMG_ALLY=[0,0.08,0.16,0.24,0.35];
var PROF_DMG_ENEMY=[0,0.05,0.10,0.15,0.22];
var PROF_MP_ALLY=[1.0,0.85,0.75,0.80,0.95];
var PROF_MP_ENEMY=[1.0,0.90,0.85,0.85,0.95];
var PROF_CRIT=[0,0.03,0.05,0.08,0.10];
var PROF_CTRL=[0,0,0.05,0.08,0.12];
var PROF_MUT_MAP={
  '龙翼回旋御壁':{nm:'龙翼反壁',shThorns:true},
  '圣焰龙翼御壁':{nm:'圣翼净壁',shThorns:true,cleanse1:true},
  '弑龙星陨贯心破':{nm:'陨心贯龙',pen:0.15,critB:0.12,bossB:0.10},
  '白荆棘圣陨灭龙破':{nm:'白荆圣陨',pen:0.15,critB:0.12,armorBreak3:true},
  '弑龙星陨贯心枪':{nm:'陨心贯龙',pen:0.15,critB:0.12,bossB:0.10},
  '白荆棘圣陨灭龙枪':{nm:'白荆圣陨',pen:0.15,critB:0.12,armorBreak3:true},
  '全力挥击':{nm:'破势重挥',pen:0.25,breakChg:0.35},
  '裂甲重斩':{nm:'碎甲裂斩',pen:0.20,armorBreak:true},
  '疾风连射':{nm:'追风连矢',critB:0.10,extraArrow:0.30},
  '淬毒突刺':{nm:'蚀骨毒刺',toxBoost:true},
  '元素火球':{nm:'爆炎连珠',burnSplash:0.40},
  '暗影侵蚀':{nm:'蚀影破魔',pen:0.20,drainPct:0.15},
  '战地急救':{nm:'圣息急救',cleanse1:true,healShield:0.15},
  '微光治愈':{nm:'圣息急救',cleanse1:true,healShield:0.15},
  '疾步闪避':{nm:'残影瞬步',evade2:true,boostVal:1.45},
  '暗影潜行':{nm:'残影瞬步',evade2:true,boostVal:1.45},
  '魔力感知':{nm:'真视破绽',markExtra:true,mpRec:0.05},
  '旋风横扫':{nm:'裂风旋斩',pen:0.10,aoeBoost:0.20},
  '龙血破锋斩':{nm:'龙煌破锋',pen:0.15,critRefund:0.20},
  '圣焰龙锋斩':{nm:'龙煌破锋',pen:0.15,critRefund:0.20},
  '黑曜裂渊爪':{nm:'渊爪裂魂',pen:0.15,drainPct:0.08}
};
function hasThornsArmor(u){
  if(!u||(u.dragonForm&&isDragon(u.race)))return false;
  var aOk=!u.aUnworn&&(u.aDur==null||u.aDur>0)&&/荆棘/.test(String(u.armor||''));
  var bOk=isCentaur(u)&&!u.bUnworn&&(u.bDur==null||u.bDur>0)&&/荆棘/.test(String(u.barding||''));
  return aOk||bOk;
}
function getProfThresholds(mp){return mp<=12?[5,15,30,50]:(mp<=35?[4,10,20,35]:[2,6,12,20]);}
function getProfChatId(){try{var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(cx&&cx.chatId)return String(cx.chatId);}catch(e){}return 'def';}
function loadProfStore(){try{var d=JSON.parse(_btLsGet('eld_sk_prof_v1_'+getProfChatId())||'{}');return (d&&typeof d==='object')?d:{};}catch(e){return {};}}
function saveProfStore(d){try{_btLsSet('eld_sk_prof_v1_'+getProfChatId(),JSON.stringify(d||{}));if(typeof topWin.__eldRefreshStatusProf==='function')topWin.__eldRefreshStatusProf();}catch(e){}}
function getProfOwnerKey(u){
  if(!u)return '';
  if(u.id==='player_main')return '__PLAYER__';
  if(String(u.id||'').indexOf('en_')===0)return '';
  return String(u.name||'').replace(/[（(][^）)]*[）)]/g,'').trim();
}
function getNpcBaseTier(u){
  if(!u||u.id==='player_main')return 0;
  var lv=Number(u.lv)||1;
  if(String(u.id||'').indexOf('en_')===0){
    var isB=String(u.rank||'').indexOf('首领')!==-1;
    return (lv>=55&&isB)?4:(lv>=38?3:(lv>=22?2:(lv>=12?1:0)));
  }
  return lv>=55?4:(lv>=35?3:(lv>=20?2:(lv>=10?1:0)));
}
function getSkillMutation(sk){
  if(!sk||!sk.name)return null;
  if(PROF_MUT_MAP[sk.name])return PROF_MUT_MAP[sk.name];
  if(sk.isHeal)return {nm:'极意回春',overShield:0.35,cleanse1:true};
  if(sk.isShield)return {nm:'极意反壁',shThorns:true};
  if(sk.isUtil)return {nm:'极意灵动',mpRec:0.05};
  if(sk.isCtrl)return {nm:'极意缚心',ctrlB:0.15,ctrlSlow:true};
  if(sk.isAoe)return {nm:'极意广域',aoeBoost:0.15};
  if(/魔法|大魔法|咒术|神术|龙息/.test(sk.type||''))return {nm:'极意共鸣',elemRefund:0.15,pen:0.10};
  return {nm:'极意破锋',pen:0.15,critB:0.08};
}
function getSkillProf(u,sk){
  if(!u||!sk||!sk.name)return {tier:0,count:0,prevTh:0,next:5,stagePct:0,label:'',curShort:'初学',nextShort:'娴熟',dmgB:0,mpMul:1,critB:0,ctrlB:0,mut:null};
  var th=getProfThresholds(sk.mp||0),isEn=(String(u.id||'').indexOf('en_')===0);
  var baseT=getNpcBaseTier(u),floorCnt=baseT>0?th[baseT-1]:0,cnt=floorCnt;
  var oKey=getProfOwnerKey(u);
  if(oKey){
    var stP=loadProfStore();
    var sv=(stP[oKey]&&typeof stP[oKey][sk.name]==='number')?stP[oKey][sk.name]:0;
    cnt=Math.max(sv,floorCnt);
  }
  var t=cnt>=th[3]?4:(cnt>=th[2]?3:(cnt>=th[1]?2:(cnt>=th[0]?1:0)));
  var prevTh=t>0?th[t-1]:0,nextN=(t<4?th[t]:th[3]),span=Math.max(1,nextN-prevTh);
  var stagePct=t>=4?100:Math.min(100,Math.max(0,Math.round((cnt-prevTh)*100/span)));
  var mut=(t>=4)?getSkillMutation(sk):null;
  var nextLbls=['娴熟','精通','化境','✦极意','圆满'];
  return {tier:t,count:cnt,prevTh:prevTh,next:nextN,stagePct:stagePct,label:PROF_TIERS[t],curShort:(t>=4?'✦极意':PROF_TIERS[t]),nextShort:nextLbls[t],dmgB:(isEn?PROF_DMG_ENEMY[t]:PROF_DMG_ALLY[t]),mpMul:(isEn?PROF_MP_ENEMY[t]:PROF_MP_ALLY[t]),critB:PROF_CRIT[t],ctrlB:PROF_CTRL[t],mut:mut,isEnemy:isEn};
}
function recordSkillUse(st,u,sk,logs){
  if(!st||!u||!sk||!sk.name)return;
  var oKey=getProfOwnerKey(u);if(!oKey)return;
  if(!st.profBattleCnt)st.profBattleCnt={};
  var bCap=(st.mode==='lethal'?3:1),bKey=oKey+'|'+sk.name;
  if((st.profBattleCnt[bKey]||0)>=bCap)return;
  st.profBattleCnt[bKey]=(st.profBattleCnt[bKey]||0)+1;
  var th=getProfThresholds(sk.mp||0),baseT=getNpcBaseTier(u),floorCnt=baseT>0?th[baseT-1]:0;
  var store=loadProfStore();if(!store[oKey])store[oKey]={};
  if(!st.profBase||typeof st.profBase!=='object')st.profBase={};
  if(!st.profBase[oKey])st.profBase[oKey]={};
  if(!Object.prototype.hasOwnProperty.call(st.profBase[oKey],sk.name)){
    st.profBase[oKey][sk.name]=(typeof store[oKey][sk.name]==='number')?store[oKey][sk.name]:null;
  }
  var oldCnt=Math.max(typeof store[oKey][sk.name]==='number'?store[oKey][sk.name]:0,floorCnt);
  var oldT=oldCnt>=th[3]?4:(oldCnt>=th[2]?3:(oldCnt>=th[1]?2:(oldCnt>=th[0]?1:0)));
  var newCnt=oldCnt+1;
  store[oKey][sk.name]=newCnt;saveProfStore(store);
  var newT=newCnt>=th[3]?4:(newCnt>=th[2]?3:(newCnt>=th[1]?2:(newCnt>=th[0]?1:0)));
  var nxtTh=(newT<4?th[newT]:th[3]),mutObj=(newT>=4)?getSkillMutation(sk):null;
  if(!st.profGains||typeof st.profGains!=='object')st.profGains={};
  var gRec=st.profGains[bKey];
  if(!gRec){gRec={ownerKey:oKey,ownerName:u.name,isPlayer:(u.id==='player_main'),skillName:sk.name,gained:0,newCnt:newCnt,next:nxtTh,tier:newT,label:PROF_TIERS[newT],mutNm:mutObj?mutObj.nm:''};st.profGains[bKey]=gRec;}
  gRec.gained++;gRec.newCnt=newCnt;gRec.next=nxtTh;gRec.tier=newT;gRec.label=PROF_TIERS[newT];gRec.mutNm=mutObj?mutObj.nm:'';
  if(newT>oldT){
    var note='['+u.name+'] 的【'+sk.name+'】熟练度突破至「'+newT+'阶·'+PROF_TIERS[newT]+'」'+(mutObj?('，觉醒专属异变【✦ '+mutObj.nm+'】！'):('（威力+'+Math.round(PROF_DMG_ALLY[newT]*100)+'%·蓝耗'+Math.round(PROF_MP_ALLY[newT]*100)+'%）！'));
    if(!Array.isArray(st.profBreakthroughs))st.profBreakthroughs=[];
    st.profBreakthroughs.push(note);
    if(logs)logs.push('🌟 【技能突破】'+note);
  }else if(logs){
    logs.push('📈 【熟练+1】['+u.name+'] 【'+sk.name+'】('+newCnt+'/'+nxtTh+'·'+(newT>=4?('✦'+gRec.mutNm):PROF_TIERS[newT])+')');
  }
}
function rollbackBattleProf(st){
  if(!st)return;
  var base=st.profBase;
  if(base&&typeof base==='object'&&Object.keys(base).length){
    var store=loadProfStore(),changed=false;
    Object.keys(base).forEach(function(oKey){
      var bMap=base[oKey];if(!bMap||typeof bMap!=='object')return;
      Object.keys(bMap).forEach(function(skNm){
        var orig=bMap[skNm];
        if(orig===null||orig===undefined){
          if(store[oKey]&&Object.prototype.hasOwnProperty.call(store[oKey],skNm)){delete store[oKey][skNm];changed=true;}
        }else{
          if(!store[oKey])store[oKey]={};
          if(store[oKey][skNm]!==orig){store[oKey][skNm]=orig;changed=true;}
        }
      });
      if(store[oKey]&&!Object.keys(store[oKey]).length)delete store[oKey];
    });
    if(changed)saveProfStore(store);
    return;
  }
  if(st.profGains&&typeof st.profGains==='object'){
    var store2=loadProfStore(),changed2=false;
    Object.keys(st.profGains).forEach(function(k){
      var g=st.profGains[k];if(!g||!g.gained||!g.ownerKey||!g.skillName)return;
      if(store2[g.ownerKey]&&typeof store2[g.ownerKey][g.skillName]==='number'){
        var nv=Math.max(0,store2[g.ownerKey][g.skillName]-g.gained);
        if(nv<=0)delete store2[g.ownerKey][g.skillName];else store2[g.ownerKey][g.skillName]=nv;
        changed2=true;
      }
    });
    if(changed2)saveProfStore(store2);
  }
}
function isSpellSkill(u,sk){
if(!sk)return false;
if(/魔法|大魔法|咒术|神术|圣技|龙息/.test(sk.type||''))return true;
if(sk.type==='奥义'){
var j=String((u&&u.job)||''),nm=String(sk.name||'');
if(/法师|牧师|咒术|祭司|圣徒|机械天使|星辉|魔导/.test(j))return true;
if(/天坠|天罚|终焉|星陨|神罚|雷狱|灭世|极光|火雨|永冻|绝对零度|超新星|幻狱|镇魂|极乐|圣咏|挽歌|冰狱|歼灭|烈阳爆|魔龙天灾|天倾破|安魂曲|断罪辉|永夜绽|惑心盛宴|律法|深渊狂宴|苍穹破|星瀑/.test(nm)&&!/枪|斩|劈|矢|箭|刃|刺|爪|锤|盾|撞|踏|撕咬|拳|剑/.test(nm))return true;
}
return false;
}
function isArcaneMetaSkill(u,sk){return !!(sk&&!sk.isUtil&&!sk.isHeal&&!sk.isShield&&isSpellSkill(u,sk));}
function skEffMp(u,sk){if(!sk)return 0;var mp=sk.mp;var _pfM=getSkillProf(u,sk);if(mp>0&&_pfM&&_pfM.mpMul&&_pfM.mpMul!==1)mp=Math.max(1,Math.round(mp*_pfM.mpMul));if(sk.type==='武器'&&u.wDur>0&&u.wDur<30)mp=Math.ceil(mp*1.2);else if(sk.type==='防具'&&u.aDur>0&&u.aDur<30)mp=Math.ceil(mp*1.2);else if(sk.type==='马铠'&&u.bDur>0&&u.bDur<30)mp=Math.ceil(mp*1.2);if(getBranch(u)==='血魅惑心'&&/魅惑|催眠|迷梦|拭忆|飞吻/.test(sk.name))mp=Math.max(1,Math.round(mp*0.85));var isSp=isSpellSkill(u,sk),isMetaSp=isArcaneMetaSkill(u,sk);
var _awM=getArmorWeight(u);if(isSp&&_awM==='cloth')mp=Math.max(1,Math.round(mp*0.92));else if(isSp&&_awM==='heavy'&&isNonHeavyJob(u))mp=Math.ceil(mp*1.25);if(isSp&&getHellWpnKind(u)==='mage')mp=Math.max(1,Math.round(mp*0.75));if(isSp&&hasFeat(u,'星辉魔导脉'))mp=Math.max(1,Math.round(mp*0.85));if(isSp&&u.offKind==='tome'&&!isTwoHandWeapon(u.weapon))mp=Math.max(1,Math.round(mp*0.90));
var totMpCut=(u.accMod?u.accMod.mpCut:0)+(u.raceSyn?u.raceSyn.mpCut:0);if(isSp&&totMpCut>0)mp=Math.max(1,Math.round(mp*(1-Math.min(0.35,totMpCut))));if(isSp&&u.silentLeft>0&&!sk.isUtil)mp=Math.max(1,Math.round(mp*0.65));if(isMetaSp&&u.metaOn)mp=Math.ceil(mp*1.4);return mp;}
function skDisabledByEq(u,sk){if(!sk)return false;if(u.isPuppeteer&&u.puppetMode==='body'&&!/^(基础|通用|武器|防具)$/.test(sk.type))return true;if(sk.type==='武器'&&(u.wUnworn||u.wDur<=0||isCrossClassWeapon(u.job,u.weapon,u.race)))return true;if(sk.type==='防具'&&(u.aUnworn||u.aDur<=0))return true;
if(sk.type==='盾技'&&!hasIntactShield(u))return true;if(sk.type==='马铠'&&(!isCentaur(u)||!u.barding||/^(?:无|无甲|空)$/.test(String(u.barding).trim())||u.bUnworn||u.bDur<=0))return true;return false;}
function fmtEqDur(raw,newDur,unworn){
var s=String(raw||'').trim();if(!s||/^(空手|粗布短衫|无甲|无)$/.test(s))return s;
var base=s.replace(/[（(]([^）)]*)[）)]$/,'').trim();
var bm=s.match(/[（(]([^）)]*)[）)]$/),tags=bm?bm[1].split(/[·｜|、,，]/).map(function(x){return x.trim();}).filter(function(x){return x&&!/^(?:耐久|破损|未穿戴|已卸下|未佩戴)/.test(x);}):[];
if(newDur<=0)tags.push('破损0%');else if(newDur<100)tags.push('耐久'+newDur+'%');
if(unworn)tags.push('未穿戴');
return tags.length?(base+'（'+tags.join('·')+'）'):base;
}
function getBranch(u){
if(!u)return '';
var jm=String(u.job||'').match(/[（(]([^）)]+)[）)]/);
if(jm)return jm[1].trim();
var bj=baseJob(u.job),w=String(u.weapon||'');
if(bj==='龙骑士'||bj==='圣·龙骑士')return '长柄冲锋';
if(bj==='战士'||bj==='圣·战士'){
if(/长枪|骑枪|战戟|长戟|三叉戟|长鞭|重鞭|铁鞭/.test(w))return '长柄控距';
if(/细剑|弯刀|双剑|轻剑/.test(w))return '灵巧轻刃';
if(/巨剑|大剑|重剑|巨斧|战斧|战锤|巨棒|重刃|重锤/.test(w))return '重刃破甲';
return '盾剑壁垒';
}
if(bj==='游侠'||bj==='圣·游侠'){if(/弩|铳/.test(w))return '机巧弩铳';if(/长弓|银叶|圣羽/.test(w))return '苍穹狙击';return '荒野驯猎';}
if(bj==='刺客'||bj==='圣·刺客'){if(/细剑|双镰|双短刀|短刀/.test(w))return '决斗剑舞';if(/毒|餐刀|蛇信/.test(w))return '毒刃机关';return '暗影绝杀';}
if(bj==='法师'||bj==='圣·法师'){if(/冰|霜|雪|水|银秤/.test(w))return '冰霜控场';if(/星|盾|结界|树|礼仪|晨曦/.test(w))return '秘法护阵';return '元素轰炸';}
if(bj==='咒术师'||bj==='圣·咒术师'){if(/血|魅|蛇|折扇|宝珠/.test(w))return '血魅惑心';if(/骨|骷髅|死灵|裂星|残星/.test(w))return '死灵唤骨';return '封印削弱';}
if(bj==='祭司'||bj==='圣·祭司'){if(/盾|冰晶|海螺|冠冕/.test(w))return '圣盾结界';if(/锤|棍|棒|矛|杖剑/.test(w))return '战牧惩戒';return '晨曦纯愈';}
return '';
}
function getStyleMod(st,a,t,sk){
var aDrg=!!(a.dragonForm&&isDragon(a.race)),tDrg=!!(t.dragonForm&&isDragon(t.race));
var ab=(aDrg||isCrossClassWeapon(a.job,a.weapon,a.race))?'':getBranch(a),tb=tDrg?'':getBranch(t),m=1,ep=0,tg=[];
var tHeavy=!tDrg&&/重甲|重战甲|板甲|全身铠|重铠|半身甲|重胸甲|重鳞/.test(String(t.armor||''));
var tLight=!tDrg&&!tHeavy&&tb!=='盾剑壁垒'&&(/无甲|粗布|轻甲|皮甲|法袍|礼裙|舞衣|长风衣|斗篷/.test(String(t.armor||''))||aMit(t.armor)<=0.45);
var tMage=!tDrg&&/法师|咒术师|祭司/.test(baseJob(t.job));
var tBeast=/魔兽|亚龙|飞龙|地行龙|野兽|恶狼|雪熊|狮鹫|巨虫|海怪/.test((t.race||'')+' '+(t.name||''))||t.roleTag==='骑';
var isOutdoor=(a.dkFormT>0)||!/室内|酒馆|大殿|船舱|地下|排水道|墓穴|地穴|矿洞|矿窟|水闸|碑廊|寒窟|溶洞|牢|血狱|沉骨回廊|太阳王陵|黄金王陵/.test(st.env||'');
if(ab==='盾剑壁垒'&&(tb==='灵巧轻刃'||tb==='决斗剑舞'||tb==='苍穹狙击'||tb==='荒野驯猎')){m*=1.15;tg.push('🛡️盾剑克轻+15%');}
if(ab==='重刃破甲'&&(tb==='盾剑壁垒'||tHeavy)){m*=1.2;if(!sk||/基础|战技|武器/.test(sk.type))ep+=0.2;tg.push('🪓重刃破甲+20%');}
if((ab==='长柄控距'||ab==='长柄冲锋')&&(tb==='重刃破甲'||tBeast)){m*=1.15;if(ab==='长柄冲锋'&&isOutdoor)m*=1.1;tg.push('🔱长柄压制+'+(ab==='长柄冲锋'&&isOutdoor?'26%':'15%'));}
else if(ab==='长柄冲锋'&&isOutdoor){m*=1.1;tg.push('🔱长柄冲锋+10%');}
if((ab==='灵巧轻刃'||ab==='决斗剑舞')&&(tb==='长柄控距'||tb==='长柄冲锋'||tMage)){m*=1.15;tg.push('⚡灵刃破柄+15%');}
if(ab==='苍穹狙击'&&tLight){m*=1.15;tg.push('🏹狙击破轻+15%');}
if(ab==='荒野驯猎'&&tBeast){m*=1.15;tg.push('🐾驯猎克兽+15%');}
if(ab==='机巧弩铳'&&tHeavy){ep+=0.15;tg.push('🔫弩铳穿重15%');}
if(ab==='暗影绝杀'){if(st.round===1||(a.boost&&a.boost>1)){m*=1.25;tg.push('🗡️影杀先袭+25%');}if(tMage){m*=1.15;tg.push('猎法+15%');}}
if(ab==='死灵唤骨'&&!isHoly(t.job)){ep+=0.15;tg.push('💀死灵穿甲15%');}
if(ab==='战牧惩戒'&&((sk&&sk.type==='神术')||/锤|棍|棒|矛|杖剑/.test(String(a.weapon||'')))){m*=1.35;ep+=0.15;tg.push('✝️战牧惩戒+35%·破魔15%');}
if(tb==='盾剑壁垒'&&(ab==='灵巧轻刃'||ab==='决斗剑舞'||ab==='苍穹狙击'||ab==='荒野驯猎')&&ab!=='机巧弩铳'){m*=0.85;tg.push('🛡️遭盾格挡-15%');}
if(tb==='元素轰炸'&&/刺客/.test(baseJob(a.job))){m*=1.1;tg.push('刺客切法+10%');}
if(st.round===1&&(ab==='重刃破甲'||/魔兽|亚龙/.test(a.race||'')||a.roleTag==='骑')&&(tb==='长柄控距'||tb==='长柄冲锋')){m*=0.85;tg.push('首轮遭长柄压制-15%');}
if(a.slowed){m*=0.9;tg.push('❄️迟缓-10%');}
if(a.roleTag==='骑'&&st.allies&&st.allies.some(function(x){return x.active&&x.hp>0&&getBranch(x)==='荒野驯猎';})){m*=1.15;tg.push('驯猎协同+15%');}
return{m:m,ep:ep,tag:tg.join('·')};
}
function isDragonChild(r,j){return /龙之子|半龙人/.test(String(r||''))||/龙之子/.test(String(j||''));}
function dragonChildSkinMit(lv){return lv>=50?0.72:lv>=30?0.60:lv>=15?0.46:lv>=5?0.32:0.18;}
function getDcBloodElem(u){var s=((u&&u.race)||'')+' '+((u&&u.name)||'');if(/极夜冰雷/.test(s))return 'ice';if(/雷炎熔穹/.test(s))return 'fire';if(/辉金霜焰/.test(s))return 'fire';if(/深渊魔龙/.test(s))return 'fire';if(/暗雷黑/.test(s))return 'thunder';if(/霜雪白/.test(s))return 'ice';if(/炽焰红/.test(s))return 'fire';return 'fire';}
function isDragon(r){var s=String(r||'');return /龙/.test(s)&&!/亚龙|飞龙|地行龙|龙之子|半龙人/.test(s);}
function isWyvern(r){return /亚龙|双足飞龙|地行龙|棱镜水龙蜥|棱镜亚龙蜥/.test(String(r||''));}
function getDragonElem(u){var s=((u&&u.race)||'')+' '+((u&&u.name)||'')+' '+((u&&u.weapon)||'')+' '+((u&&Array.isArray(u.skills)?u.skills.join(' '):''));if(/暗雷|黑龙|雷霆|雷狱/.test(s))return 'thunder';if(/白龙|霜雪|寒霜|冰晶|凛冬|霜翼/.test(s)&&!/红龙|炽焰|烈焰|熔岩|绯焰|霜焰|金炎|辉金|霜烬/.test(s))return 'ice';if(/岩甲|地行龙|赤岩|熔岩/.test(s))return 'fire';if(/红龙|炽焰|烈焰|真红|火|炎|焰|飞龙/.test(s))return 'fire';return 'wind';}
function isCentaur(u){return !!(u&&/人马/.test((u.race||'')+' '+(u.name||'')));}
function isHorse(u){return !!(u&&!isCentaur(u)&&/战马|骏马|挽马|夜魇|天马|风驹|马兽|夜兽/.test((u.race||'')+' '+(u.name||'')));}
function parseSaddle(raw,armorFallback){
var s=String(raw||'').trim();
if(/^无$/.test(s))return{raw:'无',hasSaddle:false,dmgRed:0,evade:0,comboBoost:0,mpRec:0,label:'无马鞍'};
if(!s&&armorFallback&&/鞍/.test(armorFallback))s=String(armorFallback).trim();
if(!s)return{raw:'',hasSaddle:false,dmgRed:0,evade:0,comboBoost:0,mpRec:0,label:''};
if(s.indexOf('【史诗】')!==-1||/王鞍/.test(s))return{raw:s,hasSaddle:true,dmgRed:0.20,evade:0.16,comboBoost:0.30,mpRec:0.10,label:'史诗王鞍'};
if(/誓约织锦鞍/.test(s))return{raw:s,hasSaddle:true,dmgRed:0.18,evade:0.14,comboBoost:0.25,mpRec:0,label:'誓约织锦鞍'};
if(s.indexOf('【魔导】')!==-1)return{raw:s,hasSaddle:true,dmgRed:0.15,evade:0.12,comboBoost:0.20,mpRec:0,label:'魔导战鞍'};
if(s.indexOf('【精铸】')!==-1)return{raw:s,hasSaddle:true,dmgRed:0.10,evade:0.08,comboBoost:0.10,mpRec:0,label:'精铸战鞍'};
return{raw:s,hasSaddle:true,dmgRed:0.05,evade:0.05,comboBoost:0,mpRec:0,label:'凡铁皮鞍'};
}
function getMountCap(u){
if(!u)return 0;
if(isDragon(u.race))return u.dragonForm?20:0;
if(isWyvern(u.race))return 20;
if(isCentaur(u))return 2;
if(isHorse(u)||u.roleTag==='骑')return 2;
return 0;
}
function isPureNonRider(u){
if(!u)return true;
if(u.dragonForm||isHorse(u)||isWyvern(u.race)||u.roleTag==='骑')return true;
return /亚龙|飞龙|地行龙|魔兽|海怪|火灵|冰元素|泰坦|巨像|巨虫/.test(u.race||'');
}
function ensureMounts(st){
if(!st)return{};
if(!st.mounts||typeof st.mounts!=='object')st.mounts={};
if(st.mountedId&&!st.mounts[st.mountedId]){st.mounts[st.mountedId]=['player_main'];}
return st.mounts;
}
function getRiderMountId(st,uid){
var ms=ensureMounts(st),ks=Object.keys(ms);
for(var i=0;i<ks.length;i++){if(Array.isArray(ms[ks[i]])&&ms[ks[i]].indexOf(uid)!==-1)return ks[i];}
return '';
}
function cleanMounts(st){
var ms=ensureMounts(st),ks=Object.keys(ms);
ks.forEach(function(mid){
var mt=st.allies&&st.allies.find(function(x){return x.id===mid&&x.active&&x.status==='alive'&&x.hp>0;});
if(!mt||(isDragon(mt.race)&&!mt.dragonForm)){delete ms[mid];return;}
var cap=getMountCap(mt);
var arr=(Array.isArray(ms[mid])?ms[mid]:[]).filter(function(rid,ri,a){
if(rid===mid||a.indexOf(rid)!==ri)return false;
var r=st.allies.find(function(x){return x.id===rid&&x.active&&x.status==='alive'&&x.hp>0;});
return !!r;
}).slice(0,cap);
if(arr.length)ms[mid]=arr;else delete ms[mid];
});
st.mountedId=getRiderMountId(st,'player_main');
return ms;
}
function canBeMounted(st,mt){
if(!mt||!mt.active||mt.status!=='alive'||mt.hp<=0)return{ok:false,reason:'',cap:0};
if(st&&st.zone==='underwater'&&!isAquaNative(mt))return{ok:false,reason:'水下禁骑非水栖坐骑',cap:0};
if(st&&getRiderMountId(st,mt.id))return{ok:false,reason:'正骑乘于他骑之上',cap:0};
if(isDragon(mt.race)){
if(!mt.dragonForm)return{ok:false,reason:'需先龙化方可登背',cap:0};
if(mt.id==='player_main'||mt.roleTag==='侣'||mt.favor>=80)return{ok:true,kind:'dragon',cap:20,label:'🐉 跃登龙背'};
return{ok:false,reason:'托翼之礼（需真龙伴侣或好感≥80）',cap:0};
}
if(isCentaur(mt)){
if(mt.id==='player_main'||(mt.roleTag==='侣'&&mt.favor>=80)||(mt.roleTag==='奴'&&mt.favor>=50))return{ok:true,kind:'centaur',cap:2,label:'🏹 跃背共驰'};
return{ok:false,reason:'人马高傲（需伴侣≥80或臣服奴隶≥50）',cap:0};
}
if(isWyvern(mt.race)||isHorse(mt)||mt.roleTag==='骑'){
if(!mt.saddle||!mt.saddle.hasSaddle)return{ok:false,reason:'无马鞍不可骑乘',cap:0};
var isW=isWyvern(mt.race);
return{ok:true,kind:isW?'wyvern':'horse',cap:isW?20:2,label:isW?'🐉 翻身上龙鞍':'🐎 翻身上马'};
}
return{ok:false,reason:'',cap:0};
}
function canUnitRideMount(st,rider,mt){
if(!rider||!mt||rider.id===mt.id||!rider.active||rider.status!=='alive'||rider.hp<=0)return{ok:false,reason:''};
var bm=canBeMounted(st,mt);if(!bm.ok)return bm;
var ms=cleanMounts(st);
if(ms[rider.id]&&ms[rider.id].length)return{ok:false,reason:'正在载人不可上骑'};
if(isPureNonRider(rider))return{ok:false,reason:'非人形骑手不可骑乘'};
if(isCentaur(rider)&&(isHorse(mt)||isWyvern(mt.race)))return{ok:false,reason:'人马高傲不骑凡马与亚龙'};
if(isCentaur(rider)&&isCentaur(mt))return{ok:false,reason:'同族不可互相骑乘'};
var curR=ms[mt.id]||[];
if(curR.indexOf(rider.id)!==-1)return{ok:false,reason:'已在座下'};
if(curR.length>=bm.cap)return{ok:false,reason:'同乘已满('+curR.length+'/'+bm.cap+'人)'};
return bm;
}
function canMountUnit(pl,u,st){
return canUnitRideMount(st||{mounts:{},allies:[pl,u]},pl,u);
}
function getMountGroup(st,uid){
var empty={mounted:false,isMount:false,dmgRed:0,evade:0,comboBoost:0,mpRec:0,mountUnit:null,riders:[],members:[],partner:null,kind:''};
if(!st||!uid)return empty;
var ms=cleanMounts(st),mid='';
if(ms[uid]&&ms[uid].length)mid=uid;
else mid=getRiderMountId(st,uid);
if(!mid)return empty;
var mt=st.allies.find(function(x){return x.id===mid&&x.active&&x.status==='alive'&&x.hp>0;});
if(!mt)return empty;
var rids=ms[mid]||[],riders=rids.map(function(id){return st.allies.find(function(x){return x.id===id&&x.active&&x.status==='alive'&&x.hp>0;});}).filter(Boolean);
if(!riders.length)return empty;
var isDrgM=isDragon(mt.race),sd=(!isDrgM&&mt.saddle&&mt.saddle.hasSaddle)?mt.saddle:{dmgRed:0,evade:0,comboBoost:0,mpRec:0};
var dmgRed=Math.min(0.40,0.15+(isDrgM?0.10:sd.dmgRed));
var evade=Math.min(0.35,0.15+(isDrgM?0.05:sd.evade));
var members=[mt].concat(riders);
var partner=(uid===mt.id)?riders[0]:mt;
return{mounted:true,isMount:(uid===mt.id),dmgRed:dmgRed,evade:evade,comboBoost:sd.comboBoost||0,mpRec:sd.mpRec||0,mountUnit:mt,riders:riders,members:members,partner:partner,kind:isDrgM?'dragon':isCentaur(mt)?'centaur':isWyvern(mt.race)?'wyvern':'horse'};
}
function getMountInfo(st,u){return u?getMountGroup(st,u.id):getMountGroup(st,'');}
function mitigateRawDmg(st,u,rawD){
var mit=effAMit(u);
if(hasFeat(u,'磐石铁骨'))mit=Math.min(0.85,mit+0.06);
var tDrg=isDragon(u.race),tWyv=isWyvern(u.race);
if(tDrg)mit=u.dragonForm?dragonScaleMit(u.lv||1):Math.max(mit,0.25);
else if(tWyv)mit=Math.max(mit,dragonScaleMit(u.lv||1));
if(u.burnT>0)mit*=0.85;if(u.supercondT>0)mit*=0.70;
if(u.acid)mit*=0.5;
var dmg=rawD*(1-mit);
if(tDrg)dmg*=u.dragonForm?0.7:0.85;
else if(tWyv)dmg*=0.85;
if(u.defending)dmg*=0.5;
if(isLoneWolf(st,u))dmg*=0.85;
var uMt=getMountInfo(st,u);if(uMt.mounted)dmg*=(1-uMt.dmgRed);
return Math.max(1,Math.round(dmg));
}

function isVampire(r,n){return /血族|吸血鬼|血奴/.test((r||'')+' '+(n||''));}
function isNightCreature(r,n){return /血族|吸血鬼|血奴|梦魇|怨灵|幽魂|魅魔|食尸鬼|不死|死灵|骸骨|巫妖/.test((r||'')+' '+(n||''));}
function isSilverWeapon(w){return /猎血秘银|银弹手铳|银链缚蝠/.test(String(w||''));}
function isWitcherBanRace(r){var s=String(r||'').trim();return /机械天使|灵体恶魔|血族|吸血鬼|血奴|魔裔|魅魔|魔狼|魔王|暗精灵|梦魇|不死|冥裔|食尸鬼|怨灵|幽魂|骸骨|巫妖|骷髅|死灵|哥布林|史莱姆|豺狼人|食人魔|狗头人|拉弥亚|蛇尾|阿剌克涅|蛛网|人偶|花灵|石像鬼|发条偶|魔像|火灵|冰元素|魔兽|海怪|真龙|巨龙|龙裔|龙之子|半龙|亚龙|飞龙|地行龙|炽渊|炼狱|真魔|烬火|冥灯|菌灵|狱犬|傀儡术士/.test(s);}
function isWitcher(u){if(!u||isWitcherBanRace(u.race))return false;return !!(baseJob(u.job)==='猎魔人'||u.isHunter||u.offKind==='sign'||/猎魔人|血猎|狩魔人|绯月狩王|见习夜哨/.test((u.job||'')+' '+(u.race||'')));}
function isWitcherSilverTarget(t){if(!t)return false;var s=(t.race||'')+' '+(t.name||'');return isNightCreature(t.race,t.name)||isDark(t.race,t.name)||isDragon(t.race)||isWyvern(t.race)||/魔兽|史莱姆|哥布林|食人魔|豺狼人|狗头人|拉弥亚|蛇尾|阿剌克涅|蛛网|花灵|魔像|巨像|泰坦|火灵|冰元素|海怪|克拉肯|利维坦|狮鹫|奇美拉|九头蛇|巨虫|水母|炼狱|真魔/.test(s);}
function getWitcherSchool(u){if(!u)return '';var jb=getBranch(u)+' '+(u.job||''),of=String(u.offhand||'');function m(s){return /狼学派|狼派/.test(s)?'狼学派':(/猫学派|猫派/.test(s)?'猫学派':(/狮鹫学派|狮鹫/.test(s)?'狮鹫学派':(/熊学派|熊派/.test(s)?'熊学派':'')));}return m(jb)||m(of);}
function getWitcherSignIntensity(u){if(!u)return 0;var sch=getWitcherSchool(u);return (u.offSignPow||0)+((u.adrenaline||0)*0.08)+(sch==='狮鹫学派'?0.28:sch==='狼学派'?0.12:0)+(u.accMod?(u.accMod.magB+u.accMod.allB):0);}
function getWitcherStaminaRegen(u){if(!u)return 40;var aw=getArmorWeight(u),sch=getWitcherSchool(u);return Math.max(15,40+(aw==='light'||aw==='none'?12:aw==='cloth'?5:(sch==='熊学派'?0:-10))+(sch==='狮鹫学派'?12:sch==='狼学派'?5:0)+(u.owlBuff?25:0));}
var WITCHER_SIGNS=[
{id:'igni',nm:'伊格尼',ic:'🔥',cost:60,desc:'锥形烈焰喷射（主目标+最多2名溅射65%），附加🔥燃烧2T与🪓破甲2T'},
{id:'quen',nm:'昆恩',ic:'🛡️',cost:55,desc:'金色昆恩法印护盾（24%HP×法印强度），持盾免异常并护肾上腺素，破碎触发震荡反爆+失衡'},
{id:'aard',nm:'阿尔德',ic:'💨',cost:50,desc:'念动冲击波（主+全体45%），100%打断蓄力、挂💔失衡2T（剑击暴击+25%）并高概率击倒眩晕'},
{id:'yrden',nm:'亚登',ic:'🟣',cost:55,desc:'3回合紫色魔纹法阵：敌方迟缓（伤-15%/闪-25%），幽魂/血族/魔裔强制实体化（0闪避·禁再生·易伤+25%）'},
{id:'axii',nm:'亚克席',ic:'🧠',cost:60,desc:'心智魅惑破防破蓄：敌≥2人触发【傀儡倒戈】令其猛击友军并跳过回合；单敌则强制眩晕+失衡+下剑必暴'}
];
function getSignCost(u,signId){var sg=WITCHER_SIGNS.find(function(x){return x.id===signId;});if(!sg)return 60;return Math.max(25,sg.cost-(u&&u.offSignFocus===signId?10:0));}
function castWitcherSign(st,a,signId,logs){
var sg=WITCHER_SIGNS.find(function(x){return x.id===signId;});if(!sg||!a||a.frozen)return false;
var cost=getSignCost(a,signId),stm=a.stamina!=null?a.stamina:100,adr=a.adrenaline||0,usedRage=false;
if(stm>=cost){a.stamina=Math.max(0,stm-cost);}
else if(adr>=1){a.adrenaline=adr-1;usedRage=true;}
else{return false;}
a.acted=true;a.turnDone=true;if(!a.witcherStats)a.witcherStats={swaps:0,signs:0,undying:0};a.witcherStats.signs++;
var sInt=getWitcherSignIntensity(a),focMul=(a.offSignFocus===signId?1.2:1),sch=getWitcherSchool(a),costTag=usedRage?'🔴怒意施印(-1肾上腺素)':('⚡-'+cost+'活力');
var signPow=Math.round(magAtk(a.lv,a.job,a.race)*effWMult(a)*(1+sInt)*focMul*(st.mode==='lethal'&&st.holdBack?0.35:1));
fixLock(st);var te=st.enemies.find(function(e){return e.id===st.lockId&&e.status==='alive'&&e.hp>0;})||st.enemies.find(function(e){return e.status==='alive'&&e.hp>0;});
if(signId==='quen'){
var qSh=Math.max(18,Math.round(a.maxHp*0.24*(1+sInt)*(sch==='熊学派'?1.25:1)*focMul*(1+(a.accMod?a.accMod.shieldB:0))));
a.shield=(a.shield||0)+qSh;a.quenActive=true;
logs.push('🛡️✨ 【昆恩法印·'+costTag+'】['+a.name+'] 单手结印凝成金色昆恩法盾 +'+qSh+'（法印强度+'+Math.round(sInt*100)+'%｜持盾阻隔异常与肾上腺素流失，破碎时反爆冲击）！');
return true;
}
if(signId==='yrden'){
st.yrdenT=3;st.yrdenPow=sInt+(a.offSignFocus==='yrden'?0.2:0);st.yrdenLv=a.lv||1;
var yCnt=0,yCorp=[];
st.enemies.forEach(function(e){if(e.status!=='alive'||e.hp<=0)return;yCnt++;if(e.lv-a.lv<10){e.slowed=true;if(isNightCreature(e.race,e.name)||isDark(e.race,e.name)){e.noRegen=true;e.noRegenT=Math.max(e.noRegenT||0,3);yCorp.push(e.name);}}});
logs.push('🟣✨ 【亚登法印·'+costTag+'】['+a.name+'] 掌拍地面展开紫色魔纹法阵（3回合·覆敌'+yCnt+'名：迟缓伤-15%/闪-25%·每回合末紫雷脉冲'+(yCorp.length?'｜实体化压制['+yCorp.join('、')+']：0闪避·禁再生·易伤+25%':'')+'）！');
return true;
}
if(signId==='igni'){
var fakeIg={name:'伊格尼法印',type:'法印',mp:0,mult:1.45,isAoe:true,isBurn:true};
if(te){
var igD=(st.mode==='lethal'&&te.lv-a.lv>=10)?1:Math.max(8,Math.round(signPow*1.45*(1-effAMit(te)*0.45)));
var igR=hitUnit(te,igD,true,a,st,logs,{sk:fakeIg,isAoe:true});
if(te.status==='alive'&&te.hp>0&&te.lv-a.lv<10){te.burnT=Math.max(te.burnT||0,2);te.armorBreakT=Math.max(te.armorBreakT||0,2);}
var spl=st.enemies.filter(function(o){return o.id!==te.id&&o.status==='alive'&&o.hp>0;}).slice(0,2),splTxt=[];
spl.forEach(function(o){var sd=(st.mode==='lethal'&&o.lv-a.lv>=10)?1:Math.max(5,Math.round(signPow*0.95*(1-effAMit(o)*0.45)));var sr=hitUnit(o,sd,true,a,st,logs,{sk:fakeIg,isAoe:true});if(o.status==='alive'&&o.hp>0&&o.lv-a.lv<10){o.burnT=Math.max(o.burnT||0,2);o.armorBreakT=Math.max(o.armorBreakT||0,2);}splTxt.push(o.name+'-'+sr.ac);});
logs.push('🔥 【伊格尼法印·'+costTag+'】['+a.name+'] 掌心爆射锥形烈焰灼烧 ['+te.name+'] '+igR.ac+' 伤（🔥燃烧2T·🪓破甲2T'+(splTxt.length?'｜波及 '+splTxt.join('、'):'')+'）'+(te.hp===0?'（焚烬击杀！）':'！'));
}else if(st.enemyLegion&&st.enemyLegion.count>0){
var ik=hitLeg(st.enemyLegion,(st.mode==='lethal'&&st.enemyLegion.lv-a.lv>=10)?1:Math.round(signPow*2.2));
logs.push('🔥 【伊格尼法印·'+costTag+'】['+a.name+'] 烈焰浪潮横扫军势 ['+st.enemyLegion.name+']，焚溃 '+ik+' 人！');
}
return true;
}
if(signId==='aard'){
var fakeAd={name:'阿尔德法印',type:'法印',mp:0,mult:1.05,isAoe:true,isCtrl:true};
if(te){
var adD=(st.mode==='lethal'&&te.lv-a.lv>=10)?1:Math.max(6,Math.round(signPow*1.05*(1-effAMit(te)*0.5)));
var adR=hitUnit(te,adD,false,a,st,logs,{sk:fakeAd,isAoe:true});
var adNotes=[];
if(te.status==='alive'&&te.hp>0&&te.lv-a.lv<10){
if(te.charging){te.charging=false;adNotes.push('💥100%破招打断');}
te.unbalancedT=Math.max(te.unbalancedT||0,2);adNotes.push('💔失衡2T(剑暴+25%)');
var kdCh=Math.min(0.90,0.65+sInt*0.25+(a.offSignFocus==='aard'?0.12:0));
if(te.stunCd<=0&&rollChance(a,kdCh)){te.stun=true;adNotes.push('⛓️击倒眩晕');}
}
var aSpl=st.enemies.filter(function(o){return o.id!==te.id&&o.status==='alive'&&o.hp>0;}),aSplTxt=[];
aSpl.forEach(function(o){var sd=(st.mode==='lethal'&&o.lv-a.lv>=10)?1:Math.max(3,Math.round(signPow*0.48*(1-effAMit(o)*0.5)));var sr=hitUnit(o,sd,false,a,st,logs,{sk:fakeAd,isAoe:true});if(o.status==='alive'&&o.hp>0&&o.lv-a.lv<10){if(o.charging)o.charging=false;o.unbalancedT=Math.max(o.unbalancedT||0,2);}aSplTxt.push(o.name+'-'+sr.ac);});
logs.push('💨 【阿尔德法印·'+costTag+'】['+a.name+'] 轰出念动冲击波震飞 ['+te.name+'] '+adR.ac+' 伤（'+(adNotes.join('·')||'震退')+(aSplTxt.length?'｜余波 '+aSplTxt.join('、'):'')+'）！');
}else if(st.enemyLegion&&st.enemyLegion.count>0){
var ak=hitLeg(st.enemyLegion,(st.mode==='lethal'&&st.enemyLegion.lv-a.lv>=10)?1:Math.round(signPow*1.6));
logs.push('💨 【阿尔德法印·'+costTag+'】['+a.name+'] 念动飓风掀翻军势 ['+st.enemyLegion.name+'] '+ak+' 人！');
}
return true;
}
if(signId==='axii'){
if(!te){logs.push('🧠 【亚克席法印·'+costTag+'】场上无单体目标可供心智惑控！');return true;}
if(st.mode==='lethal'&&te.lv-a.lv>=10){logs.push('🧠 【亚克席法印·'+costTag+'】['+te.name+'] 阶位威压过强，硬抗了心智魅惑！');return true;}
te.defending=false;te.guardStance='';var axBrk=!!te.charging;if(te.charging)te.charging=false;
var others=st.enemies.filter(function(o){return o.id!==te.id&&o.status==='alive'&&o.hp>0;});
if(others.length>0){
var allyT=others[Math.floor(Math.random()*others.length)];
var pupD=Math.max(8,Math.round(calcDmg(st,te,allyT,null,1.15*(1+sInt*0.35))));
var pupR=hitUnit(allyT,pupD,false,te,st,logs,{noGuard:true});
te.stun=true;te.unbalancedT=Math.max(te.unbalancedT||0,2);
logs.push('🧠✨ 【亚克席·傀儡倒戈·'+costTag+'】['+a.name+'] 划出心智法印操控 ['+te.name+']'+(axBrk?'（破蓄！）':'')+'，迫使其反戈猛斩友军 ['+allyT.name+'] '+pupR.ac+' 伤并跳过本回合'+(allyT.hp===0?'（倒戈击杀！）':'！'));
}else{
te.stun=true;te.unbalancedT=Math.max(te.unbalancedT||0,2);te.axiiCrit=true;
logs.push('🧠✨ 【亚克席·心智失神·'+costTag+'】['+a.name+'] 魅惑震慑 ['+te.name+']'+(axBrk?'（破蓄破防！）':'（破防！）')+'：强制眩晕 1T + 失衡 2T，猎魔人下一次剑击【100% 必暴】！');
}
return true;
}
return false;
}
function isGiant(u){return !!(u&&(u.dragonForm||/亚龙|双足飞龙|地行龙|食人魔|泰坦|九头蛇|利维坦|巨龙|魔龙|巨兽|龙化|巨虫|巨像|克拉肯|吞星鳐/.test((u.race||'')+' '+(u.name||''))));}
function isCleave(w){return /重剑|大剑|巨斧|战锤|长戟|骑枪|长枪|巨棒|三叉戟/.test(String(w||''));}
function isDark(r,n){return /魔族|魔王|上位魔裔|魔裔|魅魔|血族|吸血鬼|血奴|魔狼|梦魇|不死|骷髅|骸骨|巫妖|死灵|冥裔|食尸鬼|怨灵|幽魂|深渊|堕落/.test((r||'')+' '+(n||''));}
function isUndeadOrAbyss(r,n){return /不死|骷髅|骸骨|巫妖|死灵|冥裔|食尸鬼|怨灵|幽魂|深渊|堕落|梦魇/.test((r||'')+' '+(n||''));}
function isFlesh(u){if(!u)return false;if(u.isPuppeteer)return u.puppetMode==='body';return !/不死|骷髅|骸骨|巫妖|死灵|冥裔|食尸鬼|怨灵|幽魂|史莱姆|炼金傀儡|魔导偶|人偶|魔像|泰坦|火灵|元素|巨像|梦魇/.test((u.race||'')+' '+(u.name||''));}
function isHighSlime(u){return !!(u&&u.lv>=30&&/史莱姆/.test((u.race||'')+' '+(u.name||'')));}
function isHighGhoul(u){return !!(u&&u.lv>=25&&/食尸鬼/.test((u.race||'')+' '+(u.name||'')));}
function isElemOrFire(a,sk){if(a.oilHoly||a.oilSilver)return true;if(isWitcher(a)&&a.witcherBlade==='silver'&&!a.dragonForm&&!a.wUnworn&&a.wDur>0)return true;if(sk&&(/魔法|大魔法|咒术|神术|圣技|法印/.test(sk.type)||/火|炎|焰|灼|熔|爆|雷|电|冰|霜|冻|光|圣|暗|星|酸|元素|龙息|冰息|震荡息|银刃|银弹|银辉|炽昼|激光|水炮|潮汐|伊格尼|亚登|阿尔德|亚克席|剑印|双印|秘印|五印/.test(sk.name)))return true;return !a.dragonForm&&!a.wUnworn&&a.wDur>0&&/烈焰|灼炎|熔岩|赤焰|龙炎|焰纹|炎龙|红莲|猎血秘银|银弹|猎魔银剑|湖女/.test(String(a.weapon||''));}
function isAntiRegen(a,sk){if(isHoly(a.job)||a.oilHoly||a.oilSilver||isSilverWeapon(a.weapon)||(isWitcher(a)&&a.witcherBlade==='silver'))return true;if(sk&&(/神术|圣技|法印/.test(sk.type)||/圣|光|火|炎|焰|灼|熔|烈阳|红莲|龙息|银刃|银弹|银辉|炽昼|断蝠|伊格尼|亚登/.test(sk.name)))return true;return !a.dragonForm&&/烈焰|灼炎|熔岩|赤焰|龙炎|焰纹|炎龙|红莲|破魔|圣祝|圣裁|圣光|安息圣剑|圣辉|驱魔|银辉蚀血|炽昼封蝠/.test(String(a.weapon||''));}
var KNOWN_JOBS=['曜角太古真魔','曜角真魔','圣·龙之子','龙之子','圣·龙骑士','圣·战士','圣·游侠','圣·刺客','圣·法师','圣·咒术师','圣·祭司','猎魔人','龙骑士','战士','游侠','刺客','法师','咒术师','祭司','未认证','亚龙血脉','魔兽','野兽'];
function splitRaceJob(str,defJob){var s=String(str||'').trim();if(!s)return{race:'未知',job:defJob||'战士'};for(var i=0;i<KNOWN_JOBS.length;i++){var jb=KNOWN_JOBS[i],re=new RegExp('^(.*?)\\s*·\\s*'+jb.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?:\\s*[（(][^）)]*[）)])?$');var m=s.match(re);if(m){var bm2=s.match(/[（(]([^）)]+)[）)]$/);return{race:m[1].trim()||'未知',job:bm2?(jb+'（'+bm2[1].trim()+'）'):jb};}}var idx=s.lastIndexOf('·');if(idx!==-1){var r=s.slice(0,idx).trim(),j=s.slice(idx+1).replace(/[（(][^）)]*[）)]/g,'').trim();if(VIT[j])return{race:r||'未知',job:j};}return{race:s,job:defJob||'战士'};}
function isFireAtk(a,sk){var sn=sk?sk.name:'',ws=a.dragonForm?'':String(a.weapon||'');if(sn&&/火|炎|焰|灼|熔|烈阳|红莲|龙息|爆裂|伊格尼/.test(sn)&&!/霜焰|冰|寒|霜|暗雷|雪/.test(sn))return true;return /烈焰|焰脉|灼炎|熔岩|赤焰|龙炎|焰纹|炎龙|红莲/.test(ws);}
function isIceAtk(a,sk){var sn=sk?sk.name:'',ws=a.dragonForm?'':String(a.weapon||'');if(sn&&/冰|霜|冻|寒|雪雾|绝对零度|永冻/.test(sn)&&!/霜焰/.test(sn))return true;return /极寒|寒霜|冰霜|霜冻|凛冬|冰晶|寒铁/.test(ws);}
function isIceTarget(tn){return /冰元素|极地冰霜|雪怪|冰狼|雪熊|白龙|冰晶|史莱姆|花灵|阿尔劳涅/.test(tn);}
function isFireTarget(tn){return /火灵|熔岩|赤焰|红龙|熔砂|烈焰/.test(tn);}
function getEnch(a,t,sk){
var wAct=(!a.dragonForm&&!a.wUnworn&&a.wDur>0)?String(a.weapon||''):'',ws=wAct+(sk&&sk.type==='武器'?' '+sk.name:''),tn=(t.race||'')+' '+(t.name||''),m=1,tg=[],dual=isDualDragon(tn);
if(!dual&&isFireAtk(a,sk)&&isIceTarget(tn)){m*=1.3;tg.push('🔥烈焰+30%');}
else if(!dual&&isIceAtk(a,sk)&&isFireTarget(tn)){m*=1.3;tg.push('❄️极寒+30%');}
if(/破魔|圣祝|圣裁|圣光|安息圣剑|圣辉|驱魔/.test(ws)&&isDark(t.race,t.name)&&!isInfernoRace(t.race,t.job)){m*=1.3;tg.push('✨破魔+30%');}
if(/银辉蚀血/.test(ws)&&isNightCreature(t.race,t.name)){m*=1.25;tg.push('⚔️蚀血铭文+25%');}
if(/炽昼封蝠|炽昼锁蝠/.test(ws)&&isVampire(t.race,t.name)){m*=1.15;tg.push('☀️炽昼破蝠+15%');}
var isW=isWitcher(a),isMagSk=!!(sk&&/魔法|大魔法|咒术|神术|圣技|法印/.test(sk.type));
if(isW&&wAct&&!isMagSk){
var isSilT=isWitcherSilverTarget(t);
if(a.witcherBlade==='silver'){
if(isSilT){m*=1.35;tg.push('🥈猎魔银剑+35%');}
else{m*=0.80;tg.push('⚠️银刃斩凡-20%');}
}else{
if(!isSilT){m*=1.18;tg.push('⚔️猎魔钢剑+18%');}
else{m*=0.75;tg.push('⚠️钢刃斩魔-25%');}
}
}else{
if(wAct&&isSilverWeapon(wAct)){
if(isNightCreature(t.race,t.name)){m*=1.4;tg.push('🥈猎血秘银+40%');}
else if(!isMagSk){m*=0.75;tg.push('⚠️秘银刃软-25%');}
}
if(a.isHunter&&isNightCreature(t.race,t.name)){m*=1.3;tg.push('🗡️血猎+30%');}
}
return{m:m,tag:tg.join('·')};
}
function parseSkill(sk){
var s=String(sk||'').replace(/^\*+|\*+$/g,'').trim(),mt=s.match(/【([^】]+)】/),tp=mt?mt[1]:'通用';
var mm=s.match(/[（(\[【][^）)\]】]*?(\d+)\s*(?:MP|魔力|蓝)[^）)\]】]*?[）)\]】]/i)||s.match(/(\d+)\s*(?:MP|魔力)/i);
var bt=mm?mm[0]:'',sc=/群|全体|范围|aoe/i.test(bt)?'群':(/单/i.test(bt)?'单':'');
var nm=s.replace(/^[\s*•·\-]*【[^】]+】/,'').replace(/[（(\[【][^）)\]】]*(?:MP|魔力|蓝|熟练|使用\d+次|初学|娴熟|精通|化境|极意)[^）)\]】]*[）)\]】]/gi,'').replace(/\s*\d+\s*(?:MP|魔力|蓝)\s*/gi,'').trim()||s;
var mp=mm?parseInt(mm[1],10):(typeof KMP[nm]==='number'?KMP[nm]:(/奥义|大魔法|终焉/.test(tp)?60:/圣技|龙息/.test(tp)?18:/战技|龙技|魔法|咒术|神术|武器|防具|魔皇技|狱血技/.test(tp)?12:/通用/.test(tp)?6:3));
var isSanct=(nm==='晨曦圣辉结界'),isU=/魔力感知|疾步闪避|暗影潜行|影幕隐匿|星辉增幅|疾风护身架势|迅影步法|猫步疾影|猎犬破绽嗅探|瞬跃脱身|矿道陷阱布置|夜视侦察|法典回流|妙手空空/.test(nm);
var isH=isSanct||/治愈|圣愈|急救|泉涌|微光|安神咒|甘露|甘霖|暖愈|复苏|治疗|净化|净毒|清毒|回春|滋养|圣光愈|圣泉咏叹|霜华愈|赤菌圣露|永夜绽|虚伪祈愈/.test(nm);
var isS=!isU&&!/反击剑|撞击/.test(nm)&&(isSanct||/护盾|护盾墙|圣壁|盾天幕|焦盾震|缓冲盾|护壁|覆甲壁|御壁|镜花盾|灵盾|壁垒|守护|庇护|偏折|架势|结界|力场|护体环|驱影环|霸体战吼|林风障|圆阵|铁壁阵|奥术盾|穹顶盾|星穹圣域阵|千炉赤铁壁|永夜绽/.test(nm));
var forceS=(nm==='暖流守护结界'||nm==='神圣锁链封印'||nm==='震荡破防击'||nm==='星陨突刺'||nm==='炽昼驱影环'||/^(?:弑龙星陨贯心[枪破]|白荆棘圣陨灭龙[枪破])$/.test(nm)||tp==='防具'||tp==='马铠');
var isA=sc==='群'?true:(sc==='单'||forceS?false:(tp==='龙息'||isSanct||/横扫|风暴|箭雨|爆裂|陨|天坠|天罚|终焉|终曲|狂潮|盛宴|雷狱|轰击|连舞|雪雾|灭世|烈阳爆|炎龙|龙息|震荡息|裂天斩|审判斩|震荡波|圣铃震荡|大圣愈|大治愈|结界|漩涡|雷霆锁链|星辉雷链|雷链|迷梦|咏叹|圣咏|治愈曲|毒雾|洪流|齐射|雷暴|溶解爆|水龙卷|震地劈|霸权领域|疾风[枪破]|蜃火舞|怒涛斩|蚀月斩|裂月劈|乱舞|狂哮|圆阵|迷雾|九尾狐火|焚天|冰封阵|永冻|震地击|重劈|踏阵|重锤震|锻魂锤|征伐令|吞天|天灾|狂戮|巨棒扫|暴怒|崩碎|晶爆|崩塌|哀嚎|绞域|毒网|花雾|盛放|领域|喷发|超新星|永寂|亚龙冲锋|吐息|灭世息|天罚息|苍穹破|旧约终焉|咆哮|滋养|铁壁阵|反击剑|长枪舞|共鸣合击|围猎矢|炮轰击|灭杀阵|火雨|碎裂爆|奥术盾|穹顶盾|星环|圣域阵|尖刺牢笼|大庇护|天罚锤|狂风连突|裂穹破|崩雷狱|灭世炎|天倾破|锻灭破|镇魂域|荧孢雾|永夜绽|极乐魔域|障眼雾|齐射令|毒矢雨|剧毒沙暴|溺亡挽歌|骨海唤潮|篡魂冰狱|回旋剑舞|白狼连环旋斩|狮鹫双印共振|秘印超载爆破|五印归一|双剑五印|狂猎终幕|凛冬熊王碎岳斩/.test(nm)));
var isCtrl=/举盾撞击|禁锢|囚笼|缚魂|缚囚|缚兽|锁链封印|封言|定身|迷梦|魅惑|催眠|拭忆|麻痹|震荡破防|震荡息|震荡波|圣铃震荡|冻结|冰棺锁|律令枷锁|锁影|锁蝠|噩梦缠身|白骨牢笼|魔丝缠缚|荆棘缠绕|致幻花雾|沉默禁魔|律法终焉封|尖刺牢笼|碎岳绝击|贯星破|梦魇领域|幻狱终焉|噬魂锁|往生缚|镇魂域|荧孢雾|禁离锁链|麻痹毒针|极乐魔域|溺亡挽歌|篡魂冰狱|星渊空间扭曲|凛冬熊王碎岳斩/.test(nm);
var mu=(/^白荆棘圣陨灭龙[枪破]$/.test(nm)?4.8:(/^弑龙星陨贯心[枪破]$/.test(nm)?4.6:(mp>=80?4.6:mp>=65?4.4:mp>=55?4.05:mp>=39?3.55:mp>=31?3.15:mp>=26?2.85:mp>=21?2.55:mp>=16?2.25:mp>=12?1.9:mp>=8?1.65:mp>0?1.25:1)));
var isBurn=/炽焰龙息|爆炎|红莲|炼狱|烈焰龙息|真红龙息|深渊黑焰|雷炎超载|残霜余烬|霜焰融爆|熔岩震荡|元素火球|火雨|灼爪|熔金烈阳爆|晨曦金炎|晨曦霜焰天坠|灭世熔雷天罚|灭世魔龙天灾|赤曜焚甲斩|太古曜角灭世炎|赤曜焚冠天倾破|熔金余烬斩|天炉星陨锻灭破|狼牙剑印斩|狮鹫双印共振|秘印超载爆破|五印归一|双剑五印/.test(nm)&&!/极夜/.test(nm);
var isFrost=/寒霜|冰息|冻僵|永冻|绝对零度|冰棺|霜晶|冰晶|雪雾|极寒|霜冻|残霜|霜焰|极夜|暗冰|莓霜/.test(nm);
var isStrongFreeze=/冻僵|永冻|绝对零度|冰棺|冰封|莓霜|极夜超导/.test(nm);
var isBurnDet=/爆炎俯冲/.test(nm),isOverload=/雷炎超载|熔雷|熔穹雷/.test(nm),isSupercond=/极夜超导|极夜永冻/.test(nm),isSelfMelt=/霜焰融爆|残霜余烬|晨曦霜焰天坠/.test(nm);
return{raw:s,name:nm,type:tp,mp:mp,isSanct:isSanct,isUtil:isU,isHeal:isH,isShield:isS,isCtrl:isCtrl||isOverload,selfOnly:(tp==='防具'),isAoe:isA,isDrain:/血契汲取|汲血|吸血|猩红血爪|猩红蚀心|惑心盛宴|深渊噬血|血契噬魂锁/.test(nm),isThorn:/英灵圣盾|荆棘|反震|反甲|不动铁壁阵|不动圣壁|熔炉焦盾震|白百合绝对结界|千炉赤铁壁|龙翼回旋御壁|圣焰龙翼御壁/.test(nm),isBleed:/断筋背刺|鹰眼狙击|追风穿心|瞬影封喉|喉斩|双弦穿云连矢|圣裁影袭|撕裂咬击|贯风星坠|撕裂爪|深渊原质裂爪|流血|割裂|血刃|回旋剑舞|猫影瞬步连刃|绯猫影刃终舞/.test(nm),isShieldBash:/举盾猛击|举盾撞击/.test(nm),isDetonate:/千毒引爆/.test(nm),isShatter:/霜晶碎裂/.test(nm),isDouble:/燕返双连|影袭连斩|双刃绝命|三尾燃烬撕咬|刻耳柏洛斯焚门狩|猫影瞬步连刃|凯尔莫罕终焉双斩/.test(nm),isHighCrit:/燕返双连|贯风星坠|星辉贯云|瞬影封喉|无光终幕|影袭连斩|双刃绝命|绯刃千影|猫影瞬步连刃|绯猫影刃终舞|凯尔莫罕终焉双斩|白狼连环旋斩/.test(nm),isBurn:isBurn,isFrost:isFrost,isStrongFreeze:isStrongFreeze,isBurnDet:isBurnDet,isOverload:isOverload,isSupercond:isSupercond,isSelfMelt:isSelfMelt,mult:mu};
}
function isPsnSkill(sk){return !!(sk&&/尸毒|毒雾|毒影|麻痹丝|淬毒|枯萎|凋零|灾疫|蚀魂腐骨|沙蝎毒|毒牙|毒箭|剧毒|毒网/.test(sk.name));}

function splitAccItems(str){
var res=[],cur='',dep=0,s=String(str||'');
for(var i=0;i<s.length;i++){
var ch=s[i];
if(ch==='（'||ch==='(')dep++;
else if((ch==='）'||ch===')')&&dep>0)dep--;
if(dep===0&&(ch==='·'||ch==='•'||ch===';'||ch==='；'||((ch==='、'||ch===','||ch==='，')&&s.slice(i+1).trim().charAt(0)==='【'))){
if(cur.trim())res.push(cur.trim());cur='';continue;
}
cur+=ch;
}
if(cur.trim())res.push(cur.trim());
return res;
}
function parseAccessories(raw){
var b={raw:String(raw||'').trim(),hpB:0,physB:0,magB:0,allB:0,vsNight:0,vsDark:0,critR:0,critDmg:0,ctrlB:0,evade:0,shieldB:0,healIn:0,psnRes:0,mpReg:0,mpCut:0,pen:0,critDef:0,drainB:0,goldB:0,sunHalf:false,deathSave:false,critMp:false,forbidRecoil:false,vow:false,tags:[]};
if(!b.raw||/^(无|空)$/.test(b.raw))return b;
var parts=splitAccItems(b.raw);
var usedSlots={};
parts.slice(0,2).forEach(function(item){
var cleanNm=item.replace(/[（(][^）)]*[）)]/g,'').trim();
var sl=/脚|踝/.test(cleanNm)?'ank':/耳/.test(cleanNm)?'ear':/戒|指环/.test(cleanNm)?'ring':/冠|簪/.test(cleanNm)?'head':/胸针|手镯|手环|战环/.test(cleanNm)?'pin':/链|坠|护符|吊坠/.test(cleanNm)?'neck':'other';
if(sl!=='other'&&usedSlots[sl])return;
usedSlots[sl]=1;
if(/粗铜护戒/.test(cleanNm)){b.hpB+=0.03;b.tags.push('粗铜戒生命+3%');}
if(/赤铜战戒|战戒/.test(cleanNm)){b.physB+=0.06;b.tags.push('战戒物+6%');}
if(/银叶护符|圣泉/.test(cleanNm)){b.healIn+=0.10;b.tags.push('受疗+10%');}
if(/苍风银铃脚链/.test(cleanNm)){b.evade+=0.08;b.tags.push('苍风闪+8%');}
else if(/影步脚链/.test(cleanNm)){b.evade+=0.06;b.tags.push('影步闪+6%');}
else if(/风铃脚链|脚链/.test(cleanNm)){b.evade+=0.03;b.tags.push('风铃闪+3%');}
if(/猎血/.test(cleanNm)){b.vsNight+=0.08;b.tags.push('猎血坠+8%');}
if(/白百合银链|白百合纹章胸针/.test(cleanNm)){b.shieldB+=0.08;b.tags.push('白百合盾+8%');}
if(/浅金怀表胸针/.test(cleanNm)){b.mpReg+=0.04;b.healIn+=0.06;b.tags.push('怀表回蓝4%·疗6%');}
if(/青铜律法徽戒/.test(cleanNm)){b.physB+=0.03;b.ctrlB+=0.04;b.tags.push('律法物+3%·控+4%');}
if(/黄铜算盘吊坠/.test(cleanNm)){b.goldB+=0.08;b.tags.push('算盘搜刮+8%');}
if(/血月红玉/.test(cleanNm)){b.drainB+=0.08;b.tags.push('血月吸+8%');}
if(/星轨魔导耳/.test(cleanNm)){b.mpCut+=0.10;b.tags.push('星轨省蓝-10%');}
if(/白木祈祷/.test(cleanNm)){b.mpReg+=0.05;b.tags.push('祈祷回蓝+5%');}
if(/霜狼牙/.test(cleanNm)){b.critR+=0.08;b.tags.push('霜狼暴+8%');}
if(/星辉秘银戒/.test(cleanNm)){b.allB+=0.06;b.tags.push('秘银全+6%');}
if(/星液琉璃/.test(cleanNm)){b.mpReg+=0.04;b.evade+=0.05;b.tags.push('星液坠回蓝4%·闪5%');}
if(/星轨引坠/.test(cleanNm)){b.mpReg+=0.04;b.evade+=0.05;b.tags.push('星轨坠回蓝4%·闪5%');}
if(/云绒风铃/.test(cleanNm)){b.healIn+=0.08;b.evade+=0.04;b.tags.push('云绒耳疗+8%·闪4%');}
if(/龙心秘银王冠|龙心/.test(cleanNm)){b.allB+=0.12;b.tags.push('龙心全+12%');}
if(/深海星泪/.test(cleanNm)){b.shieldB+=0.15;b.tags.push('星泪盾+15%');}
if(/白荆棘圣誓/.test(cleanNm)){b.vsDark+=0.15;b.tags.push('圣誓破魔+15%');}
if(/暗月黑曜/.test(cleanNm)){b.pen+=0.12;b.critR+=0.06;b.tags.push('暗月穿12%/暴6%');}
if(/翡翠星叶/.test(cleanNm)){b.magB+=0.12;b.healIn+=0.10;b.tags.push('翡翠法+12%/疗+10%');}
if(/狮心圣辉/.test(cleanNm)){b.allB+=0.12;b.shieldB+=0.12;b.tags.push('狮心全+12%/盾+12%');}
if(/星穹母仪/.test(cleanNm)){b.allB+=0.12;b.shieldB+=0.12;b.tags.push('星穹全+12%/盾+12%');}
if(/太古星穹/.test(cleanNm)){b.deathSave=true;b.critMp=true;b.tags.push('✨星穹免死·暴回蓝');}
if(/猩红噬魂|【禁忌】/.test(cleanNm)){b.critDmg+=0.30;b.forbidRecoil=true;b.tags.push('禁忌暴伤+30%');}
if(/定情|誓约/.test(item)){b.vow=true;}
var maxG=/脚链|脚环/.test(cleanNm)?0:(item.indexOf('【史诗】')!==-1?3:item.indexOf('【魔导】')!==-1?2:/【(?:精铸|禁忌)】/.test(item)?1:0);
var gMatch=item.match(/镶[：:]([^）)｜|]+)/);
if(gMatch&&maxG>0){
var rawG=gMatch[1].replace(/[·、,，/+]?\s*(?:来源|出处|赠主|刻名|备注)[：:][\s\S]*$/,'');
var gems=rawG.split(/[·、,，/+]/).map(function(x){return x.trim();}).filter(function(x){return x&&!/^(?:来源|出处|赠主|刻名|备注)[：:]/.test(x);}).slice(0,maxG);
gems.forEach(function(gm){
var hi=/高纯|极品|完美/.test(gm);
if(/红宝石/.test(gm)){b.physB+=(hi?0.12:0.08);b.tags.push('🔴'+(hi?'高纯':'')+'红宝+'+(hi?12:8)+'%');}
else if(/蓝宝石/.test(gm)){b.magB+=(hi?0.12:0.08);b.mpReg+=(hi?0.04:0.03);b.tags.push('🔵'+(hi?'高纯':'')+'蓝宝+'+(hi?12:8)+'%·回蓝'+(hi?4:3)+'%');}
else if(/绿宝石/.test(gm)){b.healIn+=(hi?0.22:0.15);b.psnRes=Math.min(0.85,b.psnRes+(hi?0.70:0.50));b.tags.push('🟢'+(hi?'高纯':'')+'绿宝疗+'+(hi?22:15)+'%');}
else if(/紫水晶/.test(gm)){b.critR+=(hi?0.09:0.06);b.ctrlB+=(hi?0.15:0.10);b.tags.push('🟣'+(hi?'高纯':'')+'紫晶暴+'+(hi?9:6)+'%');}
else if(/黄玉|琥珀/.test(gm)){b.evade+=(hi?0.09:0.06);b.goldB+=(hi?0.22:0.15);b.tags.push('🟡'+(hi?'高纯':'')+'黄玉闪+'+(hi?9:6)+'%');}
else if(/月长石/.test(gm)){b.shieldB+=0.12;b.sunHalf=true;b.tags.push('🌙月长石盾+12%');}
else if(/黑曜石/.test(gm)){b.pen+=0.10;b.critDef=Math.min(0.4,b.critDef+0.20);b.tags.push('⚫黑曜穿10%/抗暴蓄20%');}
else if(/星辉钻/.test(gm)){b.allB+=(hi?0.14:0.10);b.deathSave=true;b.tags.push('✨'+(hi?'高纯':'')+'星辉钻全+'+(hi?14:10)+'%·免死');}
});
}
});
return b;
}
var BT_RACE_SYN=[
{re:/绯铃角魔/,m:{'法师':{magB:0.08,ctrlB:0.06,tag:'绯铃角魔法+8%/控+6%'},'游侠':{physB:0.06,evade:0.06,tag:'绯铃远+6%/闪+6%'},'咒术师':{ctrlB:0.08,mpCut:0.06,tag:'绯铃铃咒控+8%/省蓝6%'}}},
{re:/极北雪兔|雪兔裔/,m:{'祭司':{healB:0.08,shieldB:0.08,mpCut:0.06,tag:'雪兔疗盾+8%/省蓝6%'},'游侠':{evade:0.07,critR:0.05,tag:'雪兔闪+7%/暴+5%'},'法师':{magB:0.08,tag:'雪兔冰法+8%'}}},
{re:/森林妖精/,m:{'祭司':{healB:0.09,mpCut:0.06,tag:'森精疗+9%/省蓝6%'},'法师':{magB:0.08,mpCut:0.06,tag:'森精法+8%/省蓝6%'},'游侠':{evade:0.07,physB:0.05,tag:'森精闪+7%/远+5%'}}},
{re:/羽蛇裔/,m:{'法师':{magB:0.08,mpCut:0.06,tag:'羽蛇星法+8%/省蓝6%'},'游侠':{physB:0.07,evade:0.06,tag:'羽蛇空战远+7%/闪+6%'},'祭司':{healB:0.08,shieldB:0.08,tag:'羽蛇星辉疗盾+8%'}}},
{re:/月光蛾裔/,m:{'咒术师':{magB:0.07,ctrlB:0.08,tag:'月蛾幻香控+8%/咒+7%'},'刺客':{evade:0.07,critR:0.06,tag:'月蛾夜闪+7%/暴+6%'},'法师':{magB:0.07,mpCut:0.06,tag:'月蛾月法+7%/省蓝6%'}}},
{re:/白玉石像鬼/,m:{'战士':{physB:0.08,dmgRed:0.05,tag:'石像鬼物+8%/减5%'},'游侠':{physB:0.06,pen:0.06,tag:'石像鬼俯冲+6%/穿+6%'},'龙骑士':{physB:0.07,dmgRed:0.04,tag:'石像鬼翼冲+7%/韧+4%'}}},
{re:/琉璃水母/,m:{'祭司':{healB:0.09,shieldB:0.09,mpCut:0.06,tag:'水母疗盾+9%/省蓝6%'},'法师':{magB:0.08,mpCut:0.06,tag:'水母水雷法+8%/省蓝6%'},'咒术师':{ctrlB:0.08,tag:'水母麻痹控+8%'}}},
{re:/秘银发条偶/,m:{'法师':{magB:0.08,mpCut:0.08,tag:'发条偶星法+8%/省蓝8%'},'战士':{shieldB:0.07,dmgRed:0.05,tag:'发条偶盾+7%/减5%'},'游侠':{physB:0.07,critR:0.05,tag:'发条偶连射+7%/暴+5%'}}},
{re:/傀儡术士|纯血人族|人族·圣职者|^人族$/,m:{'战士':{physB:0.05,tag:'人族战士+5%'},'游侠':{critR:0.05,tag:'人族游侠暴+5%'},'刺客':{evade:0.05,tag:'人族刺客闪+5%'},'法师':{magB:0.05,tag:'人族法师+5%'},'咒术师':{ctrlB:0.06,tag:'人族咒术控+6%'},'祭司':{healB:0.06,shieldB:0.06,tag:'人族祭司疗盾+6%'},'龙骑士':{allB:0.05,tag:'人族龙骑+5%'}}},
{re:/猫裔/,m:{'刺客':{critR:0.06,physB:0.05,tag:'猫裔刺客暴+6%/物+5%'},'游侠':{evade:0.06,physB:0.05,tag:'猫裔游侠闪+6%/物+5%'}}},
{re:/犬裔/,m:{'战士':{physB:0.07,dmgRed:0.03,tag:'犬裔战士物+7%/减3%'},'游侠':{physB:0.06,evade:0.04,tag:'犬裔游侠物+6%/闪+4%'}}},
{re:/兔裔/,m:{'游侠':{evade:0.07,critR:0.04,tag:'兔裔游侠闪+7%/暴+4%'},'祭司':{healB:0.08,evade:0.04,tag:'兔裔祭司疗+8%/闪+4%'}}},
{re:/赤狐/,m:{'法师':{magB:0.08,tag:'赤狐法师+8%'},'咒术师':{magB:0.06,ctrlB:0.06,tag:'赤狐咒术+6%/控+6%'},'游侠':{critR:0.05,evade:0.05,tag:'赤狐游侠暴闪+5%'}}},
{re:/雪狐/,m:{'法师':{magB:0.08,tag:'雪狐法师+8%'},'祭司':{healB:0.08,shieldB:0.08,mpCut:0.06,tag:'雪狐祭司疗盾+8%/省蓝6%'}}},
{re:/鹿裔/,m:{'游侠':{evade:0.06,physB:0.06,tag:'鹿裔游侠闪物+6%'},'祭司':{healB:0.08,shieldB:0.08,tag:'鹿裔祭司疗盾+8%'},'法师':{magB:0.06,mpCut:0.06,tag:'鹿裔法师+6%/省蓝6%'}}},
{re:/战兽人|熊裔|狮裔|蛮牛/,m:{'战士':{physB:0.08,shieldB:0.04,tag:'战兽人战士物+8%/韧+4%'},'龙骑士':{physB:0.07,tag:'战兽人龙骑物+7%'}}},
{re:/矮人/,m:{'战士':{physB:0.08,dmgRed:0.03,tag:'矮人战士物+8%/减3%'}}},
{re:/人马/,m:{'战士':{physB:0.08,critR:0.04,tag:'人马战士物+8%/暴+4%'},'游侠':{physB:0.07,evade:0.06,tag:'人马游侠物+7%/闪+6%'},'祭司':{healB:0.07,shieldB:0.07,tag:'人马祭司疗盾+7%'}}},
{re:/暗精灵/,m:{'刺客':{critR:0.06,physB:0.07,tag:'暗精灵刺客暴+6%/物+7%'},'咒术师':{magB:0.08,ctrlB:0.06,tag:'暗精灵咒术+8%/控+6%'},'法师':{magB:0.07,tag:'暗精灵法师+7%'},'战士':{critR:0.05,evade:0.05,tag:'暗精灵战士暴闪+5%'}}},
{re:/精灵/,m:{'游侠':{critR:0.06,physB:0.07,tag:'森精灵游侠暴+6%/物+7%'},'法师':{magB:0.07,mpCut:0.08,tag:'森精灵法师+7%/省蓝8%'},'祭司':{healB:0.08,shieldB:0.08,tag:'森精灵祭司疗盾+8%'}}},
{re:/人鱼/,m:{'法师':{magB:0.08,mpCut:0.06,tag:'人鱼法师+8%/省蓝6%'},'祭司':{healB:0.08,shieldB:0.08,mpCut:0.06,tag:'人鱼祭司疗盾+8%/省蓝6%'},'咒术师':{ctrlB:0.08,tag:'人鱼咒术控+8%'}}},
{re:/羽翼|哈比/,m:{'游侠':{physB:0.07,evade:0.06,tag:'哈比游侠物+7%/闪+6%'},'刺客':{evade:0.07,critR:0.05,tag:'哈比刺客闪+7%/暴+5%'},'法师':{magB:0.06,evade:0.05,tag:'哈比法师+6%/闪+5%'}}},
{re:/极夜冰雷|冰雷双脉/,m:{'亚龙血脉':{allB:0.09,ctrlB:0.12,tag:'极夜冰雷双抗40%·+9%'},'法师':{magB:0.09,ctrlB:0.10,tag:'冰雷双脉法+9%·冻僵'},'咒术师':{magB:0.09,ctrlB:0.08,tag:'冰雷双脉咒+9%'},'刺客':{critR:0.07,evade:0.06,tag:'冰雷双脉暴闪'}}},
{re:/雷炎熔穹|雷炎双脉/,m:{'亚龙血脉':{allB:0.09,pen:0.10,tag:'雷炎双抗40%·超载'},'战士':{physB:0.09,pen:0.06,tag:'雷炎双脉战+9%/穿6%'},'法师':{magB:0.09,pen:0.06,tag:'雷炎双脉法+9%'},'咒术师':{magB:0.08,pen:0.06,tag:'雷炎双脉咒+8%'}}},
{re:/辉金霜焰|霜烬|红白/,m:{'亚龙血脉':{allB:0.09,healB:0.08,tag:'霜焰双抗40%·融化'},'战士':{physB:0.09,tag:'霜焰双脉战+9%'},'法师':{magB:0.09,tag:'霜焰双脉法+9%'},'祭司':{healB:0.09,shieldB:0.09,mpCut:0.06,tag:'霜焰双脉疗盾+9%'}}},
{re:/堕落魔龙/,m:{'战士':{physB:0.09,pen:0.06,tag:'魔龙战士物+9%/穿6%'},'法师':{magB:0.09,tag:'魔龙法师暗火+9%'},'咒术师':{magB:0.09,tag:'魔龙咒术+9%'}}},
{re:/亚龙|飞龙|地行龙/,m:{'亚龙血脉':{allB:0.08,dmgRed:0.03,pen:0.05,tag:'亚龙血脉爪息+8%/鳞+3%'}}},
{re:/红龙/,m:{'战士':{physB:0.08,tag:'红龙战士物火+8%'},'法师':{magB:0.08,tag:'红龙法师火法+8%'},'龙骑士':{allB:0.07,tag:'红龙龙骑+7%'}}},
{re:/白龙|银龙/,m:{'法师':{magB:0.08,tag:'白龙法师冰法+8%'},'祭司':{healB:0.08,shieldB:0.05,tag:'白龙祭司疗+8%/盾+5%'}}},
{re:/黑龙/,m:{'战士':{physB:0.08,pen:0.05,tag:'黑龙战士物+8%/穿5%'},'法师':{magB:0.08,tag:'黑龙法师雷法+8%'},'咒术师':{magB:0.07,pen:0.05,tag:'黑龙咒术+7%/穿5%'}}},
{re:/上位魔裔|永夜魔王/,m:{'法师':{magB:0.08,mpCut:0.06,tag:'魔裔法师+8%/省蓝6%'},'咒术师':{magB:0.08,tag:'魔裔咒术+8%'},'战士':{physB:0.07,tag:'魔裔战士魔剑+7%'}}},
{re:/魅魔/,m:{'咒术师':{magB:0.07,ctrlB:0.08,tag:'魅魔咒术+7%/控+8%'},'刺客':{evade:0.06,critR:0.06,tag:'魅魔刺客闪暴+6%'}}},
{re:/血族|吸血鬼|血奴/,m:{'刺客':{critR:0.06,physB:0.07,tag:'血族刺客暴+6%/物+7%'},'咒术师':{magB:0.08,mpCut:0.06,tag:'血族咒术+8%/省蓝6%'},'战士':{physB:0.06,evade:0.05,tag:'血族战士物+6%/闪+5%'}}},
{re:/魔狼/,m:{'战士':{physB:0.08,critR:0.04,tag:'魔狼战士物+8%/暴+4%'},'游侠':{physB:0.06,evade:0.05,tag:'魔狼游侠物+6%/闪+5%'}}},
{re:/哥布林/,m:{'刺客':{critR:0.06,evade:0.05,tag:'哥布林刺客暴+6%/闪+5%'},'游侠':{physB:0.06,evade:0.05,tag:'哥布林游侠物+6%/闪+5%'},'咒术师':{magB:0.05,tag:'哥布林咒术+5%'}}},
{re:/史莱姆/,m:{'法师':{magB:0.07,mpCut:0.06,tag:'史莱姆法师+7%/省蓝6%'},'战士':{dmgRed:0.04,shieldB:0.06,tag:'史莱姆战士减4%/盾+6%'}}},
{re:/不死|骸骨|巫妖|冥裔/,m:{'咒术师':{magB:0.08,mpCut:0.06,tag:'不死咒术+8%/省蓝6%'},'法师':{magB:0.08,tag:'不死法师+8%'},'战士':{physB:0.06,dmgRed:0.03,tag:'不死战士物+6%/减3%'}}},
{re:/蛇尾|拉弥亚/,m:{'咒术师':{magB:0.07,ctrlB:0.07,tag:'蛇尾咒术+7%/控+7%'},'战士':{physB:0.07,critR:0.04,tag:'蛇尾战士物+7%/暴+4%'}}},
{re:/蛛网|阿剌克涅/,m:{'刺客':{critR:0.06,evade:0.06,tag:'蛛网刺客暴闪+6%'},'咒术师':{magB:0.07,ctrlB:0.07,tag:'蛛网咒术+7%/控+7%'}}},
{re:/豺狼人/,m:{'战士':{physB:0.07,critR:0.05,tag:'豺狼战士物+7%/暴+5%'},'游侠':{physB:0.06,evade:0.04,tag:'豺狼游侠物+6%/闪+4%'}}},
{re:/食人魔/,m:{'战士':{physB:0.09,pen:0.05,tag:'食人魔战士物+9%/穿5%'}}},
{re:/狗头人/,m:{'游侠':{physB:0.06,critR:0.05,tag:'狗头人游侠物+6%/暴+5%'},'刺客':{evade:0.06,tag:'狗头人刺客闪+6%'}}},
{re:/食尸鬼/,m:{'刺客':{critR:0.07,physB:0.06,tag:'食尸鬼刺客暴+7%/物+6%'},'咒术师':{magB:0.07,tag:'食尸鬼咒术+7%'}}},
{re:/怨灵|幽魂/,m:{'咒术师':{magB:0.08,evade:0.06,tag:'怨灵咒术+8%/闪+6%'},'法师':{magB:0.07,evade:0.05,tag:'怨灵法师+7%/闪+5%'}}},
{re:/梦魇/,m:{'咒术师':{magB:0.08,ctrlB:0.08,tag:'梦魇咒术+8%/控+8%'},'刺客':{evade:0.07,critR:0.05,tag:'梦魇刺客闪+7%/暴+5%'}}},
{re:/花灵/,m:{'祭司':{healB:0.09,shieldB:0.09,mpCut:0.06,tag:'花灵祭司疗盾+9%/省蓝6%'},'法师':{magB:0.07,mpCut:0.06,tag:'花灵法师+7%/省蓝6%'},'咒术师':{ctrlB:0.07,tag:'花灵咒术控+7%'}}},
{re:/人偶/,m:{'法师':{magB:0.07,mpCut:0.08,tag:'人偶法师+7%/省蓝8%'},'战士':{shieldB:0.07,dmgRed:0.04,tag:'人偶战士盾+7%/减4%'}}},
{re:/火灵/,m:{'法师':{magB:0.09,tag:'火灵法师+9%'},'咒术师':{magB:0.07,tag:'火灵咒术+7%'}}},
{re:/冰元素/,m:{'法师':{magB:0.09,mpCut:0.06,tag:'冰元素法师+9%/省蓝6%'},'祭司':{healB:0.08,shieldB:0.08,tag:'冰元素疗盾+8%'}}},
{re:/海怪|巨章|利维坦|克拉肯/,m:{'战士':{physB:0.08,dmgRed:0.04,tag:'海怪物伤+8%/减4%'},'法师':{magB:0.08,tag:'海怪水法+8%'}}},
{re:/星穹星裔|星裔|星民/,m:{'法师':{magB:0.08,mpCut:0.06,tag:'星裔法+8%/省蓝6%'},'游侠':{physB:0.07,evade:0.05,tag:'星裔远+7%/闪5%'},'祭司':{healB:0.08,shieldB:0.08,tag:'星裔疗盾+8%'}}},
{re:/浮绒云羊|云羊/,m:{'祭司':{healB:0.09,shieldB:0.09,tag:'云羊疗盾+9%'},'游侠':{evade:0.07,physB:0.05,tag:'云羊闪+7%/远5%'},'法师':{mpCut:0.06,shieldB:0.06,tag:'云羊省蓝6%/盾6%'}}},
{re:/魔兽|狮鹫|奇美拉|九头蛇/,m:{'战士':{physB:0.08,critR:0.04,tag:'魔兽物+8%/暴+4%'},'游侠':{physB:0.06,evade:0.05,tag:'魔兽远+6%/闪+5%'}}}
];
function getRaceJobSyn(race,job){
var z={physB:0,magB:0,allB:0,vsDark:0,critR:0,evade:0,ctrlB:0,healB:0,shieldB:0,mpCut:0,pen:0,dmgRed:0,tag:''};
var rc=String(race||'').replace(/[（(]原[：:][^）)]*[）)]/g,'').trim(),bjRaw=baseJob(job||''),bj=bjRaw.replace(/^圣·/,'');
if(isDragonChild(rc,job)){
if(bjRaw==='圣·龙之子'){
if(/辉金霜焰/.test(rc))return Object.assign({},z,{vsDark:0.08,evade:0.05,healB:0.06,shieldB:0.06,tag:'晨曦圣辉·破魔/圣伤+8%·疗盾+6%·闪+5%'});
if(/雷炎熔穹/.test(rc))return Object.assign({},z,{vsDark:0.08,pen:0.06,critR:0.04,tag:'圣裁熔雷·破魔/圣伤+8%·穿+6%·暴+4%'});
if(/极夜冰雷/.test(rc))return Object.assign({},z,{vsDark:0.08,evade:0.05,pen:0.05,tag:'圣星永冻·破魔/圣伤+8%·闪/穿+5%'});
if(/深渊魔龙/.test(rc))return Object.assign({},z,{vsDark:0.08,pen:0.06,tag:'圣渊双裁·破魔/圣伤+8%·穿+6%·吸5%'});
if(/炽焰红/.test(rc))return Object.assign({},z,{vsDark:0.10,tag:'圣焰神辉·破魔/圣伤+10%·燃烧'});
if(/霜雪白/.test(rc))return Object.assign({},z,{vsDark:0.06,healB:0.10,shieldB:0.10,tag:'圣洁霜辉·疗盾+10%·破魔+6%'});
if(/暗雷黑/.test(rc))return Object.assign({},z,{vsDark:0.06,pen:0.08,critR:0.06,tag:'圣裁天雷·穿+8%·暴/破魔+6%'});
return Object.assign({},z,{vsDark:0.08,tag:'圣龙之子·圣光破魔+8%'});
}
if(/辉金霜焰/.test(rc))return Object.assign({},z,{allB:0.05,evade:0.05,healB:0.05,shieldB:0.05,tag:'霜焰龙之子·全伤/闪/疗盾+5%'});
if(/雷炎熔穹/.test(rc))return Object.assign({},z,{allB:0.05,pen:0.05,critR:0.04,tag:'雷炎龙之子·全伤/穿+5%·暴+4%'});
if(/极夜冰雷/.test(rc))return Object.assign({},z,{evade:0.05,pen:0.05,critR:0.04,tag:'极夜龙之子·闪/穿+5%·暴+4%'});
if(/深渊魔龙/.test(rc))return Object.assign({},z,{allB:0.06,pen:0.06,tag:'深渊龙之子·伤/穿+6%·吸5%'});
if(/炽焰红/.test(rc))return Object.assign({},z,{allB:0.08,tag:'红龙之子·全伤+8%·燃烧'});
if(/霜雪白/.test(rc))return Object.assign({},z,{evade:0.08,healB:0.08,shieldB:0.08,tag:'白龙之子·闪/疗盾+8%'});
if(/暗雷黑/.test(rc))return Object.assign({},z,{pen:0.08,critR:0.06,tag:'黑龙之子·穿+8%·暴+6%'});
return Object.assign({},z,{allB:0.05,tag:'龙之子血脉+5%'});
}
if(isObsidianInfernal(rc,bj))return Object.assign({},z,{allB:0.10,pen:0.08,dmgRed:0.08,tag:'曜角太古真魔·全伤+10%/穿+8%/减8%/吸8%'});
if(/烬火贵裔|灰烬圣裔/.test(rc))return Object.assign({},z,{physB:0.10,dmgRed:0.06,tag:'烬火贵裔·重兵+10%/炎减30%/韧+6%'});
if(/冥灯烛裔|渡魂灯灵/.test(rc))return Object.assign({},z,{magB:0.10,ctrlB:0.08,tag:'冥灯烛裔·魔咒+10%/控+8%/魂抗25%'});
if(/夜光菌灵|绯伞菌灵|炭灰菌灵/.test(rc))return Object.assign({},z,{healB:0.12,shieldB:0.12,ctrlB:0.08,tag:'夜光菌灵·疗盾+12%/毒抗免热'});
if(/三尾狱犬裔|刻耳柏洛斯裔/.test(rc))return Object.assign({},z,{physB:0.10,pen:0.10,critR:0.05,tag:'三尾狱犬·连追/穿+10%/暴+5%'});
if(isWyvern(rc))bj='亚龙血脉';
if(!rc||!bj||bj==='未认证'||bj==='魔兽')return z;
for(var i=0;i<BT_RACE_SYN.length;i++){
if(BT_RACE_SYN[i].re.test(rc)){
var h=BT_RACE_SYN[i].m[bj];
return h?Object.assign({},z,h):z;
}
}
return z;
}
function autoEquipEnemy(u){
if(!u)return u;
var lv=u.lv||1,rk=String(u.rank||'普通'),isBoss=rk.indexOf('首领')!==-1,isElite=rk.indexOf('精英')!==-1;
var bj=baseJob(u.job||'').replace(/^圣·/,''),isMag=(bj==='法师'||bj==='咒术师'||bj==='祭司'),isAg=(bj==='游侠'||bj==='刺客'),isHealJob=(bj==='祭司');
var tierLv=lv+(isBoss?8:(isElite?4:0));
var isHumanoid=/人族|人类|精灵|矮人|狐裔|猫裔|犬裔|兔裔|鹿裔|人马|人鱼|哈比|羽翼|魔裔|魔王|魅魔|血族|吸血鬼|血奴|魔狼|龙裔|真龙|星裔|星民|云羊|哥布林|狗头人|豺狼人|食人魔|拉弥亚|蛇尾|阿剌克涅|蛛网|花灵|人偶|巫妖|骸骨|冥裔|食尸鬼|梦魇|盗贼|佣兵|骑士|法师|祭司|卫兵/.test((u.race||'')+' '+(u.name||''))&&!/亚龙|飞龙|地行龙|魔兽|野兽|海怪|火灵|冰元素|史莱姆|魔像|巨像|泰坦|巨虫|克拉肯|利维坦|沙蝎|雪熊|恶狼|野猪|秃鹫|狮鹫|奇美拉|九头蛇|吞星鳐|蝠鲼|水母/.test((u.race||'')+' '+(u.name||''));
if(isHumanoid&&!u.hasShield&&!isTwoHandWeapon(u.weapon)){
  var _ebr=getBranch(u),_wantSh=(_ebr==='盾剑壁垒'||_ebr==='战牧惩戒'||(bj==='战士'&&!/重刃破甲|长柄控距|灵巧轻刃/.test(_ebr)&&lv>=5));
  if(_wantSh){
    var _eSh=isInfernoRace(u.race,u.job)?'【狱】焦铜熔炉壁垒盾':(tierLv>=30?'【史诗】龙鳞圣壁塔盾':(tierLv>=15?'【魔导】星辉壁垒鸢盾':(tierLv>=5?'【精铸】白狮精钢鸢盾':'【凡铁】制式铁木圆盾')));
    var _shmE=parseShieldMeta(_eSh,u.feats);
    u.offhand=_shmE.raw;u.hasShield=true;u.shTier=_shmE.tier;u.shShape=_shmE.shape;u.shPoolMax=_shmE.poolMax;u.shPool=_shmE.pool;u.shDur=_shmE.dur;u.shDurStart=_shmE.dur;u.shUnbrk=_shmE.unbrk;u.shUnworn=false;u.shParryB=_shmE.parryB;u.shRefRate=_shmE.refRate;u.shBreakKeep=_shmE.breakKeep;u.shSkill=_shmE.skill;u.autoGeared=true;
  }
}
if(isHumanoid&&(isBoss||isElite)&&(!u.acc||u.acc==='无')&&tierLv>=18){
var aStr='';
if(tierLv>=45){
aStr=isHealJob?'【史诗】深海星泪项链（镶:高纯蓝宝石·绿宝石·月长石） · 【史诗】白荆棘圣誓戒（镶:星辉钻·蓝宝石·绿宝石）'
:isMag?'【史诗】暗月黑曜胸针（镶:高纯紫水晶·蓝宝石·星辉钻） · 【魔导】星轨魔导耳环（镶:蓝宝石·紫水晶）'
:isAg?'【史诗】暗月黑曜胸针（镶:高纯紫水晶·星辉钻·黑曜石） · 【魔导】苍风银铃脚链'
:'【史诗】龙心秘银王冠（镶:高纯红宝石·星辉钻·黑曜石） · 【魔导】霜狼牙战环（镶:红宝石·黑曜石）';
}else if(tierLv>=24){
aStr=isHealJob?'【魔导】星液琉璃坠（镶:蓝宝石·绿宝石） · 【魔导】星轨魔导耳环（镶:蓝宝石·月长石）'
:isMag?'【魔导】星轨魔导耳环（镶:蓝宝石·紫水晶） · 【精铸】银叶护符（镶:黑曜石）'
:isAg?'【魔导】霜狼牙战环（镶:紫水晶·黑曜石） · 【精铸】影步脚链'
:'【魔导】星辉秘银戒（镶:红宝石·黑曜石） · 【精铸】白百合银链（镶:月长石）';
}else{
aStr=isHealJob?'【精铸】银叶护符（镶:绿宝石）'
:isMag?'【精铸】银叶护符（镶:蓝宝石）'
:isAg?'【精铸】影步脚链'
:'【精铸】赤铜战戒（镶:红宝石）';
}
u.acc=aStr;u.accMod=parseAccessories(aStr);u.autoGeared=true;u.autoAcc=true;
if(u.accMod.hpB>0&&u.maxHp>0){var dh=Math.round(u.maxHp*u.accMod.hpB);u.maxHp+=dh;u.hp+=dh;}
}
if((!u.feats||!u.feats.length)&&tierLv>=12){
var nf=[];
if(isHealJob){nf.push('【资质】星辉魔导脉','【专长】圣泉余晖');if(tierLv>=24)nf.push('【专长】法术默发');if(tierLv>=45)nf.push('【专长】元素共鸣');}
else if(isMag){nf.push('【资质】星辉魔导脉','【专长】法术默发');if(tierLv>=22)nf.push('【专长】元素共鸣');if(tierLv>=36)nf.push('【专长】奥术超魔');}
else if(isAg){nf.push('【资质】影隼灵瞳','【专长】致命要害');if(tierLv>=22)nf.push('【专长】极速二连');if(tierLv>=36)nf.push('【专长】破绽洞察');}
else{nf.push(isBoss?'【资质】狂血战魂':'【资质】磐石铁骨',isBoss?'【专长】血祭燃魂':'【专长】重甲压制');if(tierLv>=22)nf.push('【专长】致命要害');if(tierLv>=36)nf.push('【专长】绝境反击');}
u.feats=nf;u.autoGeared=true;
if(nf.some(function(x){return x.indexOf('法术默发')!==-1;}))u.silentLeft=2;
}
if(isHumanoid&&tierLv>=14&&Array.isArray(u.skills)){
var maxSkMp=0;u.skills.forEach(function(s){var ps=parseSkill(s);if(ps&&!ps.isHeal&&!ps.isShield&&!ps.isUtil&&ps.mp>maxSkMp)maxSkMp=ps.mp;});
if(maxSkMp<=10){
var addSks=[];
if(isHealJob){addSks.push(isHoly(u.job)?'【圣技】神恩大圣愈(18MP·群)':'【神术】圣光庇护盾(20MP)','【神术】圣裁之矛(32MP)');if(tierLv>=30)addSks.push('【奥义】炽阳圣裁天罚锤(70MP·群)');}
else if(bj==='法师'){addSks.push('【魔法】爆炎火雨(18MP·群)','【魔法】炽雷天罚阵(24MP·群)');if(tierLv>=30)addSks.push('【大魔法】星陨爆裂(75MP·群)');}
else if(bj==='咒术师'){addSks.push('【咒术】血肉枯萎(20MP)','【咒术】深渊重力场(25MP)');if(tierLv>=30)addSks.push('【奥义】太古律法终焉封(70MP·群)');}
else if(bj==='游侠'){addSks.push('【战技】鹰眼狙击(16MP)','【战技】贯风星坠矢(24MP)');if(tierLv>=30)addSks.push('【奥义】星辉贯云矢(64MP)');}
else if(bj==='刺客'){addSks.push('【战技】瞬影封喉刃(18MP)','【战技】断筋背刺(24MP)');if(tierLv>=30)addSks.push('【奥义】无光终幕影杀(66MP)');}
else{addSks.push('【战技】裂地碎甲劈(18MP)','【战技】碎骨重锤(22MP)');if(tierLv>=30)addSks.push('【奥义】陨岳裂空斩(62MP·群)');}
addSks.forEach(function(as0){if(u.skills.indexOf(as0)===-1)u.skills.push(as0);});
}
}
return u;
}
function splitPipeSafe(s){var r=[],c='',d=0;s=String(s||'');for(var i=0;i<s.length;i++){var ch=s[i];if(ch==='（'||ch==='(')d++;else if((ch==='）'||ch===')')&&d>0)d--;if(d===0&&(ch==='|'||ch==='｜')){r.push(c.trim());c='';continue;}c+=ch;}r.push(c.trim());return r;}
function parseSpirits(rawList,stStr,raceStr){
var out=[],arr=Array.isArray(rawList)?rawList:(typeof rawList==='string'&&rawList&&rawList!=='无'?rawList.split(/[;；]/):[]);
for(var i=0;i<arr.length&&out.length<4;i++){
var s=String(arr[i]||'').trim();if(!s||s==='无'||s==='空'||/未附身/.test(s))continue;
var isA=/机械天使|⚙️|天使|三红|艾克西亚|Exia/i.test(s),isD=/灵体恶魔|恶魔|😈/.test(s);
if(!isA&&!isD)continue;
var nm=s.replace(/^[⚙️😈🪽✨\s]+/,'').split(/[（(]/)[0].trim()||(isA?'机械天使':'灵体恶魔');
var am=s.match(/好感[：:\s]*(\d+)/),aff=am?Math.max(0,Math.min(100,parseInt(am[1],10))):60;
out.push({id:'sp_'+out.length+'_'+nm,name:nm,kind:isA?'angel':'demon',aff:aff,used:false});
}
if(!out.length){
var ctx=String(stStr||'')+' '+String(raceStr||'');
if(!/未附身|待择定/.test(ctx)){
if(/被机械天使附身|机械天使\[伪附身\]|机械天使附身/.test(ctx))out.push({id:'sp_0_ang',name:'机械天使',kind:'angel',aff:60,used:false});
if(/被(?:灵体)?恶魔附身|灵体恶魔\[伪附身\]|恶魔附身/.test(ctx))out.push({id:'sp_1_dem',name:'灵体恶魔',kind:'demon',aff:60,used:false});
}
}
return out.slice(0,4);
}
function calcSpiritAura(spirits){
var r={angN:0,demN:0,mixed:false,dmgB:0,hpMpB:0,mitB:0,healInB:0,vsDarkB:0,critB:0,penB:0,drainB:0,holyWeak:0,holyHealPen:0,holyHealNet:0};
if(!Array.isArray(spirits)||!spirits.length)return r;
spirits.forEach(function(x){if(x.kind==='angel')r.angN++;else if(x.kind==='demon')r.demN++;});
var W=[0,1.0,1.5,1.75,1.9],wA=W[Math.min(4,r.angN)]||0,wD=W[Math.min(4,r.demN)]||0;
r.mixed=(r.angN>0&&r.demN>0);
var fM=r.mixed?0.80:1.0;
var aDmg=0.15*wA*fM,dDmg=0.30*wD*fM;
r.dmgB=Math.min(0.60,+(aDmg+dDmg).toFixed(4));
r.hpMpB=Math.min(0.30,+(0.15*wA*fM).toFixed(4));
r.mitB=Math.min(0.16,+(0.08*wA*fM).toFixed(4));
r.healInB=+(0.20*wA*fM).toFixed(4);
r.vsDarkB=+(0.20*wA*fM).toFixed(4);
r.critB=Math.min(0.25,+(0.12*wD*fM).toFixed(4));
r.penB=Math.min(0.30,+(0.15*wD*fM).toFixed(4));
r.drainB=Math.min(0.20,+(0.10*wD*fM).toFixed(4));
if(r.demN>0){
var rawHw=[0,0.30,0.50,0.70,0.90][Math.min(4,r.demN)]||0;
var rawHp=[0,0.20,0.35,0.50,0.65][Math.min(4,r.demN)]||0;
r.holyWeak=Math.max(0.10,+(rawHw-(r.mixed?0.15:0)).toFixed(4));
r.holyHealNet=+(r.healInB-rawHp).toFixed(4);
r.holyHealPen=Math.max(0,+(rawHp-r.healInB).toFixed(4));
}else{r.holyHealNet=r.healInB;}
return r;
}
function getSpiritComboSpec(u,sp){
var tier=sp.aff>=100?100:(sp.aff>=80?80:(sp.aff>=60?60:0));
if(!tier)return null;
var mp=tier===100?45:(tier===80?35:25);
var w=String(u.weapon||''),bj=baseJob(u.job||'').replace(/^圣·/,'');
var wForm=/弓|弩|铳/.test(w)||bj==='游侠'?'齐射贯矢':(/匕|短刃/.test(w)||bj==='刺客'?'瞬影双刃':(/杖|典|宝珠|书|琴/.test(w)||bj==='法师'||bj==='咒术师'?'星渊咏唱':(/锤|棍|棒/.test(w)||bj==='祭司'?'圣裁重锤':(/枪|矛|戟/.test(w)?'破阵贯枪':'合击斩击'))));
if(sp.kind==='angel'){
var aMult=tier===100?2.10:(tier===80?1.75:1.45),aDark=tier===100?0.40:(tier===80?0.30:0.20);
var isExia=/三红|艾克西亚|Exia/i.test(sp.name||'');
var aNm=isExia?(tier===100?'三红超频·绯红天穹歼灭辉':(tier===80?'三红阵列·饱和星轨洗地':'能翼初鸣·超载光束炮')):(tier===100?'天穹圣域·终焉'+wForm:(tier===80?'炽轮星轨·圣银'+wForm:'微光秩序·'+wForm));
return {tier:tier,mp:mp,kind:'angel',name:aNm,mult:aMult,vsDark:aDark,shieldPct:tier===100?0.28:(tier===80?0.20:0.16),healPct:tier===100?0.25:(tier===80?0.16:0),aoeHeal:tier===100,cleanseAll:tier===100,cleanseOne:tier===60};
}else{
var dMult=tier===100?2.65:(tier===80?2.15:1.70),dPen=tier===100?0.40:(tier===80?0.25:0),dDrain=tier===100?0.25:(tier===80?0.20:0.15),dSelf=tier===100?0.18:(tier===80?0.12:0.08),dVuln=tier===100?0.25:(tier===80?0.15:0);
var dNm=tier===100?'深渊狂宴·终焉'+wForm:(tier===80?'堕星魔渊·破甲'+wForm:'绯渊暗契·'+wForm);
return {tier:tier,mp:mp,kind:'demon',name:dNm,mult:dMult,pen:dPen,drain:dDrain,selfHpPct:dSelf,vulnPct:dVuln,execBonus:tier===100?0.25:0};
}
}
function mkU(o){
var _wo=splitWeaponAndOffhand(o&&o.weapon,o&&o.offhand);if(o){o.weapon=_wo.weapon;o.offhand=_wo.offhand;}
var wm=parseEqMeta(o&&o.weapon),am=parseEqMeta(o&&o.armor),bm=parseEqMeta(o&&o.barding),shM=parseShieldMeta(o&&o.offhand,o&&o.feats),offM=parseOffhandMeta(o&&o.offhand,o&&o.weapon),acM=parseAccessories(o&&o.acc),rSyn=getRaceJobSyn(o&&o.race,o&&o.job),_spList=(o&&Array.isArray(o.spirits))?o.spirits:[],_spAura=calcSpiritAura(_spList);
if(o&&Array.isArray(o.feats)&&o.feats.some(function(x){return String(x||'').indexOf('铜臭嗅觉')!==-1;})&&o.maxHp>20){o.maxHp=Math.max(20,Math.round(o.maxHp*0.92));if(o.hp>o.maxHp)o.hp=o.maxHp;}
return Object.assign({favor:0,shield:0,spirits:_spList,spiritAura:_spAura,spiritComboCd:0,spiritGuardUsed:false,spiritVulnT:0,spiritVulnPct:0,thorns:false,offKind:offM.offKind,offRaw:offM.offRaw,offTier:offM.offTier,offFollow:offM.offFollow,offElem:offM.offElem,offResonance:offM.offResonance,offLifesteal:offM.offLifesteal,offPoison:offM.offPoison,offBleed:offM.offBleed,offMagB:offM.offMagB,offSkill:offM.offSkill,offSignPow:offM.offSignPow||0,offSignFocus:offM.offSignFocus||'',stamina:100,maxStamina:100,adrenaline:0,maxAdrenaline:3,toxicity:0,maxToxicity:100,witcherBlade:'steel',quenActive:false,swallowT:0,thunderBuff:false,owlBuff:false,oilWitcher:false,axiiCrit:false,undyingUsed:false,witcherStats:{swaps:0,signs:0,undying:0},offCd:0,stealCd:0,shieldCounter:0,overloadCrit:false,firstStealDone:false,shieldArcane:false,poison:false,bleed:false,burnT:0,frostT:0,frozen:false,freezeCd:0,supercondT:0,armorBreakT:0,mutThorns:0,thornsBonus:0,offhand:shM.raw,hasShield:shM.hasShield,shTier:shM.tier,shShape:shM.shape,shPoolMax:shM.poolMax,shPool:shM.pool,shDur:shM.dur,shDurStart:shM.dur,shUnbrk:shM.unbrk,shUnworn:shM.unworn,shParryB:shM.parryB,shRefRate:shM.refRate,shBreakKeep:shM.breakKeep,shSkill:shM.skill,guardStance:'',parryStreak:0,unbalancedT:0,shWallT:0,guardBreakImm:0,shieldBashBoost:false,dotRate:0.05,healCut:false,slowed:false,stun:false,stunCd:0,noRegen:false,noRegenT:0,halfDrainT:0,sunBurn:false,sunBurnT:0,defending:false,present:true,awayLoc:'',charging:false,dragonForm:false,manual:false,turnDone:false,evade:0,boost:1,marked:false,atkBuff:false,spdBuff:false,oilPsn:false,oilHoly:false,oilSilver:false,isHunter:false,sunSafe:false,sunImmune:false,psnImm:0,wUnworn:wm.unworn,wDur:wm.dur,wDurStart:wm.dur,wUnbrk:wm.unbrk,wLoss:wm.loss,wIsIron:wm.isIron,wHits:0,wHighHits:0,aUnworn:am.unworn,aDur:am.dur,aDurStart:am.dur,aUnbrk:am.unbrk,aLoss:am.loss,aIsHeavy:am.isHeavy,aHits:0,barding:'',bUnworn:bm.unworn,bDur:bm.dur,bDurStart:bm.dur,bUnbrk:bm.unbrk,bLoss:bm.loss,bHits:0,acidHit:false,feats:[],elemAura:'',elemAuraT:0,bloodOn:false,metaOn:false,dkFormT:0,dkFormUsed:false,drgRes:false,silentLeft:0,freePotUsed:false,freeInterrupt:false,isPuppeteer:false,puppetMode:'body',puppetCd:false,origHp:0,origMp:0,bombMaster:false,acc:'',accMod:acM,raceSyn:rSyn,deathSaveUsed:false,mpLocked:false},o);
}
function parseGameDateObj(s){var m=String(s||'').match(/(?:(\d+)年)?(\d+)月(\d+)日/);if(!m)return null;return{y:m[1]?parseInt(m[1],10):412,m:parseInt(m[2],10),d:parseInt(m[3],10)};}
function gameDateToDays(o){if(!o)return 0;var md=[0,31,28,31,30,31,30,31,31,30,31,30,31],tot=o.y*365+o.d;for(var i=1;i<o.m;i++)tot+=(md[i]||30);return tot;}
function addGameDaysStr(timeStr,addD){
var o=parseGameDateObj(timeStr);if(!o)return '(当前日期+'+addD+'天)';
var md=[0,31,28,31,30,31,30,31,31,30,31,30,31],y=o.y,m=o.m,d=o.d+addD;
while(d>(md[m]||30)){d-=(md[m]||30);m++;if(m>12){m=1;y++;}}
return m+'月'+d+'日';
}
function parseMember(str,tag,curTimeStr){
var m=String(str||'').trim().match(/^([^{]+)\{([^}]+)\}$/);if(!m)return null;
var p=splitPipeSafe(m[2]),lvM=(p[1]||'').match(/(\d+)/),lv=lvM?parseInt(lvM[1],10):1;
var rj=splitRaceJob(p[2]||'',tag==='骑'?'魔兽':'战士'),race=rj.race,job=rj.job,vit=calcVitals(lv,job,race);
var fm=(p[6]||'').match(/(-?\d+)\s*\/\s*\d+/),fv=fm?parseInt(fm[1],10):0;
var hm=(p[7]||'').match(/(-?\d+)\s*\/\s*(\d+)/),mm=(p[8]||'').match(/(-?\d+)\s*\/\s*(\d+)/),xm=(p[9]||'').match(/(\d+)\s*\/\s*(\d+)/);
var hp=hm?Math.max(0,parseInt(hm[1],10)):vit.hp,mhp=hm?parseInt(hm[2],10):vit.hp,mp=mm?Math.max(0,parseInt(mm[1],10)):vit.mp,mmp=mm?parseInt(mm[2],10):vit.mp,mCurExp=xm?parseInt(xm[1],10):0;
var saddleSeg='',accSeg='',offSeg='',featArr=[],spiritArr=[],presRaw='',injUntil='',injDaysLeft=0;
for(var si=10;si<p.length;si++){
var sg=p[si];
if(/^马鞍[：:]/.test(sg))saddleSeg=sg.replace(/^马鞍[：:]/,'').trim();
else if(/^饰品[：:]/.test(sg))accSeg=sg.replace(/^饰品[：:]/,'').trim();
else if(/^(?:副手|盾牌|副手盾牌|盾)[：:]/.test(sg))offSeg=sg.replace(/^(?:副手|盾牌|副手盾牌|盾)[：:]/,'').trim();
else if(/^(?:专长|资质|资质与专长)[：:]/.test(sg)){sg.replace(/^(?:专长|资质|资质与专长)[：:]/,'').split(/[、,，;；]/).forEach(function(fx){fx=fx.trim();if(fx&&fx!=='无')featArr.push(fx);});}
else if(/^副职[：:]/.test(sg)){}
else if(/^灵体[：:]/.test(sg)){sg.replace(/^灵体[：:]/,'').split(/[;；]/).forEach(function(sx){sx=sx.trim();if(sx&&sx!=='无')spiritArr.push(sx);});}
else if(/重伤休养至(\d+)月(\d+)日/.test(sg)){var im=sg.match(/重伤休养至(\d+)月(\d+)日/);if(im){injUntil=im[1]+'月'+im[2]+'日';var cD=parseGameDateObj(curTimeStr),uD={y:cD?cD.y:412,m:parseInt(im[1],10),d:parseInt(im[2],10)};if(cD){if(uD.m<cD.m&&cD.m===12)uD.y++;else if(uD.m-cD.m>6)uD.y--;var diffD=gameDateToDays(uD)-gameDateToDays(cD);if(diffD>0)injDaysLeft=diffD;}else{injDaysLeft=3;}}}
else if(!presRaw)presRaw=sg.trim();
}
var isAway=/不在场|留守|离队|城外|否/.test(presRaw),explicitHere=/在场|同行|随行/.test(presRaw)&&!isAway;
var locM=presRaw.match(/[（(]([^）)]+)[）)]/),awayLoc=locM?locM[1]:'';
var realTag=(tag==='奴'&&isVampire(race,m[1]))?'血':tag;
var mName=m[1].trim(),mW=p[3]||'空手',mA=p[4]||'无甲';
var mMpLocked=/禁魔|锁死|封魔/.test(p[8]||'')||(/抑魔|禁魔/.test(p[4]||'')&&!/无禁魔/.test(p[4]||''));
var mHasVow=/定情|誓约/.test((p[3]||'')+' '+(p[4]||'')+' '+(p[5]||'')+' '+saddleSeg+' '+accSeg);
var mHunter=!isWitcherBanRace(race)&&((baseJob(job)==='猎魔人')||(!isHoly(job)&&!isVampire(race,mName)&&/赛蕾娜|凯瑟琳|猎魔人|猎魔徽|狼学派|猫学派|狮鹫学派|熊学派|血猎|狩魔人|绯月狩王|见习夜哨/.test(mName+' '+race+' '+job+' '+offSeg)));
var mSunSafe=/遮阳伞|暗影潜行斗篷|夜雾防晒|防晒|绯月蕾丝/.test(mA+' '+(p[5]||''))||(isVampire(race,mName)&&lv>=38);
var mSaddle=parseSaddle(saddleSeg,(!saddleSeg&&!isDragon(race)&&(realTag==='骑'||/战马|骏马|夜魇|亚龙|飞龙|地行龙|人马/.test(race+' '+mName)))?mA:'');
return mkU({id:realTag+'_'+mName+'_'+Math.random().toString(36).slice(2,6),name:mName,roleTag:realTag,favor:fv,lv:lv,curExp:mCurExp,race:race,job:job,weapon:mW,offhand:offSeg||'无',armor:mA,saddle:mSaddle,acc:accSeg||'无',feats:featArr,spirits:parseSpirits(spiritArr,'',''),silentLeft:featArr.some(function(x){return x.indexOf('法术默发')!==-1;})?2:0,skills:(p[5]||'').split(/[、,，/]/).map(function(x){return x.trim();}).filter(Boolean),hp:hp,maxHp:mhp,mp:mp,maxMp:mmp,present:!isAway,awayLoc:awayLoc,injuredLock:(injDaysLeft>0),injuredUntil:injUntil,injuredDaysLeft:injDaysLeft,active:!isAway&&injDaysLeft<=0&&((realTag!=='仆')||explicitHere)&&hp>0,acted:false,isHunter:mHunter,sunSafe:mSunSafe,mpLocked:mMpLocked,hasVow:mHasVow,status:hp>0?'alive':'dead'});
}
function _eldValidCustomName(n){
  var s=String(n||'').trim().replace(/^[「『【（(\s*`'"]+|['"`*」』】）)\s]+$/g,'').trim();
  if(!s||s.length>16)return '';
  if(/^(?:无|暂无|空|未填写|留空|沿用人设卡|沿用|主角|旅者|玩家|未命名|默认|未知|待定|匿名|自定义)$/i.test(s))return '';
  if(/(?:格式|示例|模板|占位|待填|填写|输入|省略|说明|规则|字段|标签|状态栏|变量|面板|输出|人设卡|http|script|style|<|>|\[|\]|\{|\}|\.\.|…{2,}|·{3,}|_{2,}|-{3,}|={2,})/i.test(s))return '';
  if(/^[.\s·•\-_=~…*#：:，,。！？!?;；/\\|｜]+$/.test(s)||/^[.\s·•\-_=~…]{2,}/.test(s))return '';
  return s;
}
function _eldCollectNpcNames(sd){
  var map={};
  if(!sd||typeof sd!=='object')return map;
  ['伴侣','队友','仆从','奴隶','坐骑','亲眷','在场人物'].forEach(function(k){
    var arr=sd[k];
    if(typeof arr==='string'&&arr&&arr!=='无'&&arr!=='空')arr=arr.split(/[;；、,，]/);
    if(!Array.isArray(arr))return;
    arr.forEach(function(it){
      var nm=String(it||'').split('{')[0].replace(/（[^）]*）|\([^)]*\)|【[^】]*】/g,'').trim();
      if(nm&&nm.length>=2&&nm.length<=16)map[nm]=1;
    });
  });
  return map;
}
function pName(){
  try{
    var c=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
    var cid=(c&&c.chatId)?String(c.chatId):'';
    var personaNm=(c&&c.name1)?String(c.name1).trim():'';
    var sd=null;
    try{
      var mv=topWin.Mvu&&typeof topWin.Mvu.getMvuData==='function'?topWin.Mvu.getMvuData({type:'message',message_id:'latest'}):null;
      sd=mv&&mv.stat_data;
      if(sd){var mn=_eldValidCustomName(sd.姓名||sd.名称||sd.名字||sd.旅者姓名);if(mn)return mn;}
    }catch(e){}
    var npcMap=_eldCollectNpcNames(sd);
    function _okName(v,strictExplicit){
      var s=_eldValidCustomName(v);
      if(!s)return '';
      if(!strictExplicit&&npcMap[s]&&s!==personaNm)return '';
      return s;
    }
    try{
      if(topWin.localStorage){
        // Purge legacy cross-chat & scrape-poisoned keys (V8.0.x bug where NPC/other-chat names stuck)
        _btLsDel('eld_char_name_last');
        if(cid){
          _btLsDel('eld_char_name_'+cid);
          var rawV2=_btLsGet('eld_char_name_v2_'+cid);
          if(rawV2&&!_okName(rawV2,true))_btLsDel('eld_char_name_v2_'+cid);
          var rawPl=_btLsGet('eld_player_name_'+cid);
          if(rawPl&&!_okName(rawPl,true))_btLsDel('eld_player_name_'+cid);
          var cn=_okName(_btLsGet('eld_char_name_v2_'+cid),true)||_okName(_btLsGet('eld_player_name_'+cid),true);
          if(cn)return cn;
        }
      }
      var rn=_okName(topWin.__eldCharName,false);
      if(rn&&cid&&topWin.__eldCharNameChat===cid)return rn;
      else if(topWin.__eldCharName&&(!rn||!topWin.__eldCharNameChat||(cid&&topWin.__eldCharNameChat!==cid)))topWin.__eldCharName='';
    }catch(e){}
    // Only scan explicit character-creation archive / explicit player-name lines in early floors (never bare 姓名:/真名:/称呼:/角色姓名: which match NPC cards!)
    if(c&&Array.isArray(c.chat)&&c.chat.length){
      var lim=Math.min(c.chat.length,4);
      for(var i=0;i<lim;i++){
        var cm=c.chat[i];
        var mTxt=String((cm&&cm.mes)||'');
        if(!mTxt)continue;
        if(i===0&&(mTxt.indexOf('[降临铭刻]')!==-1||mTxt.indexOf('旅 人 登 记')!==-1||mTxt.indexOf('<iframe')!==-1))continue;
        var cleanTxt=mTxt.replace(/<(script|style|UpdateVariable)[\s\S]*?<\/\1>/gi,'').replace(/\[(StatusPanel|BattleStart)\][\s\S]*?\[\/\1\]/gi,'').replace(/```[\s\S]*?```/g,'').replace(/<[^>]+>/g,' ');
        var isArchBlock=/【旅者初始档案|【纯灵体伪附身开局|旅者降临铭刻/.test(cleanTxt);
        var nameRe=isArchBlock
          ?(/(?:^|\n)\s*[-•*·]?\s*(?:旅者姓名|玩家姓名|姓名\/称号|灵体姓名\/称号)[：:]\s*([^\n\r｜|\/，,；;（(【\[]{1,16})/)
          :(/(?:^|\n)\s*[-•*·]?\s*(?:旅者姓名|玩家姓名)[：:]\s*([^\n\r｜|\/，,；;（(【\[]{1,16})/);
        var mm=cleanTxt.match(nameRe);
        if(mm){
          var fn=_okName(mm[1],false);
          if(fn){
            try{topWin.__eldCharName=fn;topWin.__eldCharNameChat=cid;if(cid&&topWin.localStorage)_btLsSet('eld_char_name_v2_'+cid,fn);}catch(e){}
            return fn;
          }
        }
      }
    }
    if(personaNm)return personaNm;
  }catch(e){}
  return'旅者';
}
function rawMes(id){try{var c=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(c&&Array.isArray(c.chat)&&id>=0&&c.chat[id]&&typeof c.chat[id].mes==='string')return c.chat[id].mes;}catch(e){}return'';}
function htmlToRaw(h){var d=doc.createElement('div');d.innerHTML=String(h||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/(p|div|li|tr|ul|ol|h[1-6])>/gi,'\n').replace(/<(p|div|li|tr)[^>]*>/gi,'\n').replace(/<\/t[dh]>\s*<t[dh][^>]*>/gi,' | ');return(d.textContent||d.innerText||'').trim();}
function parseSP(txt){
var m=txt&&txt.match(/\[StatusPanel\]([\s\S]*?)\[\/StatusPanel\]/i);if(!m)return null;
var r={};
m[1].split(/\r?\n/).map(function(l){return l.trim();}).filter(Boolean).forEach(function(line){
var i=line.search(/[：:]/);if(i===-1)return;var k=line.slice(0,i).trim(),v=line.slice(i+1).trim();
if(k==='等级'){var lm=v.match(/Lv\.?\s*(\d+)/i);if(lm)r.等级=parseInt(lm[1],10);var rest=v.replace(/^Lv\.?\s*\d+\s*·?\s*/i,'').trim();if(rest){var rj=splitRaceJob(rest,'未认证');r.种族=rj.race;r.职业=rj.job;}}
else if(k==='生命'){var hm=v.match(/(-?\d+)\s*\/\s*(\d+)/);if(hm)r.生命={当前:parseInt(hm[1],10),上限:parseInt(hm[2],10)};}
else if(k==='魔力'){var mm=v.match(/(-?\d+)\s*\/\s*(\d+)/);if(mm)r.魔力={当前:parseInt(mm[1],10),上限:parseInt(mm[2],10)};}
else if(k==='经验'){var xm=v.match(/(\d+)\s*\/\s*(\d+)/);if(xm){r.经验=parseInt(xm[1],10);r.升级所需=parseInt(xm[2],10);}}
else if(k==='爵位'||k==='尊位'||k==='血爵'||k==='位格'||k==='梦阶'||k==='冥阶')r.爵位=v;
else if(k==='武器'){var _sw0=splitWeaponAndOffhand(v,r.副手);r.武器=_sw0.weapon;if(_sw0.offhand&&_sw0.offhand!=='无')r.副手=_sw0.offhand;}else if(k==='副手'||k==='盾牌')r.副手=v;else if(k==='防具')r.防具=v;else if(k==='马铠')r.马铠=v;else if(k==='饰品')r.饰品=v;else if(k==='时间')r.时间=v;else if(k==='所在'||k==='所在地')r.所在地=v;else if(k==='状态')r.状态=v;
else if(k==='技能')r.技能=v.split(/[、,，;；]/).map(function(s){return s.trim();}).filter(Boolean);
else if(k==='专长')r.专长=(!v||v==='无'||v==='空')?[]:v.split(/[、,，;；]/).map(function(s){return s.trim();}).filter(Boolean);
else if(k==='副职')r.副职=(!v||v==='无'||v==='空')?[]:v.split(/[、,，;；]/).map(function(s){return s.trim();}).filter(Boolean);
else if(k==='不动资产'){r.不动资产=(!v||v==='无'||v==='空')?[]:v.split(/[;；]/).map(function(s){return s.trim();}).filter(Boolean);}
else if(k==='灵体'){r.灵体=(!v||v==='无'||v==='空')?[]:v.split(/[;；]/).map(function(s){return s.trim();}).filter(Boolean);}
else if(k==='行囊'||k==='随身物品'||k==='背包'){var bg=[];if(v&&v!=='空'&&v!=='无')v.split(/[、,，]/).forEach(function(it){it=it.trim();if(!it)return;var q=it.match(/^(.+?)\s*[×xX*]\s*(\d+)$/);if(q){for(var c=0;c<Math.min(99,parseInt(q[2],10)||1);c++)bg.push(q[1].trim());}else bg.push(it);});r.随身物品=bg;}
else if(/^(?:伴侣|队友|仆从|血仆|供血仆|影侍|灵侍|属从|眷属|奴隶|血奴|梦奴|死仆|押犯|俘虏|坐骑|夜兽|梦兽|骨兽|眷兽)$/.test(k)){var rk=k==='伴侣'?'伴侣':(k==='眷属'?'队友':/^(?:仆从|血仆|供血仆|影侍|灵侍|属从)$/.test(k)?'仆从':/^(?:奴隶|血奴|梦奴|死仆|押犯|俘虏)$/.test(k)?'奴隶':/^(?:坐骑|夜兽|梦兽|骨兽|眷兽)$/.test(k)?'坐骑':'队友');if(!v||v==='无'||v==='空')r[rk]=[];else{var a=v.match(/[^;；\n{}]+\{[^}]+\}/g);r[rk]=(a&&a.length)?a.map(function(s){return s.trim();}):[];}}
});
return typeof r.等级!=='undefined'?r:null;
}
function getStat(mesId){
var st=null,mvu=topWin.Mvu,ids=[mesId,mesId-1];
if(mvu&&typeof mvu.getMvuData==='function'){
for(var i=0;i<ids.length;i++){if(ids[i]>=0){try{var d=mvu.getMvuData({type:'message',message_id:ids[i]});if(d&&d.stat_data&&typeof d.stat_data.等级!=='undefined'){st=Object.assign({},d.stat_data);break;}}catch(e){}}}
if(!st){try{var cd=mvu.getMvuData({type:'chat'});if(cd&&cd.stat_data&&typeof cd.stat_data.等级!=='undefined')st=Object.assign({},cd.stat_data);}catch(e){}}
}
if(!st)st={等级:1,经验:0,升级所需:10,生命:{当前:100,上限:100},魔力:{当前:15,上限:15},种族:'纯血人族',职业:'未认证',武器:'空手',防具:'无',技能:['【基础】全力挥击(3MP)'],专长:[],副职:[],随身物品:[],伴侣:[],队友:[],仆从:[],奴隶:[],坐骑:[],时间:'',所在地:'',状态:'健康'};
var sp=parseSP(rawMes(mesId))||parseSP(rawMes(mesId-1));
if(sp){['等级','经验','升级所需','种族','职业','爵位','生命','魔力','武器','副手','防具','马铠','饰品','不动资产','时间','所在地','状态'].forEach(function(k){if(sp[k]!==undefined)st[k]=sp[k];});if(Array.isArray(sp.灵体))st.灵体=sp.灵体;if(Array.isArray(sp.技能)&&sp.技能.length)st.技能=sp.技能;if(Array.isArray(sp.专长))st.专长=sp.专长;if(Array.isArray(sp.副职))st.副职=sp.副职;['随身物品','伴侣','队友','仆从','奴隶','坐骑'].forEach(function(k){if(Array.isArray(sp[k]))st[k]=sp[k];});}
return st;
}
function mkLeg(str,def){var p=str.split(/[|｜]/).map(function(x){return x.trim();}),cnt=parseInt((p[1]||'20').replace(/\D/g,''),10)||20,lv=parseInt((p[2]||'1').replace(/\D/g,''),10)||1,job=p[3]||'战士',legRace=p[4]||'',uh=Math.round(calcVitals(lv,job,legRace).hp*0.65);return{name:p[0]||def,count:cnt,maxCount:cnt,lv:lv,job:job,race:legRace,unitHp:uh,hp:cnt*uh,maxHp:cnt*uh};}
function parseCnNum(s){
if(!s)return 0;var m=String(s).match(/(\d+)/);if(m)return parseInt(m[1],10);
var mp={'一':1,'二':2,'两':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9,'十':10};
var str=String(s).trim();if(str==='十')return 10;
var m2=str.match(/^([一二两三四五六七八九])?十([一二两三四五六七八九])?$/);
if(m2)return (m2[1]?mp[m2[1]]:1)*10+(m2[2]?mp[m2[2]]:0);
return mp[str]||0;
}
function normHpMpText(seg){
return String(seg||'').replace(/[（(][^）)]*[）)]/g,'').trim().replace(/％/g,'%').replace(/\s*([：:=/])\s*/g,'$1').replace(/\s+%/g,'%').replace(/((?:当前|剩余)?(?:生命|血量|HP|魔力|蓝量|MP)|残血)\s+(?=\d)/gi,'$1:');
}
function isHpMpSeg(seg,allowBare){
var norm=normHpMpText(seg);
if(!norm)return false;
var parts=norm.split(/[\s,，、;；]+/).filter(Boolean);
if(!parts.length)return false;
for(var i=0;i<parts.length;i++){
var tk=parts[i];
var ok=/^(?:(?:当前|剩余)?(?:生命|血量|HP)|残血)[：:=]?\d+(?:%|\/\d+)?$/i.test(tk)||/^(?:当前|剩余)?(?:魔力|蓝量|MP)[：:=]?\d+(?:%|\/\d+)?$/i.test(tk)||(allowBare&&(/^\d+%$/.test(tk)||/^\d+\/\d+$/.test(tk)));
if(!ok)return false;
}
return true;
}
function applyHpMp(segs,defMh,defMmp){
var curHp=defMh,maxHp=defMh,curMp=defMmp,maxMp=defMmp,hasHp=false;
for(var s=0;s<segs.length;s++){
var norm=normHpMpText(segs[s].txt);
var parts=norm.split(/[\s,，、;；]+/).filter(Boolean);
for(var i=0;i<parts.length;i++){
var tk=parts[i],m;
if((m=tk.match(/^(?:(?:当前|剩余)?(?:生命|血量|HP)|残血)[：:=]?(\d+)%$/i))){curHp=Math.max(1,Math.min(maxHp,Math.round(maxHp*parseInt(m[1],10)/100)));hasHp=true;}
else if((m=tk.match(/^(?:(?:当前|剩余)?(?:生命|血量|HP)|残血)[：:=]?(\d+)(?:\/(\d+))?$/i))){
var c1=parseInt(m[1],10),m1=m[2]?parseInt(m[2],10):null;
if(m1!==null){maxHp=Math.max(1,m1);curHp=Math.max(1,Math.min(maxHp,c1));}
else{maxHp=Math.max(maxHp,c1);curHp=Math.max(1,c1);}
hasHp=true;
}
else if((m=tk.match(/^(?:当前|剩余)?(?:魔力|蓝量|MP)[：:=]?(\d+)%$/i))){curMp=Math.max(0,Math.min(maxMp,Math.round(maxMp*parseInt(m[1],10)/100)));}
else if((m=tk.match(/^(?:当前|剩余)?(?:魔力|蓝量|MP)[：:=]?(\d+)(?:\/(\d+))?$/i))){
var c2=parseInt(m[1],10),m2=m[2]?parseInt(m[2],10):null;
if(m2!==null){maxMp=Math.max(0,m2);curMp=Math.max(0,Math.min(maxMp,c2));}
else{maxMp=Math.max(maxMp,c2);curMp=Math.max(0,c2);}
}
else if(segs[s].bare&&(m=tk.match(/^(\d+)%$/))){curHp=Math.max(1,Math.min(maxHp,Math.round(maxHp*parseInt(m[1],10)/100)));hasHp=true;}
else if(segs[s].bare&&(m=tk.match(/^(\d+)\/(\d+)$/))){maxHp=Math.max(1,parseInt(m[2],10));curHp=Math.max(1,Math.min(maxHp,parseInt(m[1],10)));hasHp=true;}
}
}
return{curHp:curHp,maxHp:maxHp,curMp:curMp,maxMp:maxMp,hasHp:hasHp};
}

function isAquaNative(u){
var s=(u.race||'')+' '+(u.name||'')+' '+(u.acc||'')+' '+(u.armor||'');
return /人鱼|海怪|水栖|利维坦|吞星鳐|水龙蜥|海蛇|克拉肯|锯鲨|鲨|剑鱼|章鱼|水母|巨蟹|蟹|海妖|魔鳐|海兽|海洋|鱼|深海|深海星泪项链|海渊潮汐珍珠/.test(s);
}
function hasWaterGear(u,st){
if(isAquaNative(u))return 2;
var s=(u.acc||'')+' '+(u.armor||'')+' '+(u.name||'');
var bagTxt=(st&&st.bagRawText)?st.bagRawText:'';
if(/水下呼吸|避水呼吸|避水珠|魔导潜水钟|深海星泪项链|海渊潮汐珍珠/.test(s))return 1;
if(st&&st.ship&&/潜水钟/.test(st.ship.modsRaw||''))return 1;
if(u.id==='player_main'&&/水下呼吸|避水呼吸|避水珠|魔导潜水钟|深海星泪项链|海渊潮汐珍珠/.test(bagTxt))return 1;
return 0;
}
function parseShipSpec(line){
var raw=String(line||'').trim();if(!raw||raw==='无')return null;
var segs=raw.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
var names=[],modsList=[],totHp=0,totMax=0,totEff=0,totCan=0,bestCanTier='凡铁',bestHullTier='加固橡木',bestMit=0.25,tOrd={'凡铁':1,'精铸':2,'魔导':3,'史诗':4};
segs.forEach(function(sg){
var ps=sg.split(/[|｜]/).map(function(x){return x.trim();});
if(ps[0])names.push(ps[0]);
var hp=800,mhp=800,eff=2,tot=2,cT='凡铁',hT='加固橡木';
for(var i=1;i<ps.length;i++){
var p=ps[i];
if(/^船体[：:]/.test(p)){var hm=p.match(/(\d+)\s*\/\s*(\d+)/);if(hm){hp=parseInt(hm[1],10);mhp=parseInt(hm[2],10);}}
else if(/^有效火炮[：:]|^火炮[：:]/.test(p)){var cm=p.match(/(\d+)\s*\/\s*(\d+)/);if(cm){eff=parseInt(cm[1],10);tot=parseInt(cm[2],10);}else{var c1=p.match(/(\d+)/);if(c1){eff=parseInt(c1[1],10);tot=eff;}}}
else if(/^炮阶[：:]/.test(p)){cT=p.replace(/^炮阶[：:]/,'').trim()||'凡铁';}
else if(/^船壳[：:]/.test(p)){hT=p.replace(/^船壳[：:]/,'').trim()||'加固橡木';}
else if(/^改装[：:]/.test(p)){modsList.push(p.replace(/^改装[：:]/,'').trim());}
}
totHp+=hp;totMax+=mhp;totEff+=eff;totCan+=tot;
if((tOrd[cT]||1)>(tOrd[bestCanTier]||1))bestCanTier=cT;
var hMit=/史诗|星辉/.test(hT)?0.75:/魔导/.test(hT)?0.60:/精铸|寒铁/.test(hT)?0.45:0.25;
if(hMit>bestMit){bestMit=hMit;bestHullTier=hT;}
});
if(!names.length)return null;
var _hasHelm=false,_hasGunner=false;try{var _ctxW=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();var _wRaw=JSON.parse(_btLsGet('eld_wh_v2_'+String((_ctxW&&_ctxW.chatId)||'def'))||'null');if(_wRaw&&_wRaw.byAsset){names.forEach(function(sn0){var _aw0=_wRaw.byAsset[sn0];if(_aw0&&_aw0.staff){if(_aw0.staff.acct)_hasHelm=true;if(_aw0.staff.drill)_hasGunner=true;}});}}catch(e){}
return {name:names.join(' + '),shipCount:names.length,hp:totHp,maxHp:Math.max(1,totMax),effCannons:totEff,totalCannons:Math.max(totEff,totCan),cannonTier:bestCanTier,hullTier:bestHullTier,hullMit:bestMit,modsRaw:modsList.join('、'),hasHelm:_hasHelm,hasGunner:_hasGunner,shield:0,firedThisRound:false,useSpecial:false};
}
function cannonBaseDmg(tier){return tier==='史诗'?280:tier==='魔导'?180:tier==='精铸'?110:65;}
function autoShipFromStat(s){
var arr=Array.isArray(s.不动资产)?s.不动资产:[];
var ships=arr.filter(function(x){return /船体[：:]|船员[：:]|周航运利[：:]/.test(String(x||''));});
if(!ships.length)return null;
var parts=ships.map(function(raw){
var nm=String(raw).split('{')[0].trim(),inner=(String(raw).match(/\{([^}]+)\}/)||[0,''])[1];
var hm=inner.match(/船体[：:]\s*(\d+)\s*\/\s*(\d+)/);
var hp=hm?parseInt(hm[1],10):(/双桅|Lv\.?2/.test(inner)?1600:/巡洋|Lv\.?3/.test(inner)?2800:/旗舰|Lv\.?4/.test(inner)?4500:800);
var mhp=hm?parseInt(hm[2],10):hp;
var cm=inner.match(/船员[：:]\s*(\d+)/),crew=cm?parseInt(cm[1],10):12;
var sail=/旗舰|Lv\.?4/.test(inner)?28:/巡洋|Lv\.?3/.test(inner)?16:/双桅|Lv\.?2/.test(inner)?8:4;
var canM=inner.match(/(?:火炮|武装)[：:][^|｜]*?(\d+)\s*门/),totC=canM?parseInt(canM[1],10):2;
var effC=Math.min(totC,Math.max(0,Math.floor((crew-sail)/2)));
var cT=/史诗/.test(inner)?'史诗':/魔导/.test(inner)?'魔导':/精铸/.test(inner)?'精铸':'凡铁';
var hT=/星辉/.test(inner)?'星辉结界壳':/魔导护壳/.test(inner)?'魔导护壳':/寒铁/.test(inner)?'北境寒铁肋板':'加固橡木壳';
var modM=inner.match(/改装[：:]([^|｜]+)/);return nm+' | 船体:'+hp+'/'+mhp+' | 有效火炮:'+effC+'/'+totC+' | 炮阶:'+cT+' | 船壳:'+hT+(modM?(' | 改装:'+modM[1].trim()):'');
});
return parseShipSpec(parts.join('；'));
}

function parseBattle(raw){
if(window.parent&&typeof window.parent.__eldT2S==='function')raw=window.parent.__eldT2S(raw);else if(typeof window.__eldT2S==='function')raw=window.__eldT2S(raw);
raw=String(raw||'').replace(/\[StatusPanel\][\s\S]*?\[\/StatusPanel\]/gi,'').replace(/<UpdateVariable>[\s\S]*?<\/UpdateVariable>/gi,'');
var lines=raw.split(/\r?\n/).map(function(l){return l.trim();}).filter(Boolean),env='野外遭遇战',modeLine='',zoneLine='',shipLine='',initLine='',mountLine='',dragonLine='',en=[],eL=null,aL=null;
var _selfNm=pName();
var inEnemySec=false;
for(var i=0;i<lines.length;i++){
var l=lines[i].replace(/^\*+|\*+$/g,'').trim();
if(/^模式[：:]/.test(l)){modeLine=l.replace(/^模式[：:]/,'').trim();inEnemySec=false;continue;}
if(/^战区[：:]/.test(l)){zoneLine=l.replace(/^战区[：:]/,'').trim();inEnemySec=false;continue;}
if(/^船只[：:]/.test(l)){shipLine=l.replace(/^船只[：:]/,'').trim();inEnemySec=false;continue;}
if(/^先手[：:]/.test(l)){initLine=l.replace(/^先手[：:]/,'').trim();inEnemySec=false;continue;}
if(/^骑乘[：:]/.test(l)){mountLine=l.replace(/^骑乘[：:]/,'').trim();inEnemySec=false;continue;}
if(/^龙化[：:]/.test(l)){dragonLine=l.replace(/^龙化[：:]/,'').trim();inEnemySec=false;continue;}
if(/^环境[：:]/.test(l)){env=l.replace(/^环境[：:]/,'').trim();inEnemySec=false;continue;}
if(/^敌方军势[：:]/.test(l)){var s1=l.replace(/^敌方军势[：:]/,'').trim();if(s1&&s1!=='无')eL=mkLeg(s1,'敌方军势');inEnemySec=false;continue;}
if(/^我方军势[：:]/.test(l)){var s2=l.replace(/^我方军势[：:]/,'').trim();if(s2&&s2!=='无')aL=mkLeg(s2,'我方军势');inEnemySec=false;continue;}
if(/^(?:我方|友方|主角|玩家|旅者|队友|伴侣|随行|仆从|奴隶|坐骑|备注|说明|提示|规则|格式|时间|地点|所在|所在地|当前状态|状态|武器|副手|防具|马铠|饰品|技能|专长|副职|行囊|随身物品|财富|声望|任务|灵体|信仰)[：:]/.test(l)){inEnemySec=false;continue;}
if(/^(?:敌方单位|敌方|敌人列表|敌阵)[：:]?/.test(l)){inEnemySec=true;l=l.replace(/^(?:敌方单位|敌方|敌人列表|敌阵)[：:]?/,'').trim();if(!l)continue;}
var it=l.replace(/^[-•*·▪▸►—–>]+\s*/,'').replace(/^\d+[\.、)]\s*/,'').replace(/^\*\*(.+?)\*\*/,'$1').trim();
if(!it||it==='无'||/^[-:|｜\s]+$/.test(it)||/^(?:名称|敌人|敌方名称)\s*[|｜]/.test(it))continue;
if(/^[|｜]/.test(it)&&/[|｜]$/.test(it))it=it.replace(/^[|｜]+|[|｜]+$/g,'').trim();
var p=splitPipeSafe(it);
if(p.length<3){
  var wmP=it.match(/^([^（(\{]+?)\s*[（(\{]([\s\S]+)[）)\}]$/);
  if(wmP&&(/[|｜]/.test(wmP[2])||/Lv\.?\s*\d+/i.test(wmP[2]))){
    var innerP=splitPipeSafe(wmP[2].trim());
    if(innerP.length<2&&/[·•]/.test(wmP[2]))innerP=wmP[2].trim().split(/\s*[·•]\s*/).map(function(x){return x.trim();}).filter(Boolean);
    p=[wmP[1].trim()].concat(innerP);
  }else if(inEnemySec&&/Lv\.?\s*\d+/i.test(it)){
    var dp=it.split(/\s*[·•]\s*/).map(function(x){return x.trim();}).filter(Boolean);
    if(dp.length>=2)p=dp;
  }
}
if(p.length<2||!p[0]||/^[-:\s]+$/.test(p[0]))continue;
var enNm=p[0].replace(/^\*+|\*+$/g,'').trim();
if((enNm===_selfNm||/^(?:主角|玩家|我方|旅者)$/.test(enNm))&&!/镜像|幻影|分身|复制|心魔/.test(it))continue;
var cp=[enNm],hmSegs=[],enFeats=[],enAcc='',enSpirits=[],enOff='',lblW='',lblA='',lblSk='',lblRk='',lblLv=0,lblRc='',lblJb='',lblWealth='';
for(var k=1;k<p.length;k++){
  var tk=p[k].trim();if(!tk)continue;
  if(/^(?:专长|资质|资质与专长)[：:]/.test(tk)){
    var fStr=tk.replace(/^(?:专长|资质|资质与专长)[：:]/,'').trim();
    if(fStr&&fStr!=='无')fStr.split(/[、,，;；]/).forEach(function(x){x=x.trim();if(x)enFeats.push(x);});
    continue;
  }
  if(/^(?:饰品|饰)[：:]/.test(tk)){enAcc=tk.replace(/^(?:饰品|饰)[：:]/,'').trim();continue;}
  if(/^(?:副手|盾牌|副手盾牌|盾)[：:]/.test(tk)){enOff=tk.replace(/^(?:副手|盾牌|副手盾牌|盾)[：:]/,'').trim();continue;}
  if(/^武器[：:]/.test(tk)){lblW=tk.replace(/^武器[：:]/,'').trim();continue;}
  if(/^防具[：:]/.test(tk)){lblA=tk.replace(/^防具[：:]/,'').trim();continue;}
  if(/^技能[：:]/.test(tk)){lblSk=tk.replace(/^技能[：:]/,'').trim();continue;}
  if(/^(?:财富|钱袋|随身钱袋|携币)[：:]/.test(tk)){lblWealth=tk.replace(/^(?:财富|钱袋|随身钱袋|携币)[：:]/,'').trim();continue;}
  if(/^灵体[：:]/.test(tk)){tk.replace(/^灵体[：:]/,'').split(/[;；]/).forEach(function(sx){sx=sx.trim();if(sx&&sx!=='无')enSpirits.push(sx);});continue;}
  if(/^阶位[：:]/.test(tk)){lblRk=tk.replace(/^阶位[：:]/,'').trim();continue;}
  if(/^等级[：:]/.test(tk)){var _dlm=tk.match(/(\d+)/);if(_dlm)lblLv=parseInt(_dlm[1],10);continue;}
  if(/^种族[：:]/.test(tk)){lblRc=tk.replace(/^种族[：:]/,'').trim();continue;}
  if(/^职业[：:]/.test(tk)){lblJb=tk.replace(/^职业[：:]/,'').trim();continue;}
  var allowBare=(cp.length>=8);
  if(isHpMpSeg(tk,allowBare)){hmSegs.push({txt:tk,bare:allowBare});continue;}
  if(cp.length===1&&/Lv\.?\s*\d+/i.test(tk)&&(/[·•]/.test(tk)||/(?:首领|精英|普通)/.test(tk))){
    var _rmC=tk.match(/(首领|精英|普通)/);if(_rmC)lblRk=_rmC[1];
    var _lmC=tk.match(/Lv\.?\s*(\d+)/i);if(_lmC)lblLv=parseInt(_lmC[1],10);
    var _restC=tk.replace(/(?:首领|精英|普通)\s*[·•]?\s*/,'').replace(/Lv\.?\s*\d+\s*[·•]?\s*/i,'').trim();
    if(_restC){
      var _rjC=splitRaceJob(_restC,'魔兽');
      if(_rjC.race&&_rjC.race!=='未知')lblRc=_rjC.race;
      if(_rjC.job)lblJb=_rjC.job;
    }
    continue;
  }
  cp.push(tk);
}
if(cp[1]&&/^(?:Lv\.?\s*|等级[：:]?\s*)?(\d+)\s*级?$/i.test(cp[1])&&!(cp[2]&&/^(?:Lv\.?\s*|等级[：:]?\s*)?(\d+)\s*级?$/i.test(cp[2]))){var _autoRk=/首领|头目|领主|王|BOSS/i.test(cp[0])?'首领':(/精英|精锐|队长|头领/.test(cp[0])?'精英':'普通');cp.splice(1,0,_autoRk);}
var rk=lblRk||cp[1]||(/首领|头目|领主|王|BOSS|巫妖|魔王/i.test(cp[0])?'首领':(/精英|精锐|队长|魔骑/.test(cp[0])?'精英':'普通'));
var _lvM0=String(cp[2]||'').match(/(\d+)/),lv=lblLv||(_lvM0?parseInt(_lvM0[1],10):0);
if(!lv){var _lm1=it.match(/(?:Lv\.?\s*|等级[：:]?\s*)(\d+)|(\d+)\s*级/i);if(_lm1)lv=parseInt(_lm1[1]||_lm1[2],10)||0;}
if(!lv){var _nmEsc=String(cp[0]||'').replace(/[（(][^）)]*[）)]/g,'').trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&');if(_nmEsc){var _reRaw=new RegExp(_nmEsc+'[^\\n]{0,18}?(?:Lv\\.?\\s*|等级[：:]?\\s*)(\\d+)|(?:Lv\\.?\\s*|等级[：:]?\\s*)(\\d+)[^\\n]{0,12}?'+_nmEsc,'i');var _lm2=String(raw||'').match(_reRaw);if(_lm2)lv=parseInt(_lm2[1]||_lm2[2],10)||0;}}
if(!lv)lv=1;
var enRc=lblRc||cp[3]||'荒野魔兽',jb=lblJb||cp[4]||'魔兽';
if(!lblJb&&cp[3]&&!cp[4]&&/[·•]/.test(cp[3])){var _rj3=splitRaceJob(cp[3],'魔兽');enRc=_rj3.race;jb=_rj3.job;}
var enW=lblW||cp[5]||'空手',enA=lblA||cp[6]||'无甲',enSkRaw=lblSk||cp[7]||'【基础】全力挥击(3MP)';
var v=calcVitals(lv,jb,enRc),mh=Math.round(v.hp*(rk.indexOf('首领')!==-1?2.5:rk.indexOf('精英')!==-1?1.5:1));
var hm=applyHpMp(hmSegs,mh,v.mp);
if(!hm.hasHp){
  var nmM=(cp[0]+' '+rk).replace(/％/g,'%').match(/[（(][^）)]*(?:(?:当前|剩余)?(?:生命|血量|HP)|残血)[：:=\s]*(\d+)(?:\s*(%)|\s*\/\s*(\d+))?[^）)]*[）)]/i);
  if(nmM){
    if(nmM[2])hm.curHp=Math.max(1,Math.min(hm.maxHp,Math.round(hm.maxHp*parseInt(nmM[1],10)/100)));
    else if(nmM[3]){hm.maxHp=Math.max(1,parseInt(nmM[3],10));hm.curHp=Math.max(1,Math.min(hm.maxHp,parseInt(nmM[1],10)));}
    else{var nc=parseInt(nmM[1],10);hm.maxHp=Math.max(hm.maxHp,nc);hm.curHp=Math.max(1,nc);}
  }
}
var enDrgInit=isDragon(enRc)&&/龙化|巨龙形态|完全体巨龙|巨龙本体|真龙形态/.test(cp[0]+' '+enRc+' '+rk);
var _enSp=parseSpirits(enSpirits,'',enRc);
var _enWl=_btGetNpcWallet(cp[0],lv,enRc+' '+jb+' '+rk,lblWealth);
var _enWlInit={g:_enWl.g,s:_enWl.s,sh:_enWl.sh,r:_enWl.r,noWallet:!!_enWl.noWallet};
en.push(autoEquipEnemy(mkU({id:'en_'+i+'_'+Math.random().toString(36).slice(2,6),name:cp[0],rank:rk,lv:lv,race:enRc,job:jb,weapon:enW,offhand:enOff||'无',armor:enA,acc:enAcc||'无',spirits:_enSp,wallet:_enWl,walletInit:_enWlInit,skills:enSkRaw.split(/[、,，/]/).map(function(x){return x.trim();}).filter(Boolean),feats:enFeats,silentLeft:enFeats.some(function(x){return x.indexOf('法术默发')!==-1;})?2:0,dragonForm:enDrgInit,hp:hm.curHp,maxHp:hm.maxHp,mp:hm.curMp,maxMp:hm.maxMp,acid:false,blind:false,halfChg:false,status:'alive'})));
}
var probe=(modeLine+' '+env),mode='lethal',targetRounds=0;
var em=probe.match(/(?:接招|接下|撑过|硬抗|坚守)[^\d一二两三四五六七八九十]{0,4}(\d+|[一二两三四五六七八九]?十[一二两三四五六七八九]?|[一二两三四五六七八九])\s*(?:招|回合|式)/)||probe.match(/(\d+|[一二两三四五六七八九]?十[一二两三四五六七八九]?|[一二两三四五六七八九])\s*招之约/);
if(em||/接招/.test(modeLine)){mode='endure';targetRounds=Math.max(1,Math.min(30,(em?parseCnNum(em[1]):0)||5));}
else if(/切磋|比武|演武|角斗|试炼|对练|点到为止/.test(probe)&&!/生死状|死斗|死战/.test(probe)){mode='spar';}
var initPhase='front';
if(mode==='lethal'){
var iProbe=initLine||'';
if(/遇袭|遭袭|被偷袭|伏击中|背袭我方|敌方先手/.test(iProbe))initPhase='surprised';
else if(/偷袭|先手|背刺|伏击|奇袭|尝试偷袭/.test(iProbe))initPhase='ambush_try';
}
var zone='land';if(/水下|海底|潜水|深海潜/.test(zoneLine)||(/水下|海底|沉船打捞/.test(env)&&!/人鱼宫殿|避水结界/.test(env)))zone='underwater';else if(/海战|海上|船战|舰战/.test(zoneLine)||(shipLine&&shipLine!=='无'))zone='sea';
return{env:env,mode:mode,zone:zone,shipLine:shipLine,initPhase:initPhase,initMount:mountLine,initDragon:dragonLine,targetRounds:targetRounds,enemies:en,enemyLegion:eL,allyLegion:aL};
}

function getTerrainMod(s,ps){
var probe=String((s&&s.所在地)||'')+' '+String((s&&s.时间)||'')+' '+String((ps&&ps.env)||'');
var _holyS=/大圣堂|星陨悬庭|星母圣殿|白荆棘圣域/.test(probe);
if(/炽渊炼狱|赤狱下界|猩红悬宫|赤曜黑曜王庭|赤血斗技剧场|灰烬熔炉大城|焦铜皇都|千炉铁坊|炭渊赤泉|暗砂渡口|魂灯镇|往生账房|绯伞菌都|暗红孢林|灰烬枯菌谷|黑曜星门回廊|焦铁要塞|玄武岩熔柱|炭骨矿场|古星陨焦土|残骸战堡|熔岩暗海|焦铁浮岛|无尽血契暗市|暗炉地下街/.test(probe))return {k:'inferno',lbl:'🔥 炽渊炼狱(表界族未穿【狱】防具虚弱-25%/易伤+25%·回蓝减半)',th:1.0,wa:0.65,fi:1.20,ic:0.85,dk:1.10,hl:0.90,evPen:0,holySanctum:false};
if((!ps||ps.zone!=='underwater')&&/(?:涨潮|浅水涉行|(?:水闸|旧闸|潮蚀)[^。！？\n]{0,16}(?:浅水|涉水)|(?:浅水|涉水)[^。！？\n]{0,16}(?:水闸|旧闸|涨潮))/.test(probe)&&!/退潮|干爽/.test(probe))return {k:'wade',lbl:'🌊 涨潮浅水涉行(闪-10%/火-20%/雷+25%)',th:1.25,wa:1.12,fi:0.80,ic:1.0,dk:1.0,hl:1.0,evPen:0.10};
if(/雷雨|暴雨|雷暴|雷鸣|风暴|暗雷/.test(probe))return {k:'storm',lbl:'⛈️ 雷雨风暴(雷+15%/水+10%/火-12%)',th:1.15,wa:1.10,fi:0.88,ic:1.0,dk:1.0,hl:1.0,evPen:0};
if(/血月|绯月|永夜|暗夜|黑曜魔宫|夜宴|深渊|堕落龙渊|黑曜蕈城|幽暗地渊|绯雾|苍月|紫雾|黑暗森林|猩红灾厄血狱|血狱|沉骨回廊|苍穹星蚀|裁决圣殿/.test(probe))return {k:'abyss',lbl:'🌙 血月暗夜(暗+12%/圣对暗+10%)',th:1.0,wa:1.0,fi:1.0,ic:1.0,dk:1.12,hl:1.10,evPen:0};
if(/雪山|冰晶|霜花|银霜|雪线|冰原|冻原|飞雪|暴雪|凛冬|极光|寒冰|冰脊|寒窟|龙眠寒窟/.test(probe))return {k:'frost',lbl:'❄️ 极寒霜境(冰+15%/火-10%)',th:1.0,wa:1.0,fi:0.90,ic:1.15,dk:1.0,hl:1.0,evPen:0};
if(/赤沙|沙海|荒漠|熔岩|火山|赤焰|烈阳|酷暑|灼热|熔窟|炽沙|太阳碑廊|太阳王陵|黄金王陵/.test(probe))return {k:'heat',lbl:'🔥 炽热沙海(火+15%/冰-10%)',th:1.0,wa:1.0,fi:1.15,ic:0.90,dk:1.0,hl:1.0,evPen:0};
if(/港|海湾|东海|碎星|潮歌|黑礁|断锚|海上|沉船|大雨|微雨|海雾|浓雾|潮蚀|旧水闸|海渊归墟|沉没古神殿|归墟海眼/.test(probe))return {k:'sea',lbl:'🌊 临海潮湿(水+12%/雷+10%)',th:1.10,wa:1.12,fi:1.0,ic:1.0,dk:1.0,hl:1.0,evPen:0};
return null;
}
function getBondComboProfile(me0,ba,isPartner){
var aS=String((me0.race||'')+' '+(me0.job||'')+' '+(Array.isArray(me0.skills)?me0.skills.join(' '):''));
var bS=String((ba.race||'')+' '+(ba.job||'')+' '+(Array.isArray(ba.skills)?ba.skills.join(' '):''));
var aH=isHoly(me0.job)||/祭司|圣光|圣焰/.test(aS),bH=isHoly(ba.job)||/祭司|圣光|圣焰/.test(bS);
var aD=isDark(me0.race,me0.name)||/血族|吸血鬼|魔族|魅魔|深渊|暗影/.test(aS),bD=isDark(ba.race,ba.name)||/血族|吸血鬼|魔族|魅魔|深渊|暗影/.test(bS);
var aF=/火|炎|焰|炽|红龙/.test(aS),bF=/火|炎|焰|炽|红龙/.test(bS);
var aI=/冰|霜|雪|白龙/.test(aS),bI=/冰|霜|雪|白龙/.test(bS);
var aT=/雷|电|黑龙/.test(aS),bT=/雷|电|黑龙/.test(bS);
var aW=/水|海|潮|人鱼/.test(aS),bW=/水|海|潮|人鱼/.test(bS);
var aDrg=isDragon(me0.race)||isDragonChild(me0.race,me0.job)||/龙骑士/.test(me0.job||'');
var bDrg=isDragon(ba.race)||isDragonChild(ba.race,ba.job)||/龙骑士/.test(ba.job||'');
var aBl=/战士|刺客|游侠/.test(me0.job||''),bBl=/战士|刺客|游侠/.test(ba.job||'');
var baseM=isPartner?3.0:2.6,healR=isPartner?0.10:0;
if((aH&&bD)||(aD&&bH))return {ic:'🌹⚔️',nm:'红玫瑰与白荆棘·光暗终焉',elem:'holy',mult:baseM+0.25,healR:healR+(isPartner?0.05:0),isOverload:false,tag:'光暗双绝'};
if((aF&&bI)||(aI&&bF))return {ic:'🔥❄️',nm:'炽霜融爆·双极天坠',elem:'',mult:+(baseM*1.15).toFixed(2),healR:healR,isOverload:false,tag:'融化×1.15'};
if((aF&&bT)||(aT&&bF))return {ic:'⚡🔥',nm:'雷炎裂穹·超载审判',elem:'thunder',mult:baseM+0.12,healR:healR,isOverload:true,tag:'超载破甲'};
if(((aW||aI)&&bT)||(aT&&(bW||bI)))return {ic:'🌊⚡',nm:'沧海惊雷·感电狂澜',elem:'thunder',mult:baseM+0.10,healR:healR,isOverload:false,tag:'感电扩散'};
if(aDrg&&bDrg)return {ic:'🐉🔥',nm:'双龙耀世·焚天裂空',elem:'fire',mult:+(baseM*1.12).toFixed(2),healR:healR,isOverload:false,tag:'真龙威压'};
if(aBl&&bBl)return {ic:'⚔️',nm:'绯刃交错·绝命连闪',elem:'',mult:+(baseM*1.12).toFixed(2),healR:healR,isOverload:false,tag:'弱点暴击'};
return {ic:isPartner?'🌹':'✨',nm:isPartner?'誓约连携终结':'羁绊连携终结',elem:'',mult:baseM,healR:healR,isOverload:false,tag:''};
}

function getTimePhase(timeStr,locStr,envStr){
var place=(locStr||'')+' '+(envStr||'');
if(/魔境|黑曜|夜宴|绯月|苍月|紫雾|排水道|墓穴|地穴|溶洞|地下|矿洞|矿窟|水闸|碑廊|寒窟|地牢|深渊|血狱|王陵|归墟|夜|暗渠|裂梦|室内|酒馆|大殿|船舱|暗市|沙龙|堡内|暖廊|宫殿|书库|工坊/.test(place))return 'night';
var hm=String(timeStr||'').match(/(\d{1,2}):\d{2}/);
if(!hm)return 'normal';
var h=parseInt(hm[1],10);
if(h>=19||h<6)return 'night';
if(h>=6&&h<18){
if(/阴|微雨|暴雨|雷暴|海雾|飞雪|暴雪|沙暴|阴天|下雨|浓雾|大雪/.test(String(timeStr||'')+' '+place))return 'cloudy_sun';
return 'sun';
}
return 'normal';
}
function isRangerJob(u){return baseJob((u&&u.job)||'').replace(/^圣·/,'')==='游侠';}
function isRangedUnit(u){if(!u)return false;if(u.dragonForm&&isDragon(u.race))return false;var bj=baseJob(u.job||'').replace(/^圣·/,'');if(bj==='游侠'||bj==='法师'||bj==='咒术师')return true;if(bj==='祭司'&&getBranch(u)!=='战牧惩戒')return true;return /弓|弩|铳/.test(u.weapon||'');}
function isFrontlineAlly(u){return !!(u&&u.active&&u.status==='alive'&&u.hp>0&&(!isRangedUnit(u)||u.defending));}
function isRangedStrike(a,sk){
  if(sk){
    var sn=String(sk.name||''),tp=String(sk.type||'');
    if(/舰炮|矢|箭|射|狙|弹|弩|铳|贯风|流矢|连射|齐射|箭雨|光束|射线|流星|雷链|炮|激光|吐息|龙息|天坠|神罚|火球|火雨|风暴|漩涡|迷雾|领域|咏叹|毒雾|孢雾|音波|尖啸|哀嚎|飞吻|低语|凝视|咒|印|枷锁|牢笼|陨/.test(sn))return true;
    if(/挥击|重斩|裂甲|碎甲|破锋|断岳|劈|斩|刺|突|砸|重锤|撞|踢|抓|爪|咬|撕|鞭|盾|猛击|横扫|连斩|影袭|封喉|剑舞|华尔兹|贯阵|长枪|长矛|冲锋|俯冲|扑|拳|绞杀|背刺|铁蹄|寒触|血爪|战锤|贯枪/.test(sn))return false;
    if(/魔法|大魔法|咒术|神术|龙息/.test(tp))return true;
    if(/基础|战技|龙技|武器|魔皇技|狱血技/.test(tp))return !!(a&&/弓|弩|铳/.test(String(a.weapon||'')));
  }
  return !!(a&&isRangedUnit(a));
}
function getRangedCoverEvade(st,u){if(!st||!u||!isRangedUnit(u)||st.allies.indexOf(u)===-1)return 0;var hasFront=st.allies.some(function(x){return x.id!==u.id&&isFrontlineAlly(x);});if(!hasFront)return 0;return isRangerJob(u)?0.18:0.10;}
function getLockedAmbushRoll(mesId,raw){
var aKey='eld_bt_amb_v1_'+mesId+'_'+hash(raw||'');
try{
var sv=parseInt(_btLsGet(aKey)||'',10);
if(!isNaN(sv)&&sv>=1&&sv<=100)return sv;
}catch(e){}
var rv=1+Math.floor(Math.random()*100);
try{
_btLsSet(aKey,String(rv));
var ks=[];
for(var i=0;i<topWin.localStorage.length;i++){var k=topWin.localStorage.key(i);if(k&&k.indexOf('eld_bt_amb_v1_')===0&&k!==aKey)ks.push(k);}
if(ks.length>6)ks.slice(0,ks.length-6).forEach(function(k){_btLsDel(k);});
}catch(e){}
return rv;
}
function initSt(mesId,ps,raw){
var s=getStat(mesId),lv=Number(s.等级)||1,jb=s.职业||'未认证',v=calcVitals(lv,jb,s.种族||'');
var hp=s.生命&&s.生命.当前!=null?Number(s.生命.当前):v.hp,mhp=s.生命&&s.生命.上限!=null?Number(s.生命.上限):v.hp;
var mp=s.魔力&&s.魔力.当前!=null?Number(s.魔力.当前):v.mp,mmp=s.魔力&&s.魔力.上限!=null?Number(s.魔力.上限):v.mp;
var itemsRaw=Array.isArray(s.随身物品)?s.随身物品:[];
var itemTxt=itemsRaw.join(' ');
var isPlHunter=!isWitcherBanRace(s.种族)&&((baseJob(jb)==='猎魔人')||(!isHoly(jb)&&!isVampire(s.种族,'')&&/猎魔人|猎魔徽|狼学派|猫学派|狮鹫学派|熊学派|血猎|狩魔人|绯月狩王|见习夜哨/.test(itemTxt+' '+(s.种族||'')+' '+(s.状态||'')+' '+(s.副手||''))));
var plSpirits=parseSpirits(s.灵体,s.状态,s.种族);
var plSpAura=calcSpiritAura(plSpirits);
var plPosAngel=plSpAura.angN>0;
var plPosDemon=plSpAura.demN>0;
var plSunImmune=/白昼豁免/.test(itemTxt+' '+(s.状态||''));
var plSunSafe=plSunImmune||/遮阳伞|暗影潜行斗篷|夜雾防晒|防晒/.test(itemTxt+' '+(s.防具||'')+' '+(s.状态||''));
var plFeats=Array.isArray(s.专长)?s.专长.slice():[],plCrafts=Array.isArray(s.副职)?s.副职:[];
var hasAlc2=plCrafts.some(function(x){return /炼金|药剂/.test(x)&&/匠师|大师|宗师/.test(x);});
var hasTec2=plCrafts.some(function(x){return /技师|魔导匠|魔导大师|魔导宗师/.test(x)&&/匠师|大师|宗师/.test(x);});
var isPup=/傀儡术士/.test(s.种族||''),pupCd=/傀儡反噬虚弱/.test(s.状态||'');
var pCurExp=parseInt(String(s.经验!=null?s.经验:0),10)||0;
var al=[mkU({id:'player_main',name:pName(),roleTag:'主',lv:lv,curExp:pCurExp,race:s.种族||'纯血人族',job:jb,weapon:s.武器||'空手',offhand:s.副手||'无',armor:s.防具||'无',barding:s.马铠||'无',acc:s.饰品||'无',skills:Array.isArray(s.技能)&&s.技能.length?s.技能.slice():['【基础】全力挥击(3MP)'],feats:plFeats,silentLeft:plFeats.some(function(x){return String(x).indexOf('法术默发')!==-1;})?2:0,hp:hp,maxHp:mhp,mp:mp,maxMp:mmp,origHp:hp,origMp:mp,isPuppeteer:isPup,puppetCd:pupCd,puppetMode:(isPup&&!pupCd)?'puppet':'body',bombMaster:(hasAlc2&&hasTec2),active:true,manual:true,acted:false,isHunter:isPlHunter,posAngel:plPosAngel,posDemon:plPosDemon,spirits:plSpirits,spiritAura:plSpAura,cloneT:0,cloneUsed:false,sunSafe:plSunSafe,sunImmune:plSunImmune,status:hp>0?'alive':'dead'})];
var awayNames=[];
[['伴侣','侣'],['队友','友'],['仆从','仆'],['奴隶','奴'],['坐骑','骑']].forEach(function(x){
(Array.isArray(s[x[0]])?s[x[0]]:[]).forEach(function(str){
var m=parseMember(str,x[1],s.时间||'');
if(!m)return;
if(!m.present){awayNames.push(m.name+(m.awayLoc?'('+m.awayLoc+')':''));return;}
if(ps.mode==='endure'||(ps.mode==='spar'&&ps.enemies.length<=1))m.active=false;
al.push(m);
});
});
var bag={};itemsRaw.forEach(function(it){var k=String(it||'').trim(),q=k.match(/^(.+?)\s*[×xX*]\s*(\d+)$/);if(q){var bn=cleanItem(q[1]);if(POTS[bn])bag[bn]=(bag[bn]||0)+(parseInt(q[2],10)||1);}else{var cn=cleanItem(k);if(POTS[cn])bag[cn]=(bag[cn]||0)+1;}});
var tp=getTimePhase(s.时间,s.所在地,ps.env);
var modeIntro=ps.mode==='endure'?('🛡️ 【接招考验 · 撑过 '+ps.targetRounds+' 招】攻击已锁定！请灵活运用【架势防御(0MP)】、护盾、治愈与闪避撑满 '+ps.targetRounds+' 回合！'):ps.mode==='spar'?'🥋 【切磋比武 · 点到为止】禁用致死毒弹与俘虏，双方血量锁 1 HP，高阶对手自动【强者收力】！':'⚔️ 交锋开始！点击右侧敌方切换集火；全模式可用【🛡️ 架势防御(0MP)】；随行伴侣享75%誓约援护与×3.0连携！';
var initLog=[modeIntro];
var woundedEn=ps.enemies.filter(function(e){return e.hp<e.maxHp;});
if(woundedEn.length)initLog.push('🩸 战前伤势同步：'+woundedEn.map(function(e){return '['+e.name+'] '+e.hp+'/'+e.maxHp;}).join('、'));
if(tp==='night')initLog.push('🌙 当前处于暗夜/阴影环境：血族激活【夜幕加持 +15%伤】！');
else if(tp==='sun')initLog.push('☀️ 当前为白昼晴/多云露天直射阳光：无遮阳血族每回合末受【烈日灼烧 -10%HP】！撑伞/防晒装可挡灼烧但仍留 -15% 倦怠。');
else if(tp==='cloudy_sun')initLog.push('☁️ 当前为白昼阴/雨/雾/雪遮蔽天气：血族免除烈日灼烧掉血，但仍保留【烈日倦怠 -15%伤】（Lv.38+真祖撑伞免倦怠）。');
var _firstEnW=ps.enemies&&ps.enemies[0];
al.forEach(function(wu){
if(!isWitcher(wu))return;
wu.witcherBlade=(_firstEnW&&isWitcherSilverTarget(_firstEnW))?'silver':'steel';
if(getWitcherSchool(wu)==='熊学派')wu.adrenaline=1;
});
if(isWitcher(al[0])){
var _wSch=getWitcherSchool(al[0]),_wInt=Math.round(getWitcherSignIntensity(al[0])*100);
initLog.push('🐺 【猎魔人战备 · 双剑五印】已自动拔出'+(al[0].witcherBlade==='silver'?'【🥈猎魔银剑（克魔/暗夜+35%）】':'【⚔️猎魔钢剑（克凡人/野兽+18%）】')+'（0回合自由切刃）｜副手五法印消耗⚡活力值（强度+'+_wInt+'%·怒意施印/不死之心就绪'+(_wSch?'·'+_wSch:'')+'）！');
}
al.concat(ps.enemies).forEach(function(au){if(!au.baseMaxHp)au.baseMaxHp=au.maxHp;if(!au.baseMaxMp)au.baseMaxMp=au.maxMp;});
al.concat(ps.enemies).forEach(function(au){
var sa=au.spiritAura;
if(sa&&sa.hpMpB>0){
var _ahb=Math.round(au.baseMaxHp*sa.hpMpB),_amb=Math.round(au.baseMaxMp*sa.hpMpB);
au.maxHp+=_ahb;au.hp=Math.min(au.maxHp,au.hp+_ahb);au.maxMp+=_amb;au.mp=Math.min(au.maxMp,au.mp+_amb);
}
});
if(plSpirits.length){
var _sa0=plSpAura,_spNms=plSpirits.map(function(x){return (x.kind==='angel'?'⚙️':'😈')+x.name+'(♥'+x.aff+')';}).join('、');
var _spParts=['全伤+'+Math.round(_sa0.dmgB*100)+'%'];
if(_sa0.hpMpB>0)_spParts.push('战内血蓝+'+Math.round(_sa0.hpMpB*100)+'%');
if(_sa0.mitB>0)_spParts.push('减伤+'+Math.round(_sa0.mitB*100)+'%');
if(_sa0.healInB>0)_spParts.push('受疗+'+Math.round(_sa0.healInB*100)+'%');
if(_sa0.vsDarkB>0)_spParts.push('克暗+'+Math.round(_sa0.vsDarkB*100)+'%');
if(_sa0.critB>0)_spParts.push('暴击+'+Math.round(_sa0.critB*100)+'%');
if(_sa0.penB>0)_spParts.push('穿甲+'+Math.round(_sa0.penB*100)+'%');
if(_sa0.drainB>0)_spParts.push('吸血'+Math.round(_sa0.drainB*100)+'%');
var _spWarn=_sa0.demN>0?('｜⚠️代价：受圣光/银/天使痛击+'+Math.round(_sa0.holyWeak*100)+'%'+(_sa0.holyHealPen>0?'·圣疗-'+Math.round(_sa0.holyHealPen*100)+'%':'')):'';
var _spMix=_sa0.mixed?'（光暗混居×0.80内耗）':'';
initLog.push('✨ 【灵体共鸣('+plSpirits.length+'/4)】'+_spNms+_spMix+'：'+_spParts.join(' · ')+_spWarn+(lv>=30?'｜🛡️Lv.30+常驻显形护主就绪':'')+'！');
}
if(awayNames.length)initLog.push('📍 未在场留守成员未进入战线：'+awayNames.join('、'));
if(al[0].wUnworn||al[0].aUnworn)initLog.push('⚠️ 检测到部分装备处于【未穿戴】状态（战中可耗1回合点击【⚔️ 披甲拔剑】紧急武装）！');
if((!al[0].wUnbrk&&al[0].wDur<=30)||(!al[0].aUnbrk&&al[0].aDur<=30)||(isCentaur(al[0])&&!al[0].bUnbrk&&al[0].bDur<=30))initLog.push('🔧 警告：装备耐久濒危（<30%性能×0.6且耗蓝+20%，0%彻底破损禁用装备技）！');
if(plFeats.length)initLog.push('✦ 构筑生效：'+plFeats.join('、'));
al.forEach(function(au){if(!au.baseMaxHp)au.baseMaxHp=au.maxHp;if(!au.baseMaxMp)au.baseMaxMp=au.maxMp;if(au.accMod&&au.accMod.hpB>0){var accHb=Math.max(3,Math.round(au.maxHp*au.accMod.hpB));au.maxHp+=accHb;if(au.hp>0)au.hp=Math.min(au.maxHp,au.hp+accHb);}});
ps.enemies.forEach(function(eu){if(!eu.autoGeared&&eu.accMod&&eu.accMod.hpB>0&&eu.maxHp>0){var ehb=Math.max(3,Math.round(eu.maxHp*eu.accMod.hpB));eu.maxHp+=ehb;if(eu.hp>0)eu.hp=Math.min(eu.maxHp,eu.hp+ehb);}});
if(al[0].accMod&&al[0].accMod.tags&&al[0].accMod.tags.length)initLog.push('💍 饰品宝石生效：'+al[0].accMod.tags.join(' · '));
if(isPup){if(pupCd)initLog.push('🎭 【傀儡反噬虚弱 CD】24h 内无法召出傀儡，真身参战全体伤 -25% 且禁用职业技能！');else initLog.push('🎭 【傀儡出战态】魂丝替身继承全部数值与职业技能（全伤 -50%，禁用真身行囊；碎裂免死但扣真身 50% HP/MP 并进 24h CD）。');}
if(hasAlc2&&hasTec2)initLog.push('✦ 联合进阶【爆裂炼金炮手】生效：投掷爆弹/散弹/强酸伤害额外 +20%！');
if(hasFeat(al[0],'破绽洞察')&&ps.enemies.length){var fiT=ps.enemies.find(function(e){return e.rank.indexOf('首领')!==-1||e.rank.indexOf('精英')!==-1;})||ps.enemies[0];if(fiT){fiT.marked=true;fiT.freeInterrupt=true;initLog.push('👁️ 【破绽洞察】开战自动标记 ['+fiT.name+']（全队对其伤+15%且首次破招必中）！');}}
if(isCrossClassWeapon(al[0].job,al[0].weapon,al[0].race))initLog.push('⚠️ 【跨职持械惩罚】当前武器 ['+al[0].weapon+'] 不符合 ['+al[0].job+'] 准入，倍率强制降至 ×0.65 且禁用【武器】技与分支克制！');
var drgAuto=[];
if(isDragon(al[0].race)&&/龙化|巨龙形态|真龙形态|完全体巨龙/.test((s.状态||'')+' '+ps.env)){al[0].dragonForm=true;drgAuto.push(al[0].name+'(龙鳞'+Math.round(dragonScaleMit(al[0].lv||1)*100)+'%)');}
if(ps.initDragon&&ps.initDragon!=='无'){
var dToks=ps.initDragon.split(/[、,，;；/]/).map(function(x){return x.trim();}).filter(Boolean);
var allDrgFlag=dToks.some(function(x){return /全龙|全部真龙|全员龙化/.test(x);});
al.concat(ps.enemies).forEach(function(u){
if(!isDragon(u.race)||u.hp<=0)return;
var hit=allDrgFlag||dToks.some(function(tk){return (u.id==='player_main'&&/^(?:主角|我|自己)$/.test(tk))||u.name===tk||u.name.indexOf(tk)!==-1||tk.indexOf(u.name)!==-1;});
if(hit&&!u.dragonForm){u.dragonForm=true;drgAuto.push(u.name+'(龙鳞'+Math.round(dragonScaleMit(u.lv||1)*100)+'%)');}
});
}
ps.enemies.forEach(function(e){var _eTag=e.name+'(龙鳞'+Math.round(dragonScaleMit(e.lv||1)*100)+'%)';if(e.dragonForm&&drgAuto.indexOf(_eTag)===-1&&drgAuto.indexOf(e.name)===-1)drgAuto.push(e.name+'(敌·龙鳞'+Math.round(dragonScaleMit(e.lv||1)*100)+'%)');});
if(drgAuto.length)initLog.push('🐉 【战前龙化自动同步】已处于巨龙形态（五阶龙鳞+×0.70双抗，免手动切换）：'+drgAuto.join('、')+'！');
var _zone=ps.zone||'land',_ship=null;
if(_zone==='sea'){var _autoS=autoShipFromStat(s);_ship=parseShipSpec(ps.shipLine)||_autoS||{name:'当前座舰',shipCount:1,hp:800,maxHp:800,effCannons:2,totalCannons:2,cannonTier:'凡铁',hullTier:'加固橡木',hullMit:0.25,modsRaw:'',hasHelm:false,hasGunner:false,shield:0,firedThisRound:false,useSpecial:false};if(_autoS&&!_ship.modsRaw&&_autoS.modsRaw)_ship.modsRaw=_autoS.modsRaw;if(_autoS&&!_ship.hasHelm&&_autoS.hasHelm)_ship.hasHelm=true;if(_autoS&&!_ship.hasGunner&&_autoS.hasGunner)_ship.hasGunner=true;var _estAll=(Array.isArray(s.不动资产)?s.不动资产.join(' '):String(s.不动资产||''));if(/太古海神灯塔|深海珊瑚灯塔|太古星帆核心/.test(_estAll)&&_ship.maxHp>0){var _lhSh=Math.round(_ship.maxHp*0.20);_ship.shield=(_ship.shield||0)+_lhSh;var _wNm=/太古星帆核心/.test(_estAll)?'太古星帆核心':'太古海神灯塔';initLog.push('🗼✨ 【奇观 · '+_wNm+'】远洋庇佑启动，['+_ship.name+'] 开局自动获得 '+_lhSh+' 点船体护盾（20%）！');}if(/太古星帆核心/.test(_estAll)){_ship.starSailCore=true;initLog.push('⛵✨ 【奇观 · 太古星帆核心】激活，本战全舰炮威力 +30%！');}initLog.push('⚓ 【海战 · 船体守护模式】['+_ship.name+'] 船体 '+_ship.hp+'/'+_ship.maxHp+'（减伤'+Math.round(_ship.hullMit*100)+'%）｜有效火炮 '+_ship.effCannons+'/'+_ship.totalCannons+' 门（'+_ship.cannonTier+'）！敌方优先必攻船体，主角或手动队友可消耗本回合行动下令全炮齐发！');}
else if(_zone==='underwater'){initLog.push('🌊 【水下独立战区】人鱼/海族与避水神器0惩罚（水法+15%）；持避水道具闪-10%/伤-15%/弓火爆-40%；无避水裸潜命中-25%/闪-25%/伤-30%且每回合末【溺水-8%HP】！');}
var _shellCnt=0;itemsRaw.forEach(function(it){var sm=String(it||'').match(/重型魔导舰炮弹(?:\s*[×xX*]\s*(\d+))?/);if(sm)_shellCnt+=(parseInt(sm[1],10)||1);});
var iPh=(ps.mode==='lethal'?(ps.initPhase||'front'):'front');
var _tMod=getTerrainMod(s,ps);if(_tMod)initLog.push('🌐 地域/天象词条：'+_tMod.lbl);
var stObj={round:1,env:ps.env,terrainMod:_tMod,mode:ps.mode,zone:_zone,ship:_ship,shipSunkPending:false,specialShells:_shellCnt,bagRawText:itemTxt,holdBack:false,gameTime:String(s.时间||''),initPhase:iPh,ambushStrikeReady:false,ambushTargetId:'',ambushNote:'',mountedId:'',mounts:{},mountPick:{},targetRounds:ps.targetRounds,awayNames:awayNames,timePhase:tp,yrdenT:0,yrdenPow:0,yrdenLv:lv,allies:al,enemies:ps.enemies,enemyLegion:ps.enemyLegion,allyLegion:ps.allyLegion,lockId:ps.enemies.length?ps.enemies[0].id:(ps.enemyLegion?'enemy_legion':''),ctrlId:'player_main',potionTargetId:'player_main',potions:bag,usedPotions:[],stolenLoot:{g:0,s:0,sh:0,r:0},stolenByEnemy:{},stolenItems:[],bondUsed:false,profBase:{},profBattleCnt:{},profGains:{},profBreakthroughs:[],logs:initLog,replay:[],_logCursor:initLog.length,includeReplay:true,ended:false,outcome:''};
var rawMtLine=(ps.initMount&&ps.initMount!=='无')?ps.initMount:(/骑乘中|骑乘着|正在骑乘|马上|龙背上/.test(s.状态||'')?'__AUTO__':'');
if(rawMtLine){
var mtSpecs=rawMtLine==='__AUTO__'?['__AUTO__']:rawMtLine.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
function findMountUnitByToken(tk){
if(tk==='__AUTO__'){
var cands=al.slice(1).filter(function(x){return x.hp>0&&(isHorse(x)||isWyvern(x.race)||x.roleTag==='骑'||(isDragon(x.race)&&x.dragonForm)||isCentaur(x));});
return cands.length===1?cands[0]:null;
}
var exact=al.find(function(x){return x.hp>0&&((x.id==='player_main'&&/^(?:主角|我)$/.test(tk))||x.name===tk||x.name.indexOf(tk)!==-1||tk.indexOf(x.name)!==-1);});
if(exact)return exact;
if(/战马|骏马|挽马|夜魇|马匹|坐骑|马/.test(tk))return al.slice(1).find(function(x){return x.hp>0&&(isHorse(x)||x.roleTag==='骑');})||null;
if(/飞龙|地行龙|亚龙/.test(tk))return al.slice(1).find(function(x){return x.hp>0&&isWyvern(x.race);})||null;
if(/人马/.test(tk))return al.find(function(x){return x.hp>0&&isCentaur(x);})||null;
if(/真龙|巨龙|龙/.test(tk))return al.find(function(x){return x.hp>0&&isDragon(x.race);})||null;
return null;
}
mtSpecs.forEach(function(sp){
var wantAll=false,riderToks=null,mtTok=sp;
var arrowM=sp.match(/^(.+?)(?:->|→|登|骑乘|乘)(.+)$/);
var parenM=sp.match(/^([^（(]+)[（(]([^）)]+)[）)]$/);
if(parenM){mtTok=parenM[1].trim();var rIn=parenM[2].trim();if(/全员|全部|所有/.test(rIn))wantAll=true;else riderToks=rIn.split(/[、,，/]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(arrowM){var lhs=arrowM[1].trim(),rhs=arrowM[2].trim();mtTok=rhs;if(/全员|全部|所有/.test(lhs))wantAll=true;else riderToks=lhs.split(/[、,，/]/).map(function(x){return x.trim();}).filter(Boolean);}
var imT=findMountUnitByToken(mtTok);
if(!imT)return;
imT.active=true;
if(isDragon(imT.race)&&!imT.dragonForm){imT.dragonForm=true;}
var bm0=canBeMounted(stObj,imT);
if(!bm0.ok){if(bm0.reason)initLog.push('⚠️ ['+imT.name+'] 战前骑乘校验未通过：'+bm0.reason+'！');return;}
var toBoard=[];
if(wantAll){toBoard=al.filter(function(x){return x.id!==imT.id&&x.active&&x.hp>0;});}
else if(riderToks&&riderToks.length){
riderToks.forEach(function(rt){
var ru=al.find(function(x){return x.id!==imT.id&&x.hp>0&&((x.id==='player_main'&&/^(?:主角|我)$/.test(rt))||x.name===rt||x.name.indexOf(rt)!==-1||rt.indexOf(x.name)!==-1);});
if(ru&&toBoard.indexOf(ru)===-1){ru.active=true;toBoard.push(ru);}
});
}else if(imT.id!=='player_main'){toBoard=[al[0]];}
var boarded=[];
toBoard.forEach(function(ru){
var chkR=canUnitRideMount(stObj,ru,imT);
if(chkR.ok){if(!stObj.mounts[imT.id])stObj.mounts[imT.id]=[];stObj.mounts[imT.id].push(ru.id);boarded.push(ru.name);}
});
cleanMounts(stObj);
if(boarded.length){
var g0=getMountGroup(stObj,imT.id);
initLog.push('🏇 【开战骑乘态 · 免耗回合】['+boarded.join('、')+'] 已骑乘 ['+imT.name+']（'+boarded.length+'/'+bm0.cap+'人｜免伤+'+Math.round(g0.dmgRed*100)+'% · 闪避+'+Math.round(g0.evade*100)+'% · 等量初始伤各自防具结算）！');
}
});
}
if(iPh==='ambush_try'){
if(woundedEn.length){
iPh='front';stObj.ambushNote='【防双重白嫖·残血转正面】';
initLog.push('⚠️ 【防双重白嫖锁】检测到敌方开战前已残血，视为偷袭一击已于正文结算，本次交锋强制转为【正面交锋】！');
}else{
var pl0=al[0],maxEnLv=ps.enemies.reduce(function(m,e){return Math.max(m,e.lv||1);},ps.enemyLegion?ps.enemyLegion.lv:1);
var lvDiff=maxEnLv-pl0.lv;
if(lvDiff>=5){
iPh='surprised';stObj.ambushNote='【偷袭高阶识破·反遭遇袭】';
initLog.push('🚨 【潜行检定强制识破 · 阶位碾压！】敌方存在高出主角 '+lvDiff+' 级的强者（≥5级成功率锁死 0%），尚未摸近已被神念/杀气锁定，偷袭企图直接反转为【遇袭伏击】！');
}else{
var sChance=40,sParts=['基础40%'];
var isRangedAmb=(isRangerJob(pl0)||/弓|弩|铳/.test(pl0.weapon||''));
if(isRangedAmb){sChance+=25;sParts.push('远程狙击+25%');if(getBranch(pl0)==='苍穹狙击'){sChance+=5;sParts.push('苍穹狙击+5%');}}
else if(/刺客/.test(pl0.job||'')){sChance+=20;sParts.push('刺客潜行+20%');}
if((Array.isArray(pl0.skills)&&pl0.skills.some(function(x){return /暗影潜行|影幕隐匿|猫步疾影/.test(x);}))||/暗影潜行|夜雾|夜行/.test(pl0.armor||'')||/猫裔|暗精灵|魅魔|血族/.test(pl0.race||'')){sChance+=15;sParts.push('隐匿/夜裔+15%');}
if(hasFeat(pl0,'影隼灵瞳')||hasFeat(pl0,'破绽洞察')){sChance+=10;sParts.push('敏锐专长+10%');}
if(tp==='night'){sChance+=10;sParts.push('暗夜+10%');}
if(pl0.aIsHeavy||/重甲|板甲|重胸甲|塔盾/.test(pl0.armor||'')){if(/疾步迅影|轻盈/.test(pl0.armor||'')){sChance-=5;sParts.push('迅影/轻盈重甲-5%');}else{sChance-=25;sParts.push('重甲-25%');}}
if(/疾步迅影/.test(pl0.armor||'')){sChance+=12;sParts.push('疾步迅影+12%');}
if(hasFeat(pl0,'三只手')){sChance+=12;sParts.push('三只手+12%');}
if(/发条侦察雀/.test(itemTxt)){sChance+=10;sParts.push('侦察雀+10%');}
if(/消音猎靴/.test(itemTxt+' '+(pl0.armor||''))){sChance+=10;sParts.push('消音猎靴+10%');}
if(getMountInfo(stObj,pl0).mounted||isGiant(pl0)){sChance-=30;sParts.push('骑乘/巨躯-30%');}
if(al.filter(function(x){return x.active&&x.hp>0;}).length>=3){if(isRangedAmb)sParts.push('远距架箭免多人惩罚');else{sChance-=15;sParts.push('≥3人摸近-15%');}}
if(tp==='sun'){if(isRangedAmb){sChance-=10;sParts.push('白昼远狙-10%');}else{sChance-=20;sParts.push('白昼露天-20%');}}
if(lvDiff>0){sChance-=lvDiff*12;sParts.push('敌高'+lvDiff+'级-'+lvDiff*12+'%');}
if(ps.enemies.some(function(e){return e.rank.indexOf('首领')!==-1;})){sChance-=15;sParts.push('首领警觉-15%');}
if(ps.enemies.some(function(e){return (Array.isArray(e.skills)&&e.skills.some(function(sx){return /魔力感知|破绽嗅探/.test(sx);}))||hasFeat(e,'破绽洞察')||/猫裔|犬裔/.test(e.race||'')||isDragon(e.race);})){sChance-=20;sParts.push('敌方反侦察-20%');}
if(ps.enemyLegion&&ps.enemyLegion.count>0&&!ps.enemies.length){sChance-=25;sParts.push('大军警戒-25%');}
sChance=Math.max(5,Math.min(85,sChance));
var aRoll=getLockedAmbushRoll(mesId,raw);
if(aRoll<=sChance){
iPh='ambush';stObj.ambushStrikeReady=true;stObj.ambushTargetId='';stObj.ambushNote=(isRangedAmb?'【远程狙击得手(':'【潜行偷袭成功(')+aRoll+'/'+sChance+'%)】';
initLog.push((isRangedAmb?'🏹 【远程先手狙击成功！】':'🗡️ 【潜行偷袭检定成功！】')+'（掷骰 '+aRoll+'/100 ≤ 成功率 '+sChance+'%｜'+sParts.join(' · ')+'｜本场锁骰防刷）仅主角 R1 首击伤 +20% 且仅令所击中主目标 R1【惊愕失衡】无法反击，其余敌方仓促应战伤 -20%！');
}else if(aRoll>=91){
if(isRangedAmb){iPh='front';stObj.ambushNote='【远狙偏靶转正面('+aRoll+'/91+)】';initLog.push('🏹 【远程狙击偏靶 · 转为正面！】（掷骰 '+aRoll+'/100 ≥ 91｜成功率 '+sChance+'%｜'+sParts.join(' · ')+'）放箭惊动敌阵但身处安全射程之外，免遭贴脸反伏击，转为【正面交锋】！');}
else{iPh='surprised';stObj.ambushNote='【潜行大失败反遭遇袭('+aRoll+'/91+)】';initLog.push('🚨 【潜行检定大失败 · 反遭设伏！】（掷骰 '+aRoll+'/100 ≥ 91｜成功率 '+sChance+'%｜'+sParts.join(' · ')+'｜本场锁骰防刷）行迹彻底暴露反被敌方抢先突袭，直接反转为【遇袭伏击】！');}
}else{
iPh='front';stObj.ambushNote='【潜行暴露转正面('+aRoll+'/'+sChance+'%)】';
initLog.push('👀 【潜行检定暴露 · 转为正面！】（掷骰 '+aRoll+'/100 ＞ 成功率 '+sChance+'%｜'+sParts.join(' · ')+'｜本场锁骰防刷）脚步或气息提前败露，敌方迅速拔械戒备，转为【正面交锋】！');
}
}
}
}
stObj.initPhase=iPh;
if(iPh==='surprised')initLog.push('⚠️ 【死斗遇袭 · 敌方伏击！】敌方抢先发动突袭！随后第 1 回合我方全员【受惊失衡】禁用一切攻击与伤害技能（仅可防御/闪避/护盾/治疗/披甲/用药），第 2 回合恢复正常！');
stObj._logCursor=initLog.length;
if(iPh==='surprised'){
var hasAlert=(Array.isArray(al[0].skills)&&al[0].skills.some(function(x){return /魔力感知|破绽嗅探/.test(x);}))||hasFeat(al[0],'破绽洞察')||/猫裔|犬裔/.test(al[0].race||'');
if(hasAlert)stObj.logs.push('👁️ 【敏锐警觉】依靠魔力感知/破绽洞察或敏锐直觉，本次遇袭突袭伤害减免 25%！');
stObj._surpriseWave=true;
enTurn(stObj,stObj.logs);
stObj._surpriseWave=false;
chkEnd(stObj);
}
return stObj;
}
function calcDmg(st,a,t,sk,sc,isShared){
if(st.mode==='lethal'&&t.lv-a.lv>=10)return 1;
if(st.mode!=='lethal'&&String(a.id||'').indexOf('en_')===0&&a.lv-t.lv>=5){
var softD=Math.round(t.maxHp*(0.18+Math.random()*0.10)*(sc||1));
if(t.defending)softD=Math.round(softD*0.5);
return Math.max(2,softD);
}
var bs=useMag(a,sk)?magAtk(a.lv,a.job,a.race):(getBranch(a)==='战牧惩戒'?Math.max(baseAtk(a.lv,a.job,a.race),magAtk(a.lv,a.job,a.race)):baseAtk(a.lv,a.job,a.race)),wm=effWMult(a);
var sm=getStyleMod(st,a,t,sk);
var r=bs*wm*(sk?sk.mult:1)*(sc||1)*sm.m;
var _addB=0;
if(a.atkBuff&&(!sk||/基础|战技|武器|龙技/.test(sk.type)))_addB+=0.25;
if(a.boost&&a.boost>1)_addB+=(a.boost-1);
if(t.marked)_addB+=0.15;
if(t.unbalancedT>0)_addB+=0.15;
if(a.shieldBashBoost&&(!sk||!isMagicStrike(a,sk))){var _sbT=a.shTier==='圣遗'||a.shTier==='狱'?0.30:(a.shTier==='史诗'?0.25:(a.shTier==='魔导'?0.20:0.15));_addB+=_sbT;}
if(a.shieldCounter>0&&(!sk||!isMagicStrike(a,sk))){_addB+=0.30;}
if(a.offKind==='tome'&&!isTwoHandWeapon(a.weapon)&&a.offMagB>0&&useMag(a,sk)){_addB+=a.offMagB;}
if(hasFeat(a,'魔力过载脉')&&sk&&/魔法|大魔法|咒术/.test(sk.type||'')){_addB+=0.18;}
if(hasFeat(a,'夜行孤蝠')){if(isNightOrDarkEnv(st))_addB+=0.15;else if(st&&st.timePhase==='sun')r*=0.90;}
if(hasFeat(a,'花言巧语')&&!useMag(a,sk)){r*=0.92;}
if(isHoly(a.job)&&isDark(t.race,t.name)&&!isInfernoRace(t.race,t.job))r*=1.35;
if(a.oilHoly&&isDark(t.race,t.name)&&!isInfernoRace(t.race,t.job))_addB+=0.30;
if(a.oilSilver&&isNightCreature(t.race,t.name))_addB+=0.30;
if(isWitcher(a)){
var _wSchC=getWitcherSchool(a);
if((a.adrenaline||0)>0)_addB+=(a.adrenaline*0.08);
if(_wSchC==='狼学派')_addB+=0.08;
if(a.thunderBuff&&(!sk||!isMagicStrike(a,sk)))_addB+=0.25;
if(a.oilWitcher&&(!sk||!isMagicStrike(a,sk))){
var _wSilT=isWitcherSilverTarget(t);
if((a.witcherBlade==='silver'&&_wSilT)||(a.witcherBlade!=='silver'&&!_wSilT))_addB+=0.25;
}
if((a.toxicity||0)>=25&&a.toxicity<=75)_addB+=(Math.floor(a.toxicity/25)*0.04);
}
if(isVampire(a.race,a.name)){
if(a.sunBurn||a.sunBurnT>0)r*=0.8;
else if(st.timePhase==='night')_addB+=0.15;
else if((st.timePhase==='sun'||st.timePhase==='cloudy_sun')&&!a.sunImmune){
if(st.timePhase==='sun'&&!a.sunSafe)r*=0.85;
else if(a.lv<38){var sfPen=0.15*(a.accMod&&a.accMod.sunHalf?0.5:1);r*=(1-sfPen);}
}
}
var wOk=(!a.wUnworn&&a.wDur>0),actWMult=wOk?wMult(a.weapon):0.8;
var enchObj=getEnch(a,t,sk);if(enchObj.m>=1)_addB+=(enchObj.m-1);else r*=enchObj.m;
var aAcc=a.accMod;
if(aAcc){
if(aAcc.allB>0)_addB+=aAcc.allB;
var isMagSk=useMag(a,sk),elA=getAtkElem(a,sk);
if(aAcc.physB>0&&(!isMagSk||elA==='fire'))_addB+=aAcc.physB;
if(aAcc.magB>0&&(isMagSk||elA==='ice'||elA==='water'))_addB+=aAcc.magB;
if(aAcc.vsNight>0&&isNightCreature(t.race,t.name))_addB+=aAcc.vsNight;
if(aAcc.vsDark>0&&isDark(t.race,t.name))_addB+=aAcc.vsDark;
}
var aSyn=a.raceSyn;
if(aSyn&&aSyn.tag){
if(aSyn.allB>0)_addB+=aSyn.allB;
var isMagS2=useMag(a,sk);
if(aSyn.physB>0&&!isMagS2)_addB+=aSyn.physB;
if(aSyn.magB>0&&isMagS2)_addB+=aSyn.magB;
if(aSyn.vsDark>0&&(isDark(t.race,t.name)||/圣技/.test(sk?sk.type:'')))_addB+=aSyn.vsDark;
}
if(hasFeat(a,'狂血战魂')&&a.maxHp>0){var missPct=Math.max(0,Math.floor(((a.maxHp-a.hp)/a.maxHp)*10));if(missPct>0)_addB+=Math.min(0.45,missPct*0.05);}
if(isLoneWolf(st,a))_addB+=0.20;
var _metaHit=!!(a.metaOn&&isArcaneMetaSkill(a,sk));
if(_metaHit)_addB+=0.35;
var _pfDmgA=sk?getSkillProf(a,sk):null;if(_pfDmgA&&_pfDmgA.dmgB>0)_addB+=_pfDmgA.dmgB;
if(a.dragonForm&&isDragon(a.race))_addB+=0.09;
var _aSa=a.spiritAura;
if(_aSa&&(_aSa.angN>0||_aSa.demN>0)){_addB+=_aSa.dmgB;if(_aSa.vsDarkB>0&&(isDark(t.race,t.name)||t.posDemon||(t.spiritAura&&t.spiritAura.demN>0)||/灵体恶魔/.test(t.race||'')))_addB+=_aSa.vsDarkB;}
else{if(a.posAngel||/机械天使/.test(a.race||'')){_addB+=0.15;if(isDark(t.race,t.name)||t.posDemon||/灵体恶魔/.test(t.race||''))_addB+=0.20;}if(a.posDemon||/灵体恶魔/.test(a.race||'')){_addB+=0.30;}}
if(a.frostT>0)r*=0.90;
if(hasFeat(a,'毒血引爆')&&(t.poison||t.bleed))_addB+=0.25;
if(sk&&sk.isShatter&&(t.slowed||t.stun||t.elemAura==='ice'))_addB+=0.35;
if(_addB>0){var _effAddB=_addB<=1.20?_addB:(1.20+(_addB-1.20)*0.45);r*=(1+_effAddB);}
var atkEl=getAtkElem(a,sk),tgtEl=getTargetInnateElem(t);
if(st&&st.zone==='underwater'){var _aq=hasWaterGear(a,st),_isPhysRgd=(sk?(!/魔法|大魔法|咒术|神术|龙息/.test(sk.type||'')&&/矢|箭|射|狙|弩|铳|贯风|流矢|连射|齐射|箭雨/.test(sk.name||'')):(!a.dragonForm&&/弓|弩|铳/.test(a.weapon||'')));if(_aq===2){if(atkEl==='water')r*=1.15;}else if(_aq===1){if(atkEl==='fire'||_isPhysRgd)r*=0.60;else if(atkEl!=='water')r*=0.85;}else{if(atkEl==='fire')r*=0.40;else if(atkEl==='thunder')r*=1.25;else r*=0.70;}}
if(st&&st.terrainMod){var _tm=st.terrainMod;if(atkEl==='ice')r*=_tm.ic;else if(atkEl==='fire')r*=_tm.fi;else if(atkEl==='thunder')r*=_tm.th;else if(atkEl==='water')r*=_tm.wa;if(_tm.dk>1&&(atkEl==='dark'||(sk&&(sk.type==='咒术'||/血|暗|蚀|深渊|影|魅|梦|骨|毒|亡灵/.test(String(sk.name||''))))||(!sk&&isDark(a.race,a.name))))r*=_tm.dk;}
if(st&&st.terrainMod&&st.terrainMod.hl>1&&isHoly(a.job)&&isDark(t.race,t.name))r*=st.terrainMod.hl;
if(atkEl&&tgtEl){if(ELEM_BEATS[atkEl]===tgtEl){var hasElEnch=/烈焰\+30%|极寒\+30%/.test(enchObj.tag);r*=(hasElEnch?(1.45/1.3):1.25);if(hasFeat(a,'元素共鸣'))r*=1.25;}else if(ELEM_BEATS[tgtEl]===atkEl)r*=0.8;}
var tn=(t.race||'')+' '+(t.name||'');
if(sk&&(sk.type==='神术'||sk.name==='圣裁之矛')){if(isUndeadOrAbyss(t.race,t.name))r*=2;else if(sk.type==='神术'&&!isDark(t.race,t.name)&&!/哥布林|狗头人|豺狼人|食人魔|史莱姆|魔导偶|魔像|泰坦|火灵|冰元素|亚龙|飞龙|地行龙|魔龙|狮鹫|奇美拉|巨虫|巨像|海怪|克拉肯|利维坦/.test(tn))r*=0.5;}
var elem=isElemOrFire(a,sk);
var hasEnch=wOk&&!a.dragonForm&&/烈焰|灼炎|熔岩|赤焰|龙炎|焰纹|炎龙|红莲|极寒|寒霜|冰霜|霜冻|凛冬|冰晶|寒铁|破魔|圣祝|圣裁|圣光|安息圣剑|圣辉|驱魔|银辉蚀血|炽昼封蝠|猎血秘银|银弹|猎魔银剑|湖女/.test(String(a.weapon||''));
if(!_metaHit&&((/熔砂巨虫|熔岩火灵/.test(tn)&&isFireAtk(a,sk)&&!isIceAtk(a,sk))||(/极地冰霜巨像|极地冰元素/.test(tn)&&isIceAtk(a,sk)&&!isFireAtk(a,sk))))return 1;
if(!_metaHit&&(isHighSlime(t)||/怨灵|幽魂/.test(tn))&&!elem&&!a.dragonForm&&actWMult<=1&&!hasEnch)return 1;
if(/骸骨|骷髅/.test(tn)&&wOk&&!a.dragonForm&&/锤|盾|棍|棒/.test(String(a.weapon||'')))r*=1.3;
var mit=effAMit(t);
var _tAw=getArmorWeight(t),_isMagHit=isMagicStrike(a,sk);
if(_tAw==='heavy'&&!_isMagHit)mit=Math.min(0.85,mit+0.08);
else if(_tAw==='cloth'){if(_isMagHit)mit=Math.min(0.85,mit+0.10);else if(mit>0)mit=Math.max(0.10,mit-0.08);}
if(hasFeat(t,'磐石铁骨'))mit=Math.min(0.85,mit+0.06);
var _tSaM=(t.spiritAura&&t.spiritAura.mitB>0)?t.spiritAura.mitB:((t.posAngel||/机械天使/.test(t.race||''))?0.08:0);
if(_tSaM>0)mit=Math.min(0.85,mit+_tSaM);
var tDrg=isDragon(t.race),tWyv=isWyvern(t.race);
if(tDrg)mit=t.dragonForm?dragonScaleMit(t.lv||1):Math.max(mit,0.25);
else if(tWyv)mit=Math.max(mit,dragonScaleMit(t.lv||1));
if(t.acid)mit*=0.5;
if(t.burnT>0)mit*=0.85;
if(t.supercondT>0)mit*=0.70;if(t.armorBreakT>0)mit*=0.85;
var wPierce=wOk&&!a.dragonForm&&/[（(][^）)]*(?:破甲|贯穿|锋锐)[^）)]*[）)]/.test(String(a.weapon||''));var isPierce=wPierce||!!(sk&&(/魔法|大魔法|咒术/.test(sk.type)||/破甲|裂甲|碎骨|碎甲|崩山砸|断岳|裂空|破空|穿透|贯穿|贯云|贯枪|贯心[枪破]|灭龙[枪破]|无光终幕|神罚|终焉|无视|破防|狙击|破阵|贯天|圣裁|流星矢|审判雷链|破军斩|坠龙闪|银弹|蚀血|连发穿甲|破魔战锤|贯阵|裂穹|天坠|双弦穿云连矢|喉斩|星辉极光射线|破锋斩|龙锋斩|撕裂爪|碎岳绝击|贯星破|灭世息|天罚息|苍穹破|旧约终焉|重力碾压|灭世魔龙天灾|拜年重劈|巨熊破盾|凛冬熊王碎岳斩/.test(sk.name)));
if(isPierce)mit*=(/【圣遗(?:·传家)?】/.test(String(t.armor||''))?0.75:0.5);
var _hwk=getHellWpnKind(a),_infHolPen=(isObsidianInfernal(a.race,a.job)&&isHolyOrAngel(t))?0.15:0,_hwPen=(_hwk==='warrior'?0.20:0)+((t.cinderArmor||0)*0.05);var extraEp=sm.ep+_infHolPen+_hwPen+((hasFeat(a,'以盾为刃')&&sk&&(sk.isShieldBash||sk.type==='盾技'))?0.15:0)+((_pfDmgA&&_pfDmgA.tier>=4&&_pfDmgA.mut&&_pfDmgA.mut.pen)?_pfDmgA.mut.pen:0)+(a.bloodOn?0.3:0)+(a.dkFormT>0?0.10:0)+((a.spiritAura&&a.spiritAura.penB>0)?a.spiritAura.penB:((a.posDemon||/灵体恶魔/.test(a.race||''))?0.15:0))+(sk&&sk.isOverload?0.25:0)+(a.accMod?a.accMod.pen:0)+(a.raceSyn?a.raceSyn.pen:0);
if(extraEp>0)mit=Math.max(0,mit*(1-Math.min(0.65,extraEp)));
if(!_metaHit&&isHighSlime(t)&&!elem)mit=Math.max(mit,0.75);
var dmg=r*(1-mit);
var _isHolySilvAng=isHoly(a.job)||a.posAngel||/机械天使/.test(a.race||'')||isSilverWeapon(a.weapon)||(isWitcher(a)&&a.witcherBlade==='silver')||/银辉蚀血|破魔|圣光|圣裁/.test(String(a.weapon||'')+' '+(sk?sk.name+' '+sk.type:''));
var _tHw=(t.spiritAura&&t.spiritAura.holyWeak>0)?t.spiritAura.holyWeak:((t.posDemon||/灵体恶魔/.test(t.race||''))?0.30:0);
if(_tHw>0&&_isHolySilvAng)dmg*=(1+_tHw);
if(t.spiritVulnT>0&&t.spiritVulnPct>0)dmg*=(1+t.spiritVulnPct);
if(st&&st.yrdenT>0){
if(String(a.id||'').indexOf('en_')===0)dmg*=0.85;
if(String(t.id||'').indexOf('en_')===0&&(isNightCreature(t.race,t.name)||isDark(t.race,t.name)))dmg*=1.25;
}
if(isWitcher(t)&&getWitcherSchool(t)==='熊学派'&&_tAw==='heavy')dmg*=0.92;
if(!_metaHit&&/火灵|冰元素/.test(tn)&&!elem&&actWMult<1.5)dmg*=0.35;
if(!_metaHit&&/梦魇/.test(tn)&&!elem&&!a.dragonForm&&actWMult<=1&&!hasEnch)dmg*=0.7;
if(tDrg)dmg*=t.dragonForm?0.7:0.85;
else if(tWyv)dmg*=0.85;
var tDk=getDualKind(tn);
if(tDk&&atkEl&&((tDk==='fireice'&&(atkEl==='fire'||atkEl==='ice'))||(tDk==='firethunder'&&(atkEl==='fire'||atkEl==='thunder'))||(tDk==='icethunder'&&(atkEl==='ice'||atkEl==='thunder'))))dmg*=0.6;
else if(/堕落魔龙/.test(tn)&&atkEl==='fire')dmg*=0.65;
if(!_metaHit&&((tDrg&&t.dragonForm)||tWyv)&&!elem&&!a.dragonForm&&actWMult<=1&&!hasEnch)dmg*=0.5;
if(!isShared&&(!sc||sc>=0.75)&&wOk&&!a.dragonForm&&a.weapon&&/【禁忌(?:·传家)?】/.test(a.weapon))a.hp=Math.max(1,a.hp-Math.max(2,Math.round(a.maxHp*0.04)));
if(!isShared&&(!sc||sc>=0.75)&&a.accMod&&a.accMod.forbidRecoil)a.hp=Math.max(1,a.hp-Math.max(2,Math.round(a.maxHp*0.03)));
if(t.defending&&t.guardStance!=='shield_guard')dmg*=(t.coverMit?0.6:0.5);
if(st&&Array.isArray(st.allies)&&st.allies.indexOf(t)!==-1&&st.allies.some(function(x){return x.active&&x.hp>0&&x.shWallT>0;}))dmg*=0.85;
if(isLoneWolf(st,t))dmg*=0.85;
if(sc&&sc<1&&t.shield>0&&st.allies&&st.allies.some(function(x){return x.active&&x.hp>0&&getBranch(x)==='圣盾结界';}))dmg*=0.9;
if((!sk||(/基础|战技|武器|龙技/.test(sk.type)&&!sk.isAoe))&&a.shield>0&&(hasFeat(a,'以盾为刃')||(sk&&sk.isShieldBash))){
var shRatio=(hasFeat(a,'以盾为刃')&&(sk&&sk.isShieldBash))?0.7:0.4;
dmg+=Math.round(a.shield*shRatio*(sc||1));
}
if(st.mode==='lethal'&&st.round===1&&st.initPhase==='ambush'&&st.ambushStrikeReady&&a.id==='player_main'&&!isShared)dmg*=1.2;
if(st.mode==='lethal'&&st.round===1&&st.initPhase==='ambush'&&String(a.id||'').indexOf('en_')===0)dmg*=0.8;
if(st._surpriseWave&&String(a.id||'').indexOf('en_')===0){
var pAl=st.allies&&st.allies[0];
var alertOn=(pAl&&((Array.isArray(pAl.skills)&&pAl.skills.some(function(x){return /魔力感知|破绽嗅探/.test(x);}))||hasFeat(pAl,'破绽洞察')||/猫裔|犬裔/.test(pAl.race||'')))||/猫裔|犬裔/.test(t.race||'');
if(alertOn)dmg*=0.75;
}
if(t.drgRes&&sk&&(sk.type==='龙息'||/龙息|吐息|龙焰|冰息|震荡息|超导息|超载息|融爆息|黑焰息/.test(sk.name||'')))dmg*=0.75;
if(isDragonChild(t.race,t.job)){
var _tEl=getAtkElem(a,sk),_tRc=String(t.race||''),_hDc=(baseJob(t.job)==='圣·龙之子'),_r1=_hDc?0.65:0.70,_r2=_hDc?0.75:0.78,_rAb=_hDc?0.72:0.75;
if(/辉金霜焰/.test(_tRc)&&(_tEl==='fire'||_tEl==='ice'))dmg*=_r2;
else if(/雷炎熔穹/.test(_tRc)&&(_tEl==='fire'||_tEl==='thunder'))dmg*=_r2;
else if(/极夜冰雷/.test(_tRc)&&(_tEl==='ice'||_tEl==='thunder'))dmg*=_r2;
else if(/深渊魔龙/.test(_tRc)&&(_tEl==='fire'||isDark(a.race,a.name)))dmg*=_rAb;
else if(/炽焰红/.test(_tRc)&&_tEl==='fire')dmg*=_r1;
else if(/霜雪白/.test(_tRc)&&_tEl==='ice')dmg*=_r1;
else if(/暗雷黑/.test(_tRc)&&_tEl==='thunder')dmg*=_r1;
}
if(st.mode==='lethal'&&st.holdBack&&String(a.id||'').indexOf('en_')!==0&&(!sk||!/奥义|大魔法/.test(sk.type)))dmg*=0.35;
var tMt=getMountInfo(st,t);if(tMt.mounted)dmg*=(1-tMt.dmgRed);if(t.raceSyn&&t.raceSyn.dmgRed>0)dmg*=(1-t.raceSyn.dmgRed);
if(a.isPuppeteer){if(a.puppetMode==='puppet')dmg*=0.5;else if(a.puppetCd)dmg*=0.75;}

var _inInf=!!(st.terrainMod&&st.terrainMod.k==='inferno');
if(_inInf){
if(!isInfernoRace(a.race,a.job)&&!hasHellArmor(a)){dmg*=hasFrostBrew(a,st)?0.90:0.75;}
if(!isInfernoRace(t.race,t.job)&&!hasHellArmor(t)){dmg*=hasFrostBrew(t,st)?1.10:1.25;}
}
if(hasHellArmor(t)&&(atkEl==='fire'||isDark(a.race,a.name)))dmg*=0.75;
if(isObsidianInfernal(t.race,t.job)&&(atkEl==='fire'||isDark(a.race,a.name)))dmg*=0.65;
if(/烬火贵裔|灰烬圣裔/.test(t.race||'')&&atkEl==='fire')dmg*=0.70;
if(/冥灯烛裔|渡魂灯灵/.test(t.race||'')&&isDark(a.race,a.name))dmg*=0.75;
if(isInfernoRace(a.race,a.job)&&isDark(t.race,t.name)&&!isInfernoRace(t.race,t.job)){
var _tLeg=(t.lv>=50||t.isBoss);
dmg*=_tLeg?1.20:(isObsidianInfernal(a.race,a.job)?1.50:1.35);
}
if(isInfernoRace(t.race,t.job)){
if(a.bloodFearT>0)dmg*=0.80;
else if(a.bloodFearHalfT>0)dmg*=0.90;
}
if(isInfernoRace(a.race,a.job)&&isHolyOrAngel(t)){
var _inHolyS=/大圣堂|星陨悬庭|星母圣殿|白荆棘圣域/.test(String(st.env||'')+' '+String((st.stat&&st.stat.所在地)||''));
var _desB=isObsidianInfernal(a.race,a.job)?0.28:0.22;
if(_inHolyS)_desB*=0.5;
dmg*=(1+_desB);
}
if(a.infernoFormT>0)dmg*=1.28;
if(sk&&/弑龙星陨贯心[枪破]|白荆棘圣陨灭龙[枪破]/.test(sk.name)){var _dkMtU=getMountInfo(st,a);if(_dkMtU&&_dkMtU.mounted)dmg*=1.15;if(_pfDmgA&&_pfDmgA.tier>=4&&_pfDmgA.mut&&_pfDmgA.mut.bossB&&(t.isBoss||isDragon(t.race)))dmg*=(1+_pfDmgA.mut.bossB);}
if(a.hellCleanseT>0)dmg*=1.12;
var _hwA=getHellWpnKind(a);
if(_hwA==='warrior'&&t.defending){dmg*=2.0;}
if(_hwA==='assassin'&&t.maxHp>0&&(t.hp/t.maxHp)<0.45)dmg*=1.35;
if(_hwA==='mage'&&sk&&/魔法|大魔法|咒术|神术|圣技|奥义/.test(sk.type||''))dmg*=1.18;
if(_hwA==='warlock'){var _dc=0;if(t.poison)_dc++;if(t.bleed)_dc++;if(t.burnT>0)_dc++;if(t.frostT>0)_dc++;if(t.slowed)_dc++;if(t.bloodFearT>0||t.bloodFearHalfT>0)_dc++;if(t.antiHealT>0)_dc++;if(_dc>0)dmg*=(1+Math.min(0.30,_dc*0.10));}
if(a.shieldCounter>0&&(!sk||!isMagicStrike(a,sk))&&effAMit(t)>0){dmg=dmg*(1-effAMit(t)*0.65)/Math.max(0.15,1-effAMit(t));}
if(hasIntactShield(t)){var _shPermRed=t.shShape==='塔盾'?0.12:(t.shShape==='圆盾'?0.05:0.08);dmg*=(1-_shPermRed);}
if(st.mode==='lethal'&&t.lv>=20&&a.lv-t.lv<10&&(!sk||!/奥义|大魔法/.test(sk.type||''))){
var _sCap=Math.round((t.maxHp||100)*0.58);
if(dmg>_sCap)dmg=_sCap+(dmg-_sCap)*0.35;
}
return Math.max(1,Math.round(dmg));
}
function calcUnitEvade(u,src,st,opts){
if(!u||!src||(opts&&opts.noEvade))return {evc:0,usedCov:false,baseEv:0};
if(st&&st.yrdenT>0&&String(u.id||'').indexOf('en_')===0&&(isNightCreature(u.race,u.name)||isDark(u.race,u.name)))return {evc:0,usedCov:false,baseEv:0};
var ub=getBranch(u),sb2=getBranch(src);
var innEv=(ub==='决斗剑舞'||(ub==='灵巧轻刃'&&(sb2==='长柄控距'||sb2==='长柄冲锋'||sb2==='重刃破甲')))?0.12:0;
if(hasFeat(u,'影隼灵瞳'))innEv+=0.08;
if(hasFeat(u,'命运眷顾者'))innEv+=0.06;
if(u.accMod&&u.accMod.evade>0)innEv+=u.accMod.evade;if(u.raceSyn&&u.raceSyn.evade>0)innEv+=u.raceSyn.evade;
var _uAwE=getArmorWeight(u);if(_uAwE==='light')innEv+=0.06;else if(_uAwE==='heavy'){innEv-=0.05;if(isNonHeavyJob(u))innEv-=0.12;}
if(isWitcher(u)&&getWitcherSchool(u)==='猫学派'&&(_uAwE==='light'||_uAwE==='none'))innEv+=0.08;
if(/反重力星纹|浮空星羽礼披/.test((u.armor||'')+' '+(u.acc||'')))innEv+=0.06;
if(/疾步迅影/.test(u.armor||''))innEv+=0.08;
if(hasFeat(u,'夜行孤蝠')){if(isNightOrDarkEnv(st))innEv+=0.10;else if(st&&st.timePhase==='sun')innEv-=0.06;}
if(hasFeat(u,'三只手')&&_uAwE==='heavy')innEv-=0.05;
var uMt0=getMountInfo(st,u);if(uMt0.mounted)innEv+=uMt0.evade;
if(st&&st.zone==='underwater'){var _aqE=hasWaterGear(u,st);if(_aqE===1)innEv=Math.max(0,innEv-0.10);else if(_aqE===0)innEv=Math.max(0,innEv-0.25);}
var _srcHW=src?getHellWpnKind(src):'';var covEv=(src&&_srcHW!=='ranger'&&!(opts&&opts.isAoe)&&!isRangedStrike(src,opts&&opts.sk))?getRangedCoverEvade(st,u):0;
if(covEv>0)innEv+=covEv;
var skEv=(u.evade>0?0.6:(u.spdBuff?0.35:0));
var _tmEvP=(st&&st.terrainMod&&st.terrainMod.evPen)?st.terrainMod.evPen:0;
var _yrEvP=(st&&st.yrdenT>0&&String(u.id||'').indexOf('en_')===0)?0.25:0;
var baseEv=(u.frozen||hasFeat(u,'嗜痛狂徒'))?0:Math.max(0,Math.min(0.75,Math.max(skEv,innEv)-(u.frostT>0?0.20:0)-_tmEvP-_yrEvP-(_srcHW==='ranger'?0.20:0)));
var evc=(baseEv>0&&hasFeat(u,'命运双骰'))?Math.min(0.75,1-(1-baseEv)*(1-baseEv)):baseEv;
return {evc:evc,usedCov:(covEv>0&&innEv>=skEv),baseEv:baseEv};
}
topWin.__eldBtCalcEvade=calcUnitEvade;
function hitUnit(u,d,anti,src,st,logs,opts){var noEv=!!(opts&&opts.noEvade),noGrd=!!(opts&&opts.noGuard);
if(src&&d>0&&!noEv){
var _evRes=calcUnitEvade(u,src,st,opts);
if(_evRes.evc>0&&Math.random()<_evRes.evc){if(u.evade>0)u.evade--;if(isWitcher(u))u.adrenaline=Math.min(u.maxAdrenaline||3,(u.adrenaline||0)+1);return{ev:true,ab:0,ac:0,fb:0,rf:0,guarded:'',covEv:_evRes.usedCov};}
if(u.evade>0)u.evade--;
}
var guarded='',guardedId='';
if(!noGrd&&!(opts&&opts.isCoverRedirect)&&st&&logs&&Array.isArray(st.allies)&&st.allies.indexOf(u)!==-1&&d>0){
  var _acCov=st.allies.find(function(x){return x.id!==u.id&&x.active&&x.status==='alive'&&x.hp>0&&!x.frozen&&!x.stun&&x.coverTargetId===u.id;});
  if(_acCov){
    if(opts&&opts.isAoe){
      var _spA=Math.round(d*0.7);d-= _spA;
      var _cMit=(_acCov.defending&&_acCov.guardStance!=='shield_guard')?(_acCov.coverMit?0.6:0.5):1;
      var _rA=hitUnit(_acCov,Math.max(1,Math.round(_spA*_cMit)),anti,src,st,logs,Object.assign({},opts,{isCoverRedirect:true,noEvade:true}));
      guarded=_acCov.name;guardedId=_acCov.id;
      logs.push('🛡️ 【主动护佑·分摊余波】['+_acCov.name+'] 横身护住 ['+u.name+']，替其挡下 70% 范围余波（自身承伤 '+_rA.ac+(_rA.ab?'·盾抵'+_rA.ab:'')+'）！');
      if(!Array.isArray(st.heroicCovers))st.heroicCovers=[];
      if(st.heroicCovers.length<8)st.heroicCovers.push(_acCov.name+' 替 '+u.name+' 分摊范围余波');
    }else if(!src){
      var _cMit2=(_acCov.defending&&_acCov.guardStance!=='shield_guard')?(_acCov.coverMit?0.6:0.5):1;
      var _rL=hitUnit(_acCov,Math.max(1,Math.round(d*_cMit2)),anti,src,st,logs,Object.assign({},opts,{isCoverRedirect:true}));
      logs.push('🛡️ 【主动护佑·挡刀成功】['+_acCov.name+'] 抢步挡在 ['+u.name+'] 身前，替其硬接全部冲击（承伤 '+_rL.ac+(_rL.ab?'·盾抵'+_rL.ab:'')+'）！');
      if(!Array.isArray(st.heroicCovers))st.heroicCovers=[];
      if(st.heroicCovers.length<8)st.heroicCovers.push(_acCov.name+' 替 '+u.name+' 挡下敌军冲击');
      return {ev:_rL.ev,ab:_rL.ab,ac:0,fb:0,rf:_rL.rf,guarded:_acCov.name,guardedId:_acCov.id,parried:_rL.parried,shBlocked:_rL.shBlocked};
    }
  }
}
if(!noGrd&&!guarded&&st&&logs&&u.id==='player_main'&&d>0&&(d>=u.hp||u.hp<=u.maxHp*0.35||d>=u.maxHp*0.25)){
var _uMg=getMountGroup(st,u.id);var gAlly=st.allies.slice(1).filter(function(x){if(_uMg.mounted&&_uMg.members.some(function(m){return m.id===x.id;}))return false;return x.active&&x.status==='alive'&&x.hp>x.maxHp*0.30&&(x.roleTag==='侣'||x.favor>=80);}).sort(function(a,b){return (b.roleTag==='侣'?1000:0)+b.favor-((a.roleTag==='侣'?1000:0)+a.favor);})[0];
var vowOn=!!(gAlly&&gAlly.roleTag==='侣'&&(gAlly.hasVow||(u.accMod&&u.accMod.vow)));
var gRate=gAlly?(vowOn?0.85:0.75):0;
if(gAlly&&Math.random()<gRate){
var _isAoeCov=!!(opts&&opts.isAoe);
var split=_isAoeCov?d:Math.round(d*0.5);
var _gShMul=(src&&hasFeat(src,'重甲压制')&&(src.aIsHeavy||effAMit(src)>=0.45))?2:1;
if(src&&isInfernoRace(src.race,src.job)&&isHolyOrAngel(gAlly))_gShMul*=1.5;
var _gBypass=!!(src&&src.metaOn&&isArcaneMetaSkill(src,opts&&opts.sk));
var _gAb=0,_gAc=split;
if(gAlly.shield>0&&!_gBypass){
  var _gEff=split*_gShMul;
  if(gAlly.shield>=_gEff){gAlly.shield-=_gEff;_gAb=split;_gAc=0;}
  else{_gAb=Math.round(gAlly.shield/_gShMul);_gAc=Math.max(0,split-_gAb);gAlly.shield=0;gAlly.thorns=false;gAlly.mutThorns=0;gAlly.thornsBonus=0;gAlly.shieldArcane=false;}
}
if(_gAc>0)gAlly.hp=Math.max(1,gAlly.hp-_gAc);
gAlly.acted=true;guarded=gAlly.name;guardedId=gAlly.id;
var gTag=gAlly.roleTag==='侣'?'🌹 【誓约援护·残血挡刀】':gAlly.roleTag==='血'?'🩸 【血契护主·残血挡刀】':gAlly.roleTag==='奴'?'⛓️ 【死忠护主·残血挡刀】':gAlly.roleTag==='骑'?'🐎 【忠骑护主·残血挡刀】':gAlly.roleTag==='仆'?'🛡️ 【忠仆护主·残血挡刀】':'❤️ 【至交羁绊·残血挡刀】';
var _gDet=_gAb>0?(_gAc>0?('护盾抵消 '+_gAb+'，本体承伤 '+_gAc):('护盾全额抵消 '+_gAb+'，本体0伤')):('本体承伤 '+_gAc);
if(_isAoeCov){
  logs.push(gTag+'['+gAlly.name+'] 飞身扑挡在 ['+u.name+'] 身前，替其完全挡下本次范围攻势（'+_gDet+'）！');
  return{ev:false,ab:split,ac:0,fb:0,rf:0,guarded:gAlly.name,guardedId:gAlly.id,vowFullBlock:true,shBlocked:false,elemResisted:true};
}
d-=split;
logs.push(gTag+'['+gAlly.name+'] 闪身挡在身前，替 ['+u.name+'] 硬接了 '+split+' 点伤害（'+_gDet+'）！');
}
}
var _parried=false,_shBlocked=false,_elemResisted=false;
if(src&&d>0&&u.guardStance&&hasIntactShield(u)&&!(opts&&opts.noThorns)){
  var _skG=opts&&opts.sk,_isMagG=isMagicStrike(src,_skG),_isRngG=isRangedStrike(src,_skG);
  var _shBrkMul=(hasFeat(src,'重甲压制')&&(src.aIsHeavy||effAMit(src)>=0.45))?2.0:1.0;
  if(u.guardStance==='shield_parry'){
    if(_isMagG||_isRngG){
      if(logs)logs.push('⚠️ 【法术/远程不可弹反】['+u.name+'] 的持盾弹反无法招架远程或法术攻势！');
      u.parryStreak=0;
    }else{
      var _pCh=calcParryChance(u,src);
      if(rollChance(u,_pCh)){
        _parried=true;
        consumeShieldPool(u,Math.max(1,Math.round(d*0.30*_shBrkMul)),logs);
        var _rawRef=Math.max(3,Math.round(d*(u.shRefRate||0.35)));
        var _refCap=Math.max(15,Math.round(baseAtk(u.lv,u.job,u.race)*effWMult(u)*1.5));
        var _refD=Math.min(_rawRef,_refCap);
        if(hasFeat(u,'绝境反击')){_refD=Math.max(_refD,Math.round(calcDmg(st,u,src,null,0.85)));}
        if(src.hp>0){
          if(st&&st.mode!=='lethal'&&src.hp-_refD<=0){src.hp=1;src.status='yielded';}
          else{src.hp=Math.max(0,src.hp-_refD);if(!src.hp)src.status='dead';}
        }
        src.unbalancedT=1;
        if(src.charging&&(hasFeat(u,'铁壁弹反')||src.lv-u.lv<10))src.charging=false;
        var _pMp=Math.max(2,Math.round((u.maxMp||0)*0.08));if(u.maxMp>0)u.mp=Math.min(u.maxMp,u.mp+_pMp);
        if(hasFeat(u,'以盾为刃'))u.shieldBashBoost=true;u.shieldCounter=1;if(/反震壁垒/.test(u.offhand||'')){var _rbD=Math.max(2,Math.round(d*0.18));if(src.hp>0){if(st&&st.mode!=='lethal'&&src.hp-_rbD<=0){src.hp=1;src.status='yielded';}else{src.hp=Math.max(0,src.hp-_rbD);if(!src.hp)src.status='dead';}}src.slowed=true;_refD+=_rbD;}
        u.parryStreak=(u.parryStreak||0)+1;
        u.guardStance='';u.defending=false;
        if(logs)logs.push('⚡🛡️ 【持盾弹反成功！（胜率'+Math.round(_pCh*100)+'%）】['+u.name+'] 精准格开 ['+src.name+'] 攻势（本体0伤·盾耐久余'+u.shDur+'%），反震 '+_refD+' 伤并令其【失衡+15%易伤】、自身回 +'+_pMp+' MP'+(src.hp===0?'（反杀！）':'！'));
        return{ev:false,parried:true,ab:d,ac:0,fb:0,rf:_refD,rfTag:'弹反',guarded:''};
      }else{
        var _failM=hasFeat(u,'铁壁弹反')?1.05:1.20;
        d=Math.round(d*_failM);
        consumeShieldPool(u,Math.max(2,Math.round(d*0.35*1.2*_shBrkMul)),logs);
        u.parryStreak=0;u.guardStance='';u.defending=false;
        var _hbPen=(getBranch(src)==='重刃破甲');if(_hbPen)u.armorBreakT=1;
        if(logs)logs.push('💥 【弹反失手（胜率'+Math.round(_pCh*100)+'%）】['+u.name+'] 架势露破绽承受 '+Math.round(_failM*100)+'% 易伤（盾耐久余'+u.shDur+'%）'+(_hbPen?'并遭重刃破防(-15%甲)！':'！'));
      }
    }
  }else if(u.guardStance==='shield_guard'){
    if(_isMagG){
      var _mBlk=u.shTier==='圣遗'?0.35:(u.shTier==='狱'?0.30:(u.shTier==='史诗'?0.25:(u.shTier==='魔导'?0.15:0)));
      if(hasFeat(u,'元素庇护盾')){_mBlk=Math.max(_mBlk,/魔导|史诗|狱|圣遗/.test(u.shTier)?0.55:0.40);if(Math.random()<0.5)_elemResisted=true;}
      if(_mBlk>0){
        var _mAbs=Math.round(d*_mBlk);
        var _mReal=consumeShieldPool(u,_mAbs*_shBrkMul,logs);
        var _mEff=u.shUnbrk?_mAbs:Math.min(_mAbs,Math.round(_mReal/_shBrkMul));
        d=Math.max(0,d-_mEff);_shBlocked=true;
        if(logs)logs.push('🛡️✨ 【魔盾抵法】['+u.name+'] 持盾吸收 '+_mEff+' 点法术直伤（盾耐久余'+u.shDur+'%）'+(_elemResisted?'并隔绝元素异常！':'！'));
      }else if(logs){logs.push('🔥 【凡盾难挡纯法】['+u.name+'] 的常规盾牌无法格挡法术直伤！');}
    }else{
      var _isBrk=(getBranch(src)==='重刃破甲'||getBranch(src)==='机巧弩铳'||(src.lv-u.lv>=5)||!!(opts&&opts.wasChg)||!!(_skG&&/破甲|裂甲|碎骨|碎甲|震荡|断岳|崩山/.test(_skG.name||'')));
      if(_isBrk&&u.guardBreakImm>0){u.guardBreakImm--;_isBrk=false;if(logs)logs.push('🛡️✨ 【不动圣壁】['+u.name+'] 免疫本次重压破防！');}
      if(_isBrk){
        var _kRate=(u.shBreakKeep||0.50)+((hasFeat(u,'重甲压制')&&getArmorWeight(u)==='heavy')?0.25:0);
        _kRate=Math.min(0.85,_kRate);
        var _bAbs=Math.round(d*_kRate);
        var _bReal=consumeShieldPool(u,Math.round(_bAbs*1.5*_shBrkMul),logs);
        var _bEff=u.shUnbrk?_bAbs:Math.min(_bAbs,Math.round(_bReal/(1.5*_shBrkMul)));
        d=Math.max(0,d-_bEff);
        if(d>0&&hasFeat(u,'磐石铁骨'))d=Math.max(1,Math.round(d*0.80));
        _shBlocked=true;
        if(hasFeat(u,'以盾为刃'))u.shieldBashBoost=true;
        if(logs)logs.push('🪓🛡️ 【重压破防】['+src.name+'] 击穿部分盾防，['+u.name+'] 盾牌挡下 '+_bEff+'（1.5×盾损·余'+u.shDur+'%），穿透本体 '+d+' 伤！');
      }else{
        var _fReal=consumeShieldPool(u,Math.round(d*_shBrkMul),logs);
        var _fEff=u.shUnbrk?d:Math.min(d,Math.round(_fReal/_shBrkMul));
        d=Math.max(0,d-_fEff);_shBlocked=true;
        if(hasFeat(u,'以盾为刃'))u.shieldBashBoost=true;
        if(d===0){
          if(logs)logs.push('🛡️ 【持盾完挡】['+u.name+'] 稳稳举盾完全挡下 ['+src.name+'] '+_fEff+' 点攻击（本体0伤·盾耐久余'+u.shDur+'%）！');
          if(hasFeat(u,'绝境反击')&&!u._countering&&src.hp>0){
            u._countering=true;
            var _cD0=calcDmg(st,u,src,null,0.65),_cr0=hitUnit(src,_cD0,isAntiRegen(u,null),u,st,logs);
            var _cSh0=Math.max(5,Math.round(u.maxHp*0.08*(hasFeat(u,'磐石铁骨')?1.15:1)*(1+(u.accMod?u.accMod.shieldB:0))));
            u.shield=(u.shield||0)+_cSh0;
            if(logs)logs.push('🛡️⚔️ 【绝境反击】['+u.name+'] 持盾反手重击 ['+src.name+'] 造成 '+_cr0.ac+' 伤并叠加 '+_cSh0+' 护盾'+(src.hp===0?'（反杀！）':'！'));
            u._countering=false;
          }
          u.shieldCounter=1;var _blkRb=0;if(/反震壁垒/.test(u.offhand||'')&&src&&src.hp>0){_blkRb=Math.max(2,Math.round(d*0.18));if(st&&st.mode!=='lethal'&&src.hp-_blkRb<=0){src.hp=1;src.status='yielded';}else{src.hp=Math.max(0,src.hp-_blkRb);if(!src.hp)src.status='dead';}src.slowed=true;if(logs)logs.push('🛡️💥 【反震壁垒】['+u.name+'] 盾面灵纹反震 ['+src.name+'] '+_blkRb+' 伤并削弱其攻势！');}
return{ev:false,ab:_fEff,ac:0,fb:0,rf:_blkRb,rfTag:_blkRb?'反震壁垒':'',guarded:'',shBlocked:true};
        }else if(logs){
          logs.push('💥🛡️ 【破盾溢出】['+u.name+'] 盾牌挡下 '+_fEff+' 后碎裂，剩余 '+d+' 伤害穿透本体！');
        }
      }
    }
  }
}
var ab=0,ac=d,hadTh=u.shield>0&&u.thorns,hadThB=u.shield>0?(u.thornsBonus||0):0,hadMutTh=u.shield>0?(u.mutThorns||0):0,hadArc=u.shield>0&&u.shieldArcane,hadQuen=u.shield>0&&!!u.quenActive,rf=0,rfTag='',bypassSh=!!(src&&src.metaOn&&isArcaneMetaSkill(src,opts&&opts.sk));
if(hadQuen&&!bypassSh)_elemResisted=true;
if(u.shield>0&&!bypassSh){var shMul=(src&&hasFeat(src,'重甲压制')&&(src.aIsHeavy||effAMit(src)>=0.45))?2:1;if(src&&isInfernoRace(src.race,src.job)&&isHolyOrAngel(u))shMul*=1.5;var effShD=d*shMul;if(u.hellThorns&&src&&src.hp>0&&d>0){var hrf=Math.max(3,Math.round(d*0.25));src.hp=Math.max(st&&st.mode!=='lethal'?1:0,src.hp-hrf);if(logs)logs.push('🔥 【赤焰反甲】['+u.name+'] 护盾反噬 ['+src.name+'] '+hrf+' 点熔火真伤！');}if(u.shield>=effShD){u.shield-=effShD;ab=d;ac=0;}else{ab=Math.round(u.shield/shMul);ac=Math.max(0,d-ab);u.shield=0;u.thorns=false;u.mutThorns=0;u.thornsBonus=0;if(hadArc&&src&&src.hp>0){var arf=Math.max(2,Math.round(d*0.15));if(st&&st.mode!=='lethal'&&src.hp-arf<=0){src.hp=1;src.status='yielded';}else{src.hp=Math.max(0,src.hp-arf);if(!src.hp)src.status='dead';}rf+=arf;}u.shieldArcane=false;if(hadQuen){u.quenActive=false;if(src&&src.hp>0&&d>0){var qExp=Math.max(8,Math.round((u.maxHp||100)*0.12*(1+getWitcherSignIntensity(u))));if(st&&st.mode!=='lethal'&&src.hp-qExp<=0){src.hp=1;src.status='yielded';}else{src.hp=Math.max(0,src.hp-qExp);if(!src.hp)src.status='dead';}src.unbalancedT=Math.max(src.unbalancedT||0,1);rf+=qExp;rfTag='昆恩反爆';if(logs)logs.push('🛡️💥 【昆恩爆裂护盾】['+u.name+'] 金色法盾碎裂反震 ['+src.name+'] '+qExp+' 伤并致【失衡1T】'+(src.hp===0?'（反震击杀！）':'！'));}}}}
if(ac>0&&!(u.dragonForm&&isDragon(u.race))&&!u.aUnworn&&!u.aUnbrk&&u.aDur>0){u.aHits=(u.aHits||0)+1;}
if(ac>0&&isWitcher(u)&&!hadQuen&&ac>(u.maxHp||100)*0.15&&(u.adrenaline||0)>0){u.adrenaline=Math.max(0,(u.adrenaline||0)-1);}
if(ac>0&&!u.aUnworn&&u.aDur>0&&/魔导汲盾/.test(u.armor||'')){var _msMp=Math.max(2,Math.round((u.maxMp||0)*0.04));if(u.maxMp>0)u.mp=Math.min(u.maxMp,u.mp+_msMp);var _msSh=0;if(src&&isMagicStrike(src,opts&&opts.sk)){_msSh=Math.max(4,Math.round((u.maxHp||100)*0.08));u.shield=(u.shield||0)+_msSh;}if(logs&&(_msMp>0||_msSh>0))logs.push('💠 【魔导汲盾】['+u.name+'] 受击汲取 +'+_msMp+'MP'+(_msSh?' 并凝结 '+_msSh+' 点法术护盾':'')+'！');}
if(ac>0&&hasFeat(u,'嗜痛狂徒')){var _ptSh=Math.max(3,Math.round(ac*0.18)),_ptMp=Math.max(2,Math.round((u.maxMp||0)*0.06));u.shield=(u.shield||0)+_ptSh;if(u.maxMp>0)u.mp=Math.min(u.maxMp,u.mp+_ptMp);if(logs)logs.push('🩸 【嗜痛狂徒】['+u.name+'] 痛感狂涌：转伤为 '+_ptSh+' 护盾并回 +'+_ptMp+' MP！');}
if(ac>0&&isCentaur(u)&&u.barding&&!/^(?:无|无甲|空)$/.test(String(u.barding).trim())&&!u.bUnworn&&!u.bUnbrk&&u.bDur>0){u.bHits=(u.bHits||0)+1;}
if(ac>0){
var _skH=opts&&opts.sk,_isHbCap=!!(st&&st.mode==='lethal'&&st.holdBack&&src&&String(src.id||'').indexOf('en_')!==0&&String(u.id||'').indexOf('en_')===0&&(!_skH||!/奥义|大魔法/.test(_skH.type)));
if(st&&st.mode!=='lethal'&&u.hp-ac<=0){u.hp=1;u.status='yielded';}
else if(_isHbCap&&u.hp-ac<=1){u.hp=1;u.status='captured';if(logs)logs.push('🪢 【留手活捉】['+src.name+'] 及时收力锁住 1 HP，成功将 ['+u.name+'] 重伤制服！');}
else if(st&&st.mode==='lethal'&&u.hp-ac<=0&&isWitcher(u)&&(u.adrenaline||0)>=1&&!u.undyingUsed){var _uPts=u.adrenaline;u.adrenaline=0;u.undyingUsed=true;if(!u.witcherStats)u.witcherStats={swaps:0,signs:0,undying:0};u.witcherStats.undying++;u.hp=Math.max(10,Math.round((u.maxHp||100)*0.15*_uPts));if(logs)logs.push('❤️‍🔥 【不死之心 · 肾上腺素逆生】['+u.name+'] 濒死之际燃尽 '+_uPts+' 点肾上腺素强行稳住生机，瞬间恢复 '+u.hp+' HP（'+Math.round(_uPts*15)+'%）！');}
else if(st&&st.mode==='lethal'&&u.hp-ac<=0&&u.lv>=30&&Array.isArray(u.spirits)&&u.spirits.length&&!u.spiritGuardUsed){u.spiritGuardUsed=true;var _sgCut=Math.max(1,Math.round(ac*0.5));ac-=_sgCut;if(u.hp-ac<=0){u.hp=1;}else{u.hp-=ac;}if(logs)logs.push('🛡️✨ 【Lv.30+灵体显形护主】['+u.name+'] 身侧常驻显形的灵体【'+u.spirits[0].name+'】飞身硬挡 50% 致死伤（减免 '+_sgCut+' 点）后化光缩回体内休整！');}
else if(st&&st.mode==='lethal'&&u.hp-ac<=0&&u.accMod&&u.accMod.deathSave&&!u.deathSaveUsed){u.deathSaveUsed=true;u.hp=1;if(logs)logs.push('✨ 【星辉免死】['+u.name+'] 佩戴的星辉钻/星穹指环碎光护主，致命一击强锁 1 HP！');}
else{u.hp=Math.max(0,u.hp-ac);if(!u.hp)u.status='dead';}
if(src&&src.hp>0&&isDragonChild(src.race,src.job)&&/深渊魔龙/.test(src.race||'')&&!(src.noRegen||src.noRegenT>0)){var _abH=Math.max(1,Math.round(ac*0.05));src.hp=Math.min(src.maxHp,src.hp+_abH);}
}
var _armTh=hasThornsArmor(u)?0.15:0;
var _shTh=hadTh?(0.25+hadThB):(hadMutTh>0?hadMutTh:0);
var _thRate=Math.min(0.35,_armTh+_shTh);
var _isMeleeHit=!(opts&&opts.noThorns)&&!isRangedStrike(src,opts&&opts.sk);
if(_thRate>0&&_isMeleeHit&&src&&src.hp>0&&d>0){
  var _thD=Math.max(1,Math.round(d*_thRate));
  if(st&&st.mode!=='lethal'&&src.hp-_thD<=0){src.hp=1;src.status='yielded';}
  else{src.hp=Math.max(0,src.hp-_thD);if(!src.hp)src.status='dead';}
  rf+=_thD;
  rfTag=(_armTh>0&&_shTh>0)?'双叠'+Math.round(_thRate*100)+'%':(_shTh>0?(hadTh?'护盾'+Math.round(_shTh*100)+'%':'极意盾15%'):'防具15%');
}
var fb=0;
if(d>0&&u.hp>0&&((!(u.dragonForm&&isDragon(u.race))&&u.armor&&/【禁忌(?:·传家)?】/.test(u.armor))||(isCentaur(u)&&u.barding&&/【禁忌(?:·传家)?】/.test(u.barding)))){fb=Math.max(2,Math.round(u.maxHp*0.03));u.hp=Math.max(1,u.hp-fb);}
if(anti&&d>0){var isEnSrc=!!(src&&String(src.id||'').indexOf('en_')===0);u.noRegen=true;u.noRegenT=Math.max(u.noRegenT||0,isEnSrc?2:1);}
if(u.defending&&d>0&&u.hp>0&&src&&src.hp>0&&hasFeat(u,'绝境反击')&&!u._countering&&st&&logs){
u._countering=true;
var cD=calcDmg(st,u,src,null,0.65),cr2=hitUnit(src,cD,isAntiRegen(u,null),u,st,logs);
var cSh=Math.max(5,Math.round(u.maxHp*0.08*(hasFeat(u,'磐石铁骨')?1.15:1)*(1+(u.accMod?u.accMod.shieldB:0))));
u.shield=(u.shield||0)+cSh;
logs.push('🛡️⚔️ 【绝境反击】['+u.name+'] 借架势防御反手重击 ['+src.name+'] 造成 '+cr2.ac+' 伤并叠加 '+cSh+' 护盾'+(src.hp===0?'（反杀！）':'！'));
u._countering=false;
}
if(st&&u.id&&st.mounts&&st.mounts[u.id]&&st.mounts[u.id].length&&(u.hp<=0||u.status!=='alive')){
var fallNms=st.mounts[u.id].map(function(rid){var ru=st.allies.find(function(x){return x.id===rid;});return ru?ru.name:'';}).filter(Boolean);
delete st.mounts[u.id];cleanMounts(st);
if(logs&&fallNms.length)logs.push('💥 ['+u.name+'] 失去战力，背上 ['+fallNms.join('、')+'] 强制坠落解除骑乘状态！');
}
return{ev:false,ab:ab,ac:ac,fb:fb,rf:rf,rfTag:rfTag,guarded:guarded,guardedId:guardedId,shBlocked:_shBlocked,elemResisted:_elemResisted};
}
function hitLeg(lg,d){if(!lg||lg.count<=0)return 0;lg.hp=Math.max(0,lg.hp-d);var nc=Math.ceil(lg.hp/lg.unitHp),k=Math.max(0,lg.count-nc);lg.count=nc;return k;}
function hasEn(st){return st.enemies.some(function(e){return e.status==='alive'&&e.hp>0;})||(st.enemyLegion&&st.enemyLegion.count>0);}
function fixLock(st){if(st.lockId==='enemy_legion'&&st.enemyLegion&&st.enemyLegion.count>0)return;if(st.enemies.some(function(e){return e.id===st.lockId&&e.status==='alive'&&e.hp>0;}))return;var n=st.enemies.find(function(e){return e.status==='alive'&&e.hp>0;});st.lockId=n?n.id:(st.enemyLegion&&st.enemyLegion.count>0?'enemy_legion':'');}
function flushReplay(st){
if(!Array.isArray(st.replay))st.replay=[];
var cur=st._logCursor||0;
for(var i=cur;i<st.logs.length;i++){
var t=String(st.logs[i]||'').trim();
if(t&&t.indexOf('📍 ')!==0&&t.indexOf('⚔️ 交锋开始')!==0)st.replay.push('R'+st.round+'：'+t);
}
if(st.logs.length>40)st.logs=st.logs.slice(-40);
st._logCursor=st.logs.length;
}
function calcFinalDur(st,u){
var mul=st.mode!=='lethal'?0.5:1,floor=st.mode!=='lethal'?1:0;
var nw=u.wDur,na=u.aDur,nb=u.bDur;
if(!u.wUnbrk&&u.wDurStart>0&&u.wHits>0){
var wLost=(u.wHits*u.wLoss+(u.wIsIron?(u.wHighHits||0)*u.wLoss:0))*mul;
nw=Math.max(/传家/.test(u.weapon||'')?1:floor,Math.round(u.wDurStart-wLost));
}
if(!u.aUnbrk&&u.aDurStart>0&&u.aHits>0){
var aLost=u.aHits*u.aLoss*mul*(u.acidHit?2:1);
na=Math.max(/传家/.test(u.armor||'')?1:floor,Math.round(u.aDurStart-aLost));
}
if(isCentaur(u)&&!u.bUnbrk&&u.bDurStart>0&&u.bHits>0){
var bLost=u.bHits*u.bLoss*mul*(u.acidHit?2:1);
nb=Math.max(/传家/.test(u.barding||'')?1:floor,Math.round(u.bDurStart-bLost));
}
return{nw:nw,na:na,nb:nb,wChg:(!u.wUnbrk&&nw!==u.wDurStart),aChg:(!u.aUnbrk&&na!==u.aDurStart),bChg:(isCentaur(u)&&!u.bUnbrk&&nb!==u.bDurStart)};
}
function endRound(st,logs){
st.allies.concat(st.enemies).forEach(function(u){
if(!u||u.status!=='alive'||u.hp<=0||u.active===false)return;
function _applyDot(dotVal){
if(st.mode!=='lethal'&&u.hp-dotVal<=0){u.hp=1;u.status='yielded';return 'yield';}
if(st.mode==='lethal'&&st.holdBack&&String(u.id||'').indexOf('en_')===0&&u.hp-dotVal<=1){u.hp=1;return 'hb';}
if(st.mode==='lethal'&&u.hp-dotVal<=0&&u.accMod&&u.accMod.deathSave&&!u.deathSaveUsed){u.deathSaveUsed=true;u.hp=1;logs.push('✨ 【星辉免死】['+u.name+'] 佩戴的星辉钻碎光护主，抵御持续致命伤强锁 1 HP！');return 'ds';}
u.hp=Math.max(0,u.hp-dotVal);if(!u.hp)u.status='dead';return u.hp===0?'dead':'ok';
}
if(st.zone==='underwater'&&hasWaterGear(u,st)===0){var drD=Math.max(4,Math.round(u.maxHp*0.08));var _rDr=_applyDot(drD);logs.push('🫧 ['+u.name+'] 无避水防护水下【溺水窒息】扣 '+drD+' HP'+(_rDr==='dead'?'（溺亡！）':_rDr==='yield'?'（点到为止锁1HP）':_rDr==='hb'?'（留手锁1HP·濒危可俘虏）':'。'));if(u.hp<=0||u.status==='yielded'){u.noRegen=false;return;}}
if(u.poison){
var pDot=Math.max(2,Math.round(u.maxHp*(u.dotRate||0.05)));var _rP=_applyDot(pDot);
logs.push('☠️ ['+u.name+'] 受毒素/尸毒侵蚀，损失 '+pDot+' 生命'+(_rP==='dead'?'（倒下！）':_rP==='yield'?'（点到为止锁1HP）':_rP==='hb'?'（留手防毒死锁1HP·濒危可俘虏）':'。'));
if(u.hp<=0||u.status==='yielded'){u.noRegen=false;return;}
}
if(u.burnT>0){
var brDot=Math.max(3,Math.round(u.maxHp*0.06));var _rBr=_applyDot(brDot);
logs.push('🔥 ['+u.name+'] 受【燃烧】灼伤，损失 '+brDot+' 生命'+(_rBr==='dead'?'（焚烬倒下！）':_rBr==='yield'?'（点到为止锁1HP）':_rBr==='hb'?'（留手锁1HP·濒危可俘虏·护甲-15%）':'（护甲-15%）。'));
u.burnT--;if(u.hp<=0||u.status==='yielded'){u.noRegen=false;return;}
}
if(u.bleed){
var bDot=Math.max(2,Math.round(u.maxHp*(u.dotRate||0.05)));var _rBl=_applyDot(bDot);
logs.push('🩸 ['+u.name+'] 受重度流血侵蚀，损失 '+bDot+' 生命'+(_rBl==='dead'?'（倒下！）':_rBl==='yield'?'（点到为止锁1HP）':_rBl==='hb'?'（留手锁1HP·濒危可俘虏）':'。'));
if(u.hp<=0||u.status==='yielded'){u.noRegen=false;return;}
}
if(isHighGhoul(u)){
if(u.noRegen||u.noRegenT>0)logs.push('🔥 ['+u.name+'] 受圣光/烈焰/银毒压制，本回合【超速再生】失效！');
else if(u.hp<u.maxHp){var rg=Math.max(1,Math.round(u.maxHp*0.08));u.hp=Math.min(u.maxHp,u.hp+rg);logs.push('🩸 ['+u.name+'] 触发【超速再生】恢复 '+rg+' 生命（'+u.hp+'/'+u.maxHp+'）。');}
}
if(isVampire(u.race,u.name)&&((st.timePhase==='sun'&&!u.sunSafe&&!u.sunImmune)||u.sunBurnT>0)){
var sDot=Math.max(5,Math.round(u.maxHp*0.10));
var _rS=_applyDot(sDot);
logs.push('☀️ 【烈日灼烧】['+u.name+'] 暴露于直射阳光下剧烈灼伤，损失 '+sDot+' 生命'+(_rS==='dead'?'（化灰殒命！）':_rS==='yield'?'（点到为止锁1HP）':_rS==='hb'?'（留手锁1HP·濒危可俘虏）':'！'));
if(u.hp<=0||u.status==='yielded'){u.defending=false;return;}
}
if(u.sunBurnT>0)u.sunBurnT--;u.sunBurn=(u.sunBurnT>0);
if(u.noRegenT>0)u.noRegenT--;u.noRegen=(u.noRegenT>0);
if(u.halfDrainT>0)u.halfDrainT--;
if(u.stunCd>0)u.stunCd--;
if(u.frostT>0)u.frostT--;
if(u.freezeCd>0)u.freezeCd--;
if(u.supercondT>0)u.supercondT--;if(u.armorBreakT>0)u.armorBreakT--;if(u.unbalancedT>0)u.unbalancedT--;if(u.shWallT>0)u.shWallT--;
if(u.psnImm>0)u.psnImm--;
if(u.dkFormT>0)u.dkFormT--;if(u.infernoFormT>0)u.infernoFormT--;if(u.bloodFearT>0)u.bloodFearT--;if(u.bloodFearHalfT>0)u.bloodFearHalfT--;if(u.antiHealT>0){u.antiHealT--;if(u.antiHealT<=0)u.antiHealPct=0;}if(u.hellCleanseT>0)u.hellCleanseT--;
if(u.cloneT>0)u.cloneT--;
if(u.spiritComboCd>0)u.spiritComboCd--;if(u.offCd>0)u.offCd--;if(u.stealCd>0)u.stealCd--;
if(u.spiritVulnT>0){u.spiritVulnT--;if(u.spiritVulnT<=0)u.spiritVulnPct=0;}
var _infMpMul=(st.terrainMod&&st.terrainMod.k==='inferno'&&!isInfernoRace(u.race,u.job)&&!hasHellArmor(u))?0.5:1;if(hasFeat(u,'星辉魔导脉')&&u.mp<u.maxMp){var rmp=Math.max(1,Math.round(u.maxMp*0.05*_infMpMul));u.mp=Math.min(u.maxMp,u.mp+rmp);}if(hasFeat(u,'夜行孤蝠')&&isNightOrDarkEnv(st)&&u.mp<u.maxMp){var rmpN=Math.max(1,Math.round(u.maxMp*0.05*_infMpMul));u.mp=Math.min(u.maxMp,u.mp+rmpN);}
if(u.accMod&&u.accMod.mpReg>0&&u.mp<u.maxMp){var rmp2=Math.max(1,Math.round(u.maxMp*u.accMod.mpReg));u.mp=Math.min(u.maxMp,u.mp+rmp2);}
if(getArmorWeight(u)==='cloth'&&u.mp<u.maxMp){var rmpC=Math.max(1,Math.round(u.maxMp*0.03*_infMpMul));u.mp=Math.min(u.maxMp,u.mp+rmpC);}
if(isLoneWolf(st,u)&&u.hp>0&&u.hp<u.maxHp){var lhp=Math.max(3,Math.round(u.maxHp*0.05));u.hp=Math.min(u.maxHp,u.hp+lhp);logs.push('🐺 【孤狼死斗】['+u.name+'] 回合末战意自愈 +'+lhp+' HP。');}
if(isWitcher(u)&&u.hp>0){
var _stmReg=getWitcherStaminaRegen(u);
u.stamina=Math.min(u.maxStamina||100,(u.stamina!=null?u.stamina:100)+_stmReg);
if((u.swallowT||0)>0){
if(!(u.noRegen||u.noRegenT>0)&&u.hp<u.maxHp){var _swH=Math.max(6,Math.round(u.maxHp*0.12));u.hp=Math.min(u.maxHp,u.hp+_swH);logs.push('🧪 【燕子魔药】['+u.name+'] 加速再生 +'+_swH+' HP（余'+(u.swallowT-1)+'T）。');}
u.swallowT--;
}
if((u.toxicity||0)>75&&u.hp>1){
var _txD=Math.max(2,Math.round(u.maxHp*0.05));u.hp=Math.max(1,u.hp-_txD);
logs.push('☣️ 【魔药过载毒性 '+u.toxicity+'%】['+u.name+'] 经脉反噬 -'+_txD+' HP（非致命锁1HP · 可饮【白蜂蜜魔药】清空毒性）。');
}
}
if(u.elemAuraT>0){u.elemAuraT--;if(u.elemAuraT<=0)u.elemAura='';}
var _isEnEnd=(String(u.id||'').indexOf('en_')===0);if(!_isEnEnd){if(u.guardStance!=='shield_parry')u.parryStreak=0;u.defending=false;u.guardStance='';u.coverTargetId='';u.coverMit=false;}u.slowed=false;
});
if(st.yrdenT>0){
var _yrD=Math.max(5,Math.round((st.yrdenLv||1)*4.5*(1+(st.yrdenPow||0))*(st.mode==='lethal'&&st.holdBack?0.35:1)));
var _yrHits=[];
st.enemies.forEach(function(e){
if(e.status!=='alive'||e.hp<=0)return;
var _yd=(st.mode==='lethal'&&e.lv-(st.yrdenLv||1)>=10)?1:_yrD;
if(st.mode!=='lethal'&&e.hp-_yd<=0){e.hp=1;e.status='yielded';}
else if(st.mode==='lethal'&&st.holdBack&&e.hp-_yd<=1){e.hp=1;e.status='captured';}
else{e.hp=Math.max(0,e.hp-_yd);if(!e.hp)e.status='dead';}
e.slowed=true;
_yrHits.push(e.name+'-'+_yd);
});
st.yrdenT--;
if(_yrHits.length)logs.push('🟣 【亚登魔纹脉冲】紫电束缚敌阵（'+_yrHits.join('、')+'｜'+(st.yrdenT>0?('法阵余 '+st.yrdenT+' 回合'):'法阵消散')+'）！');
}
st.enemies.forEach(function(e){
if(e.status!=='alive'||e.hp<=0||e.rank.indexOf('首领')===-1||e.charging)return;
var triggerHalf=(!e.halfChg&&e.hp/e.maxHp<=0.5);
if(triggerHalf||(st.round%3===2)){
if(triggerHalf)e.halfChg=true;
e.charging=true;
logs.push('⚠️ 【首领蓄力预警】['+e.name+'] 正在凝聚毁灭魔力（下回合将爆发重击，本回合用控制/封印技或闪光弹可破招打断）！');
}
});
}
function doAtk(st,a,sk,fAoe,logs){
a.acted=true;a.turnDone=true;
var aoe=sk?sk.isAoe:!!fAoe,lb=sk?('【'+sk.name+'】'):(fAoe?'巨力横扫[群]':'普通攻击'),anti=isAntiRegen(a,sk);
var isPsn=!!(a.oilPsn||isPsnSkill(sk)),isBld=!!(sk&&sk.isBleed);
fixLock(st);var te=st.enemies.find(function(e){return e.id===st.lockId&&e.status==='alive'&&e.hp>0;});
if(te){
if(st.zone==='underwater'&&hasWaterGear(a,st)===0&&Math.random()<0.25){logs.push('🫧 ['+a.name+'] 无避水防护在水中动作迟缓，'+lb+'受水流偏折挥空落空！');if(a.boost>1)a.boost=1;a.bloodOn=false;if(isArcaneMetaSkill(a,sk))a.metaOn=false;return;}
if(st.zone==='underwater'&&hasWaterGear(a,st)===0&&getAtkElem(a,sk)==='thunder'){var _shk=Math.max(3,Math.round(a.maxHp*0.15));a.hp=Math.max(1,a.hp-_shk);logs.push('⚡🫧 ['+a.name+'] 水下强行引雷遭水体导电反噬 -'+_shk+' HP！');}
var ab=getBranch(a),sm2=getStyleMod(st,a,te,sk);
if(!a.dragonForm&&!a.wUnworn&&!a.wUnbrk&&a.wDur>0&&(!sk||!/魔法|大魔法|咒术|神术|盾技/.test(sk.type))){a.wHits=(a.wHits||0)+1;if(a.wIsIron&&aMit(te.armor)>=0.45)a.wHighHits=(a.wHighHits||0)+1;}
var usedBlood=false,usedMeta=false;
if(a.bloodOn){var bCost=Math.max(3,Math.round(a.maxHp*0.15));a.hp=Math.max(1,a.hp-bCost);usedBlood=true;}
if(a.metaOn&&isArcaneMetaSkill(a,sk)){usedMeta=true;}
if(sk&&isDragonChild(a.race,a.job)&&/真影|苍穹破|旧约终焉|破锋斩|龙锋斩|撕裂爪|碎岳绝击|贯星破/.test(sk.name)){var _drc=String(a.race||''),_dcSk=Object.assign({},sk);if(/半龙真影吐息|圣龙真影吐息|太古真影灭世息|圣龙真影天罚息|苍穹破|旧约终焉/.test(sk.name)){if(/炽焰红/.test(_drc))_dcSk.isBurn=true;else if(/霜雪白/.test(_drc)){_dcSk.isFrost=true;_dcSk.isStrongFreeze=true;}else if(/辉金霜焰/.test(_drc)){_dcSk.isBurn=true;_dcSk.isFrost=true;_dcSk.isSelfMelt=true;}else if(/雷炎熔穹/.test(_drc)){_dcSk.isBurn=true;_dcSk.isOverload=true;}else if(/极夜冰雷/.test(_drc)){_dcSk.isFrost=true;_dcSk.isStrongFreeze=true;_dcSk.isSupercond=true;}else if(/深渊魔龙/.test(_drc)){_dcSk.isBurn=true;_dcSk.isDrain=true;}}sk=_dcSk;}
var _pfSk=sk?getSkillProf(a,sk):null;
var d=calcDmg(st,a,te,sk,aoe?0.85:1),eb=getEnch(a,te,sk).tag,ex=[];
if(_pfSk&&_pfSk.tier>=1)ex.push(_pfSk.tier>=4?('✦'+_pfSk.mut.nm):('熟'+_pfSk.tier+'·+'+Math.round(_pfSk.dmgB*100)+'%'));
if(st.mode==='lethal'&&st.round===1&&st.initPhase==='ambush'&&st.ambushStrikeReady&&a.id==='player_main'){st.ambushStrikeReady=false;st.ambushTargetId=te.id;ex.push('🗡️偷袭首击+20%');}
if(usedBlood)ex.push('🩸血祭燃魂');
if(usedMeta)ex.push('⚡奥术超魔·穿盾破免');
var atkEl=getAtkElem(a,sk),tgtInEl=getTargetInnateElem(te),elTrig=false,reacLog='';
if(atkEl&&tgtInEl){if(ELEM_BEATS[atkEl]===tgtInEl){elTrig=true;ex.push(ELEM_ICONS[atkEl]+'克'+ELEM_ICONS[tgtInEl]+'+25%');}else if(ELEM_BEATS[tgtInEl]===atkEl){ex.push('元素被克-20%');}}
if(atkEl&&te.elemAura&&te.lv-a.lv<10){
if(te.elemAura==='ice'&&atkEl==='fire'){d=Math.round(d*(hasFeat(a,'元素共鸣')?1.5:1.25));te.elemAura='';te.elemAuraT=0;elTrig=true;ex.push('🔥融化爆发');}
else if(te.elemAura==='water'&&atkEl==='thunder'){te.elemAura='';te.elemAuraT=0;elTrig=true;ex.push('⚡感电连锁');var shOt=st.enemies.filter(function(o){return o.id!==te.id&&o.status==='alive'&&o.hp>0;});shOt.forEach(function(o){hitUnit(o,Math.max(2,Math.round(d*0.35)),false,a,st,logs,{sk:sk});});if(shOt.length)reacLog='⚡ 【感电连锁】电流波及 '+shOt.length+' 名其余目标（35%溅射）！';}
else if(atkEl==='wind'&&te.elemAura!=='wind'){var spAura=te.elemAura;te.elemAura='';te.elemAuraT=0;elTrig=true;ex.push('🌪️扩散'+ELEM_ICONS[spAura]);var swOt=st.enemies.filter(function(o){return o.id!==te.id&&o.status==='alive'&&o.hp>0;});swOt.forEach(function(o){o.elemAura=spAura;o.elemAuraT=1;hitUnit(o,Math.max(2,Math.round(d*0.25)),false,a,st,logs,{sk:sk});});if(swOt.length)reacLog='🌪️ 【元素扩散】将 '+ELEM_ICONS[spAura]+' 扩散至 '+swOt.length+' 名目标并附25%破甲伤！';}
else if(atkEl==='earth'&&te.elemAura!=='earth'){te.elemAura='';te.elemAuraT=0;elTrig=true;var cSh=Math.max(5,Math.round(a.maxHp*0.1*(hasFeat(a,'磐石铁骨')?1.15:1)*(1+(a.accMod?a.accMod.shieldB:0))));a.shield=(a.shield||0)+cSh;ex.push('🪨结晶盾+'+cSh);}
}
if(sk&&sk.isSelfMelt&&!elTrig&&te.lv-a.lv<10){var smMul=hasFeat(a,'元素共鸣')?1.30:1.15;d=Math.round(d*smMul);elTrig=true;ex.push('🔥❄️霜焰自主融化+'+(hasFeat(a,'元素共鸣')?'30%':'15%'));}
if(elTrig&&hasFeat(a,'元素共鸣')&&sk&&sk.mp>0){var refMp=Math.max(1,Math.round(sk.mp*0.2));a.mp=Math.min(a.maxMp,a.mp+refMp);ex.push('✨共鸣返蓝+'+refMp);}
var r1RangeCrit=(st.round===1&&st.initPhase==='front'&&isRangerJob(a)&&!isRangedUnit(te))?0.10:0;
var _isWSword=isWitcher(a)&&(!sk||!isMagicStrike(a,sk)),_wSchA=_isWSword?getWitcherSchool(a):'';
var _wCritB=_isWSword?((a.witcherBlade!=='silver'&&!isWitcherSilverTarget(te)?0.08:0)+(_wSchA==='猫学派'&&(getArmorWeight(a)==='light'||getArmorWeight(a)==='none')?0.12:0)+(a.thunderBuff?0.15:0)+(te.unbalancedT>0?0.25:0)):0;
var critRate=0.08+r1RangeCrit+_wCritB+(getArmorWeight(a)==='light'?0.03:0)+(_pfSk?_pfSk.critB:0)+((_pfSk&&_pfSk.tier>=4&&_pfSk.mut&&_pfSk.mut.critB)?_pfSk.mut.critB:0)+((a.spiritAura&&a.spiritAura.critB>0)?a.spiritAura.critB:((a.posDemon||/灵体恶魔/.test(a.race||''))?0.12:0))+(hasFeat(a,'影隼灵瞳')?0.12:0)+(hasFeat(a,'命运眷顾者')?0.06:0)+(hasFeat(a,'致命要害')?0.15:0)+(sk&&sk.isHighCrit?0.12:0)+(a.accMod?a.accMod.critR:0)+(a.raceSyn?a.raceSyn.critR:0)+(getHellWpnKind(a)==='ranger'?0.15:0)+(a.infernoFormT>0?0.12:0);
if(hasFeat(a,'魔力过载脉')&&sk&&/魔法|大魔法|咒术/.test(sk.type||''))critRate+=0.08;
var _usedOvCrit=!!a.overloadCrit;if(_usedOvCrit)a.overloadCrit=false;
var _usedAxiiCrit=!!(_isWSword&&te.axiiCrit);if(_usedAxiiCrit)te.axiiCrit=false;
var isCrit=_usedOvCrit||_usedAxiiCrit||usedBlood||rollChance(a,Math.min(0.85,critRate));
if(_usedOvCrit)ex.push('⚡过载必暴');
if(_usedAxiiCrit)ex.push('🧠亚克席必暴');
if(a.shieldCounter>0&&(!sk||!isMagicStrike(a,sk))){ex.push('🛡️盾势反击+30%·穿甲35%');a.shieldCounter=0;}
if(isCrit&&te.lv-a.lv<10){try{if(topWin.__eldSfx)topWin.__eldSfx.play('crit');}catch(_e){}var cMul=(hasFeat(a,'致命要害')?1.85:(usedBlood?1.65:1.5))+(a.accMod?a.accMod.critDmg:0)+(getHellWpnKind(a)==='ranger'?0.25:0)+(_wSchA==='猫学派'&&(getArmorWeight(a)==='light'||getArmorWeight(a)==='none')?0.20:0);if(te.accMod&&te.accMod.critDef>0)cMul=1+(cMul-1)*(1-te.accMod.critDef);
if(getArmorWeight(te)==='heavy')cMul=1+(cMul-1)*0.85;if(hasIntactShield(te)){cMul=1+(cMul-1)*0.5;ex.push('🛡️盾抗暴');}cMul=+(cMul.toFixed(2));d=Math.round(d*cMul);ex.push('💥暴击×'+cMul);if(a.accMod&&a.accMod.critMp&&a.maxMp>0){var cmg=Math.max(2,Math.round(a.maxMp*0.1));a.mp=Math.min(a.maxMp,a.mp+cmg);ex.push('✨暴回蓝+'+cmg);}}
if(sk&&/弑龙星陨贯心[枪破]|白荆棘圣陨灭龙[枪破]/.test(sk.name)){var _dkMU2=getMountInfo(st,a);if(_dkMU2&&_dkMU2.mounted)ex.push('🐉骑龙贯心+15%');if(te.shield>0){te.shield=0;ex.push('💥龙破碎盾');}}
var _hasTrueD=(!a.dragonForm&&!a.wUnworn&&a.wDur>0&&/裂界真伤/.test(a.weapon||'')&&!(st.mode==='lethal'&&te.lv-a.lv>=10));
var _trueAmt=0;
if(_hasTrueD&&d>3){
  var _tMitT=effAMit(te);var _unmitBase=Math.round((d/(isCrit?cMul:1))/Math.max(0.15,1-_tMitT));
  _trueAmt=Math.max(2,Math.round(_unmitBase*0.25));
  if(st.mode==='lethal'&&st.holdBack&&String(a.id||'').indexOf('en_')!==0)_trueAmt=Math.max(1,Math.round(_trueAmt*0.35));
  d=Math.max(1,Math.round(d*0.75));
}
var r=hitUnit(te,d,anti,a,st,logs,{sk:sk});
if(_trueAmt>0&&!r.ev&&!r.parried&&te.status==='alive'&&te.hp>0){
  var _isCapLock=(st.mode==='lethal'&&st.holdBack&&String(a.id||'').indexOf('en_')!==0&&String(te.id||'').indexOf('en_')===0);
  var _tDeal=_trueAmt;
  if(st.mode!=='lethal'&&te.hp-_tDeal<=0){_tDeal=Math.max(0,te.hp-1);te.hp=1;te.status='yielded';}
  else if(_isCapLock&&te.hp-_tDeal<=1){_tDeal=Math.max(0,te.hp-1);te.hp=1;te.status='captured';}
  else{te.hp=Math.max(0,te.hp-_tDeal);if(!te.hp)te.status='dead';}
  r.ac+=_tDeal;r.trueDmg=_tDeal;ex.push('⚡✦裂界真伤+'+_tDeal+'(无视甲盾)');
}
if(sm2.tag)ex.push(sm2.tag);
if(sk&&/龙翼瞬掠突|圣翼瞬掠突/.test(sk.name)){a.evade=1;ex.push('🪽瞬掠闪避');}
if(sk&&/弑龙星陨贯心[枪破]|白荆棘圣陨灭龙[枪破]/.test(sk.name)&&!r.ev&&!r.parried){if(te.charging){te.charging=false;ex.push('💥断蓄力');}if(/^白荆棘圣陨灭龙[枪破]$/.test(sk.name)&&te.status==='alive'&&te.hp>0&&te.lv-a.lv<10){var _abDur=(_pfSk&&_pfSk.tier>=4&&_pfSk.mut&&_pfSk.mut.armorBreak3)?3:2;te.armorBreakT=Math.max(te.armorBreakT||0,_abDur);ex.push('⚡圣陨碎甲'+_abDur+'T');}}
if(r.parried){a.bloodOn=false;if(usedMeta)a.metaOn=false;a.shieldBashBoost=false;if(a.boost>1)a.boost=1;return;}
if(r.ev){a.bloodOn=false;if(usedMeta)a.metaOn=false;a.shieldBashBoost=false;logs.push('💨 ['+te.name+'] 敏捷闪开了 ['+a.name+'] 的'+lb+'！');if(a.boost>1)a.boost=1;return;}
if(_isWSword){
var _oldAdr=a.adrenaline||0;
if(_oldAdr<(a.maxAdrenaline||3)){a.adrenaline=_oldAdr+1;ex.push('🔴肾上腺素+1('+a.adrenaline+'/3)');}
if(a.witcherBlade==='silver'&&isWitcherSilverTarget(te)){te.noRegen=true;te.noRegenT=Math.max(te.noRegenT||0,2);ex.push('🥈银毒抑愈2T');}
if(a.oilWitcher&&r.ac>0&&te.status==='alive'&&te.hp>0&&isFlesh(te)&&te.lv-a.lv<10){te.bleed=true;ex.push('🧪剑油割裂');}
if(sk&&/拜年重劈|巨熊破盾/.test(sk.name)&&te.status==='alive'&&te.hp>0&&te.lv-a.lv<10){te.armorBreakT=Math.max(te.armorBreakT||0,2);ex.push('🪓重劈破甲2T');}
}
if(atkEl&&!te.elemAura&&te.status==='alive'&&te.hp>0&&/^(fire|ice|water|thunder)$/.test(atkEl)){te.elemAura=atkEl;te.elemAuraT=1;}
if(eb)ex.push(eb);if(a.oilHoly&&isDark(te.race,te.name))ex.push('✨圣油+30%');if(a.oilSilver&&isNightCreature(te.race,te.name))ex.push('🥈银油+30%');
if((isSilverWeapon(a.weapon)||a.oilSilver)&&isNightCreature(te.race,te.name)){te.noRegen=true;te.noRegenT=Math.max(te.noRegenT||0,1);ex.push('银毒抑愈');}
if(/银辉蚀血/.test((a.weapon||'')+' '+(sk?sk.name:''))&&isNightCreature(te.race,te.name)){te.halfDrainT=Math.max(te.halfDrainT||0,1);ex.push('蚀血吸血减半');}
if(/炽昼/.test((a.weapon||'')+' '+(sk?sk.name:''))&&isVampire(te.race,te.name)){te.sunBurn=true;ex.push('☀️破夜幕');}
var sniperBld=(ab==='苍穹狙击'&&sk&&/狙击|贯穿|穿心|贯云/.test(sk.name));
if(st.mode==='lethal'&&isPsn&&r.ac>0&&te.status==='alive'&&te.hp>0&&isFlesh(te)&&!(te.psnImm>0)&&!hasFeat(te,'试药怪胎')&&te.lv-a.lv<10){te.poison=true;if(ab==='毒刃机关'||ab==='死灵唤骨')te.dotRate=0.07;if(ab==='毒刃机关')te.healCut=true;ex.push(ab==='毒刃机关'?'☠️强毒7%':'☠️中毒');}
if((isBld||sniperBld)&&r.ac>0&&te.status==='alive'&&te.hp>0&&te.lv-a.lv<10){if(isFlesh(te)){te.bleed=true;if(ab==='毒刃机关')te.dotRate=0.07;ex.push('🩸流血');}else ex.push('无血体免流血');}
if(ab==='冰霜控场'&&r.ac>0&&te.status==='alive'&&te.hp>0&&te.lv-a.lv<10&&getArmorWeight(te)!=='heavy'&&!(hasFeat(te,'重甲压制')&&(te.aIsHeavy||effAMit(te)>=0.45))){te.slowed=true;ex.push('❄️迟缓');}
if(te.status==='alive'&&te.hp>0&&te.lv-a.lv<10&&sk&&!r.elemResisted){
if(sk.isBurn){if(sk.isBurnDet&&te.burnT>0){var bdB=Math.max(8,Math.round(te.maxHp*0.12));hitUnit(te,bdB,true,a,st,logs,{sk:sk});te.burnT=0;ex.push('💥引爆燃烧-'+bdB);}else{te.burnT=Math.max(te.burnT||0,2);ex.push('🔥燃烧2回合');}}
if(sk.isSupercond){te.supercondT=2;ex.push('⚡超导碎甲-30%');}
if(sk.isOverload&&te.charging){te.charging=false;ex.push('💥超载破招');}
if(sk.isFrost){
var hadFr=(te.frostT>0);te.frostT=2;
var frzCh=(sk.isStrongFreeze?0.55:(hadFr?0.50:0.18))+(getDualKind(a.race)==='icethunder'?0.18:0)+(a.accMod?a.accMod.ctrlB:0);
if(te.freezeCd<=0&&rollChance(a,Math.min(0.85,frzCh))){te.frozen=true;te.charging=false;ex.push('🧊冰封冻僵!');}
else ex.push('❄️寒霜(闪-20%)');
}
}
if(sk&&sk.isCtrl&&te.status==='alive'&&te.hp>0&&te.lv-a.lv<10){
var broke=false;if(te.charging){te.charging=false;broke=true;}
var ctrlB=(ab==='封印削弱'?0.25:(ab==='冰霜控场'?0.20:0))+(_pfSk?_pfSk.ctrlB:0)+((_pfSk&&_pfSk.tier>=4&&_pfSk.mut&&_pfSk.mut.ctrlB)?_pfSk.mut.ctrlB:0)+(hasFeat(a,'命运眷顾者')?0.06:0)+(a.accMod?a.accMod.ctrlB:0)+(a.raceSyn?a.raceSyn.ctrlB:0)+(getHellWpnKind(a)==='warlock'?0.18:0);
var freeBrk=!!(broke&&te.freeInterrupt);if(freeBrk)te.freeInterrupt=false;
var canStun=freeBrk||(!(te.stunCd>0)&&(sk.mp>10||rollChance(a,0.4+ctrlB)));
if(broke&&ab==='封印削弱'&&te.status==='alive'&&te.hp>0){var trD=Math.max(10,Math.round(te.maxHp*0.15));hitUnit(te,trD,true,a,st,logs,{sk:sk});ex.push('💥封印破招真伤-'+trD);}
if(canStun){te.stun=true;ex.push(broke?'💥破招打断并封印！':'⛓️禁锢/封印');}
else if(broke){ex.push('💥破招打断蓄力！');}
else if(te.stunCd>0){if(_pfSk&&_pfSk.tier>=4&&_pfSk.mut&&_pfSk.mut.ctrlSlow){te.slowed=true;ex.push('⛓️极意强滞');}else ex.push('抗控韧性免疫');}
}
if(sk&&sk.isDrain&&r.ac>0&&a.hp>0){
if(a.noRegen||a.noRegenT>0){ex.push('银毒封吸血');}
else{var baseDr=(ab==='血魅惑心'?0.38:0.3)+(a.accMod?a.accMod.drainB:0);var dRate=(a.halfDrainT>0)?baseDr*0.5:baseDr;var dr=Math.max(1,Math.round(r.ac*dRate));a.hp=Math.min(a.maxHp,a.hp+dr);ex.push((a.halfDrainT>0?'⚔️蚀血半吸+':'🩸吸血+')+dr);}
}
if(isInfernoRace(a.race,a.job)&&r.ac>0&&te.status==='alive'&&te.hp>0&&te.lv-a.lv<10){
if(isDark(te.race,te.name)&&!isInfernoRace(te.race,te.job)){
if(te.lv>=50||te.isBoss){te.bloodFearHalfT=2;ex.push('🩸血脉威压(传奇减半)');}
else{te.bloodFearT=2;ex.push('🔥血脉压制·畏惧-20%');}
}
if(isHolyOrAngel(te)){
te.antiHealT=2;te.antiHealPct=isObsidianInfernal(a.race,a.job)?0.45:0.35;
ex.push('🩸渎圣蚀愈-'+(isObsidianInfernal(a.race,a.job)?'45%':'35%'));
}
}
if(isObsidianInfernal(a.race,a.job)&&r.ac>0&&a.hp>0&&!(a.noRegen||a.noRegenT>0)){
var _oiDr=Math.max(1,Math.round(r.ac*(a.infernoFormT>0?0.16:0.08)));
a.hp=Math.min(a.maxHp,a.hp+_oiDr);ex.push('🔥魔皇噬魂+'+_oiDr);
}

var _snm=String((sk&&(sk.name||sk.nm))||'');
if(r.ac>0&&_snm){
if(_snm==='血契噬魂锁'&&a.hp>0&&!(a.noRegen||a.noRegenT>0)){var _slDr=Math.max(4,Math.round(r.ac*0.18));a.hp=Math.min(a.maxHp,a.hp+_slDr);te.slowed=true;ex.push('🩸噬魂锁+'+_slDr+'·束缚');}
else if(_snm==='渎圣赤火裁决'&&isHolyOrAngel(te)){if((te.shield||0)>0){te.shield=0;ex.push('💥渎圣赤火碎盾');}var _dhB=Math.max(8,Math.round(r.ac*0.25));hitUnit(te,_dhB,true,a,st,logs,{sk:sk,noEvade:true});ex.push('🔥渎圣追灼-'+_dhB);}
else if(_snm==='赤曜焚甲斩'||_snm==='熔金余烬斩'||_snm==='天炉星陨锻灭破'){te.cinderArmor=(te.cinderArmor||0)+(_snm==='天炉星陨锻灭破'?2:1);te.burnT=Math.max(te.burnT||0,2);ex.push('🔥熔甲灼烧');}
else if(_snm==='血白引魂火'){te.weakT=Math.max(te.weakT||0,2);ex.push('🕯️引魂削攻');}
else if(_snm==='暗砂往生缚'){var _md=Math.min(te.mp||0,12);if(_md>0){te.mp-=_md;a.mp=Math.min(a.maxMp,(a.mp||0)+_md);}te.slowed=true;ex.push('🕯️往生吸蓝+'+_md);}
else if(_snm==='三尾燃烬撕咬'){te.cinderArmor=(te.cinderArmor||0)+1;ex.push('🐕三尾撕甲');}
else if(_snm==='冥门禁离锁链'){te.slowed=true;te.noEvadeT=2;ex.push('⛓️禁离封闪');}
else if(_snm==='刻耳柏洛斯焚门狩'&&te.status==='alive'&&te.hp>0&&te.hp<=te.maxHp*0.5){var _exB=Math.max(12,Math.round(r.ac*0.28));hitUnit(te,_exB,true,a,st,logs,{sk:sk,noEvade:true});ex.push('🔥冥门斩杀-'+_exB);}
}
var _hwHit=getHellWpnKind(a);
if(_hwHit==='warrior'&&r.ac>0&&te.status==='alive'&&te.hp>0){
te.cinderArmor=(te.cinderArmor||0)+1;
if(te.cinderArmor>=3){te.cinderArmor=0;var _cb=Math.max(8,Math.round(r.ac*0.35));hitUnit(te,_cb,true,a,st,logs,{sk:sk,noEvade:true});ex.push('🔥熔骨爆破-'+_cb);}
else ex.push('🔥余烬灼甲×'+te.cinderArmor);
}
if(_hwHit==='ranger'&&r.ac>0&&ex.some(function(x){return /暴击/.test(x);})){
var _rSpl=st.enemies.find(function(o){return o.id!==te.id&&o.status==='alive'&&o.hp>0;});
if(_rSpl){var _rsD=Math.max(5,Math.round(r.ac*0.45));hitUnit(_rSpl,_rsD,false,a,st,logs,{sk:sk,noEvade:true});ex.push('🎯业火溅射['+_rSpl.name+']-'+_rsD);}
}
if(_hwHit==='assassin'&&r.ac>0&&(te.hp===0||ex.some(function(x){return /暴击/.test(x);}))){
var _asH=Math.max(5,Math.round(a.maxHp*0.12)),_asM=Math.max(3,Math.round(a.maxMp*0.15));
a.hp=Math.min(a.maxHp,a.hp+_asH);a.mp=Math.min(a.maxMp,a.mp+_asM);a.evade=Math.max(a.evade||0,1);
ex.push('🩸影狱汲魂+'+_asH+'HP/+'+_asM+'MP·闪避');
}
if(_hwHit==='mage'&&r.ac>0&&sk&&/魔法|大魔法|咒术|神术|圣技|奥义/.test(sk.type||'')&&!(sk._isHellEcho)){
a.hellSpellCnt=(a.hellSpellCnt||0)+1;
if(a.hellSpellCnt>=3){a.hellSpellCnt=0;var _ecD=Math.max(6,Math.round(r.ac*0.40));if(te.status==='alive'&&te.hp>0){hitUnit(te,_ecD,false,a,st,logs,{sk:Object.assign({},sk,{_isHellEcho:true}),noEvade:true});ex.push('🌋狱火双咏-'+_ecD);}}
}
if(_hwHit==='warlock'&&r.ac>0&&a.hp>0&&!(a.noRegen||a.noRegenT>0)){
var _wlDr=Math.max(2,Math.round(r.ac*0.15));a.hp=Math.min(a.maxHp,a.hp+_wlDr);ex.push('⛓️赤契吸血+'+_wlDr);
}
var _aDrR=(a.spiritAura&&a.spiritAura.drainB>0)?a.spiritAura.drainB:((a.posDemon||/灵体恶魔/.test(a.race||''))?0.10:0);
if(_aDrR>0&&!(sk&&sk.isDrain)&&r.ac>0&&a.hp>0&&!(a.noRegen||a.noRegenT>0)){var _ddr=Math.max(1,Math.round(r.ac*_aDrR));a.hp=Math.min(a.maxHp,a.hp+_ddr);ex.push('😈魔噬+'+_ddr);}
if(_pfSk&&_pfSk.tier>=4&&_pfSk.mut&&te.lv-a.lv<10){
  var _mt=_pfSk.mut;
  if(_mt.breakChg&&te.charging&&rollChance(a,_mt.breakChg)){te.charging=false;ex.push('💥极意破招');}
  if(_mt.armorBreak&&te.status==='alive'&&te.hp>0){te.armorBreakT=2;ex.push('🪓极意破防-15%甲');}
  if(_mt.extraArrow&&te.status==='alive'&&te.hp>0){var _eaD=Math.max(2,Math.round(d*_mt.extraArrow));var _eaR=hitUnit(te,_eaD,anti,a,st,logs,{sk:sk,noThorns:true});if(!_eaR.ev)ex.push('🏹追风连矢-'+_eaR.ac);}
  if(_mt.toxBoost&&st.mode==='lethal'&&te.status==='alive'&&te.hp>0&&isFlesh(te)&&!(te.psnImm>0)&&!hasFeat(te,'试药怪胎')){
    var _wasP=!!te.poison;te.poison=true;te.dotRate=Math.max(te.dotRate||0.05,0.07);
    if(_wasP){var _tbD=Math.max(2,Math.round(te.maxHp*0.07));var _tbR=hitUnit(te,_tbD,false,a,st,logs,{sk:sk,noThorns:true});ex.push('☠️蚀骨引爆-'+_tbR.ac);}
  }
  if(_mt.burnSplash&&te.status==='alive'&&te.hp>0){
    te.burnT=Math.max(te.burnT||0,2);
    var _bsT=st.enemies.find(function(o){return o.id!==te.id&&o.status==='alive'&&o.hp>0;});
    if(_bsT){var _bsR=hitUnit(_bsT,Math.max(2,Math.round(d*_mt.burnSplash)),false,a,st,logs,{sk:sk,noThorns:true});ex.push('🔥爆炎溅射['+_bsT.name+']-'+_bsR.ac);}
  }
  if(_mt.drainPct&&r.ac>0&&a.hp>0&&!(a.noRegen||a.noRegenT>0)){var _mdr=Math.max(1,Math.round(r.ac*_mt.drainPct));a.hp=Math.min(a.maxHp,a.hp+_mdr);ex.push('🩸极意噬血+'+_mdr);}
  if(_mt.critRefund&&isCrit&&sk&&sk.mp>0){var _mcr=Math.max(1,Math.round(sk.mp*_mt.critRefund));a.mp=Math.min(a.maxMp,a.mp+_mcr);ex.push('✨暴击返蓝+'+_mcr);}
  if(_mt.elemRefund&&elTrig&&sk&&sk.mp>0){var _mer=Math.max(1,Math.round(sk.mp*_mt.elemRefund));a.mp=Math.min(a.maxMp,a.mp+_mer);ex.push('✨极意返蓝+'+_mer);}
}
if(r.rf)ex.push('🌵荆棘反震'+(r.rfTag?'('+r.rfTag+')':'')+'-'+r.rf+(a.hp===0?'·反杀!':''));if(r.fb)ex.push('禁忌甲反噬-'+r.fb);
logs.push('⚔️ ['+a.name+'] 施展'+lb+'命中 ['+te.name+']，造成 '+r.ac+' 伤害'+(ex.length?'（'+ex.join('，')+'）':'')+(te.status==='captured'?'（留手制服！）':te.hp===0?'（击杀！）':'。'));
if(reacLog)logs.push(reacLog);
if(te.status==='alive'&&te.hp>0&&(te.poison||te.bleed)&&(hasFeat(a,'毒血引爆')||(sk&&sk.isDetonate))&&te.lv-a.lv<10){
var detD=Math.max(2,Math.round(te.maxHp*(te.dotRate||0.05)*(sk&&sk.isDetonate?1.8:1)));
var detR=hitUnit(te,detD,false,a,st,logs,{sk:sk,noThorns:true});
logs.push('☠️ 【毒血引爆】提前引爆 ['+te.name+'] 体内毒血，追加 '+detR.ac+' 伤害'+(te.hp===0?'（击杀！）':'！'));
}
var _pfLv2=_pfSk?_pfSk.tier:0,_fastMpCap=(_pfLv2>=2?16:12);
var _canFast2=hasFeat(a,'极速二连')&&(!sk||(/基础|战技|武器|龙技|魔皇技|狱血技/.test(sk.type)&&!sk.isAoe&&(sk.mp<=_fastMpCap||(_pfLv2>=2&&skEffMp(a,sk)<=12))));
if(te.status==='alive'&&te.hp>0&&(_canFast2||(sk&&sk.isDouble))){
  var _chaseSc=_canFast2?([0.45,0.50,0.55,0.62,0.70][_pfLv2]||0.45):0.45;
  var _isMutChase=(_canFast2&&_pfLv2>=4&&sk);
  var _chaseSk=_isMutChase?Object.assign({},sk,{mult:1}):null;
  var d2=calcDmg(st,a,te,_chaseSk,_chaseSc);var c2=rollChance(a,Math.min(0.85,critRate));if(c2&&te.lv-a.lv<10)d2=Math.round(d2*(hasFeat(a,'致命要害')?1.85:1.5));
  var r2=hitUnit(te,d2,anti,a,st,logs,{sk:_chaseSk});
  if(!r2.ev){
    if(st.mode==='lethal'&&isPsn&&r2.ac>0&&te.hp>0&&isFlesh(te)&&!(te.psnImm>0)&&!hasFeat(te,'试药怪胎')&&te.lv-a.lv<10)te.poison=true;
    if(st.mode==='lethal'&&isBld&&r2.ac>0&&te.hp>0&&isFlesh(te)&&te.lv-a.lv<10)te.bleed=true;
    var _f2Ex=[];
    if(c2)_f2Ex.push('暴击');
    if(_canFast2&&_pfLv2>=1)_f2Ex.push('熟练'+Math.round(_chaseSc*100)+'%');
    if(_isMutChase&&sk.mp>0&&rollChance(a,0.25)){var _rf2=Math.max(1,skEffMp(a,sk));a.mp=Math.min(a.maxMp,a.mp+_rf2);_f2Ex.push('✨极意返蓝+'+_rf2);}
    if(r2.rf)_f2Ex.push('🌵反震-'+r2.rf);
    logs.push('⚡ 【'+(_isMutChase?'极速二连·✦极意追响':'极速连击')+'】['+a.name+'] 顺势追击 ['+te.name+'] 造成 '+r2.ac+' 伤'+(_f2Ex.length?'（'+_f2Ex.join('·')+'）':'')+(te.hp===0?'（击杀！）':'。'));
  }
}
if(isSpellSkill(a,sk)&&a.silentLeft>0){
a.silentLeft--;
var sTgt=(te&&te.status==='alive'&&te.hp>0)?te:st.enemies.find(function(o){return o.status==='alive'&&o.hp>0;});
if(sTgt){var sD=calcDmg(st,a,sTgt,sk,0.35),sR=hitUnit(sTgt,sD,anti,a,st,logs,{sk:sk});logs.push('✨ 【法术默发】余韵化作奥术追击弹命中 ['+sTgt.name+']，追加 '+sR.ac+' 伤害'+(sTgt.hp===0?'（击杀！）':'！'));}
}
if(te.hp===0&&!a.dragonForm&&!a.wUnworn&&a.wDur>0&&/汲蓝/.test(a.weapon||'')){var jlMp=Math.max(3,Math.round(a.maxMp*0.10));a.mp=Math.min(a.maxMp,a.mp+jlMp);logs.push('💧 【汲蓝铭文】['+a.name+'] 斩敌回涌 +'+jlMp+' MP！');}
if(te.hp===0&&hasFeat(a,'嗜血追猎')){
var hGain=Math.max(5,Math.round(a.maxHp*0.15)),mGain=Math.max(3,Math.round(a.maxMp*0.15));
a.hp=Math.min(a.maxHp,a.hp+hGain);a.mp=Math.min(a.maxMp,a.mp+mGain);a.boost=Math.max(a.boost||1,1.25);
logs.push('🩸 【嗜血追猎】['+a.name+'] 斩敌回涌 +'+hGain+'HP / +'+mGain+'MP，下次攻击 +25%！');
}
if(r.ac>0&&a.hp>0&&!a.dragonForm&&!a.wUnworn&&a.wDur>0&&(!sk||!sk.isAoe)&&/嗜血饮刃/.test(a.weapon||'')&&!(a.noRegen||a.noRegenT>0)){
  var _lsR=te.bleed?0.24:0.12;if(a.halfDrainT>0)_lsR*=0.5;
  var _lsV=Math.max(1,Math.round(r.ac*_lsR));a.hp=Math.min(a.maxHp,a.hp+_lsV);
  logs.push('🩸 【嗜血饮刃】['+a.name+'] 饮血回复 +'+_lsV+' HP'+(te.bleed?'（流血双倍！）':'。'));
}
if(r.ac>0&&hasFeat(a,'三只手')&&!a.firstStealDone&&String(a.id||'').indexOf('en_')!==0&&te){
  a.firstStealDone=true;
  var _st3=_btStealFromEnemy(st,te,0.15,0.28,false);
  if(!_st3.empty){
    logs.push('🤏 【三只手·顺手牵羊】['+a.name+'] 交错一瞬自 ['+te.name+'] 钱袋顺走 +'+_st3.text+'（撤退亦可带走）！');
  }else{
    logs.push('🤏 【三只手·顺手牵羊】['+a.name+'] 顺手一摸，但 ['+te.name+'] '+(_st3.noWallet?'并非持币目标，无钱袋可摸。':'钱袋已经空空如也！'));
  }
}
if(hasFeat(a,'魔力过载脉')&&sk&&/魔法|大魔法|咒术/.test(sk.type||'')&&sk.mp>=18&&a.hp>0&&Math.random()<0.20){
  var _ovLoss=Math.max(3,Math.round(a.maxHp*0.05));
  a.hp=Math.max(1,a.hp-_ovLoss);a.overloadCrit=true;
  logs.push('⚡💥 【魔力过载反噬】['+a.name+'] 魔脉暴走自损 -'+_ovLoss+' HP，换取下一次攻击【必定暴击】！');
}
if(te.status==='alive'&&te.hp>0&&!aoe&&!a.dragonForm&&!isTwoHandWeapon(a.weapon)&&(a.offKind==='blade'||a.offKind==='xbow')&&(!sk||(!sk.isAoe&&!sk.isOffhandSkill&&/基础|战技|武器|龙技/.test(sk.type||'')))){
  var _offSc=a.offFollow||0.25;
  if(a.offResonance)_offSc*=1.25;
  if(hasFeat(a,'双刃协奏'))_offSc*=1.15;
  var _offSk={name:(a.offKind==='xbow'?'副手冷枪':'副手轻斩'),type:'武器',mp:0,mult:1,elem:a.offElem||'',isOffhandSkill:true};
  var _offD=calcDmg(st,a,te,_offSk,_offSc);
  var _offEx=[];
  if(a.offElem&&te.elemAura&&te.lv-a.lv<10){
    if((te.elemAura==='ice'&&a.offElem==='fire')||(te.elemAura==='fire'&&a.offElem==='ice')){
      _offD=Math.round(_offD*(hasFeat(a,'元素共鸣')?1.50:1.25));te.elemAura='';te.elemAuraT=0;_offEx.push('🔥主副跨属·融化爆发');
    }else if((te.elemAura==='water'&&a.offElem==='thunder')||(te.elemAura==='thunder'&&a.offElem==='water')){
      te.elemAura='';te.elemAuraT=0;_offEx.push('⚡主副跨属·感电连锁');
      st.enemies.filter(function(o){return o.id!==te.id&&o.status==='alive'&&o.hp>0;}).forEach(function(o){hitUnit(o,Math.max(2,Math.round(_offD*0.35)),false,a,st);});
    }
  }
  var _offR=hitUnit(te,_offD,anti,a,st,logs,{sk:_offSk,noEvade:(a.offKind==='xbow')});
  if(!_offR.ev){
    var _abnP=a.offResonance?0.80:0.40;
    if(a.offElem==='fire'&&te.hp>0&&Math.random()<_abnP){te.burnT=Math.max(te.burnT||0,2);_offEx.push('🔥灼烧');}
    if(a.offElem==='ice'&&te.hp>0&&Math.random()<_abnP){te.frostT=Math.max(te.frostT||0,2);_offEx.push('❄️寒霜');}
    if(a.offPoison&&te.hp>0&&isFlesh(te)&&!(te.psnImm>0)&&!hasFeat(te,'试药怪胎')&&Math.random()<_abnP){te.poison=true;_offEx.push('☠️毒刃');}
    if(a.offBleed&&te.hp>0&&isFlesh(te)&&Math.random()<_abnP){te.bleed=true;_offEx.push('🩸流血');}
    if(a.offLifesteal&&_offR.ac>0&&!(a.noRegen||a.noRegenT>0)){var _ols=Math.max(1,Math.round(_offR.ac*(te.bleed?0.24:0.12)));a.hp=Math.min(a.maxHp,a.hp+_ols);_offEx.push('🩸吸血+'+_ols);}
    if(hasFeat(a,'双刃协奏')&&sk&&sk.mp>0){var _dbMp=Math.max(1,Math.round(skEffMp(a,sk)*0.15));a.mp=Math.min(a.maxMp,a.mp+_dbMp);_offEx.push('🎵双刃返蓝+'+_dbMp);}
    logs.push((a.offKind==='xbow'?'🏹 【副手冷枪连携】':'⚔️ 【副手轻斩连携】')+'['+a.name+'] 顺手补击 ['+te.name+'] 造成 '+_offR.ac+' 伤'+(_offEx.length?'（'+_offEx.join('·')+'）':'')+(te.hp===0?'（击杀！）':'。'));
  }
}
a.bloodOn=false;
if(aoe){
var ot=st.enemies.filter(function(o){return o.id!==te.id&&o.status==='alive'&&o.hp>0;}),sp=sk?ot:ot.slice(0,2);
var spRate=Math.min(0.85,(ab==='元素轰炸'?0.75:0.6)+((_pfSk&&_pfSk.tier>=4&&_pfSk.mut&&_pfSk.mut.aoeBoost)?_pfSk.mut.aoeBoost:0));sp.forEach(function(o){var sr=hitUnit(o,calcDmg(st,a,o,sk,spRate),anti,a,st,logs,{sk:sk});if(sr.ev||o.status!=='alive'||o.hp<=0||o.lv-a.lv>=10)return;if(st.mode==='lethal'&&isPsn&&sr.ac>0&&isFlesh(o)&&!(o.psnImm>0)&&!hasFeat(o,'试药怪胎')){o.poison=true;if(ab==='毒刃机关'||ab==='死灵唤骨')o.dotRate=0.07;if(ab==='毒刃机关')o.healCut=true;}if(sk){if(sk.isBurn)o.burnT=Math.max(o.burnT||0,2);if(sk.isSupercond)o.supercondT=2;if(sk.isFrost){var hFo=(o.frostT>0);o.frostT=2;var fChO=(sk.isStrongFreeze?0.45:(hFo?0.40:0.15))+(getDualKind(a.race)==='icethunder'?0.15:0);if(o.freezeCd<=0&&rollChance(a,Math.min(0.80,fChO))){o.frozen=true;o.charging=false;}}if(sk.isCtrl){o.charging=false;if(!(o.stunCd>0)&&Math.random()<(sk.mp>10?0.6:0.3))o.stun=true;}}});
if(sp.length)logs.push('💥 范围余波波及 '+sp.length+' 名其余目标（各受 '+Math.round(spRate*100)+'% 伤害）！');
if(st.enemyLegion&&st.enemyLegion.count>0){var lk=hitLeg(st.enemyLegion,calcDmg(st,a,{lv:st.enemyLegion.lv,armor:'【凡铁】',race:'杂兵',name:st.enemyLegion.name},sk,1.2));logs.push('🌪️ 范围攻势横扫敌阵，击溃军势 '+lk+' 人！');}
}else if(!sk&&isCleave(a.weapon)){
var adj=st.enemies.find(function(o){return o.id!==te.id&&o.status==='alive'&&o.hp>0;});
if(adj){var cd=calcDmg(st,a,adj,null,0.4),cr=hitUnit(adj,cd,anti,a,st,logs,{sk:null});logs.push(cr.ev?'💨 ['+adj.name+'] 躲开了顺劈余势。':'🪓 顺劈波及 ['+adj.name+']，追加 '+cr.ac+' 伤害。');}
else if(st.enemyLegion&&st.enemyLegion.count>0){var ck=hitLeg(st.enemyLegion,Math.round(d*0.5));if(ck>0)logs.push('🪓 顺劈扫倒敌军 '+ck+' 人。');}
}
if(usedMeta)a.metaOn=false;
}else if(st.enemyLegion&&st.enemyLegion.count>0){
if(!a.dragonForm&&!a.wUnworn&&!a.wUnbrk&&a.wDur>0&&(!sk||!/魔法|大魔法|咒术|神术|盾技/.test(sk.type))){a.wHits=(a.wHits||0)+1;}
var ld=calcDmg(st,a,{lv:st.enemyLegion.lv,armor:'【凡铁】',race:'杂兵',name:st.enemyLegion.name},sk,aoe?1.2:0.75),kc=hitLeg(st.enemyLegion,ld);
if(a.metaOn&&isArcaneMetaSkill(a,sk))a.metaOn=false;
if(st.mode==='lethal'&&st.round===1&&st.initPhase==='ambush'&&st.ambushStrikeReady&&a.id==='player_main')st.ambushStrikeReady=false;
logs.push('⚔️ ['+a.name+'] 以'+lb+'突入敌阵，斩杀敌军 '+kc+' 人（伤害 '+ld+'）！');
}
if(a.boost>1)a.boost=1;a.shieldBashBoost=false;
}
function castSanct(st,u,sk,logs){
var _prSc=(getHellWpnKind(u)==='priest')?1.22:1;var hv=Math.round((magAtk(u.lv,u.job,u.race)*1.4+sk.mp*2.5)*(isHoly(u.job)?1.35:1)*0.75*(1+(u.raceSyn?u.raceSyn.healB:0))*_prSc),sv=Math.round((Math.max(baseAtk(u.lv,u.job,u.race),magAtk(u.lv,u.job,u.race))*1.2+sk.mp*2.2)*0.75*(1+(u.raceSyn?u.raceSyn.shieldB:0))*_prSc);
st.allies.forEach(function(x){if(x.active&&x.hp>0){var _xSaH=x.spiritAura,_isHlS=/圣|神术/.test((sk.type||'')+' '+(sk.name||'')),_posHm=(_xSaH&&(_xSaH.angN>0||_xSaH.demN>0))?Math.max(0.1,1+(_isHlS?_xSaH.holyHealNet:_xSaH.healInB)):(x.posAngel?1.20:(x.posDemon&&_isHlS?0.80:1));var _ahCutS=(x.antiHealT>0&&_isHlS)?(1-(x.antiHealPct||0.35)):1;var xhv=Math.round(hv*(1+(x.accMod?x.accMod.healIn:0))*_posHm*_ahCutS),xsv=Math.round(sv*(1+(x.accMod?x.accMod.shieldB:0)));x.hp=Math.min(x.maxHp,x.hp+xhv);x.mp=Math.min(x.maxMp,x.mp+Math.max(4,Math.round(x.maxMp*0.15)));x.shield=(x.shield||0)+xsv;if(getHellWpnKind(u)==='priest'){x.hellThorns=true;x.hellCleanseT=2;}x.poison=false;x.bleed=false;}});
var burned=0;st.enemies.forEach(function(e){if(e.status==='alive'&&e.hp>0&&isDark(e.race,e.name)){hitUnit(e,calcDmg(st,u,e,sk,0.6),true,u,st,logs,{sk:sk});burned++;}});
if(st.zone==='sea'&&st.ship&&st.ship.hp>0){var _shS0=Math.round(sv*0.6);st.ship.shield=(st.ship.shield||0)+_shS0;logs.push('⚓🛡️ 圣辉结界同步守护 ['+st.ship.name+'] 船体 +'+_shS0+' 护盾！');}
logs.push('🌟 ['+u.name+'] 展开【'+sk.name+'】：全队回复 '+hv+' 生命与15%魔力、获 '+sv+' 圣盾并净化毒素'+(burned?'，同时灼伤 '+burned+' 名魔族/亡灵！':'！'));
}
function runActorSkill(st,actor,idx,logs){
var _ask=getUnitActiveSkills(actor);
var sk=idx>=0?parseSkill(_ask[idx]):null;
var _pfAct=sk?getSkillProf(actor,sk):null;
if(sk){if(skDisabledByEq(actor,sk))return false;if(/双刃合击|副手速射|法典回流/.test(sk.name)&&(actor.offCd||0)>0)return false;if(/妙手空空/.test(sk.name)&&(actor.stealCd||0)>0)return false;var costMp=skEffMp(actor,sk);if(actor.mp<costMp)return false;actor.mp-=costMp;}
actor.acted=true;actor.turnDone=true;
if(sk&&sk.isSanct){if(isSpellSkill(actor,sk)&&actor.silentLeft>0)actor.silentLeft--;castSanct(st,actor,sk,logs);}
else if(sk&&sk.isUtil){
var _uMut=(_pfAct&&_pfAct.tier>=4&&_pfAct.mut)?_pfAct.mut:null;
if(/魔力感知|破绽嗅探/.test(sk.name)){fixLock(st);var mk=st.enemies.find(function(e){return e.id===st.lockId&&e.status==='alive';});if(mk){mk.marked=true;if(_uMut&&_uMut.markExtra){var mk2=st.enemies.find(function(e){return e.id!==mk.id&&e.status==='alive'&&e.hp>0;});if(mk2)mk2.marked=true;}logs.push('👁️ ['+actor.name+'] 催动【'+sk.name+'】洞察 ['+mk.name+'] 弱点，对其后续伤害 +15%'+(_uMut?'（✦真视破绽）':'')+'！');}else logs.push('👁️ ['+actor.name+'] 催动【'+sk.name+'】探查战场波动。');}
else if(/暗影潜行|影幕隐匿|猫步疾影/.test(sk.name)){actor.evade=(_uMut&&_uMut.evade2)?2:1;actor.boost=(_uMut&&_uMut.boostVal)?_uMut.boostVal:1.35;logs.push('👤 ['+actor.name+'] 施展【'+sk.name+'】隐入阴影（'+(_uMut?'✦2次闪避 + 下次攻击+45%':'高额闪避 + 下次攻击 +35%')+'）！');}
else if(/疾步闪避|疾风护身架势|瞬跃脱身/.test(sk.name)){actor.evade=(_uMut&&_uMut.evade2)?2:1;if(_uMut&&_uMut.boostVal)actor.boost=Math.max(actor.boost||1,_uMut.boostVal);logs.push('💨 ['+actor.name+'] 施展【'+sk.name+'】，'+(_uMut?'✦残影瞬步：获 2 次高额闪避且下次攻+45%':'下一次受击享 60% 闪避')+'！');}
else if(/迅影步法/.test(sk.name)){actor.evade=Math.max(actor.evade||0,1);var _xySh=Math.max(6,Math.round(actor.maxHp*0.10));actor.shield=(actor.shield||0)+_xySh;logs.push('💨 【疾步迅影】['+actor.name+'] 踏出迅影步法：获 60% 高额闪避 + '+_xySh+' 点风幕护盾！');}
else if(/法典回流/.test(sk.name)){actor.offCd=3;var _fdMp=Math.max(5,Math.round(actor.maxMp*0.15)),_fdSh=Math.max(8,Math.round(actor.maxHp*0.10));actor.mp=Math.min(actor.maxMp,actor.mp+_fdMp);actor.shield=(actor.shield||0)+_fdSh;logs.push('📖 【副手法典回流】['+actor.name+'] 催动副手法典：瞬回 +'+_fdMp+' MP 并凝结 '+_fdSh+' 点以太护盾（3T冷却）！');}
else if(/妙手空空/.test(sk.name)){actor.stealCd=2;fixLock(st);var _stE=st.enemies.find(function(e){return e.id===st.lockId&&e.status==='alive'&&e.hp>0;})||st.enemies.find(function(e){return e.status==='alive'&&e.hp>0;});if(_stE){var _is3H=hasFeat(actor,'三只手'),_stRes=_btStealFromEnemy(st,_stE,_is3H?0.45:0.35,_is3H?0.70:0.55,true);var _stIt='';if(!_stRes.noWallet&&(_is3H||Math.random()<0.45)){_stIt=(_stE.lv>=12?'中级生命药水':'低级生命药水');if(!st.stolenItems)st.stolenItems=[];st.stolenItems.push(_stIt);}var _stCtrl='';if(_stE.lv-actor.lv<10&&!(_stE.stunCd>0)){_stE.stun=true;_stE.charging=false;_stCtrl='并令其【惊愕失神】1 回合！';}else{_stCtrl='（目标镇定未失神）';}if(!_stRes.empty){logs.push('🤏 【专长·妙手空空】['+actor.name+'] 疾影探囊，自 ['+_stE.name+'] 钱袋顺走 +'+_stRes.text+(_stIt?' 与【'+_stIt+'】':'')+'（余：'+(_btFmtWallet(_stE.wallet)||'已掏空')+'｜撤退亦可带走）'+_stCtrl);}else{logs.push('🤏 【专长·妙手空空】['+actor.name+'] 疾影探囊，'+(_stRes.noWallet?('['+_stE.name+'] 无钱袋可窃'):('['+_stE.name+'] 钱袋已被掏空'))+(_stIt?'，顺走【'+_stIt+'】':'')+_stCtrl);}}else{logs.push('🤏 ['+actor.name+'] 施展妙手空空，但眼前已无目标。');}}
else{actor.boost=Math.max(actor.boost||1,1.35+(_pfAct?_pfAct.dmgB*0.3:0));logs.push('✨ ['+actor.name+'] 催动【'+sk.name+'】，下次攻击伤害提升 +'+Math.round((actor.boost-1)*100)+'%！');}
if(_uMut&&_uMut.mpRec&&actor.maxMp>0){var _uMp=Math.max(2,Math.round(actor.maxMp*_uMut.mpRec));actor.mp=Math.min(actor.maxMp,actor.mp+_uMp);logs.push('✨ 【✦极意回蓝】['+actor.name+'] 回复 +'+_uMp+' MP！');}
}else if(sk&&sk.isHeal){
var hBr=getBranch(actor),_hPfM=1+(_pfAct?_pfAct.dmgB:0),_hMut=(_pfAct&&_pfAct.tier>=4&&_pfAct.mut)?_pfAct.mut:null,hv=Math.round((magAtk(actor.lv,actor.job,actor.race)*1.4+sk.mp*2.5)*(isHoly(actor.job)?1.35:1)*(hBr==='晨曦纯愈'?1.2:(hBr==='战牧惩戒'?1.15:1))*(1+(actor.raceSyn?actor.raceSyn.healB:0)+(actor.offKind==='tome'&&!isTwoHandWeapon(actor.weapon)?(actor.offMagB||0):0))*_hPfM),clr=/净化|净毒|清毒|大圣愈/.test(sk.name)||!!(_hMut&&_hMut.cleanse1),pImm=(clr&&hBr==='晨曦纯愈');
var hasSpring=hasFeat(actor,'圣泉余晖');
function applyH(t0,val){var _tSaH=t0.spiritAura,_isHlS2=/圣|神术/.test((sk.type||'')+' '+(sk.name||'')),_pHm=(_tSaH&&(_tSaH.angN>0||_tSaH.demN>0))?Math.max(0.1,1+(_isHlS2?_tSaH.holyHealNet:_tSaH.healInB)):(t0.posAngel?1.20:(t0.posDemon&&_isHlS2?0.80:1));var _ahCut=(t0.antiHealT>0&&_isHlS2)?(1-(t0.antiHealPct||0.35)):1;var _prHw=(actor&&getHellWpnKind(actor)==='priest')?1.22:1;val=Math.round(val*(1+(t0.accMod?t0.accMod.healIn:0))*_pHm*_ahCut*_prHw*(hasFeat(t0,'试药怪胎')?0.80:1));if(actor&&getHellWpnKind(actor)==='priest'&&clr){st.allies.forEach(function(xa){if(xa.active&&xa.hp>0)xa.hellCleanseT=2;});}var ov=Math.max(0,(t0.hp+val)-t0.maxHp);t0.hp=Math.min(t0.maxHp,t0.hp+val);var _ovR=(hasSpring?0.5:0)+((_hMut&&_hMut.overShield)?0.15:0);
if(_ovR>0&&ov>0){t0.shield=(t0.shield||0)+Math.round(ov*Math.min(0.65,_ovR)*(hasFeat(t0,'磐石铁骨')?1.15:1)*(1+(t0.accMod?t0.accMod.shieldB:0)));}
if(_hMut&&_hMut.healShield){t0.shield=(t0.shield||0)+Math.max(4,Math.round(val*_hMut.healShield));}
if(hasSpring){t0.psnImm=Math.max(t0.psnImm||0,1);}if(clr){t0.poison=false;t0.bleed=false;if(pImm)t0.psnImm=1;}else if(/急救/.test(sk.name))t0.bleed=false;else if(/安神咒/.test(sk.name)){t0.slowed=false;t0.bloodFearT=0;t0.bloodFearHalfT=0;}}
if(sk.selfOnly){applyH(actor,hv);logs.push('✨ ['+actor.name+'] 催动防具【'+sk.name+'】，自身恢复 '+hv+' 生命'+(hasSpring?'（圣泉溢疗转盾+免毒）':pImm?'并净毒免毒1回合':clr?'并清除毒素':'')+'！');}
else if(sk.isAoe){var gh=Math.round(hv*0.75);st.allies.forEach(function(x){if(x.active&&x.hp>0)applyH(x,gh);});logs.push('✨ ['+actor.name+'] 施放群疗【'+sk.name+'】，全队恢复 '+gh+' 生命'+(hasSpring?'（圣泉溢疗转盾+免毒）':pImm?'并净毒免毒1回合':'')+'！');}
else{var lw=st.allies.filter(function(x){return x.active&&x.hp>0;}).sort(function(a,b){return a.hp/a.maxHp-b.hp/b.maxHp;})[0]||actor;applyH(lw,hv);logs.push('✨ ['+actor.name+'] 施放【'+sk.name+'】，为 ['+lw.name+'] 恢复 '+hv+' 生命'+(hasSpring?'（圣泉溢疗转盾+免毒）':pImm?'并净毒免毒1回合':'')+'！');}
if(isSpellSkill(actor,sk)&&actor.silentLeft>0)actor.silentLeft--;
}else if(sk&&sk.isShield){if(sk.type==='盾技'&&hasIntactShield(actor))actor.shieldCounter=1;
var sBr=getBranch(actor),_sPfM=1+(_pfAct?_pfAct.dmgB:0),_sMut=(_pfAct&&_pfAct.tier>=4&&_pfAct.mut)?_pfAct.mut:null,sbv=Math.max(baseAtk(actor.lv,actor.job,actor.race),magAtk(actor.lv,actor.job,actor.race)),svBase=Math.round((sbv*1.2+sk.mp*2.2)*(isHoly(actor.job)?1.25:1)*((sBr==='秘法护阵'||sBr==='圣盾结界')?1.2:1)*(hasFeat(actor,'磐石铁骨')?1.15:1)*(1+(actor.raceSyn?actor.raceSyn.shieldB:0))*_sPfM),sv=Math.round(svBase*(1+(actor.accMod?actor.accMod.shieldB:0)));if(isSpellSkill(actor,sk)&&actor.silentLeft>0)actor.silentLeft--;
if(sk.isAoe){st.allies.forEach(function(x){if(x.active&&x.hp>0){var xsv=Math.round(svBase*(1+Math.max(actor.accMod?actor.accMod.shieldB:0,x.accMod?x.accMod.shieldB:0)));x.shield=(x.shield||0)+xsv;if(sk.isThorn){x.thorns=true;if(_sMut&&_sMut.shThorns)x.thornsBonus=0.05;}else if(_sMut&&_sMut.shThorns){x.mutThorns=Math.max(x.mutThorns||0,0.15);}if(/护盾墙/.test(sk.name))x.shWallT=2;if(/不动圣壁/.test(sk.name))x.guardBreakImm=Math.max(x.guardBreakImm||0,1);if(/圣盾天幕/.test(sk.name)){x.poison=false;x.bleed=false;x.burnT=0;x.frostT=0;}}});if(st.zone==='sea'&&st.ship&&st.ship.hp>0){var _hs=Math.round(sv*0.6);st.ship.shield=(st.ship.shield||0)+_hs;logs.push('⚓🛡️ 群体护盾结界同步覆盖 ['+st.ship.name+'] 船体 +'+_hs+' 护盾！');}logs.push('🛡️ ['+actor.name+'] 展开【'+sk.name+'】，全队获 '+sv+' 护盾'+(sk.isThorn?'（含25%反伤）':'')+'！');}
else{actor.shield=(actor.shield||0)+sv;if(sk.isThorn){actor.thorns=true;if(_sMut&&_sMut.shThorns)actor.thornsBonus=0.05;}else if(_sMut&&_sMut.shThorns){actor.mutThorns=Math.max(actor.mutThorns||0,0.15);}if(/焦盾震/.test(sk.name))actor.hellThorns=true;if(sBr==='秘法护阵')actor.shieldArcane=true;var _sCln='';if(/圣龙覆甲壁|圣焰龙翼御壁/.test(sk.name)){if(actor.poison){actor.poison=false;_sCln='并净毒';}else if(actor.bleed){actor.bleed=false;_sCln='并止血';}else if(actor.frostT>0){actor.frostT=0;_sCln='并驱寒';}else if(actor.slowed){actor.slowed=false;_sCln='并解迟缓';}}logs.push('🛡️ ['+actor.name+'] 催动【'+sk.name+'】，获 '+sv+' 护盾'+(sk.isThorn?'（含25%反伤）':'')+(_sCln?'，'+_sCln:'')+'！');}
}else if(sk&&/双刃合击/.test(sk.name)){
actor.offCd=2;fixLock(st);var _dbT=st.enemies.find(function(e){return e.id===st.lockId&&e.status==='alive'&&e.hp>0;})||st.enemies.find(function(e){return e.status==='alive'&&e.hp>0;});
if(_dbT){
  var _d1=calcDmg(st,actor,_dbT,{name:'双刃合击·主刃',type:'战技',mp:10,mult:1.05,isOffhandSkill:true},1);
  var _r1=hitUnit(_dbT,_d1,false,actor,st,logs,{sk:sk});
  var _d2Sc=0.55*(actor.offResonance?1.25:1)*(hasFeat(actor,'双刃协奏')?1.15:1);
  var _d2=calcDmg(st,actor,_dbT,{name:'双刃合击·副刃',type:'武器',mp:0,mult:1,elem:actor.offElem||'',isOffhandSkill:true},_d2Sc);
  var _dbEx=[];
  if(actor.offElem&&_dbT.elemAura&&_dbT.lv-actor.lv<10){
    if((_dbT.elemAura==='ice'&&actor.offElem==='fire')||(_dbT.elemAura==='fire'&&actor.offElem==='ice')){_d2=Math.round(_d2*(hasFeat(actor,'元素共鸣')?1.5:1.25));_dbT.elemAura='';_dbT.elemAuraT=0;_dbEx.push('🔥双刃融化');}
  }
  var _r2=(_dbT.hp>0)?hitUnit(_dbT,_d2,false,actor,st,logs,{sk:sk}):{ac:0,ev:false};
  if(hasFeat(actor,'双刃协奏')){var _dbRmp=Math.max(1,Math.round(skEffMp(actor,sk)*0.15));actor.mp=Math.min(actor.maxMp,actor.mp+_dbRmp);_dbEx.push('🎵返蓝+'+_dbRmp);}
  logs.push('⚔️⚔️ 【副手·双刃合击】['+actor.name+'] 主副双刃齐挥重创 ['+_dbT.name+'] '+(_r1.ac+_r2.ac)+' 伤（主'+_r1.ac+'+副'+_r2.ac+(_dbEx.length?'·'+_dbEx.join('·'):'')+'｜2T冷却）'+(_dbT.hp===0?'（击杀！）':'！'));
}else{doAtk(st,actor,sk,false,logs);}
}else if(sk&&/副手速射/.test(sk.name)){
actor.offCd=2;fixLock(st);var _xbT=st.enemies.find(function(e){return e.id===st.lockId&&e.status==='alive'&&e.hp>0;})||st.enemies.find(function(e){return e.status==='alive'&&e.hp>0;});
if(_xbT){
  var _xbSc=0.95*(actor.offResonance?1.25:1)*(hasFeat(actor,'双刃协奏')?1.15:1);
  var _xbD=calcDmg(st,actor,_xbT,{name:'副手速射',type:'武器',mp:8,mult:1,elem:actor.offElem||'',isOffhandSkill:true},_xbSc);
  var _xbR=hitUnit(_xbT,_xbD,false,actor,st,logs,{sk:sk,noEvade:true});
  var _xbBrk='';if(_xbT.charging&&_xbT.lv-actor.lv<10){_xbT.charging=false;_xbBrk=' 💥精准断咏打断蓄力！';}
  logs.push('🏹 【副手速射】['+actor.name+'] 拔出副手弩铳无视闪避点射 ['+_xbT.name+'] 造成 '+_xbR.ac+' 伤（2T冷却）'+_xbBrk+(_xbT.hp===0?'（击杀！）':'！'));
}else{doAtk(st,actor,sk,false,logs);}
}else{doAtk(st,actor,sk,idx===-2,logs);}
if(sk)recordSkillUse(st,actor,sk,logs);
return true;
}
function allyAI(st,logs){
st.allies.filter(function(a,i){return i>0&&a.active&&!a.turnDone&&a.status==='alive'&&a.hp>0;}).forEach(function(al){
if(!hasEn(st))return;al.acted=true;al.turnDone=true;
var _alEq=(al.armor||'')+' '+(al.weapon||''),collared=!!al.mpLocked||(al.roleTag==='奴'&&!isVampire(al.race,al.name)&&/颈环|项圈/.test(_alEq)&&!/无颈环|无项圈|未戴颈环|未戴项圈|摘环/.test(_alEq));
if(al.frozen){al.frozen=false;al.freezeCd=2;logs.push('🧊 ['+al.name+'] 陷入【冰封冻僵】，本回合无法行动！');return;}
var sks=collared?[]:getUnitActiveSkills(al).map(parseSkill),snS=sks.find(function(s){return s.isSanct&&al.mp>=skEffMp(al,s);}),hs=sks.find(function(s){return s.isHeal&&!s.isSanct&&al.mp>=skEffMp(al,s);}),shS=sks.find(function(s){return s.isShield&&!s.isSanct&&al.mp>=skEffMp(al,s);});
var inj=st.allies.filter(function(x){return x.active&&x.status==='alive'&&x.hp>0&&x.hp/x.maxHp<0.65;}).sort(function(a,b){return a.hp/a.maxHp-b.hp/b.maxHp;})[0];
if(snS&&(inj||al.shield===0&&st.enemies.some(function(e){return e.status==='alive'&&isDark(e.race,e.name);}))){al.mp-=skEffMp(al,snS);if(/魔法|大魔法|咒术|神术|圣技/.test(snS.type)&&al.silentLeft>0)al.silentLeft--;castSanct(st,al,snS,logs);recordSkillUse(st,al,snS,logs);return;}
if(hs&&((hs.selfOnly&&al.hp/al.maxHp<0.65)||(!hs.selfOnly&&inj))){
al.mp-=skEffMp(al,hs);if(/魔法|大魔法|咒术|神术|圣技/.test(hs.type)&&al.silentLeft>0)al.silentLeft--;var hv=Math.round((magAtk(al.lv,al.job,al.race)*1.4+hs.mp*2.5)*(isHoly(al.job)?1.35:1)*(getBranch(al)==='晨曦纯愈'?1.2:(getBranch(al)==='战牧惩戒'?1.15:1))*(1+(al.raceSyn?al.raceSyn.healB:0))),clr=/净化|净毒|清毒|大圣愈/.test(hs.name),hasSpA=hasFeat(al,'圣泉余晖');
function _ah(x,val){var _aSaH=x.spiritAura,_isHlS3=/圣|神术/.test((hs.type||'')+' '+(hs.name||'')),_pHmA=(_aSaH&&(_aSaH.angN>0||_aSaH.demN>0))?Math.max(0.1,1+(_isHlS3?_aSaH.holyHealNet:_aSaH.healInB)):(x.posAngel?1.20:(x.posDemon&&_isHlS3?0.80:1));var _ahCutA=(x.antiHealT>0&&_isHlS3)?(1-(x.antiHealPct||0.35)):1;var r=Math.round(val*(1+(x.accMod?x.accMod.healIn:0))*_pHmA*_ahCutA),ov=Math.max(0,(x.hp+r)-x.maxHp),bf0=x.hp;x.hp=Math.min(x.maxHp,x.hp+r);if(hasSpA){if(ov>0)x.shield=(x.shield||0)+Math.round(ov*0.5*(hasFeat(x,'磐石铁骨')?1.15:1)*(1+(x.accMod?x.accMod.shieldB:0)));x.psnImm=Math.max(x.psnImm||0,1);}if(clr){x.poison=false;x.bleed=false;}else if(/急救/.test(hs.name))x.bleed=false;return x.hp-bf0;}
if(hs.selfOnly){var g0=_ah(al,hv);logs.push('💚 ['+al.name+'] 催动防具【'+hs.name+'】，自身恢复 '+g0+' 生命。');}
else if(hs.isAoe){var gh=Math.round(hv*0.75);st.allies.forEach(function(x){if(x.active&&x.hp>0)_ah(x,gh);});logs.push('💚 ['+al.name+'] 施放群疗【'+hs.name+'】，全队恢复 '+gh+' 生命！');}
else{var g1=_ah(inj,hv);logs.push('💚 ['+al.name+'] 施放【'+hs.name+'】，为 ['+inj.name+'] 恢复 '+g1+' 生命。');}
recordSkillUse(st,al,hs,logs);return;
}
if(shS&&al.shield===0&&(al.hp/al.maxHp<0.75||Math.random()<0.25)){
al.mp-=skEffMp(al,shS);if(/魔法|大魔法|咒术|神术|圣技/.test(shS.type)&&al.silentLeft>0)al.silentLeft--;var sBrA=getBranch(al),svBaseA=Math.round((Math.max(baseAtk(al.lv,al.job,al.race),magAtk(al.lv,al.job,al.race))*1.2+shS.mp*2.2)*(isHoly(al.job)?1.25:1)*((sBrA==='秘法护阵'||sBrA==='圣盾结界')?1.2:1)*(hasFeat(al,'磐石铁骨')?1.15:1)*(1+(al.raceSyn?al.raceSyn.shieldB:0))),sv=Math.round(svBaseA*(1+(al.accMod?al.accMod.shieldB:0)));
if(shS.isAoe){st.allies.forEach(function(x){if(x.active&&x.hp>0){var xsv2=Math.round(svBaseA*(1+Math.max(al.accMod?al.accMod.shieldB:0,x.accMod?x.accMod.shieldB:0)));x.shield=(x.shield||0)+xsv2;if(shS.isThorn)x.thorns=true;}});if(st.zone==='sea'&&st.ship&&st.ship.hp>0){var _hsA=Math.round(sv*0.6);st.ship.shield=(st.ship.shield||0)+_hsA;logs.push('⚓🛡️ 群体护盾同步守护 ['+st.ship.name+'] 船体 +'+_hsA+' 护盾！');}logs.push('🛡️ ['+al.name+'] 展开【'+shS.name+'】，全队获得 '+sv+' 护盾！');}
else{al.shield=(al.shield||0)+sv;if(shS.isThorn)al.thorns=true;if(sBrA==='秘法护阵')al.shieldArcane=true;var _aCln='';if(/圣龙覆甲壁/.test(shS.name)){if(al.poison){al.poison=false;_aCln='并净毒';}else if(al.bleed){al.bleed=false;_aCln='并止血';}else if(al.frostT>0){al.frostT=0;_aCln='并驱寒';}else if(al.slowed){al.slowed=false;_aCln='并解迟缓';}}logs.push('🛡️ ['+al.name+'] 展开【'+shS.name+'】，获得 '+sv+' 护盾'+(shS.isThorn?'（含反伤）':'')+(_aCln?'，'+_aCln:'')+'。');}
recordSkillUse(st,al,shS,logs);return;
}
if(st.mode==='lethal'&&st.round===1&&st.initPhase==='surprised'){al.defending=true;if(hasIntactShield(al))al.guardStance='shield_guard';var rmA=Math.max(2,Math.round(al.maxMp*0.05));al.mp=Math.min(al.maxMp,al.mp+rmA);logs.push('🛡️ ['+al.name+'] 遇袭第 1 回合受惊失衡，立刻转入【'+(al.guardStance==='shield_guard'?'持盾防御':'架势防御')+'】（回 '+rmA+' MP）。');return;}
if(hasIntactShield(al)){
  var _hasChgE=st.enemies.some(function(e){return e.status==='alive'&&e.charging;});
  if((al.hp/Math.max(1,al.maxHp)<0.45)||(_hasChgE&&Math.random()<0.55)){
    al.defending=true;al.guardStance='shield_guard';al.parryStreak=0;var _amG=Math.max(2,Math.round(al.maxMp*0.05));al.mp=Math.min(al.maxMp,al.mp+_amG);
    logs.push('🛡️ ['+al.name+'] 举起【'+al.shShape+'】转入【持盾防御】（挡物伤·盾耐久'+al.shDur+'%·回+'+_amG+'MP）！');return;
  }
  var _hasMeleeE=st.enemies.some(function(e){return e.status==='alive'&&!isRangedUnit(e);});
  if(_hasMeleeE&&(al.parryStreak||0)<2&&Math.random()<(getBranch(al)==='盾剑壁垒'||hasFeat(al,'铁壁弹反')?0.26:0.15)){
    al.guardStance='shield_parry';
    logs.push('⚡🛡️ ['+al.name+'] 横盾沉身进入【持盾弹反】戒备（盾耐久'+al.shDur+'%）！');return;
  }
}
var as=sks.filter(function(s){return !s.isHeal&&!s.isShield&&!s.isUtil&&!skDisabledByEq(al,s)&&al.mp>=skEffMp(al,s);}).sort(function(a,b){return b.mp-a.mp;}),ch=as[0]||null;
if(ch)al.mp-=skEffMp(al,ch);
doAtk(st,al,ch,!ch&&isGiant(al)&&(st.enemies.filter(function(e){return e.status==='alive';}).length>1||(st.enemyLegion&&st.enemyLegion.count>0)),logs);
if(ch)recordSkillUse(st,al,ch,logs);
});
if(st.allyLegion&&st.allyLegion.count>0&&hasEn(st)&&!(st.mode==='lethal'&&st.round===1&&st.initPhase==='surprised')){
var cb=Math.round(st.allyLegion.count*(6+st.allyLegion.lv*2.5));
if(st.enemyLegion&&st.enemyLegion.count>0)logs.push('🚩 ['+st.allyLegion.name+'] 正面推进，击溃敌军 '+hitLeg(st.enemyLegion,cb)+' 人！');
else{var t=st.enemies.find(function(e){return e.status==='alive'&&e.hp>0;});if(t){var td=Math.max(5,Math.round(cb*0.35));hitUnit(t,td,false,null,st,logs);logs.push('🚩 ['+st.allyLegion.name+'] 齐射围攻 ['+t.name+']，造成 '+td+' 伤害。');}}
}
}
function isBtIntOn(){try{return _btLsGet('eld_bt_int')!=='0';}catch(e){return true;}}
function enTurn(st,logs,startIdx,resumeAct){
var lvA=st.allies.filter(function(a){return a.active&&a.status==='alive'&&a.hp>0;});if(!lvA.length)return 'done';
var ambStgId=(!st._surpriseWave&&st.mode==='lethal'&&st.round===1&&st.initPhase==='ambush')?(st.ambushTargetId||''):'';
for(var ei=(startIdx||0);ei<st.enemies.length;ei++){
var en=st.enemies[ei];
if(!en||en.status!=='alive'||en.hp<=0)continue;
lvA=st.allies.filter(function(a){return a.active&&a.status==='alive'&&a.hp>0;});if(!lvA.length)break;
var tg,ch,anti,wasChg,chgMult,gAoe,aoe,isPsn,isBld,enUsedBlood,enUsedMeta,ex,effChg,d,enCrit,ecMul=1,covOrigId='';
var isResume=!!(resumeAct&&resumeAct.enIdx===ei&&resumeAct.snap);
if(isResume){
  var sn=resumeAct.snap;
  ch=sn.ch;anti=sn.anti;wasChg=sn.wasChg;chgMult=sn.chgMult;gAoe=sn.gAoe;aoe=sn.aoe;isPsn=sn.isPsn;isBld=sn.isBld;enUsedBlood=sn.enUsedBlood;enUsedMeta=sn.enUsedMeta;ex=(sn.ex||[]).slice();effChg=sn.effChg;d=sn.d;enCrit=sn.enCrit;ecMul=sn.ecMul||1;
  var origTg=st.allies.find(function(x){return x.id===resumeAct.origTgId;})||lvA[0];
  tg=origTg;
  if(resumeAct.rescId){
    var resc=st.allies.find(function(x){return x.id===resumeAct.rescId&&x.active&&x.status==='alive'&&x.hp>0;});
    if(resc&&resc.id!==origTg.id){
      covOrigId=origTg.id;
      tg=resc;
      var _rBase=Math.round(calcDmg(st,en,resc,ch,aoe?0.85:1)*effChg);
      if(ch&&ch.isSelfMelt&&resc.lv-en.lv<10)_rBase=Math.round(_rBase*1.15);
      if(enCrit)_rBase=Math.round(_rBase*ecMul);
      d=Math.max(1,Math.round(_rBase*0.85));
      ex.push('🚨替['+origTg.name+']挡刀');
      logs.push('🚨🛡️ 【危急截击·舍身挡刀！】千钧一发之际，['+resc.name+'] 飞身扑挡在 ['+origTg.name+'] 身前，硬接 ['+en.name+'] 瞄准 ['+origTg.name+'] 的致命攻势！');
      if(!Array.isArray(st.heroicCovers))st.heroicCovers=[];
      if(st.heroicCovers.length<8)st.heroicCovers.push(resc.name+' 千钧一发替 '+origTg.name+' 挡下 ['+en.name+'] 的致命攻势');
    }
  }
}else{
var _prevEnStance=en.guardStance;en.defending=false;en.guardStance='';if(_prevEnStance!=='shield_parry')en.parryStreak=0;
if(ambStgId&&en.id===ambStgId){logs.push('💫 ['+en.name+'] 遭主角突袭陷入【惊愕失衡】，第 1 回合仓促招架无法反击！');continue;}
if(en.frozen){en.frozen=false;en.freezeCd=2;en.charging=false;logs.push('🧊 ['+en.name+'] 陷入【冰封冻僵】，全身僵直无法任何操作！');continue;}
if(en.stun){en.stun=false;en.stunCd=2;en.charging=false;logs.push('⛓️ ['+en.name+'] 受禁锢/封印压制，本回合无法行动！');continue;}
if(en.blind){en.blind=false;en.charging=false;logs.push('✨ ['+en.name+'] 陷入强光致盲，攻击落空！');continue;}
var lvE=st.enemies.filter(function(x){return x.status==='alive'&&x.hp>0;});
var sks=getUnitActiveSkills(en).map(parseSkill);
var healSks=sks.filter(function(s){return (s.isHeal||s.isSanct)&&en.mp>=skEffMp(en,s);}).sort(function(a,b){return (b.isAoe?1:0)-(a.isAoe?1:0)||b.mp-a.mp;});
var shS=sks.find(function(s){return s.isShield&&!s.isHeal&&!s.isSanct&&en.mp>=skEffMp(en,s);});
var isPriest=(baseJob(en.job).replace(/^圣·/,'')==='祭司');
var healThr=isPriest?0.62:0.48;
var lowE=lvE.slice().sort(function(a,b){return (a.hp/Math.max(1,a.maxHp))-(b.hp/Math.max(1,b.maxHp));})[0];
var hurtCnt=lvE.filter(function(x){return x.hp/Math.max(1,x.maxHp)<0.75;}).length;
if(!en.charging&&healSks.length&&lowE){
var lowRatio=lowE.hp/Math.max(1,lowE.maxHp);
var aoeHeal=healSks.find(function(s){return s.isAoe;});
var singleHeal=healSks.find(function(s){return !s.isAoe;})||healSks[0];
if(aoeHeal&&(hurtCnt>=2||lowRatio<healThr)){
en.mp-=skEffMp(en,aoeHeal);if(/魔法|大魔法|咒术|神术|圣技/.test(aoeHeal.type)&&en.silentLeft>0)en.silentLeft--;
var hvA=Math.round((magAtk(en.lv,en.job,en.race)*1.4+aoeHeal.mp*2.5)*(isHoly(en.job)?1.35:1)*(getBranch(en)==='晨曦纯愈'?1.2:(getBranch(en)==='战牧惩戒'?1.15:1))*(1+(en.raceSyn?en.raceSyn.healB:0))*0.75);
var hasSprA=hasFeat(en,'圣泉余晖');
lvE.forEach(function(x){
var rgh=Math.round(hvA*(1+(x.accMod?x.accMod.healIn:0))*(x.healCut?0.8:1));
var ov=Math.max(0,(x.hp+rgh)-x.maxHp);x.hp=Math.min(x.maxHp,x.hp+rgh);
if(hasSprA&&ov>0)x.shield=(x.shield||0)+Math.round(ov*0.5);
if(/净化|净毒|清毒|大圣愈/.test(aoeHeal.name)){x.poison=false;x.bleed=false;}
});
logs.push('💚 ['+en.name+'] 见队友血线告急，施放群疗【'+aoeHeal.name+'】为敌方全员恢复 '+hvA+' 生命！');
continue;
}else if(lowRatio<healThr&&singleHeal){
en.mp-=skEffMp(en,singleHeal);if(/魔法|大魔法|咒术|神术|圣技/.test(singleHeal.type)&&en.silentLeft>0)en.silentLeft--;
var hvS=Math.round((magAtk(en.lv,en.job,en.race)*1.4+singleHeal.mp*2.5)*(isHoly(en.job)?1.35:1)*(getBranch(en)==='晨曦纯愈'?1.2:(getBranch(en)==='战牧惩戒'?1.15:1))*(1+(en.raceSyn?en.raceSyn.healB:0)));
var rhv=Math.round(hvS*(1+(lowE.accMod?lowE.accMod.healIn:0))*(lowE.healCut?0.8:1));
var ovS=Math.max(0,(lowE.hp+rhv)-lowE.maxHp);lowE.hp=Math.min(lowE.maxHp,lowE.hp+rhv);
if(hasFeat(en,'圣泉余晖')&&ovS>0)lowE.shield=(lowE.shield||0)+Math.round(ovS*0.5);
if(/净化|净毒|清毒|大圣愈/.test(singleHeal.name)){lowE.poison=false;lowE.bleed=false;}
logs.push('💚 ['+en.name+'] 施放【'+singleHeal.name+'】及时救治 '+(lowE.id===en.id?'自身':('队友 ['+lowE.name+']'))+'，恢复 '+rhv+' 生命！');
continue;
}
}
if(!en.charging&&shS&&((en.shield===0&&en.hp/en.maxHp<0.55)||(shS.isAoe&&hurtCnt>=1&&lvE.every(function(x){return (x.shield||0)===0;})))&&Math.random()<0.42){
en.mp-=skEffMp(en,shS);if(/魔法|大魔法|咒术|神术|圣技/.test(shS.type)&&en.silentLeft>0)en.silentLeft--;
var _eSBr=getBranch(en),sv=Math.round((Math.max(baseAtk(en.lv,en.job,en.race),magAtk(en.lv,en.job,en.race))*1.2+shS.mp*2.2)*(isHoly(en.job)?1.25:1)*((_eSBr==='秘法护阵'||_eSBr==='圣盾结界')?1.2:1)*(hasFeat(en,'磐石铁骨')?1.15:1)*(1+(en.raceSyn?en.raceSyn.shieldB:0))*(1+(en.accMod?en.accMod.shieldB:0)));
if(shS.isAoe){lvE.forEach(function(x){x.shield=(x.shield||0)+sv;if(shS.isThorn)x.thorns=true;});logs.push('🛡️ ['+en.name+'] 展开群盾【'+shS.name+'】，敌方全员获得 '+sv+' 护盾！');}
else{en.shield=sv;if(shS.isThorn)en.thorns=true;logs.push('🛡️ ['+en.name+'] 展开【'+shS.name+'】，获得 '+sv+' 护盾'+(shS.isThorn?'（含反伤）':'')+'！');}
continue;
}
if(!en.charging&&!st._surpriseWave&&hasIntactShield(en)){
  if(en.hp/Math.max(1,en.maxHp)<0.50&&Math.random()<0.34){
    en.defending=true;en.guardStance='shield_guard';var _emG=Math.max(2,Math.round(en.maxMp*0.05));en.mp=Math.min(en.maxMp,en.mp+_emG);
    logs.push('🛡️ ['+en.name+'] 举起【'+en.shShape+'】转入【持盾防御】（下回合常规物伤将被完挡，可用重刃/破甲/法术破解·盾耐久'+en.shDur+'%）！');continue;
  }
  if((en.parryStreak||0)<2&&lvA.some(function(a){return !isRangedUnit(a);})&&Math.random()<(getBranch(en)==='盾剑壁垒'||hasFeat(en,'铁壁弹反')?0.24:0.14)){
    en.guardStance='shield_parry';
    logs.push('⚡🛡️ ['+en.name+'] 横盾凝神进入【持盾弹反】戒备（近战物理易被弹反，建议改用法术/远程或重刃破防·盾耐久'+en.shDur+'%）！');continue;
  }
}
var tPool=lvA;
if(lvA.length>1&&!isRangedUnit(en)){
var frontA=lvA.filter(isFrontlineAlly);
if(frontA.length>0&&frontA.length<lvA.length&&Math.random()<0.75)tPool=frontA;
}
tg=tPool[Math.floor(Math.random()*tPool.length)];
if(tPool.length>1&&Math.random()<0.6){
var nonDef=tPool.filter(function(a){return !a.defending;});
var pool=nonDef.length?nonDef:tPool;
tg=pool.slice().sort(function(a,b){return (a.hp/Math.max(1,a.maxHp))-(b.hp/Math.max(1,b.maxHp));})[0];
}
var as=sks.filter(function(s){return !s.isHeal&&!s.isShield&&!s.isUtil&&!s.isSanct&&en.mp>=skEffMp(en,s);});
var cands=as.map(function(s){
var est=calcDmg(st,en,tg,s,s.isAoe?0.85:1,true);
if(s.isAoe&&lvA.length>1)est*=1+0.55*Math.min(2,lvA.length-1);
if(s.isDrain&&en.hp<en.maxHp*0.8)est*=1.15;
if(s.isCtrl)est*=1.08;
return{sk:s,score:est};
});
var basicEst=calcDmg(st,en,tg,null,isGiant(en)&&lvA.length>1?0.85:1,true)*(isGiant(en)&&lvA.length>1?1.5:1);
cands.push({sk:null,score:basicEst});
cands.sort(function(a,b){return b.score-a.score;});
ch=null;
if(en.charging){ch=cands[0].sk;}
else if(cands.length>1&&cands[1].sk&&cands[1].score>=cands[0].score*0.75&&Math.random()<0.12){ch=cands[1].sk;}
else{ch=cands[0].sk;}
enUsedBlood=false;enUsedMeta=false;
if(ch&&hasFeat(en,'血祭燃魂')&&en.hp>en.maxHp*0.45&&(!/魔法|大魔法|咒术|神术/.test(ch.type)||ch.mp>=20)&&Math.random()<0.65){
en.bloodOn=true;enUsedBlood=true;en.hp=Math.max(1,en.hp-Math.max(3,Math.round(en.maxHp*0.15)));
}
if(ch&&hasFeat(en,'奥术超魔')&&isArcaneMetaSkill(en,ch)&&en.mp>=Math.ceil(skEffMp(en,ch)*1.4)&&Math.random()<0.6){
en.metaOn=true;enUsedMeta=true;
}
if(ch){var eCost=skEffMp(en,ch);if(en.mp>=eCost){en.mp-=eCost;if(isSpellSkill(en,ch)&&en.silentLeft>0)en.silentLeft--;}else{en.metaOn=false;enUsedMeta=false;ch=null;}}
chgMult=en.charging?1.6:1;wasChg=en.charging;en.charging=false;
anti=isAntiRegen(en,ch);
isPsn=isPsnSkill(ch)||(en.lv>=4&&/食尸鬼/.test(en.race+' '+en.name));isBld=!!(ch&&ch.isBleed);
gAoe=!ch&&isGiant(en)&&lvA.length>1;aoe=(ch&&ch.isAoe)||gAoe;ex=[];
if(enUsedBlood)ex.push('🩸敌燃魂');
if(enUsedMeta)ex.push('⚡敌超魔');
effChg=chgMult;
if(wasChg&&tg.accMod&&tg.accMod.critDef>0){effChg=+(1+(chgMult-1)*(1-tg.accMod.critDef)).toFixed(2);ex.push('⚫黑曜抗蓄');}
if(ch&&isDragonChild(en.race,en.job)&&/真影|苍穹破|旧约终焉|破锋斩|龙锋斩|撕裂爪|碎岳绝击|贯星破/.test(ch.name)){var _edrc=String(en.race||''),_edcSk=Object.assign({},ch);if(/半龙真影吐息|圣龙真影吐息|太古真影灭世息|圣龙真影天罚息|苍穹破|旧约终焉/.test(ch.name)){if(/炽焰红/.test(_edrc))_edcSk.isBurn=true;else if(/霜雪白/.test(_edrc)){_edcSk.isFrost=true;_edcSk.isStrongFreeze=true;}else if(/辉金霜焰/.test(_edrc)){_edcSk.isBurn=true;_edcSk.isFrost=true;_edcSk.isSelfMelt=true;}else if(/雷炎熔穹/.test(_edrc)){_edcSk.isBurn=true;_edcSk.isOverload=true;}else if(/极夜冰雷/.test(_edrc)){_edcSk.isFrost=true;_edcSk.isStrongFreeze=true;_edcSk.isSupercond=true;}else if(/深渊魔龙/.test(_edrc)){_edcSk.isBurn=true;_edcSk.isDrain=true;}}ch=_edcSk;}
d=Math.round(calcDmg(st,en,tg,ch,aoe?0.85:1)*effChg);
if(ch&&ch.isSelfMelt&&tg.lv-en.lv<10){d=Math.round(d*1.15);ex.push('🔥❄️霜焰融化+15%');}
var enCritBase=en.rank.indexOf('首领')!==-1?0.10:(en.rank.indexOf('精英')!==-1?0.08:0.05);
var _enPf=ch?getSkillProf(en,ch):null;
var enCritR=enCritBase+(getArmorWeight(en)==='light'?0.03:0)+(_enPf?_enPf.critB:0)+(hasFeat(en,'影隼灵瞳')?0.12:0)+(hasFeat(en,'命运眷顾者')?0.06:0)+(hasFeat(en,'致命要害')?0.15:0)+(ch&&ch.isHighCrit?0.10:0)+(en.accMod?en.accMod.critR:0)+(en.raceSyn?en.raceSyn.critR:0);
enCrit=(tg.lv-en.lv<10)&&!(st.mode!=='lethal'&&en.lv-tg.lv>=5)&&(enUsedBlood||rollChance(en,Math.min(0.75,enCritR)));
if(enCrit){ecMul=(hasFeat(en,'致命要害')?1.85:(enUsedBlood?1.65:1.5))+(en.accMod?en.accMod.critDmg:0);if(tg.accMod&&tg.accMod.critDef>0){ecMul=1+(ecMul-1)*(1-tg.accMod.critDef);ex.push('⚫黑曜减暴');}
if(getArmorWeight(tg)==='heavy')ecMul=1+(ecMul-1)*0.85;ecMul=+(ecMul.toFixed(2));d=Math.round(d*ecMul);ex.push('💥敌暴击×'+ecMul);}
if(st.zone==='sea'&&st.ship&&st.ship.hp>0){
if(st.ship.hasHelm&&Math.random()<0.10){logs.push('🧭💨 【总舵手急转舵】['+st.ship.name+'] 灵巧闪避了 ['+en.name+'] 的'+(wasChg?'蓄力轰击':(ch?('【'+ch.name+'】'):'攻船猛击'))+'！');en.bloodOn=false;en.metaOn=false;continue;}
var _sBase=(useMag(en,ch)?magAtk(en.lv,en.job,en.race):baseAtk(en.lv,en.job,en.race))*effWMult(en)*(ch?ch.mult:1)*effChg*(enCrit?ecMul:1)*(en.atkBuff?1.25:1)*((!st._surpriseWave&&st.mode==='lethal'&&st.round===1&&st.initPhase==='ambush')?0.8:1);
var _rawShipD=Math.max(1,Math.round(_sBase*(1-(st.ship.hullMit||0.25))));
var _shAbs=0;if(st.ship.shield>0){_shAbs=Math.min(st.ship.shield,_rawShipD);st.ship.shield-=_shAbs;_rawShipD-=_shAbs;}
st.ship.hp=Math.max(0,st.ship.hp-_rawShipD);
logs.push('⚓💥 ['+en.name+'] '+(wasChg?'蓄力猛击':'以'+(ch?('【'+ch.name+'】'):'猛攻'))+'轰中 ['+st.ship.name+'] 船体，造成 '+_rawShipD+' 船体伤害'+(_shAbs>0?'（船盾吸收'+_shAbs+'）':'')+'！（船体余 '+st.ship.hp+'/'+st.ship.maxHp+'）');
en.bloodOn=false;en.metaOn=false;continue;
}
if(st.zone==='underwater'&&hasWaterGear(en,st)===0){
if(Math.random()<0.25){logs.push('🫧 ['+en.name+'] 无避水防护水下攻势迟缓，'+(ch?('【'+ch.name+'】'):'攻击')+'受水流偏折落空！');en.bloodOn=false;en.metaOn=false;continue;}
if(getAtkElem(en,ch)==='thunder'){var _eShk=Math.max(3,Math.round(en.maxHp*0.15));en.hp=Math.max(1,en.hp-_eShk);logs.push('⚡🫧 ['+en.name+'] 水下引雷遭水体导电反噬 -'+_eShk+' HP！');}
}
var actCov=st.allies.find(function(x){return x.id!==tg.id&&x.active&&x.status==='alive'&&x.hp>0&&!x.frozen&&!x.stun&&x.coverTargetId===tg.id;});
if(actCov){
  var covOrig=tg;covOrigId=covOrig.id;tg=actCov;
  var _covD=Math.round(calcDmg(st,en,actCov,ch,aoe?0.85:1)*effChg);
  if(ch&&ch.isSelfMelt&&actCov.lv-en.lv<10)_covD=Math.round(_covD*1.15);
  if(enCrit)_covD=Math.round(_covD*ecMul);
  d=Math.max(1,_covD);
  ex.push('🛡️护佑['+covOrig.name+']');
  logs.push('🛡️ 【主动护佑·挡刀成功！】['+actCov.name+'] 一步跨前拦在 ['+covOrig.name+'] 身前，替其迎击 ['+en.name+'] 的攻势！');
  if(!Array.isArray(st.heroicCovers))st.heroicCovers=[];
  if(st.heroicCovers.length<8)st.heroicCovers.push(actCov.name+' 主动替 '+covOrig.name+' 挡下 ['+en.name+'] 的攻势');
}else if(isBtIntOn()&&st.interceptRoundUsed!==st.round){
  var _netEst=Math.max(0,d-(tg.shield||0));
  var _isLethal=(_netEst>=tg.hp);
  var _isCritThreat=(tg.hp<=tg.maxHp*0.35&&(wasChg||_netEst>=tg.hp*0.8||_netEst>=tg.maxHp*0.35));
  if(_isLethal||_isCritThreat){
    var _rescuers=st.allies.filter(function(x){return x.id!==tg.id&&x.active&&x.manual&&x.status==='alive'&&x.hp>0&&!x.frozen&&!x.stun&&(x.hp>x.maxHp*0.15||hasIntactShield(x));});
    if(_rescuers.length){
      st.pendingIntercept={enIdx:ei,enId:en.id,enName:en.name,tgId:tg.id,tgName:tg.name,tgHp:tg.hp,tgMaxHp:tg.maxHp,tgSh:tg.shield||0,skName:(wasChg?'蓄力·':'')+(ch?ch.name:(gAoe?'巨爪横扫':'猛攻')),estDmg:d,lethal:_isLethal,wasChg:wasChg,rescuers:_rescuers.map(function(x){return x.id;}),snap:{ch:ch,anti:anti,wasChg:wasChg,chgMult:chgMult,gAoe:gAoe,aoe:aoe,isPsn:isPsn,isBld:isBld,enUsedBlood:enUsedBlood,enUsedMeta:enUsedMeta,ex:ex.slice(),effChg:effChg,d:d,enCrit:enCrit,ecMul:enCrit?ecMul:1}};
      return 'paused';
    }
  }
}
}
tg.acted=true;
var r=hitUnit(tg,d,anti,en,st,logs,{sk:ch,isAoe:!!aoe,wasChg:wasChg,isCoverRedirect:true});
en.bloodOn=false;
if(r.parried){en.metaOn=false;continue;}
if(r.shBlocked&&r.ac===0){en.metaOn=false;continue;}
if(r.ev){en.metaOn=false;logs.push((r.covEv?'🏹 【远程后排闪避】[':'💨 [')+tg.name+'] '+(r.covEv?'借助前排掩护拉距闪避了 ':'灵巧闪避了 ')+'['+en.name+'] 的'+(wasChg?'蓄力绝杀':(ch?('【'+ch.name+'】'):'猛攻'))+'！');continue;}
if(!r.vowFullBlock){
if(wasChg)ex.push('⚡蓄力'+effChg+'倍');
var eb=getEnch(en,tg,ch).tag;if(eb)ex.push(eb);
if((en.posDemon||/灵体恶魔/.test(en.race||''))&&!(ch&&ch.isDrain)&&r.ac>0&&en.hp>0&&!(en.noRegen||en.noRegenT>0)){var _edr=Math.max(1,Math.round(r.ac*0.10));en.hp=Math.min(en.maxHp,en.hp+_edr);ex.push('😈魔噬+'+_edr);}
if((isSilverWeapon(en.weapon)||en.oilSilver)&&isNightCreature(tg.race,tg.name)){tg.noRegen=true;tg.noRegenT=Math.max(tg.noRegenT||0,2);ex.push('银毒抑愈');}
if(/银辉蚀血/.test((en.weapon||'')+' '+(ch?ch.name:''))&&isNightCreature(tg.race,tg.name)){tg.halfDrainT=Math.max(tg.halfDrainT||0,2);ex.push('蚀血吸血减半');}
if(/炽昼/.test((en.weapon||'')+' '+(ch?ch.name:''))&&isVampire(tg.race,tg.name)){tg.sunBurn=true;ex.push('☀️破夜幕');}
if(st.mode==='lethal'&&isPsn&&r.ac>0&&tg.hp>0&&isFlesh(tg)&&!(tg.psnImm>0)&&tg.lv-en.lv<10){if(tg.accMod&&tg.accMod.psnRes>0&&Math.random()<tg.accMod.psnRes)ex.push('🟢绿宝抗毒');else{tg.poison=true;ex.push('☠️尸毒/中毒');}}
if(isBld&&r.ac>0&&tg.hp>0&&isFlesh(tg)&&tg.lv-en.lv<10){if(tg.accMod&&tg.accMod.psnRes>0&&Math.random()<tg.accMod.psnRes)ex.push('🟢绿宝抗流血');else{tg.bleed=true;ex.push('🩸流血');}}
if(tg.hp>0&&tg.lv-en.lv<10&&ch&&!r.elemResisted){
if(ch.isBurn){if(ch.isBurnDet&&tg.burnT>0){var ebd=Math.max(8,Math.round(tg.maxHp*0.12));hitUnit(tg,ebd,true,en,st,logs);tg.burnT=0;ex.push('💥引爆燃烧-'+ebd);}else{tg.burnT=Math.max(tg.burnT||0,2);ex.push('🔥燃烧2回合');}}
if(ch.isSupercond){tg.supercondT=2;ex.push('⚡超导碎甲-30%');}
if(ch.isFrost){var hF2=(tg.frostT>0);tg.frostT=2;if(tg.freezeCd<=0&&Math.random()<(ch.isStrongFreeze?0.45:(hF2?0.40:0.15))){tg.frozen=true;ex.push('🧊冰封冻僵!');}else ex.push('❄️寒霜(闪-20%)');}
}
if(ch&&ch.isDrain&&r.ac>0&&en.hp>0){
if(en.noRegen||en.noRegenT>0)ex.push('银毒封吸血');
else{var eRate=((en.halfDrainT>0)?0.15:0.3)+(en.accMod?en.accMod.drainB:0);var dr=Math.max(1,Math.round(r.ac*eRate));en.hp=Math.min(en.maxHp,en.hp+dr);ex.push((en.halfDrainT>0?'蚀血半吸+':'吸血+')+dr);}
}
if(r.ab)ex.push('护盾抵消'+r.ab);if(r.rf)ex.push('🌵荆棘反震'+(r.rfTag?'('+r.rfTag+')':'')+'-'+r.rf+(en.hp===0?'·反杀!':''));if(r.fb)ex.push('禁忌甲反噬-'+r.fb);
logs.push('🔥 ['+en.name+'] 发动'+(wasChg?'【蓄力爆发·':'')+(ch?('【'+ch.name+'】'):(gAoe?'巨爪横扫[群]':'猛攻'))+(wasChg?'】':'')+'击中 ['+tg.name+']，造成 '+r.ac+' 伤害'+(ex.length?'（'+ex.join('，')+'）':'')+'！');
}
var skipIds={};skipIds[tg.id]=1;if(covOrigId)skipIds[covOrigId]=1;if(r.guardedId)skipIds[r.guardedId]=1;
var tgGrp=getMountGroup(st,tg.id);
if(!r.vowFullBlock&&tgGrp.mounted&&tgGrp.members.length>1){
var shNotes=[];
tgGrp.members.forEach(function(pt){
skipIds[pt.id]=1;
if(pt.id===tg.id||pt.status!=='alive'||pt.hp<=0)return;
pt.acted=true;
var ptChg=(wasChg&&pt.accMod&&pt.accMod.critDef>0)?+(1+(chgMult-1)*(1-pt.accMod.critDef)).toFixed(2):chgMult;
var pD=Math.round(calcDmg(st,en,pt,ch,aoe?0.85:1,true)*ptChg);
var pR=hitUnit(pt,pD,anti,en,st,logs,{sk:ch,noEvade:true,noGuard:true});
shNotes.push('['+pt.name+'] -'+pR.ac+(pR.ab?'(盾抵'+pR.ab+')':''));
});
if(shNotes.length)logs.push('🏇 【同乘等量初始伤·各自防具结算】'+shNotes.join('、')+'（仅限同乘坐骑与骑手，绝不误伤地面友方）！');
if(tgGrp.mountUnit&&(tgGrp.mountUnit.hp<=0||tgGrp.mountUnit.status!=='alive')&&st.mounts[tgGrp.mountUnit.id]){
var fNms=st.mounts[tgGrp.mountUnit.id].map(function(rid){var ru=st.allies.find(function(x){return x.id===rid;});return ru?ru.name:'';}).filter(Boolean);
delete st.mounts[tgGrp.mountUnit.id];cleanMounts(st);
if(fNms.length)logs.push('💥 ['+tgGrp.mountUnit.name+'] 失去战力，背上 ['+fNms.join('、')+'] 强制坠落解除骑乘！');
}
}
if(aoe&&lvA.length>1){
var sl=lvA.filter(function(o){return !skipIds[o.id]&&o.hp>0&&o.status==='alive';});
sl.sort(function(a,b){return (a.id==='player_main'?0:1)-(b.id==='player_main'?0:1);});
if(!ch)sl=sl.slice(0,2);
if(sl.length){
var hitAoeIds={},splashHitCnt=0;
sl.forEach(function(o){
if(hitAoeIds[o.id]||o.hp<=0||o.status!=='alive')return;
hitAoeIds[o.id]=1;o.acted=true;
var oChg=(wasChg&&o.accMod&&o.accMod.critDef>0)?+(1+(chgMult-1)*(1-o.accMod.critDef)).toFixed(2):chgMult;
var oR=hitUnit(o,Math.round(calcDmg(st,en,o,ch,0.6,true)*oChg),anti,en,st,logs,{sk:ch,isAoe:true});
if(oR.guardedId)hitAoeIds[oR.guardedId]=1;
if(!oR.ev&&!oR.vowFullBlock){
splashHitCnt++;
if(o.hp>0&&o.lv-en.lv<10){
if(st.mode==='lethal'&&isPsn&&oR.ac>0&&isFlesh(o)&&!(o.psnImm>0)&&!hasFeat(o,'试药怪胎')&&!(o.accMod&&o.accMod.psnRes>0&&Math.random()<o.accMod.psnRes))o.poison=true;
if(ch){if(ch.isBurn)o.burnT=Math.max(o.burnT||0,2);if(ch.isSupercond)o.supercondT=2;if(ch.isFrost){var hFo2=(o.frostT>0);o.frostT=2;if(o.freezeCd<=0&&Math.random()<(ch.isStrongFreeze?0.35:(hFo2?0.30:0.12)))o.frozen=true;}}
}
var oGrp=getMountGroup(st,o.id);
if(oGrp.mounted&&oGrp.members.length>1){
oGrp.members.forEach(function(op){
hitAoeIds[op.id]=1;
if(op.id===o.id||op.hp<=0||op.status!=='alive')return;
op.acted=true;
var opChg=(wasChg&&op.accMod&&op.accMod.critDef>0)?+(1+(chgMult-1)*(1-op.accMod.critDef)).toFixed(2):chgMult;
hitUnit(op,Math.round(calcDmg(st,en,op,ch,0.6,true)*opChg),anti,en,st,logs,{sk:ch,noEvade:true,noGuard:true});
});
}
}
});
if(splashHitCnt>0)logs.push('🌪️ 范围余波波及我方其余参战成员！');
}
}
if(aoe&&st.allyLegion&&st.allyLegion.count>0){var ak=hitLeg(st.allyLegion,Math.round(d*1.1));if(ak>0)logs.push('💥 敌方范围攻势扫倒我方军势 '+ak+' 人！');}
en.metaOn=false;
}
if(st.enemyLegion&&st.enemyLegion.count>0){
var ec=Math.round(st.enemyLegion.count*(6+st.enemyLegion.lv*2.5)*((!st._surpriseWave&&st.mode==='lethal'&&st.round===1&&st.initPhase==='ambush')?0.8:1));
if(st.allyLegion&&st.allyLegion.count>0)logs.push('⚠️ ['+st.enemyLegion.name+'] 反扑冲击，我方军势阵亡 '+hitLeg(st.allyLegion,ec)+' 人！');
else if(st.zone==='sea'&&st.ship&&st.ship.hp>0){var _lgShipD=Math.max(1,Math.round(ec*0.35*(1-(st.ship.hullMit||0.25))));var _lgShAbs=0;if(st.ship.shield>0){_lgShAbs=Math.min(st.ship.shield,_lgShipD);st.ship.shield-=_lgShAbs;_lgShipD-=_lgShAbs;}st.ship.hp=Math.max(0,st.ship.hp-_lgShipD);logs.push('⚓⚠️ ['+st.enemyLegion.name+'] 炮火/群攻轰击 ['+st.ship.name+'] 船体，造成 '+_lgShipD+' 伤害'+(_lgShAbs>0?'（船盾吸收'+_lgShAbs+'）':'')+'！（船体余 '+st.ship.hp+'/'+st.ship.maxHp+'）');}
else{
lvA=st.allies.filter(function(a){return a.active&&a.status==='alive'&&a.hp>0;});
if(lvA.length){
var v=lvA[Math.floor(Math.random()*lvA.length)];v.acted=true;
var rawVd=Math.max(3,Math.round(ec*0.25)),vdMit=mitigateRawDmg(st,v,rawVd);
var vR=hitUnit(v,vdMit,false,null,st,logs);
logs.push('⚠️ ['+st.enemyLegion.name+'] 蜂拥围攻 ['+v.name+']，造成 '+vR.ac+' 伤害！');
var vGrp=getMountGroup(st,v.id);
if(!vR.ev&&vGrp.mounted&&vGrp.members.length>1){
var lNotes=[];
vGrp.members.forEach(function(vp){
if(vp.id===v.id||vp.hp<=0||vp.status!=='alive')return;
vp.acted=true;
var vpR=hitUnit(vp,mitigateRawDmg(st,vp,rawVd),false,null,st,logs,{noEvade:true,noGuard:true});
lNotes.push('['+vp.name+'] -'+vpR.ac);
});
if(lNotes.length)logs.push('🏇 【同乘共担军势冲击】'+lNotes.join('、')+'！');
}
}
}
}
return 'done';
}
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function genLoot(st){
var s=0,totSh=0,totR=0,it={};function add(n,c){it[n]=(it[n]||0)+(c||1);}
st.enemies.forEach(function(e){
if(e.hp>0&&e.status!=='captured')return;
var nm=(e.name||'')+' '+(e.race||''),rk=e.rank||'普通',lv=e.lv||1,isB=rk.indexOf('首领')!==-1,isE=rk.indexOf('精英')!==-1,isHum=/人族|人类|精灵|矮人|亚人|魅魔|血族|吸血鬼|魔裔|魔狼族|龙裔|盗贼|佣兵|卫兵|骑士|沙盗/.test(nm);
var hasWl=!!(e.wallet&&!e.wallet.noWallet);
if(hasWl){
  s+=(e.wallet.g||0)*100+(e.wallet.s||0);
  totSh+=(e.wallet.sh||0);
  totR+=(e.wallet.r||0);
  e.wallet.g=0;e.wallet.s=0;e.wallet.sh=0;e.wallet.r=0;
  if(!e._walletDrained){e._walletDrained=true;_btPersistWalletDrain(e.name);}
}
if(e.status==='captured'){return;}
if(isB)add('高纯度魔晶结晶',1);else if(isE){add('完整魔晶',1);if(lv>=3&&lv<=9&&Math.random()<0.45)add('低纯度魔石',1);}else if(!isHum){if(lv>=3&&lv<=9&&Math.random()<0.25)add('低纯度魔石',1);else if(Math.random()<0.35)add('魔兽碎晶',1);}
if(/血族|吸血鬼/.test(nm)){if(isE||isB)add('百年绯红蔷薇血酒',1);add('血族血晶',1);}
else if(/梦魇/.test(nm)){add('凝梦紫晶砂',isB?2:1);if(isE||isB)add('怨灵魂火碎屑',1);}
else if(/花灵|阿尔劳涅/.test(nm)){add('荧光妖花蜜露',1);if(isE||isB)add('星光花露',1);}
else if(/裂隙吞星鳐|异界星海巨兽/.test(nm)){add('神兽本源结晶',1);add('星辉钻',1);}
else if(/棱镜水龙蜥|棱镜亚龙蜥/.test(nm)){add('亚龙鳞片',isB?2:1);add('月长石',1);}
else if(/浮空星翼蝠鲼|棱镜水母/.test(nm)){add('星光发光膜',1);if(Math.random()<0.45)add('低纯度魔石',1);}
else if(/星液史莱姆/.test(nm)){add('洁净史莱姆核心/凝胶',1);if(isE||isB)add(Math.random()<0.5?'紫水晶':'蓝宝石',1);}
else if(/锯鲨/.test(nm)){add('鲨鱼鳍',1);add('海兽油脂',1);}
else if(/幽灵水母/.test(nm)){add('荧光毒囊',1);if(Math.random()<0.6)add('魔导绝缘胶',1);}
else if(/寄居巨蟹|巨蟹/.test(nm)){add('铁甲蟹螯',isB?2:1);}
else if(/雷鳞海蛇/.test(nm)){add('雷鳞蛇皮',isB?2:1);}
else if(/沉船魔鳐|魔鳐/.test(nm)){add('幽海魔骨',1);if(isE||isB)add('古代合金外壳',1);}
else if(/海怪|巨章|克拉肯|利维坦|海妖兽|剑鱼妖/.test(nm)){add('海怪触须',isB?2:1);if(isB)add('深海星光珍珠',1);}
else if(/哥布林/.test(nm)){if(isE&&/萨满|巫|法/.test(nm))add('低纯度魔石',1);if(isB)add('哥布林王战利品徽记',1);}
else if(/骸骨|骷髅|食尸鬼|怨灵|幽魂|不死|亡灵|巫妖|死灵|黑骑士/.test(nm)){if(!hasWl)s+=isB?rnd(120,260):isE?rnd(25,55):rnd(4,12);if(/食尸鬼/.test(nm))add('尸毒腺体',1);if(/怨灵|幽魂/.test(nm))add('怨灵魂火碎屑',1);if(isE||isB)add('古代残缺符文',1);}
else if(/魔导偶|人偶|魔像|火灵|冰元素|泰坦|元素|傀儡|巨像/.test(nm)){if(/火|熔岩/.test(nm))add('熔岩核',1);else if(/冰|极地/.test(nm))add('极地冰晶',1);else if(/岩石魔像/.test(nm))add('岩石魔像核',1);else{add('魔导齿轮',isB?3:isE?2:1);if(isE||isB)add('古代合金外壳',1);}}
else if(/狮鹫|奇美拉/.test(nm)){add('狮鹫羽',isB?2:1);add('雷翼狮鹫肉',1);}
else if(/亚龙|飞龙|地行龙|巨龙|魔龙/.test(nm)){add(/亚龙|飞龙|地行龙/.test(nm)?'亚龙鳞片':'真龙鳞片',isB?2:1);if(/亚龙|飞龙|地行龙/.test(nm))add('双足飞龙嫩肉',1);if(isB&&!hasWl)s+=rnd(200,500);}
else if(/沙蝎/.test(nm))add('沙蝎毒囊',1);
else if(/熔砂巨虫/.test(nm))add('熔砂甲壳',1);
else if(/雪怪/.test(nm))add('厚实雪熊皮',1);
else if(/蜘蛛|蛛网|阿剌克涅/.test(nm))add('暗影蛛丝',isB?2:1);
else if(!/魔狼族/.test(nm)&&/狼/.test(nm)){add('霜鬃狼皮',1);add('恶狼尖牙',isE||isB?2:1);if(Math.random()<0.6)add('霜鬃恶狼肉',1);}
else if(!/熊裔/.test(nm)&&/熊/.test(nm)){add('厚实雪熊皮',1);if(isE||isB)add('寒脊雪熊掌',1);}
else if(/史莱姆/.test(nm))add('洁净史莱姆核心/凝胶',1);
else if(/狗头人|豺狼人|食人魔/.test(nm)){if(/狗头人/.test(nm))add('魔晶原矿',1);}
else if(/野猪/.test(nm)){add('腐牙野猪肉',1);add('荒野魔兽毛皮',1);}
else if(/秃鹫|魔兽|野兽/.test(nm)){add('荒野魔兽毛皮',1);if(Math.random()<0.5)add('普通兽肉',1);}
else{if(Math.random()<(isB?0.8:isE?0.45:0.18))add(lv>=10?'中级生命药水':'低级生命药水',1);}
if(isB&&Math.random()<0.6)add(lv>=10?'中级魔力药水':'低级魔力药水',1);
});
if(st.enemyLegion){var wp=Math.max(0,st.enemyLegion.maxCount-st.enemyLegion.count);if(wp>0){s+=wp*rnd(1,3);var cr=Math.floor(wp/6);if(cr>0)add('魔兽碎晶',cr);}}
var stL=st.stolenLoot||{g:0,s:0,sh:0,r:0};
s+=(stL.g||0)*100+(stL.s||0)+(st.stolenSilver||0);
totSh+=(stL.sh||0);
totR+=(stL.r||0);
var plG=st.allies&&st.allies[0];var gMul=(plG&&plG.accMod?plG.accMod.goldB:0)+(plG&&/聚财/.test((plG.weapon||'')+' '+(plG.acc||''))?0.15:0)+(plG&&hasFeat(plG,'三只手')?0.25:0)+(plG&&hasFeat(plG,'铜臭嗅觉')?0.20:0);
if(gMul>0&&s>0)s=Math.round(s*(1+gMul));
if(Array.isArray(st.stolenItems))st.stolenItems.forEach(function(sn){add(sn,1);});
return{gold:Math.floor(s/100),silver:s%100,holy:totSh,red:totR,items:Object.keys(it).map(function(k){return it[k]>1?(k+'×'+it[k]):k;})};
}
function chkEnd(st){
flushReplay(st);
var p0=st.allies[0];
if(st.zone==='sea'&&st.ship&&st.ship.hp<=0&&!st.shipSunkPending){
var _canSurv=p0&&hasWaterGear(p0,st)>0;
if(_canSurv){st.shipSunkPending=true;st.logs.push('⚓💔 【船毁危急】['+st.ship.name+'] 船体彻底解体下沉！因具备海洋血脉或携避水道具，可点击下方【🌊 弃船入海 · 转入水下血战】绝境求生！');return true;}
else{st.ended=true;st.outcome='ship_sunk';st.logs.push('⚓💀 【船毁人亡 · GAME OVER】['+st.ship.name+'] 船体彻底解体沉没，且无海洋血脉或避水道具，全员葬身怒海！');return true;}
}
if(!p0||p0.hp<=0||p0.status==='yielded'){
st.ended=true;
if(st.mode==='endure'){st.outcome='endure_fail';st.logs.push('🥋 体力耗尽，未能撑满 '+st.targetRounds+' 招，接招考验惜败（锁 1 HP）。');}
else if(st.mode==='spar'){st.outcome='spar_lose';st.logs.push('🥋 点到为止！主角落入下风惜败（锁 1 HP）。');}
else if(p0.isPuppeteer&&p0.puppetMode==='puppet'){
st.outcome='puppet_broken';
p0.hp=Math.max(1,Math.round((p0.origHp||p0.maxHp)*0.5));
p0.mp=Math.max(0,Math.round((p0.origMp||p0.maxMp)*0.5));
p0.status='alive';p0.puppetCd=true;p0.puppetMode='body';
st.logs.push('🎭💥 【替身碎裂 · 免死反噬】傀儡生命归零碎裂！真身在安全处惊醒免于死亡，但遭魂丝反噬扣除 50% 生命与 50% 魔力（真身剩余 '+p0.hp+'/'+p0.maxHp+' HP，'+p0.mp+'/'+p0.maxMp+' MP），进入 24 小时虚弱 CD！');
}
else{st.outcome='defeat';try{if(topWin.__eldSfx)topWin.__eldSfx.play('alert');window.parent.postMessage({type:'eld_bt_bgm',active:false},'*');}catch(_e){}st.logs.push('💀 主角生命归零，战败重伤！');}
return true;
}
if(st.mode==='endure'&&st.round>st.targetRounds){
st.ended=true;st.outcome='endure_win';
st.logs.push('🏆 【接招成功】主角稳稳接下全部 '+st.targetRounds+' 招，赢得对手由衷赞赏！');
return true;
}
if(!hasEn(st)){
st.ended=true;
if(st.mode==='spar'){st.outcome='spar_win';st.logs.push('🏆 【切磋胜利】点到为止，干净利落赢得本场比武！');return true;}
if(st.mode==='endure'){st.outcome='endure_win';st.logs.push('🏆 【接招成功】以守代攻稳稳压住攻势，赢得对手由衷赞赏！');return true;}
var hc=st.enemies.some(function(e){return e.status==='captured';});st.outcome=hc?'capture_win':'win';if(!st.loot)st.loot=genLoot(st);
try{if(topWin.__eldSfx)topWin.__eldSfx.play('epic');window.parent.postMessage({type:'eld_bt_bgm',active:false},'*');}catch(_e){}st.logs.push(hc?'⛓️ 战斗结束！敌方全灭/被制服俘虏！':'🏆 战斗胜利！已击败所有敌方目标！');
var lt=[],_lCoin=_btFmtWallet({g:st.loot.gold,s:st.loot.silver,sh:st.loot.holy,r:st.loot.red});
if(_lCoin)lt.push('全额缴获 '+_lCoin);
if(st.loot.items.length)lt.push(st.loot.items.join('、'));
if(lt.length)st.logs.push('💰 战利品：'+lt.join('；'));return true;
}
fixLock(st);return false;
}
function calcExp(u,st){
if(!u||!u.acted)return 0;var req=expMult(u.job,u.race)*u.lv*u.lv,tot=0;
var nRt=u.lv<=4?0.25:(u.lv<=9?0.15:0.1),eRt=u.lv<=4?0.6:(u.lv<=9?0.4:0.3);
st.enemies.forEach(function(e){if(e.hp===0||e.status==='captured'){var rt=e.rank.indexOf('首领')!==-1?1:e.rank.indexOf('精英')!==-1?eRt:nRt,df=e.lv-u.lv,ml=df<-5?0:df<=0?1:Math.min(8,Math.pow(2,df));tot+=Math.round(req*rt*ml);}});
if(st.enemyLegion){var ud=Math.floor(Math.max(0,st.enemyLegion.maxCount-st.enemyLegion.count)/5);if(ud>0){var ld=st.enemyLegion.lv-u.lv,lm=ld<-5?0:ld<=0?1:Math.min(8,Math.pow(2,ld));tot+=Math.round(req*nRt*lm*ud);}}
return tot;
}
var _BT_BR_MS={
'盾剑壁垒':[[5,'【战技】举盾猛击(14MP)'],[15,'【战技】不动铁壁阵(22MP·群)'],[25,'【奥义】狮心壁垒反击剑(62MP·群)']],
'重刃破甲':[[5,'【战技】裂地碎甲劈(18MP)'],[15,'【战技】重岳崩山砸(24MP)'],[25,'【奥义】陨岳裂空斩(62MP·群)']],
'长柄控距':[[5,'【战技】长锋横扫阵(16MP·群)'],[15,'【战技】回马贯阵枪(22MP)'],[25,'【奥义】苍穹裂阵长枪舞(64MP·群)']],
'灵巧轻刃':[[5,'【战技】燕返双连闪(14MP)'],[15,'【战技】灵剑破隙舞(22MP)'],[25,'【奥义】绯刃千影绝舞(62MP)']],
'苍穹狙击':[[5,'【战技】追风穿心矢(16MP)'],[15,'【战技】贯风星坠矢(24MP)'],[25,'【奥义】星辉贯云矢(64MP)']],
'荒野驯猎':[[5,'【战技】裂风狩兽箭(14MP)'],[15,'【战技】百兽共鸣合击(22MP·群)'],[25,'【奥义】荒野兽王围猎矢(64MP·群)']],
'机巧弩铳':[[5,'【战技】连发穿甲齐射(16MP)'],[15,'【战技】爆裂齿轮箭雨(24MP·群)'],[25,'【奥义】星轨魔导炮轰击(66MP·群)']],
'暗影绝杀':[[5,'【战技】瞬影封喉刃(18MP)'],[15,'【战技】影袭连斩(22MP)'],[25,'【奥义】无光终幕影杀(66MP)']],
'毒刃机关':[[5,'【战技】蚀骨毒雾弹(16MP·群)'],[15,'【战技】千毒引爆刃(22MP)'],[25,'【奥义】万毒绝息灭杀阵(65MP·群)']],
'决斗剑舞':[[5,'【战技】绯影华尔兹(14MP)'],[15,'【战技】双刃绝命交错(22MP)'],[25,'【奥义】月下玫瑰剑舞曲(64MP)']],
'元素轰炸':[[5,'【魔法】爆炎火雨(18MP·群)'],[15,'【魔法】炽雷天罚阵(24MP·群)'],[25,'【大魔法】炼狱星火天坠(75MP·群)']],
'冰霜控场':[[5,'【魔法】凛冬冰棺锁(20MP)'],[15,'【魔法】霜晶碎裂爆(24MP·群)'],[25,'【大魔法】绝对零度永冻域(72MP·群)']],
'秘法护阵':[[5,'【魔法】星辰奥术盾(18MP·群)'],[15,'【魔法】风障折射星环(22MP·群)'],[25,'【大魔法】太古星穹圣域阵(72MP·群)']],
'血魅惑心':[[5,'【咒术】猩红蚀心咒(16MP)'],[15,'【咒术】迷梦魅惑领域(22MP·群)'],[25,'【奥义】绯月惑心盛宴(68MP·群)']],
'封印削弱':[[5,'【咒术】沉默禁魔印(16MP)'],[15,'【咒术】失序律令枷锁(24MP)'],[25,'【奥义】太古律法终焉封(70MP·群)']],
'死灵唤骨':[[5,'【咒术】蚀魂腐骨咒(18MP)'],[15,'【咒术】骸骨尖刺牢笼(24MP·群)'],[25,'【奥义】灾厄凋零咏叹(70MP·群)']],
'晨曦纯愈':[[5,'【神术】晨露圣光愈(16MP)'],[15,'【神术】生命圣泉咏叹(26MP·群)'],[25,'【奥义】神圣复苏圣咏(65MP·群)']],
'圣盾结界':[[5,'【神术】圣辉穹顶盾(20MP·群)'],[15,'【神术】白百合绝对结界(28MP·群)'],[25,'【奥义】天穹圣域大庇护(68MP·群)']],
'战牧惩戒':[[5,'【神术】破魔战锤光击(16MP)'],[15,'【神术】净世圣光贯枪(26MP)'],[25,'【奥义】炽阳圣裁天罚锤(70MP·群)']],
'狼学派':[[5,'【战技】狼牙剑印斩(14MP)'],[15,'【战技】白狼连环旋斩(22MP·群)'],[25,'【奥义】凯尔莫罕终焉双斩(64MP)']],
'猫学派':[[5,'【战技】猫影瞬步连刃(14MP)'],[15,'【战技】迅猫割喉绝击(22MP)'],[25,'【奥义】绯猫影刃终舞(64MP)']],
'狮鹫学派':[[5,'【战技】狮鹫双印共振(16MP·群)'],[15,'【战技】秘印超载爆破(24MP·群)'],[25,'【奥义】五印归一·狂猎裁决(68MP·群)']],
'熊学派':[[5,'【战技】拜年重劈(14MP)'],[15,'【战技】巨熊破盾怒斩(22MP)'],[25,'【奥义】凛冬熊王碎岳斩(64MP·群)']]
};
var _BT_DK_MS={
'龙骑士':[[6,'【魔法】龙炎疾风破(22MP·群)'],[12,'【战技】龙翼回旋御壁(16MP)'],[18,'【战技】苍穹坠龙闪(32MP)'],[25,'【奥义】双龙贯天终焉破(75MP·群)'],[40,'【奥义】弑龙星陨贯心破(78MP·单)']],
'圣·龙骑士':[[6,'【圣技】金焰龙息疾风斩(26MP·群)'],[12,'【圣技】圣焰龙翼御壁(18MP)'],[18,'【圣技】苍穹圣裁坠龙闪(36MP)'],[25,'【奥义】白荆棘圣龙终焉贯(85MP·群)'],[40,'【奥义】白荆棘圣陨灭龙破(88MP·单)']],
'猎魔人':[[12,'【战技】拜年重劈(14MP)'],[30,'【奥义】双剑五印·狂猎终幕(68MP·群)']]
};
var _BT_HOLY_MS={
'圣·战士':[[6,'【圣技】英灵圣盾壁垒(24MP)'],[20,'【奥义】圣王天罚终焉剑(80MP·群)']],
'圣·游侠':[[6,'【圣技】天穹圣矢风暴(28MP·群)'],[20,'【奥义】圣王天罚终焉剑(80MP·群)']],
'圣·刺客':[[6,'【圣技】白夜绝影连舞(28MP·群)'],[20,'【奥义】圣王天罚终焉剑(80MP·群)']],
'圣·法师':[[6,'【圣技】极光审判雷链(30MP·群)'],[20,'【奥义】圣王天罚终焉剑(80MP·群)']],
'圣·咒术师':[[6,'【圣技】神圣锁链封印(28MP)'],[20,'【奥义】圣王天罚终焉剑(80MP·群)']],
'圣·祭司':[[6,'【圣技】晨曦圣辉结界(32MP·群)'],[20,'【奥义】圣王天罚终焉剑(80MP·群)']]
};
var _BT_RACE_MS=[
[/烬火贵裔|灰烬圣裔/,[[12,'【狱血技】千炉赤铁壁(18MP)'],[25,'【狱血奥义】天炉星陨锻灭破(48MP·群)']],true],
[/冥灯烛裔|渡魂灯灵/,[[12,'【狱血技】暗砂往生缚(20MP)'],[25,'【狱血奥义】万灯归烬镇魂域(50MP·群)']],true],
[/夜光菌灵|绯伞菌灵|炭灰菌灵/,[[12,'【狱血技】凝霜赤菌圣露(18MP·疗)'],[25,'【狱血奥义】绯梦巨伞永夜绽(46MP·群)']],true],
[/三尾狱犬裔|刻耳柏洛斯裔/,[[12,'【狱血技】冥门禁离锁链(18MP)'],[25,'【狱血奥义】刻耳柏洛斯焚门狩(50MP)']],true],
[/猫裔/,[[5,'【通用】猫步疾影(6MP)'],[15,'【战技】影爪瞬连斩(20MP)'],[30,'【奥义】暗夜猫影乱舞(65MP·群)']]],
[/犬裔/,[[5,'【通用】猎犬破绽嗅探(6MP)'],[15,'【战技】狂牙冲锋斩(20MP)'],[30,'【奥义】忠诚守望狂哮(65MP·群)']]],
[/兔裔/,[[5,'【通用】瞬跃脱身(6MP)'],[15,'【神术】灵草急救微光(18MP)'],[30,'【神术】月兔庇护圆阵(30MP·群)']]],
[/赤狐/,[[5,'【咒术】沙海蜃景迷雾(16MP·群)'],[15,'【魔法】烈焰九尾狐火(26MP·群)'],[30,'【奥义】赤砂幻蜃焚天(70MP·群)']]],
[/雪狐/,[[5,'【魔法】寒雾镜花盾(18MP)'],[15,'【魔法】雪华冰封阵(26MP·群)'],[30,'【奥义】极夜银狐永冻(70MP·群)']]],
[/鹿裔/,[[5,'【神术】灵泉甘露愈(16MP)'],[15,'【魔法】迷雾林风障(20MP·群)'],[30,'【神术】森鹿圣泉复苏(65MP·群)']]],
[/熊裔/,[[5,'【战技】狂熊震地击(16MP·群)'],[15,'【战技】霜蹄霸体战吼(22MP)'],[30,'【奥义】战歌裂山重劈(68MP·群)']]],
[/狮裔/,[[5,'【战技】烈阳狮吼斩(18MP)'],[15,'【战技】金狮破阵重斩(24MP)'],[30,'【奥义】沙海狮王天罚(68MP·群)']]],
[/蛮牛/,[[5,'【战技】磐岩铁壁冲撞(16MP)'],[15,'【防具】山岳不动壁垒(22MP)'],[30,'【奥义】雪崩蛮牛踏阵(68MP·群)']]],
[/矮人/,[[5,'【战技】熔炉重锤震(16MP·群)'],[15,'【战技】山岭符文破甲(24MP)'],[30,'【奥义】地热星陨锻魂锤(70MP·群)']]],
[/暗精灵/,[[5,'【战技】黑曜毒影连刃(18MP)'],[15,'【魔法】地渊星蚀寒域(26MP·群)'],[30,'【奥义】暗月蛛网终焉幕(78MP·群)']]],
[/森精灵|精灵/,[[5,'【神术】月华净化术(22MP)'],[15,'【魔法】翡翠荆棘囚笼(24MP)'],[30,'【奥义】世界树星陨裁决(80MP·群)']]],
[/人鱼/,[[5,'【神术】海妖安魂治愈曲(24MP·群)'],[15,'【魔法】深海潮汐漩涡(24MP·群)'],[30,'【奥义】海渊安魂曲狂潮(80MP·群)']]],
[/哈比|羽翼/,[[5,'【魔法】裂风俯冲翼斩(18MP)'],[15,'【魔法】云崖风暴羽刃(24MP·群)'],[30,'【奥义】苍穹飓风绝杀(68MP·群)']]],
[/人马/,[[5,'【战技】苍风贯阵长矛突(18MP)'],[15,'【魔法】疾蹄狂风连突(24MP·群)'],[30,'【奥义】万蹄风神裂穹破(76MP·群)']]],
[/霜焰|辉金/,[[5,'【龙息】霜焰融爆息(22MP·群)'],[15,'【龙技】霜焰守护壁(18MP)'],[30,'【奥义】晨曦霜焰天坠(78MP·群)']]],
[/雷炎/,[[5,'【龙息】雷炎超载息(24MP·群)'],[15,'【龙技】熔穹雷翼俯冲(22MP)'],[30,'【奥义】灭世熔雷天罚(80MP·群)']]],
[/极夜|冰雷/,[[5,'【龙息】极夜超导息(24MP·群)'],[15,'【龙技】暗冰风暴翼(22MP·群)'],[30,'【奥义】极夜永冻雷域(80MP·群)']]],
[/堕落魔龙/,[[5,'【龙息】深渊黑焰息(26MP·群)'],[15,'【咒术】深渊重力碾压(28MP)'],[30,'【奥义】灭世魔龙天灾(85MP·群)']]],
[/红龙/,[[5,'【魔法】真红龙息(24MP·群)'],[15,'【魔法】熔金烈阳爆(36MP·群)'],[30,'【奥义】红莲天坠(75MP·群)']]],
[/白龙/,[[5,'【魔法】冰晶守护壁(18MP)'],[15,'【神术】凛冬治愈微光(22MP)'],[30,'【魔法】绝对零度雪雾(30MP·群)']]],
[/黑龙/,[[5,'【魔法】黑曜暗雷轰击(22MP·群)'],[15,'【咒术】深渊重力碾压(28MP)'],[30,'【奥义】灭世雷狱狂潮(70MP·群)']]],
[/上位魔裔|永夜魔王/,[[5,'【魔法】暗影雷暴(24MP·群)'],[15,'【魔法】暗星陨落(45MP·群)'],[30,'【奥义】永夜终焉乐章(90MP·群)']]],
[/魅魔/,[[5,'【咒术】魅惑低语(15MP)'],[15,'【咒术】紫雾迷梦咒(18MP·群)'],[30,'【奥义】永夜幻梦终曲(65MP·群)']]],
[/血族|吸血鬼/,[[5,'【咒术】猩红血契汲取(22MP)'],[15,'【咒术】绯月蝠影突袭(24MP)'],[30,'【奥义】永夜血海盛宴(72MP·群)']]],
[/魔狼/,[[5,'【战技】狂狼连牙突(18MP)'],[15,'【战技】苍狼裂月劈(24MP·群)'],[30,'【奥义】永夜狼王狂噬(70MP·群)']]],
[/哥布林/,[[4,'【咒术】浊气图腾战吼(16MP·群)'],[10,'【战技】绿皮督军连斩(22MP)'],[25,'【奥义】哥布林王征伐令(65MP·群)']]],
[/史莱姆/,[[5,'【神术】生命凝胶治愈(18MP)'],[15,'【魔法】虹光酸蚀洪流(22MP·群)'],[30,'【奥义】混沌凝胶吞天(75MP·群)']]],
[/不死|冥裔|骷髅/,[[5,'【咒术】白骨牢笼(18MP)'],[15,'【咒术】亡灵天灾呼唤(28MP·群)'],[30,'【奥义】冥府死灵帝域(75MP·群)']]],
[/食尸鬼/,[[4,'【咒术】剧毒腐爪(16MP)'],[10,'【战技】猩红血骨刃(20MP)'],[25,'【奥义】深渊噬界狂宴(65MP)']]],
[/豺狼人/,[[4,'【战技】嗜血狂袭(16MP)'],[10,'【战技】荒原群狼围猎(24MP·群)'],[25,'【奥义】血颚酋长狂戮(65MP·群)']]],
[/食人魔/,[[5,'【战技】震地巨棒扫(18MP·群)'],[15,'【魔法】双头熔岩暴怒(26MP·群)'],[30,'【奥义】泰坦荒野崩碎(70MP·群)']]],
[/狗头人/,[[4,'【战技】地穴毒箭连射(16MP)'],[10,'【魔法】地火晶爆术(24MP·群)'],[25,'【奥义】拟龙炎脉崩塌(65MP·群)']]],
[/怨灵|幽魂/,[[5,'【咒术】寒渊穿甲触(18MP)'],[15,'【咒术】百鬼夜行哀嚎(26MP·群)'],[30,'【奥义】幽冥摄魂风暴(72MP·群)']]],
[/拉弥亚|蛇尾/,[[5,'【咒术】麻痹蛇毒雾(18MP·群)'],[15,'【咒术】绯瞳魅惑凝视(16MP)'],[30,'【奥义】巨蟒剧毒绞域(70MP·群)']]],
[/阿剌克涅|蛛网/,[[5,'【咒术】剧毒麻痹丝(18MP)'],[15,'【咒术】千丝缚魂网(20MP)'],[30,'【奥义】织命星穹毒网(70MP·群)']]],
[/人偶/,[[5,'【防具】星辉偏折力场(18MP)'],[15,'【魔法】过载星能齐射(28MP·群)'],[30,'【奥义】太古泰坦歼灭炮(78MP·群)']]],
[/花灵/,[[5,'【咒术】致幻花雾(18MP·群)'],[15,'【神术】花露生命滋养(24MP·群)'],[30,'【奥义】万花妖林盛放(72MP·群)']]],
[/梦魇/,[[5,'【咒术】噩梦缠身(16MP)'],[15,'【魔法】幽紫梦魇领域(24MP·群)'],[30,'【奥义】永眠幻狱终焉(70MP·群)']]],
[/火灵/,[[5,'【魔法】烈焰护体环(18MP)'],[15,'【魔法】熔岩喷发(26MP·群)'],[30,'【奥义】炎核超新星(72MP·群)']]],
[/冰元素/,[[5,'【魔法】极寒冻雾(18MP·群)'],[15,'【魔法】冰晶守护壁(18MP)'],[30,'【奥义】绝对零度永寂(72MP·群)']]],
[/海怪/,[[5,'【魔法】高压水炮(16MP)'],[15,'【魔法】深海潮汐漩涡(24MP·群)'],[30,'【奥义】利维坦海啸吞天(78MP·群)']]],
[/星裔|星民/,[[5,'【魔法】反重力星环(16MP)'],[15,'【魔法】流光星陨箭(24MP·群)'],[30,'【大魔法】太古星穹圣域阵(72MP·群)']]],
[/云羊/,[[5,'【神术】绵云缓冲盾(16MP·群)'],[15,'【神术】星露云茶甘霖(24MP·群)'],[30,'【奥义】蓬松云海庇护幕(68MP·群)']]],
[/绯铃角魔/,[[5,'【神术】绯铃花露愈(16MP)'],[15,'【咒术】双生铃心共鸣(20MP)'],[30,'【奥义】漫山绯铃盛花域(68MP·群)']]],
[/雪兔/,[[5,'【神术】雪酿暖梦愈(16MP)'],[15,'【魔法】寒月雪米护幕(20MP)'],[30,'【奥义】极北雪兔酩酊舞(66MP·群)']]],
[/森林妖精|林妖精/,[[5,'【神术】妖精泣露急救(15MP)'],[15,'【战技】怪力橡果重拳(14MP)'],[30,'【奥义】林海妖精狂怒拳(65MP)']]],
[/荒野|幻想魔兽|魔兽|狮鹫|奇美拉/,[[5,'【战技】狂狼连牙突(18MP)'],[15,'【魔法】风暴羽刃(24MP·群)'],[25,'【奥义】百兽霸主咆哮(68MP·群)']]]
];
function simLevelUp(u,gainExp){
var lv=Number(u&&u.lv)||1,exp=(Number(u&&u.curExp)||0)+(Number(gainExp)||0),mult=expMult(u.job,u.race);
while(lv<100){var req=mult*lv*lv;if(req<=0||exp<req)break;exp-=req;lv++;}
return {oldLv:Number(u&&u.lv)||1,newLv:lv,remExp:exp,nextReq:mult*lv*lv};
}
function hasOwnedSkill(u,skStr){
var core=String(skStr||'').replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]$/,'').trim();
if(!core)return false;
return (Array.isArray(u&&u.skills)?u.skills:[]).some(function(s){return String(s||'').indexOf(core)!==-1;});
}
function collectUnitMilestones(u){
var rv=String(u&&u.race||''),jb=baseJob(u&&u.job||''),brM=String(u&&u.job||'').match(/[（(]([^）)]+)[）)]/),br=brM?brM[1].trim():'',list=[];
function pushAll(arr,det){arr.forEach(function(it){list.push({lv:it[0],sk:it[1],det:!!det});});}
if(/龙之子/.test(rv)||jb==='龙之子'||jb==='圣·龙之子'){
var isHD=(jb==='圣·龙之子'||/圣·龙之子/.test(rv));
pushAll(isHD?[[5,'【圣技】圣龙真影吐息(20MP·群)'],[12,'【龙技】圣翼瞬掠突(16MP)'],[18,'【圣技】圣龙覆甲壁(20MP)'],[25,'【圣技】圣裁龙爪贯星破(26MP)'],[35,'【奥义】圣龙真影天罚息(74MP·群)'],[50,'【奥义】圣龙双源·旧约终焉(88MP·群)']]:[[5,'【龙息】半龙真影吐息(18MP·群)'],[12,'【龙技】龙翼瞬掠突(16MP)'],[18,'【龙技】龙鳞覆甲壁(18MP)'],[25,'【龙技】龙爪碎岳绝击(24MP)'],[35,'【奥义】太古真影灭世息(68MP·群)'],[50,'【奥义】双源龙皇·苍穹破(84MP·群)']],true);
return {list:list,needBranch:false};
}
if(isObsidianInfernal(rv,jb)){
pushAll([[5,'【魔皇技】赤曜焚甲斩(16MP)'],[12,'【魔皇技】血契噬魂锁(22MP)'],[18,'【魔皇技】熔海崩雷狱(32MP·群)'],[25,'【魔皇技】渎圣赤火裁决(42MP)'],[35,'【奥义】太古曜角灭世炎(68MP·群)'],[50,'【终焉奥义】赤曜焚冠天倾破(85MP·群)']],true);
return {list:list,needBranch:false};
}
if(/亚龙|飞龙|地行龙/.test(rv)||jb==='亚龙血脉'){
var wa=/极夜|冰雷/.test(rv)?[[5,'【龙息】极夜超导息(24MP·群)'],[15,'【龙技】暗冰风暴翼(22MP·群)'],[25,'【奥义】极夜永冻雷域(80MP·群)']]:/雷炎/.test(rv)?[[5,'【龙息】雷炎超载息(24MP·群)'],[15,'【龙技】熔穹雷翼俯冲(22MP)'],[25,'【奥义】灭世熔雷天罚(80MP·群)']]:/霜焰|霜烬/.test(rv)?[[5,'【龙息】残霜余烬息(22MP·群)'],[15,'【龙技】逐星俯冲(18MP)'],[25,'【奥义】晨曦霜焰天坠(78MP·群)']]:/霜雪|白/.test(rv)?[[5,'【龙息】寒霜冰息(18MP·群)'],[15,'【龙技】冰晶翼风暴(22MP·群)'],[25,'【奥义】绝对零度冰息(65MP·群)']]:/暗雷|黑/.test(rv)?[[5,'【龙息】暗雷震荡息(18MP·群)'],[15,'【龙技】雷霆裂地爪(22MP)'],[25,'【奥义】紫电雷狱咆哮(66MP·群)']]:[[5,'【龙息】炽焰龙息(18MP·群)'],[15,'【龙技】爆炎俯冲爪(22MP)'],[25,'【奥义】炼狱红莲龙息(65MP·群)']];
pushAll(wa,true);
return {list:list,needBranch:false};
}
if(_BT_DK_MS[jb])pushAll(_BT_DK_MS[jb],true);
if(br&&_BT_BR_MS[br])pushAll(_BT_BR_MS[br],false);
if(_BT_HOLY_MS[jb])pushAll(_BT_HOLY_MS[jb],true);
for(var ri=0;ri<_BT_RACE_MS.length;ri++){if(_BT_RACE_MS[ri][0].test(rv)){pushAll(_BT_RACE_MS[ri][1],!!_BT_RACE_MS[ri][2]);break;}}
var isBase6=/^(?:(?:圣·)?(?:战士|游侠|刺客|法师|咒术师|祭司)|猎魔人)$/.test(jb);
return {list:list,needBranch:(isBase6&&!br)};
}
function buildLevelUpHintLine(u,gainExp,isPlayer){
var sim=simLevelUp(u,gainExp),ms=collectUnitMilestones(u);
var newSk=[],missDet=[];
ms.list.forEach(function(it){
if(hasOwnedSkill(u,it.sk))return;
if(it.lv>sim.oldLv&&it.lv<=sim.newLv)newSk.push('Lv.'+it.lv+' '+it.sk);
else if(it.det&&it.lv<=sim.oldLv)missDet.push('Lv.'+it.lv+' '+it.sk);
});
if(sim.newLv>sim.oldLv){
var nv=calcVitals(sim.newLv,u.job,u.race);
var head='- '+(isPlayer?'主角':'伙伴')+' ['+u.name+']：预计 Lv.'+sim.oldLv+' → Lv.'+sim.newLv+'（余 '+sim.remExp+'/'+sim.nextReq+' EXP'+(isPlayer?('｜血蓝上限重算回满 '+nv.hp+'/'+nv.hp+' · '+nv.mp+'/'+nv.mp):'')+'）';
var tail=[];
if(newSk.length)tail.push('跨门槛免卷轴领悟里程碑技能：'+newSk.join('、')+(newSk.length>1?'（同级职业与血脉按规则择一或兼领）':''));
if(ms.needBranch&&sim.oldLv<5&&sim.newLv>=5)tail.push('已达 Lv.5 职业分支觉醒门槛，请同步输出 [JobAuth] 对象：'+u.name+'｜场所：职业分支觉醒 [/JobAuth] 择定分支并领悟 Lv.5 专属技');
if(missDet.length)tail.push('另检测到此前漏领里程碑技（可一并补写入 /技能）：'+missDet.join('、'));
if(!tail.length)tail.push('请按世界书更新等级与血蓝上限');
return head+'｜'+tail.join('；');
}
if(isPlayer&&missDet.length){
return '- 主角 ['+u.name+']（当前 Lv.'+u.lv+' '+u.job+'）：检测到此前漏领对应里程碑技能（免卷轴，若非主动放弃请一并补写入 /技能）：'+missDet.join('、');
}
return '';
}
function debuffTxt(u){var a=[];if(u.poison)a.push('☠️尸毒/中毒');if(u.bleed)a.push('🩸重度出血');return a.length?'（⚠️'+a.join('、')+'）':'';}
function mkReport(st){
var p=st.allies[0],tm={win:'【战斗结算 · 彻底击溃/斩杀胜利】',capture_win:'【战斗结算 · 击败并制服俘虏】',escape:'【战斗结算 · 脱离战场撤退】',defeat:'【战斗结算 · 主角重伤战败】',ship_sunk:'【海战结算 · ⚓💀 船毁人亡（GAME OVER）】',puppet_broken:'【战斗结算 · 🎭 替身傀儡碎裂脱身（真身免死反噬）】',spar_win:'【切磋结算 · 点到为止胜利】',spar_lose:'【切磋结算 · 点到为止惜败】',endure_win:'【接招结算 · 成功接下 '+st.targetRounds+' 招！】',endure_fail:'【接招结算 · 未能撑满 '+st.targetRounds+' 招】'};
var estMin=(st.enemyLegion||st.allyLegion)?Math.max(25,st.round*8):Math.max(5,st.round*3);
var _msRep=cleanMounts(st),_mtRepStr=Object.keys(_msRep).map(function(mid){var m0=st.allies.find(function(x){return x.id===mid;});var rNms=(_msRep[mid]||[]).map(function(rid){var ru=st.allies.find(function(x){return x.id===rid;});return ru?ru.name:'';}).filter(Boolean);return (m0&&rNms.length)?(m0.name+'('+rNms.join('、')+')'):'';}).filter(Boolean).join('；');
var _drgRepStr=st.allies.filter(function(a){return a.dragonForm&&a.hp>0;}).map(function(a){return a.name;}).join('、');
var L=[tm[st.outcome]||'【战斗结算】','交锋环境：'+st.env+(st.ambushNote||(st.initPhase==='ambush'?'【我方偷袭先手】':st.initPhase==='surprised'?'【我方遇袭伏击】':''))+(_mtRepStr?('【战终骑乘中：'+_mtRepStr+'】'):'')+(_drgRepStr?('【战终龙化中：'+_drgRepStr+'】'):'')+'（共历经 '+st.round+' 回合｜建议推进耗时约 '+estMin+' 分钟）',(st.ship?('座舰船体状态：'+st.ship.name+'（船体 '+st.ship.hp+'/'+st.ship.maxHp+(st.ship.hp<=0?' · 已沉没':'')+'，请同步更新 /不动资产 舰船船体HP'+(st.ship.shipCount>1?'；多船舰队请按各舰体量比例分摊受损船体HP回各舰条目':'')+'）\n'):'')+'我方战后状态：','- '+p.name+'（Lv.'+p.lv+' '+p.job+'）：剩余生命 '+Math.min(p.hp,p.baseMaxHp||p.maxHp)+'/'+(p.baseMaxHp||p.maxHp)+'，剩余魔力 '+Math.min(p.mp,p.baseMaxMp||p.maxMp)+'/'+(p.baseMaxMp||p.maxMp)+debuffTxt(p)];
var _injUntilD=addGameDaysStr(st.gameTime,3),_koNames=[];
st.allies.slice(1).forEach(function(a){if(a.active||a.acted){var _isKo=(st.mode==='lethal'&&a.hp===0);if(_isKo)_koNames.push(a.name);L.push('- 参战伙伴 ['+a.name+']：剩余生命 '+Math.min(a.hp,a.baseMaxHp||a.maxHp)+'/'+(a.baseMaxHp||a.maxHp)+'，剩余魔力 '+Math.min(a.mp,a.baseMaxMp||a.maxMp)+'/'+(a.baseMaxMp||a.maxMp)+(_isKo?('（重伤倒地 · 本战 0 EXP · 请在折叠卡末尾写入 |重伤休养至'+_injUntilD+'(不可出战)）'):(a.hp===0?'（重伤倒地）':''))+debuffTxt(a));}});
if(_koNames.length)L.push('⚠️ 【炮灰反制 · 3天重伤休养】：'+_koNames.join('、')+' 在死斗中生命归零倒地，本战强制 0 EXP，且至 '+_injUntilD+' 前禁止出战（脱战喂服【高级生命药水】或由纯血【圣·祭司】高阶治愈神术可缩短 1 天休养期）。');
if(st.allyLegion)L.push('- 我方军势 ['+st.allyLegion.name+']：剩余 '+st.allyLegion.count+'/'+st.allyLegion.maxCount+' 人');
L.push('敌方战果明细：');
st.enemies.forEach(function(e){L.push('- '+e.name+'（'+e.rank+' · Lv.'+e.lv+' '+e.race+'·'+e.job+'）：'+(e.status==='captured'?'【已重伤制服/可俘虏】':e.status==='yielded'?'【点到为止落败·锁1HP】':e.hp===0?'【已击杀】':'【剩余生命 '+e.hp+'/'+e.maxHp+'】')+(e.hp>0?debuffTxt(e):''));});
if(st.enemyLegion)L.push('- 敌方军势 ['+st.enemyLegion.name+']：击溃 '+(st.enemyLegion.maxCount-st.enemyLegion.count)+' 人（剩余 '+st.enemyLegion.count+'/'+st.enemyLegion.maxCount+' 人）');
if(st.mode!=='lethal'){L.push('切磋/接招结算提示：无打怪 EXP 与战利品掉落，请按剧情发放对应的拜师认可、客卿战纹、角斗奖金或好感变动。');}
else if(st.outcome==='win'||st.outcome==='capture_win'){
if(!st.loot)st.loot=genLoot(st);
L.push('系统预估经验结算（按世界书跨阶公式）：');
var pr=expMult(p.job,p.race)*p.lv*p.lv,pGain=p.acted?calcExp(p,st):0;
L.push('- '+p.name+'（Lv.'+p.lv+'，升级需 '+pr+'）：'+(p.acted?'+'+pGain+' EXP':'+0 EXP（高阶队友代打，未亲自出手或承担风险）'));
var lvHints=[];
var pHint=buildLevelUpHintLine(p,pGain,true);if(pHint)lvHints.push(pHint);
st.allies.slice(1).forEach(function(a){if(a.active||a.acted){if(/炼金傀儡|魔导偶/.test((a.race||'')+' '+(a.name||'')))L.push('- 参战造物 ['+a.name+']（Lv.'+a.lv+'）：+0 EXP（炼金造物不通过战斗升级，须由魔导技师改造升阶）');else if(a.hp===0)L.push('- 参战伙伴 ['+a.name+']（Lv.'+a.lv+'）：+0 EXP（战斗中生命归零重伤倒地，强制无经验并休养3天）');else{var aGain=calcExp(a,st);L.push('- 参战伙伴 ['+a.name+']（Lv.'+a.lv+'，升级需 '+(expMult(a.job,a.race)*a.lv*a.lv)+'）：+'+aGain+' EXP');var aHint=buildLevelUpHintLine(a,aGain,false);if(aHint)lvHints.push(aHint);}}});
if(lvHints.length)L.push('🎓 【升级领悟 · 里程碑技能领悟提醒（请严格同步至 /等级 /经验 /升级所需 /生命 /魔力 与 /技能）】：\n'+lvHints.join('\n'));
var ms=_btFmtWallet({g:st.loot.gold,s:st.loot.silver,sh:st.loot.holy,r:st.loot.red});
if(ms||st.loot.items.length){L.push('战利品自动结算（已全额继承击败/俘虏目标随身钱袋，请按币种分账严格同步至 /财富/金币、/银币、/圣辉币、/赤币 与 /随身物品，严禁混记）：');if(ms)L.push('- 全额缴获货币：+'+ms);if(st.loot.items.length)L.push('- 搜刮素材与道具：'+st.loot.items.join('、'));}
}else if(st.outcome==='escape'){
var _escCoin=_btFmtWallet(st.stolenLoot);
var _escItems=Array.isArray(st.stolenItems)?st.stolenItems:[];
if(_escCoin||_escItems.length){L.push('🤏 撤退带走战中窃获战利品（已同步扣减目标随身钱袋，请按币种分账同步至 /财富 与 /随身物品）：');if(_escCoin)L.push('- 窃获货币：+'+_escCoin);if(_escItems.length)L.push('- 窃获道具：'+_escItems.join('、'));}
}
if(st.usedPotions.length)L.push('本战消耗物品（请在变量中扣除对应份数：单件条目直接 remove；若行囊以"物品名×N"堆叠则用 replace 减 1，归零再 remove）：'+st.usedPotions.join('、'));
var dInfo=calcFinalDur(st,p);
var hasPBard=isCentaur(p)&&p.barding&&!/^(?:无|无甲|空)$/.test(String(p.barding).trim());
var dLines=[];
var pShChg=!!(p.hasShield&&!p.shUnbrk&&p.shDur!==p.shDurStart);
if(dInfo.wChg||p.wUnworn)dLines.push('- 主角 /武器 → '+fmtEqDur(p.weapon,dInfo.nw,p.wUnworn)+(dInfo.nw<=0?' 【已彻底破损，禁用武器技！】':dInfo.nw<30?' 【濒临损毁！】':''));
if(pShChg||p.shUnworn)dLines.push('- 主角 /副手 → '+fmtEqDur(p.offhand,p.shDur,p.shUnworn)+(p.shDur<=0?' 【盾牌碎裂，需铁匠修缮！】':p.shDur<30?' 【盾牌濒危！】':''));
if(p.hasShield&&(dInfo.wChg||p.wUnworn||pShChg||p.shUnworn))dLines.push('- 28行状态栏「武器：」合并展示 → '+fmtEqDur(p.weapon,dInfo.nw,p.wUnworn)+' ＋ '+fmtEqDur(p.offhand,p.shDur,p.shUnworn));
if(dInfo.aChg||p.aUnworn)dLines.push('- 主角 /防具 → '+fmtEqDur(p.armor,dInfo.na,p.aUnworn)+(dInfo.na<=0?' 【已彻底破损，禁用防具技！】':dInfo.na<30?' 【濒临损毁！】':''));
if(hasPBard&&(dInfo.bChg||p.bUnworn))dLines.push('- 主角 /马铠 → '+fmtEqDur(p.barding,dInfo.nb,p.bUnworn)+(dInfo.nb<=0?' 【已彻底破损，禁用马铠技！】':dInfo.nb<30?' 【濒临损毁！】':''));
var allyDurLines=[];
var roleMapD={'侣':'伴侣','友':'队友','仆':'仆从','奴':'奴隶','骑':'坐骑'};
st.allies.slice(1).forEach(function(au){
if(!au||!au.active)return;
var ad=calcFinalDur(st,au),pts=[];
if(ad.wChg||au.wUnworn)pts.push('武器→'+fmtEqDur(au.weapon,ad.nw,au.wUnworn)+(ad.nw<=0?'[破损]':ad.nw<30?'[濒危]':''));
if(ad.aChg||au.aUnworn)pts.push('防具→'+fmtEqDur(au.armor,ad.na,au.aUnworn)+(ad.na<=0?'[破损]':ad.na<30?'[濒危]':''));
if(au.hasShield&&!au.shUnbrk&&au.shDur!==au.shDurStart)pts.push('副手→'+fmtEqDur(au.offhand,au.shDur,au.shUnworn)+(au.shDur<=0?'[碎裂]':''));
if(isCentaur(au)&&au.barding&&!/^(?:无|无甲|空)$/.test(String(au.barding).trim())&&(ad.bChg||au.bUnworn))pts.push('马铠→'+fmtEqDur(au.barding,ad.nb,au.bUnworn)+(ad.nb<=0?'[破损]':ad.nb<30?'[濒危]':''));
if(pts.length)allyDurLines.push('- ['+(roleMapD[au.roleTag]||'队友')+'] '+au.name+'：'+pts.join('｜'));
});
if(dLines.length||allyDurLines.length){
var allDL=['装备穿脱与耐久损耗自动结算（主角请 replace 更新 /武器 /副手 /防具 /马铠，持盾时 28 行状态栏「武器：」行请按上方合并展示保留主副手各自耐久；参战伙伴请同步更新对应折叠卡武器/防具/副手耐久后缀）：'].concat(dLines).concat(allyDurLines);
L.push(allDL.join('\n'));
}
if(st.includeReplay!==false&&Array.isArray(st.replay)&&st.replay.length){
var rp=st.replay.length>18?st.replay.slice(0,6).concat(['……（中段缠斗略）……']).concat(st.replay.slice(-11)):st.replay;
L.push('【关键战况回放（请正文严格按此逐回合动作分镜描写，勿擅改招式与挡刀细节）】：\n'+rp.map(function(x){return '  '+x;}).join('\n'));
}
if(st.profGains&&typeof st.profGains==='object'){
var _pgKeys=Object.keys(st.profGains);
if(_pgKeys.length){
var _pgByOwner={},_pgOrder=[];
_pgKeys.forEach(function(k){
var g=st.profGains[k];if(!g||!g.gained)return;
var oId=g.ownerKey||g.ownerName;
if(!_pgByOwner[oId]){_pgByOwner[oId]={isPlayer:!!g.isPlayer,name:g.ownerName,items:[]};_pgOrder.push(oId);}
_pgByOwner[oId].items.push(g.skillName+' +'+g.gained+'次（'+g.newCnt+'/'+g.next+'·'+(g.tier>=4?('4阶✦'+g.mutNm):(g.tier>0?(g.tier+'阶'+g.label):g.label))+'）');
});
_pgOrder.sort(function(a,b){return (_pgByOwner[b].isPlayer?1:0)-(_pgByOwner[a].isPlayer?1:0);});
var _pgLines=_pgOrder.map(function(oId){var o=_pgByOwner[oId];return '- '+(o.isPlayer?'主角':'伙伴')+' ['+o.name+']：'+o.items.join('、');});
if(_pgLines.length)L.push('📈 【本战技能熟练度累计（前端已按角色独立持久化记录，无需改写状态栏结构）】：\n'+_pgLines.join('\n'));
}
}
if(Array.isArray(st.heroicCovers)&&st.heroicCovers.length){L.push('🛡️ 【舍身挡刀高光（请正文重点描写替友挡刀瞬间，被守护同伴好感度显著提升）】：\n- '+st.heroicCovers.join('\n- '));}
if(Array.isArray(st.profBreakthroughs)&&st.profBreakthroughs.length){L.push('🌟 【技能熟练度突破（前端已按角色独立持久化记录，请融入战后剧情描写，无需改写状态栏结构）】：\n- '+st.profBreakthroughs.join('\n- '));}
var _wReps=st.allies.filter(function(a){return isWitcher(a)&&(a.active||a.acted);}).map(function(a){var ws=a.witcherStats||{};return a.name+'（执刃:'+(a.witcherBlade==='silver'?'🥈银剑':'⚔️钢剑')+'·切刃'+(ws.swaps||0)+'次·施印'+(ws.signs||0)+'次·战终活力'+(a.stamina!=null?a.stamina:100)+'/100·肾上腺素'+(a.adrenaline||0)+'/3'+(a.toxicity>0?'·毒性'+a.toxicity+'%':'')+(ws.undying?'·❤️‍🔥触发不死之心':'')+'）';});
if(_wReps.length){L.push('🐺 【猎魔人战技与五印记录（请正文描写双剑切刃、手结法印与魔药脉纹细节）】：'+_wReps.join('；'));}
if(st.outcome==='puppet_broken'){L.push('🎭 傀儡反噬状态同步（请严格写入 /状态）：傀儡反噬虚弱(CD24h)（真身已扣减 50% HP/MP 并免死惊醒，满 24 小时前不可再次召出傀儡）。');}
L.push('请承接以上精确战斗结果与战况回放续写战后剧情，并严格按世界书规则在文末输出 28 行 [StatusPanel] 与 <UpdateVariable> 同步时间推进、血蓝、异常状态、装备穿脱与耐久后缀、消耗品、经验升级（含里程碑技能领悟）与战利品/俘虏变化。');
return L.join('\n');
}
function trimCache(curKey){try{var ks=[];for(var i=0;i<topWin.localStorage.length;i++){var k=topWin.localStorage.key(i);if(k&&k.indexOf('eld_bt_v18_')===0&&k!==curKey)ks.push(k);}if(ks.length>3)ks.slice(0,ks.length-3).forEach(function(k){_btLsDel(k);});}catch(e){}}
function renderUI(el,key,raw,mesId){
ensureBtCss();
var ps=parseBattle(raw),st=null;
try{st=JSON.parse(_btLsGet(key)||'null');}catch(e){}
if(!st||!Array.isArray(st.allies)||!st.allies.length||((!Array.isArray(st.enemies)||!st.enemies.length)&&!st.enemyLegion&&(ps.enemies.length||ps.enemyLegion))){_eldBtPrevSnap=null;_eldBtPrevLogLen=0;st=initSt(mesId,ps,raw);}
if(st.ended&&(st.outcome==='win'||st.outcome==='capture_win')&&!st.loot)st.loot=genLoot(st);
function save(){if((!st.enemies||!st.enemies.length)&&!st.enemyLegion)return;try{_btLsSet(key,JSON.stringify(st));trimCache(key);}catch(e){}}
function tryReloadRawBattle(){
  var txt=rawMes(mesId)||raw;
  var bm=String(txt||'').match(/\[BattleStart\]([\s\S]*?)\[\/BattleStart\]/i);
  var nextRaw=bm?bm[1].trim():raw;
  var np=parseBattle(nextRaw);
  if((np.enemies&&np.enemies.length)||np.enemyLegion){rollbackBattleProf(st);raw=nextRaw;ps=np;st=initSt(mesId,np,nextRaw);save();render();return true;}
  return false;
}
if((!st.enemies||!st.enemies.length)&&!st.enemyLegion){[500,1500,3000].forEach(function(ms){setTimeout(function(){if((!st.enemies||!st.enemies.length)&&!st.enemyLegion)tryReloadRawBattle();},ms);});}
function potTgt(){var lv=st.allies.filter(function(a){return a.hp>0;});if(!lv.length)return st.allies[0];var f=lv.find(function(a){return a.id===st.potionTargetId;});if(f)return f;st.potionTargetId=lv[0].id;return lv[0];}
function getCoverTgt(actor){
  if(!actor)return null;
  var cands=st.allies.filter(function(a){return a.id!==actor.id&&a.active&&a.status==='alive'&&a.hp>0;});
  if(!cands.length)return null;
  var f=cands.find(function(a){return a.id===actor.coverPickId;});
  if(f)return f;
  var smart=cands.slice().sort(function(a,b){return (a.hp/Math.max(1,a.maxHp))-(b.hp/Math.max(1,b.maxHp));})[0];
  actor.coverPickId=smart.id;
  return smart;
}
function getCurActor(){
var f=st.allies.find(function(a){return a.id===st.ctrlId&&a.active&&a.manual&&!a.turnDone&&a.hp>0;});
if(f)return f;
var nx=st.allies.find(function(a){return a.active&&a.manual&&!a.turnDone&&a.hp>0;});
st.ctrlId=nx?nx.id:'player_main';
return nx||st.allies[0];
}
function finishAfterEnemies(){
if(!chkEnd(st)){
endRound(st,st.logs);
flushReplay(st);
st.round++;
st.allies.forEach(function(a){a.turnDone=false;});if(st.ship)st.ship.firedThisRound=false;
st.ctrlId='player_main';
chkEnd(st);
}
}
function maybeFinishRound(){
if(st.pendingIntercept)return;
if(chkEnd(st))return;
var rem=st.allies.find(function(a){return a.active&&a.manual&&!a.turnDone&&a.hp>0;});
if(rem){st.ctrlId=rem.id;return;}
allyAI(st,st.logs);
if(!chkEnd(st)){
var eRes=enTurn(st,st.logs);
if(eRes==='paused')return;
finishAfterEnemies();
}
}
function commit(){save();render();}
var _eldBtPrevSnap=null,_eldBtPrevLogLen=0;
function isBtFxOn(){try{return _btLsGet('eld_bt_fx')!=='0';}catch(e){return true;}}
function renderBuffPills(u){
  if(!u||u.hp<=0||u.status!=='alive')return '';
  var bs=[];
  if(u.coverTargetId){var _ctU=st.allies.find(function(x){return x.id===u.coverTargetId;});if(_ctU)bs.push(['b-pos','🛡️护佑·'+esc(_ctU.name.slice(0,5))]);}
  var _covBy=st.allies.find(function(x){return x.id!==u.id&&x.active&&x.status==='alive'&&x.hp>0&&!x.frozen&&!x.stun&&x.coverTargetId===u.id;});
  if(_covBy)bs.push(['b-sp','🛡️受护·'+esc(_covBy.name.slice(0,5))]);
  if(u.guardStance==='shield_parry')bs.push(['b-sp','⚡弹反备战']);
  else if(u.guardStance==='shield_guard')bs.push(['b-sp','🛡️持盾防御']);
  else if(u.defending)bs.push(['b-pos',u.coverMit?'🛡️护佑架势':'🛡️架势防御']);
  if(u.shieldCounter>0)bs.push(['b-sp','🛡️盾势+30%']);
  if(u.quenActive&&u.shield>0)bs.push(['b-sp','🛡️昆恩法盾']);
  if((u.swallowT||0)>0)bs.push(['b-pos','🧪燕子·'+u.swallowT+'T']);
  if(u.thunderBuff)bs.push(['b-pos','⚡雷霆+25%']);
  if(u.owlBuff)bs.push(['b-pos','🦉褐枭+25⚡']);
  if(u.oilWitcher)bs.push(['b-pos','🧪剑油+25%']);
  if(u.axiiCrit)bs.push(['b-neg','🧠必暴破绽']);
  if(u.metaOn)bs.push(['b-arc','⚡超魔ON']);
  if(u.bloodOn||u.bloodBurn)bs.push(['b-neg','🩸燃魂ON']);
  if(u.charging)bs.push(['b-sp','⚠️蓄力']);
  if(u.evade>0)bs.push(['b-pos','💨闪避×'+u.evade]);
  if(u.atkBuff)bs.push(['b-pos','⚔️增伤']);
  if(u.burnT>0)bs.push(['b-neg','🔥灼烧·'+u.burnT+'T']);
  if(u.poison)bs.push(['b-neg','☠️中毒']);
  if(u.bleed)bs.push(['b-neg','🩸流血']);
  if(u.frozen)bs.push(['b-neg','🧊冰封']);
  else if(u.frostT>0)bs.push(['b-neg','❄️寒霜·'+u.frostT+'T']);
  if(u.stun)bs.push(['b-neg','⛓️眩晕']);
  if(u.unbalancedT>0)bs.push(['b-neg','💔失衡·'+u.unbalancedT+'T']);
  if(u.armorBreakT>0||u.supercondT>0)bs.push(['b-neg','🪓破甲·'+(u.armorBreakT||u.supercondT)+'T']);
  if(u.blind)bs.push(['b-neg','🌑致盲']);
  if(u.slowed)bs.push(['b-neg','🐌迟缓']);
  if(!bs.length)return '';
  return '<div class="eld-bt-buffs">'+bs.map(function(b){return '<span class="eld-bt-bchip '+b[0]+'">'+b[1]+'</span>';}).join('')+'</div>';
}
function render(){
var pl=st.allies[0],curA=getCurActor(),lk=st.enemies.find(function(e){return e.id===st.lockId&&e.status==='alive'&&e.hp>0;});
var lkN=lk?lk.name:(st.lockId==='enemy_legion'&&st.enemyLegion?st.enemyLegion.name:'无'),canCap=st.mode==='lethal'&&lk&&lk.hp>0&&lk.hp/lk.maxHp<=0.15,lgH='';
if(st.allyLegion||st.enemyLegion){
var ac=st.allyLegion?st.allyLegion.count:st.allies.filter(function(x){return x.active&&x.hp>0;}).length,ec=st.enemyLegion?st.enemyLegion.count:st.enemies.filter(function(x){return x.status==='alive'&&x.hp>0;}).length,ap=Math.round(ac/Math.max(1,ac+ec)*100);
var lb=(st.enemyLegion&&st.enemyLegion.count>0&&!st.ended)?'<span class="eld-bt-mini-btn" data-act="lock-legion" style="margin-left:4px;'+(st.lockId==='enemy_legion'?'border-color:#d9534f;color:#ff8a80;':'')+'">'+(st.lockId==='enemy_legion'?'🎯 已锁定军势':'锁定军势')+'</span>':'';
lgH='<div class="eld-bt-legion"><div class="eld-bt-legion-top"><span style="color:#8ab88a;">🚩 '+esc(st.allyLegion?st.allyLegion.name+' '+st.allyLegion.count+'/'+st.allyLegion.maxCount+'人':'我方小队 '+ac+'人')+'</span><span style="color:#e57373;">'+esc(st.enemyLegion?st.enemyLegion.name+' '+st.enemyLegion.count+'/'+st.enemyLegion.maxCount+'人':'敌方首领组 '+ec+'人')+' 🏴'+lb+'</span></div><div class="eld-bt-legion-bar"><div class="eld-bt-legion-ally" style="width:'+ap+'%;"></div><div class="eld-bt-legion-enemy" style="width:'+(100-ap)+'%;"></div></div></div>';
}
function renderHpBarHtml(u){
  var hp=Math.max(0,Math.round(u.hp||0)),mhp=Math.max(1,Math.round(u.maxHp||1)),sh=Math.max(0,Math.round(u.shield||0));
  var tot=Math.max(mhp,hp+sh);
  var hpP=Math.min(100,Math.round(hp*1000/tot)/10);
  var shP=sh>0?Math.max(2,Math.min(100-hpP,Math.round(sh*1000/tot)/10)):0;
  var shH=sh>0?('<div class="eld-bt-bar-sh'+(u.thorns||u.mutThorns>0?' thorn':'')+'" style="width:'+shP+'%;" title="护盾 '+sh+(u.thorns?'（含荆棘反震）':'')+'"></div>'):'';
  var shNum=sh>0?('<span class="eld-bt-sh-num">+'+sh+'</span>'):'';
  var hpLow=(hp>0&&hp/mhp<=0.25)?' hp-low':'';return '<div class="eld-bt-bar-row"><div class="eld-bt-bar-bg"><div class="eld-bt-bar-hp'+hpLow+'" style="width:'+hpP+'%;"></div>'+shH+'</div><span class="eld-bt-bar-num">'+hp+'/'+mhp+shNum+'</span></div>';
}
var curCovTgt=getCoverTgt(curA);
var alH=st.allies.map(function(a,i){
var hpP=a.maxHp>0?Math.min(100,Math.round(a.hp/a.maxHp*100)):0,mpP=a.maxMp>0?Math.min(100,Math.round(a.mp/a.maxMp*100)):0;
var ic=(a.frozen?'🧊':'')+(a.frostT>0?'❄️':'')+(a.burnT>0?'🔥':'')+(a.poison?'☠️':'')+(a.bleed?'🩸':'')+(a.atkBuff?'🔥':'')+(a.spdBuff||a.evade?'💨':'')+(a.boost>1?'⚡':'')+(a.oilHoly?'✨':a.oilSilver?'🥈':a.oilPsn||a.oilWitcher?'🧪':'')+(hasThornsArmor(a)?'<span title="防具荆棘15%">🌵</span>':'')+(a.shield>0?' <span style="color:#d8f4ff;">'+(a.thorns?'🌵':'🛡️')+a.shield+'</span>':'');
var selCls=(!st.ended&&curA&&curA.id===a.id)?' ally-sel':'';
var tagCls=(a.roleTag==='侣'?' partner':a.roleTag==='血'?' blood':'');
var aGrp=getMountGroup(st,a.id),isMtdU=aGrp.mounted;
var shTagA=(a.hasShield?('<span class="eld-bt-u-tag sh-dur" title="'+esc(a.offhand)+' · 挡伤池 '+a.shPool+'/'+a.shPoolMax+'">🛡️'+esc(a.shShape)+(a.shUnbrk?'∞':(a.shDur+'%'))+'</span>'):'')+(a.guardStance==='shield_guard'?'<span class="eld-bt-u-tag sh-guard">🛡️架盾中</span>':(a.guardStance==='shield_parry'?'<span class="eld-bt-u-tag sh-parry">⚡弹反戒备</span>':''));
var wBladeTag=isWitcher(a)?('<span class="eld-bt-u-tag" style="border-color:'+(a.witcherBlade==='silver'?'#7ab8d9;color:#d6f0ff;background:#102330;':'#b09460;color:#ffe6b3;background:#241c0f;')+'" title="当前主手执刃（0回合自由切换钢/银双剑）">'+(a.witcherBlade==='silver'?'🥈银剑':'⚔️钢剑')+'</span>'):'';
var covPickBtn=(!st.ended&&!st.pendingIntercept&&curA&&curA.id!==a.id&&a.active&&a.hp>0)?('<span class="eld-bt-mini-btn'+(curCovTgt&&curCovTgt.id===a.id?' cov-on':'')+'" data-act="pick-cover" data-id="'+esc(a.id)+'" title="指定 ['+esc(a.name)+'] 为 ['+esc(curA.name)+'] 的【替友挡刀】守护目标">'+(curCovTgt&&curCovTgt.id===a.id?'🛡️护中':'🛡️护')+'</span>'):'';
var rb=wBladeTag+shTagA+covPickBtn+(isMtdU?'<span class="eld-bt-u-tag mounted">'+(aGrp.isMount?('🏇载'+aGrp.riders.length+'人'):('🏇乘·'+esc(aGrp.mountUnit.name.slice(0,4))))+'</span>':'')+(a.saddle&&a.saddle.hasSaddle?'<span class="eld-bt-u-tag" title="'+esc(a.saddle.raw)+'">🪑鞍</span>':'')+(a.roleTag==='侣'?'<span class="eld-bt-u-tag partner">♥侣</span>':'')+(isDragon(a.race)&&!st.ended&&a.hp>0?'<span class="eld-bt-mini-btn'+(a.dragonForm?' dragon-on':'')+'" data-act="toggle-dragon" data-id="'+esc(a.id)+'">'+(a.dragonForm?'🐉':'人')+'</span>':'')+(i>0&&!st.ended&&a.hp>0&&a.active?'<span class="eld-bt-mini-btn'+(a.manual?' man-on':'')+'" data-act="toggle-manual" data-id="'+esc(a.id)+'" title="切换自动AI/手动操作">'+(a.manual?'🎮':'🤖')+'</span>':'')+(i>0&&!st.ended&&a.injuredLock?'<span class="eld-bt-mini-btn tog-pup-cd" title="重伤休养至 '+esc(a.injuredUntil)+'（剩 '+a.injuredDaysLeft+' 天 · 禁出战；高级生命药水或圣·祭司高阶治愈可缩1天）">🩹休养'+a.injuredDaysLeft+'天</span>':i>0&&!st.ended&&a.hp>0?'<span class="eld-bt-mini-btn" data-act="toggle-ally" data-id="'+esc(a.id)+'">'+(a.active?'战':'休')+'</span>':'<span class="eld-bt-u-tag'+tagCls+'">'+(i===0?'主':esc(a.roleTag))+'</span>');
var covV=getRangedCoverEvade(st,a);
var covTxt=(covV>0&&a.active&&a.hp>0)?(' · '+(isRangerJob(a)?'🏹掩护+18%闪':'✨掩护+10%闪')):'';
var grdTxt=(i>0&&a.roleTag!=='侣'&&a.favor>=80&&a.active&&a.hp>0)?'·🛡️挡刀':'';
var fvTxt=(i>0&&a.favor>=50)?(' · ♥'+a.favor+grdTxt):'';
var doneTxt=(a.manual&&a.turnDone&&!st.ended)?' · ✓':'';
var alChips=[];
if(a.raceSyn&&a.raceSyn.tag)alChips.push('<span class="eld-bt-fchip" style="border-color:#3c7349;color:#9be0a8;">🧬'+esc(a.raceSyn.tag)+'</span>');
if(a.accMod&&a.accMod.tags&&a.accMod.tags.length)alChips.push('<span class="eld-bt-fchip" style="border-color:#8a6228;color:#ffd57a;" title="'+esc(a.acc)+'">💍'+esc(a.accMod.tags.slice(0,2).join('·'))+'</span>');
var alFt=alChips.length?'<div class="eld-bt-feats" style="margin:1px 0 2px;">'+alChips.join('')+'</div>':'';
var wResH='';
if(isWitcher(a)){
var _stmV=Math.max(0,Math.round(a.stamina!=null?a.stamina:100)),_stmM=a.maxStamina||100,_stmP=Math.min(100,Math.round(_stmV*100/_stmM));
var _adrV=a.adrenaline||0,_pips='';for(var _pi=0;_pi<3;_pi++)_pips+='<span class="eld-bt-adr-pip'+(_pi<_adrV?' on':'')+'"></span>';
var _toxH=(a.toxicity||0)>0?('<span class="eld-bt-tox'+(a.toxicity>75?' hi':'')+'" title="魔药毒性（≤75%安全增伤，>75%每回合-5%HP非致命）">☣️'+a.toxicity+'%</span>'):'';
wResH='<div class="eld-bt-bar-row" title="猎魔人活力值（释放五法印消耗，回合末自动回复 +'+getWitcherStaminaRegen(a)+'）"><div class="eld-bt-bar-bg stm-bg"><div class="eld-bt-bar-stm" style="width:'+_stmP+'%;"></div></div><span class="eld-bt-bar-num" style="color:#ffd866;">⚡'+_stmV+'/'+_stmM+'</span></div>'
+'<div class="eld-bt-wmeta"><span class="eld-bt-adr" title="肾上腺素（每点+8%剑伤/法印，活力不足可1点怒意施印，致命伤触发不死之心）">🔴怒意'+_pips+'</span>'+_toxH+'</div>';
}
return '<div class="eld-bt-unit'+(i===0?' ally-main':'')+selCls+(a.hp<=0?' dead':!a.active?' benched':'')+'" data-act="sel-ally" data-id="'+esc(a.id)+'" style="'+(a.manual&&a.active&&!st.ended?'cursor:pointer;':'')+'"><div class="eld-bt-u-top" style="align-items:flex-start;"><span class="eld-bt-u-name" style="min-width:56px;">'+esc(a.name)+ic+'</span><div style="display:flex;gap:2px;align-items:center;flex-wrap:wrap;justify-content:flex-end;">'+rb+'</div></div><div class="eld-bt-u-sub">Lv.'+a.lv+' · '+esc(a.job)+(a.dragonForm?'·巨龙':'')+covTxt+fvTxt+doneTxt+'</div>'+alFt+renderHpBarHtml(a)+'<div class="eld-bt-bar-row"><div class="eld-bt-bar-bg mp-bg"><div class="eld-bt-bar-mp" style="width:'+mpP+'%;"></div></div><span class="eld-bt-bar-num">'+a.mp+'/'+a.maxMp+'</span></div>'+wResH+renderBuffPills(a)+'</div>';
}).join('');
var enH=st.enemies.map(function(e){
var hpP=e.maxHp>0?Math.min(100,Math.round(e.hp/e.maxHp*100)):0,mpP=e.maxMp>0?Math.min(100,Math.round(e.mp/e.maxMp*100)):0;
var dead=e.status!=='alive'||e.hp<=0,isL=!dead&&st.lockId===e.id,cp=st.mode==='lethal'&&!dead&&e.hp/e.maxHp<=0.15,rc=e.rank.indexOf('首领')!==-1?' boss':e.rank.indexOf('精英')!==-1?' elite':'';
var chgTag=(!dead&&e.charging)?'<div style="font-size:9px;color:#ffb74d;margin-top:2px;">⚠️ 蓄力中·用控/闪光破招</div>':'';
var enChips=[];
if(e.raceSyn&&e.raceSyn.tag)enChips.push('<span class="eld-bt-fchip" style="border-color:#6b5836;color:#ffe699;">🧬'+esc(e.raceSyn.tag)+'</span>');
if(!e.autoAcc&&e.accMod&&e.accMod.tags&&e.accMod.tags.length)enChips.push('<span class="eld-bt-fchip" style="border-color:#8a6228;color:#ffd57a;" title="敌方随身饰品：'+esc(e.acc)+'">💍'+esc(e.accMod.tags.slice(0,2).join('·'))+'</span>');
if(e.wallet&&!e.wallet.noWallet){var _ewStr=_btFmtWallet(e.wallet);if(_ewStr){enChips.push('<span class="eld-bt-fchip eld-bt-wchip" style="border-color:#b89238;color:#ffe49c;" title="敌方随身钱袋（击败/活捉全额缴获，妙手空空/三只手可战中实时窃取）">💰'+esc(_ewStr)+'</span>');}else if(e.walletInit&&_btWalletSum(e.walletInit)>0){enChips.push('<span class="eld-bt-fchip eld-bt-wchip is-empty" style="border-color:#5a5040;color:#998d75;" title="随身钱袋已被掏空或缴获">💰已掏空</span>');}}
if(Array.isArray(e.feats)&&e.feats.length)e.feats.forEach(function(f){enChips.push('<span class="eld-bt-fchip" style="border-color:#7a3b3b;color:#f5b8b8;">'+esc(f)+'</span>');});
var enFt=enChips.length?'<div class="eld-bt-feats" style="margin:2px 0 3px;">'+enChips.join('')+'</div>':'';
var bd=e.status==='captured'?'<div style="font-size:9.5px;color:#ffd54f;margin-top:2px;">⛓️ 已制服俘虏</div>':e.hp===0?'<div style="font-size:9.5px;color:#9e9e9e;margin-top:2px;">💀 已击杀</div>':(cp&&!st.ended?'<div class="eld-bt-cap-badge" data-act="capture" data-id="'+esc(e.id)+'">⛓️ 濒死·点击制服</div>':chgTag);
return '<div class="eld-bt-unit enemy-card'+(isL?' locked':'')+(e.charging&&!dead?' charging':'')+(dead?' dead':'')+'" data-act="lock" data-id="'+esc(e.id)+'"><div class="eld-bt-u-top"><span class="eld-bt-u-name">'+(isL?'🎯 ':'')+esc(e.name)+(e.marked?'👁️':'')+(e.acid?'🧪':'')+(e.poison?'☠️':'')+(e.bleed?'🩸':'')+(e.frozen?'🧊':'')+(e.frostT>0?'❄️':'')+(e.burnT>0?'🔥':'')+(e.supercondT>0?'⚡':'')+(e.stun?'⛓️':'')+(e.sunBurn?'☀️':'')+(e.elemAura?(ELEM_ICONS[e.elemAura]||''):'')+(hasThornsArmor(e)?'<span title="防具荆棘15%">🌵</span>':'')+(e.shield>0?' <span style="color:#d8f4ff;">'+(e.thorns?'🌵':'🛡️')+e.shield+'</span>':'')+'</span><div style="display:flex;gap:2px;align-items:center;flex-wrap:wrap;justify-content:flex-end;">'+(e.hasShield?('<span class="eld-bt-u-tag sh-dur" title="'+esc(e.offhand)+' · 挡伤池 '+e.shPool+'/'+e.shPoolMax+'">🛡️'+esc(e.shShape)+(e.shUnbrk?'∞':(e.shDur+'%'))+'</span>'):'')+(e.guardStance==='shield_guard'?'<span class="eld-bt-u-tag sh-guard">🛡️架盾中</span>':(e.guardStance==='shield_parry'?'<span class="eld-bt-u-tag sh-parry">⚡弹反戒备</span>':''))+(e.unbalancedT>0?'<span class="eld-bt-u-tag boss">失衡+15%</span>':'')+(e.dragonForm?'<span class="eld-bt-u-tag edrg">🐉龙化</span>':'')+'<span class="eld-bt-u-tag'+rc+'">'+esc(e.rank)+'</span></div></div><div class="eld-bt-u-sub">Lv.'+e.lv+' · '+esc(e.race)+'·'+esc(e.job)+'</div>'+enFt+renderHpBarHtml(e)+'<div class="eld-bt-bar-row"><div class="eld-bt-bar-bg mp-bg"><div class="eld-bt-bar-mp" style="width:'+mpP+'%;"></div></div><span class="eld-bt-bar-num">'+e.mp+'/'+e.maxMp+'</span></div>'+renderBuffPills(e)+bd+'</div>';
}).join('');
var btH='';
if(st.pendingIntercept&&!st.ended){
var pi=st.pendingIntercept;
var intBtns=(pi.rescuers||[]).map(function(rid){
  var ru=st.allies.find(function(x){return x.id===rid&&x.active&&x.hp>0;});if(!ru)return '';
  var shHint=hasIntactShield(ru)?('·持'+ru.shShape+ru.shDur+'%'):('·HP '+ru.hp+'/'+ru.maxHp);
  return '<button type="button" class="eld-bt-int-btn" data-act="do-intercept" data-id="'+esc(ru.id)+'"><span>🛡️ ['+esc(ru.name)+'] 冲前替 ['+esc(pi.tgName)+'] 挡刀！</span><span style="font-size:9.5px;color:#ffd57a;">硬吃85%伤'+esc(shHint)+'</span></button>';
}).join('');
btH='<div class="eld-bt-int-card"><div class="eld-bt-int-hdr"><span>🚨 危急截击！同伴即将倒下！</span><span style="font-size:9.5px;color:#ff9a92;">'+(pi.lethal?'💀 预估致命·将归零':'⚠️ 残血重创危局')+'</span></div><div class="eld-bt-int-desc"><b>['+esc(pi.enName)+']</b> 正向 <b>['+esc(pi.tgName)+']</b>（当前 '+pi.tgHp+'/'+pi.tgMaxHp+' HP'+(pi.tgSh>0?' +🛡️'+pi.tgSh:'')+'）发动【<b>'+esc(pi.skName)+'</b>】（预估伤害 <b style="color:#ff8a80;">'+pi.estDmg+'</b>），是否立即扑身替其挡刀？</div><div class="eld-bt-int-acts">'+intBtns+'<button type="button" class="eld-bt-int-btn skip" data-act="skip-intercept">💨 暂不截击（按原目标结算）</button></div></div>';
}else if(st.shipSunkPending&&!st.ended){
btH='<div class="eld-bt-end" style="border-color:#2c8a9e;background:#081a24;"><div class="eld-bt-end-title" style="color:#80deea;">⚓💔 船体解体沉没 · 绝境抉择</div><div style="font-size:11px;color:#d6eef5;margin:6px 0;line-height:1.5;">座舰 ['+esc(st.ship.name)+'] 已彻底沉没！因具备海洋种族血脉或携带避水道具，你可以立刻弃船跃入深海转入【水下血战】（无避水且非海洋种族的陆地伙伴将失散退场）。</div><div class="eld-bt-end-acts"><button type="button" class="eld-bt-sbtn primary" data-act="abandon-ship">🌊 弃船入海 · 转入水下血战</button><button type="button" class="eld-bt-sbtn" data-act="ship-gameover">💀 随船覆灭（结算战败）</button></div></div>';
}else if(st.ended){
var rpOn=(st.includeReplay!==false);
var _isWin=(st.outcome==='win'||st.outcome==='capture_win'),_isSparWin=(st.outcome==='spar_win'||st.outcome==='endure_win'),_isLose=(st.outcome==='defeat'||st.outcome==='ship_sunk'||st.outcome==='puppet_broken'||st.outcome==='spar_lose'||st.outcome==='endure_fail');
var _outCls=_isWin?' out-win':_isLose?' out-lose':st.outcome==='escape'?' out-esc':' out-spar';
var _endIcon=st.outcome==='capture_win'?'⛓️ 制服凯旋 · 战果结算报告':_isWin?'🏆 凯旋 · 战果结算报告':_isSparWin?'🏆 试炼胜出 · 战果结算报告':(st.outcome==='spar_lose'||st.outcome==='endure_fail')?'🥋 惜败 · 战果结算报告':_isLose?'💀 战败 · 战果结算报告':st.outcome==='escape'?'🏃 撤离 · 战果结算报告':'📜 战果结算报告';
btH='<div class="eld-bt-end'+_outCls+'"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;"><span class="eld-bt-end-title" style="margin:0;">'+_endIcon+'</span><span class="eld-bt-mini-btn'+(rpOn?' man-on':'')+'" data-act="toggle-replay">'+(rpOn?'☑ 附带回合过程回放':'☐ 仅输出战后结果')+'</span></div><div class="eld-bt-end-body">'+esc(mkReport(st))+'</div><div class="eld-bt-end-acts"><button type="button" class="eld-bt-sbtn primary" data-act="fill-only">📋 填入输入框</button><button type="button" class="eld-bt-sbtn" data-act="fill-send">⚡ 填入并发送</button>'+(st.outcome==='defeat'?'<button type="button" class="eld-bt-sbtn" data-act="inferno-descent" style="background:#3a1014;border-color:#d9483b;color:#ffd0c8;font-weight:bold;" title="不读档！残魂携装备坠入【炽渊炼狱·暗砂渡口】开启还阳试炼（活体同伴留表界，终生真契灵体随行）">🔥 残魂坠入炽渊炼狱</button>':'')+'</div></div>';
}else{
var isEnd=(st.mode==='endure'),isSurpLock=(st.mode==='lethal'&&st.round===1&&st.initPhase==='surprised'),noAtk=(isEnd||isSurpLock);
var _canH='';
if(st.zone==='sea'&&st.ship&&st.ship.hp>0&&!noAtk){
if(st.ship.effCannons>0&&!st.ship.firedThisRound){
_canH='<div style="grid-column:1/-1;display:flex;flex-wrap:wrap;gap:4px;padding:4px 6px;background:#0d1c2b;border:1px solid #3f82b5;border-radius:3px;align-items:center;">'
+'<span style="font-size:9.5px;color:#8ec5eb;font-weight:bold;">💣 ['+esc(curA.name)+'] 耗本回合行动下令齐射('+st.ship.effCannons+'门)：</span>'
+'<button type="button" class="eld-bt-mini-btn" data-act="ship-salvo-focus" style="border-color:#e67e22;color:#ffd08a;">🔥 全炮齐发·集火</button>'
+'<button type="button" class="eld-bt-mini-btn" data-act="ship-salvo-spread" style="border-color:#4fc3f7;color:#b8e8ff;">💥 分散齐射·清场</button>'
+(st.specialShells>0?('<span class="eld-bt-mini-btn'+(st.ship.useSpecial?' man-on':'')+'" data-act="toggle-ship-shell">'+(st.ship.useSpecial?'☑ 特装魔导弹(+45%)':'☐ 用特装魔导弹(余'+st.specialShells+')')+'</span>'):'')
+'</div>';
}else if(st.ship.effCannons<=0){
_canH='<div style="grid-column:1/-1;font-size:9.5px;color:#ff9e9e;padding:3px 6px;background:#241010;border:1px solid #7a2e2e;border-radius:3px;">⚠️ 有效火炮为 0 门（水手人手不足无法操炮，请正常肉搏/施法护船）</div>';
}
}
var _hasShC=hasIntactShield(curA);
var _pEst=Math.round(calcParryChance(curA,lk)*100);
var sb=_canH+(_hasShC?('<button type="button" class="eld-bt-btn def-btn" data-act="defend" title="完全挡下常规物伤与箭矢，由盾耐久池承伤；重刃/破甲/高阶将触发重压破防；毒/火/纯法穿透"><span><span class="eld-bt-tag-scope" style="border-color:#4a8db8;color:#b8e2ff;">盾</span>🛡️ 持盾防御('+esc(curA.shShape)+curA.shDur+'%)</span><span style="color:#7cc4f5;font-size:9.5px;">+5%MP</span></button>'+'<button type="button" class="eld-bt-btn parry-btn" data-act="parry" title="仅弹反近战物理：成功0伤+反震'+Math.round((curA.shRefRate||0.35)*100)+'%+失衡+回8%MP；失败受'+(hasFeat(curA,'铁壁弹反')?'105%':'120%')+'易伤（连弹衰减）"><span><span class="eld-bt-tag-scope" style="border-color:#d4af37;color:#ffe680;">弹</span>⚡ 持盾弹反(胜率'+_pEst+'%)</span><span style="color:#ffe680;font-size:9.5px;">反'+Math.round((curA.shRefRate||0.35)*100)+'%</span></button>'):'<button type="button" class="eld-bt-btn def-btn" data-act="defend"><span><span class="eld-bt-tag-scope" style="border-color:#4a8db8;color:#b8e2ff;">防</span>🛡️ 架势防御(减伤50%)</span><span style="color:#7cc4f5;font-size:9.5px;">+5%MP</span></button>');
if(curCovTgt&&!curA.frozen){sb+='<button type="button" class="eld-bt-btn cover-btn" data-act="cover-ally" title="主动护佑 ['+esc(curCovTgt.name)+']：本回合 100% 替其拦截敌方单体攻势（AOE分摊70%），以自身甲盾/架势(40%减伤)硬接并回+5%MP；可点队友卡上🛡️护切换目标"><span><span class="eld-bt-tag-scope" style="border-color:#4b9e72;color:#b8ffd8;">护</span>🛡️ 替友挡刀·'+esc(curCovTgt.name.slice(0,5))+'</span><span style="color:#82e6b0;font-size:9.5px;">'+(_hasShC?'架盾+5%MP':'减伤40%')+'</span></button>';}
if(curA.wUnworn||(curA.aUnworn&&!curA.aIsHeavy)){sb+='<button type="button" class="eld-bt-btn" data-act="equip-now" style="border-color:#c9a24a;color:#ffe082;"><span><span class="eld-bt-tag-scope">装</span>⚔️ 披甲拔剑</span><span style="color:#c9a24a;font-size:9.5px;">1回合</span></button>';}
if(isSurpLock)sb='<div style="grid-column:1/-1;font-size:10px;color:#ffd08a;background:#2b190d;border:1px solid #a66224;border-radius:2px;padding:4px 7px;margin-bottom:2px;">⚠️ 遇袭第 1 回合【受惊失衡】：禁用一切攻击与伤害技，仅可防御/护盾/回复/用药或投掷烟雾闪光弹！</div>'+sb;
if(!noAtk){
sb+=isGiant(curA)?'<button type="button" class="eld-bt-btn" data-act="attack" data-sk="-1"><span><span class="eld-bt-tag-scope">单</span>精准爪刺</span><span style="color:#8a7a55;font-size:9.5px;">0MP</span></button><button type="button" class="eld-bt-btn aoe-atk" data-act="attack" data-sk="-2"><span><span class="eld-bt-tag-scope aoe">群</span>巨力横扫</span><span style="color:#8a7a55;font-size:9.5px;">0MP</span></button>':'<button type="button" class="eld-bt-btn" data-act="attack" data-sk="-1"><span><span class="eld-bt-tag-scope">单</span>普通攻击'+(isCleave(curA.weapon)?'·顺劈':'')+'</span><span style="color:#8a7a55;font-size:9.5px;">0MP</span></button>';
}
var _curEq=(curA.armor||'')+' '+(curA.weapon||''),collaredCur=!!curA.mpLocked||(curA.roleTag==='奴'&&!isVampire(curA.race,curA.name)&&/颈环|项圈/.test(_curEq)&&!/无颈环|无项圈|未戴颈环|未戴项圈|摘环/.test(_curEq));
if(!collaredCur){
if(curA.dragonForm&&isDragon(curA.race)){sb='<div style="grid-column:1/-1;font-size:9.5px;color:#ffbc8f;background:#26140c;border:1px solid #9e472a;border-radius:2px;padding:3px 6px;">🐉 巨龙形态激活：已卸载人甲人械，改吃【龙鳞 '+Math.round(dragonScaleMit(curA.lv)*100)+'% + 龙爪 ×'+dragonClawMult(curA.lv)+'】并切换巨龙专属技能组！</div>'+sb;}
if(curA.frozen){sb='<button type="button" class="eld-bt-btn" data-act="skip-frozen" style="grid-column:1/-1;border-color:#66c2eb;background:#102230;color:#b8e6ff;justify-content:center;font-weight:bold;">🧊 ['+esc(curA.name)+'] 陷入【冰封冻僵】· 点击跳过本回合解冻</button>';}
else getUnitActiveSkills(curA).forEach(function(sr,idx){
var sk=parseSkill(sr),isNonDmg=(sk.isUtil||sk.isHeal||sk.isShield),sT=sk.isUtil?'辅':sk.isHeal?(sk.isAoe?'群治':'治'):sk.isShield?(sk.isAoe?'群盾':'盾'):sk.isAoe?'群':'单';
var _cdLeft=(/双刃合击|副手速射|法典回流/.test(sk.name)?(curA.offCd||0):(/妙手空空/.test(sk.name)?(curA.stealCd||0):0));var eqDis=skDisabledByEq(curA,sk),eMp=skEffMp(curA,sk),disSk=eqDis||(_cdLeft>0)||(curA.mp<eMp)||(noAtk&&!isNonDmg);
var _pfB=getSkillProf(curA,sk);
var _pfT=Math.max(0,Math.min(4,_pfB.tier|0));
var _pfW=_pfT>=4?100:(_pfB.count>_pfB.prevTh?Math.max(6,_pfB.stagePct):0);
var _pfNum=_pfT>=4?'MAX':(_pfB.count+'/'+_pfB.next);
var _pfBarH='<span class="eld-bt-pf-bar pf-t'+_pfT+'"><span class="eld-bt-pf-l cur">'+esc(_pfB.curShort)+'</span><span class="eld-bt-pf-trk"><span class="eld-bt-pf-fl" style="width:'+_pfW+'%;"></span></span><span class="eld-bt-pf-l nxt">'+esc(_pfB.nextShort)+'</span><span class="eld-bt-pf-n">'+_pfNum+'</span></span>';
var _pfTip=_pfB.tier>=4?('✦'+_pfB.mut.nm+'（熟练度'+_pfB.count+'次·威力+35%）'):('熟练度 '+_pfB.label+' ➔ '+_pfB.nextShort+'（'+_pfB.count+'/'+_pfB.next+'次）');
var badTag=_cdLeft>0?('[CD'+_cdLeft+'T]'):(eqDis?(isCrossClassWeapon(curA.job,curA.weapon,curA.race)&&sk.type==='武器'?'[跨职禁用]':'[不可用]'):(isSurpLock&&!isNonDmg?'[受惊禁攻]':(isEnd&&!isNonDmg?'[禁攻]':'')));
var _metaBoosted=!!(curA.metaOn&&isArcaneMetaSkill(curA,sk)&&eMp>0);
var _mpCol=_metaBoosted?'#e0c2ff':((eMp<sk.mp)?'#8be9b5':'#6ba4d9');
var _isUlt=(sk.type==='奥义'||sk.type==='大魔法'||sk.mp>=50),_skCls=_isUlt?' ult-btn':sk.isHeal?' heal-btn':sk.isShield?' shd-btn':(sk.isAoe?' aoe-atk':''),_scCls=_isUlt?' ult':(sk.isAoe?' aoe':''),_mpCol2=_metaBoosted?'#e0c2ff':(_isUlt?'#ffe082':_mpCol);
sb+='<button type="button" class="eld-bt-btn has-pf'+_skCls+'" data-act="attack" data-sk="'+idx+'" title="'+esc(_pfTip+(_metaBoosted?' · ⚡奥术超魔生效中（蓝耗+40%·伤害+35%·穿盾破免）':''))+'"'+(disSk?' disabled':'')+'><span class="eld-bt-sk-top"><span class="eld-bt-sk-main"><span class="eld-bt-tag-scope'+_scCls+'">'+sT+'</span><span class="eld-bt-sk-nm">'+esc(sk.name)+'</span>'+(badTag?'<span style="flex-shrink:0;color:#ff9aa6;font-size:8.5px;">'+badTag+'</span>':'')+'</span><span style="color:'+_mpCol2+';font-size:9.5px;white-space:nowrap;flex-shrink:0;font-weight:'+(_isUlt||_metaBoosted?'bold':'normal')+';">'+(_metaBoosted?'⚡':'')+eMp+'MP</span></span>'+_pfBarH+'</button>';
});
}
cleanMounts(st);
var plMt=getMountInfo(st,pl);
if(curA.id==='player_main'&&plMt.mounted&&plMt.partner){
var mu=plMt.partner,mcCost=plMt.kind==='dragon'||plMt.kind==='wyvern'?18:plMt.kind==='centaur'?16:14;
var mcName=plMt.kind==='dragon'||plMt.kind==='wyvern'?'🔥 苍穹龙骑·天坠贯阵击':plMt.kind==='centaur'?'⚡ 人马共驰·苍风裂穹突':'🏇 铁蹄贯阵合击';
var mcMult=plMt.kind==='dragon'?3.35:plMt.kind==='wyvern'?3.0:plMt.kind==='centaur'?3.1:2.85;
var mcEff=+(mcMult*(1+plMt.comboBoost)).toFixed(2);
var mcDis=noAtk||pl.mp<mcCost||mu.mp<mcCost||mu.turnDone;
sb+='<button type="button" class="eld-bt-btn mount-combo" data-act="mount-combo" style="grid-column:1/-1;"'+(mcDis?' disabled':'')+'><span>'+mcName+' · 与 ['+esc(mu.name)+'] 合击（×'+mcEff+(plMt.kind==='dragon'||plMt.kind==='wyvern'?'群':'单')+'·破甲）</span><span style="color:#ffe082;font-size:9.5px;">各'+mcCost+'MP</span></button>';
}
var allMountUnits=st.allies.filter(function(x){return x.active&&x.status==='alive'&&x.hp>0&&(isDragon(x.race)||isCentaur(x)||x.roleTag==='骑'||isHorse(x)||isWyvern(x.race));});
var mountPanelH='';
if(allMountUnits.length){
if(!st.mountPick||typeof st.mountPick!=='object')st.mountPick={};
mountPanelH=allMountUnits.map(function(mc){
var bm=canBeMounted(st,mc),curRids=(st.mounts&&st.mounts[mc.id])||[];
if(!bm.ok){
var anyOtherOk=st.allies.some(function(r){return r.id!==mc.id&&r.active&&r.status==='alive'&&r.hp>0&&!isPureNonRider(r)&&!(isCentaur(r)&&(isCentaur(mc)||isHorse(mc)||isWyvern(mc.race)));});
if(!anyOtherOk)return '';
return (bm.reason&&(isHorse(mc)||isWyvern(mc.race)||isCentaur(mc)||isDragon(mc.race)))?('<div class="eld-bt-mbar" style="opacity:.58;"><span style="color:#a6956c;">🚫 '+(isCentaur(mc)?'共驰':'坐骑')+' ['+esc(mc.name)+']：'+esc(bm.reason)+'</span></div>'):'';
}
var remSlots=Math.max(0,bm.cap-curRids.length);
var anyPotentialRider=st.allies.some(function(r){return canUnitRideMount(st,r,mc).ok;});
if(!curRids.length&&!anyPotentialRider)return '';
var eligRiders=st.allies.filter(function(r){return !r.turnDone&&canUnitRideMount(st,r,mc).ok;});
var barLbl=(mc.id==='player_main'&&isCentaur(mc))?'🏹 苍风共驰（操控非同族伙伴跃上你的背部）':bm.label;
var curRiderChips=curRids.map(function(rid){
var ru=st.allies.find(function(x){return x.id===rid;});
return ru?('<span class="eld-bt-mchip rid" data-act="dismount-one" data-mid="'+esc(mc.id)+'" data-rid="'+esc(rid)+'" title="点击让该角色免费下骑">🏇 '+esc(ru.name)+' ✕</span>'):'';
}).join('');
var pickChips=eligRiders.map(function(r){
var pk=!!st.mountPick[r.id];
return '<span class="eld-bt-mchip'+(pk?' on':'')+'" data-act="pick-rider" data-rid="'+esc(r.id)+'">'+(pk?'☑ ':'☐ ')+esc(r.name)+'</span>';
}).join('');
var pickedCnt=eligRiders.filter(function(r){return !!st.mountPick[r.id];}).length;
var dismAllBtn=curRids.length?'<button type="button" class="eld-bt-mini-btn" data-act="dismount-all" data-mid="'+esc(mc.id)+'" style="border-color:#d4af37;color:#ffe699;">⬇️ 全员下骑</button>':'';
var actRow='';
if(eligRiders.length&&remSlots>0){
actRow='<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;align-items:center;">'+pickChips+'</div>'
+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:4px;">'
+'<button type="button" class="eld-bt-btn mount-btn" data-act="mount-sel" data-id="'+esc(mc.id)+'"'+(pickedCnt?'':' disabled')+' style="padding:4px 6px;font-size:10px;"><span>'+bm.label+' · 选中上骑('+Math.min(pickedCnt,remSlots)+'人)</span><span>耗本回合</span></button>'
+'<button type="button" class="eld-bt-btn mount-btn" data-act="mount-all" data-id="'+esc(mc.id)+'" style="padding:4px 6px;font-size:10px;"><span>🏇 全员登骑('+Math.min(eligRiders.length,remSlots)+'人)</span><span>仅坐骑可战</span></button>'
+'</div>';
}
return '<div class="eld-bt-mbar"><div class="eld-bt-mbar-hd"><span>'+barLbl+' ['+esc(mc.name)+'] <span style="color:#9be0a8;font-size:9.5px;">同乘 '+curRids.length+'/'+bm.cap+'人</span></span>'+dismAllBtn+'</div>'
+(curRiderChips?'<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:3px;">'+curRiderChips+'</div>':'')
+actRow+'</div>';
}).join('');
}
if(!noAtk&&!st.bondUsed&&curA.id==='player_main'&&!curA.frozen){
var bCands=st.allies.slice(1).filter(function(x){return x.active&&x.status==='alive'&&x.hp>0&&x.roleTag==='侣';}).sort(function(a,b){return b.favor-a.favor;});
var bAlly=bCands.find(function(x){var bc=(x.hasVow||(pl.accMod&&pl.accMod.vow))?12:15;return !x.turnDone&&!x.frozen&&x.mp>=bc;})||bCands[0];
if(bAlly){
var bCostUI=(bAlly.hasVow||(pl.accMod&&pl.accMod.vow))?12:15;
var bReady=(!bAlly.turnDone&&!bAlly.frozen&&pl.mp>=bCostUI&&bAlly.mp>=bCostUI);
var bWhy=bAlly.frozen?'伴侣冻僵':bAlly.turnDone?'伴侣本回合已行动':(pl.mp<bCostUI?'主角蓝不足'+bCostUI:'伴侣蓝不足'+bCostUI);
var _bProf=getBondComboProfile(pl,bAlly,true);
sb+='<button type="button" class="eld-bt-btn bond-btn" data-act="bond-combo" data-id="'+esc(bAlly.id)+'" style="grid-column:1/-1;"'+(bReady?'':' disabled')+'>'+_bProf.ic+' '+esc(_bProf.nm)+' · 与伴侣 ['+esc(bAlly.name)+'] 共鸣（×'+_bProf.mult+(_bProf.tag?'·'+_bProf.tag:'')+'+回'+Math.round(_bProf.healR*100)+'%血·各'+bCostUI+'MP'+(bCostUI===12?'·定情减耗':'')+(bReady?'':'｜'+bWhy)+'）</button>';
}
}
if(!isEnd&&st.mode!=='endure'&&!isSurpLock&&Array.isArray(curA.spirits)&&curA.spirits.length){
curA.spirits.forEach(function(sp0){
var spec=getSpiritComboSpec(curA,sp0);if(!spec)return;
var cdWait=(curA.spiritComboCd>0),okSp=(!sp0.used&&!cdWait&&!curA.frozen&&curA.mp>=spec.mp);
var why=sp0.used?'本战已用':(cdWait?'灵核冷却(隔回合可用)':(curA.frozen?'冰封中':(curA.mp<spec.mp?'魔力不足'+spec.mp:'')));
var bSt=spec.kind==='angel'?'border-color:#9d8df1;background:linear-gradient(90deg,#1d1936,#2d2452);color:#eeeaff;':'border-color:#d94c70;background:linear-gradient(90deg,#33101d,#52152a);color:#ffd6e2;';
sb+='<button type="button" class="eld-bt-btn spirit-btn" data-act="spirit-combo" data-sid="'+esc(sp0.id)+'" style="grid-column:1/-1;'+bSt+'"'+(okSp?'':' disabled')+'>'
+(spec.kind==='angel'?'⚙️✨ ':'😈🔥 ')+esc(sp0.name)+' · '+esc(spec.name)+' ['+spec.tier+'档·'+spec.mp+'MP]'
+(why?' ('+why+')':'')+'</button>';
});
}
if(canCap)sb+='<button type="button" class="eld-bt-btn cap-btn" data-act="capture" data-id="'+esc(lk.id)+'" style="grid-column:1/-1;">⛓️ 制服并俘虏 ['+esc(lk.name)+']</button>';
var ph='';
if(curA.isPuppeteer&&curA.puppetMode==='puppet'){
ph='<span style="font-size:9.5px;color:#8cb8d9;padding:3px 6px;border:1px dashed #3a546b;border-radius:2px;">🎭 傀儡态无法动用真身行囊</span>';
}else{
var hasHeal=Object.keys(st.potions).some(function(k){return st.potions[k]>0&&POTS[k]&&(POTS[k].t==='heal'||POTS[k].t==='shield');});
if(hasHeal&&st.allies.length>1)ph+='<button type="button" class="eld-bt-ptgt" data-act="cycle-pot-target">💊 给：'+esc(potTgt().name)+' ↻</button>';
Object.keys(st.potions).forEach(function(pn){
if(st.potions[pn]>0){
var df=POTS[pn];
if(st.mode==='endure'&&df&&(df.t==='bomb'||df.t==='silverbomb'||df.t==='acid'||df.t==='flash'||df.t==='sunflash'||df.t==='oil'||(df.t==='buff'&&df.k==='atk')))return;
if(isSurpLock&&df&&(df.t==='bomb'||df.t==='silverbomb'||df.t==='acid'||df.t==='oil'||(df.t==='buff'&&df.k==='atk')))return;
if(st.mode==='spar'&&df&&(df.t==='bomb'||df.t==='silverbomb'||df.t==='acid'||(df.t==='oil'&&df.k==='psn')))return;
var cls=df&&(df.t==='bomb'||df.t==='silverbomb'||df.t==='flash'||df.t==='sunflash'||df.t==='acid'||df.t==='smoke')?' atk-item':df&&(df.t==='buff'||df.t==='oil'||df.t==='witcher_pot')?' buf-item':'';
var ic2=cls===' atk-item'?'💣 ':cls===' buf-item'?'✨ ':'🧪 ';
ph+='<button type="button" class="eld-bt-ibtn'+cls+'" data-act="potion" data-item="'+esc(pn)+'">'+ic2+esc(pn)+' ×'+st.potions[pn]+'</button>';
}
});
}
var cm=effWMult(curA),pB=Math.round(baseAtk(curA.lv,curA.job,curA.race)*cm),mB=Math.round(magAtk(curA.lv,curA.job,curA.race)*cm);
var togH='';
if(plMt.mounted&&!plMt.isMount&&curA.id==='player_main'){togH+='<span class="eld-bt-mini-btn" data-act="dismount" style="border-color:#d4af37;color:#ffe699;" title="主角免费下骑">⬇️下骑(免'+Math.round(plMt.dmgRed*100)+'%·闪'+Math.round(plMt.evade*100)+'%)</span>';}
if(isCrossClassWeapon(curA.job,curA.weapon,curA.race))togH+='<span class="eld-bt-mini-btn tog-pup-cd" title="跨职业武器：倍率强降×0.65，禁用武器技与分支克制">⚠️跨职×0.65</span>';
if(curA.isPuppeteer&&!isEnd){
if(curA.puppetCd)togH+='<span class="eld-bt-mini-btn tog-pup-cd" title="24h内禁召傀儡，真身全伤-25%且禁职业技">🧍反噬CD</span>';
else if(st.round===1&&!curA.acted)togH+='<span class="eld-bt-mini-btn tog-pup" data-act="toggle-puppet" title="首回合出手前可切态：傀儡出战态(伤×0.5·禁行囊) / 真身迎战态(禁职业技)，出手后本战锁定">'+(curA.puppetMode==='puppet'?'🎭傀儡态(可切)':'🧍真身态(可切)')+'</span>';
else togH+='<span class="eld-bt-mini-btn tog-pup-cd" title="已出手，本场战斗形态已锁定">'+(curA.puppetMode==='puppet'?'🎭傀儡态(已锁)':'🧍真身态(已锁)')+'</span>';
}
if(hasFeat(curA,'血祭燃魂')&&!isEnd)togH+='<span class="eld-bt-mini-btn'+(curA.bloodOn?' tog-blood':'')+'" data-act="toggle-blood">'+(curA.bloodOn?'🩸燃魂ON':'🩸燃魂')+'</span>';
if(hasFeat(curA,'奥术超魔')&&!isEnd)togH+='<span class="eld-bt-mini-btn'+(curA.metaOn?' tog-meta':'')+'" data-act="toggle-meta" title="奥术超魔：下次进攻型法术/龙息/法系奥义蓝耗+40%（高亮⚡紫色），伤害+35%且无视护盾与元素/史莱姆免疫；不作用于物理战技/治疗/护盾">'+(curA.metaOn?'⚡超魔ON':'⚡超魔')+'</span>';
var _curBj=baseJob(curA.job||'');
if(st.mode==='lethal'&&!isEnd){
togH+='<span class="eld-bt-mini-btn'+(st.holdBack?' dragon-on':'')+'" data-act="toggle-holdback" title="开启后收力至35%伤害，常规攻击与DoT强制锁1HP制服，绝不误杀">🪢留手:'+(st.holdBack?'开':'关')+'</span>';
var _lkE=st.enemies.find(function(e){return e.id===st.lockId&&e.status==='alive'&&e.hp>0;});
if(_lkE&&st.allies[0].lv-_lkE.lv>=15&&(_lkE.hp/_lkE.maxHp<0.35||_lkE.stun||_lkE.frozen))togH+='<span class="eld-bt-mini-btn dragon-on" data-act="overwhelm-cap" data-id="'+esc(_lkE.id)+'" title="等级压制≥15级且敌方残血/受控：一键威压生擒">🪢威压生擒</span>';
}
if(isObsidianInfernal(curA.race,curA.job)&&!isEnd){
if(curA.infernoFormT>0)togH+='<span class="eld-bt-mini-btn dragon-on" style="border-color:#d9483b;color:#ffb4a8;" title="赤曜真魔解放生效中：全伤+28%·吸血16%·暴击+12%·免控">🔥真魔解放'+curA.infernoFormT+'T</span>';
else if(!curA.infernoFormUsed)togH+='<span class="eld-bt-mini-btn'+(curA.mp<15||curA.frozen?' tog-pup-cd':'')+'" data-act="inf-manifest" style="border-color:#c93b2b;color:#ffc4b8;" title="曜角太古真魔专属(15MP·3T·1次/战)：魔角魔尾爆燃赤金真火，全伤+28%·噬魂吸血翻倍至16%·暴击+12%·免常规控制">🔥真魔解放(15MP)</span>';
}
if((_curBj==='龙之子'||_curBj==='圣·龙之子')&&!isEnd){
if(curA.dkFormT>0)togH+='<span class="eld-bt-mini-btn dragon-on" title="龙鳞战盔解放生效中：+10%穿甲·全攻击附本命龙脉元素">🛡️战盔'+curA.dkFormT+'T</span>';
else if(!curA.dkFormUsed)togH+='<span class="eld-bt-mini-btn'+(curA.mp<15||curA.frozen?' tog-pup-cd':'')+'" data-act="dk-manifest" title="'+(curA.frozen?'冰封冻僵中无法激活':'龙之子专属(15MP·2T·1次/战)：展开帅气龙角战盔，获15%生命护盾 +10%穿甲 +2回合全攻击附本命龙脉元素'+(isHoly(curA.job)?' + 圣焰净1负面':''))+'">🛡️战盔解放(15MP)</span>';
}
if((_curBj==='龙骑士'||_curBj==='圣·龙骑士')&&!isEnd){
var _dkMt=getMountInfo(st,curA),_dkOnDrg=!!(_dkMt.mounted&&_dkMt.mountUnit&&(isDragon(_dkMt.mountUnit.race)||isWyvern(_dkMt.mountUnit.race)));
if(curA.dkFormT>0)togH+='<span class="eld-bt-mini-btn dragon-on" title="龙血局部显化生效中：+10%穿甲·室内长柄免限">🐉显化'+curA.dkFormT+'T</span>';
else if(!curA.dkFormUsed)togH+='<span class="eld-bt-mini-btn'+(_dkOnDrg||curA.mp<15||curA.frozen?' tog-pup-cd':'')+'" data-act="dk-manifest" title="'+(curA.frozen?'冰封冻僵中无法激活':_dkOnDrg?'骑龙中与局部显化互斥（仅离龙/步战可用）':'离龙专用(15MP·2T·1次/战)：15%生命龙鳞盾 +10%穿甲 + 室内长柄冲锋免限'+(isHoly(curA.job)?' + 圣焰净1负面':''))+'">🐉龙血显化(15MP)</span>';
}
var wBarH='';
if(isWitcher(curA)&&!curA.dragonForm){
var _curBld=curA.witcherBlade==='silver'?'silver':'steel',_needSil=!!(lk&&isWitcherSilverTarget(lk));
var _misBld=!!(lk&&((_curBld==='silver'&&!_needSil)||(_curBld==='steel'&&_needSil)));
var _wIntPct=Math.round(getWitcherSignIntensity(curA)*100),_wReg=getWitcherStaminaRegen(curA),_wStm=curA.stamina!=null?curA.stamina:100,_wAdr=curA.adrenaline||0;
var _sBtns=WITCHER_SIGNS.map(function(sg){
var _c=getSignCost(curA,sg.id),_canStm=(_wStm>=_c),_canRage=(!_canStm&&_wAdr>=1),_blkNoAtk=(noAtk&&sg.id!=='quen');
var _dis=(curA.frozen||_blkNoAtk||(!_canStm&&!_canRage));
var _cLbl=_canStm?('⚡'+_c):(_canRage?'🔴1怒意':('⚡'+_c));
return '<button type="button" class="eld-bt-sign-btn s-'+sg.id+'" data-act="witcher-sign" data-sign="'+sg.id+'" title="'+esc(sg.nm+'法印（0MP｜'+(_canRage?'活力不足：可消耗1点肾上腺素怒意施印！':('耗'+_c+'活力'))+'）：'+sg.desc)+'"'+(_dis?' disabled':'')+'><span>'+sg.ic+' '+sg.nm+'</span><span class="s-cost'+(_canRage?' rage':'')+'">'+_cLbl+'</span></button>';
}).join('');
wBarH='<div class="eld-bt-wbar"><div class="eld-bt-wbar-hd"><span>🐺 猎魔双剑 & 副手五印 <span style="font-weight:normal;color:#cfc29e;">(法印+'+_wIntPct+'% · 回活力+'+_wReg+'/T)</span></span><button type="button" class="eld-bt-blade-btn '+_curBld+(_misBld?' warn':'')+'" data-act="toggle-witcher-blade" title="0回合自由切换主手钢剑/银剑（不占副手槽）｜钢剑克凡人/野兽+18%·银剑克魔物/暗夜/亡灵/龙+35%">'+(_curBld==='silver'?'🥈 当前：银剑（克魔+35%） ⇄ 切钢剑':'⚔️ 当前：钢剑（克凡+18%） ⇄ 切银剑')+(_misBld?' ⚠️建议切刃':'')+'</button></div><div class="eld-bt-sign-grid">'+_sBtns+'</div></div>';
}
var ftStrip=(Array.isArray(curA.feats)&&curA.feats.length)?'<div class="eld-bt-feats">'+curA.feats.map(function(f){return '<span class="eld-bt-fchip">'+esc(f)+'</span>';}).join('')+(curA.silentLeft>0?'<span class="eld-bt-fchip" style="color:#9be0c2;border-color:#3c7349;">默发×'+curA.silentLeft+'</span>':'')+'</div>':'';
btH='<div class="eld-bt-ctrl">'+ftStrip+mountPanelH+wBarH+'<div class="eld-bt-ctrl-hdr"><span>🎮 操作：<strong style="color:#ffe082;">'+esc(curA.name)+'</strong> ｜ 🎯 <strong style="color:#f0e4c3;">'+esc(lkN)+'</strong></span><div style="display:flex;gap:4px;align-items:center;">'+togH+'<span>物:'+pB+'/法:'+mB+'</span></div></div><div class="eld-bt-skills">'+sb+'</div><div class="eld-bt-items">'+ph+'<button type="button" class="eld-bt-rbtn" data-act="escape">🏃 撤退</button></div></div>';
}
var mBadge=st.mode==='endure'?'<span class="eld-bt-mode endure">🛡️ 接招 '+Math.min(st.round,st.targetRounds)+'/'+st.targetRounds+'</span>':st.mode==='spar'?'<span class="eld-bt-mode spar">🥋 切磋·点到为止</span>':'<span class="eld-bt-mode">⚔️ 死斗</span>';
var awayH=(st.awayNames&&st.awayNames.length)?'<div class="eld-bt-away">📍 留守未在场（不参战）：'+esc(st.awayNames.join('、'))+'</div>':'';
var _seaBar='';
if(st.zone==='sea'&&st.ship){
var _shP=Math.max(0,Math.min(100,Math.round(st.ship.hp*100/Math.max(1,st.ship.maxHp))));
_seaBar='<div class="eld-bt-sea">'
+'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;"><b>⚓ '+esc(st.ship.name)+'（船体守护中 · 减伤'+Math.round((st.ship.hullMit||0.25)*100)+'%）</b>'
+'<span>💣 有效火炮 <b>'+st.ship.effCannons+'/'+st.ship.totalCannons+'</b> 门·'+esc(st.ship.cannonTier)+(st.ship.shield>0?' ｜ 🛡️船盾'+st.ship.shield:'')+(st.ship.firedThisRound?' ｜ <span style="color:#a6956c;">本轮已齐射</span>':' ｜ <span style="color:#9be0a8;">本轮可下令开炮</span>')+'</span></div>'
+'<div class="eld-bt-bar-bg" style="height:8px;margin-top:4px;border-color:#2b597d;"><div style="height:100%;width:'+_shP+'%;background:linear-gradient(90deg,#1976d2,#4fc3f7);"></div></div>'
+'<div style="display:flex;justify-content:space-between;font-size:9.5px;color:#8ec5eb;margin-top:2px;"><span>船体 HP：'+st.ship.hp+' / '+st.ship.maxHp+'（归0沉没）</span><span>'+(st.specialShells>0?('🧨 特装魔导炮弹 ×'+st.specialShells):'常规实心炮弹')+'</span></div></div>';
}else if(st.zone==='underwater'){
_seaBar='<div class="eld-bt-sea" style="border-color:#2c8a9e;border-left-color:#5ce1e6;color:#a8f0fa;">🌊 <b>水下独立战区</b>：海族/神器 0惩罚(水法+15%) ｜ 避水道具 闪-10%·伤-15%·弓火爆-40% ｜ 无避水 命中-25%·闪-25%·伤-30%·每回合末溺水-8%HP</div>';
}
var _tmBar=st.terrainMod?('<div class="eld-bt-tmod">🌐 <b>地域天象：</b>'+esc(st.terrainMod.lbl)+'</div>'):'';
var _znProbe=String((st.zone||'')+' '+(st.env||'')+' '+((st.terrainMod&&st.terrainMod.lbl)||''));
var _znCls=(st.zone==='sea'||st.zone==='underwater')?' zn-sea':/炼狱|炽渊|赤狱|熔岩|火山|灰烬|血狱|黑曜星门/.test(_znProbe)?' zn-inferno':/霜|雪|冰|极北|寒|凛冬|冻原/.test(_znProbe)?' zn-frost':/星陨|悬庭|苍穹|云海|浮空|天穹|大圣堂|圣殿|神殿/.test(_znProbe)?' zn-sky':/永夜|魔境|绯月|血月|幽暗|地渊|墓|骸骨|冥|紫雾/.test(_znProbe)?' zn-night':/赤沙|荒漠|绿洲|沙海|沙峡|太阳王陵/.test(_znProbe)?' zn-desert':/海|港|礁|潮|舰|水下|湾|运河/.test(_znProbe)?' zn-sea':'';
function _lgCls(line){var s=String(line||'');if(/📈|熟练\+|熟练度|极意/.test(s))return ' lg-prof';if(/🛡️|⚡.*弹反|架盾|护盾|抵消|挡刀|昆恩/.test(s))return ' lg-def';if(/💚|✨.*恢复|治愈|圣愈|回血|燕子|不死之心/.test(s))return ' lg-heal';if(/☠️|🧊|🩸|灼伤|中毒|流血|冰封|⚠️|蓄力|溺水|☣️/.test(s))return ' lg-debuff';if(/⚔️|💥|🔥|🐉|造成|击杀|暴击|连携|共鸣|伊格尼|阿尔德|亚登|亚克席/.test(s))return ' lg-atk';return '';}
var _yrBan=(st.yrdenT>0)?('<div class="eld-bt-yrden-ban">🟣 亚登法阵生效（余 '+st.yrdenT+'T）· 敌迟缓(-15%伤/-25%闪) · 灵体/暗夜0闪易伤+25%</div>'):'';
el.innerHTML='<div class="eld-bt-wrap'+_znCls+'"><div class="eld-bt-head"><span class="eld-bt-title">⚔️ 艾尔德兰 · 战术交锋</span><div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;justify-content:flex-end;">'+mBadge+'<span class="eld-bt-env">'+esc(st.env)+'</span><span class="eld-bt-mini-btn" data-act="toggle-int" title="同伴即将归零或残血遇致命重击时暂停弹出【危急截击】挡刀按钮（每回合最多1次）" style="opacity:'+(isBtIntOn()?'1':'.48')+';">'+(isBtIntOn()?'🚨截击':'⚪免截')+'</span><span class="eld-bt-mini-btn" data-act="toggle-fx" title="切换受击飘字与微震特效" style="opacity:'+(isBtFxOn()?'1':'.48')+';">'+(isBtFxOn()?'✨特效':'⚪静默')+'</span><span class="eld-bt-mini-btn" data-act="reset" title="重置战斗">↺</span></div></div>'+_tmBar+_seaBar+lgH+awayH+'<div class="eld-bt-arena"><div class="eld-bt-col"><div class="eld-bt-col-hdr">我方战线</div>'+alH+'</div><div class="eld-bt-vs-col"><div class="eld-bt-vs-line"></div><div class="eld-bt-vs-badge"><span>VS</span></div><div class="eld-bt-rnd">R'+st.round+'</div></div><div class="eld-bt-col"><div class="eld-bt-col-hdr en-hdr">敌方战线</div>'+_yrBan+(enH||(st.enemyLegion?'':'<div class="eld-bt-empty-box">⚠️ 暂未解析到敌方单位<br><button type="button" class="eld-bt-mini-btn" data-act="reload-raw" style="margin-top:5px;border-color:#d4af37;color:#ffe699;">↻ 重新读取本楼敌方</button></div>'))+'</div></div><div class="eld-bt-log">'+st.logs.slice(-8).map(function(l){return '<div class="eld-lg-ln'+_lgCls(l)+'">'+esc(l)+'</div>';}).join('')+'</div>'+btH+'</div>';
var lb=el.querySelector('.eld-bt-log');if(lb)lb.scrollTop=lb.scrollHeight;
try{
  var _curSnap={},_allU=(st.allies||[]).concat(st.enemies||[]);
  _allU.forEach(function(u){_curSnap[u.id]={hp:u.hp||0,sh:u.shield||0,nm:u.name||''};});
  if(_eldBtPrevSnap&&isBtFxOn()){
    var _newLines=(st.logs||[]).slice(_eldBtPrevLogLen);
    _allU.forEach(function(u){
      var prev=_eldBtPrevSnap[u.id];if(!prev)return;
      var dhp=(u.hp||0)-prev.hp,dsh=(u.shield||0)-prev.sh;
      var cardEl=el.querySelector('.eld-bt-unit[data-id="'+String(u.id).replace(/"/g,'\\"')+'"]');
      if(!cardEl)return;
      var _un='['+u.name+']';
      var _hitLines=_newLines.filter(function(ln){
        return ln.indexOf('命中 '+_un)!==-1||ln.indexOf('击中 '+_un)!==-1||ln.indexOf('追击 '+_un)!==-1||ln.indexOf('波及 '+_un)!==-1||ln.indexOf('对 '+_un)!==-1;
      });
      var _hitTxt=_hitLines.join('\n');
      var hasCrit=_hitTxt.indexOf('暴击')!==-1;
      var tdM=_hitTxt.match(/裂界真伤\+(\d+)/);
      var hasTd=!!(tdM&&dhp<0);
      var _evLine=_newLines.find(function(ln){
        return ln.indexOf(_un)!==-1&&(/弹反成功|闪避了|侧身闪避|灵巧闪避/.test(ln)||(ln.indexOf('命中')===-1&&ln.indexOf('击中')===-1&&/闪避/.test(ln)));
      })||'';
      var spawnPop=function(txt,cls){
        var sp=doc.createElement('span');sp.className='eld-bt-fx-pop '+cls;sp.textContent=txt;
        cardEl.appendChild(sp);setTimeout(function(){if(sp.parentNode)sp.parentNode.removeChild(sp);},1000);
      };
      if(dhp<0){
        spawnPop((hasCrit?'💥暴击 ':'')+dhp,hasCrit?'fx-crit':'fx-dmg');
        if(hasTd)spawnPop('⚡真伤+'+tdM[1],'fx-true');
        if(hasCrit||hasTd||(-dhp)>=(u.maxHp||100)*0.18){
          cardEl.classList.add('fx-shake');
          setTimeout(function(){cardEl.classList.remove('fx-shake');},260);
        }
      }else if(dhp>0){
        spawnPop('💚+'+dhp,'fx-heal');
      }else if(dsh>0){
        spawnPop('🛡️+'+dsh,'fx-sh');
      }else if(dsh<0){
        spawnPop('🛡️'+dsh,'fx-sh');
      }else if(_evLine){
        spawnPop(_evLine.indexOf('弹反')!==-1?'⚡弹反!':'💨闪避!','fx-ev');
      }
    });
  }
  _eldBtPrevSnap=_curSnap;
  _eldBtPrevLogLen=(st.logs||[]).length;
}catch(e){}
if(Math.abs(_curBtSc-1)>0.005)_btReqResize();
}
el.onclick=function(ev){
var _rt=(ev.target&&ev.target.nodeType===3)?ev.target.parentElement:ev.target;var te=_rt&&_rt.closest?_rt.closest('[data-act]'):null;if(!te)return;var act=te.getAttribute('data-act');
if(act==='reload-raw'){tryReloadRawBattle();return;}
if(act==='toggle-fx'){try{_btLsSet('eld_bt_fx',isBtFxOn()?'0':'1');}catch(e){}render();return;}
if(act==='toggle-int'){try{_btLsSet('eld_bt_int',isBtIntOn()?'0':'1');}catch(e){}render();return;}
if(act==='reset'){var _hadProf=!!(st&&((st.profBase&&Object.keys(st.profBase).length)||(st.profGains&&Object.keys(st.profGains).length)));rollbackBattleProf(st);try{_btLsDel(key);}catch(e){}st=initSt(mesId,parseBattle(raw),raw);if(_hadProf)st.logs.push('↺ 已重置本场战斗，并精确回滚本战累计的技能熟练度。');save();render();return;}
if(act==='toggle-replay'){st.includeReplay=(st.includeReplay===false);commit();return;}
if(act==='fill-only'||act==='fill-send'){if(!fillBox(mkReport(st),act==='fill-send'))alert('未找到酒馆输入框，请手动复制战果。');return;}
if(act==='inferno-descent'){
var pNameD=(st.allies&&st.allies[0]&&st.allies[0].name)||'旅者';
var pSpD=(st.allies&&st.allies[0]&&Array.isArray(st.allies[0].spirits)&&st.allies[0].spirits.length)?st.allies[0].spirits.map(function(x){return x.name||x;}).join('、'):'无';
var desTxt=mkReport(st)+'\n\n【🔥 死亡坠狱 · 魂归炽渊炼狱】'+pNameD+' 在死斗中生命归零，选择不读档——残魂被地核赤渊的位面引力拖入里世界【炽渊炼狱 · 暗砂渡口（魂灯镇）】！\n- 规则确认（2A+4A）：随身装备与随身物品随魂带入，状态栏挂载【残魂虚弱】（直到破界还阳或在灰烬熔炉重塑狱裔之躯后解除）；表界活体同伴留守原处等待/寻救，唯独缔结【终生真契】的灵体（'+pSpD+'）随灵魂一同坠入炼狱！\n- 请顺势描写残魂坠落墨黑灰河岸、在暗绯与惨白引魂提灯雾中苏醒并遇见灰河摆渡少女【烬灯】或往生账房大执事【冥织】的开篇，并将 /所在地 更新为「炽渊炼狱·暗砂渡口」、/生命 设为 30% 残魂态、/状态 加入「残魂虚弱」。';
if(!fillBox(desTxt,true))alert('未找到酒馆输入框，请手动复制坠狱指令。');
else{st.logs.push('🔥 【残魂坠狱指令已发送】魂归炽渊炼狱 · 暗砂渡口！');commit();}
return;
}
if(st.ended)return;
if(act==='do-intercept'||act==='skip-intercept'){
  var pi=st.pendingIntercept;if(!pi)return;
  st.pendingIntercept=null;st.interceptRoundUsed=st.round;
  var rId=(act==='do-intercept')?te.getAttribute('data-id'):'';
  var eRes2=enTurn(st,st.logs,pi.enIdx,{enIdx:pi.enIdx,rescId:rId,snap:pi.snap,origTgId:pi.tgId});
  if(eRes2!=='paused')finishAfterEnemies();
  commit();return;
}
if(st.pendingIntercept)return;
if(act==='pick-cover'){
  ev.stopPropagation();
  var pcA=getCurActor(),cid=te.getAttribute('data-id');
  if(pcA&&cid&&cid!==pcA.id){pcA.coverPickId=cid;commit();}
  return;
}
if(act==='cover-ally'){
  var cvA=getCurActor(),cvT=getCoverTgt(cvA);
  if(!cvA||!cvT||cvA.frozen)return;
  cvA.coverTargetId=cvT.id;cvA.defending=true;cvA.acted=true;cvA.turnDone=true;cvA.parryStreak=0;
  var _cvSh=hasIntactShield(cvA);
  cvA.guardStance=_cvSh?'shield_guard':'';cvA.coverMit=!_cvSh;
  var _cvMp=Math.max(2,Math.round(cvA.maxMp*0.05));cvA.mp=Math.min(cvA.maxMp,cvA.mp+_cvMp);
  st.logs.push('🛡️ 【主动护佑】['+cvA.name+'] 抢步横挡在 ['+cvT.name+'] 身前，本回合将 100% 拦截指向其的单体攻势（AOE分摊70%·'+(_cvSh?'持盾格挡':'架势减伤40%')+'·回 +'+_cvMp+' MP）！');
  maybeFinishRound();commit();return;
}
if(act==='lock'){var f=st.enemies.find(function(e){return e.id===te.getAttribute('data-id')&&e.status==='alive'&&e.hp>0;});if(f){st.lockId=f.id;commit();}return;}
if(act==='lock-legion'){if(st.enemyLegion&&st.enemyLegion.count>0){st.lockId='enemy_legion';commit();}return;}
if(act==='toggle-ally'){ev.stopPropagation();var a=st.allies.find(function(x){return x.id===te.getAttribute('data-id');});if(a&&a.injuredLock){st.logs.push('🩹 ['+a.name+'] 仍处于重伤休养期（至 '+a.injuredUntil+'，剩 '+a.injuredDaysLeft+' 天），无法出战！');commit();return;}if(a&&a.hp>0){a.active=!a.active;if(!a.active){a.manual=false;cleanMounts(st);}if(st.allies[0].turnDone&&!st.allies.some(function(x){return x.active&&x.manual&&!x.turnDone&&x.hp>0;}))maybeFinishRound();commit();}return;}
if(act==='toggle-manual'){ev.stopPropagation();var ma=st.allies.find(function(x){return x.id===te.getAttribute('data-id');});if(ma&&ma.hp>0&&ma.active){ma.manual=!ma.manual;if(ma.manual&&!ma.turnDone)st.ctrlId=ma.id;else if(st.allies[0].turnDone&&!st.allies.some(function(x){return x.active&&x.manual&&!x.turnDone&&x.hp>0;}))maybeFinishRound();commit();}return;}
if(act==='sel-ally'){var sa=st.allies.find(function(x){return x.id===te.getAttribute('data-id');});if(sa&&sa.manual&&sa.active&&!sa.turnDone&&sa.hp>0){st.ctrlId=sa.id;commit();}return;}
if(act==='toggle-dragon'){ev.stopPropagation();var d=st.allies.find(function(x){return x.id===te.getAttribute('data-id');});if(d&&d.hp>0&&isDragon(d.race)){d.dragonForm=!d.dragonForm;if(!d.dragonForm&&st.mounts&&st.mounts[d.id]&&st.mounts[d.id].length){var dRids=st.mounts[d.id].map(function(rid){var ru=st.allies.find(function(x){return x.id===rid;});return ru?ru.name:'';}).filter(Boolean);delete st.mounts[d.id];cleanMounts(st);st.logs.push('⬇️ ['+d.name+'] 恢复人形，背上 ['+dRids.join('、')+'] 顺势跃下解除骑乘态。');}else if(d.dragonForm){var rmMid=getRiderMountId(st,d.id);if(rmMid){st.mounts[rmMid]=st.mounts[rmMid].filter(function(x){return x!==d.id;});cleanMounts(st);}}st.logs.push(d.dragonForm?'🐉 ['+d.name+'] 解放真龙血脉进入龙化形态（龙鳞 '+Math.round(dragonScaleMit(d.lv)*100)+'% · 龙爪 ×'+dragonClawMult(d.lv)+' · 切换巨龙技能组｜同乘20人）！':'👤 ['+d.name+'] 收敛龙征恢复人形（恢复人形装备与六职技能）。');commit();}return;}
if(act==='cycle-pot-target'){var lv=st.allies.filter(function(x){return x.hp>0;});if(lv.length>1){st.potionTargetId=lv[(lv.findIndex(function(x){return x.id===st.potionTargetId;})+1)%lv.length].id;commit();}return;}
if(act==='toggle-holdback'){if(st.mode==='lethal'){st.holdBack=!st.holdBack;st.logs.push(st.holdBack?'🪢 已开启【留手活捉】：主动伤害收力至 35%，非奥义/大魔法与持续伤害强制锁 1 HP 制服！':'⚔️ 已关闭【留手活捉】，恢复全力死斗。');commit();}return;}
if(act==='overwhelm-cap'){var owA=getCurActor();if(st.mode!=='lethal'||!owA||owA.frozen||(st.round===1&&st.initPhase==='surprised'))return;var ow=st.enemies.find(function(e){return e.id===te.getAttribute('data-id')&&e.status==='alive'&&e.hp>0;});if(ow&&st.allies[0].lv-ow.lv>=15&&(ow.hp/ow.maxHp<0.35||ow.stun||ow.frozen)){owA.acted=true;owA.turnDone=true;ow.hp=Math.max(1,ow.hp);ow.status='captured';st.logs.push('🪢 【等级威压生擒】['+owA.name+'] 以绝对阶位压制顺势卸刃擒拿，将 ['+ow.name+'] 活捉制服！');maybeFinishRound();commit();}return;}
if(act==='capture'){var capA=getCurActor();if(st.mode!=='lethal'||!capA||capA.frozen||(st.round===1&&st.initPhase==='surprised'))return;var ct=st.enemies.find(function(e){return e.id===te.getAttribute('data-id')&&e.status==='alive'&&e.hp>0;});if(ct&&ct.hp/ct.maxHp<=0.15){capA.acted=true;capA.turnDone=true;ct.status='captured';st.logs.push('⛓️ ['+capA.name+'] 趁 ['+ct.name+'] 重伤脱力，成功将其制服锁住！');maybeFinishRound();commit();}return;}
if(act==='escape'){var mx=st.enemies.reduce(function(m,e){return e.status==='alive'?Math.max(m,e.lv):m;},1);if(mx-st.allies[0].lv>=10){st.logs.push('🚫 敌方存在【绝对次元壁】压制，无法强行脱离！');enTurn(st,st.logs);if(!chkEnd(st)){endRound(st,st.logs);flushReplay(st);st.round++;st.allies.forEach(function(x){x.turnDone=false;});if(st.ship)st.ship.firedThisRound=false;st.ctrlId='player_main';chkEnd(st);}commit();return;}st.ended=true;st.outcome='escape';_btPersistStolenOnEscape(st);var _esC=_btFmtWallet(st.stolenLoot);st.logs.push('🏃 我方寻机掩护撤离，成功脱离战场！'+(_esC?('（带走战中窃获：+'+_esC+'）'):''));flushReplay(st);commit();return;}
if(act==='equip-now'){
var eqA=getCurActor(),eqParts=[];
if(eqA.wUnworn){eqA.wUnworn=false;eqParts.push('拔出兵器 '+eqA.weapon.replace(/[（(][^）)]*[）)]/g,''));}
if(eqA.aUnworn&&!eqA.aIsHeavy){eqA.aUnworn=false;eqParts.push('迅速披上轻防具');}
eqA.acted=true;eqA.turnDone=true;
st.logs.push('⚔️ ['+eqA.name+'] 耗费一回合完成战备：'+(eqParts.join('、')||'整备完毕')+'！');
maybeFinishRound();commit();return;
}
if(act==='toggle-puppet'){var tpA=getCurActor();if(tpA&&tpA.isPuppeteer&&!tpA.puppetCd&&st.round===1&&!tpA.acted){tpA.puppetMode=(tpA.puppetMode==='puppet'?'body':'puppet');st.logs.push(tpA.puppetMode==='puppet'?'🎭 ['+tpA.name+'] 切回【傀儡出战态】（继承职业技｜伤×0.5｜禁行囊）。':'🧍 ['+tpA.name+'] 切换为【真身迎战态】（可用行囊｜禁用全部职业主动技）。');commit();}return;}
if(act==='toggle-blood'){var tbA=getCurActor();if(hasFeat(tbA,'血祭燃魂')){tbA.bloodOn=!tbA.bloodOn;commit();}return;}
if(act==='toggle-meta'){var tmA=getCurActor();if(hasFeat(tmA,'奥术超魔')){tmA.metaOn=!tmA.metaOn;commit();}return;}
if(act==='spirit-combo'){
var scA=getCurActor(),sid=te.getAttribute('data-sid')||'';
var spObj=(scA&&Array.isArray(scA.spirits))?scA.spirits.find(function(x){return x.id===sid;}):null;
var spec=spObj?getSpiritComboSpec(scA,spObj):null;
if(!scA||!spObj||!spec||spObj.used||scA.spiritComboCd>0||scA.frozen||scA.mp<spec.mp||st.mode==='endure')return;
fixLock(st);var ste=st.enemies.find(function(e){return e.id===st.lockId&&e.status==='alive'&&e.hp>0;})||st.enemies.find(function(e){return e.status==='alive'&&e.hp>0;});
var hasLegTgt=!ste&&st.enemyLegion&&st.enemyLegion.count>0;
if(!ste&&!hasLegTgt)return;
scA.mp-=spec.mp;spObj.used=true;scA.spiritComboCd=2;scA.acted=true;scA.turnDone=true;
var fakeSpSk={name:spec.name,type:(spec.kind==='angel'?'圣技':'咒术'),mp:spec.mp,mult:spec.mult,isAoe:false,isHighCrit:(spec.kind==='demon'),isOverload:(spec.tier>=80)};
var dealtAc=0,tgtNm='',koTag='';
if(ste){
var rawSD=calcDmg(st,scA,ste,fakeSpSk,1);
if(spec.kind==='angel'&&spec.vsDark>0&&(isDark(ste.race,ste.name)||ste.posDemon||(ste.spiritAura&&ste.spiritAura.demN>0)||/灵体恶魔/.test(ste.race||'')))rawSD=Math.round(rawSD*(1+spec.vsDark));
if(spec.kind==='demon'){
if(spec.pen>0)rawSD=Math.round(rawSD*(1+spec.pen*0.5));
if(spec.execBonus>0&&ste.hp<=ste.maxHp*0.40)rawSD=Math.round(rawSD*(1+spec.execBonus));
}
if(st.mode==='lethal'&&ste.lv-scA.lv>=10)rawSD=1;
var sRes=hitUnit(ste,rawSD,spec.kind==='angel',scA,st,st.logs,{sk:fakeSpSk});
dealtAc=sRes.ac;tgtNm=ste.name;koTag=(ste.status==='captured'?'（留手制服！）':ste.hp===0?'（击溃！）':'！');
}else{
var legRaw=calcDmg(st,scA,{lv:st.enemyLegion.lv,armor:'【凡铁】',race:'杂兵',name:st.enemyLegion.name},fakeSpSk,1.15);
var legK=hitLeg(st.enemyLegion,legRaw);
dealtAc=legRaw;tgtNm=st.enemyLegion.name+'（溃'+legK+'人）';koTag=(st.enemyLegion.count<=0?'（全歼！）':'！');
}
var effNotes=[];
if(spec.kind==='angel'){
var addSh=Math.max(12,Math.round(scA.maxHp*spec.shieldPct));
if(spec.aoeHeal){
st.allies.forEach(function(ax){if(ax.active&&ax.hp>0){var ah=Math.max(10,Math.round(ax.maxHp*spec.healPct));ax.hp=Math.min(ax.maxHp,ax.hp+ah);ax.shield=(ax.shield||0)+addSh;ax.poison=false;ax.bleed=false;ax.burnT=0;ax.frostT=0;ax.slowed=false;}});
effNotes.push('全队圣愈+'+Math.round(spec.healPct*100)+'%HP+绝对圣盾'+addSh+'+全驱散');
}else{
scA.shield=(scA.shield||0)+addSh;effNotes.push('圣盾+'+addSh);
if(spec.healPct>0){var h1=Math.max(10,Math.round(scA.maxHp*spec.healPct));scA.hp=Math.min(scA.maxHp,scA.hp+h1);effNotes.push('圣愈+'+h1+'HP');}
if(spec.cleanseOne){if(scA.poison){scA.poison=false;effNotes.push('清毒');}else if(scA.bleed){scA.bleed=false;effNotes.push('止血');}}
}
st.logs.push('⚙️✨ 【天使合体技·'+spec.tier+'档｜'+spec.name+'】['+spObj.name+'] 瞬现圣银光翼与 ['+scA.name+'] 同步爆发，重创 ['+tgtNm+'] '+dealtAc+' 伤害（'+effNotes.join('·')+'｜灵核进入1T冷却）'+koTag);
}else{
var drH=dealtAc>0&&!(scA.noRegen||scA.noRegenT>0)?Math.max(1,Math.round(dealtAc*spec.drain)):0;
if(drH>0){scA.hp=Math.min(scA.maxHp,scA.hp+drH);effNotes.push('噬血+'+drH+'HP');}
var selfC=Math.max(1,Math.round(scA.hp*spec.selfHpPct));
scA.hp=Math.max(1,scA.hp-selfC);effNotes.push('反噬自损-'+selfC+'HP');
if(spec.vulnPct>0){scA.spiritVulnT=2;scA.spiritVulnPct=spec.vulnPct;effNotes.push('下回合易伤+'+Math.round(spec.vulnPct*100)+'%');}
st.logs.push('😈🔥 【恶魔合体技·'+spec.tier+'档｜'+spec.name+'】['+spObj.name+'] 现形缠刃与 ['+scA.name+'] 疯狂撕裂 ['+tgtNm+'] '+dealtAc+' 伤害（'+effNotes.join('·')+'｜灵核进入1T冷却）'+koTag);
}
chkEnd(st);if(!st.outcome)maybeFinishRound();commit();return;
}
if(act==='inf-manifest'){
var imA=getCurActor();
if(!imA||imA.frozen||!isObsidianInfernal(imA.race,imA.job)||imA.infernoFormUsed||imA.mp<15)return;
imA.mp-=15;imA.infernoFormUsed=true;imA.infernoFormT=3;imA.stun=false;imA.slowed=false;
st.logs.push('🔥 【赤曜真魔解放】['+imA.name+'] 黑曜魔角与魔尾爆燃太古赤金真火！3 回合内全伤 +28%、噬魂吸血翻倍至 16%、暴击 +12% 且免疫常规控制！');
commit();return;
}

if(act==='dk-manifest'){
var dkA=getCurActor(),dkBj=baseJob(dkA.job||'');
var _isDcB=(dkBj==='龙之子'||dkBj==='圣·龙之子');
if(!dkA||dkA.frozen||(!_isDcB&&dkBj!=='龙骑士'&&dkBj!=='圣·龙骑士')||dkA.dkFormUsed||dkA.mp<15)return;
if(!_isDcB){var dkMt2=getMountInfo(st,dkA),dkOnD2=!!(dkMt2.mounted&&dkMt2.mountUnit&&(isDragon(dkMt2.mountUnit.race)||isWyvern(dkMt2.mountUnit.race)));
if(dkOnD2){st.logs.push('⚠️ ['+dkA.name+'] 当前正骑乘巨龙/亚龙，【龙血局部显化】仅限离龙步战时启用！');commit();return;}}
dkA.mp-=15;dkA.dkFormUsed=true;dkA.dkFormT=2;
var dkSh=Math.max(12,Math.round(dkA.maxHp*0.15));dkA.shield=(dkA.shield||0)+dkSh;
var dkEx='';
if(isHoly(dkA.job)){
if(dkA.poison){dkA.poison=false;dkEx='并净化【中毒】';}
else if(dkA.bleed){dkA.bleed=false;dkEx='并净化【流血】';}
else if(dkA.frostT>0){dkA.frostT=0;dkEx='并驱散【寒霜】';}
else if(dkA.slowed){dkA.slowed=false;dkEx='并解除【迟缓】';}
else{dkEx='并借圣焰光翼照破四周暗影';}
}
if(_isDcB){st.logs.push((isHoly(dkA.job)?'🌟🛡️ 【圣龙战盔解放】':'🛡️🐉 【龙鳞战盔解放】')+'['+dkA.name+'] 体表贴肤龙鳞瞬覆全身并合拢龙角全覆面战盔（耗15MP·2回合）：获 '+dkSh+' 点龙鳞护盾、+10% 穿甲且全攻击强制附带本命龙脉元素'+(dkEx?'，'+dkEx:'')+'！');}else{st.logs.push((isHoly(dkA.job)?'🌟🐉 【圣焰龙血显化】':'🐉 【龙血局部显化】')+'['+dkA.name+'] 调动契约真龙本源，臂铠与背后凝结半透明龙鳞光翼（耗15MP·2回合）：获 '+dkSh+' 点龙鳞护盾、+10% 穿甲且室内无视长柄限制'+(dkEx?'，'+dkEx:'')+'！');}
commit();return;
}
if(act==='skip-frozen'){var fA=getCurActor();if(fA&&fA.frozen){fA.frozen=false;fA.freezeCd=2;fA.acted=true;fA.turnDone=true;st.logs.push('🧊 ['+fA.name+'] 陷入【冰封冻僵】，硬挨一回合后霜壳碎裂解冻！');maybeFinishRound();commit();}return;}

if(act==='toggle-ship-shell'){if(st.ship&&st.specialShells>0){st.ship.useSpecial=!st.ship.useSpecial;commit();}return;}
if(act==='ship-salvo-focus'||act==='ship-salvo-spread'){
var cmdA=getCurActor();
if(!st.ship||st.ship.hp<=0||st.ship.effCannons<=0||st.ship.firedThisRound||!cmdA||cmdA.frozen||(st.round===1&&st.initPhase==='surprised'))return;
cmdA.acted=true;cmdA.turnDone=true;st.ship.firedThisRound=true;
var nCan=st.ship.effCannons,baseC=cannonBaseDmg(st.ship.cannonTier),spM=1,gunM=(st.ship.hasGunner?1.15:1)*(st.ship.starSailCore?1.30:1),gunCrit=(st.ship.hasGunner&&Math.random()<0.15);
if(st.ship.useSpecial&&st.specialShells>0){st.specialShells--;st.usedPotions.push('重型魔导舰炮弹');spM=1.45;st.ship.useSpecial=false;}
var holdM=(st.mode==='lethal'&&st.holdBack)?0.35:1;
var totCanDmg=Math.round(nCan*baseC*spM*gunM*(gunCrit?1.5:1)*holdM);
var _gunTag=(st.ship.hasGunner?(gunCrit?'·炮长暴击×1.5':'·首席炮长+15%'):'');
fixLock(st);
if(act==='ship-salvo-focus'){
var ctE=st.enemies.find(function(e){return e.id===st.lockId&&e.status==='alive'&&e.hp>0;})||st.enemies.find(function(e){return e.status==='alive'&&e.hp>0;});
if(ctE){
var _cDmgF=(st.mode==='lethal'&&ctE.lv-cmdA.lv>=10)?1:Math.max(1,Math.round(totCanDmg*(1-effAMit(ctE)*0.5)));
var rrC=hitUnit(ctE,_cDmgF,true,cmdA,st,st.logs,{sk:{name:'舰炮齐射',type:'武器',mp:0}});
st.logs.push('💣🔥 ['+cmdA.name+'] 消耗本回合行动下令【'+nCan+'门'+st.ship.cannonTier+'火炮·全炮集火】'+(spM>1?'（装填特装魔导弹+45%'+_gunTag+'）':(_gunTag?'（'+_gunTag.slice(1)+'）':''))+'轰击 ['+ctE.name+']，造成 '+rrC.ac+' 穿甲重创'+(ctE.hp===0?'（击杀！）':ctE.status==='captured'?'（留手制服！）':'！'));
}else if(st.enemyLegion&&st.enemyLegion.count>0){
var kl=hitLeg(st.enemyLegion,(st.mode==='lethal'&&st.enemyLegion.lv-cmdA.lv>=10)?1:Math.round(totCanDmg*1.2));
st.logs.push('💣🔥 ['+cmdA.name+'] 下令全炮齐发轰击敌方军势 ['+st.enemyLegion.name+']，击溃 '+kl+' 人！');
}
}else{
var alvE=st.enemies.filter(function(e){return e.status==='alive'&&e.hp>0;});
var perD=alvE.length?Math.round((totCanDmg*1.15)/alvE.length):totCanDmg;
var hits=[];
alvE.forEach(function(e){var _cDmgS=(st.mode==='lethal'&&e.lv-cmdA.lv>=10)?1:Math.max(1,Math.round(perD*(1-effAMit(e)*0.5)));var rS=hitUnit(e,_cDmgS,true,cmdA,st,st.logs,{sk:{name:'舰炮散射',type:'武器',mp:0},isAoe:true});hits.push(e.name+'-'+rS.ac);});
if(st.enemyLegion&&st.enemyLegion.count>0){var kl2=hitLeg(st.enemyLegion,(st.mode==='lethal'&&st.enemyLegion.lv-cmdA.lv>=10)?1:Math.round(totCanDmg*1.4));hits.push('军势溃'+kl2+'人');}
st.logs.push('💣💥 ['+cmdA.name+'] 消耗本回合行动下令【'+nCan+'门'+st.ship.cannonTier+'火炮·分散齐射】'+(spM>1?'（特装魔导弹+45%'+_gunTag+'）':(_gunTag?'（'+_gunTag.slice(1)+'）':''))+'压制全场：'+hits.join('、')+'！');
}
maybeFinishRound();commit();return;
}
if(act==='abandon-ship'){
if(!st.shipSunkPending)return;
st.shipSunkPending=false;st.zone='underwater';st.env=st.env+' · 沉船水下血战';
var lost=[];
st.allies.forEach(function(a,idx){if(idx>0&&a.active&&a.hp>0&&hasWaterGear(a,st)===0){a.active=false;a.status='away';lost.push(a.name);}});
st.mounts={};st.logs.push('🌊 【弃船入海】['+st.allies[0].name+'] 凭借海洋血脉/避水道具跃入深海，无缝转入【水下血战】！'+(lost.length?(' 未持避水道具的陆地队员失散退场：'+lost.join('、')+'。'):''));
endRound(st,st.logs);flushReplay(st);st.round++;st.allies.forEach(function(a){a.turnDone=false;});st.ctrlId='player_main';chkEnd(st);commit();return;
}
if(act==='ship-gameover'){
st.shipSunkPending=false;st.ended=true;st.outcome='ship_sunk';
st.logs.push('⚓💀 船体彻底沉没，全员随船覆灭。');commit();return;
}

if(act==='toggle-witcher-blade'){
var wbA=getCurActor();if(!wbA||!isWitcher(wbA)||wbA.dragonForm)return;
wbA.witcherBlade=(wbA.witcherBlade==='silver'?'steel':'silver');
if(!wbA.witcherStats)wbA.witcherStats={swaps:0,signs:0,undying:0};wbA.witcherStats.swaps++;
st.logs.push(wbA.witcherBlade==='silver'?'🥈 【双剑切刃 · 0回合】['+wbA.name+'] 反手拔出【猎魔银剑】（克魔物/暗夜/亡灵/龙 +35% + 银毒抑愈）！':'⚔️ 【双剑切刃 · 0回合】['+wbA.name+'] 归鞘换拔【猎魔钢剑】（克凡人/普通野兽 +18% · 暴击 +8%）！');
commit();return;
}
if(act==='witcher-sign'){
var wsA=getCurActor(),sId=te.getAttribute('data-sign')||'';
if(!wsA||!isWitcher(wsA)||wsA.frozen||wsA.dragonForm)return;
var _noAtkS=(st.mode==='endure'||(st.mode==='lethal'&&st.round===1&&st.initPhase==='surprised'));
if(_noAtkS&&sId!=='quen')return;
if(!castWitcherSign(st,wsA,sId,st.logs))return;
chkEnd(st);if(!st.outcome)maybeFinishRound();commit();return;
}
if(act==='defend'){
var dfA=getCurActor();
dfA.defending=true;dfA.acted=true;dfA.turnDone=true;dfA.parryStreak=0;
var _isShG=hasIntactShield(dfA);
dfA.guardStance=_isShG?'shield_guard':'';
var recMp=Math.max(2,Math.round(dfA.maxMp*0.05));
dfA.mp=Math.min(dfA.maxMp,dfA.mp+recMp);
var _wDefNote='';
if(isWitcher(dfA)){dfA.stamina=Math.min(dfA.maxStamina||100,(dfA.stamina!=null?dfA.stamina:100)+25);_wDefNote='、回 +25⚡活力';}
st.logs.push(_isShG?('🛡️ ['+dfA.name+'] 举起【'+dfA.shShape+'】进入【持盾防御】（完挡常规物伤·盾池'+dfA.shPool+'/'+dfA.shPoolMax+'·调息回 +'+recMp+' MP'+_wDefNote+'）！'):('🛡️ ['+dfA.name+'] 沉身稳住【架势防御】：本回合受击减伤 50%，并调息回复 '+recMp+' MP'+_wDefNote+'！'));
maybeFinishRound();commit();return;
}
if(act==='parry'){
var prA=getCurActor();if(!prA||!hasIntactShield(prA)||prA.frozen)return;
prA.guardStance='shield_parry';prA.defending=false;prA.acted=true;prA.turnDone=true;
st.logs.push('⚡🛡️ ['+prA.name+'] 横举【'+prA.shShape+'】进入【持盾弹反】架势（静待近战物理攻击·成功0伤反震并致失衡·失败承受易伤）！');
maybeFinishRound();commit();return;
}

if(act==='pick-rider'){
var prId=te.getAttribute('data-rid');
if(!st.mountPick||typeof st.mountPick!=='object')st.mountPick={};
st.mountPick[prId]=!st.mountPick[prId];
commit();return;
}
if(act==='mount-sel'||act==='mount-all'||act==='mount-up'){
var tgtM=st.allies.find(function(x){return x.id===te.getAttribute('data-id');});
var bmM=canBeMounted(st,tgtM);if(!bmM.ok)return;
var msM=cleanMounts(st),curR0=msM[tgtM.id]||[],rem0=bmM.cap-curR0.length;
if(rem0<=0)return;
var eligM=st.allies.filter(function(r){return !r.turnDone&&canUnitRideMount(st,r,tgtM).ok;});
var chosen=act==='mount-all'?eligM.slice(0,rem0):(act==='mount-up'?eligM.filter(function(r){return r.id==='player_main';}).slice(0,rem0):eligM.filter(function(r){return st.mountPick&&st.mountPick[r.id];}).slice(0,rem0));
if(!chosen.length)return;
if(!msM[tgtM.id])msM[tgtM.id]=[];
var bNames=[];
chosen.forEach(function(ru){
var oldMid=getRiderMountId(st,ru.id);
if(oldMid&&msM[oldMid])msM[oldMid]=msM[oldMid].filter(function(x){return x!==ru.id;});
msM[tgtM.id].push(ru.id);
ru.acted=true;ru.turnDone=true;
if(st.mountPick)delete st.mountPick[ru.id];
bNames.push(ru.name);
});
cleanMounts(st);
var mInf=getMountGroup(st,tgtM.id);
var allOthersDone=st.allies.every(function(a){return a.id===tgtM.id||!a.active||a.hp<=0||a.turnDone;});
st.logs.push(bmM.label+'！['+bNames.join('、')+'] 耗费本回合行动登上 ['+tgtM.name+']（'+mInf.riders.length+'/'+bmM.cap+'人｜免伤+'+Math.round(mInf.dmgRed*100)+'% · 闪避+'+Math.round(mInf.evade*100)+'% · 等量初始伤各自防具结算）'+(allOthersDone?'——本回合仅座骑 ['+tgtM.name+'] 可出手战斗！':'！'));
maybeFinishRound();commit();return;
}
if(act==='dismount'){
var pMid=getRiderMountId(st,'player_main');
if(pMid&&st.mounts[pMid]){
var oldMt=st.allies.find(function(x){return x.id===pMid;});
st.mounts[pMid]=st.mounts[pMid].filter(function(x){return x!=='player_main';});
cleanMounts(st);
st.logs.push('⬇️ ['+st.allies[0].name+'] 灵巧翻身跃下'+(oldMt?(' ['+oldMt.name+']'):'')+'，解除骑乘状态。');
commit();
}
return;
}
if(act==='dismount-one'){
var dMid=te.getAttribute('data-mid'),dRid=te.getAttribute('data-rid');
if(dMid&&dRid&&st.mounts&&st.mounts[dMid]){
var dMt=st.allies.find(function(x){return x.id===dMid;}),dRu=st.allies.find(function(x){return x.id===dRid;});
st.mounts[dMid]=st.mounts[dMid].filter(function(x){return x!==dRid;});
cleanMounts(st);
st.logs.push('⬇️ ['+(dRu?dRu.name:'骑手')+'] 翻身跃下 ['+(dMt?dMt.name:'坐骑')+']，解除骑乘状态。');
commit();
}
return;
}
if(act==='dismount-all'){
var daMid=te.getAttribute('data-mid');
if(daMid&&st.mounts&&st.mounts[daMid]&&st.mounts[daMid].length){
var daMt=st.allies.find(function(x){return x.id===daMid;});
var daNms=st.mounts[daMid].map(function(rid){var ru=st.allies.find(function(x){return x.id===rid;});return ru?ru.name:'';}).filter(Boolean);
delete st.mounts[daMid];cleanMounts(st);
st.logs.push('⬇️ ['+daNms.join('、')+'] 齐身跃下 ['+(daMt?daMt.name:'坐骑')+']，全员解除骑乘状态！');
commit();
}
return;
}
if(act==='mount-combo'){
var meC=st.allies[0],mInfC=getMountInfo(st,meC);
if(!mInfC.mounted||!mInfC.partner||st.mode==='endure'||(st.mode==='lethal'&&st.round===1&&st.initPhase==='surprised'))return;
var muC=mInfC.partner,realMt=mInfC.mountUnit||muC,cCost=mInfC.kind==='dragon'||mInfC.kind==='wyvern'?18:mInfC.kind==='centaur'?16:14;
if(meC.mp<cCost||muC.mp<cCost||meC.turnDone||muC.turnDone)return;
meC.mp-=cCost;muC.mp-=cCost;meC.acted=true;meC.turnDone=true;muC.acted=true;muC.turnDone=true;
var isDragC=(mInfC.kind==='dragon'||mInfC.kind==='wyvern'),isCenC=(mInfC.kind==='centaur');
var baseM=mInfC.kind==='dragon'?3.35:mInfC.kind==='wyvern'?3.0:isCenC?3.1:2.85;
var effM=baseM*(1+(mInfC.comboBoost||0));
var skNm=isDragC?'苍穹龙骑·天坠贯阵击':isCenC?'人马共驰·苍风裂穹突':'铁蹄贯阵合击';
var mcElem=isDragC?getDragonElem(realMt):(isCenC?'wind':'');
var fakeMC={name:skNm,type:'战技',mp:cCost*2,mult:effM,isAoe:isDragC,isBleed:isCenC,isCtrl:false,elem:mcElem};
fixLock(st);var mte=st.enemies.find(function(e){return e.id===st.lockId&&e.status==='alive'&&e.hp>0;});
var exC=['破甲50%'];
if(isCenC&&(muC.roleTag==='侣'||realMt.roleTag==='侣')){
var h1=Math.max(8,Math.round(meC.maxHp*0.08)),h2=Math.max(8,Math.round(muC.maxHp*0.08));
meC.hp=Math.min(meC.maxHp,meC.hp+h1);muC.hp=Math.min(muC.maxHp,muC.hp+h2);exC.push('🌹伴侣共驰双回8%血');
}
if(mInfC.mpRec>0){
var mp1=Math.max(4,Math.round(meC.maxMp*mInfC.mpRec)),mp2=Math.max(4,Math.round(muC.maxMp*mInfC.mpRec));
meC.mp=Math.min(meC.maxMp,meC.mp+mp1);muC.mp=Math.min(muC.maxMp,muC.mp+mp2);exC.push('王鞍回10%蓝');
}
if(mte){
var cd1=calcDmg(st,meC,mte,fakeMC,0.65),cd2=calcDmg(st,muC,mte,fakeMC,0.65),totMC=cd1+cd2;
if(st.mode==='lethal'&&st.round===1&&st.initPhase==='ambush'&&st.ambushStrikeReady){st.ambushStrikeReady=false;st.ambushTargetId=mte.id;exC.push('🗡️偷袭首击+20%');}
var mcReacLog='';
if(mcElem&&mte.elemAura&&mte.lv-Math.max(meC.lv,muC.lv)<10){
if(mte.elemAura==='ice'&&mcElem==='fire'){totMC=Math.round(totMC*(hasFeat(meC,'元素共鸣')?1.5:1.25));mte.elemAura='';mte.elemAuraT=0;exC.push('🔥龙炎融化爆发');}
else if(mte.elemAura==='water'&&mcElem==='thunder'){mte.elemAura='';mte.elemAuraT=0;exC.push('⚡龙雷感电连锁');var _shM=st.enemies.filter(function(o){return o.id!==mte.id&&o.status==='alive'&&o.hp>0;});_shM.forEach(function(o){hitUnit(o,Math.max(2,Math.round(totMC*0.35)),false,meC,st);});if(_shM.length)mcReacLog='⚡ 【感电连锁】龙雷电流波及 '+_shM.length+' 名其余目标！';}
else if(mcElem==='wind'&&mte.elemAura!=='wind'){var _spA=mte.elemAura;mte.elemAura='';mte.elemAuraT=0;exC.push('🌪️疾风扩散'+ELEM_ICONS[_spA]);var _swM=st.enemies.filter(function(o){return o.id!==mte.id&&o.status==='alive'&&o.hp>0;});_swM.forEach(function(o){o.elemAura=_spA;o.elemAuraT=1;hitUnit(o,Math.max(2,Math.round(totMC*0.25)),false,meC,st);});if(_swM.length)mcReacLog='🌪️ 【元素扩散】将 '+ELEM_ICONS[_spA]+' 扩散至 '+_swM.length+' 名目标！';}
}
var mcr=hitUnit(mte,totMC,isAntiRegen(meC,fakeMC)||isAntiRegen(muC,fakeMC),meC,st,st.logs,{sk:fakeMC});
if(isDragC&&mcElem&&!mte.elemAura&&mte.hp>0&&/^(fire|ice|water|thunder)$/.test(mcElem)){mte.elemAura=mcElem;mte.elemAuraT=1;exC.push((ELEM_ICONS[mcElem]||'')+'龙元附着');}
if(isCenC&&mcr.ac>0&&mte.hp>0&&isFlesh(mte)&&mte.lv-Math.max(meC.lv,muC.lv)<10){mte.bleed=true;exC.push('🩸风穿流血');}
st.logs.push('🏇 【'+skNm+'】['+meC.name+'] 与 ['+muC.name+'] 人骑合一冲锋爆发，重创 ['+mte.name+'] 造成 '+mcr.ac+' 点高额伤害'+(exC.length?'（'+exC.join('，')+'）':'')+(mte.hp===0?'（击杀！）':'！'));
if(mcReacLog)st.logs.push(mcReacLog);
if(isDragC){
st.enemies.filter(function(o){return o.id!==mte.id&&o.status==='alive'&&o.hp>0;}).forEach(function(o){var spM=calcDmg(st,meC,o,fakeMC,0.4)+calcDmg(st,muC,o,fakeMC,0.4);hitUnit(o,spM,true,meC,st);if(mcElem&&!o.elemAura&&o.hp>0&&/^(fire|ice|water|thunder)$/.test(mcElem)){o.elemAura=mcElem;o.elemAuraT=1;}});
st.logs.push('🔥 龙翼天坠余波横扫敌方其余单位！');
}
}else if(st.enemyLegion&&st.enemyLegion.count>0){
if(st.mode==='lethal'&&st.round===1&&st.initPhase==='ambush'&&st.ambushStrikeReady){st.ambushStrikeReady=false;exC.push('🗡️偷袭首击');}
var legScale=(mInfC.kind==='horse'?1.4:1.25)*effM;
var mkc=hitLeg(st.enemyLegion,Math.round((baseAtk(meC.lv,meC.job,meC.race)+baseAtk(muC.lv,muC.job,muC.race))*legScale));
st.logs.push('🏇 【'+skNm+'】['+meC.name+'] 与 ['+muC.name+'] 铁蹄贯阵凿穿敌军，击溃 '+mkc+' 人'+(exC.length?'（'+exC.join('，')+'）':'')+'！');
}
maybeFinishRound();commit();return;
}
if(act==='bond-combo'){
var me0=st.allies[0];
var ba=st.allies.find(function(x){return x.id===te.getAttribute('data-id')&&x.roleTag==='侣'&&x.active&&!x.turnDone&&x.hp>0;});
var bCost=(ba&&ba.roleTag==='侣'&&(ba.hasVow||(me0.accMod&&me0.accMod.vow)))?12:15;
if(!ba||st.bondUsed||me0.mp<bCost||ba.mp<bCost||st.mode==='endure')return;
st.bondUsed=true;me0.mp-=bCost;ba.mp-=bCost;me0.acted=true;me0.turnDone=true;ba.acted=true;ba.turnDone=true;
var isPartner=(ba.roleTag==='侣');
var _bp=getBondComboProfile(me0,ba,isPartner);
if(_bp.healR>0){
me0.hp=Math.min(me0.maxHp,me0.hp+Math.max(10,Math.round(me0.maxHp*_bp.healR)));
ba.hp=Math.min(ba.maxHp,ba.hp+Math.max(10,Math.round(ba.maxHp*_bp.healR)));
}
fixLock(st);var bte=st.enemies.find(function(e){return e.id===st.lockId&&e.status==='alive'&&e.hp>0;});
var fakeSk={name:_bp.nm,type:'奥义',mp:30,mult:_bp.mult,elem:_bp.elem||'',isAoe:true,isCtrl:true,isOverload:!!_bp.isOverload};
if(bte){
var bd1=calcDmg(st,me0,bte,fakeSk,0.9),bd2=calcDmg(st,ba,bte,fakeSk,0.9),totD=bd1+bd2,exNote='';
try{if(topWin.__eldSfx)topWin.__eldSfx.play('epic');}catch(_e){}if(_bp.tag==='弱点暴击'){totD=Math.round(totD*1.15);bte.marked=true;exNote='·弱点暴击+破绽标记';}
if(st.mode==='lethal'&&st.round===1&&st.initPhase==='ambush'&&st.ambushStrikeReady){st.ambushStrikeReady=false;st.ambushTargetId=bte.id;}
var br=hitUnit(bte,totD,bte.lv-Math.max(me0.lv,ba.lv)<10,me0,st,st.logs,{sk:fakeSk});
if(bte.charging&&bte.lv-Math.max(me0.lv,ba.lv)<10){bte.charging=false;if(!(bte.stunCd>0))bte.stun=true;}
var othersB=st.enemies.filter(function(o){return o.id!==bte.id&&o.status==='alive'&&o.hp>0;});
if(_bp.tag==='感电扩散'){
if(bte.hp>0&&!bte.elemAura){bte.elemAura='thunder';bte.elemAuraT=1;}
if(othersB.length){var _chD=Math.max(10,Math.round(br.ac*0.18));othersB.forEach(function(o){hitUnit(o,o.lv-Math.max(me0.lv,ba.lv)>=10?1:_chD,false,me0,st,st.logs,{sk:fakeSk});if(o.hp>0&&!o.elemAura){o.elemAura='thunder';o.elemAuraT=1;}});exNote='·⚡感电弧连锁弹射'+othersB.length+'敌';}
}
st.logs.push(_bp.ic+' 【'+_bp.nm+'】['+me0.name+'] 与 ['+ba.name+'] 共鸣爆发'+(_bp.tag?'（'+_bp.tag+exNote+'）':'')+'，重创 ['+bte.name+'] 造成 '+br.ac+' 点毁灭伤害'+(_bp.healR>0?('并回复双方 '+Math.round(_bp.healR*100)+'% 生命'):'')+(bte.hp===0?'（击杀！）':'！'));
othersB.forEach(function(o){if(o.status!=='alive'||o.hp<=0)return;var spD=calcDmg(st,me0,o,fakeSk,0.45)+calcDmg(st,ba,o,fakeSk,0.45);hitUnit(o,spD,o.lv-Math.max(me0.lv,ba.lv)<10,me0,st,st.logs,{sk:fakeSk});});
}else if(st.enemyLegion&&st.enemyLegion.count>0){
if(st.mode==='lethal'&&st.round===1&&st.initPhase==='ambush'&&st.ambushStrikeReady)st.ambushStrikeReady=false;
var bkc=hitLeg(st.enemyLegion,Math.round((baseAtk(me0.lv,me0.job,me0.race)+baseAtk(ba.lv,ba.job,ba.race))*(isPartner?5.2:4.5)));
st.logs.push(_bp.ic+' 【'+_bp.nm+'】['+me0.name+'] 与 ['+ba.name+'] 横扫敌阵，击溃军势 '+bkc+' 人！');
}
maybeFinishRound();commit();return;
}
if(act==='potion'){
var pn=te.getAttribute('data-item'),df=POTS[pn];if(!df||!st.potions[pn])return;
var me=getCurActor();if(!me||me.frozen||(me.isPuppeteer&&me.puppetMode==='puppet'))return;st.potions[pn]--;st.usedPotions.push(pn);var isPotPro=hasFeat(me,'药剂专家'),freePot=(isPotPro&&!me.freePotUsed);me.acted=true;if(freePot){me.freePotUsed=true;me.turnDone=false;}else me.turnDone=true;var potHScale=(isPotPro?1.4:1)*(hasFeat(me,'试药怪胎')?1.3:1),potDScale=(isPotPro?1.3:1)*(me.bombMaster?1.2:1)*(st.mode==='lethal'&&st.holdBack?0.35:1);
if(df.t==='heal'){var tg=potTgt();if(df.hp>0){var _pSaH=tg.spiritAura,_isHlP=/圣光|圣水/.test(pn),_pHmP=(_pSaH&&(_pSaH.angN>0||_pSaH.demN>0))?Math.max(0.1,1+(_isHlP?_pSaH.holyHealNet:_pSaH.healInB)):(tg.posAngel?1.20:(tg.posDemon&&_isHlP?0.80:1));tg.hp=Math.min(tg.maxHp,tg.hp+Math.round(df.hp*potHScale*(1+(tg.accMod?tg.accMod.healIn:0))*_pHmP));}if(df.mp>0)tg.mp=Math.min(tg.maxMp,tg.mp+Math.round(df.mp*potHScale));if(df.clr==='curse'){tg.poison=false;tg.bleed=false;tg.burnT=0;tg.frostT=0;tg.frozen=false;tg.stun=false;tg.slowed=false;tg.noRegen=false;tg.noRegenT=0;}else if(df.clr==='all'){tg.poison=false;tg.bleed=false;}else if(df.clr==='bleed')tg.bleed=false;st.logs.push((tg.id===me.id?'🧪 ['+me.name+'] 使用【'+pn+'】':'🧪 ['+me.name+'] 为 ['+tg.name+'] 使用【'+pn+'】')+'（生命 '+tg.hp+'/'+tg.maxHp+'，魔力 '+tg.mp+'/'+tg.maxMp+'）。');}
else if(df.t==='shield'){var tgS=potTgt(),shV=Math.max(15,Math.round(tgS.maxHp*(df.pct||0.25)*potHScale));tgS.shield=(tgS.shield||0)+shV;var _shPNote='';if(st.zone==='sea'&&st.ship&&st.ship.hp>0){var _shPS=Math.round(shV*0.6);st.ship.shield=(st.ship.shield||0)+_shPS;_shPNote='（同步覆盖船体 +'+_shPS+' 护盾）';}st.logs.push('🛡️ ['+me.name+'] 使用【'+pn+'】，['+tgS.name+'] 立即凝结 '+shV+' 点岩肤护盾'+_shPNote+'！');}
else if(df.t==='buff'){if(df.k==='atk'){me.atkBuff=true;st.logs.push('🔥 ['+me.name+'] 饮下【'+pn+'】，本战物理与战技伤害 +25%！');}else if(df.k==='drgRes'){me.drgRes=true;st.logs.push('🐉 ['+me.name+'] 饮下【'+pn+'】，本战所受龙息与吐息伤害减免 25%！');}else{me.spdBuff=true;st.logs.push('💨 ['+me.name+'] 饮下【'+pn+'】，本战闪避率提升至 35%！');}}
else if(df.t==='witcher_pot'){
var _txAdd=df.tox||0;
if(df.k==='honey'){
me.toxicity=0;me.poison=false;me.bleed=false;me.burnT=0;me.frostT=0;me.slowed=false;me.swallowT=0;me.thunderBuff=false;me.owlBuff=false;
if(isWitcher(me))me.stamina=me.maxStamina||100;
st.logs.push('🍯 ['+me.name+'] 饮下【'+pn+'】，瞬间清空魔药毒性至 0% 并净化异常状态'+(isWitcher(me)?'、活力回满 100/100':'')+'（其余魔药药效同步清零）！');
}else{
if(isWitcher(me))me.toxicity=Math.min(100,(me.toxicity||0)+_txAdd);
else{var _nonW=Math.max(5,Math.round(me.maxHp*0.12));me.hp=Math.max(1,me.hp-_nonW);st.logs.push('⚠️ ['+me.name+'] 未经猎魔人青草试炼强饮魔药，遭剧烈反噬 -'+_nonW+' HP！');}
if(df.k==='swallow'){var _swI=Math.max(15,Math.round(me.maxHp*0.18*potHScale));me.hp=Math.min(me.maxHp,me.hp+_swI);me.swallowT=3;st.logs.push('🧪 ['+me.name+'] 饮下【'+pn+'】，立回 +'+_swI+' HP 并获 3 回合再生（每回合末+12%HP｜当前毒性 '+(me.toxicity||0)+'%）！');}
else if(df.k==='thunder'){me.thunderBuff=true;st.logs.push('⚡ ['+me.name+'] 饮下【'+pn+'】，本战剑击伤害 +25%、暴击率 +15%（当前毒性 '+(me.toxicity||0)+'%）！');}
else if(df.k==='owl'){me.owlBuff=true;if(isWitcher(me))me.stamina=Math.min(me.maxStamina||100,(me.stamina!=null?me.stamina:100)+30);st.logs.push('🦉 ['+me.name+'] 饮下【'+pn+'】，立回 +30⚡活力且每回合末额外回复 +25⚡活力（当前毒性 '+(me.toxicity||0)+'%）！');}
}
}
else if(df.t==='oil'){if(df.k==='psn'){me.oilPsn=true;st.logs.push('🧪 ['+me.name+'] 涂抹【'+pn+'】，攻击将令血肉敌人中毒！');}else if(df.k==='silver'){me.oilSilver=true;st.logs.push('🥈 ['+me.name+'] 涂抹【大蒜白银涂油】，对血族与暗夜系伤害 +30% 并封锁吸血！');}else if(df.k==='witcher'){me.oilWitcher=true;st.logs.push('🧪⚔️ ['+me.name+'] 涂抹【'+pn+'】，钢/银剑对口目标伤害再 +25% 并附带割裂流血！');}else{me.oilHoly=true;st.logs.push('✨ ['+me.name+'] 涂抹【'+pn+'】，对黑暗与亡灵伤害 +30% 并压制再生！');}}
else if(df.t==='smoke'){var mx2=st.enemies.reduce(function(m,e){return e.status==='alive'?Math.max(m,e.lv):m;},1);if(mx2-me.lv>=10){me.evade=1;st.logs.push('💨 ['+me.name+'] 掷出【魔导烟雾弹】，但高阶威压震散烟幕，仅获一次 60% 闪避掩护！');}else{st.ended=true;st.outcome='escape';_btPersistStolenOnEscape(st);var _esC2=_btFmtWallet(st.stolenLoot);st.logs.push('💨 ['+me.name+'] 掷出【魔导烟雾弹】，全队借浓烟脱离战场！'+(_esC2?('（带走战中窃获：+'+_esC2+'）'):''));commit();return;}}
else if(df.t==='flash'||df.t==='sunflash'){var blCnt=0,isSun=(df.t==='sunflash');st.enemies.forEach(function(e){if(e.status==='alive'&&e.hp>0){if(e.lv-me.lv>=10){hitUnit(e,1,false,me,st);}else{e.blind=true;e.charging=false;if(isSun&&isVampire(e.race,e.name)){e.sunBurn=true;e.sunBurnT=2;}blCnt++;hitUnit(e,Math.round(df.dmg*potDScale),true,me,st,st.logs);}}});var fDmgDisp=Math.round(df.dmg*potDScale);st.logs.push(blCnt?(isSun?'☀️ ['+me.name+'] 掷出【炽昼圣焰闪光弹】，'+blCnt+' 名敌人致盲破招并令血族陷入【烈日灼烧】（'+fDmgDisp+' 伤）！':'✨ ['+me.name+'] 掷出【闪光致盲药瓶】，'+blCnt+' 名敌人失明破招并受 '+fDmgDisp+' 伤！'):'✨ 敌方受【绝对次元壁】庇护未受致盲影响！');}
else if(df.t==='acid'){fixLock(st);var ae=st.enemies.find(function(e){return e.id===st.lockId&&e.status==='alive';});if(ae){if(ae.lv-me.lv>=10){hitUnit(ae,1,false,me,st);st.logs.push('🧪 ['+ae.name+'] 威压弹开酸液（仅造成 1 伤）！');}else{var aDmgDisp=Math.round(df.dmg*potDScale);ae.acid=true;ae.acidHit=true;hitUnit(ae,aDmgDisp,false,me,st,st.logs);st.logs.push('🧪 ['+me.name+'] 掷出【强酸腐蚀药瓶】，['+ae.name+'] 护甲减伤减半并受 '+aDmgDisp+' 伤！');}}}
else if(df.t==='silverbomb'){var _uwBM=(st.zone==='underwater')?(hasWaterGear(me,st)===2?1:(hasWaterGear(me,st)===1?0.6:0.4)):1;var sbHi=Math.round(df.dmg*potDScale*_uwBM),sbLo=Math.round(30*potDScale*_uwBM);st.enemies.forEach(function(e){if(e.status==='alive'&&e.hp>0){var sd=e.lv-me.lv>=10?1:(isNightCreature(e.race,e.name)?sbHi:sbLo);hitUnit(e,sd,isNightCreature(e.race,e.name),me,st,st.logs);}});st.logs.push('🥈 ['+me.name+'] 轰出【炼金秘银散弹】，银粉炸裂重创血族与暗夜系（'+sbHi+'破甲伤+禁再生，常人'+sbLo+'伤）！');}
else if(df.t==='bomb'){var _uwBM2=(st.zone==='underwater')?(hasWaterGear(me,st)===2?1:(hasWaterGear(me,st)===1?0.6:0.4)):1;st.enemies.forEach(function(e){if(e.status==='alive'&&e.hp>0)hitUnit(e,e.lv-me.lv>=10?1:Math.round(df.dmg*potDScale*_uwBM2),e.lv-me.lv<10,me,st,st.logs);});if(st.enemyLegion&&st.enemyLegion.count>0)hitLeg(st.enemyLegion,st.enemyLegion.lv-me.lv>=10?1:Math.round(df.dmg*2*potDScale*_uwBM2));st.logs.push('💣 ['+me.name+'] 掷出【'+pn+'】，引爆范围破甲冲击'+(_uwBM2<1?'（水下阻力衰减）':'')+'！');}
if(freePot){st.logs.push('🧪 【药剂专家】速饮/速掷不耗本回合行动，可继续出手！');chkEnd(st);commit();return;}maybeFinishRound();commit();return;
}
if(act==='attack'){
var idx=parseInt(te.getAttribute('data-sk'),10),hr=getCurActor();
if(hr.frozen)return;
if(st.mode==='endure'||(st.mode==='lethal'&&st.round===1&&st.initPhase==='surprised')){if(idx<0)return;var ckSk=parseSkill(getUnitActiveSkills(hr)[idx]);if(!ckSk.isUtil&&!ckSk.isHeal&&!ckSk.isShield)return;}
if(!runActorSkill(st,hr,idx,st.logs))return;
maybeFinishRound();commit();
}
};
render();
}

function hash(s){var h=0;for(var i=0;i<s.length;i++){h=((h<<5)-h)+s.charCodeAt(i);h|=0;}return Math.abs(h).toString(36);}
var rawEl=doc.getElementById('eld-bt-raw'),rootEl=doc.getElementById('eld-bt-root');
if(!rawEl||!rootEl)return;
var raw=(rawEl.value||rawEl.textContent||'').trim();
if(raw.indexOf('[BattleStart]')!==-1){var _liB=raw.lastIndexOf('[BattleStart]');if(_liB>=0)raw=raw.slice(_liB+13).replace(/\[\/BattleStart\][\s\S]*$/i,'').trim();}
if(/<\/think>/i.test(raw)){raw=raw.replace(/^[\s\S]*?<\/think>/i,'').trim();}
var mesId=-1;
try{var ctx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(ctx&&Array.isArray(ctx.chat))mesId=ctx.chat.length-1;}catch(e){}
try{window.parent.postMessage({type:'eld_bt_bgm',active:true},'*');}catch(_e){}renderUI(rootEl,'eld_bt_v18_'+mesId+'_'+hash(raw),raw,mesId);
})();
