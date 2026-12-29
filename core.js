/* @eld-ver:7.7.0 */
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
ver: 86, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
if (old && old.getAttribute('data-v') === '7700') return;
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7700');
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
    _oVal.onclick=function(ev){ev.stopPropagation();var _oClean=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();var _oTm=_oFin.match(/^【([^】]+)】/),_oTier=_oTm?_oTm[1].replace(/·传家$/,''):'凡铁';var _oShp=/圆盾|轻盾|小盾/.test(_oClean)?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(/塔盾|重盾|大盾|壁垒盾/.test(_oClean)?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');var _oBp=/圣遗|准圣遗/.test(_oTier)?'∞（永不破损）':(_oTier==='狱'?'6,500 点':(_oTier==='史诗'||_oTier==='禁忌'?'4,500 点':(_oTier==='魔导'?'2,200 点':(_oTier==='精铸'?'1,000 点':'400 点'))));var _oSk=/圣遗|准圣遗/.test(_oTier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(_oTier==='狱'?'【盾技】熔炉焦盾震(24MP)':(_oTier==='史诗'||_oTier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(_oTier==='魔导'?'【盾技】星辉护盾墙(16MP)':(_oTier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));var _oRows=['<div class="dm-row"><span class="dm-tag">副手盾牌</span><span class="dm-tag">品阶：'+esc(_oTier)+'</span><span class="dm-tag">当前耐久：'+_oDur+'%</span></div>','<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.15.1 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_oShp+'</b></div><div>基准挡伤耐久池：<b style="color:#9ee8ff;">'+_oBp+'</b>（【资质】磐石铁骨+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_oSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>'];if(typeof openDetailModal==='function')openDetailModal(_oFin,_oRows.join(''));};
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.15.2实时实算'))+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.15.2实算）</strong>'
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.15.2 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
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
dk_form:['🐉 龙血局部显化（战斗 V3.15.2 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.15.2 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.15.2 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
};
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V7.7.0 / 战斗 V3.15.2）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V7.7.0 / 战斗 V3.15.2）',[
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
  rows.push('<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.15.2 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_shShp+'</b></div><div>基准挡伤耐久池：<b style="color:#9ee8ff;">'+_shBp+'</b>｜当前耐久：<b>'+durInf.dur+'%</b>（【资质】磐石铁骨+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_shSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>');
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
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.15.2 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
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
var _ELD_NPC_FAC={"赫卡蒂娅":"i","贝洛娜":"i","维尔加":"i","赛芙琳":"i","绯黛":"i","冥织":"i","烬灯":"i","莫莉亚":"i","灰笠":"i","刻尔维娅":"i","鸦瞳":"i","芙萝伦丝":"s","玛蒂尔达":"s","斯卡蕾特":"s","佩拉":"s","科琳娜":"s","奈丽雅":"s","阿米拉":"n","塔玛拉":"n","迦娜":"n","娜迪亚":"n","雅斯敏":"n","妮菲塔丽":"n","切莱丝特":"v","比安卡":"v","索蕾娅":"v","佩特拉":"v","缪琳":"v","洛蕾塔":"v","瓦妮莎":"v","珂赛特":"v","娜塔莎":"v","洛伦佐":"v","尼希尔":"m","蜜铃":"n","铃薇":"n","雪糯":"n","米霜":"n","青芽":"e","铃露":"e","空条馄饨":"d","莎拉":"m","娜娜":"d","小红":"d","艾拉丝":"d","艾莉希亚":"h","薇薇安":"h","蕾娜":"n","塞拉菲娜":"n","阿斯塔莉亚":"d","米娅":"d","卡琳娜":"d","莫甘娜":"m","贝阿朵莉丝":"m","莉莉姆":"m","赛西莉亚":"h","莫里斯":"h","莉莉安":"h","玛莎":"h","加雷斯":"h","菲奥娜":"h","露露":"h","卡蜜拉":"m","芙蕾雅":"m","丝缇娜":"m","巴尔萨泽":"m","希尔薇娅":"e","艾琳娜":"e","芙洛拉":"e","塞拉斯":"e","维多利亚":"d","巴克":"d","托比":"d","索林":"n","灰鼠":"n","克劳德":"n","露娜":"n","莉亚娜":"n","蕾欧娜":"n","巴顿":"n","奥菲莉亚":"h","伊莎贝拉":"h","莱拉":"h","可可":"n","芙兰卡":"n","艾薇琳":"h","奥萝拉":"e","诺薇娅":"n","夏洛特":"s","克洛伊":"h","塞壬娜":"s","帕芙":"s","萨菲拉":"m","希尔菲":"n","露蜜儿":"m","布蕾尔":"n","克蕾雅":"h","洛琳":"h","赛琳":"h","索菲亚":"h","诺拉":"h","绯莉娅":"d","莉薇娅":"d","雷娜塔":"d","塞薇拉":"m","瓦伦蒂娜":"m","梅菲丝":"m","芬里尔娅":"m","艾尔菲娜":"e","洛蕾莱":"s","掌柜白露":"n","绯夜":"n","希娅":"s","莉兹":"m","艾丝特尔":"d","爱茵莱斯特":"d","卡珊德拉":"h","格温多琳":"h","艾莉诺":"h","洛兰":"h","科莱特":"h","奥古斯都":"h","罗莎琳德":"n","温蒂":"n","蕾雯":"n","扎哈拉":"n","阿斯特丽德":"s","玛格达":"n","赫莲娜":"h","希尔达":"h","贝琳达":"h","玛琳娜":"s","阿黛尔":"h","瓦尔基娅":"m","西格莉德":"m","涅菲莉娅":"m","阿莱莎":"m","索兰雅":"d","瓦莱丽亚":"d","布伦希尔德":"d","赛蕾娜":"n","黛安娜":"h","塞西尔":"s","萝丝":"s","维拉":"n","瓦伦":"h","蕾蒂西亚":"m","芙蕾丝":"d","奥德里奇":"h","朱迪思":"h","克劳迪娅":"h","维奥莱特":"h","米拉贝尔":"h","米拉蕾娅":"s","维斯珀·暗潮":"m","巴博萨":"s","卡特琳娜":"s","潜渊老杰克":"s","卢克蕾齐娅":"m","老木匠汉克":"n","妮可拉":"m","希露":"h","菲尔":"e","露西娅":"h","奥蕾莉丝":"d","伊芙琳":"m","希尔芙":"e","塞莱斯蒂娅":"s","阿斯特拉":"n","米蕾娅":"h","贝拉":"h","修女艾玛":"h","梅琳":"n","琴音":"n","莉莉丝":"m","瑟琳娜":"m","维克托":"m","薇尔":"m","克拉拉":"h","老约翰":"s","霜翼":"d","莫瑞丝":"n","夜璃":"n","蕾拉妮":"n","蒂芙尼":"m","黛西":"m","布伦达":"n","雪绒":"n","风铃":"n","米露":"c","翠蔓":"n","赤璃":"m","希波吕忒":"n","米莉亚":"n","阿塔兰忒":"n","伊丽丝":"n","维蕾娜":"d","露米娜":"d","缇娅":"d","莓糖":"d","巴尔克":"d","绯晶":"d","珀光":"d","赤岩":"d","翠鳞":"m","汐雅":"m","糯糯":"m","玛格丽特":"h","克莱尔":"h","安洁":"h","佩妮":"h","叽咕":"n","洛蒂":"n","菲莉丝":"h","珊妮":"s","芷兰":"n","枫影":"n","露芽":"n","银枝":"n","粟米":"h","烈影":"h","白果":"h","小铛":"m","幽璃":"m","织月":"m","莹泡":"m","绯蕊":"n","晴羽":"n","沙琳":"n","星璃":"c","幽纱":"m","炽绒":"n","凛晶":"n","碎岩":"m","瑶瑶":"n","塞勒涅":"c","星岚":"c","璃月":"c","星遥":"c","绵朵":"c","绒雪":"c","诺克蒂娅":"d","菲雪":"d","伊瑟琳":"d","灵罗娃娃":"h","格温":"h","米莉":"h","雪莉":"d","烬翼":"d","卡洛琳":"s","玛拉基":"m","德拉科":"m","莫德":"m","艾玛":"h","白露":"n","汉克":"n","老杰克":"s","维斯珀":"m","泡芙":"s","小泡芙":"s","格雷":"n","艾斯特尔":"d","塞西莉亚":"h","赛勒涅":"c","赛壬娜":"s","赛拉菲娜":"n","赛拉斯":"e","赛西尔":"s","赛薇拉":"m","塞琳":"h","塞蕾娜":"n","希尔薇":"e","艾尔菲":"e","银枝婆婆":"n","阿瑶":"n","贝阿特丽丝":"m","维蕾娜·圣罗兰":"d","艾莉希亚·圣瓦伦丁":"h","奥蕾莉丝·蒂娜":"d","贝拉·冯·海因茨":"h","洛兰伯爵":"h","玛莎大婶":"h","大副老约翰":"s","珊瑚姬":"s","诺艾尔":"h","露丝卡":"d","薇奥拉":"e","汐琳":"s","瑟兰":"m","瑟莉丝":"d","法芙娜":"d","莫妮卡":"n","温妮":"h","格蕾塔":"s","艾米雅":"h","丝黛拉":"m","布兰琪":"h","奥莉薇亚":"e","伊索尔德":"h","凯瑟琳":"h","尤菲":"m","希尔瓦娜":"e","卡西娅":"m","海伦娜":"s","星汐":"c","阿丽亚":"c","维罗妮卡":"m","米洛拉":"s","艾尔莎":"n","伊莲娜":"n","绯雪圣礼使":"h","圣诞老人":"h","女圣诞老人":"h","莉薇":"e","塞拉菲尔":"c","奥蕾拉":"c","玛尔戈斯":"m","伊芙蕾":"m","克洛维斯":"m","维斯塔":"m","墨尔维斯":"m","卡拉":"m","阿撒托莉":"m","玛尔菲":"m","梅根":"h","花婆梅根":"h","麦饼摊阿婆":"h","鲍勃":"n","车夫鲍勃":"n","老车夫":"n","艾达":"h","卖花婆":"h","鹿裔卖花婆":"h","皮特":"h","鞋匠皮特":"h","老修鞋匠":"h","达伦":"h","码头工达伦":"h","里昂":"n","吟游诗人里昂":"n","阿杏":"s","渔娘阿杏":"s","老吉姆":"s","吉姆":"s","奥莉":"e","露西尔":"h","克里斯汀":"m","赫斯缇亚":"d","克莉丝塔":"d","雷欧妮":"d","阿芙罗拉":"d","伊格妮丝":"d","西尔维娜":"d","索拉娅":"d","莉丝贝特":"m","芭芭拉":"n","德丽莎":"h","达芙妮":"n","尤金妮娅":"h","帕梅拉":"n","罗薇娜":"e","卡门":"s","法蒂玛":"m","娜奥米":"s","莎乐美":"m","米涅瓦":"v","奥黛丽":"m","罗克珊娜":"m","蕾吉娜":"d","耶洗别":"i","苏茜":"m","Susie":"m","三红娘":"c","三红":"c","艾克西亚":"c","Exia":"c"};topWin.__eldNpcFac=_ELD_NPC_FAC;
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
var _ELD_PORTRAIT_ALIAS={"Florence":"芙萝伦丝","碧波领航员":"芙萝伦丝","Matilda":"玛蒂尔达","绯焰炮娘":"玛蒂尔达","Scarlett":"斯卡蕾特","黑帆魅影":"斯卡蕾特","Pella":"佩拉","珊瑚拾宝娘":"佩拉","Corinna":"科琳娜","蒸汽兔匠":"科琳娜","Nereia":"奈丽雅","浪涛吟唱者":"奈丽雅","Amira":"阿米拉","星井观星巫女":"阿米拉","Tamara":"塔玛拉","烈阳锻炉之狮":"塔玛拉","Janna":"迦娜","琥珀盐泉老板娘":"迦娜","Nadia":"娜迪亚","残帆毒蝎姬":"娜迪亚","Yasmin":"雅斯敏","丝路驼铃领队":"雅斯敏","Nefertari":"妮菲塔丽","沉沙守陵圣女":"妮菲塔丽","Lucille":"露西尔","圣银守誓者":"露西尔","Christine":"克里斯汀","绯烬女爵":"克里斯汀","流浪剑士巫妖":"尼希尔","晨露守铃娘":"蜜铃","巡原采盐娘":"铃薇","寒冰抱坛兔":"雪糯","冰窖守酒师":"米霜","橡果怪力妖精":"青芽","铃兰哭包药灵":"铃露","Nihil":"尼希尔","余生剑士":"尼希尔","Miling":"蜜铃","Lingwei":"铃薇","Xuenuo":"雪糯","Mishuang":"米霜","Qingya":"青芽","Linglu":"铃露","馄饨":"空条馄饨","Sarah":"莎拉","赤狼女王":"莎拉","Nana":"娜娜","小红":"娜娜","灵罗娃娃":"格温","艾玛":"修女艾玛","白露":"掌柜白露","汉克":"老木匠汉克","老杰克":"潜渊老杰克","维斯珀":"维斯珀·暗潮","泡芙":"帕芙","小泡芙":"帕芙","格雷":"灰鼠","艾斯特尔":"艾丝特尔","塞西莉亚":"赛西莉亚","赛勒涅":"塞勒涅","赛壬娜":"塞壬娜","赛拉菲娜":"塞拉菲娜","赛拉斯":"塞拉斯","赛西尔":"塞西尔","赛薇拉":"塞薇拉","塞琳":"赛琳","塞蕾娜":"赛蕾娜","希尔薇":"希尔薇娅","艾尔菲":"艾尔菲娜","银枝婆婆":"银枝","阿瑶":"瑶瑶","贝阿特丽丝":"贝阿朵莉丝","维蕾娜·圣罗兰":"维蕾娜","艾莉希亚·圣瓦伦丁":"艾莉希亚","奥蕾莉丝·蒂娜":"奥蕾莉丝","贝拉·冯·海因茨":"贝拉","洛兰伯爵":"洛兰","玛莎大婶":"玛莎","大副老约翰":"老约翰","珊瑚姬":"米拉蕾娅","绯雪圣礼使":"诺艾尔","圣诞老人":"诺艾尔","女圣诞老人":"诺艾尔","莉薇":"奥莉薇亚","奥莉":"奥莉薇亚","花婆梅根":"梅根","麦饼摊阿婆":"梅根","车夫鲍勃":"鲍勃","老车夫":"鲍勃","卖花婆":"艾达","鹿裔卖花婆":"艾达","鞋匠皮特":"皮特","老修鞋匠":"皮特","码头工达伦":"达伦","吟游诗人里昂":"里昂","渔娘阿杏":"阿杏","吉姆":"老吉姆","绯冠魅皇":"莉丝贝特","法莉谢尔":"莉丝贝特","赤狱女王":"赫卡蒂娅","赤曜焚冠":"赫卡蒂娅","黑曜大锻主":"维尔加","暗砂摆渡主":"冥织","星门大狱长":"刻尔维娅","审讯女官":"赛芙琳","绯伞女大公":"莫莉亚","赤冠圣焰":"赫斯缇亚","白雪圣咏":"克莉丝塔","黑曜圣雷":"雷欧妮","晨辉双圣":"阿芙罗拉","熔雷女爵":"伊格妮丝","极夜星冰":"西尔维娜","圣渊暗冕":"索拉娅","断骨债母":"芭芭拉","伪善白莲":"德丽莎","血账修女":"德丽莎","欺雪绿茶":"达芙妮","剥皮金丝雀":"尤金妮娅","坠崖笑鸦":"帕梅拉","枯叶疯精":"罗薇娜","赤海剥帆":"卡门","沙海榨水":"法蒂玛","溺歌暗礁":"娜奥米","黑蛛毒寡妇":"莎乐美","碎瓷毒娘":"米涅瓦","血浴屠爵":"奥黛丽","篡魂冰后":"罗克珊娜","暴虐赤鳞":"蕾吉娜","赤链焚魂":"耶洗别","Susie":"苏茜","三红":"三红娘","艾克西亚":"三红娘","Exia":"三红娘","能天使艾克西亚":"三红娘"};
var _ELD_PORTRAIT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["丝缇娜","伊丽丝","伊瑟琳","伊芙琳","伊莎贝拉","佩妮","修女艾玛","克劳德","克劳迪娅","克拉拉","克洛伊","克莱尔","克蕾雅","凛晶","加雷斯","卡洛琳","卡特琳娜","卡珊德拉","卡琳娜","卡蜜拉","卢克蕾齐娅","可可","叽咕","塞勒涅","塞壬娜","塞拉斯","塞拉菲娜","塞莱斯蒂娅","塞薇拉","塞西尔","夏洛特","夜璃","奥古斯都","奥德里奇","奥菲莉亚","奥萝拉","奥蕾莉丝","妮可拉","安洁","小铛","巴克","巴博萨","巴尔克","巴尔萨泽","巴顿","布伦希尔德","布伦达","布蕾尔","希娅","希尔芙","希尔菲","希尔薇娅","希尔达","希波吕忒","希露","帕芙","幽璃","幽纱","德拉科","扎哈拉","托比","掌柜白露","星岚","星璃","星遥","晴羽","朱迪思","枫影","格温","格温多琳","梅琳","梅菲丝","汐雅","沙琳","洛兰","洛琳","洛蒂","洛蕾莱","涅菲莉娅","温蒂","潜渊老杰克","灰鼠","炽绒","烈影","烬翼","爱茵莱斯特","玛拉基","玛格丽特","玛格达","玛琳娜","玛莎","珀光","珊妮","琴音","瑟琳娜","瑶瑶","璃月","瓦伦","瓦伦蒂娜","瓦尔基娅","瓦莱丽亚","白果","碎岩","科莱特","米娅","米拉蕾娅","米拉贝尔","米莉","米莉亚","米蕾娅","米露","粟米","糯糯","索兰雅","索林","索菲亚","织月","绒雪","绯夜","绯晶","绯莉娅","绯蕊","维克托","维多利亚","维奥莱特","维拉","维斯珀·暗潮","维蕾娜","绵朵","缇娅","罗莎琳德","翠蔓","翠鳞","老木匠汉克","老约翰","艾丝特尔","艾尔菲娜","艾拉丝","艾琳娜","艾莉希亚","艾莉诺","艾薇琳","芙兰卡","芙洛拉","芙蕾丝","芙蕾雅","芬里尔娅","芷兰","莉亚娜","莉兹","莉莉丝","莉莉姆","莉莉安","莉薇娅","莓糖","莫德","莫瑞丝","莫甘娜","莫里斯","莱拉","莹泡","菲奥娜","菲尔","菲莉丝","菲雪","萝丝","萨菲拉","蒂芙尼","蕾娜","蕾拉妮","蕾欧娜","蕾蒂西亚","蕾雯","薇尔","薇薇安","西格莉德","诺克蒂娅","诺拉","诺薇娅","贝拉","贝琳达","贝阿朵莉丝","赛琳","赛蕾娜","赛西莉亚","赤岩","赤璃","赫莲娜","银枝","阿塔兰忒","阿斯塔莉亚","阿斯特丽德","阿斯特拉","阿莱莎","阿黛尔","雪绒","雪莉","雷娜塔","霜翼","露娜","露米娜","露芽","露蜜儿","露西娅","露露","风铃","黛安娜","黛西","诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆","露西尔","克里斯汀","空条馄饨","莎拉","娜娜","尼希尔","蜜铃","铃薇","雪糯","米霜","青芽","铃露","芙萝伦丝","玛蒂尔达","斯卡蕾特","佩拉","科琳娜","奈丽雅","阿米拉","塔玛拉","迦娜","娜迪亚","雅斯敏","妮菲塔丽","切莱丝特","比安卡","索蕾娅","佩特拉","缪琳","洛蕾塔","瓦妮莎","珂赛特","娜塔莎","洛伦佐"]);
var _ELD_PORTRAIT2_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆"]);
function _eldIsPortraitCdnOn(){
try{var v=topWin.localStorage.getItem('eld_vn_cdn');if(v==='1')return true;if(v==='0')return false;}catch(e){}
return !!_ELD_PORTRAIT_CDN_ENABLED;
}
if(_ELD_P5_COMMIT){Object.keys(_ELD_PORTRAIT5_SET).forEach(function(k){_ELD_PORTRAIT_SET[k]=1;});}
if(_ELD_P7_COMMIT){Object.keys(_ELD_PORTRAIT7_SET).forEach(function(k){_ELD_PORTRAIT_SET[k]=1;});}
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7700')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7700');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
  var CUR_VER=((topWin.__eldHotManifest&&topWin.__eldHotManifest.version)||(topWin.__eldManifest&&topWin.__eldManifest.version)||'7.7.0');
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
  function getTag(){var mf=getMf();return String((mf&&mf.tag)||'v7.7.0');}
  function getExpectVer(k){
    var mf=getMf();
    var mv=(mf&&mf.modules&&mf.modules[k]&&mf.modules[k].ver)||'';
    return String(mv||(mf&&mf.version)||'7.7.0');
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
      var ver=String((mf&&mf.version)||'7.7.0');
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
