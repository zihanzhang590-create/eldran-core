/* @eld-ver:7.7.7 */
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 86 && doc.getElementById('eld-float-bgm')) {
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
var M7 = [
'/music/',
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@6ace9bdfb00088d9a871beca5900426ae8461ecd/music/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@6ace9bdfb00088d9a871beca5900426ae8461ecd/music/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@6ace9bdfb00088d9a871beca5900426ae8461ecd/music/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-7/6ace9bdfb00088d9a871beca5900426ae8461ecd/music/'
];
var T = [
{ n: 'Ⅰ·光辉之剑', f: 'luminous-sword.mp3', m: 0, w: 1.0 },
{ n: 'Ⅱ·龙裔传说', f: 'the-dragonborn-comes.mp3', m: 0, w: 1.0 },
{ n: 'Ⅲ·白狼夜曲', f: 'the-wolven-storm-priscillas-song.mp3', m: 0, w: 1.0 },
{ n: 'Ⅳ·时光流转', f: 'time-flows-ever-onward.mp3', m: 0, w: 1.0 },
{ n: 'Ⅴ·深渊方舟', f: 'abyss-lostark.mp3', m: 1, w: 1.65 },
{ n: 'Ⅵ·古风吟游', f: 'gufeng-yinyou.mp3', m: 1, w: 1.65 },
{ n: 'Ⅶ·云海乐章', f: 'yunhai-yuezhang.mp3', m: 1, w: 1.65 }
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
var ti = 0, mi = 0, wantPlay = false, isPlaying = false, loadSeq = 0;
var _hasManualPick = false, _initPicked = false, _manualLockScene = '', _lastSceneKey = '';
var statusText = '▶ ' + T[0].n;
var listeners = [];
au.volume = 0.65;
function isAutoBgmOn() {
try { return topWin.localStorage.getItem('eld_auto_bgm') !== '0'; } catch (e) { return true; }
}
function syncLoopMode() { au.loop = !isAutoBgmOn(); }
syncLoopMode();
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
var bases = (T[ti] && T[ti].m === 1) ? M7 : M;
if (idxM >= bases.length) {
wantPlay = false;
var ec = (au.error && au.error.code) ? (' (错误' + au.error.code + ')') : '';
setStatus('❌ 播放失败' + ec);
return;
}
mi = idxM;
var seq = ++loadSeq;
syncLoopMode();
setStatus(mi === 0 ? '⏳ 读取本地...' : '⏳ 缓冲中(' + mi + ')...');
au.src = bases[mi] + T[ti].f;
au.load();
var p = au.play();
if (p && typeof p.catch === 'function') {
p.catch(function (e) {
if (seq !== loadSeq) return;
if (e && e.name === 'NotAllowedError') { wantPlay = false; setStatus('▶ 点此出声'); }
else if (wantPlay) tryNode(mi + 1);
});
}
}
au.onerror = function () { if (wantPlay) tryNode(mi + 1); };
au.onplaying = function () { isPlaying = true; setStatus('❚❚ ' + T[ti].n); };
var _eldBtBgmActive = false, _eldFadeTm = null;
function getSceneSpec(btActive) {
if (btActive) return { key: 'battle', pool: [0, 4], ext: [0, 4, 1] };
try {
  var st = getLatestStat(), loc = String((st && st.所在地) || ''), tm = String((st && st.时间) || '');
  if (/龙|极北|雪山|凛冬|冻原|冰脊|霜铁|赤沙|荒漠|地牢|矿窟|裂隙|深渊|废墟|炼狱|焦铜|猩红悬宫|灰烬|暗砂|黑曜星门|熔岩|玄武岩/.test(loc)) return { key: 'epic', pool: [1, 4], ext: [1, 4, 6, 0] };
  if (/永夜|魔境|魔宫|夜宴|绯月|血堡|苍月|黑市|酒馆|酒肆|酒廊|地渊|黑暗森林|墓|牢|维涅齐亚|运河|紫雾|梦渊|花谷|鹿谷|铃兰/.test(loc) || /深夜|午夜|子夜|晦冥|2[0-3]:|0[0-5]:/.test(tm)) return { key: 'night', pool: [2, 5], ext: [2, 5, 3, 6] };
  return { key: 'day', pool: [3, 6, 5, 2], ext: [3, 6, 5, 2, 1, 4] };
} catch (e) { return { key: 'day', pool: [3, 6, 5, 2], ext: [3, 6, 5, 2, 1, 4] }; }
}
function pickWeightedTrack(pool, excludeIdx, boostPool) {
var arr = Array.isArray(pool) && pool.length ? pool : [0, 1, 2, 3, 4, 5, 6];
var cand = arr.filter(function (idx) { return idx >= 0 && idx < T.length && idx !== excludeIdx; });
if (!cand.length) cand = arr.filter(function (idx) { return idx >= 0 && idx < T.length; });
if (!cand.length) return 0;
var total = 0, ws = [];
for (var i = 0; i < cand.length; i++) {
  var idx = cand[i], w = (T[idx] && T[idx].w) ? T[idx].w : 1.0;
  if (boostPool && boostPool.indexOf(idx) !== -1) w *= 1.35;
  ws.push(w); total += w;
}
var r = Math.random() * total;
for (var j = 0; j < cand.length; j++) {
  r -= ws[j];
  if (r <= 0) return cand[j];
}
return cand[cand.length - 1];
}
au.onended = function () {
syncLoopMode();
if (!isAutoBgmOn() || (!wantPlay && !isPlaying)) return;
_manualLockScene = '';
var spE = getSceneSpec(_eldBtBgmActive);
_lastSceneKey = spE.key;
ti = pickWeightedTrack(spE.ext, ti, spE.pool);
isPlaying = false; au.pause(); au.removeAttribute('src');
wantPlay = true; tryNode(0);
};
function togglePlay() {
syncLoopMode();
if (isPlaying) {
wantPlay = false; isPlaying = false; au.pause(); setStatus('▶ ' + T[ti].n);
} else {
wantPlay = true;
if (!au.src && !_hasManualPick && !_initPicked && isAutoBgmOn()) {
  _initPicked = true;
  var sp0 = getSceneSpec(_eldBtBgmActive);
  _lastSceneKey = sp0.key;
  ti = pickWeightedTrack(sp0.pool, -1);
}
if (au.src && au.readyState >= 2) au.play().catch(function () { tryNode(0); });
else tryNode(0);
}
}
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
var sp = getSceneSpec(btActive);
return pickWeightedTrack(sp.pool, ti);
}
function syncSceneBgm(btOverride) {
if (typeof btOverride === 'boolean') _eldBtBgmActive = btOverride;
syncLoopMode();
if (!isAutoBgmOn() || (!isPlaying && !wantPlay)) return;
var sp = getSceneSpec(_eldBtBgmActive);
if (sp.key !== _lastSceneKey) { _manualLockScene = ''; _lastSceneKey = sp.key; }
else if (sp.key === _manualLockScene) return;
if (sp.pool.indexOf(ti) === -1) switchTrackSmooth(pickWeightedTrack(sp.pool, ti));
}
function nextTrack() {
_hasManualPick = true;
var spN = getSceneSpec(_eldBtBgmActive);
_manualLockScene = spN.key; _lastSceneKey = spN.key;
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
ver: 90, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
getState: function () { return { text: statusText, isPlaying: isPlaying, ti: ti, auto: isAutoBgmOn(), loop: !!au.loop, trackCount: T.length }; },
getTracks: function () { return T.slice(); },
isAuto: isAutoBgmOn,
pickWeighted: pickWeightedTrack,
getSceneSpec: getSceneSpec,
subscribe: function (fn) { if (typeof fn === 'function') { listeners.push(fn); fn({ text: statusText, isPlaying: isPlaying, ti: ti }); } },
sync: updateVisibility, syncScene: syncSceneBgm
};
updateVisibility();
}
var scanStatus = (function(){
(function injectStatusCss() {
var SID = 'eld-sp-global-style';
var old = doc.getElementById(SID);
if (old && old.getAttribute('data-v') === '7770') return;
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7770');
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
  if(_mSpW){wCell.children[1].textContent=_mSpW[1].trim();_offTxt=_mSpW[2].trim();if(oCell)oCell.setAttribute('data-sp-off',_offTxt);}
}
if(_offTxt==='无'&&oCell&&oCell.getAttribute('data-sp-off')){_offTxt=oCell.getAttribute('data-sp-off');}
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
    var _oClean0=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();
    var _oIsRd=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(_oClean0),_oIsTw=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(_oClean0);
    var _oMul=_oIsRd?0.80:(_oIsTw?1.35:1.0);
    var _oBaseN=/【(?:圣遗|准圣遗)/.test(_oFin)?0:(/【狱/.test(_oFin)?6500:(/【(?:史诗|禁忌)/.test(_oFin)?4500:(/【魔导/.test(_oFin)?2200:(/【精铸/.test(_oFin)?1000:400))));
    var _oPool=_oBaseN?String(Math.round(_oBaseN*_oMul)):'∞';
    _oStat.textContent='挡伤池'+_oPool+' · '+_oDur+'%';
    _oVal.style.color='';_oVal.style.cursor='pointer';
    _oVal.onclick=function(ev){ev.stopPropagation();var _oClean=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();var _oTm=_oFin.match(/^【([^】]+)】/),_oTier=_oTm?_oTm[1].replace(/·传家$/,''):'凡铁';var _oRd=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(_oClean),_oTw=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(_oClean),_oShMul=_oRd?0.80:(_oTw?1.35:1.0);var _oShp=_oRd?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(_oTw?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');var _oBaseM=/圣遗|准圣遗/.test(_oTier)?0:(_oTier==='狱'?6500:(_oTier==='史诗'||_oTier==='禁忌'?4500:(_oTier==='魔导'?2200:(_oTier==='精铸'?1000:400))));var _oBp=_oBaseM?(Math.round(_oBaseM*_oShMul).toLocaleString()+' 点（基准'+_oBaseM.toLocaleString()+'×'+_oShMul+'）'):'∞（永不破损）';var _oSk=/圣遗|准圣遗/.test(_oTier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(_oTier==='狱'?'【盾技】熔炉焦盾震(24MP)':(_oTier==='史诗'||_oTier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(_oTier==='魔导'?'【盾技】星辉护盾墙(16MP)':(_oTier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));var _oRows=['<div class="dm-row"><span class="dm-tag">副手盾牌</span><span class="dm-tag">品阶：'+esc(_oTier)+'</span><span class="dm-tag">当前耐久：'+_oDur+'%</span></div>','<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.16.1 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_oShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_oBp+'</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_oSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>'];if(typeof openDetailModal==='function')openDetailModal(_oFin,_oRows.join(''));};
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
var OFFICE_KW = /侍从骑|叙任骑士|十夫长|仪仗骑官|百夫长|军务参谋|副骑长|副帅|禁卫统领|大骑士长|书吏|主事|司员|司正|司长|御史|典仪|院正|审计|检控|度支|枢密|刑官|缉捕|典狱/;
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
[/铁皮硬化药剂/,'🛡️ 战术魔药','战中饮用立即凝结 25% 最大生命值厚实岩肤护盾（战斗V3.16.1实算）。'],
[/圣光解咒露/,'✨ 净化魔药','战中饮用回复 40 HP 并一键清除毒/血/燃/寒/晕/迟缓/抑愈（战斗V3.16.1实算）。'],
[/龙息抗性合剂/,'🐉 抗性魔药','整场战斗对龙息及巨龙吐息伤害减免 25%（战斗V3.16.1实算）。'],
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.16.1实时实算'))+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.16.1实算）</strong>'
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.16.1 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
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
dk_form:['🐉 龙血局部显化（战斗 V3.16.1 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.16.1 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.16.1 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
};
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V7.7.7 / 战斗 V3.16.1）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V7.7.7 / 战斗 V3.16.1）',[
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
}else if(cat==='off'||/圆盾|圆木盾|木圆盾|鸢盾|塔盾|壁垒盾|圣盾|焦盾|护盾牌/.test(cleanNm)){
  var _shRd=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(cleanNm),_shTw=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(cleanNm),_shMul=_shRd?0.80:(_shTw?1.35:1.0);
  var _shShp=_shRd?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(_shTw?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');
  var _shBaseN=/圣遗|准圣遗/.test(tier)?0:(tier==='狱'?6500:(tier==='史诗'||tier==='禁忌'?4500:(tier==='魔导'?2200:(tier==='精铸'?1000:400))));
  var _shBp=_shBaseN?(Math.round(_shBaseN*_shMul).toLocaleString()+' 点（基准'+_shBaseN.toLocaleString()+'×'+_shMul+'）'):'∞（永不破损）';
  var _shSk=/圣遗|准圣遗/.test(tier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(tier==='狱'?'【盾技】熔炉焦盾震(24MP)':(tier==='史诗'||tier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(tier==='魔导'?'【盾技】星辉护盾墙(16MP)':(tier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));
  rows.push('<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.16.1 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_shShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_shBp+'</b>｜当前耐久：<b>'+durInf.dur+'%</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_shSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>');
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
    '龙翼回旋御壁':'✦ 龙翼反壁：护盾附带近战龙翼反冲（反伤升级至 30%）',
    '圣焰龙翼御壁':'✦ 圣翼净壁：护盾附带圣焰反冲并净化 1 项负面异常',
    '弑龙星陨贯心枪':'✦ 陨心贯龙：穿甲+15%、暴击+12%，对首领与巨龙再 +10%',
    '白荆棘圣陨灭龙枪':'✦ 白荆圣陨：穿甲+15%、暴击+12%，圣陨碎甲延长至 3 回合',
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
var pureNm=s.replace(/^[\s*•·-]*【[^】]+】/,'').replace(/[（(\[【][^）)\]】]*(?:MP|魔力|蓝|熟练|使用\d+次|初学|娴熟|精通|化境|极意)[^）)\]】]*[）)\]】]/gi,'').replace(/\s*\d+\s*(?:MP|魔力|蓝)\s*/gi,'').trim()||s;
var isAoe=(!/单|弑龙星陨贯心枪|白荆棘圣陨灭龙枪/.test(s))&&((tp==='龙息')||/群|全体|范围/.test(mm?mm[0]:'')||/横扫|风暴|箭雨|爆裂|陨|天坠|天罚|终焉|龙息|震荡息|震荡|大圣愈|结界|漩涡|雷链|咏叹|毒雾|齐射|火雨|碎裂爆|穹顶盾|铁壁阵/.test(s));
var mult=(pureNm==='白荆棘圣陨灭龙枪'?'×4.80':(pureNm==='弑龙星陨贯心枪'?'×4.60':(mp>=65?'×4.40':mp>=36?'×3.10':mp>=16?'×2.25':mp>=8?'×1.65':'×1.25')));
var isHeal=/治愈|圣愈|急救|泉涌|微光|甘露|复苏|净化|净毒|清毒|回春|滋养/.test(s),isShield=/护盾|护壁|御壁|覆甲壁|镜花盾|灵盾|壁垒|守护|庇护|偏折|结界|力场|圆阵|铁壁阵|奥术盾|穹顶盾|圣域阵/.test(s)&&!/反击剑/.test(s);
var isPierce=/魔法|大魔法|咒术/.test(tp)||/破甲|裂甲|碎骨|碎甲|穿透|贯穿|狙击|破阵|贯天|贯心枪|灭龙枪|圣裁|神罚|终焉|坠龙闪|银弹|贯阵|裂穹/.test(s);
var kindStr=isHeal?'💚 治疗/净化':isShield?'🛡️ 护盾/防御':/魔力感知|闪避|潜行|隐匿|蓄势|凝神|夜视侦察|陷阱布置/.test(s)?'✨ 辅助/身法':(isAoe?'💥 范围群攻（主目标85% / 其余60%）':'⚔️ 单体打击（100%）');
var exNotes=[];
if(isPierce)exNotes.push('<div style="color:#ffd57a;">✦ 穿甲特性：无视目标 50% 防具减伤（对【圣遗】穿 25%）。</div>');
if(/弑龙星陨贯心枪|白荆棘圣陨灭龙枪/.test(pureNm))exNotes.push('<div style="color:#ffe082;">🐉 对单破甲终极奥义：强制 50% 穿甲、碎除敌方常规护盾并打断蓄力；骑龙状态下额外触发 <b>+15% 龙魂贯心增伤</b>'+(pureNm==='白荆棘圣陨灭龙枪'?'，命中附带【圣陨碎甲】2回合':'')+'。</div>');
if(tp==='圣技'||/圣光|圣裁|神罚|净世|破魔|白荆棘圣陨灭龙枪/.test(s))exNotes.push('<div style="color:#ffe699;">✦ 圣血破魔：对魔族与不死/深渊系最终伤害 ×1.35。</div>');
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
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.16.1 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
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
var _ELD_NPC_FAC={"赫卡蒂娅":"i","贝洛娜":"i","维尔加":"i","赛芙琳":"i","绯黛":"i","冥织":"i","烬灯":"i","莫莉亚":"i","灰笠":"i","刻尔维娅":"i","鸦瞳":"i","芙萝伦丝":"s","玛蒂尔达":"s","斯卡蕾特":"s","佩拉":"s","科琳娜":"s","奈丽雅":"s","阿米拉":"n","塔玛拉":"n","迦娜":"n","娜迪亚":"n","雅斯敏":"n","妮菲塔丽":"n","切莱丝特":"v","比安卡":"v","索蕾娅":"v","佩特拉":"v","缪琳":"v","洛蕾塔":"v","瓦妮莎":"v","珂赛特":"v","娜塔莎":"v","洛伦佐":"v","尼希尔":"m","蜜铃":"n","铃薇":"n","雪糯":"n","米霜":"n","青芽":"e","铃露":"e","空条馄饨":"d","莎拉":"m","娜娜":"d","小红":"d","艾拉丝":"d","艾莉希亚":"h","薇薇安":"h","蕾娜":"n","塞拉菲娜":"n","阿斯塔莉亚":"d","米娅":"d","卡琳娜":"d","莫甘娜":"m","贝阿朵莉丝":"m","莉莉姆":"m","赛西莉亚":"h","莫里斯":"h","莉莉安":"h","玛莎":"h","加雷斯":"h","菲奥娜":"h","露露":"h","卡蜜拉":"m","芙蕾雅":"m","丝缇娜":"m","巴尔萨泽":"m","希尔薇娅":"e","艾琳娜":"e","芙洛拉":"e","塞拉斯":"e","维多利亚":"d","巴克":"d","托比":"d","索林":"n","灰鼠":"n","克劳德":"n","露娜":"n","莉亚娜":"n","蕾欧娜":"n","巴顿":"n","奥菲莉亚":"h","伊莎贝拉":"h","莱拉":"h","可可":"n","芙兰卡":"n","艾薇琳":"h","奥萝拉":"e","诺薇娅":"n","夏洛特":"s","克洛伊":"h","塞壬娜":"s","帕芙":"s","萨菲拉":"m","希尔菲":"n","露蜜儿":"m","布蕾尔":"n","克蕾雅":"h","洛琳":"h","赛琳":"h","索菲亚":"h","诺拉":"h","绯莉娅":"d","莉薇娅":"d","雷娜塔":"d","塞薇拉":"m","瓦伦蒂娜":"m","梅菲丝":"m","芬里尔娅":"m","艾尔菲娜":"e","洛蕾莱":"s","掌柜白露":"n","绯夜":"n","希娅":"s","莉兹":"m","艾丝特尔":"d","爱茵莱斯特":"d","卡珊德拉":"h","格温多琳":"h","艾莉诺":"h","洛兰":"h","科莱特":"h","奥古斯都":"h","罗莎琳德":"n","温蒂":"n","蕾雯":"n","扎哈拉":"n","阿斯特丽德":"s","玛格达":"n","赫莲娜":"h","希尔达":"h","贝琳达":"h","玛琳娜":"s","阿黛尔":"h","瓦尔基娅":"m","西格莉德":"m","涅菲莉娅":"m","阿莱莎":"m","索兰雅":"d","瓦莱丽亚":"d","布伦希尔德":"d","赛蕾娜":"n","黛安娜":"h","塞西尔":"s","萝丝":"s","维拉":"n","瓦伦":"h","蕾蒂西亚":"m","芙蕾丝":"d","奥德里奇":"h","朱迪思":"h","克劳迪娅":"h","维奥莱特":"h","米拉贝尔":"h","米拉蕾娅":"s","维斯珀·暗潮":"m","巴博萨":"s","卡特琳娜":"s","潜渊老杰克":"s","卢克蕾齐娅":"m","老木匠汉克":"n","妮可拉":"m","希露":"h","菲尔":"e","露西娅":"h","奥蕾莉丝":"d","伊芙琳":"m","希尔芙":"e","塞莱斯蒂娅":"s","阿斯特拉":"n","米蕾娅":"h","贝拉":"h","修女艾玛":"h","梅琳":"n","琴音":"n","莉莉丝":"m","瑟琳娜":"m","维克托":"m","薇尔":"m","克拉拉":"h","老约翰":"s","霜翼":"d","莫瑞丝":"n","夜璃":"n","蕾拉妮":"n","蒂芙尼":"m","黛西":"m","布伦达":"n","雪绒":"n","风铃":"n","米露":"c","翠蔓":"n","赤璃":"m","希波吕忒":"n","米莉亚":"n","阿塔兰忒":"n","伊丽丝":"n","维蕾娜":"d","露米娜":"d","缇娅":"d","莓糖":"d","巴尔克":"d","绯晶":"d","珀光":"d","赤岩":"d","翠鳞":"m","汐雅":"m","糯糯":"m","玛格丽特":"h","克莱尔":"h","安洁":"h","佩妮":"h","叽咕":"n","洛蒂":"n","菲莉丝":"h","珊妮":"s","芷兰":"n","枫影":"n","露芽":"n","银枝":"n","粟米":"h","烈影":"h","白果":"h","小铛":"m","幽璃":"m","织月":"m","莹泡":"m","绯蕊":"n","晴羽":"n","沙琳":"n","星璃":"c","幽纱":"m","炽绒":"n","凛晶":"n","碎岩":"m","瑶瑶":"n","塞勒涅":"c","星岚":"c","璃月":"c","星遥":"c","绵朵":"c","绒雪":"c","诺克蒂娅":"d","菲雪":"d","伊瑟琳":"d","灵罗娃娃":"h","格温":"h","米莉":"h","雪莉":"d","烬翼":"d","卡洛琳":"s","玛拉基":"m","德拉科":"m","莫德":"m","艾玛":"h","白露":"n","汉克":"n","老杰克":"s","维斯珀":"m","泡芙":"s","小泡芙":"s","格雷":"n","艾斯特尔":"d","塞西莉亚":"h","赛勒涅":"c","赛壬娜":"s","赛拉菲娜":"n","赛拉斯":"e","赛西尔":"s","赛薇拉":"m","塞琳":"h","塞蕾娜":"n","希尔薇":"e","艾尔菲":"e","银枝婆婆":"n","阿瑶":"n","贝阿特丽丝":"m","维蕾娜·圣罗兰":"d","艾莉希亚·圣瓦伦丁":"h","奥蕾莉丝·蒂娜":"d","贝拉·冯·海因茨":"h","洛兰伯爵":"h","玛莎大婶":"h","大副老约翰":"s","珊瑚姬":"s","诺艾尔":"h","露丝卡":"d","薇奥拉":"e","汐琳":"s","瑟兰":"m","瑟莉丝":"d","法芙娜":"d","莫妮卡":"n","温妮":"h","格蕾塔":"s","艾米雅":"h","丝黛拉":"m","布兰琪":"h","奥莉薇亚":"e","伊索尔德":"h","凯瑟琳":"h","尤菲":"m","希尔瓦娜":"e","卡西娅":"m","海伦娜":"s","星汐":"c","阿丽亚":"c","维罗妮卡":"m","米洛拉":"s","艾尔莎":"n","伊莲娜":"n","绯雪圣礼使":"h","圣诞老人":"h","女圣诞老人":"h","莉薇":"e","塞拉菲尔":"c","奥蕾拉":"c","玛尔戈斯":"m","伊芙蕾":"m","克洛维斯":"m","维斯塔":"m","墨尔维斯":"m","卡拉":"m","阿撒托莉":"m","玛尔菲":"m","梅根":"h","花婆梅根":"h","麦饼摊阿婆":"h","鲍勃":"n","车夫鲍勃":"n","老车夫":"n","艾达":"h","卖花婆":"h","鹿裔卖花婆":"h","皮特":"h","鞋匠皮特":"h","老修鞋匠":"h","达伦":"h","码头工达伦":"h","里昂":"n","吟游诗人里昂":"n","阿杏":"s","渔娘阿杏":"s","老吉姆":"s","吉姆":"s","奥莉":"e","露西尔":"h","克里斯汀":"m","赫斯缇亚":"d","克莉丝塔":"d","雷欧妮":"d","阿芙罗拉":"d","伊格妮丝":"d","西尔维娜":"d","索拉娅":"d","莉丝贝特":"m","芭芭拉":"n","德丽莎":"h","达芙妮":"n","尤金妮娅":"h","帕梅拉":"n","罗薇娜":"e","卡门":"s","法蒂玛":"m","娜奥米":"s","莎乐美":"m","米涅瓦":"v","奥黛丽":"m","罗克珊娜":"m","蕾吉娜":"d","耶洗别":"i","苏茜":"m","Susie":"m","三红娘":"c","三红":"c","艾克西亚":"c","Exia":"c","飒牙":"m","荒原笑刃":"m","赭砂":"n","盐晶向导":"n","绛丝":"m","暗网巧织":"m","金爪":"m","金瞳鉴矿":"m","奥格娜":"m","巨釜烤娘":"m","乌尔莎":"n","暖绒祭祝":"n","沫儿":"m","蜜露凝晶":"m","岚苔":"e","雾叶调香":"e","奈莎":"m","骨殿守灯":"m","芬妮":"m","银鬃盾哨":"m","虹翎":"v","虹彩星羽":"v","赫拉":"i","熔炉犬匠":"i"};topWin.__eldNpcFac=_ELD_NPC_FAC;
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
var _ELD_P7_COMMIT='6ace9bdfb00088d9a871beca5900426ae8461ecd';
var _ELD_PORTRAIT7_SET={"苏茜":2,"三红娘":1};
var _ELD_PORTRAIT7_BASES=_ELD_P7_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@'+_ELD_P7_COMMIT+'/portraits/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@'+_ELD_P7_COMMIT+'/portraits/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@'+_ELD_P7_COMMIT+'/portraits/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-7/'+_ELD_P7_COMMIT+'/portraits/']:[];
var _ELD_P8_COMMIT='09a7766128f68f2ad589f5b947ea2c2576da8b97';
var _ELD_PORTRAIT8_RM={"三红娘":4,"苏茜":2,"飒牙":2,"赭砂":2,"绛丝":2,"金爪":2,"奥格娜":2,"乌尔莎":2,"沫儿":2,"岚苔":2,"奈莎":2,"芬妮":2,"虹翎":2,"赫拉":2};
var _ELD_PORTRAIT8_ZIJI={"苏茜":2,"飒牙":2,"赭砂":2,"绛丝":2,"金爪":2,"奥格娜":2,"乌尔莎":2,"沫儿":2,"岚苔":2,"奈莎":2,"芬妮":2,"虹翎":2,"赫拉":2};
var _ELD_PORTRAIT8_RM_BASES=_ELD_P8_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-8@'+_ELD_P8_COMMIT+'/portraits_rm/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-8@'+_ELD_P8_COMMIT+'/portraits_rm/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-8@'+_ELD_P8_COMMIT+'/portraits_rm/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-8/'+_ELD_P8_COMMIT+'/portraits_rm/']:[];
var _ELD_PORTRAIT8_ZIJI_BASES=_ELD_P8_COMMIT?_ELD_PORTRAIT8_RM_BASES.map(function(u){return u.replace('/portraits_rm/','/portraits_ziji/');}):[];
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
if(o.strategy&&typeof o.strategy==='object'){o.strategy=Object.assign({},o.strategy,{type:'constant',keys:[]});o.recursion=Object.assign({prevent_incoming:false,delay_until:null},o.recursion||{},{prevent_outgoing:true});}
else{o.constant=true;o.type='constant';if('keys' in o)o.keys=[];if('key' in o)o.key=[];o.prevent_recursion=true;o.preventRecursion=true;if(o.recursion&&typeof o.recursion==='object'){o.recursion=Object.assign({},o.recursion,{prevent_outgoing:true});}}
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
var _hasOffice=/侍从骑|叙任骑士|十夫长|百夫长|军务参谋|军团副帅|大骑士长|见习书吏|检控|度支|典仪|审计|枢密大臣|刑官|缉捕|典狱/.test(_tTxt0);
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
var _ELD_PORTRAIT_ALIAS={"Florence":"芙萝伦丝","碧波领航员":"芙萝伦丝","Matilda":"玛蒂尔达","绯焰炮娘":"玛蒂尔达","Scarlett":"斯卡蕾特","黑帆魅影":"斯卡蕾特","Pella":"佩拉","珊瑚拾宝娘":"佩拉","Corinna":"科琳娜","蒸汽兔匠":"科琳娜","Nereia":"奈丽雅","浪涛吟唱者":"奈丽雅","Amira":"阿米拉","星井观星巫女":"阿米拉","Tamara":"塔玛拉","烈阳锻炉之狮":"塔玛拉","Janna":"迦娜","琥珀盐泉老板娘":"迦娜","Nadia":"娜迪亚","残帆毒蝎姬":"娜迪亚","Yasmin":"雅斯敏","丝路驼铃领队":"雅斯敏","Nefertari":"妮菲塔丽","沉沙守陵圣女":"妮菲塔丽","Lucille":"露西尔","圣银守誓者":"露西尔","Christine":"克里斯汀","绯烬女爵":"克里斯汀","流浪剑士巫妖":"尼希尔","晨露守铃娘":"蜜铃","巡原采盐娘":"铃薇","寒冰抱坛兔":"雪糯","冰窖守酒师":"米霜","橡果怪力妖精":"青芽","铃兰哭包药灵":"铃露","Nihil":"尼希尔","余生剑士":"尼希尔","Miling":"蜜铃","Lingwei":"铃薇","Xuenuo":"雪糯","Mishuang":"米霜","Qingya":"青芽","Linglu":"铃露","馄饨":"空条馄饨","Sarah":"莎拉","赤狼女王":"莎拉","Nana":"娜娜","小红":"娜娜","灵罗娃娃":"格温","艾玛":"修女艾玛","白露":"掌柜白露","汉克":"老木匠汉克","老杰克":"潜渊老杰克","维斯珀":"维斯珀·暗潮","泡芙":"帕芙","小泡芙":"帕芙","格雷":"灰鼠","艾斯特尔":"艾丝特尔","塞西莉亚":"赛西莉亚","赛勒涅":"塞勒涅","赛壬娜":"塞壬娜","赛拉菲娜":"塞拉菲娜","赛拉斯":"塞拉斯","赛西尔":"塞西尔","赛薇拉":"塞薇拉","塞琳":"赛琳","塞蕾娜":"赛蕾娜","希尔薇":"希尔薇娅","艾尔菲":"艾尔菲娜","银枝婆婆":"银枝","阿瑶":"瑶瑶","贝阿特丽丝":"贝阿朵莉丝","维蕾娜·圣罗兰":"维蕾娜","艾莉希亚·圣瓦伦丁":"艾莉希亚","奥蕾莉丝·蒂娜":"奥蕾莉丝","贝拉·冯·海因茨":"贝拉","洛兰伯爵":"洛兰","玛莎大婶":"玛莎","大副老约翰":"老约翰","珊瑚姬":"米拉蕾娅","绯雪圣礼使":"诺艾尔","圣诞老人":"诺艾尔","女圣诞老人":"诺艾尔","莉薇":"奥莉薇亚","奥莉":"奥莉薇亚","花婆梅根":"梅根","麦饼摊阿婆":"梅根","车夫鲍勃":"鲍勃","老车夫":"鲍勃","卖花婆":"艾达","鹿裔卖花婆":"艾达","鞋匠皮特":"皮特","老修鞋匠":"皮特","码头工达伦":"达伦","吟游诗人里昂":"里昂","渔娘阿杏":"阿杏","吉姆":"老吉姆","绯冠魅皇":"莉丝贝特","法莉谢尔":"莉丝贝特","赤狱女王":"赫卡蒂娅","赤曜焚冠":"赫卡蒂娅","黑曜大锻主":"维尔加","暗砂摆渡主":"冥织","星门大狱长":"刻尔维娅","审讯女官":"赛芙琳","绯伞女大公":"莫莉亚","赤冠圣焰":"赫斯缇亚","白雪圣咏":"克莉丝塔","黑曜圣雷":"雷欧妮","晨辉双圣":"阿芙罗拉","熔雷女爵":"伊格妮丝","极夜星冰":"西尔维娜","圣渊暗冕":"索拉娅","断骨债母":"芭芭拉","伪善白莲":"德丽莎","血账修女":"德丽莎","欺雪绿茶":"达芙妮","剥皮金丝雀":"尤金妮娅","坠崖笑鸦":"帕梅拉","枯叶疯精":"罗薇娜","赤海剥帆":"卡门","沙海榨水":"法蒂玛","溺歌暗礁":"娜奥米","黑蛛毒寡妇":"莎乐美","碎瓷毒娘":"米涅瓦","血浴屠爵":"奥黛丽","篡魂冰后":"罗克珊娜","暴虐赤鳞":"蕾吉娜","赤链焚魂":"耶洗别","Susie":"苏茜","三红":"三红娘","艾克西亚":"三红娘","Exia":"三红娘","能天使艾克西亚":"三红娘","荒原笑刃":"飒牙","盐晶向导":"赭砂","暗网巧织":"绛丝","金瞳鉴矿":"金爪","巨釜烤娘":"奥格娜","暖绒祭祝":"乌尔莎","蜜露凝晶":"沫儿","雾叶调香":"岚苔","骨殿守灯":"奈莎","银鬃盾哨":"芬妮","虹彩星羽":"虹翎","熔炉犬匠":"赫拉"};
var _ELD_PORTRAIT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["丝缇娜","伊丽丝","伊瑟琳","伊芙琳","伊莎贝拉","佩妮","修女艾玛","克劳德","克劳迪娅","克拉拉","克洛伊","克莱尔","克蕾雅","凛晶","加雷斯","卡洛琳","卡特琳娜","卡珊德拉","卡琳娜","卡蜜拉","卢克蕾齐娅","可可","叽咕","塞勒涅","塞壬娜","塞拉斯","塞拉菲娜","塞莱斯蒂娅","塞薇拉","塞西尔","夏洛特","夜璃","奥古斯都","奥德里奇","奥菲莉亚","奥萝拉","奥蕾莉丝","妮可拉","安洁","小铛","巴克","巴博萨","巴尔克","巴尔萨泽","巴顿","布伦希尔德","布伦达","布蕾尔","希娅","希尔芙","希尔菲","希尔薇娅","希尔达","希波吕忒","希露","帕芙","幽璃","幽纱","德拉科","扎哈拉","托比","掌柜白露","星岚","星璃","星遥","晴羽","朱迪思","枫影","格温","格温多琳","梅琳","梅菲丝","汐雅","沙琳","洛兰","洛琳","洛蒂","洛蕾莱","涅菲莉娅","温蒂","潜渊老杰克","灰鼠","炽绒","烈影","烬翼","爱茵莱斯特","玛拉基","玛格丽特","玛格达","玛琳娜","玛莎","珀光","珊妮","琴音","瑟琳娜","瑶瑶","璃月","瓦伦","瓦伦蒂娜","瓦尔基娅","瓦莱丽亚","白果","碎岩","科莱特","米娅","米拉蕾娅","米拉贝尔","米莉","米莉亚","米蕾娅","米露","粟米","糯糯","索兰雅","索林","索菲亚","织月","绒雪","绯夜","绯晶","绯莉娅","绯蕊","维克托","维多利亚","维奥莱特","维拉","维斯珀·暗潮","维蕾娜","绵朵","缇娅","罗莎琳德","翠蔓","翠鳞","老木匠汉克","老约翰","艾丝特尔","艾尔菲娜","艾拉丝","艾琳娜","艾莉希亚","艾莉诺","艾薇琳","芙兰卡","芙洛拉","芙蕾丝","芙蕾雅","芬里尔娅","芷兰","莉亚娜","莉兹","莉莉丝","莉莉姆","莉莉安","莉薇娅","莓糖","莫德","莫瑞丝","莫甘娜","莫里斯","莱拉","莹泡","菲奥娜","菲尔","菲莉丝","菲雪","萝丝","萨菲拉","蒂芙尼","蕾娜","蕾拉妮","蕾欧娜","蕾蒂西亚","蕾雯","薇尔","薇薇安","西格莉德","诺克蒂娅","诺拉","诺薇娅","贝拉","贝琳达","贝阿朵莉丝","赛琳","赛蕾娜","赛西莉亚","赤岩","赤璃","赫莲娜","银枝","阿塔兰忒","阿斯塔莉亚","阿斯特丽德","阿斯特拉","阿莱莎","阿黛尔","雪绒","雪莉","雷娜塔","霜翼","露娜","露米娜","露芽","露蜜儿","露西娅","露露","风铃","黛安娜","黛西","诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆","露西尔","克里斯汀","空条馄饨","莎拉","娜娜","尼希尔","蜜铃","铃薇","雪糯","米霜","青芽","铃露","芙萝伦丝","玛蒂尔达","斯卡蕾特","佩拉","科琳娜","奈丽雅","阿米拉","塔玛拉","迦娜","娜迪亚","雅斯敏","妮菲塔丽","切莱丝特","比安卡","索蕾娅","佩特拉","缪琳","洛蕾塔","瓦妮莎","珂赛特","娜塔莎","洛伦佐"]);
var _ELD_PORTRAIT2_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆"]);
function _eldIsPortraitCdnOn(){
try{var v=topWin.localStorage.getItem('eld_vn_cdn');if(v==='1')return true;if(v==='0')return false;}catch(e){}
return !!_ELD_PORTRAIT_CDN_ENABLED;
}
if(_ELD_P5_COMMIT){Object.keys(_ELD_PORTRAIT5_SET).forEach(function(k){_ELD_PORTRAIT_SET[k]=1;});}
if(_ELD_P7_COMMIT){Object.keys(_ELD_PORTRAIT7_SET).forEach(function(k){_ELD_PORTRAIT_SET[k]=1;});}
if(_ELD_P8_COMMIT){Object.keys(_ELD_PORTRAIT8_RM).forEach(function(k){_ELD_PORTRAIT_SET[k]=1;});Object.keys(_ELD_PORTRAIT8_ZIJI).forEach(function(k){_ELD_PORTRAIT_SET[k]=1;});}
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
}else if(_eldIsPortraitCdnOn()&&_ELD_P8_COMMIT&&(_ELD_PORTRAIT8_RM[canon]||_ELD_PORTRAIT8_ZIJI[canon])){
var p8r=_ELD_PORTRAIT8_RM[canon]||0,p8z=_ELD_PORTRAIT8_ZIJI[canon]||0;
for(var r8=1;r8<=p8r;r8++){
var rLbl=(canon==='三红娘'&&r8<=2)?('RM精修#'+r8):('RM精绘#'+r8);
vs.push({id:'rm8:'+canon+'_'+r8+'.webp',style:'rm',label:rLbl,urls:_eldMakeCdnUrls(_ELD_PORTRAIT8_RM_BASES,canon+'_'+r8+'.webp')});
}
for(var z8=1;z8<=p8z;z8++){
vs.push({id:'ziji8:'+canon+'_'+z8+'.webp',style:'nai5b',label:'自己·新绘#'+z8,urls:_eldMakeCdnUrls(_ELD_PORTRAIT8_ZIJI_BASES,canon+'_'+z8+'.webp')});
}
if(_ELD_P7_COMMIT&&_ELD_PORTRAIT7_SET[canon]){
var p7c=_ELD_PORTRAIT7_SET[canon]||1;
if(canon==='三红娘'){
vs.push({id:'p7:'+canon+'.webp',style:'nai5b',label:'原设专属',urls:_eldMakeCdnUrls(_ELD_PORTRAIT7_BASES,canon+'.webp')});
}else{
vs.push({id:'p7:'+canon+'.webp',style:'nai5',label:'典藏#1',urls:_eldMakeCdnUrls(_ELD_PORTRAIT7_BASES,canon+'.webp')});
for(var p7j=2;p7j<=p7c;p7j++){
vs.push({id:'p7:'+canon+'_'+p7j+'.webp',style:'nai45',label:'典藏#'+p7j,urls:_eldMakeCdnUrls(_ELD_PORTRAIT7_BASES,canon+'_'+p7j+'.webp')});
}
}
}
}else if(_eldIsPortraitCdnOn()&&_ELD_P7_COMMIT&&_ELD_PORTRAIT7_SET[canon]){
var p7Cnt=_ELD_PORTRAIT7_SET[canon]||1;
vs.push({id:'rm:'+canon+'.webp',style:'rm',label:(p7Cnt>1?'主绘':'专属立绘'),urls:_eldMakeCdnUrls(_ELD_PORTRAIT7_BASES,canon+'.webp')});
for(var p7i=2;p7i<=p7Cnt;p7i++){
vs.push({id:'nai5b:'+canon+'_'+p7i+'.webp',style:'nai5b',label:'立绘#'+p7i,urls:_eldMakeCdnUrls(_ELD_PORTRAIT7_BASES,canon+'_'+p7i+'.webp')});
}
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
Object.keys(_ELD_PORTRAIT7_SET||{}).forEach(function(k){km[k]=1;});
Object.keys(_ELD_PORTRAIT8_RM||{}).forEach(function(k){km[k]=1;});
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
topWin.__eldPortrait7Set=_ELD_PORTRAIT7_SET;
topWin.__eldP5Active=!!_ELD_P5_COMMIT;
topWin.__eldP7Active=!!_ELD_P7_COMMIT;
topWin.__eldPortrait8Rm=_ELD_PORTRAIT8_RM;
topWin.__eldPortrait8Ziji=_ELD_PORTRAIT8_ZIJI;
topWin.__eldP8Active=!!_ELD_P8_COMMIT;
topWin.__eldRmActive=!!_ELD_RM_COMMIT;
topWin.__eldRmSet=_ELD_RM_SET;
topWin.__eldPortraitAlias=_ELD_PORTRAIT_ALIAS;
try{if(!topWin.__eldNai5Mf||!topWin.__eldNai5bMf)setTimeout(function(){_eldFetchNai5Manifest(false);},300);}catch(e){}
topWin.__eldFacTheme=_ELD_FAC_THEME;
var _ELD_LOC_BASES=_ELD_PORTRAIT_BASES.map(function(u){return u.replace('/portraits/','/locations/');});
var _ELD_LOC_MATCH=[["bld_phantom_study","bld_phantom_study","紫雾幻谷·魅影庄园主殿与书房","魅影庄园主殿|魅影庄园书房|梅菲丝书房|梅菲丝政务厅|魅影庄园","m"],["bld_nightbloom_spa","bld_nightbloom_spa","紫雾幻谷·夜昙幻梦汤屋与调香阁","夜昙幻梦汤屋|夜昙汤屋|绯雾花汤|调香阁","m"],["bld_spider_palace","bld_spider_palace","黑暗森林·蛛网织命宫","蛛网织命宫|阿剌克涅.*宫殿|银丝宫殿","m"],["bld_wolf_camp","bld_wolf_camp","暮色峡谷·魔狼战营与赤狼主帐","魔狼战营|赤狼主帐|魔狼营盘","m"],["bld_snake_spring","bld_snake_spring","盘蛇温泉谷·盘蛇暖泉浅池","盘蛇暖泉|硫磺翡翠暖泉|翡翠暖泉|暖泉浅池","m"],["bld_bone_steles","bld_bone_steles","永眠骸骨荒原·裂骨古碑林","裂骨古碑林|古碑林|白骨祭碑","m"],["bld_drow_council","bld_drow_council","幽暗地渊·黑曜蕈城主母议会殿","主母议会殿|黑曜蕈城.*议会|暗月织坊","m"],["bld_wind_ring_city","bld_wind_ring_city","苍风圣原·万蹄风环都","万蹄风环都|风环都","n"],["bld_wind_saddle","bld_wind_saddle","苍风圣原·风息圣泉与鞍铠圣坊","风息圣泉|鞍铠圣坊|誓约织锦鞍坊","n"],["bld_deer_bath","bld_deer_bath","雾隐鹿谷·灵泉暖浴池与百草雾屋","灵泉暖浴池|百草雾屋|苔藓茸角工坊","e"],["bld_warcry_arena","bld_warcry_arena","战歌原野·战歌角斗场","战歌角斗场|霜蹄.*角斗场","n"],["bld_frost_winery","bld_frost_winery","霜花暖穹·白龙花房酒坊","白龙花房酒坊|白龙酿酒花房|雪莓酿酒坊","d"],["bld_coral_tower","bld_coral_tower","海底人鱼宫殿·千丈光珊瑚塔","千丈光珊瑚塔|潮音圣殿|光珊瑚塔","s"],["bld_inf_forge","bld_inf_forge","灰烬熔炉大城·千炉铁坊地核锻炉","千炉铁坊|地核锻炉|百米火山巨炉","i"],["bld_inf_spore_market","bld_inf_spore_market","绯伞菌都·红伞集树冠菌市","红伞集|树冠菌市|暗红夜光.*菌市","i"],["bld_inf_gate_hall","bld_inf_gate_hall","焦铁要塞·黑曜星门海关大殿","黑曜星门海关大殿|星门海关大殿|禁离哨关","i"],["bld_lily_orphanage","bld_lily_orphanage","圣都下城·白百合慈幼所","白百合慈幼所|白百合慈幼|流民收容所","h"],["bld_four_bureaus","bld_four_bureaus","圣都中城·四大官署","四大官署|检控司|度支司|典仪院|审计署","h"],["inf_crimson_palace", "inf_crimson_palace", "赤曜黑曜王庭·猩红悬宫", "猩红悬宫|赤曜黑曜王庭|赤曜王庭|血契枢密殿", "i"],["bld_inf_arena", "bld_inf_arena", "赤血斗技剧场", "赤血斗技剧场|赤血斗技场", "i"],["inf_ash_citadel", "inf_ash_citadel", "灰烬熔炉大城·焦铜皇都", "灰烬熔炉大城|焦铜皇都|余烬长街", "i"],["bld_inf_bathhouse", "bld_inf_bathhouse", "炭渊赤泉馆·焦骨炙酒坊", "炭渊赤泉馆|炭渊赤泉|焦骨炙酒坊", "i"],["est_inf_manor", "est_inf_manor", "灰烬黑曜公馆", "灰烬黑曜公馆|黑曜公馆", "i"],["inf_ashen_ferry", "inf_ashen_ferry", "暗砂渡口·魂灯镇", "暗砂渡口|魂灯镇|灰河码头", "i"],["bld_inf_ledger_hall", "bld_inf_ledger_hall", "往生账房·静默灯馆", "往生账房|静默灯馆", "i"],["inf_crimson_spores", "inf_crimson_spores", "绯伞菌都·暗红孢林", "绯伞菌都|暗红孢林", "i"],["inf_gray_mycelium", "inf_gray_mycelium", "灰烬枯菌谷", "灰烬枯菌谷|枯菌谷", "i"],["inf_obsidian_gate", "inf_obsidian_gate", "黑曜星门回廊·焦铁要塞", "黑曜星门回廊|焦铁要塞|星门海关", "i"],["inf_basalt_abyss", "inf_basalt_abyss", "玄武岩熔柱深渊·炭骨矿场", "玄武岩熔柱深渊|玄武岩熔柱|炭骨矿场", "i"],["inf_starfall_wastes", "inf_starfall_wastes", "古星陨焦土·残骸战堡", "古星陨焦土|残骸战堡|星陨焦土", "i"],["inf_magma_sea", "inf_magma_sea", "熔岩暗海·焦铁浮岛", "熔岩暗海|焦铁浮岛|焦铁浮舟", "i"],["inf_blood_bazaar", "inf_blood_bazaar", "无尽血契暗市·暗炉地下街", "无尽血契暗市|暗炉地下街|地狱黑市", "i"],["dg_bloodcrypt","dg_bloodcrypt","六阶·猩红灾厄血狱","猩红灾厄血狱|永夜沉骨回廊|猩红血狱","m"],["dg_goldtomb","dg_goldtomb","七阶·沉沙黄金太阳王陵","沉沙黄金太阳王陵|黄金太阳王陵|太阳王陵","n"],["dg_abyssal_trench","dg_abyssal_trench","八阶·海渊归墟古神殿","海渊归墟|沉没古神殿|归墟海眼","s"],["dg_celestial_vault","dg_celestial_vault","九阶·苍穹星蚀裁决圣殿","苍穹星蚀|旧约裁决圣殿|星蚀裁决圣殿","c"],["wonder_abyssalthrone","wonder_abyssalthrone","太古魔渊王座","太古魔渊王座|魔渊王座","m"],["bld_star_well_obs","bld_star_well_obs","星月古井·黄铜星盘观星井台","观星井台|星盘井台|星月古井.*观星","n"],["bld_lion_forge","bld_lion_forge","红岩狮垒·烈阳锻火坛","烈阳锻火坛|崖壁比武台|红岩.*锻炉","n"],["bld_salt_baths","bld_salt_baths","琥珀盐泉·七彩钙化盐池","七彩钙化盐池|钙化盐池|玫瑰盐晒场|草药搓盐浴","n"],["bld_bone_tavern","bld_bone_tavern","枯骨沙峡·残帆黑市酒馆","残帆黑市酒馆|残帆酒馆|巨兽肋骨.*酒馆","m"],["ven_blackswan_reef","ven_blackswan_reef","维涅齐亚·黑天鹅暗礁泊地","黑天鹅暗礁|黑天鹅夜船|黑天鹅号","v"],["ven_jelly_atoll","ven_jelly_atoll","维涅齐亚·海月珊瑚环礁","海月珊瑚环礁|海月浅湾","v"],["ven_doge_plaza","ven_doge_plaza","维涅齐亚·圣星钟楼总督广场","圣星钟楼|白镜总督广场|白镜总督府|总督广场","v"],["ven_auction_house","ven_auction_house","维涅齐亚·星镜跨洋大拍卖行","星镜跨洋大拍卖行|星镜拍卖行|星镜金行","v"],["ven_opera_house","ven_opera_house","维涅齐亚·镜海假面大歌剧院","镜海假面大歌剧院|镜海歌剧院|假面大剧院|假面歌剧院","v"],["ven_glass_island","ven_glass_island","维涅齐亚·炽窑星琉璃工坊岛","炽窑星琉璃|星琉璃岛|炽窑工坊","v"],["ven_silver_harbor","ven_silver_harbor","维涅齐亚·银雾西港","银雾西港|维涅齐亚.*西港","v"],["ven_horizon_tower","ven_horizon_tower","维涅齐亚·望彼岸巨灯塔","望彼岸巨灯塔|望彼岸灯塔|东岸远征栈桥|远征栈桥","v"],["ven_shadow_alley","ven_shadow_alley","维涅齐亚·锈铃水巷暗市","锈铃水巷|沉潮暗阁|鸦面会|黑天鹅暗礁|黑天鹅号|黑天鹅夜船","v"],["ven_canal_villa","ven_canal_villa","维涅齐亚·运河水阁与水上商馆","运河水阁|水上商馆|水阁私产","v"],["ven_sunken_ruins","ven_sunken_ruins","维涅齐亚·潮汐沉城水底遗迹","潮汐沉城|白玉水底遗迹|沉城遗迹|沉没古水城|海月珊瑚环礁|海月浅湾","v"],["ven_grand_canal","ven_grand_canal","维涅齐亚·黄金拱桥大运河","黄金拱桥|维涅齐亚|镜海白城|镜海自由群岛|大运河","v"],["est_baron_west","est_baron_west","晨露领·白石男爵庄园","晨露领|白石男爵庄园|白石男爵堡","h"],["est_viscount_mid","est_viscount_mid","银溪南岸·子爵商道庄园","银溪南岸|子爵商道庄园|狮心子爵堡","h"],["est_count_inner","est_count_inner","紫薇晴坡·伯爵大庄园","紫薇晴坡|伯爵大庄园|紫薇晴坡伯爵堡","h"],["est_holy_grant","est_holy_grant","白百合圣赐庄园","白百合圣赐庄园|白百合圣辉堡","h"],["est_holydk_fort","est_holydk_fort","圣焰龙堡大领","圣焰龙堡","d"],["est_freehold","est_freehold","灰风自由自治领·灰风自由寨","灰风自由寨|灰风自由自治领|灰风自由领","n"],["est_drg_cliff","est_drg_cliff","霜焰悬崖栖巢","霜焰悬崖栖巢|霜焰栖巢","d"],["est_drg_keep","est_drg_keep","赤曜秘窟龙堡","赤曜秘窟龙堡|赤曜龙堡","d"],["est_blood_manor","est_blood_manor","绯雾暗夜庄园·绯雾血堡","绯雾暗夜庄园|绯雾血堡|绯雾庄园","m"],["est_shop_mid","est_shop_mid","金穗微风商行","金穗微风商行","n"],["est_guild_cross","est_guild_cross","鎏金驼铃商行","鎏金驼铃商行","n"],["est_ship_sloop","est_ship_sloop","“星帆号”单桅武装快船","星帆号","s"],["est_ship_brig","est_ship_brig","“破浪号”双桅武装商船","破浪号","s"],["dg_mossmine","dg_mossmine","一阶·苔石狼嗥古矿窟","苔石狼嗥古矿窟|苔石矿窟|荒草狼穴|废弃苔藓矿洞|灰岩狼穴","n"],["dg_sluice","dg_sluice","二阶·潮蚀沉钟旧水闸","潮蚀沉钟旧水闸|沉钟旧闸|沉船旧闸|断塔毒蛛地窟","s"],["dg_sunspire","dg_sunspire","三阶·炽沙日轮太阳碑廊","炽沙日轮太阳碑廊|灼沙太阳碑廊|太阳碑廊|炽沙碑廊","d"],["dg_frostlair","dg_frostlair","四阶·冰脊古龙眠寒窟","冰脊古龙眠寒窟|冰脊古代龙眠秘窟|古龙眠寒窟|冰脊寒窟","d"],["dg_starabyss","dg_starabyss","五阶·太古星辉裂隙深渊","太古星辉裂隙深渊|星辉裂隙深渊|深渊裂隙地窟","c"],["abyss_canyon","abyss_canyon","深渊峡谷 · 堕落龙渊","深渊峡谷|极北深渊裂谷|堕落龙渊|诺克蒂娅的龙巢","d"],["und_prison","und_prison","铁棘塔B1潮汐水牢","铁棘塔.*水牢|潮汐水牢|B1.*水牢","h"],["bld_broken_spear","bld_broken_spear","罗布尔·断矛酒馆","断矛酒馆|断矛酒肆|罗布尔酒馆","n"],["bld_silver_bell","bld_silver_bell","圣都·银铃旅店","银铃旅店|“银铃”旅店","h"],["bld_broken_anchor","bld_broken_anchor","潮风港·断锚水手酒馆","断锚水手酒馆|断锚酒馆","s"],["bld_bridge_inn","bld_bridge_inn","银溪渡·桥头旅店","桥头旅店","h"],["bld_shadow_lounge","bld_shadow_lounge","夜宴王都·星月暗影酒廊","星月暗影酒廊|暗影集市酒廊|暗影酒廊","m"],["bld_royal_palace","bld_royal_palace","圣都·圣辉皇宫与蔷薇御花园","圣辉皇宫|蔷薇御花园","h"],["bld_grand_cathedral","bld_grand_cathedral","圣都·大圣堂中枢与白百合禁区","大圣堂|白百合禁区|圣母寝殿|白荆棘圣殿","h"],["bld_guild_hq","bld_guild_hq","圣都·冒险者协会总署(星盘母殿)","冒险者协会总署|星盘母殿|圣都冒险者协会","h"],["bld_magic_academy","bld_magic_academy","圣都·皇家魔导学院与星象魔导塔","皇家魔导学院|星象魔导塔|魔导学院","h"],["bld_maid_manor","bld_maid_manor","圣都·白石专属女仆公馆","白石专属女仆公馆|白石女仆公馆|白石女仆协会总馆|女仆公馆","h"],["bld_dew_contract","bld_dew_contract","圣都·晨露自愿契约所","晨露自愿契约所|晨露契约所","h"],["bld_auction_hall","bld_auction_hall","圣都·鎏金穹顶大拍卖行","鎏金穹顶|大拍卖行|皇家商会总行|万国金秤大道","h"],["bld_ironthorn_prison","bld_ironthorn_prison","圣都·铁棘塔海崖重刑狱","铁棘塔","h"],["bld_gwen_shop","bld_gwen_shop","学者巷·莓霜针线屋","莓霜针线屋|甜心裁缝铺","h"],["bld_rusty_key","bld_rusty_key","罗布尔·锈钥匙地下黑市","锈钥匙|罗布尔黑市|地下黑市","n"],["bld_dwarf_forge","bld_dwarf_forge","黑炉街·索林矮人锻造坊","矮人锻造坊|铜须铁匠铺|黑炉街","n"],["bld_palemoon_keep","bld_palemoon_keep","血雾带·苍月孤堡","苍月孤堡","m"],["bld_elf_throne","bld_elf_throne","翡翠林海·精灵树冠王庭","树冠王庭|银叶王座|精灵王庭|精灵王宫","e"],["bld_obsidian_throne","bld_obsidian_throne","黑曜魔宫·绯月王座厅","绯月王座厅|黑曜魔宫(?!·夜宴王都)","m"],["bld_molten_hall","bld_molten_hall","赤焰王庭·熔金殿堂","熔金殿堂|龙眠黑曜宫|玫瑰露台","d"],["und_sewer","und_sewer","圣都旧城排水道·古墓","地下排水道|旧城排水道|旧城区排水道|圣都排水道|沉钟暗市|旧日地下墓穴","h"],["und_crack","und_crack","黑暗森林地裂暗道","地裂暗道|黑曜地裂","m"],["und_blood","und_blood","绯雾暗渠秘道","绯雾暗渠|苍月秘道","m"],["und_drow","und_drow","幽暗地渊·黑曜蕈城","黑曜蕈城|幽暗地渊|暗月渊都|主母议会殿","m"],["und_temple","und_temple","沉没星辉神殿地下裂隙","沉没星辉神殿|星辉裂隙深渊|星辉祭坛","c"],["bld_bell_tree","bld_bell_tree","绯铃花海 · 听风铃树","听风铃树|听风古树|听风铃","n"],["bld_honey_gallery","bld_honey_gallery","绯铃花海 · 晒蜜玻璃廊","晒蜜玻璃廊|原木风栅|晒蜜廊","n"],["bld_salt_pavilion","bld_salt_pavilion","绯铃花海 · 岩盐石桌花亭","岩盐石桌花亭|岩盐花亭|石桌花亭","n"],["bld_bell_village","bld_bell_village","绯铃花海 · 花藤角魔木屋群","花藤角魔木屋|悬铃风车廊|角魔木屋","n"],["bell_meadow","bell_meadow","绯铃花海 · 晨露牧风原","绯铃花海|晨露牧风原|绯铃角魔聚落","n"],["bld_mirror_ice","bld_mirror_ice","寒镜雪洼 · 寒镜蓝冰台","寒镜蓝冰台|蓝冰台|镜面冰台","n"],["bld_snow_brewery","bld_snow_brewery","寒镜雪洼 · 霜米冰窟酒坊","霜米冰窟酒坊|冰窟酒坊|雪兔酿酒坊","n"],["bld_frost_rice","bld_frost_rice","寒镜雪洼 · 冰泉雪米梯田","冰泉雪米梯田|雪米梯田|雪米田","n"],["bld_rabbit_igloo","bld_rabbit_igloo","寒镜雪洼 · 毛皮雪屋群","雪兔毛皮雪屋|冰崖雪屋|雪兔雪屋","n"],["snow_rabbit_hollow","snow_rabbit_hollow","寒镜雪洼 · 霜米冰窟","寒镜雪洼|霜米冰窟|雪兔洼","n"],["bld_oak_dewhall","bld_oak_dewhall","铃兰荫林 · 巨橡树心集露厅","巨橡树心集露厅|树心集露厅|集露厅","e"],["bld_lily_moss","bld_lily_moss","铃兰荫林 · 铃兰晨露苔台","铃兰晨露苔台|晨露苔台|铃兰苔台","e"],["bld_pinecone_granary","bld_pinecone_granary","铃兰荫林 · 树顶松果储粮屋","树顶松果储粮屋|松果储粮屋|松果屋","e"],["bld_fairy_spring","bld_fairy_spring","铃兰荫林 · 萤火聚灵泉","萤火晨露聚灵泉|聚灵泉|花苞藤亭","e"],["lily_fairy_glade","lily_fairy_glade","铃兰荫林 · 橡果微光谷","铃兰荫林|橡果微光谷|妖精微光谷","e"],["amber_post","amber_post","风语长原 · 琥珀商道驿站","琥珀商道驿站|古巨石阵|琥珀驿站|风蚀巨石阵","n"],["sunken_temple","sunken_temple","风语长原 · 沉没星辉神殿遗迹","沉没星辉神殿遗迹|星辉神殿遗迹|星辉遗迹","n"],["wheat_bridge","wheat_bridge","风语长原 · 麦穗岗与断桥村","麦穗岗|断桥村","h"],["ash_outpost","ash_outpost","风语长原 · 灰烬营与蚀月哨","灰烬营|蚀月哨","m"],["moonlight_altar","moonlight_altar","翡翠林海 · 月光祭坛与生命泉眼","月光祭坛|生命泉眼|精灵圣泉","e"],["sigh_outpost","sigh_outpost","翡翠林海 · 叹息古林巡逻哨所","叹息古林|叹息巡逻哨所|精灵巡逻哨所","e"],["glow_flower_valley","glow_flower_valley","翡翠高原 · 荧光花谷","荧光花谷|星露花亭|月华共鸣灵池","e"],["mist_deer_valley","mist_deer_valley","翡翠高原 · 雾隐鹿谷","雾隐鹿谷|百草雾屋|苔藓茸角工坊|灵泉暖浴池","e"],["hot_spring_drg","hot_spring_drg","极北龙域 · 炽泉栖谷","炽泉栖谷|龙翼温泉镇|巨龙熔泉","d"],["rotbone_hills","rotbone_hills","荒野 · 腐骨地穴与灰岩丘陵","腐骨地穴|灰岩丘陵营地|灰岩丘陵","m"],["harpy_cliff","harpy_cliff","魔境东缘 · 风啸云崖与羽冠悬巢","风啸云崖|羽冠悬巢","n"],["slime_cavern","slime_cavern","无垠大平原地下 · 虹光钟乳溶洞","虹光钟乳溶洞|凝胶秘沼","m"],["dream_abyss","dream_abyss","永夜魔境 · 裂梦迷渊","裂梦迷渊","m"],["purple_mist_valley","purple_mist_valley","永夜魔境 · 紫雾幻谷与魅影庄园","紫雾幻谷|魅影庄园|夜昙幻梦汤屋","m"],["bone_wastes","bone_wastes","永夜魔境 · 永眠骸骨荒原与冥府骨殿","永眠骸骨荒原|冥府骨殿|骸骨荒原","m"],["bld_dawn_plaza","bld_dawn_plaza","圣都 · 青铜钟楼与晨曦广场","晨曦广场|青铜钟楼|白荆棘圣像","h"],["bld_healing_house","bld_healing_house","圣都 · 圣都施疗院","圣都施疗院|白百合救济院|施疗院","h"],["bld_inquisition","bld_inquisition","圣都 · 审判庭驻所","审判庭驻所|审判庭驻所|抑魔黑曜地牢","h"],["bld_goldscale_hq","bld_goldscale_hq","圣都 · 万国金秤大道与皇家商会总行","万国金秤大道|皇家商会总行|金秤大道","h"],["bld_knight_arena","bld_knight_arena","圣都 · 圣银骑士团演武场","圣银骑士团演武场|圣银演武场|骑士团校场","h"],["bld_grand_theater","bld_grand_theater","圣都 · 圣火湾大剧场","圣火湾大剧场|圣火大剧场","h"],["bld_royal_library","bld_royal_library","圣都 · 皇家大图书馆","皇家大图书馆|绯红丝绒夜宴沙龙|白石执事行会","h"],["bld_sunken_market","bld_sunken_market","圣都 · 下城沉钟暗市","沉钟暗市","h"],["bld_iron_shackle","bld_iron_shackle","罗布尔 · 南门泥街与“铁枷”奴隶场","铁枷奴隶场|南门泥街|铁枷商会|奴隶场","n"],["bld_robul_guild","bld_robul_guild","罗布尔 · 冒险者协会大厅","罗布尔冒险者协会|罗布尔协会|边境协会大厅","n"],["bld_graystone_market","bld_graystone_market","罗布尔 · 灰石百族杂货市","灰石百族杂货市|灰石杂货市|百族杂货市","n"],["bld_goldwheat_inn","bld_goldwheat_inn","橡木开拓镇 · “金麦穗”酒馆与早市","金麦穗酒馆|金麦穗|橡木早市","h"],["bld_drg_forge","bld_drg_forge","龙脊王城 · 火山地热锻造坊","地热锻造坊|万翼栖廊|龙脊锻坊|鎏金宝窟鉴赏行","d"],["bld_shadow_alchemy","bld_shadow_alchemy","夜宴王都 · 暗影炼金工坊","暗影炼金工坊","m"],["bld_mirage_tower","bld_mirage_tower","绯砂绿洲 · 千帆沙港与赤狐幻蜃楼","赤狐幻蜃楼|幻蜃楼","n"],["bld_core_anvil","bld_core_anvil","铁砧堡 · 地心天砧大熔炉","地心天砧|大熔炉","n"],["bld_star_library","bld_star_library","阿卡迪亚 · 星辉大书库","星辉大书库|星辉秘塔书库","n"],["bld_gear_wheel","bld_gear_wheel","科洛诺斯 · 星轨巨轮工坊","星轨巨轮","n"],["bld_alchemy_spire","bld_alchemy_spire","奥蕾莉亚 · 琉璃炼金圣塔","琉璃炼金圣塔|琉璃圣塔","h"],["bld_velvet_loom","bld_velvet_loom","维尔薇特 · 银梭纺都华服圣殿","华服圣殿|银梭纺都华服圣殿","h"],["bld_azure_feast","bld_azure_feast","蔚蓝港 · 东海饕餮渔火大食街","饕餮渔火|东海大食街|蔚蓝食街","s"],["bld_star_sanctum","bld_star_sanctum","星陨悬庭 · 星母圣殿内殿与母池","星母圣殿内殿|星辉母池|星穹王座","c"],["wonder_cathedral","wonder_cathedral","奇观 · 白百合星辉大圣堂","白百合星辉大圣堂","h"],["wonder_council","wonder_council","奇观 · 万族议会穹顶","万族议会穹顶","n"],["wonder_lighthouse","wonder_lighthouse","奇观 · 太古海神灯塔","太古海神灯塔","s"],["wonder_dragonhall","wonder_dragonhall","奇观 · 赤曜星辰龙殿","赤曜星辰龙殿","d"],["wonder_goldtower","wonder_goldtower","奇观 · 金秤圣贸总塔","金秤圣贸总塔","h"],["wonder_starship","wonder_starship","奇观 · 太古星帆旗舰核心","太古星帆核心|太古星帆旗舰","s"],["wonder_bloodtemple","wonder_bloodtemple","奇观 · 永夜绯月圣殿","永夜绯月圣殿","m"],["est_npc_ironoak","est_npc_ironoak","铁橡男爵庄园（加雷斯领）","铁橡男爵庄园|铁橡石堡","h"],["est_npc_crystal","est_npc_crystal","琉璃泉伯爵庄园（艾薇琳领）","琉璃泉伯爵庄园|琉璃泉庄园","h"],["est_npc_goldwheat","est_npc_goldwheat","金穗白玉公爵堡领（格温多琳领）","金穗白玉公爵堡|金穗白玉堡","h"],["est_npc_blackreef","est_npc_blackreef","黑礁海崖侯爵庄园（卡珊德拉领）","黑礁海崖侯爵庄园|黑礁海崖庄园","h"],["est_npc_eveningwine","est_npc_eveningwine","月光晚风子爵庄园（艾莉诺领）","月光晚风子爵庄园|月光晚风庄园","h"],["est_npc_silverbridge","est_npc_silverbridge","银桥伯爵河谷堡（洛兰领）","银桥伯爵河谷堡|银桥河谷堡","h"],["est_npc_whitelaw","est_npc_whitelaw","白石天平庄园（奥古斯都领）","白石天平庄园","h"],["est_npc_blackthorn","est_npc_blackthorn","黑荆棘巡礼庄园（薇薇安领）","黑荆棘巡礼庄园|圣银黑荆棘小堡","h"],["est_npc_whitedew","est_npc_whitedew","白露百合圣庄（赛西莉亚领）","白露百合圣庄","h"],["est_npc_whitelion","est_npc_whitelion","白狮曙光堡庄（克蕾雅领）","白狮曙光堡庄|白狮曙光堡","h"],["est_npc_dawnwind","est_npc_dawnwind","晨风羽箭猎庄（洛琳领）","晨风羽箭猎庄","h"],["est_npc_moonpigeon","est_npc_moonpigeon","月影白鸽小筑（赛琳领）","月影白鸽小筑","h"],["est_npc_goldstar","est_npc_goldstar","曜金星辉庄园（索菲亚领）","曜金星辉庄园","h"],["est_npc_quietbell","est_npc_quietbell","静铃符文小庄（诺拉领）","静铃符文小庄","h"],["est_sdc_red","est_sdc_red","赤焰圣冠庄园（赫斯缇亚领 · 圣都东崖）","赤焰圣冠庄园|东崖岬角","h"],["est_sdc_white","est_sdc_white","寒晶白鸽圣庄（克莉丝塔领 · 圣都北麓）","寒晶白鸽圣庄|北麓高坪","h"],["est_sdc_black","est_sdc_black","雷曜黑石圣庄（雷欧妮领 · 圣都西北）","雷曜黑石圣庄|西北玄岩丘","h"],["est_sdc_frostfire","est_sdc_frostfire","辉金霜焰圣苑（阿芙罗拉领 · 圣都东北半岛）","辉金霜焰圣苑|白玉半岛","h"],["est_sdc_thunderfire","est_sdc_thunderfire","熔穹圣雷堡庄（伊格妮丝领 · 圣都东南海崖）","熔穹圣雷堡庄|白垩海崖","h"],["est_sdc_frostbolt","est_sdc_frostbolt","极夜冰雷圣邸（西尔维娜领 · 圣都西南林坡）","极夜冰雷圣邸|星辉林坡","h"],["est_sdc_abyss","est_sdc_abyss","圣渊黑玫庄园（索拉娅领 · 圣都南郊黑岩谷）","圣渊黑玫庄园|黑岩幽谷","h"],["sky_halo","holy_cap","白荆棘天穹光环","白荆棘天穹光环|天穹光环","c"],["sky_rift","rift_lake","界隙高空时空裂缝","界隙高空|时空裂缝|时空裂隙|裂隙天瀑","c"],["sky_fall","sky_fall","悬空天瀑·虹环灵池","悬空天瀑|虹环灵池","c"],["sky_thermal","sky_thermal","龙域地热升流航道","地热升流|升流航道","c"],["sky_keep","cloud_keep","断云赤棘空堡(空坪)","断云赤棘空堡[^\\n]*空坪|断云空堡[^\\n]*空坪|空坪","c"],["sky_sat","sky_sat","七浮岩·云牧草甸","七浮岩|云牧草甸|云雾暖泉|星辉矿簇|太古禁殿","c"],["sea_fogreef","sea_fogreef","沉雾黑礁湾","沉雾黑礁湾|黑礁湾|雾锚暗坞","s"],["sea_wreck","sea_wreck","迷雾沉船坟场","迷雾沉船坟场|沉船坟场","s"],["sea_atoll","sea_atoll","星陨环礁","星陨环礁","s"],["sea_crimson","sea_crimson","赤礁自由港","赤礁自由港|碎礁黑港|碎礁深海沟|东海暗礁带","s"],["sea_brokenanchor","sea_brokenanchor","断锚流放岛","断锚流放岛|流放岛|黑旗议会|血潮角斗场","s"],["sea_tidewhisper","sea_tidewhisper","潮歌雾礁市","潮歌雾礁市|雾礁市|海渊浮市|潮汐暗拍亭","s"],["sea_sailbay","sea_sailbay","风帆荒湾（自由建港锚地）","风帆荒湾|风帆湾|荒湾木栈","n"],["sea_mermaid","sea_mermaid","海底人鱼宫殿","海底人鱼宫殿|人鱼宫殿|千丈光珊瑚塔","s"],["amber_wine","amber_wine","晚风谷·琥珀酿酒镇","琥珀酿酒镇|琥珀酿酒|晚风谷酿酒","h"],["whitedew_abbey","whitedew_abbey","白露溪·圣泉修道院镇","圣泉修道院镇|白露溪|圣泉修道院|白露百合","h"],["birch_farm","birch_farm","白桦农庄·溪谷伐木村","白桦农庄|溪谷伐木村|外围村落带","h"],["herb_village","herb_village","百草坡·药香村","百草坡|药香村","h"],["lily_valley","lily_valley","三叶草谷·铃兰村","三叶草谷|铃兰村","h"],["windmill_town","windmill_town","云絮原·风车牧羊镇","云絮原|风车牧羊镇|牧羊镇","h"],["coldpine","coldpine","寒松堡·矿冶镇","寒松堡|矿冶镇","h"],["mistpine","mistpine","雾松里·温泉驿镇","雾松里|温泉驿镇|雾松","h"],["starfall_mine","starfall_mine","落星矿镇·辉石谷","落星矿镇|辉石谷","h"],["sea_azure","azure_port","蔚蓝港·鲜鳞湾","蔚蓝港[·•]鲜鳞湾","h"],["freshscale","freshscale","鲜鳞湾·渔火村","鲜鳞湾|渔火村|白沙赶海村","h"],["seabuckthorn","seabuckthorn","沙棘驿·驼铃镇","沙棘驿|驼铃镇","h"],["holy_cap","holy_cap","圣都·圣辉城","圣都|圣辉城|圣城|白石之都|圣辉皇宫|蔷薇御花园|圣都皇宫|大圣堂|圣母寝殿|白百合禁区|白百合|圣银骑士团|白荆棘圣殿|圣都演武场|圣辉演武场|皇宫演武场|圣裔|内寝殿|晨曦广场|青铜钟楼|红瓦平民坊|钟声里|圣火港|圣火湾|晨露集市|晨露百货|金鸢尾|学者巷|常春藤|白石市政厅|高等法院|白石女仆公馆|白石专属女仆公馆|女仆公馆|白石执事行会|执事行会|晨露契约所|晨露自愿契约所|施疗院|救济院|收容所|慈幼|审判庭|督查院|巡查司|银铃旅店|白石工坊街|铁棘塔|金秤大道|皇家商会|铸币局|大拍卖行|皇家魔导|魔导学院|魔导塔|圣都大图书馆|皇家大图书馆|绯红丝绒|假面沙龙|官署|检控司|度支司|典仪院|审计署|白石天平|黑荆棘|月影白鸽|静铃符文|圣银蔷薇|圣枪白石|协会总署|星盘母殿|审判石碑|圣都内城|圣辉内城|圣都中城|圣辉中城|圣都下城|圣辉下城|圣都外环|圣辉外环","h"],["oak_town","oak_town","橡木开拓镇","橡木开拓镇|橡木|西境边防|橡木边防|金麦穗|老兵铁匠铺|铁橡男爵|铁橡庄园|铁橡堡|晨风羽箭|羽箭猎庄|青石镇边|晨露领|白石男爵堡|西境开拓带","h"],["root_market","root_market","树根集市·雾隐鹿谷","树根集市|雾隐鹿谷|灵泉林地|鹿谷|百草雾屋|灵泉暖浴池|浣纱溪|茸角工坊|苔藓茸角|古桦篝火坪|雾幕守望哨塔|静谧鹿角林|鹿角林|叹息古林|荧光花谷|星露花亭|月华共鸣","e"],["blood_castle","blood_castle","绯月古堡·紫雾幻谷","绯月古堡|苍月孤堡|绯雾血堡|绯雾庄园|绯雾暗夜庄园|紫雾幻谷|魅影庄园|裂梦迷渊|梦晶断崖|血雾带|夜昙梦雾|夜昙幻梦|夜昙汤屋|梦舞剧场|调香阁|紫晶温巢|血族古堡","m"],["bell_city","bell_city","晨钟城·晚风谷","晨钟城|金穗原|晚风谷|金穗庄园|金穗白玉|金穗堡|公爵堡|月光晚风|月光葡萄|紫薇晴坡|伯爵堡|内环腹地","h"],["centaur_plain","centaur_plain","苍风圣原","苍风圣原|奔雷古高原|万蹄风环都|风息圣泉|千矛竞速|鞍铠圣坊|琥珀商道|风语长原|无垠大平原|麦穗岗|断桥村|古巨石阵|虹光钟乳溶洞|凝胶秘沼|灰岩丘陵|灰岩营地","n"],["aurelia","aurelia","奥蕾莉亚","奥蕾莉亚|琉璃泉城|琉璃泉|百草谷|琉璃药香|药香女仆|炼金公会|炼金之都|琉璃庄园|琉璃堡|曜金星辉|曜金庄园","h"],["dark_palace","dark_palace","黑曜魔宫·夜宴王都","黑曜魔宫|夜宴王都|暗影集市|绯月王座厅|断剑禁塔|暗影炼金|深渊魔导|夜宴暗影斗技场|鬼火赌坊|魔境夜巷|魔王宫|魔族王都","m"],["frostiron","frostiron","霜铁要塞","霜铁要塞|北线长城|驯龙高塔|白狮曙光|霜铁镇北|龙骑停机坪|飞龙高塔|北境防线|霜铁","h"],["world_tree","world_tree","世界神树·翡翠林海","世界神树|翡翠林海|树冠王庭|银叶王座|月光祭坛|生命泉眼|精灵圣泉|翡翠高原|精灵王国|银蜜采花村|星露织风|古树回音","e"],["snake_valley","snake_valley","盘蛇温泉谷·骸骨荒原","盘蛇温泉谷|硫磺暖沼|暖沼|草药岩棚|黑曜哨崖|暖泉浅池|永眠骸骨荒原|骸骨荒原|冥府骨殿|乱葬岗|死灵禁区","m"],["star_well","star_well","星月古井驿（赤狐夜行水驿）","星月古井驿|星月古井|古井驿|沙海观星驿","n"],["redrock_lion","redrock_lion","红岩狮垒·烈阳石村","红岩狮垒|烈阳石村|狮裔部落","n"],["amber_salt","amber_salt","琥珀盐泉村（盐泉海陆聚落）","琥珀盐泉村|琥珀盐泉|盐泉村","n"],["bone_gorge","bone_gorge","枯骨沙峡·沙盗黑市营","枯骨沙峡|沙盗黑市营|沙盗黑市|流沙黑市","n"],["crimson_desert","crimson_desert","赤沙大荒漠·绯砂绿洲","赤沙大荒漠|鎏金沙海|绯砂绿洲|幻蜃楼|烈阳砺刃场|烈阳斗技场|千帆沙港|绯砂夜市","n"],["twilight_pass","twilight_pass","暮色峡谷·风啸云崖","暮色峡谷|魔狼营地|风啸云崖|羽冠悬巢|暖羽织巢|云海晒果|风铃空中邮站|暮色狼骨街|灰烬营|蚀月哨","m"],["sky_court","sky_court","星陨悬庭·星母圣殿","星陨悬庭|浮空列岛|浮空岛|星母圣殿|星辉白玉城|断云检戒台|云幕星障|观星书库|星茶露台|星辉母池","c"],["robul","robul","罗布尔","罗布尔|断矛|黑炉街|锈钥匙|铁枷|南门泥街|灰石百族杂货市|百族杂货市|金秤百族货栈|铜须铁匠铺","n"],["dragon_city","dragon_city","龙脊王城","龙脊王城|地热锻造坊|炽泉栖谷|万翼栖廊|巨龙熔泉|鎏金宝窟|宝窟鉴赏行|龙脊外市|龙翼温泉镇","d"],["silverfrost","silverfrost","银霜镇","银霜镇|凛冬圣脊|寒风孤崖|磐岩矿营|雪狐冰晶工坊|雪山温泉驿|磐岩热酒窟|寒带商镇|银霜","n"],["mirror_lake","mirror_lake","天镜圣湖·银溪渡","天镜圣湖|银溪渡|银溪|银波行旅|银桥伯爵|银桥河谷堡|银桥堡|桥头旅店","h"],["dark_forest","dark_forest","黑暗森林·蛛网宫","黑暗森林|蛛网巢穴|蛛网织命|腐骨地穴|菌灯夜茶|吊篮集市|银丝织造|千丝树冠|暗夜密林","m"],["red_court","red_court","赤焰王庭","赤焰王庭|熔金殿堂|龙眠黑曜宫|火山熔岩带|玫瑰露台|蒂娜皇室|雷炎熔岩裂谷|极北荒崖","d"],["chronos","chronos","科洛诺斯","科洛诺斯|齿轮重镇|辉石深层矿道|蘑菇烤窑|发条城|技师之都","n"],["velvet","velvet","维尔薇特","维尔薇特|银梭纺都|银梭礼仪|银梭大道|裁缝之都","h"],["snow_post","snow_post","雪线哨站","雪线哨站|黑曜堡垒|碎石谷|冻原霜火|霜焰悬崖栖巢|极北雪线南崖","d"],["frost_dome","frost_dome","霜花暖穹","霜花暖穹|极光玻璃村|幼龙托育苑|白龙酿酒花房|白龙家园","d"],["ice_canyon","ice_canyon","冰晶峡谷","冰晶峡谷|极光结界塔|冰晶矿脉|冰晶矿洞|白龙领|极夜冰雷秘谷","d"],["silveranchor","silveranchor","银锚湾","银锚湾|海务总署|百船坞|海风女仆分署|银锚船坞|远洋母港","h"],["rift_lake","rift_lake","界隙天坠湖","界隙天坠湖|天坠湖|无源星湖|裂穹之镜|悬空裂隙天瀑","c"],["arcadia","arcadia","阿卡迪亚","阿卡迪亚|星辉秘塔|附魔之都|铭文公会|星辉大书库","n"],["moonhook","moonhook","月钩岬","月钩岬|垂钓港镇|百竿栈桥|海盐鱼汤馆|海钓公会","h"],["warcry","warcry","战歌原野","战歌原野|霜蹄部落|断崖废堡|战歌角斗场|霜蹄","n"],["tidewind","tidewind","潮风港","潮风港|海鸥湾|潮风海风|断锚水手|靖波海湾","h"],["azure_port","azure_port","蔚蓝港","蔚蓝港|料理之都|美食家公会|美食公会|蔚蓝","h"],["cloud_keep","cloud_keep","断云赤棘空堡","断云赤棘空堡|断云空堡|赤棘空堡|裂云峰","h"],["starbay_main","starbay_main","碎星海湾·人鱼海域入口","碎星海湾|人鱼海域|星光浅湾|珊瑚浅湾","s"],["dragon_nest","dragon_nest","炽光龙巢","炽光龙巢|陨星孵育谷|龙巢暖崖|龙巢","d"],["whitestone","whitestone","白石关","白石关|扼喉要塞|入京关隘|帝国海关","h"],["thunder_step","thunder_step","雷鸣岩阶","雷鸣岩阶|暴风豪饮营|龙脊斗技坑","d"],["anvil","anvil","铁砧堡","铁砧堡|锻造之都|地心天砧|铁砧","n"],["dragon_cliff","dragon_cliff","陨龙圣崖","陨龙圣崖|龙语石碑林|太古龙语","d"],["sea_tidewind","tidewind","潮风港军港","潮风港|海鸥湾","h"],["sea_starbay","starbay_main","碎星海湾","碎星海湾","s"],["sea_anchor","silveranchor","银锚湾远洋母港","银锚湾","h"],["sea_moon","moonhook","月钩岬海钓浅海","月钩岬","h"]];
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
var _ELD_V760_LOC_COMMIT='6ace9bdfb00088d9a871beca5900426ae8461ecd';
var _ELD_V760_LOC_BASES=_ELD_V760_LOC_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@'+_ELD_V760_LOC_COMMIT+'/locations/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@'+_ELD_V760_LOC_COMMIT+'/locations/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@'+_ELD_V760_LOC_COMMIT+'/locations/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-7/'+_ELD_V760_LOC_COMMIT+'/locations/']:[];
var _ELD_V760_DAY_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["bld_phantom_study","bld_nightbloom_spa","bld_spider_palace","bld_wolf_camp","bld_snake_spring","bld_bone_steles","bld_drow_council","bld_wind_ring_city","bld_wind_saddle","bld_deer_bath","bld_warcry_arena","bld_frost_winery","bld_coral_tower","bld_inf_forge","bld_inf_spore_market","bld_inf_gate_hall","bld_lily_orphanage","bld_four_bureaus"]);
var _ELD_V760_NIGHT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["bld_phantom_study","bld_nightbloom_spa","bld_spider_palace","bld_wolf_camp","bld_snake_spring","bld_bone_steles","bld_drow_council","bld_wind_ring_city","bld_wind_saddle","bld_deer_bath","bld_warcry_arena","bld_frost_winery","bld_coral_tower","bld_inf_forge","bld_inf_spore_market","bld_inf_gate_hall","bld_lily_orphanage","bld_four_bureaus","dark_palace","dark_forest","blood_castle","twilight_pass","purple_mist_valley","dream_abyss","bone_wastes","bld_sunken_market","abyss_canyon","und_drow","und_sewer","sea_mermaid"]);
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
var _ELD_PARENT_BLDS={"holy_cap":{"n":"圣都·圣辉城","f":"h","b":[["bld_royal_palace","👑","圣辉皇宫"],["bld_grand_cathedral","⛪","大圣堂中枢"],["bld_guild_hq","⚔️","协会总署"],["bld_magic_academy","🔮","魔导学院"],["bld_maid_manor","🫖","女仆公馆"],["bld_dew_contract","📜","晨露契约所"],["bld_auction_hall","⚖️","鎏金拍卖行"],["bld_ironthorn_prison","⛓️","铁棘塔"],["bld_gwen_shop","🍰","莓霜针线屋"],["bld_silver_bell","🔔","银铃旅店"],["est_holy_grant","✨","白百合圣赐庄园"],["bld_dawn_plaza","🔔","晨曦广场"],["bld_healing_house","🏥","圣都施疗院"],["bld_inquisition","⚖️","审判庭驻所"],["bld_goldscale_hq","💰","金秤大道总行"],["bld_knight_arena","🛡️","圣银演武场"],["bld_grand_theater","🎭","圣火湾大剧场"],["bld_royal_library","📚","皇家大图书馆"],["bld_sunken_market","🕳️","沉钟暗市"],["bld_lily_orphanage","🤍","白百合慈幼所"],["bld_four_bureaus","🏛️","圣都中城·四大官署"],["est_npc_blackthorn","🖤","黑荆棘巡礼庄园"],["est_npc_whitelaw","⚖️","白石天平庄园"],["est_npc_moonpigeon","🕊️","月影白鸽小筑"],["est_npc_quietbell","🎐","静铃符文小庄"],["est_npc_blackreef","🌊","黑礁海崖庄园"],["est_sdc_red","🔥","赤焰圣冠庄园"],["est_sdc_white","❄️","寒晶白鸽圣庄"],["est_sdc_black","⚡","雷曜黑石圣庄"],["est_sdc_frostfire","✨","辉金霜焰圣苑"],["est_sdc_thunderfire","🌋","熔穹圣雷堡庄"],["est_sdc_frostbolt","🌌","极夜冰雷圣邸"],["est_sdc_abyss","🖤","圣渊黑玫庄园"]]},"robul":{"n":"罗布尔","f":"n","b":[["bld_broken_spear","🍺","断矛酒馆"],["bld_dwarf_forge","⚒️","矮人锻造坊"],["bld_rusty_key","🗝️","锈钥匙黑市"],["est_freehold","🏕️","灰风自由寨"],["est_guild_cross","💰","鎏金驼铃商行"],["bld_iron_shackle","⛓️","铁枷奴隶场"],["bld_robul_guild","⚔️","罗布尔协会"],["bld_graystone_market","🧺","灰石百族杂货市"]]},"tidewind":{"n":"潮风港","f":"s","b":[["bld_broken_anchor","⚓","断锚酒馆"]]},"mirror_lake":{"n":"天镜圣湖·银溪渡","f":"h","b":[["bld_bridge_inn","🌉","桥头旅店"],["est_viscount_mid","🏰","银溪子爵庄园"],["est_shop_mid","⚖️","金穗微风商行"],["est_npc_silverbridge","🌉","银桥伯爵河谷堡"]]},"dark_palace":{"n":"黑曜魔宫·夜宴王都","f":"m","b":[["bld_obsidian_throne","👑","绯月王座厅"],["bld_shadow_lounge","🍸","暗影酒廊"],["bld_shadow_alchemy","🧪","暗影炼金坊"]]},"blood_castle":{"n":"绯月古堡·紫雾幻谷","f":"m","b":[["bld_palemoon_keep","🌙","苍月孤堡"],["est_blood_manor","🦇","绯雾暗夜血堡"]]},"purple_mist_valley":{"n":"紫雾幻谷","f":"m","b":[["bld_phantom_study","📖","魅影庄园主殿与书房"],["bld_nightbloom_spa","♨️","夜昙幻梦汤屋与调香阁"]]},"dark_forest":{"n":"黑暗森林","f":"m","b":[["bld_spider_palace","🕸️","蛛网织命宫"]]},"twilight_pass":{"n":"暮色峡谷","f":"m","b":[["bld_wolf_camp","🐺","魔狼战营与赤狼主帐"]]},"snake_valley":{"n":"盘蛇温泉谷","f":"m","b":[["bld_snake_spring","🐍","盘蛇暖泉浅池"]]},"bone_wastes":{"n":"永眠骸骨荒原","f":"m","b":[["bld_bone_steles","🪦","裂骨古碑林"]]},"und_drow":{"n":"幽暗地渊·黑曜蕈城","f":"m","b":[["bld_drow_council","🍄","黑曜蕈城·主母议会殿"]]},"centaur_plain":{"n":"苍风圣原","f":"n","b":[["bld_wind_ring_city","🏹","万蹄风环都"],["bld_wind_saddle","🐴","风息圣泉与鞍铠圣坊"]]},"mist_deer_valley":{"n":"雾隐鹿谷","f":"e","b":[["bld_deer_bath","🦌","灵泉暖浴池与百草雾屋"]]},"warcry":{"n":"战歌原野","f":"n","b":[["bld_warcry_arena","⚔️","战歌角斗场"]]},"frost_dome":{"n":"霜花暖穹","f":"d","b":[["bld_frost_winery","🍷","白龙花房酒坊"]]},"sea_mermaid":{"n":"海底人鱼宫殿","f":"s","b":[["bld_coral_tower","🪸","千丈光珊瑚塔"]]},"inf_ash_citadel":{"n":"灰烬熔炉大城","f":"i","b":[["bld_inf_bathhouse","♨️","炭渊赤泉馆"],["est_inf_manor","🏰","灰烬黑曜公馆"],["bld_inf_forge","⚒️","千炉铁坊·地核锻炉"]]},"inf_crimson_spores":{"n":"绯伞菌都","f":"i","b":[["bld_inf_spore_market","🍄","红伞集·树冠菌市"]]},"inf_obsidian_gate":{"n":"焦铁要塞","f":"i","b":[["bld_inf_gate_hall","⛓️","黑曜星门海关大殿"]]},"world_tree":{"n":"世界神树·翡翠林海","f":"e","b":[["bld_elf_throne","🌿","树冠王庭"]]},"red_court":{"n":"赤焰王庭","f":"d","b":[["bld_molten_hall","🔥","熔金殿堂"]]},"oak_town":{"n":"橡木开拓镇","f":"h","b":[["est_baron_west","🏰","晨露男爵庄园"],["bld_goldwheat_inn","🍺","金麦穗酒馆"],["est_npc_ironoak","🛡️","铁橡男爵庄园"],["est_npc_dawnwind","🏹","晨风羽箭猎庄"]]},"bell_city":{"n":"晨钟城·晚风谷","f":"h","b":[["est_count_inner","👑","紫薇伯爵庄园"],["est_npc_goldwheat","👑","金穗白玉公爵堡"],["est_npc_eveningwine","🍇","月光晚风庄园"]]},"frostiron":{"n":"霜铁要塞","f":"h","b":[["est_holydk_fort","🐉","圣焰龙堡大领"],["est_npc_whitelion","🦁","白狮曙光堡庄"]]},"snow_post":{"n":"雪线哨站","f":"d","b":[["est_drg_cliff","🐉","霜焰悬崖栖巢"]]},"dragon_city":{"n":"龙脊王城","f":"d","b":[["est_drg_keep","🐉","赤曜秘窟龙堡"],["bld_drg_forge","🔥","地热锻造坊"]]},"silveranchor":{"n":"银锚湾","f":"s","b":[["est_ship_sloop","⚓","星帆号快船"],["est_ship_brig","⚓","破浪号商船"]]},"crimson_desert":{"n":"绯砂绿洲","f":"n","b":[["bld_mirage_tower","🏮","赤狐幻蜃楼"]]},"anvil":{"n":"铁砧堡","f":"n","b":[["bld_core_anvil","⚒️","地心天砧大熔炉"]]},"arcadia":{"n":"阿卡迪亚","f":"n","b":[["bld_star_library","✨","星辉大书库"]]},"chronos":{"n":"科洛诺斯","f":"n","b":[["bld_gear_wheel","⚙️","星轨巨轮工坊"]]},"aurelia":{"n":"奥蕾莉亚","f":"h","b":[["bld_alchemy_spire","🧪","琉璃炼金圣塔"],["est_npc_crystal","💎","琉璃泉庄园"],["est_npc_goldstar","🌟","曜金星辉庄园"]]},"velvet":{"n":"维尔薇特","f":"h","b":[["bld_velvet_loom","🧵","华服圣殿"]]},"azure_port":{"n":"蔚蓝港","f":"s","b":[["bld_azure_feast","🍢","饕餮渔火食街"]]},"sky_court":{"n":"星陨悬庭","f":"c","b":[["bld_star_sanctum","🌌","星母圣殿内殿"]]},"whitedew_abbey":{"n":"白露溪·修道院","f":"h","b":[["est_npc_whitedew","🤍","白露百合圣庄"]]},"bell_meadow":{"n":"绯铃花海 · 晨露牧风原","f":"n","b":[["bld_bell_tree","🔔","听风铃树"],["bld_honey_gallery","🍯","晒蜜玻璃廊"],["bld_salt_pavilion","🧂","岩盐石桌花亭"],["bld_bell_village","🏡","花藤角魔木屋"]]},"snow_rabbit_hollow":{"n":"寒镜雪洼 · 霜米冰窟","f":"n","b":[["bld_mirror_ice","🧊","寒镜蓝冰台"],["bld_snow_brewery","🍶","霜米冰窟酒坊"],["bld_frost_rice","🌾","冰泉雪米梯田"],["bld_rabbit_igloo","🏠","毛皮雪屋群"]]},"lily_fairy_glade":{"n":"铃兰荫林 · 橡果微光谷","f":"e","b":[["bld_oak_dewhall","🌳","巨橡树心集露厅"],["bld_lily_moss","🌼","铃兰晨露苔台"],["bld_pinecone_granary","🌰","树顶松果储粮屋"],["bld_fairy_spring","💧","萤火聚灵泉"]]},"star_well":{"n":"星月古井驿","f":"n","b":[["bld_star_well_obs","🔭","黄铜星盘观星井台"]]},"redrock_lion":{"n":"红岩狮垒","f":"n","b":[["bld_lion_forge","🔥","烈阳锻火坛与比武台"]]},"amber_salt":{"n":"琥珀盐泉村","f":"n","b":[["bld_salt_baths","🧂","七彩钙化盐池与盐晒场"]]},"bone_gorge":{"n":"枯骨沙峡","f":"m","b":[["bld_bone_tavern","🦂","巨兽肋骨残帆黑市酒馆"]]},"ven_grand_canal":{"n":"镜海白城·维涅齐亚","f":"v","b":[["ven_doge_plaza","🏛️","圣星钟楼广场"],["ven_auction_house","⚖️","星镜大拍卖行"],["ven_opera_house","🎭","假面大歌剧院"],["ven_canal_villa","🌹","运河水阁私产"],["ven_shadow_alley","🕯️","锈铃水巷暗市"],["ven_glass_island","🔮","炽窑星琉璃岛"],["ven_silver_harbor","⚓","银雾西港"],["ven_horizon_tower","🗼","望彼岸巨灯塔"],["ven_sunken_ruins","🌊","潮汐沉城遗迹"]]}};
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
ov.innerHTML='<div class="eld-bgal-box"><div class="eld-bgal-hd"><span>🎉 艾尔德兰 · 十八大岁时节庆盛典画廊（18 张）</span><button type="button" class="eld-bgal-x" id="eld-fgal-x">✕</button></div>'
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
if(_ELD_V720_LOC_COMMIT){Object.keys(_ELD_V720_NIGHT_SET).forEach(function(k){_ELD_NIGHT_SET[k]=1;});}
if(_ELD_V760_LOC_COMMIT){Object.keys(_ELD_V760_NIGHT_SET).forEach(function(k){_ELD_NIGHT_SET[k]=1;});}
topWin.__eldNightSet=_ELD_NIGHT_SET;
Object.keys(_ELD_V730_NIGHT_SET).forEach(function(k){if(topWin.__eldNightSet)topWin.__eldNightSet[k]=1;});
topWin.__eldIsNightTime=_eldIsNightTime;
topWin.__eldGetLocBannerUrls=function(cid,ignoreArrToggle,forceNight){
if(!cid||!_eldIsPortraitCdnOn())return [];
if(!ignoreArrToggle){try{if(topWin.localStorage.getItem('eld_loc_card')==='0')return [];}catch(e){}}
var bIdx=(typeof topWin.__eldBestCdnIdx==='number'&&topWin.__eldBestCdnIdx>=0&&topWin.__eldBestCdnIdx<_ELD_LOC_BASES.length)?topWin.__eldBestCdnIdx:0;
var order=[bIdx];for(var bi=0;bi<_ELD_LOC_BASES.length;bi++){if(bi!==bIdx)order.push(bi);}
var urls=[];
if(_ELD_V760_DAY_SET[cid]&&_ELD_V760_LOC_BASES.length){
if(forceNight&&_ELD_V760_NIGHT_SET[cid]){for(var n76=0;n76<order.length;n76++)urls.push(_ELD_V760_LOC_BASES[order[n76]]+cid+'_night.webp');}
for(var d76=0;d76<order.length;d76++)urls.push(_ELD_V760_LOC_BASES[order[d76]]+cid+'.webp');
return urls;
}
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
if(forceNight&&_ELD_NIGHT_SET[cid]){var _nb=(_ELD_V760_NIGHT_SET[cid]&&_ELD_V760_LOC_BASES.length)?_ELD_V760_LOC_BASES:(_ELD_NIGHT4_SET[cid]?_ELD_LOC4_BASES:(_ELD_SHOP_LOC_SET[cid]?_ELD_SHOP_LOC_BASES:(_ELD_NIGHT3_SET[cid]?_ELD_LOC3_BASES:(_ELD_NIGHT2_SET[cid]?_ELD_LOC2_BASES:_ELD_LOC_BASES))));for(var ni=0;ni<order.length;ni++)urls.push(_nb[order[ni]]+cid+'_night.webp');}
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7770')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7770');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
try{if(typeof topWin.__eldRefreshSplashVer==='function')topWin.__eldRefreshSplashVer();}catch(e){}
try{if(typeof topWin.__eldUpgradeStaleCC==='function')topWin.__eldUpgradeStaleCC();}catch(e){}
var chat=doc.getElementById('chat');if(!chat)return;
var ifrs=chat.querySelectorAll('.mes iframe');
for(var i=0;i<ifrs.length;i++){
var ifr=ifrs[i];
if(!ifr.__eldLoadHook){ifr.__eldLoadHook=true;ifr.addEventListener('load',(function(f){return function(){try{if(typeof topWin.__eldRefreshSplashVer==='function')topWin.__eldRefreshSplashVer();if(typeof topWin.__eldUpgradeStaleCC==='function')topWin.__eldUpgradeStaleCC();}catch(e){}measureEldIframe(f);setTimeout(function(){try{if(typeof topWin.__eldRefreshSplashVer==='function')topWin.__eldRefreshSplashVer();if(typeof topWin.__eldUpgradeStaleCC==='function')topWin.__eldUpgradeStaleCC();}catch(e){}measureEldIframe(f);},250);setTimeout(function(){measureEldIframe(f);},900);};})(ifr));}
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
  var CUR_VER=((topWin.__eldHotManifest&&topWin.__eldHotManifest.version)||(topWin.__eldManifest&&topWin.__eldManifest.version)||'7.7.7');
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

/* === V7.7.0 子模块分模块版本自愈引擎 + 首页第 0 楼版本号实时同步（根治 cc.css/bt.js 版本错配导致的退回旧版） === */
(function(){
  var REPO='zihanzhang590-create/eldran-core';
  var CDNS=[
    'https://testingcf.jsdelivr.net/gh/'+REPO+'@',
    'https://fastly.jsdelivr.net/gh/'+REPO+'@',
    'https://cdn.jsdelivr.net/gh/'+REPO+'@',
    'https://raw.githubusercontent.com/'+REPO+'/'
  ];
  var _mem=topWin.__eldHotMem||(topWin.__eldHotMem={});
  var _origGet=topWin.__eldGetModule;
  function getMf(){return topWin.__eldHotManifest||topWin.__eldManifest||null;}
  function getTag(){var mf=getMf();return String((mf&&mf.tag)||'v7.7.7');}
  function getExpectVer(k){
    var mf=getMf();
    var mv=(mf&&mf.modules&&mf.modules[k]&&mf.modules[k].ver)||'';
    return String(mv||(mf&&mf.version)||'7.7.7');
  }
  function parseModVer(s){
    if(typeof s!=='string'||s.length<100)return '';
    var m=s.slice(0,240).match(/@eld-ver:(\d+\.\d+\.\d+)/);
    return m?m[1]:'';
  }
  function cmpVer(a,b){
    var pa=String(a||'').replace(/^v/i,'').split('.').map(function(x){return parseInt(x,10)||0;});
    var pb=String(b||'').replace(/^v/i,'').split('.').map(function(x){return parseInt(x,10)||0;});
    for(var i=0;i<Math.max(pa.length,pb.length);i++){var da=pa[i]||0,db=pb[i]||0;if(da!==db)return da>db?1:-1;}
    return 0;
  }
  function isFresh(k,s){
    var v=parseModVer(s);
    return !!v&&cmpVer(v,getExpectVer(k))>=0;
  }
  function refreshSplashVer(){
    try{
      var chat=doc.getElementById('chat');if(!chat)return;
      var mf=getMf();
      var ver=String((mf&&mf.version)||'7.7.7');
      var locN=(mf&&mf.runtime&&mf.runtime.total_location_images)||509;
      var wbN=(mf&&mf.runtime&&mf.runtime.worldbook_entries)||652;
      var isOff=false;
      try{isOff=topWin.localStorage.getItem('eld_hot_mode')==='offline';}catch(e){}
      var want='✦ V'+ver+' · '+(isOff?'完整离线版':'云端热更正式版')+'（'+locN+'实景 · '+wbN+'世界书） ✦';
      var ifrs=chat.querySelectorAll('.mes iframe');
      for(var i=0;i<ifrs.length;i++){
        try{
          var cd=ifrs[i].contentDocument;
          if(!cd||!cd.getElementById('enterBtn'))continue;
          var gv=cd.querySelector('.gver');
          if(gv&&gv.textContent!==want)gv.textContent=want;
        }catch(e){}
      }
    }catch(e){}
  }
  topWin.__eldRefreshSplashVer=refreshSplashVer;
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
  function fetchMod(k,rel){
    var tg0=getTag(),tags=(tg0&&tg0!=='main')?[tg0,'main']:['main'],urls=[];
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
          if(!isFresh(k,txt))throw new Error('stale '+rel);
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
    if((name==='cc'||name==='cc_css'||name==='bt')&&isFresh(name,_mem[name]))return _mem[name];
    try{
      var ls=topWin.localStorage.getItem('eld_hot_mod_'+name)||'';
      if(isFresh(name,ls)){_mem[name]=ls;return ls;}
    }catch(e){}
    if(typeof _origGet==='function'){
      var v=_origGet(name);
      if(v&&!(name==='cc'||name==='cc_css'||name==='bt'))return v;
      if(isFresh(name,v)){_mem[name]=v;return v;}
    }
    return null;
  };
  function upgradeStaleCreatorIframes(){
    refreshSplashVer();
    if(!isFresh('cc',_mem.cc)||!isFresh('cc_css',_mem.cc_css))return;
    var ccExpect=getExpectVer('cc');
    try{
      var chat=doc.getElementById('chat');if(!chat)return;
      var ifrs=chat.querySelectorAll('.mes iframe');
      for(var i=0;i<ifrs.length;i++){
        var ifr=ifrs[i];
        try{
          var cd=ifr.contentDocument,cw=ifr.contentWindow;
          if(!cd||!cw||!cd.documentElement)continue;
          if(!cd.getElementById('quickBox')&&!cd.getElementById('cfgBox'))continue;
          if(cd.documentElement.dataset&&cmpVer(cd.documentElement.dataset.eldCcVer,ccExpect)>=0)continue;
          if(cd.documentElement.dataset&&cd.documentElement.dataset.eldCcUpgrading==='1')continue;
          cd.documentElement.dataset.eldCcUpgrading='1';
          try{
            var qb=cd.getElementById('quickBox'),cb=cd.getElementById('cfgBox'),gb=cd.getElementById('gateBox');
            var wasFull=!!(cb&&cb.style.display==='block');
            var oldSts=cd.head?cd.head.querySelectorAll('style'):[];
            for(var si=0;si<oldSts.length;si++){if(oldSts[si].textContent.indexOf('.wrap')!==-1)oldSts[si].remove();}
            var ns=cd.createElement('style');ns.textContent=_mem.cc_css;if(cd.head)cd.head.appendChild(ns);
            if(qb){qb.innerHTML='';qb.style.display='none';}
            if(cb){cb.innerHTML='';cb.style.display='none';}
            if(gb){gb.style.display='';}
            (new cw.Function(_mem.cc))();
            if(wasFull){var tf=cd.getElementById('qbTabFull');if(tf)tf.click();}
            try{
              var skNow=doc.body.classList.contains('eld-skin-frost')?'frost':(doc.body.classList.contains('eld-skin-crimson')?'crimson':'gold');
              cw.postMessage({type:'eld_ui_mode',pc:doc.body.classList.contains('eld-pc-mode')},'*');
              cw.postMessage({type:'eld_ui_scale',scale:typeof topWin.__eldGetUiScale==='function'?topWin.__eldGetUiScale():1},'*');
              cw.postMessage({type:'eld_ui_skin',skin:skNow},'*');
            }catch(e){}
            measureEldIframe(ifr);
            setTimeout((function(f0){return function(){measureEldIframe(f0);};})(ifr),180);
            console.log('[EldranHot] Upgraded stale Character Creator iframe in-place to V'+ccExpect);
          }finally{
            try{delete cd.documentElement.dataset.eldCcUpgrading;}catch(e){}
          }
        }catch(e){}
      }
    }catch(e){}
  }
  topWin.__eldUpgradeStaleCC=upgradeStaleCreatorIframes;
  refreshSplashVer();
  (async function healSubmods(){
    try{if(topWin.localStorage.getItem('eld_hot_mode')==='offline'){setTimeout(refreshSplashVer,400);return;}}catch(e){}
    var db=await idbOpen();
    var specs=[['cc','cc.js'],['cc_css','cc.css'],['bt','bt.js']];
    for(var i=0;i<specs.length;i++){
      var k=specs[i][0];
      if(!isFresh(k,_mem[k])){
        var ls='';try{ls=topWin.localStorage.getItem('eld_hot_mod_'+k)||'';}catch(e){}
        if(isFresh(k,ls)){_mem[k]=ls;}
        else{
          var iv=await idbGet(db,k);
          if(isFresh(k,iv))_mem[k]=iv;
        }
      }
    }
    var missing=specs.filter(function(sp){return !isFresh(sp[0],_mem[sp[0]]);});
    if(missing.length){
      await Promise.all(missing.map(function(sp){
        return fetchMod(sp[0],sp[1]).then(function(txt){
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

/* === V7.7.7 世界书防递归开关自愈引擎（根治 PNG 导入缺失 prevent_recursion 引发的 60W Token 递归雪崩） === */
(function(){
  var _running=null;
  function _getTh(){return topWin.TavernHelper||window.TavernHelper||null;}
  function _isEldBook(bk,ls){
    if(typeof bk==='string'&&bk.indexOf('红玫瑰与白荆棘')!==-1)return true;
    if(!Array.isArray(ls)||!ls.length)return false;
    return ls.some(function(e){
      if(!e)return false;
      var u=Number(e.uid),nm=String(e.name||e.comment||'');
      return (u===531&&nm.indexOf('防重名')!==-1)||(u===1&&nm.indexOf('等级与经验法则')!==-1);
    });
  }
  function _needsFix(e){
    if(!e)return false;
    var u=Number(e.uid),nm=String(e.name||e.comment||'');
    if(u>=9000||nm.indexOf('[自建]')!==-1)return false;
    var isV4=(typeof e.strategy==='object'&&e.strategy!==null)||(typeof e.position==='object'&&e.position!==null)||(typeof e.recursion==='object'&&e.recursion!==null);
    if(isV4){
      if(!(e.recursion&&e.recursion.prevent_outgoing===true))return true;
      if(u===531&&!(e.recursion&&e.recursion.prevent_incoming===true))return true;
      return false;
    }
    if(!(e.prevent_recursion===true&&e.preventRecursion===true))return true;
    if(u===531&&!(e.exclude_recursion===true&&e.excludeRecursion===true))return true;
    return false;
  }
  function _applyFix(e){
    if(!_needsFix(e))return e;
    var u=Number(e.uid);
    var isV4=(typeof e.strategy==='object'&&e.strategy!==null)||(typeof e.position==='object'&&e.position!==null)||(typeof e.recursion==='object'&&e.recursion!==null);
    var o=Object.assign({},e);
    if(isV4){
      var rec=Object.assign({prevent_incoming:false,delay_until:null},o.recursion||{},{prevent_outgoing:true});
      if(u===531)rec.prevent_incoming=true;
      o.recursion=rec;
    }else{
      o.prevent_recursion=true;
      o.preventRecursion=true;
      if(u===531){o.exclude_recursion=true;o.excludeRecursion=true;}
    }
    return o;
  }
  async function healWbRecursion(force){
    if(_running&&!force)return _running;
    var job=(async function(){
      try{
        var th=_getTh();
        if(!th)return {ok:false,repaired:0,reason:'no_th'};
        var bk='';
        try{if(typeof th.getCharWorldbookNames==='function'){var cw=await th.getCharWorldbookNames('current');if(cw&&cw.primary)bk=cw.primary;}}catch(e){}
        if(!bk){try{if(typeof th.getCurrentCharPrimaryLorebook==='function')bk=(await th.getCurrentCharPrimaryLorebook())||'';}catch(e){}}
        if(!bk){try{var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(cx&&cx.characters&&cx.characterId!=null){var ch=cx.characters[cx.characterId];if(ch&&ch.data&&ch.data.extensions&&ch.data.extensions.world)bk=ch.data.extensions.world;}}catch(e){}}
        if(!bk)return {ok:false,repaired:0,reason:'no_book'};
        var ls=null;
        if(typeof th.getWorldbook==='function'){try{ls=await th.getWorldbook(bk);}catch(e){}}
        if(!Array.isArray(ls)&&typeof th.getLorebookEntries==='function'){try{ls=await th.getLorebookEntries(bk);}catch(e){}}
        if(!Array.isArray(ls)||!ls.length)return {ok:false,repaired:0,reason:'empty'};
        if(!_isEldBook(bk,ls))return {ok:true,repaired:0,book:bk,skipped:true};
        var bad=0;
        for(var i=0;i<ls.length;i++){if(_needsFix(ls[i]))bad++;}
        if(!bad)return {ok:true,repaired:0,book:bk};
        var written=false;
        if(typeof th.updateWorldbookWith==='function'){
          try{await th.updateWorldbookWith(bk,function(ents){return Array.isArray(ents)?ents.map(_applyFix):ents;});written=true;}catch(e){}
        }
        if(!written&&typeof th.updateLorebookEntriesWith==='function'){
          try{await th.updateLorebookEntriesWith(bk,function(ents){return Array.isArray(ents)?ents.map(_applyFix):ents;});written=true;}catch(e){}
        }
        if(!written&&typeof th.replaceWorldbook==='function'){
          try{await th.replaceWorldbook(bk,ls.map(_applyFix));written=true;}catch(e){}
        }
        if(!written&&typeof th.replaceLorebookEntries==='function'){
          try{await th.replaceLorebookEntries(bk,ls.map(_applyFix));written=true;}catch(e){}
        }
        if(written)console.log('[EldranWBGuard] Repaired prevent_outgoing on '+bad+' entries in "'+bk+'" (60W recursion guard active).');
        return {ok:written,repaired:written?bad:0,book:bk};
      }catch(e){return {ok:false,repaired:0,err:String(e)};}
    })();
    _running=job;
    try{return await job;}finally{if(_running===job)_running=null;}
  }
  topWin.__eldHealWorldbookRecursion=healWbRecursion;
  function wrapShellWbSync(){
    if(typeof topWin.__eldSyncWorldbook==='function'&&!topWin.__eldSyncWorldbook.__eldRecGuarded){
      var orig=topWin.__eldSyncWorldbook;
      var wrapped=async function(){
        var r=await orig.apply(this,arguments);
        try{await healWbRecursion(true);}catch(e){}
        return r;
      };
      wrapped.__eldRecGuarded=true;
      topWin.__eldSyncWorldbook=wrapped;
    }
  }
  wrapShellWbSync();
  setTimeout(function(){wrapShellWbSync();healWbRecursion(false);},1400);
})();

})();
