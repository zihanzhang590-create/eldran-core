/* @eld-ver:7.8.1 */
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 95 && doc.getElementById('eld-float-bgm') && doc.getElementById('eld-float-bgm-style')) {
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
['eld-float-bgm', 'eld-float-bgm-style', 'eld-hb-modal', 'eld-ui-pop', 'eld-ui-modal'].forEach(function (id) {
var nodes = doc.querySelectorAll('#' + id);
for (var i = 0; i < nodes.length; i++) nodes[i].remove();
});
try { delete topWin.__eldBgm; } catch (e) { topWin.__eldBgm = null; }
}
topWin.__eldBgm = {
ver: 95, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
if (old && old.getAttribute('data-v') === '7810') return;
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7810');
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
    _oVal.onclick=function(ev){ev.stopPropagation();var _oClean=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();var _oTm=_oFin.match(/^【([^】]+)】/),_oTier=_oTm?_oTm[1].replace(/·传家$/,''):'凡铁';var _oRd=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(_oClean),_oTw=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(_oClean),_oShMul=_oRd?0.80:(_oTw?1.35:1.0);var _oShp=_oRd?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(_oTw?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');var _oBaseM=/圣遗|准圣遗/.test(_oTier)?0:(_oTier==='狱'?6500:(_oTier==='史诗'||_oTier==='禁忌'?4500:(_oTier==='魔导'?2200:(_oTier==='精铸'?1000:400))));var _oBp=_oBaseM?(Math.round(_oBaseM*_oShMul).toLocaleString()+' 点（基准'+_oBaseM.toLocaleString()+'×'+_oShMul+'）'):'∞（永不破损）';var _oSk=/圣遗|准圣遗/.test(_oTier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(_oTier==='狱'?'【盾技】熔炉焦盾震(24MP)':(_oTier==='史诗'||_oTier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(_oTier==='魔导'?'【盾技】星辉护盾墙(16MP)':(_oTier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));var _oRows=['<div class="dm-row"><span class="dm-tag">副手盾牌</span><span class="dm-tag">品阶：'+esc(_oTier)+'</span><span class="dm-tag">当前耐久：'+_oDur+'%</span></div>','<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.17.1 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_oShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_oBp+'</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_oSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>'];if(typeof openDetailModal==='function')openDetailModal(_oFin,_oRows.join(''));};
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
[/铁皮硬化药剂/,'🛡️ 战术魔药','战中饮用立即凝结 25% 最大生命值厚实岩肤护盾（战斗V3.17.1实算）。'],
[/圣光解咒露/,'✨ 净化魔药','战中饮用回复 40 HP 并一键清除毒/血/燃/寒/晕/迟缓/抑愈（战斗V3.17.1实算）。'],
[/龙息抗性合剂/,'🐉 抗性魔药','整场战斗对龙息及巨龙吐息伤害减免 25%（战斗V3.17.1实算）。'],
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.17.1实时实算'))+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.17.1实算）</strong>'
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.17.1 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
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
dk_form:['🐉 龙血局部显化（战斗 V3.17.1 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.17.1 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.17.1 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
};
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V7.8.1 / 战斗 V3.17.1）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V7.8.1 / 战斗 V3.17.1）',[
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
  rows.push('<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.17.1 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_shShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_shBp+'</b>｜当前耐久：<b>'+durInf.dur+'%</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_shSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>');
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
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.17.1 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7810')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7810');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
var wr=doc.createElement('div');wr.innerHTML=repH;
var cardEl=wr.firstChild;if(!cardEl)return false;
if(tag==='mvu'&&mvuSig)cardEl.setAttribute('data-eld-mvu-sig',mvuSig);
var seal=txtEl.querySelector('.eld-var-seal');
if(seal&&seal.parentNode===txtEl)txtEl.insertBefore(cardEl,seal);
else txtEl.appendChild(cardEl);
return true;
}catch(e){return false;}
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
  var CUR_VER=((topWin.__eldHotManifest&&topWin.__eldHotManifest.version)||(topWin.__eldManifest&&topWin.__eldManifest.version)||'7.8.1');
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
  function getTag(){var mf=getMf();return String((mf&&mf.tag)||'v7.8.1');}
  function getExpectVer(k){
    var mf=getMf();
    var mv=(mf&&mf.modules&&mf.modules[k]&&mf.modules[k].ver)||'';
    return String(mv||(mf&&mf.version)||'7.8.1');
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
      var ver=String((mf&&mf.version)||'7.8.1');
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
