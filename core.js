/* @eld-ver:7.8.2 */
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 96 && doc.getElementById('eld-float-bgm') && doc.getElementById('eld-float-bgm-style')) {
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
ver: 96, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
if (old && old.getAttribute('data-v') === '7820') return;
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7820');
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
    _oVal.onclick=function(ev){ev.stopPropagation();var _oClean=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();var _oTm=_oFin.match(/^【([^】]+)】/),_oTier=_oTm?_oTm[1].replace(/·传家$/,''):'凡铁';var _oRd=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(_oClean),_oTw=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(_oClean),_oShMul=_oRd?0.80:(_oTw?1.35:1.0);var _oShp=_oRd?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(_oTw?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');var _oBaseM=/圣遗|准圣遗/.test(_oTier)?0:(_oTier==='狱'?6500:(_oTier==='史诗'||_oTier==='禁忌'?4500:(_oTier==='魔导'?2200:(_oTier==='精铸'?1000:400))));var _oBp=_oBaseM?(Math.round(_oBaseM*_oShMul).toLocaleString()+' 点（基准'+_oBaseM.toLocaleString()+'×'+_oShMul+'）'):'∞（永不破损）';var _oSk=/圣遗|准圣遗/.test(_oTier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(_oTier==='狱'?'【盾技】熔炉焦盾震(24MP)':(_oTier==='史诗'||_oTier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(_oTier==='魔导'?'【盾技】星辉护盾墙(16MP)':(_oTier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));var _oRows=['<div class="dm-row"><span class="dm-tag">副手盾牌</span><span class="dm-tag">品阶：'+esc(_oTier)+'</span><span class="dm-tag">当前耐久：'+_oDur+'%</span></div>','<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.17.2 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_oShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_oBp+'</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_oSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>'];if(typeof openDetailModal==='function')openDetailModal(_oFin,_oRows.join(''));};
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
[/铁皮硬化药剂/,'🛡️ 战术魔药','战中饮用立即凝结 25% 最大生命值厚实岩肤护盾（战斗V3.17.2实算）。'],
[/圣光解咒露/,'✨ 净化魔药','战中饮用回复 40 HP 并一键清除毒/血/燃/寒/晕/迟缓/抑愈（战斗V3.17.2实算）。'],
[/龙息抗性合剂/,'🐉 抗性魔药','整场战斗对龙息及巨龙吐息伤害减免 25%（战斗V3.17.2实算）。'],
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.17.2实时实算'))+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.17.2实算）</strong>'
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.17.2 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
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
dk_form:['🐉 龙血局部显化（战斗 V3.17.2 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.17.2 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.17.2 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
};
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V7.8.2 / 战斗 V3.17.2）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V7.8.2 / 战斗 V3.17.2）',[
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
  rows.push('<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.17.2 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_shShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_shBp+'</b>｜当前耐久：<b>'+durInf.dur+'%</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_shSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>');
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
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.17.2 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7820')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7820');doneMk.style.display='none';txtEl.appendChild(doneMk);
}catch(e){}
}
function buildStatusCardFromRaw(bodyRaw, savedDet, repTag){
savedDet=savedDet||[];
var plain=String(bodyRaw||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/p>\s*<p[^>]*>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\\r\\n/g,'\n').replace(/\\n/g,'\n');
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
      if(mid>=0){var d0=mv.getMvuData({type:'message',message_id:mid});if(d0&&d0.stat_data&&d0.stat_data.等级!=null)return Object.assign({},d0.stat_data);}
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
if(txtEl.querySelector('iframe[srcdoc*="降临铭刻"],iframe[srcdoc*="eld-bt-root"]')||(txtEl.textContent||'').indexOf('[降临铭刻]')!==-1)return false;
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
  var hasVarHint=(rawMes.indexOf('<UpdateVariable>')!==-1||rawMes.indexOf('<StatusPlaceHolderImpl')!==-1||!!txtEl.querySelector('.eld-var-seal')||/本[轮輪][变變][量数數]已更新/.test(txtEl.textContent||''));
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
    ov.style.cssText='position:fixed;inset:0;z-index:2147483002;background:rgba(6,5,3,.82);display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;';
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
      ov.innerHTML='<div style="width:min(480px,95vw);max-height:86dvh;display:flex;flex-direction:column;background:linear-gradient(180deg,#18130d,#0e0b08);border:1.5px solid #c9a24a;border-radius:3px;box-shadow:0 10px 34px rgba(0,0,0,.85);color:#f0e2c2;font-family:Georgia,serif;">'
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
  var CUR_VER=((topWin.__eldHotManifest&&topWin.__eldHotManifest.version)||(topWin.__eldManifest&&topWin.__eldManifest.version)||'7.8.2');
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
  function getTag(){var mf=getMf();return String((mf&&mf.tag)||'v7.8.2');}
  function getExpectVer(k){
    var mf=getMf();
    var mv=(mf&&mf.modules&&mf.modules[k]&&mf.modules[k].ver)||'';
    return String(mv||(mf&&mf.version)||'7.8.2');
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
      var ver=String((mf&&mf.version)||'7.8.2');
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
