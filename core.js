/* @eld-ver:7.10.0 */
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 99 && doc.getElementById('eld-float-bgm') && doc.getElementById('eld-float-bgm-style')) {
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
ver: 99, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
if (old && old.getAttribute('data-v') === '7100') return;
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

['#chat .mes_text[data-eld-ptheme]', 'position:relative;padding:11px 11px 12px !important;margin:4px 0 !important;border-radius:3px;line-height:1.82;letter-spacing:.02em;box-sizing:border-box;transition:border-color .2s,background .2s;'],
['#chat .mes_text[data-eld-ptheme] .eld-sp-card, #chat .mes_text[data-eld-ptheme] .custom-eld-sp-card', 'max-width:100% !important;width:100% !important;margin-left:0 !important;margin-right:0 !important;box-sizing:border-box !important;'],
['#chat .mes_text[data-eld-ptheme]::before', 'content:"";position:absolute;top:0;left:0;right:0;height:2px;pointer-events:none;'],
['#chat .mes_text[data-eld-ptheme]::after', 'content:"";position:absolute;bottom:0;left:12%;right:12%;height:1px;pointer-events:none;'],
['#chat .mes_text[data-eld-ptheme] .eld-pt-head', 'display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:10px;letter-spacing:1.4px;font-weight:bold;padding:0 0 7px;margin:0 0 9px;border-bottom:1px solid rgba(255,255,255,.1);user-select:none;'],
['#chat .mes_text[data-eld-ptheme] .eld-pt-btag', 'font-size:9px;letter-spacing:.4px;padding:1px 6px;border-radius:2px;font-weight:normal;'],
['#chat .mes_text[data-eld-ptheme] .eld-bbs-pill', 'display:inline-flex;align-items:center;gap:4px;font-size:10px;padding:2px 8px;margin:2px 0 6px;border-radius:2px;font-weight:bold;letter-spacing:.3px;'],
['#chat .mes_text[data-eld-ptheme] p', 'margin:0 0 0.78em;'],
['#chat .mes_text[data-eld-ptheme] em, #chat .mes_text[data-eld-ptheme] i', 'font-style:italic;opacity:.92;'],
['#chat .mes_text[data-eld-ptheme] ta_zh', 'display:inline;border:none !important;background:none !important;padding:0 !important;margin:0 !important;'],
['#chat .mes_text[data-eld-ptheme] ta_en, #chat .mes_text[data-eld-ptheme] ta_ja, #chat .mes_text[data-eld-ptheme] ta_ko, #chat .mes_text[data-eld-ptheme] ta_fr, #chat .mes_text[data-eld-ptheme] ta_de', 'display:block;font-size:0.86em;line-height:1.55;font-style:italic;margin:3px 0 9px;padding:2px 0 2px 9px;border-left:2px solid rgba(214,72,98,.45);color:rgba(240,206,214,.78);'],
['#chat .mes_text[data-eld-ptheme] bbs_start, #chat .mes_text[data-eld-ptheme] bbs_end', 'display:inline-block;font-size:10px;padding:2px 8px;margin:2px 0 6px;border-radius:2px;font-weight:bold;letter-spacing:.3px;'],
['#chat .mes_text[data-eld-ptheme="sanhong"]', 'background:radial-gradient(120% 45% at 50% 0%,rgba(198,28,58,.20) 0%,transparent 60%),linear-gradient(180deg,rgba(24,8,12,.92) 0%,rgba(12,5,7,.96) 100%) !important;border:1px solid rgba(218,52,82,.58) !important;box-shadow:0 6px 22px rgba(0,0,0,.55),inset 0 0 18px rgba(190,26,56,.12) !important;color:#f7e9ec;'],
['#chat .mes_text[data-eld-ptheme="sanhong"]::before', 'background:linear-gradient(90deg,transparent,#d92b4b 20%,#ff758f 50%,#d92b4b 80%,transparent);'],
['#chat .mes_text[data-eld-ptheme="sanhong"]::after', 'background:linear-gradient(90deg,transparent,rgba(232,68,98,.55),transparent);'],
['#chat .mes_text[data-eld-ptheme="sanhong"] .eld-pt-head', 'color:#ff7b96;border-bottom-color:rgba(220,56,86,.32);text-shadow:0 0 8px rgba(220,38,72,.45);'],
['#chat .mes_text[data-eld-ptheme="sanhong"] .eld-pt-btag', 'background:rgba(198,28,58,.24);border:1px solid rgba(255,112,140,.45);color:#ffd2dc;'],
['#chat .mes_text[data-eld-ptheme="sanhong"] .eld-bbs-pill, #chat .mes_text[data-eld-ptheme="sanhong"] bbs_start, #chat .mes_text[data-eld-ptheme="sanhong"] bbs_end', 'background:linear-gradient(90deg,rgba(165,20,46,.32),rgba(46,12,20,.65));border:1px solid rgba(232,74,102,.55);border-left:3px solid #ff4d6d;color:#ffd0da;'],
['#chat .mes_text[data-eld-ptheme="sanhong"] .eld-dlg', 'color:#ffccd8 !important;text-shadow:0 0 6px rgba(224,52,86,.28);'],
['#chat .mes_text[data-eld-ptheme="sanhong"] em, #chat .mes_text[data-eld-ptheme="sanhong"] i', 'color:#e6b8c4;'],
['#chat .mes_text[data-eld-ptheme="sanhong"] blockquote', 'border-left:3px solid #e03c5c;background:rgba(180,24,52,.14);padding:6px 10px;margin:6px 0;color:#f5d5dc;'],
['#chat .mes_text[data-eld-ptheme="gold"]', 'background:radial-gradient(120% 42% at 50% 0%,rgba(212,175,55,.12) 0%,transparent 58%),linear-gradient(180deg,rgba(20,16,11,.90) 0%,rgba(12,10,7,.95) 100%) !important;border:1px solid rgba(196,158,72,.44) !important;box-shadow:0 5px 18px rgba(0,0,0,.48) !important;color:#f2ead8;'],
['#chat .mes_text[data-eld-ptheme="gold"]::before', 'background:linear-gradient(90deg,transparent,#c9a24a 22%,#ffe299 50%,#c9a24a 78%,transparent);'],
['#chat .mes_text[data-eld-ptheme="gold"]::after', 'background:linear-gradient(90deg,transparent,rgba(212,175,55,.42),transparent);'],
['#chat .mes_text[data-eld-ptheme="gold"] .eld-pt-head', 'color:#e6c46d;border-bottom-color:rgba(201,162,74,.26);'],
['#chat .mes_text[data-eld-ptheme="gold"] .eld-pt-btag', 'background:rgba(201,162,74,.16);border:1px solid rgba(212,175,55,.4);color:#ffe699;'],
['#chat .mes_text[data-eld-ptheme="gold"] .eld-bbs-pill, #chat .mes_text[data-eld-ptheme="gold"] bbs_start, #chat .mes_text[data-eld-ptheme="gold"] bbs_end', 'background:rgba(42,32,16,.65);border:1px solid rgba(201,162,74,.45);border-left:3px solid #e6c46d;color:#ffe699;'],
['#chat .mes_text[data-eld-ptheme="gold"] .eld-dlg', 'color:#ffeab5 !important;'],
['#chat .mes_text[data-eld-ptheme="frost"]', 'background:radial-gradient(120% 42% at 50% 0%,rgba(110,185,240,.14) 0%,transparent 58%),linear-gradient(180deg,rgba(12,20,30,.92) 0%,rgba(8,13,20,.96) 100%) !important;border:1px solid rgba(114,178,230,.46) !important;box-shadow:0 5px 18px rgba(0,0,0,.48) !important;color:#e6f2ff;'],
['#chat .mes_text[data-eld-ptheme="frost"]::before', 'background:linear-gradient(90deg,transparent,#5ca4d4 22%,#bce4ff 50%,#5ca4d4 78%,transparent);'],
['#chat .mes_text[data-eld-ptheme="frost"] .eld-pt-head', 'color:#9ad6ff;border-bottom-color:rgba(114,178,230,.28);'],
['#chat .mes_text[data-eld-ptheme="frost"] .eld-pt-btag', 'background:rgba(92,164,212,.18);border:1px solid rgba(154,214,255,.4);color:#d6f0ff;'],
['#chat .mes_text[data-eld-ptheme="frost"] .eld-bbs-pill, #chat .mes_text[data-eld-ptheme="frost"] bbs_start, #chat .mes_text[data-eld-ptheme="frost"] bbs_end', 'background:rgba(16,32,48,.65);border:1px solid rgba(114,178,230,.45);border-left:3px solid #8ad2ff;color:#cceaff;'],
['#chat .mes_text[data-eld-ptheme="violet"]', 'background:radial-gradient(120% 42% at 50% 0%,rgba(162,110,240,.16) 0%,transparent 58%),linear-gradient(180deg,rgba(18,12,28,.92) 0%,rgba(10,7,17,.96) 100%) !important;border:1px solid rgba(162,114,235,.48) !important;box-shadow:0 5px 18px rgba(0,0,0,.48) !important;color:#efe8fa;'],
['#chat .mes_text[data-eld-ptheme="violet"]::before', 'background:linear-gradient(90deg,transparent,#8f62d9 22%,#d8bdff 50%,#8f62d9 78%,transparent);'],
['#chat .mes_text[data-eld-ptheme="violet"] .eld-pt-head', 'color:#d0b0ff;border-bottom-color:rgba(162,114,235,.3);'],
['#chat .mes_text[data-eld-ptheme="violet"] .eld-pt-btag', 'background:rgba(143,98,217,.2);border:1px solid rgba(208,176,255,.4);color:#eadbff;'],
['#chat .mes_text[data-eld-ptheme="violet"] .eld-bbs-pill, #chat .mes_text[data-eld-ptheme="violet"] bbs_start, #chat .mes_text[data-eld-ptheme="violet"] bbs_end', 'background:rgba(30,18,48,.65);border:1px solid rgba(162,114,235,.45);border-left:3px solid #c299ff;color:#e5d0ff;'],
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7100');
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
    _oVal.onclick=function(ev){ev.stopPropagation();var _oClean=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();var _oTm=_oFin.match(/^【([^】]+)】/),_oTier=_oTm?_oTm[1].replace(/·传家$/,''):'凡铁';var _oRd=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(_oClean),_oTw=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(_oClean),_oShMul=_oRd?0.80:(_oTw?1.35:1.0);var _oShp=_oRd?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(_oTw?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');var _oBaseM=/圣遗|准圣遗/.test(_oTier)?0:(_oTier==='狱'?6500:(_oTier==='史诗'||_oTier==='禁忌'?4500:(_oTier==='魔导'?2200:(_oTier==='精铸'?1000:400))));var _oBp=_oBaseM?(Math.round(_oBaseM*_oShMul).toLocaleString()+' 点（基准'+_oBaseM.toLocaleString()+'×'+_oShMul+'）'):'∞（永不破损）';var _oSk=/圣遗|准圣遗/.test(_oTier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(_oTier==='狱'?'【盾技】熔炉焦盾震(24MP)':(_oTier==='史诗'||_oTier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(_oTier==='魔导'?'【盾技】星辉护盾墙(16MP)':(_oTier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));var _oRows=['<div class="dm-row"><span class="dm-tag">副手盾牌</span><span class="dm-tag">品阶：'+esc(_oTier)+'</span><span class="dm-tag">当前耐久：'+_oDur+'%</span></div>','<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.19.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_oShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_oBp+'</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_oSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>'];if(typeof openDetailModal==='function')openDetailModal(_oFin,_oRows.join(''));};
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
[/铁皮硬化药剂/,'🛡️ 战术魔药','战中饮用立即凝结 25% 最大生命值厚实岩肤护盾（战斗V3.19.0实算）。'],
[/圣光解咒露/,'✨ 净化魔药','战中饮用回复 40 HP 并一键清除毒/血/燃/寒/晕/迟缓/抑愈（战斗V3.19.0实算）。'],
[/龙息抗性合剂/,'🐉 抗性魔药','整场战斗对龙息及巨龙吐息伤害减免 25%（战斗V3.19.0实算）。'],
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
{re:/裂界真伤/,n:'⚡裂界真伤',t:'稀有真伤词条',d:'平衡真伤机制（战斗 V3.19.0）：将攻击总伤害的 25% 转化为无视防具减伤与敌方护盾的紫金真实伤害（真伤不吃暴击翻倍，仍受跨 10 级反无双红线锁 1 伤约束）；其余 75% 走常规结算。'},
{re:/嗜血饮刃/,n:'嗜血饮刃',t:'武器被动',d:'普攻与单体战技自带 12% 生命偷取，对已挂【流血】目标偷取翻倍至 24%（战斗 V3.19.0 实算）。'},
{re:/反震壁垒/,n:'反震壁垒',t:'盾牌专属',d:'持盾格挡或弹反成功时，额外反震攻击者 18% 本次伤害并削弱其下次攻势（战斗 V3.19.0 实算）。'},
{re:/协奏共鸣/,n:'协奏共鸣',t:'副手专属',d:'副手短刃/轻弩/法器连携追击威力额外 +25%，副手铭文触发元素/毒血异常概率翻倍（战斗 V3.19.0 实算）。'},
{re:/疾步迅影/,n:'疾步迅影',t:'防具铭文',d:'常驻闪避 +8%、开战潜行先手 +12%、重甲潜行惩罚降至 -5%，赋予【防具】迅影步法(10MP)（战斗 V3.19.0 实算）。'},
{re:/魔导汲盾/,n:'魔导汲盾',t:'防具铭文',d:'每受击 1 次回复 4% 最大魔力，受魔法/元素直伤时额外生成 8% 最大生命护盾（战斗 V3.19.0 实算）。'},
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.19.0实时实算'))+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.19.0实算）</strong>'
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.19.0 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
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
dk_form:['🐉 龙血局部显化（战斗 V3.19.0 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.19.0 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.19.0 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
};
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V7.10.0 / 战斗 V3.19.0）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V7.10.0 / 战斗 V3.19.0）',[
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
  rows.push('<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.19.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_shShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_shBp+'</b>｜当前耐久：<b>'+durInf.dur+'%</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_shSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>');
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
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.19.0 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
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
var _ELD_NPC_FAC={"赫卡蒂娅":"i","贝洛娜":"i","维尔加":"i","赛芙琳":"i","绯黛":"i","冥织":"i","烬灯":"i","莫莉亚":"i","灰笠":"i","刻尔维娅":"i","鸦瞳":"i","芙萝伦丝":"s","玛蒂尔达":"s","斯卡蕾特":"s","佩拉":"s","科琳娜":"s","奈丽雅":"s","阿米拉":"n","塔玛拉":"n","迦娜":"n","娜迪亚":"n","雅斯敏":"n","妮菲塔丽":"n","切莱丝特":"v","比安卡":"v","索蕾娅":"v","佩特拉":"v","缪琳":"v","洛蕾塔":"v","瓦妮莎":"v","珂赛特":"v","娜塔莎":"v","洛伦佐":"v","尼希尔":"m","蜜铃":"n","铃薇":"n","雪糯":"n","米霜":"n","青芽":"e","铃露":"e","空条馄饨":"d","莎拉":"m","娜娜":"d","小红":"d","艾拉丝":"d","艾莉希亚":"h","薇薇安":"h","蕾娜":"n","塞拉菲娜":"n","阿斯塔莉亚":"d","米娅":"d","卡琳娜":"d","莫甘娜":"m","贝阿朵莉丝":"m","莉莉姆":"m","赛西莉亚":"h","莫里斯":"h","莉莉安":"h","玛莎":"h","加雷斯":"h","菲奥娜":"h","露露":"h","卡蜜拉":"m","芙蕾雅":"m","丝缇娜":"m","巴尔萨泽":"m","希尔薇娅":"e","艾琳娜":"e","芙洛拉":"e","塞拉斯":"e","维多利亚":"d","巴克":"d","托比":"d","索林":"n","灰鼠":"n","克劳德":"n","露娜":"n","莉亚娜":"n","蕾欧娜":"n","巴顿":"n","奥菲莉亚":"h","伊莎贝拉":"h","莱拉":"h","可可":"n","芙兰卡":"n","艾薇琳":"h","奥萝拉":"e","诺薇娅":"n","夏洛特":"s","克洛伊":"h","塞壬娜":"s","帕芙":"s","萨菲拉":"m","希尔菲":"n","露蜜儿":"m","布蕾尔":"n","克蕾雅":"h","洛琳":"h","赛琳":"h","索菲亚":"h","诺拉":"h","绯莉娅":"d","莉薇娅":"d","雷娜塔":"d","塞薇拉":"m","瓦伦蒂娜":"m","梅菲丝":"m","芬里尔娅":"m","艾尔菲娜":"e","洛蕾莱":"s","掌柜白露":"n","绯夜":"n","希娅":"s","莉兹":"m","艾丝特尔":"d","爱茵莱斯特":"d","卡珊德拉":"h","格温多琳":"h","艾莉诺":"h","洛兰":"h","科莱特":"h","奥古斯都":"h","罗莎琳德":"n","温蒂":"n","蕾雯":"n","扎哈拉":"n","阿斯特丽德":"s","玛格达":"n","赫莲娜":"h","希尔达":"h","贝琳达":"h","玛琳娜":"s","阿黛尔":"h","瓦尔基娅":"m","西格莉德":"m","涅菲莉娅":"m","阿莱莎":"m","索兰雅":"d","瓦莱丽亚":"d","布伦希尔德":"d","赛蕾娜":"n","黛安娜":"h","塞西尔":"s","萝丝":"s","维拉":"n","瓦伦":"h","蕾蒂西亚":"m","芙蕾丝":"d","奥德里奇":"h","朱迪思":"h","克劳迪娅":"h","维奥莱特":"h","米拉贝尔":"h","米拉蕾娅":"s","维斯珀·暗潮":"m","巴博萨":"s","卡特琳娜":"s","潜渊老杰克":"s","卢克蕾齐娅":"m","老木匠汉克":"n","妮可拉":"m","希露":"h","菲尔":"e","露西娅":"h","奥蕾莉丝":"d","伊芙琳":"m","希尔芙":"e","塞莱斯蒂娅":"s","阿斯特拉":"n","米蕾娅":"h","贝拉":"h","修女艾玛":"h","梅琳":"n","琴音":"n","莉莉丝":"m","瑟琳娜":"m","维克托":"m","薇尔":"m","克拉拉":"h","老约翰":"s","霜翼":"d","莫瑞丝":"n","夜璃":"n","蕾拉妮":"n","蒂芙尼":"m","黛西":"m","布伦达":"n","雪绒":"n","风铃":"n","米露":"c","翠蔓":"n","赤璃":"m","希波吕忒":"n","米莉亚":"n","阿塔兰忒":"n","伊丽丝":"n","维蕾娜":"d","露米娜":"d","缇娅":"d","莓糖":"d","巴尔克":"d","绯晶":"d","珀光":"d","赤岩":"d","翠鳞":"m","汐雅":"m","糯糯":"m","玛格丽特":"h","克莱尔":"h","安洁":"h","佩妮":"h","叽咕":"n","洛蒂":"n","菲莉丝":"h","珊妮":"s","芷兰":"n","枫影":"n","露芽":"n","银枝":"n","粟米":"h","烈影":"h","白果":"h","小铛":"m","幽璃":"m","织月":"m","莹泡":"m","绯蕊":"n","晴羽":"n","沙琳":"n","星璃":"c","幽纱":"m","炽绒":"n","凛晶":"n","碎岩":"m","瑶瑶":"n","塞勒涅":"c","星岚":"c","璃月":"c","星遥":"c","绵朵":"c","绒雪":"c","诺克蒂娅":"d","菲雪":"d","伊瑟琳":"d","灵罗娃娃":"h","格温":"h","米莉":"h","雪莉":"d","烬翼":"d","卡洛琳":"s","玛拉基":"m","德拉科":"m","莫德":"m","艾玛":"h","白露":"n","汉克":"n","老杰克":"s","维斯珀":"m","泡芙":"s","小泡芙":"s","格雷":"n","艾斯特尔":"d","塞西莉亚":"h","赛勒涅":"c","赛壬娜":"s","赛拉菲娜":"n","赛拉斯":"e","赛西尔":"s","赛薇拉":"m","塞琳":"h","塞蕾娜":"n","希尔薇":"e","艾尔菲":"e","银枝婆婆":"n","阿瑶":"n","贝阿特丽丝":"m","维蕾娜·圣罗兰":"d","艾莉希亚·圣瓦伦丁":"h","奥蕾莉丝·蒂娜":"d","贝拉·冯·海因茨":"h","洛兰伯爵":"h","玛莎大婶":"h","大副老约翰":"s","珊瑚姬":"s","诺艾尔":"h","露丝卡":"d","薇奥拉":"e","汐琳":"s","瑟兰":"m","瑟莉丝":"d","法芙娜":"d","莫妮卡":"n","温妮":"h","格蕾塔":"s","艾米雅":"h","丝黛拉":"m","布兰琪":"h","奥莉薇亚":"e","伊索尔德":"h","凯瑟琳":"h","尤菲":"m","希尔瓦娜":"e","卡西娅":"m","海伦娜":"s","星汐":"c","阿丽亚":"c","维罗妮卡":"m","米洛拉":"s","艾尔莎":"n","伊莲娜":"n","绯雪圣礼使":"h","圣诞老人":"h","女圣诞老人":"h","莉薇":"e","塞拉菲尔":"c","奥蕾拉":"c","玛尔戈斯":"m","伊芙蕾":"m","克洛维斯":"m","维斯塔":"m","墨尔维斯":"m","卡拉":"m","阿撒托莉":"m","玛尔菲":"m","梅根":"h","花婆梅根":"h","麦饼摊阿婆":"h","鲍勃":"n","车夫鲍勃":"n","老车夫":"n","艾达":"h","卖花婆":"h","鹿裔卖花婆":"h","皮特":"h","鞋匠皮特":"h","老修鞋匠":"h","达伦":"h","码头工达伦":"h","里昂":"n","吟游诗人里昂":"n","阿杏":"s","渔娘阿杏":"s","老吉姆":"s","吉姆":"s","奥莉":"e","露西尔":"h","克里斯汀":"m","赫斯缇亚":"d","克莉丝塔":"d","雷欧妮":"d","阿芙罗拉":"d","伊格妮丝":"d","西尔维娜":"d","索拉娅":"d","莉丝贝特":"m","莫妮娅":"n","芭芭拉":"h","菲比":"h","珀蜜拉":"m","汐璃":"m","炽糖":"i","德丽莎":"h","达芙妮":"n","尤金妮娅":"h","帕梅拉":"n","罗薇娜":"e","卡门":"s","法蒂玛":"m","娜奥米":"s","莎乐美":"m","米涅瓦":"v","奥黛丽":"m","罗克珊娜":"m","蕾吉娜":"d","耶洗别":"i","苏茜":"m","Susie":"m","三红娘":"c","三红":"c","艾克西亚":"c","Exia":"c","飒牙":"m","荒原笑刃":"m","赭砂":"n","盐晶向导":"n","绛丝":"m","暗网巧织":"m","金爪":"m","金瞳鉴矿":"m","奥格娜":"m","巨釜烤娘":"m","乌尔莎":"n","暖绒祭祝":"n","沫儿":"m","蜜露凝晶":"m","岚苔":"e","雾叶调香":"e","奈莎":"m","骨殿守灯":"m","芬妮":"m","银鬃盾哨":"m","虹翎":"v","虹彩星羽":"v","赫拉":"i","熔炉犬匠":"i"};topWin.__eldNpcFac=_ELD_NPC_FAC;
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
var _ELD_P5_COMMIT='a0c069434e556e14c872bc04712f39a580dc9858';
var _ELD_PORTRAIT5_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["赫卡蒂娅","贝洛娜","维尔加","赛芙琳","绯黛","冥织","烬灯","莫莉亚","灰笠","刻尔维娅","鸦瞳","赫斯缇亚","克莉丝塔","雷欧妮","阿芙罗拉","伊格妮丝","西尔维娜","索拉娅","莉丝贝特","莫妮娅","德丽莎","达芙妮","尤金妮娅","帕梅拉","罗薇娜","卡门","法蒂玛","娜奥米","莎乐美","米涅瓦","奥黛丽","罗克珊娜","蕾吉娜","耶洗别"]);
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
var _ELD_PORTRAIT_ALIAS={"Florence":"芙萝伦丝","碧波领航员":"芙萝伦丝","Matilda":"玛蒂尔达","绯焰炮娘":"玛蒂尔达","Scarlett":"斯卡蕾特","黑帆魅影":"斯卡蕾特","Pella":"佩拉","珊瑚拾宝娘":"佩拉","Corinna":"科琳娜","蒸汽兔匠":"科琳娜","Nereia":"奈丽雅","浪涛吟唱者":"奈丽雅","Amira":"阿米拉","星井观星巫女":"阿米拉","Tamara":"塔玛拉","烈阳锻炉之狮":"塔玛拉","Janna":"迦娜","琥珀盐泉老板娘":"迦娜","Nadia":"娜迪亚","残帆毒蝎姬":"娜迪亚","Yasmin":"雅斯敏","丝路驼铃领队":"雅斯敏","Nefertari":"妮菲塔丽","沉沙守陵圣女":"妮菲塔丽","Lucille":"露西尔","圣银守誓者":"露西尔","Christine":"克里斯汀","绯烬女爵":"克里斯汀","流浪剑士巫妖":"尼希尔","晨露守铃娘":"蜜铃","巡原采盐娘":"铃薇","寒冰抱坛兔":"雪糯","冰窖守酒师":"米霜","橡果怪力妖精":"青芽","铃兰哭包药灵":"铃露","Nihil":"尼希尔","余生剑士":"尼希尔","Miling":"蜜铃","Lingwei":"铃薇","Xuenuo":"雪糯","Mishuang":"米霜","Qingya":"青芽","Linglu":"铃露","馄饨":"空条馄饨","Sarah":"莎拉","赤狼女王":"莎拉","Nana":"娜娜","小红":"娜娜","灵罗娃娃":"格温","艾玛":"修女艾玛","白露":"掌柜白露","汉克":"老木匠汉克","老杰克":"潜渊老杰克","维斯珀":"维斯珀·暗潮","泡芙":"帕芙","小泡芙":"帕芙","格雷":"灰鼠","艾斯特尔":"艾丝特尔","塞西莉亚":"赛西莉亚","赛勒涅":"塞勒涅","赛壬娜":"塞壬娜","赛拉菲娜":"塞拉菲娜","赛拉斯":"塞拉斯","赛西尔":"塞西尔","赛薇拉":"塞薇拉","塞琳":"赛琳","塞蕾娜":"赛蕾娜","希尔薇":"希尔薇娅","艾尔菲":"艾尔菲娜","银枝婆婆":"银枝","阿瑶":"瑶瑶","贝阿特丽丝":"贝阿朵莉丝","维蕾娜·圣罗兰":"维蕾娜","艾莉希亚·圣瓦伦丁":"艾莉希亚","奥蕾莉丝·蒂娜":"奥蕾莉丝","贝拉·冯·海因茨":"贝拉","洛兰伯爵":"洛兰","玛莎大婶":"玛莎","大副老约翰":"老约翰","珊瑚姬":"米拉蕾娅","绯雪圣礼使":"诺艾尔","圣诞老人":"诺艾尔","女圣诞老人":"诺艾尔","莉薇":"奥莉薇亚","奥莉":"奥莉薇亚","花婆梅根":"梅根","麦饼摊阿婆":"梅根","车夫鲍勃":"鲍勃","老车夫":"鲍勃","卖花婆":"艾达","鹿裔卖花婆":"艾达","鞋匠皮特":"皮特","老修鞋匠":"皮特","码头工达伦":"达伦","吟游诗人里昂":"里昂","渔娘阿杏":"阿杏","吉姆":"老吉姆","绯冠魅皇":"莉丝贝特","法莉谢尔":"莉丝贝特","赤狱女王":"赫卡蒂娅","赤曜焚冠":"赫卡蒂娅","黑曜大锻主":"维尔加","暗砂摆渡主":"冥织","星门大狱长":"刻尔维娅","审讯女官":"赛芙琳","绯伞女大公":"莫莉亚","赤冠圣焰":"赫斯缇亚","白雪圣咏":"克莉丝塔","黑曜圣雷":"雷欧妮","晨辉双圣":"阿芙罗拉","熔雷女爵":"伊格妮丝","极夜星冰":"西尔维娜","圣渊暗冕":"索拉娅","断骨债母":"莫妮娅","伪善白莲":"德丽莎","血账修女":"德丽莎","欺雪绿茶":"达芙妮","剥皮金丝雀":"尤金妮娅","坠崖笑鸦":"帕梅拉","枯叶疯精":"罗薇娜","赤海剥帆":"卡门","沙海榨水":"法蒂玛","溺歌暗礁":"娜奥米","黑蛛毒寡妇":"莎乐美","碎瓷毒娘":"米涅瓦","血浴屠爵":"奥黛丽","篡魂冰后":"罗克珊娜","暴虐赤鳞":"蕾吉娜","赤链焚魂":"耶洗别","Susie":"苏茜","三红":"三红娘","艾克西亚":"三红娘","Exia":"三红娘","能天使艾克西亚":"三红娘","荒原笑刃":"飒牙","盐晶向导":"赭砂","暗网巧织":"绛丝","金瞳鉴矿":"金爪","巨釜烤娘":"奥格娜","暖绒祭祝":"乌尔莎","蜜露凝晶":"沫儿","雾叶调香":"岚苔","骨殿守灯":"奈莎","银鬃盾哨":"芬妮","虹彩星羽":"虹翎","熔炉犬匠":"赫拉"};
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

topWin.__eldProseTheme=(function(){
  var KEY='eld_prose_theme';
  function get(){try{return topWin.localStorage.getItem(KEY)||'auto';}catch(e){return 'auto';}}
  function set(v){
    try{topWin.localStorage.setItem(KEY,String(v||'auto'));}catch(e){}
    try{
      var chat=doc.getElementById('chat');
      if(chat)chat.querySelectorAll('.mes').forEach(function(m){applyProseFrame(m);});
    }catch(e){}
  }
  return {get:get,set:set};
})();
function applyProseFrame(mesEl){
try{
  if(!mesEl||mesEl.getAttribute('is_user')==='true')return;
  var txtEl=mesEl.querySelector('.mes_text');if(!txtEl)return;
  if(txtEl.querySelector('iframe[srcdoc*="降临铭刻"]')||(txtEl.textContent||'').indexOf('[降临铭刻]')!==-1){
    txtEl.removeAttribute('data-eld-ptheme');
    var oh0=txtEl.querySelector(':scope > .eld-pt-head');if(oh0)oh0.remove();
    return;
  }
  var pref=(topWin.__eldProseTheme&&topWin.__eldProseTheme.get())||'auto';
  if(pref==='off'||!doc.body.classList.contains('eld-prose-on')){
    txtEl.removeAttribute('data-eld-ptheme');
    var oh1=txtEl.querySelector(':scope > .eld-pt-head');if(oh1)oh1.remove();
    return;
  }
  var midAttr=mesEl.getAttribute('mesid'),mid=(midAttr!==null&&midAttr!=='')?parseInt(midAttr,10):-1;
  var rawMes='';
  try{var ctx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(ctx&&Array.isArray(ctx.chat)&&mid>=0&&ctx.chat[mid])rawMes=String(ctx.chat[mid].mes||'');}catch(e){}
  var domHtml=txtEl.innerHTML||'';
  var isSanhong=/<ta_(?:zh|en|ja|ko|hub|choices)\b|<bbs_(?:start|end)\b/i.test(rawMes)||!!txtEl.querySelector('ta_zh,ta_en,ta_ja,ta_ko,bbs_start,bbs_end');
  var isBilingual=/<ta_(?:en|ja|ko|fr|de)\b/i.test(rawMes)||!!txtEl.querySelector('ta_en,ta_ja,ta_ko,ta_fr,ta_de');
  var theme=pref;
  if(pref==='auto'){
    if(isSanhong)theme='sanhong';
    else if(doc.body.classList.contains('eld-skin-frost'))theme='frost';
    else if(doc.body.classList.contains('eld-skin-crimson'))theme='sanhong';
    else theme='gold';
  }
  txtEl.setAttribute('data-eld-ptheme',theme);
  // Format literal <bbs_start>...</bbs_start> / <bbs_end>...</bbs_end> if left as plain text paragraphs
  txtEl.querySelectorAll('p').forEach(function(p){
    if(p.getAttribute('data-eld-bbs')==='1'||p.closest('.eld-sp-card,.custom-eld-sp-card,pre,code'))return;
    var t0=(p.textContent||'').trim();
    var mb=t0.match(/^<bbs_(start|end)>([\s\S]+?)<\/bbs_\1>$/i);
    if(mb){
      p.setAttribute('data-eld-bbs','1');
      p.innerHTML='<span class="eld-bbs-pill">'+(mb[1].toLowerCase()==='start'?'🕰️ 启幕 · ':'🕯️ 落幕 · ')+esc(mb[2].trim())+'</span>';
    }
  });
  var head=txtEl.querySelector(':scope > .eld-pt-head');
  var lblMap={
    sanhong:(isSanhong?'🩸 TRANS-AM · 三红赤红共鸣':'🌹 绯红敕令 · 红玫瑰诗章'),
    gold:'⚜️ 艾尔德兰 · 鎏金编年诗章',
    frost:'❄️ 霜雪星穹 · 极北旅者纪行',
    violet:'✧ 星辉秘典 · 命途启示录'
  };
  var rTag=isSanhong?(isBilingual?'🌐 双语兼容 · 三红联动':'✦ 三红专属联动'):(theme==='sanhong'?'绯红主题':theme==='frost'?'霜雪主题':theme==='violet'?'星紫主题':'黑金主题');
  var hHtml='<span>'+lblMap[theme]+'</span><span class="eld-pt-btag">'+rTag+'</span>';
  if(!head){
    head=doc.createElement('div');head.className='eld-pt-head';head.innerHTML=hHtml;
    txtEl.insertBefore(head,txtEl.firstChild);
  }else if(head.innerHTML!==hHtml){
    head.innerHTML=hHtml;
  }
}catch(e){}
}
function enhanceProse(mesEl){
if(!mesEl||!doc.body.classList.contains('eld-prose-on')||isStreaming())return;
if(mesEl.getAttribute('is_user')==='true')return;
var txtEl=mesEl.querySelector('.mes_text');
if(!txtEl)return;
var doneEl=txtEl.querySelector('.eld-prose-done');
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7100')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7100');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
applyProseFrame(mesList[i]);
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
  var CUR_VER=((topWin.__eldHotManifest&&topWin.__eldHotManifest.version)||(topWin.__eldManifest&&topWin.__eldManifest.version)||'7.10.0');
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
  function getTag(){var mf=getMf();return String((mf&&mf.tag)||'v7.10.0');}
  function getExpectVer(k){
    var mf=getMf();
    var mv=(mf&&mf.modules&&mf.modules[k]&&mf.modules[k].ver)||'';
    return String(mv||(mf&&mf.version)||'7.10.0');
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
      var ver=String((mf&&mf.version)||'7.10.0');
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
