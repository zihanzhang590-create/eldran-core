(function(){
var topWin=window;try{while(topWin.parent&&topWin.parent!==topWin){if(topWin.parent.document)topWin=topWin.parent;else break;}}catch(e){}
var doc=topWin.document;if(!doc||!doc.body)return;
var CRAFT_COMBO_MAP = {
'alchemy|forge': '✦ 淬毒秘银匠', 'cook|forge': '✦ 熔炉铁板大师', 'enchant|forge': '✦ 神兵铸魔师', 'forge|tailor': '✦ 复合兵甲宗匠', 'forge|tech': '✦ 构装锻造师',
'alchemy|cook': '✦ 秘药食圣', 'alchemy|enchant': '✦ 以太秘药学者', 'alchemy|tailor': '✦ 药浸织甲师', 'alchemy|tech': '✦ 爆裂炼金炮手',
'cook|enchant': '✦ 灵泉飨宴师', 'enchant|tailor': '✦ 星纹织命师', 'enchant|tech': '✦ 星轨魔导匠',
'cook|tech': '✦ 远航炊械师', 'tailor|tech': '✦ 机巧行囊大师', 'cook|tailor': '✦ 丰饶生活家'
};
function detectCraftCombo(vcTxt) {
var parts = String(vcTxt || '').split(/[、,，;；]/).map(function (x) { return x.trim(); }).filter(Boolean);
var adv = [];
var defs = [
['forge', /锻造|铁匠/], ['alchemy', /炼金|药剂/], ['enchant', /附魔|铭文/],
['tech', /技师|魔导匠|魔导大师|魔导宗师/], ['tailor', /裁缝|制革/], ['cook', /料理|厨/]
];
for (var i = 0; i < parts.length; i++) {
if (!/匠师|大师|宗师/.test(parts[i])) continue;
for (var j = 0; j < defs.length; j++) {
if (defs[j][1].test(parts[i]) && adv.indexOf(defs[j][0]) === -1) adv.push(defs[j][0]);
}
}
if (adv.length < 2) return '';
adv.sort();
return CRAFT_COMBO_MAP[adv[0] + '|' + adv[1]] || '';
}
function weatherIcon(w) {
var s = String(w || '');
if (/雷|暴/.test(s) && /雨|雷/.test(s)) return '⛈️';
if (/沙暴|风暴/.test(s)) return '🌪️';
if (/雪/.test(s)) return '❄️';
if (/雨/.test(s)) return '🌧️';
if (/雾/.test(s)) return '🌫️';
if (/极光|永夜/.test(s)) return '🌌';
if (/多云/.test(s)) return '⛅';
if (/阴/.test(s)) return '☁️';
return '☀️';
}
function isCurrentCard(){try{var ctx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(!ctx)return true;if(ctx.characterId===undefined||ctx.characterId===null)return false;var ch=ctx.characters&&ctx.characters[ctx.characterId];if(!ch)return false;if(typeof ch.name==='string'&&ch.name.indexOf('红玫瑰与白荆棘')!==-1)return true;var th=ch.data&&ch.data.extensions&&ch.data.extensions.tavern_helper;return !!(th&&Array.isArray(th.scripts)&&th.scripts.some(function(sc){return sc&&(sc.id==='eld-core-engine-v47-lite'||sc.id==='eld-core-hot-loader-v670');}));}catch(e){return true;}}
function isStreaming(){try{var stp=doc.getElementById('mes_stop')||doc.querySelector('.mes_stop');return !!(stp&&stp.offsetParent!==null&&!stp.classList.contains('displayNone'))||doc.body.classList.contains('is_generating');}catch(e){return false;}}
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function fillBox(t,send){var ta=doc.getElementById('send_textarea');if(!ta)return false;ta.value=t;ta.dispatchEvent(new Event('input',{bubbles:true}));ta.dispatchEvent(new Event('change',{bubbles:true}));ta.focus();if(send)setTimeout(function(){var b=doc.getElementById('send_but');if(b)b.click();},120);return true;}
['__eldBattleObserver','__eldWealthObserver','__eldCraftObs','__eldCoreObs'].forEach(function(k){if(topWin[k]){try{topWin[k].disconnect();}catch(e){}topWin[k]=null;}});
if(topWin.__eldBattleTimer){clearInterval(topWin.__eldBattleTimer);topWin.__eldBattleTimer=null;}
if(topWin.__eldGuardTimer){clearInterval(topWin.__eldGuardTimer);topWin.__eldGuardTimer=null;}

function _eldUnzip(b64){
var bin=atob(b64),u8=new Uint8Array(bin.length);
for(var i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
var ds=new DecompressionStream('gzip'),w=ds.writable.getWriter();
w.write(u8);w.close();
return new Response(ds.readable).text();
}
function getLatestStat(){
var st=null,mvu=topWin.Mvu;
try{
var ctx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
var lastId=(ctx&&Array.isArray(ctx.chat))?(ctx.chat.length-1):-1;
if(mvu&&typeof mvu.getMvuData==='function'){
if(lastId>=0){var d=mvu.getMvuData({type:'message',message_id:lastId});if(d&&d.stat_data&&d.stat_data.等级!==undefined)st=Object.assign({},d.stat_data);}
if(!st){var cd=mvu.getMvuData({type:'chat'});if(cd&&cd.stat_data&&cd.stat_data.等级!==undefined)st=Object.assign({},cd.stat_data);}
}
if(ctx&&Array.isArray(ctx.chat)){
for(var i=ctx.chat.length-1;i>=Math.max(0,ctx.chat.length-15);i--){
var mes=ctx.chat[i]&&ctx.chat[i].mes;
if(typeof mes==='string'&&mes.indexOf('[StatusPanel]')!==-1){
var m=mes.match(/\[StatusPanel\]([\s\S]*?)\[\/StatusPanel\]/i);
if(m){
var r=st||{};
m[1].split(/\r?\n/).forEach(function(line){
var idx=line.search(/[：:]/);if(idx===-1)return;
var k=line.slice(0,idx).replace(/^[\s\-*•·>]+|[\s*]+$/g,'').trim(),v=line.slice(idx+1).trim();
if(k==='等级'){var lm=v.match(/Lv\.?\s*(\d+)/i);if(lm)r.等级=parseInt(lm[1],10);var lpts=v.split(/\s+[·•]\s+/).map(function(x){return x.trim();});if(lpts.length<3)lpts=v.split('·').map(function(x){return x.trim();});if(lpts[1])r.种族=lpts[1];if(lpts.length>=3)r.职业=lpts.slice(2).join('·');}
else if(k==='爵位'||k==='尊位'||k==='血爵'||k==='位格'||k==='梦阶'||k==='冥阶')r.爵位=v;
else if(k==='财富'){var gm2=v.match(/(\d+)\s*金/),sm2=v.match(/(\d+)\s*银/);r.财富={金币:gm2?parseInt(gm2[1],10):0,银币:sm2?parseInt(sm2[1],10):0};}
else if(k==='声望'){var rhM=v.match(/人族\s*([+-]?\d+)/),rdM=v.match(/龙族\s*([+-]?\d+)/),rmM=v.match(/魔族\s*([+-]?\d+)/),rcM=v.match(/商界\s*([+-]?\d+)/);r.声望={人族:rhM?parseInt(rhM[1],10):(r.声望&&r.声望.人族||0),龙族:rdM?parseInt(rdM[1],10):(r.声望&&r.声望.龙族||0),魔族:rmM?parseInt(rmM[1],10):(r.声望&&r.声望.魔族||0),商界:rcM?parseInt(rcM[1],10):(r.声望&&r.声望.商界||0)};}
else if(k==='生命'){var hm=v.match(/(-?\d+)\s*\/\s*(\d+)/);if(hm)r.生命={当前:parseInt(hm[1],10),上限:parseInt(hm[2],10)};}
else if(k==='魔力'){var mm=v.match(/(-?\d+)\s*\/\s*(\d+)/);if(mm)r.魔力={当前:parseInt(mm[1],10),上限:parseInt(mm[2],10)};}
else if(k==='经验'){var xm=v.match(/(-?\d+)\s*\/\s*(\d+)/);if(xm){r.经验=parseInt(xm[1],10);r.升级所需=parseInt(xm[2],10);}}
else if(k==='技能'){r.技能=(!v||v==='无'||v==='空')?[]:v.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='专长'){r.专长=(!v||v==='无'||v==='空')?[]:v.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='副职'){r.副职=(!v||v==='无')?[]:v.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='所在'||k==='所在地')r.所在地=v;
else if(k==='时间')r.时间=v;
else if(k==='状态')r.状态=v;
else if(k==='武器')r.武器=v;else if(k==='防具')r.防具=v;else if(k==='马铠')r.马铠=v;else if(k==='饰品')r.饰品=v;
else if(k==='行囊'||k==='随身物品'||k==='背包'){var bg=[];if(v&&v!=='空'&&v!=='无'){var _sp=[],_cur='',_dp=0;for(var _si=0;_si<v.length;_si++){var _ch=v[_si];if(_ch==='（'||_ch==='('||_ch==='【')_dp++;else if((_ch==='）'||_ch===')'||_ch==='】')&&_dp>0)_dp--;if(_dp===0&&/[、,，;；|｜]/.test(_ch)){if(_cur.trim())_sp.push(_cur.trim());_cur='';continue;}_cur+=_ch;}if(_cur.trim())_sp.push(_cur.trim());_sp.forEach(function(it){it=it.trim();if(!it||it==='空'||it==='无')return;bg.push(it);});}r.随身物品=bg;}
else if(k==='不动资产'){r.不动资产=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='邻领'||k==='领居'||k==='邻居领主'||k==='周边领主'||k==='周边邻领'||k==='周边势力'){r.邻领=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='伴侣'){r.伴侣=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='队友'||k==='眷属'){r.队友=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='仆从'||k==='血仆'||k==='供血仆'||k==='影侍'||k==='灵侍'||k==='属从'){r.仆从=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='奴隶'||k==='血奴'||k==='梦奴'||k==='死仆'||k==='押犯'||k==='俘虏'){r.奴隶=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='坐骑'||k==='夜兽'||k==='梦兽'||k==='骨兽'||k==='眷兽'){r.坐骑=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='灵体'){r.灵体=(!v||v==='无'||v==='空')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='在场人物'||k==='在场'){var _sa=[];if(v&&v!=='无'&&v!=='空'){var _scC='',_scD=0;for(var _sj=0;_sj<v.length;_sj++){var _sCh=v[_sj];if(_sCh==='{'||_sCh==='('||_sCh==='（')_scD++;else if((_sCh==='}'||_sCh===')'||_sCh==='）')&&_scD>0)_scD--;if(_scD===0&&/[、,，;；]/.test(_sCh)){if(_scC.trim())_sa.push(_scC.trim());_scC='';continue;}_scC+=_sCh;}if(_scC.trim())_sa.push(_scC.trim());}r.在场人物=_sa;}
else if(k==='任务'){r.任务=(!v||v==='无'||v==='空')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);}
});
st=r;break;
}
}
}
}
}catch(e){}
if(!st)st={等级:1,种族:'纯血人族',职业:'未认证',爵位:'无',财富:{金币:0,银币:0},生命:{当前:100,上限:100},魔力:{当前:15,上限:15},专长:[],副职:[],随身物品:[],所在地:'',时间:'',状态:'健康',武器:'空手',不动资产:[]};
return st;
}
topWin.__eldGetStat=getLatestStat;
var _ELD_HB_GZ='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';
var _ELD_ST_GZ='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';
var _eldHbMod=null,_eldHbLoad=null,_eldStMod=null,_eldStLoad=null;
function _loadHbMod(){
if(_eldHbMod)return Promise.resolve(_eldHbMod);
if(!_eldHbLoad){var _hc=topWin.__eldGetModule&&topWin.__eldGetModule('hb');_eldHbLoad=(_hc?Promise.resolve(_hc):_eldUnzip(_ELD_HB_GZ)).then(function(src){_eldHbMod=(new Function('topWin','doc','esc','fillBox',src))(topWin,doc,esc,fillBox);return _eldHbMod;}).catch(function(e){_eldHbLoad=null;throw e;});}
return _eldHbLoad;
}
function _loadStMod(){
if(_eldStMod)return Promise.resolve(_eldStMod);
if(!_eldStLoad){var _sc=topWin.__eldGetModule&&topWin.__eldGetModule('st');_eldStLoad=(_sc?Promise.resolve(_sc):_eldUnzip(_ELD_ST_GZ)).then(function(src){_eldStMod=(new Function('topWin','doc','isCurrentCard','esc','fillBox','detectCraftCombo','weatherIcon','getLatestStat',src))(topWin,doc,isCurrentCard,esc,fillBox,detectCraftCombo,weatherIcon,getLatestStat);return _eldStMod;}).catch(function(e){_eldStLoad=null;throw e;});}
return _eldStLoad;
}

function initBgm(){
if (topWin.__eldBgm && topWin.__eldBgm.ver === 68 && doc.getElementById('eld-float-bgm')) {
if (typeof topWin.__eldBgm.sync === 'function') topWin.__eldBgm.sync();
return;
}
if (topWin.__eldBgm && typeof topWin.__eldBgm.destroy === 'function') {
try { topWin.__eldBgm.destroy(); } catch (e) {}
}
['eld-float-bgm', 'eld-float-bgm-style', 'eld-hb-modal'].forEach(function (id) {
var nodes = doc.querySelectorAll('#' + id);
for (var i = 0; i < nodes.length; i++) nodes[i].remove();
});
var M = [
'/music/',
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/music-links@c9cddd373940744eb74690450d0744428c80daeb/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/music-links@c9cddd373940744eb74690450d0744428c80daeb/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/music-links@c9cddd373940744eb74690450d0744428c80daeb/',
'https://raw.githubusercontent.com/zihanzhang590-create/music-links/main/'
];
var T = [
{ n: 'Ⅰ·光辉之剑', f: 'luminous-sword.mp3' },
{ n: 'Ⅱ·龙裔传说', f: 'the-dragonborn-comes.mp3' },
{ n: 'Ⅲ·白狼夜曲', f: 'the-wolven-storm-priscillas-song.mp3' },
{ n: 'Ⅳ·时光流转', f: 'time-flows-ever-onward.mp3' }
];
var style = doc.createElement('style');
style.id = 'eld-float-bgm-style';
style.textContent = [
'#eld-float-bgm,#eld-float-bgm *,#eld-hb-modal,#eld-hb-modal *{box-sizing:border-box !important;}',
'#eld-float-bgm{position:fixed;bottom:84px;right:10px;top:auto;max-width:calc(100vw - 12px);z-index:9999;font-family:Georgia,"Songti SC",serif;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:none;}',
'#eld-float-bgm .eld-bar{display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:3px;padding:4px 6px;max-width:100%;background:rgba(18,15,10,0.95);border:1px solid #6b5836;border-radius:4px;box-shadow:0 4px 14px rgba(0,0,0,0.65);font-size:11px;color:#e3d6ae;}',
'#eld-float-bgm.collapsed .eld-bar{display:none;}',
'#eld-float-bgm .eld-orbs{display:none;gap:5px;align-items:center;flex-wrap:wrap;max-width:100%;}',
'#eld-float-bgm.collapsed .eld-orbs{display:flex;}',
'#eld-float-bgm .eld-orb{width:38px;height:38px;border-radius:50%;background:rgba(18,15,10,0.94);border:1.5px solid #9a7e48;box-shadow:0 3px 12px rgba(0,0,0,0.7),inset 0 0 0 1px rgba(240,220,160,0.16);color:#e3c16f;font-size:15px;display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;backdrop-filter:blur(4px);}',
'#eld-float-bgm.playing .eld-orb.bgm-orb{border-color:#c9a24a;box-shadow:0 0 10px rgba(201,162,74,0.45),0 3px 10px rgba(0,0,0,0.65);}',
'#eld-float-bgm.playing .eld-orb.bgm-orb::after{content:"";position:absolute;top:4px;right:4px;width:6px;height:6px;border-radius:50%;background:#b83b32;border:1px solid #e3d6ae;}',
'#eld-float-bgm .eld-grip{color:#6e6042;cursor:grab;padding:1px;font-size:11px;line-height:1;flex-shrink:0;}',
'#eld-float-bgm .eld-btn{cursor:pointer;color:#c9a24a;border:1px solid #5c4b2e;background:#1a150e;border-radius:2px;padding:2px 5px;white-space:nowrap;line-height:1.3;flex-shrink:0;touch-action:manipulation;}',
'#eld-float-bgm #eld-bgm-pb{flex:0 1 auto;min-width:52px;max-width:118px;overflow:hidden;text-overflow:ellipsis;}',
'#eld-float-bgm .eld-btn:active,#eld-float-bgm .eld-min:active{background:#2d2315;color:#fff;}',
'#eld-float-bgm .eld-min{cursor:pointer;color:#e3d6ae;border:1px solid #5c4b2e;background:#1a150e;border-radius:2px;padding:2px 6px;font-size:11px;line-height:1.3;min-width:22px;text-align:center;flex-shrink:0;touch-action:manipulation;}',
'@media (max-width:480px){#eld-float-bgm .eld-bar{gap:2px;padding:4px 5px;font-size:10.5px;}#eld-float-bgm .eld-btn{padding:2px 4px;}#eld-float-bgm #eld-bgm-pb{max-width:82px;}#eld-float-bgm .eld-min{padding:2px 5px;min-width:20px;}}',
'@media (max-width:355px){#eld-float-bgm .eld-blbl{display:none;}}',
'#eld-hb-modal{position:fixed !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;width:100% !important;height:100% !important;height:100dvh !important;margin:0 !important;z-index:2147483000 !important;background:rgba(6,5,3,0.82) !important;display:flex !important;align-items:center !important;justify-content:center !important;padding:52px 12px 24px !important;font-family:Georgia,"Songti SC",serif !important;touch-action:manipulation;}',
'#eld-hb-modal .hb-card{width:100%;max-width:420px;max-height:100%;background:#120f0a;border:1px solid #8a7243;border-radius:5px;display:flex;flex-direction:column;overflow:hidden;color:#d6c69c;box-shadow:0 8px 28px rgba(0,0,0,0.85);}',
'#eld-hb-modal .hb-head{flex-shrink:0;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;background:#1a150e;border-bottom:1px solid #4a3d26;}',
'#eld-hb-modal .hb-title{font-size:13.5px;color:#f3e7c6;letter-spacing:2px;font-weight:bold;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
'#eld-hb-modal .hb-x{flex-shrink:0;cursor:pointer;color:#f3e7c6;border:1px solid #8a7243;background:#2b1e12;border-radius:3px;padding:5px 11px;font-size:12px;font-family:inherit;line-height:1.2;touch-action:manipulation;}',
'#eld-hb-modal .hb-x:active{background:#4a321a;color:#fff;}',
'#eld-hb-modal .hb-tabs{flex-shrink:0;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:7px 10px;background:#15110b;border-bottom:1px solid #2e2618;}',
'#eld-hb-modal .hb-tab{cursor:pointer;text-align:center;font-size:11px;padding:6px 2px;background:#1a150e;border:1px solid #3d3421;border-radius:2px;color:#a89164;touch-action:manipulation;}',
'#eld-hb-modal .hb-tab.act{border-color:#c9a24a;background:#292012;color:#f3e7c6;font-weight:bold;}',
'#eld-hb-modal .hb-body{padding:10px 12px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;font-size:11px;line-height:1.55;flex:1;min-height:0;}',
'#eld-hb-modal .hb-sec{margin-bottom:9px;padding-bottom:7px;border-bottom:1px dashed #2e2618;}',
'#eld-hb-modal .hb-sec:last-child{border-bottom:none;margin-bottom:0;}',
'#eld-hb-modal .hb-h{color:#e3c16f;font-weight:bold;font-size:11.5px;margin-bottom:4px;}',
'#eld-hb-modal .hb-li{margin:2px 0;color:#cfc096;}',
'#eld-hb-modal .hb-tag{display:inline-block;padding:0 4px;margin-right:3px;border-radius:2px;font-size:9.5px;background:#211a0f;border:1px solid #5c4b2e;color:#e3c16f;}',
'#eld-hb-modal .hb-foot{flex-shrink:0;padding:8px 10px;background:#16110b;border-top:1px solid #3d3421;}',
'#eld-hb-modal .hb-foot-btn{width:100%;cursor:pointer;padding:8px;background:#261e12;border:1px solid #8a7243;border-radius:3px;color:#f0e4c3;font-family:inherit;font-size:12px;letter-spacing:2px;touch-action:manipulation;}',
'#eld-hb-modal .hb-foot-btn:active{background:#3d2f1a;color:#fff;}',
'#eld-hb-modal .hb-tabs{grid-template-columns:repeat(5,1fr);}',
'#eld-hb-modal .hb-card.map-mode{max-width:520px;}',
'body.eld-pc-mode #eld-hb-modal .hb-card{max-width:580px;}body.eld-pc-mode #eld-hb-modal .hb-card.map-mode{max-width:860px;}body.eld-pc-mode #eld-hb-modal .hb-title{font-size:15px;}body.eld-pc-mode #eld-hb-modal .hb-tab{font-size:12.5px;padding:7px 4px;}body.eld-pc-mode #eld-hb-modal .hb-body{font-size:13px;line-height:1.65;}body.eld-pc-mode #eld-hb-modal .hb-h{font-size:13.5px;}',
'.eld-map-bar{display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:space-between;margin-bottom:5px;font-size:10px;}',
'.eld-map-lyrs{display:flex;flex-wrap:wrap;gap:3px;}',
'.eld-map-lbtn{cursor:pointer;padding:3px 7px;border-radius:3px;background:#1a150e;border:1px solid #4a3d26;color:#b8a57a;font-size:10px;touch-action:manipulation;}',
'.eld-map-lbtn.act{background:#2d2212;border-color:#d4af37;color:#fff2c2;font-weight:bold;}',
'.eld-map-togs{display:flex;flex-wrap:wrap;gap:5px;align-items:center;font-size:9.5px;color:#c9b98f;}',
'.eld-map-togs label{display:inline-flex;align-items:center;gap:2px;cursor:pointer;}',
'.eld-map-subbar{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:5px;font-size:9.5px;color:#a6956c;}',
'.eld-map-jump{flex:1;max-width:58%;background:#120f0a;border:1px solid #594828;border-radius:3px;color:#f0e4c3;font-family:inherit;font-size:10px;padding:2px 5px;outline:none;}',
'.eld-map-vp{position:relative;width:100%;aspect-ratio:16/9;background:#15222c;border:1px solid #8a7243;border-radius:4px;overflow:hidden;touch-action:none;cursor:grab;user-select:none;box-shadow:inset 0 0 18px rgba(0,0,0,.5);}',
'.eld-map-vp:active{cursor:grabbing;}',
'.eld-map-stage{position:absolute;top:0;left:0;width:100%;height:100%;transform-origin:0 0;will-change:transform;background-size:cover;background-position:center;background-repeat:no-repeat;}',
'#eld-hb-modal .eld-map-img{position:absolute !important;top:0 !important;left:0 !important;width:100% !important;height:100% !important;max-width:none !important;max-height:none !important;min-width:100% !important;min-height:100% !important;object-fit:cover !important;display:block !important;pointer-events:none !important;z-index:1 !important;margin:0 !important;padding:0 !important;border:none !important;border-radius:0 !important;opacity:1 !important;}',
'#eld-hb-modal .eld-map-svg{position:absolute !important;top:0 !important;left:0 !important;width:100% !important;height:100% !important;pointer-events:none !important;z-index:2 !important;}',
'#eld-hb-modal .eld-map-pins{position:absolute !important;top:0 !important;left:0 !important;width:100% !important;height:100% !important;z-index:3 !important;}',
'.eld-mpin{position:absolute;transform:translate(-50%,-50%) scale(var(--inv-s,1));transform-origin:center center;cursor:pointer;z-index:4;width:20px;height:20px;display:flex;align-items:center;justify-content:center;touch-action:manipulation;}',
'.eld-mpin.major{z-index:6;}',
'.eld-mpin.on-route{z-index:7;}',
'.eld-mpin.cur{z-index:9;}',
'.eld-mpin.sel{z-index:10;}',
'.eld-mpin-dot{width:7px;height:7px;border-radius:50%;border:1.5px solid rgba(255,246,214,.92);box-shadow:0 0 0 1px rgba(0,0,0,.65),0 1px 4px rgba(0,0,0,.9);transition:transform .14s;}',
'.eld-mpin.major .eld-mpin-dot{width:9.5px;height:9.5px;border:1.5px solid #fff6d6;box-shadow:0 0 0 1.5px rgba(18,14,8,.8),0 0 7px rgba(255,215,100,.65);}',
'.eld-mpin.sel .eld-mpin-dot{width:11px;height:11px;transform:scale(1.2);border-color:#fff;box-shadow:0 0 10px #ffe082,0 0 0 2.5px rgba(255,205,95,.65);}',
'.eld-mpin.cur .eld-mpin-dot{width:11.5px;height:11.5px;background:#ffd54f !important;border-color:#fff;box-shadow:0 0 0 3px rgba(255,213,79,.45),0 0 12px #ffeb3b;}',
'.eld-mpin-lbl{position:absolute;left:50%;top:calc(50% + 7px);transform:translateX(-50%);padding:1px 5px;border-radius:8px;background:rgba(12,10,7,.78);border:1px solid rgba(212,175,55,.45);color:#f3e7c6;font-size:8.5px;letter-spacing:.3px;white-space:nowrap;line-height:1.3;text-shadow:0 1px 2px #000;pointer-events:none;box-shadow:0 1px 4px rgba(0,0,0,.65);}',
'.eld-mpin.lp-t .eld-mpin-lbl{top:auto;bottom:calc(50% + 7px);}',
'.eld-mpin.lp-l .eld-mpin-lbl{top:50%;left:auto;right:calc(50% + 8px);transform:translateY(-50%);}',
'.eld-mpin.lp-r .eld-mpin-lbl{top:50%;left:calc(50% + 8px);transform:translateY(-50%);}',
'.eld-mpin.major .eld-mpin-lbl{background:rgba(18,14,9,.86);border-color:rgba(218,180,82,.72);color:#fff2c6;font-size:9px;font-weight:bold;}',
'.eld-mpin.cur .eld-mpin-lbl{border-color:#ffd54f;background:rgba(40,30,10,.92);color:#fff8d6;font-weight:bold;}',
'.eld-mpin.sel .eld-mpin-lbl{border-color:#ff9e5e;background:rgba(46,24,12,.95);color:#fff;font-weight:bold;}',
'.eld-map-stage.lbl-smart .eld-mpin:not(.major):not(.cur):not(.sel):not(.on-route) .eld-mpin-lbl{display:none;}',
'.eld-map-stage.lbl-smart.zoomed .eld-mpin .eld-mpin-lbl{display:block;}',
'.eld-map-stage.lbl-min .eld-mpin:not(.cur):not(.sel):not(.on-route) .eld-mpin-lbl{display:none;}',
'.eld-mpin-bgs{position:absolute;top:-5px;left:50%;transform:translateX(-50%);display:flex;gap:1px;font-size:8.5px;pointer-events:none;text-shadow:0 1px 3px #000;}',
'.eld-mpin-bld{position:absolute;top:-18px;left:50%;transform:translateX(-50%) scale(var(--inv-s,1));transform-origin:bottom center;z-index:12;cursor:pointer;pointer-events:auto;padding:1px 6px;border-radius:10px;background:linear-gradient(90deg,#4a3310,#785319);border:1.5px solid #ffd875;color:#fff8dc;font-family:inherit;font-size:9px;font-weight:bold;line-height:1.25;white-space:nowrap;box-shadow:0 1px 6px rgba(0,0,0,.85),0 0 8px rgba(255,216,117,.55);touch-action:manipulation;}',
'.eld-mpin-bld:active{transform:translateX(-50%) scale(calc(var(--inv-s,1) * .94));}',
'.eld-bgal-ov,.eld-bgal-ov *{box-sizing:border-box !important;}',
'.eld-bgal-ov{position:fixed !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;width:100% !important;height:100% !important;height:100dvh !important;margin:0 !important;z-index:2147483644 !important;background:rgba(6,5,4,.84) !important;backdrop-filter:blur(4px);display:flex !important;align-items:flex-start !important;justify-content:center !important;padding:58px 10px 20px !important;padding-top:max(58px,calc(env(safe-area-inset-top,0px) + 50px)) !important;padding-bottom:max(20px,calc(env(safe-area-inset-bottom,0px) + 14px)) !important;overflow:hidden !important;touch-action:manipulation !important;}',
'.eld-bgal-box{width:100%;max-width:680px;max-height:100% !important;margin:0 !important;display:flex;flex-direction:column;background:linear-gradient(180deg,#1c170f,#0f0c08);border:1px solid #c9a24a;border-radius:6px;box-shadow:0 10px 36px rgba(0,0,0,.85);overflow:hidden;color:#e6d8b5;font-family:Georgia,"Songti SC",serif;}',
'.eld-bgal-hd{flex-shrink:0;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 12px;background:#120e08;border-bottom:1px solid #4a3b20;font-size:12.5px;font-weight:bold;color:#ffe699;}',
'.eld-bgal-x{flex-shrink:0;cursor:pointer;background:#241c10;border:1px solid #6b562e;color:#f3d27a;border-radius:4px;padding:2px 8px;font-size:12px;}',
'.eld-bgal-tip{flex-shrink:0;padding:6px 12px;font-size:10px;color:#b8a57a;background:#141009;border-bottom:1px dashed #382d1a;line-height:1.45;}',
'.eld-bgal-scroll{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;padding:10px;}',
'.eld-bgal-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));grid-auto-rows:max-content;align-content:start;gap:10px;width:100%;}',
'.eld-bgal-item{background:#14100a;border:1px solid #4a3b20;border-radius:6px;display:flex;flex-direction:column;flex-shrink:0;height:auto;overflow:visible;}',
'.eld-bgal-imgw{position:relative;display:block;width:100%;height:0 !important;padding-top:56.25% !important;flex:0 0 auto !important;background:#090705;cursor:pointer;overflow:hidden;border-radius:5px 5px 0 0;}',
'.eld-bgal-imgw img{position:absolute !important;top:0 !important;left:0 !important;width:100% !important;height:100% !important;max-width:none !important;max-height:none !important;object-fit:cover !important;display:block !important;margin:0 !important;padding:0 !important;border:none !important;border-radius:0 !important;}',
'.eld-bgal-tag{position:absolute;left:6px;top:6px;z-index:2;padding:2px 7px;border-radius:8px;background:rgba(12,10,8,.84);border:1px solid rgba(212,175,55,.58);color:#ffe49e;font-size:9.5px;pointer-events:none;}',
'.eld-bgal-z{position:absolute;right:6px;bottom:6px;z-index:2;padding:2px 7px;border-radius:8px;background:rgba(12,10,8,.84);border:1px solid rgba(212,175,55,.58);color:#ffe49e;font-size:9.5px;pointer-events:none;}',
'.eld-bgal-meta{padding:8px 9px;display:flex;flex-direction:column;gap:4px;flex:0 0 auto;}',
'.eld-bgal-t{font-size:12px;font-weight:bold;color:#fff2c2;line-height:1.35;}',
'.eld-bgal-s{font-size:10px;color:#b5a47d;line-height:1.45;word-break:break-word;}',
'#eld-fv-ov,#eld-fv-ov *{box-sizing:border-box !important;}',
'#eld-fv-ov,.eld-fv-ov{position:fixed !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;width:100% !important;height:100% !important;height:100dvh !important;margin:0 !important;transform:none !important;z-index:2147483645 !important;background:rgba(5,7,12,.84) !important;backdrop-filter:blur(5px);display:flex !important;align-items:flex-start !important;justify-content:center !important;padding:58px 10px 20px !important;padding-top:max(58px,calc(env(safe-area-inset-top,0px) + 50px)) !important;padding-bottom:max(20px,calc(env(safe-area-inset-bottom,0px) + 14px)) !important;overflow:hidden !important;touch-action:manipulation !important;}',
'#eld-fv-ov .eld-fv-box,.eld-fv-box{width:100%;max-width:460px;max-height:100% !important;margin:0 !important;display:flex;flex-direction:column;background:linear-gradient(180deg,#121826,#0a0e16);border:1px solid #c9a24a;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.88);overflow:hidden;color:#e6ebf2;font-family:Georgia,"Songti SC",serif;}',
'.eld-fv-hd{flex-shrink:0;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px 8px;border-bottom:1px solid rgba(207,162,76,.32);background:rgba(9,13,20,.92);}',
'.eld-fv-tt{font-size:14px;font-weight:bold;color:#f5d682;letter-spacing:1px;}',
'.eld-fv-sub{font-size:9.5px;color:#93a0b5;margin-top:2px;}',
'.eld-fv-x{cursor:pointer;background:#1c2333;border:1px solid #59657a;color:#dce4f0;border-radius:5px;padding:3px 9px;font-size:12px;}',
'.eld-fv-wb{flex-shrink:0;padding:7px 12px;background:rgba(24,20,11,.9);border-bottom:1px dashed rgba(207,162,76,.32);font-size:10.5px;color:#e3d4ab;display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;}',
'.eld-fv-tabs{flex-shrink:0;display:flex;gap:4px;padding:7px 10px;background:rgba(12,16,25,.9);border-bottom:1px solid rgba(207,162,76,.22);}',
'.eld-fv-tab{flex:1;cursor:pointer;padding:6px 4px;border-radius:6px;border:1px solid rgba(158,130,72,.35);background:rgba(19,24,36,.85);color:#b8c2d4;font-family:inherit;font-size:11px;font-weight:bold;text-align:center;touch-action:manipulation;}',
'.eld-fv-tab.act{border-color:#f0cf78;color:#fff2c2;background:linear-gradient(180deg,#302615,#1f190e);box-shadow:0 0 8px rgba(230,192,101,.2);}',
'.eld-fv-body{padding:10px 12px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;display:flex;flex-direction:column;gap:8px;flex:1;min-height:0;}',
'.eld-fv-sec{flex-shrink:0;display:flex;align-items:center;gap:6px;font-size:11px;color:#d6c69c;margin-top:3px;font-weight:bold;}',
'.eld-fv-sec::before{content:"";display:inline-block;width:3px;height:12px;background:#c9a24a;border-radius:2px;}',
'.eld-fv-card{flex-shrink:0;background:rgba(18,23,34,.94);border:1px solid rgba(158,130,72,.36);border-radius:8px;padding:9px 11px;transition:border-color .15s;}',
'.eld-fv-card.sel{border-color:#f5d682;background:rgba(36,29,17,.94);box-shadow:0 0 10px rgba(230,192,101,.22);}',
'.eld-fv-card.cur{border-color:#6bc98a;box-shadow:0 0 8px rgba(107,201,138,.18);}',
'.eld-fv-ctop{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:3px;flex-wrap:wrap;}',
'.eld-fv-cn{font-size:12.5px;font-weight:bold;color:#f7f1dd;}',
'.eld-fv-pill{font-size:9.5px;padding:1px 7px;border-radius:10px;border:1px solid rgba(207,162,76,.52);color:#f0cf78;background:rgba(34,27,16,.85);}',
'.eld-fv-pill.ok{border-color:#5ca86c;color:#b8f5c7;background:rgba(17,41,24,.9);}',
'.eld-fv-meta{font-size:10px;color:#9aa6ba;line-height:1.45;word-break:break-word;}',
'.eld-fv-tags{display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;}',
'.eld-fv-tag{font-size:9px;padding:1px 5px;border-radius:3px;background:#1a2233;border:1px solid #354159;color:#bfd0ea;}',
'.eld-fv-acts{display:flex;gap:5px;flex-wrap:wrap;margin-top:7px;}',
'.eld-fv-btn{cursor:pointer;padding:4px 10px;border-radius:5px;border:1px solid rgba(207,162,76,.6);background:rgba(29,24,17,.92);color:#f5d682;font-family:inherit;font-size:10.5px;touch-action:manipulation;}',
'.eld-fv-btn.pri{border-color:#7be094;color:#eefff2;background:linear-gradient(90deg,#1c4228,#265c37);font-weight:bold;}',
'.eld-fv-btn.dim{border-color:#465266;color:#c2ccdc;background:rgba(22,28,38,.92);}',
'.eld-fv-btn.full{width:100%;padding:7px 10px;text-align:center;font-size:11.5px;font-weight:bold;}',
'.eld-fv-ta{width:100%;box-sizing:border-box;background:#0b0f17;color:#e6ebf2;border:1px solid #48546a;border-radius:6px;padding:7px;font-size:10.5px;font-family:monospace;resize:vertical;}',
'.eld-fv-msg{flex-shrink:0;padding:6px 12px;font-size:10.5px;color:#9be0a8;background:rgba(10,14,22,.92);border-top:1px solid rgba(207,162,76,.22);min-height:18px;}',
'.eld-fv-ft{flex-shrink:0;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 12px;background:rgba(9,13,20,.95);border-top:1px solid rgba(207,162,76,.22);font-size:9.5px;color:#8c98ad;}',
'.eld-map-stat{position:absolute;left:6px;top:6px;z-index:8;padding:2px 7px;border-radius:10px;background:rgba(14,11,7,.82);border:1px solid rgba(138,114,67,.7);color:#f3d27a;font-size:9px;cursor:pointer;touch-action:manipulation;}',
'.eld-map-zctl{position:absolute;right:6px;bottom:6px;z-index:8;display:flex;gap:3px;align-items:center;}',
'.eld-map-zbtn{cursor:pointer;padding:3px 7px;border-radius:3px;background:rgba(18,15,10,.9);border:1px solid #8a7243;color:#f3e7c6;font-size:11px;font-weight:bold;touch-action:manipulation;}',
'.eld-map-zbtn:active{background:#3b2b14;}',
'.eld-map-card{margin-top:7px;background:#15110b;border:1px solid #6b5836;border-radius:4px;padding:8px 10px;font-size:10.5px;line-height:1.5;}',
'.eld-map-banner{position:relative;width:100%;aspect-ratio:16/9;border-radius:4px;overflow:hidden;margin-bottom:7px;border:1px solid rgba(207,162,76,.58);background:#0c0a07;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.62);touch-action:manipulation;}',
'#eld-hb-modal .eld-map-banner img{width:100% !important;height:100% !important;max-width:none !important;max-height:none !important;object-fit:cover !important;display:block !important;margin:0 !important;padding:0 !important;border:none !important;border-radius:0 !important;transition:transform .22s ease;}',
'#eld-hb-modal .eld-map-banner:active img{transform:scale(1.02);}',
'.eld-map-bgrad{position:absolute;left:0;right:0;bottom:0;padding:26px 9px 7px;background:linear-gradient(180deg,transparent 0%,rgba(8,6,4,.46) 40%,rgba(8,6,4,.92) 100%);pointer-events:none;}',
'.eld-map-btitle{display:flex;align-items:center;flex-wrap:wrap;gap:4px;line-height:1.3;}',
'.eld-map-btitle strong{color:#fff5d6;font-size:12.5px;text-shadow:0 1px 4px #000;letter-spacing:.4px;}',
'.eld-map-bhub{font-size:9.5px;color:#ecd090;text-shadow:0 1px 3px #000;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
'.eld-map-bzoom{position:absolute;right:6px;top:6px;padding:2px 7px;border-radius:10px;background:rgba(10,9,7,.74);border:1px solid rgba(212,175,55,.55);color:#ffe49e;font-size:9.5px;pointer-events:none;box-shadow:0 1px 4px rgba(0,0,0,.6);}',
'.eld-map-tod{position:absolute;left:6px;top:6px;z-index:2;cursor:pointer;padding:2px 8px;border-radius:10px;background:rgba(14,12,8,.82);border:1px solid rgba(212,175,55,.62);color:#ffe699;font-family:inherit;font-size:9.5px;line-height:1.35;box-shadow:0 1px 5px rgba(0,0,0,.65);touch-action:manipulation;}',
'.eld-map-tod.is-nt{background:rgba(12,20,38,.86);border-color:rgba(126,168,230,.72);color:#d6e8ff;}',
'.eld-map-tod:active{transform:scale(.96);}',
'body.eld-pc-mode .eld-map-btitle strong{font-size:14.5px;}body.eld-pc-mode .eld-map-bhub{font-size:11px;}',
'body.eld-skin-frost .eld-map-banner{border-color:rgba(114,164,204,.62);}body.eld-skin-frost .eld-map-bzoom{border-color:rgba(114,164,204,.62);color:#d6ecff;}',
'body.eld-skin-crimson .eld-map-banner{border-color:rgba(184,72,96,.64);}body.eld-skin-crimson .eld-map-bzoom{border-color:rgba(184,72,96,.64);color:#ffd0de;}',
'.eld-map-blds{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-bottom:6px;padding:4px 6px;background:#100d08;border:1px dashed #4a3d26;border-radius:3px;}',
'.eld-map-blbl{font-size:9px;color:#b8a57a;white-space:nowrap;}',
'.eld-map-bbtn{cursor:pointer;padding:2px 6px;border-radius:10px;background:#1a150e;border:1px solid #594828;color:#d9c89e;font-family:inherit;font-size:9.5px;line-height:1.35;touch-action:manipulation;transition:background .12s,border-color .12s;}',
'.eld-map-bbtn.act{background:linear-gradient(90deg,#3d2b12,#5c4119);border-color:#e6c065;color:#fff6d6;font-weight:bold;box-shadow:0 0 6px rgba(230,192,101,.32);}',
'body.eld-pc-mode .eld-map-bbtn{font-size:10.5px;padding:2px 8px;}',
'body.eld-skin-frost .eld-map-blds{background:#0b1521;border-color:#355675;}body.eld-skin-frost .eld-map-bbtn{background:#122030;border-color:#446e91;color:#c8e0f4;}body.eld-skin-frost .eld-map-bbtn.act{background:#1c3652;border-color:#78b8e6;color:#fff;}',
'body.eld-skin-crimson .eld-map-blds{background:#170a0f;border-color:#592230;}body.eld-skin-crimson .eld-map-bbtn{background:#240e16;border-color:#7a2c40;color:#ebbfd0;}body.eld-skin-crimson .eld-map-bbtn.act{background:#471626;border-color:#e06c85;color:#fff0f5;}',
'.eld-map-ctop{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;border-bottom:1px dashed #3d3421;padding-bottom:4px;margin-bottom:5px;}',
'.eld-map-rbox{margin-top:5px;padding:6px 8px;background:#100d08;border:1px solid #4d3e24;border-radius:3px;font-size:10px;}',
'.eld-map-go{margin-top:6px;width:100%;cursor:pointer;padding:7px;background:linear-gradient(90deg,#3b2b14,#5c4018);border:1px solid #d4af37;border-radius:3px;color:#fff6d6;font-family:inherit;font-size:11.5px;font-weight:bold;letter-spacing:1px;touch-action:manipulation;}',
'.eld-map-go:active{background:#6b4b1c;}',
'.eld-map-pick{margin-top:5px;padding:4px 7px;background:#1f1429;border:1px solid #9c6ade;border-radius:3px;color:#e6d4ff;font-size:10px;}',
'body.eld-pc-mode .eld-mpin-lbl{font-size:10px;padding:1px 6px;}body.eld-pc-mode .eld-mpin.major .eld-mpin-lbl{font-size:10.5px;}body.eld-pc-mode .eld-map-card{font-size:12px;}body.eld-pc-mode .eld-map-rbox{font-size:11.5px;}',
'body.eld-skin-frost #eld-float-bgm .eld-bar,body.eld-skin-frost #eld-float-bgm .eld-orb{background:rgba(13,22,34,0.96);border-color:#72a4cc;color:#e3f1fc;}',
'body.eld-skin-frost #eld-float-bgm .eld-btn,body.eld-skin-frost #eld-float-bgm .eld-min{background:#122030;border-color:#4b799e;color:#d6ecff;}',
'body.eld-skin-frost #eld-hb-modal .hb-card{background:#0d1520;border-color:#72a4cc;color:#d6e6f5;}body.eld-skin-frost #eld-hb-modal .hb-head,body.eld-skin-frost #eld-hb-modal .hb-foot{background:#132030;border-color:#355675;}body.eld-skin-frost #eld-hb-modal .hb-tab.act{border-color:#d4bc7c;background:#1c3147;color:#fff6d6;}',
'body.eld-skin-crimson #eld-float-bgm .eld-bar,body.eld-skin-crimson #eld-float-bgm .eld-orb{background:rgba(28,11,17,0.96);border-color:#a84458;color:#f7d7e0;}',
'body.eld-skin-crimson #eld-float-bgm .eld-btn,body.eld-skin-crimson #eld-float-bgm .eld-min{background:#290f18;border-color:#8a3346;color:#ffcad8;}',
'body.eld-skin-crimson #eld-hb-modal .hb-card{background:#14090d;border-color:#a84458;color:#e8ccd4;}body.eld-skin-crimson #eld-hb-modal .hb-head,body.eld-skin-crimson #eld-hb-modal .hb-foot{background:#210d14;border-color:#592230;}body.eld-skin-crimson #eld-hb-modal .hb-tab.act{border-color:#e06c85;background:#361320;color:#fff0f5;}'
].join('');
doc.head.appendChild(style);
var box = doc.createElement('div');
box.id = 'eld-float-bgm';
box.innerHTML =
'<div class="eld-bar">' +
'<span class="eld-grip" title="拖动位置">⋮⋮</span>' +
'<span class="eld-btn" id="eld-bgm-pb">▶ Ⅰ·光辉之剑</span>' +
'<span class="eld-btn" id="eld-bgm-nb" title="切换曲目">⏭</span>' +
'<span class="eld-btn" id="eld-craft-open" title="交互工艺工坊（锻造/炼金/附魔/技师/裁缝/料理/自创）">⚒️<span class="eld-blbl">工坊</span></span>' +
'<span class="eld-btn" id="eld-hb-open" title="艾尔德兰五层交互舆图与旅者手札（0 Token）">🗺️<span class="eld-blbl">舆图</span></span>' +
'<span class="eld-btn" id="eld-skin-btn" title="切换三套界面皮肤（黑金/霜金/绯月）">⚜️</span>' +
'<span class="eld-btn" id="eld-prose-btn" title="正文阅读美化开关（台词提亮/菱星分割/战利品框）">✨</span>' +
'<span class="eld-btn" id="eld-ui-btn" title="一键切换 PC高清 / 手机紧凑 排版">💻</span>' +
'<span class="eld-min" id="eld-bgm-min" title="收起为单颗悬浮球">—</span>' +
'</div>' +
'<div class="eld-orbs">' +
'<div class="eld-orb bgm-orb" id="eld-bgm-orb" title="点击展开快捷工具条（音乐/工坊/舆图/皮肤/美化）">♪</div>' +
'</div>';
var au = doc.createElement('audio');
au.preload = 'none';
au.setAttribute('playsinline', '');
au.loop = true;
box.appendChild(au);
doc.body.appendChild(box);
var pb = box.querySelector('#eld-bgm-pb');
var nb = box.querySelector('#eld-bgm-nb');
var hbOpen = box.querySelector('#eld-hb-open');
var minBtn = box.querySelector('#eld-bgm-min');
var orb = box.querySelector('#eld-bgm-orb');
var hbOrb = box.querySelector('#eld-hb-orb');
var craftOpen = box.querySelector('#eld-craft-open');
var craftOrb = box.querySelector('#eld-craft-orb');
var uiBtn = box.querySelector('#eld-ui-btn');
var uiOrb = box.querySelector('#eld-ui-orb');
function getUiMode(){try{return topWin.localStorage.getItem('eld_ui_mode')||'auto';}catch(e){return 'auto';}}
function isPcUi(){var m=getUiMode();if(m==='pc')return true;if(m==='mob')return false;var vw=Math.max(topWin.innerWidth||0,(doc.documentElement&&doc.documentElement.clientWidth)||0);return vw>=768;}
function syncIframesUi(pc){
try{var chat=doc.getElementById('chat');if(!chat)return;var ifrs=chat.querySelectorAll('.mes iframe');for(var i=0;i<ifrs.length;i++){try{if(ifrs[i].contentDocument&&ifrs[i].contentDocument.body)ifrs[i].contentDocument.body.classList.toggle('eld-pc-mode',!!pc);}catch(e){}try{if(ifrs[i].contentWindow)ifrs[i].contentWindow.postMessage({type:'eld_ui_mode',pc:!!pc},'*');}catch(e){}}}catch(e){}
}
function applyUiMode(){
var pc=isPcUi(),m=getUiMode();
doc.body.classList.toggle('eld-pc-mode',pc);
if(doc.documentElement)doc.documentElement.classList.toggle('eld-pc-mode',pc);
var ic=pc?'💻':'📱',lbl=(m==='auto'?(pc?'💻自动':'📱自动'):(pc?'💻PC':'📱手机'));
var _vwU=Math.min(topWin.innerWidth||9999,(doc.documentElement&&doc.documentElement.clientWidth)||9999);if(uiBtn){uiBtn.textContent=(_vwU<520?ic:lbl);uiBtn.title='当前：'+lbl+'（点击循环切换：自动 ➔ PC高清 ➔ 手机紧凑）';}
if(uiOrb){uiOrb.textContent=ic;uiOrb.title='当前：'+lbl+'（点击循环切换：自动/PC/手机）';}
syncIframesUi(pc);
setTimeout(function(){if(typeof scanIframes==='function')scanIframes();},80);
}
function cycleUiMode(){
var cur=getUiMode(),nx=(cur==='auto'?'pc':(cur==='pc'?'mob':'auto'));
try{topWin.localStorage.setItem('eld_ui_mode',nx);}catch(e){}
applyUiMode();
}
var skinBtn = box.querySelector('#eld-skin-btn');
var skinOrb = box.querySelector('#eld-skin-orb');
var SKIN_META = {gold:{ic:'⚜️',n:'黑金圣殿'},frost:{ic:'❄️',n:'圣龙霜金'},crimson:{ic:'🌹',n:'绯月暗红'}};
function getUiSkin(){try{var s=topWin.localStorage.getItem('eld_ui_skin')||'gold';return SKIN_META[s]?s:'gold';}catch(e){return 'gold';}}
function syncIframesSkin(sk){
try{var chat=doc.getElementById('chat');if(!chat)return;var ifrs=chat.querySelectorAll('.mes iframe');for(var i=0;i<ifrs.length;i++){try{if(ifrs[i].contentDocument&&ifrs[i].contentDocument.body){var ib=ifrs[i].contentDocument.body;ib.classList.remove('eld-skin-frost','eld-skin-crimson');if(sk==='frost'||sk==='crimson')ib.classList.add('eld-skin-'+sk);}}catch(e){}try{if(ifrs[i].contentWindow)ifrs[i].contentWindow.postMessage({type:'eld_ui_skin',skin:sk},'*');}catch(e){}}}catch(e){}
}
function applyUiSkin(){
var sk=getUiSkin(),meta=SKIN_META[sk]||SKIN_META.gold;
['eld-skin-frost','eld-skin-crimson'].forEach(function(c){
doc.body.classList.remove(c);if(doc.documentElement)doc.documentElement.classList.remove(c);
});
if(sk!=='gold'){
doc.body.classList.add('eld-skin-'+sk);if(doc.documentElement)doc.documentElement.classList.add('eld-skin-'+sk);
}
if(skinBtn){skinBtn.textContent=meta.ic;skinBtn.title='当前皮肤：'+meta.n+'（点击循环切换：黑金圣殿 ➔ 圣龙霜金 ➔ 绯月暗红）';}
if(skinOrb){skinOrb.textContent=meta.ic;skinOrb.title='皮肤：'+meta.n;}
doc.querySelectorAll('.eld-sp-skin-btn, .custom-eld-sp-skin-btn').forEach(function(b){b.textContent=meta.ic;b.title='切换皮肤：'+meta.n;});
syncIframesSkin(sk);
}
function cycleUiSkin(){
var cur=getUiSkin(),nx=(cur==='gold'?'frost':(cur==='frost'?'crimson':'gold'));
try{topWin.localStorage.setItem('eld_ui_skin',nx);}catch(e){}
applyUiSkin();
}
var proseBtn = box.querySelector('#eld-prose-btn');
function isProseOn(){try{return topWin.localStorage.getItem('eld_prose_ui')!=='0';}catch(e){return true;}}
function applyProseMode(){
var on=isProseOn();
doc.body.classList.toggle('eld-prose-on',on);
try{doc.body.classList.toggle('eld-vn-off',topWin.localStorage.getItem('eld_vn_dlg')==='0');doc.body.classList.toggle('eld-stage-off',topWin.localStorage.getItem('eld_vn_stage')==='0');}catch(e){}
if(proseBtn){proseBtn.style.opacity=on?'1':'0.48';proseBtn.title='正文美化：'+(on?'已开启（点击关闭）':'已关闭（点击开启）');}
if(on&&typeof topWin.__eldStatusScan==='function')setTimeout(topWin.__eldStatusScan,40);
}
if(proseBtn)proseBtn.onclick=function(e){e.stopPropagation();if(suppressClick)return;try{topWin.localStorage.setItem('eld_prose_ui',isProseOn()?'0':'1');}catch(err){}applyProseMode();};
applyProseMode();
topWin.__eldCycleSkin=cycleUiSkin;topWin.__eldApplySkin=applyUiSkin;
if(skinBtn)skinBtn.onclick=function(e){e.stopPropagation();if(!suppressClick)cycleUiSkin();};
if(skinOrb)skinOrb.onclick=function(e){e.stopPropagation();if(!suppressClick)cycleUiSkin();};
applyUiSkin();
topWin.__eldApplyUiMode=applyUiMode;
if(uiBtn)uiBtn.onclick=function(e){e.stopPropagation();if(!suppressClick)cycleUiMode();};
if(uiOrb)uiOrb.onclick=function(e){e.stopPropagation();if(!suppressClick)cycleUiMode();};
applyUiMode();
function closeHandbook() {
var nodes = doc.querySelectorAll('#eld-hb-modal');
for (var i = 0; i < nodes.length; i++) nodes[i].remove();
if (topWin.__eldHbEsc) { try { doc.removeEventListener('keydown', topWin.__eldHbEsc); } catch (e) {} topWin.__eldHbEsc = null; }
}
function openHandbook(initTabK) {
if (topWin.__eldCraft && typeof topWin.__eldCraft.closeModal === 'function') topWin.__eldCraft.closeModal();
if (doc.getElementById('eld-hb-modal')) { closeHandbook(); return; }
_loadHbMod().then(function(mod){ if (mod && typeof mod.openHandbook === 'function') mod.openHandbook(initTabK); }).catch(function(e){ alert('手札与舆图加载失败：' + e); });
}
var ti = 0, mi = 0, wantPlay = false, isPlaying = false;
var statusText = '▶ ' + T[0].n;
var listeners = [];
au.volume = 0.65;
function notify() {
pb.textContent = statusText;
if (isPlaying) { box.classList.add('playing'); orb.textContent = '♫'; }
else { box.classList.remove('playing'); orb.textContent = '♪'; }
for (var k = 0; k < listeners.length; k++) {
try { listeners[k]({ text: statusText, isPlaying: isPlaying, ti: ti }); } catch (e) {}
}
}
function setStatus(txt) { statusText = txt; notify(); }
function updateVisibility() {
if (!isCurrentCard()) {
if (isPlaying || wantPlay) {
wantPlay = false; isPlaying = false;
try { au.pause(); } catch (e) {}
setStatus('▶ ' + T[ti].n);
}
box.style.display = 'none';
closeHandbook();
} else {
box.style.display = '';
notify();
}
}
function tryNode(idxM) {
isPlaying = false;
if (!wantPlay) return;
if (idxM >= M.length) {
wantPlay = false;
var ec = (au.error && au.error.code) ? (' (错误' + au.error.code + ')') : '';
setStatus('❌ 播放失败' + ec);
return;
}
mi = idxM;
setStatus(mi === 0 ? '⏳ 读取本地...' : '⏳ 缓冲中(' + mi + ')...');
au.src = M[mi] + T[ti].f;
au.load();
var p = au.play();
if (p && typeof p.catch === 'function') {
p.catch(function (e) {
if (e && e.name === 'NotAllowedError') { wantPlay = false; setStatus('▶ 点此出声'); }
else if (wantPlay) tryNode(mi + 1);
});
}
}
au.onerror = function () { if (wantPlay) tryNode(mi + 1); };
au.onplaying = function () { isPlaying = true; setStatus('❚❚ ' + T[ti].n); };
function togglePlay() {
if (isPlaying) {
wantPlay = false; isPlaying = false; au.pause(); setStatus('▶ ' + T[ti].n);
} else {
wantPlay = true;
if (au.src && au.readyState >= 2) au.play().catch(function () { tryNode(0); });
else tryNode(0);
}
}
function nextTrack() {
ti = (ti + 1) % T.length;
var was = isPlaying || wantPlay;
isPlaying = false; au.pause(); au.removeAttribute('src');
if (was) { wantPlay = true; tryNode(0); }
else setStatus('▶ ' + T[ti].n);
}
var dragging = false, moved = false, suppressClick = false;
var startX = 0, startY = 0, startLeft = 0, startTop = 0;
function clampPos(left, top) {
var vw = Math.min(topWin.innerWidth || 0, (doc.documentElement && doc.documentElement.clientWidth) || (topWin.innerWidth || 0));
var vh = Math.min(topWin.innerHeight || 0, (doc.documentElement && doc.documentElement.clientHeight) || (topWin.innerHeight || 0));
var rect = box.getBoundingClientRect();
var bw = Math.min(rect.width || 74, Math.max(74, vw - 12));
var maxL = Math.max(6, vw - bw - 6);
var maxT = Math.max(6, vh - (rect.height || 36) - 6);
var cl = Math.min(Math.max(6, left), maxL);
var ct = Math.min(Math.max(6, top), maxT);
box.style.left = cl + 'px'; box.style.top = ct + 'px'; box.style.right = 'auto'; box.style.bottom = 'auto';
return { left: cl, top: ct };
}
function ensureInView() {
var vw = Math.min(topWin.innerWidth || 0, (doc.documentElement && doc.documentElement.clientWidth) || (topWin.innerWidth || 0));
var r = box.getBoundingClientRect();
if (!vw || !r.width) return;
if ((box.style.left && box.style.left !== 'auto') || r.left < 6 || r.right > vw - 6) clampPos(r.left, r.top);
}
try {
var _bgmMinS = topWin.localStorage.getItem('eld_bgm_min'); if (_bgmMinS === null || _bgmMinS === '1') box.classList.add('collapsed');
var savedPos = JSON.parse(topWin.localStorage.getItem('eld_bgm_pos') || 'null');
if (savedPos && typeof savedPos.left === 'number' && typeof savedPos.top === 'number') clampPos(savedPos.left, savedPos.top);
else ensureInView();
} catch (e) {}
setTimeout(ensureInView, 60);
function onDown(cx, cy) { var r = box.getBoundingClientRect(); dragging = true; moved = false; startX = cx; startY = cy; startLeft = r.left; startTop = r.top; }
function onMove(cx, cy) {
if (!dragging) return;
var dx = cx - startX, dy = cy - startY;
if (!moved && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) moved = true;
if (moved) clampPos(startLeft + dx, startTop + dy);
}
function onUp() {
if (!dragging) return;
dragging = false;
if (moved) {
suppressClick = true; setTimeout(function () { suppressClick = false; }, 60);
var r = box.getBoundingClientRect();
try { topWin.localStorage.setItem('eld_bgm_pos', JSON.stringify({ left: Math.round(r.left), top: Math.round(r.top) })); } catch (e) {}
}
}
if (typeof topWin.__eldBgmOff === 'function') { try { topWin.__eldBgmOff(); } catch (e) {} }
function onMM(e) { onMove(e.clientX, e.clientY); }
function onTM(e) { if (dragging && e.touches && e.touches.length === 1) onMove(e.touches[0].clientX, e.touches[0].clientY); }
function onRS() { if(typeof topWin.__eldApplyUiMode==='function')topWin.__eldApplyUiMode(); ensureInView(); }
box.addEventListener('mousedown', function (e) { if (e.button === 0) onDown(e.clientX, e.clientY); });
box.addEventListener('touchstart', function (e) { if (e.touches && e.touches.length === 1) onDown(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
doc.addEventListener('mousemove', onMM);
doc.addEventListener('mouseup', onUp);
doc.addEventListener('touchmove', onTM, { passive: true });
doc.addEventListener('touchend', onUp);
topWin.addEventListener('resize', onRS);
topWin.__eldBgmOff = function () {
doc.removeEventListener('mousemove', onMM); doc.removeEventListener('mouseup', onUp);
doc.removeEventListener('touchmove', onTM); doc.removeEventListener('touchend', onUp);
topWin.removeEventListener('resize', onRS);
};
pb.onclick = function (e) { e.stopPropagation(); if (!suppressClick) togglePlay(); };
nb.onclick = function (e) { e.stopPropagation(); if (!suppressClick) nextTrack(); };
hbOpen.onclick = function (e) { e.stopPropagation(); if (!suppressClick) openHandbook(); };
if (hbOrb) hbOrb.onclick = function (e) { e.stopPropagation(); if (!suppressClick) openHandbook(); };
function openCraftFromBar() { closeHandbook(); if (topWin.__eldCraft && typeof topWin.__eldCraft.openModal === 'function') topWin.__eldCraft.openModal(); }
if (craftOpen) craftOpen.onclick = function (e) { e.stopPropagation(); if (!suppressClick) openCraftFromBar(); };
if (craftOrb) craftOrb.onclick = function (e) { e.stopPropagation(); if (!suppressClick) openCraftFromBar(); };
minBtn.onclick = function (e) {
e.stopPropagation(); if (suppressClick) return;
box.classList.add('collapsed');
ensureInView();
try { topWin.localStorage.setItem('eld_bgm_min', '1'); } catch (err) {}
};
orb.onclick = function (e) {
e.stopPropagation(); if (suppressClick) return;
box.classList.remove('collapsed');
ensureInView();
if (typeof topWin.requestAnimationFrame === 'function') topWin.requestAnimationFrame(ensureInView);
try { topWin.localStorage.setItem('eld_bgm_min', '0'); } catch (err) {}
};
function destroy() {
try { wantPlay = false; isPlaying = false; au.pause(); au.removeAttribute('src'); } catch (e) {}
if (typeof topWin.__eldBgmOff === 'function') { try { topWin.__eldBgmOff(); } catch (e) {} }
closeHandbook();
['eld-float-bgm', 'eld-float-bgm-style', 'eld-hb-modal'].forEach(function (id) {
var nodes = doc.querySelectorAll('#' + id);
for (var i = 0; i < nodes.length; i++) nodes[i].remove();
});
try { delete topWin.__eldBgm; } catch (e) { topWin.__eldBgm = null; }
}
topWin.__eldBgm = {
ver: 68, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy,
getState: function () { return { text: statusText, isPlaying: isPlaying, ti: ti }; },
subscribe: function (fn) { if (typeof fn === 'function') { listeners.push(fn); fn({ text: statusText, isPlaying: isPlaying, ti: ti }); } },
sync: updateVisibility
};
updateVisibility();
}
var scanStatus = (function(){
(function injectStatusCss() {
var SID = 'eld-sp-global-style';
var old = doc.getElementById(SID);
if (old && old.getAttribute('data-v') === '6700') return;
if (old) old.remove();
var rawRules = [
['.eld-sp-card', 'width:100%;max-width:390px;margin:10px auto 6px;background:linear-gradient(180deg,#17130c 0%,#0b0906 100%);border:1px solid #6b5836;border-radius:4px;padding:11px 12px;font-family:Georgia,"Songti SC",serif;color:#c9b98f;font-size:11.5px;box-shadow:0 4px 14px rgba(0,0,0,.55),inset 0 0 0 1px #241d11;contain:layout style;'],
['.eld-sp-hd', 'display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:5px 6px;padding-bottom:6px;margin-bottom:5px;border-bottom:1px solid #3d3421;'],
['.eld-sp-brand', 'order:1;white-space:nowrap;flex-shrink:0;font-size:13px;color:#f0e4c3;letter-spacing:2px;font-weight:bold;'],
['.eld-sp-lv', 'order:3;flex:1 0 100%;width:100%;box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;gap:2px 5px;line-height:1.45;font-size:10.5px;color:#e3c16f;background:#211a0f;border:1px solid #5c4b2e;border-radius:3px;padding:4px 8px;'],
['.eld-sp-badges', 'display:none;flex-wrap:wrap;gap:4px;margin-bottom:6px;'],
['.eld-sp-meta', 'display:flex;flex-direction:column;align-items:stretch;gap:4px;background:#120f09;border:1px solid #2b2316;border-radius:2px;padding:5px 8px;margin-bottom:5px;font-size:10px;color:#a6956c;'],
['.eld-sp-loc', 'display:block;width:100%;color:#e3d6ae;line-height:1.4;word-break:break-word;border-bottom:1px dashed #2b2316;padding-bottom:3px;'],
['.eld-sp-time', 'display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:4px;white-space:normal;'],
['.eld-sp-cal', 'display:none;background:#19140b;border:1px dashed #4a3d26;border-radius:2px;padding:3px 7px;margin-bottom:6px;font-size:9.5px;color:#d9b56c;line-height:1.4;'],
['.eld-sp-title-row', 'display:flex;align-items:center;gap:6px;background:#1a140b;border:1px solid #4d3e24;border-radius:2px;padding:3px 8px;margin-bottom:8px;font-size:10.5px;'],
['.eld-sp-title-lbl', 'color:#c9a24a;white-space:nowrap;'],
['.eld-sp-tval', 'color:#f5deb0;display:flex;align-items:center;gap:5px;flex-wrap:wrap;'],
['.eld-t-pill', 'display:inline-block;padding:0 5px;border-radius:2px;font-size:10px;border:1px solid #6b5836;background:#241c0e;color:#f5deb0;'],
['.eld-o-pill', 'display:inline-block;padding:0 5px;border-radius:2px;font-size:10px;border:1px solid #4d78a6;background:#132030;color:#c8e4ff;'],
['.eld-dur-bar', 'width:100%;height:3px;background:#1c1710;border-radius:1px;overflow:hidden;margin-top:3px;'],
['.eld-dur-fill,.eld-sp-bf,.eld-mb-f,.eld-a-bf', 'height:100%;'],
['.eld-sp-bars', 'display:flex;flex-direction:column;gap:5px;margin-bottom:9px;'],
['.eld-sp-brow', 'display:flex;align-items:center;gap:7px;font-size:10.5px;'],
['.eld-sp-bl', 'width:26px;color:#9c8a63;'],
['.eld-sp-bt', 'flex:1;height:8px;background:#1c1710;border:1px solid #3d3421;border-radius:2px;overflow:hidden;'],
['.eld-bf-hp', 'background:linear-gradient(90deg,#7a231d,#cf4236);'],
['.eld-bf-mp', 'background:linear-gradient(90deg,#1d4b7a,#3f88d1);'],
['.eld-bf-ex', 'background:linear-gradient(90deg,#7a5c22,#d1a94d);'],
['.eld-sp-bn', 'width:74px;text-align:right;font-size:10px;color:#d6c69c;font-variant-numeric:tabular-nums;'],
['.eld-sp-grid', 'display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px;font-size:11px;'],
['.eld-sp-cell', 'background:#120f09;border:1px solid #2b2316;border-radius:2px;padding:4px 7px;'],
['.eld-sp-bcell.eld-b-locked', 'opacity:.52;border-style:dashed;background:#0e0c09;padding:2px 7px;display:flex;align-items:center;justify-content:space-between;gap:6px;'],
['.eld-sp-bcell.eld-b-locked .eld-sp-ch', 'margin-bottom:0;font-size:9px;'],
['.eld-sp-brow.eld-hp-low .eld-bf-hp', 'box-shadow:0 0 8px rgba(255,82,82,.85);animation:eldHpPulse 1.4s ease-in-out infinite;'],
['.eld-sp-brow.eld-hp-low .eld-sp-bn', 'color:#ff8a80;font-weight:bold;'],
['.eld-sp-qbar', 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:7px;padding-top:6px;border-top:1px dashed #3d3421;'],
['.eld-sp-qbtn', 'cursor:pointer;padding:3px 4px;border-radius:2px;font-family:inherit;font-size:10px;background:#1a140c;border:1px solid #594828;color:#e3d2a4;text-align:center;line-height:1.3;touch-action:manipulation;'],
['.eld-sp-qbtn:active', 'background:#332613;border-color:#f0c960;color:#fff;'],
['body.eld-skin-frost .eld-sp-qbar', 'border-top-color:#264159;'],
['body.eld-skin-frost .eld-sp-qbtn', 'background:#122030;border-color:#446e91;color:#d6ecff;'],
['body.eld-skin-crimson .eld-sp-qbar', 'border-top-color:#421925;'],
['body.eld-skin-crimson .eld-sp-qbtn', 'background:#240d15;border-color:#802e42;color:#ffd6e2;'],
['#eld-det-modal .dm-box.eld-dm-t-iron', 'border-top:3px solid #9ba3ad;'],
['#eld-det-modal .dm-box.eld-dm-t-fine', 'border-top:3px solid #d4dde8;'],
['#eld-det-modal .dm-box.eld-dm-t-magic', 'border-top:3px solid #5bc0f8;'],
['#eld-det-modal .dm-box.eld-dm-t-epic', 'border-top:3px solid #c97bff;'],
['#eld-det-modal .dm-box.eld-dm-t-relic', 'border-top:3px solid #ffd54f;box-shadow:0 8px 30px rgba(255,213,79,.22);'],
['#eld-det-modal .dm-box.eld-dm-t-taboo', 'border-top:3px solid #ff5277;'],
['body.eld-prose-on #chat .mes_text', 'line-height:1.75;'],
['body.eld-prose-on #chat .mes_text p', 'margin-bottom:0.62em;'],
['body.eld-prose-on #chat .mes_text .eld-dlg', 'color:#f7ecd2;text-shadow:0 0 1px rgba(240,210,130,.12);'],
['body.eld-prose-on.eld-skin-frost #chat .mes_text .eld-dlg', 'color:#e6f4ff;text-shadow:0 0 1px rgba(130,200,255,.15);'],
['body.eld-prose-on.eld-skin-crimson #chat .mes_text .eld-dlg', 'color:#ffe6ee;text-shadow:0 0 1px rgba(255,140,170,.15);'],
['body.eld-prose-on #chat .mes_text hr', 'border:none;height:1px;margin:14px auto;width:78%;background:linear-gradient(90deg,transparent,rgba(201,162,74,.65),transparent);position:relative;overflow:visible;'],
['body.eld-prose-on #chat .mes_text hr::after', 'content:"✦";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:0 7px;font-size:10px;color:#d8b35a;background:var(--SmartThemeBlurTintColor,#14110c);line-height:1;'],
['body.eld-prose-on.eld-skin-frost #chat .mes_text hr', 'background:linear-gradient(90deg,transparent,rgba(114,164,204,.75),transparent);'],
['body.eld-prose-on.eld-skin-frost #chat .mes_text hr::after', 'color:#8ec5eb;'],
['body.eld-prose-on.eld-skin-crimson #chat .mes_text hr', 'background:linear-gradient(90deg,transparent,rgba(200,80,108,.75),transparent);'],
['body.eld-prose-on.eld-skin-crimson #chat .mes_text hr::after', 'color:#e87a93;'],
['body.eld-prose-on #chat .mes_text .eld-sys-line', 'display:block;padding:4px 8px;margin:6px 0;border-left:2.5px solid #c9a24a;background:rgba(201,162,74,0.08);border-radius:0 3px 3px 0;color:#f0dfae;font-size:0.93em;'],
['body.eld-prose-on.eld-skin-frost #chat .mes_text .eld-sys-line', 'border-left-color:#72a4cc;background:rgba(114,164,204,0.10);color:#d6ecff;'],
['body.eld-prose-on.eld-skin-crimson #chat .mes_text .eld-sys-line', 'border-left-color:#c95068;background:rgba(201,80,104,0.10);color:#ffd6e2;'],
['.eld-sp-card.eld-tod-dawn', 'box-shadow:0 4px 16px rgba(0,0,0,.55),inset 0 2px 12px rgba(255,196,112,.16);'],
['.eld-sp-card.eld-tod-day', 'box-shadow:0 4px 16px rgba(0,0,0,.55),inset 0 2px 12px rgba(135,206,250,.12);'],
['.eld-sp-card.eld-tod-dusk', 'box-shadow:0 4px 16px rgba(0,0,0,.55),inset 0 2px 12px rgba(255,140,80,.16);'],
['.eld-sp-card.eld-tod-night', 'box-shadow:0 4px 16px rgba(0,0,0,.65),inset 0 2px 14px rgba(154,116,240,.18);'],
['.eld-sp-ctxbar', 'display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;padding-top:5px;border-top:1px dashed #2e2618;'],
['.eld-sp-ctxbtn', 'cursor:pointer;padding:2px 7px;border-radius:10px;font-family:inherit;font-size:9.5px;background:#15120c;border:1px solid #4d3f25;color:#d6c69c;line-height:1.35;touch-action:manipulation;'],
['.eld-sp-ctxbtn:active', 'background:#2e2414;border-color:#d4af37;color:#fff;'],
['body.eld-skin-frost .eld-sp-ctxbtn', 'background:#0f1c29;border-color:#3b6182;color:#cfe7fc;'],
['body.eld-skin-crimson .eld-sp-ctxbtn', 'background:#1e0b12;border-color:#6e2839;color:#f7ced9;'],
['.eld-live-tag', 'display:inline-block;margin-left:4px;padding:0 3px;border-radius:2px;font-size:8px;background:#192b1d;border:1px solid #488557;color:#9be0a8;vertical-align:middle;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-box', 'position:relative;display:flex;align-items:flex-start;gap:10px;margin:9px 0;padding:9px 11px 9px 10px;background:linear-gradient(135deg,rgba(24,20,13,.88),rgba(14,12,9,.94));border:1px solid var(--vn-bd,#8a7243);border-left:3px solid var(--vn-ac,#d4af37);border-radius:5px;box-shadow:0 3px 12px rgba(0,0,0,.42);'],
['body.eld-prose-on.eld-skin-frost:not(.eld-vn-off) #chat .mes_text .eld-vn-box', 'background:linear-gradient(135deg,rgba(14,26,42,.90),rgba(8,16,28,.95));'],
['body.eld-prose-on.eld-skin-crimson:not(.eld-vn-off) #chat .mes_text .eld-vn-box', 'background:linear-gradient(135deg,rgba(32,11,18,.90),rgba(16,6,10,.95));'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava', 'flex:0 0 54px;width:54px;height:74px;border-radius:5px;border:1.5px solid var(--vn-ac,#d4af37);background:radial-gradient(circle at 35% 30%,var(--vn-bg2,#332714),var(--vn-bg1,#141009));overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;box-shadow:0 2px 8px rgba(0,0,0,.55);margin-top:1px;cursor:pointer;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava.is-mono', 'flex:0 0 48px;width:48px;height:48px;cursor:default;'],
['body.eld-pc-mode.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava', 'flex:0 0 64px;width:64px;height:88px;'],
['body.eld-pc-mode.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava.is-mono', 'flex:0 0 58px;width:58px;height:58px;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava img', 'width:100% !important;height:100% !important;max-width:none !important;max-height:none !important;min-width:100% !important;min-height:100% !important;margin:0 !important;padding:0 !important;border:none !important;border-radius:0 !important;object-fit:cover !important;object-position:50% 6% !important;transform:scale(1.85);transform-origin:50% 8%;display:block !important;transition:transform .18s ease;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava:hover img', 'transform:scale(1.96);'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-zoom-ic', 'position:absolute;right:2px;bottom:2px;font-size:8.5px;line-height:1;padding:1px 3px;border-radius:3px;background:rgba(8,10,16,.72);color:#f5deb0;pointer-events:none;opacity:.85;'],
['body.eld-prose-on:not(.eld-vn-off):not(.eld-stage-off) #chat .mes_text .eld-vn-stage', 'margin:4px 0 10px;border:1px solid rgba(207,162,76,.46);border-radius:6px;background:linear-gradient(135deg,rgba(20,17,12,.90),rgba(10,12,17,.94));box-shadow:0 4px 14px rgba(0,0,0,.44);overflow:hidden;'],
['body.eld-prose-on.eld-skin-frost:not(.eld-vn-off):not(.eld-stage-off) #chat .mes_text .eld-vn-stage', 'border-color:rgba(114,164,204,.52);background:linear-gradient(135deg,rgba(12,24,40,.92),rgba(7,14,26,.95));'],
['body.eld-prose-on.eld-skin-crimson:not(.eld-vn-off):not(.eld-stage-off) #chat .mes_text .eld-vn-stage', 'border-color:rgba(184,72,96,.54);background:linear-gradient(135deg,rgba(30,10,18,.92),rgba(14,5,9,.95));'],
['body:not(.eld-prose-on) #chat .mes_text .eld-vn-stage, body.eld-vn-off #chat .mes_text .eld-vn-stage, body.eld-stage-off #chat .mes_text .eld-vn-stage', 'display:none !important;'],
['#chat .mes_text .eld-stage-hd', 'display:flex;align-items:center;justify-content:space-between;padding:5px 10px;font-size:10.5px;color:#ecd090;background:rgba(0,0,0,.28);border-bottom:1px solid rgba(207,162,76,.22);cursor:pointer;user-select:none;'],
['body.eld-skin-frost #chat .mes_text .eld-stage-hd', 'color:#b8deff;border-bottom-color:rgba(114,164,204,.24);'],
['body.eld-skin-crimson #chat .mes_text .eld-stage-hd', 'color:#ffb8cc;border-bottom-color:rgba(184,72,96,.26);'],
['#chat .mes_text .eld-vn-stage.is-fold .eld-stage-hd', 'border-bottom:none;'],
['#chat .mes_text .eld-vn-stage.is-fold .eld-stage-track', 'display:none;'],
['#chat .mes_text .eld-stage-track', 'display:flex;gap:8px;padding:8px 9px 9px;overflow-x:auto;-webkit-overflow-scrolling:touch;'],
['#chat .mes_text .eld-stage-card', 'flex:0 0 112px;width:112px;height:168px;position:relative;border-radius:6px;overflow:hidden;border:1.5px solid var(--vn-ac,#d4af37);background:radial-gradient(circle at 50% 20%,var(--vn-bg2,#2d2416),var(--vn-bg1,#0d0b08));box-shadow:0 4px 12px rgba(0,0,0,.55);cursor:pointer;'],
['body.eld-pc-mode #chat .mes_text .eld-stage-card', 'flex:0 0 136px;width:136px;height:204px;'],
['#chat .mes_text .eld-stage-card img', 'width:100% !important;height:100% !important;max-width:none !important;max-height:none !important;min-width:100% !important;min-height:100% !important;margin:0 !important;padding:0 !important;border:none !important;border-radius:0 !important;object-fit:cover !important;object-position:50% 8% !important;display:block !important;transition:transform .2s ease;'],
['#chat .mes_text .eld-stage-card:hover img', 'transform:scale(1.04);'],
['#chat .mes_text .eld-stage-cap', 'position:absolute;left:0;right:0;bottom:0;padding:16px 6px 4px;background:linear-gradient(180deg,transparent,rgba(6,8,14,.92) 72%);display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:10.5px;font-weight:bold;color:var(--vn-ac,#ffe082);text-shadow:0 1px 4px #000;'],
['#chat .mes_text .eld-stage-fac', 'font-size:9px;opacity:.88;'],
['#eld-vn-lightbox,#eld-vn-lightbox *', 'box-sizing:border-box !important;'],
['#eld-vn-lightbox', 'position:fixed !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;width:100% !important;height:100% !important;height:100dvh !important;margin:0 !important;z-index:2147483006 !important;background:rgba(5,7,12,.90) !important;display:flex !important;flex-direction:column !important;align-items:center !important;justify-content:flex-start !important;padding:54px 12px 18px !important;padding-top:max(54px,calc(env(safe-area-inset-top,0px) + 48px)) !important;padding-bottom:max(18px,calc(env(safe-area-inset-bottom,0px) + 14px)) !important;overflow:hidden !important;touch-action:manipulation !important;'],
['#eld-vn-lightbox .eld-lb-stage', 'flex:1 1 0 !important;min-height:0 !important;min-width:0 !important;width:100% !important;display:flex !important;align-items:center !important;justify-content:center !important;overflow:hidden !important;margin:0 !important;padding:0 !important;'],
['#eld-vn-lightbox .eld-lb-img', 'display:block !important;width:auto !important;height:auto !important;max-width:100% !important;max-height:100% !important;min-width:0 !important;min-height:0 !important;margin:0 auto !important;padding:0 !important;transform:none !important;position:static !important;border-radius:8px !important;border:1.5px solid var(--vn-ac,#d4af37) !important;box-shadow:0 12px 44px rgba(0,0,0,.85) !important;object-fit:contain !important;background:#0a0c12 !important;'],
['#eld-vn-lightbox .eld-lb-bar', 'flex:0 0 auto !important;margin-top:10px !important;max-width:96vw !important;display:flex !important;flex-wrap:wrap !important;align-items:center !important;justify-content:center !important;gap:6px !important;padding:6px 12px !important;border-radius:16px !important;border:1px solid rgba(207,162,76,.48) !important;background:rgba(14,16,22,.94) !important;color:#f6ebd0 !important;font-size:12px !important;font-family:Georgia,"Songti SC",serif !important;'],
['#eld-vn-lightbox .eld-lb-nav', 'cursor:pointer !important;padding:2px 8px !important;border-radius:10px !important;border:1px solid rgba(154,214,255,.45) !important;background:rgba(18,32,48,.85) !important;color:#d6ecff !important;font-size:11px !important;line-height:1.3 !important;touch-action:manipulation !important;'],
['#eld-vn-lightbox .eld-lb-var', 'font-size:10.5px !important;color:#cde4f5 !important;padding:1px 6px !important;border-radius:8px !important;background:rgba(255,255,255,.07) !important;white-space:nowrap !important;'],
['#eld-vn-lightbox .eld-lb-pin', 'cursor:pointer !important;padding:2px 8px !important;border-radius:10px !important;border:1px solid rgba(160,180,200,.42) !important;background:rgba(26,30,38,.88) !important;color:#d2dce6 !important;font-size:10.5px !important;line-height:1.3 !important;touch-action:manipulation !important;'],
['#eld-vn-lightbox .eld-lb-pin.is-pin', 'border-color:#ffe082 !important;background:rgba(66,48,14,.92) !important;color:#ffe49e !important;font-weight:bold !important;'],
['#eld-vn-lightbox .eld-lb-x', 'cursor:pointer !important;padding:2px 8px !important;border-radius:12px !important;border:1px solid rgba(207,162,76,.5) !important;background:rgba(48,36,18,.8) !important;color:#ffe49e !important;font-size:11px !important;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-mono', 'display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1;color:var(--vn-fg,#f5deb0);font-family:Georgia,"Songti SC",serif;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-mono .m-ic', 'font-size:13px;margin-bottom:1px;opacity:.92;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-mono .m-ch', 'font-size:17px;font-weight:bold;text-shadow:0 1px 4px rgba(0,0,0,.7);'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-main', 'flex:1;min-width:0;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-hd', 'display:flex;align-items:center;gap:6px;margin-bottom:3px;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-nm', 'font-size:11.5px;font-weight:bold;color:var(--vn-ac,#ffe082);letter-spacing:.8px;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-tag', 'font-size:8.5px;padding:0 4px;border-radius:2px;border:1px solid var(--vn-bd,#6b5836);color:var(--vn-fg,#d6c69c);opacity:.88;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-txt', 'font-size:1.07em;line-height:1.72;color:#f7ecd2;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-pre', 'display:none !important;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-tone', 'font-size:10px;opacity:.78;color:#d6c69c;font-style:italic;'],
['body.eld-prose-on.eld-skin-frost:not(.eld-vn-off) #chat .mes_text .eld-vn-txt', 'color:#e8f4ff;'],
['body.eld-prose-on.eld-skin-crimson:not(.eld-vn-off) #chat .mes_text .eld-vn-txt', 'color:#ffe8f0;'],
['body.eld-vn-off #chat .mes_text .eld-vn-ava, body.eld-vn-off #chat .mes_text .eld-vn-hd, body:not(.eld-prose-on) #chat .mes_text .eld-vn-ava, body:not(.eld-prose-on) #chat .mes_text .eld-vn-hd', 'display:none !important;'],
['body.eld-vn-off #chat .mes_text .eld-vn-box, body:not(.eld-prose-on) #chat .mes_text .eld-vn-box', 'display:block;padding:0;margin:0 0 0.62em;background:none;border:none;box-shadow:none;'],
['body.eld-vn-off #chat .mes_text .eld-vn-txt, body:not(.eld-prose-on) #chat .mes_text .eld-vn-txt', 'font-size:1em;color:inherit;'],

['.eld-sp-eqclick', 'cursor:pointer;transition:border-color .15s;'],
['.eld-sp-eqclick:hover,.eld-sp-eqclick:active', 'border-color:#c9a24a;background:#1a140c;'],
['.eld-bar-note', 'font-size:9px;padding:0 4px;margin-left:3px;border-radius:2px;background:#261a0e;border:1px solid #8a6228;color:#ffd57a;white-space:nowrap;max-width:110px;overflow:hidden;text-overflow:ellipsis;'],
['.eld-bar-note.lock', 'background:#2e1114;border-color:#b8424a;color:#ff9ea6;font-weight:bold;'],
['.eld-bar-note:empty', 'display:none;'],
['.eld-sk-fold,.eld-bag-fold', 'margin:2px 0;width:100%;'],
['.eld-sk-sum,.eld-bag-sum', 'display:flex;align-items:center;justify-content:space-between;gap:5px;cursor:pointer;list-style:none;padding:3px 8px;background:#17130c;border:1px solid #4d3e24;border-radius:3px;color:#f0e4c3;font-size:10.5px;user-select:none;flex-wrap:wrap;'],
['.eld-sk-sum:active,.eld-bag-sum:active', 'background:#241c0f;border-color:#c9a24a;'],
['.eld-sk-cnt,.eld-bag-cnts', 'display:inline-flex;flex-wrap:wrap;gap:3px;font-size:9px;color:#a89670;'],
['.eld-mini-ctag', 'padding:0 4px;border-radius:2px;background:#1e1810;border:1px solid #3d3421;color:#d9b56c;'],
['.eld-sk-body,.eld-bag-body', 'margin-top:4px;padding:6px 7px;background:#100d08;border:1px solid #332a1a;border-radius:3px;display:flex;flex-direction:column;gap:5px;'],
['.eld-sk-grp-h', 'font-size:9.5px;color:#a6956c;margin-bottom:2px;'],
['.eld-chip-wrap', 'display:flex;flex-wrap:wrap;gap:4px;'],
['.eld-sk-chip', 'cursor:pointer;display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:2px;font-size:10px;background:#1c160e;border:1px solid #594828;color:#f0e4c3;user-select:none;'],
['.eld-sk-chip.holy', 'background:#2b200d;border-color:#d4af37;color:#ffe699;'],
['.eld-sk-chip.gear', 'background:#141e26;border-color:#4a7a9e;color:#c2e4ff;'],
['.eld-sk-chip.util', 'background:#141f18;border-color:#3f6e52;color:#b2ebd0;'],
['.eld-sk-chip:active', 'background:#332614;border-color:#ffe082;'],
['.eld-bag-cat', 'background:#13100a;border:1px solid #2e2618;border-radius:3px;padding:3px 6px;'],
['.eld-bag-cat.eld-bag-all', 'border-color:#6b5836;background:#17130c;'],
['.eld-bag-cat > summary', 'cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#e3d6ae;padding:2px 1px;user-select:none;'],
['.eld-bag-cat-b', 'margin-top:4px;padding-top:4px;border-top:1px dashed #2b2316;display:flex;flex-wrap:wrap;gap:4px;'],
['.eld-item-chip', 'display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:2px;font-size:10px;line-height:1.35;'],
['.eld-item-chip.clickable', 'cursor:pointer;background:#1f190f;border:1px solid #7a6236;color:#f5e4b8;user-select:none;'],
['.eld-item-chip.clickable:active', 'background:#332612;border-color:#f0c960;color:#fff;'],
['.eld-item-chip.plain', 'cursor:default;background:#120f0a;border:1px solid #292218;color:#9e9278;'],
['.eld-item-i', 'font-size:8.5px;color:#c9a24a;opacity:.85;'],
['#eld-det-modal,#eld-det-modal *', 'box-sizing:border-box !important;'],
['#eld-det-modal', 'position:fixed !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;width:100% !important;height:100% !important;height:100dvh !important;margin:0 !important;z-index:2147483005 !important;background:rgba(6,5,3,.78) !important;display:flex !important;align-items:flex-start !important;justify-content:center !important;padding:86px 14px 28px !important;padding-top:max(86px,calc(env(safe-area-inset-top,0px) + 68px)) !important;font-family:Georgia,"Songti SC",serif !important;touch-action:manipulation !important;'],
['#eld-det-modal .dm-box', 'width:100%;max-width:360px;max-height:calc(100dvh - 126px);margin-top:min(5vh,28px);background:#130f0a;border:1px solid #c9a24a;border-radius:6px;color:#d6c69c;box-shadow:0 10px 30px rgba(0,0,0,.9);display:flex;flex-direction:column;overflow:hidden;'],
['#eld-det-modal .dm-hd', 'flex-shrink:0;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px 8px 12px;background:#1c160e;border-bottom:1px solid #4a3d26;'],
['#eld-det-modal .dm-tt', 'font-size:13px;font-weight:bold;color:#fff2c2;min-width:0;line-height:1.35;word-break:break-word;'],
['#eld-det-modal .dm-x', 'flex-shrink:0;width:26px;height:26px;min-width:26px;padding:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;background:#2b1e12;border:1px solid #8a7243;border-radius:50%;color:#f3e7c6;font-size:13px;font-weight:bold;line-height:1;font-family:inherit;touch-action:manipulation;'],
['#eld-det-modal .dm-x:active', 'background:#4a321a;border-color:#f0c960;color:#fff;'],
['#eld-det-modal .dm-bd', 'padding:10px 12px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;font-size:11px;line-height:1.55;display:flex;flex-direction:column;gap:6px;flex:1;min-height:0;'],
['#eld-det-modal .dm-row', 'background:#0e0b07;border:1px solid #2e2618;border-radius:3px;padding:5px 8px;'],
['#eld-det-modal .dm-tag', 'display:inline-block;padding:0 5px;margin:1px 3px 1px 0;border-radius:2px;font-size:9.5px;background:#211a0f;border:1px solid #5c4b2e;color:#e3c16f;'],
['#eld-det-modal .dm-ench-li', 'margin:3px 0;padding:3px 6px;background:#15110a;border-left:2px solid #c9a24a;border-radius:2px;font-size:10.5px;line-height:1.45;'],
['#eld-det-modal .dm-pbar', 'width:100%;height:7px;background:#1c1710;border:1px solid #4a3d26;border-radius:2px;overflow:hidden;margin:4px 0;'],
['#eld-det-modal .dm-pfill', 'height:100%;background:linear-gradient(90deg,#8a621c,#f0c960);'],
['.eld-vc-wrap', 'display:inline-flex;flex-wrap:wrap;gap:3px;vertical-align:middle;'],
['.eld-craft-chip', 'cursor:pointer;display:inline-flex;align-items:center;gap:3px;padding:1px 6px;border-radius:2px;font-size:10px;background:#211a0e;border:1px solid #7a6236;color:#f5deb0;user-select:none;'],
['.eld-craft-chip:active', 'background:#362812;border-color:#f0c960;color:#fff;'],
['.eld-apt-pill.clickable,.eld-feat-pill.clickable,.eld-combo-pill.clickable', 'cursor:pointer;user-select:none;'],
['.eld-apt-pill.clickable:active,.eld-feat-pill.clickable:active,.eld-combo-pill.clickable:active', 'filter:brightness(1.2);'],
['.eld-race-chip', 'cursor:pointer;display:inline-flex;align-items:center;gap:2px;padding:1px 6px;margin:0 1px;border-radius:2px;background:#292011;border:1px solid #8a7243;color:#fff0c2;user-select:none;max-width:100%;white-space:normal;word-break:break-word;'],
['.eld-race-chip:active', 'background:#3d2d14;border-color:#f0c960;color:#fff;'],
['#eld-det-modal .dm-syn-row', 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 7px;border-radius:3px;margin:3px 0;font-size:10.5px;border:1px solid #3c7349;background:#122417;color:#c9f5d2;'],
['#eld-det-modal .dm-syn-row.dim', 'border:1px dashed #3d3528;background:#12100d;color:#8a806e;opacity:.62;'],
['.eld-m-extrow', 'margin-top:4px;padding-top:4px;border-top:1px dashed #2b2316;display:flex;flex-wrap:wrap;align-items:center;gap:3px;font-size:10px;'],
['.eld-m-eqlink', 'cursor:pointer;border-bottom:1px dashed #7a6236;color:#f0e4c3;'],
['.eld-m-eqlink:active', 'color:#fff2c2;'],
['.eld-m-card,.eld-a-card,.eld-q-card', 'display:block !important;visibility:visible !important;'],
['.eld-sp-ch', 'font-size:9.5px;color:#8a7a55;'],
['.eld-sp-cv', 'color:#e3d6ae;margin-top:1px;'],
['.eld-wealth-val', 'color:#e3c16f;margin-top:1px;display:flex;align-items:center;justify-content:space-between;gap:4px;flex-wrap:wrap;'],
['.eld-sp-st', 'color:#f0e4c3;margin-top:1px;'],
['.eld-sp-info', 'display:flex;flex-direction:column;gap:5px;font-size:11px;line-height:1.45;border-top:1px solid #2b2316;padding-top:6px;'],
['.eld-k', 'color:#8a7a55;'], ['.eld-v', 'color:#d6c69c;'], ['.eld-vs', 'color:#e3c16f;'], ['.eld-vc', 'color:#d9b56c;'], ['.eld-sp-bag', 'color:#bfb086;'],
['.eld-sp-bottom', 'display:flex;flex-direction:column;gap:5px;margin-top:7px;padding-top:7px;border-top:1px dashed #3d3421;font-size:11px;'],
['.eld-sp-rrow', 'display:flex;align-items:flex-start;gap:5px;'],
['.eld-sp-lbl', 'white-space:nowrap;padding-top:2px;'],
['.eld-la', 'color:#d9b56c;'], ['.eld-lp', 'color:#f08ca8;'], ['.eld-ly', 'color:#8ab88a;'], ['.eld-ls', 'color:#8fb8d6;'], ['.eld-ll', 'color:#c96b6b;'], ['.eld-lm', 'color:#c9a24a;'], ['.eld-lsc', 'color:#9ec5d6;'], ['.eld-sp-feat', 'color:#e3d6ae;display:inline-flex;flex-wrap:wrap;gap:3px;vertical-align:middle;'], ['.eld-apt-pill', 'display:inline-block;padding:0 5px;border-radius:2px;font-size:9.5px;border:1px solid #d4af37;background:#2b1f0d;color:#ffe699;font-weight:bold;'], ['.eld-feat-pill', 'display:inline-block;padding:0 5px;border-radius:2px;font-size:9.5px;border:1px solid #4d7a6e;background:#11221c;color:#a8ebd8;'], ['.eld-scene-pill', 'display:inline-block;padding:1px 6px;margin:1px 3px 1px 0;border-radius:2px;font-size:10px;border:1px solid #3c5263;background:#111920;color:#c9e1f0;'],['.eld-sc-fold', 'display:inline-block;vertical-align:top;margin:1px 4px 3px 0;border:1px solid #3c5263;border-radius:3px;background:#0f171e;color:#d0e5f5;font-size:10px;max-width:100%;'],['.eld-sc-fold[open]', 'display:block;width:100%;'],['.eld-sc-sum', 'list-style:none;cursor:pointer;padding:2px 7px;display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;color:#d6ecff;user-select:none;'],['.eld-sc-fold[open] > .eld-sc-sum', 'display:flex;border-bottom:1px dashed #2a3e4f;background:#13202b;'],['.eld-sc-sum::-webkit-details-marker', 'display:none;'],['.eld-sc-lv', 'color:#ffe082;font-size:9.5px;'],['.eld-sc-fv', 'color:#ff9ebb;font-size:9.5px;'],['.eld-sc-body', 'padding:4px 8px;font-size:9.5px;line-height:1.5;color:#b8d0e3;word-break:break-word;'], ['.eld-want-pill', 'font-size:9.5px;padding:1px 6px;border-radius:2px;font-weight:bold;color:#fff0f0;background:linear-gradient(90deg,#591218,#8f1d24);border:1px solid #ff5c66;box-shadow:0 0 6px rgba(255,70,80,.45);'], ['.eld-combo-pill', 'font-size:9.5px;padding:1px 6px;border-radius:2px;font-weight:bold;color:#fff6cc;background:linear-gradient(90deg,#47330c,#7a5514);border:1px solid #f0c960;box-shadow:0 0 6px rgba(240,201,96,.42);'], ['.eld-fish-pill', 'font-size:9.5px;padding:1px 6px;border-radius:2px;font-weight:bold;color:#d6f5ff;background:linear-gradient(90deg,#0f2f42,#1a5373);border:1px solid #66c2eb;box-shadow:0 0 5px rgba(102,194,235,.35);'], ['.eld-fish-pill.myth', 'color:#fff6d6;background:linear-gradient(90deg,#123a4d,#5e4814);border-color:#f0c960;box-shadow:0 0 7px rgba(240,201,96,.45);'], ['.eld-cd-pill', 'font-size:9px;padding:1px 5px;border-radius:2px;color:#ffd2a8;background:#2b190d;border:1px solid #9e5c2b;'], ['.eld-wth-pill', 'display:inline-block;margin-left:5px;padding:0 5px;border-radius:2px;font-size:9.5px;background:#1c1710;border:1px solid #4a3d26;color:#e3d6ae;'], ['.eld-lqu', 'color:#e3c16f;'], ['.eld-q-card', 'margin:2px 0 4px;'], ['.eld-q-sum', 'display:inline-flex;align-items:center;gap:5px;cursor:pointer;list-style:none;padding:2px 8px;background:#1b160d;border:1px solid #6b5836;border-radius:3px;color:#f5e4b8;font-size:10.5px;user-select:none;flex-wrap:wrap;'], ['.eld-q-prg', 'font-size:9px;padding:0 4px;border-radius:2px;background:#132419;border:1px solid #3c7349;color:#9be0a8;'], ['.eld-q-ddl', 'font-size:9px;color:#a89670;'], ['.eld-q-body', 'margin-top:3px;padding:6px 8px;background:#120e09;border:1px solid #453822;border-left:2px solid #c9a24a;border-radius:3px;font-size:10px;line-height:1.45;color:#d6c69c;'], ['.eld-est-open-btn', 'margin-top:6px;width:100%;cursor:pointer;padding:4px 8px;background:linear-gradient(90deg,#261d0f,#3b2b14);border:1px solid #c9a24a;border-radius:3px;color:#fff2c2;font-family:inherit;font-size:10.5px;font-weight:bold;letter-spacing:1px;'], ['.eld-est-open-btn:active', 'background:#4d3719;'], ['.eld-a-bf-pro', 'height:100%;background:linear-gradient(90deg,#8a621c,#e6b84c);'],
['.eld-sp-rval', 'flex:1;color:#e3d6ae;'], ['.eld-vp', 'color:#ffd9e4;'],
['.eld-m-card,.eld-a-card', 'margin:2px 0 4px;'],
['.eld-m-sum', 'display:inline-flex;align-items:center;gap:4px;cursor:pointer;list-style:none;padding:2px 9px;background:#1e1810;border:1px solid #6b5836;border-radius:3px;color:#f0e4c3;font-size:11px;user-select:none;flex-wrap:wrap;'],
['.eld-m-lv', 'color:#a6956c;font-size:9.5px;'], ['.eld-pres-badge', 'font-size:9px;margin-left:2px;'],
['.eld-m-body', 'margin-top:4px;padding:7px 9px;background:#130f09;border:1px solid #4a3d26;border-left:2px solid #8a7243;border-radius:3px;font-size:10.5px;line-height:1.45;'],
['.eld-m-top', 'display:flex;justify-content:space-between;align-items:center;gap:4px;border-bottom:1px solid #2b2316;padding-bottom:4px;margin-bottom:6px;'],
['.eld-m-nm', 'color:#f0e4c3;font-size:11.5px;'],
['.eld-m-fv', 'color:#e89b9b;background:#241414;border:1px solid #592b2b;border-radius:2px;padding:1px 5px;font-size:9.5px;white-space:nowrap;'],
['.eld-m-bars', 'display:flex;flex-direction:column;gap:4px;margin-bottom:6px;'],
['.eld-mb-r', 'display:flex;align-items:center;gap:6px;font-size:10px;'],
['.eld-mb-l', 'width:24px;color:#8a7a55;'],
['.eld-mb-t', 'flex:1;height:5px;background:#1e1911;border:1px solid #3d3421;border-radius:2px;overflow:hidden;'],
['.eld-mb-n', 'width:62px;text-align:right;color:#d6c69c;font-variant-numeric:tabular-nums;'],
['.eld-m-gd', 'display:grid;grid-template-columns:1fr 1fr;gap:4px 6px;border-top:1px solid #2b2316;padding-top:5px;'],
['.eld-m-box', 'background:#0e0b07;border:1px solid #241d12;border-radius:2px;padding:3px 6px;'],
['.eld-m-full', 'grid-column:1/-1;'],
['.eld-m-saddle', 'border-color:#594828;background:#16110a;'],
['.eld-a-sum', 'display:inline-flex;align-items:center;gap:4px;cursor:pointer;list-style:none;padding:2px 9px;border-radius:3px;font-size:11px;user-select:none;background:var(--asbg);border:1px solid var(--asbd);color:var(--afg);'],
['.eld-a-sub', 'font-size:9.5px;color:var(--asub);'],
['.eld-a-body', 'margin-top:4px;padding:7px 9px;border-radius:3px;font-size:10.5px;line-height:1.45;background:var(--abbg);border:1px solid var(--abbd);border-left:2px solid var(--abl);'],
['.eld-a-top', 'display:flex;flex-direction:column;align-items:stretch;gap:4px;padding-bottom:5px;margin-bottom:6px;border-bottom:1px solid var(--adiv);'],
['.eld-a-top > div', 'display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 5px;line-height:1.45;'],
['.eld-a-nm', 'font-size:11.5px;color:var(--afg);'],
['.eld-a-rev', 'align-self:flex-start;border-radius:2px;padding:2px 6px;font-size:9.5px;white-space:normal;word-break:break-word;color:var(--arfg);background:var(--arbg);border:1px solid #6b5836;'],
['.eld-a-bar', 'display:flex;align-items:center;gap:6px;font-size:10px;margin-bottom:6px;'],
['.eld-a-bl,.eld-a-k', 'color:var(--ak);'], ['.eld-a-bl', 'width:24px;'],
['.eld-a-bt', 'flex:1;height:5px;border-radius:2px;overflow:hidden;background:var(--atbg);border:1px solid var(--atbd);'],
['.eld-a-bf', 'background:var(--abf);'],
['.eld-a-bn', 'width:46px;text-align:right;font-variant-numeric:tabular-nums;color:var(--abn);'],
['.eld-a-v', 'color:var(--av);'],
['.eld-a-gd', 'display:grid;grid-template-columns:1fr 1fr;gap:4px 6px;padding-top:5px;border-top:1px solid var(--adiv);'],
['.eld-a-box', 'border-radius:2px;padding:3px 6px;background:var(--axbg);border:1px solid var(--axbd);'],
['.eld-ac-est', '--asbg:#1e1810;--asbd:#8a7243;--afg:#f5deb0;--asub:#a6956c;--abbg:#130f09;--abbd:#4a3d26;--abl:#c9a24a;--adiv:#2b2316;--ak:#8a7a55;--arfg:#e3c16f;--arbg:#241c0e;--atbg:#1e1911;--atbd:#3d3421;--abf:linear-gradient(90deg,#3d7a47,#72c47d);--abn:#d6c69c;--av:#d6c69c;--axbg:#0e0b07;--axbd:#241d12;'],
['.eld-ac-shp', '--asbg:#111f1b;--asbd:#4d7a6e;--afg:#c9f5e8;--asub:#85b5a8;--abbg:#0d1412;--abbd:#305248;--abl:#5ea894;--adiv:#1e332d;--ak:#7aa69a;--arfg:#f3d27a;--arbg:#1f2414;--atbg:#131f1c;--atbd:#2b4740;--abf:linear-gradient(90deg,#2e7d6b,#66d1b6);--abn:#b8e3d6;--av:#c9e8df;--axbg:#090f0d;--axbd:#1c2e28;'],
['.eld-ac-sea', '--asbg:#0e1b26;--asbd:#4a8db8;--afg:#c2e6ff;--asub:#7fb3d5;--abbg:#0b131a;--abbd:#2c526e;--abl:#58a6d8;--adiv:#1d3647;--ak:#7aa6c4;--arfg:#f3d27a;--arbg:#1a2214;--atbg:#11202c;--atbd:#264861;--abf:linear-gradient(90deg,#2c7bb6,#6ec6ff);--abn:#b8d9f0;--av:#c2e6ff;--axbg:#080e14;--axbd:#192d3d;'],
['.eld-ac-prt', '--asbg:#0b1f24;--asbd:#3ea0b5;--afg:#c9f6ff;--asub:#7ec6d6;--abbg:#091418;--abbd:#255b69;--abl:#4ec4dc;--adiv:#183a44;--ak:#78b3c2;--arfg:#ffe082;--arbg:#1d2414;--atbg:#0d2128;--atbd:#214f5c;--abf:linear-gradient(90deg,#1f8a9c,#62e0f5);--abn:#bcebf5;--av:#cff5fc;--axbg:#071014;--axbd:#16333c;'],
['.eld-sp-hd-ctl', 'order:2;margin-left:auto;display:inline-flex;align-items:center;gap:4px;flex-shrink:0;'],
['.eld-sp-fold-btn,.eld-sp-skin-btn', 'cursor:pointer;padding:1px 6px;border-radius:2px;font-family:inherit;font-size:10px;background:#211a0f;border:1px solid #6b5836;color:#f0e4c3;line-height:1.35;touch-action:manipulation;'],
['.eld-sp-fold-btn:active,.eld-sp-skin-btn:active', 'background:#362914;border-color:#f0c960;color:#fff;'],
['.eld-sp-mini', 'display:none;margin-top:5px;padding:4px 7px;background:#120f09;border:1px dashed #3d3421;border-radius:2px;font-size:10px;color:#d6c69c;line-height:1.45;'],
['.eld-sp-card.eld-sp-folded > :not(.eld-sp-hd):not(.eld-sp-mini)', 'display:none !important;'],
['.eld-sp-card.eld-sp-folded .eld-sp-hd', 'margin-bottom:0;border-bottom:none;padding-bottom:0;'],
['.eld-sp-card.eld-sp-folded .eld-sp-mini', 'display:flex !important;flex-wrap:wrap;justify-content:space-between;gap:4px 8px;'],
['body.eld-skin-frost .eld-sp-card', 'background:linear-gradient(180deg,#121d2b 0%,#090f17 100%);border-color:#73a5cc;color:#d6e6f5;box-shadow:0 4px 16px rgba(10,30,55,.65),inset 0 0 0 1px #243b52;'],
['body.eld-skin-frost .eld-sp-hd', 'border-bottom-color:#2d4a66;'],
['body.eld-skin-frost .eld-sp-brand', 'color:#eef7ff;'],
['body.eld-skin-frost .eld-sp-lv,body.eld-skin-frost .eld-sp-fold-btn,body.eld-skin-frost .eld-sp-skin-btn', 'background:#152536;border-color:#5b8bb0;color:#f5e4b8;'],
['body.eld-skin-frost .eld-sp-meta,body.eld-skin-frost .eld-sp-cell,body.eld-skin-frost .eld-sp-title-row,body.eld-skin-frost .eld-sp-mini', 'background:#0d1621;border-color:#264159;color:#cfe2f2;'],
['body.eld-skin-frost .eld-sp-info,body.eld-skin-frost .eld-sp-bottom', 'border-top-color:#264159;'],
['body.eld-skin-frost .eld-sp-ch,body.eld-skin-frost .eld-k', 'color:#8bb0cc;'],
['body.eld-skin-frost .eld-sk-sum,body.eld-skin-frost .eld-bag-sum,body.eld-skin-frost .eld-m-sum,body.eld-skin-frost .eld-q-sum', 'background:#122030;border-color:#446e91;color:#e8f4ff;'],
['body.eld-skin-frost #eld-det-modal .dm-box', 'background:#0e1722;border-color:#73a5cc;color:#d6e6f5;'],
['body.eld-skin-frost #eld-det-modal .dm-hd', 'background:#142233;border-bottom-color:#325270;'],
['body.eld-skin-crimson .eld-sp-card', 'background:linear-gradient(180deg,#1f0e15 0%,#0d0609 100%);border-color:#a84458;color:#ead0d8;box-shadow:0 4px 16px rgba(55,8,20,.65),inset 0 0 0 1px #3b1521;'],
['body.eld-skin-crimson .eld-sp-hd', 'border-bottom-color:#4d1d2b;'],
['body.eld-skin-crimson .eld-sp-brand', 'color:#ffe6ee;'],
['body.eld-skin-crimson .eld-sp-lv,body.eld-skin-crimson .eld-sp-fold-btn,body.eld-skin-crimson .eld-sp-skin-btn', 'background:#2b1019;border-color:#9e3c52;color:#ffd6e2;'],
['body.eld-skin-crimson .eld-sp-meta,body.eld-skin-crimson .eld-sp-cell,body.eld-skin-crimson .eld-sp-title-row,body.eld-skin-crimson .eld-sp-mini', 'background:#160a0e;border-color:#421925;color:#e6c5cf;'],
['body.eld-skin-crimson .eld-sp-info,body.eld-skin-crimson .eld-sp-bottom', 'border-top-color:#421925;'],
['body.eld-skin-crimson .eld-sp-ch,body.eld-skin-crimson .eld-k', 'color:#ba7d8e;'],
['body.eld-skin-crimson .eld-sk-sum,body.eld-skin-crimson .eld-bag-sum,body.eld-skin-crimson .eld-m-sum,body.eld-skin-crimson .eld-q-sum', 'background:#240d15;border-color:#802e42;color:#ffe4ec;'],
['body.eld-skin-crimson #eld-det-modal .dm-box', 'background:#14090d;border-color:#a84458;color:#ead0d8;'],
['body.eld-skin-crimson #eld-det-modal .dm-hd', 'background:#240e16;border-bottom-color:#592230;'],
['.eld-ac-bld', '--asbg:#240d14;--asbd:#9e2a3b;--afg:#ffc9d2;--asub:#c98591;--abbg:#14090c;--abbd:#5e1d29;--abl:#c93b50;--adiv:#36131b;--ak:#b87683;--arfg:#f3d27a;--arbg:#261a10;--atbg:#210c12;--atbd:#4d1924;--abf:linear-gradient(90deg,#8c1d30,#e04861);--abn:#f0bcc6;--av:#f0bcc6;--axbg:#0d0608;--axbd:#2e1017;'],
['.eld-ac-drg', '--asbg:#211209;--asbd:#c46a24;--afg:#ffe0b2;--asub:#d99a62;--abbg:#140b06;--abbd:#703a14;--abl:#e67e22;--adiv:#381e0c;--ak:#c48b58;--arfg:#ffe082;--arbg:#2b190b;--atbg:#1f1108;--atbd:#5e3112;--abf:linear-gradient(90deg,#b83a14,#f39c12);--abn:#ffd9a8;--av:#ffe0b2;--axbg:#0f0804;--axbd:#331b0b;'],
['.eld-ac-nbr', '--asbg:#151624;--asbd:#626ba8;--afg:#dce2ff;--asub:#9da8e0;--abbg:#0e0f18;--abbd:#3a4170;--abl:#7e8be0;--adiv:#252947;--ak:#8f9ad1;--arfg:#ffe082;--arbg:#221d12;--atbg:#16192b;--atbd:#323963;--abf:linear-gradient(90deg,#4861b8,#8aa4ff);--abn:#cfd6ff;--av:#cfd6ff;--axbg:#0a0b12;--axbd:#222642;'],
['.eld-lnbr', 'color:#9cb0f0;'],
['.eld-nbr-rel', 'font-size:9px;padding:0 5px;border-radius:2px;margin-left:3px;border:1px solid #59639c;background:#1c2038;color:#d6deff;'],
['.eld-nbr-sec', 'padding:4px 0;border-bottom:1px dashed #292e4f;'],
['.eld-nbr-sec:last-child', 'border-bottom:none;padding-bottom:0;'],
['.eld-nbr-sh', 'font-size:9.5px;font-weight:bold;color:#b8c7ff;margin-bottom:3px;'],
['body.eld-pc-mode .eld-sp-card', 'max-width:600px !important;padding:14px 16px !important;font-size:13px;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;'],
['body.eld-pc-mode .eld-sp-brand', 'font-size:15px;'],
['body.eld-pc-mode .eld-sp-lv,body.eld-pc-mode .eld-sp-title-row,body.eld-pc-mode .eld-sp-brow', 'font-size:12px;'],
['body.eld-pc-mode .eld-sp-meta,body.eld-pc-mode .eld-sp-cal,body.eld-pc-mode .eld-sp-bn', 'font-size:11.5px;'],
['body.eld-pc-mode .eld-sp-grid,body.eld-pc-mode .eld-sp-info,body.eld-pc-mode .eld-sp-bottom', 'font-size:12.5px;'],
['body.eld-pc-mode .eld-sp-ch', 'font-size:11px;'],
['body.eld-pc-mode .eld-m-sum,body.eld-pc-mode .eld-a-sum,body.eld-pc-mode .eld-q-sum,body.eld-pc-mode .eld-sk-sum,body.eld-pc-mode .eld-bag-sum', 'font-size:12px;padding:4px 10px;'],
['body.eld-pc-mode .eld-m-body,body.eld-pc-mode .eld-a-body,body.eld-pc-mode .eld-q-body', 'font-size:12px;padding:9px 11px;'],
['body.eld-pc-mode .eld-item-chip,body.eld-pc-mode .eld-sk-chip,body.eld-pc-mode .eld-craft-chip', 'font-size:11.5px;padding:3px 7px;'],
['body.eld-pc-mode #eld-det-modal .dm-box', 'max-width:480px;'],
['.eld-diff-pill', 'display:inline-block;font-size:8.5px;line-height:1.25;padding:0 4px;border-radius:8px;margin-left:3px;font-weight:bold;vertical-align:middle;white-space:nowrap;'],
['.eld-diff-pill.up', 'color:#9be0a8;background:rgba(20,56,30,.92);border:1px solid #3c7349;'],
['.eld-diff-pill.dn', 'color:#ff9ea6;background:rgba(62,18,22,.92);border:1px solid #a83c46;'],
['.eld-diff-pill.lv', 'color:#ffe680;background:rgba(64,46,14,.95);border:1px solid #c9a24a;'],
['.eld-arr-card', 'margin:6px 0 8px;border:1px solid rgba(207,162,76,.62);border-radius:6px;overflow:hidden;background:#0e0c09;box-shadow:0 3px 12px rgba(0,0,0,.45);'],
['.eld-arr-hd', 'display:flex;justify-content:space-between;align-items:center;padding:4px 9px;background:linear-gradient(90deg,rgba(24,18,12,.96),rgba(40,30,16,.92));color:#f2d794;font-size:10.5px;cursor:pointer;user-select:none;gap:6px;'],
['.eld-arr-hd .arr-meta', 'font-size:9px;color:#c9b98f;margin-left:auto;margin-right:6px;'],
['.eld-arr-hd .arr-tog', 'font-size:9px;color:#d4af37;flex-shrink:0;'],
['.eld-arr-body', 'position:relative;width:100%;aspect-ratio:16/9;max-height:155px;overflow:hidden;cursor:pointer;background:#0a0907;'],
['.eld-arr-card.is-fold .eld-arr-body,.eld-arr-card.is-fold .eld-arr-subbar', 'display:none;'],
['.eld-arr-swbar', 'position:absolute;left:7px;top:6px;z-index:3;display:flex;flex-wrap:wrap;gap:4px;align-items:center;max-width:calc(100% - 14px);'],
['.eld-arr-sw,.eld-arr-subtog', 'cursor:pointer;padding:2px 8px;border-radius:10px;background:rgba(14,12,8,.84);border:1px solid rgba(212,175,55,.65);color:#ffe8a3;font-family:inherit;font-size:9.5px;line-height:1.35;touch-action:manipulation;box-shadow:0 1px 5px rgba(0,0,0,.65);transition:background .12s,border-color .12s;'],
['.eld-arr-sw.is-par', 'background:rgba(36,28,14,.92);border-color:#f0cf78;color:#fff7d6;'],
['.eld-arr-subtog.open', 'background:rgba(56,42,18,.92);border-color:#f0cf78;color:#fff7d6;'],
['.eld-arr-subbar', 'display:none;flex-wrap:wrap;align-items:center;gap:4px;padding:5px 8px;background:#100d08;border-top:1px dashed rgba(207,162,76,.35);'],
['.eld-arr-subbar.open', 'display:flex;'],
['.eld-arr-sublbl', 'font-size:9px;color:#b8a57a;white-space:nowrap;'],
['.eld-arr-bbtn', 'cursor:pointer;padding:2px 6px;border-radius:10px;background:#1a150e;border:1px solid #594828;color:#d9c89e;font-family:inherit;font-size:9.5px;line-height:1.35;touch-action:manipulation;'],
['.eld-arr-bbtn.act', 'background:linear-gradient(90deg,#3d2b12,#5c4119);border-color:#e6c065;color:#fff6d6;font-weight:bold;'],
['body.eld-pc-mode .eld-arr-sw,body.eld-pc-mode .eld-arr-subtog,body.eld-pc-mode .eld-arr-bbtn', 'font-size:10.5px;padding:2px 9px;'],
['body.eld-skin-frost .eld-arr-sw,body.eld-skin-frost .eld-arr-subtog', 'background:rgba(10,20,34,.86);border-color:rgba(114,164,204,.72);color:#d6ecff;'],
['body.eld-skin-frost .eld-arr-subbar', 'background:#0b1521;border-top-color:#355675;'],
['body.eld-skin-frost .eld-arr-bbtn', 'background:#122030;border-color:#446e91;color:#c8e0f4;'],
['body.eld-skin-frost .eld-arr-bbtn.act', 'background:#1c3652;border-color:#78b8e6;color:#fff;'],
['body.eld-skin-crimson .eld-arr-sw,body.eld-skin-crimson .eld-arr-subtog', 'background:rgba(28,8,14,.86);border-color:rgba(184,72,96,.75);color:#ffd0de;'],
['body.eld-skin-crimson .eld-arr-subbar', 'background:#170a0f;border-top-color:#592230;'],
['body.eld-skin-crimson .eld-arr-bbtn', 'background:#240e16;border-color:#7a2c40;color:#ebbfd0;'],
['body.eld-skin-crimson .eld-arr-bbtn.act', 'background:#471626;border-color:#e06c85;color:#fff0f5;'],
['.eld-arr-body img', 'width:100% !important;height:100% !important;max-width:none !important;margin:0 !important;padding:0 !important;border:none !important;object-fit:cover !important;display:block !important;'],
['.eld-arr-cap', 'position:absolute;left:0;right:0;bottom:0;padding:12px 9px 5px;background:linear-gradient(transparent,rgba(8,7,5,.86));color:#fff2c8;font-size:10px;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none;'],
['body.eld-skin-frost .eld-arr-card', 'border-color:rgba(114,164,204,.65);background:#0a1522;'],
['body.eld-skin-frost .eld-sc-fold,body.eld-skin-frost .eld-scene-pill', 'border-color:#446e91;background:#0d1a28;color:#d6ecff;'],
['body.eld-skin-frost .eld-sc-sum', 'color:#e6f4ff;'],
['body.eld-skin-frost .eld-sc-fold[open] > .eld-sc-sum', 'border-bottom-color:#355978;background:#122436;'],
['body.eld-skin-frost .eld-sc-body', 'color:#bfd8ee;'],
['body.eld-skin-frost .eld-arr-hd', 'background:linear-gradient(90deg,rgba(12,24,40,.96),rgba(20,42,68,.92));color:#d6ecff;'],
['body.eld-skin-crimson .eld-arr-card', 'border-color:rgba(168,68,88,.68);background:#18090e;'],
['body.eld-skin-crimson .eld-sc-fold,body.eld-skin-crimson .eld-scene-pill', 'border-color:#802e42;background:#1e0b12;color:#ffdce6;'],
['body.eld-skin-crimson .eld-sc-sum', 'color:#ffe6ee;'],
['body.eld-skin-crimson .eld-sc-fold[open] > .eld-sc-sum', 'border-bottom-color:#692436;background:#2b1019;'],
['body.eld-skin-crimson .eld-sc-body', 'color:#e8c4cf;'],
['body.eld-skin-crimson .eld-arr-hd', 'background:linear-gradient(90deg,rgba(28,10,16,.96),rgba(52,16,28,.92));color:#ffd4df;'],
['body:not(.eld-prose-on) #chat .mes_text .eld-arr-card', 'display:none !important;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava.emo-blush img', 'filter:saturate(1.18) brightness(1.04) sepia(.08);'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava.emo-blush', 'box-shadow:0 0 10px rgba(255,130,170,.62),0 2px 8px rgba(0,0,0,.55);border-color:#ff8fb3;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava.emo-cold img', 'filter:contrast(1.12) saturate(.84) brightness(.96);'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava.emo-cold', 'box-shadow:0 0 9px rgba(110,185,255,.52),0 2px 8px rgba(0,0,0,.55);border-color:#72b8ff;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava.emo-sad img', 'filter:saturate(.68) brightness(.92);'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava.is-injured img', 'filter:grayscale(.55) brightness(.86) contrast(1.06);'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava.is-injured', 'border-color:#d9534f;box-shadow:0 0 10px rgba(220,70,70,.68);'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava.is-fav-high:not(.is-injured)', 'box-shadow:0 0 10px rgba(244,180,120,.58),0 0 4px rgba(255,120,165,.48);'],
['.eld-vn-inj', 'position:absolute;top:2px;left:2px;font-size:9px;line-height:1;padding:1px 3px;border-radius:3px;background:rgba(48,10,14,.88);border:1px solid #d9534f;z-index:2;pointer-events:none;'],
['body.eld-pc-mode .eld-arr-body', 'max-height:210px;'],
['body.eld-pc-mode #eld-det-modal .dm-tt', 'font-size:15px;'],
['body.eld-pc-mode #eld-det-modal .dm-bd', 'font-size:13px;line-height:1.65;']
];
function dualSel(s) {
return s.split(',').map(function (p) {
var c = p.trim(), alt = c.replace(/\.eld-(?!(?:pc-mode|skin-frost|skin-crimson|prose-on|vn-off|sp-folded|sp-mini|b-locked|hp-low|sp-qbar|sp-qbtn|sp-ctxbar|sp-ctxbtn|dlg|sys-line|dm-t-|tod-|vn-|live-tag|diff-|arr-|is-injured|is-fav-high|emo-)\b)/g, '.custom-eld-');
return alt === c ? c : (c + ',' + alt);
}).join(',');
}
var cssEl = doc.createElement('style');
cssEl.id = SID; cssEl.setAttribute('data-v', '6700');
cssEl.textContent = rawRules.map(function (r) { return dualSel(r[0]) + '{' + r[1] + '}'; }).join('') + '@keyframes eldHpPulse{0%,100%{opacity:1}50%{opacity:.55}}';
doc.head.appendChild(cssEl);
})();
function qOne(root, cls) { return root ? root.querySelector('.' + cls + ', .custom-' + cls) : null; }
function qAll(root, cls) { return root ? root.querySelectorAll('.' + cls + ', .custom-' + cls) : []; }
function hasCls(el, cls) { return !!(el && el.classList && (el.classList.contains(cls) || el.classList.contains('custom-' + cls))); }
var TIERS = [
{ min: 500000, n: '富可敌国', fg: '#fff3c4', bg: '#3d240b', bd: '#e6b84c' },
{ min: 200000, n: '黄金巨贾', fg: '#ffe082', bg: '#33200c', bd: '#cfa03c' },
{ min: 50000,  n: '富甲一方', fg: '#f5d27a', bg: '#2b1e0e', bd: '#b38936' },
{ min: 20000,  n: '腰缠万贯', fg: '#e8cb82', bg: '#241b0f', bd: '#8f7236' },
{ min: 5000,   n: '殷实富户', fg: '#b8e8d8', bg: '#13241f', bd: '#4d7a6e' },
{ min: 1000,   n: '小有积蓄', fg: '#a9d4b8', bg: '#142118', bd: '#456b50' },
{ min: 100,    n: '略有薄产', fg: '#d6c69c', bg: '#1e1911', bd: '#5c4b2e' },
{ min: 20,     n: '囊中羞涩', fg: '#b0a17d', bg: '#1a1610', bd: '#473c28' },
{ min: 0,      n: '一贫如洗', fg: '#968769', bg: '#17140f', bd: '#3a3224' }
];
var GUILD_BADGES = [
{ rk: 'S', re: /星辉传说(?:徽章|牌)?|协会[·•\s-]*S级|\bS级(?:冒险者|徽章|牌)/i, t: '✦ S·星辉传说', fg: '#fff3d6', bg: '#381e42', bd: '#d89bf2' },
{ rk: 'A', re: /秘银(?:冒险者)?(?:徽章|牌)|协会[·•\s-]*A级|\bA级(?:冒险者|徽章|牌)/i, t: '◈ A·秘银徽章', fg: '#e0f4ff', bg: '#162938', bd: '#7cc4f5' },
{ rk: 'B', re: /黄金(?:冒险者)?(?:徽章|牌)|协会[·•\s-]*B级|\bB级(?:冒险者|徽章|牌)/i, t: '◆ B·黄金徽章', fg: '#ffe38a', bg: '#36260d', bd: '#d9a73e' },
{ rk: 'C', re: /白银(?:冒险者)?(?:徽章|牌)|协会[·•\s-]*C级|\bC级(?:冒险者|银牌|徽章|牌)/i, t: '◇ C·白银牌', fg: '#edf2f7', bg: '#20262e', bd: '#9aa8b8' },
{ rk: 'D', re: /精钢(?:冒险者)?(?:徽章|牌)|协会[·•\s-]*D级|\bD级(?:冒险者|精钢|钢牌|徽章|牌)/i, t: '▪ D·精钢牌', fg: '#c8d6e0', bg: '#1a2026', bd: '#6e7f8d' },
{ rk: 'E', re: /青铜(?:冒险者)?(?:徽章|牌)|协会[·•\s-]*E级|\bE级(?:冒险者|青铜|铜牌|徽章|牌)/i, t: '▪ E·青铜牌', fg: '#e6b896', bg: '#291b12', bd: '#9e6840' },
{ rk: 'F', re: /黑铁(?:冒险者)?(?:徽章|牌)|(?:协会|冒险者|职业)(?:等级)?铁牌|协会[·•\s-]*F级|\bF级(?:冒险者|黑铁|铁牌|徽章|牌)/i, t: '▪ F·黑铁牌', fg: '#b5ada0', bg: '#1c1915', bd: '#595045' }
];
var FISHING_BADGES = [
{ re: /海渊钓圣徽|传说海渊钓圣/, t: '🎣 传说海渊钓圣', myth: true },
{ re: /星海钓师徽|星海钓师/, t: '🎣 星海钓师', myth: false },
{ re: /碧涛老饕徽|碧涛老饕/, t: '🎣 碧涛老饕', myth: false },
{ re: /溪畔钓手徽|溪畔钓手/, t: '🎣 溪畔钓手', myth: false },
{ re: /新手银钩徽|垂钓新手/, t: '🎣 垂钓新手', myth: false }
];

var HUNTER_BADGES = [
{ re: /绯月狩王/, t: '🗡️ 绯月狩王', fg: '#ffd6d6', bg: '#3b1116', bd: '#d9535f' },
{ re: /暗夜狩魔人/, t: '🗡️ 暗夜狩魔人', fg: '#e8eef5', bg: '#1d242e', bd: '#9cb0c9' },
{ re: /银刃血猎/, t: '🗡️ 银刃血猎', fg: '#dce6f0', bg: '#1a2026', bd: '#889db3' },
{ re: /见习夜哨|血猎/, t: '🗡️ 暗夜血猎', fg: '#c7d2de', bg: '#171b21', bd: '#6a7a8c' }
];
var FESTS = [
{ m: 1, d: 15, span: 3, n: '极北龙庭·极光龙祭暨赤焰试炼（魔晶寒铁翻倍）', pre: '露丝卡正于龙脊王城外市冰台雕凿冰晶', act: '露丝卡着冰蓝星纹礼裙现身龙脊王城外市冰台' },
{ m: 3, d: 15, span: 1, n: '圣都·白百合圣咏节', pre: '薇奥拉正驾浮花马车赶往白露溪圣泉广场', act: '薇奥拉戴白百合垂纱花冠乘花车现身白露溪' },
{ m: 4, d: 12, span: 3, n: '圣辉内环·白百合春巡礼 & 精灵春市（药草名酒+30%）', pre: '薇奥拉正于翡翠山口筹备春祭花车', act: '薇奥拉戴白百合花冠乘花车巡游白露溪与翡翠山口' },
{ m: 4, d: 15, span: 1, n: '精灵王国·树根春市与世界树花祭', pre: '', act: '' },
{ m: 6, d: 21, span: 1, n: '狮心圣辉建国祭 & 金穗骑士比武大会', pre: '', act: '' },
{ m: 7, d: 15, span: 1, n: '碎星海湾·满月潮汐祈愿祭', pre: '', act: '' },
{ m: 7, d: 20, span: 3, n: '东海诸港·噬星大潮（垂钓奇物翻倍·港口关税暴涨）', pre: '汐琳正于月钩岬潮洞整理拾遗奇物', act: '汐琳披荧光珍珠潮汐祭袍现身月钩岬/碎星退潮古礁' },
{ m: 9, d: 28, span: 1, n: '丰收金穗节 & 晚风谷酿酒祭', pre: '', act: '' },
{ m: 10, d: 31, span: 3, n: '永夜魔境·绯月假面夜宴·霜月主祭（血酒奇货+40%）', pre: '瑟兰正于罗布尔锈钥匙黑市筹备幻纱假面', act: '瑟兰着黑金露背礼服持蝶面具现身夜宴王都假面回廊' },
{ m: 11, d: 12, span: 1, n: '鲜鳞湾·千舟渔火祭 & 百鱼宴', pre: '', act: '' },
{ m: 11, d: 15, span: 1, n: '圣都·鎏金穹顶深秋大拍卖', pre: '', act: '' },
{ m: 11, d: 18, span: 1, n: '维尔薇特·冬绒织锦展', pre: '', act: '' },
{ m: 11, d: 22, span: 1, n: '银溪渡·封河前大集市 & 寒松堡誓师', pre: '', act: '' },
{ m: 12, d: 24, span: 1, n: '人族全境·白荆棘平安夜（8折·商行+15%·民心+3·赠礼×1.5）', pre: '绯雪圣礼使·诺艾尔正于圣都晨曦广场筹备圣夜礼橇', act: '诺艾尔披白狐绒红礼袍于晨曦广场圣树下派发红袜盲盒' },
{ m: 12, d: 25, span: 1, n: '人族全境·白荆棘圣诞节（8折·商行+15%·民心+3·赠礼×1.5）', pre: '绯雪圣礼使·诺艾尔正于圣都晨曦广场筹备圣夜礼橇', act: '诺艾尔着红礼袍乘霜鹿雪橇停驻圣都晨曦广场圣树下' }
];
function parseTotalSilver(txt) {
var s = String(txt || '').replace(/,/g, ''), gm = s.match(/(-?\d+)\s*金/), sm = s.match(/(-?\d+)\s*银/);
return (!gm && !sm) ? null : Math.max(0, (gm ? parseInt(gm[1], 10) : 0) * 100 + (sm ? parseInt(sm[1], 10) : 0));
}
function getTier(ts) { for (var i = 0; i < TIERS.length; i++) if (ts >= TIERS[i].min) return TIERS[i]; return TIERS[TIERS.length - 1]; }
function getCalHint(timeTxt) {
var mm = String(timeTxt || '').match(/(\d{1,2})月(\d{1,2})日/); if (!mm) return '';
var mo = parseInt(mm[1], 10), dy = parseInt(mm[2], 10), parts = [];
var wkM = String(timeTxt).match(/周([一二三四五六日天])/), wk = wkM ? wkM[1] : '';
var hrM = String(timeTxt).match(/(\d{1,2}):\d{2}/), hr = hrM ? parseInt(hrM[1], 10) : -1;
if (mo === 12 && dy === 24) parts.push('🎄 平安夜·8折/商+15%/民+3/礼×1.5（诺艾尔·晨曦广场圣树发红袜盲盒）');
else if (mo === 12 && dy === 25) parts.push('🎅 圣诞节·8折/商+15%/民+3/礼×1.5（诺艾尔·晨曦广场圣树下）');
else if ((mo === 12 && dy >= 26) || (mo === 1 && dy === 1)) parts.push('🔥 今日盛会：全境·圣火守夜祭（旧约纪念周）');
else {
var hitF = false, _mDays = [0,31,28,31,30,31,30,31,31,30,31,30,31];
for (var i = 0; i < FESTS.length; i++) {
var f = FESTS[i], sp = f.span || 1;
var inSame = (f.m === mo && dy >= f.d && dy < f.d + sp);
var ov = (f.d + sp - 1) - (_mDays[f.m] || 30);
var nextM = (f.m % 12) + 1;
var inNext = (ov > 0 && mo === nextM && dy >= 1 && dy <= ov);
if (inSame || inNext) {
parts.push('🎉 今日盛会：' + f.n + (f.act ? ('（' + f.act + '）') : ''));
hitF = true; break;
}
}
if (!hitF) {
for (var j = 0; j < FESTS.length; j++) {
var f2 = FESTS[j];
if (f2.m === mo) {
var diff = f2.d - dy;
if (diff > 0 && diff <= 6) {
parts.push('📣 距【' + f2.n + '】还有 ' + diff + ' 日' + (f2.pre ? ('（' + f2.pre + '）') : ''));
break;
}
}
}
}
}
if (dy === 1 || dy === 15) parts.push('⚒️ 今日六大工艺公会考核日');
else if (dy === 14) parts.push('⚒️ 明日工艺考核日/边境战备早市');
if (wk === '日') parts.push('🧺 今日钟声里旧货市集 · 明早周一结周税/周净利');
else if (wk === '一' && hr >= 6 && hr <= 11) parts.push('💰 周一资产周收益 & 官职周俸结算日');
if (hr >= 21 || (hr >= 0 && hr < 5)) parts.push('🌙 暗夜时段（血族/梦魇/血猎活跃）');
return parts.slice(0, 2).join(' ｜ ');
}
function applyWealth(box) {
if (!box) return;
var oldBadge = box.querySelector('.eld-wealth-badge');
var rawSpan = box.querySelector('span:not(.eld-wealth-badge):not(.eld-diff-pill)');
var rawText = rawSpan ? rawSpan.textContent : (box.childNodes[0] ? box.childNodes[0].textContent : box.textContent);
if (box.getAttribute('data-wraw') === rawText && oldBadge) return;
var ts = parseTotalSilver(rawText); if (ts === null) return;
var t = getTier(ts);
if (!oldBadge) { oldBadge = doc.createElement('span'); oldBadge.className = 'eld-wealth-badge'; box.appendChild(oldBadge); }
oldBadge.textContent = t.n;
oldBadge.title = '折合总资产：' + ts + ' 银币（' + Math.floor(ts / 100) + '金 ' + (ts % 100) + '银）';
oldBadge.style.cssText = 'font-size:9px;padding:0 4px;border-radius:2px;white-space:nowrap;line-height:1.4;color:' + t.fg + ';background:' + t.bg + ';border:1px solid ' + t.bd + ';';
box.setAttribute('data-wraw', rawText);
}
function parseDur(txt) {
var s = String(txt || ''), unworn = /未穿戴|已卸下|未佩戴/.test(s);
if (/破损\s*0%?|耐久\s*0%/.test(s)) return { unworn: unworn, dur: 0 };
var m = s.match(/耐久\s*(\d+)\s*%/);
return { unworn: unworn, dur: m ? Math.max(0, Math.min(100, parseInt(m[1], 10))) : 100 };
}
function isCrossClassW(lvTxt, weaponTxt) {
var w = String(weaponTxt || '').trim();
if (!w || /^(空手|无|赤手|无武器)$/.test(w) || /【(?:圣遗|准圣遗)(?:·传家)?】/.test(w)) return false;
if (/龙之子|半龙人/.test(String(lvTxt || ''))) return false;
if (/爪|獠牙|利爪|触手|巨拳|巨颚|毒牙|本源核|龙息|龙爪|炮核|骨刺|兽爪|角质|巨棒|尾针|火球|马蹄|钢蹄|裂蹄|神蹄/.test(w)) return false;
var pts = String(lvTxt || '').split(/\s+[·•]\s+/).map(function (x) { return x.trim(); });
if (pts.length < 3) pts = String(lvTxt || '').split('·').map(function (x) { return x.trim(); });
var race = pts[1] || '', jobRaw = pts.slice(2).join('·') || '';
var bj = jobRaw.replace(/[（(][^）)]*[）)]/g, '').replace(/^圣·/, '').trim();
if (!bj) return false;
if (/亚龙|飞龙|地行龙|魔兽|海怪|火灵|冰元素|史莱姆|花灵|哥布林|食人魔|豺狼人|骸骨|食尸鬼|怨灵|魔像|人偶|灵体恶魔/.test(race) && !/【(?:凡铁|精铸|魔导|史诗|禁忌)(?:·传家)?】/.test(w)) return false;
if (bj === '未认证') return !/农具|木棍|铁锹|采药镰|钓[竿杆]|鱼[竿杆]|渔[竿杆]|海王[竿杆]|碳木[竿杆]|导魔[竿杆]|发条[竿杆]|神[竿杆]|竹[竿杆]|木[竿杆]/.test(w);
if (bj === '战士') return !/剑|刀|斧|锤|枪|戟|盾|棒|棍|鞭|镰|矛|刃/.test(w);
if (bj === '游侠') return !/弓|弩|铳|猎刀|短刀|短刃|钓[竿杆]|鱼[竿杆]|渔[竿杆]|海王[竿杆]|碳木[竿杆]|导魔[竿杆]|发条[竿杆]|神[竿杆]|竹[竿杆]|木[竿杆]|鞭/.test(w);
if (bj === '刺客') return !/匕|短刃|暗刃|餐刃|短剑|细剑|双镰|镰|手弩|暗器|剔骨|餐刀|算筹|双刃|短刀|银链|残刃|银牙/.test(w);
if (bj === '法师') return !/杖|典|扇|宝珠|球|铭文笔|笔|浑天仪|魔晶|书|残卷/.test(w);
if (bj === '咒术师') return !/杖|典|扇|骨铃|铃|鞭|宝珠|球|丝梭|梭|浑天仪|魔晶|短匕|残卷|细剑/.test(w);
if (bj === '祭司') return !/杖|圣徽|典|琴|竖琴|锤|棍|棒|圣矛|采药镰|镰/.test(w);
if (bj === '龙骑士') return !/枪|戟|重剑|大剑|长剑|巨剑|龙鳞盾|盾|矛/.test(w);
if (bj === '亚龙血脉' || /亚龙|飞龙|地行龙/.test(race)) return !/爪|牙|息|【(?:幼爪|钢爪|魔爪|古爪|太古龙爪)】/.test(w);
return false;
}
function applyGearBadges(card) {
var lvElG = qOne(card, 'eld-sp-lv'), lvStrG = lvElG ? (lvElG.getAttribute('data-lvraw') || lvElG.textContent) : '';
var wVal = qOne(card, 'eld-wealth-val');
if (!wVal || !wVal.parentNode || !wVal.parentNode.parentNode) return;
var grid = wVal.parentNode.parentNode;
if (!grid || !grid.children || grid.children.length < 2) return;
function tagCell(cell, isWeapon) {
if (!cell || cell.children.length < 2) return;
var hdr = cell.children[0], val = cell.children[1], txt = (val.textContent || '').trim();
var gKey = txt + '|' + lvStrG;
if (cell.getAttribute('data-graw') === gKey && hdr.querySelector('.eld-gear-stat')) return;
cell.setAttribute('data-graw', gKey);
var info = parseDur(txt), statTxt = '', pillColor = isWeapon ? '#e6a87c' : '#8fb8d6';
var durScale = info.dur >= 60 ? 1 : (info.dur >= 30 ? 0.85 : (info.dur >= 1 ? 0.6 : 0));
if (info.unworn) { statTxt = isWeapon ? '未佩·×0.8' : '未穿·0%'; pillColor = '#a89f8d'; }
else if (info.dur <= 0) { statTxt = '破损0%'; pillColor = '#ff7b72'; }
else if (isWeapon && isCrossClassW(lvStrG, txt)) {
statTxt = '⚠️跨职·×0.65'; pillColor = '#ff7b72';
} else if (isWeapon) {
var _isDCw = /龙之子|半龙人/.test(lvStrG), _lvNw = ((lvStrG.match(/Lv\.?\s*(\d+)/i)||[0,1])[1]|0), _dcClaw = _lvNw>=50?2.1:_lvNw>=30?1.8:_lvNw>=15?1.5:_lvNw>=5?1.25:1.0;
var mult = /【圣遗(?:·传家)?】/.test(txt) ? 2.2 : /【(?:准圣遗|太古龙爪)(?:·传家)?】/.test(txt) ? 2.1 : /【禁忌(?:·传家)?】/.test(txt) ? 1.9 : /【(?:史诗|古爪)(?:·传家)?】/.test(txt) ? 1.8 : /【(?:魔导|魔爪)(?:·传家)?】/.test(txt) ? 1.5 : /【(?:精铸|钢爪)(?:·传家)?】/.test(txt) ? 1.25 : /【(?:凡铁|幼爪)(?:·传家)?】/.test(txt) ? 1.0 : (_isDCw ? _dcClaw : 0.8);
var effM = (mult * durScale).toFixed(2).replace(/\.?0+$/, '');
var tags = []; if (/猎血秘银|银弹手铳|银链缚蝠/.test(txt)) tags.push('血+40%'); if (/银辉蚀血/.test(txt)) tags.push('蚀血+25%'); var tag = tags.length ? ('·' + tags.join('/')) : '';
statTxt = (info.dur < 100 ? ('耐' + info.dur + '%·') : '') + '伤×' + effM + tag;
if (info.dur < 30) pillColor = '#ff8a80'; else if (info.dur < 60) pillColor = '#ffd54f';
} else {
var mit = /【(?:圣遗|太古龙鳞)(?:·传家)?】/.test(txt) ? 82 : txt.indexOf('【准圣遗】') !== -1 ? 79 : /【(?:史诗|禁忌|古鳞)(?:·传家)?】/.test(txt) ? 75 : /【(?:魔导|魔鳞)(?:·传家)?】/.test(txt) ? 60 : /【(?:精铸|坚鳞)(?:·传家)?】/.test(txt) ? 45 : /【(?:凡铁|幼鳞)(?:·传家)?】/.test(txt) ? 25 : 0;
var _lvNoJob = lvStrG.replace(/圣·龙骑士|龙骑士/g, ''); var _isDCg = /龙之子|半龙人/.test(lvStrG); var _isTD = !_isDCg && /龙/.test(_lvNoJob) && !/亚龙|飞龙|地行龙/.test(_lvNoJob);
var _lvNumM = lvStrG.match(/Lv\.?\s*(\d+)/i), _lvN = _lvNumM ? parseInt(_lvNumM[1], 10) : 1;
var _dsMit = _lvN >= 50 ? 82 : _lvN >= 30 ? 75 : _lvN >= 15 ? 60 : _lvN >= 5 ? 45 : 25;
var _dcSkin = _lvN >= 50 ? 72 : _lvN >= 30 ? 60 : _lvN >= 15 ? 46 : _lvN >= 5 ? 32 : 18;
var _armBase = Math.round(mit * durScale);
var _dcTot = _armBase > 0 ? Math.min(85, Math.round((1 - (1 - _armBase/100) * (1 - _dcSkin/200)) * 100)) : _dcSkin;
var _dsTag = _isDCg ? ('｜🛡️叠甲' + _dcTot + '%') : ((_isTD && !/【(?:幼鳞|坚鳞|魔鳞|古鳞|太古龙鳞)】/.test(txt)) ? ('｜🐉龙化' + _dsMit + '%') : '');
statTxt = (info.dur < 100 ? ('耐' + info.dur + '%·') : '') + '减' + _armBase + '%' + _dsTag;
if (info.dur < 30) pillColor = '#ff8a80'; else if (info.dur < 60) pillColor = '#ffd54f';
}
hdr.style.cssText = 'display:flex;justify-content:space-between;align-items:center;';
var sp = hdr.querySelector('.eld-gear-stat');
if (!sp) { sp = doc.createElement('span'); sp.className = 'eld-gear-stat'; hdr.appendChild(sp); }
sp.textContent = statTxt;
sp.style.cssText = 'font-size:8.5px;padding:0 4px;border-radius:2px;background:#1e1810;border:1px solid #4a3d26;color:' + pillColor + ';white-space:nowrap;';
var dbar = cell.querySelector('.eld-dur-bar');
if (info.dur < 100 && !/^(空手|粗布短衫|无甲|无)$/.test(txt)) {
if (!dbar) { dbar = doc.createElement('div'); dbar.className = 'eld-dur-bar'; dbar.innerHTML = '<div class="eld-dur-fill"></div>'; cell.appendChild(dbar); }
var df = dbar.firstChild;
if (df) { df.style.width = info.dur + '%'; df.style.background = info.dur >= 60 ? '#4ca662' : (info.dur >= 30 ? '#d9a73e' : '#d94841'); }
} else if (dbar) dbar.remove();
}
var wCell=qOne(card,'eld-sp-wcell')||grid.children[0],aCell=qOne(card,'eld-sp-acell')||grid.children[1],bCell=qOne(card,'eld-sp-bcell');
tagCell(wCell, true);
tagCell(aCell, false);
if(bCell&&bCell.children.length>=2){
var isCenG=/人马/.test(lvStrG),bHdr=bCell.children[0],bVal=bCell.children[1],bRaw=(bVal.textContent||'').trim();
if(/^\$\d+$/.test(bRaw)){bVal.textContent='无';bRaw='无';}
if(aCell&&aCell.children[0]){
var aLblNode=aCell.children[0].childNodes[0];
if(aLblNode&&aLblNode.nodeType===3)aLblNode.nodeValue=isCenG?'防具（上身胸甲）':'防具';
}
if(!isCenG){
bCell.classList.add('eld-b-locked');
bVal.innerHTML='<span style="color:#786c54;font-style:italic;font-size:10px;">仅人马族专属（已灰禁）</span>';
var oldBS=bHdr.querySelector('.eld-gear-stat');if(oldBS)oldBS.remove();
var oldBD=bCell.querySelector('.eld-dur-bar');if(oldBD)oldBD.remove();
}else{
bCell.classList.remove('eld-b-locked');
if(!bRaw||bRaw==='无')bVal.textContent='无（未穿戴马铠）';
tagCell(bCell, false);
}
}
var jCell=qOne(card,'eld-sp-jcell');
if(jCell&&jCell.children.length>=2){
var jHdr=jCell.children[0],jVal=jCell.children[1],jRaw=(jVal.getAttribute('data-jraw')||jVal.textContent||'').trim();
if(/^\$\d+$/.test(jRaw)){jRaw='无';jVal.textContent='无';}
if(jCell.getAttribute('data-jdone')!==jRaw){
jVal.setAttribute('data-jraw',jRaw);jCell.setAttribute('data-jdone',jRaw);
if(!jRaw||jRaw==='无'||jRaw==='空'){
jVal.innerHTML='<span style="color:#786c54;font-style:italic;font-size:10px;">未佩戴（可于工坊锻造/镶嵌八大宝石）</span>';
var oldJS=jHdr.querySelector('.eld-gear-stat');if(oldJS)oldJS.remove();
}else{
var jParts=(function(s){var r=[],c='',d=0;for(var i=0;i<s.length;i++){var ch=s[i];if(ch==='（'||ch==='(')d++;else if((ch==='）'||ch===')')&&d>0)d--;if(d===0&&(ch==='·'||ch==='•'||ch===';'||ch==='；')){if(c.trim())r.push(c.trim());c='';continue;}c+=ch;}if(c.trim())r.push(c.trim());return r;})(jRaw);
jVal.innerHTML='<div class="eld-chip-wrap">'+jParts.map(function(jp){return '<span class="eld-item-chip clickable" data-eld-item="'+esc(jp)+'" data-eld-ctx="'+esc(lvStrG)+'">💍 '+esc(jp)+' <span class="eld-item-i">ⓘ</span></span>';}).join('')+'</div>';
jHdr.style.cssText='display:flex;justify-content:space-between;align-items:center;';
var jsp=jHdr.querySelector('.eld-gear-stat');if(!jsp){jsp=doc.createElement('span');jsp.className='eld-gear-stat';jHdr.appendChild(jsp);}
jsp.textContent=jParts.length+'/2件 · 点击查详情';
jsp.style.cssText='font-size:8.5px;padding:0 4px;border-radius:2px;background:#1e1810;border:1px solid #6b5836;color:#ffe082;white-space:nowrap;';
}
}
}
[[wCell,'weap'],[aCell,'arm'],[bCell,'arm']].forEach(function(pair){
var cc=pair[0],catK=pair[1];
if(!cc||hasCls(cc,'eld-b-locked')||cc.children.length<2)return;
var cvTxt=(cc.children[1].textContent||'').trim();
if(cvTxt&&!/^(空手|粗布短衫|无甲|无|无（未穿戴马铠）)$/.test(cvTxt)){
cc.classList.add('eld-sp-eqclick');
cc.setAttribute('data-eld-item',cvTxt);
cc.setAttribute('data-eld-ctx',lvStrG);
cc.setAttribute('data-eld-cat',catK);
}else{cc.classList.remove('eld-sp-eqclick');cc.removeAttribute('data-eld-item');cc.removeAttribute('data-eld-cat');}
});
}
var IMPERIAL_PREFIX = /^(?:无爵|无|(?:帝国)?(?:荣誉骑士|男爵|子爵|伯爵|侯爵|公爵))$/;
var OFFICE_KW = /侍从骑|叙任骑士|十夫长|仪仗骑官|百夫长|军务参谋|副骑长|副帅|禁卫统领|大骑士长|书吏|主事|司员|司正|司长|御史|典仪|院正|审计|检控|度支|枢密/;
function applyDualTitle(card) {
var tv = qOne(card, 'eld-sp-tval');
if (!tv) return;
var raw = tv.getAttribute('data-raw') || tv.textContent.trim();
if (/^\$\d+$/.test(raw)) { tv.textContent = '无'; return; }
if (tv.getAttribute('data-done') === raw) return;
tv.setAttribute('data-raw', raw); tv.setAttribute('data-done', raw);
if (raw.indexOf('·') !== -1 && !/^吸血鬼\s*·/.test(raw)) {
var DRG_TITLE_KW = /龙庭客卿|炎翼督军|王庭龙帅|龙庭|龙帅|督军/;
var pts = raw.split(/\s*·\s*/).map(function(x){return x.trim();}).filter(Boolean);
if (pts.length >= 2 && (IMPERIAL_PREFIX.test(pts[0]) || /圣龙裔|圣裔/.test(pts[0]) || pts.some(function(x){return OFFICE_KW.test(x) || DRG_TITLE_KW.test(x);}))) {
tv.innerHTML = pts.map(function(seg, idx){
if (seg === '无爵' || seg === '无') return '<span class="eld-t-pill" style="opacity:.65;border-color:#3d3421;color:#a6956c;">平民</span>';
if (DRG_TITLE_KW.test(seg)) return '<span class="eld-t-pill" style="border-color:#b8452a;background:#29100b;color:#ffb499;margin-right:3px;">🐉 ' + seg.replace(/</g, '&lt;') + '</span>';
if (idx > 0 && OFFICE_KW.test(seg)) return '<span class="eld-o-pill">🏛️ ' + seg.replace(/</g, '&lt;') + '</span>';
return '<span class="eld-t-pill" style="margin-right:3px;">👑 ' + seg.replace(/</g, '&lt;') + '</span>';
}).join('');
}
}
}

var GEM_INFO={
'红宝石':'🔴 红宝石：物理与火属性伤害 +8%（高纯 +12%）',
'蓝宝石':'🔵 蓝宝石：法术与冰/水属性伤害 +8%（高纯 +12%），每回合回蓝 +3%（高纯 +4%）',
'绿宝石':'🟢 绿宝石：受疗效果 +15%（高纯 +22%），50% 免疫毒素与流血（高纯 70%）',
'紫水晶':'🟣 紫水晶：暴击率 +6%（高纯 +9%），控制/封印技命中 +10%（高纯 +15%）',
'黄玉':'🟡 黄玉/琥珀：闪避率 +6%（高纯 +9%），战后搜刮金币 +15%（高纯 +22%）',
'琥珀':'🟡 黄玉/琥珀：闪避率 +6%（高纯 +9%），战后搜刮金币 +15%（高纯 +22%）',
'月长石':'🌙 月长石：获得护盾厚度 +12%，血族/暗夜白昼倦怠减半',
'黑曜石':'⚫ 黑曜石：攻击穿甲 +10%，受敌方暴击与首领蓄力额外增伤降低 20%',
'星辉钻':'✨ 星辉钻（珍稀）：全伤害 +10%（高纯 +14%），每场死斗首次致命伤触发【星辉免死】锁 1 HP'
};
var KNOWN_ITEM_INFO=[
[/止血绷带/,'🧪 恢复消耗品','脱战或战中包扎：恢复 25 生命并清除流血状态。'],
[/低级生命药水/,'🧪 恢复消耗品','饮用立即恢复 60 点生命。'],
[/中级生命药水/,'🧪 恢复消耗品','饮用立即恢复 250 点生命。'],
[/高级生命药水/,'🧪 恢复消耗品','饮用立即恢复 800 点生命。'],
[/低级魔力药水/,'🧪 恢复消耗品','饮用立即恢复 50 点魔力。'],
[/中级魔力药水/,'🧪 恢复消耗品','饮用立即恢复 200 点魔力。'],
[/高级魔力药水/,'🧪 恢复消耗品','饮用立即恢复 600 点魔力。'],
[/净化解毒剂/,'🧪 解毒消耗品','立即解除毒素、尸毒与麻痹，并恢复 30 生命。'],
[/低级经验药水/,'✨ 经验秘药','限 Lv.1–14 有效：获升级所需 20%（单瓶封顶 300 EXP），饮后触发 7 日【以太饱和】CD。'],
[/中级经验药水/,'✨ 经验秘药','限 Lv.15–29 有效：获升级所需 35%（单瓶封顶 1800 EXP），饮后触发 7 日【以太饱和】CD。'],
[/浓缩以太秘药/,'✨ 传说秘药','限 Lv.45 以下且全生限饮 3 瓶：常规 1 倍职升 1 级，高倍职仅按同级 10×Lv² 结算。'],
[/水下呼吸(?:魔药|药剂)/,'🧪 探索魔药','饮用后 4 小时自由水下呼吸，可下潜深海沉船或海底人鱼宫殿。'],
[/药囊/,'🎒 炼金收纳','多格防震炼金药囊，随身收纳各类瓶装药水与试剂，行军免碎更轻便。'],
[/绯砂玫瑰香露/,'🌹 交际香露','赤狐沙海古法蒸馏香露，佩戴赴宴或行商谈判时魅力与亲和力大幅提升。'],
[/铁皮硬化药剂/,'🛡️ 战术魔药','战中饮用立即凝结 25% 最大生命值厚实岩肤护盾（战斗V3.12.1实算）。'],
[/圣光解咒露/,'✨ 净化魔药','战中饮用回复 40 HP 并一键清除毒/血/燃/寒/晕/迟缓/抑愈（战斗V3.12.1实算）。'],
[/龙息抗性合剂/,'🐉 抗性魔药','整场战斗对龙息及巨龙吐息伤害减免 25%（战斗V3.12.1实算）。'],
[/魔导自动渔轮/,'🎣 垂钓器械','常备行囊自动生效：交互垂钓单竿耗时额外缩短 15%。'],
[/避水呼吸面罩/,'🤿 探索器械','永久免药水下呼吸，自由潜入碎星海湾与深海沉船带。'],
[/恒温魔导营帐/,'⛺ 探索器械','雪山、荒漠与极北野外过夜彻底免除严寒/灼热环境掉血。'],
[/发条侦察雀/,'🐦 潜行器械','死斗开战前自动侦察敌阵盲区，潜行先手率 +10%。'],
[/便携星辉滑翔翼/,'🪽 探索器械','无飞行坐骑旅者的下崖滑翔神器，免除常规高空坠落伤。'],
[/重型魔导舰炮弹/,'💣 舰炮弹药','远洋海战与守城军势重型爆发炮弹。'],
[/采矿镐|剥皮刀/,'⛏️ 采集工具','常备行囊显著提升挖矿与魔兽解体战利品成色。'],
[/极寒斗篷|防沙纱衣|消音猎靴|遮阳披肩|魔导箭袋|星羽礼披/,'🧵 功能穿戴','裁缝特制环境/潜行/遮阳功能衣饰，大幅提升野外生存与探索舒适度。'],
[/银枪鱼浓汤|冰鳍鲑生脍|灵泉菌菇锅|孜然烤羊排|星尘布丁|百鱼宴|云绒舒芙蕾|云顶星露茶/,'🍖 特色美食','风味料理或云端茶点，食用可大幅恢复血蓝并附带数小时增益。'],
[/炼金爆裂弹/,'💣 战术投掷','投掷造成敌方全体 95 破甲伤害（对军势双倍）。'],
[/雷霆震荡地雷/,'💣 战术投掷','投掷造成敌方全体 150 破甲伤害并附带麻痹。'],
[/炼金秘银散弹/,'💣 猎血投掷','对血族/暗夜全体造成 120 破甲伤害并封锁再生。'],
[/炽昼圣焰闪光弹/,'💣 猎血投掷','敌方全体致盲破招 1 回合，并强挂血族 2 回合【烈日灼烧】。'],
[/闪光致盲药瓶/,'💣 战术投掷','敌方全体致盲并打断首领蓄力。'],
[/强酸腐蚀药瓶/,'💣 破甲投掷','令锁定目标护甲减伤减半且防具战损加倍。'],
[/魔导烟雾弹/,'💣 战术撤离','掩护全队直接脱离当前战斗（高≥10级次元壁时仅获闪避）。'],
[/大蒜白银涂油/,'✨ 武器涂油','整场战斗对血族/暗夜系 +30% 伤害并封锁吸血。'],
[/圣水破魔银油/,'✨ 武器涂油','整场战斗对不死/魔族 +30% 伤害并压制再生。'],
[/狂熊力量药剂/,'✨ 增益魔药','整场战斗物理与战技伤害 +25%。'],
[/疾风迅捷药水/,'✨ 增益魔药','整场战斗闪避率提升至 35%。'],
[/麻痹毒液涂油/,'☠️ 武器涂油','整场战斗攻击附带毒素与麻痹侵蚀效果。'],
[/抗寒暖身药剂|炎抗清凉药剂/,'🧪 环境抗性药剂','饮用后 4 小时免疫雪山严寒或火山/沙海灼热侵蚀。'],
[/猫眼夜视药水/,'🧪 探索魔药','饮用后 4 小时在黑暗洞穴与地渊中视物清晰无碍。'],
[/暗影隐匿药水/,'🧪 潜行魔药','大幅隐藏身形与气味，显著提升潜入与开战先手偷袭成功率。'],
[/宗师保底护符/,'🛡️ 工坊护符','越 1 阶挑战高品阶造物时投入，失败可 100% 防止炸炉损毁稀有主材。'],
[/矮人淬火油|星辉稳定剂|发条校准仪|月光防裂丝蜡|蔚蓝秘制高汤底/,'⚒️ 工坊增幅剂','对应工坊造物时投入，本次成功率固定 +15%。'],
[/磨刀修甲包/,'🔧 修缮工具','脱战消耗 1 份基础矿石/毛皮，原地恢复单件装备 +40% 耐久。'],
[/黑蕾丝遮阳伞|防晒斗篷|夜雾防晒/,'☂️ 暗夜遮阳具','血族白昼晴天露天免除【烈日灼烧】掉血（留 -15% 倦怠，Lv.38+ 真祖免倦怠）。'],
[/官徽/,'🏛️ 帝国常佩官徽','圣辉帝国正式官职凭证，享对应官署特权、周一官职周俸与地方敬畏。'],
[/协会|黑铁牌|青铜牌|精钢牌|白银牌|黄金.*徽章|秘银徽章|星辉传说徽章/,'🏅 冒险者协会凭证','全大陆通用身份铁牌，凭牌合法购械、免入城税并按阶承接对应悬赏。'],
[/钓.*徽|银钩徽/,'🎣 月钩岬海钓徽章','月钩岬海钓协会常佩阶位徽章，渔市售价与珍鱼悬赏优先礼遇。'],
[/血猎|夜哨|狩魔人|绯月狩王/,'🗡️ 暗夜血猎凭证','隐秘猎血者身份印记，战斗对血族与暗夜系伤害天然 +30%。'],
[/黎明断誓|蚀月银牙|逐星之羽|星陨残卷|裂穹残脊/,'🌟 太古星辉遗兵','【准圣遗】级太古神兵（武器×2.1 / 永不磨损），附带独一无二的星辉战技。'],
[/蚯蚓面团|海虾磷光饵|月露星粉诱饵|深海魔晶秘饵|海渊龙涎圣饵/,'🪱 垂钓秘饵','用于交互垂钓台提升贵重鱼咬钩率与惊喜奇物爆率，并缩短单竿耗时。'],
[/星液蒸馏纯露/,'🌌 界隙湖特产','高阶炼金绝佳溶剂（提纯魔药/经验药水）；亦可直饮立即恢复 90 魔力，附带 1 小时【以太微醺】。'],
[/倒生玻璃柳风铃/,'🔔 界隙湖特产','界隙天坠湖悬崖透明柳枝编成的晶质风铃，自带轻度魔力波动预警，系于营帐可防夜袭。'],
[/护角油|山茶木护角/,'🦌 雾隐鹿谷特产','苔藓茸角工坊榨制的温润护理油，为鹿裔擦拭鹿角/茸角可大幅增进亲昵好感。'],
[/灵泉花露酒|灵泉甘露草药茶/,'🌿 雾隐鹿谷特产','雾隐鹿谷灵泉酿制的清甜花茶/花露，饮用舒缓疲劳并回复少量魔力。']
];
var PLAIN_MAT_RE=/^(?:精铁矿|精铁碎料|百炼冷钢|北境寒铁|星辉秘银|星辉秘银粉|高纯冷银锭|粗木柄|麻线|火药粉|煤灰|树胶|止血草|安神草|发光浆果|薄荷叶|精炼红草汁|月露花瓣|火绒草|寒霜薄荷|发光苔藓|魔导墨水|魔导齿轮|基础弹簧|精钢钩爪|干净亚麻布|亚麻布|优质亚麻|精灵月光锦|月光锦|高阶魔导丝绸|魔兽碎晶|低纯度魔石|完整魔晶|高纯度魔晶结晶|古代残缺符文|古代合金片|古代合金外壳|霸主级魔兽核心|霸主核心|荒野魔兽毛皮|霜鬃狼皮|厚实雪熊皮|暗影蛛丝|狮鹫羽|恶狼尖牙|亚龙鳞片|真龙鳞片|太古龙心|熔岩核|极地冰晶|毒囊|尸毒腺体|浓缩大蒜精萃|磷光魔晶粉|腐牙野猪肉|普通兽肉|霜鬃恶狼肉|寒脊雪熊掌|雷翼狮鹫肉|双足飞龙嫩肉|地行龙嫩肉|海怪触须|深海鱼肉|洁净史莱姆核心|干粮|清水|火把|绳索|浸水旧皮靴|海藻杂物袋|银鳞沙丁鱼|碧潮青花鱼|银溪白条鱼|碎礁红鲷|海藻斑鳕|深海银枪鱼|金斑珊瑚鲷|星纹海鲈|寒溪虹鳟|月光墨乌贼|极光冰鳍鲑|火山赤焰鳗|月影水晶鱿|翡翠剑吻鱼|苍蓝风暴金枪)$/;
function classifyBagItem(raw){
var s=String(raw||'').trim(),base=s.replace(/\s*[×xX*]\s*\d+$/,'').replace(/[（(][^）)]*[）)]/g,'').trim(),pure=base.replace(/^【[^】]+】/,'').trim();
if(/残图|图纸|线索|蓝图|传闻/.test(s))return 'misc';
var wBase=base.replace(/防刃|防刺|防斩|护刃/g,'');
if(/【(?:幼鳞|坚鳞|魔鳞|古鳞|太古龙鳞)】/.test(s)||/马鞍|龙鞍|战鞍|王鞍|皮鞍|马铠|马衣|女仆礼装|女仆装|礼装|礼服|法衣|夜行衣|战衣|猎装|胸甲|衬甲|护甲/.test(base)||(/【(?:凡铁|精铸|魔导|史诗|准圣遗|圣遗|禁忌)(?:·传家)?】/.test(s)&&/甲|铠|袍|裙|斗篷|战衣|猎装|盾|披风|礼披|披肩|鳞|礼装|礼服|衣服|长衫|短衫|皮衣|软衣|装束|防刃/.test(base)&&!/冠|戒|链|坠|耳环|耳坠|护符/.test(base)))return 'arm';
if(/【(?:幼爪|钢爪|魔爪|古爪|太古龙爪)】/.test(s)||/钓[竿杆]|鱼[竿杆]|渔[竿杆]|海王[竿杆]|碳木[竿杆]|导魔[竿杆]|发条[竿杆]|神[竿杆]|竹[竿杆]|木[竿杆]/.test(base)||(/【(?:凡铁|精铸|魔导|史诗|准圣遗|圣遗|禁忌)(?:·传家)?】/.test(s)&&/剑|刀|斧|锤|枪|戟|矛|弓|弩|铳|匕|刃|杖|典|扇|宝珠|球|铃|鞭|镰|琴|竖琴|梭|蹄|爪/.test(wBase)&&!/铠|甲|袍|裙|礼装|女仆|鞍|戒|项链|脚链|银链(?!缚)|坠|耳|冠|胸针|护符/.test(base)))return 'weap';
if(/宗师保底护符/.test(base))return 'cons';
if(/红宝石|蓝宝石|绿宝石|紫水晶|黄玉|琥珀|月长石|黑曜石|星辉钻/.test(pure)||/戒|指环|项链|吊坠|护符|耳环|耳坠|脚链|脚环|发冠|发簪|王冠|头冠|冠冕|圣辉冠|胸针|手镯|手环|银链|战环/.test(base))return 'acc';
if(/药水|药剂|魔药|合剂|解咒露|香露|绷带|解毒剂|涂油|爆裂弹|散弹|地雷|闪光|烟雾弹|强酸|药瓶|秘药|卷轴|烤|炖菜|浓汤|生脍|菌菇锅|布丁|百鱼宴|松饼|星露茶|花露酒|果冻|肉干|熊掌|胸排|铁板烧|炙烤|饵|面团|淬火油|稳定剂|校准仪|丝蜡|高汤底|护符|修甲包/.test(base))return 'cons';
if(PLAIN_MAT_RE.test(pure)||/矿|钢|铁|秘银|草|花|浆果|魔晶|魔石|符文|齿轮|合金|核心|毛皮|狼皮|熊皮|蛛丝|羽|牙|鳞|核|毒囊|腺体|肉|触须|发光膜|鱼|鲦|水母|鲑|鳗|鱿|鲷|鳕|鲈|鳟|鲟|鲤|鳐|剑旗|章鱼|蟹|虾|贝|KG/i.test(s))return 'mat';
return 'misc';
}
function isInspectableItem(raw){
var s=String(raw||'').trim(),base=s.replace(/\s*[×xX*]\s*\d+$/,'').trim(),noParen=base.replace(/[（(][^）)]*[）)]/g,'').trim(),pure=noParen.replace(/^【[^】]+】/,'').trim();
if(/【(?:凡铁|精铸|魔导|史诗|准圣遗|圣遗|禁忌|幼爪|钢爪|魔爪|古爪|太古龙爪|幼鳞|坚鳞|魔鳞|古鳞|太古龙鳞)(?:·传家)?】/.test(base))return true;
if(GEM_INFO[pure]||/红宝石|蓝宝石|绿宝石|紫水晶|黄玉|琥珀|月长石|黑曜石|星辉钻/.test(pure))return true;
for(var i=0;i<KNOWN_ITEM_INFO.length;i++){if(KNOWN_ITEM_INFO[i][0].test(base))return true;}
if(/来源[：:]/.test(base))return true;
if(/[（(][^）)]+[）)]/.test(base)&&!PLAIN_MAT_RE.test(pure)&&!/\d+\s*KG/i.test(base))return true;
return false;
}
function closeDetailModal(){
var m=doc.getElementById('eld-det-modal');if(m)m.remove();
if(topWin.__eldDetEsc){try{doc.removeEventListener('keydown',topWin.__eldDetEsc);}catch(e){}topWin.__eldDetEsc=null;}
}
function openDetailModal(title,rowsHtml,tierCls){
closeDetailModal();
var m=doc.createElement('div');m.id='eld-det-modal';
m.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100%;height:100dvh;margin:0;z-index:2147483005;background:rgba(6,5,3,0.78);display:flex;align-items:flex-start;justify-content:center;padding:86px 14px 28px;padding-top:max(86px,calc(env(safe-area-inset-top,0px) + 68px));box-sizing:border-box;touch-action:manipulation;';
var _tc=tierCls||(/【(?:圣遗|准圣遗|太古龙爪|太古龙鳞)(?:·传家)?】/.test(title)?'eld-dm-t-relic':/【禁忌(?:·传家)?】/.test(title)?'eld-dm-t-taboo':/【(?:史诗|古爪|古鳞)(?:·传家)?】/.test(title)?'eld-dm-t-epic':/【(?:魔导|魔爪|魔鳞)(?:·传家)?】/.test(title)?'eld-dm-t-magic':/【(?:精铸|钢爪|坚鳞)(?:·传家)?】/.test(title)?'eld-dm-t-fine':/【(?:凡铁|幼爪|幼鳞)(?:·传家)?】/.test(title)?'eld-dm-t-iron':'');
m.innerHTML='<div class="dm-box'+(_tc?' '+_tc:'')+'"><div class="dm-hd"><span class="dm-tt">'+esc(title)+'</span><button type="button" class="dm-x" data-dm-close="1" aria-label="关闭" title="关闭">✕</button></div><div class="dm-bd">'+rowsHtml+'</div></div>';
var tsX=0,tsY=0,didTouch=false;
function onDetClose(tgt,ev){
if(!tgt)return;
if(tgt===m||(tgt.closest&&tgt.closest('[data-dm-close]'))){
if(ev){ev.stopPropagation();if(ev.cancelable)ev.preventDefault();}
closeDetailModal();
}
}
m.addEventListener('touchstart',function(e){if(e.touches&&e.touches.length===1){tsX=e.touches[0].clientX;tsY=e.touches[0].clientY;}},{passive:true});
m.addEventListener('touchend',function(e){if(!e.changedTouches||!e.changedTouches.length)return;if(Math.abs(e.changedTouches[0].clientX-tsX)<12&&Math.abs(e.changedTouches[0].clientY-tsY)<12){didTouch=true;setTimeout(function(){didTouch=false;},350);onDetClose(e.target,e);}});
m.addEventListener('click',function(e){if(didTouch)return;onDetClose(e.target,e);});
topWin.__eldDetEsc=function(e){if(e&&e.key==='Escape'){if(doc.getElementById('eld-vn-lightbox'))return;closeDetailModal();}};
doc.addEventListener('keydown',topWin.__eldDetEsc);
doc.body.appendChild(m);
}
var ENCH_INFO=[
{re:/海之眷属\s*(?:Ⅲ|3|III)/i,n:'海之眷属Ⅲ',t:'钓竿附魔',d:'鱼外珍贵道具/秘宝爆率 +2.0%（与钓竿及鱼饵总和封顶 5.0%）。'},
{re:/海之眷属\s*(?:Ⅱ|2|II)/i,n:'海之眷属Ⅱ',t:'钓竿附魔',d:'鱼外珍贵道具/秘宝爆率 +1.2%（与钓竿及鱼饵总和封顶 5.0%）。'},
{re:/海之眷属/i,n:'海之眷属Ⅰ',t:'钓竿附魔',d:'鱼外珍贵道具/秘宝爆率 +0.6%（与钓竿及鱼饵总和封顶 5.0%）。'},
{re:/诱鳞秘纹\s*(?:Ⅲ|3|III)/i,n:'诱鳞秘纹Ⅲ',t:'钓竿附魔',d:'【稀有/珍稀/传说】贵重鱼类咬钩率 +2.5%（与钓竿及鱼饵总和封顶 10.0%）。'},
{re:/诱鳞秘纹\s*(?:Ⅱ|2|II)/i,n:'诱鳞秘纹Ⅱ',t:'钓竿附魔',d:'【稀有/珍稀/传说】贵重鱼类咬钩率 +1.6%（与钓竿及鱼饵总和封顶 10.0%）。'},
{re:/诱鳞秘纹/i,n:'诱鳞秘纹Ⅰ',t:'钓竿附魔',d:'【稀有/珍稀/传说】贵重鱼类咬钩率 +0.8%（与钓竿及鱼饵总和封顶 10.0%）。'},
{re:/静水凝神/,n:'静水凝神',t:'钓竿附魔',d:'每竿垂钓耗时缩短 20%（最低 5 分/竿），且每竿耐力消耗由 10 降至 8 点。'},
{re:/以太自愈|永不磨损/,n:'以太自愈',t:'被动铭文',d:'三阶大师专属被动：永久免疫装备耐久磨损，自动修复刃口与甲片裂痕。'},
{re:/精准剥离/,n:'精准剥离',t:'武器被动',d:'战利品解体与魔兽素材采集成色保底 ×1.2。'},
{re:/银辉蚀血/,n:'银辉蚀血',t:'克血铭文',d:'打常规目标 0 惩罚；对血族、血奴与暗夜系伤害 +25% 且令其吸血回复减半（可与猎血秘银叠加）；赋予【武器】银辉蚀血斩(16MP)。'},
{re:/炽昼封蝠/,n:'炽昼封蝠',t:'双端铭文',dW:'破除血族【夜幕加持】与暗影闪避，对血族额外 +15% 伤；赋予控场技【武器】炽昼锁蝠光(16MP)。',dA:'日光回路大幅抵御血族啃咬感染血奴与魅惑凝视；赋予【防具】炽昼驱影环(14MP)。'},
{re:/锋锐|破甲/,n:'锋锐/破甲',t:'武器铭文',d:'赋予【武器】破甲重锋斩(14MP)，攻击无视目标 50% 防具减伤（对【圣遗】穿 25%）。'},
{re:/贯穿/,n:'贯穿',t:'武器铭文',d:'赋予【武器】贯穿魔矢(16MP)，远程/长柄攻击无视目标 50% 防具减伤（对【圣遗】穿 25%）。'},
{re:/烈焰|炽焰|灼炎/,n:'烈焰',t:'元素铭文',d:'对冰霜系、史莱姆与花灵伤害 +30%（与五象元素克制叠加封顶 +45%）；赋予【武器】烈焰附魔斩(14MP)。'},
{re:/极寒|寒霜|冰霜/,n:'极寒',t:'元素铭文',d:'对火焰/熔岩系伤害 +30%（与五象元素克制叠加封顶 +45%）；赋予【武器】霜冻穿刺(14MP)。'},
{re:/破魔|圣祝/,n:'破魔/圣祝',t:'圣光铭文',d:'对不死与魔族最终伤害 +30%；赋予【武器】圣光破魔刃(16MP)。'},
{re:/气旋横扫|气旋/,n:'气旋横扫',t:'武器铭文',d:'赋予范围群攻技【武器】气旋横扫斩(18MP·群)。'},
{re:/震荡/,n:'震荡',t:'武器铭文',d:'赋予【武器】震荡破防击(14MP)，击退目标并打断首领/施法者蓄力咏唱。'},
{re:/坚壁/,n:'坚壁',t:'防具铭文',d:'强化护甲防护回路，赋予自身护盾技【防具】魔导护盾(16MP)。'},
{re:/炎抗/,n:'炎抗',t:'防具铭文',d:'抗火/龙焰并免疫火山灼热侵蚀，赋予【防具】炎抗守护壁(14MP)。'},
{re:/御寒/,n:'御寒',t:'防具铭文',d:'抗冰并免疫雪山极寒冻伤侵蚀，赋予【防具】暖流守护结界(14MP)。'},
{re:/偏折/,n:'偏折',t:'防具铭文',d:'偏折流矢与远程弹道，赋予【防具】魔力偏折护盾(16MP)。'},
{re:/荆棘/,n:'荆棘',t:'防具铭文',d:'受近战攻击时反弹 25% 伤害，赋予【防具】荆棘反震护盾(16MP)。'},
{re:/轻身|消音/,n:'轻身/消音',t:'防具铭文',d:'消音、减轻坠落伤并利好潜行偷袭，赋予【防具】疾风护身架势(10MP)。'},
{re:/净毒/,n:'净毒',t:'防具铭文',d:'大幅增强抗毒素与抗尸毒能力，赋予【防具】微光净化术(14MP)。'},
{re:/轻盈/,n:'轻盈',t:'防具铭文',d:'优化重甲重心，将潜行偷袭的重甲惩罚由 -25% 降至 -5%。'},
{re:/汲蓝/,n:'汲蓝',t:'武器铭文',d:'亲手击杀敌人后立即回复自身 10% 最大魔力。'},
{re:/聚财/,n:'聚财',t:'被动铭文',d:'战斗胜利后战利品金币搜刮额外 +15%。'},
{re:/反重力星纹/,n:'反重力星纹',t:'浮空岛铭文',d:'星陨悬庭独门铭文：常驻闪避 +6%，并免疫常规高空坠落伤害。'},
{re:/猎血秘银|银弹手铳|银链缚蝠/,n:'猎血秘银',t:'特殊材质',d:'冷门猎血秘银武装：对血族/暗夜系伤害 +40% 并封锁吸血再生，但对常规目标伤害 -25%。'},
{re:/定情|誓约/,n:'誓约定情',t:'信物法则',d:'对应伴侣战斗援护挡刀率由 75% 升至 85%，双人【誓约连携终结】耗蓝降至各 12 MP。'}
];
function matchEnch(txt,isArmor){
for(var i=0;i<ENCH_INFO.length;i++){
if(ENCH_INFO[i].re.test(txt)){
var e=ENCH_INFO[i];
return{n:e.n,t:e.t,d:(isArmor&&e.dA)?e.dA:(e.dW||e.d)};
}
}
return null;
}
var APT_FEAT_INFO=[
{re:/凡骨/,k:'先天资质',n:'【资质】凡骨',fx:'无先天面板偏科，但后天战斗专长装备上限 +1（可同时装备 5 枚专长，其他资质限 4 枚），最适合混搭机制逆袭天骄。',src:'默认起始先天资质；游玩中可通过五大奇遇/秘药重塑为其他先天资质。'},
{re:/磐石铁骨/,k:'先天资质',n:'【资质】磐石铁骨',fx:'护盾获取量 +15%，防具实际减伤额外 +6%（全减伤总和仍封顶 85%）。',src:'创角自选，或极北【冰火焚天熔瀑】淬体 / 铁砧堡【地心天砧】矮人秘药洗髓重塑。'},
{re:/星辉魔导脉/,k:'先天资质',n:'【资质】星辉魔导脉',fx:'施法耗蓝 -15%（最低 1 MP），战斗每回合末额外自然回蓝 5% 最大魔力。',src:'创角自选，或阿卡迪亚【星辉大书库】启迪 / 沉没星辉神殿吸收太古炉心以太重塑。'},
{re:/影隼灵瞳/,k:'先天资质',n:'【资质】影隼灵瞳',fx:'常驻暴击率 +12%、常驻闪避率 +8%，先手爆发与远程输出极稳。',src:'创角自选，或月钩岬 / 精灵世界树【晨露圣泉】洗目 / 罗莎琳德猎鹰秘训重塑。'},
{re:/狂血战魂/,k:'先天资质',n:'【资质】狂血战魂',fx:'每损失 10% 生命，全伤害额外 +5%（濒死最高 +45%）。',src:'创角自选，或战歌角斗场五连胜饮【霸主龙血酒】 / 极北【雷鸣岩阶】引雷淬血重塑。'},
{re:/命运眷顾者/,k:'先天资质',n:'【资质】命运眷顾者',fx:'常驻暴击率 / 闪避率 / 控场命中各 +6%，且与【专长】命运双骰叠加生效。',src:'创角自选，或菲尔真·星象大吉卦奇遇 / 奥蕾莉亚宗师炼制【星辉洗髓露】重塑。'},
{re:/以盾为刃/,k:'盾体与武斗专长',n:'【专长】以盾为刃',fx:'普攻与单体战技自动将自身当前护盾值的 40% 转化为额外破甲伤害（不消耗护盾）。',src:'霜铁要塞克蕾雅 / 大骑士长赫莲娜指点，或圣都中城演武场研习。'},
{re:/绝境反击/,k:'盾体与武斗专长',n:'【专长】绝境反击',fx:'使用【架势防御(0MP)】当回合每受击 1 次，自动以 65% 威力普攻反击并叠加 8% 最大生命护盾。',src:'战歌角斗场连胜 / 布蕾尔指点。'},
{re:/血祭燃魂/,k:'盾体与武斗专长',n:'【专长】血祭燃魂',fx:'战斗面板解锁主动开关【🩸燃魂】：耗 15% 最大生命，令本回合攻击必定暴击（×1.65；叠【致命要害】取 ×1.85）并额外穿甲 30%。',src:'暮色峡谷魔狼营地 / 断崖废堡残卷。'},
{re:/重甲压制/,k:'盾体与武斗专长',n:'【专长】重甲压制',fx:'穿戴重甲或防具减伤 ≥45% 时，免疫【迟缓】且常规攻击对敌方护盾造成双倍破盾伤。',src:'铁砧堡锻造公会 / 加雷斯男爵军屯。'},
{re:/极速二连/,k:'暴击与连击专长',n:'【专长】极速二连',fx:'普攻与 ≤12MP 的单体战技额外追加 1 次 45% 威力副手连击（独立判定暴击、流血、毒素与银毒）。',src:'黑鸦义盗蕾雯 / 白夜暗刃赛琳指点。'},
{re:/致命要害/,k:'暴击与连击专长',n:'【专长】致命要害',fx:'基础暴击率 +15%，暴击伤害倍率由默认 ×1.50 提升至 ×1.85。',src:'白鸦维拉 / 协会总长罗莎琳德秘传，或沉钟暗市孤本。'},
{re:/嗜血追猎/,k:'暴击与连击专长',n:'【专长】嗜血追猎',fx:'亲手击杀敌方单位后，立即恢复 15% 生命与 15% 魔力，且下一次攻击伤害 +25%。',src:'赤蝎帮窝点 / 荒野二至四阶地牢首领宝箱。'},
{re:/毒血引爆/,k:'暴击与连击专长',n:'【专长】毒血引爆',fx:'攻击已挂【中毒/尸毒/流血】的目标时，最终伤害 +25% 并立刻追加结算 1 次持续毒/流血伤。',src:'断塔毒蛛地窟 / 毒刃宗师秘卷。'},
{re:/法术默发/,k:'奥术与元素专长',n:'【专长】法术默发',fx:'每场战斗前 2 次施放【魔法/咒术/神术】耗蓝 -35%，并附赠 1 发 35% 威力的无耗奥术飞弹追击。',src:'皇家魔导学院 / 索菲亚或涅菲莉娅指点。'},
{re:/元素共鸣/,k:'奥术与元素专长',n:'【专长】元素共鸣',fx:'触发元素克制或元素反应（融化/感电/扩散）时，爆发倍率额外 +25% 并返还本次 20% 耗蓝。',src:'阿卡迪亚星辉大书库 / 首席铭文师奥萝拉秘传。'},
{re:/奥术超魔/,k:'奥术与元素专长',n:'【专长】奥术超魔',fx:'战斗面板解锁主动开关【⚡超魔】：施法耗蓝 +40%，本回合技能伤害 +35% 且强制穿透元素免疫与敌方护盾。',src:'沉没星辉神殿 / 星陨环礁古代铭板。'},
{re:/圣泉余晖/,k:'奥术与元素专长',n:'【专长】圣泉余晖',fx:'施放治疗或护盾技时，溢出治疗量的 50% 转化为目标护盾，并附带 1 回合抗毒护佑。',src:'白露溪赛西莉亚 / 月光祭坛芙洛拉指点。'},
{re:/命运双骰/,k:'幸运与奇策专长',n:'【专长】命运双骰',fx:'战斗中的暴击、闪避、控场判定及工坊造物掷骰，在后台执行两次掷骰取更优值（DND 幸运）。',src:'绷带占卜精灵菲尔“真·大吉卦”奇遇，或魔族行商妮可拉盲盒低概率淘出。'},
{re:/药剂专家/,k:'幸运与奇策专长',n:'【专长】药剂专家',fx:'战斗中使用恢复药水回复量 +40%，投掷炸弹/闪光/酸液伤害 +30%，且每战首次使用消耗品不结束本回合行动。',src:'奥蕾莉亚艾薇琳 / 科洛诺斯诺薇娅指点。'},
{re:/破绽洞察/,k:'幸运与奇策专长',n:'【专长】破绽洞察',fx:'开战自动标记首名敌方首领/精英（全队对其伤 +15%），且全队对其首次打断蓄力必成功。',src:'圣都冒险者总署二楼档案室 C 级阅卷。'},
{re:/孤狼死斗/,k:'幸运与奇策专长',n:'【专长】孤狼死斗',fx:'场上我方仅主角 1 人参战（无在场伙伴参战）时，自身全伤害 +20%、受击 -15% 且每回合末自愈 5% 生命。',src:'铁棘塔试炼 / 四大竞技擂台连胜。'}
];
var CRAFT_COMBO_FX={
'✦ 淬毒秘银匠':'秘银武装与武器涂油协同增效，炼制各类武器涂油与炼金弹时成品产量 +1。',
'✦ 熔炉铁板大师':'极擅烈火炙烤控温，烹制的肉类魔兽增益大餐持续时间延长 50%。',
'✦ 神兵铸魔师':'装备升阶与铭文刻写成功率 +8%，高阶兵甲造物耗蓝 -20%。',
'✦ 复合兵甲宗匠':'可打造轻重复合战甲，兵甲修缮单次耐久恢复由 +40% 提至 +60%。',
'✦ 构装锻造师':'发条武装、魔导舰炮与防卫魔导偶造物成功率 +8%，重武耐久损耗降低。',
'✦ 秘药食圣':'烹制的魔兽增益大餐同步附带药水级回蓝或抗毒护佑。',
'✦ 以太秘药学者':'药水与经验秘药提纯成功率 +8%，大成功额外返还 1 份核心外辅材。',
'✦ 药浸织甲师':'缝制的轻甲、斗篷与法袍天然附带防毒、防晒或御寒微效。',
'✦ 爆裂炼金炮手':'交互战斗中投掷炼金爆裂弹、雷霆地雷、秘银散弹与强酸药瓶伤害额外 +20%。',
'✦ 灵泉飨宴师':'甜点与汤品料理额外赋予 3 小时法术亲和与脱战冥想加速。',
'✦ 星纹织命师':'法袍与暗影潜行斗篷的魔导护盾与隐蔽效果显著强化。',
'✦ 星轨魔导匠':'遗迹探测罗盘、发条连发弩与星辉古代造物成功率 +8%。',
'✦ 远航炊械师':'便携魔导炊具全天候免明火恒温烹饪，舰船远洋船员士气常驻 +10。',
'✦ 机巧行囊大师':'可缝制暗藏机关暗袋的轻装，手弩与暗器类技能耗蓝小幅降低。',
'✦ 丰饶生活家':'所有日常服饰与料理在城镇旅驿、自家商行寄售时收购价额外溢价 +15%。'
};
var CRAFT_META={
forge:{n:'锻造铁匠',em:'铁砧双锤',hum:'锻造之都·铁砧堡（一阶可于罗布尔索林铺等各地代办处入门）',dark:'夜宴王都【暗影炼金锻造工坊】（宗师巴尔萨泽）',prim:'极北龙脊王城【地热锻造坊】（黑龙宗师巴克）｜苍风圣原【青铜马铠与鞍具圣坊】（伊丽丝）｜黑暗森林腐骨秘坊'},
alchemy:{n:'炼金药剂师',em:'琉璃蒸馏瓶',hum:'炼金之都·琉璃泉城奥蕾莉亚（一阶可于各地代办处入门）',dark:'夜宴王都【暗影炼金锻造工坊】｜血堡【血法秘仪书斋】',prim:'翡翠林海【荧光花谷】（翠蔓）｜极北霜花暖穹花房｜界隙天坠湖畔（+15%以太圣地）'},
enchant:{n:'附魔铭文师',em:'星芒羽笔',hum:'附魔之都·星辉秘塔阿卡迪亚（首席铭文师奥萝拉）',dark:'夜宴王都【暗影炼金锻造工坊】｜幽暗地渊黑曜蕈城【暗月幽影织坊】｜血堡书斋',prim:'翡翠林海【树根银叶工坊】（塞拉斯）｜界隙天坠湖畔（+15%以太圣地）'},
tech:{n:'魔导技师',em:'黄铜齿轮',hum:'技师之都·齿轮重镇科洛诺斯（一阶可于各地代办处入门）',dark:'罗布尔黑市“锈钥匙”【发条暗坊】｜夜宴王都【深渊魔导工造局】',prim:'沉没星辉神殿古代锻台｜狗头人地火晶窑'},
tailor:{n:'魔导裁缝 / 制革师',em:'银梭织针',hum:'裁缝之都·银梭纺都维尔薇特（一阶可于各地代办处入门）',dark:'黑暗森林【蛛网织命宫】（宗师丝缇娜）｜黑曜蕈城【暗月幽影织坊】（莫瑞丝）',prim:'苍风圣原【青铜马铠与鞍具圣坊】（伊丽丝·鞍具软马衣）'},
cook:{n:'荒野料理师',em:'交叉银勺',hum:'料理之都·南岸海港蔚蓝港（一阶可于各地酒馆/代办处入门）',dark:'紫雾幻谷【夜昙幻梦膳坊】（蒂芙尼）｜绯月血庭秘厨',prim:'各地营地与领地灶台（荒野魔兽大餐传承）'}
};
function showFeatDetail(raw){
var s=_eldT2S(String(raw||'')).trim(),hit=null;
for(var i=0;i<APT_FEAT_INFO.length;i++){if(APT_FEAT_INFO[i].re.test(s)){hit=APT_FEAT_INFO[i];break;}}
var isApt=/【资质】/.test(s)||(hit&&hit.k==='先天资质');
var rows=[];
if(hit){
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':'战斗V3.12.1实时实算')+'</span></div>');
rows.push('<div class="dm-row"><strong>✦ 机制效果</strong><div style="color:#fff2c2;">'+esc(hit.fx)+'</div></div>');
rows.push('<div class="dm-row"><strong>📍 获取 / 重塑途径</strong><div>'+esc(hit.src)+'</div></div>');
}else{
rows.push('<div class="dm-row"><span class="dm-tag">'+(isApt?'先天资质':'后天专长 / 特性')+'</span></div>');
rows.push('<div class="dm-row"><strong>✦ 说明</strong><div>已录入 /专长 栏位并参与叙事与战斗判定。</div></div>');
}
rows.push('<div class="dm-row" style="font-size:10px;color:#a6956c;">槽位规则：先天【资质】限 1 枚；后天【专长】常规上限 4 枚（【资质】凡骨上限 5 枚），脱战于安全城镇/庄园可随时调整槽位。</div>');
openDetailModal(hit?hit.n:s,rows.join(''));
}
var RACE_JOB_SYN=[
{re:/傀儡术士|纯血人族|人族·圣职者|^人族$/,t:'纯血人族（含圣裔/傀儡术士）',note:'全大陆最强职业可塑性，任意职业均可获得微幅全能专精协同。',j:{'战士':'物理伤害 +5%','游侠':'常驻暴击 +5%','刺客':'常驻闪避 +5%','法师':'法术伤害 +5%','咒术师':'控场命中 +6%','祭司':'治疗与护盾 +6%','龙骑士':'全伤害 +5%'}},
{re:/猫裔/,t:'猫裔亚人',note:'天生平衡感、爆发速度与隐蔽天赋出众。',j:{'刺客':'暴击 +6% · 物理伤害 +5%','游侠':'闪避 +6% · 远程物理 +5%'}},
{re:/犬裔/,t:'犬裔亚人',note:'耐力与肌肉爆发优异，擅长正面突进与追踪。',j:{'战士':'物理伤害 +7% · 减伤 +3%','游侠':'物理伤害 +6% · 闪避 +4%'}},
{re:/兔裔/,t:'垂耳兔裔',note:'听觉敏锐、直觉超群，擅长侦察闪避与急救支援。',j:{'游侠':'闪避 +7% · 暴击 +4%','祭司':'治疗净化 +8% · 闪避 +4%'}},
{re:/赤狐/,t:'赤狐裔',note:'天生亲和火元素与蜃景幻术，精神力极强。',j:{'法师':'法术/火伤 +8%','咒术师':'咒术伤害 +6% · 控场 +6%','游侠':'暴击 +5% · 闪避 +5%'}},
{re:/雪狐/,t:'雪狐裔',note:'天生亲和冰元素、严寒抗性与高纯魔力提纯。',j:{'法师':'法术/冰伤 +8%','祭司':'治疗与护盾 +8% · 施法耗蓝 -6%'}},
{re:/鹿裔/,t:'鹿裔亚人',note:'亲和林间微风与草木自然以太，步履轻盈。',j:{'游侠':'闪避 +6% · 远程物理 +6%','祭司':'治疗与护盾 +8%','法师':'法术伤害 +6% · 施法耗蓝 -6%'}},
{re:/战兽人|熊裔|狮裔|蛮牛/,t:'重装战兽人（熊/狮/蛮牛）',note:'天生神力与强悍体魄，重装前排冲锋王者。',j:{'战士':'物理伤害 +8% · 护盾韧性 +4%','龙骑士':'冲锋物理 +7%'}},
{re:/矮人/,t:'山岭矮人',note:'金属与火焰抗性极高，天生的重锤防线与锻造大师。',j:{'战士':'物理伤害 +8% · 减伤 +3%'}},
{re:/人马/,t:'人马族（苍风圣原风裔）',note:'高速奔袭、长矛冲锋、骑射与风泉祭司传承。',j:{'战士':'长矛物理 +8% · 暴击 +4%','游侠':'骑射远程 +7% · 闪避 +6%','祭司':'风泉治疗护盾 +7%'}},
{re:/暗精灵/,t:'暗精灵（暗月地渊氏族）',note:'暗夜视觉、剧毒抗性与星蚀暗影元素亲和。',j:{'刺客':'暴击 +6% · 物理/毒刃 +7%','咒术师':'咒术伤害 +8% · 控场 +6%','法师':'法术伤害 +7%','战士':'暴击 +5% · 闪避 +5%'}},
{re:/精灵/,t:'森精灵',note:'自然魔力高度亲和，神射手与高阶法牧天资顶尖。',j:{'游侠':'暴击 +6% · 远程物理 +7%','法师':'法术伤害 +7% · 施法耗蓝 -8%','祭司':'治疗与护盾 +8%'}},
{re:/人鱼/,t:'人鱼族',note:'水元素与潮汐以太宠儿，精通海妖之歌与水系神术。',j:{'法师':'法术/水伤 +8% · 施法耗蓝 -6%','祭司':'治疗与护盾 +8% · 施法耗蓝 -6%','咒术师':'海妖控场 +8%'}},
{re:/星穹星裔|星裔|星民/,t:'星穹星裔（浮空岛守星遗民）',note:'四百年隐居三千米高空的纯女性琉璃晶翼族，亲和星辰与反重力以太（落地高重力易腿软反差）。',j:{'法师':'星辰法伤 +8% · 施法耗蓝 -6%','游侠':'空战远伤 +7% · 闪避 +5%','祭司':'星辉疗盾 +8%'}},
{re:/浮绒云羊|云羊/,t:'浮绒云羊族（浮空岛软萌云牧女仆）',note:'星母麾下的云端毛绒牧民与温柔女仆，体轻如絮、擅长治愈守护与云茶舒芙蕾。',j:{'祭司':'治愈与护盾 +9%','游侠':'闪避 +7% · 远程 +5%','法师':'施法耗蓝 -6% · 护盾 +6%'}},
{re:/龙之子|半龙人/,t:'龙之子 / 圣·龙之子（双版本独立专精 · 人龙双爵位）',note:'稀世双源半龙新种（现有 NPC 皆由完璧女真龙无垢凝卵独自孕育；亦支持后期与真龙伴侣人形交合诞育）：全兵器免跨职、随级进化五阶贴肤龙鳞甲叠穿人甲、实体半龙翼低空掠行、三倍食量、人龙双爵位并发展示。',j:{'龙之子':'原初七脉：炽焰红(全伤+8%·火抗30%) / 霜雪白(闪疗盾+8%·冰抗30%) / 暗雷黑(穿+8%暴+6%·雷抗30%) / 辉金霜焰(全伤闪疗盾+5%) / 雷炎熔穹(伤穿+5%暴+4%) / 极夜冰雷(闪穿+5%暴+4%) / 深渊魔龙(伤穿+6%吸5%)','圣·龙之子':'独立圣光/破魔七脉（叠加圣血破魔+35%）：圣焰神辉(破魔+10%·圣伤+5%·火抗35%) / 圣洁霜辉(疗盾+10%·破魔+6%·冰抗35%) / 圣裁天雷(穿+8%暴+6%破魔+6%·雷抗35%) / 晨曦圣辉(破魔+8%疗盾+6%闪+5%) / 圣裁熔雷(破魔+8%穿+6%暴+4%) / 圣星永冻(破魔+8%闪穿+5%) / 圣渊双裁(破魔+8%穿+6%吸5%)'}},
{re:/羽翼|哈比/,t:'羽翼族（哈比）',note:'制空权极强的高速空战突袭与疾风弓法血脉。',j:{'游侠':'远程物理 +7% · 闪避 +6%','刺客':'闪避 +7% · 暴击 +5%','法师':'风系法伤 +6% · 闪避 +5%'}},
{re:/极夜冰雷|冰雷双脉/,t:'极夜冰雷双血脉龙（白×黑 · 25×Lv²）',note:'白龙与黑龙稀世双血脉！冰/雷双抗 40%，吐息触发【超导碎甲-30%护甲】与高频冻僵；成长门槛 25×Lv²。',j:{'亚龙血脉':'冰/雷双抗40% · 冰雷伤+9% · 超导碎甲','法师':'冰/雷法伤 +9% · 冻僵增效','咒术师':'咒伤 +9% · 控场 +8%','刺客':'暴击 +7% · 闪避 +6%'}},
{re:/雷炎熔穹|雷炎双脉/,t:'雷炎熔穹双血脉龙（红×黑 · 25×Lv²）',note:'红龙与黑龙稀世双血脉！火/雷双抗 40%，龙息与重爪触发【超载爆炸+25%穿甲破招】；成长门槛 25×Lv²。',j:{'亚龙血脉':'火/雷双抗40% · 火雷伤+9% · 超载破招','战士':'物火雷 +9% · 穿甲 +6%','法师':'火雷法伤 +9%','咒术师':'咒伤 +8% · 穿甲 +6%'}},
{re:/辉金霜焰|霜烬|红白/,t:'辉金霜焰双血脉龙（红×白 · 25×Lv²）',note:'红龙与白龙稀世双血脉！火/冰双抗 40%，吐息自触发【融化爆发+15%】且亲和晨曦治愈；成长门槛 25×Lv²。',j:{'亚龙血脉':'火/冰双抗40% · 霜焰伤+9% · 融化增爆','战士':'物火 +9%','法师':'冰火法伤 +9% · 融化增爆','祭司':'疗盾 +9% · 省蓝 -6%'}},
{re:/堕落魔龙/,t:'深渊堕落魔龙（灾厄脉 · 30×Lv²）',note:'深渊灾厄真龙，暗火双抗 35%，吸血与重力压迫冠绝北境；成长门槛 30×Lv²。',j:{'战士':'物理/暗火 +9% · 穿甲 +6%','法师':'暗火法伤 +9%','咒术师':'咒术伤害 +9%'}},
{re:/亚龙|飞龙|地行龙/,t:'劣血亚龙（五阶爪鳞进化 · 无人类六职）',note:'会开口说话的巨兽龙裔，禁人类六职与人械人甲，自带五阶龙爪/龙鳞自动进化与血脉技能树（Lv.30+完成试炼可觉醒为纯血真龙并补选六职）。',j:{'亚龙血脉':'本源爪息 +8% · 龙鳞减伤 +3% · 控场/穿甲 +6%'}},
{re:/红龙/,t:'炽焰红龙裔（真龙双形态）',note:'驾驭烈焰与太阳魔力；人形用人类装备/六职，龙化切龙鳞龙爪与红龙技能组（附🔥燃烧）。',j:{'战士':'物理/火伤 +8%','法师':'法术/火伤 +8%','龙骑士':'全伤害 +7%'}},
{re:/白龙|银龙/,t:'霜雪白龙裔 / 星穹银龙（真龙双形态）',note:'专精极寒冰晶、守护结界与治愈霜华；龙化切龙鳞龙爪与冰霜技能组（附❄️寒霜/🧊冻僵）。',j:{'法师':'法术/冰伤 +8%','祭司':'治疗效果 +8% · 护盾 +5%'}},
{re:/黑龙/,t:'暗雷黑龙裔（真龙双形态）',note:'驾驭暗雷、重力与崩坏魔力；龙化切龙鳞龙爪与暗雷技能组（破招高破甲）。',j:{'战士':'物理伤害 +8% · 穿甲 +5%','法师':'法术/雷伤 +8%','咒术师':'咒术伤害 +7% · 穿甲 +5%'}},
{re:/上位魔裔|永夜魔王/,t:'上位魔裔 / 永夜魔王',note:'天生庞大魔力上限，精通毁灭黑法与魔焰重剑。',j:{'法师':'法术伤害 +8% · 施法耗蓝 -6%','咒术师':'咒术伤害 +8%','战士':'魔剑物理 +7%'}},
{re:/魅魔/,t:'魅魔族',note:'精通精神暗示、幻术迷雾与暗夜突袭。',j:{'咒术师':'咒术伤害 +7% · 控场 +8%','刺客':'闪避 +6% · 暴击 +6%'}},
{re:/血族|吸血鬼|血奴/,t:'绯红血族',note:'暗夜加速、猩红血术与血刃剑舞天骄。',j:{'刺客':'暴击 +6% · 物理伤害 +7%','咒术师':'咒术伤害 +8% · 施法耗蓝 -6%','战士':'物理伤害 +6% · 闪避 +5%'}},
{re:/魔狼/,t:'魔狼族',note:'天生暗影斗气狂战士与荒野狩猎好手。',j:{'战士':'物理伤害 +8% · 暴击 +4%','游侠':'物理伤害 +6% · 闪避 +5%'}},
{re:/哥布林/,t:'哥布林',note:'擅长洞窟密林潜行伏击与萨满浊咒。',j:{'刺客':'暴击 +6% · 闪避 +5%','游侠':'远程物理 +6% · 闪避 +5%','咒术师':'咒术伤害 +5%'}},
{re:/史莱姆/,t:'史莱姆族',note:'高以太适应性与柔韧凝胶护体。',j:{'法师':'法术伤害 +7% · 施法耗蓝 -6%','战士':'减伤 +4% · 护盾 +6%'}},
{re:/不死|骸骨|巫妖|冥裔/,t:'不死冥裔（骸骨/巫妖）',note:'魂火命匣加持，精通死灵天灾与负能量咒法。',j:{'咒术师':'咒术伤害 +8% · 施法耗蓝 -6%','法师':'法术伤害 +8%','战士':'物理伤害 +6% · 减伤 +3%'}},
{re:/蛇尾|拉弥亚/,t:'蛇尾裔（拉弥亚）',note:'热感应、神经剧毒与惊人绞杀力。',j:{'咒术师':'咒术伤害 +7% · 控场 +7%','战士':'物理伤害 +7% · 暴击 +4%'}},
{re:/蛛网|阿剌克涅/,t:'蛛网裔（阿剌克涅）',note:'魔力蛛丝陷阱与剧毒咒杀大师。',j:{'刺客':'暴击 +6% · 闪避 +6%','咒术师':'咒术伤害 +7% · 控场 +7%'}},
{re:/豺狼人/,t:'豺狼人',note:'嗜血狂暴与荒原嗅血围猎。',j:{'战士':'物理伤害 +7% · 暴击 +5%','游侠':'远程物理 +6% · 闪避 +4%'}},
{re:/食人魔/,t:'食人魔',note:'压倒性的纯粹肉体怪力与破盾重击。',j:{'战士':'物理伤害 +9% · 穿甲 +5%'}},
{re:/狗头人/,t:'狗头人',note:'陷阱毒箭与地洞游击好手。',j:{'游侠':'远程物理 +6% · 暴击 +5%','刺客':'闪避 +6%'}},
{re:/食尸鬼/,t:'食尸鬼族',note:'凝血骨刃高速突袭与尸毒侵蚀。',j:{'刺客':'暴击 +7% · 物理伤害 +6%','咒术师':'咒术伤害 +7%'}},
{re:/怨灵|幽魂/,t:'怨灵与幽魂',note:'灵体虚化闪避与穿透护甲的灵魂咒法。',j:{'咒术师':'咒术伤害 +8% · 闪避 +6%','法师':'法术伤害 +7% · 闪避 +5%'}},
{re:/梦魇/,t:'梦魇（噬梦魔灵）',note:'潜行入梦与强效精神控制领域。',j:{'咒术师':'咒术伤害 +8% · 控场 +8%','刺客':'闪避 +7% · 暴击 +5%'}},
{re:/花灵/,t:'森妖花灵',note:'翡翠生命花露滋养与自然幻雾。',j:{'祭司':'治疗与护盾 +9% · 施法耗蓝 -6%','法师':'法术伤害 +7% · 施法耗蓝 -6%','咒术师':'控场命中 +7%'}},
{re:/人偶/,t:'觉醒魔导人偶',note:'精密魔导炉心驱动，施法节流且护盾稳固。',j:{'法师':'法术伤害 +7% · 施法耗蓝 -8%','战士':'护盾 +7% · 减伤 +4%'}},
{re:/火灵/,t:'熔岩火灵',note:'纯粹火元素本源生命，免火且烈焰爆发极强。',j:{'法师':'法术/火伤 +9%','咒术师':'咒术伤害 +7%'}},
{re:/冰元素/,t:'极地冰元素',note:'极寒本源元素生命，免冰且冰盾结界出众。',j:{'法师':'法术/冰伤 +9% · 施法耗蓝 -6%','祭司':'冰霜护盾与治疗 +8%'}},
{re:/海怪|巨章|利维坦|克拉肯/,t:'深海海怪',note:'东海深渊巨兽躯体，厚甲水魔法压制力惊人。',j:{'战士':'物理伤害 +8% · 减伤 +4%','法师':'法术/水伤 +8%'}},
{re:/魔兽|狮鹫|奇美拉|九头蛇/,t:'荒野 / 幻想魔兽',note:'原生野性猎杀血脉，扑袭爆发力出众。',j:{'战士':'物理伤害 +8% · 暴击 +4%','游侠':'扑袭远伤 +6% · 闪避 +5%'}},
{re:/机械天使/,t:'机械天使[伪附身 · 圣枢机巧天穹]',note:'纯灵构秩序天使，与一生唯一宿主共生（不夺神志）：战内临时HP/MP上限+15% · 全伤+15% · 减伤+8% · 受疗+20% · 克暗/恶魔+20%，Lv.10+可凝天使实体分身。',j:{'战士':'圣银秩序协同 +15%','游侠':'圣银秩序协同 +15%','刺客':'圣银秩序协同 +15%','法师':'圣银秩序协同 +15%','咒术师':'圣银秩序协同 +15%','祭司':'圣银秩序协同 +15% · 受疗+20%','龙骑士':'圣银秩序协同 +15%'}},
{re:/灵体恶魔/,t:'灵体恶魔[伪附身 · 深渊灵契魔庭]',note:'深渊纯灵体恶魔，与一生唯一宿主共生（不夺神志）：全伤+30% · 暴击+12% · 穿甲+15% · 全攻击吸血10%（⚠️受圣技/神术/光/银/机械天使伤害+30%，受圣疗-20%），Lv.10+可凝恶魔实体分身。',j:{'战士':'深渊魔契爆发 +30%','游侠':'深渊魔契爆发 +30%','刺客':'深渊魔契爆发 +30%','法师':'深渊魔契爆发 +30%','咒术师':'深渊魔契爆发 +30%','祭司':'深渊魔契爆发 +30%','龙骑士':'深渊魔契爆发 +30%'}}
];
function showRaceDetail(raceRaw,curJobRaw){
var rc=String(raceRaw||'纯血人族').trim();
var rcClean=rc.replace(/[（(]原[：:][^）)]*[）)]/g,'').trim();
var jbRaw=String(curJobRaw||'未认证').trim();
var jbNoBr=jbRaw.replace(/[（(][^）)]*[）)]/g,'').trim();var baseJb=(jbNoBr==='圣·龙之子')?'圣·龙之子':jbNoBr.replace(/^圣·/,'');
if(/亚龙|飞龙|地行龙/.test(rcClean)&&(!baseJb||baseJb==='未认证'||baseJb==='魔兽'||baseJb==='野兽'))baseJb='亚龙血脉';
var hit=null;
for(var i=0;i<RACE_JOB_SYN.length;i++){if(RACE_JOB_SYN[i].re.test(rcClean)){hit=RACE_JOB_SYN[i];break;}}
var isUnauth=(!baseJb||baseJb==='未认证'||baseJb==='无');
var rows=[];
rows.push('<div class="dm-row"><span class="dm-tag">当前种族：'+esc(rc)+'</span><span class="dm-tag">当前职业：'+esc(jbRaw||'未认证')+'</span></div>');
if(!hit){
rows.push('<div class="dm-row"><strong>🧬 种族职业协同</strong><div>当前为自定义/特殊种族，可自由认证六大职业与龙骑士体系。</div></div>');
}else{
rows.push('<div class="dm-row"><strong>🧬 血脉特质</strong><div>'+esc(hit.note)+'</div></div>');
var ks=Object.keys(hit.j);
var matched=(!isUnauth&&!!hit.j[baseJb]);
var listHtml=ks.map(function(k){
var active=(!isUnauth&&baseJb===k);
return '<div class="dm-syn-row'+(active?'':' dim')+'"><div><b>'+esc(k)+'</b>：'+esc(hit.j[k])+'</div><span style="white-space:nowrap;font-size:9.5px;">'+(active?'✅ 已激活':'○ 未激活')+'</span></div>';
}).join('');
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.12.1实算）</strong>'
+'<div style="font-size:10px;color:'+(matched?'#9be0a8':'#d9b56c')+';margin:2px 0 4px;">'+(isUnauth?'当前尚未认证职业（以下专精暂灰显，认证对应职业后立即激活！）':(matched?('✅ 当前【'+esc(jbRaw)+'】已契合本族专精，加成生效中！'):('当前【'+esc(jbRaw)+'】非本族专精职业（无负面惩罚，专精项暂未激活）')))+'</div>'
+listHtml+'</div>');
}
rows.push('<div class="dm-row" style="font-size:10px;color:#a6956c;">提示：认证【圣·XX】圣职同样继承基础职业的种族专精加成；点击状态栏「专长」可查全部资质与专长获取途径。</div>');
openDetailModal('🧬 种族详情 · '+(hit?hit.t:rc),rows.join(''));
}
function showFeatGuide(){
var apts=APT_FEAT_INFO.filter(function(x){return x.k==='先天资质';});
var grps=['盾体与武斗专长','暴击与连击专长','奥术与元素专长','幸运与奇策专长'];
var rows=[];
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.12.1 实时实算。</div></div>');
rows.push('<div class="dm-row"><strong>🌟 六大先天资质与重塑奇遇</strong>'+apts.map(function(a){
return '<div class="dm-ench-li"><b style="color:#ffe699;">'+esc(a.n)+'</b><div>'+esc(a.fx)+'</div><div style="color:#a6956c;font-size:9.5px;">📍 '+esc(a.src)+'</div></div>';
}).join('')+'</div>');
grps.forEach(function(gn){
var arr=APT_FEAT_INFO.filter(function(x){return x.k===gn;});
rows.push('<div class="dm-row"><strong>⚔️ '+esc(gn)+'（'+arr.length+'项）</strong>'+arr.map(function(f){
return '<div class="dm-ench-li"><b style="color:#a8ebd8;">'+esc(f.n)+'</b><div>'+esc(f.fx)+'</div><div style="color:#a6956c;font-size:9.5px;">📍 '+esc(f.src)+'</div></div>';
}).join('')+'</div>');
});
openDetailModal('✦ 资质与战斗专长 · 获取图鉴',rows.join(''));
}
function showComboDetail(title){
var t=String(title||'').trim(),fx=CRAFT_COMBO_FX[t]||'双门工艺齐达二阶·匠师解锁的流金联合隐藏徽章，常佩左胸且全大陆礼敬有加。';
var rows=[
'<div class="dm-row"><span class="dm-tag">双副职隐藏进阶</span><span class="dm-tag">常佩左胸·不占行囊</span></div>',
'<div class="dm-row"><strong>✦ 联合徽章协同特权</strong><div style="color:#ffe699;">'+esc(fx)+'</div></div>',
'<div class="dm-row" style="font-size:10px;color:#bfb086;">解锁条件：任意两门 /副职 同时晋升至【二阶·匠师】及以上即可自动点亮；全大陆城镇卫兵、各大商行与王庭贵族皆一眼识得，免押金并享国宝级宗匠礼遇。</div>'
];
openDetailModal(t,rows.join(''));
}
function showTraitDetail(tk,ctx){
var s=String(ctx||''),isH=/圣·/.test(s),lv=(s.match(/Lv\.\s*(\d+)/i)||[0,1])[1]|0;
var skT=lv>=50?['五阶·太古逆鳞神铠','72%']:lv>=30?['四阶·古鳞龙皇铠','60%']:lv>=15?['三阶·魔鳞全覆铠','46%']:lv>=5?['二阶·坚鳞龙战甲','32%']:['一阶·幼鳞皮肤甲','18%'];
var blDesc=/辉金霜焰/.test(s)?'辉金霜焰（白×红 · 异瞳）：全伤+5% · 闪避+5% · 受疗/护盾+5% · 自触发霜焰融化 · 火/冰双抗22%'
:/雷炎熔穹/.test(s)?'雷炎熔穹（红×黑 · 异瞳）：全伤+5% · 穿甲+5% · 暴击+4% · 超载破招 · 火/雷双抗22%'
:/极夜冰雷/.test(s)?'极夜冰雷（白×黑 · 异瞳）：闪避+5% · 穿甲+5% · 暴击+4% · 超导碎甲与高冻僵 · 冰/雷双抗22%'
:/深渊魔龙/.test(s)?'深渊魔龙脉'+(isH?'（「圣渊悖论」左纯白圣金·右深渊血黑异瞳）':'（深红黑曜瞳）')+'：全伤+6% · 穿甲+6% · 攻击吸血+5% · 暗/火双抗25%'
:/炽焰红/.test(s)?'炽焰红龙脉（熔金赤瞳）：全伤+8% · 燃烧增效 · 火抗30%'
:/霜雪白/.test(s)?'霜雪白龙脉（澄澈冰蓝瞳）：闪避+8% · 受疗/护盾+8% · 冰抗30%'
:/暗雷黑/.test(s)?'暗雷黑龙脉（暗紫金竖瞳）：穿甲+8% · 暴击+6% · 雷抗30%':'双源半龙血脉（按血脉前缀实算元素加成与抗性）';
var map={
dk_eye:['👁️ 龙瞳洞悉（'+(isH?'圣·龙骑士':'龙骑士')+'常驻词条）',['<div class="dm-row"><strong>🌙 暗视与洞察</strong><div>天生具备龙类微光热感夜视，黑暗森林、地下暗渠与浓雾盲区大幅降低被突袭风险；探索中更容易识破低阶潜行与魔力陷阱。</div></div>','<div class="dm-row"><strong>⚔️ 实战联动</strong><div>与契约巨龙/亚龙建立精神共鸣，高空俯瞰视野与反偷袭警戒显著增强。</div></div>']],
dk_wing:['🪽 龙血光翼（'+(isH?'圣·龙骑士':'龙骑士')+'常驻词条）',['<div class="dm-row"><strong>✨ 虚幻光翼瞬跃</strong><div>离龙探索时可于背后凝出短瞬'+(isH?'白金圣焰荆棘':'龙炎/风雷')+'光翼：支持短距跃崖越墙、跨河腾挪与高空坠落绝对免伤。</div></div>','<div class="dm-row"><strong>⚠️ 升限约束</strong><div>虚幻光翼不可长途跨洲飞行，高空远征仍须搭乘契约亚龙或伴侣真龙托翼。</div></div>']],
dk_form:['🐉 龙血局部显化（战斗 V3.12.1 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.12.1 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.12.1 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
};
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V6.7.0 / 战斗 V3.12.2）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V6.7.0 / 战斗 V3.12.2）',[
'<div class="dm-row"><strong>🔥 爆发共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名灵体恶魔</b>：全伤 <b>+30%/45%/52.5%/57%</b>｜暴击 <b>+12%/18%/21%/22.8%</b>｜穿甲 <b>+15%/22.5%/26.2%/28.5%</b>｜吸血 <b>10%/15%/17.5%/19%</b>；<br>• <b>负面代价绝不递减</b>：受【圣技/神术/光/银/机械天使】痛击 <b>+30%/50%/70%/90%</b>，受圣疗 <b>-20%/35%/50%/65%</b>（与天使混居时痛击 -15% 且双系常驻 ×0.80）。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【恶魔合体技】（+70%/115%/165% 伤＋暴击/穿甲/吸血｜自损 8%/12%/18% HP 且 80/100 档下回合易伤；每灵体每战限 1 次，多灵体 1T 冷却）。</div></div>'
]];
map.rep_rumor=['🍺 四维声望风评与酒馆流言系统',[
'<div class="dm-row"><strong>📊 当前四维声望</strong><div>'+esc(ctx||'未知')+'</div></div>',
'<div class="dm-row"><strong>🌟 正面风评（+40 佳话传扬 / +70 传奇颂歌）</strong><div>在断矛酒馆、银铃旅店、金麦穗酒馆、断锚酒馆、桥头旅店与暗影酒廊落座时，会自然听见酒客赞誉或吟游诗人歌颂事迹，并享免酒钱、情报折扣与委托优先等礼遇。</div></div>',
'<div class="dm-row"><strong>🗣️ 负面风评（-40 恶名流言 / -70 妖魔化造谣）</strong><div>坊间窃语诋毁甚至夸大编造黑料，正派店家冷眼抬价并可能暗中报信给审问庭/赏金猎人；但在【锈钥匙】黑市与法外三港反因凶名震慑混混或获邪教暗探拉拢。</div></div>'
]];
var _gDesc={
F:'Lv.1+ 职业认证免费领取｜合法持械、全陆免 2 银入城税、接 F–E 级委托、战利品 100% 收购。',
E:'Lv.3+ & 3次委托｜解锁 D 级精英讨伐与工艺委托，城镇旅店酒馆享口头便利。',
D:'Lv.6+ & 8次委托(含D)｜解锁 C 级巢穴与护镖、协会基础补给 95 折、免费启用【协会跨城寄存柜】。',
C:'Lv.12+ & 15次委托(含C)｜解锁 B 级首领与强盗团通缉、战利品收购 +5%、可进圣都总署二楼档案室、卫兵见牌行礼。',
B:'Lv.18+ & 首领讨伐｜解锁 A 级战略遗迹单、收购 +10%/补给 9 折、享贵族级圣都中城通行豁免与亚人担保权。',
A:'Lv.28+ & 罗莎琳德亲核｜解锁 S 级灾厄密单、收购 +15%/补给 85 折、免费魔导传讯镜并可调分会临时精锐小队协防。',
S:'Lv.42+ & 传奇伟业｜收购 +20%、全陆协会旅店免费食宿与海船免票、可直面女皇/圣母/魔王/皇女递帖议政。'
};
if(tk&&tk.indexOf('guild_')===0){var _rk=tk.slice(6);openDetailModal('⚔️ 冒险者协会等级 · '+esc(ctx||_rk+'级'),'<div class="dm-row"><strong>🏅 当前阶位特权</strong><div>'+(_gDesc[_rk]||'全大陆冒险者协会官方认证阶位。')+'</div></div><div class="dm-row"><strong>📈 七阶体系</strong><div>F·黑铁牌 ➔ E·青铜牌 ➔ D·精钢牌 ➔ C·白银牌 ➔ B·黄金徽章 ➔ A·秘银徽章 ➔ S·星辉传说徽章。</div></div>');return;}
var d=map[tk];if(d)openDetailModal(d[0],d[1].join(''));
}
function showCraftDetail(raw,allVcRaw){
var s=_eldT2S(String(raw||'')).trim();
var defs=[['forge',/锻造|铁匠/],['alchemy',/炼金|药剂/],['enchant',/附魔|铭文/],['tech',/技师|魔导匠|魔导大师|魔导宗师/],['tailor',/裁缝|制革/],['cook',/料理|厨/]];
var ck='';
for(var i=0;i<defs.length;i++){if(defs[i][1].test(s)){ck=defs[i][0];break;}}
var meta=CRAFT_META[ck]||{n:s.replace(/[（(][^）)]*[）)]/g,'').trim(),em:'工艺胸徽',hum:'对应六大工艺圣地城邦公会',dark:'永夜魔境对应暗夜宗师工坊',prim:'龙域/苍风/翡翠林海对应原初宗师处'};
var rank=s.indexOf('宗师')!==-1?4:s.indexOf('大师')!==-1?3:s.indexOf('匠师')!==-1?2:s.indexOf('见习')!==-1?1:0;
var isAdvC=(ck==='alchemy'||ck==='enchant'||ck==='tech');
var t1Fee=ck==='enchant'?'8 金币':ck==='alchemy'?'6 金币':ck==='tech'?'5 金币':ck==='forge'?'2金50银':ck==='tailor'?'2 金币':'1金50银';
var t1Req=ck==='enchant'?'Lv.5+（已认证主职）· 魔力上限≥120（或法/咒/祭/圣职）· 会【魔力感知】':ck==='alchemy'?'Lv.5+（已认证主职）· 魔力上限≥80 · 自购【琉璃蒸馏器组(3金)】':ck==='tech'?'Lv.5+（已认证主职）· 过齿轮回路笔试 · 自购【精密发条工具箱(3金)】':'Lv.3+（已认证主职）· 自备材料实操盲考';
var rInfo=[
{nm:'未入门（基础生活手艺）',badge:'无胸徽',cap:0,curPerk:'仅限制作【普通】级日常求生与简易维护，0 造物经验、不计熟练度。',nextNm:'一阶·见习（铜银胸徽）',needProf:t1Req,work:'自备原料完成圣地/总署实操盲考（取消路边廉价拿证）',fee:t1Fee+'（兼修第2门且首门未达二阶另 +50%）',where:isAdvC?'限对应工艺圣地城邦、圣都六艺总署或暗夜/原初轨宗师处':'对应工艺圣地城邦、圣都六艺总署、大城分会或指定老匠师'},
{nm:'一阶·见习',badge:'铜银胸徽',cap:5,curPerk:'可租用圣地高级设施(60银–1.5金/次，自家领地工坊免费)，稳定制作【精良/精铸】造物；工艺委托纯手工费 15–35 银。',nextNm:'二阶·匠师（秘银胸徽）',needProf:(isAdvC?'Lv.12+ 且':'Lv.10+ 且')+'熟练度攒满 (5/5)——仅做【精良/精铸】及以上计 +1',work:'留档 1 件亲手打造的【精良/精铸】代表作并通过考核',fee:isAdvC?'考核费 18 金币（高精秘法三艺）':'考核费 8 金币（民生三艺）',where:'对应工艺圣地城邦公会（或暗夜轨/原初轨宗师工坊），每月 1/15 日考核'},
{nm:'二阶·匠师',badge:'秘银胸徽',cap:10,curPerk:'解锁【稀有/魔导】配方与初级经验药水提纯；双副职齐达二阶激活【15 大流金联合徽章】！纯手工费 60银–1.5金。',nextNm:'三阶·大师（赤金胸徽）',needProf:(isAdvC?'Lv.22+ 且':'Lv.20+ 且')+'熟练度攒满 (10/10)——仅做【稀有/魔导】及以上计 +1',work:'留档 1 件【稀有/魔导】代表作并通过考核',fee:isAdvC?'考核费 60 金币（高精秘法三艺）':'考核费 35 金币（民生三艺）',where:'对应工艺圣地城邦公会（或暗夜轨/原初轨宗师工坊），每月 1/15 日考核'},
{nm:'三阶·大师',badge:'赤金胸徽',cap:15,curPerk:'解锁【珍稀/史诗】配方、双槽附魔与高阶秘药，工艺圣地享 9 折贵宾礼遇；纯手工费 3–10 金。',nextNm:'四阶·宗师（星辉紫金胸徽）',needProf:(isAdvC?'Lv.32+ 且':'Lv.30+ 且')+'熟练度攒满 (15/15)——仅做【珍稀/史诗】及以上计 +1',work:'留档 1 件【珍稀/史诗】传世代表作，经会长与宗师团联合评审',fee:isAdvC?'评审费 150 金币（高精秘法三艺）':'评审费 100 金币（民生三艺）',where:'对应工艺圣地城邦总署（或暗夜轨/原初轨顶级宗师评审）'},
{nm:'四阶·宗师（满阶）',badge:'星辉紫金胸徽',cap:15,curPerk:'与六大圣地城邦会长平起平坐，可触及【传说】造物或自创专属配方；纯手工费 18–50 金（商铺回收 65%–75%）。',nextNm:'',needProf:'',work:'',fee:'',where:''}
][rank];
var pm=s.match(/[（(]\s*(\d+)\s*\/\s*(\d+)\s*[）)]/);
var curP=pm?parseInt(pm[1],10):0,maxP=pm?parseInt(pm[2],10):rInfo.cap;
var pct=maxP>0?Math.min(100,Math.round(curP*100/maxP)):(rank===4?100:0);
var ready=(rank>=1&&rank<4&&maxP>0&&curP>=maxP);
var rows=[];
rows.push('<div class="dm-row"><span class="dm-tag">体系：'+esc(meta.n)+'</span><span class="dm-tag">当前：'+esc(rInfo.nm)+'</span><span class="dm-tag">徽章：'+esc(rInfo.badge)+'</span></div>');
if(rank>=1&&rank<4){
rows.push('<div class="dm-row"><strong>📊 熟练度进度：'+curP+' / '+maxP+(ready?' <span style="color:#9be0a8;">（已达标，可申请升阶考核！）</span>':'')+'</strong><div class="dm-pbar"><div class="dm-pfill" style="width:'+pct+'%;"></div></div><div style="font-size:10px;color:#bfb086;">当前权限：'+esc(rInfo.curPerk)+'</div></div>');
}else{
rows.push('<div class="dm-row"><strong>✦ 当前造诣权限</strong><div>'+esc(rInfo.curPerk)+'</div></div>');
}
if(rInfo.nextNm){
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">🎯 晋升下一阶要求 ➔ '+esc(rInfo.nextNm)+'</strong>'
+'<div style="margin-top:3px;">• <b>熟练度：</b>'+esc(rInfo.needProf)+'</div>'
+'<div>• <b>代表作：</b>'+esc(rInfo.work)+'</div>'
+'<div>• <b>考核费：</b><span style="color:#ffd57a;">'+esc(rInfo.fee)+'</span></div>'
+'<div>• <b>办理点：</b>'+esc(rInfo.where)+'</div></div>');
}else{
rows.push('<div class="dm-row" style="border-color:#d4af37;background:#1c1509;"><strong style="color:#ffe699;">👑 已登顶四阶·宗师（满阶）</strong><div>可凭工坊【📐 自创】尝试打造传说造物或研创专属配方；若兼修第二门副职达二阶，亦可享双副职联合徽章协同特权。</div></div>');
}
rows.push('<div class="dm-row"><strong>📍 三轨晋升圣地指引（纹章：'+esc(meta.em)+'）</strong>'
+'<div style="font-size:10px;margin-top:2px;">• <b>正轨（人族/中立）：</b>'+esc(meta.hum)+'</div>'
+'<div style="font-size:10px;">• <b>暗夜轨（血族/魔境/通缉）：</b>'+esc(meta.dark)+'</div>'
+'<div style="font-size:10px;">• <b>原初轨（龙域/人马/林海/魔物）：</b>'+esc(meta.prim)+'</div></div>');
var allParts=String(allVcRaw||'').split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);
var cks=[];
allParts.forEach(function(p){for(var j=0;j<defs.length;j++){if(defs[j][1].test(p)&&cks.indexOf(defs[j][0])===-1)cks.push(defs[j][0]);}});
if(cks.length>=2){
var activeCombo=detectCraftCombo(allVcRaw);
var pair=[cks[0],cks[1]].sort().join('|'),cn=activeCombo||CRAFT_COMBO_MAP[pair]||'';
if(cn){
rows.push('<div class="dm-row" style="border-color:'+(activeCombo?'#d4af37':'#4a3d26')+';"><strong>✨ 双副职联合隐藏徽章：'+esc(cn)+'</strong>'
+'<div style="font-size:10px;color:'+(activeCombo?'#9be0a8':'#d9b56c')+';">'+(activeCombo?'✅ 已激活！':'⏳ 待激活（两门副职同时晋升至二阶·匠师即自动点亮）：')+esc(CRAFT_COMBO_FX[cn]||'')+'</div></div>');
}
}
openDetailModal(s,rows.join(''));
}
function showItemDetail(raw,lvCtx,forceCat){
var s=_eldT2S(String(raw||'')).trim(),qtyM=s.match(/\s*[×xX*]\s*(\d+)$/),qty=qtyM?qtyM[1]:'';
var body=s.replace(/\s*[×xX*]\s*\d+$/,'').trim();
var pAll=[],pRe=/[（(]([^）)]+)[）)]/g,pmx;while((pmx=pRe.exec(body))!==null)pAll.push(pmx[1]);var parenTxt=pAll.join('·'),cleanNm=body.replace(/[（(][^）)]*[）)]/g,'').trim();
var tierM=cleanNm.match(/^【([^】]+)】/),tierRaw=tierM?tierM[1]:'',tier=tierRaw.replace(/·传家$/,''),pure=cleanNm.replace(/^【[^】]+】/,'').trim();
var cat=(forceCat==='arm'||forceCat==='weap'||forceCat==='acc')?forceCat:classifyBagItem(body);
var catName={weap:'⚔️ 武器 / 钓竿',arm:'🛡️ 防具 / 马铠 / 马鞍',acc:'💍 饰品 / 宝石',cons:'🧪 消耗品 / 秘药 / 卷轴',mat:'🪨 素材 / 渔获',misc:'📜 凭证 / 特殊信物'}[cat]||'物品';
var srcTxt='',noteTags=[],gemsList=[];
if(parenTxt){
var inGem=false;
parenTxt.split(/[·｜|]/).map(function(x){return x.trim();}).filter(Boolean).forEach(function(tk){
if(/^来源[：:]/.test(tk)){inGem=false;srcTxt=tk.replace(/^来源[：:]/,'').trim();}
else if(/^镶[：:]/.test(tk)){inGem=true;tk.replace(/^镶[：:]/,'').split(/[、,，/+]/).forEach(function(g){g=g.trim();if(g)gemsList.push(g);});}
else if(inGem&&GEM_INFO[tk.replace(/^(?:高纯|极品|完美)/,'')]){gemsList.push(tk);}
else{inGem=false;if(!/^(?:耐久|破损|未穿戴|已卸下)/.test(tk))noteTags.push(tk);}
});
}
var rows=['<div class="dm-row"><div>'+(tier?'<span class="dm-tag">品阶：'+esc(tier)+'</span>':'')+'<span class="dm-tag">'+catName+'</span>'+(qty?'<span class="dm-tag">数量 ×'+esc(qty)+'</span>':'')+'</div></div>'];
var durInf=parseDur(body);
var isArmorSide=(cat==='arm');
if(cat==='weap'){
var isRod=/钓[竿杆]|鱼[竿杆]|渔[竿杆]|海王[竿杆]|碳木[竿杆]|导魔[竿杆]|发条[竿杆]|神[竿杆]|竹[竿杆]|木[竿杆]/.test(cleanNm)&&!/残图|图纸|线索|蓝图|传闻/.test(cleanNm);
if(isRod){
var rStat=tier==='圣遗'?'贵重鱼6.0%｜奇物2.0%｜0槽':tier==='史诗'?'贵重鱼4.8%｜奇物1.5%｜3附魔槽':tier==='魔导'?'贵重鱼3.5%｜奇物1.0%｜2附魔槽':tier==='精铸'?'贵重鱼2.2%｜奇物0.7%｜1附魔槽':'贵重鱼1.0%｜奇物0.4%｜0附魔槽';
rows.push('<div class="dm-row"><strong>🎣 垂钓属性</strong><div>'+rStat+'</div></div>');
}else{
var isDrgClaw=/^(?:幼爪|钢爪|魔爪|古爪|太古龙爪)$/.test(tier);
var wM=tier==='圣遗'?2.2:(tier==='准圣遗'||tier==='太古龙爪')?2.1:tier==='禁忌'?1.9:(tier==='史诗'||tier==='古爪')?1.8:(tier==='魔导'||tier==='魔爪')?1.5:(tier==='精铸'||tier==='钢爪')?1.25:(tier==='凡铁'||tier==='幼爪')?1.0:0.8;
var dSc=durInf.dur>=60?1:(durInf.dur>=30?0.85:(durInf.dur>=1?0.6:0));
var isCross=lvCtx?isCrossClassW(lvCtx,body):false;
var effM=durInf.unworn?0.8:(isCross?+(0.65*dSc).toFixed(2):+(wM*dSc).toFixed(2));
var wSlots=isDrgClaw?'原生龙爪·随阶自动进化·永不磨损':tier==='史诗'?'3 附魔槽':tier==='魔导'?'2 附魔槽':tier==='精铸'?'1 附魔槽':/圣遗/.test(tier)?'不可改写':'0 附魔槽';
rows.push('<div class="dm-row"><strong>⚔️ 战斗数值（'+wSlots+'）</strong><div>伤害倍率：<b style="color:#ffe082;">×'+effM+'</b>（基础 ×'+wM+'）｜当前耐久：<b>'+durInf.dur+'%</b>'+(durInf.unworn?'（未佩戴）':'')+'</div>'+(lvCtx?('<div style="margin-top:3px;color:'+(isCross?'#ff8a80':'#9be0a8')+';">'+(isCross?'⚠️ 跨职业武器：倍率强压 ×0.65 且禁用【武器】技与分支克制！':'✅ 契合当前职业准入')+'</div>'):'')+'</div>');
}
}else if(cat==='arm'){
if(/鞍/.test(cleanNm)){
var sdInfo=tier==='史诗'||/王鞍/.test(cleanNm)?'免伤+20% · 闪避+16% · 合击+30% · 合击回10%MP':/誓约织锦/.test(cleanNm)?'免伤+18% · 闪避+14% · 人马合击+25%':tier==='魔导'?'免伤+15% · 闪避+12% · 合击+20% · 赶路-20%':tier==='精铸'?'免伤+10% · 闪避+8% · 合击+10%':'免伤+5% · 闪避+5%（解锁骑乘）';
rows.push('<div class="dm-row"><strong>🪑 独立马鞍加成</strong><div>'+sdInfo+'</div></div>');
}else{
var isDrgScale=/^(?:幼鳞|坚鳞|魔鳞|古鳞|太古龙鳞)$/.test(tier);
var aM=(tier==='圣遗'||tier==='太古龙鳞')?82:tier==='准圣遗'?79:(tier==='史诗'||tier==='禁忌'||tier==='古鳞')?75:(tier==='魔导'||tier==='魔鳞')?60:(tier==='精铸'||tier==='坚鳞')?45:(tier==='凡铁'||tier==='幼鳞')?25:0;
var dSc2=durInf.dur>=60?1:(durInf.dur>=30?0.85:(durInf.dur>=1?0.6:0));
var isHv=/重甲|重战甲|板甲|全身铠|重铠|重鳞|重胸甲/.test(cleanNm);
var aSlots=isDrgScale?'原生龙鳞·随阶自动进化·永不磨损':tier==='史诗'?'3 附魔槽':tier==='魔导'?'2 附魔槽':tier==='精铸'?'1 附魔槽':/圣遗/.test(tier)?'不可改写':'0 附魔槽';
rows.push('<div class="dm-row"><strong>🛡️ 防护数值（'+aSlots+'）</strong><div>物理/法术减伤：<b style="color:#9ad6ff;">'+Math.round(aM*dSc2)+'%</b>（基础 '+aM+'%）｜当前耐久：<b>'+durInf.dur+'%</b>'+(durInf.unworn?'（未穿戴）':'')+'</div>'+(/马铠|马衣/.test(cleanNm)?'<div style="color:#ffe082;margin-top:2px;">🐎 人马主角装入【马铠】槽可与上身胸甲双槽叠加（胸甲×0.65+马铠×0.55，封顶82%）。</div>':'')+(isHv?'<div style="color:#ffb74d;margin-top:2px;">⚠️ 重甲特性：潜行偷袭检定 -25%，无法战中 1 回合瞬穿。</div>':'')+'</div>');
}
}else if(cat==='acc'){
var gemPureKey=pure.replace(/^(?:高纯|极品|完美)/,'');
if(GEM_INFO[gemPureKey]){
rows.push('<div class="dm-row"><strong>💎 宝石镶嵌效果</strong><div>'+GEM_INFO[gemPureKey]+'</div><div style="color:#a6956c;font-size:10px;margin-top:3px;">可于交互工坊【✨ 附魔】或城镇珠宝匠处免费镶嵌至【精铸/魔导/史诗】金属饰品槽。</div></div>');
}else{
var limG=/脚链|脚环/.test(cleanNm)?0:(tier==='史诗'?3:tier==='魔导'?2:(tier==='精铸'||tier==='禁忌')?1:0);
var accFx=[];
if(/赤铜战戒|战戒/.test(cleanNm))accFx.push('物理攻击 +6%');
if(/粗铜护戒/.test(cleanNm))accFx.push('生命上限微幅稳固 +3%');
if(/银叶护符|圣泉/.test(cleanNm))accFx.push('受疗效果 +10%');
if(/苍风银铃脚链/.test(cleanNm))accFx.push('闪避 +8% · 赶路耗时 -15%（人马族极爱）');
else if(/影步脚链/.test(cleanNm))accFx.push('闪避 +6%');
else if(/风铃脚链|脚链/.test(cleanNm))accFx.push('闪避 +3%');
if(/猎血/.test(cleanNm))accFx.push('对血族与暗夜系伤害 +8%');
if(/白百合银链|白百合纹章胸针/.test(cleanNm))accFx.push('护盾厚度 +8%');
if(/浅金怀表胸针/.test(cleanNm))accFx.push('回蓝效率 +4% · 受疗效果 +6%');
if(/青铜律法徽戒/.test(cleanNm))accFx.push('物理攻击 +3% · 控场命中 +4%');
if(/黄铜算盘吊坠/.test(cleanNm))accFx.push('战后搜刮金币 +8%');
if(/血月红玉/.test(cleanNm))accFx.push('吸血转化 +8%');
if(/星轨魔导耳/.test(cleanNm))accFx.push('魔法/咒术/神术耗蓝 -10%');
if(/白木祈祷/.test(cleanNm))accFx.push('回蓝效率 +5%');
if(/霜狼牙/.test(cleanNm))accFx.push('暴击率 +8%');
if(/星辉秘银戒/.test(cleanNm))accFx.push('全伤害 +6%');
if(/星液琉璃/.test(cleanNm))accFx.push('每回合自动回蓝 +4% · 闪避 +5%（界隙天坠湖特产）');
if(/星轨引坠/.test(cleanNm))accFx.push('闪避 +5% · 每回合自动回蓝 +4%（浮空岛星裔定情信物）');
if(/云绒风铃/.test(cleanNm))accFx.push('受疗效果 +8% · 闪避 +4%（浮空岛云羊特产）');
if(/龙心/.test(cleanNm))accFx.push('全伤害 +12% · 龙威震慑');
if(/深海星泪/.test(cleanNm))accFx.push('水下呼吸 · 护盾厚度 +15%');
if(/白荆棘圣誓/.test(cleanNm))accFx.push('对魔族/不死伤害 +15% · 抗常规魅惑');
if(/暗月黑曜/.test(cleanNm))accFx.push('破甲穿防 +12% · 暴击 +6%');
if(/翡翠星叶/.test(cleanNm))accFx.push('法术与自然系 +12% · 受疗 +10%');
if(/狮心圣辉|星穹母仪/.test(cleanNm))accFx.push('全伤害 +12% · 护盾厚度 +12%');
if(/太古星穹/.test(cleanNm))accFx.push('✨ 圣遗法则：每战首次免死锁 1 HP · 暴击返还 10% MP');
if(/猩红噬魂/.test(cleanNm)||tier==='禁忌')accFx.push('暴击伤害 +30%（每次攻击自扣 3% HP）');
if(/定情|誓约/.test(body))accFx.push('💍 誓约定情信物：伴侣援护率升至 85% · 誓约连携降至 12 MP');
var gemHtml=gemsList.length?('<div style="margin-top:4px;border-top:1px dashed #2e2618;padding-top:4px;">'+gemsList.map(function(g){var gn=g.replace(/^(?:高纯|极品|完美)/,'');return '<div>'+(GEM_INFO[gn]||('💎 镶嵌：'+esc(g)))+'</div>';}).join('')+'</div>'):'';
rows.push('<div class="dm-row"><strong>💍 饰品属性（镶嵌槽：'+gemsList.length+'/'+limG+'）</strong><div>'+(accFx.length?accFx.join('；'):'精工饰品（可佩戴、赠礼提升好感或刻名定情）')+'</div>'+gemHtml+'</div>');
}
}
for(var ki=0;ki<KNOWN_ITEM_INFO.length;ki++){
if(KNOWN_ITEM_INFO[ki][0].test(body)){
rows.push('<div class="dm-row"><strong>'+KNOWN_ITEM_INFO[ki][1]+'</strong><div>'+KNOWN_ITEM_INFO[ki][2]+'</div></div>');
break;
}
}
var enchList=[],enchSeen={},otherNotes=[];
noteTags.forEach(function(tk){
var em=matchEnch(tk,isArmorSide);
if(em){
if(!enchSeen[em.n]){enchSeen[em.n]=1;enchList.push({raw:tk,n:em.n,t:em.t,d:em.d});}
}else{otherNotes.push(tk);}
});
if(cat==='weap'&&/猎血秘银|银弹手铳|银链缚蝠/.test(cleanNm)&&!enchSeen['猎血秘银']){
var hmE=matchEnch('猎血秘银',false);
if(hmE){enchSeen['猎血秘银']=1;enchList.push({raw:'猎血秘银',n:hmE.n,t:hmE.t,d:hmE.d});}
}
if(enchList.length){
rows.push('<div class="dm-row" style="border-color:#6b5836;"><strong>✨ 附魔词条与加成解析</strong>'+enchList.map(function(e){
return '<div class="dm-ench-li"><span class="dm-tag">'+esc(e.raw)+'</span><span style="color:#a6956c;font-size:9.5px;">['+esc(e.t)+']</span><div style="margin-top:2px;color:#f0e4c3;">'+esc(e.d)+'</div></div>';
}).join('')+'</div>');
}
if(otherNotes.length)rows.push('<div class="dm-row"><strong>✦ 其他备注</strong><div>'+otherNotes.map(function(t){return '<span class="dm-tag">'+esc(t)+'</span>';}).join('')+'</div></div>');
if(srcTxt)rows.push('<div class="dm-row" style="border-color:#5c4b2e;"><strong>📍 出处来源</strong><div style="color:#ffe699;">'+esc(srcTxt)+'</div></div>');
(function(){
if(forceCat==='weap'||forceCat==='arm')return;
if(cat!=='weap'&&cat!=='arm')return;
var _stC=getLatestStat(),_curEq=cat==='weap'?(_stC.武器||'空手'):(_stC.防具||'无');
if(!_curEq||_curEq===raw||_curEq===body)return;
function _tM(t){return /【圣遗(?:·传家)?】/.test(t)?2.2:/【(?:准圣遗|太古龙爪)(?:·传家)?】/.test(t)?2.1:/【禁忌(?:·传家)?】/.test(t)?1.9:/【(?:史诗|古爪)(?:·传家)?】/.test(t)?1.8:/【(?:魔导|魔爪)(?:·传家)?】/.test(t)?1.5:/【(?:精铸|钢爪)(?:·传家)?】/.test(t)?1.25:/【(?:凡铁|幼爪)(?:·传家)?】/.test(t)?1.0:0.8;}
function _tA(t){return /【(?:圣遗|太古龙鳞)(?:·传家)?】/.test(t)?82:/【准圣遗(?:·传家)?】/.test(t)?79:/【(?:史诗|禁忌|古鳞)(?:·传家)?】/.test(t)?75:/【(?:魔导|魔鳞)(?:·传家)?】/.test(t)?60:/【(?:精铸|坚鳞)(?:·传家)?】/.test(t)?45:/【(?:凡铁|幼鳞)(?:·传家)?】/.test(t)?25:0;}
if(cat==='weap'){
var _m0=_tM(_curEq),_m1=_tM(body),_df=Math.round((_m1-_m0)*100);
rows.push('<div class="dm-row" style="border-color:#5b7899;background:#0e1722;"><strong>⚖️ 与当前穿戴对比</strong><div style="font-size:10px;">当前佩戴：'+esc(_curEq)+'（×'+_m0+'）<br>替换为本件：<b style="color:'+(_df>0?'#9be0a8':(_df<0?'#ff9a8b':'#ffe082'))+';">倍率 ×'+_m1+'（'+(_df>0?('+'+_df+'% 提升'):(_df<0?(_df+'% 降低'):'同阶平级'))+'）</b></div></div>');
}else{
var _a0=_tA(_curEq),_a1=_tA(body),_da=_a1-_a0;
rows.push('<div class="dm-row" style="border-color:#5b7899;background:#0e1722;"><strong>⚖️ 与当前穿戴对比</strong><div style="font-size:10px;">当前穿戴：'+esc(_curEq)+'（减伤'+_a0+'%）<br>替换为本件：<b style="color:'+(_da>0?'#9be0a8':(_da<0?'#ff9a8b':'#ffe082'))+';">减伤 '+_a1+'%（'+(_da>0?('+'+_da+'% 提升'):(_da<0?(_da+'% 降低'):'同阶平级'))+'）</b></div></div>');
}
})();
openDetailModal(cleanNm,rows.join(''));
}
function showSkillDetail(raw,lvCtx){
var s=_eldT2S(String(raw||'')).trim(),mt=s.match(/【([^】]+)】/),tp=mt?mt[1]:'通用';
var mm=s.match(/[（(\[【][^）)\]】]*?(\d+)\s*(?:MP|魔力|蓝)[^）)\]】]*?[）)\]】]/i)||s.match(/(\d+)\s*(?:MP|魔力)/i);
var mp=mm?parseInt(mm[1],10):(/奥义|大魔法/.test(tp)?60:/圣技|龙息/.test(tp)?18:/战技|龙技|魔法|咒术|神术|武器|防具|马铠/.test(tp)?12:6);
var isAoe=(tp==='龙息')||/群|全体|范围/.test(mm?mm[0]:'')||/横扫|风暴|箭雨|爆裂|陨|天坠|天罚|终焉|龙息|震荡息|震荡|大圣愈|结界|漩涡|雷链|咏叹|毒雾|齐射|火雨|碎裂爆|穹顶盾|铁壁阵/.test(s);
var mult=mp>=65?'×4.40':mp>=36?'×3.10':mp>=16?'×2.25':mp>=8?'×1.65':'×1.25';
var isHeal=/治愈|圣愈|急救|泉涌|微光|甘露|复苏|净化|净毒|清毒|回春|滋养/.test(s),isShield=/护盾|护壁|镜花盾|灵盾|壁垒|守护|庇护|偏折|结界|力场|圆阵|铁壁阵|奥术盾|穹顶盾|圣域阵/.test(s)&&!/反击剑/.test(s);
var isPierce=/魔法|大魔法|咒术/.test(tp)||/破甲|裂甲|碎骨|碎甲|穿透|贯穿|狙击|破阵|贯天|圣裁|神罚|终焉|坠龙闪|银弹|贯阵|裂穹/.test(s);
var kindStr=isHeal?'💚 治疗/净化':isShield?'🛡️ 护盾/防御':/魔力感知|闪避|潜行|隐匿|蓄势|凝神|夜视侦察|陷阱布置/.test(s)?'✨ 辅助/身法':(isAoe?'💥 范围群攻（主目标85% / 其余60%）':'⚔️ 单体打击（100%）');
var exNotes=[];
if(isPierce)exNotes.push('<div style="color:#ffd57a;">✦ 穿甲特性：无视目标 50% 防具减伤（对【圣遗】穿 25%）。</div>');
if(tp==='圣技'||/圣光|圣裁|神罚|净世|破魔/.test(s))exNotes.push('<div style="color:#ffe699;">✦ 圣血破魔：对魔族与不死/深渊系最终伤害 ×1.35。</div>');
if(/银辉蚀血|银弹|猎血|炽昼/.test(s))exNotes.push('<div style="color:#ffb3b3;">✦ 猎血克制：专克血族/暗夜系，附带增伤、压制吸血或破除夜幕。</div>');
if(/火|炎|焰|炽|熔|阳/.test(s)&&!/冰|霜/.test(s))exNotes.push('<div style="color:#ffab73;">🔥 火元素特性：克制冰霜/史莱姆/花灵，可与冰/水触发元素反应。</div>');
if(/冰|霜|冻|雪|寒/.test(s))exNotes.push('<div style="color:#9ad6ff;">❄️ 冰元素特性：克制火焰/熔岩系，高概率附带【迟缓/冻结】控场。</div>');
if(/雷|电|霆/.test(s))exNotes.push('<div style="color:#d6b8ff;">⚡ 雷元素特性：克制水栖/重甲系，附带【麻痹】打断效果。</div>');
if(/毒|腐|蚀|瘟/.test(s))exNotes.push('<div style="color:#9be0a8;">☠️ 毒素持续：附加每回合百分比持续毒伤并削弱回复。</div>');
if(/流血|割裂|穿心|撕裂|血刃/.test(s))exNotes.push('<div style="color:#ff8a80;">🩸 流血效果：附加多回合持续流血伤害。</div>');
if(/吸血|蚀心|猩红|血魅/.test(s))exNotes.push('<div style="color:#f08ca8;">🦇 吸血转化：按造成伤害的一定比例回复自身生命。</div>');
if(/沉默|禁魔|封印|封言|定身|枷锁|锁蝠|魅惑|致盲|震荡/.test(s))exNotes.push('<div style="color:#e3c16f;">⛓️ 控制/打断：可封锁目标行动或打断首领蓄力咏唱。</div>');
if(/荆棘|反震/.test(s))exNotes.push('<div style="color:#c9a24a;">🛡️ 荆棘反震：护盾持续期间反弹近战攻击伤害。</div>');
if(/炽焰龙息|爆炎|红莲|炼狱|真红龙息|深渊黑焰|雷炎超载|残霜余烬|霜焰融爆|熔岩震荡|灼爪|晨曦霜焰天坠|灭世熔雷天罚/.test(s)&&!/极夜/.test(s))exNotes.push('<div style="color:#ff9e64;">🔥 燃烧异常：附加 2 回合【燃烧】（每回合 -6% HP 且护甲减伤 -15%）；爆炎俯冲爪可提前引爆造成 12% 额外爆发！</div>');
if(/寒霜|冰息|冻僵|永冻|绝对零度|冰棺|霜晶|极夜|暗冰/.test(s))exNotes.push('<div style="color:#9ad6ff;">🧊 寒霜与冻僵：附加 2 回合【寒霜】（敌伤 -10%、闪避 -20%），高概率或叠层触发【冰封冻僵】跳过整回合行动！</div>');
if(/极夜超导|极夜永冻/.test(s))exNotes.push('<div style="color:#c79eff;">⚡ 超导碎甲：双脉极夜专属，令目标护甲减伤额外削弱 30%（持续 2 回合）！</div>');
if(/雷炎超载|熔雷|熔穹雷/.test(s))exNotes.push('<div style="color:#ffd57a;">💥 超载破招：双脉雷炎专属，额外穿甲 25% 并直接打断首领蓄力！</div>');
if(/霜焰融爆|残霜余烬|晨曦霜焰天坠/.test(s))exNotes.push('<div style="color:#ffe082;">🔥❄️ 霜焰自主融化：冰火交织自带 +15% 融化爆发（配【元素共鸣】升至 +30%）！</div>');
if(tp==='马铠')exNotes.push('<div style="color:#a8ebd8;">🐎 人马专属马铠主动技（马铠破损 0% 或卸下时禁用）。</div>');
if(tp==='武器')exNotes.push('<div style="color:#a6956c;">⚔️ 绑定当前佩戴武器（跨职业武器或耐久归零时禁用）。</div>');
if(tp==='防具')exNotes.push('<div style="color:#a6956c;">🛡️ 绑定当前穿戴防具（防具卸下或耐久归零时禁用）。</div>');
var rows=[
'<div class="dm-row"><span class="dm-tag">系别：'+esc(tp)+'</span><span class="dm-tag">耗蓝：'+mp+' MP</span><span class="dm-tag">技能倍率：'+mult+'</span></div>',
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.12.1 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
];
openDetailModal(s,rows.join(''));
}
function renderCollapsibleSkills(card,lvTxt){
var skRow=qOne(card,'eld-sp-skrow');
var skEl=skRow?qOne(skRow,'eld-vs'):null;
if(!skEl||!skRow)return;
var raw=(skEl.getAttribute('data-skraw')||skEl.textContent||'').trim();
if(/^\$\d+$/.test(raw))raw='无';
if(skEl.getAttribute('data-skdone')===raw)return;
skEl.setAttribute('data-skraw',raw);skEl.setAttribute('data-skdone',raw);
var list=(!raw||raw==='无'||raw==='空')?[]:raw.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);
if(!list.length){skEl.textContent='无';return;}
var grps={holy:[],job:[],gear:[],util:[]};
list.forEach(function(sk){
if(/^【(?:圣技|奥义|大魔法)】/.test(sk))grps.holy.push(sk);
else if(/^【(?:武器|防具|马铠)】/.test(sk))grps.gear.push(sk);
else if(/^【(?:基础|通用)】/.test(sk))grps.util.push(sk);
else grps.job.push(sk);
});
var cnts=[];
if(grps.holy.length)cnts.push('<span class="eld-mini-ctag" style="color:#ffe699;border-color:#8a6d24;">圣/奥×'+grps.holy.length+'</span>');
if(grps.job.length)cnts.push('<span class="eld-mini-ctag">职/血×'+grps.job.length+'</span>');
if(grps.gear.length)cnts.push('<span class="eld-mini-ctag" style="color:#9ad6ff;border-color:#3a5f7a;">装×'+grps.gear.length+'</span>');
if(grps.util.length)cnts.push('<span class="eld-mini-ctag" style="color:#a8ebd8;border-color:#355e4a;">通×'+grps.util.length+'</span>');
function mkGrp(lbl,arr,cls){
if(!arr.length)return '';
return '<div><div class="eld-sk-grp-h">'+lbl+'</div><div class="eld-chip-wrap">'+arr.map(function(sk){return '<span class="eld-sk-chip '+cls+'" data-eld-skill="'+esc(sk)+'" data-eld-ctx="'+esc(lvTxt)+'">'+esc(sk)+' <span class="eld-item-i">ⓘ</span></span>';}).join('')+'</div></div>';
}
var wasOpen=!!(skEl.querySelector('details')&&skEl.querySelector('details').open);
skEl.innerHTML='<details class="eld-sk-fold"'+(wasOpen?' open':'')+'><summary class="eld-sk-sum"><span>⚡ 技能（共 '+list.length+' 门 · 点击展开）</span><span class="eld-sk-cnt">'+cnts.join('')+'</span></summary><div class="eld-sk-body">'
+mkGrp('🌟 圣技 / 奥义 / 大魔法',grps.holy,'holy')
+mkGrp('⚔️ 职业 / 血脉主动技',grps.job,'')
+mkGrp('🛡️ 武器 / 防具 / 马铠技',grps.gear,'gear')
+mkGrp('✨ 基础与通用技',grps.util,'util')
+'</div></details>';
var kLbl=skRow.querySelector('.eld-k, .custom-eld-k');if(kLbl)kLbl.style.display='none';
}
function renderCollapsibleBag(card,lvTxt){
var bagEl=qOne(card,'eld-sp-bag');
if(!bagEl||!bagEl.parentNode)return;
var raw=(bagEl.getAttribute('data-bagraw')||bagEl.textContent||'').trim();
if(bagEl.getAttribute('data-bagdone')===raw)return;
bagEl.setAttribute('data-bagraw',raw);bagEl.setAttribute('data-bagdone',raw);
var items=(!raw||raw==='空'||raw==='无')?[]:raw.split(/[、,，]/).map(function(x){return x.trim();}).filter(Boolean);
if(!items.length){bagEl.textContent='空';return;}
var buckets={weap:[],arm:[],acc:[],cons:[],mat:[],misc:[]};
items.forEach(function(it){buckets[classifyBagItem(it)].push(it);});
var meta=[
{k:'weap',ic:'⚔️',t:'武器与钓竿'},
{k:'arm',ic:'🛡️',t:'防具与鞍铠'},
{k:'acc',ic:'💍',t:'饰品与宝石'},
{k:'cons',ic:'🧪',t:'消耗与卷轴'},
{k:'mat',ic:'🪨',t:'材料与渔获'},
{k:'misc',ic:'📜',t:'凭证与杂物'}
];
function mkChip(it){
if(isInspectableItem(it))return '<span class="eld-item-chip clickable" data-eld-item="'+esc(it)+'" data-eld-ctx="'+esc(lvTxt)+'">'+esc(it)+' <span class="eld-item-i">ⓘ</span></span>';
return '<span class="eld-item-chip plain">'+esc(it)+'</span>';
}
var badges=meta.filter(function(m){return buckets[m.k].length>0;}).map(function(m){return '<span class="eld-mini-ctag">'+m.ic+buckets[m.k].length+'</span>';}).join('');
var allDrawer='<details class="eld-bag-cat eld-bag-all"><summary><span>📦 全部总览（点击展开全部）</span><span class="eld-mini-ctag">'+items.length+'项</span></summary><div class="eld-bag-cat-b">'+items.map(mkChip).join('')+'</div></details>';
var catDrawers=meta.filter(function(m){return buckets[m.k].length>0;}).map(function(m){
return '<details class="eld-bag-cat"><summary><span>'+m.ic+' '+m.t+'</span><span class="eld-mini-ctag">'+buckets[m.k].length+'项</span></summary><div class="eld-bag-cat-b">'+buckets[m.k].map(mkChip).join('')+'</div></details>';
}).join('');
var wasOpen=!!(bagEl.querySelector('details.eld-bag-fold')&&bagEl.querySelector('details.eld-bag-fold').open);
bagEl.innerHTML='<details class="eld-bag-fold"'+(wasOpen?' open':'')+'><summary class="eld-bag-sum"><span>🎒 行囊（共 '+items.length+' 项 · 点击展开）</span><span class="eld-bag-cnts">'+badges+'</span></summary><div class="eld-bag-body">'+allDrawer+catDrawers+'</div></details>';
var bRow=bagEl.parentNode;if(hasCls(bRow,'eld-sp-bagrow')){var bk=bRow.querySelector('.eld-k, .custom-eld-k');if(bk)bk.style.display='none';}
}

var _ELD_T2S_T="丟並乾亂亞佈佔來侖侶係俠倉個們倫偉側偵偽傑傘傭傳傷僅僑僕僞僥價儀儂億儘償優儲兌兒內兩冊凍凜凱別刪則剛創劃劇劉劍劑劒勁動務勞勢勳勵勸匯匱區協卻厭厲參吳吶員問啓啞啟喚喪喬單喲嗆嗎嗚嘆嘔嘖嘗嘩嘯嘰噓噠噸嚇嚕嚙嚴囂囉囑國圍園圓圖團執堅報場塊塗塢塵墊墜墮墳墾壇壓壘壞壩壯壺壽夠夢夥夾奧奪奮妝姍娛婁婦婭媽嫻嬌嬰嬸孫學孿寢實寧審寫寬寳寵寶將專尋對導尷屍層屬岡峯島峽嵐嶄嶺嶼嶽巒巔帥師帳帶幀幟幣幫幹幾庫廁廂廈廚廝廟廠廢廣廬廳張強彈彊彌彎彙後徑從復徵徹悶惡惱愛愜愴愷態慘慚慣慫慮慶慾憂憊憐憑憚憤憫憲憶懇應懲懶懷懸懺懼懾戀戰戲戶拋挾掃掄掙掛採揀揚換揮損搖搗搶摯摳摻撈撓撣撥撫撲撿擁擄擇擊擋擔據擠擬擰擱擲擴擺擾攏攔攜攝攣攤攪攬敘敵數斂斬斷於時暈暉暢暫曆曇曉曖曠曬書會東柵桿條梟棄棗棟棧棲楊楓極榮構槍樂標樞樣樹樺橋機檔檜檢檯檳檸檻櫃櫻欄權歐歡歲歷歸殘殞殤殲殺殼毀毆氈氣氫氬決沒沖況涼淚淨淵淺減渦測渾湊湧湯準溝溫滄滅滌滙滬滯滲滾滿漁漢漣漲漸漿潑潔潛潤潰澀澆澤澮澱濁濃濕濘濟濤濫濱濺濾瀉瀋瀏瀕瀝瀟瀠瀰瀲瀾灑灘灣災為烏烴無煉煒煙煥煩熒熱熾燈燉燒燙燜營燦燭燴燼爍爐爛爭爲爾牆牘牽狹猶獄獅獎獨獲獵獸獺獻玀現琿瑋瑣瑤瑩瑪環瓊瓏瓔瓚甕產畝畢畫異當疇疊痙療癆癇癒癘癟癡癢癮癰癱癲發皺盡監盤盧盪眾睜睞瞇瞞瞭矚矯砲硯碩確碼磚礙礦礪礫礬礮祕禍禎禦禪禮禱禿稅稜稟種稱穀積穎穠穢穩穫窪窮窯窺竄竅竇竊競筆筍筧箋箏節範築篤篩簍簑簡簫簽簾籃籌籠籤籬粵糝糞糧糰糲糴糾紀紂約紅紆紇紈紉紋納紐紓純紕紗紘紙級紛紜紡紮細紱紲紳紹紺紼紿絀終組絆結絕絛絞絡絢給絨絰統絲絳絹綁綃綆綈綉綏經綜綞綠綢綣綫綬維綯綰綱網綴綸綹綺綻綽綾綿緊緋緒緗緘緙線緝緞締緡緣編緩緬緯練緹緻縈縉縊縋縐縑縛縝縞縟縣縫縭縮縱縲縴縵縷縹總績繃繅繆繈繪繫繭繳繹繼繽繾纈續纏纓纖纜缽罌罰罵罷羅羆羈羋羣羥羨義習翹聖聞聯聰聲聳聶職聽聾肅脅脈脛脫脹腦腫腳腸膕膚膠膩膽膾膿臉臍臏臘臟臠臥臨臺與興舉舊舖舘艙艦艱艷茲莊莖莢華菸萊萬葉著葷蒼蓋蓮蔥蔭蕩蕪蕭薔薦薩藍藝藥藹蘆蘇蘊蘋蘭蘿處虛虜號虧虯蝕蝦蝨蝸螢蟬蟻蠅蠟蠱蠶蠻衆術衛衝衞裏補裝裡製複褲褳褸褻襖襠襤襪襯襲見規覓視覘親覺覽觀觴觸訂訃計訊討訓訖託記訛訝訟訣訥訪設許訴診詎詐詒詔評詖詘詛詞詠詡詢詣試詩詫詬詭詮詰話該詳詼誄誅誆認誑誒誕誘誚語誠誡誣誤誥誦誨說誰課誹誼調諂諄談諉請諍諒論諗諜諝諡諢諤諧諱諳諷諸諺諾謀謁謂謄謊謎謐謗謙講謝謠謫謬謳謹謾證譏識譙譚譜譯議譴護譽讀變讒讓讖讚豎豐豔豬貓貝貞負財貢貧貨販貪貫責貯貰貴貶買貸貺費貼貽貿賀賁賂賃賄賅資賈賊賑賒賓賕賚賜賞賠賡賢賣賤賦賧質賬賭賴賺賻購賽賾贄贅贈贊贋贍贏贐贓贖贛趕趙趨跡踐踴蹕蹟躊躋躍躑躓躡躰軀車軋軌軍軒軔軛軟軫軲軸軻軼較載輊輒輓輔輕輛輜輝輞輟輥輦輩輪輯輸輻輾輿轄轅轆轉轍轎轔轟轡辦辭辮辯農這進運過達違遙遜遞遠適遲遷選遺邁還邇邊邏郵鄉鄧鄭鄰醫釀釁釋釐釘針釣釦釧釵鈍鈔鈕鈞鈳鈴鈷鈸鈹鈺鉅鉛鉤銀銅銕銘銳銷鋁鋅鋒鋤鋪鋼錄錐錘錠錢錦錨錫錯鍋鍍鍛鍵鍾鎖鎗鎧鎮鏈鏡鏽鐘鐵鐺鑄鑑鑒鑰鑽鑾鑿長門閃閉開閒間閘閣閥閨閩閱閹閻闆闊闕闖關闡陣陰陳陸陽隊階際隨險隱隴隸隻雋雖雙雛雜雞離難雲電霧靈靜鞏韋韌韓韻響頁頂頃項順須頌預頑頒頓頗領頜頡頤頭頰頸頹頻顆題額顎顏願顛類顧顫顯顱顴風颯颶飄飆飛飢飩飯飲飴飼飽飾餃餅餉養餌餓餘餚餛餞餡館餬餿饋饒饗饞馬馭馮馳馴駁駐駒駕駙駛駝駟駢駭駱駿騎騙騰騷騾驃驅驕驗驚驛驟驢驪髒體髮鬆鬍鬢鬥鬧鬪鬱魚魯鮑鮪鮫鮭鮮鯉鯊鯛鯤鯨鱗鳥鳩鳳鳴鳶鴉鴨鴻鴿鵑鵝鵬鶯鶴鷗鷲鷹鸚鸞鹽麗麥麩麵麼黃點黨黷齊齋齒齙齡龍龐龜";
var _ELD_T2S_S="丢并干乱亚布占来仑侣系侠仓个们伦伟侧侦伪杰伞佣传伤仅侨仆伪侥价仪侬亿尽偿优储兑儿内两册冻凛凯别删则刚创划剧刘剑剂剑劲动务劳势勋励劝汇匮区协却厌厉参吴呐员问启哑启唤丧乔单哟呛吗呜叹呕啧尝哗啸叽嘘哒吨吓噜啮严嚣啰嘱国围园圆图团执坚报场块涂坞尘垫坠堕坟垦坛压垒坏坝壮壶寿够梦伙夹奥夺奋妆姗娱娄妇娅妈娴娇婴婶孙学孪寝实宁审写宽宝宠宝将专寻对导尴尸层属冈峰岛峡岚崭岭屿岳峦巅帅师帐带帧帜币帮干几库厕厢厦厨厮庙厂废广庐厅张强弹强弥弯汇后径从复征彻闷恶恼爱惬怆恺态惨惭惯怂虑庆欲忧惫怜凭惮愤悯宪忆恳应惩懒怀悬忏惧慑恋战戏户抛挟扫抡挣挂采拣扬换挥损摇捣抢挚抠掺捞挠掸拨抚扑捡拥掳择击挡担据挤拟拧搁掷扩摆扰拢拦携摄挛摊搅揽叙敌数敛斩断于时晕晖畅暂历昙晓暧旷晒书会东栅杆条枭弃枣栋栈栖杨枫极荣构枪乐标枢样树桦桥机档桧检台槟柠槛柜樱栏权欧欢岁历归残陨伤歼杀壳毁殴毡气氢氩决没冲况凉泪净渊浅减涡测浑凑涌汤准沟温沧灭涤汇沪滞渗滚满渔汉涟涨渐浆泼洁潜润溃涩浇泽浍淀浊浓湿泞济涛滥滨溅滤泻沈浏濒沥潇萦弥潋澜洒滩湾灾为乌烃无炼炜烟焕烦荧热炽灯炖烧烫焖营灿烛烩烬烁炉烂争为尔墙牍牵狭犹狱狮奖独获猎兽獭献罗现珲玮琐瑶莹玛环琼珑璎瓒瓮产亩毕画异当畴叠痉疗痨痫愈厉瘪痴痒瘾痈瘫癫发皱尽监盘卢荡众睁睐眯瞒了瞩矫炮砚硕确码砖碍矿砺砾矾炮秘祸祯御禅礼祷秃税棱禀种称谷积颖秾秽稳获洼穷窑窥窜窍窦窃竞笔笋笕笺筝节范筑笃筛篓蓑简箫签帘篮筹笼签篱粤糁粪粮团粝籴纠纪纣约红纡纥纨纫纹纳纽纾纯纰纱纮纸级纷纭纺扎细绂绁绅绍绀绋绐绌终组绊结绝绦绞络绚给绒绖统丝绛绢绑绡绠绨绣绥经综缍绿绸绻线绶维绹绾纲网缀纶绺绮绽绰绫绵紧绯绪缃缄缂线缉缎缔缗缘编缓缅纬练缇致萦缙缢缒绉缣缚缜缟缛县缝离缩纵缧纤缦缕缥总绩绷缫缪襁绘系茧缴译继缤缱缬续缠缨纤缆钵罂罚骂罢罗罴羁芈群羟羡义习翘圣闻联聪声耸聂职听聋肃胁脉胫脱胀脑肿脚肠腘肤胶腻胆脍脓脸脐膑腊脏脔卧临台与兴举旧铺馆舱舰艰艳兹庄茎荚华烟莱万叶着荤苍盖莲葱荫荡芜萧蔷荐萨蓝艺药蔼芦苏蕴苹兰萝处虚虏号亏虬蚀虾虱蜗荧蝉蚁蝇蜡蛊蚕蛮众术卫冲卫里补装里制复裤裢褛亵袄裆褴袜衬袭见规觅视觇亲觉览观觞触订讣计讯讨训讫托记讹讶讼诀讷访设许诉诊讵诈诒诏评诐诎诅词咏诩询诣试诗诧诟诡诠诘话该详诙诔诛诓认诳诶诞诱诮语诚诫诬误诰诵诲说谁课诽谊调谄谆谈诿请诤谅论谂谍谞谥诨谔谐讳谙讽诸谚诺谋谒谓誊谎谜谧谤谦讲谢谣谪谬讴谨谩证叽识谯谭谱译议谴护誉读变谗让谶赞竖丰艳猪猫贝贞负财贡贫货贩贪贯责贮贳贵贬买贷贶费贴贻贸贺贲赂赁贿赅资贾贼赈赊宾赇赉赐赏赔赓贤卖贱赋赕质账赌赖赚赙购赛赜赞赘赠赞赝赡赢赆赃赎赣赶赵趋迹践踊跸迹躇跻跃踯踬蹑体躯车轧轨军轩轫轭软轸轱轴轲轶较载轾辄挽辅轻辆辎辉辋辍辊辇辈轮辑输辐辗舆辖辕辘转辙轿辚轰辔办辞辫辩农这进运过达违遥逊递远适迟迁选遗迈还迩边逻邮乡邓郑邻医酿衅释厘钉针钓扣钏钗钝钞钮钧钶铃钴钹铍钰巨铅钩银铜铁铭锐销铝锌锋锄铺钢录锥锤锭钱锦锚锡错锅镀锻键钟锁枪铠镇链镜锈钟铁铛铸鉴鉴钥钻銮凿长门闪闭开闲间闸阁阀闺闽阅阉阎板阔阙闯关阐阵阴陈陆阳队阶际随险隐陇隶只隽虽双雏杂鸡离难云电雾灵静巩韦韧韩韵响页顶顷项顺须颂预顽颁顿颇领颌颉颐头颊颈颓频颗题额颚颜愿颠类顾颤显颅颧风飒飓飘飙飞饥饨饭饮饴饲饱饰饺饼饷养饵饿余肴馄饯馅馆糊馊馈饶飨馋马驭冯驰驯驳驻驹驾驸驶驼驷骈骇骆骏骑骗腾骚骡骠驱骄验惊驿骤驴骊脏体发松胡鬓斗闹斗郁鱼鲁鲍鲔鲛鲑鲜鲤鲨鲷鲲鲸鳞鸟鸠凤鸣鸢鸦鸭鸿鸽鹃鹅鹏莺鹤鸥鹫鹰鹦鸾盐丽麦麸面么黄点党渎齐斋齿龅龄龙庞龟";
var _ELD_T2S_MAP=(function(){var m={};for(var i=0;i<_ELD_T2S_T.length;i++)m[_ELD_T2S_T.charAt(i)]=_ELD_T2S_S.charAt(i);return m;})();
function _eldT2S(s){var str=String(s||'');if(!str)return '';var out='',ch,mapped,chg=false;for(var i=0;i<str.length;i++){ch=str.charAt(i);mapped=_ELD_T2S_MAP[ch];if(mapped){out+=mapped;chg=true;}else out+=ch;}return chg?out:str;}
topWin.__eldT2S=_eldT2S;
var _ELD_NPC_FAC={"尼希尔":"m","蜜铃":"n","铃薇":"n","雪糯":"n","米霜":"n","青芽":"e","铃露":"e","空条馄饨":"d","莎拉":"m","娜娜":"d","小红":"d","艾拉丝":"d","艾莉希亚":"h","薇薇安":"h","蕾娜":"n","塞拉菲娜":"n","阿斯塔莉亚":"d","米娅":"d","卡琳娜":"d","莫甘娜":"m","贝阿朵莉丝":"m","莉莉姆":"m","赛西莉亚":"h","莫里斯":"h","莉莉安":"h","玛莎":"h","加雷斯":"h","菲奥娜":"h","露露":"h","卡蜜拉":"m","芙蕾雅":"m","丝缇娜":"m","巴尔萨泽":"m","希尔薇娅":"e","艾琳娜":"e","芙洛拉":"e","塞拉斯":"e","维多利亚":"d","巴克":"d","托比":"d","索林":"n","灰鼠":"n","克劳德":"n","露娜":"n","莉亚娜":"n","蕾欧娜":"n","巴顿":"n","奥菲莉亚":"h","伊莎贝拉":"h","莱拉":"h","可可":"n","芙兰卡":"n","艾薇琳":"h","奥萝拉":"e","诺薇娅":"n","夏洛特":"s","克洛伊":"h","塞壬娜":"s","帕芙":"s","萨菲拉":"m","希尔菲":"n","露蜜儿":"m","布蕾尔":"n","克蕾雅":"h","洛琳":"h","赛琳":"h","索菲亚":"h","诺拉":"h","绯莉娅":"d","莉薇娅":"d","雷娜塔":"d","塞薇拉":"m","瓦伦蒂娜":"m","梅菲丝":"m","芬里尔娅":"m","艾尔菲娜":"e","洛蕾莱":"s","掌柜白露":"n","绯夜":"n","希娅":"s","莉兹":"m","艾丝特尔":"d","爱茵莱斯特":"d","卡珊德拉":"h","格温多琳":"h","艾莉诺":"h","洛兰":"h","科莱特":"h","奥古斯都":"h","罗莎琳德":"n","温蒂":"n","蕾雯":"n","扎哈拉":"n","阿斯特丽德":"s","玛格达":"n","赫莲娜":"h","希尔达":"h","贝琳达":"h","玛琳娜":"s","阿黛尔":"h","瓦尔基娅":"m","西格莉德":"m","涅菲莉娅":"m","阿莱莎":"m","索兰雅":"d","瓦莱丽亚":"d","布伦希尔德":"d","赛蕾娜":"n","黛安娜":"h","塞西尔":"s","萝丝":"s","维拉":"n","瓦伦":"h","蕾蒂西亚":"m","芙蕾丝":"d","奥德里奇":"h","朱迪思":"h","克劳迪娅":"h","维奥莱特":"h","米拉贝尔":"h","米拉蕾娅":"s","维斯珀·暗潮":"m","巴博萨":"s","卡特琳娜":"s","潜渊老杰克":"s","卢克蕾齐娅":"m","老木匠汉克":"n","妮可拉":"m","希露":"h","菲尔":"e","露西娅":"h","奥蕾莉丝":"d","伊芙琳":"m","希尔芙":"e","塞莱斯蒂娅":"s","阿斯特拉":"n","米蕾娅":"h","贝拉":"h","修女艾玛":"h","梅琳":"n","琴音":"n","莉莉丝":"m","瑟琳娜":"m","维克托":"m","薇尔":"m","克拉拉":"h","老约翰":"s","霜翼":"d","莫瑞丝":"n","夜璃":"n","蕾拉妮":"n","蒂芙尼":"m","黛西":"m","布伦达":"n","雪绒":"n","风铃":"n","米露":"c","翠蔓":"n","赤璃":"m","希波吕忒":"n","米莉亚":"n","阿塔兰忒":"n","伊丽丝":"n","维蕾娜":"d","露米娜":"d","缇娅":"d","莓糖":"d","巴尔克":"d","绯晶":"d","珀光":"d","赤岩":"d","翠鳞":"m","汐雅":"m","糯糯":"m","玛格丽特":"h","克莱尔":"h","安洁":"h","佩妮":"h","叽咕":"n","洛蒂":"n","菲莉丝":"h","珊妮":"s","芷兰":"n","枫影":"n","露芽":"n","银枝":"n","粟米":"h","烈影":"h","白果":"h","小铛":"m","幽璃":"m","织月":"m","莹泡":"m","绯蕊":"n","晴羽":"n","沙琳":"n","星璃":"c","幽纱":"m","炽绒":"n","凛晶":"n","碎岩":"m","瑶瑶":"n","塞勒涅":"c","星岚":"c","璃月":"c","星遥":"c","绵朵":"c","绒雪":"c","诺克蒂娅":"d","菲雪":"d","伊瑟琳":"d","灵罗娃娃":"h","格温":"h","米莉":"h","雪莉":"d","烬翼":"d","卡洛琳":"s","玛拉基":"m","德拉科":"m","莫德":"m","艾玛":"h","白露":"n","汉克":"n","老杰克":"s","维斯珀":"m","泡芙":"s","小泡芙":"s","格雷":"n","艾斯特尔":"d","塞西莉亚":"h","赛勒涅":"c","赛壬娜":"s","赛拉菲娜":"n","赛拉斯":"e","赛西尔":"s","赛薇拉":"m","塞琳":"h","塞蕾娜":"n","希尔薇":"e","艾尔菲":"e","银枝婆婆":"n","阿瑶":"n","贝阿特丽丝":"m","维蕾娜·圣罗兰":"d","艾莉希亚·圣瓦伦丁":"h","奥蕾莉丝·蒂娜":"d","贝拉·冯·海因茨":"h","洛兰伯爵":"h","玛莎大婶":"h","大副老约翰":"s","珊瑚姬":"s","诺艾尔":"h","露丝卡":"d","薇奥拉":"e","汐琳":"s","瑟兰":"m","瑟莉丝":"d","法芙娜":"d","莫妮卡":"n","温妮":"h","格蕾塔":"s","艾米雅":"h","丝黛拉":"m","布兰琪":"h","奥莉薇亚":"e","伊索尔德":"h","凯瑟琳":"h","尤菲":"m","希尔瓦娜":"e","卡西娅":"m","海伦娜":"s","星汐":"c","阿丽亚":"c","维罗妮卡":"m","米洛拉":"s","艾尔莎":"n","伊莲娜":"n","绯雪圣礼使":"h","圣诞老人":"h","女圣诞老人":"h","莉薇":"e","塞拉菲尔":"c","奥蕾拉":"c","玛尔戈斯":"m","伊芙蕾":"m","克洛维斯":"m","维斯塔":"m","墨尔维斯":"m","卡拉":"m","阿撒托莉":"m","玛尔菲":"m","梅根":"h","花婆梅根":"h","麦饼摊阿婆":"h","鲍勃":"n","车夫鲍勃":"n","老车夫":"n","艾达":"h","卖花婆":"h","鹿裔卖花婆":"h","皮特":"h","鞋匠皮特":"h","老修鞋匠":"h","达伦":"h","码头工达伦":"h","里昂":"n","吟游诗人里昂":"n","阿杏":"s","渔娘阿杏":"s","老吉姆":"s","吉姆":"s","奥莉":"e","露西尔":"h","克里斯汀":"m"};topWin.__eldNpcFac=_ELD_NPC_FAC;
var _ELD_FAC_THEME={
h:{ic:'⚜️',lbl:'帝国/圣殿',ac:'#e6c065',bd:'#8a7243',fg:'#f5deb0',bg1:'#19130a',bg2:'#382a14'},
d:{ic:'🐉',lbl:'极北龙域',ac:'#ff9f5a',bd:'#a85420',fg:'#ffe0b2',bg1:'#1a0d06',bg2:'#42200c'},
m:{ic:'🩸',lbl:'永夜暗影',ac:'#eb6585',bd:'#8c2842',fg:'#ffd4e0',bg1:'#1a0910',bg2:'#3d1221'},
e:{ic:'🌿',lbl:'翡翠林海',ac:'#7ce0a0',bd:'#3c7d54',fg:'#d4fae2',bg1:'#091710',bg2:'#163825'},
s:{ic:'🌊',lbl:'碎星沧海',ac:'#6ec6ff',bd:'#3a7aa8',fg:'#d6efff',bg1:'#08141f',bg2:'#14314a'},
c:{ic:'✨',lbl:'星辉/天穹',ac:'#d2a8ff',bd:'#7652a8',fg:'#efe0ff',bg1:'#130d21',bg2:'#2d1d4a'},
n:{ic:'⚖️',lbl:'自由旅者',ac:'#b8c8d8',bd:'#5a6b7c',fg:'#e6edf5',bg1:'#11161c',bg2:'#26313d'}
};
var _ELD_PORTRAIT_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/music-links@c9cddd373940744eb74690450d0744428c80daeb/portraits/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/music-links@c9cddd373940744eb74690450d0744428c80daeb/portraits/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/music-links@c9cddd373940744eb74690450d0744428c80daeb/portraits/',
'https://raw.githubusercontent.com/zihanzhang590-create/music-links/main/portraits/'
];
var _ELD_N5_COMMIT='626695d8bf0e066b84de960be73967a5d9af6aed';
var _ELD_PORTRAIT2_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-2@626695d8bf0e066b84de960be73967a5d9af6aed/portraits/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-2@626695d8bf0e066b84de960be73967a5d9af6aed/portraits/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-2@626695d8bf0e066b84de960be73967a5d9af6aed/portraits/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-2/626695d8bf0e066b84de960be73967a5d9af6aed/portraits/'
];
var _ELD_PORTRAIT_N5_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-2@626695d8bf0e066b84de960be73967a5d9af6aed/portraits_nai5/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-2@626695d8bf0e066b84de960be73967a5d9af6aed/portraits_nai5/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-2@626695d8bf0e066b84de960be73967a5d9af6aed/portraits_nai5/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-2/626695d8bf0e066b84de960be73967a5d9af6aed/portraits_nai5/'
];
var _ELD_N5B_COMMIT='c7ae52fc1e3e6e23a233a8f5985a7657d69fe4ce';
var _ELD_PORTRAIT_N5B_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@c7ae52fc1e3e6e23a233a8f5985a7657d69fe4ce/portraits_nai5_b/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@c7ae52fc1e3e6e23a233a8f5985a7657d69fe4ce/portraits_nai5_b/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@c7ae52fc1e3e6e23a233a8f5985a7657d69fe4ce/portraits_nai5_b/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-3/c7ae52fc1e3e6e23a233a8f5985a7657d69fe4ce/portraits_nai5_b/'
];
try{if(!topWin.localStorage.getItem('eld_vn_cdn_mig645')){topWin.localStorage.setItem('eld_vn_cdn_mig645','1');topWin.localStorage.setItem('eld_vn_cdn','1');}}catch(e){}
function _eldFmtSil(sil){sil=Math.max(0,Math.floor(sil));var g=Math.floor(sil/100),s=sil%100;return g>0?(g+'金'+(s>0?s+'银':'')):(s+'银');}
function _eldLiveCalcAsset(rawStr,allRaw,bizRep,stObj){
try{
var s=String(rawStr||'').trim(),bi=s.indexOf('{');if(bi===-1)return null;
var nm=s.slice(0,bi).trim(),inner=s.slice(bi+1).replace(/\}\s*$/,''),ps=inner.split(/[|｜]/).map(function(x){return x.trim();});
if(ps.length<7)return null;
var kind=/泊位[：:]|港誉[：:]|港建[：:]|港规[：:]/.test(inner)?'prt':(/船体[：:]|船员[：:]|周航运利[：:]|船规[：:]/.test(inner)?'sea':(/龙威[：:]|巢律[：:]|宝窟[：:]/.test(inner)?'drg':(/采血领民[：:]|供血仆[：:]|血律[：:]/.test(inner)?'bld':(/雇员[：:]|商誉[：:]|商规[：:]/.test(inner)?'shp':(/自治法[：:]|自由自治领|化外领|自由王城/.test(inner)?'free':(/(?:^|[|｜])领民[：:]/.test(inner)?'est':''))))));
if(!kind)return null;
var isHoly=(kind==='est'||kind==='drg')&&/圣赐|圣辉|圣焰|教廷|圣阶|双界龙庭/.test(s);
var cStr=ps[1]||'',aLv=1;
if(kind==='est'&&(isHoly||/圣阶|圣赐|圣辉|大公圣领/.test(cStr)))aLv=5;
else if(kind==='free'&&/自由王城|王城/.test(cStr))aLv=5;
else if(kind==='drg'&&/圣阶|双界龙庭/.test(cStr))aLv=5;
else{var lm0=cStr.match(/Lv\.?\s*(\d+)/i);if(lm0)aLv=Math.max(1,Math.min(5,parseInt(lm0[1],10)));else if(/四阶|伯爵重镇|狮心纹章城堡|伯爵大庄园|太古穹顶|传奇|旗舰|亲王|公国|沧海自由枢纽|自由枢纽/.test(cStr))aLv=4;else if(/三阶|子爵|赤曜王巢|金秤特许|巡洋|自由领主城|伯爵古堡|铁甲深水港|深水港/.test(cStr))aLv=3;else if(/二阶|男爵石堡|男爵堡|秘窟龙堡|区域商行|双桅|拓荒堡垒|双塔|商贸良港/.test(cStr))aLv=2;}
var tRevM={est:[1,1,1.12,1.25,1.40,1.55],free:[1,1,1.15,1.30,1.45,1.55],drg:[1,1,1.18,1.35,1.55,1.75],shp:[1,1,1.18,1.38,1.65,1.65],sea:[1,1,1.25,1.55,2.00,2.00],bld:[1,1,1.18,1.35,1.55,1.55],prt:[1,1,1.25,1.55,2.00,2.00]}[kind][aLv]||1;
var isImpPort=(kind==='prt')&&/帝国特许|帝国港|圣火港|潮风港|银锚湾|蔚蓝港|银帆/.test(s)&&!/荒湾|法外|自由荒湾|碎星|赤礁|沉雾|断锚/.test(s);
var pop=(kind==='prt'?([30,30,65,130,240][aLv]||30):(kind==='sea'?12:(kind==='est'||kind==='free'?45:(kind==='bld'?36:12)))),morale=(kind==='prt'?65:72),prosp=(kind==='prt'?65:48),tariff=10,cannons=(kind==='sea'?2:0),guardN=(kind==='prt'?10:(kind==='shp'?6:12)),guardLv=5;
var blds={},bldLvs={},laws=[],rawRev='';
var bDefs={
est:[['farm','良田麦海',250,20,/麦田|良田|农田/],['horse','战马牧场',350,50,/战马|牧马|养马/],['pasture','畜牧牧场',300,30,/牧场|畜牧|长毛羊|羊群|奶牛/],['vine','月光葡萄园',600,80,/葡萄|酒坊/],['herb','药草温室',500,70,/药草|药田|温室/],['forge','锻造熔炉',300,60,/熔炉|铁匠/],['quarry','伐木采石场',280,40,/伐木|采石/],['market','领地集市',450,80,/集市|商栈/],['barrack','骑士兵营',0,100,/兵营/],['dtower','驯龙高塔',0,150,/驯龙高塔/]],
bld:[['cellar','恒温地下血窖',550,70,/血窖/],['bmanor','采血庄园',360,35,/采血庄园/],['ward','暗影警戒结界塔',150,60,/结界/],['bats','黑曜蝠巢',100,75,/蝠巢/],['shade','遮阳秘银回廊',120,45,/遮阳|回廊/],['canal','沉钟暗渠私港',680,90,/暗渠/],['bstudy','血法秘仪书斋',280,65,/书斋|血法/],['ball','绯月假面宴会厅',420,85,/宴会/]],
shp:[['branch','跨城分号',480,70,/分号|铺面/],['wagon','魔导货车队',420,60,/货车|马车|商队/],['escort','常备护镖营',0,80,/护镖/],['black','黑市暗线',580,85,/黑市|暗线/],['vault','寄售珍宝阁',500,75,/珍宝阁|寄售/],['cold','恒温酒药冷库',320,50,/冷库/],['mirror','跨城传讯镜',350,65,/传讯镜/],['dock','远洋联营船席',760,110,/船席|联营/]],
drg:[['dforge','熔岩锻炉',480,70,/熔岩锻炉|地火锻/],['adome','极光温巢',420,60,/极光温巢|冰晶穹/],['hotspr','地热灵泉',320,40,/地热灵泉|温泉/],['hatch','龙巢孵育池',300,75,/孵育池|龙蛋/],['dmarket','宝窟外市',720,90,/宝窟外市|驼铃外市/],['dwatch','高空龙哨',120,65,/高空龙哨|龙哨/],['daltar','星辉龙眠坛',350,85,/龙眠坛|龙眠祭坛/]],
sea:[['cargo','远洋大货舱',480,50,/远洋大?货舱|防水货舱|货舱/],['quarters','扩建水手舱',120,40,/扩建水手舱|水手舱/],['divebell','魔导潜水钟',420,60,/魔导潜水钟|潜水钟/],['msail','顺风铭文帆',520,50,/顺风铭文帆|破浪铭文帆|铭文帆/],['ram','北境寒铁撞角',220,45,/北境寒铁撞角|寒铁撞角|撞角/],['galley','远洋鲜食厨房',180,35,/远洋鲜食厨房|厨房/]],
prt:[['pier','深水泊位栈桥',360,50,/栈桥|泊位/],['drydock','干船坞船厂',620,90,/干船坞|船厂/],['customs','海关税仓与保税栈',520,70,/海关|税仓|保税/],['battery','海防岸炮台',100,85,/岸炮|海防炮/],['lighthouse','魔导灯塔与气象塔',460,75,/灯塔|气象塔/],['tavern','海员酒馆与补给站',380,45,/海员酒馆|补给站|水站/]]
};
bDefs.free=bDefs.est;
var lDefs={
est:[[['轻税仁政',0.8,1,0],['标准什二税',1,1,0],['苛捐重税',1.4,1,0]],[['纯血清律',1,1,0],['亚人特区',1.12,1,0],['灰线招贤',1.25,1,0]],[['明法赏罚',1,1,0],['私狱劳役',1,0.75,0],['严酷特权',1,0.85,0]],[['免税自由集市',1.08,1,0],['名酒药草专营',1,1,1],['骑士演武津贴',1,1.2,0]]],
bld:[[['温和采血令',0.85,1,0],['标准血税令',1,1,0],['猩红榨血令',1.38,1,0]],[['隐匿夜幕令',1,0.9,0],['假面沙龙令',1.15,1.05,0],['暗渠商通令',1.25,1.05,0]]],
shp:[[['薄利多销',0.9,1,0],['金秤守信',1,1,0],['暴利囤奇',1.35,1,0]],[['良心商道',1,1,0],['特产跨区专营',1.18,1.05,0],['灰帆暗渠走私',1.3,1.05,0]]],
drg:[[['仁厚庇护令',0.85,1,0],['龙威威严',1,1,0],['霸道夺珍令',1.35,1,0]],[['善待受庇亚龙',1,0.9,0],['外客献晶入市',1.2,1.05,0],['闭巢潜修令',0.9,0.8,0]]],
sea:[[['公允分红令',0.88,1,0],['护商特许令',1.1,1,0],['黑帆私掠令',1.3,1.1,0]],[['炮术精训令',1,1.15,0],['铁腕军纪令',1,0.9,0]]],
prt:[[['港内禁斗',1,1,0],['铁腕缉私令',1.08,1.12,0],['法外黑帆庇护',1.22,1.05,0]],[['公允关税',1,1,0],['远洋补给特惠',0.92,0.95,0],['暗夜走私抽成',1.28,1.05,0]]]
};
lDefs.free=lDefs.est;
var bL=bDefs[kind],lC=lDefs[kind],stdL=[];lC.forEach(function(c){c.forEach(function(op){stdL.push(op[0]);});});
for(var i=2;i<ps.length;i++){
var sg=ps[i];
if(/^税率[：:]/.test(sg)){var tm=sg.match(/(\d+)/);if(tm)tariff=Math.max(5,Math.min(25,parseInt(tm[1],10)));}
else if(/^火炮[：:]/.test(sg)){var cm=sg.match(/(\d+)/);if(cm)cannons=parseInt(cm[1],10);}
else if(/^(?:领民|采血领民|供血仆|雇员|眷属|亚龙|船员)[：:]/.test(sg)){var pm=sg.match(/(\d+)/);if(pm)pop=parseInt(pm[1],10);}
else if(/^(?:民心|威望|商誉|龙威|士气|港誉)[：:]/.test(sg)){var mm=sg.match(/(-?\d+)/);if(mm){morale=Math.max(0,Math.min(100,parseInt(mm[1],10)));if(kind==='prt')prosp=morale;}}
else if(/^(?:繁荣|商脉)[：:]/.test(sg)){var prm=sg.match(/(\d+)/);if(prm)prosp=Math.max(0,Math.min(100,parseInt(prm[1],10)));}
else if(/^(?:收支|周净税|周税收|周净利|周血税|周航运利|周矿利)[：:]/.test(sg))rawRev=sg.replace(/^[^：:]+[：:]/,'').trim();
else if(/^(?:守备|护卫|武装|水师)[：:]/.test(sg)){var gm=sg.match(/(\d+)\s*人/),glm=sg.match(/Lv\.?\s*(\d+)/i);if(gm)guardN=parseInt(gm[1],10);if(glm)guardLv=parseInt(glm[1],10);}
else if(/^(?:基建|设施|商路|改装|港建)[：:]/.test(sg)){
var bRaw=sg.replace(/^[^：:]+[：:]/,'').trim(),bCln=bRaw.replace(/战马牧场(?:\s*[×xX*]\s*\d+)?|牧马场/g,'');
bL.forEach(function(bd){
var src=bd[0]==='pasture'?bCln:bRaw;
var m1=src.match(new RegExp(bd[1]+'(?:\\s*Lv\\.?\\s*(\\d+))?\\s*[×xX*]\\s*(\\d+)','i'));
if(m1){if(m1[1])bldLvs[bd[0]]=Math.max(1,Math.min(3,parseInt(m1[1],10)));blds[bd[0]]=parseInt(m1[2],10);}
else{var m2=src.match(new RegExp(bd[1]+'(?:\\s*Lv\\.?\\s*(\\d+))?','i'));if(m2){if(m2[1])bldLvs[bd[0]]=Math.max(1,Math.min(3,parseInt(m2[1],10)));blds[bd[0]]=1;}else if(bd[4].test(src)){var km=src.match(new RegExp('(?:'+bd[4].source+')(?:\\s*Lv\\.?\\s*(\\d+))?(?:\\s*[×xX*]\\s*(\\d+))?','i'));if(km&&km[1])bldLvs[bd[0]]=Math.max(1,Math.min(3,parseInt(km[1],10)));blds[bd[0]]=(km&&km[2])?parseInt(km[2],10):1;}}
});
}
else if(/^(?:内法|自治法|血律|商规|巢律|船规|旗帜|港规)[：:]/.test(sg)){
sg.replace(/^[^：:]+[：:]/,'').split(/[、,，;；]/).forEach(function(tk){tk=tk.trim();var mf=stdL.find(function(sn){return tk.indexOf(sn)!==-1;});if(mf&&laws.indexOf(mf)===-1)laws.push(mf);});
}
}
if(!Object.keys(blds).length){if(kind==='prt'){blds.pier=1;blds.tavern=1;}else if(kind==='est'){blds.farm=2;blds.horse=1;}else if(kind==='free'){blds.farm=2;blds.quarry=1;}else if(kind==='sea')blds.cargo=1;else if(kind==='bld'){blds.cellar=1;blds.bmanor=2;}else if(kind==='drg'){blds.hotspr=1;blds.dmarket=1;}else{blds.branch=1;blds.wagon=1;}}
lC.forEach(function(cat,ci){if(ci<3&&!cat.some(function(op){return laws.indexOf(op[0])!==-1;}))laws.push(ci===0&&cat[1]?cat[1][0]:cat[0][0]);});
var lawObjs=[];lC.forEach(function(cat){var f=cat.find(function(op){return laws.indexOf(op[0])!==-1;});if(f)lawObjs.push(f);});
var specM=lawObjs.some(function(l){return l[3];})?1.3:1.0;
var stf={};try{var cx0=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();var wk='eld_wh_v2_'+String((cx0&&cx0.chatId)||'def');var wAll=JSON.parse(topWin.localStorage.getItem(wk)||'null');if(wAll&&wAll.byAsset){var wa=wAll.byAsset[nm]||wAll.byAsset._default;if(wa&&wa.staff)stf=wa.staff;}}catch(e){}
var lvRM=[1,1,1.85,2.85],lvUM=[1,1,1.5,2.1],bldRev=0,bldUpk=0;
if(kind==='sea'){var sail=[4,4,8,16,28][aLv]||4,eff=Math.min(cannons,Math.max(0,Math.floor((pop-sail)/2)));bldRev+=Math.round(aLv*650+eff*120);bldUpk+=Math.round(pop*18+cannons*25);}
if(kind==='prt'){
var pAdd=(blds.pier||0)*4*Math.max(1,bldLvs.pier||1),wkS=([12,12,30,65,140][aLv]||12),trfV=tariff<=9?1.25:(tariff<=15?1.0:Math.max(0.45,1-(tariff-15)*0.045)),lhM=(blds.lighthouse||0)>0?1.20:1.0;
var _pWdr=/太古海神灯塔|深海珊瑚灯塔/.test(s);var eS=Math.max(2,Math.round((wkS+pAdd*2.5)*trfV*lhM*(_pWdr?1.35:1.0))),cM=((blds.customs||0)>0?1.15:1.0)*(_pWdr?1.20:1.0),smP=(tariff>=16&&!stf.drill)?0.85:1.0;
var tR=Math.round(eS*tariff*12*cM*smP),bR=Math.round(eS*18),dB=(stf.stew&&(blds.drydock||0)>0)?Math.round((blds.drydock||0)*185):0,mM=stf.acct?1.15:1.0;
bldRev+=Math.round((tR+bR)*mM)+dB;bldUpk+=([600,600,1500,3200,6500][aLv]||600);
}
bL.forEach(function(bd){var cnt=blds[bd[0]]||0;if(cnt<=0)return;var flv=Math.max(1,Math.min(3,bldLvs[bd[0]]||1));var r=Math.round(bd[2]*lvRM[flv])*cnt;if(bd[0]==='market')r=Math.round(r*(1+prosp/100));if((bd[0]==='vine'||bd[0]==='herb')&&specM>1)r=Math.round(r*specM);bldRev+=r;bldUpk+=Math.round(bd[3]*lvUM[flv])*cnt;});
var morM=morale>=90?1.25:(morale>=70?1.10:(morale>=40?1.0:(morale>=20?0.70:0)));
var revM=morM*tRevM,upkM=1.0;lawObjs.forEach(function(l){revM*=l[1];upkM*=l[2];});
var stfRM=(kind==='prt')?1.0:((stf.acct||stf.helm)?1.12:1.0);
var proM=(kind==='bld')?1.0:((kind==='drg')?1.05:(prosp>=90?1.15:(prosp>=80?1.10:1.0)));
var zoneM=(kind==='est')?(/一等|圣都近郊|金鸢尾/.test(ps[0])?1.6:/二等|内环/.test(ps[0])?1.3:/三等|中环/.test(ps[0])?1.1:1.0):1.0;
var baseH=kind==='prt'?0:(pop*(kind==='est'?12:(kind==='shp'?25:15)));
var bizM=(kind==='shp'||kind==='sea'||kind==='prt')?(bizRep>=80?1.15:(bizRep>=50?1.08:1.0)):1.0;
var arr=Array.isArray(allRaw)?allRaw:[];
var hL=arr.some(function(x){return /(?:领民|采血领民|供血仆|龙威|自治法|自由自治领|自由王城|血律)[：:]/.test(String(x||''));});
var hS=arr.some(function(x){return /(?:雇员|商誉|商规)[：:]/.test(String(x||''));});
var hSea=arr.some(function(x){return /(?:船体|船员|船规)[：:]/.test(String(x||''));});
var hP=arr.some(function(x){return /(?:泊位|港誉|港建|港规)[：:]/.test(String(x||''));});
var synM=1.0;if(hL&&hS&&(kind==='est'||kind==='free'||kind==='drg'||kind==='bld'||kind==='shp'))synM*=1.15;if(hS&&hSea&&kind==='sea')synM*=1.20;if(hP&&hS&&(kind==='prt'||kind==='shp'))synM*=1.15;
var wdrM=1.0;if((kind==='est'&&/白百合星辉大圣堂/.test(s))||(kind==='free'&&/万族议会穹顶/.test(s))||(kind==='drg'&&/赤曜星辰龙殿/.test(s))||(kind==='bld'&&/永夜绯月圣殿/.test(s)))wdrM=1.20;else if((kind==='shp'&&/金秤圣贸总塔/.test(s))||(kind==='sea'&&/太古星帆核心/.test(s)))wdrM=1.25;
var _gB=(typeof _eldCalcGarrisonBonus==='function')?_eldCalcGarrisonBonus(nm,kind,stObj||topWin.__eldLastStatObj||null,stf):{garrM:1.0};
var _xmasSt=stObj||topWin.__eldLastStatObj||null;
var _xmasM=(kind==='shp'&&/12月(?:24|25)日/.test(String((_xmasSt&&_xmasSt.时间)||'')))?1.15:1.0;
var gRev=Math.round((baseH+bldRev)*zoneM*revM*stfRM*proM*bizM*synM*wdrM*_gB.garrM*_xmasM);
var gPay=(kind==='sea')?0:Math.round(guardN*(kind==='drg'?(6+guardLv*2):((kind==='est'||kind==='free')?(12+guardLv*4):(10+guardLv*5)))*upkM);
var mCost=Math.round(bldUpk*upkM);
var cTax=(kind==='free'||kind==='sea'||(kind==='prt'&&!isImpPort))?0:Math.round(gRev*(kind==='prt'?0.10:(isHoly?0.05:(kind==='est'?0.10:0.05))));
var gExp=gPay+mCost+cTax,nRev=gRev-gExp;
var str='入'+_eldFmtSil(gRev)+'-出'+_eldFmtSil(gExp)+'=净'+(nRev>=0?('+'+_eldFmtSil(nRev)):('-'+_eldFmtSil(Math.abs(nRev))));
return {name:nm,rawRev:rawRev,liveRev:str,changed:(!!rawRev&&rawRev!==str)};
}catch(e){return null;}
}

;(function(){
var K_AUTO='eld_fate_auto_v1',K_SLOTS='eld_fate_slots_v1',K_CHATS='eld_fate_chats_v1',MAX_CHATS=8;
var _wbCache={book:'',content:'',ts:0},_lastChatSig='';
function _store(){return topWin.localStorage;}
function _getCtx(){try{return topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();}catch(e){return null;}}
function _getCid(){var c=_getCtx();return String((c&&c.chatId)||'def');}
function _getChatLen(){var c=_getCtx();return (c&&Array.isArray(c.chat))?c.chat.length:0;}
function _nowStr(){var d=new Date();function p(n){return n<10?'0'+n:String(n);}return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes());}
function _isArchEnt(x){var nm=String((x&&(x.comment||x.name))||'');return nm==='[档案] 旅者初始设定'||nm.indexOf('旅者初始设定')!==-1||nm.indexOf('旅者初始档案')!==-1;}
function _summarizeWb(txt){
var s=String(txt||'').trim();if(!s)return '';
var nm=(s.match(/(?:姓名|旅者名|称呼)[：:]\s*([^\n\r|｜]+)/)||[])[1]||'';
var lv=(s.match(/(?:初始)?等级[：:]\s*([^\n\r|｜]+)/)||[])[1]||'';
var rc=(s.match(/(?:种族|血脉)[：:]\s*([^\n\r|｜]+)/)||[])[1]||'';
var jb=(s.match(/(?:初始)?职业[：:]\s*([^\n\r|｜]+)/)||[])[1]||'';
var out=[nm,lv,rc,jb].map(function(x){return String(x||'').trim();}).filter(Boolean).join(' · ');
return out||s.replace(/\s+/g,' ').slice(0,48);
}
function _getTh(){return topWin.TavernHelper||null;}
function _normEscTxt(s){
var t=String(s||'').trim();if(!t)return '';
if(t.indexOf('\\n')!==-1&&(t.match(/\n/g)||[]).length<3){
t=t.replace(/\\r\\n/g,'\n').replace(/\\n/g,'\n').replace(/\\t/g,'\t').replace(/\\"/g,'"');
}
return t.replace(/^["']+|["',]+$/g,function(m){return (m==='"'||m==="'")?'':m;}).trim();
}
function _patchArchEnt(ex,txt,cmt){
var o=Object.assign({},ex);
o.content=txt;
if('enabled' in o||!('disable' in o))o.enabled=true;
if('disable' in o)o.disable=false;
if(o.strategy&&typeof o.strategy==='object'){o.strategy=Object.assign({},o.strategy,{type:'constant',keys:[]});}
else{o.constant=true;o.type='constant';if('keys' in o)o.keys=[];if('key' in o)o.key=[];}
if(o.recursion&&typeof o.recursion==='object'){o.recursion=Object.assign({},o.recursion,{prevent_outgoing:true});}
else{o.prevent_recursion=true;o.preventRecursion=true;}
if(!o.comment&&!o.name){o.comment=cmt;o.name=cmt;}
return o;
}
async function _getEntriesAny(th,bk){
if(th&&typeof th.getWorldbook==='function'){try{var a=await th.getWorldbook(bk);if(Array.isArray(a))return a;}catch(e){}}
if(th&&typeof th.getLorebookEntries==='function'){try{var b=await th.getLorebookEntries(bk);if(Array.isArray(b))return b;}catch(e){}}
return null;
}
async function _getBooksList(th){
if(th&&typeof th.getWorldbookNames==='function'){try{var a=await th.getWorldbookNames();if(Array.isArray(a))return a;}catch(e){}}
if(th&&typeof th.getLorebooks==='function'){try{var b=await th.getLorebooks();if(Array.isArray(b))return b;}catch(e){}}
return [];
}
async function findBook(){
var th=_getTh(),bk='',allB=await _getBooksList(th);
try{if(th&&typeof th.getCharWorldbookNames==='function'){var cw=await th.getCharWorldbookNames('current');if(cw&&cw.primary)bk=cw.primary;}}catch(e){}
if(!bk){try{if(th&&typeof th.getCurrentCharPrimaryLorebook==='function')bk=(await th.getCurrentCharPrimaryLorebook())||'';}catch(e){}}
if(!bk){try{var cx=_getCtx();if(cx&&cx.characters&&cx.characterId!=null){var ch=cx.characters[cx.characterId];if(ch&&ch.data&&ch.data.extensions&&ch.data.extensions.world)bk=ch.data.extensions.world;}}catch(e){}}
if(bk&&allB.length&&allB.indexOf(bk)===-1)bk='';
if(!bk&&allB.length){
var cands=allB.filter(function(x){return typeof x==='string'&&x.indexOf('红玫瑰与白荆棘')!==-1;});
if(cands.length){cands.sort(function(a,b){return b.localeCompare(a,'zh');});bk=cands[0];}
}
return bk||'红玫瑰与白荆棘_世界书_V6.7.0完整版';
}
async function readWbArchive(force){
var now=Date.now();
if(!force&&_wbCache.ts&&now-_wbCache.ts<4000)return {book:_wbCache.book,content:_wbCache.content,summary:_summarizeWb(_wbCache.content)};
var th=_getTh(),bk=await findBook();
if(!th)return {book:bk,content:'',summary:''};
try{
var ls=await _getEntriesAny(th,bk);
var ex=Array.isArray(ls)?ls.find(_isArchEnt):null;
var c=(ex&&typeof ex.content==='string')?ex.content:'';
_wbCache={book:bk,content:c,ts:Date.now()};
return {book:bk,content:c,summary:_summarizeWb(c)};
}catch(e){return {book:bk,content:'',summary:''};}
}
async function writeWbArchive(contentStr){
var txt=_normEscTxt(contentStr);if(!txt)return {ok:false,msg:'存档内无世界书初始设定文本'};
var th=_getTh(),bk=await findBook();
if(!th)return {ok:false,msg:'未检测到酒馆助手世界书 API'};
var cmt='[档案] 旅者初始设定';
async function _verifySaved(){
var vr=await _getEntriesAny(th,bk);
var ve=Array.isArray(vr)?vr.find(_isArchEnt):null;
if(!ve||typeof ve.content!=='string')return false;
var okC=ve.content.trim()===txt.trim();
var okEn=(ve.enabled!==false&&ve.disable!==true);
return okC&&okEn;
}
try{
var ls=await _getEntriesAny(th,bk);
if(!Array.isArray(ls))return {ok:false,msg:'读取世界书「'+bk+'」失败（请确认该世界书已导入酒馆）'};
var ex=ls.find(_isArchEnt);
var errs=[];
if(ex){
var merged=_patchArchEnt(ex,txt,cmt);
if(typeof th.updateWorldbookWith==='function'){
try{await th.updateWorldbookWith(bk,function(ents){return ents.map(function(x){return (x.uid===ex.uid||_isArchEnt(x))?_patchArchEnt(x,txt,cmt):x;});});if(await _verifySaved()){_wbCache={book:bk,content:txt,ts:Date.now()};return {ok:true,book:bk};}}catch(e0){errs.push('uW:'+e0);}
}
if(typeof th.setLorebookEntries==='function'){
try{await th.setLorebookEntries(bk,[merged]);if(await _verifySaved()){_wbCache={book:bk,content:txt,ts:Date.now()};return {ok:true,book:bk};}}catch(e1){errs.push('sLE:'+e1);}
}
if(typeof th.updateLorebookEntriesWith==='function'){
try{await th.updateLorebookEntriesWith(bk,function(ents){return ents.map(function(x){return (x.uid===ex.uid||_isArchEnt(x))?_patchArchEnt(x,txt,cmt):x;});});if(await _verifySaved()){_wbCache={book:bk,content:txt,ts:Date.now()};return {ok:true,book:bk};}}catch(e2){errs.push('uLE:'+e2);}
}
if(typeof th.replaceWorldbook==='function'){
try{await th.replaceWorldbook(bk,ls.map(function(x){return (x.uid===ex.uid||_isArchEnt(x))?merged:x;}));if(await _verifySaved()){_wbCache={book:bk,content:txt,ts:Date.now()};return {ok:true,book:bk};}}catch(e3){errs.push('rW:'+e3);}
}
if(typeof th.replaceLorebookEntries==='function'){
try{await th.replaceLorebookEntries(bk,ls.map(function(x){return (x.uid===ex.uid||_isArchEnt(x))?merged:x;}));if(await _verifySaved()){_wbCache={book:bk,content:txt,ts:Date.now()};return {ok:true,book:bk};}}catch(e4){errs.push('rLE:'+e4);}
}
return {ok:false,msg:'写入后回读校验未生效（目标书：'+bk+(errs.length?'｜'+errs[0]:'')+'）'};
}else{
var sample=ls[0]||{},isV4=!!(sample&&(typeof sample.position==='object'||typeof sample.strategy==='object'));
var newEnt=isV4
?{name:cmt,enabled:true,strategy:{type:'constant',keys:[],keys_secondary:{logic:'and_any',keys:[]},scan_depth:'same_as_global'},position:{type:'before_character_definition',role:'system',depth:4,order:12},content:txt,probability:100,recursion:{prevent_incoming:false,prevent_outgoing:true,delay_until:null},effect:{sticky:null,cooldown:null,delay:null}}
:{comment:cmt,name:cmt,keys:[],key:[],content:txt,enabled:true,disable:false,constant:true,type:'constant',prevent_recursion:true,preventRecursion:true,position:'before_char',insertion_order:12,order:12};
if(typeof th.createWorldbookEntries==='function'){try{await th.createWorldbookEntries(bk,[newEnt]);if(await _verifySaved()){_wbCache={book:bk,content:txt,ts:Date.now()};return {ok:true,book:bk};}}catch(e5){errs.push('cW:'+e5);}}
if(typeof th.createLorebookEntries==='function'){try{await th.createLorebookEntries(bk,[newEnt]);if(await _verifySaved()){_wbCache={book:bk,content:txt,ts:Date.now()};return {ok:true,book:bk};}}catch(e6){errs.push('cLE:'+e6);}}
return {ok:false,msg:'创建世界书档案条目未生效（目标书：'+bk+'）'};
}
}catch(e){return {ok:false,msg:'写入失败：'+(e&&e.message?e.message:e)};}
}
function collectExtras(cid){
var c=cid||_getCid(),s=_store(),out={};
try{var w=JSON.parse(s.getItem('eld_wh_v2_'+c)||'null');if(w)out.wh=w;}catch(e){}
try{var ch=JSON.parse(s.getItem('eld_chron_'+c)||'null');if(Array.isArray(ch)&&ch.length)out.chron=ch;}catch(e){}
try{var rm=JSON.parse(s.getItem('eld_rumors_'+c)||'null');if(Array.isArray(rm)&&rm.length)out.rumors=rm;}catch(e){}
try{var pt=JSON.parse(s.getItem('eld_npc_portraits')||'null');if(pt&&Object.keys(pt).length)out.portraits=pt;}catch(e){}
try{var vst=s.getItem('eld_vn_style');if(vst)out.vnStyle=vst;}catch(e){}
try{var vpn=JSON.parse(s.getItem('eld_vn_pins')||'null');if(vpn&&Object.keys(vpn).length)out.vnPins=vpn;}catch(e){}
return out;
}
function restoreExtras(extras){
if(!extras||typeof extras!=='object')return [];
var c=_getCid(),s=_store(),done=[];
try{if(extras.wh){s.setItem('eld_wh_v2_'+c,JSON.stringify(extras.wh));done.push('双仓与委任');}}catch(e){}
try{if(Array.isArray(extras.chron)&&extras.chron.length){s.setItem('eld_chron_'+c,JSON.stringify(extras.chron));done.push('编年史('+extras.chron.length+'条)');}}catch(e){}
try{if(Array.isArray(extras.rumors)&&extras.rumors.length){s.setItem('eld_rumors_'+c,JSON.stringify(extras.rumors));done.push('风闻录('+extras.rumors.length+'条)');}}catch(e){}
try{if(extras.portraits&&typeof extras.portraits==='object'&&Object.keys(extras.portraits).length){var curP=JSON.parse(s.getItem('eld_npc_portraits')||'{}');s.setItem('eld_npc_portraits',JSON.stringify(Object.assign({},curP,extras.portraits)));done.push('自定义立绘');}}catch(e){}
try{if(extras.vnStyle==='nai5b'||extras.vnStyle==='nai5'||extras.vnStyle==='nai45'||extras.vnStyle==='rand'){s.setItem('eld_vn_style',extras.vnStyle);done.push('画风偏好');}}catch(e){}
try{if(extras.vnPins&&typeof extras.vnPins==='object'&&Object.keys(extras.vnPins).length){var curPn=JSON.parse(s.getItem('eld_vn_pins')||'{}');s.setItem('eld_vn_pins',JSON.stringify(Object.assign({},curPn,extras.vnPins)));done.push('常用立绘锁定');}}catch(e){}
return done;
}
function loadAuto(){try{return JSON.parse(_store().getItem(K_AUTO)||'null');}catch(e){return null;}}
function saveAuto(obj){try{_store().setItem(K_AUTO,JSON.stringify(obj));}catch(e){}}
function loadSlots(){try{var a=JSON.parse(_store().getItem(K_SLOTS)||'[]');if(Array.isArray(a)&&a.length===4)return a;}catch(e){}return [null,null,null,null];}
function saveSlots(a){try{_store().setItem(K_SLOTS,JSON.stringify(a));}catch(e){}}
function loadChats(){try{var a=JSON.parse(_store().getItem(K_CHATS)||'[]');return Array.isArray(a)?a:[];}catch(e){return [];}}
function saveChats(a){try{_store().setItem(K_CHATS,JSON.stringify(a.slice(0,MAX_CHATS)));}catch(e){}}
function _getLatestPanelTxt(){
try{
var cx=_getCtx();
if(cx&&Array.isArray(cx.chat)){
for(var i=cx.chat.length-1;i>=Math.max(0,cx.chat.length-15);i--){
var m=cx.chat[i]&&cx.chat[i].mes;
if(typeof m==='string'&&m.indexOf('[StatusPanel]')!==-1){
var mm=m.match(/\[StatusPanel\][\s\S]*?\[\/StatusPanel\]/i);
if(mm)return mm[0];
}
}
}
}catch(e){}
return '';
}
function _buildPanelFromStat(st){
if(!st)return '';
var spO='['+'StatusPanel]',spC='['+'/StatusPanel]';
var w=st.财富||{金币:0,银币:0},rep=st.声望||{人族:0,龙族:0,魔族:0,商界:0};
var hp=st.生命||{当前:100,上限:100},mp=st.魔力||{当前:15,上限:15};
var arrS=function(a,sep,empty){return (Array.isArray(a)&&a.length)?a.join(sep):(empty||'无');};
return [
spO,
'等级：Lv.'+(st.等级||1)+' · '+(st.种族||'纯血人族')+' · '+(st.职业||'未认证'),
'爵位：'+(st.爵位||'无'),
'生命：'+(hp.当前!=null?hp.当前:100)+' / '+(hp.上限!=null?hp.上限:100),
'魔力：'+(mp.当前!=null?mp.当前:15)+' / '+(mp.上限!=null?mp.上限:15),
'经验：'+(st.经验||0)+' / '+(st.升级所需||10),
'武器：'+(st.武器||'空手'),
'防具：'+(st.防具||'无'),
'马铠：'+(st.马铠||'无'),
'饰品：'+(st.饰品||'无'),
'技能：'+arrS(st.技能,'、','【基础】全力挥击(3MP)'),
'专长：'+arrS(st.专长,'、','无'),
'副职：'+arrS(st.副职,'、','无'),
'财富：'+(w.金币||0)+'金 '+(w.银币||0)+'银',
'声望：人族 '+(rep.人族||0)+'｜龙族 '+(rep.龙族||0)+'｜魔族 '+(rep.魔族||0)+'｜商界 '+(rep.商界||0),
'状态：'+(st.状态||'健康'),
'所在：'+(st.所在地||'罗布尔 · 南门'),
'时间：'+(st.时间||'银辉纪元412年11月7日(周日) · 17:40 · 晴'),
'行囊：'+arrS(st.随身物品,'、','空'),
'不动资产：'+arrS(st.不动资产,'；','无'),
'邻领：'+arrS(st.邻领,'；','无'),
'伴侣：'+arrS(st.伴侣,'；','无'),
'队友：'+arrS(st.队友,'；','无'),
'仆从：'+arrS(st.仆从,'；','无'),
'奴隶：'+arrS(st.奴隶,'；','无'),
'坐骑：'+arrS(st.坐骑,'；','无'),
'灵体：'+arrS(st.灵体,'；','无'),
'在场人物：'+arrS(st.在场人物,'、','无'),
'任务：'+arrS(st.任务,'；','无'),
spC
].join('\n');
}
async function snapshotCurrentChat(force){
try{
if(!isCurrentCard())return null;
var cid=_getCid(),chatLen=_getChatLen(),st=getLatestStat();
if(!st||!st.等级)return null;
var panelTxt=_getLatestPanelTxt();
if(chatLen<=1&&!panelTxt)return null;
var sig=cid+'|'+st.等级+'|'+(st.所在地||'')+'|'+(st.时间||'')+'|'+(st.生命&&st.生命.当前)+'|'+(st.财富&&st.财富.金币)+'|'+(Array.isArray(st.不动资产)?st.不动资产.length:0)+'|'+chatLen;
if(!force&&sig===_lastChatSig)return null;
_lastChatSig=sig;
var wbInfo=await readWbArchive(!!force);
var pNm='';
try{pNm=_store().getItem('eld_player_name_'+cid)||'';}catch(e){}
if(!pNm&&wbInfo.content){var mN=wbInfo.content.match(/(?:姓名|旅者名|称呼)[：:]\s*([^\n\r|｜（(]+)/);if(mN)pNm=mN[1].trim();}
if(!pNm){var uEl=doc.querySelector('#chat .mes[is_user="true"] .name_text');if(uEl&&uEl.textContent)pNm=uEl.textContent.trim();}
var list=loadChats();
var old=list.find(function(x){return x&&x.chatId===cid;});
var useWb=wbInfo.content||(old&&old.wbContent)||'';
var rec={
type:'eld_fate_slot_v1',
chatId:cid,
name:pNm||('旅者 · '+cid.slice(0,14)),
summary:'Lv.'+(st.等级||1)+' · '+(st.种族||'纯血人族')+' · '+(st.职业||'未认证')+' · '+(st.所在地||'艾尔德兰'),
lv:st.等级||1,race:st.种族||'纯血人族',job:st.职业||'未认证',loc:st.所在地||'',
ts:_nowStr(),
wbContent:useWb,
panelText:panelTxt||_buildPanelFromStat(st),
statObj:st,
extras:collectExtras(cid)
};
list=list.filter(function(x){return x&&x.chatId!==cid;});
list.unshift(rec);
saveChats(list);
return rec;
}catch(e){return null;}
}
async function resumeOnFloor0(item){
if(_getChatLen()>1)return {ok:false,msg:'当前聊天已有对话楼层，为防误覆盖已锁定不修改聊天记录'};
var th=_getTh();
if(!th||typeof th.setChatMessages!=='function')return {ok:false,msg:'未检测到酒馆助手 setChatMessages 接口'};
var panelStr=_cleanPanelStr((item&&item.panelText)||'')||_buildPanelFromStat(item&&item.statObj);
if(panelStr&&panelStr.indexOf('\\n')!==-1)panelStr=_cleanPanelStr(panelStr);
if(item&&item.statObj&&(!panelStr||!/\[StatusPanel\]\n/.test(panelStr)))panelStr=_buildPanelFromStat(item.statObj);
if(!panelStr&&item&&item.wbContent){
var gA=function(re,def){var m=item.wbContent.match(re);return m&&m[1]?m[1].trim():def;};
var lvR=Math.max(1,parseInt(gA(/初始等级[：:]\s*Lv\.?\s*(\d+)/i,'1'),10)||1);
var rcR=gA(/种族血脉[：:]\s*([^\n\r]+)/,'纯血人族');
var jbR=gA(/(?:认证职业|初始职业)[：:]\s*([^｜|\n\r]+)/,'未认证');
var hpR=parseInt(gA(/生命上限[：:]\s*(\d+)/,'0'),10)||0;
var mpR=parseInt(gA(/魔力上限[：:]\s*(\d+)/,'0'),10)||0;
var skRaw=gA(/初始技能[：:]\s*([^\n\r]+)/,'');
var skArr=skRaw?skRaw.split(/[、,，]/).map(function(x){return x.trim();}).filter(Boolean):['【基础】全力挥击(3MP)'];
var ftRaw=gA(/先天资质与专长[：:]\s*([^\n\r]+)/,'').replace(/无（[^）]*）/,'无');
var ftArr=(ftRaw&&ftRaw!=='无')?ftRaw.split(/[、,，]/).map(function(x){return x.trim();}).filter(Boolean):[];
var crRaw=gA(/工艺副职[^：:]*[：:]\s*([^｜|\n\r]+)/,'');
var crArr=(crRaw&&crRaw!=='无')?crRaw.split(/[、,，]/).map(function(x){return x.trim();}).filter(Boolean):[];
var gR=parseInt(gA(/初始财富[：:]\s*(\d+)\s*金/,'0'),10)||0;
var sR=parseInt(gA(/初始财富[：:]\s*\d+\s*金\s*(\d+)\s*银/,'0'),10)||0;
var rpH=parseInt(gA(/人族(?:【[^】]*?\(|\s*)([+-]?\d+)/,'0'),10)||0;
var rpD=parseInt(gA(/龙族(?:【[^】]*?\(|\s*)([+-]?\d+)/,'0'),10)||0;
var rpM=parseInt(gA(/魔族(?:【[^】]*?\(|\s*)([+-]?\d+)/,'0'),10)||0;
var rpC=parseInt(gA(/商界(?:【[^】]*?\(|\s*)([+-]?\d+)/,'0'),10)||0;
var startRaw=gA(/降临起点[：:]\s*([^\n\r]+)/,'');
var locR=gA(/开局地点[：:]\s*([^｜|\n\r]+)/,'');
var tmR=gA(/开局时间[：:]\s*([^\n\r]+)/,'');
if(startRaw){var _sm=startRaw.match(/^(.+?)[（(](银辉纪元[^）)]+)[）)]$/);if(_sm){if(!locR)locR=_sm[1].trim();if(!tmR)tmR=_sm[2].trim();}else if(!locR)locR=startRaw;}
var _isDbl=/辉金霜焰|雷炎熔穹|极夜冰雷/.test(rcR),_isAb=/深渊魔龙|堕落魔龙/.test(rcR),_jbB=jbR.replace(/[（(][^）)]*[）)]/g,'').trim();
var _xpMul=(_jbB==='圣·龙骑士'||(_jbB==='圣·龙之子'&&(_isDbl||_isAb)))?40:((/^圣·/.test(_jbB)||_isAb)?30:(_isDbl?25:((_jbB==='龙骑士'||_jbB==='龙之子')?20:10)));
var _stRec={等级:lvR,经验:0,升级所需:lvR*lvR*_xpMul,生命:hpR>0?{当前:hpR,上限:hpR}:{当前:100,上限:100},魔力:mpR>0?{当前:mpR,上限:mpR}:{当前:15,上限:15},种族:rcR,职业:jbR,爵位:gA(/(?:爵位尊位|初始爵位)[：:]\s*([^｜|\n\r]+)/,'无'),武器:gA(/初始武器[：:]\s*([^｜|\n\r]+)/,'空手'),防具:gA(/初始防具[：:]\s*([^｜|\n\r]+)/,'无'),马铠:gA(/专属马铠[：:]\s*([^｜|\n\r]+)/,'无'),饰品:gA(/初始饰品[：:]\s*([^｜|\n\r]+)/,'无'),技能:skArr,专长:ftArr,副职:crArr,财富:{金币:gR,银币:sR},声望:{人族:rpH,龙族:rpD,魔族:rpM,商界:rpC},所在地:locR||'罗布尔 · 南门',时间:tmR||'银辉纪元412年11月7日(周日) · 17:40 · 晴'};
panelStr=_buildPanelFromStat(_stRec);
}
if(!panelStr)return {ok:false,msg:'该槽位仅含开局表单模板，请点击「📝 填回表单」再降临'};
var initObj=Object.assign({"$meta":{"strictSet":true}},(item&&item.statObj)||{});
var ivO='<'+'Initvar>',ivC='<'+'/Initvar>';
var rMsg='✦ **【跨卡旧档一键续玩 · 已对齐世界书并还原本地数据】**\n\n时光在星盘微光中无缝衔接，你带着既有记忆、羁绊与行囊重返艾尔德兰大陆。\n\n*（请直接输入你的下一步行动或承接上一话剧情，叙事者将严格遵照世界书「[档案] 旅者初始设定」与下方状态栏继续展开。）*\n\n'+panelStr+(item&&item.statObj?('\n\n'+ivO+'\n'+JSON.stringify(initObj,null,2)+'\n'+ivC):'');
try{var mvu=topWin.Mvu;if(mvu&&typeof mvu.replaceMvuData==='function'&&item&&item.statObj)await mvu.replaceMvuData({stat_data:initObj},{type:'message',message_id:0});}catch(e){}
await th.setChatMessages([{message_id:0,message:rMsg}],{refresh:'affected'});
if(typeof topWin.__eldCoreScan==='function')[220,750,1500].forEach(function(ms){topWin.setTimeout(topWin.__eldCoreScan,ms);});
return {ok:true};
}
function _cleanPanelStr(rawP){
var t=String(rawP||'').trim();if(!t)return '';
if(t.indexOf('\\n')!==-1){
t=t.replace(/\\r\\n/g,'\n').replace(/\\n/g,'\n').replace(/\\t/g,'\t').replace(/\\"/g,'"').replace(/\\\\/g,'\\');
}
t=t.replace(/\r\n/g,'\n').replace(/\r/g,'\n');
var m=t.match(/\[StatusPanel\][\s\S]*?\[\/StatusPanel\]/i);
return m?m[0]:t;
}
function parseImport(raw){
var s=String(raw||'').trim();if(!s)return null;
try{
var j=JSON.parse(s);
if(j&&j.type==='eld_fate_bundle_v1')return {kind:'bundle',bundle:j};
if(j&&j.entries&&typeof j.entries==='object'){
var ek=Object.keys(j.entries),e0=ek.length?j.entries[ek[0]]:null;
if(e0&&typeof e0.content==='string'){
var w0=_normEscTxt(e0.content);
return {kind:'slot',slot:{type:'eld_fate_slot_v1',name:(_summarizeWb(w0)||'世界书条目').slice(0,28),summary:_summarizeWb(w0)||'世界书初始设定',ts:_nowStr(),form:null,wbContent:w0,panelText:'',statObj:null,extras:null}};
}
}
if(j&&(j.type==='eld_fate_slot_v1'||j.form||j.data||j.wbContent||j.content||j.panelText||j.latestPanel||j.statObj||j.latestStat)){
var ex=j.extras||{};
if(!ex.wh&&j.wh)ex.wh=j.wh;
if(!ex.chron&&j.chron)ex.chron=j.chron;
if(!ex.rumors&&j.rumors)ex.rumors=j.rumors;
if(!ex.portraits&&j.portraits)ex.portraits=j.portraits;
if(!ex.vnStyle&&j.vnStyle)ex.vnStyle=j.vnStyle;
if(!ex.vnPins&&j.vnPins)ex.vnPins=j.vnPins;
var wbTxt=_normEscTxt(j.wbContent||j.content||'');
var stO=j.statObj||j.latestStat||null;
var pTxt=_cleanPanelStr(j.panelText||j.latestPanel||'')||(stO?_buildPanelFromStat(stO):'');
return {
kind:'slot',
slot:{
type:'eld_fate_slot_v1',
name:j.name||(_summarizeWb(wbTxt)||'导入存档').slice(0,28),
summary:j.summary||_summarizeWb(wbTxt)||(stO?('Lv.'+(stO.等级||1)+' · '+(stO.种族||'')+' · '+(stO.职业||'')):'导入存档'),
ts:j.ts||_nowStr(),
form:j.form||j.data||null,
wbContent:wbTxt,
panelText:pTxt,
statObj:stO,
extras:Object.keys(ex).length?ex:null
}
};
}
}catch(e){}
if(s.indexOf('\n')!==-1&&s.charAt(0)==='{'){
var jlines=s.split(/\r?\n/).reverse(),jlPanel='',jlNm='';
for(var li=0;li<jlines.length;li++){
var lt=jlines[li].trim();if(!lt||lt.charAt(0)!=='{')continue;
try{var lo=JSON.parse(lt);if(lo&&typeof lo.mes==='string'&&lo.mes.indexOf('[StatusPanel]')!==-1){jlPanel=_cleanPanelStr(lo.mes);jlNm=lo.name||'聊天记录导入';break;}}catch(eL){}
}
if(jlPanel){
return {kind:'slot',slot:{type:'eld_fate_slot_v1',name:String(jlNm||'JSONL聊天导入').slice(0,28),summary:'从 .jsonl 聊天记录提取最新状态栏',ts:_nowStr(),form:null,wbContent:'',panelText:jlPanel,statObj:null,extras:null}};
}
}
var spM=s.match(/\[StatusPanel\][\s\S]*?\[\/StatusPanel\]/i);
var cleanSp=spM?_cleanPanelStr(spM[0]):'';
if(cleanSp&&s.length-spM[0].length<40){
return {kind:'slot',slot:{type:'eld_fate_slot_v1',name:'粘贴状态栏进度',summary:'含最新状态栏进度',ts:_nowStr(),form:null,wbContent:'',panelText:cleanSp,statObj:null,extras:null}};
}
var cleanWb=_normEscTxt(s);
return {kind:'slot',slot:{type:'eld_fate_slot_v1',name:(_summarizeWb(cleanWb)||'导入世界书档案').slice(0,28),summary:_summarizeWb(cleanWb)||'世界书初始设定纯文本',ts:_nowStr(),form:null,wbContent:cleanWb,panelText:cleanSp,statObj:null,extras:null}};
}
function _dlJson(filename,obj){
var txt=JSON.stringify(obj,null,2);
try{
var bl=new Blob([txt],{type:'application/json;charset=utf-8'});
var a=doc.createElement('a');a.href=URL.createObjectURL(bl);a.download=filename;
doc.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},800);
}catch(e){}
return txt;
}
function _itemTags(it){
var t=[];
if(it&&(it.form||it.data))t.push('📝 捏人表单');
if(it&&it.wbContent)t.push('📖 初始设定');
if(it&&(it.panelText||it.statObj))t.push('⏳ 进度快照');
if(it&&it.extras&&(it.extras.wh||(it.extras.chron&&it.extras.chron.length)||(it.extras.rumors&&it.extras.rumors.length)))t.push('📦 双仓/编年史');
return t.map(function(x){return '<span class="eld-fv-tag">'+x+'</span>';}).join('');
}
function openDrawer(opts){
opts=opts||{};
var old=doc.getElementById('eld-fv-ov');if(old)old.remove();
var curCid=_getCid(),chatLen=_getChatLen(),fromCre=!!opts.fromCreator;
var tab=opts.tab||(fromCre?'slots':'chats'),selSlot=0,wbState={book:'',content:'',summary:''},msgTxt='';
var ov=doc.createElement('div');ov.id='eld-fv-ov';ov.className='eld-fv-ov';ov.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100%;height:100dvh;margin:0;z-index:2147483645;background:rgba(5,7,12,0.84);display:flex;align-items:flex-start;justify-content:center;padding:58px 10px 20px;box-sizing:border-box;overflow:hidden;';
function setMsg(t,err){msgTxt=t;var m=ov.querySelector('#eldFvMsg');if(m){m.style.color=err?'#ff9a8b':'#9be0a8';m.textContent=t;}}
async function doOneClickImport(item,isFloor0Allowed){
if(!item){setMsg('⚠️ 该槽位为空',true);return;}
var logs=[];
if(item.wbContent){
var wr=await writeWbArchive(item.wbContent);
if(wr.ok){logs.push('已直写世界书「'+wr.book+'」');wbState=await readWbArchive(true);}
else logs.push('世界书未写入('+wr.msg+')');
}
if(item.extras){
var ed=restoreExtras(item.extras);
if(ed.length)logs.push('已还原'+ed.join('、'));
}
if(isFloor0Allowed&&chatLen<=1&&(item.panelText||item.statObj)){
var rr=await resumeOnFloor0(item);
if(rr.ok){ov.remove();return;}
else logs.push(rr.msg);
}else if(chatLen>1){
logs.push('已保护现有 '+chatLen+' 楼聊天记录未改动');
}
draw();
setMsg(logs.length?('✅ 一键全导入完成：'+logs.join(' ｜ ')):'⚠️ 该档案不含世界书或进度数据',!logs.length);
}
function draw(){
var chats=loadChats(),au=loadAuto(),slots=loadSlots();
var curChatRec=chats.find(function(x){return x&&x.chatId===curCid;});
var wbMismatch=!!(chatLen>1&&curChatRec&&curChatRec.wbContent&&curChatRec.wbContent.trim()!==(wbState.content||'').trim());
var wbBarH='<div class="eld-fv-wb">'
+'<span>📖 当前世界书人设：'+(wbState.summary?('<b style="color:#ffe699;">'+esc(wbState.summary)+'</b>'):'<span style="color:#ffae9b;">暂无「旅者初始设定」</span>')+'</span>'
+(wbMismatch?'<button type="button" class="eld-fv-btn pri" data-fv="align-wb">🔄 一键对齐本档人设</button>':'')
+'</div>';
var bodyH='';
if(tab==='chats'){
bodyH+='<div class="eld-fv-sec">按聊天 ID 独立隔离 · 最近 '+chats.length+'/'+MAX_CHATS+' 档（绝不互覆盖）</div>';
if(!chats.length){
bodyH+='<div class="eld-fv-card"><div class="eld-fv-meta">暂无本机聊天进度记录——进入任意聊天推进剧情后会自动按聊天 ID 独立留档，亦可点下方按钮立即快照。</div></div>';
}else{
bodyH+=chats.map(function(c,idx){
var isCur=c.chatId===curCid;
var impLbl=chatLen<=1?'⚡ 一键全导入并续玩':'⚡ 一键全导入(写世界书+双仓)';
return '<div class="eld-fv-card'+(isCur?' cur':'')+'">'
+'<div class="eld-fv-ctop"><span class="eld-fv-cn">'+esc(c.name)+'</span><span class="eld-fv-pill'+(isCur?' ok':'')+'">'+(isCur?'当前聊天':'历史档 #'+(idx+1))+'</span></div>'
+'<div class="eld-fv-meta">'+esc(c.summary)+' &nbsp;·&nbsp; '+esc(c.ts)+'</div>'
+'<div class="eld-fv-tags">'+_itemTags(c)+'</div>'
+'<div class="eld-fv-acts">'
+'<button type="button" class="eld-fv-btn pri" data-fv="imp-chat" data-i="'+idx+'">'+impLbl+'</button>'
+(c.wbContent?'<button type="button" class="eld-fv-btn" data-fv="wb-chat" data-i="'+idx+'">📖 仅写世界书</button>':'')
+'<button type="button" class="eld-fv-btn dim" data-fv="pin-chat" data-i="'+idx+'">💾 存入槽位'+(selSlot+1)+'</button>'
+'<button type="button" class="eld-fv-btn dim" data-fv="exp-chat" data-i="'+idx+'">📤 导出</button>'
+'<button type="button" class="eld-fv-btn dim" data-fv="del-chat" data-i="'+idx+'">🗑️</button>'
+'</div></div>';
}).join('');
}
if(chatLen>1)bodyH+='<button type="button" class="eld-fv-btn full" data-fv="snap-now">🔄 立即刷新当前聊天本机快照</button>';
}else if(tab==='slots'){
bodyH+='<div class="eld-fv-card">'
+'<div class="eld-fv-ctop"><span class="eld-fv-cn">上次开局</span><span class="eld-fv-pill">自动模板</span></div>'
+(au?('<div class="eld-fv-meta">'+esc(au.summary)+' &nbsp; '+esc(au.ts||'')+'</div><div class="eld-fv-tags">'+_itemTags(au)+'</div><div class="eld-fv-acts">'
+(fromCre?'<button type="button" class="eld-fv-btn pri" data-fv="fill-auto">📝 填回表单</button>':'')
+(au.wbContent?'<button type="button" class="eld-fv-btn" data-fv="wb-auto">📖 仅写世界书</button>':'')
+'<button type="button" class="eld-fv-btn dim" data-fv="exp-auto">📤 导出</button>'
+'<button type="button" class="eld-fv-btn dim" data-fv="del-auto">删除</button></div>')
:'<div class="eld-fv-meta">暂无记录——点击「铭刻档案并降临」后自动保存开局表单与初始设定于此（日常聊天绝不覆盖）。</div>')
+'</div>';
bodyH+='<div class="eld-fv-sec">用户保存槽位（点击选中目标槽位 · 永久锁定不自动覆盖）</div>';
bodyH+=slots.map(function(s,idx){
return '<div class="eld-fv-card'+(selSlot===idx?' sel':'')+'" data-fv-sel="'+idx+'">'
+'<div class="eld-fv-ctop"><span class="eld-fv-cn">'+(s?esc(s.name):('自定义槽位 '+(idx+1)))+'</span><span class="eld-fv-pill">用户保存</span></div>'
+'<div class="eld-fv-meta">'+(s?(esc(s.summary)+' &nbsp; '+esc(s.ts||'')):'空槽位，可保存当前捏人表单或当前聊天完整进度。')+'</div>'
+(s?('<div class="eld-fv-tags">'+_itemTags(s)+'</div><div class="eld-fv-acts">'
+(fromCre&&(s.form||s.data)?'<button type="button" class="eld-fv-btn pri" data-fv="fill-slot" data-i="'+idx+'">📝 填回表单</button>':'')
+((s.wbContent||s.panelText||s.statObj||s.extras)?'<button type="button" class="eld-fv-btn pri" data-fv="imp-slot" data-i="'+idx+'">⚡ 一键全导入</button>':'')
+'<button type="button" class="eld-fv-btn dim" data-fv="exp-slot" data-i="'+idx+'">📤 导出</button>'
+'<button type="button" class="eld-fv-btn dim" data-fv="del-slot" data-i="'+idx+'">删除</button></div>'):'')
+'</div>';
}).join('');
if(fromCre){
bodyH+='<button type="button" class="eld-fv-btn full" data-fv="save-cre-slot">💾 保存当前编辑到所选槽位（槽位 '+(selSlot+1)+'）</button>';
bodyH+='<button type="button" class="eld-fv-btn dim full" data-fv="reset-cre">↺ 重置捏人表单为默认</button>';
}else{
bodyH+='<button type="button" class="eld-fv-btn full" data-fv="save-chat-slot">💾 保存当前聊天进度与世界书设定到所选槽位（槽位 '+(selSlot+1)+'）</button>';
}
}else{
bodyH+='<div class="eld-fv-sec">跨设备 / 清浏览器站点数据前冷备导出</div>';
bodyH+='<div class="eld-fv-acts">'
+'<button type="button" class="eld-fv-btn pri" data-fv="exp-cur-pkg">📤 导出当前存档 (.json)</button>'
+'<button type="button" class="eld-fv-btn" data-fv="exp-all-bundle">📦 导出全量冷备 (含全部槽位与近期档)</button>'
+'</div>';
bodyH+='<div class="eld-fv-sec">一键导入冷备文件 / 旧版档案 JSON / 纯文本设定</div>';
bodyH+='<div class="eld-fv-acts">'
+'<button type="button" class="eld-fv-btn" data-fv="pick-file">📂 选择 .json / .txt 文件</button>'
+'<input type="file" id="eldFvFile" accept=".json,.jsonl,.txt" style="display:none;">'
+'<button type="button" class="eld-fv-btn dim" data-fv="copy-ta">📋 复制文本框内容</button>'
+'</div>';
bodyH+='<textarea id="eldFvTa" class="eld-fv-ta" rows="4" placeholder="选择文件自动填入，或直接粘贴 V6.4–V6.6 导出的存档 JSON / 世界书初始设定文本..."></textarea>';
bodyH+='<div style="display:flex;gap:8px;flex-wrap:wrap;font-size:10px;color:#d6c69c;align-items:center;">'
+'<label><input type="checkbox" id="eldFvChkSlot" checked> 存入自定义槽位 '+(selSlot+1)+'</label>'
+'<label><input type="checkbox" id="eldFvChkWb" checked> 直写当前世界书</label>'
+'<label><input type="checkbox" id="eldFvChkEx" checked> 还原双仓/编年史</label>'
+(fromCre?'<label><input type="checkbox" id="eldFvChkForm" checked> 回填表单</label>':'')
+'</div>';
bodyH+='<button type="button" class="eld-fv-btn pri full" data-fv="do-file-imp">⚡ 一键执行全导入（兼容新旧版全部存档格式）</button>';
}
ov.innerHTML='<div class="eld-fv-box">'
+'<div class="eld-fv-hd"><div><div class="eld-fv-tt">◆ 命途存档与跨卡迁移中心</div><div class="eld-fv-sub">多聊天独立隔离 · 世界书对齐 · 一键全导入</div></div><button type="button" class="eld-fv-x" data-fv="close">✕</button></div>'
+wbBarH
+'<div class="eld-fv-tabs">'
+'<button type="button" class="eld-fv-tab'+(tab==='chats'?' act':'')+'" data-fv-tab="chats">📂 近期聊天('+chats.length+')</button>'
+'<button type="button" class="eld-fv-tab'+(tab==='slots'?' act':'')+'" data-fv-tab="slots">💎 模板与固定槽</button>'
+'<button type="button" class="eld-fv-tab'+(tab==='file'?' act':'')+'" data-fv-tab="file">📦 文件备份/导入</button>'
+'</div>'
+'<div class="eld-fv-body">'+bodyH+'</div>'
+'<div class="eld-fv-msg" id="eldFvMsg">'+esc(msgTxt||'💡 提示：同设备换卡直接在此读取；清理浏览器时请勿勾选「网站数据」，换设备请用「文件备份」。')+'</div>'
+'<div class="eld-fv-ft"><span>当前模式：'+(chatLen>1?('对话中('+chatLen+'楼 · 已锁楼层防误覆写)'):'0号楼开局')+'</span><button type="button" class="eld-fv-btn dim" data-fv="close">关闭</button></div>'
+'</div>';
var fi=ov.querySelector('#eldFvFile');
if(fi)fi.onchange=function(){
var f=fi.files&&fi.files[0];if(!f)return;
var rd=new FileReader();rd.onload=function(){var ta=ov.querySelector('#eldFvTa');if(ta)ta.value=String(rd.result||'');setMsg('✅ 已载入文件「'+f.name+'」，点击下方「⚡ 一键执行全导入」即可！');};
rd.readAsText(f,'utf-8');
};
}
draw();
doc.body.appendChild(ov);
readWbArchive(true).then(function(w){wbState=w;draw();});
ov.addEventListener('click',async function(ev){
if(ev.target===ov){ov.remove();return;}
var tb=ev.target.closest&&ev.target.closest('[data-fv-tab]');
if(tb){tab=tb.getAttribute('data-fv-tab');draw();return;}
var actEl=ev.target.closest&&ev.target.closest('[data-fv]');
if(actEl){
var act=actEl.getAttribute('data-fv'),idx=parseInt(actEl.getAttribute('data-i'),10);
if(act==='close'){ov.remove();return;}
if(act==='align-wb'){
var cRec=loadChats().find(function(x){return x&&x.chatId===curCid;});
if(cRec&&cRec.wbContent){var wr0=await writeWbArchive(cRec.wbContent);wbState=await readWbArchive(true);draw();setMsg(wr0.ok?'✅ 已将本聊天人设对齐写入世界书「'+wr0.book+'」':'⚠️ '+wr0.msg,!wr0.ok);}
return;
}
if(act==='snap-now'){var sn=await snapshotCurrentChat(true);wbState=await readWbArchive(true);draw();setMsg(sn?'✅ 已刷新当前聊天本机快照：'+sn.name:'⚠️ 当前楼层暂无可快照状态栏',!sn);return;}
if(act==='imp-chat'){await doOneClickImport(loadChats()[idx],true);return;}
if(act==='wb-chat'){var c1=loadChats()[idx];if(c1&&c1.wbContent){var wr1=await writeWbArchive(c1.wbContent);wbState=await readWbArchive(true);draw();setMsg(wr1.ok?'✅ 已仅写入世界书「'+wr1.book+'」':'⚠️ '+wr1.msg,!wr1.ok);}return;}
if(act==='pin-chat'){var c2=loadChats()[idx];if(c2){var slP=loadSlots();var nmP=topWin.prompt('存入自定义槽位 '+(selSlot+1)+' 的名称：',c2.name);if(nmP===null)return;slP[selSlot]=Object.assign({},c2,{name:nmP.trim()||c2.name});saveSlots(slP);tab='slots';draw();setMsg('✅ 已永久锁定存入自定义槽位 '+(selSlot+1));}return;}
if(act==='exp-chat'){var c3=loadChats()[idx];if(c3){_dlJson('红玫瑰存档_'+(c3.name||'chat')+'.json',c3);setMsg('✅ 已导出「'+c3.name+'」存档 JSON 文件');}return;}
if(act==='del-chat'){var csD=loadChats();csD.splice(idx,1);saveChats(csD);draw();setMsg('已移除该条历史聊天快照');return;}
if(act==='fill-auto'){var au1=loadAuto();if(au1&&typeof opts.onFillForm==='function'){opts.onFillForm(au1.form||au1.data,au1.name);ov.remove();}return;}
if(act==='wb-auto'){var au2=loadAuto();if(au2&&au2.wbContent){var wrA=await writeWbArchive(au2.wbContent);wbState=await readWbArchive(true);draw();setMsg(wrA.ok?'✅ 已写入「上次开局」初始设定到世界书':'⚠️ '+wrA.msg,!wrA.ok);}return;}
if(act==='exp-auto'){var au3=loadAuto();if(au3){_dlJson('红玫瑰模板_上次开局.json',au3);setMsg('✅ 已导出「上次开局」模板 JSON');}return;}
if(act==='del-auto'){try{_store().removeItem(K_AUTO);}catch(e){}draw();setMsg('已清空上次开局模板');return;}
if(act==='fill-slot'){var s1=loadSlots()[idx];if(s1&&typeof opts.onFillForm==='function'){opts.onFillForm(s1.form||s1.data,s1.name);ov.remove();}return;}
if(act==='imp-slot'){await doOneClickImport(loadSlots()[idx],true);return;}
if(act==='exp-slot'){var s2=loadSlots()[idx];if(s2){_dlJson('红玫瑰槽位'+(idx+1)+'_'+(s2.name||'slot')+'.json',s2);setMsg('✅ 已导出槽位 '+(idx+1)+' 存档 JSON');}return;}
if(act==='del-slot'){var slD=loadSlots();slD[idx]=null;saveSlots(slD);draw();setMsg('已清空自定义槽位 '+(idx+1));return;}
if(act==='save-cre-slot'){
if(typeof opts.snapForm!=='function')return;
var snapC=opts.snapForm(),slC=loadSlots();
var defNC=(slC[selSlot]&&slC[selSlot].name)||('槽位'+(selSlot+1)+' · '+(snapC.name||'旅者'));
var nmC=topWin.prompt('为自定义槽位 '+(selSlot+1)+' 命名：',defNC);if(nmC===null)return;
var wbNow=await readWbArchive(false);
slC[selSlot]={type:'eld_fate_slot_v1',name:nmC.trim()||defNC,summary:snapC.summary,ts:_nowStr(),form:snapC.form,wbContent:wbNow.content||'',panelText:null,statObj:null,extras:null};
saveSlots(slC);draw();setMsg('✅ 已保存当前捏人表单到自定义槽位 '+(selSlot+1));return;
}
if(act==='reset-cre'){if(typeof opts.onResetForm==='function'){opts.onResetForm();ov.remove();}return;}
if(act==='save-chat-slot'){
var snS=await snapshotCurrentChat(true);
if(!snS){setMsg('⚠️ 当前无有效聊天状态栏可保存',true);return;}
var slS=loadSlots(),defNS=snS.name||'当前聊天';
var nmS=topWin.prompt('为自定义槽位 '+(selSlot+1)+' 命名：',defNS);if(nmS===null)return;
slS[selSlot]=Object.assign({},snS,{name:nmS.trim()||defNS});
saveSlots(slS);draw();setMsg('✅ 已将当前聊天完整进度与人设锁定存入槽位 '+(selSlot+1));return;
}
if(act==='exp-cur-pkg'){
var pkg=null;
if(fromCre&&typeof opts.snapForm==='function'){var sc0=opts.snapForm(),wb0=await readWbArchive(true);pkg={type:'eld_fate_slot_v1',name:sc0.name,summary:sc0.summary,ts:_nowStr(),form:sc0.form,wbContent:wb0.content||'',extras:collectExtras(curCid)};}
else{pkg=(await snapshotCurrentChat(true))||{type:'eld_fate_slot_v1',name:'当前档案',summary:wbState.summary||'世界书设定',ts:_nowStr(),wbContent:(await readWbArchive(true)).content,extras:collectExtras(curCid)};}
var txt0=_dlJson('红玫瑰存档_'+(pkg.name||'traveler')+'.json',pkg);
var ta0=ov.querySelector('#eldFvTa');if(ta0)ta0.value=txt0;
setMsg('✅ 已下载当前存档 .json 并同步填入文本框（可随时备份至云盘/电脑）');return;
}
if(act==='exp-all-bundle'){
var bdl={type:'eld_fate_bundle_v1',ver:'6.6.4',ts:_nowStr(),auto:loadAuto(),slots:loadSlots(),chats:loadChats()};
var txtB=_dlJson('红玫瑰全量冷备_'+bdl.ts.replace(/[: ]/g,'-')+'.json',bdl);
var taB=ov.querySelector('#eldFvTa');if(taB)taB.value=txtB;
setMsg('✅ 已导出全量冷备包（含全部固定槽位与近期 '+bdl.chats.length+' 档记录）');return;
}
if(act==='pick-file'){var fi2=ov.querySelector('#eldFvFile');if(fi2)fi2.click();return;}
if(act==='copy-ta'){var taC=ov.querySelector('#eldFvTa');if(taC&&taC.value.trim()){try{navigator.clipboard.writeText(taC.value);}catch(e){taC.select();doc.execCommand('copy');}setMsg('✅ 已复制存档文本到剪贴板');}else setMsg('⚠️ 文本框为空',true);return;}
if(act==='do-file-imp'){
var taI=ov.querySelector('#eldFvTa'),rawI=taI?taI.value.trim():'';
if(!rawI){setMsg('⚠️ 请先选择文件或粘贴存档 JSON/文本',true);return;}
var parsed=parseImport(rawI);
if(!parsed){setMsg('⚠️ 无法解析输入内容',true);return;}
if(parsed.kind==='bundle'){
var b=parsed.bundle,doneB=[];
if(b.auto){saveAuto(b.auto);doneB.push('上次开局');}
if(Array.isArray(b.slots)&&b.slots.length===4){saveSlots(b.slots);doneB.push('4个固定槽位');}
if(Array.isArray(b.chats)&&b.chats.length){
var exC=loadChats(),seenC={};
b.chats.concat(exC).forEach(function(x){if(x&&x.chatId&&!seenC[x.chatId]){seenC[x.chatId]=x;}});
saveChats(Object.keys(seenC).map(function(k){return seenC[k];}));
doneB.push('近期聊天('+b.chats.length+'档)');
}
tab='chats';draw();setMsg('✅ 全量冷备恢复成功：'+doneB.join(' ＋ ')+'！可在上方列表点击对应档一键导入。');return;
}
var slObj=parsed.slot,chkSlot=ov.querySelector('#eldFvChkSlot'),chkWb=ov.querySelector('#eldFvChkWb'),chkEx=ov.querySelector('#eldFvChkEx'),chkF=ov.querySelector('#eldFvChkForm');
var logsI=[];
if(chkSlot&&chkSlot.checked){var slI=loadSlots();slI[selSlot]=slObj;saveSlots(slI);logsI.push('已存槽位'+(selSlot+1));}
if(chkWb&&chkWb.checked&&slObj.wbContent){var wrI=await writeWbArchive(slObj.wbContent);if(wrI.ok){logsI.push('已直写世界书');wbState=await readWbArchive(true);}else logsI.push('世界书写入失败');}
if(chkEx&&chkEx.checked&&slObj.extras){var edI=restoreExtras(slObj.extras);if(edI.length)logsI.push('已还原'+edI.join('、'));}
if(fromCre&&chkF&&chkF.checked&&(slObj.form||slObj.data)&&typeof opts.onFillForm==='function'){opts.onFillForm(slObj.form||slObj.data,slObj.name);logsI.push('已回填表单');}
if(chatLen<=1&&!(fromCre&&chkF&&chkF.checked&&(slObj.form||slObj.data))&&(slObj.panelText||slObj.statObj)){
var rrI=await resumeOnFloor0(slObj);if(rrI.ok){ov.remove();return;}
}
draw();setMsg(logsI.length?('✅ 导入完成：'+logsI.join(' ｜ ')):'✅ 已解析导入',false);return;
}
return;
}
var scCard=ev.target.closest&&ev.target.closest('[data-fv-sel]');
if(scCard){selSlot=parseInt(scCard.getAttribute('data-fv-sel'),10)||0;draw();}
});
}
topWin.__eldFateVault={
ver:1,
findBook:findBook,
readWbArchive:readWbArchive,
writeWbArchive:writeWbArchive,
snapshotCurrentChat:snapshotCurrentChat,
saveAutoLaunch:function(snapObj){if(snapObj)saveAuto(Object.assign({type:'eld_fate_slot_v1',ts:_nowStr()},snapObj));},
openDrawer:openDrawer,
exportCurrentQuick:async function(){
var rec=(await snapshotCurrentChat(true))||{type:'eld_fate_slot_v1',name:'旅者档案',summary:'',ts:_nowStr(),wbContent:(await readWbArchive(true)).content,extras:collectExtras(_getCid())};
_dlJson('红玫瑰存档_'+(rec.name||'traveler')+'.json',rec);
return rec;
}
};
})();

function _eldRecordChronicle(st){
try{
if(!st||!st.等级)return;
var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
var cid=String((cx&&cx.chatId)||'def'),ck='eld_chron_'+cid,sk='eld_chsnap_'+cid;
var prev=JSON.parse(topWin.localStorage.getItem(sk)||'null'),log=JSON.parse(topWin.localStorage.getItem(ck)||'[]');
if(!Array.isArray(log))log=[];
var tShort=String(st.时间||'').replace(/^[^0-9]*\d+年/,'').split('·')[0].trim()||'旅途';
var ests=(Array.isArray(st.不动资产)?st.不动资产:[]).map(function(x){return String(x).split('{')[0].trim();}).filter(function(x){return x&&x!=='无';});
var ptns=(Array.isArray(st.伴侣)?st.伴侣:[]).map(function(x){return String(x).split('{')[0].trim();}).filter(function(x){return x&&x!=='无';});
var cur={lv:Number(st.等级||1),title:String(st.爵位||'无'),ests:ests,ptns:ptns};
function pushE(ev){log.push({t:tShort,e:ev});if(log.length>60)log=log.slice(-60);}
if(!prev){
pushE('✦ 启程降临【'+(st.所在地||'艾尔德兰')+'】· Lv.'+cur.lv+' '+(st.种族||'')+' '+(st.职业||''));
}else{
if(cur.lv>prev.lv)pushE('⬆️ 等级突破至 Lv.'+cur.lv+'（'+(st.所在地||'')+'）');
if(cur.title&&cur.title!=='无'&&cur.title!==prev.title)pushE('👑 晋升/获封尊位：【'+cur.title+'】');
cur.ests.forEach(function(en){if((prev.ests||[]).indexOf(en)===-1)pushE('🏰 新增不动资产：【'+en+'】');});
cur.ptns.forEach(function(pn){if((prev.ptns||[]).indexOf(pn)===-1)pushE('🌹 结缘伴侣：【'+pn+'】入伴侣栏');});
}
topWin.localStorage.setItem(sk,JSON.stringify(cur));
topWin.localStorage.setItem(ck,JSON.stringify(log));
}catch(e){}
}

function enhanceCard(card) {
if (!card) return;
repairBareFolds(card);
var _hpBn0 = card.querySelector('.eld-sp-brow .eld-sp-bn, .custom-eld-sp-brow .custom-eld-sp-bn');
if (_hpBn0) { var _hpM0 = (_hpBn0.textContent || '').match(/(-?\d+)\s*\/\s*(\d+)/); var _hpR0 = _hpBn0.closest('.eld-sp-brow, .custom-eld-sp-brow'); if (_hpM0 && _hpR0) _hpR0.classList.toggle('eld-hp-low', (parseInt(_hpM0[1], 10) / Math.max(1, parseInt(_hpM0[2], 10))) < 0.30); }
if (!card.querySelector('.eld-sp-qbar')) { var _qb = doc.createElement('div'); _qb.className = 'eld-sp-qbar'; _qb.innerHTML = '<button type="button" class="eld-sp-qbtn" data-sp-qact="hb">🗺️ 舆图</button><button type="button" class="eld-sp-qbtn" data-sp-qact="craft">⚒️ 工坊</button><button type="button" class="eld-sp-qbtn" data-sp-qact="est">🏰 政务</button>'; card.appendChild(_qb); }
var hdEl = qOne(card, 'eld-sp-hd');
if (hdEl && !hdEl.querySelector('.eld-sp-fold-btn, .custom-eld-sp-fold-btn')) {
var ctl = doc.createElement('span'); ctl.className = 'eld-sp-hd-ctl';
var skC = (topWin.localStorage && topWin.localStorage.getItem('eld_ui_skin')) || 'gold';
var skIc = skC === 'frost' ? '❄️' : (skC === 'crimson' ? '🌹' : '⚜️');
ctl.innerHTML = '<button type="button" class="eld-sp-skin-btn" data-sp-skin="1" title="切换皮肤（黑金/霜金/绯月）">' + skIc + '</button><button type="button" class="eld-sp-fold-btn" data-sp-fold="1" title="收起或展开状态栏">▾ 收起</button>';
hdEl.appendChild(ctl);
}
if (hdEl) {
var mini = qOne(card, 'eld-sp-mini');
if (!mini) { mini = doc.createElement('div'); mini.className = 'eld-sp-mini'; hdEl.insertAdjacentElement('afterend', mini); }
var _bns = card.querySelectorAll('.eld-sp-bn, .custom-eld-sp-bn');
var _hpM = _bns[0] ? _bns[0].textContent.trim() : '', _mpM = _bns[1] ? _bns[1].textContent.trim() : '';
var _locM = (qOne(card, 'eld-sp-loc') ? qOne(card, 'eld-sp-loc').textContent.trim() : '');
var _wEl0 = qOne(card, 'eld-wealth-val'); var _wM = _wEl0 ? (_wEl0.getAttribute('data-wraw') || (_wEl0.querySelector('span:not(.eld-wealth-badge):not(.eld-diff-pill)') ? _wEl0.querySelector('span:not(.eld-wealth-badge):not(.eld-diff-pill)').textContent.trim() : _wEl0.textContent.trim())) : '';
mini.innerHTML = '<span>❤️ ' + esc(_hpM) + ' ｜ 💧 ' + esc(_mpM) + '</span><span>💰 ' + esc(_wM) + '</span><span style="width:100%;opacity:.85;">' + esc(_locM) + '</span>';
}
applyWealth(qOne(card, 'eld-wealth-val'));
applyGearBadges(card);
applyDualTitle(card);
var lvEl = qOne(card, 'eld-sp-lv'), bagEl = qOne(card, 'eld-sp-bag'), timeEl = qOne(card, 'eld-sp-time'), stEl = qOne(card, 'eld-sp-st'), vcEl = qOne(card, 'eld-vc');
var lvTxt = lvEl ? (lvEl.getAttribute('data-lvraw') || lvEl.textContent) : '', bagTxt = bagEl ? (bagEl.getAttribute('data-bagraw') || bagEl.textContent) : '', timeTxt = timeEl ? (timeEl.getAttribute('data-traw') || timeEl.textContent) : '', stTxt = stEl ? stEl.textContent : '', vcTxt = vcEl ? (vcEl.getAttribute('data-vcraw') || vcEl.textContent) : ''; if(/^\$\d+$/.test(vcTxt.trim()))vcTxt='无';
if (lvEl && lvEl.getAttribute('data-lvdone') !== lvTxt) {
lvEl.setAttribute('data-lvraw', lvTxt); lvEl.setAttribute('data-lvdone', lvTxt);
var lvPts = lvTxt.split(/\s+[·•]\s+/).map(function(x){return x.trim();}).filter(Boolean);
if (lvPts.length < 3) lvPts = lvTxt.split('·').map(function(x){return x.trim();}).filter(Boolean);
if (lvPts.length >= 2) {
var lvPart0 = lvPts[0], racePart = lvPts[1], jobPart = lvPts.slice(2).join(' · ') || '未认证';
lvEl.innerHTML = esc(lvPart0) + ' · <span class="eld-race-chip" data-eld-race="' + esc(racePart) + '" data-eld-curjob="' + esc(jobPart) + '" title="点击查看本族职业专精加成">' + esc(racePart) + ' <span class="eld-item-i">ⓘ</span></span>' + (lvPts.length >= 3 ? (' · ' + esc(jobPart)) : '');
}
}
card.querySelectorAll('.eld-bar-note, .custom-eld-bar-note').forEach(function(bn){
if(bn.getAttribute('data-bndone'))return;bn.setAttribute('data-bndone','1');
var rawB=(bn.getAttribute('data-bn')||bn.textContent||'').trim();
if(!rawB||/^\$\d+$/.test(rawB)){bn.textContent='';bn.style.display='none';return;}
if(/待继承/.test(rawB)){bn.textContent='⏳ '+rawB;var _br0=bn.closest('.eld-sp-brow');var _bn0=_br0&&_br0.querySelector('.eld-sp-bn');if(_bn0&&_bn0.textContent.trim()==='0/0')_bn0.textContent='待继承';}
else if(/禁魔|锁死|封印|封魔/.test(rawB)){bn.classList.add('lock');bn.textContent='🔒 '+rawB;}
else bn.textContent=rawB;
});
(function(){
var spV=qOne(card,'eld-sp-spirit');if(!spV)return;
var rawSp=(spV.getAttribute('data-spraw')||spV.textContent||'').trim();
if(/^\$\d+$/.test(rawSp))rawSp='';
if(spV.getAttribute('data-spdone')===rawSp)return;
spV.setAttribute('data-spraw',rawSp);spV.setAttribute('data-spdone',rawSp);
if(!rawSp||rawSp==='无'||rawSp==='空'){spV.innerHTML='<span style="color:#8f846c;">无（最多可附身 4 名灵体）</span>';return;}
var spArr=rawSp.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
spV.innerHTML='<span class="eld-chip-wrap" style="display:inline-flex;flex-wrap:wrap;gap:4px;">'+spArr.map(function(it){
var isA=/机械天使|⚙️/.test(it),isD=/灵体恶魔|恶魔|😈/.test(it);
var stC=isA?'background:rgba(28,24,48,.92);border:1px solid #9d8df1;color:#e6e0ff;':(isD?'background:rgba(46,12,24,.92);border:1px solid #d94c70;color:#ffc2d4;':'background:#1c170f;border:1px solid #7d663a;color:#ffe699;');
var trK=isA?'pos_angel':(isD?'pos_demon':'pos_angel');
return '<span class="clickable" data-eld-trait="'+trK+'" data-eld-tctx="'+esc(lvTxt)+'" style="font-size:9.5px;padding:1px 6px;border-radius:3px;cursor:pointer;'+stC+'">'+esc(it)+'</span>';
}).join('')+'</span>';
})();
renderCollapsibleSkills(card, lvTxt);
renderCollapsibleBag(card, lvTxt);
var tvalTxt0 = (qOne(card, 'eld-sp-tval') || {}).textContent || '', repRowTxt0 = (card.querySelector('.eld-sp-info .eld-v') || {}).textContent || '';
var sig = lvTxt + '|' + bagTxt + '|' + timeTxt + '|' + stTxt + '|' + vcTxt + '|' + tvalTxt0 + '|' + repRowTxt0;
if (timeEl && timeEl.getAttribute('data-wdone') !== timeTxt) {
timeEl.setAttribute('data-traw', timeTxt); timeEl.setAttribute('data-wdone', timeTxt);
var tClean = timeTxt.replace(/^⏳\s*/, '').trim(), tPts = tClean.split(/\s*[·•]\s*/);
if (tPts.length >= 3) {
var wStr = tPts.slice(2).join('·').trim();
timeEl.innerHTML = '⏳ ' + esc(tPts[0] + ' · ' + tPts[1]) + '<span class="eld-wth-pill">' + weatherIcon(wStr) + ' ' + esc(wStr) + '</span>';
}
}
var pureLv = lvTxt.replace(/[（(]原[：:][^）)]*[）)]/g, '');
var _vampCtx = pureLv + ' ' + ((qOne(card, 'eld-sp-tval') || {}).textContent || '') + ' ' + ((qOne(card, 'eld-sp-row-asset') || {}).textContent || '');
var isVamp = /血族|吸血鬼|血奴|绯月亲王|永夜真祖|绯雾暗夜|苍月孤堡|暗夜血堡/.test(_vampCtx) || /初醒血奴|苍月留香印|血渴|烈日灼烧|烈日倦怠/.test(stTxt), isNm = /梦魇/.test(pureLv), isUnd = /不死|冥裔|怨灵|幽魂|骸骨|巫妖/.test(pureLv);
var isPureBeast = /亚龙|飞龙|地行龙|火灵|冰元素|魔兽|海怪/.test(pureLv);
var isBeast = isPureBeast || /花灵|史莱姆|哥布林|食尸鬼|豺狼人|食人魔|狗头人|人偶/.test(pureLv);
var isFactionNonHuman = !isVamp && !isNm && !isUnd && !isBeast && /真龙|龙裔|龙之子|半龙人|魔王|魔裔|魅魔|魔狼|精灵|人鱼|人马|矮人|狐裔|战兽人|熊裔|狮裔|蛮牛|哈比|羽翼|拉弥亚|阿剌克涅|蛇尾|蛛网|星裔|星民|云羊/.test(pureLv);
var isHunter = !isVamp && !/圣·/.test(pureLv) && /血猎|狩魔人|绯月狩王|见习夜哨/.test(bagTxt + ' ' + pureLv);
var badgeRow = qOne(card, 'eld-sp-badges');
if (badgeRow && badgeRow.getAttribute('data-sig') !== sig) {
var bHtml = '';
var wMatches = String(stTxt || '').match(/被[^，,、\s；;（）()]+?(?:通缉|封杀)/g) || [];
var wSeen = {};
for (var wi = 0; wi < wMatches.length; wi++) {
var wm = wMatches[wi].trim();
if (wm && !wSeen[wm]) { wSeen[wm] = 1; bHtml += '<span class="eld-want-pill">🚨 ' + esc(wm) + '</span>'; }
}
var _gSrc = bagTxt + ' ' + tvalTxt0 + ' ' + lvTxt;
for (var g = 0; g < GUILD_BADGES.length; g++) {
if (GUILD_BADGES[g].re.test(_gSrc)) {
var gb = GUILD_BADGES[g];
bHtml += '<span class="clickable" data-eld-trait="guild_' + gb.rk + '" data-eld-tctx="' + esc(gb.t) + '" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;color:' + gb.fg + ';background:' + gb.bg + ';border:1px solid ' + gb.bd + ';" title="点击查看冒险者协会等级与特权">' + gb.t + ' ⓘ</span>';
break;
}
}
if (!isVamp && !/圣·/.test(pureLv)) {
var hSrc = bagTxt + ' ' + pureLv;
for (var h = 0; h < HUNTER_BADGES.length; h++) {
if (HUNTER_BADGES[h].re.test(hSrc)) {
var hb = HUNTER_BADGES[h];
bHtml += '<span style="font-size:9.5px;padding:1px 6px;border-radius:2px;color:' + hb.fg + ';background:' + hb.bg + ';border:1px solid ' + hb.bd + ';">' + hb.t + '</span>';
break;
}
}
}
var comboTitle = detectCraftCombo(vcTxt);
if (comboTitle) bHtml += '<span class="eld-combo-pill clickable" data-eld-combo="' + esc(comboTitle) + '" title="点击查看双副职联合隐藏徽章特权">' + esc(comboTitle) + ' ⓘ</span>';
for (var fi = 0; fi < FISHING_BADGES.length; fi++) {
if (FISHING_BADGES[fi].re.test(bagTxt)) {
bHtml += '<span class="eld-fish-pill' + (FISHING_BADGES[fi].myth ? ' myth' : '') + '" title="月钩岬海钓协会常佩徽章">' + esc(FISHING_BADGES[fi].t) + '</span>';
break;
}
}
if (/傀儡反噬虚弱/.test(stTxt)) bHtml += '<span class="eld-cd-pill">🎭 傀儡反噬CD</span>';
if (/垂钓疲惫/.test(stTxt)) bHtml += '<span class="eld-cd-pill">🎣 垂钓疲惫CD</span>';
if (/以太饱和/.test(stTxt)) bHtml += '<span class="eld-cd-pill">🧪 以太饱和CD7日</span>';
var _isHolyDk = /圣·龙骑士/.test(pureLv), _isDk = !_isHolyDk && /龙骑士/.test(pureLv);
var _isHolyDc = /圣·龙之子/.test(pureLv), _isDc = !_isHolyDc && /龙之子|半龙人/.test(pureLv);
var _lvNumB = (pureLv.match(/Lv\.\s*(\d+)/i)||[0,1])[1]|0;
if (_isDk || _isHolyDk) {
var _dkSt = _isHolyDk ? 'background:#241b0c;color:#ffe699;border:1px solid #d4af37;' : 'background:#21140d;color:#f3c68f;border:1px solid #a86e3b;';
bHtml += '<span class="clickable" data-eld-trait="dk_eye" data-eld-tctx="'+esc(pureLv)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;'+_dkSt+'" title="点击查看龙骑士龙瞳词条详情">👁️ 龙瞳洞悉 ⓘ</span>';
bHtml += '<span class="clickable" data-eld-trait="dk_wing" data-eld-tctx="'+esc(pureLv)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;'+_dkSt+'" title="点击查看龙骑士光翼词条详情">🪽 龙血光翼 ⓘ</span>';
bHtml += '<span class="clickable" data-eld-trait="dk_form" data-eld-tctx="'+esc(pureLv)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;'+_dkSt+'" title="点击查看龙血局部显化详情">🐉 龙血显化 ⓘ</span>';
}
if (_isDc || _isHolyDc) {
var _dcSt = _isHolyDc ? 'background:#241928;color:#ffe699;border:1px solid #d4af37;' : 'background:#161f2b;color:#b8e1ff;border:1px solid #4c86b8;';
var _skN = _lvNumB>=50?'太古逆鳞72%':_lvNumB>=30?'古鳞60%':_lvNumB>=15?'魔鳞46%':_lvNumB>=5?'坚鳞32%':'幼鳞18%';
bHtml += '<span class="clickable" data-eld-trait="dc_scale" data-eld-tctx="'+esc(pureLv)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;'+_dcSt+'" title="点击查看贴肤龙鳞皮肤甲与叠穿算法">🛡️ 龙鳞覆甲('+_skN+') ⓘ</span>';
bHtml += '<span class="clickable" data-eld-trait="dc_wing" data-eld-tctx="'+esc(pureLv)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;'+_dcSt+'" title="点击查看半龙低空翼详情">🪽 半龙低空翼 ⓘ</span>';
bHtml += '<span class="clickable" data-eld-trait="dc_blood" data-eld-tctx="'+esc(pureLv)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;'+_dcSt+'" title="点击查看双源龙血与七脉加成">👁️ 双源龙血 ⓘ</span>';
}
var _sprEl0 = qOne(card, 'eld-sp-spirit');
var _sprRaw0 = _sprEl0 ? (_sprEl0.getAttribute('data-spraw') || _sprEl0.textContent || '').trim() : '';
if (/^\$\d+$/.test(_sprRaw0)) _sprRaw0 = '';
var _isUnposSp = /纯灵体.*(?:待择定|未附身|72小时)|待继承（未附身）/.test(stTxt + ' ' + pureLv);
var _angCnt = 0, _demCnt = 0;
if (_sprRaw0 && _sprRaw0 !== '无' && _sprRaw0 !== '空' && !_isUnposSp) {
var _spItems0 = _sprRaw0.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
_spItems0.forEach(function(it){
if (/机械天使|⚙️/.test(it)) _angCnt++;
else if (/灵体恶魔|恶魔|😈/.test(it)) _demCnt++;
});
}
if (!_isUnposSp) {
if (!_angCnt && /被机械天使附身|机械天使附身/.test(stTxt)) _angCnt = 1;
if (!_demCnt && /被(?:灵体)?恶魔附身|恶魔附身/.test(stTxt)) _demCnt = 1;
}
if (_isUnposSp) {
var _isAngU = /机械天使/.test(pureLv + ' ' + _sprRaw0);
bHtml += '<span class="clickable" data-eld-trait="'+(_isAngU?'pos_angel':'pos_demon')+'" data-eld-tctx="'+esc(pureLv)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;background:linear-gradient(90deg,#1a1728,#362512);color:#ffe8a3;border:1px solid #e6c065;" title="点击查看纯灵体72小时离体倒计时与宿主继承规则">⏳ 纯灵体·72h倒计时(未附身) ⓘ</span>';
} else {
if (_angCnt > 0) {
bHtml += '<span class="clickable" data-eld-trait="pos_angel" data-eld-tctx="'+esc(pureLv+'|'+_angCnt+'|'+_demCnt)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;background:linear-gradient(90deg,#1a1728,#2b2242);color:#f5e6ff;border:1px solid #d2a8ff;" title="点击查看机械天使多灵体共鸣、Lv.30+常驻显形与合体技规则">⚙️ 机械天使'+(_angCnt>1?('×'+_angCnt):'')+' ⓘ</span>';
}
if (_demCnt > 0) {
bHtml += '<span class="clickable" data-eld-trait="pos_demon" data-eld-tctx="'+esc(pureLv+'|'+_angCnt+'|'+_demCnt)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;background:linear-gradient(90deg,#2a0b16,#421022);color:#ffd2e0;border:1px solid #eb5e82;" title="点击查看灵体恶魔多灵体共鸣、圣光痛击代价与合体技规则">😈 灵体恶魔'+(_demCnt>1?('×'+_demCnt):'')+' ⓘ</span>';
}
}
(function(){
var _rmList = [['人族',/人族\s*([+-]?\d+)/],['龙族',/龙族\s*([+-]?\d+)/],['魔族',/魔族\s*([+-]?\d+)/],['商界',/商界\s*([+-]?\d+)/]];
var _hiN='',_hiV=0,_loN='',_loV=0;
_rmList.forEach(function(it){var m0=repRowTxt0.match(it[1]);if(!m0)return;var v0=parseInt(m0[1],10)||0;if(v0>_hiV){_hiV=v0;_hiN=it[0];}if(v0<_loV){_loV=v0;_loN=it[0];}});
if (_hiV >= 40) {
var _hLbl = _hiV >= 70 ? ('🌟 '+_hiN+'传奇颂歌') : ('🍺 '+_hiN+'佳话传扬');
bHtml += '<span class="clickable" data-eld-trait="rep_rumor" data-eld-tctx="'+esc(repRowTxt0)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;background:#1d1a0d;color:#ffe699;border:1px solid #c9a24a;" title="点击查看四维声望酒馆风评与传闻效果">'+_hLbl+' ⓘ</span>';
}
if (_loV <= -40) {
var _lLbl = _loV <= -70 ? ('🗣️ '+_loN+'妖魔化造谣') : ('🗣️ '+_loN+'恶名流言');
bHtml += '<span class="clickable" data-eld-trait="rep_rumor" data-eld-tctx="'+esc(repRowTxt0)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;background:#261014;color:#ffadad;border:1px solid #a8424a;" title="点击查看四维声望酒馆风评与黑市凶名效果">'+_lLbl+' ⓘ</span>';
}
})();
badgeRow.innerHTML = bHtml;
badgeRow.style.display = bHtml ? 'flex' : 'none';
badgeRow.setAttribute('data-sig', sig);
}
var calBar = qOne(card, 'eld-sp-cal');
if (calBar && calBar.getAttribute('data-tsig') !== timeTxt) {
var hint = getCalHint(timeTxt);
var calF = _eldMatchActiveFest(timeTxt, '');
if (hint && calF && _eldIsPortraitCdnOn()) {
calBar.innerHTML = esc(hint) + ' <button type="button" class="eld-cal-fbtn" data-cal-fest="' + esc(calF.id) + '" style="margin-left:4px;cursor:pointer;padding:0 5px;border-radius:8px;background:rgba(48,34,12,.92);border:1px solid #e6c065;color:#ffe699;font-size:9px;font-family:inherit;line-height:1.45;vertical-align:middle;">🖼️ 赏庆典图</button>';
} else {
calBar.textContent = hint;
}
calBar.style.display = hint ? 'block' : 'none';
calBar.setAttribute('data-tsig', timeTxt);
}
(function(){
var hrM0=String(timeTxt||'').match(/(\d{1,2}):\d{2}/),hr0=hrM0?parseInt(hrM0[1],10):-1;
card.classList.remove('eld-tod-dawn','eld-tod-day','eld-tod-dusk','eld-tod-night');
if(hr0>=5&&hr0<8)card.classList.add('eld-tod-dawn');
else if(hr0>=8&&hr0<17)card.classList.add('eld-tod-day');
else if(hr0>=17&&hr0<20)card.classList.add('eld-tod-dusk');
else if(hr0>=20||(hr0>=0&&hr0<5))card.classList.add('eld-tod-night');
var _qbar0=card.querySelector('.eld-sp-qbar');
if(_qbar0&&!card.querySelector('.eld-sp-ctxbar')){
var _locE0=qOne(card,'eld-sp-loc'),_locT0=_locE0?(_locE0.textContent||''):'';
var _acts0=/庄园|领地|主堡|龙巢|龙堡|血堡|自由寨|王城/.test(_locT0)?[['🏛️ 巡视领地','巡视领地设施并听取留守管家汇报近期民心与收成。'],['📋 查账理政','召见大账房核对本周领地收支、公仓特产与邻领动向。'],['⚔️ 校场阅兵','前往兵营检阅守备卫队操练，顺带检验装备状态。']]:(/港|荒湾|海|船|岛|湾/.test(_locT0)?[['🌊 巡查港务','巡视港口泊位、关税征收与水师防务。'],['🎣 就地垂钓','取出钓竿在附近水域垂钓，碰碰稀有鱼获与奇物运气。'],['⛵ 筹备出航','清点船员补给与火炮，向酒馆打听近期外海航线传闻。']]:(/城|镇|都|市|街|馆|坊|协会/.test(_locT0)?[['🍺 酒馆打听','步入当地酒馆点杯酒，顺便打听近期奇闻、黑市行情与悬赏。'],['📜 协会接单','前往冒险者协会或商会公告栏查看最新悬赏与商情。'],['🛍️ 逛坊市','在街市与工坊逛逛，物色稀有锻材、药草或奇物饰品。']]:[['⛺ 扎营休整','寻一处背风高地扎营休整，生火料理干粮并恢复状态。'],['👁️ 警戒侦查','登高仔细侦查周围地形、魔兽踪迹与过往商队动向。'],['🎣 沿途采集','顺路采集沿途药草矿石，或寻水潭垂钓补充给养。']]));
var _cb0=doc.createElement('div');_cb0.className='eld-sp-ctxbar';
_cb0.innerHTML=_acts0.map(function(a){return '<button type="button" class="eld-sp-ctxbtn" data-sp-draft="'+esc(a[1])+'">'+a[0]+'</button>';}).join('');
card.insertBefore(_cb0,_qbar0);
}
})();
var assetRow = qOne(card, 'eld-sp-row-asset'), allyRow = qOne(card, 'eld-sp-row-ally'), slaveRow = qOne(card, 'eld-sp-row-slave'), servRow = qOne(card, 'eld-sp-row-serv'), mountRow = qOne(card, 'eld-sp-row-mount');
if (card.getAttribute('data-rsig') !== sig) {
card.setAttribute('data-rsig', sig);
var tLbl = qOne(card, 'eld-sp-title-lbl'), ayLbl = qOne(allyRow, 'eld-sp-lbl'), sLbl = qOne(slaveRow, 'eld-sp-lbl'), svLbl = qOne(servRow, 'eld-sp-lbl'), mLbl = qOne(mountRow, 'eld-sp-lbl');
if (ayLbl) ayLbl.textContent = isVamp ? '🦇 眷属：' : '队友：';
if (tLbl) tLbl.textContent = isVamp ? '🦇 血爵：' : isNm ? '🌙 梦阶：' : isUnd ? '💀 冥阶：' : isBeast ? '👑 位格：' : isFactionNonHuman ? '👑 尊位：' : '👑 爵位：';
if (sLbl) {
if (isVamp) { sLbl.textContent = '🩸 血奴：'; sLbl.style.color = '#e06674'; }
else if (isNm) { sLbl.textContent = '🌙 梦奴：'; sLbl.style.color = '#b98be8'; }
else if (isUnd) { sLbl.textContent = '💀 死仆：'; sLbl.style.color = '#a8b8c8'; }
else if (isBeast || isHunter) { sLbl.textContent = isHunter ? '⛓️ 押犯：' : '⛓️ 俘虏：'; sLbl.style.color = '#c97b6b'; }
else { sLbl.textContent = '奴隶：'; sLbl.style.color = '#c96b6b'; }
}
if (svLbl) svLbl.textContent = isVamp ? '🦇 血仆：' : isNm ? '👁️ 影侍：' : isUnd ? '🕯️ 灵侍：' : isBeast ? '🐾 属从：' : '仆从：';
if (mLbl) mLbl.textContent = isVamp ? '🦇 夜兽：' : isNm ? '🐾 梦兽：' : isUnd ? '🦴 骨兽：' : isBeast ? '🐾 眷兽：' : '坐骑：';
}
['eld-sp-tval', 'eld-vc', 'eld-sp-feat', 'eld-sp-nbr', 'eld-sp-scene', 'eld-sp-quest'].forEach(function (cl) {
var n = qOne(card, cl);
if (n && /^\$\d+$/.test(n.textContent.trim())) n.textContent = '无';
});
var featNode = qOne(card, 'eld-sp-feat');
if (featNode) {
var fRaw = featNode.getAttribute('data-fraw') || featNode.textContent.trim();
if (featNode.getAttribute('data-fdone') !== fRaw) {
featNode.setAttribute('data-fraw', fRaw); featNode.setAttribute('data-fdone', fRaw);
if (!fRaw || fRaw === '无' || fRaw === '空') { featNode.innerHTML = '<span class="eld-craft-chip" data-eld-feat-guide="1">无（点查资质与专长获取图鉴） <span class="eld-item-i">ⓘ</span></span>'; }
else {
var fParts = fRaw.split(/[、,，;；]/).map(function (x) { return x.trim(); }).filter(Boolean);
featNode.innerHTML = fParts.map(function (fp) {
var cls = fp.indexOf('【资质】') !== -1 ? 'eld-apt-pill' : 'eld-feat-pill';
return '<span class="' + cls + ' clickable" data-eld-feat="' + esc(fp) + '">' + esc(fp) + ' <span class="eld-item-i">ⓘ</span></span>';
}).join('') + '<span class="eld-craft-chip" data-eld-feat-guide="1" style="font-size:9px;padding:0 5px;">📖 图鉴</span>';
}
}
}
if (vcEl) {
var vcRaw = (vcEl.getAttribute('data-vcraw') || vcEl.textContent || '').trim();
if (/^\$\d+$/.test(vcRaw)) vcRaw = '无';
if (vcEl.getAttribute('data-vcdone') !== vcRaw) {
vcEl.setAttribute('data-vcraw', vcRaw); vcEl.setAttribute('data-vcdone', vcRaw);
if (!vcRaw || vcRaw === '无' || vcRaw === '空') {
vcEl.innerHTML = '<span class="eld-craft-chip" data-eld-craft="未入门" data-eld-vcraw="无">无（点查入门与升阶） <span class="eld-item-i">ⓘ</span></span>';
} else {
var vParts = vcRaw.split(/[、,，;；]/).map(function (x) { return x.trim(); }).filter(Boolean);
vcEl.innerHTML = '<span class="eld-vc-wrap">' + vParts.map(function (vp) {
return '<span class="eld-craft-chip" data-eld-craft="' + esc(vp) + '" data-eld-vcraw="' + esc(vcRaw) + '">' + esc(vp) + ' <span class="eld-item-i">ⓘ</span></span>';
}).join('') + '</span>';
}
}
}
var sceneNode = qOne(card, 'eld-sp-scene');
if (sceneNode && sceneNode.getAttribute('data-sdone') !== 'v652') {
sceneNode.setAttribute('data-sdone', 'v652');
var _mCards = Array.prototype.slice.call(sceneNode.querySelectorAll('details.eld-m-card, details.custom-eld-m-card'));
function _mkScChip(nm, lv, fv, bodyTxt) {
if (!bodyTxt) return '<span class="eld-scene-pill">👤 ' + esc(nm) + (lv ? (' · ' + esc(lv)) : '') + (fv ? (' · ' + esc(fv)) : '') + '</span>';
return '<details class="eld-sc-fold"><summary class="eld-sc-sum"><span>👤 ▸ ' + esc(nm) + '</span>' + (lv ? ('<span class="eld-sc-lv">' + esc(lv) + '</span>') : '') + (fv ? ('<span class="eld-sc-fv">' + esc(fv) + '</span>') : '') + '</summary><div class="eld-sc-body">' + esc(bodyTxt) + '</div></details>';
}
function _splitScSmart(str) {
var out = [], cur = '', dep = 0, s = String(str || '');
for (var i = 0; i < s.length; i++) {
var ch = s[i];
if (ch === '{' || ch === '(' || ch === '（' || ch === '【') dep++;
else if ((ch === '}' || ch === ')' || ch === '）' || ch === '】') && dep > 0) dep--;
if (dep === 0 && /[、,，;；]/.test(ch)) { if (cur.trim()) out.push(cur.trim()); cur = ''; continue; }
cur += ch;
}
if (cur.trim()) out.push(cur.trim());
return out;
}
function _fmtScPlain(item) {
var s = String(item || '').trim(); if (!s || s === '无' || s === '空') return '';
var m = s.match(/^([^（({]+?)\s*[（({]([\s\S]+?)[）)}](?:\s*[·•—\-:：]?\s*(.+))?$/);
if (!m) return '<span class="eld-scene-pill">👤 ' + esc(s) + '</span>';
var nm = m[1].trim(), inside = m[2].trim(), tail = (m[3] || '').trim();
var fullIn = tail ? (inside + ' ｜ ' + tail) : inside;
var lvM = fullIn.match(/Lv\.?\s*\d+/i), fvM = fullIn.match(/(?:好感[：:]?\s*|♥\s*)(-?\d+(?:\s*\/\s*\d+)?)/);
var lv = lvM ? lvM[0].replace(/\s+/g, '') : '', fv = fvM ? ('♥ ' + fvM[1].replace(/\s+/g, '')) : '';
var cleanBody = fullIn.replace(/[|｜]+/g, ' ｜ ').replace(/\s{2,}/g, ' ').trim();
return _mkScChip(nm, lv, fv, cleanBody);
}
if (_mCards.length) {
var _outH = [];
Array.prototype.slice.call(sceneNode.childNodes).forEach(function (nd) {
if (nd.nodeType === 1 && nd.tagName === 'DETAILS' && (nd.classList.contains('eld-m-card') || nd.classList.contains('custom-eld-m-card'))) {
var nmE = nd.querySelector('.eld-m-nm, .custom-eld-m-nm'), sumS = nd.querySelector('summary span');
var nm = nmE ? nmE.textContent.trim() : (sumS ? sumS.textContent.replace(/^[▸\s]+/, '').trim() : '人物');
var lvE = nd.querySelector('.eld-m-lv, .custom-eld-m-lv'), lv = lvE ? lvE.textContent.trim() : '';
var fvE = nd.querySelector('.eld-m-fv, .custom-eld-m-fv'), fvM = fvE ? fvE.textContent.match(/(-?\d+\s*\/\s*\d+)/) : null;
var fv = fvM ? ('♥ ' + fvM[1].replace(/\s+/g, '')) : '';
var topK = nd.querySelector('.eld-m-top .eld-k, .custom-eld-m-top .custom-eld-k');
var bars = nd.querySelectorAll('.eld-mb-n, .custom-eld-mb-n');
var wvE = nd.querySelector('.eld-m-wv, .custom-eld-m-wv'), avE = nd.querySelector('.eld-m-av, .custom-eld-m-av');
var bits = [];
if (topK) bits.push(topK.textContent.replace(/^[·\s]+/, '').trim());
if (bars[0]) bits.push('生命 ' + bars[0].textContent.trim());
if (bars[1]) bits.push('魔力 ' + bars[1].textContent.trim());
if (wvE && wvE.textContent.trim()) bits.push('武器：' + wvE.textContent.trim());
if (avE && avE.textContent.trim()) bits.push('防具：' + avE.textContent.trim());
_outH.push(_mkScChip(nm, lv, fv, bits.join(' ｜ ')));
} else if (nd.nodeType === 3 || (nd.nodeType === 1 && nd.tagName !== 'BR')) {
var t0 = (nd.textContent || '').replace(/^[;；、,\s]+|[;；、,\s]+$/g, '').trim();
if (t0 && t0 !== '无' && t0 !== '空') _splitScSmart(t0).forEach(function (x) { var h0 = _fmtScPlain(x); if (h0) _outH.push(h0); });
}
});
sceneNode.innerHTML = _outH.length ? _outH.join('') : '无';
} else {
var scRaw = sceneNode.getAttribute('data-sraw') || sceneNode.textContent.trim();
sceneNode.setAttribute('data-sraw', scRaw);
if (!scRaw || scRaw === '无' || scRaw === '空') { sceneNode.textContent = '无'; }
else {
var scParts = _splitScSmart(scRaw);
sceneNode.innerHTML = scParts.map(_fmtScPlain).filter(Boolean).join('') || '无';
}
}
}
var partnerRow = qOne(card, 'eld-sp-row-partner'), nbrRow = qOne(card, 'eld-sp-row-nbr'), bottomWrap = qOne(card, 'eld-sp-bottom');
if (bottomWrap) {
var rows = qAll(bottomWrap, 'eld-sp-rrow');
for (var r = 0; r < rows.length; r++) {
var valEl = qOne(rows[r], 'eld-sp-rval'); if (!valEl) continue;
var v = valEl.textContent.trim();
if (/^\$\d+$/.test(v)) { valEl.textContent = '无'; v = '无'; }
var isEmpty = (!v || v === '无' || v === '空' || v.indexOf('不支持') === 0);
if (!v && (rows[r] === partnerRow || rows[r] === nbrRow)) valEl.textContent = '无';
else if (isPureBeast && isEmpty && rows[r] === mountRow) valEl.innerHTML = '<span style="color:#786c54;font-style:italic;">不支持（纯兽躯/元素不可骑乘）</span>';
else if (/人马/.test(pureLv) && isEmpty && rows[r] === mountRow) valEl.innerHTML = '<span style="color:#786c54;font-style:italic;">风裔高傲·不骑凡马与亚龙（可缔约真龙入伴侣栏）</span>';
else if (isPureBeast && isEmpty && rows[r] === assetRow) valEl.innerHTML = '<span style="color:#786c54;font-style:italic;">不支持（纯兽躯/元素不置人类商产）</span>';
}
if (partnerRow && !partnerRow.getAttribute('data-pstyled')) {
partnerRow.setAttribute('data-pstyled', '1');
partnerRow.querySelectorAll('summary').forEach(function (s) { s.style.cssText += ';border-color:#b85472;background:#26131a;color:#ffd6e3;'; });
partnerRow.querySelectorAll('details > div').forEach(function (b) { b.style.cssText += ';border-color:#5e2b3b;border-left-color:#e06c8f;background:#170c10;'; });
}
bottomWrap.querySelectorAll('.eld-ac-est, .custom-eld-ac-est, .eld-ac-shp, .custom-eld-ac-shp, .eld-ac-bld, .custom-eld-ac-bld, .eld-ac-drg, .custom-eld-ac-drg, .eld-ac-sea, .custom-eld-ac-sea, .eld-ac-prt, .custom-eld-ac-prt').forEach(function (ec, eci) {
ec.querySelectorAll('.eld-est-pro-wrap').forEach(function (pw) {
var pTxt = pw.textContent || '';
if (/\$\d+/.test(pTxt) || !/\d/.test(pTxt)) pw.style.display = 'none';
});
ec.querySelectorAll('.eld-est-food-box').forEach(function (fb) {
var fTxt = fb.textContent || '';
if (/\$\d+/.test(fTxt) || /^(?:🌾|📦|🍷|💎)?\s*(?:粮储|货仓|血窖|宝窟)[：:]\s*$/.test(fTxt.trim())) fb.style.display = 'none';
});
ec.querySelectorAll('.eld-ship-opt').forEach(function(sb){
var sv=sb.querySelector('.eld-a-v');var st2=sv?(sv.textContent||'').trim():'';
if(!st2||/^\$\d+$/.test(st2))sb.style.display='none';
});
var isBldC = ec.classList.contains('eld-ac-bld') || ec.classList.contains('custom-eld-ac-bld');
var isShpC = ec.classList.contains('eld-ac-shp') || ec.classList.contains('custom-eld-ac-shp');
var isDrgC = ec.classList.contains('eld-ac-drg') || ec.classList.contains('custom-eld-ac-drg');
var isSeaC = ec.classList.contains('eld-ac-sea') || ec.classList.contains('custom-eld-ac-sea');
var isPrtC = ec.classList.contains('eld-ac-prt') || ec.classList.contains('custom-eld-ac-prt');
var isFreeC = !isBldC && !isShpC && !isDrgC && !isSeaC && !isPrtC && /自由自治领|化外领|自治法|自由王城/.test(ec.textContent||'');
var nmElC = ec.querySelector('.eld-a-nm, .custom-eld-a-nm'), assetNmC = nmElC ? nmElC.textContent.trim() : '';
(function(){
try{
var _stL=getLatestStat();topWin.__eldLastStatObj=_stL;var _allA=Array.isArray(_stL&&_stL.不动资产)?_stL.不动资产:[];
var _bizL=(_stL&&_stL.声望&&_stL.声望.商界!=null)?Number(_stL.声望.商界):0;
var _rawM=_allA.find(function(x){return String(x||'').split('{')[0].trim()===assetNmC;})||_allA[eci];
if(_rawM){
var _lc=_eldLiveCalcAsset(_rawM,_allA,_bizL,_stL);
var _revEl=ec.querySelector('.eld-a-rev, .custom-eld-a-rev');
if(_lc&&_revEl){
var _icP=isBldC?'🩸 ':isDrgC?'🔥 ':'💰 ';
_revEl.innerHTML=_icP+esc(_lc.liveRev)+(_lc.changed?'<span class="eld-live-tag" title="已同步面板等阶/委任/联营实时核算；原文本：'+esc(_lc.rawRev)+'">⚡实算</span>':'');
}
}
}catch(e){}
})();
var bd = ec.querySelector('.eld-a-body, .custom-eld-a-body');
if (bd && !bd.querySelector('.eld-est-open-btn')) {
var btn = doc.createElement('button');
btn.type = 'button'; btn.className = 'eld-est-open-btn';
btn.setAttribute('data-est-open', assetNmC || String(eci));
btn.textContent = isPrtC ? '🌊 打开海湾与港口政务面板（关税滑块/泊位/港建/三岗/联营）' : isSeaC ? '⚓ 打开舰船政务与改造面板（船体/有效火炮/船规/总舵委任/升阶）' : isFreeC ? '🏕️ 打开自由自治领政务（0皇室税/无圣法/升阶/双仓/联营）' : isDrgC ? '🐉 打开龙巢政务与宝窟双仓（五阶升阶/宝窟/巢律/联营）' : isBldC ? '🦇 打开血堡政务与双仓（Lv升阶/血窖/血律/双仓）' : isShpC ? '⚖️ 打开商行总览与双仓（Lv升阶/商规/双仓/委任）' : '🏛️ 打开领地政务与双仓（Lv升阶/设施升级/法律/双仓/联营）';
btn.setAttribute('data-est-idx', assetNmC || String(eci));
bd.appendChild(btn);
}
});
bottomWrap.querySelectorAll('.eld-nbr-rel, .custom-eld-nbr-rel').forEach(function (rb) {
if (rb.getAttribute('data-ndone')) return; rb.setAttribute('data-ndone', '1');
var rt = rb.textContent || '';
if (/盟友|友善|亲密|同盟/.test(rt)) rb.style.cssText = 'font-size:9px;padding:0 5px;border-radius:2px;margin-left:3px;border:1px solid #3c7349;background:#122417;color:#9be0a8;';
else if (/敌对|交战|死敌|警戒|敌视/.test(rt)) rb.style.cssText = 'font-size:9px;padding:0 5px;border-radius:2px;margin-left:3px;border:1px solid #9e3232;background:#291010;color:#ff9e9e;';
else rb.style.cssText = 'font-size:9px;padding:0 5px;border-radius:2px;margin-left:3px;border:1px solid #7a6638;background:#211a0d;color:#f3d27a;';
});
bottomWrap.querySelectorAll('.eld-m-saddle, .custom-eld-m-saddle').forEach(function (sd) {
if (sd.getAttribute('data-sdone')) return;
sd.setAttribute('data-sdone', '1');
var rawS = (sd.getAttribute('data-saddle') || '').trim();
if (!rawS || /^\$\d+$/.test(rawS)) { sd.style.display = 'none'; return; }
if (rawS === '无') {
var vsEl = sd.querySelector('.eld-vs, .custom-eld-vs');
if (vsEl) { vsEl.textContent = '无（未系马鞍·不可骑乘）'; vsEl.style.color = '#a6956c'; }
}
});
bottomWrap.querySelectorAll('.eld-pres-badge, .custom-eld-pres-badge').forEach(function (bd) {
if (bd.getAttribute('data-pdone')) return;
bd.setAttribute('data-pdone', '1');
var rawFull = (bd.getAttribute('data-pres') || bd.textContent || '').trim();
if (!rawFull || /^\$\d+$/.test(rawFull)) { bd.style.display = 'none'; return; }
var presSeg = rawFull.split(/[|｜]/).map(function(x){return x.trim();}).filter(function(x){return x && !/^(?:马鞍|饰品|专长|资质|资质与专长|副职|灵体)[：:]/.test(x);})[0] || '';
if (!presSeg) { bd.style.display = 'none'; return; }
bd.style.cssText = 'display:inline-block;padding:0 4px;border-radius:2px;line-height:1.35;font-size:9px;margin-left:2px;';
var _injM = rawFull.match(/重伤休养至(\d+月\d+日)/);
if (_injM) {
bd.textContent = '🩹 休养至' + _injM[1];
bd.style.cssText += 'color:#ffb3b8;background:#2e1114;border:1px solid #b8424a;font-weight:bold;';
var smI = bd.closest ? bd.closest('summary') : bd.parentNode; if (smI) { smI.style.opacity = '0.78'; smI.style.borderStyle = 'dashed'; }
} else if (/不在场|留守|离队|城外|否/.test(presSeg)) {
var locM = presSeg.match(/[（(]([^）)]+)[）)]/);
bd.textContent = locM ? ('○ 留守·' + locM[1]) : '○ 不在场';
bd.style.cssText += 'color:#9e9585;background:#1a1714;border:1px solid #453f35;';
var sm = bd.closest ? bd.closest('summary') : bd.parentNode;
if (sm) { sm.style.opacity = '0.68'; sm.style.borderStyle = 'dashed'; }
} else {
bd.textContent = '● 在场';
bd.style.cssText += 'color:#9be0a8;background:#122417;border:1px solid #3c7349;';
}
});
bottomWrap.querySelectorAll('.eld-m-card, .custom-eld-m-card').forEach(function (mc) {
if (mc.getAttribute('data-mdone')) return;
mc.setAttribute('data-mdone', '1');
var mb = qOne(mc, 'eld-m-body'); if (!mb) return;
var mCtx = (mb.getAttribute('data-mctx') || '').trim();
var wv = qOne(mb, 'eld-m-wv'), av = qOne(mb, 'eld-m-av'), skv = qOne(mb, 'eld-m-skv');
if (wv) {
var wt = (wv.textContent || '').trim();
if (wt && !/^(空手|无|赤手)$/.test(wt)) wv.innerHTML = '<span class="eld-m-eqlink" data-eld-item="' + esc(wt) + '" data-eld-ctx="' + esc(mCtx) + '" data-eld-cat="weap">' + esc(wt) + ' <span class="eld-item-i">ⓘ</span></span>';
}
if (av) {
var at = (av.textContent || '').trim();
if (at && !/^(无甲|粗布短衫|无)$/.test(at)) av.innerHTML = '<span class="eld-m-eqlink" data-eld-item="' + esc(at) + '" data-eld-ctx="' + esc(mCtx) + '" data-eld-cat="arm">' + esc(at) + ' <span class="eld-item-i">ⓘ</span></span>';
}
if (skv) {
var skt = (skv.textContent || '').trim();
if (skt && skt !== '无' && skt !== '空') {
var skArr = skt.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);
if (skArr.length) skv.innerHTML = '<span class="eld-chip-wrap" style="display:inline-flex;">' + skArr.map(function(sk){return '<span class="eld-sk-chip" style="padding:1px 5px;font-size:9.5px;" data-eld-skill="' + esc(sk) + '" data-eld-ctx="' + esc(mCtx) + '">' + esc(sk) + ' <span class="eld-item-i">ⓘ</span></span>';}).join('') + '</span>';
}
}
var extWrap = qOne(mb, 'eld-m-extwrap');
var extRaw = (mb.getAttribute('data-mextra') || '').trim();
if (extWrap) {
var segs = (extRaw && !/^\$\d+$/.test(extRaw)) ? (function(s){var r=[],c='',d=0;for(var i=0;i<s.length;i++){var ch=s[i];if(ch==='（'||ch==='(')d++;else if((ch==='）'||ch===')')&&d>0)d--;if(d===0&&(ch==='|'||ch==='｜')){if(c.trim())r.push(c.trim());c='';continue;}c+=ch;}if(c.trim())r.push(c.trim());return r;})(extRaw) : [];
var mSaddle = '', mAcc = '', mFeat = '', mCraft = '', mInj = '', mSpirit = '';
segs.forEach(function(sg){
if (/^马鞍[：:]/.test(sg)) mSaddle = sg.replace(/^马鞍[：:]/,'').trim();
else if (/^饰品[：:]/.test(sg)) mAcc = sg.replace(/^饰品[：:]/,'').trim();
else if (/^(?:专长|资质|资质与专长)[：:]/.test(sg)) mFeat = (mFeat ? (mFeat + '、') : '') + sg.replace(/^(?:专长|资质|资质与专长)[：:]/,'').trim();
else if (/^副职[：:]/.test(sg)) mCraft = sg.replace(/^副职[：:]/,'').trim();
else if (/^灵体[：:]/.test(sg)) mSpirit = (mSpirit ? (mSpirit + '；') : '') + sg.replace(/^灵体[：:]/,'').trim();
else if (/重伤休养至/.test(sg)) mInj = sg.trim();
});
var exHtml = '';
if (mInj) { exHtml += '<div class="eld-m-extrow"><span style="color:#ff9ea6;font-weight:bold;">🩹 ' + esc(mInj) + '（高级生命药水或圣·祭司高阶治愈可缩1天）</span></div>'; }
if (mSaddle) {
exHtml += '<div class="eld-m-extrow"><span class="eld-k">🪑 马鞍：</span>' + (mSaddle === '无' ? '<span style="color:#a6956c;">无（未系马鞍·不可骑乘）</span>' : '<span class="eld-item-chip clickable" data-eld-item="' + esc(mSaddle) + '" data-eld-ctx="' + esc(mCtx) + '">' + esc(mSaddle) + ' <span class="eld-item-i">ⓘ</span></span>') + '</div>';
}
if (mAcc && mAcc !== '无') {
var aParts = (function(s){var r=[],c='',d=0;for(var i=0;i<s.length;i++){var ch=s[i];if(ch==='（'||ch==='(')d++;else if((ch==='）'||ch===')')&&d>0)d--;if(d===0&&(ch==='·'||ch==='•'||ch===';'||ch==='；')){if(c.trim())r.push(c.trim());c='';continue;}c+=ch;}if(c.trim())r.push(c.trim());return r;})(mAcc);
exHtml += '<div class="eld-m-extrow"><span class="eld-k">💍 饰品：</span>' + aParts.map(function(ap){return '<span class="eld-item-chip clickable" data-eld-item="' + esc(ap) + '" data-eld-ctx="' + esc(mCtx) + '">' + esc(ap) + ' <span class="eld-item-i">ⓘ</span></span>';}).join('') + '</div>';
}
if (mFeat && mFeat !== '无') {
var fpArr = mFeat.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);
exHtml += '<div class="eld-m-extrow"><span class="eld-k">✦ 专长：</span>' + fpArr.map(function(fp){
var cls = fp.indexOf('【资质】') !== -1 ? 'eld-apt-pill' : 'eld-feat-pill';
return '<span class="' + cls + ' clickable" data-eld-feat="' + esc(fp) + '">' + esc(fp) + ' <span class="eld-item-i">ⓘ</span></span>';
}).join('') + '</div>';
}
if (mCraft && mCraft !== '无') {
var cpArr = mCraft.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);
exHtml += '<div class="eld-m-extrow"><span class="eld-k">🏅 副职：</span>' + cpArr.map(function(cp){
return '<span class="eld-craft-chip" data-eld-craft="' + esc(cp) + '" data-eld-vcraw="' + esc(mCraft) + '">' + esc(cp) + ' <span class="eld-item-i">ⓘ</span></span>';
}).join('') + '</div>';
}
exHtml += '<div class="eld-m-extrow"><span class="eld-k">✨ 灵体：</span>' + (mSpirit && mSpirit !== '无' ? '<span style="color:#e6e0ff;">' + esc(mSpirit) + '</span>' : '<span style="color:#8f846c;">无</span>') + '</div>';
if (exHtml) { extWrap.innerHTML = exHtml; extWrap.style.display = 'block'; }
}
});
}
}
function _eldPPair(s,d1,d2){var st0=String(s||'');if(/待继承/.test(st0)&&!/\d+\s*\/\s*\d+/.test(st0))return ['0','0','待继承·未附身'];var pm=st0.match(/(-?\d+)\s*\/\s*(\d+)(?:\s*[（(]([^）)]+)[）)])?/);return pm?[pm[1],pm[2],pm[3]||'']:[d1,d2,''];}
function _eldPctS(a,b){var n=parseFloat(a)||0,d=Math.max(1,parseFloat(b)||1);return Math.max(0,Math.min(100,Math.round(n*100/d)))+'%';}
function _eldFoldBare(rawStr,kind){
var s=String(rawStr||'无').trim();if(!s||s==='无'||s==='空'||s.indexOf('{')===-1)return esc(s||'无');
var re=/[^;；\n{}]+\{[^}]+\}/g,out=[],last=0,mm0;
while((mm0=re.exec(s))!==null){
var pre=s.slice(last,mm0.index).replace(/^[;；、,\s]+|[;；、,\s]+$/g,'');
if(pre)out.push(esc(pre));
last=re.lastIndex;
var it=mm0[0].trim(),mm=it.match(/^([^{]+)\{([^}]+)\}$/);
if(!mm){out.push(esc(it));continue;}
var nm=mm[1].trim(),ps=mm[2].split(/[|｜]/).map(function(x){return x.trim();});
if(kind==='mem'&&ps.length>=10){
var fv=_eldPPair(ps[6],'0','100'),hp2=_eldPPair(ps[7],'100','100'),mp2=_eldPPair(ps[8],'20','20'),ex2=_eldPPair(ps[9],'0','100'),ext=ps.slice(10).join('|');
out.push('<details class="eld-m-card"><summary class="eld-m-sum"><span>▸ '+esc(nm)+'</span><span class="eld-m-lv">'+esc(ps[1])+'</span><span class="eld-pres-badge" data-pres="'+esc(ext)+'">'+esc(ext)+'</span></summary><div class="eld-m-body" data-mctx="'+esc(ps[1]+' · '+ps[2])+'" data-mextra="'+esc(ext)+'"><div class="eld-m-top"><div><strong class="eld-m-nm">'+esc(nm)+'</strong> <span class="eld-k">· '+esc(ps[0])+' · '+esc(ps[1])+' '+esc(ps[2])+'</span></div><span class="eld-m-fv">♥ 好感 '+fv[0]+'/'+fv[1]+'<span class="eld-bar-note" data-bn="'+esc(fv[2])+'">'+esc(fv[2])+'</span></span></div><div class="eld-m-bars"><div class="eld-mb-r"><span class="eld-mb-l">生命</span><div class="eld-mb-t"><div class="eld-mb-f eld-bf-hp" style="width:'+_eldPctS(hp2[0],hp2[1])+';"></div></div><span class="eld-mb-n">'+hp2[0]+'/'+hp2[1]+'</span><span class="eld-bar-note" data-bn="'+esc(hp2[2])+'">'+esc(hp2[2])+'</span></div><div class="eld-mb-r"><span class="eld-mb-l">魔力</span><div class="eld-mb-t"><div class="eld-mb-f eld-bf-mp" style="width:'+_eldPctS(mp2[0],mp2[1])+';"></div></div><span class="eld-mb-n">'+mp2[0]+'/'+mp2[1]+'</span><span class="eld-bar-note" data-bn="'+esc(mp2[2])+'">'+esc(mp2[2])+'</span></div><div class="eld-mb-r"><span class="eld-mb-l">经验</span><div class="eld-mb-t"><div class="eld-mb-f eld-bf-ex" style="width:'+_eldPctS(ex2[0],ex2[1])+';"></div></div><span class="eld-mb-n">'+ex2[0]+'/'+ex2[1]+'</span><span class="eld-bar-note" data-bn="'+esc(ex2[2])+'">'+esc(ex2[2])+'</span></div></div><div class="eld-m-gd"><div class="eld-m-box eld-m-wbox"><span class="eld-k">武器：</span><span class="eld-m-wv">'+esc(ps[3])+'</span></div><div class="eld-m-box eld-m-abox"><span class="eld-k">防具：</span><span class="eld-m-av">'+esc(ps[4])+'</span></div><div class="eld-m-full eld-m-skbox"><span class="eld-k">技能：</span><span class="eld-vs eld-m-skv">'+esc(ps[5])+'</span></div><div class="eld-m-full eld-m-extwrap" style="display:none;"></div></div></div></details>');
}else if(kind==='est'&&ps.length>=7){
var cls='eld-ac-est',ic='🏰',mL='民心';
if(/龙威[：:]|巢律[：:]/.test(mm[2])){cls='eld-ac-drg';ic='🐉';mL='龙威';}
else if(/采血领民[：:]|血律[：:]/.test(mm[2])){cls='eld-ac-bld';ic='🦇';mL='威望';}
else if(/雇员[：:]|商誉[：:]/.test(mm[2])){cls='eld-ac-shp';ic='⚖️';mL='商誉';}
else if(/泊位[：:]|港誉[：:]|港建[：:]/.test(mm[2])){cls='eld-ac-prt';ic='🌊';mL='港誉';}
else if(/船员[：:]|士气[：:]/.test(mm[2])){cls='eld-ac-sea';ic='⚓';mL='士气';}
var _morSeg=ps.find(function(x){return /^(?:民心|威望|商誉|龙威|士气|港誉)[：:]/.test(x);})||ps[3];
var morP=_eldPPair(_morSeg,'70','100');
var _revSeg=ps.find(function(x){return /^(?:收支|周净税|周税收|周净利|周血税|周航运利|周矿利)[：:]/.test(x);})||'';
var _revVal=_revSeg?_revSeg.replace(/^[^：:]+[：:]/,'').trim():'';
out.push('<details class="eld-a-card '+cls+'"><summary class="eld-a-sum"><span>'+ic+' '+esc(nm)+'</span><span class="eld-a-sub">['+esc(ps[0])+']</span></summary><div class="eld-a-body"><div class="eld-a-top"><div><strong class="eld-a-nm">'+esc(nm)+'</strong> <span class="eld-a-k">· '+esc(ps[0])+' · '+esc(ps[1])+'</span></div>'+(_revVal?'<span class="eld-a-rev">💰 '+esc(_revVal)+'</span>':'')+'</div><div class="eld-a-bar"><span class="eld-a-bl">'+mL+'</span><div class="eld-a-bt"><div class="eld-a-bf" style="width:'+_eldPctS(morP[0],morP[1])+';"></div></div><span class="eld-a-bn">'+morP[0]+'/'+morP[1]+'</span></div><div class="eld-a-gd">'+ps.slice(2).map(function(x){return '<div class="eld-m-full">'+esc(x)+'</div>';}).join('')+'</div></div></details>');
}else if(kind==='nbr'&&ps.length>=6){
out.push('<details class="eld-a-card eld-ac-nbr"><summary class="eld-a-sum"><span>🗺️ '+esc(nm)+'</span><span class="eld-a-sub">['+esc(ps[0])+']</span><span class="eld-nbr-rel">'+esc(ps[2].replace(/^关系[：:]/,''))+'</span></summary><div class="eld-a-body"><div class="eld-nbr-sec"><div class="eld-nbr-sh">👑 邻主档案</div><div><strong class="eld-a-nm">'+esc(ps[1].replace(/^领主[：:]/,''))+'</strong></div><div class="eld-a-v">'+esc(ps[2])+'</div></div><div class="eld-nbr-sec"><div class="eld-nbr-sh">🏰 领地概况（'+esc(nm)+' · '+esc(ps[0])+'）</div><div class="eld-a-gd"><div class="eld-a-box">'+esc(ps[3])+'</div><div class="eld-a-box">'+esc(ps[4])+'</div><div class="eld-m-full">'+esc(ps[5])+'</div></div></div></div></details>');
}else if(kind==='qst'&&ps.length>=5){
out.push('<details class="eld-q-card"><summary class="eld-q-sum"><span>📜 '+esc(nm)+'</span><span class="eld-q-prg">'+esc(ps[0].replace(/^进度[：:]/,''))+'</span><span class="eld-q-ddl">⏳ '+esc(ps[4].replace(/^期限[：:]/,''))+'</span></summary><div class="eld-q-body"><div>'+esc(ps[2])+' ｜ '+esc(ps[1])+'</div><div>'+esc(ps[3])+'</div><div>'+esc(ps[4])+'</div></div></details>');
}else{out.push(esc(it));}
}
var tail=s.slice(last).replace(/^[;；、,\s]+|[;；、,\s]+$/g,'');
if(tail)out.push(esc(tail));
return out.join('');
}
function repairBareFolds(card){
if(!card)return;
var estRow=qOne(card,'eld-sp-row-asset'),nbrRow=qOne(card,'eld-sp-row-nbr');
var estVal=estRow?qOne(estRow,'eld-sp-rval'):null,nbrVal=nbrRow?qOne(nbrRow,'eld-sp-rval'):null;
if(estVal&&nbrVal){
var _nTxt=(nbrVal.textContent||'').trim();
if(!_nTxt||_nTxt==='无'){
var _eHtml=estVal.innerHTML||'';
var _leakM=_eHtml.match(/(?:<br\s*\/?>|\s)*(?:周边领主|周边邻领|周边势力|邻领)[：:]\s*([\s\S]+)$/);
if(_leakM&&_leakM[1]&&_leakM[1].indexOf('{')!==-1){
estVal.innerHTML=_eHtml.slice(0,_leakM.index).trim();
var _leakPlain=_leakM[1].replace(/<[^>]+>/g,'').trim();
nbrVal.innerHTML=_eldFoldBare(_leakPlain,'nbr');
}
}
}
[['eld-sp-row-asset','est'],['eld-sp-row-nbr','nbr'],['eld-sp-row-partner','mem'],['eld-sp-row-ally','mem'],['eld-sp-row-serv','mem'],['eld-sp-row-slave','mem'],['eld-sp-row-mount','mem'],['eld-sp-row-quest','qst']].forEach(function(pr){
var row=qOne(card,pr[0]),rv=row?qOne(row,'eld-sp-rval'):null;
if(!rv)return;
var childNodes=Array.prototype.slice.call(rv.childNodes);
var changed=false;
childNodes.forEach(function(nd){
if(nd.nodeType===3&&nd.nodeValue&&nd.nodeValue.indexOf('{')!==-1&&nd.nodeValue.indexOf('}')!==-1){
var tmp=doc.createElement('span');
tmp.innerHTML=_eldFoldBare(nd.nodeValue,pr[1]);
while(tmp.firstChild)rv.insertBefore(tmp.firstChild,nd);
rv.removeChild(nd);
changed=true;
}
});
if(changed)rv.setAttribute('data-bare-fixed','1');
});
}
var _ELD_PORTRAIT_CDN_ENABLED=true;
var _ELD_PORTRAIT_ALIAS={"Nihil":"尼希尔","余生剑士":"尼希尔","Miling":"蜜铃","Lingwei":"铃薇","Xuenuo":"雪糯","Mishuang":"米霜","Qingya":"青芽","Linglu":"铃露","馄饨":"空条馄饨","Sarah":"莎拉","赤狼女王":"莎拉","Nana":"娜娜","小红":"娜娜","灵罗娃娃":"格温","艾玛":"修女艾玛","白露":"掌柜白露","汉克":"老木匠汉克","老杰克":"潜渊老杰克","维斯珀":"维斯珀·暗潮","泡芙":"帕芙","小泡芙":"帕芙","格雷":"灰鼠","艾斯特尔":"艾丝特尔","塞西莉亚":"赛西莉亚","赛勒涅":"塞勒涅","赛壬娜":"塞壬娜","赛拉菲娜":"塞拉菲娜","赛拉斯":"塞拉斯","赛西尔":"塞西尔","赛薇拉":"塞薇拉","塞琳":"赛琳","塞蕾娜":"赛蕾娜","希尔薇":"希尔薇娅","艾尔菲":"艾尔菲娜","银枝婆婆":"银枝","阿瑶":"瑶瑶","贝阿特丽丝":"贝阿朵莉丝","维蕾娜·圣罗兰":"维蕾娜","艾莉希亚·圣瓦伦丁":"艾莉希亚","奥蕾莉丝·蒂娜":"奥蕾莉丝","贝拉·冯·海因茨":"贝拉","洛兰伯爵":"洛兰","玛莎大婶":"玛莎","大副老约翰":"老约翰","珊瑚姬":"米拉蕾娅","绯雪圣礼使":"诺艾尔","圣诞老人":"诺艾尔","女圣诞老人":"诺艾尔","莉薇":"奥莉薇亚","奥莉":"奥莉薇亚","花婆梅根":"梅根","麦饼摊阿婆":"梅根","车夫鲍勃":"鲍勃","老车夫":"鲍勃","卖花婆":"艾达","鹿裔卖花婆":"艾达","鞋匠皮特":"皮特","老修鞋匠":"皮特","码头工达伦":"达伦","吟游诗人里昂":"里昂","渔娘阿杏":"阿杏","吉姆":"老吉姆"};
var _ELD_PORTRAIT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["丝缇娜","伊丽丝","伊瑟琳","伊芙琳","伊莎贝拉","佩妮","修女艾玛","克劳德","克劳迪娅","克拉拉","克洛伊","克莱尔","克蕾雅","凛晶","加雷斯","卡洛琳","卡特琳娜","卡珊德拉","卡琳娜","卡蜜拉","卢克蕾齐娅","可可","叽咕","塞勒涅","塞壬娜","塞拉斯","塞拉菲娜","塞莱斯蒂娅","塞薇拉","塞西尔","夏洛特","夜璃","奥古斯都","奥德里奇","奥菲莉亚","奥萝拉","奥蕾莉丝","妮可拉","安洁","小铛","巴克","巴博萨","巴尔克","巴尔萨泽","巴顿","布伦希尔德","布伦达","布蕾尔","希娅","希尔芙","希尔菲","希尔薇娅","希尔达","希波吕忒","希露","帕芙","幽璃","幽纱","德拉科","扎哈拉","托比","掌柜白露","星岚","星璃","星遥","晴羽","朱迪思","枫影","格温","格温多琳","梅琳","梅菲丝","汐雅","沙琳","洛兰","洛琳","洛蒂","洛蕾莱","涅菲莉娅","温蒂","潜渊老杰克","灰鼠","炽绒","烈影","烬翼","爱茵莱斯特","玛拉基","玛格丽特","玛格达","玛琳娜","玛莎","珀光","珊妮","琴音","瑟琳娜","瑶瑶","璃月","瓦伦","瓦伦蒂娜","瓦尔基娅","瓦莱丽亚","白果","碎岩","科莱特","米娅","米拉蕾娅","米拉贝尔","米莉","米莉亚","米蕾娅","米露","粟米","糯糯","索兰雅","索林","索菲亚","织月","绒雪","绯夜","绯晶","绯莉娅","绯蕊","维克托","维多利亚","维奥莱特","维拉","维斯珀·暗潮","维蕾娜","绵朵","缇娅","罗莎琳德","翠蔓","翠鳞","老木匠汉克","老约翰","艾丝特尔","艾尔菲娜","艾拉丝","艾琳娜","艾莉希亚","艾莉诺","艾薇琳","芙兰卡","芙洛拉","芙蕾丝","芙蕾雅","芬里尔娅","芷兰","莉亚娜","莉兹","莉莉丝","莉莉姆","莉莉安","莉薇娅","莓糖","莫德","莫瑞丝","莫甘娜","莫里斯","莱拉","莹泡","菲奥娜","菲尔","菲莉丝","菲雪","萝丝","萨菲拉","蒂芙尼","蕾娜","蕾拉妮","蕾欧娜","蕾蒂西亚","蕾雯","薇尔","薇薇安","西格莉德","诺克蒂娅","诺拉","诺薇娅","贝拉","贝琳达","贝阿朵莉丝","赛琳","赛蕾娜","赛西莉亚","赤岩","赤璃","赫莲娜","银枝","阿塔兰忒","阿斯塔莉亚","阿斯特丽德","阿斯特拉","阿莱莎","阿黛尔","雪绒","雪莉","雷娜塔","霜翼","露娜","露米娜","露芽","露蜜儿","露西娅","露露","风铃","黛安娜","黛西","诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆"]);
var _ELD_PORTRAIT2_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆"]);
function _eldIsPortraitCdnOn(){
try{var v=topWin.localStorage.getItem('eld_vn_cdn');if(v==='1')return true;if(v==='0')return false;}catch(e){}
return !!_ELD_PORTRAIT_CDN_ENABLED;
}
function _eldGetVnStyle(){
try{var v=String(topWin.localStorage.getItem('eld_vn_style')||'nai5b');if(v==='nai5b'||v==='nai5'||v==='nai45'||v==='rand')return v;}catch(e){}
return 'nai5b';
}
function _eldGetVnPins(){
try{var p=JSON.parse(topWin.localStorage.getItem('eld_vn_pins')||'{}');if(p&&typeof p==='object')return p;}catch(e){}
return {};
}
function _eldSetVnPin(canon,vid){
try{var p=_eldGetVnPins();if(vid)p[canon]=String(vid);else delete p[canon];topWin.localStorage.setItem('eld_vn_pins',JSON.stringify(p));}catch(e){}
}
function _eldParseN5Mf(d){
var multi={};
if(d&&d.multi&&typeof d.multi==='object'&&!Array.isArray(d.multi)){
Object.keys(d.multi).forEach(function(k){
var v=d.multi[k];
if(Array.isArray(v)){
var arr=v.map(function(x){return String(x||'').split('/').pop().trim();}).filter(Boolean);
if(arr.length)multi[k]=arr;
}else if(typeof v==='number'&&v>=2){
var a=[k+'.webp'];for(var i=2;i<=v;i++)a.push(k+'_'+i+'.webp');multi[k]=a;
}
});
}
return {totalFiles:Number((d&&d.total_files)||0),multiCount:Object.keys(multi).length,multi:multi};
}
try{
if(topWin.localStorage.getItem('eld_vn_n5_mf_c')===_ELD_N5_COMMIT){
var _mfC=JSON.parse(topWin.localStorage.getItem('eld_vn_n5_mf')||'null');
if(_mfC){var _mp=_eldParseN5Mf(_mfC);topWin.__eldNai5Mf=_mp;topWin.__eldNai5Multi=_mp.multi;}
}
if(topWin.localStorage.getItem('eld_vn_n5b_mf_c')===_ELD_N5B_COMMIT){
var _mfCb=JSON.parse(topWin.localStorage.getItem('eld_vn_n5b_mf')||'null');
if(_mfCb){var _mpb=_eldParseN5Mf(_mfCb);topWin.__eldNai5bMf=_mpb;topWin.__eldNai5bMulti=_mpb.multi;}
}
}catch(e){}
var _ELD_N5A_INIT=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=[a[i]+'.webp',a[i]+'_2.webp'];return {totalFiles:330,multiCount:a.length,multi:m};})(["丝黛拉","伊索尔德","佩妮","克拉拉","凛晶","卡琳娜","卡蜜拉","卡西娅","卢克蕾齐娅","可可","塞勒涅","塞壬娜","塞莱斯蒂娅","塞薇拉","奥菲莉亚","奥萝拉","妮可拉","安洁","巴博萨","巴尔克","布伦希尔德","布伦达","布蕾尔","希娅","希尔瓦娜","希尔芙","希尔菲","帕芙","星汐","梅根","梅菲丝","洛琳","洛蕾莱","涅菲莉娅","烬翼","玛尔菲","珀光","琴音","瑟琳娜","瑶瑶","米拉蕾娅","米莉亚","糯糯","索菲亚","织月","绒雪","绯晶","维斯塔","绵朵","缇娅","罗莎琳德","翠蔓","翠鳞","老吉姆","芙蕾丝","莉莉姆","莉莉安","莹泡","菲奥娜","萨菲拉","蒂芙尼","蕾拉妮","薇奥拉","诺克蒂娅","贝琳达","贝阿朵莉丝","赤岩","赫莲娜","阿丽亚","阿莱莎","霜翼","露娜","露米娜","露芽","露蜜儿","露西娅","露露","黛西"]);
var _ELD_N5B_INIT=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=[a[i]+'.webp',a[i]+'_2.webp'];return {totalFiles:445,multiCount:a.length,multi:m};})(["丝缇娜","丝黛拉","伊瑟琳","伊索尔德","伊芙蕾","伊莎贝拉","伊莲娜","凛晶","凯瑟琳","卡拉","卡特琳娜","卡琳娜","卡蜜拉","卡西娅","卢克蕾齐娅","可可","塞壬娜","塞拉菲尔","塞莱斯蒂娅","塞薇拉","塞西尔","夏洛特","奥莉薇亚","奥菲莉亚","奥蕾拉","妮可拉","尤菲","巴博萨","巴尔克","巴尔萨泽","布伦希尔德","布兰琪","希娅","希尔瓦娜","希尔芙","希尔菲","希尔薇娅","希尔达","希波吕忒","希露","帕芙","幽璃","德拉科","扎哈拉","星岚","星汐","星璃","星遥","晴羽","枫影","格温","格温多琳","格蕾塔","梅琳","梅菲丝","汐琳","汐雅","沙琳","法芙娜","洛琳","洛蕾莱","海伦娜","涅菲莉娅","温妮","温蒂","炽绒","烈影","烬翼","爱茵莱斯特","玛尔菲","玛拉基","玛格丽特","珀光","珊妮","琴音","瑟兰","瑟琳娜","瑟莉丝","瑶瑶","璃月","瓦伦","瓦伦蒂娜","瓦尔基娅","瓦莱丽亚","白果","皮特","科莱特","米娅","米拉蕾娅","米拉贝尔","米洛拉","米莉","米莉亚","米蕾娅","米露","粟米","索兰雅","索林","索菲亚","织月","绒雪","绯夜","绯晶","绯莉娅","绯蕊","维克托","维多利亚","维奥莱特","维拉","维斯塔","维斯珀·暗潮","维罗妮卡","维蕾娜","绵朵","缇娅","翠蔓","翠鳞","老吉姆","艾丝特尔","艾尔莎","艾拉丝","艾琳娜","艾米雅","艾莉希亚","艾薇琳","艾达","芙洛拉","芙蕾丝","芙蕾雅","芬里尔娅","芷兰","莉亚娜","莉兹","莉莉姆","莉莉安","莓糖","莫妮卡","莫瑞丝","莫甘娜","莫里斯","莱拉","莹泡","菲奥娜","菲尔","菲莉丝","萨菲拉","蒂芙尼","蕾娜","蕾拉妮","蕾欧娜","蕾蒂西亚","蕾雯","薇奥拉","薇尔","薇薇安","西格莉德","诺克蒂娅","诺拉","诺艾尔","诺薇娅","贝拉","贝阿朵莉丝","赛琳","赛蕾娜","赛西莉亚","赤岩","赤璃","赫莲娜","里昂","银枝","阿丽亚","阿塔兰忒","阿撒托莉","阿斯塔莉亚","阿斯特丽德","阿斯特拉","阿杏","阿莱莎","阿黛尔","雪绒","雪莉","雷娜塔","霜翼","露丝卡","露娜","露米娜","露芽","露蜜儿","露西娅","露露","风铃","黛安娜","黛西"]);
if(!topWin.__eldNai5Mf||!topWin.__eldNai5Mf.totalFiles){topWin.__eldNai5Mf=_ELD_N5A_INIT;topWin.__eldNai5Multi=_ELD_N5A_INIT.multi;}
if(!topWin.__eldNai5bMf||!topWin.__eldNai5bMf.totalFiles){topWin.__eldNai5bMf=_ELD_N5B_INIT;topWin.__eldNai5bMulti=_ELD_N5B_INIT.multi;}

if(!topWin.__eldRandPick)topWin.__eldRandPick={};
function _eldFetchOneMf(bases,commit,lsKey,lsCKey,mfProp,multiProp,force){
try{if(!force&&topWin.localStorage.getItem(lsCKey)===commit&&topWin[mfProp]&&topWin[mfProp].totalFiles)return Promise.resolve(true);}catch(e){}
var bIdx=(typeof topWin.__eldBestCdnIdx==='number'&&topWin.__eldBestCdnIdx>=0&&topWin.__eldBestCdnIdx<bases.length)?topWin.__eldBestCdnIdx:0;
var order=[bIdx];for(var oi=0;oi<bases.length;oi++){if(oi!==bIdx)order.push(oi);}
var idx=0;
function tryNext(){
if(idx>=order.length)return Promise.resolve(false);
var bi=order[idx++];
var url=bases[bi]+'manifest.json';
var opt={cache:force?'no-cache':'default'};
var ctrl=null,tm=null;
try{if(typeof topWin.AbortController==='function'){ctrl=new topWin.AbortController();opt.signal=ctrl.signal;tm=setTimeout(function(){try{ctrl.abort();}catch(e){}},6000);}}catch(e){}
return fetch(url,opt).then(function(r){if(tm)clearTimeout(tm);if(!r||!r.ok)throw new Error('http');return r.json();}).then(function(d){
if(!d||typeof d!=='object')throw new Error('json');
var parsed=_eldParseN5Mf(d);
topWin[mfProp]=parsed;topWin[multiProp]=parsed.multi;topWin.__eldBestCdnIdx=bi;
try{topWin.localStorage.setItem(lsKey,JSON.stringify(d));topWin.localStorage.setItem(lsCKey,commit);}catch(e){}
return true;
}).catch(function(){if(tm)clearTimeout(tm);return tryNext();});
}
return tryNext();
}
function _eldFetchNai5Manifest(force){
if(!_eldIsPortraitCdnOn())return Promise.resolve(false);
return Promise.all([
_eldFetchOneMf(_ELD_PORTRAIT_N5_BASES,_ELD_N5_COMMIT,'eld_vn_n5_mf','eld_vn_n5_mf_c','__eldNai5Mf','__eldNai5Multi',force),
_eldFetchOneMf(_ELD_PORTRAIT_N5B_BASES,_ELD_N5B_COMMIT,'eld_vn_n5b_mf','eld_vn_n5b_mf_c','__eldNai5bMf','__eldNai5bMulti',force)
]).then(function(res){
var ok=!!(res[0]||res[1]);
if(ok&&_eldGetVnStyle()==='rand'&&typeof topWin.__eldRefreshPortraits==='function'){topWin.__eldRefreshPortraits();}
return ok;
});
}
function _eldMakeCdnUrls(bases,file){
var enc=encodeURIComponent(file);
var bIdx=(typeof topWin.__eldBestCdnIdx==='number'&&topWin.__eldBestCdnIdx>=0&&topWin.__eldBestCdnIdx<bases.length)?topWin.__eldBestCdnIdx:0;
var out=[bases[bIdx]+enc];
for(var bi=0;bi<bases.length;bi++){if(bi!==bIdx)out.push(bases[bi]+enc);}
return out;
}
function _eldGetPortraitVariants(spk){
var vs=[];
var spkS=_eldT2S(spk);
var canon=_ELD_PORTRAIT_ALIAS[spkS]||_ELD_PORTRAIT_ALIAS[spk]||spkS;
var customUrl='';try{var pm=JSON.parse(topWin.localStorage.getItem('eld_npc_portraits')||'{}')||{};customUrl=String(pm[spk]||pm[canon]||'').trim();}catch(e){}
if(customUrl)vs.push({id:'custom:'+canon,style:'custom',label:'自定义',urls:[customUrl]});
if(_eldIsPortraitCdnOn()&&_ELD_PORTRAIT_SET[canon]){
var mfB=(topWin.__eldNai5bMulti&&Array.isArray(topWin.__eldNai5bMulti[canon])&&topWin.__eldNai5bMulti[canon].length)?topWin.__eldNai5bMulti[canon]:[canon+'.webp'];
for(var mb=0;mb<mfB.length;mb++){
var fnb=String(mfB[mb]||'').trim();if(!fnb)continue;
var lblb=mfB.length>1?(mb===0?'NAI 5·B主':(mb===1?'NAI 5·B副':'NAI 5·B#'+(mb+1))):'NAI 5·B';
vs.push({id:'nai5b:'+fnb,style:'nai5b',label:lblb,urls:_eldMakeCdnUrls(_ELD_PORTRAIT_N5B_BASES,fnb)});
}
var mfA=(topWin.__eldNai5Multi&&Array.isArray(topWin.__eldNai5Multi[canon])&&topWin.__eldNai5Multi[canon].length)?topWin.__eldNai5Multi[canon]:[canon+'.webp'];
for(var ma=0;ma<mfA.length;ma++){
var fna=String(mfA[ma]||'').trim();if(!fna)continue;
var lbla=mfA.length>1?(ma===0?'NAI 5·A主':(ma===1?'NAI 5·A副':'NAI 5·A#'+(ma+1))):'NAI 5·A';
vs.push({id:'nai5:'+fna,style:'nai5',label:lbla,urls:_eldMakeCdnUrls(_ELD_PORTRAIT_N5_BASES,fna)});
}
var b45=_ELD_PORTRAIT2_SET[canon]?_ELD_PORTRAIT2_BASES:_ELD_PORTRAIT_BASES;
vs.push({id:'nai45:'+canon+'.webp',style:'nai45',label:'NAI 4.5',urls:_eldMakeCdnUrls(b45,canon+'.webp')});
}
return vs;
}
function _eldPickPortraitVariant(spk){
var vs=_eldGetPortraitVariants(spk);
if(!vs.length)return null;
if(vs[0].style==='custom')return vs[0];
var spkS=_eldT2S(spk);
var canon=_ELD_PORTRAIT_ALIAS[spkS]||_ELD_PORTRAIT_ALIAS[spk]||spkS;
var pins=_eldGetVnPins(),pv=pins[canon]||'';
if(pv){for(var pi=0;pi<vs.length;pi++){if(vs[pi].id===pv)return vs[pi];}}
var st=_eldGetVnStyle();
if(st==='nai5b'||st==='nai5'||st==='nai45'){for(var is=0;is<vs.length;is++){if(vs[is].style===st)return vs[is];}}
if(st==='rand'){
var rp=topWin.__eldRandPick[canon];
if(rp){for(var ri=0;ri<vs.length;ri++){if(vs[ri].id===rp)return vs[ri];}}
var pick=vs[Math.floor(Math.random()*vs.length)];
topWin.__eldRandPick[canon]=pick.id;
return pick;
}
return vs[0];
}
function _eldGetPortraitUrls(spk){
var v=_eldPickPortraitVariant(spk);
return v?v.urls.slice():[];
}
topWin.__eldGetPortraitUrls=_eldGetPortraitUrls;
topWin.__eldGetPortraitVariants=_eldGetPortraitVariants;
topWin.__eldPickPortraitVariant=_eldPickPortraitVariant;
topWin.__eldGetVnStyle=_eldGetVnStyle;
topWin.__eldGetVnPins=_eldGetVnPins;
topWin.__eldSetVnPin=_eldSetVnPin;
topWin.__eldFetchNai5Manifest=_eldFetchNai5Manifest;
topWin.__eldPortraitSet=Object.keys(_ELD_PORTRAIT_SET);
topWin.__eldPortrait2Set=Object.keys(_ELD_PORTRAIT2_SET);
topWin.__eldPortraitAlias=_ELD_PORTRAIT_ALIAS;
try{if(!topWin.__eldNai5Mf||!topWin.__eldNai5bMf)setTimeout(function(){_eldFetchNai5Manifest(false);},300);}catch(e){}
topWin.__eldFacTheme=_ELD_FAC_THEME;
var _ELD_LOC_BASES=_ELD_PORTRAIT_BASES.map(function(u){return u.replace('/portraits/','/locations/');});
var _ELD_LOC_MATCH=[["est_baron_west","est_baron_west","晨露领·白石男爵庄园","晨露领|白石男爵庄园|白石男爵堡","h"],["est_viscount_mid","est_viscount_mid","银溪南岸·子爵商道庄园","银溪南岸|子爵商道庄园|狮心子爵堡","h"],["est_count_inner","est_count_inner","紫薇晴坡·伯爵大庄园","紫薇晴坡|伯爵大庄园|紫薇晴坡伯爵堡","h"],["est_holy_grant","est_holy_grant","白百合圣赐庄园","白百合圣赐庄园|白百合圣辉堡","h"],["est_holydk_fort","est_holydk_fort","圣焰龙堡大领","圣焰龙堡","d"],["est_freehold","est_freehold","灰风自由自治领·灰风自由寨","灰风自由寨|灰风自由自治领|灰风自由领","n"],["est_drg_cliff","est_drg_cliff","霜焰悬崖栖巢","霜焰悬崖栖巢|霜焰栖巢","d"],["est_drg_keep","est_drg_keep","赤曜秘窟龙堡","赤曜秘窟龙堡|赤曜龙堡","d"],["est_blood_manor","est_blood_manor","绯雾暗夜庄园·绯雾血堡","绯雾暗夜庄园|绯雾血堡|绯雾庄园","m"],["est_shop_mid","est_shop_mid","金穗微风商行","金穗微风商行","n"],["est_guild_cross","est_guild_cross","鎏金驼铃商行","鎏金驼铃商行","n"],["est_ship_sloop","est_ship_sloop","“星帆号”单桅武装快船","星帆号","s"],["est_ship_brig","est_ship_brig","“破浪号”双桅武装商船","破浪号","s"],["dg_mossmine","dg_mossmine","一阶·苔石狼嗥古矿窟","苔石狼嗥古矿窟|苔石矿窟|荒草狼穴|废弃苔藓矿洞|灰岩狼穴","n"],["dg_sluice","dg_sluice","二阶·潮蚀沉钟旧水闸","潮蚀沉钟旧水闸|沉钟旧闸|沉船旧闸|断塔毒蛛地窟","s"],["dg_sunspire","dg_sunspire","三阶·炽沙日轮太阳碑廊","炽沙日轮太阳碑廊|灼沙太阳碑廊|太阳碑廊|炽沙碑廊","d"],["dg_frostlair","dg_frostlair","四阶·冰脊古龙眠寒窟","冰脊古龙眠寒窟|冰脊古代龙眠秘窟|古龙眠寒窟|冰脊寒窟","d"],["dg_starabyss","dg_starabyss","五阶·太古星辉裂隙深渊","太古星辉裂隙深渊|星辉裂隙深渊|深渊裂隙地窟","c"],["abyss_canyon","abyss_canyon","深渊峡谷 · 堕落龙渊","深渊峡谷|极北深渊裂谷|堕落龙渊|诺克蒂娅的龙巢","d"],["und_prison","und_prison","铁棘塔B1潮汐水牢","铁棘塔.*水牢|潮汐水牢|B1.*水牢","h"],["bld_broken_spear","bld_broken_spear","罗布尔·断矛酒馆","断矛酒馆|断矛酒肆|罗布尔酒馆","n"],["bld_silver_bell","bld_silver_bell","圣都·银铃旅店","银铃旅店|“银铃”旅店","h"],["bld_broken_anchor","bld_broken_anchor","潮风港·断锚水手酒馆","断锚水手酒馆|断锚酒馆","s"],["bld_bridge_inn","bld_bridge_inn","银溪渡·桥头旅店","桥头旅店","h"],["bld_shadow_lounge","bld_shadow_lounge","夜宴王都·星月暗影酒廊","星月暗影酒廊|暗影集市酒廊|暗影酒廊","m"],["bld_royal_palace","bld_royal_palace","圣都·圣辉皇宫与蔷薇御花园","圣辉皇宫|蔷薇御花园","h"],["bld_grand_cathedral","bld_grand_cathedral","圣都·大圣堂中枢与白百合禁区","大圣堂|白百合禁区|圣母寝殿|白荆棘圣殿","h"],["bld_guild_hq","bld_guild_hq","圣都·冒险者协会总署(星盘母殿)","冒险者协会总署|星盘母殿|圣都冒险者协会","h"],["bld_magic_academy","bld_magic_academy","圣都·皇家魔导学院与星象魔导塔","皇家魔导学院|星象魔导塔|魔导学院","h"],["bld_maid_manor","bld_maid_manor","圣都·白石专属女仆公馆","白石专属女仆公馆|白石女仆公馆|白石女仆协会总馆|女仆公馆","h"],["bld_dew_contract","bld_dew_contract","圣都·晨露自愿契约所","晨露自愿契约所|晨露契约所","h"],["bld_auction_hall","bld_auction_hall","圣都·鎏金穹顶大拍卖行","鎏金穹顶|大拍卖行|皇家商会总行|万国金秤大道","h"],["bld_ironthorn_prison","bld_ironthorn_prison","圣都·铁棘塔海崖重刑狱","铁棘塔","h"],["bld_gwen_shop","bld_gwen_shop","学者巷·莓霜针线屋","莓霜针线屋|甜心裁缝铺","h"],["bld_rusty_key","bld_rusty_key","罗布尔·锈钥匙地下黑市","锈钥匙|罗布尔黑市|地下黑市","n"],["bld_dwarf_forge","bld_dwarf_forge","黑炉街·索林矮人锻造坊","矮人锻造坊|铜须铁匠铺|黑炉街","n"],["bld_palemoon_keep","bld_palemoon_keep","血雾带·苍月孤堡","苍月孤堡","m"],["bld_elf_throne","bld_elf_throne","翡翠林海·精灵树冠王庭","树冠王庭|银叶王座|精灵王庭|精灵王宫","e"],["bld_obsidian_throne","bld_obsidian_throne","黑曜魔宫·绯月王座厅","绯月王座厅|黑曜魔宫(?!·夜宴王都)","m"],["bld_molten_hall","bld_molten_hall","赤焰王庭·熔金殿堂","熔金殿堂|龙眠黑曜宫|玫瑰露台","d"],["und_sewer","und_sewer","圣都旧城排水道·古墓","地下排水道|旧城排水道|旧城区排水道|圣都排水道|沉钟暗市|旧日地下墓穴","h"],["und_crack","und_crack","黑暗森林地裂暗道","地裂暗道|黑曜地裂","m"],["und_blood","und_blood","绯雾暗渠秘道","绯雾暗渠|苍月秘道","m"],["und_drow","und_drow","幽暗地渊·黑曜蕈城","黑曜蕈城|幽暗地渊|暗月渊都|主母议会殿","m"],["und_temple","und_temple","沉没星辉神殿地下裂隙","沉没星辉神殿|星辉裂隙深渊|星辉祭坛","c"],["bld_bell_tree","bld_bell_tree","绯铃花海 · 听风铃树","听风铃树|听风古树|听风铃","n"],["bld_honey_gallery","bld_honey_gallery","绯铃花海 · 晒蜜玻璃廊","晒蜜玻璃廊|原木风栅|晒蜜廊","n"],["bld_salt_pavilion","bld_salt_pavilion","绯铃花海 · 岩盐石桌花亭","岩盐石桌花亭|岩盐花亭|石桌花亭","n"],["bld_bell_village","bld_bell_village","绯铃花海 · 花藤角魔木屋群","花藤角魔木屋|悬铃风车廊|角魔木屋","n"],["bell_meadow","bell_meadow","绯铃花海 · 晨露牧风原","绯铃花海|晨露牧风原|绯铃角魔聚落","n"],["bld_mirror_ice","bld_mirror_ice","寒镜雪洼 · 寒镜蓝冰台","寒镜蓝冰台|蓝冰台|镜面冰台","n"],["bld_snow_brewery","bld_snow_brewery","寒镜雪洼 · 霜米冰窟酒坊","霜米冰窟酒坊|冰窟酒坊|雪兔酿酒坊","n"],["bld_frost_rice","bld_frost_rice","寒镜雪洼 · 冰泉雪米梯田","冰泉雪米梯田|雪米梯田|雪米田","n"],["bld_rabbit_igloo","bld_rabbit_igloo","寒镜雪洼 · 毛皮雪屋群","雪兔毛皮雪屋|冰崖雪屋|雪兔雪屋","n"],["snow_rabbit_hollow","snow_rabbit_hollow","寒镜雪洼 · 霜米冰窟","寒镜雪洼|霜米冰窟|雪兔洼","n"],["bld_oak_dewhall","bld_oak_dewhall","铃兰荫林 · 巨橡树心集露厅","巨橡树心集露厅|树心集露厅|集露厅","e"],["bld_lily_moss","bld_lily_moss","铃兰荫林 · 铃兰晨露苔台","铃兰晨露苔台|晨露苔台|铃兰苔台","e"],["bld_pinecone_granary","bld_pinecone_granary","铃兰荫林 · 树顶松果储粮屋","树顶松果储粮屋|松果储粮屋|松果屋","e"],["bld_fairy_spring","bld_fairy_spring","铃兰荫林 · 萤火聚灵泉","萤火晨露聚灵泉|聚灵泉|花苞藤亭","e"],["lily_fairy_glade","lily_fairy_glade","铃兰荫林 · 橡果微光谷","铃兰荫林|橡果微光谷|妖精微光谷","e"],["amber_post","amber_post","风语长原 · 琥珀商道驿站","琥珀商道驿站|古巨石阵|琥珀驿站|风蚀巨石阵","n"],["sunken_temple","sunken_temple","风语长原 · 沉没星辉神殿遗迹","沉没星辉神殿遗迹|星辉神殿遗迹|星辉遗迹","n"],["wheat_bridge","wheat_bridge","风语长原 · 麦穗岗与断桥村","麦穗岗|断桥村","h"],["ash_outpost","ash_outpost","风语长原 · 灰烬营与蚀月哨","灰烬营|蚀月哨","m"],["moonlight_altar","moonlight_altar","翡翠林海 · 月光祭坛与生命泉眼","月光祭坛|生命泉眼|精灵圣泉","e"],["sigh_outpost","sigh_outpost","翡翠林海 · 叹息古林巡逻哨所","叹息古林|叹息巡逻哨所|精灵巡逻哨所","e"],["glow_flower_valley","glow_flower_valley","翡翠高原 · 荧光花谷","荧光花谷|星露花亭|月华共鸣灵池","e"],["mist_deer_valley","mist_deer_valley","翡翠高原 · 雾隐鹿谷","雾隐鹿谷|百草雾屋|苔藓茸角工坊|灵泉暖浴池","e"],["hot_spring_drg","hot_spring_drg","极北龙域 · 炽泉栖谷","炽泉栖谷|龙翼温泉镇|巨龙熔泉","d"],["rotbone_hills","rotbone_hills","荒野 · 腐骨地穴与灰岩丘陵","腐骨地穴|灰岩丘陵营地|灰岩丘陵","m"],["harpy_cliff","harpy_cliff","魔境东缘 · 风啸云崖与羽冠悬巢","风啸云崖|羽冠悬巢","n"],["slime_cavern","slime_cavern","无垠大平原地下 · 虹光钟乳溶洞","虹光钟乳溶洞|凝胶秘沼","m"],["dream_abyss","dream_abyss","永夜魔境 · 裂梦迷渊","裂梦迷渊","m"],["purple_mist_valley","purple_mist_valley","永夜魔境 · 紫雾幻谷与魅影庄园","紫雾幻谷|魅影庄园|夜昙幻梦汤屋","m"],["bone_wastes","bone_wastes","永夜魔境 · 永眠骸骨荒原与冥府骨殿","永眠骸骨荒原|冥府骨殿|骸骨荒原","m"],["bld_dawn_plaza","bld_dawn_plaza","圣都 · 青铜钟楼与晨曦广场","晨曦广场|青铜钟楼|白荆棘圣像","h"],["bld_healing_house","bld_healing_house","圣都 · 圣都施疗院","圣都施疗院|白百合救济院|施疗院","h"],["bld_inquisition","bld_inquisition","圣都 · 异端审问庭驻所","异端审问庭驻所|审问庭驻所|抑魔黑曜地牢","h"],["bld_goldscale_hq","bld_goldscale_hq","圣都 · 万国金秤大道与皇家商会总行","万国金秤大道|皇家商会总行|金秤大道","h"],["bld_knight_arena","bld_knight_arena","圣都 · 圣银骑士团演武场","圣银骑士团演武场|圣银演武场|骑士团校场","h"],["bld_grand_theater","bld_grand_theater","圣都 · 圣火湾大剧场","圣火湾大剧场|圣火大剧场","h"],["bld_royal_library","bld_royal_library","圣都 · 皇家大图书馆","皇家大图书馆|绯红丝绒夜宴沙龙|白石执事行会","h"],["bld_sunken_market","bld_sunken_market","圣都 · 下城沉钟暗市","沉钟暗市","h"],["bld_iron_shackle","bld_iron_shackle","罗布尔 · 南门泥街与“铁枷”奴隶场","铁枷奴隶场|南门泥街|铁枷商会|奴隶场","n"],["bld_robul_guild","bld_robul_guild","罗布尔 · 冒险者协会大厅","罗布尔冒险者协会|罗布尔协会|边境协会大厅","n"],["bld_graystone_market","bld_graystone_market","罗布尔 · 灰石百族杂货市","灰石百族杂货市|灰石杂货市|百族杂货市","n"],["bld_goldwheat_inn","bld_goldwheat_inn","橡木开拓镇 · “金麦穗”酒馆与早市","金麦穗酒馆|金麦穗|橡木早市","h"],["bld_drg_forge","bld_drg_forge","龙脊王城 · 火山地热锻造坊","地热锻造坊|万翼栖廊|龙脊锻坊|鎏金宝窟鉴赏行","d"],["bld_shadow_alchemy","bld_shadow_alchemy","夜宴王都 · 暗影炼金工坊","暗影炼金工坊","m"],["bld_mirage_tower","bld_mirage_tower","绯砂绿洲 · 千帆沙港与赤狐幻蜃楼","赤狐幻蜃楼|幻蜃楼","n"],["bld_core_anvil","bld_core_anvil","铁砧堡 · 地心天砧大熔炉","地心天砧|大熔炉","n"],["bld_star_library","bld_star_library","阿卡迪亚 · 星辉大书库","星辉大书库|星辉秘塔书库","n"],["bld_gear_wheel","bld_gear_wheel","科洛诺斯 · 星轨巨轮工坊","星轨巨轮","n"],["bld_alchemy_spire","bld_alchemy_spire","奥蕾莉亚 · 琉璃炼金圣塔","琉璃炼金圣塔|琉璃圣塔","h"],["bld_velvet_loom","bld_velvet_loom","维尔薇特 · 银梭纺都华服圣殿","华服圣殿|银梭纺都华服圣殿","h"],["bld_azure_feast","bld_azure_feast","蔚蓝港 · 东海饕餮渔火大食街","饕餮渔火|东海大食街|蔚蓝食街","s"],["bld_star_sanctum","bld_star_sanctum","星陨悬庭 · 星母圣殿内殿与母池","星母圣殿内殿|星辉母池|星穹王座","c"],["wonder_cathedral","wonder_cathedral","奇观 · 白百合星辉大圣堂","白百合星辉大圣堂","h"],["wonder_council","wonder_council","奇观 · 万族议会穹顶","万族议会穹顶","n"],["wonder_lighthouse","wonder_lighthouse","奇观 · 太古海神灯塔","太古海神灯塔","s"],["wonder_dragonhall","wonder_dragonhall","奇观 · 赤曜星辰龙殿","赤曜星辰龙殿","d"],["wonder_goldtower","wonder_goldtower","奇观 · 金秤圣贸总塔","金秤圣贸总塔","h"],["wonder_starship","wonder_starship","奇观 · 太古星帆旗舰核心","太古星帆核心|太古星帆旗舰","s"],["wonder_bloodtemple","wonder_bloodtemple","奇观 · 永夜绯月圣殿","永夜绯月圣殿","m"],["est_npc_ironoak","est_npc_ironoak","铁橡男爵庄园（加雷斯领）","铁橡男爵庄园|铁橡石堡","h"],["est_npc_crystal","est_npc_crystal","琉璃泉伯爵庄园（艾薇琳领）","琉璃泉伯爵庄园|琉璃泉庄园","h"],["est_npc_goldwheat","est_npc_goldwheat","金穗白玉公爵堡领（格温多琳领）","金穗白玉公爵堡|金穗白玉堡","h"],["est_npc_blackreef","est_npc_blackreef","黑礁海崖侯爵庄园（卡珊德拉领）","黑礁海崖侯爵庄园|黑礁海崖庄园","h"],["est_npc_eveningwine","est_npc_eveningwine","月光晚风子爵庄园（艾莉诺领）","月光晚风子爵庄园|月光晚风庄园","h"],["est_npc_silverbridge","est_npc_silverbridge","银桥伯爵河谷堡（洛兰领）","银桥伯爵河谷堡|银桥河谷堡","h"],["est_npc_whitelaw","est_npc_whitelaw","白石天平庄园（奥古斯都领）","白石天平庄园","h"],["est_npc_blackthorn","est_npc_blackthorn","黑荆棘巡礼庄园（薇薇安领）","黑荆棘巡礼庄园|圣银黑荆棘小堡","h"],["est_npc_whitedew","est_npc_whitedew","白露百合圣庄（赛西莉亚领）","白露百合圣庄","h"],["est_npc_whitelion","est_npc_whitelion","白狮曙光堡庄（克蕾雅领）","白狮曙光堡庄|白狮曙光堡","h"],["est_npc_dawnwind","est_npc_dawnwind","晨风羽箭猎庄（洛琳领）","晨风羽箭猎庄","h"],["est_npc_moonpigeon","est_npc_moonpigeon","月影白鸽小筑（赛琳领）","月影白鸽小筑","h"],["est_npc_goldstar","est_npc_goldstar","曜金星辉庄园（索菲亚领）","曜金星辉庄园","h"],["est_npc_quietbell","est_npc_quietbell","静铃符文小庄（诺拉领）","静铃符文小庄","h"],["sky_halo","holy_cap","白荆棘天穹光环","白荆棘天穹光环|天穹光环","c"],["sky_rift","rift_lake","界隙高空时空裂缝","界隙高空|时空裂缝|时空裂隙|裂隙天瀑","c"],["sky_fall","sky_fall","悬空天瀑·虹环灵池","悬空天瀑|虹环灵池","c"],["sky_thermal","sky_thermal","龙域地热升流航道","地热升流|升流航道","c"],["sky_keep","cloud_keep","断云赤棘空堡(空坪)","断云赤棘空堡[^\\n]*空坪|断云空堡[^\\n]*空坪|空坪","c"],["sky_sat","sky_sat","七浮岩·云牧草甸","七浮岩|云牧草甸|云雾暖泉|星辉矿簇|太古禁殿","c"],["sea_fogreef","sea_fogreef","沉雾黑礁湾","沉雾黑礁湾|黑礁湾|雾锚暗坞","s"],["sea_wreck","sea_wreck","迷雾沉船坟场","迷雾沉船坟场|沉船坟场","s"],["sea_atoll","sea_atoll","星陨环礁","星陨环礁","s"],["sea_crimson","sea_crimson","赤礁自由港","赤礁自由港|碎礁黑港|碎礁深海沟|东海暗礁带","s"],["sea_brokenanchor","sea_brokenanchor","断锚流放岛","断锚流放岛|流放岛|黑旗议会|血潮角斗场","s"],["sea_tidewhisper","sea_tidewhisper","潮歌雾礁市","潮歌雾礁市|雾礁市|海渊浮市|潮汐暗拍亭","s"],["sea_sailbay","sea_sailbay","风帆荒湾（自由建港锚地）","风帆荒湾|风帆湾|荒湾木栈","n"],["sea_mermaid","sea_mermaid","海底人鱼宫殿","海底人鱼宫殿|人鱼宫殿|千丈光珊瑚塔","s"],["amber_wine","amber_wine","晚风谷·琥珀酿酒镇","琥珀酿酒镇|琥珀酿酒|晚风谷酿酒","h"],["whitedew_abbey","whitedew_abbey","白露溪·圣泉修道院镇","圣泉修道院镇|白露溪|圣泉修道院|白露百合","h"],["birch_farm","birch_farm","白桦农庄·溪谷伐木村","白桦农庄|溪谷伐木村|外围村落带","h"],["herb_village","herb_village","百草坡·药香村","百草坡|药香村","h"],["lily_valley","lily_valley","三叶草谷·铃兰村","三叶草谷|铃兰村","h"],["windmill_town","windmill_town","云絮原·风车牧羊镇","云絮原|风车牧羊镇|牧羊镇","h"],["coldpine","coldpine","寒松堡·矿冶镇","寒松堡|矿冶镇","h"],["mistpine","mistpine","雾松里·温泉驿镇","雾松里|温泉驿镇|雾松","h"],["starfall_mine","starfall_mine","落星矿镇·辉石谷","落星矿镇|辉石谷","h"],["sea_azure","azure_port","蔚蓝港·鲜鳞湾","蔚蓝港[·•]鲜鳞湾","h"],["freshscale","freshscale","鲜鳞湾·渔火村","鲜鳞湾|渔火村|白沙赶海村","h"],["seabuckthorn","seabuckthorn","沙棘驿·驼铃镇","沙棘驿|驼铃镇","h"],["holy_cap","holy_cap","圣都·圣辉城","圣都|圣辉城|圣城|白石之都|圣辉皇宫|蔷薇御花园|圣都皇宫|大圣堂|圣母寝殿|白百合禁区|白百合|圣银骑士团|白荆棘圣殿|圣都演武场|圣辉演武场|皇宫演武场|圣裔|内寝殿|晨曦广场|青铜钟楼|红瓦平民坊|钟声里|圣火港|圣火湾|晨露集市|晨露百货|金鸢尾|学者巷|常春藤|白石市政厅|高等法院|白石女仆公馆|白石专属女仆公馆|女仆公馆|白石执事行会|执事行会|晨露契约所|晨露自愿契约所|施疗院|救济院|收容所|慈幼|审问庭|督查院|巡查司|银铃旅店|白石工坊街|铁棘塔|金秤大道|皇家商会|铸币局|大拍卖行|皇家魔导|魔导学院|魔导塔|圣都大图书馆|皇家大图书馆|绯红丝绒|假面沙龙|官署|检控司|度支司|典仪院|审计署|白石天平|黑荆棘|月影白鸽|静铃符文|圣银蔷薇|圣枪白石|协会总署|星盘母殿|审判石碑|圣都内城|圣辉内城|圣都中城|圣辉中城|圣都下城|圣辉下城|圣都外环|圣辉外环","h"],["oak_town","oak_town","橡木开拓镇","橡木开拓镇|橡木|西境边防|橡木边防|金麦穗|老兵铁匠铺|铁橡男爵|铁橡庄园|铁橡堡|晨风羽箭|羽箭猎庄|青石镇边|晨露领|白石男爵堡|西境开拓带","h"],["root_market","root_market","树根集市·雾隐鹿谷","树根集市|雾隐鹿谷|灵泉林地|鹿谷|百草雾屋|灵泉暖浴池|浣纱溪|茸角工坊|苔藓茸角|古桦篝火坪|雾幕守望哨塔|静谧鹿角林|鹿角林|叹息古林|荧光花谷|星露花亭|月华共鸣","e"],["blood_castle","blood_castle","绯月古堡·紫雾幻谷","绯月古堡|苍月孤堡|绯雾血堡|绯雾庄园|绯雾暗夜庄园|紫雾幻谷|魅影庄园|裂梦迷渊|梦晶断崖|血雾带|夜昙梦雾|夜昙幻梦|夜昙汤屋|梦舞剧场|调香阁|紫晶温巢|血族古堡","m"],["bell_city","bell_city","晨钟城·晚风谷","晨钟城|金穗原|晚风谷|金穗庄园|金穗白玉|金穗堡|公爵堡|月光晚风|月光葡萄|紫薇晴坡|伯爵堡|内环腹地","h"],["centaur_plain","centaur_plain","苍风圣原","苍风圣原|奔雷古高原|万蹄风环都|风息圣泉|千矛竞速|鞍铠圣坊|琥珀商道|风语长原|无垠大平原|麦穗岗|断桥村|古巨石阵|虹光钟乳溶洞|凝胶秘沼|灰岩丘陵|灰岩营地","n"],["aurelia","aurelia","奥蕾莉亚","奥蕾莉亚|琉璃泉城|琉璃泉|百草谷|琉璃药香|药香女仆|炼金公会|炼金之都|琉璃庄园|琉璃堡|曜金星辉|曜金庄园","h"],["dark_palace","dark_palace","黑曜魔宫·夜宴王都","黑曜魔宫|夜宴王都|暗影集市|绯月王座厅|断剑禁塔|暗影炼金|深渊魔导|夜宴暗影斗技场|鬼火赌坊|魔境夜巷|魔王宫|魔族王都","m"],["frostiron","frostiron","霜铁要塞","霜铁要塞|北线长城|驯龙高塔|白狮曙光|霜铁镇北|龙骑停机坪|飞龙高塔|北境防线|霜铁","h"],["world_tree","world_tree","世界神树·翡翠林海","世界神树|翡翠林海|树冠王庭|银叶王座|月光祭坛|生命泉眼|精灵圣泉|翡翠高原|精灵王国|银蜜采花村|星露织风|古树回音","e"],["snake_valley","snake_valley","盘蛇温泉谷·骸骨荒原","盘蛇温泉谷|硫磺暖沼|暖沼|草药岩棚|黑曜哨崖|暖泉浅池|永眠骸骨荒原|骸骨荒原|冥府骨殿|乱葬岗|死灵禁区","m"],["star_well","star_well","星月古井驿（赤狐夜行水驿）","星月古井驿|星月古井|古井驿|沙海观星驿","n"],["redrock_lion","redrock_lion","红岩狮垒·烈阳石村","红岩狮垒|烈阳石村|狮裔部落","n"],["amber_salt","amber_salt","琥珀盐泉村（盐泉海陆聚落）","琥珀盐泉村|琥珀盐泉|盐泉村","n"],["bone_gorge","bone_gorge","枯骨沙峡·沙盗黑市营","枯骨沙峡|沙盗黑市营|沙盗黑市|流沙黑市","n"],["crimson_desert","crimson_desert","赤沙大荒漠·绯砂绿洲","赤沙大荒漠|鎏金沙海|绯砂绿洲|幻蜃楼|烈阳砺刃场|烈阳斗技场|千帆沙港|绯砂夜市","n"],["twilight_pass","twilight_pass","暮色峡谷·风啸云崖","暮色峡谷|魔狼营地|风啸云崖|羽冠悬巢|暖羽织巢|云海晒果|风铃空中邮站|暮色狼骨街|灰烬营|蚀月哨","m"],["sky_court","sky_court","星陨悬庭·星母圣殿","星陨悬庭|浮空列岛|浮空岛|星母圣殿|星辉白玉城|断云检戒台|云幕星障|观星书库|星茶露台|星辉母池","c"],["robul","robul","罗布尔","罗布尔|断矛|黑炉街|锈钥匙|铁枷|南门泥街|灰石百族杂货市|百族杂货市|金秤百族货栈|铜须铁匠铺","n"],["dragon_city","dragon_city","龙脊王城","龙脊王城|地热锻造坊|炽泉栖谷|万翼栖廊|巨龙熔泉|鎏金宝窟|宝窟鉴赏行|龙脊外市|龙翼温泉镇","d"],["silverfrost","silverfrost","银霜镇","银霜镇|凛冬圣脊|寒风孤崖|磐岩矿营|雪狐冰晶工坊|雪山温泉驿|磐岩热酒窟|寒带商镇|银霜","n"],["mirror_lake","mirror_lake","天镜圣湖·银溪渡","天镜圣湖|银溪渡|银溪|银波行旅|银桥伯爵|银桥河谷堡|银桥堡|桥头旅店","h"],["dark_forest","dark_forest","黑暗森林·蛛网宫","黑暗森林|蛛网巢穴|蛛网织命|腐骨地穴|菌灯夜茶|吊篮集市|银丝织造|千丝树冠|暗夜密林","m"],["red_court","red_court","赤焰王庭","赤焰王庭|熔金殿堂|龙眠黑曜宫|火山熔岩带|玫瑰露台|蒂娜皇室|雷炎熔岩裂谷|极北荒崖","d"],["chronos","chronos","科洛诺斯","科洛诺斯|齿轮重镇|辉石深层矿道|蘑菇烤窑|发条城|技师之都","n"],["velvet","velvet","维尔薇特","维尔薇特|银梭纺都|银梭礼仪|银梭大道|裁缝之都","h"],["snow_post","snow_post","雪线哨站","雪线哨站|黑曜堡垒|碎石谷|冻原霜火|霜焰悬崖栖巢|极北雪线南崖","d"],["frost_dome","frost_dome","霜花暖穹","霜花暖穹|极光玻璃村|幼龙托育苑|白龙酿酒花房|白龙家园","d"],["ice_canyon","ice_canyon","冰晶峡谷","冰晶峡谷|极光结界塔|冰晶矿脉|冰晶矿洞|白龙领|极夜冰雷秘谷","d"],["silveranchor","silveranchor","银锚湾","银锚湾|海务总署|百船坞|海风女仆分署|银锚船坞|远洋母港","h"],["rift_lake","rift_lake","界隙天坠湖","界隙天坠湖|天坠湖|无源星湖|裂穹之镜|悬空裂隙天瀑","c"],["arcadia","arcadia","阿卡迪亚","阿卡迪亚|星辉秘塔|附魔之都|铭文公会|星辉大书库","n"],["moonhook","moonhook","月钩岬","月钩岬|垂钓港镇|百竿栈桥|海盐鱼汤馆|海钓公会","h"],["warcry","warcry","战歌原野","战歌原野|霜蹄部落|断崖废堡|战歌角斗场|霜蹄","n"],["tidewind","tidewind","潮风港","潮风港|海鸥湾|潮风海风|断锚水手|靖波海湾","h"],["azure_port","azure_port","蔚蓝港","蔚蓝港|料理之都|美食家公会|美食公会|蔚蓝","h"],["cloud_keep","cloud_keep","断云赤棘空堡","断云赤棘空堡|断云空堡|赤棘空堡|裂云峰","h"],["starbay_main","starbay_main","碎星海湾·人鱼海域入口","碎星海湾|人鱼海域|星光浅湾|珊瑚浅湾","s"],["dragon_nest","dragon_nest","炽光龙巢","炽光龙巢|陨星孵育谷|龙巢暖崖|龙巢","d"],["whitestone","whitestone","白石关","白石关|扼喉要塞|入京关隘|帝国海关","h"],["thunder_step","thunder_step","雷鸣岩阶","雷鸣岩阶|暴风豪饮营|龙脊斗技坑","d"],["anvil","anvil","铁砧堡","铁砧堡|锻造之都|地心天砧|铁砧","n"],["dragon_cliff","dragon_cliff","陨龙圣崖","陨龙圣崖|龙语石碑林|太古龙语","d"],["sea_tidewind","tidewind","潮风港军港","潮风港|海鸥湾","h"],["sea_starbay","starbay_main","碎星海湾","碎星海湾","s"],["sea_anchor","silveranchor","银锚湾远洋母港","银锚湾","h"],["sea_moon","moonhook","月钩岬海钓浅海","月钩岬","h"]];
topWin.__eldResolveLoc=function(locStr){
var s=_eldT2S(String(locStr||'').replace(/^📍\s*/,'').trim());if(!s||s==='未知')return null;
for(var i=0;i<_ELD_LOC_MATCH.length;i++){
var it=_ELD_LOC_MATCH[i];
try{if(new RegExp(it[3]).test(s))return {id:it[0],cid:it[1],name:it[2],fac:it[4]||'n'};}catch(e){}
}
return null;
};
var _ELD_LOC2_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-2@626695d8bf0e066b84de960be73967a5d9af6aed/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-2@626695d8bf0e066b84de960be73967a5d9af6aed/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-2@626695d8bf0e066b84de960be73967a5d9af6aed/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-2/626695d8bf0e066b84de960be73967a5d9af6aed/locations/'
];
var _ELD_NIGHT2_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["bld_royal_palace","bld_grand_cathedral","bld_guild_hq","bld_magic_academy","bld_maid_manor","bld_dew_contract","bld_auction_hall","bld_ironthorn_prison","bld_gwen_shop","bld_silver_bell","bld_broken_spear","bld_dwarf_forge","bld_rusty_key","bld_broken_anchor","bld_bridge_inn","bld_obsidian_throne","bld_shadow_lounge","bld_palemoon_keep","bld_elf_throne","bld_molten_hall"]);
var _ELD_LOC3_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5cafc9816b6a270855687a82d55bfa83ea582725/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5cafc9816b6a270855687a82d55bfa83ea582725/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5cafc9816b6a270855687a82d55bfa83ea582725/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-3/5cafc9816b6a270855687a82d55bfa83ea582725/locations/'
];
var _ELD_LOC3_DAY_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["star_well", "redrock_lion", "amber_salt", "bone_gorge"]);
var _ELD_NIGHT3_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["star_well", "redrock_lion", "amber_salt", "bone_gorge", "est_baron_west", "est_viscount_mid", "est_count_inner", "est_holy_grant", "est_holydk_fort", "est_freehold", "est_drg_cliff", "est_drg_keep", "est_shop_mid", "est_guild_cross", "est_ship_sloop", "est_ship_brig"]);
var _ELD_LOC4_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@a662a00422d26196e0a5b602b60fd18abcf194bb/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@a662a00422d26196e0a5b602b60fd18abcf194bb/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@a662a00422d26196e0a5b602b60fd18abcf194bb/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/a662a00422d26196e0a5b602b60fd18abcf194bb/locations/'
];
var _ELD_LOC4_DAY_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["amber_post", "ash_outpost", "bell_meadow", "bld_alchemy_spire", "bld_azure_feast", "bld_bell_tree", "bld_bell_village", "bld_core_anvil", "bld_dawn_plaza", "bld_drg_forge", "bld_fairy_spring", "bld_frost_rice", "bld_gear_wheel", "bld_goldscale_hq", "bld_goldwheat_inn", "bld_grand_theater", "bld_graystone_market", "bld_healing_house", "bld_honey_gallery", "bld_inquisition", "bld_iron_shackle", "bld_knight_arena", "bld_lily_moss", "bld_mirage_tower", "bld_mirror_ice", "bld_oak_dewhall", "bld_pinecone_granary", "bld_rabbit_igloo", "bld_robul_guild", "bld_royal_library", "bld_salt_pavilion", "bld_shadow_alchemy", "bld_snow_brewery", "bld_star_library", "bld_star_sanctum", "bld_sunken_market", "bld_velvet_loom", "bone_wastes", "dream_abyss", "est_npc_blackreef", "est_npc_blackthorn", "est_npc_crystal", "est_npc_dawnwind", "est_npc_eveningwine", "est_npc_goldstar", "est_npc_goldwheat", "est_npc_ironoak", "est_npc_moonpigeon", "est_npc_quietbell", "est_npc_silverbridge", "est_npc_whitedew", "est_npc_whitelaw", "est_npc_whitelion", "glow_flower_valley", "harpy_cliff", "hot_spring_drg", "lily_fairy_glade", "mist_deer_valley", "moonlight_altar", "purple_mist_valley", "rotbone_hills", "sigh_outpost", "slime_cavern", "snow_rabbit_hollow", "sunken_temple", "wheat_bridge", "wonder_bloodtemple", "wonder_cathedral", "wonder_council", "wonder_dragonhall", "wonder_goldtower", "wonder_lighthouse", "wonder_starship"]);
var _ELD_NIGHT4_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["amber_post", "ash_outpost", "bell_meadow", "bld_alchemy_spire", "bld_azure_feast", "bld_bell_tree", "bld_bell_village", "bld_core_anvil", "bld_dawn_plaza", "bld_drg_forge", "bld_fairy_spring", "bld_frost_rice", "bld_gear_wheel", "bld_goldscale_hq", "bld_goldwheat_inn", "bld_grand_theater", "bld_graystone_market", "bld_healing_house", "bld_honey_gallery", "bld_inquisition", "bld_iron_shackle", "bld_knight_arena", "bld_lily_moss", "bld_mirage_tower", "bld_mirror_ice", "bld_oak_dewhall", "bld_pinecone_granary", "bld_rabbit_igloo", "bld_robul_guild", "bld_royal_library", "bld_salt_pavilion", "bld_snow_brewery", "bld_star_library", "bld_star_sanctum", "bld_velvet_loom", "est_npc_blackreef", "est_npc_blackthorn", "est_npc_crystal", "est_npc_dawnwind", "est_npc_eveningwine", "est_npc_goldstar", "est_npc_goldwheat", "est_npc_ironoak", "est_npc_moonpigeon", "est_npc_quietbell", "est_npc_silverbridge", "est_npc_whitedew", "est_npc_whitelaw", "est_npc_whitelion", "glow_flower_valley", "harpy_cliff", "hot_spring_drg", "lily_fairy_glade", "mist_deer_valley", "moonlight_altar", "rotbone_hills", "sigh_outpost", "snow_rabbit_hollow", "sunken_temple", "wheat_bridge", "wonder_cathedral", "wonder_council", "wonder_dragonhall", "wonder_goldtower", "wonder_lighthouse", "wonder_starship"]);
var _ELD_SHOP_LOC_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5a960ab1bdcb6423247672e070c66232a6a48a51/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5a960ab1bdcb6423247672e070c66232a6a48a51/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5a960ab1bdcb6423247672e070c66232a6a48a51/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-3/5a960ab1bdcb6423247672e070c66232a6a48a51/locations/'
];
var _ELD_SHOP_LOC_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["shop_smith", "shop_alch", "shop_cafe", "shop_lux", "shop_mount", "shop_pawn"]);
var _ELD_NIGHT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["amber_post", "ash_outpost", "bell_meadow", "bld_alchemy_spire", "bld_azure_feast", "bld_bell_tree", "bld_bell_village", "bld_core_anvil", "bld_dawn_plaza", "bld_drg_forge", "bld_fairy_spring", "bld_frost_rice", "bld_gear_wheel", "bld_goldscale_hq", "bld_goldwheat_inn", "bld_grand_theater", "bld_graystone_market", "bld_healing_house", "bld_honey_gallery", "bld_inquisition", "bld_iron_shackle", "bld_knight_arena", "bld_lily_moss", "bld_mirage_tower", "bld_mirror_ice", "bld_oak_dewhall", "bld_pinecone_granary", "bld_rabbit_igloo", "bld_robul_guild", "bld_royal_library", "bld_salt_pavilion", "bld_snow_brewery", "bld_star_library", "bld_star_sanctum", "bld_velvet_loom", "est_npc_blackreef", "est_npc_blackthorn", "est_npc_crystal", "est_npc_dawnwind", "est_npc_eveningwine", "est_npc_goldstar", "est_npc_goldwheat", "est_npc_ironoak", "est_npc_moonpigeon", "est_npc_quietbell", "est_npc_silverbridge", "est_npc_whitedew", "est_npc_whitelaw", "est_npc_whitelion", "glow_flower_valley", "harpy_cliff", "hot_spring_drg", "lily_fairy_glade", "mist_deer_valley", "moonlight_altar", "rotbone_hills", "sigh_outpost", "snow_rabbit_hollow", "sunken_temple", "wheat_bridge", "wonder_cathedral", "wonder_council", "wonder_dragonhall", "wonder_goldtower", "wonder_lighthouse", "wonder_starship","shop_smith", "shop_alch", "shop_cafe", "shop_lux", "shop_mount", "shop_pawn","star_well", "redrock_lion", "amber_salt", "bone_gorge", "est_baron_west", "est_viscount_mid", "est_count_inner", "est_holy_grant", "est_holydk_fort", "est_freehold", "est_drg_cliff", "est_drg_keep", "est_shop_mid", "est_guild_cross", "est_ship_sloop", "est_ship_brig","holy_cap","robul","oak_town","mirror_lake","bell_city","aurelia","arcadia","chronos","velvet","anvil","azure_port","freshscale","tidewind","moonhook","silveranchor","frostiron","silverfrost","dragon_city","crimson_desert","starbay_main","ice_canyon","frost_dome","dragon_nest","dragon_cliff","snow_post","thunder_step","red_court","cloud_keep","whitestone","amber_wine","whitedew_abbey","herb_village","lily_valley","windmill_town","seabuckthorn","coldpine","mistpine","starfall_mine","birch_farm","warcry","centaur_plain","rift_lake","world_tree","root_market","snake_valley","sky_court","sky_sat","sky_fall","sky_thermal","sea_crimson","sea_wreck","sea_atoll","sea_fogreef","sea_brokenanchor","sea_tidewhisper","sea_sailbay","bld_royal_palace","bld_grand_cathedral","bld_guild_hq","bld_magic_academy","bld_maid_manor","bld_dew_contract","bld_auction_hall","bld_ironthorn_prison","bld_gwen_shop","bld_silver_bell","bld_broken_spear","bld_dwarf_forge","bld_rusty_key","bld_broken_anchor","bld_bridge_inn","bld_obsidian_throne","bld_shadow_lounge","bld_palemoon_keep","bld_elf_throne","bld_molten_hall"]);
var _ELD_PARENT_BLDS={"holy_cap":{"n":"圣都·圣辉城","f":"h","b":[["bld_royal_palace","👑","圣辉皇宫"],["bld_grand_cathedral","⛪","大圣堂中枢"],["bld_guild_hq","⚔️","协会总署"],["bld_magic_academy","🔮","魔导学院"],["bld_maid_manor","🫖","女仆公馆"],["bld_dew_contract","📜","晨露契约所"],["bld_auction_hall","⚖️","鎏金拍卖行"],["bld_ironthorn_prison","⛓️","铁棘塔"],["bld_gwen_shop","🍰","莓霜针线屋"],["bld_silver_bell","🔔","银铃旅店"],["est_holy_grant","✨","白百合圣赐庄园"],["bld_dawn_plaza","🔔","晨曦广场"],["bld_healing_house","🏥","圣都施疗院"],["bld_inquisition","⚖️","审问庭驻所"],["bld_goldscale_hq","💰","金秤大道总行"],["bld_knight_arena","🛡️","圣银演武场"],["bld_grand_theater","🎭","圣火湾大剧场"],["bld_royal_library","📚","皇家大图书馆"],["bld_sunken_market","🕳️","沉钟暗市"],["est_npc_blackthorn","🖤","黑荆棘巡礼庄园"],["est_npc_whitelaw","⚖️","白石天平庄园"],["est_npc_moonpigeon","🕊️","月影白鸽小筑"],["est_npc_quietbell","🎐","静铃符文小庄"],["est_npc_blackreef","🌊","黑礁海崖庄园"]]},"robul":{"n":"罗布尔","f":"n","b":[["bld_broken_spear","🍺","断矛酒馆"],["bld_dwarf_forge","⚒️","矮人锻造坊"],["bld_rusty_key","🗝️","锈钥匙黑市"],["est_freehold","🏕️","灰风自由寨"],["est_guild_cross","💰","鎏金驼铃商行"],["bld_iron_shackle","⛓️","铁枷奴隶场"],["bld_robul_guild","⚔️","罗布尔协会"],["bld_graystone_market","🧺","灰石百族杂货市"]]},"tidewind":{"n":"潮风港","f":"s","b":[["bld_broken_anchor","⚓","断锚酒馆"]]},"mirror_lake":{"n":"天镜圣湖·银溪渡","f":"h","b":[["bld_bridge_inn","🌉","桥头旅店"],["est_viscount_mid","🏰","银溪子爵庄园"],["est_shop_mid","⚖️","金穗微风商行"],["est_npc_silverbridge","🌉","银桥伯爵河谷堡"]]},"dark_palace":{"n":"黑曜魔宫·夜宴王都","f":"m","b":[["bld_obsidian_throne","👑","绯月王座厅"],["bld_shadow_lounge","🍸","暗影酒廊"],["bld_shadow_alchemy","🧪","暗影炼金坊"]]},"blood_castle":{"n":"绯月古堡·紫雾幻谷","f":"m","b":[["bld_palemoon_keep","🌙","苍月孤堡"],["est_blood_manor","🦇","绯雾暗夜血堡"]]},"world_tree":{"n":"世界神树·翡翠林海","f":"e","b":[["bld_elf_throne","🌿","树冠王庭"]]},"red_court":{"n":"赤焰王庭","f":"d","b":[["bld_molten_hall","🔥","熔金殿堂"]]},"oak_town":{"n":"橡木开拓镇","f":"h","b":[["est_baron_west","🏰","晨露男爵庄园"],["bld_goldwheat_inn","🍺","金麦穗酒馆"],["est_npc_ironoak","🛡️","铁橡男爵庄园"],["est_npc_dawnwind","🏹","晨风羽箭猎庄"]]},"bell_city":{"n":"晨钟城·晚风谷","f":"h","b":[["est_count_inner","👑","紫薇伯爵庄园"],["est_npc_goldwheat","👑","金穗白玉公爵堡"],["est_npc_eveningwine","🍇","月光晚风庄园"]]},"frostiron":{"n":"霜铁要塞","f":"h","b":[["est_holydk_fort","🐉","圣焰龙堡大领"],["est_npc_whitelion","🦁","白狮曙光堡庄"]]},"snow_post":{"n":"雪线哨站","f":"d","b":[["est_drg_cliff","🐉","霜焰悬崖栖巢"]]},"dragon_city":{"n":"龙脊王城","f":"d","b":[["est_drg_keep","🐉","赤曜秘窟龙堡"],["bld_drg_forge","🔥","地热锻造坊"]]},"silveranchor":{"n":"银锚湾","f":"s","b":[["est_ship_sloop","⚓","星帆号快船"],["est_ship_brig","⚓","破浪号商船"]]},"crimson_desert":{"n":"绯砂绿洲","f":"n","b":[["bld_mirage_tower","🏮","赤狐幻蜃楼"]]},"anvil":{"n":"铁砧堡","f":"n","b":[["bld_core_anvil","⚒️","地心天砧大熔炉"]]},"arcadia":{"n":"阿卡迪亚","f":"n","b":[["bld_star_library","✨","星辉大书库"]]},"chronos":{"n":"科洛诺斯","f":"n","b":[["bld_gear_wheel","⚙️","星轨巨轮工坊"]]},"aurelia":{"n":"奥蕾莉亚","f":"h","b":[["bld_alchemy_spire","🧪","琉璃炼金圣塔"],["est_npc_crystal","💎","琉璃泉庄园"],["est_npc_goldstar","🌟","曜金星辉庄园"]]},"velvet":{"n":"维尔薇特","f":"h","b":[["bld_velvet_loom","🧵","华服圣殿"]]},"azure_port":{"n":"蔚蓝港","f":"s","b":[["bld_azure_feast","🍢","饕餮渔火食街"]]},"sky_court":{"n":"星陨悬庭","f":"c","b":[["bld_star_sanctum","🌌","星母圣殿内殿"]]},"whitedew_abbey":{"n":"白露溪·修道院","f":"h","b":[["est_npc_whitedew","🤍","白露百合圣庄"]]},"bell_meadow":{"n":"绯铃花海 · 晨露牧风原","f":"n","b":[["bld_bell_tree","🔔","听风铃树"],["bld_honey_gallery","🍯","晒蜜玻璃廊"],["bld_salt_pavilion","🧂","岩盐石桌花亭"],["bld_bell_village","🏡","花藤角魔木屋"]]},"snow_rabbit_hollow":{"n":"寒镜雪洼 · 霜米冰窟","f":"n","b":[["bld_mirror_ice","🧊","寒镜蓝冰台"],["bld_snow_brewery","🍶","霜米冰窟酒坊"],["bld_frost_rice","🌾","冰泉雪米梯田"],["bld_rabbit_igloo","🏠","毛皮雪屋群"]]},"lily_fairy_glade":{"n":"铃兰荫林 · 橡果微光谷","f":"e","b":[["bld_oak_dewhall","🌳","巨橡树心集露厅"],["bld_lily_moss","🌼","铃兰晨露苔台"],["bld_pinecone_granary","🌰","树顶松果储粮屋"],["bld_fairy_spring","💧","萤火聚灵泉"]]}};
var _ELD_BLD_PARENT=(function(p){var m={};Object.keys(p).forEach(function(pk){(p[pk].b||[]).forEach(function(it){m[it[0]]=pk;});});return m;})(_ELD_PARENT_BLDS);
function _eldIsNightTime(tStr){
var s=String(tStr||''),m=s.match(/(\d{1,2})\s*[:：]\s*\d{2}/);
if(m){var h=parseInt(m[1],10);return (h>=19||h<6);}
return /深夜|午夜|子夜|夜晚|入夜|星夜|月夜/.test(s);
}
var _ELD_FEST_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9/locations_fest/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9/locations_fest/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9/locations_fest/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-3/a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9/locations_fest/'
];
var _ELD_FEST_LIST=[{"id":"fest_aurora_dragon","ic":"❄️","n":"极光龙祭暨赤焰试炼","dateLbl":"1月15日–17日","dates":[[1,15,3]],"fac":"d","jump":"dragon_city","loc":"龙脊王城 · 赤焰王庭 · 霜花暖穹","cids":["dragon_city","red_court","frost_dome","thunder_step","bld_molten_hall"],"sub":"万年极光垂落雪脊 · 极光冰雕台、熔泉宴与驼铃大市（魔晶寒铁翻倍 · 露丝卡限定现身）"},{"id":"fest_white_lily","ic":"🌸","n":"白百合圣咏节 & 春巡礼","dateLbl":"3月15日 / 4月12日–14日","dates":[[3,15,1],[4,12,3]],"fac":"h","jump":"holy_cap","loc":"圣都大圣堂 · 白露溪 · 树根集市","cids":["holy_cap","whitedew_abbey","root_market","world_tree","bld_grand_cathedral","est_holy_grant"],"sub":"大圣堂白百合花海与浮花马车春市（庄园药草名酒+30% · 薇奥拉盛装巡游弹唱）"},{"id":"fest_founding_tourney","ic":"🦁","n":"狮心圣辉建国祭 & 骑士比武","dateLbl":"6月21日","dates":[[6,21,1]],"fac":"h","jump":"holy_cap","loc":"圣都演武场 · 晨钟城","cids":["holy_cap","bell_city","bld_royal_palace"],"sub":"女皇检阅皇家蔷薇骑士团与金穗骑士比武大会（优胜赏30金、精良/魔导神兵与皇室举荐信）"},{"id":"fest_star_tide","ic":"🌊","n":"东海噬星大潮","dateLbl":"7月20日–22日","dates":[[7,20,3]],"fac":"s","jump":"moonhook","loc":"月钩岬 · 碎星海湾 · 东海诸港","cids":["moonhook","sea_moon","starbay_main","sea_starbay","sea_wreck","tidewind","sea_tidewind","silveranchor","sea_anchor","azure_port","sea_azure","sea_tidewhisper"],"sub":"双月极退潮浮现百年古礁与沉船宝滩（垂钓奇物翻倍·港口关税暴涨 · 汐琳限定现身）"},{"id":"fest_harvest_wine","ic":"🍷","n":"丰收金穗节 & 晚风谷酿酒祭","dateLbl":"9月28日","dates":[[9,28,1]],"fac":"h","jump":"amber_wine","loc":"晚风谷 · 晨钟城 · 铃兰村","cids":["bell_city","amber_wine","lily_valley"],"sub":"敲开头桶圣辉琥珀红酒与烈火陈年麦酒，铃兰村蜂蜜麦饼大赛与秋收篝火夜"},{"id":"fest_blood_masquerade","ic":"🎭","n":"绯月假面夜宴·霜月主祭","dateLbl":"10月31日–11月2日","dates":[[10,31,3]],"fac":"m","jump":"dark_palace","loc":"夜宴王都 · 绯月古堡 · 苍月孤堡","cids":["dark_palace","blood_castle","bld_obsidian_throne","bld_shadow_lounge","bld_palemoon_keep","est_blood_manor"],"sub":"猩红满月年度最高规格暗夜假面舞会（血酒奇货+40% · 瑟兰限量售千面幻纱面具）"},{"id":"fest_thousand_boats","ic":"🏮","n":"鲜鳞湾千舟渔火祭 & 百鱼宴","dateLbl":"11月12日","dates":[[11,12,1]],"fac":"s","jump":"freshscale","loc":"鲜鳞湾·渔火村 · 蔚蓝港","cids":["freshscale","azure_port","sea_azure"],"sub":"百艘渔船橙红鱼油灯排成海面灯河，夏洛特坐镇百鱼宴擂台与7折秋海鲜夜市"},{"id":"fest_christmas","ic":"🎄","n":"白荆棘圣诞节·圣夜颂歌日","dateLbl":"12月24日–25日","dates":[[12,24,2]],"fac":"h","jump":"holy_cap","loc":"圣都晨曦广场 · 人族全境","cids":["holy_cap","bld_grand_cathedral","bld_silver_bell","robul","oak_town","bell_city","mirror_lake","aurelia","velvet","silverfrost","mistpine","est_baron_west","est_viscount_mid","est_count_inner","est_holy_grant"],"sub":"冬青银松圣树与红冬青圣诞夜市（8折/商行+15%/民心+3/赠礼×1.5 · 诺艾尔发红袜盲盒）"}];
var _ELD_FEST_MAP=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i].id]=a[i];return m;})(_ELD_FEST_LIST);
function _eldIsDateInFest(mo,dy,f){
var md=[0,31,28,31,30,31,30,31,31,30,31,30,31];
for(var i=0;i<f.dates.length;i++){
var r=f.dates[i],fm=r[0],fd=r[1],sp=r[2]||1;
if(mo===fm&&dy>=fd&&dy<fd+sp)return true;
var ov=(fd+sp-1)-(md[fm]||30),nm=(fm%12)+1;
if(ov>0&&mo===nm&&dy>=1&&dy<=ov)return true;
}
return false;
}
function _eldMatchActiveFest(tStr,cid){
var mm=String(tStr||'').match(/(\d{1,2})月(\d{1,2})日/);if(!mm)return null;
var mo=parseInt(mm[1],10),dy=parseInt(mm[2],10);
for(var i=0;i<_ELD_FEST_LIST.length;i++){
var f=_ELD_FEST_LIST[i];
if(_eldIsDateInFest(mo,dy,f)){
if(!cid||f.cids.indexOf(cid)!==-1)return f;
}
}
return null;
}
function _eldGetFestUrls(fid,fallbackUrls){
if(!fid||!_ELD_FEST_MAP[fid]||!_eldIsPortraitCdnOn())return Array.isArray(fallbackUrls)?fallbackUrls:[];
var bIdx=(typeof topWin.__eldBestCdnIdx==='number'&&topWin.__eldBestCdnIdx>=0&&topWin.__eldBestCdnIdx<_ELD_FEST_BASES.length)?topWin.__eldBestCdnIdx:0;
var order=[bIdx];for(var bi=0;bi<_ELD_FEST_BASES.length;bi++){if(bi!==bIdx)order.push(bi);}
var out=[];for(var fi=0;fi<order.length;fi++)out.push(_ELD_FEST_BASES[order[fi]]+fid+'.webp');
if(Array.isArray(fallbackUrls)&&fallbackUrls.length)out=out.concat(fallbackUrls);
return out;
}
function _eldOpenFestGallery(onJump){
var old=doc.getElementById('eld-fest-gal-ov');if(old)old.remove();
var curSt=getLatestStat(),curT=(curSt&&curSt.时间)||'';
var curF=_eldMatchActiveFest(curT,'');
var cardsH=_ELD_FEST_LIST.map(function(f){
var isNow=!!(curF&&curF.id===f.id);
var urls=_eldGetFestUrls(f.id,[]);
var u0=urls[0]||'',fb0=esc(urls.slice(1).join('|'));
var subLbl=f.ic+' '+f.dateLbl+' ｜ '+f.loc+' ｜ '+f.sub;
return '<div class="eld-bgal-item"'+(isNow?' style="border-color:#ffe082;box-shadow:0 0 10px rgba(255,224,130,.32);"':'')+'>'
+'<div class="eld-bgal-imgw" data-fgal-zoom="1" data-loc-name="'+esc(f.ic+' '+f.n)+'" data-loc-fac="'+esc(f.fac||'h')+'" data-loc-sub="'+esc(subLbl)+'" data-loc-url="'+esc(u0)+'" data-loc-fb="'+fb0+'">'
+(u0?('<img src="'+esc(u0)+'" data-fb="'+fb0+'" alt="'+esc(f.n)+'" referrerpolicy="no-referrer" loading="eager" onload="window.__eldPinCdn&&window.__eldPinCdn(this)" onerror="var fb=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);var w=this.parentNode;if(fb.length){var nx=fb.shift();this.setAttribute(\'data-fb\',fb.join(\'|\'));this.src=nx;if(w){w.setAttribute(\'data-loc-url\',nx);w.setAttribute(\'data-loc-fb\',fb.join(\'|\'));}}else{this.style.display=\'none\';}">'):'<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10px;color:#a89670;">（已关闭官方图床 · 可在手账开启）</div>')
+'<span class="eld-bgal-tag"'+(isNow?' style="border-color:#7be094;color:#d6ffe0;background:rgba(16,46,24,.9);"':'')+'>'+(isNow?'🎉 进行中 · ':'📅 ')+esc(f.dateLbl)+'</span>'
+'<span class="eld-bgal-z">🔍 赏大图</span></div>'
+'<div class="eld-bgal-meta"><div class="eld-bgal-t">'+f.ic+' '+esc(f.n)+'</div><div class="eld-bgal-s">📍 '+esc(f.loc)+'<br>'+esc(f.sub)+'</div>'
+(typeof onJump==='function'?('<button type="button" class="eld-map-bbtn" data-fgal-jump="'+esc(f.jump)+'" style="margin-top:4px;width:100%;">🗺️ 定位举办地并导航</button>'):'')
+'</div></div>';
}).join('');
var ov=doc.createElement('div');ov.id='eld-fest-gal-ov';ov.className='eld-bgal-ov';
ov.innerHTML='<div class="eld-bgal-box"><div class="eld-bgal-hd"><span>🎉 艾尔德兰 · 八大岁时节庆盛典画廊（8 张）</span><button type="button" class="eld-bgal-x" id="eld-fgal-x">✕</button></div>'
+'<div class="eld-bgal-tip">节期当日身处对应城邦/海湾时，楼顶抵达名片与舆图将自动切为庆典盛景；平日亦可在此随时点赏全屏高清大图。</div>'
+'<div class="eld-bgal-scroll"><div class="eld-bgal-grid">'+cardsH+'</div></div></div>';
doc.body.appendChild(ov);
ov.addEventListener('click',function(eg){
if(eg.target===ov||(eg.target.closest&&eg.target.closest('#eld-fgal-x'))){ov.remove();return;}
var zm=eg.target.closest&&eg.target.closest('[data-fgal-zoom]');
if(zm&&typeof topWin.__eldOpenPortraitLightbox==='function'){
var u=zm.getAttribute('data-loc-url')||'';
if(u)topWin.__eldOpenPortraitLightbox(zm.getAttribute('data-loc-name')||'',zm.getAttribute('data-loc-fac')||'h',u,zm.getAttribute('data-loc-fb')||'',zm.getAttribute('data-loc-sub')||'');
return;
}
var jp=eg.target.closest&&eg.target.closest('[data-fgal-jump]');
if(jp&&typeof onJump==='function'){var jid=jp.getAttribute('data-fgal-jump')||'';ov.remove();onJump(jid);}
});
}
topWin.__eldFestList=_ELD_FEST_LIST;
topWin.__eldMatchActiveFest=_eldMatchActiveFest;
topWin.__eldGetFestUrls=_eldGetFestUrls;
topWin.__eldOpenFestGallery=_eldOpenFestGallery;
topWin.__eldNightSet=_ELD_NIGHT_SET;
topWin.__eldIsNightTime=_eldIsNightTime;
topWin.__eldGetLocBannerUrls=function(cid,ignoreArrToggle,forceNight){
if(!cid||!_eldIsPortraitCdnOn())return [];
if(!ignoreArrToggle){try{if(topWin.localStorage.getItem('eld_loc_card')==='0')return [];}catch(e){}}
var bIdx=(typeof topWin.__eldBestCdnIdx==='number'&&topWin.__eldBestCdnIdx>=0&&topWin.__eldBestCdnIdx<_ELD_LOC_BASES.length)?topWin.__eldBestCdnIdx:0;
var order=[bIdx];for(var bi=0;bi<_ELD_LOC_BASES.length;bi++){if(bi!==bIdx)order.push(bi);}
var urls=[];
if(forceNight&&_ELD_NIGHT_SET[cid]){var _nb=_ELD_NIGHT4_SET[cid]?_ELD_LOC4_BASES:(_ELD_SHOP_LOC_SET[cid]?_ELD_SHOP_LOC_BASES:(_ELD_NIGHT3_SET[cid]?_ELD_LOC3_BASES:(_ELD_NIGHT2_SET[cid]?_ELD_LOC2_BASES:_ELD_LOC_BASES)));for(var ni=0;ni<order.length;ni++)urls.push(_nb[order[ni]]+cid+'_night.webp');}
var _db=_ELD_LOC4_DAY_SET[cid]?_ELD_LOC4_BASES:(_ELD_SHOP_LOC_SET[cid]?_ELD_SHOP_LOC_BASES:(_ELD_LOC3_DAY_SET[cid]?_ELD_LOC3_BASES:_ELD_LOC_BASES));
for(var di=0;di<order.length;di++)urls.push(_db[order[di]]+cid+'.webp');
return urls;
};
function _eldCalcGarrisonBonus(assetName,kind,st,stfObj){
var res={garrM:1.0,morAdd:0,hazRed:0,names:[],tags:[]};
if(!assetName||!st)return res;
var aNm=String(assetName).trim(),hits=[],appSet={};
if(stfObj&&typeof stfObj==='object'){['acct','stew','drill','helm','bosun'].forEach(function(k){var v=String(stfObj[k]||'').trim();if(v)appSet[v]=1;});}
[['伴侣','🌹'],['队友','⚔️'],['仆从','🏛️'],['奴隶','⛓️'],['坐骑','🐎']].forEach(function(rf){
(Array.isArray(st[rf[0]])?st[rf[0]]:[]).forEach(function(raw){
var sr=String(raw||'').trim();if(!sr||sr==='无')return;
if(/重伤休养至/.test(sr))return;
var aw=sr.match(/不在场\s*[（(]([^）)]+)[）)]/);if(!aw)return;
var locW=aw[1].trim();
if(!locW||(locW.indexOf(aNm)===-1&&aNm.indexOf(locW)===-1))return;
var nm=sr.split('{')[0].trim(),pct=0.03,tag='通用驻守',mor=0,haz=0;
if(appSet[nm])return;
if(kind==='shp'){if(/炼金|裁缝|技师|狐|猫|魅魔|商|账/.test(sr)){pct=0.10;tag='商贸增效';}else{pct=0.04;tag='值守巡店';}}
else if(kind==='prt'){if(/人鱼|海|游侠|技师|星裔|船|水师/.test(sr)){pct=0.08;haz=15;tag='海务护航';}else{pct=0.04;tag='港务协同';}}
else if(kind==='bld'){if(/血族|吸血鬼|魅魔|咒术|刺客|暗精灵/.test(sr)){pct=0.08;mor=1;tag='暗夜辅政';}else{pct=0.03;tag='古堡值守';}}
else if(kind==='drg'){if(/龙|亚龙|龙之子|锻造|附魔|炼金/.test(sr)){pct=0.08;mor=1;tag='龙巢协理';}else{pct=0.03;tag='宝窟看护';}}
else if(kind==='sea'){if(/人鱼|海|游侠|技师|风|水/.test(sr)){pct=0.08;haz=15;tag='航海协驾';}else{pct=0.03;tag='甲板轮值';}}
else{if(/战士|骑士|龙骑|锻造|料理|龙|人马|祭司/.test(sr)){pct=0.06;mor=1;tag='领政协防';}else{pct=0.03;tag='府邸协理';}}
hits.push({nm:nm,pct:pct,mor:mor,haz:haz,tag:tag});
});
});
hits.sort(function(a,b){return b.pct-a.pct;});
var top=hits.slice(0,2),sumPct=0;
top.forEach(function(h){sumPct+=h.pct;res.morAdd+=h.mor;if(h.haz>res.hazRed)res.hazRed=h.haz;res.names.push(h.nm);res.tags.push(h.nm+'('+h.tag+'+'+Math.round(h.pct*100)+'%)');});
res.garrM=Math.min(1.20,1+sumPct);
return res;
}
topWin.__eldCalcGarrisonBonus=_eldCalcGarrisonBonus;

topWin.__eldPinCdn=function(img){try{var s0=(img&&img.src)||'';if(s0.indexOf('testingcf')!==-1)topWin.__eldBestCdnIdx=0;else if(s0.indexOf('fastly')!==-1)topWin.__eldBestCdnIdx=1;else if(s0.indexOf('cdn.jsdelivr')!==-1)topWin.__eldBestCdnIdx=2;else if(s0.indexOf('raw.github')!==-1)topWin.__eldBestCdnIdx=3;}catch(e){}};
function _eldBuildPortraitHtml(spk,fac,meta){
var th=_ELD_FAC_THEME[fac]||_ELD_FAC_THEME.n;
var ch0=spk.charAt(0)||'✦';
var urls=_eldGetPortraitUrls(spk);
var inner='',cls='eld-vn-ava',urlAttr='';
if(urls.length){
var dataFb=esc(urls.slice(1).join('|'));
urlAttr=' data-vn-url="'+esc(urls[0])+'" data-vn-fb="'+dataFb+'"';
inner='<img src="'+esc(urls[0])+'" data-fb="'+dataFb+'" alt="'+esc(spk)+'" referrerpolicy="no-referrer" loading="eager" onload="window.__eldPinCdn&&window.__eldPinCdn(this)" onerror="var fb=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);var p=this.parentNode;if(fb.length){var nx=fb.shift();this.setAttribute(\'data-fb\',fb.join(\'|\'));this.src=nx;if(p){p.setAttribute(\'data-vn-url\',nx);p.setAttribute(\'data-vn-fb\',fb.join(\'|\'));}}else{this.style.display=\'none\';var z=p&&p.querySelector(\'.eld-vn-zoom-ic\');if(z)z.style.display=\'none\';var m=p&&p.querySelector(\'.eld-vn-mono\');if(m)m.style.display=\'flex\';if(p){p.classList.add(\'is-mono\');p.removeAttribute(\'data-vn-url\');p.removeAttribute(\'data-vn-fb\');}}">'
+'<span class="eld-vn-zoom-ic">🔍</span>'
+'<div class="eld-vn-mono" style="display:none;"><span class="m-ic">'+th.ic+'</span><span class="m-ch">'+esc(ch0)+'</span></div>';
}else{
cls='eld-vn-ava is-mono';
inner='<div class="eld-vn-mono" style="display:flex;"><span class="m-ic">'+th.ic+'</span><span class="m-ch">'+esc(ch0)+'</span></div>';
}
var _exCls='',_injH='';if(meta&&cls==='eld-vn-ava'){if(meta.emo)_exCls+=' emo-'+meta.emo;if(meta.inj){_exCls+=' is-injured';_injH='<span class="eld-vn-inj" title="重伤休养中">🩹</span>';}if(meta.favH)_exCls+=' is-fav-high';}return '<div class="'+cls+_exCls+'" data-vn-spk="'+esc(spk)+'" data-vn-fac="'+esc(fac||'n')+'"'+urlAttr+' style="--vn-ac:'+th.ac+';--vn-bg1:'+th.bg1+';--vn-bg2:'+th.bg2+';--vn-fg:'+th.fg+';">'+_injH+inner+'</div>';
}
function _eldBuildStageHtml(list){
if(!list||!list.length)return '';
try{if(topWin.localStorage.getItem('eld_vn_stage')==='0')return '';}catch(e){}
var cards=[];
for(var i=0;i<list.length;i++){
var spk=list[i].spk,fac=list[i].fac||'n',urls=_eldGetPortraitUrls(spk);
if(!urls.length)continue;
var th=_ELD_FAC_THEME[fac]||_ELD_FAC_THEME.n;
var dataFb=esc(urls.slice(1).join('|'));
cards.push('<div class="eld-stage-card" data-vn-spk="'+esc(spk)+'" data-vn-fac="'+esc(fac)+'" data-vn-url="'+esc(urls[0])+'" data-vn-fb="'+dataFb+'" style="--vn-ac:'+th.ac+';--vn-bg1:'+th.bg1+';--vn-bg2:'+th.bg2+';">'
+'<img src="'+esc(urls[0])+'" data-fb="'+dataFb+'" alt="'+esc(spk)+'" referrerpolicy="no-referrer" loading="eager" onload="window.__eldPinCdn&&window.__eldPinCdn(this)" onerror="var fb=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);var c=this.parentNode;if(fb.length){var nx=fb.shift();this.setAttribute(\'data-fb\',fb.join(\'|\'));this.src=nx;if(c){c.setAttribute(\'data-vn-url\',nx);c.setAttribute(\'data-vn-fb\',fb.join(\'|\'));}}else if(c){var st=c.closest(\'.eld-vn-stage\');c.remove();if(st){var rem=st.querySelectorAll(\'.eld-stage-card\').length;var cn=st.querySelector(\'.eld-stage-cnt\');if(cn)cn.textContent=String(rem);if(!rem)st.remove();}}">'
+'<div class="eld-stage-cap"><span>'+esc(spk)+'</span><span class="eld-stage-fac">'+th.ic+'</span></div></div>');
}
if(!cards.length)return '';
var folded=false;try{folded=topWin.localStorage.getItem('eld_vn_stage_fold')==='1';}catch(e){}
return '<div class="eld-vn-stage'+(folded?' is-fold':'')+'">'
+'<div class="eld-stage-hd"><span>🎭 登场全身立绘（<span class="eld-stage-cnt">'+cards.length+'</span>位 · 点击赏大图）</span><span class="eld-stage-tog">'+(folded?'▸ 展开':'▾ 收起')+'</span></div>'
+'<div class="eld-stage-track">'+cards.join('')+'</div></div>';
}
topWin.__eldOpenPortraitLightbox=function(spk,fac,url,fbStr,customLbl){
if(!url)return;
var old=doc.getElementById('eld-vn-lightbox');if(old)old.remove();
if(topWin.__eldLbEscFn){try{doc.removeEventListener('keydown',topWin.__eldLbEscFn);}catch(e){}topWin.__eldLbEscFn=null;}
if(topWin.__eldLbRsFn){try{topWin.removeEventListener('resize',topWin.__eldLbRsFn);if(topWin.visualViewport){topWin.visualViewport.removeEventListener('resize',topWin.__eldLbRsFn);topWin.visualViewport.removeEventListener('scroll',topWin.__eldLbRsFn);}}catch(e){}topWin.__eldLbRsFn=null;}
var th=_ELD_FAC_THEME[fac]||_ELD_FAC_THEME.n;
var canon=_ELD_PORTRAIT_ALIAS[spk]||spk;
var vs=customLbl?[]:_eldGetPortraitVariants(spk);
var vIdx=0;
if(vs.length){
var matched=false;
for(var _vi=0;_vi<vs.length;_vi++){if(vs[_vi].urls.indexOf(url)!==-1){vIdx=_vi;matched=true;break;}}
if(!matched){
var _isN5b=String(url).indexOf('/portraits_nai5_b/')!==-1;
var _isN5=String(url).indexOf('/portraits_nai5/')!==-1;
var _tail=decodeURIComponent(String(url).split('/').pop().split('?')[0]);
for(var _vi2=0;_vi2<vs.length;_vi2++){var _t0=vs[_vi2];if((_isN5b&&_t0.style==='nai5b'&&_t0.id==='nai5b:'+_tail)||(_isN5&&_t0.style==='nai5'&&_t0.id==='nai5:'+_tail)||(!_isN5b&&!_isN5&&_t0.style==='nai45')){vIdx=_vi2;break;}}
}
}
var ov=doc.createElement('div');ov.id='eld-vn-lightbox';
ov.style.setProperty('--vn-ac',th.ac);
var _fbA=fbStr?String(fbStr):(vs.length?vs[vIdx].urls.filter(function(u0){return u0&&u0!==url;}).join('|'):'');
var _subH=customLbl?esc(customLbl):(th.ic+' '+esc(th.lbl));
var _navH=(vs.length>1)?('<button type="button" class="eld-lb-nav eld-lb-prev" title="上一张 (←)">◀</button><span class="eld-lb-var"></span><button type="button" class="eld-lb-nav eld-lb-next" title="下一张 (→)">▶</button><button type="button" class="eld-lb-pin"></button>'):'';
ov.innerHTML='<div class="eld-lb-stage"><img class="eld-lb-img" referrerpolicy="no-referrer" src="'+esc(url)+'" data-fb="'+esc(_fbA)+'" alt="'+esc(spk)+'" onload="window.__eldPinCdn&&window.__eldPinCdn(this)" onerror="var fb=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);if(fb.length){var nx=fb.shift();this.setAttribute(\'data-fb\',fb.join(\'|\'));this.src=nx;}"></div>'
+'<div class="eld-lb-bar"><strong style="color:'+th.ac+';">'+esc(spk)+'</strong><span>'+_subH+'</span>'+_navH+'<span class="eld-lb-x">✕ 关闭</span></div>';
var stageEl=ov.querySelector('.eld-lb-stage'),imgEl=ov.querySelector('.eld-lb-img'),barEl=ov.querySelector('.eld-lb-bar');
var varEl=ov.querySelector('.eld-lb-var'),pinEl=ov.querySelector('.eld-lb-pin');
function refreshLbMeta(){
if(!vs.length||vs.length<=1)return;
var cv=vs[vIdx];
if(varEl)varEl.textContent=cv.label+' ('+(vIdx+1)+'/'+vs.length+')';
if(pinEl){
if(cv.style==='custom'){pinEl.style.display='none';}
else{
pinEl.style.display='';
var isPin=(_eldGetVnPins()[canon]===cv.id);
pinEl.classList.toggle('is-pin',isPin);
pinEl.textContent=isPin?'📌 已设常用':'📌 设为常用';
}
}
}
function switchVar(delta){
if(vs.length<=1)return;
vIdx=(vIdx+delta+vs.length)%vs.length;
var cv=vs[vIdx];
if(imgEl){imgEl.setAttribute('data-fb',cv.urls.slice(1).join('|'));imgEl.src=cv.urls[0];}
refreshLbMeta();
syncLbSize();
}
refreshLbMeta();
function syncLbSize(){
try{
var vv=topWin.visualViewport;
var vw=Math.floor((vv&&vv.width)||topWin.innerWidth||(doc.documentElement&&doc.documentElement.clientWidth)||360);
var vh=Math.floor((vv&&vv.height)||topWin.innerHeight||(doc.documentElement&&doc.documentElement.clientHeight)||640);
var vt=Math.floor((vv&&vv.offsetTop)||0),vl=Math.floor((vv&&vv.offsetLeft)||0);
var tb=doc.getElementById('top-bar')||doc.getElementById('top-settings-holder'),tbB=0;
if(tb&&tb.getBoundingClientRect){var tr=tb.getBoundingClientRect();if(tr&&tr.height>0&&tr.bottom>0&&tr.bottom<120)tbB=Math.ceil(tr.bottom);}
var topPad=Math.max(20,tbB+10),botPad=18;
var barH=(barEl&&barEl.offsetHeight)?barEl.offsetHeight:56;
ov.style.setProperty('top',vt+'px','important');
ov.style.setProperty('left',vl+'px','important');
ov.style.setProperty('right','auto','important');
ov.style.setProperty('bottom','auto','important');
ov.style.setProperty('width',vw+'px','important');
ov.style.setProperty('height',vh+'px','important');
ov.style.setProperty('padding-top',topPad+'px','important');
ov.style.setProperty('padding-bottom',botPad+'px','important');
var rect=ov.getBoundingClientRect();
if(rect&&Math.abs(rect.top-vt)>2)ov.style.setProperty('top',(vt+(vt-rect.top))+'px','important');
if(rect&&Math.abs(rect.left-vl)>2)ov.style.setProperty('left',(vl+(vl-rect.left))+'px','important');
if(imgEl){
imgEl.style.setProperty('max-height',Math.max(160,vh-topPad-botPad-barH-20)+'px','important');
imgEl.style.setProperty('max-width',Math.max(160,vw-24)+'px','important');
}
}catch(e){}
}
function closeLb(){
if(ov&&ov.parentNode)ov.remove();
if(topWin.__eldLbEscFn){try{doc.removeEventListener('keydown',topWin.__eldLbEscFn);}catch(e){}topWin.__eldLbEscFn=null;}
if(topWin.__eldLbRsFn){try{topWin.removeEventListener('resize',topWin.__eldLbRsFn);if(topWin.visualViewport){topWin.visualViewport.removeEventListener('resize',topWin.__eldLbRsFn);topWin.visualViewport.removeEventListener('scroll',topWin.__eldLbRsFn);}}catch(e){}topWin.__eldLbRsFn=null;}
}
topWin.__eldLbEscFn=function(ke){if(!ke)return;if(ke.key==='Escape')closeLb();else if(vs.length>1&&ke.key==='ArrowLeft')switchVar(-1);else if(vs.length>1&&ke.key==='ArrowRight')switchVar(1);};
topWin.__eldLbRsFn=syncLbSize;
doc.addEventListener('keydown',topWin.__eldLbEscFn);
topWin.addEventListener('resize',topWin.__eldLbRsFn);
if(topWin.visualViewport){topWin.visualViewport.addEventListener('resize',topWin.__eldLbRsFn);topWin.visualViewport.addEventListener('scroll',topWin.__eldLbRsFn);}
ov.onclick=function(ev){
var tg=ev.target;
if(tg&&tg.closest&&tg.closest('.eld-lb-prev')){switchVar(-1);ev.stopPropagation();return;}
if(tg&&tg.closest&&tg.closest('.eld-lb-next')){switchVar(1);ev.stopPropagation();return;}
if(tg&&tg.closest&&tg.closest('.eld-lb-pin')){
var cv=vs[vIdx];
if(cv&&cv.style!=='custom'){
var curP=_eldGetVnPins()[canon]||'';
_eldSetVnPin(canon,curP===cv.id?'':cv.id);
if(typeof topWin.__eldRefreshPortraits==='function')topWin.__eldRefreshPortraits(canon);
refreshLbMeta();
}
ev.stopPropagation();return;
}
if(tg===ov||tg===stageEl||(tg&&tg.classList&&tg.classList.contains('eld-lb-x')))closeLb();
};
doc.body.appendChild(ov);
syncLbSize();
if(typeof topWin.requestAnimationFrame==='function')topWin.requestAnimationFrame(syncLbSize);
};
if(topWin.__eldVnClickFn){try{doc.removeEventListener('click',topWin.__eldVnClickFn,true);}catch(e){}}
topWin.__eldVnClickFn=function(ev){
var t=ev.target;if(!t||!t.closest)return;
var arrHd=t.closest('#chat .eld-arr-hd');
if(arrHd){
var ac=arrHd.closest('.eld-arr-card');
if(ac){
var af=!ac.classList.contains('is-fold');
try{topWin.localStorage.setItem('eld_arr_fold',af?'1':'0');}catch(e){}
doc.querySelectorAll('#chat .eld-arr-card').forEach(function(el0){
el0.classList.toggle('is-fold',af);
var tg=el0.querySelector('.arr-tog');if(tg)tg.textContent=af?'▸ 展开':'▾ 收起';
});
}
ev.stopPropagation();return;
}
var calFb=t.closest('#chat .eld-cal-fbtn[data-cal-fest]');
if(calFb){
var _cfid=calFb.getAttribute('data-cal-fest')||'',_cfObj=_ELD_FEST_MAP[_cfid];
if(_cfObj&&typeof topWin.__eldOpenPortraitLightbox==='function'){
var _cfu=_eldGetFestUrls(_cfid,[]);
if(_cfu.length)topWin.__eldOpenPortraitLightbox(_cfObj.ic+' '+_cfObj.n,_cfObj.fac||'h',_cfu[0],_cfu.slice(1).join('|'),_cfObj.dateLbl+' ｜ '+_cfObj.loc+' ｜ '+_cfObj.sub);
}
ev.stopPropagation();if(ev.cancelable)ev.preventDefault();return;
}
var arrSw=t.closest('#chat .eld-arr-sw');
if(arrSw){
var acS=arrSw.closest('.eld-arr-card');
if(acS&&typeof _eldSwitchArrView==='function')_eldSwitchArrView(acS, arrSw.getAttribute('data-target-cid')||'');
ev.stopPropagation();if(ev.cancelable)ev.preventDefault();return;
}
var arrSubT=t.closest('#chat .eld-arr-subtog');
if(arrSubT){
var acT=arrSubT.closest('.eld-arr-card');
if(acT){
var sbT=acT.querySelector('.eld-arr-subbar');
if(sbT){var op=!sbT.classList.contains('open');sbT.classList.toggle('open',op);arrSubT.classList.toggle('open',op);}
}
ev.stopPropagation();if(ev.cancelable)ev.preventDefault();return;
}
var arrBb=t.closest('#chat .eld-arr-bbtn');
if(arrBb){
var acB=arrBb.closest('.eld-arr-card');
if(acB&&typeof _eldSwitchArrView==='function')_eldSwitchArrView(acB, arrBb.getAttribute('data-arr-bcid')||'');
ev.stopPropagation();if(ev.cancelable)ev.preventDefault();return;
}
var arrBd=t.closest('#chat .eld-arr-body[data-arr-url]');
if(arrBd){
var au=arrBd.getAttribute('data-arr-url')||'';
if(au)topWin.__eldOpenPortraitLightbox(arrBd.getAttribute('data-arr-nm')||'', arrBd.getAttribute('data-arr-fac')||'n', au, arrBd.getAttribute('data-arr-fb')||'', arrBd.getAttribute('data-arr-lbl')||'');
ev.stopPropagation();return;
}
var hd=t.closest('#chat .eld-stage-hd');
if(hd){
var st=hd.closest('.eld-vn-stage');
if(st){
var nf=!st.classList.contains('is-fold');
try{topWin.localStorage.setItem('eld_vn_stage_fold',nf?'1':'0');}catch(e){}
doc.querySelectorAll('#chat .eld-vn-stage').forEach(function(el0){
el0.classList.toggle('is-fold',nf);
var tg=el0.querySelector('.eld-stage-tog');if(tg)tg.textContent=nf?'▸ 展开':'▾ 收起';
});
}
ev.stopPropagation();return;
}
var card=t.closest('#chat .eld-stage-card, #chat .eld-vn-ava:not(.is-mono), .eld-bond-ava[data-vn-url]');
if(card){
var u=card.getAttribute('data-vn-url')||'';
if(u){
var spk=card.getAttribute('data-vn-spk')||'',fac=card.getAttribute('data-vn-fac')||'n',fbS=card.getAttribute('data-vn-fb')||'';
topWin.__eldOpenPortraitLightbox(spk,fac,u,fbS);
ev.stopPropagation();
}
}
};
doc.addEventListener('click',topWin.__eldVnClickFn,true);
topWin.__eldRefreshPortraits=function(targetNm){
try{
var targetCanon=targetNm?(_ELD_PORTRAIT_ALIAS[targetNm]||targetNm):'';
doc.querySelectorAll('#chat .eld-vn-box').forEach(function(bx){
var nmEl=bx.querySelector('.eld-vn-nm'),avaEl=bx.querySelector('.eld-vn-ava');
if(!nmEl||!avaEl)return;
var spk=nmEl.textContent.trim(),spkS=_eldT2S(spk),canon=_ELD_PORTRAIT_ALIAS[spkS]||_ELD_PORTRAIT_ALIAS[spk]||spkS;
if(targetNm&&spk!==targetNm&&spkS!==_eldT2S(targetNm)&&canon!==targetCanon)return;
var fac=avaEl.getAttribute('data-vn-fac')||_ELD_NPC_FAC[spk]||_ELD_NPC_FAC[canon]||'n';
var _pMeta={emo:avaEl.classList.contains('emo-blush')?'blush':avaEl.classList.contains('emo-cold')?'cold':avaEl.classList.contains('emo-sad')?'sad':'',inj:avaEl.classList.contains('is-injured'),favH:avaEl.classList.contains('is-fav-high')};
var tmp=doc.createElement('div');tmp.innerHTML=_eldBuildPortraitHtml(spk,fac,_pMeta);
if(tmp.firstChild)avaEl.parentNode.replaceChild(tmp.firstChild,avaEl);
});
doc.querySelectorAll('#chat .mes_text[data-eld-prosed="1"]').forEach(function(txtEl){
var oldSt=txtEl.querySelector('.eld-vn-stage');if(oldSt)oldSt.remove();
var seen={},list=[];
txtEl.querySelectorAll('.eld-vn-box').forEach(function(bx){
var nmEl=bx.querySelector('.eld-vn-nm'),avaEl=bx.querySelector('.eld-vn-ava');
if(!nmEl)return;
var spk=nmEl.textContent.trim(),spkS=_eldT2S(spk),canon=_ELD_PORTRAIT_ALIAS[spkS]||_ELD_PORTRAIT_ALIAS[spk]||spkS;
if(canon&&!seen[canon]){seen[canon]=1;list.push({spk:canon,fac:(avaEl&&avaEl.getAttribute('data-vn-fac'))||_ELD_NPC_FAC[canon]||_ELD_NPC_FAC[spk]||'n'});}
});
var sh=_eldBuildStageHtml(list);
if(sh){var tmp2=doc.createElement('div');tmp2.innerHTML=sh;if(tmp2.firstChild){var _ac0=txtEl.querySelector('.eld-arr-card');if(_ac0&&_ac0.parentNode===txtEl)txtEl.insertBefore(tmp2.firstChild,_ac0.nextSibling);else txtEl.insertBefore(tmp2.firstChild,txtEl.firstChild);}}
});
}catch(e){}
};
function _eldCollectUserNames(){
var set={};
function addU(raw){
var s=String(raw||'').trim();
if(!s||s==='无'||s.length>24)return;
set[s]=1;
s.split(/[·•\s]+/).forEach(function(pt){if(pt&&pt.length>=2)set[pt]=1;});
}
try{
var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
if(cx&&cx.name1)addU(cx.name1);
var cid=String((cx&&cx.chatId)||'def');
var savedN=topWin.localStorage.getItem('eld_player_name_'+cid);
if(savedN)addU(savedN);
var uMes=doc.querySelector('#chat .mes[is_user="true"] .name_text');
if(uMes&&uMes.textContent)addU(uMes.textContent);
}catch(e){}
return set;
}
function _eldCollectDynNpcs(userSet){
var uSet=userSet||{};
var map={};
Object.keys(_ELD_NPC_FAC).forEach(function(k){if(!uSet[k])map[k]=_ELD_NPC_FAC[k];});
var _genRoleRe=/(?:玩家|主角|旅者|本人|自己|用户|众人|人群|路人|卫兵|守卫|士兵|侍卫|强盗|海盗|哥布林|魔物|魔兽|史莱姆|骷髅|商人|商贩|顾客|客人|酒客|伙计|村民|领民|船员|水手|仆人|女仆|骑士|法师|刺客|无名|暂无|若干|数名|多名|一群|一众|×|\d)/i;
try{
var st=getLatestStat();
[['伴侣','h'],['队友','n'],['仆从','h'],['奴隶','m'],['坐骑','d']].forEach(function(pr){
(Array.isArray(st[pr[0]])?st[pr[0]]:[]).forEach(function(raw){
var nm=_eldT2S(String(raw||'').split('{')[0].trim());
if(nm&&nm!=='无'&&nm.length>=2&&nm.length<=6&&!uSet[nm]&&!map[nm]){
var fc=/龙|亚龙/.test(raw)?'d':(/血族|魅魔|魔族|魔狼|蜘蛛|深渊/.test(raw)?'m':(/精灵/.test(raw)?'e':(/人鱼|海/.test(raw)?'s':(/星裔|云羊/.test(raw)?'c':pr[1]))));
map[nm]=fc;
}
});
});
(Array.isArray(st.在场人物)?st.在场人物:[]).forEach(function(raw){
var rawS=String(raw||'');
if(/(?:玩家|主角|旅者|本人|用户|user|you)/i.test(rawS))return;
var nm=_eldT2S(rawS.split(/[（({：:·]/)[0].trim());
if(nm&&nm!=='无'&&nm.length>=2&&nm.length<=6&&!uSet[nm]&&!_genRoleRe.test(nm)&&!map[nm])map[nm]='n';
});
}catch(e){}
return map;
}
function _eldEscRe(s){return String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function enhanceProse(mesEl){
if(!mesEl||!doc.body.classList.contains('eld-prose-on')||isStreaming())return;
if(mesEl.getAttribute('is_user')==='true')return;
var txtEl=mesEl.querySelector('.mes_text');
if(!txtEl)return;
var doneEl=txtEl.querySelector('.eld-prose-done');
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='6700')return;
if(doneEl||txtEl.querySelector('.eld-vn-box')){
try{
var oldSt0=txtEl.querySelector('.eld-vn-stage');if(oldSt0)oldSt0.remove();
txtEl.querySelectorAll('.eld-vn-box').forEach(function(bx){
var vt=bx.querySelector('.eld-vn-txt');
var np=doc.createElement('p');
np.innerHTML=vt?vt.innerHTML:bx.innerHTML;
np.querySelectorAll('span.eld-vn-pre').forEach(function(pr){
while(pr.firstChild)pr.parentNode.insertBefore(pr.firstChild,pr);
pr.remove();
});
if(bx.parentNode)bx.parentNode.replaceChild(np,bx);
});
txtEl.querySelectorAll('span.eld-dlg').forEach(function(sp){
if(sp.parentNode)sp.parentNode.replaceChild(doc.createTextNode(sp.textContent||''),sp);
});
txtEl.querySelectorAll('.eld-prose-done').forEach(function(dm){dm.remove();});
txtEl.normalize();
}catch(e){}
}
var ps=Array.prototype.slice.call(txtEl.querySelectorAll('p')).filter(function(p0){return !p0.closest('.eld-sp-card,.custom-eld-sp-card,details,pre,code,.eld-vn-box,iframe')&&!p0.querySelector('iframe');});
if(!ps.length)return;
txtEl.setAttribute('data-eld-prosed','1');
try{
var userSet=_eldCollectUserNames();
var npcMap=_eldCollectDynNpcs(userSet);
var npcKeys=Object.keys(npcMap).filter(Boolean).sort(function(a,b){return b.length-a.length;});
var allEnts=Object.keys(userSet).concat(npcKeys).filter(Boolean);
var uniqMap={},uniqEnts=[];
for(var ui=0;ui<allEnts.length;ui++){var ek=allEnts[ui];if(!uniqMap[ek]){uniqMap[ek]=1;uniqEnts.push(ek);}}
uniqEnts.sort(function(a,b){if(b.length!==a.length)return b.length-a.length;return (userSet[b]?1:0)-(userSet[a]?1:0);});
var entRe=uniqEnts.length?new RegExp(uniqEnts.map(_eldEscRe).join('|'),'g'):null;
var _userLblRe=/^(?:你|我|玩家|主角|旅者|主人公|User|You|USER)$/i;
var _banSpkRe=/^(?:她|他|它|他们|她们|众人|大家|人群|声音|旁白|系统|提示|注|备注|小贴士|附注|总结|话音|语毕|说完|说着|随后|接着|此时|这时|突然|忽然|闻言|见状)$/;
var _colonNarrRe=/[对向朝冲着了笑说道问哼叹喊微轻低冷摇点抿抬看望听拿端递拍摸扶拉推走站坐转身停顿扑进跑跳开]/;
var _noColonBadHead=/^(?:你|我|她|他|它|把|将|被|对|向|朝|冲|给|和|与|同|跟|在|从|自|为|替|帮|见|看|望|听|问|叫|喊|唤)/;
var _preWrapColonRe=/^(\s*(?:<(?:strong|b|em|i)[^>]*>)?\s*[\u4e00-\u9fa5A-Za-z0-9·_-]{1,14}\s*(?:<\/(?:strong|b|em|i)>)?(?:\s*[（(][^）)]{1,18}[）)])?\s*[：:]\s*)/;
var _preWrapNoColonRe=/^(\s*(?:<(?:strong|b|em|i)[^>]*>)?\s*[\u4e00-\u9fa5A-Za-z0-9·_-]{1,14}\s*(?:<\/(?:strong|b|em|i)>)?(?:\s*[（(][^）)]{1,18}[）)])?\s*)(?=[“「『])/;
var _sufWrapRe=/([”」』])([^”」』]*)$/;
var _reactHeadRe=/^(?:话音刚落|话音未落|话音才落|话音一落|闻言|听罢|听完|听到|听见|见状|见此|只见|便见|突然|忽然|与此同时|几乎同时|另一边|一旁|旁边|门外|远处)/;
var _userSubjRe=/^(?:而|但|却|于是|随后|接着|说着|说完|说罢|边说边)?\s*(?:你|我)(?!(?:(?:的|之)(?!声音|嗓音|话音|语气|语调|笑声|轻笑|冷笑|叹息|低语|呼喊|话语|口吻)|身旁|身边|身后|背后|面前|眼前|怀里|怀中|手中|手里|耳边|耳畔|脚下|身侧|一旁|旁边|对面|们之|们的))/;
var _objPreRe=/(?:在|待|等|见|瞥|瞥了|瞥过|瞥向|瞥着|瞥见|看|看了|看过|看见|看到|看着|看向|望|望了|望过|望见|望着|望向|盯|盯了|盯着|盯住|瞪|瞪了|瞪着|瞧|瞧了|瞧着|瞅|瞅了|瞅着|睨|睨了|睨着|斜睨|白了|瞄|瞄了|瞄着|扫|扫了|扫过|扫向|朝|朝着|向|向着|对|对着|冲|冲着|给|递给|交给|塞给|把|将|让|令|使|替|帮|为|被|由|从|自|离|找|追|拦|拦住|挡住|护住|拉|拉住|拽|拽住|扶|扶住|挽住|握住|捏住|拍|拍了拍|摸|摸了摸|揉了揉|拥着|抱着|搂着|牵着|推开|避开|躲开|打断|叫住|喊住|问|问起|回答|回应|告诉|提醒|警告|安慰|安抚|提及|提起|谈及|说起|关于|听着|听完|听到|听见|跟着|跟在|随着|和|与|同|陪|伴|靠近|接近|凑近|贴近|面向|背对|转向|想起|想到|接过|收下|像|仿佛|宛如|如同|犹如|(?:看|望|瞥|扫|盯|瞪|瞧|瞅|拍|戳|捏|摸|拉|推|叫|喊|问)[了过着]?(?:一|两|几)[眼下把声句顿])$/;
var _locPostRe=/^(?:面前|身旁|身边|身后|背后|手中|手里|怀里|怀中|耳边|耳畔|脚下|眼前|头顶|肩上|脸上|身上|旁边|一旁|侧旁|那边|那里|这里|这边|方向|所在|那儿|处|一眼|两眼|几眼|一下|两下|一声|一把)/;
var _relRolePossRe=/^[的之][^，,。！？；;]{0,4}(?:侍卫|护卫|卫兵|士兵|部下|手下|属下|随从|侍从|侍女|女仆|管家|仆人|奴隶|哥哥|姐姐|弟弟|妹妹|父亲|母亲|长老|队长|副官|团长|师父|老师|导师|徒弟|学徒|伙伴|同伴|队友|搭档|朋友|船员|水手|掌柜|伙计|客人|老板|使者|信使|刺客|骑士|法师|游侠|祭司|领主|女王|国王|陛下|殿下)/;
var _transAfter=/^(?:[娅娜琳蒂莉妮芙薇莎缇斯尔德曼顿姆珊黛琪瑟]|特(?![别地意殊性色权许制产定])|克(?![制星服扣敌])|丝(?![毫绸带线袜绒])|塔(?![楼顶下内外门尖])|森(?![林冷然严])|丽(?![质人])|丁(?![点香])|伦(?![理])|莱(?![茵])|蕾(?![丝])|玛(?![瑙])|菲(?![薄])|雷[德恩诺蒙克尔斯])/;
var _transBefore=/[娅娜琳蒂莉妮芙薇蕾莎玛菲缇黛琪珊瑟丽埃伊艾奥阿]$/;
function _matchName(rawN,strictNoColon){
rawN=_eldT2S(rawN);
if(!rawN||_userLblRe.test(rawN)||userSet[rawN]||_banSpkRe.test(rawN))return null;
if(strictNoColon&&_noColonBadHead.test(rawN))return null;
if(npcMap[rawN])return {spk:rawN,fac:npcMap[rawN]};
var cPts=rawN.split('·');
if(cPts.length>1){
for(var ci=0;ci<cPts.length;ci++){if(npcMap[cPts[ci]])return {spk:cPts[ci],fac:npcMap[cPts[ci]]};}
}
for(var ki=0;ki<npcKeys.length;ki++){
var nk=npcKeys[ki];
if(nk.length>=2&&rawN.length>nk.length&&rawN.slice(-nk.length)===nk){
var pref=rawN.slice(0,rawN.length-nk.length);
if(!_noColonBadHead.test(pref)&&!_colonNarrRe.test(pref))return {spk:nk,fac:npcMap[nk]};
}
}
if(!strictNoColon&&rawN.length>=2&&rawN.length<=8&&!_colonNarrRe.test(rawN))return {spk:rawN,fac:'n'};
return null;
}
function _scanTail(seg){
var s=String(seg||'').replace(/^[，,、\s—\-]+/,'').trim();
if(!s||_reactHeadRe.test(s)||_userSubjRe.test(s))return '';
s=s.replace(/^(?:说着|说完|说罢|边说边|一边说着|低声说着)[，,\s]*/,'').trim();
if(!s||_userSubjRe.test(s))return '';
if(entRe){
entRe.lastIndex=0;
var em;
while((em=entRe.exec(s))!==null){
var txt=em[0];if(!txt){entRe.lastIndex++;continue;}
var stI=em.index,edI=stI+txt.length;
var isUser=!!userSet[txt],isOther=false;
if(!isUser&&txt.length<=3){
var ac=s.slice(edI,edI+3),bc=stI>0?s.slice(stI-1,stI):'';
if(ac&&_transAfter.test(ac))isOther=true;
else if(bc&&_transBefore.test(bc))isOther=true;
}
var preFull=s.slice(0,stI),pre6=preFull.slice(-6),post8=s.slice(edI,edI+8);
if(_objPreRe.test(pre6)||_locPostRe.test(post8))continue;
if(post8&&(post8.charAt(0)==='的'||post8.charAt(0)==='之')&&_relRolePossRe.test(post8))return '__BLOCK__';
if(isUser||isOther)return '__BLOCK__';
return txt;
}
}
var mFb=s.match(/^([\u4e00-\u9fa5·]{2,6}?)(?:冷声|轻声|柔声|低声|沉声|朗声|微笑|轻笑|冷笑|淡淡|缓缓|慢慢|轻轻|冷冷|急忙|连忙)?(?:地|着)?(?:说道|笑道|问道|答道|回应道|回答道|解释道|补充道|提醒道|警告道|嘟囔道|咕哝道|喃喃道|轻声道|冷声道|沉声道|开口道|喊道|唤道|叫道|叹道|哼道|说|道|问|笑|答)(?:[，,。！？；：:]|$)/);
if(mFb){
var fnm=mFb[1];
if(!_userLblRe.test(fnm)&&!userSet[fnm]&&!_banSpkRe.test(fnm)&&!_noColonBadHead.test(fnm)&&!_colonNarrRe.test(fnm))return fnm;
}
return '';
}
var _qPairRe=/“([^”\n]{1,420})”|「([^」\n]{1,420})」|『([^』\n]{1,420})』/g;
var _epMetaMap=null;var stageSeen={},stageList=[];
for(var i=0;i<ps.length;i++){
var p0=ps[i];
var t0Raw=(p0.textContent||'').trim();
if(!t0Raw)continue;
var t0=_eldT2S(t0Raw);
if(/^【(?:获得|触发|声望|判定|检定|升级|系统|任务|事件|战利品|提示|成就|解锁|领地|结算)/.test(t0)&&t0.length<260){
p0.classList.add('eld-sys-line');continue;
}
if(t0.length<=680){
var spk='',fac='n',toneTag='',mode='';
var colonM=t0.match(/^([\u4e00-\u9fa5A-Za-z0-9·_-]{1,14})(?:\s*[（(]([^）)]{1,18})[）)])?\s*([：:])?\s*([“「『][\s\S]*)/);
if(colonM){
var hasColon=!!colonM[3],r0=_matchName(colonM[1].trim(),!hasColon);
if(r0){spk=r0.spk;fac=r0.fac;toneTag=(colonM[2]||'').trim();mode=hasColon?'pre_colon':'pre_nocolon';}
}
if(!spk&&(t0.charAt(0)==='“'||t0.charAt(0)==='「'||t0.charAt(0)==='『')){
var qPairs=[],qm;_qPairRe.lastIndex=0;
while((qm=_qPairRe.exec(t0))!==null)qPairs.push([qm.index,qm.index+qm[0].length]);
if(qPairs.length&&qPairs[0][0]===0){
var tail=t0.slice(qPairs[0][1]).trim();
if(tail){
var pureM=tail.match(/^[，,、\s—\-]*(?:[（(]([^）)]{1,18})[）)]|([\u4e00-\u9fa5A-Za-z0-9·_-]{1,14})(?:\s*[（(]([^）)]{1,18})[）)])?)\s*[。！？!?\s]*$/);
if(pureM&&qPairs.length===1){
var pRaw=(pureM[1]||pureM[2]||'').trim();
var hasDelim=/^(?:[—\-]+|[（(])/.test(tail);
var rP=_matchName(pRaw,!hasDelim);
if(rP){spk=rP.spk;fac=rP.fac;toneTag=(pureM[3]||'').trim();mode='suf_pure';}
}
if(!spk){
var stopI=tail.search(/[。！？；\n“「『]/);
var tSeg=(stopI!==-1?tail.slice(0,stopI):tail).slice(0,72);
var tSpk=_scanTail(tSeg);
if(tSpk&&tSpk!=='__BLOCK__'){
var spkSwitch=false,canonT=_ELD_PORTRAIT_ALIAS[tSpk]||tSpk;
for(var qi=1;qi<qPairs.length;qi++){
var gap=t0.slice(qPairs[qi-1][1],qPairs[qi][0]);
if(/[。！？]/.test(gap)){
var gSpk=_scanTail(gap.replace(/^[^。！？]*[。！？]/,''));
if(gSpk==='__BLOCK__'||(gSpk&&(_ELD_PORTRAIT_ALIAS[gSpk]||gSpk)!==canonT)){spkSwitch=true;break;}
}
var nxtTail=t0.slice(qPairs[qi][1]);
if(nxtTail&&qi===qPairs.length-1){
var nStop=nxtTail.search(/[。！？；\n“「『]/);
var nSpk=_scanTail((nStop!==-1?nxtTail.slice(0,nStop):nxtTail).slice(0,72));
if(nSpk==='__BLOCK__'||(nSpk&&(_ELD_PORTRAIT_ALIAS[nSpk]||nSpk)!==canonT)){spkSwitch=true;break;}
}
}
if(!spkSwitch){spk=tSpk;fac=npcMap[tSpk]||'n';mode='suf_narr';}
}
}
}
}
}
if(spk){
var canonSpk=_ELD_PORTRAIT_ALIAS[spk]||spk;
var th=_ELD_FAC_THEME[fac]||_ELD_FAC_THEME.n;
var innerH=p0.innerHTML;
if(mode==='pre_colon')innerH=innerH.replace(_preWrapColonRe,'<span class="eld-vn-pre">$1</span>');
else if(mode==='pre_nocolon')innerH=innerH.replace(_preWrapNoColonRe,'<span class="eld-vn-pre">$1</span>');
else if(mode==='suf_pure')innerH=innerH.replace(_sufWrapRe,'$1<span class="eld-vn-pre">$2</span>');
var _mEmo='',_mProbe=(toneTag||'')+' '+(mode==='suf_narr'?t0.replace(/“[^”]*”|「[^」]*」/g,''):'');
if(/脸红|羞赧|害羞|羞涩|腼腆|绯红|红晕|微醺|娇嗔|耳根|发烫/.test(_mProbe))_mEmo='blush';
else if(/冷声|冷笑|冰冷|凛冽|微怒|怒喝|怒斥|肃杀|寒意|咬牙|沉声|阴冷/.test(_mProbe))_mEmo='cold';
else if(/虚弱|落泪|哭泣|哽咽|哀伤|悲伤|苍白|低落|疲惫|黯然|喘息/.test(_mProbe))_mEmo='sad';
var _spMeta={emo:_mEmo,inj:false,favH:false};
try{
if(!_epMetaMap){
_epMetaMap={};var _stM=getLatestStat();
[['伴侣',1],['队友',0],['仆从',0],['奴隶',0],['坐骑',0]].forEach(function(mp){
(Array.isArray(_stM[mp[0]])?_stM[mp[0]]:[]).forEach(function(rw){
var sRw=_eldT2S(String(rw||'')),nRw=sRw.split('{')[0].trim();if(!nRw)return;
var cnRw=_ELD_PORTRAIT_ALIAS[nRw]||nRw;
var fmR=sRw.match(/好感[：:]\s*(-?\d+)/),fvR=fmR?parseInt(fmR[1],10):0;
var ob={inj:/重伤休养至/.test(sRw),favH:(mp[1]===1||fvR>=80)};
_epMetaMap[nRw]=ob;_epMetaMap[cnRw]=ob;
});
});
}
var _smHit=_epMetaMap[spk]||_epMetaMap[canonSpk];
if(_smHit){_spMeta.inj=!!_smHit.inj;_spMeta.favH=!!_smHit.favH;}
}catch(e){}
var toneH=toneTag?('<span class="eld-vn-tone">（'+esc(toneTag)+'）</span>'):'';
var box=doc.createElement('div');
box.className='eld-vn-box';
box.style.cssText='--vn-ac:'+th.ac+';--vn-bd:'+th.bd+';--vn-fg:'+th.fg+';';
box.innerHTML=_eldBuildPortraitHtml(spk,fac,_spMeta)+'<div class="eld-vn-main"><div class="eld-vn-hd"><span class="eld-vn-nm">'+esc(spk)+'</span><span class="eld-vn-tag">'+th.ic+' '+th.lbl+'</span>'+toneH+'</div><div class="eld-vn-txt">'+innerH+'</div></div>';
p0.parentNode.replaceChild(box,p0);
if(!stageSeen[canonSpk]){stageSeen[canonSpk]=1;stageList.push({spk:canonSpk,fac:_ELD_NPC_FAC[canonSpk]||fac});}
continue;
}
}
}
if(!txtEl.querySelector('.eld-vn-stage')){
var stH=_eldBuildStageHtml(stageList);
if(stH){var stTmp=doc.createElement('div');stTmp.innerHTML=stH;if(stTmp.firstChild)txtEl.insertBefore(stTmp.firstChild,txtEl.firstChild);}
}
var walker=doc.createTreeWalker(txtEl,4,null,false),tns=[],tn;
while((tn=walker.nextNode())){
var par=tn.parentElement;
if(!par||par.closest('.eld-sp-card,.custom-eld-sp-card,details,pre,code,style,script,button,a,.eld-dlg,.eld-open-plate,.eld-vn-hd,.eld-vn-pre'))continue;
var v=tn.nodeValue;
if(v&&(v.indexOf('“')!==-1||v.indexOf('「')!==-1||v.indexOf('『')!==-1))tns.push(tn);
}
var qRe=/(“[^”\n]{1,220}”|「[^」\n]{1,220}」|『[^』\n]{1,220}』)/g;
tns.forEach(function(node){
var v=node.nodeValue;if(!qRe.test(v))return;qRe.lastIndex=0;
var frag=doc.createDocumentFragment(),last=0,mm;
while((mm=qRe.exec(v))!==null){
if(mm.index>last)frag.appendChild(doc.createTextNode(v.slice(last,mm.index)));
var sp=doc.createElement('span');sp.className='eld-dlg';sp.textContent=mm[0];
frag.appendChild(sp);last=qRe.lastIndex;
}
if(last<v.length)frag.appendChild(doc.createTextNode(v.slice(last)));
if(node.parentNode)node.parentNode.replaceChild(frag,node);
});
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','6700');doneMk.style.display='none';txtEl.appendChild(doneMk);
}catch(e){}
}
function tryRepairRawStatus(mesEl){
var txtEl=mesEl.querySelector('.mes_text');if(!txtEl)return false;
var rawH=txtEl.innerHTML||'';if(rawH.indexOf('[StatusPanel]')===-1||rawH.indexOf('[/StatusPanel]')===-1)return false;
var m=rawH.match(/(?:<pre[^>]*><code[^>]*>)?(?:```[a-zA-Z]*\s*(?:<br\s*\/?>|\n)?)?\[StatusPanel\]([\s\S]*?)\[\/StatusPanel\](?:(?:<br\s*\/?>|\n)?```)?(?:<\/code><\/pre>)?/);
if(!m)return false;
var savedDet=[];
var protectedH=m[1].replace(/<details\b[^>]*class="[^"]*(?:eld-m-card|eld-a-card|eld-q-card|custom-eld-m-card|custom-eld-a-card|custom-eld-q-card)[^"]*"[^>]*>[\s\S]*?<\/details>/gi,function(blk){
var idx=savedDet.length;savedDet.push(blk);return '@@ELD_DET_'+idx+'@@';
});
var plain=protectedH.replace(/<br\s*\/?>/gi,'\n').replace(/<\/p>\s*<p[^>]*>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\\r\\n/g,'\n').replace(/\\n/g,'\n');
var kv={};
var keyMap=[['lv',/^等级$/],['title',/^(?:爵位|尊位|血爵|位格|梦阶|冥阶)$/],['hp',/^生命$/],['mp',/^魔力$/],['exp',/^经验$/],['w',/^武器$/],['a',/^防具$/],['bard',/^马铠$/],['acc',/^饰品$/],['sk',/^技能$/],['feat',/^专长$/],['vc',/^副职$/],['wealth',/^财富$/],['rep',/^声望$/],['st',/^状态$/],['loc',/^所在地?$/],['time',/^时间$/],['bag',/^行囊$/],['est',/^不动资产$/],['nbr',/^(?:邻领|领居|邻居领主|周边领主|周边邻领|周边势力)$/],['ptn',/^伴侣$/],['ally',/^(?:队友|眷属)$/],['srv',/^(?:仆从|血仆|供血仆|影侍|灵侍|属从)$/],['slv',/^(?:奴隶|血奴|梦奴|死仆|押犯|俘虏)$/],['mnt',/^(?:坐骑|夜兽|梦兽|骨兽|眷兽)$/],['spr',/^灵体$/],['pres',/^在场人物$/],['qst',/^任务$/]];
var curK='';
plain.split(/\r?\n/).forEach(function(ln){
var c=ln.replace(/^\s*(?:[-*•·]+\s*)?(?:\*\*|__)?/,'').trim();
if(!c)return;
var cm=c.match(/^([^：:]{1,14})(?:\*\*|__)?[：:]\s*(?:\*\*|__)?(.*)$/);
if(cm){
var kRaw=_eldT2S(cm[1].replace(/[*_`\s]/g,'')),vRaw=cm[2].trim(),matched='';
for(var ki=0;ki<keyMap.length;ki++){if(keyMap[ki][1].test(kRaw)){matched=keyMap[ki][0];break;}}
if(matched){curK=matched;kv[matched]=vRaw;return;}
}
if(curK&&/^(est|nbr|ptn|ally|srv|slv|mnt|spr|pres|qst)$/.test(curK))kv[curK]=(kv[curK]?kv[curK]+'；':'')+c;
});
if(kv.est&&(!kv.nbr||kv.nbr==='无')){
var _inNbr=kv.est.match(/(?:周边领主|周边邻领|周边势力|邻领)[：:]\s*([\s\S]+)$/);
if(_inNbr){kv.est=kv.est.slice(0,_inNbr.index).replace(/[;；、,\s]+$/,'').trim();kv.nbr=_inNbr[1].trim();}
}
if(!kv.lv&&!kv.hp&&!kv.loc)return false;
function gV(k,def){return (kv[k]!=null&&kv[k]!=='')?kv[k]:def;}
function foldVal(rawStr,kind){
var s=String(rawStr||'无').trim();if(!s||s==='无'||s==='空')return esc(s||'无');
if(s.indexOf('@@ELD_DET_')===-1)return _eldFoldBare(s,kind);
var parts=s.split(/(@@ELD_DET_\d+@@)/g);
return parts.map(function(pt){
var dm=pt.match(/^@@ELD_DET_(\d+)@@$/);
if(dm)return savedDet[parseInt(dm[1],10)]||'';
var t=pt.replace(/^[;；、,\s]+|[;；、,\s]+$/g,'');
return t?_eldFoldBare(t,kind):'';
}).join('');
}
var hpP=_eldPPair(kv.hp,'100','100'),mpP=_eldPPair(kv.mp,'15','15'),exP=_eldPPair(kv.exp,'0','10');
var repH='<div class="eld-sp-card" data-eld-repaired="1">'
+'<div class="eld-sp-hd"><span class="eld-sp-brand">✦ 旅 人 登 记</span><span class="eld-sp-lv">'+esc(gV('lv','Lv.1 · 纯血人族 · 未认证'))+'</span></div>'
+'<div class="eld-sp-badges"></div>'
+'<div class="eld-sp-meta"><span class="eld-sp-loc">📍 '+esc(gV('loc','未知'))+'</span><span class="eld-sp-time">⏳ '+esc(gV('time','未知'))+'</span></div>'
+'<div class="eld-sp-cal"></div>'
+'<div class="eld-sp-title-row"><span class="eld-sp-title-lbl">👑 爵位：</span><span class="eld-sp-tval">'+esc(gV('title','无'))+'</span></div>'
+'<div class="eld-sp-bars">'
+'<div class="eld-sp-brow"><span class="eld-sp-bl">生命</span><div class="eld-sp-bt"><div class="eld-sp-bf eld-bf-hp" style="width:'+_eldPctS(hpP[0],hpP[1])+';"></div></div><span class="eld-sp-bn">'+hpP[0]+'/'+hpP[1]+'</span><span class="eld-bar-note" data-bn="'+esc(hpP[2])+'">'+esc(hpP[2])+'</span></div>'
+'<div class="eld-sp-brow"><span class="eld-sp-bl">魔力</span><div class="eld-sp-bt"><div class="eld-sp-bf eld-bf-mp" style="width:'+_eldPctS(mpP[0],mpP[1])+';"></div></div><span class="eld-sp-bn">'+mpP[0]+'/'+mpP[1]+'</span><span class="eld-bar-note" data-bn="'+esc(mpP[2])+'">'+esc(mpP[2])+'</span></div>'
+'<div class="eld-sp-brow"><span class="eld-sp-bl">经验</span><div class="eld-sp-bt"><div class="eld-sp-bf eld-bf-ex" style="width:'+_eldPctS(exP[0],exP[1])+';"></div></div><span class="eld-sp-bn">'+exP[0]+'/'+exP[1]+'</span><span class="eld-bar-note" data-bn="'+esc(exP[2])+'">'+esc(exP[2])+'</span></div>'
+'</div>'
+'<div class="eld-sp-grid">'
+'<div class="eld-sp-cell eld-sp-wcell"><div class="eld-sp-ch">武器</div><div class="eld-sp-cv">'+esc(gV('w','空手'))+'</div></div>'
+'<div class="eld-sp-cell eld-sp-acell"><div class="eld-sp-ch">防具</div><div class="eld-sp-cv">'+esc(gV('a','无'))+'</div></div>'
+'<div class="eld-sp-cell eld-sp-bcell" style="grid-column:1/-1;"><div class="eld-sp-ch">🛡️ 马铠（人马专属）</div><div class="eld-sp-cv eld-sp-bval">'+esc(gV('bard','无'))+'</div></div>'
+'<div class="eld-sp-cell eld-sp-jcell" style="grid-column:1/-1;"><div class="eld-sp-ch">💍 饰品（至多2件不同部位）</div><div class="eld-sp-cv eld-sp-jval">'+esc(gV('acc','无'))+'</div></div>'
+'<div class="eld-sp-cell"><div class="eld-sp-ch">财富</div><div class="eld-wealth-val"><span>'+esc(gV('wealth','0金 0银'))+'</span></div></div>'
+'<div class="eld-sp-cell"><div class="eld-sp-ch">状态</div><div class="eld-sp-st">'+esc(gV('st','健康'))+'</div></div>'
+'</div>'
+'<div class="eld-sp-info">'
+'<div><span class="eld-k">声望：</span><span class="eld-v">'+esc(gV('rep','人族 0｜龙族 0｜魔族 0｜商界 0'))+'</span></div>'
+'<div class="eld-sp-skrow"><span class="eld-k">技能：</span><span class="eld-vs">'+esc(gV('sk','无'))+'</span></div>'
+'<div><span class="eld-k">✦ 专长：</span><span class="eld-sp-feat">'+esc(gV('feat','无'))+'</span></div>'
+'<div><span class="eld-k">🏅 副职：</span><span class="eld-vc">'+esc(gV('vc','无'))+'</span></div>'
+'<div class="eld-sp-bagrow"><span class="eld-k">行囊：</span><span class="eld-sp-bag">'+esc(gV('bag','空'))+'</span></div>'
+'</div>'
+'<div class="eld-sp-bottom">'
+'<div class="eld-sp-rrow eld-sp-row-asset"><span class="eld-sp-lbl eld-la">🏰 资产：</span><div class="eld-sp-rval">'+foldVal(gV('est','无'),'est')+'</div></div>'
+'<div class="eld-sp-rrow eld-sp-row-nbr"><span class="eld-sp-lbl eld-lnbr">🗺️ 邻领：</span><div class="eld-sp-rval eld-sp-nbr">'+foldVal(gV('nbr','无'),'nbr')+'</div></div>'
+'<div class="eld-sp-rrow eld-sp-row-partner"><span class="eld-sp-lbl eld-lp">🌹 伴侣：</span><div class="eld-sp-rval eld-vp">'+foldVal(gV('ptn','无'),'mem')+'</div></div>'
+'<div class="eld-sp-rrow eld-sp-row-ally"><span class="eld-sp-lbl eld-ly">队友：</span><div class="eld-sp-rval">'+foldVal(gV('ally','无'),'mem')+'</div></div>'
+'<div class="eld-sp-rrow eld-sp-row-serv"><span class="eld-sp-lbl eld-ls">仆从：</span><div class="eld-sp-rval">'+foldVal(gV('srv','无'),'mem')+'</div></div>'
+'<div class="eld-sp-rrow eld-sp-row-slave"><span class="eld-sp-lbl eld-ll">奴隶：</span><div class="eld-sp-rval">'+foldVal(gV('slv','无'),'mem')+'</div></div>'
+'<div class="eld-sp-rrow eld-sp-row-mount"><span class="eld-sp-lbl eld-lm">坐骑：</span><div class="eld-sp-rval">'+foldVal(gV('mnt','无'),'mem')+'</div></div>'
+'<div class="eld-sp-rrow eld-sp-row-spirit"><span class="eld-sp-lbl eld-lsp">✨ 灵体：</span><div class="eld-sp-rval eld-sp-spirit">'+esc(gV('spr','无'))+'</div></div>'
+'<div class="eld-sp-rrow eld-sp-row-scene"><span class="eld-sp-lbl eld-lsc">👥 在场：</span><div class="eld-sp-rval eld-sp-scene">'+esc(gV('pres','无'))+'</div></div>'
+'<div class="eld-sp-rrow eld-sp-row-quest"><span class="eld-sp-lbl eld-lqu">📜 任务：</span><div class="eld-sp-rval eld-sp-quest">'+foldVal(gV('qst','无'),'qst')+'</div></div>'
+'</div></div>';
txtEl.innerHTML=rawH.slice(0,m.index)+repH+rawH.slice(m.index+m[0].length);
return true;
}

function _eldParseCardSnap(card){
if(!card)return null;
var snap={lv:0,hp:0,mp:0,exp:0,sil:0,rep:{},fav:{},loc:'',time:''};
try{
var lvEl=qOne(card,'eld-sp-lv');var lvTxt=lvEl?(lvEl.getAttribute('data-lvraw')||lvEl.textContent||''):'';
var lm=lvTxt.match(/Lv\.?\s*(\d+)/i);if(lm)snap.lv=parseInt(lm[1],10);
var bns=card.querySelectorAll('.eld-sp-bn, .custom-eld-sp-bn');
if(bns[0]){var m0=(bns[0].textContent||'').match(/(-?\d+)\s*\/\s*\d+/);if(m0)snap.hp=parseInt(m0[1],10);}
if(bns[1]){var m1=(bns[1].textContent||'').match(/(-?\d+)\s*\/\s*\d+/);if(m1)snap.mp=parseInt(m1[1],10);}
if(bns[2]){var m2=(bns[2].textContent||'').match(/(-?\d+)\s*\/\s*\d+/);if(m2)snap.exp=parseInt(m2[1],10);}
var wEl=qOne(card,'eld-wealth-val'),wTxt='';
if(wEl){
wTxt=wEl.getAttribute('data-wraw')||'';
if(!wTxt){var _ws0=wEl.querySelector('span:not(.eld-wealth-badge):not(.eld-diff-pill)');if(_ws0)wTxt=_ws0.textContent||'';else{var _wc0=wEl.cloneNode(true);_wc0.querySelectorAll('.eld-diff-pill,.eld-wealth-badge').forEach(function(x){x.remove();});wTxt=_wc0.textContent||'';}}
}
var gm=wTxt.match(/(\d+)\s*金/),sm=wTxt.match(/(\d+)\s*银/);
snap.sil=(gm?parseInt(gm[1],10)*100:0)+(sm?parseInt(sm[1],10):0);
var infoEl=qOne(card,'eld-sp-info');
if(infoEl){
var _ic0=infoEl.cloneNode(true);_ic0.querySelectorAll('.eld-diff-pill').forEach(function(x){x.remove();});
var rTxt=_ic0.textContent||'';
[['人族','h'],['龙族','d'],['魔族','m'],['商界','c']].forEach(function(rp){
var rm=rTxt.match(new RegExp(rp[0]+'\\s*([+-]?\\d+)'));if(rm)snap.rep[rp[0]]=parseInt(rm[1],10);
});
}
var lEl=qOne(card,'eld-sp-loc');if(lEl)snap.loc=(lEl.textContent||'').replace(/^📍\s*/,'').trim();
var tEl=qOne(card,'eld-sp-time');if(tEl)snap.time=(tEl.getAttribute('data-traw')||tEl.textContent||'').replace(/^⏳\s*/,'').trim();
card.querySelectorAll('.eld-m-card, .custom-eld-m-card').forEach(function(mc){
var nmE=mc.querySelector('.eld-m-nm, .custom-eld-m-nm'),fvE=mc.querySelector('.eld-m-fv, .custom-eld-m-fv');
if(nmE&&fvE){var fm=(fvE.textContent||'').match(/(-?\d+)\s*\/\s*\d+/);if(fm)snap.fav[nmE.textContent.trim()]=parseInt(fm[1],10);}
});
}catch(e){}
return snap;
}
function _eldFmtDiffSil(delta){
var a=Math.abs(delta),g=Math.floor(a/100),s=a%100,sg=delta>0?'+':'-';
return sg+(g>0?(g+'金'+(s?s+'银':'')):(s+'银'));
}
function _eldApplyCardDiff(card,cur,prev){
if(!card||!cur||!prev)return;
var sig=JSON.stringify([prev.lv,prev.hp,prev.mp,prev.exp,prev.sil,prev.rep,prev.fav,cur.lv,cur.hp,cur.mp,cur.exp,cur.sil,cur.rep,cur.fav]);
if(card.getAttribute('data-diff-sig')===sig)return;
card.setAttribute('data-diff-sig',sig);
card.querySelectorAll('.eld-diff-pill').forEach(function(x){x.remove();});
function mkPill(txt,cls){var sp=doc.createElement('span');sp.className='eld-diff-pill '+cls;sp.textContent=txt;return sp;}
if(cur.lv!==prev.lv){var lvE=qOne(card,'eld-sp-lv');if(lvE)lvE.appendChild(mkPill((cur.lv>prev.lv?'⬆+':'-')+Math.abs(cur.lv-prev.lv)+'Lv',cur.lv>prev.lv?'lv':'dn'));}
var rows=card.querySelectorAll('.eld-sp-brow, .custom-eld-sp-brow');
[[0,cur.hp-prev.hp],[1,cur.mp-prev.mp],[2,cur.exp-prev.exp]].forEach(function(pr){
var dlt=pr[1],rw=rows[pr[0]];
if(rw&&dlt!==0){
var bn=rw.querySelector('.eld-sp-bn, .custom-eld-sp-bn');
if(bn)bn.parentNode.insertBefore(mkPill((dlt>0?'+':'')+dlt,dlt>0?'up':'dn'),bn.nextSibling);
}
});
if(cur.sil!==prev.sil){
var wE=qOne(card,'eld-wealth-val');
if(wE)wE.appendChild(mkPill(_eldFmtDiffSil(cur.sil-prev.sil),cur.sil>prev.sil?'up':'dn'));
}
var repDeltas=[];
['人族','龙族','魔族','商界'].forEach(function(rn){
if(cur.rep[rn]!=null&&prev.rep[rn]!=null&&cur.rep[rn]!==prev.rep[rn]){
var rd=cur.rep[rn]-prev.rep[rn];repDeltas.push([rn,rd]);
}
});
if(repDeltas.length){
var iDivs=card.querySelectorAll('.eld-sp-info > div, .custom-eld-sp-info > div');
if(iDivs[0]){repDeltas.forEach(function(rd){iDivs[0].appendChild(mkPill(rd[0]+(rd[1]>0?'+':'')+rd[1],rd[1]>0?'up':'dn'));});}
}
card.querySelectorAll('.eld-m-card, .custom-eld-m-card').forEach(function(mc){
var nmE=mc.querySelector('.eld-m-nm, .custom-eld-m-nm');if(!nmE)return;
var nm=nmE.textContent.trim();
if(cur.fav[nm]!=null&&prev.fav[nm]!=null&&cur.fav[nm]!==prev.fav[nm]){
var fd=cur.fav[nm]-prev.fav[nm],fStr='♥'+(fd>0?'+':'')+fd,cls=fd>0?'up':'dn';
var fvE=mc.querySelector('.eld-m-fv, .custom-eld-m-fv');if(fvE)fvE.appendChild(mkPill(fStr,cls));
var smE=mc.querySelector('summary');if(smE)smE.appendChild(mkPill(fStr,cls));
}
});
}
function _eldResolveArrMeta(cid,pCid){
var pObj=pCid?_ELD_PARENT_BLDS[pCid]:null;
if(pObj&&cid===pCid)return {name:pObj.n,fac:pObj.f||'n',isPar:true};
if(pObj){
for(var i=0;i<pObj.b.length;i++){if(pObj.b[i][0]===cid)return {name:pObj.n+' · '+pObj.b[i][2],fac:pObj.f||'n',isPar:false};}
}
for(var j=0;j<_ELD_LOC_MATCH.length;j++){if(_ELD_LOC_MATCH[j][1]===cid)return {name:_ELD_LOC_MATCH[j][2],fac:_ELD_LOC_MATCH[j][4]||'n',isPar:false};}
return {name:cid,fac:'n',isPar:false};
}
function _eldSwitchArrView(ac,targetCid){
if(!ac||!targetCid)return;
var pCid=ac.getAttribute('data-arr-par')||'';
var homeCid=ac.getAttribute('data-arr-home')||'';
var timeNt=ac.getAttribute('data-arr-tnt')==='1';
var wStr=ac.getAttribute('data-arr-w')||'';
var useNt=!!(_ELD_NIGHT_SET[targetCid]&&timeNt);
var urls=topWin.__eldGetLocBannerUrls(targetCid,true,useNt);
if(!urls.length)return;
var meta=_eldResolveArrMeta(targetCid,pCid);
var bd=ac.querySelector('.eld-arr-body');if(!bd)return;
var img=bd.querySelector('img');
var fbStr=urls.slice(1).join('|');
var dispNm=meta.name+(useNt?'（夜色）':'');
var wLbl=(useNt?'🌙 夜色 · ':'')+wStr;
var lbl=(useNt?'🌙 ':'📍 ')+meta.name+(wLbl?(' ｜ '+wLbl):'');
bd.setAttribute('data-arr-nm',dispNm);
bd.setAttribute('data-arr-fac',meta.fac||'n');
bd.setAttribute('data-arr-url',urls[0]);
bd.setAttribute('data-arr-fb',fbStr);
bd.setAttribute('data-arr-lbl',lbl);
if(img){img.setAttribute('data-fb',fbStr);img.src=urls[0];}
var capSp=bd.querySelector('.eld-arr-cap span');
if(capSp)capSp.textContent=(meta.isPar?'🌄 主城全景 · ':'🏛️ 建筑实景 · ')+meta.name+(useNt?'（夜色）':'');
ac.setAttribute('data-arr-view',targetCid);
var swBtn=ac.querySelector('.eld-arr-sw');
if(swBtn&&pCid){
var isNowPar=(targetCid===pCid);
if(homeCid&&homeCid!==pCid){
swBtn.setAttribute('data-target-cid',isNowPar?homeCid:pCid);
swBtn.textContent=isNowPar?'🏛️ 回当前建筑':'🌄 切主城全景';
swBtn.classList.toggle('is-par',isNowPar);
}else{
swBtn.style.display=isNowPar?'none':'inline-block';
swBtn.setAttribute('data-target-cid',pCid);
swBtn.textContent='🌄 回主城全景';
}
}
ac.querySelectorAll('.eld-arr-bbtn').forEach(function(b){
b.classList.toggle('act',b.getAttribute('data-arr-bcid')===targetCid);
});
}
function _eldApplyArrival(mesEl,curSnap,prevLocKey){
if(!mesEl)return '';
var txtEl=mesEl.querySelector('.mes_text');if(!txtEl)return '';
var existing=txtEl.querySelector('.eld-arr-card');
var locOn=true;try{locOn=(topWin.localStorage.getItem('eld_loc_card')!=='0'&&_eldIsPortraitCdnOn()&&doc.body.classList.contains('eld-prose-on'));}catch(e){}
var res=(curSnap&&curSnap.loc&&typeof topWin.__eldResolveLoc==='function')?topWin.__eldResolveLoc(curSnap.loc):null;
if(!res){if(existing)existing.remove();return '';}
var timeNt=_eldIsNightTime(curSnap.time);
var actFest=_eldMatchActiveFest(curSnap.time,res.cid);
var useNt=!!(!actFest&&_ELD_NIGHT_SET[res.cid]&&timeNt);
var locKey=res.cid+(actFest?(':f_'+actFest.id):(useNt?':n':':d'));
if(!locOn||(prevLocKey&&locKey===prevLocKey)){if(existing)existing.remove();return locKey;}
var baseUrls=topWin.__eldGetLocBannerUrls(res.cid,false,!!(_ELD_NIGHT_SET[res.cid]&&timeNt));
var urls=actFest?_eldGetFestUrls(actFest.id,baseUrls):baseUrls;
if(!urls.length){if(existing)existing.remove();return locKey;}
if(existing&&existing.getAttribute('data-arr-cid')===locKey)return locKey;
if(existing)existing.remove();
var folded=false;try{folded=topWin.localStorage.getItem('eld_arr_fold')==='1';}catch(e){}
var tPts=(curSnap.time||'').split(/\s*[·•]\s*/),wRaw=tPts.length>=3?tPts.slice(2).join('·').trim():'';
var wCore=wRaw?(weatherIcon(wRaw)+' '+wRaw):(tPts[1]||'');
var wLbl=(actFest?(actFest.ic+' 岁时庆典 · '):(useNt?'🌙 夜色 · ':''))+wCore;
var sameCityShift=!!(prevLocKey&&prevLocKey.split(':')[0]===res.cid&&prevLocKey!==locKey);
var hdIcon=actFest?actFest.ic:(useNt?'🌙':(sameCityShift?'☀️':'📍'));
var hdVerb=actFest?'庆典':(sameCityShift?(useNt?'夜幕':'晨曦'):'抵达');
var dispArrNm=actFest?(actFest.n+'（'+res.name+'）'):res.name;
var arrLbl=hdIcon+' '+hdVerb+' · '+dispArrNm+(wLbl?(' ｜ '+wLbl):'');
var fbStr=esc(urls.slice(1).join('|'));
var parCid=_ELD_BLD_PARENT[res.cid]||(_ELD_PARENT_BLDS[res.cid]?res.cid:'');
var pObj=parCid?_ELD_PARENT_BLDS[parCid]:null;
var isChild=!!(_ELD_BLD_PARENT[res.cid]);
var swBarH='',subBarH='';
if(pObj){
var bList=pObj.b||[];
var swBtnH=isChild
?('<button type="button" class="eld-arr-sw" data-target-cid="'+esc(parCid)+'" title="切换查看主城全景 / 当前建筑">🌄 切主城全景</button>')
:('<button type="button" class="eld-arr-sw" data-target-cid="'+esc(parCid)+'" style="display:none;" title="返回主城全景">🌄 回主城全景</button>');
var subTogH=bList.length?('<button type="button" class="eld-arr-subtog" title="展开/收起本城下属建筑实景">🏛️ 城内建筑('+bList.length+') ▾</button>'):'';
swBarH='<div class="eld-arr-swbar">'+swBtnH+subTogH+'</div>';
subBarH='<div class="eld-arr-subbar"><span class="eld-arr-sublbl">🏛️ 实景切换：</span>'
+'<button type="button" class="eld-arr-bbtn'+(res.cid===parCid?' act':'')+'" data-arr-bcid="'+esc(parCid)+'">🌄 '+esc(pObj.n.split('·')[0])+'全景</button>'
+bList.map(function(it){return '<button type="button" class="eld-arr-bbtn'+(res.cid===it[0]?' act':'')+'" data-arr-bcid="'+esc(it[0])+'">'+it[1]+' '+esc(it[2])+'</button>';}).join('')
+'</div>';
}
var div=doc.createElement('div');
div.className='eld-arr-card'+(folded?' is-fold':'');
div.setAttribute('data-arr-cid',locKey);
div.setAttribute('data-arr-home',res.cid);
div.setAttribute('data-arr-view',res.cid);
div.setAttribute('data-arr-par',parCid);
div.setAttribute('data-arr-tnt',timeNt?'1':'0');
div.setAttribute('data-arr-w',wCore);
div.innerHTML='<div class="eld-arr-hd"><span>'+hdIcon+' <b>'+hdVerb+' · '+esc(dispArrNm)+'</b></span><span class="arr-meta">'+esc(wLbl)+'</span><span class="arr-tog">'+(folded?'▸ 展开':'▾ 收起')+'</span></div>'
+'<div class="eld-arr-body" data-arr-nm="'+esc(actFest?(actFest.ic+' '+actFest.n):(res.name+(useNt?'（夜色）':'')))+'" data-arr-fac="'+esc((actFest&&actFest.fac)||res.fac||'n')+'" data-arr-url="'+esc(urls[0])+'" data-arr-fb="'+fbStr+'" data-arr-lbl="'+esc(arrLbl)+'">'
+swBarH
+'<img src="'+esc(urls[0])+'" data-fb="'+fbStr+'" referrerpolicy="no-referrer" loading="eager" onload="window.__eldPinCdn&&window.__eldPinCdn(this)" onerror="var fb=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);var p=this.parentNode;if(fb.length){var nx=fb.shift();this.setAttribute(\'data-fb\',fb.join(\'|\'));this.src=nx;if(p){p.setAttribute(\'data-arr-url\',nx);p.setAttribute(\'data-arr-fb\',fb.join(\'|\'));}}else{var ac=this.closest(\'.eld-arr-card\');if(ac)ac.remove();}">'
+'<div class="eld-arr-cap"><span>'+esc(curSnap.loc)+'</span><span style="font-size:9px;opacity:.82;">点击赏大图</span></div></div>'
+subBarH;
txtEl.insertBefore(div,txtEl.firstChild);
return locKey;
}
topWin.__eldRefreshArrivals=function(){try{scanStatus();}catch(e){}};

function scanStatus() {
if (!isCurrentCard()) return;
try{doc.body.classList.toggle('eld-prose-on',topWin.localStorage.getItem('eld_prose_ui')!=='0');doc.body.classList.toggle('eld-vn-off',topWin.localStorage.getItem('eld_vn_dlg')==='0');doc.body.classList.toggle('eld-stage-off',topWin.localStorage.getItem('eld_vn_stage')==='0');}catch(e){}
var chat = doc.getElementById('chat'); if (!chat) return;
var mesList = chat.querySelectorAll('.mes');
var startI = Math.max(0, mesList.length - 8);
var prevSnap = null, prevLocCid = '';
for (var pi = startI - 1; pi >= 0; pi--) {
var pCards = qAll(mesList[pi], 'eld-sp-card');
if (pCards.length) {
prevSnap = _eldParseCardSnap(pCards[pCards.length - 1]);
var prL = (prevSnap && prevSnap.loc && topWin.__eldResolveLoc) ? topWin.__eldResolveLoc(prevSnap.loc) : null;
if (prL) { var _prF = _eldMatchActiveFest(prevSnap.time, prL.cid); prevLocCid = prL.cid + (_prF ? (':f_' + _prF.id) : ((_ELD_NIGHT_SET[prL.cid] && _eldIsNightTime(prevSnap.time)) ? ':n' : ':d')); }
break;
}
}
for (var i = startI; i < mesList.length; i++) {
var cards = qAll(mesList[i], 'eld-sp-card');
if (!cards.length && tryRepairRawStatus(mesList[i])) cards = qAll(mesList[i], 'eld-sp-card');
enhanceProse(mesList[i]);
if (cards.length) {
for (var j = 0; j < cards.length; j++) {
enhanceCard(cards[j]);
var cSnap = _eldParseCardSnap(cards[j]);
if (prevSnap && cSnap) _eldApplyCardDiff(cards[j], cSnap, prevSnap);
if (j === cards.length - 1 && cSnap) {
var nCid = _eldApplyArrival(mesList[i], cSnap, prevLocCid);
if (nCid) prevLocCid = nCid;
}
if (cSnap) prevSnap = cSnap;
}
} else {
var nodes = qAll(mesList[i], 'eld-wealth-val');
for (var k = 0; k < nodes.length; k++) applyWealth(nodes[k]);
}
}
try{_eldRecordChronicle(getLatestStat());}catch(e){}
try{if(topWin.__eldFateVault&&typeof topWin.__eldFateVault.snapshotCurrentChat==='function')topWin.__eldFateVault.snapshotCurrentChat(false);}catch(e){}
}
if(topWin.__eldEstBtnHandler){try{doc.removeEventListener('click',topWin.__eldEstBtnHandler,true);}catch(e){}}
topWin.__eldEstBtnHandler=function(ev){
var fBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-fold]');
if(fBtn){ev.preventDefault();ev.stopPropagation();var c0=fBtn.closest('.eld-sp-card, .custom-eld-sp-card');if(c0){var fd=c0.classList.toggle('eld-sp-folded');fBtn.textContent=fd?'▸ 展开':'▾ 收起';}return;}
var dBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-draft]');
if(dBtn){ev.preventDefault();ev.stopPropagation();fillBox(dBtn.getAttribute('data-sp-draft')||'',false);return;}
var qBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-qact]');
if(qBtn){ev.preventDefault();ev.stopPropagation();var qa=qBtn.getAttribute('data-sp-qact');if(qa==='hb'&&topWin.__eldBgm&&topWin.__eldBgm.openHandbook)topWin.__eldBgm.openHandbook();else if(qa==='craft'&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal();else if(qa==='est'&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal('estate','0');return;}
var sBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-skin]');
if(sBtn){ev.stopPropagation();if(typeof topWin.__eldCycleSkin==='function')topWin.__eldCycleSkin();return;}
var b=ev.target&&ev.target.closest&&ev.target.closest('.eld-est-open-btn');
if(b){ev.stopPropagation();var idx=b.getAttribute('data-est-idx')||b.getAttribute('data-est-open')||'0';if(topWin.__eldCraft&&typeof topWin.__eldCraft.openModal==='function')topWin.__eldCraft.openModal('estate',String(idx));return;}
var itEl=ev.target&&ev.target.closest&&ev.target.closest('[data-eld-item]');
if(itEl){ev.stopPropagation();showItemDetail(itEl.getAttribute('data-eld-item')||'',itEl.getAttribute('data-eld-ctx')||'',itEl.getAttribute('data-eld-cat')||'');return;}
var skEl=ev.target&&ev.target.closest&&ev.target.closest('[data-eld-skill]');
if(skEl){ev.stopPropagation();showSkillDetail(skEl.getAttribute('data-eld-skill')||'',skEl.getAttribute('data-eld-ctx')||'');return;}
var ftEl=ev.target&&ev.target.closest&&ev.target.closest('[data-eld-feat]');
if(ftEl){ev.stopPropagation();showFeatDetail(ftEl.getAttribute('data-eld-feat')||'');return;}
var crEl=ev.target&&ev.target.closest&&ev.target.closest('[data-eld-craft]');
if(crEl){ev.stopPropagation();showCraftDetail(crEl.getAttribute('data-eld-craft')||'',crEl.getAttribute('data-eld-vcraw')||'');return;}
var cbEl=ev.target&&ev.target.closest&&ev.target.closest('[data-eld-combo]');
if(cbEl){ev.stopPropagation();showComboDetail(cbEl.getAttribute('data-eld-combo')||'');return;}
var trEl=ev.target&&ev.target.closest&&ev.target.closest('[data-eld-trait]');
if(trEl){ev.stopPropagation();showTraitDetail(trEl.getAttribute('data-eld-trait')||'',trEl.getAttribute('data-eld-tctx')||'');return;}
var rcEl=ev.target&&ev.target.closest&&ev.target.closest('[data-eld-race]');
if(rcEl){ev.stopPropagation();showRaceDetail(rcEl.getAttribute('data-eld-race')||'',rcEl.getAttribute('data-eld-curjob')||'');return;}
var fgEl=ev.target&&ev.target.closest&&ev.target.closest('[data-eld-feat-guide]');
if(fgEl){ev.stopPropagation();showFeatGuide();return;}
};
topWin.__eldEstBtnHooked=true;
doc.addEventListener('click',topWin.__eldEstBtnHandler,true);
topWin.__eldStatusScan = scanStatus;
return scanStatus;
})();
var scanCraft=(function(){
function closeModal(){
if(_eldStMod&&typeof _eldStMod.closeModal==='function'){_eldStMod.closeModal();return;}
if(typeof topWin.__eldCfBeforeClose==='function'){try{topWin.__eldCfBeforeClose();}catch(e){}topWin.__eldCfBeforeClose=null;}
var ns=doc.querySelectorAll('#eld-cf-modal');for(var i=0;i<ns.length;i++)ns[i].remove();
if(topWin.__eldCfEsc){try{doc.removeEventListener('keydown',topWin.__eldCfEsc);}catch(e){}topWin.__eldCfEsc=null;}
}
function openModal(initTab,fac){
if(topWin.__eldBgm&&typeof topWin.__eldBgm.closeHandbook==='function')topWin.__eldBgm.closeHandbook();
if(doc.getElementById('eld-cf-modal')){closeModal();return;}
_loadStMod().then(function(mod){if(mod&&typeof mod.openModal==='function')mod.openModal(initTab,fac);}).catch(function(e){alert('交互工坊加载失败：'+e);});
}
function hasPendingStudioTag(){
var chat=doc.getElementById('chat');if(!chat)return false;
var mesList=chat.querySelectorAll('.mes');
for(var i=Math.max(0,mesList.length-3);i<mesList.length;i++){
var te=mesList[i].querySelector('.mes_text');if(!te)continue;
if(te.querySelector('.eld-craft-mount:not([data-cv="2"])'))return true;
var tc=te.textContent||'';
if((tc.indexOf('[CraftStart]')!==-1&&tc.indexOf('[/CraftStart]')!==-1)||(tc.indexOf('[FishStart]')!==-1&&tc.indexOf('[/FishStart]')!==-1)||(tc.indexOf('[JobAuth]')!==-1&&tc.indexOf('[/JobAuth]')!==-1)||(tc.indexOf('[TradeStart]')!==-1&&tc.indexOf('[/TradeStart]')!==-1)||(tc.indexOf('[DungeonStart]')!==-1&&tc.indexOf('[/DungeonStart]')!==-1)||(tc.indexOf('[VoyageStart]')!==-1&&tc.indexOf('[/VoyageStart]')!==-1))return true;
}
return false;
}
function scanCraft(){
if(!isCurrentCard()){closeModal();return;}
if(_eldStMod){_eldStMod.scan();return;}
if(hasPendingStudioTag()){_loadStMod().then(function(mod){if(mod&&typeof mod.scan==='function')mod.scan();});}
}
topWin.__eldCraft={ver:6,openModal:openModal,closeModal:closeModal,scan:scanCraft};
return scanCraft;
})();
initBgm();
var scanT=null;

function applyIframeH(ifr,h){
if(!ifr||!h||h<40)return;
h=Math.ceil(h);
var cur=parseInt(ifr.getAttribute('data-eld-h')||'0',10);
var rectH=Math.round(ifr.getBoundingClientRect().height||0);
if(Math.abs(h-cur)<=2&&Math.abs(rectH-h)<=4)return;
ifr.setAttribute('data-eld-h',String(h));
ifr.style.setProperty('height',h+'px','important');
ifr.style.setProperty('min-height',h+'px','important');
ifr.style.setProperty('max-height','none','important');
ifr.setAttribute('height',String(h));
var p=ifr.parentElement,st=0;
while(p&&st<3&&!p.classList.contains('mes_text')&&!p.classList.contains('mes')){
p.style.setProperty('max-height','none','important');
var cs=topWin.getComputedStyle?topWin.getComputedStyle(p):null;
if(cs&&cs.height&&cs.height!=='auto'){var ph=p.getBoundingClientRect().height;if(ph>0&&ph<h-2)p.style.setProperty('height','auto','important');}
p=p.parentElement;st++;
}
}
function measureEldIframe(ifr){
var _pcNow=doc.body.classList.contains('eld-pc-mode');
try{if(ifr.contentWindow)ifr.contentWindow.postMessage({type:'eld_ui_mode',pc:_pcNow},'*');}catch(e){}
try{
var idoc=ifr.contentDocument;if(!idoc||!idoc.body)return;
idoc.body.classList.toggle('eld-pc-mode',_pcNow);
var w=idoc.querySelector('.wrap,.eld-bt-wrap')||idoc.getElementById('eld-bt-root');
if(!w)return;
var h=Math.ceil(Math.max(w.getBoundingClientRect().height,w.scrollHeight)+16);
applyIframeH(ifr,h);
if(!ifr.__eldRo&&typeof topWin.ResizeObserver==='function'){
ifr.__eldRo=new topWin.ResizeObserver(function(){measureEldIframe(ifr);});
ifr.__eldRo.observe(w);
}
}catch(e){}
}
function scanIframes(){
if(!isCurrentCard())return;
var chat=doc.getElementById('chat');if(!chat)return;
var ifrs=chat.querySelectorAll('.mes iframe');
for(var i=0;i<ifrs.length;i++){
var ifr=ifrs[i];
if(!ifr.__eldLoadHook){ifr.__eldLoadHook=true;ifr.addEventListener('load',(function(f){return function(){measureEldIframe(f);setTimeout(function(){measureEldIframe(f);},250);setTimeout(function(){measureEldIframe(f);},900);};})(ifr));}
measureEldIframe(ifr);
}
}
if(topWin.__eldIframeMsgFn){try{topWin.removeEventListener('message',topWin.__eldIframeMsgFn);}catch(e){}}
topWin.__eldIframeMsgFn=function(ev){
try{
var d=ev&&ev.data;if(!d)return;
if(d.type==='eld_ask_ui_mode'){try{if(ev.source)ev.source.postMessage({type:'eld_ui_mode',pc:doc.body.classList.contains('eld-pc-mode')},'*');}catch(e){}return;}
if(d.type==='eld_ask_ui_skin'){try{var _skAsk=doc.body.classList.contains('eld-skin-frost')?'frost':(doc.body.classList.contains('eld-skin-crimson')?'crimson':'gold');if(ev.source)ev.source.postMessage({type:'eld_ui_skin',skin:_skAsk},'*');}catch(e){}return;}
if(d.type==='eld_rescan'){[180,600,1400,2600].forEach(function(ms){topWin.setTimeout(function(){if(typeof topWin.__eldCoreScan==='function')topWin.__eldCoreScan();},ms);});return;}
if(d.type==='eld_auto_send'&&d.prompt){if(typeof topWin.__eldAutoSend==='function')topWin.__eldAutoSend(String(d.prompt),Number(d.delay)||700,{autoSend:d.autoSend!==false,nonce:d.nonce||'',waitMsg0:d.waitMsg0!==false});return;}
if(d.type!=='eld_iframe_h'||!d.h)return;
var chat=doc.getElementById('chat');if(!chat)return;
var ifrs=chat.querySelectorAll('.mes iframe');
for(var i=0;i<ifrs.length;i++){if(ifrs[i].contentWindow===ev.source){applyIframeH(ifrs[i],Number(d.h));break;}}
}catch(e){}
};
topWin.addEventListener('message',topWin.__eldIframeMsgFn);
function scanAll(){
if(!isCurrentCard()){if(topWin.__eldBgm&&topWin.__eldBgm.sync)topWin.__eldBgm.sync();if(topWin.__eldCraft&&topWin.__eldCraft.closeModal)topWin.__eldCraft.closeModal();return;}
if(topWin.__eldBgm&&topWin.__eldBgm.sync)topWin.__eldBgm.sync();
scanStatus();scanCraft();scanIframes();
}

topWin.__eldAutoSend=function(promptTxt,delayMs,opts){
if(!promptTxt)return;
opts=opts||{};
if(opts.nonce&&topWin.__eldLastAsNonce===opts.nonce)return;
if(opts.nonce)topWin.__eldLastAsNonce=opts.nonce;
if(topWin.__eldAsTimer){clearTimeout(topWin.__eldAsTimer);topWin.__eldAsTimer=null;}
var autoSend=(opts.autoSend!==false),waitMsg0=!!opts.waitMsg0;
function getChatInfo(){
try{
var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
var arr=(cx&&Array.isArray(cx.chat))?cx.chat:[];
var m0=(arr[0]&&typeof arr[0].mes==='string')?arr[0].mes:'';
return{len:arr.length,m0:m0,cx:cx};
}catch(e){return{len:0,m0:'',cx:null};}
}
var baseLen=getChatInfo().len,tries=0,sendAttempts=0,settledTicks=0;
function setTaVal(ta,val){
if(!ta)return;
try{
var desc=Object.getOwnPropertyDescriptor(topWin.HTMLTextAreaElement.prototype,'value');
if(desc&&desc.set)desc.set.call(ta,val);else ta.value=val;
}catch(e){ta.value=val;}
ta.dispatchEvent(new Event('input',{bubbles:true}));
ta.dispatchEvent(new Event('change',{bubbles:true}));
try{if(topWin.$)topWin.$(ta).val(val).trigger('input').trigger('change');}catch(e){}
}
function isSentNow(ta){
var ci=getChatInfo();
if(ci.len>baseLen)return true;
if(isStreaming())return true;
if(sendAttempts>0&&ta&&ta.value.trim()==='')return true;
return false;
}
function step(){
var ta=doc.getElementById('send_textarea'),sb=doc.getElementById('send_but');
if(isSentNow(ta)){topWin.__eldAsTimer=null;return;}
var ci=getChatInfo();
if(waitMsg0&&ci.m0&&ci.m0.indexOf('[降临铭刻]')!==-1&&tries<30){
tries++;topWin.__eldAsTimer=topWin.setTimeout(step,250);return;
}
if(waitMsg0&&settledTicks<1){
settledTicks++;
if(ta)setTaVal(ta,promptTxt);
topWin.__eldAsTimer=topWin.setTimeout(step,350);return;
}
if(ta&&ta.value!==promptTxt)setTaVal(ta,promptTxt);
if(!autoSend){topWin.__eldAsTimer=null;return;}
var sbReady=!!(sb&&!sb.disabled&&sb.offsetParent!==null&&!sb.classList.contains('displayNone'));
if(!isStreaming()&&ta&&ta.value===promptTxt&&sbReady){
sendAttempts++;
try{
if(sendAttempts===1){sb.click();}
else if(sendAttempts===2){if(topWin.$)topWin.$(sb).trigger('click');else sb.click();}
else if(sendAttempts===3&&topWin.TavernHelper&&typeof topWin.TavernHelper.triggerSlash==='function'){
setTaVal(ta,'');
topWin.TavernHelper.triggerSlash('/send '+promptTxt.replace(/\|/g,'｜')+' | /trigger');
}else{
sb.click();
if(topWin.$)topWin.$(sb).trigger('click');
}
}catch(e){}
if(sendAttempts<6){topWin.__eldAsTimer=topWin.setTimeout(step,650);return;}
topWin.__eldAsTimer=null;return;
}
if(++tries<45){topWin.__eldAsTimer=topWin.setTimeout(step,260);}
else{topWin.__eldAsTimer=null;}
}
topWin.__eldAsTimer=topWin.setTimeout(step,Math.max(250,delayMs||600));
};
topWin.__eldCoreScan=scanAll;topWin.__eldStatusScan=scanStatus;
var cr=doc.getElementById('chat');
if(cr){topWin.__eldCoreObs=new MutationObserver(function(){if(isStreaming())return;if(scanT)clearTimeout(scanT);scanT=setTimeout(function(){scanT=null;if(!isStreaming())scanAll();},260);});topWin.__eldCoreObs.observe(cr,{childList:true,subtree:false});}
if(topWin.__eldVisFn){try{doc.removeEventListener('visibilitychange',topWin.__eldVisFn);}catch(e){}}
topWin.__eldVisFn=function(){if(!doc.hidden&&!isStreaming()&&isCurrentCard()){scanStatus();scanIframes();}};
doc.addEventListener('visibilitychange',topWin.__eldVisFn);
try{var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(cx&&cx.eventSource&&typeof cx.eventSource.on==='function'&&!topWin.__eldCoreHooked){topWin.__eldCoreHooked=true;['chat_id_changed','CHARACTER_MESSAGE_RENDERED','MESSAGE_UPDATED','MESSAGE_SWIPED','message_swiped','GENERATION_ENDED'].forEach(function(ev){cx.eventSource.on(ev,function(){[120,480,1200].forEach(function(ms){setTimeout(function(){if(typeof topWin.__eldCoreScan==='function')topWin.__eldCoreScan();},ms);});});});}}catch(e){}
scanAll();[250,800,1800].forEach(function(ms){setTimeout(scanIframes,ms);});
topWin.__eldGuardTimer=setInterval(function(){if(doc.hidden||isStreaming()||!isCurrentCard())return;scanStatus();scanIframes();},12000);

/* === 云端热更：自动无损同步创作者注释与角色卡版本号（V6.7.1） === */
(function(){
  if(topWin.__eldCnSyncRunning)return;
  var tries=0,maxTries=16;
  function escReg(s){return String(s||'').replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
  function hasVerInNotes(notes,ver){
    if(!notes||!ver)return false;
    var re=new RegExp('(?:《红玫瑰与白荆棘》\\s*V|【\\s*V|\\bV)'+escReg(ver)+'(?![0-9.])','i');
    return re.test(notes);
  }
  function buildBlock(item,mf){
    var ver=String(item.version||'').trim();
    var ttl=item.title?(' '+String(item.title).trim()):'';
    var meta=[];
    if(item.date)meta.push(item.date);
    if(mf&&mf.runtime&&mf.runtime.worldbook_entries)meta.push('世界书 '+mf.runtime.worldbook_entries+'条');
    if(mf&&mf.runtime&&mf.runtime.battle_ver)meta.push('战斗 V'+mf.runtime.battle_ver);
    meta.push('云端热更');
    var head='【《红玫瑰与白荆棘》V'+ver+ttl+'（'+meta.join(' · ')+'）】';
    var lines=[head];
    var hl=Array.isArray(item.highlights)?item.highlights:[];
    for(var i=0;i<hl.length;i++){
      lines.push('• '+(i+1)+'. '+String(hl[i]||'').trim());
    }
    return lines.join('\n');
  }
  function showMiniTip(text){
    try{
      var old=doc.getElementById('eld-cn-sync-tip');if(old)old.remove();
      var d=doc.createElement('div');d.id='eld-cn-sync-tip';
      d.style.cssText='position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483644;padding:6px 12px;border-radius:6px;background:rgba(18,14,10,.94);border:1px solid #c9a24a;color:#f5ead0;font-size:11.5px;box-shadow:0 4px 16px rgba(0,0,0,.55);font-family:Georgia,serif;pointer-events:none;transition:opacity .4s;';
      d.textContent=text;
      doc.body.appendChild(d);
      setTimeout(function(){d.style.opacity='0';setTimeout(function(){if(d.parentNode)d.remove();},450);},4200);
    }catch(e){}
  }
  async function trySync(){
    if(!isCurrentCard())return;
    var st=topWin.__eldHotUpdateState;
    var mf=st&&st.manifest;
    if(!mf||!mf.version){
      if(++tries<maxTries)setTimeout(trySync,tries<=4?700:1500);
      return;
    }
    var targetVer=String(mf.version).trim();
    var ctx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
    var ch=ctx&&ctx.characters&&ctx.characters[ctx.characterId];
    if(!ch||!ch.avatar)return;
    var cacheKey='eld_hot_cn_ver::'+ch.avatar;
    try{
      var curNotes0=String((ch.data&&ch.data.creator_notes)||ch.creatorcomment||'');
      var curVer0=String((ch.data&&ch.data.character_version)||'');
      if(topWin.localStorage.getItem(cacheKey)===targetVer&&hasVerInNotes(curNotes0,targetVer)&&curVer0===targetVer)return;
    }catch(e){}
    topWin.__eldCnSyncRunning=true;
    try{
      var logs=Array.isArray(mf.changelog)?mf.changelog:[];
      function computeNext(curNotes){
        var pending=[];
        for(var i=0;i<logs.length&&pending.length<5;i++){
          var it=logs[i];if(!it||!it.version)continue;
          if(hasVerInNotes(curNotes,String(it.version).trim()))break;
          pending.push(buildBlock(it,mf));
        }
        if(!pending.length&&!hasVerInNotes(curNotes,targetVer)){
          pending.push(buildBlock({version:targetVer,date:mf.updated_at||'',title:'云端热更新',highlights:['已自动同步至最新云端版本 V'+targetVer+'。']},mf));
        }
        if(!pending.length)return null;
        return pending.join('\n\n')+'\n\n'+curNotes;
      }
      var initNotes=String((ch.data&&ch.data.creator_notes)||ch.creatorcomment||'');
      var nextNotesPreview=computeNext(initNotes);
      var needNotes=!!nextNotesPreview;
      var needVer=String((ch.data&&ch.data.character_version)||'')!==targetVer;
      if(!needNotes&&!needVer){
        try{topWin.localStorage.setItem(cacheKey,targetVer);}catch(e){}
        return;
      }
      var saved=false;
      var th=topWin.TavernHelper||window.TavernHelper;
      if(th&&typeof th.updateCharacterWith==='function'){
        try{
          await th.updateCharacterWith('current',function(c){
            if(!c)return c;
            var hasData=!!(c.data&&typeof c.data==='object');
            var cn=String(hasData?(c.data.creator_notes||c.creatorcomment||''):(c.creator_notes||''));
            var nxt=computeNext(cn);
            if(hasData){
              if(nxt){c.data.creator_notes=nxt;if('creatorcomment' in c)c.creatorcomment=nxt;}
              c.data.character_version=targetVer;
            }else{
              if(nxt)c.creator_notes=nxt;
              if('version' in c)c.version=targetVer;
            }
            return c;
          });
          var chNow=ctx.characters&&ctx.characters[ctx.characterId];
          var checkCn=String((chNow&&chNow.data&&chNow.data.creator_notes)||(chNow&&chNow.creatorcomment)||'');
          var checkVer=String((chNow&&chNow.data&&chNow.data.character_version)||'');
          if((!needNotes||hasVerInNotes(checkCn,targetVer))&&checkVer===targetVer)saved=true;
        }catch(e){console.warn('[EldranCnSync TH]',e);}
      }
      if(!saved&&typeof ctx.getRequestHeaders==='function'){
        try{
          var finalNotes=nextNotesPreview||initNotes;
          var res=await topWin.fetch('/api/characters/merge-attributes',{
            method:'POST',
            headers:ctx.getRequestHeaders(),
            body:JSON.stringify({
              avatar:ch.avatar,
              creatorcomment:finalNotes,
              data:{creator_notes:finalNotes,character_version:targetVer}
            })
          });
          if(res&&res.ok){
            ch.creatorcomment=finalNotes;
            if(ch.data){ch.data.creator_notes=finalNotes;ch.data.character_version=targetVer;}
            saved=true;
          }
        }catch(e){console.warn('[EldranCnSync ST]',e);}
      }
      if(saved){
        try{
          var finalTxt=String((ch.data&&ch.data.creator_notes)||ch.creatorcomment||'');
          var ta=doc.getElementById('creator_notes_textarea');
          if(ta&&doc.activeElement!==ta&&ta.value!==finalTxt)ta.value=finalTxt;
          var va=doc.getElementById('character_version_textarea');
          if(va&&doc.activeElement!==va&&va.value!==targetVer)va.value=targetVer;
          topWin.localStorage.setItem(cacheKey,targetVer);
        }catch(e){}
        if(needNotes)showMiniTip('📝 角色卡创作者注释与版本号已自动同步至 V'+targetVer);
      }
    }finally{
      topWin.__eldCnSyncRunning=false;
    }
  }
  topWin.__eldSyncCreatorNotes=trySync;
  setTimeout(trySync,900);
})();

})();