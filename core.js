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
else if(k==='声望'){var rhM=v.match(/人族\s*([+-]?\d+)/),rdM=v.match(/龙族\s*([+-]?\d+)/),rmM=v.match(/魔族\s*([+-]?\d+)/),rcM=v.match(/商界\s*([+-]?\d+)/);r.声望={人族:rhM?parseInt(rhM[1],10):(r.声望&&r.声望.人族||0),龙族:rdM?parseInt(rdM[1],10):(r.声望&&r.声望.龙族||0),魔族:rmM?parseInt(rmM[1],10):(r.声望&&r.声望.魔族||0),商界:rcM?parseInt(rcM[1],10):(r.声望&&r.声望.商界||0)};}
else if(k==='生命'){var hm=v.match(/(-?\d+)\s*\/\s*(\d+)/);if(hm)r.生命={当前:parseInt(hm[1],10),上限:parseInt(hm[2],10)};}
else if(k==='魔力'){var mm=v.match(/(-?\d+)\s*\/\s*(\d+)/);if(mm)r.魔力={当前:parseInt(mm[1],10),上限:parseInt(mm[2],10)};}
else if(k==='经验'){var xm=v.match(/(-?\d+)\s*\/\s*(\d+)/);if(xm){r.经验=parseInt(xm[1],10);r.升级所需=parseInt(xm[2],10);}}
else if(k==='技能'){r.技能=(!v||v==='无'||v==='空')?[]:v.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='专长'){r.专长=(!v||v==='无'||v==='空')?[]:v.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='副职'){r.副职=(!v||v==='无')?[]:v.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);}
else if(k==='所在'||k==='所在地')r.所在地=v;
else if(k==='时间')r.时间=v;
else if(k==='状态')r.状态=v;
else if(k==='武器')r.武器=v;else if(k==='防具')r.防具=v;else if(k==='马铠')r.马铠=v;else if(k==='饰品')r.饰品=v;
else if(k==='行囊'||k==='随身物品'||k==='背包'){var bg=[];if(v&&v!=='空'&&v!=='无'){var _sp=[],_cur='',_dp=0;for(var _si=0;_si<v.length;_si++){var _ch=v[_si];if(_ch==='（'||_ch==='('||_ch==='【')_dp++;else if((_ch==='）'||_ch===')'||_ch==='】')&&_dp>0)_dp--;if(_dp===0&&/[、,，;；|｜]/.test(_ch)){if(_cur.trim())_sp.push(_cur.trim());_cur='';continue;}_cur+=_ch;}if(_cur.trim())_sp.push(_cur.trim());_sp.forEach(function(it){it=it.trim();if(!it||it==='空'||it==='无')return;bg.push(it);});}r.随身物品=bg;}
else if(k==='不动资产'){r.不动资产=(!v||v==='无')?[]:v.split(/[;；]/).map(function(x){return x.trim();}).filter(Boolean);}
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
var _ELD_HB_GZ='H4sIAGoMLWsC/+y9a1NjSZIg+r1+BV3XupPczk5IEshHTc1O90zv3TLrmV6bnrG1tdoyTIAyky0euUDWY+rUNQQIECDxEgiQBIj3I5F4CCT0NKuf0qU4j089P+G6h8eJE+eIJHu6a27vXCuz6k7OUZwIDw8Pf4WH+xe+wYa//+V/6/j7T/7xH3/7j79r+Ljh0w/uvRoefj30vKlp2D803NP/suvFw/811O3v7fli8GG/f7jp5aumf+l55ev/F/jfy7Znzb/oGvT7hv1NfW+Gerp+0dvT//nQ33Q96+ru7n785PGz1uYnra3+ziet7c+aW9uau/GxteVp19Pmbp+/s8nf2z3o6//FlwODvd2/6PO9fvi6/+W9Bw4ML3xDw71f/wUB6Oru/wuOPuj78uHLnuFXbzrfDPkHuwb6h/39ww+7BvreC0NTn6+n/539U8vbf/7gs48++ELQxW9++7cdv/rl7379F6CM3oEu33DPQP9Q0/+n9HD7sP++VHD7mH/u2iu9epf0l7/55Je4pN98OPT51x2vfL0DHz7/8NVA79cdXb7XHz7gbz/3+1/D267egTfd9EDvB3teDMN7/Kej1/e5H1/7fR2+f3kz6If3/N+O1wODw/YP/V2vBgbhl6Ge3i/8g+KRfhvu6fZ/2dPfDb/KP+mXvoGBfniL/7waGPhcvB0a9g12+r7GzuivDpzph9+6Z/e7X/8TzK3xxZv+Lpx/o+/+N/hz38fffPvRi4HBRnzo+bj5o56/8j3s9fe/HH71Uc/Pf36/71Pfpz2fffbxo48G/cNvBvsb+j769n7jpx/6+jr9gzCjIZhRw4e+oVcdA2+G7cdOf29vR5/f1z3wJX/s7e7w9Xa98vd93TH0ugcwYr/kaHnh94nP4BX/dHjQ73e9+KKnt9f3Ur7rGoDPfP3w1n7T7fuyv+N1r+9ffPLN4MsOmJfz0QtfzyCOPwh7VL4bBIhh8bpkq5d+32DHl6/8ftn1y4He7qEuX6+/49X/Vt9BI99wR09/v3wJy9jdMYyv/YPKy6+Hhgf6/bAog5/75TyhFVDly45XA0DH8iW0+7rjpa+31z/4tf2yp/9/v+kZ6sFFk68GB/o7hl75uj7vld9+3t/z8tVwh2/Q3y9x0NsDxNs3MDRkv+jrGQQ0dgwPfOlACO8GBwY7FBwM+D7vALqDHSCR8Lqn39+Fs8BJ+hzgBn2dnT2AhZe9AwPy3UDnm96Ol296erudV1/7egGczkHl2yFf73DHax+sojI1mBVQjU0u8m0/vOsc9H+p4AWJva5LfDcEu2n4TZ9896b/c3+/B/1f+GHbwVYdGKB2OLUvgQz9HFXdwDz6OnydXxPmgK939L/u6ujsBYwDab6oezkMu7dffds1CKvu61VfIYnSXnbe+b/w9wMVwGu/+pqTHEzF+46TnPoSCQFWS32FzOF1z0v/gAseICH/MG4l9SXxns7Bnu6XruG/fNUz7AcCqHvX67vlnVg8oIAvO170ImV1fIEUzBfllW/wNfDP3p4XHGmvBobFDsT9iW84idLWfNnr6+Zw9PXAAN1+V0c4rV6i8F6BmddvBl/DruStnYaDA8N8NV8By+CrNwRfqcxpqLenzw8sHabOAee0JegYuH0v8SxBNcP+vte0x2i7O8j6cqC/GyDsBBLqVlrRW5Axr/ygRfSq7waA9faob6DBS+DkYpuJl7jOcn+Kd3ziklOIl0ggQ696UALB3oUh+7/GlfiQeFr3QB8KIRqio9+Pc7efxHLQzAktH4JEFb1ymTboRy77ZlD9qmf4a/yIEw0fBJ4EE6ZBkRrhb5dwVOSnD5h9bw8wJ5IPoj9ORJxDwoPgRUKC0iaFP5AhAU6wc0UiqmLQLUXd4lYVig+E4KId96FN6bDXO5F8PnwF+8GRNkSdNm19iOP29aB8IlheDPqHXnHRQJK4843kBB92wTK+7hGTGhoWfyIsL3woHOm5s2ew6xWQ/2Af4hz5Jg7jG+xClvZhF6g2gDSUaxz0rle43YdwEoNdvm6OSlXj6Brs6RuCler2g2pkT73jS77rcUUHB7o+76D9KtCALBjB4JydhOWHXO8VIhhggh1rs84Pu+EP4NjA8fz2E4hYoi2+EWClQRPFH4e/7KHt+tqHTBRoDWB0UIk605BvWPz1gm8B/qdNdPg37KHBPl+vUHPE7MTTl4P+LlsB8g0P9Nqt+vCTHlthejHwkvg1f+ocHIA9Xa9rveoZeu233wz5enpRm3rwIWwI2KLIDvifXYM+PiL+PeTnG5T/DeyMwMIHmxPwB44SxDUKEmeDdr/kMlmQADwN9b7p6bL/ftMvVCR84tsKVn9Q/AjrKaQS6UZ8QsBR/cgRSdrxndBBrF5tJKdN75CNkfKiil3Yuf2cCByhLZfbUXEU7kZvUdRz7YgUCt/Lnq4OH1Aol+DiXQ/+X7+EADcdau+A1GHxyveGa6YdxBClosN3lINlPuCXOOtXA69tSN8MDaNubo/WDVvoha39kf4CmxT5hc2W8J2/9wWQ2CBxHq73dA71wK7qd7/tG+gFG8OGCmVfpw/1ry+J7vHFFz1DyN1hp3DKw1f0DAjmdIJvOCdEBA4rL7r5DrLfAEPxw1u7D1RhbV5tPwv4ORh8x9lIxTeIEgUGWpeuQa4AigY9r4HcBgZeqy+AGl5++Nl9x1743T//quNXv/k7MoYkB3/+6Tcf9qBVcgtx9HTB+3/dXFiAv9FEYYkdsxIy1idZ+gQ31ptOfDkRZJsRc6/KLs8avss1qI1q+YgZzZkrk6ySMqfPWfz0D6WpWmnajETMbFKfCTWZkXP45w+l0IffPlAAqSdJDsvv48c2KLsHMBDbGq3lT/WNbQ80tXzCgUbPhFkmqaerAI2xVjbWKmx+ytgPsNkCQGOGKmYkxPKztcJ6E9vbM+cu4BkfzKs4zIoe6gF0dgdBth79Q37OBi48Vyut6yNFo3whIavlZwAytrtijZ1yyCYWrbUjcySottZXN434KkAM4AJwev7IXBytG9y7F8U6RdNifOs0yjIldrpvrW0r45+KdZrjmOErdK02BfzA+OZ5SrxMRQEEI7sNKEF8GOeXsFSwbuwsegtICisQ8Jys2PjYu6wVJ1jwrbU/4YEHVspaG9f3ShwkWJ3Ny1p+iZ1vqN8gGJG4vlWq5ctG6KaJBWeAbm4Dw8OABCBLCQGIvnZoJS7Y3oJR2NdDI/VrY0QyCAi1MyeP9fGqbA1QsHRIzwaaauUjtp+uG9zD6gRdrDh0YUXmrMkFfSbMwitmalYODy+Ng10gaSuwxEkjn2TxMi0QW54g6oAPYIGoC+PoxkpdU0csUXCDcQt7FZtnSQFlKaDvrMISOzsnsWMETvR8hoVj7HTX2A04oMjW+lWOZVesyTCbWjBmzhEl4ZQxN80qOdzNQCLmcoUdBuv3i8LcxaqEzwQsZmTJSiSsxSmjUGXnMw5E+by+umfGdoE8cZ/kcpxIAldGOcYOx+A/cydglJJGNMGWAvAl7pitEmyauuHdAtTeL1GJjGtraUyPBVkhJkcnYmS5PZacNlMxPnQkDpwLWc/RtbE+XsuH2PkoNNITh/QxESq0aQIggEQ4Q4mEgAF6eUid7KAlShwKkCSjQnZ6Nc8K48A8HdgiR0AaxkGgVjgQXM4aKwPvA/pFKi6tqp/hKnGmzLZSTcbBAuwd2EX1e0fxttShCHaEHt9nN1Ukt3exNCu5aC3BQm7CfiZma4YnkHCAU4/NIbONnFiTs/pKpgm3F7CisyhH0XLlNiHg8abYMM3tOeIIZq2vlI2VmMrpFNmQqFUObM7C0akvL+hXEWiN0CgMvgmXCeRAuh4Ml6vmll3N0ikrlmaFU+uoqDIVQhaMIGBgpVHjJCNbA9pYPEvfIDArkygnbxnf7aqysbBo7x6VeRCb8KwPYAGnWc4iELX8JO5n5RtYqHfxGzccbl+UDUc8pWACFmTpWi9F9dN9N50IVm9jgrezjhfYzgmLb8sPOIXcoQ9IL5w9eOTUGRmZ100F1z504B48C1xLH30LjEsM7m3qGsrj1ZIyZN3emYQm+Dheqd3s14s0N7eqa4343k2wdFa/WLMqax4+5XZr2YMvXzpI1i9CuMPWYyw/KkfWI4v6WRZWE5i3nr5SeEI0U8uPsMQZ0IJVXMBvXDzI6+yyR1zZtcmruCA2cS5l7JY8jIjNh63YITsLwAg4qKRiF9uqG9HxO92ynwTj3T1iN5fvGQ54B5vbBX4CM62VMsbUFf1WP6LqQJNYnVawmphi5XMY2sqX2dmccbrw7jlexY35S7HWfJrWaJ6lg/WDKv45SbHzNl6TayBzjLf7OuDrbA4m+u4BMwXYEzSUXjg2lqPvwqviy7QHnJ12FhJkOgnw96FVkem1CqIVP7vI28N+Zrs1XMaDx261pXzBxvDKqbEZt4KL6o5BSZ4fAzGA6KyOcQ5V3mHBK9RFx4L69J4Vn9CXd+gzFGSpDVRC5y7YYQJ49gkIWYC2Sd8Owpo0YV/BM2P+uF64uYxHQXSLCtFtpmuFghUtWiNbIPAd1QywNhoS8h+FW6oIGrG+ERMfgN4xu2UtFUhThvdNYFDAfEAHqINBNWgFdmJJRSWLTlmLe2x2TezTOhDYfAS4Cu1lvXCtZzdonzt7G7lCLkdqkBXPNRnFLBlZXLYdTDQZC5uAoDpNRDFRbSG7rOAmcGbtREAbNqLnLHP4Ti1ELibJPDa7grqI8jEq1BdFaxsX0opfc964axxG6uBx27h1Eo/rwNZRCTYQiCtV4nlBMnOH1tpErTBrrV5TU5BsbC6H5AVseicIL63VzXoF2jmIeYfyvJFje1lr/VoVNcB8YR/pl3uCXvTLZcKAGbqQrZGIgzNs+hL2F6pBQMj1lKIettxiYEpMk+2oCKAi0slszBa0bhsTxVAkiEb5QciaWCRjE4Uu6uyJ24Su55TLXoqDgkMawKtBtdJjc3py1MweuCiX71q0WmwStmJcC8Fp7x6Jz1aX8LNd/BJxM1dmi8tNejZuW76fKf7h2xiO9IEJPC05DMeKrnsYjl5OAzkKK+cib2wF2C4HiVqDENVDM5LbwDZC3KSiNiDuk9y/MDCqX90Di+IItOVAyIYktQejeIwdVNsKx3o+VQOyOo2CIo9mzcw5NAZxQ4rjKRgXqGSsTaDieFQl5wmYfFY82GSMofys28geH5rNXM4cwwuGZafzKLnvNnFofPEBR5f4DDYwqD22oWNwjQ5wBkz8HbaOx6d2i5mOBnaMVXBx3sNfVKgAe1ZxHD4mkEAoWEn0qZjlfevorUudvv2srm6psN/UHik2+sWleZYDC+6dUhu2DPB2b2skFNXD7yKUet+o1+VnFDOgGhmRGVZA3qEKJT2eQEcRevmKerrKQTjLo267dwk/wDd6cgw+I7vPiK5ykZ1NWqtVPXGFZlc+2QTyHBTG21R+r/Pa1ifyNh2DrCuf40oXpxXTDzVrGBoNQ2oQnwDGwoFb3YSpqJ+hMzKftIrxO8aXZ9aS9x27ADBGS7jkisrgHZflsigT50EwlF3fcNcCXyDXMYtrhbwubptE1mzfyUwYVdfTXZUyzNSIFa+w/D5uFLJ6oB2a4+SMXdqDPUHfEPcHVosy+xYfhdsdLUbfn3SoAwbCSe0mYFAVBu9OIdKQkKlf0uZFu4irMtDGOF5xwLjtRFjqBLZnz8ieYMc3RSB7h0hPg0CIIGNYZNOIboLiwUdA+0tfXYPG+va+fr4rPEfbQXR0Ak0iNqbX2FnJhQ1X+IBch1l7HXZGoTOzmtPzDiWoQOm5c3aObazTSfROJM5Q2N2UjcUxm58rZ3QuGnAdadgDV20q3FpgE1t8g54qesCKsTxr7G3Ar9SA1NdrNndNe7lWXGPbYwhCfhapE6jC47WrO5uvoz0kvGDI2DtlyTi6e6KbbKGsX4aMREn1KuKblZg+PsUmR1AnhDfk8ZheA5bl3Xrug30pMW5sQ3/uRg9k0OjbiLGlQ9XfYp2swjqD8mOUVgVW0qf6XslavTAKtrSav7Q1nc/U83AXvt1nQ7YnzPY6GRNRdOKmq2zL0XTMq11j/IxWAdghMEWyFHdRUa2s6ZvnqAXFj9nmpgG8cOEMNaA5JAHkhisZkOq2HyqEvjAkQ1De2e46mzqy9+Vnypm5BLju6MorY8mXbURz75ex6JHbHmOlEX1mCfYofQm7hixytQsEvLBvRM/u8Cd6wqnqDEJEDfRxFPNoRSwcYKcx8p6REpsws3k9dgT8FMls+q25EzUSIF2q7HAVTcG9PVjUeukq42hu81WhDn+UuhUtdebw9BYYU7BK1Nqs3ABJvcvR4AQE1dEu4nMnYlTKQJfGbOQukx82BpIqN/lFUy4nZIiFa/3dx5J1Ijx7gg5oco+8x4/MPchm8AbAoM/0tSxLpsTHoKPbq28upMx5/FufWgXtBpbqDm3LE+lUByEpXEhlYKUG3+JQd+k53MUPWwMxRK1BH92eqB/TFYgl6W/Sxb70tXVU897j1uKHhGamQDonEGztJkXihK+LEyjjWhf3WbAYfz6k+CzHz4A7wGTFDN65LsDUClU8JAGqnVo1lveMwkH99+To/y4H78i5Skdpt66HEuYlxXpA8cDNpPX4GuAHO7+DUPEobrkCFgCAiLyD3H70DTeYZDSSCzPqIbgXLzBNmBc5bPWtFZbbfrdSsRGAcYGv4skR13Vq+REw9eljRE1um/QKY+zUCFyBKCKFWAl+qoPLrWlJsICZg8ZrHKwax5uE9HfzUZc0iEBrc3waHzcjAkrukHD15fZWOWGudfKHJlPvqaLDXSNwws7P9YOyrXkGZ3B4ULvsDwCgWn7SqJYQt6A6y4G9YXzCMlo7VPwOoyjf4UOXlqVMDw/eZ2M09iH8AMISPiBzH2hUv8rq51sk+4FsQMpJw1qN9XItiSu6wWtVr26y/ASby7HqiTl1884FwdMGsKdvKiy8rKeCwvXDvwFgHrXAv2xh9btcC9A2YNAYTd9iMdoxFXVQGFtZ/eoYoQBj8Y+CYm7WgYJ/A1A8brahaHdD8Zk7uPyHxg0sGXp3/5KIESD8W7HiiYxz63CumGgpitPOZjZm5lEzT4yBiqjoHmOANP1iTc/zQAAwU9BYiMwa6ZSxPo4/AKB7k/AlqJv4JQJC8ZKu8dVg9lvczbCJWXUMfWBb6PqCbWKMhhRvTADfb6VIEnNAVP80Nx8ACvNglMYXgYMuCNyR1N7zZQz0qIRg6NrNPissOUOvAiNNmdVjUDodnzy1Bn4FeioytLVxsKuspVM8uwi+RQ8kXw8RyegCQw29txGxppy7QM/lQ2AWZjktDGJJJQcL6AXMFFA/ltogxaboiYK+fUafoYtlMa+fl5FSkhuEERGV6gLFc1uhzqA35kNgjQnjHHCsBkfwQ2pS0fWtvH1UkR9j5SP6jD5Av3L+CHkkaCjp3XqxK0PIpQUbcY0On/4RusjKJJ5AkaeHD/euAyEn5lxab5s25uMJtGOIDu4eUsYACfF+uq8nMsphkAjpdSHbFYsvUX0lI6QieiKMpmC66ix4MUumKOiQDpLRCbZ9agDxj5XRY13MG8VJK7ovLDC+2k5ksHvB1ZsoUv/btvWMvWVrN63no8BVrJ1NM+W4Q83ourmUBB7guGSJR+kra8b8RO0G/UtGJQKfWctV/JJzaRnpWr8R5fWFOs8BuqUyAhWgf6sIgZ+stUNUZgqnYhsaRzfCgKdgrUoIg8W4TGWpDTazqF8HpT/BHQftkhzuGwE2ULthRwNEo9GOQLnzdFKJosCme5fus1/bbBE3h9yOaudeUF3ECZt/C4o5xuVsLXhsfGRMu2mAzji/RFfA4Tm5OghHe3rihD7GkMPTZWKXntAS950cSRsZaaotmqCGRoq4s1X/YmRTT6AVp2/hOYo1MqevRmQzvlficT1aMeb3jLkRdHItjQEU0JfHuei+JSP3x6g9+YsjIz6PPvjULHxfU3w78MhPY6NmLsPmdjhtFvfIq0Cf6eFtNrdCw6LQOp00x9exCxcI7itYUkKmbAkJn8d2zYNF9KAlDl1xWaUMvEc8xJdB2WTba9TAqOwiVY6+hUkj9sv7XL+0rQD3bQyvtJa3lSQu7INrllm0lhOwH9nEGeNuDdvJBWI4Cz9ZyW0MFYBfkylOAuFtPRPXE5vocAlGzess/KYv74DazCZyrDDtWQvXNSRJCteKOXKOvaOuzs8VlGDTMzxMD0+jTn6U1QOLwI2hjXHMfa7wjxmbY2Am32RrxTJBYwWr7uHV22qSOVTsuQPgoD+DgXN+qW9njKgzfVZJo5ABuBIl+omPeRDWd8P62rUZuUHEgcnIP/acL7oueMm137KpPxM31tMIL19Uz3ytQBUt5t1xruZH1kVr4An5VZojS0xYqWv425wK8/Wvuw/kPoVQb6ZJFFzaKMgd6kcpdOhVx6z4BNoSyjkEKmw3WeOogOqUbDkRJJdzFhChh8BwvgAWiXrCRkGPzZgzUUCYGyPKpToJQUm6ijCqQMSEzkRVGkTkAqvkDQAV2PNGzFpf46jZXzEuKrVyBKCzJicR8LchfWoOv3eNXX8NT4Jw5nh5MeAzWdE3Emz00LhIqxuSvJ3QwDjJiDZnc9AAZwx7OLrE5qf11B7n1pPHxvi1mdkwoptgENcxRvd9SqmkHNhcYX4XpKUZWBfGtBPrVgaTkF4iD8gWa+UlZCEzGwAB5z2fue+dSAq47YqZnL/tKzTDBywYwg4Vw9OopozqlnT7WgUePKvvpAHz0BSnx/3+oLfCZ3g4WN0CZDQBWzaXp93O7rrLadIpYstpK16x1uetm6oKAvev39BZj2P7YqOdKGrQhQLqZ+srGANGfrPpHJBKk7FwDf9J8069RuNsDfX6olyJEZsizvJGYss6zlvHh2Z4kUvFCJvYY4UEvFG1iFohhaiIl1lhnx9+HLDcCaAIzHgR1XxTNgrn8qzddcdHQuO682dDcyyZJJ6U5muFBe6CQR8nECQqLorzhi1N6Rk8jSHvDKHEOZ8Ud47kgJ4rf3JI24Ixg/MwUeK8OGQApV8NWNDalTLkHsuPwZbEnXBeMGZKsCIAE3xizu/Z3jvXHRw5vvtGYf1OWLsBirQWN2s3lxSM4xDFRUi/SAmbCRQT0Ov4wRanzplNfSTA8JLBOTuYANLUL0roTQfWkkiw8Sotw7cffWDf6W7oGfrNQNcnfS9/2994/5sPhge/5le8v/h4eOD1f+/pf4h333t/NzyA9u7Dl/7hT4b9fY33/KiC93d0dfffu/9Rz4vGLz7++ON7zffui/veL3y9Q/6Pvu3yDXe9avTf/+bbD8QPw4Nv/B998K16ybzlB0iLILIvAEX5h4d+0fI37S3t7c/aup92vmj2N7e3dz5t7fY/a2/u9D95/Kz9ia+t+5nvRbvP3/0DpEb4gYf+o9Mj/MDj/htTJHhGb/pTRldTKfzDJ//3f/2nlh8638B/rAtp77yFp17Vq7+l5r3H9kdd3bv91tptF/r+qEtw6pGmeicMtnfrD769W//G197e4mtubm1p6W5pf/Ss3d/sa+tsb26B/73ofvTU19n14tGz1s7OH3x7/9lD/4nb+88e98/a3q1Nf8ronkwprR1/98v/8WNCkR8TivyYUOTHhCI/JhT5/11CEVXsc22u9Udm/yOz/w/B7P8Mtu7h4D/y6P8jefT7ufGfxX3/YnwW1OrHP7h59fhv2rp8L7qePX3U3tnua3nS/LStrf3pE9/Tlu62ts4XvqeP/b62py1PWtp+cPPqzx76TzSv/uxx/yzz6nHTnzK6x7x6/O9hXimpoBo8uaAaXMmgGtRsUHWawOP/M+AS/EiNZm645RZRQ33Ma0NdPoWG+gDMBs9VxwZvJGKDJwSwwXNVqKH+bmJDXRhWwx0ZeDiyf9S6ftS6ftS6ftS6ftS6fth0mT/KHCUQV0nQaSegVNJtuhNyqnk7nWyeTjJKJ0GlTN1pB7a6UnK6Emf+URk91fyi7gyk7uykt6bAVLJ//vtmSnVlPnUlNv0Bs47++YlG35lgVE0mekca0FtyeappO2/N6/mn5PL8s7J3/nhg+Bc6MFSiEf7e9/ofkBf/U0+fv3H4d8OD97/5oOdF4/DXr/0DLxpEVEIHdNn9yZBsiOEHdh8yCuEdbalTUpuHPoa/Qdzxd5p27979B30fDz3s44ELTY3/s/ubRw9avr3/P4f+06fP/1Ba/wz+gHct3zbB9wBUH+nWrz5+DXLC/0n/cGPfp48+e/Co+b6tRTe++uuPHz3TtFd/1X7/IxkG0YTXdXcTGgtP8X9O5/k/uwl9bV1jwT18wgsW+E8CmzQ9RLbQOHQfgycksl75MHaDT+yTvpeN/d2fdBOyfsL/dAVj8Ol29XR/7Kpc8Ck2/EzT8J+PbOh+8hOXNfEpfPWZa9yX/mGKGfnnwd4hPuyDL0FEcUAUADTtJ2pwiQ3Pp5/9UcBgL0odAg6Ft4vOT7q/+vg20vgVYOtvu/vxZ6CM/jfISe/97Ge3N/nrj5vf9dNfuUp3CHvp/n++vfHzZoJqYBBY/cefInCfSZOrE22uzp5bO4T3YIF9AzPu7PnJxx/jh/d5Jw9fvxl6BS+RdHjPb4Y/xrlDS4nwn/2sfrWILDv6Oz92u+P5j//ZfTL/vNFtqLvaPK5r01LXRgTwPHfN7P59OfN+nHl/z1/RjMSM+3HGMB2aIUD6Kf/5036wQX8Ovf/8Xge3cx5+6e98fc+ef0d358fe8+R3z0l1i9w6KzfEwIUExN0IcbcH4m43xN02xN0SYhtWex9BY9e26fO9/i++rr8d6PY3vqBt8gKpE6P4YnOSa917de8j+ye8263+1K38xDMP3NM0/sQSZ3p+2mnYd+8j2b9xUTECV85vfqcTvHKQnXF+GnJ+ovs/zk9d92yWdq//nhrC9c+fdPz9r//pl5j29wNHU3r+zVD/83sYX7x2zS5T5lnu3oO+548e9L5+fm/43rcPHDWKWlqJBEaer68YRzf3eKtBaKXoV9TMGC1jWBy/eXlPdqYqXqK7NbweiKH52RWnnZpTm9oBHwa83QbgB1J9Ez3SLdClQ+NkjXrshFaqXme3y1n5HXZxZK1eOyNLhY8aqTc43cMqmqnoT7n+SP31cugcfVa0W7rGaOzlSacRV6PtX8WVL2e0TnsVUNuQiwANzf0AS204i+AoqAJnK6e1wgLGRGN3dqsPbJtArDxPD+iMhk2E9i8aKFeeHJClsSCGgmVc3JQzR5AdDVlQBKXzC14qyFEMEIkcyqDj9EPGhuhDuRnktLAtGgHKUQqvJKj4tY0Q0cDOtqTgxLZNRIvElLV4xC7eOi1Ui8VZR36L04M7aQoJCrKvELmbqZaLmNs2XuTBja52ifPjlptoZCf8crf4wLFARDt+78QKVjGngo2KQXtVpHUiSQDDtatpzFa0tu0gVrVcxGzCGWt/TU8uOMhV7BkbMTxM3m6Dm8Vl5YhW/GKIETowKtOuxXLMR9HwImFdbnCkSOQpRpJYsYs1fWfVOqo6wNumk5hjZlFPVuRGwIFsg8pmBxVoYE3OOg1cZpaY/zy/e7ZZlSDjUI79JUldT+2zCcxoo1A7WWYC4KlV/XSWRTatyYiDJ5fJJkacCWNQNTDIyKZ70YU9LoZULkk6iBLGu5ihcqXTgf0DaRYKRO0eseSWfrPiGcxletu7MWNsjRrFqp69qKdu7oMRk+UZl9jcbq2wzNfIbttLHFe6aES/hW28wDSTZhuL7raO+0Ylc7zqdBniBKeC7Hh3BBQbGYyIv1gDKaKQprSEqZWaMscDqGMmS5KRNwGcDj9QsmzZKHWSUblBVALeRZfFBX09pu+k9Y2Y06WaFkqinjDqYu2ukH0x6fU0Jh0UclPyO9XIFz3GV834pGzFSUPa/nIZ5TVEtzAUjgEbg2P6VRpWUNlJwl0g+hl9i0Jp98gYWVA2teNHkAKVbW6y8KR+FfCKfFGszSvnksfu/rDMmyrmME1RxMuJRYE3MejJKnRk7oxa62seHutcvncJgEzYxdx7iT913CZz2ERcih27HUoeVero+ShLFNxtxOZzVJLdABKKOuywDSF3t9hMMcSvQm/yDtW5SF+MurCAGej4loYo0d4pzGwYhUC7TZYpbNuu4CIopVCwzkssfaKnq/XjCgeRnAtuN8pda3dqt1SdR5IkcG2uAnq0wi7inhV3O5fkCgFDhjFgAJYf9dC343yS0ovlJ8zwooSFc3i7qIyzmeMJc3mK60Xq9GTFGZs4zzBv2HoMBLCDLlmKRqVg5A75LTf6nTo1UocEYaifZY3QtrLnnQo2ctXNSug2UpflbSSzoRxtrpF5n0q1G3vzY96V73LmTBRTRW1WjeNNj+Jsl8SxaWCWfwD4N9dHMK9kLO+enlI3xx4jxD/BLCQXa8b2AitOe/iqUlxHYC8e59+AoQNaOmgDdXApR6TOtPmtXaBjhd7qzkKkgoFXUOPHerbkUY6UUxlVQzLDJy4u/4F6/8hGTpSQQze8uQ3kmukH6gWh16C1D/i6f93b/fe+141dnQ8aQLR0+f/RPzz4NZix3I02DOaf6hSBlr962aBpDY31b8FQBHiG3ww9v9fT3eu/96Bh4PN/Hux9fg/+6kEvyoOGrs6h559+9i13sjXY/p2uzgYwTBscP1/Dz34GIz+Exg+BI/q/+u0LgO4+b/SLR/ftn7i5Du+pLwX0hm+wCYECQBEwH+E7Dg++okcACh6aP2r4lnehfITgDHxuA8I/w27vAvo+vIIu7n/UQOb0O3pFjPf0v4TmotkHLljtn5Vl6h8Y7nnx9S97exvvf9OAi9Lbw5dFoGGoF/ZG4/2PxDMGDH32EW/zEHDya1/XKydk4EU/dIE3wRpe9BOsylWuhm/x2RkX2n3S/VVjD/doNDT2NPz1x2ohZNtn5sU2UG8voFeBWsWIxHoPudTe8PVQuv2057MHDd2gisFrxcHZ0wfP3QNdDynS5te9/j7QfRvv9fS9RMcMwIrL0/dw0P/CPzjoH/xvA4CWrxGe/oFf2C8BrG8b7Ak3fEOujuE+h8SH/NyRPPBm2MHZfVr2nyBMOFkBG7/whiMO9OOa4Yzwbz8aqPDQ/6a39yOJwoafNzxC5DZ8+6DhaVtzM9Ks8qUyFkc1DWXTB0d+38N+QPCgr/e/93QPv2r464bmOli6ev2+QRv84T6iCGddgJxdewAw71mlbz/wA77f3613VshUXJP34s41n39r77zvocEuAfIH334gWjRzn3lTU0Ov71++fm5zM3TGwVKABdoANNzt7/P1dzvxVL/8H78WJby/+fz5PTSm7z0Yfn7vXzdnww2YC21tggUP2fbYvQdDbzqBn94kMftUssqSlJwqeMqvwe6ZoQKlh+Bv52Yxy9pyFeU28GXsGrRE3vPvVwN/yM/xNKpHN6hybm6KvlXt+HFzc3MfvwGs6LCi/oiookCaqN2730e9ry+JBCN4eTpHkof3DvILIeeJxEVOIvwLG/J8PNs8R4qqd9m3vKPnQk0RY3E/mMASryfRQD5JHFGIeD6iqr04dSRkgQknHZDI1kp6hBikG8+ZBuzF4NntG0CY8YosZ1wtofXIj5iTlyTlMF3bdoY6E0NiYZ2bZT1RYMFLzLKxv2JtT5iZZWO0BKJPiav7L7/823/q+Nvf/ob7Nm1n7PN7/5e/ve1Rc/O9B7brFl69aO561o6vhF8WXnU+bnvW/QxeCQcsvGrt8r1oa8bIQczsfDKD77qfdba1d0Ez4YyFVy3POttftMMr4YTFL5u7Wl+8wFfk6YVXz9qetHV10yucO0Lx4klz6+N7HyhlnP/ht38nwkO/Af34nuOhvfegzkH71fOWloePH3z9/NGTh88e9NqU/+K5PfcHvV88v/ebLx4+evr7kaXHbfcevOJExDuhxEZNmK+gsgYIhf5fd4GMx+wWh8HvRwJUqYj+ZpNx+AT+0EOreiZ678FLUAuHcOUw6UYtH8ZMrjy/BM+7EYOWaEIVMjQW9D0w7EfbGxP0mXtVPX1Fn2LznQBQDb+SP4sNYEsUl8D4xvpSoRGWOPx+BPTwz7983qTOXvM01cSsNqvmeMh50LMbmpwi/2YXQbTiOUoD0ISUioh2HNwc0W7/NiC6/WEbIvrZw5Y7Ed0CiG55KhAtBubutybMSjCVJKzbuMacGJEQIMuYOjdnr7DazUrGCN1w7C8ZlysS0TRb3n4JekP88r+Ny2UbuZR9Rsw8ivfKqS4YoNWKX8N2wn0UDrDCvr6eha+RpNfHQfGmlzjdqaqeXJDoVnFgo5vntoFGGrsp4dxDq+bohTmzoKlzpa7EK7rYL/GsHBFwRLtPCL563vboYTMiGvF9F6LbANGtzQLR9CM7vQJgiIFLai5N2tSM+ERS5vm3WXAG0V7MEFkbcyMAhcQ2JVUkCkJUT2I2Y/Tsx2dgi1uBSYlzYPWrmzQwUTDQPGasTmBzTK8wvQOPtcI6zjB8hUmRT68o7TEMIlGtYkHzdKrRa0wbkV0RD1508qMUIlzXScpXz1tbHz5FfLbejc/HzYDPZzY+2e4xm9vFCWdOm6g6hOC3Aq3UwChsYxtA394K2FTyhCCfdDCp9KSnZ1g45+YFemIEGQVw3L0NOw/2LKGLQ/VzGl3FKkHCEgWHUJU5azQWWp3bC2BYaa652GhTT5Y42tSDJS7mtpbNeSRfbmp99fxxK+3/FsDmHWhsc6FRP8tjp6e7xvokVpgUegUHyDa4CZ9qS7CaMwVMpLo4CqTrcAAOIYljwYv5R8bYW8yDuHlZx2Rxg5dWMeVTbIsVloUkt1ktqBKY0CscQA4AjDgUJsBoHALPmJpgcwu1mxmiVfgJl7y4YIxj3nRoYxRuhPQ/C7DwGSpLp6vIxwmdhMTTKK4OYWHmLUtP1QoR/XRXLp+Ke02QhQ0EvlLXQlNxA1PzbAd5CEh7wXUGCHvhMV/ElvfshUftKC1tJk5owxy2G4uAJOhQboL8WK20TxnTWSWHvCWcopTinD/n4A+QTFJqqszH2SCUKBdk51IAv0okjJmSsZ52r6ZgcPEytMWSNcFLD6sxloNmahYxH9syMwFUCmNztfyePrPvbBMFHZo6LQ0URiAgjuuJIp5GABSBE60+9a5Wn2JX4l49WxXoV49WgbU/pT305G70t6AMbW1z0I9rXFrGnNu5tyx4JffMegxH4L/rU6ssvu3sFRBwOxGrsE+ikloiOz9zOLe6rPMRfeUGWvEM/Tn4mogRJSc/ztVXYvr0CEsu8MQxx9Ze2pzfU/DqzFOjoWUjzdOBxJY8Yeaoch8wf/X8ySMbVa13ogoptd1mN3xTJKiMEtXBlXqGO6s8ikM7rzyXgk5meRKKWB6KS00ju82CoC05bMiYiMJMUSkgxYWKNhW2zQhmrJFUmy1S6mGq9oOYhr8Lu/r5JNsdp32LqX+I+/PiwMiSigU9ERJ58Qvbamp8iWwVU5qafB8xjSmQaLT0iUYAELwsv6+p3WkqrjTUBkcj1FLwHMFEw4sqhSuH/UTgrrP+r563PwHtEPhL83sIvFklcDWBcyMpiWb58L5kMjxpM2J6aR/0w1q+LBbQTpmMP42WjeKi1GectSIMjK4ZYygAWbBsjoIpdYF8BnQ1GDKUZemktSzXDWxedlYAbRCMnVp5idutEVyZ+RM1SzR2wKtuwdfG8SaBIFNB45pTNa7dFZYfdfaJgi7Nk7daUzvQ1LE0NXW0pg6r0T8wCfNqDrif2Gs0KieHaonyoVrLk46IcCIxaBGdQAwQ8+1cW2pp9Yh5Yf7ZK4jb7pEUEMAMZ+aFbbI8wXsSyidPm0m6uligOj3fo6A6coGy9YF1ymU9QAmDUG496hDzetPkgoty+SbjbOItJtwcn1abYPEfDhm3BRBcTEiWjxg780jy8bQRirPguX5RdBbLRoumdqohWDsRLBYDqhZ9jiYXMjoVDTx1r+aC8qhqt4dlx6SIm9gZVqXhkGk0oKOhYTCMWCAZCwMypIUWqP3uBUJ7t6VVLBClWm4gWqNkrY366Y66y7DAS/AMxDfKaC7WzUrlVnlNmZdBEmHV0Au+gmsV1EcnctbiNn6iCHR7XQg6TI55cWpXCsxjsUBb42UTQcwNyd0H34/Mq/mgvx9RLDIbFZo6GU1trlEbt12LIUO2WatEDAHHan7Yjuhs88gZ4SiRGlGrqhGJ8gPcMWZXF8C0e6mooxnxKjKEQrskgNBuqqVbdR89tERqLDbb2cDdu57Wp3fNoDRwqS6tGH1xGz6y4uPCJ3SUQTg4EKgEne6w0pyse2COjOlbeWP0RjVtJR40dT6a2pOmVj7Q6BsgVWivib4DCXRLJY81All8RvOiQjPiM7keTnQW2R380BqLCeys2iFaIP6f0LI0370srShInrZLQeKq9VDaAnJCnyB2KfhRMUu1/cBYS+xgEFHwjHgLfpa44K6fhFwe2L5W6ppgM2e5xcEzDmPjyw25KtwhiLViYNbhMRAfIELxIL6YxLR+oqzULMGDjTmEyHx2K3pgXgy+Ps/Og6pFXI8YTQ1k01y/0Ijs8kyi2Y5uI68ZB5FPGk0VEtZPnhEnefrw8Z2kjwadlNWcAkm3ahKRbEph+iZPQXkb77XStBmJmNkkqFy4I8BQxox/jiqG+lZ+VjwqCZTx0S6hi5ymHIN+0MLg1gYVR8Y/7J6NSFzfKoGOQLIFt17kHHYi/s1r1cMfVK3eOFW8HcFD4SQHgpkLY+PdA1mWHj/hdUNopvjr/JR+uYzVO8erNFebFggl6Gea2xJpHYHncQ0C85WOvvU4vv9QilPhXDNdsb91hiKkInfcXcE6NOmKSLqqjEwpK8HQAfvaSm7QT+baPKtg3mvHc8gpQJMEgH/hP2JQm43ir6SNaqI2WiWFWaPjp5qsIo7NMEN3Jgl6pyYriaN9P1twnjVPVWtNLX+OX3qqY/PRd9CNGRRdqzXWNbWWuoa68RL8cqmfLXA5u7jJds6syVlNVLPOZzRZ11oTdZt4UlLxACCaWRAVkwtWfpudVTRZpFpj+by+umfGdgVusIxstMoiQQ019dMQrLy1tq3VE7/2rgXUbmmlhw5qhRmgrlppXXM/uLeQduuSa7LKuyYruGt69Jqlb/ivwSl2U9JkbXXNSO7om3vYiOVS8Beby3N9Y2mMCl/a0+Fqi5mKaRQ7gbxcrY2uqTXRoU2e5QPsfERTt4toQ3UJNPoHsItjiwcUEEoBcA3j5wrboMmDiqixwKSV3KZa4DCBVaN8oek7I3rkAGFG3200w/8K5mvFYz6jdMpMp7CdWtJZPFDWdU2toa3JEt6aWuVaUytQC+KkPcAJfuOY+tCodKw+UuSQ8ZKxGPuEBJ1OsaldcrxpItAKiJk2G1bk5jtdPsw4D7S/HdWP4o6JdbvCjoFrP+Ym1uNmjx/ew7XRO9xic22s6dBAjnfa6U1UXIGiWIk6YSGkLmhXVCD7l0odIJclnq04N0VO18NLll5noVF56AELDX3jJ3wEMxySDFJWdSCzypadqH/EDvUptJ1ExQleSAPwbI0pByAKNjS1L+dBw70dRo1fU2epqZPV1CE0FTPiG5ts6AFFr1IdQjxQG7loMhKc1Bo7EPy7HFXUEudVT9q4X+Ox1wPnVWxw+VrkcRVWITMu0rXiEqp6/IihdiO1GrUAmBSnZqbgkaXOqtkAoS+T+4eMaEL6iqj4mOXINBpev9zWr47hNR3K0magqmeUbR21zkzMGi2S0Ydlad3x1I5mY+NGE5VlI5uahElTQ7btBrQaalk0+xdYGlkhTVMrmIkHglBTi7dponobfqrUd5ML6QTs0/mME68P5gKdgj1+fPfu49ZXs2v5WHCvVniLvAl7Ehstm4QlAyuhEbiyeTBxnxtfqGEZhxHgfY6CMhFnu5Nmas8orsk2WO+gtAx6vXU8a68V7SSzGsc7ebwVFQ4RJLQ+rodKbCVEE3IOX+wpavSzbRZwkOG1tb6qid44/BJVyr0FYla7R9ZyAtf9ZgVUcecSAxB+88NngLnWR56D2tsI38acWmMZFE6jAIxrraLPnMM4/IBe0L9S6BeJeT5rcSuKajDjLkDzK8PtKiyggT9dbIKuz23Xsr6haPwcZHyZTFnnJdT4Ly7N6jzWX8oeSCY2tgnbAUABjUMHeXqWxUIlV/xQYWRRX93Sr9KomF9gGVBb0Zs1qxuiXPPuATnZcDPblwQcFqfgUJMoFH/xfy63sW57LKip9ZDFgyx0LJ75tlAqXMulo+skROGu2yScyFHEtD71uhhuETHNjoi5ajB3AkYpiXOeuraSR7d7GkAnhwUDi8DhR3yngrWIVkw+aSa4E2LiLagDVNoGNXCwewCplWk9E5cebKUSDqLe1uJBBmEQBWjo22Feb7poRC+kp8FaG2fhE4xScd+8cHaDgg5NHcN+2C2B5iEehF4kZk7C1UaxfR+HBAK/jkO1RIWvrU3Igva7ZQEaYI9sG5c2OBiC7HwUa09wm50kZx1XQerldTMRnXbNTpLjVCKUOyQu4D/HuTO2aUzMYQWuwIkZ5Ee/R+csWMYqChc35sSc2DKpfT0fVNzdVCmVKoFSsXSCrJYvktONba/hkUxkT70TgqE2hWPcCKV5QI66Czzo0uhZU8cR78SDrJ6qmWj3XaFzaXbLWipoamVT8WALFHrALaKUItXUiqSaPZtJGEeTFWA1VwlYNMDdpWKdMyER/k404Ny4+ur50xZ79Z++V5S0S4aIMVHWyBbGs0dGm5Adg2iYA1V4F9QkyRDpNSjlc/Og+X+XA7OYjuWcPXeVgz6kRBHVnKDvi4Tjs8N3MFG2cYS+jJ0A8uPiAR5NIsfDGH5cWeESSPAuzyxevgl+gs1Qy484C2rPXcNR8nvcMKN38IzymkLVz7J6aAawvsIVDgzgcqSNuJxGuHTupgEu6bSotfX9O0lRiiM7DWxj1FpcIt6A2MQHrhTKg6P9FZY/pTYg0cAQg4WmkyEuZpxAIAreWlwyTqrGwaq1x0XRXBikCJj95tWcvjXX+PO25p/+P4+am396X4oSjlj0oJ5U7XPGKWTqwETnFlCbAayuj+jZDZXD0bFRrZgjkGkA1b0nsaPRDAHvuIvEOHwEXAcjPo/wne+iGaZO33NYQFcK5GmBuO4HeG/mkqKt5W516BG66R43S2/0UoNZTejZGaTT6RSZUk1EBsJUnpqAV1JipDYQ69yLY84nxZHP3DTbx5MAjL6AjV89k0tBnQMt4i4pFmC7YPuDgB7ZApZupvPGNPry8KgfAIhXnPihdVYZEcUX3UGFoDkJkIm2UQGuUH0914EBx4ymzkuTDbX6GWr0jfhdHcGxBeU9SjondW6ecLLn6H9yNwtxGRP/uhleaTDDi9ZkRC3e1miXvYyxizzuu3zGkdi7cyhHuEeNysMBp2aRQ5afUs+cCTTEF0j/k1UsJF9YRgmyvwYj0TkBv+aSVTyn6I1SGIjEITqwwzFAu3ETYOEIBXASXCg1FMhxX8zGQLLIb+31xyN6HpMQQ9XLvj7pzODmGsgKFl2NFkWC2sODfaM4Jy9TQhv0tl6soeYWXtRLW85prL0emgqTRrXw0FUiTEx6pgf6xtliyhVY0scUeL7L0eUgXJvNTdTq53b4OV0z53hPnno4nojJdJ1btCpKWqKhvr+GpgbYTcbCun4V5Btbbju285bUBLxTiXb3Obc+ls1pMkNmRXAkbFB+ondLxM4VXtpAHXgubMxt0cbFoSiAp5zWz+eRXQarkiOqVYxEDeMZY3HEWDyknghKDP8Aijjd1cPbtRu85YMelYUSm8+T90GfWhH3qsBIyqfYXEYvJ2DCOPPCsnrlCssQZfbNg8D3I7OeqOPvR8KgaKmOVHVxNBWXmgqdpiLU2cvydrLwEQibFwS0957yV7i0LeQpaHnf5pbaIWzuXIOMSEAvQV4EgWCVQudclgYC/Qi2MC6DbZDjSeTqZr2jwFqbgk+ku8BMjILuRx3LgAe7D8BgrXJQ7x8gCPAgJL9Uq8SF5yd7xcN0Io7yDgjYn8DGOJSNdDd63D4CB0qKM+Uh1Y9c1ry86G1b9OSg4AciqovCRj2FDD5++keg3j4T/H3isEFfXmMgkxNJ9D2vxFiwSP1LzVzxxjSywLWZrqLJL4cHqoUFcZRxDid1AfRNZxjG3gZ6t2av6xAPmwUQTwq1MbLA8mMEA2HdyB5Yo0UVAmSudWUt1QMDD2Y0iTfN86Om9uPBv3p3XmAf3XMsmfoup9yi5w6CVkT6o7uFGcZGPXKE2WzV5dgUp/1hJDjer0C8PRDaHbsnPFwDP7ImJxHnp/ussuhQ/coZCAv9FKzsEYCUawqoiZkr42Y4p66ClGOKV5Kkhzjy56H8BA3ZnAACD1Hbg//Y/ILqhjTiWdgWMDL3nErPjECWJqfgwa+SdoCjl589XZMDFF0wMgcB2PWtxFGe3U3WXgyXGtB4mwjiJOJYvx2MRByCMwHFDcnKwFFWjNmTJmP6bRMLRpuo7huMrp8tKBHzAkCyIElA6ys3wGOwciHvWw0biGT0iyIe3m0EauVLIFqWmWWFa4IG+jbnUQUw4vFa4QB0wdrNvpk+Y+lVM3KC7pmVDOwOY+ocQ66UESSGVXxpEl1eJqLmbSA0c38EiKjvcnUZHADTZNu1vse2e4yYbpWYnl9oUP0IWFs1A2rXAUsU1JgaPhD0JALXbFcF0DI0Bw6umCTcZ1KcILcJtq9Ms71rdnNhBY8dC8Tpgw6x1QkJV4lg3AXVHYJMHIweqvi4XEVYK9M8ysdGrY0jzYMiTf7lwbOT84JsDVtn+y4ntTZhdmB0AMfy+9DrmHvzmw2qjkY9ym0pWQXXcYlJiCZ1mi7pBoiLjWPyEhKkqFHw4DJRRDl4Lv0jtpoomDQWrM2DeYZ1Y/NR4SIJg4E9ApZbLV9h0xsGv+nEwmPm1Cb1Z+ydIqUXl6WWbuYyt6mwtkFio0+T2ENODXqseXWNbevoXE0oQiqKrQIDmfOINkdCIitpf3w3gbvCxGAFjhtIfQYdwSitmpUbM5sX/R5VHSnJa9EvT+ixoHR2w+8srPBoDhcW9uT4Nkfm9Rj3SsSnuc8Wy9KT3VG3AsSggZ+BsoHeQbdiT5AhhcSyyGvI0y4ArdJCSQBBV4L2ZmoW1UpY22oQrAbHBrdxp0nUedBtp2Yh37mdmQW0wc0qm7i2eYmI2X56N7G7UP37+By/0KbE9VCQEZuPsJldhZvQqDhgbk8im03ErcSI6wCCX9yhPqzoKeI4WdETh8boqbSelYgionIaDDvjaNML8/BfLR/GMJZ8QQWOO8JFZBexFTse3NZGbORoEjceXNpZbETgtUhig4xDBN/ZTlcRWfTs/TazVKt/v3Yo0FnLu8IKhYLl0K4nvBGUvJxeSNwnrykPTsK7BKfz5twF9NNojJ4Yl8v3RYCkTVOeWzjmYl7fisFH0BQRPx1DbKyvmIUTVF5Co1INIfgkIhGpIoaRhcI6rOg8YHqE7Y5TEVYVNdyRl9cTITN7zObHxM2lswUsX87noCf3ajdnCiAy9lugWlO70+i1l72oiYTInaHkEQJ9sBKiKHy+UBSJ2toG6/UeuldOIRYjDRQyyh1ou7XiDqikeFYoUhWJZeJPIDHxj9VNjtURYPK4lRUBSj1h0Vx+C8rV33bECE26A/OIs6A/eu2CruHRoRUPH15QMxPh0ihZiGhnmJUlCwjBNabtZVDQpEksebDrZF+yrRzpaIdt4Pazi4tm3Mp5j/cInaYOC5+tNJArnwXDeEjJHd6khbH8vrQvSa8ORtnhKp0wcLUZE4OCbggv5fkbhqNsxNCeyOdrlS06r1AtIDxq2FrQzwOOujgBkitE5dbxEbSZ/TVzTi6G5+gA7wFVDtRDCQm9hBu509kC+qJzl3oiWytPwGawAqdqvVw9cG3MlMztUz10pp6cSiRrHhxrOE48KwfxLBfPZkYr5SQz+wrpvYXOSe+M732k6jZ49H8QxvsxwXN2usryo1Z8oskqgg042kR3pdle1lq/Bk2y8fehXfj+mRP5ywMiyYujz4TwcIg/GtltmDhuja2SFc9RNB2bFqF3aJiSZ2g7KMIO4EMKtNtPo7OFIv3mymxxWTiQFkdJZRUxe1dxGlpZ7QrMAdgmaPJ6ctTMHmB7Hi0Mpqa+jaGaZmXHGNuVUfy10jGehvCTcMdoCIGQMdIpD1rszbhuBM7w7IaPRuMAnoyJNT26qq8uwSNXxmJ4qsZxh8dEGzmJQWgAu5WdBazUtUCmQw/2UuJxhrEZ51FIoyEeURWdshb32OyaRv1p9hB7+OutMGneZ4rForcIxtaUhkFxqaI87XKiGHiSNVLiXDnWgMSa7SCGtveGkNt2IF6FvRnHW0bBMqwH6q0g+zCfkrwKhqvJCYCCMDGsAc8psyussAni6L7DVhN5PBesrIGBLWJO7HhnazJsRC8U84/tpo3SEpu4wDj5WdQqzPNjszolwADbOLKJu5dPUUJVK0TN6oY5lgBChC5ZasGYGYXRoJl16tzHUBGj0QytsUPYrZoKuObpXLR0AprVZHUk1Vy56oDTimOSZ95IW8+e5ve+HMt7PsKdtUdveazmZpMIgdwIW0tb+Co5rYSb65fbbH6ZVTk6QbakohjPzx9rpWm8NUPHJueXnmggABbANI+X8BSFH7fDCNgJHw0D0AErdtwEvDRnbkDvRv+fcu1iL4q3/eZ2yW3LbcVJ+g7sdx7tFqFUEchjAxnh0+KX2yk01gqGYaIwMRicBXOe28EqQjXPYJpnKE0dAjbZGGxD42TDGgEzVEGd8CGixhVY4gZq5hTFA8YixbbYxhYaXzeX3Hrl58rsIoZkgTEWyNvndlnuEEXK6pVWX/tcY5NJc+yayplrai128UDl1h0aohyGJA5cKQzlrcG2usiZW7ar1FjX1/iNDx5wSbrNO+59ZAoyxwHQhpDUZ3PWUtxRQ+cW9GRK30qxyYla8fh7rqRAv1a5apb5EVx1A9uEZljpCH8NVNEUI198ctsoH0kbgX8BO1JonBNBYzMmL31gdF35ENDKe0VHGW7fkS0x/um+uRNEQRzZttaO9ESBSwSb8SpI09RhNPoao81UPDg+eUoNSWaDKzMkv/PM/QzND5vfi3nVD2ytjQOG3hH+srdnzmO0+h1BlACoOVZm4ZxZztKlA2hgLZ3qK46SQx8diPseQKy1m31WWAKMsfkMTEHgE77jawXKKKAUleLT/drNFoXIUJeOKq9MX1MH0NQJafSVOMsSl5/t4Z3bnXY2TSLp5VlrfU1JqQlmLZ1dtrd6eKLIIKLi9rHjw5mdFe7eJgLp54/afqokrNmb5MfZMjKMzY+DpETP2FlW+Fr5gQfLFFk6KQ7/09vqUujXF2BwWftzGMbKdwO9FKGgyS1nQRaLTth/BTcPKFzZFeAeQj2IneKnNyv85P6E2uixa8qraJSSbKSiXxbVLJDY8nTZHL2gMWk+Do27sag5f9GYNBreBQFGi4u1nNCod7rMTmM4PMeVytS+has6Q77LuVOb8uhjtBme/BHXA+WOEO6Sm6KZGNP3Sk3kl8GIulzGuZiTAduAXDegTjYaY1PW6qWxVWBTYyBy77scP7ZrhyuRom89kYHu9K1JXN3NGYwfL46jhz8QM0IO/+GXJ6kP1BpWS2BfY0KUzOIfSnF1spguyHbzGPFN7vXmIM2kzZ2o56qgB22aOoym9qpJLGieGYpncU0ab0OEx1h+AvvIZ0QfCCgo9Ko1zZPLkpLnzS0LW6yNs68ndaHi7sVqczvp9qcbxMx30bWF0ZdH1SbYkzBCDS9nq146eo1OgtyJdLyBsQscR91UABMmHOQHKHSRij7XZycpgp4rLRe4aiAvCo7blOMTY95KqzI5A+8sR2diABqtI8qc9QUAuVZIY5cBHnGZiuqRPblNcBGVxXDUQDfqNPVZU17zydGMESXKRXaZuJe4nZK3F7YQLfTmpXMK00on961/tDiHVQk0uAgQlNOdACmrTdZRBkP0tubkblJagk5jjgTE2qxnqa3rlHEmbb0dg0+4x5pHgxP8O4dsaoTuI+JjlC/PUalubdDncXWKV3IolqmQAVFNoOEapCsEjhXlN+KTGBNLPeHINycSevRtx+J64FAPL6OxhX4Zm/MpGNVUhGpikoQI9zk7pkem9fBmR+bpBZCPPW29e2t4Dtf3Iw3oPE/sUV9NgtzDsVp+hrzxZGPKODzeGOCD9sBHcBGAd61N6Pm8ETpQD8UEiPyCPs40Po/rEJ8HWxc7SUb4nbQjY/ya5BAmFN0adS8FBq2UVmtgfpaxA2NbOCn14hF5oPDkN5upD3iBn9DtHc+qYTK4rUJLxlYWJwmdn+6yCzTr2PmI51heIlZTnzX52rkhIRNRE8dS8lB/l0PGH4+RzwKUY3EizNWvp14PoMdsalbD+n6/uoWaL6a8BcDJfidHCObr2dvQ0xhAa2Rlagg9FGFLU7ZPgjO+uTitFuEVwGLbS2a2RA1gMVg+7ZhP/A0m5pgao+vQwMgY8M3Itn41Y5RjxN3IUUHCxAjJeH1iaqDy8tQEM4APazXLyucY8rI+Xj8JblmFrVgaV7EUqhV35bULygZLqdWgW9wiPCOsw+YUfGsedLueNRpXoE06FGSCcHHO7OQHBybHg3b0jRjP1PfV85bHPIlVm9fLLjLLuS1emS2M/wj9sYktym/RRKHh7igKcbfatlrMELodpNvKnF4DQ0B4n6jl9Jpy+IxQo0ORbtVNn1s8yhnTUi2USaaoMc1hzPSCcdbc1DTiE5jNjt+o4CsRQvPyHBB9YERChAs9mtEXFzBeDfYqz82mHDU7KNNUjGnqnDEmkM1d84cDcYvF2DsFxqlJKI0EKBAcW8LMVYOmxC/YQZzHrKOtPjmJOclgj6LwSlygob8TQeGGQ8c3rE3nUoeS3532KUxq64auT36Xcyd754FoyEnbvEHsnpV2xSDSb2Y2r6+CwbLTpPZJ2dKUq2gynxD5J0UI+3SOrm7rGyd0x4OvZhmXcuEa/qNb3fpGkh1NwH/cFZmB/7BBdcuMLok8L8vONQSCiuwKVsIG7PwctBV0gRwsilQHQJ+XISSbxIUQljARJRLk/BwmRDMjjKGrn8Ig8kfW/iFN7w+lKYrsgJmz85km6haPZK6yYL40mbN5GJJuYzZZyTXz7AA7ASg2Yn8oheSeN8MHGJgyfQ6Ic/a5sl6ailpNDIP+9jPNfqfAoXngAEawA9oYRvyoEGnmTNSMLdErTkOpfSOT5NL9GEdkN8ssPaUn4mzpkJuP7hlozl9s7gZ9NdAFPKizEXQKD6Bz8l0QjoDWbeV3nGQ0Tn0Bst554htcvPTJdzl3sYGvMHHhE3R61uUvo/SXrkSRMqEQdrY9Jq676+sxvCxKgUOUrQZfgZas+lNAhEdXBSvKJjHvUOKKbk2KjJKREDuYkJk1zPlD/bIsYihXJsUt9qV9TLqxWSAOp18H6eolPeJl+uk14XTnHbquZJ7lASTk3Zze9dkNyv8EoIvrt2uHOMR+gFVnycUgfQr8U5HnkLM64HPmOCpmhCWRrSgyoyfHKE0qYplnjdXXZjC7Kw95dhwKyopo6oJoAiCiUSriQAwP71mj8zW0gBAC7ahY10QKOLpaTB3S747dZL0t4d2Vq1l+L5yvHwcyhw84BoBCsyFQ3ORENSgkOdklKL7LmfG4UV6Ajzkttdo5WNruoqVW1QqmC1K8F2C+wMahL5t+eNCPSkV4FxrT4vBzmOIkYIfWmgVvGs3gPIhxlPNHWcUu5j0JX088TuQmbhBkFpXTMSuQxttztHR83+HynqwCqzROFzD71GqVhWbxltZ10DgqoLLFJ446ZGHZjM2pAKBDSUna71p5G3mawF1uGz7QVBRoaleaOTcLZhviY/ZaY/PTRiZtM7Gla347fBL2HBrG8EASUxPzyEzAOI6eqZQJERfcnCohoKtgjrMKWuIihay4POK9xODlDK1q0irq0kyNoJaCu2Z1Db0Q2/vmxKXqmA+nQPoKbSS8LVLBlOeF6rJcMRdH8YCS8o4t7WPeHZ6Yix9slkHTb0TkQrfVHFD+fTpwwxvZxE/g6+k1dsZDkIoY2qkepmGwG79aL89ZCFBrf408W3gi4uSmxVaAFx5zQGeiPKCggK1ic4Q9o7JLrnzEp53ZhBtABes0iDtMQS5lSJTAKxfsnOXQ1L40qrCAWJUP9k1su/YCLrd4pQwFWzoIbED8oo6qwV8wSTrQ0cQc8/saoQJ+hGdNXUD7l/NdlIjYz9QG40F4mnk2hrhbDeDY2Gn+CFMCqghyLn6pNWhIj1JK0PCoQbacx6QtlKYUBFMrXQd7fCcVosb8uMWRT8ZMiZIyNqEVk4niJaKcNG4w0/BWCTkHJUzhOdMoFZFQjucu1Hux+lrWqJTVAAhMxsgvBZqjIT3CNZ7ZuLFfputySjJBnuTv1Di6Qa1pPCQCqfJFWAxQiUiGYGczo3iKOBFn8W28bZyeQgoCDTt1jenOzoNiGjElkEpBnEa90PGJpiIRr+0BS6D5a5ifr1JGNgMP0ACN3TVQORIazZU4mzWaxlSQNAB0C8zIPowde4tmEV69AupcOlQSbDoVg4i58IJBMs0YrOxxHvsJL4rTP57ukV+nvZO/tLs93fPhBmAbrLSHMcWBdXRvYMxPasSdQBn0B1hCx3pdHCMNF4x4XM7zeVps4zID/wmmUjhvZBN7rJBAczBdVYUIDiCmQnc9OStAFmaH2oH5gldjMossPi1Xn4tZcW8mdWLsFET+YFAkL0qorcqZxCfZGZ5e4+XEBKKY+Ice2QPtA7MXKshzGIYbxRqNQb1r4h+M4A1nMDPjzrqd2xO0T6ALbHDJ72WgRls3iuZ6UBGj1W7OzYW3/ODvtIgmFU9xg6QgaIHKPQl7WFR7whs7C0boAAAyonmRdfUpRbZzdYGn0K8/6Wh3Jc7FuN1F7KgyTRHADU0NvAbvuMg8vB/gxYJs9/ki2KnimjT/Qj9b4PyeuxdAF09XcZHG5hqpk/uuIOHiIoUHi61RLVGcsHrSoQRBhfFEfTouDohccVDofAIdLvjWLL8VkbUcJ38orbPdlVrlAHPf40lowSxnzPlZAhd1MczD7WANJAc8coaPa4cUlBhByHmSXTw+jc05yYZVjCjGtlgPTe1YU7u1z7g2q8bZpKb24ux2UbCLGLhyUgMa4doNplQAiwnPm3hivlbl0sg7VvmRK/WlqKKAEJ5kxE3N8y1casDc2YJ+MQ+GmD2EcFeBXRTAUE19ag4vy/KGhC9cNR6xpy4uXTq0LtGhSOfUiIKLXSIWwEWtuAdTR196QgZeWDsb+mWRvsal4T5F+A874NNHVzoHi3vfEQQRK5jP45UsDjcr3RjzWdzfN9cYjRWtUGokz2wdNq+gV1Ox61oNJ2WsWmiClwbCpFQ8tRTfdE94vonHbQ8f3bUcLequw3T9e5f6yIEAkYddNFLPemQWrB7QHvcxWsUMTd5XVgRHTm2wmUXQmWnXsAuu0S2Oke4uV80oXoFBqC4QCj6ydfnBiNiPyYq1V/JsN6NwI7Zk+ZCVlllySwl5Ik8UlW0Tma1R/Uuys1U5LZoQ3Zyr5c/0Ygo1mMMAuhrdkzCKm6ySwqF4mky5T3E1oxnKuKyHVoFVUPQO5q7iOcv1qRUS4Ch9qyVWKhhHVRTQN8s4y3WMyDHWiurZi1xETaTNmIqxi7gmc2ho6tLae5YngeGH+jwnHmaImlrEvLbqWJo4teJH0/zL2WuR/lZUkoJ19dCXKL1np7fFS5KkEfPaJebUMa9Nxs+v2yhDYbNKX3dnuuWJXPHsfWRTLy4Y1ajdn6AknnOX5VIwcZHVurTiupAXgw03xcKwz+f02DUi/poHJF+e/aHk5FjiWW/RLhsPsZWcfj2LC8xDfgV98LmQjk85tAkyM3eI2SRG1jFGnENp5jLKjTAHD5qKDhf+7kjs2EilCe/fkuDRRt/78jvKXJvQlbUWxsBKrHX4J2V3JNBoByr36WgvsbMC5W+EH9n5KJV9oLIO6NHjRIQ6rbtvFrhGx00ghzHTkW22mzUSMzDCHUkdXcjDOo128K7IlQfs8OjGrtfoJG1sd0sZFW/EoWivK5gbK7c1N/cR6sgxLY1UvrMQo6sX9Av33Do0Jx1Eo29rhYidskykAwSRLsIfqGvMtj8D8h9DyPFum8h+A1ABQvXlWZa5QR0+dIRxCdunaiht/ZQ19cGFKgwwUWJLaHA1ukINMnnk3qQeIUBUZguBpxJLmHI4e4K9xZYlrkqjMCDFU2DI3fShEybFf8I5n2/o6RlQi5Bbl0bxNGXt2liSFOaJ49BPd2p5sJ1uZJAIZQivlcNWcpuG56cNmOLRiF8Y8bSZzZrVBTafZ0EnC7ucPHSueSM+5P2ejttyOaiZB27J68DLMr0jrYM8eKM+2GQBmIJI6SASlSQ37szk8M4EDnZyEuTV5ymsUTWF8Wfu/CQ0oAl6yugNkpk7zQPeo5qfAHzWZ2loUi49ddyepsWuU1qXrOUdCPGE4Nk1rDxZWppk/pb/YPlaXBjDZCzuRCwiF8lVUJwBepKyvIuI3MkpIjsNToeiBKy4U2DnXvGUBMJiRpdh62KBctfpKwt09966yLmTrNiJVWZ45pEAKkAXceThMM117smspK34Ie7LyYJ+kaqVtsxM1gB7BoSjEoYl4XPhQ0RTyWIGuwGRs0IQEPHtx8+EOiqQ4U3X0KImSvnXzbns70fC9ok2PwYm2W5FR8yrMei68ectbT+Vmig/sZ0AOrGW8cIer3mA4fT5MqvkPEnxsS0Yy4kYnUbQYa/ot7BdK+awZyXTFm0avO42dQwKiB7bw/vjs0cY98E7RBd+aI1xlPK9E0R2FTjRZ9ADQOfVxnQGcYvpVYT57yproOCMV+Swy/uKB5FO4gJDfjn5r8d4kdp910Lwwr+0DFU8rXRX//3q+TOKKmh7JDSPd6xEs0qXYuTQkh7ewPG+H5m2eHwlbBpQdL8fmZFbuVCoFVLkUqBcRqj072IEDcYLn2wBJSmBtXihCM978wE1IY00vPVSFEslBa/MsXUphK+WyBMqUp1yhd4KhiV/RP2E4n7LCTTrFjeR5uFvAn/3HG8TXYRYOukgvw5Tmvrgwi+vl6wYYHa5ZEnj7a0Ur/EOzLqrmxiBCptbpZwcqK1fzbBUFPErDANeMUnFb3oGfzkNWPsrComTA4znh5lmU0d4pzm576nB5ITRJqu3BXEKotrgzJWmtpUHckU6j2RYeVt4lTiF09UEsUqX4yjGL0JGMiVqG9kz8dg5hCs3OjG/jzu1z3c5GYVzS5afd/BRT+JEJZlPPorbcXmCbW7VZfTxXmk+L5mjIZmzh86xJX7KYdD+3pWhB+/rknyZjemhqhBG2wf6dVym4cGry/zO8x2Xlp2EOhIJLnyJbDl1iXJuSYrzDgJ0BaeKIzIw2M8X6G60XjxyIk1cmW5UYQwaHXlFRYwwSMvNS2N5je2coVzdKNyZzka/ieMkOeA8ejuhX8YxUmMpKQ7BY0WMneNX19hcjPLM0C6tVZP69O6t+WjcApoqjNNOrct5ww++6KrZ09Y70cULzbU/lY5J3GIiOocfxfH4FC5x1foH/w65g0TsNU8ZRFcMjL2ksT8n6dM2ROhTgsk8y+nb+3iywxME0ZkvMkzqgIonTgTZzYUxVSYbmeeIxNPvWilbq+zgOTq/yuDs5Tpsaq6HerS4FkbUcxf36z3l3GG706q0PXXr3rcldlI0heUML8d6dQYKMJ67VZNoBpIYiN6YO0Guh9hFFyuwhVHiz26BqRxOySyReDkP+OncyHcoXAHVznJcTwGB02E76Bi4cIFJ6NM4D1tLCSM06+gQfFBjNM1KN7fpD+jt5yLMiIxj5nespRQTAYezo5hxLT7HbsqYSiyQMd6W0KM0f4NW+c4Znt0tHZpVocrW8kt6ZI/mCsIKJopaHP+WSrjqI3ssvKzcyHdhW1P+4ijB6SU3XIvVOTjwub9fsZlEmkKw6aIVEAVco2jjwW6t79lH/ICn/VbdDiVLLGam07XSekNTAx7ClNN1d+xoaGjF1TuMHwmvm/OHouzRFQieWWvpkq8osHanDts79EDqDnEQwIvkeoo7/BPHvCbSOsl/TM0VDRhpnkU3d4hTmlqtVVe5TzCFwWhcx5FHyFyJ4wZtAuvdFZOiAlNlVyqGeOdxJoSwBpaMiwpehoRlWarw9RxhU5NGYcso5DCH8UWcVce+H5n34OP7kQXjtIIVPk+LaOOFl/XZBQDZrCyZV9uqr0VdKc35S0W35um83ix81TP02j9oW4b66SzSLuqdo6K8JC7+k/a7t6tHsT9INKASnbsBO0NoLXOz7HwUjyzy0i4U/OPgLViEwNZmQty9xT3MoM7lpzFXSfLMVUxP5ozcKACLQ0gDGXkQZF2gWgqMyjipgkaJ/XBW+USfXgUey/bkQY4qVWrFPS7Ng5KpoibLnTqcqU6TYUWgY1gQcVpqGd9gxWk8AOBVEbGCRTEFlgJxcdykM6BUnEr3BoV+owWT3DKrC6o1qiJec/4i7NHgmqdbt+Lg6+m1FQc8NwZDideDxuxv3OrA4mtAntF1nic4JMx+PNNp96pe9XexlRx7s9MNxtu3T4zzojHzFtqh9jW3g/eTmkVqtsOIqyC1vb2h3XTKSMyw9BSsrDl1xXeW7ROZBMUe6x7C13TrnVwrYEDUqmkZWk4X29GFi3kMXIptbAs74EHkZihDHLfZmLoCvY4FD+mmtLE+gfIOFuimYpwusK1dhPRkxj0hThY0LTqaQ/UGPgtPoiKqX2B+G2HJ8Xh4XP9iQWjhQER7Gxjoo2jH6npo9IB/0Qu8Tb815Tix3vR3d3QPDnxJWVNuysi1eY3p73JqrW4RhtxGaWo4ZxYlv188t4tSu6L+5BKibUWhyJmwcVlEZ+dmBMP/0MQtTirhPRjtt7Ahgq12E8bimBqQhZEDN2UezZ0k8YiVSzOLlPuQQDCBD96e+5Bz0Rl0C/KTHYzGKyxjShq+xfGW5PKUU1zwbAXwiblFNiOe8DvChqYiSiPgMJRurAzGdBEmStxQPftEPHcN+oQxrUZ0qSFfIrayjVJ1tNyNZpfSgr2kDn8/EaVWeNUwM+GpCmuvBKaJgF0OE1g6rMe1QAnHkDkTlQGPxqbELF5tGFlXJ9EkIiVFiGdERRAmC1ufN6NlKsOOXyrBber07VAD/sqFuiH/l0JqiIrxsQNYB1k3/ju8wcy2lxSn/uNmL5nelpmtVSnLOpUDQYCXtLi2w/WbxU2chSJD7HwLMJZxlMUspGd5623p1gwM9CkpVIyXYwWo9dgeuSgkLrMZ46iqljEh1HMunqA097KyDJvH2jRUEZftjlOOXeqVIOLXgRy4VSwj/dv40tRGmuiAN6FuNMIvmy3IT1zL8Xqwx3bPydo2v3okBAZYAiFefPupqK7yyEvJXq9lm+rEoIozeE47tWDMnNNqKCGAmKu4khOxveeXJMUl0ltanjc36+FtdhF71IZ5geMXMAsP83aPAMhGZUEBHhG8jnluRb5oDoJaNo9m/PA/UXNN/Vb71SP7vQtlw/6+1yKCEpCPmgqdvfJLNIR7e7t+heFNIsrJy2rvCoCgrNkU1su9akXQOyKguZnHS6rXZ3UTQyEpkMVYyrHA9X0R859IsPEqj4690S9Tjeq9+/sUNFsrrLto/PKMJfeN0RDXLV1JfRyvUCBGdXbFJR2RCQBVtgv80aze0BKQZxMougG3J5cibQ2qu0mcFPEJqnaIB5tafWv7pJtf/XCtC49vtQNbyRcIi42qOrFjO6D1kXcpbo0llMVzeRQjKPl4QY16LDthZiuT4tTGHbIq41tdci+/RYYoLj0lceHRCBSGqnBkLAegxIJi90o0KLcxcNeRXYmeJi4iBOVxcGmjq5GlEh8ispTQ4mgP3S87+gaGhmQGKrA5gAK/y4HcwAQsMyUGfGVuF4OCjjdFmiQ1a2b3m/6X/oF+W7xxvqHqge4MbPrKGShxlAeUWqMeqK/OoWTbrCJkmDStfIg3xlZusJaiUx7GCJxZb8dEQezITCMqVzyVGIdN5ibCU+Z4mn5VL7NgIjAesoUiLlhGlZ6SLhdT6C6eTGHSmOAVm8JtwBna4zZLOaW0U9lQQl9k0zyxkkypVCvs4l0qKkVxccSSKbq1hllTSmMSh7A4vMD6MiigRvAAtjcrFTBFeGDS3D6lJA9AQJgeJ5YnNFirRX0uC4a/vvgWE2mV91klZp99yZQgt6yXJt6Kh/AiRn0B8kA8EFR0cwV+xxwdlImDfneuAbzsGOp90yPulADknDrQQgSuSiIIZA+QXSwvnLPiXKf9PdSBCH6mGglg4WIOBg9ttL8SHq7FzSbEyVIF3ctnWROdMYIbxg5gdBG2yA97GnlGJ9J7sIJKPA4aHb58el8NCFertJKG5FwVSM/qy1lZbZeTT95cStJpBFL2Y4o6VYWSfUSIIWThGJ08kqQibNNMEMQYes+sEbS0cbmnx4EvmFPnYOKZOW5IXh9iY7Axz7L6dQhUmkYrdvyLR80/bTICJ79ogX+tOD+Suo9mZPmttZQweV9s4kJf3iFkGJVd1WKsXzFNPosH9BqJB6DjVBTvSsTjuBrHmy6SeNM/9Lpn0GYZIU4UWLH5Yg30EIREuXHJIw9IJX7STJbjXVyj2ZVqcHWEO/Iyyxjn66ENI4D5CvCqJkCH+Q2WEphKeA3rFFANa8E3ShIuEfXJ/U+cd0xEMZMAWA9rJ9wmGefVpKdY+ASEqis2BoYZmzLGsZyxvpWXshEZ6tK1lJxUL0/mhEFjIomxhjyrQItCM/WJNjEDZGlVXE3nmTKFwzs8TSkcavlVlAz8DiuaqIcz/7oZ3cNi32OnjchORiP6dEzPzAF3+cXTn/7X/4bEIfLUAEaS2yqOMEPPMg8/A4ujNCJCSdNJVlDkxztWVCOUul65f+cf0oNKN7z4cK+vRxgC8TgnHMyFMD6NDhlesZ1lFoWseUzcpOXR+2WNO9YgOc6lzUaAl931UE0xyTI3+FtmsQnLU++cW4lJDCgHhYuShejpGQBIUbhq+UkQ2PgNaPYTZyCD8I4yEVJL231ZyZgSd/H8lTmMG+Y3+m8tb8zvaoruiMdQwKB1uUGRMrJyIP1qCySHgOpre+NRU/pKhHjxPJeiCu/EGdsJUI0tMjskARGmCBlIQqySwiLc8Q3kdZNzQHpIQ4QfnHh0D/nV2jIlJqOiYrAnzI0wLZ++U2ChaWt/xdqeAC4Fn/Bmtg1z20Jr8i0e/vIfYE/xH25vyB/cdQb7/L5u4QFBnWeJh6Zd5bhyQQVOQwfoR6EbCK1UtY7zpPcVdXcc1NFog+j7YBGWhbwSNE6TmqkATBe8s5mQ/AfvGy+NcZ7TzEkFuliZ5M+PFXlkw01ZHaljSm3PmcusEd1EKzLx/3L25t1tXFe+6P/6FJW+yyIZ0sTAUVQUt6d08jpOe8W53X2Xn58XJVIW2xKlJiknbst3ARwBEgDnEZwHcZBIcB4AkFzL+SYOasBfyUd4+7f3qUIVRMm0VmKRrDp1xn32PGwwYlJIxJUITAyQ+tAwrmF2lPgP6UOcGvW1A6WCgqvkoHsldgxu0hhKu1MWuBeFhKlza/A6n4JSmfiP3OWSdTThYTXtbX9WtOfP9KGX4kuPSG9jeoSWKB6EjDh4AOSvWIpJfKsruOTxn79sa7x7t6XjywePHz60lVx0g8ZnCeaNwyyOGHdv7wCw5qCN4DVqwte6c0a6UEaMg9x7xgBuuyc+4zhizAwbsagxvElnK+9ESaXMR1vmQUq4Cztr2CyfbrCsKIk+Z1c/O/TB7f/s0OmJMzCN4MZSV3sH3gsuV1tl7ZxBcRCrK4asCDw753DdE0eGDRIN9npwpvFlI5U0ZhfMvjUkzz08xM0mnDO+Qn+y/9OO3nPsXiTdcCtxYg7GLZI1CnMspB52Nv+Ze+efyRvpHj7FGOUgKmuSmhfPpDukRp/Z4YUN+DyJ++8Tafj2y68eNjapGGZOQG/FXxBfz5eZWO75Wf1iBzZhFa4o1flqilOXFAXcF13m9RlN6e6eT6AlVzXyyR+5swHjYMvYzxjdEYhs8YKlcG7E6j/ns61WN5ngvFTlD7WP2tWvdAVczxM3jnrpX7PzjGTtKw3idILIWbaKMmz2Ip0jzp0n4CN7sUOUxT2IhEMhYVM6ZUVTZmRPH93W44d0fEYXMuMboS29H+YmczZL00Etp/ETlGicjZsTk8Z4RJq51COFXX9WtOXPiPDh0eIwrSGf7IXrL2pBS6UAySIxMMYu5Yvsyz93gc87N8z9HQQQWkOrsK+FZyS23sNUdjTSXf9WhQeKKgSB61drDxiRi6Kw5iqu0qtmUbqIcnfmNOXQlonoe6ECeyDhBcTw0M3xiXsNjLDLwz5E6M2+NMYy+pxTD020J8IwAg6qgjYzEH6RO5sjWdRK9rleEN24mNYjvSRrsITKvAPUOZtn1kpY7z0g5M6oxF9W5K4D/WJ4Mj+6rdgDThoqjKg+uG+lJs21eYivLKBUMbvp97vYhStUVqyy0Q83dUQrjJPwTQLr37MRpThzeehIwR89Pi5WOdkcAkcVisGRCRCIqfOZEB4mBjjKrbdKT6/LHkJxvztB22guHgp7UEXsAS15fgRNx1JGLEz0B36f/ZfunXYVAr0aEK7UFfEP5fSrpJcbX9y+8U1jm/bJ+59++fFH//LxZ9od7fMbn5eQbPvlvcbWbwE4Jcygftn0+BHhn6C/ouRhY2tTyRcVn3telDS1NX71uPXLew9b7t8vqah5bTumX08eI4K+ttCoeEyGeefPandv3ldF41bVuFp6X9l/tnL0fpX/1YbyBsm67BCi2te36njASjO6oQhmqPYsxbXGonaefXE3kyJ6vFNFk3O3amz9puVhSUWdZzTvCM6qucx09RULkDfuZQZf34pn1NKGraa741mke8b2zDwb5m1hZxuu8xymfOYepsoziutFCbE739LB0yIDgVfgS7Vx6qLXva6Fu3ZzvWesQv8l9x4+ftqkAlWCbphytXGGel0DV7lvVxPvQAWvcg9oOH17Orm6hXtB3s1zfeutw+wBC/f3121WqFtb4xnR87lTQNizNG+TQsHO2tc3KoxWBPnO5rn68Uy68LioTKVnSvY8i9p4B3MaOYl4a6/sozhnZr27VWEldnJ374m53jvDeDpQXzm3qeaql0WJBbzrsBsV5aSuu6qjq5dqj108zi3v4XhfenPxeEa7sqWdZuWNLb1pPLz0xDOet0/PpnnbeXv0NPS+KoryrykiAO53nrxontN0v/Am1ar2HofrTSEdcVXRubobqRN04+zPC18WH37t1a28ZSe9x1vUQwFUPHtW3MqV8/eN7d44sj3Sa3tzPXenQA0G3cSp8PyVK+ulv66G3jyewVr3mJ5Xr3QZrH99W3cuSk+fxZ14W1a7z8z1omjzautf185dSqs6+KZx3WkZA+7+3C+KSkMF39ijt62HbfO+8lS39ZLRVzv1oO9ifsUV2OYNxwH0w29LDV544Q4WqStqpB674x14QGlz1XgSDlVd1I88LYowK27kInSeCdYUtfOMp8IGqmuKJyXPva7yxXvgvPA6igdq3jCg47VcU9TKeeHeuTc3UltaX/Omo/F63ha3dZ+Qt2VtzZsW6/HoLJ6l56V7O2vftDOOY2FVcSv3WTiN3GBUcGVze1uhiRjt0ZPrhdv6X/tKI/XC7XwUqHa1UuOpVx6nmOArnblb2X4ggaC3N1c6hkIqlGr+Xfag6L0k0nhDAyf2PlBrN7piGAmSxlxe14/EBhc6+dzbuytOPRAsGkgeu8axO7nhYRPdeMuL3zxYytPOK+i6XnhwdSDolZAKb4pRv3tYtzDgrjLsEaXcjYrL4gaq3cMWv/Wy7IHqK0UVb6XXwGvFC0/F0kCte1zPq6JBa6/ix4sKcwbcZKnonbfz4GsF0UJRPs86C48LS64KXt2gUIvORU9ZgLKf27Kxh466Xrs3zNPGJUO4630FvKKh643NLAZfI6kU1WTzsDJF7wrMmXf3ipvZp+NlYT2ON243CwCyrclknv2VhgU9KTiZN7Z1GVxrXu3XHtJr0gf1L27ovCyaQM2rE3ANWdQY3FmhsS2z27a7Yr7Yw/N5WxakguBr23j5zurXN3SziTXBV1RbReYnr6LHcwuvbO7dkGCwaAdetXp45CQP/3lFW48cVLifblXnHz9+//efiK7zu1Y7p4pkcimpoEvaUNL21d3G0iBBJ4kexHT6KwNwk7nb1FDyv+7fr2+s8ZdUPOlobyghbBIIanX1dLu0+mBFMKDVVlUEq7Tq+opgnUZf0u80h6C/BEr9Vif3KnsUu8cKECgSvQ7SLfVXBv32YPea64NQXvJg1GdQo9sXrNGqaiuqajUiK9V1Gm1IDc2horrWHsSbarswCA0QqOc1uceoa27219tj3KqoqdKqAhU1AfReG9RoD+qCGq2T/q2nB/YYMLJfRCVTgHfTaioCt2rAjXl3jQYJqkFqqrEv2C/qk1ZyS6uvrqit1urqKmqrNLoSNdVaTW1FdZVWU1VRVWUP6a2Z5do7wjVBfw1rBf1wYlFjNtY31zZWqTFpx2hlNfX8by3dO606UFF7i1cZcEbwOqAUA0OA/qvxbt79+3frqpvsdWGDtLparIJgou6WVhusqA9qtN46BwJU4O3qRNHhEJ8eIDSD/fPDlqYGqK1tChQgoJq2Q6PdlX/rAti4Opo+oPv+09Z7HXSzteaHTZ80PvkN0bZPGzselNJde/S7poqOx79rKvvuRsv90l/Ik2fPfoFnz57Jn3fu3OEmbc0dT9tatdanDx/KjWls+q87331/+4ZjJKi8/7jt48Z71LMasbRZdUxNP2/+3P/FF2XOb3c+/+J24VXAeRWQVzechpVPnrY/KP2u43EDXlb8mX4Ev6h4RD+qvvi+7Lbzlbud/9V2N/Afpt1EpJLmXfGkrfkb/PympR3LwOPPZcVf3PFL0/++Yz+5fYPI6sPm0v+ufNjc+lXHA1rXf1e2EwtWWGtjxd2y79QmlXJvjV88exZovlX2rvx5V/15257J0zvUxwNiOEvLsBU0kc+fflF273FrR0vr0+bb8vedwG1s4VP7GO62NTd+Ld+3tt/B6p9Sv9gx2v1SPG6h6bf8qrVdTfV2S3k5TRdvvrnT2v55yxeVHY8rWpvuyKzwtb+sXF78mcfi5998QSOCY79PBJKAobXpV+p52Xd2g9am29hF/Pr09n/LAXxD67uB/9kdYdaevl6FpCcEjnToFfeetvEib8tm059l3+FdJZFU3ic8uY1WPCz98gUNJt1xwwb8U/GA+Pn2hsLgBKPfOzj+9+//n4//+OWn7//x4z/86c53Nxz+/5VifEosufI5WJYrXyhBocFrLbGlgwaP/cAWFBpcen9bBPFUwbpRkBsbiqQEtxKgwaX3tjUIDS5Nt0tOvqobFouvesEi95UvIIg0eOQRl9TcUCR0uPQFV71SYv5V47iF9NdugMjeV/Ws5OfiL2/YErS3PoUjMxel9XYkW/dxFQTh4qci+L4CI46wXZxq+oaLHXUKvDpsp/toXSzmq4W43CxUg5f/cvOXxfO68f0rZOKj5o7mex2/f3yv9OHje591tFU8bPy2ue1fFSZpv0OPWlq/Ui+fPSspKaukJ48Elf2i/dVLfo/YrfY7uIJ/+LePQCxaHnY0txXwZ2uTgz5/IWMB6VQ+JNQhfzp48y4dyB10XIHfPrtHJwSM7cV/PNyrKJDwHr8hbFfRfg+f0XRpmK//XPYd3j+60175qLGDiJg8xGoe3bz5iEhKGbXHT9XpLwP+8lI1QXGlec/fEAT243E+bWzraCcMWdla2f7kYUtHackPJyVlhVk+obGf/Eqa2dN8gmny10/uyJvPn3zh2tbWJ6rlr+8Eb95sryR4aP7Lv+F52S/u3Hk3oD6mYZ84kwyW1/Cn7b9uv4cVtLbf/p6Rc/u9XzvbV/ZdYSfb792WDW5iRK6OBI+ARq+Ekt88bvs9juhKUCFx9M6bQYrPgJrZMEO/Kg6j9dvXfVpSIp/9gtp4YY0eSr/Oudy8WYz4P6evKluaiJTZ63PDZWtTASr/4gDlX+gD6vJ1XRF0ErzyDL4vzOHmTfn5i8JcCg9s6ca+U0/v3rnONAo34oqFYZagtjIrvjI466d37U2iX28XjtWecNGx/qmtkSTx37Xef1za3lFxt7G9+bcVLe2fNTf+W9tnX39b0fFVBzGOT9ub/9hME1HTJ5zZbGMF+orgs6NSIoPLGD1UNN67V/w+v7arj4bV+z8TE1Ba1ACZKicPpYG6R77/t/2Xn/9w8mNo+Qv6zVdGXB69NqYPSxR6eET37v22tkbagHb+aXemzw3lt4bL3nN+bSCe40lH62uaSw4Pbi6/ojmh69c1P43r/RvWUXcuvS4fuR7g07uNX312p/TKb/Mzg1b6hRndxG68V/SAvi2r/K/HLa2lJZq9xpb2j9q++pC4pKY7PhJQEb27PfRMj/fjj3TaVwkVUCmORH3woLH9T21Pm+mrO6X4wt3i5s1f+MSj+pk4ZT/j+NoYP3hz53Qy2EBihR81XwWtPslF+sxML/OP6XPuNDPMPzgDJjtGdsPf8cTsTMATkn5TYyho+EsZz/GKuTzDJs9uIPlC8RcOuaCl/8e339whsHj9NNW61S6IL/qVc3jjeM+eqUz6zySF7TPJgvtM0hw/8+zxlUf02YOWJ3cAYq+fKUL3h6c+/3t2puGLZ/rwBjIYXg7pkU159MZt+O3jtvbmN27ETyzQ6ekTguXGpqaHb+7N97fQUOl7DXbRFXa9K/tbaPjz/+/Z389nv//il/n5+OuHaWn/pLntjk/y4yBZg/58wr1rtNsSJSQ5fp45aX+Mg61nkklCsu+oj3D/yukKlRMicob4sLlVhth86e67AkBDGPj91q/vqBLSEplsdc/kRy9U00JHjx43Nd8pMbbX6NqUVDx6+rDjDhKHdjR+1c7SLOHgAv4EYRJbSNl38uE/FsYP4FItIeQSmI1U3hJLuXmJXm/bvd5GryJslbiDzJG1R/KoJg8JxkrAijQ/bG/WaHDG2BjXbbVTo/M+vyeZRVRsL1KEnNIEJNWR5IArgSvo6qWGArjZceN0yYhMqFRI61NWPKVayTSlT39lbU1DoDJQ455yca4lySfrnmwBVxX2ZyiqqdTRsRTdLGwO55BGFr3VrBrVX+mvdw/lTlmMFDSH+1dsjaCHwkhb55o7KzWNJJcZCVKdY4Amxj0S0h/v7akm7t4LiPrmzQIEgPrDNPTKs+bGEs9MBNFhnezQbCQW3XMIBj0by02s434E0fXEjeGxH05wmwdTtGpzOlPl9/ux7XZy7KJ5uqHTNQ+Fld7jpKRW35a+c6xyrEZ2CReVIF71SMsn+3JnUyjMGzkDRnImaX9Ok61u8FdWeWYsmUkRjb86q/dkzY0Bz5wKDIYDBQlN30FQbn7z0nwxrV++oHsL/9qzKWdTqrzQlpmyDs8Qi0ANB4fyoYVgZb0eihctntCAZxTBCCjtvjJmTlzkN3ed/qs9F9CKR/XEgjQ05sPUfzFwMdItdD7YpxGw0ISNyBSQjnAihd6Dt+UzB8PSp/Tql/Su3jOyYFWfYFVMdj6OYEcMzwxoAYO9BsrsXj379SquezdQw516cdgvHBx286YPxWGTG8/4x9YzqRYLek4/FKYk3q7MHjLgPSJ6VV5ihI/1/hVUl9odK69SAzKtufMJFECPGv9SihQX/EfbYxq5lLnSX3KXwTIfCV62Igg73YB/lCLoAaPhBvwDHrOB/qsgGfA3D79tcKGaZ88UIvj+Cn74w8aH9/74+GlHM9jh9uaHf0DvD79tK+aB7z1t+6zxUfOdK4Ujh6eNhpjC7jJbi24UEWnDCH9sbr9Tqvqh5jLWzZvqCfH0tPPqKf1R9l6RUrfQrsLVqsERjX5hD+Lqm2Zw51VxhHr6hCSWj37WYkTIKYOE8D7rWV6VlwrTAt8umg5FRNs+4qXzsLxk/k3W7PR41ZLtdoVx7SWzvgCQ8tEd6v69UvqnksGiPFjWcPVgd1yDvRdsCDBo2Ucjakb3IhSUySAV99oetxOsEUwBjmw08Jpdd6RCW1R+epeotDoO0If3Ct4EDaX2c7q977ldSdw5Y5S458yORuBORTPwoO1O0d7xSzekMPZpKyta74O2Spdmlf6SLSx1T7WqobrMs3yFBYu3joe0d+3NPSi1bVvjn397x+7mPfuXyit6qPfuUqDa+Vtw1XsBP86zrIAs6Nyx9AZ1byrs3hvsXyoIfTVcJRVjVowD1O69V9jFBroJDmZwlvHbD7780/sfKPPi1w0ljR0PG9tLKjrAV02mpZjLai49YkV69eRFScWDjkcPqSeYh2583aARpDwpqdA66Ld/LIzOav9eW1lnTOzql5MlFTe47Y2SXzW1fKPdo27b7/zTg7vvtjff+6dfFz178E+/xpeVQS13PprfiiEWZf7YmO+2TrqIUzKjEQ4ei0wZE5PmbLjO/472J6hf8VRqeKJEyF4G2WYy3dx2fFcPEYMyaqyE8Le13qsPvUQMzdEpRwltXuZPz425tdzl0t+zESllmzt7rtVUBYy5pcJw2r9XVQaCNDN68k1zm1Z76+/Z6K98NP/iRTxs+adf/xha1n5199c/ziypz5EYem7JTO6Y+xd6X68x0Etz5JoX49QAPNBsWPu/gUBFjd+v6duTsi4e4u6vUWZot1f71T06wV//7999pAWqfuXjP6iHQHWFv9ZPn1BjRMDthHKnaS1YUROoR0eod7E8nDvNmOl9RAkmFiTZoU94Z0QgbQ0TxYcAq8cmfHpnSO9eQuVW2jTEJEV6jbEUApKmN3x6T5d5uKgPxvX0mE8VresZ0CPHes9Gvmsjnzw24gtYW8+aa7Y1QeTHqgnWqklrRiyanw1Z68/1weG/Z5P66Wl+M+NsfS4Tz52uGYtZpHiKhbGPNRptHnbib6HOn9rzfyzEzjQzfYQA6d4efecMltGltfz5EG2WTKcO06nyc+o6TUYv3m8A7/K8ys2+O0YrH8j3xYyJlLEXQvDUziVtKVflXZBCpX+dNA6QA1bVOOyJYnvWh/TnZ1qN31fv9wVwsJddECnSlwjo5BEIXgEaJEuNTyOcVKK1JE8Paj1J+FvutA+1xQ52c9kZiXMzYsPg0ZBeUvWEkFRaqRRoJqFnZUyr1fKTG3Iv8sRzT3Aa0e0Vq7+Tus2H+5xvedvG+zllp+tCQMhaRl6afOep0b+GrUEq4J2IyiDbv2Eg3H2Efvl7NvzTB5NIshwZjZsvUvnpuD7NOb2n9vXDzfzktplI2cDOU9YCNVp+6cjcvsj3xY3xQ4A1dVOt0TLpjufSMeSw55uO4qCRLfk6YkQHjNk06hyR3HPWo/cNWocLXF04afYf04yNxUG1+dlOFHaKxnPpHXOmWya5mVZIQyYmqIOAX8AvTG2Mrh6E/1++MOInJExAj9Z1rCf7XS04PQ4tVAtqxlrWOs/oQymSIBwoRiPRZGh/+PRDjRrk+waJr4dSbShuRvvQDNiv/8i6uJBHmJ6ZTmkffvYZPhB+FFGk0TNjPCKLT9Kw1uFzJKk/35H1jE5o/j8R3uvWI9Ooz7Owpsd5Fhr1z0jKXawLeTiSh8gCftl17QuXOPLgVWDq9DqdBAH86gTDqPdaYRX/0Xz3/adNLY81Y/YlFAVMXZCKdzwCCX40Qd9LNWKflNRCqnEzOSW1V3yCVYmH1/sygOqhCA6qP0RD4c/BFFJh9BzI9NY12mhjOmVMp62uc8iJ/Rt6pM/Yjqld42YTWWxDALSH7souHwwiRmkSKwlJLoSMkZkpQnb6zry10kNTrKU1Zhe12mr/XydvVdViWZ8yNYojkTK11Gq4AT0ShEjUuq2x9V3ax+aO9ner/7m6Nljd2Nzkr6ysdHC6vVsO+mGMUkBAwDskb88t5Z9359c2OB1YQmXD25hVGGg3K5Uw8ZYTFzgZCzitxZbUTZQodzzhkGgnFhprHJ4SvEnLfx84L0kHOUB/fOD8YWYG9Z5TYx2Zp/FFfMkc29OCNbyHvkCFP1iH1Qv1tvoOAC7B2mr7bT2/lcXG/BoSH0Sm9cEpIJbJRTM7J9BIh1FAL/xvSfnP4SYCdiG6SDJ3PmuFeoyDjXxfv4KDoZixveaALJP2eib7k4tEpBAEm8pqn/7hX65B7umyzWlFo6CiXDQCIB88kRGpY6KSMq59LVKDxssl9w0EBkE24QlA4p8av9L0IboRMYEhmMIq/6vdJqfSrZXKUHMFZY8aW1vuE3NIrR63OmSXu7VSh8YU+pJ5WJfnev+ifvrcmSUqHckEJteIgdMju8hsH92n0/1bKFa0vL+F4siTunRM5B/pUCMnmLCa5oPGtsZ7Hc1tX9Kutrc4EwGOjkWd8QjPYpdX4whsz8zlTuPW814zOaFyIV5OGpEJM7GJ7BarfTSqBDH/9Fkkl5jaDMZEA0msRI6oAcpOzOrpcbXzuSxd5wi1sC778j0j+ee9ev8mIVG1hKdPmho7mj+0F/IfLR0P7N3Ue6eRBZjWnJynvTcWl4hhRRInAaueLLEe2mctDx9++yfizNtaNZSaHFtQHfsan7T4nA1q9z1qbvuq+d3Gjo62lrvE2ztnayTWOBttUiKrocpbnZGtk8tpZAeNRJSLGW7nJw/dJ1fYpav26k03xq8Rl8FlaGi49fx0r1ZVG9AI6RES5QJZvYQPcUleZTpAVGqRHw6JDk4zjAttVMR/JJMKnHpe6tlBjLNYxHkHq9/Meddd6yrGujVn+jJzxk3BIHBOfmVaYSReWBbl54Q2vQZNN9bWBhv9/uoCmube1yaJF79lY/j3ia/8WAMXFz0DRwyW08blAtOY2vtG9Ez2jUaUhBWlVX7qoqzAG3xAbQD/tEFjGd7xXWOxD7hE2gdrve0/xIicuNTn5LfzoXIKfcp17OGACHV8QhUd7O0xdi5Lq4Pebj7iqXVhakTvpo5VTgXmQUsDVd7GH2NMdqXU42HwsUNxYjeRp58IHxesLg3W258IgSAkod2qJVJZU+0XUmlMZSFEEDKcTaMw2FhY35lB4yTKa2gffvQHArszM3xxLQYzdqq5meFCuhwbOpEx52JVK9eqNBQj47TPItLKxtKbWlAn/WQHzCGQxQmtS4qAMpRCMBHQ/eskUr6vJwtn/CtszZA7Jc/fQsOKKwXDRywJpIdUPsRfFJgCT66jUk5rhKRGZTaoQXBlGu4TCs7pr7ypitxph3xOliH95IUxm/KZYydGaB00lcBqriuX6dHXzulYGZWGZdpFiWdcM+c5eHL1lHJmHuTlcU9RmAqfsBR8f+2cNdbhoZOq5rV5eDyTcaVFKZ6JJ5dMKaeNQdIYz0yYmfEJK8N4SswPfQeSzERsKD53AhXC//rqoSSLkWwv5d6kKyw/JHb17Sl9rs862hV0jkwWB+NcenQBFdnm+gTzE/Qg62hXgp5fg1r9ODOm0moS8CKh/9GWHh3WV17QAdIu0I64+Lnhck2uG10Vkr0FnbohU5Cqh+XWWPINBGR73Z2pvUVqEz8wLg36wwmnpl6HlBHpQvrjyx1izhSwWn2H+vC59Zxu6kGBZRUu2s2Wsri4GM9PryKJbIAY/S2SZeTO6NGUFY7JN8Kyluq7g2Z6uUwEH6yFIAQf1oGEW91R1AlD9REs0M6Fl1ZT+u2nWuBWPYmrn3yqVfn9DoY+O5YJWMc9Mi5LCBhUGGYMBrS0dEYzA4K9nCMB91rcxdi6Zp6FSeiQ8yZiDK3NzcZHT25rBRZuY0mfm7S69/SVA313z8xs2ZiCJ/glUZk/BT9z+Dgm6DZK2Nr6sXcElw11M0bx+2zKbmluR0WvY2bTrPm5mjEUEBXOoYi5zGVGvZQOnzpMB08bWWx3kK1WJDTzeYYwMp0FvX1bzoIQhto14laMiT6QUGGUgNAYG0NjkZ4kwYJrqEcCQUUh6JJOpwjObK7Dhn5wtHwBqDERd6H00shhKAK2Ko/Zh9rrsQ+DxTMlQdY6Scl8wS6cpoyLA31wV3hTVQOa2MnYhEveXTwlQVrEcQJCkfOpX3MnpJ+PoC4IkRgWd9VpfOmFCeyA3+8v1+QbH6EVgNz2pDG1qO92871jwjq3bERHiY3F5CG4ytxFXrVSvXqEs2JOHdGusjYBdW2syDymLzJtZBLIlwclLp/Y+r+FEn8LDTqglDqzUnPGEirkKB5KHQxvOHpb6SH+3Ec3jGRsH21HfvzSJ/ccFbO3Jjk1IqR8YetQzYfdj6z1FWN+qMAkmBsDMnvj9JT2FkrF7CDLm9fgAAa3wJeBsWJooqW4AYqWRT0SJiE6H+BFFNgRN5wZG1v6GcR7I5SxdpZsrlHW6lLKsp5K6TR4PHWKPA8Z2N5A0WRxStgjYgSFNzMzUAPnTmeMUBijbT/XpzegdyKug/v2IVtq3zBxElY8hSxr5hjSjlmxY6uzV+QVH9FxFDmJ0z2N56fCPn1nUe85F9NtfvMSvUAXeXIi+aZJYNfPR4n8CfAo0Y1XJsvOzwzSzqMMO/u3FdQlvEGslglfySVX/XNNI21n492Am0t2GDkhEoKN6Kxy6X1wZrMDtEnaN+2avk5s8xT9QXDjUpKN99JUzeRh7oJocKS65h0jMkQI6YcTiEKx9F8nA5V1QansSAP4lBcASXAkpQJ0uDWKucwfq15J3jPXSf5O5M5QRpkmaCytEDKhHoDsUoP6MMQGfWfZiJwIktHj49eAvh9nNxQFB3s5FFdCq/TAfKSDqVzIyV+n/Tg/BiQFJbdL+ZMZNjuj1tIkXGyO+83FQ2IeSe5WFHx2BfUc7IeMPz0qIRddp445jRZ988OJ46cm7JYxswNZ7GDJ2kVdPTM7JfU4wQgklyXBl4xIVwllkAayxAmbCbpZcVvp5B6qXkMR5IGsMBKijXMkEvCXXf1SaEM/y+pnh0LaxXlGhkExuNCY+zlLjcwjwF7CXALP3TVsnSYOesgCvHnm/tijLPi5xKqOZbydVeyHC9l5JGBBZiKiBpAp8HJHUhrDfiImDqggWL0NEhXwO4ikiEr56+zzv4Zoq+As6PciMfc9dqGvgN8WUW8FIfgARcqCiJwD9dhAJ1hMtJtFcWVatYYkcERuOU2h04VWb8vPJFlyynvkoNu89NE5cRryHX1+xOfOR2rMDfuM+RQqiVL/B0tKZyviYUAmyJsuF4glynXUEqQtE6wNvPV6JHSv8f69W/WvQ0JJMWkYY5d6/5LslOjiBDO9FvvFl2UK10EEws27qZ1SYtBVZI6AoERfjds6KP5DIMZRZOeyq8Rf6yBYffrZAZLoL56aIBYJpPeNj4O8J3eIaYVgE5ok1pfWJl3lstO57KHPIMBK2yzyM+m/weHxBqB7I3Kn3v/9fNbhQ5dfGAPPrZ5dI7JlTCChLLhbOm9kxT97TX/EIJjruwQ55s6kMxExgxknJ5zDNBLUVzdz55flASN8DDSxTQQhipL2E5N6X0gPZelblqaSOkke6XHjtIdkKmNyHQqvnQFizdXgnIKXxsKGRXqt9IuCUm7f3ArDvjiycy02fn1bk0n5ZE4AxJ2YObJOWE6MfEV32D6z07TLOLg0jyJmg/v8x9qaNX5Bf3tshj5UqxsZIQpnJaI+M5GkpvSBsPxiE8Z+DUVE0yODWinoRKFiJMpSz/eCjZWqDQ5lTVhK4iGJN0X5ZiD2pAC0mVkgDlML1mvw2JSd+/yzjsaOp+2fNrY2P/zC2bXBFf2iG5g6nZJjVa39JHz4gXUvelBwO3r5wwkK6U1305Yz0lAAs95txbreHs/WKnSp9+zlT1egsuuL6+GZH06KjoJG35/mUsJJBw8B8bhvmN+LVVX/9Oza+PXHmWm6vf9YmIpo0LW6ZuY1NBER789PDxFelDYurt/eI43YyrGMTxwdrfWwry74QCNBCj2GRgg1E5Kh43LqMt/SzIVtY6bT6B/Xz1GbkKVyEvcFEtMvkEWeQcCYutDPl3E0RKH25o3QuhyQtATUrJ0b3Qs/Rtdq/bCGkRByeaQPvtTHVn34kZwXdowgxTzIaCRkvOOrof+CNe/4AjXvaMSEAtlkV/OhEb1v8O/ZAbnFf52Eqx+hDUI5+JxH0WodCzcx84SZhZEl3JkPderpMfemBYyXtncBjHjUceBPei/xHoeKPxTLLJuf9GSauCcFi+Cu5DsHhS0OYgOGXrCpDiLQ3OV1jQOxM43N+Axfgyk6JXN8zQE07SYrHc43jLFj4qo9mhRhvlA5aidibY0S80VMlY0KOBcsChIME6yILtDsegmOKXJE4OxCCNwSiaaHXcr9FFGp963LeZkFjDKKKMRoIpAdIhPS6INcutfMjNL4RjdJWYTyM336CKGKAzoAM/2cuFvgDIAbhM/sGDXm6USgp5pd0NeGaeRr7dTgrFRg9TAD0D+lbVC0r6Kt6WZ9Kua/1+lsWRFzwIMPuTmEH07Mrggyni8cEH+g3nuZBnno5hwYIZjJSZFsWMAbhgnmMIXqRfFJFG5xV3w8TTjFlyFYnKTeHmdVg/Mzo+so+hKboLMNn1jL20TSzPS6ED9UQouZh8uEm/Nz08RmwR3lKEa0zIuzAtTXqzir+pruRRiDJfhXR4KoljzWM8fW5QL9YqVODFR2crsU/eH932k1BL8rifepdV09677tHgn5V1X5hd8Ch+Zq/QFu8q2q4ubV1TVO89Vc5vxN1kiS6YzEmnu+whpZ3YQ/XwKDZUPmzp4eP9AjGZJ5c+kdwQqaY1eWcdmNgfv862QVTeKvk9X8b02BPI0QuWTlQlxPZEioIRxkhcfM82EjsWwcDVxHQTs7xwpaPnOja9OIjIjaBcbTbBrUoJjbw7kSeiscrFBlF7O9Nm/MpqQzgObIHPtYET+0kBT2Dxar8qD/Ha1gPocDsvLeGCMiQzgCT4GykZCZmKrNS3NsX/k1WJfwEiKs8L4PvfdlhJ1FXZvZFb0/aYZjbFClizlhRjd9qFIxlsm/mCKsBkclsHIxfbhfj7zQIzvm5LqNo8+NsQtjP0OMm1qEsp3R/AJqfhiY+JTQmjE+TJtEgjjnh84gx3YPCQ5918I+Q0lNsZJ8v4zQFs3TSqWI/olW2eo7NDOD7CuYJnILN54Pnn5lY2w+DVEw0d4WbEN7nfrOWX5s+sfQGP1fdsVML+rhQY1gXI01yYqn3mkokaaO6V6TzKtHJuFsRIPOdOP38KC5Dj8wZdqPvjAGB43xwwLDRZP8TwLH/6TPHZ0es3SDqVwmodxYJvr07UkxzBNR0wfjRnweWJq4aUYo+EQ44rlZFB/mh/r5iBZgJx6Ya7EF19vRqOboAKzUPBTEJPHD7yIGwfui26OegNmguuqWi7eZSphLO04PxuQyYjjG9oSUInP9Ugj0jqVv2jkIK/PLet+cHj+CzoBHpCHMxK4xG9VP9s3pjO0GpT/vJJ44n9zyOW51+hyU8sgpzv3Yn0NzlSMyx0PLWNCkni9DrXOaEP80+JOcntK9BFu9PW517tOE9cmVt0f6VZqgoGBNkDCf4xwkxnKFhhm9BwhDQc7v2UCkpKBHxyuoCu6HSh6nPnKZUaASkmc/fPzoUUvH9VQAC5pI6ebLlyhDtjbpxs5qmjY+lglg06XOLav/QRGOe4iBdVEE+Ur574hnmggo3kE0WbZYNWtuMRWIjxPRh1q1mCrcsWfBBl8ZCcen5hLrtM5tOvE/LQ8aW/+H/vuq5pb/3XttzY0dzb5i8f5eXWNzTfD+PbfDVOQKczGDiEMaHj1tb7lHW9j6dfs/37t1r6mpqarO00PQT2IS3WPW0GnVlTUQTQf7r9QxBP+5Nlhbe6umqd7TRXW15lgj0APMzEI/3XSWnorWRs+kUYpYKRWixnw34UgFD5Fe4yjs3HqSr/LhS+2/2j9qftjyTRuJMp98oFX7q67nnLdR8GJDUcAxJqN7IdFpEJ20gYXBkt21pGx0pI+V7oSt94pJrgtkekfy05vidUi3Xd2BnSWS24Et2a2KMDMktlBYJiEDC/AwIKvN+YDJhs/WpKqn7xee8lrwmPbW83QfUUvSOdQ3hE3KtR97M5pxOGlGlY9fDOa4pZV8ZsraWXVYC3PMGegDWyBKwZlK1D5nxyhCy35Y9DsMknJFNdTl2Z76SSZHODA6KoIM5jSUwSZ5kY8eClsCjR0RmqkLczUt6MEIZWBdGd91LN7E19i8jM9hdapffVTjNseyQ97eoBlOYalEOhYHeWsnQ/TFjxMkTkR+7B3C770j6jw1c7xHj5wUIEHZhphaKQe3mGbtXOBET09p8/grmba4blwLJEc7Ndo9aN3ZmCYqLbj7sQjrNZ0xBDHvw0uDBa8Glt6mxo7Gd7/Ramur/AW6Kqqiwp398pvWL5+0tDoGUZkjxPjhcxA7mQRJn6t9LAJr+tAwInOVjS+JepJrkwXPdKZEwp8HYF01Fk9oG2v8tuoeu57K6j1r4DTiS4qv6NomQDTWslJXlZCMjGuvedtMbL49SQp6SBI7fjBJkpMTEsEkSV0cXHhB4qBHqzPqxjKUsOuEQ4egAwCWuRY9EufZKwiI4zJrPUe8g7JxV1crL1vbeSFB8huJhtB07g670EtiQQNmpsYOcpawADnKa2L3pG2WYecegSz34BqP4ApZqKpyORFgSjbesdcDynD31x70DrJfV605lJCkKYcKqhVhqFeRv+jpPAu6Dr1x+0gpfLUapztpzIb0yxf0Btbqs2M6RaLzP5tmCIz82NftrNyBLUVFHPpho7giaLoWhSioe/ZCr5IHhw6AsOJm+zQ3EdDE/1ieXosIvA79K9zPkQmKlbexvqB6dS5IJNXW2NLR/mVrY0uN72rBlrW5YnQXo4YDBrb9LyZAIn9CRl+dyZ1Pu+iE1PUj9A1bU/LCjcQLopaDyjWHVisbxtiOmZzSXkHvyuH/p7E4Zigmj6GEECjlJm17AQBlr2XzS8fiQ3A9rD+gWak4nZfggKuxvlga5D7KzROnBXZ93LV2Rx0vBa6JvAVpeTUL/T1yO6bmLTgZpFkJn4j66D9ros+5yXQeQ3Fc3XqFfWC3Z9c4mRgQxeupTp2b6gRdVEdQPm2VG9+TZEPyjWB9lAr+OTTEIRFClNzb9PaEggZzET14X5zAYd+6DJMECwmJQJ0JBQEjGKWZMfN5xqOYotMH7uZHNh/JS7+ea3xn8QRAA5ciMgGIF0Mkd4YKyilxl4TLueszQhmsWSVS3wMndFcX4Dd5GYDrng2E4Pfs5Uj8QmSPqJAne9+0CXbUi8O6TdNYh/nRbT3CMSYuRMY3GqkLrMt5W9QgsXeSNgp66KF5WP15/sbGkjGHyoC4TfElm9yHFZ8wua7mxijkocuaxlfEBhqeKF1ZeMBP9OUyx8K0/Aw/eNF6KB+rKSJ6+9g7Dq70+KTBVeLlksz9c4UKeQmOtQjeoxE4ccMDvmfNuZDVudMtRD0RHWK9vbF+7mjqd09zZz02h6jaQzk1u2CF+xHJtLRSCrq1OlNPv5a5AgULsQQdv2tyUKyYqQk5De7m56YJq5vj0/RhkZ6EupPuEbjK/tfQDfDKr+WTuaRJxFARuBdp9fio9J2I0b9qu24sHUONI5z9SojwuX4+SsTF+UakXkJUdKRgW+G+OywkrtAmMgEcDD7x2Ka4J8Y2YgEQOcboReFjRjKoRtiXcSYpR8e2mIw0wLkxFneDFQEyyZs+MzvB3hj7HIijD57QJ0jWMn0uG6hHpmkOMJK7mFa3tQY2SOGjXeBcgOas3kdIWSGLiLDa4vhHuAnRoUBRhOjWpanAuFwshKl0rStT8NGgtR7Rp3G5ab0kIxnxHdRTjy/L5Xh79OjXJAgThQphDxZzMP3F+EJcIAVrwI4jbu7rZuQYKiWmvnCaj27qe+N0iD99KcdT9qXkMIA8Hf/MpL6DGUD9d3jBQCa+6Ow6pFxxiixRZmzTTC8bp4dWZxSfJpfZAhIRA7MRiRgTKV8u22/1T1vjF+LyAxvK7mk+k7KmZ5BsZXYll52Rz/SeAeMwCQabPpMf+tKY85kZ3jW7XprhC3PihZ7qNeAqy58tb9Bo6jNCcsQ7OfoXVTWQ5yYqDgl5JXyWn+7lPY9d6zJOs/59Nm0s78oJgfVkK60YyZRPQToFT4QXA3CPOMgIhIvLveR783pFsxgiH0BawVqutuVfbb4XHZG7ewX+7nl+nssqc7CNQgs8jGvmrzaDwzkb7PSxFMiLGAWH4GpOlI3uNfXzyb//b2VJ0YcjomZnng1NxSLKiotO6VniX/WLc/PFIm6vGCtoe8VeUSWMIPtwiGeQ9sHT+/eVawRMBj1RczJJaEYrr6Ir/FHzXXqtKWGIrdiwVbvdMiDzZEBD+kPXIlabpxorkA/FuK5cW8cu9J1z7SYddzzNzjyZQ31l15hNigskMtykuum4SZJy+Eh0Qj3kl+fkc3BzkPlWxmoQD2FGjgI1Prq99EuVn+5Iin6ppV8u8EsuswZCOLko0wDOdY/6YsqXO0+ARyFMPNQNjwWeiISaKOeNo3nzImFsx/LLnbDbpgaMVDgfWrR2V2S+dD9weopYCGZO7xD2k9cSU3w9Ey3HVYvdNd87YiZ3oBgnesBCJiKIMv2MT8BaByT0xeVa5cZi3AzT0uODCDZ32TNtzmzggqAdbBn3zlxXwurvFBOddXTinkG+b9i6OCt4xWKif3DscrxCqIKTh2A4uD/cWA4eUpIPTx6KuMt5kYKsIyUU4VCUz5hrSfKxT/xGfZIHSrwEiJiZ0xfsYrNiHQ1JQyheE/CjIcpKVEeEGveGgPXijXWcmlzbo/2GSNdnmlwoROJNXfClhTyPcOWRLomG2Qf+yJ0SxZ/Rz0cK2RHYY5SrnvoIV5ibZw6CuJ4Wzc2hFjHKRv+5vkfH5HVeABcpDJeLoElT5UrxKheoKTbQYQABIoQ4T7fY13YmdxaF1iFyQqINOlw/J5zqMMXEtyAyFawizsqII8zdWiKue/xtiXVNZbUWqA8WnBjFK5NlNpUiJOjXFxKwKrvULMLqwH9ijDVdcqxwjmGIlqbQksKrk6FBwQF7Wwk0XMMwM80anvS6mgA76nmm4Yoep1WwJ30oU/AIrasFMF/tnvmGEMXgPyNZj+/h43uNyA3V7ivilV26It6B3OkosaDqAik3Uun37sOmL3/5ZStKFlb+ufnuE5eVhSMMA/5CjGGVj/f/0EwM0Jsgch4iWP405cuPHhvpLeN0CRXlxfVDX1zyCe8Jo/HisA/+xN279K2e3lba08SCFqjlTSF5l9jMn6XmUxoxfXXPOlQMsJ6cz4dCdPXBxCYWgCBFW/XzESvjacXw2kDjQYOrcXpiLEHNKXom+H1xM5dC8+zAmFxTJs15xHSo8EMWHIHSBBiHoMGF74N4/sGIkiGIEgzrxacOl80TEasCBMy9cdzf9DgdsJV6jqQVJH7OdLsvhvv+sDeVcjaEsVV6Y7xuDA7lLpKYx4LoL4WukPR7cQHNx+DK9XyuutW9kpgDd24Lm6GNea4ccW5Dwy66pPbgdEDfm1cLYIGggOWI54CXJPUgN24w5SgrzdlCdAbNRPoCDpl2wqpE5CKQ8W6wJtKbdFngzWQsOR3CnDb5kmN6LpkNQVv4HIp7dB1C6R/KtB8nLlzR/HQ988vdkHT4eroXbIegqEAZFfofHqN/tcCtBj/cCP01DTW3NME24lit7w06ZPPtsW6VJoGFmFVoRnzdFb6lO1tAx3x4+al9I7JldRUHcgckkLv6FmKyCkI0H7XtYftTgCQJqdzw44xGs6BZ2ehy7Ng8XBesBUUPbfrOuXGQZL/aiOJqJKaU5K/kLCEo9kQzsmPwYJxNF/Pr+Ytpq7sfCGsh8dpGqjQ7cRuJKIaEH7sNYlYqpWdVpLbonK3drlx2SnU/O4sY4JkJNydg90ri4flePtmrn3YSs0lMkWpBJ6xaTGzn0sNw1FvhzKKIAJXQ3dgZ0v8QPU8PguvvfGkc7Wgf/MsnmjGyDeZ4esMTeoikiC2tX927X3CfPydoRcRhaIHkUOvk4PohrVe4RbHJSuLEgD3So+q4grXu1CtQ2wWrEUUloXX2B1A1QEt8Po5wXvGfYaWtmv2/fvKpo6k6TZgXq/DANRLryBpspEb0SJceWSWaQjxIQV10HMlPrwrStkKT1ugc8seOTZt7GXGDuh5DNgOw1jxwrRBZHIhMfLTdXuQOkQS+dhFSJGaZPie+kd4SmCKn6PSyPDQXDvSeA7TvS+q9L8HLdvdDEb63x1rFEWPugo4ev/fuGtPHEtqDPxnogEsWEvmRBZJk8n0cBTg2g/WeIobP8Y7E73b8EcftjUkSAvlc7NfgjF3FjQRXqaQU6gyVu7rHOR0kRjhk3FXouVQ0oJ0QBL7oytlNoR2fDTjejEQ/F38FVVYLY7wnlx5w62uYZWToox0wDjOYfGkRiiqz8Ry79UheCTfCA6Z1oejSmloJYnHwIndABJXov5lMIsCG0fY1rHHbTriPKISyaVkCODrRWnjTmLFpl+Z4+twdTeBiQojPr+Ge9sPG5LHMCdL2zozMTF/rIy4dHN/agduugsDpVNqKXhDrp6LpOEtIlBOjj+uxRWpBYAvHrbid6spM7puzWUJsZvjIHDrUT2HZsyb69LU1FYKNbiQ/NjE/4UnEvK8hdRPSZw8d2GF78S6oApaf57f7xKEa8ebDBHe7yrhXyO41uaYneh0Pex8WOLsAKr66aVv3EP0C9Ne/Bn3j/hIinDvPBCcD000RH7Kqd2VoKMfZTQYUxzSMCR/uqvqyv07mZ4bAX61uEZeLNNCpOGZv54Ozm9YGy5B6g53MSVSTNHA1BagTHQLtUn67U3KBcVaSbXMhiYRphPQ3pjh0/YX+fKewv5IP14y9QH6L6Kgx15k7Jc7kEFM43aSm9hZPEDfNEV50GvTn3KX0ZyxmrfELfWms0J8gJcJ7ZnLKOqQreolxo0iMnU/22AfCCEvoUu4i7syPNiefSaqjVYbVvnQ+1GV2rUJNyS60IL58xpAjenbNoS1lH6d2UExwMTgYhXpeEkuFdmzRI7AhGVp5t8KNdRBRjUiVsP4SQ2f74QaNtGgnapbWUsiMJf46ST+RQo8z8qG7vhQdJUGXT99dtQb37T1a2eFgWc6fgWyK4SOeI3IlmKPP6TCh34Sv/4a9DcbuYX7yFJnvY5gnQXEu+1ydOnZpbhH6z+2YzBC/7w05O7inX/YStFokNhHch49xfWxNgX19Jnv07J61O6CvvAAAZg4hfbkBwAiNy/WRbPRotHdgHCYLt0tPZcBYEyiPhuWSyh22Egk70RyDmWSWRrutYdlOK7HvrOU6tqbFQoY/jYj30pkk8hRm0WbLXDnqhJQQ1y1mXp+xEqITNMbO9L0QLOecT0qINOzkJM0tHau0EUvz+sCIcdyDxHD6/ozPHOkiORN/5cNrPlG/2AkeiDBdhguM/ev0LprMwp0p0GHch9c0ydjncEW2c5t1eZI7X0QUSf+UPrho9aeIIy02Re3EkMKQA/Po5KQna/kFBJPlBC2TWHTwZoy5rKWYB00NDuV7R9yUQ4gr25cIe9A2vj1RDMBfAUz9DosUQgth94n3Eh+pkH9/J1t9vVxAaV2VkBcmbBLpj8CtswNraelaCTTUBISnk2lcERjpDGtGl6Gw2etUshtzVeCoI6uFGEU3oxnQPN/yxDlraTd7IgEhIM5p+pwINHzKp0fE1AHCTfzu+KWxgKg443gDpQeOeuiqG8dRpHy0wxxFd6gFgj7OcRqs0WTHRP2owRneSaJp7A6DSy2v0kSfr6xX6SFXb8v56U3JFID8OHb6amXLC0VlIcBqnOU+H76k9vr6WC6TMRIjtPmYvGQZkuOQZCvxAxgiGYrYAGo7d1dzSCEzXMKRXc85qBsZ6IFMeakEkXrPKaxDrwCNWIcKm+PiQI5iYP17X0IzNLtihl8gLIAIyvAGEV/abVwfxbAmZDQrdUqHjnxNRyf0YX5uBISKmN3ZFWNxGAvvn0dAEb9Sp0AdnnaCMVsJEy9rDPSaq1kz/TyXnfEkA5VLJ/oim2mQ7YIzBjMPBmHh9KTPTrnAHZPoTzceI3MWrKJTxnOGAloTCaIMC8KGY2aDMaD9o0WakIqhQyaDmmsdwORccT5m8+VL5Jnky0En4YZ6OoO/Tmp1VVCpiSAll1Yin+1IFElKvNhnZqbw/WmI+J8fTqyBMRI3EPJPOzS4ai5cmlsLEoVFpJmb0FFZMyFjP0oiBRKWMTFUTU6j3MTsPEfYJlM5YpEQ47U8TPKrtNKTSW5FHCQJMsI/mbOLJMi4xhqTJsxfCd62VjrzM9OS14Ba6XNDwoLDono2bsymSUjCv5Fj5Qm7NqnuquDzpq++/KVbu6m0CdY5SVRp0SkwgQaXj+zMO5MkF7IlPqES6oYnrcszGS4/Fs5v7V5LJh4R+siXk7hMvp9AmkvD7InNOTCgtkj2Iw1IaMSIdTrO+dtWNE0wTBSHTbjDxKLQ+PRQpW8q/+GEQAg3rbIm3zcsSRIkDhHFRvaR44yYUucbkqiJGUdTlWaklv774QSmvv7kj9G1er8vP91Nf9Z7nweC/nL5g+DWXFiTgbDPgxMkSZPICJsPsvfSBR24tFJhsICSho4XaKZTucwKnhye6bthIulsRwNEKSebzpfW0aBWVfMOraa65h24AUzvIKZvvDc/moZbSC2/qyP8SmRdoiORBWVnLj9F7E63PraD2FzxZM5ljn10C9+eSJJ4dbIDkyZbrEDuauuVaMUAwzqurh4zs2VkVvPjnPxMMiULbmfH2pVEfjKjn48ztRTfIFZpKB0ek69r674kURinbJOJACQkywcL/DzI4rg1hJpWckc8KR6AC59nSJjTewaskU5iZ0mGAWV4Thiq4HnOBRm/vNfY+u3jVq8xgF0z5EbVcgYIpepwZVqICXJSfu6SY8FtwPjHQqzfuX6nKSJEhXgN8FsOU7aZ4ZzT4J3EUf5aAXsbml+Jw8KPii3ZukzqsQl7L7z5oCXvsySgdR84bcdvP/V98qnv4//81GeRgJGK+cQS7BPkrVR5rGKEn5dNsqHrs9lCLVDbcEuhGdhIplOCZkCJ2DlUfDcFjHyEE3LZVR/dWxnBTvws8IW9ZybaSQMiHo2cV11YaEdHkyfAmFvSI4soLzR68TPsHgqC9yehKRA4JhxlXoTNTL+gbT1CHO5zxlyMKR0Yt/dXZQvnk4tFCenlTmdUUiifOEwoRrd/CrkfGPEVIusR+qiChWTQ5WlQroMNrdrvK8Sc5/tiyBlFRIWn42yOOoPzEWNpxbocBkYy1rLAhjxNH/JfrE74ctlF+ut64dB2nj43l+lnH2iXJdZcekkUwUbbg0jCYV3OG0PAWyD8E2f2RnA6fTNKouOEMZDUs4MEEuyyggT7YpCVFBrwA+mOShYCQtbn0BTPx81IL1I9QisdCuHybovfzUCNkH99YcGn0oTzSFYqzj6mSUE/IAps31f8ZU8cyZ7tzRTkhL3nNlqAUCl2m9jZvmH9NKz55UGFXx6OHtsPb92iv+V+aD/scd57kixoU0YOiB6/LRaGvzfBOeQdvi5/naytU6wMl05i7Zqty0RyNQTooWo5I1823hFYQQJIjOinXZLieZ2DUOJIMB8fFK82FRcBUZjdJPXB3WtcmF2F0om4wptjdUZym/HVuIrbdywUuPNenwVBhVyP4WTZB0eWxSUUCONuIQTwQB4GlhEMiZUQVjivjXL96dkzxzZs7yH26uH0iQxZQMcqKW2d5mR8tesNJGTccpmTFR5jsfh6uRUkFuSD8vc1d/yjk9VdDpEkWMRnZgdtY3ghooxz1yuUZkeUNFR5OhOGFWbdIYQeStJhM9Nt7oSQhYYdvZ0QcmWMTe+oeLZXwiY4YhBS1UkKxy4GYnw+9EKrxeZ0u5ltZXlk/hkDf9x+TyNSgZjinoP85LaKkWZPEgf7y+TFW14rL6TTEwdTQhdW9yk9V06c2TMx2hmppJnImCNdjseLYDYEODheoZzo3pwNI21oZKLgk8HoXk74euaLCc1xA+XCcgrl8o1XSAGl7Vwu1x6FjvIwER94uyMw0UzAMMeDDHWHLQv4WTVETMNan9O3mAZUtkpZmviNwqrODqHwE+qdduRXhSDZrQOKMntMQK+zC3b4zc9wla6urfEacVg/ITlH7RWHl+EJFLyFhpKKUyosaO//4aMv3//D/+H8Iak4gm9SKWv9Oec253Q8fNnciZUlB52qy5HuJVGUmHQYXZAn7BgmkeFzISySZweXnHO0AdecplgXJIfytqi1CqYRYQsZ9zAqZTO0mDpV3m6VGY6akOievOBWoodg+UeFM5szO1bnKuB3wUly/5OeAf0aRNg6DQY3ScrM6BNMrZ25Q6ZW4GMV60OgZOwcyUs3HlQynzx34UQ7JR7ymJxdGLOEVyOIkUE2gWrN2F9H3T9euzG/bKbPFafLUKmxzBGEzCFBMQTTGwkjQ+LnJCcWhNMahsykcX4kGxLvlE7n0gOSLxQJx0IZc2fJZ2aj5jpUxySAIU8m1Mdz87jlsUXlCXPGsua4Sxl4GTIOM7IlyGneE6fBRSZSyoVhST9PneXnFo2DflS34Snq8f5c5kRKAOYud6jBta7D8LCGqPrVCQFXZOdzQwXtWA0NelMTTQ1Ym9m0Md+NF0HCZWLky4aMsQvbPYM/p3+N/Ux+uVcdIfrxwBvtVj1xDcgjjhNHGnpr58KYOEfTKi0fWqTVaO+KQoX1JjSPMJI/9Ok7q7Red15UQrUQP1hFo/04+xyTnYIOWRlT1w5ymV5x5wOUTW8gmQ/NsPtSXxs208+NaEitZGhYrcx20eiVxcHfZyljbhMJ6UdhmFVIUdb0kL63BmXT5RxJwIRG/hYauB4eQs1KdbEYs+TD2/lwn1wyAWJP/lEkqJ1fVtFMdIsIigdG9b1x0SPSoRX6U2K60rwnGcnNcqHLLbZGRUjiJsb6HV8d/VePNFA8tJlQmcLdlRCJO6cGuJ6hLWOuCwILwWs8jLo8exm7NtAAoW2ZOacv4sJdeyoNCVJPRIY85aispTESKo1YH3EL141UdNggFdzH/jbEBAsNUcLXTfa1X5uE5xZHtgmaKpYDbT4xIU4StEGOq/2PExcaCSjW0YlPhhDlSgHj2XGLP85wxiTUkSZGeXbF2LlEGN5ctxTRXSHGjth3esdxiyhWxQ5y4PI5s6XywmLjgWjA3cIF3WAaW7JA5cemiWnn0DiIUjIDyZ9j9K/R27clCEij5p4p3HPYz8ub8dIvWcJE489EYryX5Fef6LF9whb4jJlOJE2Ps+IjUAckx2WwCKfSGgA0UqOBieHbepX4acYyG/DyTkwTOOalM/30FNR5eZ5EamPsDPFh/YuQN/eQtxLRseUBzrIjsf8XZ/npHjvvWbRgyFk8I7SFILGhBDTCrCywejesrpCTck9lzmSvYxqJfvflMhlIuzatH1JazKMTcw0ezfrSmM9RbOqnveLLQrAl98LoXzXZCdns3NE3wuIyAPjk65Kfm4dNYhEIB9l+R8P6xcD19ZCyi4I/VCGyiV07UTFnLhD9idE3QhtmnZ+7uPTBA5KmEAT2Cg6iNTIz6Q38HZbHEU0S7Fonw0LbCF7sl6J18ChWp/a1z3y/12wFq9JmSizpyYYgQynB5UCZ4Dh1+aOjekxFPemD04SOrpsczmUkqakDk4dyckQMGLN6OBB9+7kV6tFPTjif3CQRdGsljBgpztSspye5UNwQnB/OJ/WNLvr/DydIb3+6yQsPB+oKQemSuMZVMc5MH8F1qOjCiIN8zx7MN1F4NgE3s/zGAFa4TnQ6xFzLOMRh0gqg/kgMwi9/IG5unqHsRaoXJz9AgtSERALpg/3KhJDtJC6OGBQa14gm6AaI+9Lb4pWAg1dyp6MkwynGEoEV47203+KWzZdHoJ+hnFsxH+JwDsrDRbhEPd5HK2dEMoM/OQj0OvpBb0Jk5SjNUS4+SaaVO+2yuqMgHiQWXiBFEmJDOPNPoeQbbgMjCD2WRuIWVlQ7vWJa3mEYV8v63UK8OMXadl/JC54W05cMCn4M7hk0j/S2vtvPj4Y4da5UYdmZIkSjrpEEU0JCmKfZbSLHMwcpXAs5TLD27+VLd8wLAIvPqMCB4wIfngKyXLp9QKKAEmjjNnZ0IZHvfK7ki8VTaCG4I+mXFQI+Bnja5RdEro0oJ9rsC+mRTSdx2I/R1XfrajQU6ovGiGzObCBNLXWUQ6xw2JgL2REHcb2XzqfPjG6aM730vbJVqkVcY/WjNgiy1EBCucCiRHjiT8WphDh9pSuT361KfwFBBtEOpQhH41oAXoyIBh+PmOEXhMkdiQIJmiNH1MyXfz6h03Z17kAckE/pN7HtQrilF1PHEBNWDoiwgAVGYMoZ6BonGIduQO4MZ+nVL3uMMer7jBOTxjiP7QgiJTlAN0+kZnAAtprQJATM5DxdGsGjtLRcBuIbRjwfkgqd0g8SjpG0tR819mEhVVSVWoa3OR0XnE98mMThgAA5xhtK58OXMAuGRxHIOJhi/E0Cn57twnJ61ugLkDsOLIU5BSHFQ7LJCmho82NpMSYDoknWFeonyUXTiGM16JR3D1VE2nXF/cFxZsls1OIWTZAB1ItffIJXRBVWSJilWC8SxviS6rMb6s5O9EIA5o5JHtRc0gmuyOQiOMODcTEas6fdYX7mOJdBRq5CCSdaeu5yik1rKUlnhlMa73XnSgVv+rKXV8ITlazQtF22ABAuCE9Q4rIM5RS8gz16ZUymwXWDxmOCYWjvCcm4JaYoq8g2sCORPuockk08am4guh1MYnoUOrLdLk6TCyHAEeL/sbA6p8n+GXQvsxN8mOG3oiF+Et5d2JURNNL76ojAWBcVHat8eUaiHVL2OFzHw4wR5w/ALXbumOFdUe/Yjic/nT6PKYerxgTk3vQQ6Ko9K6i/PTjfpbUgMI8cQxPG+fKMVJx+d+fIgwi/FKJFwWiVDSGGYLFPlEbsfe5KnUZfcXFekZClRC8BIsd4wbM3PzMIByW2nluHhySjgKE/mDfH9kV1xpWHx0g8Mjcv4XA4ti/W2HpYXMURhmM54/0wyl9mpYqSkVjk6hERSWtsTmdIUoLD+X5SvgLvFornVxYQFE5H0tVFYr1SpwZqCx7dsh5VhLU/BLCRvAJcWRUREDvXM1eJTbRGAwgM7lupyQIg3NQCAQ6fESoQfwEHvLnh/HifK+cdM0wkCVtrxOVswvc4WMuRFFVBYsG+foSA6nTKXHpJ5AsxodnFPBdTkaxi4AF3puCjvXmZ33xJIljubEol8iiyR6hJTOr7p8CTpyk+7TU4XnjT1KpZu+fLWgYOFWWFrwiy18V0I7uaXEafvjNnbi3I5QBwRVcIOxmRS2Fy4BcdH4d5iqSrCRvNKewgFgl3uRPphgPHXyJt3eCUmdiFlpbTQkjHUmGRxrEbMwSvh3PM0ML6ER+Hgd6InsGzX3LPESc/OAGQoYNk/1OfKM70HcLD8BTqQ0T56qELRxdmjTD15+G3D1GoJwxzUyXMQGBJIorKWtnB4uD7fyxsLXvQClhnPhzRpBhjx3p/sjzw20+h318KoVrRbLwcHhQ1yN+5EdYTA1CCjI5Igl3uc/NM8//2U00MwLnssN6TqYKT4vMwHJUjUzQ1v/bxf34KBG+jMKIF9Syk2ApQ8ZU00imxjSENVE9cfBC1/+czTUpgwu8kkyak8XbsfA0YHs25+1Jszwgh3oYoH6NYuuBLIfHkRMLy2IQ4F14Qwwjfe1X3iXOXWvEUuITr+g+qosXO6JJiOj+9YXS+JOKFzaGuwBZF4H25O3XF9KQUopGIGXNdLslWePn0AiJCVuZRXSHah+wSTl1Cmj+rufSzQ+Dg1QkYeE8HreMDVzHuVYAui1hc5ZFTD0hpu6kFPJxaKBTZAyt3nrKGYqoFLSozgoJdF/30mWrkhGGoYra8DH7If3KNZGNvUUxhyJdWqDWzS7IhXME3wuYMQivyL6aUK3Iq7rjR2s7E7EwLjpPdaeVJPrymRrroF4UpZMLMkTF7JM+t2DEqs1z008Tzya3roiXJRZvfQqU7F9GUB5A4GHQEjASAhAt031W/VmxBNBLLcIDggAghy+b8gXE4b3QWHKKs6Rn9LIN8BpdZc/6lddIFXwvAUk/cGB5Tadlnt6BVuZiGP6BEGqUGUXZ9egghfQHNeInSpYGaTz794SQoXLSSQeKLuK1RlfDRSpxocAVlqWwd+RuGz4UWi36HNrE84H9Hk+TNudMxay+MZNUuP1S9dz8/NoCRGahdW5VfnkOYSR8mZB0ucBipSr4hsxesiLq6xz3MGV7bT81dQFTCZaT0mcqmF4AVj0QRkrUAdhyslR9FubTikOX8KIHeDlFQOkJUsop2+kTQttZX9JERjpCnbQ6njP5J3FFiFakJnMyQbJlFYtqU8x3iUIehtb54rqcW8smQT4QLfTirD53Sys3zTZ8RHiFgR6Gz0yFf/uySBkZ818KBGUvk5w59dH9JUEGs1XZUrETOEgAY5xkzGfEZe/tEuX1IbH+4TKPCRQAOb3R502fALrzM65UY2fKgOLhF9sEwqEdOCm4iakvrNGNyTbAAohtWt/Jre/pI7MOPCkiAKJ05eiw9CruGO06cWXqdhOQqv98HsZv/CNTTX8bRqJndhKQyRihtqIo+RurwF1PELRHJNGLRAKrMqGzfnM+EHUeVxhJnllgwJqZhlIGrYJUf/waCftvF8O1oRz1sPmJP79kQPw5VBmVnhjUsKDvo+AfRsRPLxVqf3hNUmZ2+kFKuetdgqexdMCheBcj0MHxM/xe3dDHvRHoR5g6StJfNrx1BoZ45uS5jCY/k0x7hEtWU0+OcGqLfTDvpSt3epSo0/8+P2x42vfuo8Unlk9avCkGJUYmq1vuJjVwQM73kOTLPh50S4SQMq9h1rrsI1EoXKH1qLiyDreYJSCAEp4DxGjAcz3Gl7UbKgXNjY8tIjNiJEMcv4SA0FFfkjnO8my8mqIURW9UT11OUPo9pdMGIkCHxRnIbyDZ5kZ8ZwkMEHQ7bpQmZ1sN5bGUDDP7OjNHV49WiSj08YoYOM+JgAco9fUECZh5uzQOoGYIyEDMTxtEh0TmfFTt11M8+qM+XnpupOXiSz2358M3ZuD66AfV6fm7a2l3HnNZHjPlJp84s4UUzeYoqtKPP5S3u/yES85qrWZ88IgHO2hotXD9jFkEaIKizkTxnZqTTBPaTgDomOrmzpVwapNfqP9F7dn3G/Av9fM8Hw2L/uU+fOoQzVAaJMBDsdXaJcDYGWc6aMD+nb/bS/x1TkMRUIqyn/yXtdam5v2DuHfjMrgj1WsbS3xg/nz435mfxwBwgEeiQ+kdV1fxoEs8kcq5UPzsnyo4HFrEy58OlZqaPlsLdkOyU2NPXe0utxJlxsMSNOGyPGqWs8X5uNBoxUmOlxvSheXEuY+1gcBTiGDooY3YgrYePSyUAhx+cxo3tjN67hnYYP82zhioMXXeeE9NQJgGr4qdWqvcljeljPCMpEoqlbVrdckLf3yyTiJ49OPNhvwUbiA7GtfdcxgkgqaLyzxZzl5PXKyApro+v2IYl/EAQic0pstmbBBNUjc8c57KnxFtJyijECKaZi8ocIs5qos+MnuEQpjcQe7uQcMfZ4bmdN4MhLIJY2f2XKrZvbEYCco1NgrkNkgRB2FENOowavEvzBSn0oscKT4krN0pq9WRkAQj3wtE6YYs1QORlQLFHSElu9R6QhOW0NYkCSNBgaW0QDa9niF3RRNMgGJbOALk7Gc/+PYuKcsZ4BHPMpgsxB1Y0VUUrLC0PVNa+4yv3V9a8U/b381lzI2TMRgN+flVV6adXAfqXXw3G6W2wnl9VU3sff4tXJJWjggLEaqgrjGPo3WkmJE5iFYy+43RANNvaGvqeF1hey90HK4PvSFZW88VlDR1y2dtpp2oq65SFo+tc9tMnTgSi7FMeM+YGVJrGbAqicf8lntb7y8VNyogt6ZEQi0W2ElDROkKNoWvDr3sKJJsTgAL7XuncwGjZHouYht9/U3lL/G89YA6750KikHiOL4gKKHEN46SfI5E5d3ouUE//EkMi+nS78QBQze4Y7Xo1QhZsfiJmZiJIrME+i7nTDF3+H05g3QyFYNs+f6nHJxRi5LwKhQJDV63Nzmr30kqFOe52St+JGodhKdiBlow5c+cIk6U+66HzkdgJ0GNwrS+z+GU5wuUbY4ghI+bkPJFLJ2QlKmJ4bl46hNvHRY8eP0DMNR967pTwXpjgydlk6taYPxGFrz6bFndh63DdSA8px2d1DNdTYp+BTxePYgEuBVZ0rgWw2mGDBQNXsfzk4tVPT3MXi+hkYJp1NgPw8QAdE1shPe3LlEsYE0kn7CRrDJ8ikWfXpnk+IxkKjKks/a4TkxLvpye3AuUQIjgnTy7TQ0dobK8QU0BUIR/us5aVv2R+aiGXjSOnZZRE8hGpXMPl0WJi0ZAndTXvwO7DbczoEQlDxMzCIE+fJE5EFMpPbpFYIBmkZUnlgfp3fHBfGxkx17YhahVikzm2WNVKq/eTgCzGER+dbS6T8Mkx+aScLhOfoVgu/UIMtfCLpu9pUu4NVnVJc+e9xDkQICrn7/5QLhOHTY8/latzbUvFFFMlG4JULkYSaRg3GHOdBD76aacEeyE4eDBlDEQReZ8cAV+1GGcn9ZFRwm+SmdoTaKnoxyiJTF3EIaHc+/KuHluECD54ro+Mi9xsLuyAuK8dQGeyMItbd5i0RjAs8igkdmU6MExvTyGq7hQplZ3pQKA4XLeWB6Q4tBnpNRN9hJ6r/O/IHFXWh8A7nHwX6QgCLGHH6qizDz9yADXpdo5RVIeXxipk+P4KEbILX7+dhIKcoFD7Cv/NbLe5EzKmRgs2Bqk8I3pRRu7JPhwHsbs9PXYShrRdBXZ1nUOgrydzFAb2Mv7uGXDeByfhA9EdAv3RC5OYYvg/OfqsCEpH6SfPcxfrcA+D0H70t1DMHsnt2vy3UNzxD3NmQGjAzEwRn6B99u//ojnz0ff2jP0DVGNcWMC+91+ioJRYvZR0wuXHaFJdGywz9UsFMlaPLIEpZB8lt4OlyFg+QTc+6dsHMeYUASfwsGYXJ7FMEHJwxB5HaERiomzUp5TduUyGSI6TEsuYDZkL20iLz9Uu5U777FJFQ4hMu8wSw0/cP4G0BPwZ2THOhtnPW7a+bee+HkqxY0X8WkzlUFSBitx6UUoRzIhiXS6XlEhRRJKtVjajxDWV7HLGEZqKtR5FkkXpMT0jZY5hEJjdkJAwbASnhIGr2MUC65VF1+YeVPI3a1yesl/p0UGBxQc9voS8XNFRaLRdUzMzC+b2mbIibI8Rm04ba5unqHexNYIH6B0jfj0/ljE7oz7JEgId5MmysiPo20dW5z5JchK1omposdM23l4MqMhFDgfFFl3uoBJ4elmPbF5v0+Ma0lfQlTzdJMlRBcUBD2XXaNdEeSB31YMGzcyleblkpEagqOJkJeblYv5gXqF12EUjxxZhxtQISaPA+tJ/76Aymi1vmImomV3U4y8kiUkhZwYuFVHI/YzRHdHPsjQ5dH+Qov8rwRyufxKotrRGzDJS5I10KX/m9CiJPYFCaY0ZguJVxO/Y1WK5vkSA8wey87LKv0NSfm9MsvBcF1xZ6TmocCtrKn2072ZkiyNaBmP6+bIBCyMniadHkskYTu9svLQD+Bk4xR4DaXcvI1ZKn1gbfcK4SAZQI7EmsXkyKA1Fg6rIVmJjiILEwABYqXGScDw34DREVAJJ/JfWqDfY0/rFGyRZwM+xCXclZ1lROeYW2SrXT6BilngnM9MtuQRI4rYuosQKkqhldu/63AXGGZxXZznpzYmzZtuAM7Zm9nWZXeu2W9t6v96b0buO2DoEW+f1LHYZjY7Yp8G4NJuG2wNfEPF58BJvx1WVcSjqtPNSuaw8OqJ+5NfRPemNk+hHORPwlvC1XKgl5aBTDrovkAVHKWXEF/SdcwSmjCHf9VtRVr3nBSCFlYtil4/lZ6aRnnFu0ThjC5EjAbPGjrjllSlOT4NBSrTyGyVvdN6LoWAC8dLm2rx1eQZWyTuCy4GJ5nF2oCeIfs1ytdCE1BemtSNJ5TTnu8kM64cTZlLcNGK02TASrG6aoWEjM0AyNswox/sIZNnLosHZhDk+JkK4Cp8mdlEVRoTOe3ZXnJqYlzw7Jm4Qoh0HtedHkLBaOjSHooj7mSt4bP3Eyp19YsPXsDlgF2D5IIDsFXtwqTGjyyQpB35Dx4e8XXNbpYHqBr9fyqciRJrAwl/TUOXPbx5YkTOI1cHfUH9mf0qPpUuhpxrYI+ZYUswga5CkwUHDqt9Yh0ds3h7PTx7SA4Q/oeLAHnSNiR7YU1KDxvQMfRwM0qgIlN2fDEDcJkaV+vdkmfmJ1Yq9S/YTRakVwNgkk47uxaWxGDGW2BAdOaY/zfUp4gnZWTWRfzGVy5wANgbBK0q8OQE+wUZpeY3/nf+LFPVl0JOyW5YMJbmtCsl/wD+MF6ecL7nxfcWN72583aCV3H3a8rCppELroN89gaNQjSWnSipuPOh49LDhlWW+5uIgkT+0OpDLjPNZ+M6uhJAcldCv+HxI2WXxApagXEhoEFjOpt68q79qf9LY6nrW0fjVP/0aNorBFSRV5HqYv/Kh0a9VatznYfc7YjqNuRD8vQaHIJxFVwgnSgAenEzG9lTcAu0gu/IaiRPtI/i3uhfCGhlA29j+u6hDTcwZTVyw97skJKCgPR0cyWkwn0tpAxIdBpUc6aMXtwKOrOk8L+NM50N6/wKJn+IIh1PtQ7YmRBiLBXaMXhoJpFkV/6kAJ0BLOiKkiNZKBA7W2F8pQ52IwrYQ7BF54SRDM9mGYrn7VKbkhnLt2uehVEeJTa40IYcRGSbR+HVSs1tkLhKWCSdZJ3MkKb+dmPzzZOTXi8i0OUMv3AKxIyu7JeOfBbXqKvBZqF1CwryBy1xmgl4oN6lQnGRPPTEgCkFUNa+tsXm052FzbAPyAF8n+CYq5yQ4W+k9A2KBVXXAw5NKNk7Tq3MlTAjzIrDx1gvx3l513FP5zZc+SdMVpB+sbgeP5ZNrIsMH/QK88q0+OEksNoxGkTl9fQCVhYnHHOqGqw178YjtD7e95wQugEb/pE/s0qyPm4PlOJXCd7OIP4Ln6MRZkYL0qpW9Bo9Bo8tpkuiUGBEyqpJok61hPd5nLGZZKSkuRpsv8/Pxn6YJxuwWknemwuKWKkJTLp1gV+/nmjCMOGEZkxAQoSH5Qq6AFK3B5BiCe/eJyENv3MPiKVGuJVS2h0JCbLfKBdM+ERwCosAOVACj+AcNazJ/ANEEckEIToMYIYBCaHRtkhq8akl1EZL7Le0PFB1hRbsifkMR/eL851IRkK+zjPTAjLtw2y8uiTayjnj80Bjf/dd/4UPhLfn4Pz99G+gdhKzG9lEGXZjcVyeITTJJ4lpImyAPs4F3SsWE/WN0VXT/xEPAOr6XLbwIMCVO2hOzdpaIWdFDYLZoasipMBpG5PrOTH55rrS8ylceCPrKq2voZ73fV17r9/Pn4m8d6yT+l5AMrR5XnTlDYtkk4svh7HJphN8oL0ViDxAnFCNyBamvP6mfj+STiGoDJ1P9QPvwo2txLlduE7E/fIxql5DIq5vY79X85IbKEgQ55MJOt6THFkkk1eMHufSOcQSvW0QEcQ9c0iMmAUJiFS0nbI4UzdmdcsT0IVIrewaK93pIu9fWeL/DYVlGVDwOcCb3+HOBTUWRuPI2SW8cKsxpN7DxiSjS1IxeXIvx+1uoP59JoFD2xDYbZgcc4R0ZDK0UIm7zfYRaOlnqUe7qkpN5bd7YuYR2aq/TONjV557TThDQSbfIY0V85OixGZ0udBsI+AI1TnyMz4hsgdHhojY+gCjY+/Hrcq2YPHuAQcl0cV4YxbHzWYfb0C2qmXNY8ALH9xTmqfzcdgb0+Ilr+fyUpDlzNQzFGS1yacyzvJVO+J0REe7uL3wmabdEyUIMMufc6nxLxE6COIquZQfdcWVAdZ1nTriYJlDlVIx704blk73g21xOSEpJFElao3Osrgzbtke52ILWFB1XmB8YXawjgvmVw53bWMbqLdF/iZILqkvlEa/qiHA2DKW5cnSrMUn4QNdRsxPwWocLxkBPMXG88f2NL27fuP+09R5qM9BSH7c3/7axtenu48dfl5Zp3934prFNa33c1Nyu3dGaHt+r/O+nzW3fftb8sPlex+O29x8+LC35X80Pm96lzXn0uKnxYUkZ9fa4TSvFdy30jf82/fiVdFH5sLn1q44H9KS8vEwefd7yRWVb86PH3zSX0pct97XSjsdP/qOltfLLL6nb3979uP0eZtHR9q32HY8vjT/+prm14/ct7R3Nrc1tpSVfN3/b9PjPrUAPr3x9W/teu9fYce+BVtpMXX1/45UmNMvWpw8f3qa9+L6wFY+fNLc6O9HS2tLxp8a7/4q5FE/yQ2Am7eZNrePbJ82P72uvvKvkXf0E26PduXOHqKYao6TsjY3tHcGyv2ru+Phh8yNa9Qff/q6ptMS755hW0dHdvtHW3PG0rRWrwlk8UucntctVX6UlBAQ4skeVLU3UwNstHrd3fPuwufJee/ufmv/SgRZPHre3YO4N91v+0tx0m+bf4L/9sPl+B/1oQ2UO+nn3cUfH40f0y59bmjoeNEBivf2gmV/y7//zbktrU/NfGoKB6rrq+iq/nz5pvPf1V22Pn7Y2NbR9dbex9P/v7lu72yiyRb/nV7TNwi3hlqy3bTmKV2IIsG4SOIS5Z8D4eLWklqykLQl1+yHirBUYIAmvwMDwSs4A58AQmAthGGYCSQhr3ftPZpDtfJrzE+5+VFVXSy0/Qubede+HOOqqXbt2Ve3atWtX7V0FK29lrVRyKhOfqTa8tmt3izXXWZ+x3Ua9mWj4zrJXrEATnM7MqRXPb9S6iUoLPpu+TG7b1WqjWS/mM+11I41/Mrn2OhC3nvAaz2FOudWpOp0EpMws2516owkkQ6uxu2wYoFXnv0GL5dAbGxuGafsgCwRIuX7STwGAPoTH7faROkKeOctAlZXOSey3WARzPOz4J33bH+CJ2SgomIxFHeuxVuUJew0xcxXAf/QjqW5YxYliQWzV8Q83uwDORD7o+DCBAUdMobIANs7A2ORj3Q5yDBebFT+SLhBh4nMuAu0yioUzbrdTFGUsz3EfrRYZfFaUalSL5lLL7S5W7LZpeSvlI24VgEzTordcgNmdommv+C3Twjdr9W9vqbX2hGO7MNo12/UcTmit+I5X9Dsr/H1ypaxnA3b5ueI5TzjEO/Tpll1G7sF4gzbhVWzXKaYtf72Ysvwu/Gks1x87XRwZidHoAvvb/ooHA2S2TptjY5zYOv2rjhtHUPi/qKVtbECTIBnHq6gjgAy3ZSM3mla7UTlNRDBJ+Dnnwh8PasePJ9d96JmzmlCGuf+vdtM/6tp1L+b5cRbKXumk3wGMMUgaG/P8JNtI40iEmv1nlooTsMVm9w4+gdoQMUH5A50Vbl4XZ1NJfF8h5sWtKpViS7sAZNerfsBlBvzqHQ3wq3d6//GbPsCzM7porTNLw0+netiPNauWahWMbGl+YaZRi400qxsb8Cd5eg3+BwBuEUKIKer5jzgdB8EPxA53OjYwmkf/Q48k9aOj+GxfQnF+IZ6EZeohu7IUk2TFbA+mgaDD9k7K/qVk0atAF1HE7QKgePwMgTdL8JEEOdUAoXrGjM+nFpJQfBkEMZSxm2NjdnME2GjzvY/NuKA82V7xliAvPgMLDyCfnzfZ4GBaJrp6mwvWvMn2DEhhOx2lsXGDoEhPoEQ2dSDg5bdVGtk9CPDNN8yFhcE2d2rQ4IHem+/UoAEL2G/iZ3SPdVR/eR3ZXR3RWVZzueR1hnbJSHN5YwNAZJ/I1Yp6cw1LLuOiHaMzQIpJ/Yz3wDyoP7GF2Py/gaITXxiPz9P/EzwwI0CMjsVtVf61ZK/Np1W1lLzU8EvaGCIUzBk5JF5r2dE4ohk/I9gO4ZK0bD2G4xmHwUykoVxTJRImSp45yxRBVXFgVx5n6Mf0wnhzGbLOin86R4enx+ON5hG7Wnc8nhzWGsx/0dPlEsp0wI5pyaWxsQkpWjdqnRashJ1Wc8Ne6Thuw95YAxKglTDRNlr26UUflCQxJ6ELGtV4vDxeMtFnWUNZBZQdp7pYaa10/I1qx663mouVht/d8JqttUVQAPxdcSwDjqrdOb3Ytl274myU3VYLMEIvu86Gv9ZwUe5DpucNRSWmuFfqZ04SdrtNb9JCWQktpWYaBxGTVD9R+5SzPJjkPuqifdN8bCw022GyHwAKJzb/jC7uwHwfFhc2Nr+/tv3lxeCjd/MGf0yoYrM4nV8xi6SlX31ewPJZchTsmxcBFhV7mb1x5/x5+MbARN+8FYb9w3mAxb3A5y9K2Mvne2+9P4iXvecRM+zdogHeNosoU76B7i+DnniaVWLojUiJLfpTDNpbn4lBe3bYkNGVBx4s+hkaplMwTKcOPqsG6RQOUuQ4iBF71ps/xeMFw8IkvH3FnGG6z56Vk6scmlp08AH6zyP+MqjXoDT/U9Szcv1Ea20nzRDaRTCD+gUmsn5xZtlLkjZSQj1nhr8go6QBiVQkgDDAQuKAUmFE4K/ZDdgonNELUNIMbw9w1gLFIVWDOkdITVDxHiufAojjhx9fPHb4qYeeOJmsgeQLZOW6EpXrydNQI9QEhUAUYqODUrAKzIQ2lZh14rEHH0J8Lujt0RhdHaNSgk8Ajj6d9mirc8zuAhomf2ysXysmJc1gXAIT6KwCE29ThzesUWU6SMsVbZN0wE/e0mILYQQE1rgEB/QiCdCIJthu5YkgHViLmzKH6ajkciMsCSDppv+lbkucJ4goiv+tDpZ+ApRk3NlaMG3oB7Me1ZoUkPGgG0PpTKBEo3Jlgpb9aBWzFeSs+pls2/4SEDcvRtxbrT8OajdCz3MXjUgeh6koc3m1NA9WnZp36GAHtGbbfRj/g12dAf0/Cl100rEfHjUq66XRfOp++NEVPzql0UL+fjRowtQzWrWa5/ilUczBBNggui0AuS/tZKdyk6MTfXC4N+2HTGVSmTJCToQpOXTQbTQdu9NP2THYgANp62mutiv+X89I9F35azciq/lKfro8QGQ+0w9Yydm1qdReWlPOTduFKWpNmHq0BmF349rXPw4dmFQG9HQKaKe/tKkn/KMG7+qBqkIykx81YAa7pdGVjhu7T4xSHGqLwloHyjqt005plLb7mUzKyqRSVjqfgk1/ajo+KvITorZUMl0Y5U7nzuW+TedU34quzWHz+sEyU31gmakosFymDwwSdDBsYpfBEYw+M7LxOmA+FQLMp4YBToYxTvZjnKhH9h5NLGC44+m0lc4ac+kpq2DkMlbeKGSsSWNuMm9NGVMZK502pgBiypibyluZjDFVsDLTxlTOyuYhKWvlMgiVmzQmp6xcAcpBEuDI4d983srljLncJH5kp/AjmyaoDBSZMtI5TEpnrCxUOG1l08YkVsEUPd3PCzQv1KgCL+YruUJmcnCY80MYJmhyhpqcwYbmc9DuyWkrnYLmpDB9chJ4CHsB/s7l8la6YGQK+MHFFF3MdVnolVzOyuQzwHX5jEZfEzSd3SiZxvbOpbOIHispGNksJSFaqHfKyqaMNHX5HHRLBoYEqjKoWJiQ6YKVR/qQ+bOpfZIBqKHz57giGCL8yyMM5ORSRiaH45zOW1mmA8YrnbKyOYMLhinJQztgsCexQ7L77ZA8tBj4o5DH2oEH4QPGIwejNZlDzoEM+AtQuf4OyAA3pYGBC9QDub3V67huow3aDq4Dk6nkNC8EmWyyACsBpGXoBySlk0o23ZepFApTOY0RC7ZdqGQGGTEzjBMrjU7F5VoL6WSGa80W8FcH68oFlWXtbHZySqtsslrN1WoRlU3t1rfAU+mccQzGJp0xjuXS9IUMDo2DH9P0DfMBc6GH0xiU/HiWJv8xYIdMCsGQP3P0A9lRkkldHJbH0ymrgMOE0yIfIYyxjSINZRlsPqEgWm93awbPzH8pwDSdNnDQLBwv41+AQTKTBszhzPQOZBWwYfBvasrCaxFRhO2BV6amk1OCVzLJlOSV7CCvTNVydnZSGz4nW0kXIoYvi7Jar2I6hbxHVUwhY3IVaVlFVlWRdwpTBa2Z9007lXy1MIQddd4LWgG8lyXeyyAPRnXefQVgcaccIW3zQ9dnv2M3PdidLZdG6adrgzqaT8IUnk5iz7faNhoFEEshP6pIAzKyQ8moTpfzhcqwxikmSVmJrHEslZy0UvCfBb8T/PG0cTyR5URIADbm35gbCBQ5SoDRx0MLpbskSDJgWsJuVpZQJVpuVKsuUFhrNX08FXBCnXhfLetMVkDvOHFwAoup9Zj2xKyK497KO901479cbyIWRzEOMw8ZPDsltSe5qdOqdOx7ViWsSgWe67j2DKsRJrfTuZfNhEUIlibgwR2aWV1p1h3cdd+jajMoIC3s3FxO1soVBgcNeJQSUECHHbA9wW3qEw8dPnb8ZIQZdFnYk9q0ueksJ+GHtHwaZjy5bLcD6LYwGZdLbQljAR1ij2mXYf84Dinjsbbd8Zyjbsv2Y5CaXog/AJ1VyOTjSb91FE/fYpk47EGTp1qNJtUTIXdbbrfeahptAPG90qg5DpSNm7JPzHGgFXYHmCInKaWVq0GSJuYCqV+1vSUbrTsozpB15AJ2VpsewVmN6MCHHnz4oYj+c6Q5rrSn/beDO+yzcau8V/D0grTIjtgbGyPlkJkYmg8g2QU5q2ZNZlBkzxQocqAHk25oFhUUTHcBhbkZUNvSuVQ/FM8XiW06TzAR2CSLaxhRA5tSCEV6DjV4uUPKQcbgaKtthTluJ9dxBLv0EbOT3QjeQQDcdZjjZQFNH7HyUOiAR0JME9JjIjgEl/kIDpHWA2HyO1TKCD7oPA68qnJDk6dR5dnTrO5t8BtopZFzq1mdRXviOk8v+BXVznjRNHFWCWvUkVbLdexmaJYh7UBiPGq20RgE0w3hgvnWtxzWatV8LkKdmBqqXenJSFBY6zorTm9XT6JJM21MGMdhSYUOXI+lyWRE553xoLVZaQDz7boz53ryCgB0eYLSDLfsJvAqMApEPjyFj5hEZRwqGRjj3pg1TOO5VmvZqZp4QiwPktuNpveIMquFBrJZFYO97Pi2MAP+6tHF4w89eXieDgMW9GN0kCQd/wSAIXTSa5KxrZpsSgH6P6/T+ZI4vvZOrpQBdgRPD72Vskw9bqMBMzYyQkiWlcFO8J9xEBqTIpNejFHwQiBPmKUltM0dRUjcNjQduMJtcy9xWpz6QFY7t9IpxYRVjcyRwgQI3MmnHhbU5rglaTAcGwvMhAFMq/mEXwqmjDx04lw6dYoH8gw78+jhuScX5x47hr1ZQ0O50ItMq1z3Sv1nTGxnpGMmRrNYdqtzTagScZ381ZHFI8cePClGZmwsIlGeBswOzyumAtyP44SQiwSe2I+NiSrjszCVyiu+D+sWmuVLo/wxKi9iEYcCayUAftSo2r6dWIafCbyxg3OO6sRJ5zd8F4qz2yA7crHb4N/PvWmOO14Fu68Jkk3Eg/nNVcMcF1SMm/QEKQfpUIGt6bGbrXdu9m6+MipvaWlFDk4wqTAbUYrIM4jQNTJJPUggYslZ01i2T7U6IOjN+HgMxxmSWs0EjbVIJS6CZBgmlQI8AynAK5xCfImt5g5pN8J9QRd5SqN0U4eSQQreT9d36KuLX6rHQp0zesg8AItC3ZuNbEcCcgBkHP7DDqBbZUjQgXE5zAfGowtWW76iS7v/IxaXGeogmHizJl8jgr1He13eI+IPsQcpJqemZrgXgFp5s21IrSDGkFzZpf/10duvc1FsMsuZuGrIAfUL1y2xBkjpRgN0pLWOEk6cyUqb/xmyswvLOoiRYEbTcVIgBAAyhGaAZJDEnXJrXXUU2XKL902XnZQ9NYNM+PbrBj7y/OPb6Gnx1X9SNM838E4nj6KsukmtKh8yMBj4Rx/h7Uf1Shcdjvzj1odcYvjJiY6L74ULl9wr36Af9ZWX4XPzwrs/f//K5rs/4INmr17EZ8Fe/13vdQwLyh7L/EIEOgFcem3ztfMTGITl0nX220NXYXrCgqfj5v/4BMNRUjgodXMRhwJ3Crx8rLVP2MuOOoEYqjCsl/SDJl1nCM74mxE6w/psLKavTeuBAAwlwaIEHbQOXVPk8kSd4/nq6AR+yyUhk1sqxYRHxgbH9N7AM9wLP4jzWPiXXEZGEnhqyz6yByYvtVY6Hi68McIzm8kVcdXCZWjrxh9AgMVo0ae5FFMFJiR0EsCTqXh8AgqRjPsCOIGmA2abGBvh0yu9l25tXX0VpgV6F7z3GUZ2fvlyOrWEE4zcIM/d3P76EwPZReAfN5eAIUxc+SQdWp7R+wafBaN7SXvidjV9D5FnO8YJIq5hDgJORU4GqsVEmkW2lZMKRmBnLjZ5rvD75GYc24S3mg+W++ZYreakpjIzo0MmkhIRMcGDUo/NCEEZxlaulVNThRllaShOkwgbPXTn3DtbNy9x5DU1ByVKoXXiM1BEaUjAyh56k6Y7t2r7xx97L12nsAccoF50FSJVXDVOP0HBkzTPmsQFEohyRNUw3FQzDi+L2H/8eIUf2lHUYpk1WPtDchN//O0Sxc2giMmfAL9jQEwKXiDoGuhzJdfMceR57mkY6LCxZWxsBKus2M2jbhc/+i417nj2y+YaWDrZ7aF/zKedaQfq/9uHH5OPwRUR34BDMEzc+c/fw2wQnk0ccWzr9o+Qgx6GFDl184O/wmfv1g0KXf0Wvvn8/kd3PrzCXjZbH9zsfXtZ+FSI/tT6bFe1ByZIvSXXePqADfjooYH4D8AJvduBnqPzrgg99Mkfey99tn37bYxz/8nLfHNcKC+hVU/sKvjWJspZiQzXtZCuFyxyCyiPhuVpJ8J8yxbw4hk4VyCVcZBnMiUsrstKXJeD43hxpVScyONRN0oivtWNV6hHgpqEUi9KxPUPsY7TfdmG1350uU5pQdnZ4Dcu5cWgL2b1JV7bASGeJ1Gp6sMTjAj6WdIkgx8B9mY8GnuzH/kjtNWJJhHaFY1liTIUHmCkObr/HbQaKKQ7G4/NLR4+9ujhk/Mqi/Zl6kvf6kDFR/H6LvKIQBl9K/443uw7TGQepRVyxxs2fdCxgQvP7/31znvfidvOlmhMMPxi+7jGNcGmMKboZFaQV46NESSjVavJblmyvRM+tJJLBX0DxSAL5MwJVEUhLciT6zVeXj6B1aGK3ya4JxvLzs60xwNiqeyIIptrZGLgN0pDdXOae48+Tdq7DmbSVWosyGRJIsu250ArftWh/aw+9rA7hIxH6b6RF7TOurdUxDVJ4Co6Ynqro69lYS5D73Y1S0KqMYfpaekNRxq0T0XMEbvZdDqBZh+SeoJYueMVXjLu0TKpaJWYzPfcRsWJpeW+YcOUPe8etdHrRLUUZpsisAZZ0IHAxgA0BzUqUVGjHovMEGjZ7hGJtlEhQSOkDKfBKuIcK7uUAYt6OBOEB8mgmODHWXTxfO0D0BivbF/8VsCTEEGLUEi2yXvJfTJNYqQ9F+WpBuhCUCa6q4hYF1lkaumDWmKkdA1QdIPfqh7xm4+wWKTGHMCSe1pcoSxoG7IHZ01YomEOJ5o+7S2DdReFht+qk700gEbhUTSRFQfMD+IJPHpIdevy5d5L32OgqA+u0SNJ6Be8+f4t6FramiqE+vChFn3jZShn/O38i+jTBXs3M14UvcnflGWOh0pxIaE8KvPEARgHNZnvondOoJGCO0bsu4O+ASjVLwhXtbsAxLJhWMdA6ydw40F9guri5xfQ1Y3eTcQ3haF5Fy6xtDTS00V6AyOVL+anDT16DmgxqgOxZsmwgJO65m/vn6MrsCb/MKBWmYWgZriP9CWyTIv4Sb+zn/kVWtuVJoB41YfADqv4AG59Jooij6AxMyydorZQZcrWRgRNs4nGch11RU4FJIkm7DCkrUe1L+g8VBJprkvNPxhlLA1yCgujKAulA7USKcqjcKGVjqsyWUjOpxb68JYZbVlYnsyDQLjhdSo7FdQLGbbrDzSLQDtOzel0nE67BYK5i+b4hEwaNYSDDvSiXcfvVhNTSqNroH221nhFebzRnKs2x8YG02L+UsPDU3Ho+A6eLNOuvVyidPTeO+z7nUYZr3Q+YwqSnzFhQ/KMCf8JM/Yz5gZ+9J08zBCHNEuEqW13nKZPFzQbtVitLNcgPhRZL0GKt9So+bH4DMF7Q2q2AJBWJa5TQkMvN9cRc7kZP1NuRhYX4wg4muvxmR2AIus5e1bdUG4y1ZVqCZBoDYMv5RKKZjRhwan4pUo17H8KWJOS6eG7DTVQCT9e8YXronAeLD1jovvgMyYQQGwlFgnkL937XU0hnDK4r3rndWP7L5fY8Cu3bVGmRSxT79jVsPuxyiKRR3c+O61m/dAgdwJumaUtKFGe+cpkyt6LYWOF+qrlK5VBr0o650+nrOR0nGyHb1w0et8+j0+m0Sqh9qVKCOydgEnHnnIKkoBqwZmq1QYISOOdOCufs5JTU0yB0ij0PXF8PLJi0W1Ko5g1MfD1yy+xld4sBvoQ9Sei2wFNoGdo4APhwtQIgqIhSwpxrbbuUcbi4BCl4TfIPjk/rzlBmhy7OJZOx8lTq9Mqr7iQrAKpxvKcsdxAebLo2qcdyFaRuWNZztacbBAprqDfbb3xKqLOMITueoMV0JO+vUuf9j7+RIJ4DXfV6fCdGK6EXf5lvnQdgjwV6jsmCC87rkveQZgpY4jLTOWQhFi1wOAy329UHZSlWFbGGZd5ytkIy17GV6B7b1/d+uMHMl9zTEIIfLHrFX6kW0LQIweLfsfBdvOzqRhn4eO3JIDycoJ8DGf44jeI4MZXlC8vrZNt4IhNq612XKUbKAKTxYFowQBAYi2LlDV0JKF8/uWRE75EdePzmDkergY0uk9fjJP9LJBGe1HeymUfD51GtOmDOkaf/ga0lkZpYr5Ib8l9cE23C0lSQib2wCKzL0IUHWNjulUF9nRo2BlOHF5XCJ3viUlJ+wtSGhAA9WWZ0QzpdTPaQc5++i7qqDEw+mhnbGG56BQqqUI+EMxOYXpal4v3ZcqZVMohYfjuLYqwS+eLcskZNModoF3UPWA1fGDz0xfx3bjvX8Vo6cR5FPnw8nfbt2+nc5CbzfadgYY4LxBwYZao3AVL6P3LNwvN8QpdhgooxpT0wk6jKbtIGqb6tu57OZMjG4XkSNzd/985oaMwzde/xQM0bZXb9ZhCtyGKg4q7tCrLejg2QgLPivnE4r8++vBLAx+upgdRBxtBW54IYna1PAfLpyG0xNDghYy4alDUXQizj37YwaFJL5HuH8OgaMdp49IZmxhuQJ//NyB7YRz+TFhoAtm7oX2Hbghu61TsTvWRkAvYkJmNgDSzg/2flMe4Og3RSVErxr14UAjvDPC4yrgaeCtpZlSIWlJ+pJ46wGm1TCWjHWFhVI0h52NCmzX2oID9YnVNP8fpP1+T+ijdPB6gdYmWjBA2pd2H216pVVLTBREnJCEinGSjmt/ynYGDsEHq0qmAOHtqujCZoon11md0lMfRkV+63nsTn+bcuviFPC+LOLJystWC7QzS0a54u7VtV3LeeJ7IufINyKOtiz9QGO4dCMH7RQOE1EH/jKIkWC14f7fo2aU+P2Pp9ig8UcWSAoDy2DK2h+YIQaxJsYyUYl/Q4ST09NcXeC0MHZdiPby0/B1NbcGgiiuCMVhwlCjpW57lmQist3Pdius8SdFzglt0dJJJQUjQSnXpOi3HH9zY/s2PfNsBtmBhYNt1NVC+HiFBAwy/f37r63MiWViuTq0stx/ji8lDruGplbrVJifpVdtdcfTLQ7glHX43jS8hwX7cqUoZMk9la+PmghG6SnRwgqsIL9tBOJ0unZNJp1BxPsNuz2SkDNSmRGPZrjtFdC9D4xrWoUDRIA1YTX0c0BF6bqnR1tHPQi5qUppPtHSUxrwocYpotHUSeo4cOmiR/8TgVwm2X78oH2F44YfNrz69c/717Wu/E0+10fsDMsBYcZ+V4Gk6ne9/pmP7+fuvksmkZM0dLp2RZbAzOtR+4XY7dJNLc/EO8Yrb3adW57Kir87u3W7ydKRej9lov4N8VuDhlz9MyxuQrQNG6rpUgV0btqeHDjaa7RVfkFpZciqnSV3jqsmI36GL/6NMa+AJgBfuEDxgbIOfkTg4wZj3VwndhNcroYSISvAq0PVrWiWxWJ9DwsZGnyvIrKBD7ol6r95GxZGuPWCcdLpdsvn+7a1Pb+AthBd+wACNt3+gWKCkWp/AO5DhrSeU2/z4vAiTF75AqV+EJKP77s2nnUnQeNxGRjWdSFBN53su/a3vb6xoF8U1Sqf7XqfeC22gRum04W3fCNrk69xiwEMk/HzrG3yMg17b/vnm+9vf/dD76Y/qzW2+8zK6J04EjUyQIh38I0jhB737umnvkxKnoJp7ZTdRwSWKVH7JPnScIt5hvPZy78YfMJAjr08XXt5CNeAC39gTxy90aQ84AS9Siau0FCmSFiS1k5Ah2dLtdaMAi/DgZSiY+sGKqUuA/TSv75yubrt62+5c/A4tukzklNG79TGbQPWzuc2rX/Z+eEk8enHpmlD4xVMut3uv/B62ZHde+MOeG3b3JoE3LhpTONuEfXbAGrCzLATGJpF/kFfo/mzUDUZl6AItRXIBsPC5j7jZ+FD3uYsYORMUpT+9wO+i4nhJ/YIUPKolrBxSCKIEpFQc2Gmsdez2TGvV6dTc1lpxqVGtOs0ZcslTiexH2fBAY1tnn4hiLnW/3EjvdkXV3LzyJVNsDtV++3phta8P4JtsXUJl6CtljktvCVy/9HKUrlgikWg0VxNe0RxHh4xxc0Y5VBYDf0pzHOa5vz5uttct/t3F33GD3Cs4m36Oo0IzLnQkeSdbajJjY0r3QY0Yz8v6mghJYVopgQ7KdjkWEwdvqgKoe4I1YJI43upAXZA0aqw2nDVQi0ujKSNlYDh94YvX7jie01l1Dntt4JQnUNUXbjHASsqfRl/qIXHoyKF/CRYkP5OIS9tDij1X8d3RvYuU5zSRgsdCpdFGU80RloIgDv928TN0hflf7+kSMeoaM6yW/7j16v4l2yAZoD8Eh+m3vuh9cwlRv34vUHe8ADU+fPDj19ufv7z9+W9JJF2LtEpqv5AzZZzD2SEjVzlNM/pN2mBeuPzzj1e2z73Uu/Qu6ilXP+ndutS7/i324JvX5PNGoIWQMiNCUdP13e1rN7HMt7e3Pvl664PbGAn/2ju9f3+TFJfXei+/vv3T76FgHt/h+fj8nf94/865c73zNyhE+ocHyx0hq/SpgaQlYA8k97GiLbAegXTR77uj+vP9b5gCY/1+y+jeb4AmPih3eLKQpSccjarRxHur/x3mSrvV8WPCI2q1XVruO+fkILssnMy4BWvaDiAkh4Sf2shqm6In1pXPo6rdbrfd7kmElRV3SqttPKs+gqsQLGdzLgaHeQLwx+LWWqmTJGm8sZEtpKwl+GRfjI2NTCojLhI2mr8urSXWHpBiy4KUp0pLiSWVMnOAJF6JPdNgmqcs5aSGxS3Kxqs8JA2HwT1FcF2Eg8aJs17P8R/vtNpOx+/GTCF/TSuWntDc4CK94EJYAsd38+4EtcnYiOMxRjFUVK8jkPCQUzQcKqHEUKbA9oMdu14SYUGPw3pYFR/eeilleV3408JfLfwFIq+y9KD8cbKU1ka2DaMK7FRZtyqwZWO0FERMxzoDWCvrM4C20p0BvNS+GcBNjZvR2JRKSWzEVIQy5EVbRWQJb92qIr6E12Xu4wrHxtgnwS57sep6/FBhYyP47sJ3PC4oIyqxJH9TvDJgltb6eHV9hhmi1R2vdmd05p0JxW1uP9SsMrGWX/ejCNb6OUylJrXGxqDw2NgI/OWIzJ4fC+4a4AJixodmo+ZgxvcwqYSX5HoJFJr1RCeJ3lkJngATMTHd1MyJPwDraMC10t+v3cXSXSiNoZ54VmBhnpw7lQ4EW8k8AyKwONp01ha9dssftYxmcRQfnWM1zzLWQY9po+Os0cVfXfzlFlkxgK0ZqkJnhamlvbqDbJLClS9qtFfj7dUkqn9zHLu5FNAkrp63k6Ba94X7Xm7B1ogDfus+5IDQSfLCBFvFFPoFJGEiQN/vNIQ7wIhxFNPJAQgcul9b8tdTcXb0GUojXmIJ08hz6S5QrbT7ECGbR+CxZHt2Q+g6dog4KSh4Xgwt67dWKkueT+GTQw781PuU63hjY+qnsNTCgKB3t15FaMoLcUZiYakLLBggw7ixopmJIDG9oLV9APKpKMinYHuQFlWdLAULkrqRtDP96XvGUNAPkqUG2xjZHFojzlpnMGJqY9Wh0Nc7D9Eg6+1hhMbGeBwOpSR4xW5WHNcugwBxkqC8Y00POjV7xVXiq1n95w8bk0UiiwatpK3oSkPIJvPWeIyH94FYszrBpeIh7/4g4AfiOQgrcCpDywzjTc/wipMSq00KFpfQWhNwC/Gy1o/RTIODLeb83sd6L10f4geaUTszhIPXbPr5YUQRsLHRT/3BTFwqGZKiJbtZd6pPBu0Np4iCsNzvhBdlMwhVIb9CCMJdMyxPl3EHhjZ6bclx3L4WD2Phmo3LVMlJVh3Xt586mJpNJzPFVHIqtyeWkyAPMJ57zG8Ro6ypO9WOvaYe6sDWHUFHnoEFOLlUTpRb1S5sHgjqZAVvGwv4WfEDaOq0XPfJVtsoGikVZRUAHzmy+OThI32es0YM9N8zRhD1le5RiJcTZgz2xRIlteAMh/ENBXT0UG8skHcIvazAT1HQOfWTx48ZpYEXWHATRd6qhIV859v4XIWj3L+j3m1ZcuhiZv/hMt3J1O6t+2QnPKTjl29Rb1+83fvmnd7t672XvqE3gm680/vTC/pTpHQM9/a7A5Cb770EG1t63vQrfWu4074ciFsP7DXYbFxKBKnyk4+ErvzO4Lde+i9RRHSDDwo3dZAaT/18h4cz8viIy2LBWN8wU+QPPNBRriCmIvN0aRSLYAlMPsQfPj0sGOFUr6VH0I7Myyjk4EDV4XDOQAJwaxLfgdoFWa0FOu6uQ4BQicAyEur3zXf+amz/5brR++Gv2P/GsAGQ7QQZIMiOD+z6xTIKWvBuc3eGbsQIyLExNZMPGam4QKDN4ZLMDwmMWquy4uER7mNNoAKWyUdlJJZmtS8c846RdZrsb8k7qGY1tBtcbR+NakjYiGF0EAhBZ/HvsD2S5scZgxLCfZOjzxi4vJIARcoDS0EQ96ZzlHdRRsJQPx9QGCw9ESMkJgwKEGRMoM0yDokRhZRtYoc6efPFlYrffbWq1KDabqjagWJxXvQP4Cs+yA5JWCdgUZ9bgjkQw2cFeCkYCKwMTICeDA/RTNGCllFULoJNNjzYfzXpCF+NozomJ+9HgKZLV7CKh2KWy0SOWS5L4Xk9CHitEOfLF2mCE/c+MMbNcByeHCkUsoauQfAyIZt61jIiTu+VRcX3fo1PUFnw4yn+ASpF1RU6BaQII4CaHJz9KL4fBJXGWMuwDGdVPvw0IhQPQ3YTvQZFaSQWKapQLLwBIEfGvi3BfEikLKD3mqiB6oIakxi6Gc1Zdt3mDRrPfsjRNEMEHNBpjLO7vQZFdwqOYIj6PVKqLiIsmOJVKkZxb6nWeI5HxghxinpEZ8aQDPD/OXPjPm9g8EBP2efIQQk1blha3aUMK1/GGWkT4heJxse5SCgRQ4/kcbDDqfTSm2ZAw57VPtWIGWf7W1PeR2NAqQgaUr63zBc8+eWXwx5bpqzb1KRsuBXuflqB911UM9zyPZ9DLr3d5Ua2Aus248G2BgDTNHC0hvIY0tIm9P9aM7VHraDviQbt2QPEMYt/ZXCEmcGoC0bYYVy4i8+EHPRV6tBBcOf2NQzy6oM2GO7cvR8OEThv2P0/vNoXfd0PNAtTPlY2lPXKbvUxUAT203DpwqDaLXDc26bTpc4WBZYQ+CMZUhJjhh6sW2ztTx3FilTYpcWWVxaFVQQSBKDYFfz2hBGjGqCPEFhz5df4lnAyQo5Z8PDdRXRYXPEcLnzXMRMkAdLHfbH+KD6BiG5lZxrVIraFQhs0KrgNfe1FEy34lNrE0D0Xfv7+JnoRkEMP+vNa6NjEAEsr5Y0NBm35ztmFZKXVrNh+DPtF1oZevki/FnyASsjIA4u4L/cQQhDWF4RLPl61yD7nANcXQaPhYzA0gcxbYhgJje3nLpT92XG9R/m5Gi1OBeGwRHHV9Si+uMB8akEGCVmslVMiWAPnDY/VsFiD3ccJfD6T8BOrUWeDSONewzuksqv5zj9ANlVjVspIaozJmh0MolAUIRSgkIdDYe50ibNct116/TL6GidnL9fXxJ6VvvlEf5jnt2jfuCJwb37fzBLDPL+p1UNdv2FQony+cVDk1RYAkVdZNNfvUMFQof+XfbvX/s+6dq/Fz6ztwbF77W78us9wXX2e13i/Bz2vR/WLQ33eacSpwt0jaq7ACinEwawWvQFjRvD9d/adpPAR4qr+oEOJque5IZ7dw68NUTEM7zro382UI90oIAK/QxIC6ppeVCFPXjHRpv6+w4FprnOM1FHzrE9gYTQTlrOas6LmFoGv42ov9ooLd70L57fP/5ltnByYA+9EXru1feHLPovX8EiZi61V8fxw1DvGqAAg5a1VaeEC+DgW0p6GDlBEvmBM0MEbxhpKzqJOw5B6CkJmH6CSgcl5iMylqISROUvStKx5KZKwagmvB3Lk67taTYwq709fADEWKCEceZbc4na3FCsqNHux+EbbcL9Nchhn+4326CG+28S3q9AX+4NreMnpj6/2Xv+zuPX90tXeny6x78HW89e2vv4T36X9x63Louz3r26++8Pmaxfv/PZrDOV55SrzjbpCuvXOR/hwOvnMbb52/uebnwYP1A+jjQ2aQzq/3mmgV9y4UEDCt2IVQ0aazJDJePQHD48quKkFPSE4ParHhWpcT2rmHuRK1NxUqq58DyQKCyiPD5t8wlwurUpCeX4OtY69op4PL/hKtQck0YG0UCF/vNXxO3YDWg56GLD4QEQtVttWgI7nlqO0d7FmmBRakStcie9aTWw4MlRNTPFI33AoUEIICJ98X9kRsLw7MhC9ZvjZZLm18ty7GwCQwar/PTdqV9G3AfbcKOIkLtG7+9sihxmrz+qPNMQDK9pZEZQ/3Po26ch73lS2G8F+Eore82207D/AHbmPxJja8X+SZeG5fZl3wvOvfO931c9hxPznou07WLlcd1fbT+/lHOZpOod5ms5hnt71HIae6XarJ0U8DL5DQy21WXzgOBiafSl0Wm4Ex+XGAwa+lhU6LlePwAToWiu+KeyNYYz8rIGGbyICnyEMmAyBIf7xAD6MbpgBzDhriAdV9wjOhvGnBw6pBANoHYQg3ImQkJYFkMORtr7ZqrJmAnrkddvn0J/96eCQ6+mIQy68LyvggoOppwdPmIJ2RZ5rUXWWIS/oGjseglGdDIy3dA06uYqcWzgJH7bd/Z5GCM8eNc8kmns728jQHL12HuUKXZhaEcvmDtCBXQR9Z9Tx66n9Gby4rDiBNWJQWqwzbP2F76RL5g5ymVNAHIVRc3TDbqcreJqIPUX7hV8qS4dI2D7m5rp2XYwQ0ZOt+t1wid+qh7gE0dzz1UlrqKwjUjwHNAGblGTEWbxGQf8XDQwfOWwZwqBl+z36aVWDExMofs8brrMDVjCs1Rg7Mh4yec6qX9BqDBI5dPXlILz7abaMeBgsw4Dj3i/ELmnGgHpH3VicLaz8MkV8d6V6BzpYrZbmz50gSbUmQFSu3ZVdoMt7w0o6tjKKnx08wphr+Ps7kJZhgvQzDELyTzjEqDSqKT7FoBqGHmNQMDJ1jEGWDCwq1A0WzEIeG/qOAIF+sbTtV/Gp5uHnrkDvfvtb7+p7L0i0tiP+YZ2s+vde6PX1VnmfgqXeUr0Ahe89r+1PCdCeomeaWAvgM6lSpOryMIdY2T12NkKR2i8f4ap06Mwk+oX6ZjX6cXrLqJzAJkFh+bQ87DhSIkU+FW/h0yYyUT2U4pXRItN/kBe8Dja/YAHMY+VTYisiGWhWlNznywH6BqcKRAhzIdcwS1e0QhF9KYMj9WOWCD6Nnis4EthsPBU8UZURxvjUCCOPYUES6RQVxqQoDB9+aYg4XyKi1FubF97a+uKn7Z/Ob3/yXu/6dfRnvP3i1uXvgpBTGFZYEjqOeN76+7kXtq9d37x0qffyBxyha/vaZ2x83Prwxa03rvX+4zdbN1/efuUFDjx954ubHGCo98rVzXPPC4/3N1+DsptvXN3+6bIxIaIuAzz8lp7WUE8Qpku+xEOv8KTouksqia+5ysiIh4wMxW/BqAHf/sQPnuDjIUC0hIx8tOfZu3y059nZZ5NNfocn/IIK9pJ8pwZFtD4A4qIvGywpthePwc833xB9vYPbOQ73LI51syiel+FcMx4XI9M7f6N36S3o4Dvnz2+9c/Xv517jwDV+it5kYajXdxpbTMJOpq8X+E2V7XPvbX/3Az24I7HxA0HIp/zqDp7nEUXBoy0SdA3GhnsEEPLI/PzTv2++9vzmhd/2Pj2PBtvffcDWYGAR5JjPzt95Hj1rgcnufHKj98pPzGrbf/nr9vVr258/f+e9mwC2+cpftm/f7l25QafN+2MpVtMbrnsEVBoYH4uvgkE/Dtxp05c0WEKi7LjkQqAZckEUK5ktDblozpPWPDFVTT0egtlnwFPAFCjpF1uchm72h20C6hoNIeL1FXNohlxKaQciXkfx630XGuvcCxwXx1T7RfFALl6aC7ycODSJZrhRpSm+jVaavvdaGmOymP071T2VxEgzymIkw7VGlqViIxpYxHMw0uQS7hdY2pg4udANIU5tasmzYWd3uiFMyu4vYjxDnjRsPKKFhC66RrkYgYyju69RnkbsRAQdJR1MyBJg7EgruRFFUTrS77CDK/TIEBehgN3YeVhakdAjeAenICOBV3rl6zfdvZV6iko9JXgd6jpopDPYnYAAf2ID+q4Fs0HEc+iKD3Ct5iOBfBV5idiAnszmQeM+0HeJWDIF6DjKurG8hzMnrW/1CoOu27ke+KcrdI+UH/LwzZEoHmPeOu0IOxYA2m2HZhD12JBj29VmwhVbT1zl5NFVv5RGyx+fwA02GapkN15jgFRNvAMdeD9M4iyGvqxwhcXwp3F25n8DBX4RkXaDAgA=';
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 69 && doc.getElementById('eld-float-bgm')) {
if (typeof topWin.__eldBgm.sync === 'function') topWin.__eldBgm.sync();
return;
}
if (topWin.__eldBgm && typeof topWin.__eldBgm.destroy === 'function') {
try { topWin.__eldBgm.destroy(); } catch (e) {}
}
['eld-float-bgm', 'eld-float-bgm-style', 'eld-hb-modal'].forEach(function (id) {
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
var T = [
{ n: 'Ⅰ·光辉之剑', f: 'luminous-sword.mp3' },
{ n: 'Ⅱ·龙裔传说', f: 'the-dragonborn-comes.mp3' },
{ n: 'Ⅲ·白狼夜曲', f: 'the-wolven-storm-priscillas-song.mp3' },
{ n: 'Ⅳ·时光流转', f: 'time-flows-ever-onward.mp3' }
];
var style = doc.createElement('style');
style.id = 'eld-float-bgm-style';
style.textContent = [
'#eld-float-bgm,#eld-float-bgm *,#eld-hb-modal,#eld-hb-modal *{box-sizing:border-box !important;}',
'#eld-float-bgm{position:fixed;bottom:84px;right:10px;top:auto;max-width:calc(100vw - 12px);z-index:9999;font-family:Georgia,"Songti SC",serif;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:none;}',
'#eld-float-bgm .eld-bar{display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:3px;padding:4px 6px;max-width:100%;background:rgba(18,15,10,0.95);border:1px solid #6b5836;border-radius:4px;box-shadow:0 4px 14px rgba(0,0,0,0.65);font-size:11px;color:#e3d6ae;}',
'#eld-float-bgm.collapsed .eld-bar{display:none;}',
'#eld-float-bgm .eld-orbs{display:none;gap:5px;align-items:center;flex-wrap:wrap;max-width:100%;}',
'#eld-float-bgm.collapsed .eld-orbs{display:flex;}',
'#eld-float-bgm .eld-orb{width:38px;height:38px;border-radius:50%;background:rgba(18,15,10,0.94);border:1.5px solid #9a7e48;box-shadow:0 3px 12px rgba(0,0,0,0.7),inset 0 0 0 1px rgba(240,220,160,0.16);color:#e3c16f;font-size:15px;display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;backdrop-filter:blur(4px);}',
'#eld-float-bgm.playing .eld-orb.bgm-orb{border-color:#c9a24a;box-shadow:0 0 10px rgba(201,162,74,0.45),0 3px 10px rgba(0,0,0,0.65);}',
'#eld-float-bgm.playing .eld-orb.bgm-orb::after{content:"";position:absolute;top:4px;right:4px;width:6px;height:6px;border-radius:50%;background:#b83b32;border:1px solid #e3d6ae;}',
'#eld-float-bgm .eld-grip{color:#6e6042;cursor:grab;padding:1px;font-size:11px;line-height:1;flex-shrink:0;}',
'#eld-float-bgm .eld-btn{cursor:pointer;color:#c9a24a;border:1px solid #5c4b2e;background:#1a150e;border-radius:2px;padding:2px 5px;white-space:nowrap;line-height:1.3;flex-shrink:0;touch-action:manipulation;}',
'#eld-float-bgm #eld-bgm-pb{flex:0 1 auto;min-width:52px;max-width:118px;overflow:hidden;text-overflow:ellipsis;}',
'#eld-float-bgm .eld-btn:active,#eld-float-bgm .eld-min:active{background:#2d2315;color:#fff;}',
'#eld-float-bgm .eld-min{cursor:pointer;color:#e3d6ae;border:1px solid #5c4b2e;background:#1a150e;border-radius:2px;padding:2px 6px;font-size:11px;line-height:1.3;min-width:22px;text-align:center;flex-shrink:0;touch-action:manipulation;}',
'@media (max-width:480px){#eld-float-bgm .eld-bar{gap:2px;padding:4px 5px;font-size:10.5px;}#eld-float-bgm .eld-btn{padding:2px 4px;}#eld-float-bgm #eld-bgm-pb{max-width:82px;}#eld-float-bgm .eld-min{padding:2px 5px;min-width:20px;}}',
'@media (max-width:355px){#eld-float-bgm .eld-blbl{display:none;}}',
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
'<span class="eld-btn" id="eld-ui-btn" title="一键切换 PC高清 / 手机紧凑 排版">💻</span>' +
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
function getUiMode(){try{return topWin.localStorage.getItem('eld_ui_mode')||'auto';}catch(e){return 'auto';}}
function isPcUi(){var m=getUiMode();if(m==='pc')return true;if(m==='mob')return false;var vw=Math.max(topWin.innerWidth||0,(doc.documentElement&&doc.documentElement.clientWidth)||0);return vw>=768;}
function syncIframesUi(pc){
try{var chat=doc.getElementById('chat');if(!chat)return;var ifrs=chat.querySelectorAll('.mes iframe');for(var i=0;i<ifrs.length;i++){try{if(ifrs[i].contentDocument&&ifrs[i].contentDocument.body)ifrs[i].contentDocument.body.classList.toggle('eld-pc-mode',!!pc);}catch(e){}try{if(ifrs[i].contentWindow)ifrs[i].contentWindow.postMessage({type:'eld_ui_mode',pc:!!pc},'*');}catch(e){}}}catch(e){}
}
function applyUiMode(){
var pc=isPcUi(),m=getUiMode();
doc.body.classList.toggle('eld-pc-mode',pc);
if(doc.documentElement)doc.documentElement.classList.toggle('eld-pc-mode',pc);
var ic=pc?'💻':'📱',lbl=(m==='auto'?(pc?'💻自动':'📱自动'):(pc?'💻PC':'📱手机'));
var _vwU=Math.min(topWin.innerWidth||9999,(doc.documentElement&&doc.documentElement.clientWidth)||9999);if(uiBtn){uiBtn.textContent=(_vwU<520?ic:lbl);uiBtn.title='当前：'+lbl+'（点击循环切换：自动 ➔ PC高清 ➔ 手机紧凑）';}
if(uiOrb){uiOrb.textContent=ic;uiOrb.title='当前：'+lbl+'（点击循环切换：自动/PC/手机）';}
syncIframesUi(pc);
setTimeout(function(){if(typeof scanIframes==='function')scanIframes();},80);
}
function cycleUiMode(){
var cur=getUiMode(),nx=(cur==='auto'?'pc':(cur==='pc'?'mob':'auto'));
try{topWin.localStorage.setItem('eld_ui_mode',nx);}catch(e){}
applyUiMode();
}
var skinBtn = box.querySelector('#eld-skin-btn');
var skinOrb = box.querySelector('#eld-skin-orb');
var SKIN_META = {gold:{ic:'⚜️',n:'黑金圣殿'},frost:{ic:'❄️',n:'圣龙霜金'},crimson:{ic:'🌹',n:'绯月暗红'}};
function getUiSkin(){try{var s=topWin.localStorage.getItem('eld_ui_skin')||'gold';return SKIN_META[s]?s:'gold';}catch(e){return 'gold';}}
function syncIframesSkin(sk){
try{var chat=doc.getElementById('chat');if(!chat)return;var ifrs=chat.querySelectorAll('.mes iframe');for(var i=0;i<ifrs.length;i++){try{if(ifrs[i].contentDocument&&ifrs[i].contentDocument.body){var ib=ifrs[i].contentDocument.body;ib.classList.remove('eld-skin-frost','eld-skin-crimson');if(sk==='frost'||sk==='crimson')ib.classList.add('eld-skin-'+sk);}}catch(e){}try{if(ifrs[i].contentWindow)ifrs[i].contentWindow.postMessage({type:'eld_ui_skin',skin:sk},'*');}catch(e){}}}catch(e){}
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
if(proseBtn)proseBtn.onclick=function(e){e.stopPropagation();if(suppressClick)return;try{topWin.localStorage.setItem('eld_prose_ui',isProseOn()?'0':'1');}catch(err){}applyProseMode();};
applyProseMode();
topWin.__eldCycleSkin=cycleUiSkin;topWin.__eldApplySkin=applyUiSkin;
if(skinBtn)skinBtn.onclick=function(e){e.stopPropagation();if(!suppressClick)cycleUiSkin();};
if(skinOrb)skinOrb.onclick=function(e){e.stopPropagation();if(!suppressClick)cycleUiSkin();};
applyUiSkin();
topWin.__eldApplyUiMode=applyUiMode;
if(uiBtn)uiBtn.onclick=function(e){e.stopPropagation();if(!suppressClick)cycleUiMode();};
if(uiOrb)uiOrb.onclick=function(e){e.stopPropagation();if(!suppressClick)cycleUiMode();};
applyUiMode();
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
var ti = 0, mi = 0, wantPlay = false, isPlaying = false;
var statusText = '▶ ' + T[0].n;
var listeners = [];
au.volume = 0.65;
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
if (idxM >= M.length) {
wantPlay = false;
var ec = (au.error && au.error.code) ? (' (错误' + au.error.code + ')') : '';
setStatus('❌ 播放失败' + ec);
return;
}
mi = idxM;
setStatus(mi === 0 ? '⏳ 读取本地...' : '⏳ 缓冲中(' + mi + ')...');
au.src = M[mi] + T[ti].f;
au.load();
var p = au.play();
if (p && typeof p.catch === 'function') {
p.catch(function (e) {
if (e && e.name === 'NotAllowedError') { wantPlay = false; setStatus('▶ 点此出声'); }
else if (wantPlay) tryNode(mi + 1);
});
}
}
au.onerror = function () { if (wantPlay) tryNode(mi + 1); };
au.onplaying = function () { isPlaying = true; setStatus('❚❚ ' + T[ti].n); };
function togglePlay() {
if (isPlaying) {
wantPlay = false; isPlaying = false; au.pause(); setStatus('▶ ' + T[ti].n);
} else {
wantPlay = true;
if (au.src && au.readyState >= 2) au.play().catch(function () { tryNode(0); });
else tryNode(0);
}
}
var _eldBtBgmActive = false, _eldFadeTm = null;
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
if (btActive) return 0;
try {
  var st = getLatestStat(), loc = String((st && st.所在地) || ''), tm = String((st && st.时间) || '');
  if (/龙|极北|雪山|凛冬|冻原|冰脊|霜铁|赤沙|荒漠|地牢|矿窟|裂隙|深渊|废墟/.test(loc)) return 1;
  if (/永夜|魔境|魔宫|夜宴|绯月|血堡|苍月|黑市|酒馆|酒肆|酒廊|地渊|黑暗森林|墓|牢/.test(loc) || /深夜|午夜|子夜|2[0-3]:|0[0-5]:/.test(tm)) return 2;
  return 3;
} catch (e) { return 3; }
}
function syncSceneBgm(btOverride) {
if (typeof btOverride === 'boolean') _eldBtBgmActive = btOverride;
var autoOn = false;
try { autoOn = topWin.localStorage.getItem('eld_auto_bgm') === '1'; } catch (e) {}
if (!autoOn || (!isPlaying && !wantPlay)) return;
var targetIdx = pickSceneTrackIdx(_eldBtBgmActive);
if (targetIdx !== ti) switchTrackSmooth(targetIdx);
}
function nextTrack() {
ti = (ti + 1) % T.length;
var was = isPlaying || wantPlay;
isPlaying = false; au.pause(); au.removeAttribute('src');
if (was) { wantPlay = true; tryNode(0); }
else setStatus('▶ ' + T[ti].n);
}
var dragging = false, moved = false, suppressClick = false;
var startX = 0, startY = 0, startLeft = 0, startTop = 0;
function clampPos(left, top) {
var vw = Math.min(topWin.innerWidth || 0, (doc.documentElement && doc.documentElement.clientWidth) || (topWin.innerWidth || 0));
var vh = Math.min(topWin.innerHeight || 0, (doc.documentElement && doc.documentElement.clientHeight) || (topWin.innerHeight || 0));
var rect = box.getBoundingClientRect();
var bw = Math.min(rect.width || 74, Math.max(74, vw - 12));
var maxL = Math.max(6, vw - bw - 6);
var maxT = Math.max(6, vh - (rect.height || 36) - 6);
var cl = Math.min(Math.max(6, left), maxL);
var ct = Math.min(Math.max(6, top), maxT);
box.style.left = cl + 'px'; box.style.top = ct + 'px'; box.style.right = 'auto'; box.style.bottom = 'auto';
return { left: cl, top: ct };
}
function ensureInView() {
var vw = Math.min(topWin.innerWidth || 0, (doc.documentElement && doc.documentElement.clientWidth) || (topWin.innerWidth || 0));
var r = box.getBoundingClientRect();
if (!vw || !r.width) return;
if ((box.style.left && box.style.left !== 'auto') || r.left < 6 || r.right > vw - 6) clampPos(r.left, r.top);
}
try {
var _bgmMinS = topWin.localStorage.getItem('eld_bgm_min'); if (_bgmMinS === null || _bgmMinS === '1') box.classList.add('collapsed');
var savedPos = JSON.parse(topWin.localStorage.getItem('eld_bgm_pos') || 'null');
if (savedPos && typeof savedPos.left === 'number' && typeof savedPos.top === 'number') clampPos(savedPos.left, savedPos.top);
else ensureInView();
} catch (e) {}
setTimeout(ensureInView, 60);
function onDown(cx, cy) { var r = box.getBoundingClientRect(); dragging = true; moved = false; startX = cx; startY = cy; startLeft = r.left; startTop = r.top; }
function onMove(cx, cy) {
if (!dragging) return;
var dx = cx - startX, dy = cy - startY;
if (!moved && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) moved = true;
if (moved) clampPos(startLeft + dx, startTop + dy);
}
function onUp() {
if (!dragging) return;
dragging = false;
if (moved) {
suppressClick = true; setTimeout(function () { suppressClick = false; }, 60);
var r = box.getBoundingClientRect();
try { topWin.localStorage.setItem('eld_bgm_pos', JSON.stringify({ left: Math.round(r.left), top: Math.round(r.top) })); } catch (e) {}
}
}
if (typeof topWin.__eldBgmOff === 'function') { try { topWin.__eldBgmOff(); } catch (e) {} }
function onMM(e) { onMove(e.clientX, e.clientY); }
function onTM(e) { if (dragging && e.touches && e.touches.length === 1) onMove(e.touches[0].clientX, e.touches[0].clientY); }
function onRS() { if(typeof topWin.__eldApplyUiMode==='function')topWin.__eldApplyUiMode(); ensureInView(); }
box.addEventListener('mousedown', function (e) { if (e.button === 0) onDown(e.clientX, e.clientY); });
box.addEventListener('touchstart', function (e) { if (e.touches && e.touches.length === 1) onDown(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
doc.addEventListener('mousemove', onMM);
doc.addEventListener('mouseup', onUp);
doc.addEventListener('touchmove', onTM, { passive: true });
doc.addEventListener('touchend', onUp);
topWin.addEventListener('resize', onRS);
topWin.__eldBgmOff = function () {
doc.removeEventListener('mousemove', onMM); doc.removeEventListener('mouseup', onUp);
doc.removeEventListener('touchmove', onTM); doc.removeEventListener('touchend', onUp);
topWin.removeEventListener('resize', onRS);
};
pb.onclick = function (e) { e.stopPropagation(); if (!suppressClick) togglePlay(); };
nb.onclick = function (e) { e.stopPropagation(); if (!suppressClick) nextTrack(); };
hbOpen.onclick = function (e) { e.stopPropagation(); if (!suppressClick) openHandbook(); };
if (hbOrb) hbOrb.onclick = function (e) { e.stopPropagation(); if (!suppressClick) openHandbook(); };
function openCraftFromBar() { closeHandbook(); if (topWin.__eldCraft && typeof topWin.__eldCraft.openModal === 'function') topWin.__eldCraft.openModal(); }
if (craftOpen) craftOpen.onclick = function (e) { e.stopPropagation(); if (!suppressClick) openCraftFromBar(); };
if (craftOrb) craftOrb.onclick = function (e) { e.stopPropagation(); if (!suppressClick) openCraftFromBar(); };
minBtn.onclick = function (e) {
e.stopPropagation(); if (suppressClick) return;
box.classList.add('collapsed');
ensureInView();
try { topWin.localStorage.setItem('eld_bgm_min', '1'); } catch (err) {}
};
orb.onclick = function (e) {
e.stopPropagation(); if (suppressClick) return;
box.classList.remove('collapsed');
ensureInView();
if (typeof topWin.requestAnimationFrame === 'function') topWin.requestAnimationFrame(ensureInView);
try { topWin.localStorage.setItem('eld_bgm_min', '0'); } catch (err) {}
};
function destroy() {
try { wantPlay = false; isPlaying = false; au.pause(); au.removeAttribute('src'); } catch (e) {}
if (typeof topWin.__eldBgmOff === 'function') { try { topWin.__eldBgmOff(); } catch (e) {} }
closeHandbook();
['eld-float-bgm', 'eld-float-bgm-style', 'eld-hb-modal'].forEach(function (id) {
var nodes = doc.querySelectorAll('#' + id);
for (var i = 0; i < nodes.length; i++) nodes[i].remove();
});
try { delete topWin.__eldBgm; } catch (e) { topWin.__eldBgm = null; }
}
topWin.__eldBgm = {
ver: 69, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy,
getState: function () { return { text: statusText, isPlaying: isPlaying, ti: ti }; },
subscribe: function (fn) { if (typeof fn === 'function') { listeners.push(fn); fn({ text: statusText, isPlaying: isPlaying, ti: ti }); } },
sync: updateVisibility, syncScene: syncSceneBgm
};
updateVisibility();
}
var scanStatus = (function(){
(function injectStatusCss() {
var SID = 'eld-sp-global-style';
var old = doc.getElementById(SID);
if (old && old.getAttribute('data-v') === '6720') return;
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
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-hd', 'display:flex;align-items:center;gap:6px;margin-bottom:3px;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-nm', 'font-size:11.5px;font-weight:bold;color:var(--vn-ac,#ffe082);letter-spacing:.8px;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-tag', 'font-size:8.5px;padding:0 4px;border-radius:2px;border:1px solid var(--vn-bd,#6b5836);color:var(--vn-fg,#d6c69c);opacity:.88;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-txt', 'font-size:1.07em;line-height:1.72;color:#f7ecd2;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-pre', 'display:none !important;'],
['body.eld-prose-on:not(.eld-vn-off) #chat .mes_text .eld-vn-tone', 'font-size:10px;opacity:.78;color:#d6c69c;font-style:italic;'],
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
['.eld-sc-cardbtn', 'display:inline-block;margin-left:4px;cursor:pointer;padding:0 4px;border-radius:3px;border:1px solid rgba(201,162,74,.5);background:rgba(30,24,15,.85);color:#f3d88e;font-size:9px;vertical-align:middle;']

];
function dualSel(s) {
return s.split(',').map(function (p) {
var c = p.trim(), alt = c.replace(/\.eld-(?!(?:pc-mode|skin-frost|skin-crimson|prose-on|vn-off|sp-folded|sp-mini|b-locked|hp-low|sp-qbar|sp-qbtn|sp-ctxbar|sp-ctxbtn|dlg|sys-line|dm-t-|tod-|vn-|live-tag|diff-|arr-|is-injured|is-fav-high|emo-|audit-|onboard-|wx-|sc-cardbtn)\b)/g, '.custom-eld-');
return alt === c ? c : (c + ',' + alt);
}).join(',');
}
var cssEl = doc.createElement('style');
cssEl.id = SID; cssEl.setAttribute('data-v', '6720');
cssEl.textContent = rawRules.map(function (r) { return dualSel(r[0]) + '{' + r[1] + '}'; }).join('') + '@keyframes eldHpPulse{0%,100%{opacity:1}50%{opacity:.55}}@keyframes eldWxSnow{0%{background-position:0 0}100%{background-position:40px 240px}}@keyframes eldWxRain{0%{background-position:0 0}100%{background-position:-36px 90px}}@keyframes eldWxAurora{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}@keyframes eldWxSand{0%{background-position:0% 0}100%{background-position:200% 0}}';
doc.head.appendChild(cssEl);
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
{ m: 7, d: 20, span: 3, n: '东海诸港·噬星大潮（垂钓奇物翻倍·港口关税暴涨）', pre: '汐琳正于月钩岬潮洞整理拾遗奇物', act: '汐琳披荧光珍珠潮汐祭袍现身月钩岬/碎星退潮古礁' },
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
if (wk === '日') parts.push('🧺 今日钟声里旧货市集 · 明早周一结周税/周净利');
else if (wk === '一' && hr >= 6 && hr <= 11) parts.push('💰 周一资产周收益 & 官职周俸结算日');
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
tagCell(wCell, true);
tagCell(aCell, false);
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
topWin.__eldDetEsc=function(e){if(e&&e.key==='Escape'){if(doc.getElementById('eld-vn-lightbox'))return;closeDetailModal();}};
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
{re:/荆棘/,n:'荆棘',t:'防具铭文',d:'受近战攻击时反弹 25% 伤害，赋予【防具】荆棘反震护盾(16MP)。'},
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
{re:/重甲压制/,k:'盾体与武斗专长',n:'【专长】重甲压制',fx:'穿戴重甲或防具减伤 ≥45% 时，免疫【迟缓】且常规攻击对敌方护盾造成双倍破盾伤。',src:'铁砧堡锻造公会 / 加雷斯男爵军屯。'},
{re:/极速二连/,k:'暴击与连击专长',n:'【专长】极速二连',fx:'普攻与 ≤12MP 的单体战技额外追加 1 次 45% 威力副手连击（独立判定暴击、流血、毒素与银毒）。',src:'黑鸦义盗蕾雯 / 白夜暗刃赛琳指点。'},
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
{re:/孤狼死斗/,k:'幸运与奇策专长',n:'【专长】孤狼死斗',fx:'场上我方仅主角 1 人参战（无在场伙伴参战）时，自身全伤害 +20%、受击 -15% 且每回合末自愈 5% 生命。',src:'铁棘塔试炼 / 四大竞技擂台连胜。'}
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':'战斗V3.12.1实时实算')+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.12.1实算）</strong>'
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.12.1 实时实算。</div></div>');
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
dk_form:['🐉 龙血局部显化（战斗 V3.12.1 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.12.1 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.12.1 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
};
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V6.7.0 / 战斗 V3.12.2）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V6.7.0 / 战斗 V3.12.2）',[
'<div class="dm-row"><strong>🔥 爆发共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名灵体恶魔</b>：全伤 <b>+30%/45%/52.5%/57%</b>｜暴击 <b>+12%/18%/21%/22.8%</b>｜穿甲 <b>+15%/22.5%/26.2%/28.5%</b>｜吸血 <b>10%/15%/17.5%/19%</b>；<br>• <b>负面代价绝不递减</b>：受【圣技/神术/光/银/机械天使】痛击 <b>+30%/50%/70%/90%</b>，受圣疗 <b>-20%/35%/50%/65%</b>（与天使混居时痛击 -15% 且双系常驻 ×0.80）。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【恶魔合体技】（+70%/115%/165% 伤＋暴击/穿甲/吸血｜自损 8%/12%/18% HP 且 80/100 档下回合易伤；每灵体每战限 1 次，多灵体 1T 冷却）。</div></div>'
]];
map.rep_rumor=['🍺 四维声望风评与酒馆流言系统',[
'<div class="dm-row"><strong>📊 当前四维声望</strong><div>'+esc(ctx||'未知')+'</div></div>',
'<div class="dm-row"><strong>🌟 正面风评（+40 佳话传扬 / +70 传奇颂歌）</strong><div>在断矛酒馆、银铃旅店、金麦穗酒馆、断锚酒馆、桥头旅店与暗影酒廊落座时，会自然听见酒客赞誉或吟游诗人歌颂事迹，并享免酒钱、情报折扣与委托优先等礼遇。</div></div>',
'<div class="dm-row"><strong>🗣️ 负面风评（-40 恶名流言 / -70 妖魔化造谣）</strong><div>坊间窃语诋毁甚至夸大编造黑料，正派店家冷眼抬价并可能暗中报信给审问庭/赏金猎人；但在【锈钥匙】黑市与法外三港反因凶名震慑混混或获邪教暗探拉拢。</div></div>'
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
}else if(cat==='arm'){
if(/鞍/.test(cleanNm)){
var sdInfo=tier==='史诗'||/王鞍/.test(cleanNm)?'免伤+20% · 闪避+16% · 合击+30% · 合击回10%MP':/誓约织锦/.test(cleanNm)?'免伤+18% · 闪避+14% · 人马合击+25%':tier==='魔导'?'免伤+15% · 闪避+12% · 合击+20% · 赶路-20%':tier==='精铸'?'免伤+10% · 闪避+8% · 合击+10%':'免伤+5% · 闪避+5%（解锁骑乘）';
rows.push('<div class="dm-row"><strong>🪑 独立马鞍加成</strong><div>'+sdInfo+'</div></div>');
}else{
var isDrgScale=/^(?:幼鳞|坚鳞|魔鳞|古鳞|太古龙鳞)$/.test(tier);
var aM=(tier==='圣遗'||tier==='太古龙鳞')?82:tier==='准圣遗'?79:(tier==='史诗'||tier==='禁忌'||tier==='古鳞')?75:(tier==='魔导'||tier==='魔鳞')?60:(tier==='精铸'||tier==='坚鳞')?45:(tier==='凡铁'||tier==='幼鳞')?25:0;
var dSc2=durInf.dur>=60?1:(durInf.dur>=30?0.85:(durInf.dur>=1?0.6:0));
var isHv=/重甲|重战甲|板甲|全身铠|重铠|重鳞|重胸甲/.test(cleanNm);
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
function showSkillDetail(raw,lvCtx){
var s=_eldT2S(String(raw||'')).trim(),mt=s.match(/【([^】]+)】/),tp=mt?mt[1]:'通用';
var mm=s.match(/[（(\[【][^）)\]】]*?(\d+)\s*(?:MP|魔力|蓝)[^）)\]】]*?[）)\]】]/i)||s.match(/(\d+)\s*(?:MP|魔力)/i);
var mp=mm?parseInt(mm[1],10):(/奥义|大魔法/.test(tp)?60:/圣技|龙息/.test(tp)?18:/战技|龙技|魔法|咒术|神术|武器|防具|马铠/.test(tp)?12:6);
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
if(/荆棘|反震/.test(s))exNotes.push('<div style="color:#c9a24a;">🛡️ 荆棘反震：护盾持续期间反弹近战攻击伤害。</div>');
if(/炽焰龙息|爆炎|红莲|炼狱|真红龙息|深渊黑焰|雷炎超载|残霜余烬|霜焰融爆|熔岩震荡|灼爪|晨曦霜焰天坠|灭世熔雷天罚/.test(s)&&!/极夜/.test(s))exNotes.push('<div style="color:#ff9e64;">🔥 燃烧异常：附加 2 回合【燃烧】（每回合 -6% HP 且护甲减伤 -15%）；爆炎俯冲爪可提前引爆造成 12% 额外爆发！</div>');
if(/寒霜|冰息|冻僵|永冻|绝对零度|冰棺|霜晶|极夜|暗冰/.test(s))exNotes.push('<div style="color:#9ad6ff;">🧊 寒霜与冻僵：附加 2 回合【寒霜】（敌伤 -10%、闪避 -20%），高概率或叠层触发【冰封冻僵】跳过整回合行动！</div>');
if(/极夜超导|极夜永冻/.test(s))exNotes.push('<div style="color:#c79eff;">⚡ 超导碎甲：双脉极夜专属，令目标护甲减伤额外削弱 30%（持续 2 回合）！</div>');
if(/雷炎超载|熔雷|熔穹雷/.test(s))exNotes.push('<div style="color:#ffd57a;">💥 超载破招：双脉雷炎专属，额外穿甲 25% 并直接打断首领蓄力！</div>');
if(/霜焰融爆|残霜余烬|晨曦霜焰天坠/.test(s))exNotes.push('<div style="color:#ffe082;">🔥❄️ 霜焰自主融化：冰火交织自带 +15% 融化爆发（配【元素共鸣】升至 +30%）！</div>');
if(tp==='马铠')exNotes.push('<div style="color:#a8ebd8;">🐎 人马专属马铠主动技（马铠破损 0% 或卸下时禁用）。</div>');
if(tp==='武器')exNotes.push('<div style="color:#a6956c;">⚔️ 绑定当前佩戴武器（跨职业武器或耐久归零时禁用）。</div>');
if(tp==='防具')exNotes.push('<div style="color:#a6956c;">🛡️ 绑定当前穿戴防具（防具卸下或耐久归零时禁用）。</div>');
var rows=[
'<div class="dm-row"><span class="dm-tag">系别：'+esc(tp)+'</span><span class="dm-tag">耗蓝：'+mp+' MP</span><span class="dm-tag">技能倍率：'+mult+'</span></div>',
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.12.1 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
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
return '<div><div class="eld-sk-grp-h">'+lbl+'</div><div class="eld-chip-wrap">'+arr.map(function(sk){return '<span class="eld-sk-chip '+cls+'" data-eld-skill="'+esc(sk)+'" data-eld-ctx="'+esc(lvTxt)+'">'+esc(sk)+' <span class="eld-item-i">ⓘ</span></span>';}).join('')+'</div></div>';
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
var _ELD_NPC_FAC={"尼希尔":"m","蜜铃":"n","铃薇":"n","雪糯":"n","米霜":"n","青芽":"e","铃露":"e","空条馄饨":"d","莎拉":"m","娜娜":"d","小红":"d","艾拉丝":"d","艾莉希亚":"h","薇薇安":"h","蕾娜":"n","塞拉菲娜":"n","阿斯塔莉亚":"d","米娅":"d","卡琳娜":"d","莫甘娜":"m","贝阿朵莉丝":"m","莉莉姆":"m","赛西莉亚":"h","莫里斯":"h","莉莉安":"h","玛莎":"h","加雷斯":"h","菲奥娜":"h","露露":"h","卡蜜拉":"m","芙蕾雅":"m","丝缇娜":"m","巴尔萨泽":"m","希尔薇娅":"e","艾琳娜":"e","芙洛拉":"e","塞拉斯":"e","维多利亚":"d","巴克":"d","托比":"d","索林":"n","灰鼠":"n","克劳德":"n","露娜":"n","莉亚娜":"n","蕾欧娜":"n","巴顿":"n","奥菲莉亚":"h","伊莎贝拉":"h","莱拉":"h","可可":"n","芙兰卡":"n","艾薇琳":"h","奥萝拉":"e","诺薇娅":"n","夏洛特":"s","克洛伊":"h","塞壬娜":"s","帕芙":"s","萨菲拉":"m","希尔菲":"n","露蜜儿":"m","布蕾尔":"n","克蕾雅":"h","洛琳":"h","赛琳":"h","索菲亚":"h","诺拉":"h","绯莉娅":"d","莉薇娅":"d","雷娜塔":"d","塞薇拉":"m","瓦伦蒂娜":"m","梅菲丝":"m","芬里尔娅":"m","艾尔菲娜":"e","洛蕾莱":"s","掌柜白露":"n","绯夜":"n","希娅":"s","莉兹":"m","艾丝特尔":"d","爱茵莱斯特":"d","卡珊德拉":"h","格温多琳":"h","艾莉诺":"h","洛兰":"h","科莱特":"h","奥古斯都":"h","罗莎琳德":"n","温蒂":"n","蕾雯":"n","扎哈拉":"n","阿斯特丽德":"s","玛格达":"n","赫莲娜":"h","希尔达":"h","贝琳达":"h","玛琳娜":"s","阿黛尔":"h","瓦尔基娅":"m","西格莉德":"m","涅菲莉娅":"m","阿莱莎":"m","索兰雅":"d","瓦莱丽亚":"d","布伦希尔德":"d","赛蕾娜":"n","黛安娜":"h","塞西尔":"s","萝丝":"s","维拉":"n","瓦伦":"h","蕾蒂西亚":"m","芙蕾丝":"d","奥德里奇":"h","朱迪思":"h","克劳迪娅":"h","维奥莱特":"h","米拉贝尔":"h","米拉蕾娅":"s","维斯珀·暗潮":"m","巴博萨":"s","卡特琳娜":"s","潜渊老杰克":"s","卢克蕾齐娅":"m","老木匠汉克":"n","妮可拉":"m","希露":"h","菲尔":"e","露西娅":"h","奥蕾莉丝":"d","伊芙琳":"m","希尔芙":"e","塞莱斯蒂娅":"s","阿斯特拉":"n","米蕾娅":"h","贝拉":"h","修女艾玛":"h","梅琳":"n","琴音":"n","莉莉丝":"m","瑟琳娜":"m","维克托":"m","薇尔":"m","克拉拉":"h","老约翰":"s","霜翼":"d","莫瑞丝":"n","夜璃":"n","蕾拉妮":"n","蒂芙尼":"m","黛西":"m","布伦达":"n","雪绒":"n","风铃":"n","米露":"c","翠蔓":"n","赤璃":"m","希波吕忒":"n","米莉亚":"n","阿塔兰忒":"n","伊丽丝":"n","维蕾娜":"d","露米娜":"d","缇娅":"d","莓糖":"d","巴尔克":"d","绯晶":"d","珀光":"d","赤岩":"d","翠鳞":"m","汐雅":"m","糯糯":"m","玛格丽特":"h","克莱尔":"h","安洁":"h","佩妮":"h","叽咕":"n","洛蒂":"n","菲莉丝":"h","珊妮":"s","芷兰":"n","枫影":"n","露芽":"n","银枝":"n","粟米":"h","烈影":"h","白果":"h","小铛":"m","幽璃":"m","织月":"m","莹泡":"m","绯蕊":"n","晴羽":"n","沙琳":"n","星璃":"c","幽纱":"m","炽绒":"n","凛晶":"n","碎岩":"m","瑶瑶":"n","塞勒涅":"c","星岚":"c","璃月":"c","星遥":"c","绵朵":"c","绒雪":"c","诺克蒂娅":"d","菲雪":"d","伊瑟琳":"d","灵罗娃娃":"h","格温":"h","米莉":"h","雪莉":"d","烬翼":"d","卡洛琳":"s","玛拉基":"m","德拉科":"m","莫德":"m","艾玛":"h","白露":"n","汉克":"n","老杰克":"s","维斯珀":"m","泡芙":"s","小泡芙":"s","格雷":"n","艾斯特尔":"d","塞西莉亚":"h","赛勒涅":"c","赛壬娜":"s","赛拉菲娜":"n","赛拉斯":"e","赛西尔":"s","赛薇拉":"m","塞琳":"h","塞蕾娜":"n","希尔薇":"e","艾尔菲":"e","银枝婆婆":"n","阿瑶":"n","贝阿特丽丝":"m","维蕾娜·圣罗兰":"d","艾莉希亚·圣瓦伦丁":"h","奥蕾莉丝·蒂娜":"d","贝拉·冯·海因茨":"h","洛兰伯爵":"h","玛莎大婶":"h","大副老约翰":"s","珊瑚姬":"s","诺艾尔":"h","露丝卡":"d","薇奥拉":"e","汐琳":"s","瑟兰":"m","瑟莉丝":"d","法芙娜":"d","莫妮卡":"n","温妮":"h","格蕾塔":"s","艾米雅":"h","丝黛拉":"m","布兰琪":"h","奥莉薇亚":"e","伊索尔德":"h","凯瑟琳":"h","尤菲":"m","希尔瓦娜":"e","卡西娅":"m","海伦娜":"s","星汐":"c","阿丽亚":"c","维罗妮卡":"m","米洛拉":"s","艾尔莎":"n","伊莲娜":"n","绯雪圣礼使":"h","圣诞老人":"h","女圣诞老人":"h","莉薇":"e","塞拉菲尔":"c","奥蕾拉":"c","玛尔戈斯":"m","伊芙蕾":"m","克洛维斯":"m","维斯塔":"m","墨尔维斯":"m","卡拉":"m","阿撒托莉":"m","玛尔菲":"m","梅根":"h","花婆梅根":"h","麦饼摊阿婆":"h","鲍勃":"n","车夫鲍勃":"n","老车夫":"n","艾达":"h","卖花婆":"h","鹿裔卖花婆":"h","皮特":"h","鞋匠皮特":"h","老修鞋匠":"h","达伦":"h","码头工达伦":"h","里昂":"n","吟游诗人里昂":"n","阿杏":"s","渔娘阿杏":"s","老吉姆":"s","吉姆":"s","奥莉":"e","露西尔":"h","克里斯汀":"m"};topWin.__eldNpcFac=_ELD_NPC_FAC;
var _ELD_FAC_THEME={
h:{ic:'⚜️',lbl:'帝国/圣殿',ac:'#e6c065',bd:'#8a7243',fg:'#f5deb0',bg1:'#19130a',bg2:'#382a14'},
d:{ic:'🐉',lbl:'极北龙域',ac:'#ff9f5a',bd:'#a85420',fg:'#ffe0b2',bg1:'#1a0d06',bg2:'#42200c'},
m:{ic:'🩸',lbl:'永夜暗影',ac:'#eb6585',bd:'#8c2842',fg:'#ffd4e0',bg1:'#1a0910',bg2:'#3d1221'},
e:{ic:'🌿',lbl:'翡翠林海',ac:'#7ce0a0',bd:'#3c7d54',fg:'#d4fae2',bg1:'#091710',bg2:'#163825'},
s:{ic:'🌊',lbl:'碎星沧海',ac:'#6ec6ff',bd:'#3a7aa8',fg:'#d6efff',bg1:'#08141f',bg2:'#14314a'},
c:{ic:'✨',lbl:'星辉/天穹',ac:'#d2a8ff',bd:'#7652a8',fg:'#efe0ff',bg1:'#130d21',bg2:'#2d1d4a'},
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
var _ELD_P4_COMMIT='4624aed046c16ec7846411c0cb83fcb8b638ff0b';
var _ELD_PORTRAIT4_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["露西尔","克里斯汀","空条馄饨","莎拉","娜娜","尼希尔","蜜铃","铃薇","雪糯","米霜","青芽","铃露"]);
var _ELD_PORTRAIT4_BASES=_ELD_P4_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_P4_COMMIT+'/portraits/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_P4_COMMIT+'/portraits/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_P4_COMMIT+'/portraits/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/'+_ELD_P4_COMMIT+'/portraits/']:[];
var _ELD_PORTRAIT4_N5_BASES=_ELD_P4_COMMIT?_ELD_PORTRAIT4_BASES.map(function(u){return u.replace('/portraits/','/portraits_nai5/');}):[];
var _ELD_PORTRAIT4_N5B_BASES=_ELD_P4_COMMIT?_ELD_PORTRAIT4_BASES.map(function(u){return u.replace('/portraits/','/portraits_nai5_b/');}):[];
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
if(ps.length<7)return null;
var kind=/泊位[：:]|港誉[：:]|港建[：:]|港规[：:]/.test(inner)?'prt':(/船体[：:]|船员[：:]|周航运利[：:]|船规[：:]/.test(inner)?'sea':(/龙威[：:]|巢律[：:]|宝窟[：:]/.test(inner)?'drg':(/采血领民[：:]|供血仆[：:]|血律[：:]/.test(inner)?'bld':(/雇员[：:]|商誉[：:]|商规[：:]/.test(inner)?'shp':(/自治法[：:]|自由自治领|化外领|自由王城/.test(inner)?'free':(/(?:^|[|｜])领民[：:]/.test(inner)?'est':''))))));
if(!kind)return null;
var isHoly=(kind==='est'||kind==='drg')&&/圣赐|圣辉|圣焰|教廷|圣阶|双界龙庭/.test(s);
var cStr=ps[1]||'',aLv=1;
if(kind==='est'&&(isHoly||/圣阶|圣赐|圣辉|大公圣领/.test(cStr)))aLv=5;
else if(kind==='free'&&/自由王城|王城/.test(cStr))aLv=5;
else if(kind==='drg'&&/圣阶|双界龙庭/.test(cStr))aLv=5;
else{var lm0=cStr.match(/Lv\.?\s*(\d+)/i);if(lm0)aLv=Math.max(1,Math.min(5,parseInt(lm0[1],10)));else if(/四阶|伯爵重镇|狮心纹章城堡|伯爵大庄园|太古穹顶|传奇|旗舰|亲王|公国|沧海自由枢纽|自由枢纽/.test(cStr))aLv=4;else if(/三阶|子爵|赤曜王巢|金秤特许|巡洋|自由领主城|伯爵古堡|铁甲深水港|深水港/.test(cStr))aLv=3;else if(/二阶|男爵石堡|男爵堡|秘窟龙堡|区域商行|双桅|拓荒堡垒|双塔|商贸良港/.test(cStr))aLv=2;}
var tRevM={est:[1,1,1.12,1.25,1.40,1.55],free:[1,1,1.15,1.30,1.45,1.55],drg:[1,1,1.18,1.35,1.55,1.75],shp:[1,1,1.18,1.38,1.65,1.65],sea:[1,1,1.25,1.55,2.00,2.00],bld:[1,1,1.18,1.35,1.55,1.55],prt:[1,1,1.25,1.55,2.00,2.00]}[kind][aLv]||1;
var isImpPort=(kind==='prt')&&/帝国特许|帝国港|圣火港|潮风港|银锚湾|蔚蓝港|银帆/.test(s)&&!/荒湾|法外|自由荒湾|碎星|赤礁|沉雾|断锚/.test(s);
var pop=(kind==='prt'?([30,30,65,130,240][aLv]||30):(kind==='sea'?12:(kind==='est'||kind==='free'?45:(kind==='bld'?36:12)))),morale=(kind==='prt'?65:72),prosp=(kind==='prt'?65:48),tariff=10,cannons=(kind==='sea'?2:0),guardN=(kind==='prt'?10:(kind==='shp'?6:12)),guardLv=5;
var blds={},bldLvs={},laws=[],rawRev='';
var bDefs={
est:[['farm','良田麦海',250,20,/麦田|良田|农田/],['horse','战马牧场',350,50,/战马|牧马|养马/],['pasture','畜牧牧场',300,30,/牧场|畜牧|长毛羊|羊群|奶牛/],['vine','月光葡萄园',600,80,/葡萄|酒坊/],['herb','药草温室',500,70,/药草|药田|温室/],['forge','锻造熔炉',300,60,/熔炉|铁匠/],['quarry','伐木采石场',280,40,/伐木|采石/],['market','领地集市',450,80,/集市|商栈/],['barrack','骑士兵营',0,100,/兵营/],['dtower','驯龙高塔',0,150,/驯龙高塔/]],
bld:[['cellar','恒温地下血窖',550,70,/血窖/],['bmanor','采血庄园',360,35,/采血庄园/],['ward','暗影警戒结界塔',150,60,/结界/],['bats','黑曜蝠巢',100,75,/蝠巢/],['shade','遮阳秘银回廊',120,45,/遮阳|回廊/],['canal','沉钟暗渠私港',680,90,/暗渠/],['bstudy','血法秘仪书斋',280,65,/书斋|血法/],['ball','绯月假面宴会厅',420,85,/宴会/]],
shp:[['branch','跨城分号',480,70,/分号|铺面/],['wagon','魔导货车队',420,60,/货车|马车|商队/],['escort','常备护镖营',0,80,/护镖/],['black','黑市暗线',580,85,/黑市|暗线/],['vault','寄售珍宝阁',500,75,/珍宝阁|寄售/],['cold','恒温酒药冷库',320,50,/冷库/],['mirror','跨城传讯镜',350,65,/传讯镜/],['dock','远洋联营船席',760,110,/船席|联营/]],
drg:[['dforge','熔岩锻炉',480,70,/熔岩锻炉|地火锻/],['adome','极光温巢',420,60,/极光温巢|冰晶穹/],['hotspr','地热灵泉',320,40,/地热灵泉|温泉/],['hatch','龙巢孵育池',300,75,/孵育池|龙蛋/],['dmarket','宝窟外市',720,90,/宝窟外市|驼铃外市/],['dwatch','高空龙哨',120,65,/高空龙哨|龙哨/],['daltar','星辉龙眠坛',350,85,/龙眠坛|龙眠祭坛/]],
sea:[['cargo','远洋大货舱',480,50,/远洋大?货舱|防水货舱|货舱/],['quarters','扩建水手舱',120,40,/扩建水手舱|水手舱/],['divebell','魔导潜水钟',420,60,/魔导潜水钟|潜水钟/],['msail','顺风铭文帆',520,50,/顺风铭文帆|破浪铭文帆|铭文帆/],['ram','北境寒铁撞角',220,45,/北境寒铁撞角|寒铁撞角|撞角/],['galley','远洋鲜食厨房',180,35,/远洋鲜食厨房|厨房/]],
prt:[['pier','深水泊位栈桥',360,50,/栈桥|泊位/],['drydock','干船坞船厂',620,90,/干船坞|船厂/],['customs','海关税仓与保税栈',520,70,/海关|税仓|保税/],['battery','海防岸炮台',100,85,/岸炮|海防炮/],['lighthouse','魔导灯塔与气象塔',460,75,/灯塔|气象塔/],['tavern','海员酒馆与补给站',380,45,/海员酒馆|补给站|水站/]]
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
lDefs.free=lDefs.est;
var bL=bDefs[kind],lC=lDefs[kind],stdL=[];lC.forEach(function(c){c.forEach(function(op){stdL.push(op[0]);});});
for(var i=2;i<ps.length;i++){
var sg=ps[i];
if(/^税率[：:]/.test(sg)){var tm=sg.match(/(\d+)/);if(tm)tariff=Math.max(5,Math.min(25,parseInt(tm[1],10)));}
else if(/^火炮[：:]/.test(sg)){var cm=sg.match(/(\d+)/);if(cm)cannons=parseInt(cm[1],10);}
else if(/^(?:领民|采血领民|供血仆|雇员|眷属|亚龙|船员)[：:]/.test(sg)){var pm=sg.match(/(\d+)/);if(pm)pop=parseInt(pm[1],10);}
else if(/^(?:民心|威望|商誉|龙威|士气|港誉)[：:]/.test(sg)){var mm=sg.match(/(-?\d+)/);if(mm){morale=Math.max(0,Math.min(100,parseInt(mm[1],10)));if(kind==='prt')prosp=morale;}}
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
else if(/^(?:内法|自治法|血律|商规|巢律|船规|旗帜|港规)[：:]/.test(sg)){
sg.replace(/^[^：:]+[：:]/,'').split(/[、,，;；]/).forEach(function(tk){tk=tk.trim();var mf=stdL.find(function(sn){return tk.indexOf(sn)!==-1;});if(mf&&laws.indexOf(mf)===-1)laws.push(mf);});
}
}
if(!Object.keys(blds).length){if(kind==='prt'){blds.pier=1;blds.tavern=1;}else if(kind==='est'){blds.farm=2;blds.horse=1;}else if(kind==='free'){blds.farm=2;blds.quarry=1;}else if(kind==='sea')blds.cargo=1;else if(kind==='bld'){blds.cellar=1;blds.bmanor=2;}else if(kind==='drg'){blds.hotspr=1;blds.dmarket=1;}else{blds.branch=1;blds.wagon=1;}}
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
var proM=(kind==='bld')?1.0:((kind==='drg')?1.05:(prosp>=90?1.15:(prosp>=80?1.10:1.0)));
var zoneM=(kind==='est')?(/一等|圣都近郊|金鸢尾/.test(ps[0])?1.6:/二等|内环/.test(ps[0])?1.3:/三等|中环/.test(ps[0])?1.1:1.0):1.0;
var baseH=kind==='prt'?0:(pop*(kind==='est'?12:(kind==='shp'?25:15)));
var bizM=(kind==='shp'||kind==='sea'||kind==='prt')?(bizRep>=80?1.15:(bizRep>=50?1.08:1.0)):1.0;
var arr=Array.isArray(allRaw)?allRaw:[];
var hL=arr.some(function(x){return /(?:领民|采血领民|供血仆|龙威|自治法|自由自治领|自由王城|血律)[：:]/.test(String(x||''));});
var hS=arr.some(function(x){return /(?:雇员|商誉|商规)[：:]/.test(String(x||''));});
var hSea=arr.some(function(x){return /(?:船体|船员|船规)[：:]/.test(String(x||''));});
var hP=arr.some(function(x){return /(?:泊位|港誉|港建|港规)[：:]/.test(String(x||''));});
var synM=1.0;if(hL&&hS&&(kind==='est'||kind==='free'||kind==='drg'||kind==='bld'||kind==='shp'))synM*=1.15;if(hS&&hSea&&kind==='sea')synM*=1.20;if(hP&&hS&&(kind==='prt'||kind==='shp'))synM*=1.15;
var wdrM=1.0;if((kind==='est'&&/白百合星辉大圣堂/.test(s))||(kind==='free'&&/万族议会穹顶/.test(s))||(kind==='drg'&&/赤曜星辰龙殿/.test(s))||(kind==='bld'&&/永夜绯月圣殿/.test(s)))wdrM=1.20;else if((kind==='shp'&&/金秤圣贸总塔/.test(s))||(kind==='sea'&&/太古星帆核心/.test(s)))wdrM=1.25;
var _gB=(typeof _eldCalcGarrisonBonus==='function')?_eldCalcGarrisonBonus(nm,kind,stObj||topWin.__eldLastStatObj||null,stf):{garrM:1.0};
var _xmasSt=stObj||topWin.__eldLastStatObj||null;
var _xmasM=(kind==='shp'&&/12月(?:24|25)日/.test(String((_xmasSt&&_xmasSt.时间)||'')))?1.15:1.0;
var gRev=Math.round((baseH+bldRev)*zoneM*revM*stfRM*proM*bizM*synM*wdrM*_gB.garrM*_xmasM);
var gPay=(kind==='sea')?0:Math.round(guardN*(kind==='drg'?(6+guardLv*2):((kind==='est'||kind==='free')?(12+guardLv*4):(10+guardLv*5)))*upkM);
var mCost=Math.round(bldUpk*upkM);
var cTax=(kind==='free'||kind==='sea'||(kind==='prt'&&!isImpPort))?0:Math.round(gRev*(kind==='prt'?0.10:(isHoly?0.05:(kind==='est'?0.10:0.05))));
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
return bk||'红玫瑰与白荆棘_世界书_V6.7.2完整版';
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
return out;
}
function restoreExtras(extras){
if(!extras||typeof extras!=='object')return [];
var c=_getCid(),s=_store(),done=[];
try{if(extras.wh){s.setItem('eld_wh_v2_'+c,JSON.stringify(extras.wh));done.push('双仓与委任');}}catch(e){}
try{if(Array.isArray(extras.chron)&&extras.chron.length){s.setItem('eld_chron_'+c,JSON.stringify(extras.chron));done.push('编年史('+extras.chron.length+'条)');}}catch(e){}
try{if(Array.isArray(extras.rumors)&&extras.rumors.length){s.setItem('eld_rumors_'+c,JSON.stringify(extras.rumors));done.push('风闻录('+extras.rumors.length+'条)');}}catch(e){}
try{if(extras.portraits&&typeof extras.portraits==='object'&&Object.keys(extras.portraits).length){var curP=JSON.parse(s.getItem('eld_npc_portraits')||'{}');s.setItem('eld_npc_portraits',JSON.stringify(Object.assign({},curP,extras.portraits)));done.push('自定义立绘');}}catch(e){}
try{if(extras.vnStyle==='nai5b'||extras.vnStyle==='nai5'||extras.vnStyle==='nai45'||extras.vnStyle==='rand'){s.setItem('eld_vn_style',extras.vnStyle);done.push('画风偏好');}}catch(e){}
try{if(extras.vnPins&&typeof extras.vnPins==='object'&&Object.keys(extras.vnPins).length){var curPn=JSON.parse(s.getItem('eld_vn_pins')||'{}');s.setItem('eld_vn_pins',JSON.stringify(Object.assign({},curPn,extras.vnPins)));done.push('常用立绘锁定');}}catch(e){}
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
var w=st.财富||{金币:0,银币:0},rep=st.声望||{人族:0,龙族:0,魔族:0,商界:0};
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
'声望：人族 '+(rep.人族||0)+'｜龙族 '+(rep.龙族||0)+'｜魔族 '+(rep.魔族||0)+'｜商界 '+(rep.商界||0),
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
return '<span class="clickable" data-eld-trait="'+trK+'" data-eld-tctx="'+esc(lvTxt)+'" style="font-size:9.5px;padding:1px 6px;border-radius:3px;cursor:pointer;'+stC+'">'+esc(it)+'</span>';
}).join('')+'</span>';
})();
renderCollapsibleSkills(card, lvTxt);
renderCollapsibleBag(card, lvTxt);
var tvalTxt0 = (qOne(card, 'eld-sp-tval') || {}).textContent || '', repRowTxt0 = (card.querySelector('.eld-sp-info .eld-v') || {}).textContent || '';
var sig = lvTxt + '|' + bagTxt + '|' + timeTxt + '|' + stTxt + '|' + vcTxt + '|' + tvalTxt0 + '|' + repRowTxt0;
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
var _rmList = [['人族',/人族\s*([+-]?\d+)/],['龙族',/龙族\s*([+-]?\d+)/],['魔族',/魔族\s*([+-]?\d+)/],['商界',/商界\s*([+-]?\d+)/]];
var _hiN='',_hiV=0,_loN='',_loV=0;
_rmList.forEach(function(it){var m0=repRowTxt0.match(it[1]);if(!m0)return;var v0=parseInt(m0[1],10)||0;if(v0>_hiV){_hiV=v0;_hiN=it[0];}if(v0<_loV){_loV=v0;_loN=it[0];}});
if (_hiV >= 40) {
var _hLbl = _hiV >= 70 ? ('🌟 '+_hiN+'传奇颂歌') : ('🍺 '+_hiN+'佳话传扬');
bHtml += '<span class="clickable" data-eld-trait="rep_rumor" data-eld-tctx="'+esc(repRowTxt0)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;background:#1d1a0d;color:#ffe699;border:1px solid #c9a24a;" title="点击查看四维声望酒馆风评与传闻效果">'+_hLbl+' ⓘ</span>';
}
if (_loV <= -40) {
var _lLbl = _loV <= -70 ? ('🗣️ '+_loN+'妖魔化造谣') : ('🗣️ '+_loN+'恶名流言');
bHtml += '<span class="clickable" data-eld-trait="rep_rumor" data-eld-tctx="'+esc(repRowTxt0)+'" style="font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;background:#261014;color:#ffadad;border:1px solid #a8424a;" title="点击查看四维声望酒馆风评与黑市凶名效果">'+_lLbl+' ⓘ</span>';
}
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
var hrM0=String(timeTxt||'').match(/(\d{1,2}):\d{2}/),hr0=hrM0?parseInt(hrM0[1],10):-1;
card.classList.remove('eld-tod-dawn','eld-tod-day','eld-tod-dusk','eld-tod-night');
if(hr0>=5&&hr0<8)card.classList.add('eld-tod-dawn');
else if(hr0>=8&&hr0<17)card.classList.add('eld-tod-day');
else if(hr0>=17&&hr0<20)card.classList.add('eld-tod-dusk');
else if(hr0>=20||(hr0>=0&&hr0<5))card.classList.add('eld-tod-night');
var _qbar0=card.querySelector('.eld-sp-qbar');
if(_qbar0&&!card.querySelector('.eld-sp-ctxbar')){
var _locE0=qOne(card,'eld-sp-loc'),_locT0=_locE0?(_locE0.textContent||''):'';
var _acts0=/庄园|领地|主堡|龙巢|龙堡|血堡|自由寨|王城/.test(_locT0)?[['🏛️ 巡视领地','巡视领地设施并听取留守管家汇报近期民心与收成。'],['📋 查账理政','召见大账房核对本周领地收支、公仓特产与邻领动向。'],['⚔️ 校场阅兵','前往兵营检阅守备卫队操练，顺带检验装备状态。']]:(/港|荒湾|海|船|岛|湾/.test(_locT0)?[['🌊 巡查港务','巡视港口泊位、关税征收与水师防务。'],['🎣 就地垂钓','取出钓竿在附近水域垂钓，碰碰稀有鱼获与奇物运气。'],['⛵ 筹备出航','清点船员补给与火炮，向酒馆打听近期外海航线传闻。']]:(/城|镇|都|市|街|馆|坊|协会/.test(_locT0)?[['🍺 酒馆打听','步入当地酒馆点杯酒，顺便打听近期奇闻、黑市行情与悬赏。'],['📜 协会接单','前往冒险者协会或商会公告栏查看最新悬赏与商情。'],['🛍️ 逛坊市','在街市与工坊逛逛，物色稀有锻材、药草或奇物饰品。']]:[['⛺ 扎营休整','寻一处背风高地扎营休整，生火料理干粮并恢复状态。'],['👁️ 警戒侦查','登高仔细侦查周围地形、魔兽踪迹与过往商队动向。'],['🎣 沿途采集','顺路采集沿途药草矿石，或寻水潭垂钓补充给养。']]));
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
if (sceneNode && sceneNode.getAttribute('data-sdone') !== 'v652') {
sceneNode.setAttribute('data-sdone', 'v652');
var _mCards = Array.prototype.slice.call(sceneNode.querySelectorAll('details.eld-m-card, details.custom-eld-m-card'));
function _mkScChip(nm, lv, fv, bodyTxt) {
var cardBtn = '<span class="eld-sc-cardbtn" data-sc-npc="' + esc(nm) + '" data-sc-info="' + esc((lv ? lv + ' · ' : '') + (fv ? fv + ' · ' : '') + (bodyTxt || '')) + '" title="查看人物轻量名片">🪪</span>';
if (!bodyTxt) return '<span class="eld-scene-pill">👤 ' + esc(nm) + (lv ? (' · ' + esc(lv)) : '') + (fv ? (' · ' + esc(fv)) : '') + cardBtn + '</span>';
return '<details class="eld-sc-fold"><summary class="eld-sc-sum"><span>👤 ▸ ' + esc(nm) + cardBtn + '</span>' + (lv ? ('<span class="eld-sc-lv">' + esc(lv) + '</span>') : '') + (fv ? ('<span class="eld-sc-fv">' + esc(fv) + '</span>') : '') + '</summary><div class="eld-sc-body">' + esc(bodyTxt) + '</div></details>';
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
if (!m) return '<span class="eld-scene-pill">👤 ' + esc(s) + '</span>';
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
else if (isPureBeast && isEmpty && rows[r] === assetRow) valEl.innerHTML = '<span style="color:#786c54;font-style:italic;">不支持（纯兽躯/元素不置人类商产）</span>';
}
if (partnerRow && !partnerRow.getAttribute('data-pstyled')) {
partnerRow.setAttribute('data-pstyled', '1');
partnerRow.querySelectorAll('summary').forEach(function (s) { s.style.cssText += ';border-color:#b85472;background:#26131a;color:#ffd6e3;'; });
partnerRow.querySelectorAll('details > div').forEach(function (b) { b.style.cssText += ';border-color:#5e2b3b;border-left-color:#e06c8f;background:#170c10;'; });
}
bottomWrap.querySelectorAll('.eld-ac-est, .custom-eld-ac-est, .eld-ac-shp, .custom-eld-ac-shp, .eld-ac-bld, .custom-eld-ac-bld, .eld-ac-drg, .custom-eld-ac-drg, .eld-ac-sea, .custom-eld-ac-sea, .eld-ac-prt, .custom-eld-ac-prt').forEach(function (ec, eci) {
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
var isSeaC = ec.classList.contains('eld-ac-sea') || ec.classList.contains('custom-eld-ac-sea');
var isPrtC = ec.classList.contains('eld-ac-prt') || ec.classList.contains('custom-eld-ac-prt');
var isFreeC = !isBldC && !isShpC && !isDrgC && !isSeaC && !isPrtC && /自由自治领|化外领|自治法|自由王城/.test(ec.textContent||'');
var nmElC = ec.querySelector('.eld-a-nm, .custom-eld-a-nm'), assetNmC = nmElC ? nmElC.textContent.trim() : '';
(function(){
try{
var _stL=getLatestStat();topWin.__eldLastStatObj=_stL;var _allA=Array.isArray(_stL&&_stL.不动资产)?_stL.不动资产:[];
var _bizL=(_stL&&_stL.声望&&_stL.声望.商界!=null)?Number(_stL.声望.商界):0;
var _rawM=_allA.find(function(x){return String(x||'').split('{')[0].trim()===assetNmC;})||_allA[eci];
if(_rawM){
var _lc=_eldLiveCalcAsset(_rawM,_allA,_bizL,_stL);
var _revEl=ec.querySelector('.eld-a-rev, .custom-eld-a-rev');
if(_lc&&_revEl){
var _icP=isBldC?'🩸 ':isDrgC?'🔥 ':'💰 ';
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
btn.textContent = isPrtC ? '🌊 打开海湾与港口政务面板（关税滑块/泊位/港建/三岗/联营）' : isSeaC ? '⚓ 打开舰船政务与改造面板（船体/有效火炮/船规/总舵委任/升阶）' : isFreeC ? '🏕️ 打开自由自治领政务（0皇室税/无圣法/升阶/双仓/联营）' : isDrgC ? '🐉 打开龙巢政务与宝窟双仓（五阶升阶/宝窟/巢律/联营）' : isBldC ? '🦇 打开血堡政务与双仓（Lv升阶/血窖/血律/双仓）' : isShpC ? '⚖️ 打开商行总览与双仓（Lv升阶/商规/双仓/委任）' : '🏛️ 打开领地政务与双仓（Lv升阶/设施升级/法律/双仓/联营）';
btn.setAttribute('data-est-idx', assetNmC || String(eci));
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
if (skt && skt !== '无' && skt !== '空') {
var skArr = skt.split(/[、,，;；]/).map(function(x){return x.trim();}).filter(Boolean);
if (skArr.length) skv.innerHTML = '<span class="eld-chip-wrap" style="display:inline-flex;">' + skArr.map(function(sk){return '<span class="eld-sk-chip" style="padding:1px 5px;font-size:9.5px;" data-eld-skill="' + esc(sk) + '" data-eld-ctx="' + esc(mCtx) + '">' + esc(sk) + ' <span class="eld-item-i">ⓘ</span></span>';}).join('') + '</span>';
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
}else if(kind==='est'&&ps.length>=7){
var cls='eld-ac-est',ic='🏰',mL='民心';
if(/龙威[：:]|巢律[：:]/.test(mm[2])){cls='eld-ac-drg';ic='🐉';mL='龙威';}
else if(/采血领民[：:]|血律[：:]/.test(mm[2])){cls='eld-ac-bld';ic='🦇';mL='威望';}
else if(/雇员[：:]|商誉[：:]/.test(mm[2])){cls='eld-ac-shp';ic='⚖️';mL='商誉';}
else if(/泊位[：:]|港誉[：:]|港建[：:]/.test(mm[2])){cls='eld-ac-prt';ic='🌊';mL='港誉';}
else if(/船员[：:]|士气[：:]/.test(mm[2])){cls='eld-ac-sea';ic='⚓';mL='士气';}
var _morSeg=ps.find(function(x){return /^(?:民心|威望|商誉|龙威|士气|港誉)[：:]/.test(x);})||ps[3];
var morP=_eldPPair(_morSeg,'70','100');
var _revSeg=ps.find(function(x){return /^(?:收支|周净税|周税收|周净利|周血税|周航运利|周矿利)[：:]/.test(x);})||'';
var _revVal=_revSeg?_revSeg.replace(/^[^：:]+[：:]/,'').trim():'';
out.push('<details class="eld-a-card '+cls+'"><summary class="eld-a-sum"><span>'+ic+' '+esc(nm)+'</span><span class="eld-a-sub">['+esc(ps[0])+']</span></summary><div class="eld-a-body"><div class="eld-a-top"><div><strong class="eld-a-nm">'+esc(nm)+'</strong> <span class="eld-a-k">· '+esc(ps[0])+' · '+esc(ps[1])+'</span></div>'+(_revVal?'<span class="eld-a-rev">💰 '+esc(_revVal)+'</span>':'')+'</div><div class="eld-a-bar"><span class="eld-a-bl">'+mL+'</span><div class="eld-a-bt"><div class="eld-a-bf" style="width:'+_eldPctS(morP[0],morP[1])+';"></div></div><span class="eld-a-bn">'+morP[0]+'/'+morP[1]+'</span></div><div class="eld-a-gd">'+ps.slice(2).map(function(x){return '<div class="eld-m-full">'+esc(x)+'</div>';}).join('')+'</div></div></details>');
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
var _ELD_PORTRAIT_ALIAS={"Lucille":"露西尔","圣银守誓者":"露西尔","Christine":"克里斯汀","绯烬女爵":"克里斯汀","流浪剑士巫妖":"尼希尔","晨露守铃娘":"蜜铃","巡原采盐娘":"铃薇","寒冰抱坛兔":"雪糯","冰窖守酒师":"米霜","橡果怪力妖精":"青芽","铃兰哭包药灵":"铃露","Nihil":"尼希尔","余生剑士":"尼希尔","Miling":"蜜铃","Lingwei":"铃薇","Xuenuo":"雪糯","Mishuang":"米霜","Qingya":"青芽","Linglu":"铃露","馄饨":"空条馄饨","Sarah":"莎拉","赤狼女王":"莎拉","Nana":"娜娜","小红":"娜娜","灵罗娃娃":"格温","艾玛":"修女艾玛","白露":"掌柜白露","汉克":"老木匠汉克","老杰克":"潜渊老杰克","维斯珀":"维斯珀·暗潮","泡芙":"帕芙","小泡芙":"帕芙","格雷":"灰鼠","艾斯特尔":"艾丝特尔","塞西莉亚":"赛西莉亚","赛勒涅":"塞勒涅","赛壬娜":"塞壬娜","赛拉菲娜":"塞拉菲娜","赛拉斯":"塞拉斯","赛西尔":"塞西尔","赛薇拉":"塞薇拉","塞琳":"赛琳","塞蕾娜":"赛蕾娜","希尔薇":"希尔薇娅","艾尔菲":"艾尔菲娜","银枝婆婆":"银枝","阿瑶":"瑶瑶","贝阿特丽丝":"贝阿朵莉丝","维蕾娜·圣罗兰":"维蕾娜","艾莉希亚·圣瓦伦丁":"艾莉希亚","奥蕾莉丝·蒂娜":"奥蕾莉丝","贝拉·冯·海因茨":"贝拉","洛兰伯爵":"洛兰","玛莎大婶":"玛莎","大副老约翰":"老约翰","珊瑚姬":"米拉蕾娅","绯雪圣礼使":"诺艾尔","圣诞老人":"诺艾尔","女圣诞老人":"诺艾尔","莉薇":"奥莉薇亚","奥莉":"奥莉薇亚","花婆梅根":"梅根","麦饼摊阿婆":"梅根","车夫鲍勃":"鲍勃","老车夫":"鲍勃","卖花婆":"艾达","鹿裔卖花婆":"艾达","鞋匠皮特":"皮特","老修鞋匠":"皮特","码头工达伦":"达伦","吟游诗人里昂":"里昂","渔娘阿杏":"阿杏","吉姆":"老吉姆"};
var _ELD_PORTRAIT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["丝缇娜","伊丽丝","伊瑟琳","伊芙琳","伊莎贝拉","佩妮","修女艾玛","克劳德","克劳迪娅","克拉拉","克洛伊","克莱尔","克蕾雅","凛晶","加雷斯","卡洛琳","卡特琳娜","卡珊德拉","卡琳娜","卡蜜拉","卢克蕾齐娅","可可","叽咕","塞勒涅","塞壬娜","塞拉斯","塞拉菲娜","塞莱斯蒂娅","塞薇拉","塞西尔","夏洛特","夜璃","奥古斯都","奥德里奇","奥菲莉亚","奥萝拉","奥蕾莉丝","妮可拉","安洁","小铛","巴克","巴博萨","巴尔克","巴尔萨泽","巴顿","布伦希尔德","布伦达","布蕾尔","希娅","希尔芙","希尔菲","希尔薇娅","希尔达","希波吕忒","希露","帕芙","幽璃","幽纱","德拉科","扎哈拉","托比","掌柜白露","星岚","星璃","星遥","晴羽","朱迪思","枫影","格温","格温多琳","梅琳","梅菲丝","汐雅","沙琳","洛兰","洛琳","洛蒂","洛蕾莱","涅菲莉娅","温蒂","潜渊老杰克","灰鼠","炽绒","烈影","烬翼","爱茵莱斯特","玛拉基","玛格丽特","玛格达","玛琳娜","玛莎","珀光","珊妮","琴音","瑟琳娜","瑶瑶","璃月","瓦伦","瓦伦蒂娜","瓦尔基娅","瓦莱丽亚","白果","碎岩","科莱特","米娅","米拉蕾娅","米拉贝尔","米莉","米莉亚","米蕾娅","米露","粟米","糯糯","索兰雅","索林","索菲亚","织月","绒雪","绯夜","绯晶","绯莉娅","绯蕊","维克托","维多利亚","维奥莱特","维拉","维斯珀·暗潮","维蕾娜","绵朵","缇娅","罗莎琳德","翠蔓","翠鳞","老木匠汉克","老约翰","艾丝特尔","艾尔菲娜","艾拉丝","艾琳娜","艾莉希亚","艾莉诺","艾薇琳","芙兰卡","芙洛拉","芙蕾丝","芙蕾雅","芬里尔娅","芷兰","莉亚娜","莉兹","莉莉丝","莉莉姆","莉莉安","莉薇娅","莓糖","莫德","莫瑞丝","莫甘娜","莫里斯","莱拉","莹泡","菲奥娜","菲尔","菲莉丝","菲雪","萝丝","萨菲拉","蒂芙尼","蕾娜","蕾拉妮","蕾欧娜","蕾蒂西亚","蕾雯","薇尔","薇薇安","西格莉德","诺克蒂娅","诺拉","诺薇娅","贝拉","贝琳达","贝阿朵莉丝","赛琳","赛蕾娜","赛西莉亚","赤岩","赤璃","赫莲娜","银枝","阿塔兰忒","阿斯塔莉亚","阿斯特丽德","阿斯特拉","阿莱莎","阿黛尔","雪绒","雪莉","雷娜塔","霜翼","露娜","露米娜","露芽","露蜜儿","露西娅","露露","风铃","黛安娜","黛西","诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆","露西尔","克里斯汀","空条馄饨","莎拉","娜娜","尼希尔","蜜铃","铃薇","雪糯","米霜","青芽","铃露"]);
var _ELD_PORTRAIT2_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆"]);
function _eldIsPortraitCdnOn(){
try{var v=topWin.localStorage.getItem('eld_vn_cdn');if(v==='1')return true;if(v==='0')return false;}catch(e){}
return !!_ELD_PORTRAIT_CDN_ENABLED;
}
function _eldGetVnStyle(){
try{var v=String(topWin.localStorage.getItem('eld_vn_style')||'nai5b');if(v==='nai5b'||v==='nai5'||v==='nai45'||v==='rand')return v;}catch(e){}
return 'nai5b';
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
if(_eldIsPortraitCdnOn()&&_ELD_P4_COMMIT&&_ELD_PORTRAIT4_SET[canon]){
vs.push({id:'nai5b:'+canon+'.webp',style:'nai5b',label:'NAI 5·B主',urls:_eldMakeCdnUrls(_ELD_PORTRAIT4_N5B_BASES,canon+'.webp')});
vs.push({id:'nai5b:'+canon+'_2.webp',style:'nai5b',label:'NAI 5·B副',urls:_eldMakeCdnUrls(_ELD_PORTRAIT4_N5B_BASES,canon+'_2.webp')});
vs.push({id:'nai5:'+canon+'.webp',style:'nai5',label:'NAI 5·A主',urls:_eldMakeCdnUrls(_ELD_PORTRAIT4_N5_BASES,canon+'.webp')});
vs.push({id:'nai5:'+canon+'_2.webp',style:'nai5',label:'NAI 5·A副',urls:_eldMakeCdnUrls(_ELD_PORTRAIT4_N5_BASES,canon+'_2.webp')});
vs.push({id:'nai45:'+canon+'.webp',style:'nai45',label:'经典',urls:_eldMakeCdnUrls(_ELD_PORTRAIT4_BASES,canon+'.webp')});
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
if(st==='nai5b'||st==='nai5'||st==='nai45'){for(var is=0;is<vs.length;is++){if(vs[is].style===st)return vs[is];}}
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
topWin.__eldGetPortraitUrls=_eldGetPortraitUrls;
topWin.__eldGetPortraitVariants=_eldGetPortraitVariants;
topWin.__eldPickPortraitVariant=_eldPickPortraitVariant;
topWin.__eldGetVnStyle=_eldGetVnStyle;
topWin.__eldGetVnPins=_eldGetVnPins;
topWin.__eldSetVnPin=_eldSetVnPin;
topWin.__eldFetchNai5Manifest=_eldFetchNai5Manifest;
topWin.__eldPortraitSet=Object.keys(_ELD_PORTRAIT_SET);
topWin.__eldPortrait2Set=Object.keys(_ELD_PORTRAIT2_SET);
topWin.__eldPortrait4Set=_ELD_PORTRAIT4_SET;
topWin.__eldPortraitAlias=_ELD_PORTRAIT_ALIAS;
try{if(!topWin.__eldNai5Mf||!topWin.__eldNai5bMf)setTimeout(function(){_eldFetchNai5Manifest(false);},300);}catch(e){}
topWin.__eldFacTheme=_ELD_FAC_THEME;
var _ELD_LOC_BASES=_ELD_PORTRAIT_BASES.map(function(u){return u.replace('/portraits/','/locations/');});
var _ELD_LOC_MATCH=[["est_baron_west","est_baron_west","晨露领·白石男爵庄园","晨露领|白石男爵庄园|白石男爵堡","h"],["est_viscount_mid","est_viscount_mid","银溪南岸·子爵商道庄园","银溪南岸|子爵商道庄园|狮心子爵堡","h"],["est_count_inner","est_count_inner","紫薇晴坡·伯爵大庄园","紫薇晴坡|伯爵大庄园|紫薇晴坡伯爵堡","h"],["est_holy_grant","est_holy_grant","白百合圣赐庄园","白百合圣赐庄园|白百合圣辉堡","h"],["est_holydk_fort","est_holydk_fort","圣焰龙堡大领","圣焰龙堡","d"],["est_freehold","est_freehold","灰风自由自治领·灰风自由寨","灰风自由寨|灰风自由自治领|灰风自由领","n"],["est_drg_cliff","est_drg_cliff","霜焰悬崖栖巢","霜焰悬崖栖巢|霜焰栖巢","d"],["est_drg_keep","est_drg_keep","赤曜秘窟龙堡","赤曜秘窟龙堡|赤曜龙堡","d"],["est_blood_manor","est_blood_manor","绯雾暗夜庄园·绯雾血堡","绯雾暗夜庄园|绯雾血堡|绯雾庄园","m"],["est_shop_mid","est_shop_mid","金穗微风商行","金穗微风商行","n"],["est_guild_cross","est_guild_cross","鎏金驼铃商行","鎏金驼铃商行","n"],["est_ship_sloop","est_ship_sloop","“星帆号”单桅武装快船","星帆号","s"],["est_ship_brig","est_ship_brig","“破浪号”双桅武装商船","破浪号","s"],["dg_mossmine","dg_mossmine","一阶·苔石狼嗥古矿窟","苔石狼嗥古矿窟|苔石矿窟|荒草狼穴|废弃苔藓矿洞|灰岩狼穴","n"],["dg_sluice","dg_sluice","二阶·潮蚀沉钟旧水闸","潮蚀沉钟旧水闸|沉钟旧闸|沉船旧闸|断塔毒蛛地窟","s"],["dg_sunspire","dg_sunspire","三阶·炽沙日轮太阳碑廊","炽沙日轮太阳碑廊|灼沙太阳碑廊|太阳碑廊|炽沙碑廊","d"],["dg_frostlair","dg_frostlair","四阶·冰脊古龙眠寒窟","冰脊古龙眠寒窟|冰脊古代龙眠秘窟|古龙眠寒窟|冰脊寒窟","d"],["dg_starabyss","dg_starabyss","五阶·太古星辉裂隙深渊","太古星辉裂隙深渊|星辉裂隙深渊|深渊裂隙地窟","c"],["abyss_canyon","abyss_canyon","深渊峡谷 · 堕落龙渊","深渊峡谷|极北深渊裂谷|堕落龙渊|诺克蒂娅的龙巢","d"],["und_prison","und_prison","铁棘塔B1潮汐水牢","铁棘塔.*水牢|潮汐水牢|B1.*水牢","h"],["bld_broken_spear","bld_broken_spear","罗布尔·断矛酒馆","断矛酒馆|断矛酒肆|罗布尔酒馆","n"],["bld_silver_bell","bld_silver_bell","圣都·银铃旅店","银铃旅店|“银铃”旅店","h"],["bld_broken_anchor","bld_broken_anchor","潮风港·断锚水手酒馆","断锚水手酒馆|断锚酒馆","s"],["bld_bridge_inn","bld_bridge_inn","银溪渡·桥头旅店","桥头旅店","h"],["bld_shadow_lounge","bld_shadow_lounge","夜宴王都·星月暗影酒廊","星月暗影酒廊|暗影集市酒廊|暗影酒廊","m"],["bld_royal_palace","bld_royal_palace","圣都·圣辉皇宫与蔷薇御花园","圣辉皇宫|蔷薇御花园","h"],["bld_grand_cathedral","bld_grand_cathedral","圣都·大圣堂中枢与白百合禁区","大圣堂|白百合禁区|圣母寝殿|白荆棘圣殿","h"],["bld_guild_hq","bld_guild_hq","圣都·冒险者协会总署(星盘母殿)","冒险者协会总署|星盘母殿|圣都冒险者协会","h"],["bld_magic_academy","bld_magic_academy","圣都·皇家魔导学院与星象魔导塔","皇家魔导学院|星象魔导塔|魔导学院","h"],["bld_maid_manor","bld_maid_manor","圣都·白石专属女仆公馆","白石专属女仆公馆|白石女仆公馆|白石女仆协会总馆|女仆公馆","h"],["bld_dew_contract","bld_dew_contract","圣都·晨露自愿契约所","晨露自愿契约所|晨露契约所","h"],["bld_auction_hall","bld_auction_hall","圣都·鎏金穹顶大拍卖行","鎏金穹顶|大拍卖行|皇家商会总行|万国金秤大道","h"],["bld_ironthorn_prison","bld_ironthorn_prison","圣都·铁棘塔海崖重刑狱","铁棘塔","h"],["bld_gwen_shop","bld_gwen_shop","学者巷·莓霜针线屋","莓霜针线屋|甜心裁缝铺","h"],["bld_rusty_key","bld_rusty_key","罗布尔·锈钥匙地下黑市","锈钥匙|罗布尔黑市|地下黑市","n"],["bld_dwarf_forge","bld_dwarf_forge","黑炉街·索林矮人锻造坊","矮人锻造坊|铜须铁匠铺|黑炉街","n"],["bld_palemoon_keep","bld_palemoon_keep","血雾带·苍月孤堡","苍月孤堡","m"],["bld_elf_throne","bld_elf_throne","翡翠林海·精灵树冠王庭","树冠王庭|银叶王座|精灵王庭|精灵王宫","e"],["bld_obsidian_throne","bld_obsidian_throne","黑曜魔宫·绯月王座厅","绯月王座厅|黑曜魔宫(?!·夜宴王都)","m"],["bld_molten_hall","bld_molten_hall","赤焰王庭·熔金殿堂","熔金殿堂|龙眠黑曜宫|玫瑰露台","d"],["und_sewer","und_sewer","圣都旧城排水道·古墓","地下排水道|旧城排水道|旧城区排水道|圣都排水道|沉钟暗市|旧日地下墓穴","h"],["und_crack","und_crack","黑暗森林地裂暗道","地裂暗道|黑曜地裂","m"],["und_blood","und_blood","绯雾暗渠秘道","绯雾暗渠|苍月秘道","m"],["und_drow","und_drow","幽暗地渊·黑曜蕈城","黑曜蕈城|幽暗地渊|暗月渊都|主母议会殿","m"],["und_temple","und_temple","沉没星辉神殿地下裂隙","沉没星辉神殿|星辉裂隙深渊|星辉祭坛","c"],["bld_bell_tree","bld_bell_tree","绯铃花海 · 听风铃树","听风铃树|听风古树|听风铃","n"],["bld_honey_gallery","bld_honey_gallery","绯铃花海 · 晒蜜玻璃廊","晒蜜玻璃廊|原木风栅|晒蜜廊","n"],["bld_salt_pavilion","bld_salt_pavilion","绯铃花海 · 岩盐石桌花亭","岩盐石桌花亭|岩盐花亭|石桌花亭","n"],["bld_bell_village","bld_bell_village","绯铃花海 · 花藤角魔木屋群","花藤角魔木屋|悬铃风车廊|角魔木屋","n"],["bell_meadow","bell_meadow","绯铃花海 · 晨露牧风原","绯铃花海|晨露牧风原|绯铃角魔聚落","n"],["bld_mirror_ice","bld_mirror_ice","寒镜雪洼 · 寒镜蓝冰台","寒镜蓝冰台|蓝冰台|镜面冰台","n"],["bld_snow_brewery","bld_snow_brewery","寒镜雪洼 · 霜米冰窟酒坊","霜米冰窟酒坊|冰窟酒坊|雪兔酿酒坊","n"],["bld_frost_rice","bld_frost_rice","寒镜雪洼 · 冰泉雪米梯田","冰泉雪米梯田|雪米梯田|雪米田","n"],["bld_rabbit_igloo","bld_rabbit_igloo","寒镜雪洼 · 毛皮雪屋群","雪兔毛皮雪屋|冰崖雪屋|雪兔雪屋","n"],["snow_rabbit_hollow","snow_rabbit_hollow","寒镜雪洼 · 霜米冰窟","寒镜雪洼|霜米冰窟|雪兔洼","n"],["bld_oak_dewhall","bld_oak_dewhall","铃兰荫林 · 巨橡树心集露厅","巨橡树心集露厅|树心集露厅|集露厅","e"],["bld_lily_moss","bld_lily_moss","铃兰荫林 · 铃兰晨露苔台","铃兰晨露苔台|晨露苔台|铃兰苔台","e"],["bld_pinecone_granary","bld_pinecone_granary","铃兰荫林 · 树顶松果储粮屋","树顶松果储粮屋|松果储粮屋|松果屋","e"],["bld_fairy_spring","bld_fairy_spring","铃兰荫林 · 萤火聚灵泉","萤火晨露聚灵泉|聚灵泉|花苞藤亭","e"],["lily_fairy_glade","lily_fairy_glade","铃兰荫林 · 橡果微光谷","铃兰荫林|橡果微光谷|妖精微光谷","e"],["amber_post","amber_post","风语长原 · 琥珀商道驿站","琥珀商道驿站|古巨石阵|琥珀驿站|风蚀巨石阵","n"],["sunken_temple","sunken_temple","风语长原 · 沉没星辉神殿遗迹","沉没星辉神殿遗迹|星辉神殿遗迹|星辉遗迹","n"],["wheat_bridge","wheat_bridge","风语长原 · 麦穗岗与断桥村","麦穗岗|断桥村","h"],["ash_outpost","ash_outpost","风语长原 · 灰烬营与蚀月哨","灰烬营|蚀月哨","m"],["moonlight_altar","moonlight_altar","翡翠林海 · 月光祭坛与生命泉眼","月光祭坛|生命泉眼|精灵圣泉","e"],["sigh_outpost","sigh_outpost","翡翠林海 · 叹息古林巡逻哨所","叹息古林|叹息巡逻哨所|精灵巡逻哨所","e"],["glow_flower_valley","glow_flower_valley","翡翠高原 · 荧光花谷","荧光花谷|星露花亭|月华共鸣灵池","e"],["mist_deer_valley","mist_deer_valley","翡翠高原 · 雾隐鹿谷","雾隐鹿谷|百草雾屋|苔藓茸角工坊|灵泉暖浴池","e"],["hot_spring_drg","hot_spring_drg","极北龙域 · 炽泉栖谷","炽泉栖谷|龙翼温泉镇|巨龙熔泉","d"],["rotbone_hills","rotbone_hills","荒野 · 腐骨地穴与灰岩丘陵","腐骨地穴|灰岩丘陵营地|灰岩丘陵","m"],["harpy_cliff","harpy_cliff","魔境东缘 · 风啸云崖与羽冠悬巢","风啸云崖|羽冠悬巢","n"],["slime_cavern","slime_cavern","无垠大平原地下 · 虹光钟乳溶洞","虹光钟乳溶洞|凝胶秘沼","m"],["dream_abyss","dream_abyss","永夜魔境 · 裂梦迷渊","裂梦迷渊","m"],["purple_mist_valley","purple_mist_valley","永夜魔境 · 紫雾幻谷与魅影庄园","紫雾幻谷|魅影庄园|夜昙幻梦汤屋","m"],["bone_wastes","bone_wastes","永夜魔境 · 永眠骸骨荒原与冥府骨殿","永眠骸骨荒原|冥府骨殿|骸骨荒原","m"],["bld_dawn_plaza","bld_dawn_plaza","圣都 · 青铜钟楼与晨曦广场","晨曦广场|青铜钟楼|白荆棘圣像","h"],["bld_healing_house","bld_healing_house","圣都 · 圣都施疗院","圣都施疗院|白百合救济院|施疗院","h"],["bld_inquisition","bld_inquisition","圣都 · 异端审问庭驻所","异端审问庭驻所|审问庭驻所|抑魔黑曜地牢","h"],["bld_goldscale_hq","bld_goldscale_hq","圣都 · 万国金秤大道与皇家商会总行","万国金秤大道|皇家商会总行|金秤大道","h"],["bld_knight_arena","bld_knight_arena","圣都 · 圣银骑士团演武场","圣银骑士团演武场|圣银演武场|骑士团校场","h"],["bld_grand_theater","bld_grand_theater","圣都 · 圣火湾大剧场","圣火湾大剧场|圣火大剧场","h"],["bld_royal_library","bld_royal_library","圣都 · 皇家大图书馆","皇家大图书馆|绯红丝绒夜宴沙龙|白石执事行会","h"],["bld_sunken_market","bld_sunken_market","圣都 · 下城沉钟暗市","沉钟暗市","h"],["bld_iron_shackle","bld_iron_shackle","罗布尔 · 南门泥街与“铁枷”奴隶场","铁枷奴隶场|南门泥街|铁枷商会|奴隶场","n"],["bld_robul_guild","bld_robul_guild","罗布尔 · 冒险者协会大厅","罗布尔冒险者协会|罗布尔协会|边境协会大厅","n"],["bld_graystone_market","bld_graystone_market","罗布尔 · 灰石百族杂货市","灰石百族杂货市|灰石杂货市|百族杂货市","n"],["bld_goldwheat_inn","bld_goldwheat_inn","橡木开拓镇 · “金麦穗”酒馆与早市","金麦穗酒馆|金麦穗|橡木早市","h"],["bld_drg_forge","bld_drg_forge","龙脊王城 · 火山地热锻造坊","地热锻造坊|万翼栖廊|龙脊锻坊|鎏金宝窟鉴赏行","d"],["bld_shadow_alchemy","bld_shadow_alchemy","夜宴王都 · 暗影炼金工坊","暗影炼金工坊","m"],["bld_mirage_tower","bld_mirage_tower","绯砂绿洲 · 千帆沙港与赤狐幻蜃楼","赤狐幻蜃楼|幻蜃楼","n"],["bld_core_anvil","bld_core_anvil","铁砧堡 · 地心天砧大熔炉","地心天砧|大熔炉","n"],["bld_star_library","bld_star_library","阿卡迪亚 · 星辉大书库","星辉大书库|星辉秘塔书库","n"],["bld_gear_wheel","bld_gear_wheel","科洛诺斯 · 星轨巨轮工坊","星轨巨轮","n"],["bld_alchemy_spire","bld_alchemy_spire","奥蕾莉亚 · 琉璃炼金圣塔","琉璃炼金圣塔|琉璃圣塔","h"],["bld_velvet_loom","bld_velvet_loom","维尔薇特 · 银梭纺都华服圣殿","华服圣殿|银梭纺都华服圣殿","h"],["bld_azure_feast","bld_azure_feast","蔚蓝港 · 东海饕餮渔火大食街","饕餮渔火|东海大食街|蔚蓝食街","s"],["bld_star_sanctum","bld_star_sanctum","星陨悬庭 · 星母圣殿内殿与母池","星母圣殿内殿|星辉母池|星穹王座","c"],["wonder_cathedral","wonder_cathedral","奇观 · 白百合星辉大圣堂","白百合星辉大圣堂","h"],["wonder_council","wonder_council","奇观 · 万族议会穹顶","万族议会穹顶","n"],["wonder_lighthouse","wonder_lighthouse","奇观 · 太古海神灯塔","太古海神灯塔","s"],["wonder_dragonhall","wonder_dragonhall","奇观 · 赤曜星辰龙殿","赤曜星辰龙殿","d"],["wonder_goldtower","wonder_goldtower","奇观 · 金秤圣贸总塔","金秤圣贸总塔","h"],["wonder_starship","wonder_starship","奇观 · 太古星帆旗舰核心","太古星帆核心|太古星帆旗舰","s"],["wonder_bloodtemple","wonder_bloodtemple","奇观 · 永夜绯月圣殿","永夜绯月圣殿","m"],["est_npc_ironoak","est_npc_ironoak","铁橡男爵庄园（加雷斯领）","铁橡男爵庄园|铁橡石堡","h"],["est_npc_crystal","est_npc_crystal","琉璃泉伯爵庄园（艾薇琳领）","琉璃泉伯爵庄园|琉璃泉庄园","h"],["est_npc_goldwheat","est_npc_goldwheat","金穗白玉公爵堡领（格温多琳领）","金穗白玉公爵堡|金穗白玉堡","h"],["est_npc_blackreef","est_npc_blackreef","黑礁海崖侯爵庄园（卡珊德拉领）","黑礁海崖侯爵庄园|黑礁海崖庄园","h"],["est_npc_eveningwine","est_npc_eveningwine","月光晚风子爵庄园（艾莉诺领）","月光晚风子爵庄园|月光晚风庄园","h"],["est_npc_silverbridge","est_npc_silverbridge","银桥伯爵河谷堡（洛兰领）","银桥伯爵河谷堡|银桥河谷堡","h"],["est_npc_whitelaw","est_npc_whitelaw","白石天平庄园（奥古斯都领）","白石天平庄园","h"],["est_npc_blackthorn","est_npc_blackthorn","黑荆棘巡礼庄园（薇薇安领）","黑荆棘巡礼庄园|圣银黑荆棘小堡","h"],["est_npc_whitedew","est_npc_whitedew","白露百合圣庄（赛西莉亚领）","白露百合圣庄","h"],["est_npc_whitelion","est_npc_whitelion","白狮曙光堡庄（克蕾雅领）","白狮曙光堡庄|白狮曙光堡","h"],["est_npc_dawnwind","est_npc_dawnwind","晨风羽箭猎庄（洛琳领）","晨风羽箭猎庄","h"],["est_npc_moonpigeon","est_npc_moonpigeon","月影白鸽小筑（赛琳领）","月影白鸽小筑","h"],["est_npc_goldstar","est_npc_goldstar","曜金星辉庄园（索菲亚领）","曜金星辉庄园","h"],["est_npc_quietbell","est_npc_quietbell","静铃符文小庄（诺拉领）","静铃符文小庄","h"],["sky_halo","holy_cap","白荆棘天穹光环","白荆棘天穹光环|天穹光环","c"],["sky_rift","rift_lake","界隙高空时空裂缝","界隙高空|时空裂缝|时空裂隙|裂隙天瀑","c"],["sky_fall","sky_fall","悬空天瀑·虹环灵池","悬空天瀑|虹环灵池","c"],["sky_thermal","sky_thermal","龙域地热升流航道","地热升流|升流航道","c"],["sky_keep","cloud_keep","断云赤棘空堡(空坪)","断云赤棘空堡[^\\n]*空坪|断云空堡[^\\n]*空坪|空坪","c"],["sky_sat","sky_sat","七浮岩·云牧草甸","七浮岩|云牧草甸|云雾暖泉|星辉矿簇|太古禁殿","c"],["sea_fogreef","sea_fogreef","沉雾黑礁湾","沉雾黑礁湾|黑礁湾|雾锚暗坞","s"],["sea_wreck","sea_wreck","迷雾沉船坟场","迷雾沉船坟场|沉船坟场","s"],["sea_atoll","sea_atoll","星陨环礁","星陨环礁","s"],["sea_crimson","sea_crimson","赤礁自由港","赤礁自由港|碎礁黑港|碎礁深海沟|东海暗礁带","s"],["sea_brokenanchor","sea_brokenanchor","断锚流放岛","断锚流放岛|流放岛|黑旗议会|血潮角斗场","s"],["sea_tidewhisper","sea_tidewhisper","潮歌雾礁市","潮歌雾礁市|雾礁市|海渊浮市|潮汐暗拍亭","s"],["sea_sailbay","sea_sailbay","风帆荒湾（自由建港锚地）","风帆荒湾|风帆湾|荒湾木栈","n"],["sea_mermaid","sea_mermaid","海底人鱼宫殿","海底人鱼宫殿|人鱼宫殿|千丈光珊瑚塔","s"],["amber_wine","amber_wine","晚风谷·琥珀酿酒镇","琥珀酿酒镇|琥珀酿酒|晚风谷酿酒","h"],["whitedew_abbey","whitedew_abbey","白露溪·圣泉修道院镇","圣泉修道院镇|白露溪|圣泉修道院|白露百合","h"],["birch_farm","birch_farm","白桦农庄·溪谷伐木村","白桦农庄|溪谷伐木村|外围村落带","h"],["herb_village","herb_village","百草坡·药香村","百草坡|药香村","h"],["lily_valley","lily_valley","三叶草谷·铃兰村","三叶草谷|铃兰村","h"],["windmill_town","windmill_town","云絮原·风车牧羊镇","云絮原|风车牧羊镇|牧羊镇","h"],["coldpine","coldpine","寒松堡·矿冶镇","寒松堡|矿冶镇","h"],["mistpine","mistpine","雾松里·温泉驿镇","雾松里|温泉驿镇|雾松","h"],["starfall_mine","starfall_mine","落星矿镇·辉石谷","落星矿镇|辉石谷","h"],["sea_azure","azure_port","蔚蓝港·鲜鳞湾","蔚蓝港[·•]鲜鳞湾","h"],["freshscale","freshscale","鲜鳞湾·渔火村","鲜鳞湾|渔火村|白沙赶海村","h"],["seabuckthorn","seabuckthorn","沙棘驿·驼铃镇","沙棘驿|驼铃镇","h"],["holy_cap","holy_cap","圣都·圣辉城","圣都|圣辉城|圣城|白石之都|圣辉皇宫|蔷薇御花园|圣都皇宫|大圣堂|圣母寝殿|白百合禁区|白百合|圣银骑士团|白荆棘圣殿|圣都演武场|圣辉演武场|皇宫演武场|圣裔|内寝殿|晨曦广场|青铜钟楼|红瓦平民坊|钟声里|圣火港|圣火湾|晨露集市|晨露百货|金鸢尾|学者巷|常春藤|白石市政厅|高等法院|白石女仆公馆|白石专属女仆公馆|女仆公馆|白石执事行会|执事行会|晨露契约所|晨露自愿契约所|施疗院|救济院|收容所|慈幼|审问庭|督查院|巡查司|银铃旅店|白石工坊街|铁棘塔|金秤大道|皇家商会|铸币局|大拍卖行|皇家魔导|魔导学院|魔导塔|圣都大图书馆|皇家大图书馆|绯红丝绒|假面沙龙|官署|检控司|度支司|典仪院|审计署|白石天平|黑荆棘|月影白鸽|静铃符文|圣银蔷薇|圣枪白石|协会总署|星盘母殿|审判石碑|圣都内城|圣辉内城|圣都中城|圣辉中城|圣都下城|圣辉下城|圣都外环|圣辉外环","h"],["oak_town","oak_town","橡木开拓镇","橡木开拓镇|橡木|西境边防|橡木边防|金麦穗|老兵铁匠铺|铁橡男爵|铁橡庄园|铁橡堡|晨风羽箭|羽箭猎庄|青石镇边|晨露领|白石男爵堡|西境开拓带","h"],["root_market","root_market","树根集市·雾隐鹿谷","树根集市|雾隐鹿谷|灵泉林地|鹿谷|百草雾屋|灵泉暖浴池|浣纱溪|茸角工坊|苔藓茸角|古桦篝火坪|雾幕守望哨塔|静谧鹿角林|鹿角林|叹息古林|荧光花谷|星露花亭|月华共鸣","e"],["blood_castle","blood_castle","绯月古堡·紫雾幻谷","绯月古堡|苍月孤堡|绯雾血堡|绯雾庄园|绯雾暗夜庄园|紫雾幻谷|魅影庄园|裂梦迷渊|梦晶断崖|血雾带|夜昙梦雾|夜昙幻梦|夜昙汤屋|梦舞剧场|调香阁|紫晶温巢|血族古堡","m"],["bell_city","bell_city","晨钟城·晚风谷","晨钟城|金穗原|晚风谷|金穗庄园|金穗白玉|金穗堡|公爵堡|月光晚风|月光葡萄|紫薇晴坡|伯爵堡|内环腹地","h"],["centaur_plain","centaur_plain","苍风圣原","苍风圣原|奔雷古高原|万蹄风环都|风息圣泉|千矛竞速|鞍铠圣坊|琥珀商道|风语长原|无垠大平原|麦穗岗|断桥村|古巨石阵|虹光钟乳溶洞|凝胶秘沼|灰岩丘陵|灰岩营地","n"],["aurelia","aurelia","奥蕾莉亚","奥蕾莉亚|琉璃泉城|琉璃泉|百草谷|琉璃药香|药香女仆|炼金公会|炼金之都|琉璃庄园|琉璃堡|曜金星辉|曜金庄园","h"],["dark_palace","dark_palace","黑曜魔宫·夜宴王都","黑曜魔宫|夜宴王都|暗影集市|绯月王座厅|断剑禁塔|暗影炼金|深渊魔导|夜宴暗影斗技场|鬼火赌坊|魔境夜巷|魔王宫|魔族王都","m"],["frostiron","frostiron","霜铁要塞","霜铁要塞|北线长城|驯龙高塔|白狮曙光|霜铁镇北|龙骑停机坪|飞龙高塔|北境防线|霜铁","h"],["world_tree","world_tree","世界神树·翡翠林海","世界神树|翡翠林海|树冠王庭|银叶王座|月光祭坛|生命泉眼|精灵圣泉|翡翠高原|精灵王国|银蜜采花村|星露织风|古树回音","e"],["snake_valley","snake_valley","盘蛇温泉谷·骸骨荒原","盘蛇温泉谷|硫磺暖沼|暖沼|草药岩棚|黑曜哨崖|暖泉浅池|永眠骸骨荒原|骸骨荒原|冥府骨殿|乱葬岗|死灵禁区","m"],["star_well","star_well","星月古井驿（赤狐夜行水驿）","星月古井驿|星月古井|古井驿|沙海观星驿","n"],["redrock_lion","redrock_lion","红岩狮垒·烈阳石村","红岩狮垒|烈阳石村|狮裔部落","n"],["amber_salt","amber_salt","琥珀盐泉村（盐泉海陆聚落）","琥珀盐泉村|琥珀盐泉|盐泉村","n"],["bone_gorge","bone_gorge","枯骨沙峡·沙盗黑市营","枯骨沙峡|沙盗黑市营|沙盗黑市|流沙黑市","n"],["crimson_desert","crimson_desert","赤沙大荒漠·绯砂绿洲","赤沙大荒漠|鎏金沙海|绯砂绿洲|幻蜃楼|烈阳砺刃场|烈阳斗技场|千帆沙港|绯砂夜市","n"],["twilight_pass","twilight_pass","暮色峡谷·风啸云崖","暮色峡谷|魔狼营地|风啸云崖|羽冠悬巢|暖羽织巢|云海晒果|风铃空中邮站|暮色狼骨街|灰烬营|蚀月哨","m"],["sky_court","sky_court","星陨悬庭·星母圣殿","星陨悬庭|浮空列岛|浮空岛|星母圣殿|星辉白玉城|断云检戒台|云幕星障|观星书库|星茶露台|星辉母池","c"],["robul","robul","罗布尔","罗布尔|断矛|黑炉街|锈钥匙|铁枷|南门泥街|灰石百族杂货市|百族杂货市|金秤百族货栈|铜须铁匠铺","n"],["dragon_city","dragon_city","龙脊王城","龙脊王城|地热锻造坊|炽泉栖谷|万翼栖廊|巨龙熔泉|鎏金宝窟|宝窟鉴赏行|龙脊外市|龙翼温泉镇","d"],["silverfrost","silverfrost","银霜镇","银霜镇|凛冬圣脊|寒风孤崖|磐岩矿营|雪狐冰晶工坊|雪山温泉驿|磐岩热酒窟|寒带商镇|银霜","n"],["mirror_lake","mirror_lake","天镜圣湖·银溪渡","天镜圣湖|银溪渡|银溪|银波行旅|银桥伯爵|银桥河谷堡|银桥堡|桥头旅店","h"],["dark_forest","dark_forest","黑暗森林·蛛网宫","黑暗森林|蛛网巢穴|蛛网织命|腐骨地穴|菌灯夜茶|吊篮集市|银丝织造|千丝树冠|暗夜密林","m"],["red_court","red_court","赤焰王庭","赤焰王庭|熔金殿堂|龙眠黑曜宫|火山熔岩带|玫瑰露台|蒂娜皇室|雷炎熔岩裂谷|极北荒崖","d"],["chronos","chronos","科洛诺斯","科洛诺斯|齿轮重镇|辉石深层矿道|蘑菇烤窑|发条城|技师之都","n"],["velvet","velvet","维尔薇特","维尔薇特|银梭纺都|银梭礼仪|银梭大道|裁缝之都","h"],["snow_post","snow_post","雪线哨站","雪线哨站|黑曜堡垒|碎石谷|冻原霜火|霜焰悬崖栖巢|极北雪线南崖","d"],["frost_dome","frost_dome","霜花暖穹","霜花暖穹|极光玻璃村|幼龙托育苑|白龙酿酒花房|白龙家园","d"],["ice_canyon","ice_canyon","冰晶峡谷","冰晶峡谷|极光结界塔|冰晶矿脉|冰晶矿洞|白龙领|极夜冰雷秘谷","d"],["silveranchor","silveranchor","银锚湾","银锚湾|海务总署|百船坞|海风女仆分署|银锚船坞|远洋母港","h"],["rift_lake","rift_lake","界隙天坠湖","界隙天坠湖|天坠湖|无源星湖|裂穹之镜|悬空裂隙天瀑","c"],["arcadia","arcadia","阿卡迪亚","阿卡迪亚|星辉秘塔|附魔之都|铭文公会|星辉大书库","n"],["moonhook","moonhook","月钩岬","月钩岬|垂钓港镇|百竿栈桥|海盐鱼汤馆|海钓公会","h"],["warcry","warcry","战歌原野","战歌原野|霜蹄部落|断崖废堡|战歌角斗场|霜蹄","n"],["tidewind","tidewind","潮风港","潮风港|海鸥湾|潮风海风|断锚水手|靖波海湾","h"],["azure_port","azure_port","蔚蓝港","蔚蓝港|料理之都|美食家公会|美食公会|蔚蓝","h"],["cloud_keep","cloud_keep","断云赤棘空堡","断云赤棘空堡|断云空堡|赤棘空堡|裂云峰","h"],["starbay_main","starbay_main","碎星海湾·人鱼海域入口","碎星海湾|人鱼海域|星光浅湾|珊瑚浅湾","s"],["dragon_nest","dragon_nest","炽光龙巢","炽光龙巢|陨星孵育谷|龙巢暖崖|龙巢","d"],["whitestone","whitestone","白石关","白石关|扼喉要塞|入京关隘|帝国海关","h"],["thunder_step","thunder_step","雷鸣岩阶","雷鸣岩阶|暴风豪饮营|龙脊斗技坑","d"],["anvil","anvil","铁砧堡","铁砧堡|锻造之都|地心天砧|铁砧","n"],["dragon_cliff","dragon_cliff","陨龙圣崖","陨龙圣崖|龙语石碑林|太古龙语","d"],["sea_tidewind","tidewind","潮风港军港","潮风港|海鸥湾","h"],["sea_starbay","starbay_main","碎星海湾","碎星海湾","s"],["sea_anchor","silveranchor","银锚湾远洋母港","银锚湾","h"],["sea_moon","moonhook","月钩岬海钓浅海","月钩岬","h"]];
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
var _ELD_SHOP_LOC_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5a960ab1bdcb6423247672e070c66232a6a48a51/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5a960ab1bdcb6423247672e070c66232a6a48a51/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5a960ab1bdcb6423247672e070c66232a6a48a51/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-3/5a960ab1bdcb6423247672e070c66232a6a48a51/locations/'
];
var _ELD_SHOP_LOC_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["shop_smith", "shop_alch", "shop_cafe", "shop_lux", "shop_mount", "shop_pawn"]);
var _ELD_NIGHT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["amber_post", "ash_outpost", "bell_meadow", "bld_alchemy_spire", "bld_azure_feast", "bld_bell_tree", "bld_bell_village", "bld_core_anvil", "bld_dawn_plaza", "bld_drg_forge", "bld_fairy_spring", "bld_frost_rice", "bld_gear_wheel", "bld_goldscale_hq", "bld_goldwheat_inn", "bld_grand_theater", "bld_graystone_market", "bld_healing_house", "bld_honey_gallery", "bld_inquisition", "bld_iron_shackle", "bld_knight_arena", "bld_lily_moss", "bld_mirage_tower", "bld_mirror_ice", "bld_oak_dewhall", "bld_pinecone_granary", "bld_rabbit_igloo", "bld_robul_guild", "bld_royal_library", "bld_salt_pavilion", "bld_snow_brewery", "bld_star_library", "bld_star_sanctum", "bld_velvet_loom", "est_npc_blackreef", "est_npc_blackthorn", "est_npc_crystal", "est_npc_dawnwind", "est_npc_eveningwine", "est_npc_goldstar", "est_npc_goldwheat", "est_npc_ironoak", "est_npc_moonpigeon", "est_npc_quietbell", "est_npc_silverbridge", "est_npc_whitedew", "est_npc_whitelaw", "est_npc_whitelion", "glow_flower_valley", "harpy_cliff", "hot_spring_drg", "lily_fairy_glade", "mist_deer_valley", "moonlight_altar", "rotbone_hills", "sigh_outpost", "snow_rabbit_hollow", "sunken_temple", "wheat_bridge", "wonder_cathedral", "wonder_council", "wonder_dragonhall", "wonder_goldtower", "wonder_lighthouse", "wonder_starship","shop_smith", "shop_alch", "shop_cafe", "shop_lux", "shop_mount", "shop_pawn","star_well", "redrock_lion", "amber_salt", "bone_gorge", "est_baron_west", "est_viscount_mid", "est_count_inner", "est_holy_grant", "est_holydk_fort", "est_freehold", "est_drg_cliff", "est_drg_keep", "est_shop_mid", "est_guild_cross", "est_ship_sloop", "est_ship_brig","holy_cap","robul","oak_town","mirror_lake","bell_city","aurelia","arcadia","chronos","velvet","anvil","azure_port","freshscale","tidewind","moonhook","silveranchor","frostiron","silverfrost","dragon_city","crimson_desert","starbay_main","ice_canyon","frost_dome","dragon_nest","dragon_cliff","snow_post","thunder_step","red_court","cloud_keep","whitestone","amber_wine","whitedew_abbey","herb_village","lily_valley","windmill_town","seabuckthorn","coldpine","mistpine","starfall_mine","birch_farm","warcry","centaur_plain","rift_lake","world_tree","root_market","snake_valley","sky_court","sky_sat","sky_fall","sky_thermal","sea_crimson","sea_wreck","sea_atoll","sea_fogreef","sea_brokenanchor","sea_tidewhisper","sea_sailbay","bld_royal_palace","bld_grand_cathedral","bld_guild_hq","bld_magic_academy","bld_maid_manor","bld_dew_contract","bld_auction_hall","bld_ironthorn_prison","bld_gwen_shop","bld_silver_bell","bld_broken_spear","bld_dwarf_forge","bld_rusty_key","bld_broken_anchor","bld_bridge_inn","bld_obsidian_throne","bld_shadow_lounge","bld_palemoon_keep","bld_elf_throne","bld_molten_hall"]);
var _ELD_PARENT_BLDS={"holy_cap":{"n":"圣都·圣辉城","f":"h","b":[["bld_royal_palace","👑","圣辉皇宫"],["bld_grand_cathedral","⛪","大圣堂中枢"],["bld_guild_hq","⚔️","协会总署"],["bld_magic_academy","🔮","魔导学院"],["bld_maid_manor","🫖","女仆公馆"],["bld_dew_contract","📜","晨露契约所"],["bld_auction_hall","⚖️","鎏金拍卖行"],["bld_ironthorn_prison","⛓️","铁棘塔"],["bld_gwen_shop","🍰","莓霜针线屋"],["bld_silver_bell","🔔","银铃旅店"],["est_holy_grant","✨","白百合圣赐庄园"],["bld_dawn_plaza","🔔","晨曦广场"],["bld_healing_house","🏥","圣都施疗院"],["bld_inquisition","⚖️","审问庭驻所"],["bld_goldscale_hq","💰","金秤大道总行"],["bld_knight_arena","🛡️","圣银演武场"],["bld_grand_theater","🎭","圣火湾大剧场"],["bld_royal_library","📚","皇家大图书馆"],["bld_sunken_market","🕳️","沉钟暗市"],["est_npc_blackthorn","🖤","黑荆棘巡礼庄园"],["est_npc_whitelaw","⚖️","白石天平庄园"],["est_npc_moonpigeon","🕊️","月影白鸽小筑"],["est_npc_quietbell","🎐","静铃符文小庄"],["est_npc_blackreef","🌊","黑礁海崖庄园"]]},"robul":{"n":"罗布尔","f":"n","b":[["bld_broken_spear","🍺","断矛酒馆"],["bld_dwarf_forge","⚒️","矮人锻造坊"],["bld_rusty_key","🗝️","锈钥匙黑市"],["est_freehold","🏕️","灰风自由寨"],["est_guild_cross","💰","鎏金驼铃商行"],["bld_iron_shackle","⛓️","铁枷奴隶场"],["bld_robul_guild","⚔️","罗布尔协会"],["bld_graystone_market","🧺","灰石百族杂货市"]]},"tidewind":{"n":"潮风港","f":"s","b":[["bld_broken_anchor","⚓","断锚酒馆"]]},"mirror_lake":{"n":"天镜圣湖·银溪渡","f":"h","b":[["bld_bridge_inn","🌉","桥头旅店"],["est_viscount_mid","🏰","银溪子爵庄园"],["est_shop_mid","⚖️","金穗微风商行"],["est_npc_silverbridge","🌉","银桥伯爵河谷堡"]]},"dark_palace":{"n":"黑曜魔宫·夜宴王都","f":"m","b":[["bld_obsidian_throne","👑","绯月王座厅"],["bld_shadow_lounge","🍸","暗影酒廊"],["bld_shadow_alchemy","🧪","暗影炼金坊"]]},"blood_castle":{"n":"绯月古堡·紫雾幻谷","f":"m","b":[["bld_palemoon_keep","🌙","苍月孤堡"],["est_blood_manor","🦇","绯雾暗夜血堡"]]},"world_tree":{"n":"世界神树·翡翠林海","f":"e","b":[["bld_elf_throne","🌿","树冠王庭"]]},"red_court":{"n":"赤焰王庭","f":"d","b":[["bld_molten_hall","🔥","熔金殿堂"]]},"oak_town":{"n":"橡木开拓镇","f":"h","b":[["est_baron_west","🏰","晨露男爵庄园"],["bld_goldwheat_inn","🍺","金麦穗酒馆"],["est_npc_ironoak","🛡️","铁橡男爵庄园"],["est_npc_dawnwind","🏹","晨风羽箭猎庄"]]},"bell_city":{"n":"晨钟城·晚风谷","f":"h","b":[["est_count_inner","👑","紫薇伯爵庄园"],["est_npc_goldwheat","👑","金穗白玉公爵堡"],["est_npc_eveningwine","🍇","月光晚风庄园"]]},"frostiron":{"n":"霜铁要塞","f":"h","b":[["est_holydk_fort","🐉","圣焰龙堡大领"],["est_npc_whitelion","🦁","白狮曙光堡庄"]]},"snow_post":{"n":"雪线哨站","f":"d","b":[["est_drg_cliff","🐉","霜焰悬崖栖巢"]]},"dragon_city":{"n":"龙脊王城","f":"d","b":[["est_drg_keep","🐉","赤曜秘窟龙堡"],["bld_drg_forge","🔥","地热锻造坊"]]},"silveranchor":{"n":"银锚湾","f":"s","b":[["est_ship_sloop","⚓","星帆号快船"],["est_ship_brig","⚓","破浪号商船"]]},"crimson_desert":{"n":"绯砂绿洲","f":"n","b":[["bld_mirage_tower","🏮","赤狐幻蜃楼"]]},"anvil":{"n":"铁砧堡","f":"n","b":[["bld_core_anvil","⚒️","地心天砧大熔炉"]]},"arcadia":{"n":"阿卡迪亚","f":"n","b":[["bld_star_library","✨","星辉大书库"]]},"chronos":{"n":"科洛诺斯","f":"n","b":[["bld_gear_wheel","⚙️","星轨巨轮工坊"]]},"aurelia":{"n":"奥蕾莉亚","f":"h","b":[["bld_alchemy_spire","🧪","琉璃炼金圣塔"],["est_npc_crystal","💎","琉璃泉庄园"],["est_npc_goldstar","🌟","曜金星辉庄园"]]},"velvet":{"n":"维尔薇特","f":"h","b":[["bld_velvet_loom","🧵","华服圣殿"]]},"azure_port":{"n":"蔚蓝港","f":"s","b":[["bld_azure_feast","🍢","饕餮渔火食街"]]},"sky_court":{"n":"星陨悬庭","f":"c","b":[["bld_star_sanctum","🌌","星母圣殿内殿"]]},"whitedew_abbey":{"n":"白露溪·修道院","f":"h","b":[["est_npc_whitedew","🤍","白露百合圣庄"]]},"bell_meadow":{"n":"绯铃花海 · 晨露牧风原","f":"n","b":[["bld_bell_tree","🔔","听风铃树"],["bld_honey_gallery","🍯","晒蜜玻璃廊"],["bld_salt_pavilion","🧂","岩盐石桌花亭"],["bld_bell_village","🏡","花藤角魔木屋"]]},"snow_rabbit_hollow":{"n":"寒镜雪洼 · 霜米冰窟","f":"n","b":[["bld_mirror_ice","🧊","寒镜蓝冰台"],["bld_snow_brewery","🍶","霜米冰窟酒坊"],["bld_frost_rice","🌾","冰泉雪米梯田"],["bld_rabbit_igloo","🏠","毛皮雪屋群"]]},"lily_fairy_glade":{"n":"铃兰荫林 · 橡果微光谷","f":"e","b":[["bld_oak_dewhall","🌳","巨橡树心集露厅"],["bld_lily_moss","🌼","铃兰晨露苔台"],["bld_pinecone_granary","🌰","树顶松果储粮屋"],["bld_fairy_spring","💧","萤火聚灵泉"]]}};
var _ELD_BLD_PARENT=(function(p){var m={};Object.keys(p).forEach(function(pk){(p[pk].b||[]).forEach(function(it){m[it[0]]=pk;});});return m;})(_ELD_PARENT_BLDS);
function _eldIsNightTime(tStr){
var s=String(tStr||''),m=s.match(/(\d{1,2})\s*[:：]\s*\d{2}/);
if(m){var h=parseInt(m[1],10);return (h>=19||h<6);}
return /深夜|午夜|子夜|夜晚|入夜|星夜|月夜/.test(s);
}
var _ELD_FEST_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9/locations_fest/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9/locations_fest/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9/locations_fest/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-3/a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9/locations_fest/'
];
var _ELD_FEST_LIST=[{"id":"fest_aurora_dragon","ic":"❄️","n":"极光龙祭暨赤焰试炼","dateLbl":"1月15日–17日","dates":[[1,15,3]],"fac":"d","jump":"dragon_city","loc":"龙脊王城 · 赤焰王庭 · 霜花暖穹","cids":["dragon_city","red_court","frost_dome","thunder_step","bld_molten_hall"],"sub":"万年极光垂落雪脊 · 极光冰雕台、熔泉宴与驼铃大市（魔晶寒铁翻倍 · 露丝卡限定现身）"},{"id":"fest_white_lily","ic":"🌸","n":"白百合圣咏节 & 春巡礼","dateLbl":"3月15日 / 4月12日–14日","dates":[[3,15,1],[4,12,3]],"fac":"h","jump":"holy_cap","loc":"圣都大圣堂 · 白露溪 · 树根集市","cids":["holy_cap","whitedew_abbey","root_market","world_tree","bld_grand_cathedral","est_holy_grant"],"sub":"大圣堂白百合花海与浮花马车春市（庄园药草名酒+30% · 薇奥拉盛装巡游弹唱）"},{"id":"fest_founding_tourney","ic":"🦁","n":"狮心圣辉建国祭 & 骑士比武","dateLbl":"6月21日","dates":[[6,21,1]],"fac":"h","jump":"holy_cap","loc":"圣都演武场 · 晨钟城","cids":["holy_cap","bell_city","bld_royal_palace"],"sub":"女皇检阅皇家蔷薇骑士团与金穗骑士比武大会（优胜赏30金、精良/魔导神兵与皇室举荐信）"},{"id":"fest_star_tide","ic":"🌊","n":"东海噬星大潮","dateLbl":"7月20日–22日","dates":[[7,20,3]],"fac":"s","jump":"moonhook","loc":"月钩岬 · 碎星海湾 · 东海诸港","cids":["moonhook","sea_moon","starbay_main","sea_starbay","sea_wreck","tidewind","sea_tidewind","silveranchor","sea_anchor","azure_port","sea_azure","sea_tidewhisper"],"sub":"双月极退潮浮现百年古礁与沉船宝滩（垂钓奇物翻倍·港口关税暴涨 · 汐琳限定现身）"},{"id":"fest_harvest_wine","ic":"🍷","n":"丰收金穗节 & 晚风谷酿酒祭","dateLbl":"9月28日","dates":[[9,28,1]],"fac":"h","jump":"amber_wine","loc":"晚风谷 · 晨钟城 · 铃兰村","cids":["bell_city","amber_wine","lily_valley"],"sub":"敲开头桶圣辉琥珀红酒与烈火陈年麦酒，铃兰村蜂蜜麦饼大赛与秋收篝火夜"},{"id":"fest_blood_masquerade","ic":"🎭","n":"绯月假面夜宴·霜月主祭","dateLbl":"10月31日–11月2日","dates":[[10,31,3]],"fac":"m","jump":"dark_palace","loc":"夜宴王都 · 绯月古堡 · 苍月孤堡","cids":["dark_palace","blood_castle","bld_obsidian_throne","bld_shadow_lounge","bld_palemoon_keep","est_blood_manor"],"sub":"猩红满月年度最高规格暗夜假面舞会（血酒奇货+40% · 瑟兰限量售千面幻纱面具）"},{"id":"fest_thousand_boats","ic":"🏮","n":"鲜鳞湾千舟渔火祭 & 百鱼宴","dateLbl":"11月12日","dates":[[11,12,1]],"fac":"s","jump":"freshscale","loc":"鲜鳞湾·渔火村 · 蔚蓝港","cids":["freshscale","azure_port","sea_azure"],"sub":"百艘渔船橙红鱼油灯排成海面灯河，夏洛特坐镇百鱼宴擂台与7折秋海鲜夜市"},{"id":"fest_christmas","ic":"🎄","n":"白荆棘圣诞节·圣夜颂歌日","dateLbl":"12月24日–25日","dates":[[12,24,2]],"fac":"h","jump":"holy_cap","loc":"圣都晨曦广场 · 人族全境","cids":["holy_cap","bld_grand_cathedral","bld_silver_bell","robul","oak_town","bell_city","mirror_lake","aurelia","velvet","silverfrost","mistpine","est_baron_west","est_viscount_mid","est_count_inner","est_holy_grant"],"sub":"冬青银松圣树与红冬青圣诞夜市（8折/商行+15%/民心+3/赠礼×1.5 · 诺艾尔发红袜盲盒）"}];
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
var out=[];for(var fi=0;fi<order.length;fi++)out.push(_ELD_FEST_BASES[order[fi]]+fid+'.webp');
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
ov.innerHTML='<div class="eld-bgal-box"><div class="eld-bgal-hd"><span>🎉 艾尔德兰 · 八大岁时节庆盛典画廊（8 张）</span><button type="button" class="eld-bgal-x" id="eld-fgal-x">✕</button></div>'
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
topWin.__eldNightSet=_ELD_NIGHT_SET;
topWin.__eldIsNightTime=_eldIsNightTime;
topWin.__eldGetLocBannerUrls=function(cid,ignoreArrToggle,forceNight){
if(!cid||!_eldIsPortraitCdnOn())return [];
if(!ignoreArrToggle){try{if(topWin.localStorage.getItem('eld_loc_card')==='0')return [];}catch(e){}}
var bIdx=(typeof topWin.__eldBestCdnIdx==='number'&&topWin.__eldBestCdnIdx>=0&&topWin.__eldBestCdnIdx<_ELD_LOC_BASES.length)?topWin.__eldBestCdnIdx:0;
var order=[bIdx];for(var bi=0;bi<_ELD_LOC_BASES.length;bi++){if(bi!==bIdx)order.push(bi);}
var urls=[];
if(forceNight&&_ELD_NIGHT_SET[cid]){var _nb=_ELD_NIGHT4_SET[cid]?_ELD_LOC4_BASES:(_ELD_SHOP_LOC_SET[cid]?_ELD_SHOP_LOC_BASES:(_ELD_NIGHT3_SET[cid]?_ELD_LOC3_BASES:(_ELD_NIGHT2_SET[cid]?_ELD_LOC2_BASES:_ELD_LOC_BASES)));for(var ni=0;ni<order.length;ni++)urls.push(_nb[order[ni]]+cid+'_night.webp');}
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
var _isN5b=String(url).indexOf('/portraits_nai5_b/')!==-1;
var _isN5=String(url).indexOf('/portraits_nai5/')!==-1;
var _tail=decodeURIComponent(String(url).split('/').pop().split('?')[0]);
for(var _vi2=0;_vi2<vs.length;_vi2++){var _t0=vs[_vi2];if((_isN5b&&_t0.style==='nai5b'&&_t0.id==='nai5b:'+_tail)||(_isN5&&_t0.style==='nai5'&&_t0.id==='nai5:'+_tail)||(!_isN5b&&!_isN5&&_t0.style==='nai45')){vIdx=_vi2;break;}}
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='6720')return;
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
var _preWrapColonRe=/^(\s*(?:<(?:strong|b|em|i)[^>]*>)?\s*[\u4e00-\u9fa5A-Za-z0-9·_-]{1,14}\s*(?:<\/(?:strong|b|em|i)>)?(?:\s*[（(][^）)]{1,18}[）)])?\s*[：:]\s*)/;
var _preWrapNoColonRe=/^(\s*(?:<(?:strong|b|em|i)[^>]*>)?\s*[\u4e00-\u9fa5A-Za-z0-9·_-]{1,14}\s*(?:<\/(?:strong|b|em|i)>)?(?:\s*[（(][^）)]{1,18}[）)])?\s*)(?=[“「『])/;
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
if(t0.length<=680){
var spk='',fac='n',toneTag='',mode='';
var colonM=t0.match(/^([\u4e00-\u9fa5A-Za-z0-9·_-]{1,14})(?:\s*[（(]([^）)]{1,18})[）)])?\s*([：:])?\s*([“「『][\s\S]*)/);
if(colonM){
var hasColon=!!colonM[3],r0=_matchName(colonM[1].trim(),!hasColon);
if(r0){spk=r0.spk;fac=r0.fac;toneTag=(colonM[2]||'').trim();mode=hasColon?'pre_colon':'pre_nocolon';}
}
if(!spk&&(t0.charAt(0)==='“'||t0.charAt(0)==='「'||t0.charAt(0)==='『')){
var qPairs=[],qm;_qPairRe.lastIndex=0;
while((qm=_qPairRe.exec(t0))!==null)qPairs.push([qm.index,qm.index+qm[0].length]);
if(qPairs.length&&qPairs[0][0]===0){
var tail=t0.slice(qPairs[0][1]).trim();
if(tail){
var pureM=tail.match(/^[，,、\s—\-]*(?:[（(]([^）)]{1,18})[）)]|([\u4e00-\u9fa5A-Za-z0-9·_-]{1,14})(?:\s*[（(]([^）)]{1,18})[）)])?)\s*[。！？!?\s]*$/);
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','6720');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
+'<div><span class="eld-k">声望：</span><span class="eld-v">'+esc(gV('rep','人族 0｜龙族 0｜魔族 0｜商界 0'))+'</span></div>'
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
txtEl.innerHTML=rawH.slice(0,m.index)+repH+rawH.slice(m.index+m[0].length);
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
[['人族','h'],['龙族','d'],['魔族','m'],['商界','c']].forEach(function(rp){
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
['人族','龙族','魔族','商界'].forEach(function(rn){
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
var scCardB=ev.target&&ev.target.closest&&ev.target.closest('[data-sc-npc]');
if(scCardB){ev.preventDefault();ev.stopPropagation();_eldOpenNpcMiniCard(scCardB.getAttribute('data-sc-npc')||'',scCardB.getAttribute('data-sc-info')||'');return;}
if(qBtn){ev.preventDefault();ev.stopPropagation();var qa=qBtn.getAttribute('data-sp-qact');if(topWin.__eldSfx)topWin.__eldSfx.play('click');if(qa==='hb'&&topWin.__eldBgm&&topWin.__eldBgm.openHandbook)topWin.__eldBgm.openHandbook();else if(qa==='craft'&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal();else if(qa==='est'&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal('estate','0');else if((qa==='auth'||qa==='pigeon'||qa==='wiki'||qa==='cloud'||qa==='journal')&&topWin.__eldCraft&&topWin.__eldCraft.openModal)topWin.__eldCraft.openModal(qa);return;}
var sBtn=ev.target&&ev.target.closest&&ev.target.closest('[data-sp-skin]');
if(sBtn){ev.stopPropagation();if(typeof topWin.__eldCycleSkin==='function')topWin.__eldCycleSkin();return;}
var b=ev.target&&ev.target.closest&&ev.target.closest('.eld-est-open-btn');
if(b){ev.stopPropagation();var idx=b.getAttribute('data-est-idx')||b.getAttribute('data-est-open')||'0';if(topWin.__eldCraft&&typeof topWin.__eldCraft.openModal==='function')topWin.__eldCraft.openModal('estate',String(idx));return;}
var itEl=ev.target&&ev.target.closest&&ev.target.closest('[data-eld-item]');
if(itEl){ev.stopPropagation();showItemDetail(itEl.getAttribute('data-eld-item')||'',itEl.getAttribute('data-eld-ctx')||'',itEl.getAttribute('data-eld-cat')||'');return;}
var skEl=ev.target&&ev.target.closest&&ev.target.closest('[data-eld-skill]');
if(skEl){ev.stopPropagation();showSkillDetail(skEl.getAttribute('data-eld-skill')||'',skEl.getAttribute('data-eld-ctx')||'');return;}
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
function scanIframes(){
if(!isCurrentCard())return;
var chat=doc.getElementById('chat');if(!chat)return;
var ifrs=chat.querySelectorAll('.mes iframe');
for(var i=0;i<ifrs.length;i++){
var ifr=ifrs[i];
if(!ifr.__eldLoadHook){ifr.__eldLoadHook=true;ifr.addEventListener('load',(function(f){return function(){measureEldIframe(f);setTimeout(function(){measureEldIframe(f);},250);setTimeout(function(){measureEldIframe(f);},900);};})(ifr));}
measureEldIframe(ifr);
}
}
if(topWin.__eldIframeMsgFn){try{topWin.removeEventListener('message',topWin.__eldIframeMsgFn);}catch(e){}}
topWin.__eldIframeMsgFn=function(ev){
try{
var d=ev&&ev.data;if(!d)return;
if(d.type==='eld_ask_ui_mode'){try{if(ev.source)ev.source.postMessage({type:'eld_ui_mode',pc:doc.body.classList.contains('eld-pc-mode')},'*');}catch(e){}return;}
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
  var CUR_VER='6.7.2';
  function cmpV(a,b){
    var pa=String(a||'').replace(/^v/i,'').split('.').map(function(x){return parseInt(x,10)||0;});
    var pb=String(b||'').replace(/^v/i,'').split('.').map(function(x){return parseInt(x,10)||0;});
    for(var i=0;i<Math.max(pa.length,pb.length);i++){var da=pa[i]||0,db=pb[i]||0;if(da!==db)return da>db?1:-1;}
    return 0;
  }
  topWin.__eldCheckCloudVer=async function(force){
    if(!force&&topWin.__eldHotUpdateState&&topWin.__eldHotUpdateState.repo)return {ok:true,version:CUR_VER,hasNew:false};
    var urls=[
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

})();