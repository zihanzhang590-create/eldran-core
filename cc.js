/* @eld-ver:8.6.2 */
(function(){
function el(id){return document.getElementById(id);}
function msg(t,err){var m=el('statusMsg');if(m){m.textContent=t;m.style.color=err?'#d46a5b':'#c9a24a';}}
function getTopW(){var w=window;try{while(w.parent&&w.parent!==w){if(w.parent.document)w=w.parent;else break;}}catch(e){}return w;}
function _ccLsGet(tw,k){try{if(tw&&typeof tw.__eldLsGet==='function')return tw.__eldLsGet(k);var m=tw&&(tw.__eldLsMem||(tw.__eldLsMem={}));if(m&&Object.prototype.hasOwnProperty.call(m,k))return m[k];var v=tw.localStorage.getItem(k);if(v!==null&&m)m[k]=v;return v;}catch(e){return null;}}
function _ccLsSet(tw,k,v){try{if(tw&&typeof tw.__eldLsSet==='function')return tw.__eldLsSet(k,v);var s=String(v),m=tw&&(tw.__eldLsMem||(tw.__eldLsMem={}));if(m)m[k]=s;tw.localStorage.setItem(k,s);return true;}catch(e){try{if(tw&&typeof tw.__eldPurgeLsBloat==='function')tw.__eldPurgeLsBloat(false);tw.localStorage.setItem(k,String(v));return true;}catch(e2){return false;}}}
function _ccClosest(ev,sel){var t=ev&&ev.target;if(t&&t.nodeType===3)t=t.parentElement;return (t&&typeof t.closest==='function')?t.closest(sel):null;}
function _syncCustomCharName(nm){try{var tw=getTopW(),cx=tw.SillyTavern&&tw.SillyTavern.getContext&&tw.SillyTavern.getContext(),cid=(cx&&cx.chatId)?String(cx.chatId):'',v=String(nm||'').trim();if(v.indexOf('{{user}}')!==-1||/^(?:沿用|沿用人设卡|沿用\s*\{\{user\}\}|留空|无|空)$/.test(v))v='';tw.__eldCharName=v;tw.__eldCharNameChat=cid;try{if(tw.__eldLsDel)tw.__eldLsDel('eld_char_name_last');else if(tw.localStorage)tw.localStorage.removeItem('eld_char_name_last');}catch(e){}if(cid){try{if(tw.__eldLsDel)tw.__eldLsDel('eld_char_name_'+cid);else if(tw.localStorage)tw.localStorage.removeItem('eld_char_name_'+cid);}catch(e){}if(v){_ccLsSet(tw,'eld_char_name_v2_'+cid,v);_ccLsSet(tw,'eld_player_name_'+cid,v);}else{try{if(tw.__eldLsDel){tw.__eldLsDel('eld_char_name_v2_'+cid);tw.__eldLsDel('eld_player_name_'+cid);}else if(tw.localStorage){tw.localStorage.removeItem('eld_char_name_v2_'+cid);tw.localStorage.removeItem('eld_player_name_'+cid);}}catch(e){}}}}catch(e){}}
function getFloatBgm(){try{var w=getTopW();return w.__eldBgm||window.__eldBgm||null;}catch(e){return null;}}
function tryStartOpeningBgm(){try{var f=getFloatBgm();if(f&&typeof f.playOpeningTrack==='function'){f.playOpeningTrack();return;}if(window.parent&&window.parent!==window)window.parent.postMessage({type:'eld_play_opening_bgm'},'*');}catch(e){}}
function _getHardModeOn(){try{var tw=getTopW();if(tw&&tw.__eldHardMode&&typeof tw.__eldHardMode.isOn==='function')return !!tw.__eldHardMode.isOn();return _ccLsGet(tw,'eld_hard_mode')==='1';}catch(e){return false;}}
function _syncHardModeUi(on){
var v=!!on;
var qI=el('qbHardMode'),qB=el('qbHardBox'),cI=el('pHardMode'),cB=el('cfgHardBox');
if(qI)qI.checked=v;
if(qB)qB.classList.toggle('on',v);
if(cI)cI.checked=v;
if(cB)cB.classList.toggle('on',v);
}
function _setHardModeOn(on,syncWbNow){
var v=!!on;
_syncHardModeUi(v);
try{
  var tw=getTopW();
  _ccLsSet(tw,'eld_hard_mode',v?'1':'0');
  if(syncWbNow&&tw&&tw.__eldHardMode&&typeof tw.__eldHardMode.set==='function')return Promise.resolve(tw.__eldHardMode.set(v));
}catch(e){}
return Promise.resolve({ok:true,on:v});
}
var pb=el('pb'),nb=el('nb'),hbb=el('hbb'),cfb=el('cfb');
var fb=getFloatBgm();if(fb&&typeof fb.subscribe==='function')fb.subscribe(function(st){if(pb&&pb.isConnected&&st&&st.text)pb.textContent=st.text;});
if(pb)pb.onclick=function(){var f=getFloatBgm();if(f&&f.toggle)f.toggle();else msg('请启用酒馆助手脚本以开启全局背景音乐');};
if(nb)nb.onclick=function(){var f=getFloatBgm();if(f&&f.next)f.next();else msg('请启用酒馆助手脚本以切换曲目');};
if(hbb)hbb.onclick=function(){var f=getFloatBgm();if(f&&f.openHandbook)f.openHandbook();else msg('进入后可点击右上角【📖】打开旅者手札');};
if(cfb)cfb.onclick=function(){try{var w=getTopW();if(w.__eldCraft&&w.__eldCraft.openModal){w.__eldCraft.openModal();return;}}catch(e){}msg('进入后可点击右上角【⚒️】打开工艺工坊');};
var cfgInited=false,_ccSetEstateKey=null,_ccSyncTitleEstate=null;

var V62_SCENARIOS=[
{id:'q_rookie',t:'⚔️ 罗布尔 · 孤身启程',tag:'Lv.1 纯血新手 · 自由开荒',d:'一文不名踏入三不管边境镇，从职业星盘与断矛酒馆起步体验最纯正的剑与魔法冒险。',route:'robul',preset:'rookie'},
{id:'q_dc',t:'🐉✨ 圣·龙之子 · 双界宠儿',tag:'Lv.12 辉金霜焰 · 白百合圣庄',d:'异瞳双源血脉、贴肤龙鳞叠穿人甲、免跨职全兵器亲和，人龙双界皆有归处。',route:'estate',preset:'dragonchild'},
{id:'q_hdk',t:'✨ 圣·龙骑士 & 艾丝特尔',tag:'Lv.15 圣龙骑 · 真龙伴侣+龙堡',d:'开局携契约白金霜焰真龙伴侣艾丝特尔与北线圣焰龙堡，体验维蕾娜空降考校。',route:'estate',preset:'holydk'},
{id:'q_sea',t:'⚓ 星帆远洋船长',tag:'Lv.8 银锚湾私船 · 海战航运',d:'坐拥“星帆号”武装快船，直奔东海鲜鳞湾渔火祭、沉船打捞与海怪炮战。',route:'estate',preset:'captain'},
{id:'q_vamp',t:'🩸 绯月血族新裔',tag:'Lv.8 绯红血族 · 永夜古堡',d:'携带遮阳伞与百年血酒踏入暗夜世界，体验血爵晋升、暗渠行商与真祖夜宴。',route:'demon',preset:'vamp'},
{id:'q_free',t:'🏕️ 化外自由自治领主',tag:'Lv.10 免爵无圣法 · 灰风自由寨',d:'在圣辉帝国国境之外自建化外领，零皇室税、自由立法招贤，不限种族开疆拓土。',route:'estate',preset:'merc',extraEstate:'freehold_outland',overrideLv:10},
{id:'q_guild',t:'⚖️ 金秤商行少东',tag:'Lv.12 银溪渡商行 · 商界+35',d:'执掌金穗微风商行与金秤行商牌，搭配每周动态商情板纵横七大陆海黄金商路。',route:'estate',preset:'guild'},
{id:'q_hunter',t:'🐺 猎魔人 · 双剑五印（巫师三流派）',tag:'Lv.10 狼学派 · 钢银双剑+副手五印',d:'青草银血试炼蜕变，背负钢剑斩凡与银剑诛魔（0回合切刃不占副手），副手执五法印耗活力施法、攒肾上腺素怒意施印与不死之心，携燕子/雷霆/褐枭/白蜂蜜魔药纵横暗夜！',route:'holy',preset:'hunter'},
{id:'q_port',t:'🌊 风帆荒湾 · 独立自由港主',tag:'Lv.8 荒湾木栈 · 0皇室税·关税港务',d:'在东海无主礁湾自立第 7 类独立海湾港口，实时调控关税滑块、迎战海怪、纵横四大法外港。',route:'estate',preset:'captain',extraEstate:'port_bay'},
{id:'q_venizia',t:'🪞 维涅齐亚 · 假面旅者',tag:'Lv.1 镜海白城 · 昼夜双面水城',d:'直抵极东跨洋西幻水城维涅齐亚，凭公证假面畅游白石运河、星镜拍卖行、沉潮暗阁与水底沉城。',route:'venizia',preset:'rookie'},
{id:'q_desert',t:'🐪 鎏金沙海 · 荒漠商队大亨',tag:'Lv.6 沙棘驿启程 · 跑商五村',d:'携鎏金商盟凭证、35金本金、防沙护目镜与海港商货从沙棘驿启程，随驼队女领队雅斯敏纵横赤沙五村与绿洲水权商盟。',route:'desert',preset:'desert_trader'},
{id:'q_inferno',t:'🔥 炽渊炼狱 · 赤曜魔裔降临',tag:'Lv.10 曜角太古真魔 · 1.8× 升级',d:'以炼狱太古王族「曜角太古真魔」直接降临红黑里世界灰烬熔炉大城，享免跨职魔皇血脉与渎圣克制，纵横赤泉炙酒、斗技王庭与赤狱女王赫卡蒂娅的血契棋局！',route:'inferno',preset:'inferno_lord'}
];
function setWrapGlass(on){var w=document.querySelector('.wrap');if(w)w.classList.toggle('eld-glass-mode',!!on);}
function showQuickMode(){
if(!cfgInited){cfgInited=true;initCfg();}
el('gateBox').style.display='none';
el('cfgBox').style.display='none';
var qb=el('quickBox');if(!qb)return;
qb.style.display='block';setWrapGlass(true);
var hmOn=_getHardModeOn();
qb.innerHTML='<div class="qb-wrap">'
+'<div class="qb-hd"><div class="qb-era">E L D R A N · 圣 龙 霜 金 启 幕</div><div class="qb-tt">选择你的命运剧本</div><div class="qb-sub">点击「3秒启程」即刻降临，或切入旧版完整自由捏人细致微调</div></div>'
+'<div class="qb-sw"><button type="button" class="qb-sw-btn act" id="qbTabQuick">💎 黄金剧本 · 3秒速开</button><button type="button" class="qb-sw-btn" id="qbTabFull">⚙️ 完整自由捏人</button><button type="button" class="qb-sw-btn mig" id="qbTabSave" style="border-color:#e6c065;color:#ffe699;">📂 命途存档与旧档迁移</button></div>'
+'<label class="cc-hard-box'+(hmOn?' on':'')+'" id="qbHardBox"><input type="checkbox" id="qbHardMode"'+(hmOn?' checked':'')+'><div><div class="cc-hard-hd">🔥 困难模式 <span class="cc-hard-tag">可选 · 世界书常驻条目</span></div><div class="cc-hard-desc">勾后自动开启世界书「困难模式」（UID 676）：拒绝宝宝巴士动态喂饭，引导正文安排多敌协同与越阶强敌挑战（保留真实生态，随时可开关）。</div></div></label>'
+'<div class="qb-grid">'+V62_SCENARIOS.map(function(sc){
return '<div class="qb-card" data-qsc="'+sc.id+'"><div><div class="qb-cn">'+sc.t+'</div><div class="qb-tag">'+sc.tag+'</div><div class="qb-cd">'+sc.d+'</div></div>'
+'<div class="qb-acts"><button type="button" class="qb-go" data-qgo="'+sc.id+'">⚡ 3秒启程</button><button type="button" class="qb-ed" data-qed="'+sc.id+'">🎨 微调</button></div></div>';
}).join('')+'</div>'
+'<div class="qb-msg" id="qbMsg">✦ 提示：已保留完整 62 种族、81 血脉、23 分支（含猎魔人四学派）与 8 类资产捏人，随时可切回旧版界面 · <span style="color:#8be9b5;">面板引擎 V8.6.2</span></div></div>';
var qhm=el('qbHardMode');if(qhm)qhm.onchange=function(){_setHardModeOn(qhm.checked,true);};
_syncHardModeUi(hmOn);
var tf=el('qbTabFull');if(tf)tf.onclick=function(){tryStartOpeningBgm();showFullMode();};
var ts0=el('qbTabSave');if(ts0)ts0.onclick=function(){if(typeof window.__eldOpenFateDrawer==='function')window.__eldOpenFateDrawer();};
var tm=el('qbTabMig');if(tm)tm.onclick=function(){showFullMode();var pn=el('archMigPanel');if(pn)pn.style.display='block';var mb=el('archMigBar');if(mb&&mb.scrollIntoView)mb.scrollIntoView({behavior:'smooth',block:'start'});};
qb.onclick=function(ev){
var gBtn=_ccClosest(ev,'[data-qgo]');
var eBtn=_ccClosest(ev,'[data-qed]');
if(!gBtn&&!eBtn)return;
tryStartOpeningBgm();
var sid=(gBtn||eBtn).getAttribute(gBtn?'data-qgo':'data-qed');
var sc=V62_SCENARIOS.find(function(x){return x.id===sid;});if(!sc)return;
if(el('pRaceSel')&&el('pRace')){el('pRaceSel').value='纯血人族';el('pRace').value='纯血人族';el('pRaceSel').dispatchEvent(new Event('change'));}
var pb0=document.querySelector('#presetBox .pbtn[data-p="'+sc.preset+'"]');if(pb0)pb0.click();
if(sc.overrideLv&&el('pLv')){el('pLv').value=String(sc.overrideLv);el('pLv').dispatchEvent(new Event('input'));}
if(sc.extraEstate&&typeof _ccSetEstateKey==='function'){_ccSetEstateKey(sc.extraEstate,true);if(typeof _ccSyncTitleEstate==='function')_ccSyncTitleEstate();}
var rb0=document.querySelector('#routeBox .rcard[data-r="'+sc.route+'"]');if(rb0)rb0.click();
if(eBtn){showFullMode();msg('已载入【'+sc.t+'】模板，可在此自由微调后点击底部降临！');return;}
var qm=el('qbMsg');if(qm)qm.textContent='✨ 正在铭刻【'+sc.t+'】命运档案并点亮世界...';
if(gBtn)gBtn.disabled=true;
setTimeout(function(){var sb=el('startBtn');if(sb)sb.click();},60);
};
}
function showFullMode(){
if(!cfgInited){cfgInited=true;initCfg();}
el('gateBox').style.display='none';
if(el('quickBox'))el('quickBox').style.display='none';
el('cfgBox').style.display='block';setWrapGlass(false);
_syncHardModeUi(_getHardModeOn());
}

function openCfg(){
showQuickMode();
}
try{document.documentElement.dataset.eldCcVer='8.6.2';}catch(e){}
function _ccUi(pc){document.body.classList.toggle('eld-pc-mode',!!pc);}
function _ccSkin(sk){document.body.classList.remove('eld-skin-frost','eld-skin-crimson');if(sk==='frost'||sk==='crimson')document.body.classList.add('eld-skin-'+sk);}
var _lastCcSc=-1,_ccRsTm=null,_ccLastH=0;
function _ccReqResize(){if(_ccRsTm)clearTimeout(_ccRsTm);_ccRsTm=setTimeout(function(){_ccRsTm=null;try{var h=(document.body&&document.body.scrollHeight)||0;if(Math.abs(h-_ccLastH)<=2)return;_ccLastH=h;if(window.TavernHelper&&typeof window.TavernHelper.adjustIframeHeight==='function')window.TavernHelper.adjustIframeHeight();}catch(e){}},120);}
function _ccScale(sc){var n=parseFloat(sc);if(!isFinite(n)||n<0.75||n>1.65)n=1;if(Math.abs(n-_lastCcSc)<0.005)return;_lastCcSc=n;document.documentElement.style.setProperty('--eld-ui-scale',String(n));var sid='eld-cc-scale-css',se=document.getElementById(sid);if(!se){se=document.createElement('style');se.id=sid;if(document.head)document.head.appendChild(se);}var cssTxt=(Math.abs(n-1)<0.005)?'':('.wrap{zoom:'+n+' !important;max-width:100% !important;box-sizing:border-box !important;}body.eld-pc-mode .wrap{width:min(100%,'+Math.round(580*Math.max(1,Math.min(n,1.3)))+'px) !important;}');if(se.textContent!==cssTxt)se.textContent=cssTxt;_ccReqResize();}
window.addEventListener('message',function(ev){if(!ev||!ev.data)return;if(ev.data.type==='eld_ui_mode')_ccUi(ev.data.pc);else if(ev.data.type==='eld_ui_skin')_ccSkin(ev.data.skin);else if(ev.data.type==='eld_ui_scale')_ccScale(ev.data.scale);});
try{var _tw0=getTopW();var _hb0=_tw0&&_tw0.document&&_tw0.document.body;_ccUi(_hb0?_tw0.document.body.classList.contains('eld-pc-mode'):(window.innerWidth>=680));if(_hb0){try{var _sc0=_tw0.localStorage&&_ccLsGet(_tw0,'eld_ui_scale');if(_sc0)_ccScale(parseFloat(_sc0));}catch(e){}_ccSkin(_tw0.document.body.classList.contains('eld-skin-frost')?'frost':(_tw0.document.body.classList.contains('eld-skin-crimson')?'crimson':'gold'));}window.parent.postMessage({type:'eld_ask_ui_mode'},'*');window.parent.postMessage({type:'eld_ask_ui_skin'},'*');if(window.top&&window.top!==window.parent){window.top.postMessage({type:'eld_ask_ui_mode'},'*');window.top.postMessage({type:'eld_ask_ui_skin'},'*');}}catch(e){}
function _openCfgWithBgm(){tryStartOpeningBgm();openCfg();}
if(el('enterBtn'))el('enterBtn').onclick=_openCfgWithBgm;if(el('crestBtn'))el('crestBtn').onclick=_openCfgWithBgm;openCfg();
function initCfg(){
var route='robul',wasDemonLord=false,wasBeastBody=false,wasVamp=false,wasObsidian=false;
function mkOpts(a){return a.map(function(x){if(Array.isArray(x)&&Array.isArray(x[1]))return '<optgroup label="'+x[0]+'">'+mkOpts(x[1])+'</optgroup>';var v=Array.isArray(x)?x[0]:x,l=Array.isArray(x)?x[1]:x;return '<option value="'+v+'">'+l+'</option>';}).join('');}
var CFG_ROUTES=[["active","robul","自由开场","罗布尔","11月7日(周日) · 17:40"],["","snow","龙族开场","雪线哨站","11月3日(周三) · 18:15"],["","holy","人族开场","圣都外围","11月9日(周二) · 06:30"],["","cleric","圣职开场","大圣堂","11月9日(周二) · 07:00"],["","demon","魔族开场","黑曜魔宫","11月5日(周五) · 21:30"],["","mermaid","海底开场","人鱼宫殿","11月8日(周一) · 14:20"],["w3","estate","领主/商行开场 · 庄园与商号","👑 领主庄园","11月7日(周日) · 09:00"],["w3","prison","重刑开场 · 女狱长卡珊德拉","⛓️ 铁棘重刑狱","11月8日(周一) · 22:00"],["w3","voyage","航海开场 · 帝国远洋海务总署","⚓ 银锚湾远洋","11月10日(周三) · 08:30"],["w3","venizia","镜海开场 · 跨洋西幻威尼斯水城","🪞 维涅齐亚","11月10日(周三) · 16:30"],["w3","desert","荒漠商道开场 · 沙棘驿驼铃镇 ➔ 赤沙五村","🐪 鎏金沙海","11月8日(周一) · 07:30"],["w3","inferno","炼狱里世界开场 · 灰烬熔炉大城 ➔ 猩红悬宫","🔥 炽渊炼狱","炽潮期 · 灰烬历第10日"],["w3","bloodslave","血奴开场 · 苍月女伯爵蕾蒂西亚","🩸 苍月孤堡","11月6日(周六) · 22:45"],["w3","vamplord","血族领主开场 · 专属血仆与夜兽","🦇 绯雾血堡","11月6日(周六) · 22:00"],["w3","racial","全种族适配 · 匹配原生聚落随机演绎","✦ 本族秘境","依血脉自动定位领地"],["full","custom","完全自定义开局 · 面板照选，地点/时间/前身全由你与AI定","✨ 完全自定义开局 ✨","自定义地点 · 时间 · 前身"]];
var CFG_PBTNS=[["","rookie","Lv.1 新生"],["","merc","Lv.5 精锐"],["","mage","Lv.15 秘法"],["w3 noble","baron","👑 Lv.8 世袭男爵"],["w3 holy","holy10","✨ Lv.10 圣裔领主"],["w3 dk","dk","🐉 Lv.12 龙骑士"],["w3 mons","monster8","Lv.8 魔物化形"],["w6 hdk","holydk","✨ Lv.15 圣·龙骑士（伴侣·艾丝特尔+圣焰龙堡）"],["w6 hdk","dragonchild","🐉✨ Lv.12 霜焰·圣·龙之子（异瞳·叠甲双界宠儿）"],["merch","trader","💰 Lv.6 云游行商"],["merch","desert_trader","🐪 Lv.6 荒漠丝路商"],["vamp","inferno_lord","🔥 Lv.10 曜角太古真魔"],["merch","guild","⚖️ Lv.12 商行少东"],["outlaw","outlaw","🏴‍☠️ Lv.10 法外义盗"],["vamp","vamp","🩸 Lv.8 绯月新裔"],["hunter","hunter","🐺 Lv.10 猎魔人（双剑五印）"],["nm","nightmare","🌙 Lv.6 暗影梦魇"],["w3 sea","captain","⚓ Lv.8 远洋船长（星帆快船）"],["w3 vamp","bloodslave","🩸 Lv.5 苍月血奴（留香印）"],["w6","legend","Lv.40 传说强者"]];
var CFG_CHIPS=[["【通用】魔力感知(4MP)","+魔力感知"],["【通用】疾步闪避(6MP)","+疾步闪避"],["【通用】暗影潜行(6MP)","+暗影潜行"],["【通用】战地急救(8MP)","+战地急救"],["【战技】旋风横扫(16MP·群)","+旋风横扫[群]"],["【圣技】金焰龙息疾风斩(26MP·群)","+金焰龙息斩[群]"],["【魔法】冰霜禁锢(24MP)","+冰霜禁锢"],["【神术】圣光庇护盾(20MP)","+圣光庇护盾"]];
var CFG_SEL={r:[["人族与归化亚人",[["纯血人族","人族 · 纯血人族"],["人族·圣职者","人族 · 圣职者（纯血圣裔）"],["纯血人族·傀儡术士","人族 · 傀儡术士（纯血替身流·禁圣职）"],["猫裔亚人","人族 · 猫裔亚人"],["犬裔亚人","人族 · 犬裔亚人"],["垂耳兔裔","人族 · 垂耳兔裔"]]],["中立智慧族群与三境亚人",[["赤狐裔","荒漠 · 赤狐裔（沙海与南港）"],["雪狐裔","雪山 · 雪狐裔（银霜商行）"],["鹿裔亚人","中立 · 鹿裔亚人"],["重装战兽人·霜蹄熊裔","中立 · 战兽人（霜蹄熊裔）"],["重装战兽人·烈阳狮裔","荒漠 · 战兽人（烈阳狮裔）"],["重装战兽人·磐岩蛮牛","雪山 · 战兽人（磐岩蛮牛）"],["山岭矮人","中立 · 山岭矮人"],["森精灵","精灵 · 森精灵"],["人鱼族","海洋 · 人鱼族（海渊至宝）"],["羽翼族哈比","天空 · 羽翼族（哈比）"],["星穹星裔","苍穹 · 星穹星裔（浮空岛守星遗民·琉璃晶翼）"],["浮绒云羊族","苍穹 · 浮绒云羊族（浮空岛软萌云牧女仆）"],["绯铃角魔","高原 · 绯铃角魔（花海纯女·嗜盐酿蜜·男降临仅好奇）"],["人马族","圣原 · 人马族（苍风圣原·女）"],["人马族[男人马]","圣原 · 罕世男人马（备选下任领袖·繁衍大权）"]]],["龙之子 · 双源无垢半龙人（独立无分支 · 血脉前缀直标）",[["炽焰红·龙之子[半龙人]","红龙脉 · 炽焰红·龙之子[半龙人]（全伤+8%·燃烧·火抗30%）"],["霜雪白·龙之子[半龙人]","白龙脉 · 霜雪白·龙之子[半龙人]（闪避/疗盾+8%·冰抗30%）"],["暗雷黑·龙之子[半龙人]","黑龙脉 · 暗雷黑·龙之子[半龙人]（穿甲+8%·暴+6%·雷抗30%）"],["辉金霜焰·龙之子[半龙人]","双脉 · 辉金霜焰·龙之子[半龙人]（白×红异瞳·双效收敛）"],["雷炎熔穹·龙之子[半龙人]","双脉 · 雷炎熔穹·龙之子[半龙人]（红×黑异瞳·超载破招）"],["极夜冰雷·龙之子[半龙人]","双脉 · 极夜冰雷·龙之子[半龙人]（白×黑异瞳·超导冻僵）"],["深渊魔龙·龙之子[半龙人]","深渊 · 深渊魔龙·龙之子[半龙人]（伤穿+6%·吸5%·圣版圣渊悖论）"]]],["龙族（真龙双形态 / 三大双血脉 / 会说话的亚龙）",[["炽焰红龙裔[真龙]","真龙 · 炽焰红龙裔[真龙]"],["霜雪白龙裔[真龙]","真龙 · 霜雪白龙裔[真龙]"],["暗雷黑龙裔[真龙]","真龙 · 暗雷黑龙裔[真龙]"],["辉金霜焰龙裔[真龙]","双脉真龙 · 辉金霜焰（红×白 · 25×Lv²）"],["雷炎熔穹龙裔[真龙]","双脉真龙 · 雷炎熔穹（红×黑 · 25×Lv²）"],["极夜冰雷龙裔[真龙]","双脉真龙 · 极夜冰雷（白×黑 · 25×Lv²）"],["深渊堕落魔龙[真龙]","灾厄真龙 · 深渊堕落魔龙（30×Lv²）"],["炽焰双足飞龙[亚龙]","亚龙 · 炽焰双足飞龙[亚龙]（五阶爪鳞·禁六职）"],["霜雪双足飞龙[亚龙]","亚龙 · 霜雪双足飞龙[亚龙]（五阶爪鳞·冻僵）"],["暗雷双足飞龙[亚龙]","亚龙 · 暗雷双足飞龙[亚龙]（五阶爪鳞·破招）"],["岩甲地行龙[亚龙]","亚龙 · 岩甲地行龙[亚龙]（重装爪鳞·禁六职）"],["霜烬双脉飞龙[亚龙]","双脉亚龙 · 霜烬飞龙（红×白 · 25×Lv²）"],["雷炎双脉飞龙[亚龙]","双脉亚龙 · 雷炎飞龙（红×黑 · 25×Lv²）"],["极夜冰雷飞龙[亚龙]","双脉亚龙 · 极夜冰雷飞龙（白×黑 · 25×Lv²）"]]],["永夜魔族、暗夜血族与地渊暗精灵",[["上位魔裔","魔族 · 上位魔裔"],["魅魔族","魔族 · 魅魔族（男女兼容）"],["魅魔族[男魅魔]","魔族 · 罕世男魅魔（唤醒全族女魅魔依赖·好感80+）"],["绯红血族","血族 · 绯红血族（吸血鬼·独立血爵）"],["魔狼族","魔族 · 魔狼族"],["暗精灵","地渊 · 暗精灵（冷瓷玉肌·母系氏族）"],["永夜魔王","霸主 · 永夜魔王（特殊开局）"]]],["可玩魔物、灵体与炼金造物（13族）",[["梦魇","暗夜 · 梦魇（夜间入梦噬梦）"],["觉醒魔导人偶","造物 · 觉醒魔导人偶（零件改装）"],["森妖花灵","妖精 · 森妖花灵（日光扎根）"],["哥布林","魔物 · 哥布林（巢穴统御）"],["史莱姆","魔物 · 史莱姆（吞噬进化）"],["不死冥裔","魔物 · 不死冥裔（骸骨/巫妖）"],["食尸鬼","魔物 · 食尸鬼（尸毒噬血）"],["豺狼人","魔物 · 豺狼人（荒原掠夺）"],["食人魔","魔物 · 食人魔（荒野巨人）"],["狗头人","魔物 · 狗头人（地穴矿工）"],["怨灵与幽魂","魔物 · 怨灵与幽魂（灵体亡灵）"],["蛇尾裔拉弥亚","魔物 · 蛇尾裔（拉弥亚）"],["蛛网裔阿剌克涅","魔物 · 蛛网裔（阿剌克涅）"]]],["元素生命与荒野/深海魔兽（纯兽躯开局）",[["熔岩火灵","元素 · 熔岩火灵（免火）"],["极地冰元素","元素 · 极地冰元素（免冰）"],["荒野魔兽","魔兽 · 荒野魔兽（恶狼/雪熊/巨虫）"],["幻想魔兽","魔兽 · 幻想魔兽（狮鹫/奇美拉/九头蛇）"],["深海海怪","海怪 · 深海海怪（巨章/克拉肯/利维坦）"]]],["镜海异裔 · 维涅齐亚首发异域族群（开局可选）",[["羽蛇裔","镜海 · 羽蛇裔（虹彩天羽·星象贵族）"],["月光蛾裔","镜海 · 月光蛾裔（磷粉夜宴·暗夜幻香）"],["白玉石像鬼裔","镜海 · 白玉石像鬼裔（白玉双翼·昼静夜醒）"],["琉璃水母裔","镜海 · 琉璃水母裔（星纱海月·水陆双息）"],["秘银发条偶","镜海 · 秘银发条偶（黄铜星轨·自律人偶）"]]],["炽渊炼狱 · 下界太古五族（双倍血脉 · 显性体征人族见而诛之 · 压制魔族 · 克制圣裔）",[["曜角太古真魔","🔥 炼狱王族 · 曜角太古真魔（1.8×超速成长·比肩乃至压过普通龙之子·免跨职）"],["烬火贵裔","🔥 炼狱 · 烬火贵裔（2.0×·熔金余烬脉纹·锻造与火抗世家）"],["冥灯烛裔","🔥 炼狱 · 冥灯烛裔（2.0×·悬浮引魂灯·咒术与魂抗灵裔）"],["夜光菌灵（绯伞支）","🔥 炼狱 · 夜光菌灵·绯伞支（2.0×·发光红菌伞冠·炼金解热）"],["夜光菌灵（炭灰支）","🔥 炼狱 · 夜光菌灵·炭灰支（2.0×·银灰斗笠菌伞·安神药师）"],["冥门三尾狱犬裔","🔥 炼狱 · 冥门三尾狱犬裔（2.0×·三条燃烬黑尾·连击破甲）"]]],["纯对立超凡灵体 · 终生唯一宿主伪附身（无自身面板·宿主即一切）",[["机械天使[伪附身]","天穹 · 机械天使[伪附身]（72h倒计时·Lv.10投影·Lv.30常驻肉身·60/80/100合体技）"],["灵体恶魔[伪附身]","深渊 · 灵体恶魔[伪附身]（72h倒计时·Lv.10投影·Lv.30常驻肉身·极强爆发吸血）"]]],["","自定义输入..."]],j:[["未认证","未认证（无职业）"],["亚龙血脉","亚龙专属 · 亚龙血脉（无人类六职 · 进化爪鳞）"],["常规职业",[["战士","武技系 · 战士"],["游侠","武技系 · 游侠"],["刺客","武技系 · 刺客"],["法师","秘法系 · 法师"],["咒术师","秘法系 · 咒术师"],["祭司","信仰系 · 祭司"]]],["特殊上位职业（2倍经验 · 依血脉适配）",[["猎魔人","🐺 上位 · 猎魔人（原血猎｜双剑+副手五印｜限凡躯人/亚人/中立，禁魔族/血族/魔物/龙/炼狱/圣职）"],["龙骑士","上位 · 龙骑士（龙族死敌）"]]],["血脉觉醒 · 圣职者（仅纯血人族 · 3倍经验）",[["圣·战士","觉醒 · 圣·战士"],["圣·游侠","觉醒 · 圣·游侠"],["圣·刺客","觉醒 · 圣·刺客"],["圣·法师","觉醒 · 圣·法师"],["圣·咒术师","觉醒 · 圣·咒术师"],["圣·祭司","觉醒 · 圣·祭司"]]],["至高上位（仅纯血人族圣裔 · 4倍经验）",[["圣·龙骑士","至高 · 圣·龙骑士（龙庭双倍宿敌）"]]],["龙之子独立双源职业（无分支 · 兵器全亲和）",[["龙之子","独立 · 龙之子（单脉20×/双脉25×/深渊30×）"],["圣·龙之子","至高 · 圣·龙之子（圣血破魔+35% · 单脉30×/双脉深渊40×）"]]],["炽渊炼狱太古王族血脉（无分支 · 兵器全亲和 · 1.8倍经验）",[["曜角太古真魔","🔥 独立 · 曜角太古真魔（1.8× · HP162+48Lv · 魔皇解放 · 渎圣克制）"]]]],t:[["无","无爵位（平民 / 自由冒险者）"],["纯血人族 · 帝国世俗贵族阶梯",[["荣誉骑士","荣誉骑士（勋爵 · 无封地）"],["男爵","帝国男爵（Baron · 边防开拓领）"],["子爵","帝国子爵（Viscount · 中环商道领）"],["伯爵","帝国伯爵（Count · 内环腹地领）"],["侯爵","帝国侯爵（Marquis · 战略重镇领）"],["公爵","帝国公爵（Duke · 圣都近郊/省领）"]]],["纯血圣裔 · 超然尊位",[["圣裔尊位（凌驾世俗百爵）","✨ 圣裔尊位（凌驾世俗百爵）"],["圣龙裔尊位（凌驾世俗百爵）","🐉✨ 圣龙裔尊位（圣·龙之子专属 · 人龙双眷）"]]],["绯红血族 · 吸血鬼独立爵位",[["吸血鬼·低阶血奴","🩸 吸血鬼·低阶血奴（苍月血契）"],["吸血鬼·新裔","🦇 吸血鬼·新裔（入门夜行者）"],["吸血鬼男爵","🦇 吸血鬼男爵（Lv.10+ · 上限15血奴）"],["吸血鬼子爵","🦇 吸血鬼子爵（Lv.16+ · 化蝠潜行）"],["吸血鬼伯爵","🩸 吸血鬼伯爵（Lv.22+ · 赐血初拥）"],["吸血鬼侯爵","🩸 吸血鬼侯爵（Lv.30+ · 夜行兵团）"],["绯月亲王","👑 绯月亲王 / 永夜真祖（Lv.38+）"]]],["非人四大势力与荒野尊位",[["暗影男爵","魔境 · 暗影男爵"],["暗影伯爵","魔境 · 暗影伯爵 / 永夜领主"],["魔境大公","魔境 · 魔境大公"],["龙庭客卿","龙庭 · 龙庭客卿"],["炎翼督军","龙庭 · 炎翼督军"],["王庭龙帅","龙庭 · 王庭龙帅"],["银叶巡林客","精灵 · 银叶巡林客"],["翡翠守护者","精灵 · 翡翠守护者"],["林海长老","精灵 · 林海长老"],["黑曜暗刃","地渊 · 黑曜暗刃"],["地渊主母","地渊 · 地渊主母/执政"],["暗月大公","地渊 · 暗月大公"],["圣原斥候","苍风 · 圣原斥候"],["千矛百夫长","苍风 · 千矛百夫长"],["风王备选领袖","苍风 · 风王备选领袖（罕世男人马）"],["苍风大族长","苍风 · 苍风大族长"],["潮汐护法","海渊 · 潮汐护法"],["珊瑚督领","海渊 · 珊瑚督领"],["海渊亲王","海渊 · 海渊亲王"],["巢穴头目","魔物 · 巢穴头目"],["荒野督军","魔物 · 荒野督军"],["荒野魔君","魔物 · 荒野魔君"]]],["苍穹星陨悬庭 · 云端尊位",[["白玉星民","星庭 · 白玉星民（星穹星裔）"],["巡天星卫","星庭 · 巡天星卫（星穹星裔）"],["观星大祭司","星庭 · 观星大祭司（星穹星裔）"],["云牧小羊","云牧 · 云牧小羊（浮绒云羊族）"],["云茶侍女","云牧 · 云茶侍女（浮绒云羊族）"],["首席云牧女仆","云牧 · 首席云牧女仆（浮绒云羊族）"]]],["炽渊炼狱 · 赤曜王庭爵位",[["灰烬契卫","🔥 炼狱 · 灰烬契卫（赤曜王庭勋卫）"],["赤曜男爵","🔥 炼狱 · 赤曜男爵（灰烬黑曜公馆领主）"],["炼狱伯爵","🔥 炼狱 · 炼狱伯爵（红黑城邦执政）"],["炼狱大公","🔥 炼狱 · 炼狱大公（女王直属王庭重臣）"]]]],o:[["","无帝国官职（纯爵位或自由身）"],["纯血骑士官职（佩·白狮骑士章）",[["见习侍从骑","一阶·见习侍从骑（Lv.3+ · 周俸50银）"],["帝国叙任骑士","二阶·帝国叙任骑士（Lv.8+ · 周俸2金）"],["城防十夫长","三阶·城防十夫长（Lv.12+ · 周俸4金）"],["骑士团百夫长","四阶·骑士团百夫长（Lv.18+ · 周俸10金）"],["军务参谋","五阶·军务参谋/副骑长（Lv.25+ · 周俸25金）"],["军团副帅","六阶·军团副帅/禁卫统领（Lv.32+ · 周俸60金）"],["帝国大骑士长","七阶·帝国大骑士长（Lv.42+ · 周俸150金）"]]],["四大官署文官线（配对应部门官徽）",[["见习书吏","一阶·见习书吏（周俸50银 · 天平印）"],["检控司员","二阶·检控司员（周俸3金 · 白石天平印）"],["检控副司长","三阶·检控副司长（周俸15金 · 白石天平印）"],["度支主事","二阶·度支主事/司员（周俸3金 · 金秤算尺徽）"],["度支副司长","三阶·度支副司长（周俸15金 · 金秤算尺徽）"],["宫廷典仪官","二阶·宫廷典仪官（周俸3金 · 金鸢尾礼杖徽）"],["典仪副院正","三阶·典仪副院正（周俸15金 · 金鸢尾礼杖徽）"],["魔导审计员","二阶·魔导审计员（周俸3金 · 星轨魔导印）"],["皇家审计副长","三阶·皇家审计副长（周俸15金 · 星轨魔导印）"],["帝国枢密大臣","四阶·大司长/枢密大臣（周俸70金 · 枢密官印）"]]],["刑狱与缉捕官职（铁棘塔共治 · 黑铁缉捕令）",[["铁棘见习刑官","一阶·铁棘见习刑官（Lv.3+ · 周俸60银 · 协管巡监）"],["帝国缉捕巡察官","三阶·帝国缉捕巡察官（Lv.12+ · 周俸5金 · 全境捕逃）"],["铁棘塔联席典狱长","五阶·铁棘塔联席典狱长（Lv.22+ · 周俸30金 · 与卡珊德拉共治）"]]]],eLand:[["","无（暂不选领地 / 庄园 / 自治领）"],["帝国封地庄园（限纯血人族 / 龙之子）",[["baron_west","🏰 晨露领·白石男爵庄园（西境开拓带｜含麦田草场+女仆长科莱特）"],["viscount_mid","🏰 银溪南岸·子爵商道庄园（中环｜含牧场酒坊+女仆长科莱特）"],["count_inner","👑 紫薇晴坡·伯爵大庄园（内环腹地｜含葡萄园战马场+女仆长科莱特）"],["holy_grant","✨ 白百合圣赐庄园（内环外缘｜圣职/圣·龙之子专属：圣辉堡+科莱特）"],["holydk_fort","🐉 圣焰龙堡大领（北线战略级｜圣·龙骑士专属：驯龙堡+骑士长）"]]],["全种族可选 · 化外领地",[["freehold_outland","🏕️ 灰风自由自治领（罗布尔西·疆域外｜Lv.1荒野哨寨·0皇室税·全种族可选）"]]]],eBiz:[["","无（暂不选商行 / 舰船 / 港口）"],["全种族可选 · 商行 / 舰船 / 独立海湾港口（商行与领地/血堡/龙巢/港口叠选触发联营+15%）",[["shop_mid","⚖️ 金穗微风商行（中环银溪渡｜Lv.1地方铺面·全种族可选）"],["guild_cross","💰 鎏金驼铃商行（跨区二阶商行｜商队护卫｜全种族可选）"],["port_bay","🌊 风帆荒湾（东海·法外荒礁湾｜Lv.1荒湾木栈·0皇室税·独立第7类港口）"],["ship_sloop","⚓ “星帆号”单桅武装快船（银锚湾｜12船员·2门弩炮｜全种族可选）"],["ship_brig","⚓ “破浪号”双桅武装商船（银锚湾｜30船员·6门弩炮｜全种族可选）"]]]],eSpec:[["","无（暂不选种族专属龙巢 / 血堡 / 魔巢）"],["极北纯血真龙 & 龙之子 · 龙巢领地（宝窟魔晶与龙眠）",[["drg_cliff","🐉 霜焰悬崖栖巢（极北雪线南崖｜一阶·悬崖栖巢·地热灵泉）"],["drg_keep","🐉 赤曜秘窟龙堡（赤焰王庭南崖｜二阶·秘窟龙堡·熔岩锻炉与孵育池）"]]],["绯红血族 · 暗夜血堡（周血税与地下血窖）",[["blood_manor","🦇 绯雾暗夜庄园（永夜血雾带｜男爵血堡·地下血窖）"]]],["魔物 / 魔物裔 / 荒野魔兽 · 专属魔巢（0皇室税·魔晶矿脉与黑窖）",[["monster_lair","👹 腐骨暗影魔窟（魔物专属魔巢｜Lv.1荒野魔窟·毒瘴菌圃+魔晶矿脉+陷阱迷道+黑窖 · 按种族自动适配巢域）"]]]],eShop:[["","无（暂不选独立门店 / 商店资产）"],["全智慧种族可选 · 6大独立门店资产（自有1阶免周租 · 叠选栏B商行自动享直供45%成本）",[["retail_smith","⚔️ 铁砧星火工坊（武器防具工坊｜中环商道·1阶自有｜修甲开刃与铭文急单）"],["retail_alch","🧪 翠露炼金魔药屋（炼金魔药屋｜中环商道·1阶自有｜药水合剂与佣兵周供）"],["retail_cafe","🍰 绯铃茶肆酒馆（甜点茶肆·特色酒馆｜中环商道·1阶自有｜稳健客流+风闻情报）"],["retail_lux","💍 星绸奇珍华服阁（奇珍饰品·华服裁缝阁｜中环商道·1阶自有｜高毛利镶宝礼服）"],["retail_mount","🐎 逐风坐骑驿坊（宠兽·坐骑驿坊｜中环商道·1阶自有｜马铠鞍具与战马寄养）"],["retail_pawn","🗝️ 锈铃暗巷典当行（暗巷杂货·黑市典当行｜罗布尔枢纽·1阶自有｜0商税孤品鉴宝）"]]]],m:[["","无初始坐骑 / 契约真龙"],["warhorse","🐎 逐风 · 边境军用战马（Lv.8 配熟皮马铠＋铁镫冲锋鞍·入坐骑栏）"],["heavyhorse","🐎 铁蹄 · 帝国重骑骏马（Lv.12 配锁子战马铠＋铁镫冲锋鞍·入坐骑栏）"],["nighthorse","🦇 绯翼夜魇战马（Lv.8 暗影夜兽·配黑曜马铠＋夜魇战鞍·入坐骑栏）"],["estelle","✨ 艾丝特尔 · 晨曦霜焰真龙[真龙]（Lv.20 契约伴侣·入伴侣栏·禁套鞍）"],["custom_dragon","🐉✨ 自捏契约真龙龙娘[真龙]（自定义姓名/7脉/职业/外貌性格·入伴侣栏·禁套鞍）"],["wyvern","🐉 霜翼 · 双足飞龙[亚龙]（Lv.12 飞行亚龙·配行军龙鞍·入坐骑栏）"],["drake","🦎 赤岩 · 岩甲地行龙[亚龙]（Lv.12 重装亚龙·配铁镫龙鞍·入坐骑栏）"],["flame","🔥 烬翼 · 绯焰飞龙王[亚龙]（Lv.18 精英亚龙·配秘银龙鞍·入坐骑栏）"]],c:[["","副职壹：无"],["forge","锻造铁匠（三轨皆可精进）"],["alchemy","炼金药剂师（三轨皆可精进）"],["enchant","附魔铭文师（三轨皆可精进）"],["tech","魔导技师（三轨皆可精进）"],["cook","荒野料理师（三轨皆可精进）"],["tailor","魔导裁缝（三轨皆可精进）"]],cl:[["0","一阶·见习(0/5)"],["1","二阶·匠师(0/10)"],["2","三阶·大师(0/15)"],["3","四阶·宗师(满阶)"]]};
function buildCfgDom(){
var rH=CFG_ROUTES.map(function(x){return '<div class="rcard'+(x[0]?' '+x[0]:'')+'" data-r="'+x[1]+'"><div class="rtag">'+x[2]+'</div><div class="rname">'+x[3]+'</div><div class="rdate"'+(x[1]==='racial'?' id="racialPreview"':'')+'>'+x[4]+'</div></div>';}).join('');
var pH=CFG_PBTNS.map(function(x){return '<button type="button" class="pbtn'+(x[0]?' '+x[0]:'')+'" data-p="'+x[1]+'">'+x[2]+'</button>';}).join('');
var sH=CFG_CHIPS.map(function(x){return '<span class="skchip" data-sk="'+x[0]+'">'+x[1]+'</span>';}).join('');
var c1H=mkOpts(CFG_SEL.c),clH=mkOpts(CFG_SEL.cl);
el('cfgBox').innerHTML='<div class="qb-back-bar"><span>⚙️ 当前：完整自由捏人（V8.6.2 · 猎魔人双剑五印 · 13资质20专长 · 副手五生态 · 炼狱五族）</span><div style="display:flex;gap:5px;flex-wrap:wrap;"><button type="button" class="qb-back-btn" id="openSaveDrawerBtn" style="border-color:#e6c065;color:#ffe699;">📂 命途存档与迁移</button><button type="button" class="qb-back-btn" id="backQuickBtn">💎 切回琉璃黄金剧本</button></div></div><div class="title">降 临 铭 刻</div><div class="line"></div><div class="arch-bar" id="archMigBar"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;"><span style="font-size:11px;color:#ffe082;font-weight:bold;">📂 命途存档与跨卡迁移（多档模板 / 旧档续玩 / 文件冷备合一）</span><div style="display:flex;gap:4px;flex-wrap:wrap;"><button type="button" class="arch-btn go" id="openVaultBarBtn">📂 打开存档迁移中心</button><button type="button" class="arch-btn" id="archExpBtn" style="display:none;">📤</button><button type="button" class="arch-btn" id="archImpBtn" style="display:none;">📥</button><input type="file" id="archFileInp" accept=".json,.txt" style="display:none;"></div></div><div id="archMigPanel" style="display:none;margin-top:6px;"><textarea id="archMigTxt" rows="3" placeholder="粘贴导出的【旅者初始档案】JSON或纯文本，勾选下方选项后点「✅ 执行导入」直写世界书并可选回填捏人表单..."></textarea><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:4px;font-size:10px;color:#d6c69c;"><label style="display:inline-flex;align-items:center;gap:3px;cursor:pointer;"><input type="checkbox" id="archChkWb" checked> 直写当前世界书</label><label style="display:inline-flex;align-items:center;gap:3px;cursor:pointer;"><input type="checkbox" id="archChkForm" checked> 回填下方表单</label><label style="display:inline-flex;align-items:center;gap:3px;cursor:pointer;"><input type="checkbox" id="archChkWh" checked> 恢复双仓/委任</label><button type="button" class="arch-btn ok" id="archDoImp">✅ 执行导入</button><button type="button" class="arch-btn" id="archPickFile">📂 选文件</button><button type="button" class="arch-btn" id="archCopyBtn">📋 复制文本</button></div><textarea id="archCarryTxt" rows="2" style="margin-top:5px;" placeholder="（选填·老档进度续接）可直接粘贴旧档最后一条 [StatusPanel]...[/StatusPanel] 或前情提要；新版导出 JSON 会自动带入，留空则按已导入的初始档案直接开局！"></textarea><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:5px;"><button type="button" class="arch-btn go" id="archResumeBtn">🚀 跳过捏人 · 凭已导入档案直接续玩（绝不覆盖世界书）</button></div><div id="archMigMsg" style="font-size:10px;color:#9be0a8;margin-top:4px;min-height:14px;"></div></div></div><div class="sec"><span>一、选择降临路线</span></div><div class="routes" id="routeBox">'+rH+'</div><label id="autoSendRow" style="display:none;align-items:center;gap:6px;margin-top:6px;font-size:11px;color:#c9a24a;cursor:pointer"><input type="checkbox" id="pAutoSend" checked style="width:auto;margin:0"><span id="autoSendTxt">降临后自动发送指令，让叙事者立即随机描写本族开场</span></label><div id="customStartBox" style="display:none;margin-top:7px;padding:8px;background:#16120b;border:1px solid #8a7243;border-radius:3px;"><div style="font-size:11px;color:#ffe082;font-weight:bold;margin-bottom:5px;">✨ 完全自定义开局设定（数值面板照下方选择，地点/时间/前身自由交给AI）</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px;"><div class="field"><label>开局地点（留空由AI定）</label><input type="text" id="pCustPlace" placeholder="例如：绯铃花海 / 寒镜雪洼 / 铃兰荫林 / 星月古井驿 / 琥珀盐泉村"></div><div class="field"><label>开局时间与天气</label><input type="text" id="pCustTime" value="银辉纪元412年11月7日(周日) · 17:40 · 晴"></div></div><div class="field"><label>自定义前身与开场情境（交给AI自由展开，可留空）</label><textarea id="pCustPlot" rows="2" placeholder="例如：我是一名刚变卖家产准备远航的落魄贵族，此刻正坐在码头酒馆听水手聊沉船传说..."></textarea></div></div><div class="sec"><span>二、基础面板设定</span><span>快捷预设</span></div><div class="presets" id="presetBox">'+pH+'</div><div class="stat-prev"><span style="color:#d96b5f" id="hpPrev">生命：100 / 100</span><span style="color:#6ba4d9" id="mpPrev">魔力：15 / 15</span></div><div class="grid2"><div class="field"><label>旅者姓名</label><input type="text" id="pName" placeholder="留空沿用人设卡"></div><div class="field"><label>初始等级 <span id="expHint">需 10 EXP</span></label><input type="number" id="pLv" min="1" max="100" value="1"></div><div class="field" style="grid-column:1/-1"><label>种族血脉 <span>圣职/圣龙骑仅限纯血人族</span></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px"><select id="pRaceSel">'+mkOpts(CFG_SEL.r)+'</select><input type="text" id="pRace" value="纯血人族" placeholder="如：雪狐裔 / 红龙裔[真龙]"></div></div><div class="field"><label>认证职业</label><select id="pJob">'+mkOpts(CFG_SEL.j)+'</select></div><div class="field"><label>财富 <span>金 / 银</span></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><input type="number" id="pGold" min="0" max="100000" value="0" title="金币上限 100,000"><input type="number" id="pSilver" min="0" max="99" value="0" title="银币 0–99（满100自动进位1金）"></div></div><div class="field" id="raceSynBox" style="grid-column:1/-1;background:#141009;border:1px dashed #4a3d26;border-radius:3px;padding:4px 7px;font-size:10px;line-height:1.45;color:#bfb086;"></div><div class="field" style="grid-column:1/-1"><label>职业分支专精 <span id="branchHint">Lv.5 起生效 · 战斗面板自动结算克制链</span></label><select id="pBranch" disabled><option value="">未分化（Lv.5起可择定）</option></select></div><div class="field" style="grid-column:1/-1"><label>先天资质烙印 <span>V4.5轻量构筑 · 区分凡骨/天才/天骄</span></label><select id="pApt"><option value="">无先天资质（纯白板，游历自行领悟）</option><option value="【资质】凡骨">【资质】凡骨（专长上限+1 → 可装5枚专长）</option><option value="【资质】磐石铁骨">【资质】磐石铁骨（护盾+15%｜减伤+6%）</option><option value="【资质】星辉魔导脉">【资质】星辉魔导脉（施法-15%MP｜每回合回5%MP）</option><option value="【资质】影隼灵瞳">【资质】影隼灵瞳（暴击+12%｜常驻闪避+8%）</option><option value="【资质】狂血战魂">【资质】狂血战魂（每损10%HP全伤+5%｜上限+45%）</option><option value="【资质】命运眷顾者">【资质】命运眷顾者（暴击/闪避/控场各+6%）</option><optgroup label="── V7.9.0 奇诡异禀（正负双面共存·极具扮演趣味） ──"><option value="【资质】三只手">【资质】三只手（正：先手+12%·搜刮+25%·首击顺手窃金｜负：守序警惕·重甲罚翻倍）</option><option value="【资质】夜行孤蝠">【资质】夜行孤蝠（正：夜间/地下伤+15%·闪+10%·回蓝5%｜负：白昼露天伤-10%·闪-6%）</option><option value="【资质】试药怪胎">【资质】试药怪胎（正：免常规毒·喝药+30%｜负：受治疗术回血-20%）</option><option value="【资质】魔力过载脉">【资质】魔力过载脉（正：法咒伤+18%·法暴+8%｜负：≥18MP 20%反噬-5%HP换下击必暴）</option><option value="【资质】嗜痛狂徒">【资质】嗜痛狂徒（正：受击18%转护盾+回6%MP｜负：闪避率锁死0%）</option><option value="【资质】铜臭嗅觉">【资质】铜臭嗅觉（正：跑商/门店+15%·搜刮金币+20%｜负：最大生命-8%）</option><option value="【资质】花言巧语">【资质】花言巧语（正：剧情说服/议价/好感+25%｜负：物理直伤-8%）</option></optgroup></select></div><div class="field" style="grid-column:1/-1"><label><span id="wFieldLbl">初始武器（规范品阶＋可选附魔）</span> <span id="wStatHint">倍率×0.8</span></label><input type="text" id="pWeapon" value="空手" placeholder="例如：【精铸】冷锻长剑（烈焰）"><div class="ghelp"><div class="ghrow"><select id="wTier"><option value="">空手/无前缀</option><option value="【凡铁】">【凡铁】×1.0(0槽)</option><option value="【精铸】">【精铸】×1.25(1槽)</option><option value="【魔导】">【魔导】×1.5(2槽)</option><option value="【史诗】">【史诗】×1.8(3槽)</option></select><select id="wEx"><option value="">参考武器范例（跨职自动灰禁）...</option><option value="【凡铁】制式铁剑">[战/龙骑] 凡铁·制式铁剑</option><option value="【凡铁】猎手长弓">[游] 凡铁·猎手长弓</option><option value="【凡铁】防身短匕">[刺] 凡铁·防身短匕</option><option value="【凡铁】白木法杖">[法/咒/祭] 凡铁·白木法杖</option><option value="【凡铁】猎魔钢剑">[🐺猎魔人·钢剑] 凡铁·猎魔钢剑（斩人/亚人/野兽）</option><option value="【精铸】猎魔钢剑">[🐺猎魔人·钢剑] 精铸·猎魔钢剑（配第二槽银剑·不占副手）</option><option value="【魔导】狼派猎魔钢剑">[🐺猎魔人·钢剑] 魔导·狼派猎魔钢剑</option><option value="【史诗】陶森特猎魔钢剑">[🐺猎魔人·钢剑] 史诗·陶森特猎魔钢剑</option><option value="【精铸】冷锻长剑">[战/龙骑] 精铸·冷锻长剑</option><option value="【精铸】影钢双匕">[刺] 精铸·影钢双匕</option><option value="【精铸】发条连发手弩">[游/刺] 精铸·发条连发手弩</option><option value="【精铸】银叶灵音竖琴">[祭] 精铸·银叶灵音竖琴</option><option value="【精铸】猎血秘银折刃剑">[战/猎魔] 精铸·猎血秘银折刃剑</option><option value="【精铸】猎血秘银双短匕">[刺·猎血] 精铸·猎血秘银双短匕</option><option value="【魔导】双管银弹手铳">[游·猎血] 魔导·双管银弹手铳</option><option value="【魔导】灼炎重剑">[战/龙骑] 魔导·灼炎重剑</option><option value="【魔导】疾风银叶长弓">[游] 魔导·疾风银叶长弓</option><option value="【魔导】星辉秘银杖">[法/咒/祭] 魔导·星辉秘银杖</option><option value="【魔导】晨曦圣焰骑枪">[战/龙骑] 魔导·晨曦圣焰骑枪</option><option value="【史诗】龙炎裁决大剑">[战/龙骑] 史诗·龙炎裁决大剑</option><option value="【凡铁】苍原长矛">[人马/战] 凡铁·苍原长矛</option><option value="【精铸】苍风骑枪">[人马/战/龙骑] 精铸·苍风骑枪</option><option value="【精铸】破甲战戟">[人马/战/龙骑] 精铸·破甲战戟</option><option value="【精铸】疾风钢蹄">[人马天生] 精铸·疾风钢蹄</option><option value="【魔导】苍穹裂风长矛">[人马/战/龙骑] 魔导·苍穹裂风长矛</option><option value="【史诗】奔雷风王长矛">[人马/战/龙骑] 史诗·奔雷风王长矛</option></select></div><div class="echips" id="wEnchChips"><span class="echip" data-we="锋锐">锋锐</span><span class="echip" data-we="贯穿">贯穿</span><span class="echip" data-we="烈焰">烈焰</span><span class="echip" data-we="极寒">极寒</span><span class="echip" data-we="破魔">破魔</span><span class="echip" data-we="银辉蚀血">银辉蚀血</span><span class="echip" data-we="炽昼封蝠">炽昼封蝠</span><span class="echip" data-we="震荡">震荡</span><span class="echip" data-we="气旋横扫">气旋横扫</span><span class="echip" data-we="嗜血饮刃">嗜血饮刃</span><span class="echip" data-we="汲蓝">汲蓝</span><span class="echip" data-we="以太自愈">以太自愈</span></div></div></div><div class="field" id="weapon2Field" style="grid-column:1/-1;opacity:0.48"><label>🥈 第二武器 · 猎魔银剑（仅猎魔人启用 · 不占副手） <span id="w2StatHint">仅猎魔人职业专属（已灰禁）</span></label><input type="text" id="pWeapon2" value="无" placeholder="仅猎魔人启用 · 例如：【精铸】猎魔银剑（银辉蚀血）" disabled><div class="ghelp" id="w2HelpBox"><div class="ghrow"><select id="w2Tier" disabled><option value="">无银剑</option><option value="【凡铁】">【凡铁】×1.0(0槽)</option><option value="【精铸】">【精铸】×1.25(1槽)</option><option value="【魔导】">【魔导】×1.5(2槽)</option><option value="【史诗】">【史诗】×1.8(3槽)</option></select><select id="w2Ex" disabled><option value="">选择猎魔银剑范例（战中0回合切换）...</option><option value="【凡铁】猎魔银剑">[🐺猎魔人·银剑] 凡铁·猎魔银剑（斩魔物/血族/不死/龙+35%）</option><option value="【精铸】猎魔银剑">[🐺猎魔人·银剑] 精铸·猎魔银剑（银毒抑愈2T）</option><option value="【魔导】狼派猎魔银剑">[🐺猎魔人·银剑] 魔导·狼派猎魔银剑</option><option value="【魔导】猫派轻锋银剑">[🐺猎魔人·银剑] 魔导·猫派轻锋银剑</option><option value="【魔导】狮鹫符文银剑">[🐺猎魔人·银剑] 魔导·狮鹫符文银剑</option><option value="【魔导】熊派重脊银剑">[🐺猎魔人·银剑] 魔导·熊派重脊银剑</option><option value="【史诗】湖女银剑">[🐺猎魔人·银剑] 史诗·湖女银剑（亚隆戴特）</option></select></div><div class="echips" id="w2EnchChips"><span class="echip dis" data-w2e="锋锐">锋锐</span><span class="echip dis" data-w2e="贯穿">贯穿</span><span class="echip dis" data-w2e="烈焰">烈焰</span><span class="echip dis" data-w2e="极寒">极寒</span><span class="echip dis" data-w2e="破魔">破魔</span><span class="echip dis" data-w2e="银辉蚀血">银辉蚀血</span><span class="echip dis" data-w2e="炽昼封蝠">炽昼封蝠</span><span class="echip dis" data-w2e="震荡">震荡</span><span class="echip dis" data-w2e="气旋横扫">气旋横扫</span><span class="echip dis" data-w2e="嗜血饮刃">嗜血饮刃</span><span class="echip dis" data-w2e="汲蓝">汲蓝</span><span class="echip dis" data-w2e="以太自愈">以太自愈</span></div></div></div><div class="field" id="offhandField" style="grid-column:1/-1"><label>🛡️ 初始副手 / 盾牌 / 猎魔人法印（猎魔双剑不占副手 · 双手武器自动灰禁） <span id="oStatHint">未持副手</span></label><input type="text" id="pOffhand" value="无" placeholder="例如：【精铸】狼派五印徽记 或 【精铸】白狮精钢鸢盾"><div class="ghelp" id="oHelpBox"><div class="ghrow"><select id="oTier"><option value="">无（不持副手）</option><option value="【凡铁】">【凡铁】400池 / 法印+8%</option><option value="【精铸】">【精铸】1000池 / 法印+16%</option><option value="【魔导】">【魔导】2200池 / 法印+28%</option><option value="【史诗】">【史诗】4500池 / 法印+42%</option><option value="【狱】">【狱】6500池 / 法印+50%</option></select><select id="oEx"><option value="">选择参考副手（法印 / 盾牌 / 双刃 / 法典）...</option><option value="无">无（清空副手）</option><option value="【精铸】狼派五印徽记（五印共振）">[🐺猎魔人·法印·精铸] 狼派五印徽记（五印强度+16%）</option><option value="【魔导】狮鹫五印法焦（伊格尼）">[🐺猎魔人·法印·魔导] 狮鹫五印法焦（法印+28%·伊格尼专精）</option><option value="【魔导】熊派五印法焦（昆恩）">[🐺猎魔人·法印·魔导] 熊派五印法焦（法印+28%·昆恩专精）</option><option value="【史诗】凯尔莫罕五印徽记（五印共振）">[🐺猎魔人·法印·史诗] 凯尔莫罕五印徽记（法印+42%）</option><option value="【精铸】影钢副手短剑">[精铸·双持短刃·连携27%·双刃合击]</option><option value="【魔导】星辉双持短刃（极寒）">[魔导·双持短刃·极寒跨属连招]</option><option value="【精铸】发条连发手弩">[精铸·副手轻弩·冷枪断咏]</option><option value="【精铸】星纹魔导书">[精铸·副手法器·法疗+9%·省蓝10%]</option><option value="【魔导】星辉秘法典">[魔导·副手法器·法疗+11%·法典回流]</option><option value="【凡铁】制式铁木圆盾">[凡铁·圆盾·320池] 制式铁木圆盾（弹反+10%·反40%）</option><option value="【凡铁】边防铁鸢盾">[凡铁·鸢盾·400池] 边防铁鸢盾（均衡·反35%）</option><option value="【凡铁】哨塔重木塔盾">[凡铁·塔盾·540池] 哨塔重木塔盾（破防留60%）</option><option value="【精铸】精钢圆盾">[精铸·圆盾·800池] 精钢圆盾（附举盾撞击）</option><option value="【精铸】白狮精钢鸢盾">[精铸·鸢盾·1000池] 白狮精钢鸢盾（附举盾撞击）</option><option value="【精铸】铁砧重铁塔盾">[精铸·塔盾·1350池] 铁砧重铁塔盾（破防留60%）</option><option value="【魔导】月影秘银圆盾">[魔导·圆盾·1760池] 月影秘银圆盾（弹反+10%·护盾墙）</option><option value="【魔导】秘银星辉鸢盾">[魔导·鸢盾·2200池] 秘银星辉鸢盾（附星辉护盾墙）</option><option value="【魔导】圣辉壁垒塔盾">[魔导·塔盾·2970池] 圣辉壁垒塔盾（附星辉护盾墙）</option><option value="【史诗】龙鳞圣壁塔盾">[史诗·塔盾·6075池] 龙鳞圣壁塔盾（附不动圣壁）</option><option value="【狱】焦铜熔炉壁垒盾">[狱·塔盾·8775池] 焦铜熔炉壁垒盾（附熔炉焦盾震）</option></select></div><div class="echips" id="oEnchChips"><span class="echip" data-oe="反震壁垒">反震壁垒</span><span class="echip" data-oe="协奏共鸣">协奏共鸣</span><span class="echip" data-oe="烈焰">烈焰</span><span class="echip" data-oe="极寒">极寒</span><span class="echip" data-oe="坚壁">坚壁</span><span class="echip" data-oe="荆棘">荆棘</span><span class="echip" data-oe="偏折">偏折</span><span class="echip" data-oe="以太自愈">以太自愈</span></div></div></div><div class="field" style="grid-column:1/-1"><label><span id="aFieldLbl">初始防具（规范品阶＋可选附魔）</span> <span id="aStatHint">减伤0%</span></label><input type="text" id="pArmor" value="无" placeholder="例如：【精铸】精钢半身甲（坚壁）"><div class="ghelp"><div class="ghrow"><select id="aTier"><option value="">无（不穿防具）</option><option value="【凡铁】">【凡铁】25%(0槽)</option><option value="【精铸】">【精铸】45%(1槽)</option><option value="【魔导】">【魔导】60%(2槽)</option><option value="【史诗】">【史诗】75%(3槽)</option></select><select id="aEx"><option value="">参考防具范例...</option><option value="【凡铁】硬皮猎装">凡铁·硬皮猎装</option><option value="【精铸】精钢半身甲">精铸·精钢半身甲</option><option value="【精铸】霜鬃御寒狼皮甲">精铸·霜鬃御寒狼皮甲</option><option value="【精铸】暗影潜行斗篷">精铸·暗影潜行斗篷</option><option value="【精铸】月光亚麻法袍">精铸·月光亚麻法袍</option><option value="【魔导】亚龙鳞重战甲">魔导·亚龙鳞重战甲</option><option value="【魔导】暗夜蛛丝战衣">魔导·暗夜蛛丝战衣</option><option value="【凡铁】苍原风纹轻胸甲">[人马/战] 凡铁·苍原风纹轻胸甲</option><option value="【精铸】青铜风纹半身胸甲">[人马/战] 精铸·青铜风纹半身胸甲</option><option value="【史诗】星辉银叶王袍">史诗·星辉银叶王袍</option></select></div><div class="echips" id="aEnchChips"><span class="echip" data-ae="坚壁">坚壁</span><span class="echip" data-ae="炎抗">炎抗</span><span class="echip" data-ae="御寒">御寒</span><span class="echip" data-ae="偏折">偏折</span><span class="echip" data-ae="荆棘">荆棘</span><span class="echip" data-ae="疾步迅影">疾步迅影</span><span class="echip" data-ae="魔导汲盾">魔导汲盾</span><span class="echip" data-ae="净毒">净毒</span><span class="echip" data-ae="炽昼封蝠">炽昼封蝠</span><span class="echip" data-ae="以太自愈">以太自愈</span></div></div></div><div class="field" id="bardingField" style="grid-column:1/-1"><label>专属马铠（仅人马族可用·护住两腿间腹躯） <span id="bStatHint">非人马族灰禁</span></label><input type="text" id="pBarding" value="无" placeholder="仅人马族可用，例如：【精铸】锁子战马铠（疾步迅影）" disabled><div class="ghelp" id="bHelpBox"><div class="ghrow"><select id="bTier" disabled><option value="">无马铠</option><option value="【凡铁】">【凡铁】25%(0槽)</option><option value="【精铸】">【精铸】45%(1槽)</option><option value="【魔导】">【魔导】60%(2槽)</option><option value="【史诗】">【史诗】75%(3槽)</option></select><select id="bEx" disabled><option value="">参考人马专属马铠...</option><option value="【凡铁】熟皮铁片马铠">凡铁·熟皮铁片马铠</option><option value="【精铸】锁子战马铠">精铸·锁子战马铠</option><option value="【精铸】苍原风纹软马铠">精铸·苍原风纹软马铠</option><option value="【魔导】逐风秘银重马铠">魔导·逐风秘银重马铠</option><option value="【魔导】苍原誓约织锦马铠">魔导·苍原誓约织锦马铠</option><option value="【史诗】圣辉龙鳞重马铠">史诗·圣辉龙鳞重马铠</option><option value="【史诗】黑曜风王重马铠">史诗·黑曜风王重马铠</option></select></div><div class="echips" id="bEnchChips"><span class="echip" data-be="坚壁">坚壁</span><span class="echip" data-be="炎抗">炎抗</span><span class="echip" data-be="御寒">御寒</span><span class="echip" data-be="偏折">偏折</span><span class="echip" data-be="荆棘">荆棘</span><span class="echip" data-be="轻身">轻身</span><span class="echip" data-be="净毒">净毒</span><span class="echip" data-be="以太自愈">以太自愈</span></div></div></div><div class="field" id="accField" style="grid-column:1/-1"><label>初始饰品（双槽独立自选 · 同部位互斥 · 金属托可镶宝石） <span id="jConflictHint" style="color:#9be0a8;">双槽可用</span></label><div style="display:grid;grid-template-columns:1fr;gap:6px;margin-top:3px;"><div style="background:#100d08;border:1px solid #3a2f1d;border-radius:3px;padding:6px 7px;"><div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#e3c16f;margin-bottom:3px;"><span>💍 饰品壹（槽位 1）</span><span id="jStatHint1" style="color:#a6956c;">未佩戴</span></div><input type="text" id="pAcc1" value="无" placeholder="例如：【精铸】赤铜战戒（镶:红宝石）"><div class="ghelp"><div class="ghrow"><select id="jEx1"><option value="">选择参考饰品（点击填入）...</option><option value="无">无（清空该槽）</option><option value="【凡铁】粗铜护戒">[凡铁·0槽·戒指] 粗铜护戒（+3%HP）</option><option value="【凡铁】素银风铃脚链">[凡铁·0槽·脚链] 素银风铃脚链（+3%闪避）</option><option value="【凡铁】白木祈祷坠">[凡铁·0槽·项链] 白木祈祷坠（+5%回蓝）</option><option value="【精铸】赤铜战戒">[精铸·1槽·戒指] 赤铜战戒（物攻+6%）</option><option value="【精铸】银叶护符">[精铸·1槽·项链] 银叶护符（受疗+10%）</option><option value="【精铸】白百合银链">[精铸·1槽·项链] 白百合银链（护盾+8%）</option><option value="【精铸】猎血银耳坠">[精铸·1槽·耳环] 猎血银耳坠（暗夜+8%）</option><option value="【精铸】影步脚链">[精铸·0槽·脚链] 影步脚链（闪避+6%）</option><option value="【魔导】星辉秘银戒">[魔导·2槽·戒指] 星辉秘银戒（全伤+6%）</option><option value="【魔导】星液琉璃坠">[魔导·2槽·项链] 星液琉璃坠（回蓝+4%·闪+5%）</option><option value="【魔导】血月红玉吊坠">[魔导·2槽·项链] 血月红玉吊坠（吸血+8%）</option><option value="【魔导】星轨魔导耳环">[魔导·2槽·耳环] 星轨魔导耳环（施法-10%MP）</option><option value="【魔导】霜狼牙战环">[魔导·2槽·胸针/手环] 霜狼牙战环（暴击+8%）</option><option value="【魔导】苍风银铃脚链">[魔导·0槽·脚链] 苍风银铃脚链（闪+8%·赶路-15%）</option><option value="【史诗】龙心秘银王冠">[史诗·3槽·发冠] 龙心秘银王冠（全伤+12%）</option><option value="【史诗】深海星泪项链">[史诗·3槽·项链] 深海星泪项链（水息+盾15%）</option><option value="【史诗】白荆棘圣誓戒">[史诗·3槽·戒指] 白荆棘圣誓戒（破魔+15%）</option><option value="【史诗】暗月黑曜胸针">[史诗·3槽·胸针] 暗月黑曜胸针（破甲+12%·暴+6%）</option><option value="【史诗】翡翠星叶戒">[史诗·3槽·戒指] 翡翠星叶戒（自然法伤+12%·受疗+10%）</option><option value="【史诗】狮心圣辉冠">[史诗·3槽·发冠] 狮心圣辉冠（全伤+12%·护盾+12%）</option></select></div><div class="echips" id="jGemChips1"><span class="echip" data-gem="红宝石">🔴红宝石</span><span class="echip" data-gem="蓝宝石">🔵蓝宝石</span><span class="echip" data-gem="绿宝石">🟢绿宝石</span><span class="echip" data-gem="紫水晶">🟣紫水晶</span><span class="echip" data-gem="黄玉">🟡黄玉</span><span class="echip" data-gem="月长石">🌙月长石</span><span class="echip" data-gem="黑曜石">⚫黑曜石</span><span class="echip" data-gem="星辉钻">✨星辉钻</span></div></div></div><div style="background:#100d08;border:1px solid #3a2f1d;border-radius:3px;padding:6px 7px;"><div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#e3c16f;margin-bottom:3px;"><span>💍 饰品贰（槽位 2 · 须与槽位 1 不同部位）</span><span id="jStatHint2" style="color:#a6956c;">未佩戴</span></div><input type="text" id="pAcc2" value="无" placeholder="例如：【精铸】白百合银链（镶:绿宝石）"><div class="ghelp"><div class="ghrow"><select id="jEx2"><option value="">选择参考饰品（点击填入）...</option><option value="无">无（清空该槽）</option><option value="【凡铁】粗铜护戒">[凡铁·0槽·戒指] 粗铜护戒（+3%HP）</option><option value="【凡铁】素银风铃脚链">[凡铁·0槽·脚链] 素银风铃脚链（+3%闪避）</option><option value="【凡铁】白木祈祷坠">[凡铁·0槽·项链] 白木祈祷坠（+5%回蓝）</option><option value="【精铸】赤铜战戒">[精铸·1槽·戒指] 赤铜战戒（物攻+6%）</option><option value="【精铸】银叶护符">[精铸·1槽·项链] 银叶护符（受疗+10%）</option><option value="【精铸】白百合银链">[精铸·1槽·项链] 白百合银链（护盾+8%）</option><option value="【精铸】猎血银耳坠">[精铸·1槽·耳环] 猎血银耳坠（暗夜+8%）</option><option value="【精铸】影步脚链">[精铸·0槽·脚链] 影步脚链（闪避+6%）</option><option value="【魔导】星辉秘银戒">[魔导·2槽·戒指] 星辉秘银戒（全伤+6%）</option><option value="【魔导】星液琉璃坠">[魔导·2槽·项链] 星液琉璃坠（回蓝+4%·闪+5%）</option><option value="【魔导】血月红玉吊坠">[魔导·2槽·项链] 血月红玉吊坠（吸血+8%）</option><option value="【魔导】星轨魔导耳环">[魔导·2槽·耳环] 星轨魔导耳环（施法-10%MP）</option><option value="【魔导】霜狼牙战环">[魔导·2槽·胸针/手环] 霜狼牙战环（暴击+8%）</option><option value="【魔导】苍风银铃脚链">[魔导·0槽·脚链] 苍风银铃脚链（闪+8%·赶路-15%）</option><option value="【史诗】龙心秘银王冠">[史诗·3槽·发冠] 龙心秘银王冠（全伤+12%）</option><option value="【史诗】深海星泪项链">[史诗·3槽·项链] 深海星泪项链（水息+盾15%）</option><option value="【史诗】白荆棘圣誓戒">[史诗·3槽·戒指] 白荆棘圣誓戒（破魔+15%）</option><option value="【史诗】暗月黑曜胸针">[史诗·3槽·胸针] 暗月黑曜胸针（破甲+12%·暴+6%）</option><option value="【史诗】翡翠星叶戒">[史诗·3槽·戒指] 翡翠星叶戒（自然法伤+12%·受疗+10%）</option><option value="【史诗】狮心圣辉冠">[史诗·3槽·发冠] 狮心圣辉冠（全伤+12%·护盾+12%）</option></select></div><div class="echips" id="jGemChips2"><span class="echip" data-gem="红宝石">🔴红宝石</span><span class="echip" data-gem="蓝宝石">🔵蓝宝石</span><span class="echip" data-gem="绿宝石">🟢绿宝石</span><span class="echip" data-gem="紫水晶">🟣紫水晶</span><span class="echip" data-gem="黄玉">🟡黄玉</span><span class="echip" data-gem="月长石">🌙月长石</span><span class="echip" data-gem="黑曜石">⚫黑曜石</span><span class="echip" data-gem="星辉钻">✨星辉钻</span></div></div></div></div></div><div class="field" style="grid-column:1/-1"><label>帝国爵位 / 尊位 <span id="titleHint">世俗爵位仅限纯血人族 · 圣职自动凌驾百爵</span></label><select id="pTitle">'+mkOpts(CFG_SEL.t)+'</select></div><div class="field" id="drgTitleWrap" style="grid-column:1/-1;display:none"><label>🐉 龙庭第二尊位（龙之子双爵位专属） <span>与上方人族爵位/圣龙裔尊位并列展示</span></label><select id="pDrgTitle"><option value="">无（暂不兼领龙庭尊位）</option><option value="龙庭客卿">龙庭客卿</option><option value="炎翼督军">炎翼督军</option><option value="王庭龙帅">王庭龙帅</option></select></div><div class="field" style="grid-column:1/-1"><label>帝国官职与官徽自选 <span id="officeHint">纯血人族与普通龙之子可选（非圣职/非猎魔人） · 自动配发常佩官徽</span></label><select id="pOffice">'+mkOpts(CFG_SEL.o)+'</select></div><div class="field" style="grid-column:1/-1"><label>初始不动资产 · 四栏独立多选（每栏至多选一 · 跨产叠选享联营+15% / 商行直供门店） <span id="estateHint">可自由组合领地/商行/专属大本营/独立商店 · 按种族自动灰禁不符栏位</span></label><div class="est3-grid"><div class="est3-col"><div class="est3-lbl">🏰 栏A · 帝国庄园 / 化外自治领</div><select id="pEstLand">'+mkOpts(CFG_SEL.eLand)+'</select></div><div class="est3-col"><div class="est3-lbl">⚖️ 栏B · 商行 / 舰船 / 港口</div><select id="pEstBiz">'+mkOpts(CFG_SEL.eBiz)+'</select></div><div class="est3-col"><div class="est3-lbl">🐉 栏C · 龙巢 / 血堡 / 魔巢大本营</div><select id="pEstSpec">'+mkOpts(CFG_SEL.eSpec)+'</select></div><div class="est3-col"><div class="est3-lbl">🏪 栏D · 独立门店 / 商店资产（直连 🏪 门店经营面板）</div><select id="pEstShop">'+mkOpts(CFG_SEL.eShop)+'</select></div></div><div id="estStartWrap" style="display:none;margin-top:5px;"><div class="est3-lbl" style="color:#ffe082;">📍 多资产开场落脚点（资产开场时从此地启程，其余已选资产全部同步入账）</div><select id="pEstStart"></select></div></div><div class="field" style="grid-column:1/-1"><label>初始坐骑 / 契约真龙 <span id="mountHint">战马/亚龙入/坐骑栏 · 真龙入/伴侣栏</span></label><select id="pMount">'+mkOpts(CFG_SEL.m)+'</select><div id="customDrgBox" class="cdrg-box"><div class="cdrg-hd"><span>🐉✨ 定制你的契约真龙龙娘（入 /伴侣 栏 · 战中龙化可登背合击）</span><span style="font-size:9px;color:#b8aa88;">自动按血脉配武装与技能</span></div><div class="cdrg-grid"><div><label style="font-size:10px;">龙娘姓名</label><input id="cdName" value="琉璃" placeholder="如：琉璃 / 绯夜 / 霜华"></div><div><label style="font-size:10px;">人形表观年龄 / 等级(10-60)</label><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;"><input id="cdAge" value="19岁" placeholder="19岁"><input id="cdLv" type="number" min="10" max="60" value="20"></div></div><div><label style="font-size:10px;">纯血真龙血脉</label><select id="cdBlood"><option value="辉金霜焰龙裔[真龙]">辉金霜焰（红×白双脉·25×）</option><option value="炽焰红龙裔[真龙]">炽焰红龙裔（熔炎强攻）</option><option value="霜雪白龙裔[真龙]">霜雪白龙裔（寒霜守护）</option><option value="暗雷黑龙裔[真龙]">暗雷黑龙裔（紫雷破甲）</option><option value="雷炎熔穹龙裔[真龙]">雷炎熔穹（红×黑双脉·25×）</option><option value="极夜冰雷龙裔[真龙]">极夜冰雷（白×黑双脉·25×）</option><option value="深渊堕落魔龙[真龙]">深渊堕落魔龙（暗焰吸血·30×）</option></select></div><div><label style="font-size:10px;">人形职业与分支</label><select id="cdJob"><option value="法师（秘法护阵）">法师（秘法护阵 · 龙息+护盾）</option><option value="法师（元素轰炸）">法师（元素轰炸 · 极高群爆）</option><option value="战士（重刃破甲）">战士（重刃破甲 · 巨剑霸道）</option><option value="战士（灵巧轻刃）">战士（灵巧轻刃 · 迅捷剑舞）</option><option value="祭司（晨曦纯愈）">祭司（晨曦纯愈 · 奶盾辅助）</option><option value="刺客（暗影绝杀）">刺客（暗影绝杀 · 隐袭爆发）</option><option value="游侠（苍穹狙击）">游侠（苍穹狙击 · 远距穿甲）</option><option value="咒术师（血魅惑心）">咒术师（血魅惑心 · 吸血控场）</option></select></div><div class="full"><label style="font-size:10px;">外貌特征（发色 / 瞳色 / 龙角 / 穿搭）</label><input id="cdLook" value="星银长发、澄澈龙瞳、流光龙角、织金轻纱战裙" placeholder="自由描述你心仪的龙娘外貌"></div><div><label style="font-size:10px;">性格内核</label><select id="cdPers"><option value="傲娇护短·嘴硬心软">傲娇护短 · 嘴硬心软</option><option value="高冷御姐·唯独对你温柔">高冷御姐 · 唯独对你温柔</option><option value="三无冷萌·呆萌黏人">三无冷萌 · 呆萌黏人</option><option value="元气直球·护食爱撒娇">元气直球 · 护食爱撒娇</option><option value="病娇偏执·极度占有欲">病娇偏执 · 极度占有欲</option></select></div><div><label style="font-size:10px;">羁绊来历补充（选填）</label><input id="cdPersNote" value="" placeholder="如：自幼相伴 / 战火定契"></div></div></div></div><div class="field" style="grid-column:1/-1"><label>工艺副职（胸前胸徽） <span id="craftHint">左胸佩戴 · 至多兼修两门</span></label><div style="display:flex;flex-direction:column;gap:5px"><div style="display:grid;grid-template-columns:1.35fr 1fr;gap:5px"><select id="pCraft1">'+c1H+'</select><select id="pCraft1Lv" disabled>'+clH+'</select></div><div style="display:grid;grid-template-columns:1.35fr 1fr;gap:5px"><select id="pCraft2">'+c1H.replace('副职壹：无','副职贰：无')+'</select><select id="pCraft2Lv" disabled>'+clH+'</select></div></div></div><div style="grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:5px"><div class="field"><label>人族 <span id="repHHint">默默无闻</span></label><input type="number" id="pRepH" min="-100" max="100" value="0"></div><div class="field"><label>龙族 <span id="repDHint">默默无闻</span></label><input type="number" id="pRepD" min="-100" max="100" value="0"></div><div class="field"><label>魔族 <span id="repMHint">默默无闻</span></label><input type="number" id="pRepM" min="-100" max="100" value="0"></div><div class="field"><label>商界 <span id="repCHint">默默无闻</span></label><input type="number" id="pRepC" min="-100" max="100" value="0"></div><div class="field"><label style="color:#ff8a7a;">🔥 炼狱 <span id="repIHint">默默无闻</span></label><input type="number" id="pRepI" min="-100" max="100" value="0"></div></div></div><div class="sec"><span>三、技能、行囊与专属背景</span></div><div class="field" style="margin-bottom:6px"><label>初始技能 <span style="display:inline-flex;align-items:center;gap:4px;"><button type="button" id="skAutoBtn" style="cursor:pointer;font-size:9px;padding:1px 6px;border-radius:3px;border:1px solid #c9a24a;background:#261d0f;color:#ffe680;">⚡ 按当前等级重置技能</button></span></label><input type="text" id="pSkills" value="【基础】全力挥击(3MP)"><div class="skchips" id="skillChips">'+sH+'</div></div><div class="field" style="margin-bottom:6px"><label>初始战斗专长（可选） <span id="ftCntHint">已选 0/4 枚 · 凡骨限5枚</span></label><input type="text" id="pFeats" placeholder="留空则从零游历搜集，或点下方标签体验"><div class="skchips" id="featChips"><span class="skchip" data-ft="【专长】以盾为刃">+以盾为刃</span><span class="skchip" data-ft="【专长】铁壁弹反">+铁壁弹反</span><span class="skchip" data-ft="【专长】元素庇护盾">+元素庇护盾</span><span class="skchip" data-ft="【专长】极速二连">+极速二连</span><span class="skchip" data-ft="【专长】致命要害">+致命要害</span><span class="skchip" data-ft="【专长】法术默发">+法术默发</span><span class="skchip" data-ft="【专长】元素共鸣">+元素共鸣</span><span class="skchip" data-ft="【专长】命运双骰">+命运双骰</span><span class="skchip" data-ft="【专长】血祭燃魂">+血祭燃魂</span><span class="skchip" data-ft="【专长】奥术超魔">+奥术超魔</span><span class="skchip" data-ft="【专长】孤狼死斗">+孤狼死斗</span><span class="skchip" data-ft="【专长】绝境反击">+绝境反击</span><span class="skchip" data-ft="【专长】重甲压制">+重甲压制</span><span class="skchip" data-ft="【专长】嗜血追猎">+嗜血追猎</span><span class="skchip" data-ft="【专长】毒血引爆">+毒血引爆</span><span class="skchip" data-ft="【专长】圣泉余晖">+圣泉余晖</span><span class="skchip" data-ft="【专长】药剂专家">+药剂专家</span><span class="skchip" data-ft="【专长】破绽洞察">+破绽洞察</span><span class="skchip" data-ft="【专长】探囊取物">+探囊取物</span><span class="skchip" data-ft="【专长】双刃协奏">+双刃协奏</span></div><div style="font-size:9.5px;color:#a6956c;margin-top:3px;">💡 留空亦可：进入游戏后点击状态栏「专长」即可随时查阅全部 13 项先天资质（6经典+7奇诡双刃剑）与 20 项专长技法及导师/奇遇获取途径。</div></div><div class="field" style="margin-bottom:6px"><label>随身物品 <span>逗号分隔</span></label><input type="text" id="pItems" placeholder="例如：低级生命药水, 止血绷带"></div><div class="field"><label>外貌、来历与特殊设定</label><textarea id="pBio" placeholder="可填写外貌特征、演化路线或穿越前身份……"></textarea></div><div class="field" style="margin:6px 0;padding:6px 8px;background:#130f1a;border:1px solid #59447a;border-radius:3px;"><label style="color:#dfc2ff;">🔄 MVU 变量解析模式（可随时在手札「热更与视听」切换）</label><select id="pMvuSplit" style="margin-top:3px;"><option value="0">📜 随正文输出（默认 · 正文直读 UID 5 输出状态栏与变量）</option><option value="1">🧠 额外模型解析（开局自动关闭正文 UID 5 防污染省 ~4,600 Token · 纯 MVU 渲染状态栏）</option></select></div><label class="cc-hard-box" id="cfgHardBox"><input type="checkbox" id="pHardMode"><div><div class="cc-hard-hd">🔥 困难模式 <span class="cc-hard-tag">可选 · 世界书常驻条目</span></div><div class="cc-hard-desc">勾选后自动激活世界书「困难模式」（UID 676）：拒绝宝宝巴士动态喂饭，引导正文安排多敌协同与越阶强敌挑战（保留区域生态，随时可开关）。</div></div></label><button type="button" class="sbtn" id="startBtn">铭 刻 档 案 并 降 临</button><div class="msg" id="statusMsg"></div>';
}
buildCfgDom();var _fc=el('featChips');if(_fc)_fc.onclick=function(ev){var c=_ccClosest(ev,'[data-ft]');if(!c)return;var fv=c.getAttribute('data-ft'),inp=el('pFeats');if(!inp)return;var aptV=el('pApt')?el('pApt').value:'';var maxF=(aptV.indexOf('凡骨')!==-1)?5:4;var arr=inp.value.split(/[,，、;；]/).map(function(x){return x.trim();}).filter(function(x,i,a){return x&&x!==aptV&&a.indexOf(x)===i;});if(arr.indexOf(fv)!==-1){msg('专长栏已包含：'+fv,true);return;}if(arr.length>=maxF){msg('初始战斗专长已达上限（'+maxF+' 枚），请先移除后再选',true);return;}arr.push(fv);inp.value=arr.join('、');updateFeatCountHint();};
var W_ENCH_SK={'锋锐':'【武器】破甲重锋斩(14MP)','贯穿':'【武器】贯穿魔矢(16MP)','烈焰':'【武器】烈焰附魔斩(14MP)','极寒':'【武器】霜冻穿刺(14MP)','破魔':'【武器】圣光破魔刃(16MP)','银辉蚀血':'【武器】银辉蚀血斩(16MP)','炽昼封蝠':'【武器】炽昼锁蝠光(16MP)','气旋横扫':'【武器】气旋横扫斩(18MP·群)','震荡':'【武器】震荡破防击(14MP)'};
var A_ENCH_SK={'坚壁':'【防具】魔导护盾(16MP)','炎抗':'【防具】炎抗守护壁(14MP)','御寒':'【防具】暖流守护结界(14MP)','偏折':'【防具】魔力偏折护盾(16MP)','荆棘':'【防具】荆棘反震护盾(16MP)','疾步迅影':'【防具】迅影步法(10MP)','轻身':'【防具】迅影步法(10MP)','净毒':'【防具】微光净化术(14MP)','炽昼封蝠':'【防具】炽昼驱影环(14MP)'};
var W_MUTEX=['烈焰','极寒','破魔','银辉蚀血'],A_MUTEX=['炎抗','御寒','偏折','净毒','炽昼封蝠'];
function gearMaxSlots(s){return (s.indexOf('【史诗】')!==-1||s.indexOf('【狱】')!==-1)?3:(s.indexOf('【魔导】')!==-1?2:(s.indexOf('【精铸】')!==-1?1:0));}
function parseGearVal(s){
s=String(s||'').trim();
var tm=s.match(/^(【(?:凡铁|精铸|魔导|史诗|狱|圣遗|准圣遗|禁忌)】)/),tier=tm?tm[1]:'';
var body=tm?s.slice(tier.length).trim():s;
var em=body.match(/[（(]([^）)]*)[）)]$/);
var enchs=em?em[1].split(/[·｜|、,，]/).map(function(x){return x.trim();}).filter(Boolean):[];
var base=em?body.slice(0,em.index).trim():body;
return{tier:tier,base:base,enchs:enchs};
}

function isSpiritRace(rv){return /机械天使|灵体恶魔/.test(String(rv||''));}
function isDarkOrVamp(rv){return vampRe.test(rv)||isInfernoRace(rv,'')||/魔裔|魅魔|魔狼|魔王|暗精灵|梦魇|不死|冥裔|食尸鬼|怨灵|幽魂|骸骨|巫妖|拉弥亚|阿剌克涅|哥布林|豺狼人|食人魔|狗头人|灵体恶魔/.test(rv||'');}
function isObsidianRace(r){return /曜角太古真魔|曜角真魔/.test(String(r||''));}
function isHardHostileHuman(rv){return isInfernoRace(rv,'')||monsterRe.test(rv||'')||demiMonsterRe.test(rv||'')||/堕落魔龙/.test(rv||'');}
function isTableDark(rv){return !isInfernoRace(rv,'')&&(vampRe.test(rv||'')||/上位魔裔|魅魔|魔狼|魔王|暗精灵/.test(rv||''));}
function isWitcherBanRace(rv){var s=String(rv||'').trim();return isSpiritRace(s)||isDarkOrVamp(s)||isInfernoRace(s,'')||monsterRe.test(s)||demiMonsterRe.test(s)||beastBodyRe.test(s)||isTrueDragon(s)||isDragonChild(s)||isWyvRace(s)||isPuppeteer(s)||/石像鬼|发条偶|骷髅|死灵|魔像/.test(s);}
function isWitcherRole(rv,jb,extraTxt){if(isWitcherBanRace(rv)||isHolyJob(jb))return false;if(jb==='猎魔人')return true;var txt=(typeof extraTxt==='string')?extraTxt:((el('pItems')?el('pItems').value:'')+' '+(el('pBio')?el('pBio').value:'')+' '+(el('pOffhand')?el('pOffhand').value:''));return /猎魔人|猎魔徽|五印徽记|狼学派|猫学派|狮鹫学派|熊学派|血猎|狩魔人|绯月狩王|见习夜哨/.test(txt);}
function isCrossClassW_cfg(job,weapon,race){
var w=String(weapon||'').trim();
if(!w||/^(空手|无|赤手|无武器)$/.test(w)||/【(?:圣遗|准圣遗|狱)(?:·传家)?】/.test(w)||isDragonChild(race)||job==='龙之子'||job==='圣·龙之子'||isObsidianRace(race)||job==='曜角太古真魔')return false;
if(/爪|獠牙|利爪|触手|巨拳|巨颚|毒牙|本源核|龙息|龙爪|炮核|骨刺|兽爪|角质|巨棒|尾针|马蹄|钢蹄|裂蹄|神蹄/.test(w))return false;
if(beastBodyRe.test(race||'')&&!/【(?:凡铁|精铸|魔导|史诗|禁忌)】/.test(w))return false;
var bj=String(job||'').replace(/[（(][^）)]*[）)]/g,'').replace(/^圣·/,'').trim();
if(bj!=='猎魔人'&&/猎魔钢剑|猎魔银剑|猎魔双剑|湖女银剑/.test(w))return true;
if(bj==='未认证')return !/农具|木棍|铁锹|采药镰|钓[竿杆]|鱼[竿杆]|渔[竿杆]|海王[竿杆]|碳木[竿杆]|导魔[竿杆]|发条[竿杆]|神[竿杆]|竹[竿杆]|木[竿杆]/.test(w);
if(bj==='战士')return !/剑|刀|斧|锤|枪|戟|盾|棒|棍|鞭|镰|矛|刃/.test(w);
if(bj==='游侠')return !/弓|弩|铳|猎刀|短刀|短刃|钓[竿杆]|鱼[竿杆]|渔[竿杆]|海王[竿杆]|碳木[竿杆]|导魔[竿杆]|发条[竿杆]|神[竿杆]|竹[竿杆]|木[竿杆]|鞭/.test(w);
if(bj==='刺客')return !/匕|短刃|暗刃|餐刃|短剑|细剑|双镰|镰|手弩|暗器|剔骨|餐刀|算筹|双刃|短刀|银链|残刃|银牙/.test(w);
if(bj==='法师')return !/杖|典|扇|宝珠|球|铭文笔|笔|浑天仪|魔晶|书|残卷/.test(w);
if(bj==='咒术师')return !/杖|典|扇|骨铃|铃|鞭|宝珠|球|丝梭|梭|浑天仪|魔晶|短匕|残卷/.test(w);
if(bj==='祭司')return !/杖|圣徽|典|琴|竖琴|锤|棍|棒|圣矛|采药镰|镰/.test(w);
if(bj==='龙骑士')return !/枪|戟|重剑|大剑|长剑|巨剑|龙鳞盾|盾|矛/.test(w);
if(bj==='猎魔人')return !/猎魔|钢剑|银剑|湖女|双剑|长剑|短剑|细剑|剑|刃|刀|手弩|铳/.test(w);
return false;
}
var VAMP_TITLE_MINLV={'无':1,'吸血鬼·低阶血奴':1,'吸血鬼·新裔':1,'吸血鬼男爵':10,'吸血鬼子爵':16,'吸血鬼伯爵':22,'吸血鬼侯爵':30,'绯月亲王':38};
var selinaServStr='瑟琳娜{21岁|Lv.12|绯红血族 · 刺客（决斗剑舞）|【精铸】绯月银纹餐刃（锋锐）|【精铸】黑红哥特蕾丝女仆礼装（防晒）|【战技】绯影华尔兹(14MP)、【咒术】猩红血爪(8MP)、【通用】暗影潜行(6MP)|好感:65/100|生命:390/390|魔力:215/215|经验:0/1440|在场|饰品:【精铸】影步脚链|专长:【资质】影隼灵瞳、【专长】极速二连|副职:荒野料理匠师(6/10) · 魔导裁缝见习(4/5)}';
var baalServStr='维克托{28岁|Lv.10|绯红血族 · 战士（盾剑壁垒）|【精铸】黑铁血纹长剑 ＋ 【精铸】黑铁血纹鸢盾|【精铸】绯夜卫队轻板甲（防晒）|【战技】举盾猛击(14MP)、【咒术】猩红血爪(8MP)|好感:55/100|生命:465/465|魔力:120/120|经验:0/1000|不在场(绯雾暗夜庄园)|饰品:【精铸】赤铜战戒（镶:红宝石）|专长:【资质】磐石铁骨、【专长】以盾为刃}';
var veirServStr='薇尔{19岁|Lv.8|绯红血族 · 刺客（暗影绝杀）|【精铸】暗影双短匕|【精铸】夜雾斗篷（防晒）|【战技】瞬影封喉刃(18MP)、【通用】暗影潜行(6MP)|好感:55/100|生命:290/290|魔力:155/155|经验:0/640|不在场(绯雾暗夜庄园)|饰品:【凡铁】素银风铃脚链|专长:【资质】影隼灵瞳、【专长】破绽洞察}';
var aileenSlaveStr='克拉拉{19岁|Lv.3|吸血鬼·低阶血奴（原：纯血人族） · 未认证|空手|无甲（丝绒睡裙）|【咒术】猩红血爪(8MP)、【通用】战地急救(8MP)|好感:10/100|生命:140/140|魔力:25/25|经验:0/90|在场|专长:【资质】凡骨}';
var nightSteedStr='绯翼夜魇战马{成年|Lv.8|暗影夜兽 · 魔兽|【精铸】暗影裂蹄|【精铸】黑曜轻马铠|【战技】暗影冲锋(10MP)|好感:60/100|生命:395/395|魔力:100/100|经验:0/640|不在场(古堡马厩)|马鞍:【精铸】黑曜夜魇战鞍(免伤+10%·闪避+8%·合击+10%)}';
function adaptAssetForRace(eo,rv){
if(!eo)return null;
var o=Object.assign({},eo);
var isD=isDarkOrVamp(rv),isTrDr=(/龙/.test(rv)&&!beastBodyRe.test(rv)&&!isDragonChild(rv)&&!/堕落魔龙/.test(rv));
var isMon=(monsterRe.test(rv)||demiMonsterRe.test(rv)||/堕落魔龙/.test(rv));
if(o.isMonsterLair){
var _lNm=o.n,_lZn='黑暗森林南缘·魔物巢域',_lLoc=o.loc,_lNbr=o.nbrs;
if(/史莱姆/.test(rv)){_lNm='虹光凝胶秘窟';_lZn='无垠大平原地下·虹光溶洞';_lLoc='无垠大平原地下 · 虹光凝胶秘窟';}
else if(/不死|骷髅|骸骨|巫妖|冥裔|食尸鬼|怨灵|幽魂/.test(rv)){_lNm='永眠白骨魔窟';_lZn='永夜魔境·永眠骸骨荒原';_lLoc='永夜魔境 · 永眠白骨魔窟';}
else if(/梦魇/.test(rv)){_lNm='裂梦暗影魔窟';_lZn='永夜魔境·紫雾幻谷深层';_lLoc='永夜魔境 · 裂梦暗影魔窟';}
else if(/蛛网|阿剌克涅/.test(rv)){_lNm='千丝蛛网魔窟';_lZn='黑暗森林·千丝树冠深处';_lLoc='黑暗森林 · 千丝蛛网魔窟';}
else if(/拉弥亚|蛇尾/.test(rv)){_lNm='硫磺盘蛇魔窟';_lZn='永夜魔境·硫磺暖沼';_lLoc='永夜魔境 · 硫磺盘蛇魔窟';}
else if(/狗头人/.test(rv)){_lNm='辉石星矿魔窟';_lZn='西南陨星裂谷·深层矿道';_lLoc='落星矿镇外围 · 辉石星矿魔窟';}
else if(/豺狼人|食人魔/.test(rv)){_lNm='灰岩狂骨魔窟';_lZn='无垠大平原西北·灰岩丘陵';_lLoc='无垠大平原西北 · 灰岩狂骨魔窟';}
else if(/海怪|巨章|利维坦|克拉肯/.test(rv)){_lNm='碎礁深渊魔窟';_lZn='东海暗礁带·碎礁深海沟';_lLoc='东海暗礁带 · 碎礁深渊魔窟';}
else if(/堕落魔龙|亚龙|飞龙|地行龙/.test(rv)){_lNm='黑曜堕焰魔窟';_lZn='极北深渊裂谷·暗影岩崖';_lLoc='极北深渊裂谷 · 黑曜堕焰魔窟';}
else if(/火灵|冰元素/.test(rv)){_lNm='元素晶核魔窟';_lZn='极北晶脉荒谷·元素巢域';_lLoc='极北荒谷 · 元素晶核魔窟';}
o.n=_lNm;o.loc=_lLoc;
o.s=o.s.replace(/^腐骨暗影魔窟/,_lNm).replace('黑暗森林南缘·魔物巢域',_lZn);
}else if(o.isRetailShop){
if((isD||isMon)&&o.s.indexOf('中环商道镇')!==-1){
var _rZone=(vampRe.test(rv)||/上位魔裔|魅魔|魔狼|魔王|暗精灵|梦魇/.test(rv))?'王都旺铺（夜宴暗影街）':'罗布尔/东海大港/荒漠绿洲';
o.loc=(vampRe.test(rv)||/上位魔裔|魅魔|魔狼|魔王|暗精灵|梦魇/.test(rv))?('永夜魔境 · 夜宴王都暗影街【'+o.n+'】'):('中央缓冲带 · 罗布尔灰石街【'+o.n+'】');
o.s=o.s.replace('中环商道镇（银溪渡/晨钟城）',_rZone);
}else if(isTrDr&&o.s.indexOf('中环商道镇')!==-1){
o.loc='极北龙域 · 龙脊王城外市【'+o.n+'】';
o.s=o.s.replace('中环商道镇（银溪渡/晨钟城）','罗布尔/东海大港/荒漠绿洲');
}
}else if(o.isShip&&(isD||isMon)){
o.loc='东海外海 · 赤礁自由港法外码头';
o.s=o.s.replace('东海·银锚湾','东海·赤礁自由港').replace('银锚海务特许','黑帆私掠自治');
}else if(o.isShop&&!o.isShip&&!o.isPort){
if(isInfernoRace(rv,'')){
o.n='暗炉血契跨界商团';
o.loc='炽渊炼狱 · 无尽血契暗市总号（罗布尔暗线）';
o.s='暗炉血契跨界商团{炽渊炼狱·无尽血契暗市|二阶炼狱跨界商团·暗炉商队|雇员:20人|商誉:72/100|商脉:62/100|货仓:炭渊骨晶与凝霜赤菌酿|护卫:14人·Lv.10灰烬契卫|收支:入46金20银-出13金80银=净+32金40银|商路:暗炉分号×2(8人·铺面2间)、焦铁浮舟队×2(8人·运力2队)、黑市暗线×1(4人·暗渠1线)|商规:赤曜血契守信、跨界灰线走私}';
o.svName='暗市血契大掌柜（暗炉总号）';
}else if(vampRe.test(rv)||/上位魔裔|魅魔|魔狼|魔王|暗精灵|梦魇/.test(rv)){
o.n=(o.n.indexOf('鎏金')!==-1)?'永夜黑晶商团':'暗影星纱商行';
o.loc='永夜魔境 · 夜宴王都暗影集市总号';
o.s=o.n+'{永夜魔境·夜宴王都|'+((o.n.indexOf('商团')!==-1)?'二阶魔境商团·暗渠商队|雇员:22人|商誉:72/100|商脉:62/100|货仓:魔晶与暗夜丝绸|护卫:16人·Lv.8魔狼卫队|收支:入49金44银-出14金49银=净+34金95银|商路:跨城分号×2(8人·铺面2间)、魔导货车队×2(8人·运力2队)、黑市暗线×1(4人·暗渠1线)|商规:金秤守信、灰帆暗渠走私':'一阶暗影铺面·夜行马车|雇员:10人|商誉:65/100|商脉:45/100|货仓:血酒与暗影蛛丝|护卫:6人·Lv.5魔裔卫|收支:入17金3银-出4金69银=净+12金34银|商路:跨城分号×1(4人·铺面1间)、黑市暗线×1(4人·暗渠1线)|商规:金秤守信、灰帆暗渠走私')+'}';
o.svName='暗影大掌柜（夜宴总号）';
}else if(isTrDr){
o.n='熔金宝窟商行';
o.loc='极北龙域 · 龙脊王城驼铃外市总号';
o.s='熔金宝窟商行{极北·龙脊王城外市|二阶龙庭外市商行|雇员:14人|商誉:70/100|商脉:55/100|货仓:北境寒铁与万年冰块|护卫:10人·Lv.8雪原护卫|收支:入25金58银-出8金53银=净+17金5银|商路:跨城分号×1(4人·铺面1间)、魔导货车队×2(8人·运力2队)|商规:金秤守信、特产跨区专营}';
o.svName='雪狐账房掌柜（外市总号）';
}else if(isMon){
o.n='锈钥匙灰帆商号';
o.loc='中央缓冲带 · 罗布尔地下黑市“锈钥匙”';
o.s='锈钥匙灰帆商号{罗布尔·地下黑市|一阶黑市灰帆商号|雇员:10人|商誉:60/100|商脉:48/100|货仓:违禁矿石与古物|护卫:8人·Lv.6黑市打手|收支:入17金29银-出5金90银=净+11金39银|商路:黑市暗线×1(4人·暗渠1线)、寄售珍宝阁×1(3人·展柜1阁)|商规:金秤守信、灰帆暗渠走私}';
o.svName='黑市灰帆掌柜（锈钥匙暗角）';
}
}
return o;
}

function syncGearEnchUI(isW){
var inp=el(isW?'pWeapon':'pArmor'),tSel=el(isW?'wTier':'aTier'),box=el(isW?'wEnchChips':'aEnchChips');
if(!inp||!box)return;
var g=parseGearVal(inp.value),slots=gearMaxSlots(g.tier);
if(tSel&&['','【凡铁】','【精铸】','【魔导】','【史诗】'].indexOf(g.tier)!==-1)tSel.value=g.tier;
var cs=box.querySelectorAll('.echip');
var isDarkR=isDarkOrVamp(el('pRace')?el('pRace').value:'');
if(isDarkR&&g.enchs.length){
var cleanE=g.enchs.filter(function(ek){return !/银辉蚀血|炽昼封蝠|破魔/.test(ek);});
if(cleanE.length!==g.enchs.length){g.enchs=cleanE;inp.value=g.tier+g.base+(cleanE.length?'（'+cleanE.join('·')+'）':'');syncGearSkillList(isW,cleanE);}
}
for(var i=0;i<cs.length;i++){
var k=cs[i].getAttribute(isW?'data-we':'data-ae');
var darkBan=isDarkR&&/银辉蚀血|炽昼封蝠|破魔/.test(k);
cs[i].classList.toggle('on',!darkBan&&g.enchs.indexOf(k)!==-1);
cs[i].classList.toggle('dis',slots===0||darkBan);
}
if(typeof window.__ccRefreshGuides==='function')window.__ccRefreshGuides();
}
function syncGearSkillList(isW,enchs){
var inp=el('pSkills');if(!inp)return;
var pfx=isW?'【武器】':'【防具】',skMap=isW?W_ENCH_SK:A_ENCH_SK;
var arr=inp.value.split(/[,，、]/).map(function(x){return x.trim();}).filter(Boolean);
var chosen='';
for(var i=(enchs||[]).length-1;i>=0;i--){if(skMap[enchs[i]]){chosen=skMap[enchs[i]];break;}}
arr=arr.filter(function(x){return x.indexOf(pfx)!==0;});
if(chosen)arr.push(chosen);
inp.value=arr.join(', ');
}
function addGearSkill(skName){
if(!skName)return;
var inp=el('pSkills');if(!inp)return;
var arr=inp.value.split(/[,，、]/).map(function(x){return x.trim();}).filter(Boolean);
var pfx=skName.slice(0,4);
arr=arr.filter(function(x){return x.indexOf(pfx)!==0;});
arr.push(skName);
inp.value=arr.join(', ');
}
function bindGearHelpers(isW){
var inp=el(isW?'pWeapon':'pArmor'),tSel=el(isW?'wTier':'aTier'),exSel=el(isW?'wEx':'aEx'),box=el(isW?'wEnchChips':'aEnchChips');
if(tSel)tSel.onchange=function(){
var g=parseGearVal(inp.value),nt=tSel.value,kept=[];
if(!nt){inp.value=isW?'空手':'无';}
else{
var bn=(!g.base||g.base==='空手'||g.base==='无'||g.base==='粗布短衫'||g.base==='无甲')?(isW?'长剑':'护甲'):g.base;
var lim=gearMaxSlots(nt);kept=g.enchs.slice(0,lim);
inp.value=nt+bn+(kept.length?'（'+kept.join('·')+'）':'');
}
syncGearSkillList(isW,kept);syncGearEnchUI(isW);syncHints();
};
if(exSel)exSel.onchange=function(){
if(!exSel.value)return;
inp.value=exSel.value;exSel.value='';
syncGearSkillList(isW,parseGearVal(inp.value).enchs);syncGearEnchUI(isW);syncHints();
};
if(box)box.onclick=function(ev){
var c=_ccClosest(ev,'.echip');if(!c||c.classList.contains('dis'))return;
var k=c.getAttribute(isW?'data-we':'data-ae'),g=parseGearVal(inp.value),lim=gearMaxSlots(g.tier);
if(lim<=0)return;
var idx=g.enchs.indexOf(k);
if(idx!==-1){g.enchs.splice(idx,1);}
else{
var mtx=isW?W_MUTEX:A_MUTEX;
if(mtx.indexOf(k)!==-1&&!(g.tier==='【史诗】'&&!isW))g.enchs=g.enchs.filter(function(x){return mtx.indexOf(x)===-1;});
if(g.enchs.length>=lim)g.enchs.shift();
g.enchs.push(k);
}
inp.value=g.tier+(g.base||(isW?'长剑':'护甲'))+(g.enchs.length?'（'+g.enchs.join('·')+'）':'');
syncGearSkillList(isW,g.enchs);syncGearEnchUI(isW);syncHints();
};
if(inp)inp.addEventListener('input',function(){syncGearEnchUI(isW);});
}
bindGearHelpers(true);bindGearHelpers(false);
function syncWeapon2UI(){
  var w2i=el('pWeapon2'),w2t=el('w2Tier'),w2e=el('w2Ex'),w2b=el('w2EnchChips'),w2h=el('w2StatHint'),w2f=el('weapon2Field'),wlbl=el('wFieldLbl');
  var rv=(el('pRace')?el('pRace').value.trim():'')||'纯血人族',jb=(el('pJob')?el('pJob').value:'');
  var isWJob=(jb==='猎魔人'&&!isWitcherBanRace(rv)&&!isSpiritRace(rv)&&!beastBodyRe.test(rv));
  if(wlbl)wlbl.textContent=isWJob?'⚔️ 主武器 · 猎魔钢剑（斩人/亚人/普通野兽 · 不占副手）':'初始武器（规范品阶＋可选附魔）';
  if(!w2i)return;
  if(!isWJob){
    w2i.value='无';w2i.disabled=true;
    if(w2t){w2t.value='';w2t.disabled=true;}
    if(w2e){w2e.value='';w2e.disabled=true;}
    if(w2f)w2f.style.opacity='0.48';
    if(w2b){w2b.style.pointerEvents='none';w2b.querySelectorAll('.echip').forEach(function(c){c.classList.remove('on');c.classList.add('dis');});}
    if(w2h)w2h.textContent='仅猎魔人职业专属（已灰禁）';
    return;
  }
  w2i.disabled=false;if(w2t)w2t.disabled=false;if(w2e)w2e.disabled=false;if(w2f)w2f.style.opacity='1';if(w2b)w2b.style.pointerEvents='';
  var v2=w2i.value.trim();
  if(!v2||v2==='无'||v2==='空手'){
    if(w2t)w2t.value='';
    if(w2b)w2b.querySelectorAll('.echip').forEach(function(c){c.classList.remove('on');c.classList.add('dis');});
    if(w2h)w2h.textContent='未装备银剑（建议选配猎魔银剑克制魔物/血族/龙）';
    if(typeof window.__ccRefreshGuides==='function')window.__ccRefreshGuides();
    return;
  }
  var g2=parseGearVal(v2),slots2=gearMaxSlots(g2.tier);
  if(w2t&&['','【凡铁】','【精铸】','【魔导】','【史诗】'].indexOf(g2.tier)!==-1)w2t.value=g2.tier;
  if(w2b){
    w2b.querySelectorAll('.echip').forEach(function(c){
      var k=c.getAttribute('data-w2e');
      c.classList.toggle('on',g2.enchs.indexOf(k)!==-1);
      c.classList.toggle('dis',slots2===0);
    });
  }
  if(w2h)w2h.textContent='🥈 银剑 · '+gearTierInfo(v2,true)+'（战中0回合切换 · 不占副手）';
  if(typeof window.__ccRefreshGuides==='function')window.__ccRefreshGuides();
}
(function bindWeapon2(){
  var w2i=el('pWeapon2'),w2t=el('w2Tier'),w2e=el('w2Ex'),w2b=el('w2EnchChips');
  function syncW2Skills(){
    var e1=el('pWeapon')?parseGearVal(el('pWeapon').value).enchs:[];
    var e2=(w2i&&!w2i.disabled&&w2i.value&&w2i.value!=='无')?parseGearVal(w2i.value).enchs:[];
    syncGearSkillList(true,e1.concat(e2));
  }
  if(w2t)w2t.onchange=function(){
    var g=parseGearVal(w2i.value),nt=w2t.value;
    if(!nt){w2i.value='无';}
    else{
      var bn=(!g.base||g.base==='无'||g.base==='空手')?'猎魔银剑':g.base;
      var lim=gearMaxSlots(nt),kept=g.enchs.slice(0,lim);
      w2i.value=nt+bn+(kept.length?'（'+kept.join('·')+'）':'');
    }
    syncW2Skills();syncWeapon2UI();syncOffhandUI();
  };
  if(w2e)w2e.onchange=function(){
    if(!w2e.value)return;
    w2i.value=w2e.value;w2e.value='';
    syncW2Skills();syncWeapon2UI();syncOffhandUI();
  };
  if(w2b)w2b.onclick=function(ev){
    var c=_ccClosest(ev,'.echip');if(!c||c.classList.contains('dis'))return;
    var k=c.getAttribute('data-w2e'),g=parseGearVal(w2i.value),lim=gearMaxSlots(g.tier);
    if(lim<=0)return;
    var idx=g.enchs.indexOf(k);
    if(idx!==-1){g.enchs.splice(idx,1);}
    else{
      if(W_MUTEX.indexOf(k)!==-1)g.enchs=g.enchs.filter(function(x){return W_MUTEX.indexOf(x)===-1;});
      if(g.enchs.length>=lim)g.enchs.shift();
      g.enchs.push(k);
    }
    w2i.value=g.tier+(g.base||'猎魔银剑')+(g.enchs.length?'（'+g.enchs.join('·')+'）':'');
    syncW2Skills();syncWeapon2UI();syncOffhandUI();
  };
  if(w2i)w2i.addEventListener('input',syncWeapon2UI);
})();
function isTwoHandW_cc(w){var s=String(w||'').replace(/[（(][^）)]*[）)]/g,'').trim();if(/猎魔|钢剑|银剑|湖女/.test(s))return false;return /重剑|大剑|巨剑|巨斧|双手|双匕|双刃|双短|双镰|长弓|猎弓|银叶长弓|圣羽长弓|双管|战戟|长戟|大锤|巨棒|双手锤|巨镰/.test(s);}
function syncOffhandUI(){
  var oi=el('pOffhand'),ot=el('oTier'),oe=el('oEx'),ob=el('oEnchChips'),oh=el('oStatHint'),of=el('offhandField');
  if(!oi)return;
  var rv=(el('pRace')?el('pRace').value:''),wv=(el('pWeapon')?el('pWeapon').value:''),jb=(el('pJob')?el('pJob').value:'');
  var isWJob=(jb==='猎魔人'&&!isWitcherBanRace(rv));
  var ban=isSpiritRace(rv)||beastBodyRe.test(rv)||(!isWJob&&isTwoHandW_cc(wv))||(isWJob&&isTwoHandW_cc(wv));
  if(oe&&oe.options){
    for(var oi0=1;oi0<oe.options.length;oi0++){
      var oev=oe.options[oi0].value||'';
      oe.options[oi0].disabled=(!isWJob&&/法印|五印|狼派徽|猫派徽|狮鹫徽|熊派徽|猎魔徽记|法焦/.test(oev));
    }
  }
  if(ban){
    oi.value='无';oi.disabled=true;
    if(ot){ot.value='';ot.disabled=true;}if(oe){oe.value='';oe.disabled=true;}
    if(of)of.style.opacity='0.48';
    if(ob){ob.querySelectorAll('.echip').forEach(function(c){c.classList.remove('on');c.classList.add('dis');});}
    if(oh)oh.textContent=isTwoHandW_cc(wv)?'双手武器禁持副手（猎魔钢/银双剑除外）':'当前形态不支持副手';
    return;
  }
  oi.disabled=false;if(ot)ot.disabled=false;if(oe)oe.disabled=false;if(of)of.style.opacity='1';
  var ov=oi.value.trim();
  if(!isWJob&&/法印|五印|狼派徽|猫派徽|狮鹫徽|熊派徽|猎魔徽记|法焦/.test(ov)){oi.value='无';ov='无';}
  if(!ov||ov==='无'){
    if(ot)ot.value='';
    if(ob){ob.querySelectorAll('.echip').forEach(function(c){c.classList.remove('on');c.classList.add('dis');});}
    if(oh)oh.textContent=isWJob?'未配副手（推荐选配五印法印徽记耗⚡活力施放五印）':'未配副手（单手兵器可配盾牌/副手短刃/法典）';
    if(typeof window.__ccRefreshGuides==='function')window.__ccRefreshGuides();
    return;
  }
  var g=parseGearVal(ov),slots=gearMaxSlots(g.tier);
  if(ot&&['','【凡铁】','【精铸】','【魔导】','【史诗】','【狱】'].indexOf(g.tier)!==-1)ot.value=g.tier;
  if(ob){
    ob.querySelectorAll('.echip').forEach(function(c){
      var k=c.getAttribute('data-oe');
      c.classList.toggle('on',g.enchs.indexOf(k)!==-1);
      c.classList.toggle('dis',slots===0);
    });
  }
  var cleanO=ov.replace(/[（(][^）)]*[）)]/g,'');
  var isSign=/法印|印记|五印|狼派徽|猫派徽|狮鹫徽|熊派徽|猎魔徽记|法焦/.test(cleanO);
  if(isSign){
    var sp=/【(?:圣遗|准圣遗)/.test(ov)?58:(/【狱/.test(ov)?50:(/【(?:史诗|禁忌)/.test(ov)?42:(/【魔导/.test(ov)?28:(/【精铸/.test(ov)?16:8))));
    var focM=ov.match(/伊格尼|昆恩|阿尔德|亚登|亚克席/);
    var focTxt=focM?('·'+focM[0]+'专精(+20%/-10⚡)'):'·五印通用';
    if(oh)oh.textContent='✨ 猎魔人法印 · 法印强度 +'+sp+'%'+focTxt+'（耗⚡活力 · '+slots+'槽）';
    if(typeof window.__ccRefreshGuides==='function')window.__ccRefreshGuides();
    return;
  }
  var shp=/圆盾|轻盾|小盾/.test(cleanO)?'圆盾':(/塔盾|重盾|大盾|壁垒盾/.test(cleanO)?'塔盾':'鸢盾');
  var mul=shp==='圆盾'?0.8:(shp==='塔盾'?1.35:1);
  var bp=/【(?:圣遗|准圣遗)/.test(ov)?0:(/【狱/.test(ov)?6500:(/【(?:史诗|禁忌)/.test(ov)?4500:(/【魔导/.test(ov)?2200:(/【精铸/.test(ov)?1000:400))));
  var pTxt=bp===0?'∞':(Math.round(bp*mul)+'池');
  var skTxt=/【(?:圣遗|准圣遗)/.test(ov)?'·圣盾天幕':(/【狱/.test(ov)?'·焦盾震':(/【(?:史诗|禁忌)/.test(ov)?'·不动圣壁':(/【魔导/.test(ov)?'·护盾墙':(/【精铸/.test(ov)?'·举盾撞击':''))));
  if(oh)oh.textContent=shp+' · '+pTxt+skTxt+'（'+slots+'槽）';
  if(typeof window.__ccRefreshGuides==='function')window.__ccRefreshGuides();
}
(function bindOffhand(){
  var oi=el('pOffhand'),ot=el('oTier'),oe=el('oEx'),ob=el('oEnchChips');
  if(ot)ot.onchange=function(){
    var g=parseGearVal(oi.value),nt=ot.value;
    if(!nt){oi.value='无';}
    else{
      var defBase=(el('pJob')&&el('pJob').value==='猎魔人')?'狼派五印徽记':'精钢鸢盾';
      var bn=(!g.base||g.base==='无'||g.base==='无盾')?defBase:g.base;
      var lim=gearMaxSlots(nt),kept=g.enchs.slice(0,lim);
      oi.value=nt+bn+(kept.length?'（'+kept.join('·')+'）':'');
    }
    syncOffhandUI();
  };
  if(oe)oe.onchange=function(){if(!oe.value)return;oi.value=oe.value;oe.value='';syncOffhandUI();};
  if(ob)ob.onclick=function(ev){
    var c=_ccClosest(ev,'.echip');if(!c||c.classList.contains('dis'))return;
    var k=c.getAttribute('data-oe'),g=parseGearVal(oi.value),lim=gearMaxSlots(g.tier);if(lim<=0)return;
    var idx=g.enchs.indexOf(k);
    if(idx!==-1)g.enchs.splice(idx,1);
    else{
      if(A_MUTEX.indexOf(k)!==-1&&g.tier!=='【史诗】'&&g.tier!=='【狱】')g.enchs=g.enchs.filter(function(x){return A_MUTEX.indexOf(x)===-1;});
      if(g.enchs.length>=lim)g.enchs.shift();
      g.enchs.push(k);
    }
    oi.value=g.tier+(g.base||'精钢鸢盾')+(g.enchs.length?'（'+g.enchs.join('·')+'）':'');
    syncOffhandUI();
  };
  if(oi)oi.addEventListener('input',syncOffhandUI);
})();
var B_ENCH_SK={坚壁:'【马铠】疾风铁壁阵(18MP)',炎抗:'【马铠】熔火风幕(16MP)',御寒:'【马铠】暖风护体幕(16MP)',偏折:'【马铠】风灵偏折幕(18MP)',荆棘:'【马铠】裂蹄反震铠(18MP)',轻身:'【马铠】苍风疾驰幕(14MP)',净毒:'【马铠】圣泉净毒甲(16MP)'};
function syncBardingSkillList(enchs){
var inp=el('pSkills');if(!inp)return;
var arr=inp.value.split(/[,，、]/).map(function(x){return x.trim();}).filter(function(x){return x&&x.indexOf('【马铠】')!==0;});
(enchs||[]).forEach(function(k){if(B_ENCH_SK[k]&&arr.indexOf(B_ENCH_SK[k])===-1)arr.push(B_ENCH_SK[k]);});
inp.value=arr.join(', ');
}
function syncBardingUI(){
var rv=(el('pRace')?el('pRace').value.trim():'')||'纯血人族',isCen=/人马/.test(rv);
var inp=el('pBarding'),tSel=el('bTier'),exSel=el('bEx'),box=el('bEnchChips'),bh=el('bStatHint'),bf=el('bardingField'),albl=el('aFieldLbl');
if(albl)albl.textContent=isCen?'初始上身防具（胸甲/轻衣，通用各族轻甲法袍）':'初始防具（规范品阶＋可选附魔）';
if(!inp)return;
if(!isCen){
inp.value='无';inp.disabled=true;if(tSel){tSel.value='';tSel.disabled=true;}if(exSel){exSel.value='';exSel.disabled=true;}
if(bf)bf.style.opacity='0.48';if(bh)bh.textContent='仅人马族专属（已灰禁）';
if(box){var cs0=box.querySelectorAll('.echip');for(var i0=0;i0<cs0.length;i0++){cs0[i0].classList.remove('on');cs0[i0].classList.add('dis');}}
syncBardingSkillList([]);return;
}
inp.disabled=false;if(tSel)tSel.disabled=false;if(exSel)exSel.disabled=false;if(bf)bf.style.opacity='1';
if(!inp.value||inp.value==='无')inp.value='【凡铁】熟皮铁片马铠';
var g=parseGearVal(inp.value),slots=gearMaxSlots(g.tier);
if(tSel&&['','【凡铁】','【精铸】','【魔导】','【史诗】'].indexOf(g.tier)!==-1)tSel.value=g.tier;
if(bh)bh.textContent=gearTierInfo(inp.value,false)+'（与胸甲双槽叠加·封顶82%）';
if(box){var cs=box.querySelectorAll('.echip');for(var i=0;i<cs.length;i++){var k=cs[i].getAttribute('data-be');cs[i].classList.toggle('on',g.enchs.indexOf(k)!==-1);cs[i].classList.toggle('dis',slots===0);}}
}
(function bindBarding(){
var inp=el('pBarding'),tSel=el('bTier'),exSel=el('bEx'),box=el('bEnchChips');
if(tSel)tSel.onchange=function(){
var g=parseGearVal(inp.value),nt=tSel.value,kept=[];
if(!nt){inp.value='无';}else{var bn=(!g.base||g.base==='无'||g.base==='无甲')?'战马铠':g.base;var lim=gearMaxSlots(nt);kept=g.enchs.slice(0,lim);inp.value=nt+bn+(kept.length?'（'+kept.join('·')+'）':'');}
syncBardingSkillList(kept);syncBardingUI();
};
if(exSel)exSel.onchange=function(){if(!exSel.value)return;inp.value=exSel.value;exSel.value='';syncBardingSkillList(parseGearVal(inp.value).enchs);syncBardingUI();};
if(box)box.onclick=function(ev){
var c=_ccClosest(ev,'.echip');if(!c||c.classList.contains('dis'))return;
var k=c.getAttribute('data-be'),g=parseGearVal(inp.value),lim=gearMaxSlots(g.tier);if(lim<=0)return;
var idx=g.enchs.indexOf(k);if(idx!==-1)g.enchs.splice(idx,1);else{if(A_MUTEX.indexOf(k)!==-1&&g.tier!=='【史诗】')g.enchs=g.enchs.filter(function(x){return A_MUTEX.indexOf(x)===-1;});if(g.enchs.length>=lim)g.enchs.shift();g.enchs.push(k);}
inp.value=g.tier+(g.base||'战马铠')+(g.enchs.length?'（'+g.enchs.join('·')+'）':'');
syncBardingSkillList(g.enchs);syncBardingUI();
};
if(inp)inp.addEventListener('input',function(){syncBardingUI();});
})();
function splitAccSegs(v){
var res=[],cur='',dep=0,s=String(v||'');
for(var i=0;i<s.length;i++){
var ch=s[i];
if(ch==='（'||ch==='(')dep++;
else if((ch==='）'||ch===')')&&dep>0)dep--;
if(dep===0&&(ch==='·'||ch==='•'||ch===';'||ch==='；')){if(cur.trim())res.push(cur.trim());cur='';continue;}
cur+=ch;
}
if(cur.trim())res.push(cur.trim());
return res;
}
function parseAccGems(item){
var gm=String(item||'').match(/镶[：:]([^）)｜|]+)/);
if(!gm)return [];
var raw=gm[1].replace(/[·、,，/+]?\s*(?:来源|出处|赠主|刻名|备注)[：:][\s\S]*$/,'');
return raw.split(/[·、,，/+]/).map(function(x){return x.trim();}).filter(function(x){return x&&!/^(?:来源|出处|赠主|刻名|备注)[：:]/.test(x);});
}
function getAccPart(s){
var c=String(s||'').replace(/[（(][^）)]*[）)]/g,'').trim();
if(!c||c==='无')return '';
if(/耳环|耳坠/.test(c))return '耳环/耳坠';
if(/脚链|脚环|风铃/.test(c))return '脚链';
if(/戒|指环/.test(c))return '戒指';
if(/发冠|发簪|王冠|头冠|圣辉冠/.test(c))return '发冠/发簪';
if(/胸针|手镯|手环|战环/.test(c))return '胸针/手环';
if(/项链|吊坠|护符|银链|坠/.test(c))return '项链/吊坠';
return '';
}
function getJoinedAcc(){
var v1=el('pAcc1')?el('pAcc1').value.trim():'',v2=el('pAcc2')?el('pAcc2').value.trim():'';
var arr=[];
if(v1&&v1!=='无')arr.push(v1);
if(v2&&v2!=='无')arr.push(v2);
return arr.length?arr.join(' · '):'无';
}
function syncOneAccSlot(idx){
var inp=el('pAcc'+idx),box=el('jGemChips'+idx),h=el('jStatHint'+idx);if(!inp)return;
var v=inp.value.trim();
if(!v||v==='无'){if(h)h.textContent='未佩戴';if(box)box.querySelectorAll('.echip').forEach(function(c){c.classList.remove('on');c.classList.add('dis');});return;}
var cleanF=v.replace(/[（(][^）)]*[）)]/g,'').trim();
var lim=/脚链|脚环/.test(cleanF)?0:(v.indexOf('【史诗】')!==-1?3:v.indexOf('【魔导】')!==-1?2:/【(?:精铸|禁忌)】/.test(v)?1:0);
var gems=parseAccGems(v),part=getAccPart(v);
if(h)h.textContent=(part?(part+' · '):'')+(lim>0?('宝石 '+gems.length+'/'+lim+' 槽'):'0宝石槽');
if(box)box.querySelectorAll('.echip').forEach(function(c){var g=c.getAttribute('data-gem');c.classList.toggle('on',gems.indexOf(g)!==-1);c.classList.toggle('dis',lim===0);});
}
function syncAccUI(){
syncOneAccSlot(1);syncOneAccSlot(2);
var ch=el('jConflictHint');if(!ch)return;
var v1=el('pAcc1')?el('pAcc1').value.trim():'',v2=el('pAcc2')?el('pAcc2').value.trim():'';
var p1=getAccPart(v1),p2=getAccPart(v2);
if(p1&&p2&&p1===p2){ch.style.color='#ff8a80';ch.textContent='⚠️ 同部位互斥：两槽均为【'+p1+'】，请更换其一！';}
else{var cnt=(v1&&v1!=='无'?1:0)+(v2&&v2!=='无'?1:0);ch.style.color='#9be0a8';ch.textContent=cnt===0?'双槽可用（选配）':('已选 '+cnt+'/2 件不同部位 · 战斗V3.21.0实算');}
if(typeof window.__ccRefreshGuides==='function')window.__ccRefreshGuides();
}
(function bindAcc(){
[1,2].forEach(function(idx){
var inp=el('pAcc'+idx),ex=el('jEx'+idx),box=el('jGemChips'+idx);
if(ex)ex.onchange=function(){if(!ex.value)return;inp.value=ex.value;ex.value='';syncAccUI();};
if(box)box.onclick=function(ev){
var c=_ccClosest(ev,'.echip');if(!c||c.classList.contains('dis'))return;
var g=c.getAttribute('data-gem'),v=inp.value.trim();if(!v||v==='无')return;
var cleanF=v.replace(/[（(][^）)]*[）)]/g,'').trim();
var lim=/脚链|脚环/.test(cleanF)?0:(v.indexOf('【史诗】')!==-1?3:v.indexOf('【魔导】')!==-1?2:/【(?:精铸|禁忌)】/.test(v)?1:0);
if(lim<=0)return;
var base=v.replace(/[（(][^）)]*[）)]$/,'').trim(),pm=v.match(/[（(]([^）)]*)[）)]$/);
var extras=[];
if(pm){
var mExtra=pm[1].match(/(?:来源|出处|赠主|刻名|备注)[：:][^）)｜|]*/);
if(mExtra)extras.push(mExtra[0].trim());
else{var rawP=pm[1].replace(/镶[：:][^）)｜|]*/,'').replace(/^[·、,，\s]+|[·、,，\s]+$/g,'');if(rawP)extras.push(rawP);}
}
var gems=parseAccGems(v);
var ix=gems.indexOf(g);if(ix!==-1)gems.splice(ix,1);else{if(gems.length>=lim)gems.shift();gems.push(g);}
var parenParts=[];if(gems.length)parenParts.push('镶:'+gems.join('·'));if(extras.length)parenParts=parenParts.concat(extras);
inp.value=base+(parenParts.length?('（'+parenParts.join('·')+'）'):'');
syncAccUI();
};
if(inp)inp.addEventListener('input',syncAccUI);
});
syncAccUI();
if(el('pRace'))el('pRace').addEventListener('input',syncRaceSynHint);
setTimeout(syncRaceSynHint,60);
})();
(function initCreatorInfoGuides(){
var GEM_DESC={
'红宝石':'🔴 红宝石：物理伤害 +8%（高纯 +12%）',
'蓝宝石':'🔵 蓝宝石：法术伤害 +8% · 回合末回蓝 +3%（高纯 +12%/4%）',
'绿宝石':'🟢 绿宝石：受疗效果 +15% · 毒素抗性 +50%（高纯 +22%/70%）',
'紫水晶':'🟣 紫水晶：暴击率 +6% · 控场命中 +10%（高纯 +9%/15%）',
'黄玉':'🟡 黄玉：闪避率 +6% · 战利品金币 +15%（高纯 +9%/22%）',
'月长石':'🌙 月长石：护盾获取 +12% · 日照/暗夜惩罚减半',
'黑曜石':'⚫ 黑曜石：穿甲 +10% · 受暴击与蓄力重伤 -20%',
'星辉钻':'✨ 星辉钻：全伤害 +10% · 每战 1 次致命免死锁 1HP（高纯 +14%）'
};
var ENCH_DESC={
'锋锐':'锋锐：武器附破甲锋芒，解锁【武器】破甲重锋斩(14MP)',
'贯穿':'贯穿：穿透防具减伤，解锁【武器】贯穿魔矢(16MP)',
'烈焰':'烈焰：附火属性伤害与灼烧，解锁【武器】烈焰附魔斩(14MP)',
'极寒':'极寒：附冰属性伤害与寒霜减速，解锁【武器】霜冻穿刺(14MP)',
'破魔':'破魔：对魔族/不死/深渊强克制，解锁【武器】圣光破魔刃(16MP)',
'银辉蚀血':'银辉蚀血：对血族/暗夜伤+25%且吸血减半，解锁【武器】银辉蚀血斩(16MP)',
'炽昼封蝠':'炽昼封蝠：克制化蝠隐遁与暗夜生物，解锁【武器】炽昼锁蝠光(16MP)',
'震荡':'震荡：强效破盾与打断蓄力，解锁【武器】震荡破防击(14MP)',
'气旋横扫':'气旋横扫：群攻清场风刃，解锁【武器】气旋横扫斩(18MP·群)',
'嗜血饮刃':'嗜血饮刃：普攻与单体重击 12% 生命偷取（对流血目标翻倍 24%！）',
'汲蓝':'汲蓝：战斗中亲手击杀敌人回复 10% 最大魔力',
'反震壁垒':'反震壁垒（盾牌）：持盾格挡/弹反成功反震敌方 18% 伤害并削弱攻势',
'协奏共鸣':'协奏共鸣（副手）：副手连携追击威力 +25%，副手铭文触发异常率翻倍',
'魔导汲盾':'魔导汲盾（防具）：每受击 1 次回 4% 最大魔力，受法伤额外生 8% 护盾',
'精准剥离':'精准剥离（旧版兼容）：解体成色 ×1.2',
'以太自愈':'以太自愈：装备永久免疫耐久磨损（不掉耐久）',
'坚壁':'坚壁：提升防御稳固度，解锁【防具】坚壁护盾(14MP)',
'炎抗':'炎抗：火焰/熔岩伤害大幅减免，解锁【防具】炎抗护幕(14MP)',
'御寒':'御寒：寒霜/暴雪伤害减免并防冻僵，解锁【防具】御寒暖幕(14MP)',
'偏折':'偏折：偏折远程与法术冲击，解锁【防具】魔力偏折护盾(16MP)',
'荆棘':'荆棘：常驻近战反伤 15%（可与主动反伤盾叠至 35%）',
'疾步迅影':'疾步迅影（防具）：闪避 +8% · 潜行先手 +12% · 重甲潜行罚降至 -5% · 赋予迅影步法(10MP)',
'轻身':'轻身（旧版兼容）：减轻护甲负重与潜行惩罚',
'净毒':'净毒：高额抗毒，解锁【防具】净毒圣护(14MP)'
};
var SK_DESC={
'魔力感知':'4MP · 侦测魔力波动、魔法陷阱与敌人底细（考附魔副职必备）',
'疾步闪避':'6MP · 通用保命身法，大幅提升闪避并脱离近身压制',
'暗影潜行':'6MP · 隐入阴影规避侦察，先手偷袭易触发暴击破绽',
'战地急救':'8MP · 通用包扎止血回血并清除常规流血状态',
'旋风横扫':'16MP·群 · 战士系范围横扫，一次清扫多名近身敌人',
'金焰龙息疾风斩':'26MP·群 · 圣·龙骑士专属圣焰群攻，对魔族/不死额外+35%',
'冰霜禁锢':'24MP · 法师强控，高伤并高概率冻结敌方跳过回合',
'圣光庇护盾':'20MP · 祭司厚盾，替己方凝结高额圣光护盾吸收伤害',
'全力挥击':'3MP · 未认证基础重击（认证主职后自动替换为职业伴生技）',
'裂甲重斩':'8MP · 战士伴生技，单体破甲重击',
'疾风连射':'8MP · 游侠伴生技，迅捷远程连发',
'淬毒突刺':'10MP · 刺客伴生技，高暴击并附加持续中毒',
'元素火球':'12MP · 法师伴生技，火系法术爆发并挂灼烧',
'暗影侵蚀':'12MP · 咒术师伴生技，暗系腐蚀降防/持续折磨',
'微光治愈':'15MP · 祭司伴生技，稳定单体治疗续航',
'龙锋破阵突':'12MP · 龙骑士伴生技，无视敌方 50% 防具减伤',
'龙炎疾风破':'22MP·群 · 龙骑士 Lv.6 龙炎群攻，挂灼烧清场',
'龙翼回旋御壁':'16MP · 龙骑士 Lv.12 护盾反冲技，攻守兼备',
'苍穹坠龙闪':'32MP · 龙骑士 Lv.18 高额单体俯冲爆发',
'双龙贯天终焉破':'75MP·群 · 龙骑士 Lv.25 群体终极奥义',
'弑龙星陨贯心破':'78MP·单 · 龙骑士 Lv.40 单体破盾穿甲奥义（骑龙+15%）',
'圣焰龙锋破阵':'16MP · 圣·龙骑士伴生圣技，无视50%护甲+圣血破魔+35%',
'圣焰龙翼御壁':'18MP · 圣·龙骑士 Lv.12 圣焰厚盾并净化 1 项负面',
'苍穹圣裁坠龙闪':'36MP · 圣·龙骑士 Lv.18 高额破魔俯冲爆发',
'白荆棘圣龙终焉贯':'85MP·群 · 圣·龙骑士 Lv.25 群体圣焰终极奥义',
'白荆棘圣陨灭龙破':'88MP·单 · 圣·龙骑士 Lv.40 破盾碎甲终极奥义（骑龙+15%）'
};
var FT_DESC={
'以盾为刃':'普攻与单体战技附带当前护盾值 40% 的额外破甲伤（不消耗护盾）；持盾格挡/弹反后下击增伤',
'铁壁弹反':'持盾弹反基础成功率 +15%（上限85%）、失手易伤降至105%，成功必打断常规蓄力',
'元素庇护盾':'持盾防御可将 40%（魔导+55%）魔法/元素伤转由盾耐久承伤，并 50% 隔绝燃/寒异常',
'极速二连':'普攻与 ≤12MP 单体战技追加 1 次 45% 威力副手连击（随熟练度最高升至 70% 并触发返蓝）',
'致命要害':'基础暴击率 +15%，暴击伤害倍率由 ×1.50 提升至 ×1.85',
'法术默发':'每战前 2 次施法耗蓝 -35%，并附赠 1 发 35% 威力无耗奥术飞弹追击',
'元素共鸣':'触发元素克制或融化/感电/扩散反应时，爆发倍率 +25% 并返还 20% 耗蓝',
'命运双骰':'战斗暴击/闪避/控场与工坊掷骰后台双骰取优（欧皇核心）',
'血祭燃魂':'战中解锁【🩸燃魂】开关：耗 15% 最大生命，本回合必定暴击并额外穿甲 30%',
'奥术超魔':'战中解锁【⚡超魔】开关：进攻法术/法系奥义耗蓝 +40%，伤害 +35% 且强制穿盾破免疫',
'孤狼死斗':'场上仅主角 1 人参战时，全伤害 +20%、受击 -15% 且每回合末自愈 5% 生命',
'绝境反击':'架势防御当回合每受击 1 次自动 65% 反击并叠 8% 护盾',
'重甲压制':'重甲/减伤≥45% 免疫迟缓，常规攻击双倍破盾',
'嗜血追猎':'击杀敌方立即回复 15% HP 与 15% MP，下击增伤 +25%',
'毒血引爆':'攻击中毒/流血目标终伤 +25% 并立刻追加结算持续伤',
'圣泉余晖':'治疗/护盾溢出治疗量的 50% 转为护盾并附 1 回合抗毒护佑',
'药剂专家':'战中回复药 +40%、炸弹 +30%，且每战首次用道具不耗本回合行动',
'破绽洞察':'开战自动标记敌方首领/精英（全队对其伤 +15%）且首次断蓄力必成功',
'探囊取物':'解锁主动技【妙手空空(6MP·2T CD)】：顺手窃取目标金币/药剂并令其惊愕失神 1 回合（叠三只手收益升档）',
'双刃协奏':'副手连携追击与双刃合击威力额外 +15%，主副连携命中时返还主手本次 15% 耗蓝'
};
var BR_DESC={
'盾剑壁垒':'单手兵器+盾｜克制轻刃/常规弓弩（攻+15%/受-15%）｜稳健防反流',
'重刃破甲':'双手重剑/战斧/重锤｜克制盾剑/重甲（攻+20%/穿甲20%）｜一力降十会',
'长柄控距':'长枪/骑枪/战戟｜先手破阵控距与骑乘爆发，压制轻甲防线',
'灵巧轻刃':'双刃/细剑/短刀｜克制长柄/重刃（闪+12%/高频连击）｜灵动游斗',
'苍穹狙击':'长弓/猎弓｜对无盾/轻甲 +15% 伤，狙击必挂流血',
'荒野驯猎':'猎弓/短刃+战宠｜协同包夹、陷阱牵制与荒野追踪专精',
'机巧弩铳':'连发弩/魔导火铳｜无视盾剑格挡，对重甲 +15% 穿甲',
'暗影绝杀':'双匕/暗刃｜隐匿破绽背刺，极高单体秒杀爆发',
'毒刃机关':'淬毒短刃/暗器｜叠毒、流血与机关牵制，专克高血首领',
'决斗剑舞':'细剑/轻刃｜常驻闪避 +12%，反击华丽连段',
'元素轰炸':'火/冰/雷法杖｜大范围元素反应清场与极致群爆',
'冰霜控场':'寒冰法杖/冰晶｜强力减速、冻结控场与群体冰封压制',
'秘法护阵':'星辉法杖/法球｜高额反伤护盾与团队防护结界',
'血魅惑心':'魔珠/血晶｜超高吸血续航（38%基准）与魅惑控场',
'封印削弱':'咒典/黑杖｜削弱敌方攻防、封印恢复与打断强招',
'死灵唤骨':'骨杖/魂灯｜召唤亡灵助战与生命汲取消耗',
'晨曦纯愈':'圣杖/竖琴｜治疗量 +20%，团队顶配续航与净化',
'圣盾结界':'圣盾/权杖｜全队高额护盾壁垒与异常免疫',
'战牧惩戒':'战锤/圣徽｜半奶半打，护盾转伤与圣光惩戒',
'惩戒战祭':'战锤/圣徽｜半奶半打，护盾转伤与圣光惩戒',
'狼学派':'双剑＋五印均衡流｜剑伤+8%/法印+12%/活力回+5｜凯尔莫罕全能狩魔',
'猫学派':'轻甲快剑暴击流｜轻甲暴击+12%/暴伤+20%/闪避+8%｜极致连斩收割',
'狮鹫学派':'五印高频法印流｜法印强度+28%/活力回+12｜伊格尼/亚登持续控场',
'熊学派':'重甲昆恩怒斩流｜开战+1肾上腺素/昆恩+25%/重甲减伤8%且免活力惩罚'
};
function mkStrip(afterEl,id,initHtml){
  if(!afterEl||el(id))return el(id);
  var d=document.createElement('div');d.id=id;d.className='cc-info-strip';d.innerHTML=initHtml||'';
  afterEl.parentNode.insertBefore(d,afterEl.nextSibling);
  return d;
}
function bindChipStrip(boxId,attr,dict,stripEl,getCurFn){
  var box=el(boxId);if(!box||!stripEl)return;
  box.querySelectorAll('.echip,.skchip').forEach(function(ch){
    var k=ch.getAttribute(attr)||'';
    var cleanK=k.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();
    var tip=dict[k]||dict[cleanK]||'';
    if(tip)ch.title=tip;
  });
  function showDefault(){stripEl.innerHTML=getCurFn();}
  box.addEventListener('mouseover',function(ev){
    var ch=_ccClosest(ev,'.echip,.skchip');if(!ch)return;
    var k=ch.getAttribute(attr)||'',cleanK=k.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();
    var tip=dict[k]||dict[cleanK];
    if(tip){
      var disNote=ch.classList.contains('dis')?' <span class="cc-it-dim">（当前 0 槽或受种族限制，切至【精铸】及以上可点选启用）</span>':'';
      stripEl.innerHTML='<b>✦ 预览：</b>'+tip+disNote;
    }
  });
  box.addEventListener('mouseleave',showDefault);
  box.addEventListener('click',function(ev){
    var ch=_ccClosest(ev,'.echip,.skchip');
    setTimeout(function(){
      if(ch){
        var k=ch.getAttribute(attr)||'',cleanK=k.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();
        var tip=dict[k]||dict[cleanK];
        if(tip){
          var disNote=ch.classList.contains('dis')?' <span class="cc-it-dim">（当前为 0 槽，请先在上方选【精铸】/【魔导】/【史诗】品阶后再点击启用）</span>':'';
          stripEl.innerHTML='<b>✦ '+cleanK+'：</b>'+tip+disNote+'<div class="cc-it-dim" style="margin-top:2px;">'+getCurFn()+'</div>';
          return;
        }
      }
      showDefault();
    },25);
  });
  showDefault();
}
// 1. 宝石速查总表 + 双槽实时加成条
var accLbl=el('accField')&&el('accField').querySelector('label');
if(accLbl&&!el('ccGemRefBtn')){
  var btn=document.createElement('button');btn.type='button';btn.id='ccGemRefBtn';btn.className='cc-gem-toggle';btn.textContent='📖 8种宝石加成速查';
  var sp=accLbl.querySelector('#jConflictHint');if(sp)sp.parentNode.insertBefore(btn,sp);else accLbl.appendChild(btn);
  var ref=document.createElement('div');ref.id='ccGemRefGrid';ref.className='cc-gem-ref';
  ref.innerHTML=Object.keys(GEM_DESC).map(function(k){return '<div>'+GEM_DESC[k]+'</div>';}).join('');
  accLbl.parentNode.insertBefore(ref,accLbl.nextSibling);
  btn.onclick=function(){var op=ref.classList.toggle('open');btn.textContent=op?'▾ 收起宝石速查':'📖 8种宝石加成速查';_ccReqResize();};
}
[1,2].forEach(function(idx){
  var gb=el('jGemChips'+idx);
  var stEl=mkStrip(gb,'jGemInfo'+idx,'');
  bindChipStrip('jGemChips'+idx,'data-gem',GEM_DESC,stEl,function(){
    var v=el('pAcc'+idx)?el('pAcc'+idx).value.trim():'';
    var gs=parseAccGems(v);
    if(!v||v==='无')return '<span class="cc-it-dim">💡 悬停或点击上方宝石查看加成；选带槽饰品（精铸1槽/魔导2槽/史诗3槽）即可镶嵌生效。</span>';
    if(!gs.length)return '<span class="cc-it-dim">💎 尚未镶嵌宝石（悬停/点击上方宝石芯片查看精确战斗加成）。</span>';
    return '<b>💎 当前镶嵌生效：</b>'+gs.map(function(g){return GEM_DESC[g]||g;}).join(' ｜ ');
  });
});
// 2. 武器 / 副手 / 防具铭文说明条
var _enchRefreshers=[];
[
  ['wEnchChips','data-we','wEnchInfo','pWeapon','⚔️ 武器铭文：悬停或点选标签查看特效与解锁武器技（精铸1槽/魔导2槽/史诗3槽）。'],
  ['w2EnchChips','data-w2e','w2EnchInfo','pWeapon2','🥈 银剑铭文（仅猎魔人可用）：悬停或点选标签为猎魔银剑附加铭文与武器技，战斗中与主手钢剑0回合自由切换。'],
  ['oEnchChips','data-oe','oEnchInfo','pOffhand','🛡️ 副手铭文：支持盾牌（常驻减伤+抗暴+盾势反击）与双持短刃/轻弩/魔导法典（连携追击+跨属连招）！'],
  ['aEnchChips','data-ae','aEnchInfo','pArmor','🧥 防具铭文：悬停或点选标签查看防护特效与解锁防具技（重甲减伤/轻甲闪暴/布甲省蓝回蓝）。']
].forEach(function(cfg){
  var stEl=mkStrip(el(cfg[0]),cfg[2],'');
  function renderEnch(){
    var v=el(cfg[3])?el(cfg[3]).value:'';
    var pm=v.match(/[（(]([^）)]+)[）)]/);
    if(!pm)return '<span class="cc-it-dim">'+cfg[4]+'</span>';
    var parts=pm[1].split(/[·、,，\s]+/).map(function(x){return x.trim();}).filter(function(x){return !!ENCH_DESC[x];});
    if(!parts.length)return '<span class="cc-it-dim">'+cfg[4]+'</span>';
    return '<b>✦ 已选铭文：</b>'+parts.map(function(p){return ENCH_DESC[p];}).join(' ｜ ');
  }
  bindChipStrip(cfg[0],cfg[1],ENCH_DESC,stEl,renderEnch);
  _enchRefreshers.push(function(){if(stEl)stEl.innerHTML=renderEnch();});
  if(el(cfg[3]))el(cfg[3]).addEventListener('input',function(){if(stEl)stEl.innerHTML=renderEnch();});
});
// 3. 职业分支说明条
var brSel=el('pBranch'),brStrip=mkStrip(brSel,'branchInfoStrip','');
function updBrStrip(){
  if(!brStrip||!brSel)return;
  var bv=brSel.value||'';
  if(!bv||brSel.disabled){brStrip.innerHTML='<span class="cc-it-dim">💡 常规六职满 Lv.5 后可择定专属分支（如盾剑壁垒/重刃破甲/元素轰炸），战斗自动结算武器克制链与分支技。</span>';return;}
  brStrip.innerHTML='<b>🌟 '+bv+'：</b>'+(BR_DESC[bv]||'已择定该分支，战斗自动激活对应克制与分支技能树。');
}
if(brSel)brSel.addEventListener('change',updBrStrip);
// 4. 技能即时解读条
var skStrip=mkStrip(el('skillChips'),'skInfoStrip','');
function renderCurSkills(){
  var raw=el('pSkills')?el('pSkills').value:'';
  var arr=raw.split(/[,，、]/).map(function(x){return x.trim();}).filter(Boolean);
  if(!arr.length)return '<span class="cc-it-dim">💡 点击上方技能芯片快速追加，悬停即可查看蓝耗与定位。</span>';
  var items=arr.slice(0,5).map(function(s){
    var cn=s.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();
    var mpM=s.match(/(\d+\s*MP[^）)]*)/i);
    var d=SK_DESC[cn]||(mpM?mpM[1]+' · 战斗面板实时实算':'职业/装备专属技，战斗面板实时实算');
    return '<b>'+cn+'</b>('+d+')';
  });
  return '📜 <b>当前已配技能：</b>'+items.join(' · ')+(arr.length>5?(' …等共'+arr.length+'门'):'');
}
bindChipStrip('skillChips','data-sk',SK_DESC,skStrip,renderCurSkills);
if(el('pSkills'))el('pSkills').addEventListener('input',function(){if(skStrip)skStrip.innerHTML=renderCurSkills();});
// 5. 专长与资质即时解读条
var ftStrip=mkStrip(el('featChips'),'ftInfoStrip','');
function renderCurFeats(){
  var raw=el('pFeats')?el('pFeats').value:'';
  var arr=raw.split(/[,，、;；]/).map(function(x){return x.trim();}).filter(Boolean);
  if(!arr.length)return '<span class="cc-it-dim">💡 悬停或点选上方专长标签查看完整机制（每项专长均直接改写战斗规则，非白板加数值）。</span>';
  return '⚔️ <b>当前专长：</b>'+arr.map(function(f){var cn=f.replace(/^【[^】]+】/,'').trim();return '<b>'+cn+'</b>：'+(FT_DESC[cn]||'战斗面板实时结算');}).join(' ｜ ');
}
bindChipStrip('featChips','data-ft',FT_DESC,ftStrip,renderCurFeats);
if(el('pFeats'))el('pFeats').addEventListener('input',function(){if(ftStrip)ftStrip.innerHTML=renderCurFeats();});
(function(){var ms=el('pMvuSplit');if(!ms)return;try{var _cur=window.parent&&window.parent.__eldMvuSplitMode&&window.parent.__eldMvuSplitMode.isOn();if(_cur)ms.value='1';}catch(e){}ms.addEventListener('change',function(){var on=(ms.value==='1');try{if(window.parent&&window.parent.__eldMvuSplitMode)window.parent.__eldMvuSplitMode.set(on);else if(window.top&&window.top.localStorage)window.top.localStorage.setItem('eld_mvu_split_mode',on?'1':'0');}catch(e){}});})();
(function(){var hm=el('pHardMode');if(!hm)return;_syncHardModeUi(_getHardModeOn());hm.addEventListener('change',function(){_setHardModeOn(hm.checked,true);});})();
window.__ccRefreshGuides=function(){
  updBrStrip();
  _enchRefreshers.forEach(function(fn){try{fn();}catch(e){}});
  if(skStrip)skStrip.innerHTML=renderCurSkills();
  if(ftStrip)ftStrip.innerHTML=renderCurFeats();
  [1,2].forEach(function(i){var s=el('jGemInfo'+i);if(s){var v=el('pAcc'+i)?el('pAcc'+i).value.trim():'',gs=parseAccGems(v);s.innerHTML=(!v||v==='无')?'<span class="cc-it-dim">💡 悬停或点击上方宝石查看加成；选带槽饰品（精铸1槽/魔导2槽/史诗3槽）即可镶嵌生效。</span>':(!gs.length?'<span class="cc-it-dim">💎 尚未镶嵌宝石（悬停/点击上方宝石芯片查看精确战斗加成）。</span>':'<b>💎 当前镶嵌生效：</b>'+gs.map(function(g){return GEM_DESC[g]||g;}).join(' ｜ '));}});
};
setTimeout(window.__ccRefreshGuides,100);
})();
var CC_RACE_SYN=[
{re:/羽蛇/,t:'羽蛇裔（天羽星象）',j:{'游侠':'远伤+6%·暴击+5%','法师':'风/光法伤+6%'}},
{re:/月光蛾/,t:'月光蛾裔（星鳞夜蛾）',j:{'咒术师':'控场/魅惑+8%','刺客':'夜战闪避+8%·暴击+5%'}},
{re:/石像鬼/,t:'白玉石像鬼裔',j:{'战士':'减伤+8%·盾防+6%','祭司':'护盾+6%'}},
{re:/水母|海月/,t:'琉璃水母裔',j:{'祭司':'治疗+8%·水下全伤+10%','法师':'水/冰法伤+6%'}},
{re:/发条偶/,t:'秘银发条偶',j:{'刺客':'暴击+6%·免毒流血','游侠':'机巧+6%·免毒流血'}},
{re:/傀儡术士|纯血人族|人族·圣职者|^人族$/,t:'纯血人族（全能可塑）',j:{'战士':'物伤+5%','游侠':'暴击+5%','刺客':'闪避+5%','法师':'法伤+5%','咒术师':'控场+6%','祭司':'疗盾+6%','龙骑士':'全伤+5%'}},
{re:/猫裔/,t:'猫裔亚人',j:{'刺客':'暴击+6%·物伤+5%','游侠':'闪避+6%·远伤+5%'}},
{re:/犬裔/,t:'犬裔亚人',j:{'战士':'物伤+7%·减伤+3%','游侠':'物伤+6%·闪避+4%'}},
{re:/兔裔/,t:'垂耳兔裔',j:{'游侠':'闪避+7%·暴击+4%','祭司':'疗净+8%·闪避+4%'}},
{re:/赤狐/,t:'赤狐裔',j:{'法师':'法火+8%','咒术师':'咒伤+6%·控场+6%','游侠':'暴击+5%·闪避+5%'}},
{re:/雪狐/,t:'雪狐裔',j:{'法师':'法冰+8%','祭司':'疗盾+8%·耗蓝-6%'}},
{re:/鹿裔/,t:'鹿裔亚人',j:{'游侠':'闪避+6%·远伤+6%','祭司':'疗盾+8%','法师':'法伤+6%·耗蓝-6%'}},
{re:/星穹星裔|星裔|星民/,t:'星穹星裔',j:{'法师':'星辰法伤+8%·耗蓝-6%','游侠':'空战远伤+7%·闪避+5%','祭司':'星辉疗盾+8%'}},
{re:/浮绒云羊|云羊/,t:'浮绒云羊族',j:{'祭司':'疗盾+9%','游侠':'闪避+7%·远伤+5%','法师':'耗蓝-6%·护盾+6%'}},
{re:/绯铃角魔/,t:'绯铃角魔（嗜盐凝蜜 · 听风花孕）',j:{'祭司':'花露疗盾+8%·五感洞察','游侠':'闪避+6%·侦察+10%','法师':'耗蓝-5%·音控+8%'}},
{re:/曜角太古真魔|曜角真魔/,t:'🔥 曜角太古真魔（1.8× EXP · 魔皇血脉 · 免跨职）',j:{'曜角太古真魔':'HP162+48Lv·MP60+26Lv·基伤19+9Lv·全伤+10%/穿+8%/减8%/吸8%·赤曜真魔解放·对表界魔族+50%·对圣裔+28%/碎盾+50%/蚀愈-45%（人族除罗布尔见而诛之）'}},
{re:/烬火贵裔|灰烬圣裔/,t:'🔥 烬火贵裔（2.0× EXP · 熔金余烬脉）',j:{'战士':'+25%血蓝/+20%基伤·重兵+10%·炎减30%·对魔族+35%·渎圣+22%','法师':'+25%血蓝/+20%基伤·炎减30%·渎圣+22%','咒术师':'+25%血蓝/+20%基伤·炎减30%·渎圣+22%'}},
{re:/冥灯烛裔|渡魂灯灵/,t:'🔥 冥灯烛裔（2.0× EXP · 引魂提灯）',j:{'咒术师':'+25%血蓝/+20%基伤·魔咒+10%·控+8%·魂抗25%·对魔族+35%·渎圣+22%','法师':'+25%血蓝/+20%基伤·魔咒+10%·魂抗25%','祭司':'+25%血蓝/+20%基伤·控+8%·魂抗25%'}},
{re:/夜光菌灵|绯伞菌灵|炭灰菌灵/,t:'🔥 夜光菌灵（2.0× EXP · 活体菌伞冠）',j:{'法师':'+25%血蓝/+20%基伤·疗盾+12%·免热毒·对魔族+35%·渎圣+22%','祭司':'+25%血蓝/+20%基伤·疗盾+12%·免热毒','咒术师':'+25%血蓝/+20%基伤·毒控+12%·免热毒'}},
{re:/三尾狱犬裔|刻耳柏洛斯裔/,t:'🔥 冥门三尾狱犬裔（2.0× EXP · 三尾燃烬）',j:{'战士':'+25%血蓝/+20%基伤·连追穿+10%·暴+5%·对魔族+35%·渎圣+22%','刺客':'+25%血蓝/+20%基伤·连追穿+10%·暴+5%','游侠':'+25%血蓝/+20%基伤·穿+10%·暴+5%'}},
{re:/龙之子|半龙人/,t:'龙之子 / 圣·龙之子（双版本独立专精 · 全兵器免跨职）',j:{'龙之子':'原初七脉（红伤+8% / 白闪疗+8% / 黑穿+8%暴+6% / 双脉收敛 / 深渊伤穿+6%吸5%）','圣·龙之子':'独立圣光/破魔七脉（圣焰破魔+10% / 圣洁疗盾+10%破魔+6% / 圣裁穿+8%暴+6%破魔+6% / 双脉圣辉破魔+8%·高双抗 + 圣血破魔+35%）'}},
{re:/战兽人|熊裔|狮裔|蛮牛/,t:'重装战兽人',j:{'战士':'物伤+8%·护盾韧性+4%','龙骑士':'冲锋物伤+7%'}},
{re:/矮人/,t:'山岭矮人',j:{'战士':'物伤+8%·减伤+3%'}},
{re:/人马/,t:'人马族',j:{'战士':'长矛物伤+8%·暴击+4%','游侠':'骑射远伤+7%·闪避+6%','祭司':'风泉疗盾+7%'}},
{re:/暗精灵/,t:'暗精灵',j:{'刺客':'暴击+6%·物毒+7%','咒术师':'咒伤+8%·控场+6%','法师':'法伤+7%','战士':'暴击+5%·闪避+5%'}},
{re:/精灵/,t:'森精灵',j:{'游侠':'暴击+6%·远伤+7%','法师':'法伤+7%·耗蓝-8%','祭司':'疗盾+8%'}},
{re:/人鱼/,t:'人鱼族',j:{'法师':'法水+8%·耗蓝-6%','祭司':'疗盾+8%·耗蓝-6%','咒术师':'海妖控场+8%'}},
{re:/羽翼|哈比/,t:'羽翼族（哈比）',j:{'游侠':'远伤+7%·闪避+6%','刺客':'闪避+7%·暴击+5%','法师':'风法+6%·闪避+5%'}},
{re:/极夜冰雷|冰雷双脉/,t:'极夜冰雷双脉龙（25×Lv²）',j:{'亚龙血脉':'冰雷双抗40%·超导碎甲','法师':'冰雷+9%·冻僵','咒术师':'咒伤+9%·控+8%','刺客':'暴+7%·闪+6%'}},
{re:/雷炎熔穹|雷炎双脉/,t:'雷炎熔穹双脉龙（25×Lv²）',j:{'亚龙血脉':'火雷双抗40%·超载破招','战士':'物火雷+9%·穿+6%','法师':'火雷+9%','咒术师':'咒伤+8%·穿+6%'}},
{re:/辉金霜焰|霜烬/,t:'辉金霜焰双脉龙（25×Lv²）',j:{'亚龙血脉':'火冰双抗40%·融化+15%','战士':'物火+9%','法师':'冰火+9%·融化','祭司':'疗盾+9%·省蓝6%'}},
{re:/堕落魔龙/,t:'深渊堕落魔龙（30×Lv²）',j:{'战士':'物火+9%·穿+6%','法师':'暗火+9%','咒术师':'咒伤+9%'}},
{re:/亚龙|飞龙|地行龙/,t:'劣血亚龙（五阶爪鳞·禁六职）',j:{'亚龙血脉':'本源爪息+8%·龙鳞减3%·控/穿+6%'}},
{re:/红龙/,t:'炽焰红龙裔（龙化切龙鳞龙技）',j:{'战士':'物火+8%','法师':'法火+8%','龙骑士':'全伤+7%'}},
{re:/白龙|银龙/,t:'霜雪白龙裔（龙化切龙鳞龙技）',j:{'法师':'法冰+8%','祭司':'疗愈+8%·护盾+5%'}},
{re:/黑龙/,t:'暗雷黑龙裔（龙化切龙鳞龙技）',j:{'战士':'物伤+8%·穿甲+5%','法师':'法雷+8%','咒术师':'咒伤+7%·穿甲+5%'}},
{re:/上位魔裔|永夜魔王/,t:'上位魔裔/魔王',j:{'法师':'法伤+8%·耗蓝-6%','咒术师':'咒伤+8%','战士':'魔剑物伤+7%'}},
{re:/魅魔/,t:'魅魔族',j:{'咒术师':'咒伤+7%·控场+8%','刺客':'闪避+6%·暴击+6%'}},
{re:/血族|吸血鬼|血奴/,t:'绯红血族',j:{'刺客':'暴击+6%·物伤+7%','咒术师':'咒伤+8%·耗蓝-6%','战士':'物伤+6%·闪避+5%'}},
{re:/魔狼/,t:'魔狼族',j:{'战士':'物伤+8%·暴击+4%','游侠':'物伤+6%·闪避+5%'}},
{re:/哥布林/,t:'哥布林',j:{'刺客':'暴击+6%·闪避+5%','游侠':'远伤+6%·闪避+5%','咒术师':'咒伤+5%'}},
{re:/史莱姆/,t:'史莱姆族',j:{'法师':'法伤+7%·耗蓝-6%','战士':'减伤+4%·护盾+6%'}},
{re:/不死|骸骨|巫妖|冥裔/,t:'不死冥裔',j:{'咒术师':'咒伤+8%·耗蓝-6%','法师':'法伤+8%','战士':'物伤+6%·减伤+3%'}},
{re:/蛇尾|拉弥亚/,t:'蛇尾裔（拉弥亚）',j:{'咒术师':'咒伤+7%·控场+7%','战士':'物伤+7%·暴击+4%'}},
{re:/蛛网|阿剌克涅/,t:'蛛网裔（阿剌克涅）',j:{'刺客':'暴击+6%·闪避+6%','咒术师':'咒伤+7%·控场+7%'}},
{re:/豺狼人/,t:'豺狼人',j:{'战士':'物伤+7%·暴击+5%','游侠':'远伤+6%·闪避+4%'}},
{re:/食人魔/,t:'食人魔',j:{'战士':'物伤+9%·穿甲+5%'}},
{re:/狗头人/,t:'狗头人',j:{'游侠':'远伤+6%·暴击+5%','刺客':'闪避+6%'}},
{re:/食尸鬼/,t:'食尸鬼族',j:{'刺客':'暴击+7%·物伤+6%','咒术师':'咒伤+7%'}},
{re:/怨灵|幽魂/,t:'怨灵与幽魂',j:{'咒术师':'咒伤+8%·闪避+6%','法师':'法伤+7%·闪避+5%'}},
{re:/梦魇/,t:'梦魇',j:{'咒术师':'咒伤+8%·控场+8%','刺客':'闪避+7%·暴击+5%'}},
{re:/花灵/,t:'森妖花灵',j:{'祭司':'疗盾+9%·耗蓝-6%','法师':'法伤+7%·耗蓝-6%','咒术师':'控场+7%'}},
{re:/人偶/,t:'觉醒魔导人偶',j:{'法师':'法伤+7%·耗蓝-8%','战士':'护盾+7%·减伤+4%'}},
{re:/火灵/,t:'熔岩火灵',j:{'法师':'法火+9%','咒术师':'咒伤+7%'}},
{re:/冰元素/,t:'极地冰元素',j:{'法师':'法冰+9%·耗蓝-6%','祭司':'冰盾+8%'}},
{re:/海怪|巨章|利维坦|克拉肯/,t:'深海海怪',j:{'战士':'物伤+8%·减伤+4%','法师':'法水+8%'}},
{re:/魔兽|狮鹫|奇美拉|九头蛇/,t:'荒野/幻想魔兽',j:{'战士':'物伤+8%·暴击+4%','游侠':'远伤+6%·闪避+5%'}},
{re:/机械天使/,t:'机械天使[伪附身]',j:{'战士':'全伤+15%·减伤+8%·克暗+20%','游侠':'全伤+15%·减伤+8%·克暗+20%','刺客':'全伤+15%·减伤+8%·克暗+20%','法师':'全伤+15%·减伤+8%·克暗+20%','咒术师':'全伤+15%·减伤+8%·克暗+20%','祭司':'全伤+15%·受疗+20%·克暗+20%'}},
{re:/灵体恶魔/,t:'灵体恶魔[伪附身]',j:{'战士':'全伤+30%·暴+12%·吸血10%','游侠':'全伤+30%·暴+12%·吸血10%','刺客':'全伤+30%·暴+12%·吸血10%','法师':'全伤+30%·暴+12%·吸血10%','咒术师':'全伤+30%·暴+12%·吸血10%','祭司':'全伤+30%·暴+12%·吸血10%'}}
];
function syncRaceSynHint(){
var bx=el('raceSynBox');if(!bx)return;
var rc=(el('pRace')?el('pRace').value.trim():'')||(el('pRaceSel')?el('pRaceSel').value:'纯血人族');
var jbRaw0=(el('pJob')?el('pJob').value:'未认证').replace(/[（(][^）)]*[）)]/g,'').trim();var jb=(jbRaw0==='圣·龙之子')?'圣·龙之子':jbRaw0.replace(/^圣·/,'');
var rcC=rc.replace(/[（(]原[：:][^）)]*[）)]/g,'').trim();
var hit=null;for(var i=0;i<CC_RACE_SYN.length;i++){if(CC_RACE_SYN[i].re.test(rcC)){hit=CC_RACE_SYN[i];break;}}
if(!hit){bx.innerHTML='🧬 种族职业专精：自定义种族可自由选职（局内点状态栏「种族」可查详情）';return;}
var ks=Object.keys(hit.j),pills=ks.map(function(k){
var act=(jb&&jb!=='未认证'&&jb===k);
return '<span style="display:inline-block;padding:0 5px;margin:1px 3px 1px 0;border-radius:2px;font-size:9.5px;border:1px solid '+(act?'#3c7349;background:#122417;color:#9be0a8;font-weight:bold;':'#3d3421;background:#18140d;color:#8c8270;opacity:.65;')+'">'+(act?'✅ ':'○ ')+k+'：'+hit.j[k]+'</span>';
}).join('');
bx.innerHTML='<div style="margin-bottom:2px;color:#e3c16f;">🧬 <b>'+hit.t+'</b> 专精职业微幅加成（≤10% · '+(jb==='未认证'?'当前未认证·认证对应职业即激活':(hit.j[jb]?'✅ 已激活【'+jb+'】专精':'○ 当前职业未命中本族专精'))+'）：</div><div>'+pills+'</div>';
}
function mkMt(n,ag,lv,rc,w,a,sk,fv,hp,mp,ex,pr,sd){var arr=[ag,'Lv.'+lv,rc,w,a,sk,'好感:'+fv+'/100','生命:'+hp+'/'+hp,'魔力:'+mp+'/'+mp,'经验:0/'+ex,pr||'在场'];if(sd)arr.push('马鞍:'+sd);return n+'{'+arr.join('|')+'}';}
function setPres(s,pr){return String(s||'').replace(/\|(?:在场|不在场[^|}]*)(?=\||\}$)/,'|'+(pr||'在场'));}
var mountMap={
warhorse:{kind:'mount',isHorse:true,n:'逐风（边境军用战马）',s:mkMt('逐风','5岁',8,'边境军用战马 · 魔兽','【精铸】破甲钢蹄','【凡铁】熟皮铁片马铠','【战技】铁蹄冲锋(10MP)',60,395,100,640,'在场','【精铸】铁镫冲锋鞍(免伤+10%·闪避+8%·合击+10%)')},
heavyhorse:{kind:'mount',isHorse:true,n:'铁蹄（帝国重骑骏马）',s:mkMt('铁蹄','6岁',12,'帝国重骑骏马 · 魔兽','【精铸】钢刃战蹄','【精铸】锁子战马铠','【战技】铁蹄破阵冲锋(14MP)',65,535,140,1440,'在场','【精铸】铁镫冲锋鞍(免伤+10%·闪避+8%·合击+10%)')},
nighthorse:{kind:'mount',isHorse:true,n:'绯翼夜魇战马（暗影夜兽）',s:mkMt('绯翼夜魇战马','成年',8,'暗影夜兽 · 魔兽','【精铸】暗影裂蹄','【精铸】黑曜轻马铠','【战技】暗影冲锋(10MP)',60,395,100,640,'在场','【精铸】黑曜夜魇战鞍(免伤+10%·闪避+8%·合击+10%)')},
estelle:{kind:'partner',n:'艾丝特尔（辉金霜焰龙裔[真龙]）',s:mkMt('艾丝特尔','19岁',20,'辉金霜焰龙裔[真龙] · 法师（秘法护阵）','【魔导】晨曦龙晶权杖（烈焰·极寒）','【魔导】白金龙鳞轻纱裙（坚壁）','【魔法】晨曦金炎龙息(24MP·群)、【魔法】霜焰守护壁(18MP)、【神术】凛冬治愈微光(22MP)',80,432,755,10000,'在场').replace(/\}$/,'|饰品:【魔导】星液琉璃坠（镶:红宝石·蓝宝石） · 【魔导】星辉秘银戒（镶:月长石·蓝宝石）|专长:【资质】星辉魔导脉、【专长】元素共鸣、圣泉余晖}')},
wyvern:{kind:'mount',n:'霜翼（霜雪双足飞龙[亚龙]）',s:mkMt('霜翼','8岁',12,'霜雪双足飞龙[亚龙] · 亚龙血脉','【钢爪】银灰飞龙利爪','【坚鳞】银灰飞龙鳞','【龙技】霜爪撕裂(8MP)、【龙技】疾风俯冲(12MP)、【龙息】寒霜冰息(18MP·群)',55,535,140,1440,'在场','【凡铁】行军龙鞍(免伤+5%·闪避+5%)').replace(/\}$/,'|专长:【资质】磐石铁骨、【专长】重甲压制}')},
drake:{kind:'mount',n:'赤岩（岩甲地行龙[亚龙]）',s:mkMt('赤岩','10岁',12,'岩甲地行龙[亚龙] · 亚龙血脉','【钢爪】岩甲熔岩重爪','【坚鳞】赤岩重甲地行鳞','【龙技】灼爪扑袭(8MP)、【龙息】熔岩震荡息(18MP·群)、【龙技】岩崩冲撞(22MP)',55,535,140,1440,'在场','【精铸】铁镫重龙鞍(免伤+10%·闪避+8%·合击+10%)').replace(/\}$/,'|专长:【资质】磐石铁骨、【专长】重甲压制}')},
flame:{kind:'mount',n:'烬翼（炽焰飞龙王[亚龙]）',s:mkMt('烬翼','14岁',18,'炽焰双足飞龙[亚龙] · 亚龙血脉','【魔爪】绯焰龙王利爪','【魔鳞】绯焰王鳞','【龙技】灼爪扑袭(8MP)、【龙息】炽焰龙息(18MP·群)、【龙技】爆炎俯冲爪(22MP)',65,745,200,3240,'在场','【魔导】逐风秘银龙鞍(免伤+15%·闪避+12%·合击+20%)').replace(/\}$/,'|专长:【资质】狂血战魂、【专长】致命要害、绝境反击}')}
};
function isTrueDrgMountKey(mv){return mv==='estelle'||mv==='custom_dragon';}
function buildCustomDragonPartner(){
var nm=(el('cdName')?el('cdName').value.trim():'')||'琉璃';
var age=(el('cdAge')?el('cdAge').value.trim():'')||'19岁';
var dlv=Math.max(10,Math.min(60,parseInt(el('cdLv')?el('cdLv').value:20,10)||20));
var blood=(el('cdBlood')?el('cdBlood').value:'')||'辉金霜焰龙裔[真龙]';
var jFull=(el('cdJob')?el('cdJob').value:'')||'法师（秘法护阵）';
var jBase=jFull.replace(/[（(][^）)]*[）)]/g,'').trim()||'法师';
var look=(el('cdLook')?el('cdLook').value.trim():'')||'星银长发、澄澈龙瞳、流光龙角、织金轻纱战裙';
var pers=(el('cdPers')?el('cdPers').value:'')||'傲娇护短·嘴硬心软';
var pNote=(el('cdPersNote')?el('cdPersNote').value.trim():'');
var vitD=calcVitals(dlv,jBase,blood);
var expD=(/深渊堕落魔龙/.test(blood)?30:(/辉金霜焰|雷炎熔穹|极夜冰雷/.test(blood)?25:10))*dlv*dlv;
var bMap={
'炽焰红龙裔[真龙]':{el:'烈焰',breath:'【龙息】炽焰真红龙息(24MP·群)',wPre:'赤焰龙晶',aPre:'绯红龙鳞',acc:'红宝石·紫水晶',apt:'【资质】狂血战魂',f:'元素共鸣、致命要害'},
'霜雪白龙裔[真龙]':{el:'极寒',breath:'【龙息】霜雪永冻龙息(24MP·群)',wPre:'霜晶寒龙',aPre:'雪白龙鳞',acc:'蓝宝石·月长石',apt:'【资质】磐石铁骨',f:'圣泉余晖、元素共鸣'},
'暗雷黑龙裔[真龙]':{el:'破甲',breath:'【龙息】暗雷震天龙息(24MP·群)',wPre:'黑曜紫雷',aPre:'玄黑龙鳞',acc:'黑曜石·紫水晶',apt:'【资质】影隼灵瞳',f:'致命要害、元素共鸣'},
'辉金霜焰龙裔[真龙]':{el:'烈焰·极寒',breath:'【魔法】晨曦金炎龙息(24MP·群)',wPre:'晨曦霜焰',aPre:'白金龙鳞',acc:'红宝石·蓝宝石',apt:'【资质】星辉魔导脉',f:'元素共鸣、圣泉余晖'},
'雷炎熔穹龙裔[真龙]':{el:'烈焰·破甲',breath:'【龙息】熔穹雷炎龙息(24MP·群)',wPre:'熔雷赤曜',aPre:'赤黑龙鳞',acc:'红宝石·黑曜石',apt:'【资质】狂血战魂',f:'元素共鸣、致命要害'},
'极夜冰雷龙裔[真龙]':{el:'极寒·破甲',breath:'【龙息】极夜冰雷龙息(24MP·群)',wPre:'极夜星雷',aPre:'夜蓝龙鳞',acc:'蓝宝石·黑曜石',apt:'【资质】星辉魔导脉',f:'元素共鸣、法术默发'},
'深渊堕落魔龙[真龙]':{el:'破魔·烈焰',breath:'【龙息】深渊黑焰龙息(26MP·群)',wPre:'深渊魔晶',aPre:'黑曜暗红龙鳞',acc:'黑曜石·红宝石',apt:'【资质】狂血战魂',f:'致命要害、嗜血追猎'}
};
var bm=bMap[blood]||bMap['辉金霜焰龙裔[真龙]'];
var wByJ={
'法师':'【魔导】'+bm.wPre+'权杖（'+bm.el+'）',
'祭司':'【魔导】'+bm.wPre+'圣典（'+bm.el+'）',
'咒术师':'【魔导】'+bm.wPre+'魔典（'+bm.el+'）',
'战士':'【魔导】'+bm.wPre+'龙骑剑（'+bm.el+'）',
'刺客':'【魔导】'+bm.wPre+'双刃（'+bm.el+'）',
'游侠':'【魔导】'+bm.wPre+'龙角长弓（'+bm.el+'）'
};
var aByJ={
'战士':'【魔导】'+bm.aPre+'轻战铠（坚壁）',
'游侠':'【魔导】'+bm.aPre+'猎装（偏折）',
'刺客':'【魔导】'+bm.aPre+'夜行轻装（偏折）'
};
var skByJ={
'法师':bm.breath+'、【魔法】龙鳞秘法护壁(18MP)、【魔法】星陨爆裂(36MP·群)',
'祭司':bm.breath+'、【神术】圣光庇护盾(18MP)、【神术】凛冬治愈微光(22MP)',
'咒术师':bm.breath+'、【咒术】猩红蚀心咒(16MP)、【咒术】迷梦魅惑领域(22MP·群)',
'战士':bm.breath+'、【战技】碎骨重锤(20MP)、【战技】龙血破锋斩(14MP)',
'刺客':bm.breath+'、【战技】暗影绝杀突(20MP)、【通用】暗影潜行(8MP)',
'游侠':bm.breath+'、【战技】鹰眼穿甲狙击(18MP)、【战技】疾风连射(14MP)'
};
var wpn=wByJ[jBase]||wByJ['法师'];
var arm=aByJ[jBase]||('【魔导】'+bm.aPre+'轻纱战裙（坚壁）');
var sks=skByJ[jBase]||skByJ['法师'];
var sStr=mkMt(nm,age,dlv,blood+' · '+jFull,wpn,arm,sks,80,vitD.hp,vitD.mp,expD,'在场').replace(/\}$/,'|饰品:【魔导】星液龙晶坠（镶:'+bm.acc+'）|专长:'+bm.apt+'、【专长】'+bm.f+'}');
return {kind:'partner',isCustomDragon:true,n:nm+'（'+blood+'）',shortName:nm,age:age,lv:dlv,blood:blood,job:jFull,look:look,pers:pers+(pNote?' · '+pNote:''),s:sStr};
}

var coletteStr=mkMt('科莱特','21岁',10,'纯血人族 · 刺客（毒刃机关）','【精铸】银餐刀暗刃','【精铸】防刃黑白蕾丝女仆礼装','【战技】淬毒突刺(10MP)、【通用】疾步闪避(6MP)、【通用】战地急救(8MP)',45,340,185,1000).replace(/\}$/,'|饰品:【凡铁】素银风铃脚链|专长:【资质】凡骨、【专长】极速二连|副职:荒野料理匠师(7/10) · 魔导裁缝匠师(5/10)}');
var paladinServStr=mkMt('奥德里奇','26岁',15,'纯血人族 · 战士（盾剑壁垒）','【精铸】圣殿白银长剑（锋锐） ＋ 【精铸】白狮圣殿鸢盾','【精铸】白狮圣殿半身甲（坚壁）','【战技】裂甲重斩(8MP)、【战技】旋风横扫(16MP·群)、【战技】举盾猛击(14MP)',50,640,170,2250).replace(/\}$/,'|饰品:【精铸】白百合银链（镶:月长石）|专长:【资质】磐石铁骨、【专长】以盾为刃}');
function mkEst(n,a,b,c,d,pr,fd,e,rev,g,h){return n+'{'+[a,b,'领民:'+c,'民心:'+d,'繁荣:'+pr,'粮储:'+fd,'守备:'+e,'收支:'+rev,'基建:'+g,'内法:'+h].join('|')+'}';}
function mkShop(n,a,b,c,d,sn,st,e,rev,g,h){return n+'{'+[a,b,'雇员:'+c,'商誉:'+d,'商脉:'+sn,'货仓:'+st,'护卫:'+e,'收支:'+rev,'商路:'+g,'商规:'+h].join('|')+'}';}
function mkShip(n,a,b,hull,c,d,can,e,rev,g,h){return n+'{'+[a,b,'船体:'+hull,'船员:'+c,'士气:'+d,'火炮:'+can,'武装:'+e,'收支:'+rev,'改装:'+g,'船规:'+h].join('|')+'}';}
function mkFree(n,a,b,c,d,pro,food,e,rev,g,h){return n+'{'+[a,b,'领民:'+c,'民心:'+d,'繁荣:'+pro,'粮储:'+food,'守备:'+e,'收支:'+rev,'基建:'+g,'自治法:'+h].join('|')+'}';}
function mkPort(n,a,b,ber,rep,tax,wh,grd,rev,bld,law){return n+'{'+[a,b,'泊位:'+ber,'港誉:'+rep,'税率:'+tax,'港仓:'+wh,'水师:'+grd,'收支:'+rev,'港建:'+bld,'港规:'+law].join('|')+'}';}
function mkBld(n,a,b,c,d,cellar,e,rev,g,h){return n+'{'+[a,b,'采血领民:'+c,'威望:'+d,'血窖:'+cellar,'守备:'+e,'收支:'+rev,'设施:'+g,'血律:'+h].join('|')+'}';}
function mkDrg(n,a,b,c,d,vault,e,rev,g,h){return n+'{'+[a,b,'眷属:'+c,'龙威:'+d,'宝窟:'+vault,'守备:'+e,'收支:'+rev,'设施:'+g,'巢律:'+h].join('|')+'}';}
function mkLair(n,a,b,c,d,vault,e,rev,g,h){return n+'{'+[a,b,'魔仆:'+c,'魔威:'+d,'魔窟:'+vault,'守备:'+e,'收支:'+rev,'设施:'+g,'巢规:'+h].join('|')+'}';}
function mkRetail(n,z,tp,ownTier,mgr,src,pr,rep,gross,net){return n+'{'+['门店·'+z,tp+'·'+ownTier,'店长:'+mgr,'货源:'+src,'定价:'+pr,'口碑:'+rep,'周营业额:'+gross+'金','库存:充足','周净利:'+net+'金'].join('|')+'}';}
var estateMap={
monster_lair:{isMonsterLair:true,nbrs:['罗布尔灰色镇{东15公里|领主:三方共治议会(中立·灰色商镇)|关系:中立·好感5/100|守备:40人·Lv.8佣兵卫队|领况:繁荣70/100·百族混居·锈钥匙暗巷黑市|动向:认晶不认种·可经暗线销赃与换取军备}'],n:'腐骨暗影魔窟',loc:'黑暗森林南缘 · 腐骨暗影魔窟',s:mkLair('腐骨暗影魔窟','黑暗森林南缘·魔物巢域','Lv.1·荒野魔窟','24人','72/100','暗影魔晶与战利品(140晶)','12人·Lv.6巢穴魔卫','入25金25银-出4金77银=净+20金48银','毒瘴菌圃×1(4人·产菌3筐)、魔晶矿脉×1(5人·采晶2簇)、陷阱迷道×1(3人·防卫1道)、战利品黑窖×1(4人·销赃1窖)','魔威统御、魔晶供奉、吞晶节能令'),sv:'',svName:'哥布林黑窖管事与魔卫头目（守巢待命）'},
retail_smith:{isRetailShop:true,shopType:'smith',n:'铁砧星火工坊',loc:'中环商道 · 银溪渡铁砧星火工坊',s:mkRetail('铁砧星火工坊','中环商道镇（银溪渡/晨钟城）','武器防具工坊','1阶(自有)','亲自看店','本地散批','平价稳流','3.0★',59,16),sv:'',svName:'打铁学徒（守炉待命）'},
retail_alch:{isRetailShop:true,shopType:'alch',n:'翠露炼金魔药屋',loc:'中环商道 · 银溪渡翠露炼金魔药屋',s:mkRetail('翠露炼金魔药屋','中环商道镇（银溪渡/晨钟城）','炼金魔药屋','1阶(自有)','亲自看店','本地散批','平价稳流','3.0★',54,16),sv:'',svName:'抓药小学徒（守柜待命）'},
retail_cafe:{isRetailShop:true,shopType:'cafe',n:'绯铃茶肆酒馆',loc:'中环商道 · 银溪渡绯铃茶肆酒馆',s:mkRetail('绯铃茶肆酒馆','中环商道镇（银溪渡/晨钟城）','甜点茶肆 · 特色酒馆','1阶(自有)','亲自看店','本地散批','平价稳流','3.0★',49,14),sv:'',svName:'茶肆跑堂伙计（迎客待命）'},
retail_lux:{isRetailShop:true,shopType:'lux',n:'星绸奇珍华服阁',loc:'中环商道 · 银溪渡星绸奇珍华服阁',s:mkRetail('星绸奇珍华服阁','中环商道镇（银溪渡/晨钟城）','奇珍饰品 · 华服裁缝阁','1阶(自有)','亲自看店','本地散批','平价稳流','3.0★',69,19),sv:'',svName:'量衣裁缝学徒（理货待命）'},
retail_mount:{isRetailShop:true,shopType:'mount',n:'逐风坐骑驿坊',loc:'中环商道 · 银溪渡逐风坐骑驿坊',s:mkRetail('逐风坐骑驿坊','中环商道镇（银溪渡/晨钟城）','宠兽 · 坐骑驿坊','1阶(自有)','亲自看店','本地散批','平价稳流','3.0★',57,16),sv:'',svName:'马厩照料马夫（守栏待命）'},
retail_pawn:{isRetailShop:true,shopType:'pawn',n:'锈铃暗巷典当行',loc:'中央缓冲带 · 罗布尔锈铃暗巷典当行',s:mkRetail('锈铃暗巷典当行','罗布尔/东海大港/荒漠绿洲','暗巷杂货 · 黑市典当行','1阶(自有)','亲自看店','本地散批','平价稳流','3.0★',85,31),sv:'',svName:'暗巷鉴宝伙计（盯梢待命）'},
drg_cliff:{isDragonLair:true,nbrs:['雪线黑曜堡垒{北8公里|领主:卡琳娜(Lv.35·暗雷黑龙裔[真龙]·战士·雪线统领)|关系:友善·好感30/100|守备:45人·Lv.20黑龙卫|领况:龙威85/100·宝窟丰盈·寒铁与雷晶|动向:前线巡防·可邀饮酒比武}','冰晶暖穹村{西18公里|领主:米娅(Lv.28·霜雪白龙裔[真龙]·祭司·冰晶守护)|关系:友善·好感35/100|守备:28人·Lv.16白龙卫|领况:龙威80/100·宝窟温润·雪莓酒与冰晶|动向:极光结界维护·常赠雪莓甜点}'],n:'霜焰悬崖栖巢',loc:'极北雪线南崖 · 霜焰悬崖栖巢',s:mkDrg('霜焰悬崖栖巢','极北·雪线南崖','一阶·悬崖栖巢','18人','70/100','金币与寒霜魔晶(180晶)','10人·Lv.12亚龙卫','入16金52银-出5金29银=净+11金23银','地热灵泉×1(3人·温巢1泉)、高空龙哨×1(4人·警戒1哨)、宝窟外市×1(5人·商脉1市)','龙威威严、善待受庇亚龙'),sv:'',svName:'雪线亚龙巡哨（守巢待命）'},
drg_keep:{isDragonLair:true,nbrs:['赤焰王庭{北10公里|领主:阿斯塔莉亚(Lv.42·炽焰红龙裔[真龙]·战士·第一皇女)|关系:友善·好感30/100|守备:120人·Lv.28赤阳禁卫|领况:龙威95/100·宝窟传世·赤焰龙晶|动向:北境统帅·关注新晋龙堡主}','龙脊王城外峰{东12公里|领主:巴克(Lv.32·暗雷黑龙裔[真龙]·战士·锻造宗师)|关系:友善·好感25/100|守备:50人·Lv.22龙锻护卫|领况:龙威88/100·宝窟炽盛·龙鳞锻材|动向:地热锻炉互通矿脉}'],n:'赤曜秘窟龙堡',loc:'极北赤焰王庭南崖 · 赤曜秘窟龙堡',s:mkDrg('赤曜秘窟龙堡','极北·赤焰王庭南崖','二阶·秘窟龙堡','32人','76/100','金币与高纯龙晶(420晶)','18人·Lv.18黑曜龙卫','入37金62银-出12金71银=净+24金91银','熔岩锻炉×1(5人·工坊1炉)、地热灵泉×1(3人·温巢1泉)、龙巢孵育池×1(4人·孵育2蛋)、宝窟外市×1(5人·商脉1市)','龙威威严、外客献晶入市'),sv:'',svName:'黑曜龙卫与雪狐账房（守巢待命）'},
freehold_outland:{isFreehold:true,nbrs:['罗布尔灰色镇{东12公里|领主:三方共治议会(中立·灰色商镇)|关系:中立·好感10/100|守备:40人·Lv.8佣兵卫队|领况:繁荣70/100·百族混居·铁枷奴隶场与锈钥匙黑市|动向:认钱不认出身·可购劳力与销货}'],n:'灰风自由自治领（化外领）',loc:'中央缓冲带 · 灰风自由寨',s:mkFree('灰风自由寨','中央缓冲带·罗布尔西','Lv.1·自由自治领','35人','68/100','34/100','900KG','14人·Lv.5佣兵','入15金35银-出5金28银=净+10金7银','良田麦海Lv.1×2(16人·产粮600KG)、伐木采石场Lv.1×1(10人)','自由互市、万族平等宪章、公允契约仲裁'),sv:'',svName:'自由佣兵头目（驻守待命）'},
port_bay:{isShop:true,isPort:true,n:'风帆荒湾（独立自由港口）',loc:'东海 · 风帆荒湾栈桥',s:mkPort('风帆荒湾','东海·荒礁湾','Lv.1·荒湾木栈','3/4(周泊12艘)','65/100','10%','淡水粮草充足','10人·Lv.5水师','入37金76银-出10金45银=净+27金31银','深水泊位栈桥Lv.1×1、海员酒馆与补给站Lv.1×1','港内禁斗、公允关税'),sv:'',svName:'港务看守老舵手（值守待命）'},
ship_sloop:{isShop:true,isShip:true,n:'“星帆号”单桅武装快船',loc:'东海 · 银锚湾远洋码头',s:mkShip('星帆号','东海·银锚湾','Lv.1·单桅武装快船','800/800','12/16','75/100','2门·凡铁','水手Lv.5','入18金76银-出3金63银=净+15金13银','加固橡木壳(25%)、远洋大货舱Lv.1×1','护商特许令、炮术精训令'),sv:'',svName:'大副老约翰（守船待命）'},
ship_brig:{isShop:true,isShip:true,n:'“破浪号”双桅武装商船',loc:'东海 · 银锚湾远洋码头',s:mkShip('破浪号','东海·银锚湾','Lv.2·双桅武装商船','1600/1600','26/40','78/100','6门·精铸','水手Lv.8','入57金32银-出8金95银=净+48金37银','北境寒铁肋板(45%)、远洋大货舱Lv.1×2、魔导潜水钟Lv.1×1','护商特许令、炮术精训令'),sv:'',svName:'大副老约翰（守船待命）'},
blood_manor:{isBloodCastle:true,nbrs:['苍月孤堡{南6公里|领主:蕾蒂西亚(Lv.28·绯红血族·法师·吸血鬼伯爵)|关系:中立·好感15/100|守备:22人·Lv.10苍月夜卫|领况:威望82/100·血窖16瓶·古画与月霜酒|动向:孤高鉴赏派·满月夜宴可递帖拜访}','绯月主堡{北12公里|领主:卡蜜拉(Lv.38·绯红血族·咒术师·绯月真祖)|关系:友善·好感25/100|守备:60人·Lv.14猩红卫队|领况:威望92/100·血窖40瓶·血庭中枢|动向:统筹猩红圣约议会·高价收百年血酒}'],n:'绯雾暗夜庄园',loc:'永夜魔境 · 血雾带绯雾暗夜庄园',s:mkBld('绯雾暗夜庄园','永夜魔境·血雾带','男爵级暗夜血堡','36人','72/100','8瓶','14人·Lv.7夜行卫队','入24金31银-出10金41银=净+13金90银','恒温地下血窖×1(4人·产血酒2瓶/周)、采血庄园×2(16人·供血8份/周)、暗影警戒结界塔×1(4人·结界1座)、遮阳秘银回廊×1(4人·廊道1段)','温和采血令、暗渠商通令'),sv:selinaServStr,svName:'瑟琳娜（血族贴身女仆长）'},
shop_mid:{isShop:true,n:'金穗微风商行',loc:'中环商道 · 银溪渡金穗微风商行总铺',s:mkShop('金穗微风商行','中环银溪渡','一阶地方铺面·商队马车','12人','68/100','48/100','香料与粮酒货箱','6人·Lv.5护卫','入15金30银-出4金92银=净+10金38银','跨城分号×1(4人·铺面1间)、魔导货车队×1(4人·运力1队)、寄售珍宝阁×1(3人·展柜1阁)','薄利多销、良心商道'),sv:'',svName:'商行老掌柜（日常打理）'},
guild_cross:{isShop:true,n:'鎏金驼铃商行',loc:'三域商道 · 罗布尔鎏金驼铃商行总号',s:mkShop('鎏金驼铃商行','三域交界·罗布尔','二阶区域商行·双线商队','24人','74/100','64/100','跨陆寒铁与丝绸货箱','16人·Lv.8武装护卫','入41金66银-出14金58银=净+27金8银','跨城分号×2(8人·铺面2间)、魔导货车队×2(8人·运力2队)、常备护镖营×1(4人·护卫12人)、恒温酒药冷库×1(3人·冷库1库)','金秤守信、特产跨区专营'),sv:'',svName:'跨区大掌柜（日常打理）'},
baron_west:{nbrs:['铁橡男爵庄园{南8公里|领主:加雷斯(Lv.14·纯血人族·战士·男爵)|关系:友善·好感30/100|守备:26人·Lv.6边防军|领况:民心78/100·繁荣46/100·铁矿与木料|动向:镇守西境长城·愿以精钢换余粮}','晨风羽箭猎庄{东12公里|领主:洛琳(Lv.18·纯血人族·圣·游侠·圣裔)|关系:友善·好感25/100|守备:18人·Lv.7游侠斥候|领况:民心84/100·繁荣50/100·果园与林地草场|动向:帝国五圣苍穹圣羽·清剿西境哥布林可联防}','雷曜黑石圣庄{圣都西北9公里|领主:雷欧妮(Lv.34·单脉暗雷黑·圣·龙之子)|关系:中立·好感15/100|守备:36人·Lv.15玄雷巡骑|领况:民心86/100·繁荣72/100·雷纹精铁与防邪阵盘|动向:帝都七圣龙星环·严守西北防线·极重联防剿邪}'],n:'晨露领·白石男爵庄园',loc:'西境开拓带 · 晨露领白石男爵堡',s:mkEst('晨露领·白石男爵庄园','西境开拓带','Lv.2·白石男爵堡·麦田与牧场','45人','65/100','36/100','1200KG','12人·Lv.4战士','入14金96银-出6金16银=净+8金80银','良田麦海×2(16人·产粮600KG)、战马牧场×1(6人·存马12匹马)、伐木采石场×1(10人·建材1处)','轻税仁政、纯血清律、明法赏罚'),sv:coletteStr,svName:'科莱特（首席女仆长）'},
viscount_mid:{nbrs:['银桥伯爵河谷堡{东3公里|领主:洛兰(Lv.24·纯血人族·法师·伯爵)|关系:中立·好感10/100|守备:36人·Lv.7银蓝私兵|领况:民心64/100·繁荣72/100·河运货栈与麦田|动向:把持银溪渡高商税·可商路谈判或暗流博弈}','琉璃泉伯爵庄园{东25公里|领主:艾薇琳(Lv.25·纯血人族·法师·伯爵)|关系:友善·好感20/100|守备:32人·Lv.8炼金卫队|领况:民心84/100·繁荣76/100·温泉药草|动向:奥蕾莉亚炼金会长封地·高价收魔晶药草}','极夜冰雷圣邸{圣都西南林坡8公里|领主:西尔维娜(Lv.40·双脉极夜冰雷·圣·龙之子)|关系:友善·好感20/100|守备:26人·Lv.17星冰护卫|领况:民心90/100·繁荣78/100·魔导古卷与星象符阵|动向:帝都七圣龙星环·常驻皇家大图书馆·喜收古籍拓片}','圣渊黑玫庄园{圣都南郊黑岩谷10公里|领主:索拉娅(Lv.48·深渊魔龙·圣·龙之子)|关系:中立·好感10/100|守备:30人·Lv.20黑玫圣渊卫|领况:民心82/100·繁荣74/100·黑玫秘酒与暗线情报|动向:帝都七圣龙星环·圣渊悖论禁忌圣女·直入黑岩谷递帖可破冰}'],n:'银溪南岸·子爵商道庄园',loc:'中环商道 · 银溪南岸子爵堡',s:mkEst('银溪南岸·子爵商道庄园','中环黄金商道','Lv.3·狮心子爵堡·商栈与牧场','95人','72/100','56/100','2400KG','28人·Lv.6战士','入70金29银-出20金21银=净+50金8银','良田麦海×3(24人·产粮900KG)、战马牧场×1(6人·存马12匹马)、畜牧牧场×2(12人·存畜80头)、锻造熔炉×1(5人·工坊1座炉)、领地集市×1(8人·商税1市)','标准什二税、亚人特区、明法赏罚、免税自由集市'),sv:coletteStr,svName:'科莱特（首席女仆长）'},
count_inner:{nbrs:['琉璃泉伯爵庄园{西12公里|领主:艾薇琳(Lv.25·纯血人族·法师·伯爵)|关系:友善·好感25/100|守备:32人·Lv.8炼金卫队|领况:民心84/100·繁荣76/100·温泉药草|动向:炼金会长领地·收购高纯草药与葡萄酿}','黑荆棘巡礼庄园{北15公里|领主:薇薇安(Lv.26·纯血人族·圣·咒术师·圣裔)|关系:中立·好感10/100|守备:24人·Lv.9审判庭卫|领况:民心80/100·繁荣60/100·圣辉药田|动向:首席审判官圣赐领·严查领内异端}','极夜冰雷圣邸{圣都西南林坡8公里|领主:西尔维娜(Lv.40·双脉极夜冰雷·圣·龙之子)|关系:友善·好感20/100|守备:26人·Lv.17星冰护卫|领况:民心90/100·繁荣78/100·魔导古卷与星象符阵|动向:帝都七圣龙星环·常驻皇家大图书馆·喜收古籍拓片}','圣渊黑玫庄园{圣都南郊黑岩谷10公里|领主:索拉娅(Lv.48·深渊魔龙·圣·龙之子)|关系:中立·好感10/100|守备:30人·Lv.20黑玫圣渊卫|领况:民心82/100·繁荣74/100·黑玫秘酒与暗线情报|动向:帝都七圣龙星环·圣渊悖论禁忌圣女·直入黑岩谷递帖可破冰}','赤焰圣冠庄园{圣都东崖5公里|领主:赫斯缇亚(Lv.32·单脉炽焰红·圣·龙之子)|关系:友善·好感20/100|守备:28人·Lv.14圣焰龙卫|领况:民心90/100·繁荣76/100·红枫战马与焰纹淬火油|动向:帝都七圣龙星环·好爽比武通商均可登门}'],n:'紫薇晴坡·伯爵大庄园',loc:'内环腹地 · 紫薇晴坡伯爵堡',s:mkEst('紫薇晴坡·伯爵大庄园','内环核心腹地','Lv.4·狮心纹章城堡·葡萄园与草场','180人','75/100','72/100','4200KG','60人·Lv.8战士','入191金15银-出54金12银=净+137金3银','良田麦海×6(48人·产粮1800KG)、战马牧场×2(12人·存马24匹马)、月光葡萄园×3(24人·产酒6桶酒)、药草温室×2(10人·产草8捆草)、领地集市×2(16人·商税2市)、骑士兵营×1(4人·编制20席)','标准什二税、纯血清律、明法赏罚、名酒药草专营'),sv:coletteStr,svName:'科莱特（首席女仆长）'},
holy_grant:{nbrs:['白露百合圣庄{东10公里|领主:赛西莉亚(Lv.25·纯血人族·圣·祭司·圣裔)|关系:友善·好感35/100|守备:20人·Lv.8圣殿护卫|领况:民心90/100·繁荣64/100·白百合药田|动向:晨曦圣女圣庄·常年互通药草与赈济}','黑荆棘巡礼庄园{北14公里|领主:薇薇安(Lv.26·纯血人族·圣·咒术师·圣裔)|关系:友善·好感20/100|守备:24人·Lv.9审判庭卫|领况:民心80/100·繁荣60/100·圣辉药田|动向:首席审判官圣赐领·可联合巡查近郊暗流}','赤焰圣冠庄园{圣都东崖5公里|领主:赫斯缇亚(Lv.32·单脉炽焰红·圣·龙之子)|关系:友善·好感20/100|守备:28人·Lv.14圣焰龙卫|领况:民心90/100·繁荣76/100·红枫战马与圣焰灯油|动向:帝都圣龙星环近邻·爽朗好客·可演武通商并引荐其余六位圣龙星环姐妹}'],n:'白百合圣赐庄园',loc:'内环外缘 · 白百合圣赐庄园主堡',s:mkEst('白百合圣赐庄园','内环外缘·圣赐领','白百合圣辉堡·药田与草场','65人','82/100','52/100','1800KG','20人·Lv.7圣殿护卫','入63金15银-出14金56银=净+48金59银','良田麦海×2(16人·产粮600KG)、畜牧牧场×2(12人·存畜80头)、药草温室×2(10人·产草8捆草)、骑士兵营×1(4人·编制20席)','轻税仁政、亚人特区、明法赏罚、名酒药草专营'),sv:coletteStr,svName:'科莱特（首席女仆长）'},
holydk_fort:{nbrs:['霜铁镇北侯爵堡{北10公里|领主:希尔达(Lv.38·纯血人族·龙骑士·侯爵)|关系:友善·好感40/100|守备:120人·Lv.10北线寒铁骑|领况:民心82/100·繁荣56/100·军马场与飞龙暖棚|动向:北境大将军·欢饮战友并邀圣龙堡协同布防}','白狮曙光堡庄{南6公里|领主:克蕾雅(Lv.20·纯血人族·圣·战士·圣裔)|关系:友善·好感35/100|守备:30人·Lv.8白狮圣骑|领况:民心88/100·繁荣50/100·雪地战马与耐寒麦田|动向:帝国五圣之首·切磋圣剑与北线联防极佳}','断云赤棘空堡{东南空程半日|领主:维蕾娜·圣罗兰(Lv.86·纯血人族·圣·龙骑士·圣裔自治大领)|关系:友善·好感45/100|守备:银翼龙卫80人·Lv.28精锐＋契约银龙露米娜(Lv.78)|领况:民心94/100·繁荣78/100·悬崖烤肉露台与星辉花房|动向:人族外线最强底牌·豪放护短·最烦圣都礼教·听闻新晋圣龙骑士受封正准备驾龙空降考校}'],n:'圣焰龙堡大领',loc:'北线战略带 · 圣焰龙堡驯龙高塔',s:mkEst('圣焰龙堡大领','北线战略圣赐领','圣域驯龙要塞·农田与雪原草场','120人','80/100','58/100','2800KG','36人·Lv.9北线骑士','入88金1银-出34金50银=净+53金51银','良田麦海×4(32人·产粮1200KG)、战马牧场×2(12人·存马24匹马)、畜牧牧场×1(6人·存畜40头)、锻造熔炉×1(5人·工坊1座炉)、领地集市×2(16人·商税2市)、骑士兵营×2(8人·编制40席)、驯龙高塔×1(6人·龙坪1塔)','标准什二税、纯血清律、明法赏罚、骑士演武津贴'),sv:paladinServStr,svName:'奥德里奇（圣殿随侍骑士长）'}
};
var craftMap={forge:['见习锻造铁匠(0/5)','锻造匠师(0/10)','锻造大师(0/15)','锻造宗师(满阶)'],alchemy:['见习炼金药剂师(0/5)','炼金匠师(0/10)','炼金大师(0/15)','炼金宗师(满阶)'],enchant:['见习附魔铭文师(0/5)','铭文匠师(0/10)','铭文大师(0/15)','铭文宗师(满阶)'],tech:['见习魔导技师(0/5)','魔导匠师(0/10)','魔导大师(0/15)','魔导宗师(满阶)'],cook:['见习荒野料理师(0/5)','料理匠师(0/10)','料理大师(0/15)','料理宗师(满阶)'],tailor:['见习魔导裁缝(0/5)','裁缝匠师(0/10)','裁缝大师(0/15)','裁缝宗师(满阶)']};
var craftTiers=['铜银胸徽','秘银胸徽','赤金胸徽','星辉紫金胸徽'];
function getCraftInfo(){var rv=(el('pRace')?el('pRace').value.trim():'')||'纯血人族',isDarkC=isDarkOrVamp(rv)||/不死|亡灵|冥裔|食尸鬼|怨灵|梦魇/.test(rv),isNonHumC=!isPureHuman(rv)&&!/猫裔|犬裔|兔裔|赤狐|雪狐|鹿裔|矮人|战兽人|熊裔|狮裔|蛮牛/.test(rv);var tSet=isDarkC?['青铜暗夜印记','秘银暗夜印记','赤金暗夜印记','星辉暗夜宗师印']:isNonHumC?['青铜匠魂印记','秘银匠魂印记','赤金匠魂印记','星辉匠魂宗师印']:craftTiers;var c1=el('pCraft1').value,l1=parseInt(el('pCraft1Lv').value,10)||0,c2=el('pCraft2').value,l2=parseInt(el('pCraft2Lv').value,10)||0,arr=[],bs=[];if(c1&&craftMap[c1]){arr.push(craftMap[c1][l1]);bs.push(tSet[l1]);}if(c2&&c2!==c1&&craftMap[c2]){arr.push(craftMap[c2][l2]);bs.push(tSet[l2]);}var badge=bs.length===2?(bs[0]===bs[1]?('双枚'+bs[0]):(bs[0]+'与'+bs[1])):(bs[0]||'');return{list:arr,badge:badge};}
function syncCrafts(cid){var c1=el('pCraft1'),l1=el('pCraft1Lv'),c2=el('pCraft2'),l2=el('pCraft2Lv'),rv=(el('pRace')?el('pRace').value.trim():'')||'纯血人族',isBB=beastBodyRe.test(rv);if(isBB){c1.value='';c2.value='';c1.disabled=true;c2.disabled=true;l1.disabled=true;l2.disabled=true;el('craftHint').textContent='纯兽躯/元素生物不支持佩戴人类工艺胸徽';return;}c1.disabled=false;c2.disabled=false;if(c1.value&&c1.value===c2.value){c2.value='';msg(cid==='pCraft2'?'副职壹与副职贰不可重复':'副职贰重复，已清空',cid==='pCraft2');}for(var i=0;i<c1.options.length;i++){var v1=c1.options[i].value;c1.options[i].disabled=!!(v1&&v1===c2.value);}for(var j=0;j<c2.options.length;j++){var v2=c2.options[j].value;c2.options[j].disabled=!!(v2&&v2===c1.value);}l1.disabled=!c1.value;l2.disabled=!c2.value;var info=getCraftInfo(),hEl=el('craftHint');var _cWarns=[],_cLv=Math.max(1,Math.min(100,parseInt(el('pLv')?el('pLv').value:1,10)||1)),_cJob=el('pJob')?el('pJob').value:'未认证',_cMp=calcVitals(_cLv,_cJob).mp;[[c1.value,parseInt(l1.value,10)||0],[c2.value,parseInt(l2.value,10)||0]].forEach(function(pr){var ck=pr[0],rk=pr[1];if(!ck)return;var isAdv=(ck==='alchemy'||ck==='enchant'||ck==='tech');var needLv=rk===0?(isAdv?5:3):rk===1?(isAdv?12:10):rk===2?(isAdv?22:20):(isAdv?32:30);if(_cJob==='未认证')_cWarns.push('未认证主职通常不可考证');if(_cLv<needLv)_cWarns.push('常规需Lv.'+needLv+'+');if(ck==='alchemy'&&_cMp<80)_cWarns.push('炼金常规需MP≥80');if(ck==='enchant'&&_cMp<120&&!/法师|咒术师|祭司|圣·/.test(_cJob))_cWarns.push('附魔常规需MP≥120或法系');});_cWarns=_cWarns.filter(function(x,i,a){return a.indexOf(x)===i;});if(hEl){hEl.style.color=_cWarns.length?'#ffb74d':'';hEl.textContent=info.list.length?('左胸佩戴 · '+info.badge+(_cWarns.length?('（自由捏人提示：'+_cWarns.join('/')+'）'):'')):'左胸佩戴 · 至多兼修两门（V6.6.0民生Lv.3+/高精Lv.5+）';}}
['pCraft1','pCraft1Lv','pCraft2','pCraft2Lv'].forEach(function(id){el(id).onchange=function(){syncCrafts(id);};});
var jobInnate={'未认证':'【基础】全力挥击(3MP)','亚龙血脉':'【龙技】灼爪扑袭(8MP)','战士':'【战技】裂甲重斩(8MP)','游侠':'【战技】疾风连射(8MP)','刺客':'【战技】淬毒突刺(10MP)','法师':'【魔法】元素火球(12MP)','咒术师':'【咒术】暗影侵蚀(12MP)','祭司':'【神术】微光治愈(15MP)','猎魔人':'【战技】回旋剑舞(8MP)','龙骑士':'【战技】龙锋破阵突(12MP)','圣·战士':'【圣技】圣光裂天斩(12MP·群)','圣·游侠':'【圣技】辉光流星矢(12MP)','圣·刺客':'【圣技】圣裁影袭(14MP)','圣·法师':'【圣技】炽阳神罚炮(16MP)','圣·咒术师':'【圣技】净世圣言烙印(16MP)','圣·祭司':'【圣技】神恩大圣愈(18MP·群)','圣·龙骑士':'【圣技】圣焰龙锋破阵(16MP)','龙之子':'【战技】龙血破锋斩(8MP)','圣·龙之子':'【圣技】圣焰龙锋斩(10MP)','曜角太古真魔':'【魔皇技】黑曜裂渊爪(10MP)'};
var innateVals=Object.keys(jobInnate).map(function(k){return jobInnate[k];});
var raceInnate={'烬火贵裔':'【狱血技】熔金余烬斩(10MP)','冥灯烛裔':'【狱血技】血白引魂火(10MP)','夜光菌灵':'【狱血技】绯伞荧孢雾(10MP·群)','冥门三尾狱犬裔':'【狱血技】三尾燃烬撕咬(10MP)','食尸鬼':'【战技】尸毒利爪(8MP)','炽焰红龙裔':'【魔法】炽焰龙爪(8MP)','霜雪白龙裔':'【魔法】霜华冰刺(8MP)','暗雷黑龙裔':'【魔法】黑曜雷爪(8MP)','辉金霜焰龙裔':'【龙技】霜焰双爪突(10MP)','雷炎熔穹龙裔':'【龙技】熔雷裂地爪(10MP)','极夜冰雷龙裔':'【龙技】冰雷瞬爪袭(10MP)','深渊堕落魔龙':'【魔法】深渊黑焰爪(10MP)','赤狐裔':'【魔法】狐火弹(8MP)','雪狐裔':'【魔法】霜雾冰针(8MP)','上位魔裔':'【咒术】暗影魔矢(8MP)','魅魔族':'【咒术】魅影飞吻(8MP)','暗精灵':'【咒术】幽影灵箭(8MP)','人马族':'【战技】疾风裂蹄踏(8MP)','绯红血族':'【咒术】猩红血爪(8MP)','魔狼族':'【战技】暗影狼爪(8MP)','哥布林':'【战技】卑劣暗刃(6MP)','史莱姆':'【魔法】强酸凝胶弹(8MP)','不死冥裔':'【咒术】死灵寒触(8MP)','星穹星裔':'【魔法】星辉微矢(8MP)','浮绒云羊族':'【神术】云绒暖愈(8MP)','绯铃角魔':'【魔法】花铃清音波(8MP)','炽焰红·龙之子':'【战技】龙血破锋斩(8MP)','霜雪白·龙之子':'【战技】龙血破锋斩(8MP)','暗雷黑·龙之子':'【战技】龙血破锋斩(8MP)','辉金霜焰·龙之子':'【战技】龙血破锋斩(8MP)','雷炎熔穹·龙之子':'【战技】龙血破锋斩(8MP)','极夜冰雷·龙之子':'【战技】龙血破锋斩(8MP)','深渊魔龙·龙之子':'【战技】龙血破锋斩(8MP)','豺狼人':'【战技】撕裂咬击(8MP)','食人魔':'【战技】蛮力重砸(8MP)','狗头人':'【通用】矿道陷阱布置(6MP)','怨灵与幽魂':'【咒术】灵魂尖啸(10MP)','蛇尾裔拉弥亚':'【咒术】麻痹毒牙(8MP)','蛛网裔阿剌克涅':'【咒术】魔丝缠缚(8MP)','觉醒魔导人偶':'【通用】魔导激光射线(12MP)','森妖花灵':'【魔法】荆棘缠绕(8MP)','梦魇':'【咒术】噬梦影刺(8MP)','熔岩火灵':'【魔法】火灵灼弹(8MP)','极地冰元素':'【魔法】冰棱激射(8MP)','亚龙':'【战技】亚龙撕裂爪(8MP)','魔兽':'【战技】野性扑咬(6MP)','深海海怪':'【战技】触手绞杀(8MP)'};
var raceInnateVals=Object.keys(raceInnate).map(function(k){return raceInnate[k];});
function getRaceInnate(r){r=(r||'').trim();if(isDragonChild(r))return '';if(/曜角太古真魔|曜角真魔/.test(r))return '';if(/烬火贵裔|灰烬圣裔/.test(r))return raceInnate['烬火贵裔'];if(/冥灯烛裔|渡魂灯灵/.test(r))return raceInnate['冥灯烛裔'];if(/夜光菌灵|绯伞菌灵|炭灰菌灵/.test(r))return raceInnate['夜光菌灵'];if(/三尾狱犬裔|刻耳柏洛斯裔/.test(r))return raceInnate['冥门三尾狱犬裔'];if(/星裔|星民/.test(r))return raceInnate['星穹星裔'];if(/云羊/.test(r))return raceInnate['浮绒云羊族'];if(/绯铃角魔/.test(r))return raceInnate['绯铃角魔'];if(/食尸鬼/.test(r))return raceInnate['食尸鬼'];if(/亚龙|飞龙|地行龙/.test(r))return raceInnate['亚龙'];if(/极夜|冰雷/.test(r))return raceInnate['极夜冰雷龙裔'];if(/雷炎/.test(r))return raceInnate['雷炎熔穹龙裔'];if(/霜焰|辉金/.test(r))return raceInnate['辉金霜焰龙裔'];if(/堕落魔龙/.test(r))return raceInnate['深渊堕落魔龙'];if(/红龙/.test(r))return raceInnate['炽焰红龙裔'];if(/白龙/.test(r))return raceInnate['霜雪白龙裔'];if(/黑龙/.test(r))return raceInnate['暗雷黑龙裔'];if(/赤狐/.test(r))return raceInnate['赤狐裔'];if(/雪狐/.test(r))return raceInnate['雪狐裔'];if(/血族|吸血鬼/.test(r))return raceInnate['绯红血族'];if(/魅魔/.test(r))return raceInnate['魅魔族'];if(/暗精灵/.test(r))return raceInnate['暗精灵'];if(/人马/.test(r))return raceInnate['人马族'];if(/魔狼/.test(r))return raceInnate['魔狼族'];if(/上位魔裔|魔王/.test(r))return raceInnate['上位魔裔'];if(/梦魇/.test(r))return raceInnate['梦魇'];if(/人偶/.test(r))return raceInnate['觉醒魔导人偶'];if(/花灵|阿尔劳涅/.test(r))return raceInnate['森妖花灵'];if(/哥布林/.test(r))return raceInnate['哥布林'];if(/史莱姆/.test(r))return raceInnate['史莱姆'];if(/不死|冥裔|骷髅|骸骨|巫妖/.test(r))return raceInnate['不死冥裔'];if(/豺狼人/.test(r))return raceInnate['豺狼人'];if(/食人魔/.test(r))return raceInnate['食人魔'];if(/狗头人/.test(r))return raceInnate['狗头人'];if(/怨灵|幽魂/.test(r))return raceInnate['怨灵与幽魂'];if(/拉弥亚|蛇尾/.test(r))return raceInnate['蛇尾裔拉弥亚'];if(/阿剌克涅|蛛网/.test(r))return raceInnate['蛛网裔阿剌克涅'];if(/火灵/.test(r))return raceInnate['熔岩火灵'];if(/冰元素/.test(r))return raceInnate['极地冰元素'];if(/海怪|巨章|利维坦|克拉肯/.test(r))return raceInnate['深海海怪'];if(/魔兽|狮鹫|奇美拉/.test(r))return raceInnate['魔兽'];return '';}
function syncRaceSkill(race){var tg=getRaceInnate(race),arr=el('pSkills').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(function(s){return s&&raceInnateVals.indexOf(s)===-1;});if(tg&&arr.indexOf(tg)===-1)arr.push(tg);el('pSkills').value=arr.join(', ');}
function isHolyJob(j){return typeof j==='string'&&j.indexOf('圣·')===0;}
function isPuppeteer(r){return /傀儡术士/.test(r||'');}
function isPureHuman(r){r=(r||'').trim();return r==='纯血人族'||r==='人类'||r==='纯血人族·傀儡术士';}
function isDragonChild(r){return /龙之子|半龙人/.test(String(r||''));}
function isTrueDragon(r){r=(r||'').trim();return /龙/.test(r)&&!beastBodyRe.test(r)&&!isDragonChild(r);}
function isHorseKey(mv){return !!(mv&&mountMap[mv]&&mountMap[mv].isHorse);}
function isDragonTraitor(rv,jb,mv){return isTrueDragon(rv)&&!/堕落魔龙/.test(rv)&&(jb==='龙骑士'||(!!mv&&!isTrueDrgMountKey(mv)&&!isHorseKey(mv)));}
function isWyvRace(r){return /亚龙|飞龙|地行龙/.test(String(r||''));}
function isDualDrgRace(r){return /辉金霜焰|霜烬|雷炎熔穹|雷炎双脉|极夜冰雷|冰雷双脉/.test(String(r||''));}
function wyvClawScale(lv,r){
var ct=lv>=50?'【太古龙爪】':lv>=30?'【古爪】':lv>=15?'【魔爪】':lv>=5?'【钢爪】':'【幼爪】';
var st=lv>=50?'【太古龙鳞】':lv>=30?'【古鳞】':lv>=15?'【魔鳞】':lv>=5?'【坚鳞】':'【幼鳞】';
var col=/极夜|冰雷/.test(r)?'夜蓝冰雷':/雷炎/.test(r)?'暗红熔雷':/霜焰|霜烬/.test(r)?'灰银霜烬':/霜雪|白/.test(r)?'银白霜华':/暗雷|黑/.test(r)?'黑曜紫电':/地行龙/.test(r)?'赤岩重甲':'赤焰飞龙';
return{w:ct+col+'利爪',a:st+col+'龙鳞'};
}
function wyvBloodSkills(lv,r){
var s=[];
if(/极夜|冰雷/.test(r)){s=['【龙技】冰雷瞬爪袭(10MP)'];if(lv>=5)s.push('【龙息】极夜超导息(24MP·群)');if(lv>=15)s.push('【龙技】暗冰风暴翼(22MP·群)');if(lv>=25)s.push('【奥义】极夜永冻雷域(80MP·群)');}
else if(/雷炎/.test(r)){s=['【龙技】熔雷裂地爪(10MP)'];if(lv>=5)s.push('【龙息】雷炎超载息(24MP·群)');if(lv>=15)s.push('【龙技】熔穹雷翼俯冲(22MP)');if(lv>=25)s.push('【奥义】灭世熔雷天罚(80MP·群)');}
else if(/霜焰|霜烬/.test(r)){s=['【龙技】黯烬双爪突(10MP)'];if(lv>=5)s.push('【龙息】残霜余烬息(22MP·群)');if(lv>=15)s.push('【龙技】逐星俯冲(18MP)');if(lv>=25)s.push('【奥义】晨曦霜焰天坠(78MP·群)');}
else if(/霜雪|白/.test(r)){s=['【龙技】霜爪撕裂(8MP)'];if(lv>=5)s.push('【龙息】寒霜冰息(18MP·群)');if(lv>=15)s.push('【龙技】冰晶翼风暴(22MP·群)');if(lv>=25)s.push('【奥义】绝对零度冰息(65MP·群)');}
else if(/暗雷|黑/.test(r)){s=['【龙技】雷牙猛扑(8MP)'];if(lv>=5)s.push('【龙息】暗雷震荡息(18MP·群)');if(lv>=15)s.push('【龙技】雷霆裂地爪(22MP)');if(lv>=25)s.push('【奥义】紫电雷狱咆哮(66MP·群)');}
else{s=['【龙技】灼爪扑袭(8MP)'];if(lv>=5)s.push('【龙息】炽焰龙息(18MP·群)');if(lv>=15)s.push('【龙技】爆炎俯冲爪(22MP)');if(lv>=25)s.push('【奥义】炼狱红莲龙息(65MP·群)');}
return s;
}
function isObsidianInfernal(r,j){return /曜角太古真魔|曜角真魔/.test(String(r||'')+' '+String(j||''));}
function isInfernoRace(r,j){return /曜角太古真魔|曜角真魔|烬火贵裔|灰烬圣裔|冥灯烛裔|渡魂灯灵|夜光菌灵|绯伞菌灵|炭灰菌灵|三尾狱犬裔|刻耳柏洛斯裔/.test(String(r||'')+' '+String(j||''));}
function expMult(j,r){var rr=r||(el('pRace')?el('pRace').value:'');if(isObsidianInfernal(rr,j))return 18;if(isInfernoRace(rr,j))return 20;if(j==='圣·龙骑士')return 40;if(j==='圣·龙之子')return (isDualDrgRace(rr)||/深渊魔龙/.test(rr))?40:30;
if(j==='龙之子')return /深渊魔龙/.test(rr)?30:(isDualDrgRace(rr)?25:20);
if(isHolyJob(j)||/堕落魔龙/.test(rr))return 30;if(isDualDrgRace(rr))return 25;return (j==='龙骑士'||j==='猎魔人')?20:10;}
function calcVitals(lv,j,r){var rr=r||(el('pRace')?el('pRace').value:'');if(isObsidianInfernal(rr,j))return{hp:162+lv*48,mp:60+lv*26};var t={'未认证':[80,20,10,5],'亚龙血脉':[115,35,20,10],'战士':[115,35,20,10],'游侠':[95,25,30,15],'刺客':[90,25,35,15],'法师':[72,18,55,35],'咒术师':[75,20,53,32],'祭司':[88,22,50,30],'猎魔人':[122,36,36,16],'龙骑士':[146,44,48,22],'圣·战士':[170,50,34,16],'圣·游侠':[137,38,48,22],'圣·刺客':[129,36,51,24],'圣·法师':[107,28,85,50],'圣·咒术师':[110,30,79,46],'圣·祭司':[126,34,75,45],'圣·龙骑士':[184,56,65,30],'龙之子':[152,45,52,24],'圣·龙之子':[188,56,70,32],'曜角太古真魔':[162,48,60,26]}[j]||[80,20,10,5];var hp=t[0]+lv*t[1],mp=t[2]+lv*t[3];if(isInfernoRace(rr,j)){hp=Math.round(hp*1.25);mp=Math.round(mp*1.25);}return{hp:hp,mp:mp};}
function tier(v){v=Number(v)||0;return v>=86?'威名远扬':v>=61?'声名远扬':v>=21?'小有名号':v>=-20?'默默无闻':v>=-60?'声名狼藉':'臭名昭著';}
var monsterRe=/哥布林|魔物|史莱姆|不死冥裔|食尸鬼|狗头人|怨灵|骷髅|死灵|骸骨|巫妖|豺狼人|食人魔|梦魇|火灵|冰元素|魔兽|海怪|堕落魔龙|双足飞龙|地行龙|亚龙/,demiMonsterRe=/拉弥亚|阿剌克涅|蛇尾|蛛网|花灵|阿尔劳涅|人偶/,merfolkRe=/人鱼|海妖/,vampRe=/血族|吸血鬼/,beastBodyRe=/亚龙|飞龙|地行龙|火灵|冰元素|魔兽|海怪/;
var raceTokens=['审判庭密令','高纯度魔晶结晶','黑曜魔宫通行徽记','龙族王庭通行令','翡翠王庭银叶木牌','暗月渊都黑曜牌','风铃客卿印','海渊潮汐珍珠','黄金冒险者徽章'];
function getRaceToken(r){if(monsterRe.test(r)||demiMonsterRe.test(r))return '高纯度魔晶结晶';if(/魔王|魔裔|魅魔|血族|吸血鬼|魔狼/.test(r))return '黑曜魔宫通行徽记';if(/龙/.test(r))return '龙族王庭通行令';if(/暗精灵/.test(r))return '暗月渊都黑曜牌';if(/人马/.test(r))return '风铃客卿印';if(/精灵/.test(r))return '翡翠王庭银叶木牌';if(merfolkRe.test(r))return '海渊潮汐珍珠';if(isPureHuman(r))return '审判庭密令';return '黄金冒险者徽章';}
function syncRaceToken(r){var cur=el('pItems').value;if(!cur)return;var nt=getRaceToken(r),ps=cur.split(/[,，、]/).map(function(s){return s.trim();}).filter(Boolean),ch=false;ps=ps.map(function(it){if(raceTokens.indexOf(it)!==-1&&it!==nt){ch=true;return nt;}return it;}).filter(function(it,i,a){return a.indexOf(it)===i;});if(ch)el('pItems').value=ps.join(', ');}
function getRaceAdjustedRep(lv,r,rh,rd,rm,job,mv){
var o={rh:rh,rd:rd,rm:rm};
if(isInfernoRace(r,''))o={rh:-70,rd:0,rm:Math.max(30,rm||0),ri:isObsidianRace(r)?35:20};
else if(monsterRe.test(r))o={rh:lv>=30?-90:(lv>=15?-75:(lv>=5?-55:-40)),rd:-10,rm:-10};
else if(demiMonsterRe.test(r))o={rh:lv>=30?-55:(lv>=15?-40:(lv>=5?-25:-15)),rd:0,rm:10};
else if(/魔王/.test(r))o={rh:-70,rd:0,rm:90};
else if(/魔裔|魅魔|血族|吸血鬼|魔狼/.test(r))o={rh:lv>=30?-60:(lv>=15?-40:(lv>=5?-25:-15)),rd:5,rm:lv>=30?75:(lv>=15?45:(lv>=5?25:15))};
else if(isDragonChild(r)){if(/深渊魔龙/.test(r))o={rh:0,rd:0,rm:0};else o={rh:Math.max(rh,job==='圣·龙之子'?45:(lv>=15?25:15)),rd:Math.max(rd,lv>=15?35:25),rm:job==='圣·龙之子'?Math.min(rm,-15):0};}
else if(/龙/.test(r))o={rh:lv>=30?-40:(lv>=15?-20:(lv>=5?-10:0)),rd:lv>=30?75:(lv>=15?45:(lv>=5?25:15)),rm:0};
else if(/暗精灵/.test(r))o={rh:lv>=15?-40:(lv>=5?-25:-15),rd:0,rm:lv>=15?35:15};else if(/人马/.test(r))o={rh:0,rd:0,rm:-10};else if(/精灵/.test(r))o={rh:lv>=15?20:(lv>=5?10:0),rd:0,rm:-20};
else if(merfolkRe.test(r))o={rh:lv>=15?15:(lv>=5?5:0),rd:0,rm:-15};
else if(/哈比|羽翼/.test(r))o={rh:lv>=15?15:(lv>=5?5:0),rd:0,rm:0};
if(isDragonTraitor(r,job,mv))o.rd=-100;
else if(job==='圣·龙骑士')o.rd=Math.min(o.rd,-85);
else if(job==='龙骑士')o.rd=Math.min(o.rd,-70);
else if(mv&&!isHorseKey(mv))o.rd=Math.min(o.rd,-45);
return o;
}
var WK_NOV=['周日','周一','周二','周三','周四','周五','周六'];
function addWk(t){return String(t||'').replace(/^(\d+)日/,function(m,d){return d+'日('+WK_NOV[parseInt(d,10)%7]+')';});}
function sp(s){return String(s||'').split('').join(' ');}
function mkHl(p,t,a,b,c,h){var tm=/灰烬历/.test(t)?t:('银辉纪元412年11月'+addWk(t));return{place:p,time:tm,pt:sp(a),ps:sp(b),pr:c,hint:h};}
var racialHumanIdx=Math.floor(Math.random()*6),racialDemiIdx=Math.floor(Math.random()*2);
var HL_MAP=[
[/曜角太古真魔|曜角真魔/,"炽渊炼狱 · 猩红悬宫外廊","灰烬历第10日 · 炽潮期 · 18:00","猩红悬宫","炽渊炼狱北中 · 赤曜黑曜王庭","赤血长桥","赤狱女王赫卡蒂娅的猩红悬宫、女大公贝洛娜的赤血斗技剧场，以及太古真魔俯瞰熔海的傲慢血脉日常"],
[/烬火贵裔|灰烬圣裔/,"炽渊炼狱 · 灰烬熔炉大城","灰烬历第10日 · 炽潮期 · 18:00","灰烬熔炉大城","炽渊炼狱正中 · 焦铜皇都千炉铁坊","余烬长街","首席大锻主维尔加坐镇的千炉铁坊、老板娘绯黛的炭渊赤泉炙酒坊，以及冥渊残金锻造的焦铜皇都风云"],
[/冥灯烛裔|渡魂灯灵/,"炽渊炼狱 · 暗砂渡口魂灯镇","灰烬历第10日 · 晦冥期 · 21:00","暗砂渡口","炽渊炼狱西南 · 墨黑灰河往生账房","静默灯馆","冥河大执事冥织掌管的往生账房、摆渡少女烬灯的灰河黑舟，以及漫天落灰中引渡亡魂的赤白灯海"],
[/夜光菌灵|绯伞菌灵|炭灰菌灵/,"炽渊炼狱 · 绯伞菌都红伞集","灰烬历第10日 · 晦冥期 · 20:30","绯伞菌都","炽渊炼狱西北 · 暗红孢林树冠集市","红伞集","绯伞女大公莫莉亚的绯梦菌酒、枯菌采药娘灰笠的安神药露，以及发光暗红巨菌林中的慵懒享乐日常"],
[/三尾狱犬裔|刻耳柏洛斯裔/,"炽渊炼狱 · 黑曜星门回廊焦铁要塞","灰烬历第10日 · 炽潮期 · 19:00","黑曜星门回廊","炽渊炼狱正东 · 焦铁要塞海关","黑曜巨门","大狱长刻尔维娅铁血镇守的跨界黑曜星门、叛逆妹妹鸦瞳掌管的无尽血契暗市，以及三尾狱犬的忠诚与野性"],
[/羽蛇/,"维涅齐亚 · 望彼岸巨灯塔观星台","10日 · 16:30","望彼岸巨灯塔","镜海白城东岸 · 观星远征栈桥","金雾观星台","羽蛇星象使节索蕾娅、望彼岸远征栈桥与雾海星象测绘，以及镜海白城维涅齐亚的跨洋风云"],
[/月光蛾/,"维涅齐亚 · 镜海假面大歌剧院露台","10日 · 21:20","镜海大歌剧院","镜海白城主岛 · 夜宴假面剧院","水上星幕厅","歌剧院红伶比安卡、黑天鹅女赌皇娜塔莎、入夜发光运河与假面沙龙的月辉磷粉风情"],
[/石像鬼/,"维涅齐亚 · 圣星钟楼总督广场","10日 · 17:10","圣星钟楼广场","镜海白城中枢 · 白镜总督府","白石金顶廊","白玉护卫长佩特拉、白镜女总督切莱丝特、钟楼白石檐角与星镜金行的契约日常"],
[/水母|海月/,"维涅齐亚 · 海月珊瑚环礁","10日 · 15:40","海月珊瑚环礁","镜海自由群岛 · 暖流夜光浅湾","发光星藻湾","海月引水员缪琳、澄澈发光星藻浅湾与潮汐沉城第一纪元白玉水底遗迹"],
[/发条偶/,"维涅齐亚 · 黄金拱桥大运河","10日 · 16:45","黄金拱桥运河","镜海白城主岛 · 白石三拱金桥","流金贡多拉","流金贡多拉船娘珂赛特、炽窑星琉璃大匠洛蕾塔、白石金桥与碧波运河灯火"],
[/深渊魔龙[·\s]*龙之子/,"极北深渊裂谷 · 堕落龙渊","4日 · 22:40","堕落龙渊","极北深渊裂隙·孤皇秘窟","黑焰渊底","完璧女深渊魔龙诺克蒂娅以无垢凝卵独自孕育的龙之子，渊底黑焰温暖护短与圣渊悖论的风云初启"],
[/霜雪白[·\s]*龙之子/,"极北龙族领 · 霜花暖穹（极光玻璃村）","4日 · 10:20","霜花暖穹","极北冰晶峡谷·白龙家园","极光玻璃村","白龙结界长老伊瑟琳与酿酒长姐雪莉、米娅和爱茵莱斯特的温暖极光家园，以及三倍食量半龙少年的北境奇遇"],
[/暗雷黑[·\s]*龙之子/,"极北龙族领 · 雷鸣岩阶（暴风豪饮营）","4日 · 19:45","雷鸣岩阶","极北暗雷黑龙腹地","暴风斗技坑","暗紫雷弧下的豪饮酒棚与龙脊斗技坑，黑龙长辈布伦希尔德、卡琳娜与雷娜塔对自家半龙晚辈的护短切磋"],
[/炽焰红[·\s]*龙之子/,"极北龙族领 · 炽泉栖谷与龙脊王城","4日 · 15:30","炽泉栖谷","极北龙族腹地·温泉栖廊","巨龙熔泉街","龙脊王城万翼栖廊、熔泉大浴池芙蕾丝与红龙皇室阿斯塔莉亚、绯莉娅对自家半龙晚辈的嗔怪与暗中溺爱"],
[/辉金霜焰[·\s]*龙之子/,"凛冬圣脊雪山 · 断云冰峰古巢","4日 · 14:10","断云冰峰","凛冬圣脊雪山·霜焰双脉古巢","极寒孤峰","红白双脉异瞳龙之子，兼得白龙霜华与红龙晨曦金焰，俯瞰银霜镇与霜铁要塞，享人龙两界双宠礼遇"],
[/雷炎熔穹[·\s]*龙之子/,"极北荒崖 · 雷炎熔岩裂谷","5日 · 16:40","雷炎熔岩裂谷","极北龙庭边缘·雷炎双脉古巢","黑曜熔崖","赤金地火与暗紫雷弧交织的雷炎异瞳龙之子，超载破招体魄与极北硫磺温泉风貌"],
[/极夜冰雷[·\s]*龙之子/,"极北雪原 · 极夜冰雷秘谷","5日 · 21:30","极夜冰雷秘谷","极北龙庭边缘·极夜双脉秘谷","极光冰峡","极光下蓝白电弧跳跃的冰雷异瞳龙之子，万年寒晶穹顶与极北雪原风貌"],
[merfolkRe,"碎星海湾 · 海底人鱼宫殿","8日 · 14:20","海底人鱼宫殿","碎星海湾深渊王庭","珍珠寝宫","发光珊瑚宫殿、潮汐避水结界、人鱼公主塞壬娜、候补圣女洛蕾莱、侍女帕芙与卫队长希娅的深海日常"],
[/^(?!.*(?:亚龙|飞龙|地行龙)).*(?:霜焰|辉金)/,"凛冬圣脊雪山 · 断云冰峰古巢","4日 · 14:10","断云冰峰","凛冬圣脊雪山·异色龙巢","极寒孤峰","俯瞰银霜镇与霜铁要塞的异色霜焰真龙古巢、白金龙女艾丝特尔同源血脉与雪山风情"],
[/^(?!.*(?:亚龙|飞龙|地行龙)).*雷炎/,"极北荒崖 · 雷炎熔岩裂谷","5日 · 16:40","雷炎熔岩裂谷","极北龙庭边缘·雷炎秘境","黑曜熔崖","赤红地火与暗紫雷云交织的雷炎双脉古巢、炽热硫磺温泉与北境荒崖风貌"],
[/^(?!.*(?:亚龙|飞龙|地行龙)).*(?:极夜|冰雷)/,"极北雪原 · 极夜冰雷秘谷","5日 · 21:30","极夜冰雷秘谷","极北龙庭边缘·极夜秘境","极光冰峡","永夜极光下蓝白电弧跳跃的冰雷双脉秘谷、万年寒晶穹顶与极北雪原风貌"],
[/堕落魔龙/,"极北深渊裂谷 · 堕落龙渊","4日 · 22:40","堕落龙渊","极北深渊裂隙·灾厄之巢","黑焰渊底","被深渊侵蚀的太古龙渊、北境雪线最高警戒与极北龙庭的震怒"],
[/双足飞龙|地行龙|亚龙/,"凛冬圣脊雪山 · 无人峰亚龙巢","7日 · 13:20","无人峰龙巢","凛冬圣脊雪山·亚龙领地","高空峭壁","以常规无法化形但可口吐人言的野生劣血亚龙巨兽视角，围绕俯瞰霜铁要塞与雪山商道的猎食、反抗驯龙手以及追寻 Lv.30+ 陨龙圣崖逆命觉醒之路"],
[/梦魇/,"永夜魔境 · 紫雾幻谷深层（裂梦迷渊）","6日 · 23:10","裂梦迷渊","永夜魔境·噬梦暗影领","梦晶断崖","液态星河般的紫黑梦雾、梦晶断崖与温柔守梦人幽璃、踏影黑焰梦马与夜间听梦的神秘日常"],
[/人偶/,"无垠大平原 · 沉没星辉神殿遗迹","8日 · 10:50","沉没星辉神殿","无垠大平原·古代魔导遗迹","星辉祭坛","刚觉醒自我意识的古代魔导人偶苏醒于残破星辰穹顶，遇见守殿瓷偶少女星璃校准炉心、聆听旧纪元星象诗，或前往科洛诺斯结识米露与诺薇娅"],
[/花灵|阿尔劳涅/,"翡翠高原北麓 · 荧光花谷","8日 · 09:10","荧光花谷","翡翠高原北麓·妖花秘境","星露花亭","发光巨花与星露花亭蜜酿娘绯蕊、花灵药师翠蔓、月华共鸣灵池荧光合唱会，以及毗邻雾隐鹿谷与树根集市的馥郁日常"],
[/火灵/,"极北龙族领 · 火山熔岩带","4日 · 17:00","火山熔岩带","极北赤焰王庭外围","炽热炎脉","滚烫火山岩脉与熔岩火灵少女炽绒泡岩浆泉、烘烤暖玉与赤焰龙域炽泉栖谷生态"],
[/冰元素/,"极北龙族领 · 冰晶峡谷矿脉深处","4日 · 11:00","冰晶矿脉","极北冰晶峡谷·极寒之源","幽蓝冰壁","万年冰晶矿脉与冰元素少女凛晶收集雪花标本、极光结界塔白龙米娅与霜花暖穹外缘的晶莹雪景"],
[/海怪|巨章|利维坦|克拉肯/,"东海暗礁带 · 碎礁深海沟","8日 · 15:40","碎礁深海沟","东海航线深渊·海怪领地","暗礁水域","以东海深海海怪视角，围绕伏击贪婪捕奴船、与黑帆海盗团/东海银帆舰队周旋以及远眺碎星海湾"],
[/魔兽|狮鹫|奇美拉/,"无垠大平原 · 风语长原荒野深处","7日 · 16:00","风语长原","无垠大平原·魔兽狩猎场","高草岩丘","以原生荒野/幻想魔兽视角，围绕在风语长原捕猎进食、躲避或伏击冒险者小队与吞晶进化"],
[/红龙/,"极北龙族领 · 炽泉栖谷与龙脊王城","4日 · 15:30","炽泉栖谷","极北龙族腹地·温泉与栖廊","巨龙熔泉街","龙脊王城万翼栖廊、鎏金宝窟鉴赏行、巨龙熔泉露天大浴池老板娘芙蕾丝以及红龙皇女阿斯塔莉亚/艾拉丝与绯莉娅的腹地风情"],
[/白龙/,"极北龙族领 · 霜花暖穹（极光玻璃村）","4日 · 10:20","霜花暖穹","极北冰晶峡谷深处·白龙家园","极光玻璃村","冰晶巨穹下恒温如春的发光雪莓林、白龙酿酒花房长姐雪莉、米娅/莉薇娅以及偷溜下山的小笨蛋妹妹爱茵莱斯特"],
[/黑龙/,"极北龙族领 · 雷鸣岩阶（暴风豪饮营）","4日 · 19:45","雷鸣岩阶","极北暗雷黑龙腹地","暴风斗技坑","天然暗紫雷弧下的露天豪饮大酒棚、龙脊斗技坑肉搏摔跤、黑龙大帅布伦希尔德/卡琳娜/雷娜塔拼烈麦酒与龙脊王城巴克地热锻炉"],
[/龙/,"极北龙族领 · 龙脊王城","4日 · 16:00","龙脊王城","极北龙族王庭领","地热主街","展现纯血真龙自由切换人形与巨龙形态的威严及龙脊王城风情"],
[/男魅魔/,"永夜魔境 · 紫雾幻谷（紫晶卵育温巢）","6日 · 22:10","紫雾幻谷","永夜魔境·罕世男魅魔降临","紫晶温巢","打破魅魔族千年单性产卵传统的罕世男魅魔降临！阳魅以太瞬间唤醒全谷女魅魔的同族男性绝对依赖基因（蒂芙尼/黛西/莉莉姆/梅菲丝默认好感80+，争相跪伏朝拜侍奉）"],
[/魅魔/,"永夜魔境 · 紫雾幻谷（魅影庄园）","6日 · 22:10","紫雾幻谷","永夜魔境·魅影庄园","夜昙幻梦汤屋","紫色地热夜昙汤屋、绯纱梦舞剧场、琉璃调香阁与莉莉姆/蒂芙尼/黛西的夜宴秘闻（若旅者人设卡为男性魅魔，自动触发全族女魅魔依赖基因唤醒、默认好感80+的绝对支配线）"],
[/暗精灵/,"幽暗地渊 · 黑曜蕈城（暗月渊都）","6日 · 21:40","黑曜蕈城","翡翠高原地下千米·暗精灵母系都城","发光巨蕈悬桥","冷瓷玉肌银发红紫眸的绝美暗精灵母系社会、荧光巨蕈悬城、主母莫瑞丝与剑姬夜璃议政、与地表森精灵的千年死仇暗战"],
[/男人马/,"苍风圣原 · 万蹄风环都（风王备选殿）","8日 · 10:00","苍风圣原","奔雷古高原·罕世男人马降临","苍穹风息圣泉","流淌百年一遇金鬃风王血脉的罕世男人马（固定尊位：风王备选领袖）降临！苍穹风息圣泉青光冲霄，下半身同为细腻人身多出一双长腿（前足马蹄为刃、后足纤美人足）、在族内皆坦诚相见仅佩上身胸甲与腿间专属马铠的大族长希波吕忒、千矛百夫长阿塔兰忒、风泉祭司伊丽丝与小马驹少女米莉亚率全族女战士齐聚风铃驰道尊崇相迎，奉你为苍风圣原下任领袖备选并执掌血脉繁衍大权"],
[/人马/,"苍风圣原 · 万蹄风环都","8日 · 10:00","苍风圣原","奔雷古高原·人马圣域","风铃驰道","绵延数百公里的绿草风海、七十二座青铜风铃拱门、苍穹风息圣泉与千矛竞速大峡；大族长希波吕忒、百夫长阿塔兰忒、祭司伊丽丝与小马驹少女米莉亚（若为罕世男人马，自动触发苍风圣原备选下任领袖、全族呵护爱戴与血脉繁衍大权线）"],
[/血族|吸血鬼/,"永夜魔境 · 绯月古堡群","6日 · 23:30","绯月古堡","永夜魔境·血族领","猩红宴会厅","血色薄雾、百年血酒与真祖卡蜜拉/瓦伦蒂娜的古典夜宴"],
[/魔狼/,"永夜魔境东缘 · 暮色峡谷魔狼营地","6日 · 18:50","暮色峡谷","永夜魔境·魔狼前线","狂战营地","暗紫峭壁吊桥、篝火烤肉与百夫长芙蕾雅/芬里尔娅的狂战巡防日常"],
[/上位魔裔|魔王/,"永夜魔境 · 夜宴王都与黑曜魔宫","5日 · 21:30","夜宴王都","永夜魔境·极光盆地","绯紫极光下","幽紫鬼火哥特街道、暗影集市奇珍或黑曜魔宫贵族日常"],
[/蛛网|阿剌克涅/,"永夜魔境 · 黑暗森林（蛛网空中宫殿）","6日 · 20:15","千丝树冠","黑暗森林·蛛网宫殿","菌灯夜茶露台","参天古木间的银丝织造穹廊、发光菌灯夜茶露台与蛛丝吊篮集市、月夜丝弦乐会，以及织命者丝缇娜、夜茶师义妹织月与同族姐妹的菌茶丝弦日常"],
[/蛇尾|拉弥亚/,"永夜魔境 · 硫磺暖沼（盘蛇温泉谷）","6日 · 16:40","硫磺暖沼","永夜魔境·盘蛇温泉谷","地热岩台","热气腾腾的硫磺温泉池与谷主萨菲拉及拉弥亚姐妹盘尾晒暖气日常"],
[/食尸鬼/,"永夜魔境 · 永眠骸骨荒原（外围乱葬岗）","6日 · 01:15","永眠骸骨荒原","永夜魔境·暗影禁区","幽火乱葬岗","幽绿磷火、巨兽遗骸与食尸鬼狩猎魔兽抑制饥渴的暗夜求生"],
[/不死|骷髅|骸骨|巫妖|死灵|冥裔/,"永夜魔境 · 永眠骸骨荒原（冥府骨殿）","6日 · 00:40","冥府骨殿","永夜魔境·亡灵国度","死灵祭坛","象牙白骨冥府骨殿、禁忌书库白骨书吏幽纱替新生亡灵点亮引路魂火与研习死灵秘法"],
[/哥布林/,"黑暗森林南缘 · 腐骨地穴","7日 · 19:20","腐骨地穴","黑暗森林南缘·魔物巢穴","图腾岩窟","幽暗地下洞窟、图腾篝火与智慧哥布林军师莉兹筹划扩张及黑市军火交易"],
[/狗头人/,"落星矿镇外围 · 辉石深层矿道","7日 · 18:30","辉石深层矿道","西南陨星裂谷·狗头人矿窟","地热蘑菇烤窑","泛着淡蓝星光的地热蘑菇烤窑、狗头人小机灵匠师小铛主理的亮晶晶碎晶交换小市、赤鳞图腾壁画洞与打磨发条小陷阱的热闹矿窟日常"],
[/怨灵|幽魂/,"永夜魔境 · 永眠骸骨荒原（怨灵古战场）","6日 · 00:55","怨灵古战场","永夜魔境·永眠骸骨荒原","幽火雾带","幽绿磷火与古战场死灵以太、无实体灵体免疫凡铁劈砍的诡谲生态与冥府骨殿暗影秘法"],
[/豺狼人|食人魔/,"无垠大平原西北 · 灰岩丘陵营地","7日 · 16:50","灰岩丘陵","无垠大平原·荒野营寨","巨石岗哨","灰岩丘陵巨石营寨、大铁锅炖魔兽肉与清醒豪爽的食人魔大姐头碎岩立规守营的热血荒野日常"],
[/史莱姆/,"无垠大平原地下 · 虹光钟乳溶洞（凝胶秘沼）","8日 · 11:30","虹光钟乳溶洞","无垠大平原地下·凝胶秘沼","晶乳暖泉泡池","七彩荧光钟乳石、晶乳暖泉泡池与虹光调色台、泡泡共鸣夜咏会，以及拟态史莱姆领主露蜜儿、薄荷果冻小妹莹泡与同族在虹光调色台玩闹的温馨奇幻日常"],
[/星裔|星民/,"星陨悬庭 · 星辉白玉城（星母圣殿外廊）","8日 · 09:30","星陨悬庭","三千米云端·纯女性守星圣域","星茶露台","四百年无外人踏足的纯白晶石浮空圣城、星母塞勒涅温润威严的宠溺关怀、巡天星卫长星岚、观星大祭司璃月、星殿小侍女星遥与首席云羊女仆绵朵的云端日常"],
[/云羊/,"星陨悬庭 · 七浮岩（云牧草甸）","8日 · 09:10","云牧草甸","三千米云端·浮绒云羊家园","云雾暖泉","飘浮云海的软云草坡、发光风铃翼羊群、小牧女绒雪与绵朵烤制云绒舒芙蕾松饼、泡云雾暖泉与侍奉温柔星母塞勒涅的软萌云端日常"],
[/绯铃角魔/,"绯铃花海 · 晨露牧风原","8日 · 09:40","绯铃花海","中南高原·绯铃角魔花海","听风铃树","晴朗无垠的白雏菊与野蔷薇高原花海、系满本命铜铃的听风铃树、晒蜜玻璃廊、蜜铃与铃薇及用玫瑰岩盐换取绯铃花蜜的惬意日常"],
[/哈比|羽翼/,"魔境东缘 · 风啸云崖（羽冠悬巢）","7日 · 09:15","风啸云崖","魔境东缘·羽冠悬巢","风铃空中邮站","百米绝壁悬空栈道、暖羽织巢大台晒阳理羽、云海晒果坪与风道竞飞会，以及暖羽管家大姐晴羽、首席信使希尔菲与风铃在悬崖巢穴晒果理羽、交换亮晶晶宝石的热闹天空日常"],
[/精灵/,"西南精灵王国 · 翡翠林海（世界神树领）","8日 · 09:40","翡翠林海","西南精灵王国·高原盆地","世界神树下","环形雪山四季如春发光古林、太古世界神树与女王希尔薇娅/芙洛拉/艾尔菲娜日常"],
[/鹿裔/,"翡翠高原东北麓 · 雾隐鹿谷（古桦篝火坪）","8日 · 08:20","雾隐鹿谷","翡翠高原东北麓·灵泉林地","百草雾屋与古桦坪","山谷晨雾、百草雾屋菌菇热汤与长姐芷兰、护林队长枫影、茸角工坊小妹露芽、嘴硬黏人灵鹿女瑶瑶与白鹿长老银枝婆婆的温馨鹿谷日常、灵泉暖浴池互涂护角油、满月雾灯节筹备与静谧鹿角林磨角定情习俗"],
[/雪狐/,"凛冬圣脊雪山 · 银霜镇（雪狐冰晶工坊）","8日 · 11:20","银霜镇","凛冬圣脊雪山·寒带商镇","温泉工坊街","雪山温泉白雾、冰晶工坊清冽茶香、大掌柜白露清点寒霜魔晶以及偶尔裹着纯白斗篷跑来蹭热花茶与甜点的迷糊小龙女爱茵莱斯特"],
[/赤狐/,"赤沙大荒漠 · 星月古井驿与绯砂绿洲","8日 · 16:40","星月古井驿","赤沙大荒漠·赤狐夜行水驿与绯砂绿洲","星月古井旁","太古深井冷泉与百盏湛蓝星琉璃灯的赤狐夜行水驿，衔接界隙天坠湖、绯砂绿洲幻蜃楼主绯夜、红岩狮垒、琥珀盐泉村与枯骨沙峡沙盗黑市营"],
[/狮裔/,"赤沙大荒漠 · 红岩狮垒（烈阳石村）","8日 · 15:30","红岩狮垒","赤沙大荒漠·烈阳狮裔崖壁部落","烈阳锻火坛","百米赭红绝壁凿建的烈阳狮裔纯武部落、烈阳锻火坛淬火斩沙重剑、崖底岩甲沙驼与狮鹫驯兽栏，北连星月古井驿、东接绯砂绿洲沙琳砺刃场、南通琥珀盐泉村"],
[/蛮牛/,"凛冬圣脊雪山 · 银霜镇（磐岩矿营）","8日 · 09:50","磐岩矿营","凛冬圣脊雪山·高峰关隘","破雪石堡","高海拔北境寒铁矿脉、重型破雪雪橇与磐岩蛮牛氏族守卫雪山商道"],
[/战兽人|兽人|熊裔/,"中央缓冲带 · 战歌原野（霜蹄部落营地）","7日 · 15:10","战歌原野","中央缓冲带·霜蹄部落","战歌角斗场","飞龙皮巨帐、图腾篝火与冠军布蕾尔切磋饮酒"],
[/矮人/,"中立匠人城邦 · 锻造之都铁砧堡","7日 · 14:00","锻造之都铁砧堡","中立匠人城邦·赤铁矿脉","地热熔炉街","巨型烟囱、水力锻锤与锻造宗师芙兰卡验兵豪饮"],
[/机械天使/,"圣都 · 大圣堂钟楼与白荆棘光环下","7日 · 08:30","大圣堂钟楼","圣枢机巧天穹·现世降临点","钟楼光轮下","机械天使于 72 小时离体倒计时内在大圣堂钟楼、白露溪修道院或沉没星辉神殿物色一生唯一宿主缔结伪附身真契"],
[/灵体恶魔/,"灰色镇罗布尔 · 地下黑市「锈钥匙」","7日 · 22:15","锈钥匙黑市","深渊灵契魔庭·暗夜渗入点","暗巷酒廊阴影","灵体恶魔于 72 小时离体倒计时内在锈钥匙黑市、断矛酒馆屋梁或夜宴王都暗影裂隙物色执念深重的宿主低语诱契"],
];
var HL_DEMI=[["人族西境 · 墙外开拓村落带（白桦农庄）","8日 · 10:30","白桦农庄","西境边防长城外·开拓村落","风车磨坊旁","西境青石边防长城外侧的免税田园村落、采药少女露露日常与苍穹圣羽洛琳巡林清剿哥布林"],["人族中环 · 三叶草谷（铃兰村）","8日 · 10:15","铃兰村","人族中环·墙内田园村落","铃兰花坡","边防长城内侧治安极佳的富庶田园、纯血与归化猫/犬/兔裔共居的温馨田园：护村犬裔少女粟米守着石桥烤肉坪、垂耳兔娘白果在铃兰蜂糖烤饼铺烘出香甜胡萝卜饼"]];
var HL_HUM=[["人族内环 · 炼金之都奥蕾莉亚","8日 · 10:45","琉璃泉城奥蕾莉亚","人族内环·炼金之都","百草温室谷","彩色琉璃穹顶草药温室、卫星村百草坡药香村送药车队与炼金会长艾薇琳熬夜研究魔药"],["人族内环 · 金穗原晨钟城","8日 · 09:20","晨钟城","人族内环·贵族粮仓城邦","公爵堡校场","万顷金色麦田、八角星形白石城墙、贵族沙龙与骑士比武校场，以及临近晚风谷酿酒镇的醇厚麦酒香气"],["人族中环 · 银溪渡河谷商镇","8日 · 13:40","银溪渡","人族中环·水陆十字枢纽","七孔石拱桥","横跨帝国中央大河的七孔青石拱桥、往来西境与圣都的跨国商队、河运码头与即将到来的封河前大集市筹备"],["人族南境 · 鲜鳞湾渔火村","8日 · 16:50","鲜鳞湾渔火村","南境海岸·料理之都卫星渔镇","渔火码头","紧邻蔚蓝港与碎星海湾的海滨渔镇、满街炭烤银枪鱼与鱼骨浓汤焦香、即将启幕的11月12日千舟渔火祭以及总厨夏洛特收货与月夜人鱼传闻"],["人族北境 · 雾松里温泉驿镇","8日 · 15:15","雾松里温泉驿","北上雪山必经·地热疗养镇","松风温泉街","飘雪与地热白雾交织的温泉小镇、北上铁砧堡与雪山的佣兵商旅，以及裹着剪了俩洞的纯白斗篷在点心摊前呆呆盯着热栗子糕发呆的迷糊小龙女爱茵莱斯特"],["人族内环 · 白露溪圣泉修道院镇","8日 · 08:40","白露溪修道院","人族内环·教廷朝圣小镇","圣泉花圃","清冽山泉与纯白修道院、朝圣官道旅人、孤儿院晨咏以及晨曦圣女赛西莉亚与见习修女莉莉安慈善赈济"]];
function getRacialHomeland(race,job,reroll){
var r=(race||'纯血人族').trim();
if(reroll){racialHumanIdx=Math.floor(Math.random()*6);racialDemiIdx=Math.floor(Math.random()*2);}
for(var i=0;i<HL_MAP.length;i++){var x=HL_MAP[i];if(x[0].test(r))return mkHl(x[1],x[2],x[3],x[4],x[5],x[6]);}
if(/猫裔|犬裔|兔裔/.test(r)){var d=HL_DEMI[racialDemiIdx%HL_DEMI.length];return mkHl(d[0],d[1],d[2],d[3],d[4],d[5]);}
if(isPureHuman(r)){
if(job==='圣·龙骑士'){var _dkPn=(el('pMount')&&el('pMount').value==='custom_dragon'&&el('cdName')&&el('cdName').value.trim())?el('cdName').value.trim():'艾丝特尔';return mkHl('人族北线 · 霜铁要塞（驯龙高塔）','8日 · 09:30','霜铁要塞','北线边防·圣焰龙骑','驯龙高塔','围绕霜铁要塞驯龙高塔、契约真龙'+_dkPn+'的并肩同行、曙光壁垒克蕾雅巡防寒松堡与极北龙庭宿敌暗流展开');}
if(isHolyJob(job))return mkHl('圣都 · 内城天穹高地（大圣堂与皇宫双峰）','9日 · 08:15','圣都中枢','三重阶梯白石之都','天穹白石桥','围绕三重阶梯圣都奇观、教廷圣母奥菲莉亚圣光弥撒、女皇伊莎贝拉蔷薇御花园茶会与皇女莱拉演武场督训展开');
if(job==='龙骑士')return mkHl('人族北线 · 霜铁要塞（驯龙高塔）','8日 · 09:30','霜铁要塞','人族北线边防长城','飞龙停机坪','围绕紧邻铁砧堡与寒松堡矿冶镇的北线雄关、驯龙高塔与曙光壁垒克蕾雅巡防雪线的热血日常展开');
var h=HL_HUM[racialHumanIdx%HL_HUM.length];return mkHl(h[0],h[1],h[2],h[3],h[4],h[5]);
}
return mkHl('艾尔德兰 · 隐秘原生秘境','8日 · 12:00','未知秘境','艾尔德兰·异域边疆','命运起点','紧密结合旅者自定义种族特征，具现契合该血脉的原生栖息地风情');
}
function updateRacialPreview(){var pv=el('racialPreview');if(!pv)return;var rv=el('pRace').value,jb=el('pJob').value,hl=getRacialHomeland(rv,jb,false),multi=(isPureHuman(rv)&&!isHolyJob(jb)&&jb!=='龙骑士'&&jb!=='圣·龙骑士')||/猫裔|犬裔|兔裔/.test(rv);pv.textContent=(multi?'随机池当前匹配：':'匹配领地：')+hl.place+'（'+hl.time.split(' · ')[1]+'）';}
function gearTierInfo(str,isW){
var s=String(str||'').trim();
if(isW){
var b=s.indexOf('【圣遗】')!==-1?'×2.2':s.indexOf('【狱】')!==-1?'×2.15':/【(?:准圣遗|太古龙爪)】/.test(s)?'×2.1':s.indexOf('【禁忌】')!==-1?'×1.9':/【(?:史诗|古爪)】/.test(s)?'×1.8':/【(?:魔导|魔爪)】/.test(s)?'×1.5':/【(?:精铸|钢爪)】/.test(s)?'×1.25':/【(?:凡铁|幼爪)】/.test(s)?'×1.0':'×0.8';
var ex=/猎血秘银|银弹手铳|银链缚蝠/.test(s)?'·秘银':(/银辉蚀血/.test(s)?'·蚀血':'');
return '倍率'+b+ex;
}
var m=/【(?:圣遗|太古龙鳞)】/.test(s)?'82%':s.indexOf('【狱】')!==-1?'80%':s.indexOf('【准圣遗】')!==-1?'79%':/【(?:史诗|禁忌|古鳞)】/.test(s)?'75%':/【(?:魔导|魔鳞)】/.test(s)?'60%':/【(?:精铸|坚鳞)】/.test(s)?'45%':/【(?:凡铁|幼鳞)】/.test(s)?'25%':'0%';
return '减伤'+m;
}
function getAllowedTitles(rv,jb,isHtr,mv){
if(jb==='圣·龙之子')return ['圣龙裔尊位（凌驾世俗百爵）'];
if(isDragonChild(rv))return ['无'].concat(humanTitles);
if(isHolyJob(jb))return ['圣裔尊位（凌驾世俗百爵）'];
if(/机械天使/.test(rv))return ['无','见习天使使','圣枢裁决使'].concat(humanTitles);
if(/灵体恶魔/.test(rv))return ['无','暗影男爵','暗影伯爵','魔境大公','巢穴头目','荒野督军','荒野魔君'];
if(isPureHuman(rv))return isHtr?['无']:['无'].concat(humanTitles);
if(vampRe.test(rv)){var curLvV=Math.max(1,parseInt(el('pLv')?el('pLv').value:1,10)||1);return ['无'].concat(vampTitles.filter(function(vt){return curLvV>=(VAMP_TITLE_MINLV[vt]||1);}));}
if(/上位魔裔|魅魔|魔狼|魔王/.test(rv))return ['无','暗影男爵','暗影伯爵','魔境大公'];
if(/堕落魔龙/.test(rv))return ['无','巢穴头目','荒野督军','荒野魔君'];
if(/龙/.test(rv)&&!beastBodyRe.test(rv))return isDragonTraitor(rv,jb,mv)?['无','巢穴头目','荒野督军','荒野魔君']:['无','龙庭客卿','炎翼督军','王庭龙帅'];
if(isInfernoRace(rv,''))return ['无','灰烬契卫','赤曜男爵','炼狱伯爵','炼狱大公'];
if(/羽蛇|月光蛾|石像鬼|水母|海月|发条偶|绯铃角魔/.test(rv))return ['无'];
if(/暗精灵/.test(rv))return ['无','黑曜暗刃','地渊主母','暗月大公'];if(/男人马/.test(rv))return ['风王备选领袖'];if(/人马/.test(rv))return ['无','圣原斥候','千矛百夫长','苍风大族长'];if(/星裔|星民/.test(rv))return ['无','白玉星民','巡天星卫','观星大祭司'];
if(/云羊/.test(rv))return ['无','云牧小羊','云茶侍女','首席云牧女仆'];
if(/精灵|鹿裔/.test(rv))return ['无','银叶巡林客','翡翠守护者','林海长老'];
if(/花灵|阿尔劳涅/.test(rv))return ['无','银叶巡林客','翡翠守护者','林海长老','巢穴头目','荒野督军','荒野魔君'];
if(merfolkRe.test(rv))return ['无','潮汐护法','珊瑚督领','海渊亲王'];
if(/梦魇|拉弥亚|蛇尾|阿剌克涅|蛛网|不死|冥裔|食尸鬼|怨灵|幽魂|骷髅|骸骨|巫妖/.test(rv))return ['无','暗影男爵','暗影伯爵','魔境大公','巢穴头目','荒野督军','荒野魔君'];
if(monsterRe.test(rv)||demiMonsterRe.test(rv)||beastBodyRe.test(rv))return ['无','巢穴头目','荒野督军','荒野魔君'];
if(/猫裔|犬裔|兔裔|赤狐|雪狐|战兽人|熊裔|狮裔|蛮牛|矮人|哈比|羽翼/.test(rv))return ['无'];
return ['无'].concat(nonHumanTitles);
}
function syncMountHint(){
var rv=el('pRace').value.trim()||'纯血人族',isBB=beastBodyRe.test(rv),isCen=/人马/.test(rv),me=el('pMount'),job=el('pJob').value,h=el('mountHint'),_cdb=el('customDrgBox');
if(isBB){me.value='';me.disabled=true;if(_cdb)_cdb.classList.remove('show');if(h)h.textContent='本族为纯兽躯/元素生物，不支持骑乘坐骑';return;}
me.disabled=false;
var needMount=(job==='龙骑士'||job==='圣·龙骑士');
if(me.options&&me.options.length){
for(var mi=0;mi<me.options.length;mi++){
var ov=me.options[mi].value;
me.options[mi].disabled=(ov===''&&needMount)||(isCen&&ov!==''&&!isTrueDrgMountKey(ov))||(isHorseKey(ov)&&needMount);
}
}
if(isCen&&me.value&&!isTrueDrgMountKey(me.value))me.value='';
if(needMount&&(!me.value||isHorseKey(me.value))){me.value=(job==='圣·龙骑士'||isCen)?'estelle':'wyvern';}
var mv=me.value;
if(_cdb)_cdb.classList.toggle('show',mv==='custom_dragon');
if(!h)return;
if(!mv)h.textContent=isCen?'人马族高傲不骑凡马与亚龙（可保留契约真龙伴侣或留空）':'战马/亚龙配马鞍入/坐骑栏 · 真龙入/伴侣栏';
else if(isHorseKey(mv))h.textContent='已配齐马铠与独立战鞍 · 入/坐骑栏（战斗 V3.21.0 支持骑乘与铁蹄合击）';
else if(isTrueDrgMountKey(mv))h.textContent=(needMount?'龙骑士必选搭档 · ':'')+(mv==='custom_dragon'?'自定义原创契约真龙龙娘入/伴侣栏（禁套鞍·战中龙化可跃登龙背）':'契约真龙伴侣入/伴侣栏（禁套鞍·战中龙化可跃登龙背）');
else h.textContent=needMount?'龙骑士必选搭档 · 配龙鞍亚龙入/坐骑栏 · 龙族敌视':'见习驯龙手资格（亚龙无法化形） · 龙族厌恶';
}
function syncConstraints(){
var rv=el('pRace').value.trim()||'纯血人族',isPure=isPureHuman(rv),isBB=beastBodyRe.test(rv),isW=isWyvRace(rv),isDC=isDragonChild(rv),isV=vampRe.test(rv);
var isSpR=isSpiritRace(rv);
var spNote=el('spiritLockNote');
if(!spNote&&el('pRace')){
spNote=document.createElement('div');spNote.id='spiritLockNote';
spNote.style.cssText='display:none;margin:6px 0 8px;padding:8px 10px;border-radius:5px;border:1px solid #d4af37;background:linear-gradient(90deg,rgba(26,22,42,.95),rgba(44,18,28,.92));color:#ffe8a3;font-size:11.5px;line-height:1.55;';
var _rb0=el('pRace').closest?el('pRace').closest('.field'):el('pRace').parentNode;
if(_rb0&&_rb0.parentNode)_rb0.parentNode.insertBefore(spNote,_rb0.nextSibling);
}
var SP_LOCK_IDS=['pLv','pJob','pBranch','pApt','pFeats','pWeapon','wTier','wEx','pWeapon2','w2Tier','w2Ex','pOffhand','oTier','oEx','pArmor','aTier','aEx','pBarding','pAcc1','pAcc2','pTitle','pDrgTitle','pOffice','pEstLand','pEstBiz','pEstSpec','pEstShop','pEstStart','pMount','pSkills','pCraft1','pCraft1Lv','pCraft2','pCraft2Lv','pGold','pSilver','pRepH','pRepD','pRepM','pRepC','pRepI','pItems'];
if(isSpR){
var _isAngSp=/机械天使/.test(rv);
if(spNote){
spNote.style.display='block';
spNote.innerHTML=(_isAngSp?'⚙️ <b>已选纯灵体开局 · 机械天使[伪附身]</b>':'😈 <b>已选纯灵体开局 · 灵体恶魔[伪附身]</b>')
+'<br>• <b>一切面板继承此生唯一被附身者</b>：下方等级/职业/资质/专长/装备/爵位/不动资产/坐骑/财富/声望/技能/随身物品已全部灰禁，开局仅保留时间、地点、灵体与 72 小时离体倒计时。<br>• <b>核心法则</b>：未附身无攻击力、不可见不可触且离体仅存 <b>72 小时</b>；附身后全方位继承宿主面板，Lv.10–29 可短暂投影、Lv.30+ 可在宿主身侧常驻肉身（好感 ≥60 解锁心念召唤与 60/80/100 档合体技）。';
}
SP_LOCK_IDS.forEach(function(id){var x=el(id);if(x){x.disabled=true;x.style.opacity='0.42';}});
['presetBox','wEnchChips','w2EnchChips','oEnchChips','aEnchChips','featChips','skillChips'].forEach(function(cid){var c0=el(cid);if(c0){c0.style.opacity='0.35';c0.style.pointerEvents='none';}});
document.querySelectorAll('.skchip').forEach(function(sc0){sc0.style.opacity='0.3';sc0.style.pointerEvents='none';});
var rCardsSp=el('routeBox').querySelectorAll('.rcard');
for(var rs0=0;rs0<rCardsSp.length;rs0++){
var rk0=rCardsSp[rs0].getAttribute('data-r');
var okSp=(rk0==='robul'||rk0==='holy'||rk0==='demon'||rk0==='racial'||rk0==='custom');
rCardsSp[rs0].classList.toggle('disabled',!okSp);
}
if(route!=='robul'&&route!=='holy'&&route!=='demon'&&route!=='racial'&&route!=='custom'){
for(var rs1=0;rs1<rCardsSp.length;rs1++)rCardsSp[rs1].classList.remove('active');
var rcSp=el('routeBox').querySelector('.rcard[data-r="racial"]');if(rcSp)rcSp.classList.add('active');
route='racial';if(el('autoSendRow'))el('autoSendRow').style.display='flex';
}
if(el('hpPrev'))el('hpPrev').textContent='生命：待继承（未附身）';
if(el('mpPrev'))el('mpPrev').textContent='魔力：待继承（未附身）';
if(el('expHint'))el('expHint').textContent='继承宿主等级';
return;
}else{
if(spNote)spNote.style.display='none';
SP_LOCK_IDS.forEach(function(id){var x=el(id);if(x){x.disabled=false;x.style.opacity='';}});
['presetBox','wEnchChips','w2EnchChips','oEnchChips','aEnchChips','featChips','skillChips'].forEach(function(cid){var c0=el(cid);if(c0){c0.style.opacity='';c0.style.pointerEvents='';}});
document.querySelectorAll('.skchip').forEach(function(sc0){sc0.style.opacity='';sc0.style.pointerEvents='';});
}
var isObs=isObsidianRace(rv),isWBan=isWitcherBanRace(rv);
var je=el('pJob');
for(var i=0;i<je.options.length;i++){
var jv=je.options[i].value;
var dis=isW?(jv!=='亚龙血脉'):(isObs?(jv!=='曜角太古真魔'):(isDC?(jv!=='龙之子'&&jv!=='圣·龙之子'):(jv==='亚龙血脉'||jv==='曜角太古真魔'||jv==='龙之子'||jv==='圣·龙之子'||(isHolyJob(jv)&&(!isPure||isPuppeteer(rv)))||(jv==='龙骑士'&&isBB)||(jv==='猎魔人'&&isWBan))));
je.options[i].disabled=dis;
}
if(isW){je.value='亚龙血脉';je.disabled=true;}
else if(isObs){je.value='曜角太古真魔';je.disabled=true;}
else if(isDC){je.disabled=false;if(je.value!=='龙之子'&&je.value!=='圣·龙之子')je.value='龙之子';}
else{je.disabled=false;if(je.selectedOptions&&je.selectedOptions[0]&&je.selectedOptions[0].disabled){var fbJob=je.value.replace(/^圣·/,'');je.value=(fbJob==='龙骑士'&&isBB||fbJob==='猎魔人'&&isWBan||fbJob==='亚龙血脉'||fbJob==='龙之子'||fbJob==='曜角太古真魔')?(fbJob==='猎魔人'&&isV?'刺客':'未认证'):(fbJob||'未认证');}}
if(isWBan){stripHunterForm();}
var _wIn=el('pWeapon'),_aIn=el('pArmor'),_wt=el('wTier'),_we=el('wEx'),_at=el('aTier'),_ae=el('aEx');
if(isW){
var _lvW=Math.max(1,Math.min(100,parseInt(el('pLv').value,10)||1)),_cs=wyvClawScale(_lvW,rv);
if(_wIn){_wIn.value=_cs.w;_wIn.disabled=true;}if(_aIn){_aIn.value=_cs.a;_aIn.disabled=true;}
var _skW=el('pSkills');if(_skW){var _wbS=wyvBloodSkills(_lvW,rv),_curW=_skW.value.split(/[,，、]/).map(function(s){return s.trim();}).filter(Boolean),_allWb=wyvBloodSkills(100,rv);var _extraW=_curW.filter(function(s){return _allWb.indexOf(s)===-1&&s!=='【基础】全力挥击(3MP)'&&s!=='【战技】亚龙撕裂爪(8MP)';});_skW.value=_wbS.concat(_extraW).join(', ');}
if(_wt)_wt.disabled=true;if(_we)_we.disabled=true;if(_at)_at.disabled=true;if(_ae)_ae.disabled=true;
var _wc=el('wEnchChips');if(_wc)_wc.style.pointerEvents='none';var _ac=el('aEnchChips');if(_ac)_ac.style.pointerEvents='none';
}else{
if(_wIn)_wIn.disabled=false;if(_aIn)_aIn.disabled=false;if(_wt)_wt.disabled=false;if(_we)_we.disabled=false;if(_at)_at.disabled=false;if(_ae)_ae.disabled=false;
var _wc2=el('wEnchChips');if(_wc2)_wc2.style.pointerEvents='auto';var _ac2=el('aEnchChips');if(_ac2)_ac2.style.pointerEvents='auto';
}
var jb=je.value,mv0=el('pMount')?el('pMount').value:'';
var isHtr=isWitcherRole(rv,jb);
var isTraitor=isDragonTraitor(rv,jb,mv0);
var repDEl=el('pRepD');
if(repDEl){
if(isTraitor){repDEl.value=-100;repDEl.disabled=true;}
else{repDEl.disabled=false;}
}
syncTitleEstate(rv,jb,isPure,isBB,isV,isHtr,mv0);
syncMountHint();
syncCrafts();
var noBlood=(isBB||isInfernoRace(rv,'')||/人偶|石像鬼|发条偶|不死|冥裔|怨灵|幽魂|骷髅|骸骨|巫妖|史莱姆|食尸鬼|梦魇/.test(rv));
var rCards=el('routeBox').querySelectorAll('.rcard');
for(var r=0;r<rCards.length;r++){
var rk=rCards[r].getAttribute('data-r');
var canLairR=(monsterRe.test(rv)||demiMonsterRe.test(rv)||/堕落魔龙/.test(rv));
var rDis=(isBB&&((rk==='estate'&&!canLairR)||rk==='cleric'||rk==='prison'||rk==='voyage'))||(noBlood&&rk==='bloodslave');
rCards[r].classList.toggle('disabled',rDis);
}
if((isBB&&((route==='estate'&&!canLairR)||route==='cleric'||route==='prison'||route==='voyage'))||(noBlood&&route==='bloodslave')){
for(var r2=0;r2<rCards.length;r2++)rCards[r2].classList.remove('active');
var rc=el('routeBox').querySelector('.rcard[data-r="racial"]');
if(rc)rc.classList.add('active');
route='racial';el('autoSendRow').style.display='flex';
}
var chips=el('skillChips').querySelectorAll('.skchip');
for(var c=0;c<chips.length;c++){
var csk=chips[c].getAttribute('data-sk')||'';
var cDis=(csk.indexOf('【圣技】')===0&&!isHolyJob(jb));
chips[c].classList.toggle('disabled',cDis);
}
}

var _autoSkList=[];
var _BR_MS_SK={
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
var _JOB_GEN_MS={
'战士':[[5,'【战技】碎骨重锤(22MP)'],[15,'【奥义】炎龙破军斩(60MP·群)']],
'游侠':[[5,'【战技】鹰眼狙击(16MP)'],[15,'【奥义】穿云裂空矢(60MP)']],
'刺客':[[5,'【战技】断筋背刺(24MP)'],[15,'【奥义】永夜绝杀(62MP)']],
'法师':[[5,'【魔法】冰霜禁锢(24MP)'],[20,'【大魔法】星陨爆裂(75MP·群)']],
'咒术师':[[5,'【咒术】血肉枯萎(20MP)'],[15,'【咒术】深渊重力场(25MP)']],
'祭司':[[5,'【神术】圣光庇护盾(20MP)'],[8,'【神术】圣裁之矛(32MP)']],
'猎魔人':[[12,'【战技】拜年重劈(14MP)'],[30,'【奥义】双剑五印·狂猎终幕(68MP·群)']],
'龙骑士':[[6,'【魔法】龙炎疾风破(22MP·群)'],[12,'【战技】龙翼回旋御壁(16MP)'],[18,'【战技】苍穹坠龙闪(32MP)'],[25,'【奥义】双龙贯天终焉破(75MP·群)'],[40,'【奥义】弑龙星陨贯心破(78MP·单)']],
'圣·龙骑士':[[6,'【圣技】金焰龙息疾风斩(26MP·群)'],[12,'【圣技】圣焰龙翼御壁(18MP)'],[18,'【圣技】苍穹圣裁坠龙闪(36MP)'],[25,'【奥义】白荆棘圣龙终焉贯(85MP·群)'],[40,'【奥义】白荆棘圣陨灭龙破(88MP·单)']]
};
var _HOLY_MS={
'圣·战士':[[6,'【圣技】英灵圣盾壁垒(24MP)'],[20,'【奥义】圣王天罚终焉剑(80MP·群)']],
'圣·游侠':[[6,'【圣技】天穹圣矢风暴(28MP·群)'],[20,'【奥义】圣王天罚终焉剑(80MP·群)']],
'圣·刺客':[[6,'【圣技】白夜绝影连舞(28MP·群)'],[20,'【奥义】圣王天罚终焉剑(80MP·群)']],
'圣·法师':[[6,'【圣技】极光审判雷链(30MP·群)'],[20,'【奥义】圣王天罚终焉剑(80MP·群)']],
'圣·咒术师':[[6,'【圣技】神圣锁链封印(28MP)'],[20,'【奥义】圣王天罚终焉剑(80MP·群)']],
'圣·祭司':[[6,'【圣技】晨曦圣辉结界(32MP·群)'],[20,'【奥义】圣王天罚终焉剑(80MP·群)']]
};
var _RACE_MS=[
[/烬火贵裔|灰烬圣裔/,[[1,'【狱血技】熔金余烬斩(10MP)'],[12,'【狱血技】千炉赤铁壁(18MP)'],[25,'【狱血奥义】天炉星陨锻灭破(48MP·群)']]],
[/冥灯烛裔|渡魂灯灵/,[[1,'【狱血技】血白引魂火(10MP)'],[12,'【狱血技】暗砂往生缚(20MP)'],[25,'【狱血奥义】万灯归烬镇魂域(50MP·群)']]],
[/夜光菌灵|绯伞菌灵|炭灰菌灵/,[[1,'【狱血技】绯伞荧孢雾(10MP·群)'],[12,'【狱血技】凝霜赤菌圣露(18MP·疗)'],[25,'【狱血奥义】绯梦巨伞永夜绽(46MP·群)']]],
[/三尾狱犬裔|刻耳柏洛斯裔/,[[1,'【狱血技】三尾燃烬撕咬(10MP)'],[12,'【狱血技】冥门禁离锁链(18MP)'],[25,'【狱血奥义】刻耳柏洛斯焚门狩(50MP)']]],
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
[/荒野|幻想魔兽|魔兽|狮鹫|奇美拉/,[[5,'【战技】狂狼连牙突(18MP)'],[15,'【魔法】风暴羽刃(24MP·群)'],[25,'【奥义】百兽霸主咆哮(68MP·群)']]]
];
function getMilestoneSkills(lv,job,br,race){
var out=[],rv=String(race||''),jb=String(job||''),b=String(br||'');
function add(sk){if(sk&&out.indexOf(sk)===-1)out.push(sk);}
if(isDragonChild(rv)){
var isH=jb==='圣·龙之子';
add(isH?'【圣技】圣焰龙锋斩(10MP)':'【战技】龙血破锋斩(8MP)');
add(isH?'【龙技】圣鳞撕裂爪(12MP)':'【龙技】逆鳞撕裂爪(10MP)');
if(lv>=5)add(isH?'【圣技】圣龙真影吐息(20MP·群)':'【龙息】半龙真影吐息(18MP·群)');
if(lv>=12)add(isH?'【龙技】圣翼瞬掠突(16MP)':'【龙技】龙翼瞬掠突(16MP)');
if(lv>=18)add(isH?'【圣技】圣龙覆甲壁(20MP)':'【龙技】龙鳞覆甲壁(18MP)');
if(lv>=25)add(isH?'【圣技】圣裁龙爪贯星破(26MP)':'【龙技】龙爪碎岳绝击(24MP)');
if(lv>=35)add(isH?'【奥义】圣龙真影天罚息(74MP·群)':'【奥义】太古真影灭世息(68MP·群)');
if(lv>=50)add(isH?'【奥义】圣龙双源·旧约终焉(88MP·群)':'【奥义】双源龙皇·苍穹破(84MP·群)');
return out;
}
if(/曜角太古真魔|曜角真魔/.test(rv)){
add('【魔皇技】黑曜裂渊爪(10MP)');
add('【魔皇技】赤焰魔尾扫(10MP)');
if(lv>=5)add('【魔皇技】赤曜焚甲斩(16MP)');
if(lv>=12)add('【魔皇技】血契噬魂锁(22MP)');
if(lv>=18)add('【魔皇技】熔海崩雷狱(32MP·群)');
if(lv>=25)add('【魔皇技】渎圣赤火裁决(42MP)');
if(lv>=35)add('【奥义】太古曜角灭世炎(68MP·群)');
if(lv>=50)add('【终焉奥义】赤曜焚冠天倾破(85MP·群)');
return out;
}
if(isWyvRace(rv)){
wyvBloodSkills(lv,rv).forEach(add);
return out;
}
var baseJ=jb.replace(/^圣·/,'');
if(b&&_BR_MS_SK[b]){_BR_MS_SK[b].forEach(function(it){if(lv>=it[0])add(it[1]);});}
else if(_JOB_GEN_MS[jb]){_JOB_GEN_MS[jb].forEach(function(it){if(lv>=it[0])add(it[1]);});}
else if(_JOB_GEN_MS[baseJ]){_JOB_GEN_MS[baseJ].forEach(function(it){if(lv>=it[0])add(it[1]);});}
if(_HOLY_MS[jb]){_HOLY_MS[jb].forEach(function(it){if(lv>=it[0])add(it[1]);});}
var rHit=null;for(var ri=0;ri<_RACE_MS.length;ri++){if(_RACE_MS[ri][0].test(rv)){rHit=_RACE_MS[ri][1];break;}}
if(rHit){rHit.forEach(function(it){if(lv>=it[0])add(it[1]);});}
return out;
}
function syncMilestoneSkills(forceReset){
var skEl=el('pSkills');if(!skEl)return;
var lv=Math.max(1,Math.min(100,parseInt(el('pLv')?el('pLv').value:1,10)||1));
var jb=el('pJob')?el('pJob').value:'未认证';
var rv=el('pRace')?el('pRace').value.trim():'纯血人族';
var br=(lv>=5&&el('pBranch')&&!el('pBranch').disabled)?el('pBranch').value:'';
var ms=getMilestoneSkills(lv,jb,br,rv);
if(forceReset){
var base=[];
if(!isDragonChild(rv)&&!isWyvRace(rv)&&!/曜角太古真魔|曜角真魔/.test(rv)){
var jIn=jobInnate[jb];if(jIn)base.push(jIn);
var rIn=getRaceInnate(rv);if(rIn&&base.indexOf(rIn)===-1)base.push(rIn);
}
ms.forEach(function(s){if(base.indexOf(s)===-1)base.push(s);});
if(!base.length)base=[jobInnate[jb]||'【基础】全力挥击(3MP)'];
_autoSkList=ms.slice();
skEl.value=base.join(', ');
return;
}
var cur=skEl.value.split(/[,，、]/).map(function(s){return s.trim();}).filter(function(s){return s&&_autoSkList.indexOf(s)===-1;});
if(isDragonChild(rv)||isWyvRace(rv)||isObsidianRace(rv)){cur=cur.filter(function(s){return s!=='【基础】全力挥击(3MP)';});}
if(!isObsidianRace(rv)){cur=cur.filter(function(s){return s.indexOf('【魔皇技】')!==0&&!/太古曜角灭世炎|赤曜焚冠天倾破/.test(s);});}
ms.forEach(function(s){if(cur.indexOf(s)===-1)cur.push(s);});
_autoSkList=ms.slice();
if(!cur.length)cur=[jobInnate[jb]||'【基础】全力挥击(3MP)'];
skEl.value=cur.join(', ');
}
function clampNumericInputs(showMsg){
var notes=[];
var lvE=el('pLv');
if(lvE&&lvE.value!==''){
var lvV=parseInt(lvE.value,10);
if(isNaN(lvV))lvV=1;
if(lvV<1){lvE.value=1;notes.push('等级最低为 1');}
else if(lvV>100){lvE.value=100;notes.push('等级上限为 100');}
}
var gE=el('pGold'),sE=el('pSilver');
if(gE&&gE.value!==''){
var gV=parseInt(gE.value,10);
if(isNaN(gV)||gV<0){gE.value=0;notes.push('金币最低为 0');}
else if(gV>100000){gE.value=100000;notes.push('金币上限为 100,000');}
}
if(sE&&sE.value!==''){
var sV=parseInt(sE.value,10);
if(isNaN(sV)||sV<0){sE.value=0;notes.push('银币最低为 0');}
else if(sV>=100){
var curG=Math.max(0,parseInt(gE?gE.value:0,10)||0);
var addG=Math.floor(sV/100);
if(curG+addG<=100000){if(gE)gE.value=curG+addG;sE.value=sV%100;notes.push('银币满100已进位至金币');}
else{if(gE)gE.value=100000;sE.value=99;notes.push('已达财富上限 100,000金 99银');}
}
}
['pRepH','pRepD','pRepM','pRepC','pRepI'].forEach(function(rid){
var re=el(rid);if(!re||re.value==='')return;
var rv=parseInt(re.value,10);
if(isNaN(rv))return;
if(rv>100){re.value=100;notes.push('声望上限为 +100');}
else if(rv<-100){re.value=-100;notes.push('声望下限为 -100');}
});
if(showMsg&&notes.length)msg('已自动限位：'+notes.join(' · '),true);
}
function updateFeatCountHint(){
var hint=el('ftCntHint'),fInp=el('pFeats'),aSel=el('pApt');if(!hint)return;
var aptV=aSel?aSel.value:'';
var maxF=(aptV.indexOf('凡骨')!==-1)?5:4;
var arr=(fInp?fInp.value:'').split(/[,，、;；]/).map(function(x){return x.trim();}).filter(function(x,i,a){return x&&x!==aptV&&a.indexOf(x)===i;});
var over=arr.length>maxF;
hint.style.color=over?'#ff8a80':'';
hint.textContent='已选 '+arr.length+'/'+maxF+' 枚'+(over?'（超限将自动截断）':(maxF===5?'（凡骨上限）':'（常规上限）'));
}

function syncHints(){
clampNumericInputs(true);
updateFeatCountHint();
syncConstraints();
if(isSpiritRace(el('pRace')?el('pRace').value:'')){updateRacialPreview();return;}
var lv=Math.max(1,Math.min(100,parseInt(el('pLv').value,10)||1)),job=el('pJob').value,v=calcVitals(lv,job);
el('expHint').textContent='需 '+(expMult(job)*lv*lv)+' EXP';
el('repHHint').textContent=tier(el('pRepH').value);el('repDHint').textContent=tier(el('pRepD').value);el('repMHint').textContent=tier(el('pRepM').value);if(el('repCHint'))el('repCHint').textContent=tier(el('pRepC').value);if(el('repIHint')&&el('pRepI'))el('repIHint').textContent=tier(el('pRepI').value);
el('hpPrev').textContent='生命：'+v.hp+' / '+v.hp;el('mpPrev').textContent='魔力：'+v.mp+' / '+v.mp;
var wh=el('wStatHint'),ah=el('aStatHint');
var curRvH=el('pRace')?el('pRace').value:'纯血人族',isDarkH=isDarkOrVamp(curRvH),isWBanH=isWitcherBanRace(curRvH);
var wExEl=el('wEx');
if(wExEl){
for(var wi=1;wi<wExEl.options.length;wi++){
var optW=wExEl.options[wi],wv=optW.value;
optW.disabled=(isDarkH&&/猎血秘银|银弹手铳|圣焰|猎魔钢剑|猎魔银剑|猎魔双剑|湖女/.test(wv))||((job!=='猎魔人'||isWBanH)&&/猎魔钢剑|猎魔银剑|猎魔双剑|湖女/.test(wv))||isCrossClassW_cfg(job,wv,curRvH);
}
}
if((isDarkH&&/猎血秘银|银弹手铳|银链缚蝠/.test(el('pWeapon').value))||(isWBanH&&/猎魔钢剑|猎魔银剑|猎魔双剑|湖女/.test(el('pWeapon').value))){el('pWeapon').value='空手';}
var skChipsAll=document.querySelectorAll('.skchip');
for(var si=0;si<skChipsAll.length;si++){
var skv=skChipsAll[si].getAttribute('data-sk')||'';
var holyBan=(isDarkH&&/【圣技】|圣光|圣裁/.test(skv))||(!isHolyJob(job)&&skv.indexOf('【圣技】')===0);
skChipsAll[si].style.opacity=holyBan?'0.32':'1';
skChipsAll[si].style.pointerEvents=holyBan?'none':'auto';
}
if(isDarkH&&el('pSkills')){
var skClean=el('pSkills').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(function(s){return s&&!/【圣技】|圣光庇护盾|圣裁之矛/.test(s);});
if(skClean.length)el('pSkills').value=skClean.join(', ');
}
var isCurWCross=isCrossClassW_cfg(job,el('pWeapon').value,curRvH);
if(wh)wh.textContent=isCurWCross?'⚠️ 跨职业武器（倍率强降×0.65且禁武器技！）':gearTierInfo(el('pWeapon').value,true);
if(ah)ah.textContent=gearTierInfo(el('pArmor').value,false);syncGearEnchUI(true);syncGearEnchUI(false);syncBardingUI();syncAccUI();syncWeapon2UI();syncOffhandUI();
if(isWyvRace(curRvH)){el('pSkills').value=wyvBloodSkills(lv,curRvH).join(', ');}
else{var tIn=jobInnate[job]||'【基础】全力挥击(3MP)',skArr=el('pSkills').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(Boolean);
if(job==='圣·龙之子'){skArr=skArr.map(function(s){return s==='【龙技】逆鳞撕裂爪(10MP)'?'【龙技】圣鳞撕裂爪(12MP)':s;});if(skArr.indexOf('【龙技】圣鳞撕裂爪(12MP)')===-1)skArr.push('【龙技】圣鳞撕裂爪(12MP)');}
else if(job==='龙之子'){skArr=skArr.map(function(s){return s==='【龙技】圣鳞撕裂爪(12MP)'?'【龙技】逆鳞撕裂爪(10MP)':s;});if(skArr.indexOf('【龙技】逆鳞撕裂爪(10MP)')===-1)skArr.push('【龙技】逆鳞撕裂爪(10MP)');}
if(!skArr.length)el('pSkills').value=tIn;
else{var repd=false;skArr=skArr.map(function(s){if(innateVals.indexOf(s)!==-1){repd=true;return tIn;}return s;});if(!repd&&(isHolyJob(job)||job==='龙骑士')&&skArr.indexOf(tIn)===-1)skArr.unshift(tIn);el('pSkills').value=skArr.filter(function(it,i){return skArr.indexOf(it)===i;}).join(', ');}}
syncBranch();
updateRacialPreview();
if(typeof window.__ccRefreshGuides==='function')window.__ccRefreshGuides();
}
function isShopKey(k){return !!(k&&estateMap[k]&&(estateMap[k].isShop||estateMap[k].isRetailShop||estateMap[k].isFreehold));}
function estColOf(k){if(!k||!estateMap[k])return '';if(estateMap[k].isRetailShop)return 'pEstShop';if(estateMap[k].isDragonLair||estateMap[k].isBloodCastle||estateMap[k].isMonsterLair)return 'pEstSpec';if(estateMap[k].isShop||estateMap[k].isShip||estateMap[k].isPort)return 'pEstBiz';return 'pEstLand';}
function getSelEstKeys(){var r=[];['pEstLand','pEstSpec','pEstBiz','pEstShop'].forEach(function(id){var e=el(id);if(e&&!e.disabled&&e.value&&estateMap[e.value]&&r.indexOf(e.value)===-1)r.push(e.value);});return r;}
function getPrimaryEstKey(){var ks=getSelEstKeys();if(!ks.length)return '';var ps=el('pEstStart');if(ps&&ps.value&&ks.indexOf(ps.value)!==-1)return ps.value;return ks[0];}
function setEstateKey(k,clearOthers){if(clearOthers){['pEstLand','pEstBiz','pEstSpec','pEstShop'].forEach(function(id){var e=el(id);if(e)e.value='';});}if(k&&estateMap[k]){var cid=estColOf(k);if(cid&&el(cid))el(cid).value=k;}syncEstStartUI();}
function syncEstStartUI(){var wrap=el('estStartWrap'),ps=el('pEstStart');if(!wrap||!ps)return;var ks=getSelEstKeys();if(ks.length<=1){wrap.style.display='none';ps.innerHTML='';return;}var prev=ps.value;var _rvS=el('pRace')?el('pRace').value.trim():'纯血人族';ps.innerHTML=ks.map(function(k){var ao=adaptAssetForRace(estateMap[k],_rvS)||estateMap[k];return '<option value="'+k+'">'+ao.n+'（'+ao.loc+'）</option>';}).join('');ps.value=(ks.indexOf(prev)!==-1)?prev:ks[0];wrap.style.display='block';}
var humanTitles=['荣誉骑士','男爵','子爵','伯爵','侯爵','公爵','无爵 · 见习侍从骑','无爵 · 帝国叙任骑士','男爵 · 骑士团百夫长','无爵 · 见习书吏','荣誉骑士 · 律政检控司员','子爵 · 度支司司员'];
var branchMap={'战士':['盾剑壁垒','重刃破甲','长柄控距','灵巧轻刃'],'游侠':['苍穹狙击','荒野驯猎','机巧弩铳'],'刺客':['暗影绝杀','毒刃机关','决斗剑舞'],'法师':['元素轰炸','冰霜控场','秘法护阵'],'咒术师':['血魅惑心','封印削弱','死灵唤骨'],'祭司':['晨曦纯愈','圣盾结界','战牧惩戒'],'猎魔人':['狼学派','猫学派','狮鹫学派','熊学派']};
var lastBrKey='';
function syncBranch(){
var be=el('pBranch'),bh=el('branchHint');if(!be)return;
var lv=Math.max(1,Math.min(100,parseInt(el('pLv').value,10)||1)),jb=el('pJob').value,base=jb.replace(/^圣·/,'');
var opts=branchMap[base]||null,prev=be.value,key=(lv>=5&&opts?('1|'+base):('0|'+jb));
if(lv<5||!opts){
if(lastBrKey!==key){be.innerHTML='<option value="">'+(jb==='龙骑士'||jb==='圣·龙骑士'?'龙骑士默认自带【长柄冲锋】':'未分化（Lv.5起可择定）')+'</option>';lastBrKey=key;}
be.value='';be.disabled=true;
if(bh)bh.textContent=(jb==='龙骑士'||jb==='圣·龙骑士')?'上位龙骑士默认自带长柄冲锋克制':'Lv.5 起开放职业分支 / 猎魔学派';
return;
}
be.disabled=false;
if(lastBrKey!==key){
be.innerHTML='<option value="">不预设分支（进入剧情后自由择定）</option>'+opts.map(function(x){return '<option value="'+x+'">'+base+' · '+x+'</option>';}).join('');
lastBrKey=key;
be.value=(opts.indexOf(prev)!==-1)?prev:'';
}
if(bh)bh.textContent=be.value?('已选分支：'+jb+'（'+be.value+'）'):(base==='猎魔人'?'Lv.5+ 可择四大猎魔学派（狼/猫/狮鹫/熊）':'Lv.5+ 可选分支（战斗面板自动结算克制链）');
}
var vampTitles=['吸血鬼·低阶血奴','吸血鬼·新裔','吸血鬼男爵','吸血鬼子爵','吸血鬼伯爵','吸血鬼侯爵','绯月亲王'];
var nonHumanTitles=['暗影男爵','暗影伯爵','魔境大公','龙庭客卿','炎翼督军','王庭龙帅','银叶巡林客','翡翠守护者','林海长老','黑曜暗刃','地渊主母','暗月大公','圣原斥候','千矛百夫长','风王备选领袖','苍风大族长','潮汐护法','珊瑚督领','海渊亲王','巢穴头目','荒野督军','荒野魔君','白玉星民','巡天星卫','观星大祭司','云牧小羊','云茶侍女','首席云牧女仆','灰烬契卫','赤曜男爵','炼狱伯爵','炼狱大公'];
function syncTitleEstate(rv,jb,isPure,isBB,isV,isHtr,mv){
rv=rv||el('pRace').value.trim()||'纯血人族';jb=jb||el('pJob').value;
mv=(typeof mv==='string')?mv:(el('pMount')?el('pMount').value:'');
isPure=(typeof isPure==='boolean')?isPure:isPureHuman(rv);
isBB=(typeof isBB==='boolean')?isBB:beastBodyRe.test(rv);
isV=(typeof isV==='boolean')?isV:vampRe.test(rv);
isHtr=(typeof isHtr==='boolean')?isHtr:isWitcherRole(rv,jb);
var isTr=isDragonTraitor(rv,jb,mv),isDC=isDragonChild(rv),canDrg=(isTrueDragon(rv)&&!isTr&&!/堕落魔龙/.test(rv))||isDC,canLair=(monsterRe.test(rv)||demiMonsterRe.test(rv)||/堕落魔龙/.test(rv));
var te=el('pTitle'),eL=el('pEstLand'),eB=el('pEstBiz'),eS=el('pEstSpec'),eD=el('pEstShop'),allowedT=getAllowedTitles(rv,jb,isHtr,mv);
for(var i=0;i<te.options.length;i++){te.options[i].disabled=(allowedT.indexOf(te.options[i].value)===-1);}
var oe=el('pOffice'),oh=el('officeHint');
var canOff=((isPure||isDC)&&!isHolyJob(jb)&&!isHtr&&!isBB&&!isV);
if(el('drgTitleWrap'))el('drgTitleWrap').style.display=isDC?'block':'none';
if(oe){oe.disabled=!canOff;if(!canOff)oe.value='';}
if(oh)oh.textContent=canOff?(oe&&oe.value?('已选官职：'+oe.value+'（开局直发对应官徽入行囊）'):'纯血人族与普通龙之子可选官职与官徽（与爵位双轨共存）'):'仅限纯血人族与普通龙之子（非圣职/非猎魔人）入帝国官僚序列';
if(jb==='圣·龙之子'){
te.value='圣龙裔尊位（凌驾世俗百爵）';te.disabled=true;
el('titleHint').textContent='圣·龙之子独享圣龙裔无上尊位 · 人龙双界宠儿，四栏资产可任意多选（庄园+商行+龙巢+独立商店）！';
}else if(isHolyJob(jb)){
te.value='圣裔尊位（凌驾世俗百爵）';te.disabled=true;
el('titleHint').textContent='圣职者自动享圣裔尊位 · 凌驾公爵百爵之上';
}else if(/男人马/.test(rv)){
te.value='风王备选领袖';te.disabled=true;
el('titleHint').textContent='罕世男人马自动固定尊位：苍风圣原下任领袖备选（执掌血脉繁衍大权）';
}else{
te.disabled=(allowedT.length<=1);
if(allowedT.indexOf(te.value)===-1)te.value=isV?'吸血鬼·新裔':'无';
el('titleHint').textContent=isPure?(isHtr?'猎魔人（原血猎）遭教廷与官方拉黑，不可受封帝国爵位':'纯血人族可择帝国爵位 · 圣职自动凌驾百爵'):(isV?'吸血鬼独立爵位（新裔～伯爵～绯月亲王）· 奴隶栏自动变血奴栏':(isTr?'同族叛徒（龙骑士/骑亚龙）：已禁选龙庭尊位，龙族声望锁定 -100':(allowedT.length>1?'非纯血仅开放本势力尊位（异域爵位已禁选）':'本族无世俗贵族爵位 · 可选化外领或商行舰船')));
}
if(isBB){
[eL,eB,eD].forEach(function(e){if(e){e.value='';e.disabled=true;}});
if(eS){
for(var kb=0;kb<eS.options.length;kb++){var vb=eS.options[kb].value;eS.options[kb].disabled=!!(vb&&!(estateMap[vb]&&estateMap[vb].isMonsterLair&&canLair));}
if(eS.selectedOptions&&eS.selectedOptions[0]&&eS.selectedOptions[0].disabled)eS.value='';
eS.disabled=!canLair;
}
syncEstStartUI();
var _ksBB=getSelEstKeys();
el('estateHint').textContent=_ksBB.length?('已选魔物专属魔巢：'+estateMap[_ksBB[0]].n+'（0皇室税·荒野魔窟）'):(canLair?'纯兽躯/元素不置人类商产 · 开放栏C【👹 荒野魔巢】大本营！':'纯兽躯/元素生物不支持人类庄园、商行与商店资产');
return;
}
if(eL){
eL.disabled=false;
for(var j=0;j<eL.options.length;j++){
var vL=eL.options[j].value,disL=false;
if(vL&&vL!=='freehold_outland'){
if(!(isPure||isDC)||isHtr)disL=true;
else if(vL==='holy_grant'&&!isHolyJob(jb))disL=true;
else if(vL==='holydk_fort'&&jb!=='圣·龙骑士')disL=true;
}
eL.options[j].disabled=disL;
}
if(eL.selectedOptions&&eL.selectedOptions[0]&&eL.selectedOptions[0].disabled)eL.value='';
var noLandT=(te.value==='无'||te.value==='荣誉骑士'||te.value.indexOf('无爵 · ')===0||te.value.indexOf('荣誉骑士 · ')===0);
if(isPure&&!isHolyJob(jb)&&noLandT&&eL.value&&eL.value!=='freehold_outland')eL.value='';
}
var isHardH=isHardHostileHuman(rv),isInfR=isInfernoRace(rv,''),isTDk=isTableDark(rv),isTDrg=(isTrueDragon(rv)&&!/堕落魔龙/.test(rv));
if(eB){
eB.disabled=false;
if(!eB._origTxt){eB._origTxt=[];for(var bi0=0;bi0<eB.options.length;bi0++)eB._origTxt.push(eB.options[bi0].text);}
for(var bi=0;bi<eB.options.length;bi++){
var vB=eB.options[bi].value,origB=eB._origTxt[bi]||eB.options[bi].text,disB=false,lblB=origB;
if(vB==='shop_mid'&&isHardH){disB=true;lblB='⚖️ 金穗微风商行（人族中环银溪渡｜本族见而诛之·已灰禁）';}
else if(vB==='guild_cross'&&isInfR){lblB='🔥 暗炉血契跨界商团（炼狱暗市/罗布尔暗线｜二阶商团）';}
else if(vB==='guild_cross'&&isHardH){lblB='🗝️ 锈钥匙灰帆商号（罗布尔地下黑市｜法外商号）';}
else if(vB==='shop_mid'&&isTDk){lblB='🦇 暗影星纱商行（夜宴王都暗影街｜本族自动落户）';}
else if(vB==='guild_cross'&&isTDk){lblB='🦇 永夜黑晶商团（夜宴王都暗渠｜本族自动落户）';}
else if((vB==='shop_mid'||vB==='guild_cross')&&isTDrg){lblB='🐉 熔金宝窟商行（极北龙脊王城外市｜本族自动落户）';}
else if((vB==='ship_sloop'||vB==='ship_brig')&&(isHardH||isTDk)){lblB=origB.replace('银锚湾','东海赤礁自由港·法外泊位');}
eB.options[bi].disabled=disB;eB.options[bi].text=lblB;
}
if(eB.selectedOptions&&eB.selectedOptions[0]&&eB.selectedOptions[0].disabled)eB.value='';
}
if(eD){
eD.disabled=false;
if(!eD._origTxt){eD._origTxt=[];for(var di0=0;di0<eD.options.length;di0++)eD._origTxt.push(eD.options[di0].text);}
for(var di=0;di<eD.options.length;di++){
var vD=eD.options[di].value,origD=eD._origTxt[di]||eD.options[di].text,disD=false,lblD=origD;
if(vD&&vD!=='retail_pawn'){
if(isHardH){disD=true;lblD=origD.replace('中环商道·1阶自有','人族中环商道·敌对族已灰禁');}
else if(isTDk){lblD=origD.replace('中环商道','夜宴王都暗影街(自动落户)');}
else if(isTDrg){lblD=origD.replace('中环商道','龙脊王城外市(自动落户)');}
}
eD.options[di].disabled=disD;eD.options[di].text=lblD;
}
if(eD.selectedOptions&&eD.selectedOptions[0]&&eD.selectedOptions[0].disabled)eD.value='';
}
if(eS){
var anySpec=false;
for(var k=0;k<eS.options.length;k++){
var vS=eS.options[k].value,disS=false;
if(vS){
if(estateMap[vS]&&estateMap[vS].isBloodCastle){if(!isV)disS=true;}
else if(estateMap[vS]&&estateMap[vS].isDragonLair){if(!canDrg)disS=true;}
else if(estateMap[vS]&&estateMap[vS].isMonsterLair){if(!canLair)disS=true;}
if(!disS)anySpec=true;
}
eS.options[k].disabled=disS;
}
if(eS.selectedOptions&&eS.selectedOptions[0]&&eS.selectedOptions[0].disabled)eS.value='';
eS.disabled=!anySpec;
}
syncEstStartUI();
var ks=getSelEstKeys();
if(ks.length){
var names=ks.map(function(x){return (adaptAssetForRace(estateMap[x],rv)||estateMap[x]).n;}).join(' ＋ ');
var hasSyn=((eL&&eL.value)||(eS&&eS.value))&&(eB&&eB.value&&/shop|guild/.test(eB.value));
var hasShopSup=(eD&&eD.value)&&(eB&&eB.value&&/shop|guild/.test(eB.value));
el('estateHint').textContent='已选 '+ks.length+' 项：'+names+(hasSyn?'（✦ 激活跨产联营+15%）':'')+(hasShopSup?'（🏪 商行直供门店45%低本！）':'');
}else{
el('estateHint').textContent=isDC?'龙之子全四栏开放：帝国庄园 / 商行港口 / 极北龙巢 / 独立门店可自由组合多选':(isInfR?'炽渊炼狱五族开放栏A化外领 + 栏B炼狱暗市商团/法外港船 + 栏D罗布尔典当行（人族中环铺位与帝国庄园已灰禁）':(canLair?'魔物/魔物裔开放栏C【👹 专属魔巢】+ 栏A化外领 + 栏B黑市商号/法外港船 + 栏D罗布尔典当行（人族中环铺位已灰禁）！':(isPure?(isHtr?'猎魔人灰禁帝国庄园 · 开放化外领 + 栏B商行港口 + 栏D独立商店':'纯血人族开放栏A庄园 + 栏B商行港口 + 栏D独立商店（栏C已灰禁）'):(canDrg?'纯血真龙开放栏C龙巢 + 栏A化外领 + 栏B商行港口 + 栏D独立商店':(isV?'绯红血族开放栏C暗夜血堡 + 栏A化外领 + 栏B商行港口 + 栏D独立商店':(isTDk?'永夜魔族/暗精灵开放栏A化外领 + 栏B/D自动落户夜宴王都暗影街与赤礁自由港':'开放栏A化外自治领 + 栏B商行/舰船/港口 + 栏D独立商店'))))));
}
}
_ccSetEstateKey=setEstateKey;_ccSyncTitleEstate=syncTitleEstate;
if(el('pOffice'))el('pOffice').onchange=syncHints;el('pTitle').onchange=function(){
var v=el('pTitle').value,rv=el('pRace').value.trim()||'纯血人族',isV=vampRe.test(rv),isHtrT=isHunterForm();
if(v==='圣裔尊位（凌驾世俗百爵）'&&!isHolyJob(el('pJob').value)){el('pTitle').value='无';msg('圣裔尊位仅由六大圣职者或圣·龙骑士自动获得',true);syncTitleEstate();return;}
if(humanTitles.indexOf(v)!==-1&&((!isPureHuman(rv)&&!isDragonChild(rv))||isHtrT)){el('pTitle').value=isV?'吸血鬼·新裔':'无';msg(isHtrT?'猎魔人遭教廷与官方拉黑，不可受封帝国世俗贵族爵位':'帝国世俗贵族爵位仅限纯血人族与龙之子拥有（非纯血可选血族爵位或本族势力尊位）',true);syncTitleEstate();return;}
if(vampTitles.indexOf(v)!==-1&&!isV){el('pTitle').value='无';msg('吸血鬼独立爵位仅限绯红血族拥有',true);syncTitleEstate();return;}
if(nonHumanTitles.indexOf(v)!==-1&&isPureHuman(rv)){el('pTitle').value='无';msg('非人势力尊位须对应异族/魔物血脉',true);syncTitleEstate();return;}
var _atChk=getAllowedTitles(rv,el('pJob').value,isHtrT,el('pMount')?el('pMount').value:'');
if(_atChk.indexOf(v)===-1){el('pTitle').value=isV?'吸血鬼·新裔':'无';msg('当前种族/职业不可跨势力选取该爵位/尊位，已自动重置',true);syncTitleEstate();return;}
if(v==='无'||v==='荣誉骑士'||v.indexOf('无爵 · ')===0||v.indexOf('荣誉骑士 · ')===0){if(el('pEstLand')&&el('pEstLand').value&&el('pEstLand').value!=='freehold_outland')el('pEstLand').value='';if(v==='荣誉骑士'||v.indexOf('荣誉骑士 · ')===0)msg('荣誉骑士（勋爵）无帝国封地，已清空栏A帝国庄园（化外领与栏B商行不受影响）');}
else if((v==='男爵'||v.indexOf('男爵 · ')===0)&&el('pEstLand')&&!el('pEstLand').value)el('pEstLand').value='baron_west';
else if((v==='子爵'||v.indexOf('子爵 · ')===0)&&el('pEstLand')&&!el('pEstLand').value)el('pEstLand').value='viscount_mid';
else if((v==='伯爵'||v==='侯爵'||v==='公爵')&&el('pEstLand')&&!el('pEstLand').value)el('pEstLand').value='count_inner';
syncTitleEstate();
};
if(el('pEstLand'))el('pEstLand').onchange=function(){
var v=el('pEstLand').value,rv=el('pRace').value.trim()||'纯血人族',isHtrL=isHunterForm();
if(v==='freehold_outland'){syncTitleEstate();msg('已选化外自由自治领：'+estateMap[v].n+'（0皇室税·全种族通用）');return;}
if(v&&((!isPureHuman(rv)&&!isDragonChild(rv))||isHtrL)){el('pEstLand').value='';msg(isHtrL?'猎魔人遭教廷与官方拉黑，不可受封帝国封地庄园（可选化外领或栏B商行）':'帝国封地庄园仅限纯血人族与龙之子，可选化外领或栏B商行',true);syncTitleEstate();return;}
if((v==='holy_grant'||v==='holydk_fort')&&!isHolyJob(el('pJob').value)){el('pEstLand').value='baron_west';msg('圣赐庄园与圣焰龙堡仅限圣职者受封，已改为男爵庄园',true);}
else if(v==='baron_west'&&(el('pTitle').value==='无'||el('pTitle').value==='荣誉骑士'))el('pTitle').value='男爵';
else if(v==='viscount_mid'&&(el('pTitle').value==='无'||el('pTitle').value==='荣誉骑士'))el('pTitle').value='子爵';
else if(v==='count_inner'&&(el('pTitle').value==='无'||el('pTitle').value==='荣誉骑士'))el('pTitle').value='伯爵';
syncTitleEstate();
if(v&&estateMap[v])msg('栏A已选：'+estateMap[v].n);
};
if(el('pEstBiz'))el('pEstBiz').onchange=function(){
var v=el('pEstBiz').value,rvB=el('pRace').value.trim()||'纯血人族';
if(v==='shop_mid'&&isHardHostileHuman(rvB)){el('pEstBiz').value='';syncTitleEstate();msg('当前种族为人族敌对/炼狱显性血脉，不可在帝国中环银溪渡开设商行（可选跨区暗市商团或法外港船）',true);return;}
syncTitleEstate();
if(v&&estateMap[v])msg('栏B已选：'+adaptAssetForRace(estateMap[v],rvB).n+(getSelEstKeys().length>1?'（已与其他资产组合，开局全部入账！）':''));
};
if(el('pEstSpec'))el('pEstSpec').onchange=function(){
var v=el('pEstSpec').value,rv=el('pRace').value.trim()||'纯血人族';
if(v&&estateMap[v]&&estateMap[v].isBloodCastle){
if(!vampRe.test(rv)){el('pEstSpec').value='';msg('暗夜血堡仅限绯红血族拥有',true);}
else{if(el('pTitle').value==='无'||el('pTitle').value==='吸血鬼·新裔')el('pTitle').value='吸血鬼男爵';msg('栏C已选暗夜血堡：'+estateMap[v].n);}
}else if(v&&estateMap[v]&&estateMap[v].isDragonLair){
if(!((isTrueDragon(rv)&&!isDragonTraitor(rv,el('pJob').value,el('pMount').value)&&!/堕落魔龙/.test(rv))||isDragonChild(rv))){el('pEstSpec').value='';msg('极北龙巢仅限纯血真龙或龙之子拥有',true);}
else msg('栏C已选极北龙巢：'+estateMap[v].n+'（支持宝窟魔晶双仓与龙眠修行！）');
}else if(v&&estateMap[v]&&estateMap[v].isMonsterLair){
if(!(monsterRe.test(rv)||demiMonsterRe.test(rv)||/堕落魔龙/.test(rv))){el('pEstSpec').value='';msg('魔巢大本营仅限魔物、魔物裔与荒野魔兽种族拥有',true);}
else{if(el('pTitle').value==='无')el('pTitle').value='巢穴头目';msg('栏C已选魔物专属魔巢：'+estateMap[v].n+'（0皇室税 · 开局按本族自动适配专属巢域！）');}
}
syncTitleEstate();
};
if(el('pEstShop'))el('pEstShop').onchange=function(){
var v=el('pEstShop').value,rvD=el('pRace').value.trim()||'纯血人族';
if(v&&v!=='retail_pawn'&&isHardHostileHuman(rvD)){el('pEstShop').value='';syncTitleEstate();msg('人族敌对种族/炼狱五族不可在帝国中环商道开店（仅开放罗布尔灰市【锈铃暗巷典当行】）',true);return;}
syncTitleEstate();
if(v&&estateMap[v])msg('栏D已选独立商店：'+adaptAssetForRace(estateMap[v],rvD).n+'（'+adaptAssetForRace(estateMap[v],rvD).loc+' · 1阶自有免周租！）');
};
if(el('pEstStart'))el('pEstStart').onchange=function(){var pk=getPrimaryEstKey();if(pk&&estateMap[pk])msg('多资产开场落脚点已设为：【'+estateMap[pk].n+'】');};
var _ccWriteArchEntry=null;
(function(){
var expB=el('archExpBtn'),impB=el('archImpBtn'),pan=el('archMigPanel'),ta=el('archMigTxt'),fInp=el('archFileInp'),mEl=el('archMigMsg');
if(!expB||!impB)return;
function aMsg(t,err){if(mEl){mEl.style.color=err?'#ff9a8b':'#9be0a8';mEl.textContent=t;}}
function snapForm(){
var ids=['pName','pLv','pRaceSel','pRace','pJob','pBranch','pTitle','pDrgTitle','pOffice','pEstLand','pEstBiz','pEstSpec','pEstShop','pEstStart','pMount','cdName','cdAge','cdLv','cdBlood','cdJob','cdLook','cdPers','cdPersNote','pCraft1','pCraft1Lv','pCraft2','pCraft2Lv','pWeapon','pWeapon2','pOffhand','pArmor','pBarding','pAcc1','pAcc2','pSkills','pFeats','pApt','pGold','pSilver','pRepH','pRepD','pRepM','pRepC','pRepI','pItems','pBio','pCustPlace','pCustTime','pCustPlot'];
var f={};ids.forEach(function(id){if(el(id))f[id]=el(id).value;});if(el('pAutoSend'))f.pAutoSend=!!el('pAutoSend').checked;if(el('pHardMode'))f.pHardMode=!!el('pHardMode').checked;
return f;
}
function applyForm(f){
if(!f||typeof f!=='object')return;
['pRaceSel','pRace','pJob','pLv','pTitle','pDrgTitle','pOffice','pMount','pEstLand','pEstBiz','pEstSpec','pEstShop','pEstStart'].forEach(function(id){if(el(id)&&f[id]!=null)el(id).value=f[id];});
syncHints();
['pName','pBranch','pCraft1','pCraft1Lv','pCraft2','pCraft2Lv','pWeapon','pWeapon2','pOffhand','pArmor','pBarding','pAcc1','pAcc2','pSkills','pFeats','pApt','pGold','pSilver','pRepH','pRepD','pRepM','pRepC','pRepI','pItems','pBio','pCustPlace','pCustTime','pCustPlot'].forEach(function(id){if(el(id)&&f[id]!=null)el(id).value=f[id];});
if(el('pJob')&&el('pJob').value==='猎魔人'&&el('pWeapon')&&el('pWeapon2')&&(!f.pWeapon2||f.pWeapon2==='无')&&el('pWeapon').value.indexOf('/')!==-1){var _spW=el('pWeapon').value.split(/\s*\/\s*/);if(_spW.length>=2){el('pWeapon').value=_spW[0].trim();el('pWeapon2').value=_spW.slice(1).join(' / ').trim();}}
if(el('pAutoSend')&&typeof f.pAutoSend==='boolean')el('pAutoSend').checked=f.pAutoSend;
if(typeof f.pHardMode==='boolean')_setHardModeOn(f.pHardMode,true);
if(typeof syncCrafts==='function')syncCrafts();
if(typeof syncAccUI==='function')syncAccUI();
syncHints();
}
async function findBook(){
var gp=getApi('getCurrentCharPrimaryLorebook'),gcw=getApi('getCharWorldbookNames'),gl=getApi('getLorebooks');
var b='';try{if(gp)b=(await gp())||'';}catch(e){}
if(!b&&gcw){try{var cw=await gcw('current');if(cw&&cw.primary)b=cw.primary;}catch(e){}}
if(!b){try{var tw=getTopW(),cx=tw.SillyTavern&&tw.SillyTavern.getContext&&tw.SillyTavern.getContext();if(cx&&cx.characters&&cx.characterId!=null){var ch=cx.characters[cx.characterId];if(ch&&ch.data&&ch.data.extensions&&ch.data.extensions.world)b=ch.data.extensions.world;}}catch(e){}}
if(!b&&gl){try{var bs=await gl();if(Array.isArray(bs))b=bs.find(function(x){return typeof x==='string'&&x.indexOf('红玫瑰与白荆棘')!==-1;})||'';}catch(e){}}
return b||'红玫瑰与白荆棘_世界书_V8.6.2完整版';
}
async function readArchEntry(){
var ge=getApi('getLorebookEntries');if(!ge)return null;
var bk=await findBook();
try{var ls=await ge(bk);if(Array.isArray(ls)){var f=ls.find(function(x){var nm=String((x&&(x.comment||x.name))||'');return nm==='[档案] 旅者初始设定'||nm.indexOf('旅者初始设定')!==-1||nm.indexOf('旅者初始档案')!==-1;});if(f)return {book:bk,entry:f};}}catch(e){}
return {book:bk,entry:null};
}
async function writeArchEntry(contentStr){
try{var tw0=getTopW();if(tw0&&tw0.__eldFateVault&&typeof tw0.__eldFateVault.writeWbArchive==='function'){return await tw0.__eldFateVault.writeWbArchive(contentStr);}}catch(e){}
var ge=getApi('getWorldbook')||getApi('getLorebookEntries'),uw=getApi('updateWorldbookWith'),se=getApi('setLorebookEntries'),ce=getApi('createWorldbookEntries')||getApi('createLorebookEntries'),re_wb=getApi('replaceWorldbook')||getApi('replaceLorebookEntries'),ul=getApi('updateLorebookEntriesWith');
if(!ge)return {ok:false,msg:'未检测到酒馆助手世界书 API'};
var res=await readArchEntry(),bk=res?res.book:(await findBook()),ex=res?res.entry:null;
var cmt='[档案] 旅者初始设定';
function patchE(x){var o=Object.assign({},x);o.content=contentStr;if('enabled' in o||!('disable' in o))o.enabled=true;if('disable' in o)o.disable=false;if(o.strategy&&typeof o.strategy==='object'){o.strategy=Object.assign({},o.strategy,{type:'constant',keys:[]});o.recursion=Object.assign({prevent_incoming:false,delay_until:null},o.recursion||{},{prevent_outgoing:true});}else{o.constant=true;o.type='constant';o.prevent_recursion=true;o.preventRecursion=true;if(o.recursion&&typeof o.recursion==='object')o.recursion=Object.assign({},o.recursion,{prevent_outgoing:true});}return o;}
try{
if(ex){
var merged=patchE(ex);
if(uw){try{await uw(bk,function(ents){return ents.map(function(x){return x.uid===ex.uid?patchE(x):x;});});return {ok:true,book:bk};}catch(e0){}}
if(se){try{await se(bk,[merged]);return {ok:true,book:bk};}catch(e1){}}
if(ul){try{await ul(bk,function(ents){return ents.map(function(x){return x.uid===ex.uid?patchE(x):x;});});return {ok:true,book:bk};}catch(e2){}}
if(re_wb){var ls=await ge(bk);if(Array.isArray(ls)){await re_wb(bk,ls.map(function(x){return x.uid===ex.uid?merged:x;}));return {ok:true,book:bk};}}
}else if(ce){await ce(bk,[{comment:cmt,name:cmt,keys:[],key:[],content:contentStr,enabled:true,disable:false,constant:true,type:'constant',prevent_recursion:true,preventRecursion:true,recursion:{prevent_incoming:false,prevent_outgoing:true,delay_until:null},position:'before_char',insertion_order:12,order:12}]);return {ok:true,book:bk};}
}catch(e){return {ok:false,msg:String(e)};}
return {ok:false,msg:'写入失败，请确认角色已绑定主世界书'};
}
_ccWriteArchEntry=writeArchEntry;
expB.onclick=async function(){
pan.style.display='block';aMsg('正在读取世界书「[档案] 旅者初始设定」与当前面板...');
var r=await readArchEntry(),ent=r&&r.entry;
var whSnap=null,chSnap=null,rmSnap=null,ptSnap=null;try{var tw=getTopW(),cx=tw.SillyTavern&&tw.SillyTavern.getContext&&tw.SillyTavern.getContext();var cid0=String((cx&&cx.chatId)||'def');whSnap=JSON.parse(_ccLsGet(tw,'eld_wh_v2_'+cid0)||'null');chSnap=JSON.parse(_ccLsGet(tw,'eld_chron_'+cid0)||'null');rmSnap=JSON.parse(_ccLsGet(tw,'eld_rumors_'+cid0)||'null');ptSnap=JSON.parse(_ccLsGet(tw,'eld_npc_portraits')||'null');}catch(e){}
var pack={eld_archive_v:3,exportedAt:new Date().toISOString().slice(0,16),comment:'[档案] 旅者初始设定',content:ent?String(ent.content||''):'',form:snapForm(),wh:whSnap,chron:chSnap,rumors:rmSnap,portraits:ptSnap};
var jsonStr=JSON.stringify(pack,null,2);
ta.value=jsonStr;
try{
var blob=new Blob([jsonStr],{type:'application/json;charset=utf-8'});
var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='旅者初始档案_'+(pack.form.pName||'艾尔德兰')+'.json';
document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},800);
aMsg('✅ 已下载 .json（同时已填入上方文本框，手机端若未弹出下载可点「📋 复制文本」备份！）');
}catch(e){aMsg('✅ 已生成档案 JSON 填入文本框，请点「📋 复制文本」备份！');}
};
impB.onclick=function(){pan.style.display=(pan.style.display==='none'?'block':'none');aMsg('请点击「📂 选文件」导入 .json，或直接粘贴档案文本后点「✅ 执行导入」。');};
if(el('archPickFile'))el('archPickFile').onclick=function(){if(fInp)fInp.click();};
if(fInp)fInp.onchange=function(){
var f=fInp.files&&fInp.files[0];if(!f)return;
var rd=new FileReader();rd.onload=function(){ta.value=String(rd.result||'');aMsg('已读取文件：'+f.name+'，请点「✅ 执行导入」写入世界书！');};rd.readAsText(f,'utf-8');
};
if(el('archCopyBtn'))el('archCopyBtn').onclick=function(){
if(!ta.value.trim()){aMsg('文本框为空，请先点击「📤 导出档案」',true);return;}
try{navigator.clipboard.writeText(ta.value);aMsg('✅ 已复制到剪贴板！换新版卡后直接粘贴导入即可。');}catch(e){ta.select();document.execCommand('copy');aMsg('✅ 已复制到剪贴板！');}
};
if(el('archDoImp'))el('archDoImp').onclick=async function(){
var raw=(ta.value||'').trim();if(!raw){aMsg('请先粘贴档案文本或选择 .json 文件',true);return;}
var pack=null;
try{pack=JSON.parse(raw);}catch(e){pack={eld_archive_v:1,content:raw};}
if(pack&&pack.entries&&typeof pack.entries==='object'){
var ks=Object.keys(pack.entries);if(ks.length)pack={eld_archive_v:1,content:String(pack.entries[ks[0]].content||'')};
}
var notes=[];
if(el('archChkWb')&&el('archChkWb').checked&&pack.content){
var wr=await writeArchEntry(pack.content);
notes.push(wr.ok?('已直写世界书【'+wr.book+'】'):('世界书写入失败：'+wr.msg));
}
if(el('archChkForm')&&el('archChkForm').checked&&pack.form){applyForm(pack.form);notes.push('已回填捏人表单');}
if(el('archChkWh')&&el('archChkWh').checked){
try{var tw=getTopW(),cx=tw.SillyTavern&&tw.SillyTavern.getContext&&tw.SillyTavern.getContext();var cid1=String((cx&&cx.chatId)||'def');if(pack.wh){_ccLsSet(tw,'eld_wh_v2_'+cid1,JSON.stringify(pack.wh));notes.push('已恢复双仓/委任');}if(Array.isArray(pack.chron)&&pack.chron.length){_ccLsSet(tw,'eld_chron_'+cid1,JSON.stringify(pack.chron));notes.push('已恢复编年史');}if(Array.isArray(pack.rumors)&&pack.rumors.length){_ccLsSet(tw,'eld_rumors_'+cid1,JSON.stringify(pack.rumors));notes.push('已恢复风闻录');}if(pack.portraits&&typeof pack.portraits==='object'){_ccLsSet(tw,'eld_npc_portraits',JSON.stringify(pack.portraits));if(typeof tw.__eldRefreshPortraits==='function')tw.__eldRefreshPortraits();notes.push('已恢复自定义立绘');}}catch(e){}
}
if(pack&&pack.latestPanel&&el('archCarryTxt')&&!el('archCarryTxt').value.trim()){el('archCarryTxt').value=String(pack.latestPanel).trim();notes.push('已带入旧档最新状态栏');}
if(pack&&pack.content){var _nmM=String(pack.content).match(/姓名\/称号[：:]\s*([^\n\r]+)/);_syncCustomCharName((_nmM&&_nmM[1])||'');}
aMsg(notes.length?('✅ 导入完成：'+notes.join(' ｜ ')+' ➔ 现在可直接点下方绿色「🚀 跳过捏人直接续玩」（绝不覆盖世界书）！'):'⚠️ 未检测到可写入的档案正文或表单字段',!notes.length);
};
function _parsePanelToInit(spTxt){
var r={"$meta":{"strictSet":true},"随身物品":[],"不动资产":[],"邻领":[],"伴侣":[],"队友":[],"仆从":[],"奴隶":[],"坐骑":[],"灵体":[],"亲眷":[],"在场人物":[],"任务":[],"所在地":"罗布尔 · 南门","升级所需":10,"生命":{"当前":100,"上限":100},"魔力":{"当前":15,"上限":15},"声望":{"人族":0,"龙族":0,"魔族":0,"商界":0,"炼狱":0},"状态":"健康","时间":"银辉纪元412年11月7日(周日) · 17:40 · 晴","种族":"纯血人族","爵位":"无","武器":"空手","副手":"无","防具":"无","马铠":"无","饰品":"无","技能":["【基础】全力挥击(3MP)"],"专长":[],"副职":[],"经验":0,"职业":"未认证","财富":{"金币":0,"银币":0},"等级":1};
var m=String(spTxt||'').match(/\[StatusPanel\]([\s\S]*?)\[\/StatusPanel\]/i);
var body=m?m[1]:String(spTxt||'');
body.split(/\r?\n/).forEach(function(ln){
var idx=ln.search(/[：:]/);if(idx===-1)return;
var k=ln.slice(0,idx).replace(/^[\s\-*•·>]+|[\s*]+$/g,'').trim(),v=ln.slice(idx+1).trim();
if(k==='等级'){var lm=v.match(/Lv\.?\s*(\d+)/i);if(lm)r.等级=parseInt(lm[1],10);var lp=v.split(/\s+[·•]\s+/).map(function(x){return x.trim();});if(lp.length<3)lp=v.split('·').map(function(x){return x.trim();});if(lp[1])r.种族=lp[1];if(lp.length>=3)r.职业=lp.slice(2).join('·');}
else if(k==='爵位'||k==='尊位'||k==='血爵'||k==='位格')r.爵位=v||'无';
else if(k==='生命'){var hm=v.match(/(-?\d+)\s*\/\s*(\d+)/);if(hm)r.生命={当前:parseInt(hm[1],10),上限:parseInt(hm[2],10)};}
else if(k==='魔力'){var mm=v.match(/(-?\d+)\s*\/\s*(\d+)/);if(mm)r.魔力={当前:parseInt(mm[1],10),上限:parseInt(mm[2],10)};}
else if(k==='经验'){var xm=v.match(/(\d+)\s*\/\s*(\d+)/);if(xm){r.经验=parseInt(xm[1],10);r.升级所需=parseInt(xm[2],10);}}
else if(k==='武器'){var _mw1=(v||'').match(/^(.+?)\s*[＋+]\s*((?:【[^】]+】)?[^＋+]*盾[^＋+]*)$/);if(_mw1){r.武器=_mw1[1].trim();r.副手=_mw1[2].trim();}else r.武器=v||'空手';}else if(k==='副手'||k==='盾牌')r.副手=v||'无';else if(k==='防具')r.防具=v||'无';else if(k==='马铠')r.马铠=v||'无';else if(k==='饰品')r.饰品=v||'无';
else if(k==='技能')r.技能=(!v||v==='无')?[]:v.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);
else if(k==='专长')r.专长=(!v||v==='无')?[]:v.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);
else if(k==='副职')r.副职=(!v||v==='无')?[]:v.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);
else if(k==='财富'){var gm=v.match(/(\d+)\s*金/),sm=v.match(/(\d+)\s*银/);r.财富={金币:gm?parseInt(gm[1],10):0,银币:sm?parseInt(sm[1],10):0};}
else if(k==='声望'){var rh=v.match(/人族\s*([+-]?\d+)/),rd=v.match(/龙族\s*([+-]?\d+)/),rm=v.match(/魔族\s*([+-]?\d+)/),rc=v.match(/商界\s*([+-]?\d+)/),ri=v.match(/炼狱\s*([+-]?\d+)/);r.声望={人族:rh?parseInt(rh[1],10):0,龙族:rd?parseInt(rd[1],10):0,魔族:rm?parseInt(rm[1],10):0,商界:rc?parseInt(rc[1],10):0,炼狱:ri?parseInt(ri[1],10):0};}
else if(k==='状态')r.状态=v||'健康';else if(k==='所在'||k==='所在地')r.所在地=v||r.所在地;else if(k==='时间')r.时间=v||r.时间;
else if(k==='行囊'||k==='随身物品')r.随身物品=(!v||v==='空'||v==='无')?[]:v.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);
else if(k==='不动资产')r.不动资产=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
else if(k==='邻领'||k==='周边邻领')r.邻领=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
else if(k==='伴侣')r.伴侣=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
else if(k==='队友'||k==='眷属')r.队友=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
else if(k==='仆从'||k==='血仆')r.仆从=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
else if(k==='奴隶'||k==='血奴')r.奴隶=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
else if(k==='坐骑')r.坐骑=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
else if(k==='灵体')r.灵体=(!v||v==='无'||v==='空')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
else if(k==='在场人物'||k==='在场')r.在场人物=(!v||v==='无'||v==='空')?[]:v.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);
else if(k==='任务')r.任务=(!v||v==='无'||v==='空')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
});
return r;
}
function _buildInitFromArchiveText(txt){
var s=String(txt||'');
function g(re,def){var m=s.match(re);return (m&&m[1])?m[1].trim():def;}
var lv=parseInt(g(/初始等级[：:]\s*Lv\.?\s*(\d+)/i,'1'),10)||1;
var hp=parseInt(g(/生命上限[：:]\s*(\d+)/,'100'),10)||100;
var mp=parseInt(g(/魔力上限[：:]\s*(\d+)/,'15'),10)||15;
var race=g(/种族血脉[：:]\s*([^\n\r]+)/,'纯血人族');
var job=g(/认证职业[：:]\s*([^｜|\n\r]+)/,'未认证');
var title=g(/爵位尊位[：:]\s*([^｜|\n\r]+)/,'无');
var weapon=g(/初始武器[：:]\s*([^｜|\n\r]+)/,'空手');
var offhand=g(/初始副手[：:]\s*([^｜|\n\r]+)/,'无');
var armor=g(/初始防具[：:]\s*([^｜|\n\r]+)/,'无');
var barding=g(/专属马铠[：:]\s*([^｜|\n\r]+)/,'无');
var acc=g(/初始饰品[：:]\s*([^｜|\n\r]+)/,'无');
var skStr=g(/初始技能[：:]\s*([^\n\r]+)/,'【基础】全力挥击(3MP)');
var ftStr=g(/先天资质与专长[：:]\s*([^\n\r]+)/,'无').replace(/无（[^）]*）/,'无');
var crStr=g(/工艺副职[^：:]*[：:]\s*([^｜|\n\r]+)/,'无');
var gold=parseInt(g(/初始财富[：:]\s*(\d+)\s*金/,'0'),10)||0;
var sil=parseInt(g(/初始财富[：:]\s*\d+\s*金\s*(\d+)\s*银/,'0'),10)||0;
var rH=parseInt(g(/人族\s*([+-]?\d+)/,'0'),10)||0;
var rD=parseInt(g(/龙族\s*([+-]?\d+)/,'0'),10)||0;
var rM=parseInt(g(/魔族\s*([+-]?\d+)/,'0'),10)||0;
var rC=parseInt(g(/商界\s*([+-]?\d+)/,'0'),10)||0; var rI=parseInt(g(/炼狱\s*([+-]?\d+)/,'0'),10)||0;
var _stStart=g(/降临起点[：:]\s*([^\n\r]+)/,'');
var place=g(/开局地点[：:]\s*([^｜|\n\r]+)/,'');
var timeStr=g(/开局时间[：:]\s*([^\n\r]+)/,'');
if(_stStart){var _stm=_stStart.match(/^(.+?)[（(](银辉纪元[^）)]+)[）)]$/);if(_stm){if(!place)place=_stm[1].trim();if(!timeStr)timeStr=_stm[2].trim();}else if(!place)place=_stStart;}
if(!place)place='罗布尔 · 南门';
if(!timeStr)timeStr='银辉纪元412年11月7日(周日) · 17:40 · 晴';
var itemsStr=g(/初始行囊[：:]\s*([^\n\r]+)/,'空');
var _xpMul=(function(jb0,rc0){var b=String(jb0||'').replace(/[（(][^）)]*[）)]/g,'').trim(),dbl=/辉金霜焰|雷炎熔穹|极夜冰雷/.test(rc0),ab=/深渊魔龙|堕落魔龙/.test(rc0);if(/曜角太古真魔|曜角真魔/.test(rc0+' '+b))return 18;if(isInfernoRace(rc0,b))return 20;if(b==='圣·龙骑士'||(b==='圣·龙之子'&&(dbl||ab)))return 40;if(/^圣·/.test(b)||ab)return 30;if(dbl)return 25;if(b==='龙骑士'||b==='龙之子')return 20;return 10;})(job,race);
var req=Math.max(10,lv*lv*_xpMul);
var spO='['+'StatusPanel]',spC='['+'/StatusPanel]';
var panel=[spO,'等级：Lv.'+lv+' · '+race+' · '+job,'爵位：'+title,'生命：'+hp+' / '+hp,'魔力：'+mp+' / '+mp,'经验：0 / '+req,'武器：'+weapon+(offhand&&offhand!=='无'?(' ＋ '+offhand):''),'防具：'+armor,'马铠：'+barding,'饰品：'+acc,'技能：'+skStr,'专长：'+ftStr,'副职：'+crStr,'财富：'+gold+'金 '+sil+'银','声望：人族 '+rH+'｜龙族 '+rD+'｜魔族 '+rM+'｜商界 '+rC+'｜炼狱 '+rI,'状态：健康','所在：'+place,'时间：'+timeStr,'行囊：'+itemsStr,'不动资产：无','邻领：无','伴侣：无','队友：无','仆从：无','奴隶：无','坐骑：无','灵体：无','在场人物：无','任务：无',spC].join('\n');
return {panel:panel,initObj:_parsePanelToInit(panel),place:place,time:timeStr};
}
if(el('archResumeBtn'))el('archResumeBtn').onclick=async function(){
var rBtn=el('archResumeBtn');rBtn.disabled=true;
try{
var rawTa=(ta&&ta.value||'').trim(),carryTxt=(el('archCarryTxt')?el('archCarryTxt').value:'').trim();
var archContent='';
if(rawTa){
var pk=null;try{pk=JSON.parse(rawTa);}catch(e){pk={eld_archive_v:1,content:rawTa};}
if(pk&&pk.entries&&typeof pk.entries==='object'){var ks0=Object.keys(pk.entries);if(ks0.length)pk={eld_archive_v:1,content:String(pk.entries[ks0[0]].content||'')};}
if(pk&&pk.content){archContent=String(pk.content);await writeArchEntry(archContent);}
if(pk&&pk.latestPanel&&!carryTxt)carryTxt=String(pk.latestPanel).trim();
if(pk&&pk.wh){try{var tw0=getTopW(),cx0=tw0.SillyTavern&&tw0.SillyTavern.getContext&&tw0.SillyTavern.getContext();var cid0=String((cx0&&cx0.chatId)||'def');_ccLsSet(tw0,'eld_wh_v2_'+cid0,JSON.stringify(pk.wh));if(Array.isArray(pk.chron)&&pk.chron.length)_ccLsSet(tw0,'eld_chron_'+cid0,JSON.stringify(pk.chron));if(pk.portraits&&typeof pk.portraits==='object')_ccLsSet(tw0,'eld_npc_portraits',JSON.stringify(pk.portraits));}catch(e){}}
}
if(!archContent){
var rd=await readArchEntry();
if(rd&&rd.entry&&rd.entry.content)archContent=String(rd.entry.content);
}
if(!archContent&&!carryTxt){aMsg('⚠️ 未检测到已导入的旧档！请先选文件/粘贴档案 JSON，或确认世界书已有「[档案] 旅者初始设定」。',true);rBtn.disabled=false;return;}
var nmMatch=archContent.match(/姓名\/称号[：:]\s*([^\n\r]+)/);
_syncCustomCharName((nmMatch&&nmMatch[1])||'');
var spM=carryTxt.match(/\[StatusPanel\][\s\S]*?\[\/StatusPanel\]/i);
var panelStr='',initObj=null,noteExtra='';
if(spM){
panelStr=spM[0].indexOf('\\n')!==-1?spM[0].replace(/\\r\\n/g,'\n').replace(/\\n/g,'\n').replace(/\\t/g,'\t').replace(/\\"/g,'"'):spM[0];
initObj=_parsePanelToInit(panelStr);
noteExtra=carryTxt.replace(spM[0],'').trim();
}else{
var built=_buildInitFromArchiveText(archContent);
panelStr=built.panel;initObj=built.initObj;
noteExtra=carryTxt;
}
var ivO='<'+'Initvar>',ivC='<'+'/Initvar>';
var headTxt='✦ **【跨版旧档续玩 · 已保留世界书「[档案] 旅者初始设定」且未做任何覆盖】**\n\n时光在星盘微光中无缝衔接，你带着既有记忆、羁绊与行囊重返艾尔德兰大陆。'+(noteExtra?('\n\n> **前情承接**：'+noteExtra):'\n\n*（请直接输入你的下一步行动或承接上一话剧情，叙事者将严格遵照世界书中的旅者档案与下方状态栏继续展开。）*');
var resumeMsg=headTxt+'\n\n'+panelStr+'\n\n'+ivO+'\n'+JSON.stringify(initObj,null,2)+'\n'+ivC;
try{var mvu=typeof Mvu!=='undefined'?Mvu:(window.parent&&window.parent.Mvu);if(mvu&&typeof mvu.replaceMvuData==='function')await mvu.replaceMvuData({stat_data:initObj},{type:'message',message_id:0});}catch(e){}
var sc=getApi('setChatMessages');
if(sc){
var topWin=getTopW();
try{if(window.parent&&window.parent!==window)window.parent.postMessage({type:'eld_rescan'},'*');if(window.top&&window.top!==window&&window.top!==window.parent)window.top.postMessage({type:'eld_rescan'},'*');if(topWin&&typeof topWin.setTimeout==='function'&&typeof topWin.__eldCoreScan==='function')[220,750,1600].forEach(function(ms){topWin.setTimeout(topWin.__eldCoreScan,ms);});}catch(e){}
await sc([{message_id:0,message:resumeMsg}],{refresh:'affected'});
return;
}
aMsg('⚠️ 未检测到酒馆助手 setChatMessages 接口，无法自动替换 0 号楼。',true);rBtn.disabled=false;
}catch(err){aMsg('⚠️ 续玩启动失败：'+(err&&err.message?err.message:err),true);rBtn.disabled=false;}
};
})();

['pLv','pGold','pSilver','pRepH','pRepD','pRepM','pRepC','pRepI','pWeapon','pArmor','pItems','pBio'].forEach(function(id){if(el(id))el(id).oninput=function(){syncHints();if(id==='pLv')syncMilestoneSkills(false);};});
if(el('pFeats'))el('pFeats').oninput=updateFeatCountHint;
if(el('pApt'))el('pApt').addEventListener('change',updateFeatCountHint);
if(el('skAutoBtn'))el('skAutoBtn').onclick=function(){syncMilestoneSkills(true);msg('已按当前等级/职业/分支/血脉重置全套里程碑技能！');};
if(el('pBranch'))el('pBranch').onchange=function(){syncBranch();syncMilestoneSkills(false);};
el('pRace').oninput=syncHints;
el('pMount').onchange=function(){
var mv=el('pMount').value,job=el('pJob').value,rv=el('pRace').value.trim();var _cdb2=el('customDrgBox');if(_cdb2)_cdb2.classList.toggle('show',mv==='custom_dragon');
if(isDragonTraitor(rv,job,mv)){el('pRepD').value=-100;msg('同族叛徒警告：纯血真龙骑乘劣血亚龙，龙族声望强制降至 -100（已禁选龙庭尊位）！',true);}
else if(mv&&isHorseKey(mv)){msg('已选配鞍战马（入/坐骑栏 · 配齐马铠与独立战鞍，不影响龙族声望）');}
else if(mv&&job!=='龙骑士'&&job!=='圣·龙骑士'&&(parseInt(el('pRepD').value,10)||0)>-40){el('pRepD').value=-45;msg(isTrueDrgMountKey(mv)?(mv==='custom_dragon'?'已开启【自捏契约真龙龙娘】（入/伴侣栏）：请在下方定制姓名/血脉/外貌性格，龙族声望同步为 -45':'已选契约真龙伴侣·艾丝特尔（入/伴侣栏）：保守龙庭视真龙缔约为禁忌，龙族声望同步为 -45'):'已选亚龙坐骑（见习驯龙手）：龙族唾弃沦为坐骑的龙，龙族声望同步为 -45');}
syncHints();
};
function isHunterForm(){return isWitcherRole(el('pRace')?el('pRace').value:'',el('pJob')?el('pJob').value:'');}
function stripHunterForm(){var itEl=el('pItems');if(itEl){var a=itEl.value.split(/[,，、]/).map(function(s){return s.trim();}).filter(function(s){return s&&!/猎魔人|猎魔徽|血猎|狩魔人|绯月狩王|见习夜哨/.test(s);});itEl.value=a.join(', ');}if(el('pWeapon')&&/猎血秘银|银弹手铳|银链缚蝠|猎魔钢剑|猎魔银剑|猎魔双剑|湖女/.test(el('pWeapon').value))el('pWeapon').value='空手';if(el('pWeapon2'))el('pWeapon2').value='无';if(el('pOffhand')&&/法印|五印|狼派徽|猫派徽|狮鹫徽|熊派徽|猎魔徽记|法焦/.test(el('pOffhand').value))el('pOffhand').value='无';}
el('pJob').onchange=function(){setTimeout(syncRaceSynHint,0);
var job=el('pJob').value;
if(isHolyJob(job)&&isHunterForm()){stripHunterForm();msg('圣职者圣血与猎魔人青草银血试炼硬互斥，已自动清除猎魔徽章与法印武装',true);}
else if(job!=='猎魔人'&&((el('pWeapon')&&/猎魔钢剑|猎魔银剑|猎魔双剑|湖女/.test(el('pWeapon').value))||(el('pWeapon2')&&el('pWeapon2').value&&el('pWeapon2').value!=='无')||(el('pOffhand')&&/法印|五印|狼派徽|猫派徽|狮鹫徽|熊派徽|猎魔徽记|法焦/.test(el('pOffhand').value)))){stripHunterForm();}
if(job==='猎魔人'){
if(isWitcherBanRace(el('pRace').value)){el('pRace').value='纯血人族';el('pRaceSel').value='纯血人族';syncRaceToken('纯血人族');syncRaceSkill('纯血人族');}
if(el('pRaceSel').value==='人族·圣职者')el('pRaceSel').value='纯血人族';
var _w1cur=el('pWeapon')?el('pWeapon').value.trim():'';
if(!_w1cur||_w1cur==='空手'){el('pWeapon').value='【精铸】猎魔钢剑';}
else if(_w1cur.indexOf('/')!==-1){var _wsp=_w1cur.split(/\s*\/\s*/);el('pWeapon').value=_wsp[0].trim()||'【精铸】猎魔钢剑';if(el('pWeapon2')&&(!el('pWeapon2').value.trim()||el('pWeapon2').value.trim()==='无'))el('pWeapon2').value=_wsp.slice(1).join(' / ').trim()||'【精铸】猎魔银剑';}
if(el('pWeapon2')&&(!el('pWeapon2').value.trim()||el('pWeapon2').value.trim()==='无'||el('pWeapon2').value.trim()==='空手'))el('pWeapon2').value='【精铸】猎魔银剑';
if(el('pOffhand')&&(!el('pOffhand').value.trim()||el('pOffhand').value.trim()==='无'))el('pOffhand').value='【精铸】狼派五印徽记（五印共振）';
if((parseInt(el('pRepM').value,10)||0)>-25)el('pRepM').value=-40;
msg('已选【猎魔人】（2倍经验 · 主武器钢剑＋第二武器槽银剑0回合自由切换不占副手 · 副手装备五印徽记耗⚡活力施放五法印）');
}
if(job==='圣·龙骑士'){
if(!isPureHuman(el('pRace').value)||isPuppeteer(el('pRace').value)){el('pRace').value='纯血人族';el('pRaceSel').value='人族·圣职者';syncRaceToken('纯血人族');syncRaceSkill('纯血人族');}
else el('pRaceSel').value='人族·圣职者';
if(!el('pMount').value)el('pMount').value='estelle';
if((parseInt(el('pRepH').value,10)||0)<35)el('pRepH').value=35;
if((parseInt(el('pRepD').value,10)||0)>-80)el('pRepD').value=-85;
if((parseInt(el('pRepM').value,10)||0)>-30)el('pRepM').value=-30;
msg('已选至高上位【圣·龙骑士】（4倍经验），默认配发契约真龙伴侣（可在下方切换【自捏契约真龙龙娘】）；龙族声望 -85');
}else if(isHolyJob(job)&&job!=='圣·龙之子'&&(!isPureHuman(el('pRace').value)||isPuppeteer(el('pRace').value))){el('pRace').value='纯血人族';el('pRaceSel').value='人族·圣职者';if((parseInt(el('pRepH').value,10)||0)<20)el('pRepH').value=20;if((parseInt(el('pRepM').value,10)||0)>-20)el('pRepM').value=-20;syncRaceToken('纯血人族');syncRaceSkill('纯血人族');syncMilestoneSkills(false);msg('圣职者仅限纯血人族觉醒，已同步种族为纯血人族');}
else if(isHolyJob(job)&&el('pRaceSel').value==='纯血人族')el('pRaceSel').value='人族·圣职者';
else if(!isHolyJob(job)&&el('pRaceSel').value==='人族·圣职者')el('pRaceSel').value='纯血人族';
if(job==='龙骑士'){var _isCenJ=/人马/.test(el('pRace').value);if(!el('pMount').value)el('pMount').value=_isCenJ?'estelle':'wyvern';if(isTrueDragon(el('pRace').value)){el('pRepD').value=-100;msg('同族叛徒警告：纯血真龙转职龙骑士并驾驭亚龙，龙族声望强制降至 -100（已禁选龙庭尊位）！',true);}else if(_isCenJ){if((parseInt(el('pRepD').value,10)||0)>-65)el('pRepD').value=-70;msg('已选【龙骑士】（2倍经验），人马族禁骑亚龙，已配发契约真龙伴侣·艾丝特尔（入/伴侣栏）；龙族声望同步为 -70');}else{if((parseInt(el('pRepD').value,10)||0)>-65)el('pRepD').value=-70;msg('已选【龙骑士】（2倍经验），配发双足飞龙[亚龙]·霜翼；龙族声望同步为 -70');}}
syncHints();
syncMilestoneSkills(false);
};
el('pRace').onblur=function(){var rv=el('pRace').value.trim()||'纯血人族';if(rv!=='永夜魔王')wasDemonLord=false;if((!isPureHuman(rv)||isPuppeteer(rv))&&!isDragonChild(rv)&&isHolyJob(el('pJob').value)){el('pJob').value=el('pJob').value.replace(/^圣·/,'');msg('非纯血人族（或傀儡术士）无法担任圣职者/圣·龙骑士，已转为对应常规职业',true);}if(isWitcherBanRace(rv)&&(el('pJob').value==='猎魔人'||/猎魔钢剑|猎魔银剑|猎魔双剑|湖女/.test(el('pWeapon').value)||(el('pOffhand')&&/法印|五印|猎魔徽记|法焦/.test(el('pOffhand').value)))){if(el('pJob').value==='猎魔人')el('pJob').value=vampRe.test(rv)?'刺客':'未认证';stripHunterForm();msg('魔族/血族/魔物/龙裔/炼狱/造物/傀儡术士无法承受猎魔人青草银血试炼，已自动切职并卸下猎魔武装',true);}syncRaceToken(rv);syncRaceSkill(rv);syncHints();syncMilestoneSkills(false);};
el('pRaceSel').onchange=function(){setTimeout(syncRaceSynHint,0);
var v=el('pRaceSel').value;
var curLv=Math.max(1,Math.min(100,parseInt(el('pLv').value,10)||1));
if(wasDemonLord&&v!=='永夜魔王'){curLv=1;el('pLv').value=1;el('pJob').value='未认证';el('pWeapon').value='空手';el('pArmor').value='无';el('pSkills').value='【基础】全力挥击(3MP)';el('pGold').value=0;el('pSilver').value=0;el('pItems').value=el('pItems').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(function(s){return s&&s!=='黑曜魔宫通行徽记';}).join(', ');}
if(wasBeastBody&&!beastBodyRe.test(v)){if(/【(?:幼爪|钢爪|魔爪|古爪|太古龙爪)】|利爪$|龙爪$/.test(el('pWeapon').value))el('pWeapon').value='空手';if(/【(?:幼鳞|坚鳞|魔鳞|古鳞|太古龙鳞)】|坚甲$|龙鳞$/.test(el('pArmor').value))el('pArmor').value='无';if(el('pJob').value==='亚龙血脉')el('pJob').value='未认证';if(/【(?:龙技|龙息)】|炼狱红莲龙息|绝对零度冰息|紫电雷狱咆哮|晨曦霜焰天坠|灭世熔雷天罚|极夜永冻雷域/.test(el('pSkills').value))el('pSkills').value=jobInnate[el('pJob').value]||'【基础】全力挥击(3MP)';}
if(wasVamp&&!vampRe.test(v)){el('pItems').value=el('pItems').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(function(s){return s&&s!=='黑蕾丝遮阳伞';}).join(', ');}
if(wasObsidian&&!isObsidianRace(v)){if(el('pJob').value==='曜角太古真魔')el('pJob').value='未认证';el('pSkills').value=el('pSkills').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(function(s){return s&&s.indexOf('【魔皇技】')!==0&&!/太古曜角灭世炎|赤曜焚冠天倾破/.test(s);}).join(', ')||'【基础】全力挥击(3MP)';}
wasDemonLord=(v==='永夜魔王');wasBeastBody=beastBodyRe.test(v);wasVamp=vampRe.test(v);wasObsidian=isObsidianRace(v);
if(!v){el('pRace').value='';el('pRace').focus();syncHints();return;}
if(v==='人族·圣职者'){if(isHunterForm())stripHunterForm();el('pRace').value='纯血人族';if(!isHolyJob(el('pJob').value))el('pJob').value='圣·祭司';el('pRepH').value=curLv>=15?45:20;el('pRepD').value=el('pJob').value==='圣·龙骑士'?-85:(el('pMount').value?-45:0);el('pRepM').value=curLv>=15?-45:-20;syncRaceToken('纯血人族');syncRaceSkill('纯血人族');syncHints();syncMilestoneSkills(false);msg('已选纯血人族·圣职者');return;}
el('pRace').value=v;
var _wBanNotice=false;
if((!isPureHuman(v)||isPuppeteer(v))&&!isDragonChild(v)&&isHolyJob(el('pJob').value)){el('pJob').value=el('pJob').value.replace(/^圣·/,'');msg('非纯血人族（或傀儡术士）无法担任圣职者/圣·龙骑士，已转为对应常规职业',true);}
if(isWitcherBanRace(v)&&(el('pJob').value==='猎魔人'||/猎魔钢剑|猎魔银剑|猎魔双剑|湖女/.test(el('pWeapon').value)||(el('pOffhand')&&/法印|五印|猎魔徽记|法焦/.test(el('pOffhand').value)))){if(el('pJob').value==='猎魔人')el('pJob').value=vampRe.test(v)?'刺客':'未认证';stripHunterForm();_wBanNotice=true;}
if(v==='永夜魔王'){if(curLv<40){curLv=50;el('pLv').value=50;}el('pJob').value='咒术师';el('pWeapon').value='【史诗】深渊王权魔杖';el('pArmor').value='【史诗】魔王暗影礼装';el('pSkills').value='【咒术】暗影侵蚀(12MP), 【魔法】深渊陨星(45MP·群), 【奥义】魔王霸权领域(85MP·群)';el('pGold').value=500;el('pSilver').value=0;}
else if(monsterRe.test(v)){if(el('pSkills').value==='【基础】全力挥击(3MP)')el('pSkills').value='【通用】暗影潜行(6MP), 【基础】全力挥击(3MP)';}
else if(el('pSkills').value.indexOf('【通用】暗影潜行(6MP), 【基础】全力挥击(3MP)')===0)el('pSkills').value=jobInnate[el('pJob').value]||'【基础】全力挥击(3MP)';
syncRaceSkill(v);
if(isObsidianInfernal(v,'')){el('pJob').value='曜角太古真魔';}
var rep=getRaceAdjustedRep(curLv,v,0,0,0,el('pJob').value,el('pMount').value);
if(isInfernoRace(v,'')){rep.rh=-70;rep.rm=Math.max(rep.rm,30);rep.ri=isObsidianInfernal(v,'')?35:20;}else{rep.ri=0;}
el('pRepH').value=rep.rh;el('pRepD').value=rep.rd;el('pRepM').value=rep.rm;if(el('pRepC')&&typeof rep.rc==='number')el('pRepC').value=rep.rc;if(el('pRepI'))el('pRepI').value=rep.ri||0;syncRaceToken(v);
var rSk=getRaceInnate(v);
if(v==='永夜魔王'){var dp=el('pItems').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(Boolean);if(dp.indexOf('黑曜魔宫通行徽记')===-1){dp.unshift('黑曜魔宫通行徽记');el('pItems').value=dp.join(', ');}msg('已选永夜魔王（深渊霸主开局）');}
else if(merfolkRe.test(v)){var cp=el('pItems').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(Boolean);if(cp.indexOf('海渊潮汐珍珠')===-1){cp.unshift('海渊潮汐珍珠');el('pItems').value=cp.join(', ');}msg('已选人鱼族（海渊至宝开局，附赠【海渊潮汐珍珠】）');}
else if(vampRe.test(v)){if(vampTitles.indexOf(el('pTitle').value)===-1)el('pTitle').value='吸血鬼·新裔';var vp=el('pItems').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(Boolean);if(vp.indexOf('黑蕾丝遮阳伞')===-1)vp.unshift('黑蕾丝遮阳伞');el('pItems').value=vp.join(', ');msg('已选绯红血族：启用吸血鬼独立爵位与血奴栏，附赠【黑蕾丝遮阳伞】与天生技：'+rSk);}
else if(isDragonChild(v)){if(el('pJob').value!=='龙之子'&&el('pJob').value!=='圣·龙之子')el('pJob').value='龙之子';var _dcH0=(el('pJob').value==='圣·龙之子');el('pSkills').value=_dcH0?'【圣技】圣焰龙锋斩(10MP), 【龙技】圣鳞撕裂爪(12MP)':'【战技】龙血破锋斩(8MP), 【龙技】逆鳞撕裂爪(10MP)';msg('已选双源龙之子：独立无分支、全兵器免跨职、贴肤龙鳞甲叠穿人甲！');}
else if(isWyvRace(v)){var _cs2=wyvClawScale(curLv,v);el('pJob').value='亚龙血脉';el('pWeapon').value=_cs2.w;el('pArmor').value=_cs2.a;el('pSkills').value=wyvBloodSkills(curLv,v).join(', ');msg('已选劣血亚龙：灰禁人类武器/人甲/六职，自动启用五阶原生龙爪与龙鳞（Lv.30+可试炼觉醒真龙）！');}
else if(beastBodyRe.test(v)){var bt=curLv>=30?'【史诗】':(curLv>=15?'【魔导】':(curLv>=5?'【精铸】':'【凡铁】'));el('pWeapon').value=bt+v.replace(/\[.*?\]/g,'')+'利爪';el('pArmor').value=bt+v.replace(/\[.*?\]/g,'')+'坚甲';msg('已选纯兽躯/元素生物：自动映射原生躯体品阶武装与天生技：'+rSk);}
else{var _it=el('pItems').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(function(s){return s&&s!=='海渊潮汐珍珠'&&s!=='黑曜魔宫通行徽记';});el('pItems').value=_it.join(', ');if(_wBanNotice)msg('已选'+v+'：该族无法担任猎魔人，已自动切职并卸下猎魔双剑与五印徽记',true);else if(rSk)msg('已选'+v+'，附加伴生技：'+rSk);}
syncHints();
syncMilestoneSkills(false);
};
el('routeBox').onclick=function(e){
var c=e.target.closest('.rcard');if(!c||c.classList.contains('disabled'))return;
var all=el('routeBox').querySelectorAll('.rcard');for(var i=0;i<all.length;i++)all[i].classList.remove('active');
var prevR=route;c.classList.add('active');route=c.getAttribute('data-r');
el('autoSendRow').style.display=(route==='racial'||route==='custom')?'flex':'none';
if(el('autoSendTxt'))el('autoSendTxt').textContent=(route==='custom')?'降临后自动发送指令，让叙事者立刻承接自定义设定开启第一幕':'降临后自动发送指令，让叙事者立即随机描写本族开场';
if(el('customStartBox'))el('customStartBox').style.display=(route==='custom')?'block':'none';
if(route==='mermaid')msg('海底开场：人鱼族触发海渊至宝线，陆地种族触发临海沙滩定情线');
else if(route==='estate'){
var ksR=getSelEstKeys(),rvR=el('pRace').value.trim()||'纯血人族',jbR=el('pJob').value;
var isDC_r=isDragonChild(rvR),isTD_r=(isTrueDragon(rvR)&&!isDragonTraitor(rvR,jbR,el('pMount').value)&&!/堕落魔龙/.test(rvR));
if(!ksR.length){
if(isDC_r){setEstateKey(jbR==='圣·龙之子'?'holy_grant':'drg_cliff',false);}
else if(isTD_r){setEstateKey('drg_cliff',false);}
else if(vampRe.test(rvR)){setEstateKey('blood_manor',false);if(el('pTitle').value==='无'||el('pTitle').value==='吸血鬼·新裔')el('pTitle').value='吸血鬼男爵';}
else if(isInfernoRace(rvR,'')){setEstateKey('guild_cross',false);}
else if(monsterRe.test(rvR)||demiMonsterRe.test(rvR)||/堕落魔龙/.test(rvR)){setEstateKey('monster_lair',false);if(el('pTitle').value==='无')el('pTitle').value='巢穴头目';}
else if(!isPureHuman(rvR)){setEstateKey('shop_mid',false);}
else if(isWitcherRole(rvR,jbR)){setEstateKey('freehold_outland',false);}
else{var dk=(jbR==='圣·龙骑士'?'holydk_fort':(isHolyJob(jbR)?'holy_grant':'baron_west'));setEstateKey(dk,false);if(!isHolyJob(jbR)&&(el('pTitle').value==='无'||el('pTitle').value==='荣誉骑士'))el('pTitle').value=(dk==='count_inner'?'伯爵':(dk==='viscount_mid'?'子爵':'男爵'));}
syncTitleEstate();
}
syncHints();
var pkR=getPrimaryEstKey(),allR=getSelEstKeys(),curEs=pkR?(adaptAssetForRace(estateMap[pkR],rvR)||estateMap[pkR]):null;
if(curEs){
var extraTip=allR.length>1?('（共持 '+allR.length+' 项资产，其余资产亦全部入账）'):'';
msg('资产开场：从【'+curEs.n+'】启程'+extraTip);
}
}
else if(route==='prison')msg('铁棘重刑狱开场：直面女狱长卡珊德拉侯爵，可翻案/保释/越狱');
else if(route==='venizia'){msg('镜海开场：直抵极东跨洋西幻水城【镜海白城·维涅齐亚】，白昼商都×入夜假面暗流全开放！');}
else if(route==='desert'){msg('荒漠跑商开场：自【沙棘驿·驼铃镇】随女领队雅斯敏启程，直通绯砂绿洲、星月古井、红岩狮垒、琥珀盐泉与枯骨沙峡！');}
else if(route==='inferno'){msg('🔥 炽渊炼狱开场：直抵红黑里世界【灰烬熔炉大城】，可体验炭渊赤泉、千炉铁坊、赤血斗技场、无尽血契暗市与赤狱女王赫卡蒂娅的血契棋局！');}
else if(route==='voyage'){if(el('pEstBiz')&&!el('pEstBiz').value&&!beastBodyRe.test(el('pRace').value)){setEstateKey('ship_sloop',false);syncHints();}msg('航海开场：自【银锚湾 · 帝国远洋海务总署】扬帆起航（已配入门级星帆快船，魔族/魔物将从赤礁自由港出航）');}
else if(route==='bloodslave'){if(el('pEstLand')&&el('pEstLand').value&&el('pEstLand').value!=='freehold_outland')el('pEstLand').value='';if(el('pEstSpec'))el('pEstSpec').value='';syncEstStartUI();if(el('pJob').value==='猎魔人'||isHunterForm()){if(el('pJob').value==='猎魔人')el('pJob').value='刺客';stripHunterForm();syncHints();msg('血奴开局提示：青草银血猎魔人免疫血奴感染且互斥，已转为刺客并卸下猎魔武装；在苍月孤堡醒来，烙有保鲜【苍月留香印】！');}else if(isHolyJob(el('pJob').value)){el('pJob').value=el('pJob').value.replace(/^圣·/,'');syncHints();msg('血奴开局提示：圣血不容转为血奴，已转为常规职业并清空旧封地；在苍月孤堡醒来，烙有保鲜【苍月留香印】！');}else if(vampRe.test(el('pRace').value)&&!/血奴/.test(el('pRace').value)){syncHints();msg('苍月孤堡同族契约线：身为血族被女伯爵蕾蒂西亚以血契留驻孤堡（血族禁吸同类血，开场已自动切换同族侍从/契约文案）！');}else{syncHints();msg('血奴开局：在苍月孤堡醒来，成为白发红瞳女伯爵【蕾蒂西亚】百年来唯一的专属血奴（烙有保鲜【苍月留香印】）！');}}
else if(route==='vamplord'){
var _wasHtrVL=(el('pJob').value==='猎魔人'||isHunterForm());
if(_wasHtrVL)stripHunterForm();
if(!vampRe.test(el('pRace').value)){el('pRaceSel').value='绯红血族';el('pRace').value='绯红血族';}
if((parseInt(el('pLv').value,10)||1)<10)el('pLv').value=12;
if(el('pJob').value==='未认证'||isHolyJob(el('pJob').value)||el('pJob').value==='猎魔人'||_wasHtrVL)el('pJob').value='刺客';
setEstateKey('blood_manor',false);
syncHints();
if(el('pBranch')&&!el('pBranch').disabled&&!el('pBranch').value)el('pBranch').value='决斗剑舞';
el('pTitle').value='吸血鬼男爵';
if(el('pWeapon').value==='空手')el('pWeapon').value='【精铸】绯月银纹细剑';
if(!el('pArmor').value||el('pArmor').value==='无'||el('pArmor').value==='粗布短衫'||/猎魔/.test(el('pArmor').value))el('pArmor').value='【精铸】猩红丝绒夜行礼装（防晒）';
if(/全力挥击|回旋剑舞/.test(el('pSkills').value))el('pSkills').value='【战技】淬毒突刺(10MP), 【战技】绯影华尔兹(14MP), 【咒术】猩红血爪(8MP), 【咒术】猩红血契汲取(22MP), 【通用】暗影潜行(6MP)';
if((parseInt(el('pGold').value,10)||0)<20)el('pGold').value=35;
if((parseInt(el('pRepM').value,10)||0)<=0){el('pRepH').value=-20;el('pRepM').value=30;}
if(!el('pItems').value.trim()||_wasHtrVL)el('pItems').value='黑蕾丝遮阳伞, 百年绯红蔷薇血酒×2, 封血琉璃瓶, 中级生命药水';
syncHints();
msg('血族领主开局：获绯雾暗夜庄园＋贴身血族女仆长瑟琳娜＋2名血仆下属＋1名专属血奴＋暗夜夜兽！');
}else if(route==='custom'){
msg('完全自定义开局：下方全部数值/职业/装备照常自由设定，上方填写你想降临的地点、时间与前身即可！');
}else if(route==='racial'){if(prevR==='racial'){racialHumanIdx=(racialHumanIdx+1)%6;racialDemiIdx=(racialDemiIdx+1)%2;}updateRacialPreview();msg('本族秘境：已匹配原生领地（再次点击本卡片可切换同族随机城镇）');}
};
var presets={
rookie:{lv:1,job:'未认证',w:'空手',a:'无',sk:'【基础】全力挥击(3MP)',g:0,s:0,rh:0,rd:0,rm:0,it:'',mt:'',tt:'无',es:''},
baron:{lv:8,job:'战士',w:'【精铸】白狮纹章长剑',o:'【精铸】白狮精钢鸢盾',a:'【精铸】男爵精钢轻甲',sk:'【战技】裂甲重斩(8MP), 【战技】旋风横扫(16MP·群), 【武器】破甲重劈(12MP)',g:18,s:0,rh:35,rd:0,rm:0,it:'中级生命药水, 止血绷带, 帝国男爵地契印章',forceRace:'纯血人族',forceSel:'纯血人族',mt:'',tt:'男爵',es:'baron_west'},
merc:{lv:5,job:'战士',w:'【精铸】冷锻长剑',o:'【凡铁】边防铁鸢盾',a:'【精铸】精钢半身甲',sk:'【战技】裂甲重斩(8MP), 【战技】旋风横扫(16MP·群), 【武器】寒霜剑气(10MP), 【防具】铁壁架势(10MP)',g:1,s:80,rh:25,rd:0,rm:0,it:'【协会·E级青铜牌】, 低级生命药水, 止血绷带',mt:''},
mage:{lv:15,job:'法师',w:'【魔导】星辉秘银杖',a:'【魔导】星辉法袍',sk:'【魔法】元素火球(12MP), 【魔法】冰霜禁锢(24MP), 【武器】星辉增幅(20MP), 【防具】魔力偏折护盾(16MP)',g:12,s:40,rh:40,rd:-10,rm:-10,it:'【协会·C级白银牌】, 中级生命药水, 中级魔力药水, 完整魔晶',mt:''},
holy10:{lv:10,job:'圣·战士',w:'【魔导】白蔷薇圣裁剑',o:'【精铸】白狮圣殿鸢盾',a:'【精铸】圣殿白银轻甲',sk:'【圣技】圣光裂天斩(12MP·群), 【圣技】英灵圣盾壁垒(24MP), 【武器】圣光突刺(16MP)',g:55,s:0,rh:45,rd:-10,rm:-45,it:'中级生命药水, 低级魔力药水, 审判庭密令',forceRace:'纯血人族',forceSel:'人族·圣职者',mt:'',tt:'圣裔尊位（凌驾世俗百爵）',es:'holy_grant'},
dk:{lv:12,job:'龙骑士',w:'【魔导】龙炎骑枪',a:'【精铸】龙骑轻鳞战甲',sk:'【战技】龙锋破阵突(12MP), 【魔法】龙炎疾风破(22MP·群), 【武器】龙炎斩击(16MP), 【防具】龙鳞壁垒(16MP)',g:8,s:0,rh:35,rd:-70,rm:-15,it:'中级生命药水, 低级魔力药水, 完整魔晶',mt:'wyvern'},
holydk:{lv:15,job:'圣·龙骑士',acc1:'【魔导】星辉秘银戒（镶:红宝石）',acc2:'【精铸】白百合银链（镶:月长石）',w:'【魔导】晨曦圣焰骑枪',a:'【魔导】白荆棘圣龙鳞甲',sk:'【圣技】圣焰龙锋破阵(16MP), 【圣技】金焰龙息疾风斩(26MP·群), 【武器】圣焰破阵突(18MP), 【防具】龙鳞壁垒(16MP)',g:120,s:0,rh:55,rd:-85,rm:-50,it:'中级生命药水, 中级魔力药水, 审判庭密令, 完整魔晶',forceRace:'纯血人族',forceSel:'人族·圣职者',mt:'estelle',tt:'圣裔尊位（凌驾世俗百爵）',es:'holydk_fort'},
monster8:{lv:8,job:'刺客',w:'【精铸】影钢双匕',a:'【精铸】暗影灰鼠斗篷',sk:'【战技】淬毒突刺(10MP), 【通用】暗影潜行(6MP), 【通用】疾步闪避(6MP)',g:2,s:50,rh:-55,rd:-10,rm:-10,it:'低级生命药水, 高纯度魔晶结晶',isMonsterPreset:true,mt:''},
trader:{lv:6,job:'游侠',w:'【精铸】商旅防身短弓',a:'【精铸】防风旅商皮甲',sk:'【战技】疾风连射(8MP), 【战技】鹰眼狙击(16MP), 【通用】疾步闪避(6MP)',g:25,s:0,rh:15,rd:5,rm:5,rc:15,it:'金秤行商牌, 烈火陈年麦酒×2, 月光锦刺绣手帕×2, 低级生命药水, 止血绷带',mt:'',tt:'无',es:''},
desert_trader:{lv:6,job:'游侠',w:'【精铸】丝路防身短弓',a:'【精铸】轻纱防沙行商皮甲（炎抗）',sk:'【战技】疾风连射(8MP), 【战技】鹰眼狙击(16MP), 【通用】疾步闪避(6MP)',g:35,s:0,rh:10,rd:5,rm:0,rc:25,it:'鎏金驼铃商盟行商牌, 防沙琉璃护目镜, 冰镇沙棘酸甜露×3, 幻术防沙水袋, 蔚蓝港海产精铁商货×1箱, 低级生命药水, 止血绷带',mt:'',tt:'无',es:''},
inferno_lord:{lv:10,forceRace:'曜角太古真魔',forceSel:'曜角太古真魔',job:'曜角太古真魔',w:'【魔导】黑曜赤焰魔刃（破甲）',a:'【魔导】焦铜黑曜战袍（炎抗）',sk:'【魔皇技】黑曜裂渊爪(10MP), 【魔皇技】赤焰魔尾扫(10MP), 【魔皇技】赤曜焚甲斩(16MP)',g:30,s:0,rh:-70,rd:0,rm:35,rc:10,ri:35,it:'赤曜魂币袋(30赤币), 凝霜赤菌酿×2, 焦骨炙肉干×3, 黑曜契约印戒, 中级生命药水, 止血绷带',mt:'',tt:'无',es:''},
guild:{lv:12,job:'战士',w:'【精铸】鎏金护身细剑',a:'【精铸】商盟秘银轻甲',sk:'【战技】裂甲重斩(8MP), 【战技】旋风横扫(16MP·群), 【通用】魔力感知(4MP)',g:60,s:0,rh:25,rd:10,rm:10,rc:35,it:'金秤行商牌, 中级生命药水, 银霜白狐绒披肩',mt:'',tt:'无',es:'shop_mid'},
outlaw:{lv:10,job:'刺客',w:'【精铸】黑鸦影钢双匕',a:'【精铸】暗影潜行斗篷',sk:'【战技】淬毒突刺(10MP), 【战技】断筋背刺(24MP), 【通用】暗影潜行(6MP), 【防具】影幕隐匿(10MP)',g:15,s:0,rh:-35,rd:0,rm:10,rc:-15,it:'灰帆暗牌, 伪造路引, 魔导烟雾弹, 炼金爆裂弹, 低级生命药水',mt:'',tt:'无',es:''},
vamp:{lv:8,job:'刺客',w:'【精铸】绯月蔷薇细剑（锋锐）',a:'【精铸】防晒哥特蕾丝披风（疾步迅影）',sk:'【战技】淬毒突刺(10MP), 【咒术】猩红血爪(8MP), 【咒术】猩红血契汲取(22MP), 【武器】破甲重锋斩(14MP), 【防具】迅影步法(10MP), 【通用】暗影潜行(6MP)',g:12,s:0,rh:-25,rd:5,rm:25,it:'黑蕾丝遮阳伞, 百年绯红蔷薇血酒, 夜雾防晒香膏, 低级生命药水',forceRace:'绯红血族',forceSel:'绯红血族',mt:'',tt:'吸血鬼·新裔',es:''},
hunter:{lv:10,job:'猎魔人',branch:'狼学派',w:'【精铸】猎魔钢剑',w2:'【精铸】猎魔银剑',o:'【精铸】狼派五印徽记（五印共振）',a:'【精铸】夜鸦猎魔皮甲（疾步迅影）',sk:'【战技】回旋剑舞(8MP), 【战技】狼牙剑印斩(14MP), 【通用】暗影潜行(6MP)',g:14,s:0,rh:10,rd:0,rm:-45,it:'【猎魔人·银狼猎魔徽】, 燕子魔药×2, 雷霆魔药, 褐枭魔药, 白蜂蜜魔药, 高等猎魔剑油, 炼金秘银散弹×2, 炽昼圣焰闪光弹, 中级生命药水',forceRace:'纯血人族',forceSel:'纯血人族',isHunterPreset:true,mt:'',tt:'无',es:''},
nightmare:{lv:6,job:'咒术师',w:'【精铸】凝梦紫晶球',a:'【精铸】暗影梦纱',sk:'【咒术】暗影侵蚀(12MP), 【咒术】噬梦影刺(8MP), 【咒术】噩梦缠身(16MP), 【通用】暗影潜行(6MP)',g:5,s:0,rh:-50,rd:-10,rm:15,it:'完整魔晶, 凝梦紫晶砂, 低级魔力药水',forceRace:'梦魇',forceSel:'梦魇',mt:'',tt:'无',es:''},
captain:{lv:8,job:'游侠',w:'【精铸】银锚魔导猎铳',a:'【精铸】防风海员长风衣',sk:'【战技】疾风连射(8MP), 【战技】鹰眼狙击(16MP), 【通用】疾步闪避(6MP)',g:20,s:0,rh:20,rd:0,rm:0,it:'远洋特许状, 黄铜星象六分仪, 水下呼吸魔药×2, 中级生命药水',mt:'',tt:'无',es:'ship_sloop'},
bloodslave:{lv:5,job:'刺客',w:'【精铸】苍月银短刃',a:'【精铸】苍月丝绒侍从礼装（防晒）',sk:'【战技】淬毒突刺(10MP), 【咒术】猩红血爪(8MP), 【通用】暗影潜行(6MP)',g:3,s:0,rh:-15,rd:0,rm:20,it:'苍月古堡银匙, 黑蕾丝遮阳伞, 夜雾防晒香膏, 封血琉璃瓶, 低级生命药水',forceRace:'吸血鬼·低阶血奴（原：纯血人族）',forceSel:'绯红血族',mt:'',tt:'吸血鬼·低阶血奴',es:''},
dragonchild:{lv:12,job:'圣·龙之子',w:'【精铸】霜焰龙纹长枪（烈焰）',a:'【精铸】白银圣纹轻战甲',sk:'【圣技】圣焰龙锋斩(10MP), 【龙技】圣鳞撕裂爪(12MP), 【圣技】圣龙真影吐息(20MP·群), 【龙技】圣翼瞬掠突(16MP), 【武器】烈焰附魔斩(14MP)',g:60,s:0,rh:45,rd:25,rm:-15,it:'审判庭密令, 龙族王庭通行令, 中级生命药水, 中级魔力药水, 火山炙烤龙兽肉干×3',forceRace:'辉金霜焰·龙之子[半龙人]',forceSel:'辉金霜焰·龙之子[半龙人]',mt:'',tt:'圣龙裔尊位（凌驾世俗百爵）',es:'holy_grant',acc1:'【精铸】白百合银链（镶:蓝宝石）'},
legend:{lv:40,job:'刺客',w:'【史诗】永夜叹息双刃',a:'【史诗】暗影夜行衣',sk:'【战技】淬毒突刺(10MP), 【战技】断筋背刺(24MP), 【奥义】永夜绝杀(65MP), 【战技】影袭连斩(22MP), 【防具】影幕隐匿(10MP)',g:120,s:0,rh:65,rd:-45,rm:-20,it:'中级生命药水, 魔导烟雾弹, 暗影隐匿药水',mt:''}
};
el('presetBox').onclick=function(e){
var b=e.target.closest('.pbtn');if(!b)return;
var pk=b.getAttribute('data-p'),p=presets[pk];if(!p)return;
var curRace=el('pRace').value.trim()||'纯血人族';
if(p.forceRace){curRace=p.forceRace;el('pRace').value=curRace;if(p.forceSel)el('pRaceSel').value=p.forceSel;}
else if(isSpiritRace(curRace)){curRace='纯血人族';el('pRace').value=curRace;el('pRaceSel').value=curRace;}
else if(p.isMonsterPreset&&!monsterRe.test(curRace)&&!demiMonsterRe.test(curRace)){curRace='史莱姆';el('pRace').value='史莱姆';el('pRaceSel').value='史莱姆';}
wasDemonLord=(curRace==='永夜魔王');wasBeastBody=beastBodyRe.test(curRace);wasVamp=vampRe.test(curRace);wasObsidian=isObsidianRace(curRace);
var keepHoly=!p.isMonsterPreset&&!p.isHunterPreset&&p.job!=='龙骑士'&&p.job!=='圣·龙骑士'&&p.job!=='曜角太古真魔'&&p.job!=='龙之子'&&p.job!=='圣·龙之子'&&isPureHuman(curRace)&&!isPuppeteer(curRace)&&(isHolyJob(el('pJob').value)||el('pRaceSel').value==='人族·圣职者');
var targetJob=isWyvRace(curRace)?'亚龙血脉':(isObsidianRace(curRace)?'曜角太古真魔':(isDragonChild(curRace)?((el('pJob').value==='圣·龙之子'||isHolyJob(p.job))?'圣·龙之子':'龙之子'):((beastBodyRe.test(curRace)&&p.job==='龙骑士')?'未认证':((isWitcherBanRace(curRace)&&p.job==='猎魔人')?(vampRe.test(curRace)?'刺客':'未认证'):((keepHoly&&p.job!=='未认证'&&!isHolyJob(p.job))?('圣·'+p.job):p.job)))));
if(!isHolyJob(targetJob)&&el('pRaceSel').value==='人族·圣职者')el('pRaceSel').value='纯血人族';
var targetMt=(p.mt&&(targetJob==='龙骑士'||targetJob==='圣·龙骑士'))?((/人马/.test(curRace)&&!isTrueDrgMountKey(p.mt))?'estelle':p.mt):'';
var rep=getRaceAdjustedRep(p.lv,curRace,p.rh,p.rd,p.rm,targetJob,targetMt),sk=p.sk;
if(isHolyJob(targetJob)&&!isHolyJob(p.job)&&jobInnate[p.job]&&jobInnate[targetJob])sk=sk.replace(jobInnate[p.job],jobInnate[targetJob]);
var it=p.it;
if(pk==='rookie'&&monsterRe.test(curRace))sk='【通用】暗影潜行(6MP), 【基础】全力挥击(3MP)';
else if(pk==='rookie'&&merfolkRe.test(curRace))it='海渊潮汐珍珠';
else if(pk==='legend')it=it+', '+getRaceToken(curRace);
el('pLv').value=p.lv;el('pJob').value=targetJob;el('pWeapon').value=p.w;if(el('pWeapon2'))el('pWeapon2').value=(targetJob==='猎魔人')?(p.w2||'【精铸】猎魔银剑'):'无';if(el('pOffhand'))el('pOffhand').value=p.o||'无';el('pArmor').value=p.a;el('pSkills').value=sk;syncRaceSkill(curRace);
el('pTitle').value=(targetJob==='圣·龙之子'?'圣龙裔尊位（凌驾世俗百爵）':isHolyJob(targetJob)?'圣裔尊位（凌驾世俗百爵）':(p.tt||(vampRe.test(curRace)?'吸血鬼·新裔':'无')));setEstateKey(p.es!==undefined?p.es:'',true);if(el('pAcc1'))el('pAcc1').value=p.acc1||'无';if(el('pAcc2'))el('pAcc2').value=p.acc2||'无';syncAccUI();setTimeout(syncRaceSynHint,20);
el('pMount').value=targetMt;if(el('pOffice'))el('pOffice').value='';if(el('pBranch')){el('pBranch').value='';lastBrKey='';}el('pGold').value=p.g;el('pSilver').value=p.s;el('pRepH').value=rep.rh;el('pRepD').value=rep.rd;el('pRepM').value=rep.rm;if(p.race&&el('pRace')){el('pRace').value=p.race;}if(el('pRepC'))el('pRepC').value=(typeof p.rc==='number'?p.rc:(p.es&&/shop|guild|ship|port/.test(p.es)?25:0));if(el('pRepI'))el('pRepI').value=(typeof p.ri==='number'?p.ri:(typeof rep.ri==='number'?rep.ri:(isInfernoRace(curRace,'')?20:0)));el('pItems').value=it;
syncHints();if(p.branch&&el('pBranch')&&!el('pBranch').disabled){el('pBranch').value=p.branch;syncBranch();}syncMilestoneSkills((isObsidianRace(curRace)&&pk!=='inferno_lord')||isDragonChild(curRace)&&pk!=='dragonchild');var finalJob=el('pJob').value,finalMt=el('pMount')?el('pMount').value:'';msg('已套用预设：Lv.'+p.lv+' '+curRace+' · '+finalJob+(el('pBranch')&&el('pBranch').value?'（'+el('pBranch').value+'）':'')+(finalMt&&mountMap[finalMt]?'（'+mountMap[finalMt].n+'｜龙族声望'+el('pRepD').value+'）':''));
};
el('skillChips').onclick=function(e){
var ch=e.target.closest('.skchip');if(!ch||ch.classList.contains('disabled'))return;
var addSk=ch.getAttribute('data-sk');if(!addSk)return;
var arr=el('pSkills').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(Boolean);
if(arr.indexOf(addSk)===-1){arr.push(addSk);el('pSkills').value=arr.join(', ');msg('已追加技能：'+addSk);}else msg('技能栏中已包含：'+addSk,true);
};function makePlate(t,s,l,d,r){var o='<div class="eld-open-plate" style="width:100%;max-width:340px;margin:0 auto 18px;font-family:Georgia,\'Songti SC\',serif;">';return o+'<div style="border:1px solid #6b5836;background:#14110b;padding:15px 18px;"><div style="text-align:center;font-size:10px;letter-spacing:6px;color:#8a7a55;">艾 尔 德 兰</div><div style="height:1px;background:linear-gradient(90deg,transparent,#6b5836,transparent);margin:9px 0;"></div><div style="text-align:center;font-size:20px;color:#e3d6ae;letter-spacing:4px;">'+t+'</div><div style="text-align:center;font-size:9px;color:#7d6e4d;letter-spacing:3px;margin-top:6px;">'+s+'</div><div style="height:1px;background:linear-gradient(90deg,transparent,#3d3421,transparent);margin:11px 0 9px;"></div><div style="display:flex;justify-content:space-between;font-size:10px;color:#7d6e4d;"><span>'+l+'</span><span>'+d+'</span><span>'+r+'</span></div></div><'+'/div>';}
function buildOpening(r,cfg){
var race=cfg.race||'纯血人族',isMonster=monsterRe.test(race),isDemiMonster=demiMonsterRe.test(race),isDragon=/龙/.test(race)&&!/亚龙|飞龙|地行龙|龙之子|半龙人/.test(race),isDC=isDragonChild(race),isDemon=isTableDark(race)||isInfernoRace(race,cfg.job),isMerfolk=merfolkRe.test(race),isNonHuman=!isPureHuman(race),bj=cfg.baseJob||cfg.job,isHoly=isHolyJob(bj),isDK=(bj==='龙骑士'||bj==='圣·龙骑士'),isHDK=(bj==='圣·龙骑士'),hasCraft=cfg.crafts.length>0,hasMt=!!cfg.mountName,hasAlly=!!(cfg.partnerName||(cfg.partnerName||cfg.allyName)),isPlH=isWitcherRole(race,bj,(cfg.items||[]).join(' ')+' '+(cfg.bio||'')+' '+(cfg.offhand||''));
var def=(cfg.lv===1&&cfg.job==='未认证'&&cfg.weapon==='空手'&&cfg.gold===0&&cfg.silver===0&&!hasCraft&&!hasMt&&!hasAlly),uncertArmed=(cfg.job==='未认证'&&cfg.weapon!=='空手');
var gParts=[];if(cfg.weapon&&cfg.weapon!=='空手')gParts.push(cfg.weapon);if(cfg.offhand&&cfg.offhand!=='无')gParts.push(cfg.offhand);if(cfg.armor&&cfg.armor!=='无'&&cfg.armor!=='粗布短衫')gParts.push(cfg.armor);
var _dpNm=cfg.partnerShort||'艾丝特尔',_dpLook=cfg.customDragon?cfg.customDragon.look:'白金长发、泛着淡淡冰蓝外圈熔金竖瞳',_dpBlood=cfg.customDragon?cfg.customDragon.blood:'辉金霜焰龙裔[真龙]';
var allyLine=hasAlly?('身侧半步处，与你心意相通、已入伴侣誓约的真龙少女'+_dpNm+'（'+_dpLook+'）正收敛龙征安静同行，敏锐的龙瞳时不时留意着四周动静。'):'';
var gearLine=(gParts.length?('随身的'+gParts.join('与')+'触手微凉。'):'')+(hasCraft?('左胸衣襟上吸附的【'+cfg.craftBadge+'】透着温润微光。'):'')+allyLine+(hasMt?((/亚龙|飞龙|地行龙/.test(cfg.mountName||'')?'契约亚龙坐骑【':'战马坐骑【')+cfg.mountName+'】已整备妥当候在近处外围，一声短哨便能唤至身侧。'):'');
if(r==='robul'){
if(isMonster)return{place:'罗布尔 · 南门外密林边缘',time:'银辉纪元412年11月7日(周日) · 17:40',text:makePlate('罗 布 尔','三 域 交 界','17:40','银辉纪元412年11月7日(周日)','镇外暗影')+'\n\n十一月的冷风贴着枯草掠过缓冲荒原，夕阳正沉进罗布尔歪斜的灰瓦屋顶后。你伏在南门官道旁的灌木排水沟阴影里，将破旧麻布兜帽压到眉骨，遮住属于【'+race+'】的非人轮廓。\n\n百步外，城门火把啪地燃起。一辆铁笼木车刚轧进烂泥坑，独眼奴隶主克劳德甩着倒刺铁鞭，将满车戴着精铁颈环的亚人与战兽人赶进“铁枷”奴隶场；石拱门内飘出黑炉街熔炉的煤烟与断矛酒馆的烤肉麦酒香。唯独铁匠铺后巷那条潮湿排水沟尽头，一道裹着旧灰斗篷的瘦削身影正朝暗处打了个手势——那是通往地下黑市“锈钥匙”的暗门，整个镇子唯一不问你出身与通缉令的地方。\n\n'+(gearLine?gearLine+'\n\n':'')+'夜雾正从荒原深处漫上来。你是打算摸进后巷试探黑市门路，还是退回密林趁夜狩猎积蓄力量？'};
var g=def?'懒洋洋伸出满是老茧的手讨要两枚银币入城税，可扫过你单薄朴素的衣衫与空空两手，啧了一声嫌恶地摆手：“穷鬼滚进去，别挡后头商队的道！”':(uncertArmed?'盯着你用破布缠着的'+cfg.weapon+'，又扫了眼你空荡荡的胸口，提矛敲了敲石砖：“没协会铁牌别在镇里亮家伙，不然按匪类直接扒皮扣货。”':'目光掠过你身上的行装'+(hasCraft?'与左胸前闪亮的【'+cfg.craftBadge+'】':'')+(hasAlly?'，再扫过你身侧气度不凡的真龙少女'+_dpNm+'':'')+(hasMt?'，再望向镇外高坡低嘶盘旋的【'+cfg.mountName+'】':'')+'，原本斜靠门框的身子立刻站直，识趣地侧身让开了通道。');
var rn=isNonHuman?('你不动声色地拢了拢衣领，压低几分属于【'+race+'】的异族特征。在鱼龙混杂的三不管边境镇，少一分扎眼便少一分麻烦。\n\n'):'';
var foot=def?'你摸了摸空瘪的衣袋——想在这儿合法佩把【凡铁】短剑，都得先去协会大厅的星盘办妥职业登记。':(uncertArmed?'你按了按腰间裹紧的'+cfg.weapon+'——趁卫兵还没换岗，先去冒险者协会登记职业铁牌才算稳妥。':(gearLine?gearLine:'极北方天际线上，凛冬圣脊雪山的冷白峰影正隐没入暮色。'));
return{place:'罗布尔 · 南门',time:'银辉纪元412年11月7日(周日) · 17:40',text:makePlate('罗 布 尔','三 域 交 界','17:40','银辉纪元412年11月7日(周日)','南门')+'\n\n十一月的冷风裹着泥腥气掠过缓冲荒原，夕阳正沉进罗布尔歪斜的灰瓦屋顶后。\n\n南门石拱洞口堵得水泄不通。一辆满载兽人俘虏的铁笼木车刚轧进烂泥坑，车轮一歪，铁链哗啦撞在铁栅上。笼子最外侧，一名脖颈锁着精铁颈环的黑发猫裔少女抓紧栏杆稳住身形，左金右碧的猫瞳隔着人潮冷冷扫了你一眼，又被独眼奴隶主克劳德甩出的空鞭逼回阴影。\n\n“让开让开，别挡商队的道！”门口披着生锈锁子甲的卫兵敲着长矛驱赶人群，视线顺势落在你身上，'+g+'\n\n跨进门洞，镇子的烟火气迎面撞来：西边黑炉街的矮人熔炉正喷出成串火星，隔壁断矛酒馆的木门被人一脚踹开，灌得满脸通红的佣兵大嗓门嚷着西境白桦农庄又闹哥布林了；街对面，冒险者协会檐下的黄铜油灯在风里轻轻摇晃。\n\n'+rn+foot+'\n\n夜色正在往下压。罗布尔从不问你的来历，只问你今晚打算先去摸哪一张牌。'};
}
if(r==='snow'){
var isSelfTraitor=isDragon&&(isDK||hasMt);
if(isDC&&!/深渊魔龙/.test(race))return{place:'雪线哨站 · 堡内暖廊',time:'银辉纪元412年11月3日(周三) · 18:15',text:makePlate('雪 线 哨 站','极 北 龙 庭 归 乡 门 户','18:15','银辉纪元412年11月3日(周三)','堡内暖廊')+'\n\n暴风雪在极北冻原上呼啸翻卷，当你带着稀世【'+race+'】的双源龙息踏上黑曜石阶，哨站塔楼的暗雷黑龙卫兵先是一愣，旋即认出那股纯正母系真龙血脉，立刻笑着拉开了黑铁拱门。\n\n暖烘烘的地热气息扑面而来。白龙少女米娅抱着热腾腾的雪原莓果糕小跑过来塞进你怀里，守卫统领卡琳娜扛着暗雷巨斧大步迎出，一边无奈扶额嗔怪你家那位闭关都能凝出个人形小祖宗的龙母，一边已经大手一挥让伙房按三倍份量架上炙烤龙兽排：“外头冷，小家伙快进暖廊烤火吃肉——回头去了龙脊王城谁敢拿你血脉嚼舌根，报老娘名字！”\n\n'+(gearLine?gearLine+'\n\n':'')+'暖廊壁炉烧得正旺，三倍份量的烤肉香气正漫满大厅。'};
if(isDragon&&!isSelfTraitor&&!/堕落魔龙/.test(race)){
var estWarn=hasAlly?('她瞥见随你同行入堡的契约真龙少女'+_dpNm+'（'+_dpBlood+'），挑了挑眉把声音压低几分：“哟，连纯血真龙姑娘都拐回来当伴侣了？进龙脊王城后少往艾拉丝那群礼仪官眼皮底下晃悠，有事报老娘名字。”'):'她爽朗拍了拍你的肩膀，把一皮囊滚烫的矮人烈麦酒塞进你怀里：“外头暴风雪刚起，回来得正好！赶紧进暖廊烤烤火——托比的雪橇队半小时后就启程回【霜花暖穹】和【龙脊王城】，你是顺道搭车，还是借地热升流自己振翼飞回【炽泉栖谷】泡个熔泉大汤？”';
return{place:'雪线哨站 · 堡内暖廊',time:'银辉纪元412年11月3日(周三) · 18:15',text:makePlate('雪 线 哨 站','极 北 龙 庭 归 乡 门 户','18:15','银辉纪元412年11月3日(周三)','堡内暖廊')+'\n\n暴风雪在极北冻原上呼啸翻卷，可当你带着纯血【'+race+'】同源龙息踏上黑曜石阶，哨站百米厚的黑铁拱门立刻轰然敞开，塔楼上的暗雷黑龙卫兵纷纷捶胸致意放行。\n\n暖烘烘的火山地热气息迎面扑来，瞬间融化了肩头积雪。院内，白龙少年托比正忙着给雪橇补给车卸下寒霜晶石，银发白龙少女米娅一眼瞧见你归来，顿时弯起冰蓝大眼睛抱着一盒雪原莓果糕小跑过来，脆生生追问你这趟去南方人类世界有没有带回什么亮晶晶的稀罕玩意儿。\n\n“行了米娅，别刚进门就缠着人家拆行囊！”黑曜堡垒守卫统领卡琳娜扛着暗雷巨斧大步从暖廊迎出，随手抖落黑发梢跃动的电弧与雪渣。'+estWarn+'\n\n'+(gearLine?gearLine+'\n\n':'')+'暖廊壁炉烧得正旺，极北腹地的万翼栖廊、炽泉温泉与霜花暖穹就在前方雪峰之后。'};
}
var caller=isDragon?'同族叛徒':(isWyvRace(cfg.race)?'外围荒崖的劣血亚龙':((isDemon||isDemiMonster)?'魔境来客':(isMonster?'卑劣魔物':'外族')));
var kAct=hasAlly?('雪线黑曜堡垒的守卫统领卡琳娜先是骤然停步，暗金竖瞳死死锁住你身侧的'+_dpNm+'与你身上的'+(isHDK?'白荆棘圣焰龙骑武装':'气息')+'，战斧轰地砸进黑曜界碑旁的冻土炸开一圈暗紫电花，怒极反笑：“身为纯血真龙，竟真甘愿与'+(isHDK?'披着教廷圣光的圣·龙骑士':(isDragon?'你这同族叛徒':'外族'))+'结为伴侣同行？！简直是北境龙族的奇耻大辱——滚回南边雪山，否则今天谁也别想走！”'):((isDK||hasMt)?(isDragon?'雪线黑曜堡垒的守卫统领卡琳娜嗅到风里的纯血龙息，旋即死死盯住'+(hasMt?'你身侧低伏的【'+cfg.mountName+'】':'你的龙骑士武装')+'，战斧轰地砸进冻土炸开一圈暗紫电花，声音冷得发颤：“身为龙族竟披上龙骑战甲、骑着屈膝的劣血龙种？同族叛徒，滚回南边雪山，否则老娘连人带畜一并劈碎！”':'雪线黑曜堡垒的守卫统领卡琳娜暗金竖瞳瞬间锁死'+(hasMt?'你身侧低伏的【'+cfg.mountName+'】':'你的龙骑士武装')+'，战斧轰地砸进黑曜界碑旁的冻土，炸开一圈暗紫电花，声音冷得发颤：“'+(isHDK?'披着教廷圣光还敢骑龙的圣·龙骑士？双倍死敌，也敢把蹄子踏上雪线？':'骑着屈膝龙种的杂碎，也敢把蹄子踏上雪线？')+'”'):'雪线黑曜堡垒的守卫统领卡琳娜单手抵住战斧，暗金竖瞳穿过风雪径直钉在你身上：“再往前一步就越过雪线了。'+caller+'，亮出你的通行令或客卿战纹——或者告诉老娘，你敢不敢接下我十招？”');
return{place:'雪线哨站 · 门外',time:'银辉纪元412年11月3日(周三) · 18:15',text:makePlate('雪 线 哨 站','龙 族 领 地 边 缘','18:15','银辉纪元412年11月3日(周三)','哨站外')+'\n\n风雪像钝刀一样刮过极北冻原。身后是凛冬圣脊雪山连绵的银白峰影，眼前这座整块黑曜岩垒成的哨站堡垒已经逼到百步之内，箭塔上绣着烈焰巨龙的暗红王旗被狂风扯得猎猎作响。\n\n黑铁拱门正轰然拉开半扇。一辆满载寒霜晶石的雪橇刚从西侧雪道滑进院门，白龙少年托比正忙着拉住打滑的雪狼，车斗里抱紧冰晶箱的银发白龙少女米娅探出半个脑袋，冰蓝大眼睛好奇地朝门外的风雪张望。\n\n下一秒，铁靴碾碎冻雪的沉响截断了院内的喧闹。一名身高近一米八、黑发梢跃动着暗紫电弧的龙裔女将扛着巨斧步出阴影，冰晶砸在她泛着金属冷光的黑曜龙鳞甲上瞬间化作白雾。'+kAct+'\n\n'+(hasAlly?('身旁的'+_dpNm+'并未退缩，龙角隐隐亮起炽烈龙威，下意识向前迈了半步护在你身侧。 '):'')+(gearLine?gearLine+' ':'')+'寒风顺着领口往骨缝里钻，院内的巡逻队与雪橇上的白龙少女都朝门口望了过来。'};
}
if(r==='cleric'){
if(isPlH)return{place:'圣都 · 大圣堂侧廊（暗夜潜行）',time:'银辉纪元412年11月9日(周二) · 07:00',text:makePlate('大 圣 堂','白 荆 棘 祈 祷 厅','07:00','银辉纪元412年11月9日(周二)','侧廊暗影')+'\n\n清晨七点，最后一句晨祷圣咏在大圣堂尖拱穹顶下散去。你压低猎魔皮甲衣领贴在侧廊石柱阴影里，背后背负的钢银双剑与胸前微微震颤的猎魔徽记发出极轻的嗡鸣——对白荆棘教廷而言，经历过青草银血变异、手掐五印法印的【猎魔人】是沾染魔药毒血的法外异端。\n\n圣阶前，晨曦圣女赛西莉亚合上羊皮圣典，似有所觉地朝侧廊投来一瞥；几乎同一瞬间，高跟长靴叩响白石地面，首席审判官薇薇安捏着一封西境急报步入大殿，隔着银链单片眼镜骤然锁向你背后双剑剑柄与腰间燕子魔药的气味，指尖已搭上腰间荆棘银鞭：“好大的胆子——背着钢银双剑与异端法印的猎魔人，竟敢大清早摸进大圣堂？报上名来，是赛蕾娜派你递话的，还是你自己来送人头的？”\n\n后方白石回廊深处飘来冷冽的白百合幽香。'+(gearLine?gearLine+' ':'')+'趁圣殿骑士尚未围拢，你打算借侧廊闪去红瓦平民坊，还是当面与薇薇安摊牌昨夜下城血案的情报？'};
if(isDemon||isMonster||isDemiMonster)return{place:'圣都 · 大圣堂祈祷厅（暗影潜入）',time:'银辉纪元412年11月9日(周二) · 07:00',text:makePlate('大 圣 堂','白 荆 棘 祈 祷 厅','07:00','银辉纪元412年11月9日(周二)','祈祷厅')+'\n\n清晨七点，最后一句晨祷圣咏在大圣堂高耸的尖拱穹顶下散去，金色阳光斜切过彩绘玻璃，浮尘在光柱间无声打转。你压低兜帽贴在侧廊白石柱阴影里，银叶焚香混着圣水清气顺着呼吸烧进肺腑，体内属于【'+race+'】的血脉令高台圣灯的火苗猛地压低了一寸。\n\n圣阶前，编着浅蜜金双麻花辫的晨曦圣女赛西莉亚合上羊皮圣典，最先察觉这缕异动。她没有惊呼，只是蹙起细眉提着裙摆缓步朝侧廊走来。\n\n几乎同一瞬间，侧廊白石拱门外传来利落清脆的高跟长靴声。首席审判官薇薇安大步跨入大殿，指尖已搭上腰间泛着圣银微光的荆棘长鞭，银链单片眼镜后的视线精准锁向你藏身的石柱：“赛西莉亚，退后半步——主祭坛的圣灯刚压低了一寸。柱影里那位，不打算自己走出来解释一下么？”\n\n后方重兵把守的白石回廊深处，隐约飘来一阵冷冽的白百合幽香。'+(gearLine?gearLine:'')+'趁圣殿骑士尚未合围，你打算借侧门溜向东侧施疗院后院，还是索性迎着圣光现身？'};
if(isNonHuman&&!isHoly&&!isDC)return{place:'圣都 · 大圣堂祈祷厅',time:'银辉纪元412年11月9日(周二) · 07:00',text:makePlate('大 圣 堂','白 荆 棘 祈 祷 厅','07:00','银辉纪元412年11月9日(周二)','祈祷厅')+'\n\n清晨七点，最后一句晨祷圣咏在大圣堂高耸的尖拱穹顶下散去，金色阳光斜切过彩绘玻璃，将主祭坛前纯白圣晶铸成的「圣约星辉圣坛」映得流光微转。作为受邀观礼或持有归化许可的【'+race+'】，你的身影在纯白圣殿里格外显眼，廊柱旁几名白银圣殿骑士不约而同按上了剑柄。\n\n圣阶前，编着浅蜜金双麻花辫的晨曦圣女赛西莉亚合上羊皮圣典，拎起修女裙摆含笑迎了过来，轻声问你是否习惯圣都清晨的寒意；侧廊白石拱门外，首席审判官薇薇安捏着一封盖着西境边防血红火漆的急报步入大殿，银链单片眼镜后的视线冷静扫过你的衣饰与圣坛微光。\n\n后方白石回廊深处隐约飘来冷冽的白百合幽香。'+(gearLine?gearLine:'')+'赛西莉亚正等着你的回话，而薇薇安也已站定在几步之外。'};
if(isHoly){
if(cfg.lv>1){
var vDesc=isHDK?('主祭坛前的「圣约星辉圣坛」感应到你体内浑厚而稳定的【圣·龙骑士】圣焰龙血，纯白圣晶顿时荡开一圈温润而不刺眼的白金涟漪，连穹顶彩绘玻璃都随之发出一声低沉清越的共鸣。'+(hasAlly?'一旁廊柱下，敛去龙角的'+_dpNm+'安静沐浴在并不灼伤她的晨曦金辉里，龙瞳透出一丝只有你读得懂的从容。':'')):'主祭坛前的「圣约星辉圣坛」感应到你体内早已觉醒且愈发精纯的【'+cfg.job+'】神圣血脉，纯白圣晶顿时荡开一圈温润的金色涟漪，将整座祈祷厅的晨光映得格外澄澈。';
return{place:'圣都 · 大圣堂祈祷厅',time:'银辉纪元412年11月9日(周二) · 07:00',text:makePlate('大 圣 堂','白 荆 棘 祈 祷 厅','07:00','银辉纪元412年11月9日(周二)','祈祷厅')+'\n\n清晨七点，最后一句晨祷圣咏在大圣堂高耸的尖拱穹顶下散去，金色阳光斜切过彩绘玻璃。你步入祈祷厅，'+vDesc+'\n\n圣阶前，编着浅蜜金双麻花辫的晨曦圣女赛西莉亚合上羊皮圣典，提着裙摆含笑迎了过来，天蓝色眼眸弯成温柔弧度：“晨祷刚毕就见到你来祈祷厅了……昨晚休息得还好吗？待会儿可别忘了去东侧施疗院坐坐。”\n\n几乎同一瞬间，侧廊白石拱门外传来利落清脆的高跟长靴声。首席审判官薇薇安大步跨入大殿，指间捏着一封盖着西境与北线边防血红火漆的急报，银链单片眼镜后的视线冷静扫过你与身旁圣坛的余辉，推了推镜框开口：“来得正好。西境墙外村落与北线雪线近来都有异动，圣母大人稍后在后殿议事——既然你这位 Lv.'+cfg.lv+' 的【'+cfg.job+'】人就在大圣堂，先听听这份急报再决定今天的去向吧。”\n\n后方重兵把守的白石回廊深处，隐约飘来一阵冷冽的白百合幽香。'+(isHDK?'\n\n话音未落，大圣堂穹顶外忽然掠过一抹星银龙影，一道豪放大笑隔着彩绘花窗震得烛火摇曳：“哟！百年没出第二个圣·龙骑士，薇薇安你可别把人吓跑了——小家伙，待会儿来断云赤棘空堡，姐姐教你耍枪烤龙排！”屋檐外，银白长发的社恐真龙露米娜红着脸探出半对银角，匆匆冲你点了个头便又缩回了维蕾娜的红披风后。':'')+(gearLine?'\n\n'+gearLine:'')};
}
var hDesc=isHDK?('原本只该亮起柔和银光的圣盘轰然震颤，一道夹杂着凛冽龙吟与白金晨曦的冲天金色圣光自你脚下拔地而起，贯透数十米高的彩绘穹顶直冲云霄！滚烫的白荆棘圣痕与龙血契印在你手背交织成型——纯血圣裔与龙血共鸣彻底融合，将你的位格升格为全大陆绝无仅有的至高上位【圣·龙骑士】！'+(hasAlly?'一旁廊柱下，敛去龙角的'+_dpNm+'安静沐浴在并不灼伤她的晨曦金辉里，龙瞳透出一丝只有你读得懂的骄傲。':'')):'原本只该亮起柔和银光的圣盘轰然震颤，一道璀璨到令人无法直视的冲天金色圣光自你脚下拔地而起，径直贯透数十米高的彩绘穹顶直冲云霄，连整座大圣堂的圣器与窗棂都在同一刻发出清越共鸣！滚烫的淡金白荆棘圣痕在你手背凝结成型——万里挑一的神圣血脉已随所选之道彻底苏醒，将你的职业升格为【'+cfg.job+'】。';
return{place:'圣都 · 大圣堂祈祷厅',time:'银辉纪元412年11月9日(周二) · 07:00',text:makePlate('大 圣 堂','白 荆 棘 祈 祷 厅','07:00','银辉纪元412年11月9日(周二)','祈祷厅')+'\n\n清晨七点，最后一句晨祷圣咏在大圣堂高耸的尖拱穹顶下散去。你立在主祭坛前的「圣约星辉圣坛」旁，掌心方才落定铭文——下一秒，异变骤生！\n\n'+hDesc+'\n\n圣阶前，编着浅蜜金双麻花辫的晨曦圣女赛西莉亚合上羊皮圣典，提着裙摆快步迎了过来，天蓝色眼眸映着尚未散尽的金辉，声音轻柔而带着难掩的惊叹：“这般纯粹的冲天圣光……你没事吧？刚刚那道光柱，恐怕连中城和皇宫那边都望见了。”\n\n几乎同一瞬间，侧廊白石拱门外传来利落清脆的高跟长靴声。首席审判官薇薇安大步跨入大殿，指间还捏着一封盖着西境火漆的急报，银链单片眼镜后的视线穿过余辉稳稳落在你身上，推了推镜框冷声开口：“动静闹得这么大，大圣堂的青铜钟楼都要被你震响了。赛西莉亚，先别急着拉人喝茶——按教廷铁律，凡引动圣约圣坛冲天金光者，无论原先是什么身份，审判庭都得先核验并登载圣血档册。”\n\n后方重兵把守的白石回廊深处，隐约飘来一阵冷冽的白百合幽香，似有谁被这道冲天金光微微惊动了片刻。'+(gearLine?'\n\n'+gearLine:'')};
}
if(cfg.job!=='未认证'){
return{place:'圣都 · 大圣堂祈祷厅',time:'银辉纪元412年11月9日(周二) · 07:00',text:makePlate('大 圣 堂','白 荆 棘 祈 祷 厅','07:00','银辉纪元412年11月9日(周二)','祈祷厅')+'\n\n清晨七点，最后一句晨祷圣咏在大圣堂高耸的尖拱穹顶下散去，金色阳光斜切过彩绘玻璃，照亮主祭坛前纯白圣晶铸成的「圣约星辉圣坛」。作为早已完成认证的 Lv.'+cfg.lv+'【'+cfg.job+'】，你清晨步入安静庄严的祈祷厅，廊柱旁的圣殿骑士见你气度沉稳，微微颔首放行。\n\n圣阶前，编着浅蜜金双麻花辫的晨曦圣女赛西莉亚合上羊皮圣典，拎起裙摆含笑迎了过来，声音温润：“清晨大圣堂里还带着露气，这位冒险者是来晨祷祈福，还是有教廷委托要接洽呢？”\n\n侧廊白石拱门外，首席审判官薇薇安捏着一封盖着西境边防血红火漆的急报跨入大殿，高跟短靴叩出利落声响，隔着银链单片眼镜审视了你一眼：“正好遇上个身手不错的——西境与旧城区地下近来都不太平，若有兴趣替教廷办差，报酬不会亏待你。”\n\n后方白石回廊深处飘来冷冽的白百合幽香。'+(gearLine?'\n\n'+gearLine:'')+'两人都在静候你的回话。'};
}
return{place:'圣都 · 大圣堂祈祷厅',time:'银辉纪元412年11月9日(周二) · 07:00',text:makePlate('大 圣 堂','白 荆 棘 祈 祷 厅','07:00','银辉纪元412年11月9日(周二)','祈祷厅')+'\n\n清晨七点，最后一句晨祷圣咏在大圣堂高耸的尖拱穹顶下散去，金色阳光斜切过彩绘玻璃，照亮主祭坛前纯白圣晶铸成的「圣约星辉圣坛」。你立在圣坛前，六大基础职业的铭文正泛着柔和银辉——只要将手按上心仪之道，便能在此完成授职，并印证血脉深处是否沉睡着足以引动冲天金光的圣裔潜质。\n\n圣阶前，编着浅蜜金双麻花辫的晨曦圣女赛西莉亚合上羊皮圣典，拎起裙摆轻步走了过来，声音温润：“晨祷刚毕，圣坛的以太正是最澄澈的时候。你准备好了吗？”\n\n侧廊白石拱门外，首席审判官薇薇安捏着一封盖着西境边防血红火漆的急报跨入大殿，高跟短靴叩出利落声响，隔着银链单片眼镜抬眼望来：“正好赶上圣坛开启——按教廷规矩，无论原先是什么来历，授职仪轨审判庭都要在场作个见证。”\n\n后方白石回廊深处飘来冷冽的白百合幽香。'+(gearLine?'\n\n'+gearLine:'')+'圣坛就在触手可及之处，两人都在静候你的下一步动作。'};
}
if(r==='demon'){
var bReact=/魔王/.test(race)?'可看清你周身浩瀚如渊的魔王威压后，她整张脸刷地僵住，翘起的黑尾巴瞬间垂了下去，急忙按胸欠身，耳尖发红地结巴道：“原、原来是您……我正准备去前线巡防呢，绝不是偷溜！”':((isDemon||isDemiMonster)?'她手忙脚乱地按住腰间蔷薇魔剑，身后心形尾尖的黑尾巴绷得笔直，皱起眉上下打量你：“嘘！小声点，别被我姐姐和塞薇拉听见！”':'她紫水晶般的眼眸瞬间亮起戒备，腰间蔷薇魔剑半寸出鞘，身后黑尾巴警惕地甩了一下：“站住！你是怎么混进黑曜魔宫外殿的？”');
return{place:'永夜魔境 · 黑曜魔宫外殿',time:'银辉纪元412年11月5日(周五) · 21:30',text:makePlate('黑 曜 魔 宫','永 夜 魔 境 中 枢','21:30','银辉纪元412年11月5日(周五)','外殿露台')+'\n\n绯红与深紫交织的极光在永夜天幕缓缓翻涌，山脚下的夜宴王都亮如星海，幽紫鬼火灯柱一路蜿蜒向远方的血雾山谷。\n\n你刚拐过黑曜魔宫外殿的暗紫石柱廊，一团风风火火的银紫色影子便差点迎面撞进你怀里——\n\n“唔哇！谁大晚上站在拐角——”\n\n扎着银紫双马尾的第一王女贝阿朵莉丝紧急刹住短靴，怀里胡乱塞进披风的一摞暮色峡谷巡防公文哗啦滑落两张。'+bReact+'\n\n还没等她把公文塞回去，石柱阴影里便响起一串细碎清脆的银铃声。魅魔情报官莉莉姆踩着细高跟慢悠悠踱出来，桃心尾尖懒洋洋勾在肩头，弯腰拾起地上的羊皮卷递回给王女，'+((/男魅魔/.test(race)||(/魅魔/.test(race)&&/男|少年|青年|俊美/.test(cfg.bio||'')))?'可就在嗅到你身上那股打破千年单性铁律的纯粹【始祖阳魅以太】的瞬间，这位向来游刃有余的魅魔情报官骤然双腿一软、桃心尾尖不受控制地剧烈颤抖，粉紫眼眸瞬间泛起近乎沉沦的炽热迷离（同族男性绝对依赖基因瞬间唤醒·默认好感80+），几乎是跌撞着半跪到你靴边轻颤开口：\n\n“天、天呐……您是传说中打破单性产卵诅咒的【男魅魔】大人？！全紫雾幻谷的姐妹们苦等了千年……请、请务必允许莉莉姆成为您第一位贴身侍奉者，今夜我便带您回夜昙汤屋接受全族朝拜！”':'水润粉紫的双眸却笑盈盈地转向了你：\n\n“殿下再不把公文藏好，陛下可就要扣您下个月的草莓挞了。至于您嘛……绯月王座厅里那位懒得批奏折的魔王大人，刚才好像正念叨着想找个有趣的人解闷呢。”')+'\n\n'+(gearLine?gearLine+' ':'')+'夜昙花香混着暗影以太掠过回廊，一旁王女鼓着脸颊瞪着莉莉姆，而魅魔正歪头等着你的回应。'};
}
if(r==='mermaid'){
if(isMerfolk)return{place:'碎星海湾 · 海底人鱼宫殿',time:'银辉纪元412年11月8日(周一) · 14:20',text:makePlate('海 底 人 鱼 宫 殿','碎 星 海 湾 深 渊 王 庭','14:20','银辉纪元412年11月8日(周一)','珍珠寝宫')+'\n\n午后天光穿透碎星海湾五百米碧波，在潮汐避水结界外碎成流动的银蓝光斑，几只半透明发光水母正慢悠悠擦过活珊瑚雕琢的穹顶。\n\n你在干爽温暖的海丝绒软榻上睁开眼，还没完全清醒，贝壳珠帘外就传来“咣当”一声轻响。\n\n“说了今天轮到我先送海晶果露的！”珊瑚粉双马尾的侍女帕芙抢先挤进帘幕，耳鳍气鼓鼓地一抖一抖；紧跟在后的候补圣女洛蕾莱端着温热海露茶，银蓝尾鳍在白玉砖上轻轻一拍，瞧见你醒了立刻收起赌气的神色，脸颊悄悄泛起淡粉。\n\n软榻边传来一声低柔轻笑。海渊人鱼公主塞壬娜斜倚着发光珍珠枕，那条三米长的星辉银蓝鱼尾依然温顺地圈在你榻沿，见你揉眼，便抬手替你拨开额前碎发：\n\n“好了，别吵着咱们等了千年的小奇迹。潮汐卫队的希娅刚传回讯息，外海今日风平浪静——睡够了的话，是想留在宫殿里听她们拌嘴，还是随母亲游去浅海礁群晒晒太阳？”'+(gearLine?'\n\n'+gearLine:'')};
var ml=(isMonster||isDemon||isDemiMonster)?('远离陆地教廷的搜捕与刀光，这片被海雾半掩的西南秘境海湾，终于给了身为【'+race+'】的你片刻喘息。'):'微咸的海风卷着温润阳光拂过衣角，浪花一次次漫过细腻如雪的白沙滩，将大陆腹地的兵戈喧嚣远远隔在群山之外。';
return{place:'碎星海湾 · 临海白沙滩',time:'银辉纪元412年11月8日(周一) · 14:20',text:makePlate('碎 星 海 湾','西 南 碧 波 临 海 沙 滩','14:20','银辉纪元412年11月8日(周一)','临海沙滩')+'\n\n午后的阳光把西南碎星海湾晒得澄澈透亮，北面是翡翠高原直插云端的积雪断崖，极东海平线上只余几粒蔚蓝港商船的彩色帆影。\n\n'+ml+(gearLine?' '+gearLine:'')+'\n\n你刚在白沙滩上歇下脚，轻拍礁石的潮声里忽然混进一段极轻的哼唱——不像大陆上任何一首人类歌谣，倒像海风穿过空海螺时留下的清越回响。歌声在距你十余步的碧蓝浅水处戛然而止。\n\n浪花分开，一名肌肤如深海珍珠般冷白、耳侧生着半透明珍珠耳鳍的纯血人鱼缓缓浮出礁石，水下流光溢彩的银蓝鱼尾搅起一圈细碎星光。四目相对的刹那，她没有像海族惯例那样警惕潜逃，反而盯着你微微睁大了水润湛蓝的双眸——仿佛见到了陆地传说里才有的稀罕旅人。\n\n海湾的吟游诗人总爱唱，被纯血人鱼定情牵走的人，会在深海之吻的呼吸祝福下潜入海底珊瑚王庭、远离尘世烦忧。浪花轻拍着她的肩头，她抿了抿唇，终究没忍住好奇，托着一颗泛着银蓝微光的潮汐珍珠朝你游近两步，隔着没过脚踝的白浪轻声开口：\n\n“你身上没有捕奴船的铁锈和血腥味……陆地上的风，真的像歌里唱的那样自由吗？”'};
}
if(r==='estate'){
var estObj=cfg.estateObj||estateMap.baron_west;
if(estObj.isMonsterLair){
return{place:estObj.loc,time:'银辉纪元412年11月7日(周日) · 20:30 · 微雾',text:makePlate('荒 野 魔 巢',estObj.n,'20:30','银辉纪元412年11月7日(周日)','魔窟主殿')+'\n\n夜雾沉沉笼罩着荒野秘径，荧光毒菌与暗紫魔晶将幽深岩窟照得诡谲而炽热。作为统御【'+estObj.n+'】的【'+(cfg.title&&cfg.title!=='无'?cfg.title:'巢穴霸主')+'】（'+race+'），你高踞于堆满战利品与魔晶碎簇的石座之上——这座魔巢彻底脱离人类帝国法典与教廷管辖，0 皇室税，一切秩序皆以你的魔威为尊。\n\n岩洞入口处，陷阱迷道的警铃安稳无声，十余名手持魔骨兵刃的巢穴魔卫正围绕荒野篝火磨砺爪牙。一名机灵的黑窖管事捧着沾着矿灰的兽皮账板小跑上来躬身禀报：“大王，魔晶矿脉和毒瘴菌圃这周收成极佳，明早周一就能把黑窖销赃换来的金币全部清点入库！东边罗布尔的锈钥匙暗巷刚才捎来口信，愿高价收购咱们窖里的矿晶和战利品，另外听说有两支不知死活的人类冒险者小队正在外围林子探头探脑……”\n\n'+(gearLine?gearLine+'\n\n':'')+'洞窟深处的魔晶散发着令人血脉沸腾的暗光。你是打算先点开状态栏里的【👹 魔巢政务面板】扩建孵化温巢、颁布新巢规，还是亲率魔卫给闯入外围的冒险者一点惊喜？'};
}
if(estObj.isRetailShop){
return{place:estObj.loc,time:'银辉纪元412年11月7日(周日) · 09:00 · 晴',text:makePlate('独 立 门 店',estObj.n,'09:00','银辉纪元412年11月7日(周日)','临街店堂')+'\n\n十一月周日清晨，街坊早市的喧闹混着烘焙香气与马蹄声涌过青石街面。你推开临街厚重的橡木店门，清晨阳光洒进擦得发亮的柜台与货架——这座挂着你亲手题名招牌的【'+estObj.n+'】产权已归你名下（1阶自有免周租），正是你在艾尔德兰扎根经营的第一块金字招牌。\n\n店里的学徒伙计刚擦净琉璃橱窗、把今日主打货品摆上柜台，擦着汗笑道：“东家早！这周流水顺当，明早周一就能结账分红啦！方才街口还来过两位老熟客打听咱们有没有大主顾定制单，顺带念叨着这阵子商道行情紧俏——咱们今天是先打开右上角 ⚒️ ➔ 🏪 门店面板调整货源定价与大客户定制单、亲自坐镇看店赚口碑，还是出门逛逛街市淘点好货回来上架？”\n\n'+(gearLine?gearLine+'\n\n':'')+'门楣上的铜铃叮当作响，第一位登门的晨间客人已推门步入店堂。'};
}
if(estObj.isDragonLair){
var isKeep=(estObj.n.indexOf('龙堡')!==-1);
return{place:estObj.loc,time:'银辉纪元412年11月7日(周日) · 10:00 · 飞雪',text:makePlate('极 北 龙 巢',estObj.n,'10:00','银辉纪元412年11月7日(周日)','宝窟岩坪')+'\n\n极北雪峰间狂风卷起细碎银雪，却被崖窟深处蒸腾而上的地热灵泉挡在十丈之外。你立在俯瞰整片冰原的巨龙岩坪边缘，身后是属于【'+race+'】的【'+estObj.n+'】——洞窟深处堆叠着泛着冷金微光的金币与高纯魔晶，几名受你庇护的劣血亚龙巡哨正舒展双翼在崖外升流中盘旋警戒。\n\n'+(isKeep?'一名裹着白狐绒斗篷的雪狐账房捧着寒铁账板快步走入双尺度暖穹，躬身禀报：“领主大人，熔岩锻炉的地火已引稳，孵育池里的两枚亚龙蛋温度正好，明早周一就能结清本周宝窟外市的魔晶供奉！此外，北面赤焰王庭的皇女阿斯塔莉亚与龙脊王城巴克宗师各自捎来了口信。”':'领巢老亚龙巡哨低垂头颅向你行过古礼，雪狐管事捧着宝窟清册轻声禀报：“领主大人，地热灵泉与高空龙哨运转稳当，明早周一就能结清本周宝窟外市的魔晶净利！雪线哨站的卡琳娜统领与西侧冰晶暖穹的米娅姑娘今早都托雪橇队送来了问候。”')+'\n\n'+(gearLine?gearLine+'\n\n':'')+'宝窟里的魔晶散发着令人安心的暖意。你是打算先点开状态栏中的龙巢政务统筹设施与巢律、趴上宝堆来一场【龙眠】修行，还是振翼乘上地热升流拜访雪线与赤焰王庭？'};
}
if(estObj.isBloodCastle){
return{place:estObj.loc,time:'银辉纪元412年11月7日(周日) · 21:00',text:makePlate('暗 夜 血 堡',estObj.n,'21:00','银辉纪元412年11月7日(周日)','血堡主厅')+'\n\n永夜天幕的绯紫极光掠过哥特尖顶，血雾山谷间飘来潮湿的铁锈与黑蔷薇暗香。主厅壁炉里跳动着暗红魔晶火，十几名佩剑夜行卫队在护卫队长维克托带领下静立廊下，随时听候调遣。\n\n银发红眸的血族贴身女仆长瑟琳娜捧着漆黑银扣账册轻步上前，温柔屈膝致意：“大人，地下恒温血窖新酿的【百年绯红蔷薇血酒】已启封，明早周一便汇总本周血税入库。近来绯月古堡群正筹备满月假面夜宴，而圣都金鸢尾区的绯红丝绒沙龙也递来了暗红请柬——今晚您是打算巡视血堡暗防、筹备赴宴，还是走沉钟暗渠秘道潜入圣都？”\n\n'+(gearLine?gearLine+'\n\n':'')+'高脚琉璃杯中的血酒泛着幽光，永夜魔境与圣都暗面的棋局正待你落子。'};
}
if(estObj.isPort){
return{place:estObj.loc,time:'银辉纪元412年11月7日(周日) · 09:00 · 海风微拂',text:makePlate('独 立 海 港',estObj.n,'09:00','银辉纪元412年11月7日(周日)','荒湾木栈港务亭')+'\n\n十一月周日清晨，东海蔚蓝海浪拍打着新筑起的防波礁堤，几座深水泊位木栈桥上悬着海盐灯笼，三艘途经的远洋商船正借着顺风靠泊补给淡水。你立在【'+estObj.n+'】高处的港务瞭望亭内，身旁是全种族皆可自立门户、免缴皇室海税的第 7 类独立海湾港口。\n\n'+'满脸风霜的港务看守老舵手捧着海潮泊位簿与关税铜牌大步上前，咧嘴笑道：“港主大人，明早周一就能结清这周的关税与停泊净利！方才有商船捎来东海外海的新风声——东南海雾里的【沉雾黑礁湾】来了批违禁魔导件，南边【潮歌雾礁市】满月暗拍亭快开市了，近海还游荡着几群刃鳍锯鲨。您今天是先打开港口政务调一调关税税率、扩建干船坞，还是亲自出海巡湾拓荒？”\n\n'+(gearLine?gearLine+'\n\n':'')+'海鸥掠过桅杆与防波堤，整片东海与四大法外港的潮汐财路正等你掌舵。'};
}
if(estObj.isShip){
return{place:estObj.loc,time:'银辉纪元412年11月7日(周日) · 09:00',text:makePlate('远 洋 私 舰',estObj.n,'09:00','银辉纪元412年11月7日(周日)','船长舱室')+'\n\n十一月周日清晨，东海海风鼓动银锚湾三号泊位的帆索，咸湿水汽与焦油木香灌进船长舱室。甲板上，水手们正忙着检查魔导弩炮的晶石装填与淡水桶，泊位外侧百船坞传来矮人女船匠萝丝清脆的敲铆钉声。\n\n独耳大副老约翰叼着空烟斗推门而入，把一叠海运账单拍在海图桌上：“船长，明早周一就能结清这周的航运分红！海务总署刚放出风声，隔壁鲜鳞湾的千舟渔火祭只剩五天，东海迷雾沉船坟场那边昨夜还闪了古遗迹信号——咱们今天是先找萝丝升级船炮，还是立刻起锚跑一趟东海星帆航线？”\n\n'+(gearLine?gearLine+'\n\n':'')+'罗盘指针微微轻颤，整片东海与外海三秘境的黄金航道正迎风展开。'};
}
if(estObj.isFreehold){
return{place:estObj.loc,time:'银辉纪元412年11月7日(周日) · 09:00',text:makePlate('化 外 自 治 领',estObj.n,'09:00','银辉纪元412年11月7日(周日)','自由寨议事厅')+'\n\n十一月周日清晨，中央缓冲带荒原的凛冽晨风掠过木石垒筑的哨塔与猎猎飘扬的自定旗帜。这里在圣辉帝国国境之外、紧邻百族混居的罗布尔西侧——没有皇室税吏，没有白荆棘督查院的圣法红线，一切规矩皆凭实力与领主意志拍板。\n\n操场上十几名佩刀的自由佣兵刚结束晨巡，采石场与麦田方向传来号子声。披着狼皮大氅的佣兵头目推开橡木门，把一卷粗麻账板和两封商队信函拍在桌上：“领主，这周零皇室税，明早周一就能结清净利入库！东边十二公里外罗布尔镇的灰石集市与铁枷市场今早开了大集，灰风商队也在打听咱们寨子里囤的石木与余粮——今天是先点开政务面板敲定咱们的《自治法典》与基建，还是亲自带人去罗布尔招兵买马、谈一笔跨陆大买卖？”\n\n'+(gearLine?gearLine+'\n\n':'')+'化外天高，强藩初立，这片无主荒原的秩序正由你亲手书写。'};
}
if(estObj.isShop){
return{place:estObj.loc,time:'银辉纪元412年11月7日(周日) · 09:00',text:makePlate('商 行 总 号',estObj.n,'09:00','银辉纪元412年11月7日(周日)','掌柜议事厅')+'\n\n十一月周日清晨，商道上驼铃叮当作响，冷冽的晨风把烤面包、香料与马车轴油的气息送进二楼账房。推开木窗，楼下自家院子里正忙得热火朝天——伙计们将印着商号纹章的货箱搬上四轮篷车，几名佩刀护卫正核对沿途干粮与《金秤驼铃公约》通行旗。\n\n老掌柜捧着厚厚的羊皮总账走上木梯，把一碗热茶放在你的【金秤行商牌】旁：“东家，明早周一就能结清这周的净利进账！眼下刚收到风声：晚风谷的紫藤酒社正找人绕开洛兰伯爵的银桥税关走货，而东海鲜鳞湾的千舟渔火祭也只剩五天——咱们这趟是亲自押一车特产跑大商路，还是先扩建铺面、招兵买马？”\n\n'+(gearLine?gearLine+'\n\n':'')+'账册墨迹未干，艾尔德兰七大陆海商路的滚滚财源正静候东家拍板。'};
}
if(isHDK){
return{place:estObj.loc,time:'银辉纪元412年11月7日(周日) · 09:00',text:makePlate('圣 焰 龙 堡',estObj.n,'09:00','银辉纪元412年11月7日(周日)','驯龙校场 · 破穹降临')+'\n\n十一月周日清晨，北线雪风掠过圣焰龙堡高耸的驯龙石塔。校场中央，圣都派来的礼仪文官正清着嗓子准备宣读三千字冗长的圣龙受封敕令——话音才开了个头，头顶百米云层骤然撕裂！\n\n一头翼展遮天蔽日的星银冰晶巨龙掠过塔尖，落地前却害羞地把大半个龙身缩进了漫天霜雾里。一道裹着焦边猩红披风、改短赤金露腰战铠的飒爽身影扛着燃烧烈阳圣焰的长枪轰然砸落青石板，气浪瞬间把那名倒霉文官手里的羊皮卷掀飞出十丈远。\n\n“行了行了，那帮酸腐老头子的裹脚布敕令谁爱听啊！”来者是人族外线最强底牌、执掌【断云赤棘空堡】的传奇圣·龙骑士——**维蕾娜·圣罗兰（Lv.86）**。她把【圣遗】破穹烈阳圣龙枪往地上一顿，鎏金琥珀眼眸烧着豪放笑意打量着你，“百年没出过第二个活的圣·龙骑士了！别怂，后辈——接住姐姐三枪切磋（我收九成力），以后北境和圣都谁敢给你穿小鞋，报老娘名字！”\n\n她宽大的猩红披风后面，刚才那头四十米巨龙已缩成一米七二的银白长发少女，一对水晶银角颤巍巍从披风边缘探出来——正是 Lv.78 的社恐契约真龙**露米娜**。她耳尖通红地死死攥住维蕾娜衣角，紫罗兰竖瞳却好奇地望向你身侧的'+(hasAlly?('契约真龙【'+_dpNm+'】，“你、你好……你家圣龙骑士也会半夜偷烤龙排惹女皇生气吗……？”两头打破龙庭戒律的纯血真龙隔空对视，瞬间生出惺惺相惜的微妙共鸣。'):'方向，小声结巴着冲你鞠了一躬，“对、对不起……维蕾娜又把校场地砖砸裂了……”')+'\n\n'+(gearLine?gearLine+'\n\n':'')+'奥德里奇按着剑柄一脸无奈却眼里满是敬意。面对这位笑得张扬的 Lv.86 豪放前辈与她身后躲着的社恐银龙，你是打算提枪迎战三招切磋、先请她们进堡吃顿烤肉，还是顺势向她打听圣都与北境的真正暗流？'};
}
var estTitle=cfg.title&&cfg.title!=='无'?cfg.title:(isHoly?'圣裔尊位':'新晋领主');
var svLine=cfg.servants.length?(cfg.servName.indexOf('奥德里奇')!==-1?'随侍骑士长奥德里奇披挂半身银甲立在门侧，正将北线雪原巡逻军报与马厩清点册递到你案前。':'身着黑白蕾丝女仆礼装的首席女仆长科莱特已将刚沏好的红茶轻放在红木长桌上，推了推金丝单边镜，声音清润克制：“大人，明早周一便要汇总本周的领地周税收，农田秋收与牧场草地的账目已核完——此外，圣都公署和邻领今早各递来了一封信。”'):'城堡管家已将领地农田、草场与周税收清册整齐码放在你的书案上，静候领主大人示下。';
return{place:estObj.loc,time:'银辉纪元412年11月7日(周日) · 09:00',text:makePlate('领 主 庄 园',estObj.n,'09:00','银辉纪元412年11月7日(周日)','城堡议事厅')+'\n\n十一月周日的晨光斜斜穿过高耸的彩绘石窗，落进铺着厚羊毛地毯的领主议事厅。推开露台木门，清晨微凉的草木气息迎面拂来——堡墙外，整片属于你的金色麦田、翻滚着草浪的畜牧草地与冒着炊烟的领民屋舍尽收眼底，远处马厩里正传来战马喷鼻与守备卫兵操练长矛的整齐喝声。\n\n身为执掌这片封地的【'+estTitle+'】，你的印章与《圣辉帝国法典》抄本并排放在案角。'+svLine+'\n\n'+(gearLine?gearLine+'\n\n':'')+'你是打算先翻看账本颁布新的领地内法、骑马巡视田地与草场，还是动身前往邻领拜访或进圣都参与贵族社交？'};
}
if(r==='prison'&&/刑官|缉捕|典狱/.test(cfg.title||'')){
return{place:'圣都东海 · 铁棘塔顶层狱长厅',time:'银辉纪元412年11月9日(周二) · 09:00',text:makePlate('铁 棘 塔','双 典 狱 长 共 治 · 执 刑 履 新','09:00','银辉纪元412年11月9日(周二)','顶层狱长厅')+'\n\n十一月清晨的海风呼啸着拍打孤礁黑崖，铁棘塔百米黑铁索桥缓缓放下。你胸前佩戴着崭新的【官徽·铁棘黑铁缉捕令】，以【'+cfg.title+'】之职步入顶层狱长厅。\n\n长案之后，一头暗紫黑高马尾、身着玄黑狱长礼服与黑钢胸甲的铁棘塔总狱长【卡珊德拉侯爵】正将一叠盖满红漆的通缉逃犯卷宗与 B1–3F 牢区名册推到桌沿，冷灰双眸笔直审视着你：“从今日起，塔内防务与刑律终审由本侯掌管；全境追捕逃犯、跨城押解，以及 2F 重犯区与 B1 水牢的提审管教归你全权处置。——别让我看到软骨头，也别在我的塔里闹出冤假错案。”'+(hasAlly?'\n\n'+allyLine:'')+'\n\n桌上摊开着两份紧急公文：一份是刚从东海潜逃出境的【黑帆劫掠副首领】通缉令，另一份是 2F 重犯区今晨起哄闹事的【叛将瓦伦旧部】待审名单。你的第一次执刑，打算先出塔抓人，还是先下牢房立威？'};
}
if(r==='prison'){
var pReason=isHoly?'按帝国法典世俗法庭本无权扣押圣职者，可你如今却因一桩牵连教廷与皇室秘辛的罗生门重案被“特许暂押”在铁棘塔中层贵宾监室——连脚镣都不敢给你上。':(isPlH?'你因在圣都金鸢尾贵族区私闯私宅斩杀潜伏血族、当场触怒世俗贵族与审判庭，被帝国高等法院以“法外私刑与擅闯贵族邸宅”重罪押入东海孤礁上的【铁棘塔】海崖重刑狱，手腕锁着冰凉沉重的抑魔海铁手铐。':((isDemon||isMonster||isDemiMonster)?('你体内属于【'+race+'】的非人血脉在圣都外围败露，被高等法院重兵押入东海孤礁上的【铁棘塔】海崖重刑狱，手腕锁着冰凉沉重的抑魔海铁手铐。'):'一纸盖着帝国高等法院火漆的莫须有重罪控状，将你送上了孤悬东海怒涛之上的【铁棘塔】海崖重刑狱。'));
var pGear=[];if(gParts.length)pGear.push(isHoly?'你的'+gParts.join('与')+'按贵宾礼遇暂封于门外礼器架上，随时可凭教廷手令取回。':'你随身的'+gParts.join('与')+'已被收缴封存于走廊尽头的证物室。');if(hasCraft)pGear.push('左胸衣襟上的【'+cfg.craftBadge+'】在摇曳灯火下泛着微光。');if(hasAlly)pGear.push('窗外百米黑涛之上，与你缔结真龙契约的'+_dpNm+'正收敛气息在风暴云层间盘旋守望，只待你一声心神呼唤。');if(hasMt)pGear.push('契约亚龙坐骑【'+cfg.mountName+'】正蛰伏在数里外的东海礁岩暗处待命。');var pGearLine=pGear.join('');
return{place:'圣都东海 · 铁棘塔海崖重刑狱',time:'银辉纪元412年11月8日(周一) · 22:00',text:makePlate('铁 棘 重 刑 狱','东 海 孤 礁 峭 壁','22:00','银辉纪元412年11月8日(周一)','中层监牢')+'\n\n深秋十点的东海怒涛像重锤一样砸在六十米高的海蚀黑岩塔基上，潮湿咸腥的海风透过狭长铁栅灌进昏暗石室，吹得走廊壁灯的火苗剧烈摇晃。\n\n'+pReason+'\n\n一阵沉稳利落的马刺皮靴声由远及近，伴着腰间那串沉重海铁钥匙清脆的碰撞声停在你的铁栅外。暗紫黑长发高束、披着玄黑暗红内衬军大衣的女狱长【卡珊德拉侯爵】单手拎着一盏提灯，冷灰双眸隔着锈迹斑斑的铁栏上下审视着你，指间黑铁棘刺重鞭轻轻叩了叩栏杆：\n\n“我是铁棘塔总狱长卡珊德拉。进了这扇海崖铁门，不管你外头是什么来历，都得按《圣辉帝国法典》说话——你是打算老老实实交代是谁把你送进来的，还是趁今夜涨潮前，试试看能不能从本侯手里闯出去？”\n\n待卡珊德拉的马刺声远去，隔壁石墙角落锈蚀的铜排水管忽然轻轻叩响了三下——一个清冷压低的女声隔墙传来：“喂，新来的，先别急着撞墙。我是被栽赃关进二层的女账师米蕾娅。这塔每晚 22:00 换岗有整整 15 分钟盲区，证物库三道锁和 B1 潮汐水牢的海蚀暗渠我都摸清了……要是你想活命或者联手翻案，明天放风时黑石坪角落见。”\n\n'+(pGearLine?pGearLine+'\n\n':'')+'走廊尽头的证物室里锁着没收的私物，窗外百米下便是咆哮的东海漆黑浪涛。'};
}
if(r==='inferno'){
var _isInfNat=isInfernoRace(cfg.race,cfg.job);
return{place:'炽渊炼狱 · 灰烬熔炉大城（余烬长街）',time:'灰烬历第10日 · 炽潮期 · 18:00',text:makePlate('炽 渊 炼 狱','灰 烬 熔 炉 大 城','炽潮期','灰烬历第10日','焦铜皇都 · 余烬长街')+'\n\n千米之上的黑曜石穹顶翻涌着沉重烟灰，地核熔海正值炽潮上涌，暗红岩浆辉光把依火山崖壁层叠而建的宏伟黑灰大城映得宛如苏醒的巨兽。千座锻炉的锤铁声与焦铜铁链的铿锵交织回荡，长街两旁血红铁灯高悬，【炭渊赤泉馆 · 焦骨炙酒坊】的半露天红泉飘来温热硫磺雾气与黑曜炙肉的焦香——'+(_isInfNat?'身为原生炼狱血脉，炽热空气令你血脉微沸，路过巡逻的灰烬卫士向你微微颔首致意。':'身为踏入里世界的表界旅者，沉重赤渊热压立刻扑面而来（未穿【狱】防具前须尽快向炙酒坊老板娘绯黛买一壶冰镇【凝霜赤菌酿】暂缓虚弱！）。')+'\n\n红纱黑曜浴袍半露锁骨余烬脉纹的老板娘【绯黛】正倚在焦石门廊边摇着酒壶冲你挑眉轻笑：“稀客呀——刚进灰烬城？进来泡池火山红泉、喝口凝霜赤菌酿，顺便听听猩红悬宫女王赫卡蒂娅最新颁下的赤血斗技悬赏和黑曜星门禁离令？”'};
}
if(r==='desert'){
return{place:'赤沙大荒漠东缘 · 沙棘驿驼铃镇',time:'银辉纪元412年11月8日(周一) · 07:30',text:makePlate('鎏 金 沙 海','沙 棘 驿 · 驼 铃 镇','07:30','银辉纪元412年11月8日(周一)','东缘驼队市集')+'\n\n十一月周一的朝阳刚跃过赤沙大荒漠东缘沙脊，暖金光线洒满夯土圆顶石屋与成片橙红沙棘林。清脆铜驼铃声此起彼伏，骆驼栏与沙海风帆舟停泊坪早已热闹非凡——满载蔚蓝港精铁海产的货车正忙着换装防沙油布，空气里飘着刚出炉的烤馕与冰镇沙棘露的酸甜清香。\n\n“早啊，老板！这批刚从蔚蓝港运到的海产精铁货箱我都帮你点清封蜡了。”腰悬双弯刀、编着乌黑粗长麻花辫的丝路女驼队领队【雅斯敏】笑着递来一壶冒着凉气的【冰镇沙棘酸甜露】，琥珀明眸映着沙海晨光，“眼下整片鎏金沙海五处大据点差价正肥着呢——往西直奔【绯砂绿洲】赤狐幻蜃楼能高价出手海产并谈水权份额；绕北去【星月古井驿】找赤狐观星巫女阿米拉占算沙暴与古神庙；去【红岩狮垒】找烈阳狮女锻造师塔玛拉淘斩沙重兵；南下【琥珀盐泉村】找沙蜥女盐商迦娜进玫瑰岩盐顺带泡草药盐浴；要是胆子够大，去【枯骨沙峡】残帆黑市找娜迪亚赌局买七阶黄金王陵残图也行！”\n\n'+(gearLine?gearLine+'\n\n':'')+'清风吹动陶红防沙斗篷，整条赤沙大荒漠黄金商路与未知古陵宝藏正等待你的驼队启程。'};
}
if(r==='venizia'){
return{place:'维涅齐亚·银雾西港（黄金拱桥水道口）',time:'银辉纪元412年11月10日(周三) · 16:30',text:makePlate('镜 海 白 城','维 涅 齐 亚 · 银 雾 西 港','16:30','银辉纪元412年11月10日(周三)','白石运河泊位')+'\n\n十一月午后的斜阳把暖流礁湖染成碎金与孔雀蓝。穿过极东星蚀雾带后豁然展现在眼前的，是一座由数百座象牙白大理石拱桥、鎏金穹顶与碧蓝运河编织而成的奇观自由水城——【镜海白城 · 维涅齐亚】。\n\n银雾西港的白石拱门旁，公证书记递给你一枚盖有白镜腊印的【基础公证假面】：“欢迎来到镜海自由邦，旅者。戴上它，无论你在海西艾尔德兰是什么身份、背着哪国悬赏，只要白昼不在运河拔刀，全城只认面具不问出身。”\n\n石阶下碧波轻晃，一艘流金黑漆贡多拉无声滑近。戴着白蕾丝半面具、背脊嵌着精致黄铜星轨发条金钥的少女船娘【珂赛特】向你优雅欠身，柔和笑道：“旅者大人，暮色将至——运河底的发光星藻和水母快要浮上来了。您是打算先乘船去【圣星钟楼总督广场】与【星镜跨洋大拍卖行】见识双陆奇珍，去【炽窑星琉璃岛】找洛蕾塔师姐赏琉璃，还是等 21:00 暮钟敲响后，随我去听比安卡小姐的歌剧、探探【锈铃水巷暗市】与【潮汐沉城】的秘密？”\n\n'+(gearLine?gearLine+'\n\n':'')+'远处圣星钟楼的金顶在落日余晖里熠熠生辉，东岸望彼岸巨灯塔正准备点亮刺破东方金雾的第一束星光。'};
}
if(r==='voyage'){
var shipObj=(cfg.estateObj&&cfg.estateObj.isShip)?cfg.estateObj:null;
var isLawlessSea=(isDemon||isMonster||isDemiMonster||/灰帆|黑帆|海盗/.test((cfg.items||[]).join(' ')));
if(isLawlessSea){
return{place:'东海外海 · 赤礁自由港码头',time:'银辉纪元412年11月10日(周三) · 08:30',text:makePlate('赤 礁 自 由 港','东 海 法 外 航 运 港','08:30','银辉纪元412年11月10日(周三)','火山木栈桥')+'\n\n咸腥温热的东海海风掠过猩红火山礁崖，失事帆船龙骨拼成的木栈桥上早已喧声鼎沸。海盗水手扛着黑岩烈朗姆酒桶擦肩而过，不远处暗礁泊位上，黑帆怒涛号的漆黑三角帆影在晨雾里若隐若现。\n\n这里不受圣辉帝国法典与审判庭管辖，只要守住“港内不火拼、出海各凭本事”的铁律，无论身为【'+race+'】还是通缉要犯，皆可扬帆纵横东海。'+(shipObj?'泊位尽头，属于你的【'+shipObj.n+'】正随浪轻晃，水手们已在甲板核对炮弹与干粮。':'栈桥酒馆前贴着几张高薪招募远洋水手、打捞【迷雾沉船坟场】与截击黑铁捕奴船的悬赏单。')+'\n\n'+(gearLine?gearLine+'\n\n':'')+'东方海平面白雾缭绕，你是打算先去酒馆打听黑帆船长阿斯特丽德与幽灵船“黑潮号”的动向，还是立刻起锚直奔外海秘境？'};
}
return{place:'东海 · 银锚湾远洋码头',time:'银辉纪元412年11月10日(周三) · 08:30',text:makePlate('银 锚 湾','帝 国 远 洋 海 务 总 署','08:30','银辉纪元412年11月10日(周三)','远洋泊位')+'\n\n十一月周三清晨八点半，成群白海鸥盘旋在银锚湾海蓝穹顶的【帝国远洋海务总署】上空，巨大的青铜六分仪风向标迎着东海朝阳缓缓转动。北岸百船坞传来震耳的敲铆钉声与焦油沥青味，矮人女船匠萝丝与垂耳兔魔导船匠【科琳娜】正蹲在船舷边检查魔导弩炮配重；海图室露台上，蓝发天才女航海士【芙萝伦丝】也正抱着六分仪朝码头张望，盼着有新船长带她出海测绘未知航线（东海六大港口另有炮长玛蒂尔达、黑帆猫裔女船长斯卡蕾特、珊瑚打捞人鱼佩拉与海风女祭司奈丽雅可供招揽登船）。\n\n防波堤石阶上，身着深海蓝镶金海务制服的署长【塞西尔】捧着一卷新拓印的古代海图迎面走来，碧灰眼眸扫过你的行装微微一亮：“早啊，船长。两日后隔壁鲜鳞湾便是【千舟渔火祭】，外海航线刚放晴——总署今早新挂了三笔高额赏单：【迷雾沉船坟场】古代船舱打捞、截击跨海捕奴船，以及探查极东【星陨环礁】的异常星光。”\n\n'+(shipObj?'身旁三号泊位里，属于你的【'+shipObj.n+'】已升起银锚海务旗帜，大副与水手们正静候你登舰下令启航。':'若还没备齐私船，随时可在百船坞购置单桅快船，或凭特许状先搭商船出海积攒第一桶海金。')+'\n\n'+(gearLine?gearLine+'\n\n':'')+'海风鼓满船帆，无垠东海与失落古大陆的宝藏正等待着你的罗盘指向。'};
}
if(r==='custom'){
var cPl=(cfg.custPlace||'').trim()||'由叙事者与旅者共定之境';
var cTm=(cfg.custTime||'').trim()||'银辉纪元412年11月7日(周日) · 17:40 · 晴';if(cTm.split(/\s*[·•]\s*/).length<3)cTm+=' · 晴';
var cPlt=(cfg.custPlot||'').trim();
var autoP='【完全自定义开局 · 请叙事者直接承接我的初始面板、地点与前身展开第一幕正戏】'+(cPlt?('\n前身与开局要求：'+cPlt):'\n（我已设定好全部基础面板，请你结合我的种族、职业、装备、官爵与所在地自由展开高沉浸开篇！）');
return{place:cPl,time:cTm,autoPrompt:autoP,text:makePlate('自 由 降 临','艾 尔 德 兰 · 命 运 启 程',cTm.split(' · ')[1]||'17:40',cTm.split(' · ')[0]||'银辉纪元412年',cPl)+'\n\n银辉纪元 412 年的风正拂过艾尔德兰大陆。你的初始身世与数值已经铭刻完毕——'+(cPlt?('前尘因果：「'+cPlt+'」。'):'此刻的起点、身份与命运轨迹完全交由你亲手书写。')+(gearLine?'\n\n'+gearLine:'')+'\n\n（✦ 自定义开局已就绪：若已勾选上方自动发送，叙事者将立刻承接你的设定开启第一幕；你也可直接在输入框补充任意开场动作或背景！）'};
}
if(r==='vamplord'){
return{place:'永夜魔境 · 血雾带绯雾暗夜庄园（主厅露台）',time:'银辉纪元412年11月6日(周六) · 22:00 · 永夜微雾',text:makePlate('绯 雾 暗 夜 庄 园','永 夜 血 雾 带 · 领 主 降 临','22:00','银辉纪元412年11月6日(周六)','血堡主厅')+'\n\n绯紫色的永夜极光静静垂落于血雾带高崖之巅，雕满枯萎蔷薇的哥特黑石古堡内灯火摇曳。作为统御【绯雾暗夜庄园】的【'+cfg.title+'】，你的猩红竖瞳映着杯中晃动的百年蔷薇血酒。\n\n轻柔优雅的脚步声在地毯上响起。银发绯瞳、身着黑红蕾丝女仆礼装的纯血贴身女仆长【瑟琳娜】欠身替你披上暗影长披风，柔声禀报：“主人，地下血窖本周新酿已入库，护卫队长维克托正巡视夜行卫队，薇尔也刚从沉钟暗渠传回圣都假面沙龙的最新动向。至于侧厅里新收的契约人族血奴【克拉拉】……此刻正跪在绒毯边等候您今夜的差遣与品血。马厩里的'+(cfg.mountName?cfg.mountName.split('（')[0]:'绯翼夜魇战马')+'亦已备好。”\n\n'+(gearLine?gearLine+'\n\n':'')+'夜幕正浓，你是打算先在古堡内巡视血窖政务、享用温顺血奴的鲜血，还是带着贴身女仆长瑟琳娜策马穿过沉钟暗渠直奔圣都夜宴？'};
}
if(r==='bloodslave'){
var isNativeVamp=vampRe.test(cfg.race)&&!/血奴/.test(cfg.race);
if(isNativeVamp){
return{place:'永夜魔境 · 苍月孤堡（主卧露台）',time:'银辉纪元412年11月6日(周六) · 22:45',text:makePlate('苍 月 孤 堡','绯 月 南 崖 · 同 族 血 契','22:45','银辉纪元412年11月6日(周六)','主卧露台')+'\n\n冰凉丝滑的黑红天鹅绒被褥裹着你的身躯，窗外永夜天幕翻涌着绯紫极光，冷冽的白蔷薇花香混着百年血酒的醇甜在烛火摇曳的哥特主卧里缓缓散开。\n\n你睁开眼，锁骨下方隐隐泛起暗红微光——那里烙着【苍月女伯爵·蕾蒂西亚】以秘传血法刻下的主从契印。身为【'+cfg.race+'】同族，她自然不会触犯血族禁吸同类血的死忌，却因你罕见的纯粹血脉与傲骨，强行把你扣进了这座终年谢客的南崖孤堡。\n\n床尾高背天鹅绒软椅上响起一声极轻的琉璃杯碰撞声。纯白长直发垂至腿弯的蕾蒂西亚慵懒晃着半杯百年血酒，微垂的猩红竖瞳饶有兴致地锁住你，露出精致小尖牙轻笑：“醒了？整座苍月孤堡除了沉默的暗影人偶，百年来你是第一个获准留宿的同族。别瞪着我——乖乖过来替本伯爵斟满这杯酒，顺便说说，今夜陪我去圣都金鸢尾区的假面沙龙狩猎，还是先在孤堡里试试能不能压过我？”\n\n'+(gearLine?gearLine+'\n\n':'')+'夜色漫长，枕畔摆着古堡银匙与黑蕾丝遮阳伞。你是打算暂且顺从这位孤高女伯爵、伺机发育反客为主，还是借入圣都之机破契远走？'};
}
return{place:'永夜魔境 · 苍月孤堡（主卧露台）',time:'银辉纪元412年11月6日(周六) · 22:45',text:makePlate('苍 月 孤 堡','绯 月 南 崖 · 血 契 之 始','22:45','银辉纪元412年11月6日(周六)','主卧露台')+'\n\n冰凉丝滑的黑红天鹅绒被褥裹着你的身躯，窗外永夜天幕翻涌着绯紫极光，冷冽的白蔷薇花香混着陈年红酒的醇甜在烛火摇曳的哥特主卧里缓缓散开。\n\n你睁开眼，锁骨下方隐隐传来一阵温热酥麻的刺痛——指尖触去，肌肤上赫然烙着一枚淡红蔷薇状的微光血契【苍月留香印】。体内流淌着属于【'+cfg.race+'】的暗夜敏锐感官，却又被罕见秘法锁住了生前鲜活温热的血气生机。\n\n床尾高背天鹅绒软椅上响起一声极轻的琉璃杯碰撞声。一头垂至腿弯的纯白长直发在血月烛影里泛着冷银光泽，身着黑银露肩深V长礼裙与黑蕾丝吊带袜的【苍月女伯爵·蕾蒂西亚】正慵懒斜倚着扶手，微垂的猩红竖瞳饶有兴致地锁住刚苏醒的你，露出两颗精致小尖牙轻笑出声：\n\n“醒了？别急着乱动，这枚【苍月留香印】我可是耗了半瓶星辉秘露才替你烙稳的。整座苍月孤堡除了打扫的暗影人偶，只有你我两个喘气的家伙——既然成了本伯爵百年来挑选的第一个、也是唯一一个专属血奴，乖乖过来，让我尝尝你醒来后的第一口血，有没有梦里那么甜。”\n\n'+(gearLine?gearLine+'\n\n':'')+'夜色漫长，枕畔摆着一把刻有苍白蔷薇的古堡银匙与黑蕾丝遮阳伞。你是打算温顺凑上前顺从她的血契、伺机暗中发育反客为主，还是筹谋随她潜入圣都后破契脱逃？'};
}
if(r==='racial'){
var hl2=getRacialHomeland(race,cfg.job),ct=hasCraft?('，左胸佩戴【'+cfg.craftBadge+'】('+cfg.crafts.join('、')+')'):'',al=hasAlly?('，身侧随行契约真龙伴侣【'+(cfg.partnerName||cfg.allyName)+'】'):'',mt=hasMt?('，伴随坐骑【'+cfg.mountName+'】'):'';
var autoCmd='【本族原生开局 · 命运降临】请承接首楼时间与地点（'+hl2.place+'），在符合世界书设定下随机抽取该领地一处生活、生态或社交切面开篇，生动展现【'+race+'】的种族风情、领地奇观、当季十一月市集/节庆氛围与周边角色互动（参考：'+hl2.hint+'）。旅者当前为 Lv.'+cfg.lv+' '+race+' · '+cfg.job+'（武器：'+cfg.weapon+(cfg.offhand&&cfg.offhand!=='无'?('｜副手：'+cfg.offhand):'')+'｜防具：'+cfg.armor+ct+al+mt+'），请自然融入画面并留出抉择；文末严格输出 28 行 ['+'StatusPanel] 与 <'+'UpdateVariable>（无数值变动时 JSONPatch 输出 []）。';
return{place:hl2.place,time:hl2.time,autoPrompt:autoCmd,text:makePlate(hl2.pt,hl2.ps,hl2.time.split(' · ')[1]||'12:00',hl2.time.split(' · ')[0]||'银辉纪元412年11月8日',hl2.pr)+'\n\n'+hl2.time.replace(' · ',' ')+'，艾尔德兰的命运丝线悄然系于你身。作为【'+race+'】的一员，你正置身于本族原生领地——【'+hl2.place+'】。周围属于本族的气息与生机正在苏醒……'};
}
var wr=(isDemon||isMonster||isDemiMonster)?('更要命的是你血管里流淌着【'+race+'】的暗影血脉——在教廷腹地一旦被圣殿骑士扫出异样，迎来的便是不死不休！'):((isNonHuman&&!isHoly&&!(isDC&&!/深渊魔龙/.test(race)))?('作为【'+race+'】，若拿不出归化亚人通行牌或商会保书，撞上突袭核查极易被当场扣押。'):'');
var cn=hasCraft?('万幸你左胸吸附着【'+cfg.craftBadge+'】，在六大工艺公会总署云集的圣都，这枚徽章足以成为体面的通行筹码。'):'';
var hasTitle=humanTitles.indexOf(cfg.title)!==-1;
var th=def?('衣袋空空，没有协会铁牌，更没有圣都户籍路引。'+(wr?'\n\n'+wr:'')+'一旦被街口盘查波及，黑户的去处只有审判庭地牢。'):[gearLine,wr,cn].filter(Boolean).join('\n\n');
var hFoot=isPlH?'作为经历青草银血变异、身背钢银双剑与五印徽记的【猎魔人】，审判庭与圣殿骑士皆视你为法外异端，可身后钟声里平民坊的街坊却把你当暗夜英雄——你是打算避开骑士顺暗巷回红瓦平民坊追查昨夜流窜血族的血腥味，还是先闪进银铃旅店后门打探圣灯夜巡队长黛安娜的动向？':(vampRe.test(race)?'清晨六点半的朝阳正缓缓越过东海，身为【'+race+'】的你须趁日头尚未毒辣前找好阴凉去处（或撑起遮阳伞）——你是打算借排水道侧门潜入圣都地下暗渠、避开圣灯夜巡队与猎魔人，还是伪装贵族暂入银铃旅店静待夜幕降临？':((bj==='圣·龙之子'&&/深渊魔龙/.test(race))?'身为左眼圣金、右眼深渊的禁忌【圣渊悖论 · 圣·龙之子】，你体表同时流转的无垢圣辉与黑曜深渊气让远处审判庭书记官与圣殿骑士纷纷僵住按剑——没人敢贸然对你动武，却也没有寻常圣裔那般热忱礼遇。你是打算平静拾起绷带替小修女解围、在审判庭的戒备目光下正面介入魔粉案，还是先借阴影步入银铃旅店静观其变？':(isHoly?'作为位格凌驾世俗百爵的【'+cfg.job+'】，街口盘查本就管不到你头上——你是打算先弯腰帮小修女拾起绷带、直接亮出圣裔身份接管违禁魔粉案，还是顺步走进银铃旅店吃顿热早餐？':(hasTitle?'身为持有【'+cfg.title+'】印章的帝国贵族，你自然不必避讳街口盘查——你是打算顺手扶起小修女莉莉安并亮明爵位过问魔粉翻车案，还是去银铃旅店暂歇观望？':'骑士整齐沉重的铁靴声正朝钟楼阴影逼近。'))));
return{place:'圣都外围 · 钟楼下',time:'银辉纪元412年11月9日(周二) · 06:30',text:makePlate('圣 都 外 围','大 圣 堂 钟 楼 下','06:30','银辉纪元412年11月9日(周二)','钟楼下')+'\n\n清晨六点半，海雾还没散尽，大圣堂的青铜巨钟已撞醒了依山海逐级抬升的圣辉城。\n\n抬头望去，白石输水渠在晨光里泛着水色，中城三百米高的星象魔导塔顶正缓缓转动黄金浑天仪；更上方天穹双峰的彩绘玻璃窗刚被朝阳点亮，窗上素白长裙的裁决者正紧握黑金巨剑刺入鸢尾花丛。\n\n可眼前的下城晨曦广场却骤然乱了套。五十步外的十字路口，一辆驶出万国金秤大道的货车突然翻倒，滚出几罐散发微弱暗紫魔气的违禁魔粉。四名白银圣殿骑士当即按剑封锁街口，戴着厚底老花镜的老书记官莫里斯一边嘟囔着“大清早又让人加班”，一边举着铜印挨个重查路引。\n\n你停步在青铜钟楼冰凉的石影旁。一只滚落的洁净止血绷带恰好撞到你鞋尖——不远处施疗院东门外，抱着药草篮差点绊倒的小修女莉莉安正红着脸小跑过来捡东西；而你身侧几步外，“银铃”旅店飘出烤肉排香气的后院木门，也正虚掩着一条可供侧身钻入的窄缝。\n\n'+(th?th+'\n\n':'')+hFoot};
}
function getApi(n){if(typeof TavernHelper!=='undefined'&&typeof TavernHelper[n]==='function')return TavernHelper[n].bind(TavernHelper);if(typeof window[n]==='function')return window[n].bind(window);try{if(window.parent&&window.parent.TavernHelper&&typeof window.parent.TavernHelper[n]==='function')return window.parent.TavernHelper[n].bind(window.parent.TavernHelper);}catch(e){}return null;}
async function syncWb(cfg,op){
var gp=getApi('getCurrentCharPrimaryLorebook'),gcw=getApi('getCharWorldbookNames'),gl=getApi('getLorebooks'),ge=getApi('getLorebookEntries'),se=getApi('setLorebookEntries'),ce=getApi('createLorebookEntries'),re_wb=getApi('replaceLorebookEntries'),ul=getApi('updateLorebookEntriesWith');
if(!ge||(!se&&!re_wb&&!ul))return false;
var book='';
try{if(gp)book=(await gp())||'';}catch(e){}
if(!book&&gcw){try{var cw=await gcw('current');if(cw&&cw.primary)book=cw.primary;}catch(e){}}
if(!book){try{var tw0=getTopW(),cx0=tw0.SillyTavern&&tw0.SillyTavern.getContext&&tw0.SillyTavern.getContext();if(cx0&&cx0.characters&&cx0.characterId!=null){var ch0=cx0.characters[cx0.characterId];if(ch0&&ch0.data&&ch0.data.extensions&&ch0.data.extensions.world)book=ch0.data.extensions.world;}}catch(e){}}
if(!book&&gl){try{var bs=await gl();if(Array.isArray(bs)){var f=bs.find(function(b){return b==='红玫瑰与白荆棘_世界书_V7.7.1完整版'||b==='红玫瑰与白荆棘_世界书_V7.7.0完整版'||b==='红玫瑰与白荆棘_世界书_V7.6.0完整版'||b==='红玫瑰与白荆棘_世界书_V7.4.1完整版'||b==='红玫瑰与白荆棘_世界书_V7.4.0完整版'||b==='红玫瑰与白荆棘_世界书_V7.3.0完整版'||b==='红玫瑰与白荆棘_世界书_V7.2.0完整版'||b==='红玫瑰与白荆棘_世界书_V7.1.0完整版'||b==='红玫瑰与白荆棘_世界书_V7.0.2完整版'||b==='红玫瑰与白荆棘_世界书_V7.0.0完整版'||b==='红玫瑰与白荆棘_世界书_V6.6.8完整版'||b==='红玫瑰与白荆棘_世界书_V6.6.7完整版'||b==='红玫瑰与白荆棘_世界书_V6.6.6完整版'||b==='红玫瑰与白荆棘_世界书_V6.6.1'||b==='红玫瑰与白荆棘_世界书_V6.6.0完整版'||b==='红玫瑰与白荆棘_世界书_V6.6.0'||b==='红玫瑰与白荆棘_世界书_V6.5.4完整版'||b==='红玫瑰与白荆棘_世界书_V6.5.4'||b==='红玫瑰与白荆棘_世界书_V6.5.3完整版'||b==='红玫瑰与白荆棘_世界书_V6.5.3'||b==='红玫瑰与白荆棘_世界书_V6.5.2完整版'||b==='红玫瑰与白荆棘_世界书_V6.5.2'||b==='红玫瑰与白荆棘_世界书_V6.5.1完整版'||b==='红玫瑰与白荆棘_世界书_V6.5.1'||b==='红玫瑰与白荆棘_世界书_V6.5.0完整版'||b==='红玫瑰与白荆棘_世界书_V6.5.0'||b==='红玫瑰与白荆棘_世界书_V6.4.5完整版'||b==='红玫瑰与白荆棘_世界书_V6.4.5'||b==='红玫瑰与白荆棘_世界书_V6.4.4完整版'||b==='红玫瑰与白荆棘_世界书_V6.4.4'||b==='红玫瑰与白荆棘_世界书_V6.4.3完整版'||b==='红玫瑰与白荆棘_世界书_V6.4.3'||b==='红玫瑰与白荆棘_世界书_V6.4.1完整版'||b==='红玫瑰与白荆棘_世界书_V6.4.1'||b==='红玫瑰与白荆棘_世界书_V6.4.0完整版'||b==='红玫瑰与白荆棘_世界书_V6.4.0'||b==='红玫瑰与白荆棘_世界书_V6.3.1完整版'||b==='红玫瑰与白荆棘_世界书_V6.3.1'||b==='红玫瑰与白荆棘_世界书_V6.3.0完整版'||b==='红玫瑰与白荆棘_世界书_V6.2.0完整版'||b==='红玫瑰与白荆棘_世界书_V6.2.0'||b==='红玫瑰与白荆棘_世界书_V6.1.0完整版'||b==='红玫瑰与白荆棘_世界书_V6.1.0'||b==='红玫瑰与白荆棘_世界书_V6.0.1完整版'||b==='红玫瑰与白荆棘_世界书_V6.0.1'||b==='红玫瑰与白荆棘_世界书_V6.0.0完整版'||b==='红玫瑰与白荆棘_世界书_V6.0.0'||b==='红玫瑰与白荆棘_世界书_V5.8.5完整版'||b==='红玫瑰与白荆棘_世界书_V5.8.5'||b==='红玫瑰与白荆棘_世界书_V5.8.4完整版'||b==='红玫瑰与白荆棘_世界书_V5.8.4'||b==='红玫瑰与白荆棘_世界书_V5.8.3完整版'||b==='红玫瑰与白荆棘_世界书_V5.8.3'||b==='红玫瑰与白荆棘_世界书_V5.8.2完整版'||b==='红玫瑰与白荆棘_世界书_V5.8.2'||b==='红玫瑰与白荆棘_世界书_V5.8.1完整版'||b==='红玫瑰与白荆棘_世界书_V5.8.1'||b==='红玫瑰与白荆棘_世界书_V5.8.0完整版'||b==='红玫瑰与白荆棘_世界书_V5.8.0'||b==='红玫瑰与白荆棘_世界书_V5.7.1完整版'||b==='红玫瑰与白荆棘_世界书_V5.7.1'||b==='红玫瑰与白荆棘_世界书_V5.7.0完整版'||b==='红玫瑰与白荆棘_世界书_V5.7.0'||b==='红玫瑰与白荆棘_世界书_V5.6.0完整版'||b==='红玫瑰与白荆棘_世界书_V5.6.0'||b==='红玫瑰与白荆棘_世界书_V5.5.0完整版'||b==='红玫瑰与白荆棘_世界书_V5.5.0'||b==='红玫瑰与白荆棘_世界书_V5.4.1完整版'||b==='红玫瑰与白荆棘_世界书_V5.4.1'||b==='红玫瑰与白荆棘_世界书_V5.4.0完整版'||b==='红玫瑰与白荆棘_世界书_V5.4.0'||b==='红玫瑰与白荆棘_世界书_V5.3.1完整版'||b==='红玫瑰与白荆棘_世界书_V5.3完整版';})||bs.find(function(b){return b==='红玫瑰与白荆棘_世界书_V5.2完整版'||b==='红玫瑰与白荆棘_世界书_V5.1完整版'||b==='红玫瑰与白荆棘_世界书_V5.0.3完整版'||b==='红玫瑰与白荆棘_世界书_V5.0.2完整版'||b==='红玫瑰与白荆棘_世界书_V5.0.1完整版'||b==='红玫瑰与白荆棘_世界书_V5.0完整版';})||bs.find(function(b){return typeof b==='string'&&b.indexOf('红玫瑰与白荆棘')!==-1;});if(f)book=f;}}catch(e){}}
if(!book)book='红玫瑰与白荆棘_世界书_V8.6.2完整版';
var td=cfg.lv<=4?'新手与普通佣兵阶段':cfg.lv<=14?'精锐冒险者阶位':cfg.lv<=29?'区域强者与统领阶位':cfg.lv<=49?'霸主与王庭巅峰':'灭国级传说与神话存在',sr=[];
var isTrueDragon=/龙/.test(cfg.race)&&!/亚龙|飞龙|地行龙|龙之子|半龙人/.test(cfg.race);
if(monsterRe.test(cfg.race))sr.push('【魔物开局】人类城镇与教廷默认敌视猎杀，须伪装潜行或走黑市/吞晶进化。');
else if(demiMonsterRe.test(cfg.race))sr.push('【魔物裔开局】教廷视作异端，罗布尔及魔境边缘可正常活动。');
else if(/魔王/.test(cfg.race))sr.push('【魔王位格】与莫甘娜并立深渊共主，魔族敬畏、教廷最高警戒。');
else if(merfolkRe.test(cfg.race))sr.push('【人鱼开局】海渊公主塞壬娜亲孕子嗣，上岸擦干化腿（离水超24h须补水）。');
if(/星穹星裔|星裔|星民/.test(cfg.race))sr.push('【苍穹星裔开局】三千米高空四百年绝尘圣域【星陨悬庭】守星遗民，奉星母塞勒涅为尊，擅琉璃晶翼浮空与星辉法术（初降大陆地面高重力区易腿软反差）。');
if(/浮绒云羊|云羊/.test(cfg.race))sr.push('【浮绒云羊开局】星陨悬庭七浮岩【云牧草甸】软萌云牧女仆，受星母塞勒涅庇护，擅云绒治愈、泡云顶星露茶与烘焙舒芙蕾松饼。');
if(/绯铃角魔/.test(cfg.race))sr.push('【绯铃角魔开局】栖居【绯铃花海·晨露牧风原】，现存同族皆为听风花孕纯女（生理兼容异族胎生）；若以男性降临绝无支配特权，同族仅会好奇围观你的角、耳与金铃。');
if(isDragonChild(cfg.race)){
var _dcH=(cfg.job==='圣·龙之子'),_dcAb=/深渊魔龙/.test(cfg.race);
sr.push('【双源龙之子开局（无父系·完璧母系无垢凝卵）】独立无分支职业「'+cfg.job+'」，全兵器免跨职，随级进化五阶贴肤龙鳞皮肤甲（含帅气龙角战盔，可叠穿人甲），可展实体半龙翼低空掠行（不可飞登3000米浮空岛），食量三倍大胃王。'+(_dcAb?(_dcH?'【圣渊悖论】完璧女深渊魔龙诺克蒂娅心血与坠渊太古圣芒共鸣所诞，左眼纯白圣金·右眼深渊血黑，人龙两界初见戒备审视，凭实绩逆转风评。':'由完璧女深渊魔龙诺克蒂娅无垢凝卵所诞，深渊龙威与人心并存。'):(_dcH?'享人族圣裔至高待遇（圣龙裔尊位+赐封庄园）与极北龙庭长辈虽嗔怪龙母却暗中溺爱的双界团宠地位，可双持帝国庄园与极北龙巢！':'人龙两界皆当自家孩子看待，龙庭长辈对完璧龙母无奈嗔怪却百般护短，人族亦以贵胄相待。')));
}
if(isTrueDragon)sr.push('【真龙血脉】可自由切换人形与完全体巨龙（龙化切五阶龙鳞/龙爪与巨龙技）。');
if(isWyvRace(cfg.race))sr.push('【亚龙体制】可开口说人话的智慧龙裔，走五阶龙爪/龙鳞与血脉技能树（禁人类六职与人甲），Lv.30+于陨龙圣崖完成试炼可觉醒为纯血真龙。');
if(isTrueDragon&&((cfg.baseJob||cfg.job)==='龙骑士'||(cfg.mounts.length&&/亚龙|飞龙|地行龙/.test(cfg.mountName||''))))sr.push('【真龙叛徒】骑乘亚龙遭极北龙庭追杀（龙族声望-100）。');
if(route==='mermaid'&&!merfolkRe.test(cfg.race))sr.push('【海域定情】获纯血人鱼呼吸祝福，可自由潜入海底人鱼宫殿。');
if(route==='racial')sr.push('【本族秘境】降临'+op.place+'，首轮充分演绎本族风情。');
if((cfg.baseJob||cfg.job)==='圣·龙骑士')sr.push('【圣·龙骑士】4倍经验，对魔族/不死/深渊+35%伤，龙庭宿敌(-85)。');
else if((cfg.baseJob||cfg.job)==='龙骑士')sr.push('【龙骑士】2倍经验，龙族天然敌视。');
else if(isHolyJob(cfg.baseJob||cfg.job))sr.push('【圣职者】3倍经验，对魔族/不死/深渊+35%伤。');
else if(cfg.mounts.length&&/亚龙|飞龙|地行龙/.test(cfg.mountName||''))sr.push('【见习驯龙手】已驯亚龙【'+cfg.mountName+'】（常规不可化形，唯Lv.30+经陨龙圣崖试炼可逆命觉醒），龙族厌恶。');
else if(cfg.mounts.length)sr.push('【战马坐骑】已配备带马铠与独立马鞍的【'+cfg.mountName+'】（战斗 V3.21.0 支持骑乘与人骑合击）。');
if(cfg.partners.length||cfg.allies.length){sr.push('【真龙伴侣】纯血真龙【'+(cfg.partnerName||cfg.allyName)+'】入/伴侣栏（禁入/坐骑栏），享75%援护与托翼之礼。');if(cfg.customDragon){sr.push('【自捏契约真龙龙娘档案】姓名：'+cfg.customDragon.shortName+'｜血脉：'+cfg.customDragon.blood+'｜表观年龄：'+cfg.customDragon.age+'｜职业：Lv.'+cfg.customDragon.lv+' '+cfg.customDragon.job+'｜外貌：'+cfg.customDragon.look+'｜性格与羁绊：'+cfg.customDragon.pers+'（严格按此原创龙娘人设互动，切勿混同艾丝特尔）。');}}
if(route==='bloodslave')sr.push('【苍月血契】烙有【苍月留香印】（脱战日灼减半8%/10m，顺从品血日获8%EXP），可走初拥/反客/破契线。');
if(route==='voyage')sr.push('【远洋航海】自东海启航，可改船、结周航运利并探外海秘境。');
if(route==='venizia')sr.push('【镜海白城】自跨洋水城维涅齐亚启程，享假面豁免、跨洋套利与双轨星隙客船往返艾大陆。');
if(route==='desert')sr.push('【赤沙跑商】自沙棘驿驼铃镇启程，随雅斯敏纵横荒漠五村、绿洲水权商盟与高利海陆商道。');
if(route==='inferno')sr.push('【炽渊炼狱】降临红黑灰暗里世界【灰烬熔炉大城】，遵循《赤曜血典》与赤狱禁离铁律；可泡炭渊赤泉、千炉铸【狱】神兵、打赤血斗技场、攻略赤狱女王赫卡蒂娅或突破封锁踏足表界！');
if(isInfernoRace(cfg.race,cfg.job))sr.push('【下界显性体征铁律】自带无法用普通兜帽遮盖的炼狱体征：表界人族全境（除罗布尔，及维涅齐亚戴假面商约外）见而诛之（初始人族声望 -70、禁帝国官职与帝国庄园）；对表界大陆魔族自带太古血脉压制（见者敬畏臣服、战斗增伤+35%/+50%并挂畏惧-20%）；生来狠克圣裔与机械天使（免疫破魔、碎盾+50%、蚀愈-35%/-45%、渎圣增伤+22%/+28%）！');
if(route==='prison')sr.push(/刑官|缉捕|典狱/.test(cfg.title||'')?'【铁棘塔双典狱长共治】玩家出任帝国刑狱缉捕官职，与总狱长卡珊德拉侯爵分工共治（她主内狱防务与终审，你主全境缉拿逃犯、押解与狱中提审管教惩罚）。':'【铁棘重刑狱】女狱长卡珊德拉看守，私物封证物室，可翻案/保释/越狱。');
var isPlHunter=isWitcherRole(cfg.race,cfg.baseJob||cfg.job,cfg.items.join(' ')+' '+cfg.bio+' '+(cfg.offhand||''));
if(vampRe.test(cfg.race))sr.push('【绯红血族】独立血爵与血奴栏；06–18h露天直射阳光触发烈日灼烧，禁吸同类血。');
if(/梦魇/.test(cfg.race))sr.push('【梦魇】22–05h可入梦噬梦获EXP（日限2梦）。');
if(isPlHunter)sr.push('【猎魔人（原暗夜血猎）】2倍经验 · 青草银血变异免血奴感染、与圣职硬互斥；主手背负钢/银双剑（0回合自由切换不占副手），副手装备法印徽记消耗⚡活力施放五印（伊格尼/昆恩/阿尔德/亚登/亚克席），拥有🔴肾上腺素（剑击攒点、愤怒掌控代蓝、不死之身救命）与🧪魔药毒性系统（燕子/雷霆/褐枭/白蜂蜜/猎魔剑油），Lv.5起可择狼/猫/狮鹫/熊四大学派。');
if(beastBodyRe.test(cfg.race)&&!isTrueDragon)sr.push('【纯兽躯/元素】维持原生非人躯体，随阶自动映射品阶武装。');
if(isPuppeteer(cfg.race))sr.push('【傀儡术士】纯血替身流（与圣职硬互斥）；傀儡态继承全数值与职业技但全伤-50%、禁用行囊；真身留原地禁职业技；傀儡碎裂免死但扣本体50%血蓝并进入24h虚弱CD(-25%伤)。');
if(/暗精灵/.test(cfg.race))sr.push('【幽暗地渊·暗精灵】冷瓷玉肌银发红紫眸绝美母系氏族，源自黑曜蕈城，与地表森精灵有千年世仇；白昼强光微眩（薄纱兜帽可蔽），可通过黑曜蕈城幽影祭坛或黑市星盘认证职业。');
if(/男魅魔/.test(cfg.race)||(/魅魔/.test(cfg.race)&&/男|少年|青年|俊美/.test(cfg.bio||'')))sr.push('【罕世男魅魔·绝对支配】打破魅魔族千年单性产卵传统，唤醒全族女魅魔隐性男性依赖基因，在魅魔一族中享有绝对支配权与交配权，同族女魅魔初始默认好感≥80/100！');
if(/人马/.test(cfg.race))sr.push('【苍风圣原·人马族】高傲独立的风灵演化智慧族群，绝不认凡马为同脉（禁入/坐骑栏），与圣辉帝国签《青铜铁蹄界约》武装中立；擅长长矛/马蹄/马铠与独立马鞍槽。');
if(/男人马/.test(cfg.race)||(/人马/.test(cfg.race)&&/男|少年|青年|俊美|雄/.test(cfg.bio||'')))sr.push('【罕世男人马·风王备选领袖】流淌百年一遇的金鬃风王血脉，打破圣泉单性诞驹局限，被苍风圣原全族奉为下任领袖备选，备受大族长希波吕忒与全族女战士呵护爱戴并执掌血脉繁衍大权！');
if(cfg.crafts.length)sr.push('【工艺胸徽】左胸佩戴【'+cfg.craftBadge+'】（'+cfg.crafts.join('、')+'）。');
if(el('pHardMode')&&el('pHardMode').checked)sr.push('【困难模式已激活】已启用世界书常驻条目「困难模式」（UID 676）：严禁安排宝宝巴士式同级送菜敌人，须按区域生态常态呈现多敌协同与越阶强敌挑战。');
_syncCustomCharName(cfg.name||'');
var lines=['【旅者初始档案 · 开局最高优先级设定】','- 姓名/称号：'+(cfg.name||'沿用 {{user}} 人设卡设定'),'- 种族血脉：'+cfg.race,'- 初始等级：Lv.'+cfg.lv+'（'+td+'）｜生命上限：'+cfg.hp+'｜魔力上限：'+cfg.mp,'- 认证职业：'+cfg.job+'｜爵位尊位：'+cfg.title+'｜初始武器：'+cfg.weapon+(cfg.offhand&&cfg.offhand!=='无'?('｜初始副手：'+cfg.offhand):'')+'｜初始防具：'+cfg.armor+(/人马/.test(cfg.race)?('｜专属马铠：'+cfg.barding):'')+(cfg.acc&&cfg.acc!=='无'?('｜初始饰品：'+cfg.acc):''),
'- 初始不动资产（/不动资产栏）：'+(cfg.estates&&cfg.estates.length?cfg.estates.map(function(x){return String(x).split('{')[0];}).join('、'):(cfg.estateName||'无')),
'- 初始周边邻领（/邻领栏）：'+(cfg.neighbors&&cfg.neighbors.length?cfg.neighbors.map(function(x){return x.split('{')[0];}).join('、'):'无'),
'- 初始伴侣（/伴侣栏）：'+(cfg.partnerName||'无'),
'- 初始同行队友（/队友栏）：'+(cfg.allyName||'无'),
'- 初始随侍仆从（/仆从栏）：'+(cfg.servants&&cfg.servants.length?cfg.servants.map(function(x){return String(x).split('{')[0];}).join('、'):(cfg.servName||'无')),
'- 初始奴隶/血奴（/奴隶栏）：'+(cfg.slaves&&cfg.slaves.length?cfg.slaves.map(function(x){return String(x).split('{')[0];}).join('、'):'无'),'- 先天资质与专长：'+(cfg.feats&&cfg.feats.length?cfg.feats.join('、'):'无（可通过游历拜师/奇遇搜集）'),'- 初始技能：'+cfg.skills.join('、'),'- 初始坐骑（/坐骑栏）：'+(cfg.mountName||'无'),'- 工艺副职（胸前胸徽）：'+(cfg.crafts.length?(cfg.crafts.join('、')+'｜佩戴【'+cfg.craftBadge+'】'):'无'),'- 初始财富：'+cfg.gold+' 金币 '+cfg.silver+' 银币','- 初始声望：人族【'+tier(cfg.repH)+' ('+cfg.repH+')】｜龙族【'+tier(cfg.repD)+' ('+cfg.repD+')】｜魔族【'+tier(cfg.repM)+' ('+cfg.repM+')】｜商界【'+tier(cfg.repC||0)+' ('+(cfg.repC||0)+')】｜炼狱【'+tier(cfg.repI||0)+' ('+(cfg.repI||0)+')】','- 降临起点：'+op.place+'（'+op.time+'）','- 初始行囊：'+(cfg.items.length?cfg.items.join('、'):'空'),'- 外貌、来历与特殊设定：'+(cfg.bio||'无额外补充，按对应种族降临者处理。'),'【强制规则】一律以本档案与首楼初始变量为准，NPC态度须严格匹配旅者的种族、等级、职业、爵位/圣裔尊位、领地或商行不动资产、契约真龙/仆从/坐骑、胸徽、五维声望（人族/龙族/魔族/商界/炼狱）及玩家人设卡中的既有关系。'].concat(sr);
var cmt='[档案] 旅者初始设定',newTxt=lines.join('\n');
var isMatchArchive=function(e){if(!e)return false;var nm=String(e.comment||e.name||'');return nm===cmt||nm.indexOf('旅者初始设定')!==-1||nm.indexOf('旅者初始档案')!==-1;};
try{
var list=await ge(book);
if((!Array.isArray(list)||!list.length)&&gl){
var bs2=await gl();
if(Array.isArray(bs2)){for(var bi=0;bi<bs2.length;bi++){if(bs2[bi]!==book&&typeof bs2[bi]==='string'&&bs2[bi].indexOf('红玫瑰与白荆棘')!==-1){var l2=await ge(bs2[bi]);if(Array.isArray(l2)&&l2.some(isMatchArchive)){book=bs2[bi];list=l2;break;}}}}
}
var ex=Array.isArray(list)?list.find(isMatchArchive):null;
try{window.__eldLastWbTxt=newTxt;}catch(e){}
try{var twW=getTopW();if(twW&&twW.__eldFateVault&&typeof twW.__eldFateVault.writeWbArchive==='function'){var rW=await twW.__eldFateVault.writeWbArchive(newTxt);if(rW&&rW.ok)return true;}}catch(eW){}
function _pS(x){var o=Object.assign({},x);o.content=newTxt;if('enabled' in o||!('disable' in o))o.enabled=true;if('disable' in o)o.disable=false;if(o.strategy&&typeof o.strategy==='object'){o.strategy=Object.assign({},o.strategy,{type:'constant',keys:[]});o.recursion=Object.assign({prevent_incoming:false,delay_until:null},o.recursion||{},{prevent_outgoing:true});}else{o.constant=true;o.type='constant';o.prevent_recursion=true;o.preventRecursion=true;if(o.recursion&&typeof o.recursion==='object')o.recursion=Object.assign({},o.recursion,{prevent_outgoing:true});}return o;}
var uwS=getApi('updateWorldbookWith');
if(ex){
var merged=_pS(ex);
if(uwS){try{await uwS(book,function(ents){return ents.map(function(x){return x.uid===ex.uid?_pS(x):x;});});return true;}catch(e0){}}
if(se){try{await se(book,[merged]);return true;}catch(e1){}}
if(ul){try{await ul(book,function(ents){return ents.map(function(x){return x.uid===ex.uid?_pS(x):x;});});return true;}catch(e2){}}
if(re_wb&&Array.isArray(list)){await re_wb(book,list.map(function(x){return x.uid===ex.uid?merged:x;}));return true;}
}else if(ce){await ce(book,[{comment:cmt,name:cmt,keys:[],key:[],content:newTxt,enabled:true,disable:false,constant:true,type:'constant',prevent_recursion:true,preventRecursion:true,recursion:{prevent_incoming:false,prevent_outgoing:true,delay_until:null},position:'before_char',insertion_order:12,order:12}]);return true;}
return false;
}catch(e){return false;}
}
el('startBtn').onclick=async function(){
tryStartOpeningBgm();
try{var _hmStart=!!(el('pHardMode')?el('pHardMode').checked:_getHardModeOn());await _setHardModeOn(_hmStart,true);}catch(e){}
var _spRace0=el('pRace').value.trim()||'纯血人族';
if(isSpiritRace(_spRace0)){
var btnSp=el('startBtn');btnSp.disabled=true;msg('正在铭刻纯灵体降临档案...');
var _isAngS=/机械天使/.test(_spRace0);
var _spNm=(el('pName').value.trim())||(_isAngS?'未名机械天使':'未名灵体恶魔');
_syncCustomCharName(el('pName').value.trim());
var _spBio=(el('pBio').value.trim())||'初临艾尔德兰的无主纯灵体，正于 72 小时离体倒计时内寻觅此生唯一宿主。';
var _spHl=getRacialHomeland(_spRace0,'未认证');
var _spPlace=_spHl.place,_spTime=_spHl.time+' · 晴';
if(route==='robul'){_spPlace='灰色镇罗布尔 · 断矛酒馆屋梁阴影';_spTime='银辉纪元412年11月7日(周日) · 17:40 · 阴';}
else if(route==='holy'){_spPlace='圣都外围 · 大圣堂青铜钟楼顶';_spTime='银辉纪元412年11月9日(周二) · 06:30 · 晨雾';}
else if(route==='demon'){_spPlace='永夜魔境 · 夜宴王都暗影集市上空';_spTime='银辉纪元412年11月6日(周六) · 22:15 · 永夜微雾';}
else if(route==='custom'){_spPlace=(el('pCustPlace')&&el('pCustPlace').value.trim())||_spPlace;_spTime=(el('pCustTime')&&el('pCustTime').value.trim())||_spTime;}
var _spBadge=(_isAngS?'⚙️ ':'😈 ')+_spNm+'（'+(_isAngS?'机械天使':'灵体恶魔')+'·未附身·离体倒计时72h/72h）';
var _spWbLines=[
'【旅者初始档案 · 纯灵体伪附身开局（最高优先级设定）】',
'- 灵体姓名/称号：'+_spNm,
'- 种族本质：'+_spRace0+'（纯灵体 · 未附身无攻击力 · 不可见不可触 · 离体极限存活 72 小时）',
'- 当前状态：未附身（一切等级/职业/血蓝/武器/防具/财富/声望/资产均待附身后全方位继承此生唯一被附身者）',
'- 显形与共鸣铁律：附身后立刻脱离 72h 倒计时；Lv.1–9 仅寄宿低语，Lv.10–29 可短暂投影，Lv.30+ 可在宿主身侧常驻肉身（专有好感 ≥60 可心念召唤/召回，解锁 60/80/100 档武器自适应合体技；远离宿主百米强制拉回，本源永不断）',
'- 降临起点：'+_spPlace+'（'+_spTime+'）',
'- 外貌、性格与来历：'+_spBio,
'【强制规则】附身前严禁赋予旅者物理攻击能力或让普通人直接看见/触碰旅者，须严格推进 72 小时离体存活倒计时，并描写旅者在降临地物色理想宿主、低语试探缔结契约的过程；一旦附身成功，下一轮起 28 行 [StatusPanel] 全面改为展示继承后的唯一宿主面板，并在 /灵体 栏追踪宿主专有好感！'
].join('\n');
try{window.__eldLastWbTxt=_spWbLines;}catch(e){}
try{var twSp=getTopW();if(twSp&&twSp.__eldFateVault&&typeof twSp.__eldFateVault.writeWbArchive==='function')await twSp.__eldFateVault.writeWbArchive(_spWbLines);else if(typeof _ccWriteArchEntry==='function')await _ccWriteArchEntry(_spWbLines);}catch(e){}
var _spPlate=makePlate(_isAngS?'圣 枢 降 临':'深 渊 渗 入',_isAngS?'机 械 天 使 · 72h 寻 主':'灵 体 恶 魔 · 72h 寻 主',(_spTime.split(' · ')[1]||'08:30'),(_spTime.split(' · ')[0]||'银辉纪元412年11月7日'),_spPlace.split(' · ').slice(-1)[0]||'现世');
var _spOpenTxt=_spPlate+'\n\n'+(_isAngS
?'清冷精密的圣银以太光尘在半空无声汇聚——作为刚降临艾尔德兰的纯灵构【机械天使】「'+_spNm+'」，此刻的你没有血肉之躯、没有任何攻击能力，也无法被尘世凡人看见或触碰。灵核深处亮起冰蓝色的 72:00:00 离体消散倒计时：三天之内，你必须寻得一位契合的活体宿主在耳畔低语缔结伪附身契约，方能继承其生命与战力存续现世。\n\n你静静浮游在【'+_spPlace+'】上方，微光视野扫过下方熙攘人潮与隐约流转的善恶执念——该向谁递出你的第一声秩序低语？'
:'一缕极淡的黑紫深渊灵雾在阴影里无声凝形——作为潜入艾尔德兰的纯灵体【灵体恶魔】「'+_spNm+'」，此刻的你没有肉身、没有任何攻击力，凡人既看不见也摸不到你。灵核里猩红的 72:00:00 离体倒计时正无声跳动：三天之内，你必须挑中一位执念深重或有趣极了的活体宿主低语诱契，方能继承其面板在现世兴风作浪。\n\n你倒悬在【'+_spPlace+'】的暗影高处，玩味地嗅着下方众生溢散的欲望、不甘与野心——先挑哪一颗有趣的灵魂下嘴？');
var _spInitObj={"$meta":{"strictSet":true},"时间":_spTime,"所在地":_spPlace,"等级":0,"经验":0,"升级所需":0,"生命":{"当前":0,"上限":0},"魔力":{"当前":0,"上限":0},"种族":_spRace0,"职业":"待继承（未附身）","爵位":"待继承（未附身）","武器":"待继承（未附身）","防具":"待继承（未附身）","马铠":"无","饰品":"待继承（未附身）","技能":["【纯灵】耳畔低语与择主缔契(0MP)"],"专长":[],"副职":[],"财富":{"金币":0,"银币":0},"声望":{"人族":0,"龙族":0,"魔族":0,"商界":0,"炼狱":0},"随身物品":[],"不动资产":[],"邻领":[],"伴侣":[],"队友":[],"仆从":[],"奴隶":[],"坐骑":[],"灵体":[_spBadge],"状态":"纯灵体·不可见不可触·72小时离体倒计时(72h/72h)·待择定唯一宿主","在场人物":[],"任务":["72小时内择定唯一宿主缔结伪附身契约{进度:0/1|奖励:脱离消散倒计时并继承宿主全套面板|委托人:灵核本能|详情:未附身无攻不可见不可触，超时溃散|期限:72小时内}"]};
var spO0='['+'StatusPanel]',spC0='['+'/StatusPanel]',ivO0='<'+'Initvar>',ivC0='<'+'/Initvar>';
var _spPanel=[spO0,'等级：Lv.0 · '+_spRace0+' · 待继承（未附身）','爵位：待继承（未附身）','生命：0 / 0（待继承·未附身）','魔力：0 / 0（待继承·未附身）','经验：0 / 0（待继承·未附身）','武器：待继承（未附身）','防具：待继承（未附身）','马铠：无','饰品：待继承（未附身）','技能：【纯灵】耳畔低语与择主缔契(0MP)','专长：待继承（未附身）','副职：待继承（未附身）','财富：待继承（未附身）','声望：待继承（未附身）','状态：纯灵体·不可见不可触·72小时离体倒计时(72h/72h)·待择定唯一宿主','所在：'+_spPlace,'时间：'+_spTime,'行囊：待继承（未附身）','不动资产：无','邻领：无','伴侣：无','队友：无','仆从：无','奴隶：无','坐骑：无','灵体：'+_spBadge,'在场人物：无','任务：72小时内择定唯一宿主缔结伪附身契约{进度:0/1|奖励:脱离消散倒计时并继承宿主全套面板|委托人:灵核本能|详情:未附身无攻不可见不可触，超时溃散|期限:72小时内}',spC0].join('\n');
var _spFinal=_spOpenTxt+'\n\n'+_spPanel+'\n\n'+ivO0+'\n'+JSON.stringify(_spInitObj,null,2)+'\n'+ivC0;
try{var mvuS=typeof Mvu!=='undefined'?Mvu:(window.parent&&window.parent.Mvu);if(mvuS&&typeof mvuS.replaceMvuData==='function')await mvuS.replaceMvuData({stat_data:_spInitObj},{type:'message',message_id:0});}catch(e){}
try{if(typeof window.__eldAutoSaveFate==='function')window.__eldAutoSaveFate();}catch(e){}
var scSp=getApi('setChatMessages');
if(scSp){
var twS2=getTopW();
try{if(window.parent&&window.parent!==window)window.parent.postMessage({type:'eld_rescan'},'*');if(twS2&&typeof twS2.__eldCoreScan==='function')twS2.setTimeout(twS2.__eldCoreScan,260);}catch(e){}
await scSp([{message_id:0,message:_spFinal}],{refresh:'affected'});
return;
}
msg('未检测到酒馆助手接口',true);btnSp.disabled=false;return;
}
var _a1=el('pAcc1')?el('pAcc1').value.trim():'',_a2=el('pAcc2')?el('pAcc2').value.trim():'',_ap1=getAccPart(_a1),_ap2=getAccPart(_a2);
if(_ap1&&_ap2&&_ap1===_ap2){msg('⚠️ 初始饰品壹与饰品贰同属【'+_ap1+'】部位，请更换其中一件不同部位饰品后再降临！',true);return;}
var btn=el('startBtn');btn.disabled=true;msg('正在铭刻档案...');
var lv=Math.max(1,Math.min(100,parseInt(el('pLv').value,10)||1)),job=el('pJob').value,raceVal=el('pRace').value.trim()||'纯血人族';
if(isObsidianRace(raceVal)){job='曜角太古真魔';el('pJob').value=job;}
else if(job==='曜角太古真魔'){job='未认证';el('pJob').value=job;}
if(isWyvRace(raceVal)){job='亚龙血脉';el('pJob').value=job;}
else if(job==='亚龙血脉'){job='未认证';el('pJob').value=job;}
if(isDragonChild(raceVal)){if(job!=='龙之子'&&job!=='圣·龙之子'){job='龙之子';el('pJob').value=job;}}
else if(job==='龙之子'||job==='圣·龙之子'){job='未认证';el('pJob').value=job;}
if(isHolyJob(job)&&isPuppeteer(raceVal)){job=job.replace(/^圣·/,'')||'战士';el('pJob').value=job;}
if(isHolyJob(job)&&job!=='圣·龙之子'&&!isPureHuman(raceVal)){raceVal='纯血人族';el('pRace').value='纯血人族';}
var isBBFinal=beastBodyRe.test(raceVal);
if(isBBFinal&&job==='龙骑士'){job='未认证';el('pJob').value=job;}
if(isWitcherBanRace(raceVal)&&job==='猎魔人'){job=vampRe.test(raceVal)?'刺客':'未认证';el('pJob').value=job;stripHunterForm();}
if(job!=='猎魔人'&&el('pOffhand')&&/法印|五印|狼派徽|猫派徽|狮鹫徽|熊派徽|猎魔徽记|法焦/.test(el('pOffhand').value))el('pOffhand').value='无';
clampNumericInputs(false);
var vit=calcVitals(lv,job,raceVal),rG=Math.max(0,Math.min(100000,parseInt(el('pGold').value,10)||0)),rS=Math.max(0,Math.min(99,parseInt(el('pSilver').value,10)||0));
if(lv>=4){var _msSub=getMilestoneSkills(lv,job,(lv>=5&&el('pBranch')&&!el('pBranch').disabled)?el('pBranch').value:'',raceVal);var _sk0=el('pSkills').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(Boolean);if(_sk0.length<=2){_msSub.forEach(function(s){if(_sk0.indexOf(s)===-1)_sk0.push(s);});el('pSkills').value=_sk0.join(', ');}}
var skList=el('pSkills').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(Boolean);
if(!skList.length)skList=[jobInnate[job]||'【基础】全力挥击(3MP)'];
var expReq=expMult(job,raceVal)*lv*lv,ci=isBBFinal?{list:[],badge:''}:getCraftInfo(),mk=isBBFinal?'':el('pMount').value;if(/人马/.test(raceVal)&&mk&&!isTrueDrgMountKey(mk))mk='';if(!isBBFinal&&(job==='龙骑士'||job==='圣·龙骑士')&&!mk)mk=(job==='圣·龙骑士'||/人马/.test(raceVal)?'estelle':'wyvern');var mo=(mk==='custom_dragon')?buildCustomDragonPartner():(mk&&mountMap[mk]?mountMap[mk]:null);
var canLairF=(monsterRe.test(raceVal)||demiMonsterRe.test(raceVal)||/堕落魔龙/.test(raceVal));
var selEstKeys=isBBFinal?(canLairF?getSelEstKeys().filter(function(k){return !!(estateMap[k]&&estateMap[k].isMonsterLair);}):[]):getSelEstKeys();
if(route==='bloodslave'&&(isHolyJob(job)||job==='猎魔人')){job=job==='猎魔人'?'刺客':(job.replace(/^圣·/,'')||'战士');vit=calcVitals(lv,job,raceVal);expReq=expMult(job,raceVal)*lv*lv;skList=skList.map(function(s){return s.indexOf('【圣技】')===0?(jobInnate[job]||'【战技】裂甲重斩(8MP)'):s;}).filter(function(it,i,a){return a.indexOf(it)===i;});}
var isTraitorF=isDragonTraitor(raceVal,job,mk);
var rawT=el('pTitle').value||'无',isHtrF=isWitcherRole(raceVal,job,(el('pItems').value||'')+' '+(el('pBio').value||'')+' '+(el('pOffhand')?el('pOffhand').value:'')),allowF=getAllowedTitles(raceVal,job,isHtrF,mk);
if(route==='estate'&&!selEstKeys.length&&(!isBBFinal||canLairF)){
var defK=(vampRe.test(raceVal)?'blood_manor':(isInfernoRace(raceVal,'')?'guild_cross':(canLairF?'monster_lair':(isDragonChild(raceVal)?(job==='圣·龙之子'?'holy_grant':'drg_cliff'):((isTrueDragon(raceVal)&&!isTraitorF&&!/堕落魔龙/.test(raceVal))?'drg_cliff':(!isPureHuman(raceVal)?'shop_mid':(isHtrF?'freehold_outland':(job==='圣·龙骑士'?'holydk_fort':(isHolyJob(job)?'holy_grant':'baron_west')))))))));
selEstKeys=[defK];
}
selEstKeys=selEstKeys.filter(function(k){
var m0=estateMap[k];if(!m0)return false;
if(route==='bloodslave'&&!isShopKey(k))return false;
if((k==='holy_grant'||k==='holydk_fort')&&!isHolyJob(job))return false;
if(k==='holydk_fort'&&job!=='圣·龙骑士')return false;
if(m0.isBloodCastle)return vampRe.test(raceVal);
if(m0.isDragonLair)return isDragonChild(raceVal)||(isTrueDragon(raceVal)&&!isTraitorF&&!/堕落魔龙/.test(raceVal));
if(m0.isMonsterLair)return canLairF;
if(m0.isRetailShop){if(isBBFinal)return false;if(isHardHostileHuman(raceVal)&&k!=='retail_pawn')return false;return true;}
if(k==='shop_mid'&&isHardHostileHuman(raceVal))return false;
if(m0.isShop||m0.isShip||m0.isPort||m0.isFreehold)return !isBBFinal;
return (isPureHuman(raceVal)||isDragonChild(raceVal))&&!isHtrF;
});
var ek=getPrimaryEstKey();if(!ek||selEstKeys.indexOf(ek)===-1)ek=selEstKeys[0]||'';
var isBcKey=selEstKeys.some(function(k){return !!(estateMap[k]&&estateMap[k].isBloodCastle);});
var landImpKey=selEstKeys.find(function(k){return !!(estateMap[k]&&!isShopKey(k)&&!estateMap[k].isBloodCastle&&!estateMap[k].isDragonLair&&!estateMap[k].isMonsterLair);})||'';
var titleVal=allowF.indexOf(rawT)!==-1?rawT:(job==='圣·龙之子'?'圣龙裔尊位（凌驾世俗百爵）':isHolyJob(job)?'圣裔尊位（凌驾世俗百爵）':(vampRe.test(raceVal)?'吸血鬼·新裔':'无'));
if(/男人马/.test(raceVal))titleVal='风王备选领袖';
if(isBcKey&&vampRe.test(raceVal)&&(titleVal==='无'||titleVal==='吸血鬼·新裔'))titleVal='吸血鬼男爵';
else if(landImpKey&&!isHolyJob(job)&&(titleVal==='无'||titleVal==='荣誉骑士'))titleVal=(landImpKey==='count_inner'?'伯爵':(landImpKey==='viscount_mid'?'子爵':'男爵'));
var initItems=el('pItems').value.split(/[,，、]/).map(function(s){return s.trim();}).filter(Boolean);
var drgTVal=(isDragonChild(raceVal)&&el('pDrgTitle'))?el('pDrgTitle').value.trim():'';
if(drgTVal&&titleVal.indexOf(drgTVal)===-1){
titleVal=(titleVal==='无')?drgTVal:(titleVal.replace(/（凌驾世俗百爵）/,'')+' · '+drgTVal);
}
var offVal=(el('pOffice')&&!el('pOffice').disabled)?el('pOffice').value.trim():'';
if(offVal&&(isPureHuman(raceVal)||isDragonChild(raceVal))&&!isHolyJob(job)&&!isHtrF){
var baseT=(titleVal==='无'||titleVal.indexOf('无爵')===0)?'无爵':titleVal;
titleVal=baseT+' · '+offVal;
var offBadge=/刑官|缉捕|典狱/.test(offVal)?'【官徽·铁棘黑铁缉捕令】':(/度支/.test(offVal)?'【官徽·度支司金秤算尺徽】':(/典仪/.test(offVal)?'【官徽·典仪院金鸢尾礼杖徽】':(/审计/.test(offVal)?'【官徽·审计署星轨魔导印】':(/书吏|检控|枢密/.test(offVal)?'【官徽·检控司白石天平印】':'【官徽·帝国白狮骑士章】'))));
if(initItems.indexOf(offBadge)===-1)initItems.unshift(offBadge);
}
if(route==='bloodslave'){
if(!/血奴|血族|吸血鬼/.test(raceVal)){raceVal='吸血鬼·低阶血奴（原：'+raceVal+'）';titleVal='吸血鬼·低阶血奴';}
else if(titleVal==='无'||titleVal==='圣裔尊位（凌驾世俗百爵）')titleVal=/血奴/.test(raceVal)?'吸血鬼·低阶血奴':'吸血鬼·新裔';
initItems=initItems.filter(function(s){return !/猎魔人|猎魔徽|血猎|狩魔人|绯月狩王|见习夜哨/.test(s);});
if(initItems.indexOf('苍月古堡银匙')===-1)initItems.unshift('苍月古堡银匙');
if(initItems.indexOf('黑蕾丝遮阳伞')===-1)initItems.push('黑蕾丝遮阳伞');
if(skList.indexOf('【咒术】猩红血爪(8MP)')===-1)skList.push('【咒术】猩红血爪(8MP)');
if(el('pWeapon')&&/猎血秘银|银弹手铳|银链缚蝠|猎魔钢剑|猎魔银剑|猎魔双剑|湖女/.test(el('pWeapon').value))el('pWeapon').value='空手';
if(el('pWeapon2'))el('pWeapon2').value='无';
if(el('pOffhand')&&/法印|五印|狼派徽|猫派徽|狮鹫徽|熊派徽|猎魔徽记|法焦/.test(el('pOffhand').value))el('pOffhand').value='无';
['pWeapon','pArmor'].forEach(function(gid){var ge0=el(gid);if(!ge0)return;var gv=parseGearVal(ge0.value);if(gv.enchs.length){var ce=gv.enchs.filter(function(ek){return !/银辉蚀血|炽昼封蝠|破魔/.test(ek);});if(ce.length!==gv.enchs.length)ge0.value=gv.tier+gv.base+(ce.length?'（'+ce.join('·')+'）':'');}});
skList=skList.filter(function(s){return !/圣光破魔刃|银辉蚀血斩|炽昼锁蝠光|炽昼驱影环|银刃封血斩/.test(s);});
}
var adaptedObjs=selEstKeys.map(function(k){return {k:k,o:adaptAssetForRace(estateMap[k],raceVal)};}).filter(function(x){return !!x.o;});
var primItem=adaptedObjs.find(function(x){return x.k===ek;})||adaptedObjs[0]||null;
var eo=primItem?primItem.o:null;
var estates=[],neighbors=[],servants=[],seenNbr={},seenSv={};
adaptedObjs.forEach(function(item){
var ao=item.o;
estates.push(ao.s);
if(Array.isArray(ao.nbrs)){
ao.nbrs.forEach(function(nb){
var nKey=String(nb).split('{')[0].trim();
if(nKey&&!seenNbr[nKey]){seenNbr[nKey]=1;neighbors.push(nb);}
});
}
if(ao.sv){
var sKey=String(ao.sv).split('{')[0].trim();
if(sKey&&!seenSv[sKey]){
seenSv[sKey]=1;
var isPrim=(item===primItem&&(route==='estate'||route==='vamplord'));
servants.push(setPres(ao.sv,isPrim?'在场':'不在场('+ao.n+')'));
}
}
});
(function(){
if(!estates.length)return;
clampNumericInputs(false);
var _repC0=Math.max(-100,Math.min(100,parseInt(el('pRepC')?el('pRepC').value:0,10)||0));
var _hasL=estates.some(function(x){return /(?:领民|人口|领地人口|庄园人口|居民|庄户|农户|人数|民心|粮储|内法|采血领民|供血仆|龙威|魔威|魔仆|巢规|自治法|自由自治领|自由王城|血律)[：:]/.test(x);});
var _shpRaw=estates.find(function(x){return /(?:雇员|商誉|商规)[：:]/.test(x);})||'';
var _hasS=!!_shpRaw,_shpNm=_shpRaw?_shpRaw.split('{')[0].trim():'';
var _hasSea=estates.some(function(x){return /(?:船体|船员|船规)[：:]/.test(x);});
var _hasP=estates.some(function(x){return /(?:泊位|港誉|港建|港规)[：:]/.test(x);});
function _fm(sil){sil=Math.max(0,Math.floor(sil));var g=Math.floor(sil/100),s=sil%100;return g>0?(g+'金'+(s>0?s+'银':'')):(s+'银');}
function _pm(t){var gm=String(t||'').match(/(\d+)\s*金/),sm=String(t||'').match(/(\d+)\s*银/);return (gm?parseInt(gm[1],10)*100:0)+(sm?parseInt(sm[1],10):0);}
estates=estates.map(function(es){
if(/门店[·•]|店长[：:]|货源[：:]/.test(es)){
if(_hasS&&_shpNm&&es.indexOf('货源:本地散批')!==-1){
var _grM=es.match(/周营业额:(\d+)金/),_oldGr=_grM?parseInt(_grM[1],10):55,_newGr=Math.round(_oldGr*1.12),_cogs=Math.round(_newGr*0.441),_tax=/典当|黑市/.test(es)?0:Math.round(_newGr*0.08),_newNt=_newGr-_cogs-_tax;
return es.replace('货源:本地散批','货源:商行直供('+_shpNm+')').replace(/周营业额:\d+金/,'周营业额:'+_newGr+'金').replace(/周净利:-?\d+金/,'周净利:'+_newNt+'金');
}
return es;
}
var kd=/泊位[：:]|港誉[：:]|港建[：:]/.test(es)?'prt':(/船体[：:]|船员[：:]|船规[：:]/.test(es)?'sea':(/魔威[：:]|魔仆[：:]|巢规[：:]|魔窟[：:]/.test(es)?'lair':(/龙威[：:]|巢律[：:]/.test(es)?'drg':(/采血领民[：:]|血律[：:]/.test(es)?'bld':(/雇员[：:]|商誉[：:]|商规[：:]/.test(es)?'shp':(/自治法[：:]|自由自治领/.test(es)?'free':'est'))))));
var isH=(kd==='est'||kd==='drg')&&/圣赐|圣辉|圣焰|教廷|圣阶|双界龙庭/.test(es);
var isIP=(kd==='prt')&&/帝国特许|帝国港|圣火港|潮风港|银锚湾|蔚蓝港|银帆/.test(es)&&!/荒湾|法外|自由荒湾|碎星|赤礁|沉雾|断锚/.test(es);
var bizM=(kd==='shp'||kd==='sea'||kd==='prt')?(_repC0>=80?1.15:(_repC0>=50?1.08:1.0)):1.0;
var synM=1.0;if(_hasL&&_hasS&&(kd==='est'||kd==='free'||kd==='drg'||kd==='bld'||kd==='lair'||kd==='shp'))synM*=1.15;if(_hasS&&_hasSea&&kd==='sea')synM*=1.20;if(_hasP&&_hasS&&(kd==='prt'||kd==='shp'))synM*=1.15;
var mul=bizM*synM;if(Math.abs(mul-1)<0.001)return es;
return es.replace(/收支[：:]入([^\-]+)-出([^=]+)=净([+-]?[^|}]+)/,function(all,gS,eS){
var oldG=_pm(gS),oldE=_pm(eS),taxR=(kd==='free'||kd==='lair'||kd==='sea'||(kd==='prt'&&!isIP))?0:(kd==='prt'?0.10:(isH?0.05:(kd==='est'?0.10:0.05)));
var oldTax=Math.round(oldG*taxR),fixedExp=Math.max(0,oldE-oldTax);
var newG=Math.round(oldG*mul),newTax=Math.round(newG*taxR),newE=fixedExp+newTax,newN=newG-newE;
return '收支:入'+_fm(newG)+'-出'+_fm(newE)+'=净'+(newN>=0?('+'+_fm(newN)):('-'+_fm(Math.abs(newN))));
});
});
})();
var slaves=[];
if(route==='vamplord'&&!vampRe.test(raceVal)){route='estate';if(!eo){eo=adaptAssetForRace(isPureHuman(raceVal)?estateMap.baron_west:estateMap.shop_mid,raceVal);estates=[eo.s];}}
if(route==='vamplord'){if(!eo||!eo.isBloodCastle){eo=adaptAssetForRace(estateMap.blood_manor,raceVal);if(estates.indexOf(eo.s)===-1)estates.unshift(eo.s);(eo.nbrs||[]).forEach(function(nb){var nKey=String(nb).split('{')[0].trim();if(nKey&&!seenNbr[nKey]){seenNbr[nKey]=1;neighbors.push(nb);}});}servants=[selinaServStr,baalServStr,veirServStr];slaves=[aileenSlaveStr];}
var isWardenP=(route==='prison'&&/刑官|缉捕|典狱/.test(titleVal));
var partners=(mo&&mo.kind==='partner')?[setPres(mo.s,(route==='prison'&&!isWardenP)?'不在场(铁棘塔外风暴云层)':'在场')]:[];
var allies=(mo&&mo.kind==='ally')?[setPres(mo.s,route==='prison'?'不在场(铁棘塔外)':'在场')]:[];
var mounts=(mo&&mo.kind==='mount')?[setPres(mo.s,route==='prison'?'不在场(东海礁岩暗处)':'在场')]:(route==='vamplord'?[nightSteedStr]:[]);
var repHVal=Math.max(-100,Math.min(100,parseInt(el('pRepH').value,10)||0));
var repMVal=Math.max(-100,Math.min(100,parseInt(el('pRepM').value,10)||0));
var repCVal=Math.max(-100,Math.min(100,parseInt(el('pRepC')?el('pRepC').value:0,10)||0)); var repIVal=Math.max(-100,Math.min(100,parseInt(el('pRepI')?el('pRepI').value:0,10)||0));
var repDValTmp=isTraitorF?-100:Math.max(-100,Math.min(100,parseInt(el('pRepD').value,10)||0));
var wantTags=[];if(repHVal<=-75)wantTags.push('被人族通缉');if(repDValTmp<=-75)wantTags.push('被龙族通缉');if(repMVal<=-75)wantTags.push('被魔族通缉');if(repCVal<=-75)wantTags.push('被商会封杀');if(repIVal<=-75)wantTags.push('被炼狱通缉');
var isWardenStart=(route==='prison'&&/刑官|缉捕|典狱/.test(titleVal));
var baseSt=(route==='prison')?(isWardenStart?'铁棘塔执勤中（持黑铁缉捕令 · 与卡珊德拉共治）':(isHolyJob(job)?'特许暂押于铁棘塔贵宾监室（免戴镣铐）':'羁押于铁棘塔（佩戴抑魔海铁手铐）')):(route==='bloodslave'?'初醒血奴（苍月留香印）':'');
var stParts=[];if(baseSt)stParts.push(baseSt);wantTags.forEach(function(w){if(stParts.indexOf(w)===-1)stParts.push(w);});
if(/机械天使/.test(raceVal)&&stParts.indexOf('被机械天使附身')===-1)stParts.push('被机械天使附身');
if(/灵体恶魔/.test(raceVal)&&stParts.indexOf('被恶魔附身')===-1)stParts.push('被恶魔附身');
var initStatus=stParts.length?stParts.join('，'):'健康';
var aptVal=el('pApt')?el('pApt').value.trim():'';
var featArr=(el('pFeats')?el('pFeats').value:'').split(/[,，、;；]/).map(function(x){return x.trim();}).filter(Boolean);
var maxFeats=(aptVal.indexOf('凡骨')!==-1)?5:4;
featArr=featArr.filter(function(x,i,a){return x!==aptVal&&a.indexOf(x)===i;}).slice(0,maxFeats);
var allFeats=aptVal?[aptVal].concat(featArr):featArr;
var repDVal=isTraitorF?-100:Math.max(-100,Math.min(100,parseInt(el('pRepD').value,10)||0));
var brVal=(lv>=5&&el('pBranch')&&!el('pBranch').disabled)?el('pBranch').value:'';
var jobDisplay=brVal?(job+'（'+brVal+'）'):job;
_syncCustomCharName(el('pName').value.trim());
var _w1Sub=el('pWeapon').value.trim()||'空手';
var _w2Sub=(job==='猎魔人'&&!isWitcherBanRace(raceVal)&&el('pWeapon2')&&!el('pWeapon2').disabled)?el('pWeapon2').value.trim():'';
var _wJoin=(_w2Sub&&_w2Sub!=='无'&&_w2Sub!=='空手'&&_w1Sub.indexOf(_w2Sub)===-1)?(_w1Sub==='空手'?_w2Sub:(_w1Sub+' / '+_w2Sub)):_w1Sub;
var cfg={name:el('pName').value.trim(),race:raceVal,lv:lv,hp:vit.hp,mp:vit.mp,job:jobDisplay,baseJob:job,title:titleVal,estates:estates,neighbors:neighbors,estateObj:eo,estateName:eo?eo.n:'',servants:servants,servName:eo?eo.svName:'',weapon:_wJoin,offhand:(el('pOffhand')&&!el('pOffhand').disabled)?(el('pOffhand').value.trim()||'无'):'无',armor:el('pArmor').value.trim()||'无',barding:(/人马/.test(raceVal)&&el('pBarding'))?(el('pBarding').value.trim()||'无'):'无',acc:getJoinedAcc(),skills:skList,feats:allFeats,crafts:ci.list,craftBadge:ci.badge,partners:partners,partnerName:(mo&&mo.kind==='partner')?mo.n:'',allies:allies,allyName:(mo&&mo.kind==='ally')?mo.n:'',mounts:mounts,mountName:(mo&&mo.kind==='mount')?mo.n:'',mountKey:mk,customDragon:(mo&&mo.isCustomDragon)?mo:null,partnerShort:(mo&&mo.kind==='partner')?(mo.shortName||'艾丝特尔'):'',gold:rG+Math.floor(rS/100),silver:rS%100,repH:Math.max(-100,Math.min(100,parseInt(el('pRepH').value,10)||0)),repD:repDVal,repM:Math.max(-100,Math.min(100,parseInt(el('pRepM').value,10)||0)),repC:repCVal,repI:repIVal,items:initItems,bio:el('pBio').value.trim(),slaves:slaves,custPlace:el('pCustPlace')?el('pCustPlace').value.trim():'',custTime:el('pCustTime')?el('pCustTime').value.trim():'',custPlot:el('pCustPlot')?el('pCustPlot').value.trim():''};
var op=buildOpening(route,cfg);
if(op&&op.time&&op.time.split(' · ').length<3){
var wth=(route==='snow'||/雪|冰|极北/.test(op.place))?'飞雪':(route==='demon'||route==='bloodslave'||route==='vamplord'||/魔境|苍月|绯月/.test(op.place))?'永夜微雾':(route==='voyage'||route==='prison'||/海|港|湾/.test(op.place))?'海风晴':(route==='inferno'||/炽渊炼狱|赤狱|灰烬熔炉|猩红悬宫|暗砂渡口|绯伞菌都/.test(op.place)?'炽潮余烬':(route==='desert'||/荒漠|赤沙|沙棘|绯砂|盐泉|红岩狮|枯骨/.test(op.place)?'烈日沙风':(route==='holy'?'晨雾':'晴')));
op.time=op.time+' · '+wth;
}
var wbOk=await syncWb(cfg,op);if(!wbOk)msg('提示：未检测到主世界书，建议先绑定世界书',true);
var initScene=(route==='prison')?(isWardenStart?['卡珊德拉(顶层狱长厅 · 联席共治)','2F重犯区在押囚犯']:['卡珊德拉(铁栅外)','米蕾娅(隔壁2F牢房)']):[];
var initObj={"$meta":{"strictSet":true},"随身物品":cfg.items,"不动资产":cfg.estates,"邻领":cfg.neighbors||[],"伴侣":cfg.partners,"队友":cfg.allies,"仆从":cfg.servants,"奴隶":cfg.slaves||[],"坐骑":cfg.mounts,"灵体":[],"亲眷":[],"在场人物":initScene,"任务":[],"所在地":op.place,"升级所需":expReq,"生命":{"当前":cfg.hp,"上限":cfg.hp},"魔力":{"当前":cfg.mp,"上限":cfg.mp},"声望":{"人族":cfg.repH,"龙族":cfg.repD,"魔族":cfg.repM,"商界":cfg.repC||0,"炼狱":cfg.repI||0},"状态":initStatus,"时间":op.time,"种族":cfg.race,"爵位":cfg.title,"武器":cfg.weapon,"副手":cfg.offhand||"无","防具":cfg.armor,"马铠":cfg.barding,"饰品":cfg.acc,"技能":cfg.skills,"专长":cfg.feats,"副职":cfg.crafts,"经验":0,"职业":cfg.job,"财富":{"金币":cfg.gold,"银币":cfg.silver},"等级":cfg.lv};
var spO='['+'StatusPanel]',spC='['+'/StatusPanel]',ivO='<'+'Initvar>',ivC='<'+'/Initvar>';
var panel=[spO,'等级：Lv.'+cfg.lv+' · '+cfg.race+' · '+cfg.job,'爵位：'+cfg.title,'生命：'+cfg.hp+' / '+cfg.hp,'魔力：'+cfg.mp+' / '+cfg.mp,'经验：0 / '+expReq,'武器：'+cfg.weapon+(cfg.offhand&&cfg.offhand!=='无'?(' ＋ '+cfg.offhand):''),'防具：'+cfg.armor,'马铠：'+cfg.barding,'饰品：'+cfg.acc,'技能：'+cfg.skills.join('、'),'专长：'+(cfg.feats.length?cfg.feats.join('、'):'无'),'副职：'+(cfg.crafts.length?cfg.crafts.join('、'):'无'),'财富：'+cfg.gold+'金 '+cfg.silver+'银','声望：人族 '+cfg.repH+'｜龙族 '+cfg.repD+'｜魔族 '+cfg.repM+'｜商界 '+(cfg.repC||0)+'｜炼狱 '+(cfg.repI||0),'状态：'+initStatus,'所在：'+op.place,'时间：'+op.time,'行囊：'+(cfg.items.length?cfg.items.join('、'):'空'),'不动资产：'+(cfg.estates.length?cfg.estates.join('；'):'无'),'邻领：'+(cfg.neighbors&&cfg.neighbors.length?cfg.neighbors.join('；'):'无'),'伴侣：'+(cfg.partners.length?cfg.partners.join('；'):'无'),'队友：'+(cfg.allies.length?cfg.allies.join('；'):'无'),'仆从：'+(cfg.servants.length?cfg.servants.join('；'):'无'),'奴隶：'+(cfg.slaves&&cfg.slaves.length?cfg.slaves.join('；'):'无'),'坐骑：'+(cfg.mounts.length?cfg.mounts.join('；'):'无'),'灵体：无','在场人物：'+(initScene.length?initScene.join('、'):'无'),'任务：无',spC].join('\n');
var finalMsg=op.text+'\n\n'+panel+'\n\n'+ivO+'\n'+JSON.stringify(initObj,null,2)+'\n'+ivC;
try{var mvu=typeof Mvu!=='undefined'?Mvu:(window.parent&&window.parent.Mvu);if(mvu&&typeof mvu.replaceMvuData==='function')await mvu.replaceMvuData({stat_data:initObj},{type:'message',message_id:0});}catch(e){}
var topWin=getTopW();
var wantAutoSend=false,promptToSend=op.autoPrompt||'';
var asNonce='as_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);
if(promptToSend){
var chk=el('pAutoSend');wantAutoSend=!chk||!!chk.checked;
try{var ta=topWin.document.getElementById('send_textarea');if(ta){ta.value=promptToSend;ta.dispatchEvent(new Event('input',{bubbles:true}));ta.dispatchEvent(new Event('change',{bubbles:true}));if(topWin.$)topWin.$(ta).val(promptToSend).trigger('input').trigger('change');}}catch(e){}
}
try{if(typeof window.__eldAutoSaveFate==='function')window.__eldAutoSaveFate();}catch(e){}
var sc=getApi('setChatMessages');
if(sc){
try{
if(promptToSend){
var dispatched=false;
try{if(typeof topWin.__eldAutoSend==='function'){topWin.__eldAutoSend(promptToSend,700,{autoSend:wantAutoSend,nonce:asNonce,waitMsg0:true});dispatched=true;}}catch(e){}
try{if(window.parent&&window.parent!==window)window.parent.postMessage({type:'eld_auto_send',prompt:promptToSend,autoSend:wantAutoSend,delay:700,nonce:asNonce,waitMsg0:true},'*');}catch(e){}
try{if(window.top&&window.top!==window&&window.top!==window.parent)window.top.postMessage({type:'eld_auto_send',prompt:promptToSend,autoSend:wantAutoSend,delay:700,nonce:asNonce,waitMsg0:true},'*');}catch(e){}
if(!dispatched&&wantAutoSend){
try{
var _run=(topWin&&topWin!==window&&typeof topWin.setTimeout==='function')?topWin.setTimeout:setTimeout;
_run(function(){
var _t=0;(function _go(){
try{
var _ta=topWin.document.getElementById('send_textarea'),_sb=topWin.document.getElementById('send_but');
if(_ta){_ta.value=promptToSend;_ta.dispatchEvent(new Event('input',{bubbles:true}));_ta.dispatchEvent(new Event('change',{bubbles:true}));if(topWin.$)topWin.$(_ta).val(promptToSend).trigger('input');}
if(_sb&&!_sb.disabled&&_sb.offsetParent!==null&&_ta&&_ta.value===promptToSend){_sb.click();return;}
}catch(e){}
if(++_t<25)_run(_go,260);
})();
},900);
}catch(e){}
}
}
try{if(window.parent&&window.parent!==window)window.parent.postMessage({type:'eld_rescan'},'*');if(window.top&&window.top!==window&&window.top!==window.parent)window.top.postMessage({type:'eld_rescan'},'*');if(topWin&&typeof topWin.setTimeout==='function'&&typeof topWin.__eldCoreScan==='function')[220,750,1600,2600].forEach(function(ms){topWin.setTimeout(topWin.__eldCoreScan,ms);});}catch(e){}
await sc([{message_id:0,message:finalMsg}],{refresh:'affected'});
return;
}catch(e){msg('替换失败：'+(e&&e.message?e.message:e),true);btn.disabled=false;return;}
}
msg('未检测到酒馆助手接口',true);btn.disabled=false;
};

var _bqb=el('backQuickBtn');if(_bqb)_bqb.onclick=function(){showQuickMode();};
syncCrafts();syncHints();
}

;(function(){
var FIELD_IDS=['pName','pLv','pRaceSel','pRace','pJob','pBranch','pGold','pSilver','pApt','pWeapon','pWeapon2','pOffhand','pArmor','pBarding','pAcc1','pAcc2','pTitle','pDrgTitle','pOffice','pEstLand','pEstBiz','pEstSpec','pEstShop','pEstStart','pMount','cdName','cdAge','cdLv','cdBlood','cdJob','cdLook','cdPers','cdPersNote','pCraft1','pCraft1Lv','pCraft2','pCraft2Lv','pRepH','pRepD','pRepM','pRepC','pRepI','pSkills','pFeats','pItems','pBio','pCustPlace','pCustTime','pCustPlot'];
function _getRoute(){var ac=document.querySelector('#routeBox .rcard.active');return ac?(ac.getAttribute('data-r')||'robul'):'robul';}
function _snapForm(){
var d={};
FIELD_IDS.forEach(function(id){var x=el(id);if(x)d[id]=x.value;});
var asEl=el('pAutoSend');if(asEl)d.pAutoSend=!!asEl.checked;
var hmEl=el('pHardMode');if(hmEl)d.pHardMode=!!hmEl.checked;
d._route=_getRoute();
var rNm=d.pName&&d.pName.trim()?d.pName.trim():'无名旅者';
var summary='Lv.'+(d.pLv||1)+' · '+(d.pRace||'纯血人族')+' · '+(d.pJob||'未认证')+(d.pBranch?'（'+d.pBranch+'）':'');
return {name:rNm,summary:summary,form:d};
}
function _applyForm(f,nm){
if(!f||typeof f!=='object')return;
if(typeof showFullMode==='function')showFullMode();
if(f._route){var rc=document.querySelector('#routeBox .rcard[data-r="'+f._route+'"]');if(rc)rc.click();}
['pRaceSel','pRace','pLv','pJob'].forEach(function(id){var x=el(id);if(x&&f[id]!==undefined){x.value=f[id];x.dispatchEvent(new Event('change',{bubbles:true}));}});
FIELD_IDS.forEach(function(id){var x=el(id);if(x&&f[id]!==undefined){x.value=f[id];}});
if(el('pJob')&&el('pJob').value==='猎魔人'&&el('pWeapon')&&el('pWeapon2')&&(!f.pWeapon2||f.pWeapon2==='无')&&el('pWeapon').value.indexOf('/')!==-1){var _spW2=el('pWeapon').value.split(/\s*\/\s*/);if(_spW2.length>=2){el('pWeapon').value=_spW2[0].trim();el('pWeapon2').value=_spW2.slice(1).join(' / ').trim();}}
if(el('pAutoSend')&&typeof f.pAutoSend==='boolean')el('pAutoSend').checked=f.pAutoSend;
if(typeof f.pHardMode==='boolean')_setHardModeOn(f.pHardMode,true);
['pJob','pBranch','pApt','pCraft1','pCraft2','pEstLand','pEstBiz','pEstSpec','pEstShop','pRace'].forEach(function(id){var x=el(id);if(x)x.dispatchEvent(new Event('change',{bubbles:true}));});
['pLv','pGold','pSilver','pWeapon','pWeapon2','pOffhand','pArmor','pBarding','pAcc1','pAcc2','pFeats','pRepH','pRepD','pRepM','pRepC','pRepI'].forEach(function(id){var x=el(id);if(x)x.dispatchEvent(new Event('input',{bubbles:true}));});
msg('✅ 已从命途存档回填全部表单：'+(nm||'存档模板'));
}
function _resetForm(){
if(typeof showFullMode==='function')showFullMode();
var defP=document.querySelector('#presetBox .pbtn[data-p="rookie"]');if(defP)defP.click();
if(el('pName'))el('pName').value='';if(el('pBio'))el('pBio').value='';if(el('pFeats'))el('pFeats').value='';
msg('已重置为默认初始面板');
}
window.__eldAutoSaveFate=function(){
var sn=_snapForm();
var payload={name:'上次开局',summary:sn.summary,form:sn.form,wbContent:window.__eldLastWbTxt||''};
try{var tw=getTopW();if(tw&&tw.__eldFateVault&&tw.__eldFateVault.saveAutoLaunch){tw.__eldFateVault.saveAutoLaunch(payload);return;}}catch(e){}
try{var tw2=getTopW();(tw2&&tw2.localStorage||window.localStorage).setItem('eld_fate_auto_v1',JSON.stringify(Object.assign({type:'eld_fate_slot_v1',ts:new Date().toISOString().slice(0,16).replace('T',' ')},payload)));}catch(e){}
};
window.__eldOpenFateDrawer=function(){
try{
var tw=getTopW();
if(tw&&tw.__eldFateVault&&typeof tw.__eldFateVault.openDrawer==='function'){
tw.__eldFateVault.openDrawer({fromCreator:true,tab:'slots',snapForm:_snapForm,onFillForm:_applyForm,onResetForm:_resetForm});
return;
}
}catch(e){}
msg('⚠️ 请确认已启用酒馆助手「艾尔德兰轻量核心」脚本以开启命途存档中心。',true);
};
document.addEventListener('click',function(ev){
if(ev.target&&ev.target.closest&&(ev.target.closest('#openSaveDrawerBtn')||ev.target.closest('#openVaultBarBtn'))){window.__eldOpenFateDrawer();}
});
})();
})();