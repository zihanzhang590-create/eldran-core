/* @eld-ver:7.9.0 */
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 97 && doc.getElementById('eld-float-bgm') && doc.getElementById('eld-float-bgm-style')) {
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
ver: 97, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
if (old && old.getAttribute('data-v') === '7900') return;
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7900');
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
    _oVal.onclick=function(ev){ev.stopPropagation();var _oClean=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();var _oTm=_oFin.match(/^【([^】]+)】/),_oTier=_oTm?_oTm[1].replace(/·传家$/,''):'凡铁';var _oRd=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(_oClean),_oTw=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(_oClean),_oShMul=_oRd?0.80:(_oTw?1.35:1.0);var _oShp=_oRd?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(_oTw?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');var _oBaseM=/圣遗|准圣遗/.test(_oTier)?0:(_oTier==='狱'?6500:(_oTier==='史诗'||_oTier==='禁忌'?4500:(_oTier==='魔导'?2200:(_oTier==='精铸'?1000:400))));var _oBp=_oBaseM?(Math.round(_oBaseM*_oShMul).toLocaleString()+' 点（基准'+_oBaseM.toLocaleString()+'×'+_oShMul+'）'):'∞（永不破损）';var _oSk=/圣遗|准圣遗/.test(_oTier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(_oTier==='狱'?'【盾技】熔炉焦盾震(24MP)':(_oTier==='史诗'||_oTier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(_oTier==='魔导'?'【盾技】星辉护盾墙(16MP)':(_oTier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));var _oRows=['<div class="dm-row"><span class="dm-tag">副手盾牌</span><span class="dm-tag">品阶：'+esc(_oTier)+'</span><span class="dm-tag">当前耐久：'+_oDur+'%</span></div>','<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.18.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_oShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_oBp+'</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_oSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>'];if(typeof openDetailModal==='function')openDetailModal(_oFin,_oRows.join(''));};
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
[/铁皮硬化药剂/,'🛡️ 战术魔药','战中饮用立即凝结 25% 最大生命值厚实岩肤护盾（战斗V3.18.0实算）。'],
[/圣光解咒露/,'✨ 净化魔药','战中饮用回复 40 HP 并一键清除毒/血/燃/寒/晕/迟缓/抑愈（战斗V3.18.0实算）。'],
[/龙息抗性合剂/,'🐉 抗性魔药','整场战斗对龙息及巨龙吐息伤害减免 25%（战斗V3.18.0实算）。'],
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
{re:/嗜血饮刃/,n:'嗜血饮刃',t:'武器被动',d:'普攻与单体战技自带 12% 生命偷取，对已挂【流血】目标偷取翻倍至 24%（战斗 V3.18.0 实算）。'},
{re:/反震壁垒/,n:'反震壁垒',t:'盾牌专属',d:'持盾格挡或弹反成功时，额外反震攻击者 18% 本次伤害并削弱其下次攻势（战斗 V3.18.0 实算）。'},
{re:/协奏共鸣/,n:'协奏共鸣',t:'副手专属',d:'副手短刃/轻弩/法器连携追击威力额外 +25%，副手铭文触发元素/毒血异常概率翻倍（战斗 V3.18.0 实算）。'},
{re:/疾步迅影/,n:'疾步迅影',t:'防具铭文',d:'常驻闪避 +8%、开战潜行先手 +12%、重甲潜行惩罚降至 -5%，赋予【防具】迅影步法(10MP)（战斗 V3.18.0 实算）。'},
{re:/魔导汲盾/,n:'魔导汲盾',t:'防具铭文',d:'每受击 1 次回复 4% 最大魔力，受魔法/元素直伤时额外生成 8% 最大生命护盾（战斗 V3.18.0 实算）。'},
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.18.0实时实算'))+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.18.0实算）</strong>'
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.18.0 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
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
dk_form:['🐉 龙血局部显化（战斗 V3.18.0 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.18.0 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.18.0 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
};
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V7.9.0 / 战斗 V3.18.0）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V7.9.0 / 战斗 V3.18.0）',[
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
  rows.push('<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.18.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_shShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_shBp+'</b>｜当前耐久：<b>'+durInf.dur+'%</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_shSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>');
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
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.18.0 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7900')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7900');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
  var CUR_VER=((topWin.__eldHotManifest&&topWin.__eldHotManifest.version)||(topWin.__eldManifest&&topWin.__eldManifest.version)||'7.9.0');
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
  function getTag(){var mf=getMf();return String((mf&&mf.tag)||'v7.9.0');}
  function getExpectVer(k){
    var mf=getMf();
    var mv=(mf&&mf.modules&&mf.modules[k]&&mf.modules[k].ver)||'';
    return String(mv||(mf&&mf.version)||'7.9.0');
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
      var ver=String((mf&&mf.version)||'7.9.0');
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
