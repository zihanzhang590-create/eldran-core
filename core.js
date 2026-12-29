/* @eld-ver:7.7.9 */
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
ver: 92, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
if (old && old.getAttribute('data-v') === '7790') return;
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7790');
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
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V7.7.9 / 战斗 V3.17.0）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V7.7.9 / 战斗 V3.17.0）',[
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7790')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7790');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
  var CUR_VER=((topWin.__eldHotManifest&&topWin.__eldHotManifest.version)||(topWin.__eldManifest&&topWin.__eldManifest.version)||'7.7.9');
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
  function getTag(){var mf=getMf();return String((mf&&mf.tag)||'v7.7.9');}
  function getExpectVer(k){
    var mf=getMf();
    var mv=(mf&&mf.modules&&mf.modules[k]&&mf.modules[k].ver)||'';
    return String(mv||(mf&&mf.version)||'7.7.9');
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
      var ver=String((mf&&mf.version)||'7.7.9');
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
