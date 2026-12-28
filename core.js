/* @eld-ver:7.5.1 */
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
function _eldNormAssetArr(raw){
var out=[],src=Array.isArray(raw)?raw:(typeof raw==='string'&&raw.trim()&&raw.trim()!=='无'?[raw]:[]);
src.forEach(function(it){
var s=String(it||'').trim();if(!s||s==='无'||s==='空')return;
var cur='',d=0;
for(var i=0;i<s.length;i++){
var ch=s[i];
if(ch==='{')d++;else if(ch==='}'&&d>0)d--;
if(d===0&&(ch===';'||ch==='；')){if(cur.trim())out.push(cur.trim());cur='';continue;}
cur+=ch;
}
if(cur.trim())out.push(cur.trim());
});
return out;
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
else if(k==='武器'){var _mwO=v.match(/^(.+?)\s*[＋+]\s*((?:【[^】]+】)?[^＋+]*盾[^＋+]*)$/);if(_mwO){r.武器=_mwO[1].trim();r.副手=_mwO[2].trim();}else r.武器=v;}else if(k==='副手'||k==='盾牌')r.副手=v;else if(k==='防具')r.防具=v;else if(k==='马铠')r.马铠=v;else if(k==='饰品')r.饰品=v;
else if(k==='行囊'||k==='随身物品'||k==='背包'){var bg=[];if(v&&v!=='空'&&v!=='无'){var _sp=[],_cur='',_dp=0;for(var _si=0;_si<v.length;_si++){var _ch=v[_si];if(_ch==='（'||_ch==='('||_ch==='【')_dp++;else if((_ch==='）'||_ch===')'||_ch==='】')&&_dp>0)_dp--;if(_dp===0&&/[、,，;；|｜]/.test(_ch)){if(_cur.trim())_sp.push(_cur.trim());_cur='';continue;}_cur+=_ch;}if(_cur.trim())_sp.push(_cur.trim());_sp.forEach(function(it){it=it.trim();if(!it||it==='空'||it==='无')return;bg.push(it);});}r.随身物品=bg;}
else if(k==='不动资产'){r.不动资产=(!v||v==='无')?[]:_eldNormAssetArr(v);}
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 83 && doc.getElementById('eld-float-bgm')) {
if (typeof topWin.__eldBgm.sync === 'function') topWin.__eldBgm.sync();
return;
}
if (topWin.__eldBgm && typeof topWin.__eldBgm.destroy === 'function') {
try { topWin.__eldBgm.destroy(); } catch (e) {}
}
['eld-float-bgm', 'eld-float-bgm-style', 'eld-hb-modal', 'eld-ui-pop', 'eld-ui-modal'].forEach(function (id) {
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
'#eld-float-bgm{position:fixed !important;bottom:84px;right:10px;top:auto;left:auto;zoom:1 !important;transform:none !important;max-width:calc(100vw - 12px);contain:layout style;z-index:2147482900;font-family:Georgia,"Songti SC",serif;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;}',
'#eld-float-bgm .eld-bar{display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:calc(3px * var(--eld-bar-sc,1));padding:calc(4px * var(--eld-bar-sc,1)) calc(6px * var(--eld-bar-sc,1));max-width:100%;background:rgba(18,15,10,0.95);border:1px solid #6b5836;border-radius:4px;box-shadow:0 4px 14px rgba(0,0,0,0.65);font-size:calc(11px * var(--eld-bar-sc,1));color:#e3d6ae;}',
'#eld-float-bgm.collapsed .eld-bar{display:none;}',
'#eld-float-bgm .eld-orbs{display:none;gap:5px;align-items:center;flex-wrap:wrap;max-width:100%;}',
'#eld-float-bgm.collapsed .eld-orbs{display:flex;}',
'#eld-float-bgm .eld-orb{width:calc(38px * var(--eld-bar-sc,1));height:calc(38px * var(--eld-bar-sc,1));border-radius:50%;background:rgba(18,15,10,0.94);border:1.5px solid #9a7e48;box-shadow:0 3px 12px rgba(0,0,0,0.7),inset 0 0 0 1px rgba(240,220,160,0.16);color:#e3c16f;font-size:calc(15px * var(--eld-bar-sc,1));display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;backdrop-filter:blur(4px);touch-action:none;}',
'#eld-float-bgm.playing .eld-orb.bgm-orb{border-color:#c9a24a;box-shadow:0 0 10px rgba(201,162,74,0.45),0 3px 10px rgba(0,0,0,0.65);}',
'#eld-float-bgm.playing .eld-orb.bgm-orb::after{content:"";position:absolute;top:4px;right:4px;width:6px;height:6px;border-radius:50%;background:#b83b32;border:1px solid #e3d6ae;}',
'#eld-float-bgm .eld-grip{color:#6e6042;cursor:grab;padding:2px 3px;font-size:calc(11px * var(--eld-bar-sc,1));line-height:1;flex-shrink:0;touch-action:none;}',
'#eld-float-bgm .eld-btn{cursor:pointer;color:#c9a24a;border:1px solid #5c4b2e;background:#1a150e;border-radius:3px;padding:calc(3px * var(--eld-bar-sc,1)) calc(6px * var(--eld-bar-sc,1));white-space:nowrap;line-height:1.3;flex-shrink:0;touch-action:manipulation;font-family:inherit;font-size:inherit;display:inline-flex;align-items:center;justify-content:center;min-height:24px;}',
'#eld-float-bgm #eld-bgm-pb{flex:0 1 auto;min-width:52px;max-width:calc(118px * var(--eld-bar-sc,1));overflow:hidden;text-overflow:ellipsis;display:inline-block;}',
'#eld-float-bgm .eld-btn:active,#eld-float-bgm .eld-min:active{background:#2d2315;color:#fff;}',
'#eld-float-bgm .eld-min{cursor:pointer;color:#e3d6ae;border:1px solid #5c4b2e;background:#1a150e;border-radius:3px;padding:calc(3px * var(--eld-bar-sc,1)) calc(7px * var(--eld-bar-sc,1));font-size:inherit;line-height:1.3;min-width:24px;min-height:24px;text-align:center;flex-shrink:0;touch-action:manipulation;font-family:inherit;display:inline-flex;align-items:center;justify-content:center;}',
'@media (max-width:480px){#eld-float-bgm .eld-bar{gap:3px;padding:4px 5px;font-size:calc(11px * var(--eld-bar-sc,1));}#eld-float-bgm .eld-btn{padding:4px 6px;min-width:28px;min-height:28px;}#eld-float-bgm #eld-bgm-pb{max-width:86px;min-width:46px;}#eld-float-bgm .eld-min{padding:4px 7px;min-width:26px;min-height:28px;}}',
'@media (max-width:400px){#eld-float-bgm .eld-blbl{display:none;}#eld-float-bgm #eld-bgm-pb{max-width:70px;min-width:42px;}}',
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
'<button type="button" class="eld-btn" id="eld-ui-btn" title="排版与自定义UI缩放设置">📱</button>' +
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
function _eldBindTap(el, fn){
if(!el||typeof fn!=='function')return;
var sx=0,sy=0,tActive=false,lastTouchTs=0;
el.addEventListener('touchstart',function(e){
if(e.touches&&e.touches.length===1){tActive=true;sx=e.touches[0].clientX;sy=e.touches[0].clientY;}
},{passive:true});
el.addEventListener('touchcancel',function(){tActive=false;},{passive:true});
el.addEventListener('touchend',function(e){
if(!tActive)return;
tActive=false;
var ct=e.changedTouches&&e.changedTouches[0];
if(ct&&(Math.abs(ct.clientX-sx)>16||Math.abs(ct.clientY-sy)>16))return;
lastTouchTs=Date.now();
try{e.preventDefault();e.stopPropagation();}catch(err){}
fn(e);
},{passive:false});
el.onclick=function(e){
try{e.stopPropagation();}catch(err){}
if(Date.now()-lastTouchTs<420)return;
if(suppressClick)return;
fn(e);
};
}
function getUiMode(){try{return topWin.localStorage.getItem('eld_ui_mode')||'auto';}catch(e){return 'auto';}}
function isPcUi(){var m=getUiMode();if(m==='pc')return true;if(m==='mob')return false;var vw=Math.max(topWin.innerWidth||0,(doc.documentElement&&doc.documentElement.clientWidth)||0);return vw>=768;}
var _lastUiModeSig='',_lastScaleCss='__INIT__',_lastAppliedSc=-1;
function _isEldIframe(ifr){
  if(!ifr||!ifr.isConnected)return false;
  try{
    var cd=ifr.contentDocument;
    if(cd){return !!(cd.querySelector('.eld-bt-wrap')||cd.getElementById('eld-battle-system-style')||cd.getElementById('cfgBox')||cd.getElementById('quickBox')||(cd.documentElement&&(cd.documentElement.dataset.eldBtVer||cd.documentElement.dataset.eldCcVer)));}
  }catch(e){}
  return false;
}
function syncIframesUi(pc){
  try{
    var chat=doc.getElementById('chat');if(!chat)return;
    var ifrs=chat.querySelectorAll('.mes iframe');
    for(var i=0;i<ifrs.length;i++){
      var ifr=ifrs[i];
      if(!_isEldIframe(ifr)||ifr.__eldLastPc===!!pc)continue;
      ifr.__eldLastPc=!!pc;
      try{if(ifr.contentDocument&&ifr.contentDocument.body)ifr.contentDocument.body.classList.toggle('eld-pc-mode',!!pc);}catch(e){}
      try{if(ifr.contentWindow)ifr.contentWindow.postMessage({type:'eld_ui_mode',pc:!!pc},'*');}catch(e){}
    }
  }catch(e){}
}
function applyUiMode(force){
  var pc=isPcUi(),m=getUiMode();
  var _vwU=Math.min(topWin.innerWidth||9999,(doc.documentElement&&doc.documentElement.clientWidth)||9999);
  var sig=(pc?'1':'0')+'|'+m+'|'+(_vwU<520?'1':'0');
  if(!force&&sig===_lastUiModeSig){syncIframesUi(pc);return;}
  _lastUiModeSig=sig;
  doc.body.classList.toggle('eld-pc-mode',pc);
  if(doc.documentElement)doc.documentElement.classList.toggle('eld-pc-mode',pc);
  var ic=pc?'💻':'📱',lbl=(m==='auto'?(pc?'💻自动':'📱自动'):(pc?'💻PC':'📱手机'));
  if(uiBtn){var nt=(_vwU<520?ic:lbl);if(uiBtn.textContent!==nt)uiBtn.textContent=nt;uiBtn.title='排版与UI缩放（当前：'+lbl+' · 点击打开设置）';}
  if(uiOrb){if(uiOrb.textContent!==ic)uiOrb.textContent=ic;uiOrb.title='排版与UI缩放（当前：'+lbl+'）';}
  syncIframesUi(pc);
  if(force)setTimeout(function(){if(typeof scanIframes==='function')scanIframes();},120);
}
function getUiScale(){
  try{var n=parseFloat(topWin.localStorage.getItem('eld_ui_scale')||'1');if(isFinite(n)&&n>=0.8&&n<=1.6)return Math.round(n*20)/20;}catch(e){}
  return 1;
}
function syncIframesScale(sc){
  var n=parseFloat(sc);if(!isFinite(n)||n<0.75||n>1.65)n=1;
  var btCss=Math.abs(n-1)<0.005?'':('.eld-bt-wrap{zoom:'+n+' !important;max-width:min(100%,'+Math.round(440*Math.max(1,Math.min(n,1.35)))+'px) !important;box-sizing:border-box !important;}body.eld-pc-mode .eld-bt-wrap{max-width:min(100%,'+Math.round(640*Math.max(1,Math.min(n,1.35)))+'px) !important;}');
  var ccCss=Math.abs(n-1)<0.005?'':('.wrap{zoom:'+n+' !important;max-width:100% !important;box-sizing:border-box !important;}body.eld-pc-mode .wrap{width:min(100%,'+Math.round(580*Math.max(1,Math.min(n,1.3)))+'px) !important;}');
  try{
    var chat=doc.getElementById('chat');if(!chat)return;
    var ifrs=chat.querySelectorAll('.mes iframe');
    for(var i=0;i<ifrs.length;i++){
      var ifr=ifrs[i];
      if(!_isEldIframe(ifr)||ifr.__eldLastSc===n)continue;
      ifr.__eldLastSc=n;
      try{
        var cd=ifr.contentDocument;
        if(cd&&cd.head){
          if(cd.querySelector('.eld-bt-wrap')||cd.getElementById('eld-battle-system-style')){
            var bs=cd.getElementById('eld-bt-scale-css');
            if(!bs){bs=cd.createElement('style');bs.id='eld-bt-scale-css';cd.head.appendChild(bs);}
            if(bs.textContent!==btCss)bs.textContent=btCss;
          }
          if(cd.querySelector('.wrap')&&(cd.getElementById('cfgBox')||cd.getElementById('quickBox'))){
            var cs=cd.getElementById('eld-cc-scale-css');
            if(!cs){cs=cd.createElement('style');cs.id='eld-cc-scale-css';cd.head.appendChild(cs);}
            if(cs.textContent!==ccCss)cs.textContent=ccCss;
          }
        }
      }catch(e){}
      try{if(ifr.contentWindow)ifr.contentWindow.postMessage({type:'eld_ui_scale',scale:n},'*');}catch(e){}
    }
  }catch(e){}
}
function applyUiScale(scArg,force){
  var sc=(typeof scArg==='number'&&isFinite(scArg))?Math.max(0.8,Math.min(1.6,Math.round(scArg*20)/20)):getUiScale();
  var barSc=Math.max(0.85,Math.min(1.30,Math.round(sc*20)/20));
  var pcNow=isPcUi(),cssOut='';
  if(Math.abs(sc-1)>=0.005){
    var sStr=String(sc);
    var spBaseW=pcNow?600:390;
    var spMaxPx=Math.round(spBaseW*Math.max(1,Math.min(sc,1.35)));
    var hbW=Math.round(600*Math.min(sc,1.3)),mapW=Math.round(880*Math.min(sc,1.25));
    var fzSp=(11.5*sc).toFixed(2)+'px',fzBr=(13*sc).toFixed(2)+'px',fzSm=(10.5*sc).toFixed(2)+'px',fzXs=(10*sc).toFixed(2)+'px';
    cssOut=[
      '#chat .mes_text .eld-sp-card,#chat .mes_text .custom-eld-sp-card{zoom:'+sStr+' !important;width:100% !important;max-width:min(100%,'+spMaxPx+'px) !important;box-sizing:border-box !important;-webkit-text-size-adjust:100% !important;text-size-adjust:100% !important;}',
      '#chat .mes_text .eld-onboard-bar,#chat .mes_text .custom-eld-onboard-bar{zoom:'+sStr+' !important;max-width:min(100%,'+spMaxPx+'px) !important;box-sizing:border-box !important;}',
      '#chat .mes_text .eld-arr-card,#chat .mes_text .custom-eld-arr-card,#chat .mes_text .eld-vn-box,#chat .mes_text .custom-eld-vn-box,#chat .mes_text .eld-vn-stage,#chat .mes_text .custom-eld-vn-stage{zoom:'+sStr+' !important;max-width:100% !important;box-sizing:border-box !important;}',
      '#eld-hb-modal .hb-card{zoom:'+sStr+';max-width:min(94vw,'+hbW+'px) !important;max-height:calc(90dvh / '+sStr+') !important;}',
      '#eld-hb-modal .hb-card.map-mode{max-width:min(96vw,'+mapW+'px) !important;}',
      '#eld-cf-modal .eld-cf-host{zoom:'+sStr+';max-width:min(94vw,'+hbW+'px) !important;max-height:calc(90dvh / '+sStr+') !important;}',
      '#eld-det-modal .dm-box{zoom:'+sStr+';max-width:min(92vw,480px) !important;max-height:calc(88dvh / '+sStr+') !important;}',
      '@supports not (zoom: 1.1){#chat .mes_text .eld-sp-card,#chat .mes_text .custom-eld-sp-card{font-size:'+fzSp+' !important;max-width:min(98%,'+spMaxPx+'px) !important;}#chat .mes_text .eld-sp-brand,#chat .mes_text .custom-eld-sp-brand{font-size:'+fzBr+' !important;}#chat .mes_text .eld-sp-lv,#chat .mes_text .custom-eld-sp-lv,#chat .mes_text .eld-sp-grid,#chat .mes_text .custom-eld-sp-grid,#chat .mes_text .eld-sp-brow,#chat .mes_text .custom-eld-sp-brow{font-size:'+fzSm+' !important;}#chat .mes_text .eld-sp-meta,#chat .mes_text .custom-eld-sp-meta,#chat .mes_text .eld-sp-bn,#chat .mes_text .custom-eld-sp-bn{font-size:'+fzXs+' !important;}}'
    ].join('\n');
  }
  if(!force&&sc===_lastAppliedSc&&cssOut===_lastScaleCss){syncIframesScale(sc);return;}
  _lastAppliedSc=sc;_lastScaleCss=cssOut;
  try{
    doc.documentElement.style.setProperty('--eld-ui-scale',String(sc));
    doc.documentElement.style.setProperty('--eld-bar-sc',String(barSc));
  }catch(e){}
  var stId='eld-ui-scale-css',stEl=doc.getElementById(stId);
  if(!stEl){stEl=doc.createElement('style');stEl.id=stId;doc.head.appendChild(stEl);}
  if(stEl.textContent!==cssOut)stEl.textContent=cssOut;
  syncIframesScale(sc);
  var pctEl=doc.getElementById('eld-uisc-pct');if(pctEl)pctEl.textContent=Math.round(sc*100)+'%';
  var rngEl=doc.getElementById('eld-uisc-rng');if(rngEl)rngEl.value=String(Math.round(sc*100));
  var btns=doc.querySelectorAll('#eld-ui-modal .eld-uisc-pre');
  for(var bi=0;bi<btns.length;bi++){btns[bi].classList.toggle('on',Number(btns[bi].getAttribute('data-sc'))===Math.round(sc*100));}
  if(uiBtn){var _pcL=pcNow?'💻':'📱',_mL=getUiMode(),_baseL=_mL==='auto'?(_pcL+'自动'):(_mL==='pc'?'💻PC':'📱手机');uiBtn.title='排版与UI缩放（当前：'+_baseL+' · '+Math.round(sc*100)+'%，点击打开设置）';}
  if(force&&typeof ensureInView==='function')setTimeout(ensureInView,40);
}
function setUiScale(sc){
var v=Math.max(0.8,Math.min(1.6,Math.round(Number(sc)*20)/20));
try{topWin.localStorage.setItem('eld_ui_scale',String(v));}catch(e){}
applyUiScale(v,true);
}
function setUiMode(m){
if(m!=='auto'&&m!=='pc'&&m!=='mob')return;
try{topWin.localStorage.setItem('eld_ui_mode',m);}catch(e){}
applyUiMode(true);
applyUiScale(undefined,true);
var mbs=doc.querySelectorAll('#eld-ui-modal .eld-uim-btn');
for(var i=0;i<mbs.length;i++)mbs[i].classList.toggle('on',mbs[i].getAttribute('data-m')===m);
}
function resetOrbPos(){
try{topWin.localStorage.removeItem('eld_bgm_pos');}catch(e){}
if(box){
box.style.left='auto';box.style.top='auto';box.style.right='10px';box.style.bottom='84px';
box.style.display='';
if(typeof ensureInView==='function')setTimeout(ensureInView,30);
}
}
function closeUiPop(){
['eld-ui-pop','eld-ui-modal'].forEach(function(id){var el=doc.getElementById(id);if(el)el.remove();});
}
function toggleUiPop(){
var old=doc.getElementById('eld-ui-modal')||doc.getElementById('eld-ui-pop');
if(old){closeUiPop();return;}
var curM=getUiMode(),curP=Math.round(getUiScale()*100),openAt=Date.now();
var ov=doc.createElement('div');ov.id='eld-ui-modal';
ov.style.cssText='position:fixed !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;width:100% !important;height:100% !important;height:100dvh !important;margin:0 !important;padding:16px !important;z-index:2147483060 !important;background:rgba(6,5,3,0.72) !important;display:flex !important;align-items:center !important;justify-content:center !important;touch-action:manipulation !important;box-sizing:border-box !important;';
ov.innerHTML=
'<style>#eld-ui-modal,#eld-ui-modal *{box-sizing:border-box !important;}#eld-ui-modal .eld-uip-card{width:312px;max-width:92vw;max-height:86dvh;overflow-y:auto;background:linear-gradient(180deg,#1c1610,#110d0a);border:1.5px solid #d4af5e;border-radius:10px;padding:13px 14px;color:#f3e6c8;font:12.5px/1.5 Georgia,"Songti SC",serif;box-shadow:0 12px 36px rgba(0,0,0,.85);}#eld-ui-modal .eld-uim-btn,#eld-ui-modal .eld-uisc-pre{padding:6px 9px;border-radius:5px;border:1px solid #5e4b2c;background:#1e1811;color:#d6c6a0;font-size:12px;cursor:pointer;touch-action:manipulation;font-family:inherit;}#eld-ui-modal .eld-uim-btn.on,#eld-ui-modal .eld-uisc-pre.on{border-color:#f0c966;background:#453314;color:#fff0b3;font-weight:bold;}</style>'
+'<div class="eld-uip-card">'
+'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px;border-bottom:1px solid #3a2e1d;padding-bottom:6px;"><strong style="color:#f5d57e;font-size:13.5px;">📐 排版与自定义 UI 大小</strong><button type="button" id="eld-uip-x" style="border:1px solid #6b5836;background:#261d10;color:#f3e6c8;cursor:pointer;font-size:13px;padding:2px 8px;border-radius:4px;touch-action:manipulation;">✕</button></div>'
+'<div style="margin-bottom:10px;"><div style="color:#c8b68c;font-size:11px;margin-bottom:5px;">排版模式（推荐 PC 端选 PC高清 + 调大缩放）</div><div style="display:flex;gap:6px;flex-wrap:wrap;">'
+'<button type="button" class="eld-uim-btn'+(curM==='auto'?' on':'')+'" data-m="auto">自动识别</button>'
+'<button type="button" class="eld-uim-btn'+(curM==='pc'?' on':'')+'" data-m="pc">💻 PC高清</button>'
+'<button type="button" class="eld-uim-btn'+(curM==='mob'?' on':'')+'" data-m="mob">📱 手机紧凑</button>'
+'</div></div>'
+'<div style="margin-bottom:9px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;"><span style="color:#c8b68c;font-size:11px;">全局界面缩放（状态栏 + 悬浮球 + 面板）</span><strong id="eld-uisc-pct" style="color:#ffe28a;font-size:13.5px;">'+curP+'%</strong></div>'
+'<input id="eld-uisc-rng" type="range" min="80" max="160" step="5" value="'+curP+'" style="width:100%;height:26px;accent-color:#e2be5a;cursor:pointer;"></div>'
+'<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:9px;">'
+[85,100,115,130,145].map(function(p){return '<button type="button" class="eld-uisc-pre'+(curP===p?' on':'')+'" data-sc="'+p+'">'+p+'%</button>';}).join('')
+'<button type="button" class="eld-uisc-pre" id="eld-uisc-rst" style="margin-left:auto;">重置</button></div>'
+'<div style="display:flex;gap:6px;margin-bottom:8px;"><button type="button" class="eld-uisc-pre" id="eld-orb-rst" style="width:100%;border-color:#72a4cc;color:#d6ecff;background:#101c28;">📍 复位悬浮球位置（防移出屏幕）</button></div>'
+'<div style="color:#9e8e6c;font-size:10.5px;line-height:1.45;">同步缩放角色卡六大界面（MVU状态栏/悬浮球/舆图/工坊/对话框/捏人/战斗），绝不影响酒馆本体布局；点击外部暗区即可关闭。</div>'
+'</div>';
var cardEl=ov.querySelector('.eld-uip-card');
cardEl.onclick=function(ev){ev.stopPropagation();};
ov.onclick=function(ev){if(Date.now()-openAt<220)return;if(ev.target===ov)closeUiPop();};
doc.body.appendChild(ov);
ov.querySelector('#eld-uip-x').onclick=function(){closeUiPop();};
ov.querySelectorAll('.eld-uim-btn').forEach(function(b){b.onclick=function(){setUiMode(b.getAttribute('data-m'));};});
ov.querySelectorAll('.eld-uisc-pre[data-sc]').forEach(function(b){b.onclick=function(){setUiScale(Number(b.getAttribute('data-sc'))/100);};});
ov.querySelector('#eld-uisc-rst').onclick=function(){setUiScale(1);};
ov.querySelector('#eld-orb-rst').onclick=function(){resetOrbPos();var b0=ov.querySelector('#eld-orb-rst');if(b0){b0.textContent='✅ 已复位悬浮球到右下角';setTimeout(function(){if(b0)b0.textContent='📍 复位悬浮球位置（防移出屏幕）';},1600);}};
var rng=ov.querySelector('#eld-uisc-rng');
rng.oninput=function(ev){setUiScale(Number(ev.target.value)/100);};
rng.onchange=function(ev){setUiScale(Number(ev.target.value)/100);};
}
function cycleUiMode(){toggleUiPop();}
topWin.__eldGetUiScale=getUiScale;topWin.__eldSetUiScale=setUiScale;topWin.__eldApplyUiScale=applyUiScale;topWin.__eldSyncIframesScale=syncIframesScale;topWin.__eldOpenUiSettings=toggleUiPop;topWin.__eldResetOrbPos=resetOrbPos;
var skinBtn = box.querySelector('#eld-skin-btn');
var skinOrb = box.querySelector('#eld-skin-orb');
var SKIN_META = {gold:{ic:'⚜️',n:'黑金圣殿'},frost:{ic:'❄️',n:'圣龙霜金'},crimson:{ic:'🌹',n:'绯月暗红'}};
function getUiSkin(){try{var s=topWin.localStorage.getItem('eld_ui_skin')||'gold';return SKIN_META[s]?s:'gold';}catch(e){return 'gold';}}
function syncIframesSkin(sk){
try{var chat=doc.getElementById('chat');if(!chat)return;var ifrs=chat.querySelectorAll('.mes iframe');for(var i=0;i<ifrs.length;i++){if(!_isEldIframe(ifrs[i]))continue;try{if(ifrs[i].contentDocument&&ifrs[i].contentDocument.body){var ib=ifrs[i].contentDocument.body;ib.classList.remove('eld-skin-frost','eld-skin-crimson');if(sk==='frost'||sk==='crimson')ib.classList.add('eld-skin-'+sk);}}catch(e){}try{if(ifrs[i].contentWindow)ifrs[i].contentWindow.postMessage({type:'eld_ui_skin',skin:sk},'*');}catch(e){}}}catch(e){}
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
_eldBindTap(proseBtn,function(){try{topWin.localStorage.setItem('eld_prose_ui',isProseOn()?'0':'1');}catch(err){}applyProseMode();});
applyProseMode();
topWin.__eldCycleSkin=cycleUiSkin;topWin.__eldApplySkin=applyUiSkin;
_eldBindTap(skinBtn,cycleUiSkin);
_eldBindTap(skinOrb,cycleUiSkin);
applyUiSkin();
topWin.__eldApplyUiMode=applyUiMode;
_eldBindTap(uiBtn,cycleUiMode);
_eldBindTap(uiOrb,cycleUiMode);
applyUiMode();
applyUiScale();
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
function getSafeViewport() {
var vv = topWin.visualViewport;
var vw = Math.floor((vv && vv.width) || Math.min(topWin.innerWidth || 9999, (doc.documentElement && doc.documentElement.clientWidth) || 9999));
var vh = Math.floor((vv && vv.height) || Math.min(topWin.innerHeight || 9999, (doc.documentElement && doc.documentElement.clientHeight) || 9999));
if (!isFinite(vw) || vw < 120 || vw > 9990) vw = Math.max(320, topWin.innerWidth || 390);
if (!isFinite(vh) || vh < 120 || vh > 9990) vh = Math.max(400, topWin.innerHeight || 640);
return { vw: vw, vh: vh };
}
function clampPos(left, top) {
  var vp = getSafeViewport(), vw = vp.vw, vh = vp.vh;
  var rect = box.getBoundingClientRect();
  var bw = Math.min(Math.max(rect.width || 44, 38), Math.max(44, vw - 12));
  var bh = Math.min(Math.max(rect.height || 38, 34), Math.max(38, vh - 12));
  if (!isFinite(left) || !isFinite(top)) {
    if (box.style.left !== 'auto' || box.style.top !== 'auto') {
      box.style.left = 'auto'; box.style.top = 'auto'; box.style.right = '10px'; box.style.bottom = '84px';
    }
    try { topWin.localStorage.removeItem('eld_bgm_pos'); } catch (e) {}
    return null;
  }
  var maxL = Math.max(6, vw - bw - 6);
  var maxT = Math.max(6, vh - bh - 6);
  var cl = Math.round(Math.min(Math.max(6, left), maxL));
  var ct = Math.round(Math.min(Math.max(6, top), maxT));
  var curL = parseFloat(box.style.left), curT = parseFloat(box.style.top);
  if (!isFinite(curL) || !isFinite(curT) || Math.abs(curL - cl) >= 2 || Math.abs(curT - ct) >= 2 || box.style.right !== 'auto' || box.style.bottom !== 'auto') {
    box.style.left = cl + 'px'; box.style.top = ct + 'px'; box.style.right = 'auto'; box.style.bottom = 'auto';
  }
  return { left: cl, top: ct };
}
function ensureInView() {
  if (!box || !box.isConnected) return;
  var vp = getSafeViewport(), vw = vp.vw, vh = vp.vh;
  var r = box.getBoundingClientRect();
  if (!vw || !vh || !r.width || !r.height) return;
  var outOfBounds = (r.left < 5 || r.right > vw - 5 || r.top < 5 || r.bottom > vh - 5);
  if (outOfBounds) {
    var fixed = clampPos(r.left, r.top);
    if (fixed) {
      try { topWin.localStorage.setItem('eld_bgm_pos', JSON.stringify(fixed)); } catch (e) {}
    }
  }
}
try {
  var _bgmMinS = topWin.localStorage.getItem('eld_bgm_min'); if (_bgmMinS === null || _bgmMinS === '1') box.classList.add('collapsed');
  var savedPos = JSON.parse(topWin.localStorage.getItem('eld_bgm_pos') || 'null');
  if (savedPos && typeof savedPos.left === 'number' && typeof savedPos.top === 'number' && isFinite(savedPos.left) && isFinite(savedPos.top)) {
    var healed = clampPos(savedPos.left, savedPos.top);
    if (healed && (Math.abs(healed.left - savedPos.left) > 2 || Math.abs(healed.top - savedPos.top) > 2)) {
      topWin.localStorage.setItem('eld_bgm_pos', JSON.stringify(healed));
    }
  } else {
    ensureInView();
  }
} catch (e) {}
setTimeout(ensureInView, 80);
function isDragTarget(tgt) {
  if (!tgt || !tgt.closest) return true;
  if (tgt.closest('.eld-btn, .eld-min')) return false;
  return true;
}
function onDown(cx, cy) { var r = box.getBoundingClientRect(); dragging = true; moved = false; startX = cx; startY = cy; startLeft = r.left; startTop = r.top; }
function onMove(cx, cy) {
  if (!dragging) return;
  var dx = cx - startX, dy = cy - startY;
  if (!moved && (Math.abs(dx) > 12 || Math.abs(dy) > 12)) moved = true;
  if (moved) clampPos(startLeft + dx, startTop + dy);
}
function onUp() {
  if (!dragging) return;
  dragging = false;
  if (moved) {
    suppressClick = true; setTimeout(function () { suppressClick = false; }, 80);
    var r = box.getBoundingClientRect();
    var cl = clampPos(r.left, r.top);
    if (cl) { try { topWin.localStorage.setItem('eld_bgm_pos', JSON.stringify(cl)); } catch (e) {} }
  }
}
if (typeof topWin.__eldBgmOff === 'function') { try { topWin.__eldBgmOff(); } catch (e) {} }
function onMM(e) { onMove(e.clientX, e.clientY); }
function onTM(e) { if (dragging && e.touches && e.touches.length === 1) onMove(e.touches[0].clientX, e.touches[0].clientY); }
var _rsTm = null, _rsLastW = 0, _rsLastH = 0;
function onRS() {
  if (_rsTm) clearTimeout(_rsTm);
  _rsTm = setTimeout(function () {
    _rsTm = null;
    var vp = getSafeViewport();
    if (Math.abs(vp.vw - _rsLastW) < 2 && Math.abs(vp.vh - _rsLastH) < 2) return;
    _rsLastW = vp.vw; _rsLastH = vp.vh;
    if (typeof topWin.__eldApplyUiMode === 'function') topWin.__eldApplyUiMode(false);
    if (typeof topWin.__eldApplyUiScale === 'function') topWin.__eldApplyUiScale(undefined, false);
    ensureInView();
  }, 160);
}
box.addEventListener('mousedown', function (e) { if (e.button === 0 && isDragTarget(e.target)) onDown(e.clientX, e.clientY); });
box.addEventListener('touchstart', function (e) { if (e.touches && e.touches.length === 1 && isDragTarget(e.target)) onDown(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
doc.addEventListener('mousemove', onMM);
doc.addEventListener('mouseup', onUp);
doc.addEventListener('touchmove', onTM, { passive: true });
doc.addEventListener('touchend', onUp);
topWin.addEventListener('resize', onRS);
if (topWin.visualViewport) topWin.visualViewport.addEventListener('resize', onRS);
topWin.__eldBgmOff = function () {
  if (_rsTm) { clearTimeout(_rsTm); _rsTm = null; }
  doc.removeEventListener('mousemove', onMM); doc.removeEventListener('mouseup', onUp);
  doc.removeEventListener('touchmove', onTM); doc.removeEventListener('touchend', onUp);
  topWin.removeEventListener('resize', onRS);
  if (topWin.visualViewport) { try { topWin.visualViewport.removeEventListener('resize', onRS); } catch (e) {} }
};
_eldBindTap(pb, togglePlay);
_eldBindTap(nb, nextTrack);
_eldBindTap(hbOpen, function () { openHandbook(); });
_eldBindTap(hbOrb, function () { openHandbook(); });
function openCraftFromBar() { closeHandbook(); if (topWin.__eldCraft && typeof topWin.__eldCraft.openModal === 'function') topWin.__eldCraft.openModal(); }
_eldBindTap(craftOpen, openCraftFromBar);
_eldBindTap(craftOrb, openCraftFromBar);
_eldBindTap(minBtn, function () {
box.classList.add('collapsed');
ensureInView();
try { topWin.localStorage.setItem('eld_bgm_min', '1'); } catch (err) {}
});
_eldBindTap(orb, function () {
box.classList.remove('collapsed');
ensureInView();
if (typeof topWin.requestAnimationFrame === 'function') topWin.requestAnimationFrame(ensureInView);
try { topWin.localStorage.setItem('eld_bgm_min', '0'); } catch (err) {}
});
function destroy() {
try { wantPlay = false; isPlaying = false; au.pause(); au.removeAttribute('src'); } catch (e) {}
if (typeof topWin.__eldBgmOff === 'function') { try { topWin.__eldBgmOff(); } catch (e) {} }
closeHandbook();
closeUiPop();
['eld-float-bgm', 'eld-float-bgm-style', 'eld-hb-modal', 'eld-ui-pop', 'eld-ui-modal'].forEach(function (id) {
var nodes = doc.querySelectorAll('#' + id);
for (var i = 0; i < nodes.length; i++) nodes[i].remove();
});
try { delete topWin.__eldBgm; } catch (e) { topWin.__eldBgm = null; }
}
topWin.__eldBgm = {
ver: 83, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
if (old && old.getAttribute('data-v') === '7510') return;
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
['.eld-sc-cardbtn', 'display:inline-block;margin-left:4px;cursor:pointer;padding:0 4px;border-radius:3px;border:1px solid rgba(201,162,74,.5);background:rgba(30,24,15,.85);color:#f3d88e;font-size:9px;vertical-align:middle;'],
['.eld-sp-pname', 'cursor:pointer;border-bottom:1px dashed rgba(240,201,96,.62);padding-bottom:0.5px;transition:color .15s,border-color .15s,text-shadow .15s;touch-action:manipulation;'],
['.eld-sp-pname:hover,.eld-sp-pname:active', 'color:#ffe89e !important;border-bottom-color:#ffe082;text-shadow:0 0 6px rgba(240,201,96,.42);'],
['body.eld-skin-frost .eld-sp-pname', 'border-bottom-color:rgba(130,196,245,.66);'],
['body.eld-skin-frost .eld-sp-pname:hover,body.eld-skin-frost .eld-sp-pname:active', 'color:#d6f0ff !important;border-bottom-color:#9ad6ff;text-shadow:0 0 6px rgba(130,196,245,.42);'],
['body.eld-skin-crimson .eld-sp-pname', 'border-bottom-color:rgba(240,128,158,.68);'],
['body.eld-skin-crimson .eld-sp-pname:hover,body.eld-skin-crimson .eld-sp-pname:active', 'color:#ffd4e1 !important;border-bottom-color:#ff9ab8;text-shadow:0 0 6px rgba(240,128,158,.42);'],
['#eld-sp-portrait-pop,#eld-sp-portrait-pop *', 'box-sizing:border-box !important;'],
['#eld-sp-portrait-pop', 'position:fixed !important;inset:0 !important;width:100% !important;height:100% !important;height:100dvh !important;z-index:2147483004 !important;background:rgba(5,7,12,.68) !important;backdrop-filter:blur(2px) !important;display:flex !important;align-items:center !important;justify-content:center !important;padding:14px !important;touch-action:manipulation !important;'],
['#eld-sp-portrait-pop .eld-pp-card', 'width:min(310px,86vw) !important;max-height:min(88dvh,630px) !important;display:flex !important;flex-direction:column !important;background:linear-gradient(180deg,#1a150e 0%,#0d0b08 100%) !important;border:1.5px solid var(--vn-ac,#d4af37) !important;border-radius:10px !important;overflow:hidden !important;box-shadow:0 14px 42px rgba(0,0,0,.84),0 0 0 1px rgba(255,255,255,.06) inset !important;color:#f2e6c8 !important;font-family:Georgia,"Songti SC",serif !important;'],
['#eld-sp-portrait-pop .eld-pp-hd', 'flex:0 0 auto !important;display:flex !important;align-items:center !important;justify-content:space-between !important;gap:6px !important;padding:8px 10px 6px !important;background:linear-gradient(90deg,var(--vn-bg2,#261d10),rgba(16,13,9,.96)) !important;border-bottom:1px solid rgba(255,255,255,.08) !important;'],
['#eld-sp-portrait-pop .eld-pp-tt', 'display:flex !important;align-items:center !important;gap:5px !important;flex-wrap:wrap !important;min-width:0 !important;font-size:13px !important;font-weight:bold !important;color:var(--vn-ac,#ffe082) !important;'],
['#eld-sp-portrait-pop .eld-pp-fac', 'font-size:9.5px !important;font-weight:normal !important;padding:1px 5px !important;border-radius:8px !important;border:1px solid var(--vn-bd,#7a6236) !important;color:var(--vn-fg,#eadcc0) !important;background:rgba(0,0,0,.32) !important;white-space:nowrap !important;'],
['#eld-sp-portrait-pop .eld-pp-x', 'flex:0 0 auto !important;cursor:pointer !important;width:26px !important;height:26px !important;border-radius:50% !important;border:1px solid rgba(207,162,76,.48) !important;background:rgba(40,30,15,.85) !important;color:#ffe49e !important;font-size:13px !important;line-height:1 !important;display:flex !important;align-items:center !important;justify-content:center !important;padding:0 !important;'],
['#eld-sp-portrait-pop .eld-pp-sub', 'flex:0 0 auto !important;padding:4px 10px !important;font-size:10px !important;line-height:1.45 !important;color:#cbb98f !important;background:rgba(10,8,6,.55) !important;border-bottom:1px solid rgba(255,255,255,.06) !important;white-space:nowrap !important;overflow:hidden !important;text-overflow:ellipsis !important;'],
['#eld-sp-portrait-pop .eld-pp-stage', 'flex:1 1 auto !important;min-height:0 !important;position:relative !important;display:flex !important;align-items:center !important;justify-content:center !important;background:radial-gradient(circle at 50% 24%,var(--vn-bg2,#2b2115),var(--vn-bg1,#090706)) !important;padding:8px !important;overflow:hidden !important;cursor:pointer !important;'],
['#eld-sp-portrait-pop .eld-pp-img', 'display:block !important;width:auto !important;height:auto !important;max-width:100% !important;max-height:min(54dvh,410px) !important;min-width:0 !important;min-height:0 !important;border-radius:6px !important;border:1px solid rgba(255,255,255,.14) !important;box-shadow:0 6px 20px rgba(0,0,0,.68) !important;object-fit:contain !important;background:#0a0b0f !important;'],
['#eld-sp-portrait-pop .eld-pp-zoomhint', 'position:absolute !important;right:12px !important;bottom:12px !important;padding:2px 6px !important;border-radius:8px !important;background:rgba(8,10,16,.76) !important;border:1px solid rgba(212,175,55,.45) !important;color:#ffe699 !important;font-size:9px !important;pointer-events:none !important;'],
['#eld-sp-portrait-pop .eld-pp-nav', 'flex:0 0 auto !important;display:flex !important;align-items:center !important;justify-content:center !important;flex-wrap:wrap !important;gap:5px !important;padding:6px 8px 4px !important;background:rgba(12,10,8,.96) !important;border-top:1px solid rgba(255,255,255,.07) !important;'],
['#eld-sp-portrait-pop .eld-pp-nbtn', 'cursor:pointer !important;padding:2px 8px !important;border-radius:9px !important;border:1px solid rgba(154,214,255,.45) !important;background:rgba(18,32,48,.88) !important;color:#d6ecff !important;font-size:10.5px !important;line-height:1.35 !important;font-family:inherit !important;'],
['#eld-sp-portrait-pop .eld-pp-vtxt', 'font-size:10px !important;color:#cde4f5 !important;padding:1px 6px !important;border-radius:8px !important;background:rgba(255,255,255,.07) !important;white-space:nowrap !important;'],
['#eld-sp-portrait-pop .eld-pp-pin', 'cursor:pointer !important;padding:2px 7px !important;border-radius:9px !important;border:1px solid rgba(160,180,200,.42) !important;background:rgba(26,30,38,.9) !important;color:#d2dce6 !important;font-size:10px !important;line-height:1.35 !important;font-family:inherit !important;'],
['#eld-sp-portrait-pop .eld-pp-pin.is-pin', 'border-color:#ffe082 !important;background:rgba(66,48,14,.94) !important;color:#ffe49e !important;font-weight:bold !important;'],
['#eld-sp-portrait-pop .eld-pp-ft', 'flex:0 0 auto !important;display:flex !important;align-items:center !important;justify-content:flex-end !important;gap:6px !important;padding:6px 10px 8px !important;background:#0e0c09 !important;border-top:1px solid rgba(255,255,255,.06) !important;'],
['#eld-sp-portrait-pop .eld-pp-act', 'cursor:pointer !important;padding:4px 9px !important;border-radius:4px !important;font-size:10.5px !important;font-family:inherit !important;line-height:1.3 !important;']

];
function dualSel(s) {
return s.split(',').map(function (p) {
var c = p.trim(), alt = c.replace(/\.eld-(?!(?:pc-mode|skin-frost|skin-crimson|prose-on|vn-off|sp-folded|sp-mini|b-locked|hp-low|sp-qbar|sp-qbtn|sp-ctxbar|sp-ctxbtn|dlg|sys-line|dm-t-|tod-|vn-|live-tag|diff-|arr-|is-injured|is-fav-high|emo-|audit-|onboard-|wx-|sc-cardbtn|sp-pname|pp-)\b)/g, '.custom-eld-');
return alt === c ? c : (c + ',' + alt);
}).join(',');
}
var cssEl = doc.createElement('style');
cssEl.id = SID; cssEl.setAttribute('data-v', '7510');
cssEl.textContent = rawRules.map(function (r) { return dualSel(r[0]) + '{' + r[1] + '}'; }).join('') + '@keyframes eldHpPulse{0%,100%{opacity:1}50%{opacity:.55}}@keyframes eldWxSnow{0%{background-position:0 0}100%{background-position:40px 240px}}@keyframes eldWxRain{0%{background-position:0 0}100%{background-position:-36px 90px}}@keyframes eldWxAurora{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}@keyframes eldWxSand{0%{background-position:0% 0}100%{background-position:200% 0}}';
doc.head.appendChild(cssEl);
var _scSt = doc.getElementById('eld-ui-scale-css'); if (_scSt) doc.head.appendChild(_scSt);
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
var oCell=qOne(card,'eld-sp-ocell');
if(!oCell&&grid){
  oCell=doc.createElement('div');oCell.className='eld-sp-cell eld-sp-ocell';oCell.style.gridColumn='1/-1';
  oCell.innerHTML='<div class="eld-sp-ch">🛡️ 副手 / 盾牌</div><div class="eld-sp-cv eld-sp-oval">无</div>';
  if(bCell&&bCell.parentNode===grid)grid.insertBefore(oCell,bCell);else grid.appendChild(oCell);
}
var _offTxt='无';
if(wCell&&wCell.children.length>=2){
  var _wRaw0=(wCell.children[1].textContent||'').trim();
  var _mSpW=_wRaw0.match(/^(.+?)\s*[＋+]\s*((?:【[^】]+】)?[^＋+]*盾[^＋+]*)$/)||_wRaw0.match(/^(.+?)\s*[|｜]\s*(?:副手|盾牌|盾)[：:]\s*(.+)$/);
  if(_mSpW){wCell.children[1].textContent=_mSpW[1].trim();_offTxt=_mSpW[2].trim();}
}
if(_offTxt==='无'){
  try{var _lsO=getLatestStat();if(_lsO&&_lsO.副手&&_lsO.副手!=='无'&&card===doc.querySelectorAll('.eld-sp-card, .custom-eld-sp-card')[doc.querySelectorAll('.eld-sp-card, .custom-eld-sp-card').length-1])_offTxt=String(_lsO.副手).trim();}catch(e){}
}
tagCell(wCell, true);
tagCell(aCell, false);
if(oCell&&oCell.children.length>=2){
  var _oVal=oCell.children[1];
  if(_offTxt&&_offTxt!=='无')_oVal.textContent=_offTxt;
  var _oFin=(_oVal.textContent||'').trim();
  if(_oFin&&_oFin!=='无'&&!/^\$\d+$/.test(_oFin)){
    oCell.style.display='';
    var _oDm=_oFin.match(/耐久\s*(\d+)\s*%/),_oDur=/破损\s*0%?|耐久\s*0%/.test(_oFin)?0:(_oDm?Math.max(0,Math.min(100,parseInt(_oDm[1],10))):100);
    var _oHdr=oCell.children[0],_oStat=_oHdr.querySelector('.eld-gear-stat');
    if(!_oStat){_oStat=doc.createElement('span');_oStat.className='eld-gear-stat';_oHdr.appendChild(_oStat);}
    var _oPool=/【(?:圣遗|准圣遗)/.test(_oFin)?'∞':(/【狱/.test(_oFin)?'6500':(/【(?:史诗|禁忌)/.test(_oFin)?'4500':(/【魔导/.test(_oFin)?'2200':(/【精铸/.test(_oFin)?'1000':'400'))));
    _oStat.textContent='挡伤池'+_oPool+' · '+_oDur+'%';
    _oVal.style.color='';_oVal.style.cursor='pointer';
    _oVal.onclick=function(ev){ev.stopPropagation();var _oClean=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();var _oTm=_oFin.match(/^【([^】]+)】/),_oTier=_oTm?_oTm[1].replace(/·传家$/,''):'凡铁';var _oShp=/圆盾|轻盾|小盾/.test(_oClean)?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(/塔盾|重盾|大盾|壁垒盾/.test(_oClean)?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');var _oBp=/圣遗|准圣遗/.test(_oTier)?'∞（永不破损）':(_oTier==='狱'?'6,500 点':(_oTier==='史诗'||_oTier==='禁忌'?'4,500 点':(_oTier==='魔导'?'2,200 点':(_oTier==='精铸'?'1,000 点':'400 点'))));var _oSk=/圣遗|准圣遗/.test(_oTier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(_oTier==='狱'?'【盾技】熔炉焦盾震(24MP)':(_oTier==='史诗'||_oTier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(_oTier==='魔导'?'【盾技】星辉护盾墙(16MP)':(_oTier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));var _oRows=['<div class="dm-row"><span class="dm-tag">副手盾牌</span><span class="dm-tag">品阶：'+esc(_oTier)+'</span><span class="dm-tag">当前耐久：'+_oDur+'%</span></div>','<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.15.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_oShp+'</b></div><div>基准挡伤耐久池：<b style="color:#9ee8ff;">'+_oBp+'</b>（【资质】磐石铁骨+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_oSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>'];if(typeof openDetailModal==='function')openDetailModal(_oFin,_oRows.join(''));};
  }else{
    _oVal.textContent='无（单手兵器可配圆盾/鸢盾/塔盾）';
    _oVal.style.color='#786c54';_oVal.style.cursor='';_oVal.onclick=null;
  }
}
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
topWin.__eldDetEsc=function(e){if(e&&e.key==='Escape'){if(doc.getElementById('eld-vn-lightbox')||doc.getElementById('eld-sp-portrait-pop'))return;closeDetailModal();}};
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
{re:/荆棘/,n:'荆棘',t:'防具铭文',d:'防具常驻：受近战攻击时反弹 15% 伤害；赋予【防具】荆棘反震护盾(16MP)，持盾期间受近战反弹 25%（与防具荆棘叠加封顶 35%，远程与法术不触发）。'},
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
{re:/重甲压制/,k:'盾体与武斗专长',n:'【专长】重甲压制',fx:'穿戴重甲或防具减伤 ≥45% 时，免疫【迟缓】且常规攻击对敌方护盾与盾牌耐久造成双倍破坏；穿重甲持鸢盾/塔盾时抵消敌方重刃破甲 50% 的破盾穿透。',src:'铁砧堡锻造公会 / 加雷斯男爵军屯。'},
{re:/铁壁弹反/,k:'盾体与武斗专长',n:'【专长】铁壁弹反',fx:'持盾弹反基础成功率 +15%（封顶升至 85%）、连弹衰减减半（-7.5%/次），弹反失手易伤由 120% 降至 105%，且成功必打断常规蓄力。',src:'曙光壁垒克蕾雅 / 圣星钟楼佩特拉指点。'},
{re:/元素庇护盾/,k:'盾体与武斗专长',n:'【专长】元素庇护盾',fx:'持盾防御时可将魔法/元素直伤的 40%（魔导及以上盾 55%）转由盾耐久承伤，并有 50% 概率隔绝附带的燃烧与寒霜异常（剧毒/流血仍穿透）。',src:'圣殿大团长阿黛尔 / 晨曦圣女赛西莉亚指点。'},
{re:/极速二连/,k:'暴击与连击专长',n:'【专长】极速二连',fx:'普攻与 ≤12MP 单体战技（技能熟练度达【2阶·精通】起放宽至原 ≤16MP）追加 1 次副手连击（基础 45% 威力，随该技能熟练度升至 50%/55%/62%/70%，独立判定暴击与毒血；触发 4 阶✦极意技能时继承其异变特效并有 25% 概率返蓝）。',src:'黑鸦义盗蕾雯 / 白夜暗刃赛琳指点。'},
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
{re:/孤狼死斗/,k:'幸运与奇策专长',n:'【专长】孤狼死斗',fx:'场上我方仅主角 1 人参战（无在场伙伴参战）时，自身全伤害 +20%、受击 -15% 且每回合末自愈 5% 生命。',src:'铁棘塔试炼 / 四大竞技擂台连胜。'},
{re:/赤曜真魔解放/,k:'炼狱血脉天赋（不占专长槽）',n:'🔥 【血脉】赤曜真魔解放',fx:'曜角太古真魔种族固有主动底牌（15 MP · 持续 3 回合 · 每战限 1 次）：魔角与魔尾爆燃赤金真火，全伤 +28%、噬魂吸血翻倍至 16%、暴击 +12% 且免疫常规控制。',src:'曜角太古真魔天生血脉自带（直接归属种族加成，不占用 1 资质 + 4 专长槽位）。'},
{re:/渎圣赤火/,k:'炼狱血脉天赋（不占专长槽）',n:'🔥 【血脉】渎圣赤火',fx:'下界炼狱血脉天生克制圣裔与机械天使：免疫圣裔破魔增伤，破盾伤 +50%、令圣裔受疗 -35%（曜角太古真魔 -45%）、对圣裔增伤 +22%（曜角 +28% 且穿甲 +15%）。',src:'炽渊炼狱五族天生血脉自带（不占用 1 资质 + 4 专长槽位）。'},
{re:/绝命暴君威压/,k:'女王独有特性（Boss 专属）',n:'👑 【女王特性】绝命暴君威压',fx:'赤狱至高女王赫卡蒂娅独有的帝王威压：低位格生灵直视其熔金竖瞳须过意志检定，唯有敢平视讨价还价者方能博得其青睐。',src:'赤狱女王赫卡蒂娅独有（不占常规专长槽）。'},
{re:/血契不可违/,k:'女王独有特性（Boss 专属）',n:'👑 【女王特性】血契不可违',fx:'赤狱女王赫卡蒂娅亲笔签下的《赤曜血典》血契绝对不可违背——哪怕对象是敌人或猎物，她亦以王庭信誉履约到底。',src:'赤狱女王赫卡蒂娅独有（不占常规专长槽）。'}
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.15.0实时实算'))+'</span></div>');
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
{re:/绯铃角魔/,t:'自然秘裔 · 绯铃角魔（绯铃花海）',note:'中南花海纯女角魔秘裔，善风火铃音与灵巧闪避。',j:{'法师':'风火法伤 +8% · 铃音控场 +6%','游侠':'远伤 +6% · 闪避 +6%','咒术师':'铃咒控场 +8% · 耗蓝 -6%'}},
{re:/极北雪兔|雪兔裔/,t:'自然秘裔 · 极北雪兔裔（寒镜雪洼）',note:'极北冰谷纯女雪兔秘裔，冰泉疗盾与雪地身法极佳。',j:{'祭司':'冰泉疗盾 +8% · 耗蓝 -6%','游侠':'雪地闪避 +7% · 暴击 +5%','法师':'冰系法伤 +8% · 抗寒 +30%'}},
{re:/森林妖精/,t:'自然秘裔 · 森林妖精（铃兰荫林）',note:'翡翠北麓纯女花林妖精，自然治愈与节蓝出众。',j:{'祭司':'森灵疗愈 +9% · 耗蓝 -6%','法师':'自然法伤 +8% · 耗蓝 -6%','游侠':'微光闪避 +7% · 远伤 +5%'}},
{re:/羽蛇裔/,t:'镜海异裔 · 羽蛇裔（维涅齐亚星象贵族）',note:'跨洋水城虹彩天羽族，风雷星象与空战极强。',j:{'法师':'风雷/星象法伤 +8% · 耗蓝 -6%','游侠':'空战远伤 +7% · 闪避 +6%','祭司':'星辉疗盾 +8%'}},
{re:/月光蛾裔/,t:'镜海异裔 · 月光蛾裔（维涅齐亚夜宴幻香）',note:'月夜磷粉幻香灵裔，咒控与暗夜影袭拔群。',j:{'咒术师':'幻香控场 +8% · 咒伤 +7%','刺客':'夜影闪避 +7% · 暴击 +6%','法师':'月华法伤 +7% · 耗蓝 -6%'}},
{re:/白玉石像鬼/,t:'镜海异裔 · 白玉石像鬼裔（昼静夜醒双翼）',note:'水城钟楼白玉石翼守卫，重甲韧性与俯冲破甲兼备。',j:{'战士':'重甲减伤 +5% · 物伤 +8%','游侠':'俯冲物伤 +6% · 穿甲 +6%','龙骑士':'翼冲物伤 +7% · 韧性 +4%'}},
{re:/琉璃水母/,t:'镜海异裔 · 琉璃水母裔（星纱海月·水陆双息）',note:'水陆双息星纱灵族，水月疗盾与麻痹控场兼修。',j:{'祭司':'水月疗盾 +9% · 耗蓝 -6%','法师':'水/雷法伤 +8% · 耗蓝 -6%','咒术师':'麻痹控场 +8%'}},
{re:/秘银发条偶/,t:'镜海异裔 · 秘银发条偶（黄铜星轨自律偶）',note:'精密星轨炼金人偶，极低耗蓝、厚盾与机械连射兼优。',j:{'法师':'星轨法伤 +8% · 耗蓝 -8%','战士':'护盾 +7% · 减伤 +5%','游侠':'机械连射 +7% · 暴击 +5%'}},
{re:/曜角太古真魔|曜角真魔/,t:'🔥 炽渊炼狱王族 · 曜角太古真魔（1.8×超速成长）',note:'独立免认证全兵器免跨职，常驻全伤+10%/穿+8%/减8%/吸血8%/火暗抗35%，专属【赤曜真魔解放】与8项魔皇技；对魔族压制+50%，对圣裔渎圣+28%/碎盾+50%/蚀愈-45%（人族除罗布尔见而诛之）。',j:{'战士':'魔皇全兵器通用 +10%','游侠':'魔皇全兵器通用 +10%','刺客':'魔皇全兵器通用 +10%','法师':'魔皇全兵器通用 +10%','咒术师':'魔皇全兵器通用 +10%','祭司':'魔皇全兵器通用 +10%','龙骑士':'魔皇全兵器通用 +10%'}},
{re:/烬火贵裔|灰烬圣裔/,t:'🔥 炽渊炼狱 · 烬火贵裔（2.0×双倍血脉）',note:'熔金余烬脉纹锻造世家，+25%血蓝/+20%基伤，专属三阶锻炎狱血技，炎抗30%、对魔族+35%、渎圣+22%。',j:{'战士':'重兵物火 +10% · 韧性 +6%','法师':'熔焰法伤 +10% · 炎抗30%','咒术师':'余烬咒伤 +9% · 破甲 +6%'}},
{re:/冥灯烛裔|渡魂灯灵/,t:'🔥 炽渊炼狱 · 冥灯烛裔（2.0×双倍血脉）',note:'悬浮血白引魂灯执事灵裔，+25%血蓝/+20%基伤，专属三阶渡魂狱血技，魂抗25%、对魔族+35%、渎圣+22%。',j:{'咒术师':'魂咒 +10% · 控场 +8% · 魂抗25%','法师':'冥火法伤 +10% · 魂抗25%','祭司':'安魂控场 +8% · 护盾 +7%'}},
{re:/夜光菌灵|绯伞菌灵|炭灰菌灵/,t:'🔥 炽渊炼狱 · 夜光菌灵（2.0×绯伞/炭灰双支）',note:'活体夜光菌伞冠暗黑精怪，+25%血蓝/+20%基伤，专属三阶孢雾疗毒技，免热毒、对魔族+35%、渎圣+22%。',j:{'祭司':'疗愈与孢盾 +10% · 免热毒','法师':'孢毒/愈法 +10% · 免热毒','咒术师':'致幻孢控 +10% · 免热毒'}},
{re:/三尾狱犬裔|刻耳柏洛斯裔/,t:'🔥 炽渊炼狱 · 冥门三尾狱犬裔（2.0×双倍血脉）',note:'三条燃烬黑尾冥门战族，+25%血蓝/+20%基伤，专属三阶冥门撕咬斩杀技，对魔族+35%、渎圣+22%。',j:{'战士':'连击追伤 +10% · 穿甲 +10%','刺客':'穿甲 +10% · 暴击 +5%','游侠':'追猎破甲 +10% · 暴击 +5%'}},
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.15.0实算）</strong>'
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.15.0 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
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
dk_form:['🐉 龙血局部显化（战斗 V3.15.0 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.15.0 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.15.0 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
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
'<div class="dm-row"><strong>🗣️ 负面风评（-40 恶名流言 / -70 妖魔化造谣）</strong><div>坊间窃语诋毁甚至夸大编造黑料，正派店家冷眼抬价并可能暗中报信给审判庭/赏金猎人；但在【锈钥匙】黑市与法外三港反因凶名震慑混混或获邪教暗探拉拢。</div></div>'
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
}else if(cat==='off'||/圆盾|鸢盾|塔盾|壁垒盾|圣盾|焦盾|护盾牌/.test(cleanNm)){
  var _shShp=/圆盾|轻盾|小盾/.test(cleanNm)?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(/塔盾|重盾|大盾|壁垒盾/.test(cleanNm)?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');
  var _shBp=/圣遗|准圣遗/.test(tier)?'∞（永不破损）':(tier==='狱'?'6,500 点':(tier==='史诗'||tier==='禁忌'?'4,500 点':(tier==='魔导'?'2,200 点':(tier==='精铸'?'1,000 点':'400 点'))));
  var _shSk=/圣遗|准圣遗/.test(tier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(tier==='狱'?'【盾技】熔炉焦盾震(24MP)':(tier==='史诗'||tier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(tier==='魔导'?'【盾技】星辉护盾墙(16MP)':(tier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));
  rows.push('<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.15.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_shShp+'</b></div><div>基准挡伤耐久池：<b style="color:#9ee8ff;">'+_shBp+'</b>｜当前耐久：<b>'+durInf.dur+'%</b>（【资质】磐石铁骨+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_shSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>');
}else if(cat==='arm'){
if(/鞍/.test(cleanNm)){
var sdInfo=tier==='史诗'||/王鞍/.test(cleanNm)?'免伤+20% · 闪避+16% · 合击+30% · 合击回10%MP':/誓约织锦/.test(cleanNm)?'免伤+18% · 闪避+14% · 人马合击+25%':tier==='魔导'?'免伤+15% · 闪避+12% · 合击+20% · 赶路-20%':tier==='精铸'?'免伤+10% · 闪避+8% · 合击+10%':'免伤+5% · 闪避+5%（解锁骑乘）';
rows.push('<div class="dm-row"><strong>🪑 独立马鞍加成</strong><div>'+sdInfo+'</div></div>');
}else{
var isDrgScale=/^(?:幼鳞|坚鳞|魔鳞|古鳞|太古龙鳞)$/.test(tier);
var aM=(tier==='圣遗'||tier==='太古龙鳞')?82:tier==='准圣遗'?79:(tier==='史诗'||tier==='禁忌'||tier==='古鳞')?75:(tier==='魔导'||tier==='魔鳞')?60:(tier==='精铸'||tier==='坚鳞')?45:(tier==='凡铁'||tier==='幼鳞')?25:0;
var dSc2=durInf.dur>=60?1:(durInf.dur>=30?0.85:(durInf.dur>=1?0.6:0));
var isHv=/重甲|重战甲|板甲|全身铠|重铠|重鳞|重胸甲|魔铠|焦铁重铠|半身甲|铁甲/.test(cleanNm);
var isCl=/法袍|礼裙|礼装|舞衣|女仆|丝绒|长裙|短裙|软裙|软袍|布装|祭司袍|王袍|修女|短衫|纱裙|舞裙|长袍|袍/.test(cleanNm)&&!isHv;
var _wLbl=isHv?'🛡️ 重甲（物理减伤+8%·受暴伤-15%·免迟缓·闪避-5%；法/刺/游强穿施法+25%MP）':(isCl?'🧵 布甲（魔抗+10%·施法-8%MP·回合末回蓝+3%·物理减伤-8%）':'🦊 轻甲（闪避+6%·暴击+3%·全职业无惩罚）');
if(!isDrgScale)rows.push('<div class="dm-row"><strong>⚖️ 护甲材质分化</strong><div>'+_wLbl+'</div></div>');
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
function _eldSkillProfMeta(skName,tp,mp,ownerKey,lvCtx){
  var th=mp<=12?[5,15,30,50]:(mp<=35?[4,10,20,35]:[2,6,12,20]);
  var cid='def';try{var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(cx&&cx.chatId)cid=String(cx.chatId);}catch(e){}
  var store={};try{store=JSON.parse(topWin.localStorage.getItem('eld_sk_prof_v1_'+cid)||'{}')||{};}catch(e){}
  var oKey=(!ownerKey||ownerKey==='__PLAYER__')?'__PLAYER__':String(ownerKey).replace(/[（(][^）)]*[）)]/g,'').trim();
  var savedCnt=(store[oKey]&&typeof store[oKey][skName]==='number')?store[oKey][skName]:0;
  var baseTier=0;
  if(oKey!=='__PLAYER__'){
    var lm=String(lvCtx||'').match(/Lv\.?\s*(\d+)/i),lv=lm?parseInt(lm[1],10):1;
    baseTier=lv>=55?4:(lv>=35?3:(lv>=20?2:(lv>=10?1:0)));
  }
  var floorCnt=baseTier>0?th[baseTier-1]:0;
  var cnt=Math.max(savedCnt,floorCnt);
  var tier=cnt>=th[3]?4:(cnt>=th[2]?3:(cnt>=th[1]?2:(cnt>=th[0]?1:0)));
  var names=['0阶·初学','1阶·娴熟','2阶·精通','3阶·化境','4阶·✦极意'];
  var dmgs=['+0%','+8%','+16%','+24%','+35%'];
  var mps=['100%','85%','75%','80%','95%'];
  var mutMap={
    '全力挥击':'✦ 破势重挥：额外 +25% 破甲，对蓄力目标 35% 概率打断破招',
    '裂甲重斩':'✦ 碎甲裂斩：额外 +20% 破甲，命中挂 2 回合【破防(护甲-15%)】',
    '疾风连射':'✦ 追风连矢：暴击 +10%，追加 1 支 30% 威力追击箭',
    '淬毒突刺':'✦ 蚀骨毒刺：毒伤升至 7%/回合，命中中毒目标立即引爆 1 次毒伤',
    '元素火球':'✦ 爆炎连珠：必挂 2 回合燃烧，溅射 1 名其余敌人 40% 伤害',
    '暗影侵蚀':'✦ 蚀影破魔：额外 +20% 穿甲，吸取造成伤害 15% 生命',
    '战地急救':'✦ 圣息急救：额外净 1 负面并附 15% 疗量薄盾',
    '微光治愈':'✦ 圣息急救：额外净 1 负面并附 15% 疗量薄盾',
    '疾步闪避':'✦ 残影瞬步：闪避升至 2 次且下次攻击增伤升至 +45%',
    '暗影潜行':'✦ 残影瞬步：闪避升至 2 次且下次攻击增伤升至 +45%',
    '魔力感知':'✦ 真视破绽：额外标记 1 名敌方并回复 5% 最大魔力',
    '旋风横扫':'✦ 裂风旋斩：范围余波升至 80%，额外 +10% 破甲',
    '龙血破锋斩':'✦ 龙煌破锋：额外 +15% 穿甲，暴击返还 20% 耗蓝',
    '圣焰龙锋斩':'✦ 龙煌破锋：额外 +15% 穿甲，暴击返还 20% 耗蓝',
    '黑曜裂渊爪':'✦ 渊爪裂魂：额外 +15% 穿甲，噬魂吸血额外 +8%'
  };
  var isH=/治愈|圣愈|急救|泉涌|微光|甘露|甘霖|暖愈|复苏|治疗|净化|净毒|清毒|回春|滋养|圣光愈|圣泉咏叹/.test(skName);
  var isS=/护盾|缓冲盾|护壁|覆甲壁|镜花盾|灵盾|壁垒|守护|庇护|偏折|结界|力场|圆阵|铁壁阵|奥术盾|穹顶盾|圣域阵|千炉赤铁壁/.test(skName)&&!/反击剑/.test(skName);
  var isU=/魔力感知|疾步闪避|暗影潜行|影幕隐匿|星辉增幅|疾风护身架势|猫步疾影|猎犬破绽嗅探|瞬跃脱身/.test(skName);
  var mutDesc=mutMap[skName]||(isH?'✦ 极意回春：溢出治疗 35% 转护盾（叠圣泉余晖至 65%）并净 1 负面':(isS?'✦ 极意反壁：护盾附带近战反伤（无荆棘附 15%，已有荆棘升至 30%）':(isU?'✦ 极意灵动：施放额外回复 5% 最大魔力':(/魔法|大魔法|咒术|神术|龙息/.test(tp)?'✦ 极意共鸣：元素反应返蓝 15% 或额外 +10% 穿甲':'✦ 极意破锋：额外 +15% 穿甲、暴击 +8%（群攻余波 +15%）'))));
  var nextNeed=tier<4?th[tier]:th[3];
  var pct=tier>=4?100:Math.min(100,Math.round(cnt*100/Math.max(1,nextNeed)));
  return {owner:(oKey==='__PLAYER__'?'主角独立记录':(oKey+' 独立记录')),tier:tier,cnt:cnt,next:nextNeed,pct:pct,th:th,name:names[tier],dmg:dmgs[tier],mp:mps[tier],mut:mutDesc,effMp:Math.max(1,Math.round(mp*[1,0.85,0.75,0.80,0.95][tier]))};
}
function showSkillDetail(raw,lvCtx,ownerKey){
var s=_eldT2S(String(raw||'')).trim(),mt=s.match(/【([^】]+)】/),tp=mt?mt[1]:'通用';
var mm=s.match(/[（(\[【][^）)\]】]*?(\d+)\s*(?:MP|魔力|蓝)[^）)\]】]*?[）)\]】]/i)||s.match(/(\d+)\s*(?:MP|魔力)/i);
var mp=mm?parseInt(mm[1],10):(/奥义|大魔法/.test(tp)?60:/圣技|龙息/.test(tp)?18:/战技|龙技|魔法|咒术|神术|武器|防具|马铠|魔皇技|狱血技/.test(tp)?12:6);
var pureNm=s.replace(/^[\s*•·-]*【[^】]+】/,'').replace(/[（(\[【][^）)\]】]*(?:MP|魔力|蓝)[^）)\]】]*[）)\]】]/gi,'').replace(/\s*\d+\s*(?:MP|魔力|蓝)\s*/gi,'').trim()||s;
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
if(/荆棘|反震/.test(s))exNotes.push('<div style="color:#c9a24a;">🌵 荆棘反震：持盾期间受近战攻击反弹 25%（与防具荆棘铭文 15% 叠加封顶 35%，远程/法术不触发）。</div>');
if(/炽焰龙息|爆炎|红莲|炼狱|真红龙息|深渊黑焰|雷炎超载|残霜余烬|霜焰融爆|熔岩震荡|灼爪|晨曦霜焰天坠|灭世熔雷天罚/.test(s)&&!/极夜/.test(s))exNotes.push('<div style="color:#ff9e64;">🔥 燃烧异常：附加 2 回合【燃烧】（每回合 -6% HP 且护甲减伤 -15%）；爆炎俯冲爪可提前引爆造成 12% 额外爆发！</div>');
if(/寒霜|冰息|冻僵|永冻|绝对零度|冰棺|霜晶|极夜|暗冰/.test(s))exNotes.push('<div style="color:#9ad6ff;">🧊 寒霜与冻僵：附加 2 回合【寒霜】（敌伤 -10%、闪避 -20%），高概率或叠层触发【冰封冻僵】跳过整回合行动！</div>');
if(/极夜超导|极夜永冻/.test(s))exNotes.push('<div style="color:#c79eff;">⚡ 超导碎甲：双脉极夜专属，令目标护甲减伤额外削弱 30%（持续 2 回合）！</div>');
if(/雷炎超载|熔雷|熔穹雷/.test(s))exNotes.push('<div style="color:#ffd57a;">💥 超载破招：双脉雷炎专属，额外穿甲 25% 并直接打断首领蓄力！</div>');
if(/霜焰融爆|残霜余烬|晨曦霜焰天坠/.test(s))exNotes.push('<div style="color:#ffe082;">🔥❄️ 霜焰自主融化：冰火交织自带 +15% 融化爆发（配【元素共鸣】升至 +30%）！</div>');
if(tp==='马铠')exNotes.push('<div style="color:#a8ebd8;">🐎 人马专属马铠主动技（马铠破损 0% 或卸下时禁用）。</div>');
if(tp==='武器')exNotes.push('<div style="color:#a6956c;">⚔️ 绑定当前佩戴武器（跨职业武器或耐久归零时禁用）。</div>');
if(tp==='防具')exNotes.push('<div style="color:#a6956c;">🛡️ 绑定当前穿戴防具（防具卸下或耐久归零时禁用）。</div>');
var pf=_eldSkillProfMeta(pureNm,tp,mp,ownerKey,lvCtx);
var rows=[
'<div class="dm-row"><span class="dm-tag">系别：'+esc(tp)+'</span><span class="dm-tag">耗蓝：'+pf.effMp+' MP'+(pf.effMp!==mp?'（原'+mp+'）':'')+'</span><span class="dm-tag">技能倍率：'+mult+'</span></div>',
'<div class="dm-row" style="border-color:'+(pf.tier>=4?'#f0c960':'#5c4b2e')+';background:#15110a;"><strong style="color:#ffe699;">⚡ 熟练度 · '+esc(pf.name)+'（'+esc(pf.owner)+'）</strong><div class="dm-pbar"><div class="dm-pfill" style="width:'+pf.pct+'%;"></div></div><div style="font-size:10px;color:#d6c69c;">进度：<b>'+pf.cnt+' / '+pf.next+'</b> 次（阈值 '+pf.th.join('/')+'）｜当前效果：威力/疗盾 <b style="color:#9be0a8;">'+pf.dmg+'</b> · 蓝耗 <b>'+pf.mp+'</b></div><div style="font-size:10px;margin-top:3px;color:'+(pf.tier>=4?'#ffe48f':'#a6956c')+';">'+(pf.tier>=4?'✅ 已觉醒异变：':'🔒 4阶异变预览：')+esc(pf.mut)+'</div></div>',
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.15.0 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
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
return '<div><div class="eld-sk-grp-h">'+lbl+'</div><div class="eld-chip-wrap">'+arr.map(function(sk){return '<span class="eld-sk-chip '+cls+'" data-eld-skill="'+esc(sk)+'" data-eld-ctx="'+esc(lvTxt)+'" data-eld-skowner="__PLAYER__">'+esc(sk)+' <span class="eld-item-i">ⓘ</span></span>';}).join('')+'</div></div>';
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
var _ELD_NPC_FAC={"赫卡蒂娅":"i","贝洛娜":"i","维尔加":"i","赛芙琳":"i","绯黛":"i","冥织":"i","烬灯":"i","莫莉亚":"i","灰笠":"i","刻尔维娅":"i","鸦瞳":"i","芙萝伦丝":"s","玛蒂尔达":"s","斯卡蕾特":"s","佩拉":"s","科琳娜":"s","奈丽雅":"s","阿米拉":"n","塔玛拉":"n","迦娜":"n","娜迪亚":"n","雅斯敏":"n","妮菲塔丽":"n","切莱丝特":"v","比安卡":"v","索蕾娅":"v","佩特拉":"v","缪琳":"v","洛蕾塔":"v","瓦妮莎":"v","珂赛特":"v","娜塔莎":"v","洛伦佐":"v","尼希尔":"m","蜜铃":"n","铃薇":"n","雪糯":"n","米霜":"n","青芽":"e","铃露":"e","空条馄饨":"d","莎拉":"m","娜娜":"d","小红":"d","艾拉丝":"d","艾莉希亚":"h","薇薇安":"h","蕾娜":"n","塞拉菲娜":"n","阿斯塔莉亚":"d","米娅":"d","卡琳娜":"d","莫甘娜":"m","贝阿朵莉丝":"m","莉莉姆":"m","赛西莉亚":"h","莫里斯":"h","莉莉安":"h","玛莎":"h","加雷斯":"h","菲奥娜":"h","露露":"h","卡蜜拉":"m","芙蕾雅":"m","丝缇娜":"m","巴尔萨泽":"m","希尔薇娅":"e","艾琳娜":"e","芙洛拉":"e","塞拉斯":"e","维多利亚":"d","巴克":"d","托比":"d","索林":"n","灰鼠":"n","克劳德":"n","露娜":"n","莉亚娜":"n","蕾欧娜":"n","巴顿":"n","奥菲莉亚":"h","伊莎贝拉":"h","莱拉":"h","可可":"n","芙兰卡":"n","艾薇琳":"h","奥萝拉":"e","诺薇娅":"n","夏洛特":"s","克洛伊":"h","塞壬娜":"s","帕芙":"s","萨菲拉":"m","希尔菲":"n","露蜜儿":"m","布蕾尔":"n","克蕾雅":"h","洛琳":"h","赛琳":"h","索菲亚":"h","诺拉":"h","绯莉娅":"d","莉薇娅":"d","雷娜塔":"d","塞薇拉":"m","瓦伦蒂娜":"m","梅菲丝":"m","芬里尔娅":"m","艾尔菲娜":"e","洛蕾莱":"s","掌柜白露":"n","绯夜":"n","希娅":"s","莉兹":"m","艾丝特尔":"d","爱茵莱斯特":"d","卡珊德拉":"h","格温多琳":"h","艾莉诺":"h","洛兰":"h","科莱特":"h","奥古斯都":"h","罗莎琳德":"n","温蒂":"n","蕾雯":"n","扎哈拉":"n","阿斯特丽德":"s","玛格达":"n","赫莲娜":"h","希尔达":"h","贝琳达":"h","玛琳娜":"s","阿黛尔":"h","瓦尔基娅":"m","西格莉德":"m","涅菲莉娅":"m","阿莱莎":"m","索兰雅":"d","瓦莱丽亚":"d","布伦希尔德":"d","赛蕾娜":"n","黛安娜":"h","塞西尔":"s","萝丝":"s","维拉":"n","瓦伦":"h","蕾蒂西亚":"m","芙蕾丝":"d","奥德里奇":"h","朱迪思":"h","克劳迪娅":"h","维奥莱特":"h","米拉贝尔":"h","米拉蕾娅":"s","维斯珀·暗潮":"m","巴博萨":"s","卡特琳娜":"s","潜渊老杰克":"s","卢克蕾齐娅":"m","老木匠汉克":"n","妮可拉":"m","希露":"h","菲尔":"e","露西娅":"h","奥蕾莉丝":"d","伊芙琳":"m","希尔芙":"e","塞莱斯蒂娅":"s","阿斯特拉":"n","米蕾娅":"h","贝拉":"h","修女艾玛":"h","梅琳":"n","琴音":"n","莉莉丝":"m","瑟琳娜":"m","维克托":"m","薇尔":"m","克拉拉":"h","老约翰":"s","霜翼":"d","莫瑞丝":"n","夜璃":"n","蕾拉妮":"n","蒂芙尼":"m","黛西":"m","布伦达":"n","雪绒":"n","风铃":"n","米露":"c","翠蔓":"n","赤璃":"m","希波吕忒":"n","米莉亚":"n","阿塔兰忒":"n","伊丽丝":"n","维蕾娜":"d","露米娜":"d","缇娅":"d","莓糖":"d","巴尔克":"d","绯晶":"d","珀光":"d","赤岩":"d","翠鳞":"m","汐雅":"m","糯糯":"m","玛格丽特":"h","克莱尔":"h","安洁":"h","佩妮":"h","叽咕":"n","洛蒂":"n","菲莉丝":"h","珊妮":"s","芷兰":"n","枫影":"n","露芽":"n","银枝":"n","粟米":"h","烈影":"h","白果":"h","小铛":"m","幽璃":"m","织月":"m","莹泡":"m","绯蕊":"n","晴羽":"n","沙琳":"n","星璃":"c","幽纱":"m","炽绒":"n","凛晶":"n","碎岩":"m","瑶瑶":"n","塞勒涅":"c","星岚":"c","璃月":"c","星遥":"c","绵朵":"c","绒雪":"c","诺克蒂娅":"d","菲雪":"d","伊瑟琳":"d","灵罗娃娃":"h","格温":"h","米莉":"h","雪莉":"d","烬翼":"d","卡洛琳":"s","玛拉基":"m","德拉科":"m","莫德":"m","艾玛":"h","白露":"n","汉克":"n","老杰克":"s","维斯珀":"m","泡芙":"s","小泡芙":"s","格雷":"n","艾斯特尔":"d","塞西莉亚":"h","赛勒涅":"c","赛壬娜":"s","赛拉菲娜":"n","赛拉斯":"e","赛西尔":"s","赛薇拉":"m","塞琳":"h","塞蕾娜":"n","希尔薇":"e","艾尔菲":"e","银枝婆婆":"n","阿瑶":"n","贝阿特丽丝":"m","维蕾娜·圣罗兰":"d","艾莉希亚·圣瓦伦丁":"h","奥蕾莉丝·蒂娜":"d","贝拉·冯·海因茨":"h","洛兰伯爵":"h","玛莎大婶":"h","大副老约翰":"s","珊瑚姬":"s","诺艾尔":"h","露丝卡":"d","薇奥拉":"e","汐琳":"s","瑟兰":"m","瑟莉丝":"d","法芙娜":"d","莫妮卡":"n","温妮":"h","格蕾塔":"s","艾米雅":"h","丝黛拉":"m","布兰琪":"h","奥莉薇亚":"e","伊索尔德":"h","凯瑟琳":"h","尤菲":"m","希尔瓦娜":"e","卡西娅":"m","海伦娜":"s","星汐":"c","阿丽亚":"c","维罗妮卡":"m","米洛拉":"s","艾尔莎":"n","伊莲娜":"n","绯雪圣礼使":"h","圣诞老人":"h","女圣诞老人":"h","莉薇":"e","塞拉菲尔":"c","奥蕾拉":"c","玛尔戈斯":"m","伊芙蕾":"m","克洛维斯":"m","维斯塔":"m","墨尔维斯":"m","卡拉":"m","阿撒托莉":"m","玛尔菲":"m","梅根":"h","花婆梅根":"h","麦饼摊阿婆":"h","鲍勃":"n","车夫鲍勃":"n","老车夫":"n","艾达":"h","卖花婆":"h","鹿裔卖花婆":"h","皮特":"h","鞋匠皮特":"h","老修鞋匠":"h","达伦":"h","码头工达伦":"h","里昂":"n","吟游诗人里昂":"n","阿杏":"s","渔娘阿杏":"s","老吉姆":"s","吉姆":"s","奥莉":"e","露西尔":"h","克里斯汀":"m","赫斯缇亚":"d","克莉丝塔":"d","雷欧妮":"d","阿芙罗拉":"d","伊格妮丝":"d","西尔维娜":"d","索拉娅":"d","莉丝贝特":"m","芭芭拉":"n","德丽莎":"h","达芙妮":"n","尤金妮娅":"h","帕梅拉":"n","罗薇娜":"e","卡门":"s","法蒂玛":"m","娜奥米":"s","莎乐美":"m","米涅瓦":"v","奥黛丽":"m","罗克珊娜":"m","蕾吉娜":"d","耶洗别":"i"};topWin.__eldNpcFac=_ELD_NPC_FAC;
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
var _ELD_P5_COMMIT='f1a3af630641ae870006e0a680cb84c4f208d19a';
var _ELD_PORTRAIT5_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["赫卡蒂娅","贝洛娜","维尔加","赛芙琳","绯黛","冥织","烬灯","莫莉亚","灰笠","刻尔维娅","鸦瞳","赫斯缇亚","克莉丝塔","雷欧妮","阿芙罗拉","伊格妮丝","西尔维娜","索拉娅","莉丝贝特","芭芭拉","德丽莎","达芙妮","尤金妮娅","帕梅拉","罗薇娜","卡门","法蒂玛","娜奥米","莎乐美","米涅瓦","奥黛丽","罗克珊娜","蕾吉娜","耶洗别"]);
var _ELD_P5_SINGLE_A=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})([]);
var _ELD_P5_SINGLE_B=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})([]);
var _ELD_PORTRAIT5_BASES=_ELD_P5_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-5@'+_ELD_P5_COMMIT+'/portraits/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-5@'+_ELD_P5_COMMIT+'/portraits/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-5@'+_ELD_P5_COMMIT+'/portraits/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-5/'+_ELD_P5_COMMIT+'/portraits/']:[];
var _ELD_PORTRAIT5_N5_BASES=_ELD_P5_COMMIT?_ELD_PORTRAIT5_BASES.map(function(u){return u.replace('/portraits/','/portraits_nai5/');}):[];
var _ELD_PORTRAIT5_N5B_BASES=_ELD_P5_COMMIT?_ELD_PORTRAIT5_BASES.map(function(u){return u.replace('/portraits/','/portraits_nai5_b/');}):[];
var _ELD_RM_COMMIT='72a63eaf20691b65a43b90fc6fc6cfd9e078103d';
var _ELD_RM_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["丝缇娜","丝黛拉","伊丽丝","伊瑟琳","伊索尔德","伊芙琳","伊芙蕾","伊莎贝拉","伊莲娜","佩妮","佩拉","佩特拉","修女艾玛","克劳迪娅","克拉拉","克洛伊","克莱尔","克蕾雅","克里斯汀","凛晶","凯瑟琳","切莱丝特","卡拉","卡洛琳","卡特琳娜","卡珊德拉","卡琳娜","卡蜜拉","卡西娅","卢克蕾齐娅","可可","塔玛拉","塞勒涅","塞壬娜","塞拉菲娜","塞拉菲尔","塞莱斯蒂娅","塞薇拉","塞西尔","夏洛特","夜璃","奈丽雅","奥莉薇亚","奥菲莉亚","奥萝拉","奥蕾拉","奥蕾莉丝","妮可拉","妮菲塔丽","娜塔莎","娜娜","娜迪亚","安洁","小铛","尤菲","尼希尔","布伦希尔德","布伦达","布兰琪","布蕾尔","希娅","希尔瓦娜","希尔芙","希尔菲","希尔薇娅","希尔达","希波吕忒","希露","帕芙","幽璃","幽纱","扎哈拉","掌柜白露","斯卡蕾特","星岚","星汐","星璃","星遥","晴羽","朱迪思","枫影","格温","格温多琳","格蕾塔","梅根","梅琳","梅菲丝","比安卡","汐琳","汐雅","沙琳","法芙娜","洛琳","洛蒂","洛蕾塔","洛蕾莱","海伦娜","涅菲莉娅","温妮","温蒂","炽绒","烈影","爱茵莱斯特","玛尔菲","玛格丽特","玛格达","玛琳娜","玛莎","玛蒂尔达","珂赛特","珊妮","琴音","瑟兰","瑟琳娜","瑟莉丝","瑶瑶","璃月","瓦伦蒂娜","瓦妮莎","瓦尔基娅","瓦莱丽亚","白果","碎岩","科琳娜","科莱特","空条馄饨","米娅","米拉蕾娅","米拉贝尔","米洛拉","米莉","米莉亚","米蕾娅","米霜","米露","粟米","糯糯","索兰雅","索菲亚","索蕾娅","织月","绒雪","绯夜","绯莉娅","绯蕊","维多利亚","维奥莱特","维拉","维斯塔","维斯珀·暗潮","维罗妮卡","维蕾娜","绵朵","缪琳","罗莎琳德","翠蔓","翠鳞","艾丝特尔","艾尔莎","艾尔菲娜","艾拉丝","艾琳娜","艾米雅","艾莉希亚","艾莉诺","艾薇琳","艾达","芙兰卡","芙洛拉","芙萝伦丝","芙蕾丝","芙蕾雅","芬里尔娅","芷兰","莉亚娜","莉兹","莉莉丝","莉莉姆","莉莉安","莉薇娅","莎拉","莫妮卡","莫瑞丝","莫甘娜","莱拉","莹泡","菲奥娜","菲尔","菲莉丝","菲雪","萝丝","萨菲拉","蒂芙尼","蕾娜","蕾拉妮","蕾欧娜","蕾蒂西亚","蕾雯","薇奥拉","薇尔","薇薇安","蜜铃","西格莉德","诺克蒂娅","诺拉","诺艾尔","诺薇娅","贝拉","贝琳达","贝阿朵莉丝","赛琳","赛蕾娜","赛西莉亚","赤璃","赫莲娜","迦娜","铃薇","铃露","银枝","阿丽亚","阿塔兰忒","阿撒托莉","阿斯塔莉亚","阿斯特丽德","阿斯特拉","阿杏","阿米拉","阿莱莎","阿黛尔","雅斯敏","雪糯","雪绒","雪莉","雷娜塔","露丝卡","露娜","露米娜","露芽","露蜜儿","露西娅","露西尔","露露","青芽","风铃","黛安娜","黛西"]);
var _ELD_ZIJI_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["丝缇娜","丝黛拉","伊丽丝","伊瑟琳","伊索尔德","伊芙琳","伊芙蕾","伊莎贝拉","伊莲娜","佩妮","佩拉","佩特拉","修女艾玛","克劳迪娅","克拉拉","克洛伊","克莱尔","克蕾雅","克里斯汀","凛晶","凯瑟琳","切莱丝特","卡拉","卡洛琳","卡特琳娜","卡珊德拉","卡琳娜","卡蜜拉","卡西娅","卢克蕾齐娅","可可","塔玛拉","塞勒涅","塞壬娜","塞拉菲娜","塞拉菲尔","塞莱斯蒂娅","塞薇拉","塞西尔","夏洛特","夜璃","奈丽雅","奥莉薇亚","奥菲莉亚","奥萝拉","奥蕾拉","奥蕾莉丝","妮可拉","妮菲塔丽","娜塔莎","娜娜","娜迪亚","安洁","小铛","尤菲","尼希尔","布伦希尔德","布伦达","布兰琪","布蕾尔","希娅","希尔瓦娜","希尔芙","希尔菲","希尔薇娅","希尔达","希波吕忒","希露","帕芙","幽璃","幽纱","扎哈拉","掌柜白露","斯卡蕾特","星岚","星汐","星璃","星遥","晴羽","朱迪思","枫影","格温","格温多琳","格蕾塔","梅根","梅琳","梅菲丝","比安卡","汐琳","汐雅","沙琳","法芙娜","洛琳","洛蒂","洛蕾塔","洛蕾莱","海伦娜","涅菲莉娅","温妮","温蒂","炽绒","烈影","爱茵莱斯特","玛尔菲","玛格丽特","玛格达","玛琳娜","玛莎","玛蒂尔达","珂赛特","珊妮","琴音","瑟兰","瑟琳娜","瑟莉丝","瑶瑶","璃月","瓦伦蒂娜","瓦妮莎","瓦尔基娅","瓦莱丽亚","白果","碎岩","科琳娜","科莱特","空条馄饨","米娅","米拉蕾娅","米拉贝尔","米洛拉","米莉","米莉亚","米蕾娅","米霜","米露","粟米","糯糯","索兰雅","索菲亚","索蕾娅","织月","绒雪","绯夜","绯莉娅","绯蕊","维多利亚","维奥莱特","维拉","维斯塔","维斯珀·暗潮","维罗妮卡","维蕾娜","绵朵","缪琳","罗莎琳德","翠蔓","翠鳞","艾丝特尔","艾尔莎","艾尔菲娜","艾拉丝","艾琳娜","艾米雅","艾莉希亚","艾莉诺","艾薇琳","艾达","芙兰卡","芙洛拉","芙萝伦丝","芙蕾丝","芙蕾雅","芬里尔娅","芷兰","莉亚娜","莉兹","莉莉丝","莉莉姆","莉莉安","莉薇娅","莎拉","莫妮卡","莫瑞丝","莫甘娜","莱拉","莹泡","菲奥娜","菲尔","菲莉丝","菲雪","萝丝","萨菲拉","蒂芙尼","蕾娜","蕾拉妮","蕾欧娜","蕾蒂西亚","蕾雯","薇奥拉","薇尔","薇薇安","蜜铃","西格莉德","诺克蒂娅","诺拉","诺艾尔","诺薇娅","贝拉","贝琳达","贝阿朵莉丝","赛琳","赛蕾娜","赛西莉亚","赤璃","赫莲娜","迦娜","铃薇","铃露","银枝","阿丽亚","阿塔兰忒","阿撒托莉","阿斯塔莉亚","阿斯特丽德","阿斯特拉","阿杏","阿米拉","阿莱莎","阿黛尔","雅斯敏","雪糯","雪绒","雪莉","雷娜塔","露丝卡","露娜","露米娜","露芽","露蜜儿","露西娅","露西尔","露露","青芽","风铃","黛安娜","黛西"]);
var _ELD_RM_BASES=_ELD_RM_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-6@'+_ELD_RM_COMMIT+'/portraits_rm/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-6@'+_ELD_RM_COMMIT+'/portraits_rm/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-6@'+_ELD_RM_COMMIT+'/portraits_rm/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-6/'+_ELD_RM_COMMIT+'/portraits_rm/']:[];
var _ELD_ZIJI_BASES=_ELD_RM_COMMIT?_ELD_RM_BASES.map(function(u){return u.replace('/portraits_rm/','/portraits_ziji/');}):[];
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
if(ps.length<4)return null;
if(/^门店|业态[：:]|店长[：:]|货源[：:]|定价[：:]/.test(inner))return null;
var kind=/泊位[：:]|港誉[：:]|港建[：:]|港规[：:]/.test(inner)?'prt':(/船体[：:]|船员[：:]|周航运利[：:]|船规[：:]/.test(inner)?'sea':((/魔威[：:]|魔仆[：:]|巢规[：:]|魔窟[：:]/.test(inner)||/魔巢|魔窟/.test(ps[1]||''))?'lair':(/龙威[：:]|巢律[：:]|宝窟[：:]/.test(inner)?'drg':(/采血领民[：:]|供血仆[：:]|血律[：:]/.test(inner)?'bld':(/雇员[：:]|商誉[：:]|商规[：:]/.test(inner)?'shp':(/自治法[：:]|自由自治领|化外领|自由王城/.test(inner)?'free':(/(?:^|[|｜])(?:领民|人口|领地人口|庄园人口|居民|庄户|农户|人数|民心|粮储|内法)[：:]/.test(inner)||/庄园|领地|男爵|子爵|伯爵|侯爵|公爵|圣赐|主堡|封地/.test(nm+' '+(ps[1]||''))?'est':'')))))));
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
est:[['farm','良田麦海',250,20,/麦田|良田|农田/],['horse','战马牧场',350,50,/战马|牧马|养马|马厩/],['pasture','畜牧牧场',300,30,/牧场|畜牧|长毛羊|羊群|奶牛/],['vine','月光葡萄园',600,80,/葡萄|酒坊/],['herb','药草温室',500,70,/药草|药田|温室/],['forge','锻造熔炉',300,60,/熔炉|铁匠/],['quarry','伐木采石场',280,40,/伐木|采石/],['market','领地集市',450,80,/集市|商栈/],['barrack','骑士兵营',0,100,/兵营/],['dtower','驯龙高塔',0,150,/驯龙高塔/]],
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
else if(/^(?:领民|人口|领地人口|庄园人口|居民|庄户|农户|人数|采血领民|供血仆|雇员|眷属|亚龙|船员|魔仆|魔物)[：:]/.test(sg)){var pm=sg.match(/(\d+)/);if(pm)pop=parseInt(pm[1],10);}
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
var arr=_eldNormAssetArr(allRaw);
var hL=arr.some(function(x){return /(?:领民|人口|领地人口|庄园人口|居民|庄户|农户|人数|民心|粮储|内法|采血领民|供血仆|龙威|魔威|魔仆|巢规|自治法|自由自治领|自由王城|血律)[：:]/.test(String(x||''));});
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
try{var skp=JSON.parse(s.getItem('eld_sk_prof_v1_'+c)||'null');if(skp&&Object.keys(skp).length)out.skProf=skp;}catch(e){}
return out;
}
function restoreExtras(extras){
if(!extras||typeof extras!=='object')return [];
var c=_getCid(),s=_store(),done=[];
try{if(extras.wh){s.setItem('eld_wh_v2_'+c,JSON.stringify(extras.wh));done.push('双仓与委任');}}catch(e){}
try{if(Array.isArray(extras.chron)&&extras.chron.length){s.setItem('eld_chron_'+c,JSON.stringify(extras.chron));done.push('编年史('+extras.chron.length+'条)');}}catch(e){}
try{if(Array.isArray(extras.rumors)&&extras.rumors.length){s.setItem('eld_rumors_'+c,JSON.stringify(extras.rumors));done.push('风闻录('+extras.rumors.length+'条)');}}catch(e){}
try{if(extras.portraits&&typeof extras.portraits==='object'&&Object.keys(extras.portraits).length){var curP=JSON.parse(s.getItem('eld_npc_portraits')||'{}');s.setItem('eld_npc_portraits',JSON.stringify(Object.assign({},curP,extras.portraits)));done.push('自定义立绘');}}catch(e){}
try{if(extras.vnStyle==='rm'||extras.vnStyle==='nai5b'||extras.vnStyle==='nai5'||extras.vnStyle==='nai45'||extras.vnStyle==='rand'){s.setItem('eld_vn_style',extras.vnStyle);done.push('画风偏好');}}catch(e){}
try{if(extras.vnPins&&typeof extras.vnPins==='object'&&Object.keys(extras.vnPins).length){var curPn=JSON.parse(s.getItem('eld_vn_pins')||'{}');s.setItem('eld_vn_pins',JSON.stringify(Object.assign({},curPn,extras.vnPins)));done.push('常用立绘锁定');}}catch(e){}
try{if(extras.skProf&&typeof extras.skProf==='object'&&Object.keys(extras.skProf).length){var curSk=JSON.parse(s.getItem('eld_sk_prof_v1_'+c)||'{}');Object.keys(extras.skProf).forEach(function(ok){curSk[ok]=Object.assign({},curSk[ok]||{},extras.skProf[ok]||{});});s.setItem('eld_sk_prof_v1_'+c,JSON.stringify(curSk));done.push('技能熟练度');}}catch(e){}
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
var pKey=_eldResolvePortraitName(it);
var pTag=pKey?(' <span class="eld-sp-pname" data-sp-portrait="'+esc(pKey)+'" data-sp-pdisp="'+esc(pKey)+'" data-sp-pinfo="✨ 附身灵体 · '+esc(it)+'" title="点击打开【'+esc(pKey)+'】立绘小窗" style="margin-left:3px;font-size:9px;opacity:.95;">🖼️立绘</span>'):'';
return '<span class="clickable" data-eld-trait="'+trK+'" data-eld-tctx="'+esc(lvTxt)+'" style="font-size:9.5px;padding:1px 6px;border-radius:3px;cursor:pointer;'+stC+'">'+esc(it)+pTag+'</span>';
}).join('')+'</span>';
})();
renderCollapsibleSkills(card, lvTxt);
renderCollapsibleBag(card, lvTxt);
var tvalTxt0 = (qOne(card, 'eld-sp-tval') || {}).textContent || '', repRowTxt0 = (card.querySelector('.eld-sp-info .eld-v') || {}).textContent || '';
var _locTxt0 = _locM || (qOne(card, 'eld-sp-loc') ? qOne(card, 'eld-sp-loc').textContent.trim() : '');
var _armEl0 = qOne(card, 'eld-sp-acell'), _armTxt0 = _armEl0 ? ((_armEl0.querySelector('.eld-sp-cv,.custom-eld-sp-cv') || _armEl0).textContent || '').trim() : '';
var sig = lvTxt + '|' + bagTxt + '|' + timeTxt + '|' + stTxt + '|' + vcTxt + '|' + tvalTxt0 + '|' + repRowTxt0 + '|' + _locTxt0 + '|' + _armTxt0;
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
var _curLocT=String(_locTxt0||'');
var _curRcT=String(pureLv||'');
var _curArmT=String(_armTxt0||'');
var _curStT=String(stTxt||'');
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
var _hasGovEst=!!(_astR&&(_astR.querySelector('.eld-ac-est,.eld-ac-shp,.eld-ac-bld,.eld-ac-drg,.eld-ac-sea,.eld-ac-prt,.eld-ac-lair,.custom-eld-ac-est,.custom-eld-ac-shp,.custom-eld-ac-bld,.custom-eld-ac-drg,.custom-eld-ac-sea,.custom-eld-ac-prt,.custom-eld-ac-lair')||(_hasAnyAsset&&!_hasRetailShop)));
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
if (sceneNode && sceneNode.getAttribute('data-sdone') !== 'v740') {
sceneNode.setAttribute('data-sdone', 'v740');
var _mCards = Array.prototype.slice.call(sceneNode.querySelectorAll('details.eld-m-card, details.custom-eld-m-card'));
function _mkScChip(nm, lv, fv, bodyTxt) {
var infoS = (lv ? lv + ' · ' : '') + (fv ? fv + ' · ' : '') + (bodyTxt || '');
var pKey = _eldResolvePortraitName(nm);
var nmH = pKey ? ('<span class="eld-sp-pname" data-sp-portrait="' + esc(pKey) + '" data-sp-pdisp="' + esc(nm) + '" data-sp-pinfo="👥 在场' + (infoS ? (' · ' + esc(infoS)) : '') + '" title="点击打开【' + esc(nm) + '】立绘小窗">' + esc(nm) + '</span>') : esc(nm);
var cardBtn = '<span class="eld-sc-cardbtn" data-sc-npc="' + esc(nm) + '" data-sc-info="' + esc(infoS) + '" title="查看人物轻量名片">🪪</span>';
if (!bodyTxt) return '<span class="eld-scene-pill">👤 ' + nmH + (lv ? (' · ' + esc(lv)) : '') + (fv ? (' · ' + esc(fv)) : '') + cardBtn + '</span>';
return '<details class="eld-sc-fold"><summary class="eld-sc-sum"><span>👤 ▸ ' + nmH + cardBtn + '</span>' + (lv ? ('<span class="eld-sc-lv">' + esc(lv) + '</span>') : '') + (fv ? ('<span class="eld-sc-fv">' + esc(fv) + '</span>') : '') + '</summary><div class="eld-sc-body">' + esc(bodyTxt) + '</div></details>';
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
if (!m) {
var pKey0 = _eldResolvePortraitName(s);
if (pKey0) return _mkScChip(s, '', '', '');
return '<span class="eld-scene-pill">👤 ' + esc(s) + '</span>';
}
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
var _stL=getLatestStat();topWin.__eldLastStatObj=_stL;var _allA=_eldNormAssetArr(_stL&&_stL.不动资产);
var _bizL=(_stL&&_stL.声望&&_stL.声望.商界!=null)?Number(_stL.声望.商界):0;
var _rawM=_allA.find(function(x){return String(x||'').split('{')[0].trim()===assetNmC;})||_allA.find(function(x){return _eldT2S(String(x||'').split('{')[0].trim())===_eldT2S(assetNmC);})||_allA[eci];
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
if (!mc.getAttribute('data-mpdone')) {
mc.setAttribute('data-mpdone', '1');
try {
var nmE0 = mc.querySelector('.eld-m-nm, .custom-eld-m-nm');
var sum0 = mc.querySelector('summary');
var sumSp0 = sum0 ? sum0.querySelector('span') : null;
var rawNm0 = (nmE0 ? nmE0.textContent : (sumSp0 ? sumSp0.textContent : '')).replace(/^[▸►\s]+/, '').trim();
var pKeyM = _eldResolvePortraitName(rawNm0);
if (pKeyM) {
var rRow0 = mc.closest ? mc.closest('.eld-sp-rrow, .custom-eld-sp-rrow') : null;
var rLblE0 = rRow0 ? qOne(rRow0, 'eld-sp-lbl') : null;
var rLbl0 = rLblE0 ? rLblE0.textContent.replace(/[：:\s]+$/g, '').trim() : '';
var lvE0 = mc.querySelector('.eld-m-lv, .custom-eld-m-lv'), lv0 = lvE0 ? lvE0.textContent.trim() : '';
var fvE0 = mc.querySelector('.eld-m-fv, .custom-eld-m-fv'), fvM0 = fvE0 ? fvE0.textContent.match(/(-?\d+\s*\/\s*\d+)/) : null, fv0 = fvM0 ? ('♥ ' + fvM0[1].replace(/\s+/g, '')) : '';
var prE0 = mc.querySelector('.eld-pres-badge, .custom-eld-pres-badge'), pr0 = (prE0 && prE0.style.display !== 'none') ? prE0.textContent.trim() : '';
var pInfoM = [rLbl0, lv0, fv0, pr0].filter(Boolean).join(' · ');
if (sumSp0 && !sumSp0.querySelector('[data-sp-portrait]')) {
var sTxt0 = sumSp0.textContent || '';
var pre0 = (/^\s*[▸►]/.test(sTxt0)) ? (sTxt0.match(/^\s*[▸►]\s*/)[0]) : '';
var disp0 = sTxt0.slice(pre0.length).trim() || rawNm0;
sumSp0.innerHTML = esc(pre0) + '<span class="eld-sp-pname" data-sp-portrait="' + esc(pKeyM) + '" data-sp-pdisp="' + esc(disp0) + '" data-sp-pinfo="' + esc(pInfoM) + '" title="点击打开【' + esc(disp0) + '】立绘小窗">' + esc(disp0) + '</span>';
}
if (nmE0 && !nmE0.getAttribute('data-sp-portrait')) {
nmE0.classList.add('eld-sp-pname');
nmE0.setAttribute('data-sp-portrait', pKeyM);
nmE0.setAttribute('data-sp-pdisp', rawNm0);
nmE0.setAttribute('data-sp-pinfo', pInfoM);
nmE0.setAttribute('title', '点击打开【' + rawNm0 + '】立绘小窗');
}
}
} catch (_pe) {}
}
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
var _mNmE = mc.querySelector('.eld-m-nm, .custom-eld-m-nm');
var _mOwner = _mNmE ? _mNmE.textContent.trim() : '';
if (skt && skt !== '无' && skt !== '空') {
var skArr = skt.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);
if (skArr.length) skv.innerHTML = '<span class="eld-chip-wrap" style="display:inline-flex;">' + skArr.map(function(sk){return '<span class="eld-sk-chip" style="padding:1px 5px;font-size:9.5px;" data-eld-skill="' + esc(sk) + '" data-eld-ctx="' + esc(mCtx) + '" data-eld-skowner="' + esc(_mOwner) + '">' + esc(sk) + ' <span class="eld-item-i">ⓘ</span></span>';}).join('') + '</span>';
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
}else if(kind==='est'&&ps.length>=4){
var cls='eld-ac-est',ic='🏰',mL='民心',revIc='💰';
if(/魔威[：:]|魔仆[：:]|巢规[：:]|魔窟[：:]/.test(mm[2])||/魔巢|魔窟/.test(ps[1]||'')){cls='eld-ac-lair';ic='👹';mL='魔威';revIc='👹';}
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
if(/^(?:领民|人口|领地人口|庄园人口|居民|庄户|农户|人数|魔仆|眷属|采血领民|雇员|船员|泊位)$/.test(kk)){_bPopL=kk;_bPop=vv;}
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
var _ELD_PORTRAIT_ALIAS={"Florence":"芙萝伦丝","碧波领航员":"芙萝伦丝","Matilda":"玛蒂尔达","绯焰炮娘":"玛蒂尔达","Scarlett":"斯卡蕾特","黑帆魅影":"斯卡蕾特","Pella":"佩拉","珊瑚拾宝娘":"佩拉","Corinna":"科琳娜","蒸汽兔匠":"科琳娜","Nereia":"奈丽雅","浪涛吟唱者":"奈丽雅","Amira":"阿米拉","星井观星巫女":"阿米拉","Tamara":"塔玛拉","烈阳锻炉之狮":"塔玛拉","Janna":"迦娜","琥珀盐泉老板娘":"迦娜","Nadia":"娜迪亚","残帆毒蝎姬":"娜迪亚","Yasmin":"雅斯敏","丝路驼铃领队":"雅斯敏","Nefertari":"妮菲塔丽","沉沙守陵圣女":"妮菲塔丽","Lucille":"露西尔","圣银守誓者":"露西尔","Christine":"克里斯汀","绯烬女爵":"克里斯汀","流浪剑士巫妖":"尼希尔","晨露守铃娘":"蜜铃","巡原采盐娘":"铃薇","寒冰抱坛兔":"雪糯","冰窖守酒师":"米霜","橡果怪力妖精":"青芽","铃兰哭包药灵":"铃露","Nihil":"尼希尔","余生剑士":"尼希尔","Miling":"蜜铃","Lingwei":"铃薇","Xuenuo":"雪糯","Mishuang":"米霜","Qingya":"青芽","Linglu":"铃露","馄饨":"空条馄饨","Sarah":"莎拉","赤狼女王":"莎拉","Nana":"娜娜","小红":"娜娜","灵罗娃娃":"格温","艾玛":"修女艾玛","白露":"掌柜白露","汉克":"老木匠汉克","老杰克":"潜渊老杰克","维斯珀":"维斯珀·暗潮","泡芙":"帕芙","小泡芙":"帕芙","格雷":"灰鼠","艾斯特尔":"艾丝特尔","塞西莉亚":"赛西莉亚","赛勒涅":"塞勒涅","赛壬娜":"塞壬娜","赛拉菲娜":"塞拉菲娜","赛拉斯":"塞拉斯","赛西尔":"塞西尔","赛薇拉":"塞薇拉","塞琳":"赛琳","塞蕾娜":"赛蕾娜","希尔薇":"希尔薇娅","艾尔菲":"艾尔菲娜","银枝婆婆":"银枝","阿瑶":"瑶瑶","贝阿特丽丝":"贝阿朵莉丝","维蕾娜·圣罗兰":"维蕾娜","艾莉希亚·圣瓦伦丁":"艾莉希亚","奥蕾莉丝·蒂娜":"奥蕾莉丝","贝拉·冯·海因茨":"贝拉","洛兰伯爵":"洛兰","玛莎大婶":"玛莎","大副老约翰":"老约翰","珊瑚姬":"米拉蕾娅","绯雪圣礼使":"诺艾尔","圣诞老人":"诺艾尔","女圣诞老人":"诺艾尔","莉薇":"奥莉薇亚","奥莉":"奥莉薇亚","花婆梅根":"梅根","麦饼摊阿婆":"梅根","车夫鲍勃":"鲍勃","老车夫":"鲍勃","卖花婆":"艾达","鹿裔卖花婆":"艾达","鞋匠皮特":"皮特","老修鞋匠":"皮特","码头工达伦":"达伦","吟游诗人里昂":"里昂","渔娘阿杏":"阿杏","吉姆":"老吉姆","绯冠魅皇":"莉丝贝特","法莉谢尔":"莉丝贝特","赤狱女王":"赫卡蒂娅","赤曜焚冠":"赫卡蒂娅","黑曜大锻主":"维尔加","暗砂摆渡主":"冥织","星门大狱长":"刻尔维娅","审讯女官":"赛芙琳","绯伞女大公":"莫莉亚","赤冠圣焰":"赫斯缇亚","白雪圣咏":"克莉丝塔","黑曜圣雷":"雷欧妮","晨辉双圣":"阿芙罗拉","熔雷女爵":"伊格妮丝","极夜星冰":"西尔维娜","圣渊暗冕":"索拉娅","断骨债母":"芭芭拉","伪善白莲":"德丽莎","血账修女":"德丽莎","欺雪绿茶":"达芙妮","剥皮金丝雀":"尤金妮娅","坠崖笑鸦":"帕梅拉","枯叶疯精":"罗薇娜","赤海剥帆":"卡门","沙海榨水":"法蒂玛","溺歌暗礁":"娜奥米","黑蛛毒寡妇":"莎乐美","碎瓷毒娘":"米涅瓦","血浴屠爵":"奥黛丽","篡魂冰后":"罗克珊娜","暴虐赤鳞":"蕾吉娜","赤链焚魂":"耶洗别"};
var _ELD_PORTRAIT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["丝缇娜","伊丽丝","伊瑟琳","伊芙琳","伊莎贝拉","佩妮","修女艾玛","克劳德","克劳迪娅","克拉拉","克洛伊","克莱尔","克蕾雅","凛晶","加雷斯","卡洛琳","卡特琳娜","卡珊德拉","卡琳娜","卡蜜拉","卢克蕾齐娅","可可","叽咕","塞勒涅","塞壬娜","塞拉斯","塞拉菲娜","塞莱斯蒂娅","塞薇拉","塞西尔","夏洛特","夜璃","奥古斯都","奥德里奇","奥菲莉亚","奥萝拉","奥蕾莉丝","妮可拉","安洁","小铛","巴克","巴博萨","巴尔克","巴尔萨泽","巴顿","布伦希尔德","布伦达","布蕾尔","希娅","希尔芙","希尔菲","希尔薇娅","希尔达","希波吕忒","希露","帕芙","幽璃","幽纱","德拉科","扎哈拉","托比","掌柜白露","星岚","星璃","星遥","晴羽","朱迪思","枫影","格温","格温多琳","梅琳","梅菲丝","汐雅","沙琳","洛兰","洛琳","洛蒂","洛蕾莱","涅菲莉娅","温蒂","潜渊老杰克","灰鼠","炽绒","烈影","烬翼","爱茵莱斯特","玛拉基","玛格丽特","玛格达","玛琳娜","玛莎","珀光","珊妮","琴音","瑟琳娜","瑶瑶","璃月","瓦伦","瓦伦蒂娜","瓦尔基娅","瓦莱丽亚","白果","碎岩","科莱特","米娅","米拉蕾娅","米拉贝尔","米莉","米莉亚","米蕾娅","米露","粟米","糯糯","索兰雅","索林","索菲亚","织月","绒雪","绯夜","绯晶","绯莉娅","绯蕊","维克托","维多利亚","维奥莱特","维拉","维斯珀·暗潮","维蕾娜","绵朵","缇娅","罗莎琳德","翠蔓","翠鳞","老木匠汉克","老约翰","艾丝特尔","艾尔菲娜","艾拉丝","艾琳娜","艾莉希亚","艾莉诺","艾薇琳","芙兰卡","芙洛拉","芙蕾丝","芙蕾雅","芬里尔娅","芷兰","莉亚娜","莉兹","莉莉丝","莉莉姆","莉莉安","莉薇娅","莓糖","莫德","莫瑞丝","莫甘娜","莫里斯","莱拉","莹泡","菲奥娜","菲尔","菲莉丝","菲雪","萝丝","萨菲拉","蒂芙尼","蕾娜","蕾拉妮","蕾欧娜","蕾蒂西亚","蕾雯","薇尔","薇薇安","西格莉德","诺克蒂娅","诺拉","诺薇娅","贝拉","贝琳达","贝阿朵莉丝","赛琳","赛蕾娜","赛西莉亚","赤岩","赤璃","赫莲娜","银枝","阿塔兰忒","阿斯塔莉亚","阿斯特丽德","阿斯特拉","阿莱莎","阿黛尔","雪绒","雪莉","雷娜塔","霜翼","露娜","露米娜","露芽","露蜜儿","露西娅","露露","风铃","黛安娜","黛西","诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆","露西尔","克里斯汀","空条馄饨","莎拉","娜娜","尼希尔","蜜铃","铃薇","雪糯","米霜","青芽","铃露","芙萝伦丝","玛蒂尔达","斯卡蕾特","佩拉","科琳娜","奈丽雅","阿米拉","塔玛拉","迦娜","娜迪亚","雅斯敏","妮菲塔丽","切莱丝特","比安卡","索蕾娅","佩特拉","缪琳","洛蕾塔","瓦妮莎","珂赛特","娜塔莎","洛伦佐"]);
var _ELD_PORTRAIT2_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆"]);
function _eldIsPortraitCdnOn(){
try{var v=topWin.localStorage.getItem('eld_vn_cdn');if(v==='1')return true;if(v==='0')return false;}catch(e){}
return !!_ELD_PORTRAIT_CDN_ENABLED;
}
if(_ELD_P5_COMMIT){Object.keys(_ELD_PORTRAIT5_SET).forEach(function(k){_ELD_PORTRAIT_SET[k]=1;});}
function _eldGetVnStyle(){
var defSt=_ELD_RM_COMMIT?'rm':'nai5b';
try{var v=String(topWin.localStorage.getItem('eld_vn_style')||defSt);if(v==='rm'||v==='nai5b'||v==='nai5'||v==='nai45'||v==='rand')return v;}catch(e){}
return defSt;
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
if(_eldIsPortraitCdnOn()&&_ELD_P5_COMMIT&&_ELD_PORTRAIT5_SET[canon]){
vs.push({id:'rm:'+canon+'.webp',style:'rm',label:'RM主',urls:_eldMakeCdnUrls(_ELD_PORTRAIT5_N5B_BASES,canon+'.webp')});
if(!_ELD_P5_SINGLE_B[canon])vs.push({id:'rm:'+canon+'_2.webp',style:'rm',label:'RM副',urls:_eldMakeCdnUrls(_ELD_PORTRAIT5_N5B_BASES,canon+'_2.webp')});
vs.push({id:'nai5b:'+canon+'.webp',style:'nai5b',label:'自己主',urls:_eldMakeCdnUrls(_ELD_PORTRAIT5_N5_BASES,canon+'.webp')});
if(!_ELD_P5_SINGLE_A[canon])vs.push({id:'nai5b:'+canon+'_2.webp',style:'nai5b',label:'自己副',urls:_eldMakeCdnUrls(_ELD_PORTRAIT5_N5_BASES,canon+'_2.webp')});
vs.push({id:'nai45:'+canon+'.webp',style:'nai45',label:'经典',urls:_eldMakeCdnUrls(_ELD_PORTRAIT5_BASES,canon+'.webp')});
}else{
if(_eldIsPortraitCdnOn()&&_ELD_RM_COMMIT&&_ELD_RM_SET[canon]){
vs.push({id:'rm:'+canon+'.webp',style:'rm',label:'RM精绘',urls:_eldMakeCdnUrls(_ELD_RM_BASES,canon+'.webp')});
}
if(_eldIsPortraitCdnOn()&&_ELD_RM_COMMIT&&_ELD_ZIJI_SET[canon]){
vs.push({id:'ziji:'+canon+'.webp',style:'nai5b',label:'自己·新绘',urls:_eldMakeCdnUrls(_ELD_ZIJI_BASES,canon+'.webp')});
}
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
if(st==='rm'||st==='nai5b'||st==='nai5'||st==='nai45'){for(var is=0;is<vs.length;is++){if(vs[is].style===st)return vs[is];}if(st==='rm'||st==='nai5'){for(var fb=0;fb<vs.length;fb++){if(vs[fb].style==='nai5b')return vs[fb];}}if(st==='nai5b'){for(var fb2=0;fb2<vs.length;fb2++){if(vs[fb2].style==='rm')return vs[fb2];}}}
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
function _eldResolvePortraitName(rawNm){
var s=_eldT2S(String(rawNm||'').trim());
if(!s||s==='无'||s==='空')return '';
var clean=s.replace(/^[▸►👤🌹⚔️🏛️⛓️🐎🦇🌙💀🐾✨⚙️😈\s]+/,'').replace(/[（(\[【][^）)\]】]*[）)\]】]/g,'').trim();
if(!clean)return '';
if(_eldGetPortraitVariants(clean).length)return _ELD_PORTRAIT_ALIAS[clean]||clean;
var parts=clean.split(/[·•\s\-—:：/]+/).filter(Boolean);
for(var i=0;i<parts.length;i++){
var pt=parts[i].trim();
if(pt.length>=2&&_eldGetPortraitVariants(pt).length)return _ELD_PORTRAIT_ALIAS[pt]||pt;
}
var allKeys=topWin.__eldPortraitKeysSorted;
if(!allKeys){
var km={};
Object.keys(_ELD_PORTRAIT_SET||{}).forEach(function(k){km[k]=1;});
Object.keys(_ELD_PORTRAIT4_SET||{}).forEach(function(k){km[k]=1;});
Object.keys(_ELD_PORTRAIT5_SET||{}).forEach(function(k){km[k]=1;});
Object.keys(_ELD_PORTRAIT_V710_SET||{}).forEach(function(k){km[k]=1;});
Object.keys(_ELD_PORTRAIT_ALIAS||{}).forEach(function(k){km[k]=1;});
allKeys=Object.keys(km).filter(function(k){return k.length>=2;}).sort(function(a,b){return b.length-a.length;});
topWin.__eldPortraitKeysSorted=allKeys;
}
for(var j=0;j<allKeys.length;j++){
var k=allKeys[j];
if(clean.length>k.length&&clean.length<=k.length+6&&clean.slice(-k.length)===k&&_eldGetPortraitVariants(k).length){
return _ELD_PORTRAIT_ALIAS[k]||k;
}
}
return '';
}
topWin.__eldGetPortraitUrls=_eldGetPortraitUrls;
topWin.__eldResolvePortraitName=_eldResolvePortraitName;
topWin.__eldGetPortraitVariants=_eldGetPortraitVariants;
topWin.__eldPickPortraitVariant=_eldPickPortraitVariant;
topWin.__eldGetVnStyle=_eldGetVnStyle;
topWin.__eldGetVnPins=_eldGetVnPins;
topWin.__eldSetVnPin=_eldSetVnPin;
topWin.__eldFetchNai5Manifest=_eldFetchNai5Manifest;
topWin.__eldPortraitSet=Object.keys(_ELD_PORTRAIT_SET);
topWin.__eldPortrait2Set=Object.keys(_ELD_PORTRAIT2_SET);
topWin.__eldPortrait4Set=_ELD_PORTRAIT4_SET;
topWin.__eldPortrait5Set=_ELD_PORTRAIT5_SET;
topWin.__eldP5Active=!!_ELD_P5_COMMIT;
topWin.__eldRmActive=!!_ELD_RM_COMMIT;
topWin.__eldRmSet=_ELD_RM_SET;
topWin.__eldPortraitAlias=_ELD_PORTRAIT_ALIAS;
try{if(!topWin.__eldNai5Mf||!topWin.__eldNai5bMf)setTimeout(function(){_eldFetchNai5Manifest(false);},300);}catch(e){}
topWin.__eldFacTheme=_ELD_FAC_THEME;
var _ELD_LOC_BASES=_ELD_PORTRAIT_BASES.map(function(u){return u.replace('/portraits/','/locations/');});
var _ELD_LOC_MATCH=[["inf_crimson_palace", "inf_crimson_palace", "赤曜黑曜王庭·猩红悬宫", "猩红悬宫|赤曜黑曜王庭|赤曜王庭|血契枢密殿", "i"],["bld_inf_arena", "bld_inf_arena", "赤血斗技剧场", "赤血斗技剧场|赤血斗技场", "i"],["inf_ash_citadel", "inf_ash_citadel", "灰烬熔炉大城·焦铜皇都", "灰烬熔炉大城|焦铜皇都|千炉铁坊|余烬长街", "i"],["bld_inf_bathhouse", "bld_inf_bathhouse", "炭渊赤泉馆·焦骨炙酒坊", "炭渊赤泉馆|炭渊赤泉|焦骨炙酒坊", "i"],["est_inf_manor", "est_inf_manor", "灰烬黑曜公馆", "灰烬黑曜公馆|黑曜公馆", "i"],["inf_ashen_ferry", "inf_ashen_ferry", "暗砂渡口·魂灯镇", "暗砂渡口|魂灯镇|灰河码头", "i"],["bld_inf_ledger_hall", "bld_inf_ledger_hall", "往生账房·静默灯馆", "往生账房|静默灯馆", "i"],["inf_crimson_spores", "inf_crimson_spores", "绯伞菌都·暗红孢林", "绯伞菌都|暗红孢林|红伞集", "i"],["inf_gray_mycelium", "inf_gray_mycelium", "灰烬枯菌谷", "灰烬枯菌谷|枯菌谷", "i"],["inf_obsidian_gate", "inf_obsidian_gate", "黑曜星门回廊·焦铁要塞", "黑曜星门回廊|焦铁要塞|星门海关", "i"],["inf_basalt_abyss", "inf_basalt_abyss", "玄武岩熔柱深渊·炭骨矿场", "玄武岩熔柱深渊|玄武岩熔柱|炭骨矿场", "i"],["inf_starfall_wastes", "inf_starfall_wastes", "古星陨焦土·残骸战堡", "古星陨焦土|残骸战堡|星陨焦土", "i"],["inf_magma_sea", "inf_magma_sea", "熔岩暗海·焦铁浮岛", "熔岩暗海|焦铁浮岛|焦铁浮舟", "i"],["inf_blood_bazaar", "inf_blood_bazaar", "无尽血契暗市·暗炉地下街", "无尽血契暗市|暗炉地下街|地狱黑市", "i"],["dg_bloodcrypt","dg_bloodcrypt","六阶·猩红灾厄血狱","猩红灾厄血狱|永夜沉骨回廊|猩红血狱","m"],["dg_goldtomb","dg_goldtomb","七阶·沉沙黄金太阳王陵","沉沙黄金太阳王陵|黄金太阳王陵|太阳王陵","n"],["dg_abyssal_trench","dg_abyssal_trench","八阶·海渊归墟古神殿","海渊归墟|沉没古神殿|归墟海眼","s"],["dg_celestial_vault","dg_celestial_vault","九阶·苍穹星蚀裁决圣殿","苍穹星蚀|旧约裁决圣殿|星蚀裁决圣殿","c"],["wonder_abyssalthrone","wonder_abyssalthrone","太古魔渊王座","太古魔渊王座|魔渊王座","m"],["bld_star_well_obs","bld_star_well_obs","星月古井·黄铜星盘观星井台","观星井台|星盘井台|星月古井.*观星","n"],["bld_lion_forge","bld_lion_forge","红岩狮垒·烈阳锻火坛","烈阳锻火坛|崖壁比武台|红岩.*锻炉","n"],["bld_salt_baths","bld_salt_baths","琥珀盐泉·七彩钙化盐池","七彩钙化盐池|钙化盐池|玫瑰盐晒场|草药搓盐浴","n"],["bld_bone_tavern","bld_bone_tavern","枯骨沙峡·残帆黑市酒馆","残帆黑市酒馆|残帆酒馆|巨兽肋骨.*酒馆","m"],["ven_blackswan_reef","ven_blackswan_reef","维涅齐亚·黑天鹅暗礁泊地","黑天鹅暗礁|黑天鹅夜船|黑天鹅号","v"],["ven_jelly_atoll","ven_jelly_atoll","维涅齐亚·海月珊瑚环礁","海月珊瑚环礁|海月浅湾","v"],["ven_doge_plaza","ven_doge_plaza","维涅齐亚·圣星钟楼总督广场","圣星钟楼|白镜总督广场|白镜总督府|总督广场","v"],["ven_auction_house","ven_auction_house","维涅齐亚·星镜跨洋大拍卖行","星镜跨洋大拍卖行|星镜拍卖行|星镜金行","v"],["ven_opera_house","ven_opera_house","维涅齐亚·镜海假面大歌剧院","镜海假面大歌剧院|镜海歌剧院|假面大剧院|假面歌剧院","v"],["ven_glass_island","ven_glass_island","维涅齐亚·炽窑星琉璃工坊岛","炽窑星琉璃|星琉璃岛|炽窑工坊","v"],["ven_silver_harbor","ven_silver_harbor","维涅齐亚·银雾西港","银雾西港|维涅齐亚.*西港","v"],["ven_horizon_tower","ven_horizon_tower","维涅齐亚·望彼岸巨灯塔","望彼岸巨灯塔|望彼岸灯塔|东岸远征栈桥|远征栈桥","v"],["ven_shadow_alley","ven_shadow_alley","维涅齐亚·锈铃水巷暗市","锈铃水巷|沉潮暗阁|鸦面会|黑天鹅暗礁|黑天鹅号|黑天鹅夜船","v"],["ven_canal_villa","ven_canal_villa","维涅齐亚·运河水阁与水上商馆","运河水阁|水上商馆|水阁私产","v"],["ven_sunken_ruins","ven_sunken_ruins","维涅齐亚·潮汐沉城水底遗迹","潮汐沉城|白玉水底遗迹|沉城遗迹|沉没古水城|海月珊瑚环礁|海月浅湾","v"],["ven_grand_canal","ven_grand_canal","维涅齐亚·黄金拱桥大运河","黄金拱桥|维涅齐亚|镜海白城|镜海自由群岛|大运河","v"],["est_baron_west","est_baron_west","晨露领·白石男爵庄园","晨露领|白石男爵庄园|白石男爵堡","h"],["est_viscount_mid","est_viscount_mid","银溪南岸·子爵商道庄园","银溪南岸|子爵商道庄园|狮心子爵堡","h"],["est_count_inner","est_count_inner","紫薇晴坡·伯爵大庄园","紫薇晴坡|伯爵大庄园|紫薇晴坡伯爵堡","h"],["est_holy_grant","est_holy_grant","白百合圣赐庄园","白百合圣赐庄园|白百合圣辉堡","h"],["est_holydk_fort","est_holydk_fort","圣焰龙堡大领","圣焰龙堡","d"],["est_freehold","est_freehold","灰风自由自治领·灰风自由寨","灰风自由寨|灰风自由自治领|灰风自由领","n"],["est_drg_cliff","est_drg_cliff","霜焰悬崖栖巢","霜焰悬崖栖巢|霜焰栖巢","d"],["est_drg_keep","est_drg_keep","赤曜秘窟龙堡","赤曜秘窟龙堡|赤曜龙堡","d"],["est_blood_manor","est_blood_manor","绯雾暗夜庄园·绯雾血堡","绯雾暗夜庄园|绯雾血堡|绯雾庄园","m"],["est_shop_mid","est_shop_mid","金穗微风商行","金穗微风商行","n"],["est_guild_cross","est_guild_cross","鎏金驼铃商行","鎏金驼铃商行","n"],["est_ship_sloop","est_ship_sloop","“星帆号”单桅武装快船","星帆号","s"],["est_ship_brig","est_ship_brig","“破浪号”双桅武装商船","破浪号","s"],["dg_mossmine","dg_mossmine","一阶·苔石狼嗥古矿窟","苔石狼嗥古矿窟|苔石矿窟|荒草狼穴|废弃苔藓矿洞|灰岩狼穴","n"],["dg_sluice","dg_sluice","二阶·潮蚀沉钟旧水闸","潮蚀沉钟旧水闸|沉钟旧闸|沉船旧闸|断塔毒蛛地窟","s"],["dg_sunspire","dg_sunspire","三阶·炽沙日轮太阳碑廊","炽沙日轮太阳碑廊|灼沙太阳碑廊|太阳碑廊|炽沙碑廊","d"],["dg_frostlair","dg_frostlair","四阶·冰脊古龙眠寒窟","冰脊古龙眠寒窟|冰脊古代龙眠秘窟|古龙眠寒窟|冰脊寒窟","d"],["dg_starabyss","dg_starabyss","五阶·太古星辉裂隙深渊","太古星辉裂隙深渊|星辉裂隙深渊|深渊裂隙地窟","c"],["abyss_canyon","abyss_canyon","深渊峡谷 · 堕落龙渊","深渊峡谷|极北深渊裂谷|堕落龙渊|诺克蒂娅的龙巢","d"],["und_prison","und_prison","铁棘塔B1潮汐水牢","铁棘塔.*水牢|潮汐水牢|B1.*水牢","h"],["bld_broken_spear","bld_broken_spear","罗布尔·断矛酒馆","断矛酒馆|断矛酒肆|罗布尔酒馆","n"],["bld_silver_bell","bld_silver_bell","圣都·银铃旅店","银铃旅店|“银铃”旅店","h"],["bld_broken_anchor","bld_broken_anchor","潮风港·断锚水手酒馆","断锚水手酒馆|断锚酒馆","s"],["bld_bridge_inn","bld_bridge_inn","银溪渡·桥头旅店","桥头旅店","h"],["bld_shadow_lounge","bld_shadow_lounge","夜宴王都·星月暗影酒廊","星月暗影酒廊|暗影集市酒廊|暗影酒廊","m"],["bld_royal_palace","bld_royal_palace","圣都·圣辉皇宫与蔷薇御花园","圣辉皇宫|蔷薇御花园","h"],["bld_grand_cathedral","bld_grand_cathedral","圣都·大圣堂中枢与白百合禁区","大圣堂|白百合禁区|圣母寝殿|白荆棘圣殿","h"],["bld_guild_hq","bld_guild_hq","圣都·冒险者协会总署(星盘母殿)","冒险者协会总署|星盘母殿|圣都冒险者协会","h"],["bld_magic_academy","bld_magic_academy","圣都·皇家魔导学院与星象魔导塔","皇家魔导学院|星象魔导塔|魔导学院","h"],["bld_maid_manor","bld_maid_manor","圣都·白石专属女仆公馆","白石专属女仆公馆|白石女仆公馆|白石女仆协会总馆|女仆公馆","h"],["bld_dew_contract","bld_dew_contract","圣都·晨露自愿契约所","晨露自愿契约所|晨露契约所","h"],["bld_auction_hall","bld_auction_hall","圣都·鎏金穹顶大拍卖行","鎏金穹顶|大拍卖行|皇家商会总行|万国金秤大道","h"],["bld_ironthorn_prison","bld_ironthorn_prison","圣都·铁棘塔海崖重刑狱","铁棘塔","h"],["bld_gwen_shop","bld_gwen_shop","学者巷·莓霜针线屋","莓霜针线屋|甜心裁缝铺","h"],["bld_rusty_key","bld_rusty_key","罗布尔·锈钥匙地下黑市","锈钥匙|罗布尔黑市|地下黑市","n"],["bld_dwarf_forge","bld_dwarf_forge","黑炉街·索林矮人锻造坊","矮人锻造坊|铜须铁匠铺|黑炉街","n"],["bld_palemoon_keep","bld_palemoon_keep","血雾带·苍月孤堡","苍月孤堡","m"],["bld_elf_throne","bld_elf_throne","翡翠林海·精灵树冠王庭","树冠王庭|银叶王座|精灵王庭|精灵王宫","e"],["bld_obsidian_throne","bld_obsidian_throne","黑曜魔宫·绯月王座厅","绯月王座厅|黑曜魔宫(?!·夜宴王都)","m"],["bld_molten_hall","bld_molten_hall","赤焰王庭·熔金殿堂","熔金殿堂|龙眠黑曜宫|玫瑰露台","d"],["und_sewer","und_sewer","圣都旧城排水道·古墓","地下排水道|旧城排水道|旧城区排水道|圣都排水道|沉钟暗市|旧日地下墓穴","h"],["und_crack","und_crack","黑暗森林地裂暗道","地裂暗道|黑曜地裂","m"],["und_blood","und_blood","绯雾暗渠秘道","绯雾暗渠|苍月秘道","m"],["und_drow","und_drow","幽暗地渊·黑曜蕈城","黑曜蕈城|幽暗地渊|暗月渊都|主母议会殿","m"],["und_temple","und_temple","沉没星辉神殿地下裂隙","沉没星辉神殿|星辉裂隙深渊|星辉祭坛","c"],["bld_bell_tree","bld_bell_tree","绯铃花海 · 听风铃树","听风铃树|听风古树|听风铃","n"],["bld_honey_gallery","bld_honey_gallery","绯铃花海 · 晒蜜玻璃廊","晒蜜玻璃廊|原木风栅|晒蜜廊","n"],["bld_salt_pavilion","bld_salt_pavilion","绯铃花海 · 岩盐石桌花亭","岩盐石桌花亭|岩盐花亭|石桌花亭","n"],["bld_bell_village","bld_bell_village","绯铃花海 · 花藤角魔木屋群","花藤角魔木屋|悬铃风车廊|角魔木屋","n"],["bell_meadow","bell_meadow","绯铃花海 · 晨露牧风原","绯铃花海|晨露牧风原|绯铃角魔聚落","n"],["bld_mirror_ice","bld_mirror_ice","寒镜雪洼 · 寒镜蓝冰台","寒镜蓝冰台|蓝冰台|镜面冰台","n"],["bld_snow_brewery","bld_snow_brewery","寒镜雪洼 · 霜米冰窟酒坊","霜米冰窟酒坊|冰窟酒坊|雪兔酿酒坊","n"],["bld_frost_rice","bld_frost_rice","寒镜雪洼 · 冰泉雪米梯田","冰泉雪米梯田|雪米梯田|雪米田","n"],["bld_rabbit_igloo","bld_rabbit_igloo","寒镜雪洼 · 毛皮雪屋群","雪兔毛皮雪屋|冰崖雪屋|雪兔雪屋","n"],["snow_rabbit_hollow","snow_rabbit_hollow","寒镜雪洼 · 霜米冰窟","寒镜雪洼|霜米冰窟|雪兔洼","n"],["bld_oak_dewhall","bld_oak_dewhall","铃兰荫林 · 巨橡树心集露厅","巨橡树心集露厅|树心集露厅|集露厅","e"],["bld_lily_moss","bld_lily_moss","铃兰荫林 · 铃兰晨露苔台","铃兰晨露苔台|晨露苔台|铃兰苔台","e"],["bld_pinecone_granary","bld_pinecone_granary","铃兰荫林 · 树顶松果储粮屋","树顶松果储粮屋|松果储粮屋|松果屋","e"],["bld_fairy_spring","bld_fairy_spring","铃兰荫林 · 萤火聚灵泉","萤火晨露聚灵泉|聚灵泉|花苞藤亭","e"],["lily_fairy_glade","lily_fairy_glade","铃兰荫林 · 橡果微光谷","铃兰荫林|橡果微光谷|妖精微光谷","e"],["amber_post","amber_post","风语长原 · 琥珀商道驿站","琥珀商道驿站|古巨石阵|琥珀驿站|风蚀巨石阵","n"],["sunken_temple","sunken_temple","风语长原 · 沉没星辉神殿遗迹","沉没星辉神殿遗迹|星辉神殿遗迹|星辉遗迹","n"],["wheat_bridge","wheat_bridge","风语长原 · 麦穗岗与断桥村","麦穗岗|断桥村","h"],["ash_outpost","ash_outpost","风语长原 · 灰烬营与蚀月哨","灰烬营|蚀月哨","m"],["moonlight_altar","moonlight_altar","翡翠林海 · 月光祭坛与生命泉眼","月光祭坛|生命泉眼|精灵圣泉","e"],["sigh_outpost","sigh_outpost","翡翠林海 · 叹息古林巡逻哨所","叹息古林|叹息巡逻哨所|精灵巡逻哨所","e"],["glow_flower_valley","glow_flower_valley","翡翠高原 · 荧光花谷","荧光花谷|星露花亭|月华共鸣灵池","e"],["mist_deer_valley","mist_deer_valley","翡翠高原 · 雾隐鹿谷","雾隐鹿谷|百草雾屋|苔藓茸角工坊|灵泉暖浴池","e"],["hot_spring_drg","hot_spring_drg","极北龙域 · 炽泉栖谷","炽泉栖谷|龙翼温泉镇|巨龙熔泉","d"],["rotbone_hills","rotbone_hills","荒野 · 腐骨地穴与灰岩丘陵","腐骨地穴|灰岩丘陵营地|灰岩丘陵","m"],["harpy_cliff","harpy_cliff","魔境东缘 · 风啸云崖与羽冠悬巢","风啸云崖|羽冠悬巢","n"],["slime_cavern","slime_cavern","无垠大平原地下 · 虹光钟乳溶洞","虹光钟乳溶洞|凝胶秘沼","m"],["dream_abyss","dream_abyss","永夜魔境 · 裂梦迷渊","裂梦迷渊","m"],["purple_mist_valley","purple_mist_valley","永夜魔境 · 紫雾幻谷与魅影庄园","紫雾幻谷|魅影庄园|夜昙幻梦汤屋","m"],["bone_wastes","bone_wastes","永夜魔境 · 永眠骸骨荒原与冥府骨殿","永眠骸骨荒原|冥府骨殿|骸骨荒原","m"],["bld_dawn_plaza","bld_dawn_plaza","圣都 · 青铜钟楼与晨曦广场","晨曦广场|青铜钟楼|白荆棘圣像","h"],["bld_healing_house","bld_healing_house","圣都 · 圣都施疗院","圣都施疗院|白百合救济院|施疗院","h"],["bld_inquisition","bld_inquisition","圣都 · 审判庭驻所","审判庭驻所|审判庭驻所|抑魔黑曜地牢","h"],["bld_goldscale_hq","bld_goldscale_hq","圣都 · 万国金秤大道与皇家商会总行","万国金秤大道|皇家商会总行|金秤大道","h"],["bld_knight_arena","bld_knight_arena","圣都 · 圣银骑士团演武场","圣银骑士团演武场|圣银演武场|骑士团校场","h"],["bld_grand_theater","bld_grand_theater","圣都 · 圣火湾大剧场","圣火湾大剧场|圣火大剧场","h"],["bld_royal_library","bld_royal_library","圣都 · 皇家大图书馆","皇家大图书馆|绯红丝绒夜宴沙龙|白石执事行会","h"],["bld_sunken_market","bld_sunken_market","圣都 · 下城沉钟暗市","沉钟暗市","h"],["bld_iron_shackle","bld_iron_shackle","罗布尔 · 南门泥街与“铁枷”奴隶场","铁枷奴隶场|南门泥街|铁枷商会|奴隶场","n"],["bld_robul_guild","bld_robul_guild","罗布尔 · 冒险者协会大厅","罗布尔冒险者协会|罗布尔协会|边境协会大厅","n"],["bld_graystone_market","bld_graystone_market","罗布尔 · 灰石百族杂货市","灰石百族杂货市|灰石杂货市|百族杂货市","n"],["bld_goldwheat_inn","bld_goldwheat_inn","橡木开拓镇 · “金麦穗”酒馆与早市","金麦穗酒馆|金麦穗|橡木早市","h"],["bld_drg_forge","bld_drg_forge","龙脊王城 · 火山地热锻造坊","地热锻造坊|万翼栖廊|龙脊锻坊|鎏金宝窟鉴赏行","d"],["bld_shadow_alchemy","bld_shadow_alchemy","夜宴王都 · 暗影炼金工坊","暗影炼金工坊","m"],["bld_mirage_tower","bld_mirage_tower","绯砂绿洲 · 千帆沙港与赤狐幻蜃楼","赤狐幻蜃楼|幻蜃楼","n"],["bld_core_anvil","bld_core_anvil","铁砧堡 · 地心天砧大熔炉","地心天砧|大熔炉","n"],["bld_star_library","bld_star_library","阿卡迪亚 · 星辉大书库","星辉大书库|星辉秘塔书库","n"],["bld_gear_wheel","bld_gear_wheel","科洛诺斯 · 星轨巨轮工坊","星轨巨轮","n"],["bld_alchemy_spire","bld_alchemy_spire","奥蕾莉亚 · 琉璃炼金圣塔","琉璃炼金圣塔|琉璃圣塔","h"],["bld_velvet_loom","bld_velvet_loom","维尔薇特 · 银梭纺都华服圣殿","华服圣殿|银梭纺都华服圣殿","h"],["bld_azure_feast","bld_azure_feast","蔚蓝港 · 东海饕餮渔火大食街","饕餮渔火|东海大食街|蔚蓝食街","s"],["bld_star_sanctum","bld_star_sanctum","星陨悬庭 · 星母圣殿内殿与母池","星母圣殿内殿|星辉母池|星穹王座","c"],["wonder_cathedral","wonder_cathedral","奇观 · 白百合星辉大圣堂","白百合星辉大圣堂","h"],["wonder_council","wonder_council","奇观 · 万族议会穹顶","万族议会穹顶","n"],["wonder_lighthouse","wonder_lighthouse","奇观 · 太古海神灯塔","太古海神灯塔","s"],["wonder_dragonhall","wonder_dragonhall","奇观 · 赤曜星辰龙殿","赤曜星辰龙殿","d"],["wonder_goldtower","wonder_goldtower","奇观 · 金秤圣贸总塔","金秤圣贸总塔","h"],["wonder_starship","wonder_starship","奇观 · 太古星帆旗舰核心","太古星帆核心|太古星帆旗舰","s"],["wonder_bloodtemple","wonder_bloodtemple","奇观 · 永夜绯月圣殿","永夜绯月圣殿","m"],["est_npc_ironoak","est_npc_ironoak","铁橡男爵庄园（加雷斯领）","铁橡男爵庄园|铁橡石堡","h"],["est_npc_crystal","est_npc_crystal","琉璃泉伯爵庄园（艾薇琳领）","琉璃泉伯爵庄园|琉璃泉庄园","h"],["est_npc_goldwheat","est_npc_goldwheat","金穗白玉公爵堡领（格温多琳领）","金穗白玉公爵堡|金穗白玉堡","h"],["est_npc_blackreef","est_npc_blackreef","黑礁海崖侯爵庄园（卡珊德拉领）","黑礁海崖侯爵庄园|黑礁海崖庄园","h"],["est_npc_eveningwine","est_npc_eveningwine","月光晚风子爵庄园（艾莉诺领）","月光晚风子爵庄园|月光晚风庄园","h"],["est_npc_silverbridge","est_npc_silverbridge","银桥伯爵河谷堡（洛兰领）","银桥伯爵河谷堡|银桥河谷堡","h"],["est_npc_whitelaw","est_npc_whitelaw","白石天平庄园（奥古斯都领）","白石天平庄园","h"],["est_npc_blackthorn","est_npc_blackthorn","黑荆棘巡礼庄园（薇薇安领）","黑荆棘巡礼庄园|圣银黑荆棘小堡","h"],["est_npc_whitedew","est_npc_whitedew","白露百合圣庄（赛西莉亚领）","白露百合圣庄","h"],["est_npc_whitelion","est_npc_whitelion","白狮曙光堡庄（克蕾雅领）","白狮曙光堡庄|白狮曙光堡","h"],["est_npc_dawnwind","est_npc_dawnwind","晨风羽箭猎庄（洛琳领）","晨风羽箭猎庄","h"],["est_npc_moonpigeon","est_npc_moonpigeon","月影白鸽小筑（赛琳领）","月影白鸽小筑","h"],["est_npc_goldstar","est_npc_goldstar","曜金星辉庄园（索菲亚领）","曜金星辉庄园","h"],["est_npc_quietbell","est_npc_quietbell","静铃符文小庄（诺拉领）","静铃符文小庄","h"],["est_sdc_red","est_sdc_red","赤焰圣冠庄园（赫斯缇亚领 · 圣都东崖）","赤焰圣冠庄园|东崖岬角","h"],["est_sdc_white","est_sdc_white","寒晶白鸽圣庄（克莉丝塔领 · 圣都北麓）","寒晶白鸽圣庄|北麓高坪","h"],["est_sdc_black","est_sdc_black","雷曜黑石圣庄（雷欧妮领 · 圣都西北）","雷曜黑石圣庄|西北玄岩丘","h"],["est_sdc_frostfire","est_sdc_frostfire","辉金霜焰圣苑（阿芙罗拉领 · 圣都东北半岛）","辉金霜焰圣苑|白玉半岛","h"],["est_sdc_thunderfire","est_sdc_thunderfire","熔穹圣雷堡庄（伊格妮丝领 · 圣都东南海崖）","熔穹圣雷堡庄|白垩海崖","h"],["est_sdc_frostbolt","est_sdc_frostbolt","极夜冰雷圣邸（西尔维娜领 · 圣都西南林坡）","极夜冰雷圣邸|星辉林坡","h"],["est_sdc_abyss","est_sdc_abyss","圣渊黑玫庄园（索拉娅领 · 圣都南郊黑岩谷）","圣渊黑玫庄园|黑岩幽谷","h"],["sky_halo","holy_cap","白荆棘天穹光环","白荆棘天穹光环|天穹光环","c"],["sky_rift","rift_lake","界隙高空时空裂缝","界隙高空|时空裂缝|时空裂隙|裂隙天瀑","c"],["sky_fall","sky_fall","悬空天瀑·虹环灵池","悬空天瀑|虹环灵池","c"],["sky_thermal","sky_thermal","龙域地热升流航道","地热升流|升流航道","c"],["sky_keep","cloud_keep","断云赤棘空堡(空坪)","断云赤棘空堡[^\\n]*空坪|断云空堡[^\\n]*空坪|空坪","c"],["sky_sat","sky_sat","七浮岩·云牧草甸","七浮岩|云牧草甸|云雾暖泉|星辉矿簇|太古禁殿","c"],["sea_fogreef","sea_fogreef","沉雾黑礁湾","沉雾黑礁湾|黑礁湾|雾锚暗坞","s"],["sea_wreck","sea_wreck","迷雾沉船坟场","迷雾沉船坟场|沉船坟场","s"],["sea_atoll","sea_atoll","星陨环礁","星陨环礁","s"],["sea_crimson","sea_crimson","赤礁自由港","赤礁自由港|碎礁黑港|碎礁深海沟|东海暗礁带","s"],["sea_brokenanchor","sea_brokenanchor","断锚流放岛","断锚流放岛|流放岛|黑旗议会|血潮角斗场","s"],["sea_tidewhisper","sea_tidewhisper","潮歌雾礁市","潮歌雾礁市|雾礁市|海渊浮市|潮汐暗拍亭","s"],["sea_sailbay","sea_sailbay","风帆荒湾（自由建港锚地）","风帆荒湾|风帆湾|荒湾木栈","n"],["sea_mermaid","sea_mermaid","海底人鱼宫殿","海底人鱼宫殿|人鱼宫殿|千丈光珊瑚塔","s"],["amber_wine","amber_wine","晚风谷·琥珀酿酒镇","琥珀酿酒镇|琥珀酿酒|晚风谷酿酒","h"],["whitedew_abbey","whitedew_abbey","白露溪·圣泉修道院镇","圣泉修道院镇|白露溪|圣泉修道院|白露百合","h"],["birch_farm","birch_farm","白桦农庄·溪谷伐木村","白桦农庄|溪谷伐木村|外围村落带","h"],["herb_village","herb_village","百草坡·药香村","百草坡|药香村","h"],["lily_valley","lily_valley","三叶草谷·铃兰村","三叶草谷|铃兰村","h"],["windmill_town","windmill_town","云絮原·风车牧羊镇","云絮原|风车牧羊镇|牧羊镇","h"],["coldpine","coldpine","寒松堡·矿冶镇","寒松堡|矿冶镇","h"],["mistpine","mistpine","雾松里·温泉驿镇","雾松里|温泉驿镇|雾松","h"],["starfall_mine","starfall_mine","落星矿镇·辉石谷","落星矿镇|辉石谷","h"],["sea_azure","azure_port","蔚蓝港·鲜鳞湾","蔚蓝港[·•]鲜鳞湾","h"],["freshscale","freshscale","鲜鳞湾·渔火村","鲜鳞湾|渔火村|白沙赶海村","h"],["seabuckthorn","seabuckthorn","沙棘驿·驼铃镇","沙棘驿|驼铃镇","h"],["holy_cap","holy_cap","圣都·圣辉城","圣都|圣辉城|圣城|白石之都|圣辉皇宫|蔷薇御花园|圣都皇宫|大圣堂|圣母寝殿|白百合禁区|白百合|圣银骑士团|白荆棘圣殿|圣都演武场|圣辉演武场|皇宫演武场|圣裔|内寝殿|晨曦广场|青铜钟楼|红瓦平民坊|钟声里|圣火港|圣火湾|晨露集市|晨露百货|金鸢尾|学者巷|常春藤|白石市政厅|高等法院|白石女仆公馆|白石专属女仆公馆|女仆公馆|白石执事行会|执事行会|晨露契约所|晨露自愿契约所|施疗院|救济院|收容所|慈幼|审判庭|督查院|巡查司|银铃旅店|白石工坊街|铁棘塔|金秤大道|皇家商会|铸币局|大拍卖行|皇家魔导|魔导学院|魔导塔|圣都大图书馆|皇家大图书馆|绯红丝绒|假面沙龙|官署|检控司|度支司|典仪院|审计署|白石天平|黑荆棘|月影白鸽|静铃符文|圣银蔷薇|圣枪白石|协会总署|星盘母殿|审判石碑|圣都内城|圣辉内城|圣都中城|圣辉中城|圣都下城|圣辉下城|圣都外环|圣辉外环","h"],["oak_town","oak_town","橡木开拓镇","橡木开拓镇|橡木|西境边防|橡木边防|金麦穗|老兵铁匠铺|铁橡男爵|铁橡庄园|铁橡堡|晨风羽箭|羽箭猎庄|青石镇边|晨露领|白石男爵堡|西境开拓带","h"],["root_market","root_market","树根集市·雾隐鹿谷","树根集市|雾隐鹿谷|灵泉林地|鹿谷|百草雾屋|灵泉暖浴池|浣纱溪|茸角工坊|苔藓茸角|古桦篝火坪|雾幕守望哨塔|静谧鹿角林|鹿角林|叹息古林|荧光花谷|星露花亭|月华共鸣","e"],["blood_castle","blood_castle","绯月古堡·紫雾幻谷","绯月古堡|苍月孤堡|绯雾血堡|绯雾庄园|绯雾暗夜庄园|紫雾幻谷|魅影庄园|裂梦迷渊|梦晶断崖|血雾带|夜昙梦雾|夜昙幻梦|夜昙汤屋|梦舞剧场|调香阁|紫晶温巢|血族古堡","m"],["bell_city","bell_city","晨钟城·晚风谷","晨钟城|金穗原|晚风谷|金穗庄园|金穗白玉|金穗堡|公爵堡|月光晚风|月光葡萄|紫薇晴坡|伯爵堡|内环腹地","h"],["centaur_plain","centaur_plain","苍风圣原","苍风圣原|奔雷古高原|万蹄风环都|风息圣泉|千矛竞速|鞍铠圣坊|琥珀商道|风语长原|无垠大平原|麦穗岗|断桥村|古巨石阵|虹光钟乳溶洞|凝胶秘沼|灰岩丘陵|灰岩营地","n"],["aurelia","aurelia","奥蕾莉亚","奥蕾莉亚|琉璃泉城|琉璃泉|百草谷|琉璃药香|药香女仆|炼金公会|炼金之都|琉璃庄园|琉璃堡|曜金星辉|曜金庄园","h"],["dark_palace","dark_palace","黑曜魔宫·夜宴王都","黑曜魔宫|夜宴王都|暗影集市|绯月王座厅|断剑禁塔|暗影炼金|深渊魔导|夜宴暗影斗技场|鬼火赌坊|魔境夜巷|魔王宫|魔族王都","m"],["frostiron","frostiron","霜铁要塞","霜铁要塞|北线长城|驯龙高塔|白狮曙光|霜铁镇北|龙骑停机坪|飞龙高塔|北境防线|霜铁","h"],["world_tree","world_tree","世界神树·翡翠林海","世界神树|翡翠林海|树冠王庭|银叶王座|月光祭坛|生命泉眼|精灵圣泉|翡翠高原|精灵王国|银蜜采花村|星露织风|古树回音","e"],["snake_valley","snake_valley","盘蛇温泉谷·骸骨荒原","盘蛇温泉谷|硫磺暖沼|暖沼|草药岩棚|黑曜哨崖|暖泉浅池|永眠骸骨荒原|骸骨荒原|冥府骨殿|乱葬岗|死灵禁区","m"],["star_well","star_well","星月古井驿（赤狐夜行水驿）","星月古井驿|星月古井|古井驿|沙海观星驿","n"],["redrock_lion","redrock_lion","红岩狮垒·烈阳石村","红岩狮垒|烈阳石村|狮裔部落","n"],["amber_salt","amber_salt","琥珀盐泉村（盐泉海陆聚落）","琥珀盐泉村|琥珀盐泉|盐泉村","n"],["bone_gorge","bone_gorge","枯骨沙峡·沙盗黑市营","枯骨沙峡|沙盗黑市营|沙盗黑市|流沙黑市","n"],["crimson_desert","crimson_desert","赤沙大荒漠·绯砂绿洲","赤沙大荒漠|鎏金沙海|绯砂绿洲|幻蜃楼|烈阳砺刃场|烈阳斗技场|千帆沙港|绯砂夜市","n"],["twilight_pass","twilight_pass","暮色峡谷·风啸云崖","暮色峡谷|魔狼营地|风啸云崖|羽冠悬巢|暖羽织巢|云海晒果|风铃空中邮站|暮色狼骨街|灰烬营|蚀月哨","m"],["sky_court","sky_court","星陨悬庭·星母圣殿","星陨悬庭|浮空列岛|浮空岛|星母圣殿|星辉白玉城|断云检戒台|云幕星障|观星书库|星茶露台|星辉母池","c"],["robul","robul","罗布尔","罗布尔|断矛|黑炉街|锈钥匙|铁枷|南门泥街|灰石百族杂货市|百族杂货市|金秤百族货栈|铜须铁匠铺","n"],["dragon_city","dragon_city","龙脊王城","龙脊王城|地热锻造坊|炽泉栖谷|万翼栖廊|巨龙熔泉|鎏金宝窟|宝窟鉴赏行|龙脊外市|龙翼温泉镇","d"],["silverfrost","silverfrost","银霜镇","银霜镇|凛冬圣脊|寒风孤崖|磐岩矿营|雪狐冰晶工坊|雪山温泉驿|磐岩热酒窟|寒带商镇|银霜","n"],["mirror_lake","mirror_lake","天镜圣湖·银溪渡","天镜圣湖|银溪渡|银溪|银波行旅|银桥伯爵|银桥河谷堡|银桥堡|桥头旅店","h"],["dark_forest","dark_forest","黑暗森林·蛛网宫","黑暗森林|蛛网巢穴|蛛网织命|腐骨地穴|菌灯夜茶|吊篮集市|银丝织造|千丝树冠|暗夜密林","m"],["red_court","red_court","赤焰王庭","赤焰王庭|熔金殿堂|龙眠黑曜宫|火山熔岩带|玫瑰露台|蒂娜皇室|雷炎熔岩裂谷|极北荒崖","d"],["chronos","chronos","科洛诺斯","科洛诺斯|齿轮重镇|辉石深层矿道|蘑菇烤窑|发条城|技师之都","n"],["velvet","velvet","维尔薇特","维尔薇特|银梭纺都|银梭礼仪|银梭大道|裁缝之都","h"],["snow_post","snow_post","雪线哨站","雪线哨站|黑曜堡垒|碎石谷|冻原霜火|霜焰悬崖栖巢|极北雪线南崖","d"],["frost_dome","frost_dome","霜花暖穹","霜花暖穹|极光玻璃村|幼龙托育苑|白龙酿酒花房|白龙家园","d"],["ice_canyon","ice_canyon","冰晶峡谷","冰晶峡谷|极光结界塔|冰晶矿脉|冰晶矿洞|白龙领|极夜冰雷秘谷","d"],["silveranchor","silveranchor","银锚湾","银锚湾|海务总署|百船坞|海风女仆分署|银锚船坞|远洋母港","h"],["rift_lake","rift_lake","界隙天坠湖","界隙天坠湖|天坠湖|无源星湖|裂穹之镜|悬空裂隙天瀑","c"],["arcadia","arcadia","阿卡迪亚","阿卡迪亚|星辉秘塔|附魔之都|铭文公会|星辉大书库","n"],["moonhook","moonhook","月钩岬","月钩岬|垂钓港镇|百竿栈桥|海盐鱼汤馆|海钓公会","h"],["warcry","warcry","战歌原野","战歌原野|霜蹄部落|断崖废堡|战歌角斗场|霜蹄","n"],["tidewind","tidewind","潮风港","潮风港|海鸥湾|潮风海风|断锚水手|靖波海湾","h"],["azure_port","azure_port","蔚蓝港","蔚蓝港|料理之都|美食家公会|美食公会|蔚蓝","h"],["cloud_keep","cloud_keep","断云赤棘空堡","断云赤棘空堡|断云空堡|赤棘空堡|裂云峰","h"],["starbay_main","starbay_main","碎星海湾·人鱼海域入口","碎星海湾|人鱼海域|星光浅湾|珊瑚浅湾","s"],["dragon_nest","dragon_nest","炽光龙巢","炽光龙巢|陨星孵育谷|龙巢暖崖|龙巢","d"],["whitestone","whitestone","白石关","白石关|扼喉要塞|入京关隘|帝国海关","h"],["thunder_step","thunder_step","雷鸣岩阶","雷鸣岩阶|暴风豪饮营|龙脊斗技坑","d"],["anvil","anvil","铁砧堡","铁砧堡|锻造之都|地心天砧|铁砧","n"],["dragon_cliff","dragon_cliff","陨龙圣崖","陨龙圣崖|龙语石碑林|太古龙语","d"],["sea_tidewind","tidewind","潮风港军港","潮风港|海鸥湾","h"],["sea_starbay","starbay_main","碎星海湾","碎星海湾","s"],["sea_anchor","silveranchor","银锚湾远洋母港","银锚湾","h"],["sea_moon","moonhook","月钩岬海钓浅海","月钩岬","h"]];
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
var _ELD_V730_LOC_COMMIT='bc733588db1498cfa39e9400596be5258af57908';
var _ELD_V730_LOC_BASES=['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V730_LOC_COMMIT+'/locations/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V730_LOC_COMMIT+'/locations/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_V730_LOC_COMMIT+'/locations/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/'+_ELD_V730_LOC_COMMIT+'/locations/'];
var _ELD_V730_LOC_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["est_sdc_red","est_sdc_white","est_sdc_black","est_sdc_frostfire","est_sdc_thunderfire","est_sdc_frostbolt","est_sdc_abyss"]);
var _ELD_V730_NIGHT_SET=_ELD_V730_LOC_SET;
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
var _ELD_PARENT_BLDS={"holy_cap":{"n":"圣都·圣辉城","f":"h","b":[["bld_royal_palace","👑","圣辉皇宫"],["bld_grand_cathedral","⛪","大圣堂中枢"],["bld_guild_hq","⚔️","协会总署"],["bld_magic_academy","🔮","魔导学院"],["bld_maid_manor","🫖","女仆公馆"],["bld_dew_contract","📜","晨露契约所"],["bld_auction_hall","⚖️","鎏金拍卖行"],["bld_ironthorn_prison","⛓️","铁棘塔"],["bld_gwen_shop","🍰","莓霜针线屋"],["bld_silver_bell","🔔","银铃旅店"],["est_holy_grant","✨","白百合圣赐庄园"],["bld_dawn_plaza","🔔","晨曦广场"],["bld_healing_house","🏥","圣都施疗院"],["bld_inquisition","⚖️","审判庭驻所"],["bld_goldscale_hq","💰","金秤大道总行"],["bld_knight_arena","🛡️","圣银演武场"],["bld_grand_theater","🎭","圣火湾大剧场"],["bld_royal_library","📚","皇家大图书馆"],["bld_sunken_market","🕳️","沉钟暗市"],["est_npc_blackthorn","🖤","黑荆棘巡礼庄园"],["est_npc_whitelaw","⚖️","白石天平庄园"],["est_npc_moonpigeon","🕊️","月影白鸽小筑"],["est_npc_quietbell","🎐","静铃符文小庄"],["est_npc_blackreef","🌊","黑礁海崖庄园"]]},"robul":{"n":"罗布尔","f":"n","b":[["bld_broken_spear","🍺","断矛酒馆"],["bld_dwarf_forge","⚒️","矮人锻造坊"],["bld_rusty_key","🗝️","锈钥匙黑市"],["est_freehold","🏕️","灰风自由寨"],["est_guild_cross","💰","鎏金驼铃商行"],["bld_iron_shackle","⛓️","铁枷奴隶场"],["bld_robul_guild","⚔️","罗布尔协会"],["bld_graystone_market","🧺","灰石百族杂货市"]]},"tidewind":{"n":"潮风港","f":"s","b":[["bld_broken_anchor","⚓","断锚酒馆"]]},"mirror_lake":{"n":"天镜圣湖·银溪渡","f":"h","b":[["bld_bridge_inn","🌉","桥头旅店"],["est_viscount_mid","🏰","银溪子爵庄园"],["est_shop_mid","⚖️","金穗微风商行"],["est_npc_silverbridge","🌉","银桥伯爵河谷堡"]]},"dark_palace":{"n":"黑曜魔宫·夜宴王都","f":"m","b":[["bld_obsidian_throne","👑","绯月王座厅"],["bld_shadow_lounge","🍸","暗影酒廊"],["bld_shadow_alchemy","🧪","暗影炼金坊"]]},"blood_castle":{"n":"绯月古堡·紫雾幻谷","f":"m","b":[["bld_palemoon_keep","🌙","苍月孤堡"],["est_blood_manor","🦇","绯雾暗夜血堡"]]},"world_tree":{"n":"世界神树·翡翠林海","f":"e","b":[["bld_elf_throne","🌿","树冠王庭"]]},"red_court":{"n":"赤焰王庭","f":"d","b":[["bld_molten_hall","🔥","熔金殿堂"]]},"oak_town":{"n":"橡木开拓镇","f":"h","b":[["est_baron_west","🏰","晨露男爵庄园"],["bld_goldwheat_inn","🍺","金麦穗酒馆"],["est_npc_ironoak","🛡️","铁橡男爵庄园"],["est_npc_dawnwind","🏹","晨风羽箭猎庄"]]},"bell_city":{"n":"晨钟城·晚风谷","f":"h","b":[["est_count_inner","👑","紫薇伯爵庄园"],["est_npc_goldwheat","👑","金穗白玉公爵堡"],["est_npc_eveningwine","🍇","月光晚风庄园"]]},"frostiron":{"n":"霜铁要塞","f":"h","b":[["est_holydk_fort","🐉","圣焰龙堡大领"],["est_npc_whitelion","🦁","白狮曙光堡庄"]]},"snow_post":{"n":"雪线哨站","f":"d","b":[["est_drg_cliff","🐉","霜焰悬崖栖巢"]]},"dragon_city":{"n":"龙脊王城","f":"d","b":[["est_drg_keep","🐉","赤曜秘窟龙堡"],["bld_drg_forge","🔥","地热锻造坊"]]},"silveranchor":{"n":"银锚湾","f":"s","b":[["est_ship_sloop","⚓","星帆号快船"],["est_ship_brig","⚓","破浪号商船"]]},"crimson_desert":{"n":"绯砂绿洲","f":"n","b":[["bld_mirage_tower","🏮","赤狐幻蜃楼"]]},"anvil":{"n":"铁砧堡","f":"n","b":[["bld_core_anvil","⚒️","地心天砧大熔炉"]]},"arcadia":{"n":"阿卡迪亚","f":"n","b":[["bld_star_library","✨","星辉大书库"]]},"chronos":{"n":"科洛诺斯","f":"n","b":[["bld_gear_wheel","⚙️","星轨巨轮工坊"]]},"aurelia":{"n":"奥蕾莉亚","f":"h","b":[["bld_alchemy_spire","🧪","琉璃炼金圣塔"],["est_npc_crystal","💎","琉璃泉庄园"],["est_npc_goldstar","🌟","曜金星辉庄园"]]},"velvet":{"n":"维尔薇特","f":"h","b":[["bld_velvet_loom","🧵","华服圣殿"]]},"azure_port":{"n":"蔚蓝港","f":"s","b":[["bld_azure_feast","🍢","饕餮渔火食街"]]},"sky_court":{"n":"星陨悬庭","f":"c","b":[["bld_star_sanctum","🌌","星母圣殿内殿"]]},"whitedew_abbey":{"n":"白露溪·修道院","f":"h","b":[["est_npc_whitedew","🤍","白露百合圣庄"]]},"bell_meadow":{"n":"绯铃花海 · 晨露牧风原","f":"n","b":[["bld_bell_tree","🔔","听风铃树"],["bld_honey_gallery","🍯","晒蜜玻璃廊"],["bld_salt_pavilion","🧂","岩盐石桌花亭"],["bld_bell_village","🏡","花藤角魔木屋"]]},"snow_rabbit_hollow":{"n":"寒镜雪洼 · 霜米冰窟","f":"n","b":[["bld_mirror_ice","🧊","寒镜蓝冰台"],["bld_snow_brewery","🍶","霜米冰窟酒坊"],["bld_frost_rice","🌾","冰泉雪米梯田"],["bld_rabbit_igloo","🏠","毛皮雪屋群"]]},"lily_fairy_glade":{"n":"铃兰荫林 · 橡果微光谷","f":"e","b":[["bld_oak_dewhall","🌳","巨橡树心集露厅"],["bld_lily_moss","🌼","铃兰晨露苔台"],["bld_pinecone_granary","🌰","树顶松果储粮屋"],["bld_fairy_spring","💧","萤火聚灵泉"]]},"star_well":{"n":"星月古井驿","f":"n","b":[["bld_star_well_obs","🔭","黄铜星盘观星井台"]]},"redrock_lion":{"n":"红岩狮垒","f":"n","b":[["bld_lion_forge","🔥","烈阳锻火坛与比武台"]]},"amber_salt":{"n":"琥珀盐泉村","f":"n","b":[["bld_salt_baths","🧂","七彩钙化盐池与盐晒场"]]},"bone_gorge":{"n":"枯骨沙峡","f":"m","b":[["bld_bone_tavern","🦂","巨兽肋骨残帆黑市酒馆"]]},"ven_grand_canal":{"n":"镜海白城·维涅齐亚","f":"v","b":[["ven_doge_plaza","🏛️","圣星钟楼广场"],["ven_auction_house","⚖️","星镜大拍卖行"],["ven_opera_house","🎭","假面大歌剧院"],["ven_canal_villa","🌹","运河水阁私产"],["ven_shadow_alley","🕯️","锈铃水巷暗市"],["ven_glass_island","🔮","炽窑星琉璃岛"],["ven_silver_harbor","⚓","银雾西港"],["ven_horizon_tower","🗼","望彼岸巨灯塔"],["ven_sunken_ruins","🌊","潮汐沉城遗迹"]]}};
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
Object.keys(_ELD_V730_NIGHT_SET).forEach(function(k){if(topWin.__eldNightSet)topWin.__eldNightSet[k]=1;});
topWin.__eldIsNightTime=_eldIsNightTime;
topWin.__eldGetLocBannerUrls=function(cid,ignoreArrToggle,forceNight){
if(!cid||!_eldIsPortraitCdnOn())return [];
if(!ignoreArrToggle){try{if(topWin.localStorage.getItem('eld_loc_card')==='0')return [];}catch(e){}}
var bIdx=(typeof topWin.__eldBestCdnIdx==='number'&&topWin.__eldBestCdnIdx>=0&&topWin.__eldBestCdnIdx<_ELD_LOC_BASES.length)?topWin.__eldBestCdnIdx:0;
var order=[bIdx];for(var bi=0;bi<_ELD_LOC_BASES.length;bi++){if(bi!==bIdx)order.push(bi);}
var urls=[];
if(_ELD_V730_LOC_SET[cid]&&_ELD_V730_LOC_BASES.length){
if(forceNight&&_ELD_V730_NIGHT_SET[cid]){for(var n73=0;n73<order.length;n73++)urls.push(_ELD_V730_LOC_BASES[order[n73]]+cid+'_night.webp');}
for(var d73=0;d73<order.length;d73++)urls.push(_ELD_V730_LOC_BASES[order[d73]]+cid+'.webp');
return urls;
}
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
var _isRm=String(url).indexOf('/portraits_rm/')!==-1;
var _isZj=String(url).indexOf('/portraits_ziji/')!==-1;
var _isN5b=String(url).indexOf('/portraits_nai5_b/')!==-1;
var _isN5=String(url).indexOf('/portraits_nai5/')!==-1;
var _tail=decodeURIComponent(String(url).split('/').pop().split('?')[0]);
for(var _vi2=0;_vi2<vs.length;_vi2++){var _t0=vs[_vi2];if((_isRm&&_t0.style==='rm'&&_t0.id==='rm:'+_tail)||(_isZj&&_t0.id==='ziji:'+_tail)||(_isN5b&&(_t0.style==='nai5b'||_t0.style==='rm')&&(_t0.id==='nai5b:'+_tail||_t0.id==='rm:'+_tail))||(_isN5&&(_t0.style==='nai5'||_t0.style==='nai5b')&&(_t0.id==='nai5:'+_tail||_t0.id==='nai5b:'+_tail))||(!_isRm&&!_isZj&&!_isN5b&&!_isN5&&_t0.style==='nai45')){vIdx=_vi2;break;}}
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
+'<div><span class="eld-k">声望：</span><span class="eld-v">'+esc(gV('rep','人族 0｜龙族 0｜魔族 0｜商界 0｜炼狱 0'))+'</span></div>'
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
if(txtEl.querySelector('iframe')){
  var _chN=Array.prototype.slice.call(txtEl.childNodes),_sI=-1,_eI=-1;
  for(var _ci=0;_ci<_chN.length;_ci++){
    var _cn=_chN[_ci];
    if(_cn.nodeType===1&&(_cn.tagName==='IFRAME'||(_cn.querySelector&&_cn.querySelector('iframe'))))continue;
    var _ct=_cn.textContent||'';
    if(_sI===-1&&_ct.indexOf('[StatusPanel]')!==-1)_sI=_ci;
    if(_sI!==-1&&_ct.indexOf('[/StatusPanel]')!==-1){_eI=_ci;break;}
  }
  if(_sI!==-1&&_eI!==-1){
    var _hasIfrInRange=false;
    for(var _ri=_sI;_ri<=_eI;_ri++){if(_chN[_ri].nodeType===1&&(_chN[_ri].tagName==='IFRAME'||(_chN[_ri].querySelector&&_chN[_ri].querySelector('iframe')))){_hasIfrInRange=true;break;}}
    if(_hasIfrInRange)return false;
    var _wr=doc.createElement('div');_wr.innerHTML=repH;
    if(_wr.firstChild)txtEl.insertBefore(_wr.firstChild,_chN[_sI]);
    for(var _di=_sI;_di<=_eI;_di++){if(_chN[_di]&&_chN[_di].parentNode===txtEl)txtEl.removeChild(_chN[_di]);}
  }else{return false;}
}else{
  txtEl.innerHTML=rawH.slice(0,m.index)+repH+rawH.slice(m.index+m[0].length);
}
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
function _eldOpenStatusPortraitPop(canonOrNm,dispNm,infoTxt){
  try{
    var old=doc.getElementById('eld-sp-portrait-pop');if(old)old.remove();
    if(topWin.__eldPpKeyFn){try{doc.removeEventListener('keydown',topWin.__eldPpKeyFn);}catch(e){}topWin.__eldPpKeyFn=null;}
    var canon=_eldResolvePortraitName(canonOrNm)||_eldT2S(String(canonOrNm||'').trim());
    var titleNm=String(dispNm||canon||'').trim()||canon;
    var vs=_eldGetPortraitVariants(canon);
    if(!vs.length){_eldOpenNpcMiniCard(titleNm,infoTxt);return;}
    var picked=_eldPickPortraitVariant(canon)||vs[0];
    var vIdx=0;
    for(var vi=0;vi<vs.length;vi++){if(vs[vi].id===picked.id){vIdx=vi;break;}}
    var fac=(topWin.__eldNpcFac&&topWin.__eldNpcFac[canon])||'n';
    var th=_ELD_FAC_THEME[fac]||_ELD_FAC_THEME.n;
    var cv0=vs[vIdx];
    var pop=doc.createElement('div');pop.id='eld-sp-portrait-pop';
    pop.style.setProperty('--vn-ac',th.ac);
    pop.style.setProperty('--vn-bd',th.bd);
    pop.style.setProperty('--vn-fg',th.fg);
    pop.style.setProperty('--vn-bg1',th.bg1||'#090706');
    pop.style.setProperty('--vn-bg2',th.bg2||'#261d10');
    var navH=(vs.length>1)?('<div class="eld-pp-nav"><button type="button" class="eld-pp-nbtn" data-pp-act="prev" title="上一张 (←)">◀</button><span class="eld-pp-vtxt"></span><button type="button" class="eld-pp-nbtn" data-pp-act="next" title="下一张 (→)">▶</button><button type="button" class="eld-pp-pin" data-pp-act="pin"></button></div>'):'';
    pop.innerHTML='<div class="eld-pp-card">'
      +'<div class="eld-pp-hd"><div class="eld-pp-tt"><span>'+th.ic+' '+esc(titleNm)+'</span><span class="eld-pp-fac">'+esc(th.lbl)+'</span></div><button type="button" class="eld-pp-x" data-pp-act="close" title="关闭">✕</button></div>'
      +(infoTxt?('<div class="eld-pp-sub" title="'+esc(infoTxt)+'">'+esc(infoTxt)+'</div>'):'')
      +'<div class="eld-pp-stage" data-pp-act="zoom" title="点击赏全屏大图"><img class="eld-pp-img" referrerpolicy="no-referrer" src="'+esc(cv0.urls[0])+'" data-fb="'+esc(cv0.urls.slice(1).join('|'))+'" alt="'+esc(titleNm)+'" onload="window.__eldPinCdn&&window.__eldPinCdn(this)" onerror="var fb=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);if(fb.length){var nx=fb.shift();this.setAttribute(\'data-fb\',fb.join(\'|\'));this.src=nx;}"><span class="eld-pp-zoomhint">🔍 全屏</span></div>'
      +navH
      +'<div class="eld-pp-ft">'
      +'<button type="button" class="eld-pp-act" data-pp-act="zoom" style="border:1px solid '+th.ac+';background:#261d0f;color:#ffe699;">🔍 全屏大图</button>'
      +'<button type="button" class="eld-pp-act" data-pp-act="talk" style="border:1px solid #72a4cc;background:#112030;color:#d6ecff;">💬 搭话</button>'
      +'<button type="button" class="eld-pp-act" data-pp-act="close" style="border:1px solid #59492c;background:#1a150d;color:#c9b98f;">关闭</button>'
      +'</div></div>';
    var imgEl=pop.querySelector('.eld-pp-img'),vTxtEl=pop.querySelector('.eld-pp-vtxt'),pinEl=pop.querySelector('.eld-pp-pin');
    function refreshMeta(){
      if(vs.length<=1)return;
      var cv=vs[vIdx];
      if(vTxtEl)vTxtEl.textContent=cv.label+' ('+(vIdx+1)+'/'+vs.length+')';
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
    function switchV(delta){
      if(vs.length<=1)return;
      vIdx=(vIdx+delta+vs.length)%vs.length;
      var cv=vs[vIdx];
      if(imgEl){imgEl.setAttribute('data-fb',cv.urls.slice(1).join('|'));imgEl.src=cv.urls[0];}
      refreshMeta();
    }
    function closePop(){
      if(pop&&pop.parentNode)pop.remove();
      if(topWin.__eldPpKeyFn){try{doc.removeEventListener('keydown',topWin.__eldPpKeyFn);}catch(e){}topWin.__eldPpKeyFn=null;}
    }
    refreshMeta();
    topWin.__eldPpKeyFn=function(ke){
      if(!ke||doc.getElementById('eld-vn-lightbox'))return;
      if(ke.key==='Escape')closePop();
      else if(vs.length>1&&ke.key==='ArrowLeft')switchV(-1);
      else if(vs.length>1&&ke.key==='ArrowRight')switchV(1);
    };
    doc.addEventListener('keydown',topWin.__eldPpKeyFn);
    pop.onclick=function(ev){
      if(ev.target===pop){closePop();return;}
      var actB=ev.target&&ev.target.closest&&ev.target.closest('[data-pp-act]');
      if(!actB)return;
      var act=actB.getAttribute('data-pp-act');
      if(act==='close'){closePop();return;}
      if(act==='prev'){switchV(-1);return;}
      if(act==='next'){switchV(1);return;}
      if(act==='pin'){
        var cvP=vs[vIdx];
        if(cvP&&cvP.style!=='custom'){
          var curP=_eldGetVnPins()[canon]||'';
          _eldSetVnPin(canon,curP===cvP.id?'':cvP.id);
          if(typeof topWin.__eldRefreshPortraits==='function')topWin.__eldRefreshPortraits(canon);
          refreshMeta();
        }
        return;
      }
      if(act==='zoom'){
        var cvZ=vs[vIdx];
        closePop();
        if(cvZ&&cvZ.urls&&cvZ.urls[0]&&typeof topWin.__eldOpenPortraitLightbox==='function'){
          topWin.__eldOpenPortraitLightbox(canon,fac,cvZ.urls[0],cvZ.urls.slice(1).join('|'));
        }
        return;
      }
      if(act==='talk'){
        closePop();
        fillBox('我转头看向'+titleNm+'，微笑着开口问道：“',false);
      }
    };
    doc.body.appendChild(pop);
  }catch(e){}
}
topWin.__eldOpenStatusPortraitPop=_eldOpenStatusPortraitPop;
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
var spPortB=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-portrait]');
if(spPortB){ev.preventDefault();ev.stopPropagation();if(topWin.__eldSfx)topWin.__eldSfx.play('click');_eldOpenStatusPortraitPop(spPortB.getAttribute('data-sp-portrait')||'',spPortB.getAttribute('data-sp-pdisp')||spPortB.textContent||'',spPortB.getAttribute('data-sp-pinfo')||'');return;}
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
if(skEl){ev.stopPropagation();showSkillDetail(skEl.getAttribute('data-eld-skill')||'',skEl.getAttribute('data-eld-ctx')||'',skEl.getAttribute('data-eld-skowner')||'');return;}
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
function scanIframes(){try{if(typeof topWin.__eldSyncIframesScale==='function'&&typeof topWin.__eldGetUiScale==='function')topWin.__eldSyncIframesScale(topWin.__eldGetUiScale());}catch(e){}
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
if(d.type==='eld_ask_ui_mode'){try{if(ev.source){ev.source.postMessage({type:'eld_ui_mode',pc:doc.body.classList.contains('eld-pc-mode')},'*');ev.source.postMessage({type:'eld_ui_scale',scale:typeof topWin.__eldGetUiScale==='function'?topWin.__eldGetUiScale():1},'*');}}catch(e){}return;}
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
  var CUR_VER='7.4.2';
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

/* === V7.3.0 Bug #5 子模块版本自愈引擎（免换底包根治 localStorage 配额截断与第 0 楼竞态退回旧版） === */
(function(){
  var EXPECT_VER='7.4.2',REPO='zihanzhang590-create/eldran-core',TAG='v7.4.2';
  var CDNS=[
    'https://testingcf.jsdelivr.net/gh/'+REPO+'@',
    'https://fastly.jsdelivr.net/gh/'+REPO+'@',
    'https://cdn.jsdelivr.net/gh/'+REPO+'@',
    'https://raw.githubusercontent.com/'+REPO+'/'
  ];
  var _mem=topWin.__eldHotMem||(topWin.__eldHotMem={});
  var _origGet=topWin.__eldGetModule;
  function isFresh(s){return typeof s==='string'&&s.length>100&&s.indexOf('@eld-ver:'+EXPECT_VER)!==-1;}
  function idbOpen(){
    return new Promise(function(res){
      try{
        if(!topWin.indexedDB)return res(null);
        var req=topWin.indexedDB.open('eldran_hot_idb_v1',1);
        req.onupgradeneeded=function(ev){try{ev.target.result.createObjectStore('mods');}catch(e){}};
        req.onsuccess=function(){res(req.result);};
        req.onerror=function(){res(null);};
      }catch(e){res(null);}
    });
  }
  function idbGet(db,k){
    return new Promise(function(res){
      if(!db)return res('');
      try{var tx=db.transaction('mods','readonly'),r=tx.objectStore('mods').get(k);r.onsuccess=function(){res(r.result||'');};r.onerror=function(){res('');};}catch(e){res('');}
    });
  }
  function idbSet(db,k,v){
    return new Promise(function(res){
      if(!db)return res(false);
      try{var tx=db.transaction('mods','readwrite');tx.objectStore('mods').put(v,k);tx.oncomplete=function(){res(true);};tx.onerror=function(){res(false);};}catch(e){res(false);}
    });
  }
  function fetchMod(rel){
    var tags=[TAG,'main'],urls=[];
    tags.forEach(function(tg){CDNS.forEach(function(b){urls.push(b+tg+'/'+rel);});});
    var idx=0;
    function next(){
      if(idx>=urls.length)return Promise.reject(new Error('all cdns failed: '+rel));
      var u=urls[idx++];
      return new Promise(function(resolve,reject){
        var done=false,ctrl=(typeof AbortController!=='undefined')?new AbortController():null;
        var tm=setTimeout(function(){if(done)return;done=true;try{if(ctrl)ctrl.abort();}catch(e){}reject(new Error('timeout'));},9000);
        fetch(u,ctrl?{signal:ctrl.signal}:undefined).then(function(r){
          if(!r||!r.ok)throw new Error('HTTP '+(r&&r.status));
          return r.text();
        }).then(function(txt){
          if(done)return;done=true;clearTimeout(tm);
          if(!isFresh(txt))throw new Error('stale '+rel);
          resolve(txt);
        }).catch(function(err){
          if(done)return;done=true;clearTimeout(tm);reject(err);
        });
      }).catch(function(){return next();});
    }
    return next();
  }
  // Wrap __eldGetModule so RAM/IDB fresh modules ALWAYS win over stale/evicted localStorage!
  topWin.__eldGetModule=function(name){
    if(name==='hb'||name==='st')return null;
    if((name==='cc'||name==='cc_css'||name==='bt')&&isFresh(_mem[name]))return _mem[name];
    try{
      var ls=topWin.localStorage.getItem('eld_hot_mod_'+name)||'';
      if(isFresh(ls)){_mem[name]=ls;return ls;}
    }catch(e){}
    if(typeof _origGet==='function'){
      var v=_origGet(name);
      if(v&&!(name==='cc'||name==='cc_css'||name==='bt'))return v;
      if(isFresh(v)){_mem[name]=v;return v;}
    }
    return null;
  };
  function upgradeStaleCreatorIframes(){
    if(!isFresh(_mem.cc)||!isFresh(_mem.cc_css))return;
    try{
      var chat=doc.getElementById('chat');if(!chat)return;
      var ifrs=chat.querySelectorAll('.mes iframe');
      for(var i=0;i<ifrs.length;i++){
        var ifr=ifrs[i];
        try{
          var cd=ifr.contentDocument,cw=ifr.contentWindow;
          if(!cd||!cw||!cd.documentElement)continue;
          if(!cd.getElementById('quickBox')&&!cd.getElementById('cfgBox'))continue;
          if(cd.documentElement.dataset&&cd.documentElement.dataset.eldCcVer===EXPECT_VER)continue;
          if(cd.documentElement.dataset&&cd.documentElement.dataset.eldCcUpgrading==='1')continue;
          cd.documentElement.dataset.eldCcUpgrading='1';
          // Cleanly swap in fresh V7.3.0 cc_css + cc.js in-place!
          var oldSts=cd.head?cd.head.querySelectorAll('style'):[];
          for(var si=0;si<oldSts.length;si++){if(oldSts[si].textContent.indexOf('.wrap')!==-1)oldSts[si].remove();}
          var ns=cd.createElement('style');ns.textContent=_mem.cc_css;if(cd.head)cd.head.appendChild(ns);
          var qb=cd.getElementById('quickBox'),cb=cd.getElementById('cfgBox'),gb=cd.getElementById('gateBox');
          if(qb){qb.innerHTML='';qb.style.display='none';}
          if(cb){cb.innerHTML='';cb.style.display='none';}
          if(gb){gb.style.display='';}
          (new cw.Function(_mem.cc))();
          try{
            cw.postMessage({type:'eld_ui_mode',pc:doc.body.classList.contains('eld-pc-mode')},'*');
            cw.postMessage({type:'eld_ui_scale',scale:typeof topWin.__eldGetUiScale==='function'?topWin.__eldGetUiScale():1},'*');
          }catch(e){}
          console.log('[EldranHot] Upgraded stale Character Creator iframe in-place to V'+EXPECT_VER);
        }catch(e){}
      }
    }catch(e){}
  }
  topWin.__eldUpgradeStaleCC=upgradeStaleCreatorIframes;
  (async function healSubmods(){
    try{if(topWin.localStorage.getItem('eld_hot_mode')==='offline')return;}catch(e){}
    var db=await idbOpen();
    var specs=[['cc','cc.js'],['cc_css','cc.css'],['bt','bt.js']];
    for(var i=0;i<specs.length;i++){
      var k=specs[i][0];
      if(!isFresh(_mem[k])){
        var ls='';try{ls=topWin.localStorage.getItem('eld_hot_mod_'+k)||'';}catch(e){}
        if(isFresh(ls)){_mem[k]=ls;}
        else{
          var iv=await idbGet(db,k);
          if(isFresh(iv))_mem[k]=iv;
        }
      }
    }
    var missing=specs.filter(function(sp){return !isFresh(_mem[sp[0]]);});
    if(missing.length){
      await Promise.all(missing.map(function(sp){
        return fetchMod(sp[1]).then(function(txt){
          _mem[sp[0]]=txt;
          idbSet(db,sp[0],txt);
          try{topWin.localStorage.setItem('eld_hot_mod_'+sp[0],txt);}catch(e){}
        }).catch(function(e){console.warn('[EldranSelfHeal '+sp[0]+']',e);});
      }));
    }
    upgradeStaleCreatorIframes();
    setTimeout(upgradeStaleCreatorIframes,900);
    setTimeout(upgradeStaleCreatorIframes,2400);
    try{
      var ch0=doc.getElementById('chat');
      if(ch0&&typeof MutationObserver!=='undefined'&&!topWin.__eldCcHealObs){
        topWin.__eldCcHealObs=new MutationObserver(function(){setTimeout(upgradeStaleCreatorIframes,180);});
        topWin.__eldCcHealObs.observe(ch0,{childList:true,subtree:true});
      }
    }catch(e){}
  })();
})();

})();
