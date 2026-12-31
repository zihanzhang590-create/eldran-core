/* @eld-ver:7.9.1 */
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
function _eldIsOurName(s){var t=String(s||'');return t.indexOf('红玫瑰与白荆棘')!==-1||t.indexOf('紅玫瑰與白荊棘')!==-1;}
function _eldHasCardDom(){try{var c=doc.getElementById('chat');if(!c)return false;if(c.querySelector('.eld-sp-card,.custom-eld-sp-card,.eld-craft-mount,.eld-var-seal'))return true;var ms=c.querySelectorAll('.mes');for(var i=Math.max(0,ms.length-4);i<ms.length;i++){var tx=(ms[i].textContent||'');if(tx.indexOf('[StatusPanel]')!==-1||tx.indexOf('[降临铭刻]')!==-1||tx.indexOf('旅 人 登 记')!==-1||tx.indexOf('命途星盘已铭刻')!==-1)return true;}return false;}catch(e){return false;}}
function isCurrentCard(){try{var ctx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(!ctx)return true;var cid=ctx.characterId;var ch=(cid!==undefined&&cid!==null&&cid!==''&&ctx.characters)?ctx.characters[cid]:null;if(!ch&&cid!==undefined&&cid!==null&&cid!==''&&Array.isArray(ctx.characters)){for(var ci=0;ci<ctx.characters.length;ci++){var c0=ctx.characters[ci];if(c0&&(String(ci)===String(cid)||c0.avatar===cid)){ch=c0;break;}}}if(ch){if(_eldIsOurName(ch.name))return true;var th=ch.data&&ch.data.extensions&&ch.data.extensions.tavern_helper;if(th&&Array.isArray(th.scripts)&&th.scripts.some(function(sc){return sc&&(sc.id==='eld-core-engine-v47-lite'||sc.id==='eld-core-hot-loader-v670');}))return true;if(typeof ch.name==='string'&&ch.name.trim()&&!_eldIsOurName(ch.name)){return _eldHasCardDom();}return false;}if(_eldIsOurName(ctx.name2))return true;if(_eldHasCardDom())return true;return false;}catch(e){return true;}}
function isStreaming(){try{var stp=doc.getElementById('mes_stop')||doc.querySelector('.mes_stop');if(stp&&stp.offsetParent!==null&&!stp.classList.contains('displayNone')){var cs=topWin.getComputedStyle?topWin.getComputedStyle(stp):null;if(!cs||(cs.display!=='none'&&cs.visibility!=='hidden'&&parseFloat(cs.opacity||'1')>0.02))return true;}return doc.body.classList.contains('is_generating');}catch(e){return false;}}
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function fillBox(t,send){var ta=doc.getElementById('send_textarea');if(!ta)return false;ta.value=t;ta.dispatchEvent(new Event('input',{bubbles:true}));ta.dispatchEvent(new Event('change',{bubbles:true}));ta.focus();if(send)setTimeout(function(){var b=doc.getElementById('send_but');if(b)b.click();},120);return true;}
['__eldBattleObserver','__eldWealthObserver','__eldCraftObs','__eldCoreObs','__eldCcHealObs'].forEach(function(k){if(topWin[k]){try{topWin[k].disconnect();}catch(e){}topWin[k]=null;}});
topWin.__eldObservedChat=null;topWin.__eldObservedCcChat=null;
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
else if(k==='在场人物'||k==='在场'){var _sa=[];if(v&&v!=='无'&&v!=='空'){var _scC='',_scD=0;for(var _sj=0;_sj<v.length;_sj++){var _sCh=v[_sj];if(_sCh==='{'||_sCh==='('||_sCh==='（')_scD++;else if((_sCh==='}'||_sCh===')'||_sCh==='）')&&_scD>0)_scD--;if(_scD===0&&/[、,，;；|｜]/.test(_sCh)){if(_scC.trim())_sa.push(_scC.trim());_scC='';continue;}_scC+=_sCh;}if(_scC.trim())_sa.push(_scC.trim());}r.在场人物=_sa;}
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
var _ELD_HB_GZ = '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';
var _ELD_ST_GZ = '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';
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 98 && doc.getElementById('eld-float-bgm') && doc.getElementById('eld-float-bgm-style')) {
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
'@keyframes eldOrbPulse{0%,100%{box-shadow:0 0 8px rgba(212,175,55,.42),0 3px 10px rgba(0,0,0,.7),inset 0 0 0 2px rgba(240,220,160,.22)}50%{box-shadow:0 0 16px rgba(242,204,99,.78),0 3px 12px rgba(0,0,0,.78),inset 0 0 0 2px rgba(255,236,178,.42)}}',
'#eld-float-bgm .eld-bar{display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:calc(3px * var(--eld-bar-sc,1));padding:calc(4px * var(--eld-bar-sc,1)) calc(6px * var(--eld-bar-sc,1));max-width:100%;background:linear-gradient(180deg,rgba(26,21,14,0.97),rgba(13,10,7,0.98));border:1px solid #8a7142;border-radius:3px;box-shadow:0 6px 18px rgba(0,0,0,0.75),inset 0 1px 0 rgba(255,236,184,0.16);font-size:calc(11px * var(--eld-bar-sc,1));color:#eadcb8;}',
'#eld-float-bgm.collapsed .eld-bar{display:none;}',
'#eld-float-bgm .eld-orbs{display:none;gap:5px;align-items:center;flex-wrap:wrap;max-width:100%;}',
'#eld-float-bgm.collapsed .eld-orbs{display:flex;}',
'#eld-float-bgm .eld-orb{width:calc(38px * var(--eld-bar-sc,1));height:calc(38px * var(--eld-bar-sc,1));border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(44,35,21,0.96),rgba(14,11,7,0.98));border:1.5px solid #b59245;box-shadow:0 4px 14px rgba(0,0,0,0.78),inset 0 0 0 2px rgba(240,220,160,0.16);color:#f0cf78;font-size:calc(15px * var(--eld-bar-sc,1));display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;backdrop-filter:blur(4px);touch-action:none;transition:border-color .16s,transform .1s;}',
'#eld-float-bgm .eld-orb:hover{border-color:#ffe082;transform:scale(1.04);}',
'#eld-float-bgm.playing .eld-orb.bgm-orb{border-color:#f0c960;animation:eldOrbPulse 2.4s ease-in-out infinite;}',
'#eld-float-bgm.playing .eld-orb.bgm-orb::after{content:"";position:absolute;top:4px;right:4px;width:6px;height:6px;border-radius:50%;background:radial-gradient(circle,#fff4cc,#e6a832);border:1px solid #2b1d08;box-shadow:0 0 6px rgba(245,204,96,.9);}',
'#eld-float-bgm .eld-grip{color:#7d6c49;cursor:grab;padding:2px 3px;font-size:calc(11px * var(--eld-bar-sc,1));line-height:1;flex-shrink:0;touch-action:none;}',
'#eld-float-bgm .eld-btn{cursor:pointer;color:#e3c16f;border:1px solid #665331;background:linear-gradient(180deg,#241c12,#17120b);border-radius:2px;padding:calc(3px * var(--eld-bar-sc,1)) calc(6px * var(--eld-bar-sc,1));white-space:nowrap;line-height:1.3;flex-shrink:0;touch-action:manipulation;font-family:inherit;font-size:inherit;display:inline-flex;align-items:center;justify-content:center;min-height:24px;transition:border-color .14s,color .14s;}',
'#eld-float-bgm .eld-btn:hover{border-color:#d4af37;color:#fff2c2;}',
'#eld-float-bgm #eld-bgm-pb{flex:0 1 auto;min-width:52px;max-width:calc(118px * var(--eld-bar-sc,1));overflow:hidden;text-overflow:ellipsis;display:inline-block;}',
'#eld-float-bgm .eld-btn:active,#eld-float-bgm .eld-min:active{background:#332614;color:#fff;}',
'#eld-float-bgm .eld-min{cursor:pointer;color:#e8d9b0;border:1px solid #665331;background:linear-gradient(180deg,#241c12,#17120b);border-radius:2px;padding:calc(3px * var(--eld-bar-sc,1)) calc(7px * var(--eld-bar-sc,1));font-size:inherit;line-height:1.3;min-width:24px;min-height:24px;text-align:center;flex-shrink:0;touch-action:manipulation;font-family:inherit;display:inline-flex;align-items:center;justify-content:center;}',
'@media (max-width:480px){#eld-float-bgm .eld-bar{gap:3px;padding:4px 5px;font-size:calc(11px * var(--eld-bar-sc,1));}#eld-float-bgm .eld-btn{padding:4px 6px;min-width:28px;min-height:28px;}#eld-float-bgm #eld-bgm-pb{max-width:86px;min-width:46px;}#eld-float-bgm .eld-min{padding:4px 7px;min-width:26px;min-height:28px;}}',
'@media (max-width:400px){#eld-float-bgm .eld-blbl{display:none;}#eld-float-bgm #eld-bgm-pb{max-width:70px;min-width:42px;}}',
'#eld-hb-modal{position:fixed !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;width:100% !important;height:100% !important;height:100dvh !important;margin:0 !important;z-index:2147483000 !important;background:rgba(5,4,3,0.84) !important;backdrop-filter:blur(2px) !important;display:flex !important;align-items:center !important;justify-content:center !important;padding:52px 12px 24px !important;font-family:Georgia,"Songti SC",serif !important;touch-action:manipulation;}',
'#eld-hb-modal .hb-card{position:relative;width:100%;max-width:420px;max-height:100%;background:radial-gradient(110% 42% at 50% 0%,rgba(212,175,55,.10),transparent 60%),linear-gradient(180deg,#16120b,#0c0a07);border:1px solid #967b45;border-radius:3px;display:flex;flex-direction:column;overflow:hidden;color:#d6c69c;box-shadow:0 12px 34px rgba(0,0,0,0.88),inset 0 1px 0 rgba(255,236,184,.14);}',
'#eld-hb-modal .hb-head{flex-shrink:0;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;background:linear-gradient(180deg,#211a10,#15100a);border-bottom:1px solid rgba(201,162,74,.38);}',
'#eld-hb-modal .hb-title{font-size:13.5px;color:#f5ead0;letter-spacing:2px;font-weight:bold;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-shadow:0 1px 6px rgba(240,210,130,.24);}',
'#eld-hb-modal .hb-x{flex-shrink:0;cursor:pointer;color:#f3e7c6;border:1px solid #8a7243;background:linear-gradient(180deg,#302213,#21170d);border-radius:2px;padding:5px 11px;font-size:12px;font-family:inherit;line-height:1.2;touch-action:manipulation;}',
'#eld-hb-modal .hb-x:active{background:#4a321a;color:#fff;}',
'#eld-hb-modal .hb-tabs{flex-shrink:0;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:7px 10px;background:#130f0a;border-bottom:1px solid #332a1b;}',
'#eld-hb-modal .hb-tab{cursor:pointer;text-align:center;font-size:11px;padding:6px 2px;background:linear-gradient(180deg,#1f1910,#16110b);border:1px solid #443822;border-radius:2px;color:#b09a6e;touch-action:manipulation;transition:border-color .14s,color .14s;}',
'#eld-hb-modal .hb-tab.act{border-color:#d4af37;border-bottom:2px solid #ffe082;background:linear-gradient(180deg,#302514,#21190d);color:#fff2c2;font-weight:bold;}',
'#eld-hb-modal .hb-body{padding:10px 12px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;font-size:11px;line-height:1.55;flex:1;min-height:0;}',
'#eld-hb-modal .hb-sec{margin-bottom:9px;padding-bottom:7px;border-bottom:1px dashed #2e2618;}',
'#eld-hb-modal .hb-sec:last-child{border-bottom:none;margin-bottom:0;}',
'#eld-hb-modal .hb-h{color:#ebd083;font-weight:bold;font-size:11.5px;margin-bottom:4px;padding-left:6px;border-left:2.5px solid #d4af37;}',
'#eld-hb-modal .hb-li{margin:2px 0;color:#d6c69c;}',
'#eld-hb-modal .hb-tag{display:inline-block;padding:0 4px;margin-right:3px;border-radius:2px;font-size:9.5px;background:#211a0f;border:1px solid #5c4b2e;color:#e3c16f;}',
'#eld-hb-modal .hb-foot{flex-shrink:0;padding:8px 10px;background:#14100a;border-top:1px solid #3d3421;}',
'#eld-hb-modal .hb-foot-btn{width:100%;cursor:pointer;padding:8px;background:linear-gradient(180deg,#302514,#21180d);border:1px solid #9c8048;border-radius:2px;color:#f5ead0;font-family:inherit;font-size:12px;letter-spacing:2px;touch-action:manipulation;}',
'#eld-hb-modal .hb-foot-btn:active{background:#45341b;color:#fff;}',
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
['eld-float-bgm', 'eld-float-bgm-style', 'eld-hb-modal', 'eld-ui-pop', 'eld-ui-modal', 'eld-acq-modal'].forEach(function (id) {
var nodes = doc.querySelectorAll('#' + id);
for (var i = 0; i < nodes.length; i++) nodes[i].remove();
});
try { if (topWin.__eldAcq && typeof topWin.__eldAcq.clearPrompt === 'function') topWin.__eldAcq.clearPrompt(); } catch (e) {}
try { delete topWin.__eldBgm; } catch (e) { topWin.__eldBgm = null; }
}
topWin.__eldBgm = {
ver: 98, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
function ensureStatusCss() {
var SID = 'eld-sp-global-style';
var old = doc.getElementById(SID);
if (old && old.getAttribute('data-v') === '7910') return;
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
['.eld-sp-qbar', 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:7px;padding-top:6px;border-top:1px dashed #3d3421;'],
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
['#eld-sp-portrait-pop .eld-pp-act', 'cursor:pointer !important;padding:4px 9px !important;border-radius:4px !important;font-size:10.5px !important;font-family:inherit !important;line-height:1.3 !important;'],
['#chat .mes_text .eld-var-seal', 'display:flex !important;align-items:center !important;justify-content:center !important;gap:9px !important;margin:9px auto 2px !important;padding:0 !important;width:100% !important;max-width:460px !important;line-height:1 !important;white-space:nowrap !important;user-select:none !important;font-style:normal !important;'],
['#chat .mes_text .eld-var-seal::before', 'content:"" !important;flex:1 1 28px !important;height:1px !important;min-width:18px !important;background:linear-gradient(90deg,transparent 0%,rgba(201,162,74,.25) 35%,rgba(227,193,111,.82) 100%) !important;'],
['#chat .mes_text .eld-var-seal::after', 'content:"" !important;flex:1 1 28px !important;height:1px !important;min-width:18px !important;background:linear-gradient(90deg,rgba(227,193,111,.82) 0%,rgba(201,162,74,.25) 65%,transparent 100%) !important;'],
['#chat .mes_text .eld-var-seal-pill', 'display:inline-flex !important;align-items:center !important;gap:5px !important;padding:3px 11px !important;border-radius:2px !important;border:1px solid rgba(201,162,74,.56) !important;background:linear-gradient(180deg,rgba(32,25,15,.94),rgba(17,13,8,.97)) !important;box-shadow:0 2px 8px rgba(0,0,0,.48),inset 0 1px 0 rgba(255,236,184,.16) !important;color:#e8d39c !important;font-family:Georgia,"Songti SC",serif !important;font-size:10.5px !important;letter-spacing:1.4px !important;white-space:nowrap !important;font-style:normal !important;line-height:1.25 !important;'],
['#chat .mes_text .eld-var-seal-star', 'color:#f2ce6e !important;font-size:9px !important;text-shadow:0 0 6px rgba(242,206,110,.5) !important;line-height:1 !important;'],
['body.eld-pc-mode #chat .mes_text .eld-var-seal', 'max-width:560px !important;'],
['body.eld-pc-mode #chat .mes_text .eld-var-seal-pill', 'font-size:11.5px !important;padding:3.5px 13px !important;'],
['body.eld-skin-frost #chat .mes_text .eld-var-seal::before', 'background:linear-gradient(90deg,transparent 0%,rgba(115,175,220,.25) 35%,rgba(154,214,255,.8) 100%) !important;'],
['body.eld-skin-frost #chat .mes_text .eld-var-seal::after', 'background:linear-gradient(90deg,rgba(154,214,255,.8) 0%,rgba(115,175,220,.25) 65%,transparent 100%) !important;'],
['body.eld-skin-frost #chat .mes_text .eld-var-seal-pill', 'border-color:rgba(115,175,220,.58) !important;background:linear-gradient(180deg,rgba(18,32,48,.94),rgba(10,18,28,.97)) !important;box-shadow:0 2px 8px rgba(0,0,0,.48),inset 0 1px 0 rgba(190,232,255,.16) !important;color:#d6ecff !important;'],
['body.eld-skin-frost #chat .mes_text .eld-var-seal-star', 'color:#9ee2ff !important;text-shadow:0 0 6px rgba(140,218,255,.55) !important;'],
['body.eld-skin-crimson #chat .mes_text .eld-var-seal::before', 'background:linear-gradient(90deg,transparent 0%,rgba(194,82,110,.28) 35%,rgba(232,120,148,.82) 100%) !important;'],
['body.eld-skin-crimson #chat .mes_text .eld-var-seal::after', 'background:linear-gradient(90deg,rgba(232,120,148,.82) 0%,rgba(194,82,110,.28) 65%,transparent 100%) !important;'],
['body.eld-skin-crimson #chat .mes_text .eld-var-seal-pill', 'border-color:rgba(194,82,110,.6) !important;background:linear-gradient(180deg,rgba(38,14,22,.94),rgba(20,7,11,.97)) !important;box-shadow:0 2px 8px rgba(45,6,16,.55),inset 0 1px 0 rgba(255,204,220,.16) !important;color:#ffdce6 !important;'],
['body.eld-skin-crimson #chat .mes_text .eld-var-seal-star', 'color:#ff9eb8 !important;text-shadow:0 0 6px rgba(255,140,174,.55) !important;'],
['.eld-sp-card', 'position:relative;border-radius:3px;border-color:#7d663d;background:radial-gradient(120% 42% at 50% 0%,rgba(212,175,55,.11) 0%,transparent 62%),linear-gradient(180deg,#18140d 0%,#0b0906 100%);box-shadow:0 8px 22px rgba(0,0,0,.66),inset 0 1px 0 rgba(255,236,184,.12);'],
['.eld-sp-card::before,.eld-sp-card::after', 'content:"";position:absolute;width:10px;height:10px;pointer-events:none;z-index:2;opacity:.78;'],
['.eld-sp-card::before', 'top:3px;left:3px;border-top:1.5px solid #d4af37;border-left:1.5px solid #d4af37;'],
['.eld-sp-card::after', 'bottom:3px;right:3px;border-bottom:1.5px solid #d4af37;border-right:1.5px solid #d4af37;'],
['.eld-sp-hd', 'position:relative;border-bottom-color:rgba(201,162,74,.32);padding-bottom:7px;margin-bottom:7px;'],
['.eld-sp-hd::after', 'content:"";position:absolute;left:0;right:0;bottom:-3px;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,.55),transparent);pointer-events:none;'],
['.eld-sp-brand', 'color:#f5ead0;text-shadow:0 1px 8px rgba(240,210,130,.24);'],
['.eld-sp-lv', 'background:linear-gradient(90deg,rgba(42,32,16,.92),rgba(24,18,10,.95));border-color:#6e5934;border-left:2.5px solid #d4af37;border-radius:2px;'],
['.eld-sp-meta', 'background:rgba(16,13,9,.88);border-color:#352c1c;border-radius:2px;'],
['.eld-sp-bt', 'position:relative;height:8px;background:#130f0a;border-color:#443822;border-radius:1.5px;box-shadow:inset 0 1px 3px rgba(0,0,0,.78);'],
['.eld-sp-bt::after', 'content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 24.4%,rgba(0,0,0,.3) 24.4% 25.4%);pointer-events:none;z-index:2;'],
['.eld-bf-hp', 'background:linear-gradient(90deg,#7a1d18 0%,#c4352b 65%,#e35448 100%);box-shadow:inset 0 1px 0 rgba(255,200,195,.32);transition:width .22s ease;'],
['.eld-bf-mp', 'background:linear-gradient(90deg,#1d4f85 0%,#3884cf 72%,#5eaaf5 100%);box-shadow:inset 0 1px 0 rgba(210,236,255,.32);transition:width .22s ease;'],
['.eld-bf-ex', 'background:linear-gradient(90deg,#805f1e 0%,#cfa13e 70%,#f0ca68 100%);box-shadow:inset 0 1px 0 rgba(255,244,195,.34);transition:width .22s ease;'],
['.eld-sp-cell', 'background:linear-gradient(180deg,rgba(24,19,13,.92),rgba(15,12,8,.95));border-color:#352c1c;border-radius:2px;box-shadow:inset 0 1px 0 rgba(255,240,200,.04);'],
['.eld-sp-qbtn', 'background:linear-gradient(180deg,#241d12,#17120b);border-color:#665331;border-radius:2px;transition:border-color .14s,background .14s,color .14s;box-shadow:inset 0 1px 0 rgba(255,240,200,.07);'],
['.eld-sp-qbtn:hover', 'border-color:#d4af37;background:linear-gradient(180deg,#302617,#20180e);color:#fff2c2;'],
['.eld-sp-ctxbtn', 'background:linear-gradient(180deg,#1d170f,#120e09);border-color:#59482a;border-radius:2px;transition:border-color .14s,color .14s;'],
['.eld-sp-ctxbtn:hover', 'border-color:#d4af37;color:#fff2c2;'],
['.eld-m-sum', 'background:linear-gradient(180deg,#241c12,#17120b);border-color:#6b5836;border-left:2.5px solid #d4af37;border-radius:2px;transition:border-color .14s,background .14s;'],
['.eld-m-sum:hover', 'border-color:#d4af37;background:linear-gradient(180deg,#2e2416,#1f180e);'],
['.eld-q-sum', 'background:linear-gradient(180deg,#241d11,#17120a);border-color:#6b5836;border-left:2.5px solid #e6b84c;border-radius:2px;transition:border-color .14s;'],
['.eld-q-sum:hover', 'border-color:#e6b84c;'],
['.eld-a-sum', 'border-left:2.5px solid var(--abl,#c9a24a);border-radius:2px;'],
['.eld-sc-fold', 'border-left:2.5px solid #5ca4d4;border-radius:2px;'],
['.eld-arr-card', 'border-radius:3px;border-color:rgba(207,162,76,.68);box-shadow:0 6px 20px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,236,184,.14);'],
['body.eld-prose-on #chat .mes_text .eld-sys-line', 'border-left:3px solid #d4af37;background:linear-gradient(90deg,rgba(212,175,55,.13),rgba(20,16,10,.35) 85%);border-top:1px solid rgba(201,162,74,.18);border-bottom:1px solid rgba(201,162,74,.14);border-radius:2px;padding:5px 9px;color:#f3e2b3;'],
['body.eld-skin-frost .eld-sp-card', 'background:radial-gradient(120% 42% at 50% 0%,rgba(115,180,230,.15) 0%,transparent 62%),linear-gradient(180deg,#121d2b 0%,#090f17 100%);border-color:#6a9dc4;'],
['body.eld-skin-frost .eld-sp-card::before', 'border-top-color:#9ed8ff;border-left-color:#9ed8ff;'],
['body.eld-skin-frost .eld-sp-card::after', 'border-bottom-color:#9ed8ff;border-right-color:#9ed8ff;'],
['body.eld-skin-frost .eld-sp-hd::after', 'background:linear-gradient(90deg,transparent,rgba(154,214,255,.55),transparent);'],
['body.eld-skin-frost .eld-sp-lv', 'border-left-color:#8ad2ff;'],
['body.eld-skin-frost .eld-m-sum,body.eld-skin-frost .eld-q-sum', 'border-left-color:#8ad2ff;'],
['body.eld-prose-on.eld-skin-frost #chat .mes_text .eld-sys-line', 'border-left-color:#8ad2ff;background:linear-gradient(90deg,rgba(114,174,224,.15),rgba(12,22,34,.38) 85%);border-top-color:rgba(114,174,224,.2);border-bottom-color:rgba(114,174,224,.14);'],
['body.eld-skin-crimson .eld-sp-card', 'background:radial-gradient(120% 42% at 50% 0%,rgba(196,68,96,.16) 0%,transparent 62%),linear-gradient(180deg,#1f0e15 0%,#0d0609 100%);border-color:#a84458;'],
['body.eld-skin-crimson .eld-sp-card::before', 'border-top-color:#ff8fa8;border-left-color:#ff8fa8;'],
['body.eld-skin-crimson .eld-sp-card::after', 'border-bottom-color:#ff8fa8;border-right-color:#ff8fa8;'],
['body.eld-skin-crimson .eld-sp-hd::after', 'background:linear-gradient(90deg,transparent,rgba(232,120,148,.58),transparent);'],
['body.eld-skin-crimson .eld-sp-lv', 'border-left-color:#ff8fa8;'],
['body.eld-skin-crimson .eld-m-sum,body.eld-skin-crimson .eld-q-sum', 'border-left-color:#ff8fa8;'],
['body.eld-prose-on.eld-skin-crimson #chat .mes_text .eld-sys-line', 'border-left-color:#e06c88;background:linear-gradient(90deg,rgba(201,80,104,.16),rgba(24,10,16,.38) 85%);border-top-color:rgba(201,80,104,.22);border-bottom-color:rgba(201,80,104,.14);']

];
function dualSel(s) {
return s.split(',').map(function (p) {
var c = p.trim(), alt = c.replace(/\.eld-(?!(?:pc-mode|skin-frost|skin-crimson|prose-on|vn-off|sp-folded|sp-mini|b-locked|hp-low|sp-qbar|sp-qbtn|sp-ctxbar|sp-ctxbtn|dlg|sys-line|dm-t-|tod-|vn-|live-tag|diff-|arr-|is-injured|is-fav-high|emo-|audit-|onboard-|wx-|sc-cardbtn|sp-pname|pp-|var-seal)\b)/g, '.custom-eld-');
return alt === c ? c : (c + ',' + alt);
}).join(',');
}
var cssEl = doc.createElement('style');
cssEl.id = SID; cssEl.setAttribute('data-v', '7910');
cssEl.textContent = rawRules.map(function (r) { return dualSel(r[0]) + '{' + r[1] + '}'; }).join('') + '@keyframes eldHpPulse{0%,100%{opacity:1}50%{opacity:.55}}@keyframes eldWxSnow{0%{background-position:0 0}100%{background-position:40px 240px}}@keyframes eldWxRain{0%{background-position:0 0}100%{background-position:-36px 90px}}@keyframes eldWxAurora{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}@keyframes eldWxSand{0%{background-position:0% 0}100%{background-position:200% 0}}';
doc.head.appendChild(cssEl);
var _scSt = doc.getElementById('eld-ui-scale-css'); if (_scSt) doc.head.appendChild(_scSt);
}
ensureStatusCss();
topWin.__eldEnsureStatusCss = ensureStatusCss;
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
    _oVal.onclick=function(ev){ev.stopPropagation();var _oClean=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();var _oTm=_oFin.match(/^【([^】]+)】/),_oTier=_oTm?_oTm[1].replace(/·传家$/,''):'凡铁';var _oRd=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(_oClean),_oTw=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(_oClean),_oShMul=_oRd?0.80:(_oTw?1.35:1.0);var _oShp=_oRd?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(_oTw?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');var _oBaseM=/圣遗|准圣遗/.test(_oTier)?0:(_oTier==='狱'?6500:(_oTier==='史诗'||_oTier==='禁忌'?4500:(_oTier==='魔导'?2200:(_oTier==='精铸'?1000:400))));var _oBp=_oBaseM?(Math.round(_oBaseM*_oShMul).toLocaleString()+' 点（基准'+_oBaseM.toLocaleString()+'×'+_oShMul+'）'):'∞（永不破损）';var _oSk=/圣遗|准圣遗/.test(_oTier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(_oTier==='狱'?'【盾技】熔炉焦盾震(24MP)':(_oTier==='史诗'||_oTier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(_oTier==='魔导'?'【盾技】星辉护盾墙(16MP)':(_oTier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));var _oRows=['<div class="dm-row"><span class="dm-tag">副手盾牌</span><span class="dm-tag">品阶：'+esc(_oTier)+'</span><span class="dm-tag">当前耐久：'+_oDur+'%</span></div>','<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.18.1 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_oShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_oBp+'</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_oSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>'];if(typeof openDetailModal==='function')openDetailModal(_oFin,_oRows.join(''));};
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
[/铁皮硬化药剂/,'🛡️ 战术魔药','战中饮用立即凝结 25% 最大生命值厚实岩肤护盾（战斗V3.18.1实算）。'],
[/圣光解咒露/,'✨ 净化魔药','战中饮用回复 40 HP 并一键清除毒/血/燃/寒/晕/迟缓/抑愈（战斗V3.18.1实算）。'],
[/龙息抗性合剂/,'🐉 抗性魔药','整场战斗对龙息及巨龙吐息伤害减免 25%（战斗V3.18.1实算）。'],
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
{re:/嗜血饮刃/,n:'嗜血饮刃',t:'武器被动',d:'普攻与单体战技自带 12% 生命偷取，对已挂【流血】目标偷取翻倍至 24%（战斗 V3.18.1 实算）。'},
{re:/反震壁垒/,n:'反震壁垒',t:'盾牌专属',d:'持盾格挡或弹反成功时，额外反震攻击者 18% 本次伤害并削弱其下次攻势（战斗 V3.18.1 实算）。'},
{re:/协奏共鸣/,n:'协奏共鸣',t:'副手专属',d:'副手短刃/轻弩/法器连携追击威力额外 +25%，副手铭文触发元素/毒血异常概率翻倍（战斗 V3.18.1 实算）。'},
{re:/疾步迅影/,n:'疾步迅影',t:'防具铭文',d:'常驻闪避 +8%、开战潜行先手 +12%、重甲潜行惩罚降至 -5%，赋予【防具】迅影步法(10MP)（战斗 V3.18.1 实算）。'},
{re:/魔导汲盾/,n:'魔导汲盾',t:'防具铭文',d:'每受击 1 次回复 4% 最大魔力，受魔法/元素直伤时额外生成 8% 最大生命护盾（战斗 V3.18.1 实算）。'},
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
{re:/三只手/,k:'先天资质·奇诡异禀',n:'【资质】三只手',fx:'正：潜行偷袭 +12%、战后金币/战利品 +25%、每战首击顺手窃取目标银币；负：守法城卫与教会初见警惕，穿重甲敏捷惩罚翻倍。',src:'创角自选（V7.9.0 奇诡双刃剑资质）。'},
{re:/夜行孤蝠/,k:'先天资质·奇诡异禀',n:'【资质】夜行孤蝠',fx:'正：夜间/地下城全伤害 +15%、闪避 +10%、每回合末自然回蓝 5%；负：白昼正午露天全伤 -10%、闪避 -6%。',src:'创角自选（V7.9.0 奇诡双刃剑资质）。'},
{re:/试药怪胎/,k:'先天资质·奇诡异禀',n:'【资质】试药怪胎',fx:'正：免疫常规中毒/尸毒，战中饮用药剂回复与护盾 +30%；负：接受圣光/治疗术直接回血 -20%。',src:'创角自选（V7.9.0 奇诡双刃剑资质）。'},
{re:/魔力过载脉/,k:'先天资质·奇诡异禀',n:'【资质】魔力过载脉',fx:'正：魔法/咒术伤 +18%、法术暴击 +8%；负：施放 ≥18MP 技能时 20% 概率反噬自损 5% HP，但换取下次攻击必定暴击。',src:'创角自选（V7.9.0 奇诡双刃剑资质）。'},
{re:/嗜痛狂徒/,k:'先天资质·奇诡异禀',n:'【资质】嗜痛狂徒',fx:'正：受击掉血时将 18% 所受伤害转为自身护盾并回 6% 最大魔力；负：痛觉迟钝从不闪避，常驻闪避率锁死 0%。',src:'创角自选（V7.9.0 奇诡双刃剑资质）。'},
{re:/铜臭嗅觉/,k:'先天资质·奇诡异禀',n:'【资质】铜臭嗅觉',fx:'正：跑商/独立门店收益 +15%、战后搜刮金币 +20%；负：身板偏文弱（最大生命上限 -8%），荣誉骑士初见易轻视。',src:'创角自选（V7.9.0 奇诡双刃剑资质）。'},
{re:/花言巧语/,k:'先天资质·奇诡异禀',n:'【资质】花言巧语',fx:'正：剧情说服/讨价还价/初见好感增益 +25%，战中威慑劝降加成；负：常规物理直伤 -8%。',src:'创角自选（V7.9.0 奇诡双刃剑资质）。'},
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
{re:/探囊取物/,k:'奇技与双持专长',n:'【专长】探囊取物',fx:'解锁主动技【🤏妙手空空(6MP·2T冷却)】：顺手窃取目标金币/药水并令其惊愕失神 1 回合；与【资质】三只手叠加时档位与收益再升一级。',src:'罗布尔黑市「灰鼠」格雷暗门秘卷 / 夜枭蕾雯传授。'},
{re:/双刃协奏/,k:'奇技与双持专长',n:'【专长】双刃协奏',fx:'副手短刃/轻弩/法器连携追击与合击威力额外 +15%，主副手同回合连携命中或触发元素反应时返还主手 15% 耗蓝。',src:'绯月夜行军团长阿莱莎 / 断矛酒馆塞拉菲娜切磋领悟。'},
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.18.1实时实算'))+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.18.1实算）</strong>'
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.18.1 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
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
dk_form:['🐉 龙血局部显化（战斗 V3.18.1 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.18.1 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.18.1 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
};
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V7.9.1 / 战斗 V3.18.1）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V7.9.1 / 战斗 V3.18.1）',[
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
  rows.push('<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.18.1 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_shShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_shBp+'</b>｜当前耐久：<b>'+durInf.dur+'%</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_shSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>');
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
    '弑龙星陨贯心破':'✦ 陨心贯龙：穿甲+15%、暴击+12%，对首领与巨龙再 +10%',
    '白荆棘圣陨灭龙破':'✦ 白荆圣陨：穿甲+15%、暴击+12%，圣陨碎甲延长至 3 回合',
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
var isAoe=(!/单|弑龙星陨贯心[枪破]|白荆棘圣陨灭龙[枪破]/.test(s))&&((tp==='龙息')||/群|全体|范围/.test(mm?mm[0]:'')||/横扫|风暴|箭雨|爆裂|陨|天坠|天罚|终焉|龙息|震荡息|震荡|大圣愈|结界|漩涡|雷链|咏叹|毒雾|齐射|火雨|碎裂爆|穹顶盾|铁壁阵|疾风[枪破]/.test(s));
var mult=(/^白荆棘圣陨灭龙[枪破]$/.test(pureNm)?'×4.80':(/^弑龙星陨贯心[枪破]$/.test(pureNm)?'×4.60':(mp>=65?'×4.40':mp>=36?'×3.10':mp>=16?'×2.25':mp>=8?'×1.65':'×1.25')));
var isHeal=/治愈|圣愈|急救|泉涌|微光|甘露|复苏|净化|净毒|清毒|回春|滋养/.test(s),isShield=/护盾|护壁|御壁|覆甲壁|镜花盾|灵盾|壁垒|守护|庇护|偏折|结界|力场|圆阵|铁壁阵|奥术盾|穹顶盾|圣域阵/.test(s)&&!/反击剑/.test(s);
var isPierce=/魔法|大魔法|咒术/.test(tp)||/破甲|裂甲|碎骨|碎甲|穿透|贯穿|狙击|破阵|贯天|贯心[枪破]|灭龙[枪破]|圣裁|神罚|终焉|坠龙闪|银弹|贯阵|裂穹/.test(s);
var kindStr=isHeal?'💚 治疗/净化':isShield?'🛡️ 护盾/防御':/魔力感知|闪避|潜行|隐匿|蓄势|凝神|夜视侦察|陷阱布置/.test(s)?'✨ 辅助/身法':(isAoe?'💥 范围群攻（主目标85% / 其余60%）':'⚔️ 单体打击（100%）');
var exNotes=[];
if(isPierce)exNotes.push('<div style="color:#ffd57a;">✦ 穿甲特性：无视目标 50% 防具减伤（对【圣遗】穿 25%）。</div>');
if(/弑龙星陨贯心[枪破]|白荆棘圣陨灭龙[枪破]/.test(pureNm))exNotes.push('<div style="color:#ffe082;">🐉 对单破甲终极奥义：强制 50% 穿甲、碎除敌方常规护盾并打断蓄力；骑龙状态下额外触发 <b>+15% 龙魂贯心增伤</b>'+(/^白荆棘圣陨灭龙[枪破]$/.test(pureNm)?'，命中附带【圣陨碎甲】2回合':'')+'。</div>');
if(tp==='圣技'||/圣光|圣裁|神罚|净世|破魔|白荆棘圣陨灭龙[枪破]/.test(s))exNotes.push('<div style="color:#ffe699;">✦ 圣血破魔：对魔族与不死/深渊系最终伤害 ×1.35。</div>');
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
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.18.1 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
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
var _ELD_P7_EX_COMMIT='131c60c2597930c169459f3b8ebc5430c6f26da4';
var _ELD_PORTRAIT7_EXTRA={"莎拉":[{f:'莎拉_ex1.webp',style:'rm',label:'典藏特写'},{f:'莎拉_ex2.webp',style:'rm',label:'赤刃立绘'}]};
var _ELD_PORTRAIT7_EX_BASES=_ELD_P7_EX_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@'+_ELD_P7_EX_COMMIT+'/portraits/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@'+_ELD_P7_EX_COMMIT+'/portraits/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@'+_ELD_P7_EX_COMMIT+'/portraits/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-7/'+_ELD_P7_EX_COMMIT+'/portraits/']:[];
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
try{var acq=JSON.parse(s.getItem('eld_acq_v1_'+c)||'null');if(acq&&Object.keys(acq).length)out.acq=acq;}catch(e){}
try{var wlk=JSON.parse(s.getItem('eld_wlock_v1_'+c)||'null');if(wlk&&Object.keys(wlk).length)out.wlock=wlk;}catch(e){}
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
try{if(extras.acq&&typeof extras.acq==='object'&&Object.keys(extras.acq).length){var curAq=JSON.parse(s.getItem('eld_acq_v1_'+c)||'{}');s.setItem('eld_acq_v1_'+c,JSON.stringify(Object.assign({},curAq,extras.acq)));done.push('故交名录('+Object.keys(extras.acq).length+'人)');}}catch(e){}
try{if(extras.wlock&&typeof extras.wlock==='object'&&Object.keys(extras.wlock).length){var curWl=JSON.parse(s.getItem('eld_wlock_v1_'+c)||'{}');s.setItem('eld_wlock_v1_'+c,JSON.stringify(Object.assign({},curWl,extras.wlock)));done.push('周结算锁');}}catch(e){}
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
if(!ex.acq&&j.acq)ex.acq=j.acq;
if(!ex.wlock&&j.wlock)ex.wlock=j.wlock;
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
buildPanelFromStat:_buildPanelFromStat,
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
if (!card.querySelector('.eld-sp-qbar')) { var _qb = doc.createElement('div'); _qb.className = 'eld-sp-qbar'; _qb.innerHTML = '<button type="button" class="eld-sp-qbtn" data-sp-qact="hb">🗺️ 舆图</button><button type="button" class="eld-sp-qbtn" data-sp-qact="craft">⚒️ 工坊</button><button type="button" class="eld-sp-qbtn" data-sp-qact="est">🏰 政务</button><button type="button" class="eld-sp-qbtn" data-sp-qact="acq">🕊️ 故交</button>'; card.appendChild(_qb); }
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
var _wkL=topWin.__eldWeekLock;
var _wkId=(_wkL&&typeof _wkL.getWeekId==='function')?_wkL.getWeekId(timeTxt):(_dtM?(_dtM[1]+'_'+((parseInt(_dtM[1],10)*372+parseInt(_dtM[2],10)*31+parseInt(_dtM[3],10))-({'一':0,'二':1,'三':2,'四':3,'五':4,'六':5,'日':6,'天':6}[_wkCh]||0))):_wkCh);
var _cxP=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
var _ackKey='eld_payday_ack_'+String((_cxP&&_cxP.chatId)||'def');
var _ackedOld=(topWin.localStorage&&topWin.localStorage.getItem(_ackKey)===_wkId);
var _acked=(_wkL&&_wkL.isClaimed(_wkId,'allPayday','all'))||_ackedOld;
var _claimedShops=(_wkL&&typeof _wkL.getCatKeys==='function')?_wkL.getCatKeys(_wkId,'shops'):[];
var _canUndoPd=(_wkL&&typeof _wkL.canUndo==='function')?_wkL.canUndo(_wkId,'allPayday','all'):false;
var _pdSig=_wkId+'|'+_dLeft+'|'+(_hasGovEst?1:0)+(_hasRetailShop?1:0)+(_hasOffice?1:0)+'|'+(_acked?1:0)+'|'+_claimedShops.length+'|'+(_canUndoPd?1:0);
if(_oldPd&&_oldPd.getAttribute('data-pdsig')===_pdSig)return;
var _srcs=[];if(_hasGovEst)_srcs.push('领地/商产周净利');if(_hasRetailShop)_srcs.push('独立门店纯利');if(_hasOffice)_srcs.push('帝国官职周俸');
var _pdEl=_oldPd||doc.createElement('div');
_pdEl.setAttribute('data-pdsig',_pdSig);
if(_dLeft===0&&!_acked){
_pdEl.className='eld-sp-payday';
var _dedupeNote=_claimedShops.length?('（⚠️ 本周已有 '+_claimedShops.length+' 家门店在门店面板单独结账，请勿重复发放已结门店纯利！）'):'';
var _claimTxt='【💰 周一结算日 · 领取本周收益与官俸】今日已至周一结算日，请统一结算我名下全部未结的'+_srcs.join('、')+_dedupeNote+'，将本周净收益/周俸入账至 /财富，并顺带呈报简短的管家/掌柜周报与本周动态事件，文末同步完整 28 行 [StatusPanel] 与 <UpdateVariable>。';
var _btns=[];
if(_hasGovEst)_btns.push('<button type="button" class="eld-payday-btn" data-sp-qact="est">🏛️ 资产结算</button>');
if(_hasRetailShop)_btns.push('<button type="button" class="eld-payday-btn" data-sp-qact="shop">🏪 门店结账</button>');
_btns.push('<button type="button" class="eld-payday-btn pri" data-sp-draft="'+esc(_claimTxt)+'" data-payday-claim="'+esc(_wkId)+'">💰 一键领钱</button>');
_btns.push('<button type="button" class="eld-payday-btn dim" data-payday-ack="'+esc(_wkId)+'" title="标记本周已领取，下周一自动再次提醒">✓ 已领</button>');
_pdEl.innerHTML='<span>💰 <b>周一领钱日！</b>待结：'+esc(_srcs.join(' + '))+(_claimedShops.length?' <small style="opacity:.8;">(含已单结门店'+_claimedShops.length+'家)</small>':'')+'</span><span class="eld-payday-acts">'+_btns.join('')+'</span>';
}else if(_dLeft===0&&_acked){
_pdEl.className='eld-sp-payday is-soon';
_pdEl.innerHTML='<span>🔒 本周周一收益已结清（'+esc(_srcs.join(' + '))+' · 下周一自动解锁）</span>'+(_canUndoPd?'<span class="eld-payday-acts"><button type="button" class="eld-payday-btn dim" data-payday-undo="'+esc(_wkId)+'" title="仅限60秒内误点未发送时撤销">↩ 误点撤销</button></span>':'');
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
if(_eldIsPortraitCdnOn()&&_ELD_P7_EX_COMMIT&&_ELD_PORTRAIT7_EXTRA[canon]){
var exList=_ELD_PORTRAIT7_EXTRA[canon],exIns=0;
while(exIns<vs.length&&vs[exIns].style==='rm')exIns++;
for(var ei=0;ei<exList.length;ei++){
var exO=exList[ei];
vs.splice(exIns+ei,0,{id:'p7ex:'+exO.f,style:exO.style||'rm',label:exO.label||('增绘#'+(ei+1)),urls:_eldMakeCdnUrls(_ELD_PORTRAIT7_EX_BASES,exO.f)});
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7910')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7910');doneMk.style.display='none';txtEl.appendChild(doneMk);
}catch(e){}
}
function buildStatusCardFromRaw(bodyRaw, savedDet, repTag){
savedDet=savedDet||[];
var plain=String(bodyRaw||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/p>\s*<p[^>]*>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\\r\\n/g,'\n').replace(/\\n/g,'\n');
var kv={};
var keyMap=[['lv',/^等级$/],['title',/^(?:爵位|尊位|血爵|位格|梦阶|冥阶)$/],['hp',/^生命$/],['mp',/^魔力$/],['exp',/^经验$/],['w',/^武器$/],['a',/^防具$/],['bard',/^马铠$/],['acc',/^饰品$/],['sk',/^技能$/],['feat',/^专长$/],['vc',/^副职$/],['wealth',/^财富$/],['rep',/^声望$/],['st',/^状态$/],['loc',/^所在地?$/],['time',/^时间$/],['bag',/^(?:行囊|随身物品|背包)$/],['est',/^不动资产$/],['nbr',/^(?:邻领|领居|邻居领主|周边领主|周边邻领|周边势力)$/],['ptn',/^伴侣$/],['ally',/^(?:队友|眷属)$/],['srv',/^(?:仆从|血仆|供血仆|影侍|灵侍|属从)$/],['slv',/^(?:奴隶|血奴|梦奴|死仆|押犯|俘虏)$/],['mnt',/^(?:坐骑|夜兽|梦兽|骨兽|眷兽)$/],['spr',/^灵体$/],['pres',/^在场人物$/],['qst',/^任务$/]];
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
if(!kv.lv&&!kv.hp&&!kv.loc)return '';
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
return '<div class="eld-sp-card" data-eld-repaired="'+esc(repTag||'1')+'">'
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
var repH=buildStatusCardFromRaw(protectedH, savedDet, '1');
if(!repH)return false;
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
function tryRecoverStatusFromContext(mesEl, isLastAi){
try{
if(!mesEl||isStreaming()||mesEl.getAttribute('is_user')==='true')return false;
var txtEl=mesEl.querySelector('.mes_text');if(!txtEl)return false;
var midAttr=mesEl.getAttribute('mesid');
var mid=(midAttr!==null&&midAttr!=='')?parseInt(midAttr,10):-1;
function _getMvuFloorStat(){
  try{
    var mv=topWin.Mvu;
    if(mv&&typeof mv.getMvuData==='function'){
      if(mid>=0){var d0=mv.getMvuData({type:'message',message_id:mid});if(d0&&d0.stat_data&&d0.stat_data.等级!=null){var _o0=Object.assign({},d0.stat_data);if((!Array.isArray(_o0.随身物品)||!_o0.随身物品.length)&&Array.isArray(_o0.行囊)&&_o0.行囊.length)_o0.随身物品=_o0.行囊.slice();return _o0;}}
      var dc=mv.getMvuData({type:'chat'});if(dc&&dc.stat_data&&dc.stat_data.等级!=null)return Object.assign({},dc.stat_data);
    }
  }catch(e){}
  return getLatestStat();
}
var existing=qAll(mesEl,'eld-sp-card');
if(existing.length){
  var hasReal=false;
  for(var ei=0;ei<existing.length;ei++){var rt=existing[ei].getAttribute('data-eld-repaired');if(rt!=='ctx'&&rt!=='mvu')hasReal=true;}
  if(hasReal){
    for(var ei2=0;ei2<existing.length;ei2++){var rt2=existing[ei2].getAttribute('data-eld-repaired');if(rt2==='ctx'||rt2==='mvu')existing[ei2].remove();}
    return false;
  }
  if(existing.length===1&&existing[0].getAttribute('data-eld-repaired')==='mvu'&&isLastAi){
    var stUp=_getMvuFloorStat();
    if(stUp&&stUp.等级!=null){
      var sigUp=String(stUp.等级)+'|'+(stUp.生命&&stUp.生命.当前)+'/'+(stUp.生命&&stUp.生命.上限)+'|'+(stUp.魔力&&stUp.魔力.当前)+'/'+(stUp.魔力&&stUp.魔力.上限)+'|'+stUp.经验+'|'+(stUp.财富&&stUp.财富.金币)+'|'+(stUp.所在地||'')+'|'+(stUp.时间||'');
      if(existing[0].getAttribute('data-eld-mvu-sig')!==sigUp){
        var _mkP=topWin.__eldFateVault&&topWin.__eldFateVault.buildPanelFromStat;
        var pUp=_mkP?_mkP(stUp).replace(/^\[StatusPanel\]\s*/i,'').replace(/\s*\[\/StatusPanel\]$/i,''):'';
        var hUp=pUp?buildStatusCardFromRaw(pUp,[],'mvu'):'';
        if(hUp){var wUp=doc.createElement('div');wUp.innerHTML=hUp;if(wUp.firstChild){wUp.firstChild.setAttribute('data-eld-mvu-sig',sigUp);existing[0].replaceWith(wUp.firstChild);return true;}}
      }
    }
  }
  return false;
}
if(txtEl.querySelector('iframe[srcdoc*="降临铭刻"]')||(txtEl.textContent||'').indexOf('[降临铭刻]')!==-1)return false;
var ctx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
var rawMes='';
if(ctx&&Array.isArray(ctx.chat)){
  if(mid>=0&&ctx.chat[mid]&&!ctx.chat[mid].is_user){rawMes=String(ctx.chat[mid].mes||'');}
  else if(isLastAi){
    for(var ci=ctx.chat.length-1;ci>=0;ci--){
      if(ctx.chat[ci]&&!ctx.chat[ci].is_user&&typeof ctx.chat[ci].mes==='string'&&ctx.chat[ci].mes.indexOf('[降临铭刻]')===-1){
        rawMes=ctx.chat[ci].mes;break;
      }
    }
  }
}
var repH='',tag='',mvuSig='';
if(rawMes&&rawMes.indexOf('[StatusPanel]')!==-1&&rawMes.indexOf('[/StatusPanel]')!==-1){
  var sm=rawMes.match(/\[StatusPanel\]([\s\S]*?)\[\/StatusPanel\]/i);
  if(sm){repH=buildStatusCardFromRaw(sm[1],[],'ctx');tag='ctx';}
}
if(!repH&&isLastAi&&(mid!==0)){
  var _splitOn=false;try{_splitOn=topWin.localStorage.getItem('eld_mvu_split_mode')==='1';}catch(e){}
  var _hasMvuObj=false;try{var _mvCk=topWin.Mvu;if(_mvCk&&typeof _mvCk.getMvuData==='function'){var _mdCk=(mid>=0?_mvCk.getMvuData({type:'message',message_id:mid}):null)||_mvCk.getMvuData({type:'chat'});_hasMvuObj=!!(_mdCk&&_mdCk.stat_data&&_mdCk.stat_data.等级!=null);}}catch(e){}
  var hasVarHint=(_splitOn||_hasMvuObj||rawMes.indexOf('<UpdateVariable>')!==-1||rawMes.indexOf('<StatusPlaceHolderImpl')!==-1||!!txtEl.querySelector('.eld-var-seal')||/本[轮輪][变變][量数數]已更新/.test(txtEl.textContent||''));
  if(hasVarHint){
    var st0=_getMvuFloorStat();
    var _mkP0=topWin.__eldFateVault&&topWin.__eldFateVault.buildPanelFromStat;
    if(st0&&st0.等级!=null&&_mkP0){
      var pRaw=_mkP0(st0).replace(/^\[StatusPanel\]\s*/i,'').replace(/\s*\[\/StatusPanel\]$/i,'');
      repH=buildStatusCardFromRaw(pRaw,[],'mvu');tag='mvu';
      mvuSig=String(st0.等级)+'|'+(st0.生命&&st0.生命.当前)+'/'+(st0.生命&&st0.生命.上限)+'|'+(st0.魔力&&st0.魔力.当前)+'/'+(st0.魔力&&st0.魔力.上限)+'|'+st0.经验+'|'+(st0.财富&&st0.财富.金币)+'|'+(st0.所在地||'')+'|'+(st0.时间||'');
    }
  }
}
if(!repH)return false;
var preLeak=txtEl.querySelectorAll('pre');
for(var pi=0;pi<preLeak.length;pi++){
  var pt=preLeak[pi].textContent||'';
  if(pt.indexOf('eld-sp-card')!==-1||pt.indexOf('eld-sp-hd')!==-1||(pt.indexOf('[StatusPanel]')!==-1&&pt.indexOf('[/StatusPanel]')!==-1))preLeak[pi].remove();
}
var wr=doc.createElement('div');wr.innerHTML=repH;
var cardEl=wr.firstChild;if(!cardEl)return false;
if(tag==='mvu'&&mvuSig)cardEl.setAttribute('data-eld-mvu-sig',mvuSig);
var seal=txtEl.querySelector('.eld-var-seal');
if(seal&&seal.parentNode===txtEl)txtEl.insertBefore(cardEl,seal);
else txtEl.appendChild(cardEl);
return true;
}catch(e){return false;}
}
function recoverSwallowedBattleProse(mesEl){
try{
  if(!mesEl||isStreaming()||mesEl.getAttribute('is_user')==='true')return false;
  var txtEl=mesEl.querySelector('.mes_text');if(!txtEl)return false;
  var ifrs=txtEl.querySelectorAll('iframe[srcdoc*="eld-bt-root"]');
  if(!ifrs.length)return false;
  var fixed=false;
  for(var i=0;i<ifrs.length;i++){
    var ifr=ifrs[i];
    if(ifr.getAttribute('data-eld-bt-rec')==='1')continue;
    var sd=ifr.getAttribute('srcdoc')||'';
    var mRaw=sd.match(/(<textarea[^>]*id=["']eld-bt-raw["'][^>]*>)([\s\S]*?)(<\/textarea>)/i);
    if(!mRaw)continue;
    var rawBody=mRaw[2]||'';
    var hasNested=rawBody.indexOf('[BattleStart]')!==-1||rawBody.indexOf('</think>')!==-1;
    var hasSpSwallowed=rawBody.indexOf('[StatusPanel]')!==-1;
    if(!hasNested&&!hasSpSwallowed)continue;
    var cleanRaw=rawBody,rescued='';
    if(rawBody.indexOf('[BattleStart]')!==-1){
      var li=rawBody.lastIndexOf('[BattleStart]');
      rescued=rawBody.slice(0,li).replace(/^[\s\S]*?<\/think>/i,'').trim();
      cleanRaw=rawBody.slice(li+13).trim();
    }else if(rawBody.indexOf('</think>')!==-1){
      var ti=rawBody.lastIndexOf('</think>');
      var afterT=rawBody.slice(ti+8).trim();
      var mFld=afterT.search(/(?:^|\n)\s*(?:敌方|敵方|模式|战区|戰區)[：:]/);
      if(mFld>20){rescued=afterT.slice(0,mFld).trim();cleanRaw=afterT.slice(mFld).trim();}
      else{cleanRaw=afterT;}
    }
    var spM=cleanRaw.match(/\[StatusPanel\][\s\S]*?\[\/StatusPanel\]/i);
    if(spM){cleanRaw=cleanRaw.replace(spM[0],'').trim();}
    if(rescued){
      var spInR=rescued.match(/\[StatusPanel\][\s\S]*?\[\/StatusPanel\]/i);
      if(spInR)rescued=rescued.replace(spInR[0],'').trim();
    }
    if(rescued&&rescued.length>12&&!txtEl.querySelector('.eld-bt-rescued-prose')){
      var pDiv=doc.createElement('div');
      pDiv.className='eld-bt-rescued-prose';
      pDiv.innerHTML=rescued.split(/\n\s*\n/).map(function(pg){return '<p>'+esc(pg.trim()).replace(/\n/g,'<br>')+'</p>';}).join('');
      ifr.parentNode.insertBefore(pDiv,ifr);
    }
    var newSd=sd.slice(0,mRaw.index)+mRaw[1]+cleanRaw+mRaw[3]+sd.slice(mRaw.index+mRaw[0].length);
    ifr.setAttribute('data-eld-bt-rec','1');
    ifr.setAttribute('srcdoc',newSd);
    fixed=true;
  }
  return fixed;
}catch(e){return false;}
}
function cleanLeakedFences(mesEl){
try{
if(!mesEl||isStreaming()||mesEl.getAttribute('is_user')==='true')return;
var txtEl=mesEl.querySelector('.mes_text');if(!txtEl)return;
var fenceRe=/^\s*`{3,}(?:html|htm|xml|markdown|md|json)?\s*$/i;
var ps=txtEl.querySelectorAll('p,div');
for(var i=0;i<ps.length;i++){
  var el=ps[i];
  if(el.closest('.eld-sp-card,.custom-eld-sp-card,pre,code,.eld-var-seal'))continue;
  if(el.querySelector('iframe,img,.eld-sp-card,.custom-eld-sp-card,button,details'))continue;
  if(fenceRe.test(el.textContent||''))el.remove();
}
var cn=Array.prototype.slice.call(txtEl.childNodes);
for(var j=0;j<cn.length;j++){
  var nd=cn[j];
  if(nd.nodeType===3){
    var v=nd.nodeValue||'';
    if(fenceRe.test(v)){nd.nodeValue='';}
    else if(/(?:^|\n)\s*`{3,}(?:html|htm)\s*(?:\n|$)/i.test(v)){
      nd.nodeValue=v.replace(/(?:^|\n)\s*`{3,}(?:html|htm)\s*(?=\n|$)/gi,'\n');
    }
  }
}
}catch(e){}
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
ensureStatusCss();
try{doc.body.classList.toggle('eld-prose-on',topWin.localStorage.getItem('eld_prose_ui')!=='0');doc.body.classList.toggle('eld-vn-off',topWin.localStorage.getItem('eld_vn_dlg')==='0');doc.body.classList.toggle('eld-stage-off',topWin.localStorage.getItem('eld_vn_stage')==='0');}catch(e){}
var chat = doc.getElementById('chat'); if (!chat) return;
var mesList = chat.querySelectorAll('.mes');
var startI = Math.max(0, mesList.length - 8);
var lastAiIdx = -1;
for (var ai = mesList.length - 1; ai >= 0; ai--) { if (mesList[ai].getAttribute('is_user') !== 'true') { lastAiIdx = ai; break; } }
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
function enhanceVarSeal(mesEl){
if(!mesEl||isStreaming())return;
if(mesEl.getAttribute('is_user')==='true')return;
var txtEl=mesEl.querySelector('.mes_text');
if(!txtEl)return;
var exactRe=/^[（(]?\s*本[轮輪][变變][量数數]已更新\s*[）)]?$/;
var inlineRe=/[（(]?\s*本[轮輪][变變][量数數]已更新\s*[）)]?/g;
function mkSeal(){
var d=doc.createElement('div');
d.className='eld-var-seal';
d.setAttribute('data-eld-vs','1');
d.setAttribute('title','本轮世界状态与 MVU 变量已同步铭刻');
d.innerHTML='<span class="eld-var-seal-pill"><span class="eld-var-seal-star">✦</span><span>命途星盘已铭刻</span><span class="eld-var-seal-star">✦</span></span>';
return d;
}
try{
var ems=Array.prototype.slice.call(txtEl.querySelectorAll('em,i,p,span,div'));
for(var ei=0;ei<ems.length;ei++){
var el=ems[ei];
if(!el||!el.parentNode||el.closest('.eld-var-seal')||el.closest('.eld-sp-card')||el.closest('pre')||el.closest('code'))continue;
if(el.querySelector('img,iframe,details,table,.eld-sp-card,.eld-var-seal'))continue;
var rawT=(el.textContent||'').trim();
if(!exactRe.test(rawT))continue;
var par=el.parentNode;
if((el.tagName==='EM'||el.tagName==='I'||el.tagName==='SPAN')&&par&&par.tagName==='P'){
var pTxt=(par.textContent||'').trim();
if(exactRe.test(pTxt)){
par.parentNode.replaceChild(mkSeal(),par);
}else{
var prev=el.previousSibling;
if(prev&&prev.tagName==='BR')prev.remove();
el.remove();
if(!par.nextElementSibling||!par.nextElementSibling.classList.contains('eld-var-seal'))par.parentNode.insertBefore(mkSeal(),par.nextSibling);
}
}else{
par.replaceChild(mkSeal(),el);
}
}
if(inlineRe.test(txtEl.textContent||'')){
inlineRe.lastIndex=0;
var wkr=doc.createTreeWalker(txtEl,4,null,false),tNodes=[],tn;
while((tn=wkr.nextNode())){
var p0=tn.parentElement;
if(!p0||p0.closest('.eld-var-seal')||p0.closest('.eld-sp-card')||p0.closest('pre')||p0.closest('code')||p0.closest('script')||p0.closest('style'))continue;
if(inlineRe.test(tn.nodeValue||'')){inlineRe.lastIndex=0;tNodes.push(tn);}
}
for(var ti=0;ti<tNodes.length;ti++){
var nd=tNodes[ti],hostB=nd.parentElement;
nd.nodeValue=(nd.nodeValue||'').replace(inlineRe,'').replace(/\s+$/,'');
var blk=(hostB&&hostB.closest&&hostB.closest('p,div'))||txtEl;
if(blk===txtEl){txtEl.appendChild(mkSeal());}
else if(blk.parentNode&&(!blk.nextElementSibling||!blk.nextElementSibling.classList.contains('eld-var-seal'))){
blk.parentNode.insertBefore(mkSeal(),blk.nextSibling);
}
if(blk!==txtEl&&!(blk.textContent||'').trim()&&!blk.querySelector('img,iframe,.eld-sp-card'))blk.remove();
}
}
}catch(e){}
}
for (var i = startI; i < mesList.length; i++) {
var cards = qAll(mesList[i], 'eld-sp-card');
if (!cards.length && tryRepairRawStatus(mesList[i])) cards = qAll(mesList[i], 'eld-sp-card');
enhanceProse(mesList[i]);
recoverSwallowedBattleProse(mesList[i]);
cleanLeakedFences(mesList[i]);
enhanceVarSeal(mesList[i]);
if (tryRecoverStatusFromContext(mesList[i], i === lastAiIdx)) cards = qAll(mesList[i], 'eld-sp-card');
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
try{if(topWin.__eldAcq&&typeof topWin.__eldAcq.sync==='function')topWin.__eldAcq.sync(getLatestStat());}catch(e){}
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

/* === V7.8.2 统一按游戏周防刷锁（门店/周定制/周一领钱/领地周结互通） === */
topWin.__eldWeekLock=(function(){
  var UNDO_MS=60000;
  function _cid(){try{var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();return String((cx&&cx.chatId)||'def');}catch(e){return 'def';}}
  function _key(){return 'eld_wlock_v1_'+_cid();}
  function _load(){try{var d=JSON.parse((topWin.localStorage&&topWin.localStorage.getItem(_key()))||'{}');return (d&&typeof d==='object')?d:{};}catch(e){return {};}}
  function _save(d){try{if(topWin.localStorage)topWin.localStorage.setItem(_key(),JSON.stringify(d));}catch(e){}}
  function getWeekId(ts){
    var s=String(ts||'');
    var m=s.match(/(\d+)\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/);
    if(!m)return '';
    var y=parseInt(m[1],10),mo=parseInt(m[2],10),d=parseInt(m[3],10);
    var wm=s.match(/周([一二三四五六日天])/);
    var wi=wm?({'一':0,'二':1,'三':2,'四':3,'五':4,'六':5,'日':6,'天':6}[wm[1]]||0):0;
    return y+'_'+((y*372+mo*31+d)-wi);
  }
  function isClaimed(wk,cat,k){
    if(!wk)return false;
    var db=_load(),w=db[wk];if(!w||!w[cat])return false;
    return !!w[cat][String(k||'all')];
  }
  function markClaimed(wk,cat,k){
    if(!wk)return;
    var db=_load();
    if(!db[wk]||typeof db[wk]!=='object')db[wk]={};
    if(!db[wk][cat]||typeof db[wk][cat]!=='object')db[wk][cat]={};
    db[wk][cat][String(k||'all')]={ts:Date.now()};
    var ks=Object.keys(db);if(ks.length>24){ks.sort();for(var i=0;i<ks.length-24;i++)delete db[ks[i]];}
    _save(db);
  }
  function canUndo(wk,cat,k){
    if(!wk)return false;
    var db=_load(),rec=db[wk]&&db[wk][cat]&&db[wk][cat][String(k||'all')];
    return !!(rec&&rec.ts&&(Date.now()-rec.ts)<=UNDO_MS);
  }
  function undo(wk,cat,k){
    if(!wk)return false;
    var db=_load();
    if(db[wk]&&db[wk][cat]&&db[wk][cat][String(k||'all')]){
      delete db[wk][cat][String(k||'all')];
      _save(db);
      return true;
    }
    return false;
  }
  function getCatKeys(wk,cat){
    if(!wk)return [];
    var db=_load(),c=db[wk]&&db[wk][cat];
    return c?Object.keys(c):[];
  }
  return {getWeekId:getWeekId,isClaimed:isClaimed,markClaimed:markClaimed,canUndo:canUndo,undo:undo,getCatKeys:getCatKeys};
})();

/* === V7.8.2 零世界书触发「故交名录」持久化与防扫描注入引擎 === */
topWin.__eldAcq=(function(){
  var _lastScanKey='',_lastInjectTxt='';
  var PROMPT_ID='eld_acquaintances_v1';
  function _cid(){try{var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();return String((cx&&cx.chatId)||'def');}catch(e){return 'def';}}
  function _skey(){return 'eld_acq_v1_'+_cid();}
  function _load(){try{var d=JSON.parse((topWin.localStorage&&topWin.localStorage.getItem(_skey()))||'{}');return (d&&typeof d==='object')?d:{};}catch(e){return {};}}
  function _save(d){try{if(topWin.localStorage)topWin.localStorage.setItem(_skey(),JSON.stringify(d));}catch(e){}}
  function _normName(raw){
    var s=String(raw||'').replace(/^[\s·•\-—*、,，;；]+|[\s·•\-—*、,，;；]+$/g,'').replace(/^[「『"“']|[」』"”']$/g,'').trim();
    if(!s||s.length>24||/^(?:无|暂无|空|未知|路人|若干|众|附近|无人|待继承)$/.test(s))return '';
    return _eldT2S(s);
  }
  function _splitTop(str){
    var out=[],buf='',dp=0,dc=0;
    for(var i=0;i<str.length;i++){
      var ch=str.charAt(i);
      if(ch==='('||ch==='（')dp++;
      else if(ch===')'||ch==='）')dp=Math.max(0,dp-1);
      else if(ch==='{')dc++;
      else if(ch==='}')dc=Math.max(0,dc-1);
      if(dp===0&&dc===0&&(ch==='、'||ch==='；'||ch===';'||ch==='，'||ch===','||ch==='｜'||ch==='|')){
        if(buf.trim())out.push(buf.trim());buf='';
      }else buf+=ch;
    }
    if(buf.trim())out.push(buf.trim());
    return out;
  }
  function _parseEntry(rawItem,loc,time){
    var s=String(rawItem||'').trim();if(!s||/^(?:无|暂无|空|无人)/.test(s))return null;
    var nm='',meta='';
    var m1=s.match(/^([^（(｛{|｜]+?)\s*[（(｛{]([\s\S]*?)[）)｝}]$/);
    if(m1){nm=_normName(m1[1]);meta=m1[2].trim();}
    else{
      var m2=s.match(/^([^（(｛{|｜·:：]+?)(?:[·:：|｜]([\s\S]*))?$/);
      if(m2){nm=_normName(m2[1]);meta=(m2[2]||'').trim();}
    }
    if(!nm)return null;
    var aff=null,affMax=100,lv='',role='',note='';
    var am=meta.match(/好感[度值]?[：:\s]*(-?\d+(?:\.\d+)?)\s*(?:\/\s*(\d+))?/);
    if(am){aff=parseFloat(am[1]);if(am[2])affMax=parseInt(am[2],10)||100;}
    var lm=meta.match(/Lv\.?\s*\d+/i);if(lm)lv=lm[0].replace(/^lv\.?\s*/i,'Lv.');
    var segs=meta.split(/[·|｜]/).map(function(x){return x.trim();}).filter(Boolean);
    var rem=[];
    for(var i=0;i<segs.length;i++){
      var sg=segs[i];
      if(/^Lv\.?\s*\d+$/i.test(sg)||/^好感/.test(sg))continue;
      if(aff===null){
        var nmA=sg.match(/^(-?\d+(?:\.\d+)?)(?:\s*\/\s*(\d+))?$/);
        if(nmA){aff=parseFloat(nmA[1]);if(nmA[2])affMax=parseInt(nmA[2],10)||100;continue;}
      }
      rem.push(sg);
    }
    if(rem.length){role=rem[0].slice(0,22);if(rem.length>1)note=rem.slice(1).join('·').slice(0,56);}
    return {name:nm,aff:aff,affMax:affMax,lv:lv,role:role,note:note,loc:String(loc||'').slice(0,28),time:String(time||'').slice(0,26)};
  }
  function _getRosterSet(st){
    var set={};
    if(!st||typeof st!=='object')return set;
    ['伴侣','队友','仆从','奴隶','坐骑'].forEach(function(k){
      var arr=st[k];
      if(typeof arr==='string')arr=_splitTop(arr);
      if(!Array.isArray(arr))return;
      arr.forEach(function(it){
        var nm=_normName(String(it||'').split(/[{（(|｜]/)[0]);
        if(nm)set[nm]=k;
      });
    });
    return set;
  }
  function _mergeOne(db,rec,forceTs){
    if(!rec||!rec.name)return;
    var old=db[rec.name]||{name:rec.name,aff:0,affMax:100,lv:'',role:'',note:'',loc:'',time:'',pinned:false,hidden:false,ts:0};
    if(rec.aff!=null&&!isNaN(rec.aff))old.aff=rec.aff;
    if(rec.affMax)old.affMax=rec.affMax;
    if(rec.lv)old.lv=rec.lv;
    if(rec.role)old.role=rec.role;
    if(rec.note)old.note=rec.note;
    if(rec.loc)old.loc=rec.loc;
    if(rec.time)old.time=rec.time;
    old.ts=forceTs||Date.now();
    db[rec.name]=old;
  }
  function _scanPanelTxt(db,panelBody,tsVal){
    var locM=panelBody.match(/(?:^|\n)(?:所在[地]?|地点)[：:]\s*([^\n]+)/);
    var tmM=panelBody.match(/(?:^|\n)时间[：:]\s*([^\n]+)/);
    var scM=panelBody.match(/(?:^|\n)在场人物[：:]\s*([^\n]+)/);
    if(!scM)return;
    var scRaw=scM[1].trim();if(!scRaw||/^(?:无|暂无|空|无人)$/.test(scRaw))return;
    var loc=locM?locM[1].trim():'',tm=tmM?tmM[1].trim():'';
    _splitTop(scRaw).forEach(function(tok){
      var p=_parseEntry(tok,loc,tm);
      if(p)_mergeOne(db,p,tsVal);
    });
  }
  function clearPrompt(){
    try{
      var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
      if(cx&&typeof cx.setExtensionPrompt==='function')cx.setExtensionPrompt(PROMPT_ID,'',1,1,false,0);
    }catch(e){}
    try{
      var th=topWin.TavernHelper;
      if(th&&typeof th.uninjectPrompts==='function')th.uninjectPrompts([PROMPT_ID]);
    }catch(e){}
    _lastInjectTxt='';
  }
  function _injectPrompt(db,rosterSet){
    if(!isCurrentCard()){clearPrompt();return;}
    var list=Object.keys(db).map(function(k){return db[k];}).filter(function(x){
      return x&&x.name&&!x.hidden&&!rosterSet[x.name];
    });
    list.sort(function(a,b){
      if(!!a.pinned!==!!b.pinned)return a.pinned?-1:1;
      var da=Math.abs(Number(a.aff)||0),dbv=Math.abs(Number(b.aff)||0);
      if(da!==dbv)return dbv-da;
      return (b.ts||0)-(a.ts||0);
    });
    list=list.slice(0,36);
    if(!list.length){clearPrompt();return;}
    var parts=list.map(function(x){
      var af=(x.aff!=null&&!isNaN(x.aff))?(x.aff+'/'+(x.affMax||100)):'0/100';
      var tag=[x.role,x.loc?x.loc.split(/[·\s]/)[0]:''].filter(Boolean).join('·');
      return x.name+':'+af+(tag?('('+tag+')'):'');
    });
    var txt='[故交好感备忘·仅重逢或提及对应人物时继承好感，勿主动强行召唤不在场故交] '+parts.join('｜');
    if(txt===_lastInjectTxt)return;
    _lastInjectTxt=txt;
    var ok=false;
    try{
      var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
      if(cx&&typeof cx.setExtensionPrompt==='function'){
        cx.setExtensionPrompt(PROMPT_ID,txt,1,1,false,0);
        ok=true;
      }
    }catch(e){}
    if(!ok){
      try{
        var th=topWin.TavernHelper;
        if(th&&typeof th.injectPrompts==='function'){
          th.injectPrompts([{id:PROMPT_ID,position:'in_chat',depth:1,role:'system',should_scan:false,content:txt}]);
        }
      }catch(e){}
    }
  }
  function backfillFromChat(force){
    var db=_load(),cx=null;
    try{cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();}catch(e){}
    var chat=(cx&&Array.isArray(cx.chat))?cx.chat:[];
    var sk=_cid()+'|'+chat.length;
    if(!force&&sk===_lastScanKey&&Object.keys(db).length>0)return db;
    _lastScanKey=sk;
    for(var i=0;i<chat.length;i++){
      var m=chat[i]&&chat[i].mes;
      if(typeof m!=='string'||m.indexOf('[StatusPanel]')===-1)continue;
      var sm=m.match(/\[StatusPanel\]([\s\S]*?)\[\/StatusPanel\]/i);
      if(sm)_scanPanelTxt(db,sm[1],1000+i);
    }
    _save(db);
    return db;
  }
  function sync(st,force){
    try{
      if(!isCurrentCard()){clearPrompt();return;}
      var db=backfillFromChat(!!force);
      var rosterSet=_getRosterSet(st);
      if(st&&Array.isArray(st.在场人物)){
        st.在场人物.forEach(function(it){
          var p=_parseEntry(it,st.所在地||'',st.时间||'');
          if(p)_mergeOne(db,p,Date.now());
        });
      }
      _save(db);
      _injectPrompt(db,rosterSet);
    }catch(e){}
  }
  function openModal(){
    var old=doc.getElementById('eld-acq-modal');if(old)old.remove();
    var st=getLatestStat();sync(st,true);
    var ov=doc.createElement('div');ov.id='eld-acq-modal';
    var _isMobAcq=(topWin.innerWidth||doc.documentElement.clientWidth||800)<=640;ov.style.cssText='position:fixed;inset:0;z-index:2147483002;background:rgba(6,5,3,.82);display:flex;align-items:'+(_isMobAcq?'flex-start':'center')+';justify-content:center;padding:'+(_isMobAcq?'max(14px,env(safe-area-inset-top)) 8px 14px':'12px')+';overflow-y:auto;-webkit-overflow-scrolling:touch;box-sizing:border-box;';
    var qFilter='';
    function render(){
      var db=_load(),roster=_getRosterSet(getLatestStat());
      var all=Object.keys(db).map(function(k){return db[k];}).filter(function(x){return x&&x.name&&!x.hidden;});
      var active=all.filter(function(x){return !roster[x.name];});
      var grad=all.filter(function(x){return !!roster[x.name];});
      active.sort(function(a,b){if(!!a.pinned!==!!b.pinned)return a.pinned?-1:1;var da=Math.abs(Number(a.aff)||0),dbv=Math.abs(Number(b.aff)||0);if(da!==dbv)return dbv-da;return (b.ts||0)-(a.ts||0);});
      var q=qFilter.trim().toLowerCase();
      var shown=q?active.filter(function(x){return (x.name+' '+(x.role||'')+' '+(x.loc||'')+' '+(x.note||'')).toLowerCase().indexOf(q)!==-1;}):active;
      var cardsH=shown.length?shown.map(function(x){
        var af=Number(x.aff)||0,afCls=af>=60?'#f7a8b8':(af>=30?'#ffe082':(af<0?'#ff988a':'#c8d8e6'));
        var pVars=_eldGetPortraitVariants(x.name),pUrl=(pVars&&pVars.length&&pVars[0].urls&&pVars[0].urls[0])||'';
        var avH=pUrl?('<img src="'+esc(pUrl)+'" data-acq-port="'+esc(x.name)+'" style="width:42px;height:56px;object-fit:cover;object-position:top center;border:1px solid #8a6d3b;border-radius:2px;cursor:pointer;flex-shrink:0;" onerror="this.style.display=\'none\'">'):('<div style="width:42px;height:56px;background:#1e1810;border:1px solid #4a3b22;border-radius:2px;display:flex;align-items:center;justify-content:center;color:#9d8860;font-size:16px;flex-shrink:0;">👤</div>');
        return '<div style="display:flex;gap:8px;align-items:flex-start;background:linear-gradient(180deg,#1a150e,#120e09);border:1px solid '+(x.pinned?'#d4af37':'#3d311e')+';border-left:3px solid '+(x.pinned?'#f3cf70':afCls)+';border-radius:3px;padding:7px 8px;">'
          +avH
          +'<div style="flex:1;min-width:0;">'
          +'<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;flex-wrap:wrap;">'
          +'<span style="font-weight:bold;color:#f5e6c4;font-size:12px;">'+(x.pinned?'📌 ':'')+esc(x.name)+(x.lv?(' <small style="color:#b8a57a;font-weight:normal;">'+esc(x.lv)+'</small>'):'')+'</span>'
          +'<span style="font-size:11px;font-weight:bold;color:'+afCls+';background:rgba(0,0,0,.35);padding:1px 6px;border:1px solid rgba(255,255,255,.1);border-radius:2px;">♥ '+esc(String(x.aff!=null?x.aff:0))+'/'+(x.affMax||100)+'</span>'
          +'</div>'
          +(x.role?'<div style="font-size:10.5px;color:#cfb98c;margin-top:2px;">'+esc(x.role)+(x.loc?(' · 📍 '+esc(x.loc)):'')+'</div>':'')
          +(x.note?'<div style="font-size:10px;color:#9f9276;margin-top:2px;line-height:1.45;">'+esc(x.note)+'</div>':'')
          +'<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">'
          +'<button type="button" data-acq-act="recall" data-acq-nm="'+esc(x.name)+'" style="cursor:pointer;padding:2px 7px;font-size:10px;border-radius:2px;border:1px solid #8a6d3b;background:#241c11;color:#ffe6a3;">💬 唤起记忆</button>'
          +'<button type="button" data-acq-act="pin" data-acq-nm="'+esc(x.name)+'" style="cursor:pointer;padding:2px 6px;font-size:10px;border-radius:2px;border:1px solid #4a3b22;background:#17120c;color:#c9b890;">'+(x.pinned?'取消置顶':'📌 置顶')+'</button>'
          +'<button type="button" data-acq-act="edit" data-acq-nm="'+esc(x.name)+'" style="cursor:pointer;padding:2px 6px;font-size:10px;border-radius:2px;border:1px solid #4a3b22;background:#17120c;color:#c9b890;">✏️ 改好感</button>'
          +'<button type="button" data-acq-act="del" data-acq-nm="'+esc(x.name)+'" style="cursor:pointer;padding:2px 6px;font-size:10px;border-radius:2px;border:1px solid #592b2b;background:#241212;color:#f0a8a8;">✕</button>'
          +'</div></div></div>';
      }).join(''):'<div style="text-align:center;color:#9a8b6c;padding:22px 10px;font-size:11.5px;">暂无离场故交记录。<br><small>当你与未入五栏的 NPC 在场景互动后，系统会自动收录其好感并通过零触发通道同步给 AI。</small></div>';
      ov.innerHTML='<div style="width:min(480px,95vw);max-height:'+(_isMobAcq?'calc(100dvh - 28px)':'86dvh')+';margin:0 auto;display:flex;flex-direction:column;background:linear-gradient(180deg,#18130d,#0e0b08);border:1.5px solid #c9a24a;border-radius:3px;box-shadow:0 10px 34px rgba(0,0,0,.85);color:#f0e2c2;font-family:Georgia,serif;">'
        +'<div style="display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-bottom:1px solid #3f311c;background:linear-gradient(90deg,rgba(201,162,74,.14),transparent);">'
        +'<span style="font-size:13px;font-weight:bold;color:#ffe699;">🕊️ 故交名录（'+active.length+' 位离场故交）</span>'
        +'<div style="display:flex;gap:5px;"><button type="button" data-acq-act="rescan" style="cursor:pointer;padding:2px 7px;font-size:10px;border-radius:2px;border:1px solid #6b5630;background:#1e170e;color:#e6cf98;">↻ 回溯补录</button><button type="button" data-acq-act="close" style="cursor:pointer;padding:2px 8px;font-size:11px;border-radius:2px;border:1px solid #6b5630;background:#221a10;color:#e6cf98;">✕</button></div>'
        +'</div>'
        +'<div style="padding:7px 10px;border-bottom:1px solid #2b2214;background:#120e09;">'
        +'<div style="font-size:10px;color:#a8c8a2;margin-bottom:5px;line-height:1.45;">🛡️ <b>零世界书触发保护已启用</b>：故交好感经酒馆 <code>scan=false</code> 防扫描通道同步给 AI，不会反复触发离线 NPC 世界书；入五栏后自动移出'+(grad.length?('（已入五栏毕业 '+grad.length+' 位）'):'')+'。</div>'
        +'<input id="eld-acq-q" type="text" value="'+esc(qFilter)+'" placeholder="搜索故交姓名、身份或相遇地…" style="width:100%;padding:5px 8px;font-size:11px;background:#0c0906;border:1px solid #4a3b22;border-radius:2px;color:#f5e6c4;outline:none;box-sizing:border-box;">'
        +'</div>'
        +'<div style="flex:1;overflow-y:auto;padding:8px 10px;display:flex;flex-direction:column;gap:6px;">'+cardsH+'</div>'
        +'</div>';
      var qInp=ov.querySelector('#eld-acq-q');
      if(qInp){qInp.oninput=function(){qFilter=qInp.value;render();var ni=ov.querySelector('#eld-acq-q');if(ni){ni.focus();ni.setSelectionRange(ni.value.length,ni.value.length);}};}
    }
    ov.onclick=function(ev){
      if(ev.target===ov){ov.remove();return;}
      var pImg=ev.target.closest&&ev.target.closest('[data-acq-port]');
      if(pImg){_eldOpenStatusPortraitPop(pImg.getAttribute('data-acq-port'),pImg.getAttribute('data-acq-port'),'故交名录');return;}
      var btn=ev.target.closest&&ev.target.closest('[data-acq-act]');
      if(!btn)return;
      var act=btn.getAttribute('data-acq-act'),nm=btn.getAttribute('data-acq-nm')||'';
      if(act==='close'){ov.remove();return;}
      if(act==='rescan'){sync(getLatestStat(),true);render();return;}
      var db=_load();
      if(act==='pin'&&db[nm]){db[nm].pinned=!db[nm].pinned;_save(db);_injectPrompt(db,_getRosterSet(getLatestStat()));render();}
      else if(act==='edit'&&db[nm]){
        var nv=topWin.prompt('修改【'+nm+'】的记忆好感度（-100 ~ 100）：',String(db[nm].aff!=null?db[nm].aff:0));
        if(nv!==null&&nv.trim()!==''&&!isNaN(parseFloat(nv))){db[nm].aff=Math.max(-100,Math.min(100,parseFloat(nv)));_save(db);_injectPrompt(db,_getRosterSet(getLatestStat()));render();}
      }else if(act==='del'&&db[nm]){
        if(topWin.confirm('将【'+nm+'】移出故交名录？')){db[nm].hidden=true;_save(db);_injectPrompt(db,_getRosterSet(getLatestStat()));render();}
      }else if(act==='recall'&&db[nm]){
        var x=db[nm];ov.remove();
        fillBox('我想起此前结识的故交【'+x.name+'】（上次相遇于'+(x.loc||'艾尔德兰')+'，当前好感 '+(x.aff!=null?x.aff:0)+'/'+(x.affMax||100)+'），打算前去拜访或打听近况。',false);
      }
    };
    render();
    doc.body.appendChild(ov);
  }
  return {sync:sync,backfill:backfillFromChat,openModal:openModal,clearPrompt:clearPrompt,getAll:_load};
})();

if(topWin.__eldEstBtnHandler){try{doc.removeEventListener('click',topWin.__eldEstBtnHandler,true);}catch(e){}}
topWin.__eldEstBtnHandler=function(ev){
var fBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-fold]');
if(fBtn){ev.preventDefault();ev.stopPropagation();var c0=fBtn.closest('.eld-sp-card, .custom-eld-sp-card');if(c0){var fd=c0.classList.toggle('eld-sp-folded');fBtn.textContent=fd?'▸ 展开':'▾ 收起';}return;}
var dBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-draft]');
if(dBtn){
  ev.preventDefault();ev.stopPropagation();
  var _pdCw=dBtn.getAttribute('data-payday-claim');
  if(_pdCw){
    if(topWin.__eldWeekLock)topWin.__eldWeekLock.markClaimed(_pdCw,'allPayday','all');
    try{var _cxC=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();topWin.localStorage.setItem('eld_payday_ack_'+String((_cxC&&_cxC.chatId)||'def'),_pdCw);}catch(e){}
    if(topWin.__eldSfx)topWin.__eldSfx.play('coin');
    scanStatus();
  }
  fillBox(dBtn.getAttribute('data-sp-draft')||'',false);
  return;
}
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
if(pdAckB){ev.preventDefault();ev.stopPropagation();try{var _cxA=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();var _ak='eld_payday_ack_'+String((_cxA&&_cxA.chatId)||'def');var _av=pdAckB.getAttribute('data-payday-ack')||'';if(_av){topWin.localStorage.setItem(_ak,_av);if(topWin.__eldWeekLock)topWin.__eldWeekLock.markClaimed(_av,'allPayday','all');}if(topWin.__eldSfx)topWin.__eldSfx.play('click');scanStatus();}catch(e){}return;}
var pdUndoB=ev.target&&ev.target.closest&&ev.target.closest('[data-payday-undo]');
if(pdUndoB){ev.preventDefault();ev.stopPropagation();try{var _uw=pdUndoB.getAttribute('data-payday-undo')||'';if(_uw&&topWin.__eldWeekLock&&topWin.__eldWeekLock.canUndo(_uw,'allPayday','all')&&topWin.confirm('仅限误点后尚未发送给 AI 时撤销，确认解锁本周领钱按钮？')){topWin.__eldWeekLock.undo(_uw,'allPayday','all');var _cxU=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();topWin.localStorage.removeItem('eld_payday_ack_'+String((_cxU&&_cxU.chatId)||'def'));scanStatus();}}catch(e){}return;}
if(qBtn){ev.preventDefault();ev.stopPropagation();var qa=qBtn.getAttribute('data-sp-qact');if(topWin.__eldSfx)topWin.__eldSfx.play('click');if(qa==='hb'&&topWin.__eldBgm&&topWin.__eldBgm.openHandbook)topWin.__eldBgm.openHandbook();else if(qa==='acq'&&topWin.__eldAcq&&topWin.__eldAcq.openModal)topWin.__eldAcq.openModal();else if(qa==='craft'&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal();else if(qa==='est'&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal('estate','0');else if((qa==='shop'||qa==='auth'||qa==='pigeon'||qa==='wiki'||qa==='cloud'||qa==='journal')&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal(qa);return;}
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

topWin.__eldMvuSplitMode=(function(){
  var KEY='eld_mvu_split_mode';
  function isOn(){try{return topWin.localStorage.getItem(KEY)==='1';}catch(e){return false;}}
  function set(on){
    var v=!!on;
    try{topWin.localStorage.setItem(KEY,v?'1':'0');}catch(e){}
    var resMsg=v?'已开启【额外模型解析模式】：前端已启用纯 MVU 状态栏直渲染':'已切回【随正文输出模式】';
    try{
      var th=topWin.TavernHelper;
      if(th&&typeof th.getCharWorldbookNames==='function'&&typeof th.updateWorldbookWith==='function'){
        var wbNames=th.getCharWorldbookNames('current');
        var prim=wbNames&&wbNames.primary;
        if(prim){
          return Promise.resolve(th.updateWorldbookWith(prim,function(entries){
            if(Array.isArray(entries)){
              entries.forEach(function(e){if(e&&(Number(e.uid)===5||String(e.name||'').indexOf('[mvu_update]')!==-1))e.enabled=!v;});
            }
            return entries;
          })).then(function(){
            try{if(typeof topWin.__eldStatusScan==='function')topWin.__eldStatusScan();}catch(_e){}
            return {ok:true,on:v,msg:v?'已开启【额外模型解析模式】并自动停用正文世界书 UID 5（防污染省 ~4,600 Token，前端纯 MVU 渲染状态栏）':'已切回【随正文输出模式】并自动恢复开启世界书 UID 5'};
          }).catch(function(err){
            return {ok:true,on:v,msg:resMsg+'（请手动在世界书检查 UID 5 开关：'+String(err&&err.message||err)+'）'};
          });
        }
      }
    }catch(e){}
    try{if(typeof topWin.__eldStatusScan==='function')topWin.__eldStatusScan();}catch(_e){}
    return Promise.resolve({ok:true,on:v,msg:resMsg});
  }
  return {isOn:isOn,set:set};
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
var _eldInScan=false,_eldGuardTick=0,_eldLastChatId='';
function ensureChatObserver(){
try{
var nowChat=doc.getElementById('chat');
if(typeof topWin.__eldEnsureCcObs==='function')topWin.__eldEnsureCcObs(nowChat);
if(!nowChat){
if(topWin.__eldCoreObs){try{topWin.__eldCoreObs.disconnect();}catch(e){}topWin.__eldCoreObs=null;}
topWin.__eldObservedChat=null;
return false;
}
if(nowChat===topWin.__eldObservedChat&&topWin.__eldCoreObs)return false;
if(topWin.__eldCoreObs){try{topWin.__eldCoreObs.disconnect();}catch(e){}}
topWin.__eldObservedChat=nowChat;
topWin.__eldCoreObs=new MutationObserver(function(muts){
if(_eldInScan||isStreaming())return;
var hit=false;
for(var mi=0;mi<muts.length&&!hit;mi++){
var mu=muts[mi],tg=mu.target;
if(tg===nowChat){hit=true;break;}
if(tg&&tg.nodeType===1){
if(tg.classList&&(tg.classList.contains('mes')||tg.classList.contains('mes_text')||tg.classList.contains('mes_block'))){hit=true;break;}
}
var adds=mu.addedNodes;
if(adds&&adds.length){
for(var ai=0;ai<adds.length;ai++){
var nd=adds[ai];
if(nd.nodeType===1&&(nd.classList&&(nd.classList.contains('mes')||nd.classList.contains('eld-sp-card')||nd.classList.contains('custom-eld-sp-card'))||nd.tagName==='IFRAME'||(nd.querySelector&&nd.querySelector('.mes,.eld-sp-card,.custom-eld-sp-card,iframe')))){hit=true;break;}
if(nd.nodeType===3&&/\[StatusPanel\]|本[轮輪][变變][量数數]已更新/.test(nd.nodeValue||'')){hit=true;break;}
}
}
}
if(!hit)return;
if(scanT)clearTimeout(scanT);
scanT=setTimeout(function(){scanT=null;if(!isStreaming())scanAll();},220);
});
topWin.__eldCoreObs.observe(nowChat,{childList:true,subtree:true});
return true;
}catch(e){return false;}
}
topWin.__eldEnsureChatObs=ensureChatObserver;
function scanAll(){
if(_eldInScan)return;
_eldInScan=true;
try{
ensureChatObserver();
if(!isCurrentCard()){if(topWin.__eldBgm&&topWin.__eldBgm.sync)topWin.__eldBgm.sync();if(topWin.__eldCraft&&topWin.__eldCraft.closeModal)topWin.__eldCraft.closeModal();return;}
if(!doc.getElementById('eld-float-bgm')||!doc.getElementById('eld-float-bgm-style')){try{initBgm();}catch(e){}}
else if(topWin.__eldBgm&&topWin.__eldBgm.sync)topWin.__eldBgm.sync();
scanStatus();scanCraft();scanIframes();
}finally{
try{if(topWin.__eldCoreObs&&typeof topWin.__eldCoreObs.takeRecords==='function')topWin.__eldCoreObs.takeRecords();}catch(e){}
_eldInScan=false;
}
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
ensureChatObserver();
if(topWin.__eldVisFn){try{doc.removeEventListener('visibilitychange',topWin.__eldVisFn);}catch(e){}}
topWin.__eldVisFn=function(){if(!doc.hidden&&!isStreaming()){ensureChatObserver();if(isCurrentCard())scanAll();}};
doc.addEventListener('visibilitychange',topWin.__eldVisFn);
try{
var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
if(cx&&cx.eventSource&&typeof cx.eventSource.on==='function'&&topWin.__eldCoreHookVer!==95){
topWin.__eldCoreHookVer=95;topWin.__eldCoreHooked=true;
var evMap={};
['chat_id_changed','chatLoaded','CHAT_LOADED','character_message_rendered','CHARACTER_MESSAGE_RENDERED','user_message_rendered','message_updated','MESSAGE_UPDATED','message_edited','MESSAGE_EDITED','message_swiped','MESSAGE_SWIPED','generation_ended','GENERATION_ENDED','more_messages_loaded','app_ready','mag_variable_updated','mag_variable_initialized','variables_updated'].forEach(function(k){evMap[k]=1;});
if(cx.event_types){['CHAT_CHANGED','CHAT_LOADED','CHARACTER_MESSAGE_RENDERED','USER_MESSAGE_RENDERED','MESSAGE_UPDATED','MESSAGE_EDITED','MESSAGE_SWIPED','GENERATION_ENDED','MORE_MESSAGES_LOADED','APP_READY'].forEach(function(k){if(cx.event_types[k])evMap[cx.event_types[k]]=1;});}
var onEv=function(){
try{if(typeof topWin.__eldEnsureChatObs==='function')topWin.__eldEnsureChatObs();}catch(e){}
[80,350,950,2000,3600].forEach(function(ms){setTimeout(function(){if(typeof topWin.__eldCoreScan==='function')topWin.__eldCoreScan();},ms);});
};
Object.keys(evMap).forEach(function(ev){try{cx.eventSource.on(ev,onEv);}catch(e){}});
}
}catch(e){}
scanAll();[250,800,1800].forEach(function(ms){setTimeout(scanIframes,ms);});
topWin.__eldGuardTimer=setInterval(function(){
if(doc.hidden||isStreaming())return;
_eldGuardTick++;
var remounted=ensureChatObserver();
var curCid='';try{var _cxG=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();curCid=String((_cxG&&(_cxG.chatId||_cxG.characterId))||'');}catch(e){}
var cidChanged=(curCid!==_eldLastChatId);
_eldLastChatId=curCid;
if(!isCurrentCard()){if(cidChanged||remounted){if(topWin.__eldBgm&&topWin.__eldBgm.sync)topWin.__eldBgm.sync();}return;}
var needNow=remounted||cidChanged||!doc.getElementById('eld-sp-global-style')||!doc.getElementById('eld-float-bgm');
if(!needNow&&(_eldGuardTick%4===0))needNow=true;
if(!needNow){
try{
var _cG=doc.getElementById('chat');
if(_cG){
var _mG=_cG.querySelectorAll('.mes');
var _lm=_mG.length?_mG[_mG.length-1]:null;
if(_lm&&_lm.getAttribute('is_user')!=='true'){
var _lc=_lm.querySelector('.eld-sp-card,.custom-eld-sp-card');
if(!_lc||!_lc.querySelector('.eld-sp-qbar'))needNow=true;
}
}
}catch(e){}
}
if(needNow)scanAll();
},2500);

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
  var CUR_VER=((topWin.__eldHotManifest&&topWin.__eldHotManifest.version)||(topWin.__eldManifest&&topWin.__eldManifest.version)||'7.9.1');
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
  function getTag(){var mf=getMf();return String((mf&&mf.tag)||'v7.9.1');}
  function getExpectVer(k){
    var mf=getMf();
    var mv=(mf&&mf.modules&&mf.modules[k]&&mf.modules[k].ver)||'';
    return String(mv||(mf&&mf.version)||'7.9.1');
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
      var ver=String((mf&&mf.version)||'7.9.1');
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
      topWin.__eldEnsureCcObs=function(chNow){
        try{
          var c=chNow||doc.getElementById('chat');
          if(!c||typeof MutationObserver==='undefined')return;
          if(c===topWin.__eldObservedCcChat&&topWin.__eldCcHealObs)return;
          if(topWin.__eldCcHealObs){try{topWin.__eldCcHealObs.disconnect();}catch(e){}}
          topWin.__eldObservedCcChat=c;
          topWin.__eldCcHealObs=new MutationObserver(function(){setTimeout(upgradeStaleCreatorIframes,180);});
          topWin.__eldCcHealObs.observe(c,{childList:true,subtree:true});
        }catch(e){}
      };
      topWin.__eldEnsureCcObs(doc.getElementById('chat'));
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
