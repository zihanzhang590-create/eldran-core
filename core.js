/* @eld-ver:7.7.8 */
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
ver: 91, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
if (old && old.getAttribute('data-v') === '7780') return;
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7780');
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
    _oVal.onclick=function(ev){ev.stopPropagation();var _oClean=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();var _oTm=_oFin.match(/^【([^】]+)】/),_oTier=_oTm?_oTm[1].replace(/·传家$/,''):'凡铁';var _oRd=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(_oClean),_oTw=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(_oClean),_oShMul=_oRd?0.80:(_oTw?1.35:1.0);var _oShp=_oRd?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(_oTw?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');var _oBaseM=/圣遗|准圣遗/.test(_oTier)?0:(_oTier==='狱'?6500:(_oTier==='史诗'||_oTier==='禁忌'?4500:(_oTier==='魔导'?2200:(_oTier==='精铸'?1000:400))));var _oBp=_oBaseM?(Math.round(_oBaseM*_oShMul).toLocaleString()+' 点（基准'+_oBaseM.toLocaleString()+'×'+_oShMul+'）'):'∞（永不破损）';var _oSk=/圣遗|准圣遗/.test(_oTier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(_oTier==='狱'?'【盾技】熔炉焦盾震(24MP)':(_oTier==='史诗'||_oTier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(_oTier==='魔导'?'【盾技】星辉护盾墙(16MP)':(_oTier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));var _oRows=['<div class="dm-row"><span class="dm-tag">副手盾牌</span><span class="dm-tag">品阶：'+esc(_oTier)+'</span><span class="dm-tag">当前耐久：'+_oDur+'%</span></div>','<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.17.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_oShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_oBp+'</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_oSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>'];if(typeof openDetailModal==='function')openDetailModal(_oFin,_oRows.join(''));};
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
[/铁皮硬化药剂/,'🛡️ 战术魔药','战中饮用立即凝结 25% 最大生命值厚实岩肤护盾（战斗V3.17.0实算）。'],
[/圣光解咒露/,'✨ 净化魔药','战中饮用回复 40 HP 并一键清除毒/血/燃/寒/晕/迟缓/抑愈（战斗V3.17.0实算）。'],
[/龙息抗性合剂/,'🐉 抗性魔药','整场战斗对龙息及巨龙吐息伤害减免 25%（战斗V3.17.0实算）。'],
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.17.0实时实算'))+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.17.0实算）</strong>'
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.17.0 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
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
dk_form:['🐉 龙血局部显化（战斗 V3.17.0 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.17.0 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.17.0 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
};
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V7.7.8 / 战斗 V3.17.0）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V7.7.8 / 战斗 V3.17.0）',[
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
  rows.push('<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.17.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_shShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_shBp+'</b>｜当前耐久：<b>'+durInf.dur+'%</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_shSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>');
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
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.17.0 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7780')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7780');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
  var CUR_VER=((topWin.__eldHotManifest&&topWin.__eldHotManifest.version)||(topWin.__eldManifest&&topWin.__eldManifest.version)||'7.7.8');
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
  function getTag(){var mf=getMf();return String((mf&&mf.tag)||'v7.7.8');}
  function getExpectVer(k){
    var mf=getMf();
    var mv=(mf&&mf.modules&&mf.modules[k]&&mf.modules[k].ver)||'';
    return String(mv||(mf&&mf.version)||'7.7.8');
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
      var ver=String((mf&&mf.version)||'7.7.8');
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
