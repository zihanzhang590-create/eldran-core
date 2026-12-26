/* @eld-ver:7.4.1 */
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
var _ELD_HB_GZ='H4sIAAAAAAACA+y9aXNbyZEo+r1/BdwvxpKeZXGnRPVoZtoez70dzx7fsGeJG307GCABSrzioktSrZb79AtuIAmSAHeCIMB9J0WCC0iAIAhG9E+xUWf51PMTbmZlnTp1DiBK7sWeieiItsVzUKcqKzMrt8rK+tzf5fvNx/+j8Ve//sffffzPjf/2sPGXv/3Nbz75F98T352qyvqW2vqGan9L0P+orrahuqqm+VFNoKGysrK5qSlYX1kfrK582FR956MPPhfd/OaT3/3ut7/7PXz96Qd3nvX0vOh+XFHRE+zuae142tzy4H93B4JtrZ93PegI9lQ8fVbxh9Zn/o4/wP+e1jVU/ry5K+jvCVYE2wJd/o6f+7u7gz3dP6/9hzu+n5UH8We+OxXt/hfd4ovGV51dbYFGeNP4+cMHr4JNL+7cd4Bo8Xf3tL3+a0LQHOj4aw7f5X/14Glrz7OXTS+7g13NnR09wY6eB82d7e8FRMX3A8SfyQrtL7tbm3/e1trxvPsfmhuaA4FAzcOahtrKh7W1waaHwJuVtXWVAXysrX7U/Kgy4A822ZBzOH4OcDx40fEUYaDeyv/8wWcOD//6t79s/MXHv//Vd+PibwV6W2ezv6e1s6O74tuy7vc47Hvz6/c45p/JpMrIwIOtHWqvXpJ+/OtPPkaSfvnh58GOxqY2f/Pz7lfAr13BYMuHj/nL7mf+QOerRn9bW/D1h/f5q/8dbGt73ejv6Wxrsxu97HgO/3S9bO3ohkbdz183PvO3dcKvzzqhabP/hXj7PBh8AW+b2zpfBuiB3ne1tvTAe/ynsc3/PIivg/5G/x9edgXhPf+38UVnV4/9Q0fzs84u+KW7te3zYJd4pN96WgPBV60dAfhV/km/tHd2dsBb/OdZZ+dz8ba7x9/V5H+NndFfjYi2D79yo+r3v0L5f7flZUczIvOu/96X+HP7ky+/+qils+suPrQ+qfyo9W/9D9qCHU97nn3U+rOf3Wv/1P9p62efPan6qCvY87Krw9f+0Vf37n76ob+9KdgFM+qGGfk+9Hc/a+x82WM/NgGCG9uDiHj+CLLD39b8LNj+urH7RStgxH7J0QKaSHwGr/inPUA/14vPW9va/E/lu+ZO+MzfAW/tNwH/q47GF23+P/jlm66njTAv56MWf2sXjt8FC16+6wKIgXjNstXToL+r8dWzYFB2/bSzLdDd7G8LNj77P+o7aOTvaWzt6JAvgYyBxh58HexSXr7u7unsCAJRup4H5TyhFbD408ZnnbAo5Eto97rxKfJq12v7ZWvH/3nZ2t2KRJOvujo5Yzc/b5PfPu9offqsp9HfFeyQOGhrBeZt7+zutl+0t3YBGht7Ol85EMK7rs6uRgUHnf7njcB3sAIkEl60dgSbcRY4Sb8DXJe/qakVsPC0rbNTvutsetnW+PRla1vAefXa3wbgNHUp33b723oaX/iBisrU5HLl7CLfdsC7pq7gKwUvyOwlXeK7blhNPS/b5Tta2270fx6EZQdLtbOT2uHUXgEbBjmqAiCJ2hv9Ta8Jc6AkGjteNJN84aLF+7IHVm+H+ra5C6jub1NfIYvSWnbeBUH4ABfA66D6mrMcTMX7jrOc+hIZAailvkLh8KL1abDTBQ+wULAHl5L6kmRPU1dr4Klr+FfPWnuCwAAl79r8Zd4J4gEHvGpsaUPOavxcSFvfh8/8XS9Afra1tnCkPevsESsQ1ye+4SxKS/Npmz/A4WhvhQECQVdHOK024vA2gZkXL7tewKrkrZ2GXZ09nJrPQGRw6nXDV6pw6m5rbQ+CSIepc8A5bwk+BmnfRjJLcE1PsP0FrTFa7g6yXnV2BADCJmChgNKK3oLCehYEk6RNfdcJordVfQMNnoIkF8tMvEQ6y/Up3vGJS0khXiKDdD9rRQ0EaxeG7HiNlPiQZFqgsx2VEA3R2BHEudtPghw0c0LLh6CeRa9cp3UFUcq+7FK/au1BBUpMwweBJyGEaVDkRvjbpRwV/ekHYd/WCsKJ9IPojzMRl5DwIGSR0KC0SOEPFEiAE+xc0YiqGnRrUbe6VZXifaG4aMV9aHM6rPUmbh48g/XgaBviTpu3PsRx21tRPxEsLV3B7mdcNZAmbnopJcGHzUDGF61iUt094k+EpcWPypGem1q7mp8B+3e1I85RbuIw/q5mFGkfNoOdBEhDvcZBb36Gyx0NFGjhD3BUqhZHc1drezdQKhAEO8ueeuMrvuqRol2dzc8bab0KNKAIRjC4ZCdl+SHZ+qSCASZYsbbo/DAAf4DEBokXtJ9AxRJv8YUAlAazFn/sedVKy/WFv5ubVB0Ao4NKtJm6/T3irxa+BPifNtPh37CGutr9bcLMEbMTT6+6gs22AUSWnDCR8JNW22Bq6XxK8po/NXV1wpoutbWetXa/CNpvuv2tbWhN3f8QFgQsURQH/M/mLj8fEf/uDvIFyv8GcUZg4YMtCfgDRwniGhWJs0ADT7lOFiwAT91tL1ub7b9fdggTCZ/4sgLqd4kfgZ5CK5FtxCcEEjWIEpG0HV8JjSTq1UZy2vQOxRgZL6rahZXbwZnAUdqS3I6Jo0g3eouqnltHZFD4n7Y2N/qBQ7kGF+9a8f86JAS46NAVAKT2iFf+l9wybSSBKA0dvqIcLPMBX3HDvvOFDenL7h60ze3RArCEWmzrj+wXWKQoL2yxhO+CbS3AYl0kebjd09TdCquqw/22vbMNHBYbKtR9TX60v14R3+OLz1u7UbrDSuGch6/oGRDM+QTfcEmICOxRXgT4CrLfgEAJwlu7DzRhbVltPwv4ORh8xdlIxTeIEgUGoktzFzcARYPWF8BunZ0v1BfADU+Fa2QTuIMTF98EOoFRhGXNX0gykT7i7zph/fhdb0CZA8+3drf5uazmThaxJpgETRxifAe0bf0DdCY03ts8Ng4QyWW7keqxfXbP8XV+/6+/aPzFr/+RvEKpfR5/+uWHrehRlWHs1mZ4/x8rU1PwN7pXLLlhFsLG4jA7OkCh8LIJXw6F2ErU3LphZ8e+rzM+tVExGzVnM+b8MCusmaMnLHH4TX6kmB81o1EzvaSPhSvM6An8800+/OFX9xVASpcTh+WPiX0blM0dGIit9hezh/ryugeaYjbpQKOnIiy1pB/dADRG/NqIF9jkiLHdx8ZzAI0ZLpjRMMuOF3OLFWxry5w4hWd8MM8TMCt6KAXQWdkE2eLsN9kJG7jIRDG/qPdeGdenErJidgwgY5vz1sAhh2xo2orvmb0htbW+sGIkFgBiABeA07N75nR/yeBeOSLoNHskxrcOZ1kqzw63rfi6Mv6hoNMExwyn0IXaFPAD45sna+Ll2iyAYKTXASWID+PkDEgFdGPHs2VAUsSYgOdg3sbH1lnxaoiF3ljbQx54gFJWfFDfynOQgDorZ8XsDDtZVr9BMKIJfTVfzF4b4csKFhoDvikHhkd4CkBmkgIQPb5rJU/Z1pSR29bDvaW0MaIpBITamcP7+uCNbA1QsKOwnu6rKF7vse2jksE9YlrwxbzDF1Z0whqe0sciLDJvro3L4eGlsbMJLG31zXDWyC6xxDURiM0NEXfAB0Ag6sLYu7TWLqgjlsy5wSijGsTimVFAmenTNxaAxM7KSW4YfQd6NsUiMXa4aWz2OaDI1vp5hqXnreEIG5kyxk4QJZE1Y2KUFTK4moFFzLkC2w2VrhdFMQmqRI4FLGZ0xkomrekRI3fDTsYciLJZfWHLjG0Ce+I6yWQ4k/SdG9cxtjsA/5kbfUZ+yZhNspk++BJXzGoeFk3J8G7lb6+XWYmMC2tmQI+FWC4mRydmZJkttjRqrsX40NEESC4UPXsXxuJgMRtmJ/3QSE/u0sfEqNCmAoAAFuECJRoGAeiVISV6j0iU3BUgSUGF4vR8kuUGQXg6sEX3gDWMnb5ibkdIOWvgGmQf8C9ycX5B/QypxIUyW12rMHamYO3AKipdO0qkqARFsCL0xDa7vEF2e5tIs5amrRkg5AqsZxK2ZmQIGQck9cAECtvogTU8rs+nKnB5gSg6nuUomiuUUwKeSJAN08SWo45g1vr8tTEfUyWdohuSxcKOLVk4OvW5Kf08Cq0RGkXAVyCZQA8clYLhCjOVWdXsaI2NbLLcobV3pQoVQhaMIGCQ7QBhLJGm1gjG/DBqyDIjuwNs9vyn7XWjig0SEB7KwPxxgtdpHL6YHcaVrHwDJHqbpHHD4Y6g2XAk1hQcAClmLvT8rH647eYQIeRtHPB21v4U2zhgiXX5AeeNWywBGTu0B48eOiOj2LosINXDO+7B0yCv9P43ILLE4N6mrqE8sTipPRbtNUlogo8TheLldqkyc8upktaI780kO0rrp3GrEPdIKHcwzh587sxBsn4axrW1GGPZfjmyHp3Wj9NATRDb+tG5Ig1mU8VsL0seAy9YV1P4jUv6eEN09ojzmzZ7XU2J5ZtZMzbzHhHEJiNWbJcd98EIOKjkYpfAKhnRiZaVWUlC5G7uscuzdwwHUoNNbIIkgZkW8ylj5Jx+Kx1RDftJrI4qWE2OsOsTGNrKXrPjCeNw6u1zPE8Yk2eC1nyaVn+WHYVKB1WiipJjJ228LsVB2xhvtnXA1/EETPTtA6ZysCZoKD23b8zNvg2vSgTWHnB81CEkaHNS3e9Cq6LNiwVEK352mi03bHegubErGFCUhS2YzfNNY/AYZfDQqnfA7BLyJnBoIU4/EWIPgJRGntQk2BRz5mDY6L+GXozc+tcZ4mi06mEGp2/MnekSZYrQcOaSnLU0qMin1LQevxBEBrhUnJeFiJuY4SKIR24FE0RopST2oRcbIjYes3Iz1sECW9ovCxEni8PrazZFEhk9kUS6ALu/Dzj4wZsdbnQKWEAMwEvowoYF1el4zIgOstO9YnahLDg8atJCQRSPwQHmAegGmCFRzhybehdICzfmaBxMMS61R9jEOECl9qKSDQCDtQ36NTLKThNlYRNxVhU64OExWzQMzYLRix0mMmDGvBtj4GWCLQgYAxpK8OBjoz9KfSngIYQRhJAt79EyeTv2mjrbFPE8Pm5LkeU+lO1Dxwgf9NuffRfLc+vHuEqz3aSET+1FpSuIdnDMCvB7jC2tlQXOjn55pTg6wNlRZLXowXutRXD4UOagDT+iZ07w48NZaCF5PhKzBrBD4DN2eW0eZzg8n9lhWldAwROHsy3/nI21+UNjJWGFplVditZ9dgCQg4L2ZoAT83qDhc7RPx0I6aNbVmJIn9ugzxB3a8vomE6cAirBjjsAooMcq9DXQyCtK7Cv0LExuV9q8LqCYWKJTivqaOWomMtZs1dW7yo4AY67BsjsDwufAA3etStE2nJMfAC+yPiqNZMj7xneV5jhAswH/IISGNQAncBObElx02ZHrOktNh4XGrwEBDYZBXuDtLyeu9DTy2QBOFof7YVMhlwjYKsKYDkKvHB7d2eowphaAQSVMJUScrMN7zkFN33H1kYUPGRj9oSldt/qmUhikh3MxufRP1E+Rif79MpaR0JaiQtuNW0au9ESeNwxuxJbmPvF1l4eVCsYsqot7AXJzOxa8aFibtxauKCmYPOyiQyyFxhwGyF4aS2slDrVzsbyWxzq5QzbSluLF6oRissltqufbQl+0c/mCANm+FS2RiYOjbHRM9C86BpxmeDlFHXzuEzQSWKa4kmKaXqFfDIes01wd9wJDdRoCAN1O2FraJoCUGiOox+fLGeOe3btbVLs5BzWALUG7pYem9CX+s30jotz+arFSIbNwlaM+yc47c098dnCDH62iV9y4XjNpucq9HTCjoZ9pux3lRM4MqYv8DTjCBxrdtEjcPTrI2BHEfk4zRqrIIQ5SNQazGs9PCalDSwjxM3arA2IOzPlrwyMuk/ogUXZ2LC1V9iGZG0LRvEEQNChy+3r2bUisBWogKVpDHWMnUBjMETJpTw0oil0P+JD6FLu3VBA1Tg5sxKhCmMALeuShezZE7CFy7ETjIFh2eEk2vS3hz1ofPEBR5f4DBYwOER28MPgvh7gDIT4W+Ifnj2CMqE7DLrFWAGJ8w75okIF2LOuBuFjAgmUgrWEcVbzetvae+NytMvnHpSQCvtd2yKXRz89A/UL5tBb7XlYMiDbva2RUdQdSxejlO71eLcBjKsUOE1GdIzlUHaoSgmt2sNZHvm/0o9uOAjHWbRpts7gB/hGXxqAzygWZMwucJWdXgJjUk+ek8VdAfocXMlywQDvZpxtT2RtPgZdd32ClL4aVcJB6HPD0BgsogaJIRAsHLiFFZiK+hluUIBddJW4ZXyZgyNl374LAKM/jyRXTAbvuCyTRp04CYrh2vUNDzdyArm2jV0U8m7Z2SwSt035sQg6tYebKmeYa71WosCy27hQKB4C7TBERxs0M1uwJugbkv4galFnl4lburfXxOjbww53wEA4qc0kDKrC4F0pxBoSMvVLWrwYMeGmDLQx9ucdMMpluEibwI72G+kD7PjyCtjeYdLDEDAi6BgWXTFmV8Dw4CNgZEZfiENjfX1bP9kU0eT1EG5+AE8iNkbj7DjvwoYrHarEJzA3+qEz8yYDNrSDAwUoMK/ZCbaxDofRDUweo7K7vDamB2x5ruQcuHjAtUVrD3xjc+HqFHjefIEeKnbAvDE3bmwtw6/UgMzXCzZxQWu5eBVn6wMIQnYcuRO4whPJL8k1KuE9ZLxQ2Ng6ZEsJDAHPrrCpa/0sbCTz6k4DvpmP6YMjbLgXbUJ4Q7HQ0TiILO/ScycqSY1xabs4E5d6XwrDQeAezeyqMVh0zaMr6H7mFwRWjg71rby1cGrkbG01eWZbOp+p+T0ufLv3ur0BD/AocWPn6IatOpYORUGICiAOQShSqGMTDdVCXF85QSsosc9WVsA3M6aO0QKaQBZAaTifAq1ux6bDGB9HNkR/cXORjezZ6/IzJQdIAlyyFe/VsbS/Zcxm3q1j0f1cH2D5Xn1sBtYofQmrhmJ1ahcIeG7bmD2+ZY/Bkx5a4hAiaqCPvZjHKmKRPnYYo4g6GbFJM53VY3sgT5HNRt+YG7NGErTLDdtdQFdwawuIWqpdZV5guSg22vB7a2XRUhIoG13FmMx8ilqbhUtgqbeFIJ0ExxLeRXxuRI3CNfClMR69LRgICwNZlQcDRVOuJ2TKmIv+7jSLEhWePsBNKQqcvmNvie8qmaFLAIM+0+NptrQmPgYb3aa+ObVmTuLf+sgCWDdAqlusLU/mZgmEZHCJqFHoDQ51m53Dt/1gaSCGqDXYo+tDpWO6Eksl/w27xJceX0Qz7x0Bb544YKZyZHMCwxYv10idcLo4iX8uurhzW8T4k2FlN2PwGOMxq2tiBm+lCwi13A2GJIFrRxaMuS0jt1P6PW3+fZ2Bd7TtQtvrZemhpK1Ktd6nxObHjvREHPDjDcB510ZoDOwH8AAARJQdtCFA33CHSWZXujCjJvV48UIRRdrK0VfnWWb97UbFch+GZRP7uJvMbZ1ithdcffoYUZNZJ7vCGDg0+s5BFZFBrCRzlsDltrQkWCDMweI1dhaM/RVC+tvlqEsbRKG1OTiKjytRASUPSLj6ckernLT9Ev1DkymNVFHCh9F3wE5O9J1r2/IMjeHwYHbZHwBAxeywcZNH3ILpLAf2piULzyi+q8Qd+lG/w4cuK0uZHsV/aexd+AGUJXxA7j7wqH6e1k9WSfcD2/BwrXCs1dxVF0lc2Vper3phhWWH2ESG3RyYI5dvJQjuQ4I/fVlgkTl9LSRCP/wbAKaqGv5lUwtfZ6qBtwGDRv9RGY/RyRHzQGGspvXzfYQCnMX3gmJi3IGCfwNQ1FTaUNS7ofjMfVjm+8YNkAzj4H9NxAgQ/lyseDJ93Tac64yHVMVHyq7V2CRa5skBMBEV22MAkKafxvUsTw4CNwWdhei4cbRmLA7iDwDo1jB8CeYmfomAUP63a3z1cE6ZcDMsYnYzgDGwVQx94S5Ff1iJxvTh+9U10sQcEDU+zd0HgMLc6afxRSK0CwL3yRDvFhDtMcDQxcttlptxhl4AQbpm3uyD0enE5Kk1yCuwU1GgxQdxn2DmEHc1Q28wAsnpITKzXWCoR4lsRMSVHVno+XoXhIV5fSQcYsklO1MYBUzl0D6W1iDlq+nJnL5+TJ9hiGU6q59cI6csLRNGRJa9CxTP6asSh96YDIM3JpxzwLGaMMUTV8hE11ez9lZFdoBd79Fn9AHGlbN7KCPBQjnaLFW78kiM9GCjrtHh0/ewReaHcW+aIj18uLdtFTtnaKT3tmJjPpFEP4b44PYhZV6gUO+H23oyZQ/5mTyi4EK262yRRPW5zJqM6skIuoJHNw7Br9LkioIN6SAZg2DrhwYw/8A1RqyvssbVsDW7LTwwTm3npIOb4OrJOmn/rdt2xtactXmkZ2dBqlgbK+aaEw41ZxfNmSWQAU5IlmSUPh83JoeKlxhfMgpR+Myau8EvuZSWmfulC1EexyrdTVxYwaxVjgqwv1WEwE9WfBeNmdyhWIbG3qVw4CmBsxDGBFKuU9naMhub1i9CMp7gPtfh0hzuE042UJsRxwJEp9HOSrs1b0HJrMKmW2furBDbbREnId2BauecY0kWGpt8A4Y55uqtTnl8fBRMm0cAnXFyhqGA3RMKdRCOtvTkAX2MaciHcyQuPelm7jOGkjdS0lWbNsEMjV7hylbji9EVPYlenL6K+yhW74S+EJXN+FpJJPTZgjG5ZUz0YpBrZgCggL48wUX3qT+5PvrtyZ/uGYlJjMGvjcP3RSW2A488T2PWzKTYxAbnzastiirQZ3pknU3M07CotA6HzcFF7MIFgvtIqdSQdtoCfh7bNHemMYKW3HXlauZT8B7xkJgDY5Otx6mBUdhErux/A5NG7F9vc/vS9gLcp8u82lqevpS4GHXyOay5JKxHNnTMeFjDDnKBGk7DT9bSOiYRwa9La5wFIut6KqEnVzDgEpo1L9Lwmz63AWYzG8qw3KiHFq5jlZIVLhR35AR7R1ud7ysoCejHmKQSGUWbfC+t902DNIY2xj6PucI/ZmyCgZt8mS5eXRM0VujGPbx6+lYKh4I9dwAc7GdwcE7O9PWUMetMnxWOUMkAXMk8/cTH3InomxE9fmFGLxFxlMVycubZX3QdWJW0X7W5P5UwFo8QXk5Uz3ytvhv0mDcHuZkfXRStQSZkF2iOLDlkrV3A3+ZIhNO/5HyjexdCPWkrUXBmoyCzq++tYUDvZsBKDKEvoexDoMF2mTb2cmhOyZZDIQo5pwERehgc51MQkWgnLOf02Jg5NgsIc2NEOSQsIcjLUBFmFYg88bFZlQcpRYgaACqw5+WYtRjnqNmeN04LxesoQGcNDyPgb8L6yAR+7xq79FixBOHYifJiEvhSQV9Osv5d4/RIXZAU7YQGxkFKtDmegAY4Y1jDszNsclRf2+LSenjfGLwwU8vG7Ao4xCWC0X0+XBopO7ZUmNwEbWn2LQpn2sl/xeQQeokyIH1VvJ5BETK2DBBw2fOZ+xyd5IByR2bl/O1YoRnZYaEwdqg4nsbNmnGzKsO+Vo4n1OsbR4B5aIrT43F/sFt55soItAZkVIBYNudG3cHuksO2MigyLvO4CtbipHV5o4LA4+uXtNfj+L7YaGMWLehcDu2zxXnMDqW42WgGWKXCmLqA/6R7px4LdJaGehxbUqLX5ojjrJFctfaz1v6uGZnmWjHKhrZYLglvVCuimFtDVCSuWW6bb37ssMwBoAjceHHS4fLayJ3IvXbXmUUJjesMsw3NvhSSuFOaLeameAgGY5zAkGi4KMEbNjOip3A3hqIzhBJnf1KcoZQDeo4wyyFlEltoEiZKkheH7DumZDgrfq4MucWyA7AkcSWc5IyxPFAEYIJPzMktO3rnOlMox3efkC5dCfFL4EhreqV4eUbJOA5TnIb10zXhM4FhAnYd39ji3Dm2ovf2MTx4dMJ2hoA19dM8RtNBtCSTbPDGJoP3HJqEq+Q4mi29E64UbbQd7eR8PG+0tFGS0H/FThNOrgjKsbmkaJpL8rCZ0wuyycgwAF3MLuGxnCL4PWClezZvyp2MK91fx05BoYO0To9hUKjkjAyBpmTTT4xb8SHxwVaMjezhN8kcWmDDU/Alru2ZbbZ95E27Kj2W580pxzmDOdU3jFYEAHM4zsI76gkD82ZSPz0r5jb1k2ERVOM77WOgXorZUfkBbiGmZjEpOrJWAoP76J4t3eyNARoCcysW+pBcvGPMItgeuiVmkqbPADl4MoW2aHb6rP4sMjvHlZne0VdH3JB4zhXaSdIpdx4aWN3HaZbJeBLQJWFYhIJ8oS0MjwC/Xx9hkupCH+WhUcoP29yzLkO468tDORI7FWw3yTe8SmnlKV7jkOvUyW+mbmE4THQ+Q9tLgY8nd0YH8aTB6R614RJZQjORMc/HASDk78kRzNAi0g+d6fMxkZ71VvDUmjnO0TdbJKB/mBwxJkaNqUUjmoKhHSbiKCMtRg3085B+WeALjxx/MFbADeRCUfh2sSu5UWzk98Hjl/pCnmgvdTTxNeZ1KB6VZPWrQWsmSVlf5k4//FHMzanWDGVIgEcF7629GzuUPTaJNBy/AKdKP41j/Dg3h+wRWTXyC7SFSecFlX1V55S9C0R889bItjEAXZ1Zs1cYxOZbyqgmNvpQawA9FUCN3Dq6OmNHbHmao5B/qWfeYIBwk59HGjuyLg+svRQLXQuqrs3iwcKxcAVMQkGmUgPAjU100Zr8Pc+6y/hnFPmxpuNsfB49Lm5dkg+Gj/FpVdIKZxDen4X1Je6lmpGwGUnpkzP49hz1FzAPyDh4hHWvb2BmvHmzrexVK9UJ3C40vu/xaKntfsd4BgSY/WPcJhhj2SFaoN5EtOUUNjiNs7M1QXVzKapHM/DW2j9mJ718emOgW1lqiCUKtEooTGhD2NrRYpcnKJtshL+7jhW5UhpxyLVeWIP6aK/nbI8xvgcER6uBttX/1DtKmzGYchLK/ql3jIXesHwvmHr64RWtZGSe0C5bieqjef1sVy4kPIoM0tvBK4eq+xnuBYFj0lYKMrKAW5e5d0QO9SwHB9y07SHOjIPbgDajP+7xFjFXcuANJr2uROlwI27V4MzOwvAbsMGfwDIYOrbmhtnwEnhuiBLQfKEbvmUzhhkd8YIen4F5oki4SllXpen1CLInXUemAhAElLolT9uKnrliwd7KgYvq6KRf+A+YvbPTpyfDBDoHegtTx2Hh9oc54iPG/AHbPAED1ejLW4f9xtUMjKHiG4RpS7Cr63UpvtuCgaf8gLwqY2XgnhWQzGZ6Wx+5oWOIcetqwehLudgZ5P5qv55ds+MjuTUAApSVcRIBcMElsxYuzJsFkBlsZ1YPL/CwLbZGBRXaLean9Lk0O1oH7YmcPrRlXA0Tw3z10Qd28TBfa/evO5s/aX/624679778oKfrNa8l9vmTns4X/97a8QArtrX9vqcTNyIePA32fNITbL97J4ixUTAIAh137n3U2nL38ydPntypvHNPFBZr8bd1Bz/6qtnf0/zsbvDel199IH7o6XoZ/OiDr9RqZtXfQzE/dzHE6n+or66vb6gLPGpqqQxW1tc3PaoNBBvqK5uCD2sa6h/66wIN/pZ6fzDwPRT0+56H/pZFKL/zuN+p+mR1xbcZXS0A+M+f/Lf//i/V33dhu/9alU/eWu5FrQlTWg7FWzDlvWrElC+PUq5yzHtVW1FzzdQCHv/2q39W6tVW+2sDdf7m6ppgc6C+pu5htb+yoamyqu5hbXUgWOuvb6lteRhsqK1T6tX+28OqSqWH5kDgYWVNS92jYCDQXBUM1DbXVz8K1Pub6uuqm5uC1c0NNQ3NlUG/q4dqVw+PGuprqysrA/W1geqq5mBti98frG6ob2iub2kK1jfVtNQ01DXUPnT1UKP20NT8sKam7tGjQFNVbcOj5hZ/TQMAXVlZ11DfFKyrrnvkb6l72FD5yNvD91O29G21Z1UgseLr9y3Y/tyRvnMx3fcb5nsqmnvLYKqU4s3+8eP/+X3LKffZVO/ZUO/JzHJHI8sfSSx3DNB9+s61WHF2XBCL+Xmn7DT95J//6QctJa0uWlm/GMwqcA86sXTxD1I9+s8e9Hvg8T9zxO+N3d9nXDfnV//wEqz6LybBqv8yEqz6LynBqt9PglX/IBKsjNdc6pSWuk1ud7v7BQbPxUs8ttfY/roZ8E8JB/BOWi1P/T32AE1+HuKQJxrglazM6Gw7cHfyabu/sTvotz/kZ0Ka/H/wS+NK9e3LOc7lnTu3v+qWqNXlJGp1GYnKDR11gd31mD8PWkGwf/Hblrt3Ghvv3POBv+WrvOf7e9+nn/ke/yCrseovthqr/jKrseovuRqr3m81Vv0gq/FVIwGGFUCxbia4FD38b8wk/wOvNQpNgHbwm6jBVxKyLg0UB57Smmnuev2ih56pwG17Ez3xNejnqTDgfNA7WL/IkLht4H9JUFDJW9HY7X94Qr8lsdaSiGZp7FDWe1eKubtST92F1mn5YllOvknmehZiy72iq9wr+j85zf5LIlti+99/+7tf/6NiaN51+5R/aZHoOLPSaKLDbv6eNn93Yycg5fPW4Ksfxjj9toN/d8H5bUf+vmTpnzW+S7zCl/+ZmUes7B/Oofkzx/xBWOW2AX9ADikZ1ssYpbbWfxLW+AEtrfcZ6Ptmgh/WznrrWOXI/T1r7P/aNZbVLZjaH8Ct99fXV/srK2urqwPV9VUN9cFKf11TfWU1/K8lUPXI39TcUtVQ29T0A/D7dxz6W6+A7zjud1wT32Z0zx1MtT+EM/Lj7UI/3i704+1CP94u9OPtQn/124XUSAYPYtT+KOx/FPb/JYT9dxDrHgn+o4z+Tymj3y2Nv5P0/avJWTCra75396rmH+qa/S3NDY+q6pvq/dUPKx/V1dU/euh/VB2oq2tq8T+qCfrrHlU/rK773t2r7zz0t3SvvvO438m9qqn4NqN73KuaH8K9Uu6F83kuhvO5bobzqcnXJZZAzX8OuIQ8UkuB+cqU4PSVFozylVxQ4iutXuTz1An2ecv4+Dz1c3yeOpu+0sK+vpIaJj5PRZESZP9odf1odf1odf1odf1odX2/d+f+qHOUKlbKbb32bbTK3bvu23nVS3ydq32dm2md22rlPb52VSjX/byuW3Tf63pf9bJh93XE7quKy96Hq1wF/MNem+y6Btl1y/H3eAXxd791+K23Das3C99yJ3CZi33VO3zLXvL7bS72/U5X+f54qOOvcKjjv/qNssppt9/4X/wz6pF/aW0P3u35fU/XvS8/aG252/P6RbCzxSdOvTViNtYn3bIhHm+z+5Cn3N7Sljolk7/7CfwNqpq/07Q7d+7db3/S/aCdH4yruPu/Al9W3a/+6t7/6v5/P338TX7xM/gD3lV/VQHfA1Dt5Bc8e/ICdFzwk46eu+2fVn12v6rynu0B3H32d0+qGjTt2d/W3/tIHrOrwDrdm0mNRUb4P4eT/J/NpB5f1Oi4u4aVFfGfJDapeIAi7W73PTycJ5H1zI9nA/nEPml/ercj8EmAkPUT/qfrsB++Lj3rIryXn/609IDBp9jHZ/dcBwNlH9Vv76P6ffuoensfVe/oA5He3Bp4Ihz3xo9//cnHv6eGmob/fGRj+ic/cXl1n8JXn7lw+DTYQ+cr/7WrrZuj8P4rMBU4UhVkatpP1IOYNjifighC0yeBL56U49FfANl+GejAn4FFO16iOrrz05+Wb/J3Tyrf9tPf2lNV0XXv78s3flxJUHV2gb588ikC95n0W5vQcW1qLdshvAc39kuYdFPrT548wQ/v8U4evHjZ/QxeIg/znl/2PMG5vydTibiKICXHqkTyLbz3pQ1zx8MaABr+/28JGgEtvABwARYCrxSST3nzT6HdZ5/9DPv82Z1G7vpRzhHOxh4iwIcIeIcIvOcQAWUIu3ObB+FrZLn3XDzvg6vqW3FVzXFV7cVVdelEqsvhqvo9cFXNcVXtxdX7DRFQhngXrm4XEu+Dq6pbccVR5cVU6SyqyiHqPfDE0eTF0nt1H3j4Lhy9hxBE6WX/bEs/VXTZaHYSsKjJl/aHrkw8W+o4Haj4drD6eQeKGPh/98ThRcnM1e7FxKEZzBzAKMGr7D/A+w94+w+8X/8B2b/ds4LXr8rwkFt7kMpv7Gh64t6m5T/+vTtj6/FddwDX1aampE11SRtx+P6xS1jfuyeFOce0F9FuPAOkNse+DbGclRoDTU+8eUZvn5MaLi87KzfEHzlrAiH2ks5NOYDEXgQlpPKsAanG2/0v/snf/MvOQPBuCwmCFlS4WBotNiEtwjvP7nxk/4QXZqg/BZSf+HUudzSNP7HksZ4ddRq23/lI9m+cFoy+c+e3oNMJ1ulJjzk/dTs/UVFl56dmZWheKMr56fM7Nnfe6bijVmb4108af/Orf/nY98QHs5XO9eMvuzse38F6jvELdrZmHmfu3G9/XHW/7cXjOz13vrrveN7UEut/jJ7oi/PG3uUd3qoLWikuOTUz+q+xDBmvdH9Hdqb66qK7OJZjxzIo6XmnHU+/cQFIt0CWA/AD6fGLHqnq/syucRCnHpuglRoKsNtlrOwGO92zFi6ckWWMgBqpFfPdwyrBDNGfUm6e+mvj0DkhENFu5gKrX84NO4145MX+VZTYdkZrsqmADqokAjQ0t/vY2rJDBCemIXA2f1jMTWENSuzObvWBHUYSlOcXajqjYRMRMBINlBLTDsgyviSGAjJOr8iZI8hOUEVwBF2sHDpTkKPErCRy6MYypx+KT4k+lErMTgs7CCZA2VvDErAqfu24lWhg326n4MQOZ4kWyRFreo+dvnFaqEEuh468ar4HdzJ6JjjILtnsbqYGu8Tc1rG4FsoAtUucHw/2iUb2BYvuFh84QSvRjpd2skI3WFDJRkWXTRUZ0JIsgOUxb47wdrj4uoNYNdglZhNJWdtxfWnKQa4SArMRw8uS2m1wsbgCY6IVL8RrhHeMwqiLWE7EUTQ8TVpnyxwpEnlKXE1Q7DSubyxYezcO8Ha0TcwxNa0vFeRCwIHsGJwtDgrQwBoedxq4InNi/pO81vfKjQQZh3JCdpLV9bVtNoQ3iCncTsE8AfDIAlboi65Yw1EHT64onxhxLIJFLEFARlfcRBchXDGkUpTeQZSI94oZKiX0Hdg/kJFEgajNPba0ql/OewZzRWvt1ZgyVvuNqxs9fVrK3TxsLybrrt/mtG0jiSuj+qJfpYqau60T8VfZXFYwc4PsbAgIKJRiYgpryuAptVKvKPMA6kRWJcvIyqtOhx8otxraKHUu/3ODqBQYFV1eTemLMX3jSF+OOV2q1/BJ1BNGXaLdVSJVTHrxCC95FXpTyjs1Lix6TCyYiWHZirOGDBdLMsqy725lKGLJNgYH9PMjoKCykkSEWfTT/waV0uae0TulLGon9CwVKltZYZFh/bzPq/Kfvy6r55b23f3hSUZVzWGVw6hXEotjjmLQgwXoyNzotxbjHhnrHIJ0KYBUxCXc20g+NZbTOWwoIdWO3Q41j6p19OwsS+bcbcTic0ySTaxn6Rq2x4aQR+htoRjmV0+s8A7VucjwvUpYKg1ZpiFqtLcqMxtGodDK6TJFbDe2I4FbBVbw5pCTPDs60I9uSscVewpyLrjcrqawuKbdqd1S3W+QLIG0Oe/TZwvsNOGhuHs/QlIIBDKMAQOwbL+Hv539Cqm9WHbIjExLWLiEBxuzEaTZK2cxJ5Lm3Ai3i9TpYbvmLr9NKPAX8J7GxRgoYAdd2Kgbd+pVDkbpkF11ox8b0paFtCFBGerHaSO8rqx5bEb7u5LqZiFcjtWxJZc5UtjQnZiukXmfgac8AcJRkHTP1dcZc2wW676u3Bj7Kx7D+Wljd9vLVls40pVTX2cA/+ZiL9aajWXd08MPXnbwzBZ7jDD/BG99Oo0b61PsatQjV59S7gkeRBbYSyT4N+DogJUO1kAJXEpWjTNtfksCulcOv5Vsn0sDA0v+J/b1dN5jHCkb+aqFZEYOXFL+A7Xes42cWUIO3ajBfSCPVLJPmdMHWFTRRze9swJW9MYL2OJD7m/kaXT7m/FRfpPOYq9xtQSUNkf2OSOq2JGn1u1v9pd95HmCsQP8DdS4SusXIet6kpsX7vHEKXc5XohfWzJ/qSf3jZUtZK5zr1dXWn/E/npqyqdW3gReoxvQPE4ajuypV2L3MLvlE1Uk+f1GWHncu0I9dU0kdo98ahHHrzNYRLIvxa1BFfzSIih2D5FBvLypmF/GEppee6CkTIrE2ME32QkBNNgx8K3LD+4S37rKqdC3dEG8j2QRCvrYLkssu1ZMm/haLbxifzzBx7ULF+O1aSsnsKpLNEqZKi2ii4VB7AKvQyEtM7jNkiul2JLFXOSUx3wwHFVLBvYABhvcRsmGpkWi9Hu1+IvdRfTQp8dW2fE1FmTdmqKi0Z7149kFtSU33pdN94wDd1BBa/eY7r1Sx5GyC5NTVfPSb1zbqY76nUuqFcfdtPHsuIqxSiqDe0SzZx9VKHClojeVVi0dSt2PFeigytse9Mn26j6vYxqBHNm6KTEVvHvFMlpk7OOdT+LOKi+BPyjZO7ZNpgS7zuOd65ldWIZsbdaNhNKaGlIzq9W6Sz9Sam6IkUpqaJdBhLJH7RgVJ4DxMMgXqy9m3ly6uO8DtWrr02DPb/wvfsMjIt2/eP3/BV/fbX9Ogcn25xjo456KjPOVVNP4yGkpRLWrrVI6QWkpSoS5Wiql4GTwFN/Ld195gf7F09/3gMAhePmOof+p74lrV5O3+ritzadpvrtlf3ji+/Ir2iP/CXz+aftz3J7x+SSopObu+H7609KO7/nEJ+VG/Qh6CbZ1B5U2X4Ko6nnZ/fhOa6AteOe+r/P5v3a1Pb4Df7XiXuh9X3NT9+NPsajuVx94AbhXOgL0KPqWCJPPCrJedAXbOv38E0FeHOi+DxzA5uDvgj1drwX6KCzWDd2WZwqRidAjGygEQAz67H3l5iZe68BJdEDsdfc8gOnJkgjNTVQQ4edV9+yfeEwd3lNfCni+L7EJIQ8rZ3L0fYTvOAbxFT0CGuGh8iPfV7yLn9gzAurbf9t7Q94+O1ta2sCcLO0W59xWCQ8Cyu42MCLv3vtIPONhjM8+ghYPAOBf+ZufOcnYLR33vvRhHWRfS8fd7h74RClk7AOu8xHVbHAVeBB7nc9tvHFwEOLbcHwPXtEot/aKrNDa8RSai2YfuNBg/6xIiI7OntaW17BW7sJ0ODZaOQ/cjg9o820wovAttPsk8MXdVi6MfHdbfX/3xPcOIoLJ2wYkUyBWsSEZpJU4+SWnsejy09bP7vsCnR1BeCUSUXjyfDs8BzqbH9Bpjl+1BduDHT1377S2P8VNHoARydL+oCuIBluw6390AjpeIywdnT+3XwJIX/nsiYK84T33tDtSozvIE346X/Y4uLpH5P4JwoQTFbDxvBIcsbMDaYWzwb+DOAl46HjZ1vaRRJ3vZ74qRKrvq/u+R3WVlbi0lC+VsTiKaSibLzjS2x90AHK7/G3/3hroeeb7Oyxg4oGluS3o77LB72knTlAW1nP3mgKseyj01QdcTr6zW++sUI+5Ju/FnWs+f27vvO/urmYBMkhU0aLyXjnx+isulO96BasYvUQI22K9RBTjvCoqfGDdvX5sf4WbhkBm/9OgDwYMBNvBgnHOA338P38lqqd++fzxHYzs37nfw03ZiI/8MCz9vz5w5373yyZw7i6X0HxbumFL4tKSQ34H0pYZztG9AOKOGbxie+4GXRSwhLDr7uevec9/XOhD29oci+D1i3s5trIi+lZDdTWVlZXtvCa9ElATN+uYkSF9Y0GExezeg37qfXFG3C6JZegz5Abz3sGZRsjP5tjmvLiQFv/Chvwy1nV+QaYaBLKv+Jo9ETETMRbflBNYmjvjjgLfO8URRbyBj6iGUvhwFAyJTqMp2zfj3AVLNxqJoIYYJIB5kp02MWJLOAwhH29pwhgJ0SPbaw6fwQ/gcuNd3esp6gyG/CY/8uvPH1T9sXemoe5n4L+NsJNelljXk2++yYfp1pswu5zTkzkWOsNLZrbnrfUhMzVn9OdtKMh8Ewwx6aM4M17xkyhIAMIGXqDJf+i9MndGxL2q0pv3/XFoVrjq5KTzF6ofrnrh1Jq72ORuC0dbAGRbiQQS+PNuD57wzrsmyhmFTTDMCdV5jGmDA7u0jheuEE2qqvFmO7wQabTf6MeLbFTz1x7VtjhpVPTE+6+B4IAoY+xEjGqMvTEOxsDDB7Jbw+OEEc5S0Pb6qEKPb+ONYhOAJc7IVZU+GhPo9OhxlT66wCZW6QLKEN68sbRaAYsL71ZY64VRhC8a263AO4qAC7IjeH3EVU64x6EtaMSH2+4ztq/A6WSFMSA0GOzK8b9/+viX/9L4y9/+mu+n27kBj+/8P8H6uqrKyjv37UwCeNVS2dxQj69EmgC8aqqpawg0wCuRDwCvapv9LXWVeMCxmD2E+eO7QENTXX0zNBO5AfCquqGpvqUeXomcAPyysrm2pQVfUeIBvGqoe1jXHKBXyOIIRcvDytoahIIyBvDDQKAyWIVQEPoR/Lqahpo6HJEzDn0YqKttuYNSXh56++0/iuOvX7YGgKgyneDO/ZJsgi8eV1c/qLn/+nHVwwcN99tsydjy2Eba/bbPH9/B9fUIFhiO/YwLGd4J3XpcgZeAFeKwpqD/F81guOPVl7uhP/X2mdGwOT9Mf7PhBHwCf+jhBT0FvuDTzs5ANy4svJGzmI2w8Xm6fJJfyhmDlhjvz6VoLOi7syeIG0V9bDyG3uvROX2KzTf6QKrw+/rGsQGITH55CPiceriXJXf/1Au+8fNXjyvU2WueppqY1cqNORh2HvT0sianyL/ZRBCtRIbuCKzAxYOIdrIxOKLdyRiA6PoHdYjohgfVtyK6GhBd/UggWgzM94or8MrCkSXCuo1rvDAzivepGCMn5vi5GT3R51NG+JJjf8Y4m5eIptny9jPQG+KX/22czdnIpatpxcxn8dI5gN1auwC0WokLELcoSiN9LLetL6bha1wLi4PF3Di9xOmO3OhLUxLdKg5sdPOLb6GRxi7zOPfwgtl/ao5NaepcqSvxii64knhW8lk4ot3pLF88rqt6UImIRnzfhug6QHRtpUA0/cgOzwEYUvCSm/PDNjcjPpGVM5jpwEJjiParFLG1MdELUEhs49IeOCQOQlQPRwGhmIaSGAPZYPUNS5yDKbCwQgMTBwPPoyxMYnO8GWd0Ax5B7OMMI+fQDTTGxcKhlKhWsaB5OtXoNd4pmZ4XD1508rwfYlxX2s8Xj2trHzxCfNbejs+aSlTBNj7Z5j6Icpxw6rDC3AlbQ9NC5Qq0UgPUI9AG0Lc1/3XGSWfJLjmYVHrC66giGbcs0JO9KChAVG8t21c2jRO6OFQ/o9FVrBIkLJlzGFWZs0Zj4RbJ+pS+HNNcc7HRpqZBcbSpWVDcDFqdMyeRffm+wBePa2pp/VcDNm9BY50LjfpxFjs93DQWh0Hj2XYnB8jeHSJ8qi2/zpgpsHbGzOl+YF1HAnAIRbSZZDH/CIPtfQcw3xIhiws8v4D3QcdWWW5OWHq2qAVTE2/7jvShBABBHI4QYDQOgWeMDLGJqeLlGPEq/ESmgzF4jFcObvQbuUthHR73scgxGtOHCyjHCZ2ExMNZpA5hYewNOxop5qL64aYkn4p7TbCFDQS+UmmhqbiBqXmWg8xYo7XgSliDtVDDiVj9jrVQVY/a0hbi4vKs1TW2PA1Igg7lIsgOFPPbLDtOViTKlsiaMQnqM8nlc4auFZRaUxU+zgIZj4FVj7pzpg+/SiaNsbyxeOSmphBwiWtoCwYs2MIeUWPMhfitmONAazPVh05DbKKY3dLHtp1loqBDU6elgUMBDMRxPXSFqTMARd+Bhv8MHtPlrfrqPMomAQ71FInBDxL3aiKgQL+aBwii/RGtoYe3o78adWhtnYN+pHF+DnrTM29Y6FyumcUYjsB/10cWwGtw1goouI2oldsmVUktUZwfO5JbJetkFLfMFmNG+gAbLqaJGVFz8txDcUnd0hS/VXbf2joyJ7cUvDrz1Gho2UjzdCCxJdMhOarc2ZBfPH5YZaOq9lZUIafW2+KGL4ok3t92tAlrX19el3bGwg0YFvyKS0w2RHUYLuhjKKm5FkyzzUU2skc/4WXJ0TBpTSO9Ds6RlXDEkL1zNG+Q4cJHA6lgRvE6W8m16Su67I7uBUVMw9/8RlW2OUjrFu8FJumPfRygSAJHIYlGDjjT0CXdroi3aE84mlLFlAbA4G7S0Q1b7UdM4/3INNrRgSZu2+Pwsuy2pnanqbjS0Brsj1JLIXOEEI1MqxyuZKYSg7sSU794XP8QrEOQL5XvYPBKlcHJ1rBmr6ze1btkJJrXu/ekkAGJQbbKzDa/jPdaEHA0DtpWELD/2rialvaMQyvCQH/cGEAFyO+FBG/6FOUM2GowZDjNjpbAa7Hphm7bcQ6sQfCSitczPK4RRcpMHoC9btzkUQxcjWIH0QlAPXxt7K8QCJgptjoPyEOa7+VxK35znmX7nXWioEtTp82WRjW1A00dS2MZ1O64QXoW1tRhNfoHJmGeT4D0E2uNRuXsAH1k9/CexrlhR0U4acNERCdrGNR8PbeWqms9al74jTYFcdlVSQUBwnBsUvgmc0O8J2F8ggGcPCVbXRCoxM73GKiOXuDeFLq1XNcDlDCInkqAaqAOgbJicqFpSb7hBBt6A4YQoEFtAjglyLgvgODibeXZqLExiSyfODLCCRY60U+vHGLZaNHUTjUEayMKyhxNLfocXS4UdCoaMltIUxeUezd2eyB7aJrTLzUNC5Mg02hAx0LDzG1BIJm4DTqkmghUfzuB0N+trhUE+uPiNN+o57wGxow1cH1XP9xQVxmsJkzpiKyhjuZq3SwUyuprY+UIww/84ln9lFMwXkB7dChjTa/jJ4pCt+lC0AEu2OkhdWDNZDH6YVu8bChkgn7ncYc/9U7CS3YzgHl8qzt/6lU8MhsVmjoZTW2uURu3X4v57bZbq6S3g8SqfFCP6Kzz6BkRYZEWUa1qEcEMZeD06wxKkv0pEON8j9i2jNAmEigEa22uACpEWDc3+bK2jx6eITMWm20s4+pdPNJHN82QdHBZdgktIBp9eh0+shKDIiy4l0I4OBBoBB1usPwEQcY2DszeAX01a/Rfqq6txIOmzkdTe0IP1hg70hPAHGGNvsG7Wsdjmui7L4mRyaV9jUAWn9G8rIVT6FZ8JunhHCUgv4NnWGKezcaCfZ4A1P9DIkvl7WSpRUXyqF4qkg2bGjDnYn4V2AljxtilkEdXaSAF6D1w1pIbmPEeOibZgp8lT3noJynJA8vXWrsg2Mxx7nEsrGBMARqfLUuq8IAxXncNs44MgPoAFYpZo1dLeJnzISbSok/H4cHGHEIUPpsFvW9SDL44yU5CqkdcihhNPXWhuX6hEdnZsUSzck2cYmDhehsCX2iQJbiZ9aiG8FwiTdx4rqm2UZxdwlxXPgnqBTAZmTMHw6iCwSzJSZPLPD9AGZ8f5vclg8sDjkKW9V1YffAGs87xQEaeX3OdzFXo4PIntimzBeOhUtrk1vXlA7Burb03KGpwiEtV+ACKwexC+2v8wk2RYjaJIdfN+Tq8+BdjvUmkx+kbc2car/CGNbv3prqSjQxZ0yswJkoh91Q4l3CWQg/wcFKdEqqD80nCgcc2U5GsqaNqagcllOLnJyjImZpGWx2UZxZxzVP9gVaVtvN265qQwbe30wpXJCir+LUUVyCieNiCS49ytBq41uevjfmYFV+v4LsbG2BxqoQiexGxEknRpc4wheLNknWaNPbnQbaT9IMxjKthI7znphW6VJxWD4lW+JybwZTHpQLKlKV9h2J1pRSTE/JSTJ1YWYqVoloTY/NRNbWDEorx/B/b0wOjGwMDK2cOxR7W2bq6+tbVVftOiklXzwmcZvQ3O2z7qAy5jtbYyCZ4B9belR7urUCZlVjAZPKjG5ViaPTnLq34IMYnQK7PHiKJFk6t/n0TFuXMrrVwDh+WE3NEqwailREdRNdv7qaYXZBUqimzruQkvFSSkylLolLcagQFDQyjarKDEhLJey9JCBbCYDyTV49jjU0JIViLZKq+XQjW3ioEJ8Zhhmr/iusJxhXoGnA3S4mFzbPr7Lhgps8xwDGeq0DNBNLtsoDrjF8Lr1INFhZ6NRPj6CycxhGEuSEYWrqiyLhHi3ydZeUuBJnRJfIRkFhVJagImh6c3sgoO02AtOJh8xEgpHm9XeNecSUzLSGnMmNBUY5rR0yWkEFTh9fUDkooqtxaSvHzoVlQyTilRAajGUJY1nKa1lS+g6a176Sp9I35RgjRtJgf1VfzwG+A5lKa4sZO4hpmaOxs4uZ830wFbXYLymZT3mUI/a/c6EvgPOCuFFLtcJal8qgb47tsKaXPx9H4gB7S87z9UQkpkZqRWIMkJlvew+1VnnjNNvoEPcutzZJZeumpzlbQk+PZCd6XkECTEKCbpHZQfoXifbNkDiobVNhhf5YL0nq+J1Ld8A5qVr6Tmmr/0lIBaXI8i0Gg3WQpNfmqusC1mCgUL7et7aEKdrht9oZYJuOi48EC7u5zwuHpqQjGQ4032/r8MFvf1Y/TZD6aJ2vFq/1SoRqJPSLaiYT8pYK+tq0vx9jS2q2EUydUYq8oE5MLEVDq2Jgl2NbE8HxgTe2ghHB8C4HsleQGReaN6IFiW1bxYFDNu8TqbfaKiPnzALo04tPrKFh2Q6W0wqM80yuUTQwm5SIGIsHzjxAWFVpxUME3EOHR0Rh8g5kPkRQL9+P6W5yEXzEgmrvRB0L66JabYuhfRWJVlUQyzPk93WOX1zAY2OjA8sbcrEM1l/hUZ+SllzozwqneP28eofw3wpdljJcSvGsqKJrsT9LOPqBtkw2mwoHADQwK4T1sIJvl0YOaWx1inrDiUA4EHkVcK8Rh7K2z4tUQogfWCx7hTp6yrSkjtw0WiSJFzWjUTC8BkGgybm2ZE6dqgBajsNlx8XieAG50fp0fxr35I673rmPQD+478D0IDC7xDmXPRjQB8qeYvaaIE7fpToCx8e+jsJ7GfYfi9R4IKONQ0bShXZFaBW7kRAQbK3n0+El2hp0s00zx18kR/WzOHN7XB29orjbPEEpw93lilTYTMBLC44ogl/HMojtd6pt8ApAJDcyjgv2tMxQhFQXA5jw0hjaEX3VkwDKujuyWsd1nLS3TT2Z8khWAt8IqA1H4RDAA/oX/iEHt4Ar+SjFqzZzNIN4La+boCfKb9AWwGdiYLLUEZibvIF4AjOCu33jOedbI8SMXnSXWNWfq8D186XEM+egbmNwQEl2rnqJmLU1bM0k6FqFhxHwGfjnTj6d49G16hW0cw/rUpOLVpHGlEdKsxBDGSukBQDTTO5q0yTQp6DWQMvrClhnbFLiBj/TZGxYNaWhgHYaB8uAaaaXMr72NgFqZVnp4p5gbA+4q5hc194N7CWllSa5JH03T56b08yj/a/aCHV3yX0Mj7DKvSf9AM5Y29JUtbMQya/AXm8jyKOTMgB4LsVzMng4PZpprMY2O/2GER7VuNKEi54YQUmsmy7J97KRXU5eLaEPqURNa8nAbxxYPGDZSlKyGR8Bz69yOndboSArZuzCBBeP6VNM3evXoDsKMGR2zKf5XKAvalc/oaM08WsN24mQnmSL0IISlmN4myMsz/IUYkVe5uz4hnxA4LA74ID0umJPWAGf45X3qQ2ORCZi83nvFIVM8LoFu2o7XhLcLzEyLjdtuh+rDmPNA69sJCFPpDBLdrsoZILVrSNdW3u5pYs5ItS21/2NlZ99H6Ti00ivoiAwVYiDuBEJIKwnk8fwwSFnaFQNRLSQxyWwl5YFMCGP3DPwQoU5tJ4SCAzSCGQlLAckHBo9GbLbYVhFGJWO7+gjuqBCksFwIz9aAkhalYENT+3IeNFzbkTDXisosNXWymjqEpmJGfGOzDT1gQA780uEpmq94oDaSaLKYCVm3di0TsGxs60QECjC0U+Pdl/eaSkg+6YUOhfC00OlR8WoGA8A88ah4KWOdoPH07B7bXCSSkTo1UzmPLnWoZgOEGQ7cLDJmk3IHGdf7XsxydBoNr5+t6+f78JpSeWkxmFNr5uSgvp4yZjG0r6diVv8VbQXpuX1PSRDHFrVxo9FYLLqiSZg0teqI3UBYPPyB/Ef7FyANUNEYOedEguUcClNX4oEgBPvoAFhaj6fR1i3mU+IDmpoZAo/Giac6NWfI63RKznzxuJ5y42pqbl99fE+m0kU+Ftoq5t6gbMKexEJLLwHJzELhLkhlc2foHt+SQQvL2I2C7FNCAQm2OWyubRlXcdnGzKRYfk5fzVr74zataCWZNwms5slbwe+4YUIstDioh/NsPkwTcrw6e4oa/WxvFnCQ4bW1uKCJ3jj8ElVK6R0SVpt7eAgR6H45D9auU4cHGL/yQQNgrrbKk75ZjvFtzOFeEnAezwcGg9PIgeCKF/SxExiHp3UL/k/DdI+JqsjMk2mL760YAyjdcRXgpkyK77ZEQcTjT6crxglvE7/Wl5V9AA4yvlxas07QP9dPz8ybSYy8pHekEBtYgeUAoKATB/r0OA34BdSgQOud1hdW9fMjDNefJjAtThh64+bNMnWPh0H51jsuZrvOjSPiFBxqEoXiL/7P2TqoWdDb/GFtiyYuHhDc4wzfNuPPfFng+dM0KXpJOqqIRBzuKojEmRxVTO2j2925OpVUoGLOfeZGn5FfwjmPXFhLe+X3H8EmB4KBR+DII75SrYVT3NvILplJvjU59AbMAeNq2JrdRgs8N2UAUgujeioh81pghuuHRi4HoyDqbSue/HO00NcjmMVyfWXMnsr9Rys+yCIHmKXtLh7krAYFHZo6hv2wmQfLQzwIu0jMnJSrjWK7pBQpBF5RiuV79bEZsQNfJ3RB/e26AB2wKnvnixY4up4n/Rgi4jt5pDlLpApybzpBSoGNrmLodD5Fehz0qEjdAsM4eepswgysGEMTMCkwnc0QTwjdO2GhawxSnF6aQxNiyaxt69mQkgSD4YP1AbNwiVHlpWmQJgRZMXtFW/FsPY6JWtEttawRZvfn9nEh5CcBOeoq8KBLo2dNHUe8Ew9oyue2QSVoJvp957jlPL5qzeS4Kbu3ZsxmaJXgg61Q6AGXCKikjahRuDaOQOvzf4zxKIa37NkMwzi2J7FuW/HUKd+W44ARvCy77WSKiQouxANO0bAvHj+qtqn/6J2qpF4KRAwuWr2rWJIl2l+B4hhUwwSYwptgJkmBSK/BKJ+YBMv/6wy4xZSs56y58wz0ITUKdYx9nyadnXz7RMjyHoUWUR5f7WBcAyVegoc3x+2QAD/jMXJsLaxQNRtYDMVsr0NQe+4ajpLd4o4ZvYNn1NdUbeU4rYfHAOvz3ODAYz+OthH11QiXTnk1HoBCXNbWvnslKUZxdMPHlvut6RmSDYhNfOBGoYzpb8+z7CG1AY0GjhgQmvLFuJpxjgfwKhvQ0Di4wXDTFldFExHQIuD2m+cT+urE3Z/VVf7N/19VWfk396Qq4YjFvIqDGzv7cASFOgjRiSm0ZnhoV08vqxKOksmKVxkCmQZQN/0ldjSaIeAdV5EYh4+AdDASkwjfySa6Yer0PSlEVBVH5hCJinV8oxI1RV317eZQFW7e11TKHJUZn3mT1NNjyKeja+RKVRAbCFd5ZAheSY2xtkzhSZRdk0siEWxilG1jfhDmZMPCvzmWpKDOgRdxlVzlYLlg+50+PbqKwbWjrDGKO/yYACxOTtmnChZZoVcE8N1H0cByEiATb6MBXOB1kZZdaUQcM5o6L0021EpnqNE34nd1BMcXlKUAaV/LKZ4k4651D98Rd1Wdif9Yicz7zMi0NRzV5+PG5JDQ0mLakRg7zeK6y6Ycjb05gXqER9T07CxGVZamWHSXZUfUTFQCDfEF2v9gAbiK5eZQg2zHaVcDDSas1JRWIqwYjVIEiMQhhV0B7cZlH4tE6fAYwYVaQ4Ec18V4DDSL/NamPybu8kzlGJpedgVAZwaXF8BWQHT1jCEyFI/RG1cTsh4gtMEcjNM4Wm6RaT2/6mxw2fTQVJhAhUStjRUMlQgXk57pgb5xlphSxZHsMQWerzNU3wpps7KCVv3EBs/eoxSBh488Ek8c8XJlM9UqRlrSV9qfr8JHNSn08xBf2HLZsY03ZCZgWUD0u0+49zFnjpIbMi6OTMEC5Xl+ZfL4z7HuENrAExFjYpUWLg5Faf38bB+Pzt9IiXizZtys4t5mdIXSrovZMWO615jepZ4ISkwKB4443NQj68VLLFSFEZWpPJvMUvRBH5kXpcHAScJCOyn9OgkTxpnn5tSqYd/kR8zUtrnT96fecc9Z1T/1RsDQUgOpKnE0FZeaCp2mItRZy7LApogRCJ8XFLS31OYXSNpqihRUv2txS+sQFnfGJ/OUMUqQFanhbDKiZGvSQGAfwRJGMtgOOeYnLqyUBgqs+Ah8IsMFZrIfbD/qWKZB233gDmVhpzQ+QBBgelR2plhIiMgP3wvnXpJtvAMCtoewMQ5lI92NHneMwIGSTp/x459VLm9e1iq1PXoKUPANETVEYaOeDhLVPHoP1Nt7Wn9M7vr0uTgDnZzEvVNjPsZCV9S/kyjlRGPusr4L8+gGXX45PG5KZUccY5zDSV3QriI7ChtbyxjdclKgHOJFYoB4MqiN3imWHSAYCOtGesfqv1IhQOHKR6B4PSVcuHac3JjRJN40z4+a2o8H/2r5V4F9DM+xpbWvM0ohWB4g4Pv4VbcrMzwxUeUos/EbV2BT5ABHkOF4vwLx9kDod2we8CRu/MgaHkacH26zwrTD9fPHoCz0Q/CyewFSbimgJWbOD5p8q1dSQeoxJSpJ2kMkAvMD4AQN+ZwAAj+4sgX/sckpNQxpJNKwLGBkHjmVkRmBLE1OwYNfpXIuRy/fe7qgACiGYGQZXfDra0miNNzO1l4M533ovA2FcBKJQzR9BlZwCC4ElDAkuwaJMm+MH1QYo28qWGi2AquabszC6PrxlHKOVgBIHiQpaDxXHh9hl2nqW00mjqb00yvcvFvuK16fAdOy1DjLXRA00Lc5iSaAkUgUcztgCxYvt82jY3a0YEYPMDwzn4LVYYyc4EEMZQSJYRVfmkSXV4iopYcJzTweASrq60xJEWLANPl2te9KtkRM10pMT0751DgCdI5J8DwvSM205wNBT+I4ix2qAF6G5iDBFZeEx0yuhihsgu0Lo2zrgl2eWqF9xwNx+hA5X8qERKhECO6cGg5BIQ5OD8/GA28fYS2M8tx/G7U2jjQPijT5lwfPTtlm8jVsm+3rjLTahNuBuawcy+9Cr+PuTa74VBuNepTLUooKbuOSkBBNSixdsg0QF8v7FCUkSNGi4EdO6EMrdCLjI7aZKIQ0WAynWUoVhbYiRBIBB7sXPLditsBGlw1eH4NFBsyRFerP2DpETr+ak1a6mUmVM2Fth8RGnyaxh5Ia7Fjz/ALblvC5WhObTBTbBAY25+dcHA2JoqS+5nYGdx0eAQrs+8h8BhvByC+YhUsznRX97t04WnITT1fMDemxkAx2w+8soshoDpe+nCR8m72TeoxHJRKjPGYbR/pwv6OEAiSgQZ6BsYHRQbdhT5Ahh8TSKGso0i4AvSFCSQDBVoL25to4mpVA25sQeA2OD27jTpOo86Dbri4uU4F5cXGwBldu2NCFLUvESc5HtzO7C9Wi5KKa7U9HD9hklI1tKtKERsUBM1sS2WwoYSV7XRsQ/Dg/9UHpoxgRTO4a/YfSe1bOGRCX02DYGUebnpuE/4rZCCa3Z3MqcDwQLs57kFixT4kqybscOZrEjQeXdiF2kaQr6rCj4BBHcuygqzhv0PBun1ma1X+M7wp0FrOuw0bCwHJ413PoCYy8jJ5L3qOoqZqvNXEK/dw1+g+Ms7l74tiUzVOes/nmdFZfjWHS0NkcpTAhNhbnzdwBZTFJM4Tgk4hEpIqTTSwc0YGik4DpXrY5iNAvzquo4YG8rJ4Mm+l9Njkg6hkcT7GtM5qDvrRVvDxWAJE5uwLVmtqdRq+94kWthU/hDKUUPtiDhTCdzeWEovNptXVAr3fwvbILMR31UQYsD6BtFq82wCTFvUJRbV+QiT+BxsQ/FlY4VnuxggssZUWBUk+gwKg2gqu/9agRHnYf1yHJgvHo+CkV56BNK36ocEotro+kUQrp08owCzMWzwdVxrSjDAqaNIklD3adCwRsL0cG2mEZuOPsovwE93LeET3CoKkjwscLPgrls1AENyl5wJusMJbdlv4l2dWhWba7QDsM3GzGKwXBNoSXcv8N01GWYzy9LVssrNJ+heoB4VbD6pR+0ueYi0OgucJ4PUcC1wNaM9txc0ISw7N1gNUBCjvqpoSEXsKN0ul4CmPRmTM9mS5eD8FisPoO2cwWuFEAIAYE+i6Msby5fqiHj9WdU4lkzYNjDcdJpOUgHnLxCzmIUs59HF8gv1fTPumtp/6qVNsGt/53IphUHjphhwss228lhiowQRCTI3mFLbaVthYvwJK8+8fwJnzf4JwH5MekKIqjj4Vxc4g/YkrhMla30VfzViJD2XRsVKTeoWNKkaH1kEg7gA8p0W77CIMtlOk3cc2m50QAabqfTFaRs3eeoKEVahdgDiA2wZLXl/rN9A6252cIwdXU1/EAl1nYMAY25dneYn4fd0P4TrjjNIRByRhHax602ItxESsgr5zRaDQO4MkYiuuzC/rCDDxyYwyPPhDucJtoOSMxCA1gtbJjzLQWyHT4wSYlbmcYKwmehdQf5hlVsyPW9BYbj2vUn2YPsYW/loVJ8z5TLha9RTBWRzRMilu7krtdThYDvyeEjDjXNSHAYpV2EkPdOw+W2n4gFsi5HMTaA6FroAfaraD7sDaxLBCB1OQMQEmYmNZAKbIstwLq6J4jVpNZ3BcsxMHBFjkn9ilIazhizJ4q7h/bPDLyM2zoFE/PjqNVYZ7smzcjAgzwjaMruHr5FCVUxdysebNsDiSBEaFLtjZljPXDaHi67NA5pa0iRqMZWgO7sFo1FXDN07lo6RxzVO9bIa3mum4FJK3YJmnwZtp61jSvBuF43pNRHqzde8NzNVcqRArkcsSaWcVXS6PKIVT9bJ1NzrEbjk7QLWuzeMqXPxbzo3iWnrZNTs482UAALIBp7s/gLgrfbocRsBM+Gh5LBazYeRPw0hy7BLsb43/KYeytWcwrn9iksC33FYfpO/DfebZblAoMooztS4mYFi95RamxVigCE4WJweAslPHUDFIRqnkG0zxDaeoQsMgGYBkaB8tWL7ihCupEDBEtrr4Z7qCmDlE9YC5SbJUtr6LzdXnGvVe+r8xOY8gWmGOBsn1iE8tFg0pZONfM+CUmMEyvFC/P9NwFFuJiw0vmwAVmlp/mcXHT8SUrfi4ezMktNedIXMND6sB1C4+sJVJXkjlTZrlKi3Uxzs+B0+ESbtu85TR4KicrnwFvCE19PGHNJBwzdGJKX1rTV9fY8FDxal8eWrGub8xrvgV3s4xtwmMsv4e/9t2gK0ax+KV141oeAaQvYEUKi3MoZKzE5FFwzK673gW08l6n+MGHFNZMoPEPt82NECri6LoV39OTOa4RbMGrIE1Th9Hoa8w2U/HgxOTpdiNyG1yXG/FKSDzOUPmg8p2YV+PAdNLuLekvW1vmJGar35JECYCaA9cskjGv7bMkhbA1c6jPO0YOfbQjToEDsxYvt1luBjDGJlMwBYFP+I7Tip8bw6PI7HC7eLkqjrDwLh1TXpm+pg6gqRPS6CuxlyVKItnDOzVf7AuhiKXnxq3FuHIrFLi1tHdZX+uRiaIgoYrbGieGMz4uwr0VBNLPqur+RilzujXMt7NlZhibHARNiZGx47SItfIND5a6YkdLYvP/aF0lhX5xCg6XtT2Baax8NdBLkQq6tOoQZPrKSfsv4OIBgys9D9JDmAexQ/z0cp7v3B9QGz12QVcDGfkl1lvQz67Ui4yw5eGc2X9KY9J8HB53Y1Fz/qIxaTQ8IQ6CFok1l9SodypxRWM4Msd1G5d9dFwNhuB9HOrtXDz7GH2Gh+9RNESuCBEuubwykwP6Vr6C4jKYUZdJOcf1U+AbUOgGzMm7xsCItXBmrObYyACo3HuuwI8d2uFGpOhbT6agO311GKm7Mob54/z6BasvphxBppIq1AdaDQt58K/xXFRq+pt8Qp0sFpm1wzxGYoVHvTlIY0fmxqyngIgHbZo6jKb2qkksaJ4ZimdRPAlPQ0QGWHYI+8imRB8IKBj0qjfN70cjI897PRossTouvh6WpIq7iVXnDtJtj/rEzDcxtIXZl3s3FbAmYYQilmxSo3T0GoMEmQMZeANnFySOuqgAJrwzh2+gUHkF+lwfH6YMejqPjFQDfZFzwqYcn5jzll+QJdt4ZxnaEwPQiI6ocxanAORi7gi77OMZl2uzenRLLhMkokIMxwx0o05TnzXlNZ8czRhRopS3knfPkbRTrp6DJUSEXjlzdmFqaee+9r3VOVClz+diQDBON/rIWK2w9lKYorc6IVeT0hJsGrO3T9BmMU1tXbuMY0fWmwH4hEeseTY4wb+xy0Z6qUoJPs5y8uzlS2iDMY/zQzySQ7lMuRSoagINaXBUIHCsWV4nawlzYqknHPnyQEKPse1YQu/b1SNz6GxhXMaWfApGNRWhmpgkIcK9z4730BA9vBf88aJjKMce1d6+NDyb69tRHwbPk1vUV4Vg90ismB2jaDz5mDIPjzcG+KA9yBE62IvpW9msEd5RN8UEiLxsF840MYl0SEyCr4udLEX5mbQ9Y/CC9BDeibXa7yYFJq3kF4rgfl5jB8a6CFLqV3sUgcKd33SqNOEFfsKwdyKtpsngsgrPGKtpnCR0foh1m/Fs70mvZ1teIlZTnzX52jkhIe9SFAeAnasUv86g4E/EKGYBxrHYEebm1yNvBNDjNlWqaX1/XFhFyxdvbQPAyX+nQAhW8dxa1o8wgdZIy+olejjKZkbsmAQXfBMJohbhFcBi6zNmOk8NgBgse+S4T/wNlusbGaA6JSDIGMjN6Lp+PmZcx0i6UaCClIkRlvn6JNTA5OUFy8YAH9ZCml2fYMrL4mDpJLhnFbFiR0jFfLh4tSmPXdCFZlSpGbrFJcIvNVOOADv41jzodj1rNK5AmwwoyDsuxT6zc8UlCDmetKMvx3h99y8eV9fwY9x13ii7KFTt9nhlDWH+I/THhlap6l0FpYa7syhExSXba6HS5jJsZY7GwREQ0SdqORpXNp95XfTVKXGqbvTE4lnOWKx26pp0iprTHMH6j5hnzV1NIzGExbH5iQpOiTC6lyeA6B0jGiZc6LMpfXoK89VgrfKKzcpWs4MyTcWYps4ZcwLZxAV/2BGnWIytQxCcmoTSSIIBwbEl3Fw1aUr8gh0keM46+urDw1ipGNYoKq/kKTr6G1FUbjh0YtlacQ51KFeU0jqFSa1e0vHJrzPu+0q/oLoLrzFaX3cbpV05iPSbmc7qC+CwbFSofVINZeUomqwySvFJkcI+mqGCTvryAZ3x4NS8RlJOXcB/VOtJX15ie0PwHw9FpuA/bHCzas7OiOqPc84xBIKK/AqWxwbs5ASsFQyB7EyLAmjAn2dhZJvkqVCWMBElE+TkBCZEMyOMYaif0iCye9b2Lk3vm/wIZXbAzNnJWAV1i1sy52lwXyrM8SwMSacxK6yluHm8g50AFMsxcbicr3kzsoOJKaMngDhnnSv00lTUamIYjLcfa/Y7BQ7NAwcIgg2wxjDjR4VIM8dmzdgMveI8tLZtpJa4dt/HEdnlHDsawXu1Zna5++iegeb8xSYuMVYDXcCDOhvBp/AANidfBZEoWN1WdsMpUelckUveOy+HicTD+/zc9+V+geXMH5arUSCq6bvKx8syo9jZ+oA47o7FBq5PROIQ1bDEV2Alq/EUUOGzC0IUpZewGmnynE5Nijrz0TDbGZL19szJXf3sWuRQzg+LU+wz21iKbyVHEk6/CNHRS3rEw/SjcRF05x26jmQeZwEklN2c3/XxZaoKC6CL47fxXRxiu4/djFOIQcYU+Kei+jkXdSDnzEE0zAhLooZpdExfGqDLNRDL/K4RPT6Gd4LwlGcnoKBQRFMJogmAiEfpHmISeHjOGoOv4SmEEHhHxbomSyrg0WLqkH53/CbrTR7PrpyP83PhnH4cyAw+4BgACs2GQHGzE12jLNnJvkX564yZSBjXU/Ax56Vau9pT3W28VKt6wXRAivcCwhfEOPRl8w9P+lG5CM9CY7FMvg9zNQzYIVqz0OVdMzQJahz1/F5a8Yt5TyLWk0gQu4kTBKlpZXfM6jvC03NEOr7ukLwHCyAqjcMprEm7cMPC43hK6yJk7OXQ2OITRxsyN2fGJlQAMKCk3DvroryNPE3gLrMOH2gqCjS1K82cGMfr9wAf4xcamxw1Uke2EJu5oGpisObQMYYH0piamEdqCMZx7EzlpmtxwM256BpsFax8XEBPXFwsIQ6PeA8xeCVDrVrKlrrEKyHBSsFVsxDHKMT6tjl0pgbmI2ugfYU1ElkXBSKvJ4XpMlcwp/txg5KqEc9sYzVOXq6Xb2xeg6V/F5EL3d5kgPPv0YYbnsgmeQJfj8bZMU9BusLUTnUzDZPd+NF6uc9CgFrbcYps4Y6IUysKWwFeeM4B7YnyhIIctopNEPaMwiaF8hGfdr1D7gDlrMMQrjAFuVQ3XQKvHLBzyKGpfWl0STBiVT7YJ7Ht64OR3OKVMhQs6RCIAfGLOqoGf8EkaUNHE3PMbmuECvgRnjWVgPYvJ5uoEbGfkWUqzqWZxwOIu4U+HBs7ze5hoXAVQc7BL/UadbKjlFvUedYgm8tiKUe6vAAUUy0dB6u5lQvRYpZFGhHhY3kq1V6BXkxqFg8RZdaVgke4FQeSgwqm8ErKVKBUGMcTp+q5WD2eNgrXagIElmjnhwLN/rAe5RbPeMLYvqbjckqJcV76+xCrQ4HVNBgWiVTZKyAGmESkQ7CzsX7cRRxK4NVH4TzYCchBYGGvXWAR5JOQmEZMSaRSEKdRL7R9oqlIxGN7IBJo/hpW7S5co5iBB2iAzm4cTI6kRnMlyWb1H2GBeBoAugVhZG/GDrxBtwiPXgF3zuwqZfedS+9JuPA77/8vd2/a1Na1Jgp/969Q+r1tICaAxGCCD3HlJOmb1E3iVHJO+t7Xr5uSQbZpY3AjYScdpQowgxjEPCPMYDCTmSchCahK/5NEe2/pU/on3GdYe++1tiQgfbrfqnu7T4ykvfYanvWsZ1rPYCUfhp3diGI/4RFx+0dJ4Cmc9lL6UqFauofCLszok1hBn+K2GTRvoM/PYqtaVgXkB9hCW3sdecUSLijxuJ17Q7zZxsEO/E8QldhePlY+ikVQHdy+kJkIDiCWwrGeRAqQhJmudqC+YGjMzog222vtPrFZETezuGm8iYmqIiBI7idQWrVWMtut7eLtNQYnRhDETD/0gRWQPjCnuQQ8m2CoIA7yGNx7UPxBD97wDuZrfzNjZvwH6RPwAhscUFwGSrQZowSVLzJggsnTvdTwO7r424qjSkUpbhAVBC48/bHG7w0IffgVVRVex4idYaNnFSZkjEVFLYZK9mwncYEKr2XedFQo5TTQb3cEOzrvZQ9gV7ELpB9tuUPUI3nbRvXuTfP5COipIkya3tB3h4nek3kBZPHtC9ykV4P53EmB4iQcH2H3YHE0LhLsJyzfdEhOUGG8Ue+dFRdEih8UGp9Ahut8lzp7JzxrCSa/J2a05Ynk+WoyNkY3obHU2U5qqJ+ni7IYVuexoQacA74Swce9QwyKtOLMqfQGXp9ODtolSGSISMq22I+g3HFQ7ta845q/MHa7g3Iv9ml/ipXXTRO7dFMDEuH0KaZUAI0J75soXXeZFDSSY5fdSkJ8UXsPZ7i5IyI19xZwqwFyu8P6/hAoYuYQwlwFelEbumrqoUEMlqWGDC/cNfLYkzeXgw7TB2hQ5HtqBMH+MiMLwCIZX4Gloy09YjlepN+81g/i/DZuDdkU4X/YAS0fTek0LbK+4xSEr2A0iiFZNG8tcWoMHeL5Pj1Gb6yxc06N5FitTeYl8AZl6Cq7YReSkMsTUnV7TEpFqaXo0N2mfBOl5UXuy7bDI586LOK1cqC3roopkttFPvesD/SD1gPS41v0Vkn1dBdIO4IjL77W+kZAZuZTo+2TRDfyimV3a9eM+BEohPIGIeNjXZcuRsR5nDtPryQcx82InYojebamJca1uQXJ5YktUaieAQy53g2Kf3Pa7pS1LF4QR84lo7t6fBElmLU2NDWqizDi89r5Ig5FyfOtc4q7ObbDdVj0nikgFey9g7mrqJKRHppgBo7c9yKhJWLG+gUy6NNxXOUMeuQY03H57sXaxKBImxGaxNSgVg6NoLy15pnlJKLzAyJTNmaICo1gtQt5rKC4taKraXqz/1gUxRDJD2FfHfgVeOJrfuZtMIteYJAkS8RU8ZILJor763LOW14i49fl9S+ovAPevbfO6/Fh42LM7E9gEmdWPlmEhYtaN4kJJSBvcgETBobhnA/qk8cI+GNySD7YpaSH4jaaamGgXtbRo02c6Mf9uMHk8ivwg9bCMj5X1uGZpU7WMJtE6wz6iNMsUyc7UkSYDYegDA4Ffpeke8/HP3MbBVnSvpvguyrru5WBH7pKT4fRsXJu4z+Y852nxidQiqfjs6TtxjirOzzU9tq5GBwXe0OLHiERyrRq31rbMRpu2k7QZ3pgSVs+NCJ9MMIlqd4V4D3xNjSZzrsiVx6Qw/VTUVtVStpYoXIZGW5MofisS5B7dVZeUvKMQceGaUtJpZOFEJ3a5ydkubVxzjIQtb+zkoRb6QCBpQv3B+4aa3D1Af9HF3KMbRPZb7AMZnxOH+/Xdk5Rhu9ZR7+EpS3ZlTZzyUH5iwIqdDCRfEt4cNm7QnYycauH1MEEGMtMJlBpQQkLkRxuYm+T4xasEu0wIPtToMtd75rtJkWPcM17r/XtPhCLkFon2vE2ZfrYGLUwzOHHoW+9SUZBdzq1nES4blDyLJyeW+Lh6bYBUzwas/vG7Hbq8DB1MawNRbVOuzaTtXjoPOj0+LDie2qy5XKQMw9kyetAxXxzpHWwLt64D607BkRBpHQQiUrmXl+aySFnAgczOQnn0sXKxqEuKaOuyFhAA6ZATsHKrf2ONA8YRzXUBfDMzNJQLAU91WRP08I5TrIka8kBEIcLnln52JGlpdjK3/J/WL4WBWKYjEVNxCJykRx1ijtAR1KWXEikJqcYeOOyO4yOSR7GVu4VR6FQzGl8EE7vD3PuOn1imGPv0/snapIVM7FKH2UeaUMBaH8WaTgsc4Ysmefb6dk1PJfdMX1/MZlYSO0cGqDPAHOU3LCs+SnwEN5UVgWO5TaRs0IgENPt0g+FOCqA4UzX4JETpfz7/ODhr61h80abroGZt6fHWlNHr6Dr/Fue8r+3JFG6se0CPEmPY8AeVUJDd/romXZ+4iiVxemD9cgk30bwZa/oN7aUjJ9gz1KmLT40GO4W2gABRJ9cwfjx/nX0+6AO0YTfM60RSOnsdCK5atvU+9ACwPfVRu8OwhbTqwj1XymoIcGM6vQt47TsLyKdxD66/BL6z0xihk8p2xJuxMtmnyjVkLrA20p9v4eI0Dzh0g9VH7JXQblbSB45dqJExksxcs+oHn6N4/3W2psm/0o4NCDo/tbaZx3lWCwZW2STAucyQqF/GT1o0F94cwEwSXKsxYAivO+NtskJaSzFW0+MYQHVzqPUqxmLCR+NsiVUpDolgT7dGbboI8on7Pd7FkG1bmQecR4+8/SX9zCaaL9H256zgZ8BqaD8RYGvN9Bku5yB7I5q2nKbhOMVZeyvkQOyas1Do+1cG5zinBworR/1YfkNgK9QDKiOqgzf7T58stWWfjshoTgbwCg/TK8WWseY5rm3jsqsthvt3EU2J06BVK+JuPLSFqKArojnAzva2ZKwKhGGc2iC2KWDDmTj+z3G3KKoeGquxKHnMKxUcGJ+HzW1zy8nlhdOliw/OeioI3GilMwnOobHcbxLm1/IyOjjDGneS6Tae6ycPXyPbcHnLIxlLHJk6MF4XeYv/ZN6z4VgRkur+vGslYYHQ5cp5vmSoGU7oY4FBAVeIltORqKcLElxciCg4pwqrshAYd8b5thoPb5ue5oomW5kZgwSHVtFhY8wcMv5A2N8Wnuzi3z1dezSdDb66SwukiZO3tsR/WAWPTVG58Ql+GQcfecodE0bnOQ8M3xKkxdzeu9y1nw0KoNGPbZeSDQZOW/o4otDzSrLLgUXlZ+uqLQMk3jEhHcOXcWRfwpxXLkq2n9B7iDhe00pgzjEwFiZM94OWvhpKiL8Ks8J8/QvvcWbHUoQxHe+SDC5Ay6p3tWpne4boTPWkSlHJN5+JxOHyfM3eI9OoQz2Wc6AZlD5kgkWZWMeNT1u9vkeifh6dL0QeavFceddKa9UZe9siZ0kSWF8B2WE1NEuCMB473Yxh2ogs4Gx09SbTpJDzIpC53CEkeP3L2DZoUUrSyQG5wE9HWz9BZkrgNrejuMQIDhftoOMgRvX1g19Gnvh9GjE6Om3ZQga1Gjf1hKn2eQHtPYTCzMGOjDzO1ZYnRQOh/3tmHFtdhCrGozOGW07xrsEWpSGTlErf7OLd3eja6kLIcomo6P6wAqvFZgVLBSlOHoX+4wu6K0rWnhcishXoB2UPhFIcHlzr5XNetjc9NTXKOlMIk0h6HRj58AKSKIoJ2e3sivOEV3wVGSV7ZCzTE6mtreTiRlXsQsvYc62M2LseGhoReId+o+EZ1JDa6IY6hEwnv706AHtKJB2uzpzDjmQu0MYtGEgub5IBv/IBlVKnWH+j6m5xtqMbcqie7KGSwpNJS+myCa4iM5oJONYV8gkxJFCG8Eq2PE5UZf1fNkSDDHmsa8H59o2auyfYzAkbMvoOe1nqxbqNmILRuwEcxjvz2oXr35rHXLA47fWYWPr3Bibx1sZ0PHC43r/MEw5dT6aOlqSbS3yTgXtTzK4g47OM9XCJ/X+575mUzPUt/oRd1HubBdF53Hzb1dcflwdgv1qxIVC9Mkp6BlCahns1/ba8coiaumFgn6svgONEMhaXw+Zt8jCDOJctBdzlcztKiW2rZyRr2NA4nCmbTvWRVB6H8VSIFTG5gVIlNgPkcrbeu8U0FhtxbrIkblKMr5C3LzTIqooyZJRh4hqLytWPHV0C2JKyy1nX2vxXrwAoFrpWMEivgiaAlNxPKR9IFRsWeYNdv1GDWZuIXUxLGujMuCD9ieGHg8edHSrCg7e+gZTcMB7Y1CUwiNEd0KsdWBJZkDPsRnKE9wj1H6806lwil6ZsdhSjr3+Xpfx7t1tYy9u9L2Ddih9Db7B+KQSkZptTeQz5AlYxxva9S4akT5tOwQ7mwod0ckybSLdINhjNXR4m6Pe2bQCCkTyYttyLefAdjThYh4DRbCdXMAOyIk81bPDFLfECB2BXKd1rnGktDHThfwONuj03Nga1haWcaabfeqCCC14WXw1h+INvBbuRkFU38f8NkKTI3943P94TEjhgEQrr9HRR5KO5f0I8hf8xD9gNP1CyDZitTTW1dQ1N73krCmnZ0i1I7uABL+csISeGg+JEjcezp1SISKdqZwYWwDpBdXrz9pC1K3YFXknbBzE0dg5P4Duf6jixrsl9x709ht+LZytliPGyCvZIQs9B07PyJt7jtkjTE6nMoTYnqaQAjqYPfchUdE+NAvSzQ5648XGMSUNHXGMkhwP2SXHdycAnphbZH7A4X7H0AjKgAry5NCV7tUZKNNxWChTQ/nuE+Fc22zVPZQ8umSXL+FbWc6pOjyXg1kRWrCXxbVfu8a4FYYa7nSx3VKqey/cnE8W8ZTDAkbXMmEtQEIQSvWNWQ6PxrwFWQxtaJ2RF1EsPCWFi+eADCBMFjYzlBo7Qykw2odvSs5t8vJNVwP6SQGd3/dScA1RSGpyFfZBHxhBnbxtFMuULWtLo5JRv7TEiabZMrOZ+cJw4NAJMAIM0iJpp1guiiVdigj3s6VRY/0Qs5DuRtPvElkzMPCrLFBpoxQ1NLmqT66wicKC5eGOsX4hlzFh0BMVj3Cae6uyjDaEtWm4HJa23ME5drlXnhGFA9nzlqGM+G/CKyg3CooOqAl3E2T4av0x6xVlO54315vmOau2zZ/dgmGAJtCzJApEethVw3PpTpBSZBkxRLm+7rAWGjb69ng3JBdAzFV8fiJ8e/cOmItbQPd4qkpK9PCStj/pxgJixuw+rMJBvNURANgoLEiTRwDPYJ5bkS+apiAX0+YVF73PzYPyu8E/u83fFZAFfM+eCw9KAD5KKnz3SkE0DHvzuP6A7k3Cy8lJai9zgOCs2ezWS1a1OMgdAyC5pTZGZavP1Dy6QrIjizF6orUdFwif/0hE67gg79hT/WAxX467L2CnWSzhK+P4wa4299Zo7yHZUknqY1uF2ia1ziM7SEdkAkCRbR8fpi5OeQvYsgkY7aJ6vLQ0l2xuEjdFtEBZD3FAM5jZ2rzpptAPZV/Iv9V0bGVbIGw2iupMjk2HVrdzK7L6EprkmL0YQcjHADXu8cx2M5voFrc2qsuq5d+q8L3oAiuiuPWcxIW8EdgNVaLIWA5A8gXF7iVvUNIx8NSxXomWJmIRAvNounzQZc9SCx7Cs5TBYksPdY9rnjX5/VYGKtA5AAN/OQG+gQlY+hIa0JXBZXQK2pgXaZLkrJl1LY2PfU2NJnsjuiHLgWoGNn1iF4Q4zgPKrVEO1KcGkbPNX+DMMGna2RpGjE2cYoV1uzyM0babfvcKi6f2JYyBvnwUriiVGM3Nyk2Et8yz2/xUDmbBRGDksoUsrvMMRXpOuhxfRHNx9yImjek80kJ4DIiglZanpVtKM5UNJ/RFMk2JlayUSsnYMsZScSmK/XVtbpGj1jBrSuKVBUPYnGSsH30yJheMzlU43loihinC27pTS1uc5AEQCNPjTEYZDOmpuD54CIq/PvIOE2mdvdXOJ827LyslSJb9CopfxZfwCHp9AfCAPfCsOHIFS7AevhaZOPi5HQbwuMbf0FIvYkpg5oQdqCECVWUWBLwH0G4yKoyz4l6n4grsQAB/KCsJoOFiDgYHblQ8ERaukflihMnoOZqXdw9TaIwR1HByFUYXbot02ZNPGZ1Y7sEKKrOzINHhj5UFskM4pvDrOkmPLFkSkh0qsN2vjx9y8jGqjwPoE02NzvFtBGJ2KXudykzJvCJEF7LwpFwIlqHNK8EpTqL1LN2KmjZud28H0IVUaA9UvNQJKZLHa9gYdMzdQ/24B0Sa/PTkxgfukr8vNto2P/DA3/QsXUkVoBp59i49GklRX1rXvj7+hoFhnC/LGmPmjgWt7+ILWo3EF8DjxTGMlZidxd3YmFdQoqXR/9ysQ8yRlqCTt5O9eHIFZyJFXJLnAYvEt0VV4suoRomSanCqlQx5O+Po5+vADaMN8xVgqCbMDvMbjEYwlfA01ilIj0dsupGw5iW8Psn+RLSjawwzCYD2ML1JOgkmScDMbOFNYKqKbwwM8ypkdGB1d30havFGJKijxxbn5Hp5Vk4YVCbm0NeQsgp4JJzJTLSJGSATUyI0nTJlCoN3uJdTOCSjU8gZKIYVVdS1vn+fH1sBsAMU8pGctA9gQdedQaAuH1T+/effIHKIPDUAkbklGUaYoWec3M9A40i0ClfS7TktJvGPHDsaZJAqP6nP6UX+IuMNlTxu8NYLRWB2lhAHcyF09KJB5nzaiCxoOyOC15QyNfG4r+Y1qq/BXAdxm9cg5b/KwJr4nLZzis92RophaP3NXjrSjQ7lIHBxshB9uw8mJAlcWNj69BDfAcm+axd4EMYoMyJ5yln2ihgXCU7cRfkrT9BvmCL6bb2sfxLDr0QqzzarO6Yx7DCYPnjNnjJy+XKJIdkIpHXPal2YCwumykk48app+0i4eFGeS05gDENob9q4xharHRYCMaQYGIhC2vmihr7sr5HWdQ8C6iEOMXxw4WMrSK+mxzkxGRcVgzOReh3m7dPfxLSe3vTbifRSF1AprNk+ZgfAZd3ooPUrXv7SAzhT9CB7Q/qi1hl85vPWCQsIyjyj5Jp2dELCBRc47VlFOwpHIJRx1TqiSVdkbZGyHYyNuUTfqyNYxZisEjxOsZypAFQXjNmMWPQH441HXxHNKSFUgS4muul7qcSPzHlzVkfumFPbE3HpN8bmUYuMrBFhEkRESgTGF5Da0DAew8QoyB/cBzs1aisHwgSFrpKD8krMGNxZfSgmpyyQF4UJU+dW0Ot8Co3KIH8kLxZTRxOKqGmCPeiAeVAbese+9BjprU+PwBLZg5AIBw2A+SsW+zm+VQouaXpZ0+x9+LA+UPOkqaHBNHLBCRqPAM7rhwncYjx7eweIaxbZ8LBT4JVZeayckRLJ6Kcg984xRLfdk2L9OKTPDOv9PfrwOuwtP2Mjlbg+2jAOdli6MLOGRWh3PQWOJPqUXf30sBjd/k8PrZ4oA9MInljoau9APeB8tEXWTirOnXrVj1kRaHbW5soTxwwboBrsdeKehpf0nVk9Mm90r2Dy3MNDPNlAc8bfwFfyf9rWOo/lRcIJTw2cGIPhFOga9hzt1MMW8IMy5IP8hLtHn2Ic5aCH18Q1L4LcHaZGn9mmhfUVK4n7HwFr+LHmcYO3TsQwUwL6VHgT5Ho6zCByv45o59t4JyzCFbk6X7kzdYkj4N5xmFdnXMJ293YCW1JVo2L+kjzt0w829P243hFClS1s3xTOjaR6z2hvy8RJBjzPF/lDza2W+uWukNbTxPWjLvjXaD8FXTvrhTjsIOYsW8YybOYirS1Ong2gj+z5NnAWeRAOh8KETbGdVM+OEdrTRre08CFsn/4KM+PrrRtaL143GZEETAdrOY2fYInGSNiYmNTHQ9xMMo/YUA86QB4Exoc/LQzDGtKzXej6i7WguVIAZ5HoGyOX8gXy5Z87x9fb14z9bQwgTA0t4/1a2wzH1itCZcALZ/1HER7IphAMXM9uPSBCzobC8mxSpWpmEbaIW3LmNOHQFg9pe622eMDhBSDwwMkpZvcavIRdGi7GCL3IO30srs1Z9dDYesICI+JBqccUBto2k6dzoIumZrulB8A3zqe1UBfoGqShkuyA5pz109SbNq3rAIg7kZKSAoe7DtoX2ybTo1tCPKCkoSyIaoP7qZ1JY+U1qq+koJSSuFlSIokLWUxWZLLRDtc1jFYYB+UbFNbfEyFhOJM8dLjgjxYe51s5Bg6gowjFoMgEVIih85lW/HGgj6Lcukq12CrDEA33uxMARmPhkMWDUhAPYMmvR7Dp2I7e3wb8B/0+ey9kSEuFQLMjQlZbEf0RTr8Z2gsZjGqbf3zOHtNa5xbrL8J771wb6MDAwr49MuZz3aEKYci7RAYtQ6CX2zRmPeriXeLObBQTUbfT7+D0IUtAVYCDp8O7ACFLb6H5iJeXV7muL3qAMe6UEwkSjxfGgQRwbXn8kUQ9rNcyO2sM2JdmBrCBlQm0CcIMTMmSsYdDiRmHUq9mWGkRlUNngEZMI4mkci9lHGUmo5Z0cyAbsDAqSg1VTE8eimsfUDxBW1dF0vTca2HG2o8DaD4A9bZYG4rib6DHJ5ZvgUSJRnUyn2jdcWNpIBN6qAPvYj4HxjISVKXQyYw9Doo0DzQhvp8NypCXEedxU0NdoOnZQzPCkW0heLBEej2hBA30paePpFyllVcrMOVIoG6XqGqvoFDUnWQu241ipr72aRiqGKtkxDDmTNueotRUg8VIjZaoiOOKZTvT3m5jSqDFsWSU+Fe5R25FRIi0PKwSixmL+wQdqqgUWjIGGWKmJzuzBk+OV4yJmPeFnyZQDbYXa+FuxB4mUUzDuLFIs9nmpnAgT1lJbrVYTtIkSglxEqjEun68yKmHYHNBc2FclVVgveeN2wNasIUyrApnQsyYPcQ8e+/eJaOtRgwklFeZwFCN1Vm2O5jlJ/mLjEfE5bwNmD2qsfaJIEKbjE3s/XA2oi3NWxm6yKuGr2IqKq6kQ7fRjl3pUS7g27a4WjX2bSESaLUomu0eAr0uRovQ3FIqtGu0b98S5ePCg9qQHRZj+pFqW0PJs1HBpYTTBHTb2YceGe07qBm/ncA950VMv0tvtaMuM9ttE6KV16mdOeE8t/Kao7MBoZBrU51KoJowD2FnMV3fQHbBu3JKwefhUDKFxQkznMS42L+KJ4I37RF0W2d7q3DL4Bv80JTWH/s90SecBkDZil3w6n9PzAjIdG9gxAHBB+CFPUBj+H31rd7TZzp/9BkbbUCZMIrgLKJPrPMWot/N/J7sMGftcZD5srXVQXmyMs7U+hp8/kA9YM0Lb4vI5AcShjDWYy5pZr9CjLACP8vLiAS5s+GNI7csmWRVGYk3SshIxJXZYI8j4aXocljvbQXJaBYjUiJvjNhpegzEYrtoosm0LQFHj8SgU0ylGjI6QDs41gZPSIL2CFEIemZ2hpEHnUd8C4LLe92RetMJ4pMDi7TQbDI6gejBlKZzDQOOWldhJ0DWQAIX3iWfMFoDMTtttxdGJV7GsU4qFuGpEDkSSKsyAUsChpntzKrQp510aiAFEnCElARcZCjE4DHG1gCLAEiU1zsOIg67UaKENRTjuGE4TdAe/sWcPdB4a4WZG7ouzUyiMNmxyyBGY/7SsJwH3Np3vPA1Ym/l7Q9mYkTxzzfM/HU1voa6Zq+I0KCkcdo5ZhHjVYEcSPLrqj53oc2R8vWhJ9XbTmFF5AzkKTNvOCmYjPLh5azXXSIFcey6UAPqjrM7B+ic6ZFtDKnvXJGngTryHlqpMJUCCMyz51J8nlUmVZjRQG+i2FT8KgkjlPvBzivHqGQZTDhFhFrGtE0OwMUbN6n6rY13sSW01HE9cEmJd5hwWAOlTD1Rzp6m7W/hTcLIkuQIiuI48RxXmdvjwiDlmQ5GMmKYvBf9yYs5Y3zahbWSXZh7oCeEOYqinSjDz57DRF2VlS6Mk9s/RxaHWfm6ebcsZPmnmpp/vPftl5/WfPblp99+/HVNzX+zcxmiE+5DX4MVSI6nOz6HuWcoohWVAooDQJ/HQ4o4mJkWaFBewt6e5U40cLr8yS5Fv84euYDKps7WuCwtJkTYntEj89y1tg2M6DTfjebOX048ReXAjwvQEbR7I71+jr6KoV10UTGJixbtyndjm4zAOpi55WxLWgy6XycTb5NnQ7ioyKx2lsCgAHLZoxXZWXrxtFO4YupwlV0+UcwYxSzW6ONLqSwtWw2HmJNoAXuo9YTF1nI8x8i4lmjFjSUo4p0spSHQZw5FZqG37cl4b3pmkN/io6z1rCAVHF5DuLSuYuKY7hhfr6fHzdi2+QG8Ytx6g73RlOUQC2sbg/zMEZ/8suaFr7H+X81s79QnGwnZQZWt5Yf6cWf6bCgZmwGIuVUacFts/m3n5nNnyuZX2CRg43VOEiCPh5LJ/EDqYkjfPxDoLlGBUHdqAF3JRCHmnTFtu0cLL3KpFsszNHm2bsXDGIkN9utmF3zyuKPkciAcDwxQLd721JGo7Izhy4tj/LuFMzJ6AK/j5LP44vg0+ldxLloq64sqyXmPnVqKDg56+QLDWJkEWQqYrzEYtvBnbgj2OhkboGSDbeSGPUGpJtBkibh8GtfW2rTdBIYGCEMuQgetOtNnoA8kE1Pp2U4OPiE2uIKpodq6QURBBe6IGGMC2ZC+1432l/MzkMhERtHU7Hkx5xAADqO9Gky/SxTzavACcidsbPVoiXYgsGg6lm4VLZry/Wdff/H/fvGxSlR8Xn8ACIvQliJ0ob9hzK8w/uPRpA94Iqa7CNlAzZw+M51NP+ScqZ4MwkKdMG7BZ8wsOzVgCy2dLqAaqZ59PGLQPymXJLRA07kVfUIwOB7LmOiisHCBUxSvnl4/xgJ2Km1AdwuQPVenxELmVkhKHRBhvlSdz7bY0IsMMSs3O96ubE0ylNkjGX/c7jMSMUtwlaqvW+OjdzG5h7LjMeXBHU2/apNXKajILpDQjdTSZjIeT56Nc/Ac32Rj7t341K+tY/A/3MzzThSbziKp1k6GSzK2D2Is4KDxbgwwxQLT74k2M4GMcwOD8vZZ2w4kpeYxyBWYca5RJI6QDzV6paKipPftAViR9dL5FjlKhN8kiaoWccpOT6TkUEBP0JcXEzIj40T3gI4eqoBA+A+7k4zOpBaxbFXqEOsgYeLU1rh+0Gu7louTj1zhiGBrNkS/4rUpZh4y0bF3u/NdaqeNh8rHK94CIh/mYR0H9jyHs+gkAYRWa4zJ5WJEFmoJSLwa2GrXdy7tbMlYWsUYDlqWOPCTK1xSGiG5uGJNFhiJEadaInT+0TQ3sCvq9UIPwBIm4+gl2zqIfmV0tiX/WHtfgvJsit63tilof5JbKLtf1/TYh9V//tWbZfNRDAVeNDKvryQwLH7ujXZ6IUJRxb2cmUfysv1Hsb3cRoDBWTSXUOHViOg1FpEQgHYIhe3pcyyTFHqdBIFDqEiZ7ITS0WJXlCYGe+Pdt3gJN8Bz3LushTfT4xey6CDepZFTe0B3w6yBYC6R9rcYebgyzDOSPOqMoS7YzWT0EE8tQYSni9dJXD4BoLZ4jIeSYMdoACpSMhqzVqyPXWi9ixiLyQmZzflq0agWWRNA3xjC4I7ePa1n+NfWCKpUs+PaInye06dH2GKhVL02dysogzco713QmoCCB96W2kB9U2PNk6YWvy8LKlAhXSFSoqLRB3CaSC320xVeBRH/0rIrUaFckStnJqgypcRnGRpCa8WbKzjai/1orQ5dJGPotcUxnUwGTGEAmVP3sNHTz7PSoiFGAUu0wLwzANXtJXnneVwUVShknFm8dejRjjBFV/4rwrUS1WXOr6wknsWE9fEpTvMgZIr1U958wFh0+JH0JK4PhyMAc9taRm/A2Kbr3ybdnH6hqNzFk8G7wJ1BkCZBsdKnZ9DlY2hHDx0yZQJS81trP0MILb3bc0g9+mDyYSVmdzxS9L61UcHMvQvKQFawoem5r9mbExd4U8Vphf62+rUeYD/khFwh6rPdvh5ZkEJPBrZcHJKjnRyCDIcmKrNjRogEfl+OpHbDuHVo/nqtDe5alzumTInY8BaQAKs6JBPHxenoWxSrBjBBK9ATRW+gAbT+Tm1gCc2BoSgLgyxkiYyZdmYxjAOJrDF+ICrudXOyEzHtMCigZ9acbVkv2mqsrKVnznVyuRWyHo2pRYF8jGPkw9CAFprWp3a0oQ4sCMiS4MA2oCwOFF5Cx6XJOKdC0mK2N27mJgQZzPZ30Zn5Xdln4vpc4T7LPssnwYyN6sWiY2+76NgLme/2tSSAcinI6NRlDKxr28ecUw2jPmOruMfkc1UMaG+szifPBvXQRGklWnv03WjytJN5KB/JbDTAohFaz74gACDpb4fYhmO7h9E54AqEMJTW3QqEJ9/DTvFCIED/350u9qngfEm2welQSAVkjOQ7Np4ZvrR9zOASAYHwCBcXswWZg9705BqKNnwaQ11abFLYvLkfaUyBKoM7qaNBERynCgHyBgXl7QnybwxZZcf9T9D5pkZKAaoebfTaRJlMOzkxYzF+4OyPlHai5KqdLlfLAHJor5BvZiYBEeks7/egxyR8R0iF+IQCl4ddY39pfGHwTbajLZ9j9gSFPvikyFmfUtu72lCYUd+Y3Sfi2CYCi6mqErvpIAMgNw39Vafeu2JvMkp0otj24HKKU49udJDfywr7bVuiHSeIxwi1WCw9ua0frlCK+0Gg2y6Pu6qkxKXPgL48r42GU1hfaCAZ205xAhAgUGhwGuFgYa1/AoR8AABivBpPIm9LUIZe0IKdusv1DS98zTVPvM0PReivY5tHj9FetHIhMry4VfPgVcJ8iZQmSGZvrGgZ03Gyy78x+bhpIzIW2rRlipkBOPQuGpt2rJRk57HCB4UUb1qH+CXWjZKnb2GHHfYfHiR1MWas9QHFZYsUiffzMWOxNVPytwx7QEGHhpWFTJxi1eOZDoyaiISE9D61j1mzFpY5KRGHces9rXqkB0OKumOWwQg0PHyXjGQ8K5QPieTxjQmGKnaGgJlgwsmDXlAclRxP5tY4BHv+UVXeGrx+f029v8HbWJdln9HddAOlUVEBjkogiMhvdyWRb0/J9Ti1pMGNbbs4cT5Xr8u/5S75e6WyXTFXKywgM0HfO6SKkglG2nQ27OCxtqa4DPx4AV7WVoccJj7sIMN0g7cGp3EWZECETq/sCrsw4IOZVEZkVwG+To4xcNrUg45el22DWKmLaDreOS9MgGoFoEPDJQl4wgWOA8EnkZzBU6w61ToDypko9zgzaK0pebqgnU+i0+zkGoOAixpKhqjhdOsCUKJ0ZxjQTXbjhZ6L3udWQQswoNftzwb5qSiuISPCk6bm+n8F+T3QZEbuOeT3DAuFCBm7puSuBo39+/xkAhOEQX+pi4h2LvJT8T2lbXJB1MaAlwE4Omh/GDuFHy3WLUnnbN9iITp5dpHqbc+0/+LmRBIydZCz16G5i8wzVhYiPmn2yG86LzUKs4VOj7Si2WZzh7U5VhxtnW48YoGPU59oux2c5kMLxQAVxeInF7TdM9nkA/I8d8twQrvw0DBbgNgihpIdWWvQRHUk1UMxty1oDRzMhHtQ/qKgxcMGb+1T/0tvY42VtsNp3xkGvTR92imSMtGOiSpj5Vwt8UrUqFRRY2DfpYWxXHpqbwOE4tRRP+wDKCzWUHSdF0aFfyiEmcFYhu06cFRlNm26ZPsXMjl6xh71GzPd8vaj0WdlGGsrH/ULmSA+zBydZLmpFObslo04fNVsJfHg+2fEk1NO5QAaxiRL7xjXv/U2GV82Ym/1uXlWzFAl4xV2H3DUn9YTxjtD4t3JaI++2Jlr2Xp7h9FxzLYegDYwADnmWd6LoPym9AWGDZ0qu/zPvoaGH6XkVo6jT7SPcxrYCa88HjP3w1X7W6mWAtlcdcnWZk58j9Evp+dkxDGTEqUm4+nubqyCQVzCOvZk1yfLHZHkxDjV251SVXO7D4t4cyIdK4uOto3p3CXtTHicnHfo5yE2zPOkkGDHFzEcDI6rmddGOMBRpiJQu+QFoUMuMm/0s6ZLRco/xiGn+5i2F0sWzHRwSBefF8VZQAV1kH/iqagyWkvjU/jT3FLf6M+2a9KICCH0+cPYTcn2WpFF83JGrFaoZ7O/F+0t2DcdDG2JjC2M6hzihBGUA0uuf5t0ocg+PSOim8hfQr/AKuSZO3kWsSpnCqHNvOxDVCJXAOGEUkouSvgrRkyd4EVw55lwrrRtcpJzjzDdWQ4D7JokijpHrTBYNsdz5lLJiRKTmkXWBJcPYwV2TgXCwX6Z42AQA0HZ0t6hPcAFmTvBxTbWMlgGVvD2IYt3Sj9abnDfT7T1GXIIjJKzQzsaBQnQSn4Qc6eDYr3ShttOJ8yiLCSqb3xkZm6US0lhOE+0F+Qxo28PdPijZSxjRH58nPkKWSm5zOG9OZbGkW+G3UIDgL59zY1N7JxNXdmek4hSlWUWSg0Pu7gFEsPNKX3uldY7y2WnyH/yaBl9ArnGEVcD4F9xQm/jGPPTOpNa7KeApkW959Qu0rqJEbqUWQvVAixvuAf0H1aBRKnslxNtu98YWWWMSx3OodFoLYL4yIOtHLAjJtodK0Sro1kuP4UdgkqwMqyd92nbU7QsxSxMoEL7ObVCqkOdprtBiRsUzggZC0BuQ6AQmUm6+rVd227MrmwLp0K06HiLMawnaxglCTsx1IsXisDXO8+NLlR2KKcpZnNADwYg/qMraB+mPPOUigV2blbr6kxtn2eC2M5HtNqWjHezogGgwIttSj3E3NbhackIEcxEGfGT/cUaLsjwgb3GOkZSAg5ETq//SU1tfcBb52vIgplcqARj+tqxBjddj4YIKhFYH2U66xHB+SWSbnoJZrJF0SpmPjNCtofwKxgAQT3Xi3bgsR2EDEfSda1gYo7tPi6KBgI69IYJmsixFoZH0ti+hc7JsP6DnvRbvvikiYvcGZ3vyBpm5atAFbJ3wbJB4mkfiwMBQgyrFFap+E46PssojZE77dMgmcDsKCPShbaG2Ogpk7HRmhmoNKm2fp5fMdbq7Dzham5IBbvn0pEIbg6lZaHyfpS/CjYWRmnb1Y8OrUwumLls7gKGptqdNCtaFa/HONtORmdsYakP02ozseR8ids9QMyQrNKdNgbK7LWLzO1v2rR4zNgaFimfV/HgIKZGo+n1OLoz9u1hZNKrd3rHYCo0km5tl7mtvVJgsolWYBzacrcRR48WXigLEzbiZiBRUEahoLz7QXkvqdnGmgX8YOauBpNn0/jT+EVqcdKJ2MC5AQ+bf8yC2Ci9LbTr0UVKMRRKbwFodtLj3QKf3Zxx7XbZ1fis2tIGt11wcjF12dwC3f3ShmxOk9R1jgc7dfhWD11QYMTcdBqUVhjXwlm0WZIBxhKwu1bo+jGE52D/QBuMwvtoSu5ZTcaQxpZ5BMIChLEmdYh70Ye7cHFUM4PEfxlVMYEsLHg6ntrepVs40P2OUxdT6akDbXVM75mieG1Cn8SwPn6obS+B2oJREMUeSqdcii59oOicjSA6LuOVE6U5XEleLFqkdGkNRe25aUz8QXMChYjc8yiZL8EfWTnCvB9TqsQX8cf4Dop9r9bwLi4xjo6ug0O0sNnUIg4C0AVkTU8dwSKQKmwhagIYU9vLqb7BdNcIWuplaU/a6KC1zUF5L4LyRgTlXcjKxv3PsYZfNmIJc0+8xpONdDHExkNta4lrakrmnNJroJVDlQ93uFg0piJ2R6luDKdKLzHe4B3KaxDiuWYd17QjhFOpDZPVZGxVkvRTA5ucwQQxx5w/BkJJjLmsXJH71U6JSdPGTA56yp5wiGsKr8P2LEqKNc6wsaj9jYNEIsarZYCNtjVk/Yi5rLaW0OEuPGBh0cma9rpPgJIAwFNEb8/QEGrkpEiiRL2zyDFclAWwU+vugf7Sb6dZeTDn2Jlq7USnKJCEWDcYH9aGz1KrGLuXCu/AgtASQrXek7HN5CkOgXEPrT1OoiZtdlDe6qC1HeIT/Axaq4JKj5u9P9Y8+7HW11Df8iwn29Vf7+BKOSrPzbJf+TVQx5EKsH+TrvLbt6BXxp70zBCog6hz73JEb+8kLn/1DWYnCO+kwj1oUtvGqCas6xveSca2pJwhxrsF8l/E2fFzwQ9LFDyh97E7KvTFm8tj6ONviGLN84yAUqDsxpOgKlt2XvUQhnW+mcJYnNFjHJtzi89u4L6QUR+oF8f04a3bRIfeOg4HG5+aM+MZ8409mnJnLzDhbWIZ+5w5B3wwut5poWPt9CAZPzHnq7AuayOC1idlO5se+uvr6r2NNY+9gWzyvYjQAU1rUgTEmFJUWwqLkL42HbQ41WNZxZV7TOFolrvGr7OjlNOBqLA8GGfHY4tfj7Z7jlJv7zuujYeSSe8iPsMofRLcURZ4G0/Gl39r7dM6D0Cyt5054iA0oehEcr6yoOVVeBUYMNXLUkw+NB9uxeI3aIPpjX7sINLKgqpDOP/l5DY6qXedaOFDJh+VVW4+u+mxGaP9lIvIW9oj1fdj8748GnuWo8xyEtYOiA/ZoO63ZiyvChuAwNwHDGGDxXK0EIZ3eYKAJSgfJWLpyZ106yutO6btdqXbtjDmn3aG089bvl2ZOx6U9zsotgcUz86DoNxYwauHXr+3IVBjh3A6qIRlGgNdZH6Po0YQs9q3UGqavyAlg91KrXuEKzFLlc85yxCItPqbPTufLgz2ehIOGOa5WQil20aJDQ108Eo41x2eVJBZpo8x8gTm0m8ZDaEhdMKvo5V8+dCKiMJHbGsopWqoFUrCIZyqOQgHrYgfSWbk30UJQnNwUbUQcDsyj7UCFqJSVAKW4SH+wusztSlllXjXAOodpQTh6DqyG6wiCsRjIOzKu4e8Q4j6QkRm4ZiMlTt6aMJIYLZ3vusy1lopKNAkNdl2M+j4NSjvrYIrGOuLheRqXnr9gaziiTD2TK8BJmqReSThID9tRNEagmVWzYSkJZzh/EoTg5K2+9cpivYvc3tkZ20eD9P5YdwIFbYHeM8NM9UZknW736jmG8IN5AWG5+Yo6hgstETjLLfQCbML1cFiCG/s5CHlFPUiau2R+mDHEldI+avksS0ZBr2/4ieVlDCHguiK02NbthhjT8uJVIo5jaoKSDYuDpTBgPQwZozkggp4k7B+YeEJ64lksiQyNrCUnl5HWWUnqm+tIJ9a7Ee7dmhI652Ho6MPTMkr0KJvkcyED1Bpnj1Mj6IhC7OtHXeCaJ+hNAsq5cCIoIwPQfmJgmnPvI+feWsoVW0mSaLdIPfoE4vHUZnEWdVSUHk1JVJLm4Ec0+ey+kuF5jHcHgvMbKQuhoj8SENz7T+qoBWC3zEFTNtmei9RzDYShllqpp9rmjFRkrrmyysmSlx0RvZckDsURiYgPhtrQG3SB5OW2UkaJIQhtIlWecOw4Mj+iGnworIc412pw1VL7j29SE+NsVyZPp/HLDqM6F1sGh1Ij3alR3pUAOP9ZvJ0KgXb/WqLmR4vCDBNX9pCR4mlV5juPILxOPCUgSSgxU7c8bnUxSlSPKbHg2G5Mo0M46A8dlAGn8rDqFb2Q++/er3N2fRwuoYTBirypxCaU3uPmYbPVJ5KmTRVXI05GZddW6hbY4lfTvlJvnXI/+O9pCadxrH4BrntYZRWYgOpducKh12R+QStTMLrpe0Elckd4P6jlkMK57KIvjVeH/D0MU19HBM6oMPrQL8+HyG7Oo0mCR3a4Gy6tUt7ewr/kyUnDr2V5wVoYvMUyppmVi5pY4rBCRFRgmO/GaJkPFnCogun90w4Pbkt7IzdsVRsk42YqNUzkGARJyeEUxsotAC7O59MHaGtWou2ARLxsJjVe3sOm5kLZTCAkGbEx1MX3cnYvrY6JCQhkilxIMwY1cWzS53sYPLa8SXYE6nUmBMtgg6kCLKZijel+OcbD+7ceOFtdn318Tc1n3363z/7zlXtun/jfl59rQ8d6H7EAM08SpZVU9f0DIR0T0lhHjlkPCi8rzzIq2v2PgY1v7ah/tGjvMLynO0ol85z+CGvsMJu5ByThDfra5ncm/rIMW5pudRSfWR+bfTh2KUlmQ35SV6zr84sZ1qRu1XgCSXwBAkCCyuWKUuR1uhop8BFbsZuTQQpx+TkVt7GF/UNeYW3ldHUEaxV1wd+dEBOeSIv05O7Fc2ovhlB7S5RFynP2JyZAjC1xUtvcy0aFW8rm8mvycOUKqNID/KeNDX8CBsPi3S7M/BLtPG2NPsa8MLwdq4WL5/Ug6QXaMJEo5XKWHb/ebUNTS11omimR8YpqY01VK4GlBKM4Sg1UQeyK9yV55oLTLbGX1dbAxsGrbIPZbahxcHiL29FrhN5hR9e3oqA9oiyK7rdlzcVKMiNr9PtwyYM8qy8vKXQ4JS9ztKLvRHusiwtRS953mcP4ZC8pASzbs8lDe0t8VRmaaasVW5ckaWx2A8Fn9xyr9bcFWwpydpCxlz1lEjv5j2rb25uaq5p8D71Oc6//P51mzV5n6LjVaMTP5XX81744KQHHORNbYKFCZ80NT110Ai1kT2ag8RZUJb6USZt/yzIjlkbRpmSOU9HG3Uwq1HtE6AYTX7HjO3HwrJd5/P7kIpWyq3sleQ1Nz1saXDumPTcGkbpQLxlkc3ybA8DL+sb6h8/CdQ89yLqquswG9X6GgOARBgKVd/oIIxWm6xLNcd2jvOhujnqw7w6b/NT69ZeGS1ry0d4LxC4oiXLw7WgpGPmc1VwUMZT+1SAprZTe1Qaqo+AAQNy1rwQfuXlDk4vP+PgUEyn4nPspvwAgN4UAH2w+SmiUZm6HdKTPIC+tw5PfqljX+VGYgdl5nzfftO5+RXZW4nqbTWctU7dXkcPNqooMHO2wjrA4lRf2u7Skc2RcvYm/U491bz0oZ+YRybv0u8ZR1YVtKSGwGubm2qf1jTUo8ygkHb1UUaXCs9wtGUWhNZJR5/OTtSWMleTHziAV1GZq90jOA1P/LVeROcyz2XjPgSqX/O4qfmxz8Gn5AdYcOdhS+3TABDPRge0M3pU2yryufooj0ougqRLUFTkpcxOFfLtFEylaspqDVjEfrTAiMHtB3KF0tuORuJnucgmDchtso3HNXjLHP3wr46yxs5GEqNTJljuaKeMJ2pVlpU7J8W/q/UZnTCwHqjVCd3llwxolcord7SyHsiQu7yRAGll+WVbo5Z7c7aVd0htWVF+2WKVMmLOWSoPZXBWXAYZq5pVqbOVvBdWIxmN7PpJcokfbMKVIrAn6YFccqIio5F4IFe8cZdJrcR44pFSicWT0Zncyiw+4vaovWHtd6FN0me/F3kbfWYYOJ6j0f3SBoEniIp42CrMRlmGeeJtaOIp5+qHC9LbndxXe6dvQi73OAbin6VxzE5uKGKiTLdU+qZQKaWdatGQHii0WlJTSBW2nzhJvzysrAwoSk9JjkYk8AO2gwb0EMUYSY26cT/jqSqyKyqXraoAeB9y8OVj58iKekHZdk3xyV0hj6s8cgxakU0eR7r5DIYUcrWi4zmeqZ17clocapsa6p4z8OR12j/bSy71ZG/wrN4fEF1UqgqU+btpBFH4qPRYBpjSRtIhHtY31z6BQ9X8TIE2qobSE1NY9OTQVKzbMC7Doogyjme2cKZCz9nM3B1VhFWqvci1PRCRzdRwJLNnNLST86Ikc2lbKct/eWa/5pBqHQnk/s6G1kPHBMozJyAN6WiM0pmzY/upMx1seeUV07BTgJZlLk3uSW18O3PK9sNsKSEry69aY0ZCwIqSq1aa8cptZRTToGFm03cqDYpArLa0VSZPzjaqUF6Wu6EsQ5d7Mgy8joTwqrlTIVFZm6uQ9HgcEMjMQ64okYpwnqWtoiQ6CLqVcU9OuIZANQUW6Wc5OVdphdzE+lnOsITTsiSaLOG6mWl5MBbL6jXnG0osKN5oXfmKEjgkvSHmpcwhI10MBo7KHCZbe0dakeu8ouSekF/IOSkli8F1hlCD4DPfUDq84g0xKxkwWXYjYwOVVWaL4MzYvyzLUCKIpCHEnJTdvfyN+1keZw0gzJiWY9pXvYR3WE4P6mx+i25lU7K/ot7/XucNyb8gc06OGWR1zM0cxNkiM/KBRrr6HWcoj0dFsswFZ47kzhgpyxsSDFSUyegux7RKMsHseMfhtOjJtjOOVy7dGeccsniwZU5LfZ59XiVOCDtaZHd/ylyPNPtLXqE1ybfJ33728Zdf8XXyT5jLU0qOmlcI4nFVXvPjh958D8iFH5aguaekyI1V0R7WVeX9P48eVXoxqcrzgL8qD+R4t8d1uxLkWlelp9DjdlWUFnpKXWWVhZ7bLngTPgOD85TkoQNFo5oGXh7LDUIgyCYekI9Lijwl5mC1vkoP3g/TYNCnxwVyr6fcBdyutMIFCl3ZbRewtXKYQ2FZhTmInM9VHgQGcFfSmuQxbvt8JZXmGB8Wlpe6St2F5W7svcLjAhjc9rhgnfBvJfxgjiEnmFWBVl7o/rAcZTMVajCIRwxSXoZwQXhBn7CSD12VZYUVZa7btwsrSl0gjJaXucorCstKXeWlhaWl5pByXloFdiDle0rK6eK1BGuWiTG9lb4Kb6kYEyAGKwPRFf+tAInXVeYurPiQVum2RlBT3TqRwQ3/lavAe/To4e2yOnNdCCDX7QpcBeDE7Q9dFZ7CSo8L1nvbwgA1W649AIjKbhDwEX4lWDpFDFBRUee2MaAMwOEC6PK/t90IuNswfcTuRy2NxPRdIEF95X3+D6BVfuMNPMkHQe7ZF3WFgaYv6gp+ulH/KP89/iUYfA9/Cwb5a3V1NTVp9gVamhtdjS0NDXxivHX/XP3Tz3duWH4YRY+amj/z1kLPYsR8n+gYmt733S958KDA+lR9/8Ed+5HbeuTmRzeshkXPW/xP8n8KNFXhw8KX8MfzoPAZ/Cl98HPBHestuV1JZrsb+B9Ouw6UVJh34fNm3wv8+6Lej8vAn+/zih9Ul3DTf6k2f7lzAxTaBl/+vxQ1+BofB57Auv6lyN/UHLDX6i18WPCTAFI+9eZ9EAy6fR8WfMBfH4qvd8yZtFRDH0/qHwXyCxAUMJH7LQ8KapsaA/WNLb47/L3afQdB2GJuw8Nmn/cpv9/or8bVt0C/CDGAfj7+XA/Tr/9To19M9U79rVswXXzyorrRf7/+QVGgqbCxrppnhW+XFNziBy9pLPr9xQMYEW1lj0A1BWRorPuT+L3gJ7NBY90dhCJ+bLnzL7wBL2B9N/D/zY5w1kpfmZj0HNARNr2wtqWZFnmHgQ1fC37CZ0WgRRKc8Jc72IqGhQ8PYDDujhpW4T+FIMU1+6vswQFHf7Zo/Jcf/6/Pvq355uNvP/v6L9U/3bAsb1VOhU0YBLP+jrwk6wNhoqtSHVJMu1yVcqVumuiqJDcC0/hXJd8S3bAttlUO+5xsfq+SbpxN232VdMcsWaizdUMG6WwPSGDN+gBNgFWKJVCyV1c5zH2SpT7bI2FgzzaObB7PCQC2emfrWViu1YneMC3XVYqGatmqq9Q7WcuiLG+WbYB2/soG5wwMsYzcVY7r2huSGajKNHhZ5h55YyWbSlXGFZOsnVepqr1sz8iYl2J9cc5NsrZUKTdqGYYX595kGk1ktL7xsy14fffZxzWf3Pv4u798/GX1TxK2u1UEd9t47ZYw0K2gnVvZdLdjlHv/8A/ffX7v2894GPM4uKUT4JaQ3q2gpjsTG90ZCOgc8NPPPvuGB8vVvdqh9DpBpOabe9/+5TvoQQItvCjBxDzh8NHGcOxbOgnw1bbEm3P4r4DxvU8++/jrms//+ufMKWeMmXPh3/2P/1XzxXdffoZ9WPTZbVFkt02D8S2HfPOpL+CrDXzZVJvf0FT7XaC5sMH7o6/5fwgW6K+Gn+obH4uHwWBeXkER/PKMefB7/kzuBCp+nb8a5/X1vU9RyqlvCPiabcbfWGfx/fd4LOSWRQ3A8/irxfAfwlmoxo4L8dN3tUBcUNRQGTcNl8m7gWHTE2DThf5afA2mC8M8fVnwEz5/Vu0veuYNgPTFP+Jqnt28+QxkoQJoj39Fp++7S27liwlyyb+7JVUeZNs0zjfe5oAfWHtRY5H/eUN9ID/vl5O8AnuWz2Hs53/iZuY0n+M06e3n1fzk/vMHElgbn4uWH1V7bt70FwGi+X64h78XvFdd/YFbvAzDPrcm6blVTq/6P/LX4goa/Xd+JqnCX/uRBb6Cn2xI+mvvMIDrSAIRW4I/If/PiiV/aW7x2ZhyDRS5IePIT41Ndb4q2k8gpEi5TRsl7buopyjwGtTQz+sD1U4c9Rda3u3cO7cLBotl5/kgx6AEr8oL8V8afv/Hw6tzx806Yi2viqG7LDQq6AxtyR25cLWreXER3lrl+wsAF+RNNndFpgKNdTYN+MEiAT8U1aPKlGFWASJgYokVziDQxPxuyakvfI05cMW0XzOucDvEFSlVUVCubxHMLEwRVFKVK0mq5aTSwSypbJX8ppfkwFRSJqopD4N2BrVL02vJmZuCckaeXDtkwuL6O+Q04ko7ZF0TiB0yv1s7BAwoxw7hXTvvDre5eVN8gFGB1tl39Lht6zFtbsNekWNJ/F4O2oLj2NPxeXNNx2ciC7fB6dAHAQTZf4aBJ0tJ9622oCVmvGe6hGTMmxrmmrdPAiMIxDnmzV4aPHNupRBd/inHEPyuoLt1j3OMYF5c8RjUTBmCfskxgvmuGAPpfI5RiAXAEHLPovkVTCMHy/qHpuYvsWFW6SbQUH0Je6OFcntBoZjviHMRaCiiGcnP7sKPFpdzvG/Roizvm88ue5+LkrCFKNvYqiQmvlz7eOdnnY50BShV8UKTDMhsNM7P8nTwwJptlNlwG1zZzZvwgRZlyXsSQLCFY9m0v/QWv+40StwXT/DQWQfr+uu+rDvnMu1J4amU5iQtSWCwEI2+Qgmz+jqTabC7dWh493GmD7IsnH5HO5c1Y5KckXbRuCZc+dsdW8Yzl+Q4MP/dF/jE+9yf7w+I6YNi7zOFO/gVJNFAkbEa1icHC0jKK/TW1jqfp1d2tdE2fi5OO4jHHzc3e38sqvfTX7OpNjeU3hguuGt9rLr/oPB5oDFHc86DTs35IzYHpebHHO3TU/PaYB+154/YHhT/F7n6j3cl4wPcP32sui/uOkCzz/VONKz1rqWOOpKxVX5T+gHHe+h9/F11fvb5zQxibGHPOsLrruMHeLeg6J+b6hvz81wmIL21AdQVfqxGGBXVNjXWegP5BABeVkGGqiUh2M2bYqN+MIVzPKwg4QHCvVeM046soXTIOeeD6e5wMrGcTAxrnXHBcK33bYsszOirppZGgA5s8v/vo9f7P21+/MmT+oa66uL0+TRmN9oaApm9F7/EYuJFRGLrBaTw8NJ3voZH9I7chmYSm4Ffg+k3r/EPiLmpxX76IbP7YCqygr+DeJw50hOvOVS1MmgwaG5ikb/pmS8brIqNyDwOyYX/qBAKTiA+TH9AVMQ/VKYxmJ49MdoHglrXLnwKirrMVPU7A2i4uGyLyLHg3ECHlf1Dw4+069XW9udejOjY6NtOn24GjYtEev1dEMVW+IN1DU93g1evN+tqpM2Z7qJqIJEN4yAOHadfhy+d/z/Cb98iaSvWRkP6zhiVrnxDf/TdYRMWnNMZ5wqzztxhkIEBDtXvvZdv73UwKEGHvphDFViE5LtqpCbOow1Nvwt4m78DCbG6WC41KAbGF29B81tIT6R3ntQ/r5beBfTyX7YbmGl4eOr+74mZqgdBbXiNUwRooXXxE+ecDmoXm/RnvAv/cAnEoB6awry9lwH286Zmv+8aWPFe8bX36itYr7euruE63Rb/1jqUf7cKL4V3EkGuvlrwW+vw/X8K/n4W+fnB+5cOVu//Chh4MVZB2EugPqW9nQhySt0g6NTam3cyElznIKtdyTl6s80C9BtMroXJhBPaUBQLP5ytB/knzEcV3hFf8JOomUwthbrH+YWDcgFj8+2VOePtoBgTEYgwCXi3tfJPfI288nVlkYWMwXUfNz6tLuZbYzyQo69SHTPp0XMTN6kjIbDje1X4T6FNnavsj4X2YamyPxZKx6ZK+lwonaAq6XMhH74q/lMoDkKV+FsoHYgq6XOhiaFV5odCGcGq5C+FhA1V9G8hwaeK/pUgUmV/zKZ9/KXZ+8LX8EXjoybg9yAG+H2fQ0ff+bz3mr97+mNh4HHgi7rCFr/vWx9IjkLeqq3OEMR4h14GnlTnOwQtffI4PXnIgpawPBb/f/737/9y8mvr0gP4VFxw3wNqaJ4+fWiJYiAmAtvdWqHKV89aGgLV6HMT8D720yUy2tOsOSq6xU83XC4U4nHaprnG9hoBelxbxLtR8BMPkpGURI8ucs6QvDs0cElRRfkdHJnvQfMyU3MgdYJ5oqXVBVD1+3AGtUU23thjDfW4mI3o/TtArl3FLr1nCj4AvzOWE9aInhJ5RLYVJs8GjPWYPrAAdD/bWDY9p68WRbfG3jhzwauYpIuEWBgbWAeMDb3i9M2xSz2ZY4smzlHt86KMwlwbV2VOWe6/TIEmN0kd92qHE1pnWB8eyzIKILQEwgEXUwA45ZhDfOI8vb5r9V6uQo4eGusXOfaHTpfd9WA3JmBLnk4BD0ESw4Cy+ybDNb1oHUB4GR6+D08rlZGZuBczcWf+8YGn5O9xEuYsrGHHVkRmZ+18BHH+pE8/7hGjAtor3Xb3J6MTlAZxQdueSreNptcvoHta3M/m2tSzYenzeDaYjn7va/zS+7i6+J+ADTmdKIMOl8Zgpqdh0OnEWPDfBI2lcyd0KtfffAxK1c2k+q/pzSnMzDx7+F98DFQ05ZTgWY+BCU1zBCzjLNttedqYJSV0avVeqfTOBlzOC2TMb6Vbx0RzeyRr+jNvXI5anAg9LiTF9DIr4shlg42z4cvwRZjorBHHDyh/XGQXMx+dRWAIHHFmUo8uiJOVdUS2vadbZwBJsRyUc9/MwS1SLZssxeh4+IGz3YVZrEZcwlx8FtGjUZgCCw1cNyAPcwQtX7i0nThWOogu6qEJWSQRrXiiZq9I2avcRW6VIMXGOHE4CyhGfBROmzLhvwmlSyqV40xA0cLdWFAbzfP7WQD0B9GaNaVcaO0uU3jZyRpmrrbROhttv3nTxg9h6c7L+A3N0dfnAR7P5TzglxNOtwfQMKbjpSUlJbghR9sIrP1ZZaYq7krzIDihnHWX62d1b2BZKKpMzOpDHpdcT892A8VnHUJwchNNzA5gwmVVTs5ImctOuUaR1pkw1vqUedkik8S4LJJtbE6D8gKEWw8vweg2xVNxMT6VOjyFJthwcCjdOu8pqtRawxlb9QcYZJlySFPhHm1gnhti7u/W+UzU+2NMsszzn8QkzV6E7JoN45y/2VKgNZ4qumWoBh+4y2k4VaJ8z6KCuUa4ebNYnzlMz64F6c9GUN+fhk9o6YA/ghmCNFxgTsWtbi08upWntx1rvW9Acdd3x26ViomQPln9FXrHPfP+kI8hEPSlGU5/XT7J5+9Tl56CYo+tzzyjCwj4R3jJPSFhuQr/KYTBquA/SxsREnA2beATb0Ptt00tAR8qA35fw9fYY8OPzU4NgG8enDZVvaeV7GO7Berl+tVXGIWXqRRfN738m7UKa53Pnv4ZxnyaH6gPgPrU7PP6mxoLHzXVtvj/HABBRijFP9W2NH9teQE0I0S+9fn520N831dXFYAl8Je/YF9V3CP98C11W+Xsvcr6hJ6dhYAj1OPPd6R9aPzaC2p6fR27TvyQ0ybfaOnvjXxBwFZ105B594ciUAXrGLPfEztZcPXi7DnduFH8vstd5PoGL0xcf/Y2N9eDpun6rqX5ETAe158++Mj1BZ8GF21ObcD1dZPrH70NT4H3wCfAMP6AOu17Ba73i3NdCN28CRj2nlOLEysx9wt+cblQ/tnMnuwYadJZGG+2d9vSY215hfxC8mxBOxvVesKp2Ka23IEJ+CT/C8zaaUrUVHBuQT8YB6ajD6ykjo5TJ5jvlblq6mJMm33NCfN+T7SlF+NYWLAnrJ23Qp/XyQ4NY3Hu5KwlTaiu6gRnJ/4dsxD3Y36+7gOsZpfh3YA5VXfinKVP7xnVht7JWQIpAx+t/n6u9NYNDxuslNPa9gwALusiYJy8nwtz5IGkPigxo9VD1pnm/fwAJlOQ5QZO2f/q6++/tdWUg/A0PRVPz1BxQ9o+3rhiFqQ4TzzlZeQOMhEgGY1Z9QipsJiND1r4IHl+ofetYOlJEu6wsAeZXXF3JFkieTrPoyfjAyKrImGRNrQDggEgDBYlouycyXgnVjmCfb/oxvy5nVvpqeNfTtgDyGg71wY6AIAi1yvmTh8XfjCTa7BEZ2ptrIu7vIplHKlUIQo58ZhjLxHxzFyPwLMxW+TcAmbPv5gF8DixxRGxK3Z5ck5BlUtnbc1X2nmkJZ4iIAXPfB/Q/lu0o74xAH+9Da4AGaKuIhMZaEL2qJZm6K7aupcVam7jo28D1fn88OZN/sveGoIewpeCu47oCatZodRIXHNb/X5eTZ3fpX+LmON67lhIaxFY7swmsdSeaGw24xt2bLuNSeMXPvKCQFbwswnJ0iLXP+Ilu+veC1/zi3rfSxe5DgjYCShZ1/A865qXn7Q0V/+XXbPfsYZBmNNgN2/SnyshbrbKCnBycDF/pmVZ4cC0NDGqN3Cv1udtvNcSyD7zgrvKvX6j3V9myG5Bld02X/V9lS/dg8F8S0OAhvLVOsqm7HQjufoq9//wf3do9sidZYXy5s33pMWIJWYnhjZBxPKWvUep83NR7XpwGDWT6A7VdrbaZoOL9dDlupvHjJIvOSmLd65SxkQ1x4DgMVE0FkAEPmeC6+Ci6fVjLNw2NZ+aaQVqjT2ENqiqc1tq58RioXLnWNMmRHVapclV5clcXOvqREp6zSm8mUIyfdGNChuRvEumo+9f4C3dyY7N2mFqYzP66TmS0aEt1HukKsjEpDfS6+fMBjANb2jDJqkWWc1xnDKRz+FrX0AEOMfbqNba3Fvdn7yqzMfmMvIKiDDj/wksRCvTz9YJ/rwaT/Fd/EfQtoqSbOY8bGkpKpWymgJP3geluZyxXNEmzVsO9W23J/P1smxvw2FT3/SUZb5ZWSDRo68sY4CY913ZWiPMUhL65FWpE71LVgL5rpMLImIZi9AGZgbvDBtrA5jvuXUeJY2q/EzTA2KIJC4Y6xcwnjBAcP3q31r7ZcT6rTUMXVNpbbzwolpTs8dYcGKV0rDzCh3shiipzW1wAwtrm5v8fqInrLAg82FtkUEj9EUAHGuM91VQGbEdZOx8yGjWTGMyocSwAWCkLjCl+y8nbn1yxdGYQMLgQKitrP1ygmnvzQLS1st5WIx+UBteS0Zbi7XZWXzFROBfTvSJLfiIFlMidACLB6aOC6pihpprsc2yItcnCI0PCByuz4h7kSLzPZ8pZKCkqz4OfIFW3WqTl6ruudk5DDA58z3rFkpqJ3glsB+5kdnMYh2m8VWcT3KmBEbwffW1/MpA37UClu5kZx1ChGY6GtnVYuNCbOadKrQ1JiAcydgA232LrYzienThEgLLZFPmHBZpZQ2KvCHWtK5w6uiQI2OZTxHNJFJJyzXlzo2IIGHive4YtR3Ku8V6MjUuuJXHeoZEzTIAy1ZL6frvMvBw+UdtcBJ0i1zgYRBiUZ7wK2PvgAmJZaNk5iR0x1dnWu+sBTVAZvgR9b/9We6WqjncV6dvyrV1n5lbf9fe6Ko8sb3Cw+NT33NvcwAxVj69weB77znkF+7xatmFX5SlF/GmIrdIA19XUjGVJGbhmQgkMc482eEdS7PZSAW0FFS+ZLQbtDWu9+5g6IAPWOPF3Ct9conFGoY3llOOYqE9i6iguZ6oCpYzHjvnWhfYw+k8vth5guURZVIoMQzH9gLJSo9ty2v6Q9IFcwOZFch8AGaFJon1cxCsMi3aOcUPRwAfq/+5xAN5innZJAXBWZs+V9mqu8zJEzxlMuEvqwQ5wsQf6gH0KEm6fy+7NO5UF7Il2cmmOYgxfD+AOPPo87vwnxBmSgprXj73Wz9SfPF9u4cH0svP/uf1JAdGqz8mP1jvEL+7WmbA9nA+/qDMYO4rs0pbcsiQHVRbIEddI5xM+aDp81sIS5YnWJRwiBY/XyZrPPufzo5Y2qArKDKMABiM2MXviRn7UP7a3eHiBfKpph9yqyV5V4kBjL4OxmwycGAODtZskeDvr0GCvyVwgkzhIMH5oofsyC2u83DfFbpq9fZHNUCVSo7hhRbDRqKrDg5P7DTfuUJHoXSsx97VmceslmjdEpC7TBLEhjCZVMpnI0NyeI1G1Z5zrOZ7DhRy1yKVWAPHvOC2qOWlGqlMPmHlxlrfJUQ0G43MQlcyCeWlU8hBLW2bjFMIySp8GIlY8nSQyYssQIDwIbR8CWDa0EAy9hZr8RGwhR9rMd/96hOneIk6HU9GD1N9YWP9FIUTrl0lbQOwY3lZ0AWMo8ok9hKEgJp15ixPYuH2wTfAn4Eh45xNls9ZUIR1nZAiPRKHxspy2MtAiJm25IjEYRoEpqjc2JYZ/xB/445scTHDxKTGTqnPMrMSZgcFew9YQDBmt/WFbj5vwvMRoBEbh52Q1yivjuVi7fQYRA/YGOFTSbXoYNNBgkZHiKMTGQhKigQhQY+GJeRdGkCHSxic7QC5QZAlL+KVeIsFhfcOkrFh2uh1bWEYFg6jJk/nyFjMGMiyWupNm9Z1gEGK2xcocmxOgcgtdwCAyXUOGKH4KKhYKsQSz98qlwRAtBF0m+3Gdd9fUzjhxoVZrYqZgomnGoe6i/8osomnOoc8gv5Zf3kcsPRSjuG5azeuys9QD6WeQD1UrUuyLPbcU51vDkAX7ErLDClMPXHmi/IqAamw14KfaKm3qmUzDfzOKyY7zx2bvPCKGAjUCgWROz/LIpnn/wKZzGQa/2GxzGOLUx6Spzz/ccksS185hbPc/C+7tGYR3msJZ2ynKVcuikzbzNUXRbYk5zTbSBdF3zuviV6ISyI+6t9f54Lo+8uuh158Xg1d3n1hGU/d2S+Gvre39cUll0IvPrejwy+5EqooMu1Z5R/wZdC3Pm/tE+/D+ob6wI8uOHvN9T+48vF4ga4Lcgj+6/PCv8TQ4a+IfS0wjWBEynIJvjSkt8j1SUszcMFAw48ufwBDrn11rqZG13fQ/aOGJm+gvvGxi71K/a6X9QGARwAeYC0Ve/sutdA4RScliwjbJB44f5UIniTI1/u/NQN5VWotb2TWIyiWLt3i+cV+8QnK+3WqDW9HgXEZmzvIYBdX9MSmvrWSJw4WvnA3l0sPPrRoYTm79WAiGD6BbFASDqJD/dpeO7sMZD1OhBO2opP7Bt1ptZLMXbkdJ7IrCYKr2755pCEko2PMvvlqPZOJZ7WGoT5w3sqmPvSG6DxOxumafcISXFEkTLe3wr8cDIUVPtnt0vTUYH80gFUycaj3Lqdb29LT4dTQmXTRrVxLVzyU0ZhOw2PaGVc+fSlwffCRC7NFkYuL74d6wuqmRmjsDbgoNQv+4Bd+Mc+92JOrqVnQKXyGqA/njk9aJuKbrmbCC0YyASPi4ohfwbHNjABm9HfafB289OZNRbIzexMn4xrcRj5PAp8Rg21u87N8Fshkq+9fCFWA7LWy5TdP6kKgOO59olU2MBezGnBNff4SRxHJys2OyA7Nx1i/0Jam2UkjB+LzvODc5TwBwkLOU7c1ZCy6CahOVj8+uYpHNHlOs5uPbRzfOdViYzlM3dbO0QBCBSBAQ2t2eiFp2PblMN+4rjFdHcHhvVFRm3FMXnqBI+Mh+IqVJdc3lDcWz8uzFn/AOhKBJtd3rJq4HtU3w4OWRlAt/K7HTXg44GmjD57+SPyITwfzHocqZh0QdvK9EtVVfegPILz6oon07twov7kKFLUXg4FoG2U1Sz/q1OPreVYfpmDVsYeea1l9zf9zsN7RN2Aa+6zxRIUO7ER5yyDE2ikHBmrbm6yl2SbuuFBiZVe5VPcBCIp42Mi0j/SYqL5t0pFAlKmMMqB4Xk6fpKyKLQA9l2KrrNGBxnW5hJY6n++5q+nRIz8oND4XhrkUU2Y3S3DxgyLggubXkGTIN1nFYq4LFAwqP3LO8AKSeqzrGEsCgo+W9EM9KuhNHRVc4SqnbS1jVilKPgtbZtl+yHN9AU1EtKGXUkD06hvvSkZnWAkwZjq4P/S+W3pF9MOihibxo+uvyyyEV0oErFoxb5DomrqZviLXX7zNj30BEO9I6qQtQAL01V+/+4vrCTBgF55Xc6vyhWj5nuoqRbl9BEFx3hCKrEDotFvttBOZKX8K7jKeyllABZYOjpHjXKgbjkcyGmdtCg/YxBbIi+gK+oZCQBYWrZsXwFjK6JDb6nu5ndACJIpTy+vK3sK7bIqibTOXw9vGh5/7Y6kOeBa6VVISLkSj2JZpqBHio3Z6nHrbpUd6YC3a6ThpfxFxcybdvSEGUd4EIapRYAy7UloCG97GCdslxeBn3r8J5Z4sm9jazBJgh5rEgfAMyQEnwpNWuZcjmJBF2UYrl7nFNyzj7c+2yoixJZel6jFzQwlkEfokvEUaJfy9jk7JzXL5wL0HvcoI+XnLw+ocyHjX/liVBWGpeNRd+2OVVKRKsgf5n+AycJzLZ44tLrl+g4V9VYbwy8g8Y2UQyr+WZ8Pd/6xEOTRBaaHexlqc3xVmMzWxqv32M3hX7Detk3acPvGec+/Z9ttsVCiaOACH+IixHtX5PMRd/mOaCQtu5eMO3cV/7N/cHu4AUZBlGbtRLlneHEiWblQZQzZaYEi4JS75LzFbWEotn47LLBePZCL+V0n/Uom5t6HZ56370fXQ57J0qXvfovhZH/CDluSttSVO2C00TfocdF7SrC5zuyGnG9N1uE5YgK/2Gq7LcQ6uMie0XAJGeHa3xbYkWWXussLTJlqNPl/dZ42Bq7Ba0RvpMDQE8DUH2ZBK7RXclTL9VuVnaUhVA6GZnGa5yo4HzqADArySuCQmHwzm83REC3jC3wsK/ibl9RI5niNdjfigUJDoIks/i+AHSXfLkOa1k32+juA30MjL7Z1xr3+raG9d8wqtlIYjcQujJfG2CUSBkTg8NWW5K7h9Fu8uYvq2oM9MnAGSSwW2M6paaoRxtp1XwIqkIxJC9vvVOo9lUEu6qEACoYreEqhwNz+PA2WklgIphOTZk1eA2HYrz7ojszaPdHhFsRCDZFyVXWtODr3isSKKkmX1r7aS3JDpn29psfD2d899tfXehipXeUnJM/k9h2YNHVxxXymRMNSqMVWMpIfIepRDFTGrkTp+liuPBoNOJUdyBhOjXddfQboete5AhQeDpMvJXgu5tFJ9H6TPAacqTQlGU7snVhRPMoEX23KcjuWChhfe4jY2p6NWFm319Nw6f1lvaQFNxVQpIp0RkgPRs7po/cHb22u4abE6Q8Hu19wX1inE7tBaONxen1tMxo+zOpGAfJ+ee80rLcaA+7H51GJrqgMlb84Ul4y9RcI1FNOib/EuPiN7kBXMz8H66IwnpQrCr1KyIEnBFFqFgDJZfBnWktCP4M6whZgWCSCAFDdVDApuejQm7yHQeVA70DoXWZMhr+3E9b12eWMdm5nTYe6ZJVL8gTOXQ9JQz3xuYSPDLKEk7iyw2SVMLhi07F9S5ybb9GSwzWzyyjOUVO2QKM5T66jm7JBXgPx90uQFUDS4MMG9ny6QgH4GvA+rAINB2MP7I/yVLq9U40uhi1bguvf9Z99++fHXn6I1MfDE56ptagbJ43lTYx2aGOnFWjEIlu54z6KkzhyW2S+PsINvYHKwR3/kfv1ONkdkIfVkd7B9oHh+48KzyKH2bHJgh9RAQo3/qMDEs7jLf0xJ9HrokONVhoE0TTu8/OcsPtCADZ9coYDbvIiUp1pTB4c3WQmHD9fSwrnd9SR50V5SiGov04hqURWrVYR5Oh25RXk4GvdMg6R5jVpMpkm/K9+2cAnjFihDoBuBPuS1cB0PFLwBZwdG4hhsIegHEPD3cP7V13f/fmBK8bKJUupKOjHNvlr8uTqLqKKSN5XvVWU7QJcZwbI6lOuJ9kyH8qtEYblOl7aF963FnMBcNmbJ8WfXlYY5K4IpDYvAgCxWu5Dqwqeau5x2LDaPZgosLENxWIUkuortEAI5Rdhh6NrhFsjpbJaVuRgJJOIVpzPd5V1nE0oKJHT+FI3sLbC53uYAmt1bAg3el4ChbGn/16ZGnx+2+19a6gHjm142ks290KL1TXC0vfV0pYr1u8zX2cMqg6RjhRaZnKmWdcngbtLVPKl0TJ7jZ1ErxvmzXOpEvWLKjq5aeC89vS7EGZBfotHUaoeVe8aIXVwHXaMxwA3oSZjh37Zp8/PFaMVfnkCb/D5ZgKe3QVnlnuFHUBBT7Tt4V3N2xukLOKqdzfMwiGyhhzEwtJyMriivZeCquAuim0t01AVkYrSjOTB6YIaG5TYuUMDesdrg2/RsdzqOHk+mXO3AOWUHLBP64a+t4V+nFpQI9MzuM9DN5h73rsk9iHc02bzjnsk77l2Td9y71ITblGHDvVd9OXm8q4iJDB6FNLKptsm01d672lh7Lwdvo3WbRsMmsho2XWI2zJcbCYZWVnCr7JpmRACVxDabLmObTZIl0Xe5D9QTWQf/lP2ZhOqd/6ErUO9rBpoj/Jz8Bao6bpUN+OnGH/eHvfrgZzrHMkG3ruDYS9s+/n/EcZYLmvIQ3MxyorU4V+7bopB8K4OqmJRGjO9i8MdLuZF80yTfqtx3HMlscHW6U9snxBsAPEHe8ukfllG4g6an0AH5wVWbW6VGvtkjSJYM+y0YxKk+kzZQ7+c0pPyTQx6y45SxnZl5KgedZVNWVgprCrR2BLQqdVkzl4axjChyaCWGKL9tdzjBwx6yGKB1x1BKKlBXw4uWepYT+VqIw1owa/vFshaeJUNwsazhk53uzrUsEgKr2apDrI5tEcjRjg8cBiKtc5NODK29Vzsb0ZbmtcFlY+U1HxdZ0hO1hQZ2gI8wJxVDwTiRBBp1LjrRZWIIMP1Yjy/CaAyrZJS8H84iPBFM7mKeMG0XADuTd4sAJ1Jn/57oc7FXkGwmyLWZd/94PANH/fGtce6wfrxyAgn708tZIbvKYNbfjxtrP71K2eWChibnfNb8KV+E4TB8EYafmHWKHrPehIlW5qiqOy1lPPu0Gjq/mw//MCu45Smoyj5UtTXUXQ+omhZbr7O4WxZmxmM4WddlphSTW+Qyp9RdwtHEaFdzGLqlzbjEzSSZJCXkiQozBQUyh5T1asEk62UmiWAzHYfNzF62/y96YV8HXzhTm7l4lp7gVZae4MO1pCdul0U64QofLz+vNge4a36wLApWGjxZxoAO7Q0xP+TcFRzBNEzkBCBO5fM/1/zl4z+LauJPq/K8oIP48woDlCYpxo7Ay8nYSCrUpc2e5xU+CTyD00vVoG88rXLBEM/zCl2BKqRvoxHX97eLSvSJXe1iEqgDtb2R96e6+heuWszJW/13Tx5+4PfV/t1Hjt+e/N1H8GZZUYlLm501xuLpNwPuwsryDzGPVXwKs00NT5UY49PAV+g6KtyGRtD4nN52jHmuliL4qxHf0boW0ludxkw3fucpa/DvXjs7dWFJufM+att7rLe26QuDYoTdQWNjEnkAJctKnr51VZRWAkXEtphlamLS9X1pkbu0yIO/ADFz3f4QyP6fimEdzsU01P/dR7+2Lrn+9PCjf58fWLOXJMYKdevhJSDB6U4Mpij1lLi+/uYT179NumjJLm6Fw5S4eMk00MOPgBYjaJdec88jA65vv3IZ++fQGh8DbxngJ/3zrq8//sJV/svJn/ORVZ/sFVADTK+FmSlGYdg/1QJKfMRpHD6AmfsC/g/K/1RMv7pSiyvpsyFXaZkLVWQYcwW9fVzu27A/iQXiAdnerzDf17Zfp950ujxlFdTB5Kro4Nuv4FWeUbo7jKss+9CDXdK9Bl6F6JFWEB9ct120cwgoDJ0aO0mtjsDyjNiO1nnGshx207umnR7o8WEMuxw6owVjXpHUm3Z4neMir96hyUXEcoYsMt0M3CL5oo+iJR0INtCTjM6lDueMntP8L18UVXh+OdG2+42RVax/ILbMXY4wELnd4phIDp28SYfVDyeN6TNjpgOzrSxFtNaENgg/ngO0ECVgl6BTd8mvraPlFQihoU1O86b3naS32hGmiR0jdIRpZUNovxFp1lZea51HsHoE2OFmGgB5Gk/tnqBHI4yz1ZneGoMF0K2DQHa9Zx2eIsq7AOdhfn/94lNXeanblZ7ah43ShsLkV9yPKZmhHaIs7NW1oLu6ZZ5DchqGObG8pQ2FjKEu+VgKeGlncXS13m3TFo44y9uvWCjSTnKH12yUkA4kzGJOEg0zzmqF0hIxEAstb/5iVkGE2hLZNXqW0DLADp6SFyFGTGGoEEpRxSJtgxQohPuXiIn7JBKajMV3yr1MxsVeMYtyQpCjkbXBXvmG29jqMdYv9LVFU+3AW7j0dIcWfWuayA5SZ+/EjS7d1BWzQKz3d2uJ8WttxkQCUf2r7/8q0b92kJnjMFfc5ATKz7+19stEkUK++lx//cJlJNb1sXN94VTfj4vN4opQxVzoqZjrNxVrK4fpmWORSbeYL7WKjbaj5NkoDIiGmKEwnOdUz742181pkdF5XZoIZoFMtKIqCFunEmh9bEfvb+OvsHOuXydbi3+dOLaJLFANwDbYI+BH/a7UNigPMS0aNcbW6LexsAvZyd4gJhqcPUeaCaT0nUsf2krtzJEuOAtnWB8/hN6Ns23kaED44QzSB49LzGroFZyNZHRJW94DSqR3hKB3BCzQWGNzh0GFaNnTp0dAkB4UHxKnMG8UuYmnFOvhQVgxt06PtcHu2vuYbTdz885S5J3RufSrs2T0FSjUQCG1rSEYib9qsQ5tdgtj98r0qQTmeCYCibx0e1ELLWuxLX32EEBPzJHP2eYU60LJ6Ki291rvbSWah6rfTPK0569f8LRVpulxX840K67FNId67LWIFI2RN7+cWD6SqCasHKSXuoCp4A4Cu4itcmyOtVaTnITH6fI2hBU+O3aBoqeONvUJ2KFuOMrF6UgkPbuBSVk6+5ica4tjaClPz55g+szZE/3dqvZ228pPyZ2lznvS3cNcDyo9dZHqnTbOJvW+nmKuDYWlbddPk4lefSEBL0OvxWjUAKhTzajUyoW2CyzmUFuLMJ1GDQwJg9g243AJEwWsdbLkA8c9vR7Hp0DVlidAyYNX0u1xAAB8RfnsbNQ4iCPNYMbrLkOmKjaaoAEP9OmdaxCJX2cm2DIpsIIOS+v1cIOxGeYGyJXuOWQpwtyHzrV096ARnwdqBhTG6h/IC8aFn3fAueMX9NkIUAeOZkVbztZYMVYLbttMHR6l3owVa10rRtuO8ep/k/bmTY2dWd7g//4Ut2fCTvIljRaWJNPtt8tLLT3VVeNo10z3hMPhwJmkTTuT9ABZVe5yvSEBAkloAwQCxL5DJhI7QgtE2N/Epbvor+6PMOd3znOvrsi0S86JsBPp6t7nPuvZz+9k+QvQyiMWHbrgmQeBvIdXQNKNvqAfpW/ST2zHaAAzzX1Ehs5RgAQwOuGve+L8bT7N2fkyPGtnGymw+ThJZdXrnDmCQ4XtsrNRm9/0d9DZeO/3H9IuorPOh2ltCw8yh/GIHu8B9HZ51aNKaBwieMtYHQdL4sadk9TZ1ElK72jCUKULJJKBw5OwIwQYbhniS8KRNHicjRdrZnGHhiC9NA5K9K8tfRZCEMBF9GMRocsP4eRuuxL8mBZgFF369qUaSSc+momJ2vwZzubWiRwlVyN3O+uPd1F795weyeFwv/BeJ93Q5XU9IRPl84Etbp2w2BQhkUo99FXvN7SCT/sf9gx840i3+Txo7eW5fjimp0aJoslOcSYbP4W2iLbQNOBQ2RMIU2V4ydoJAnixmIHNhtcEO76wTawTUMOpGILAN4/067FaJldbn/uvcrAJNSEPtlRbWidxy1gedboi8rI5eo7Es/yBs8Fo4B1+T4dfk4NNcoMxsaL5vN43NX2SyOaB6A80VHqkrj8AHdglydADEE6VsOma5o57WNfObmeaI3I2b0yUdEdkFSOq5DP3ct3Fenbe63AUAxrjyK4+dkEzRacGwTW00+LjtOWoa5A8uOQ2CiijgvhJpLY95nGXA/e44Zg9tcCqYPN6nKw76oAHaMAcs0TEheQqlq4nnU5DBHVNKQvWMIoByzofJDquE8c8TKMUQqFQyxxbwahrJoOvSSu8GDudOweQWTCfbwA4ax5NsMARbTlDcu0kSC4jOdPM0Kjb/URbmda+RCVbfG3d32du40dHF7BopekwhQ6sYEz0An72gOSsNYFNBidxoSs3cnNv16u4udehQR3N0aAtNXb3QJx5eBnCGlKKr1uzosMkE+JdHR131T7XWjX6RS+O6aECfWY2B6dBISRKRn2nK074u2eDva94u+br8nq/z9zzehVDk8eJLvm70SZ6VMl5jPlt4jZECUlWlg6AHLVrJDuqx6LD1BmkbxBBf5VK3PGLB933ujr8Xm9bW1v9NBGzI4EQ1ehdCn29cBLymsL1A0T0jikh1IBqedJcXPXo6c3a2JSMNabAsEnITezRVq2tL5FYoP0BvtymiM/kpKZQ3BMTxJIxRp8PhKG2PUvnWyaOiKsR2FGkwtYPleLov3dXEyQiNfuia9Ij1CK9gkQuPb5mTQ2TSCNabXfHqzcxW3dYhSZJzyo+5+/lIpDkA2NGYtdIl8yZLfUikn+stbTWifXQEyt6OCvHRorlQll4uX2P5hYm6KtbnMBXl0Ahv4JUNQoW4jESLYFUFaJCQrYg9g1H0JmVBJTE4QPa1pjZk4g5PF8LTREBo+t0hagYnSeSSPTIDmlHuHksrR/vIWaZlMfl4drUNC5ys3I+9dALIoYkr1QLC9DsX7zQfET+tzK10ijJotSQsfiiieW2cfLTeYxKIry/z2jI773O1hauiI3hO504G5vd5v4HJdAAr/abj7Ta3BlRENtmEuO9a+QmYJVYWgVKfcOJBrfyv9fa8Z4mZLm2kKQ72QwSJhZAK0MkXRREhFiqRKesAzLPfQ3UxhN0swPHbmVIkEvQgH4cvV22WkenMqDwnhEQerTugph3U8DaYkCjp9q9rSLw0yyBhDIsPQ76/Chto9Ya6ZqBVQ9WEJchppD6T3eRnG/uBoylFL1CFUVYK1mJC5SjWbgyDwBdR+IJH4pXFE5AF53KCbXgAf1gYjL+/rIucGqeKEFC9h0uwN6cgJsL0EC+z5AA20lbvNv7Jg2Allw4kjW/oJePgGc7+xwbQeRnnShD+BzyM8k6JMaF8NU+7Ex+aLXk3EmRAiNyrScz0hi97W1/55vV8qanlf4ac9P4CKPd9JI+ntTjUXWi0nmksDMTp4Ho8VVnCKRs66ELJeBw33iDYETOPcbBtj5PAtgo3WkOF6yNYRFXtPefPXpEonoafCCTxJSmidEpYkHLRheNuSuibrQB9asgTTsskUxBSGZ2JAJIQST7BUhMyBJ1wvbIX8oOpS1B97unip5FERxPa6f3zVZzJmmM7KAYkAi/tI+NJZqlVczj4gaTlLAMC2g/0HjWE2b2Cg97rIWAMRp+mxojqvp2B7Upa9Dq9+NKq7/7TTkvbLY81TcOjcWsHE3ZDTeYC/8uS/d6woyPJAAVXhY6IOneCpMOvML6DG3p43nM6BKEYutiUp8ZE8rEhJzWa/xEjHA4h0cBpXiAx3cS28WJXx9Reivz2wZ5hLjhy/KI32VdaG9CHoHjUXpvhfdhkIvs6SFwJbZV68m8MZHVJ0hNjcKdvHUixXtvmuBxfqPzVmqpWt4m9V5+CxuBkhU+I86udBwiN4ks2N5h2rq6UjeBqRYOzOFcbebauc+YzYNDzlyZkUv7PuK5hTEz9py2h/TD/UC1smdMqD6FJT+AWJERV6HrtCz1PuxMmqkTfXdR3U3sxQqc6KG0NVUwjioY4NIyCFxsVSgZiOoWzXullg3ZIzvbN86zCKPfSICtbx3oyYKcWou4UnbWceF6SHCim4xC3oN7C2NWfIov2zDXuME4iBlnOYjwxmK4NrWnH79wFC19MqqHn5M0j1gvYv0YSRNCTGpfc3NChzfVEkm6CF307OK7C3SmjARwmCw3d6rFXWXfFGVVti5+KBzq+ZgtS4az7H/g2JDACnUN1uf5OJ7ZmOOSleXa9EhthjnbOtqmLtHk0aoaM0m0IlZdORAQ/i6O9OK2bD3E4i+Gia9VizPUFhQxenjuGoZke4WZaBTXSUIwJ3L68pTcpK+laX813pTaMpPUvRTJHDQSuc+63nZWHzcZy/na/i71Xj9ZUy3tLlrX+6QRqpuMw8nqdcY4LenRXQgbkctqcQdRMvbm7/T4ofrDnDC3Qh2nEeCNxyl6NQnFaEY2UrfH140bvYo4GGdBSF9yS1MLK8ValKDcAUsfDP0HEdIZ3UTExezvdbaCJBChwa62LQk2t2JJHyo7CwAQgi5nSHyv7R+Kh0M0h58ULFrqYgV71tSRLIxIuMYxTcS82oyb+7W5EzF/4KlOTMZdr4i5YX19Wmwi+nbOSh7TetKhc7X4kwEgaO4uFqHb7+7E34mywlPdapLUY004DrIcrlgtbOJokJS2HxMLF026l9TJDT08ryfnaLO4FDA+zHSPvhnXNxess1HeQkh01y9oPSZsk3SkwZJZONaTh7bhJGbEIvIgoo6PlkkxErcfPCfbCGahK/I4HSp4qoILjmcDcSUHaXoXB5kmWExg9KbMrl7MQF6IzunJVSK77BfNmJVJY7VsJKbMSBhkbWfM2gE1VAbU+JpIH2LCFPG0RsKLS8+EkgmfZidUyBv8C6xhJ6x1kNgFHcRthCEpfnOWCKP8BMF7BwY6Vi3pgr3l63a6Vg3SPymqW+PWzrCoN5BASOKGAreDFCMmZ/QszFnXGZJxzYNJelC2hfA/+lUJSK2azBR1Bax5JyinHeyYmNLFiB4H4AO2QofvnksV71SquKIaUBw//Pg3St/W/H7buETqJHuO6bCJk0a83+LaoSlSQgUe8slDrRxJoL3CWCUmcZJMO50eomP+7i4P/a+Je4lfSmfMd8dHqikUenGq2x51pgtj1AtFhRp8xfzvrdbm4xa8JIIA61REQXZs0x5Shppfv/cvJCZa+SVjbUxOA6Mm8nxj2y8eMjGIzcLfeDJDs6knSiJ/0kUWdlaTH0KOgsUxIVUkwGSmjlBEc2yqUUTq8v+0iORvymQjkR9u/FYH7UPMLTI+GavY71x2/qV1I74OVU/sLhyh4LK4/Fvv5x/V58u8ipoLObNYkCZ/JDSh4xc+b9ejjq57/rodhWl8KaR1dPh/+74GH8hOHvUr5+Nad/eb+LWbzsjmqLzHI1vfA7F1ZcUjR0lsTLXsuR5Mmjsl6qo+PkbMgPaZQuyAA43PLz2WJeUt2ghJjQLEdF25HnOsBSkC0QRrm3qB7aEiPpxdIvQUwkHuUnbMK0gqfCipmLhLrSuSPa4N0piSF+ANgaAHfLuyaCST1jWK8b31xdA7vm79IAPeXlZ+CnmteZWgfUavJUGotlYxZ68QccGtSIskCdfmU8rSQ93uIoJ0kFGmJzaVl6mjenTVPM5If4CFMkPq3xaRcisfx64dm6KW9FTCIs1wdhwEtzxDVyT1Ubyi+uZpbWRX/LtC5YlAI3S3EDdim6RVNcWp0mnNyISsQMjFB2JyaABIlcsYE9fO0aEh21Ob4lzWWBDoL6WSMZqsMyw+pB4JzqcvyK6kbinvOxukV9c8wtY8cq6VLOZiN9DpC0t6tqLn5khnRYeuC0bmHFPInWNjxx6yM+1+19bOaT6qxZxFUvfYlJnNoUz21aUaxhKnhfJssewB4RReoqsr6bnchlhn7gB9tU63YdHiDsB3el1Q1gaaoR8WpzX94pguYxsskfQyZ6TPLQRdoxAhOPDsISk2ssVxYC6PjchhszE2k5eKZZlHJYSfRPaE88jcujm1bVzs8okH49XCBQpjpibRE27MA9Ac+SQhQsoSUQ4Y6StYc+C/h8yGkOX4VG08gbv3V7QfltOo/a1XjujttIx8QVoiVmruncod7J1FF2HXm1Q+z/S1Hl0DrVu6Rm5wKC6sW0Zi5a6M2QptgnZN52NRLU6ITmfuz+pjWb0Q9tBt9AZ6xErtEivymEsbRLTpGNBSyw5Sk8Qt4r8rGB2Ihy2M67lNczcBewxxUhIMWBJQUw13+UsygROQFBPfp+g0JF/JVKloqtglxuHzaXRV+Xqkkyk+xYuH1nGsKcqWnGEjI3M1xEccQ0YDe7uaEA7RwOSggKkO2WobmB4zRmZ8sqXrxxUxHY1tQ/gbm4ewBOVtHEOiozI7JiyVth10ystzNU4mWdZ1kGi+FQjqB3PG2oaR2QEQN85VVuZIfMU3TCmuvqmIg1f1MNwlHVmgs4w+Lkb0UJxOurmzIm0Lb6GW3hdyYpZG9VRYdY8ZKuiW/JQ9rV5lWU8FS6oTiOy5YhXpSzyVWIExNXsKRyRvGWhubhpky7s3DD8/T9TxapKsRwM2ZufNCEfCuWvbNMhsYNGFCLv36lxUbEGQnp34MvpAaqG+Pn9DmvH9tDTjbUqa2V9WIqkAYiOTsrCmsvddHZcYUnetp7BCa5Z6t/be46j7Bmz75SAkata1EG6HkK3F6tWOsTALdXczaFzOmguj1cIBbLNb1/plSd8N6odl2AcOT+nVsOHMV4y5crU8V8uGYJ8YqbBZPsQF2YPjIDRwDsAkjeNztW8mVGldPfWcRXOmPuyx0cvDyCzIJM2rTdtEdFWxsuMImYCxIRSxslf4gvjDRMRcOdFHkrUXZb6UiphTI4hty8fZMjlh7szVps+pXVoMPXjuGJZEIK8WthDmEnqhl5PG6hoJUJDjSQC3zU3hcStxVC0gStJj5NN6LkJ70GOerlszV/puyFOt7NFPiJ4xy/tm6sRjnGbx0xr1ZXobqnEi4TGTw9ZZFk3ou4v0E67RfTC/VVJ1q1gB7hfYjnPnzhSLJmX3Jj6CDI6JYePFOp1HFgf3FqAPhAoeLGGmZJSHzWCepr1uDUvGrMqu2vcsB+jFbdUgg6G/XOboRilFjxudXUrs2RX3YnpyG6YNsKmG/adWnaUZRbSVk4etvQUACeuVsn5ckCWAajNfIVIBeIqlLQiQRzNNUetYyg7SdLni5dwiOjE5S0vrPsB1QiwG+cSKfhgEag9JnddL1I+GIhhEl0i0L86ocLtu27XLIJ7nRMjqTtBPuC/uV31KIgtdTR42aCPqKh1s94R9qsKg0W8JHmYfk1uF9GsAw5gfkx6gO36vK1ZKgil2Kiz/c1QD3HsLdeB4oc/hMSN3pudLAlLbhPlEhRhfGmth7T1F+1hHfSUBtL2rLABVizHjxZodaeFYVwqF2l7J2EQoKJhAapL6AtNvYBXxk8T0wvPCVkVD9t/tEOXZ0Y6FvctyIfazMqNkg1ReebK/Huj9Y2//0L/2Png2MIhi7q1a758fPH72sNe55MR1cLCQyszlSAkOi1F03DHtGkuLCIRmV630Fzwws47UXY5HMqaWWdQ4NsLJppxea4obOe8SQZionzlyQHuA54BOnVm8FLqmX2xZkSJfFu0N+2EuKDYP28Tvcs2zd5P2pHFagiFEil47UV8rK/Y+g+fA7aGnQw2pXlTcYp6OLbBkVUxP2DikMxs3w2O2lx4n2py/Epuksil1QHQXWiZV4ZxBwCEWitN+AodviExOuQfl4TS3KLjJ9hgiw5VhJ8uGFif0R+mftO1JA9CDCwiCXj0FNSBKTfosW0xIqzbFKJSiVx4gcg3k4gQ3l5dwloq515YrutrutsHuA8MidsTyubE8KnYnIh11/m8uBu8SveE5YyFCpiubZflujGQovnfmUA+UEW28ISGrO2N66gWssmcFFlb2rmuFClHI6vVao7jR/tPiRte9pvxLa+px2PGW1kiYF7OCMTFGfWQWNEM3IGp/Maj9L5/vTqfXC5Xa2Qv2GT8cc8VS+VxBdr6OO94ur6jzMK/kAkSyNf+dTgTHHGQk4KlaKJnFY6xYgsF+wnOyH6BD1PYnq5dzrLTGZj36cEAfXVMh2nBrEn1Lkxp1ps/vevTQiHlK2zmuFzkwlgMk4OGUWC4IofEVjC205Y788nfAPO53UkJI06gtBmwylhX6VT+1JSVGYDfHgpjHTgQqNm2gjpGCWTyDW2UsBGsEKVUcsGZTU/9ddKfdKzRV3n5zvuXA1xaPJT6XRj5RG49BRiPOm4zpuWuaUnCUyRUJFf4+A3zf6DxJJIwwEMH07KT07Uut0+vp9np8WNjrEajiKDeivLK0X7E1SJqbmffA48Spm7Vghmbcg3BtVuZEidFPDqsoUwI/hxGbpEWsTV85LYm4I9FsSEXdSGtdrO/zuXBIhH6wARloa7wWHHee5WmbiYIxuQ8EDAaslNeGC0Z0i0MmiEHkwhLqD6sM6aXFKVbHmwlszLIiGImbz/NEQ/T5fUSczR3rp3u1zAHJsPZm5y7DpFxbOzMPYFo0Zk6xrW3Rls448UJm7Tjper5M4pPtnuToenqFTpz6MqSPJ63TFUVVbXVJTT6JxoWCESEZPsdhoujkXlERDemYkA7a/HW3ijES0tdH9OvnRvwCkRrRXWvkXM9GXXeIfSQS10jG2CpbxPDY5+fsYnbocDIEE126gYQARP+TnJaKkyKlnGYKEpEvoXvEPbQPPv4YD+ibewZEoBzk5ZmwDF5Fkql0BR7P9Kzm/YMGLI7wfC2wYqxskQzgzhFrqPEhYcqkndBWbfrAJc4a6KoIjuwOIq2c92jjscIo/q338/eePex7qgk3lMTC2soJDQXYY9MJDqTjwBoJgYJAbmbnIGCHIh6hqsbCKfJEaFenwlioaEDEdOK/kF5CJ9K9HY0mGsLcfNEaqdhy27hxoJy6WVdCjPgclNaivdJJATGKuTJUe8mC6+qAPbu9S+zZnJWInB+6U2MHEC692pTd0eXv6Ol92BgSaFu2bPLDFKVOgEB39oq0mWrbo7Ut5LKQBkQ6E24jhUgo0GFZL8TkWWtxsTY9AlI/PWLNjuNDdt88yaOdo5PaIu6vLU1Z0YrcQ+8Vz4rQTRr+e6B5MMhP0Jf3nS/AEw0VSFhw3C+kDmn+Tp5Dj++O188Olwavkb+rw/61m39VpqhG854SJXg30mL8/5ImfGpvIyawskgKlHFCMndU7QPx89pblll7N7P9zCoxKQjk+bL20e9/3ZR1YXpJu/EW9piHscmTF8qSnVklLinvtY9FPklyvfsEgoJMREjbwk78Q88XGolaNEmyhx48Heht+49BJ4adm7XyUM7ULnvS09/3qHdwiO6qC+bSrJU/NeYSCuUivmJdV/Toql7YdnpJlFB1ILMFd2FY5QfQ6sIM1Tg8EnaRpsnmadj/wxfosOrmlz0DPQ+Gegc+o1l1aQig0bGI8z6l9mxCy1JaA0eRwAbHPSD12UzsQYvfHKe3NmtnFkUL2ghD25IoUSVuEJvVQ4ukfjhJa3Scw1DrrsdroSmSjfXoHhFRNYRnXz/sGer9wB7Iv/UNfemoOWPzqGtCY84u09wbq2sksMJX7LIqah/3PX78zR96aPz9mtjkVMOenq/7PM4EDXqe9A580ft2z9DQQN/nz4Z6nbUFvCxwLrLKFwLlc0GmTmXIlJNGIiIWpVrm1L1yr5fMghMDZ2sYWUp21KXW3uVTvl7HXarseTeEDjCVLq2eJwxaaJMi/pLNqu3ERiK8Z/WG5M25MT8hed9t6ijGRrV60Cj3nGmTn3OMaxvziiLxwJB0HLYtD68k0z1dXf4er7fD5XFE61sZksXv2RT+PZIrf6lBiotcQiJmY5QdasJ7Gl17j36VeYNDdGeOZImWdi814YrceJ/uwf6nCUqXJHBFshXU/f6uxvs/wBs5J8zjhCh6EJFHj7KSi9ASQAUz2mc+TgIC4j86/I3NfMhdg2YrrgQVU8MyaIuvvfHmX+Kd4seKByHHpuLQUaFXFiVOosXfbT8iDIKIhHavi1hlZ4dy/SpbCxHDxSJiTjnvETeTHle81j748Pe07S7N4FVztquC5haG4f/ZOnHvTjGDaq0ctz+qAmTZ2iUTS79I6N9FDsIhiAWMJPrhJCcrhd32ze8zNFxjJ1tfY/YIIDMcfHZnqnaQdizFHFgldrtkvhbgJ+pCgXokCiQYraWjq63zTte9ts7bLue28HCPcHC2Tieem5OHiALLpoz4utME3ehB4ml6hb7rF8+NxbzHTF8YgR3wVNpWSyPVUkjfqtCyOrZS2BQYaYkEAwQDbrh7zn3Q81O1GeRHGqdlraXd1+a/4+9q63Z3UYQKj4gUkgO4buSzKFp8eqqPHRozG8TcPMZ52FiYJA5gTO7RHfLGWui6oTMbOWM5o2/PkkZ7sycYVujQij+nOzQ6CdSTzo42f0NPWJjxiCjDdIorZ9B5N1Ynwaw4L9yDKIuZC5yFxTjRf33z1DguGaPh6uWEcbLfaoxE4fIJ7DMkEOsPiUP9YE5fGrfODoWcw457MsO4BCtmagxJzOICLw/D7TSCMPWmMi3T9cA24yxonO3rkUl94zktIM0CvHh1eW6yVZPjRkeFdG8hp+6dKUS1ESaCNV+fT6bX3ZiaWw5zB8Wll353Qeq/frEDLSM8Au/UdY6EM7VZrfFTfbJibdNJPWnIYoF+4hJLWV1cjSPTkM3ZxuI+6TJyZvRI3grG5BkRWVuQxl1cvy2KD8ZCOwQP3tUk0xZ2zELY7VpghZDf/5uPNN+9blJXf/eR1u71OhT68lw6gBh4fi9rCHipCMwcjUlkae0SEH9EYNkC2lxswY5mXgYRJC7+w7UtWG3e6nny9TtaXYTbXdOXMtbokb5xoh8emaV9m1JwBz8jLvMH/8c3kDYUSdjf/2FsCofNQz9M4/Ni3r7TSWRDTCwsP68WDGWLiuRwQ7islqYbOR0edYQO7jby8HNrYBmsoZnbJaLIyH/aXXtdyYIIhpo1klYQ+xGyBSXHg2pHKCSt1BasW37FIeiQIoIuYksd9u530leRV+L3q3g0vskRKHy2KY/Fh+bSzmPJmz0lRRYAoNxfiAuFvHF1oicPRTZVJnQSJ2OzLn2Xa++KOk6bUPR8atfMBfQKoojBYljdVavxWeOewAx4vd5WTZ7xEFnBljvIGHOr+uGo8vlJmBV7J9B5NuNy30VftfJjevg5VLu5M5pVtiYAJsMKL6P7Cogm4yTikpRPYv3fAom/BZLOVrIDkpAWJzKU202C1jidB1kwpGN7aDpqM9ceOecS04MYBtbyRaxDTgD7ya2dDWM5VRcSzN0J6b0kscGoWE6yvtlMrMG+neHHuwkx364NhRzQxB5REgQs8iDq4oh7nxm7+/plSAXx59ZsqdEO44w02KncMQFqFbkf8mJ7AsWSBbXr/IwEQZHNzBLMwBIZgLdx0oqktyj0dnO4DHCBg7QVz+tHE8TJF83hSyt2bg2Pib7iIT5uJuN6nM5pHIZ+PbeqhyqCuFHbu0YrsEVeXHASwTCCCivTTgUppbqpzGEMu7aQBCx+OIk82Mxp3VzCE/QT+Y3tv+jsoens+dznlpIdQU6lOjpRSsVjSGaLEzRJ2h8HNX2HxOY5+kL7xmUkc0U9IM+5800jnCKC9N0FVKFY8fuMr+2u3yiuV0sX9AKPYFKckwZHWiq2Dt+NqnnL56pV0vcQeZFKVC8P8TWbNdY2gGNRYvy7fFKfhNqg59aN8IUQGT3ejO/0h8VdOzSdxMtUXCmt0oIL6aRR2/He5bgiIlIax5s4xp/SpDkcsdYyqKd5HoUX5ihAerfi4IsbCOexLzL9bDAJufi6T3MgJVy4GSr8fyEHXexkzTq80OMZszynkG5JEMiu17Zna+tj8kY6SpyOXJZMTjpKttHJ/apujpiaKIsgoYCHbI0E8uVIFILd4qF+WdYvT4W1C0qnvMa6vqgF0u7rrDWyjAB/CUsJ7hiMMMsIbqwN98MvB/P+DGZ1l3W83Cbmw0XsGjRgIWaiovokEJ4Xg/0n4uKACYLN22BRPq9DSG5wKe9de/2bUG3VPhOHdZ2Iuc+xi3xJxDXeB4itzVGQSBkQpzPXN52KYmLrpuRoQL3nPBmJPQe7DS5YqYrThNZt68+NuSsed46K50Yuiqcx7YRttqIe+qSDPOlygMRTSW/ClPlsiLCfIEIPeh49uNf9Y0QoKy4NCdmTmRJbnFCmH6V+8XXpQvP5l25up4wYdBRZImgI5ZUvsmMcQ3a1vEnytQ6GNQ5gs9lLetIEs0gAXTs+A/bOONpQbAIZEn0RCMJNVcvzQCo1kNBoi8jfSvv3HRmP43mBmiS//1dl0ZFD158bE9tW6NAI7xuzBwLGgvWeiVE3fqQ9EhDMnUPaOWYu43RE3GDGxYV+hO3o1zf3qpXrVp8RPAeZOCCGECGqZM5m9PGAHigjlvWEE3IlRKAQIp3KyOzA4JWbINFcvZyh0OhdmLDwmFV8XjfKHZv7QfgXp3LNQpJJpzzSJ2xETjlHIg47+W6c4XrQocs5uLZMhBBJO/iytWXNXCGCyW2y99Tmro2pKeJwViLiMRNZpAEmj0XkF58w5isVdoNpKMiRy3OdOIuEr7OzUt2DRdkSkZJkSGCnTe0xYc/Khpbgc83fTQpETM3cJx8P9Qw9G/yop7/38af1iA2A7gimniyruttLyocXVPcqZJZ2jMj1dxekxdXmR2nKmWioDbMzasVGXp/OdilyqYeOaoUNmOw4e8cG0HOWAulU8xwKlHXoEBfNcp0wbyNVVe3Ttabp6w8L83R6/3tlLqzB1urqWaOjKSzB8EQX5R6X1G/PEWKW0yWP1DCzdoKeu/4vNVRHphYDU0SaOeo7ayP7+e9p5sqBsTBsRGf0yhGxZ0k+19ROLD6vXu2oaJ+5K72yzpnCuwhADuzIAsmd2DVbFWN05YfIVpcX3jBSQq7P9OQLPb3pwZ/sssqrT8XMkxJnM3mQYOzvfNPj63wTsUggNuXNWmBKH0/+V3lCTvH3GW9bt5fIBpEcPM5v0bocDzeghYAUBEEWMW+BYZT9dk2az3hhRxfAiUcN+/4g0AJKPhTPrGBdZYskPam9COlKnnNI2CqyshHxyNFTKvo60myMALvxeX8l8wIl4Ww07S1NwvyM9DlJ1Q2WFBG+EAOZC1v70yR8kVBlkwJOBuy6Xc8yK+UBYUMSU/iMtrOLIPCd3bc5yt0x7ueJS71nXS9LL+CUUUwhRh2RugRy0/vV4hii+PenjVHSsojkl8b1KSIVJ7QAZnEbFblovrDdoHyW03Qzd6eOscClEJqYqeQip/80CgOwPxXtrWgfxRtJlSX9aNiZshvCAb885ZYQvrswR8JIj1w5IflA/d4oNMhFt+TABMHMZkSzYQUPCETWaR4VIuIZZPW7Clwh2uB4sXayjGJXMyjn8fo0qwOSnxnZASBJbJbWNnhhrR9IKqowP7qWjJmn60Sba0vzBoNL6mcxzih00yxfW8craFZHk+FFjDHIuTsvvQmqWvZcL51b1ytAQs1fGCiA6A4pUtCw8PDS3Xe7Je1dtUjEv73dK/IW5/PV734fJ/le+83bOyTdkW/frJYqP+WNFKRHd39FNLJGFziuFfGHZu5Ij5/o4ZLElKl0P8evLO+to4J9n2mnTnyf6eB/6wi2O1McaRdD2H2iREoNgiiDaSR5JtaNs2aSiX5YlMxjXnNjZM8IT6nchegqbQFGjL8h7WFdEVpYjxBkruwStreWjcW8NIatObXEMVYkD61kRfyDx6rVj6hax30OIAkVvZEWSFBcBckWtAjSFs30sYprsK4RJURU4T0PWh8viThbLW3BHxTNmsEYO1TpYM4iYQZJIukSAP0CIckZ4pwkzsEP58zMjk2jKwD/PC6R4KYG4UTttvpU//BiklMCW8bMJE0SKeKco1RCqnOozIBcTVCfVFZToiSfLyOwT/208nnif2JVtsZPzVKSYwWLSOlcGNXef/aFTbF5NcTARHNb9w0dDeu5y1p6/odAmv6TWTGLq3owqdEeV+/KsOFpbB5GpLlzzsKI6+EMgo3opQuj+Mypgn8L2ElqkedGMmnMnNYFLurkv9N2/HfOilQ2PRbpkvlqSUF/wr54kBHHPFBRk3EjvgwqTdI0E5QbQbNyUa9MaT4O4oG7FlPQ3IxGNMcGYOWXYSDmCGF2lKcZfNFlnoDboKP9nku2mUuYazmnBSOzDtTW9JGwUhIgGZTtRLRv5MeQsrK8ro8v6fEz2Az4jchBSBwiEebi2Jwv2WFQ+vYwycS17L7HCavTl2CURy4et2M/zumYxOb41fIuWFIr6zDrFBISn4Z4kkKBziXE6oMZa/gYJdUzG69P9Ns1IUH+Tj8nO6jgIHGWKzLM5N1HFEowTEhoq4N4S1RQO8IPlT5ObVRL0yAlpM9+8PTJk76h5kwAKwpY23zxolqMwRHtos6qmzY9dnKrRb0X8z84wjmqyrs4gjyl4nckMk0UlMaXaDJs8Wp23mMuEEdIP8yqN7nCu3Yv2OGrssPhMJO+xIatis0n/rPvy57+/6T/v+i85337wUBvz1Cv56Z6/+BuT2+n/9EDd8BU+BXuYpWxa7OgZ4N9D2gK+78a/MWDew8ePnzYfrehBb+X1CQ6x2yh0zragLKmJ6OvtDH4f9Hl7+q61/mwu6GJjg7N8UagBbiZhX+6+SxdFauN5OHbRoWIsTxKNFLth/CYcRZ0wU2O1oLX2n8Mftj7uO+PA6TK/O59rcPb3lxw3m49ik0FxDOMq9g0JK+Il523JYdrSVYLYyezhnF0k+W6tszYFKp+cdShAxZt5tZIbwe1tFNIoLEB6kiBMjOUe/gmPj2zDY9tSVVX36tf5bHgMs1tw9VjBP5L4zDfEDVp1X4YK2nAVI+oGD/AlRhrG7XSnJXbdEQLM+286H1bIcojmEoByp8TIZc4LOR/xCLqiGpmeVo/mPu7Qo5IYLRUtDNY0lAOG4HEZbEEFjtiNHNX5mZRwd4HSvCuzBw6Hm+Sa2xZxuOIOh0vX+p0u2NjAm0NPDsaKrGO1SRPbSZAT/wwC1CqH8ZS+AzYAAlIMGdCeviivhOUb4i5lQpwa4TRllIC3O2bkNU/FSU3rEmapTjTxKSFcD9WYRtdZ7yDWPbhocGD1wlP78OeoZ63/6h1dbV763xVTEX1M/vZH/s/+7qv33GISh8ZOaECZiedGEM1OAUnlprk4uPi48vWSGDcytQj05kTiXzug3fVWEVOdKfXNt1j1vNlpOGQpBFfU3LFyAFtRGOrLOXHXTmmMuYDM7H3+izJ38CSOPDDVV5CWASzJHVwcOCFiIMfbS6oE8u7hEMnHD4EGwCoTFP8SIJnX8FAnJBZaxv5DsrH3WFXk7CDFxKkv5FqCEvnoTu1KbGigTLTzQ5xlrQAWcomqXvWdstIDQreWe6Xa/wGV8pCe7sriABdsumOPR5whs//ZwN5B9u/26E5nJC0KYcLqhHVc8zcxF/sdA0DaobfuGOkFL3ajNOZNBYD+vVz+gXe6stzWkXi8z+bZ8ge+WF81Bm5s7cUF3H4h03ibuympjhE3dxzFHiZPTh8gOF06GR7NDcT0CT+WK42xQR+jPwr2s+ZCUqUt6m+kHo7De7pwNBAT9/Q4Gf9PX2dnlcrtmzNFae7wji2t4Ht/4vJJpGv0NE3F6qVeRefoFVyVyZwE/G6quWQcs3h1cqHAfSHOe0l8u4Uhfl7VBw9FJdHKiEMSoVJO+A1RLK3yrW1c4khaI7qT2gAeA4VbPjoV1F98TTIeZSTJ0ELHPp4aB1OO1EKCHjL7kNb3izDfg/sxPyyhSCDIhvhExEP/W/NjjsnmdYjFcfR7bZr2awvS2icdAyE4se5zl031/G7uI6QfACauOg9aTak3wjVp+n5WTzEYRHClNzT9PqMwqe5mR4jMjKiEwMfQEOirc6MgjYjBCVG1WowTKFoDdFuvmTLkTz05kLjh292ADxwLSwdgHqRIr0zUDdOSbgkI7bUHyOSwZbVmKRCu5uAvMnDwL4O7ZrP50lyrZL65QDA/5AZ+6lJsLNeHNFtnt51Wps+0MMlwa1xCJmq7JE9ta6XbVWD1N4MTRTs0KlleP0FN2J3zVi6hqedTlN8zWb3QSUnZHZU35iEPHZ50/iIOIms6CgdWUTAz45XS+citPyMOHixeqgYK1QrOcbccXJlQ0waQiVerEnfP1GkkIfgeIsQPcr4HIiAD205B7KjWthH1hPxIbbbGzsVx1J/WKhehmwJUd0P49TiihWMIpNpbaMFfGtzoZs+3nYlCtZzCYb++aFDYsVNTcQpeSgANebMPD14M7l4c0GaR80yjr9mCKdj3kfDTSVvcsbQje1+w6rHS6XnwkZ00w7d4Ex2JdlvBIieSxnFeo0l1nqJUNGSQmxF+O6ksLj6PeFZ0GDIiec2x70wDpALgMwxJi+KHjORkZo5TicVNh5XbZAbsG5Mxd3bCqDGpWmPWZ7laIxjTsTRkxf0CIqizldkAvXwPPUBTnKX0Or21sAHKXK0azvXd3NZHyeirIhFWCH3cuAf0SZkh4JEaSgOxrfKHq8XYx3ZUa7gs6S1E9bncbhpvKQjGfEcTRQgxvhwvD559GqShPndhfiDxR1M35heqJRtphrw40iY+44ZPodJibkvguYZZYEW8e8fypm8fSg5DUCKgek59EDqfvEm66rn6atQnBueKIGjNAqn1nAEj2YVbJI4mI1w2JjNe6rlKPBpZ6QKWhA+lMNCrZS35hcAf7e4US0vyGN6aMI4zULApsfkj76Wdh5TyObBK3P2uZ4fMxAqy4+t70oNGzxGRI5kJ8f+YuQm4H/hvomJQ1JeiZ6h0hbmPNbUYZxn+/ti0Vg/lBWC6MleWlVOSmIKinlEIjyfkDI4ssMl5F7AjRqjogUIgR9QaPY/4st/tftebETu5tX2d/fzk2pZuYNtElqXYVw9f/k2BJyzw04wz5VTMIVQc+JsdK5VmSnxpOiTYTGzs8yGW8UjyoaLYWlZ8l/1q4r5fBWnV5wVNL3ir2gXQZBjOCQyiOGyVWgEQ31HzEyWyIzW2k5H+MPez4GmrZQh9mLDV+0Oy4DOU2L4tkBTzGqvoLEB+VSc6yq0NX2l5yraW7Tc8SIH89jQ1hICSSK/lR+l5SZNypEj0Qi1UFtfkschzUHn20h3Ih/CDJ/5Oj2orxQ+a/d6pHpeF324wodqaQuMMLMq3QDNdb/1+ZynWklARllkjPHNHemIpJqo4I2zZfMqYRzEauvD8NvmJ4x8sBZYtQ43pL90PrB6ilkIZS7mANjEP0tOcXMuWs6rFr+roMPBME78gJVMZBCVojYAiOaT1BdXaJWbivFtXLssnkSyucufaUtmE1e02yGWcessdSUUhIoLn056ICh19ahYdPT3jl+ORwhTcPYUAge3VwdZFc2HOw9D3PWyaEHWmVKKFOzqSOOQ5GEbl08AdyRKAPBG81ccYrNhnaUcyFmcHQZOIa4jSo17QiB6qXIiKqjJNT3ar4h1fazJgUIm3twVH1ro80hXnhqRbJhj0I9qAdUqAdzroCNwxOjcinUV8RCtMPcuHQLRnBXNLaHeEJSNaEU/itTBeYTgQYoUgcvF0ORWFUrxshSoKTHQEQCxRQAXu+/Uf4PVIXxBqg0aVIg5SihGtcJ8iUVFrJXAqFlrJHXPvC6z7mzr0Hzd/noQo0Rlss6mIEL8Xn0lAa+yy8wiog7iJ9JHrpKwybzsaLkVVlKuioPdoPaB1IHi3dCEY2aeLTzFHdUBDtRr6IYre5xGwZH0gVI9IvQu0OJGXx2e+RMpiv5foMCv5/HTBz1DfU/7Bz03ZGWXrYhnoFqYJhFUHSAVRirtfv744Wf/47P+vi++HGr7U+/nX7u8LJxh6PPWcwzbueha7hSg1iMVvxvvffrcKO4bhTWSI/IS+gFoTJE94TRenfQgnnj0UArNKOtpYkXzdfGkkL5LYubPMvMpixjKMJ4qAVjPLtcCAWC6kRCbWAGBFGvVzyesLngqZ9M0kMHNOF0x1rgEENuZEPfFt7kMmpcnRmZLuTSXkdOh0g9ZcQRJk82YggUXsQ8S+QcnSol2lFDYRnrqSNncEfEqQME8msH5Lc7QAlv5bYBWkPq5MOo+GA1IV4imUsGGcLZKa0zXjWSqepVFP1bEfil8hQFGpWpMczFXo+pcSc6BG9vCwVdqOHIkuaUmXXxJzUFhAliUMgBWCOpUjmQORElSC3LibBwmasRcrGdnUE+kLdCQeSetSlQu2jKNE6yJ9iZN1mUzeZesDlFOm33JMm07tUxlHW626FqElt/f1n6YvXJl8zO27Cg0HT6e7gHbKSgqUUal/gfT9K/mu3ffizBCb+f9znuaUBsJrNaPkg7bfH2q265JYiF6FVhQZQ2F3tKZrZNjXrza3LER3rdGbiZy+ySRu+MecrLqSjQvtR1h2xwitXv/OG+jXlCvbHKZPjdPd4RqwdBDk56rGCdZqZmnpBrJKZWySjQ2RKIZ5TQiGBeLN+V1lJoeZRDVlcSP3iQMXcAU8Uou0qlusvJ5FNblHonN2TocqZbnVPOLi8gBXph1SwJ2q4xMW8uO6YVhVI8qRdUdQCWUO2YPqsVJBOptoPaxjgxQSd1lJFfw82ISUj8XrdXe//XvNGPqAMLx/G5D6uFQ7+BQX/8XDx7Vw+crKIz8fK4WWCE91Lo4aT6l9RVhUeyykjwxUI/itFouf5cbegVmOz/Dnjl1RfkBrq25tqVXZpDOK/EzbLRVvf/t7z5yLFWFhHm1iQhcI4HSWh4jP6WHR1BsNIdKRXVz0TmK+wjRtgIZa3qJSEEtPW8elSQMqjmBbAHbWmvY14qQxUHIJEbbHUXuMEnQaxcjBTDLfIXkRvqVtmktOF2bX5eLgOcMneD+8aw+9gKy7GgUhvCjI7YqThlLV7T0XMv60Jg/l9QefOVNB1qykqhNrZAmUxvnLMD0AsZbQA6fEx2Jz3b+EeftpQWEQB4X/zUk44k4PDakGBJrZVqlQCnUGqpw9YbgdLAYkZBxVmHnUtmANiAIYtFVsJsiOx574zQiEv1c+uVXqBbGTKhanHDba1hk5N1HM2CcltD5lhsk6rZN56Q0EeNKuAkeKK2LRLd0dkkSi0MXuQFiqMT/zWwWCTZMtpvwxh046T5iECoXZQiQ6MRq0QhjpjB1UYe0oTSnI4SQnM+V6PXjoJE5lz5B284tSM/0rXEu4RdGRLTLr4LE6XxRwDdVNh2jhES4lvGMHltFuZrFYwRuxW2oKzN7bC6WibCZwTMzdaoXuAzN7Li+taVSsNHMBbAPDBJ+ghnkvG8Busk4SpmpEzttj8FajfXt2sG4BFQj33yS9t2hcu7V0b0yW3pizImw92CAiyvg4pt7tncP2S8gf9Et2BuP15DhDBhS0GRVYONgUx8poba0HewmL5TANLwTMdzt3be/z9QWUpCvBGj7at7Ix9F7Gw/OvrXLfxvQGxxkTqqawMB11ned2BBolmoHw4IFxqgkB+ZKFoBpRPR35zh1/bm+navPL6otTY9IbSiUfVoarhZIMjlFFwp7dKs9xVx0CeoArQZ9XbqW9ozVsiDs1tsTokR0z8zOAf0yfI33RlDPXpWBcgiW8KXqVdzpH01OreSqRAShdrxYC4yYI5swU3IILZgvrzH0iNChmdpX/nG6D4aJ6zXzehVOodALEqm4CNWWePOcwkRZhLEmkdUIqISdF3h1OYowaEaGVb1EkZ5Y4vsMqixmkoLIh+bG87SUABjWDzet5LE9Rxs5TpZl/AygKQbPuI/ASgD+8O4i7JuI9d+1pwHwmpkCCmfF0E/gj5btEkuYpSWUpTUOYtJDfD5KOTOIysC0Wy1Sm2jfB8+l2pNYCuzjkwnp5SPrcELfeI4NWDqF9uXeAEZgRo6PlPvCTUcnxmm2frr0fAmCNW3l6aAcUjnDViJhA83xNkMDe0hXqO1PynRaiWNnLE3XBhI/OjBL1y7dFYIaIFUlKV5YCUnd4ub1GBsBFDxPX6Ik98iu4EkJk4afnLS5tXMFG7G2rE9MGechAMPpxwseAFUvhvGtFtzyiPnFBnggxnQdrAv2P2Z30aQXbqRAR3Cf3NIEsc+RiuzgNuv6olpZRRYJg6pb0TxJpDddUVwgVBLzUGWIW7LWn0MxWU/QMElEh2zGlMtaizWQKa5P4eYcwlzZv0TU47XrloMp+hCvAKFe6pUIL4TfJz5GcqQi/tFh9vo2SgEtd9uFvTBjk0x/JG5dnlhra00BaKgOqHLw3I1XJEY6rzUj6zDYHA0r3Y2lKkjU4c16jqJb0PRpDc9yxxm1dJQjkUAQkOfEYOuIKZ+fElcHGDfJuzPXxgqy4ozzXZSpOwsBB/08AshHO81RbIeaz+9hjFN/pyYzJuZHDcHwDoimcTgJKbW1XeqtBpT3qphytbZem98TpADg40QCvE8OlS8vEJGBgKpdE8OYqAWv6X59J40qJYkpmnx0XqGD83II2AqQec9lFzk1bBDc3cEphSxwiUTWXHDQqKaqNfBQaUfqoQK8Qy9tGlW/2ZkclwRyFoPoP/YClqHFDaBd58JgKJO7qClUyeH4KIE1IW+z8gUUFHg+YZ1d0IO1pSkwKhJ2FzeM1UkMPLqMhCL+Sa0CNVgYhmC2ESRZ1pgYMzfLZnG7Wl5oAAOVQyf2IltosOspxUR4MIgKFzMeG3KBGybVn0483swoWDdWGdd5F9CYSBHlvSBiOHqWjIHsn61Sh1QOHZAMOptaACmCJ4qVsh69eAGcST4ctBLuXU9rgAq+7VJyi6t48KGVzGc7E0VAiVfHzdIcni8EVN24NKkbSPmnGUpumivX5v6KZGERa5ZqdJUcapIeR0ilAGAZM0N1CxfL/e4C9X+P54XLqRJ465Okv8pdejbLd5EESYqMyE+AzM5Pud6Vllts2Hyi29bGcG1hXnANUNV2KSUiuJTwMxaLpCTh3/C5ioTdyqizKvT84Ref/Q+3dVNZE6wKaVRFsSkwg2bI7uwpnU/SC9kTr2oFEr+2ri/dFQOb0omnhD/y4SQpk88niObaJEdiMwYGzBbZKGBAAlNGbNgJzj+wIkXaw4zIn6J9RiIKvZ8uKvim1u8uaAvhpLWhDoGAJEgeIqokHgPjjIRS5xkpWIxbFcxIF/3/3QVcfdHsD5Gtbq9HKhx3N173+b2t8oX2rbmyJS/i4gWzpEmTygifD9B76YBOXFv5oJRYBgwdD9As5qulDVw5vdQPg8TS2Y+GHaWCbIZfWGdJrb3zTRpNR+ebCAOYzyGnb2asNl1EWEgX/3aX6CuxdcmOBApKbqk2R+LOqJ7OITdXIpmrpXMPncLXZ5KkXl3k4NJkjxXYXVe3Uq14w7CNayRklvaN0mZthsHPBClZaDsH1m4kapmSXpmRMuYcG8QmDWXDY/bVtO1LgMIYsk06gi0hKB+s8PNLVmesVAX6CJ+RBogH0MLtEilzemhCarGTDgPOsE0Uqh553vP5N4ODnz3o6f/maX+jM4BDM+REdTEChDJ1uJAWYkKcVJy7YCy4HRj/vRKLOsePC2jV8zUgbzlC2V6JMachO0mgfFMJe7uaV6nDIo+KL9m6zuqxWXsuGvGgBfdZAGjdC07T8ZuPPL/7yPPLf//IY5GCkY95xBPsEeKtTHlsYkScl82yYeuzxULN13X/niIz8JHM54XMgBMJ5j7Hbso28hBNQF1sOrfyBhv4WfYX5t5Vl8AOkRZcdRGhHRtNjTbG0poeXkWd2umrn+H3UDv4OANLgexjolHmVdAsRYVs62GScLeZckk9QHuP2/Or0MJ55WIRInrVwoIChfK4i03RFAH7gQlfPbO+VYpk42jLS9fnwblOdrUOr6eec14bjwEzipgKd8eZHLUGlSljbcO6ngRFMrbKoIbcTQ/wLzZnPdXyKn1rLh3axulzS5lejoF2eWLNtRfEEWyynQQIh3W9bKRAt8D4Zy/tiWA4fTNyiaJ7E1m9nFS1tRhgXxyyAqGBOJDRiKAQELGuwFK8jJoRgHqEVToQwOE9kLibiU5h/1zbUGDC+U1WPu4uaeWUzlXyZSgOsGd7MoU4Ye75Hg1l0zDbJM6OT+qFoOaVC3e8cnH63L547x5Ky/H50L47Ytx70ixoUqZOiB+/LhVGvDftc+g7fFy+z3TdVaIMiWoBqTlu2zIBroYEPS5tCuLLzjvaVtAAElN6YUQgnnc4CSUOgPl4UqLaVF4EVGEOk9STh00cmENF0om5IprDrnHLR+NV0r7jocCZb4xZULUEVRFBKSmIwibcLJQAVTPMJcDaxbygrLhK0dF+MdO7dvQQR/UwfCLvLJBjBUorZWZdxeNg2uX3tkqfrGCa1eLmsBUkF+T9Vi5u4+Q/OqjusoikwSI/s5y0neH1jDLGrlckzc4oud/e0JgIrHDrppB6KKDDZmnUzAWAQsOB3k4KuXLGFnMqn+2ltAnOGIRWJWVzxEGsiml1YXJG3cK28jyy/IwX/3LwgUasAjnFoZNa5kDlSHMkiUP9pfMSLa+11uH0JMCUyIU1WkAtXwniLF+K087IZ81ECZVq7IgXoWxIcHCiQhno3lwMAjaUC02pmAwm97LCzbkvZjUnDBRliW2SyydeEQVUE3aFXL+iRo6KgbcbghDNDAx9PClRc5gyn5dNQyQ0bI07basiS4JWKUOTuFF41TkgFHFCY/OuUkJMIDmsA4Yy+53Yvc4s2Ok3PyNUuqOrs9GJw/YJwRy1RxxcRySQ/x5uFChOqbCgvff7Dz977/f/D+OH5FHJSUogMbY5w/HwYXMDKwsGnarLURwjVZSEdDhdgBN2DpfIZEUYi+Ds4JAzRhtoTSHPtiBZlNclre1wjYhYyLSHSSm7ocXVqXC7FTIc3RLaUpX7lB2C9R+7vt9CzhrexP5dcUDu/25kQJRLgt5FSVAFyqxKKKYc5A7pWl2OVaIPbSUjdyY/uumg0vnkekN5ToHEA47J5ZWxSHQ1jBwZoAl0aMbxjlPWzVheN4sVJenyrtRY5/BD55CkGNrTuwmjROpnhoEFEbSGV5aKXLAz4i73ievRNSNQMnNrHrMcMXdgOiYFDDiZMB8vLeOUx1ZVJMwl65ozLmPgdcA4LcmUANOcC8eJTqSMC5MCP0+N1ZZWjZMoqttwF/V4tFq6IHWB+GT1Okc3NFepdVJV7ZTtCnQ+965ACXt66VuaWGog2iwWjeVR/OBvVcXRpe6qHZ7Bj9drgMoSop2G/Uaz1e1FtbMirzhg6KWGKm5t12qBVRqN9rYYVNhu0tlYC9WNi0qkFuoHm2i0Hxa30dm5cy6xxc7UrZNqaUzC+bDL5ncB5kM9HL3WtybN4rYRCaiRpCbVyJzyvzI4xPuslcwDYiFRFIbZhBZlzaf0oy0Ym66XSAMmMvK3wERzdOiH7Jl9sJiy1IIHteC4HDLZxA34owCoXV5X2Ux0imgXT0zrRzNiR6RFq7en1HRlec8ykYOIZIX32RsVJo2bBOs3PXfp/27AQPGrzYRCCjeC53p0Q0RKks7pBhzPwL6xNAKFhfZrPIi6PEcluzbQBJFt6TnDF3HhriMFQwLoiXCqoRyVtZYmpdKIjZO00GymYr0GqiT3cbwNCcHCQ5Ty9RbH2m9lELnFmW1Cpm7qgbacmJAgCZogJ9T+h9krTcoge+QVYlypUzw7b/GHBUZMqpUmISgvbhi5a6ThLY2y6Yd239U8ie/0G+ctolgVB8hBymdkSxWF5arv7VYu6ATTuwUFqpaeJ6GdU+O4xDH3QPBzjOgW/fq6DAEwau6eIjyH47waES+9ghImFn9VoJf0V4/YsT0iFniMhWGApsfZ8OG7CyLHZbCIptIYsGmkRoOULX7NqBLUopXeQJZ3cpogMa9d6oUCuPP6MqnURvoS+WHRVeibR8CtRHZsq49RdiT3/+qyNh+ycc8idUfO6iWRLSSJpRKwCLOxwBrbtUYCDuSeQs7kqGN6E332VEslaLs2r1flmFFodgsRzahs6q4HKrEstLfkXBjRTZODkM3hnL4blJAB7E8+LrWlZfgkVkFwgPY7HeSy0M3aIWUWhX6oQmSzhzZQMSMXiP3EGJ+iCbMqFZeUnjwhbQpJYC/RIBojC5ONib+TcjmsCcCudTEpvI32i/2jWB0aDKtzx9rHnn/RbAOrsmZKLunFrhBDKcHl7DKhcerwR6b1mMp60pPzRI6aBYdzOUk670LIQzk5YgZMWRskEP1gGzVZLy4YTy5DDN3aCCJHipGa9WKGC8WlEPxQyei7I/TfdxeAty/s8cCDvrv1pHQBrnFVjDOLZwgdunFgJEA+dAT3TQSRTaDNrL/xBqsfJ1odEq7lPSRh0ghg/kgkEZc/ETf3LlH2Ij+GlZ8gRWpWMoH0ZFS5ELh2MAko9F4jkqATIOFLr0tXfA5dqRamSYdTgiUSK2bGaL4lLJsPj+x+3uV8V2OFbxXhIlKiHh+nkTMhWcBXTgJtxj7YCIisAqU5y8UjYFrVwog1GgHzILXwChBJyA1h5J96yTecBiYQeqwI4BY2VDutcqn0htcwrZbxu5V4CYq1/b6CC14U15e8FPIYwjOoH8UD/TDKl1IMnStVWHJzRGjUMZJkSmgIy9S7PWA8c5JCU8Rhlq1/L164c16wsXiN6hI4DvBpATvLZdvHTpStBN6IIteINxveVvrFagFWCG5I2mWDgIc3PM3yc2LXRoSBNscDenjPAQ77IbL59t1ODYX6IjFimwu7gKmlhqrIFQ4aSwE74yCuj9H6jJuRPXNhjJ5Xvko1iCZGP21vQdYaSCmXvSgZnviqJJUAw1e6kPzutXnrBJKLC6MU4XRc8yGKEdngM2Ez+JwouaNRAKA5fEa3eVCsm6ZrOAd1QB6lT+LbhXJLP8ydQ03YOCHGAhEYiSmX4GsMMA7bgJwZRunVr0NGmtq+ZGDSGOPYTiFTkhN0a8RqkhPw1QQyUDCzy6g3z3SUhlYtQX3DGyspqdAp7QBwjLSt44hxDA+p4qp0Z/CA4bgQfIIa2iRoyibH+1LFWvAabsHgNBIZk3mm36Tw6eURDCe0RU+A3XFiKdwpSClOySSrTUOTHyuKMxk7mnRd4X4CLlpEHqtBq3x4qjLSmlX3kzMsktmkxa2aAAG0kb54hK6IKawOmKVEL1LG+JDqi7vqzM6OQQHmhkkf1FzaCY5IZhWS4cmMOI050u60tnBeLQGRq17CiYZevZ5j11pe4MywSjNjbqxUyKYvxngk3FFBhUZZYKUABOvKE4y4rEM5Be/gj95ISze4btBMTCgMig0fRt0aU4RNZLtVLqhNjUOziUfMXWS3Q0gsTsNGdjjCMLlQAhwl/r9XNpc0mT+DzmV5lhcz+Fo8xEvKu4u6MoEGvK+ODIwdMdGxyZd7JNYh5Y/DcTwtGXF+ANLicM4MHop5xw48+fvwecw5XDUmoPcWU+Crdq9g/m6g+S6rBW3z8DksYYyXZ+Tj9NmNkQcVfi1Ag4LTqhxADsHquBiNOPrcBZ1GT3FxXtGQpUQvbUTO8UJkb20hiQAl9p5bp6eko0CgP1k208diOuPKw2lSj8y9awQcpo/FG9sNj6sEwnAuZzwKp/x1WaooGYlVrh4RFlhjc75EmhICzo+z8hRkt0C8trGCpHBakpERUuuVOdXXVY/olvGoIqzRALaN4ApwZVVkQOSac1eJT7RTwxZIHlv5TH0jvKX5fJw+I1wg/hwBeEuTtZlxF+adKuS9aG2RlLOH2GN/F2dStPtJBPvqCRKqi3lz7QWxL+SElldrXExFUMUgA+bmEKO9d13be0EqWPVyTgF53PBHqE5k9OMC6GQhz6u9hcCLRpha1Wt3f9nKwKmibPAVRbZZSjd1qMlh9Oi5JXN/RQ4HNldkg6iTEb4WIQdx0fEZuKdIu5q1yZyiDuKRcJc7kWY4cfwFYOuSc2biEFZahoWQhqXCIr3Hvpl38E6wygItvB/xGTjojcglIvsFe44k+eQstgwtJMefesRwpueIDiNSaBwZ5ZunLhpd7zXS1LeDr5+i0E0U5i0FmIHEkkQElbXKyZvJ9/+9sr/eQFYgOvPiiCXFSJ/r0Wyr7zcfwb6/FkC1osV4KyIoOoHfuRvUExMwgkxPCcAut7l3qXl/85EmDuBqeVIPldoRpLgdRKByeI665tV++e8fgcDbJIx4QTcrKbYBVGIljWJefGOAgQrFJQZR+z8+1qQEJuJOSkUiGq8nzndC4NGcsy/F9owA8m2I8zGJpQO+FpBITgCWx2YluBCl7RF7r+o+MXapFc9DSmg2flAVLXbeLhDTtfldY/gFMS9MDjUFsSiM6MvDuVd0T0ohGomYsTTi0mxFli+uICNkYxnVFSLjQJdw6hJS/9nMpV+eggZvzsLBW0ha5yeuYtyb2LqsYnGVR4YekNJ2cyu4OLdSL7IHUa6St1IxdQcNqjSFgl1XUXpM3eSkYahitjwMvshfuUaycbQqrjDgpdVrzRySbohQ8N2guYDUitrzORWKnI87YbR2MDEH00Li5HBauVILbqk3XUXFYAqdsHRmLJ7JdSt2jsosV1HqeC273yxZEiza2j4q3bmYplyAxsFbR7aRbCCRAt1n1avd9CAaiXUEQHBChLBlc/nEOF02husBUdb8gn5ZAp7BddlcfmFdjCDWAnspFDcm0wqWfXEfVpWrecQDSqZRPomy6/MppPT5NOMFSpf6On/30XcXfpGilQ4SX8VpjSjARytxoSEUlLWyHeA3TFaEF4t9hyax1ed9UxPw5mohbR0FAVbtikPVx45r6Qm8mTe1a6pq60tIMxlHh6zTFU4jVeAb0nuhiqirex5iybDpODV3AVFJl5HSZwpNzwcvHqkipGth23GyVm0a5dJupizXpmnr5YiD0hKiklVk2COKtrWzoU9NcYY8TXMwb0QzOKMkKtItCDID2DKrxDQplRxJqJOwWl9t6/mVWjbgEeVCnyzrqQKN3KzseYzgFG12FDorpDy1y2t6MfK7Vk7MWKK2dOqh80uKCnKtDiLiJXKGgI1RKZnZsMc4OibO7QGw/ek6vRUhAgh4o8NbvAR14WE2V2Jkv4HEISxyHI5BPXxRDxNRU3pXMzJbQgWQ3bC5X9s60qdiH3xYJwLE6czpc2lRxDWccZLMijukJLd7vR6o3fzF103fjLNps7wHTSVNJC3VTg8DOvz5HElLxDKNWMSHKjMK7ZvxTDhwVFkssWaJFWN2Hk4ZhAq2e/Gvz++1Qwxfj3d0w+cj/vTQrsRxqDIouQW2sKDsoBMfRMtOIhdbfcYuUGV2/kpKueojyRaZO79fogqA9DB5Tv9JWLq4d8JjSHMHSzoq17bOYFAvXTQrWCIiuRASKVF1uTjD0BBRs+jAlbqjS1Vq/p+eDjx++PaTnq/bvu7/op6UGJGsaj1KYuSKuOkF58isTDolwkkZVrnrXHcRpJUOULFgrqxDrOYOSCIEQ8A0OjCcyHFl7QbkQMXY3TcSUzYQ4sw1AoRSccXuGOPdfD5LdxixTT3RnKF0O6bRASNGBuCN7AGIbfaqtpDCRSQdTtqlCZnXI3hsYxcCfm7BGAk1WlGlHh4JQ6clCbAA556/IgWzhrDmCdQMQRmIhVnj7JT4nMeKFRzzswfm87VtM7+ESPKlfQ+euZzRp3dhXq8tzVuHO+jTzpSxnHHqzBJdNLMFVKGd3pZfcf5PAcxrbpY9cokUOGt/un78jEUkaYChLoZrjMxIqwnqJwl1zHSql2vVIlivFb3QQ4ceY/m5XjnywLEYrXj0uVMEQ5UAhIFkr8trpLPxlmXUhOUlfW+M/nNcQZJTibSe6Aua6xbzeMU8OvGYI2Fq9TZrf2m+Pl8xlhdxwZwgFeiU2kdV1dp0Ftckc65Fv6wQZ8cFi0SZymSLWRqnoXAzpDsljvSdsRYrcWmcrPFNnLZHN+WtmSjfNB028ukWY/7UvKrIu3J4OQpxpE5uszhQ1IPnLZKAwxcKceOgpI9t4T68v8i9hikMTQ9XSGi4LQmrEqfWoo9njflzXCMtEoalAxrdekI/3rstGT1HCObDfAs1EBuMa+65jBO2pMrKv1ytXmeaKyApoY8v+YYl/UAIiS0pstubFBNUjS+dV8sFkq0EMgo5gkWWokqnyLOaHTcjl1iE+V3k3q4k3Hl2uG7jZvAOCyNX9viFyu1LL0hCrrFHe26XNEEwdlSDDqIG79pyXQu9ClnBOQnlRkmtUEkGgHQvLK2TttgJQn4bJPYMkOTW2AlpWM69JnEASRps6fLjxuYcsRuaWBqEwtIaALuT6ex/lVFRzpgJo4/lYj3nwIrk22mELa2+tq43Pa3ets43b/9XZdHcDRiLEZ+Xf2pv89JPPvqXf0rG6Vd/N//UQfd7+Fn8RFo5KihArYa5wjiH3Z16QuokRsHkO04LRL3t6qTneYCtXdy8v83/pqCyms+vO2mRb7+edaqz7a7ycIxUZD49EkQgxj4VMWPuwqRpLOahGkevcbXb2yphUkZsTQ8HWC2yjYCK1xFpDDS9f91dIN2cNiio7yuDG5gs2+8ioeFf/th2T+JvG7Y5/J4riTrwHB8QlVDieo0DP0cqc7VQkV1P/5JAIvZ0++YJkJrDNM16B1IWbHkiZpbCANbgmMVqoUSH/7sLeDcDAfi2Ky/0+KwijIyrUC8w9Kqx2ah2L6x8kPNu5/RcxDgNSsEO3MmUs1pBmiy12Q2bj+ROgB9Dan1Rxof1MJdvjCGHjISTSqJaTMhIVMbw0rI0iLCPq5AeP0HONS96tUB0L0j7yZlkatZYvhCDr75YlHBh63THKKZU4LNahuaM2JeQ0yWiWDaX2la0rvVtlWOHBW+um/qTS1YvFKpXq2hkYp5tNhOI8QAfE18hXR0vtUoaE2knHCRrTBYA5DmyZ1YWBKHAmCvTZ52ElHiUrtzztUKJYEyeailES2gcbJBQQFyhFhy31lW8ZG1upVqOA9MyQir5lFSu4fJoMfFoyJW7nW/C78P3mJEzUoZImIVDnh5JXIgqVMvsk1ogCNIypFZf95sehK9NTZlbB1C16rnJnFusaqV1e0lBFueIh9a2Wkp4ZJk8Uk6XmU8qVi0+F0ct4qLpeeqUe4JVXdJqZYwkB9qIKvg7GqiW4vDp8aNydJr2VMwxV7J3kMJiJJWGaYOxNEzbRy8MS7IXkoOTeWMigsz77BTkqtU4B6lPTRN9E2TqhkRLxT+mSWUaIQkJ5d7XD/XYKlTwZEWfmhG92VzJgblvncBmsrKIU3eatabwWuAoJA6lO3BMH8whq64ASGWnO1AoTnes9QkpDm2Gx8zEOJHndu+b0keF+uB7k8F3AUfgYw07dpca++BDZ6Nm3cExiuvw0NiEjNhfYUJ24evX01CACQqzr8jfLHabuYAxN133MUjlGbGLMnHPjmM5SNwNhWwQhqJdBXZzh1Ogm9M56i9uFPzdPWDcBwfwgfgObf3pK5OEYsQ/OfasMEpH6Rfb1asdhIdBaT/7WyBmv8kd2vy3QNyJD3N6QGTALM2RnKB9/H//WnP6ox8dGccnqMa4soJ5j16joJR4vZR2wuXHqFMju6wzRaUCGZtH1iAUcoySO8BSdCyPkBuPtO2BGlNAwgkirDnESTwTRBwctcdRGgFMVI54lLG7WioRy3EgsYzFgLlyAFh8rnYpZ9pjlypKITPtukwCP0n/tKUl4c8opxkNM8pTtnNgY1+n8hxYEW9KqExF1FaRUy9GKdozYliXwyUlUhSTZK+VLShxTSW7nHGYumLtRACyKC0WF6TMMRwCi7uSEoaJYEgYhIpdrbBdWWxt7pcKfrPG5Smjyo4ODiwx6PE14HJFpmHRdnXNLK2YB5fKi3CQJjGdJtZ2T1Hr4muEDDCWJnm9li6ZwxGPoITABnmxrvwI+sGZNXxMmpxkragaWhy0jV+vJlTmIqeDYoquc6gEXlzXw3vNTXpcA3wFHcnCHmmOKikOdKi8RbMmxgM5qw1k0Cxdm9drRn4KhioGKzGvV2sny4qswy8aPreIMuanSBsF1Zf2x5LKaba+ayYiZnlVjz8XEJM6ZgYOFXHI45IxGtYvy9Q5NH+Sp/+UYo7QP0lUW9siYRkQeVMjKp65OE1qj69eWmOBdvEm8nfsarFcX8LH+IEcvKzwd0jLH4sJCk+z25WNnklFW9lS6aF5N8P7nNGSjOmVdQMeRgaJp0uCZIygd3Ze2gn8vDnFHwNt96gkXkqPeBs9IrgIAqiR2JLcPHkpvYpeqjJbSYwhDhKDAGDlZ0jDaTgBhQBxCYD4r21Ra/CnRSUaJFunz7FZdyVnGVEr+hbeb9UvYGKWfCezNCpYAqRxW1cREgVJ1TJHDz3uAuO8nTcXGfTmwhmz7cBJb5njI+bIjh3WthPVx0r6yBl7h+DrbM5jV9JoiT0anEuLRYQ98AGRmIdG5u2EqjINRZ12HiqXlUdD1I58nD6S1hhEP8JIwPsi13KhlrxDTjnpvs4WHKOUEV/RcxUkpqSBd/1anFUPPcdOYeOi+OVjtYV5wDMurRqX7CFyNGC22JG0vDHH8DR4yS2t9Y1bPxm8F0PBBJKlza1l6/oSolLjG1wBTNSPyxM9QfxrkauFJqS+MI0dIJXzjHdTmtRPZ82shGnEaLLhJNjcMwOTRmmCdGy4Uc6PkchyVMYNl7PmTFqUcJU+TeKiKowIm/fioQQ1sSx5eU7SIFQ7TmqvTQGwWho0UxHk/SzVI7b+zsideWLH16Q5YRdged8H9IojhNSYkXXSlH2/ouUDbtfSfouv477XK+VTkSJN28Lbeb/dW9s7scKXUKv9v6L2zGhejxVbYKeaOCLhWCBmgBokMDi4sf1X1ukZu7dnaplTuoD0J1QcOIKtMRGCPyWfNOYX6GG/n96KRNnjjA/qNgmq1H4DyszfGa34u2Q+UZRabRibZdLSPb82VsPGGjuiw+f01dyZI5mQg1UTtedz1dIF9kYSsqLkm9PGp73R0trpffN/AaL+NuykHJYlrxJsqzr4D+SHmZuQ87fe+OudN/7yxlf3tVufP+t7/PDWHW2IPjckjsI0lp27deeNL4eePL7/0jB/5OAAyB9WHehlRmURsbMbAYCjEvmVmA8puyxRwJKUCw0NCsvl3E/P6j8Oft3T77o21PPF//Y/4aNIbgBUketh/qMHN/1PBY27HXT/RkKnsRRAvFcyBeUsskE0URLwEGSSPlJ5CzSDHMprJC60DxHf6h4IW2Sw29LHb6MONQln1HGh3m+TkoCC9rRwpKfBfS6lDUh1SCo90kM/3PM5uqZz/TYjnaf06AqpnxIIh1UdB1oTMozFA5umH40EYFYlfsrHAGhZR4UU1VqpwP5O+ynlqBNV2FaCG1ReBMlQTw5gWB4tSJfcu1xrej2U6Sixx5UmZDHCk6Qa/5jW7FaZbyjLRJOsiyXSlF9PTf55OvKPq8g0OannboXY0ZXdmvHP2rXqKPBaqFkCYN7EdbU0Sz+oMKlAnHRPPTEhBkFUNe/qtGW07aCZ3oU+wMcJsYkqOAnBVnpoQjywqg54MKN04yL9VFHKhAgvsjdeeyCNp1ct91xt74VHYLr89IfN7ZCxPHJM5PV+r2xeeVZPZkjEhtMovKTvTKCyMMmYqVGE2nAUj/j+cNpDFwgBNKIZj/il2R63BM9xPo/nFpF/hMjR2csbBtJXjexH6BgsugyTRKvEhJBJlWSb7E/q8XFjtcxGSQkx2ntRW47/fZ5gLO4DvDMflLBUUZqqxQSHem9rIjBiheWdRICIDMkTcgSkaA06xzt47JiYPOzGIVZPiXOtobI9DBLiu1UhmPaKYBGQBXaiEhglPmhSk/5jE80CC0JoGtQI2ShERrcydMPLnlQXI3nUN/il4iNsaFfMLxXWryo/l4uAfV2WpAUW3EXafn5NvJFtxDOnxszhb3/Ni8JT8st//+h1dm8Suhr7R3nrwuW+OUtikkka10rRBHtY9L3ZIi7sHyKbYvsnGQLe8aNy/Qcfc+Ks3TErt0bCih6AsEVdA6bCdBCZ67mF2vpSS2u7p9Xn97R2dNLfbq+ntcvr5ccl3jo2TPIvERkaPY46S4YksknGlyPZVYtIv1FRiiQeIE8oRuwKWl80q1emallktUGS6fhS++DDpiSXV04TiT+8jGqWAOQ1SuL3Zi2zq1CCoIdc2XBLemyVVFI9flIt5owzRN0iI4hb4JIeMUkQEq9oK1FzQDSXc63I6UOmVvkSHO/Hd9qDgZ5HQ47IMqXycUAzucWfu9lUFokLt0la41Rhht3AxCcigKmZvmpK8PtbIForJVAoe/aAHbMTjvIOBEMrj4zb2jiRlmHWelS4umAyby0buWtYp46GjZNDfWmbZoI2nTQLHCuSI6fPzch8vVmfz+PrdPJjPEZ4H4IOF7XxYItCvJ9pVmpF5zkCDEamq0r9LY6fzzo9gG1R9ZzTglc4v6feTxXnlpvQ4xeu4fNV0ubMzSAMZzTItXTD8DaGEXdGTHg0Wn9MYLfEyEICMmNuDb8mYSdFHEXXykl3XhlI3fClky6mya5yKsb91ITVsmOQ21xBSMpIFM5a00tsrgzavkc52ELWFB9XlB8UXbwjQvlVwJ3bWcbmLbF/iZELpksVEa/qiDAahrJcObbVmAA+0HHUbABe63TFmAjdZI5v/PWNT99549Gz/geozUBDfTrY+5ue/oefP336Vctt7S9v/LFnQOt/+rB3UHtXe/j0Qdv/+6x34JuPex/3Phh6OvDe48ctt/733scP36bJefL0Yc/jW7eptacDWgue66NnvO/Qn3+UJtoe9/Z/MfQlXWltvS2XPun7tG2g98nTP/a20JN9j7SWoadf/1tff9tnn1Gzv/n8l4MP0IuhgW+0v/D75eZf/rG3f+hf+gaHevt7B1pufdX7zcOnf+oHeXjp6Xe0v2oPeoYefKm19FJTf33jpVuol/3PHj9+h+bir/WpePp1b78zE339fUN/6Pn8t+jLzU5+AMqkvfWWNvTN171PH2kv/dbGs/o7TI/27rvvEtdU77h1+ydvtmcEw/6id+iXj3uf0Kjf/+afH7bcapxzdOvG0r3zxkDv0LOBfowKa/FErZ/ULldttdyiTYAle9LW95BuaGwWlweHvnnc2/ZgcPAPvX8ewh1fPx3sQ9/vP+r7c+/Dd6j/973vPO59NER/BlCZg/5+/nRo6OkT+vCnvodDX96HxvrOl738I3/+z7f7+h/2/vm+39dxt6O73eulR3oefPXFwNNn/Q/vD3zxeU9L153OO+13vG3d/tvvPOwb/Ppxzzf3Hz3u/fM7PY/7vuh/u2+o98ng/Qc0hN6Bd/7j2eBQ36Nv3n7wlL72D9mXv+55+LCv/4v7nf6v/6z58I+/4+s/U+f+/PZg33/il8+fDjzsHXibrrzzpGfgi75+6jKNGtPVQwv0x97f0ojtpde+/Va71TNEtOCW68DQuvyu5+vf9n7zq6cD//LNQMvjr27/RZOZ1x5/Rat9i0Otbv2T+nu/Ra7S/qU+9NB1+5P9S1//o96B/qf0i/3p/i2J2qJ1ps3M3XvwbOBjLEfLK/bcr3uHPh7qGXppq/3Tq+6iM36fDsU7dqv/8vTBv/b8CS3LK2hb84c2J3DrNk+EmqaHvUPv9X9Dt1OLNA8f9g4RXaA2Wpym7tC9t+VmzCTNETaiPPZP6kPbY+pEC9CjjELUHC6bE0ffwrxMf1QZueEXeu75t6rK21jaHI58i6z01WGjsEba/rdmibSAZSsZq41UvpWSCWA7GVRZ0UvRb4XLgw2NbuuLK9+KCwA13s4uvkWo9GGF63JxrbvCsKcNlQbqg7jtWowWLj93HkIVzOLCt7UZwBS84gFnXW+h/A3Wjifh8y8+HvLSFMjGef8LLEJvy81tpKbKfugJqO9fHn8zcF/9cGew9/E/P7wv0/dPahb7Ht63H3xpi332BW2gh8DLo4N9/9aXTx9/Q1++vnX7zuCzz99//JAau3XrDpfWIdrTe/9Wz7Ohp7fuoISw+/vgl0//9K+9PY/p8D3qeTzYKxeePqPR3x8aeCbfP372uftnat3++myw9197+Sjz18efP5bGB+n4kXA3+KDnce99352hP9/33hn6hv7pe/LF//nV/X/4hxaeNqJGPUPPBjG4p1/deustufj0q/9r4PFt3Ep/77uuffstDYkuY4rvuxugH/oePu69defrvgdfcQ+kP/j6wWP6Z5BejS9/+PMQTctfXee9t3/w2UDvB88GePFaiNU9oCERe7r9lzc0jdfqK2d16+v5hHgfLec76p7BV2yBJ1/xz32PWv6h3irO3+DNgdsXZeB/od3RxvP0LlbgHfWVfnrXucm+iDdxE+8oGgV60sQ7Hz163Nffe8v9Lp4x98uIJDS+RT3U+Krmn3/8tAfk+xYm5euBXnzFbH1Dk0pzdUezl6RloHeQJ1/GQZxs8IOn/f1Eh3ofglT9yFL8w7vv0ozbfePH7b7R0tCOo2YxE/Tn5dnHRZl995P0HYTT9aDcYxPM+p1Cn7WX3yH3Purpe6zupyEpVoTXC/u5rRE3+FMLv/uvd6ivrl34jluEoaH/W0//0K8e93wx2DI4dFukucF3Px4aoJltoUtvvTU41CbOlds4Lo7Y8Jcv73us9eeSFyau628VmLB8QZZT6UI5tYX6Dd6+85CfEhedulFyNm/e+ERuPEi7bjxI6+sjN278680BYeroY+/D94Za+h/ecUZFNOjdTz59B1ug/+G339I/bV/9if7SDYod0x2Ktw8O/aZ3oBe3v9Hy3sBAD5HOQf5LM9Lm9jnf/qcbF+5/8untNpruX/Y8+LLF2YE9gyD5f1GNf2zPL19Ws0r94h7JuOim27f/wrf3v0tf2kjA6SNp7C+3bn/i/bSNHn9Cy4u173/rrZ5+2qu3iEnduq163vb1s8Ev6bfb75DESo1/8sktsVTeunMLGBG3Pr3zyS0xhNIVMfDzNbGK8l2sYPBFsZHixuy0c40NpnxjKnHr009fHvPAIxrwS7P3ycAjGsCnmDf18dUzNuDM1+CAPV0DarLu9D95d3DgR6fkH/qffPst3fL/tfelzU1d2aLf+RUHp9qSYlnWbMlGuMAZq4CkQ/q9DoTrOpKOZAVZUiR5CqYK0mEKEKAzMGa80CGkA3Q6HcZA1b3/JI1k+1PuT7hr2HuffY6OZJm4896rd6sSrHPOHtZee+017bXXljiRK5iwOY81Z1Db91PwACWzf7Px7F6wm/z7/Hv/DSykwL6hwF76O8ITsxmA0VspV3P/O2PO742obun1dKmZ0eYQS8GakVPSqM5YGkVUAgekFgjlQqTvvoLziYxnOAL1KuoltUSvxw8yRNBVAMiV5xnwGNk3VJnBtS3+1ynauTxeLVW2m/mi1eDFEZyH9S8wnUUWi63ju9D04OCI1AKWCvUqqND1amXJBOlWLplL8wACjBIW2lLV3D/VBOtKrElAQSkfCGSHMj5MdqA1mYcm6xYoGdXZenMJeFSxWpnKlZqLS41KdX4KLIfmmm3MQBt5s75/qmaWzZy1lC1Xq6i2NJpla6k5XyqjhgIfG42uTYkl3si4iZOY3VrLm8xXtl4z4fHSFmxJ2q1otspVbi/yJhqxrmU+OOhY7bDYNwGEI+2/Y24MIL5LY/uW2ndvrdw4YT+0HtznhxFVbQKX8/u+MTLvrx8WZTkIxavs2RNQFhVZ+Xlp9dgxeMaMZrfPOcv+5RiURSfC1+/JspePtc5d6GyX025gy8fvdSnwIeiUmGsU0J8FA3M/29KADU+OLfApJu3cNTFpb3ebMoqV4smin45pegum6a0tb6tJegsnyXMexIy93dj7Fs8XTAuD8OEV3zjDffCgXFxZx9KiHVPQI15qzoBdDtb2v8oA29lTfWQLYld1vkN9pKpMgVSgU1fGl0JldGqMtg6mFRp3a4wHN1mgsRkHXBqcQ4HT6uhAALKVNsj2K651HoKtoBBKxRhhtK9k34ISO7e9OrVj2xvPv7Y7VAB+aXPYBcVgF0JoNzOKgIGiBmXXAtkx7vBh4addrzz3PLZXblp17xbLeotqbnZBGy5bFyfIXIRmGPzBQbe1TEaI4ZhAsN1ES+wV6z6wUp7hIGtPjE3CAT/Zg4YjhFkXrQZkcWhevIJmxBDMcu41+z0QJA9lEt+jEceDCMoCEm76K203olcBxJj4G6xj7dfACERHWhAWG/04SIBRryFRMmCj0fGeAZTNqK/yhfb55Tx+ViUn1M9QzWxOA3B7xYw35oqvglmJpfcyijYrDR+Ubh6a7aGBRS1rsNz1bclbhcbWLXWwQ8zyi/jHAqqFORmY322ZLw4YuYXMQCL8O/ixKH7UMwOj8HfrFhCdNQOIvmE1MwP4BV8M56rlKhR5JpKOZRPRgRFXOXSOuUqGzYgZTWHJESccW7fgejLrTrheqBYBroUI97ko/i5EZduLUXqzBnzkgYsmEsFoJBGMRMPBcKAD1njCs1IcKqRTwXQyGA7FEoE+hmh3Bh1FYtBZKJmiiiPOEaLLGicE5ax7puqwFA2YjTAMkf4lzyN1N2Cw6xFmKBmKJgYMWPflzMBsvex/huYR+/Jqswhg1qv7LQkigBcNA4gJBDECKBHfh0Vf8DI5wNPCM8ATEImrCWD8w4uRzmIwyc5iPOvuYvGoq1g86iiGA1zk4liMHqNy6HrBRNhRMBHuVnDU2eKou8WRoif2aDECSe4cBQoyJoGQRo1YBP9J04t4FAjFgH9jCSM2GozHjEmY+/ioEUkG40kjEg7G0sZkIhiLGEhSBjWzR87eM7nRbDQVHVBT9EwSFlQ01zkniS6zq+CLJ4NJ6CgSjKSM+GgwljQS0WAiInuqgOYy4KSESCoJhJoMItGGQ/FEByXEQwoyvBPaAhUbqqJzGxH2K3qOxnBNhkXPiYQHDabUq7zZmDZRjwJqCQHEoWgXVORK9VzZIm6WTALCiJ1FU6FR5mchtWYIhtFRWAYpWK0IQjQa0OYgns+HrUgnTHFvmKLo33dgJBkLRkeNySSMMm4k0zBOYxRGmzIm4Q9QQjIZjEUNKBULa7RgFaxkrqDBkU9nE0kPWogRwerDjWjDTdBwEU2q4WQ+lXXXGdXqiBphVaNQsMKpbniWTGo06eJS0XhPJoVMPeDAUypOayiVRtJJEemkY7BsepEOclggn8ho2JtoIxrRatMEyzSU7Mohm3Wz0gBNfCYzQD/LqIrCAk6HsINqzUTzD1E/OqCQCCiL2Uh2gtp16pjXKASEg8MxYwc0GwzDnyD8HuaHPcbO4Ri/hBfGDvEbv+oUE8tFkgVssYnbWkpwDMdgrAa+GzYruWkUTzOlfL4MEBaqlSbuGwGQUY1ECjFrNAdsf9eWEaym2OFBg7Tl7kqH9M6vR+2Y22EWhdoRT7nUjmSiH7UjkRvtVDuSiY6CkVg+Ee9LP8lGY7ys+tFP5p4HcxnIeSNVFKk1rE/XAClDik0oEf2NdA2avMAarCHlZg2RnqxB4jOwlpBDuRGTQjcxiv8ir40TrwVmmoygHE6QNJ6Mx5GhgICLxY1YPBhN6ysnZ0VzprZgc2kzlfTi+WsKXpD6wNJ/D71Fk0Y8hWz+94k4sflI0B6oi0FEo6mkmexkXqPdJW5PKCJR7B71E0BQNII4iUZxzJPwEIsZ8AHQAKUALhsN+UI+mo1rYGXT6dFE3Ev0efdvlculWoMlSizOSzkSIxmERgX9WERGGbf7TGfjqazWpxVLm4lk/33aKtkoStYdKcA5yHv+gVlPdsAHp2RN5wu5pNZloQB8oeDdpS4kU2JI0dFQTAjJeH9CUkcM8CpqJR6TaIlKtNgcOJqLmjGdItOJ0UQu/3RTEU3KHuVUJFG6u6bCQw9K/Qo9KIKiam3dDFV0hC0mVRU3RJEoggPEC4vWrZplo1a2EO0TpHAo3QOk/5H665H665HvVjnfw7HQl4S3Yqn4aD+COxKOhqPZfgU3QLbDrOTX9C3Qr7WAzCdyiXS2A8hE1F0wFzcLqXA/o8nG02Yy9dsIcjFLT+U2CKf/x23Qn9sgAmYxaCyRFNjIoLYkjGQ0CKbhaCIIFg+oMREjRYbzZAp1QANMcpDZYBehApMCWyiKpeKjxmgK3QmTo/AK2ojjv6D/xUHzAZMbHmIpfIhFqBQwz3jKiMTxFYp86DCNgn8Uu2CI9rhpgdaFzmoTuXgyOvoUngjoEYccxYGCIpQ0RsG+C8NwUMM1QN5ECAsRVNHAkEsa0SQ+cLU9DlFAjgLUrBJRoeMq+Ij1rgFJGsc7GYlh89gJaIMxeoXNQr8pVBMihPJJQAtobinUKKiaE5B0MpiICrdeLLxOMKBpQP4kdwRThP/yDAM48bARjeM8o4bGcMB8od8obnBFJyQJdNqkgqOIkNh6EZJIoUpMynLCABqEh1F2Wo3GkXLgA/wLpeJuBESBmiJAwEnCQLy/fh1KEEhjoUyRnEKlJEo/SHlIaIpQMpnSddKkaSZz0S5SdS1HELkDSN1IktZFKpzdWcyMxUZTWmej+Xy84KEZEj9ayzaJxEFmp9CnsSMeoSck8AiqpPE0PSfI47EDMBzB6xZ3xmjx70DzJIzFkD7j9APJsYcfJB0OJnGauvnPcIxPZUjwyvx9kowrnLQgzpfxeyCQ6KgBazia7gFWEgcG/4Mqjge+Ak+nvqbS6P8jWomS3kq0EuuklVQhbsZGHbYE6UadLjPk1XoX6XAoqVxmadlFRHYRU10krGQqqSt5aSuXyCe7KXm68aBGAbTH5kO0q+qYBBK3sh7cNrE+9RVMLg8FNpn4/02DxX0y20vV2L/oC/x6vYnNE2DjsPKQwGMpqT1JfVnr0jI3rEs0cHmtx8Lde4TFbdU3cpjooUcTLNFjmPnZStHCsIAN6jaKDDKIyI3HZa/coR2z6/RAcljygU24I/7a89t27NztEac1IwJearSPWp8JwQ8ZmmX4AqEZs2aXromYtmymJssEAQ6xnW1m94b3DcGbIX/NrDesF8pVs+mHt5F9gWcBWcloIhBqVl/AcwX+aGD8YCD0VrVUoX48+G61vFisVowaFGk2MgO+IYBsyCdx4hsCWME6wDdykdK7bN5+5dgZ6LlF4ZPBVzpOKexZIPD551583gN/lowXyvS11W/hZv7BQDDbb/HIPhkyttlcWtqcdcSxwfChSGyfXFUTPiZQJM9wQm4iRQO+MVUKlrsoxfsFoHnGw+5SvF5ka+kElfFoTZK41iJqYCnVoE/tGZMXlyykOHzonG1lVviGzNACzuAiPfjN0KIH7WABtDp8Q1lRmh782a6lbRpxEI1Dj+nqKemgEBmoIGKStmaigg7qrwKtqq+OxVPK8+qp5Pub/BIGhMi1VclPYMDTAi8v+OU1zsCYz4erSgS+bK9Wy5ZZcawyhB1ADHitNpoDe7lhOXu9ucRhNz9hqqt2pb9GgJxa10FxgGRuN8ZcRYwRYyeIVEDggj9C0Sl0dCBgjzYmY22aZtGaLDfk4SZA+TC9M8rZ8jAmOUCGyOcQ4MEvmzK2Zgy8vdOYMHzGO9XqjJX3GWP2WZZaqdJ4SUXwOCaykheTPWM1TRFx9IeXp3Y+//q2vRStuA9jd2TIF3CSenMXFMPSoUaF4nryoYpkoP9xhwJgxQmaxu7ZLIWnQ5HGbFa+3WlirJR/82ZqZEbFBgn6M7bAYMIUPeTnJlgQyMMaMuiqxoiiRso1GDpQRbnGWOJ3AcKB7HZytp7xiwAeinwS0UZAnRyWGYTerHJGxiYNDtoRSXaZauW1ZsZeMjIqlr9SWGzA5meIzBe2Tb4+NfnKDsRmASP5hF7kC2aLjYw7CJZDmigOlpuZypbzkxXoEtva/YftU9t3PLdbzMzgoMdLGa440f3bWNhu+1VcEFJI4OGXwUHRZWACllJ2ttkEuYVxg5kBfhiQR0yJQoG0hqH8gJE3m+bwDPwcxrOIuOaoT1x0zVKzDNU5IRqnqOKEaP88dNY3ZDVyiL4KcDaR6fpP1w3fkIBiyIdpuET6YXVlH13jvfzRg9aD9wfk+VOtypYRBhVWI3IRGSTpOCAroQcORCQ54TNmzLeqdWD0vsCQH+cZXlUrwzTX4i1REbyGaVJvgGbgDdAKvyG6xFEzQmolJy7oiGJmgM4g0mvggr+jg4n0tIhPCmMO5Axs9W0CoVBsTHiOYxi+QJEh+IMIoPOyCNCmITnNm4a8K+arTQWXdrJRCJdxQhAsvAkfH5AE26O2IE9I8oOwQcZCqdQ4YwGglWd2u/QKbAzBlSj9r88/PM1VccjMZwJqIJvUL5RbQgZI7kYTtL26gBxOBI3L8MIDFNIngvjwpJBa0RTvajMBwQSn5p+rywXhiLeb8DuYgW9+yj6wtvYiATZerEqKwHYHRG2Fdz7ROYx0kKBjn3TWkxzGY2KHZlw85ZOFbKEwjnR/4zNj9c8P+KY3Ptq3fPEncdG4fu5v5fHZ9vd/l7kpz9nLY+ypgEddvBvktBxv22CtnHjUuv1R6xEmcOe0lJS04P5HmIXyyPXWV3/yAAtXLR4c0Ce2g4gArnq2uqAAEehJZ62wmSI4PjxtPPnpi9ZPH2JWn+/+nW6O+gDzB/C6kjNaITrLbjXw4snPP8eT9jKBG0fG/vLwEtfoHjart8U5SET6xyu3MWfnlaPw2D7+yZO777c/uffk7sn2yROrh060Tn/cOo1XUHF2TL6NGBPOnDnVPnVsBBN+n7nDOeIwLSVdl8wMsv3XL/HqI7p64JeHh4H3MeXq60SacRxIi2djKUo1W67m9lsuit/eSfIu+QckLw72TvyriAZTR31+bfnKyTXoxouQ+wD//5IVq4+y56L1Wq7qZO5UYXsTlLqM61ATT3Ghmptt4PcA0KrzjVIP/LyixGgcp9bxn+H5ulkbw3/GiyYPURtxkiYNJISrcYdqWcgqK2C9GIcHalSKwEIWebQmPxHEscj4DMAjju3Hwk4Qw/aR+tqCkYKPyrk0FgmT2NKEHe/DDRfFRpw/Hc5bxeAzUTNSiMSDz8Sj0UIkFXDNcq5gRuM5OcuFgpXLhQktAmQQcQFdGRnXRJdaqEJD6YfVGfKBlrCXzCYTFeNm4D/06aQ6YM6mYtlYVsE8mo/n4+MDtpiW+EVczbOMz1bLeXuQ6Xg6rqMyYqNdZFKICeJALGgs53XUaUD//a/PL31rCKZ8/ov23z9mjVDPB+xzSn43XGIOoRuctmGZrAEMIAVmOFfIFbygeM0yG9UKHajR+hCrSXLR7X2wUUsd5pyv7TJnLBXn39VWXsjoxzl0c9k+f1fxMJcXJvx+3SxbsHV/xyuwx0ASLYAMGuP6BB3AqQ4owG9pDUXj0xm/SLO2xBf1LuH5KviDuQcuXWzd/Eo8tO4eFeen4P/QDOpVou3CTBMJFl9PV2frDbRD/dT2RDQ+hkYcWmXL9/8C+ryfbGAiU7+qMCJLh6B4KBwIjEAlUvm/ATFM2iF+9mES9KtXWkceInGM+TCN2PlreIXr0cuR8DROJeU7PfRg5eaXBs65aH/INw3S2IeGoIRD+2a0bkM7P/avaihy3EoprPFCEBLZLL5BTUA1AqAWeuUE0Z7QMWFWeqsQPl4ToKUs/3QT+DzAh+mLtmRdCg4HJCnadmsxiqb9gi6lWyc64VhJkh8UsuFUUlvQ6RBL5NVDHy0/OMNXLCkFSDYpnDA/H/2zQZA67A2JobOka/GoVn76qXXkDuU355uoBaqwUUVVQ/SzaRYlzBM+ogJZiL6IrmG6qWecXrY4fvnpCpBNG+/CuGTXmQdZ52YmW38+Qwny6WrUL2EN4M13lKVcwNWBc6VU+oaQ5t2Y/i1Up43Qq397Lek3M2T6mQOz0SxUiz7PdSBWlUu+aPpEXOipp44Y7e+uck799qV3MS/AsXMrJ77HO4BA0799ePWjw3Rr4P32lRvtT6/xFcc8RUBwyx9fXL5E/178ibP820nPxp5CTSpWMwORga0dKfVhzbUe2Q4WnUuI21y+/BbwvfLoQ7w6/MujnIxL2l+BgMPiFh5NTr6Cgk62h+LQ4Weycb4PmX+3b9rBN04YAe3iUT/uQDoCQXjIN055aSuWWfvUocgMIw4e4ok+ZPucKwsTU222exIORVEjoD8IHwKlCwKd+OWZIr2z607Yv9GNMGbjYkJ3L2jeV2yHlB9XO/akYPZa4mjww269EvBuveJu/CVys3qDCOPybmWaPqh2gJYmKauWPWqAkI6mvjI5tW3Hy9t271WfyCesnnQ3K3T8AmbhQRoRTXrnGtuJaQ+2EZgvkIrS8/ixq7S/I9/T+R9Xz/8gcpcExWDs6Reu63nuCfOlKDiZFGTmIGMzglEtFCRaps3GriaMkmvZuIFq8GlHNbcLdU94Z3+TyhHmINqF3aF7sUblXi/NWL1hD9jAUt3NCmzukYGB38jvVAIkxh49+shv3vmRMiJhRQZLJXgyGxaM4g918qXrc1+0MDXWy3RaumGPLrixUAQ0TlBWcPj1UXufWcevXHqtc+uypJpzWJ5BfeAIg/aogNluVipW3fYqOrieAFaa0yL3YPmFLOnDOb/83iiXcpY/Ig2/JWXAl18wMZefGimsNgVgAT4BAoGModAk9KhYRYEw5vlBNMt7Lp7NlnLEaASX4XcgSKwd2TJ9AA3K+RGYB/Egv6DHCUyce+oiqOdXQOKJ8sREcDfKwdtk0hYXT5Mtkr+XvqkB6ExQvizPYcM6y6JtHlepaW6UciQINDSrebDoXmK2SIPZhDX7kq9QF3R4icEJH8hlWMPDlSb5tTUPBXxtVou0V2uXRuYx5kNS7Nj64EszQKVu3T+6fPly68hdvH7n4i1UiynbcvvCQ0AtucVVg/r0ocly/yjUM34+9h5mymwfOuwLjAls8jN98g05anEloakrIb8J5kEt5qfAzi7cIGHECJ+/jRsopfCC5fLmIhRi3tANMTD6EbTyCCeom399HBOIPriwcvPq6qUzbRje8TPMLY1Ieiwc/vnQh+HEWCJt6HeSgCKjEIg9S4KFNgk1P184RPlBfPzDgF7lJyzqc+JIF5FZEuK7m/X1rC+HbFeaALarHkTrIMU72tZXoqjyEm6kOrmTl72apc/ajOC28HBppojqIr+FRoYrYM5JJ5san4081BNprUszy55lrA18CisjK3O8B2hlo8iPnJVm62X1kZnk3vA+V7tZbjYrdr18WwBwo1HP9aqoVzLMcrNjWFS0bhWset2q16rAmBcxFGBYvhowRBY3wKJZxOdqBd9kBuZB+6zOs0R5tVSZzFcGBzvf+ZvTpQZG5AHi6xjVRi6SbIbeY07Ubc1mvZTFzBVv+gTIb/rA8n/TB3/EFvqbviV8cEU9jBOFVDLUUs2sW5Um5aEoFcjPyDKIAzIWMvCmMV0qNP2BcSrf6NJzEAqSVOI+ZWnAcmUBW85WAgeyFc/qYh6hjcpCYLxHIc9+DiqfGnZBm+X5DDSiDQyeVKJd9L0JF1qumcnlnVl9odWQJHp4rkEPVKMZyDVFQljh3M686UO38Zs+AIDISggJpC89p7haQrhk0LT66LSx8o8zvOksEox7bmtiHfQgO5M6q0/E8ui8Sb1aKW7tpE5oW37SBIpXvnNv81rYsOqpkMjlOnPVUoxhJBwMpQNk0H5wwmh9fxj4KksJOcAxxQT6B2DUMlNW0rbvrRTY924AIhiPH0zEg+SdJpNaahSqb+Y0npneGW1Ko5jw4XXCR49whIBvzNaHCJ/YXI9mbD1DK95xCZOaQVA0ZE3BrpVvyWuj2g7gKDVL5CDeu9dOZhr08Y2w/kgkQGns6tXsbBleq+sp/Qn+MFNCfjJVNvdb8Fndd+yP8WctAxk2ihL0h+UPTmLTUS6h5yXDDh7cal853jpztfXFl7JIo1Ses+ocj8udcCJ1+V3mVYNv6gJlvwA8a5XLlDoNP8qbmeVHla0NW9WuW5bfm6W8hbwU68rbm+U3lYkN616+sXz/cevD68vfXpTftaxtWOLRxZX33oeRa72TL2iqWbdw3E/ufoL3UV37rP3FOVlApYCD75jF973b2MD97+i7zM1DvoHtJklbLVRGd1DYLotN3owBCglZ5slrKBxCZVKX4S7LXx9+cv9rv2/I2Q1odFffC5Cz0uZG/Shv2WwTA142a8sHdQyX/gawZgZoYb6HV2+CemRrRJsUKI49jvVu9QlAFByDg7pXBWw6dOx0Bw5DJR2xRWJRkn1BSgMWQH1Zfqh03YlbD+68wpxsp4+2P+nki1YyF04mtI3CZDqt88VnotloOGwRM/zkId1bSrFNUuTYyFeebLKiNoDU2lf+itccnv/iyd2TeAc1UR65XS//sPLoUSQOX2MxV/yVg/JsBuckidxTkISOXz7V4BvKUSC2DTG+iezrNZsSRdIx5TLd+4kHIh+FpEi07v/PxKLQ5bd3vsdQEU3KrbknpPsQxV7FUzqWewRsXLphtL+7xj77zkGQyeMBzJrOZ1t8yuPJjslzOHHVpKg4TJ8LfrDg0KU3HHHPoV21btVQdPpHuvvQ9/4bgL1vCP4ZCaILpH9few802JHCObOef8mR6a7LysaCtLJt+0/yY5ROXXRS1IrRFrcrYbyiM+4DI6LHBwSrJeVH6qkdlFaI5hz7JFFtu99JxkKbNfpQwH61ukaVOoIEeDNT6qN06qkD1mkSGY7W3FEHKt4jF04ne0Q7qOFXm1a/IQyibTOVTo6GaWGdu0b7pnzn7JE7rbOn8ZrXE9/IzUl9qFLAxPJJ0+qEo5ZrrDW2NcH54DCBc+U28KPlE/focuMegGBscwcgRdA/vSCxpQXbd1MNM+NKwiqzO4qEm0KkQEG5R+zvYziCEWtcLCq52De0EwyYvnmcZaFjbxr7YdHyT3S1ucJ2Dgb8IHAUK3GJZ7knAvJ2cjFXtl6nO0nsCH46w0J3CaCX6swdEscX76/86SeO6xObmnZhs1zWinIgoCxqt/DZ4eWbh8Rr4bl6a3am9gofiupyBEBJ6mqNMsjOmeVZSw9cRpO0e1w8B0BTFnvJQ/ZS3cKQb5/hCGPeMsJdOMW2fd3EIu2TudJQiXz16KS01abh0oxZtMbwaDs617APVRQd0tCqT58HTO86OV2q6c1PwFfUpLRcsNoVAvjZi6NiS0o02sHPUaIocfE8XTOP28SXH7Wvf9l6eAZ9md9eaN89wte6t27/bfnBjdbZD8StwB+gKNXuc+oAivLs94ZICb86ptcXG8MffmnwBfQrp0/gnVio2717r/3d1dVjp1dufazDZPe9vk4wnoIiPK7prT25+10oFJLrRcYtlhrPl/N8sYrYs9+s9uztI3+btaRjzrfyahPZHia4mM1Cgw13Al5nwtzyop3kfDG039mpfKN3Kd/JDlVE1RRe3SOsQU88AaQNRR7arUIiIFGXHOpSH3oTqS0YeF7LyhviOP5oMIKZI8IpzpHjkj1C9G4yjD5tmDKbXR3R7V6GFsVz0PfeVg0ZimcNNq6Z4DWLZb2gKfroDpMWDqNHwfjTycCv6Lgz2V13CNYR5dKlZdSjoOVn0pZlFVLYgYyD0cNd/JHoxgzJvqap25BEiS5DyqfjKRU12qVlOaRCIW2l4zQkx2kS70qJXCQRSWO9aCScC1sKFR9dM/QrlvyRcAcqpKXAmgMxAVyTNouhTa1uCxQkvMY8nCJRYxZPh3FkHt2R7RvC7+yngF/NtYOEac/UW89x6LjZVB49sDL0GRmKrp9zpnLhJZFt9zgfRRtJdTI5FNeDnwLXXeyNZrUo/Q9lM2uVt24pVWqzTYHA3LSV20+2MiOEdlDrdOJ7gDFoHwHHk1ZY3NYqDI6Z2jLCLa+vEzoCrXdCLzw6wUDYO7e0Tvx+10n0pSVnDgD9Wa5y/Z2SWhMCXum4ap18hNY9BYEC5+R4y/aFR8tX77fO3ILfGF326B5dg0v+j114SM7pH0QV44tj4oZI5wk7/aQc7YyujSZyH9lIQl+fF4oIBIUijvx0Y8k9WDEuupknEmkB5Ke/bV/4vP3pudWPj/UDGxCeDhseB/WAjduTsDlBePLw9vLN862bF1YPf/jkwYWVH+61Hn+7+s1f26e/enLvAkeBDvRFsWA2C1BksnkPUFa/eQyNu9DUP0tBBqI4R7Y8nEM7gvwyknxoz5u1/dato637f8E7TNmIOH50GW2143yASOyR0xkioAQMLRZnLemSVLIaFPfX+UfScXRChgcD47LNGp1/rWd4rmCKolnWx7Z64gfcdmMgU0br4Re8T6UHULSv32jdO4JXiN77EdaL8MrcvIT+tbuPWu9/1vr8g9V3/9L3wJ7eb/vBCSOFq01sonW4bHsch0TVejZLjHYLm1Huz2jADcjcdtobSQVAwoc+52EDIoCh4KWxYM3+7V0gDeANOF/SCCQrnHpxWvB0ic4wvMlZY5Uqnfypzln1Qrk6PzZdyuetyjjlbFEvOdFOqQFK6YI4hRMHLVd4O9c6MedrX7nBEPu6uihcWJhz4QCeaUNC2HWuWr4heZwepa9ej94rkhgeLlXmhhugoeCJfdA+VMadMTvhjm8I1nlzYchXWwjy70X8HTDo/D1/pp9DaHUOCUNWHtqV5ubgoDJQ0W2BQQ2uIcIrJ6z0gqIZ1ohdENERqgPoe0ScpKSdgLmOvuDVgDFXsua3VzGDixE2wEoxRLKWWt1qWPU5a1ujBpTyGvpjRN4EICWVcEFXVOBl15nDBARYkRIReJzq7VLtnVyzPNA/S3lHYym4d49arVojzAWBHf584hoeFfrP8zpH9DpVCdLyl4cn18/ZOsEAPcOOeHr4Tev2GWz69EY0XW/YTYNBv/zTzZWvj658/WdiSbc8t460X0iZ8lrJiS4zl9tPK/oseQGPX37y05WVQ0daZz5BPYUcG6073yMGz97i25xJCyFlRtzCTgdaVm49wDrfP1r+8ubyxUcgnNq3Pmp9epYUl1Oto6dXHn8GFRMwBfBq9asLq4cOtY7dh1lAf1y2LniVvjQQtOE5syyVWzEWkEfAXfTjt6j+3P0TQ2As/C5oLP7OCIVCnXyHFwu54533KZUqePPM/4K1UqvWm35x8GuulplxBaPw/dLMnPC60maxRxHiQyKRyea5Gt3/V1RJcVTvZq1WXtyNZWXH9cxcDQOKtqMUAnE2WcZDi69B+/5AcD5TDxE3XlqKJcPBaXjkE3JLS9FwVER7lyp/zMwPzz8r2VYQ3ryRmR6eVm/GNxHHy3DqEljm4aDKYoLVg/QZ3TrEDbuVe4PKLWI5GJwIyGlYzVfr1ZpVby76fYL/+oL+yIiWJ8UzTYqjFTszmu/pGLWPWyOKx+u5oaNiEQuJFCoKhq0Z5Bhqv6b2XN0sZsQtrDtBHubFQ2MhEw42FuGfKv6q4i9gebnp5+SP3ZmINrM1mFUgp9xCMAcGJzdLl1zprY5Dq7mFcWg2tzgO7dL4xqFtGty4RqZUS7ZGREVNOtIs5bGx4cZCMI/tDTcWmfq4w8FBPqVnZhv+/EJga3JpyX5ehOdAQEBGUGJNfqZLuoBYqgtD+YVxJojq4lB+cVwn3nHHleW15yt5BjbYLDa9ANbw7IRS41qDg1B5cHAz/MuXkTeafjsgDAWIL9D1M2oOvkAfi0qk0VnIgEKzMFwPYfqOYV4AI36x3NTKCTwLctSmWpkQpraItRehNuYC5lWBlXlx9qptM7aM7wCwwLGBijU/1ahVmwNBozI2gOeLWM0LGgugx9Qws5KxiL8W8Vd5jBUDMM1QFTooXCa1uR68STJXjqarzQVqcyFU/yb52vKMDZM4H1QLgWrtuul+pgqmEd91rycZgwatEAsmMBXDMD2wmM064L7XFPYoI+ZRLCcLSuDU/TEof70RYOdtVxgx0tAJI6+lp2hqtuZqCMnco52gHM9aDZYt0wGcZBS8LrrWbVZnc9ONJl1V7cjwRtinr1ZjcFD9FNtpMCGY/kvvwrHkBTsjtjC9CCRoN4Y3n4phDtsvI/u0sXeUfMOr5BtgHkREV7sztkBSYaO94Y9sGEEBHiRJdY7RczgkIw4GD+Cdn6U5i64Z7z1FnaTXxwwNDvI8bA3L4jmzkrPKZhYYiBUC5R17es4qmLNlxb4q+X/9tDFYxLJo0jKaRFcaQiyUCA75eXqf9VfyI1wr4Ej/ZmeExHa2gAQOR0nMcLuRcZY4YSFtwiBcHLLGphaiZQ2P3kSDky3WfP9z3Q/qHfRAK6o3QVgYC+mmh80KgKUlN/RbogGpZEiIps1K0cq/bo/X+UZUBHHfq13kzcBUBf9yNOBETbdvOo/b1HXQ89OWVXaNuBsJF0wUUxkrlLfKTfONLeGJSCg6Fg6l4n2RnCzyLLezwfTmMcuausO3oItzYji67XjaskMAh6azw9lqfhGMByq1O4c7paL8hPgBMNWr5fLr1ZoxZoTVjZ9Q8KXtU69v2+7KL2H4Qf89YNg3kFKwm7ipfdzgA7Oippa9bxve347btKKkOMLHt7oDvkMlCiZ6fecOI+OMV4IxoBFF+RuoFUquBkoPKGwqP5jPGOqoNW1R9Lw7AogC57XDRU3yE27V26c9SLDiwdpc/fQrPiGOW936DqHxn+cd22v4jBtN+j4TRVJ8+ImzHuaWOH8EzN72iZPtK9/phmMvqx1AX7C9OYgUFDRiIPKRN9CvfAzA/331/HfuODgPJDVBHSf0qdnW9654sj23dLguVvS7iIASR+JmlTrN51Ng7s8MYBWsga+38kMTH7xysmnvPWBH0uYm5NRB187rigEEoOXQNDys0VihChrwmlOApYZtv4kD7+2PfjRW/nHHaN37EfFvdJsAOU7gEALsQIdPQAhZ0JHXWtnjFNQoSg4OqnW+1QgHRAPaCs/I7w52QumRMArnlQpAAUL0ZZnRq5J3XRzcMzFrhY/Ms31VyTtsxbnaC14Dcbo4jDoWwqIT+G83C0o7iu+HGuIEPicvNVD4EntFyG0/gp02tf4C21jGsKF+PqtaCOovMcH+sEH5ZY0R9GgG4KVHJeW56NEnm2bcqfjt6lW9tbtddHTbUS3AKsGmfDUXQnIIgRQBkT85DWvAPwMfWVCMb7Iqjdm6NTlbp3uzvYKB5FnXxh9hDAB6s/EG/wB5nC8LgQxvhAWtaIc/vwyGXB3WvJ9FdNCw5pBxUKoEIbUNSQ34kt8R16CcrX6n9kxHtV369F7HituH53NFD9QX9BjCi3HQF2QWTbZueHHAF02twoIdCoFxcBM1+xKMJlut7verjWzpp6EApe2AgH4hVVFN+9grZ/i5iY2F2jWxaCLAezntziGAqFsn/FBDQY+1Vcy0U34bB6RbAVZpbn9jaIirOF5iPqcEDtn5Fmhs3NB8MJinQHtUYzEOukeTXcdgQPLYA8lu7BQojABIzpOZPtm3T1uKzlGU1zMKDPhQwyhv8DDYpwPQlD1HgX37ArZmDAUjNHHEaHkOif8JFbJQCfcpOlw3zmu3uHeGltkphcY8Q6Hg11SxDot4CkZslh2l7EAh+DVlNqbxrJeZx1y7foR2AmFW6VYES3emcjGcWShEDopxR9YP9da9Nolz9iCE8uS6SEHu4GsEUZ7ceJIQCcK7xRpjGLF3aDGIQNB/uVzXUWfL+VdAYq1n4PK4lBq3aGNjh05hYFVKYiPa91wUEhifSLki4seq69ObsCM7IrTayIrKKtsRFqA8OZjeBAdBPQCOsLCWNkRbO9QmN8j5UV58uuwxU7MNiys/dX4WCYAK2y2+3LRm6AjrgVJ+DMdCaVRKObSXTr3nQ0c0va1gTrbjT+4+wBNLdHgQcwcE8RAlF5iezS4tcdFq0zq4L5SrVnJm0494kb1hRgGEX0t0QjUKKgQXzMsGlhCAuTIuytSMU5zfAsq5svWUmphQVIYOTnMZWRrHzyiU+KyXG1jAmROH2giK6gr1yEK5ApjSMiHRVCEbFolh+Fv3vDBTBVCTd83gzDclqRGygdkx1jAWUKKazxdByUrAjoNEUP0M1kRnwpYxka4FKjVwKny9IgCzRbM8XAIMD3hu0vPnmeK8MK7omTemu2WZEOMbUgD2l2OCSaJblgkaddc0EzApXvklcFJkhAYUkREZWpoJR0VHpf+X80jM/7ZpJOYDB+b7SCIx/zQ5JA5wX64sDximglkeBvT4F9dJWKJUcbTMa62AhBTsYELLFIP5afisDZ/TplQ14lhQ5+E11c87XbJIdI9+oWp4jUVnLgmGHOFGBmGfcSYmoKLNvCo1ZKSEtvQdYSHrPKbLjVpqnbkYFmZOYj6rHYx2ZVTUTkeIuLHW8WMrx0SKR04ChKF9tx6uHL/hcs10vxFgqjqH2czAwobV8nzZmgFC3774ct5Pt6qgAoCQV+ekKwbKB7CSnXNkk91Erm6ZTUu0AkpEiaphaVI13E3yJ0Ia5kpVJeTnTVTT9px24bmUbtbzy7T0kGonoolZVcUJKzo07IoQJkKVYcDHgY3ZSgjfsEEnj9Z2aSooNMemeEYnptt51o2ym6XawFYO0eEgIcz7cPEWxup8e7J1+u8iePnI9dbfzvCRouXDt5Zv/o1DQn95eFnUvXuy/cm99qkTq3++iQnyr1xnulGRkMsffd4+fpbP57ZPHXvy4KqdbbMbbOx564L8Yr2Up5MDrIA4gzsVQXr6dpDIePY790ByaFiDnmBvghQDQjUuhjTHC1Ilam7qra58d7wUrjqeH3a+OKlc+neE8vwOah39Nr3XKfCVag+NeCftQ4X81Wq9WTdLMHLQwzCjuTt7H6ttswDHOzNe2ruQGSjt5Mn+2cCa3fi7N4aqCbcW7NElKCFUqAKlZnsWzK7dGLBeLtRhWjXKTzcBwIMV/htlL6vCleK0UfYCTrYlsLs+y9lJWC73NMKg+bgOisvHnKOvkY7ct1FZK9n2JFTdcDNa4g/a9rQj8e6gwLjxKx0O3jb2O+tyMTnXX3bjrep38Gawd7x9TNi5lLtztT39bBjsoQ2DPbRhsGfNDQNsuFrO7xa5dzgUhEZqMvvAeTA0H5dj09ewd32NZw28Fdix66suu7Sbq842fcLn6WyRr2/T2hvxaM8QTlQugVeZ4T6ys7luTjjjIHqHEZ4+i7OLek/HboogAA1BWISRCC8isgJSOMLmWq3q07gNj4wafQdzZ+yxd2P2eOzGYNinKGfvoOzp3Aqxx+W5AUPdBQ0ZZ2r03K2hPrkwBpsatMXiubZwEb5olte7LyAOqKh1JpvZ2NVGzm5v2fkCd1iGpeUhNnuUtv0ieARE7RO+tT6HF9cVW4WGH2oLOcMeaHgOlcndQSe/VCHO+Kqd10K0UySZxmLfInvh1/LSLhzWRdzc15rCCBt6vVp8GippVosOKsFmNlw6aQOVfXiyZxsmIJOMzG6N+/30d8zAVLXdxBAmSFzv9lM1b+/aQPUNH7hODthBt1FjntqAw+U5oX7BqDEhbVfpywm/1zNsmV3VFsPQxsYL4jJpxtB0T91Y7C3M/jpFfG2lugccrFZL92evkqRaU0FUrsuza5TO9tcq6djKKX6wcwtjstRc39awTEmm72FQI/+CTYxcKR/mXQzqoes2BiU+VNsY5MnAqkLdYMYs+LGhWwRY6FdzW7eKTz133/sFeNeLbx3VG89ItLFj+92QrPC7EXp9IddYt0RBNNvyBBr4FxBcgVxZ2HhXIYJguLbMCqRBUOWJdeycFWjnzHE3BzblUCfwRac+QW/7USio4K/XKLptB7tJvyB0ik22TuGc92I1u85pL1bVnEPljZ/y9Sl/ErVK/ePp4r3IjKfK+iKn8Vr7fgYsReaevGQ6V6e9MgoJnMR7yzBNA+97BgHuoOBt9FcevQezMrcLhwSVQyKNI1iaYfGGUj+8ZjWCeFeZfEm3oeFgsEPcUIV38nJMQ4+Da2TRU+fe4LVvx967LwhlXsm+JUxUSXATouY6b6/RDd88ACncyNzDBMWYObLK0we+LQY/iaCwBTm4XbTrDH9klkveTcTsl1iRRD1lJvNRkolLNwyRa1JkNTzXPn5u+ZvHK4+PrXx5vnXnDh7XfPTe8uUf7LSHmNpeAjqE7Zz756F3V27daZ850zp6kbNErty6xk5pvP7og1utr/60/ODoyvvv8uUHq9884CR3mArr0GFxoP/sKajb/uD6yuPLxojI/A/l4bc8SA79OFNF4vxKN+J8jS7lo8mFua2hrSjy9G41opQdBtMjfP+Y7zrDe8MAfFnS8w6/t5/yDr+3J94OVfhaPuflaYgveUWdFOIaPebq1UbjlRzu3Tnm6efL/zBW7lxv/3CSU1DyND158IGYjrXvmeNXDACmFDl2v3XmHOB99dix5Y+u//PQKc6p1gzT3Wxc6jTSwY/vtz87/OTulfaFz1cuHVp+8Clee3X3L5jeTCaNptsU9Ejr/7iD3y4/Wrn2uH33Fh3qPbUG+fDlbK0j12F0dHOfBIdvGkT65+v7cP+YRmTf/iaLzsNMM36RHk9ee3LvQuvmpfaVz/UrDpFOT/z76sWrRiRhYLaV4/eWr10H8mPqhSEj4F8fXj3/4JeHl6GVlWM3Vr95xHcmjrSu3miduSpuSeTrFGFprP77Z9Bs68hpaGn5ix8QQ6q9iw9a399tXblPkRGn1kvjzsXKuebEpsd6CQFZwwTyhcqYiybWRxS9JhJf4TKkJzGnK4fOr/xwb0PmlNfuk8eftk8dbh//c+vqMdz0+fgi7ygBO0Hucu3Y6mE8ZA4zsvrl/db7j3kiVv7x48qdWzyxUKz9/j9WHj2y52U97GeTcNwskFAv4A2iYB/BY5BjbwGhHaGquooA+qjXphAdq9F2hYC7KUVA7grh3oDcGhD83afnCPG5dgNUYcrw+KsVpK6ew24ehaIGgwN4Xe/s+kEqpOTOENe6NYuuOOUiY4FzSvmUrsgppegiL/vkH6fr0bzAqjblhtJq03O/tTFPkc+tpfZVE7MvKfezzDPvWZeqbdaKedxjJ/23TryAvsTASe2pC3BKm6XTPr2PmHYhUj4SJubTcbqMPdEk1Sh+3evY3fgmDmn3On3HB+sAUfLQFVkBRk9Y6WidF6Sb3YfYUK3b3OXYnFM5zCv/NZ6S73FQzhjGSH15bd9if7XeoFpvCFqHvrYYkSiiExrAnzgAV7Q/G0MNi+IFgWq1k0FIV55nAwzAZCwB5vsm19kASRSgOCtX6UwfG9gabvUObdT17gf+162El7LPN/CyNC8aY9rabwmnOBQ0axatIMJYlxiQucpwWfixUNzJfXA3l8ZtBN7O7xwydMlH240OUDX2DnBgsKlsc8zxFHR2OOZ8NA6O/zc72ptkoccDAA==';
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 79 && doc.getElementById('eld-float-bgm')) {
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
'#eld-float-bgm{position:fixed !important;bottom:84px;right:10px;top:auto;left:auto;zoom:1 !important;transform:none !important;max-width:calc(100vw - 12px);z-index:2147482900;font-family:Georgia,"Songti SC",serif;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;}',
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
function syncIframesUi(pc){
try{var chat=doc.getElementById('chat');if(!chat)return;var ifrs=chat.querySelectorAll('.mes iframe');for(var i=0;i<ifrs.length;i++){try{if(ifrs[i].contentDocument&&ifrs[i].contentDocument.body)ifrs[i].contentDocument.body.classList.toggle('eld-pc-mode',!!pc);}catch(e){}try{if(ifrs[i].contentWindow)ifrs[i].contentWindow.postMessage({type:'eld_ui_mode',pc:!!pc},'*');}catch(e){}}}catch(e){}
}
function applyUiMode(){
var pc=isPcUi(),m=getUiMode();
doc.body.classList.toggle('eld-pc-mode',pc);
if(doc.documentElement)doc.documentElement.classList.toggle('eld-pc-mode',pc);
var ic=pc?'💻':'📱',lbl=(m==='auto'?(pc?'💻自动':'📱自动'):(pc?'💻PC':'📱手机'));
var _vwU=Math.min(topWin.innerWidth||9999,(doc.documentElement&&doc.documentElement.clientWidth)||9999);if(uiBtn){uiBtn.textContent=(_vwU<520?ic:lbl);uiBtn.title='排版与UI缩放（当前：'+lbl+' · 点击打开设置）';}
if(uiOrb){uiOrb.textContent=ic;uiOrb.title='排版与UI缩放（当前：'+lbl+'）';}
syncIframesUi(pc);
setTimeout(function(){if(typeof scanIframes==='function')scanIframes();},80);
}
function getUiScale(){
try{var n=parseFloat(topWin.localStorage.getItem('eld_ui_scale')||'1');if(isFinite(n)&&n>=0.8&&n<=1.6)return Math.round(n*20)/20;}catch(e){}
return 1;
}
function syncIframesScale(sc){
var n=parseFloat(sc);if(!isFinite(n)||n<0.75||n>1.65)n=1;
var btCss=Math.abs(n-1)<0.005?'':('.eld-bt-wrap{zoom:'+n+' !important;max-width:min(100%,'+Math.round(440*Math.max(1,Math.min(n,1.35)))+'px) !important;box-sizing:border-box !important;}body.eld-pc-mode .eld-bt-wrap{max-width:min(100%,'+Math.round(640*Math.max(1,Math.min(n,1.35)))+'px) !important;}');
var ccCss=Math.abs(n-1)<0.005?'':('.wrap{zoom:'+n+' !important;max-width:100% !important;box-sizing:border-box !important;}body.eld-pc-mode .wrap{width:min(100%,'+Math.round(580*Math.max(1,Math.min(n,1.3)))+'px) !important;}');
try{var chat=doc.getElementById('chat');if(!chat)return;var ifrs=chat.querySelectorAll('.mes iframe');for(var i=0;i<ifrs.length;i++){try{var cd=ifrs[i].contentDocument;if(cd&&cd.head){if(cd.querySelector('.eld-bt-wrap')||cd.getElementById('eld-battle-system-style')){var bs=cd.getElementById('eld-bt-scale-css');if(!bs){bs=cd.createElement('style');bs.id='eld-bt-scale-css';}cd.head.appendChild(bs);bs.textContent=btCss;}if(cd.querySelector('.wrap')&&(cd.getElementById('cfgBox')||cd.getElementById('quickBox'))){var cs=cd.getElementById('eld-cc-scale-css');if(!cs){cs=cd.createElement('style');cs.id='eld-cc-scale-css';}cd.head.appendChild(cs);cs.textContent=ccCss;}}}catch(e){}try{if(ifrs[i].contentWindow)ifrs[i].contentWindow.postMessage({type:'eld_ui_scale',scale:n},'*');}catch(e){}}}catch(e){}
}
function applyUiScale(scArg){
var sc=(typeof scArg==='number'&&isFinite(scArg))?Math.max(0.8,Math.min(1.6,Math.round(scArg*20)/20)):getUiScale();
var barSc=Math.max(0.85,Math.min(1.30,Math.round(sc*20)/20));
try{
doc.documentElement.style.setProperty('--eld-ui-scale',String(sc));
doc.documentElement.style.setProperty('--eld-bar-sc',String(barSc));
}catch(e){}
var stId='eld-ui-scale-css',stEl=doc.getElementById(stId);
if(!stEl){stEl=doc.createElement('style');stEl.id=stId;}
doc.head.appendChild(stEl);
if(Math.abs(sc-1)<0.005){
stEl.textContent='';
}else{
var sStr=String(sc);
var spBaseW=isPcUi()?600:390;
var spMaxPx=Math.round(spBaseW*Math.max(1,Math.min(sc,1.35)));
var hbW=Math.round(600*Math.min(sc,1.3)),mapW=Math.round(880*Math.min(sc,1.25));
var fzSp=(11.5*sc).toFixed(2)+'px',fzBr=(13*sc).toFixed(2)+'px',fzSm=(10.5*sc).toFixed(2)+'px',fzXs=(10*sc).toFixed(2)+'px';
stEl.textContent=[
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
syncIframesScale(sc);
var pctEl=doc.getElementById('eld-uisc-pct');if(pctEl)pctEl.textContent=Math.round(sc*100)+'%';
var rngEl=doc.getElementById('eld-uisc-rng');if(rngEl)rngEl.value=String(Math.round(sc*100));
var btns=doc.querySelectorAll('#eld-ui-modal .eld-uisc-pre');
for(var bi=0;bi<btns.length;bi++){btns[bi].classList.toggle('on',Number(btns[bi].getAttribute('data-sc'))===Math.round(sc*100));}
if(uiBtn){var _pcL=isPcUi()?'💻':'📱',_mL=getUiMode(),_baseL=_mL==='auto'?(_pcL+'自动'):(_mL==='pc'?'💻PC':'📱手机');uiBtn.title='排版与UI缩放（当前：'+_baseL+' · '+Math.round(sc*100)+'%，点击打开设置）';}
if(typeof ensureInView==='function')setTimeout(ensureInView,30);
}
function setUiScale(sc){
var v=Math.max(0.8,Math.min(1.6,Math.round(Number(sc)*20)/20));
try{topWin.localStorage.setItem('eld_ui_scale',String(v));}catch(e){}
applyUiScale(v);
}
function setUiMode(m){
if(m!=='auto'&&m!=='pc'&&m!=='mob')return;
try{topWin.localStorage.setItem('eld_ui_mode',m);}catch(e){}
applyUiMode();
applyUiScale();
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
box.style.left = 'auto'; box.style.top = 'auto'; box.style.right = '10px'; box.style.bottom = '84px';
try { topWin.localStorage.removeItem('eld_bgm_pos'); } catch (e) {}
return null;
}
var maxL = Math.max(6, vw - bw - 6);
var maxT = Math.max(6, vh - bh - 6);
var cl = Math.round(Math.min(Math.max(6, left), maxL));
var ct = Math.round(Math.min(Math.max(6, top), maxT));
box.style.left = cl + 'px'; box.style.top = ct + 'px'; box.style.right = 'auto'; box.style.bottom = 'auto';
return { left: cl, top: ct };
}
function ensureInView() {
var vp = getSafeViewport(), vw = vp.vw, vh = vp.vh;
var r = box.getBoundingClientRect();
if (!vw || !vh || !r.width || !r.height) return;
var outOfBounds = (r.left < 6 || r.right > vw - 6 || r.top < 6 || r.bottom > vh - 6);
if ((box.style.left && box.style.left !== 'auto') || outOfBounds) {
var fixed = clampPos(r.left, r.top);
if (fixed && outOfBounds) {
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
setTimeout(ensureInView, 60);
setTimeout(ensureInView, 360);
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
function onRS() { if(typeof topWin.__eldApplyUiMode==='function')topWin.__eldApplyUiMode(); if(typeof topWin.__eldApplyUiScale==='function')topWin.__eldApplyUiScale(); ensureInView(); }
box.addEventListener('mousedown', function (e) { if (e.button === 0 && isDragTarget(e.target)) onDown(e.clientX, e.clientY); });
box.addEventListener('touchstart', function (e) { if (e.touches && e.touches.length === 1 && isDragTarget(e.target)) onDown(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
doc.addEventListener('mousemove', onMM);
doc.addEventListener('mouseup', onUp);
doc.addEventListener('touchmove', onTM, { passive: true });
doc.addEventListener('touchend', onUp);
topWin.addEventListener('resize', onRS);
if (topWin.visualViewport) topWin.visualViewport.addEventListener('resize', onRS);
topWin.__eldBgmOff = function () {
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
ver: 80, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
if (old && old.getAttribute('data-v') === '7410') return;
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7410');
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.13.2实时实算'))+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.13.2 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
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
var _ELD_NPC_FAC={"赫卡蒂娅":"i","贝洛娜":"i","维尔加":"i","赛芙琳":"i","绯黛":"i","冥织":"i","烬灯":"i","莫莉亚":"i","灰笠":"i","刻尔维娅":"i","鸦瞳":"i","芙萝伦丝":"s","玛蒂尔达":"s","斯卡蕾特":"s","佩拉":"s","科琳娜":"s","奈丽雅":"s","阿米拉":"n","塔玛拉":"n","迦娜":"n","娜迪亚":"n","雅斯敏":"n","妮菲塔丽":"n","切莱丝特":"v","比安卡":"v","索蕾娅":"v","佩特拉":"v","缪琳":"v","洛蕾塔":"v","瓦妮莎":"v","珂赛特":"v","娜塔莎":"v","洛伦佐":"v","尼希尔":"m","蜜铃":"n","铃薇":"n","雪糯":"n","米霜":"n","青芽":"e","铃露":"e","空条馄饨":"d","莎拉":"m","娜娜":"d","小红":"d","艾拉丝":"d","艾莉希亚":"h","薇薇安":"h","蕾娜":"n","塞拉菲娜":"n","阿斯塔莉亚":"d","米娅":"d","卡琳娜":"d","莫甘娜":"m","贝阿朵莉丝":"m","莉莉姆":"m","赛西莉亚":"h","莫里斯":"h","莉莉安":"h","玛莎":"h","加雷斯":"h","菲奥娜":"h","露露":"h","卡蜜拉":"m","芙蕾雅":"m","丝缇娜":"m","巴尔萨泽":"m","希尔薇娅":"e","艾琳娜":"e","芙洛拉":"e","塞拉斯":"e","维多利亚":"d","巴克":"d","托比":"d","索林":"n","灰鼠":"n","克劳德":"n","露娜":"n","莉亚娜":"n","蕾欧娜":"n","巴顿":"n","奥菲莉亚":"h","伊莎贝拉":"h","莱拉":"h","可可":"n","芙兰卡":"n","艾薇琳":"h","奥萝拉":"e","诺薇娅":"n","夏洛特":"s","克洛伊":"h","塞壬娜":"s","帕芙":"s","萨菲拉":"m","希尔菲":"n","露蜜儿":"m","布蕾尔":"n","克蕾雅":"h","洛琳":"h","赛琳":"h","索菲亚":"h","诺拉":"h","绯莉娅":"d","莉薇娅":"d","雷娜塔":"d","塞薇拉":"m","瓦伦蒂娜":"m","梅菲丝":"m","芬里尔娅":"m","艾尔菲娜":"e","洛蕾莱":"s","掌柜白露":"n","绯夜":"n","希娅":"s","莉兹":"m","艾丝特尔":"d","爱茵莱斯特":"d","卡珊德拉":"h","格温多琳":"h","艾莉诺":"h","洛兰":"h","科莱特":"h","奥古斯都":"h","罗莎琳德":"n","温蒂":"n","蕾雯":"n","扎哈拉":"n","阿斯特丽德":"s","玛格达":"n","赫莲娜":"h","希尔达":"h","贝琳达":"h","玛琳娜":"s","阿黛尔":"h","瓦尔基娅":"m","西格莉德":"m","涅菲莉娅":"m","阿莱莎":"m","索兰雅":"d","瓦莱丽亚":"d","布伦希尔德":"d","赛蕾娜":"n","黛安娜":"h","塞西尔":"s","萝丝":"s","维拉":"n","瓦伦":"h","蕾蒂西亚":"m","芙蕾丝":"d","奥德里奇":"h","朱迪思":"h","克劳迪娅":"h","维奥莱特":"h","米拉贝尔":"h","米拉蕾娅":"s","维斯珀·暗潮":"m","巴博萨":"s","卡特琳娜":"s","潜渊老杰克":"s","卢克蕾齐娅":"m","老木匠汉克":"n","妮可拉":"m","希露":"h","菲尔":"e","露西娅":"h","奥蕾莉丝":"d","伊芙琳":"m","希尔芙":"e","塞莱斯蒂娅":"s","阿斯特拉":"n","米蕾娅":"h","贝拉":"h","修女艾玛":"h","梅琳":"n","琴音":"n","莉莉丝":"m","瑟琳娜":"m","维克托":"m","薇尔":"m","克拉拉":"h","老约翰":"s","霜翼":"d","莫瑞丝":"n","夜璃":"n","蕾拉妮":"n","蒂芙尼":"m","黛西":"m","布伦达":"n","雪绒":"n","风铃":"n","米露":"c","翠蔓":"n","赤璃":"m","希波吕忒":"n","米莉亚":"n","阿塔兰忒":"n","伊丽丝":"n","维蕾娜":"d","露米娜":"d","缇娅":"d","莓糖":"d","巴尔克":"d","绯晶":"d","珀光":"d","赤岩":"d","翠鳞":"m","汐雅":"m","糯糯":"m","玛格丽特":"h","克莱尔":"h","安洁":"h","佩妮":"h","叽咕":"n","洛蒂":"n","菲莉丝":"h","珊妮":"s","芷兰":"n","枫影":"n","露芽":"n","银枝":"n","粟米":"h","烈影":"h","白果":"h","小铛":"m","幽璃":"m","织月":"m","莹泡":"m","绯蕊":"n","晴羽":"n","沙琳":"n","星璃":"c","幽纱":"m","炽绒":"n","凛晶":"n","碎岩":"m","瑶瑶":"n","塞勒涅":"c","星岚":"c","璃月":"c","星遥":"c","绵朵":"c","绒雪":"c","诺克蒂娅":"d","菲雪":"d","伊瑟琳":"d","灵罗娃娃":"h","格温":"h","米莉":"h","雪莉":"d","烬翼":"d","卡洛琳":"s","玛拉基":"m","德拉科":"m","莫德":"m","艾玛":"h","白露":"n","汉克":"n","老杰克":"s","维斯珀":"m","泡芙":"s","小泡芙":"s","格雷":"n","艾斯特尔":"d","塞西莉亚":"h","赛勒涅":"c","赛壬娜":"s","赛拉菲娜":"n","赛拉斯":"e","赛西尔":"s","赛薇拉":"m","塞琳":"h","塞蕾娜":"n","希尔薇":"e","艾尔菲":"e","银枝婆婆":"n","阿瑶":"n","贝阿特丽丝":"m","维蕾娜·圣罗兰":"d","艾莉希亚·圣瓦伦丁":"h","奥蕾莉丝·蒂娜":"d","贝拉·冯·海因茨":"h","洛兰伯爵":"h","玛莎大婶":"h","大副老约翰":"s","珊瑚姬":"s","诺艾尔":"h","露丝卡":"d","薇奥拉":"e","汐琳":"s","瑟兰":"m","瑟莉丝":"d","法芙娜":"d","莫妮卡":"n","温妮":"h","格蕾塔":"s","艾米雅":"h","丝黛拉":"m","布兰琪":"h","奥莉薇亚":"e","伊索尔德":"h","凯瑟琳":"h","尤菲":"m","希尔瓦娜":"e","卡西娅":"m","海伦娜":"s","星汐":"c","阿丽亚":"c","维罗妮卡":"m","米洛拉":"s","艾尔莎":"n","伊莲娜":"n","绯雪圣礼使":"h","圣诞老人":"h","女圣诞老人":"h","莉薇":"e","塞拉菲尔":"c","奥蕾拉":"c","玛尔戈斯":"m","伊芙蕾":"m","克洛维斯":"m","维斯塔":"m","墨尔维斯":"m","卡拉":"m","阿撒托莉":"m","玛尔菲":"m","梅根":"h","花婆梅根":"h","麦饼摊阿婆":"h","鲍勃":"n","车夫鲍勃":"n","老车夫":"n","艾达":"h","卖花婆":"h","鹿裔卖花婆":"h","皮特":"h","鞋匠皮特":"h","老修鞋匠":"h","达伦":"h","码头工达伦":"h","里昂":"n","吟游诗人里昂":"n","阿杏":"s","渔娘阿杏":"s","老吉姆":"s","吉姆":"s","奥莉":"e","露西尔":"h","克里斯汀":"m","赫斯缇亚":"d","克莉丝塔":"d","雷欧妮":"d","阿芙罗拉":"d","伊格妮丝":"d","西尔维娜":"d","索拉娅":"d","莉丝贝特":"m","芭芭拉":"n","德丽莎":"h","达芙妮":"n","尤金妮娅":"h","帕梅拉":"n","罗薇娜":"e","卡门":"s","法蒂玛":"m","娜奥米":"s","莎乐美":"m","米涅瓦":"v","奥黛丽":"m","罗克珊娜":"m","蕾吉娜":"d","耶洗别":"i"};topWin.__eldNpcFac=_ELD_NPC_FAC;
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
if(ps.length<7)return null;
if(/^门店|业态[：:]|店长[：:]|货源[：:]|定价[：:]/.test(inner))return null;
var kind=/泊位[：:]|港誉[：:]|港建[：:]|港规[：:]/.test(inner)?'prt':(/船体[：:]|船员[：:]|周航运利[：:]|船规[：:]/.test(inner)?'sea':(/魔威[：:]|魔仆[：:]|巢规[：:]|魔窟[：:]|魔巢/.test(inner)?'lair':(/龙威[：:]|巢律[：:]|宝窟[：:]/.test(inner)?'drg':(/采血领民[：:]|供血仆[：:]|血律[：:]/.test(inner)?'bld':(/雇员[：:]|商誉[：:]|商规[：:]/.test(inner)?'shp':(/自治法[：:]|自由自治领|化外领|自由王城/.test(inner)?'free':(/(?:^|[|｜])领民[：:]/.test(inner)?'est':'')))))));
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
est:[['farm','良田麦海',250,20,/麦田|良田|农田/],['horse','战马牧场',350,50,/战马|牧马|养马/],['pasture','畜牧牧场',300,30,/牧场|畜牧|长毛羊|羊群|奶牛/],['vine','月光葡萄园',600,80,/葡萄|酒坊/],['herb','药草温室',500,70,/药草|药田|温室/],['forge','锻造熔炉',300,60,/熔炉|铁匠/],['quarry','伐木采石场',280,40,/伐木|采石/],['market','领地集市',450,80,/集市|商栈/],['barrack','骑士兵营',0,100,/兵营/],['dtower','驯龙高塔',0,150,/驯龙高塔/]],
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
else if(/^(?:领民|采血领民|供血仆|雇员|眷属|亚龙|船员|魔仆|魔物)[：:]/.test(sg)){var pm=sg.match(/(\d+)/);if(pm)pop=parseInt(pm[1],10);}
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
var arr=Array.isArray(allRaw)?allRaw:[];
var hL=arr.some(function(x){return /(?:领民|采血领民|供血仆|龙威|魔威|魔仆|巢规|自治法|自由自治领|自由王城|血律)[：:]/.test(String(x||''));});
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
var _curLocT=String((typeof gV==='function'?gV('loc',''):'')||'');
var _curRcT=String((typeof gV==='function'?gV('race',''):'')||'');
var _curArmT=String((typeof gV==='function'?gV('arm',''):'')||'');
var _curStT=String((typeof gV==='function'?gV('st',''):'')||'');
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
var _hasGovEst=!!(_astR&&(_astR.querySelector('.eld-ac-est,.eld-ac-shp,.eld-ac-bld,.eld-ac-drg,.eld-ac-sea,.eld-ac-prt,.eld-ac-lair,.custom-eld-ac-est,.custom-eld-ac-shp,.custom-eld-ac-bld,.custom-eld-ac-drg,.custom-eld-ac-sea,.custom-eld-ac-prt')||(_hasAnyAsset&&!_hasRetailShop)));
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
var _stL=getLatestStat();topWin.__eldLastStatObj=_stL;var _allA=Array.isArray(_stL&&_stL.不动资产)?_stL.不动资产:[];
var _bizL=(_stL&&_stL.声望&&_stL.声望.商界!=null)?Number(_stL.声望.商界):0;
var _rawM=_allA.find(function(x){return String(x||'').split('{')[0].trim()===assetNmC;})||_allA[eci];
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
}else if(kind==='est'&&ps.length>=7){
var cls='eld-ac-est',ic='🏰',mL='民心',revIc='💰';
if(/魔威[：:]|魔仆[：:]|巢规[：:]|魔窟[：:]|魔巢/.test(mm[2])){cls='eld-ac-lair';ic='👹';mL='魔威';revIc='👹';}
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
if(/^(?:领民|魔仆|眷属|采血领民|雇员|船员|泊位)$/.test(kk)){_bPopL=kk;_bPop=vv;}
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
var _ELD_PORTRAIT_ALIAS={"Florence":"芙萝伦丝","碧波领航员":"芙萝伦丝","Matilda":"玛蒂尔达","绯焰炮娘":"玛蒂尔达","Scarlett":"斯卡蕾特","黑帆魅影":"斯卡蕾特","Pella":"佩拉","珊瑚拾宝娘":"佩拉","Corinna":"科琳娜","蒸汽兔匠":"科琳娜","Nereia":"奈丽雅","浪涛吟唱者":"奈丽雅","Amira":"阿米拉","星井观星巫女":"阿米拉","Tamara":"塔玛拉","烈阳锻炉之狮":"塔玛拉","Janna":"迦娜","琥珀盐泉老板娘":"迦娜","Nadia":"娜迪亚","残帆毒蝎姬":"娜迪亚","Yasmin":"雅斯敏","丝路驼铃领队":"雅斯敏","Nefertari":"妮菲塔丽","沉沙守陵圣女":"妮菲塔丽","Lucille":"露西尔","圣银守誓者":"露西尔","Christine":"克里斯汀","绯烬女爵":"克里斯汀","流浪剑士巫妖":"尼希尔","晨露守铃娘":"蜜铃","巡原采盐娘":"铃薇","寒冰抱坛兔":"雪糯","冰窖守酒师":"米霜","橡果怪力妖精":"青芽","铃兰哭包药灵":"铃露","Nihil":"尼希尔","余生剑士":"尼希尔","Miling":"蜜铃","Lingwei":"铃薇","Xuenuo":"雪糯","Mishuang":"米霜","Qingya":"青芽","Linglu":"铃露","馄饨":"空条馄饨","Sarah":"莎拉","赤狼女王":"莎拉","Nana":"娜娜","小红":"娜娜","灵罗娃娃":"格温","艾玛":"修女艾玛","白露":"掌柜白露","汉克":"老木匠汉克","老杰克":"潜渊老杰克","维斯珀":"维斯珀·暗潮","泡芙":"帕芙","小泡芙":"帕芙","格雷":"灰鼠","艾斯特尔":"艾丝特尔","塞西莉亚":"赛西莉亚","赛勒涅":"塞勒涅","赛壬娜":"塞壬娜","赛拉菲娜":"塞拉菲娜","赛拉斯":"塞拉斯","赛西尔":"塞西尔","赛薇拉":"塞薇拉","塞琳":"赛琳","塞蕾娜":"赛蕾娜","希尔薇":"希尔薇娅","艾尔菲":"艾尔菲娜","银枝婆婆":"银枝","阿瑶":"瑶瑶","贝阿特丽丝":"贝阿朵莉丝","维蕾娜·圣罗兰":"维蕾娜","艾莉希亚·圣瓦伦丁":"艾莉希亚","奥蕾莉丝·蒂娜":"奥蕾莉丝","贝拉·冯·海因茨":"贝拉","洛兰伯爵":"洛兰","玛莎大婶":"玛莎","大副老约翰":"老约翰","珊瑚姬":"米拉蕾娅","绯雪圣礼使":"诺艾尔","圣诞老人":"诺艾尔","女圣诞老人":"诺艾尔","莉薇":"奥莉薇亚","奥莉":"奥莉薇亚","花婆梅根":"梅根","麦饼摊阿婆":"梅根","车夫鲍勃":"鲍勃","老车夫":"鲍勃","卖花婆":"艾达","鹿裔卖花婆":"艾达","鞋匠皮特":"皮特","老修鞋匠":"皮特","码头工达伦":"达伦","吟游诗人里昂":"里昂","渔娘阿杏":"阿杏","吉姆":"老吉姆","绯冠魅皇":"莉丝贝特","法莉谢尔":"莉丝贝特","赤狱女王":"赫卡蒂娅","赤曜焚冠":"赫卡蒂娅","黑曜大锻主":"维尔加","暗砂摆渡主":"冥织","星门大狱长":"刻尔维娅","审讯女官":"赛芙琳","绯伞女大公":"莫莉亚","赤冠圣焰":"赫斯缇亚","白雪圣咏":"克莉丝塔","黑曜圣雷":"雷欧妮","晨辉双圣":"阿芙罗拉","熔雷女爵":"伊格妮丝","极夜星冰":"西尔维娜","圣渊暗冕":"索拉娅","断骨债母":"芭芭拉","伪善白莲":"德丽莎","血账修女":"德丽莎","欺雪绿茶":"达芙妮","剥皮金丝雀":"尤金妮娅","坠崖笑鸦":"帕梅拉","枯叶疯精":"罗薇娜","赤海剥帆":"卡门","沙海榨水":"法蒂玛","溺歌暗礁":"娜奥米","黑蛛毒寡妇":"莎乐美","碎瓷毒娘":"米涅瓦","血浴屠爵":"奥黛丽","篡魂冰后":"罗克珊娜","暴虐赤鳞":"蕾吉娜","赤链焚魂":"耶洗别"};
var _ELD_PORTRAIT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["丝缇娜","伊丽丝","伊瑟琳","伊芙琳","伊莎贝拉","佩妮","修女艾玛","克劳德","克劳迪娅","克拉拉","克洛伊","克莱尔","克蕾雅","凛晶","加雷斯","卡洛琳","卡特琳娜","卡珊德拉","卡琳娜","卡蜜拉","卢克蕾齐娅","可可","叽咕","塞勒涅","塞壬娜","塞拉斯","塞拉菲娜","塞莱斯蒂娅","塞薇拉","塞西尔","夏洛特","夜璃","奥古斯都","奥德里奇","奥菲莉亚","奥萝拉","奥蕾莉丝","妮可拉","安洁","小铛","巴克","巴博萨","巴尔克","巴尔萨泽","巴顿","布伦希尔德","布伦达","布蕾尔","希娅","希尔芙","希尔菲","希尔薇娅","希尔达","希波吕忒","希露","帕芙","幽璃","幽纱","德拉科","扎哈拉","托比","掌柜白露","星岚","星璃","星遥","晴羽","朱迪思","枫影","格温","格温多琳","梅琳","梅菲丝","汐雅","沙琳","洛兰","洛琳","洛蒂","洛蕾莱","涅菲莉娅","温蒂","潜渊老杰克","灰鼠","炽绒","烈影","烬翼","爱茵莱斯特","玛拉基","玛格丽特","玛格达","玛琳娜","玛莎","珀光","珊妮","琴音","瑟琳娜","瑶瑶","璃月","瓦伦","瓦伦蒂娜","瓦尔基娅","瓦莱丽亚","白果","碎岩","科莱特","米娅","米拉蕾娅","米拉贝尔","米莉","米莉亚","米蕾娅","米露","粟米","糯糯","索兰雅","索林","索菲亚","织月","绒雪","绯夜","绯晶","绯莉娅","绯蕊","维克托","维多利亚","维奥莱特","维拉","维斯珀·暗潮","维蕾娜","绵朵","缇娅","罗莎琳德","翠蔓","翠鳞","老木匠汉克","老约翰","艾丝特尔","艾尔菲娜","艾拉丝","艾琳娜","艾莉希亚","艾莉诺","艾薇琳","芙兰卡","芙洛拉","芙蕾丝","芙蕾雅","芬里尔娅","芷兰","莉亚娜","莉兹","莉莉丝","莉莉姆","莉莉安","莉薇娅","莓糖","莫德","莫瑞丝","莫甘娜","莫里斯","莱拉","莹泡","菲奥娜","菲尔","菲莉丝","菲雪","萝丝","萨菲拉","蒂芙尼","蕾娜","蕾拉妮","蕾欧娜","蕾蒂西亚","蕾雯","薇尔","薇薇安","西格莉德","诺克蒂娅","诺拉","诺薇娅","贝拉","贝琳达","贝阿朵莉丝","赛琳","赛蕾娜","赛西莉亚","赤岩","赤璃","赫莲娜","银枝","阿塔兰忒","阿斯塔莉亚","阿斯特丽德","阿斯特拉","阿莱莎","阿黛尔","雪绒","雪莉","雷娜塔","霜翼","露娜","露米娜","露芽","露蜜儿","露西娅","露露","风铃","黛安娜","黛西","诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆","露西尔","克里斯汀","空条馄饨","莎拉","娜娜","尼希尔","蜜铃","铃薇","雪糯","米霜","青芽","铃露","芙萝伦丝","玛蒂尔达","斯卡蕾特","佩拉","科琳娜","奈丽雅","阿米拉","塔玛拉","迦娜","娜迪亚","雅斯敏","妮菲塔丽","切莱丝特","比安卡","索蕾娅","佩特拉","缪琳","洛蕾塔","瓦妮莎","珂赛特","娜塔莎","洛伦佐"]);
var _ELD_PORTRAIT2_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆"]);
function _eldIsPortraitCdnOn(){
try{var v=topWin.localStorage.getItem('eld_vn_cdn');if(v==='1')return true;if(v==='0')return false;}catch(e){}
return !!_ELD_PORTRAIT_CDN_ENABLED;
}
if(_ELD_P5_COMMIT){Object.keys(_ELD_PORTRAIT5_SET).forEach(function(k){_ELD_PORTRAIT_SET[k]=1;});}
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
topWin.__eldP5Active=!!_ELD_P5_COMMIT;
topWin.__eldRmActive=!!_ELD_RM_COMMIT;
topWin.__eldRmSet=_ELD_RM_SET;
topWin.__eldPortraitAlias=_ELD_PORTRAIT_ALIAS;
try{if(!topWin.__eldNai5Mf||!topWin.__eldNai5bMf)setTimeout(function(){_eldFetchNai5Manifest(false);},300);}catch(e){}
topWin.__eldFacTheme=_ELD_FAC_THEME;
var _ELD_LOC_BASES=_ELD_PORTRAIT_BASES.map(function(u){return u.replace('/portraits/','/locations/');});
var _ELD_LOC_MATCH=[["inf_crimson_palace", "inf_crimson_palace", "赤曜黑曜王庭·猩红悬宫", "猩红悬宫|赤曜黑曜王庭|赤曜王庭|血契枢密殿", "i"],["bld_inf_arena", "bld_inf_arena", "赤血斗技剧场", "赤血斗技剧场|赤血斗技场", "i"],["inf_ash_citadel", "inf_ash_citadel", "灰烬熔炉大城·焦铜皇都", "灰烬熔炉大城|焦铜皇都|千炉铁坊|余烬长街", "i"],["bld_inf_bathhouse", "bld_inf_bathhouse", "炭渊赤泉馆·焦骨炙酒坊", "炭渊赤泉馆|炭渊赤泉|焦骨炙酒坊", "i"],["est_inf_manor", "est_inf_manor", "灰烬黑曜公馆", "灰烬黑曜公馆|黑曜公馆", "i"],["inf_ashen_ferry", "inf_ashen_ferry", "暗砂渡口·魂灯镇", "暗砂渡口|魂灯镇|灰河码头", "i"],["bld_inf_ledger_hall", "bld_inf_ledger_hall", "往生账房·静默灯馆", "往生账房|静默灯馆", "i"],["inf_crimson_spores", "inf_crimson_spores", "绯伞菌都·暗红孢林", "绯伞菌都|暗红孢林|红伞集", "i"],["inf_gray_mycelium", "inf_gray_mycelium", "灰烬枯菌谷", "灰烬枯菌谷|枯菌谷", "i"],["inf_obsidian_gate", "inf_obsidian_gate", "黑曜星门回廊·焦铁要塞", "黑曜星门回廊|焦铁要塞|星门海关", "i"],["inf_basalt_abyss", "inf_basalt_abyss", "玄武岩熔柱深渊·炭骨矿场", "玄武岩熔柱深渊|玄武岩熔柱|炭骨矿场", "i"],["inf_starfall_wastes", "inf_starfall_wastes", "古星陨焦土·残骸战堡", "古星陨焦土|残骸战堡|星陨焦土", "i"],["inf_magma_sea", "inf_magma_sea", "熔岩暗海·焦铁浮岛", "熔岩暗海|焦铁浮岛|焦铁浮舟", "i"],["inf_blood_bazaar", "inf_blood_bazaar", "无尽血契暗市·暗炉地下街", "无尽血契暗市|暗炉地下街|地狱黑市", "i"],["dg_bloodcrypt","dg_bloodcrypt","六阶·猩红灾厄血狱","猩红灾厄血狱|永夜沉骨回廊|猩红血狱","m"],["dg_goldtomb","dg_goldtomb","七阶·沉沙黄金太阳王陵","沉沙黄金太阳王陵|黄金太阳王陵|太阳王陵","n"],["dg_abyssal_trench","dg_abyssal_trench","八阶·海渊归墟古神殿","海渊归墟|沉没古神殿|归墟海眼","s"],["dg_celestial_vault","dg_celestial_vault","九阶·苍穹星蚀裁决圣殿","苍穹星蚀|旧约裁决圣殿|星蚀裁决圣殿","c"],["wonder_abyssalthrone","wonder_abyssalthrone","太古魔渊王座","太古魔渊王座|魔渊王座","m"],["bld_star_well_obs","bld_star_well_obs","星月古井·黄铜星盘观星井台","观星井台|星盘井台|星月古井.*观星","n"],["bld_lion_forge","bld_lion_forge","红岩狮垒·烈阳锻火坛","烈阳锻火坛|崖壁比武台|红岩.*锻炉","n"],["bld_salt_baths","bld_salt_baths","琥珀盐泉·七彩钙化盐池","七彩钙化盐池|钙化盐池|玫瑰盐晒场|草药搓盐浴","n"],["bld_bone_tavern","bld_bone_tavern","枯骨沙峡·残帆黑市酒馆","残帆黑市酒馆|残帆酒馆|巨兽肋骨.*酒馆","m"],["ven_blackswan_reef","ven_blackswan_reef","维涅齐亚·黑天鹅暗礁泊地","黑天鹅暗礁|黑天鹅夜船|黑天鹅号","v"],["ven_jelly_atoll","ven_jelly_atoll","维涅齐亚·海月珊瑚环礁","海月珊瑚环礁|海月浅湾","v"],["ven_doge_plaza","ven_doge_plaza","维涅齐亚·圣星钟楼总督广场","圣星钟楼|白镜总督广场|白镜总督府|总督广场","v"],["ven_auction_house","ven_auction_house","维涅齐亚·星镜跨洋大拍卖行","星镜跨洋大拍卖行|星镜拍卖行|星镜金行","v"],["ven_opera_house","ven_opera_house","维涅齐亚·镜海假面大歌剧院","镜海假面大歌剧院|镜海歌剧院|假面大剧院|假面歌剧院","v"],["ven_glass_island","ven_glass_island","维涅齐亚·炽窑星琉璃工坊岛","炽窑星琉璃|星琉璃岛|炽窑工坊","v"],["ven_silver_harbor","ven_silver_harbor","维涅齐亚·银雾西港","银雾西港|维涅齐亚.*西港","v"],["ven_horizon_tower","ven_horizon_tower","维涅齐亚·望彼岸巨灯塔","望彼岸巨灯塔|望彼岸灯塔|东岸远征栈桥|远征栈桥","v"],["ven_shadow_alley","ven_shadow_alley","维涅齐亚·锈铃水巷暗市","锈铃水巷|沉潮暗阁|鸦面会|黑天鹅暗礁|黑天鹅号|黑天鹅夜船","v"],["ven_canal_villa","ven_canal_villa","维涅齐亚·运河水阁与水上商馆","运河水阁|水上商馆|水阁私产","v"],["ven_sunken_ruins","ven_sunken_ruins","维涅齐亚·潮汐沉城水底遗迹","潮汐沉城|白玉水底遗迹|沉城遗迹|沉没古水城|海月珊瑚环礁|海月浅湾","v"],["ven_grand_canal","ven_grand_canal","维涅齐亚·黄金拱桥大运河","黄金拱桥|维涅齐亚|镜海白城|镜海自由群岛|大运河","v"],["est_baron_west","est_baron_west","晨露领·白石男爵庄园","晨露领|白石男爵庄园|白石男爵堡","h"],["est_viscount_mid","est_viscount_mid","银溪南岸·子爵商道庄园","银溪南岸|子爵商道庄园|狮心子爵堡","h"],["est_count_inner","est_count_inner","紫薇晴坡·伯爵大庄园","紫薇晴坡|伯爵大庄园|紫薇晴坡伯爵堡","h"],["est_holy_grant","est_holy_grant","白百合圣赐庄园","白百合圣赐庄园|白百合圣辉堡","h"],["est_holydk_fort","est_holydk_fort","圣焰龙堡大领","圣焰龙堡","d"],["est_freehold","est_freehold","灰风自由自治领·灰风自由寨","灰风自由寨|灰风自由自治领|灰风自由领","n"],["est_drg_cliff","est_drg_cliff","霜焰悬崖栖巢","霜焰悬崖栖巢|霜焰栖巢","d"],["est_drg_keep","est_drg_keep","赤曜秘窟龙堡","赤曜秘窟龙堡|赤曜龙堡","d"],["est_blood_manor","est_blood_manor","绯雾暗夜庄园·绯雾血堡","绯雾暗夜庄园|绯雾血堡|绯雾庄园","m"],["est_shop_mid","est_shop_mid","金穗微风商行","金穗微风商行","n"],["est_guild_cross","est_guild_cross","鎏金驼铃商行","鎏金驼铃商行","n"],["est_ship_sloop","est_ship_sloop","“星帆号”单桅武装快船","星帆号","s"],["est_ship_brig","est_ship_brig","“破浪号”双桅武装商船","破浪号","s"],["dg_mossmine","dg_mossmine","一阶·苔石狼嗥古矿窟","苔石狼嗥古矿窟|苔石矿窟|荒草狼穴|废弃苔藓矿洞|灰岩狼穴","n"],["dg_sluice","dg_sluice","二阶·潮蚀沉钟旧水闸","潮蚀沉钟旧水闸|沉钟旧闸|沉船旧闸|断塔毒蛛地窟","s"],["dg_sunspire","dg_sunspire","三阶·炽沙日轮太阳碑廊","炽沙日轮太阳碑廊|灼沙太阳碑廊|太阳碑廊|炽沙碑廊","d"],["dg_frostlair","dg_frostlair","四阶·冰脊古龙眠寒窟","冰脊古龙眠寒窟|冰脊古代龙眠秘窟|古龙眠寒窟|冰脊寒窟","d"],["dg_starabyss","dg_starabyss","五阶·太古星辉裂隙深渊","太古星辉裂隙深渊|星辉裂隙深渊|深渊裂隙地窟","c"],["abyss_canyon","abyss_canyon","深渊峡谷 · 堕落龙渊","深渊峡谷|极北深渊裂谷|堕落龙渊|诺克蒂娅的龙巢","d"],["und_prison","und_prison","铁棘塔B1潮汐水牢","铁棘塔.*水牢|潮汐水牢|B1.*水牢","h"],["bld_broken_spear","bld_broken_spear","罗布尔·断矛酒馆","断矛酒馆|断矛酒肆|罗布尔酒馆","n"],["bld_silver_bell","bld_silver_bell","圣都·银铃旅店","银铃旅店|“银铃”旅店","h"],["bld_broken_anchor","bld_broken_anchor","潮风港·断锚水手酒馆","断锚水手酒馆|断锚酒馆","s"],["bld_bridge_inn","bld_bridge_inn","银溪渡·桥头旅店","桥头旅店","h"],["bld_shadow_lounge","bld_shadow_lounge","夜宴王都·星月暗影酒廊","星月暗影酒廊|暗影集市酒廊|暗影酒廊","m"],["bld_royal_palace","bld_royal_palace","圣都·圣辉皇宫与蔷薇御花园","圣辉皇宫|蔷薇御花园","h"],["bld_grand_cathedral","bld_grand_cathedral","圣都·大圣堂中枢与白百合禁区","大圣堂|白百合禁区|圣母寝殿|白荆棘圣殿","h"],["bld_guild_hq","bld_guild_hq","圣都·冒险者协会总署(星盘母殿)","冒险者协会总署|星盘母殿|圣都冒险者协会","h"],["bld_magic_academy","bld_magic_academy","圣都·皇家魔导学院与星象魔导塔","皇家魔导学院|星象魔导塔|魔导学院","h"],["bld_maid_manor","bld_maid_manor","圣都·白石专属女仆公馆","白石专属女仆公馆|白石女仆公馆|白石女仆协会总馆|女仆公馆","h"],["bld_dew_contract","bld_dew_contract","圣都·晨露自愿契约所","晨露自愿契约所|晨露契约所","h"],["bld_auction_hall","bld_auction_hall","圣都·鎏金穹顶大拍卖行","鎏金穹顶|大拍卖行|皇家商会总行|万国金秤大道","h"],["bld_ironthorn_prison","bld_ironthorn_prison","圣都·铁棘塔海崖重刑狱","铁棘塔","h"],["bld_gwen_shop","bld_gwen_shop","学者巷·莓霜针线屋","莓霜针线屋|甜心裁缝铺","h"],["bld_rusty_key","bld_rusty_key","罗布尔·锈钥匙地下黑市","锈钥匙|罗布尔黑市|地下黑市","n"],["bld_dwarf_forge","bld_dwarf_forge","黑炉街·索林矮人锻造坊","矮人锻造坊|铜须铁匠铺|黑炉街","n"],["bld_palemoon_keep","bld_palemoon_keep","血雾带·苍月孤堡","苍月孤堡","m"],["bld_elf_throne","bld_elf_throne","翡翠林海·精灵树冠王庭","树冠王庭|银叶王座|精灵王庭|精灵王宫","e"],["bld_obsidian_throne","bld_obsidian_throne","黑曜魔宫·绯月王座厅","绯月王座厅|黑曜魔宫(?!·夜宴王都)","m"],["bld_molten_hall","bld_molten_hall","赤焰王庭·熔金殿堂","熔金殿堂|龙眠黑曜宫|玫瑰露台","d"],["und_sewer","und_sewer","圣都旧城排水道·古墓","地下排水道|旧城排水道|旧城区排水道|圣都排水道|沉钟暗市|旧日地下墓穴","h"],["und_crack","und_crack","黑暗森林地裂暗道","地裂暗道|黑曜地裂","m"],["und_blood","und_blood","绯雾暗渠秘道","绯雾暗渠|苍月秘道","m"],["und_drow","und_drow","幽暗地渊·黑曜蕈城","黑曜蕈城|幽暗地渊|暗月渊都|主母议会殿","m"],["und_temple","und_temple","沉没星辉神殿地下裂隙","沉没星辉神殿|星辉裂隙深渊|星辉祭坛","c"],["bld_bell_tree","bld_bell_tree","绯铃花海 · 听风铃树","听风铃树|听风古树|听风铃","n"],["bld_honey_gallery","bld_honey_gallery","绯铃花海 · 晒蜜玻璃廊","晒蜜玻璃廊|原木风栅|晒蜜廊","n"],["bld_salt_pavilion","bld_salt_pavilion","绯铃花海 · 岩盐石桌花亭","岩盐石桌花亭|岩盐花亭|石桌花亭","n"],["bld_bell_village","bld_bell_village","绯铃花海 · 花藤角魔木屋群","花藤角魔木屋|悬铃风车廊|角魔木屋","n"],["bell_meadow","bell_meadow","绯铃花海 · 晨露牧风原","绯铃花海|晨露牧风原|绯铃角魔聚落","n"],["bld_mirror_ice","bld_mirror_ice","寒镜雪洼 · 寒镜蓝冰台","寒镜蓝冰台|蓝冰台|镜面冰台","n"],["bld_snow_brewery","bld_snow_brewery","寒镜雪洼 · 霜米冰窟酒坊","霜米冰窟酒坊|冰窟酒坊|雪兔酿酒坊","n"],["bld_frost_rice","bld_frost_rice","寒镜雪洼 · 冰泉雪米梯田","冰泉雪米梯田|雪米梯田|雪米田","n"],["bld_rabbit_igloo","bld_rabbit_igloo","寒镜雪洼 · 毛皮雪屋群","雪兔毛皮雪屋|冰崖雪屋|雪兔雪屋","n"],["snow_rabbit_hollow","snow_rabbit_hollow","寒镜雪洼 · 霜米冰窟","寒镜雪洼|霜米冰窟|雪兔洼","n"],["bld_oak_dewhall","bld_oak_dewhall","铃兰荫林 · 巨橡树心集露厅","巨橡树心集露厅|树心集露厅|集露厅","e"],["bld_lily_moss","bld_lily_moss","铃兰荫林 · 铃兰晨露苔台","铃兰晨露苔台|晨露苔台|铃兰苔台","e"],["bld_pinecone_granary","bld_pinecone_granary","铃兰荫林 · 树顶松果储粮屋","树顶松果储粮屋|松果储粮屋|松果屋","e"],["bld_fairy_spring","bld_fairy_spring","铃兰荫林 · 萤火聚灵泉","萤火晨露聚灵泉|聚灵泉|花苞藤亭","e"],["lily_fairy_glade","lily_fairy_glade","铃兰荫林 · 橡果微光谷","铃兰荫林|橡果微光谷|妖精微光谷","e"],["amber_post","amber_post","风语长原 · 琥珀商道驿站","琥珀商道驿站|古巨石阵|琥珀驿站|风蚀巨石阵","n"],["sunken_temple","sunken_temple","风语长原 · 沉没星辉神殿遗迹","沉没星辉神殿遗迹|星辉神殿遗迹|星辉遗迹","n"],["wheat_bridge","wheat_bridge","风语长原 · 麦穗岗与断桥村","麦穗岗|断桥村","h"],["ash_outpost","ash_outpost","风语长原 · 灰烬营与蚀月哨","灰烬营|蚀月哨","m"],["moonlight_altar","moonlight_altar","翡翠林海 · 月光祭坛与生命泉眼","月光祭坛|生命泉眼|精灵圣泉","e"],["sigh_outpost","sigh_outpost","翡翠林海 · 叹息古林巡逻哨所","叹息古林|叹息巡逻哨所|精灵巡逻哨所","e"],["glow_flower_valley","glow_flower_valley","翡翠高原 · 荧光花谷","荧光花谷|星露花亭|月华共鸣灵池","e"],["mist_deer_valley","mist_deer_valley","翡翠高原 · 雾隐鹿谷","雾隐鹿谷|百草雾屋|苔藓茸角工坊|灵泉暖浴池","e"],["hot_spring_drg","hot_spring_drg","极北龙域 · 炽泉栖谷","炽泉栖谷|龙翼温泉镇|巨龙熔泉","d"],["rotbone_hills","rotbone_hills","荒野 · 腐骨地穴与灰岩丘陵","腐骨地穴|灰岩丘陵营地|灰岩丘陵","m"],["harpy_cliff","harpy_cliff","魔境东缘 · 风啸云崖与羽冠悬巢","风啸云崖|羽冠悬巢","n"],["slime_cavern","slime_cavern","无垠大平原地下 · 虹光钟乳溶洞","虹光钟乳溶洞|凝胶秘沼","m"],["dream_abyss","dream_abyss","永夜魔境 · 裂梦迷渊","裂梦迷渊","m"],["purple_mist_valley","purple_mist_valley","永夜魔境 · 紫雾幻谷与魅影庄园","紫雾幻谷|魅影庄园|夜昙幻梦汤屋","m"],["bone_wastes","bone_wastes","永夜魔境 · 永眠骸骨荒原与冥府骨殿","永眠骸骨荒原|冥府骨殿|骸骨荒原","m"],["bld_dawn_plaza","bld_dawn_plaza","圣都 · 青铜钟楼与晨曦广场","晨曦广场|青铜钟楼|白荆棘圣像","h"],["bld_healing_house","bld_healing_house","圣都 · 圣都施疗院","圣都施疗院|白百合救济院|施疗院","h"],["bld_inquisition","bld_inquisition","圣都 · 审判庭驻所","审判庭驻所|审判庭驻所|抑魔黑曜地牢","h"],["bld_goldscale_hq","bld_goldscale_hq","圣都 · 万国金秤大道与皇家商会总行","万国金秤大道|皇家商会总行|金秤大道","h"],["bld_knight_arena","bld_knight_arena","圣都 · 圣银骑士团演武场","圣银骑士团演武场|圣银演武场|骑士团校场","h"],["bld_grand_theater","bld_grand_theater","圣都 · 圣火湾大剧场","圣火湾大剧场|圣火大剧场","h"],["bld_royal_library","bld_royal_library","圣都 · 皇家大图书馆","皇家大图书馆|绯红丝绒夜宴沙龙|白石执事行会","h"],["bld_sunken_market","bld_sunken_market","圣都 · 下城沉钟暗市","沉钟暗市","h"],["bld_iron_shackle","bld_iron_shackle","罗布尔 · 南门泥街与“铁枷”奴隶场","铁枷奴隶场|南门泥街|铁枷商会|奴隶场","n"],["bld_robul_guild","bld_robul_guild","罗布尔 · 冒险者协会大厅","罗布尔冒险者协会|罗布尔协会|边境协会大厅","n"],["bld_graystone_market","bld_graystone_market","罗布尔 · 灰石百族杂货市","灰石百族杂货市|灰石杂货市|百族杂货市","n"],["bld_goldwheat_inn","bld_goldwheat_inn","橡木开拓镇 · “金麦穗”酒馆与早市","金麦穗酒馆|金麦穗|橡木早市","h"],["bld_drg_forge","bld_drg_forge","龙脊王城 · 火山地热锻造坊","地热锻造坊|万翼栖廊|龙脊锻坊|鎏金宝窟鉴赏行","d"],["bld_shadow_alchemy","bld_shadow_alchemy","夜宴王都 · 暗影炼金工坊","暗影炼金工坊","m"],["bld_mirage_tower","bld_mirage_tower","绯砂绿洲 · 千帆沙港与赤狐幻蜃楼","赤狐幻蜃楼|幻蜃楼","n"],["bld_core_anvil","bld_core_anvil","铁砧堡 · 地心天砧大熔炉","地心天砧|大熔炉","n"],["bld_star_library","bld_star_library","阿卡迪亚 · 星辉大书库","星辉大书库|星辉秘塔书库","n"],["bld_gear_wheel","bld_gear_wheel","科洛诺斯 · 星轨巨轮工坊","星轨巨轮","n"],["bld_alchemy_spire","bld_alchemy_spire","奥蕾莉亚 · 琉璃炼金圣塔","琉璃炼金圣塔|琉璃圣塔","h"],["bld_velvet_loom","bld_velvet_loom","维尔薇特 · 银梭纺都华服圣殿","华服圣殿|银梭纺都华服圣殿","h"],["bld_azure_feast","bld_azure_feast","蔚蓝港 · 东海饕餮渔火大食街","饕餮渔火|东海大食街|蔚蓝食街","s"],["bld_star_sanctum","bld_star_sanctum","星陨悬庭 · 星母圣殿内殿与母池","星母圣殿内殿|星辉母池|星穹王座","c"],["wonder_cathedral","wonder_cathedral","奇观 · 白百合星辉大圣堂","白百合星辉大圣堂","h"],["wonder_council","wonder_council","奇观 · 万族议会穹顶","万族议会穹顶","n"],["wonder_lighthouse","wonder_lighthouse","奇观 · 太古海神灯塔","太古海神灯塔","s"],["wonder_dragonhall","wonder_dragonhall","奇观 · 赤曜星辰龙殿","赤曜星辰龙殿","d"],["wonder_goldtower","wonder_goldtower","奇观 · 金秤圣贸总塔","金秤圣贸总塔","h"],["wonder_starship","wonder_starship","奇观 · 太古星帆旗舰核心","太古星帆核心|太古星帆旗舰","s"],["wonder_bloodtemple","wonder_bloodtemple","奇观 · 永夜绯月圣殿","永夜绯月圣殿","m"],["est_npc_ironoak","est_npc_ironoak","铁橡男爵庄园（加雷斯领）","铁橡男爵庄园|铁橡石堡","h"],["est_npc_crystal","est_npc_crystal","琉璃泉伯爵庄园（艾薇琳领）","琉璃泉伯爵庄园|琉璃泉庄园","h"],["est_npc_goldwheat","est_npc_goldwheat","金穗白玉公爵堡领（格温多琳领）","金穗白玉公爵堡|金穗白玉堡","h"],["est_npc_blackreef","est_npc_blackreef","黑礁海崖侯爵庄园（卡珊德拉领）","黑礁海崖侯爵庄园|黑礁海崖庄园","h"],["est_npc_eveningwine","est_npc_eveningwine","月光晚风子爵庄园（艾莉诺领）","月光晚风子爵庄园|月光晚风庄园","h"],["est_npc_silverbridge","est_npc_silverbridge","银桥伯爵河谷堡（洛兰领）","银桥伯爵河谷堡|银桥河谷堡","h"],["est_npc_whitelaw","est_npc_whitelaw","白石天平庄园（奥古斯都领）","白石天平庄园","h"],["est_npc_blackthorn","est_npc_blackthorn","黑荆棘巡礼庄园（薇薇安领）","黑荆棘巡礼庄园|圣银黑荆棘小堡","h"],["est_npc_whitedew","est_npc_whitedew","白露百合圣庄（赛西莉亚领）","白露百合圣庄","h"],["est_npc_whitelion","est_npc_whitelion","白狮曙光堡庄（克蕾雅领）","白狮曙光堡庄|白狮曙光堡","h"],["est_npc_dawnwind","est_npc_dawnwind","晨风羽箭猎庄（洛琳领）","晨风羽箭猎庄","h"],["est_npc_moonpigeon","est_npc_moonpigeon","月影白鸽小筑（赛琳领）","月影白鸽小筑","h"],["est_npc_goldstar","est_npc_goldstar","曜金星辉庄园（索菲亚领）","曜金星辉庄园","h"],["est_npc_quietbell","est_npc_quietbell","静铃符文小庄（诺拉领）","静铃符文小庄","h"],["est_sdc_red","est_sdc_red","赤焰圣冠庄园（赫斯缇亚领 · 圣都东崖）","赤焰圣冠庄园|东崖岬角","h"],["est_sdc_white","est_sdc_white","寒晶白鸽圣庄（克莉丝塔领 · 圣都北麓）","寒晶白鸽圣庄|北麓高坪","h"],["est_sdc_black","est_sdc_black","雷曜黑石圣庄（雷欧妮领 · 圣都西北）","雷曜黑石圣庄|西北玄岩丘","h"],["est_sdc_frostfire","est_sdc_frostfire","辉金霜焰圣苑（阿芙罗拉领 · 圣都东北半岛）","辉金霜焰圣苑|白玉半岛","h"],["est_sdc_thunderfire","est_sdc_thunderfire","熔穹圣雷堡庄（伊格妮丝领 · 圣都东南海崖）","熔穹圣雷堡庄|白垩海崖","h"],["est_sdc_frostbolt","est_sdc_frostbolt","极夜冰雷圣邸（西尔维娜领 · 圣都西南林坡）","极夜冰雷圣邸|星辉林坡","h"],["est_sdc_abyss","est_sdc_abyss","圣渊黑玫庄园（索拉娅领 · 圣都南郊黑岩谷）","圣渊黑玫庄园|黑岩幽谷","h"],["sky_halo","holy_cap","白荆棘天穹光环","白荆棘天穹光环|天穹光环","c"],["sky_rift","rift_lake","界隙高空时空裂缝","界隙高空|时空裂缝|时空裂隙|裂隙天瀑","c"],["sky_fall","sky_fall","悬空天瀑·虹环灵池","悬空天瀑|虹环灵池","c"],["sky_thermal","sky_thermal","龙域地热升流航道","地热升流|升流航道","c"],["sky_keep","cloud_keep","断云赤棘空堡(空坪)","断云赤棘空堡[^\\n]*空坪|断云空堡[^\\n]*空坪|空坪","c"],["sky_sat","sky_sat","七浮岩·云牧草甸","七浮岩|云牧草甸|云雾暖泉|星辉矿簇|太古禁殿","c"],["sea_fogreef","sea_fogreef","沉雾黑礁湾","沉雾黑礁湾|黑礁湾|雾锚暗坞","s"],["sea_wreck","sea_wreck","迷雾沉船坟场","迷雾沉船坟场|沉船坟场","s"],["sea_atoll","sea_atoll","星陨环礁","星陨环礁","s"],["sea_crimson","sea_crimson","赤礁自由港","赤礁自由港|碎礁黑港|碎礁深海沟|东海暗礁带","s"],["sea_brokenanchor","sea_brokenanchor","断锚流放岛","断锚流放岛|流放岛|黑旗议会|血潮角斗场","s"],["sea_tidewhisper","sea_tidewhisper","潮歌雾礁市","潮歌雾礁市|雾礁市|海渊浮市|潮汐暗拍亭","s"],["sea_sailbay","sea_sailbay","风帆荒湾（自由建港锚地）","风帆荒湾|风帆湾|荒湾木栈","n"],["sea_mermaid","sea_mermaid","海底人鱼宫殿","海底人鱼宫殿|人鱼宫殿|千丈光珊瑚塔","s"],["amber_wine","amber_wine","晚风谷·琥珀酿酒镇","琥珀酿酒镇|琥珀酿酒|晚风谷酿酒","h"],["whitedew_abbey","whitedew_abbey","白露溪·圣泉修道院镇","圣泉修道院镇|白露溪|圣泉修道院|白露百合","h"],["birch_farm","birch_farm","白桦农庄·溪谷伐木村","白桦农庄|溪谷伐木村|外围村落带","h"],["herb_village","herb_village","百草坡·药香村","百草坡|药香村","h"],["lily_valley","lily_valley","三叶草谷·铃兰村","三叶草谷|铃兰村","h"],["windmill_town","windmill_town","云絮原·风车牧羊镇","云絮原|风车牧羊镇|牧羊镇","h"],["coldpine","coldpine","寒松堡·矿冶镇","寒松堡|矿冶镇","h"],["mistpine","mistpine","雾松里·温泉驿镇","雾松里|温泉驿镇|雾松","h"],["starfall_mine","starfall_mine","落星矿镇·辉石谷","落星矿镇|辉石谷","h"],["sea_azure","azure_port","蔚蓝港·鲜鳞湾","蔚蓝港[·•]鲜鳞湾","h"],["freshscale","freshscale","鲜鳞湾·渔火村","鲜鳞湾|渔火村|白沙赶海村","h"],["seabuckthorn","seabuckthorn","沙棘驿·驼铃镇","沙棘驿|驼铃镇","h"],["holy_cap","holy_cap","圣都·圣辉城","圣都|圣辉城|圣城|白石之都|圣辉皇宫|蔷薇御花园|圣都皇宫|大圣堂|圣母寝殿|白百合禁区|白百合|圣银骑士团|白荆棘圣殿|圣都演武场|圣辉演武场|皇宫演武场|圣裔|内寝殿|晨曦广场|青铜钟楼|红瓦平民坊|钟声里|圣火港|圣火湾|晨露集市|晨露百货|金鸢尾|学者巷|常春藤|白石市政厅|高等法院|白石女仆公馆|白石专属女仆公馆|女仆公馆|白石执事行会|执事行会|晨露契约所|晨露自愿契约所|施疗院|救济院|收容所|慈幼|审判庭|督查院|巡查司|银铃旅店|白石工坊街|铁棘塔|金秤大道|皇家商会|铸币局|大拍卖行|皇家魔导|魔导学院|魔导塔|圣都大图书馆|皇家大图书馆|绯红丝绒|假面沙龙|官署|检控司|度支司|典仪院|审计署|白石天平|黑荆棘|月影白鸽|静铃符文|圣银蔷薇|圣枪白石|协会总署|星盘母殿|审判石碑|圣都内城|圣辉内城|圣都中城|圣辉中城|圣都下城|圣辉下城|圣都外环|圣辉外环","h"],["oak_town","oak_town","橡木开拓镇","橡木开拓镇|橡木|西境边防|橡木边防|金麦穗|老兵铁匠铺|铁橡男爵|铁橡庄园|铁橡堡|晨风羽箭|羽箭猎庄|青石镇边|晨露领|白石男爵堡|西境开拓带","h"],["root_market","root_market","树根集市·雾隐鹿谷","树根集市|雾隐鹿谷|灵泉林地|鹿谷|百草雾屋|灵泉暖浴池|浣纱溪|茸角工坊|苔藓茸角|古桦篝火坪|雾幕守望哨塔|静谧鹿角林|鹿角林|叹息古林|荧光花谷|星露花亭|月华共鸣","e"],["blood_castle","blood_castle","绯月古堡·紫雾幻谷","绯月古堡|苍月孤堡|绯雾血堡|绯雾庄园|绯雾暗夜庄园|紫雾幻谷|魅影庄园|裂梦迷渊|梦晶断崖|血雾带|夜昙梦雾|夜昙幻梦|夜昙汤屋|梦舞剧场|调香阁|紫晶温巢|血族古堡","m"],["bell_city","bell_city","晨钟城·晚风谷","晨钟城|金穗原|晚风谷|金穗庄园|金穗白玉|金穗堡|公爵堡|月光晚风|月光葡萄|紫薇晴坡|伯爵堡|内环腹地","h"],["centaur_plain","centaur_plain","苍风圣原","苍风圣原|奔雷古高原|万蹄风环都|风息圣泉|千矛竞速|鞍铠圣坊|琥珀商道|风语长原|无垠大平原|麦穗岗|断桥村|古巨石阵|虹光钟乳溶洞|凝胶秘沼|灰岩丘陵|灰岩营地","n"],["aurelia","aurelia","奥蕾莉亚","奥蕾莉亚|琉璃泉城|琉璃泉|百草谷|琉璃药香|药香女仆|炼金公会|炼金之都|琉璃庄园|琉璃堡|曜金星辉|曜金庄园","h"],["dark_palace","dark_palace","黑曜魔宫·夜宴王都","黑曜魔宫|夜宴王都|暗影集市|绯月王座厅|断剑禁塔|暗影炼金|深渊魔导|夜宴暗影斗技场|鬼火赌坊|魔境夜巷|魔王宫|魔族王都","m"],["frostiron","frostiron","霜铁要塞","霜铁要塞|北线长城|驯龙高塔|白狮曙光|霜铁镇北|龙骑停机坪|飞龙高塔|北境防线|霜铁","h"],["world_tree","world_tree","世界神树·翡翠林海","世界神树|翡翠林海|树冠王庭|银叶王座|月光祭坛|生命泉眼|精灵圣泉|翡翠高原|精灵王国|银蜜采花村|星露织风|古树回音","e"],["snake_valley","snake_valley","盘蛇温泉谷·骸骨荒原","盘蛇温泉谷|硫磺暖沼|暖沼|草药岩棚|黑曜哨崖|暖泉浅池|永眠骸骨荒原|骸骨荒原|冥府骨殿|乱葬岗|死灵禁区","m"],["star_well","star_well","星月古井驿（赤狐夜行水驿）","星月古井驿|星月古井|古井驿|沙海观星驿","n"],["redrock_lion","redrock_lion","红岩狮垒·烈阳石村","红岩狮垒|烈阳石村|狮裔部落","n"],["amber_salt","amber_salt","琥珀盐泉村（盐泉海陆聚落）","琥珀盐泉村|琥珀盐泉|盐泉村","n"],["bone_gorge","bone_gorge","枯骨沙峡·沙盗黑市营","枯骨沙峡|沙盗黑市营|沙盗黑市|流沙黑市","n"],["crimson_desert","crimson_desert","赤沙大荒漠·绯砂绿洲","赤沙大荒漠|鎏金沙海|绯砂绿洲|幻蜃楼|烈阳砺刃场|烈阳斗技场|千帆沙港|绯砂夜市","n"],["twilight_pass","twilight_pass","暮色峡谷·风啸云崖","暮色峡谷|魔狼营地|风啸云崖|羽冠悬巢|暖羽织巢|云海晒果|风铃空中邮站|暮色狼骨街|灰烬营|蚀月哨","m"],["sky_court","sky_court","星陨悬庭·星母圣殿","星陨悬庭|浮空列岛|浮空岛|星母圣殿|星辉白玉城|断云检戒台|云幕星障|观星书库|星茶露台|星辉母池","c"],["robul","robul","罗布尔","罗布尔|断矛|黑炉街|锈钥匙|铁枷|南门泥街|灰石百族杂货市|百族杂货市|金秤百族货栈|铜须铁匠铺","n"],["dragon_city","dragon_city","龙脊王城","龙脊王城|地热锻造坊|炽泉栖谷|万翼栖廊|巨龙熔泉|鎏金宝窟|宝窟鉴赏行|龙脊外市|龙翼温泉镇","d"],["silverfrost","silverfrost","银霜镇","银霜镇|凛冬圣脊|寒风孤崖|磐岩矿营|雪狐冰晶工坊|雪山温泉驿|磐岩热酒窟|寒带商镇|银霜","n"],["mirror_lake","mirror_lake","天镜圣湖·银溪渡","天镜圣湖|银溪渡|银溪|银波行旅|银桥伯爵|银桥河谷堡|银桥堡|桥头旅店","h"],["dark_forest","dark_forest","黑暗森林·蛛网宫","黑暗森林|蛛网巢穴|蛛网织命|腐骨地穴|菌灯夜茶|吊篮集市|银丝织造|千丝树冠|暗夜密林","m"],["red_court","red_court","赤焰王庭","赤焰王庭|熔金殿堂|龙眠黑曜宫|火山熔岩带|玫瑰露台|蒂娜皇室|雷炎熔岩裂谷|极北荒崖","d"],["chronos","chronos","科洛诺斯","科洛诺斯|齿轮重镇|辉石深层矿道|蘑菇烤窑|发条城|技师之都","n"],["velvet","velvet","维尔薇特","维尔薇特|银梭纺都|银梭礼仪|银梭大道|裁缝之都","h"],["snow_post","snow_post","雪线哨站","雪线哨站|黑曜堡垒|碎石谷|冻原霜火|霜焰悬崖栖巢|极北雪线南崖","d"],["frost_dome","frost_dome","霜花暖穹","霜花暖穹|极光玻璃村|幼龙托育苑|白龙酿酒花房|白龙家园","d"],["ice_canyon","ice_canyon","冰晶峡谷","冰晶峡谷|极光结界塔|冰晶矿脉|冰晶矿洞|白龙领|极夜冰雷秘谷","d"],["silveranchor","silveranchor","银锚湾","银锚湾|海务总署|百船坞|海风女仆分署|银锚船坞|远洋母港","h"],["rift_lake","rift_lake","界隙天坠湖","界隙天坠湖|天坠湖|无源星湖|裂穹之镜|悬空裂隙天瀑","c"],["arcadia","arcadia","阿卡迪亚","阿卡迪亚|星辉秘塔|附魔之都|铭文公会|星辉大书库","n"],["moonhook","moonhook","月钩岬","月钩岬|垂钓港镇|百竿栈桥|海盐鱼汤馆|海钓公会","h"],["warcry","warcry","战歌原野","战歌原野|霜蹄部落|断崖废堡|战歌角斗场|霜蹄","n"],["tidewind","tidewind","潮风港","潮风港|海鸥湾|潮风海风|断锚水手|靖波海湾","h"],["azure_port","azure_port","蔚蓝港","蔚蓝港|料理之都|美食家公会|美食公会|蔚蓝","h"],["cloud_keep","cloud_keep","断云赤棘空堡","断云赤棘空堡|断云空堡|赤棘空堡|裂云峰","h"],["starbay_main","starbay_main","碎星海湾·人鱼海域入口","碎星海湾|人鱼海域|星光浅湾|珊瑚浅湾","s"],["dragon_nest","dragon_nest","炽光龙巢","炽光龙巢|陨星孵育谷|龙巢暖崖|龙巢","d"],["whitestone","whitestone","白石关","白石关|扼喉要塞|入京关隘|帝国海关","h"],["thunder_step","thunder_step","雷鸣岩阶","雷鸣岩阶|暴风豪饮营|龙脊斗技坑","d"],["anvil","anvil","铁砧堡","铁砧堡|锻造之都|地心天砧|铁砧","n"],["dragon_cliff","dragon_cliff","陨龙圣崖","陨龙圣崖|龙语石碑林|太古龙语","d"],["sea_tidewind","tidewind","潮风港军港","潮风港|海鸥湾","h"],["sea_starbay","starbay_main","碎星海湾","碎星海湾","s"],["sea_anchor","silveranchor","银锚湾远洋母港","银锚湾","h"],["sea_moon","moonhook","月钩岬海钓浅海","月钩岬","h"]];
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
var _ELD_PARENT_BLDS={"holy_cap":{"n":"圣都·圣辉城","f":"h","b":[["bld_royal_palace","👑","圣辉皇宫"],["bld_grand_cathedral","⛪","大圣堂中枢"],["bld_guild_hq","⚔️","协会总署"],["bld_magic_academy","🔮","魔导学院"],["bld_maid_manor","🫖","女仆公馆"],["bld_dew_contract","📜","晨露契约所"],["bld_auction_hall","⚖️","鎏金拍卖行"],["bld_ironthorn_prison","⛓️","铁棘塔"],["bld_gwen_shop","🍰","莓霜针线屋"],["bld_silver_bell","🔔","银铃旅店"],["est_holy_grant","✨","白百合圣赐庄园"],["bld_dawn_plaza","🔔","晨曦广场"],["bld_healing_house","🏥","圣都施疗院"],["bld_inquisition","⚖️","审判庭驻所"],["bld_goldscale_hq","💰","金秤大道总行"],["bld_knight_arena","🛡️","圣银演武场"],["bld_grand_theater","🎭","圣火湾大剧场"],["bld_royal_library","📚","皇家大图书馆"],["bld_sunken_market","🕳️","沉钟暗市"],["est_npc_blackthorn","🖤","黑荆棘巡礼庄园"],["est_npc_whitelaw","⚖️","白石天平庄园"],["est_npc_moonpigeon","🕊️","月影白鸽小筑"],["est_npc_quietbell","🎐","静铃符文小庄"],["est_npc_blackreef","🌊","黑礁海崖庄园"]]},"robul":{"n":"罗布尔","f":"n","b":[["bld_broken_spear","🍺","断矛酒馆"],["bld_dwarf_forge","⚒️","矮人锻造坊"],["bld_rusty_key","🗝️","锈钥匙黑市"],["est_freehold","🏕️","灰风自由寨"],["est_guild_cross","💰","鎏金驼铃商行"],["bld_iron_shackle","⛓️","铁枷奴隶场"],["bld_robul_guild","⚔️","罗布尔协会"],["bld_graystone_market","🧺","灰石百族杂货市"]]},"tidewind":{"n":"潮风港","f":"s","b":[["bld_broken_anchor","⚓","断锚酒馆"]]},"mirror_lake":{"n":"天镜圣湖·银溪渡","f":"h","b":[["bld_bridge_inn","🌉","桥头旅店"],["est_viscount_mid","🏰","银溪子爵庄园"],["est_shop_mid","⚖️","金穗微风商行"],["est_npc_silverbridge","🌉","银桥伯爵河谷堡"]]},"dark_palace":{"n":"黑曜魔宫·夜宴王都","f":"m","b":[["bld_obsidian_throne","👑","绯月王座厅"],["bld_shadow_lounge","🍸","暗影酒廊"],["bld_shadow_alchemy","🧪","暗影炼金坊"]]},"blood_castle":{"n":"绯月古堡·紫雾幻谷","f":"m","b":[["bld_palemoon_keep","🌙","苍月孤堡"],["est_blood_manor","🦇","绯雾暗夜血堡"]]},"world_tree":{"n":"世界神树·翡翠林海","f":"e","b":[["bld_elf_throne","🌿","树冠王庭"]]},"red_court":{"n":"赤焰王庭","f":"d","b":[["bld_molten_hall","🔥","熔金殿堂"]]},"oak_town":{"n":"橡木开拓镇","f":"h","b":[["est_baron_west","🏰","晨露男爵庄园"],["bld_goldwheat_inn","🍺","金麦穗酒馆"],["est_npc_ironoak","🛡️","铁橡男爵庄园"],["est_npc_dawnwind","🏹","晨风羽箭猎庄"]]},"bell_city":{"n":"晨钟城·晚风谷","f":"h","b":[["est_count_inner","👑","紫薇伯爵庄园"],["est_npc_goldwheat","👑","金穗白玉公爵堡"],["est_npc_eveningwine","🍇","月光晚风庄园"]]},"frostiron":{"n":"霜铁要塞","f":"h","b":[["est_holydk_fort","🐉","圣焰龙堡大领"],["est_npc_whitelion","🦁","白狮曙光堡庄"]]},"snow_post":{"n":"雪线哨站","f":"d","b":[["est_drg_cliff","🐉","霜焰悬崖栖巢"]]},"dragon_city":{"n":"龙脊王城","f":"d","b":[["est_drg_keep","🐉","赤曜秘窟龙堡"],["bld_drg_forge","🔥","地热锻造坊"]]},"silveranchor":{"n":"银锚湾","f":"s","b":[["est_ship_sloop","⚓","星帆号快船"],["est_ship_brig","⚓","破浪号商船"]]},"crimson_desert":{"n":"绯砂绿洲","f":"n","b":[["bld_mirage_tower","🏮","赤狐幻蜃楼"]]},"anvil":{"n":"铁砧堡","f":"n","b":[["bld_core_anvil","⚒️","地心天砧大熔炉"]]},"arcadia":{"n":"阿卡迪亚","f":"n","b":[["bld_star_library","✨","星辉大书库"]]},"chronos":{"n":"科洛诺斯","f":"n","b":[["bld_gear_wheel","⚙️","星轨巨轮工坊"]]},"aurelia":{"n":"奥蕾莉亚","f":"h","b":[["bld_alchemy_spire","🧪","琉璃炼金圣塔"],["est_npc_crystal","💎","琉璃泉庄园"],["est_npc_goldstar","🌟","曜金星辉庄园"]]},"velvet":{"n":"维尔薇特","f":"h","b":[["bld_velvet_loom","🧵","华服圣殿"]]},"azure_port":{"n":"蔚蓝港","f":"s","b":[["bld_azure_feast","🍢","饕餮渔火食街"]]},"sky_court":{"n":"星陨悬庭","f":"c","b":[["bld_star_sanctum","🌌","星母圣殿内殿"]]},"whitedew_abbey":{"n":"白露溪·修道院","f":"h","b":[["est_npc_whitedew","🤍","白露百合圣庄"]]},"bell_meadow":{"n":"绯铃花海 · 晨露牧风原","f":"n","b":[["bld_bell_tree","🔔","听风铃树"],["bld_honey_gallery","🍯","晒蜜玻璃廊"],["bld_salt_pavilion","🧂","岩盐石桌花亭"],["bld_bell_village","🏡","花藤角魔木屋"]]},"snow_rabbit_hollow":{"n":"寒镜雪洼 · 霜米冰窟","f":"n","b":[["bld_mirror_ice","🧊","寒镜蓝冰台"],["bld_snow_brewery","🍶","霜米冰窟酒坊"],["bld_frost_rice","🌾","冰泉雪米梯田"],["bld_rabbit_igloo","🏠","毛皮雪屋群"]]},"lily_fairy_glade":{"n":"铃兰荫林 · 橡果微光谷","f":"e","b":[["bld_oak_dewhall","🌳","巨橡树心集露厅"],["bld_lily_moss","🌼","铃兰晨露苔台"],["bld_pinecone_granary","🌰","树顶松果储粮屋"],["bld_fairy_spring","💧","萤火聚灵泉"]]},"star_well":{"n":"星月古井驿","f":"n","b":[["bld_star_well_obs","🔭","黄铜星盘观星井台"]]},"redrock_lion":{"n":"红岩狮垒","f":"n","b":[["bld_lion_forge","🔥","烈阳锻火坛与比武台"]]},"amber_salt":{"n":"琥珀盐泉村","f":"n","b":[["bld_salt_baths","🧂","七彩钙化盐池与盐晒场"]]},"bone_gorge":{"n":"枯骨沙峡","f":"m","b":[["bld_bone_tavern","🦂","巨兽肋骨残帆黑市酒馆"]]},"ven_grand_canal":{"n":"镜海白城·维涅齐亚","f":"v","b":[["ven_doge_plaza","🏛️","圣星钟楼广场"],["ven_auction_house","⚖️","星镜大拍卖行"],["ven_opera_house","🎭","假面大歌剧院"],["ven_canal_villa","🌹","运河水阁私产"],["ven_shadow_alley","🕯️","锈铃水巷暗市"],["ven_glass_island","🔮","炽窑星琉璃岛"],["ven_silver_harbor","⚓","银雾西港"],["ven_horizon_tower","🗼","望彼岸巨灯塔"],["ven_sunken_ruins","🌊","潮汐沉城遗迹"]]}};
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
if(_ELD_V710_LOC_COMMIT){Object.keys(_ELD_V710_NIGHT_SET).forEach(function(k){_ELD_NIGHT_SET[k]=1;});}
topWin.__eldNightSet=_ELD_NIGHT_SET;
Object.keys(_ELD_V730_NIGHT_SET).forEach(function(k){if(topWin.__eldNightSet)topWin.__eldNightSet[k]=1;});
topWin.__eldIsNightTime=_eldIsNightTime;
topWin.__eldGetLocBannerUrls=function(cid,ignoreArrToggle,forceNight){
if(!cid||!_eldIsPortraitCdnOn())return [];
if(!ignoreArrToggle){try{if(topWin.localStorage.getItem('eld_loc_card')==='0')return [];}catch(e){}}
var bIdx=(typeof topWin.__eldBestCdnIdx==='number'&&topWin.__eldBestCdnIdx>=0&&topWin.__eldBestCdnIdx<_ELD_LOC_BASES.length)?topWin.__eldBestCdnIdx:0;
var order=[bIdx];for(var bi=0;bi<_ELD_LOC_BASES.length;bi++){if(bi!==bIdx)order.push(bi);}
var urls=[];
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7020')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7020');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
function scanIframes(){try{if(typeof topWin.__eldSyncIframesScale==='function'&&typeof topWin.__eldGetUiScale==='function')topWin.__eldSyncIframesScale(topWin.__eldGetUiScale());}catch(e){}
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
  var CUR_VER='7.4.1';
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

/* === V7.3.0 Bug #5 子模块版本自愈引擎（免换底包根治 localStorage 配额截断与第 0 楼竞态退回旧版） === */
(function(){
  var EXPECT_VER='7.4.1',REPO='zihanzhang590-create/eldran-core',TAG='v7.4.1';
  var CDNS=[
    'https://testingcf.jsdelivr.net/gh/'+REPO+'@',
    'https://fastly.jsdelivr.net/gh/'+REPO+'@',
    'https://cdn.jsdelivr.net/gh/'+REPO+'@',
    'https://raw.githubusercontent.com/'+REPO+'/'
  ];
  var _mem=topWin.__eldHotMem||(topWin.__eldHotMem={});
  var _origGet=topWin.__eldGetModule;
  function isFresh(s){return typeof s==='string'&&s.length>100&&s.indexOf('@eld-ver:'+EXPECT_VER)!==-1;}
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
  function fetchMod(rel){
    var tags=[TAG,'main'],urls=[];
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
          if(!isFresh(txt))throw new Error('stale '+rel);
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
    if((name==='cc'||name==='cc_css'||name==='bt')&&isFresh(_mem[name]))return _mem[name];
    try{
      var ls=topWin.localStorage.getItem('eld_hot_mod_'+name)||'';
      if(isFresh(ls)){_mem[name]=ls;return ls;}
    }catch(e){}
    if(typeof _origGet==='function'){
      var v=_origGet(name);
      if(v&&!(name==='cc'||name==='cc_css'||name==='bt'))return v;
      if(isFresh(v)){_mem[name]=v;return v;}
    }
    return null;
  };
  function upgradeStaleCreatorIframes(){
    if(!isFresh(_mem.cc)||!isFresh(_mem.cc_css))return;
    try{
      var chat=doc.getElementById('chat');if(!chat)return;
      var ifrs=chat.querySelectorAll('.mes iframe');
      for(var i=0;i<ifrs.length;i++){
        var ifr=ifrs[i];
        try{
          var cd=ifr.contentDocument,cw=ifr.contentWindow;
          if(!cd||!cw||!cd.documentElement)continue;
          if(!cd.getElementById('quickBox')&&!cd.getElementById('cfgBox'))continue;
          if(cd.documentElement.dataset&&cd.documentElement.dataset.eldCcVer===EXPECT_VER)continue;
          if(cd.documentElement.dataset&&cd.documentElement.dataset.eldCcUpgrading==='1')continue;
          cd.documentElement.dataset.eldCcUpgrading='1';
          // Cleanly swap in fresh V7.3.0 cc_css + cc.js in-place!
          var oldSts=cd.head?cd.head.querySelectorAll('style'):[];
          for(var si=0;si<oldSts.length;si++){if(oldSts[si].textContent.indexOf('.wrap')!==-1)oldSts[si].remove();}
          var ns=cd.createElement('style');ns.textContent=_mem.cc_css;if(cd.head)cd.head.appendChild(ns);
          var qb=cd.getElementById('quickBox'),cb=cd.getElementById('cfgBox'),gb=cd.getElementById('gateBox');
          if(qb){qb.innerHTML='';qb.style.display='none';}
          if(cb){cb.innerHTML='';cb.style.display='none';}
          if(gb){gb.style.display='';}
          (new cw.Function(_mem.cc))();
          try{
            cw.postMessage({type:'eld_ui_mode',pc:doc.body.classList.contains('eld-pc-mode')},'*');
            cw.postMessage({type:'eld_ui_scale',scale:typeof topWin.__eldGetUiScale==='function'?topWin.__eldGetUiScale():1},'*');
          }catch(e){}
          console.log('[EldranHot] Upgraded stale Character Creator iframe in-place to V'+EXPECT_VER);
        }catch(e){}
      }
    }catch(e){}
  }
  topWin.__eldUpgradeStaleCC=upgradeStaleCreatorIframes;
  (async function healSubmods(){
    try{if(topWin.localStorage.getItem('eld_hot_mode')==='offline')return;}catch(e){}
    var db=await idbOpen();
    var specs=[['cc','cc.js'],['cc_css','cc.css'],['bt','bt.js']];
    for(var i=0;i<specs.length;i++){
      var k=specs[i][0];
      if(!isFresh(_mem[k])){
        var ls='';try{ls=topWin.localStorage.getItem('eld_hot_mod_'+k)||'';}catch(e){}
        if(isFresh(ls)){_mem[k]=ls;}
        else{
          var iv=await idbGet(db,k);
          if(isFresh(iv))_mem[k]=iv;
        }
      }
    }
    var missing=specs.filter(function(sp){return !isFresh(_mem[sp[0]]);});
    if(missing.length){
      await Promise.all(missing.map(function(sp){
        return fetchMod(sp[1]).then(function(txt){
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
