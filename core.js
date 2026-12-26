(function(){
var topWin=window;try{while(topWin.parent&&topWin.parent!==topWin){if(topWin.parent.document)topWin=topWin.parent;else break;}}catch(e){}
var doc=topWin.document;if(!doc||!doc.body)return;
/* === V6.7.2 WebAudio 零外链轻音效引擎 === */
topWin.__eldSfx=(function(){
var ac=null;
function ctx(){
  if(ac)return ac;
  var C=topWin.AudioContext||topWin.webkitAudioContext;
  if(!C)return null;
  try{ac=new C();}catch(e){return null;}
  return ac;
}
function isOn(){try{return topWin.localStorage.getItem('eld_sfx_on')!=='0';}catch(e){return true;}}
function tone(c,freq,start,dur,type,vol,endFreq){
  var o=c.createOscillator(),g=c.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(freq,start);
  if(endFreq)o.frequency.exponentialRampToValueAtTime(Math.max(40,endFreq),start+dur);
  g.gain.setValueAtTime(0.0001,start);
  g.gain.linearRampToValueAtTime(vol||0.06,start+0.012);
  g.gain.exponentialRampToValueAtTime(0.0001,start+dur);
  o.connect(g);g.connect(c.destination);
  o.start(start);o.stop(start+dur+0.02);
}
return {
  isOn:isOn,
  play:function(kind,force){
    if(!force&&!isOn())return;
    var c=ctx();if(!c)return;
    try{if(c.state==='suspended')c.resume();}catch(e){}
    var t=c.currentTime+0.005;
    if(kind==='click'){tone(c,540,t,0.045,'triangle',0.035,660);}
    else if(kind==='coin'){tone(c,988,t,0.08,'sine',0.055);tone(c,1319,t+0.065,0.14,'sine',0.05);}
    else if(kind==='craft'){tone(c,523,t,0.09,'triangle',0.055);tone(c,659,t+0.075,0.10,'triangle',0.055);tone(c,784,t+0.15,0.18,'sine',0.05);}
    else if(kind==='epic'){tone(c,523,t,0.10,'triangle',0.06);tone(c,659,t+0.08,0.10,'triangle',0.06);tone(c,784,t+0.16,0.12,'triangle',0.06);tone(c,1047,t+0.25,0.32,'sine',0.065);}
    else if(kind==='fish'){tone(c,420,t,0.07,'sine',0.05,780);tone(c,880,t+0.075,0.11,'sine',0.045,620);}
    else if(kind==='crit'){tone(c,240,t,0.08,'sawtooth',0.05,110);tone(c,880,t+0.03,0.14,'triangle',0.055,440);}
    else if(kind==='alert'){tone(c,320,t,0.11,'sawtooth',0.045,210);tone(c,210,t+0.11,0.16,'sawtooth',0.04,160);}
  }
};
})();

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
else if(k==='声望'){var rhM=v.match(/人族\s*([+-]?\d+)/),rdM=v.match(/龙族\s*([+-]?\d+)/),rmM=v.match(/魔族\s*([+-]?\d+)/),rcM=v.match(/商界\s*([+-]?\d+)/),riM=v.match(/炼狱\s*([+-]?\d+)/);r.声望={人族:rhM?parseInt(rhM[1],10):(r.声望&&r.声望.人族||0),龙族:rdM?parseInt(rdM[1],10):(r.声望&&r.声望.龙族||0),魔族:rmM?parseInt(rmM[1],10):(r.声望&&r.声望.魔族||0),商界:rcM?parseInt(rcM[1],10):(r.声望&&r.声望.商界||0),炼狱:riM?parseInt(riM[1],10):(r.声望&&r.声望.炼狱||0)};}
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 69 && doc.getElementById('eld-float-bgm')) {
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
var _eldBtBgmActive = false, _eldFadeTm = null;
function switchTrackSmooth(newTi) {
if (newTi < 0 || newTi >= T.length || newTi === ti) return;
ti = newTi;
var was = isPlaying || wantPlay;
if (!was) { setStatus('▶ ' + T[ti].n); return; }
if (_eldFadeTm) { clearInterval(_eldFadeTm); _eldFadeTm = null; }
var step = 0, startVol = au.volume || 0.65;
_eldFadeTm = setInterval(function () {
  step++;
  if (step < 5) { try { au.volume = Math.max(0.05, startVol * (1 - step * 0.2)); } catch (e) {} }
  else {
    clearInterval(_eldFadeTm); _eldFadeTm = null;
    isPlaying = false; au.pause(); au.removeAttribute('src');
    try { au.volume = startVol; } catch (e) {}
    wantPlay = true; tryNode(0);
  }
}, 55);
}
function pickSceneTrackIdx(btActive) {
if (btActive) return 0;
try {
  var st = getLatestStat(), loc = String((st && st.所在地) || ''), tm = String((st && st.时间) || '');
  if (/龙|极北|雪山|凛冬|冻原|冰脊|霜铁|赤沙|荒漠|地牢|矿窟|裂隙|深渊|废墟/.test(loc)) return 1;
  if (/永夜|魔境|魔宫|夜宴|绯月|血堡|苍月|黑市|酒馆|酒肆|酒廊|地渊|黑暗森林|墓|牢/.test(loc) || /深夜|午夜|子夜|2[0-3]:|0[0-5]:/.test(tm)) return 2;
  return 3;
} catch (e) { return 3; }
}
function syncSceneBgm(btOverride) {
if (typeof btOverride === 'boolean') _eldBtBgmActive = btOverride;
var autoOn = false;
try { autoOn = topWin.localStorage.getItem('eld_auto_bgm') === '1'; } catch (e) {}
if (!autoOn || (!isPlaying && !wantPlay)) return;
var targetIdx = pickSceneTrackIdx(_eldBtBgmActive);
if (targetIdx !== ti) switchTrackSmooth(targetIdx);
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
ver: 75, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy,
getState: function () { return { text: statusText, isPlaying: isPlaying, ti: ti }; },
subscribe: function (fn) { if (typeof fn === 'function') { listeners.push(fn); fn({ text: statusText, isPlaying: isPlaying, ti: ti }); } },
sync: updateVisibility, syncScene: syncSceneBgm
};
updateVisibility();
}
var scanStatus = (function(){
(function injectStatusCss() {
var SID = 'eld-sp-global-style';
var old = doc.getElementById(SID);
if (old && old.getAttribute('data-v') === '7210') return;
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
['.eld-sp-payday', 'display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:5px;background:linear-gradient(90deg,rgba(56,40,12,.95),rgba(34,24,10,.96));border:1px solid #e6be5a;border-radius:3px;padding:5px 8px;margin-bottom:6px;font-size:10px;color:#ffe9a8;line-height:1.45;box-shadow:0 0 10px rgba(230,190,90,.24);'],
['.eld-sp-payday.is-soon', 'background:#18130a;border:1px dashed #7a6230;color:#d6c08a;box-shadow:none;padding:3px 7px;font-size:9.5px;'],
['.eld-payday-acts', 'display:flex;flex-wrap:wrap;gap:4px;align-items:center;'],
['.eld-payday-btn', 'cursor:pointer;padding:1px 6px;border-radius:8px;font-family:inherit;font-size:9.5px;border:1px solid #e6be5a;background:#2b200c;color:#fff0bf;line-height:1.4;white-space:nowrap;'],
['.eld-payday-btn.pri', 'background:linear-gradient(90deg,#6e4c14,#9e7020);color:#fff9df;font-weight:bold;'],
['.eld-payday-btn.dim', 'border-color:#59492c;background:#17130c;color:#a89670;'],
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
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-hd', 'display:flex;flex-wrap:wrap;align-items:center;gap:3px 6px;margin-bottom:3px;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-nm', 'font-size:11.5px;font-weight:bold;color:var(--vn-ac,#ffe082);letter-spacing:.8px;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-tag', 'font-size:8.5px;padding:0 4px;border-radius:2px;border:1px solid var(--vn-bd,#6b5836);color:var(--vn-fg,#d6c69c);opacity:.88;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-txt', 'font-size:1.07em;line-height:1.72;color:#f7ecd2;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-pre', 'display:none !important;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-tone', 'font-size:10px;opacity:.82;color:#d6c69c;font-style:italic;line-height:1.35;word-break:break-word;'],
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
['.eld-ac-lair', '--asbg:#1d1026;--asbd:#9348b8;--afg:#ebd6ff;--asub:#b894d6;--abbg:#110a17;--abbd:#502669;--abl:#a855f7;--adiv:#2c183b;--ak:#a47ec4;--arfg:#ffe082;--arbg:#241914;--atbg:#1b1024;--atbd:#45215c;--abf:linear-gradient(90deg,#6c2bd9,#c084fc);--abn:#e0c2ff;--av:#ebd6ff;--axbg:#0d0812;--axbd:#301942;'],
['.eld-ac-retail', '--asbg:#1f190e;--asbd:#c49236;--afg:#ffebb8;--asub:#d4b36a;--abbg:#141008;--abbd:#694e1c;--abl:#e6b44c;--adiv:#332712;--ak:#ba9b5c;--arfg:#9be0a8;--arbg:#142419;--atbg:#1f180c;--atbd:#523e18;--abf:linear-gradient(90deg,#b88224,#f2cb66);--abn:#ffe699;--av:#ffebb8;--axbg:#100d07;--axbd:#382b12;'],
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
['body.eld-pc-mode #eld-det-modal .dm-bd', 'font-size:13px;line-height:1.65;'],
['.eld-audit-btn', 'order:2;cursor:pointer;padding:2px 7px;border-radius:10px;border:1px solid #f0b94b;background:rgba(68,46,12,.92);color:#ffe48f;font-family:inherit;font-size:9.5px;font-weight:bold;white-space:nowrap;animation:eldHpPulse 2.2s infinite;'],
['.eld-onboard-bar', 'width:100%;max-width:390px;margin:6px auto 4px;padding:7px 10px;background:linear-gradient(90deg,rgba(26,21,12,.96),rgba(42,33,18,.96));border:1px solid #c9a24a;border-radius:6px;font-family:Georgia,"Songti SC",serif;color:#ecdcb8;font-size:10.5px;line-height:1.5;box-shadow:0 3px 10px rgba(0,0,0,.45);'],
['.eld-onboard-top', 'display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-weight:bold;color:#ffe494;font-size:11px;'],
['.eld-onboard-btns', 'display:flex;flex-wrap:wrap;gap:4px;margin-top:5px;'],
['.eld-onboard-btn', 'cursor:pointer;padding:2px 8px;border-radius:4px;border:1px solid #8a7243;background:#1b150c;color:#f5e4b8;font-family:inherit;font-size:10px;'],
['.eld-arr-wx', 'position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden;'],
['.eld-arr-wx.wx-snow', 'background-image:radial-gradient(2px 2px at 20px 30px,rgba(255,255,255,.8),transparent),radial-gradient(2px 2px at 90px 70px,rgba(220,240,255,.75),transparent),radial-gradient(1.5px 1.5px at 160px 20px,rgba(255,255,255,.7),transparent);background-size:200px 120px;animation:eldWxSnow 7s linear infinite;opacity:.65;'],
['.eld-arr-wx.wx-rain', 'background-image:repeating-linear-gradient(108deg,transparent 0,transparent 14px,rgba(180,220,255,.26) 14px,rgba(180,220,255,.26) 15px);background-size:90px 90px;animation:eldWxRain 1.1s linear infinite;opacity:.6;'],
['.eld-arr-wx.wx-aurora', 'background:linear-gradient(125deg,rgba(80,230,190,.14),rgba(130,120,255,.16),rgba(230,110,200,.10));background-size:200% 200%;animation:eldWxAurora 8s ease-in-out infinite;'],
['.eld-arr-wx.wx-sand', 'background:linear-gradient(95deg,rgba(232,175,90,.18),transparent 45%,rgba(218,148,70,.2));background-size:220% 100%;animation:eldWxSand 5s linear infinite;'],
['.eld-sc-cardbtn', 'display:inline-block;margin-left:4px;cursor:pointer;padding:0 4px;border-radius:3px;border:1px solid rgba(201,162,74,.5);background:rgba(30,24,15,.85);color:#f3d88e;font-size:9px;vertical-align:middle;']

];
function dualSel(s) {
return s.split(',').map(function (p) {
var c = p.trim(), alt = c.replace(/\.eld-(?!(?:pc-mode|skin-frost|skin-crimson|prose-on|vn-off|sp-folded|sp-mini|b-locked|hp-low|sp-qbar|sp-qbtn|sp-ctxbar|sp-ctxbtn|dlg|sys-line|dm-t-|tod-|vn-|live-tag|diff-|arr-|is-injured|is-fav-high|emo-|audit-|onboard-|wx-|sc-cardbtn)\b)/g, '.custom-eld-');
return alt === c ? c : (c + ',' + alt);
}).join(',');
}
var cssEl = doc.createElement('style');
cssEl.id = SID; cssEl.setAttribute('data-v', '7210');
cssEl.textContent = rawRules.map(function (r) { return dualSel(r[0]) + '{' + r[1] + '}'; }).join('') + '@keyframes eldHpPulse{0%,100%{opacity:1}50%{opacity:.55}}@keyframes eldWxSnow{0%{background-position:0 0}100%{background-position:40px 240px}}@keyframes eldWxRain{0%{background-position:0 0}100%{background-position:-36px 90px}}@keyframes eldWxAurora{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}@keyframes eldWxSand{0%{background-position:0% 0}100%{background-position:200% 0}}';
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
{ m: 2, d: 14, span: 7, n: '维涅齐亚·千面狂欢周（星蚀假面节·百人舞会与假面盲拍）', pre: '镜海大运河正悬挂星纹琉璃灯筹备千面狂欢周', act: '切莱丝特与比安卡主持大运河花船巡游与总督府假面舞会' },
{ m: 5, d: 18, span: 1, n: '维涅齐亚·海婚大典（潮汐沉城一年一度全层大退潮）', pre: '白镜总督府百桨鎏金礼船正待发海婚大典', act: '切莱丝特投下潮汐誓约星戒，潮汐沉城深层古库完全退潮12h' },
{ m: 5, d: 22, span: 3, n: '赤沙荒漠·星井月泉沐盐节（泡泉回50%+3日免暑·共浴好感+8）', pre: '阿米拉与迦娜正于星月古井与琥珀盐泉挂起星琉璃灯', act: '阿米拉主持星井占缘夜市，迦娜开放百灯盐泉草药共浴夜' },
{ m: 7, d: 20, span: 3, n: '东海诸港·噬星大潮（垂钓奇物翻倍·港口关税暴涨）', pre: '汐琳正于月钩岬潮洞整理拾遗奇物', act: '汐琳披荧光珍珠潮汐祭袍现身月钩岬/碎星退潮古礁' },
{ m: 8, d: 18, span: 3, n: '赤沙荒漠·赤沙流火节 & 烈阳驼舟大会（沙海特产+35%·商行+20%）', pre: '绯砂绿洲千帆沙港与红岩狮垒正筹备赤沙流火节沙舟竞速', act: '绯夜放飞千盏赤金天灯，塔玛拉/沙琳坐镇烈阳锻火比武夜' },
{ m: 9, d: 15, span: 1, n: '维涅齐亚·星藻漂灯夜（无月安魂夜·万盏水灯与发光水母）', pre: '维涅齐亚运河正筹备星藻漂灯夜琉璃莲花灯', act: '全城熄灯浮起亿万蓝光星藻与水母，最浪漫约会与暗市密谈夜' },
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
if (wk === '日') parts.push('🧺 今日钟声里旧货市集 · 明日周一结周收益与官俸');
else if (wk === '一') parts.push('💰 今日周一结算日 · 别忘领取资产/门店周收益与官职周俸');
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
map.rep_rumor=['🍺 五维声望风评与酒馆流言系统',[
'<div class="dm-row"><strong>📊 当前五维声望</strong><div>'+esc(ctx||'未知')+'</div></div>',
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
var _ELD_NPC_FAC={"赫卡蒂娅":"i","贝洛娜":"i","维尔加":"i","赛芙琳":"i","绯黛":"i","冥织":"i","烬灯":"i","莫莉亚":"i","灰笠":"i","刻尔维娅":"i","鸦瞳":"i","芙萝伦丝":"s","玛蒂尔达":"s","斯卡蕾特":"s","佩拉":"s","科琳娜":"s","奈丽雅":"s","阿米拉":"n","塔玛拉":"n","迦娜":"n","娜迪亚":"n","雅斯敏":"n","妮菲塔丽":"n","切莱丝特":"v","比安卡":"v","索蕾娅":"v","佩特拉":"v","缪琳":"v","洛蕾塔":"v","瓦妮莎":"v","珂赛特":"v","娜塔莎":"v","洛伦佐":"v","尼希尔":"m","蜜铃":"n","铃薇":"n","雪糯":"n","米霜":"n","青芽":"e","铃露":"e","空条馄饨":"d","莎拉":"m","娜娜":"d","小红":"d","艾拉丝":"d","艾莉希亚":"h","薇薇安":"h","蕾娜":"n","塞拉菲娜":"n","阿斯塔莉亚":"d","米娅":"d","卡琳娜":"d","莫甘娜":"m","贝阿朵莉丝":"m","莉莉姆":"m","赛西莉亚":"h","莫里斯":"h","莉莉安":"h","玛莎":"h","加雷斯":"h","菲奥娜":"h","露露":"h","卡蜜拉":"m","芙蕾雅":"m","丝缇娜":"m","巴尔萨泽":"m","希尔薇娅":"e","艾琳娜":"e","芙洛拉":"e","塞拉斯":"e","维多利亚":"d","巴克":"d","托比":"d","索林":"n","灰鼠":"n","克劳德":"n","露娜":"n","莉亚娜":"n","蕾欧娜":"n","巴顿":"n","奥菲莉亚":"h","伊莎贝拉":"h","莱拉":"h","可可":"n","芙兰卡":"n","艾薇琳":"h","奥萝拉":"e","诺薇娅":"n","夏洛特":"s","克洛伊":"h","塞壬娜":"s","帕芙":"s","萨菲拉":"m","希尔菲":"n","露蜜儿":"m","布蕾尔":"n","克蕾雅":"h","洛琳":"h","赛琳":"h","索菲亚":"h","诺拉":"h","绯莉娅":"d","莉薇娅":"d","雷娜塔":"d","塞薇拉":"m","瓦伦蒂娜":"m","梅菲丝":"m","芬里尔娅":"m","艾尔菲娜":"e","洛蕾莱":"s","掌柜白露":"n","绯夜":"n","希娅":"s","莉兹":"m","艾丝特尔":"d","爱茵莱斯特":"d","卡珊德拉":"h","格温多琳":"h","艾莉诺":"h","洛兰":"h","科莱特":"h","奥古斯都":"h","罗莎琳德":"n","温蒂":"n","蕾雯":"n","扎哈拉":"n","阿斯特丽德":"s","玛格达":"n","赫莲娜":"h","希尔达":"h","贝琳达":"h","玛琳娜":"s","阿黛尔":"h","瓦尔基娅":"m","西格莉德":"m","涅菲莉娅":"m","阿莱莎":"m","索兰雅":"d","瓦莱丽亚":"d","布伦希尔德":"d","赛蕾娜":"n","黛安娜":"h","塞西尔":"s","萝丝":"s","维拉":"n","瓦伦":"h","蕾蒂西亚":"m","芙蕾丝":"d","奥德里奇":"h","朱迪思":"h","克劳迪娅":"h","维奥莱特":"h","米拉贝尔":"h","米拉蕾娅":"s","维斯珀·暗潮":"m","巴博萨":"s","卡特琳娜":"s","潜渊老杰克":"s","卢克蕾齐娅":"m","老木匠汉克":"n","妮可拉":"m","希露":"h","菲尔":"e","露西娅":"h","奥蕾莉丝":"d","伊芙琳":"m","希尔芙":"e","塞莱斯蒂娅":"s","阿斯特拉":"n","米蕾娅":"h","贝拉":"h","修女艾玛":"h","梅琳":"n","琴音":"n","莉莉丝":"m","瑟琳娜":"m","维克托":"m","薇尔":"m","克拉拉":"h","老约翰":"s","霜翼":"d","莫瑞丝":"n","夜璃":"n","蕾拉妮":"n","蒂芙尼":"m","黛西":"m","布伦达":"n","雪绒":"n","风铃":"n","米露":"c","翠蔓":"n","赤璃":"m","希波吕忒":"n","米莉亚":"n","阿塔兰忒":"n","伊丽丝":"n","维蕾娜":"d","露米娜":"d","缇娅":"d","莓糖":"d","巴尔克":"d","绯晶":"d","珀光":"d","赤岩":"d","翠鳞":"m","汐雅":"m","糯糯":"m","玛格丽特":"h","克莱尔":"h","安洁":"h","佩妮":"h","叽咕":"n","洛蒂":"n","菲莉丝":"h","珊妮":"s","芷兰":"n","枫影":"n","露芽":"n","银枝":"n","粟米":"h","烈影":"h","白果":"h","小铛":"m","幽璃":"m","织月":"m","莹泡":"m","绯蕊":"n","晴羽":"n","沙琳":"n","星璃":"c","幽纱":"m","炽绒":"n","凛晶":"n","碎岩":"m","瑶瑶":"n","塞勒涅":"c","星岚":"c","璃月":"c","星遥":"c","绵朵":"c","绒雪":"c","诺克蒂娅":"d","菲雪":"d","伊瑟琳":"d","灵罗娃娃":"h","格温":"h","米莉":"h","雪莉":"d","烬翼":"d","卡洛琳":"s","玛拉基":"m","德拉科":"m","莫德":"m","艾玛":"h","白露":"n","汉克":"n","老杰克":"s","维斯珀":"m","泡芙":"s","小泡芙":"s","格雷":"n","艾斯特尔":"d","塞西莉亚":"h","赛勒涅":"c","赛壬娜":"s","赛拉菲娜":"n","赛拉斯":"e","赛西尔":"s","赛薇拉":"m","塞琳":"h","塞蕾娜":"n","希尔薇":"e","艾尔菲":"e","银枝婆婆":"n","阿瑶":"n","贝阿特丽丝":"m","维蕾娜·圣罗兰":"d","艾莉希亚·圣瓦伦丁":"h","奥蕾莉丝·蒂娜":"d","贝拉·冯·海因茨":"h","洛兰伯爵":"h","玛莎大婶":"h","大副老约翰":"s","珊瑚姬":"s","诺艾尔":"h","露丝卡":"d","薇奥拉":"e","汐琳":"s","瑟兰":"m","瑟莉丝":"d","法芙娜":"d","莫妮卡":"n","温妮":"h","格蕾塔":"s","艾米雅":"h","丝黛拉":"m","布兰琪":"h","奥莉薇亚":"e","伊索尔德":"h","凯瑟琳":"h","尤菲":"m","希尔瓦娜":"e","卡西娅":"m","海伦娜":"s","星汐":"c","阿丽亚":"c","维罗妮卡":"m","米洛拉":"s","艾尔莎":"n","伊莲娜":"n","绯雪圣礼使":"h","圣诞老人":"h","女圣诞老人":"h","莉薇":"e","塞拉菲尔":"c","奥蕾拉":"c","玛尔戈斯":"m","伊芙蕾":"m","克洛维斯":"m","维斯塔":"m","墨尔维斯":"m","卡拉":"m","阿撒托莉":"m","玛尔菲":"m","梅根":"h","花婆梅根":"h","麦饼摊阿婆":"h","鲍勃":"n","车夫鲍勃":"n","老车夫":"n","艾达":"h","卖花婆":"h","鹿裔卖花婆":"h","皮特":"h","鞋匠皮特":"h","老修鞋匠":"h","达伦":"h","码头工达伦":"h","里昂":"n","吟游诗人里昂":"n","阿杏":"s","渔娘阿杏":"s","老吉姆":"s","吉姆":"s","奥莉":"e","露西尔":"h","克里斯汀":"m"};topWin.__eldNpcFac=_ELD_NPC_FAC;
var _ELD_FAC_THEME={
h:{ic:'⚜️',lbl:'帝国/圣殿',ac:'#e6c065',bd:'#8a7243',fg:'#f5deb0',bg1:'#19130a',bg2:'#382a14'},
d:{ic:'🐉',lbl:'极北龙域',ac:'#ff9f5a',bd:'#a85420',fg:'#ffe0b2',bg1:'#1a0d06',bg2:'#42200c'},
m:{ic:'🩸',lbl:'永夜暗影',ac:'#eb6585',bd:'#8c2842',fg:'#ffd4e0',bg1:'#1a0910',bg2:'#3d1221'},
e:{ic:'🌿',lbl:'翡翠林海',ac:'#7ce0a0',bd:'#3c7d54',fg:'#d4fae2',bg1:'#091710',bg2:'#163825'},
s:{ic:'🌊',lbl:'碎星沧海',ac:'#6ec6ff',bd:'#3a7aa8',fg:'#d6efff',bg1:'#08141f',bg2:'#14314a'},
c:{ic:'✨',lbl:'星辉/天穹',ac:'#d2a8ff',bd:'#7652a8',fg:'#efe0ff',bg1:'#130d21',bg2:'#2d1d4a'},
v:{ic:'🪞',lbl:'镜海白城',ac:'#4dd0e1',bd:'#268091',fg:'#d6fbff',bg1:'#091820',bg2:'#123444'},
i:{ic:'🔥',lbl:'炽渊炼狱',ac:'#e53935',bd:'#8c1d24',fg:'#ffd4ce',bg1:'#16080a',bg2:'#341014'},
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
var _ELD_P4_COMMIT='e2a7a7f3ebb9b0be7bb8ff5bab207381621c76a1';
var _ELD_PORTRAIT4_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["露西尔","克里斯汀","空条馄饨","莎拉","娜娜","尼希尔","蜜铃","铃薇","雪糯","米霜","青芽","铃露","芙萝伦丝","玛蒂尔达","斯卡蕾特","佩拉","科琳娜","奈丽雅","阿米拉","塔玛拉","迦娜","娜迪亚","雅斯敏","妮菲塔丽","切莱丝特","比安卡","索蕾娅","佩特拉","缪琳","洛蕾塔","瓦妮莎","珂赛特","娜塔莎","洛伦佐"]);
var _ELD_PORTRAIT4_BASES=_ELD_P4_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_P4_COMMIT+'/portraits/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_P4_COMMIT+'/portraits/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_P4_COMMIT+'/portraits/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/'+_ELD_P4_COMMIT+'/portraits/']:[];
var _ELD_PORTRAIT4_N5_BASES=_ELD_P4_COMMIT?_ELD_PORTRAIT4_BASES.map(function(u){return u.replace('/portraits/','/portraits_nai5/');}):[];
var _ELD_PORTRAIT4_N5B_BASES=_ELD_P4_COMMIT?_ELD_PORTRAIT4_BASES.map(function(u){return u.replace('/portraits/','/portraits_nai5_b/');}):[];
var _ELD_P710_COMMIT='';
var _ELD_PORTRAIT_V710_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["芙萝伦丝","玛蒂尔达","斯卡蕾特","佩拉","科琳娜","奈丽雅","阿米拉","塔玛拉","迦娜","娜迪亚","雅斯敏","妮菲塔丽","切莱丝特","比安卡","索蕾娅","佩特拉","缪琳","洛蕾塔","瓦妮莎","珂赛特","娜塔莎","洛伦佐"]);
var _ELD_P710_DBL_A=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})([]);
var _ELD_P710_DBL_B=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})([]);
var _ELD_P710_BASES=_ELD_P710_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_P710_COMMIT+'/portraits/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_P710_COMMIT+'/portraits/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_P710_COMMIT+'/portraits/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/'+_ELD_P710_COMMIT+'/portraits/']:[];
var _ELD_P710_N5_BASES=_ELD_P710_COMMIT?_ELD_P710_BASES.map(function(u){return u.replace('/portraits/','/portraits_nai5/');}):[];
var _ELD_P710_N5B_BASES=_ELD_P710_COMMIT?_ELD_P710_BASES.map(function(u){return u.replace('/portraits/','/portraits_nai5_b/');}):[];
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
if(/^门店|业态[：:]|店长[：:]|货源[：:]|定价[：:]/.test(inner))return null;
var kind=/泊位[：:]|港誉[：:]|港建[：:]|港规[：:]/.test(inner)?'prt':(/船体[：:]|船员[：:]|周航运利[：:]|船规[：:]/.test(inner)?'sea':(/魔威[：:]|魔仆[：:]|巢规[：:]|魔窟[：:]|魔巢/.test(inner)?'lair':(/龙威[：:]|巢律[：:]|宝窟[：:]/.test(inner)?'drg':(/采血领民[：:]|供血仆[：:]|血律[：:]/.test(inner)?'bld':(/雇员[：:]|商誉[：:]|商规[：:]/.test(inner)?'shp':(/自治法[：:]|自由自治领|化外领|自由王城/.test(inner)?'free':(/(?:^|[|｜])领民[：:]/.test(inner)?'est':'')))))));
if(!kind)return null;
var isHoly=(kind==='est'||kind==='drg')&&/圣赐|圣辉|圣焰|教廷|圣阶|双界龙庭/.test(s);
var cStr=ps[1]||'',aLv=1;
if(kind==='est'&&(isHoly||/圣阶|圣赐|圣辉|大公圣领/.test(cStr)))aLv=5;
else if(kind==='free'&&/自由王城|王城/.test(cStr))aLv=5;
else if(kind==='drg'&&/圣阶|双界龙庭/.test(cStr))aLv=5;
else{var lm0=cStr.match(/Lv\.?\s*(\d+)/i);if(lm0)aLv=Math.max(1,Math.min(5,parseInt(lm0[1],10)));else if(/四阶|伯爵重镇|狮心纹章城堡|伯爵大庄园|太古穹顶|传奇|旗舰|亲王|公国|沧海自由枢纽|自由枢纽|深渊魔城/.test(cStr))aLv=4;else if(/三阶|子爵|赤曜王巢|金秤特许|巡洋|自由领主城|伯爵古堡|铁甲深水港|深水港|魔物王穴/.test(cStr))aLv=3;else if(/二阶|男爵石堡|男爵堡|秘窟龙堡|区域商行|双桅|拓荒堡垒|双塔|商贸良港|暗影巢堡/.test(cStr))aLv=2;}
var tRevM={est:[1,1,1.12,1.25,1.40,1.55],free:[1,1,1.15,1.30,1.45,1.55],drg:[1,1,1.18,1.35,1.55,1.75],lair:[1,1,1.18,1.38,1.60,1.60],shp:[1,1,1.18,1.38,1.65,1.65],sea:[1,1,1.25,1.55,2.00,2.00],bld:[1,1,1.18,1.35,1.55,1.55],prt:[1,1,1.25,1.55,2.00,2.00]}[kind][aLv]||1;
var isImpPort=(kind==='prt')&&/帝国特许|帝国港|圣火港|潮风港|银锚湾|蔚蓝港|银帆/.test(s)&&!/荒湾|法外|自由荒湾|碎星|赤礁|沉雾|断锚/.test(s);
var pop=(kind==='prt'?([30,30,65,130,240][aLv]||30):(kind==='sea'?12:(kind==='est'||kind==='free'?45:(kind==='bld'?36:(kind==='lair'?24:12))))),morale=(kind==='prt'?65:72),prosp=(kind==='prt'?65:48),tariff=10,cannons=(kind==='sea'?2:0),guardN=(kind==='prt'?10:(kind==='shp'?6:12)),guardLv=5;
var blds={},bldLvs={},laws=[],rawRev='';
var bDefs={
est:[['farm','良田麦海',250,20,/麦田|良田|农田/],['horse','战马牧场',350,50,/战马|牧马|养马/],['pasture','畜牧牧场',300,30,/牧场|畜牧|长毛羊|羊群|奶牛/],['vine','月光葡萄园',600,80,/葡萄|酒坊/],['herb','药草温室',500,70,/药草|药田|温室/],['forge','锻造熔炉',300,60,/熔炉|铁匠/],['quarry','伐木采石场',280,40,/伐木|采石/],['market','领地集市',450,80,/集市|商栈/],['barrack','骑士兵营',0,100,/兵营/],['dtower','驯龙高塔',0,150,/驯龙高塔/]],
bld:[['cellar','恒温地下血窖',550,70,/血窖/],['bmanor','采血庄园',360,35,/采血庄园/],['ward','暗影警戒结界塔',150,60,/结界/],['bats','黑曜蝠巢',100,75,/蝠巢/],['shade','遮阳秘银回廊',120,45,/遮阳|回廊/],['canal','沉钟暗渠私港',680,90,/暗渠/],['bstudy','血法秘仪书斋',280,65,/书斋|血法/],['ball','绯月假面宴会厅',420,85,/宴会/]],
shp:[['branch','跨城分号',480,70,/分号|铺面/],['wagon','魔导货车队',420,60,/货车|马车|商队/],['escort','常备护镖营',0,80,/护镖/],['black','黑市暗线',580,85,/黑市|暗线/],['vault','寄售珍宝阁',500,75,/珍宝阁|寄售/],['cold','恒温酒药冷库',320,50,/冷库/],['mirror','跨城传讯镜',350,65,/传讯镜/],['dock','远洋联营船席',760,110,/船席|联营/]],
drg:[['dforge','熔岩锻炉',480,70,/熔岩锻炉|地火锻/],['adome','极光温巢',420,60,/极光温巢|冰晶穹/],['hotspr','地热灵泉',320,40,/地热灵泉|温泉/],['hatch','龙巢孵育池',300,75,/孵育池|龙蛋/],['dmarket','宝窟外市',720,90,/宝窟外市|驼铃外市/],['dwatch','高空龙哨',120,65,/高空龙哨|龙哨/],['daltar','星辉龙眠坛',350,85,/龙眠坛|龙眠祭坛/]],
sea:[['cargo','远洋大货舱',480,50,/远洋大?货舱|防水货舱|货舱/],['quarters','扩建水手舱',120,40,/扩建水手舱|水手舱/],['divebell','魔导潜水钟',420,60,/魔导潜水钟|潜水钟/],['msail','顺风铭文帆',520,50,/顺风铭文帆|破浪铭文帆|铭文帆/],['ram','北境寒铁撞角',220,45,/北境寒铁撞角|寒铁撞角|撞角/],['galley','远洋鲜食厨房',180,35,/远洋鲜食厨房|厨房/]],
prt:[['pier','深水泊位栈桥',360,50,/栈桥|泊位/],['drydock','干船坞船厂',620,90,/干船坞|船厂/],['customs','海关税仓与保税栈',520,70,/海关|税仓|保税/],['battery','海防岸炮台',100,85,/岸炮|海防炮/],['lighthouse','魔导灯塔与气象塔',460,75,/灯塔|气象塔/],['tavern','海员酒馆与补给站',380,45,/海员酒馆|补给站|水站/]],
lair:[['hatchery','孵化温巢',240,40,/孵化温巢|温巢|孵育/],['fungus','毒瘴菌圃',340,35,/毒瘴菌圃|菌圃|毒菌/],['boneforge','骸骨工坊',380,55,/骸骨工坊|骨坊/],['crystvein','魔晶矿脉',560,70,/魔晶矿脉|矿脉|魔晶矿/],['trapmaze','陷阱迷道',120,45,/陷阱迷道|迷道|陷阱/],['lootvault','战利品黑窖',640,80,/战利品黑窖|战利品窖|黑窖/],['totem','荒野图腾坛',300,75,/荒野图腾坛|图腾坛|魔威坛/]]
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
lDefs.free=[[ ['轻徭薄赋',0.85,1,0],['自由互市',1.05,1,0],['铁血征调',1.38,0.9,0],['轻税仁政',0.8,1,0],['标准什二税',1,1,0],['苛捐重税',1.4,1,0] ],[ ['万族平等宪章',1.12,1,0],['灰线招贤',1.25,1,0],['强者为尊契约',1.15,0.85,0],['亚人特区',1.12,1,0],['纯血清律',1,1,0] ],[ ['公允契约仲裁',1,1,0],['佣兵共治巡防',1,1.15,0],['法外黑市宽容',1.22,0.9,0],['明法赏罚',1,1,0],['私狱劳役',1,0.75,0] ],[ ['免税百族大集',1.1,1,0],['秘药酿酒特产专营',1,1,1],['战备屯田令',0.95,0.85,0],['免税自由集市',1.08,1,0],['名酒药草专营',1,1,1],['骑士演武津贴',1,1.2,0] ]];
lDefs.lair=[[ ['庇护群魔令',0.86,1,0],['魔威统御',1,1,0],['血腥压榨令',1.38,0.85,0] ],[ ['暗穴休养生息',0.95,0.85,0],['魔晶供奉',1.15,1,0],['商道劫掠令',1.32,1.1,0] ],[ ['群魔狩猎演武',1,1.18,0],['吞晶节能令',1,0.88,0] ]];
var bL=bDefs[kind],lC=lDefs[kind],stdL=[];lC.forEach(function(c){c.forEach(function(op){stdL.push(op[0]);});});
for(var i=2;i<ps.length;i++){
var sg=ps[i];
if(/^税率[：:]/.test(sg)){var tm=sg.match(/(\d+)/);if(tm)tariff=Math.max(5,Math.min(25,parseInt(tm[1],10)));}
else if(/^火炮[：:]/.test(sg)){var cm=sg.match(/(\d+)/);if(cm)cannons=parseInt(cm[1],10);}
else if(/^(?:领民|采血领民|供血仆|雇员|眷属|亚龙|船员|魔仆|魔物)[：:]/.test(sg)){var pm=sg.match(/(\d+)/);if(pm)pop=parseInt(pm[1],10);}
else if(/^(?:民心|威望|商誉|龙威|魔威|士气|港誉)[：:]/.test(sg)){var mm=sg.match(/(-?\d+)/);if(mm){morale=Math.max(0,Math.min(100,parseInt(mm[1],10)));if(kind==='prt')prosp=morale;}}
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
else if(/^(?:内法|自治法|血律|商规|巢律|巢规|船规|旗帜|港规)[：:]/.test(sg)){
sg.replace(/^[^：:]+[：:]/,'').split(/[、,，;；]/).forEach(function(tk){tk=tk.trim();var mf=stdL.find(function(sn){return tk.indexOf(sn)!==-1;});if(mf&&laws.indexOf(mf)===-1)laws.push(mf);});
}
}
if(!Object.keys(blds).length){if(kind==='prt'){blds.pier=1;blds.tavern=1;}else if(kind==='est'){blds.farm=2;blds.horse=1;}else if(kind==='free'){blds.farm=2;blds.quarry=1;}else if(kind==='sea')blds.cargo=1;else if(kind==='bld'){blds.cellar=1;blds.bmanor=2;}else if(kind==='drg'){blds.hotspr=1;blds.dmarket=1;}else if(kind==='lair'){blds.fungus=1;blds.crystvein=1;blds.trapmaze=1;blds.lootvault=1;}else{blds.branch=1;blds.wagon=1;}}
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
var proM=(kind==='bld'||kind==='lair')?1.0:((kind==='drg')?1.05:(prosp>=90?1.15:(prosp>=80?1.10:1.0)));
var zoneM=(kind==='est')?(/一等|圣都近郊|金鸢尾/.test(ps[0])?1.6:/二等|内环/.test(ps[0])?1.3:/三等|中环/.test(ps[0])?1.1:1.0):1.0;
var baseH=kind==='prt'?0:(pop*(kind==='est'?12:(kind==='lair'?14:(kind==='shp'?25:15))));
var bizM=(kind==='shp'||kind==='sea'||kind==='prt')?(bizRep>=80?1.15:(bizRep>=50?1.08:1.0)):1.0;
var arr=Array.isArray(allRaw)?allRaw:[];
var hL=arr.some(function(x){return /(?:领民|采血领民|供血仆|龙威|魔威|魔仆|巢规|自治法|自由自治领|自由王城|血律)[：:]/.test(String(x||''));});
var hS=arr.some(function(x){return /(?:雇员|商誉|商规)[：:]/.test(String(x||''));});
var hSea=arr.some(function(x){return /(?:船体|船员|船规)[：:]/.test(String(x||''));});
var hP=arr.some(function(x){return /(?:泊位|港誉|港建|港规)[：:]/.test(String(x||''));});
var synM=1.0;if(hL&&hS&&(kind==='est'||kind==='free'||kind==='drg'||kind==='bld'||kind==='lair'||kind==='shp'))synM*=1.15;if(hS&&hSea&&kind==='sea')synM*=1.20;if(hP&&hS&&(kind==='prt'||kind==='shp'))synM*=1.15;
var wdrM=1.0;if((kind==='est'&&/白百合星辉大圣堂/.test(s))||(kind==='free'&&/万族议会穹顶/.test(s))||(kind==='drg'&&/赤曜星辰龙殿/.test(s))||(kind==='bld'&&/永夜绯月圣殿/.test(s))||(kind==='lair'&&/太古魔渊王座/.test(s)))wdrM=1.20;else if((kind==='shp'&&/金秤圣贸总塔/.test(s))||(kind==='sea'&&/太古星帆核心/.test(s)))wdrM=1.25;
var _gB=(typeof _eldCalcGarrisonBonus==='function')?_eldCalcGarrisonBonus(nm,kind,stObj||topWin.__eldLastStatObj||null,stf):{garrM:1.0};
var _xmasSt=stObj||topWin.__eldLastStatObj||null;
var _xmasM=(kind==='shp'&&/12月(?:24|25)日/.test(String((_xmasSt&&_xmasSt.时间)||'')))?1.15:1.0;
var gRev=Math.round((baseH+bldRev)*zoneM*revM*stfRM*proM*bizM*synM*wdrM*_gB.garrM*_xmasM);
var gPay=(kind==='sea')?0:Math.round(guardN*(kind==='drg'?(6+guardLv*2):(kind==='lair'?(8+guardLv*3):((kind==='est'||kind==='free')?(12+guardLv*4):(10+guardLv*5))))*upkM);
var mCost=Math.round(bldUpk*upkM);
var cTax=(kind==='free'||kind==='lair'||kind==='sea'||(kind==='prt'&&!isImpPort))?0:Math.round(gRev*(kind==='prt'?0.10:(isHoly?0.05:(kind==='est'?0.10:0.05))));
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
return bk||'红玫瑰与白荆棘_世界书_V7.1.0完整版';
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
var w=st.财富||{金币:0,银币:0},rep=st.声望||{人族:0,龙族:0,魔族:0,商界:0,炼狱:0};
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
'声望：人族 '+(rep.人族||0)+'｜龙族 '+(rep.龙族||0)+'｜魔族 '+(rep.魔族||0)+'｜商界 '+(rep.商界||0)+(rep.炼狱!=null?'｜炼狱 '+(rep.炼狱||0):''),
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
var _rmList = [['人族',/人族\s*([+-]?\d+)/],['龙族',/龙族\s*([+-]?\d+)/],['魔族',/魔族\s*([+-]?\d+)/],['商界',/商界\s*([+-]?\d+)/],['炼狱',/炼狱\s*([+-]?\d+)/]];
var _hiN='',_hiV=0,_loN='',_loV=0;
_rmList.forEach(function(it){var m0=repRowTxt0.match(it[1]);if(!m0)return;var v0=parseInt(m0[1],10)||0;if(v0>_hiV){_hiV=v0;_hiN=it[0];}if(v0<_loV){_loV=v0;_loN=it[0];}});
if (_hiV >= 40) {
var _hLbl = _hiV >= 70 ? ('🌟 '+_hiN+'传奇颂歌') : ('🍺 '+_hiN+'佳话传扬');
bHtml += '<span class="clickable" data-eld-trait="rep_rumor" data-eld-tctx="'+esc(repRowTxt0)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;background:#1d1a0d;color:#ffe699;border:1px solid #c9a24a;" title="点击查看五维声望酒馆风评与传闻效果">'+_hLbl+' ⓘ</span>';
}
if (_loV <= -40) {
var _lLbl = _loV <= -70 ? ('🗣️ '+_loN+'妖魔化造谣') : ('🗣️ '+_loN+'恶名流言');
bHtml += '<span class="clickable" data-eld-trait="rep_rumor" data-eld-tctx="'+esc(repRowTxt0)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;background:#261014;color:#ffadad;border:1px solid #a8424a;" title="点击查看五维声望酒馆风评与黑市凶名效果">'+_lLbl+' ⓘ</span>';
}
})();
(function(){
try{
var _curLocT=String((typeof gV==='function'?gV('loc',''):'')||'');
var _curRcT=String((typeof gV==='function'?gV('race',''):'')||'');
var _curArmT=String((typeof gV==='function'?gV('arm',''):'')||'');
var _curStT=String((typeof gV==='function'?gV('st',''):'')||'');
var _inInfP=/炽渊炼狱|赤狱|猩红悬宫|赤曜黑曜王庭|灰烬熔炉|焦铜皇都|千炉铁坊|炭渊赤泉|暗砂渡口|魂灯镇|往生账房|绯伞菌都|暗红孢林|灰烬枯菌谷|黑曜星门回廊|焦铁要塞|玄武岩熔柱|炭骨矿场|古星陨焦土|残骸战堡|熔岩暗海|焦铁浮岛|无尽血契暗市|暗炉地下街/.test(_curLocT);
var _isInfR=/曜角太古真魔|曜角真魔|烬火贵裔|灰烬圣裔|冥灯烛裔|渡魂灯灵|夜光菌灵|绯伞菌灵|炭灰菌灵|三尾狱犬裔|刻耳柏洛斯裔/.test(_curRcT);
if(_inInfP){
if(_isInfR){
bHtml+='<span style="font-size:9.5px;padding:1px 6px;border-radius:2px;background:#240c10;color:#ff9e94;border:1px solid #a82830;" title="炼狱原生五族天生免疫炽渊位面压迫">🔥 炼狱原生·免压</span>';
}else if(/【狱(?:·传家)?】/.test(_curArmT)){
bHtml+='<span style="font-size:9.5px;padding:1px 6px;border-radius:2px;background:#29140e;color:#ffd28a;border:1px solid #d47a36;" title="【狱】前缀防具生效：100%免疫炽渊炼狱位面虚弱与易伤！">🛡️ 【狱】防具免压</span>';
}else if(/凝霜赤菌酿|凝霜冥露/.test(_curStT)){
bHtml+='<span style="font-size:9.5px;padding:1px 6px;border-radius:2px;background:#261218;color:#ffb8c6;border:1px solid #b8425c;" title="凝霜赤菌酿生效(24h)：炽渊压迫减半至 伤-10%/易伤+10%，彻底免疫仍需穿戴【狱】前缀防具">🍷 凝霜缓压(-10%/+10%)</span>';
}else{
bHtml+='<span style="font-size:9.5px;padding:1px 6px;border-radius:2px;background:#3a0c10;color:#ff8a80;border:1px solid #e53935;font-weight:bold;" title="表界种族进入炽渊炼狱触发【炽渊压迫】：造成伤害-25%、受到伤害+25%、回蓝减半！饮用凝霜赤菌酿可暂缓至-10%/+10%，穿戴【狱】防具100%免疫！">🔥 炽渊压迫(-25%/+25% · 需【狱】防具)</span>';
}
}
}catch(_ie){}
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
try{
var _wkM=String(timeTxt||'').match(/周([一二三四五六日天])/);
var _wkCh=_wkM?_wkM[1]:'';
var _astR=qOne(card,'eld-sp-row-asset');
var _astTxt=_astR?(_astR.textContent||'').replace(/^[^：:]+[：:]/,'').trim():'';
var _hasAnyAsset=!!(_astTxt&&!/^(?:无|空|不支持|暂未)/.test(_astTxt));
var _hasRetailShop=!!(_astR&&(/门店[·•]|店长[：:]|货源[：:]/.test(_astTxt)||_astR.querySelector('.eld-ac-retail')));
var _hasGovEst=!!(_astR&&(_astR.querySelector('.eld-ac-est,.eld-ac-shp,.eld-ac-bld,.eld-ac-drg,.eld-ac-sea,.eld-ac-prt,.eld-ac-lair,.custom-eld-ac-est,.custom-eld-ac-shp,.custom-eld-ac-bld,.custom-eld-ac-drg,.custom-eld-ac-sea,.custom-eld-ac-prt')||(_hasAnyAsset&&!_hasRetailShop)));
var _tEl0=qOne(card,'eld-sp-tval'),_tTxt0=_tEl0?(_tEl0.textContent||''):'';
var _hasOffice=/侍从骑|叙任骑士|十夫长|百夫长|军务参谋|军团副帅|大骑士长|见习书吏|检控|度支|典仪|审计|枢密大臣/.test(_tTxt0);
var _hasIncome=(_hasAnyAsset||_hasOffice);
var _oldPd=card.querySelector('.eld-sp-payday');
if(!_hasIncome||!_wkCh){if(_oldPd)_oldPd.remove();return;}
var _dLeft=({'一':0,'二':6,'三':5,'四':4,'五':3,'六':2,'日':1,'天':1})[_wkCh];
if(_dLeft==null){if(_oldPd)_oldPd.remove();return;}
var _dtM=String(timeTxt||'').match(/(\d+)\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/);
var _wkId=_dtM?(_dtM[1]+'_'+((parseInt(_dtM[1],10)*372+parseInt(_dtM[2],10)*31+parseInt(_dtM[3],10))-({'一':0,'二':1,'三':2,'四':3,'五':4,'六':5,'日':6,'天':6}[_wkCh]||0))):_wkCh;
var _cxP=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
var _ackKey='eld_payday_ack_'+String((_cxP&&_cxP.chatId)||'def');
var _acked=(topWin.localStorage&&topWin.localStorage.getItem(_ackKey)===_wkId);
var _pdSig=_wkId+'|'+_dLeft+'|'+(_hasGovEst?1:0)+(_hasRetailShop?1:0)+(_hasOffice?1:0)+'|'+(_acked?1:0);
if(_oldPd&&_oldPd.getAttribute('data-pdsig')===_pdSig)return;
var _srcs=[];if(_hasGovEst)_srcs.push('领地/商产周净利');if(_hasRetailShop)_srcs.push('独立门店纯利');if(_hasOffice)_srcs.push('帝国官职周俸');
var _pdEl=_oldPd||doc.createElement('div');
_pdEl.setAttribute('data-pdsig',_pdSig);
if(_dLeft===0&&!_acked){
_pdEl.className='eld-sp-payday';
var _claimTxt='【💰 周一结算日 · 领取本周收益与官俸】今日已至周一结算日，请统一结算我名下全部'+_srcs.join('、')+'，将本周净收益/周俸入账至 /财富，并顺带呈报简短的管家/掌柜周报与本周动态事件，文末同步完整 28 行 [StatusPanel] 与 <UpdateVariable>。';
var _btns=[];
if(_hasGovEst)_btns.push('<button type="button" class="eld-payday-btn" data-sp-qact="est">🏛️ 资产结算</button>');
if(_hasRetailShop)_btns.push('<button type="button" class="eld-payday-btn" data-sp-qact="shop">🏪 门店结账</button>');
_btns.push('<button type="button" class="eld-payday-btn pri" data-sp-draft="'+esc(_claimTxt)+'">💰 一键领钱</button>');
_btns.push('<button type="button" class="eld-payday-btn dim" data-payday-ack="'+esc(_wkId)+'" title="标记本周已领取，下周一自动再次提醒">✓ 已领</button>');
_pdEl.innerHTML='<span>💰 <b>周一领钱日！</b>待结：'+esc(_srcs.join(' + '))+'</span><span class="eld-payday-acts">'+_btns.join('')+'</span>';
}else if(_dLeft===0&&_acked){
_pdEl.className='eld-sp-payday is-soon';
_pdEl.innerHTML='<span>✅ 本周周一收益已标记领取（'+esc(_srcs.join(' + '))+'）</span><span class="eld-payday-acts"><button type="button" class="eld-payday-btn dim" data-payday-ack="">↺ 重置提醒</button></span>';
}else{
_pdEl.className='eld-sp-payday is-soon';
_pdEl.innerHTML='<span>⏳ 距下次周一结算领钱还有 <b>'+_dLeft+' 天</b>（'+esc(_srcs.join(' + '))+'）</span>'
+(_hasGovEst||_hasRetailShop?('<span class="eld-payday-acts">'+(_hasGovEst?'<button type="button" class="eld-payday-btn dim" data-sp-qact="est">🏛️ 政务</button>':'')+(_hasRetailShop?'<button type="button" class="eld-payday-btn dim" data-sp-qact="shop">🏪 门店</button>':'')+'</span>'):'');
}
if(!_oldPd&&calBar&&calBar.parentNode){calBar.parentNode.insertBefore(_pdEl,calBar.nextSibling);}
}catch(e){}
})();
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
var _acts0=/庄园|领地|主堡|龙巢|龙堡|魔巢|魔窟|巢堡|血堡|自由寨|王城/.test(_locT0)?[['🏛️ 巡视领地','巡视领地设施并听取留守管家汇报近期民心与收成。'],['📋 查账理政','召见大账房核对本周领地收支、公仓特产与邻领动向。'],['⚔️ 校场阅兵','前往兵营检阅守备卫队操练，顺带检验装备状态。']]:(/港|荒湾|海|船|岛|湾/.test(_locT0)?[['🌊 巡查港务','巡视港口泊位、关税征收与水师防务。'],['🎣 就地垂钓','取出钓竿在附近水域垂钓，碰碰稀有鱼获与奇物运气。'],['⛵ 筹备出航','清点船员补给与火炮，向酒馆打听近期外海航线传闻。']]:(/城|镇|都|市|街|馆|坊|协会/.test(_locT0)?[['🍺 酒馆打听','步入当地酒馆点杯酒，顺便打听近期奇闻、黑市行情与悬赏。'],['📜 协会接单','前往冒险者协会或商会公告栏查看最新悬赏与商情。'],['🛍️ 逛坊市','在街市与工坊逛逛，物色稀有锻材、药草或奇物饰品。']]:[['⛺ 扎营休整','寻一处背风高地扎营休整，生火料理干粮并恢复状态。'],['👁️ 警戒侦查','登高仔细侦查周围地形、魔兽踪迹与过往商队动向。'],['🎣 沿途采集','顺路采集沿途药草矿石，或寻水潭垂钓补充给养。']]));
var _dynBtns=[];
if(/未认证/.test(lvTxt))_dynBtns.push('<button type="button" class="eld-sp-ctxbtn" data-sp-qact="auth" style="border-color:#f0cf78;color:#ffe699;">✦ 星盘认证</button>');
var _hpEl0=qOne(card,'eld-sp-bn'),_allBn=qAll(card,'eld-sp-bn');
try{
  var _hM=_allBn[0]&&_allBn[0].textContent.match(/(-?\d+)\s*\/\s*(\d+)/);
  var _mM=_allBn[1]&&_allBn[1].textContent.match(/(-?\d+)\s*\/\s*(\d+)/);
  if((_hM&&Number(_hM[2])>0&&Number(_hM[1])/Number(_hM[2])<0.65)||(_mM&&Number(_mM[2])>0&&Number(_mM[1])/Number(_mM[2])<0.35)){
    _dynBtns.push('<button type="button" class="eld-sp-ctxbtn" data-sp-draft="找一处安全静谧之所冥想调息、包扎休整并恢复生命与魔力。">🏕️ 休整回蓝</button>');
  }
}catch(e){}
var _hasAwayOrEst=/不在场/.test((card.textContent||''))||(qOne(card,'eld-sp-row-asset')&&!/无/.test((qOne(card,'eld-sp-row-asset').textContent||'').replace('🏰 资产：','').trim()));
if(_hasAwayOrEst)_dynBtns.push('<button type="button" class="eld-sp-ctxbtn" data-sp-qact="pigeon" style="border-color:#72a4cc;color:#cde8fa;">🕊️ 驿鸽来信</button>');
_dynBtns.push('<button type="button" class="eld-sp-ctxbtn" data-sp-qact="wiki">📖 速查</button>');
var _cb0=doc.createElement('div');_cb0.className='eld-sp-ctxbar';
_cb0.innerHTML=_dynBtns.concat(_acts0.slice(0,2).map(function(a){return '<button type="button" class="eld-sp-ctxbtn" data-sp-draft="'+esc(a[1])+'">'+a[0]+'</button>';})).join('');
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
var cardBtn = '<span class="eld-sc-cardbtn" data-sc-npc="' + esc(nm) + '" data-sc-info="' + esc((lv ? lv + ' · ' : '') + (fv ? fv + ' · ' : '') + (bodyTxt || '')) + '" title="查看人物轻量名片">🪪</span>';
if (!bodyTxt) return '<span class="eld-scene-pill">👤 ' + esc(nm) + (lv ? (' · ' + esc(lv)) : '') + (fv ? (' · ' + esc(fv)) : '') + cardBtn + '</span>';
return '<details class="eld-sc-fold"><summary class="eld-sc-sum"><span>👤 ▸ ' + esc(nm) + cardBtn + '</span>' + (lv ? ('<span class="eld-sc-lv">' + esc(lv) + '</span>') : '') + (fv ? ('<span class="eld-sc-fv">' + esc(fv) + '</span>') : '') + '</summary><div class="eld-sc-body">' + esc(bodyTxt) + '</div></details>';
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
else if (isPureBeast && isEmpty && rows[r] === assetRow) valEl.innerHTML = '<span style="color:#786c54;font-style:italic;">暂未建立魔巢（不置人类商产 · 可于荒野自建👹魔巢）</span>';
}
if (partnerRow && !partnerRow.getAttribute('data-pstyled')) {
partnerRow.setAttribute('data-pstyled', '1');
partnerRow.querySelectorAll('summary').forEach(function (s) { s.style.cssText += ';border-color:#b85472;background:#26131a;color:#ffd6e3;'; });
partnerRow.querySelectorAll('details > div').forEach(function (b) { b.style.cssText += ';border-color:#5e2b3b;border-left-color:#e06c8f;background:#170c10;'; });
}
bottomWrap.querySelectorAll('.eld-ac-est, .custom-eld-ac-est, .eld-ac-shp, .custom-eld-ac-shp, .eld-ac-bld, .custom-eld-ac-bld, .eld-ac-drg, .custom-eld-ac-drg, .eld-ac-lair, .custom-eld-ac-lair, .eld-ac-retail, .custom-eld-ac-retail, .eld-ac-sea, .custom-eld-ac-sea, .eld-ac-prt, .custom-eld-ac-prt').forEach(function (ec, eci) {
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
var isLairC = ec.classList.contains('eld-ac-lair') || ec.classList.contains('custom-eld-ac-lair');
var isRetailC = ec.classList.contains('eld-ac-retail') || ec.classList.contains('custom-eld-ac-retail');
var isSeaC = ec.classList.contains('eld-ac-sea') || ec.classList.contains('custom-eld-ac-sea');
var isPrtC = ec.classList.contains('eld-ac-prt') || ec.classList.contains('custom-eld-ac-prt');
var isFreeC = !isBldC && !isShpC && !isDrgC && !isLairC && !isRetailC && !isSeaC && !isPrtC && /自由自治领|化外领|自治法|自由王城/.test(ec.textContent||'');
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
var _icP=isBldC?'🩸 ':isDrgC?'🔥 ':isLairC?'👹 ':'💰 ';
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
btn.textContent = isRetailC ? '🏪 打开独立门店经营面板（店长委任/货源定价/定制单/扩建/周结）' : isLairC ? '👹 打开魔巢政务与魔窟双仓（四阶升阶/魔晶矿脉/巢规/双仓/联营）' : isPrtC ? '🌊 打开海湾与港口政务面板（关税滑块/泊位/港建/三岗/联营）' : isSeaC ? '⚓ 打开舰船政务与改造面板（船体/有效火炮/船规/总舵委任/升阶）' : isFreeC ? '🏕️ 打开自由自治领政务（0皇室税/万族自治法/升阶/双仓/联营）' : isDrgC ? '🐉 打开龙巢政务与宝窟双仓（五阶升阶/宝窟/巢律/联营）' : isBldC ? '🦇 打开血堡政务与双仓（Lv升阶/血窖/血律/双仓）' : isShpC ? '⚖️ 打开商行总览与双仓（Lv升阶/商规/双仓/委任）' : '🏛️ 打开领地政务与双仓（Lv升阶/设施升级/法律/双仓/联营）';
btn.setAttribute('data-est-idx', assetNmC || String(eci));
if (isRetailC) btn.setAttribute('data-est-tab', 'shop');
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
}else if(kind==='est'&&ps.length>=6&&(/^门店[·•]|店长[：:]|货源[：:]|定价[：:]/.test(mm[2]))){
var _rRepSeg=ps.find(function(x){return /^口碑[：:]/.test(x);})||'口碑:3.0★';
var _rRepM=_rRepSeg.match(/(\d+(?:\.\d+)?)/),_rRepV=_rRepM?Math.min(5,Math.max(0,parseFloat(_rRepM[1]))):3.0;
var _rNetSeg=ps.find(function(x){return /^周净利[：:]/.test(x);})||'';
var _rNetVal=_rNetSeg?_rNetSeg.replace(/^[^：:]+[：:]/,'').trim():'';
var _rMgr='',_rPrc='',_rSup='',_rGoods='',_rExt=[];
ps.slice(2).forEach(function(x){
if(/^(?:口碑|周净利)[：:]/.test(x))return;
var sv=x.replace(/^[^：:]+[：:]/,'').trim();
if(/^店长[：:]/.test(x))_rMgr=sv;
else if(/^定价[：:]/.test(x))_rPrc=sv;
else if(/^货源[：:]/.test(x))_rSup=sv;
else if(/^(?:在售|主打|商品)[：:]/.test(x))_rGoods=sv;
else _rExt.push(x);
});
var _rGrid='';
if(_rMgr)_rGrid+='<div class="eld-a-box"><span class="eld-a-k">店长：</span>'+esc(_rMgr)+'</div>';
if(_rPrc)_rGrid+='<div class="eld-a-box"><span class="eld-a-k">定价：</span>'+esc(_rPrc)+'</div>';
if(_rSup)_rGrid+='<div class="eld-a-box eld-est-food-box eld-m-full"><span class="eld-a-k">📦 货源：</span>'+esc(_rSup)+'</div>';
if(_rGoods)_rGrid+='<div class="eld-m-full"><span class="eld-a-k">在售：</span><span class="eld-a-v">'+esc(_rGoods)+'</span></div>';
_rExt.forEach(function(x){var kv=x.match(/^([^：:]{1,10})[：:]([\s\S]+)$/);_rGrid+=kv?('<div class="eld-m-full"><span class="eld-a-k">'+esc(kv[1])+'：</span><span class="eld-vs">'+esc(kv[2].trim())+'</span></div>'):('<div class="eld-m-full">'+esc(x)+'</div>');});
out.push('<details class="eld-a-card eld-ac-retail"><summary class="eld-a-sum"><span>🏪 '+esc(nm)+'</span><span class="eld-a-sub">['+esc(ps[0].replace(/^门店[·•]/,''))+']</span></summary><div class="eld-a-body"><div class="eld-a-top"><div><strong class="eld-a-nm">'+esc(nm)+'</strong> <span class="eld-a-k">· '+esc(ps[0])+' · '+esc(ps[1])+'</span></div>'+(_rNetVal?'<span class="eld-a-rev">💰 周净 '+esc(_rNetVal)+'</span>':'')+'</div><div class="eld-a-bar"><span class="eld-a-bl">口碑</span><div class="eld-a-bt"><div class="eld-a-bf" style="width:'+Math.round(_rRepV*20)+'%;"></div></div><span class="eld-a-bn">★'+_rRepV.toFixed(1)+'/5.0</span></div><div class="eld-a-gd">'+_rGrid+'</div></div></details>');
}else if(kind==='est'&&ps.length>=7){
var cls='eld-ac-est',ic='🏰',mL='民心',revIc='💰';
if(/魔威[：:]|魔仆[：:]|巢规[：:]|魔窟[：:]|魔巢/.test(mm[2])){cls='eld-ac-lair';ic='👹';mL='魔威';revIc='👹';}
else if(/龙威[：:]|巢律[：:]/.test(mm[2])){cls='eld-ac-drg';ic='🐉';mL='龙威';revIc='🔥';}
else if(/采血领民[：:]|血律[：:]/.test(mm[2])){cls='eld-ac-bld';ic='🦇';mL='威望';revIc='🩸';}
else if(/雇员[：:]|商誉[：:]/.test(mm[2])){cls='eld-ac-shp';ic='⚖️';mL='商誉';revIc='💰';}
else if(/泊位[：:]|港誉[：:]|港建[：:]/.test(mm[2])){cls='eld-ac-prt';ic='🌊';mL='港誉';revIc='💰';}
else if(/船员[：:]|士气[：:]/.test(mm[2])){cls='eld-ac-sea';ic='⚓';mL='士气';revIc='💰';}
else if(/自治法[：:]|自由自治领|化外领|自由王城/.test(mm[2])){ic='🏕️';}
var _morSeg=ps.find(function(x){return /^(?:民心|威望|商誉|龙威|魔威|士气|港誉)[：:]/.test(x);})||ps[3];
var morP=_eldPPair(_morSeg,'70','100');
var _proSeg=ps.find(function(x){return /^(?:繁荣|商脉)[：:]/.test(x);})||'';
var _proHtml='';
if(_proSeg){var _proP=_eldPPair(_proSeg,'35','100'),_proL=/^商脉/.test(_proSeg)?'商脉':'繁荣';_proHtml='<div class="eld-a-bar eld-est-pro-wrap"><span class="eld-a-bl">'+_proL+'</span><div class="eld-a-bt"><div class="eld-a-bf-pro" style="width:'+_eldPctS(_proP[0],_proP[1])+';"></div></div><span class="eld-a-bn">'+_proP[0]+'/'+_proP[1]+'</span></div>';}
var _revSeg=ps.find(function(x){return /^(?:收支|周净税|周税收|周净利|周血税|周航运利|周矿利)[：:]/.test(x);})||'';
var _revVal=_revSeg?_revSeg.replace(/^[^：:]+[：:]/,'').trim():'';
var _bPop='',_bPopL='',_bGrd='',_bGrdL='',_bSto='',_bStoL='',_bFac='',_bFacL='',_bLaw='',_bLawL='',_bExt=[];
ps.slice(2).forEach(function(x){
if(/^(?:民心|威望|商誉|龙威|魔威|士气|港誉|繁荣|商脉|收支|周净税|周税收|周净利|周血税|周航运利|周矿利)[：:]/.test(x))return;
var kv=x.match(/^([^：:]{1,10})[：:]([\s\S]+)$/);
if(!kv){_bExt.push(x);return;}
var kk=kv[1].trim(),vv=kv[2].trim();
if(/^(?:领民|魔仆|眷属|采血领民|雇员|船员|泊位)$/.test(kk)){_bPopL=kk;_bPop=vv;}
else if(/^(?:守备|水师|护卫|火炮|船体)$/.test(kk)&&!_bGrd){_bGrdL=kk;_bGrd=vv;}
else if(/^(?:粮储|魔窟|宝窟|血窖|商货|货舱|关税)$/.test(kk)&&!_bSto){_bStoL=(kk==='魔窟'||kk==='宝窟'?'💎 ':kk==='粮储'?'🌾 ':kk==='血窖'?'🍷 ':kk==='关税'?'⚖️ ':'📦 ')+kk;_bSto=vv;}
else if(/^(?:基建|设施|港建|改装|铺面)$/.test(kk)&&!_bFac){_bFacL=kk;_bFac=vv;}
else if(/^(?:内法|自治法|巢规|巢律|血律|商规|港规|船规)$/.test(kk)&&!_bLaw){_bLawL=kk;_bLaw=vv;}
else _bExt.push(x);
});
var _aGrid='';
if(_bPop)_aGrid+='<div class="eld-a-box"><span class="eld-a-k">'+esc(_bPopL)+'：</span>'+esc(_bPop)+'</div>';
if(_bGrd)_aGrid+='<div class="eld-a-box"><span class="eld-a-k">'+esc(_bGrdL)+'：</span>'+esc(_bGrd)+'</div>';
if(_bSto)_aGrid+='<div class="eld-a-box eld-est-food-box eld-m-full"><span class="eld-a-k">'+esc(_bStoL)+'：</span>'+esc(_bSto)+'</div>';
if(_bFac)_aGrid+='<div class="eld-m-full"><span class="eld-a-k">'+esc(_bFacL)+'：</span><span class="eld-a-v">'+esc(_bFac)+'</span></div>';
if(_bLaw)_aGrid+='<div class="eld-m-full"><span class="eld-a-k">'+esc(_bLawL)+'：</span><span class="eld-vs">'+esc(_bLaw)+'</span></div>';
_bExt.forEach(function(x){var kv=x.match(/^([^：:]{1,10})[：:]([\s\S]+)$/);_aGrid+=kv?('<div class="eld-m-full"><span class="eld-a-k">'+esc(kv[1])+'：</span><span class="eld-a-v">'+esc(kv[2].trim())+'</span></div>'):('<div class="eld-m-full">'+esc(x)+'</div>');});
out.push('<details class="eld-a-card '+cls+'"><summary class="eld-a-sum"><span>'+ic+' '+esc(nm)+'</span><span class="eld-a-sub">['+esc(ps[0])+']</span></summary><div class="eld-a-body"><div class="eld-a-top"><div><strong class="eld-a-nm">'+esc(nm)+'</strong> <span class="eld-a-k">· '+esc(ps[0])+' · '+esc(ps[1])+'</span></div>'+(_revVal?'<span class="eld-a-rev">'+revIc+' '+esc(_revVal)+'</span>':'')+'</div><div class="eld-a-bar"><span class="eld-a-bl">'+mL+'</span><div class="eld-a-bt"><div class="eld-a-bf" style="width:'+_eldPctS(morP[0],morP[1])+';"></div></div><span class="eld-a-bn">'+morP[0]+'/'+morP[1]+'</span></div>'+_proHtml+'<div class="eld-a-gd">'+_aGrid+'</div></div></details>');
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
var _ELD_PORTRAIT_ALIAS={"Florence":"芙萝伦丝","碧波领航员":"芙萝伦丝","Matilda":"玛蒂尔达","绯焰炮娘":"玛蒂尔达","Scarlett":"斯卡蕾特","黑帆魅影":"斯卡蕾特","Pella":"佩拉","珊瑚拾宝娘":"佩拉","Corinna":"科琳娜","蒸汽兔匠":"科琳娜","Nereia":"奈丽雅","浪涛吟唱者":"奈丽雅","Amira":"阿米拉","星井观星巫女":"阿米拉","Tamara":"塔玛拉","烈阳锻炉之狮":"塔玛拉","Janna":"迦娜","琥珀盐泉老板娘":"迦娜","Nadia":"娜迪亚","残帆毒蝎姬":"娜迪亚","Yasmin":"雅斯敏","丝路驼铃领队":"雅斯敏","Nefertari":"妮菲塔丽","沉沙守陵圣女":"妮菲塔丽","Lucille":"露西尔","圣银守誓者":"露西尔","Christine":"克里斯汀","绯烬女爵":"克里斯汀","流浪剑士巫妖":"尼希尔","晨露守铃娘":"蜜铃","巡原采盐娘":"铃薇","寒冰抱坛兔":"雪糯","冰窖守酒师":"米霜","橡果怪力妖精":"青芽","铃兰哭包药灵":"铃露","Nihil":"尼希尔","余生剑士":"尼希尔","Miling":"蜜铃","Lingwei":"铃薇","Xuenuo":"雪糯","Mishuang":"米霜","Qingya":"青芽","Linglu":"铃露","馄饨":"空条馄饨","Sarah":"莎拉","赤狼女王":"莎拉","Nana":"娜娜","小红":"娜娜","灵罗娃娃":"格温","艾玛":"修女艾玛","白露":"掌柜白露","汉克":"老木匠汉克","老杰克":"潜渊老杰克","维斯珀":"维斯珀·暗潮","泡芙":"帕芙","小泡芙":"帕芙","格雷":"灰鼠","艾斯特尔":"艾丝特尔","塞西莉亚":"赛西莉亚","赛勒涅":"塞勒涅","赛壬娜":"塞壬娜","赛拉菲娜":"塞拉菲娜","赛拉斯":"塞拉斯","赛西尔":"塞西尔","赛薇拉":"塞薇拉","塞琳":"赛琳","塞蕾娜":"赛蕾娜","希尔薇":"希尔薇娅","艾尔菲":"艾尔菲娜","银枝婆婆":"银枝","阿瑶":"瑶瑶","贝阿特丽丝":"贝阿朵莉丝","维蕾娜·圣罗兰":"维蕾娜","艾莉希亚·圣瓦伦丁":"艾莉希亚","奥蕾莉丝·蒂娜":"奥蕾莉丝","贝拉·冯·海因茨":"贝拉","洛兰伯爵":"洛兰","玛莎大婶":"玛莎","大副老约翰":"老约翰","珊瑚姬":"米拉蕾娅","绯雪圣礼使":"诺艾尔","圣诞老人":"诺艾尔","女圣诞老人":"诺艾尔","莉薇":"奥莉薇亚","奥莉":"奥莉薇亚","花婆梅根":"梅根","麦饼摊阿婆":"梅根","车夫鲍勃":"鲍勃","老车夫":"鲍勃","卖花婆":"艾达","鹿裔卖花婆":"艾达","鞋匠皮特":"皮特","老修鞋匠":"皮特","码头工达伦":"达伦","吟游诗人里昂":"里昂","渔娘阿杏":"阿杏","吉姆":"老吉姆"};
var _ELD_PORTRAIT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["丝缇娜","伊丽丝","伊瑟琳","伊芙琳","伊莎贝拉","佩妮","修女艾玛","克劳德","克劳迪娅","克拉拉","克洛伊","克莱尔","克蕾雅","凛晶","加雷斯","卡洛琳","卡特琳娜","卡珊德拉","卡琳娜","卡蜜拉","卢克蕾齐娅","可可","叽咕","塞勒涅","塞壬娜","塞拉斯","塞拉菲娜","塞莱斯蒂娅","塞薇拉","塞西尔","夏洛特","夜璃","奥古斯都","奥德里奇","奥菲莉亚","奥萝拉","奥蕾莉丝","妮可拉","安洁","小铛","巴克","巴博萨","巴尔克","巴尔萨泽","巴顿","布伦希尔德","布伦达","布蕾尔","希娅","希尔芙","希尔菲","希尔薇娅","希尔达","希波吕忒","希露","帕芙","幽璃","幽纱","德拉科","扎哈拉","托比","掌柜白露","星岚","星璃","星遥","晴羽","朱迪思","枫影","格温","格温多琳","梅琳","梅菲丝","汐雅","沙琳","洛兰","洛琳","洛蒂","洛蕾莱","涅菲莉娅","温蒂","潜渊老杰克","灰鼠","炽绒","烈影","烬翼","爱茵莱斯特","玛拉基","玛格丽特","玛格达","玛琳娜","玛莎","珀光","珊妮","琴音","瑟琳娜","瑶瑶","璃月","瓦伦","瓦伦蒂娜","瓦尔基娅","瓦莱丽亚","白果","碎岩","科莱特","米娅","米拉蕾娅","米拉贝尔","米莉","米莉亚","米蕾娅","米露","粟米","糯糯","索兰雅","索林","索菲亚","织月","绒雪","绯夜","绯晶","绯莉娅","绯蕊","维克托","维多利亚","维奥莱特","维拉","维斯珀·暗潮","维蕾娜","绵朵","缇娅","罗莎琳德","翠蔓","翠鳞","老木匠汉克","老约翰","艾丝特尔","艾尔菲娜","艾拉丝","艾琳娜","艾莉希亚","艾莉诺","艾薇琳","芙兰卡","芙洛拉","芙蕾丝","芙蕾雅","芬里尔娅","芷兰","莉亚娜","莉兹","莉莉丝","莉莉姆","莉莉安","莉薇娅","莓糖","莫德","莫瑞丝","莫甘娜","莫里斯","莱拉","莹泡","菲奥娜","菲尔","菲莉丝","菲雪","萝丝","萨菲拉","蒂芙尼","蕾娜","蕾拉妮","蕾欧娜","蕾蒂西亚","蕾雯","薇尔","薇薇安","西格莉德","诺克蒂娅","诺拉","诺薇娅","贝拉","贝琳达","贝阿朵莉丝","赛琳","赛蕾娜","赛西莉亚","赤岩","赤璃","赫莲娜","银枝","阿塔兰忒","阿斯塔莉亚","阿斯特丽德","阿斯特拉","阿莱莎","阿黛尔","雪绒","雪莉","雷娜塔","霜翼","露娜","露米娜","露芽","露蜜儿","露西娅","露露","风铃","黛安娜","黛西","诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆","露西尔","克里斯汀","空条馄饨","莎拉","娜娜","尼希尔","蜜铃","铃薇","雪糯","米霜","青芽","铃露","芙萝伦丝","玛蒂尔达","斯卡蕾特","佩拉","科琳娜","奈丽雅","阿米拉","塔玛拉","迦娜","娜迪亚","雅斯敏","妮菲塔丽","切莱丝特","比安卡","索蕾娅","佩特拉","缪琳","洛蕾塔","瓦妮莎","珂赛特","娜塔莎","洛伦佐"]);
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
if(_eldIsPortraitCdnOn()&&_ELD_P4_COMMIT&&_ELD_PORTRAIT4_SET[canon]){
vs.push({id:'nai5b:'+canon+'.webp',style:'nai5b',label:'NAI 5·B主',urls:_eldMakeCdnUrls(_ELD_PORTRAIT4_N5B_BASES,canon+'.webp')});
vs.push({id:'nai5b:'+canon+'_2.webp',style:'nai5b',label:'NAI 5·B副',urls:_eldMakeCdnUrls(_ELD_PORTRAIT4_N5B_BASES,canon+'_2.webp')});
vs.push({id:'nai5:'+canon+'.webp',style:'nai5',label:'NAI 5·A主',urls:_eldMakeCdnUrls(_ELD_PORTRAIT4_N5_BASES,canon+'.webp')});
vs.push({id:'nai5:'+canon+'_2.webp',style:'nai5',label:'NAI 5·A副',urls:_eldMakeCdnUrls(_ELD_PORTRAIT4_N5_BASES,canon+'_2.webp')});
vs.push({id:'nai45:'+canon+'.webp',style:'nai45',label:'经典',urls:_eldMakeCdnUrls(_ELD_PORTRAIT4_BASES,canon+'.webp')});
}else if(_eldIsPortraitCdnOn()&&_ELD_P710_COMMIT&&_ELD_PORTRAIT_V710_SET[canon]){
vs.push({id:'nai5b:'+canon+'.webp',style:'nai5b',label:'NAI 5·B主',urls:_eldMakeCdnUrls(_ELD_P710_N5B_BASES,canon+'.webp')});
if(_ELD_P710_DBL_B[canon])vs.push({id:'nai5b:'+canon+'_2.webp',style:'nai5b',label:'NAI 5·B副',urls:_eldMakeCdnUrls(_ELD_P710_N5B_BASES,canon+'_2.webp')});
vs.push({id:'nai5:'+canon+'.webp',style:'nai5',label:'NAI 5·A主',urls:_eldMakeCdnUrls(_ELD_P710_N5_BASES,canon+'.webp')});
if(_ELD_P710_DBL_A[canon])vs.push({id:'nai5:'+canon+'_2.webp',style:'nai5',label:'NAI 5·A副',urls:_eldMakeCdnUrls(_ELD_P710_N5_BASES,canon+'_2.webp')});
vs.push({id:'nai45:'+canon+'.webp',style:'nai45',label:'经典',urls:_eldMakeCdnUrls(_ELD_P710_BASES,canon+'.webp')});
}else if(_eldIsPortraitCdnOn()&&_ELD_PORTRAIT_SET[canon]){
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
topWin.__eldPortrait4Set=_ELD_PORTRAIT4_SET;
topWin.__eldPortraitAlias=_ELD_PORTRAIT_ALIAS;
try{if(!topWin.__eldNai5Mf||!topWin.__eldNai5bMf)setTimeout(function(){_eldFetchNai5Manifest(false);},300);}catch(e){}
topWin.__eldFacTheme=_ELD_FAC_THEME;
var _ELD_LOC_BASES=_ELD_PORTRAIT_BASES.map(function(u){return u.replace('/portraits/','/locations/');});
var _ELD_LOC_MATCH=[["inf_crimson_palace", "inf_crimson_palace", "赤曜黑曜王庭·猩红悬宫", "猩红悬宫|赤曜黑曜王庭|赤曜王庭|血契枢密殿", "i"],["bld_inf_arena", "bld_inf_arena", "赤血斗技剧场", "赤血斗技剧场|赤血斗技场", "i"],["inf_ash_citadel", "inf_ash_citadel", "灰烬熔炉大城·焦铜皇都", "灰烬熔炉大城|焦铜皇都|千炉铁坊|余烬长街", "i"],["bld_inf_bathhouse", "bld_inf_bathhouse", "炭渊赤泉馆·焦骨炙酒坊", "炭渊赤泉馆|炭渊赤泉|焦骨炙酒坊", "i"],["est_inf_manor", "est_inf_manor", "灰烬黑曜公馆", "灰烬黑曜公馆|黑曜公馆", "i"],["inf_ashen_ferry", "inf_ashen_ferry", "暗砂渡口·魂灯镇", "暗砂渡口|魂灯镇|灰河码头", "i"],["bld_inf_ledger_hall", "bld_inf_ledger_hall", "往生账房·静默灯馆", "往生账房|静默灯馆", "i"],["inf_crimson_spores", "inf_crimson_spores", "绯伞菌都·暗红孢林", "绯伞菌都|暗红孢林|红伞集", "i"],["inf_gray_mycelium", "inf_gray_mycelium", "灰烬枯菌谷", "灰烬枯菌谷|枯菌谷", "i"],["inf_obsidian_gate", "inf_obsidian_gate", "黑曜星门回廊·焦铁要塞", "黑曜星门回廊|焦铁要塞|星门海关", "i"],["inf_basalt_abyss", "inf_basalt_abyss", "玄武岩熔柱深渊·炭骨矿场", "玄武岩熔柱深渊|玄武岩熔柱|炭骨矿场", "i"],["inf_starfall_wastes", "inf_starfall_wastes", "古星陨焦土·残骸战堡", "古星陨焦土|残骸战堡|星陨焦土", "i"],["inf_magma_sea", "inf_magma_sea", "熔岩暗海·焦铁浮岛", "熔岩暗海|焦铁浮岛|焦铁浮舟", "i"],["inf_blood_bazaar", "inf_blood_bazaar", "无尽血契暗市·暗炉地下街", "无尽血契暗市|暗炉地下街|地狱黑市", "i"],["dg_bloodcrypt","dg_bloodcrypt","六阶·猩红灾厄血狱","猩红灾厄血狱|永夜沉骨回廊|猩红血狱","m"],["dg_goldtomb","dg_goldtomb","七阶·沉沙黄金太阳王陵","沉沙黄金太阳王陵|黄金太阳王陵|太阳王陵","n"],["dg_abyssal_trench","dg_abyssal_trench","八阶·海渊归墟古神殿","海渊归墟|沉没古神殿|归墟海眼","s"],["dg_celestial_vault","dg_celestial_vault","九阶·苍穹星蚀裁决圣殿","苍穹星蚀|旧约裁决圣殿|星蚀裁决圣殿","c"],["wonder_abyssalthrone","wonder_abyssalthrone","太古魔渊王座","太古魔渊王座|魔渊王座","m"],["bld_star_well_obs","bld_star_well_obs","星月古井·黄铜星盘观星井台","观星井台|星盘井台|星月古井.*观星","n"],["bld_lion_forge","bld_lion_forge","红岩狮垒·烈阳锻火坛","烈阳锻火坛|崖壁比武台|红岩.*锻炉","n"],["bld_salt_baths","bld_salt_baths","琥珀盐泉·七彩钙化盐池","七彩钙化盐池|钙化盐池|玫瑰盐晒场|草药搓盐浴","n"],["bld_bone_tavern","bld_bone_tavern","枯骨沙峡·残帆黑市酒馆","残帆黑市酒馆|残帆酒馆|巨兽肋骨.*酒馆","m"],["ven_blackswan_reef","ven_blackswan_reef","维涅齐亚·黑天鹅暗礁泊地","黑天鹅暗礁|黑天鹅夜船|黑天鹅号","v"],["ven_jelly_atoll","ven_jelly_atoll","维涅齐亚·海月珊瑚环礁","海月珊瑚环礁|海月浅湾","v"],["ven_doge_plaza","ven_doge_plaza","维涅齐亚·圣星钟楼总督广场","圣星钟楼|白镜总督广场|白镜总督府|总督广场","v"],["ven_auction_house","ven_auction_house","维涅齐亚·星镜跨洋大拍卖行","星镜跨洋大拍卖行|星镜拍卖行|星镜金行","v"],["ven_opera_house","ven_opera_house","维涅齐亚·镜海假面大歌剧院","镜海假面大歌剧院|镜海歌剧院|假面大剧院|假面歌剧院","v"],["ven_glass_island","ven_glass_island","维涅齐亚·炽窑星琉璃工坊岛","炽窑星琉璃|星琉璃岛|炽窑工坊","v"],["ven_silver_harbor","ven_silver_harbor","维涅齐亚·银雾西港","银雾西港|维涅齐亚.*西港","v"],["ven_horizon_tower","ven_horizon_tower","维涅齐亚·望彼岸巨灯塔","望彼岸巨灯塔|望彼岸灯塔|东岸远征栈桥|远征栈桥","v"],["ven_shadow_alley","ven_shadow_alley","维涅齐亚·锈铃水巷暗市","锈铃水巷|沉潮暗阁|鸦面会|黑天鹅暗礁|黑天鹅号|黑天鹅夜船","v"],["ven_canal_villa","ven_canal_villa","维涅齐亚·运河水阁与水上商馆","运河水阁|水上商馆|水阁私产","v"],["ven_sunken_ruins","ven_sunken_ruins","维涅齐亚·潮汐沉城水底遗迹","潮汐沉城|白玉水底遗迹|沉城遗迹|沉没古水城|海月珊瑚环礁|海月浅湾","v"],["ven_grand_canal","ven_grand_canal","维涅齐亚·黄金拱桥大运河","黄金拱桥|维涅齐亚|镜海白城|镜海自由群岛|大运河","v"],["est_baron_west","est_baron_west","晨露领·白石男爵庄园","晨露领|白石男爵庄园|白石男爵堡","h"],["est_viscount_mid","est_viscount_mid","银溪南岸·子爵商道庄园","银溪南岸|子爵商道庄园|狮心子爵堡","h"],["est_count_inner","est_count_inner","紫薇晴坡·伯爵大庄园","紫薇晴坡|伯爵大庄园|紫薇晴坡伯爵堡","h"],["est_holy_grant","est_holy_grant","白百合圣赐庄园","白百合圣赐庄园|白百合圣辉堡","h"],["est_holydk_fort","est_holydk_fort","圣焰龙堡大领","圣焰龙堡","d"],["est_freehold","est_freehold","灰风自由自治领·灰风自由寨","灰风自由寨|灰风自由自治领|灰风自由领","n"],["est_drg_cliff","est_drg_cliff","霜焰悬崖栖巢","霜焰悬崖栖巢|霜焰栖巢","d"],["est_drg_keep","est_drg_keep","赤曜秘窟龙堡","赤曜秘窟龙堡|赤曜龙堡","d"],["est_blood_manor","est_blood_manor","绯雾暗夜庄园·绯雾血堡","绯雾暗夜庄园|绯雾血堡|绯雾庄园","m"],["est_shop_mid","est_shop_mid","金穗微风商行","金穗微风商行","n"],["est_guild_cross","est_guild_cross","鎏金驼铃商行","鎏金驼铃商行","n"],["est_ship_sloop","est_ship_sloop","“星帆号”单桅武装快船","星帆号","s"],["est_ship_brig","est_ship_brig","“破浪号”双桅武装商船","破浪号","s"],["dg_mossmine","dg_mossmine","一阶·苔石狼嗥古矿窟","苔石狼嗥古矿窟|苔石矿窟|荒草狼穴|废弃苔藓矿洞|灰岩狼穴","n"],["dg_sluice","dg_sluice","二阶·潮蚀沉钟旧水闸","潮蚀沉钟旧水闸|沉钟旧闸|沉船旧闸|断塔毒蛛地窟","s"],["dg_sunspire","dg_sunspire","三阶·炽沙日轮太阳碑廊","炽沙日轮太阳碑廊|灼沙太阳碑廊|太阳碑廊|炽沙碑廊","d"],["dg_frostlair","dg_frostlair","四阶·冰脊古龙眠寒窟","冰脊古龙眠寒窟|冰脊古代龙眠秘窟|古龙眠寒窟|冰脊寒窟","d"],["dg_starabyss","dg_starabyss","五阶·太古星辉裂隙深渊","太古星辉裂隙深渊|星辉裂隙深渊|深渊裂隙地窟","c"],["abyss_canyon","abyss_canyon","深渊峡谷 · 堕落龙渊","深渊峡谷|极北深渊裂谷|堕落龙渊|诺克蒂娅的龙巢","d"],["und_prison","und_prison","铁棘塔B1潮汐水牢","铁棘塔.*水牢|潮汐水牢|B1.*水牢","h"],["bld_broken_spear","bld_broken_spear","罗布尔·断矛酒馆","断矛酒馆|断矛酒肆|罗布尔酒馆","n"],["bld_silver_bell","bld_silver_bell","圣都·银铃旅店","银铃旅店|“银铃”旅店","h"],["bld_broken_anchor","bld_broken_anchor","潮风港·断锚水手酒馆","断锚水手酒馆|断锚酒馆","s"],["bld_bridge_inn","bld_bridge_inn","银溪渡·桥头旅店","桥头旅店","h"],["bld_shadow_lounge","bld_shadow_lounge","夜宴王都·星月暗影酒廊","星月暗影酒廊|暗影集市酒廊|暗影酒廊","m"],["bld_royal_palace","bld_royal_palace","圣都·圣辉皇宫与蔷薇御花园","圣辉皇宫|蔷薇御花园","h"],["bld_grand_cathedral","bld_grand_cathedral","圣都·大圣堂中枢与白百合禁区","大圣堂|白百合禁区|圣母寝殿|白荆棘圣殿","h"],["bld_guild_hq","bld_guild_hq","圣都·冒险者协会总署(星盘母殿)","冒险者协会总署|星盘母殿|圣都冒险者协会","h"],["bld_magic_academy","bld_magic_academy","圣都·皇家魔导学院与星象魔导塔","皇家魔导学院|星象魔导塔|魔导学院","h"],["bld_maid_manor","bld_maid_manor","圣都·白石专属女仆公馆","白石专属女仆公馆|白石女仆公馆|白石女仆协会总馆|女仆公馆","h"],["bld_dew_contract","bld_dew_contract","圣都·晨露自愿契约所","晨露自愿契约所|晨露契约所","h"],["bld_auction_hall","bld_auction_hall","圣都·鎏金穹顶大拍卖行","鎏金穹顶|大拍卖行|皇家商会总行|万国金秤大道","h"],["bld_ironthorn_prison","bld_ironthorn_prison","圣都·铁棘塔海崖重刑狱","铁棘塔","h"],["bld_gwen_shop","bld_gwen_shop","学者巷·莓霜针线屋","莓霜针线屋|甜心裁缝铺","h"],["bld_rusty_key","bld_rusty_key","罗布尔·锈钥匙地下黑市","锈钥匙|罗布尔黑市|地下黑市","n"],["bld_dwarf_forge","bld_dwarf_forge","黑炉街·索林矮人锻造坊","矮人锻造坊|铜须铁匠铺|黑炉街","n"],["bld_palemoon_keep","bld_palemoon_keep","血雾带·苍月孤堡","苍月孤堡","m"],["bld_elf_throne","bld_elf_throne","翡翠林海·精灵树冠王庭","树冠王庭|银叶王座|精灵王庭|精灵王宫","e"],["bld_obsidian_throne","bld_obsidian_throne","黑曜魔宫·绯月王座厅","绯月王座厅|黑曜魔宫(?!·夜宴王都)","m"],["bld_molten_hall","bld_molten_hall","赤焰王庭·熔金殿堂","熔金殿堂|龙眠黑曜宫|玫瑰露台","d"],["und_sewer","und_sewer","圣都旧城排水道·古墓","地下排水道|旧城排水道|旧城区排水道|圣都排水道|沉钟暗市|旧日地下墓穴","h"],["und_crack","und_crack","黑暗森林地裂暗道","地裂暗道|黑曜地裂","m"],["und_blood","und_blood","绯雾暗渠秘道","绯雾暗渠|苍月秘道","m"],["und_drow","und_drow","幽暗地渊·黑曜蕈城","黑曜蕈城|幽暗地渊|暗月渊都|主母议会殿","m"],["und_temple","und_temple","沉没星辉神殿地下裂隙","沉没星辉神殿|星辉裂隙深渊|星辉祭坛","c"],["bld_bell_tree","bld_bell_tree","绯铃花海 · 听风铃树","听风铃树|听风古树|听风铃","n"],["bld_honey_gallery","bld_honey_gallery","绯铃花海 · 晒蜜玻璃廊","晒蜜玻璃廊|原木风栅|晒蜜廊","n"],["bld_salt_pavilion","bld_salt_pavilion","绯铃花海 · 岩盐石桌花亭","岩盐石桌花亭|岩盐花亭|石桌花亭","n"],["bld_bell_village","bld_bell_village","绯铃花海 · 花藤角魔木屋群","花藤角魔木屋|悬铃风车廊|角魔木屋","n"],["bell_meadow","bell_meadow","绯铃花海 · 晨露牧风原","绯铃花海|晨露牧风原|绯铃角魔聚落","n"],["bld_mirror_ice","bld_mirror_ice","寒镜雪洼 · 寒镜蓝冰台","寒镜蓝冰台|蓝冰台|镜面冰台","n"],["bld_snow_brewery","bld_snow_brewery","寒镜雪洼 · 霜米冰窟酒坊","霜米冰窟酒坊|冰窟酒坊|雪兔酿酒坊","n"],["bld_frost_rice","bld_frost_rice","寒镜雪洼 · 冰泉雪米梯田","冰泉雪米梯田|雪米梯田|雪米田","n"],["bld_rabbit_igloo","bld_rabbit_igloo","寒镜雪洼 · 毛皮雪屋群","雪兔毛皮雪屋|冰崖雪屋|雪兔雪屋","n"],["snow_rabbit_hollow","snow_rabbit_hollow","寒镜雪洼 · 霜米冰窟","寒镜雪洼|霜米冰窟|雪兔洼","n"],["bld_oak_dewhall","bld_oak_dewhall","铃兰荫林 · 巨橡树心集露厅","巨橡树心集露厅|树心集露厅|集露厅","e"],["bld_lily_moss","bld_lily_moss","铃兰荫林 · 铃兰晨露苔台","铃兰晨露苔台|晨露苔台|铃兰苔台","e"],["bld_pinecone_granary","bld_pinecone_granary","铃兰荫林 · 树顶松果储粮屋","树顶松果储粮屋|松果储粮屋|松果屋","e"],["bld_fairy_spring","bld_fairy_spring","铃兰荫林 · 萤火聚灵泉","萤火晨露聚灵泉|聚灵泉|花苞藤亭","e"],["lily_fairy_glade","lily_fairy_glade","铃兰荫林 · 橡果微光谷","铃兰荫林|橡果微光谷|妖精微光谷","e"],["amber_post","amber_post","风语长原 · 琥珀商道驿站","琥珀商道驿站|古巨石阵|琥珀驿站|风蚀巨石阵","n"],["sunken_temple","sunken_temple","风语长原 · 沉没星辉神殿遗迹","沉没星辉神殿遗迹|星辉神殿遗迹|星辉遗迹","n"],["wheat_bridge","wheat_bridge","风语长原 · 麦穗岗与断桥村","麦穗岗|断桥村","h"],["ash_outpost","ash_outpost","风语长原 · 灰烬营与蚀月哨","灰烬营|蚀月哨","m"],["moonlight_altar","moonlight_altar","翡翠林海 · 月光祭坛与生命泉眼","月光祭坛|生命泉眼|精灵圣泉","e"],["sigh_outpost","sigh_outpost","翡翠林海 · 叹息古林巡逻哨所","叹息古林|叹息巡逻哨所|精灵巡逻哨所","e"],["glow_flower_valley","glow_flower_valley","翡翠高原 · 荧光花谷","荧光花谷|星露花亭|月华共鸣灵池","e"],["mist_deer_valley","mist_deer_valley","翡翠高原 · 雾隐鹿谷","雾隐鹿谷|百草雾屋|苔藓茸角工坊|灵泉暖浴池","e"],["hot_spring_drg","hot_spring_drg","极北龙域 · 炽泉栖谷","炽泉栖谷|龙翼温泉镇|巨龙熔泉","d"],["rotbone_hills","rotbone_hills","荒野 · 腐骨地穴与灰岩丘陵","腐骨地穴|灰岩丘陵营地|灰岩丘陵","m"],["harpy_cliff","harpy_cliff","魔境东缘 · 风啸云崖与羽冠悬巢","风啸云崖|羽冠悬巢","n"],["slime_cavern","slime_cavern","无垠大平原地下 · 虹光钟乳溶洞","虹光钟乳溶洞|凝胶秘沼","m"],["dream_abyss","dream_abyss","永夜魔境 · 裂梦迷渊","裂梦迷渊","m"],["purple_mist_valley","purple_mist_valley","永夜魔境 · 紫雾幻谷与魅影庄园","紫雾幻谷|魅影庄园|夜昙幻梦汤屋","m"],["bone_wastes","bone_wastes","永夜魔境 · 永眠骸骨荒原与冥府骨殿","永眠骸骨荒原|冥府骨殿|骸骨荒原","m"],["bld_dawn_plaza","bld_dawn_plaza","圣都 · 青铜钟楼与晨曦广场","晨曦广场|青铜钟楼|白荆棘圣像","h"],["bld_healing_house","bld_healing_house","圣都 · 圣都施疗院","圣都施疗院|白百合救济院|施疗院","h"],["bld_inquisition","bld_inquisition","圣都 · 异端审问庭驻所","异端审问庭驻所|审问庭驻所|抑魔黑曜地牢","h"],["bld_goldscale_hq","bld_goldscale_hq","圣都 · 万国金秤大道与皇家商会总行","万国金秤大道|皇家商会总行|金秤大道","h"],["bld_knight_arena","bld_knight_arena","圣都 · 圣银骑士团演武场","圣银骑士团演武场|圣银演武场|骑士团校场","h"],["bld_grand_theater","bld_grand_theater","圣都 · 圣火湾大剧场","圣火湾大剧场|圣火大剧场","h"],["bld_royal_library","bld_royal_library","圣都 · 皇家大图书馆","皇家大图书馆|绯红丝绒夜宴沙龙|白石执事行会","h"],["bld_sunken_market","bld_sunken_market","圣都 · 下城沉钟暗市","沉钟暗市","h"],["bld_iron_shackle","bld_iron_shackle","罗布尔 · 南门泥街与“铁枷”奴隶场","铁枷奴隶场|南门泥街|铁枷商会|奴隶场","n"],["bld_robul_guild","bld_robul_guild","罗布尔 · 冒险者协会大厅","罗布尔冒险者协会|罗布尔协会|边境协会大厅","n"],["bld_graystone_market","bld_graystone_market","罗布尔 · 灰石百族杂货市","灰石百族杂货市|灰石杂货市|百族杂货市","n"],["bld_goldwheat_inn","bld_goldwheat_inn","橡木开拓镇 · “金麦穗”酒馆与早市","金麦穗酒馆|金麦穗|橡木早市","h"],["bld_drg_forge","bld_drg_forge","龙脊王城 · 火山地热锻造坊","地热锻造坊|万翼栖廊|龙脊锻坊|鎏金宝窟鉴赏行","d"],["bld_shadow_alchemy","bld_shadow_alchemy","夜宴王都 · 暗影炼金工坊","暗影炼金工坊","m"],["bld_mirage_tower","bld_mirage_tower","绯砂绿洲 · 千帆沙港与赤狐幻蜃楼","赤狐幻蜃楼|幻蜃楼","n"],["bld_core_anvil","bld_core_anvil","铁砧堡 · 地心天砧大熔炉","地心天砧|大熔炉","n"],["bld_star_library","bld_star_library","阿卡迪亚 · 星辉大书库","星辉大书库|星辉秘塔书库","n"],["bld_gear_wheel","bld_gear_wheel","科洛诺斯 · 星轨巨轮工坊","星轨巨轮","n"],["bld_alchemy_spire","bld_alchemy_spire","奥蕾莉亚 · 琉璃炼金圣塔","琉璃炼金圣塔|琉璃圣塔","h"],["bld_velvet_loom","bld_velvet_loom","维尔薇特 · 银梭纺都华服圣殿","华服圣殿|银梭纺都华服圣殿","h"],["bld_azure_feast","bld_azure_feast","蔚蓝港 · 东海饕餮渔火大食街","饕餮渔火|东海大食街|蔚蓝食街","s"],["bld_star_sanctum","bld_star_sanctum","星陨悬庭 · 星母圣殿内殿与母池","星母圣殿内殿|星辉母池|星穹王座","c"],["wonder_cathedral","wonder_cathedral","奇观 · 白百合星辉大圣堂","白百合星辉大圣堂","h"],["wonder_council","wonder_council","奇观 · 万族议会穹顶","万族议会穹顶","n"],["wonder_lighthouse","wonder_lighthouse","奇观 · 太古海神灯塔","太古海神灯塔","s"],["wonder_dragonhall","wonder_dragonhall","奇观 · 赤曜星辰龙殿","赤曜星辰龙殿","d"],["wonder_goldtower","wonder_goldtower","奇观 · 金秤圣贸总塔","金秤圣贸总塔","h"],["wonder_starship","wonder_starship","奇观 · 太古星帆旗舰核心","太古星帆核心|太古星帆旗舰","s"],["wonder_bloodtemple","wonder_bloodtemple","奇观 · 永夜绯月圣殿","永夜绯月圣殿","m"],["est_npc_ironoak","est_npc_ironoak","铁橡男爵庄园（加雷斯领）","铁橡男爵庄园|铁橡石堡","h"],["est_npc_crystal","est_npc_crystal","琉璃泉伯爵庄园（艾薇琳领）","琉璃泉伯爵庄园|琉璃泉庄园","h"],["est_npc_goldwheat","est_npc_goldwheat","金穗白玉公爵堡领（格温多琳领）","金穗白玉公爵堡|金穗白玉堡","h"],["est_npc_blackreef","est_npc_blackreef","黑礁海崖侯爵庄园（卡珊德拉领）","黑礁海崖侯爵庄园|黑礁海崖庄园","h"],["est_npc_eveningwine","est_npc_eveningwine","月光晚风子爵庄园（艾莉诺领）","月光晚风子爵庄园|月光晚风庄园","h"],["est_npc_silverbridge","est_npc_silverbridge","银桥伯爵河谷堡（洛兰领）","银桥伯爵河谷堡|银桥河谷堡","h"],["est_npc_whitelaw","est_npc_whitelaw","白石天平庄园（奥古斯都领）","白石天平庄园","h"],["est_npc_blackthorn","est_npc_blackthorn","黑荆棘巡礼庄园（薇薇安领）","黑荆棘巡礼庄园|圣银黑荆棘小堡","h"],["est_npc_whitedew","est_npc_whitedew","白露百合圣庄（赛西莉亚领）","白露百合圣庄","h"],["est_npc_whitelion","est_npc_whitelion","白狮曙光堡庄（克蕾雅领）","白狮曙光堡庄|白狮曙光堡","h"],["est_npc_dawnwind","est_npc_dawnwind","晨风羽箭猎庄（洛琳领）","晨风羽箭猎庄","h"],["est_npc_moonpigeon","est_npc_moonpigeon","月影白鸽小筑（赛琳领）","月影白鸽小筑","h"],["est_npc_goldstar","est_npc_goldstar","曜金星辉庄园（索菲亚领）","曜金星辉庄园","h"],["est_npc_quietbell","est_npc_quietbell","静铃符文小庄（诺拉领）","静铃符文小庄","h"],["sky_halo","holy_cap","白荆棘天穹光环","白荆棘天穹光环|天穹光环","c"],["sky_rift","rift_lake","界隙高空时空裂缝","界隙高空|时空裂缝|时空裂隙|裂隙天瀑","c"],["sky_fall","sky_fall","悬空天瀑·虹环灵池","悬空天瀑|虹环灵池","c"],["sky_thermal","sky_thermal","龙域地热升流航道","地热升流|升流航道","c"],["sky_keep","cloud_keep","断云赤棘空堡(空坪)","断云赤棘空堡[^\\n]*空坪|断云空堡[^\\n]*空坪|空坪","c"],["sky_sat","sky_sat","七浮岩·云牧草甸","七浮岩|云牧草甸|云雾暖泉|星辉矿簇|太古禁殿","c"],["sea_fogreef","sea_fogreef","沉雾黑礁湾","沉雾黑礁湾|黑礁湾|雾锚暗坞","s"],["sea_wreck","sea_wreck","迷雾沉船坟场","迷雾沉船坟场|沉船坟场","s"],["sea_atoll","sea_atoll","星陨环礁","星陨环礁","s"],["sea_crimson","sea_crimson","赤礁自由港","赤礁自由港|碎礁黑港|碎礁深海沟|东海暗礁带","s"],["sea_brokenanchor","sea_brokenanchor","断锚流放岛","断锚流放岛|流放岛|黑旗议会|血潮角斗场","s"],["sea_tidewhisper","sea_tidewhisper","潮歌雾礁市","潮歌雾礁市|雾礁市|海渊浮市|潮汐暗拍亭","s"],["sea_sailbay","sea_sailbay","风帆荒湾（自由建港锚地）","风帆荒湾|风帆湾|荒湾木栈","n"],["sea_mermaid","sea_mermaid","海底人鱼宫殿","海底人鱼宫殿|人鱼宫殿|千丈光珊瑚塔","s"],["amber_wine","amber_wine","晚风谷·琥珀酿酒镇","琥珀酿酒镇|琥珀酿酒|晚风谷酿酒","h"],["whitedew_abbey","whitedew_abbey","白露溪·圣泉修道院镇","圣泉修道院镇|白露溪|圣泉修道院|白露百合","h"],["birch_farm","birch_farm","白桦农庄·溪谷伐木村","白桦农庄|溪谷伐木村|外围村落带","h"],["herb_village","herb_village","百草坡·药香村","百草坡|药香村","h"],["lily_valley","lily_valley","三叶草谷·铃兰村","三叶草谷|铃兰村","h"],["windmill_town","windmill_town","云絮原·风车牧羊镇","云絮原|风车牧羊镇|牧羊镇","h"],["coldpine","coldpine","寒松堡·矿冶镇","寒松堡|矿冶镇","h"],["mistpine","mistpine","雾松里·温泉驿镇","雾松里|温泉驿镇|雾松","h"],["starfall_mine","starfall_mine","落星矿镇·辉石谷","落星矿镇|辉石谷","h"],["sea_azure","azure_port","蔚蓝港·鲜鳞湾","蔚蓝港[·•]鲜鳞湾","h"],["freshscale","freshscale","鲜鳞湾·渔火村","鲜鳞湾|渔火村|白沙赶海村","h"],["seabuckthorn","seabuckthorn","沙棘驿·驼铃镇","沙棘驿|驼铃镇","h"],["holy_cap","holy_cap","圣都·圣辉城","圣都|圣辉城|圣城|白石之都|圣辉皇宫|蔷薇御花园|圣都皇宫|大圣堂|圣母寝殿|白百合禁区|白百合|圣银骑士团|白荆棘圣殿|圣都演武场|圣辉演武场|皇宫演武场|圣裔|内寝殿|晨曦广场|青铜钟楼|红瓦平民坊|钟声里|圣火港|圣火湾|晨露集市|晨露百货|金鸢尾|学者巷|常春藤|白石市政厅|高等法院|白石女仆公馆|白石专属女仆公馆|女仆公馆|白石执事行会|执事行会|晨露契约所|晨露自愿契约所|施疗院|救济院|收容所|慈幼|审问庭|督查院|巡查司|银铃旅店|白石工坊街|铁棘塔|金秤大道|皇家商会|铸币局|大拍卖行|皇家魔导|魔导学院|魔导塔|圣都大图书馆|皇家大图书馆|绯红丝绒|假面沙龙|官署|检控司|度支司|典仪院|审计署|白石天平|黑荆棘|月影白鸽|静铃符文|圣银蔷薇|圣枪白石|协会总署|星盘母殿|审判石碑|圣都内城|圣辉内城|圣都中城|圣辉中城|圣都下城|圣辉下城|圣都外环|圣辉外环","h"],["oak_town","oak_town","橡木开拓镇","橡木开拓镇|橡木|西境边防|橡木边防|金麦穗|老兵铁匠铺|铁橡男爵|铁橡庄园|铁橡堡|晨风羽箭|羽箭猎庄|青石镇边|晨露领|白石男爵堡|西境开拓带","h"],["root_market","root_market","树根集市·雾隐鹿谷","树根集市|雾隐鹿谷|灵泉林地|鹿谷|百草雾屋|灵泉暖浴池|浣纱溪|茸角工坊|苔藓茸角|古桦篝火坪|雾幕守望哨塔|静谧鹿角林|鹿角林|叹息古林|荧光花谷|星露花亭|月华共鸣","e"],["blood_castle","blood_castle","绯月古堡·紫雾幻谷","绯月古堡|苍月孤堡|绯雾血堡|绯雾庄园|绯雾暗夜庄园|紫雾幻谷|魅影庄园|裂梦迷渊|梦晶断崖|血雾带|夜昙梦雾|夜昙幻梦|夜昙汤屋|梦舞剧场|调香阁|紫晶温巢|血族古堡","m"],["bell_city","bell_city","晨钟城·晚风谷","晨钟城|金穗原|晚风谷|金穗庄园|金穗白玉|金穗堡|公爵堡|月光晚风|月光葡萄|紫薇晴坡|伯爵堡|内环腹地","h"],["centaur_plain","centaur_plain","苍风圣原","苍风圣原|奔雷古高原|万蹄风环都|风息圣泉|千矛竞速|鞍铠圣坊|琥珀商道|风语长原|无垠大平原|麦穗岗|断桥村|古巨石阵|虹光钟乳溶洞|凝胶秘沼|灰岩丘陵|灰岩营地","n"],["aurelia","aurelia","奥蕾莉亚","奥蕾莉亚|琉璃泉城|琉璃泉|百草谷|琉璃药香|药香女仆|炼金公会|炼金之都|琉璃庄园|琉璃堡|曜金星辉|曜金庄园","h"],["dark_palace","dark_palace","黑曜魔宫·夜宴王都","黑曜魔宫|夜宴王都|暗影集市|绯月王座厅|断剑禁塔|暗影炼金|深渊魔导|夜宴暗影斗技场|鬼火赌坊|魔境夜巷|魔王宫|魔族王都","m"],["frostiron","frostiron","霜铁要塞","霜铁要塞|北线长城|驯龙高塔|白狮曙光|霜铁镇北|龙骑停机坪|飞龙高塔|北境防线|霜铁","h"],["world_tree","world_tree","世界神树·翡翠林海","世界神树|翡翠林海|树冠王庭|银叶王座|月光祭坛|生命泉眼|精灵圣泉|翡翠高原|精灵王国|银蜜采花村|星露织风|古树回音","e"],["snake_valley","snake_valley","盘蛇温泉谷·骸骨荒原","盘蛇温泉谷|硫磺暖沼|暖沼|草药岩棚|黑曜哨崖|暖泉浅池|永眠骸骨荒原|骸骨荒原|冥府骨殿|乱葬岗|死灵禁区","m"],["star_well","star_well","星月古井驿（赤狐夜行水驿）","星月古井驿|星月古井|古井驿|沙海观星驿","n"],["redrock_lion","redrock_lion","红岩狮垒·烈阳石村","红岩狮垒|烈阳石村|狮裔部落","n"],["amber_salt","amber_salt","琥珀盐泉村（盐泉海陆聚落）","琥珀盐泉村|琥珀盐泉|盐泉村","n"],["bone_gorge","bone_gorge","枯骨沙峡·沙盗黑市营","枯骨沙峡|沙盗黑市营|沙盗黑市|流沙黑市","n"],["crimson_desert","crimson_desert","赤沙大荒漠·绯砂绿洲","赤沙大荒漠|鎏金沙海|绯砂绿洲|幻蜃楼|烈阳砺刃场|烈阳斗技场|千帆沙港|绯砂夜市","n"],["twilight_pass","twilight_pass","暮色峡谷·风啸云崖","暮色峡谷|魔狼营地|风啸云崖|羽冠悬巢|暖羽织巢|云海晒果|风铃空中邮站|暮色狼骨街|灰烬营|蚀月哨","m"],["sky_court","sky_court","星陨悬庭·星母圣殿","星陨悬庭|浮空列岛|浮空岛|星母圣殿|星辉白玉城|断云检戒台|云幕星障|观星书库|星茶露台|星辉母池","c"],["robul","robul","罗布尔","罗布尔|断矛|黑炉街|锈钥匙|铁枷|南门泥街|灰石百族杂货市|百族杂货市|金秤百族货栈|铜须铁匠铺","n"],["dragon_city","dragon_city","龙脊王城","龙脊王城|地热锻造坊|炽泉栖谷|万翼栖廊|巨龙熔泉|鎏金宝窟|宝窟鉴赏行|龙脊外市|龙翼温泉镇","d"],["silverfrost","silverfrost","银霜镇","银霜镇|凛冬圣脊|寒风孤崖|磐岩矿营|雪狐冰晶工坊|雪山温泉驿|磐岩热酒窟|寒带商镇|银霜","n"],["mirror_lake","mirror_lake","天镜圣湖·银溪渡","天镜圣湖|银溪渡|银溪|银波行旅|银桥伯爵|银桥河谷堡|银桥堡|桥头旅店","h"],["dark_forest","dark_forest","黑暗森林·蛛网宫","黑暗森林|蛛网巢穴|蛛网织命|腐骨地穴|菌灯夜茶|吊篮集市|银丝织造|千丝树冠|暗夜密林","m"],["red_court","red_court","赤焰王庭","赤焰王庭|熔金殿堂|龙眠黑曜宫|火山熔岩带|玫瑰露台|蒂娜皇室|雷炎熔岩裂谷|极北荒崖","d"],["chronos","chronos","科洛诺斯","科洛诺斯|齿轮重镇|辉石深层矿道|蘑菇烤窑|发条城|技师之都","n"],["velvet","velvet","维尔薇特","维尔薇特|银梭纺都|银梭礼仪|银梭大道|裁缝之都","h"],["snow_post","snow_post","雪线哨站","雪线哨站|黑曜堡垒|碎石谷|冻原霜火|霜焰悬崖栖巢|极北雪线南崖","d"],["frost_dome","frost_dome","霜花暖穹","霜花暖穹|极光玻璃村|幼龙托育苑|白龙酿酒花房|白龙家园","d"],["ice_canyon","ice_canyon","冰晶峡谷","冰晶峡谷|极光结界塔|冰晶矿脉|冰晶矿洞|白龙领|极夜冰雷秘谷","d"],["silveranchor","silveranchor","银锚湾","银锚湾|海务总署|百船坞|海风女仆分署|银锚船坞|远洋母港","h"],["rift_lake","rift_lake","界隙天坠湖","界隙天坠湖|天坠湖|无源星湖|裂穹之镜|悬空裂隙天瀑","c"],["arcadia","arcadia","阿卡迪亚","阿卡迪亚|星辉秘塔|附魔之都|铭文公会|星辉大书库","n"],["moonhook","moonhook","月钩岬","月钩岬|垂钓港镇|百竿栈桥|海盐鱼汤馆|海钓公会","h"],["warcry","warcry","战歌原野","战歌原野|霜蹄部落|断崖废堡|战歌角斗场|霜蹄","n"],["tidewind","tidewind","潮风港","潮风港|海鸥湾|潮风海风|断锚水手|靖波海湾","h"],["azure_port","azure_port","蔚蓝港","蔚蓝港|料理之都|美食家公会|美食公会|蔚蓝","h"],["cloud_keep","cloud_keep","断云赤棘空堡","断云赤棘空堡|断云空堡|赤棘空堡|裂云峰","h"],["starbay_main","starbay_main","碎星海湾·人鱼海域入口","碎星海湾|人鱼海域|星光浅湾|珊瑚浅湾","s"],["dragon_nest","dragon_nest","炽光龙巢","炽光龙巢|陨星孵育谷|龙巢暖崖|龙巢","d"],["whitestone","whitestone","白石关","白石关|扼喉要塞|入京关隘|帝国海关","h"],["thunder_step","thunder_step","雷鸣岩阶","雷鸣岩阶|暴风豪饮营|龙脊斗技坑","d"],["anvil","anvil","铁砧堡","铁砧堡|锻造之都|地心天砧|铁砧","n"],["dragon_cliff","dragon_cliff","陨龙圣崖","陨龙圣崖|龙语石碑林|太古龙语","d"],["sea_tidewind","tidewind","潮风港军港","潮风港|海鸥湾","h"],["sea_starbay","starbay_main","碎星海湾","碎星海湾","s"],["sea_anchor","silveranchor","银锚湾远洋母港","银锚湾","h"],["sea_moon","moonhook","月钩岬海钓浅海","月钩岬","h"]];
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
var _ELD_VEN_LOC_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@2a4d5ac23ecd63572a09b015742de4a6f4f7e945/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@2a4d5ac23ecd63572a09b015742de4a6f4f7e945/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@2a4d5ac23ecd63572a09b015742de4a6f4f7e945/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/2a4d5ac23ecd63572a09b015742de4a6f4f7e945/locations/'
];
var _ELD_VEN_LOC_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["ven_grand_canal","ven_doge_plaza","ven_auction_house","ven_opera_house","ven_glass_island","ven_silver_harbor","ven_horizon_tower","ven_shadow_alley","ven_canal_villa","ven_sunken_ruins"]);
var _ELD_V710_LOC_COMMIT='cdd703f58eddc1ed4c628d6ab652cbe2c939c0ea';
var _ELD_V720_LOC_COMMIT='c8964200d64d21ce4faae2969c6fbe6b3f395947';
topWin.__eldV720LocReady=!!_ELD_V720_LOC_COMMIT;
var _ELD_V720_LOC_BASES=_ELD_V720_LOC_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V720_LOC_COMMIT+'/locations/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V720_LOC_COMMIT+'/locations/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V720_LOC_COMMIT+'/locations/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/'+_ELD_V720_LOC_COMMIT+'/locations/']:[];
var _ELD_V720_LOC_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["inf_crimson_palace","inf_ash_citadel","inf_ashen_ferry","inf_crimson_spores","inf_gray_mycelium","inf_obsidian_gate","inf_basalt_abyss","inf_starfall_wastes","inf_magma_sea","inf_blood_bazaar","bld_inf_arena","bld_inf_bathhouse","bld_inf_ledger_hall","est_inf_manor"]);
var _ELD_V720_NIGHT_SET=_ELD_V720_LOC_SET;
var _ELD_V720_FEST_BASES=_ELD_V720_LOC_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V720_LOC_COMMIT+'/locations_fest/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V720_LOC_COMMIT+'/locations_fest/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V720_LOC_COMMIT+'/locations_fest/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/'+_ELD_V720_LOC_COMMIT+'/locations_fest/']:[];
var _ELD_V720_FEST_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["fest_inf_lanterns","fest_inf_bloodfeast","fest_inf_sporenight"]);
topWin.__eldV710LocReady=!!_ELD_V710_LOC_COMMIT;
var _ELD_V710_LOC_BASES=_ELD_V710_LOC_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V710_LOC_COMMIT+'/locations/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V710_LOC_COMMIT+'/locations/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V710_LOC_COMMIT+'/locations/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/'+_ELD_V710_LOC_COMMIT+'/locations/']:[];
var _ELD_V710_LOC_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["w_eldran","w_fogbelt","w_venizia","w_eastfog","ven_blackswan_reef","ven_jelly_atoll","dg_bloodcrypt","dg_goldtomb","dg_abyssal_trench","dg_celestial_vault","wonder_abyssalthrone","bld_star_well_obs","bld_lion_forge","bld_salt_baths","bld_bone_tavern","sky_halo","sky_rift","sea_anchor","sea_starbay","est_lair_cave","est_lair_citadel"]);
var _ELD_V710_NIGHT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["w_eldran","w_fogbelt","w_venizia","w_eastfog","ven_blackswan_reef","ven_jelly_atoll","wonder_abyssalthrone","bld_star_well_obs","bld_lion_forge","bld_salt_baths","bld_bone_tavern","sky_halo","sky_rift","sea_anchor","sea_starbay","est_lair_cave","est_lair_citadel"]);
var _ELD_V710_FALLBACK={"ven_blackswan_reef":"ven_shadow_alley","ven_jelly_atoll":"ven_sunken_ruins","dg_bloodcrypt":"blood_castle","dg_goldtomb":"dg_sunspire","dg_abyssal_trench":"sea_atoll","dg_celestial_vault":"sky_rift","wonder_abyssalthrone":"abyss_canyon","bld_star_well_obs":"star_well","bld_lion_forge":"redrock_lion","bld_salt_baths":"amber_salt","bld_bone_tavern":"bone_gorge","sky_halo":"holy_cap","sky_rift":"rift_lake","sea_anchor":"silveranchor","sea_starbay":"starbay_main","est_lair_cave":"rotbone_hills","est_lair_citadel":"abyss_canyon"};
var _ELD_FEST4_BASES=_ELD_V710_LOC_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V710_LOC_COMMIT+'/locations_fest/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V710_LOC_COMMIT+'/locations_fest/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V710_LOC_COMMIT+'/locations_fest/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/'+_ELD_V710_LOC_COMMIT+'/locations_fest/']:[];
var _ELD_FEST4_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["fest_ven_carnival","fest_ven_marriage","fest_ven_lantern","fest_desert_fire","fest_desert_spring","fest_deer_lantern","fest_elf_spring"]);
var _ELD_SHOP_LOC_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5a960ab1bdcb6423247672e070c66232a6a48a51/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5a960ab1bdcb6423247672e070c66232a6a48a51/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5a960ab1bdcb6423247672e070c66232a6a48a51/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-3/5a960ab1bdcb6423247672e070c66232a6a48a51/locations/'
];
var _ELD_SHOP_LOC_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["shop_smith", "shop_alch", "shop_cafe", "shop_lux", "shop_mount", "shop_pawn"]);
var _ELD_NIGHT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["amber_post", "ash_outpost", "bell_meadow", "bld_alchemy_spire", "bld_azure_feast", "bld_bell_tree", "bld_bell_village", "bld_core_anvil", "bld_dawn_plaza", "bld_drg_forge", "bld_fairy_spring", "bld_frost_rice", "bld_gear_wheel", "bld_goldscale_hq", "bld_goldwheat_inn", "bld_grand_theater", "bld_graystone_market", "bld_healing_house", "bld_honey_gallery", "bld_inquisition", "bld_iron_shackle", "bld_knight_arena", "bld_lily_moss", "bld_mirage_tower", "bld_mirror_ice", "bld_oak_dewhall", "bld_pinecone_granary", "bld_rabbit_igloo", "bld_robul_guild", "bld_royal_library", "bld_salt_pavilion", "bld_snow_brewery", "bld_star_library", "bld_star_sanctum", "bld_velvet_loom", "est_npc_blackreef", "est_npc_blackthorn", "est_npc_crystal", "est_npc_dawnwind", "est_npc_eveningwine", "est_npc_goldstar", "est_npc_goldwheat", "est_npc_ironoak", "est_npc_moonpigeon", "est_npc_quietbell", "est_npc_silverbridge", "est_npc_whitedew", "est_npc_whitelaw", "est_npc_whitelion", "glow_flower_valley", "harpy_cliff", "hot_spring_drg", "lily_fairy_glade", "mist_deer_valley", "moonlight_altar", "rotbone_hills", "sigh_outpost", "snow_rabbit_hollow", "sunken_temple", "wheat_bridge", "wonder_cathedral", "wonder_council", "wonder_dragonhall", "wonder_goldtower", "wonder_lighthouse", "wonder_starship","shop_smith", "shop_alch", "shop_cafe", "shop_lux", "shop_mount", "shop_pawn","star_well", "redrock_lion", "amber_salt", "bone_gorge", "est_baron_west", "est_viscount_mid", "est_count_inner", "est_holy_grant", "est_holydk_fort", "est_freehold", "est_drg_cliff", "est_drg_keep", "est_shop_mid", "est_guild_cross", "est_ship_sloop", "est_ship_brig","holy_cap","robul","oak_town","mirror_lake","bell_city","aurelia","arcadia","chronos","velvet","anvil","azure_port","freshscale","tidewind","moonhook","silveranchor","frostiron","silverfrost","dragon_city","crimson_desert","starbay_main","ice_canyon","frost_dome","dragon_nest","dragon_cliff","snow_post","thunder_step","red_court","cloud_keep","whitestone","amber_wine","whitedew_abbey","herb_village","lily_valley","windmill_town","seabuckthorn","coldpine","mistpine","starfall_mine","birch_farm","warcry","centaur_plain","rift_lake","world_tree","root_market","snake_valley","sky_court","sky_sat","sky_fall","sky_thermal","sea_crimson","sea_wreck","sea_atoll","sea_fogreef","sea_brokenanchor","sea_tidewhisper","sea_sailbay","bld_royal_palace","bld_grand_cathedral","bld_guild_hq","bld_magic_academy","bld_maid_manor","bld_dew_contract","bld_auction_hall","bld_ironthorn_prison","bld_gwen_shop","bld_silver_bell","bld_broken_spear","bld_dwarf_forge","bld_rusty_key","bld_broken_anchor","bld_bridge_inn","bld_obsidian_throne","bld_shadow_lounge","bld_palemoon_keep","bld_elf_throne","bld_molten_hall","ven_grand_canal","ven_doge_plaza","ven_auction_house","ven_opera_house","ven_glass_island","ven_silver_harbor","ven_horizon_tower","ven_shadow_alley","ven_canal_villa","ven_sunken_ruins"]);
var _ELD_PARENT_BLDS={"holy_cap":{"n":"圣都·圣辉城","f":"h","b":[["bld_royal_palace","👑","圣辉皇宫"],["bld_grand_cathedral","⛪","大圣堂中枢"],["bld_guild_hq","⚔️","协会总署"],["bld_magic_academy","🔮","魔导学院"],["bld_maid_manor","🫖","女仆公馆"],["bld_dew_contract","📜","晨露契约所"],["bld_auction_hall","⚖️","鎏金拍卖行"],["bld_ironthorn_prison","⛓️","铁棘塔"],["bld_gwen_shop","🍰","莓霜针线屋"],["bld_silver_bell","🔔","银铃旅店"],["est_holy_grant","✨","白百合圣赐庄园"],["bld_dawn_plaza","🔔","晨曦广场"],["bld_healing_house","🏥","圣都施疗院"],["bld_inquisition","⚖️","审问庭驻所"],["bld_goldscale_hq","💰","金秤大道总行"],["bld_knight_arena","🛡️","圣银演武场"],["bld_grand_theater","🎭","圣火湾大剧场"],["bld_royal_library","📚","皇家大图书馆"],["bld_sunken_market","🕳️","沉钟暗市"],["est_npc_blackthorn","🖤","黑荆棘巡礼庄园"],["est_npc_whitelaw","⚖️","白石天平庄园"],["est_npc_moonpigeon","🕊️","月影白鸽小筑"],["est_npc_quietbell","🎐","静铃符文小庄"],["est_npc_blackreef","🌊","黑礁海崖庄园"]]},"robul":{"n":"罗布尔","f":"n","b":[["bld_broken_spear","🍺","断矛酒馆"],["bld_dwarf_forge","⚒️","矮人锻造坊"],["bld_rusty_key","🗝️","锈钥匙黑市"],["est_freehold","🏕️","灰风自由寨"],["est_guild_cross","💰","鎏金驼铃商行"],["bld_iron_shackle","⛓️","铁枷奴隶场"],["bld_robul_guild","⚔️","罗布尔协会"],["bld_graystone_market","🧺","灰石百族杂货市"]]},"tidewind":{"n":"潮风港","f":"s","b":[["bld_broken_anchor","⚓","断锚酒馆"]]},"mirror_lake":{"n":"天镜圣湖·银溪渡","f":"h","b":[["bld_bridge_inn","🌉","桥头旅店"],["est_viscount_mid","🏰","银溪子爵庄园"],["est_shop_mid","⚖️","金穗微风商行"],["est_npc_silverbridge","🌉","银桥伯爵河谷堡"]]},"dark_palace":{"n":"黑曜魔宫·夜宴王都","f":"m","b":[["bld_obsidian_throne","👑","绯月王座厅"],["bld_shadow_lounge","🍸","暗影酒廊"],["bld_shadow_alchemy","🧪","暗影炼金坊"]]},"blood_castle":{"n":"绯月古堡·紫雾幻谷","f":"m","b":[["bld_palemoon_keep","🌙","苍月孤堡"],["est_blood_manor","🦇","绯雾暗夜血堡"]]},"world_tree":{"n":"世界神树·翡翠林海","f":"e","b":[["bld_elf_throne","🌿","树冠王庭"]]},"red_court":{"n":"赤焰王庭","f":"d","b":[["bld_molten_hall","🔥","熔金殿堂"]]},"oak_town":{"n":"橡木开拓镇","f":"h","b":[["est_baron_west","🏰","晨露男爵庄园"],["bld_goldwheat_inn","🍺","金麦穗酒馆"],["est_npc_ironoak","🛡️","铁橡男爵庄园"],["est_npc_dawnwind","🏹","晨风羽箭猎庄"]]},"bell_city":{"n":"晨钟城·晚风谷","f":"h","b":[["est_count_inner","👑","紫薇伯爵庄园"],["est_npc_goldwheat","👑","金穗白玉公爵堡"],["est_npc_eveningwine","🍇","月光晚风庄园"]]},"frostiron":{"n":"霜铁要塞","f":"h","b":[["est_holydk_fort","🐉","圣焰龙堡大领"],["est_npc_whitelion","🦁","白狮曙光堡庄"]]},"snow_post":{"n":"雪线哨站","f":"d","b":[["est_drg_cliff","🐉","霜焰悬崖栖巢"]]},"dragon_city":{"n":"龙脊王城","f":"d","b":[["est_drg_keep","🐉","赤曜秘窟龙堡"],["bld_drg_forge","🔥","地热锻造坊"]]},"silveranchor":{"n":"银锚湾","f":"s","b":[["est_ship_sloop","⚓","星帆号快船"],["est_ship_brig","⚓","破浪号商船"]]},"crimson_desert":{"n":"绯砂绿洲","f":"n","b":[["bld_mirage_tower","🏮","赤狐幻蜃楼"]]},"anvil":{"n":"铁砧堡","f":"n","b":[["bld_core_anvil","⚒️","地心天砧大熔炉"]]},"arcadia":{"n":"阿卡迪亚","f":"n","b":[["bld_star_library","✨","星辉大书库"]]},"chronos":{"n":"科洛诺斯","f":"n","b":[["bld_gear_wheel","⚙️","星轨巨轮工坊"]]},"aurelia":{"n":"奥蕾莉亚","f":"h","b":[["bld_alchemy_spire","🧪","琉璃炼金圣塔"],["est_npc_crystal","💎","琉璃泉庄园"],["est_npc_goldstar","🌟","曜金星辉庄园"]]},"velvet":{"n":"维尔薇特","f":"h","b":[["bld_velvet_loom","🧵","华服圣殿"]]},"azure_port":{"n":"蔚蓝港","f":"s","b":[["bld_azure_feast","🍢","饕餮渔火食街"]]},"sky_court":{"n":"星陨悬庭","f":"c","b":[["bld_star_sanctum","🌌","星母圣殿内殿"]]},"whitedew_abbey":{"n":"白露溪·修道院","f":"h","b":[["est_npc_whitedew","🤍","白露百合圣庄"]]},"bell_meadow":{"n":"绯铃花海 · 晨露牧风原","f":"n","b":[["bld_bell_tree","🔔","听风铃树"],["bld_honey_gallery","🍯","晒蜜玻璃廊"],["bld_salt_pavilion","🧂","岩盐石桌花亭"],["bld_bell_village","🏡","花藤角魔木屋"]]},"snow_rabbit_hollow":{"n":"寒镜雪洼 · 霜米冰窟","f":"n","b":[["bld_mirror_ice","🧊","寒镜蓝冰台"],["bld_snow_brewery","🍶","霜米冰窟酒坊"],["bld_frost_rice","🌾","冰泉雪米梯田"],["bld_rabbit_igloo","🏠","毛皮雪屋群"]]},"lily_fairy_glade":{"n":"铃兰荫林 · 橡果微光谷","f":"e","b":[["bld_oak_dewhall","🌳","巨橡树心集露厅"],["bld_lily_moss","🌼","铃兰晨露苔台"],["bld_pinecone_granary","🌰","树顶松果储粮屋"],["bld_fairy_spring","💧","萤火聚灵泉"]]},"star_well":{"n":"星月古井驿","f":"n","b":[["bld_star_well_obs","🔭","黄铜星盘观星井台"]]},"redrock_lion":{"n":"红岩狮垒","f":"n","b":[["bld_lion_forge","🔥","烈阳锻火坛与比武台"]]},"amber_salt":{"n":"琥珀盐泉村","f":"n","b":[["bld_salt_baths","🧂","七彩钙化盐池与盐晒场"]]},"bone_gorge":{"n":"枯骨沙峡","f":"m","b":[["bld_bone_tavern","🦂","巨兽肋骨残帆黑市酒馆"]]},"ven_grand_canal":{"n":"镜海白城·维涅齐亚","f":"v","b":[["ven_doge_plaza","🏛️","圣星钟楼广场"],["ven_auction_house","⚖️","星镜大拍卖行"],["ven_opera_house","🎭","假面大歌剧院"],["ven_canal_villa","🌹","运河水阁私产"],["ven_shadow_alley","🕯️","锈铃水巷暗市"],["ven_glass_island","🔮","炽窑星琉璃岛"],["ven_silver_harbor","⚓","银雾西港"],["ven_horizon_tower","🗼","望彼岸巨灯塔"],["ven_sunken_ruins","🌊","潮汐沉城遗迹"]]}};
var _ELD_BLD_PARENT=(function(p){var m={};Object.keys(p).forEach(function(pk){(p[pk].b||[]).forEach(function(it){m[it[0]]=pk;});});return m;})(_ELD_PARENT_BLDS);
function _eldIsNightTime(tStr){
var s=String(tStr||'');if(/炽潮期|炽潮/.test(s))return false;if(/晦冥期|晦冥|落烬|灰寂/.test(s))return true;var m=s.match(/(\d{1,2})\s*[:：]\s*\d{2}/);
if(m){var h=parseInt(m[1],10);return (h>=19||h<6);}
return /深夜|午夜|子夜|夜晚|入夜|星夜|月夜/.test(s);
}
var _ELD_FEST_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9/locations_fest/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9/locations_fest/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9/locations_fest/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-3/a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9/locations_fest/'
];
var _ELD_FEST_LIST=[{"id": "fest_aurora_dragon", "ic": "❄️", "n": "极光龙祭暨赤焰试炼", "dateLbl": "1月15日–17日", "dates": [[1, 15, 3]], "fac": "d", "jump": "dragon_city", "loc": "龙脊王城 · 赤焰王庭 · 霜花暖穹", "cids": ["dragon_city", "red_court", "frost_dome", "thunder_step", "bld_molten_hall"], "sub": "万年极光垂落雪脊 · 极光冰雕台、熔泉宴与驼铃大市（魔晶寒铁翻倍 · 露丝卡限定现身）"}, {"id": "fest_ven_carnival", "ic": "🎭", "n": "维涅齐亚·千面狂欢周", "dateLbl": "2月14日–20日", "dates": [[2, 14, 7]], "fac": "v", "jump": "ven_grand_canal", "loc": "镜海白城·大运河与总督广场", "cids": ["ven_grand_canal", "ven_doge_plaza", "ven_opera_house", "ven_auction_house", "ven_shadow_alley"], "sub": "七日七夜星纹琉璃灯海、总督府百人假面舞会、发光花船巡游与沉潮暗阁假面盲拍"}, {"id": "fest_white_lily", "ic": "🌸", "n": "白百合圣咏节 & 春巡礼", "dateLbl": "3月15日 / 4月12日–14日", "dates": [[3, 15, 1], [4, 12, 3]], "fac": "h", "jump": "holy_cap", "loc": "圣都大圣堂 · 白露溪 · 树根集市", "cids": ["holy_cap", "whitedew_abbey", "root_market", "world_tree", "bld_grand_cathedral", "est_holy_grant"], "sub": "大圣堂白百合花海与浮花马车春市（庄园药草名酒+30% · 薇奥拉盛装巡游弹唱）"}, {"id": "fest_elf_spring", "ic": "🌿", "n": "翡翠世界树·春露繁花市", "dateLbl": "4月15日", "dates": [[4, 15, 1]], "fac": "e", "jump": "root_market", "loc": "树根集市 · 世界神树 · 铃兰荫林", "cids": ["root_market", "world_tree", "lily_fairy_glade"], "sub": "世界神树荧光花藤与晨露水晶市集，精灵丝绸/花蜜/魔药全线云集"}, {"id": "fest_ven_marriage", "ic": "💍", "n": "维涅齐亚·海婚大典", "dateLbl": "5月18日", "dates": [[5, 18, 1]], "fac": "v", "jump": "ven_doge_plaza", "loc": "镜海白城·黄金拱桥与潮汐沉城", "cids": ["ven_grand_canal", "ven_doge_plaza", "ven_sunken_ruins", "ven_jelly_atoll"], "sub": "白镜女总督百桨礼船投戒入海，触发一年一度潮汐沉城深层古库大退潮12小时"}, {"id": "fest_desert_spring", "ic": "✨", "n": "星井月泉沐盐节", "dateLbl": "5月22日–24日", "dates": [[5, 22, 3]], "fac": "n", "jump": "amber_salt", "loc": "星月古井驿 · 琥珀盐泉村", "cids": ["star_well", "amber_salt", "bld_star_well_obs", "bld_salt_baths"], "sub": "银河倒映古井占缘夜市＋七彩盐池百灯共浴（泡泉回50%+3日免暑·伴侣共浴好感+8）"}, {"id": "fest_founding_tourney", "ic": "🦁", "n": "狮心圣辉建国祭 & 骑士比武", "dateLbl": "6月21日", "dates": [[6, 21, 1]], "fac": "h", "jump": "holy_cap", "loc": "圣都演武场 · 晨钟城", "cids": ["holy_cap", "bell_city", "bld_royal_palace"], "sub": "女皇检阅皇家蔷薇骑士团与金穗骑士比武大会（优胜赏30金、精良/魔导神兵与皇室举荐信）"}, {"id": "fest_star_tide", "ic": "🌊", "n": "东海噬星大潮", "dateLbl": "7月20日–22日", "dates": [[7, 20, 3]], "fac": "s", "jump": "moonhook", "loc": "月钩岬 · 碎星海湾 · 东海诸港", "cids": ["moonhook", "sea_moon", "starbay_main", "sea_starbay", "sea_wreck", "tidewind", "sea_tidewind", "silveranchor", "sea_anchor", "azure_port", "sea_azure", "sea_tidewhisper"], "sub": "双月极退潮浮现百年古礁与沉船宝滩（垂钓奇物翻倍·港口关税暴涨 · 汐琳限定现身）"}, {"id": "fest_desert_fire", "ic": "🔥", "n": "赤沙流火节 & 烈阳驼舟大会", "dateLbl": "8月18日–20日", "dates": [[8, 18, 3]], "fac": "n", "jump": "crimson_desert", "loc": "绯砂绿洲 · 红岩狮垒 · 沙棘驿", "cids": ["crimson_desert", "redrock_lion", "seabuckthorn", "bld_mirage_tower", "bld_lion_forge"], "sub": "千盏赤金天灯、沙海风帆舟竞速(赏35金)与烈阳锻火比武夜（沙海特产+35%/商行+20%）"}, {"id": "fest_ven_lantern", "ic": "🏮", "n": "维涅齐亚·星藻漂灯夜", "dateLbl": "9月15日", "dates": [[9, 15, 1]], "fac": "v", "jump": "ven_grand_canal", "loc": "镜海白城·全城运河", "cids": ["ven_grand_canal", "ven_canal_villa", "ven_jelly_atoll", "ven_shadow_alley"], "sub": "无月星夜全城熄灯，亿万发光蓝星藻与水母上浮、万盏琉璃莲花许愿灯顺流漂浮"}, {"id": "fest_harvest_wine", "ic": "🍷", "n": "丰收金穗节 & 晚风谷酿酒祭", "dateLbl": "9月28日", "dates": [[9, 28, 1]], "fac": "h", "jump": "amber_wine", "loc": "晚风谷 · 晨钟城 · 铃兰村", "cids": ["bell_city", "amber_wine", "lily_valley"], "sub": "敲开头桶圣辉琥珀红酒与烈火陈年麦酒，铃兰村蜂蜜麦饼大赛与秋收篝火夜"}, {"id": "fest_deer_lantern", "ic": "🦌", "n": "雾隐鹿谷·满月雾灯节", "dateLbl": "10月15日", "dates": [[10, 15, 1]], "fac": "n", "jump": "mist_deer_valley", "loc": "雾隐鹿谷 · 灵泉暖浴池", "cids": ["mist_deer_valley", "root_market"], "sub": "银白满月下百盏鹿角琥珀提灯照亮古桦温泉溪，伴侣贴角定情与雾灯夜游"}, {"id": "fest_blood_masquerade", "ic": "🎭", "n": "绯月假面夜宴·霜月主祭", "dateLbl": "10月31日–11月2日", "dates": [[10, 31, 3]], "fac": "m", "jump": "dark_palace", "loc": "夜宴王都 · 绯月古堡 · 苍月孤堡", "cids": ["dark_palace", "blood_castle", "bld_obsidian_throne", "bld_shadow_lounge", "bld_palemoon_keep", "est_blood_manor"], "sub": "猩红满月年度最高规格暗夜假面舞会（血酒奇货+40% · 瑟兰限量售千面幻纱面具）"}, {"id": "fest_thousand_boats", "ic": "🏮", "n": "鲜鳞湾千舟渔火祭 & 百鱼宴", "dateLbl": "11月12日", "dates": [[11, 12, 1]], "fac": "s", "jump": "freshscale", "loc": "鲜鳞湾·渔火村 · 蔚蓝港", "cids": ["freshscale", "azure_port", "sea_azure"], "sub": "百艘渔船橙红鱼油灯排成海面灯河，夏洛特坐镇百鱼宴擂台与7折秋海鲜夜市"}, {"id": "fest_christmas", "ic": "🎄", "n": "白荆棘圣诞节·圣夜颂歌日", "dateLbl": "12月24日–25日", "dates": [[12, 24, 2]], "fac": "h", "jump": "holy_cap", "loc": "圣都晨曦广场 · 人族全境", "cids": ["holy_cap", "bld_grand_cathedral", "bld_silver_bell", "robul", "oak_town", "bell_city", "mirror_lake", "aurelia", "velvet", "silverfrost", "mistpine", "est_baron_west", "est_viscount_mid", "est_count_inner", "est_holy_grant"], "sub": "冬青银松圣树与红冬青圣诞夜市（8折/商行+15%/民心+3/赠礼×1.5 · 诺艾尔发红袜盲盒）"}, {"id": "fest_inf_lanterns", "ic": "🏮", "n": "炽渊炼狱·万灯归烬夜", "dateLbl": "3月21日–23日", "dates": [[3, 21, 3]], "fac": "i", "jump": "inf_ashen_ferry", "loc": "暗砂渡口 · 往生账房 · 灰河码头", "cids": ["inf_ashen_ferry", "bld_inf_ledger_hall", "inf_gray_mycelium"], "sub": "晦冥大典：数万暗绯与惨白引魂莲花灯顺灰河漂流，生者与亡魂可向表界亲友寄出跨界冥信（冥织/烬灯）"}, {"id": "fest_inf_bloodfeast", "ic": "🔥", "n": "炽渊炼狱·赤潮血宴熔炉祭", "dateLbl": "7月14日–16日", "dates": [[7, 14, 3]], "fac": "i", "jump": "inf_crimson_palace", "loc": "猩红悬宫 · 赤血斗技剧场 · 灰烬熔炉大城", "cids": ["inf_crimson_palace", "bld_inf_arena", "inf_ash_citadel", "bld_inf_bathhouse"], "sub": "炽潮巅峰：女王赫卡蒂娅亲临斗技大赛与假面血契舞会，千炉齐铸【狱】神兵（斗技悬赏翻倍）"}, {"id": "fest_inf_sporenight", "ic": "🍄", "n": "炽渊炼狱·红伞孢雾夜", "dateLbl": "10月28日–30日", "dates": [[10, 28, 3]], "fac": "i", "jump": "inf_crimson_spores", "loc": "绯伞菌都 · 暗红孢林 · 灰烬枯菌谷", "cids": ["inf_crimson_spores", "inf_gray_mycelium", "inf_blood_bazaar"], "sub": "暗红巨伞菌林荧光孢子如绯雪漫天飘洒，女大公莫莉亚开坛极品【绯梦菌酒】通宵纵欢"}];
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
var out=[];
if(_ELD_V720_FEST_SET[fid]&&_ELD_V720_FEST_BASES.length){
for(var f72=0;f72<order.length;f72++)out.push(_ELD_V720_FEST_BASES[order[f72]]+fid+'.webp');
}else if(_ELD_FEST4_SET[fid]){
if(_ELD_FEST4_BASES.length){for(var f4=0;f4<order.length;f4++)out.push(_ELD_FEST4_BASES[order[f4]]+fid+'.webp');}
else if(_ELD_FEST_MAP[fid].jump&&typeof topWin.__eldGetLocBannerUrls==='function'){out=topWin.__eldGetLocBannerUrls(_ELD_FEST_MAP[fid].jump,true,true);}
}else{
for(var fi=0;fi<order.length;fi++)out.push(_ELD_FEST_BASES[order[fi]]+fid+'.webp');
}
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
if(_ELD_V710_LOC_COMMIT){Object.keys(_ELD_V710_NIGHT_SET).forEach(function(k){_ELD_NIGHT_SET[k]=1;});}
topWin.__eldNightSet=_ELD_NIGHT_SET;
topWin.__eldIsNightTime=_eldIsNightTime;
topWin.__eldGetLocBannerUrls=function(cid,ignoreArrToggle,forceNight){
if(!cid||!_eldIsPortraitCdnOn())return [];
if(!ignoreArrToggle){try{if(topWin.localStorage.getItem('eld_loc_card')==='0')return [];}catch(e){}}
var bIdx=(typeof topWin.__eldBestCdnIdx==='number'&&topWin.__eldBestCdnIdx>=0&&topWin.__eldBestCdnIdx<_ELD_LOC_BASES.length)?topWin.__eldBestCdnIdx:0;
var order=[bIdx];for(var bi=0;bi<_ELD_LOC_BASES.length;bi++){if(bi!==bIdx)order.push(bi);}
var urls=[];
if(_ELD_V720_LOC_SET[cid]&&_ELD_V720_LOC_BASES.length){
if(forceNight&&_ELD_V720_NIGHT_SET[cid]){for(var n72=0;n72<order.length;n72++)urls.push(_ELD_V720_LOC_BASES[order[n72]]+cid+'_night.webp');}
for(var d72=0;d72<order.length;d72++)urls.push(_ELD_V720_LOC_BASES[order[d72]]+cid+'.webp');
return urls;
}
if(_ELD_V710_LOC_SET[cid]){
if(_ELD_V710_LOC_BASES.length){
if(forceNight&&_ELD_V710_NIGHT_SET[cid]){for(var n7=0;n7<order.length;n7++)urls.push(_ELD_V710_LOC_BASES[order[n7]]+cid+'_night.webp');}
for(var d7=0;d7<order.length;d7++)urls.push(_ELD_V710_LOC_BASES[order[d7]]+cid+'.webp');
return urls;
}
cid=_ELD_V710_FALLBACK[cid]||'';if(!cid)return [];
}
if(_ELD_VEN_LOC_SET[cid]){
if(forceNight){for(var vni=0;vni<order.length;vni++)urls.push(_ELD_VEN_LOC_BASES[order[vni]]+cid+'_night.webp');}
for(var vdi=0;vdi<order.length;vdi++)urls.push(_ELD_VEN_LOC_BASES[order[vdi]]+cid+'.webp');
return urls;
}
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
else if(kind==='lair'){if(/哥布林|史莱姆|魔物|不死|冥裔|食尸鬼|怨灵|梦魇|拉弥亚|阿剌克涅|食人魔|豺狼人|狗头人|魔裔|咒术|炼金|锻造/.test(sr)){pct=0.08;mor=1;tag='魔巢协理';}else{pct=0.03;tag='巢穴看守';}}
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7020')return;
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
var _preWrapColonRe=/^(\s*(?:<(?:strong|b|em|i)[^>]*>)?\s*[\u4e00-\u9fa5A-Za-z0-9·_-]{1,14}\s*(?:<\/(?:strong|b|em|i)>)?(?:\s*(?:<(?:strong|b|em|i)[^>]*>)?[（(][^）)\n\r]{1,64}[）)](?:<\/(?:strong|b|em|i)>)?){0,2}\s*(?:<\/(?:strong|b|em|i)>)?\s*[：:]\s*)/;
var _preWrapNoColonRe=/^(\s*(?:<(?:strong|b|em|i)[^>]*>)?\s*[\u4e00-\u9fa5A-Za-z0-9·_-]{1,14}\s*(?:<\/(?:strong|b|em|i)>)?(?:\s*(?:<(?:strong|b|em|i)[^>]*>)?[（(][^）)\n\r]{1,64}[）)](?:<\/(?:strong|b|em|i)>)?){0,2}\s*(?:<\/(?:strong|b|em|i)>)?\s*)(?=[“「『])/; 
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
if(t0.length<=960){
var spk='',fac='n',toneTag='',mode='';
var colonM=t0.match(/^([\u4e00-\u9fa5A-Za-z0-9·_-]{1,14})(?:\s*[（(]([^）)\n\r]{1,64})[）)])?\s*([：:])?\s*([“「『"][\s\S]*)/);
if(colonM&&(colonM[3]||colonM[4].charAt(0)!=='"')){
var hasColon=!!colonM[3],r0=_matchName(colonM[1].trim(),!hasColon);
if(r0){spk=r0.spk;fac=r0.fac;toneTag=(colonM[2]||'').trim();mode=hasColon?'pre_colon':'pre_nocolon';}
}
if(!spk&&(t0.charAt(0)==='“'||t0.charAt(0)==='「'||t0.charAt(0)==='『')){
var qPairs=[],qm;_qPairRe.lastIndex=0;
while((qm=_qPairRe.exec(t0))!==null)qPairs.push([qm.index,qm.index+qm[0].length]);
if(qPairs.length&&qPairs[0][0]===0){
var tail=t0.slice(qPairs[0][1]).trim();
if(tail){
var pureM=tail.match(/^[，,、\s—\-]*(?:[（(]([^）)\n\r]{1,64})[）)]|([\u4e00-\u9fa5A-Za-z0-9·_-]{1,14})(?:\s*[（(]([^）)\n\r]{1,64})[）)])?)\s*[。！？!?\s]*$/);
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7020');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
[['人族','h'],['龙族','d'],['魔族','m'],['商界','c'],['炼狱','i']].forEach(function(rp){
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
['人族','龙族','魔族','商界','炼狱'].forEach(function(rn){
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
+(/雪|霜|冰雹/.test(wRaw)?'<div class="eld-arr-wx wx-snow"></div>':(/雨|雷/.test(wRaw)?'<div class="eld-arr-wx wx-rain"></div>':(/极光|星辉|永夜/.test(wRaw)?'<div class="eld-arr-wx wx-aurora"></div>':(/沙暴|风沙/.test(wRaw)?'<div class="eld-arr-wx wx-sand"></div>':''))))+'<div class="eld-arr-cap"><span>'+esc(curSnap.loc)+'</span><span style="font-size:9px;opacity:.82;">点击赏大图</span></div></div>'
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
try{
  var _lastMes = mesList.length ? mesList[mesList.length - 1] : null;
  var _lastCards = _lastMes ? qAll(_lastMes, 'eld-sp-card') : [];
  var _lastCard = _lastCards.length ? _lastCards[_lastCards.length - 1] : null;
  if (_lastCard) {
    _eldAuditAndMount(_lastCard);
    _eldMountOnboard(_lastMes, _lastCard, mesList.length);
  }
}catch(e){}
try{if(topWin.__eldBgm&&typeof topWin.__eldBgm.syncScene==='function')topWin.__eldBgm.syncScene();}catch(e){}
try{_eldRecordChronicle(getLatestStat());}catch(e){}
try{if(topWin.__eldFateVault&&typeof topWin.__eldFateVault.snapshotCurrentChat==='function')topWin.__eldFateVault.snapshotCurrentChat(false);}catch(e){}
}
function _eldAuditAndMount(card){
  try{
    var hd=qOne(card,'eld-sp-hd');if(!hd)return;
    var oldB=hd.querySelector('.eld-audit-btn');
    var st=getLatestStat(),issues=[],fixLines=[];
    var hpC=st.生命?Number(st.生命.当前):0,hpM=st.生命?Number(st.生命.上限):0;
    var mpC=st.魔力?Number(st.魔力.当前):0,mpM=st.魔力?Number(st.魔力.上限):0;
    var expC=Number(st.经验||0),expR=Number(st.升级所需||0),lv=Number(st.等级||1);
    var sil=st.财富?Number(st.财富.银币||0):0,gld=st.财富?Number(st.财富.金币||0):0;
    var isPureSp=/待继承|未附身/.test(String(card.textContent||''));
    if(!isPureSp){
      if(expR>0&&expC>=expR){issues.push('经验已满（'+expC+'/'+expR+'），尚未触发升级至 Lv.'+(lv+1));fixLines.push('当前经验 '+expC+'/'+expR+' 已达升级线，请结算升至 Lv.'+(lv+1)+'、重算血蓝上限并回满状态，同时保留溢出经验 '+(expC-expR)+'。');}
      if(hpM>0&&hpC>hpM){issues.push('当前生命超出上限（'+hpC+'/'+hpM+'）');fixLines.push('将当前生命钳制至上限 '+hpM+'/'+hpM+'。');}
      if(mpM>0&&mpC>mpM){issues.push('当前魔力超出上限（'+mpC+'/'+mpM+'）');fixLines.push('将当前魔力钳制至上限 '+mpM+'/'+mpM+'。');}
    }
    if(sil>=100){var addG=Math.floor(sil/100),remS=sil%100;issues.push('银币满100未进位（当前 '+sil+' 银）');fixLines.push('财富进位修正为 '+(gld+addG)+'金 '+remS+'银（满100银进1金）。');}
    var rawPanelTxt=card.textContent||'';
    if(/[（(][^）)\n]{1,60}｜[^）)\n]{1,60}[）)]/.test(rawPanelTxt)){issues.push('检测到括号内混用全角竖线「｜」，易导致伙伴/灵体折叠卡截断');fixLines.push('请将括号内多标签分隔符「｜」统一改为中点「·」。');}
    if(issues.length){
      if(!oldB){oldB=doc.createElement('button');oldB.type='button';oldB.className='eld-audit-btn';hd.appendChild(oldB);}
      oldB.textContent='🩺 体检('+issues.length+')';
      oldB.title='检测到 '+issues.length+' 项数值/格式待核对，点击一键生成纠偏指令';
      oldB.setAttribute('data-audit-issues',JSON.stringify(issues));
      oldB.setAttribute('data-audit-fix','【🩺 MVU 数值与格式纠偏指令】\n请在下轮状态栏与 <UpdateVariable> 中顺手修正以下项目：\n- '+fixLines.join('\n- '));
    }else if(oldB){oldB.remove();}
  }catch(e){}
}
function _eldMountOnboard(mesEl,card,totalMes){
  try{
    var old=doc.querySelector('.eld-onboard-bar');
    if(totalMes>3||topWin.localStorage.getItem('eld_onboard_dismiss')==='1'){if(old)old.remove();return;}
    var st=getLatestStat();
    if(Number(st.等级||1)>1){if(old)old.remove();return;}
    if(mesEl.querySelector('.eld-onboard-bar'))return;
    if(old)old.remove();
    var d=doc.createElement('div');d.className='eld-onboard-bar';
    d.innerHTML='<div class="eld-onboard-top"><span>✦ 旅者启程三步指引（仅 Lv.1 首 2 楼显示）</span><button type="button" class="eld-onboard-btn" data-onboard-act="dismiss" style="padding:1px 6px;font-size:9px;">✕ 不再提示</button></div>'
    +'<div>① 右下角 <b>♪</b> 悬浮球可切三皮肤/PC排版/配乐；② 去协会或点下方星盘完成职业认证（纯血享 3.0% 圣职）；③ 打开交互舆图规划全大陆路线与赏实景。</div>'
    +'<div class="eld-onboard-btns"><button type="button" class="eld-onboard-btn" data-sp-qact="auth">✦ 职业星盘</button><button type="button" class="eld-onboard-btn" data-sp-qact="hb">🗺️ 交互舆图</button><button type="button" class="eld-onboard-btn" data-sp-qact="wiki">📖 0T规则速查</button><button type="button" class="eld-onboard-btn" data-sp-qact="cloud">☁️ 热更与视听</button></div>';
    if(card&&card.parentNode)card.parentNode.insertBefore(d,card);
  }catch(e){}
}
function _eldOpenNpcMiniCard(nm,infoTxt){
  try{
    var old=doc.getElementById('eld-det-modal');if(old)old.remove();
    var fac=(topWin.__eldNpcFac&&topWin.__eldNpcFac[_eldT2S(nm)])||'n';
    var th=_ELD_FAC_THEME[fac]||_ELD_FAC_THEME.n;
    var urls=_eldGetPortraitUrls(nm);
    var u0=urls[0]||'',fb=esc(urls.slice(1).join('|'));
    var m=doc.createElement('div');m.id='eld-det-modal';
    m.style.cssText='position:fixed;inset:0;z-index:2147483100;background:rgba(6,5,3,.78);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;';
    m.innerHTML='<div style="width:min(360px,94vw);background:#15110b;border:1.5px solid '+th.ac+';border-radius:8px;padding:12px;color:#eadcc0;font-family:Georgia,serif;box-shadow:0 8px 28px rgba(0,0,0,.78);">'
    +'<div style="display:flex;gap:10px;align-items:flex-start;">'
    +(u0?('<div data-npc-zoom="1" style="flex:0 0 74px;width:74px;height:108px;border-radius:5px;overflow:hidden;border:1px solid '+th.ac+';cursor:pointer;background:#0a0806;"><img referrerpolicy="no-referrer" src="'+esc(u0)+'" data-fb="'+fb+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 8%;display:block;" onerror="var fb=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);if(fb.length)this.src=fb.shift();else this.parentNode.style.display=\'none\';"></div>'):'')
    +'<div style="flex:1;min-width:0;"><div class="dm-tt" style="font-size:14px;font-weight:bold;color:'+th.ac+';margin-bottom:3px;">'+th.ic+' '+esc(nm)+' <span style="font-size:10px;font-weight:normal;padding:1px 5px;border-radius:8px;border:1px solid '+th.bd+';color:'+th.fg+';">'+th.lbl+'</span></div>'
    +'<div class="dm-bd" style="font-size:11px;line-height:1.55;color:#d8c8a2;word-break:break-word;">'+esc(infoTxt||'当前在场人物（点击下方按钮可直接赏高清立绘或向其搭话）')+'</div></div></div>'
    +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;justify-content:flex-end;">'
    +(u0?'<button type="button" data-nc-act="zoom" style="cursor:pointer;padding:4px 10px;border-radius:4px;border:1px solid '+th.ac+';background:#261d0f;color:#ffe699;font-size:11px;">🖼️ 赏大图/切画风</button>':'')
    +'<button type="button" data-nc-act="talk" style="cursor:pointer;padding:4px 10px;border-radius:4px;border:1px solid #72a4cc;background:#112030;color:#d6ecff;font-size:11px;">💬 向其搭话</button>'
    +'<button type="button" data-nc-act="close" style="cursor:pointer;padding:4px 10px;border-radius:4px;border:1px solid #59492c;background:#1a150d;color:#c9b98f;font-size:11px;">关闭</button></div></div>';
    m.onclick=function(ev){
      if(ev.target===m){m.remove();return;}
      if(ev.target.closest('[data-npc-zoom]')||ev.target.closest('[data-nc-act="zoom"]')){m.remove();if(u0)topWin.__eldOpenPortraitLightbox(nm,fac,u0,urls.slice(1).join('|'));return;}
      if(ev.target.closest('[data-nc-act="talk"]')){m.remove();fillBox('我走近'+nm+'，微笑着主动搭话问道：“',false);return;}
      if(ev.target.closest('[data-nc-act="close"]')){m.remove();}
    };
    doc.body.appendChild(m);
  }catch(e){}
}
if(topWin.__eldEstBtnHandler){try{doc.removeEventListener('click',topWin.__eldEstBtnHandler,true);}catch(e){}}
topWin.__eldEstBtnHandler=function(ev){
var fBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-fold]');
if(fBtn){ev.preventDefault();ev.stopPropagation();var c0=fBtn.closest('.eld-sp-card, .custom-eld-sp-card');if(c0){var fd=c0.classList.toggle('eld-sp-folded');fBtn.textContent=fd?'▸ 展开':'▾ 收起';}return;}
var dBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-draft]');
if(dBtn){ev.preventDefault();ev.stopPropagation();fillBox(dBtn.getAttribute('data-sp-draft')||'',false);return;}
var qBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-qact]');
var obBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-onboard-act="dismiss"]');
if(obBtn){ev.preventDefault();ev.stopPropagation();try{topWin.localStorage.setItem('eld_onboard_dismiss','1');}catch(e){}var ob=obBtn.closest('.eld-onboard-bar');if(ob)ob.remove();return;}
var auBtn=ev.target&&ev.target.closest&&ev.target.closest('.eld-audit-btn');
if(auBtn){
  ev.preventDefault();ev.stopPropagation();
  var iss=[];try{iss=JSON.parse(auBtn.getAttribute('data-audit-issues')||'[]');}catch(e){}
  var fixTxt=auBtn.getAttribute('data-audit-fix')||'';
  var oldM=doc.getElementById('eld-det-modal');if(oldM)oldM.remove();
  var md=doc.createElement('div');md.id='eld-det-modal';
  md.style.cssText='position:fixed;inset:0;z-index:2147483100;background:rgba(6,5,3,.78);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;';
  md.innerHTML='<div style="width:min(380px,94vw);background:#17120a;border:1.5px solid #f0b94b;border-radius:8px;padding:12px 14px;color:#f0e2c2;font-family:Georgia,serif;box-shadow:0 8px 26px rgba(0,0,0,.78);"><div style="font-size:13.5px;font-weight:bold;color:#ffe48f;margin-bottom:6px;">🩺 MVU 数值与格式体检报告（'+iss.length+' 项待修正）</div><div style="font-size:11.5px;line-height:1.6;color:#e6d5af;margin-bottom:10px;">'+iss.map(function(x,i){return (i+1)+'. '+esc(x);}).join('<br>')+'</div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;"><button type="button" data-au-fill="1" style="cursor:pointer;padding:4px 10px;border-radius:4px;border:1px solid #7be094;background:#1b3b24;color:#d6ffe0;font-size:11px;font-weight:bold;">📋 填入纠偏指令</button><button type="button" data-au-close="1" style="cursor:pointer;padding:4px 10px;border-radius:4px;border:1px solid #59492c;background:#1f190f;color:#c9b98f;font-size:11px;">关闭</button></div></div>';
  md.onclick=function(me){if(me.target===md||me.target.closest('[data-au-close]')){md.remove();return;}if(me.target.closest('[data-au-fill]')){md.remove();fillBox(fixTxt,false);if(topWin.__eldSfx)topWin.__eldSfx.play('coin');}};
  doc.body.appendChild(md);return;
}
var scCardB=ev.target&&ev.target.closest&&ev.target.closest('[data-sc-npc]');
if(scCardB){ev.preventDefault();ev.stopPropagation();_eldOpenNpcMiniCard(scCardB.getAttribute('data-sc-npc')||'',scCardB.getAttribute('data-sc-info')||'');return;}
var pdAckB=ev.target&&ev.target.closest&&ev.target.closest('[data-payday-ack]');
if(pdAckB){ev.preventDefault();ev.stopPropagation();try{var _cxA=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();var _ak='eld_payday_ack_'+String((_cxA&&_cxA.chatId)||'def');var _av=pdAckB.getAttribute('data-payday-ack')||'';if(_av)topWin.localStorage.setItem(_ak,_av);else topWin.localStorage.removeItem(_ak);if(topWin.__eldSfx)topWin.__eldSfx.play('click');scanStatus();}catch(e){}return;}
if(qBtn){ev.preventDefault();ev.stopPropagation();var qa=qBtn.getAttribute('data-sp-qact');if(topWin.__eldSfx)topWin.__eldSfx.play('click');if(qa==='hb'&&topWin.__eldBgm&&topWin.__eldBgm.openHandbook)topWin.__eldBgm.openHandbook();else if(qa==='craft'&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal();else if(qa==='est'&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal('estate','0');else if((qa==='shop'||qa==='auth'||qa==='pigeon'||qa==='wiki'||qa==='cloud'||qa==='journal')&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal(qa);return;}
var sBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-skin]');
if(sBtn){ev.stopPropagation();if(typeof topWin.__eldCycleSkin==='function')topWin.__eldCycleSkin();return;}
var b=ev.target&&ev.target.closest&&ev.target.closest('.eld-est-open-btn');
if(b){ev.stopPropagation();var idx=b.getAttribute('data-est-idx')||b.getAttribute('data-est-open')||'0',tabE=b.getAttribute('data-est-tab')||'estate';if(topWin.__eldCraft&&typeof topWin.__eldCraft.openModal==='function')topWin.__eldCraft.openModal(tabE,String(idx));return;}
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
if(d.type==='eld_bt_bgm'){if(topWin.__eldBgm&&typeof topWin.__eldBgm.syncScene==='function')topWin.__eldBgm.syncScene(!!d.active);return;}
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

/* === V6.7.2 离线版低频只读新版探测（每周至多1次，热更底包模式下自动跳过） === */
(function(){
  var CUR_VER='7.1.0';
  function cmpV(a,b){
    var pa=String(a||'').replace(/^v/i,'').split('.').map(function(x){return parseInt(x,10)||0;});
    var pb=String(b||'').replace(/^v/i,'').split('.').map(function(x){return parseInt(x,10)||0;});
    for(var i=0;i<Math.max(pa.length,pb.length);i++){var da=pa[i]||0,db=pb[i]||0;if(da!==db)return da>db?1:-1;}
    return 0;
  }
  topWin.__eldCheckCloudVer=async function(force){
    if(!force&&topWin.__eldHotUpdateState&&topWin.__eldHotUpdateState.repo)return {ok:true,version:CUR_VER,hasNew:false};
    var urls=[
      'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-core@main/manifest.json?t='+Date.now(),
      'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-core@main/manifest.json?t='+Date.now(),
      'https://raw.githubusercontent.com/zihanzhang590-create/eldran-core/main/manifest.json?t='+Date.now()
    ];
    for(var i=0;i<urls.length;i++){
      try{
        var r=await fetch(urls[i]);if(!r||!r.ok)continue;
        var j=await r.json();if(!j||!j.version)continue;
        var hasNew=cmpV(j.version,CUR_VER)>0;
        if(hasNew)topWin.__eldCloudNotice=String(j.version);
        try{topWin.localStorage.setItem('eld_off_ver_ts',String(Date.now()));}catch(e){}
        return {ok:true,version:String(j.version),hasNew:hasNew};
      }catch(e){}
    }
    return {ok:false,version:'',hasNew:false};
  };
  setTimeout(function(){
    try{
      if(topWin.__eldHotUpdateState&&topWin.__eldHotUpdateState.repo)return;
      if(topWin.localStorage.getItem('eld_off_ver_chk')==='0')return;
      var last=Number(topWin.localStorage.getItem('eld_off_ver_ts')||0);
      if(Date.now()-last<7*86400*1000)return;
      topWin.__eldCheckCloudVer(false);
    }catch(e){}
  },3500);
})();

})();