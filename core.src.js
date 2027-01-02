/* @eld-ver:8.6.2 */
(function(){
var topWin=window;try{while(topWin.parent&&topWin.parent!==topWin){if(topWin.parent.document)topWin=topWin.parent;else break;}}catch(e){}
var doc=topWin.document;if(!doc||!doc.body)return;
var _ELD_LS_MEM=(topWin.__eldLsMem||(topWin.__eldLsMem={}));
var _ELD_LS_DIRTY=(topWin.__eldLsDirty||(topWin.__eldLsDirty={}));
function _eldPurgeLsBloat(onlyDead){
try{
  var ks=onlyDead?['eld_hot_mod_hb','eld_hot_mod_st']:['eld_hot_mod_hb','eld_hot_mod_st','eld_hot_mod_bt','eld_hot_mod_cc','eld_hot_mod_cc_css'];
  for(var i=0;i<ks.length;i++){try{topWin.localStorage.removeItem(ks[i]);}catch(e){}}
}catch(e){}
}
function _eldLsGet(k){
if(_ELD_LS_DIRTY[k]&&Object.prototype.hasOwnProperty.call(_ELD_LS_MEM,k))return _ELD_LS_MEM[k];
try{var v=topWin.localStorage.getItem(k);if(v!==null){_ELD_LS_MEM[k]=v;return v;}}catch(e){}
return Object.prototype.hasOwnProperty.call(_ELD_LS_MEM,k)?_ELD_LS_MEM[k]:null;
}
function _eldLsSet(k,v){
var s=String(v);
_ELD_LS_MEM[k]=s;
try{topWin.localStorage.setItem(k,s);delete _ELD_LS_DIRTY[k];return true;}catch(e){
  _eldPurgeLsBloat(false);
  try{topWin.localStorage.setItem(k,s);delete _ELD_LS_DIRTY[k];return true;}catch(e2){_ELD_LS_DIRTY[k]=1;return false;}
}
}
function _eldLsDel(k){
delete _ELD_LS_MEM[k];delete _ELD_LS_DIRTY[k];
try{topWin.localStorage.removeItem(k);}catch(e){}
}
topWin.__eldPurgeLsBloat=_eldPurgeLsBloat;
topWin.__eldLsGet=_eldLsGet;
topWin.__eldLsSet=_eldLsSet;
topWin.__eldLsDel=_eldLsDel;
_eldPurgeLsBloat(true);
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
function isOn(){try{return _eldLsGet('eld_sfx_on')!=='0';}catch(e){return true;}}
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
function _eldIsChatVisible(){try{var c=doc.getElementById('chat');if(!c||!c.isConnected)return false;var cs=topWin.getComputedStyle?topWin.getComputedStyle(c):null;if(cs&&(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity||'1')<=0.02))return false;var rc=c.getBoundingClientRect?c.getBoundingClientRect():null;if(rc&&rc.width<=0&&rc.height<=0)return false;return true;}catch(e){return false;}}
function _eldHasCardDom(){try{if(!_eldIsChatVisible())return false;var c=doc.getElementById('chat');if(!c)return false;if(c.querySelector('.eld-sp-card,.custom-eld-sp-card,.eld-craft-mount,.eld-var-seal'))return true;var ms=c.querySelectorAll('.mes');for(var i=Math.max(0,ms.length-5);i<ms.length;i++){var tx=(ms[i].textContent||'');if(tx.indexOf('[StatusPanel]')!==-1||tx.indexOf('[降临铭刻]')!==-1||tx.indexOf('旅 人 登 记')!==-1||tx.indexOf('命途星盘已铭刻')!==-1||tx.indexOf('艾尔德兰')!==-1)return true;}return false;}catch(e){return false;}}
function _eldIsOurCharObj(ch){if(!ch)return false;if(_eldIsOurName(ch.name)||_eldIsOurName(ch.description)||String(ch.first_mes||'').indexOf('[降临铭刻]')!==-1)return true;var ext=ch.data&&ch.data.extensions;if(ext){var wNm=String(ext.world||'');if(_eldIsOurName(wNm)||wNm.indexOf('艾尔德兰')!==-1||wNm.indexOf('艾爾德蘭')!==-1)return true;var th=ext.tavern_helper;if(th&&Array.isArray(th.scripts)&&th.scripts.some(function(sc){return sc&&(sc.id==='eld-core-engine-v47-lite'||sc.id==='eld-core-hot-loader-v670');}))return true;if(Array.isArray(ext.regex_scripts)&&ext.regex_scripts.some(function(rs){return rs&&String(rs.replaceString||'').indexOf('eld-sp-card')!==-1;}))return true;}return false;}
function isCurrentCard(){try{var ctx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(!ctx)return _eldHasCardDom();var cid=ctx.characterId;var hasCid=(cid!==undefined&&cid!==null&&cid!==''&&cid!==-1&&String(cid)!=='-1');var hasGid=!!(ctx.groupId!==undefined&&ctx.groupId!==null&&ctx.groupId!=='');if(hasCid){var ch=ctx.characters?ctx.characters[cid]:null;if(!ch&&Array.isArray(ctx.characters)){for(var ci=0;ci<ctx.characters.length;ci++){var c0=ctx.characters[ci];if(c0&&(String(ci)===String(cid)||c0.avatar===cid||c0.name===cid)){ch=c0;break;}}}if(ch)return _eldIsOurCharObj(ch);if(_eldIsOurName(ctx.name2))return true;return _eldHasCardDom();}if(hasGid){try{var grps=ctx.groups;if(Array.isArray(grps)){var g=grps.find(function(x){return x&&String(x.id)===String(ctx.groupId);});if(g&&Array.isArray(g.members)&&Array.isArray(ctx.characters)){var hitG=g.members.some(function(av){var c1=ctx.characters.find(function(c){return c&&c.avatar===av;});return _eldIsOurCharObj(c1);});return hitG;}}}catch(eg){}return _eldHasCardDom();}if(_eldIsChatVisible()){if(_eldHasCardDom())return true;if(_eldIsOurName(ctx.name2)){var _cChk=doc.getElementById('chat');if(_cChk&&_cChk.querySelector('.mes'))return true;}}return false;}catch(e){return _eldHasCardDom();}}
function isStreaming(){try{var stp=doc.getElementById('mes_stop')||doc.querySelector('.mes_stop');if(stp&&stp.offsetParent!==null&&!stp.classList.contains('displayNone')){var cs=topWin.getComputedStyle?topWin.getComputedStyle(stp):null;if(!cs||(cs.display!=='none'&&cs.visibility!=='hidden'&&parseFloat(cs.opacity||'1')>0.02))return true;}return doc.body.classList.contains('is_generating');}catch(e){return false;}}
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function fillBox(t,send){var ta=doc.getElementById('send_textarea');if(!ta)return false;ta.value=t;ta.dispatchEvent(new Event('input',{bubbles:true}));ta.dispatchEvent(new Event('change',{bubbles:true}));ta.focus();if(send)topWin.setTimeout(function(){var b=doc.getElementById('send_but');if(b)b.click();},120);return true;}
['__eldBattleObserver','__eldWealthObserver','__eldCraftObs','__eldCoreObs','__eldCcHealObs'].forEach(function(k){if(topWin[k]){try{topWin[k].disconnect();}catch(e){}topWin[k]=null;}});
topWin.__eldObservedChat=null;topWin.__eldObservedCcChat=null;
if(topWin.__eldBattleTimer){try{topWin.clearInterval(topWin.__eldBattleTimer);}catch(e){}try{clearInterval(topWin.__eldBattleTimer);}catch(e){}topWin.__eldBattleTimer=null;}
if(topWin.__eldGuardTimer){try{topWin.clearInterval(topWin.__eldGuardTimer);}catch(e){}try{clearInterval(topWin.__eldGuardTimer);}catch(e){}topWin.__eldGuardTimer=null;}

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
function _eldReadMvuStat(mid){
try{
var _wMvu=(typeof window!=='undefined'&&window.Mvu)?window.Mvu:null;
var _tMvu=(topWin&&topWin.Mvu&&topWin.Mvu!==_wMvu)?topWin.Mvu:null;
var _mList=[];if(_wMvu)_mList.push(_wMvu);if(_tMvu)_mList.push(_tMvu);
for(var _mi=0;_mi<_mList.length;_mi++){
  var mvu=_mList[_mi];
  if(!mvu||typeof mvu.getMvuData!=='function')continue;
  try{
    if(mid>=0){var d=mvu.getMvuData({type:'message',message_id:mid});if(d&&d.stat_data&&d.stat_data.等级!==undefined){if(mvu===_wMvu)try{topWin.Mvu=_wMvu;}catch(e){}return Object.assign({},d.stat_data);}}
    var cd=mvu.getMvuData({type:'chat'});if(cd&&cd.stat_data&&cd.stat_data.等级!==undefined){if(mvu===_wMvu)try{topWin.Mvu=_wMvu;}catch(e){}return Object.assign({},cd.stat_data);}
  }catch(_em){}
}
var _wTh=(typeof window!=='undefined'&&window.TavernHelper)?window.TavernHelper:null;
var _tTh=(topWin&&topWin.TavernHelper&&topWin.TavernHelper!==_wTh)?topWin.TavernHelper:null;
var _thList=[];if(_wTh)_thList.push(_wTh);if(_tTh)_thList.push(_tTh);
for(var _ti=0;_ti<_thList.length;_ti++){
  var th=_thList[_ti];
  if(!th||typeof th.getVariables!=='function')continue;
  try{
    if(mid>=0){var v0=th.getVariables({type:'message',message_id:mid});if(v0&&v0.stat_data&&v0.stat_data.等级!==undefined)return Object.assign({},v0.stat_data);}
    var vc=th.getVariables({type:'chat'});if(vc&&vc.stat_data&&vc.stat_data.等级!==undefined)return Object.assign({},vc.stat_data);
  }catch(_et){}
}
}catch(e){}
return null;
}
function getLatestStat(){
var st=null;
try{
var ctx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
var lastId=(ctx&&Array.isArray(ctx.chat))?(ctx.chat.length-1):-1;
st=_eldReadMvuStat(lastId);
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
else if(k==='亲眷'){r.亲眷=(!v||v==='无'||v==='空')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);}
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
/* _ELD_HB_GZ injected by core.js wrapper */
/* _ELD_ST_GZ injected by core.js wrapper */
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
var _bgmAlive = false;
try { _bgmAlive = !!(topWin.__eldBgm && topWin.__eldBgm.ver === 122 && topWin.__eldBgm.ownerWin === window && doc.getElementById('eld-float-bgm') && doc.getElementById('eld-float-bgm-style')); } catch (e) { _bgmAlive = false; }
if (_bgmAlive) {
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
'https://raw.githubusercontent.com/zihanzhang590-create/music-links/c9cddd373940744eb74690450d0744428c80daeb/'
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
'#eld-float-bgm.collapsed .eld-bar{display:none !important;}',
'#eld-float-bgm .eld-orbs{display:none;gap:5px;align-items:center;flex-wrap:wrap;max-width:100%;}',
'#eld-float-bgm.collapsed .eld-orbs{display:flex;}',
'#eld-float-bgm .eld-orb{width:calc(38px * var(--eld-bar-sc,1));height:calc(38px * var(--eld-bar-sc,1));border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(44,35,21,0.96),rgba(14,11,7,0.98));border:1.5px solid #b59245;box-shadow:0 4px 14px rgba(0,0,0,0.78),inset 0 0 0 2px rgba(240,220,160,0.16);color:#f0cf78;font-size:calc(15px * var(--eld-bar-sc,1));display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;backdrop-filter:blur(4px);touch-action:none;transition:border-color .16s,transform .1s;}',
'#eld-float-bgm .eld-orb:hover{border-color:#ffe082;transform:scale(1.04);}',
'#eld-float-bgm.playing .eld-orb.bgm-orb{border-color:#f0c960;animation:eldOrbPulse 2.4s ease-in-out infinite;}',
'#eld-float-bgm.playing .eld-orb.bgm-orb::after{content:"";position:absolute;top:4px;right:4px;width:6px;height:6px;border-radius:50%;background:radial-gradient(circle,#fff4cc,#e6a832);border:1px solid #2b1d08;box-shadow:0 0 6px rgba(245,204,96,.9);}',
'#eld-float-bgm .eld-grip{color:#7d6c49;cursor:grab;padding:2px 3px;font-size:calc(11px * var(--eld-bar-sc,1));line-height:1;flex-shrink:0;touch-action:none;}',
'#eld-float-bgm .eld-btn{cursor:pointer;color:#e3c16f;border:1px solid #665331;background:linear-gradient(180deg,#241c12,#17130b);border-radius:2px;padding:calc(3px * var(--eld-bar-sc,1)) calc(6px * var(--eld-bar-sc,1));white-space:nowrap;line-height:1.3;flex-shrink:0;touch-action:manipulation;font-family:inherit;font-size:inherit;display:inline-flex;align-items:center;justify-content:center;min-height:24px;transition:border-color .14s,color .14s;}',
'#eld-float-bgm .eld-btn:hover{border-color:#d4af37;color:#fff2c2;}',
'#eld-float-bgm #eld-bgm-pb{flex:0 1 auto;min-width:52px;max-width:calc(118px * var(--eld-bar-sc,1));overflow:hidden;text-overflow:ellipsis;display:inline-block;}',
'#eld-float-bgm .eld-btn:active,#eld-float-bgm .eld-min:active{background:#332614;color:#fff;}',
'#eld-float-bgm .eld-min{cursor:pointer;color:#e8d9b0;border:1px solid #665331;background:linear-gradient(180deg,#241c12,#17130b);border-radius:2px;padding:calc(3px * var(--eld-bar-sc,1)) calc(7px * var(--eld-bar-sc,1));font-size:inherit;line-height:1.3;min-width:24px;min-height:24px;text-align:center;flex-shrink:0;touch-action:manipulation;font-family:inherit;display:inline-flex;align-items:center;justify-content:center;gap:2px;}',
'#eld-float-bgm .eld-mlbl{display:none;}',
'@media (max-width:520px){#eld-float-bgm:not(.collapsed) .eld-bar{display:grid !important;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;padding:7px;width:min(332px,calc(100vw - 16px));max-width:calc(100vw - 16px);box-sizing:border-box;border-radius:6px;background:linear-gradient(180deg,rgba(24,19,12,.97),rgba(13,10,7,.98));border:1px solid rgba(212,175,55,.55);box-shadow:0 8px 26px rgba(0,0,0,.72);}#eld-float-bgm .eld-grip{grid-column:1 / 4;grid-row:1;justify-content:flex-start;padding:2px 6px;font-size:10px;color:#c9a24a;opacity:.88;}#eld-float-bgm .eld-grip::after{content:" 艾尔德兰快捷盘";letter-spacing:1px;}#eld-float-bgm .eld-min{grid-column:4 / 5;grid-row:1;justify-content:center;padding:2px 6px;min-height:26px;font-size:11px;border-color:#9e7d42;color:#ffe699;}#eld-float-bgm .eld-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 3px;min-width:0;min-height:40px;font-size:13px;line-height:1.15;text-align:center;}#eld-float-bgm .eld-blbl, #eld-float-bgm .eld-mlbl{display:inline !important;font-size:9px;color:#d6c69c;letter-spacing:.3px;margin-left:0;}#eld-float-bgm #eld-bgm-pb{grid-column:1 / 3;flex-direction:row;max-width:none;min-width:0;font-size:11px;padding:6px 6px;}#eld-float-bgm #eld-bgm-nb{grid-column:3 / 4;}#eld-float-bgm #eld-craft-open{grid-column:4 / 5;}#eld-float-bgm #eld-ptheme-btn{grid-column:1 / 3;flex-direction:row;gap:5px;min-height:34px;}#eld-float-bgm #eld-ui-btn{grid-column:3 / 5;flex-direction:row;gap:5px;min-height:34px;}}',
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
'<span class="eld-btn" id="eld-bgm-nb" title="切换曲目">⏭<span class="eld-mlbl">切歌</span></span>' +
'<span class="eld-btn" id="eld-craft-open" title="交互工艺工坊（锻造/炼金/附魔/技师/裁缝/料理/自创）">⚒️<span class="eld-blbl">工坊</span></span>' +
'<span class="eld-btn" id="eld-hb-open" title="艾尔德兰五层交互舆图与旅者手札（0 Token）">🗺️<span class="eld-blbl">舆图</span></span>' +
'<span class="eld-btn" id="eld-church-open" title="圣殿教务 · CK3奉献等级与三币换汇">⛪<span class="eld-blbl">教务</span></span>' +
'<span class="eld-btn" id="eld-skin-btn" title="切换三套界面皮肤（黑金/霜金/绯月）">⚜️<span class="eld-mlbl">皮肤</span></span>' +
'<span class="eld-btn" id="eld-prose-btn" title="正文阅读美化开关（台词提亮/菱星分割/战利品框）">✨<span class="eld-mlbl">精排</span></span>' +
'<span class="eld-btn" id="eld-ptheme-btn" title="正文美化主题一键循环（📍自动随地点/三红 → ⚜️金 → ✧紫 → ❄️蓝 → 🩸红 → ⚪关框）">📍<span class="eld-mlbl">主题</span></span>' +
'<button type="button" class="eld-btn" id="eld-ui-btn" title="排版与自定义UI缩放设置">📱<span class="eld-mlbl">缩放</span></button>' +
'<button type="button" class="eld-min" id="eld-bgm-min" title="收起为单颗悬浮球">—<span class="eld-mlbl">收起</span></button>' +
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
var churchOpen = box.querySelector('#eld-church-open');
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
function getUiMode(){try{return _eldLsGet('eld_ui_mode')||'auto';}catch(e){return 'auto';}}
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
  if(uiBtn){var nh=(_vwU<=520?(ic+'<span class="eld-mlbl">缩放</span>'):lbl);if(uiBtn.innerHTML!==nh)uiBtn.innerHTML=nh;uiBtn.title='排版与UI缩放（当前：'+lbl+' · 点击打开设置）';}
  if(uiOrb){if(uiOrb.textContent!==ic)uiOrb.textContent=ic;uiOrb.title='排版与UI缩放（当前：'+lbl+'）';}
  syncIframesUi(pc);
  if(force)setTimeout(function(){if(typeof scanIframes==='function')scanIframes();},120);
}
function getUiScale(){
  try{var n=parseFloat(_eldLsGet('eld_ui_scale')||'1');if(isFinite(n)&&n>=0.8&&n<=1.6)return Math.round(n*20)/20;}catch(e){}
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
      '#eld-acq-modal .eld-acq-card{zoom:'+sStr+';max-width:min(94vw,'+hbW+'px) !important;max-height:calc((100dvh - 96px) / '+sStr+') !important;}',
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
try{_eldLsSet('eld_ui_scale',String(v));}catch(e){}
applyUiScale(v,true);
}
function setUiMode(m){
if(m!=='auto'&&m!=='pc'&&m!=='mob')return;
try{_eldLsSet('eld_ui_mode',m);}catch(e){}
applyUiMode(true);
applyUiScale(undefined,true);
var mbs=doc.querySelectorAll('#eld-ui-modal .eld-uim-btn');
for(var i=0;i<mbs.length;i++)mbs[i].classList.toggle('on',mbs[i].getAttribute('data-m')===m);
}
function resetOrbPos(){
try{_eldLsDel('eld_bgm_pos');}catch(e){}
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
function getUiSkin(){try{var s=_eldLsGet('eld_ui_skin')||'gold';return SKIN_META[s]?s:'gold';}catch(e){return 'gold';}}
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
if(skinBtn){skinBtn.innerHTML=meta.ic+'<span class="eld-mlbl">皮肤</span>';skinBtn.title='当前皮肤：'+meta.n+'（点击循环切换：黑金圣殿 ➔ 圣龙霜金 ➔ 绯月暗红）';}
if(skinOrb){skinOrb.textContent=meta.ic;skinOrb.title='皮肤：'+meta.n;}
doc.querySelectorAll('.eld-sp-skin-btn, .custom-eld-sp-skin-btn').forEach(function(b){b.textContent=meta.ic;b.title='切换皮肤：'+meta.n;});
syncIframesSkin(sk);
}
function cycleUiSkin(){
var cur=getUiSkin(),nx=(cur==='gold'?'frost':(cur==='frost'?'crimson':'gold'));
try{_eldLsSet('eld_ui_skin',nx);}catch(e){}
applyUiSkin();
}
var proseBtn = box.querySelector('#eld-prose-btn');
function isProseOn(){try{return _eldLsGet('eld_prose_ui')!=='0';}catch(e){return true;}}
function applyProseMode(skipRefresh){
var on=isProseOn();
doc.body.classList.toggle('eld-prose-on',on);
try{doc.body.classList.toggle('eld-vn-off',_eldLsGet('eld_vn_dlg')==='0');doc.body.classList.toggle('eld-stage-off',_eldLsGet('eld_vn_stage')==='0');}catch(e){}
if(proseBtn){proseBtn.style.opacity=on?'1':'0.48';proseBtn.title='正文美化：'+(on?'已开启（点击关闭）':'已关闭（点击开启）');}
if(!skipRefresh&&topWin.__eldProseTheme&&typeof topWin.__eldProseTheme.refreshAll==='function')topWin.__eldProseTheme.refreshAll();
if(on&&!skipRefresh&&typeof topWin.__eldStatusScan==='function')setTimeout(topWin.__eldStatusScan,40);
}
topWin.__eldSyncProseBtn=applyProseMode;
_eldBindTap(proseBtn,function(){try{_eldLsSet('eld_prose_ui',isProseOn()?'0':'1');}catch(err){}applyProseMode();});
applyProseMode();
var ptBtn = box.querySelector('#eld-ptheme-btn');
function showEldToast(msg){
  try{
    var tt=doc.getElementById('eld-pt-toast');
    if(!tt){tt=doc.createElement('div');tt.id='eld-pt-toast';doc.body.appendChild(tt);}
    tt.textContent=msg;
    tt.classList.add('show');
    clearTimeout(tt._t);
    tt._t=setTimeout(function(){tt.classList.remove('show');},2200);
  }catch(e){}
}
topWin.__eldToast=showEldToast;
var PT_BTN_META={
  auto:{ic:'📍',n:'自动联动（地点/三红）',bd:'rgba(218,176,92,.7)'},
  gold:{ic:'⚜️',n:'圣都鎏金（手动锁定）',bd:'#d4a84c'},
  violet:{ic:'✧',n:'魔境星紫（手动锁定）',bd:'#a86ef2'},
  frost:{ic:'❄️',n:'龙域寒蓝（手动锁定）',bd:'#64b8f0'},
  sanhong:{ic:'🩸',n:'血族/三红绯红（手动锁定）',bd:'#e84a68'},
  off:{ic:'⚪',n:'已关闭正文框',bd:'#666'}
};
function syncPtBtn(){
  if(!ptBtn)return;
  var cur=(topWin.__eldProseTheme&&topWin.__eldProseTheme.get())||'auto';
  var la=(topWin.__eldProseTheme&&topWin.__eldProseTheme.isLocAuto)?topWin.__eldProseTheme.isLocAuto():true;
  var m=PT_BTN_META[cur]||PT_BTN_META.auto;
  ptBtn.innerHTML=((cur==='auto'&&!la)?'🎨':m.ic)+'<span class="eld-mlbl">主题</span>';
  ptBtn.style.borderColor=m.bd;
  ptBtn.style.opacity=(cur==='off')?'0.52':'1';
  ptBtn.title='正文美化主题：'+m.n+(cur==='auto'?(la?'（地点识别:开）':'（地点识别:关）'):'')+' — 点击一键切换';
}
topWin.__eldSyncPtBtn=syncPtBtn;
_eldBindTap(ptBtn,function(){
  if(topWin.__eldProseTheme&&topWin.__eldProseTheme.cycle){
    var next=topWin.__eldProseTheme.cycle();
    syncPtBtn();
    var m=PT_BTN_META[next]||PT_BTN_META.auto;
    var extra='';
    if(next==='auto'&&topWin.__eldProseTheme.getActiveLocLabel)extra='（'+topWin.__eldProseTheme.getActiveLocLabel()+'）';
    showEldToast('🎨 正文美化：'+m.ic+' '+m.n+extra);
  }
});
setTimeout(syncPtBtn,120);
_eldBindTap(churchOpen,function(){if(topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal('church','');});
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
function openHandbook(initTabK, focusNodeId) {
if (topWin.__eldCraft && typeof topWin.__eldCraft.closeModal === 'function') topWin.__eldCraft.closeModal();
if (doc.getElementById('eld-hb-modal')) { closeHandbook(); if (!focusNodeId) return; }
_loadHbMod().then(function(mod){ if (mod && typeof mod.openHandbook === 'function') mod.openHandbook(initTabK, focusNodeId); }).catch(function(e){ alert('手札与舆图加载失败：' + e); });
}
var ti = 0, mi = 0, wantPlay = false, isPlaying = false, loadSeq = 0;
var _hasManualPick = false, _initPicked = false, _manualLockScene = '', _lastSceneKey = '';
var _userPaused = false, _openingLock = false;
var _bgmBlobUrls = {}, _bgmCacheMeta = {}, _bgmLocalDirOk = false, _bgmBootReady = false, _bgmDlAbort = null, _bgmDlBusy = false;
var _BGM_IDB_NAME = 'eldran_bgm_idb_v1', _BGM_IDB_STORE = 'tracks', _BGM_DISMISS_KEY = 'eld_bgm_boot_dismiss', _BGM_OPEN_IDX = 6;
var statusText = '▶ ' + T[0].n;
var listeners = [];
au.volume = 0.65;
function _bgmIdbOpen() {
  return new Promise(function (res) {
    try {
      if (!topWin.indexedDB) return res(null);
      var req = topWin.indexedDB.open(_BGM_IDB_NAME, 1);
      req.onupgradeneeded = function (ev) { try { ev.target.result.createObjectStore(_BGM_IDB_STORE); } catch (e) {} };
      req.onsuccess = function () { res(req.result); };
      req.onerror = function () { res(null); };
    } catch (e) { res(null); }
  });
}
function _bgmIdbGetAll(db) {
  return new Promise(function (res) {
    if (!db) return res([]);
    try {
      var tx = db.transaction(_BGM_IDB_STORE, 'readonly'), st0 = tx.objectStore(_BGM_IDB_STORE), out = [];
      var curReq = st0.openCursor();
      curReq.onsuccess = function (ev) {
        var c = ev.target.result;
        if (c) { out.push({ k: c.key, v: c.value }); c.continue(); }
        else res(out);
      };
      curReq.onerror = function () { res(out); };
    } catch (e) { res([]); }
  });
}
function _bgmIdbPut(db, k, v) {
  return new Promise(function (res) {
    if (!db) return res(false);
    try {
      var tx = db.transaction(_BGM_IDB_STORE, 'readwrite');
      tx.objectStore(_BGM_IDB_STORE).put(v, k);
      tx.oncomplete = function () { res(true); };
      tx.onerror = function () { res(false); };
    } catch (e) { res(false); }
  });
}
function _bgmIdbClear(db) {
  return new Promise(function (res) {
    if (!db) return res(false);
    try {
      var tx = db.transaction(_BGM_IDB_STORE, 'readwrite');
      tx.objectStore(_BGM_IDB_STORE).clear();
      tx.oncomplete = function () { res(true); };
      tx.onerror = function () { res(false); };
    } catch (e) { res(false); }
  });
}
function _bgmMountBlob(fn, blob) {
  if (!fn || !blob || !blob.size) return '';
  try {
    if (_bgmBlobUrls[fn]) { try { (topWin.URL || URL).revokeObjectURL(_bgmBlobUrls[fn]); } catch (e) {} }
    var u = (topWin.URL || URL).createObjectURL(blob);
    _bgmBlobUrls[fn] = u;
    _bgmCacheMeta[fn] = { src: 'idb', size: blob.size };
    return u;
  } catch (e) { return ''; }
}
function _bgmIsReady(idx) {
  var tr = T[idx]; if (!tr) return false;
  return !!(_bgmBlobUrls[tr.f] || (_bgmCacheMeta[tr.f] && _bgmCacheMeta[tr.f].src === 'local'));
}
function _bgmReadyCount() {
  var c = 0; for (var i = 0; i < T.length; i++) if (_bgmIsReady(i)) c++;
  return c;
}
function _bgmIdbCount() {
  var c = 0; for (var i = 0; i < T.length; i++) if (_bgmBlobUrls[T[i].f]) c++;
  return c;
}
function _bgmFmtMb(bytes) {
  if (!bytes || !isFinite(bytes)) return '';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}
function _bgmGetRemoteBases(tr) {
  var bases = (tr && tr.m === 1) ? M7.slice(1) : M.slice(1);
  var pin = (typeof topWin.__eldBestCdnIdx === 'number' && topWin.__eldBestCdnIdx >= 0 && topWin.__eldBestCdnIdx < bases.length) ? topWin.__eldBestCdnIdx : 0;
  if (pin > 0) { var first = bases.splice(pin, 1)[0]; bases.unshift(first); }
  return bases;
}
async function _bgmProbeLocalDir() {
  try {
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var tm = setTimeout(function () { try { if (ctrl) ctrl.abort(); } catch (e) {} }, 1500);
    var r = await fetch('/music/' + T[_BGM_OPEN_IDX].f, { method: 'HEAD', signal: ctrl ? ctrl.signal : undefined });
    clearTimeout(tm);
    if (r && r.ok) {
      var ct = String(r.headers.get('content-type') || '').toLowerCase();
      if (!ct || ct.indexOf('audio') !== -1 || ct.indexOf('octet-stream') !== -1) {
        _bgmLocalDirOk = true;
        for (var i = 0; i < T.length; i++) {
          if (!_bgmCacheMeta[T[i].f]) _bgmCacheMeta[T[i].f] = { src: 'local', size: 0 };
        }
      }
    }
  } catch (e) {}
}
async function _bgmInitCacheAndBoot() {
  try {
    var db = await _bgmIdbOpen();
    if (db) {
      var rows = await _bgmIdbGetAll(db);
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        if (r && r.k && r.v && r.v.blob) _bgmMountBlob(r.k, r.v.blob);
      }
      try { db.close(); } catch (e) {}
    }
  } catch (e) {}
  await _bgmProbeLocalDir();
  _bgmBootReady = true;
  if (isCurrentCard()) _maybeAutoShowBgmBoot();
}
function closeLocalBgmModal() {
  if (_bgmDlAbort) { try { _bgmDlAbort.abort(); } catch (e) {} _bgmDlAbort = null; }
  _bgmDlBusy = false;
  var ns = doc.querySelectorAll('#eld-bgm-boot-modal');
  for (var i = 0; i < ns.length; i++) ns[i].remove();
}
function _maybeAutoShowBgmBoot() {
  if (!_bgmBootReady || !isCurrentCard()) return;
  if (topWin.__eldBgmBootShown) return;
  try { if (_eldLsGet(_BGM_DISMISS_KEY) === '1') return; } catch (e) {}
  if (_bgmReadyCount() >= T.length) { topWin.__eldBgmBootShown = true; return; }
  topWin.__eldBgmBootShown = true;
  openLocalBgmModal(false);
}
function openLocalBgmModal(isManual) {
  closeLocalBgmModal();
  if (!isCurrentCard() && !isManual) return;
  var order = [_BGM_OPEN_IDX, 0, 1, 2, 3, 4, 5];
  var ov = doc.createElement('div');
  ov.id = 'eld-bgm-boot-modal';
  ov.style.cssText = 'position:fixed !important;inset:0 !important;width:100% !important;height:100% !important;height:100dvh !important;margin:0 !important;padding:12px !important;z-index:2147483120 !important;background:radial-gradient(ellipse at 50% 25%,rgba(28,20,12,0.84),rgba(5,4,3,0.92)) !important;backdrop-filter:blur(5px) !important;display:flex !important;align-items:center !important;justify-content:center !important;box-sizing:border-box !important;touch-action:manipulation !important;';
  var trackRowsHtml = order.map(function (idx) {
    var tr = T[idx], isOpen = (idx === _BGM_OPEN_IDX);
    return '<div class="eld-bm-row' + (isOpen ? ' open-tr' : '') + '" data-bm-idx="' + idx + '">'
      + '<div class="eld-bm-nm">' + (isOpen ? '<span class="eld-bm-star">★开局秒播</span>' : '<span class="eld-bm-ic">♪</span>') + '<span>' + esc(tr.n) + '</span></div>'
      + '<div class="eld-bm-st" data-bm-st="' + idx + '"></div>'
      + '</div>';
  }).join('');
  var dismissedNow = false;
  try { dismissedNow = (_eldLsGet(_BGM_DISMISS_KEY) === '1'); } catch (e) {}
  ov.innerHTML =
    '<style>'
    + '#eld-bgm-boot-modal,#eld-bgm-boot-modal *{box-sizing:border-box !important;}'
    + '#eld-bgm-boot-modal .eld-bm-card{width:min(456px,94vw);max-height:88dvh;display:flex;flex-direction:column;background:linear-gradient(180deg,#1c160f 0%,#0f0c08 100%);border:1.5px solid #d4af5e;border-radius:10px;color:#f2e4c4;font:12.5px/1.5 Georgia,"Songti SC",serif;box-shadow:0 18px 50px rgba(0,0,0,.92),inset 0 0 0 1px rgba(242,212,132,.18);overflow:hidden;}'
    + '#eld-bgm-boot-modal .eld-bm-hd{padding:12px 14px 9px;border-bottom:1px solid rgba(212,175,94,.28);background:linear-gradient(180deg,rgba(62,45,18,.42),transparent);display:flex;justify-content:space-between;align-items:flex-start;gap:8px;}'
    + '#eld-bgm-boot-modal .eld-bm-tt{font-size:14.5px;font-weight:bold;color:#ffe69b;letter-spacing:.8px;}'
    + '#eld-bgm-boot-modal .eld-bm-sub{font-size:10.5px;color:#cbb992;margin-top:3px;line-height:1.45;}'
    + '#eld-bgm-boot-modal .eld-bm-x{border:1px solid #6b5836;background:#241c10;color:#f0dfc0;border-radius:4px;padding:3px 9px;font-size:12px;cursor:pointer;flex-shrink:0;}'
    + '#eld-bgm-boot-modal .eld-bm-bd{padding:10px 14px;overflow-y:auto;flex:1 1 auto;}'
    + '#eld-bgm-boot-modal .eld-bm-pbar{height:7px;background:#1a150e;border:1px solid #4a3d24;border-radius:4px;overflow:hidden;margin:6px 0 8px;}'
    + '#eld-bgm-boot-modal .eld-bm-pfill{height:100%;width:0%;background:linear-gradient(90deg,#b88628,#ffe07a);transition:width .18s;}'
    + '#eld-bgm-boot-modal .eld-bm-list{display:flex;flex-direction:column;gap:4px;}'
    + '#eld-bgm-boot-modal .eld-bm-row{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 8px;border-radius:4px;border:1px solid #302617;background:#14100a;font-size:11.5px;}'
    + '#eld-bgm-boot-modal .eld-bm-row.open-tr{border-color:rgba(232,188,82,.65);background:linear-gradient(90deg,rgba(66,46,16,.55),rgba(20,16,10,.95));}'
    + '#eld-bgm-boot-modal .eld-bm-nm{display:flex;align-items:center;gap:5px;min-width:0;color:#f0e2c0;}'
    + '#eld-bgm-boot-modal .eld-bm-star{font-size:9.5px;padding:1px 5px;border-radius:3px;background:#593d0e;border:1px solid #f0c95d;color:#fff0b3;white-space:nowrap;flex-shrink:0;}'
    + '#eld-bgm-boot-modal .eld-bm-ic{color:#c9a24a;font-size:11px;flex-shrink:0;}'
    + '#eld-bgm-boot-modal .eld-bm-st{font-size:10.5px;color:#a89670;white-space:nowrap;flex-shrink:0;}'
    + '#eld-bgm-boot-modal .eld-bm-st.ok{color:#8be9a8;}'
    + '#eld-bgm-boot-modal .eld-bm-st.dl{color:#ffe082;}'
    + '#eld-bgm-boot-modal .eld-bm-st.err{color:#ff9482;}'
    + '#eld-bgm-boot-modal .eld-bm-ft{padding:10px 14px 12px;border-top:1px solid rgba(212,175,94,.24);background:#120e09;display:flex;flex-direction:column;gap:7px;}'
    + '#eld-bgm-boot-modal .eld-bm-btn{width:100%;padding:8px 10px;border-radius:5px;border:1px solid #6b5836;background:#221b11;color:#f0e0ba;font-family:inherit;font-size:12px;cursor:pointer;transition:filter .15s,border-color .15s;touch-action:manipulation;}'
    + '#eld-bgm-boot-modal .eld-bm-btn:hover:not(:disabled){filter:brightness(1.12);border-color:#e6c065;}'
    + '#eld-bgm-boot-modal .eld-bm-btn:disabled{opacity:.55;cursor:wait;}'
    + '#eld-bgm-boot-modal .eld-bm-btn.gold{background:linear-gradient(180deg,#8a6523,#4f3710);border-color:#f0cb68;color:#fff6d6;font-weight:bold;box-shadow:0 3px 14px rgba(218,172,62,.3);}'
    + '#eld-bgm-boot-modal .eld-bm-btn.enter{background:linear-gradient(90deg,#7a4f12,#b88326,#7a4f12);border-color:#ffe38a;color:#fffaf0;font-weight:bold;font-size:13px;letter-spacing:.8px;box-shadow:0 0 18px rgba(242,202,92,.42);}'
    + '#eld-bgm-boot-modal .eld-bm-row2{display:flex;gap:6px;flex-wrap:wrap;}'
    + '#eld-bgm-boot-modal .eld-bm-row2 .eld-bm-btn{flex:1 1 0;min-width:120px;font-size:11px;padding:6px 8px;}'
    + '#eld-bgm-boot-modal .eld-bm-opt{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:10.5px;color:#b2a07a;}'
    + '#eld-bgm-boot-modal .eld-bm-opt label{display:inline-flex;align-items:center;gap:4px;cursor:pointer;}'
    + '#eld-bgm-boot-modal .eld-bm-clr{border:none;background:none;color:#d98a78;font-size:10.5px;cursor:pointer;text-decoration:underline;padding:0;font-family:inherit;}'
    + 'body.eld-skin-frost #eld-bgm-boot-modal .eld-bm-card{background:linear-gradient(180deg,#101d2d,#09121e);border-color:#72a8d6;color:#e3f1fc;}'
    + 'body.eld-skin-frost #eld-bgm-boot-modal .eld-bm-tt{color:#bfe4ff;}'
    + 'body.eld-skin-crimson #eld-bgm-boot-modal .eld-bm-card{background:linear-gradient(180deg,#200b13,#11060a);border-color:#b84a62;color:#f7d7e0;}'
    + 'body.eld-skin-crimson #eld-bgm-boot-modal .eld-bm-tt{color:#ffd0dc;}'
    + '</style>'
    + '<div class="eld-bm-card">'
    + '<div class="eld-bm-hd"><div><div class="eld-bm-tt">🎵 艾尔德兰原声音乐 · 酒馆本地秒播预载</div><div class="eld-bm-sub">选择性一键将 7 首原声缓存至酒馆浏览器本地（IndexedDB 持久化 · 不占 localStorage 配额 · 离线可用）。缓存后点击下方「进入艾尔德兰」瞬间零延迟奏响<b>《Ⅶ·云海乐章》</b>！</div></div><button type="button" class="eld-bm-x" id="eld-bm-x">✕</button></div>'
    + '<div class="eld-bm-bd">'
    + '<div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:#e3cf9d;"><span id="eld-bm-sum">正在检查本地音乐缓存...</span><span id="eld-bm-pct" style="color:#ffe082;font-weight:bold;">0%</span></div>'
    + '<div class="eld-bm-pbar"><div class="eld-bm-pfill" id="eld-bm-pfill"></div></div>'
    + '<div class="eld-bm-list">' + trackRowsHtml + '</div>'
    + '</div>'
    + '<div class="eld-bm-ft">'
    + '<button type="button" class="eld-bm-btn enter" id="eld-bm-enter" style="display:none;">✦ 进入艾尔德兰 · 立即奏响《Ⅶ·云海乐章》</button>'
    + '<button type="button" class="eld-bm-btn gold" id="eld-bm-dl-all">⬇️ 一键下载全部 7 首到酒馆本地（推荐）</button>'
    + '<div class="eld-bm-row2">'
    + '<button type="button" class="eld-bm-btn" id="eld-bm-dl-7">✨ 仅缓存开局曲《Ⅶ·云海乐章》</button>'
    + '<button type="button" class="eld-bm-btn" id="eld-bm-skip">⏭️ 暂不下载，进入捏人</button>'
    + '</div>'
    + '<div class="eld-bm-opt"><label><input type="checkbox" id="eld-bm-dismiss"' + (dismissedNow ? ' checked' : '') + '> 下次进卡不再自动弹出</label><button type="button" class="eld-bm-clr" id="eld-bm-clr" style="display:none;">🗑️ 清空本地缓存</button></div>'
    + '</div></div>';
  doc.body.appendChild(ov);
  var sumEl = ov.querySelector('#eld-bm-sum');
  var pctEl = ov.querySelector('#eld-bm-pct');
  var pfillEl = ov.querySelector('#eld-bm-pfill');
  var enterBtn = ov.querySelector('#eld-bm-enter');
  var dlAllBtn = ov.querySelector('#eld-bm-dl-all');
  var dl7Btn = ov.querySelector('#eld-bm-dl-7');
  var skipBtn = ov.querySelector('#eld-bm-skip');
  var xBtn = ov.querySelector('#eld-bm-x');
  var disChk = ov.querySelector('#eld-bm-dismiss');
  var clrBtn = ov.querySelector('#eld-bm-clr');
  function syncModalUi(customMsg) {
    if (!ov.isConnected) return;
    var readyN = _bgmReadyCount(), idbN = _bgmIdbCount(), openReady = _bgmIsReady(_BGM_OPEN_IDX);
    for (var i = 0; i < T.length; i++) {
      var stEl = ov.querySelector('[data-bm-st="' + i + '"]');
      if (!stEl) continue;
      var tr = T[i], meta = _bgmCacheMeta[tr.f];
      if (_bgmBlobUrls[tr.f]) {
        stEl.className = 'eld-bm-st ok';
        stEl.textContent = '✅ 已缓存本地' + (meta && meta.size ? (' · ' + _bgmFmtMb(meta.size)) : '');
      } else if (meta && meta.src === 'local') {
        stEl.className = 'eld-bm-st ok';
        stEl.textContent = '✅ 酒馆 /music/ 已有';
      } else if (stEl.getAttribute('data-busy') !== '1') {
        stEl.className = 'eld-bm-st';
        stEl.textContent = '○ 未缓存（在线流式）';
      }
    }
    var pct = Math.round((readyN / T.length) * 100);
    if (pctEl && !_bgmDlBusy) pctEl.textContent = pct + '%';
    if (pfillEl && !_bgmDlBusy) pfillEl.style.width = pct + '%';
    if (sumEl) {
      sumEl.textContent = customMsg || (readyN >= T.length
        ? '✅ 全部 7 首原声已就绪！点击下方即刻秒播《Ⅶ·云海乐章》'
        : ('本地已就绪 ' + readyN + ' / ' + T.length + ' 首' + (openReady ? '（《Ⅶ·云海乐章》已可秒播）' : '（优先缓存《Ⅶ·云海乐章》）')));
    }
    if (enterBtn) {
      enterBtn.style.display = (openReady || readyN > 0) ? 'block' : 'none';
      enterBtn.textContent = openReady
        ? '✦ 进入艾尔德兰 · 立即奏响《Ⅶ·云海乐章》'
        : '✦ 进入艾尔德兰 · 奏响《Ⅶ·云海乐章》';
    }
    if (dlAllBtn) {
      dlAllBtn.style.display = (readyN >= T.length) ? 'none' : 'block';
      dlAllBtn.disabled = _bgmDlBusy;
      dlAllBtn.textContent = _bgmDlBusy ? '⏳ 正在极速下载到酒馆本地...' : ('⬇️ 一键下载剩余 ' + (T.length - readyN) + ' 首到酒馆本地（推荐）');
    }
    if (dl7Btn) {
      dl7Btn.style.display = openReady ? 'none' : 'block';
      dl7Btn.disabled = _bgmDlBusy;
    }
    if (clrBtn) clrBtn.style.display = (idbN > 0 && !_bgmDlBusy) ? 'inline-block' : 'none';
  }
  async function fetchTrackBlob(tr, onProg, signal) {
    var bases = _bgmGetRemoteBases(tr);
    var lastErr = null;
    for (var bi = 0; bi < bases.length; bi++) {
      var url = bases[bi] + tr.f;
      try {
        var r = await fetch(url, { signal: signal, mode: 'cors' });
        if (!r || !r.ok) throw new Error('HTTP ' + (r && r.status));
        var total = parseInt(r.headers.get('content-length') || '0', 10) || 0;
        if (r.body && typeof r.body.getReader === 'function') {
          var reader = r.body.getReader(), chunks = [], got = 0;
          while (true) {
            var step = await reader.read();
            if (step.done) break;
            if (step.value) {
              chunks.push(step.value);
              got += step.value.byteLength;
              if (onProg) onProg(got, total);
            }
          }
          var blob = new Blob(chunks, { type: 'audio/mpeg' });
          if (blob.size < 1024) throw new Error('音频数据过小');
          return blob;
        }
        var b2 = await r.blob();
        if (!b2 || b2.size < 1024) throw new Error('音频数据过小');
        if (onProg) onProg(b2.size, b2.size);
        return b2;
      } catch (e) {
        if (signal && signal.aborted) throw e;
        lastErr = e;
      }
    }
    throw lastErr || new Error('全部 CDN 线路下载失败');
  }
  async function runDownload(indices) {
    if (_bgmDlBusy) return;
    var todo = indices.filter(function (i) { return !_bgmIsReady(i); });
    if (!todo.length) { syncModalUi('✅ 所需曲目已在本地就绪！'); return; }
    _bgmDlBusy = true;
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    _bgmDlAbort = ctrl;
    syncModalUi('⏳ 正在连接高速节点缓存原声...');
    var db = await _bgmIdbOpen();
    var okCnt = 0, failCnt = 0;
    for (var k = 0; k < todo.length; k++) {
      if (ctrl && ctrl.signal.aborted) break;
      var idx = todo[k], tr = T[idx];
      var stEl = ov.querySelector('[data-bm-st="' + idx + '"]');
      if (stEl) { stEl.setAttribute('data-busy', '1'); stEl.className = 'eld-bm-st dl'; stEl.textContent = '⏳ 下载中...'; }
      if (sumEl) sumEl.textContent = '⏳ 正在下载 (' + (k + 1) + '/' + todo.length + ')：' + tr.n;
      try {
        var blob = await fetchTrackBlob(tr, function (got, tot) {
          var subP = tot > 0 ? Math.min(99, Math.round((got / tot) * 100)) : 50;
          if (stEl) stEl.textContent = '⏳ ' + (tot > 0 ? (subP + '%') : _bgmFmtMb(got));
          var ovPct = Math.round(((k + subP / 100) / todo.length) * 100);
          if (pctEl) pctEl.textContent = ovPct + '%';
          if (pfillEl) pfillEl.style.width = ovPct + '%';
        }, ctrl ? ctrl.signal : undefined);
        if (db) await _bgmIdbPut(db, tr.f, { f: tr.f, n: tr.n, blob: blob, size: blob.size, ts: Date.now() });
        _bgmMountBlob(tr.f, blob);
        okCnt++;
        if (stEl) { stEl.removeAttribute('data-busy'); stEl.className = 'eld-bm-st ok'; stEl.textContent = '✅ 已缓存本地 · ' + _bgmFmtMb(blob.size); }
        if (idx === _BGM_OPEN_IDX && enterBtn) {
          enterBtn.style.display = 'block';
          enterBtn.textContent = '✦ 进入艾尔德兰 · 立即奏响《Ⅶ·云海乐章》';
        }
      } catch (err) {
        if (stEl) stEl.removeAttribute('data-busy');
        if (ctrl && ctrl.signal.aborted) break;
        failCnt++;
        if (stEl) { stEl.className = 'eld-bm-st err'; stEl.textContent = '⚠️ 失败（可重试）'; }
      }
    }
    if (db) { try { db.close(); } catch (e) {} }
    _bgmDlBusy = false;
    _bgmDlAbort = null;
    if (ov.isConnected) {
      var finMsg = failCnt === 0
        ? ('✅ 本地缓存完成（本次写入 ' + okCnt + ' 首）！点击上方「进入艾尔德兰」瞬间奏响《Ⅶ·云海乐章》')
        : ('⚠️ 已缓存 ' + okCnt + ' 首，' + failCnt + ' 首网络波动失败，可点击重试或直接进入');
      syncModalUi(finMsg);
    }
  }
  function saveDismissPref() {
    try { if (disChk) _eldLsSet(_BGM_DISMISS_KEY, disChk.checked ? '1' : '0'); } catch (e) {}
  }
  if (disChk) disChk.onchange = saveDismissPref;
  if (dlAllBtn) dlAllBtn.onclick = function () { runDownload(order); };
  if (dl7Btn) dl7Btn.onclick = function () { runDownload([_BGM_OPEN_IDX]); };
  if (enterBtn) enterBtn.onclick = function () {
    saveDismissPref();
    playOpeningTrack(true);
    closeLocalBgmModal();
  };
  if (skipBtn) skipBtn.onclick = function () { saveDismissPref(); closeLocalBgmModal(); };
  if (xBtn) xBtn.onclick = function () { saveDismissPref(); closeLocalBgmModal(); };
  if (clrBtn) clrBtn.onclick = async function () {
    if (_bgmDlBusy) return;
    var db = await _bgmIdbOpen();
    if (db) { await _bgmIdbClear(db); try { db.close(); } catch (e) {} }
    Object.keys(_bgmBlobUrls).forEach(function (k) {
      try { (topWin.URL || URL).revokeObjectURL(_bgmBlobUrls[k]); } catch (e) {}
      delete _bgmBlobUrls[k];
      if (_bgmCacheMeta[k] && _bgmCacheMeta[k].src === 'idb') delete _bgmCacheMeta[k];
    });
    syncModalUi('🧹 已清空全部本地 IndexedDB 音乐缓存');
  };
  syncModalUi();
}
function isAutoBgmOn() {
try { return _eldLsGet('eld_auto_bgm') !== '0'; } catch (e) { return true; }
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
function hideAllEldOverlays() {
closeHandbook();
closeUiPop();
closeLocalBgmModal();
try { if (topWin.__eldCraft && typeof topWin.__eldCraft.closeModal === 'function') topWin.__eldCraft.closeModal(); } catch (e) {}
try { if (topWin.__eldAcq && typeof topWin.__eldAcq.closeModal === 'function') topWin.__eldAcq.closeModal(); } catch (e) {}
['eld-acq-modal','eld-det-modal','eld-fv-ov','eld-bld-gal-ov','eld-fest-gal-ov','eld-vn-lightbox','eld-sp-portrait-pop','eld-gal-cmp-ov','eld-pt-toast','eld-bgm-boot-modal'].forEach(function (id) {
  try { var ns = doc.querySelectorAll('#' + id); for (var i = 0; i < ns.length; i++) ns[i].remove(); } catch (e) {}
});
}
function updateVisibility() {
if (!isCurrentCard()) {
if (isPlaying || wantPlay) {
wantPlay = false; isPlaying = false;
try { au.pause(); } catch (e) {}
setStatus('▶ ' + T[ti].n);
}
box.style.setProperty('display', 'none', 'important');
hideAllEldOverlays();
} else {
box.style.removeProperty('display');
notify();
if (_bgmBootReady) _maybeAutoShowBgmBoot();
}
}
function tryNode(idxM) {
isPlaying = false;
if (!wantPlay) return;
var tr = T[ti];
if (idxM < 0) {
  var bUrl = tr && _bgmBlobUrls[tr.f];
  if (bUrl) {
    mi = -1;
    var seqB = ++loadSeq;
    syncLoopMode();
    setStatus('⏳ 本地秒播...');
    au.src = bUrl;
    au.load();
    var pB = au.play();
    if (pB && typeof pB.catch === 'function') {
      pB.catch(function (e) {
        if (seqB !== loadSeq) return;
        if (e && e.name === 'NotAllowedError') { wantPlay = false; setStatus('▶ 点此出声'); }
        else if (wantPlay) tryNode(0);
      });
    }
    return;
  }
  idxM = 0;
}
var bases = (tr && tr.m === 1) ? M7 : M;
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
au.src = bases[mi] + tr.f;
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
_openingLock = false;
_manualLockScene = '';
var spE = getSceneSpec(_eldBtBgmActive);
_lastSceneKey = spE.key;
ti = pickWeightedTrack(spE.ext, ti, spE.pool);
isPlaying = false; au.pause(); au.removeAttribute('src');
wantPlay = true; tryNode(-1);
};
function playTrack(idx, opts) {
var o = opts || {};
if (typeof idx !== 'number' || idx < 0 || idx >= T.length) idx = _BGM_OPEN_IDX;
if (!o.force && (isPlaying || wantPlay)) {
  if (ti === idx) return true;
  if (o.skipIfPlaying) return false;
}
if (_eldFadeTm) { clearInterval(_eldFadeTm); _eldFadeTm = null; }
ti = idx;
_userPaused = false;
_initPicked = true;
if (o.openingLock) {
  _openingLock = true;
  _hasManualPick = false;
} else if (o.manual) {
  _openingLock = false;
  _hasManualPick = true;
}
var spP = getSceneSpec(_eldBtBgmActive);
_lastSceneKey = spP.key;
if (o.manual) _manualLockScene = spP.key;
isPlaying = false;
try { au.pause(); } catch (e) {}
wantPlay = true;
tryNode(-1);
return true;
}
function playOpeningTrack(force) {
if (!force && (isPlaying || wantPlay || _userPaused)) return false;
return playTrack(_BGM_OPEN_IDX, { force: !!force, openingLock: true, skipIfPlaying: !force });
}
function togglePlay() {
syncLoopMode();
if (isPlaying) {
_userPaused = true;
wantPlay = false; isPlaying = false; au.pause(); setStatus('▶ ' + T[ti].n);
} else {
_userPaused = false;
wantPlay = true;
if (!au.src && !_hasManualPick && !_initPicked && isAutoBgmOn()) {
  _initPicked = true;
  var sp0 = getSceneSpec(_eldBtBgmActive);
  _lastSceneKey = sp0.key;
  ti = pickWeightedTrack(sp0.pool, -1);
}
if (au.src && au.readyState >= 2) au.play().catch(function () { tryNode(-1); });
else tryNode(-1);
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
    wantPlay = true; tryNode(-1);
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
if (_openingLock && !_eldBtBgmActive) return;
if (_eldBtBgmActive) _openingLock = false;
var sp = getSceneSpec(_eldBtBgmActive);
if (sp.key !== _lastSceneKey) { _manualLockScene = ''; _lastSceneKey = sp.key; }
else if (sp.key === _manualLockScene) return;
if (sp.pool.indexOf(ti) === -1) switchTrackSmooth(pickWeightedTrack(sp.pool, ti));
}
function nextTrack() {
_openingLock = false;
_hasManualPick = true;
_userPaused = false;
var spN = getSceneSpec(_eldBtBgmActive);
_manualLockScene = spN.key; _lastSceneKey = spN.key;
ti = (ti + 1) % T.length;
var was = isPlaying || wantPlay;
isPlaying = false; au.pause(); au.removeAttribute('src');
if (was) { wantPlay = true; tryNode(-1); }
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
    try { _eldLsDel('eld_bgm_pos'); } catch (e) {}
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
      try { _eldLsSet('eld_bgm_pos', JSON.stringify(fixed)); } catch (e) {}
    }
  }
}
try {
  var _bgmMinS = _eldLsGet('eld_bgm_min'); if (_bgmMinS === null || _bgmMinS === '1') box.classList.add('collapsed');
  var savedPos = JSON.parse(_eldLsGet('eld_bgm_pos') || 'null');
  if (savedPos && typeof savedPos.left === 'number' && typeof savedPos.top === 'number' && isFinite(savedPos.left) && isFinite(savedPos.top)) {
    var healed = clampPos(savedPos.left, savedPos.top);
    if (healed && (Math.abs(healed.left - savedPos.left) > 2 || Math.abs(healed.top - savedPos.top) > 2)) {
      _eldLsSet('eld_bgm_pos', JSON.stringify(healed));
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
    if (cl) { try { _eldLsSet('eld_bgm_pos', JSON.stringify(cl)); } catch (e) {} }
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
try { _eldLsSet('eld_bgm_min', '1'); } catch (err) {}
});
_eldBindTap(orb, function () {
box.classList.remove('collapsed');
ensureInView();
if (typeof topWin.requestAnimationFrame === 'function') topWin.requestAnimationFrame(ensureInView);
try { _eldLsSet('eld_bgm_min', '0'); } catch (err) {}
});
function destroy() {
try { wantPlay = false; isPlaying = false; au.pause(); au.removeAttribute('src'); } catch (e) {}
if (typeof topWin.__eldBgmOff === 'function') { try { topWin.__eldBgmOff(); } catch (e) {} }
closeHandbook();
closeUiPop();
closeLocalBgmModal();
Object.keys(_bgmBlobUrls).forEach(function (k) { try { (topWin.URL || URL).revokeObjectURL(_bgmBlobUrls[k]); } catch (e) {} delete _bgmBlobUrls[k]; });
['eld-float-bgm', 'eld-float-bgm-style', 'eld-hb-modal', 'eld-ui-pop', 'eld-ui-modal', 'eld-acq-modal', 'eld-bgm-boot-modal'].forEach(function (id) {
var nodes = doc.querySelectorAll('#' + id);
for (var i = 0; i < nodes.length; i++) nodes[i].remove();
});
try { if (topWin.__eldAcq && typeof topWin.__eldAcq.clearPrompt === 'function') topWin.__eldAcq.clearPrompt(); } catch (e) {}
try { delete topWin.__eldBgm; } catch (e) { topWin.__eldBgm = null; }
}
topWin.__eldBgm = {
ver: 122, ownerWin: window, toggle: togglePlay, next: nextTrack, playTrack: playTrack, playOpeningTrack: playOpeningTrack,
openLocalModal: openLocalBgmModal, closeLocalModal: closeLocalBgmModal,
getLocalCacheStats: function () { return { ready: _bgmReadyCount(), idb: _bgmIdbCount(), localDir: _bgmLocalDirOk, total: T.length, openReady: _bgmIsReady(_BGM_OPEN_IDX) }; },
openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
getState: function () { return { text: statusText, isPlaying: isPlaying, ti: ti, auto: isAutoBgmOn(), loop: !!au.loop, trackCount: T.length, openTrackIdx: _BGM_OPEN_IDX, openingLock: _openingLock }; },
getTracks: function () { return T.slice(); },
isAuto: isAutoBgmOn,
pickWeighted: pickWeightedTrack,
getSceneSpec: getSceneSpec,
subscribe: function (fn) { if (typeof fn === 'function') { listeners.push(fn); fn({ text: statusText, isPlaying: isPlaying, ti: ti }); } },
sync: updateVisibility, syncScene: syncSceneBgm
};
updateVisibility();
_bgmInitCacheAndBoot();
}
var scanStatus = (function(){
function ensureStatusCss() {
var SID = 'eld-sp-global-style';
var old = doc.getElementById(SID);
if (old && old.getAttribute('data-v') === '8620') return;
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

['body #chat .mes .mes_block .mes_text[data-eld-ptheme], #chat .mes_text[data-eld-ptheme]', 'position:relative !important;display:block !important;padding:11px 11px 12px !important;margin:4px 0 !important;border-radius:4px !important;font-size:var(--eld-prose-fs,inherit);line-height:var(--eld-prose-lh,1.82);letter-spacing:.02em;box-sizing:border-box !important;transition:border-color .2s,background .2s;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme] .eld-sp-card, body #chat .mes .mes_block .mes_text[data-eld-ptheme] .custom-eld-sp-card, #chat .mes_text[data-eld-ptheme] .eld-sp-card, #chat .mes_text[data-eld-ptheme] .custom-eld-sp-card', 'max-width:100% !important;width:100% !important;margin-left:0 !important;margin-right:0 !important;box-sizing:border-box !important;'],
['.eld-multi-coin', 'display:flex;flex-wrap:wrap;gap:4px;width:100%;margin-top:4px;'],
['.eld-mc-pill', 'display:inline-flex;align-items:center;gap:3px;font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;line-height:1.45;white-space:nowrap;transition:filter .15s,transform .1s;user-select:none;'],
['.eld-mc-pill:hover', 'filter:brightness(1.18);'],
['.eld-mc-faith', 'background:linear-gradient(90deg,rgba(48,40,20,.9),rgba(32,27,15,.92));border:1px solid rgba(232,202,118,.52);color:#fff2cc;'],
['.eld-mc-red', 'background:linear-gradient(90deg,rgba(56,14,20,.9),rgba(34,10,14,.92));border:1px solid rgba(232,72,88,.55);color:#ffc4cc;'],
['.eld-mc-zero', 'opacity:.62;'],
['.eld-npc-wrow', 'display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:3px;'],
['.eld-npc-wpill', 'display:inline-flex;align-items:center;gap:2px;font-size:9px;padding:0.5px 5px;border-radius:2px;line-height:1.45;white-space:nowrap;border:1px solid rgba(212,175,55,.42);background:rgba(38,30,14,.88);color:#ffe8a3;'],
['.eld-npc-wpill.is-holy', 'border-color:rgba(232,202,118,.58);background:linear-gradient(90deg,rgba(48,40,20,.92),rgba(32,27,15,.94));color:#fff2cc;'],
['.eld-npc-wpill.is-red', 'border-color:rgba(232,72,88,.58);background:linear-gradient(90deg,rgba(56,14,20,.92),rgba(34,10,14,.94));color:#ffc4cc;'],
['.eld-npc-wpill.is-empty', 'border-color:rgba(120,108,86,.38);background:rgba(24,20,15,.75);color:#998d75;'],
['.eld-npc-wbtn', 'display:inline-flex;align-items:center;gap:2px;font-size:9px;padding:0.5px 6px;border-radius:2px;cursor:pointer;line-height:1.45;white-space:nowrap;border:1px solid rgba(123,224,148,.52);background:rgba(18,46,28,.9);color:#c8ffe0;transition:filter .15s;'],
['.eld-npc-wbtn:hover', 'filter:brightness(1.2);'],
['.eld-nc-wbox', 'margin-top:8px;padding:6px 8px;border-radius:5px;border:1px solid rgba(212,175,55,.35);background:rgba(26,20,11,.88);display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:10.5px;'],
['.eld-faith-pill', 'display:inline-flex;align-items:center;gap:3px;font-size:9.5px;padding:1px 6px;margin-left:4px;border-radius:2px;cursor:pointer;vertical-align:middle;line-height:1.45;white-space:nowrap;user-select:none;transition:filter .15s;'],
['.eld-faith-pill:hover', 'filter:brightness(1.2);'],
['#eld-pt-toast', 'position:fixed;bottom:58px;right:14px;z-index:2147483002;padding:6px 12px;border-radius:3px;background:rgba(16,13,10,.95);border:1px solid rgba(218,176,92,.65);color:#f7e8c0;font-size:11.5px;letter-spacing:.3px;box-shadow:0 4px 18px rgba(0,0,0,.6);pointer-events:none;opacity:0;transform:translateY(6px);transition:opacity .18s,transform .18s;'],
['#eld-pt-toast.show', 'opacity:1;transform:translateY(0);'],
['.eld-sp-cmp-btn', 'order:2;margin-left:auto;margin-right:4px;font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;border:1px solid rgba(212,175,55,.45);background:rgba(30,24,14,.85);color:#f0dfae;user-select:none;transition:filter .15s;'],
['.eld-sp-cmp-btn:hover', 'filter:brightness(1.18);'],
['.eld-sp-cmp-btn.is-cmp', 'border-color:#68d391;background:rgba(16,40,26,.9);color:#c8ffe0;'],
['body.eld-sp-compact .eld-sp-card .eld-sp-cal, body.eld-sp-compact .eld-sp-card .eld-sp-title-row, body.eld-sp-compact .eld-sp-card .eld-sp-wcell, body.eld-sp-compact .eld-sp-card .eld-sp-acell, body.eld-sp-compact .eld-sp-card .eld-sp-ocell, body.eld-sp-compact .eld-sp-card .eld-sp-bcell, body.eld-sp-compact .eld-sp-card .eld-sp-jcell, body.eld-sp-compact .eld-sp-card .eld-sp-info, body.eld-sp-compact .eld-sp-card .eld-sp-skrow, body.eld-sp-compact .eld-sp-card .eld-sp-bagrow, body.eld-sp-compact .eld-sp-card .eld-sp-row-asset, body.eld-sp-compact .eld-sp-card .eld-sp-row-nbr, body.eld-sp-compact .eld-sp-card .eld-sp-row-ally, body.eld-sp-compact .eld-sp-card .eld-sp-row-serv, body.eld-sp-compact .eld-sp-card .eld-sp-row-slave, body.eld-sp-compact .eld-sp-card .eld-sp-row-mount, body.eld-sp-compact .eld-sp-card .eld-sp-row-spirit, body.eld-sp-compact .eld-sp-card .eld-sp-row-kin, body.eld-sp-compact .eld-sp-card .eld-sp-row-quest', 'display:none !important;'],
['.eld-nbr-trow', 'display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:5px;padding-top:4px;border-top:1px dashed rgba(212,175,55,.28);font-size:9.5px;'],
['.eld-rep-pills', 'display:inline-flex;flex-wrap:wrap;gap:3px;vertical-align:middle;'],
['.eld-rep-p', 'display:inline-flex;align-items:center;gap:2px;font-size:9px;padding:0 5px;border-radius:2px;line-height:1.45;border:1px solid #4a3d26;background:rgba(22,18,12,.88);color:#d6c69c;white-space:nowrap;'],
['.eld-rep-p.r-hi', 'border-color:#e6c065;background:rgba(46,35,14,.92);color:#fff2bd;'],
['.eld-rep-p.r-ok', 'border-color:#4b9e72;background:rgba(16,38,26,.9);color:#b8ffd8;'],
['.eld-rep-p.r-cool', 'border-color:#b88038;background:rgba(44,28,12,.9);color:#ffe0b2;'],
['.eld-rep-p.r-bad', 'border-color:#c94252;background:rgba(52,14,18,.92);color:#ffc4cc;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-ava img', 'object-fit:cover !important;object-position:center 15% !important;'],
['.eld-vn-fav', 'display:inline-flex;align-items:center;gap:2px;font-size:8.5px;padding:0 5px;border-radius:2px;font-weight:bold;line-height:1.4;border:1px solid rgba(255,140,170,.45);background:rgba(48,14,26,.86);color:#ffc8dc;'],
['.eld-vn-fav.fv-mate', 'border-color:#ff7597;background:linear-gradient(90deg,rgba(72,16,34,.94),rgba(52,20,16,.94));color:#ffe0ea;'],
['.eld-vn-fav.fv-ally', 'border-color:#5ec4d4;background:rgba(14,38,44,.9);color:#c8f4ff;'],
['.eld-arr-body', 'position:relative;overflow:hidden;'],
['.eld-arr-wx', 'position:absolute;inset:0;pointer-events:none;z-index:2;opacity:.72;'],
['body.eld-wx-off .eld-arr-wx', 'display:none !important;'],
['.eld-arr-wx.wx-snow', 'background-image:radial-gradient(2px 2px at 18% 22%,rgba(255,255,255,.92) 50%,transparent 100%),radial-gradient(1.5px 1.5px at 72% 64%,rgba(215,238,255,.85) 50%,transparent 100%),radial-gradient(2.5px 2.5px at 45% 82%,rgba(255,255,255,.78) 50%,transparent 100%);background-size:140px 140px,190px 190px,220px 220px;animation:eldWxFall 9s linear infinite;'],
['.eld-arr-wx.wx-rain', 'background-image:repeating-linear-gradient(108deg,transparent 0,transparent 14px,rgba(185,220,255,.26) 14px,rgba(185,220,255,.26) 15.5px);background-size:200px 200px;animation:eldWxRain 1.15s linear infinite;opacity:.52;'],
['.eld-arr-wx.wx-ember', 'background-image:radial-gradient(2px 2px at 22% 76%,rgba(255,148,58,.95) 50%,transparent 100%),radial-gradient(1.8px 1.8px at 68% 42%,rgba(255,212,102,.88) 50%,transparent 100%),radial-gradient(2.2px 2.2px at 84% 88%,rgba(255,88,68,.85) 50%,transparent 100%);background-size:150px 180px,210px 220px,180px 190px;animation:eldWxRise 6.5s linear infinite;'],
['.eld-arr-wx.wx-star', 'background-image:radial-gradient(1.6px 1.6px at 25% 30%,rgba(255,236,168,.88) 50%,transparent 100%),radial-gradient(1.4px 1.4px at 78% 58%,rgba(218,236,255,.8) 50%,transparent 100%);background-size:170px 170px,230px 210px;animation:eldWxRise 13s linear infinite;opacity:.55;'],
['body.eld-prose-dropcap #chat .mes .mes_block .mes_text[data-eld-ptheme] > p:not([data-eld-bbs]):first-of-type::first-letter, body.eld-prose-dropcap #chat .mes_text[data-eld-ptheme] > p:not([data-eld-bbs]):first-of-type::first-letter', 'float:left;font-size:2.35em;line-height:.92;padding:2px 7px 0 0;font-weight:bold;color:#f4d378;text-shadow:0 0 10px rgba(232,188,82,.55);font-family:Georgia,"Songti SC",serif;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme]::before, #chat .mes_text[data-eld-ptheme]::before', 'content:"";position:absolute;top:0;left:0;right:0;height:2px;pointer-events:none;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme]::after, #chat .mes_text[data-eld-ptheme]::after', 'content:"";position:absolute;bottom:0;left:12%;right:12%;height:1px;pointer-events:none;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme] .eld-pt-head, #chat .mes_text[data-eld-ptheme] .eld-pt-head', 'display:flex !important;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:10px;letter-spacing:1.4px;font-weight:bold;padding:0 0 7px;margin:0 0 9px;border-bottom:1px solid rgba(255,255,255,.1);user-select:none;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme] .eld-pt-btag, #chat .mes_text[data-eld-ptheme] .eld-pt-btag', 'font-size:9px;letter-spacing:.4px;padding:1px 6px;border-radius:2px;font-weight:normal;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme] .eld-bbs-pill, #chat .mes_text[data-eld-ptheme] .eld-bbs-pill', 'display:inline-flex;align-items:center;gap:4px;font-size:10px;padding:2px 8px;margin:2px 0 6px;border-radius:2px;font-weight:bold;letter-spacing:.3px;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme] p, #chat .mes_text[data-eld-ptheme] p', 'margin:0 0 0.78em;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme] em, body #chat .mes .mes_block .mes_text[data-eld-ptheme] i, #chat .mes_text[data-eld-ptheme] em, #chat .mes_text[data-eld-ptheme] i', 'font-style:italic;opacity:.92;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme] ta_zh, #chat .mes_text[data-eld-ptheme] ta_zh', 'display:inline;border:none !important;background:none !important;padding:0 !important;margin:0 !important;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme] ta_en, body #chat .mes .mes_block .mes_text[data-eld-ptheme] ta_ja, body #chat .mes .mes_block .mes_text[data-eld-ptheme] ta_ko, body #chat .mes .mes_block .mes_text[data-eld-ptheme] ta_fr, body #chat .mes .mes_block .mes_text[data-eld-ptheme] ta_de, #chat .mes_text[data-eld-ptheme] ta_en, #chat .mes_text[data-eld-ptheme] ta_ja, #chat .mes_text[data-eld-ptheme] ta_ko, #chat .mes_text[data-eld-ptheme] ta_fr, #chat .mes_text[data-eld-ptheme] ta_de', 'display:block;font-size:0.86em;line-height:1.55;font-style:italic;margin:3px 0 9px;padding:2px 0 2px 9px;border-left:2px solid rgba(214,72,98,.45);color:rgba(240,206,214,.78);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme] bbs_start, body #chat .mes .mes_block .mes_text[data-eld-ptheme] bbs_end, #chat .mes_text[data-eld-ptheme] bbs_start, #chat .mes_text[data-eld-ptheme] bbs_end', 'display:inline-block;font-size:10px;padding:2px 8px;margin:2px 0 6px;border-radius:2px;font-weight:bold;letter-spacing:.3px;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="sanhong"], #chat .mes_text[data-eld-ptheme="sanhong"]', 'background:radial-gradient(120% 45% at 50% 0%,rgba(198,28,58,.20) 0%,transparent 60%),linear-gradient(180deg,rgba(24,8,12,.92) 0%,rgba(12,5,7,.96) 100%) !important;border:1px solid rgba(218,52,82,.58) !important;box-shadow:0 6px 22px rgba(0,0,0,.55),inset 0 0 18px rgba(190,26,56,.12) !important;color:#f7e9ec !important;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="sanhong"]::before, #chat .mes_text[data-eld-ptheme="sanhong"]::before', 'background:linear-gradient(90deg,transparent,#d92b4b 20%,#ff758f 50%,#d92b4b 80%,transparent);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="sanhong"]::after, #chat .mes_text[data-eld-ptheme="sanhong"]::after', 'background:linear-gradient(90deg,transparent,rgba(232,68,98,.55),transparent);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="sanhong"] .eld-pt-head, #chat .mes_text[data-eld-ptheme="sanhong"] .eld-pt-head', 'color:#ff7b96 !important;border-bottom-color:rgba(220,56,86,.32);text-shadow:0 0 8px rgba(220,38,72,.45);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="sanhong"] .eld-pt-btag, #chat .mes_text[data-eld-ptheme="sanhong"] .eld-pt-btag', 'background:rgba(198,28,58,.24);border:1px solid rgba(255,112,140,.45);color:#ffd2dc;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="sanhong"] .eld-bbs-pill, body #chat .mes .mes_block .mes_text[data-eld-ptheme="sanhong"] bbs_start, body #chat .mes .mes_block .mes_text[data-eld-ptheme="sanhong"] bbs_end, #chat .mes_text[data-eld-ptheme="sanhong"] .eld-bbs-pill, #chat .mes_text[data-eld-ptheme="sanhong"] bbs_start, #chat .mes_text[data-eld-ptheme="sanhong"] bbs_end', 'background:linear-gradient(90deg,rgba(165,20,46,.32),rgba(46,12,20,.65));border:1px solid rgba(232,74,102,.55);border-left:3px solid #ff4d6d;color:#ffd0da;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="sanhong"] .eld-dlg, #chat .mes_text[data-eld-ptheme="sanhong"] .eld-dlg', 'color:#ffccd8 !important;text-shadow:0 0 6px rgba(224,52,86,.28);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="sanhong"] em, body #chat .mes .mes_block .mes_text[data-eld-ptheme="sanhong"] i, #chat .mes_text[data-eld-ptheme="sanhong"] em, #chat .mes_text[data-eld-ptheme="sanhong"] i', 'color:#e6b8c4;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="sanhong"] blockquote, #chat .mes_text[data-eld-ptheme="sanhong"] blockquote', 'border-left:3px solid #e03c5c;background:rgba(180,24,52,.14);padding:6px 10px;margin:6px 0;color:#f5d5dc;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="gold"], #chat .mes_text[data-eld-ptheme="gold"]', 'background:radial-gradient(120% 42% at 50% 0%,rgba(212,175,55,.12) 0%,transparent 58%),linear-gradient(180deg,rgba(20,16,11,.90) 0%,rgba(12,10,7,.95) 100%) !important;border:1px solid rgba(196,158,72,.44) !important;box-shadow:0 5px 18px rgba(0,0,0,.48) !important;color:#f2ead8 !important;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="gold"]::before, #chat .mes_text[data-eld-ptheme="gold"]::before', 'background:linear-gradient(90deg,transparent,#c9a24a 22%,#ffe299 50%,#c9a24a 78%,transparent);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="gold"]::after, #chat .mes_text[data-eld-ptheme="gold"]::after', 'background:linear-gradient(90deg,transparent,rgba(212,175,55,.42),transparent);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="gold"] .eld-pt-head, #chat .mes_text[data-eld-ptheme="gold"] .eld-pt-head', 'color:#e6c46d !important;border-bottom-color:rgba(201,162,74,.26);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="gold"] .eld-pt-btag, #chat .mes_text[data-eld-ptheme="gold"] .eld-pt-btag', 'background:rgba(201,162,74,.16);border:1px solid rgba(212,175,55,.4);color:#ffe699;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="gold"] .eld-bbs-pill, body #chat .mes .mes_block .mes_text[data-eld-ptheme="gold"] bbs_start, body #chat .mes .mes_block .mes_text[data-eld-ptheme="gold"] bbs_end, #chat .mes_text[data-eld-ptheme="gold"] .eld-bbs-pill, #chat .mes_text[data-eld-ptheme="gold"] bbs_start, #chat .mes_text[data-eld-ptheme="gold"] bbs_end', 'background:rgba(42,32,16,.65);border:1px solid rgba(201,162,74,.45);border-left:3px solid #e6c46d;color:#ffe699;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="gold"] .eld-dlg, #chat .mes_text[data-eld-ptheme="gold"] .eld-dlg', 'color:#ffeab5 !important;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="frost"], #chat .mes_text[data-eld-ptheme="frost"]', 'background:radial-gradient(120% 42% at 50% 0%,rgba(110,185,240,.14) 0%,transparent 58%),linear-gradient(180deg,rgba(12,20,30,.92) 0%,rgba(8,13,20,.96) 100%) !important;border:1px solid rgba(114,178,230,.46) !important;box-shadow:0 5px 18px rgba(0,0,0,.48) !important;color:#e6f2ff !important;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="frost"]::before, #chat .mes_text[data-eld-ptheme="frost"]::before', 'background:linear-gradient(90deg,transparent,#5ca4d4 22%,#bce4ff 50%,#5ca4d4 78%,transparent);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="frost"]::after, #chat .mes_text[data-eld-ptheme="frost"]::after', 'background:linear-gradient(90deg,transparent,rgba(114,178,230,.42),transparent);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="frost"] .eld-pt-head, #chat .mes_text[data-eld-ptheme="frost"] .eld-pt-head', 'color:#9ad6ff !important;border-bottom-color:rgba(114,178,230,.28);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="frost"] .eld-pt-btag, #chat .mes_text[data-eld-ptheme="frost"] .eld-pt-btag', 'background:rgba(92,164,212,.18);border:1px solid rgba(154,214,255,.4);color:#d6f0ff;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="frost"] .eld-bbs-pill, body #chat .mes .mes_block .mes_text[data-eld-ptheme="frost"] bbs_start, body #chat .mes .mes_block .mes_text[data-eld-ptheme="frost"] bbs_end, #chat .mes_text[data-eld-ptheme="frost"] .eld-bbs-pill, #chat .mes_text[data-eld-ptheme="frost"] bbs_start, #chat .mes_text[data-eld-ptheme="frost"] bbs_end', 'background:rgba(16,32,48,.65);border:1px solid rgba(114,178,230,.45);border-left:3px solid #8ad2ff;color:#cceaff;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="frost"] .eld-dlg, #chat .mes_text[data-eld-ptheme="frost"] .eld-dlg', 'color:#d4eeff !important;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="violet"], #chat .mes_text[data-eld-ptheme="violet"]', 'background:radial-gradient(120% 42% at 50% 0%,rgba(162,110,240,.16) 0%,transparent 58%),linear-gradient(180deg,rgba(18,12,28,.92) 0%,rgba(10,7,17,.96) 100%) !important;border:1px solid rgba(162,114,235,.48) !important;box-shadow:0 5px 18px rgba(0,0,0,.48) !important;color:#efe8fa !important;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="violet"]::before, #chat .mes_text[data-eld-ptheme="violet"]::before', 'background:linear-gradient(90deg,transparent,#8f62d9 22%,#d8bdff 50%,#8f62d9 78%,transparent);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="violet"]::after, #chat .mes_text[data-eld-ptheme="violet"]::after', 'background:linear-gradient(90deg,transparent,rgba(162,114,235,.45),transparent);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="violet"] .eld-pt-head, #chat .mes_text[data-eld-ptheme="violet"] .eld-pt-head', 'color:#d0b0ff !important;border-bottom-color:rgba(162,114,235,.3);'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="violet"] .eld-pt-btag, #chat .mes_text[data-eld-ptheme="violet"] .eld-pt-btag', 'background:rgba(143,98,217,.2);border:1px solid rgba(208,176,255,.4);color:#eadbff;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="violet"] .eld-bbs-pill, body #chat .mes .mes_block .mes_text[data-eld-ptheme="violet"] bbs_start, body #chat .mes .mes_block .mes_text[data-eld-ptheme="violet"] bbs_end, #chat .mes_text[data-eld-ptheme="violet"] .eld-bbs-pill, #chat .mes_text[data-eld-ptheme="violet"] bbs_start, #chat .mes_text[data-eld-ptheme="violet"] bbs_end', 'background:rgba(30,18,48,.65);border:1px solid rgba(162,114,235,.45);border-left:3px solid #c299ff;color:#e5d0ff;'],
['body #chat .mes .mes_block .mes_text[data-eld-ptheme="violet"] .eld-dlg, #chat .mes_text[data-eld-ptheme="violet"] .eld-dlg', 'color:#e6d4ff !important;'],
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
['#eld-vn-lightbox', 'position:fixed !important;inset:0 !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;width:100vw !important;height:100vh !important;height:100dvh !important;margin:0 !important;transform:none !important;zoom:1 !important;z-index:2147483006 !important;background:rgba(5,7,12,.90) !important;display:grid !important;grid-template-rows:minmax(0,1fr) auto !important;justify-items:center !important;align-items:center !important;row-gap:10px !important;padding:54px 12px 18px !important;padding-top:max(54px,calc(env(safe-area-inset-top,0px) + 48px)) !important;padding-bottom:max(18px,calc(env(safe-area-inset-bottom,0px) + 14px)) !important;overflow:hidden !important;touch-action:manipulation !important;'],
['#eld-vn-lightbox .eld-lb-stage', 'width:100% !important;height:100% !important;min-height:0 !important;min-width:0 !important;display:flex !important;align-items:center !important;justify-content:center !important;overflow:hidden !important;margin:0 !important;padding:0 !important;'],
['#eld-vn-lightbox .eld-lb-img', 'display:block !important;width:auto !important;height:auto !important;max-width:100% !important;max-height:100% !important;min-width:0 !important;min-height:0 !important;margin:0 auto !important;padding:0 !important;transform:none !important;position:static !important;border-radius:8px !important;border:1.5px solid var(--vn-ac,#d4af37) !important;box-shadow:0 12px 44px rgba(0,0,0,.85) !important;object-fit:contain !important;background:#0a0c12 !important;'],
['#eld-vn-lightbox .eld-lb-bar', 'max-width:96vw !important;display:flex !important;flex-wrap:wrap !important;align-items:center !important;justify-content:center !important;gap:6px !important;padding:6px 12px !important;margin:0 !important;border-radius:16px !important;border:1px solid rgba(207,162,76,.48) !important;background:rgba(14,16,22,.94) !important;color:#f6ebd0 !important;font-size:12px !important;font-family:Georgia,"Songti SC",serif !important;'],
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
['#eld-acq-modal,#eld-acq-modal *', 'box-sizing:border-box !important;'],
['#eld-acq-modal', 'position:fixed !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;width:100% !important;height:100% !important;height:100dvh !important;margin:0 !important;transform:none !important;zoom:1 !important;z-index:2147483050 !important;background:rgba(6,5,3,.84) !important;backdrop-filter:blur(2px);display:flex !important;align-items:center !important;justify-content:center !important;padding:60px 10px 24px !important;padding-top:max(60px,calc(env(safe-area-inset-top,0px) + 52px)) !important;padding-bottom:max(24px,calc(env(safe-area-inset-bottom,0px) + 16px)) !important;overflow:hidden !important;font-family:Georgia,"Songti SC",serif !important;touch-action:manipulation !important;'],
['#eld-acq-modal .eld-acq-card', 'position:relative !important;width:100% !important;max-width:460px;max-height:100% !important;margin:0 !important;display:flex !important;flex-direction:column !important;overflow:hidden !important;background:linear-gradient(180deg,#18130d,#0e0b08);border:1.5px solid #c9a24a;border-radius:4px;box-shadow:0 12px 36px rgba(0,0,0,.88);color:#f0e2c2;'],
['#eld-acq-modal .eld-acq-hd', 'flex-shrink:0;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:9px 12px;border-bottom:1px solid #3f311c;background:linear-gradient(90deg,rgba(201,162,74,.16),transparent);'],
['#eld-acq-modal .eld-acq-top', 'flex-shrink:0;padding:7px 10px;border-bottom:1px solid #2b2214;background:#120e09;'],
['#eld-acq-modal .eld-acq-list', 'flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;padding:8px 10px;display:flex;flex-direction:column;gap:6px;'],
['#eld-acq-modal .eld-acq-foot', 'flex-shrink:0;padding:8px 10px;background:#14100a;border-top:1px solid #3d3421;'],
['#eld-acq-modal .eld-acq-foot-btn', 'width:100%;cursor:pointer;padding:8px;background:linear-gradient(180deg,#302514,#21180d);border:1px solid #9c8048;border-radius:3px;color:#f5ead0;font-family:inherit;font-size:12px;letter-spacing:2px;touch-action:manipulation;'],
['#eld-acq-modal .eld-acq-foot-btn:active', 'background:#45341b;color:#fff;'],
['body.eld-skin-frost #eld-acq-modal .eld-acq-card', 'background:linear-gradient(180deg,#111b27,#080d14);border-color:#78a8cf;color:#d6e6f5;'],
['body.eld-skin-frost #eld-acq-modal .eld-acq-hd,body.eld-skin-frost #eld-acq-modal .eld-acq-foot', 'background:#132030;border-color:#355675;'],
['body.eld-skin-crimson #eld-acq-modal .eld-acq-card', 'background:linear-gradient(180deg,#1d0e14,#0d0609);border-color:#a84458;color:#ead0d8;'],
['body.eld-skin-crimson #eld-acq-modal .eld-acq-hd,body.eld-skin-crimson #eld-acq-modal .eld-acq-foot', 'background:#210d14;border-color:#592230;'],
['.eld-pf-gauge', 'display:flex;align-items:center;gap:5px;margin:5px 0 4px;'],
['.eld-pf-lbl', 'font-size:10px;font-weight:bold;white-space:nowrap;flex-shrink:0;letter-spacing:.3px;'],
['.eld-pf-lbl.nxt', 'opacity:.78;font-weight:normal;'],
['.eld-pf-track', 'position:relative;flex:1;min-width:48px;height:9px;background:linear-gradient(180deg,#0c0f12,#171b20);border:1px solid #3c464f;border-radius:2px;overflow:hidden;box-shadow:inset 0 1px 3px rgba(0,0,0,.78);'],
['.eld-pf-track::after', 'content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(255,255,255,.18) 0%,rgba(255,255,255,0) 48%,rgba(0,0,0,.2) 100%),repeating-linear-gradient(90deg,transparent 0,transparent calc(25% - 1px),rgba(0,0,0,.28) calc(25% - 1px),rgba(0,0,0,.28) 25%);'],
['.eld-pf-fill', 'height:100%;border-radius:1px;transition:width .25s ease;'],
['.eld-pf-num', 'font-size:9.5px;color:#d6c69c;white-space:nowrap;flex-shrink:0;font-variant-numeric:tabular-nums;'],
['.eld-pf-steps', 'display:grid;grid-template-columns:repeat(5,1fr);gap:3px;margin:4px 0 5px;'],
['.eld-pf-step', 'text-align:center;font-size:9px;padding:1.5px 2px;border-radius:2px;border:1px solid #2e2920;background:#110f0c;color:#7a7262;white-space:nowrap;'],
['.eld-pf-step.on.s0', 'border-color:#4b9682;background:#142823;color:#9de8d2;'],
['.eld-pf-step.on.s1', 'border-color:#268a74;background:#102b25;color:#62f0cd;'],
['.eld-pf-step.on.s2', 'border-color:#3b73c4;background:#11223b;color:#9ac6ff;'],
['.eld-pf-step.on.s3', 'border-color:#7d42bd;background:#211236;color:#dfbaff;'],
['.eld-pf-step.on.s4', 'border-color:#f0c960;background:linear-gradient(90deg,#3b220a,#543710);color:#ffe88a;font-weight:bold;'],
['.eld-pf-step.cur', 'box-shadow:0 0 6px rgba(255,255,255,.18),inset 0 0 0 1px rgba(255,255,255,.22);font-weight:bold;'],
['.pf-t0 .eld-pf-lbl.cur', 'color:#9de8d2;'],
['.pf-t0 .eld-pf-track', 'border-color:#3f7566;'],
['.pf-t0 .eld-pf-fill', 'background:linear-gradient(90deg,#4c9683,#7cd4bc);'],
['.pf-t1 .eld-pf-lbl.cur', 'color:#62f0cd;'],
['.pf-t1 .eld-pf-track', 'border-color:#25806c;'],
['.pf-t1 .eld-pf-fill', 'background:linear-gradient(90deg,#1b7562,#36c4a3);'],
['.pf-t2 .eld-pf-lbl.cur', 'color:#9ac6ff;'],
['.pf-t2 .eld-pf-track', 'border-color:#396cb5;'],
['.pf-t2 .eld-pf-fill', 'background:linear-gradient(90deg,#234f94,#508de8);'],
['.pf-t3 .eld-pf-lbl.cur', 'color:#dfbaff;'],
['.pf-t3 .eld-pf-track', 'border-color:#783db8;'],
['.pf-t3 .eld-pf-fill', 'background:linear-gradient(90deg,#52248c,#9c56e8);'],
['.pf-t4 .eld-pf-lbl.cur', 'color:#ffe88a;text-shadow:0 0 6px rgba(245,204,96,.45);'],
['.pf-t4 .eld-pf-track', 'border-color:#e6bc55;box-shadow:0 0 7px rgba(240,201,96,.32),inset 0 1px 3px rgba(0,0,0,.75);'],
['.pf-t4 .eld-pf-fill', 'background:linear-gradient(90deg,#8c3b0e,#d69120 55%,#ffe46b);'],
['.eld-sk-chip.has-pf', 'display:inline-flex;flex-direction:column;align-items:stretch;gap:2.5px;padding:3px 6px 3.5px;min-width:128px;max-width:100%;'],
['.eld-sk-chip-top', 'display:flex;align-items:center;justify-content:space-between;gap:4px;line-height:1.28;'],
['.eld-sk-pf-mini', 'display:flex;align-items:center;gap:3.5px;line-height:1;'],
['.eld-sk-pf-mini .eld-pf-lbl', 'font-size:8.5px;'],
['.eld-sk-pf-mini .eld-pf-track', 'height:5px;min-width:34px;border-radius:1.5px;'],
['.eld-sk-pf-mini .eld-pf-num', 'font-size:8px;opacity:.9;'],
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
['.eld-ac-prt', '--asbg:#0b1f24;--asbd:#3ea0b5;--afg:#c9f6ff;--asub:#7ec6d6;--abbg:#091418;--abbd:#255b69;--abl:#4ec4dc;--adiv:#183a44;--ak:#78b3c2;--arfg:#ffe082;--arbg:#1d2414;--atbg:#0d2128;--atbd:#214f5c;--abf:linear-gradient(90deg,#1f8a9c,#62e0f5);--abn:#bcebf5;--av:#cff5fc;--axbg:#071304;--axbd:#16333c;'],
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
['#eld-sp-portrait-pop', 'position:fixed !important;inset:0 !important;width:100vw !important;height:100vh !important;height:100dvh !important;margin:0 !important;transform:none !important;zoom:1 !important;z-index:2147483004 !important;background:rgba(5,7,12,.68) !important;backdrop-filter:blur(2px) !important;display:flex !important;align-items:center !important;justify-content:center !important;padding:max(54px,calc(env(safe-area-inset-top,0px) + 48px)) 14px max(18px,calc(env(safe-area-inset-bottom,0px) + 14px)) !important;overflow:hidden !important;touch-action:manipulation !important;'],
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
['.eld-sp-qbtn', 'background:linear-gradient(180deg,#241d12,#17130b);border-color:#665331;border-radius:2px;transition:border-color .14s,background .14s,color .14s;box-shadow:inset 0 1px 0 rgba(255,240,200,.07);'],
['.eld-sp-qbtn:hover', 'border-color:#d4af37;background:linear-gradient(180deg,#302617,#20180e);color:#fff2c2;'],
['.eld-sp-ctxbtn', 'background:linear-gradient(180deg,#1d170f,#120e09);border-color:#59482a;border-radius:2px;transition:border-color .14s,color .14s;'],
['.eld-sp-ctxbtn:hover', 'border-color:#d4af37;color:#fff2c2;'],
['.eld-m-sum', 'background:linear-gradient(180deg,#241c12,#17130b);border-color:#6b5836;border-left:2.5px solid #d4af37;border-radius:2px;transition:border-color .14s,background .14s;'],
['.eld-m-sum:hover', 'border-color:#d4af37;background:linear-gradient(180deg,#2e2416,#1f180e);'],
['.eld-q-sum', 'background:linear-gradient(180deg,#241d11,#17130a);border-color:#6b5836;border-left:2.5px solid #e6b84c;border-radius:2px;transition:border-color .14s;'],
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
['body.eld-prose-on.eld-skin-crimson #chat .mes_text .eld-sys-line', 'border-left-color:#e06c88;background:linear-gradient(90deg,rgba(201,80,104,.16),rgba(24,10,16,.38) 85%);border-top-color:rgba(201,80,104,.22);border-bottom-color:rgba(201,80,104,.14);'],
['.eld-drg-sw', 'display:inline-flex;align-items:center;gap:3px;margin:0 0 5px;padding:2px;border-radius:3px;background:rgba(12,10,7,.85);border:1px solid #4a3d26;vertical-align:middle;'],
['.eld-drg-tab', 'cursor:pointer;border:1px solid transparent;background:transparent;color:#a89670;font-family:inherit;font-size:9.5px;padding:2px 7px;border-radius:2px;line-height:1.25;transition:all .14s;touch-action:manipulation;'],
['.eld-drg-tab:hover', 'color:#f5e6c0;'],
['.eld-drg-tab.act', 'border-color:#c9a24a;background:linear-gradient(180deg,#332714,#20170b);color:#fff2c2;font-weight:bold;'],
['.eld-drg-tab.is-drg.act', 'border-color:#e07a3c;background:linear-gradient(180deg,#471f11,#291009);color:#ffd59e;box-shadow:0 0 7px rgba(224,122,60,.28);'],
['.eld-drg-stat', 'margin:0 0 5px;padding:4px 7px;border-radius:3px;font-size:9.5px;line-height:1.45;color:#ffd8a8;background:linear-gradient(90deg,rgba(62,24,12,.92),rgba(28,14,10,.94));border:1px solid #9e4b2a;border-left:3px solid #f08a42;'],
['.eld-drg-stat b', 'color:#ffe699;'],
['.eld-drg-pane.hide', 'display:none !important;'],
['.eld-drg-lock', 'margin-top:4px;font-size:9px;color:#a6956c;line-height:1.4;'],
['body.eld-skin-frost .eld-drg-sw', 'background:rgba(10,18,28,.88);border-color:#355675;'],
['body.eld-skin-frost .eld-drg-tab.act', 'border-color:#7cb6e6;background:linear-gradient(180deg,#1a3047,#112030);color:#eef7ff;'],
['body.eld-skin-frost .eld-drg-tab.is-drg.act', 'border-color:#7cc8ff;background:linear-gradient(180deg,#1a3854,#0e2236);color:#d6f0ff;'],
['body.eld-skin-frost .eld-drg-stat', 'color:#d4ecff;background:linear-gradient(90deg,rgba(18,42,66,.92),rgba(10,20,32,.95));border-color:#4b84b3;border-left-color:#8ad2ff;'],
['body.eld-skin-crimson .eld-drg-sw', 'background:rgba(20,8,13,.88);border-color:#632436;'],
['body.eld-skin-crimson .eld-drg-tab.act', 'border-color:#d95d7a;background:linear-gradient(180deg,#3d1522,#240b14);color:#ffeef2;'],
['body.eld-skin-crimson .eld-drg-stat', 'color:#ffd6df;background:linear-gradient(90deg,rgba(66,18,30,.92),rgba(28,9,15,.95));border-color:#a83d56;border-left-color:#ff7898;'],
['.eld-kin-card > summary.eld-m-sum', 'border-color:#b85a7a !important;border-left:3px solid #f08cb0 !important;background:linear-gradient(90deg,rgba(54,18,32,.92),rgba(26,12,18,.95)) !important;color:#ffe2ec !important;'],
['.eld-kin-card.is-yan > summary.eld-m-sum', 'border-color:#d95078 !important;border-left:3px solid #ff6b98 !important;background:linear-gradient(90deg,rgba(66,14,32,.95),rgba(28,9,16,.96)) !important;color:#ffd8e6 !important;'],
['.eld-kin-card > .eld-m-body', 'border-color:#6e2d44 !important;border-left:2.5px solid #e8769e !important;background:linear-gradient(180deg,#1a0c12,#12080d) !important;'],
['.eld-kin-rel', 'font-size:8.5px;padding:0 5px;border-radius:2px;border:1px solid #9e4b6a;background:rgba(66,22,38,.85);color:#ffd6e5;white-space:nowrap;line-height:1.45;'],
['.eld-bf-dep', 'background:linear-gradient(90deg,#9e2250,#e85488 70%,#ff8cb4) !important;'],
['.eld-bf-fav', 'background:linear-gradient(90deg,#b84b68,#f08aa6 70%,#ffd1df) !important;'],
['.eld-kin-acts', 'display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-top:4px;'],
['.eld-kin-qbtn', 'font-size:9px;padding:1.5px 6px;border-radius:2px;cursor:pointer;line-height:1.35;transition:border-color .14s;']

];
function dualSel(s) {
return s.split(',').map(function (p) {
var c = p.trim(), alt = c.replace(/\.eld-(?!(?:pc-mode|skin-frost|skin-crimson|prose-on|vn-off|sp-folded|sp-mini|sp-compact|sp-cmp-btn|sp-ocell|sp-row-kin|npc-wrow|npc-wpill|npc-wbtn|nc-wbox|nbr-trow|rep-pills|rep-p|b-locked|hp-low|sp-qbar|sp-qbtn|sp-ctxbar|sp-ctxbtn|dlg|sys-line|dm-t-|tod-|vn-|live-tag|diff-|arr-|is-injured|is-fav-high|emo-|audit-|onboard-|wx-|sc-cardbtn|sp-pname|pp-|var-seal|drg-)\b)/g, '.custom-eld-');
return alt === c ? c : (c + ',' + alt);
}).join(',');
}
var cssEl = doc.createElement('style');
cssEl.id = SID; cssEl.setAttribute('data-v', '8620');
cssEl.textContent = rawRules.map(function (r) { return dualSel(r[0]) + '{' + r[1] + '}'; }).join('') + '@keyframes eldHpPulse{0%,100%{opacity:1}50%{opacity:.55}}@keyframes eldWxSnow{0%{background-position:0 0}100%{background-position:40px 240px}}@keyframes eldWxFall{0%{background-position:0 0,30px -40px}100%{background-position:40px 240px,110px 200px}}@keyframes eldWxRain{0%{background-position:0 0}100%{background-position:-60px 260px}}@keyframes eldWxRise{0%{background-position:0 220px,40px 260px}100%{background-position:28px 0,80px 20px}}@keyframes eldWxAurora{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}@keyframes eldWxSand{0%{background-position:0% 0}100%{background-position:200% 0}}';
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
{ re: /白狼宗师|绯月狩王/, t: '🐺 白狼宗师', fg: '#ffd6d6', bg: '#3b1116', bd: '#d9535f' },
{ re: /狩魔大师|暗夜狩魔人/, t: '🐺 狩魔大师', fg: '#e8eef5', bg: '#1d242e', bd: '#9cb0c9' },
{ re: /银狼猎魔|银刃血猎/, t: '🐺 银狼猎魔人', fg: '#dce6f0', bg: '#1a2026', bd: '#889db3' },
{ re: /猎魔人|猎魔徽|见习猎魔|见习夜哨|血猎/, t: '🐺 猎魔人', fg: '#c7d2de', bg: '#171b21', bd: '#6a7a8c' }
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
var _skipWMain=(box.getAttribute('data-wraw') === rawText && oldBadge);
if (!_skipWMain) {
var ts = parseTotalSilver(rawText); if (ts === null) return;
var t = getTier(ts);
if (!oldBadge) { oldBadge = doc.createElement('span'); oldBadge.className = 'eld-wealth-badge'; box.appendChild(oldBadge); }
oldBadge.textContent = t.n;
oldBadge.title = '折合总资产：' + ts + ' 银币（' + Math.floor(ts / 100) + '金 ' + (ts % 100) + '银）';
oldBadge.style.cssText = 'font-size:9px;padding:0 4px;border-radius:2px;white-space:nowrap;line-height:1.4;color:' + t.fg + ';background:' + t.bg + ';border:1px solid ' + t.bd + ';';
box.setAttribute('data-wraw', rawText);
}
try{
  var _stW=(typeof getLatestStat==='function')?getLatestStat():null;
  var _wf=(_stW&&_stW.财富&&typeof _stW.财富==='object')?_stW.财富:{};
  var _shC=Math.max(0,parseInt(_wf.圣辉币||0,10)||0);
  var _rdC=Math.max(0,parseInt(_wf.赤币||0,10)||0);
  var _mcKey=_shC+'_'+_rdC;
  var _mc=box.querySelector('.eld-multi-coin');
  if(!_mc){_mc=doc.createElement('div');_mc.className='eld-multi-coin';box.appendChild(_mc);}
  if(_mc.getAttribute('data-mck')!==_mcKey){
    _mc.setAttribute('data-mck',_mcKey);
    _mc.innerHTML=
      '<span class="eld-mc-pill eld-mc-faith'+(_shC===0?' eld-mc-zero':'')+'" data-open-church="shop" title="白荆棘教廷奉献币（官方基准 1圣辉币=2金币）· 点击打开教廷内府与换汇">✝️ 圣辉币 <b>'+_shC+'</b></span>'+
      '<span class="eld-mc-pill eld-mc-red'+(_rdC===0?' eld-mc-zero':'')+'" data-open-church="shop" title="炽渊炼狱赤曜魂币（官方平价 1赤币=1金币 · 表界血契暗市换汇收10%手续费）· 独立记账严禁混入金币 · 点击打开换汇">🔥 赤币 <b>'+_rdC+'</b></span>';
    _mc.querySelectorAll('[data-open-church]').forEach(function(el){
      el.onclick=function(ev){ev.stopPropagation();if(topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal('church','shop');};
    });
  }
}catch(e){}
}
var _eldNpcWallet = (function(){
var _wRev = 0;
function _cid(){
  try{var c=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(c&&c.chatId)return String(c.chatId);}catch(e){}
  return 'def';
}
function _storeKey(){ return 'eld_npc_wallet_v1_' + _cid(); }
function _loadMap(){
  try{var r=_eldLsGet(_storeKey());return r?(JSON.parse(r)||{}):{};}catch(e){return {};}
}
function _saveMap(m){
  try{_eldLsSet(_storeKey(), JSON.stringify(m||{}));_wRev++;}catch(e){}
}
function _normKey(nm){
  return _eldT2S(String(nm||'')).replace(/^[▸►🥀🌷👤\s]+/,'').replace(/[（({][^）)}]*[）)}]/g,'').trim();
}
function _fnv(s){
  var h=2166136261;
  for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
  return h>>>0;
}
function getGameDay(){
  try{
    var st=(typeof getLatestStat==='function')?getLatestStat():null;
    var t=String((st&&st.时间)||'');
    var m=t.match(/(\d+)\s*年\s*(\d+)\s*月\s*(\d+)\s*日/);
    if(m)return parseInt(m[1],10)*365+parseInt(m[2],10)*30+parseInt(m[3],10);
    var m2=t.match(/(\d+)\s*月\s*(\d+)\s*日/);
    if(m2)return 412*365+parseInt(m2[1],10)*30+parseInt(m2[2],10);
  }catch(e){}
  return 0;
}
function normCoins(w){
  var g=Math.max(0,parseInt(w&&w.g||0,10)||0);
  var s=Math.max(0,parseInt(w&&w.s||0,10)||0);
  var sh=Math.max(0,parseInt(w&&w.sh||0,10)||0);
  var r=Math.max(0,parseInt(w&&w.r||0,10)||0);
  if(s>=100){g+=Math.floor(s/100);s=s%100;}
  return {g:g,s:s,sh:sh,r:r};
}
function parseExplicit(rawStr){
  var s=String(rawStr||'').trim();
  if(!s)return null;
  var sub=s;
  var mTag=s.match(/(?:财富|钱袋|随身钱袋|携币)[：:]\s*([^|｜}\n]+)/);
  if(mTag)sub=mTag[1].trim();
  else if(!/(?:\d+\s*(?:金|银|圣辉|奉献|赤币|赤曜))/.test(s))return null;
  if(/^(?:无|空|0|空空如也)$/.test(sub))return {g:0,s:0,sh:0,r:0,explicit:true};
  var gm=sub.match(/(\d+)\s*金(?:币)?/);
  var sm=sub.match(/(\d+)\s*银(?:币)?/);
  var shm=sub.match(/(\d+)\s*(?:圣辉币|圣辉|奉献币|奉献)/);
  var rm=sub.match(/(\d+)\s*(?:赤币|赤曜魂币|赤曜币|赤曜)/);
  if(!gm&&!sm&&!shm&&!rm)return null;
  var out=normCoins({g:gm?gm[1]:0,s:sm?sm[1]:0,sh:shm?shm[1]:0,r:rm?rm[1]:0});
  out.explicit=true;
  return out;
}
function isNoWallet(nm,infoTxt){
  var p=String(nm||'')+' '+String(infoTxt||'');
  if(/人族|人类|精灵|矮人|亚人|兽人|猫耳|狼族|魔狼族|兔耳|狐妖|魅魔|血族|吸血鬼|龙裔|龙之子|半龙|真龙|巨龙|天使|恶魔|真魔|人鱼|人马|魔裔|妖精|哥布林|狗头人|豺狼人|食人魔|骑士|卫兵|刺客|法师|祭司|盗贼|强盗|海盗|商|领主|爵|教|佣兵|学者|工匠|店长|酒保|贵族|公主|王子|皇|长老|执事|修女|主教|枢机|团长|铁匠|旅者|冒险者|伴侣|队友|仆从|奴隶|亲眷|子眷|孤儿/.test(p))return false;
  if(/野猪|史莱姆|蜘蛛|沙蝎|巨虫|水母|锯鲨|巨蟹|海蛇|魔鳐|海怪|克拉肯|利维坦|狮鹫|奇美拉|秃鹫|雪怪|腐牙|魔兽|野兽|亚龙|飞龙|地行龙|岩石魔像|魔像|火灵|冰元素|怨灵|食尸鬼|骷髅|骸骨|花灵|阿尔劳涅|战马|驮马|骏马|挽马|独角兽|霜鬃狼|雪熊|荒野狼|夜兽|幽狼|恶狼|巨狼|猛虎|巨熊|黑豹/.test(p))return true;
  return false;
}
function genDefault(nm,lv,infoTxt,fac){
  var nk=_normKey(nm);
  if(!nk||isNoWallet(nm,infoTxt))return {g:0,s:0,sh:0,r:0,noWallet:true};
  var lvN=Math.max(1,parseInt(lv,10)||1);
  if(!lv){var lm=String(infoTxt||'').match(/Lv\.?\s*(\d+)/i);if(lm)lvN=Math.max(1,parseInt(lm[1],10)||1);}
  var facC=fac||((topWin.__eldNpcFac&&topWin.__eldNpcFac[nk])||'');
  var probe=nk+' '+String(infoTxt||'');
  var h=_fnv(nk+'|v850');
  var tierMul=1.0;
  if(/奴隶|乞丐|流民|孤儿|学徒|贫民|杂役|哥布林|狗头人|农夫|渔夫|村姑|幼童|孩童/.test(probe))tierMul=0.32;
  else if(/公爵|侯爵|伯爵|子爵|男爵|领主|国王|女王|皇帝|女皇|公主|王子|商会|富商|行商|拍卖|钱庄|掌柜|首领|团长|枢机|大主教|院长|真龙|巨龙|馆长|典狱长|亲王|大公|魔王|魔女|总督|宰相|圣女/.test(probe))tierMul=2.65;
  else if(/精英|队长|骑士|圣骑|法师|刺客|佣兵|赏金|卫兵|警备|猎人|船长|游侠|工匠|铁匠|炼金|盗贼|强盗|海盗|主教|祭司|修女|执事|店主|店长|酒保|管事|管家/.test(probe))tierMul=1.22;
  var jitter=0.78+((h%45)/100);
  var baseSilv=Math.round((16+lvN*13+Math.pow(Math.min(lvN,50),1.42)*4.2)*tierMul*jitter);
  var isHolyF=(facC==='c')||/教廷|圣堂|修女|祭司|圣骑士|主教|枢机|白荆棘|圣女|裁决|异端审判|神官|传教|修道院|圣辉|教会|天使|牧师|神父/.test(probe);
  var isInfPure=(facC==='i')||/炽渊|炼狱|赤狱|真魔|赤曜|暗砂渡口|焦铜|灰烬熔炉|魂灯|暗炉|血契暗市|魔宫|狱卒|魔将|深渊领主/.test(probe);
  var isDarkC=!isInfPure&&/恶魔|魅魔|魔族|魔裔|血族|吸血鬼|暗市|黑市|走私|黑帮|盗贼团/.test(probe);
  var sh=0,r=0;
  if(isHolyF){
    sh=Math.max(1,Math.min(60,Math.round((1+lvN*0.22)*(tierMul>=2?2.1:1)*(0.8+(((h>>>4)%40)/100)))));
  }else if(tierMul>=2&&/骑士|贵族|领主|公爵|伯爵|男爵|商/.test(probe)&&((h>>>12)%3===0)){
    sh=Math.max(1,Math.min(8,Math.round(1+lvN*0.08)));
  }
  if(isInfPure){
    r=Math.max(2,Math.min(180,Math.round((baseSilv/85)*(0.85+(((h>>>8)%35)/100)))));
    baseSilv=Math.round(baseSilv*0.55);
  }else if(isDarkC){
    r=Math.max(1,Math.min(45,Math.round((1+lvN*0.18)*(0.8+(((h>>>8)%45)/100)))));
  }
  var w=normCoins({g:Math.floor(baseSilv/100),s:baseSilv%100,sh:sh,r:r});
  w.noWallet=false;
  return w;
}
function get(nm,lv,infoTxt,explicitStr,fac){
  var exp=parseExplicit(explicitStr)||parseExplicit(infoTxt);
  var nk=_normKey(nm);
  if(!nk)return exp?Object.assign({noWallet:false},exp):{g:0,s:0,sh:0,r:0,noWallet:true};
  var mp=_loadMap();
  var curD=getGameDay();
  if(mp[nk]){
    var rec=mp[nk];
    var tot=(rec.g||0)+(rec.s||0)+(rec.sh||0)+(rec.r||0);
    if(exp&&(!rec.overrideExp||(curD>0&&rec.updatedDay>0&&curD>rec.updatedDay))){
      exp.noWallet=false;return exp;
    }
    if(tot===0&&rec.drainedDay>0&&curD>0&&(curD-rec.drainedDay)>=7){
      var fresh=exp||genDefault(nm,lv,infoTxt,fac);
      if(!fresh.noWallet){
        mp[nk]={g:fresh.g,s:fresh.s,sh:fresh.sh,r:fresh.r,drainedDay:0,updatedDay:curD,overrideExp:false};
        _saveMap(mp);
      }
      fresh.noWallet=!!fresh.noWallet;
      return fresh;
    }
    var out=normCoins(rec);
    out.noWallet=false;
    out.drained=(tot===0);
    return out;
  }
  if(exp){exp.noWallet=false;return exp;}
  return genDefault(nm,lv,infoTxt,fac);
}
function spend(nm,delta,baseInit){
  var nk=_normKey(nm);if(!nk)return;
  var mp=_loadMap();
  var cur=mp[nk]?normCoins(mp[nk]):(baseInit?normCoins(baseInit):genDefault(nm,1,'',''));
  var curSilv=cur.g*100+cur.s;
  var subSilv=(parseInt(delta&&delta.g||0,10)||0)*100+(parseInt(delta&&delta.s||0,10)||0);
  var remSilv=Math.max(0,curSilv-Math.max(0,subSilv));
  var remSh=Math.max(0,cur.sh-(parseInt(delta&&delta.sh||0,10)||0));
  var remR=Math.max(0,cur.r-(parseInt(delta&&delta.r||0,10)||0));
  var curD=getGameDay();
  var isZero=(remSilv===0&&remSh===0&&remR===0);
  mp[nk]={g:Math.floor(remSilv/100),s:remSilv%100,sh:remSh,r:remR,drainedDay:isZero?(curD||1):0,updatedDay:curD,overrideExp:true};
  _saveMap(mp);
  try{if(typeof topWin.__eldStatusScan==='function')topWin.__eldStatusScan();}catch(e){}
}
function add(nm,delta,baseInit){
  var nk=_normKey(nm);if(!nk)return;
  var mp=_loadMap();
  var cur=mp[nk]?normCoins(mp[nk]):(baseInit?normCoins(baseInit):genDefault(nm,1,'',''));
  var n=normCoins({g:cur.g+(parseInt(delta&&delta.g||0,10)||0),s:cur.s+(parseInt(delta&&delta.s||0,10)||0),sh:cur.sh+(parseInt(delta&&delta.sh||0,10)||0),r:cur.r+(parseInt(delta&&delta.r||0,10)||0)});
  mp[nk]={g:n.g,s:n.s,sh:n.sh,r:n.r,drainedDay:0,updatedDay:getGameDay(),overrideExp:true};
  _saveMap(mp);
  try{if(typeof topWin.__eldStatusScan==='function')topWin.__eldStatusScan();}catch(e){}
}
function drain(nm){
  var nk=_normKey(nm);if(!nk)return;
  var mp=_loadMap();
  var curD=getGameDay();
  mp[nk]={g:0,s:0,sh:0,r:0,drainedDay:curD||1,updatedDay:curD,overrideExp:true};
  _saveMap(mp);
  try{if(typeof topWin.__eldStatusScan==='function')topWin.__eldStatusScan();}catch(e){}
}
function fmtText(w){
  if(!w||w.noWallet)return '无钱袋';
  var pts=[];
  if(w.g>0)pts.push(w.g+'金');
  if(w.s>0)pts.push(w.s+'银');
  if(w.sh>0)pts.push(w.sh+'圣辉币');
  if(w.r>0)pts.push(w.r+'赤币');
  return pts.length?pts.join(' '):'空空如也';
}
function fmtPillsHtml(w){
  if(!w||w.noWallet)return '';
  var h=[];
  if(w.g>0||w.s>0){
    h.push('<span class="eld-npc-wpill" title="世俗流通币（1金=100银）">🪙 '+(w.g>0?(w.g+'金'):'')+(w.s>0?((w.g>0?' ':'')+w.s+'银'):'')+'</span>');
  }
  if(w.sh>0){
    h.push('<span class="eld-npc-wpill is-holy" title="白荆棘教廷奉献币（1圣辉币=2金币）">✝️ '+w.sh+'圣辉币</span>');
  }
  if(w.r>0){
    h.push('<span class="eld-npc-wpill is-red" title="炽渊炼狱赤曜魂币（1赤币=1金币）">🔥 '+w.r+'赤币</span>');
  }
  if(!h.length)h.push('<span class="eld-npc-wpill is-empty" title="随身钱袋已被掏空或清零（约7个游戏日后自然补充日常零钱）">🪙 空空如也</span>');
  return h.join('');
}
function _nbrStoreKey(){return 'eld_nbr_treasury_v1_'+_cid();}
function _loadNbrMap(){
  try{var raw=_eldLsGet(_nbrStoreKey());return raw?(JSON.parse(raw)||{}):{};}catch(e){return {};}
}
function _saveNbrMap(mp){
  try{_eldLsSet(_nbrStoreKey(),JSON.stringify(mp||{}));_wRev++;}catch(e){}
}
function parseExplicitTreasury(str){
  if(!str)return null;
  var s=String(str);
  var m=s.match(/(?:府库|国库|财库|库藏|财富|钱袋|随身钱袋|携币)[：:]\s*([^|｜}\n]+)/);
  if(!m)return null;
  var body=m[1].trim();
  if(/^(?:无|空|空空如也|0)$/.test(body))return {g:0,s:0,sh:0,r:0,explicit:true};
  var gM=body.match(/(\d+)\s*金(?:币)?/),sM=body.match(/(\d+)\s*银(?:币)?/),shM=body.match(/(\d+)\s*(?:圣辉币|圣辉|奉献币)/),rM=body.match(/(\d+)\s*(?:赤币|赤曜币|魂币)/);
  if(!gM&&!sM&&!shM&&!rM)return null;
  var out=normCoins({g:gM?gM[1]:0,s:sM?sM[1]:0,sh:shM?shM[1]:0,r:rM?rM[1]:0});
  out.explicit=true;
  return out;
}
function genEstateTreasury(estNm,rawStr,lordTxt){
  var probe=String(estNm||'')+' '+String(rawStr||'')+' '+String(lordTxt||'');
  var nk=_normKey(estNm)||String(estNm||'nbr');
  var h=_fnv(nk+'|est_v1');
  var lvM=probe.match(/Lv\.?\s*(\d+)/i);
  var lvN=lvM?Math.max(1,Math.min(80,parseInt(lvM[1],10)||12)):15;
  var tierMul=1.0;
  if(/王庭|皇室|帝国|大公|圣阶|教宗|总堂|主城|王城|太古|赤曜王庭|魔宫/.test(probe))tierMul=6.5;
  else if(/公爵|侯爵|伯爵|圣庄|圣苑|圣邸|圣冠|龙堡|龙巢|血堡|绯月|大商行|深渊|魔王/.test(probe))tierMul=2.8;
  else if(/子爵|骑士团|港口|港湾|商行|商会|魔窟|魔巢|自由领|自治领/.test(probe))tierMul=1.55;
  else if(/哨站|营地|村|盗匪|山寨/.test(probe))tierMul=0.65;
  var jitter=0.82+((h%37)/100);
  var baseG=Math.max(25,Math.round((130+lvN*14)*tierMul*jitter));
  var sRem=(h>>>5)%95;
  var isHoly=/教廷|白荆棘|圣庄|圣苑|圣邸|圣冠|圣堂|修道院|圣殿|圣龙|圣女|主教|枢机|圣骑|教会|白鸽/.test(probe);
  var isInf=/炽渊|炼狱|赤狱|赤曜|真魔|魔宫|魔窟|魔巢|深渊|魔族|血堡|血族|绯月|暗市|黑玫|暗夜/.test(probe);
  var sh=0,r=0;
  if(isHoly){
    sh=Math.max(8,Math.min(320,Math.round((18+lvN*1.1)*(tierMul>=2.5?2.2:1.1)*(0.82+(((h>>>7)%36)/100)))));
  }else if(tierMul>=2.5&&((h>>>9)%2===0)&&!isInf){
    sh=Math.max(4,Math.min(45,Math.round((6+lvN*0.35)*(0.85+(((h>>>11)%30)/100)))));
  }
  if(isInf){
    r=Math.max(15,Math.min(600,Math.round((baseG*0.38)*(0.82+(((h>>>10)%36)/100)))));
    if(/炽渊|炼狱|赤狱|赤曜|魔宫|深渊/.test(probe))baseG=Math.round(baseG*0.65);
  }
  var res=normCoins({g:baseG,s:sRem,sh:sh,r:r});
  res.noWallet=false;
  return res;
}
function getEstateTreasury(estNm,rawStr,lordTxt){
  var exp=parseExplicitTreasury(rawStr)||parseExplicitTreasury(lordTxt);
  var nk=_normKey(estNm);
  if(!nk)return exp?Object.assign({noWallet:false},exp):{g:0,s:0,sh:0,r:0,noWallet:false};
  var mp=_loadNbrMap();
  if(mp[nk]){
    var rec=mp[nk];
    var tot=(rec.g||0)+(rec.s||0)+(rec.sh||0)+(rec.r||0);
    if(exp&&!rec.overrideExp){exp.noWallet=false;return exp;}
    var out=normCoins(rec);
    out.noWallet=false;out.drained=(tot===0);
    return out;
  }
  if(exp){exp.noWallet=false;return exp;}
  return genEstateTreasury(estNm,rawStr,lordTxt);
}
function drainEstate(estNm){
  var nk=_normKey(estNm);if(!nk)return;
  var mp=_loadNbrMap();
  mp[nk]={g:0,s:0,sh:0,r:0,drainedDay:getGameDay()||1,updatedDay:getGameDay(),overrideExp:true};
  _saveNbrMap(mp);
  try{if(typeof topWin.__eldStatusScan==='function')topWin.__eldStatusScan();}catch(e){}
}
function getSig(){
  var raw='',nraw='';
  try{raw=_eldLsGet(_storeKey())||'';nraw=_eldLsGet(_nbrStoreKey())||'';}catch(e){}
  return _cid()+'_'+_wRev+'_'+raw.length+'_'+_fnv(raw)+'_'+nraw.length+'_'+_fnv(nraw);
}
return {get:get,spend:spend,add:add,drain:drain,parseExplicit:parseExplicit,isNoWallet:isNoWallet,fmtText:fmtText,fmtPillsHtml:fmtPillsHtml,getGameDay:getGameDay,getSig:getSig,getEstateTreasury:getEstateTreasury,drainEstate:drainEstate,parseExplicitTreasury:parseExplicitTreasury};
})();
topWin.__eldNpcWallet = _eldNpcWallet;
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
if (bj === '猎魔人') return !/剑|刃|匕|银剑|钢剑|双剑|湖女|手弩|弩|铳|银链/.test(w);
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
var tags = []; if (/猎魔.*双剑|钢剑.*银剑|银剑.*钢剑/.test(txt)) tags.push('⚔️钢/🥈银双剑'); if (/猎血秘银|银弹手铳|银链缚蝠/.test(txt)) tags.push('血+40%'); if (/银辉蚀血/.test(txt)) tags.push('蚀血+25%'); var tag = tags.length ? ('·' + tags.join('/')) : '';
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
  var _mSpW=_wRaw0.match(/^(.+?)\s*[＋+]\s*((?:【[^】]+】)?[^＋+]*(?:盾|法印|印记|五印|狼派徽|猫派徽|狮鹫徽|熊派徽|猎魔徽记|法焦)[^＋+]*)$/)||_wRaw0.match(/^(.+?)\s*[|｜]\s*(?:副手|盾牌|盾|法印|印记)[：:]\s*(.+)$/);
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
  var _oHdr=oCell.children[0];
  if(_oFin&&_oFin!=='无'&&!/^\$\d+$/.test(_oFin)){
    oCell.style.display='';
    var _oDm=_oFin.match(/耐久\s*(\d+)\s*%/),_oDur=/破损\s*0%?|耐久\s*0%/.test(_oFin)?0:(_oDm?Math.max(0,Math.min(100,parseInt(_oDm[1],10))):100);
    var _oStat=_oHdr.querySelector('.eld-gear-stat');
    if(!_oStat){_oStat=doc.createElement('span');_oStat.className='eld-gear-stat';_oHdr.appendChild(_oStat);}
    var _oClean0=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();
    var _oIsSign=/法印|印记|五印|狼派徽|猫派徽|狮鹫徽|熊派徽|猎魔徽记|法焦/.test(_oClean0);
    if(_oIsSign){
      if(_oHdr.childNodes[0]&&_oHdr.childNodes[0].nodeType===3)_oHdr.childNodes[0].nodeValue='✨ 副手 / 猎魔人法印';
      var _sPow=/【(?:圣遗|准圣遗)/.test(_oFin)?58:(/【狱/.test(_oFin)?50:(/【(?:史诗|禁忌)/.test(_oFin)?42:(/【魔导/.test(_oFin)?28:(/【精铸/.test(_oFin)?16:8))));
      var _sFocM=_oFin.match(/伊格尼|昆恩|阿尔德|亚登|亚克席/),_sFoc=_sFocM?_sFocM[0]:'';
      _oHdr.style.cssText='display:flex;justify-content:space-between;align-items:center;';
      _oStat.textContent='法印+'+_sPow+'%'+(_sFoc?('·'+_sFoc):'·五印');
      _oStat.style.cssText='font-size:8.5px;padding:0 4px;border-radius:2px;background:#121e2b;border:1px solid #4e7ea6;color:#9ee8ff;white-space:nowrap;';
      _oVal.style.color='';_oVal.style.cursor='pointer';
      _oVal.onclick=function(ev){ev.stopPropagation();var _sTm=_oFin.match(/^【([^】]+)】/),_sTier=_sTm?_sTm[1].replace(/·传家$/,''):'凡铁';var _sRows=['<div class="dm-row"><span class="dm-tag">猎魔人法印</span><span class="dm-tag">品阶：'+esc(_sTier)+'</span><span class="dm-tag">法印强度：+'+_sPow+'%</span>'+(_sFoc?'<span class="dm-tag">专精：'+esc(_sFoc)+'（威力+20% / 耗活力-10⚡）</span>':'<span class="dm-tag">五印通用共振</span>')+'</div>','<div class="dm-row"><strong>✨ 猎魔人五法印 · ⚡活力与🔴肾上腺素机制（战斗 V3.28.0）</strong><div style="font-size:10.5px;line-height:1.6;color:#d6e6f5;margin-top:3px;">• <b>🔥 伊格尼(60⚡)</b>：扇形群火灼烧 + 融甲35%(2T)，克冰/史莱姆/花灵。<br>• <b>🛡️ 昆恩(55⚡)</b>：护盾 + 免疫常规异常 + 碎盾爆发反震并击退失衡。<br>• <b>💨 阿尔德(50⚡)</b>：全敌念动震波、打断蓄力并挂【失衡2T】(受暴击率+25%)。<br>• <b>🟣 亚登(55⚡)</b>：3回合紫光法阵，压制幽魂/暗夜闪避归零并每回合脉冲减攻。<br>• <b>🧠 亚克席(60⚡)</b>：精神魅惑控敌(可令其倒戈攻击同伴)，并使我方下次剑击必暴！<br>• <b>⚡ 活力值 &amp; 🔴 肾上腺素</b>：法印 0 耗 MP，消耗独立活力(0–100，随甲重/学派/防御/褐枭回复)；剑击与闪避攒 0–3 点肾上腺素（每点剑伤&amp;法印+8%，活力不足可耗1点触发<b>愤怒掌控</b>代施法印，死斗致命伤触发<b>不死之身</b>免死回血）。</div></div>'];if(typeof openDetailModal==='function')openDetailModal(_oFin,_sRows.join(''));};
    }else{
      if(_oHdr.childNodes[0]&&_oHdr.childNodes[0].nodeType===3)_oHdr.childNodes[0].nodeValue='🛡️ 副手 / 盾牌';
      var _oIsRd=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(_oClean0),_oIsTw=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(_oClean0);
      var _oMul=_oIsRd?0.80:(_oIsTw?1.35:1.0);
      var _oBaseN=/【(?:圣遗|准圣遗)/.test(_oFin)?0:(/【狱/.test(_oFin)?6500:(/【(?:史诗|禁忌)/.test(_oFin)?4500:(/【魔导/.test(_oFin)?2200:(/【精铸/.test(_oFin)?1000:400))));
      var _oPool=_oBaseN?String(Math.round(_oBaseN*_oMul)):'∞';
      _oStat.textContent='挡伤池'+_oPool+' · '+_oDur+'%';
      _oVal.style.color='';_oVal.style.cursor='pointer';
      _oVal.onclick=function(ev){ev.stopPropagation();var _oClean=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();var _oTm=_oFin.match(/^【([^】]+)】/),_oTier=_oTm?_oTm[1].replace(/·传家$/,''):'凡铁';var _oRd=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(_oClean),_oTw=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(_oClean),_oShMul=_oRd?0.80:(_oTw?1.35:1.0);var _oShp=_oRd?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(_oTw?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');var _oBaseM=/圣遗|准圣遗/.test(_oTier)?0:(_oTier==='狱'?6500:(_oTier==='史诗'||_oTier==='禁忌'?4500:(_oTier==='魔导'?2200:(_oTier==='精铸'?1000:400))));var _oBp=_oBaseM?(Math.round(_oBaseM*_oShMul).toLocaleString()+' 点（基准'+_oBaseM.toLocaleString()+'×'+_oShMul+'）'):'∞（永不破损）';var _oSk=/圣遗|准圣遗/.test(_oTier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(_oTier==='狱'?'【盾技】熔炉焦盾震(24MP)':(_oTier==='史诗'||_oTier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(_oTier==='魔导'?'【盾技】星辉护盾墙(16MP)':(_oTier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));var _oRows=['<div class="dm-row"><span class="dm-tag">副手盾牌</span><span class="dm-tag">品阶：'+esc(_oTier)+'</span><span class="dm-tag">当前耐久：'+_oDur+'%</span></div>','<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.22.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_oShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_oBp+'</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_oSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>'];if(typeof openDetailModal==='function')openDetailModal(_oFin,_oRows.join(''));};
    }
  }else{
    if(_oHdr.childNodes[0]&&_oHdr.childNodes[0].nodeType===3)_oHdr.childNodes[0].nodeValue=/猎魔人/.test(lvStrG)?'✨ 副手 / 猎魔人法印':'🛡️ 副手 / 盾牌';
    var _oldOs=_oHdr.querySelector('.eld-gear-stat');if(_oldOs)_oldOs.remove();
    _oVal.textContent=/猎魔人/.test(lvStrG)?'无（可配五印徽记增幅猎魔人法印）':'无（单手兵器可配盾牌 · 猎魔人可配五印徽记）';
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
bCell.style.display='none';
var oldBS=bHdr.querySelector('.eld-gear-stat');if(oldBS)oldBS.remove();
var oldBD=bCell.querySelector('.eld-dur-bar');if(oldBD)oldBD.remove();
}else{
bCell.classList.remove('eld-b-locked');
bCell.style.display='';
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
var _ELD_FAITH_SECTS={
  '白荆棘正教':{ic:'✝️',col:'#fff1c2',bd:'#d4af37',bg:'rgba(46,38,18,.92)',tiers:{'-1':'叛道绝罚者','0':'凡俗信众','1':'虔诚护教者','2':'圣约执事','3':'白荆棘圣勋爵','4':'枢机圣议长','5':'尘世圣范·活圣者'}},
  '太古龙裔古誓':{ic:'🐉',col:'#d2eeff',bd:'#58a6dc',bg:'rgba(16,32,48,.92)',tiers:{'-1':'背誓叛龙','0':'龙誓初行者','1':'龙契行者','2':'古誓祭司','3':'星陨龙祝','4':'太古龙谕','5':'星龙圣贤'}},
  '暗夜绯月秘仪':{ic:'🌙',col:'#ebd6ff',bd:'#a368e8',bg:'rgba(32,16,48,.92)',tiers:{'-1':'背月弃徒','0':'夜行初徒','1':'绯月侍从','2':'暗夜秘司','3':'血月司铎','4':'永夜红衣','5':'绯月圣尊'}},
  '赤曜血典信徒':{ic:'🔥',col:'#ffc8cf',bd:'#e0485a',bg:'rgba(48,14,18,.92)',tiers:{'-1':'违契焚魂者','0':'灰烬初徒','1':'赤火执律','2':'狱典司官','3':'赤曜大祭','4':'炽渊圣裁','5':'赤曜法皇'}}
};
var _ELD_FAITH_THRESH=[0,100,350,800,1600,3000];
var _ELD_FAITH_STIPEND=[0,0,15,35,70,120];
function _eldCalcFaithInfo(st){
  var f=(st&&st.信仰&&typeof st.信仰==='object')?st.信仰:{};
  var sect=String(f.宗派||'无').trim()||'无';
  var pts=Math.max(0,parseInt(f.奉献值||0,10)||0);
  var rawLv=(f.奉献等级!==undefined&&f.奉献等级!==null&&f.奉献等级!=='')?parseInt(f.奉献等级,10):0;
  if(isNaN(rawLv))rawLv=0;
  var lv=rawLv;
  if(lv>=0){
    var byPts=0;for(var k=5;k>=1;k--){if(pts>=_ELD_FAITH_THRESH[k]){byPts=k;break;}}
    if(byPts>lv)lv=byPts;
  }
  lv=Math.max(-1,Math.min(5,lv));
  var meta=_ELD_FAITH_SECTS[sect]||null;
  var rankName=(sect==='无'||!meta)?'未入教':((meta.tiers&&meta.tiers[String(lv)])||'凡俗信众');
  var nextPts=(lv>=0&&lv<5)?_ELD_FAITH_THRESH[lv+1]:null;
  var stip=(lv>=0&&lv<=5)?_ELD_FAITH_STIPEND[lv]:0;
  return {sect:sect,lv:lv,pts:pts,rank:rankName,meta:meta,nextPts:nextPts,stipend:stip};
}
topWin.__eldFaithMeta={sects:_ELD_FAITH_SECTS,thresh:_ELD_FAITH_THRESH,stipend:_ELD_FAITH_STIPEND,calc:_eldCalcFaithInfo};
function _eldRenderFaithBadge(card){
  try{
    var tv=qOne(card,'eld-sp-tval');if(!tv)return;
    var st=(typeof getLatestStat==='function')?getLatestStat():null;
    var fi=_eldCalcFaithInfo(st);
    var key=fi.sect+'|'+fi.lv+'|'+fi.pts;
    var pill=tv.querySelector('.eld-faith-pill');
    if(pill&&pill.getAttribute('data-fk')===key)return;
    if(!pill){pill=doc.createElement('span');pill.className='eld-faith-pill';tv.appendChild(pill);}
    pill.setAttribute('data-fk',key);
    if(fi.sect==='无'||!fi.meta){
      pill.textContent='⛪ 未入教·圣殿教务';
      pill.style.cssText='background:rgba(28,24,18,.82);border:1px solid rgba(168,145,100,.42);color:#c2b089;opacity:.82;';
      pill.title='尚未宣誓入教 · 点击打开【⛪ 圣殿教务】宣誓入教、参与弥撒或查看三币换汇';
    }else if(fi.lv<0){
      pill.textContent='☠️ '+fi.rank+'(Lv.-1)';
      pill.style.cssText='background:rgba(68,12,16,.92);border:1px solid #ff5566;color:#ffccd2;font-weight:bold;';
      pill.title=fi.sect+' · 绝罚状态（需赴大圣堂/圣坛赎罪）· 点击打开【⛪ 圣殿教务】';
    }else{
      pill.textContent=fi.meta.ic+' '+fi.rank+'·Lv.'+fi.lv;
      pill.style.cssText='background:'+fi.meta.bg+';border:1px solid '+fi.meta.bd+';color:'+fi.meta.col+';font-weight:bold;';
      pill.title=fi.sect+'｜奉献等级 Lv.'+fi.lv+'（奉献值 '+fi.pts+(fi.nextPts?('/'+fi.nextPts):'·满阶')+'）｜点击打开【⛪ 圣殿教务】';
    }
    pill.onclick=function(ev){ev.stopPropagation();if(topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal('church','');};
  }catch(e){}
}
function _eldValidCustomNameCore(n){
  var s=String(n||'').trim().replace(/^[「『【（(\s*`'"]+|['"`*」』】）)\s]+$/g,'').trim();
  if(!s||s.length>16)return '';
  if(/^(?:无|暂无|空|未填写|留空|沿用人设卡|沿用|主角|旅者|玩家|未命名|默认|未知|待定|匿名|自定义)$/i.test(s))return '';
  if(/(?:格式|示例|模板|占位|待填|填写|输入|省略|说明|规则|字段|标签|状态栏|变量|面板|输出|人设卡|http|script|style|<|>|\[|\]|\{|\}|\.\.|…{2,}|·{3,}|_{2,}|-{3,}|={2,})/i.test(s))return '';
  if(/^[.\s·•\-_=~…*#：:，,。！？!?;；/\\|｜]+$/.test(s)||/^[.\s·•\-_=~…]{2,}/.test(s))return '';
  return s;
}
function _eldSyncCharName(){
  try{
    var ctx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
    var cid=(ctx&&ctx.chatId)?String(ctx.chatId):'';
    var personaNm=(ctx&&ctx.name1)?String(ctx.name1).trim():'';
    var st=(typeof getLatestStat==='function')?getLatestStat():null;
    var npcMap={};
    if(st){
      ['伴侣','队友','仆从','奴隶','坐骑','亲眷','在场人物'].forEach(function(k){
        var arr=st[k];
        if(typeof arr==='string'&&arr&&arr!=='无'&&arr!=='空')arr=arr.split(/[;；、,，]/);
        if(!Array.isArray(arr))return;
        arr.forEach(function(it){
          var nm=String(it||'').split('{')[0].replace(/（[^）]*）|\([^)]*\)|【[^】]*】/g,'').trim();
          if(nm&&nm.length>=2&&nm.length<=16)npcMap[nm]=1;
        });
      });
    }
    function _okCoreName(v,strictExplicit){
      var s=_eldValidCustomNameCore(v);
      if(!s)return '';
      if(!strictExplicit&&npcMap[s]&&s!==personaNm)return '';
      return s;
    }
    if(topWin.__eldCharName&&(!_okCoreName(topWin.__eldCharName,false)||!topWin.__eldCharNameChat||(cid&&topWin.__eldCharNameChat!==cid)))topWin.__eldCharName='';
    if(topWin.localStorage){
      _eldLsDel('eld_char_name_last');
      if(cid){
        _eldLsDel('eld_char_name_'+cid);
        ['eld_char_name_v2_'+cid,'eld_player_name_'+cid].forEach(function(k0){
          var rv=_eldLsGet(k0);
          if(rv&&!_okCoreName(rv,true))_eldLsDel(k0);
        });
      }
    }
    if(st){
      var mn=_eldValidCustomNameCore(st.姓名||st.名称||st.名字||st.旅者姓名||'');
      if(mn){
        topWin.__eldCharName=mn;topWin.__eldCharNameChat=cid;
        if(cid&&topWin.localStorage)_eldLsSet('eld_char_name_v2_'+cid,mn);
        return mn;
      }
    }
    if(cid&&topWin.localStorage){
      var cached=_okCoreName(_eldLsGet('eld_char_name_v2_'+cid),true)||_okCoreName(_eldLsGet('eld_player_name_'+cid),true);
      if(cached){topWin.__eldCharName=cached;topWin.__eldCharNameChat=cid;return cached;}
    }
    if(ctx&&Array.isArray(ctx.chat)){
      var lim=Math.min(ctx.chat.length,4);
      for(var i=0;i<lim;i++){
        var cm=ctx.chat[i];
        var mt=String((cm&&cm.mes)||'');
        if(!mt)continue;
        if(i===0&&(mt.indexOf('[降临铭刻]')!==-1||mt.indexOf('旅 人 登 记')!==-1||mt.indexOf('<iframe')!==-1))continue;
        var clean=mt.replace(/<(script|style|UpdateVariable)[\s\S]*?<\/\1>/gi,'').replace(/\[(StatusPanel|BattleStart)\][\s\S]*?\[\/\1\]/gi,'').replace(/```[\s\S]*?```/g,'').replace(/<[^>]+>/g,' ');
        var isArchBlock=/【旅者初始档案|【纯灵体伪附身开局|旅者降临铭刻/.test(clean);
        var nameRe=isArchBlock
          ?(/(?:^|\n)\s*[-•*·]?\s*(?:旅者姓名|玩家姓名|姓名\/称号|灵体姓名\/称号)[：:]\s*([^\n\r｜|\/，,；;（(【\[]{1,16})/)
          :(/(?:^|\n)\s*[-•*·]?\s*(?:旅者姓名|玩家姓名)[：:]\s*([^\n\r｜|\/，,；;（(【\[]{1,16})/);
        var mm=clean.match(nameRe);
        if(mm){
          var fn=_okCoreName(mm[1],false);
          if(fn){
            topWin.__eldCharName=fn;topWin.__eldCharNameChat=cid;
            if(cid&&topWin.localStorage)_eldLsSet('eld_char_name_v2_'+cid,fn);
            return fn;
          }
        }
      }
    }
  }catch(e){}
  return '';
}
setTimeout(_eldSyncCharName,200);
topWin.__eldWxFx=(function(){
  var K='eld_wx_fx';
  function isOn(){try{return _eldLsGet(K)!=='0';}catch(e){return true;}}
  function apply(){doc.body.classList.toggle('eld-wx-off',!isOn());}
  function set(on){try{_eldLsSet(K,on?'1':'0');}catch(e){}apply();}
  apply();
  return {isOn:isOn,set:set,apply:apply};
})();
topWin.__eldProseTypo=(function(){
  var KF='eld_prose_fs',KL='eld_prose_lh',KD='eld_prose_dc';
  function get(){
    try{
      var fs=parseFloat(_eldLsGet(KF)||'0')||0;
      var lh=parseFloat(_eldLsGet(KL)||'0')||0;
      var dc=_eldLsGet(KD)==='1';
      return {fs:fs,lh:lh,dropcap:dc};
    }catch(e){return {fs:0,lh:0,dropcap:false};}
  }
  function apply(){
    var g=get(),r=doc.documentElement;
    if(r){
      if(g.fs>=12&&g.fs<=20)r.style.setProperty('--eld-prose-fs',g.fs+'px');
      else r.style.removeProperty('--eld-prose-fs');
      if(g.lh>=1.45&&g.lh<=2.25)r.style.setProperty('--eld-prose-lh',String(g.lh));
      else r.style.removeProperty('--eld-prose-lh');
    }
    doc.body.classList.toggle('eld-prose-dropcap',!!g.dropcap);
  }
  function set(o){
    try{
      if(o.fs!==undefined){if(o.fs)_eldLsSet(KF,String(o.fs));else _eldLsDel(KF);}
      if(o.lh!==undefined){if(o.lh)_eldLsSet(KL,String(o.lh));else _eldLsDel(KL);}
      if(o.dropcap!==undefined)_eldLsSet(KD,o.dropcap?'1':'0');
    }catch(e){}
    apply();
  }
  apply();
  return {get:get,set:set,apply:apply};
})();
function _eldIsCompactMode(){try{return _eldLsGet('eld_sp_compact')==='1';}catch(e){return false;}}
function _eldApplyCompactMode(){
  var on=_eldIsCompactMode();
  doc.body.classList.toggle('eld-sp-compact',on);
  doc.querySelectorAll('.eld-sp-cmp-btn').forEach(function(b){
    b.classList.toggle('is-cmp',on);
    b.textContent=on?'📜 全览':'⚡ 精简';
    b.title=on?'当前为极简状态栏（点击展开完整面板）':'当前为完整状态栏（点击切换极简模式）';
  });
}
function _eldEnhanceCompactAndRep(card){
  try{
    var hd=qOne(card,'eld-sp-hd');
    if(hd&&!hd.querySelector('.eld-sp-cmp-btn')){
      var cb=doc.createElement('span');
      cb.className='eld-sp-cmp-btn'+(_eldIsCompactMode()?' is-cmp':'');
      cb.textContent=_eldIsCompactMode()?'📜 全览':'⚡ 精简';
      cb.title='切换极简/完整状态栏视图';
      cb.onclick=function(ev){
        ev.stopPropagation();
        try{_eldLsSet('eld_sp_compact',_eldIsCompactMode()?'0':'1');}catch(e){}
        _eldApplyCompactMode();
        if(topWin.__eldToast)topWin.__eldToast(_eldIsCompactMode()?'⚡ 状态栏已切换为极简模式':'📜 状态栏已展开为完整模式');
      };
      var br=qOne(hd,'eld-sp-brand');
      if(br&&br.nextSibling)hd.insertBefore(cb,br.nextSibling);
      else hd.appendChild(cb);
    }
    _eldApplyCompactMode();
    var info=qOne(card,'eld-sp-info');
    if(info){
      var divs=info.querySelectorAll(':scope > div');
      for(var i=0;i<divs.length;i++){
        var kEl=qOne(divs[i],'eld-k'),vEl=qOne(divs[i],'eld-v');
        if(kEl&&vEl&&/声望/.test(kEl.textContent||'')){
          var rawR=vEl.getAttribute('data-rraw')||vEl.textContent.trim();
          if(vEl.getAttribute('data-rdone')===rawR)break;
          vEl.setAttribute('data-rraw',rawR);vEl.setAttribute('data-rdone',rawR);
          var segs=rawR.split(/[｜|]/).map(function(x){return x.trim();}).filter(Boolean);
          if(segs.length>=3){
            var fIc={'人族':'👑','龙族':'🐉','魔族':'🌙','商界':'⚖️','炼狱':'🔥'};
            vEl.innerHTML='<span class="eld-rep-pills">'+segs.map(function(sg){
              var mm=sg.match(/^([^\d\-+\s]+)\s*([\-+]?\d+)/);
              if(!mm)return '<span class="eld-rep-p">'+esc(sg)+'</span>';
              var fn=mm[1],fv=parseInt(mm[2],10)||0;
              var cls=fv>=60?'r-hi':(fv>=20?'r-ok':(fv<=-60?'r-bad':(fv<=-20?'r-cool':'')));
              var tier=fv>=60?'崇敬':(fv>=20?'友善':(fv<=-60?'敌对':(fv<=-20?'冷淡':'中立')));
              return '<span class="eld-rep-p '+cls+'" title="'+esc(fn)+'声望 '+fv+'（'+tier+'）｜≥20友善 · ≥60崇敬 · ≤-20冷淡 · ≤-60敌对">'+(fIc[fn]||'')+esc(fn)+' <b>'+(fv>0?'+':'')+fv+'</b></span>';
            }).join('')+'</span>';
          }
          break;
        }
      }
    }
  }catch(e){}
}
function _eldLookupSpeakerFavor(spk,canon){
  try{
    var st=(typeof getLatestStat==='function')?getLatestStat():null;
    var names=[spk,canon].map(function(n){return n?_eldT2S(String(n).trim()):'';}).filter(function(n,i,a){return n&&a.indexOf(n)===i;});
    if(!names.length)return null;
    if(st){
      var slots=[['伴侣','fv-mate'],['队友','fv-ally'],['灵体','fv-ally'],['亲眷','fv-mate'],['仆从',''],['奴隶',''],['坐骑',''],['在场人物','']];
      var splitTop=function(str){
        var out=[],buf='',dp=0,dc=0;
        for(var i=0;i<str.length;i++){
          var ch=str.charAt(i);
          if(ch==='('||ch==='（')dp++;else if(ch===')'||ch==='）')dp=Math.max(0,dp-1);
          else if(ch==='{')dc++;else if(ch==='}')dc=Math.max(0,dc-1);
          if(dp===0&&dc===0&&(ch==='、'||ch==='；'||ch===';'||ch==='，'||ch===','||ch==='｜'||ch==='|')){if(buf.trim())out.push(buf.trim());buf='';}
          else buf+=ch;
        }
        if(buf.trim())out.push(buf.trim());
        return out;
      };
      var hitExact=null,hitLoose=null;
      for(var si=0;si<slots.length;si++){
        var rawSlot=st[slots[si][0]];
        var arr=Array.isArray(rawSlot)?rawSlot:(typeof rawSlot==='string'&&rawSlot.trim()&&!/^(?:无|暂无|空|无人)$/.test(rawSlot.trim())?splitTop(rawSlot):null);
        if(!arr||!arr.length)continue;
        for(var j=0;j<arr.length;j++){
          var item=_eldT2S(String(arr[j]||'').trim());
          if(!item)continue;
          var head=item.split(/[{（(|｜·:：]/)[0].replace(/^[▸►👤🌹⚔️🏛️⛓️🐎🦇🌙💀🐾✨⚙️😈🕊️\s]+/,'').trim();
          var headCanon=(typeof _ELD_PORTRAIT_ALIAS==='object'&&_ELD_PORTRAIT_ALIAS&&_ELD_PORTRAIT_ALIAS[head])||head;
          var isExact=names.some(function(nm){return head===nm||headCanon===nm;});
          var isLoose=!isExact&&names.some(function(nm){return item.indexOf(nm)!==-1;});
          if(!isExact&&!isLoose)continue;
          var fm=item.match(/(?:好感(?:度|值)?|亲密(?:度)?|羁绊)\s*[:：]?\s*(-?\d+)/);
          if(fm){
            var res={v:parseInt(fm[1],10),cls:slots[si][1]};
            if(isExact)return res;
            if(!hitLoose)hitLoose=res;
          }
        }
      }
      if(hitExact)return hitExact;
      if(hitLoose)return hitLoose;
    }
    if(topWin.__eldAcq&&typeof topWin.__eldAcq.getAll==='function'){
      var all=topWin.__eldAcq.getAll()||{};
      for(var k=0;k<names.length;k++){
        if(all[names[k]]&&all[names[k]].aff!=null)return {v:parseInt(all[names[k]].aff,10),cls:''};
      }
    }
  }catch(e){}
  return null;
}
function _eldSyncVnFavorBadges(rootEl){
  try{
    var host=rootEl||doc.getElementById('chat');
    if(!host||!host.querySelectorAll)return;
    var boxes=host.querySelectorAll('.eld-vn-box');
    for(var i=0;i<boxes.length;i++){
      var bx=boxes[i];
      var nmEl=bx.querySelector('.eld-vn-nm');
      var spk=bx.getAttribute('data-vn-spk')||(nmEl?nmEl.textContent.trim():'');
      if(!spk)continue;
      var spkS=_eldT2S(spk);
      var canon=bx.getAttribute('data-vn-canon')||((typeof _ELD_PORTRAIT_ALIAS==='object'&&_ELD_PORTRAIT_ALIAS&&(_ELD_PORTRAIT_ALIAS[spkS]||_ELD_PORTRAIT_ALIAS[spk]))||spkS);
      var fvO=_eldLookupSpeakerFavor(spk,canon);
      var favEl=bx.querySelector('.eld-vn-fav');
      if(!fvO)continue;
      var wantTxt='♥ '+fvO.v,wantCls='eld-vn-fav'+(fvO.cls?(' '+fvO.cls):''),wantTitle='当前好感度 '+fvO.v;
      if(favEl){
        if(favEl.textContent!==wantTxt)favEl.textContent=wantTxt;
        if(favEl.className!==wantCls)favEl.className=wantCls;
        if(favEl.title!==wantTitle)favEl.title=wantTitle;
      }else{
        var hd=bx.querySelector('.eld-vn-hd');
        if(hd){
          var sp=doc.createElement('span');
          sp.className=wantCls;sp.title=wantTitle;sp.textContent=wantTxt;
          var tag=hd.querySelector('.eld-vn-tag');
          if(tag&&tag.nextSibling)hd.insertBefore(sp,tag.nextSibling);
          else hd.appendChild(sp);
        }
      }
    }
  }catch(e){}
}
topWin.__eldSyncVnFavorBadges=_eldSyncVnFavorBadges;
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
[/铁皮硬化药剂/,'🛡️ 战术魔药','战中饮用立即凝结 25% 最大生命值厚实岩肤护盾（战斗V3.22.0实算）。'],
[/圣光解咒露/,'✨ 净化魔药','战中饮用回复 40 HP 并一键清除毒/血/燃/寒/晕/迟缓/抑愈（战斗V3.22.0实算）。'],
[/龙息抗性合剂/,'🐉 抗性魔药','整场战斗对龙息及巨龙吐息伤害减免 25%（战斗V3.22.0实算）。'],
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
[/燕子魔药/,'🧪 猎魔人魔药（毒性+20%）','战中立回 22% 生命，随后 4 回合每回合额外再生 10% 生命。'],
[/雷霆魔药/,'🧪 猎魔人魔药（毒性+25%）','整场战斗剑术伤害 +30%、暴击率 +15%。'],
[/褐枭魔药/,'🧪 猎魔人魔药（毒性+20%）','立即回复 +40 ⚡活力，整场战斗每回合额外回复 +25 活力。'],
[/白蜂蜜魔药/,'🧪 猎魔清毒剂','立即清零全部魔药毒性并恢复 25% 生命（同步清空魔药增益）。'],
[/高等猎魔剑油|猎魔剑油/,'🗡️ 猎魔剑油（0毒性）','涂抹双剑后整场对魔物/血族/不死/魔族/真龙/梦魇伤害 +25% 并附流血。'],
[/猎魔人|猎魔徽|白狼宗师|狩魔大师|银狼猎魔|血猎|夜哨|狩魔人|绯月狩王/,'🐺 猎魔人徽记','青草银血试炼猎魔凭证：主手钢/银双剑 0 回合切换不占副手，副手法印耗⚡活力施放五印，并免除血奴感染。'],
[/黎明断誓|蚀月银牙|逐星之羽|星陨残卷|裂穹残脊/,'🌟 太古星辉遗兵','【准圣遗】级太古神兵（武器×2.1 / 永不磨损），附带独一无二的星辉战技。'],
[/蚯蚓面团|海虾磷光饵|月露星粉诱饵|深海魔晶秘饵|海渊龙涎圣饵/,'🪱 垂钓秘饵','用于交互垂钓台提升贵重鱼咬钩率与惊喜奇物爆率，并缩短单竿耗时。'],
[/星液蒸馏纯露/,'🌌 界隙湖特产','高阶炼金绝佳溶剂（提纯魔药/经验药水）；亦可直饮立即恢复 90 魔力，附带 1 小时【以太微醺】。'],
[/倒生玻璃柳风铃/,'🔔 界隙湖特产','界隙天坠湖悬崖透明柳枝编成的晶质风铃，自带轻度魔力波动预警，系于营帐可防夜袭。'],
[/护角油|山茶木护角/,'🦌 雾隐鹿谷特产','苔藓茸角工坊榨制的温润护理油，为鹿裔擦拭鹿角/茸角可大幅增进亲昵好感。'],
[/灵泉花露酒|灵泉甘露草药茶/,'🌿 雾隐鹿谷特产','雾隐鹿谷灵泉酿制的清甜花茶/花露，饮用舒缓疲劳并回复少量魔力。'],
[/祝圣驱魔圣水/,'✝️ 教廷圣物消耗品','教廷大圣堂祝圣圣水：对魔族/血族/亡灵破防并净化中低阶暗影诅咒。'],
[/晨曦白百合急救圣油/,'✝️ 教廷圣物消耗品','白荆棘教廷高阶疗愈圣油：迅速抚平重伤、清除剧毒并回复 50% 生命与魔力。'],
[/白荆棘圣约圣遗匣/,'👑 教廷镇库秘宝','奉献 Lv.5 尘世圣范专属圣物：可于星辉附魔台 100% 赋予顶阶神圣铭文，亦为教廷最高信物。'],
[/破幻星镜佩饰/,'🪞 维涅齐亚星纹饰品','星纹琉璃秘制佩饰：大幅抵御幻术魅惑与精神暗示，识破假面与潜行伪装。'],
[/黑曜传送星门|跨界空间锚定阵/,'🔥 跨界空间奇物','Lv.30+ 双三阶大师耗极稀材铸造的炽渊炼狱空间锚点，可开启往返里世界炽渊炼狱的稳定星门。']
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
{re:/裂界真伤/,n:'⚡裂界真伤',t:'稀有真伤词条',d:'平衡真伤机制（战斗 V3.22.0）：将攻击总伤害的 25% 转化为无视防具减伤与敌方护盾的紫金真实伤害（真伤不吃暴击翻倍，仍受跨 10 级反无双红线锁 1 伤约束）；其余 75% 走常规结算。'},
{re:/嗜血饮刃/,n:'嗜血饮刃',t:'武器被动',d:'普攻与单体战技自带 12% 生命偷取，对已挂【流血】目标偷取翻倍至 24%（战斗 V3.22.0 实算）。'},
{re:/反震壁垒/,n:'反震壁垒',t:'盾牌专属',d:'持盾格挡或弹反成功时，额外反震攻击者 18% 本次伤害并削弱其下次攻势（战斗 V3.22.0 实算）。'},
{re:/协奏共鸣/,n:'协奏共鸣',t:'副手专属',d:'副手短刃/轻弩/法器连携追击威力额外 +25%，副手铭文触发元素/毒血异常概率翻倍（战斗 V3.22.0 实算）。'},
{re:/疾步迅影/,n:'疾步迅影',t:'防具铭文',d:'常驻闪避 +8%、开战潜行先手 +12%、重甲潜行惩罚降至 -5%，赋予【防具】迅影步法(10MP)（战斗 V3.22.0 实算）。'},
{re:/魔导汲盾/,n:'魔导汲盾',t:'防具铭文',d:'每受击 1 次回复 4% 最大魔力，受魔法/元素直伤时额外生成 8% 最大生命护盾（战斗 V3.22.0 实算）。'},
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
{re:/命运双骰/,k:'幸运与奇策专长',n:'【专长】命运双骰',fx:'战斗中的暴击、闪避、控场判定及工坊造物掷骰，在后台执行两次掷骰取更优值（DND 幸运；总闪避最终生效上限硬封顶 75%，不可叠至 100% 免疫）。',src:'绷带占卜精灵菲尔“真·大吉卦”奇遇，或魔族行商妮可拉盲盒低概率淘出。'},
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
var isApt=/【资质】/.test(s)||(hit&&String(hit.k||'').indexOf('先天资质')===0);
var rows=[];
if(hit){
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.22.0实时实算'))+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.22.0实算）</strong>'
+'<div style="font-size:10px;color:'+(matched?'#9be0a8':'#d9b56c')+';margin:2px 0 4px;">'+(isUnauth?'当前尚未认证职业（以下专精暂灰显，认证对应职业后立即激活！）':(matched?('✅ 当前【'+esc(jbRaw)+'】已契合本族专精，加成生效中！'):('当前【'+esc(jbRaw)+'】非本族专精职业（无负面惩罚，专精项暂未激活）')))+'</div>'
+listHtml+'</div>');
}
rows.push('<div class="dm-row" style="font-size:10px;color:#a6956c;">提示：认证【圣·XX】圣职同样继承基础职业的种族专精加成；点击状态栏「专长」可查全部资质与专长获取途径。</div>');
openDetailModal('🧬 种族详情 · '+(hit?hit.t:rc),rows.join(''));
}
function showFeatGuide(){
var aptsClassic=APT_FEAT_INFO.filter(function(x){return x.k==='先天资质';});
var aptsQuirk=APT_FEAT_INFO.filter(function(x){return x.k==='先天资质·奇诡异禀';});
var grps=['盾体与武斗专长','暴击与连击专长','奥术与元素专长','幸运与奇策专长','奇技与双持专长'];
var bloods=APT_FEAT_INFO.filter(function(x){return x.k.indexOf('不占')!==-1;});
var totApt=aptsClassic.length+aptsQuirk.length;
var totFeat=grps.reduce(function(acc,gn){return acc+APT_FEAT_INFO.filter(function(x){return x.k===gn;}).length;},0);
var rows=[];
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则（'+totApt+' 资质 · '+totFeat+' 专长）</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，含 6 大正统与 7 大正负共存「奇诡异禀」双刃剑资质，亦可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.22.0 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
rows.push('<div class="dm-row"><strong>🌟 正统先天资质（'+aptsClassic.length+' 项 · 含奇遇重塑）</strong>'+aptsClassic.map(function(a){
return '<div class="dm-ench-li"><b style="color:#ffe699;">'+esc(a.n)+'</b><div>'+esc(a.fx)+'</div><div style="color:#a6956c;font-size:9.5px;">📍 '+esc(a.src)+'</div></div>';
}).join('')+'</div>');
if(aptsQuirk.length){
rows.push('<div class="dm-row" style="border-color:#7a4f9e;"><strong>🎭 奇诡异禀资质 · 正负双刃剑（'+aptsQuirk.length+' 项）</strong>'+aptsQuirk.map(function(a){
return '<div class="dm-ench-li" style="border-left-color:#b884e6;"><b style="color:#e6c2ff;">'+esc(a.n)+'</b><div>'+esc(a.fx)+'</div><div style="color:#a6956c;font-size:9.5px;">📍 '+esc(a.src)+'</div></div>';
}).join('')+'</div>');
}
grps.forEach(function(gn){
var arr=APT_FEAT_INFO.filter(function(x){return x.k===gn;});
if(!arr.length)return;
rows.push('<div class="dm-row"><strong>⚔️ '+esc(gn)+'（'+arr.length+' 项）</strong>'+arr.map(function(f){
return '<div class="dm-ench-li"><b style="color:#a8ebd8;">'+esc(f.n)+'</b><div>'+esc(f.fx)+'</div><div style="color:#a6956c;font-size:9.5px;">📍 '+esc(f.src)+'</div></div>';
}).join('')+'</div>');
});
if(bloods.length){
rows.push('<div class="dm-row" style="border-color:#9e3d32;"><strong>🔥 种族固有血脉特性（'+bloods.length+' 项 · 不占专长槽）</strong>'+bloods.map(function(b){
return '<div class="dm-ench-li" style="border-left-color:#e06658;"><b style="color:#ffb4a8;">'+esc(b.n)+'</b><div>'+esc(b.fx)+'</div><div style="color:#a6956c;font-size:9.5px;">📍 '+esc(b.src)+'</div></div>';
}).join('')+'</div>');
}
openDetailModal('✦ 资质与战斗专长 · 获取图鉴（'+totApt+'资质/'+totFeat+'专长）',rows.join(''));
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
dk_form:['🐉 龙血局部显化（战斗 V3.22.0 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.22.0 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.22.0 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
};
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V8.0.0 / 战斗 V3.22.0）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V8.0.0 / 战斗 V3.22.0）',[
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
  rows.push('<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.22.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_shShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_shBp+'</b>｜当前耐久：<b>'+durInf.dur+'%</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_shSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>');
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
function _eldProfSig(cid){
  var s='';try{s=String(_eldLsGet('eld_sk_prof_v1_'+(cid||'def'))||'');}catch(e){}
  var h=2166136261>>>0;
  for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}
  return s.length+':'+h.toString(36);
}
function _eldSkillProfMeta(skName,tp,mp,ownerKey,lvCtx){
  var th=mp<=12?[5,15,30,50]:(mp<=35?[4,10,20,35]:[2,6,12,20]);
  var cid='def';try{var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(cx&&cx.chatId)cid=String(cx.chatId);}catch(e){}
  var store={};try{store=JSON.parse(_eldLsGet('eld_sk_prof_v1_'+cid)||'{}')||{};}catch(e){}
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
  var prevTh=tier>0?th[tier-1]:0;
  var nextNeed=tier<4?th[tier]:th[3];
  var span=Math.max(1,nextNeed-prevTh);
  var stagePct=tier>=4?100:Math.min(100,Math.max(0,Math.round((cnt-prevTh)*100/span)));
  var pct=tier>=4?100:Math.min(100,Math.round(cnt*100/Math.max(1,nextNeed)));
  var shorts=['初学','娴熟','精通','化境','✦极意'];
  var nextShorts=['娴熟','精通','化境','✦极意','圆满'];
  return {owner:(oKey==='__PLAYER__'?'主角独立记录':(oKey+' 独立记录')),tier:tier,cnt:cnt,prevTh:prevTh,next:nextNeed,pct:pct,stagePct:stagePct,th:th,name:names[tier],curShort:shorts[tier],nextShort:nextShorts[tier],shorts:shorts,dmg:dmgs[tier],mp:mps[tier],mut:mutDesc,effMp:Math.max(1,Math.round(mp*[1,0.85,0.75,0.80,0.95][tier]))};
}
function _eldParseSkBasic(raw){
  var s=_eldT2S(String(raw||'')).trim(),mt=s.match(/【([^】]+)】/),tp=mt?mt[1]:'通用';
  var mm=s.match(/[（(\[【][^）)\]】]*?(\d+)\s*(?:MP|魔力|蓝)[^）)\]】]*?[）)\]】]/i)||s.match(/(\d+)\s*(?:MP|魔力)/i);
  var mp=mm?parseInt(mm[1],10):(/奥义|大魔法/.test(tp)?60:/圣技|龙息/.test(tp)?18:/战技|龙技|魔法|咒术|神术|武器|防具|马铠|魔皇技|狱血技/.test(tp)?12:6);
  var pureNm=s.replace(/^[\s*•·-]*【[^】]+】/,'').replace(/[（(\[【][^）)\]】]*(?:MP|魔力|蓝|熟练|使用\d+次|初学|娴熟|精通|化境|极意)[^）)\]】]*[）)\]】]/gi,'').replace(/\s*\d+\s*(?:MP|魔力|蓝)\s*/gi,'').trim()||s;
  return {s:s,tp:tp,mp:mp,mm:mm,pureNm:pureNm};
}
function _eldRenderProfGauge(pf,compact){
  var t=Math.max(0,Math.min(4,pf.tier|0));
  var fillW=t>=4?100:(pf.cnt>pf.prevTh?Math.max(6,pf.stagePct):0);
  var numStr=t>=4?(compact?'MAX':(pf.cnt+'次·圆满')):(pf.cnt+'/'+pf.next);
  var cls=(compact?'eld-sk-pf-mini':'eld-pf-gauge')+' pf-t'+t;
  return '<div class="'+cls+'">'
    +'<span class="eld-pf-lbl cur">'+esc(pf.curShort)+'</span>'
    +'<div class="eld-pf-track"><div class="eld-pf-fill" style="width:'+fillW+'%;"></div></div>'
    +'<span class="eld-pf-lbl nxt">'+esc(pf.nextShort)+'</span>'
    +'<span class="eld-pf-num">'+esc(numStr)+'</span>'
    +'</div>';
}
var _ELD_TRUE_DRAGON_ROSTER={
  '艾丝特尔':'辉金霜焰龙裔','艾斯特尔':'辉金霜焰龙裔','法芙娜':'辉金霜焰龙裔',
  '菲菈·贝薇娅':'深渊堕落魔龙','菲菈':'深渊堕落魔龙','诺克蒂娅':'深渊堕落魔龙',
  '娜娜':'雷炎熔穹双脉',
  '米娅':'霜雪白龙裔','伊瑟琳':'霜雪白龙裔','露米娜':'霜雪白龙裔','露丝卡':'霜雪白龙裔','雪莉':'霜雪白龙裔','莉薇娅':'霜雪白龙裔',
  '卡琳娜':'暗雷黑龙裔','布伦希尔德':'暗雷黑龙裔',
  '阿斯塔莉亚':'炽焰红龙裔','艾拉丝':'炽焰红龙裔','绯莉娅':'炽焰红龙裔','索兰雅':'炽焰红龙裔','瓦莱丽亚':'炽焰红龙裔','芙蕾丝':'炽焰红龙裔','奥蕾莉丝·蒂娜':'炽焰红龙裔','蕾吉娜':'炽焰红龙裔'
};
function _eldDragonRosterRace(nameStr){
  var nm=_eldT2S(String(nameStr||'')).replace(/[（(][^）)]*[）)]/g,'').replace(/^[▸►\s]+/,'').trim();
  if(!nm)return '';
  if(_ELD_TRUE_DRAGON_ROSTER[nm])return _ELD_TRUE_DRAGON_ROSTER[nm];
  var base=nm.split(/[·•]/)[0].trim();
  return _ELD_TRUE_DRAGON_ROSTER[base]||'';
}
function _eldIsTrueDragon(raceStr,nameStr){
  var raw=_eldT2S(String(raceStr||''));
  if(/亚龙|飞龙|地行龙|龙之子|半龙人/.test(raw))return false;
  var s=raw.replace(/圣?·?龙骑士|龙骑|驭龙|驯龙手?|屠龙|弑龙|灭龙|龙枪|龙锋|龙血/g,'').trim();
  if(/龙/.test(s))return true;
  return !!(nameStr&&_eldDragonRosterRace(nameStr));
}
function _eldDragonDualKind(s){
  var t=_eldT2S(String(s||''));
  if(/极夜|冰雷/.test(t))return 'icethunder';
  if(/雷炎/.test(t))return 'firethunder';
  if(/霜焰|霜烬|红白|辉金|双生/.test(t))return 'fireice';
  return '';
}
function _eldDragonScaleMit(lv){var n=Number(lv)||1;return n>=50?0.82:n>=30?0.75:n>=15?0.60:n>=5?0.45:0.25;}
function _eldDragonClawMult(lv){var n=Number(lv)||1;return n>=50?2.1:n>=30?1.8:n>=15?1.5:n>=5?1.25:1.0;}
function _eldGetDragonFormPack(lv,raceStr,nameStr){
  var n=Math.max(1,parseInt(lv,10)||1);
  var rFall=_eldDragonRosterRace(nameStr);
  var s=_eldT2S(String(raceStr||'')+' '+rFall+' '+String(nameStr||'')),dk=_eldDragonDualKind(s);
  var lineage='炽焰红龙脉',all=[];
  if(/堕落魔龙/.test(s)){
    lineage='深渊堕落魔龙';
    all=[[1,'【龙技】深渊噬血爪(10MP)'],[5,'【龙息】深渊黑焰息(26MP·群)'],[15,'【咒术】深渊重力碾压(28MP)'],[25,'【奥义】灭世魔龙天灾(85MP·群)']];
  }else if(dk==='icethunder'){
    lineage='极夜冰雷双脉';
    all=[[1,'【龙技】冰雷瞬爪袭(10MP)'],[5,'【龙息】极夜超导息(24MP·群)'],[15,'【龙技】暗冰风暴翼(22MP·群)'],[25,'【奥义】极夜永冻雷域(80MP·群)']];
  }else if(dk==='firethunder'){
    lineage='雷炎熔穹双脉';
    all=[[1,'【龙技】熔雷裂地爪(10MP)'],[5,'【龙息】雷炎超载息(24MP·群)'],[15,'【龙技】熔穹雷翼俯冲(22MP)'],[25,'【奥义】灭世熔雷天罚(80MP·群)']];
  }else if(dk==='fireice'){
    lineage='辉金霜焰双脉';
    all=[[1,'【龙技】霜焰双爪突(10MP)'],[5,'【龙息】霜焰融爆息(22MP·群)'],[15,'【龙技】霜焰守护壁(18MP)'],[25,'【奥义】晨曦霜焰天坠(78MP·群)']];
  }else if(/白龙|银龙|霜雪/.test(s)&&!/红龙|炽焰/.test(s)){
    lineage='霜雪白龙脉';
    all=[[1,'【龙技】霜爪撕裂(8MP)'],[5,'【龙息】寒霜冰息(18MP·群)'],[15,'【龙技】冰晶翼风暴(22MP·群)'],[25,'【奥义】绝对零度冰息(68MP·群)']];
  }else if(/黑龙|暗雷/.test(s)){
    lineage='暗雷黑龙脉';
    all=[[1,'【龙技】雷牙猛扑(8MP)'],[5,'【龙息】暗雷震荡息(18MP·群)'],[15,'【龙技】雷霆裂地爪(22MP)'],[25,'【奥义】紫电雷狱咆哮(70MP·群)']];
  }else{
    lineage='炽焰红龙脉';
    all=[[1,'【龙技】灼爪扑袭(8MP)'],[5,'【龙息】炽焰龙息(18MP·群)'],[15,'【龙技】爆炎俯冲爪(22MP)'],[25,'【奥义】炼狱红莲龙息(72MP·群)']];
  }
  var unlocked=[],locked=[];
  for(var i=0;i<all.length;i++){if(n>=all[i][0])unlocked.push(all[i][1]);else locked.push('Lv.'+all[i][0]+' '+all[i][1].replace(/^【[^】]+】/,''));}
  return {lv:n,lineage:lineage,scalePct:Math.round(_eldDragonScaleMit(n)*100),clawMult:_eldDragonClawMult(n),skills:unlocked,locked:locked};
}
function _eldDragonEstNum(lv,jobStr,tp,mp,multNum,isShield,pfTier){
  var n=Math.max(1,parseInt(lv,10)||1);
  var rawJ=_eldT2S(String(jobStr||'')).replace(/[（(][^）)]*[）)]/g,'');
  var jm=rawJ.match(/圣·(?:龙骑士|龙之子|战士|游侠|刺客|法师|咒术师|祭司)|龙骑士|龙之子|战士|游侠|刺客|法师|咒术师|祭司|魔兽|野兽/);
  var jb=jm?jm[0]:'';
  var claw=_eldDragonClawMult(n);
  var pAtk=(jb==='圣·龙骑士'||jb==='圣·龙之子')?(22+10*n):(/^圣·(战士|游侠|刺客)/.test(jb)?(20+9*n):(/^圣·(祭司|法师|咒术师)/.test(jb)?(16+7*n):(jb==='龙骑士'?(17+8*n):(/^(战士|游侠|刺客|魔兽|野兽)/.test(jb)?(12+6*n):(/^(法师|咒术师)/.test(jb)?(8+3*n):(10+4*n))))));
  var mAtk=(jb==='圣·龙骑士'||jb==='圣·龙之子')?(20+9*n):(/^圣·(祭司|法师|咒术师)/.test(jb)?(22+9.5*n):(jb==='龙骑士'?(15+7*n):(/^(法师|咒术师)/.test(jb)?(14+6.5*n):(jb==='祭司'?(12+5.5*n):Math.max(pAtk,12+5.5*n)))));
  var profMul=1+([0,0.08,0.16,0.24,0.35][pfTier||0]||0);
  if(isShield){
    var shEst=Math.round((mAtk*1.35+mp*2.8)*profMul);
    return {kind:'shield',val:shEst,claw:claw,statLbl:'龙化魔攻 '+Math.round(mAtk)};
  }
  var useM=(/魔法|大魔法|咒术|神术|龙息/.test(tp))||(/奥义/.test(tp)&&/(法师|咒术师|祭司)/.test(jb));
  var base=(useM?mAtk:pAtk)*claw;
  var est=Math.round(base*multNum*profMul);
  return {kind:'dmg',val:est,claw:claw,statLbl:(useM?('龙息魔攻 '+Math.round(mAtk)):('龙爪物攻 '+Math.round(pAtk)))+' × 龙爪'+claw.toFixed(2)};
}
function showSkillDetail(raw,lvCtx,ownerKey,drgMeta){
var _pb=_eldParseSkBasic(raw),s=_pb.s,tp=_pb.tp,mm=_pb.mm,mp=_pb.mp,pureNm=_pb.pureNm;
var isAoe=(!/单|弑龙星陨贯心[枪破]|白荆棘圣陨灭龙[枪破]/.test(s))&&((tp==='龙息')||/群|全体|范围/.test(mm?mm[0]:'')||/横扫|风暴|箭雨|爆裂|陨|天坠|天罚|终焉|龙息|震荡息|震荡|大圣愈|结界|漩涡|雷链|咏叹|毒雾|齐射|火雨|碎裂爆|穹顶盾|铁壁阵|疾风[枪破]|魔龙天灾|永冻雷域|雷狱咆哮/.test(s));
var multNum=(/^白荆棘圣陨灭龙[枪破]$/.test(pureNm)?4.80:(/^弑龙星陨贯心[枪破]$/.test(pureNm)?4.60:(mp>=80?4.60:mp>=65?4.40:mp>=55?4.05:mp>=39?3.55:mp>=31?3.15:mp>=26?2.85:mp>=21?2.55:mp>=16?2.25:mp>=12?1.90:mp>=8?1.65:1.25)));
var mult='×'+multNum.toFixed(2);
var isHeal=/治愈|圣愈|急救|泉涌|微光|甘露|复苏|净化|净毒|清毒|回春|滋养/.test(s),isShield=/护盾|护壁|御壁|覆甲壁|镜花盾|灵盾|壁垒|守护|庇护|偏折|结界|力场|圆阵|铁壁阵|奥术盾|穹顶盾|圣域阵/.test(s)&&!/反击剑/.test(s);
var isPierce=/魔法|大魔法|咒术/.test(tp)||/破甲|裂甲|碎骨|碎甲|崩山砸|断岳|裂空|破空|穿透|贯穿|贯云|贯枪|贯心[枪破]|灭龙[枪破]|无光终幕|神罚|终焉|无视|破防|狙击|破阵|贯天|圣裁|流星矢|审判雷链|破军斩|坠龙闪|银弹|蚀血|连发穿甲|破魔战锤|贯阵|裂穹|天坠|双弦穿云连矢|喉斩|星辉极光射线|破锋斩|龙锋斩|撕裂爪|碎岳绝击|贯星破|灭世息|天罚息|苍穹破|旧约终焉|重力碾压|灭世魔龙天灾/.test(s);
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
if(/吸血|噬血|蚀心|猩红|血魅/.test(s))exNotes.push('<div style="color:#f08ca8;">🦇 吸血转化：按造成伤害的一定比例回复自身生命。</div>');
if(/深渊重力碾压/.test(s))exNotes.push('<div style="color:#d6a8ff;">🌑 深渊重力场：强制穿甲重压目标、压制闪避与飞行，并打断蓄力咏唱。</div>');
if(/灭世魔龙天灾/.test(s))exNotes.push('<div style="color:#ff94c2;">🐉 深渊魔龙终极奥义：全场黑焰与深渊原质轰击，附带强灼烧、破甲与高额群伤爆发。</div>');
if(/霜焰守护壁/.test(s))exNotes.push('<div style="color:#ffd899;">🛡️ 辉金双脉御壁：展开冰火交织龙鳞厚盾，显著吸收伤害并护持龙躯。</div>');
if(/沉默|禁魔|封印|封言|定身|枷锁|锁蝠|魅惑|致盲|震荡|咆哮/.test(s))exNotes.push('<div style="color:#e3c16f;">⛓️ 控制/打断：可封锁目标行动或打断首领蓄力咏唱。</div>');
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
var pfBdr=['#3f7566','#25806c','#396cb5','#783db8','#f0c960'][pf.tier]||'#5c4b2e';
var stepH='<div class="eld-pf-steps">'+pf.shorts.map(function(sn,idxS){return '<div class="eld-pf-step s'+idxS+(idxS<=pf.tier?' on':'')+(idxS===pf.tier?' cur':'')+'">'+esc(sn)+'</div>';}).join('')+'</div>';
var drgRow='';
if(drgMeta){
  var dmParts=String(drgMeta).split('|');
  var dRace=dmParts[0]||'',dLv=parseInt(dmParts[1],10)||((String(lvCtx||'').match(/Lv\.?\s*(\d+)/i)||[])[1]||1),dJob=dmParts[2]||String(lvCtx||'');
  var dPack=_eldGetDragonFormPack(dLv,dRace,ownerKey==='__PLAYER__'?'':ownerKey);
  var dEst=_eldDragonEstNum(dLv,dJob,tp,mp,multNum,isShield,pf.tier);
  var valLine=dEst.kind==='shield'
    ?('🛡️ 预估展开护盾：约 <b style="color:#9be0a8;">'+dEst.val+'</b> 点（'+esc(dEst.statLbl)+' · 含当前熟练度 '+pf.dmg+'）')
    :(isAoe
      ?('💥 预估基础伤害：主目标约 <b style="color:#ffe082;">'+Math.round(dEst.val*0.85)+'</b> ／ 余波约 <b style="color:#ffd59e;">'+Math.round(dEst.val*0.60)+'</b>（未计敌方护甲 · '+esc(dEst.statLbl)+'）')
      :('⚔️ 预估基础伤害：约 <b style="color:#ffe082;">'+dEst.val+'</b>（未计敌方护甲 · '+esc(dEst.statLbl)+'）'));
  drgRow='<div class="dm-row" style="border-color:#b8582c;background:linear-gradient(90deg,#24110a,#140c09);"><strong style="color:#ffb87a;">🐉 巨龙本体实时核算（'+esc(dPack.lineage)+' · Lv.'+dPack.lv+'）</strong>'
    +'<div style="font-size:10px;color:#f0cfa8;margin-top:2px;">🛡️ 龙鳞减伤 <b>'+dPack.scalePct+'%</b> ｜ 🐾 龙爪倍率 <b>×'+dPack.clawMult.toFixed(2)+'</b> ｜ ✨ 魔法/元素双抗 <b>×0.70</b></div>'
    +'<div style="font-size:10px;color:#ffe9c2;margin-top:2px;">'+valLine+'</div></div>';
}
var rows=[
'<div class="dm-row"><span class="dm-tag">系别：'+esc(tp)+'</span><span class="dm-tag">耗蓝：'+pf.effMp+' MP'+(pf.effMp!==mp?'（原'+mp+'）':'')+'</span><span class="dm-tag">技能倍率：'+mult+'</span>'+(drgMeta?'<span class="dm-tag" style="border-color:#c96534;color:#ffcf99;">🐉 龙化专属</span>':'')+'</div>',
drgRow,
'<div class="dm-row" style="border-color:'+pfBdr+';background:#13100b;"><strong style="color:#ffe699;">⚡ 熟练度 · '+esc(pf.name)+'（'+esc(pf.owner)+'）</strong>'+_eldRenderProfGauge(pf,false)+stepH+'<div style="font-size:10px;color:#d6c69c;">本阶进度：<b>'+pf.cnt+' / '+pf.next+'</b> 次（五阶阈值 '+pf.th.join('/')+'）｜当前效果：威力/疗盾 <b style="color:#9be0a8;">'+pf.dmg+'</b> · 蓝耗 <b>'+pf.mp+'</b></div><div style="font-size:10px;margin-top:3px;color:'+(pf.tier>=4?'#ffe48f':'#a6956c')+';">'+(pf.tier>=4?'✅ 已觉醒异变：':'🔒 4阶异变预览：')+esc(pf.mut)+'</div></div>',
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.27.0 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
];
openDetailModal(s,rows.filter(Boolean).join(''));
}
function renderCollapsibleSkills(card,lvTxt){
var skRow=qOne(card,'eld-sp-skrow');
var skEl=skRow?qOne(skRow,'eld-vs'):null;
if(!skEl||!skRow)return;
var raw=(skEl.getAttribute('data-skraw')||skEl.textContent||'').trim();
if(/^\$\d+$/.test(raw))raw='无';
var _cidP='def';try{var _cxP=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(_cxP&&_cxP.chatId)_cidP=String(_cxP.chatId);}catch(e){}
var _pSig=_eldProfSig(_cidP);
var _pRace='';
try{
  var _rcEl=card.querySelector('[data-eld-race]');
  if(_rcEl)_pRace=_rcEl.getAttribute('data-eld-race')||_rcEl.textContent||'';
  if(!_pRace){var _stR=getLatestStat();if(_stR&&_stR.种族)_pRace=String(_stR.种族);}
}catch(e){}
var _isDrgP=_eldIsTrueDragon(_pRace);
var _pLvM=String(lvTxt||'').match(/Lv\.?\s*(\d+)/i);
var _pLv=_pLvM?parseInt(_pLvM[1],10):1;
var _skKey=raw+'@@'+_pSig+'@@'+(_isDrgP?(_pRace+':'+_pLv):'');
if(skEl.getAttribute('data-skdone')===_skKey)return;
skEl.setAttribute('data-skraw',raw);skEl.setAttribute('data-skdone',_skKey);
var list=(!raw||raw==='无'||raw==='空')?[]:raw.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);
if(!list.length&&!_isDrgP){skEl.textContent='无';return;}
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
return '<div><div class="eld-sk-grp-h">'+lbl+'</div><div class="eld-chip-wrap">'+arr.map(function(sk){
  var pb=_eldParseSkBasic(sk),pf=_eldSkillProfMeta(pb.pureNm,pb.tp,pb.mp,'__PLAYER__',lvTxt);
  return '<span class="eld-sk-chip has-pf '+cls+'" data-eld-skill="'+esc(sk)+'" data-eld-ctx="'+esc(lvTxt)+'" data-eld-skowner="__PLAYER__"><span class="eld-sk-chip-top"><span>'+esc(sk)+'</span><span class="eld-item-i">ⓘ</span></span>'+_eldRenderProfGauge(pf,true)+'</span>';
}).join('')+'</div></div>';
}
var humanBody=mkGrp('🌟 圣技 / 奥义 / 大魔法',grps.holy,'holy')
+mkGrp('⚔️ 职业 / 血脉主动技',grps.job,'')
+mkGrp('🛡️ 武器 / 防具 / 马铠技',grps.gear,'gear')
+mkGrp('✨ 基础与通用技',grps.util,'util');
var finalBody=humanBody;
if(_isDrgP){
  var dPackP=_eldGetDragonFormPack(_pLv,_pRace,'');
  cnts.push('<span class="eld-mini-ctag" style="color:#ffb87a;border-color:#b8582c;">🐉龙化×'+dPackP.skills.length+'</span>');
  var curDrgMode=skEl.getAttribute('data-drg-mode')||'';
  if(!curDrgMode){
    var _stTxtP=(qOne(card,'eld-sp-st')?qOne(card,'eld-sp-st').textContent:'')+' '+lvTxt;
    curDrgMode=/龙化|巨龙形态|真龙形态|完全体巨龙/.test(_stTxtP)?'dragon':'human';
  }
  var dMetaP=_pRace+'|'+_pLv+'|'+lvTxt;
  var drgChipsP=dPackP.skills.map(function(sk){
    var pb=_eldParseSkBasic(sk),pf=_eldSkillProfMeta(pb.pureNm,pb.tp,pb.mp,'__PLAYER__',lvTxt);
    var clsD=/^【奥义】/.test(sk)?'holy':'';
    return '<span class="eld-sk-chip has-pf '+clsD+'" data-eld-skill="'+esc(sk)+'" data-eld-ctx="'+esc(lvTxt)+'" data-eld-skowner="__PLAYER__" data-eld-skdrg="'+esc(dMetaP)+'"><span class="eld-sk-chip-top"><span>'+esc(sk)+'</span><span class="eld-item-i">ⓘ</span></span>'+_eldRenderProfGauge(pf,true)+'</span>';
  }).join('');
  finalBody='<div class="eld-drg-sw"><button type="button" class="eld-drg-tab'+(curDrgMode!=='dragon'?' act':'')+'" data-eld-drg-tab="human">👤 人形('+list.length+')</button><button type="button" class="eld-drg-tab is-drg'+(curDrgMode==='dragon'?' act':'')+'" data-eld-drg-tab="dragon">🐉 龙化('+dPackP.skills.length+')</button></div>'
    +'<div class="eld-drg-pane'+(curDrgMode==='dragon'?' hide':'')+'" data-eld-drg-pane="human">'+(humanBody||'<div style="font-size:10px;color:#8a7a55;">无人形技能</div>')+'</div>'
    +'<div class="eld-drg-pane'+(curDrgMode!=='dragon'?' hide':'')+'" data-eld-drg-pane="dragon">'
    +'<div class="eld-drg-stat">🐉 <b>'+esc(dPackP.lineage)+'</b>（Lv.'+dPackP.lv+'）｜🛡️ 龙鳞减伤 <b>'+dPackP.scalePct+'%</b> · 🐾 龙爪 <b>×'+dPackP.clawMult.toFixed(2)+'</b> · ✨ 双抗 <b>×0.70</b>（卸载人甲人械）</div>'
    +'<div class="eld-chip-wrap">'+drgChipsP+'</div>'
    +(dPackP.locked.length?('<div class="eld-drg-lock">🔒 后续解锁：'+esc(dPackP.locked.join(' ｜ '))+'</div>'):'')
    +'</div>';
}
var wasOpen=!!(skEl.querySelector('details')&&skEl.querySelector('details').open);
skEl.innerHTML='<details class="eld-sk-fold"'+(wasOpen?' open':'')+'><summary class="eld-sk-sum"><span>⚡ 技能（共 '+list.length+' 门 · 点击展开）</span><span class="eld-sk-cnt">'+cnts.join('')+'</span></summary><div class="eld-sk-body">'
+finalBody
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
var _ELD_NPC_FAC={"赫卡蒂娅":"i","贝洛娜":"i","维尔加":"i","赛芙琳":"i","绯黛":"i","冥织":"i","烬灯":"i","莫莉亚":"i","灰笠":"i","刻尔维娅":"i","鸦瞳":"i","芙萝伦丝":"s","玛蒂尔达":"s","斯卡蕾特":"s","佩拉":"s","科琳娜":"s","奈丽雅":"s","阿米拉":"n","塔玛拉":"n","迦娜":"n","娜迪亚":"n","雅斯敏":"n","妮菲塔丽":"n","切莱丝特":"v","比安卡":"v","索蕾娅":"v","佩特拉":"v","缪琳":"v","洛蕾塔":"v","瓦妮莎":"v","珂赛特":"v","娜塔莎":"v","洛伦佐":"v","尼希尔":"m","蜜铃":"n","铃薇":"n","雪糯":"n","米霜":"n","青芽":"e","铃露":"e","空条馄饨":"d","莎拉":"m","娜娜":"d","小红":"d","艾拉丝":"d","艾莉希亚":"h","薇薇安":"h","蕾娜":"n","塞拉菲娜":"n","阿斯塔莉亚":"d","米娅":"d","卡琳娜":"d","莫甘娜":"m","贝阿朵莉丝":"m","莉莉姆":"m","赛西莉亚":"h","莫里斯":"h","莉莉安":"h","玛莎":"h","加雷斯":"h","菲奥娜":"h","露露":"h","卡蜜拉":"m","芙蕾雅":"m","丝缇娜":"m","巴尔萨泽":"m","希尔薇娅":"e","艾琳娜":"e","芙洛拉":"e","塞拉斯":"e","维多利亚":"d","巴克":"d","托比":"d","索林":"n","灰鼠":"n","克劳德":"n","露娜":"n","莉亚娜":"n","蕾欧娜":"n","巴顿":"n","奥菲莉亚":"h","伊莎贝拉":"h","莱拉":"h","可可":"n","芙兰卡":"n","艾薇琳":"h","奥萝拉":"e","诺薇娅":"n","夏洛特":"s","克洛伊":"h","塞壬娜":"s","帕芙":"s","萨菲拉":"m","希尔菲":"n","露蜜儿":"m","布蕾尔":"n","克蕾雅":"h","洛琳":"h","赛琳":"h","索菲亚":"h","诺拉":"h","绯莉娅":"d","莉薇娅":"d","雷娜塔":"d","塞薇拉":"m","瓦伦蒂娜":"m","梅菲丝":"m","芬里尔娅":"m","艾尔菲娜":"e","洛蕾莱":"s","掌柜白露":"n","绯夜":"n","希娅":"s","莉兹":"m","艾丝特尔":"d","爱茵莱斯特":"d","卡珊德拉":"h","格温多琳":"h","艾莉诺":"h","洛兰":"h","科莱特":"h","奥古斯都":"h","罗莎琳德":"n","温蒂":"n","蕾雯":"n","扎哈拉":"n","阿斯特丽德":"s","玛格达":"n","赫莲娜":"h","希尔达":"h","贝琳达":"h","玛琳娜":"s","阿黛尔":"h","瓦尔基娅":"m","西格莉德":"m","涅菲莉娅":"m","阿莱莎":"m","索兰雅":"d","瓦莱丽亚":"d","布伦希尔德":"d","赛蕾娜":"n","黛安娜":"h","塞西尔":"s","萝丝":"s","维拉":"n","瓦伦":"h","蕾蒂西亚":"m","芙蕾丝":"d","奥德里奇":"h","朱迪思":"h","克劳迪娅":"h","维奥莱特":"h","米拉贝尔":"h","米拉蕾娅":"s","维斯珀·暗潮":"m","巴博萨":"s","卡特琳娜":"s","潜渊老杰克":"s","卢克蕾齐娅":"m","老木匠汉克":"n","妮可拉":"m","希露":"h","菲尔":"e","露西娅":"h","奥蕾莉丝":"d","伊芙琳":"m","希尔芙":"e","塞莱斯蒂娅":"s","阿斯特拉":"n","米蕾娅":"h","贝拉":"h","修女艾玛":"h","梅琳":"n","琴音":"n","莉莉丝":"m","瑟琳娜":"m","维克托":"m","薇尔":"m","克拉拉":"h","老约翰":"s","霜翼":"d","莫瑞丝":"n","夜璃":"n","蕾拉妮":"n","蒂芙尼":"m","黛西":"m","布伦达":"n","雪绒":"n","风铃":"n","米露":"c","翠蔓":"n","赤璃":"m","希波吕忒":"n","米莉亚":"n","阿塔兰忒":"n","伊丽丝":"n","维蕾娜":"d","露米娜":"d","缇娅":"d","莓糖":"d","巴尔克":"d","绯晶":"d","珀光":"d","赤岩":"d","翠鳞":"m","汐雅":"m","糯糯":"m","玛格丽特":"h","克莱尔":"h","安洁":"h","佩妮":"h","叽咕":"n","洛蒂":"n","菲莉丝":"h","珊妮":"s","芷兰":"n","枫影":"n","露芽":"n","银枝":"n","粟米":"h","烈影":"h","白果":"h","小铛":"m","幽璃":"m","织月":"m","莹泡":"m","绯蕊":"n","晴羽":"n","沙琳":"n","星璃":"c","幽纱":"m","炽绒":"n","凛晶":"n","碎岩":"m","瑶瑶":"n","塞勒涅":"c","星岚":"c","璃月":"c","星遥":"c","绵朵":"c","绒雪":"c","诺克蒂娅":"d","菲雪":"d","伊瑟琳":"d","灵罗娃娃":"h","格温":"h","米莉":"h","雪莉":"d","烬翼":"d","卡洛琳":"s","玛拉基":"m","德拉科":"m","莫德":"m","艾玛":"h","白露":"n","汉克":"n","老杰克":"s","维斯珀":"m","泡芙":"s","小泡芙":"s","格雷":"n","艾斯特尔":"d","塞西莉亚":"h","赛勒涅":"c","赛壬娜":"s","赛拉菲娜":"n","赛拉斯":"e","赛西尔":"s","赛薇拉":"m","塞琳":"h","塞蕾娜":"n","希尔薇":"e","艾尔菲":"e","银枝婆婆":"n","阿瑶":"n","贝阿特丽丝":"m","维蕾娜·圣罗兰":"d","艾莉希亚·圣瓦伦丁":"h","奥蕾莉丝·蒂娜":"d","贝拉·冯·海因茨":"h","洛兰伯爵":"h","玛莎大婶":"h","大副老约翰":"s","珊瑚姬":"s","诺艾尔":"h","露丝卡":"d","薇奥拉":"e","汐琳":"s","瑟兰":"m","瑟莉丝":"d","法芙娜":"d","莫妮卡":"n","温妮":"h","格蕾塔":"s","艾米雅":"h","丝黛拉":"m","布兰琪":"h","奥莉薇亚":"e","伊索尔德":"h","凯瑟琳":"h","尤菲":"m","希尔瓦娜":"e","卡西娅":"m","海伦娜":"s","星汐":"c","阿丽亚":"c","维罗妮卡":"m","米洛拉":"s","艾尔莎":"n","伊莲娜":"n","绯雪圣礼使":"h","圣诞老人":"h","女圣诞老人":"h","莉薇":"e","塞拉菲尔":"c","奥蕾拉":"c","玛尔戈斯":"m","伊芙蕾":"m","克洛维斯":"m","维斯塔":"m","墨尔维斯":"m","卡拉":"m","阿撒托莉":"m","玛尔菲":"m","梅根":"h","花婆梅根":"h","麦饼摊阿婆":"h","鲍勃":"n","车夫鲍勃":"n","老车夫":"n","艾达":"h","卖花婆":"h","鹿裔卖花婆":"h","皮特":"h","鞋匠皮特":"h","老修鞋匠":"h","达伦":"h","码头工达伦":"h","里昂":"n","吟游诗人里昂":"n","阿杏":"s","渔娘阿杏":"s","老吉姆":"s","吉姆":"s","奥莉":"e","露西尔":"h","克里斯汀":"m","赫斯缇亚":"d","克莉丝塔":"d","雷欧妮":"d","阿芙罗拉":"d","伊格妮丝":"d","西尔维娜":"d","索拉娅":"d","莉丝贝特":"m","莫妮娅":"n","苏凝雪":"h","芭芭拉":"h","菲比":"h","珀蜜拉":"m","汐璃":"m","炽糖":"i","德丽莎":"h","达芙妮":"n","尤金妮娅":"h","帕梅拉":"n","罗薇娜":"e","卡门":"s","法蒂玛":"m","娜奥米":"s","莎乐美":"m","米涅瓦":"v","奥黛丽":"m","罗克珊娜":"m","蕾吉娜":"d","耶洗别":"i","苏茜":"m","Susie":"m","三红娘":"c","三红":"c","艾克西亚":"c","Exia":"c","飒牙":"m","荒原笑刃":"m","赭砂":"n","盐晶向导":"n","绛丝":"m","暗网巧织":"m","金爪":"m","金瞳鉴矿":"m","奥格娜":"m","巨釜烤娘":"m","乌尔莎":"n","暖绒祭祝":"n","沫儿":"m","蜜露凝晶":"m","岚苔":"e","雾叶调香":"e","奈莎":"m","骨殿守灯":"m","芬妮":"m","银鬃盾哨":"m","虹翎":"v","虹彩星羽":"v","赫拉":"i","熔炉犬匠":"i","清姬":"d","执炎蛇姬":"d","Kiyohime":"d","伊丽莎白":"n","Elizabeth":"n","蛮牛千金":"n","特蕾莎":"h","格蕾丝":"h","安洁莉卡":"h","Angelica":"h","莉迪亚":"h","Lydia":"h","苏菲":"e","Sophie":"e","汉娜":"h","Hannah":"h","露比":"h","Ruby":"h","含光":"h","Hanguang":"h","白翼叛徒":"h","菲菈·贝薇娅":"d","菲菈":"d","贝薇娅":"d","Fiera":"d","Fiera·Belva":"d","提芙娥斯":"m","Tiphos":"m"};topWin.__eldNpcFac=_ELD_NPC_FAC;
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
'https://raw.githubusercontent.com/zihanzhang590-create/music-links/c9cddd373940744eb74690450d0744428c80daeb/portraits/'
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
var _ELD_P7_V830_COMMIT='bac89095eefcf3e5aed8e02aea4d59eb76529c1c';
var _ELD_PORTRAIT7_V830_SET={"菲菈·贝薇娅":1};
var _ELD_PORTRAIT7_V830_BASES=_ELD_P7_V830_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@'+_ELD_P7_V830_COMMIT+'/portraits/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@'+_ELD_P7_V830_COMMIT+'/portraits/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@'+_ELD_P7_V830_COMMIT+'/portraits/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-7/'+_ELD_P7_V830_COMMIT+'/portraits/']:[];
var _ELD_P8_COMMIT='63c3f3c51ff1da8f039d3bf4f0885a657c833c6e';
var _ELD_PORTRAIT8_RM={"三红娘":4,"苏茜":2,"飒牙":2,"赭砂":2,"绛丝":2,"金爪":2,"奥格娜":2,"乌尔莎":2,"沫儿":2,"岚苔":2,"奈莎":2,"芬妮":2,"虹翎":2,"赫拉":2,"苏凝雪":2,"芭芭拉":2,"菲比":2,"珀蜜拉":2,"汐璃":2,"炽糖":2,"清姬":2,"伊丽莎白":2,"特蕾莎":2,"格蕾丝":2,"安洁莉卡":2,"莉迪亚":2,"苏菲":2,"汉娜":2,"露比":2,"含光":2,"菲菈·贝薇娅":2,"提芙娥斯":4};
var _ELD_PORTRAIT8_ZIJI={"苏茜":2,"飒牙":2,"赭砂":2,"绛丝":2,"金爪":2,"奥格娜":2,"乌尔莎":2,"沫儿":2,"岚苔":2,"奈莎":2,"芬妮":2,"虹翎":2,"赫拉":2,"苏凝雪":2,"芭芭拉":2,"菲比":2,"珀蜜拉":2,"汐璃":2,"炽糖":2,"清姬":2,"伊丽莎白":2,"特蕾莎":2,"格蕾丝":2,"安洁莉卡":2,"莉迪亚":2,"苏菲":2,"汉娜":2,"露比":2,"含光":2,"菲菈·贝薇娅":2,"提芙娥斯":2};
var _ELD_P8_RM_EXTRA={"苏凝雪":["苏凝雪_rm_new1.webp","苏凝雪_rm_new2.webp"]};
var _ELD_P8_NO1={"苏凝雪":1,"芭芭拉":1,"菲比":1,"珀蜜拉":1,"汐璃":1,"炽糖":1};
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
try{if(!_eldLsGet('eld_vn_cdn_mig645')){_eldLsSet('eld_vn_cdn_mig645','1');_eldLsSet('eld_vn_cdn','1');}}catch(e){}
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
var stf={};try{var cx0=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();var wk='eld_wh_v2_'+String((cx0&&cx0.chatId)||'def');var wAll=JSON.parse(_eldLsGet(wk)||'null');if(wAll&&wAll.byAsset){var wa=wAll.byAsset[nm]||wAll.byAsset._default;if(wa&&wa.staff)stf=wa.staff;}}catch(e){}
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

function _eldChronKey(ev){
var s=String(ev||'').trim();
if(/^✦\s*启程降临/.test(s))return 'start';
var ml=s.match(/等级突破至\s*Lv\.?\s*(\d+)/i);if(ml)return 'lv:'+ml[1];
var mt=s.match(/晋升\/获封尊位[：:]\s*【([^】]+)】/);if(mt)return 'title:'+_eldT2S(mt[1].trim());
var me=s.match(/新增不动资产[：:]\s*【([^】]+)】/);if(me)return 'est:'+_eldT2S(me[1].trim());
var mp=s.match(/结缘伴侣[：:]\s*【([^】]+)】/);if(mp)return 'ptn:'+_eldT2S(mp[1].trim());
return 'raw:'+_eldT2S(s);
}
function _eldSanitizeChronicle(rawLog){
var arr=Array.isArray(rawLog)?rawLog.filter(function(x){return x&&typeof x==='object'&&String(x.e||'').trim();}):[];
if(arr.length>=2){
var e0=String(arr[0].e||'');
var isBogusStart=/^✦\s*启程降临【罗布尔[^】]*】·\s*Lv\.?1(?:\s|$)/.test(e0)&&/纯血人族\s+未认证/.test(e0);
if(isBogusStart){
var firstJumpIdx=-1,firstJumpLv=0,firstJumpLoc='';
for(var ji=1;ji<arr.length;ji++){
var jm=String(arr[ji].e||'').match(/等级突破至\s*Lv\.?\s*(\d+)(?:（([^）]*)）)?/i);
if(jm){firstJumpIdx=ji;firstJumpLv=parseInt(jm[1],10)||0;firstJumpLoc=(jm[2]||'').trim();break;}
}
if(firstJumpIdx>0&&firstJumpLv>=5){
arr[firstJumpIdx]={t:arr[firstJumpIdx].t||arr[0].t||'旅途',e:'✦ 启程降临【'+(firstJumpLoc||'艾尔德兰')+'】· Lv.'+firstJumpLv};
arr.splice(0,1);
}
}
}
var seen={},out=[],maxLv=0,seenTitles=[],seenEsts=[],seenPtns=[];
function addUniq(list,val){var nv=_eldT2S(String(val||'').trim());if(nv&&nv!=='无'&&list.indexOf(nv)===-1)list.push(nv);}
for(var i=0;i<arr.length;i++){
var it=arr[i],ev=String(it.e||'').trim(),tm=String(it.t||'旅途').trim()||'旅途';
var k=_eldChronKey(ev);
if(k.indexOf('lv:')===0){
var lvN=parseInt(k.slice(3),10)||0;
if(lvN<=maxLv||seen[k])continue;
maxLv=lvN;seen[k]=1;
}else if(k==='start'){
if(seen[k])continue;
seen[k]=1;
var sm=ev.match(/Lv\.?\s*(\d+)/i);if(sm)maxLv=Math.max(maxLv,parseInt(sm[1],10)||0);
}else{
if(seen[k])continue;
seen[k]=1;
if(k.indexOf('title:')===0)addUniq(seenTitles,k.slice(6));
else if(k.indexOf('est:')===0)addUniq(seenEsts,k.slice(4));
else if(k.indexOf('ptn:')===0)addUniq(seenPtns,k.slice(4));
}
out.push({t:tm,e:ev});
}
if(out.length>60)out=out.slice(-60);
return {log:out,snap:{v:2,started:out.length>0,maxLv:maxLv,seenTitles:seenTitles,seenEsts:seenEsts,seenPtns:seenPtns}};
}
function _eldParseChronPanel(panelTxt){
var r={等级:0,种族:'',职业:'',爵位:'无',所在地:'',时间:'',不动资产:[],伴侣:[]};
String(panelTxt||'').split(/\r?\n/).forEach(function(line){
var idx=line.search(/[：:]/);if(idx===-1)return;
var k=line.slice(0,idx).replace(/^[\s\-*•·>]+|[\s*]+$/g,'').trim(),v=line.slice(idx+1).trim();
if(k==='等级'){var lm=v.match(/Lv\.?\s*(\d+)/i);if(lm)r.等级=parseInt(lm[1],10)||0;var lpts=v.split(/\s+[·•]\s+/).map(function(x){return x.trim();});if(lpts.length<3)lpts=v.split('·').map(function(x){return x.trim();});if(lpts[1])r.种族=lpts[1];if(lpts.length>=3)r.职业=lpts.slice(2).join('·');}
else if(k==='爵位'||k==='尊位'||k==='血爵'||k==='位格'||k==='梦阶'||k==='冥阶')r.爵位=v||'无';
else if(k==='所在'||k==='所在地')r.所在地=v;
else if(k==='时间')r.时间=v;
else if(k==='不动资产')r.不动资产=(!v||v==='无')?[]:_eldNormAssetArr(v);
else if(k==='伴侣')r.伴侣=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);
});
return r;
}
function _eldChronApplyFrame(log,snap,st,isInitial){
if(!st||!Number(st.等级))return false;
var changed=false;
var tShort=String(st.时间||'').replace(/^[^0-9]*\d+年/,'').split('·')[0].trim()||'旅途';
var ests=(Array.isArray(st.不动资产)?st.不动资产:[]).map(function(x){return String(x).split('{')[0].trim();}).filter(function(x){return x&&x!=='无';});
var ptns=(Array.isArray(st.伴侣)?st.伴侣:[]).map(function(x){return String(x).split('{')[0].trim();}).filter(function(x){return x&&x!=='无';});
var curLv=Number(st.等级||1),curTitle=String(st.爵位||'无').trim()||'无';
var curTitleN=_eldT2S(curTitle);
var seen={};
for(var i=0;i<log.length;i++)seen[_eldChronKey(log[i].e)]=1;
function pushUnique(ev){
var k=_eldChronKey(ev);
if(seen[k])return false;
seen[k]=1;
log.push({t:tShort,e:ev});
if(log.length>60)log.splice(0,log.length-60);
changed=true;
return true;
}
function addSeen(arr,val){var nv=_eldT2S(String(val||'').trim());if(nv&&nv!=='无'&&arr.indexOf(nv)===-1){arr.push(nv);changed=true;return true;}return false;}
if(!snap.started||isInitial){
var head='✦ 启程降临【'+(st.所在地||'艾尔德兰')+'】· Lv.'+curLv+(st.种族?(' '+st.种族):'')+(st.职业?(' '+st.职业):'');
if(curTitle&&curTitle!=='无')head+=' · '+curTitle;
pushUnique(head);
snap.started=true;
snap.maxLv=Math.max(snap.maxLv||0,curLv);
if(curTitle&&curTitle!=='无')addSeen(snap.seenTitles,curTitle);
ests.forEach(function(en){addSeen(snap.seenEsts,en);});
ptns.forEach(function(pn){addSeen(snap.seenPtns,pn);});
changed=true;
return changed;
}
if(curLv<snap.maxLv)return false;
if(curLv<=1&&!ests.length&&curTitle==='无'&&(snap.seenEsts.length||snap.seenTitles.length))return false;
if(curLv>snap.maxLv){
pushUnique('⬆️ 等级突破至 Lv.'+curLv+'（'+(st.所在地||'艾尔德兰')+'）');
snap.maxLv=curLv;changed=true;
}
if(curTitle&&curTitle!=='无'&&snap.seenTitles.indexOf(curTitleN)===-1){
pushUnique('👑 晋升/获封尊位：【'+curTitle+'】');
addSeen(snap.seenTitles,curTitle);
}
ests.forEach(function(en){
var enn=_eldT2S(en);
if(snap.seenEsts.indexOf(enn)===-1){
pushUnique('🏰 新增不动资产：【'+en+'】');
addSeen(snap.seenEsts,en);
}
});
ptns.forEach(function(pn){
var pnn=_eldT2S(pn);
if(snap.seenPtns.indexOf(pnn)===-1){
pushUnique('🌹 结缘伴侣：【'+pn+'】入伴侣栏');
addSeen(snap.seenPtns,pn);
}
});
return changed;
}
function _eldRecordChronicle(st){
try{
if(!st||!st.等级)return;
if(!String(st.时间||'').trim()&&!String(st.所在地||'').trim())return;
var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
var rawCid=cx&&cx.chatId;
if(!rawCid||String(rawCid)==='def')return;
var chatArr=(cx&&Array.isArray(cx.chat))?cx.chat:[];
if(chatArr.length<=1){
var m0=String((chatArr[0]&&chatArr[0].mes)||'');
var ests0=(Array.isArray(st.不动资产)?st.不动资产:[]).filter(function(x){return x&&String(x).trim()!=='无';});
if(!chatArr.length||m0.indexOf('[降临铭刻]')!==-1||m0.indexOf('旅 人 登 记')!==-1||(Number(st.等级||1)===1&&/未认证/.test(String(st.职业||''))&&!ests0.length&&String(st.爵位||'无')==='无'))return;
}
var cid=String(rawCid),ck='eld_chron_'+cid,sk='eld_chsnap_'+cid;
var prevRaw=null,logRaw=[];
try{prevRaw=JSON.parse(_eldLsGet(sk)||'null');}catch(e){}
try{logRaw=JSON.parse(_eldLsGet(ck)||'[]');}catch(e){}
var san=_eldSanitizeChronicle(logRaw);
var log=san.log,snap=san.snap;
var hadLegacyDirty=(!Array.isArray(logRaw)||log.length!==logRaw.length||!prevRaw||prevRaw.v!==2);
if(prevRaw&&typeof prevRaw==='object'){
snap.maxLv=Math.max(snap.maxLv||0,Number(prevRaw.maxLv||prevRaw.lv||0));
if(prevRaw.started||log.length>0)snap.started=true;
(Array.isArray(prevRaw.seenTitles)?prevRaw.seenTitles:(prevRaw.title&&prevRaw.title!=='无'?[prevRaw.title]:[])).forEach(function(t){var nt=_eldT2S(String(t||'').trim());if(nt&&nt!=='无'&&snap.seenTitles.indexOf(nt)===-1)snap.seenTitles.push(nt);});
(Array.isArray(prevRaw.seenEsts)?prevRaw.seenEsts:(Array.isArray(prevRaw.ests)?prevRaw.ests:[])).forEach(function(e){var ne=_eldT2S(String(e||'').split('{')[0].trim());if(ne&&ne!=='无'&&snap.seenEsts.indexOf(ne)===-1)snap.seenEsts.push(ne);});
(Array.isArray(prevRaw.seenPtns)?prevRaw.seenPtns:(Array.isArray(prevRaw.ptns)?prevRaw.ptns:[])).forEach(function(p){var np=_eldT2S(String(p||'').split('{')[0].trim());if(np&&np!=='无'&&snap.seenPtns.indexOf(np)===-1)snap.seenPtns.push(np);});
}
var dirty=_eldChronApplyFrame(log,snap,st,false);
if(dirty||hadLegacyDirty){
_eldLsSet(sk,JSON.stringify(snap));
_eldLsSet(ck,JSON.stringify(log));
}
}catch(e){}
}
function _eldRebuildChronicle(){
try{
var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
var cid=String((cx&&cx.chatId)||'def');
var ck='eld_chron_'+cid,sk='eld_chsnap_'+cid;
var chatArr=(cx&&Array.isArray(cx.chat))?cx.chat:[];
var log=[],snap={v:2,started:false,maxLv:0,seenTitles:[],seenEsts:[],seenPtns:[]};
var panelsFound=0;
for(var i=0;i<chatArr.length;i++){
var cm=chatArr[i];if(!cm||cm.is_user)continue;
var mes=String(cm.mes||'');
if(i===0&&(mes.indexOf('[降临铭刻]')!==-1||mes.indexOf('旅 人 登 记')!==-1))continue;
var pm=mes.match(/\[StatusPanel\]([\s\S]*?)\[\/StatusPanel\]/i);
if(!pm)continue;
var stP=_eldParseChronPanel(pm[1]);
if(!stP.等级)continue;
panelsFound++;
_eldChronApplyFrame(log,snap,stP,panelsFound===1);
}
if(panelsFound===0){
var curRaw=[];try{curRaw=JSON.parse(_eldLsGet(ck)||'[]');}catch(e){}
var san=_eldSanitizeChronicle(curRaw);
log=san.log;snap=san.snap;
if(!log.length){
var curSt=getLatestStat();
if(curSt&&curSt.等级&&(curSt.时间||curSt.所在地))_eldChronApplyFrame(log,snap,curSt,true);
}
}
_eldLsSet(sk,JSON.stringify(snap));
_eldLsSet(ck,JSON.stringify(log));
return log;
}catch(e){return [];}
}
topWin.__eldSanitizeChronicle=function(arr){return _eldSanitizeChronicle(arr).log;};
topWin.__eldRebuildChronicle=_eldRebuildChronicle;

function enhanceCard(card) {
if (!card) return;
repairBareFolds(card);
var _hpBn0 = card.querySelector('.eld-sp-brow .eld-sp-bn, .custom-eld-sp-brow .custom-eld-sp-bn');
if (_hpBn0) { var _hpM0 = (_hpBn0.textContent || '').match(/(-?\d+)\s*\/\s*(\d+)/); var _hpR0 = _hpBn0.closest('.eld-sp-brow, .custom-eld-sp-brow'); if (_hpM0 && _hpR0) _hpR0.classList.toggle('eld-hp-low', (parseInt(_hpM0[1], 10) / Math.max(1, parseInt(_hpM0[2], 10))) < 0.30); }
if (!card.querySelector('.eld-sp-qbar')) { var _qb = doc.createElement('div'); _qb.className = 'eld-sp-qbar'; _qb.innerHTML = '<button type="button" class="eld-sp-qbtn" data-sp-qact="hb">🗺️ 舆图</button><button type="button" class="eld-sp-qbtn" data-sp-qact="craft">⚒️ 工坊</button><button type="button" class="eld-sp-qbtn" data-sp-qact="est">🏰 政务</button><button type="button" class="eld-sp-qbtn" data-sp-qact="acq">🕊️ 故交</button>'; card.appendChild(_qb); }
var hdEl = qOne(card, 'eld-sp-hd');
if (hdEl && !hdEl.querySelector('.eld-sp-fold-btn, .custom-eld-sp-fold-btn')) {
var ctl = doc.createElement('span'); ctl.className = 'eld-sp-hd-ctl';
var skC = (topWin.localStorage && _eldLsGet('eld_ui_skin')) || 'gold';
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
_eldRenderFaithBadge(card);
_eldEnhanceCompactAndRep(card);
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
if(/待继承/.test(rawB)){bn.textContent='⏳ '+rawB;var _br0=bn.closest('.eld-sp-brow,.custom-eld-sp-brow');var _bn0=_br0&&_br0.querySelector('.eld-sp-bn,.custom-eld-sp-bn');if(_bn0&&_bn0.textContent.trim()==='0/0')_bn0.textContent='待继承';}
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
(function(){
  try{
    var spRow=qOne(card,'eld-sp-row-spirit');
    if(!spRow){var _spV0=qOne(card,'eld-sp-spirit');if(_spV0&&_spV0.closest)spRow=_spV0.closest('.eld-sp-rrow,.custom-eld-sp-rrow');}
    if(!spRow||!spRow.parentNode)return;
    var stK=(typeof getLatestStat==='function')?getLatestStat():null;
    var _kinSrc=stK?(stK.亲眷!=null?stK.亲眷:stK.子眷):null;
    var rawKin=Array.isArray(_kinSrc)?_kinSrc.map(function(x){return String(x||'').trim();}):(typeof _kinSrc==='string'?_kinSrc.split(/[;；\n]/).map(function(x){return x.trim();}):[]);
    rawKin=rawKin.filter(function(x){return x&&x!=='无'&&x!=='空';});
    var kSig='v850@@'+_eldNpcWallet.getSig()+'@@'+rawKin.join('||');
    var kRow=qOne(card,'eld-sp-row-kin');
    if(kRow&&kRow.getAttribute('data-ksig')===kSig)return;
    var _openKin={};
    if(kRow){kRow.querySelectorAll('details.eld-kin-card[open]').forEach(function(d){var kn=d.getAttribute('data-kin-nm');if(kn)_openKin[kn]=true;});}
    if(!kRow){
      kRow=doc.createElement('div');
      kRow.className='eld-sp-rrow eld-sp-row-kin';
      spRow.parentNode.insertBefore(kRow,spRow.nextSibling);
    }
    kRow.setAttribute('data-ksig',kSig);
    if(!rawKin.length){
      kRow.innerHTML='<span class="eld-sp-lbl" style="color:#f0b8cc;">🏠 亲眷：</span><div class="eld-sp-rval" style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;"><span style="color:#8f846c;">无</span><span class="clickable eld-kin-qbtn" data-sp-qact="orphanage" style="background:rgba(46,24,34,.88);border:1px solid #b87890;color:#ffd8e6;" title="打开圣都白百合孤儿院领养审核面板">🕊️ 白百合孤儿院</span><span class="clickable eld-kin-qbtn" data-sp-qact="crisis" style="background:rgba(40,30,14,.88);border:1px solid #b88a3c;color:#ffe29e;" title="打开五大洲际国度大事件风向盘（100%自由不按头）">🌍 洲际局势</span></div>';
      return;
    }
    var _curLocClean=String(_locM||'').replace(/^📍\s*/,'').trim();
    var _scRawK='';try{var _scN0=qOne(card,'eld-sp-scene');if(_scN0)_scRawK=_scN0.getAttribute('data-sraw-orig')||_scN0.getAttribute('data-sraw')||_scN0.textContent||'';}catch(e){}
    var cardsH=rawKin.map(function(entry){
      var s=String(entry||'').trim(),m=s.match(/^([^{]+?)\{([^}]*)\}$/);
      var nm=m?m[1].trim():s,meta=m?m[2].trim():'';
      var isYan=/安洁莉卡|病娇|重度依赖/.test(nm+' '+meta);
      var segs=meta?meta.split(/[|｜]/).map(function(x){return x.trim();}).filter(Boolean):[];
      var rel='',lv='',infoParts=[],depP=null,favP=null,hpP=null,mpP=null,stTxtK='',locTxtK='',wpTxtK='',arTxtK='',skTxtK='',wTxtK='',extSegs=[];
      segs.forEach(function(sg){
        var kv;
        if((kv=sg.match(/^关系[：:]\s*(.+)$/))){rel=kv[1].trim();}
        else if((kv=sg.match(/^依赖(?:度)?[：:]\s*(.+)$/))){depP=_eldPPair(kv[1],'0','100');}
        else if((kv=sg.match(/^好感(?:度)?[：:]\s*(.+)$/))){favP=_eldPPair(kv[1],'0','100');}
        else if((kv=sg.match(/^生命[：:]\s*(.+)$/))){hpP=_eldPPair(kv[1],'100','100');}
        else if((kv=sg.match(/^魔力[：:]\s*(.+)$/))){mpP=_eldPPair(kv[1],'20','20');}
        else if((kv=sg.match(/^状态[：:]\s*(.+)$/))){stTxtK=kv[1].trim();}
        else if((kv=sg.match(/^(?:所在|位置|住处)[：:]\s*(.+)$/))){locTxtK=kv[1].trim();}
        else if((kv=sg.match(/^武器[：:]\s*(.+)$/))){wpTxtK=kv[1].trim();}
        else if((kv=sg.match(/^防具[：:]\s*(.+)$/))){arTxtK=kv[1].trim();}
        else if((kv=sg.match(/^技能[：:]\s*(.+)$/))){skTxtK=kv[1].trim();}
        else if((kv=sg.match(/^(?:财富|钱袋|随身钱袋|携币)[：:]\s*(.+)$/))){wTxtK=kv[1].trim();}
        else if(/Lv\.?\s*\d+/i.test(sg)){
          var lvm=sg.match(/Lv\.?\s*\d+/i);
          if(!lv&&lvm)lv=lvm[0].replace(/\s+/g,'');
          var rest=sg.replace(/Lv\.?\s*\d+/i,'').replace(/^[\s·•]+|[\s·•]+$/g,'').trim();
          if(rest)infoParts.push(rest);
        }else if(/^(?:在场|不在场|留守|离队)/.test(sg)){
          if(!locTxtK)locTxtK=sg;
        }else{
          extSegs.push(sg);
        }
      });
      var presRaw='在场';
      if(/不在场|留守|离队/.test(locTxtK+' '+meta)){
        var lm0=(locTxtK+' '+meta).match(/(?:不在场|留守|离队)[（(]?([^）)|｜]+)?[）)]?/);
        presRaw=(lm0&&lm0[1])?('不在场('+lm0[1].trim()+')'):'不在场';
      }else if(locTxtK){
        var _inCurSc=_scRawK.indexOf(nm)!==-1;
        var _lBase=_curLocClean.split(/[·•\s（(]/)[0];
        var _sameLoc=_lBase&&_lBase.length>=2&&locTxtK.indexOf(_lBase)!==-1;
        presRaw=(_inCurSc||_sameLoc||/身边|同在|在场|随行/.test(locTxtK))?'在场':('留守('+locTxtK+')');
      }
      var pKey=_eldResolvePortraitName(nm);
      var pInfo=[rel?'亲眷·'+rel:'亲眷',lv,favP?('♥ '+favP[0]+'/'+favP[1]):'',depP?('依赖 '+depP[0]+'/'+depP[1]):''].filter(Boolean).join(' · ');
      var nmSum=pKey?('<span class="eld-sp-pname" data-sp-portrait="'+esc(pKey)+'" data-sp-pdisp="'+esc(nm)+'" data-sp-pinfo="'+esc(pInfo)+'" title="点击打开【'+esc(nm)+'】立绘小窗">'+esc(nm)+'</span>'):esc(nm);
      var nmTop=pKey?('<strong class="eld-m-nm eld-sp-pname" data-sp-portrait="'+esc(pKey)+'" data-sp-pdisp="'+esc(nm)+'" data-sp-pinfo="'+esc(pInfo)+'" title="点击打开【'+esc(nm)+'】立绘小窗">'+esc(nm)+'</strong>'):('<strong class="eld-m-nm">'+esc(nm)+'</strong>');
      var topMeta=[rel,lv].concat(infoParts).filter(Boolean).join(' · ');
      var barsH='';
      if(depP){
        var depN=parseInt(depP[0],10)||0,depNote=depP[2]||((isYan&&depN>=65)?'病娇依恋':'');
        barsH+='<div class="eld-mb-r"><span class="eld-mb-l" style="color:#ff9ec0;">依赖</span><div class="eld-mb-t"><div class="eld-mb-f eld-bf-dep" style="width:'+_eldPctS(depP[0],depP[1])+';"></div></div><span class="eld-mb-n">'+depP[0]+'/'+depP[1]+'</span>'+(depNote?('<span class="eld-bar-note" data-bn="'+esc(depNote)+'">'+esc(depNote)+'</span>'):'')+'</div>';
      }
      if(favP){
        barsH+='<div class="eld-mb-r"><span class="eld-mb-l" style="color:#f5b8cc;">好感</span><div class="eld-mb-t"><div class="eld-mb-f eld-bf-fav" style="width:'+_eldPctS(favP[0],favP[1])+';"></div></div><span class="eld-mb-n">'+favP[0]+'/'+favP[1]+'</span>'+(favP[2]?('<span class="eld-bar-note" data-bn="'+esc(favP[2])+'">'+esc(favP[2])+'</span>'):'')+'</div>';
      }
      if(hpP)barsH+='<div class="eld-mb-r"><span class="eld-mb-l">生命</span><div class="eld-mb-t"><div class="eld-mb-f eld-bf-hp" style="width:'+_eldPctS(hpP[0],hpP[1])+';"></div></div><span class="eld-mb-n">'+hpP[0]+'/'+hpP[1]+'</span></div>';
      if(mpP)barsH+='<div class="eld-mb-r"><span class="eld-mb-l">魔力</span><div class="eld-mb-t"><div class="eld-mb-f eld-bf-mp" style="width:'+_eldPctS(mpP[0],mpP[1])+';"></div></div><span class="eld-mb-n">'+mpP[0]+'/'+mpP[1]+'</span></div>';
      var gdH='';
      if(stTxtK)gdH+='<div class="eld-m-full"><span class="eld-k">状态：</span><span style="color:#ffe2ec;">'+esc(stTxtK)+'</span></div>';
      if(locTxtK)gdH+='<div class="eld-m-full"><span class="eld-k">所在：</span><span style="color:#e3d6ae;">'+esc(locTxtK)+'</span></div>';
      if(wpTxtK)gdH+='<div class="eld-m-box eld-m-wbox"><span class="eld-k">武器：</span><span class="eld-m-wv">'+esc(wpTxtK)+'</span></div>';
      if(arTxtK)gdH+='<div class="eld-m-box eld-m-abox"><span class="eld-k">防具：</span><span class="eld-m-av">'+esc(arTxtK)+'</span></div>';
      if(skTxtK)gdH+='<div class="eld-m-full eld-m-skbox"><span class="eld-k">技能：</span><span class="eld-vs eld-m-skv">'+esc(skTxtK)+'</span></div>';
      if(extSegs.length)gdH+='<div class="eld-m-full"><span class="eld-k">备注：</span><span style="color:#c7b88e;">'+esc(extSegs.join(' · '))+'</span></div>';
      var kinLvN=(lv&&lv.match(/(\d+)/))?parseInt(lv.match(/(\d+)/)[1],10):1;
      var kinW=_eldNpcWallet.get(nm,kinLvN,'亲眷 '+rel+' '+infoParts.join(' ')+' '+meta,wTxtK?'财富:'+wTxtK:'','');
      if(!kinW.noWallet){
        gdH+='<div class="eld-m-full eld-npc-wrow"><span class="eld-k">💰 钱袋：</span>'+_eldNpcWallet.fmtPillsHtml(kinW)+'<button type="button" class="eld-npc-wbtn" data-eld-allowance="'+esc(nm)+'" data-eld-arole="亲眷" data-eld-awtxt="'+esc(wTxtK)+'" data-eld-alv="'+kinLvN+'" data-eld-ainfo="'+esc('亲眷 '+rel+' '+infoParts.join(' '))+'">💸 赠予/零花</button></div>';
      }
      var mCtxK=[lv,infoParts.join(' · ')].filter(Boolean).join(' · ');
      return '<details class="eld-m-card eld-kin-card'+(isYan?' is-yan':'')+'" data-kin-nm="'+esc(nm)+'" data-mpdone="1"'+(_openKin[nm]?' open':'')+'>'
        +'<summary class="eld-m-sum"><span>▸ '+(isYan?'🥀 ':'🌷 ')+nmSum+'</span>'+(rel?('<span class="eld-kin-rel">'+esc(rel)+'</span>'):'')+(lv?('<span class="eld-m-lv">'+esc(lv)+'</span>'):'')+'<span class="eld-pres-badge" data-pres="'+esc(presRaw)+'">'+esc(presRaw)+'</span></summary>'
        +'<div class="eld-m-body" data-mctx="'+esc(mCtxK)+'" data-mextra="'+esc(presRaw)+'">'
        +'<div class="eld-m-top"><div>'+nmTop+(topMeta?(' <span class="eld-k">· '+esc(topMeta)+'</span>'):'')+'</div>'+(favP?('<span class="eld-m-fv">♥ 好感 '+favP[0]+'/'+favP[1]+'</span>'):'')+'</div>'
        +(barsH?('<div class="eld-m-bars">'+barsH+'</div>'):'')
        +(gdH?('<div class="eld-m-gd">'+gdH+'</div>'):'')
        +'<button type="button" class="eld-est-open-btn" data-sp-qact="orphanage" style="margin-top:6px;border-color:#b85a7a;color:#ffd8e6;background:linear-gradient(90deg,#381422,#240c16);">🕊️ 打开亲眷陪伴 / 白百合孤儿院面板</button>'
        +'</div></details>';
    }).join('');
    kRow.innerHTML='<span class="eld-sp-lbl" style="color:#f0b8cc;">🏠 亲眷：</span><div class="eld-sp-rval">'+cardsH+'<div class="eld-kin-acts"><span class="clickable eld-kin-qbtn" data-sp-qact="orphanage" style="background:rgba(46,24,34,.82);border:1px solid #8f5c70;color:#f5c4d6;">🕊️ 孤儿院</span><span class="clickable eld-kin-qbtn" data-sp-qact="crisis" style="background:rgba(40,30,14,.82);border:1px solid #8a682e;color:#f2d48a;">🌍 洲际局势</span></div></div>';
  }catch(e){}
})();
renderCollapsibleSkills(card, lvTxt);
renderCollapsibleBag(card, lvTxt);
var tvalTxt0 = (qOne(card, 'eld-sp-tval') || {}).textContent || '', repRowTxt0 = (card.querySelector('.eld-sp-info .eld-v,.custom-eld-sp-info .custom-eld-v') || {}).textContent || '';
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
var _oValTxt = ((qOne(card, 'eld-sp-oval') || {}).textContent || '');
var isHunter = !isVamp && !isNm && !isUnd && !isBeast && !/圣·|魔裔|魅魔|魔狼|魔王|暗精灵|拉弥亚|蛇尾|阿剌克涅|蛛网|真龙|巨龙|龙裔|龙之子|半龙|石像鬼|发条偶|傀儡术士|炽渊|炼狱|真魔|烬火|冥灯|菌灵|狱犬|机械天使|灵体恶魔/.test(pureLv) && /猎魔人|猎魔徽|五印徽记|狼学派|猫学派|狮鹫学派|熊学派|血猎|狩魔人|绯月狩王|见习夜哨/.test(bagTxt + ' ' + pureLv + ' ' + _oValTxt);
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
var _hasRetailShop=!!(_astR&&(/门店[·•]|店长[：:]|货源[：:]/.test(_astTxt)||_astR.querySelector('.eld-ac-retail,.custom-eld-ac-retail')));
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
var _ackedOld=(topWin.localStorage&&_eldLsGet(_ackKey)===_wkId);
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
if (sceneNode) {
var _rosterSet = {}, _rosterArr = [];
function _normRNm(x) { return _eldT2S(String(x || '')).replace(/^[▸►🥀🌷👤\s]+/, '').replace(/[（({][^）)}]*[）)}]/g, '').trim(); }
function _addRNm(x) { var n = _normRNm(x); if (n && n !== '无' && n !== '空' && !_rosterSet[n]) { _rosterSet[n] = true; _rosterArr.push(n); } }
try {
  var _stR0 = (typeof getLatestStat === 'function') ? getLatestStat() : null;
  var _kinR0 = _stR0 ? (_stR0.亲眷 != null ? _stR0.亲眷 : _stR0.子眷) : null;
  var _kinA0 = Array.isArray(_kinR0) ? _kinR0 : (typeof _kinR0 === 'string' ? _kinR0.split(/[;；\n]/) : []);
  _kinA0.forEach(function (e) { _addRNm(String(e || '').split('{')[0]); });
  ['eld-sp-row-partner', 'eld-sp-row-ally', 'eld-sp-row-serv', 'eld-sp-row-slave', 'eld-sp-row-mount', 'eld-sp-row-kin'].forEach(function (rc) {
    var rw = qOne(card, rc); if (!rw) return;
    rw.querySelectorAll('.eld-m-nm, .custom-eld-m-nm').forEach(function (ne) { _addRNm(ne.textContent); });
  });
} catch (e) {}
_rosterArr.sort();
var _scKey = 'v8451@@' + _rosterArr.join('|');
if (sceneNode.getAttribute('data-sdone') !== _scKey) {
if (!sceneNode.getAttribute('data-sc-captured')) {
  sceneNode.setAttribute('data-sc-captured', '1');
  sceneNode._eldScOrigHtml = sceneNode.innerHTML;
  sceneNode.setAttribute('data-sraw-orig', sceneNode.textContent.trim());
}
sceneNode.setAttribute('data-sdone', _scKey);
var _srcBox = doc.createElement('div');
_srcBox.innerHTML = (sceneNode._eldScOrigHtml != null) ? sceneNode._eldScOrigHtml : sceneNode.innerHTML;
var _mCards = Array.prototype.slice.call(_srcBox.querySelectorAll('details.eld-m-card, details.custom-eld-m-card'));
function _isDupSc(nm) {
  var n = _normRNm(nm);
  if (!n) return false;
  if (_rosterSet[n]) return true;
  var b = n.split(/[·•]/)[0].trim();
  return !!(b && b.length >= 2 && _rosterSet[b]);
}
function _mkScChip(nm, lv, fv, bodyTxt) {
if (_isDupSc(nm)) return '';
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
if (_isDupSc(s)) return '';
var pKey0 = _eldResolvePortraitName(s);
if (pKey0) return _mkScChip(s, '', '', '');
return '<span class="eld-scene-pill">👤 ' + esc(s) + '</span>';
}
var nm = m[1].trim(), inside = m[2].trim(), tail = (m[3] || '').trim();
if (_isDupSc(nm)) return '';
var fullIn = tail ? (inside + ' ｜ ' + tail) : inside;
var lvM = fullIn.match(/Lv\.?\s*\d+/i), fvM = fullIn.match(/(?:好感[：:]?\s*|♥\s*)(-?\d+(?:\s*\/\s*\d+)?)/);
var lv = lvM ? lvM[0].replace(/\s+/g, '') : '', fv = fvM ? ('♥ ' + fvM[1].replace(/\s+/g, '')) : '';
var cleanBody = fullIn.replace(/[|｜]+/g, ' ｜ ').replace(/\s{2,}/g, ' ').trim();
return _mkScChip(nm, lv, fv, cleanBody);
}
if (_mCards.length) {
var _outH = [];
Array.prototype.slice.call(_srcBox.childNodes).forEach(function (nd) {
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
var chipH = _mkScChip(nm, lv, fv, bits.join(' ｜ '));
if (chipH) _outH.push(chipH);
} else if (nd.nodeType === 3 || (nd.nodeType === 1 && nd.tagName !== 'BR')) {
var t0 = (nd.textContent || '').replace(/^[;；、,\s]+|[;；、,\s]+$/g, '').trim();
if (t0 && t0 !== '无' && t0 !== '空') _splitScSmart(t0).forEach(function (x) { var h0 = _fmtScPlain(x); if (h0) _outH.push(h0); });
}
});
sceneNode.innerHTML = _outH.length ? _outH.join('') : '无';
} else {
var scRaw = sceneNode.getAttribute('data-sraw') || sceneNode.getAttribute('data-sraw-orig') || _srcBox.textContent.trim();
sceneNode.setAttribute('data-sraw', scRaw);
if (!scRaw || scRaw === '无' || scRaw === '空') { sceneNode.textContent = '无'; }
else {
var scParts = _splitScSmart(scRaw);
sceneNode.innerHTML = scParts.map(_fmtScPlain).filter(Boolean).join('') || '无';
}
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
ec.querySelectorAll('.eld-est-pro-wrap,.custom-eld-est-pro-wrap').forEach(function (pw) {
var pTxt = pw.textContent || '';
if (/\$\d+/.test(pTxt) || !/\d/.test(pTxt)) pw.style.display = 'none';
});
ec.querySelectorAll('.eld-est-food-box,.custom-eld-est-food-box').forEach(function (fb) {
var fTxt = fb.textContent || '';
if (/\$\d+/.test(fTxt) || /^(?:🌾|📦|🍷|💎)?\s*(?:粮储|货仓|血窖|宝窟)[：:]\s*$/.test(fTxt.trim())) fb.style.display = 'none';
});
ec.querySelectorAll('.eld-ship-opt,.custom-eld-ship-opt').forEach(function(sb){
var sv=sb.querySelector('.eld-a-v,.custom-eld-a-v');var st2=sv?(sv.textContent||'').trim():'';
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
bottomWrap.querySelectorAll('.eld-ac-nbr, .custom-eld-ac-nbr').forEach(function (nc) {
try {
var nSum = nc.querySelector('summary'), nBd = nc.querySelector('.eld-a-body, .custom-eld-a-body');
if (!nSum || !nBd) return;
var nNmEl = nSum.querySelector('span');
var estNm = nNmEl ? (nNmEl.textContent || '').replace(/^🗺️\s*/, '').trim() : '';
if (!estNm) return;
var wSig = _eldNpcWallet.getSig();
var nRawAttr = nc.getAttribute('data-nbrraw') || '';
var sigKey = estNm + '|' + nRawAttr + '|' + wSig;
if (nc.getAttribute('data-ntsig') === sigKey && nBd.querySelector('.eld-nbr-trow')) return;
nc.setAttribute('data-ntsig', sigKey);
var lordEl = nBd.querySelector('.eld-a-nm, .custom-eld-a-nm');
var lordTxt = lordEl ? (lordEl.textContent || '').trim() : '';
var probeTxt = nRawAttr || (nc.textContent || '');
var tObj = _eldNpcWallet.getEstateTreasury(estNm, probeTxt, lordTxt);
var tRow = nBd.querySelector('.eld-nbr-trow');
if (!tRow) { tRow = doc.createElement('div'); tRow.className = 'eld-nbr-trow'; nBd.appendChild(tRow); }
tRow.innerHTML = '<span style="color:#d4b878;font-weight:bold;">🏦 领地府库（吞并全额缴获）：</span>' + _eldNpcWallet.fmtPillsHtml(tObj);
} catch (e) {}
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
var presSeg = rawFull.split(/[|｜]/).map(function(x){return x.trim();}).filter(function(x){return x && !/^(?:马鞍|饰品|专长|资质|资质与专长|副职|灵体|财富|钱袋|随身钱袋|携币)[：:]/.test(x);})[0] || '';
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
var mb = qOne(mc, 'eld-m-body'); if (!mb) return;
var mCtx = (mb.getAttribute('data-mctx') || '').trim();
var extRaw0 = (mb.getAttribute('data-mextra') || '').trim();
var skv = qOne(mb, 'eld-m-skv');
if (skv) {
  var _skRawM = (skv.getAttribute('data-skraw') || '').trim();
  if (!_skRawM) {
    var _oldChipsM = skv.querySelectorAll('[data-eld-skill]:not([data-eld-skdrg])');
    if (_oldChipsM && _oldChipsM.length) {
      var _oldArrM = [];
      for (var _oci = 0; _oci < _oldChipsM.length; _oci++) { var _ocv = _oldChipsM[_oci].getAttribute('data-eld-skill'); if (_ocv) _oldArrM.push(_ocv); }
      _skRawM = _oldArrM.join('、');
    } else {
      _skRawM = (skv.textContent || '').trim();
    }
  }
  if (/^\$\d+$/.test(_skRawM)) _skRawM = '无';
  var _cidM = 'def'; try { var _cxM = topWin.SillyTavern && topWin.SillyTavern.getContext && topWin.SillyTavern.getContext(); if (_cxM && _cxM.chatId) _cidM = String(_cxM.chatId); } catch (e) {}
  var _pSigM = _eldProfSig(_cidM);
  var _mNmE = mc.querySelector('.eld-m-nm, .custom-eld-m-nm');
  var _mOwner = _mNmE ? _mNmE.textContent.trim() : '';
  var _mTopE = qOne(mb, 'eld-m-top');
  var _mTopK = _mTopE ? _mTopE.querySelector('.eld-k, .custom-eld-k') : null;
  var _mTopTxt = _mTopK ? _mTopK.textContent.trim() : (_mTopE ? _mTopE.textContent.trim() : '');
  var _mRace = (_mTopTxt + ' ' + mCtx).trim();
  var _mLvM = (mCtx + ' ' + _mTopTxt).match(/Lv\.?\s*(\d+)/i);
  var _mLv = _mLvM ? parseInt(_mLvM[1], 10) : 1;
  var _isDrgM = _eldIsTrueDragon(_mRace, _mOwner);
  var _mSkKey = _skRawM + '@@' + _pSigM + '@@' + (_isDrgM ? ('D' + _mLv) : 'H');
  if (skv.getAttribute('data-skdone') !== _mSkKey) {
    skv.setAttribute('data-skraw', _skRawM);
    skv.setAttribute('data-skdone', _mSkKey);
    var skArr = (_skRawM && _skRawM !== '无' && _skRawM !== '空') ? _skRawM.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean) : [];
    var _humanChipsM = skArr.length ? ('<span class="eld-chip-wrap" style="display:inline-flex;">' + skArr.map(function(sk){
      var pb = _eldParseSkBasic(sk), pf = _eldSkillProfMeta(pb.pureNm, pb.tp, pb.mp, _mOwner, mCtx);
      return '<span class="eld-sk-chip has-pf" style="padding:2px 5px 2.5px;font-size:9.5px;min-width:116px;" data-eld-skill="' + esc(sk) + '" data-eld-ctx="' + esc(mCtx) + '" data-eld-skowner="' + esc(_mOwner) + '"><span class="eld-sk-chip-top"><span>' + esc(sk) + '</span><span class="eld-item-i">ⓘ</span></span>' + _eldRenderProfGauge(pf, true) + '</span>';
    }).join('') + '</span>') : '<span style="font-size:9.5px;color:#8a7a55;">无</span>';
    if (_isDrgM) {
      var _dPackM = _eldGetDragonFormPack(_mLv, _mRace, _mOwner);
      var _dModeM = skv.getAttribute('data-drg-mode') || '';
      if (!_dModeM) _dModeM = /龙化|巨龙形态|真龙形态|完全体巨龙/.test(extRaw0 + ' ' + mCtx + ' ' + _mTopTxt) ? 'dragon' : 'human';
      var _dMetaM = _mRace + '|' + _mLv + '|' + mCtx;
      var _drgChipsM = '<span class="eld-chip-wrap" style="display:inline-flex;">' + _dPackM.skills.map(function(sk){
        var pb = _eldParseSkBasic(sk), pf = _eldSkillProfMeta(pb.pureNm, pb.tp, pb.mp, _mOwner, mCtx);
        var clsD = /^【奥义】/.test(sk) ? ' holy' : '';
        return '<span class="eld-sk-chip has-pf' + clsD + '" style="padding:2px 5px 2.5px;font-size:9.5px;min-width:116px;" data-eld-skill="' + esc(sk) + '" data-eld-ctx="' + esc(mCtx) + '" data-eld-skowner="' + esc(_mOwner) + '" data-eld-skdrg="' + esc(_dMetaM) + '"><span class="eld-sk-chip-top"><span>' + esc(sk) + '</span><span class="eld-item-i">ⓘ</span></span>' + _eldRenderProfGauge(pf, true) + '</span>';
      }).join('') + '</span>';
      skv.innerHTML = '<div style="width:100%;"><div class="eld-drg-sw"><button type="button" class="eld-drg-tab' + (_dModeM !== 'dragon' ? ' act' : '') + '" data-eld-drg-tab="human">👤 人形(' + skArr.length + ')</button><button type="button" class="eld-drg-tab is-drg' + (_dModeM === 'dragon' ? ' act' : '') + '" data-eld-drg-tab="dragon">🐉 龙化(' + _dPackM.skills.length + ')</button></div>'
        + '<div class="eld-drg-pane' + (_dModeM === 'dragon' ? ' hide' : '') + '" data-eld-drg-pane="human">' + _humanChipsM + '</div>'
        + '<div class="eld-drg-pane' + (_dModeM !== 'dragon' ? ' hide' : '') + '" data-eld-drg-pane="dragon">'
        + '<div class="eld-drg-stat">🐉 <b>' + esc(_dPackM.lineage) + '</b>（Lv.' + _dPackM.lv + '）｜🛡️ 龙鳞 <b>' + _dPackM.scalePct + '%</b> · 🐾 龙爪 <b>×' + _dPackM.clawMult.toFixed(2) + '</b> · ✨ 双抗 <b>×0.70</b></div>'
        + _drgChipsM
        + (_dPackM.locked.length ? ('<div class="eld-drg-lock">🔒 后续解锁：' + esc(_dPackM.locked.join(' ｜ ')) + '</div>') : '')
        + '</div></div>';
    } else if (skArr.length) {
      skv.innerHTML = _humanChipsM;
    }
  }
}
var extWrap = qOne(mb, 'eld-m-extwrap');
var extRaw = extRaw0;
if (!mc.getAttribute('data-mdone')) {
mc.setAttribute('data-mdone', '1');
var wv = qOne(mb, 'eld-m-wv'), av = qOne(mb, 'eld-m-av');
if (wv) {
var wt = (wv.textContent || '').trim();
if (wt && !/^(空手|无|赤手)$/.test(wt)) wv.innerHTML = '<span class="eld-m-eqlink" data-eld-item="' + esc(wt) + '" data-eld-ctx="' + esc(mCtx) + '" data-eld-cat="weap">' + esc(wt) + ' <span class="eld-item-i">ⓘ</span></span>';
}
if (av) {
var at = (av.textContent || '').trim();
if (at && !/^(无甲|粗布短衫|无)$/.test(at)) av.innerHTML = '<span class="eld-m-eqlink" data-eld-item="' + esc(at) + '" data-eld-ctx="' + esc(mCtx) + '" data-eld-cat="arm">' + esc(at) + ' <span class="eld-item-i">ⓘ</span></span>';
}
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
}
if (!mc.classList.contains('eld-kin-card') && !mc.classList.contains('custom-eld-kin-card')) {
try {
  var _wSigM = _eldNpcWallet.getSig() + '@@' + extRaw;
  if (mc.getAttribute('data-wlsig') !== _wSigM) {
    mc.setAttribute('data-wlsig', _wSigM);
    var _wNmE = mc.querySelector('.eld-m-nm, .custom-eld-m-nm');
    var _wNm = (_wNmE ? _wNmE.textContent : '').trim();
    var _wTopE = qOne(mb, 'eld-m-top');
    var _wTopTxt = _wTopE ? _wTopE.textContent.trim() : '';
    var _wLvM = (mCtx + ' ' + _wTopTxt).match(/Lv\.?\s*(\d+)/i);
    var _wLv = _wLvM ? parseInt(_wLvM[1], 10) : 1;
    var _wRowEl = mc.closest ? mc.closest('.eld-sp-rrow, .custom-eld-sp-rrow') : null;
    var _wRowCls = _wRowEl ? (_wRowEl.className || '') : '';
    var _wRowLblE = _wRowEl ? qOne(_wRowEl, 'eld-sp-lbl') : null;
    var _wRowLbl = (_wRowLblE ? _wRowLblE.textContent : '').replace(/[：:\s]+$/g, '').trim();
    var _isMountRow = /eld-sp-row-mount/.test(_wRowCls) || /坐骑|夜兽/.test(_wRowLbl);
    var _isFriendlyRow = /eld-sp-row-(?:partner|ally|serv)/.test(_wRowCls) || /伴侣|队友|仆从|血仆/.test(_wRowLbl);
    var _expWM = extRaw.match(/(?:^|[|｜])\s*(?:财富|钱袋|随身钱袋|携币)[：:]\s*([^|｜]+)/);
    var _expWStr = _expWM ? _expWM[1].trim() : '';
    var _wInfo = (_wRowLbl + ' ' + _wTopTxt + ' ' + mCtx + ' ' + extRaw).trim();
    var _wObj = _eldNpcWallet.get(_wNm, _wLv, _isMountRow ? (_wTopTxt + ' ' + mCtx) : _wInfo, _expWStr ? ('财富:' + _expWStr) : '', '');
    var _wHost = extWrap || qOne(mb, 'eld-m-gd');
    if (_wHost) {
      var _oldW = _wHost.querySelector('.eld-m-wrow');
      if (_wObj.noWallet) {
        if (_oldW) _oldW.remove();
      } else {
        if (!_oldW) {
          _oldW = doc.createElement('div');
          _oldW.className = 'eld-m-extrow eld-npc-wrow eld-m-wrow';
          _wHost.appendChild(_oldW);
        }
        var _roleClean = _wRowLbl.replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, '').trim() || '伙伴';
        var _allowBtn = _isFriendlyRow ? ('<button type="button" class="eld-npc-wbtn" data-eld-allowance="' + esc(_wNm) + '" data-eld-arole="' + esc(_roleClean) + '" data-eld-awtxt="' + esc(_expWStr) + '" data-eld-alv="' + _wLv + '" data-eld-ainfo="' + esc(_wInfo) + '">💸 赠予/零花</button>') : '';
        _oldW.innerHTML = '<span class="eld-k">💰 钱袋：</span>' + _eldNpcWallet.fmtPillsHtml(_wObj) + _allowBtn;
        if (extWrap) extWrap.style.display = 'block';
      }
    }
  }
} catch (_we) {}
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
var _nExt=ps.slice(6).filter(function(x){return x&&!/^(?:府库|国库|财库|库藏|财富)[：:]/.test(x);});
out.push('<details class="eld-a-card eld-ac-nbr" data-nbrraw="'+esc(it)+'"><summary class="eld-a-sum"><span>🗺️ '+esc(nm)+'</span><span class="eld-a-sub">['+esc(ps[0])+']</span><span class="eld-nbr-rel">'+esc(ps[2].replace(/^关系[：:]/,''))+'</span></summary><div class="eld-a-body"><div class="eld-nbr-sec"><div class="eld-nbr-sh">👑 邻主档案</div><div><strong class="eld-a-nm">'+esc(ps[1].replace(/^领主[：:]/,''))+'</strong></div><div class="eld-a-v">'+esc(ps[2])+'</div></div><div class="eld-nbr-sec"><div class="eld-nbr-sh">🏰 领地概况（'+esc(nm)+' · '+esc(ps[0])+'）</div><div class="eld-a-gd"><div class="eld-a-box">'+esc(ps[3])+'</div><div class="eld-a-box">'+esc(ps[4])+'</div><div class="eld-m-full">'+esc(ps[5])+(_nExt.length?(' · '+esc(_nExt.join(' · '))):'')+'</div></div></div></div></details>');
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
var _ELD_PORTRAIT_ALIAS={"凝雪":"苏凝雪","Florence":"芙萝伦丝","碧波领航员":"芙萝伦丝","Matilda":"玛蒂尔达","绯焰炮娘":"玛蒂尔达","Scarlett":"斯卡蕾特","黑帆魅影":"斯卡蕾特","Pella":"佩拉","珊瑚拾宝娘":"佩拉","Corinna":"科琳娜","蒸汽兔匠":"科琳娜","Nereia":"奈丽雅","浪涛吟唱者":"奈丽雅","Amira":"阿米拉","星井观星巫女":"阿米拉","Tamara":"塔玛拉","烈阳锻炉之狮":"塔玛拉","Janna":"迦娜","琥珀盐泉老板娘":"迦娜","Nadia":"娜迪亚","残帆毒蝎姬":"娜迪亚","Yasmin":"雅斯敏","丝路驼铃领队":"雅斯敏","Nefertari":"妮菲塔丽","沉沙守陵圣女":"妮菲塔丽","Lucille":"露西尔","圣银守誓者":"露西尔","Christine":"克里斯汀","绯烬女爵":"克里斯汀","流浪剑士巫妖":"尼希尔","晨露守铃娘":"蜜铃","巡原采盐娘":"铃薇","寒冰抱坛兔":"雪糯","冰窖守酒师":"米霜","橡果怪力妖精":"青芽","铃兰哭包药灵":"铃露","Nihil":"尼希尔","余生剑士":"尼希尔","Miling":"蜜铃","Lingwei":"铃薇","Xuenuo":"雪糯","Mishuang":"米霜","Qingya":"青芽","Linglu":"铃露","馄饨":"空条馄饨","Sarah":"莎拉","赤狼女王":"莎拉","Nana":"娜娜","小红":"娜娜","灵罗娃娃":"格温","艾玛":"修女艾玛","白露":"掌柜白露","汉克":"老木匠汉克","老杰克":"潜渊老杰克","维斯珀":"维斯珀·暗潮","泡芙":"帕芙","小泡芙":"帕芙","格雷":"灰鼠","艾斯特尔":"艾丝特尔","塞西莉亚":"赛西莉亚","赛勒涅":"塞勒涅","赛壬娜":"塞壬娜","赛拉菲娜":"塞拉菲娜","赛拉斯":"塞拉斯","赛西尔":"塞西尔","赛薇拉":"塞薇拉","塞琳":"赛琳","塞蕾娜":"赛蕾娜","希尔薇":"希尔薇娅","艾尔菲":"艾尔菲娜","银枝婆婆":"银枝","阿瑶":"瑶瑶","贝阿特丽丝":"贝阿朵莉丝","维蕾娜·圣罗兰":"维蕾娜","艾莉希亚·圣瓦伦丁":"艾莉希亚","奥蕾莉丝·蒂娜":"奥蕾莉丝","贝拉·冯·海因茨":"贝拉","洛兰伯爵":"洛兰","玛莎大婶":"玛莎","大副老约翰":"老约翰","珊瑚姬":"米拉蕾娅","绯雪圣礼使":"诺艾尔","圣诞老人":"诺艾尔","女圣诞老人":"诺艾尔","莉薇":"奥莉薇亚","奥莉":"奥莉薇亚","花婆梅根":"梅根","麦饼摊阿婆":"梅根","车夫鲍勃":"鲍勃","老车夫":"鲍勃","卖花婆":"艾达","鹿裔卖花婆":"艾达","鞋匠皮特":"皮特","老修鞋匠":"皮特","码头工达伦":"达伦","吟游诗人里昂":"里昂","渔娘阿杏":"阿杏","吉姆":"老吉姆","绯冠魅皇":"莉丝贝特","法莉谢尔":"莉丝贝特","赤狱女王":"赫卡蒂娅","赤曜焚冠":"赫卡蒂娅","黑曜大锻主":"维尔加","暗砂摆渡主":"冥织","星门大狱长":"刻尔维娅","审讯女官":"赛芙琳","绯伞女大公":"莫莉亚","赤冠圣焰":"赫斯缇亚","白雪圣咏":"克莉丝塔","黑曜圣雷":"雷欧妮","晨辉双圣":"阿芙罗拉","熔雷女爵":"伊格妮丝","极夜星冰":"西尔维娜","圣渊暗冕":"索拉娅","断骨债母":"莫妮娅","伪善白莲":"德丽莎","血账修女":"德丽莎","欺雪绿茶":"达芙妮","剥皮金丝雀":"尤金妮娅","坠崖笑鸦":"帕梅拉","枯叶疯精":"罗薇娜","赤海剥帆":"卡门","沙海榨水":"法蒂玛","溺歌暗礁":"娜奥米","黑蛛毒寡妇":"莎乐美","碎瓷毒娘":"米涅瓦","血浴屠爵":"奥黛丽","篡魂冰后":"罗克珊娜","暴虐赤鳞":"蕾吉娜","赤链焚魂":"耶洗别","Susie":"苏茜","三红":"三红娘","艾克西亚":"三红娘","Exia":"三红娘","能天使艾克西亚":"三红娘","荒原笑刃":"飒牙","盐晶向导":"赭砂","暗网巧织":"绛丝","金瞳鉴矿":"金爪","巨釜烤娘":"奥格娜","暖绒祭祝":"乌尔莎","蜜露凝晶":"沫儿","雾叶调香":"岚苔","骨殿守灯":"奈莎","银鬃盾哨":"芬妮","虹彩星羽":"虹翎","熔炉犬匠":"赫拉","菲菈":"菲菈·贝薇娅","贝薇娅":"菲菈·贝薇娅","Fiera":"菲菈·贝薇娅","Fiera·Belva":"菲菈·贝薇娅","执炎蛇姬":"清姬","Kiyohime":"清姬","Elizabeth":"伊丽莎白","蛮牛千金":"伊丽莎白","Theresa":"特蕾莎","Grace":"格蕾丝","Angelica":"安洁莉卡","Lydia":"莉迪亚","Sophie":"苏菲","Hannah":"汉娜","Ruby":"露比","Hanguang":"含光","白翼叛徒":"含光","Tiphos":"提芙娥斯"};
var _ELD_PORTRAIT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["丝缇娜","伊丽丝","伊瑟琳","伊芙琳","伊莎贝拉","佩妮","修女艾玛","克劳德","克劳迪娅","克拉拉","克洛伊","克莱尔","克蕾雅","凛晶","加雷斯","卡洛琳","卡特琳娜","卡珊德拉","卡琳娜","卡蜜拉","卢克蕾齐娅","可可","叽咕","塞勒涅","塞壬娜","塞拉斯","塞拉菲娜","塞莱斯蒂娅","塞薇拉","塞西尔","夏洛特","夜璃","奥古斯都","奥德里奇","奥菲莉亚","奥萝拉","奥蕾莉丝","妮可拉","安洁","小铛","巴克","巴博萨","巴尔克","巴尔萨泽","巴顿","布伦希尔德","布伦达","布蕾尔","希娅","希尔芙","希尔菲","希尔薇娅","希尔达","希波吕忒","希露","帕芙","幽璃","幽纱","德拉科","扎哈拉","托比","掌柜白露","星岚","星璃","星遥","晴羽","朱迪思","枫影","格温","格温多琳","梅琳","梅菲丝","汐雅","沙琳","洛兰","洛琳","洛蒂","洛蕾莱","涅菲莉娅","温蒂","潜渊老杰克","灰鼠","炽绒","烈影","烬翼","爱茵莱斯特","玛拉基","玛格丽特","玛格达","玛琳娜","玛莎","珀光","珊妮","琴音","瑟琳娜","瑶瑶","璃月","瓦伦","瓦伦蒂娜","瓦尔基娅","瓦莱丽亚","白果","碎岩","科莱特","米娅","米拉蕾娅","米拉贝尔","米莉","米莉亚","米蕾娅","米露","粟米","糯糯","索兰雅","索林","索菲亚","织月","绒雪","绯夜","绯晶","绯莉娅","绯蕊","维克托","维多利亚","维奥莱特","维拉","维斯珀·暗潮","维蕾娜","绵朵","缇娅","罗莎琳德","翠蔓","翠鳞","老木匠汉克","老约翰","艾丝特尔","艾尔菲娜","艾拉丝","艾琳娜","艾莉希亚","艾莉诺","艾薇琳","芙兰卡","芙洛拉","芙蕾丝","芙蕾雅","芬里尔娅","芷兰","莉亚娜","莉兹","莉莉丝","莉莉姆","莉莉安","莉薇娅","莓糖","莫德","莫瑞丝","莫甘娜","莫里斯","莱拉","莹泡","菲奥娜","菲尔","菲莉丝","菲雪","萝丝","萨菲拉","蒂芙尼","蕾娜","蕾拉妮","蕾欧娜","蕾蒂西亚","蕾雯","薇尔","薇薇安","西格莉德","诺克蒂娅","诺拉","诺薇娅","贝拉","贝琳达","贝阿朵莉丝","赛琳","赛蕾娜","赛西莉亚","赤岩","赤璃","赫莲娜","银枝","阿塔兰忒","阿斯塔莉亚","阿斯特丽德","阿斯特拉","阿莱莎","阿黛尔","雪绒","雪莉","雷娜塔","霜翼","露娜","露米娜","露芽","露蜜儿","露西娅","露露","风铃","黛安娜","黛西","诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆","露西尔","克里斯汀","空条馄饨","莎拉","娜娜","尼希尔","蜜铃","铃薇","雪糯","米霜","青芽","铃露","芙萝伦丝","玛蒂尔达","斯卡蕾特","佩拉","科琳娜","奈丽雅","阿米拉","塔玛拉","迦娜","娜迪亚","雅斯敏","妮菲塔丽","切莱丝特","比安卡","索蕾娅","佩特拉","缪琳","洛蕾塔","瓦妮莎","珂赛特","娜塔莎","洛伦佐"]);
var _ELD_PORTRAIT2_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆"]);
function _eldIsPortraitCdnOn(){
try{var v=_eldLsGet('eld_vn_cdn');if(v==='1')return true;if(v==='0')return false;}catch(e){}
return !!_ELD_PORTRAIT_CDN_ENABLED;
}
if(_ELD_P5_COMMIT){Object.keys(_ELD_PORTRAIT5_SET).forEach(function(k){_ELD_PORTRAIT_SET[k]=1;});}
if(_ELD_P7_COMMIT){Object.keys(_ELD_PORTRAIT7_SET).forEach(function(k){_ELD_PORTRAIT_SET[k]=1;});}
if(_ELD_P8_COMMIT){Object.keys(_ELD_PORTRAIT8_RM).forEach(function(k){_ELD_PORTRAIT_SET[k]=1;});Object.keys(_ELD_PORTRAIT8_ZIJI).forEach(function(k){_ELD_PORTRAIT_SET[k]=1;});}
function _eldGetVnStyle(){
var defSt=_ELD_RM_COMMIT?'rm':'nai5b';
try{var v=String(_eldLsGet('eld_vn_style')||defSt);if(v==='rm'||v==='nai5b'||v==='nai5'||v==='nai45'||v==='rand')return v;}catch(e){}
return defSt;
}
function _eldGetVnPins(){
try{var p=JSON.parse(_eldLsGet('eld_vn_pins')||'{}');if(p&&typeof p==='object')return p;}catch(e){}
return {};
}
function _eldSetVnPin(canon,vid){
try{var p=_eldGetVnPins();if(vid)p[canon]=String(vid);else delete p[canon];_eldLsSet('eld_vn_pins',JSON.stringify(p));}catch(e){}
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
if(_eldLsGet('eld_vn_n5_mf_c')===_ELD_N5_COMMIT){
var _mfC=JSON.parse(_eldLsGet('eld_vn_n5_mf')||'null');
if(_mfC){var _mp=_eldParseN5Mf(_mfC);topWin.__eldNai5Mf=_mp;topWin.__eldNai5Multi=_mp.multi;}
}
if(_eldLsGet('eld_vn_n5b_mf_c')===_ELD_N5B_COMMIT){
var _mfCb=JSON.parse(_eldLsGet('eld_vn_n5b_mf')||'null');
if(_mfCb){var _mpb=_eldParseN5Mf(_mfCb);topWin.__eldNai5bMf=_mpb;topWin.__eldNai5bMulti=_mpb.multi;}
}
}catch(e){}
var _ELD_N5A_INIT=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=[a[i]+'.webp',a[i]+'_2.webp'];return {totalFiles:330,multiCount:a.length,multi:m};})(["丝黛拉","伊索尔德","佩妮","克拉拉","凛晶","卡琳娜","卡蜜拉","卡西娅","卢克蕾齐娅","可可","塞勒涅","塞壬娜","塞莱斯蒂娅","塞薇拉","奥菲莉亚","奥萝拉","妮可拉","安洁","巴博萨","巴尔克","布伦希尔德","布伦达","布蕾尔","希娅","希尔瓦娜","希尔芙","希尔菲","帕芙","星汐","梅根","梅菲丝","洛琳","洛蕾莱","涅菲莉娅","烬翼","玛尔菲","珀光","琴音","瑟琳娜","瑶瑶","米拉蕾娅","米莉亚","糯糯","索菲亚","织月","绒雪","绯晶","维斯塔","绵朵","缇娅","罗莎琳德","翠蔓","翠鳞","老吉姆","芙蕾丝","莉莉姆","莉莉安","莹泡","菲奥娜","萨菲拉","蒂芙尼","蕾拉妮","薇奥拉","诺克蒂娅","贝琳达","贝阿朵莉丝","赤岩","赫莲娜","阿丽亚","阿莱莎","霜翼","露娜","露米娜","露芽","露蜜儿","露西娅","露露","黛西"]);
var _ELD_N5B_INIT=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=[a[i]+'.webp',a[i]+'_2.webp'];return {totalFiles:445,multiCount:a.length,multi:m};})(["丝缇娜","丝黛拉","伊瑟琳","伊索尔德","伊芙蕾","伊莎贝拉","伊莲娜","凛晶","凯瑟琳","卡拉","卡特琳娜","卡琳娜","卡蜜拉","卡西娅","卢克蕾齐娅","可可","塞壬娜","塞拉菲尔","塞莱斯蒂娅","塞薇拉","塞西尔","夏洛特","奥莉薇亚","奥菲莉亚","奥蕾拉","妮可拉","尤菲","巴博萨","巴尔克","巴尔萨泽","布伦希尔德","布兰琪","希娅","希尔瓦娜","希尔芙","希尔菲","希尔薇娅","希尔达","希波吕忒","希露","帕芙","幽璃","德拉科","扎哈拉","星岚","星汐","星璃","星遥","晴羽","枫影","格温","格温多琳","格蕾塔","梅琳","梅菲丝","汐琳","汐雅","沙琳","法芙娜","洛琳","洛蕾莱","海伦娜","涅菲莉娅","温妮","温蒂","炽绒","烈影","烬翼","爱茵莱斯特","玛尔菲","玛拉基","玛格丽特","珀光","珊妮","琴音","瑟兰","瑟琳娜","瑟莉丝","瑶瑶","璃月","瓦伦","瓦伦蒂娜","瓦尔基娅","瓦莱丽亚","白果","皮特","科莱特","米娅","米拉蕾娅","米拉贝尔","米洛拉","米莉","米莉亚","米蕾娅","米露","粟米","索兰雅","索林","索菲亚","织月","绒雪","绯夜","绯晶","绯莉娅","绯蕊","维克托","维多利亚","维奥莱特","维拉","维斯塔","维斯珀·暗潮","维罗妮卡","维蕾娜","绵朵","缇娅","翠蔓","翠鳞","老吉姆","艾丝特尔","艾尔莎","艾拉丝","艾琳娜","艾米雅","艾莉希亚","艾薇琳","艾达","芙洛拉","芙蕾丝","芙蕾雅","芬里尔娅","芷兰","莉亚娜","莉兹","莉莉姆","莉莉安","莓糖","莫妮卡","莫瑞丝","莫甘娜","莫里斯","莱拉","莹泡","菲奥娜","菲尔","菲莉丝","萨菲拉","蒂芙尼","蕾娜","蕾拉妮","蕾欧娜","蕾蒂西亚","蕾雯","薇奥拉","薇尔","薇薇安","西格莉德","诺克蒂娅","诺拉","诺艾尔","诺薇娅","贝拉","贝阿朵莉丝","赛琳","赛蕾娜","赛西莉亚","赤岩","赤璃","赫莲娜","里昂","银枝","阿丽亚","阿塔兰忒","阿撒托莉","阿斯塔莉亚","阿斯特丽德","阿斯特拉","阿杏","阿莱莎","阿黛尔","雪绒","雪莉","雷娜塔","霜翼","露丝卡","露娜","露米娜","露芽","露蜜儿","露西娅","露露","风铃","黛安娜","黛西"]);
if(!topWin.__eldNai5Mf||!topWin.__eldNai5Mf.totalFiles){topWin.__eldNai5Mf=_ELD_N5A_INIT;topWin.__eldNai5Multi=_ELD_N5A_INIT.multi;}
if(!topWin.__eldNai5bMf||!topWin.__eldNai5bMf.totalFiles){topWin.__eldNai5bMf=_ELD_N5B_INIT;topWin.__eldNai5bMulti=_ELD_N5B_INIT.multi;}

if(!topWin.__eldRandPick)topWin.__eldRandPick={};
function _eldFetchOneMf(bases,commit,lsKey,lsCKey,mfProp,multiProp,force){
try{if(!force&&_eldLsGet(lsCKey)===commit&&topWin[mfProp]&&topWin[mfProp].totalFiles)return Promise.resolve(true);}catch(e){}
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
try{_eldLsSet(lsKey,JSON.stringify(d));_eldLsSet(lsCKey,commit);}catch(e){}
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
var customUrl='';try{var pm=JSON.parse(_eldLsGet('eld_npc_portraits')||'{}')||{};customUrl=String(pm[spk]||pm[canon]||'').trim();}catch(e){}
if(customUrl)vs.push({id:'custom:'+canon,style:'custom',label:'自定义',urls:[customUrl]});
if(_eldIsPortraitCdnOn()&&_ELD_P5_COMMIT&&_ELD_PORTRAIT5_SET[canon]){
vs.push({id:'rm:'+canon+'.webp',style:'rm',label:'RM主',urls:_eldMakeCdnUrls(_ELD_PORTRAIT5_N5B_BASES,canon+'.webp')});
if(!_ELD_P5_SINGLE_B[canon])vs.push({id:'rm:'+canon+'_2.webp',style:'rm',label:'RM副',urls:_eldMakeCdnUrls(_ELD_PORTRAIT5_N5B_BASES,canon+'_2.webp')});
vs.push({id:'nai5b:'+canon+'.webp',style:'nai5b',label:'自己主',urls:_eldMakeCdnUrls(_ELD_PORTRAIT5_N5_BASES,canon+'.webp')});
if(!_ELD_P5_SINGLE_A[canon])vs.push({id:'nai5b:'+canon+'_2.webp',style:'nai5b',label:'自己副',urls:_eldMakeCdnUrls(_ELD_PORTRAIT5_N5_BASES,canon+'_2.webp')});
vs.push({id:'nai45:'+canon+'.webp',style:'nai45',label:'经典',urls:_eldMakeCdnUrls(_ELD_PORTRAIT5_BASES,canon+'.webp')});
}else if(_eldIsPortraitCdnOn()&&_ELD_P8_COMMIT&&(_ELD_PORTRAIT8_RM[canon]||_ELD_PORTRAIT8_ZIJI[canon])){
var p8r=_ELD_PORTRAIT8_RM[canon]||0,p8z=_ELD_PORTRAIT8_ZIJI[canon]||0,p8ex=_ELD_P8_RM_EXTRA[canon]||null;
if(p8ex&&p8ex.length){
for(var e8=0;e8<p8ex.length;e8++){
vs.push({id:'rm8:'+p8ex[e8],style:'rm',label:'RM新版#'+(e8+1),urls:_eldMakeCdnUrls(_ELD_PORTRAIT8_RM_BASES,p8ex[e8])});
}
}
for(var r8=1;r8<=p8r;r8++){
var rLbl=p8ex?('RM旧版#'+r8):((canon==='三红娘'&&r8<=2)?('RM精修#'+r8):('RM精绘#'+r8));
var r8f=(r8===1&&_ELD_P8_NO1[canon])?(canon+'.webp'):(canon+'_'+r8+'.webp');
vs.push({id:'rm8:'+r8f,style:'rm',label:rLbl,urls:_eldMakeCdnUrls(_ELD_PORTRAIT8_RM_BASES,r8f)});
}
for(var z8=1;z8<=p8z;z8++){
var z8f=(z8===1&&_ELD_P8_NO1[canon])?(canon+'.webp'):(canon+'_'+z8+'.webp');
vs.push({id:'ziji8:'+z8f,style:'nai5b',label:'自己·新绘#'+z8,urls:_eldMakeCdnUrls(_ELD_PORTRAIT8_ZIJI_BASES,z8f)});
}
if(_ELD_P7_V830_COMMIT&&_ELD_PORTRAIT7_V830_SET[canon]){
var p7vc=_ELD_PORTRAIT7_V830_SET[canon]||1;
vs.push({id:'p7v830:'+canon+'.webp',style:'nai5',label:'原设专属',urls:_eldMakeCdnUrls(_ELD_PORTRAIT7_V830_BASES,canon+'.webp')});
for(var p7vj=2;p7vj<=p7vc;p7vj++){
vs.push({id:'p7v830:'+canon+'_'+p7vj+'.webp',style:'nai45',label:'原设#'+p7vj,urls:_eldMakeCdnUrls(_ELD_PORTRAIT7_V830_BASES,canon+'_'+p7vj+'.webp')});
}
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
}else if(_eldIsPortraitCdnOn()&&_ELD_P7_V830_COMMIT&&_ELD_PORTRAIT7_V830_SET[canon]){
var p7vCnt=_ELD_PORTRAIT7_V830_SET[canon]||1;
vs.push({id:'p7v830:'+canon+'.webp',style:'rm',label:(p7vCnt>1?'主绘':'专属立绘'),urls:_eldMakeCdnUrls(_ELD_PORTRAIT7_V830_BASES,canon+'.webp')});
for(var p7vi=2;p7vi<=p7vCnt;p7vi++){
vs.push({id:'p7v830:'+canon+'_'+p7vi+'.webp',style:'nai5b',label:'立绘#'+p7vi,urls:_eldMakeCdnUrls(_ELD_PORTRAIT7_V830_BASES,canon+'_'+p7vi+'.webp')});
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
Object.keys(_ELD_PORTRAIT7_V830_SET||{}).forEach(function(k){km[k]=1;});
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
topWin.__eldPortrait7V830Set=_ELD_PORTRAIT7_V830_SET;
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
if(!ignoreArrToggle){try{if(_eldLsGet('eld_loc_card')==='0')return [];}catch(e){}}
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
try{if(_eldLsGet('eld_vn_stage')==='0')return '';}catch(e){}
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
var folded=false;try{folded=_eldLsGet('eld_vn_stage_fold')==='1';}catch(e){}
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
for(var _vi2=0;_vi2<vs.length;_vi2++){var _t0=vs[_vi2];if((_isRm&&_t0.style==='rm'&&(_t0.id==='rm:'+_tail||_t0.id==='rm8:'+_tail))||(_isZj&&(_t0.id==='ziji:'+_tail||_t0.id==='ziji8:'+_tail))||(_isN5b&&(_t0.style==='nai5b'||_t0.style==='rm')&&(_t0.id==='nai5b:'+_tail||_t0.id==='rm:'+_tail))||(_isN5&&(_t0.style==='nai5'||_t0.style==='nai5b')&&(_t0.id==='nai5:'+_tail||_t0.id==='nai5b:'+_tail))||(!_isRm&&!_isZj&&!_isN5b&&!_isN5&&_t0.style==='nai45')){vIdx=_vi2;break;}}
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
var vw=Math.floor(topWin.innerWidth||(doc.documentElement&&doc.documentElement.clientWidth)||360);
var vh=Math.floor(topWin.innerHeight||(doc.documentElement&&doc.documentElement.clientHeight)||640);
var tb=doc.getElementById('top-bar')||doc.getElementById('top-settings-holder'),tbB=0;
if(tb&&tb.getBoundingClientRect){var tr=tb.getBoundingClientRect();if(tr&&tr.height>0&&tr.bottom>0&&tr.bottom<120)tbB=Math.ceil(tr.bottom);}
var topPad=Math.max(54,tbB+12),botPad=18;
ov.style.setProperty('padding-top',topPad+'px','important');
ov.style.setProperty('padding-bottom',botPad+'px','important');
var barH=(barEl&&barEl.offsetHeight)?barEl.offsetHeight:56;
var stH=(stageEl&&stageEl.clientHeight>60)?stageEl.clientHeight:Math.max(160,vh-topPad-botPad-barH-22);
var stW=(stageEl&&stageEl.clientWidth>60)?stageEl.clientWidth:Math.max(160,vw-24);
if(imgEl){
imgEl.style.setProperty('max-height',Math.max(140,Math.min(stH,vh-topPad-botPad-barH-16))+'px','important');
imgEl.style.setProperty('max-width',Math.max(140,Math.min(stW,vw-24))+'px','important');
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
if(imgEl){imgEl.addEventListener('load',syncLbSize);}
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
(doc.documentElement||doc.body).appendChild(ov);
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
try{_eldLsSet('eld_arr_fold',af?'1':'0');}catch(e){}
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
try{_eldLsSet('eld_vn_stage_fold',nf?'1':'0');}catch(e){}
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
var savedN=_eldLsGet('eld_player_name_'+cid);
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
  var KEY='eld_prose_theme',LOC_KEY='eld_prose_loc_auto';
  var ORDER=['auto','gold','violet','frost','sanhong','off'];
  function get(){try{var v=_eldLsGet(KEY)||'auto';return ORDER.indexOf(v)!==-1?v:'auto';}catch(e){return 'auto';}}
  function isLocAuto(){try{return _eldLsGet(LOC_KEY)!=='0';}catch(e){return true;}}
  function refreshAll(){
    try{
      ensureStatusCss();
      var chat=doc.getElementById('chat');
      if(chat)chat.querySelectorAll('.mes').forEach(function(m){applyProseFrame(m);});
      if(typeof topWin.__eldSyncPtBtn==='function')topWin.__eldSyncPtBtn();
    }catch(e){}
  }
  function set(v){
    var nv=String(v||'auto');
    try{_eldLsSet(KEY,nv);}catch(e){}
    if(nv!=='off'){
      try{_eldLsSet('eld_prose_ui','1');}catch(e){}
      doc.body.classList.add('eld-prose-on');
      if(typeof topWin.__eldSyncProseBtn==='function')topWin.__eldSyncProseBtn(true);
    }
    refreshAll();
  }
  function setLocAuto(on){
    try{_eldLsSet(LOC_KEY,on?'1':'0');}catch(e){}
    refreshAll();
  }
  function cycle(){
    var cur=get(),idx=ORDER.indexOf(cur);
    var next=ORDER[(idx+1)%ORDER.length];
    set(next);
    return next;
  }
  function getLatestLoc(){
    try{
      var st=(typeof getLatestStat==='function')?getLatestStat():null;
      if(st&&st.所在地&&String(st.所在地).trim())return String(st.所在地).trim();
    }catch(e){}
    try{
      var locs=doc.querySelectorAll('#chat .eld-sp-loc,#chat .custom-eld-sp-loc');
      if(locs&&locs.length)return String(locs[locs.length-1].textContent||'').trim();
    }catch(e){}
    return '';
  }
  function detectLocTheme(locStr){
    var loc=_eldT2S(String(locStr||'').trim());
    if(!loc)return null;
    if(/血族|暗夜血堡|血堡|血城|血月|猩红|苍月/.test(loc))return {theme:'sanhong',banner:'🦇 血族夜宴 · 绯红诗章',badge:'📍血族地域'};
    if(/炽渊|炼狱|灰烬|熔岩|赤曜|焦铜|血契暗市|暗炉/.test(loc))return {theme:'sanhong',banner:'🔥 炽渊炼狱 · 赤曜血典',badge:'📍炼狱地域'};
    if(/魔境|魅魔|魔族|魅影|魔王|魔宫|永夜|暗精灵|深渊|魔窟|魔巢/.test(loc))return {theme:'violet',banner:'✧ 魔境星穹 · 魅影秘典',badge:'📍魔族地域'};
    if(/极北|龙域|龙巢|龙脊|霜铁|凛冬|雪山|圣脊|冰渊|寒晶|冰霜|极光|雪冠/.test(loc))return {theme:'frost',banner:'❄️ 极北龙域 · 霜雪编年',badge:'📍龙域地域'};
    if(/圣都|白荆棘|大圣堂|帝都|皇城|施疗院|圣殿|白露溪|晨曦广场|圣辉/.test(loc))return {theme:'gold',banner:'⚜️ 圣都圣辉 · 鎏金诗章',badge:'📍圣都地域'};
    return null;
  }
  function getActiveLocLabel(){
    if(!isLocAuto())return '地点识别已关';
    var hit=detectLocTheme(getLatestLoc());
    return hit?hit.badge:'默认随皮肤';
  }
  return {get:get,set:set,cycle:cycle,refreshAll:refreshAll,isLocAuto:isLocAuto,setLocAuto:setLocAuto,detectLocTheme:detectLocTheme,getLatestLoc:getLatestLoc,getActiveLocLabel:getActiveLocLabel};
})();
function applyProseFrame(mesEl){
try{
  if(!mesEl||mesEl.getAttribute('is_user')==='true')return;
  var txtEl=mesEl.querySelector('.mes_text');if(!txtEl)return;
  var midAttr=mesEl.getAttribute('mesid'),mid=(midAttr!==null&&midAttr!=='')?parseInt(midAttr,10):-1;
  if(txtEl.querySelector('iframe[srcdoc*="降临铭刻"]')||(mid===0&&(txtEl.textContent||'').indexOf('[降临铭刻]')!==-1)){
    txtEl.removeAttribute('data-eld-ptheme');
    var oh0=txtEl.querySelector(':scope > .eld-pt-head');if(oh0)oh0.remove();
    return;
  }
  var ptApi=topWin.__eldProseTheme;
  var pref=(ptApi&&ptApi.get())||'auto';
  if(pref==='off'||!doc.body.classList.contains('eld-prose-on')){
    txtEl.removeAttribute('data-eld-ptheme');
    var oh1=txtEl.querySelector(':scope > .eld-pt-head');if(oh1)oh1.remove();
    return;
  }
  var rawMes='';
  try{var ctx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(ctx&&Array.isArray(ctx.chat)&&mid>=0&&ctx.chat[mid])rawMes=String(ctx.chat[mid].mes||'');}catch(e){}
  var isSanhong=/<ta_(?:zh|en|ja|ko|hub|choices)\b|<bbs_(?:start|end)\b/i.test(rawMes)||!!txtEl.querySelector('ta_zh,ta_en,ta_ja,ta_ko,bbs_start,bbs_end');
  var isBilingual=/<ta_(?:en|ja|ko|fr|de)\b/i.test(rawMes)||!!txtEl.querySelector('ta_en,ta_ja,ta_ko,ta_fr,ta_de');
  var theme=pref,locHit=null;
  if(pref==='auto'){
    if(isSanhong){
      theme='sanhong';
    }else if(ptApi&&ptApi.isLocAuto&&ptApi.isLocAuto()){
      locHit=ptApi.detectLocTheme(ptApi.getLatestLoc());
      if(locHit)theme=locHit.theme;
      else if(doc.body.classList.contains('eld-skin-frost'))theme='frost';
      else if(doc.body.classList.contains('eld-skin-crimson'))theme='sanhong';
      else theme='gold';
    }else{
      if(doc.body.classList.contains('eld-skin-frost'))theme='frost';
      else if(doc.body.classList.contains('eld-skin-crimson'))theme='sanhong';
      else theme='gold';
    }
  }
  txtEl.setAttribute('data-eld-ptheme',theme);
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
  var leftTxt=(locHit&&!isSanhong)?locHit.banner:lblMap[theme];
  var rTag=isSanhong?(isBilingual?'🌐 双语兼容 · 三红联动':'✦ 三红专属联动'):(locHit?locHit.badge:(theme==='sanhong'?'绯红主题':theme==='frost'?'霜雪主题':theme==='violet'?'星紫主题':'黑金主题'));
  var hHtml='<span>'+leftTxt+'</span><span class="eld-pt-btag">'+rTag+'</span>';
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='8100'){_eldSyncVnFavorBadges(txtEl);return;}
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
[['伴侣',1],['队友',0],['灵体',0],['亲眷',0],['仆从',0],['奴隶',0],['坐骑',0],['在场人物',0]].forEach(function(mp){
(Array.isArray(_stM[mp[0]])?_stM[mp[0]]:[]).forEach(function(rw){
var sRw=_eldT2S(String(rw||'')),nRw=sRw.split('{')[0].trim();if(!nRw)return;
var cnRw=_ELD_PORTRAIT_ALIAS[nRw]||nRw;
var fmR=sRw.match(/好感(?:度|值)?\s*[：:]?\s*(-?\d+)/),fvR=fmR?parseInt(fmR[1],10):0;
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
box.setAttribute('data-vn-spk',spk);
box.setAttribute('data-vn-canon',canonSpk);
box.style.cssText='--vn-ac:'+th.ac+';--vn-bd:'+th.bd+';--vn-fg:'+th.fg+';';
var _fvO=_eldLookupSpeakerFavor(spk,canonSpk);var _fvH=_fvO?('<span class="eld-vn-fav '+_fvO.cls+'" title="当前好感度 '+_fvO.v+'">♥ '+_fvO.v+'</span>'):'';
box.innerHTML=_eldBuildPortraitHtml(spk,fac,_spMeta)+'<div class="eld-vn-main"><div class="eld-vn-hd"><span class="eld-vn-nm">'+esc(spk)+'</span><span class="eld-vn-tag">'+th.ic+' '+th.lbl+'</span>'+_fvH+toneH+'</div><div class="eld-vn-txt">'+innerH+'</div></div>';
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','8100');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
var rawH=txtEl.innerHTML||'';
var hasRawSp=(rawH.indexOf('[StatusPanel]')!==-1&&rawH.indexOf('[/StatusPanel]')!==-1);
var hasLeakUv=/(?:<|&lt;)\s*UpdateVariable\b/i.test(rawH)||/(?:<|&lt;)\s*StatusPlaceHolderImpl\b/i.test(rawH);
if(!hasRawSp&&!hasLeakUv)return false;
var changed=false;
if(hasRawSp){
var m=rawH.match(/(?:<p[^>]*>\s*)?(?:<pre[^>]*><code[^>]*>)?(?:```[a-zA-Z]*\s*(?:<br\s*\/?>|\n)?)?\[StatusPanel\]([\s\S]*?)\[\/StatusPanel\](?:(?:<br\s*\/?>|\n)?```)?(?:<\/code><\/pre>)?(?:\s*<\/p>)?/i);
if(m){
var savedDet=[];
var protectedH=m[1].replace(/<details\b[^>]*class="[^"]*(?:eld-m-card|eld-a-card|eld-q-card|custom-eld-m-card|custom-eld-a-card|custom-eld-q-card)[^"]*"[^>]*>[\s\S]*?<\/details>/gi,function(blk){
var idx=savedDet.length;savedDet.push(blk);return '@@ELD_DET_'+idx+'@@';
});
var repH=buildStatusCardFromRaw(protectedH, savedDet, '1');
if(repH){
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
    if(!_hasIfrInRange){
      var _wr=doc.createElement('div');_wr.innerHTML=repH;
      if(_wr.firstChild)txtEl.insertBefore(_wr.firstChild,_chN[_sI]);
      for(var _di=_sI;_di<=_eI;_di++){if(_chN[_di]&&_chN[_di].parentNode===txtEl)txtEl.removeChild(_chN[_di]);}
      changed=true;
    }
  }
}else{
  rawH=rawH.slice(0,m.index)+repH+rawH.slice(m.index+m[0].length);
  changed=true;
}
}
}
}
if(hasLeakUv&&!txtEl.querySelector('iframe')){
var _sealH='<div class="eld-var-seal" data-eld-vs="1" title="本轮世界状态与 MVU 变量已同步铭刻"><span class="eld-var-seal-pill"><span class="eld-var-seal-star">✦</span><span>命途星盘已铭刻</span><span class="eld-var-seal-star">✦</span></span></div>';
var _uvCleaned=rawH
  .replace(/(?:<p[^>]*>\s*)?(?:<pre[^>]*><code[^>]*>)?(?:```[a-zA-Z]*\s*(?:<br\s*\/?>|\n)?)?(?:<|&lt;)\s*UpdateVariable\b[\s\S]*?(?:<|&lt;)\/\s*UpdateVariable\s*(?:>|&gt;)(?:(?:<br\s*\/?>|\n)?```)?(?:<\/code><\/pre>)?(?:\s*<\/p>)?/gi,_sealH)
  .replace(/(?:<p[^>]*>\s*)?(?:<|&lt;)\s*StatusPlaceHolderImpl\s*\/?\s*(?:>|&gt;)(?:\s*<\/p>)?/gi,'');
if(_uvCleaned!==rawH){rawH=_uvCleaned;changed=true;}
}
if(changed&&!txtEl.querySelector('iframe')){txtEl.innerHTML=rawH;}
return changed;
}
function tryRecoverStatusFromContext(mesEl, isLastAi){
try{
if(!mesEl||isStreaming()||mesEl.getAttribute('is_user')==='true')return false;
var txtEl=mesEl.querySelector('.mes_text');if(!txtEl)return false;
var midAttr=mesEl.getAttribute('mesid');
var mid=(midAttr!==null&&midAttr!=='')?parseInt(midAttr,10):-1;
function _getMvuFloorStat(){
  var o0=_eldReadMvuStat(mid);
  if(o0&&o0.等级!=null){
    if((!Array.isArray(o0.随身物品)||!o0.随身物品.length)&&Array.isArray(o0.行囊)&&o0.行囊.length)o0.随身物品=o0.行囊.slice();
    return o0;
  }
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
if(!repH){
  var _splitOn=false;try{_splitOn=_eldLsGet('eld_mvu_split_mode')==='1';}catch(e){}
  var _mvuFloorObj=_eldReadMvuStat(mid);
  var _hasMvuObj=!!(_mvuFloorObj&&_mvuFloorObj.等级!=null);
  var hasVarHint=(_splitOn||_hasMvuObj||rawMes.indexOf('<UpdateVariable>')!==-1||rawMes.indexOf('<StatusPlaceHolderImpl')!==-1||!!txtEl.querySelector('.eld-var-seal')||/本[轮輪][变變][量数數]已更新/.test(txtEl.textContent||''));
  if((isLastAi||(_hasMvuObj&&mid>0))&&hasVarHint){
    var st0=_mvuFloorObj||_getMvuFloorStat();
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
var locOn=true;try{locOn=(_eldLsGet('eld_loc_card')!=='0'&&_eldIsPortraitCdnOn()&&doc.body.classList.contains('eld-prose-on'));}catch(e){}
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
var folded=false;try{folded=_eldLsGet('eld_arr_fold')==='1';}catch(e){}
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
var _wxCls='';
var _wxSrc=(wRaw||'')+' '+(res.name||'')+' '+(curSnap.loc||'');
if(/雪|暴雪|冰雹|霜|极北|凛冬/.test(_wxSrc))_wxCls='wx-snow';
else if(/雨|雷雨|阵雨|暴雨|细雨/.test(wRaw||''))_wxCls='wx-rain';
else if(/炼狱|炽渊|熔岩|火山|灰烬|焦铜/.test(_wxSrc))_wxCls='wx-ember';
else if(useNt||/星|月|夜|圣都|魔境/.test(_wxSrc))_wxCls='wx-star';
var _wxOv=_wxCls?('<div class="eld-arr-wx '+_wxCls+'" aria-hidden="true"></div>'):'';
div.innerHTML='<div class="eld-arr-hd"><span>'+hdIcon+' <b>'+hdVerb+' · '+esc(dispArrNm)+'</b></span><span class="arr-meta">'+esc(wLbl)+'</span><span class="arr-tog">'+(folded?'▸ 展开':'▾ 收起')+'</span></div>'
+'<div class="eld-arr-body" data-arr-nm="'+esc(actFest?(actFest.ic+' '+actFest.n):(res.name+(useNt?'（夜色）':'')))+'" data-arr-fac="'+esc((actFest&&actFest.fac)||res.fac||'n')+'" data-arr-url="'+esc(urls[0])+'" data-arr-fb="'+fbStr+'" data-arr-lbl="'+esc(arrLbl)+'">'
+_wxOv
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
try{doc.body.classList.toggle('eld-prose-on',_eldLsGet('eld_prose_ui')!=='0');doc.body.classList.toggle('eld-vn-off',_eldLsGet('eld_vn_dlg')==='0');doc.body.classList.toggle('eld-stage-off',_eldLsGet('eld_vn_stage')==='0');}catch(e){}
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
if(!el||!el.parentNode||el.closest('.eld-var-seal')||el.closest('.eld-sp-card,.custom-eld-sp-card')||el.closest('pre')||el.closest('code'))continue;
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
if(!p0||p0.closest('.eld-var-seal')||p0.closest('.eld-sp-card,.custom-eld-sp-card')||p0.closest('pre')||p0.closest('code')||p0.closest('script')||p0.closest('style'))continue;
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
if(blk!==txtEl&&!(blk.textContent||'').trim()&&!blk.querySelector('img,iframe,.eld-sp-card,.custom-eld-sp-card'))blk.remove();
}
}
}catch(e){}
}
for (var pf = 0; pf < startI; pf++) {
  if (tryRepairRawStatus(mesList[pf])) {
    var pfCards = qAll(mesList[pf], 'eld-sp-card');
    for (var pj = 0; pj < pfCards.length; pj++) enhanceCard(pfCards[pj]);
    enhanceVarSeal(mesList[pf]);
  }
  applyProseFrame(mesList[pf]);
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
try{_eldSyncVnFavorBadges();}catch(e){}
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
    if(totalMes>3||_eldLsGet('eld_onboard_dismiss')==='1'){if(old)old.remove();return;}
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
    var lvM=String(infoTxt||'').match(/Lv\.?\s*(\d+)/i);
    var lvN=lvM?parseInt(lvM[1],10):1;
    var wObj=_eldNpcWallet.get(nm,lvN,infoTxt||'',infoTxt||'',fac);
    var wTxt=_eldNpcWallet.fmtText(wObj);
    var hasThief=false;
    try{
      var _stP=(typeof getLatestStat==='function')?getLatestStat():null;
      var _pProbe=String((_stP&&_stP.职业)||'')+' '+((_stP&&Array.isArray(_stP.专长))?_stP.专长.join(' '):String((_stP&&_stP.专长)||''))+' '+((_stP&&Array.isArray(_stP.技能))?_stP.技能.join(' '):String((_stP&&_stP.技能)||''));
      hasThief=/三只手|妙手空空|探囊|刺客|盗贼|暗影潜行|影幕隐匿/.test(_pProbe);
    }catch(_e){}
    var wBoxH=wObj.noWallet
      ?('<div class="eld-nc-wbox"><span style="color:#998d75;">🐾 野生/非持币生物，无随身钱袋</span></div>')
      :('<div class="eld-nc-wbox"><span style="color:#c8b88a;font-weight:bold;">💰 随身钱袋：</span>'+_eldNpcWallet.fmtPillsHtml(wObj)+'</div>');
    var stealStyle=hasThief
      ?'cursor:pointer;padding:4px 9px;border-radius:4px;border:1px solid #d49bff;background:linear-gradient(90deg,#2d183d,#1e122b);color:#f0d8ff;font-size:11px;font-weight:bold;'
      :'cursor:pointer;padding:4px 9px;border-radius:4px;border:1px solid #8a6aa8;background:#1f1629;color:#dec4f5;font-size:11px;';
    var m=doc.createElement('div');m.id='eld-det-modal';
    m.style.cssText='position:fixed;inset:0;z-index:2147483100;background:rgba(6,5,3,.78);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;';
    m.innerHTML='<div style="width:min(380px,94vw);background:#15110b;border:1.5px solid '+th.ac+';border-radius:8px;padding:12px;color:#eadcc0;font-family:Georgia,serif;box-shadow:0 8px 28px rgba(0,0,0,.78);">'
    +'<div style="display:flex;gap:10px;align-items:flex-start;">'
    +(u0?('<div data-npc-zoom="1" style="flex:0 0 74px;width:74px;height:108px;border-radius:5px;overflow:hidden;border:1px solid '+th.ac+';cursor:pointer;background:#0a0806;"><img referrerpolicy="no-referrer" src="'+esc(u0)+'" data-fb="'+fb+'" style="width:100%;height:100%;object-fit:cover;object-position:50% 8%;display:block;" onerror="var fb=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);if(fb.length)this.src=fb.shift();else this.parentNode.style.display=\'none\';"></div>'):'')
    +'<div style="flex:1;min-width:0;"><div class="dm-tt" style="font-size:14px;font-weight:bold;color:'+th.ac+';margin-bottom:3px;">'+th.ic+' '+esc(nm)+' <span style="font-size:10px;font-weight:normal;padding:1px 5px;border-radius:8px;border:1px solid '+th.bd+';color:'+th.fg+';">'+th.lbl+'</span></div>'
    +'<div class="dm-bd" style="font-size:11px;line-height:1.55;color:#d8c8a2;word-break:break-word;">'+esc(infoTxt||'当前在场人物（点击下方按钮可直接赏高清立绘、搭话或进行盗贼/劫财交互）')+'</div></div></div>'
    +wBoxH
    +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;justify-content:flex-end;">'
    +(u0?'<button type="button" data-nc-act="zoom" style="cursor:pointer;padding:4px 9px;border-radius:4px;border:1px solid '+th.ac+';background:#261d0f;color:#ffe699;font-size:11px;">🖼️ 赏大图/切画风</button>':'')
    +'<button type="button" data-nc-act="talk" style="cursor:pointer;padding:4px 9px;border-radius:4px;border:1px solid #72a4cc;background:#112030;color:#d6ecff;font-size:11px;">💬 向其搭话</button>'
    +(!wObj.noWallet?'<button type="button" data-nc-act="pickpocket" style="'+stealStyle+'" title="暗中潜近扒窃其随身钱袋（三只手/刺客/妙手空空享高额成功率加成）">🤏 暗中探囊'+(hasThief?'✦':'')+'</button>':'')
    +(!wObj.noWallet?'<button type="button" data-nc-act="rob" style="cursor:pointer;padding:4px 9px;border-radius:4px;border:1px solid #d96b6b;background:#301414;color:#ffd0d0;font-size:11px;" title="正面威逼劫财或强行开战（战败/活捉将全额缴获其随身钱袋）">🗡️ 拦路劫财</button>':'')
    +'<button type="button" data-nc-act="close" style="cursor:pointer;padding:4px 9px;border-radius:4px;border:1px solid #59492c;background:#1a150d;color:#c9b98f;font-size:11px;">关闭</button></div></div>';
    m.onclick=function(ev){
      if(ev.target===m){m.remove();return;}
      if(ev.target.closest('[data-npc-zoom]')||ev.target.closest('[data-nc-act="zoom"]')){m.remove();if(u0)topWin.__eldOpenPortraitLightbox(nm,fac,u0,urls.slice(1).join('|'));return;}
      if(ev.target.closest('[data-nc-act="talk"]')){m.remove();fillBox('我走近'+nm+'，微笑着主动搭话问道：“',false);return;}
      if(ev.target.closest('[data-nc-act="pickpocket"]')){
        m.remove();
        var ppTxt='【暗中探囊·扒窃】我借着人群与阴影掩护悄然贴近【'+nm+'】，指尖探向其随身钱袋（当前估算携币：'+wTxt+'）'+(hasThief?'（我具备刺客/盗贼探囊专精与手法加成）':'')+'，试图在不惊动对方的情况下顺走部分钱币。\n（请按双方等级、警觉度与隐匿/三只手资质判定得手或失手：若得手请按对应币种同步增加 /财富 并更新对方钱袋；若被当场察觉则触发质问、报官或输出 [BattleStart] 开战）';
        fillBox(ppTxt,false);
        if(topWin.__eldSfx)topWin.__eldSfx.play('click');
        return;
      }
      if(ev.target.closest('[data-nc-act="rob"]')){
        m.remove();
        var rbTxt='【拦路劫财】我冷声拦住【'+nm+'】的去路，手按武器示意其乖乖交出随身钱袋与财物（当前估算携币：'+wTxt+'）。\n（若对方慑于威势屈服交财，请按对应币种同步增加 /财富 并记下声望/通缉后果；若对方拔械反抗，请直接输出 [BattleStart]（可在敌方条目附带 |财富:'+wTxt+'），战斗胜利或活捉将全额缴获其随身钱袋！）';
        fillBox(rbTxt,false);
        if(topWin.__eldSfx)topWin.__eldSfx.play('click');
        return;
      }
      if(ev.target.closest('[data-nc-act="close"]')){m.remove();}
    };
    doc.body.appendChild(m);
  }catch(e){}
}
function _eldOpenAllowanceModal(nm,roleLbl,expWStr,lvN,infoTxt){
  try{
    var old=doc.getElementById('eld-det-modal');if(old)old.remove();
    var wObj=_eldNpcWallet.get(nm,lvN||1,infoTxt||'',expWStr?('财富:'+expWStr):'','');
    var mode='give',coin='g',amt=5;
    var m=doc.createElement('div');m.id='eld-det-modal';
    m.style.cssText='position:fixed;inset:0;z-index:2147483100;background:rgba(6,5,3,.78);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;';
    function renderM(){
      var cLbl={g:'金币',s:'银币',sh:'圣辉币',r:'赤币'}[coin];
      var mGive=mode==='give';
      m.innerHTML='<div style="width:min(380px,94vw);background:#15110b;border:1.5px solid #c9a24a;border-radius:8px;padding:13px 14px;color:#eadcc0;font-family:Georgia,serif;box-shadow:0 8px 28px rgba(0,0,0,.8);">'
      +'<div style="font-size:13.5px;font-weight:bold;color:#ffe699;margin-bottom:4px;">💸 '+esc(nm)+'（'+esc(roleLbl||'伙伴')+'）· 零花钱与共同开销</div>'
      +'<div class="eld-nc-wbox" style="margin-top:4px;"><span style="color:#c8b88a;">当前随身钱袋：</span>'+_eldNpcWallet.fmtPillsHtml(wObj)+'</div>'
      +'<div style="display:flex;gap:5px;margin-top:9px;">'
      +'<button type="button" data-al-mode="give" style="flex:1;cursor:pointer;padding:5px 6px;border-radius:4px;font-size:11px;border:1px solid '+(mGive?'#7be094':'#4a3d26')+';background:'+(mGive?'#1a3b24':'#1c170f')+';color:'+(mGive?'#d8ffe4':'#b8a77e')+';font-weight:'+(mGive?'bold':'normal')+';">💸 赠予零花钱</button>'
      +'<button type="button" data-al-mode="share" style="flex:1;cursor:pointer;padding:5px 6px;border-radius:4px;font-size:11px;border:1px solid '+(!mGive?'#72b5e8':'#4a3d26')+';background:'+(!mGive?'#142b3d':'#1c170f')+';color:'+(!mGive?'#d8f0ff':'#b8a77e')+';font-weight:'+(!mGive?'bold':'normal')+';">🤝 共同开销/向其借用</button>'
      +'</div>'
      +'<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:8px;">'
      +[['g','🪙 金币'],['s','🥈 银币'],['sh','✝️ 圣辉币'],['r','🔥 赤币']].map(function(x){
        var act=coin===x[0];
        return '<button type="button" data-al-coin="'+x[0]+'" style="cursor:pointer;padding:3px 8px;border-radius:3px;font-size:10.5px;border:1px solid '+(act?'#e8c468':'#4a3d26')+';background:'+(act?'#362a12':'#1b160e')+';color:'+(act?'#fff0bd':'#c4b48c')+';">'+x[1]+'</button>';
      }).join('')
      +'</div>'
      +'<div style="display:flex;gap:5px;align-items:center;margin-top:8px;flex-wrap:wrap;">'
      +'<span style="font-size:11px;color:#c8b88a;">数额：</span>'
      +[1,5,10,50].map(function(n){
        return '<button type="button" data-al-amt="'+n+'" style="cursor:pointer;padding:2px 7px;border-radius:3px;font-size:10.5px;border:1px solid '+(amt===n?'#e8c468':'#4a3d26')+';background:'+(amt===n?'#332610':'#1b160e')+';color:#f5e4b8;">'+n+'</button>';
      }).join('')
      +'<input id="eld-al-num" type="number" min="1" max="99999" value="'+amt+'" style="width:68px;padding:3px 6px;border-radius:3px;border:1px solid #6b5630;background:#0f0c08;color:#fff2cc;font-size:11px;">'
      +'<span style="font-size:11px;color:#ffe699;">'+cLbl+'</span></div>'
      +'<div style="margin-top:8px;"><input id="eld-al-note" type="text" placeholder="备注用途（可选，如：买甜点新衣 / 旅途补给 / 修缮装备）" style="width:100%;box-sizing:border-box;padding:5px 7px;border-radius:4px;border:1px solid #59492c;background:#0f0c08;color:#f0e2c2;font-size:11px;"></div>'
      +'<div style="display:flex;gap:6px;justify-content:flex-end;margin-top:10px;">'
      +'<button type="button" data-al-ok="1" style="cursor:pointer;padding:5px 11px;border-radius:4px;border:1px solid #7be094;background:#1b3b24;color:#d6ffe0;font-size:11px;font-weight:bold;">📋 确认并填入输入框</button>'
      +'<button type="button" data-al-close="1" style="cursor:pointer;padding:5px 10px;border-radius:4px;border:1px solid #59492c;background:#1a150d;color:#c9b98f;font-size:11px;">取消</button>'
      +'</div></div>';
    }
    renderM();
    m.onclick=function(ev){
      if(ev.target===m||ev.target.closest('[data-al-close]')){m.remove();return;}
      var mb=ev.target.closest('[data-al-mode]');if(mb){mode=mb.getAttribute('data-al-mode');renderM();return;}
      var cb=ev.target.closest('[data-al-coin]');if(cb){coin=cb.getAttribute('data-al-coin');renderM();return;}
      var ab=ev.target.closest('[data-al-amt]');if(ab){amt=Math.max(1,parseInt(ab.getAttribute('data-al-amt'),10)||1);renderM();return;}
      if(ev.target.closest('[data-al-ok]')){
        var numEl=m.querySelector('#eld-al-num'),noteEl=m.querySelector('#eld-al-note');
        var v=Math.max(1,parseInt(numEl&&numEl.value,10)||amt||1);
        var note=String(noteEl&&noteEl.value||'').trim();
        var cLbl={g:'金币',s:'银币',sh:'圣辉币',r:'赤币'}[coin];
        var dObj={g:0,s:0,sh:0,r:0};dObj[coin]=v;
        var promptTxt='';
        if(mode==='give'){
          _eldNpcWallet.add(nm,dObj,wObj);
          promptTxt='【赠予零花钱】我取出 '+v+' '+cLbl+'递给【'+nm+'】'+(note?('，笑道：“拿去'+note+'吧。”'):'，笑着让对方留作零花与日常添置。')+'\n（请严格同步更新 /财富 扣除 '+v+' '+cLbl+'，按剧情提升【'+nm+'】好感/依赖，并同步其随身钱袋）';
        }else{
          _eldNpcWallet.spend(nm,dObj,wObj);
          promptTxt='【共同开销 / 向伙伴暂借】我和【'+nm+'】商量着从对方随身钱袋（现携 '+_eldNpcWallet.fmtText(wObj)+'）中取用 '+v+' '+cLbl+(note?('用于'+note):'分摊本次旅途开销')+'。\n（请按剧情与好感度判断对方反应；若同意请按对应币种同步增加 /财富 +'+v+' '+cLbl+' 并扣减其随身钱袋）';
        }
        m.remove();
        fillBox(promptTxt,false);
        if(topWin.__eldSfx)topWin.__eldSfx.play('coin');
      }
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
    (doc.documentElement||doc.body).appendChild(pop);
  }catch(e){}
}
topWin.__eldOpenStatusPortraitPop=_eldOpenStatusPortraitPop;

/* === V7.8.2 统一按游戏周防刷锁（门店/周定制/周一领钱/领地周结互通） === */
topWin.__eldWeekLock=(function(){
  var UNDO_MS=60000;
  function _cid(){try{var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();return String((cx&&cx.chatId)||'def');}catch(e){return 'def';}}
  function _key(){return 'eld_wlock_v1_'+_cid();}
  function _load(){try{var d=JSON.parse(_eldLsGet(_key())||'{}');return (d&&typeof d==='object')?d:{};}catch(e){return {};}}
  function _save(d){try{_eldLsSet(_key(),JSON.stringify(d));}catch(e){}}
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
  function _load(){try{var d=JSON.parse(_eldLsGet(_skey())||'{}');return (d&&typeof d==='object')?d:{};}catch(e){return {};}}
  function _save(d){try{_eldLsSet(_skey(),JSON.stringify(d));}catch(e){}}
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
    ['伴侣','队友','灵体','亲眷','仆从','奴隶','坐骑'].forEach(function(k){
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
      if(st&&typeof st==='object'){
        ['在场人物','伴侣','队友','灵体','亲眷','仆从','奴隶','坐骑'].forEach(function(sk0){
          var raw0=st[sk0];
          var arr0=Array.isArray(raw0)?raw0:(typeof raw0==='string'&&raw0.trim()&&!/^(?:无|暂无|空|无人)$/.test(raw0.trim())?_splitTop(raw0):null);
          if(!arr0)return;
          arr0.forEach(function(it){
            var p=_parseEntry(it,st.所在地||'',st.时间||'');
            if(p)_mergeOne(db,p,Date.now());
          });
        });
      }
      _save(db);
      _injectPrompt(db,rosterSet);
    }catch(e){}
  }
  function closeModal(){
    var old=doc.getElementById('eld-acq-modal');if(old)old.remove();
    if(topWin.__eldAcqEsc){try{doc.removeEventListener('keydown',topWin.__eldAcqEsc);}catch(e){}topWin.__eldAcqEsc=null;}
    if(topWin.__eldAcqVvFn&&topWin.visualViewport){try{topWin.visualViewport.removeEventListener('resize',topWin.__eldAcqVvFn);topWin.visualViewport.removeEventListener('scroll',topWin.__eldAcqVvFn);}catch(e){}topWin.__eldAcqVvFn=null;}
  }
  function openModal(){
    closeModal();
    try{ensureStatusCss();}catch(e){}
    var st=getLatestStat();sync(st,true);
    var ov=doc.createElement('div');ov.id='eld-acq-modal';
    ov.style.cssText='position:fixed !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;width:100% !important;height:100% !important;height:100dvh !important;margin:0 !important;transform:none !important;zoom:1 !important;z-index:2147483050 !important;background:rgba(6,5,3,.84) !important;display:flex !important;align-items:center !important;justify-content:center !important;padding:60px 10px 24px !important;padding-top:max(60px,calc(env(safe-area-inset-top,0px) + 52px)) !important;padding-bottom:max(24px,calc(env(safe-area-inset-bottom,0px) + 16px)) !important;overflow:hidden !important;box-sizing:border-box !important;touch-action:manipulation !important;';
    var qFilter='';
    function _syncAcqVp(){
      try{
        if(!ov||!ov.isConnected)return;
        var vv=topWin.visualViewport;
        var ih=topWin.innerHeight||doc.documentElement.clientHeight||640;
        if(vv&&vv.height>160){
          var ot=Math.max(0,Math.round(vv.offsetTop||0));
          var vh=Math.round(vv.height);
          if(ot>2||vh<ih-16){
            ov.style.setProperty('top',ot+'px','important');
            ov.style.setProperty('height',vh+'px','important');
            ov.style.setProperty('bottom','auto','important');
          }else{
            ov.style.setProperty('top','0','important');
            ov.style.setProperty('bottom','0','important');
            ov.style.setProperty('height','100dvh','important');
          }
        }
        var card=ov.querySelector('.eld-acq-card');
        if(card){
          var r=card.getBoundingClientRect();
          if((r.top<12||r.bottom>(vv?vv.height:ih)+12)&&ov.parentNode===doc.body&&doc.documentElement){
            doc.documentElement.appendChild(ov);
          }
        }
      }catch(e){}
    }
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
          +'<button type="button" data-acq-act="recall" data-acq-nm="'+esc(x.name)+'" style="cursor:pointer;padding:3px 7px;font-size:10px;border-radius:2px;border:1px solid #8a6d3b;background:#241c11;color:#ffe6a3;touch-action:manipulation;">💬 唤起记忆</button>'
          +'<button type="button" data-acq-act="pin" data-acq-nm="'+esc(x.name)+'" style="cursor:pointer;padding:3px 6px;font-size:10px;border-radius:2px;border:1px solid #4a3b22;background:#17130c;color:#c9b890;touch-action:manipulation;">'+(x.pinned?'取消置顶':'📌 置顶')+'</button>'
          +'<button type="button" data-acq-act="edit" data-acq-nm="'+esc(x.name)+'" style="cursor:pointer;padding:3px 6px;font-size:10px;border-radius:2px;border:1px solid #4a3b22;background:#17130c;color:#c9b890;touch-action:manipulation;">✏️ 改好感</button>'
          +'<button type="button" data-acq-act="del" data-acq-nm="'+esc(x.name)+'" style="cursor:pointer;padding:3px 6px;font-size:10px;border-radius:2px;border:1px solid #592b2b;background:#241212;color:#f0a8a8;touch-action:manipulation;">✕</button>'
          +'</div></div></div>';
      }).join(''):'<div style="text-align:center;color:#9a8b6c;padding:22px 10px;font-size:11.5px;">暂无离场故交记录。<br><small>当你与未入五栏的 NPC 在场景互动后，系统会自动收录其好感并通过零触发通道同步给 AI。</small></div>';
      ov.innerHTML='<div class="eld-acq-card">'
        +'<div class="eld-acq-hd">'
        +'<span style="font-size:13px;font-weight:bold;color:#ffe699;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">🕊️ 故交名录（'+active.length+' 位离场故交）</span>'
        +'<div style="display:flex;gap:5px;flex-shrink:0;"><button type="button" data-acq-act="rescan" style="cursor:pointer;padding:3px 8px;font-size:10.5px;border-radius:2px;border:1px solid #6b5630;background:#1e170e;color:#e6cf98;touch-action:manipulation;">↻ 回溯补录</button><button type="button" data-acq-act="close" style="cursor:pointer;padding:3px 9px;font-size:11.5px;border-radius:2px;border:1px solid #8a7243;background:#2b1e12;color:#f3e7c6;touch-action:manipulation;">✕</button></div>'
        +'</div>'
        +'<div class="eld-acq-top">'
        +'<div style="font-size:10px;color:#a8c8a2;margin-bottom:5px;line-height:1.45;">🛡️ <b>零世界书触发保护已启用</b>：故交好感经酒馆 <code>scan=false</code> 防扫描通道同步给 AI，不会反复触发离线 NPC 世界书；入五栏后自动移出'+(grad.length?('（已入五栏毕业 '+grad.length+' 位）'):'')+'。</div>'
        +'<input id="eld-acq-q" type="text" value="'+esc(qFilter)+'" placeholder="搜索故交姓名、身份或相遇地…" style="width:100%;padding:5px 8px;font-size:11px;background:#0c0906;border:1px solid #4a3b22;border-radius:2px;color:#f5e6c4;outline:none;box-sizing:border-box;">'
        +'</div>'
        +'<div class="eld-acq-list">'+cardsH+'</div>'
        +'<div class="eld-acq-foot"><button type="button" class="eld-acq-foot-btn" data-acq-act="close">收 起 并 关 闭</button></div>'
        +'</div>';
      var qInp=ov.querySelector('#eld-acq-q');
      if(qInp){qInp.oninput=function(){qFilter=qInp.value;render();var ni=ov.querySelector('#eld-acq-q');if(ni){ni.focus();ni.setSelectionRange(ni.value.length,ni.value.length);}};}
    }
    function handleAct(tgt,ev){
      if(!tgt)return;
      if(tgt===ov){if(ev){ev.stopPropagation();if(ev.cancelable)ev.preventDefault();}closeModal();return;}
      var pImg=tgt.closest&&tgt.closest('[data-acq-port]');
      if(pImg){if(ev){ev.stopPropagation();if(ev.cancelable)ev.preventDefault();}_eldOpenStatusPortraitPop(pImg.getAttribute('data-acq-port'),pImg.getAttribute('data-acq-port'),'故交名录');return;}
      var btn=tgt.closest&&tgt.closest('[data-acq-act]');
      if(!btn)return;
      if(ev){ev.stopPropagation();if(ev.cancelable)ev.preventDefault();}
      var act=btn.getAttribute('data-acq-act'),nm=btn.getAttribute('data-acq-nm')||'';
      if(act==='close'){closeModal();return;}
      if(act==='rescan'){sync(getLatestStat(),true);render();return;}
      var db=_load();
      if(act==='pin'&&db[nm]){db[nm].pinned=!db[nm].pinned;_save(db);_injectPrompt(db,_getRosterSet(getLatestStat()));render();}
      else if(act==='edit'&&db[nm]){
        var nv=topWin.prompt('修改【'+nm+'】的记忆好感度（-100 ~ 100）：',String(db[nm].aff!=null?db[nm].aff:0));
        if(nv!==null&&nv.trim()!==''&&!isNaN(parseFloat(nv))){db[nm].aff=Math.max(-100,Math.min(100,parseFloat(nv)));_save(db);_injectPrompt(db,_getRosterSet(getLatestStat()));render();}
      }else if(act==='del'&&db[nm]){
        if(topWin.confirm('将【'+nm+'】移出故交名录？')){db[nm].hidden=true;_save(db);_injectPrompt(db,_getRosterSet(getLatestStat()));render();}
      }else if(act==='recall'&&db[nm]){
        var x=db[nm];closeModal();
        fillBox('我想起此前结识的故交【'+x.name+'】（上次相遇于'+(x.loc||'艾尔德兰')+'，当前好感 '+(x.aff!=null?x.aff:0)+'/'+(x.affMax||100)+'），打算前去拜访或打听近况。',false);
      }
    }
    var tsX=0,tsY=0,didTouch=false;
    ov.addEventListener('touchstart',function(e){if(e.touches&&e.touches.length===1){tsX=e.touches[0].clientX;tsY=e.touches[0].clientY;}},{passive:true});
    ov.addEventListener('touchend',function(e){if(!e.changedTouches||!e.changedTouches.length)return;if(e.target&&e.target.tagName==='INPUT')return;if(Math.abs(e.changedTouches[0].clientX-tsX)<12&&Math.abs(e.changedTouches[0].clientY-tsY)<12){didTouch=true;setTimeout(function(){didTouch=false;},350);handleAct(e.target,e);}});
    ov.addEventListener('click',function(e){if(didTouch)return;handleAct(e.target,e);});
    topWin.__eldAcqEsc=function(e){if(e&&e.key==='Escape'){if(doc.getElementById('eld-vn-lightbox')||doc.getElementById('eld-sp-portrait-pop'))return;closeModal();}};
    doc.addEventListener('keydown',topWin.__eldAcqEsc);
    render();
    var _mountRoot=doc.body;
    try{
      var _bcs=topWin.getComputedStyle&&topWin.getComputedStyle(doc.body);
      if(_bcs&&((_bcs.transform&&_bcs.transform!=='none')||(_bcs.filter&&_bcs.filter!=='none')||(_bcs.perspective&&_bcs.perspective!=='none'))){
        _mountRoot=doc.documentElement;
      }
    }catch(e){}
    _mountRoot.appendChild(ov);
    _syncAcqVp();
    if(typeof topWin.requestAnimationFrame==='function')topWin.requestAnimationFrame(_syncAcqVp);
    if(topWin.visualViewport){
      topWin.__eldAcqVvFn=_syncAcqVp;
      try{topWin.visualViewport.addEventListener('resize',_syncAcqVp);topWin.visualViewport.addEventListener('scroll',_syncAcqVp);}catch(e){}
    }
  }
  return {sync:sync,backfill:backfillFromChat,openModal:openModal,closeModal:closeModal,clearPrompt:clearPrompt,getAll:_load};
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
    try{var _cxC=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();_eldLsSet('eld_payday_ack_'+String((_cxC&&_cxC.chatId)||'def'),_pdCw);}catch(e){}
    if(topWin.__eldSfx)topWin.__eldSfx.play('coin');
    scanStatus();
  }
  fillBox(dBtn.getAttribute('data-sp-draft')||'',false);
  return;
}
var qBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-qact]');
var obBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-onboard-act="dismiss"]');
if(obBtn){ev.preventDefault();ev.stopPropagation();try{_eldLsSet('eld_onboard_dismiss','1');}catch(e){}var ob=obBtn.closest('.eld-onboard-bar');if(ob)ob.remove();return;}
var auBtn=ev.target&&ev.target.closest&&ev.target.closest('.eld-audit-btn');
if(auBtn){
  ev.preventDefault();ev.stopPropagation();
  var iss=[];try{iss=JSON.parse(auBtn.getAttribute('data-audit-issues')||'[]');}catch(e){}
  var fixTxt=auBtn.getAttribute('data-audit-fix')||'';
  var oldM=doc.getElementById('eld-det-modal');if(oldM)oldM.remove();
  var md=doc.createElement('div');md.id='eld-det-modal';
  md.style.cssText='position:fixed;inset:0;z-index:2147483100;background:rgba(6,5,3,.78);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;';
  md.innerHTML='<div style="width:min(380px,94vw);background:#17130a;border:1.5px solid #f0b94b;border-radius:8px;padding:12px 14px;color:#f0e2c2;font-family:Georgia,serif;box-shadow:0 8px 26px rgba(0,0,0,.78);"><div style="font-size:13.5px;font-weight:bold;color:#ffe48f;margin-bottom:6px;">🩺 MVU 数值与格式体检报告（'+iss.length+' 项待修正）</div><div style="font-size:11.5px;line-height:1.6;color:#e6d5af;margin-bottom:10px;">'+iss.map(function(x,i){return (i+1)+'. '+esc(x);}).join('<br>')+'</div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;"><button type="button" data-au-fill="1" style="cursor:pointer;padding:4px 10px;border-radius:4px;border:1px solid #7be094;background:#1b3b24;color:#d6ffe0;font-size:11px;font-weight:bold;">📋 填入纠偏指令</button><button type="button" data-au-close="1" style="cursor:pointer;padding:4px 10px;border-radius:4px;border:1px solid #59492c;background:#1f190f;color:#c9b98f;font-size:11px;">关闭</button></div></div>';
  md.onclick=function(me){if(me.target===md||me.target.closest('[data-au-close]')){md.remove();return;}if(me.target.closest('[data-au-fill]')){md.remove();fillBox(fixTxt,false);if(topWin.__eldSfx)topWin.__eldSfx.play('coin');}};
  doc.body.appendChild(md);return;
}
var spPortB=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-portrait]');
if(spPortB){ev.preventDefault();ev.stopPropagation();if(topWin.__eldSfx)topWin.__eldSfx.play('click');_eldOpenStatusPortraitPop(spPortB.getAttribute('data-sp-portrait')||'',spPortB.getAttribute('data-sp-pdisp')||spPortB.textContent||'',spPortB.getAttribute('data-sp-pinfo')||'');return;}
var scCardB=ev.target&&ev.target.closest&&ev.target.closest('[data-sc-npc]');
if(scCardB){ev.preventDefault();ev.stopPropagation();_eldOpenNpcMiniCard(scCardB.getAttribute('data-sc-npc')||'',scCardB.getAttribute('data-sc-info')||'');return;}
var alwB=((ev.target&&ev.target.nodeType===3)?ev.target.parentElement:ev.target);
alwB=alwB&&alwB.closest&&alwB.closest('[data-eld-allowance]');
if(alwB){ev.preventDefault();ev.stopPropagation();if(topWin.__eldSfx)topWin.__eldSfx.play('click');_eldOpenAllowanceModal(alwB.getAttribute('data-eld-allowance')||'',alwB.getAttribute('data-eld-arole')||'伙伴',alwB.getAttribute('data-eld-awtxt')||'',parseInt(alwB.getAttribute('data-eld-alv')||'1',10)||1,alwB.getAttribute('data-eld-ainfo')||'');return;}
var pdAckB=ev.target&&ev.target.closest&&ev.target.closest('[data-payday-ack]');
if(pdAckB){ev.preventDefault();ev.stopPropagation();try{var _cxA=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();var _ak='eld_payday_ack_'+String((_cxA&&_cxA.chatId)||'def');var _av=pdAckB.getAttribute('data-payday-ack')||'';if(_av){_eldLsSet(_ak,_av);if(topWin.__eldWeekLock)topWin.__eldWeekLock.markClaimed(_av,'allPayday','all');}if(topWin.__eldSfx)topWin.__eldSfx.play('click');scanStatus();}catch(e){}return;}
var pdUndoB=ev.target&&ev.target.closest&&ev.target.closest('[data-payday-undo]');
if(pdUndoB){ev.preventDefault();ev.stopPropagation();try{var _uw=pdUndoB.getAttribute('data-payday-undo')||'';if(_uw&&topWin.__eldWeekLock&&topWin.__eldWeekLock.canUndo(_uw,'allPayday','all')&&topWin.confirm('仅限误点后尚未发送给 AI 时撤销，确认解锁本周领钱按钮？')){topWin.__eldWeekLock.undo(_uw,'allPayday','all');var _cxU=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();_eldLsDel('eld_payday_ack_'+String((_cxU&&_cxU.chatId)||'def'));scanStatus();}}catch(e){}return;}
if(qBtn){ev.preventDefault();ev.stopPropagation();var qa=qBtn.getAttribute('data-sp-qact');if(topWin.__eldSfx)topWin.__eldSfx.play('click');if(qa==='hb'&&topWin.__eldBgm&&topWin.__eldBgm.openHandbook)topWin.__eldBgm.openHandbook();else if(qa==='acq'&&topWin.__eldAcq&&topWin.__eldAcq.openModal)topWin.__eldAcq.openModal();else if(qa==='craft'&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal();else if(qa==='est'&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal('estate','0');else if((qa==='shop'||qa==='auth'||qa==='pigeon'||qa==='wiki'||qa==='cloud'||qa==='journal'||qa==='orphanage'||qa==='crisis')&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal(qa);return;}
var sBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-skin]');
if(sBtn){ev.stopPropagation();if(typeof topWin.__eldCycleSkin==='function')topWin.__eldCycleSkin();return;}
var b=ev.target&&ev.target.closest&&ev.target.closest('.eld-est-open-btn');
if(b){ev.stopPropagation();var idx=b.getAttribute('data-est-idx')||b.getAttribute('data-est-open')||'0',tabE=b.getAttribute('data-est-tab')||'estate';if(topWin.__eldCraft&&typeof topWin.__eldCraft.openModal==='function')topWin.__eldCraft.openModal(tabE,String(idx));return;}
var itEl=ev.target&&ev.target.closest&&ev.target.closest('[data-eld-item]');
if(itEl){ev.stopPropagation();showItemDetail(itEl.getAttribute('data-eld-item')||'',itEl.getAttribute('data-eld-ctx')||'',itEl.getAttribute('data-eld-cat')||'');return;}
var _evT0=(ev.target&&ev.target.nodeType===3)?ev.target.parentElement:ev.target;
var drgTab=_evT0&&_evT0.closest&&_evT0.closest('[data-eld-drg-tab]');
if(drgTab){
  ev.preventDefault();ev.stopPropagation();
  var _modeD=drgTab.getAttribute('data-eld-drg-tab')==='dragon'?'dragon':'human';
  var _swBox=drgTab.parentElement;
  var _wrapD=_swBox?_swBox.parentElement:null;
  if(_swBox){
    var _tabs=_swBox.querySelectorAll('[data-eld-drg-tab]');
    for(var _ti=0;_ti<_tabs.length;_ti++){_tabs[_ti].classList.toggle('act',_tabs[_ti].getAttribute('data-eld-drg-tab')===_modeD);}
  }
  if(_wrapD){
    var _panes=_wrapD.querySelectorAll('[data-eld-drg-pane]');
    for(var _pi=0;_pi<_panes.length;_pi++){_panes[_pi].classList.toggle('hide',_panes[_pi].getAttribute('data-eld-drg-pane')!==_modeD);}
    var _skHost=_wrapD.closest?(_wrapD.closest('.eld-m-skv,.custom-eld-m-skv')||_wrapD.closest('.eld-vs,.custom-eld-vs')):null;
    if(_skHost)_skHost.setAttribute('data-drg-mode',_modeD);
  }
  if(topWin.__eldSfx)topWin.__eldSfx.play('click');
  return;
}
var skEl=_evT0&&_evT0.closest&&_evT0.closest('[data-eld-skill]');
if(skEl){ev.stopPropagation();showSkillDetail(skEl.getAttribute('data-eld-skill')||'',skEl.getAttribute('data-eld-ctx')||'',skEl.getAttribute('data-eld-skowner')||'',skEl.getAttribute('data-eld-skdrg')||'');return;}
var ftEl=_evT0&&_evT0.closest&&_evT0.closest('[data-eld-feat]');
if(ftEl){ev.stopPropagation();showFeatDetail(ftEl.getAttribute('data-eld-feat')||'');return;}
var crEl=_evT0&&_evT0.closest&&_evT0.closest('[data-eld-craft]');
if(crEl){ev.stopPropagation();showCraftDetail(crEl.getAttribute('data-eld-craft')||'',crEl.getAttribute('data-eld-vcraw')||'');return;}
var cbEl=_evT0&&_evT0.closest&&_evT0.closest('[data-eld-combo]');
if(cbEl){ev.stopPropagation();showComboDetail(cbEl.getAttribute('data-eld-combo')||'');return;}
var trEl=_evT0&&_evT0.closest&&_evT0.closest('[data-eld-trait]');
if(trEl){ev.stopPropagation();showTraitDetail(trEl.getAttribute('data-eld-trait')||'',trEl.getAttribute('data-eld-tctx')||'');return;}
var rcEl=_evT0&&_evT0.closest&&_evT0.closest('[data-eld-race]');
if(rcEl){ev.stopPropagation();showRaceDetail(rcEl.getAttribute('data-eld-race')||'',rcEl.getAttribute('data-eld-curjob')||'');return;}
var fgEl=_evT0&&_evT0.closest&&_evT0.closest('[data-eld-feat-guide]');
if(fgEl){ev.stopPropagation();showFeatGuide();return;}
};
topWin.__eldEstBtnHooked=true;
doc.addEventListener('click',topWin.__eldEstBtnHandler,true);
topWin.__eldStatusScan = scanStatus;
topWin.__eldRefreshStatusProf = function(){ try{ scanStatus(); }catch(e){} };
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
  function isOn(){try{return _eldLsGet(KEY)==='1';}catch(e){return false;}}
  function set(on){
    var v=!!on;
    try{_eldLsSet(KEY,v?'1':'0');}catch(e){}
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

topWin.__eldHardMode=(function(){
  var KEY='eld_hard_mode';
  var CMT='[规则·常驻] 困难模式（高危挑战与拒绝宝宝巴士强度引导）';
  var CONTENT=[
    '【困难模式 · 艾尔德兰真实险境与高危挑战法则】',
    '1. 拒绝“宝宝巴士”动态喂饭：严禁刻意编排刚好与玩家当前等级持平、人数稀少或轮流送菜的“保姆级”敌人。艾尔德兰遵循客观残酷的世界生态，荒野、遗迹、黑市、边境战区与敌对势力绝不因玩家弱小而手下留情。',
    '2. 常态多敌协同与越阶强敌压迫：遭遇战应经常出现多敌编队协同（常见 3–6 人配合，含盾卫/射手/施法者/头目，围剿与据点攻防更多）以及高于玩家 2–10 级甚至跨阶的精锐与首领。敌方会包夹、集火脆皮、卡视野、呼叫增援、嗑药或动用附魔武装，绝不站桩送死。',
    '3. 保留客观生态层次（非全员神仙）：本模式并非把路边小混混全都变成 Lv.50，而是严格按区域危险度与组织规格配敌——安全城镇周边仍有常规低阶盗匪与野兽，但一旦深入险地、高阶地牢、无主荒野或挑衅大势力，便会直面成群精锐、强悍赏金猎手与远超当前承受极限的强敌，倒逼玩家侦察备药、善用策略与伙伴协防，必要时审时度势果断撤退绕行。',
    '4. 真实代价与硬核成就感：允许出现陷入苦战、重伤、补给耗尽、埋伏突袭或被迫弃物突围的险境；唯有依靠扎实构筑、临场博弈与生死协作拼下的胜利，才最具史诗含金量。'
  ].join('\n');
  function isOn(){try{return _eldLsGet(KEY)==='1';}catch(e){return false;}}
  function _isHardEntry(e){
    if(!e)return false;
    var nm=String(e.name||e.comment||'');
    return Number(e.uid)===676||nm===CMT||nm.indexOf('困难模式')!==-1;
  }
  function _patchEntry(e,v){
    var o=Object.assign({},e);
    o.enabled=!!v;
    if('disable' in o||!('enabled' in e))o.disable=!v;
    if('disabled' in o)o.disabled=!v;
    if(o.strategy&&typeof o.strategy==='object'){
      o.strategy=Object.assign({},o.strategy,{type:'constant',keys:[]});
      o.recursion=Object.assign({prevent_incoming:false,delay_until:null},o.recursion||{},{prevent_outgoing:true});
    }else{
      o.constant=true;o.prevent_recursion=true;o.preventRecursion=true;
    }
    return o;
  }
  function _makeNewEntry(v){
    return {
      uid:676,comment:CMT,name:CMT,key:[],keys:[],keysecondary:[],content:CONTENT,
      enabled:!!v,disable:!v,disabled:!v,constant:true,type:'constant',
      preventRecursion:true,prevent_recursion:true,excludeRecursion:false,exclude_recursion:false,
      strategy:{type:'constant',keys:[],keys_secondary:{logic:'and_any',keys:[]},scan_depth:'same_as_global'},
      recursion:{prevent_incoming:false,prevent_outgoing:true,delay_until:null},
      position:'after_char',order:13,insertion_order:13,depth:4,probability:100,useProbability:true
    };
  }
  async function _resolvePrimaryBook(th){
    try{if(th&&typeof th.getCharWorldbookNames==='function'){var cw=await Promise.resolve(th.getCharWorldbookNames('current'));if(cw&&cw.primary)return cw.primary;}}catch(e){}
    try{if(th&&typeof th.getCurrentCharPrimaryLorebook==='function'){var p=await Promise.resolve(th.getCurrentCharPrimaryLorebook());if(p)return p;}}catch(e){}
    try{var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();if(cx&&cx.characters&&cx.characterId!=null){var ch=cx.characters[cx.characterId];if(ch&&ch.data&&ch.data.extensions&&ch.data.extensions.world)return ch.data.extensions.world;}}catch(e){}
    return '';
  }
  async function set(on){
    var v=!!on;
    try{_eldLsSet(KEY,v?'1':'0');}catch(e){}
    var resMsg=v?'已勾选【🔥 困难模式】：已记录难度偏好':'已关闭【困难模式】（恢复标准生态体验）';
    try{
      var th=topWin.TavernHelper||window.TavernHelper;
      if(!th)return {ok:true,on:v,synced:false,msg:resMsg};
      var prim=await _resolvePrimaryBook(th);
      if(!prim)return {ok:true,on:v,synced:false,msg:resMsg+'（未检测到绑定主世界书）'};
      var found=false;
      if(typeof th.updateWorldbookWith==='function'){
        await Promise.resolve(th.updateWorldbookWith(prim,function(entries){
          if(!Array.isArray(entries))return entries;
          var next=entries.map(function(e){if(_isHardEntry(e)){found=true;return _patchEntry(e,v);}return e;});
          return next;
        }));
        if(!found&&v){
          if(typeof th.createWorldbookEntries==='function'){await Promise.resolve(th.createWorldbookEntries(prim,[_makeNewEntry(true)]));found=true;}
          else if(typeof th.createLorebookEntries==='function'){await Promise.resolve(th.createLorebookEntries(prim,[_makeNewEntry(true)]));found=true;}
        }
        return {ok:true,on:v,synced:true,msg:v?'🔥 已启用世界书常驻条目【困难模式】（UID 676）：正文 AI 将安排更具挑战性的多敌协同与越阶强敌！':'🛡️ 已关闭世界书常驻条目【困难模式】（UID 676），恢复标准冒险难度。'};
      }
      var ge=th.getWorldbook||th.getLorebookEntries;
      var rw=th.replaceWorldbook||th.replaceLorebookEntries;
      var ce=th.createWorldbookEntries||th.createLorebookEntries;
      if(typeof ge==='function'&&typeof rw==='function'){
        var ls=await Promise.resolve(ge.call(th,prim));
        if(Array.isArray(ls)){
          var next2=ls.map(function(e){if(_isHardEntry(e)){found=true;return _patchEntry(e,v);}return e;});
          if(found){await Promise.resolve(rw.call(th,prim,next2));}
          else if(v&&typeof ce==='function'){await Promise.resolve(ce.call(th,prim,[_makeNewEntry(true)]));found=true;}
          return {ok:true,on:v,synced:true,msg:v?'🔥 已启用世界书常驻条目【困难模式】（UID 676）！':'🛡️ 已关闭世界书常驻条目【困难模式】（UID 676）。'};
        }
      }
    }catch(err){
      return {ok:true,on:v,synced:false,msg:resMsg+'（同步世界书异常：'+String(err&&err.message||err)+'）'};
    }
    return {ok:true,on:v,synced:false,msg:resMsg};
  }
  return {isOn:isOn,set:set,CMT:CMT,CONTENT:CONTENT};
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
if(d.type==='eld_play_opening_bgm'){if(topWin.__eldBgm&&typeof topWin.__eldBgm.playOpeningTrack==='function')topWin.__eldBgm.playOpeningTrack(!!d.force);return;}
if(d.type==='eld_rescan'){[180,600,1400,2600].forEach(function(ms){topWin.setTimeout(function(){if(typeof topWin.__eldCoreScan==='function')topWin.__eldCoreScan();},ms);});return;}
if(d.type==='eld_auto_send'&&d.prompt){if(typeof topWin.__eldAutoSend==='function')topWin.__eldAutoSend(String(d.prompt),Number(d.delay)||700,{autoSend:d.autoSend!==false,nonce:d.nonce||'',waitMsg0:d.waitMsg0!==false});return;}
if(d.type!=='eld_iframe_h'||!d.h)return;
var chat=doc.getElementById('chat');if(!chat)return;
var ifrs=chat.querySelectorAll('.mes iframe');
for(var i=0;i<ifrs.length;i++){if(ifrs[i].contentWindow===ev.source){applyIframeH(ifrs[i],Number(d.h));break;}}
}catch(e){}
};
topWin.addEventListener('message',topWin.__eldIframeMsgFn);
var _eldInScan=false,_eldGuardTick=0,_eldLastChatId='',_eldWasOurCard=false;
function ensureChatObserver(){
try{
var nowChat=doc.getElementById('chat');
if(typeof topWin.__eldEnsureCcObs==='function')topWin.__eldEnsureCcObs(nowChat);
if(!nowChat){
if(topWin.__eldCoreObs){try{topWin.__eldCoreObs.disconnect();}catch(e){}topWin.__eldCoreObs=null;}
topWin.__eldObservedChat=null;
return false;
}
if(nowChat===topWin.__eldObservedChat&&topWin.__eldCoreObs&&topWin.__eldCoreObsOwner===window)return false;
if(topWin.__eldCoreObs){try{topWin.__eldCoreObs.disconnect();}catch(e){}}
topWin.__eldObservedChat=nowChat;
topWin.__eldCoreObsOwner=window;
var MO=topWin.MutationObserver||MutationObserver;
topWin.__eldCoreObs=new MO(function(muts){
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
if(scanT){try{topWin.clearTimeout(scanT);}catch(e){}scanT=null;}
scanT=topWin.setTimeout(function(){scanT=null;if(!isStreaming()&&typeof topWin.__eldCoreScan==='function')topWin.__eldCoreScan();},220);
});
topWin.__eldCoreObs.observe(nowChat,{childList:true,subtree:true});
return true;
}catch(e){return false;}
}
topWin.__eldEnsureChatObs=ensureChatObserver;
function _eldScheduleBurst(delays){
(delays||[80,350,950,2000,3600]).forEach(function(ms){
  topWin.setTimeout(function(){
    try{
      if(typeof topWin.__eldEnsureChatObs==='function')topWin.__eldEnsureChatObs();
      if(typeof topWin.__eldCoreScan==='function')topWin.__eldCoreScan();
    }catch(e){}
  },ms);
});
}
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
if(topWin.__eldAsTimer){topWin.clearTimeout(topWin.__eldAsTimer);topWin.__eldAsTimer=null;}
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
topWin.__eldVisFn=function(){if(!doc.hidden&&!isStreaming()){ensureChatObserver();if(isCurrentCard()){scanAll();_eldScheduleBurst([260,1000]);}else if(topWin.__eldBgm&&topWin.__eldBgm.sync)topWin.__eldBgm.sync();}};
doc.addEventListener('visibilitychange',topWin.__eldVisFn);
if(topWin.__eldFocusFn){try{topWin.removeEventListener('focus',topWin.__eldFocusFn);}catch(e){}}
topWin.__eldFocusFn=function(){if(!doc.hidden&&!isStreaming()){ensureChatObserver();if(isCurrentCard()){scanAll();_eldScheduleBurst([300,1100]);}else if(topWin.__eldBgm&&topWin.__eldBgm.sync)topWin.__eldBgm.sync();}};
topWin.addEventListener('focus',topWin.__eldFocusFn);
if(topWin.__eldPageshowFn){try{topWin.removeEventListener('pageshow',topWin.__eldPageshowFn);}catch(e){}}
topWin.__eldPageshowFn=topWin.__eldFocusFn;
topWin.addEventListener('pageshow',topWin.__eldPageshowFn);
try{
var cx=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();
var onEv=function(){
try{if(!isCurrentCard()){if(topWin.__eldBgm&&topWin.__eldBgm.sync)topWin.__eldBgm.sync();if(topWin.__eldCraft&&topWin.__eldCraft.closeModal)topWin.__eldCraft.closeModal();}}catch(e){}
try{if(typeof topWin.__eldEnsureChatObs==='function')topWin.__eldEnsureChatObs();}catch(e){}
_eldScheduleBurst([80,350,950,2000,3600]);
};
topWin.__eldCoreOnEv=onEv;
topWin.__eldCoreHookVer=118;topWin.__eldCoreHooked=true;
if(cx&&cx.eventSource&&typeof cx.eventSource.on==='function'){
if(typeof topWin.__eldCoreEvDispatch!=='function'||topWin.__eldCoreEvDispatch.__eldTopRealm!==1){
  var _oldDisp=topWin.__eldCoreEvDispatch;
  if(_oldDisp&&cx.eventSource&&(typeof cx.eventSource.off==='function'||typeof cx.eventSource.removeListener==='function')){
    var _rmEv=cx.eventSource.off||cx.eventSource.removeListener;
    Object.keys(topWin.__eldCoreBoundEvs||{}).forEach(function(ev){try{_rmEv.call(cx.eventSource,ev,_oldDisp);}catch(e){}});
    topWin.__eldCoreBoundEvs={};
  }
  try{topWin.__eldCoreEvDispatch=new topWin.Function("try{if(typeof window.__eldCoreOnEv==='function')window.__eldCoreOnEv();}catch(e){}");}
  catch(eF){topWin.__eldCoreEvDispatch=function(){try{if(typeof topWin.__eldCoreOnEv==='function')topWin.__eldCoreOnEv();}catch(e){}};}
  topWin.__eldCoreEvDispatch.__eldTopRealm=1;
}
var boundEvs=topWin.__eldCoreBoundEvs||(topWin.__eldCoreBoundEvs={});
var evMap={};
['chat_id_changed','chat_changed','CHAT_CHANGED','chatLoaded','CHAT_LOADED','chat_loaded','character_selected','CHARACTER_SELECTED','character_deleted','CHARACTER_DELETED','group_updated','GROUP_UPDATED','character_message_rendered','CHARACTER_MESSAGE_RENDERED','user_message_rendered','message_updated','MESSAGE_UPDATED','message_edited','MESSAGE_EDITED','message_swiped','MESSAGE_SWIPED','generation_ended','GENERATION_ENDED','more_messages_loaded','app_ready','mag_variable_updated','mag_variable_initialized','mvu_variable_updated','MVU_VARIABLE_UPDATED','tavern_helper_variable_updated','variables_updated'].forEach(function(k){evMap[k]=1;});
if(cx.event_types){['CHAT_CHANGED','CHAT_LOADED','CHARACTER_SELECTED','CHARACTER_DELETED','GROUP_UPDATED','CHARACTER_MESSAGE_RENDERED','USER_MESSAGE_RENDERED','MESSAGE_UPDATED','MESSAGE_EDITED','MESSAGE_SWIPED','GENERATION_ENDED','MORE_MESSAGES_LOADED','APP_READY'].forEach(function(k){if(cx.event_types[k])evMap[cx.event_types[k]]=1;});}
Object.keys(evMap).forEach(function(ev){
  if(boundEvs[ev])return;
  boundEvs[ev]=1;
  try{cx.eventSource.on(ev,topWin.__eldCoreEvDispatch);}catch(e){}
});
}
}catch(e){}
_eldWasOurCard=isCurrentCard();
scanAll();[250,800,1800,3200].forEach(function(ms){topWin.setTimeout(function(){try{if(typeof topWin.__eldCoreScan==='function')topWin.__eldCoreScan();}catch(e){}},ms);});
topWin.__eldGuardTimer=topWin.setInterval(function(){
if(doc.hidden||isStreaming())return;
_eldGuardTick++;
var remounted=ensureChatObserver();
var curCid='';try{var _cxG=topWin.SillyTavern&&topWin.SillyTavern.getContext&&topWin.SillyTavern.getContext();curCid=String((_cxG&&(_cxG.chatId||_cxG.characterId||_cxG.groupId))||'');}catch(e){}
var cidChanged=(curCid!==_eldLastChatId);
_eldLastChatId=curCid;
var nowOur=isCurrentCard();
if(!nowOur){
  _eldWasOurCard=false;
  var _fbG=doc.getElementById('eld-float-bgm');
  var _hasOv=!!(doc.getElementById('eld-hb-modal')||doc.getElementById('eld-cf-modal')||doc.getElementById('eld-ui-modal')||doc.getElementById('eld-acq-modal')||doc.getElementById('eld-det-modal'));
  if(cidChanged||remounted||_hasOv||(_fbG&&_fbG.style.display!=='none')){
    if(topWin.__eldBgm&&topWin.__eldBgm.sync)topWin.__eldBgm.sync();
    if(topWin.__eldCraft&&topWin.__eldCraft.closeModal)topWin.__eldCraft.closeModal();
  }
  return;
}
var reEntered=(!_eldWasOurCard&&nowOur);
_eldWasOurCard=true;
if(reEntered){
  try{if(typeof topWin.__eldEnsureStatusCss==='function')topWin.__eldEnsureStatusCss();}catch(e){}
  scanAll();
  _eldScheduleBurst([180,600,1400,2800,4500]);
  return;
}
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
},1500);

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
      if(_eldLsGet(cacheKey)===targetVer&&hasVerInNotes(curNotes0,targetVer)&&curVer0===targetVer)return;
    }catch(e){}
    topWin.__eldCnSyncRunning=true;
    try{
      var logs=Array.isArray(mf.changelog)?mf.changelog:[];
      function computeNext(curNotes){
        var pending=[];
        var strLines=[];
        for(var i=0;i<logs.length&&pending.length<5;i++){
          var it=logs[i];
          if(!it)continue;
          if(typeof it==='string'){
            var s0=it.trim();
            if(s0&&strLines.length<6)strLines.push(s0);
            continue;
          }
          if(!it.version)continue;
          if(hasVerInNotes(curNotes,String(it.version).trim()))break;
          pending.push(buildBlock(it,mf));
        }
        if(!pending.length&&!hasVerInNotes(curNotes,targetVer)){
          var hl0=strLines.length?strLines:(mf.release_notes?[String(mf.release_notes).trim()]:['已自动同步至最新云端版本 V'+targetVer+'。']);
          pending.push(buildBlock({version:targetVer,date:mf.updated_at||'',title:'云端热更新',highlights:hl0},mf));
        }
        if(!pending.length)return null;
        return pending.join('\n\n')+'\n\n'+curNotes;
      }
      var initNotes=String((ch.data&&ch.data.creator_notes)||ch.creatorcomment||'');
      var nextNotesPreview=computeNext(initNotes);
      var needNotes=!!nextNotesPreview;
      var needVer=String((ch.data&&ch.data.character_version)||'')!==targetVer;
      if(!needNotes&&!needVer){
        try{_eldLsSet(cacheKey,targetVer);}catch(e){}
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
          _eldLsSet(cacheKey,targetVer);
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
  var CUR_VER=((topWin.__eldHotUpdateState&&topWin.__eldHotUpdateState.manifest&&topWin.__eldHotUpdateState.manifest.version)||(topWin.__eldHotManifest&&topWin.__eldHotManifest.version)||(topWin.__eldManifest&&topWin.__eldManifest.version)||'8.6.2');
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
        try{_eldLsSet('eld_off_ver_ts',String(Date.now()));}catch(e){}
        return {ok:true,version:String(j.version),hasNew:hasNew};
      }catch(e){}
    }
    return {ok:false,version:'',hasNew:false};
  };
  setTimeout(function(){
    try{
      if(topWin.__eldHotUpdateState&&topWin.__eldHotUpdateState.repo)return;
      if(_eldLsGet('eld_off_ver_chk')==='0')return;
      var last=Number(_eldLsGet('eld_off_ver_ts')||0);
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
  var DEF_MOD_VER={core:'8.6.2',st:'8.6.2',hb:'8.6.2',bt:'8.6.2',cc:'8.6.2',cc_css:'8.6.2'};
  function getMf(){
    var st=topWin.__eldHotUpdateState;
    return (st&&st.manifest)||topWin.__eldHotManifest||topWin.__eldManifest||null;
  }
  function getTag(){
    var mf=getMf(),st=topWin.__eldHotUpdateState;
    return String((mf&&mf.tag)||(st&&st.latestTag)||'v8.6.2');
  }
  function getExpectVer(k){
    var mf=getMf();
    var mv=(mf&&mf.modules&&mf.modules[k]&&mf.modules[k].ver)||'';
    if(mv)return String(mv);
    if(DEF_MOD_VER[k])return DEF_MOD_VER[k];
    return String((mf&&mf.version)||'8.6.2');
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
      var ver=String((mf&&mf.version)||'8.5.1');
      var locN=(mf&&mf.runtime&&mf.runtime.total_location_images)||509;
      var wbN=(mf&&mf.runtime&&mf.runtime.worldbook_entries)||677;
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
  function upgradeStaleBattleIframes(){
    if(!isFresh('bt',_mem.bt))return;
    var btExpect=getExpectVer('bt');
    try{
      var chat=doc.getElementById('chat');if(!chat)return;
      var ifrs=chat.querySelectorAll('.mes iframe');
      for(var i=0;i<ifrs.length;i++){
        var ifr=ifrs[i];
        try{
          var cd=ifr.contentDocument,cw=ifr.contentWindow;
          if(!cd||!cw||!cd.documentElement)continue;
          if(!cd.getElementById('eld-bt-root')||!cd.getElementById('eld-bt-raw'))continue;
          if(cd.documentElement.dataset&&cmpVer(cd.documentElement.dataset.eldBtVer,btExpect)>=0)continue;
          if(cd.documentElement.dataset&&cd.documentElement.dataset.eldBtUpgrading==='1')continue;
          cd.documentElement.dataset.eldBtUpgrading='1';
          try{
            (new cw.Function(_mem.bt))();
            measureEldIframe(ifr);
            setTimeout((function(f0){return function(){measureEldIframe(f0);};})(ifr),180);
            console.log('[EldranHot] Upgraded stale Battle iframe in-place to V'+btExpect);
          }finally{
            try{delete cd.documentElement.dataset.eldBtUpgrading;}catch(e){}
          }
        }catch(e){}
      }
    }catch(e){}
  }
  function upgradeStaleAll(){upgradeStaleCreatorIframes();upgradeStaleBattleIframes();}
  topWin.__eldUpgradeStaleCC=upgradeStaleAll;
  topWin.__eldUpgradeStaleBT=upgradeStaleBattleIframes;
  refreshSplashVer();
  (async function healSubmods(){
    _eldPurgeLsBloat(true);
    try{if(topWin.localStorage.getItem('eld_hot_mode')==='offline'){setTimeout(refreshSplashVer,400);return;}}catch(e){}
    var db=await idbOpen();
    var specs=[['cc','cc.js'],['cc_css','cc.css'],['bt','bt.js']];
    for(var i=0;i<specs.length;i++){
      var k=specs[i][0];
      if(!isFresh(k,_mem[k])){
        var iv=await idbGet(db,k);
        if(isFresh(k,iv)){
          _mem[k]=iv;
          try{topWin.localStorage.removeItem('eld_hot_mod_'+k);}catch(e){}
        }else{
          var ls='';try{ls=topWin.localStorage.getItem('eld_hot_mod_'+k)||'';}catch(e){}
          if(isFresh(k,ls)){
            _mem[k]=ls;
            if(db){var saved0=await idbSet(db,k,ls);if(saved0)try{topWin.localStorage.removeItem('eld_hot_mod_'+k);}catch(e){}}
          }
        }
      }
    }
    var missing=specs.filter(function(sp){return !isFresh(sp[0],_mem[sp[0]]);});
    if(missing.length){
      await Promise.all(missing.map(function(sp){
        return fetchMod(sp[0],sp[1]).then(function(txt){
          _mem[sp[0]]=txt;
          return idbSet(db,sp[0],txt).then(function(okIdb){
            if(okIdb){try{topWin.localStorage.removeItem('eld_hot_mod_'+sp[0]);}catch(e){}}
            else{try{topWin.localStorage.setItem('eld_hot_mod_'+sp[0],txt);}catch(e){}}
          });
        }).catch(function(e){console.warn('[EldranSelfHeal '+sp[0]+']',e);});
      }));
    }
    upgradeStaleAll();
    topWin.setTimeout(upgradeStaleAll,900);
    topWin.setTimeout(upgradeStaleAll,2400);
    try{
      topWin.__eldEnsureCcObs=function(chNow){
        try{
          var c=chNow||doc.getElementById('chat');
          if(!c||typeof MutationObserver==='undefined')return;
          if(c===topWin.__eldObservedCcChat&&topWin.__eldCcHealObs&&topWin.__eldCcHealOwner===window)return;
          if(topWin.__eldCcHealObs){try{topWin.__eldCcHealObs.disconnect();}catch(e){}}
          topWin.__eldObservedCcChat=c;
          topWin.__eldCcHealOwner=window;
          var MO2=topWin.MutationObserver||MutationObserver;
          topWin.__eldCcHealObs=new MO2(function(){topWin.setTimeout(upgradeStaleAll,180);});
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
