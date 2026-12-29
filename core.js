/* @eld-ver:7.7.5 */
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
ver: 88, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
if (old && old.getAttribute('data-v') === '7750') return;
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7750');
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
    _oVal.onclick=function(ev){ev.stopPropagation();var _oClean=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();var _oTm=_oFin.match(/^【([^】]+)】/),_oTier=_oTm?_oTm[1].replace(/·传家$/,''):'凡铁';var _oRd=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(_oClean),_oTw=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(_oClean),_oShMul=_oRd?0.80:(_oTw?1.35:1.0);var _oShp=_oRd?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(_oTw?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');var _oBaseM=/圣遗|准圣遗/.test(_oTier)?0:(_oTier==='狱'?6500:(_oTier==='史诗'||_oTier==='禁忌'?4500:(_oTier==='魔导'?2200:(_oTier==='精铸'?1000:400))));var _oBp=_oBaseM?(Math.round(_oBaseM*_oShMul).toLocaleString()+' 点（基准'+_oBaseM.toLocaleString()+'×'+_oShMul+'）'):'∞（永不破损）';var _oSk=/圣遗|准圣遗/.test(_oTier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(_oTier==='狱'?'【盾技】熔炉焦盾震(24MP)':(_oTier==='史诗'||_oTier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(_oTier==='魔导'?'【盾技】星辉护盾墙(16MP)':(_oTier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));var _oRows=['<div class="dm-row"><span class="dm-tag">副手盾牌</span><span class="dm-tag">品阶：'+esc(_oTier)+'</span><span class="dm-tag">当前耐久：'+_oDur+'%</span></div>','<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.16.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_oShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_oBp+'</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_oSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>'];if(typeof openDetailModal==='function')openDetailModal(_oFin,_oRows.join(''));};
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
[/铁皮硬化药剂/,'🛡️ 战术魔药','战中饮用立即凝结 25% 最大生命值厚实岩肤护盾（战斗V3.16.0实算）。'],
[/圣光解咒露/,'✨ 净化魔药','战中饮用回复 40 HP 并一键清除毒/血/燃/寒/晕/迟缓/抑愈（战斗V3.16.0实算）。'],
[/龙息抗性合剂/,'🐉 抗性魔药','整场战斗对龙息及巨龙吐息伤害减免 25%（战斗V3.16.0实算）。'],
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.16.0实时实算'))+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.16.0实算）</strong>'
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.16.0 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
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
dk_form:['🐉 龙血局部显化（战斗 V3.16.0 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.16.0 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.16.0 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
};
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V7.7.5 / 战斗 V3.16.0）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V7.7.5 / 战斗 V3.16.0）',[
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
  rows.push('<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.16.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_shShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_shBp+'</b>｜当前耐久：<b>'+durInf.dur+'%</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_shSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>');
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
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.16.0 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7750')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7750');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
  var CUR_VER=((topWin.__eldHotManifest&&topWin.__eldHotManifest.version)||(topWin.__eldManifest&&topWin.__eldManifest.version)||'7.7.5');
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
  function getTag(){var mf=getMf();return String((mf&&mf.tag)||'v7.7.5');}
  function getExpectVer(k){
    var mf=getMf();
    var mv=(mf&&mf.modules&&mf.modules[k]&&mf.modules[k].ver)||'';
    return String(mv||(mf&&mf.version)||'7.7.5');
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
      var ver=String((mf&&mf.version)||'7.7.5');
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

})();
