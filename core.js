/* @eld-ver:7.5.0 */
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
else if(k==='武器')r.武器=v;else if(k==='防具')r.防具=v;else if(k==='马铠')r.马铠=v;else if(k==='饰品')r.饰品=v;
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 82 && doc.getElementById('eld-float-bgm')) {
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
ver: 82, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
if (old && old.getAttribute('data-v') === '7500') return;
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7500');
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
{re:/重甲压制/,k:'盾体与武斗专长',n:'【专长】重甲压制',fx:'穿戴重甲或防具减伤 ≥45% 时，免疫【迟缓】且常规攻击对敌方护盾造成双倍破盾伤。',src:'铁砧堡锻造公会 / 加雷斯男爵军屯。'},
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.14.0实时实算'))+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.14.0实算）</strong>'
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.14.0 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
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
dk_form:['🐉 龙血局部显化（战斗 V3.14.0 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.14.0 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.14.0 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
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
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.14.0 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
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
