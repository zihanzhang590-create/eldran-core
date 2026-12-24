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
var _ELD_HB_GZ='H4sIAExuLWsC/+y9aXNbyZEo+r1/BdwvxpKeZZGiSGrp0czYHt97O549vmHP3IkbfTsYIAlKnOaiS1Ktlvv0Cy4CSZAEuBMEAS7gvogAF5AAsUb0T7FRZ/nk+Qk3s7JOnToHFNXubj/PvOiItsVzUKcqKzMrt8rK+tzf5/v1z/57yy9/9Y+//dk/tfyPhy2/+M2vf/3xP/ue+m7dr2/uaGx+3ODvCPgfNTU+brj/oO3Rg/bH9fX1ba2tgeb65kBD/cPWhlsfffC56ObXH//2t7/57e/g608+uPV8YOBF/5O6uoFA/0Bnz7O2jnv/1t8e6Or8vO9eT2Cg7tnzut93Pvf3/B7+96zpcf1P2/oC/oFAXaCrvc/f81N/f39goP+njf9wy/eT60H8ie9WXbf/Rb/4ouVVb19Xewu8afn84b1XgdYXt+46QHT4+we6Xv81IWhr7/lrDt/nf3XvWefA85etL/sDfW29PQOBnoF7bb3d3wiIuu8HiD+TFbpf9ne2/bSrs+ez/n9oe9zW3t7+4OGDx431DxsbA60PgTfrG5vq2/GxseFR26P6dn+g1Yacw/FTgOPei55nCAP1dv3PH3zq8PCvfvOLlp//7He//G5c/K1A7+pt8w909vb0131b1v0eh/3G/Po9jvlnMqkyMvBgZ4/aq5ekP/vVxz9Dkn754eeBnpbWLn/bZ/2vgF/7AoGOD5/wl/3P/e29r1r8XV2B1x/e5a/+LdDV9brFP9Db1WU3etnzGfzT97Kzpx8a9X/2uuW5v6sXfn3eC03b/C/E288CgRfwtq2r92U7PdD7vs6OAXiP/7R0+T8L4OuAv8X/+5d9AXjP/2150ds3YP/Q0/a8tw9+6e/s+jzQJx7pt4HO9sCrzp52+FX+Sb909/b2wFv853lv72fibf+Av6/V/xo7o79aEG0ffuVG1e9+ifL/dsfLnjZE5m3/nS/x5+6nX371UUdv32186Hxa/1Hn3/rvdQV6ng08/6jzJz+50/2J/5POTz99ev+jvsDAy74eX/dHX925/cmH/u7WQB/MqB9m5PvQ3/+8pfflgP3YCghu6Q4g4vkjyA5/V9vzQPfrlv4XnYAR+yVHC2gi8Rm84p8OAP1cLz7v7OryP5Pv2nrhM38PvLXftPtf9bS86PL/3i/f9D1rgXk5H3X4O/tw/D5Y8PJdH0AMxGuTrZ4F/H0tr54HArLrZ71d7f1t/q5Ay/P/rb6DRv6Bls6eHvkSyNjeMoCvA33Ky9f9A709ASBK32cBOU9oBSz+rOV5LywK+RLavW55hrza99p+2dnzv1929nci0eSrvl7O2G2fdclvP+vpfPZ8oMXfF+iROOjqBObt7u3vt190d/YBGlsGel85EMK7vt6+FgUHvf7PWoDvYAVIJLzo7Am04Sxwkn4HuD5/a2snYOFZV2+vfNfb+rKr5dnLzq5259VrfxeA09qnfNvv7xpoeeEHKipTk8uVs4t82wPvWvsCrxS8ILPXdInv+mE1Dbzslu9obbvR/3kAlh0s1d5eaodTewVsGOCoagdJ1N3ib31NmAMl0dLzoo3kCxct3pcDsHp71LdtfUB1f5f6ClmU1rLzLgDCB7gAXgfU15zlYCred5zl1JfICEAt9RUKhxedzwK9LniAhQIDuJTUlyR7Wvs625+5hn/1vHMgAAxQ867Lf807QTzggFctHV3IWS2fC2nr+/C5v+8FyM+uzg6OtOe9A2IF4vrEN5xFaWk+6/K3czi6O2GA9oCrI5xWF3F4l8DMi5d9L2BV8tZOw77eAU7N5yAyOPX64StVOPV3dXYHQKTD1DngnLcEH4O07yKZJbhmIND9gtYYLXcHWa96e9oBwlZgoXalFb0FhfU8ACZJl/quF0Rvp/oGGjwDSS6WmXiJdJbrU7zjE5eSQrxEBul/3okaCNYuDNnzGinxIcm09t5uVEI0REtPAOduPwly0MwJLR+Ceha9cp3WF0Ap+7JP/apzABUoMQ0fBJ6EEKZBkRvhb5dyVPSnH4R9VycIJ9IPoj/ORFxCwoOQRUKD0iKFP1AgAU6wc0UjqmrQrUXd6lZVineF4qIV96HN6bDWW7l58BzWg6NtiDtt3voQx+3uRP1EsHT0Bfqfc9VAmrj1pZQEH7YBGV90ikn1D4g/EZYOPypHem7t7Gt7Duzf1404R7mJw/j72lCkfdgGdhIgDfUaB73tOS53NFCghb+do1K1ONr6Orv7gVLtAbCz7Km3vOKrHina19v2WQutV4EGFMEIBpfspCw/JFufVDDABCvWFp0ftsMfILFB4gXsJ1CxxFt8IQClwazFHwdeddJyfeHv5yZVD8DooBJtpn7/gPirgy8B/qfNdPg3rKG+bn+XMHPE7MTTq75Am20AkSUnTCT8pNM2mDp6n5G85k+tfb2wpmttreed/S8C9pt+f2cXWlN3P4QFAUsUxQH/s63Pz0fEv/sDfIHyv0GcEVj4YEsC/sBRgrhGReIs0PZnXCcLFoCn/q6XnW323y97hImET3xZAfX7xI9AT6GVyDbiEwKJGkCJSNqOr4QWEvVqIzlteodijIwXVe3Cyu3hTOAobUlux8RRpBu9RVXPrSMyKPzPOtta/MChXIOLd534fz0SAlx06AoAUgfEK/9Lbpm2kECUhg5fUQ6W+YCvuGHf+8KG9GX/ANrm9mjtsIQ6bOuP7BdYpCgvbLGE7wJdHcBifSR5uN3T2t8Jq6rH/ba7twscFhsq1H2tfrS/XhHf44vPO/tRusNK4ZyHr+gZEMz5BN9wSYgIHFBetPMVZL8BgRKAt3YfaMLastp+FvBzMPiKs5GKbxAlCgxEl7Y+bgCKBp0vgN16e1+oL4AbngnXyCZwDycuvmnvBUYRljV/IclE+oi/64X143e9AWUOPN/Z3+Xnspo7WcSaYBK0cojxHdC28/fQmdB47/LYOEAkl+1Gqsf26R3H1/ndv/y85ee/+kfyCqX2efLJlx92okd1DWN3tsH7f1+fnYW/0b1iiS2zHDJWxljqCIXCy1Z8ORpk6xFzp8LOT3xfZ31qo2ouYi5kzaUxVk6aE6csfvyn4ni1OGFGImZmVZ8M1ZmRU/jnT8XQh1/dVQCpXU4clj/ED21QtvdgILYxXM0d62ubHmiquYQDjZ4Os/SqnqoANEasZMTKbGbc2B1iU3mAxgyVzUiI5aaq+ZU6trNjTp/BMz6YF3GYFT3UAuisbIJsZeFPuWkbuPB0tbiiDxaM0pmErJqbBMjY9pI1cswhG52zYgfmYFBtrS+vG/FlgBjABeD03IE5N1wzuFeOCDotpMT41vECSxfZ8a4V21TGPxZ0muaY4RS6VJsCfmB88zQpXiYXAAQjswkoQXwYp+dAKqAbO1m4BiRFjAl4jpZsfOycVwujLPjW2h31wAOUsmJv9J0iBwmos35ezc2z0zX1GwQjEtc3itVcyQhd1bHgJPDNdWB4hKcAZD4hANFj+1bijO3MGvldPTRYSxsjkkZAqJ05dqi/qcjWAAVLhfTMUF21dMB2UzWDe8S04Islhy+syLQ1NqtPhll4yUxOyeHhpbG3DSxtDc1z1sitsniJCMQWR4k74AMgEHVhHFxZyUvqiCXybjCuUQ1i8cwroMwP6VvLQGJn5SS2jKEjPZdm4Sg73ja2hxxQZGv9IssyS9ZYmI3PGpOniJJw0pieYOUsrmZgEXOxzPaDtetFUUyCKuETAYsZmbcSCWtu3MhX2OmkA1Eupy/vmNFtYE9cJ9ksZ5KhC6MUZfsj8J+5NWQUV42FBJsfgi9xxWwUYdHUDO9W/vZ6WZDIuLTmR/RokOWjcnRiRpbdYasTZjLKh47EQXKh6Dm4NFbeVHMhdjoMjfTEPn1MjApt6gAIYBEuUCIhEIBeGVKj94hEiX0BkhRUKE4vZlj+DQhPB7bIAbCGsTdUze8JKWeNlED2Af8iFxeX1c+QSlwos41knbE3C2sHVlHt2lEiRTUoghWhx3fZVQXZ7V0izVqds+aBkOuwnknYmuFRZByQ1CPTKGwjR9bYlL6UrsPlBaLoZIGjaLF8nRLwRIJsmKZ3HHUEs9aXSsZSVJV0im5IVMt7tmTh6NQXZ/WLCLRGaBQBX4dkAj2QqgXDFWa6ZlWzVNKKplj+2DooqEKFkAUjCBhYcdg4SsvWgDYWz9A3CMzSGOrJa8Z3h9lsLMzZq0cVHiQmPPQBLOA0SxkEopobw/WsfAOEepe8ccPhjqPZcMSTCiaAIPOXenFBP95184kQ9TYmeDvrcJZtHbH4pvyAc8gN9oCMINqDR46dkVF4XZWR9qE99+AZkFr68FsQXGJwb1PXUJ6InNQhK/bKJDTBx/Fy9Wq3VqW5pVVNa8T3doKlMvpZzCrHPHLKHZKzB188d5Csn4Vwha1EWW5YjqxH5vSTDFAThLeeulBkwkK6mhtkiRPgBaswi9+4ZJA3UGePuLRts1dhVizibNLYLnoEEZsJW9F9djIEI+CgkotdYqtmRCdmds16EoJ3+4Bdnb9nOJAdbHob5AnMtFpMG+MX9FvtiGrwT2J1QsFqYpyVTmFoK1diJ9PG8ey753gRN2bOBa35NK3hHEsFawdVYouSY2dsvK7GQOcYb3d1wNfJNEz03QOm87AmaCg9f2gsLrwLr0oc1h5wasIhJOh0UuDvQ6ui06tlRCt+dpazh/3UDsm4nAePz21r+byN4aVjYz1uBefUFYOaPDcCagDRWRnhEqq0xYIXaIuOBPWJHSs+qi9u0WeoyJJraIROn7H9BMjsI1CyAG2dvhkEmtRhX8ETY+awVrm5HF/BdHMK062nqvm8tVCwBjdA4TumGWBtOCT0Pyq3ZAEsYn0tKj4Au2Nqw5rPk6UM7+vAoYD5gA1QA4PqjAvsRFcVk2xh3JrbYVMxsU5rQGAzEZAqtJb1/KWeWaN17qxtlArZLJlBVjxbZxQy5GRx3bY3WmfMrgOCaiwRxb22leyigpuhE2srAtawsXDK0vvvtEIkMUnnsakltEWUj9GgPitYm0hIK37JZeO2sR+pgcftn9doPG4DWwdFWECgrlSN5wXJzO5bsdFqfspavqSmoNnYdBbZC8T0VhBeWsvrtQa0s4n0DuN5Lct2MtbKpapqQPjCOtLPdwS/6OeLhAEzdCZbIxMHJ9nEOawvNIOAkWs5Rd0ousbBlJgm31FRQAXkk6morWjdPiaqoUgQnfK9kDU6R84mKl202RPXKV3PDp1Nir28wxogq8G00qPT+uqwmdlzcS5ftei12CxsRbkVgtPePhCfLc/jZ9v4JeJmusTmFuv0TNz2fD9VYtvXCRwZvxN4mncEjrWw4hE4eikF7Ci8nLOcsTHEtjlI1BqUqB6alNIGlhHiJrlgA+Lehf4rA6PuCXhgUYKYth4I2ZAkd2AUj7ODZlv+UM8lq8BWxwtgyKNbM3kKjUHdkOF4DM4FGhmxUTQcDyoUPAGXz4oH64wR1J81C9kT/7OFy4njeMGw7HgGNffNLg6NLz7g6BKfwQIGs8d2dAxu0QHOQIi/w9fxxAOvcdPRwY6yMhLnPfJFhQqwZxXewMcEEigFaxVjKmZp1zp46zKnr99nrCEV9pvcIcNGPzs3T7Lgwb1Ta8OSAdnubY2Mou5OuBilNq7rDfkZhTSYRkZkkuVRdqhKSY8nMFCEUb6CnqpwEE5yaNvunMMP8I2+OgKfkd9nLCxzlZ1ZtZYreuIC3a7cah3oczAYrzP5vYF3257I2XwMuq50ipQuTCiuH1rWMDQ6htQgPgqChQO3vA5TUT/DYGRu1SrEbxhf7rdL2XfoAsAYLiLJFZPBOy7LZlAnzoBiKLm+4aEFTiDXFpGLQt7wvM0iMTt2MhlG0/V4W+UMMzloxcsst4sLhbweaIfuOAVj53dgTdA3JP1B1KLOviZG4Q6li9F3xxzugIFwUtsJGFSFwbtSiDUkZOqXtHjRL+KmDLQxDpccMK7bzZY2gR3ZMzJH2PFVAdjeYdLjIDAi6BgWWTcW1sHw4COg/6Uvx6Cxvrmrn26LyNFmEAOdwJOIjYkYOym6sOFKfZB0mLLpsDUMnZmVrJ5zOEEFSs+eslNsYx2PYXQicYLK7qpkzI3Y8lzZX3TxgGs7xh64YnPhxiwb3eAL9FixA5aMxSljZw1+pQZkvl6y6Utay9VCjG2OIAi5KeRO4ApP1K4mr6CG95DxgiFj55itxjHcs7DOZkv6echIFNWoIr5ZiupvxtnYINqE8IYiHhMxEFnepedOSpAa48p29Kev9KE0On1rUTa/r8ZbrKNloDMYP0ZxWWAldazvFK3lMyNva6uZc9vS+VTdy3fh272vZUfC7KiTMbqAQdxUhW04lo55sW28OSEqgDgEoUie4jYaquWYvn6KVlD8kK2vGyALZ0/QAppGFkBpuJQGrW7HoUIYC0M2BOOdba+w8QN7XX6q7PdLgGu23bw6lmLZxkL2/ToWI3KbI6w4qE/OwxqlL2HVkEeudoGA53eNhZMb4omeVLAahxBRA30cRD1WEQsPseMoRc/IiE2YmZwePQB5imw28dbcWjASoF0qbH8ZXcGdHSBqrXaVOUDXxarQhj9IXouWGnd4YgOcKaAStTbLV8BS7wo0OMlMNbyL+NyKGOUS8KUxFbnJ5YeFgazKXX7RlOsJmR7ior97S7VGhWeOMABN4ZH3xJF5BNkMXgEY9Jkey7DVpPgYbHSb+uZs0pzBv/XxZbBugFQ3WFueLK0aCMngQi4DLzX4Foe6yc7hIX5YGoghag326OZo7ZiuJDLJf2Mu8aXHVtDMe09Yi28Smuk82ZzAsNWrJKkTThcnycdFF/c+thh/JqTELN+cgHSAyYoZvJMuINTyFdwkAa4dXzYWd4z8Xu33FOj/OgvvKLhKW2nX0kNJUZNqfUiJwE2m9HgM8IOd38CouBW3WAYPAEBE2UFhP/qGO0wyk8qFGXUD34sXmCbMiwK2+sYSy26+26hYG4JxQa7izhG3daq5QXD16WNETXaT7Apj5NgYugBVRAaxkrhVA5fb0pJggTAHi9fYWzYO1wnp75ajLm0Qgdbmmwl8XI8IKHlAwtWXO1rlpOjW6B+aTG2kijZ3jaEjdnqq75VsyzM4icOD2WV/AABVc2NGpYi4BdNZDuxNQRSeUWxfiTsMo36HD11WljI93HifitLY+/ADKEv4gNx94FH9IqOfbpDuB7YBLScdazVPzUUSV2aG16teXme5UTadZZUjc/zqnQTB3Qbwp6/KLLyoJ4Mi9MO/AWDuN8C/bHb562wD8DZg0BhOXeMxOvkgHiiMjYx+cYhQgLP4jaCYnnKg4N8AFA/qbSia3VB86k6M/75xAyTD6O5fEzEChD8XK56sPrcN58rnlqo45SxmY3IGLfPECJiIiu0xAkjTz2J6jicCgJuCzkJkykgljZU3+AMAujMGX4K5iV8iIJTr6RpfTcS/JtwMi5hVRjAGtoGhL1gmxnBIicYM4fuNJGliDogan+buA0Bh7g3T+CLp0QWBOwvcu7+MiR7lEAxdvdpl+Xln6GUQpEmzcghGpxOTp9Ygr8BORYEWewN+lTV/jHsXwbcYgeT0EFmYLjDUYwM2ImLKvgv0XNoHYWGWUsIhllyyN4tRwHQe7WNpDVJuip7I65sn9BmGWOZy+mkJOWV1jTAiMmpdoHhOWtQ49MZMCLwx4ZwDjtXkCL5JTSa6vpGztypyI6x0QJ/RBxhXzh2gjAQLJbVdq3Zl+rv0YCOu0eHTb2CLLI3hDhRFevhw79oQcvLlpfe2bmM+nkA/hvjg5iFlDpBQ78e7eiKtbAaJdGQXsl3nCCSqL2SGVERPhNEVTFUcghcy5IqCDekgGYNgm8cGMP9ICSPWhZxRGLMWdoUHxqntZDW7Ca6eopH236ZtZ+wsWtspPbcAUsXaWjeTTjjUXFgx51dBBjghWZJR+lLMmBmtXmF8yShH4DNrsYJfcikts3RrF6I8elETOcCwVFqgAuxvFSHwkxXbR2MmfyyWoXFwJRx4StYqhzBZjOtUllxjk3P6ZVDGE9w53C7N4T7NYAO1HXYsQHQa7QyUG3cnlSwKbLpz7t77td0WcerJHah2zjTVZJywmbdgmGNezsasx8dHwbSdAuiM03MMBeyfUqiDcLSjJ47oY0w5PF4kcelJLXGfJ5K8kZau2pwJZmikgCtbjS9G1vUEenH6Bu6jWIPT+nJENuNrJR7XF8rGzI4xPYhBrvkRgAL68gQX3Sd85PoYtid/dmDEZzAGn5yC76tKbAce+W7sgplNs+ktzpuFHYoq0Gd6eJNNL9GwqLSOx8w3K9iFCwT38TGpIZO2hoTPo9vm3hxG0BL7rrysYhreIx7ii2Bsss0YNTDK28iVw29h0oj90i63L20vwH2SxKut5UkriQt745ql56zFBKxHNnrCeFjDDnKBGs7AT9bqJqYKwK+rSc4C4U09HdcT6xhwCS6Ylxn4TV/cArOZjWZZfsJDC9cRKskKl4o7coq9o63O9xWUZNMT3EwPT6BNfpDRh+ZAGkMb45DHXOEfMzrNwE2+ylQLJYLGClbcw6sn7aRwKNtzB8DBfgYH5/Rc30wbC870WTmFSgbgShTpJz7mXljfDuuxSzNyhYgDl5F/7NlfdB1Ok7TfsLk/HTdWUggvJ6pnvtZQBT3m7TfczI+siNYgE3LLNEeWGLWSl/C3OR7m9K85y+TehVBP1UkUnNsoyO7rB0kM6FVGrPgo+hLKPgQabFcZ4yCP5pRsORqkkHMGEKGHwHE+AxGJdsJaXo9OmpMLgDA3RpQDgRKCogwVYVaByAmdXFB5EJELopI3AFRgz2tRayXGUbO7ZJyVq6UIQGeNjSHgb0P6+DR+7xq79gihBOHEifJiwudqWV9LsOF94yylLkiKdkID4ygt2pxMQwOcMazhhXk2M6End7i0Hjs03lya6TVjYR0c4hrB6D4LKo2UPVsqzGyDtjSHVoQz7eS6lcAlpJcoAzKFamkeRcjkGkDAZc+n7jMzkgOuOx4n52/HCs3wHguGsEPF8TQqSaOyIcO+Vp4nz+pbKcA8NMXp8bg/2K3wGW4OVjYAGXUgls3FCXewu+ZgnQyK2HraipetlRnrqqKCwOPrV7TX4/i+2GhrAS3ofB7ts5UlzAGjuNlEFlilzpi9hP+ke6ceAXKWhnr0UlJi0OaIk5yR2LAOc9bhvhme41oxwkZ3WD4Bb1QroppPIiriJZbf5Zsfeyx7BCgCN15kNV+VjPyp3Gt3nU+S0LjOK9rQHEohiTuluWp+lodgMMYJDImGixK8YfPjehp3Yyg6Qyhx9ifFeSk5oOe4ohzS9mDM4AxMlCQvDjmE2q8KIih2oQy5w3IjsCRxJZzmjckiUARggk/MmR07euc6PyTHd5+GrF0JsSvgSGtuvXp1Tsk4DlOchfSzpPCZwDABu45vbHHunFzXB4cYHjI4ZXujwJr6WRGj6SBaEgn2pmKTwXvmRMJVc/TElt5xVyIm2o52Ii6eLVjdqkneLbCzuJMrgnJsMSGa5hM8bOb0gmwyPgZAV3OrmIJfBb8HrHTP5s11p2Bq99exU1DoIK0zkxgUqsmHJ9CUzNnpKSs2Kj7YibLxA/wmkUcLbGwWvsS1Pb/LdlPetKvaIzjezFGcM5hTQ2NoRQAwx1MstKdmE5uVGf3svJrf1k/HRFCN77RPgnqp5ibkB7iFmF7A1MdwsgYG9zEdW7rZGwM0BOZWLA8huXjHmEWwO3pDzCRDnwFyMAudtmj2hqzhHDI7x5WZ2dM3xt2QeM4Q2amQaXceGljdJxmWzXrSTCVhWJiCfMEdDI8Av5dS0BTApzw0Svlh2wfWVRB3fXkoR2Knju0n+IYX0erTrz76wC6+4Ovs/1Vv28fdz37Tc/vOlx8M9L3mtRg+fzrQ++JfO3vuYcWLrt8N9GJw596zwMDHA4Hu27cC6G8Cktt7bt35qLPj9udPnz69VX/rjijM0OHv6g989FWbf6Dt+e3AnS+/+kD8MND3MvDRB1+p1SAavodiKO5iMg3/0NzQ3Py4qf1Ra0d9oL65ufVRY3vgcXN9a+Dhg8fND/1N7Y/9Hc3+QPv3UBDlex76Wxbx+c7jfqfqPQ1132Z0tYDKP338X//bPzd834VB/nOdHH3ncVn1TG3tcVLvgdNvdMb2+uOl1528/UanVdX9e/UA5P/45T8p9b4a/I3tTf62hgeBtvbmB00PG/z1j1vr7zc9bGxoDzT6mzsaOx4GHjc2KfW+/vU3v/3VPypVv267e73X2dMe+OI3HbdvtbTcuuMDIeSrv+P7e98nn/qe/AUqhCnTkVWpKIXEP9Dl72/pBfp93hl49RcpDvatB//OdcG+9cjfU0mwP298Vazgl/+RmQd3y3/f6cdqZv+f8cxNY/5FWOWmAf+CHFIzrJcx1Dps/6FY4/s2Sv7Mgb5vJvgLGBzvpPw7zAub3N+zffGfu0qBaoQ3fu9GeOM/+JubQcPXNzY0tDc033/cHKj3N7U21zfA/zra7z/yt7Z13H/c2Nr6F+D37zj0t14B33Hc77gmvs3oniqGjS3/+LP/+UN9vh/q8/1Qn++H+nw/1Of7/119PtU55zGXxh+E/Q/C/j+FsP8OYt0jwX+Q0f8hZfT7pfF3kr5/NTkLZvWD7929evAPTW3+jrbHj+43tzb7Gx7WP2pqan700P+oob2pqbXD/+hBwN/0qOFhQ9P37l5956G/pXv1ncf9Tu7Vg7pvM7rHvXrwl3CvlMqqPk9pVZ+rtqpPLa5aYwk8+I8Bl5BH6gE73zUH2321x7B8NSW+fLVngnye6hs+7+EYn+dUis9zet1XWy7DV3MywOfJ069B9g9W1w9W1w9W1w9W1w9W1/dbff4HnaOcDVPq3dv13JXq9e769moZfKc4vlPb3an3Livh22etXBXuXXXov1GBfLVcv7ugv7vY/7UV5ZVi+n/ZiwdcFwm47gn4Hov4f/e6/e+s16/W5r+hqv41pfHVKvjXlsn/NqXxv1Mx/B/Sev4KaT3/2WuyK/mOv/a/+CfUI//c2R24PfC7gb47X37Q2XF74PWLQG+HT+Q9tgA62j/ulw0xwdHuQ+Y5vqMtdUomf/9T+BtUNX+nabdu3bnb/bT/XjdPjay7/b/av7x/t+GrO/+r///+5Mmfiiufwh/wruGrOvgegOomv+D50xeg4wIf9wzc7v7k/qd379ffsT2A28//7un9x5r2/G+b73wkEy3rsPrNdkJj4XH+z/EM/2c7ocdWNEoi1fC8Mv6TwCZ191Ck3e6/g+mZElnP/Zgdyif2cfez2z3tH7cTsn7E/3Sle/LptnW2P3XdiPYJNvxU0/Cfj2zofvQjlyf0CXz1qWvcZ4EBykr9l76ufj7s3VegXjkgCgCa9iM1fdWG55NPvxEw2ItyJRmHwttF68ftXzy9jjV+Dtj6RXsP/gyc0fMStcCtH//4+iZ/97T+XT/9retKQOHr3fn76xs/qSeoevtATT39BIH7VLqLregvtnZe2yG8B+/xS5hxa+ePnj7FD+/wTu69eNn/HF4i6/CeXw48xblDS0/iBKHnSxtprgwaG2wHedBMIZgN4uc9CCP8/9/S4AI4eAHQwdAETU33n/DWn0CzTz/9CYDxk1st3L2ivB4AXfbfzvtv9/bf/s36b5f92z2LCcGngB91Tj/+cS0H01Jt6Wl96t5e4T/+vTvT4sltd+DF1eZBTZuGmjYibfqJi9p37khu4Jj2ItqNZ4BUzPydiOU80dLe+tSbH/DuOalhrmtn5YYYJLOAmNPOSzo35QASAXEtqT5QaKWKkm7/i//ib/tFb3vgdgeJjg5csXhQKDotJfmt57c+sn/C8lHqT+3KT7y42S1N408scaLnJpyG3bc+kv0bZ2Vj6ML5LeB0gqeaM5POT/3OT1RiwPmpTRmaH5twfvr8ls2dt3puqTn1//Jxy69/+c8/w0tHPnCM4idf9vc8uYWnG2OX7DxpnmRv3e1+cv9u14sntwZufXXXsZippZVI4LnXlSXj4OoWb9UHrRRTmpoZwyU8lMPrvtySnak2tuguhsVJ8GBwZslpp95GRO1AbQFKrwPwA2mpix6pBs38vnEUox5boZVqwtvtslZui50dWMuXzsjStqdGav0Y97CKEyL6U4qvUH9dHDrHdRHt5i/xLOjimNOIe0z2r6LghDNaq00FNCwlEaChuTvEkmsOERxfROBs6bian8UTmdid3eoD2/0TlOfFyZ3RsIlw9EQDpeCCA7L0C8VQQMa5dTlzBNlxhgRHUDHx4LmCHMXXlMih+p1OP+RXij6UugROC9t5FaAcJPFAtIpf298UDexarwpObDdUtEiMW3MH7Oyt00J1Th068hoyHtxJr1dwkF3AwN1MdVLF3DaxjADKALVLnB930kUju9ywu8UHjrMp2vFT71awghXdbFT02VSRjqhkATwsWklhrdTYpoNY1UkVswmnrd2YvjrrIFdxXW3E8EO6dhtcLC6HVrTix9KN0J5RnnARy4kUiIZnCet8jSNFIk/xhwXFzmL61rJ1UHGAt71kMcf0nL5algsBB7J9Z1sclKGBNTblNHB51GL+M7zyxXpFgoxDOa62ZHU9uctGsZ6mwu3khAuAx5fxvFpk3RqLOHhyeedixMkwHukEARlZdxNdhF7EkEqJFgdRIk4jZqgUlHFg/0BGAASitg/Y6oZ+teQZzBVlsVdj2tgYNgoVPXNWy9083CYmy+u9suntan6R08hu20USV0bjRL/5TSyfMJlia3Putk6kTmVzLLRwHuIMp4LsBPIEFGtpPI97FgMtorCmDHpQK7VgpwdQJyIiWUaeQ3Y6/ECp8Wuj1CmF6wZROW4ruizM6itRfSulr0WdLtWitBL1hFGXaHcdGBaTXklhyXOhN6W8U+M5osf4shkfk604a8gwjySjLILiVoYiBmRjcES/SAEFlZUkIkOin+G3qJS2D4zBWWVROyEjqVDZ+joLj+kXQ16VL6659uq51UN3f3hBtqrmsEhqxCuJxdXYYtCjZejI3Bq2VmIeGeuU/nIpgHTYJdy7SD61XKdz2Ghcqh27HWoeVevouQWWyLvbiMXnmCTbeLrTNeyADSGPrNlCMcQLMa3zDtW5yLCbSljADHR8TUPUaO9UZjaMQqFdp8sUsW3ffSk4JZ+3TossdaSnKrXjilignAsuN7o5w+7UbqnGCSVLIG0uhvSFMjuLeyjujiNKCoFAhjFgAJYb9vC3E2eU2ovlRs3wnISFS3j7Ok5nMccT5uI4t4vU6cm7Om3mPMGqxStRUMAOuuQlnioHo3TIbbjR79zwKW1IUIb6ScYIbSpr3rn7U1LdLIeuY3V5MagUNlQh2jUy71O5J9Re/Fj18eusObmAp6DXK8bhusdwti8TtXlgin8A+DdXBvHkdTTnnp5y46g9Roh/gjUQz2LG5iwrTHjkqnItqcBePM6/AUcHrHSwBmrgUnbDnWnzmkHoXjn8VrPtJQ0MLIATP9QzRY9xpGzAqRaSGT5ySfkP1OoHNnIWCDlUX4r7QB6p9KqF8lHoA6w27KN7T1gZ61tgOdLYqPubV7i0YLoD9jdTE7yu3MqgUVgFSpvjh5wRVey8ahHnpuxvDtd85HmCsQP8DdQoZPTLoFWa4eaFezxMHYAx5XhBXsRr6UpPHBrrO8hcF16vzhNVtlfUG35t3ym/OmGPjt27P3THnh0D1y6fQLUXar9xhacdsbiYUOsiuBnTE8EWY9XUL/AsGU9cWghWpe4AVRaoHUqNbwt0UH0AXhngmvZq3NxRWUDfnUqNCPfG3qUXbxxiZTpRWU+VpJJKrli8rcrirFTEmyGy+8YQ1tR2IwE/41v7/a/8PS2OlJelCmBOLl1kf/RvsEhfu1QX6JjEuDE9YcyueBWYRIQS83eE/SlgPAScaw1FzcqVi2M/UOsgPAsM/Nr/4tfcU+3/+ev/J/D6dvdnFDDq/gwDMNyClPGXmtPJHzktxRJytVWOospQFb6X777ygvLzZ78b8A8ECAoe4PU/8z11BaF5q591dfk0zXf72h+e+r78inYSfgSff9L92afQmc8nQSWhcsv34x/XdnzHJz65btSPoJdAV39AafMlSLWBl/1PbnW2dwVu3fX1fvYvfV1PbsFfnRi6vutra+1/8gkWn/jqAy8Ad2pHgB5F3xJh8llB1ou+QFevn38iiIYD3fWBud0W+G1goO+1QB8FIfqh2+tJLfZrBmQDhQCIQZ+9DdDWyk+EOttBiL3+gXswPXlwtK2Vjo3+9P4d+ycewYT31JcCnu9LbELIw3PyHH0f4TuOQXxFj4BGeKj/yPcV7+JH9oyA+vbfdiTe22dvR0cXKO/abnHOXfXwIKDs7wKVffvOR+IZU1Y//Qha3AOAf+lve+6krHX03PnSh/VCfB09t/sH4BOl4IcPuM5HVLPBVeBB7PV+ZuONg4MQ34TjO/CKRrmxV2SFzp5n0Fw0+8CFBvtnZd339A50dryGtXIbpsOx0cl54GZ8QJtvgxGFb6Hdx+1f3O7kIsZ3u9P3d0997yEiGBhdQDIFYhUbkkE6iZNfchqLLj/p/PSurx08ZXilbNd1dsNze2/bPcp5/WVXoDvQM3D7Vmf3MwypA4xIlu57fYGOQF9foO+/9wI6XiMsPb0/tV8CSF/57ImCvOE9D3Q7UqM/wLdFe18OOLi6Q+T+EcKEExWw8QIxOGJvD9IKZ4N/B3AS8NDzsqvrI4k630989xGpvq/u+h411dfj0lK+VMbiKKahbL7gSO++1wPI7fN3/Wtn+8Bz39/hMW8PLG1dAX+fDf5AN3GCsrA+c68pwLqHQl99wOXke7v1zgq1k2vyXty55vPn9s777u9rEyCDRBUt6u9cJ15/yYXyba9gFaPXCGFbrNeIYpxXXZ0PbLbXT+yvcIsGyOx/FvDBgO2BbrBLnKzpn/3PX/6WMue//OzJLYyj3ro7wK3LsI+sXhbcZ5sjt+72v2wFU/pqFY2y1QpbFQWTjnn9tR0zlKe6pKK+FZb3X6ygywb2DXbd/9lr3vMflof+lJvm9/ccXGG0YX1d9K0GRh7U19d389JzSvhCVPUS13dSEMLuPeCn3lfmRWVbrDuVJaeD9w6uC0LOb7ATxbDxL2zIC0Fv8uK8qsttlxdcOBUeqhiLb4EILPGLTH20U4UjCu+Oj6g6rs4FpvJmU6cOtbgmiFxIMUg7ZpP02sTg1yr6wI/hVwGfcI+U6JEbNMfOycHBewI209SZGBJvdL5a1BN5FjzHGla7S9bmqJleNIaL9kBkdwmaz/gocIcVxOJlOUbIwPq8/IfBgrk3Lso2S/fI94fRBeH7kNfDX6iOjerWUGvus5D/IjwXAZBt3hFI4CC5XSJCLe+aiGOUt8GiJmwWMUg4PQWuA5b7Ihzcb/DRLW/mxLAxfIVUUuxWMFOVQwT/5We/+OeWX/zmV3x3z96pfHLr/wo0N92vr791197XhFcd9W2Pm/GV2LSEV60Pmh63P4ZXYncSXjW2+Tua6vGYBN6sdjSJ79oftzY1t0EzsVMJrxoetzZ3NMMrsUOJX9a3NXZ04CvaBoVXj5seNrW10ytkAYSi42F94wOEgvYv8cP29vrAfeyeo5hatTc1dtxCkSfz5H/zj+LEzJed7WBTyp3MW3drNjK/eNLQcO/B3ddP7j+89/huly0mOp7YGLrb9fmTW7/6/N79R38YnH/QdOvuc77ieCdUfrwOq/GVY8B90P+LNrBisQbtfvCPg0N0nzj9zcbi8An8oYeW9TS4O896e9v7kQWxNG41F8b7lngVWF4dNwotMdSYT9NY0HfvQABj1HiNBjpoqQv6FJtvDcES44Uzp7AByI/CPLA03gIfGmSJ/T8Ogvv32asndersNU9TTcxqvWK+CTkPemZNk1Pk32wjiFY8S8U665C5EdHORjBHtHsfGBDdfK8JEf34XsONiG4ARDc8EogWA/NtqjqsHTq+Sli3cY2VayMhQJYxfmpOXeCd1EtpI3TFsT9vnC9JRNNseft56A3xy/82zhdt5FKNaDHzBaz+CLBbyUtAqxW/BNmDQic8xPK7+koGvkbGX3lTzU/RS5zueEVfnZXoVnFgo5tXoIZGGrsq4txDy+bwmTk5q6lzpa7EKyq/KfGsbKVzRLt30r940nT/Xj0iGvF9E6KbANGN9QLR9CM7vgBgSNtJbi6O2dyM+ERW5rfkseAkor2QJrY2pgcBColtuvqEOAhRPYZ3juEOeHwSBIE1NCZxDnpxeZ0GJg4Gnsd75RLYHEtbTmzBIwhInGH4Aq8uO76gy8lgEIlqFQuap1ONXmNx18ySePCik6ccEOO6Mg6+eNLYeO8R4rPxZnw+qAd8PrbxybYP2fQ2Tjh9XEd3uArlJNBKDYz8JrYB9O0sfZ11dtJzqw4mlZ701CQLZ92yQE8MoqAAubyzZt9WN0Xo4lD9hEZXsUqQsETeYVRlzhqNhdHZzVl9Laq55mKjTc3A4GhTEzC4TbCxaM4g+/KQ5BdPHjTS+m8AbN6AxiYXGvWTHHZ6vG2sjBm78iYjDpAdmCZ8qi2/zuL9T8FJc24YWNeRABxCsl2ELOYfGSNv8baS9fMaIYsLvLiMhdmjGyy/KMweW9SC3YVl98NDKAFAEIfCBBiNQ+AZ46NserZ6NUm8Cj8hyQuzxhu83RDaGPkrYSqdDLHwCVqWx8soxwmdhMTjBaQOYWHyLUuNV/MR/Xhbkk/FvSbYwgYCX6m00FTcwNQ8y0Emy9BacOXKwFp4wInY8J61cL8ZtaUtxAlteNPU2hwgCTqUiyA3Ui3u0r2GYG+hbAkn6eI/Lp+zVH5Uak1V+DgLhK6zAt05P4RfJRLGZNFYSbmpKQRcvARt8WLp4LlH1BiLQV6edgpobaaH0IKOTldzO/rkrrNMFHRo6rQ0sK6BgTiuRwu4aw9QDB1ptRdkabUXYUncqzlIAv1qChKI9ke0hh7ejP4G1KGNTQ76kcbFRbwZL/uWBS/kmlmJ4gj8d318mcU3nbUCCm4rYuV3SVVSSxTnJ47kVsk6E8Fo/UqU36OZha+JGVFz8rQnfSmqTwyy1Vle3vnQ2kmZMzsKXp15ajS0bKR5OpDYkplYHFXuRKwvnjy8b6Oq8UZUIac22+KGL4oEXXYOa19f25R2hvvuR1SH9u2PXAs69z+SUsRL3LnWNDKb4EZYcUcMGaMLMFM0CshwoavV85tmBOtKS67NFOiCMCrQi5iGv3lpY7b9htYtFugm6Y99HKFIKuT1REjcXpnfVC+wlMhWMaWpV2QiprFQOY2WOtIIAIKX5XY1tTtNxZWG1uBwhFoKmSOEaHhO5XAlKY4Y3JUT98WT5odgHYJ8qX8Pg9erDK5es3abjESztH9HChl+tRpien6XV8UuCQLaF5vhT8MlozAn7RmHVoSB4ZgxggqQBUvmMPidZyhnwFaDIUMZlloFF8WmG9Z4PsmDNQguUbU0z538CFJm5ki9yw07iEzj7UWpVeNwnUCQF7YhzQ+KuAu4vcRyw846UdCleW6X09QONHUsTb3gTVOH1egfmIR5MQ3ST6w1GpWzQ6VItxZZi2OOinAyFomITsIiqPlmbi01NHrUvHASbQrisrsvFQQIw8kZ4ZssjvKehPHJL7chW10QqMbO9xiojl6gOzXAh+W6HqCEQegGDOoQb9+jyQXnJPnG4mz0LV6L82ZCbYJXdHPIuC+A4OK1AbmIsTWDLB9PGaE4C57qZwWHWDZaNLVTDcHaiuCVzmBq0efocqGgU9HAL9jSXFAeVOz2QHa8umQdO8O7ozlkGg3oWGiYNCoIJHNGQYc0EIGabyYQ+rsNjYJAdCGaj3iNrlS6rR9vqasMr2EOnoD6Rh3N1bpZLl+rr+l+NNBEsLj0M07BWBnt0dGsNbeJnygK3aYLQYdX2JwdiwvW5nPwu7R42WgQb3DhQYY/Ds6ot7b9cVDxyGxUaOpkNLW5Rm3cfi2m1tpurZJZCxKr/l4zorPJo2dEOEVaRI2qRSQuCeVRRPsOULwcA7dBbcuI3/VMKLQv7hTWTaV4re2jh+bJjMVmW2u4eldS+sS2GZQOLsutogVEo89twkdW/I0IoB2kEQ4OBBpBx1usOC1vJzUHR/SNnDF8pbq2Eg+aOh9N7UlT7yfV6BtgVWivib6HEhjDWz3UCGTxGc2LroMWn0l6OFnM5Hfw5C688nNr2U5lBvX/kMhSfzNZGlGRPGqWisR1I2txA9gJA6jYpZBHhQyQAvQeOGuJLUy2DZ6QbMHPEmc89JOQ5IHlayUvCTZzinsc/F4wbHy+JqnCo6dYqh9mHR4B9QEqFBPWCqt4+Ya4/H2K4MHGHEIUPttlfWhGDL4yw06DqkdcixhNTfjWXL/QiOz8RKLZzgKnqBkHkU8aXRVS1g8fkyR5dO/BjayPDp3U1ZwDybaqExnfO+fVwigLvrV2R+vo6h62M2vkd/XQoI33anHCjETMzCqYXLgiwFHGezkcUwztrdyUeFSuOcPHpTGMwqW4sVWKQj/oYXBvA9UI71D2bETi+kYRbATSLbj0IqewEvHvVEjPoIdRLR2w3ZRxrEQ7gvtiRwEYZjqMjZWkEPyE3+5LM8VfZ8b180Vz7FB/U6G52rxAKME40/SGuHwFZB63IPBWoeG3nl2CPxXjeMXaesRMle1vnaEIqSgdt5fwtuhUWVyNpIxMF8uAowP+tbW6Rj+ZsRlWxtvpnMgh5wBNMgD+hf+IQW0xir+SNaqZC1nEezmJd7vFjzUe4N9COxPTbdJhll4Fu5N3wC+vQ/9+Ku88YzPkbb4YwTfRnKnzG/jE73pxQT/eZYk8H30Lw5hB0TVMVo/vUkKPZq2CkExQjo+GtvE8/HKun8xyPTu3zrZOrLEp7AT1Ui5t/3VV1sTt6vzqIPEAIJoZUBVjs1Zuk52UNXa8aw4GWRYcwFxOX94xo9sCN/CRvlBhkaCGlvpxCChvxTa1WubX3kVA7ZpWemivmp8E7qoWVzT3g3sJadeSHERByViKIiD64qx+EeF/LVyy1BX/NTjOropgHiataIr7Catb+voONmLZJPzFpnPc3pgf0aNBlo/a0+Fmi5mMapRjiLIcrwzf28b1MTSvcd5AIw8hBRXOckPsdFBTl4toQ7eHavQPYBfHFg+oIICZ4uXq1S7HSCENBMXrbgpzGuVX6WcxEIowgWWjdKbpW4N6ZA9hxtjtQpr/FcxVC4d8RqmkmUpiO5E+epHlYTD+QHcj2tPbPgCewV+IEfkR2NIpWqm5EnBYDPBhvN3Vl8YEc9Ia4Ay/dkh9aCw8DZPH23sQMtAH8WXMEUaGTiXZ+DYF3jSRkAzMTIsNHmily4dJ54HWt2P60fkcEt2u4zkgtR9wF+tBvScO75HaGB1usKU23rzqo8A7rfQ6yvei0x7EnUAIaQva956S/0sXkqKUJZmtBDfFzUv75yy1wkLDctMDCA194yd8BDMckgJS3r1KbpWtO9H+iO7r4+g7iXth+XW3gGdrRNkAUbChqX05Dxqu7TBa/Jo6S02drKYOoamYEd/YbEMPqHqVO1zFA7WRRJMnpsissQ9MfZ2le+/FftXDJh7XeOCNwHkNGyRfg9yuCmLq21mqWphHU49vMVSvpFUDGg/vJ9xeIZKROjXTeY8udahmA4SxTB4fMhYSMlaE6/0gajk6jYbXzzf1i0N4TTvYtBjM2aQ584buRESrMx21hgvk9On5Q8+5I8eysXGj0Vjg82sSJk092mQ3IGrQA44cCdm/AGmAisb4BScSLOdgiLoSDwShZmSOgKX1WIatJjW6zpd/yqdGdz9LQjoH22h/xjnXBu4C7YI9eHDz6uPeV72LfCy4U82/RdmEPYmFllkFkoGXcBuksrk3eoc7X2hhGfsRkH2OgTIaZ9tjZnLHKMRkG7yVtLgIdr11OGXTilaSWYnjUX/eiq73FSy08kYPFdlSiCbkbL7YU9ToZ9st4CDDa2tlWRO9cfglqpTzfSSstg8woxbofrUEprhz2A8Yv/7eY8Bc433PRu11jG9jDr1G4Dy+Rw4Gp5EHwRUr65OnMA7PZhD8j5eEnRBVkZlnMhb3oowRlO64CtD9SnO/Cq+5xZ/O1sHW575rSV9TLH4OMr5cTVqnRbT4z87Nygzekp7Zk0JsZB2WA4ACFocO+vQkg9cJX/BNhcE5fXlDv0ihYX4Wxw0wYehNmZU16h4zm3mQDRezfZjOEXEKDjWJQvEX/+d8E9Qs6G3+kNyhiYsHBPckyx1k/syXBSZTZ0jRS9LRsUvicNepS87kqGIaH3lDDNeomHpHxVz4zK0ho7iKcx6/tFYPro804H1umTh4BI484isVvEX0YnKrZoIHIUbfgjlAF1CjBQ5+DyC1PKGn4zKCrdxXjai3rXjQQZhxAhb6Zhjj1aWCsXAmIw1W7A0LH2FKj/uEorMaFHRo6hj2w3YRLA/xIOwiMXNSrjaK7XOrpBD4sVVWHNQn50WsrUnoguabdQE6YPdtH5cWODiC7HQYb4jlPjtpzhqpgtybiZNSYBMbGNhfSpMeBz0qNmnAME6cOcGdkXVjdBomhXePBvnW78EpC5bwrtOzK3N0WiyZ5K6eCyrhbvR+N0fM8hVQESx1kCYEWTVXoKAb24zhlkxkRz07iRkv+UNcCMUZQI66Cjzo0uhZU8cR78QDmvL5XVAJmol+3wUGl6Y2rPk8N2UPksZCllYJPtgKhR5wicTwqmmjXDJSoPX5P8ZUBJpp9mzGYBzbk9i0rXjqlDvgHDCCl+V2nT0hcUyMeMA5mfzFk0cNNvUfvVeVNEuBiLk01uAGnvuKDNehOAbVMA2m8DaYSVIg0mswyqdnwPL/OgtuMW3LOWvuIgt9SI0i7lyHvs8STszOzpJaO8BYxtYQyuPCHm5NosTDs25IWRES4HlP4ycWv2QdfoLFUM0NOgS1567hKLkd7pjRO3hGfU1Huk4yemgSsL7EDQ7MdnO0jTjETbh0znADLmm3qLHx/StJMYojWz62NmzNzZNsQGziAzcK5cbR7hLLHVMb0GjgiAGhaWeIqxknEYgy3ebmjaOKsbds7XBVNB0GLQJuv3kxrW9M3/5JU/3f/L/36+v/5o5UJRyxGEE9qtj7jOMo1EGITs+iNQNYXRnUM2uqhKNto2ohSyDTAGp4T2JHoxkC3nEViXH4CEgHIz6D8J1uoxumTt+zWUBH7+RugTgWD3iv55qiqeFmc+g+huke1Mto9LzPrCT0zCTy6USSXKk6YgPhKo+PwiupMZJriHUexTFnVsWWz/QE28WdAMy+gIVfOZGkoM6BF3GVFPKwXLD93pAe2QCRbqZyxgTG8nCrX2QT2vlDK6w8SJzsycAEy0mATLyNBnCZH75cc20YcMxo6rw02VCrnaFG34jf1REcX1DWG6B9UueEJmd7jv6HN4sQlzPx7+vhJZ8ZnrPGIvpSzJgZFVpaTDscZWc5XHe5tKOxt6dRj/CImp5bwKjK6iyL7LPcuLrnTKAhvkD7Hy0DV7H8ImqQ3RiMRPsE/DhoRomcYjRKESAShxjADkcB7cbVEAtHKKGS4EKtoUCO62IqCppFfmvTH7foeU5CFE0vu8yAM4OrS2ArILqaWosMxS9dNQrTsugAtMFo61kMLbfwnF7ccHZjbXpoKkygQiLW1jqGSoSLSc/0QN84S0wpFUH2mALP11k6RIu0WV9Hq356i+/T1XOJ9/CRR+KJzE3XvkWjYqQlfLX9+ep8dMBKvwjyhS2XHdt6S2YC1h5Av/uUex+L5gS5IVMiORIWKN/RuyZj5wIPN6INPB02pjdo4eJQlMDD811RXAYrUiKqd43zBItqbtKYGzTm9qknghLTP4Ajjrf18Gb1apnf5DvJZotsJkfRB318SZw/Bicpl2TTab2UgAnjzPOL6tFkvCw8vWvuDf1xcMqTov3HwTAYWmogVSWOpuJSU6HTVIQ6a1lW8RAxAuHzgoL21vP4AknbQJGChvctbmkdwuLO+mRGAkYJciIJhM2ElX1ZGgjsI1jCSAbbIcedyOX12kCBFRuHT2S4wEwMg+1HHcuEB7sPwGC1vFcbHyAIcCMkN18tx0XkJ3PB03QijvEOCNgdxcY4lI10N3rcMQIHSsoz5YnY913evCyIYnv0FKDgGyJqiMJGPaUMPnj0DVBv7wn+IbHv0xdjDHRyYhVjz0tRFixQ/9IyV6Ixt9nQpZmqoMsvhweuBYI4xjiHk7oA/qY9DGNnDaNbU5c1iIfFAogng9oYnGW5EYKBsG5k9qzhggoBClc+AsXr0QjKv1E3DDyY0STeNM+PmtqPB/9qjRmBfQzPsdXk11ml2gwPEDQi0u/frMwwN+q+o8ymKq7AptjtDyPD8X4F4u2B0O/YPuLpGviRNTaGOD/eZeU5h+uXTkBZ6MfgZQ8CpNxSQEvMXHpjhrMqFaQeU6KSpD3Elj8/90DQkM8JIPAUtR34j83MqmFII56BZQEj88ipjMwIZGlyCh78KuV5OHr53tMlBUAxBCNr9YBf30gS5fHNbO3FcNGHzttoECcRP0bTZ2Qdh+BCQAlDshJIlCVj6qjOmHhbx4ILdVg6ZWsBRtdPZpWMeQEgeZCkoPGsRWycXWWobzVtIJLWzwq4ebc2VC2dA9Oy9BTLXxI00Lc5gyaAEY9X83tgC1avds3UCUstm5EjDM8spWF1GOOnmHKljCAxrOJLk+jyChG1vhGhmccjQEV9na2pdASYJt+u8T2+3QPEdKPE9MysT40jQOeY7hLaY4m8mlPDB4KeROKaHaoAXobmIMEVl4THTAqjFDbB9uUJtnPJrs6s4KHjgTh90Ca2OiERKhGCO6+GQ1CIg9MTx3AZePsIa3mCZ/nYqLVxpHlQpMm/PHh2akORr2HbbF9npdUm3A7MDuBYfh96HXdvZt2n2mjUo1yWUlRwG5eEhGhSY+mSbYC4WDukKCFBihYFTy6jD63gqYyP2GaiENJgMZzlwD0z9+agrQiRhMHBHgTPrZors4k1gx8LY+ERc3yd+jN2jpHTC4vSSjez6etMWNshsdGnSeyhpAY71ry4xLY1fK4W3iITxTaBgc15RpujIVGUND+4mcFdaWJAgUMfmc9gIxjFZbN8ZWZyot+DiqMltzGPanFUjwZlsBt+Z2FFRnO49LUE4dscnNGjPCoRn+Ax2xjSh/sdNRQgAQ3yDIwNjA66DXuCDDkkmkFZQ5F2AWiFCCUBBFsJ2pvJKTQrgbaVIHgNjg9u406TqPOg2y5hRrFzu4IZWIPrFTZ6acsSkbP96GZmd6H6D/FpfvpPyeuhJCM2E2GT24o0oVFxwOyORDYbjVuJQdcGBD+4Q31YC8eI49Wyntg3ho+l96xkFBGX02DYGUebnp+B/6q5MKax5PIqcDwQLjK7SKzY+eC2NWIjR5O48eDSrvYmEq9FsTcUHCL5zg66isyix+/3maVZ/YfYvkBnNedKKxQGlsO7nvRGMPKyej5xh6KmPDkJzxIcz5jTZ9DPbWP4yDhfvCMSJG2e8pzCMedy+kYUPoKmiPiJKGJjZcnMH6HxEhqWZgjBJxGJSBU5jCwU1oGiM4DpQbb9BqFfWVJRwwN5OT0RMjOHbGZEnFw6mWU75zQHfXWnenWiACJzvwWqNbU7jV57xYtacI/CGUq9PbAHyyHKwueEokzUxiag13v4XtmFmIv4KGWUB9C2q4UtMElxr1CU9BNk4k+gMfGP5XWO1UEQ8riUFQVKPYECo1NQrv42I0ZozJ2YR5IF49GxMzqGR5tWPH14Vq3gh6RRqvXRyjDL8xYwgmtMO8qgoEmTWPJg16lSaHs5MtAOy8AdZxcHzbiX857oEQZNHRE+VfZRKJ8Fw7hJyQPeZIWx3K70L8muDi6w/WXaYeBmM9YbB9sQXsr9N0xHWYuiP5HLVcsbtF+hekC41bAxq58OOebiKGiuENYAjeN6QGtmN2ZOS2J4tg7wHFB5T92UkNBLuFE6ncxiLDp7ricy1dIoLAZr6JjN74AbBQBiQGDo0pgsmpvHeuhE3TmVSNY8ONZwnHhGDuIhF6/6SZRyin5+gfzeQPukN+b33ldtG9z63wvj+ZjgKTteZrlhKz5ah8V2csN1dLCc7WSslUuwJG//IbQN3z92Mn95QiRFcfTJEG4O8UcjswkTx6WxUbTiWcqmYxMi9Q4dU4oMbQZF2gF8SIl2uykMtlCm33SJzS2KANLcMJmsImfvIk5DK9QuwxxAbIIlr68Om5k9bM+zhcHV1DcxVdMsbxkj2zKLv1o8xN0QvhPuOA0hUDJGKulBi70YV4yhE9y74aPROIAnYzSmLyzry/PwyI2xKO6qcdzhNtFaVmIQGsBqZSdDVvJSINPhB5uUuJ1hrMd5FtJwiGdULYxbcztsKqZRf5o9xA7+ei1MmveZcrHoLYKxMa5hUlyyIHe7nCwGXoyUjDhXLVJgsXo7iaHpvSnkth+IR2Gv3uApo2AJ6IF2K+g+LLQlj4IhNTkDUBImpjXgPmVmieXXQR3dccRqIof7guUYONgi58TOd7bGwsbCmeL+se2UUZxno2eYJz+FVoV5emhWxgUY4BtH1nH18ilKqKr5BbOyZo4kgBGhS5acNSaHYTRoZh075zFUxGg0Q2tkH1arpgKueToXLZ2EZrWoK2k1V01XkLRim+SxN9PWs6b5uS/H856J8GDtwVueq7leJ1Ig18LW/Aa+Wp1Q0s318002s8gqHJ2gW5ILmM/PH6vFCTw1Q9smp+eebCAAFsA0D+dxF4Vvt8MI2AkfDRPQASt23gS8NCevwO7G+J9y7GJnAU/7TW9T2Jb7imP0HfjvPNstQnU1UMYOpUVMix9up9RYKxiGicLEYHAWzHpOB6sI1TyDaZ6hNHUIWGQjsAyNozVrENxQBXUihogW19A8d1DTx6geMBcpusHWNtD5ujrn3ivfV2ZnUWQLzLFA2T69jbXPQKUsX2hm7AoTGObWq1fnev4Sj9yzsVVz5NLYW9bPiri42dlBNbdsxS7Egzmzo+YciVq/pA5cpX7lqcGmmsyZa5artFhXYvzEB0+4JNvmHec+0nlZ4wB4Q2jqk2lrPu6YodOz+mpS30iysdFq4fCP3EiBfq1SxSzxLbjKGrYJTbLiAf46VEFXjGLxq5tG6UD6CPwLWJHC4hwNGutReegDs+tK+4BW3isGynD5Dm6I8Y93za0gKuLIphU70BN5rhFswasgTVOH0ehrzDZT8eDE5KmEMrkNrgrK/MwzjzPU36t/L+bVOLAVewMYekf6y86OOYPZ6jckUQKg5kiJhbNmKUOHDqCBNX+sLzlGDn20J857ALNWr3ZZfh4wxmbSMAWBT/iO0wqMUUApGsXHu9WrDUqRoS4dU16ZvqYOoKkT0ugrsZclDj/bwzunO+2q08TSi1PWSkwpPQ1uLe1dNjd6ZKKoM6Li9oETw5maEuHeOgLpJ/eb/kap7rMzxrezZWYYm3kDmhIjYycZEWvlGx4sXWCpVbH5n9pUSaFfnoHDZe1OYxorXw30UqSCrm44BJkrOGn/ZVw8YHBllkB6CPMgeoyfXi3xnfsjaqNHL6n+sFFcZYNl/bygVkvGlseL5vAZjUnzcXjcjUXN+YvGpNHwLAgIWiTWYkKj3ukwO43hyBxXyW/7FK4aDMGin2oJcJ59jD7Dw29wPFCuCBEuuSqYiRF9p1hHcRnMqMumnYM5afANKHQD5uRtY2TcWj43NvJsfARU7h1X4McO7XAjUvStJ9LQnb4xhtRdn8T8cV5L1BqKGiFH/vDDk9QHWg3LRfCvsSBKeu5Pxbg6WaytZId5jPg6j3pzkCZT5taC56igB22aOoym9qpJLGieGYpncUwaT0OER1huFPvIpUUfCCgY9Ko3zYuwk5HnrcEOS6yJi6+HNanibmI1uYN0uxM+MfNtDG1h9uVBpQ7WJIxQxcPZapSOXmOQIHskA2/g7ILEURcVwISFefkGCh2kos/1qTHKoOdGyxlSDfRF3gmbcnxizltxWRZn4J1laU8MQCM6os5ZmQWQq/kUdjnEMy6TC3pkRy4TJKJCDMcMdKNOU5815TWfHM0YUaIcZJcF7knaKfXtYQkRodfPnV2YRtq5b/zG6hyoMuRzMSAYp1tDZKzWWQdpTNHbmJarSWkJNo05OCRos5Khtq5dxsmU9XYEPuERa54NTvBv7bPxQTqPiI8LnDwHxRraYMzj4hiP5FAuUz4NqppAQxqkygSOtcBPxK9iTiz1hCNfHUnoMbYdjetD+3p4EZ0tjMvYkk/BqKYiVBOTJES499nxGgGih/cWAV5eAOXYo8abl4Znc3034sPgeWKH+qoT7B6OVnOTFI0nH1Pm4fHGAB+0BzmCRADZFRvVczkjtKduigkQ+QF9nGl8BukQnwFfFztZjfAzaQfGm0vSQ1h4e2PYTQpMWikuV8H9LGEHxqYIUuqFA4pA4c5vJl2b8AI/Ydg7nlHTZHBZheaNjQxOEjo/xlpm4Nax00HPtrxErKY+a/K1c0JCXthAEku5r+HrLAr+eJRiFmAcix1hbn498kYAPW5TvZrW94flDbR8sTQ8AE7+OwVCsF7PzpqewgRaIyNLQ+ihCJsft2MSXPBNx4lahFcAi23Om5kiNQBisFzKcZ/4GyzMMT5Cx6FBkDGQm5FN/WLSKEVJulGggpSJEZL5+iTUwOTlpQkmAR/WcoaVTjHlZeVN7SS4ZxW2oimkYjFULWzLYxdUNZ0KsEG3uER45XRHzCn41jzodj1rNK5AmwwoyIs0xD6zc48GCDmetKOvRXlZwy+eNDzgRayavFF2UX/O7fHKamH8R+iPjW5QfYs6Sg13Z1GIs9W210Ll/mTYypyIgSMgok/UciKmbD7zWoEbs+JU3cSpxbOcsSzVbIl0iprTHMZKL5hnzV1NIz6KNe/4iQpOiRC6l6eA6D0jEiJc6AtpfW4W89VgrfLabMpWs4MyTcWYps4ZcwLZ9CV/2BOnWIydYxCcmoTSSIABwbEl3Fw1aUr8gh3Eec46+upjY1iTDNYoKq/EGTr6WxFUbjh0fM1adw51KPeg0DqFSW1c0fHJr7PuS1F4IhpK0iZvEruH0q4cRPrNzOT0ZXBYturUPqlamnIUTdYTovikSGGfyNLRbX3tiM54cGqWkJSzl/AfnerW11bZwSj8x0ORafgPG1Q2zIV5Uedl0TmGQFCRX8GK2ICdnoK1giGQvTlR6gD48zyEbJM4E8oSJqJkgpyewoRoZoQxDPVTGkTuwNrdp+n9qThOmR0wc3Y6WUfd4pbMRQbclzpzKgdD0mnMOms1Zp7sYScAxVr0T8WQXPNmeA8TUyZOAXHOOlfopamo1cQwGG8/0ex3ChyaBw4QBFtgjWHGjwqRZk4umNF5esV5KLlrpFe5dj/EEdnVIkuNY5H4+X3uPrpnoDl/sekrjNVAF/CgzkbwKTyAzclXQTgCVreV23KK0Tj38JD3zgvfIPFSR19n3ZfyfIGFCx9i0LOmfhkVyXQVipQFhbCzzRFx3B3r8JdOReIQVavBV2Alq/EUUOELy0IUZVax7lDigk5NioqSkRDbG5WVNcyZff28JHIol8bEKfb5XSy6sZ4nCadfBunoJT3iYfqJmAi68w5dRzJPcgASym7O7/rUGtV/AtDF8dvYPg6xO8QqUxRikDEF/qmoc8hFHcg58w0aZoQlUa0oMqmvjlBNWcQyL7GrxyaxFC5PeXYCCgpFNJUgmgCIeJQuOyKBh+esMfgamkUIgXdUrGuiBBwdLaYO6XfHb7LeFvHsysUUPxfO6ceBzOIDjgGg0GwIFDc70V1Nkp3sq5q+zprxuFGahY85LzXaNViabuKlRtULpgNSvBcQviDGoS+bf3jSj8pFeBYay+LwfZjCGGCHaM2CV7fN4AyocdTzBxnFL+Y9iVhPPE7sJk4QpOeU3TFrKIWn54h0fN0heY+WQVQax7NYfWq5wkJTeErrMmgc5NHY4hNHGzK/aEanVQAwoKRcbuOivI08TeAuuwkfaCoKNLUrzZyewrskAB9TlxqbmTDSKVuIzV/y0+FjsObQMYYH0piamEd6FMZx7EzlOi1xwM25TQtsFaxxVkZPXJSQFYdHvIcYvJKhUS1aRV2ayUG0UnDVLMcwCrG5a46eq4H5cBK0r7BGwpuiFExpRpgui2Vzbhg3KKnu2Pwu1t3hhbn4xmYJLP3biFzotpIFzr9DG254IpvkCXw9EWMnPAWpgKmd6mYaJrvxo/Vyn4UAtXZjFNnCHRGnNi22ArzwnAPaE+UJBXlsFZ0m7BnlbQrlIz7tyibcAcpbx0FcYQpyqUKiBF45YOeQQ1P70ugmIsSqfLBPYtt3FCG5xStlKFjSQRAD4hd1VA3+gknSho4m5pjb1QgV8CM8ayoB7V9Ot1EjYj/ja4wn4WnmyQjibnkIx8ZOcwdYElBFkHPwS72rjewo5ao2njXIFnNYtIXKlIJiaqTjYA9u5EK0mB80OPrJmCxSUcY69GLSC3iIKCudG6w0vFFEyUEFU3jNNCpFJIzj6TP1XKweyxjlkpoAgcUY+aFAczikR7jFMxU3dkt0XE4pJsiL/B0bB1doNb0JiUSqXAGIASYR6RDsbHIYdxFH4yy+iaeNU+PIQWBhJy+x3NlpUEwjqiRSKYjTqBfaPtFUJOKxPRAJNH8N6/OVSyhm4AEaoLMbA5MjodFcSbJZwyksBUkDQLcgjOzN2JG36Bbh0Svgzvl9pcCmc7MeCRd+sZ4sMwaUPcxhP+E5sfvHyz3y47Q3ypdmd6R7JuwDscGKO5hTPLSC4Q3M+UkOugsog/0AJHS817kRsnDBiUdyns4QsY3zNPwnhEr+9DYb3WH5BLqDqYqqRHAAMRU668lFAYowO9UO3Bc8GpOeY/EJSX2uZsW5meSRsZUX9YPBkDwrorUqZxIfYye4e42HExOIYpIfemQHrA+sXqggzxEYbhRrNAb1rol/MIM3nMbKjFsrdm1PsD6BL7DBOT+XgRZtzSia60FFjFa9OjVn3/KNv+MCulS8xA2yguAFuhZR+MPiVkQ8sTNrhPYAIGMhJ6quPqLMdm4u8PsGanc6ml2FczFvdw47Kk9QBrCvzgfWD9t+IyoP7w7xS/Xs8Pkc+KnimDT/Qj+Z5fKehxfAFk9VkEgj07epkzuuJOHCHKUHi6VRKVKesLrToSRBhXFHfSIuNohceVAYfAIbLvjWLL0VmbUcJ38qrrDtpWp5Dy8KwJ3QvFlKmzNTBC7aYliH28EaaA545AIfaYcclBhEyHmRXdw+jU47xYZVjCjOtqCHpnasqd3ae1zrFeNkTFN7cVa7uNiSBLiyUwMWYewKSyqAx4T7TbwwX6NyaOQdVL7vKn0prpxACI/S4qTm6QaSGjB3MqufzYAjZg8hwlXgFw1hqqY+Po2HZXlDwhdSjWfsqcSlQ4fWOQYUaZ8aUXC2TcwCuKgWdmDqGEtPyMQLa2tNPy/Q10gaHlOE/7ADPn0MpXOwePQdQRC5grkcHsnicLPilTGTwfV9dYnZWAtlKo3kma0j5hX0aip2XdRwSsaqt3LwK/SwKBUvLcUX3UNeb+JB0737N5GjQV11WK5/51wf3BMg8rSL29SzHpkCrwesx13MVjFDY3cUiuDIyTU2OQc2M60adsYturkRst0l1YzCBTiEKoFQ8ZGvyzdGxHpcLVs7Rc9yM/JXYkmW9llxka1uKClPFImi601FZWs0/1bZybKcFk2ITs5Vcyd6IYkWzP4QhhrdkzAK66ycxKF4mUy5TpGaC2mquKyHlkFUUPYO1q7iNcv18SVS4Kh9K0VWzBsHFVTQV4s4yxXMyDFiBXXvRRJRE2UzxqPsLK7JGhqaSlp7zfIiMHxTn9fEwwpR43NY11YdSxO7Vnxrmn85dSnK34obF4GuHv4SV9Ta5W3xkCRZxPyiF/vqRL5/3UQVCutV/rq50i0v5Ip774PremHWqCzY/QlO4jV3WTYJExdVrYtLrgN5UVhw4ywM63xaj14i4i95QvL5yZ+KTo0lXvUW/bI3IbaU1S+nkMA85VfwB58L2fhUQ5sgM7P7WE1icAVzxDmUZjatnAhz8KCp6HDh74bCjrfpCt871xR4tNH3vvqOstYmdGXFwphYiXcCf6vqjgQarUDlPB2tJXaSp/qN8CM7HaZrH+haB4zocSZCm9bdNxu6xMDNUBZzpiObbDtjJCZhhBuKOrqQh/cZ28m7olYeiMODK/teY6doY7Nby6h4IwlFa13B3Eipqb6+m1BHgWnppPKVhRhdPqNfeOTW4TkZIBp+W81H7JJlohwgqHSR/kBdY7X9SdD/mEKOZ9tE9RuAChCqL06x9BXa8KEDzEvYPFZTaWunrKkPLlRhgomSW0KDq9kVapLJffci9SgB4jJbCTySWMKSw5kj7C26KHFVHIYBKZ8CU+4m9p00Kf4Tzvl0TU9NglmE0ro4jLspsUtjXnKYJ49DP96q5sB3upJJIlQhvFoKW6ubNDzfbcASj0b8zIinzEzGrMyymRwLOlXY5eShc82b8SHP97RcV8tBrTxwTV0HfofVO8o6yI036oON5UEoiJIOolDJ6tqNlRzeWcDBLk6Csvo0iRd6jWP+mbs+CQ1ogp0yfIVs5i7zgOeoZkYBn7VVGuqUQ08t15dpse/zrinW8g6EeFLw7Au/PFVa6mT9lv9k9VpcGMNiLO5CLKIWyUVQ7AF6irK8i4ncxSkiWz6nQ3FVujhTYNde8VwJhJcZnYets1mqXacvzdLZe+ss6y6yYhdWmeSVR4bQADqLowyHaa7wSGY5ZcX3cV2O5fWzZLW4YaYzBvgzoByVNCwJnwsfIptKXmawPSRqVggGIrn94LEwRwUyvOUaGtRCKf++Pp35w2DY3tHm28Ck262FQfNiBLq+/ZOGpr+RlijfsR0FPrEW8cAev/MA0+lzJVbOeoriY1twlhNR2o2gzV7Rb36zWshiz0qlLVo0eNxt/BAMED26g+fHpw4w74N3iCH8UIxxlPK1E0RxNXSkT2IEgParjYk04hbLqwj333WtgYIzfiPHNoLlPIhyEmeY8svZn18irFZbQkK86gu0UYkgs4K7lfpZiAuhdc5LXzx5TFkFTfeF5fEOStSrfClGDs3r4TUc74+DExbPr4RFA4buHwcn5VLO56v5JIUUqJYRGv3bmEGD+cJHG8BJSmItHijC/d7ckFqQRjreenEBr0oKXpgjK1IJX8xTJFSUOuUGvRUMS/mI9gnl/ZYS6NbNrSPPw98E/vYpniY6C7HUqoP8Gkxp6oMLv/xyZsUBs29lljze3Ej5Gu/ArPt2E2OozKaXqSYHWusXkyy5gPgVjgG/MUnFb2oSfzkesnaXFBanABivDzPBxg/wTPPqrucOJieNdrVyXRKnYKo1Llxpahs5YFfk80ialTZFVIlzOB1NEFQ6f4Nq/CxkrCbF3Ub2TDx+DuHKjU6s7+Mu7fN1VmbhXFPl5x1y1FM4USnmk1vA5bg4ytY3air6eI80nxbN4ZCs2UP72BI/pTBYf++q0IPndUm/TEX1UEUoo809/TIuy/Dg0WV+5vmGQ8tOQR2JBBe+RLWcmkI51xTFeQcDupJTxRYZOOyns3Q2Wi8cOJkmrko3qjIGi46ioiJHGLTl+rmxGGNbJ6hX1/I3lrPRr+I4SQ44z95O6OdxzNSYXxWb4NEC5s7xo2tsOkp1ZmiVViur+sT2tfVo3Aoa/dhOYdHU1LzhG1901OxR443o4hfNNT+SgUlcYiI7h2/F8fwUrnHV+w/+ArWDRO41LxlERwyMnVVjd1ryp+2I0KcEk3mS1Td3cWeHFwiiPV8UmNQBXZ44GmRXZ8Z4iXxkXiMSd7+rxUy1vIX76Pwog7OWa7CpuR5q0eIiTEfvs75AoEOcr8fUC1G3Wix3okrTI7ftfV1hJ8VSWEzzu2svTsAAxn23yiq6gaQGFq7MrSC3Q+xLF8uwhFHjT22AqxxOyiqReDgP5On04NeoXAHVDjkux4HBabMdbAwk3NAY9Gmchq35hBGacmwIPqgxnGLFq+vsB4z2cxVmRN5g5Xe8SykqEg6nhrHiWnyaXZWwlNhQ2nhbxIjSzBV65VsnuHc3v29WhClbzc3rkR2aKygrmChacfxbuu9WH9xh4UXlRL4L25ryF0cJTm91zUWs1r7ezwI9is8kyhSCT7dQBlXALYomnuzW+J51xDd4mq+17VCzRKNmKlUtrvjqfLgJU0rVnLGjoaEVN+8wfyS8Ys7si2uPLg7xftn5c05REO3OPWzvsAOpO8TBEB4k15M84J845HcirZD+x9JcC0NGilfRze7jlMaXq5VlHhNMYjIat3HkFjI34rhDm8D77gqr4gYmfhMuGYZ45nEyhLAOzRtnZTwMCWSZL3N6DrLxMSO/YeSzWMP4LM4qI38cnPHg44+Ds8ZxGW/4PC6gjxde1KdmAWSzPG9ebKqxFpVSmvOXim7N03mtW/i8s/9FoM/2DPXjKeRdtDuHxfWSSPyHzTcvV49hv5fwoRGdvQI/Q1gt01PsdBi3LHLSLxTyY+8teIQg1iZDPLzFI8xgzuUmsFbJ6onrMj1ZM3ItDyIOIR1Ky40g6wzNUhBUxlEFLErsh4vKh/rEMshYtiM3clStUi3w25C5Xycgyu5TUIcL1QlyrAh0TAsiSUst42usMIEbAPxWRLzBopAET0FcdAyLdBKMimMZ3qDUb/RgVjfMyqzqjaqI15y/CHs0uObp1m04+Du7bMMB943BUeKXZ2P1N+514OVrwJ4LK7xOcEi4/bin0+w1vWrPYis19qYmfMbbtw+N04Ix+RbaofU1vYXnk+pFabb9iOv2bnt5Q7uJpJGYZKlxoKw5fsFXlh0TGQPDHu89hK/p1DuFVsCBqFZSMrWcDrZjCBfrGLgM2+gGdsCTyM1QmiRuvTF+AXYdC+7TSWljZRT1HRDoqmwcz7KNbYT0aNI9Ic4WNC3amkPzBj4Lj6Ehqp/tySuwKR8e6V/ICyscmGhnDRN9FOtYpYdGD/gXvcDT9BvjThDrZU97S3tf7yuqmnJVQqnNb6L+OqtebC7SkJuoTA2XzOJ+9I4n9tXVrqw/SUL0rSgVOR02zgsY7FyPYPofuriFMSW9B7P9ZtdEstV2wpgbUROyMHPgqsSzuVdJPeLNpek5qn1IIJggB6+vfcil6CSGBfnODmbj5RexJA1f4nhKcnHcuVzwZAnwibVF1iOe9DvChqYiSiPgMJVupATOdAEmStJQ3ftEPLf1+YUzrWZ0qSlfIrfy/9D25l1xXde+6P/+FNvnvUgQEVVDKxziY8c+Jxk39vGIc3Nyn56vBpKwxbGEdADZ8TF5o0A0RVNV9AUUfSMaCYpONFUFjGF/E4fd1F/JR3jzN+fau9YukEx87x3nxKL2Xns1c801uzWbSknVEX4zmH1CC3pZWPuhe1RaIdQw3V1UFdbdCaSJoFNOCxhZuwhrBRKGkNM/6jk82nMeZBHaEJnSFxFQnpLKxTOuAwjJwqYGndETqVmPLzXnNn35rqsBP/KBrqXha8U1xGBuJVdpH6z4MHTy9pHvEMFsLo5oRv3yYDGaXpaZrUIryxo9JEaAIC2Wdli+GZ7DKjQe4uZboLHs9X1kId0+yr/MXZqBQT4Vgcrkcqw0ayu5IiYKD5b7aXv9TC9jIqBnKj4tae69yjLmIGrTSEVcc7lTcuxKrzIjDgcqzFuHMvDfhVeb3qhNdcBNpJs2ga85kPE+8W3Hk+ZG1zzn1bZ5P6QYBmkCvVx8u0ZVVwkVY3Kx1bJSN2JIxRnc00aH7P4d2Q3NBRC5ik8PlW/vzp5wcQ/o4XBtMGjFFs3dZKgSeYFTu7SKIuLtH4GADWFBmzwAPIU8typfNE9BL5snK775c2nepn/b9n7Ife4DWWvDoyfKg5KAD0lF7l45iEZg7x7XP8O9SXk5FZPaNzlASNZscetlq1qW5I44SW7Oxohu9ZmYgyukOLLYI4dm+0Gp8vmfnjY7z9g79tjaWyjR4+5LxWn2PDPlw/G9bXPmud3Ry7KlL6lPwSrUnpQ6uypIR2UCgMi2i5fO2bFsgVg2CaMNHE/mIpWGbm5SN0W8QF0PKYJm28XW7k03h3749oX9W13HVrEF0mZDVBdy7Dq0hoq34lJfQq94LnsxkpCPADXp8aTgZjbeo25t/C6rnn+rj+8dzYsiiq2XJC7sjSBuqBpFRjkAzRcU3WveoKxj4NSJXglLE7MIhXk8XTnoumepBw/lWSpgKUgP97+48+hxS4uXgYp0DsLA7w6JbyABS3/OJLqSWIZT0MacSpOkZ828/7Tpi4bHTS57Y7qhy4H+DGzW+DYJcZIHVFpDDrQmEuBsc2eYGZKmnawhYmz8GLUUC+Vh7Pbt/MtnqiB2vL8EwhWnEuO5ebmJcMuc2pK3ejALEoGxyxZYXNcJRHpJupxdgLm4ZwFJY7pemVEcAyZo5ZV57ZbSTWUjCX1BpjmxkpdS6TyzjFgqKUWxu27OLEjUGrKm5J55MKTN4QLrYySA2l2rdLzNXAYpwtt7nMVNSfJACIT0OMkjAUN+Imsl9knxt4ZfIpHWyXPzNOnefXkpQS7Zrzb1VP2IDcPri4BH7EFmJZEr9B45OiQTh7wvhAF8cafl4dNGFVNCM2fsgIZIVFVYEPEeQrvkkTLOqnudqh/BDgD4lq4kkIaLHAxFuFH1QFm4hucCgMnIKczL2/sOjDGKGiZXaXTltsiXPSWc0UnkHlRQSaVIosPDmlLdIVyv0ioSUiFUYGvAGtv3qu0y+hw5IzNyGwHMLhevU50puVeEcCGLJeXmUTiVQFtWgikmYT3LR6BpY7v7OokuONEdUvGcQ1YkD9bQmHTM7X3roJdEmpJ8cuMXoeDPAnb7i1+E6d98iq+kSqFGnrzMj0w73JfZvWuNLQkw7NNlXWO8uGNt3m/1A1Yj9YPweGEUsRKpFHZjY86HEk+bWp40Nrsko5eRAhWbdydJDsFMtIhL9jwQkbg6KJrjm6hG0JdqcCLChrz0GPx8i3DDbke+AoRq0uyQ32BkGqmEJ1GnQGpYK7qR8+alvD7Z/sS0o3sUmQRIe5h8wTpJJ1eTjpqxF8RUfb4xNMyzqN2JcsbW/JHHG0FQRw48zin18rycMFAmZuBryFkFwhrOXEy0iQyQuQkVms6ZMpXBO9YnKRzOjybAGTiGFSrqWv/f50ZXUOz72WYJyElH3OpLWukEUZdf1PzsN58AOVSeGoLIzKIOI2ToGWP3M9I4chHlSro1Y2Y0/vGaHW0TkPoe+d/zh/JDxxsuPvywvlEpAqkUIw5yIXT2wSDDFdvN9LDiNeVCTcKhH+c1fl+DmU7mNrPtXHa3CGuyM2b6GO/SwwGUp17ayU/3wKGcBC5JFmJt9dOENIHr/KiHGDa+Icm+e5t4EGKUBZHClaVeJWNJ3MX5Kw/hN8wR/ZeWN+ZYTdWd0BhxGMzvzYqnjFc5UN66DKmAQBdre+OqaeuVcvHiPJeqCm/3trnULjW2RO3wEEggJcAACpmnCyjCnZoFretJEOoBhwQ+WPjoCujV5JgkJpOiYnQmnNmYbJ+1lDF7+/LPx/OL3USl6BNu5uowl210m/cUl7/8gs4Uv7i8If/w1xl81FB/X1lAIPOMsGvaq0MWLqTAae8q7CgSgVAhVeuYJv1YUfeCgXp01FB9rw7TtohVQsYJ6JkKSHVBzOa0R38QbzzyjGlOkFGFuhjv4d/lGj9y5y1ZHaVjSW3PxGXAHp2DFjm9xoRJEREtEZhcQJqDQziGuRGSP6QPcWo0V/aUCQqukgl9JW4MbsoazOgpC/RFIWHqzAq8zidgVCb54/xswXk17hM1XbC3FcG8zRx8Kb70iPS2JodpieJByISDB0D+ioUBiW/Vgksef32nuf7u3cbWOw8eP3zoGrnoBI1NE85b+zlsMc7ezh5wzSMb4SvUhK/Sc0ZqJGOAg9y7RoFu24cB6yBqTQ1ZA73W0DrtrbwTI5W6Ptqw99IiXbhZw6Z5d8OlRUn0Obv68X4Abv/H+15PnIFpGCeWutrZ8x9wOdoqa+cUioM4zwaQFYFn522uPnFk2CDVYKcLexpbtNIpa3rO7llB8tz9fZxsojljS/ST/Z+2zK4DfZF0wp34oZ2IOaRrFOZYSD3sAb9Nh3ybvJHu4VOMUfZ6ZU1S86JNukNq9KktXlh/wJe4/3NiDd/c+eJh/X0Vw8wJ6J3YC5Lr+TCTyD07bZ5u4U5YhStKdb7K4tQlRQH3RYd5dcpQtrvn42jJVY0C8uP8uN/a27B2s1ZnFCpbrHBTODPs9J3w3laok0x4XqLyh7pbrfUrXYHW88StV930X7vjmHTtSy/EaQeRs2wZZdjcRXpbfH4Sh4/s6RZxFn0QCYdCwqZM2ulN29Edc2TTjO3T9lnPkBnfimyYfbhusqdzNB3Ucho7RInG6Zg9nrTGotJMM48UoN5WBPI2Ynx4ND9Ea8inuuH6i1rQUilAskj0j7JL+Tz78s+c4vOONXt3CwGEzuAy7tfapyS23idUttbTWf9GhQeKKQSB65dbD5iQi6Gw8jKp0m9mUbaIG3rmNOXQlo2aO5GCeCDhBSTw0MkJiHsNLmEXhwKI0Jt+aY1mzRmvHppYT0RgBB6Uh11hoP3F+fEM6aJOqkd7QXzjdNKMdpOuwRoqyw4w56wfO0vtZvceEXcmJcHSIncd2Bfbk/mRTSUecNJQEUTNxK6TTtors1BfWUEpZ3EzGNTEhUtMVmyyMffXTUQrjJHyTQrr33JRZTjTPHSk4I8ZG5NbOQEOoaMKxeDIBCjE1PlUBA/j/Rzl1l1uZlYFhjDcb48TGO35fREPykk8oCXPDqPpaNoaaCf+A7/PvjMd0loh0MsR4VJbEf+jnH6V9vKWm7jlTsPD+831yjWRs6WYp0ifIQV3UD0eG7dqzZyZM0x1amqcvg72p+VbsHCFa9pjL2pOBPPaQpVBzXtx28DR78nKPQYR2/zwFmLJulb0aYA57EA8QwwhYUrqVHNM9+qDKfmRCAYHZeCnZr/noMdCQhWxJHmSgsRG+ut3teuRJzA1aWXfCjJKZhEiqhTC1LhXkewipJdD1I8kbYi5uwkVenhR84AAHmaoj2dGRShsIDpnqlNV500su3sxcH42Y49NGigSaCDorjeK4PyjLiBv6pQmSrtjwEF895TUHE5H0yO75SHO/7xz59//7fe/++DOh7/74PfvfXznzv9dSOID7xOSIL0IKsJf0g8QdM2hHDgN7ACHy/59drWbmlRoUBkUN4fKYjQovuvW79J+SL0y6BA5J2tSjw2RgFtTxJ6la3NrkVTwkhDk/O8OwzcrSfcqhQdEz0Z+/RSX9NFt3M24R8E86i4Joc0Fj3Kauedlwse3navMPj8/GcSiplPmSQ7ecHxXzSsqpKfDOWI/fWd/VXwdSDOAoyC9GpmWHE6ekCKxVbF2Nmrtk5yotlYcGYfHSLfExjIUYYzk+Dtral+F1D/vOM/25acS8pWVXLUzz83eFagbQ2uASwTFgc2ejNiVScBQTt1zcdjWNpfQG09Z9y30trFN3hUF5nx956uGpsb/ctOccp8iHYtnhqiJ+9ZBV/5kkPQyglgo7KMB1Wrzq4s3XzrzbX5VgQRszL6WBOjjwT99Lu6cDVq7ewrdNSoQ7XHiuENVFQjTJMD3mrEFVZ3edYk4P1n3HEHt3IY4NInvGV81c1aV51tOPM5F6DqcV6qkIeJ2FkbluYczOnrYmWPJuoYPxyZxsShJ2LieHdJAnPYWcirwwYF7y2S3uZI0o+vEmUm29PBnZpD2+jwT5yw77ex/NM4xlpDVgcvHWXOt3dzOwSdOaTCADsSZyRNrIneem8inusTrkrOyryAnQntPfmYRlu9X7SCluQi4zE4PBI/TE+LJKpWWkzoNSPAcKn4/S+Rf5gKyGlje0jF7s9fMdRCBhc6kmdM8mvLHDz/+7f/z2/f8RKWhvqWVCIuyjk2zJXvDnlsR/MfR5D9wIia7GdnGJmkWrpfFLUkWFr5AWLgTwS36GynVJuIFiaaLZJchp3cXR4z6Z0WfhWZqSrrbuGJwMpY93s3xUAqnOFArv36Ayi1+2oB7hpVZEpDVQmZWiEKxSx3Ht3BZmoKowh8KxLykpDArbKo69eKKg4db/XYuowynRMgKZUe98eFWw34R4nHDCeBG8s/a9VUqKrJNJHTDWXxxns2en4yJ17iYcJF0LjvxQ2SU/h+bedplRlPnJ9NOpEvgcp7ZtXr7CQftl6OEKR6Y/pZrdyOnizewTd8+rYJ4050vSK5AqpUmFTGpH2q4Y8C6aPXvcAXyVTnfKjhXOQywQcIjTpfTEy0rAtETOLEgEyEYJ+zinb2c+pfxn3bn/GjKWUC9BmcfBQCQMSyStfb6Cj5V6uSDK7xi2LoN4VCzNiHMQyc6hd3ueumk22WoEtg2S5l8uId1jNjzDGbRxQIIr9Ye1fOkq/SLGpBkNbTVxqeGebJoL67CeZGXpQ58ckVqKQKSCyveZImR2FlOos3nHzJpfFsVqqMeiCUks3APiSRwocpnW3MMKexLmz6bmz/3tqmt8Jfewrf79x9/0YC09/9Vf8nmI6qQeNHwnLWSQzzYzJJ5fKZiMJRByk2g9Kb9h3W8soAAiRSsFlxxbFr1mpnWEIB3SMrzoj5AdPacBA4VFH6RnXAeNnTF8dHoTXbf4yXSAOe4b5k0nvzYmS46qG95ZGeH6G7MjG1zAuJ4vuM5XO5XhmRG2lWyPdhNu3l+tI9TyxCR6cKOInmDCWoLBziUDDtBA3MZWRO8FVujZ2bfAoIQJBOhO1/z6MicXlNA3xiEV2Pfjtk79ENk2lnqyqfGzAX6e8aaHBbzta/co7tbbTp42/S9a/Mm4MOD+qf3WhsfN9158PhpS8MlqMAV5JRICUWjn+A07iwMsO2qiol/ecWPokKlT66cGueSTBqfFWjI/SrGw9EmRY/UtOjZeQbXlRLMIGTAFQbAnHqG7N4BmZV5FBUU8EQLBFwTVLcW9Z2XcSGqcKyUsHjv0OOyaYJt3SvKp4BECJVY0JdxDZlasxMS36hkivVj2XyuSzug60lSGAUjEHPbXMY1eOaF8X0yJHGHNysNmQyMYOkESZOkWFmTU7jrGExb0X2hTERq/hoZEAjBCrQ1A+rRT5OP+YJVxqZv/tzbqLaLe9emA9mHDY+fNDTXvxYXZFPVaaX+NgfMXmI/7H1TpQqTVF+NLGg+l/FNQ3xRzcN9kuGQvcztWBAih9/L0852DFtHxzU6aya2PauGK1MCG7jiO2l+57mDQP7oOcSqODKTET3x6Q08gDnQZcYXcYcWPRJhUIQslSqqkFIDDpDTa4IfQMWdHonyVdOOkQJ64s25IOsdReyVtfzUqcW+JkrW4zHNIyIfY3D5G4yb0UlrIm0OdqISjkiC8S1CWQwUW8SNXTIrOQDMTMEN5eImtAmYC79VZ+5v3z4z15fSrpfss34SXKfgPlTbeN7Nx17JfNVXkgAqNe/aY8OOr5tbB5JMBOEOmVXsMV82Bgjt7dW585OEFR0vr4E9yNo+Oj/uEh4qR/IyGuDRCLN3VxEAkvS3ohIDUrgX5XMgpXdoKLMnQoSnJCzeYEoggONLulsuEyRRQOHafF9JBexHK8YlmRk+2joQcClPeHqFxWUKgsxeXz65BtFGTmO028wgex80UelHG1OhSiLtvEoor3C/EKBvUJu+PW3yTCDr2/GWB7h1uqPlvvIfbbgrQCYzDw9dJ8Q/S9ojjrcM/thOV/rr30hMi5JvppKEiHyWd3vhKkC/AamonFDi8rRr4ijkFkm/eLT1cywuENSHnBQ93QHqxw7GBPXt1C4Tx3YVUcPlBOR+CgyA7yesZ11W30phkyHRqSqTiWVHcm5tdPKFz4o4LHminWRGhWt2JpNPbln7K5zbNUF02wiHaoNBw5raQnnnkZiDxPrx88yWI5GvRKBgcBqWKBlzYJyEfAIAMN7vSKlvS5sOvTYPdv5dbnz4VUPznQf1zXdVzEvRNo8cwF60cqZCm0N+8+CPCfNBLT5eZ2+iaNmTWTB08ZfXbUT2fLu5zM6iBIe+BftFwUlYs/N4fvNKinetQ/KR6EZSIbjI/iODOGej9lo/UVyxSLF4P5exFyIXJX/PsEcUdHDIt5DxY5T7m+qEu+B0VEnvE7tIFzG/LNH4Er9k9Uas6V740vZkPIMRaXj4lo1kMivIh0zynOg2IDHVbXZFiZkg09JeHymOvuQG7tYUCfby0K+8PaxvabnT2PKwvun+JfsMP4sNSKOq9Ann/lUhT6EaJt/h4NU4tabBjW4ZkjFWyraU3AgFf+Yr6RKQMj2lbCbofwmqqJlgtE0Xww6OtTfF5VWpaW+uDhaZ+NDBBdONPb+PyEAWZEiEzq9sK7sw4YMbTa3Ciomv840QnTb/QYe7QXsCJSqYpiMcfn6cVCsCHQyXLOCpu1+JgEqCnNFblFuITJFypuocTSW8NZ0fz5unSXiLJNcEBFLNRzNEDeUj80SJ8l0xQjfdf4V6vvlzadXmAYb0ut1Um7xVWaV1RHjwuLnxv0h+b33suqwXye8XLBTKV/qKkrvfW/rvc8kcMmNQf87ZtHmqEjNgv3WTC1Abnp5xOjqwP4we00OPdWvSudi3RIg+Pzlz+jou2n+xOdM5nTroaVtg7mLzjBd+LyetMPJS1xuNwmKhs6YjMNu8SIs2J4pjQacbm/bAJzG/5nanxLea0Qyholp8ct7cPtFNPiTPS7cCJ9iFB4fEAiQWMUh2bK2BieqVlgjc3bY2b+C2i3Bv03/40OLuw/p7X7Z8Xd90x4tXLbbvDJFemj/uUtkIeMdUeY1KKRP0o6hR40eN+K5hxlAn1NnZIKHYeTVA+0AKizeUmaAFxqDwD0aREkNk2O69onKErk2Xbf9KJodLyKsBe6pH334YfVaGUFTw1YCSCbJDwtFZlptwkKxSN+JIDKsXvSo3hsCTY4lhJA0jKdI7Ato2n59nl+3Mc2tmThQzqGSywp49cXc3e2PwOWLefX7Uay10vW7ZVken3Xkgth6CNjEAPdhH34s2/UvtBw0bPfbt8n80PHz4jZbVoejoM+2TYL5Cpodw2A16/LH9rfHnwH6xaujWZsn4CrfP41M24rjR+E4ym+/pQfpn5hLesWe7PlvumCTnxrjQ3IRfNS/04RFviSD3wsfNLeQx1bQzEdes007rNCqGeZkUCHZ2AX7QdFzdgG5188sh+qR26QuCJwqYNxyM+FKRE29IrMUu8tUhV+9Up/gyy3nRw8qLQN0mj2QqfhntadOX9E/z08amlst2TRsREMJlN4IWNNtr1SWaV3GoRpX/bA70wd6CvvlgmItsbBFUF99ehA7EF43vkwZE9skp5dbLAaHWGcpvXtzJk2mvZJQS2tzLPqDSbCeK/p2MsEsB+xvhKVyFUUzb7DpRXgUFm9zLl1Ca+aJVme4m5pTbgPgVqGqGR178h5jjJWWX5j2AbB7Ta4rLc0FziYEVL/eL48B7j6Hsae/UnuAC5s5wKRhrBSzxFdw+SLSsBFZGJ8yBDGt0o7zvh+b6FISariPc6ex0wCjIgPYFxro73abWq214m3hBYJHMogJ/eeuzd976qr7Z+Oi9T+58+MG/fvipUWfcfuv29cZ7DdDov4E7yXV2W71z//Gjhutl4WDZdZYQPyu77Xtx/X5z/RckNdx72Pg5cYfK17Zjr7Ynj5FXv6rQqHhM9oTxflbovflfFY1bXqm19L9yfzZxTv/y4MWG8gYlvNzEolWvb9X6gENp7rS0IsVhhW8p2hqL2vngojcTPYshVTQ5vVV901eNRJirfaP5R/BW3dj6TRHkfG/0ZYZf34pn1NgMUIeC/kXqM3Zn5gOYv4Vbg7jat5nymT5MuW8U7cX1B4+JN92rp0WGQhfwS7Wpf9rc8BAUrPp1Lb5+0NhKW/gYIT81vrEK/V+/9/Dx0/sqfWVYxymtjTfU6xqwc67AUWviH6iQa86HGl7fvk4ub6EvyA887dvrjxqbmx83qyqcPrTQv79qs8f1X0JBaPJNm0b0fU7shBCgtWhp/ibIHPfg8eMvi1DH36gwWhHme8DT+vFNuvBYYaObvMM3JXeeRW38g3mNvPK8VZf2UVxJs0ZvVViJW/Ldv2Pae28YXwfqK+80VV72sqjcgH8dbqOiStXVl3V0+VLdsYvHueXfHP9Lf4Ue32iXtnSLr7yxpb+4h5+f+Mbz9+kDmr+dv0dfQ/+rotz/lUUMQH/nq5bm2039hb/UVoV/O7Q3hSLF5UX7qjdSO6jT7NuFL4s3v+ryViq91h1xK/Zvb1EPBVTxway4lVYJ+I3t3jiyO9Jre9Oe64VRw2GdORWeXziyfv6rNfRX9wxX6WP6Xl3oMlzz+rZ6hUpfn8Wd+FtW6HumvSgCXlXN69p9TqfhQcu9eqBzRfhN4+rFGkN6f/oLZES5+/Tel61EPJuKoH2hR39bn9jmf3Wdc+KRAMRQ9LHRi536yHexvKKlu/Un6QT2I5uLGrzwQk8hWV3USD3WsyDygNLmsvEkSWpFUT/ytCjvbHEjjdH5JlhZ1M43nkomWFFZPCl57k+gVwwD74U/fVyo8g0DernMKotaeS90yL25kQJpTeWbtsafj6u4rb5D/pZVlW9arC/PU/EsfS91cFa9CTJeuqHy4lb6XniNdDQqJLjRc7CgiYTyoyfthZ4ToOpCI/VCT0kSqtBaqfHUK1+qjPCFzvRWbnaIUNjfm1akoVAgpYL/FhgUvZfyGm9o4GXkD1W5jS4ZRlKnYy6v60cyhhc6ue3vXcteHwoXDSSPtXHcTt7yiYk63fLTNx+V8rXzK7raCx+tDoX9GlLhTTHp14fVlQFhA19z2gOfKqU3YoGfsP1O/d27EGNCFfqwxW/9Inuo4lJVhcB7V5wEvige2adecDiUKz6FqvRxfa+KBq26TB4H3XxEQyq5OqSzpaJ3/s7Dr1VE7z1+eP+JAE9fZ+FxYcnl4csbPGpsaVVd1PgVKPe5qxv7+Kj2WgeYr42mQ9xtbL73gA5V8yMftKEaam9cYTH8Gk0FSIWDeUfyZPhEmaJ3BeHMD73iZu7u+EVYXzoOPfkCENmNb2KZ/ULDQvQUJJk3ttXCsCsv9usO6Q/0B/cvbui9LJpA5cUJaEMWNYZ0Vmjs6uxuRG+xXOyT+fwtC1pB+LVt/HJnxesb6mJiZfiCaasoKNVv6PGdwkub+wESDhdB4GIspE9P8smfl7T16UFFNMsLftJjXwBUlydrj/U4ifIqvYn3WHd2x7Q8pn2J58RFD2lci3m9vvYL37U8blp+9BPfHY72hZqXbw4XPHdxh68T0cvaF3l4XuUTnxug/sFrJ+VzKLvKEH5/pItf+Dr8kS/UrHTAXLIbFzbQt8rLLtMv7N8ly/Bd5mhDqDn5dvfNX9y+5PWld7kXplU07R/5SL9F+P2H7/3uI7lG+LbJLWIkUXrXy4j/1V5v/uJufUmYCD9p9aTPBW+GkJfm7v3a6//X55/X1MO770lrS+11YtShsFFdQ4zLqAmXhUNGVXlZuNyoqCkLVxv0Jf1NxzscvI67sCav2DGHAOpjhYjKkygcJgYYvBkOuoPda6gJ416AB6M+wwYxtnClQWe9vMogia2i2qBDXUlzKKuocgfx17YvDEIDhGp4TfoY1Q0NwRp3jFtlleVGeaisMoTeq8IGwaA6bNA66b819MAdQ4909AOtsix0qxKKjh9qNEhYDVJZAbgAXtQnreSWUVNRVlVhVFeXVZUbxG0qK4zKqrKKcqOyvKy83B1SD5D0wY7YeDhYyQb3ILLGqDHraxqq6svVmAQxWlllDf+3iliaUREqq7rFqwx5I/hjLouRIUT/q/QD7/PP71ZX3HfXBQAZ1VVYBeFE9S2jKlxWEzZovdUeBvjDNgsDkAocIg4O+AURvK4GqKq6HypgQAWBwyDoyn+rQwBcNU0f2P350yYmeQbxj4/qn/wLiY2f1Lc+KCE29ui398taH//2fum3bzV+XvK2PGlrexvP2trkZ11dHTdpbmh92txkND19+FBOTP39/6j79i/vvOXdv938/HHzh/X3qGc1YkmD6pia3m64Hfzss1Lvr7rbn71TeBXyXoXk1Vtew5tPnrY8KPm29XEtXpZ9Tf+EPyt7RP+Uf/aX0ne8r/R2wYvt3sL/MO37JIXSvMueNDd8hX+/amzBMvD4tqz4s7qgNP3POvfJO2+RxPqwoeQ/bz5saPqi9QGt6z9vtpB2U1hrfdnd0m8VkEq4t/rP2tpCDbdKfyE/76qf77gzeVpHfTwgXa6kFKCgidx++lnpvcdNrY1NTxvekd91oXcAwqfuNtxtbqj/Ur5vaqnD6p9Sv4AYQb8Ejxtp+o2/bGpRU32n8cYNmi7efFXX1HK78bObrY/Lmu7XyazwdbD0hrz4msfi5199RiNCGf6cZE9Chqb7v1TPS791GzTdfwdQxJ9P3/lP2YCvaH1v4f/cjjBrX18XMekJoSNtetm9p828yHcE2PSz9Fu8u0nSKsMJT95BKx6W/viMBpPuuGEt/lNGPKy5pbYwOOHoXzwa/7v3/seHv7/zyXu///DjP9R9+5anWtcWi6tK47/0ObSBS18oHbzWfxHpKt61vqs5Vwev1a7UXO2+VjcDv1UwydQWKeC6fa1Wu1JyjXO12iWSZoK6rBu2OF32gtn1pS+g49f6VH3NIFVbpM9rprjLXikL2mXj6Pav1wJAzFqX9axMU8VfvuUap2p9Erpnjqr1X7t4RiN9uwo2puKnYlO6gCOeHau4tvtbmqZX6+q0nkanb62mvdVesCLr2kmtX7XRVbfieb31lwts4oOG1oZ7rb97fK/k4eN7n7Y2lz2s/6ah+b8pStJSR48am75QL9varl8vvUlPHgkpe7vl4iEnOfF+Sx2O4Mf/9gGYRePD1obmAv1suu+Rz7dlLBCdmw+JdMhPj27epQ2pQ8dl+OvTe7RDoNh++sfDXSSBRPf4DVG7spZ7+IymS8N8+XXpt3j/qK7l5qP6VmJi8hCreXTt2iNiKaXUHv+qTn8eCt4oUROU3DXvBmvDoH48zif1za0tRCFvNt1sefKwsbXk+neH10sLs3xCYz/5pTRzp/kE0+Svn9TJm9tPPtPA2vREtfxVXfjatZabhA8Nf/43PC99u67uFyH1MQ37xJtk+EYlf9ryq5Z7WEFTyzt/YeLccu9XHvhKvy1AsuXeOwLg+0zI1ZbgEcjopVjyL4+bf4ctuhRVHjS21r0ZpXgPqJmLM/SnkjCavnndp9evy2dvUxs/rtFD6dfbl2vXign/bfrqZuN9YmXu+nS8bLpfwMo/e0j5Z/qAunxdV4SdhK88g78U5nDtmvz7dmEuhQeu4cA9U0/v1l1lGoUTccnCMEtwW5kVHxns9dO7LpDoz3cK2+pOuGhb/9Bc/1XDw982ff64pKW17G59S8NvyhpbPm2o/7fmT7/8pqz1i1YSHElR/H0DTURNn2hmg0sV6CvCz9abkoq/lMlDWf29e8Xv8yvb5ki7ev81CQElRQ1QGja5Lw3UOQr8vy0/v/3d4Q+Rxc/or0ApSXn02prcv67IwyM6d+81N9cTAFr4X7czc2YwvzFU+q73Zy3JHE9am17TXAKmuLn8ieZErl/X/Chm9q05rzrPM6vykfYAn96t/+LTupJLv81PJZzMC7t3HdB4t+gBfVt68z8eNzaVXDfcNTa2fND8xa9JSrpfFyAFFbFzm4NtZqwPPzKZwE1YV0uwJeqDB/Utf2h+2kBf1ZXgC73FtWtvBySFYZtkQWzjhPYD/ODNndPOAIAkCj9quAxbA1L8t03Sz3A4LjrNDvE/XHKWM5F1IsHYod0RR+ox+kuNobDhz6U8x0vm0gYgT6+h2knxFx67oKX/+zdf1RFavH6aat0KCpL88dI5vHG8traAlIxuk5rRbVJ2uk3qirf5YHzpFn36oPFJHVDs9TOFl/fQxO2/5aZqP2szh5CMxjkbNKPr8uiNYPjN4+aWhjcC4kcW6PX0EeFy/f37D9/cW+CvkcGSd2sln2qb5Loq/Wtk6Pb/bPvbyfRfPvt5fjb2+mEaWz5qaK4LSEEqOBCbz8d1qBG0xWdUXKLbvDpb1t6GhAH2S7kr9RHO3w06QjeIEHlD/LqhSYZYf6n3XQakIQr8XtOXdQGxL0gpAKdzKj9yqpoWOnr0+H5D3XVrc4VjwR89fdhahyjB1vovWlibJRpcoJ9gTHLNWPqtfPj3ubE9jhDkmg1SCcEIGCp5+foZen3H7fUd9CrK1nW9qgOC+qRwcWqfcOw6RJGGhy0NBg3OFBvj6hfianSG87tSykc54aImzxFNQGqLie/3dThOL58ZZjoLb/WjBSs6rmqPrU44sbRqJdOUPoM3qyprQzdDlfqUi4ubSQFnfbIFWlWAz2CvoWq1D6TpZAE4XLQdZSuXc2rU4M1gjT6UXiOcI013LwGNkIfCSBsnhl4GnkaSw4yKxN42wBKjj4R64zs7qonee4FQX7tWwABwf9y6XnjWUH/dNxMhdFgnZxC04vP6HMJhH2C5iXPQh6zVXTFraPS7Q47hSNOq7clseTAYBNjdavRF89SxU5uHokrvSpRjzwaC96SoMQcWXZfEWPlUz/nxhDmGkq2gSN4k3c9pshW1wZvlvhlLKWCJIzO7cvZav29OBQHDw4K4YW4hC35+/cx+MWmevaBzi4R2xxMeUMr92JadcPaPkfyTGiYG85G58M0aMxIrWjyRAd8oQhHo1CMMYvw0v77t9V/hO4BOrNeMz0lDa7ad+i9GLia6hc4TPQYhC03Yik6A6IgkUug9/I585lFY+pRe/Zze1fhGFqoaEKqKyc7GkF0cw7MAWqBgr8Eyt1cfvC7Sul+EKrlTPw1726Nh164FrKn9fGqtjf8h0rs7SX+Bn9M/ilKSbFfqDhnybxG9unHdaj8w+5bM5XVre/RGuRqQeU3dRzAAPar/cwnuOPhH82MauYSl0p9zl+HSACleriEIkK7Ff5Qh6AGT4Vr8BzJmLf2vjHTAf3n4Ta1GatraFCH4yyXy8K/rH977/eOnrQ0Qh1saHn6M3h9+06zLwJD5v2nG6ZG0T/TIMLCEO40tf2xo+vjx13UBPbZFZSgohDa2FaLcfNGvvqjn4uAoPdSmTQ+h8PNVT57ujTB33xaRmoCm5vj1r582111ZCSrx1vSudqWoJWgULu72/ftW+gIj0BwEeNeu8W/qjRBJPaMfpe8W2ajdVmVam1pRWlTnIDCt9SQn6Jn11OJLfpKgrgnbpb5hHjypu6L49b9x4K9/UwcAvov/3BSErgriLeGbu/hStPLOSSisHxN69XMiK9KjS5bUcvzfhSsuflcj36mTde9pMzahlnelrBkH4vcNLbWYWtm95sctLf92r6G+qbaVTlQZgaFWjqI7y3clhaK2TRK6RNyJoIjkNFLx7cUEUVHEwdW68/SYT379VGc+JBnRMVEsSOLMVUYYNwz+r5EYMgAiBB5SHmeJTR2gcONqCkOUKhpBqxUq4U329nWZI03KOSM2tfHdIdI1SsKK658V5nb7ukwMs19Z++7QPHruhVx7H9MH1KHksjmKBMxUCh+5WR6/O5QKjwjPSgyBq37G6nDt/5o67FK5z+tp2//iWcEfPr733sOHFwwrl5MIMbSw/e5p829x6OvefrukRPq4dk3+FRuYSwYgmF9C6CTzo5+0FSheUYj+/1GipxYEmZgX5NJtbwFiMxGKY1y75i3dIGLlfVag71DYXqfZ/wNnvpik/elSmiajlZa5JOlPV6VJ6kNvlMc4q0Rc3NHeJQHNReo/vVtRQ2Sm0Ljhz63N9b+pC9KwXz8RlYYp0NseaAhMPsioD+99+PB+3aW2wtfhG5vJeGTVRevjTx43g4OgL2Ic+EcYh9+if5F5qJZFvtUFBiJEVPovVWu8UacTQXkndJfJqDYvXA3+pr75bl1JgTm9LWhU5NpyYWaXub9cxuFkgu5Apd96c/SeydTe4V0pPMQ12Dt/EXIvG1bonbdOvdM3CifhqjRBOynaNgkwuCdsE/1zdYi4zcsua3xhwxgaBWDIAwUK/wYJ6vg3yIcNRMPk9AveXdip4uumN20S49G3lyKS+1pHpcKm8Zsf37SLnJhvQTxGLHeg+NZla3LIb6gpCZMW/lzEr/9yBQb+p9dxcGGKwseva0TkNWxbyi//b2HbRetjFn6btXHOBOplavZYrfFDT6ehZxbmB29IC/TZ/zlGTJv4af2jhn+IPBKyKvbl7npdiepHE67Vkx8VrwvtLsFskHd3EK1vdVyKLi+op4/oAH3wU2g97hPe4wN28XZFOwL0idyLKpNb8we8dB6Wl8x/yZq9Hi9bstuuMK67ZL5dhF75QR11/24J/UcO7I1wae3lg9Vpg70brg2xIupujRxIfREKcWUQ7TwCKVzp/DVQ9+6Q3Iu1p3d/e79ObQesSe8W3PprXZkGuv67ekyHXtLVJ+gI4LhTuUd80FxXBDt+qWMK2yqaS4vW+6D5puaHQb8EhCX6VMtrK0p9y1c2k2LQ8ZAu1N7cgzpVzfWk1LjdvOv+cfOSHmr8UApVeL/FsvFuKIj9LC2YFlyyq85NgfK6fzDVvOwODbNii4GC3rsFKNbSSfDsCN4yfvP+nT+8975yRvyy9np968P6lutlrZx1KANj8Xlm+Twz7NYZeND66CH1BGeyt76sNQhTnlwvM1rpr7/PjUwbf6y+GUSC5LPk9bK3uO1b1395v/Er4x68Quv+6cHdX7Q03PunXxU9e/BPv8KXN8Oc4IxpKupHZSfs3igNC8L8r+/9zkwfO+kZa6H7/GzLXI4xud4cNQ8X84vI68/5UAbG4dq2N4YMEPGs1Fugh5wcbT7xAVLMZpDsWDQk+jA/vAODXfcwyjocjdtjA+fHz43KqrA1s8BfRSes8aTxx/KboTDNj54Qnzaqw8QffhmgVRQv5WHjP/2KiLPxy7u/ciHoq92AiuKrKhXqUZesT9ZqxnrszOovA3d/hZz/XWvIIxlbdJa6JOk0aiZkJ4xQVTD4ffJWMGj8e8PdTwrwsk/77KktO3MkXdJqfnmPNv5XYin5BU2vobXlFxX/HApWfV5RdSt88+bNXwa4BeeRynYZFRXh//a+cX4yYq+mYWObjBk1NT+T8hYooCDj4JrCXj9G8hVzbi4gZVEk8z3xTrM9Ya9mpdRCfrT9/IQYbC8n+YkLcFXmbdKpNF4omRXpuT2ahYvl1gBqj2XnaIf+lmv/cTAPvwR6GMgmRmB0sQTlrqKTVu+6uXUsGOPC9iRrZsbkEUkE5uAA4Yk5GHNOn+XHzqz+l2YCJdetSHuAdKjzk2krkXDOtgmk175ofSdUY24maVVWLuGsPidFWoa1T+OEZzQsCRX5hRN7HKlwpBfp8fyoLz85SNNxevYw7aoKgzqSKQ2g4HtXjiZq9s3bu0mZD+duOTMTK2Zi20nHgLXdw9STORh3+nes8R7kw8yN0ROG8KiZO7Y3UN00/2xN6qXAkN63ZvVNcF7fmDWwbMb7/xrp+HGQjo4aVrLLiXTZfQdYwnwCkOJDg6uUraTVf+YdHVqyC9rBGC5oBtqt6d7zbNbqTIgKiryTfEgDkqGffgRgxl8YCJD0YyaWAs5CxJxfwOUrHeiAnGuVV5RTvZBURifXio6Lz6+5NeG084TOjkhKAgh5ckj7srxO3N+bd37hgOAhaSBprnZqC7nCTo/VMmYWvOoytHDQhNEtiJinpzJzaYZLKp4A/XT2n9NPmQCtgyaAxdPMCEI/TI8Y5uEuPQYazEzmsxPW6IHDKf05aeWqFLgVFMeBOd61erelfM6P78rQsWG/fGnUGPZOlkBk965LUleB7V8jgwK3v0aGaLz//tsPiI6FcICDhhwGMzFB+MCki7dLcjFiJtxZAPdA8hcKSnWdiGOFmYtYo6eGykeJ9EE0khMbzvfE0XpjzvhhdtSQ+qg0Om0jP5Ce7Hi/vb4vLbjmDqY4F6cpytQlMTdo3QzyN+e7Yka1AVLDK3G2Tq1xlLIpN0w+FucZFCDKZ4fsjXGUAjqKBqgZjQCv6cE1K7sQsGeWkBeIi/yq7OQCJO4R/39KZ6A9aNhTPebWsr0WR36q7EJ+4kDyOSlQ0yJFB0GJxaM+WoiZWaV5u0c2F0FZqGgKOcMHegVUcuDMgWOsIxQy6KkMriY5yKd4etvZHbgSZUuM8X0tczXq29rN0laDvZ32C4fwMbm/5foNNSHiwYuzUHeI6TFjZMYnKF04rudHmaK+UZupe9KowBacH/VgSXRUxruFpRLamdEXRKzUOplkOWftRPORtnVzwlpYQu3YvTE+VymBkRVLYI48JTnMtDZtbiq572UzjFbJRKboLGOO073IGc8pi6Vv4S3U0/tCTuxspzkYVdNjhgq6Ja9S++enKdb5uFSARyBSB4pVjB7jq/icPTpHjVFShlEG6UR1GtQ3YSbmOUGuu4P83+s3/hFRJ2iIfkoLtsYn7d4eFmf04jUag5RUj720Gp2L8r4SFvQkkHeRNm4wRn/Y7S/MxckiaSb0ZmkmeCVpZmPWEFFEJXU+67GOFsyj56A72sQvqY3zRzHk8GkccnHvJHaeifvywHJGV1UjjPO6SiXtqxR+cUu+RPWSL0jP/OyEs6tdrPnCWc3N0w07nhaEMAdfYJ2M+shpnhjSC7sofJTcmc7SaKE8DH4UVYjhR/4sd3Q2pRCwpFMz2w+ENtGIoaABYBytWPM5s+ulmUtISV6CtPHxJ79WI+tlGAJekuaAl9gz4NU0CEiuuICXHjXgJe4OeNU8Al7Gx4CW91PNCFUol1clk2qhXEdfh5npdmcTe4Zkz/0d1stFOo8BPfVaQJL9WbkO5NBcnqZu6QhRt6quleA9ywFm5rnqkK0wFytdEVtVlh226fhM1XKR497rDJiJ50RgmE358E/tOkszimj3rlrTL3nXU5JEVK4HZAuk/A2RClUWhwTInbErUeuBQUP0JKE8RF2J+Mi5RQmnxDhtrX6AC4TYrV5mbreL5V6qmvmKz3FtM19VM7fg1ADKKM4nhMJiKrd5LvpQn5HIcpsrzOl9qqcoOqUB7DNMStEbwjpSQriCm0aOQmFUD4Dli2eA6YSDhpmbp6OHc7Y1a02mrdUTlv8h3Fq9I/nIVMFgJvQ52m1tvTLTWS5pfgX4pha4Auv4sbUQNd5TtA9HxLiUALIAVK4EoPPMgPVyQST2ggBkHh3l17PWcgyJBYkJDKK8OrwyIvPUGZhedFLYKsmVsQUjXF2Bs2p2kRAe45GFvct2IQn6yZiSDQbThmhgCCJpaGr9fQOp8y247L9hNPz53sOn9xu8R64mBqI0SqCeISRw0mmZrUfH0TGrLtbMNGpUE7oQs+f5ggcmF4k9Eu9HHtzhWRY1dq1o4gqQ/WFqQXEjbywRhIn62c82CQcYBnpCZUlJzY/1vPiSA18BF1WT9p97ogjjpLVPu/1MsMAbjIZx8Qx+RDL2eW4IhZ0TmIpScTNpOrYoScBF/CBSb9OZjdnRbuMPiN2QE41qc5J6e2uWtGeSZd6UFZrzQYPDa/gN8VZbVEBP9k/fyCKRnJYItBBvRgVRBAntSQMw26dQb31+n+tM9UKfJbKyniGt2sa3xG1oyE1nYYXJxR4a52ZwljJbP1muqLpZTUydNPj8BktFswdIB0rgJnLUGy3wf3u6vZroDcOMhQgBVyrF8l03yVDcdmzbjOSoN2spgt/Oarc5+BL5MV8dsbCyfpY/OkGBrLMFv7hR/mZxo+rWFcQN4KR8zpU2F0iYF7OC1d9Nc2QWNEYN4HQ23W78f6FQWWUwCJXawwX3jG93q5MIghAqV4cNPKeiLFgVFHUe5pWtCJFsI1xWGapBR3ARWKTjl7Uzu9ix+BxuhKMTgg/QIfIbQ+fHE6y0DowHzI6I2Ukcuf0VAY1LYnWTYomSq5NrAWQ93Sd0jpkZkh1IV4IvWr8ZPQAVewZV0IrNYW1dK9psK8MVqOYRrnIpBAoCTkdcMpYS+lU4tVklRgCbB9oBx0qDgAdIXEnBRLGQzCtUhuvugjWClKqFlTxnBJfpVGM65UGhqTJ6MbzlwKPML1cSoJX353sGIKMR500MmFtnBFJwlKE5J06Swcz3SSK0Tt8kSSRcnq8X4FkdNJ8fG5XBQE0wEMLGnj2DKo5rlpSMQPgK1CBpbmwSBbOlPmm+PUkQD5wfPRNlTpQYc2/7PDcllXytgSE4xY2cej2JuAOJpPMAXqZLo0YV6/t8LjwSYW4uQQZa6cm393jfMtjG+sCY9AMBgwEr5fmOI6tvBaDR66PAKkN6aWaY1fErsL44l/FCMuQXaaIh5uSGJHo399fzyU2SYV1k5ykboUojv/DK3oRp0RrbB1q7oi2dceKFzNpx0s10jsQnJYQRxbamMzSESZz6uMvsSTj7c4qquuqSAj6JxkdHVi/J8FsoxsaTXM8ooiETE9JByC/oB8HSetZlLj4zz15YsUNSyeCi8OzATPVpLcQ+0hszSMZYyTnE8AbT9lq/h8VoJK7jTHSpAQkBxAIRxTAYI0UKzUD9+l45p6fyCNMj7mH8+tNP8YE4AKJONsnLY1FZfErYFSG+fbIl6xkZN4J/ILrXSVJAPjJnza2QDKCEozgTqYl2MZEPIYn9s02LVEwuqnXlAxd/5aOrIjjSThDCL48zjvqPFVbx7w1333t6v/GxIdxQDPT5uT1aClymR7hE12iWZJiAOduRHx6BQG6nJiBgd/UGhKqiwCqqjMZJXcZG9UVETCf+C+mla0+mt2oQoCHMTWacZyeu3NZjbQ4oqHGz8RzAEALviSmtheVHNufCtEKSuhhnSYxirgzVniVGo6oC9uzyKrFngxvFxmD/7FozKrkBPbrclF1RFa6ob7gfLJiyNcuWS36YohQIEOjOeoaQKf+8M7+yhsoF8bjUQIVCJBRoO2ceDci3zvR0fuSZVHJ3xnukrLG9l0Y/O3t5rmYsRd+9au9Y49CE0E1a/nugeTDI99OP970fdjZBqhIJC5zkGsIlqUNGuJJhGAiVBcPVWL1wb2UyDldVuG9r+K0yRfnNe0qUYGykzfhfkiZCCrcLJTH3SObuU3gwOGBtrngoy6y9htl+cp6YFATydM745ON/vZJ1YWTGKBoFUllvFEieOFSW7OQ8cUkZ1z0W6QTJ9foJBAXp7yVtC5j4h/ovDBK1CEiCQ4g9vPkfLS47lW6dNJQzhWWP6psaP29oaaVWBcFcunXS+1J+RObhnJ2YffMoP+POEoUlZALJFfMsaZLOyvI4F98dKFoeyhMQlNg8Dft/9BATVtN8UN9cf6+1ofkOQVXTEECjB3q98ZTaswwtS2kNz7vt1DhscDwDUp+lEo653EOjXtXOLIoWtBEO+SBR4py4wcC42TVN6odrwMnRcY5CrTvryXcNk2xs9q0TEVVLePrkfn1rw6/dhfx7Y+sDT83pnjRTs1hzapZgb80vkMCK4n2aVdH4tPHhw2/+UE/rbzLEJqc6DtQ/aQx4AGoJPGpo/qLhF/Wtrc2Nd5+2Nnh7i3TxiSUQdrkLgfI5JaCTw2nlEla8VyxK+eS+vnMFKF0GqzedmCCp0igJzhcR0FqM8qqQIRoxzCPT3UQPlT2vSOgAU6kyQOdX9khEYlrokiL+kUopdGIjEcaZL5K8wxVvlryrr3QUBzoNb/oyc6ZN4TBoTn5pUlEkXlhuHjipLA+Xkun6qqpwfTBYod04oveVJMnit1wK/x7JlR8akOJ6jyERszFKIZrgNKb2Hr0VuOFClCsqlJQHqYvSgmzwPrUB/hOARrMMcSiLoCXSPlzlb/9rjDi9lH92ErBPkqhcwTLrJj7V6i5JDQsrHSMBwdo6K6kI+7v5gKcGzVauEkTWFBm0JFTub/whxpR7rFg75NjBGHRUrl5nZjrN1GZJuMb9RBgEEQnjVhWxysoKdfWrbC1EDKczxBXyo+3m1hQakx6XOTN+/cHHhHbHdvvp1WxXR4YuDOP+Z2VPx04xgxo3jHJcBotBXKxdqrTFDUJe2EYOtyAcgljASGJuD1FHjKUF++b3Sc/JSu0x3wgM2tk0+OzqcH5z1LMURyHwid0ukc5H+IuCUKA+6UOQl1HCdXKrbt2sLNUut4WHB4SDs3Way/6hFE1qEOUe3S6oYYCIHpEa+m0evrCm0wF79NCKoOAcZMWZZ+fZLnPlhLbVs5XCpiAZnFIbZtcoQUqbOc/BTA+j8Gdqw9rPGSXloZvhsnDVzRp9iiJUBESk4PMbW7TSKWt6ztnfN7u3rbElYm4B6yBqTQ0RB7CG1hFsxCPmu858k1nasmaT5vNx0miLZ4JldW07sRfUwqCTQDOprLgZ9s2EhZmAiDJMpyTeq2fPmh8Cs+KgtQC8LMYOcRamY0T/zeV9azdrdUbPj/utvY0b1rM+XPlEiJ6nlP4Q3zY3J8yZHufVtpBz2HH3YC3DdctgN71SV+C5Dlw7PYvT8ytwqx+mRsUqCOTlOjQbZu+QufSCNpCggFu8gjw3dMOQ40ZHhXRvIac6ZgpR9YncBmu+oZCAV+9MwRaVVoKguDTod4ek/puHq9Ayolxp+GyLhDOFrE7Pvjl04jynk7pXEFlFitbFUlYX52P5yWUxZ6N2+empnBmzN+20D8g3IrKWmNsJO7NYKooP1kIYgg+rwcKdzl7YMY+i+tUCK4Q8/m8+MUK3akhd/egTozwY9Cj08YFMwDnoknFZQ8CgIjBjMJClhWOaGQgsW0Cv5luwatjH7aR0qPvDhRVYba7VP3ryjlEQ4dYWzJmk07ljLu2Z2zt2dsOlFDxBRAD9IfypJ8cxQ3dJwsbGD93DOGwBejGCv6fTbkt7s1fsOnYuw5afywVDQVGRHIqEy/PsiJ/T4VNP6OBpk+hhby2AZbCGZj/PEkVGKaC1hZ8qWRDBUFAjaQW+H12uoOTdoLoeCglncAXWrbDiEHRIJ3HH5UodLvZDouUDQI2JuQunl0aeQBFyTXksPlRdTXxIFM+UFFkU2uX5Qlw4Slune2ZiWy9MC3FyYFzTd9nnV9RxQkLR86lfeytingzDKEwshtVdtRt3/DgBCASDwRuGfBMgsgKU20xaE/Pmdqe68xM3K76dwOTZjMtzF33VSXeb0RdQ7SZeEVTZmjDA5e5QDVnptNEkiC8PSlI+14WO/zWS8FDJdUiiVkqG0q9J0NtSF8nnqONIOnaAwJEfOwvIORefHvgwsJYvYh0q2vI9ubO6ZM0OFoQE1OLk2VtHRwRbGBVzCdY3r+JrsKGudwWbUExNQyhaFvVIlIT4fIgXURBHdDyz1jbMY6j3ViTrbC24UqOsVTPKsp1K9wlQu8jzkIFdAIolC2rXwSsSBEU2s7MwA4tnAEbbfG5OrsHuRFKHFGyUIpkkSTixtLnTT5x82u44dgYOnI5u0VcCUobcjNE5jcHQb27Nm10nEiubXz9DL7BFHh66hXKPzJMRYn+CPEp1k8suXjZqUh4dWdGEOG4XzCUMIDbLtF8qJZf/c2U9gbP+bkiXkj1BTphEwUspswvJbLqfgGR81WKYqyQ2T9APwhvNSKZ5PdDQFZU/s6KDRJC+O4QqNJBBIfTqsFsCvTegwq5Jg0NhXEIdbn1+1GfNHqheSd+D58Vg/PwYlT9pgtbCEhET6gHEjgPPIDdvLVrRQyEyZuwqd6c/TK8pDg7xcjCmlFbpgeVIj1JpxClYzX5FRKQM9jfxjD/ZIbuj11lIIqfBQR9uYXYipHcrDj69BHce9yHTT59JSOPrIeW0RN98d+glBnGrIW9BF9tbcLYPUd8wNwE+S3IRCQKpxfzz8fxit4xIR8l5tWz350gStuGAF3ONTvpQNewx1Z8TQUKscZ5GAvnyWR8Eu+lt8zhnHu8La5dsBTKMc3aYj4zqz1lrZBkB9yUsJeg+GFGWESQjit09aq8f6x/7jAX/KLOqZh1vaxnw0IidTwMWYiYqaoikVRKVeDP4/kSuOGCCYPM2WFQo6BGSIi4VrHb3/wqqrcIzubAuEDH9HGvkKxR0VdRbYfaCJRIpCyJ2DtLjIp3yYmLrZlEiT7hTseef0z7lDJ54XRg1rv5MmuV0lATi88wY0Z0A7RO0k/4tc3Y4YA+u2IkIVJW9XmtmKGDNpvMba+h/b0HZbEU9DMkEGehygOSmkksLphXVBt16PRG6V//5vVs1ryNCKbnSEJc9gZTY4oQyvZb6xRZlCle6ih4tOJ37jBh0FFki8Lnyyg/BGM+QfZ5bJvnaBMPqMY/34C8wf2SDWcRRLDY2Bvae2iKhFYpNJEmiLxxBuKvz3OR5bj9gjcEnWEGpTfqv9WQ89ucldqfe/+1k2pNDF19Y/c+drm0rumGNb1K3kG5pv8cGaBqv6Y8EBHt1mzDH3kp6E5FrMOvw0NwBOobN5fXzk7MbIav9AGRikxhCL1Elezxp9kTMSA6+rNCmUspF4KiLdCoruQqD11Y/ieZqcK4wTWMBYNFuJ/OiYJTbtTfacb84vHUlMX5105BJBWROQMStAXt4laicXPIVneGC06F2ObgwS4TQSezyj5UVZ+wUHky6yT6QnzizhoeJwznx3oAdT1FT+kBEfrkTBrwGo2LpkUGdtPI8MYmziPs6X1aqNtiUFREpSYYk2TQ/vM6EPSUILc7nRrjGQIocgdztT1vrW5+2fFLf1PDws4LHxpJ52glKnUnLtqrWQVI+gqC6p112dtXqPUNV6I38ZCeBnImGQpjVTmfg2U+ns1WKXJpdO/mjJZjsemJm+9R3h0VbQaPvTrIrUMqjQyA8+gkL+qmq6p+eXZm+/jA1Saf373MTUQO2Vm1m/oumqDjDE12UNprU78IIPsuj2YBklnFW2wPV4QcGKVLoMTJMpJm9vlNuwfTwLcOe27SmOqy+MfNkh9gza+Wk7gsmZl6cn64qb5+JU/NkkRMBrMEBObIqGyQtgTUrJ1bn3A+9K1VB3IaREnL2yky8NEeXA/gnNSviGGGKvZc14LoVqKT/hSt/FghV/gy+SCA2ueV8ZNjsSfwt1y+n+PskcqsQ2SCSg895FKPKu+EmYZ4oswiy8HmLdJiZUR1oIeul612ASzzqOPQHs5tkj30lH8rNLF8/makMSU8KFyFdyXceCZtPAACDL8R7Snlf917VR4Cv8Rm/EmnaJXtsxUM045ohbn7W6AFJ1T5Lighf8IHcijobIyR8kVDlkgKuS1tVyo7hcbEF2s9eQmKKviJ01ggCt0Rp2yHNuJ8mLvWeczYrs8CljGIKAzQR6A7RcWn0/nmmG178GyNWJ2lZRPKzPeYwkYo92gA785ykW9AMoBuUz9woNebpRGGnmp4zV4Zo5CtBKjHN4T9+YQD2p4yLiu5RdC3dbE/F/Hc6PJAVCQc8+KAuIXx3aD+L5if27Lk9kg/Ue7/QIA91yYEJgp1KimbDCt4QrmD206iXHkuixu4im7xfHVrH8DjM707n92bpbygWh+mfTrMqIPnZvatmDt7ntLfth87iJrE0+Ewy86NniQF7f5Foc35mksQsuKO8GiBe5qdZIerrIs2quKJ7EcaQ2J0LI0FVSx2Y2QPnbI7+cNKH1k6H36Xo4/d+a1QS/i7F36PW1TVs+3Z7JOJfXh4UeQsSmtb6fZzkW+XFzSsqKr3my+fZkzfdRpJOZ8VX9PmqAOnOKfZrhf+hvbVjxvbMaFZ8yoQqGN69sozLbgzc5/fJcprE98kK/m9lgT0Ns6fdANzu41lSauBE2T5qnwxZ8UXr1VWCiX6YnmEDLe+59Wzdig6r2IW+eUIBcINiaQ/7CtfCgocgc2VN2F6ZtabT0hlQc3iGfaxIHppLifiHG6sbYXjVetfnyPikvDdGickQjcBTkGxSBiFUrZ/Zo7vKr8E5g5cQUYX3Aui9Jyvi7Hl2BfdBfSm7fYAvVOlgjiNgBkEio9n8iwnETHHMEMck9SFeIrplJ1ddGn1ijZ5au1kS3NQiPK/dGyE1PwxMckpkxRobIiCRIs4xSlkim7ChLfdcifoMpgwlSvL5siIbNE8nnSb+J1Zlp2ffzibYVzBjIBym03j/6RcuxebdEAMTwbZwN7TTYW4d50cnf4iM0v8LVOzMvNmeMAjH1VhJNjx1T8KINHHAURgxM5qEsxENOtWJvzlU8K8RN0it94WVSFhj+wWBiyb5J0LHP3FUpLLpsUiXSJ9n48qNZbzH3EzKxTwxNTMRs2KzoNIkTTNBKXKalYfmybARYiceXNcCBFeDaK/h2QCc9CwMxOwhzBfloyQH+swTuDaoKL+lyTYTcXthy+vBSi4iad7ojrBSEiARA0f8jrVvxMeQsjK7aPbMmLFXsBnwiIhBiG8jEOZw157Mum5Q5vMOkonzqY2A51ZnzsAoj1g87sf9nMMxic3x0DIWLKknizDrHMXFPw3+JEdHdC4hVm+OOR27NGEzufTTiX65ISQoXBnmYAflHCSX5YoMM3kPEYWCnt+1htS0Qh49r6ByuB8qfZz6OM+OgJSQPvvrx48eNbZezQQwZ4iWjor0mQFcRGvUWU3TpccyAQBdCs6z+R8c4aCLBFiNI8hXyn9HPNNEQfEPYsiy5Vaz8hZzgRhc+mFWLeYKde4s+MJXRuLQJZnLQIdz4vKJ/2p8UN/0X/S/LypvBX9xr7mhvrUhUKze36uub6gMf35Pd5iKXnJdrCJ2XRb0tKXxHoGw6cuWf7536979+/fLq309hIOkJtE5ZgudUXGzEqppou9SG0P4n6vCVVW3Ku/X+LqoqDC82wj0gGtm4Z86n6WnYrUxsxl7c8g1KvRas51EIxU+RLutV+3eqSf9Kt9+ZvxHywcNDxu/aiZV5qP3jYpg+dWc89YKXmzKIR4qQ0RsGhJXxNvOaMnuWhLVEu2REGzSfYpZroYy3cP5yXXxOqTTrs7A1gLp7aCWbggJNLZIu4qM5oEFeRiRFXDeZ7YRcC2p6ul7hae8Fjwm2Pqe7sLxXzqH+YaoyQ3jh+6sYe0n7V7l4zeA67iFpXx2wtla9kQLe9Qb6H1XIUrDmUrMPscHRMjFDwvxHwO96ogadm7E3Jz4USFHJDDaKsIMljTUhU3qNN+7L2IJLHbEaCZO7eWMkAcrksXtyti2d+NNco0rywQ8Uafi4qNK/TqWHfJ2EnZ7Gksl1jGfYNAmI/TFD+OkTkR/6B7E30gbIA4J9liXGT0sYIK6G2JupRzcBgxn6xQ7enREwOOvZNriunEllBzpMCTMUi7TxKQFdz9WYf1XZ4xBLPvw0nCDV4mb3vv1rfW/+MqoqioPFviqmIoKZ/bOV013njQ2eReiMkfOnHACZieTIO1zuceQ6KXBIaRCVnd8qTwJjCvJgmc6cyKRz0O4XbXmERNdGXRN94B6OocwHJI0YgtKrni2SYhoreRMSN8DWoyprHnTjq//dJYU9rEkdvxgliQ7JyyCWZI6ODjwQsTBj5an1IllLGHXCY8PwQYAKnMlfiTOs5cwEM9l1nmOeAd1x11RobxsXeeFOOlvpBrC0rmthzbF5wxQZmrsEWcJC5CtvCJ1T7nXMuzcI5ilD27wCFrIQnm55kSAKbl0x10POMPdX/nIO9h+dYXhcULSpjwuqFZUiDHTib/Y6XwLugq/0X2kFL1ajtGZtKYj5tkLeoPb6uMD2kXi8/8wzxAcQcInd+Uebiku4vEPl8QVYdOVOETB3LMTucgePD4AxoqTHTB0JmCI/7E8vRITeB35V7SfIxOUKO9SfSH1bhjc4+bW5vrG1pY7TfWNlYHLFVu25sqlu1xqeGjg3v8NCJLIT+joy1PnJ5Man6BdEvKNu6bUqU7EC6qWR8oNj1erOwxkf5gwLpB35fD/41QcM5Qrj8G4MCjlJu0lryGSvZLLLxyID8HVqH6/4aRjtF9CAy6n+nLTIOdRTp44LbDr47azPeJ5KcDhLbUBbXk5B/s9iumlZx04GWTYCB/vDdD/nPEe7yTTfgzGcHRrFPXBvT27xsnEQChez3Wqda4T1riOkHwkNNHoPWk2pN8I1Sfw/EM8xGMRwpR0MP10RkGDaUwP3heHcNiXxAfQkAjVmVEQMkJQmhq1n2d9hinafdBufuTKkbz0q7nGdxRPADxwISoTgHoxSHpnpGCcEndJzthS+IxIBltWByQUWu8C8iYvA3jdtYac510756R+IbJHTMjJ7jcBwY168US3SRprPz+yaUazkrfGI2R8opEr3jmbdVUNUnuTBCjYoQdncesveSPWFqyZM9y002mKLbjsvl3JCclVNTcmIQ+12zQ+Il4gKyZKRxYe8OM959kDEVr+AT94sXooH6uJXYTVEuw4uNLnkwZXiZcLMvfbihTyErzbIniPcn4OeMB3rXgHsuL8aANRT8SH2G5vrZ54lvrto/PjLldCVO1hnJqec9r7EMm0sFQCvrU8VUN/lmqBgoVYgtbf3vdIrFxTE3FKbEuCGntskj4sDi5enpLukfuL/a85hdMu41HHlYI3OWKoCN2LrHq8VeZW1Opbdl03OJJdSfZLEaLn5skIMRfvG9F6iVDRlkJshfvukLC4QpvoOGgw5MQDl+MeWpuIBUDkGJMXRY+ZyNgdx2ZP1pukbB3fxWSlAfaNqbiOVoTIpG8G7Nw4e2PsciCOmTikT1AdY/JEAGhGJ2kOuCTXhFb9tgZ3kCJHa+hcwOac2UNEWRGLqIja4vhHtAnRoSBRROhWpanguBwshKk8W1VXwa8SzmrUnMThpvWSjmTFtghQSDHGh+Onk8egIUGY3x3KfbBcB9MvphcqZJupBu5xxM191Y4ewKTE3BdO85xlgTbxxw/lWNo9lBwGkKftn0qaW5gBzH/7p4xkVYU4feWKU3QTZQ+s25lF62jf6ejFpymVNkkumK1o1BpPB85zfU7fpDN2Ki4/uEPZPspn087kFKpbTC+d56bkM7Or39pPQcCmz+Qfc2HU+8xu37afvbTbT+3xF2a624KrLH+2uEajqc+IyJHs5NlfrK1+3L/w3MTEISGvRM/yk90M84ErHcZJtr9PZ6zFbdkhiJ58SyuXZMqnIJOGJ8KLfrhH7GUFw8XlXpIb+b2iJRECfwBtBWu5/C7/8ut7sRHp3Sv01+d5+zynroNdElqQYbSZX2wGh3O+sDNHkU5AXQoOwtWcOBuda+rnoz/+d3WTYg5FxczOMhuayo0oGy46pGeJfzVPT+wX8zi9cllB4JX7inIRBNmHQzyDjPeffv65co3AlUFXr51MEZkxbpTTEf6g4S69NpQyxLfYuKvW3TKg82Q5fVvkSsxq/chgA/K+XK4r19bRU3PrxLhG2x3LsDNPdt9c2ramU+ICiZIi6U7abtKkPDkSnVAP+cUZ+RzSHHS+pdFKxEPY0VehygCdXvqjPEhnJE1/VNEfp/jjPLsCRpicl2mA5uqjvpgInJ/EIaMQJR7kpII8EQk1Uc4br2bt07i1OZBf7MC9bbrfSrfnI/PO9pLMl84Hdk8xC6HMmS0kbOLXElN8tStajquWe1fJDgfDOPEDVjIRQZTtcxOAGCEJfdFcq3Qqxs0wLTOWQLC5dp/pSmb9p4TtEMu4d5a64iqFipafTmYgWeoKXrGY6MfevRyvEKbg1D4EDu4PJ5aDh5Tmw5OHIe5sVrQg55VSirApymdMW5J87Oblk4Q74iWA9EaTp+xis+S8GpSGMLzGVyRxCnEdUWp0gED0YsB6Tk0aeIx/Idb1qSEHCpF4E6d8aKHPI1x5+JlEw+yCfpwfnSCRz8lwITsCe4xOzDmnvQGiFfb6sUcgrmZF0yXUIkHZ6jsxd3oLyXmE4EGKFIFLY2jSVLlSXJQCDSUGegIgUIQI59EG+9pOnR/3wuoQPSTVBh2qjDlKKCa5BZGpEBWxV5JGzVkgqXvspzLrypsVRqgmXHBiFK9M1tlUipBw0JyL41ZZM7OIqAP/iVG2dKksR4m0YLQ0hZUUXp2MDQoP2NtKsOEKFzOTbOHJrKoJsKOebxpa9Ditgj3pI9mCR2g1ssV1Xu6e+YYQxfA/I99x4OHje/WoQ9MSKJKVNVsRQ+D8aIREUHWAlBup9Hv34f07P7/T1PjFg9abXzfcfaLdsnCEYShYiDEsDzD89+14P70Jo8gcguWP0oH8yIGV2bCOFkiOSIvrB1JjiuyJS+P5oQD8iTu3OSfhprKexueMUBUDhfRdEjP/ITOfsoiZyzvOvhKAzdRsPhJBTjcSYuNzIJBirfrHCauWnspDGh8ZXI7RE2uhm3M7ws4Evy9uphk0j/es5Iq60pxFTIcKP2TFESRNkHEQFlz4PojnHy5RsoRRQmH99NSTsnkicqsABXNnDOc3M0Yb7KSfI2kFqZ9TnfrB8GW6gjeVcjbEZav0xnTdSgyen6YwjzmxXwpf4QSjsHwklq7mc9WpzpXEHOi5Lbz8Sr4jR5Lb4JDGlxQMjvqRi1IWwApBgcqRzAEvSepBTpybh4k6sacL0Rk0E+kLNGTSC6sSlYtQxg9gQ7Q36bIgm8lYsjtEOV32Jdv0XErJgbfwPhT3qG1Cycelxg/jp1o0P+eW7YSmw8dTX7AbgqICZVTof/so/dcI3aoNwo0wWFlbecsQaiOO1eZOwmObP53qlhsSWIhZRabE113RWzqzBXLMm5ef2LWiG86z4kDukARyV9xCTFZBieatdj1sr5aRWscfbzSaBc3KJZejB/b+qlAtGHoI6Fsn1l6K/WqjSqqRmFLSv1LTRKDYE83KjcKDcTpTLK/nTyedTk6iOhd/bSNh6JJMEUPCj91FMSedNnMqUltszs72s/PchOp+ehoxwFPjuiTg9sqZafOpbvOog4RNEopUC2QllBbjm+eZITjqLXEpR0SASuguZ3IFP88kIPV3vLRebRnv/+tHhjW8CeF4cs0XeogSOI1NX9z7vOA+f0LYKsWmSA91DveuHtJ6iVsUX1lJnBioR2ZEbVe4Sk+9ArNdmNOeqRy76gOYGmAlPhlDOK/4z7DRVs3+v330iWepOorbp8vwwLXiqyjTaqWHzegzM7pMPIVkkIK56CCan1wWou1Eks7IDAp2jk7aO1lxg7qaQDYFtDZ8eK0IWQyETHy0dS9yj0mCXmuMFIlZJk9IbqS3hKYo4ji5KA+RnrNrD+17Umb3S8iynX0whO/ssFVx2Jo5pa3H393b1uSBhPbgJyMdaMlcPD88R5pMvoejAEensN4jxPB53pH4240/4ri9UUlCIJ/L/TUkY66ACMWQWCvTKpWUQu2hclf3OaeDxYiEjLMKO5eKBnQTgsAXXTm7KbITcBHHn5HoH6VfYZXVwhrrOs/06/YaFhkZ+wgC1n4Wky8pIlGlLp1jtx7JK6ETPFBajUSXVFZJEItHF7kDYqjE/+1UCgE2TLavcBu36YX7iEEol5ElQKITq4U/jZnKqYvqalo0gSaEkJxfyT3ttlvJA5kTtO2tKZmZudJDUjokvpU9/V4FgdPpjCTfVNF0nCWklytRj5kD89SC0BaOWzE31ZWd2rWnc0TY7PZX9uC+eYSbPWe8x1xZUSHY6EYKEpPw055EzPsKUjehXvHgnhu2x8larcXn+c0ecahGvPkQ4d22utwrZPdKrpjxbs/DPoAFTs+Biy+vu7d7iH4B+etbgb1xdwERzkhDCpoMSjdBcsiy+SxLQ3nObjKgOKZhTPhwl9eUfp/MTw1CvpJE26eTVjqG2bv54NymVeFSpN5gJ3NS1SQNXGUB68SGQFDKb3ZILjDOSrJpz6WQMI2I/toEh66/MJ9vFeArBUjtgRfIb9E7Ys10nB+RZLKPKRytU1MXxFw3D+oA7Qb9nDmT/qz5nGTYLfQnRInonp2aQPbL6BnG7UUl4nyqy90QJljCl85PY978CDj5bEptrbpY7cnkI8/sZ8swU7ILLZgv7zH0iK5te3BD3Y9TOxgmzhbss3lcCnW9JJEK7fhGj9CGdGjl3Qo31gSiGpEqYfUlhs71wQ2aM8OqWToLEXsg/n2S/kUKPc7Ih+560rSVSDBsbi87iV0XRktbHCzL+TOQTbH9Fc8RuRKQf3htGvZN+PqvuWBAes3kEerKDWCeyD+ae652HVCamYf9c3NAZoi/dwY9CO6YZ92olEhqE+F9+wGOj2spcI9PssvM7Tjb/ebSCyBgdh/al44AVmRMjo+U/0ajnT1rP1U4XWY6C8GaUHmkXQ6pnGEnHncTzTGaSSlftNsYEnA68V1vLVe5a5ovZPhDztKFY0nkKcKiL6WqBMULKyGpW655A9ZShHYQScx3Irg553xSwqRxT07a3MKBShuxMGv2D1sHXUgMZ+5OBZCoejqKX/n2lYCYX9wED8SYztoLgv3r7C6GzELPFOgJ7kMrhmTs86Qi17nNOTs8P5lHFAknVXf60iSRFl9FbQ0ghSEH5tHOSU/O4gsoJotxWiaJ6JDNmHI5CwM+MsX1KXTOIcyV75eIehAYfzpTDMFfAUK91CsRXoh7n1g3yZGK+Pd18K2vXwooqS4X9sKMTSL9Ebh1vOcsLFwpgYaagMh0Mo1LAiO9Ye3eRRhsdjqU7sZSFSTq6HIhRlEXNEOG71ueOGct7WRPJBAExDlxsnX4lE8Oy1UHGDfJu2Nn1hyi4qyDNRTOfNWFPOgHvUj56IY5iu3QCIUDnOM0XGkIxMT8aMAZ3kuiaW0PQUq9UW6IPV/dXmUGtd4W85PrkikA+XHcCmDqLi/SKwsBVeMScfn2M2pvro6iSkl8mICPyavs4LwdkmwFmXkPBIu8GjZw7q7gkEIWuEQiu5pzUKehqjXwUgkjza4j3A5dQBq5HSoAR5NAXg1A9O9+CcvQ9BKyXW9FwVCG1lBT6GQLx0cJrHEZzUkfoaDAi37n1SF9mJ8ZBqMiYXd6yZofwsL7ZhFQxK/ULlCHRx0QzJbaSZa1+rvt5ZydeX6em/IlA5VDJ/YiV2hw6ykNiPBgERXOJANuygXumFR/OvEYmbNgFe0ynjMW0JpIEWVcEDEcM0sMgOy/mqcJqRg6ZDKovNIGJGeKS1qhngqhHh8O2gkd62kPvk8a1eUwqakqHnxoJfLZjUSRpMTzPXZ2At8fRUj++e7Q6R8ldQMh/wShxLI9d2ZvzEkUFrFmbkJb5UxFrN1eUimQsIyZoWpy1MtN7I4ThG0ylyMRCTFei0Okv0orM5XiViRBkiIj8hNSZqeHtbFGpYmbNp/otrPUkZ+alLwG1MqcGRQRHDeqx2PWdIaUJPw3eqA8YVeS6qwKPb//xZ2f69ZNZU1wTkijyohNgRk0p+xO7dP5JL2Qb+LjKqFue9I5O5bh8qPt+Y3tK+nEw8If+XCSlMnnE0RzYYg9sTkHBswWqT6kAYkMWwMdnnP+ptObIRzmjPyDhGckotD49FClb7rx3SGhEE7aTdQhkCQJEodIY0GaWUV2B+8b0qhJGOfCkZJmpIr+990hrvr6Uj/0rtQEA/nJTvpZ438eCgdvyA/CW3tuRQbi4gXjpEmTyog7H2TvpQPaf+ak2yECSho6XqCdSZ9nl/Bk/9jcbieWzvdowCjlZNPx0nmVMMorf0arqaj8GdwAJrcQ0zfWnR/JwC2kit9VE30lti7RkciCsjWTnyBxp9Mc3UJsrngyn2cPAnQKfzqTJPXqcAtXmnxjBXZXVaNUK0YYtnE967KzG1Z2OT/Gyc8kU7LQdnasXYrnk1nzZIy5pfgGsUlD2fCYfV3Z9iWJwjhlm0wEKCFZPljh50Hmx5zBE+gjfEZ8KR5AC59nSZkzu/qd4Q4SZ0mHAWd4ThSq4Hlef/eblpY79+qbvnnc5L8MYNcMOVFVnAFCmTq0TAsDQpyUn7vkWNAvMP4+N9DnHT8uoFWI14C85Qll61nOOQ3ZSRzlrxSwt2YElTos8qjcJTtnKXNg3IWFPx+05H2WBLT6hhM4fvNJ4KNPAh/+6ZOAQwpGeiAgN8EBId7KlMcmRvh5uSwbtj5XLDRCVbW3FJnBHclkWsgMOJHk3GffTUGjANGE89xygM6tjOAmfhb8Auy1ugSui7TkVRcR2rPR5AkxZhbM6DyRsfzI6T9w76EweDcJS4HgMdEo+7TdzvYJ2TajJOE+Z8ol9QBdHHfhq7KF884N9BLROz+aUkmhAnqxKQIRcj8w4StE1iP0UQULyaCLk+Bce2tGRTBQiDnP9wwgZxQxFZ6OBxy1ByfD1sKSczYEimSt5EANeZoB5L9YHg+c5+bp19XCod08fbqUGWQfaO0m1l54SRzBJdsJJOFwzmatQdAtMP7xYxcQnE7f7j1G0b3+lJlLqNpanGBfLmQlhQb8QDp7JQsBEesTWIpnUTMCqR5hlY5EcHg3xe+mv1LYP9c2lDThPJKTjuklrcAU+H5fyZddMSR7doEpxAmw5zYGyqYB2iTO9gyZR+1GUB6UBeXhyIH78NYtlJbj82F8t8N570mzIKAM7xE//qlUGP7ehOfQd/i4fJ+sqlaiDIlqkTm2rrm2TCRXQ4AeCjox8eXLO0IraADxYfPomaR4XuUglBgSzMcS4tWm4iKgCrObpJnYvsKB2VYknZgrvDmWpyS3GR+Ny6R974YCZ97vs6BqCaoiglJSEIVNuFsoAapmmCbAusW8oKxopegIX+zRNdd7iL16OH0iYxbIsUpKy7Xq9OJxMO3yuDdkTk77KKvFV8utILEg79/g4jZe/KOX1V02kTRYxGfmEu5leCGijHPXK5LmRpTUlvs6E4EV17qDCD2UpMN2ttPeiiALDTt6eyHk6jI2s6Xi2S6ETXDEILQqKZsjF8SqmFYVgNOpC9vq5pHlZwz8Ycs9g1gFYoq79vLJTRUjzZ4kHvWXyYu3vHGjkE5PHEyJXDidR/RcOXHmjuXSzkqn7HgWlWpcjxehbAhw8LxCOdG9Pd2OtKFcaEr5ZDC5lx2+2vXFuOG5gdIB9kgun3hFFOhv3eX6kho5ygfe7QhCNDMwzHEvS90BZKEgm4ZIaFjp8fpWRZYkW6UsTfxGcavODqHwE+qe1EoJMYFktw4Yytwxgb0eFNzwm3/AVbqiqtJ/icP2Cck56q64fRGeQOFbaCipOKXCgvHexx/cee/j/8H5Q9Ko5CQlkDi3Oafj4cOmJ1aWHHSqLkemm1RREtJx6YI8YQe4Ehk6EcYieXZwyDlHG2jNUZptQbIpP5W0luNqRMRCpj1MSvkaWq46Vd5ulRmOmnStqMp9yg7B+o9b329qy+lYBv7OeUnuf9QzoI9LglajJKhKyqxKKA56mTtkagU5Vok+hErW1it5qdNBpfPJc195TkmJhzwmx6fWNNHVKGJkkE2gwrB2V72ybtbsop05UZIuY6XBOkcYOocExRBOr8WtLKmfSU4sCKc1DJnNcMHOXr3cJ573LViRrL21ELBzvfYqTMekgCFPJszHM7M45QPzyhPmmHXNMc0YeBax9rMCEuQ058JxohMp48KQpJ+nzvIz89ZeH6rb8BTNWN959pDUBeKT52db1OBqlVqHVNVOQVdk59Ox4v9v702b2rq2RdHv/hXL7AqSNkIdSAgwphIn2ck7TnPinHtO4u3rUrMAxUJiS8KG2L4FdjCN6WywDQb3He7APT1U7ftPslH3aZ+f8EYz52rUYOH4nFuv3q1KjNZasxlzzjHHHGPM0cCMeaHTaoU1NcjazK9lbv6GHzxAy/iSj/KuSvMMqq7nAOUlxHZM+Aaz5XdhtrM1WnEMQ885VLFonZLvuw2jUWpZoUJ6E685F6oxLiqQWhQ/SEWj/D7/EIGdeUcptugy9cHrnfULbM6HWDa7gMF8AMLfttMPLmXXHmaG+8RIJi+JkWnpf3lwaO9zZz37HI6QEUwMcx+lqNzsZPrlA1Q2bd8ACRjIyD/6LlZGh36feys3FlGWfP/zfP8gbzJGYlP8UQxQe/Ou8GaCXQRYfHEq/fIK6xFh0fT2hJguNO9zROSQRcoNPaHbqCGQuIGx/sTZAP/7MQwUdZ0dF5HCM/3v0iP3mKUE7hwK4Pbse5K5cR4FFsDXsX7My/NyXeYGughkmyGn8EWUuOulCEOCoSeGJk3pqHJ3pkGozIwOArdQqaeingOVnfvI3gaYYD5DhPBVTbb2D66h5RZ5tjGZKpQDJZ84zkYSMEGaqf3vV7cUToPs5C5YuaJTPOm3+Pt1ipiUX7+EjPL8vcziNrrh3fiNVD+AfVuzwL7DN/JbxGRVZCCHXD5FthRWWIb83kbhAnYw9M1RoPLTs8C0k2scpTgmCDh+TmbkAXz90AMBw6gZIUXzHLLzMke8dHGUMNb4iwS9IL86WY/tZLbAmbl+DoOmj5Hiw92ARI7SYAFNhTEg0nCOBk5b/IFWJZiLlqFBXl7zaUKO+c5qemUFT+e7N0Gkzkyvon/YyG2UN19i3Er0jq1xU5Qd9v3fWs3PDsi4Z8P6Rc7tVSBb6CQ2OY4aYVIW5C4s5M73aSH3RORMsjqGnuC3c2d9HaVdedaLdMyYaPYBWjRjZlNjPlC2ZQHc4n2RGbmfJSPk7LnF9EI/mwwgftJ2yd+4iXcSt5HgYLTfqX5KC12pHpJnkemHSER29YUMVEyRC1h/khm8DBOW29w0cOkTr0GaQiewIhoEYyRm0uz4e4lfDykcYDe3fInPNsAX+ZG1DibF6swr5YjzsCIVrEKbyb6kywtMDDkFl4ZlTOPE5h+eSo8Kr6f0xCyQo0qDwxkuSbwNyORhOjk4DIiymjiQ9POHmJN1eZniyV2DAz13rx99pChSc3rtGiWKm0Tjh81r6YXz8N/flzG8/cpjGni/u0F3SufANYaMcdm1t2g6VLBh2EB+4CVe3wyjZRPSZpLfCMH07QSrA8w19wMcJowA1R/jE2iXf3Es+3gV014sXcCVvwiC1FX2BEpPjIgrBModDAwK9JsZHocdwOZLH0pX3Bpd2VmZAhlOMJboWHHlAsw3m2XT5mHsJyynUuYM38LChbnE9NggjJwIyXV8JCfQSvSD5oDIwlCavFycHExrZ+V87rdhPDxALNzCEEnoG0KRf/SUb7gbiECkR9cwcAspqrVWKVW6qRui1Tx+oxDPRrHy3pfjgq/x1Rd3ivwYmmcAHGvP0y9G6NUkhc7lLCyLM0BoxDZiZ0qUEG4CdI8xxjM5KVREHK6S9u/ZM6PPCyIWrZHOgeMGfrOCmGXQ7SMmMirh2YhJrtHe7NxDIV/cXkEtBDXE7ZJCwEkID7P8FI7rzDAF2hzsSw891gKH/T58v7bBq2CivuFRODavL2CYWmhoB32F+zM3+qTHwVj6AqzPYHb4cfb6Bagv7irFICoY/ZREQZIaQChnXGQPT3wUnEofha80RPJrdLh0AknJhTEV4dSY4kYrRvQGvzKU7X8KlFyTKDBA89BbKObEZN0wXecWURzgqvCL73ZRuIUPM+9QTLj3Gg4WZIHRMWUVzzUKMI66Ad4zFKU3vT2QmYa2Vykw6SjFsb2MnpLkoJuHo2biIt7V9F1DAXPuJuabJzoKQ9tZR/ENe9yc5Ayd3A4GHANp69Vw5hXekIpTFUr2P6dwXGh8gjm0gdFkJMf+Jtfy/dt4Ldg/hY6ME0tEv0HgS2+cx+EMPIAaeNyRYylep6BL8SRPskAamPzRNb5MRowGWZdPPw4uuoZ+rBlY5RdvhEdapeL+xBViySRpMYomGAHUTF+cTFdYFaYHzBKsFwhjtEnT8wtiz169gAIwNQzyoGKQTnCLXLuNnOHrK3xpTJZ2b/LX3+2sY0QuPYUTDH1ne4au1pY4nBmu0pULxlipyJs+u0AjIUA5KjSmBRYCQL8uPKESl2QoLeEd3kffm2YwKG/QlVGmMJhs+MWIUWIaJhXZwg4l1IbGUbIZG84uoHc7MolrU6gje3GewuSiEKAJ8f956/4NhecvA/ty4yotZv8HnSEuEN4N1JUINIb3TaMHxiNW0ZHKlyBi7ZC4j8Pt+GY9M0YVkFs8t5jtf8HqHWl48v7weXRyGHJMoNy7NonnqoQK1d8mmm/QWgCaD71DTRjFy8ssjcFvY4w8FOHv9MGg8NJqow99CG4PstKIrM8NodOgFiXnZQmZU/QCIpKPF1r25q9PoIES3Z7n3rwBGQUZ+tc3s9OvWHVGmYenQTzKPt5Gg8PpV3wb68cbVzaEIV/OsRG8lN/e4CxKmfHblD1iiMMaZ2fXQVJCg/NXc1wLebe+sfy9W+gUDkty/jyI9UKd6vbpFt08HpGEdaQP0YbjClBmVfSAWKzsuorvRL0KosDEq9zSNR0RqhW3m9xn+BQYe4oGeDcu5a8MGmLeiUTe87kHwOU8Rttjj488Keo8wIKd6ESH6rWl7J1ncHyhT+jG7TwlU+GoYsgDLs6gjfbj7fzjZyCC7azOiEAeBfcRAohr6VcrSCdXlmi1H6DhhTlMrYDaCC9pGchVlBS+LMhWSukuv1B4MzrTizeyT27x5kDkGr4H1CkztM1MDtpFj13B6ymQrq5KMieoA99IGNOdcDPkOP4Mw9ZNzGTHX6CWlsJCcMOcYRH6kYUJgx/17xBDi7cfY1fwgj4zvIqW/Rx7Djj5iauIMrCQZH/qZMVZehHoMFoKDaJH+f03BhqtQ41u6g/7P9xFwQ8UploEzEDHkvFhzKy1MVHofP+ft57cNZEVZJ1pcViTkpl+lx6Zq3F/9T3q9+/0Ybai+bEatKDwYvzOhf70+EVUgkxd5gC71ObjVcX11fcKXwDvbFxKD6zXoZHiw340VB6aAdBcyhf/8T0SeEnC4Czwk5AiFaBsK5lZW+K7MQwDNTDGNojK/3NE4RSYaHeyvgZE48PYeS8yPIq29znZXqYP/W3g5CMSCxv8Th9bcmLA8tGrbFyIqe3R9l7kfaLYpbmxJeQSKrUfFEmLtd45xHR+diFz7hkcXjg50BSyRUNofflipgR4nAoxMz6auXHeINkyL792Cz1C7t3E7ArDgxhdQstLCPCTmiu9+gZp8P2reMG7MpF799qQjPs+oi6JWJTlkUIPcGq7mVv4cuaWnmQPWbnNpdzkqCgBg1q/jAm7tkagmiikuWGIZLY0DHpJj5QjOfPyNl+FYbw0PdfMC5AN0RR8oT97HV0r8k9nhCny0phmRiuNicmYFjlOMqflN/n+B6KnrRFWmKJMuP42M/+W3+dG32Fmlq0RADw/96RSssSxaPNPMNOd4dDkFyhxEOowGjECMRdo3KsupfAGMTN+Fw0gyCGCj+XszdeZNzcz53SDqNzs9fTqOsYz2N7I3nyWWz6PthaISwNjmUvTIiz7/BPUqmzNoj0gexotTWDa9dlJdOlzK5lnmLrU7f3m+78ve5iLFjLI2G3crcMi4GNufFlBU1CSyh5h/IZLm3wWs34HJrHG7fpE4eDNOyvTuZf9GKzaYIeavvAqP30ReyakNkxV/u4NdDMZRIByb26RG6kIvsHQM1XEvLrvBogzrNhOzZhAlN1lOPWZiKbnxls8EEVA1kK0I2et/BSmSyt0Wc5PAeotwgkKS4iZrIbPOVnQzj26l758mTzkYZr7lzIj13CPAqsIRdDIDIMtk0gMk7K5CBzqJdRabz1ML93Kz/U5WbhIX9pIT67AyLObj52Z/suA7JjobGXSmV/dho7Rv+vW6+zoeP7GGyfsXxBU0Nfq+TDfEmlDQMTYXM/ODTkzL1/Bye3EwPZv7kKvaCKABm+weddWkbrQMCtLMfLEROLQLHIQLwbTQ8u6mYiY0gYlc+0BUwH0brj/JP/gZfry6KHPdSIAJ1126h23yOwa7nHgzNYegZBc53I5UeymB7cfnjJvp7Ibj1FSmQaSNlkHlTF0+NMZ4JbgyMyMDrsxy4yI9k3xTMhwVGgscc3Gb2WuzuKlDJoK1rnwX7fHJU0MP+zs8OOdD9+nDyywHYdIg7J4nTQsmHZQsw+CZQeWi7Q+F5Yxy+zsFqdyTZ+fsPLceTxsVYCRHi69g//YLJ2vd4YuoJs7HkkvN/IP3qJCfX25UsYSLZJXBphLFCCvXaHQECPZNS1cqdG6VLjmn4onouHazkCXoyvWrjslDrNXdXoE2MhbfE3PcY6ym5e0FOEgDAvfdcq7iKQVNtDaSvbWXWSrCQB2hKAQMOYLDM1yXGi7MeTAZmbhSWb8sgyEeGUbDYQmx8RxRzHes0+vQonM6P30eGWK0oejCmwwOMgw8MbccyS2c1v565P4Ep0OL8nUhHTWo/HYvQVk8BevZ84PmLWonA8PmKE362xggSf37BYImHk0a76IOUMwDcT1q5m3b+Ccc+ZGVzT1sxPV53ceZpduoCX5jSdOrLN6JT21gOr1/I3Z3ItHCNOjy5mb17Q8s0AXs3MrmIV26iF/xf3/BgPzZu9vOPkVCHC5J1P69svMo5MGHqjzQ3mKzAiridSPHero0NlZvbOzhkdvbmQ5PfDCmbn5NL350okXiyObzvTMGzSGWsdAGOjstbqN7myEshQ14eaN9OML8J92FcQ+lejWM/IM5tqafXUr+/K1M3t+CFq1kfQ3Te9nNzM35/FF9iKIQG+gfcyqmp+aw3fsOWdNr27CyY4vcsDKbF6yZtcHYSjUDMhO4y/Tjy5Yc+Ormdd3qBC57UGhpdyVESo0NZRZmrZmZt9ktza5r0XsHBNxTL62ETuwlu5/Z2UHHHqxMpZ5vp6+8ADLYf9rBDWqwrDpc5vANNjYYZXt1KzpwbnM7Dt8B1IkKpaew+jujqdfPbaxR89LNObD+WZqwDoYw9xTGidESeGVv3p7Z/taZQkk2fSx6G6Y3Q+YkEhOka69QTDBrPHr73Y2VoC34pBR6CO4RlzU+hv0s7o6mB1exUWYXUDf21vjRj87fC/jZhCGDaGv7Ktnwrdv+jo75GYeA84tgCSIBztmg+7HHLx3bupS6NZArn+GTbkxpdbAOg8A3b1waTW3RS8SchuS2LcYkjx34TVIWFrZLJwA7DRo9XmwYGUXsfcU1jQwhYU1wNidRGf/uYEZ5TJXhhDGjTXd5yA3vFQHI7TWuB2+T5w1Lof3E9s/N+ezC32Z+WG3iz7VOVzwyQ3/0qeJMfjq8dOneijvpLr4CaRyzKCAYjWqKzLvUO8OkIA4iaMg8j0GCwTQ+rxQnwZY46PmPQ7PJxyVNft02wuLbPsw7ZTX0SBuOM5v8nw62YiAlX3CYia7gCrNzPwSisYj2/jW76phM6nM6J30UB+JRVIJKM46II19FeOvEQSQzQFBkfqWNG4gsiz7Aqbh8ElHI9vfmtAc7z1vjeuB52iDCIcSQzda+DkQmXdWNhnr4V9gSFifLgtfRFLzYhpmvR5dFiQ/MZpdH8LAGmSzuLOyDpv/78t4u9nXh3fbm8/SY1cFYaS4CnqCoVJjk1HtnuWW+snvdia9OJx5088JO7AkUc6dTXSThTb9qPNh3wk8j5FrfbaBP+4OUfrGUfQhA+Zkc3xnbZxHIjyGb9zkBtHsY2sgPfYafa5p0XdWgO71Az5pkwzNZm4us8I3Pb/G5sK5N48ya5PC8FksQ2VK7FXk09mimJFLoBWsq45Wi3RhQchVKD8ZePWVlZ2t29jIxVnS2VxEGw88x/iuEN4OrtewGxNIJ2Qkm7m0goE8zz/Obl7nCAWZmQ34nQYmZWwE3jS6a1CIoJg8O+sDsISZ5/eAKYBTId8/mLsr7CXzM7d2NsYwpuUwiOSXOXMNpUcb5RsNftPg/QTvfahMdvgtCEPAzOKFPFQZX2ZRKH/tCYgFHEGah1Tj9n/iRPO1y5ezD56jqKX7JpNvsciV5neBgMyXI05Y2531cScvk5PT6dLhMzm6s/aUL2rRLhrqA1DGCRZ5SXc2LwDnAIgojL9H+nbWx/BOj6ry1qn4pmKGTiWJQSIWI4g0RBsyN84B+qRXzrGzFzoHTyxlLg6j5/3cZeSrbo+RkfrlKaBvHJna5Ggpzo8pEJnOA4eE6d7vvkiP3kYRfGIzffkKy83ZW4t4uD94jTqTW/O4697M5S5jtxhHYfwFg4MX089n0KtuBUMqa+CgQPHmUe7uRU4OnR26kB0fBPJc5/qEYRRRH9yfUPBdDEfgJgl7tAEaO/S5hqhzRuMYcerQ0EiFjLa/fAjJxNcfJqFgTFBU+zL/TWx3drEvMzOl3zFw5hnWixJxnxvE5QB2d2BABmFYk1lg7z8iF+jKZA69YzPjb4SA4j5oAR/g3AHUn9rKAlOM9k+aPmsIU0ellx/ubD1C8zAU2t/+o29U9mQ0bf5H35hmH6ZBAGQguz4DfIJy5H/8RdHgSb98mXn1GrMx3rqF8z6yjQml+NZLSCeUfgyAOr9AMtMIZyAj9cgdZArJRsloYMkylpPJjZPbdqIYs4IOJ2hhTSZOfDMBxEETezShEQMTbQw7hbJ7Z30djhwtJFZmvi976zmGxadsl7ynnTJV0SR6pm1vAMMP3D+gNDv8ZTamKRrmCE3Zo+cy9vXkEhlWjFXEVE4OC1ThXc9KKcAZVqzz5uIUKeKQpFsryShRTiWZzngIQMk9GsYgi9zi2nVOc4wXAvML7BKGE0EhYdBUbOsW6ZVZ12bslOM3K5SeckTo0fEEZhv0sTsYl2t4CjXaBtCy67eyz1fFLcLzaWDTYWLl9RS0zneNyANcmAZ+PT+9nj037OQoIaiDXL4r7hHSz9/mzr0CSY69VkQOLTLaxq9bF4XnIrmD4hRtL2Im8LW76aHHlU36mILhK2BLrjwGyVE4xSEd2ngAs8bKA96rJjKYXd/Obt/JLF1GRRUFK8lu386/vinIOt6LDr3LAWVcugzSKFJ9bv/ChLg0u7uQHR/ObtxOjz3lICZ6zAzcVHBCvlrP/DaUXt0A4LD510vwnxDM0fSPHdXuPABmGUPkXT4v7JnXpkDsceupNa4DFt9H/x2ZLZbyS7gpfiAZL4v4OyDlXxjlKDyVoispPScEbSVNpRPmPTv0hDxaJkbTm3czeMNIQeLhFUcyRqN3uryUDvyEnHwfg9Luy3W+pXTybaOTGReOAJoZf8C+edwpdAWdCs9WYGPgBBlFBiC3dAUkHNMOWOmDUwKD+N95AK3hfdoIW4PM6fR59KoxkzOPqAZhG3pSk15GFTP7O2XXf+NYAiBx57aGgRUEUSv72wunMcE4ofP9eQp6s6yNWV7gTD/IDp7Pnn8kzdoejaQvrKfPv6XbIbzrrOzGbl2BJXYqeLk0v4ZmD7RB2ObBfHhrpqpEQzFPOw2V0spjQ9AO/5x6ya1REP1higT8hPlaStSypJFTcrrXjwVNKZUZu5Ve3ETHlGmMd/1BJ2t64CliCikX+V5+NH99FsMz3ridWaUbIk0CJo0dcMv3Zig8DXZiUWr2WXY13hvFhAnAS2cf3MxtryKrZO7BYMAEcKy+To/D+TVP2ULHOb8wjB2DVM5SvJv1S+k3V7NzbKYxCpONlwT3H2f7LmXWL4KMjdco716hI8vLDSywejV7ZZqFcOE+DeyiSIyIOu/5F2zURLzk6jvgBlG0I6f2/GUMWM0NZieH0e/nhm6x9Z6Ra/NEF1+XshdlApbP3Bi94iWa1GSH74Kk7P4Slg/jdt14YnXXN7lcnD4VXaQBLVzepjpX/vHr3NAqitWeL6G97MhSenTNinqqiy+BOeYQMxg1iMPgYMG6L3Nv3tL19pX8tTfwAt2fMOPAS9Q1jg/gfcrSRGb2OlT2eKBXdJR9dc2N4jYwqtC+KcrMe0bL9108n5iUWiCMPDJh6Z5uZ24PZe7QRfTQO3jMPpoBnpCMVcfzT2d21pcRNyaQV2R/c0B8wA1rjdf1yf/CEPU21JOSWRZ3xbGt9OA/yD9cKQw5b9l31r7v9L4TTYol2B2Jhi12JQW/TY6jqBqbm7HY93WkOqNNRcMss3EwkD9qdVAuy2zOo+3svT4Mjgrkl20+OO0yWwGzUy5KaCiwrM7sPqsHkl2BmOFdKtBedRDvKCbuYVBFyod5wImFDorQuA/7jd+A6czc6EN7r4lJFM6G7wFNZAc8NDKZfin8FmAGyZQ3M76sfI72rcaBkEYGsW36VS3moQbmDABn6l0LQgImtIeFAzkNr885tQGIDhNCjnTCh0a3Jmtq720U6XwyPXILxE82hMNVHcRoTehhzDew0/AxM45hVtl+yk0B0OY0EZJFayECe7yylrioY1FYCsEmkReNZACS56hY/m2FQTJiuVLxegjV0fhjyjTBizF0CUTjclKzUWQuEJaBJuWWb4Ck/GFi8t5k5PIiMkzO5FOjQKzJykbJeE9YK7YCrYWYJQyYd3F7Z/0qfBBmUn1jIHumxy+yQhCzmvu8kkd72J+dXkB5gLYT2iYK4yQ0tkoPXOQbWJEHvP+akI3X4NOmECaYeWHc+OCBmHevWO6Z/ONnTg7T5YE/pG5HHsvJ24S797gYeblueuIasNh4aTR0I/3oImYWBh5z8jc0tSErHr77w90+sIwmgJmRa06+lyZ93A28OV5awnrz6H+ElqNXVwsUpKVGVoaOoUaXwiTBKhEhJFLF3iZPLqXHBjO3N0gpySZGj5/lb469/0zIzD/B4J1L/WyWykLTzto4mXo/VJhhxBXmPoEAARniGrwFOGkNAkcYfOEVHPKoNx4g8RROrjuY2R4VEnx3K0ww5YrgIqAX2GvhwMj2QZcUhh+R6CrGgmCahmIEIwqQ0QfXoEDxTarhIGmLJDvEOUKKdnH4TQ6ltzb3eorg8bW6zi0Q487c9tNtOBtJR3zlTebKi3/5Cy0KTckX//H9h2DvBMpqdD9KqItX7vevApuUBYnr1loWj4d59ydWvsL+ffg+6/6Bh8Db8Zcb+gc3ncRzErDc4h1gVtJ9yGwBaBhTYaofPdcXr+fv3rDW1Dlr3B5nTb0X/vpdzhqfy0XV2d569Bzwv0BkYPS41YkzBJaNPb40zm5nDd1vhJUisAfoJzQKxxVKfSNz6c3L+Tn0akNOpr5DOfR5RZxLyWkC9oeWUcwSBvL6Ddjv+/lrCyJKEMohWzLcUnr0Noik6bHXO2uLmbdodYseQdQCpfQYZQchvhWtAWqOIZo3FmvQpw89tTZW8cQrj2mhRKAtpbEsl4U/DtJManGvyCa8SAxxm7g1chWmsBs48ePDGKZmaqsixu8ffSP59XFMlH31OV3MXtSEd4xgmFtCj9v8IJCWcyT1CHN1jsn84GZmcRu1Uy/PZV6/SN94CDMBSMfNYhwr4COn3mWHZ/Vm3W6n26v5xzgzQ0+Q0aGkNk5EUWTvr1TKtSLwZAGGSqatTb0X7Z4v9+Y56hYF5OQWfIv8e3Q4hZ3b4sX02LJh+PQWpLns/X5UnMEg70ybhnfvHNqdwSH824hejcNusZIFGGSKuXXuAwk7COKYdG1jwuhXhqTu3KrmLqYwVmkZ43absPzcBeTbDEZIQkk0NJebukHqyn5598gbm8maOMcF5UeKzrcjTPmFwZ3xsozUW6z/YiUXqi6FRbzII0LRMITmStOtjnLAB9iOigzAm3tzK3NxoPBw3Hd237HmfW3dsRDmZoChxpPqV4FYOBiPn7DalNP7TgYSSiweVpNKixKOhxx/61YTvUfUqBpKxROfRqNWy5/UaLgWJqczHg5ELTZoLZ5QrFgvAnVczfDnADfhiKqx9lQHvKmpsfGro5FjjoTaGT+pWqFmpE2xpuJd/x6JOY4fh2a/Cn6RDCEUqUSvcpr658JfnFRjqcORZEqNqQmr5YTaG46fiiF5KKrdrJxVQoFUqEOxqtDU2X1FRQDKWHc02gxzcVafiniXGtNmIhKLpH4MBP8FYSkE8hBSJqW6Wkn1dqnxNqXom4Nm9RucHqWlpQVOTdGHxbZrYTkjOOx2NfVFVO2EUX/W+3XYajHPOYJVsHTN+xJqqjsRw1HhWnSK9ePc5aItqwWQAJes0xEJQwFzs/g6meqNqo5QMvmj2pPCEl3xZARhb2qL9KjhZoC/ydUcVdtS8CeBmTngbzCeSsU74cepSDjV0YQSa3OHSh/p96+1kVhY7WnyuOsb6v11LhdUCYROtCfi3bFwU6I9GLD67F57nd3l8HtszeFIsisa6G1qi6o9zYFopD1WG0mpncmmEAxBTTT/0p1MRdp6a0NxeIyl5OuuQDgcibU3eT1dPYob//HUd/UAcD21yciv+CUYT4TVRC28ae4MJNojMQAZRo3TFYAFOqn+C4xYLr1y5oxiCaSAFlgMGwbW5ZtA17+ovV/GE4d7E9boCdtphWdeiZ6A1baQqZWlVfxtsvJbwF+AIQDv5a8mC9tmWRBjCYZQd+IIzrm1BGL9RU0dSQVSRfjUWqoUbOQmwPxm2erheOiHwClsmbsA3KUfDs06y0ajFXMRVlOfxnqhOLQIg/1cTcHmhzasWlN2KGvjwjhdMBGIbVytVfxwRAEIK+VuezeAKSTXrp/JX0Eff6cD4/rrrdmMk4K5Y2TbwfYjKRe0zJP+WTuOTbUWLoGAwCYqdSLlOh3tTTSJD/akGv063MRQtQrgIuEmWbFoeY63w7KEMdYcbIomS0c82gsPXRabPdkd/CwahsYsFjulpYF9qzZZAt2puMWO6XeNz8mO+Kkf1EAUELctEE2q/CLeDYNvSiW6+flId9D4GVqXj91J9QeVtgE9RoNRbjwJqAuMUTIUiKpNbnuqp8llT/XCP5HO9u9ONO3fb6Vpg50cSHUncXDxE5bqan4ZP/FviagNi8LfJsO7M2dgSPAap7jJ2AB8iISjqsXeFQmdIAgYHnw8FIV/ktA1PvzYk4JpOWvYK2os2Z1QD3UnaPGscEyEYEhA2m2n9ykKrdUJbXX19eyEcwOWs1mUSZZAgc4T9DnSZt2vt4ponSwcuHzJAz8N2OGgeWrBFWgWj/CpRSskX2JP1ESz2N+4TSvos60tGompFmNfNGPGzmCnmXsRlcxdVV4/Gg8g6bPgpHQlVHzE2eqFSYW5sitySawJNUmTz+OAUyB5KB6LwfZWw0gByizF/pYWmHEJG1WXsMHSAMZBszgT8Kd49vElz76xJjwjPTJU5DKSDuklmewpxX1w2bZAJCrKw5AEGcfumXTbFKCxp6zU91k7wGrAwmbj8Q9D//dALPVlNNCetCZTNuaEki1HUgmYWSu8qq5Ophx8MWHD7aIduac7mpy5u0/Zp4qvfc+IQLz8gB5C68viQpiJX9JmD1Mtvt4SBdnfsbBgJxd8Pm0o+Hw6ffd8QcGzhQPCqYOfavjTlDUWtmujAhrUcvRYM6JALHzmDPzjOHEK/kIBcZRBCXEuJlNfqQkVi++zfppIBIB0JukvzIjDeF9ray140XT0mM0B0/1FINRh1TAwkESKf1o0fkTOL70WswpwEUQ8Lihks52m4rEWeHAAcxABTua0xXbUdcwB1TtheXHtY9XVgRjgqiVz7bbFJiB3dHUnO+CbrRm4PWj86FELa/ksdgvGV7Acsx+1sBIR3rBynN6xRpFKEXNOL1m/iAXnprR3pGykgpPjlmPHisecaIMBF83e0UQbDOAYzpv4WXrGEtp8JRNyuhJisuyxzpZkouyU7I91njkDReScyB1Ms3kKa3Yip2yli3cKBP/X5J+PgsxhPWY9+j9BurAdq7Edpb9OXpj9AIyxlWg89O8tgVNH3Vq39LojkmoxrCGWgj0jlyQZ71QNGBGznZYcFJRzEK/4Ha4nEp5aN9SLaS+pJXrdfJYhgq5sgK68zjCP7mM1sU7c2+J/I0abt8f3kdhngXC7muTNYT8F+1/MdBBJLLaO7xwd1dVOyQWcaUvEgf1MxGNnAnC6RSOBM6cABBglbLQz8cCJ4ymQTMSehCmIhG22YE2LBQMFGJoMQ5MJFZiMeHcidQZoVHs8djwUSfWeScbip44D1516bxud0EY4kDhxvCsQDYTUM8FoPI5sSzIVVc+kTkWiyKHAx2SybFNiiydbCpGTiN37tjeJfiz5tbiaIwewJSnzocgnd7m+yVMoABZs8+pq026Hzb4PIHRmXmNcCUC+603HzmRWlnJPhvWH9PoaPzi1aq24nUcsTSQaL/SLsmzAUars5DCURWlafj6THxyEZ4wG9uKSuezDQSiLAvij32TZucH0pZnidjlkBbY8tFqmwBTwlBinE6Y/CMLZCZZDYTZKUmwxn2LRLj0Qi/a3cktGdka8WPTTtEy/wDL9cuBv2iL9gotUch3Eiv0tefQXXi9YFgZhat7SzHCfPSs3V9C0tei2EfiIr1KdINOCpPpfJdd8syv7yBLEt/FTRewjVWUMpALFvDK+FCyjmWPUeTBDoeZCjvHsPhU4NuV0AQdnYuAMdYxAwGRr3CCLhbjXeQg6g0JTKsYIo/0u+AuU+ObT748f/vSnL3444mgDeqlT2B6NwPY4UBrlKQICihyUXgvOjmaT/gc/ffvd519ge1EQsUu3GDW2qK3Nt9BGgQiJCxTohWYY/OrqQiGUhBDFtIAgu4mWWKNUfmCRMMNB0p4Ym4QDfrL2CUcIqy5atcni0Lx4Bc2IIQSioR/094CQPJRD+B6FOB6EXRaQcNNfKbsRvgogmsRfewJr/wBCICqh7LDZ6MdZAox6dYiSNn0aTe8ZQNmM9lW+MHz+OoyftZKt2k9HVyDVAcAdFSuePNn+PYiVWPooT9F+jcMHppuHpms3YFPLGnzuWg6E1bbkwQMJkEMC0b/gHxWwFtak6tQRNfCXKiXU01LldX0CP3rFj0RLVQP8PXgAjs4uBZA+qaZaqvALvqgNxaNxKPInd2Nd0OupchaUQ8VSQUlXwB3w+LGk0wzHwQO4nwIJM1xfxtsBrh4399kr/vZ4ZNu9HnrzHvhIe+Xxeu0et9fu9rjsLlsRrPXekpXqoUKj397os7scdV5bBUPUO4OO3HXQmcPnp4pO8whR3YsLguds4UolYCsqsBouGCL9S1o76q5KYbUdrJDP4fFWKbDvoy1V3Ymo9U+0jthXqTbbAcxE/IQqQQTwPC4A0YsgumFKxPda0Re89FXxsvAK8AK467UF4PmHF87iYrDI5mK86oXF6j0Fxeo9pmI4wF4ujsXo0SOHbizodZkKel3lCjaYW2wobNHZXnL2aDMCSn7TABikHAJEalDq3PhPI72o9wCiKPBvnVepa7DX1ymHYO3rGxS3z17vU9wue12jcshrr3MriFIKNfOzXL0/hRqCHr+nSluiP/lgQ3lCxWviLbO6Gnz1PrsPOnLb3X6lvsFe51O8HrvXLXuKAedSZcYEt98HiOqzI9K6HPXeIkyod2iQYT5lFVhsqIqKYZywP9Czpw73pEv07PWWwEG/9iocSHYEkI8CbHEAxA5PmakIRRKhqErUzOeDCSNy5vE7GpieObQ9QzA0NMA28MNuRRA8HpthDerDYZfqLoapvjRMHtSNm2bEV2f3NCiHfDDKesXXCONUGmC0fuUQ/AFM8PnsdR4FStW5DLigtqm+UJsBjnBj0OsrgQt1hLDG4boNw/XScHGatIZ9YX+wsE6DoY6o4dJqtLWpLn+5eZZEqsFXQKU89bsSKSTqNtM8+etpD/kbEXX8hDqNdbBtdkMdpLCAPu4GV2mkdRuQ1rBMsE0dvrIUMpUIxJLAiXe2VNHPKLKisIEbHdhBvCuA4h9OfUOVNokwZXX6JJtBLbt0TGu0CXDZa+uUw9Cs3QV/7PC7lh9+Vr6preOX8EI5LH7jVyPG1IXcvjZsMYVXQtrBUVsHY1XwXW0gFurA46kzEg5HAcK2eCyFdy4ApMeAIm11akMIyP63B5xYTSOHZxXilsszHVI7vxe24+ThQLtgO+r9BWyHz1sJ2+ENNRSzHT5vUUF3XdhbXxF/EvTU8baqhD85+QWIy4DOH5NFkVzD3ngNOGWIsXF4Pf9NvAYtnu09pMFfSBrcu5IGOZ+29x1yeG7UyUPX24D/Iq2tJ1oLxNTnxnPYS6fxofp6JChwwNXVK3X1dk+jceeEVE8oYNiwocaA31eK5r/34IVTH0j6v0JvHp9S70cy/6/eeiLzbrs+0AIC4fH4fQFfMfFqKH/i7gqF24PdI38CE+Rx45x4PDjmQ/BQV6fAB5gGKAVw6dMQbgt7gvUGsIKNjQ3e+lJHX+n+1Wg00pXkE6Wunreyu47OIBQq6EcvEsp6vc/GYL0/aOhTrWsMeH2V96mzZA14sh72w5zDec8/MGLIYfhgPlkbw20hn6HLtjagC22luzQekn4xJE+Do04ckvWVHZLGiQFaRa3U18lp8chp0SmwJ+QJ1BkxstHb4A2FP2wpPD7Zo1wKH57uBUtRgg/y/wE+yI1H1ft5M2TREbY6yaoUQuT2IDiAvLBpC1mzoEcNtnkqBMnlaNwFpP976u/l1N/L+a5Gw7soFio64dU6f31DJQe32+VxeYKVHtwA2eFALPxe3QL9eh+QYW/I2xgsAtLrKSwYqg+0+V2VjCZY3xjw+f97DnKxSh+kNnA1/l+1QWVqAzeIxcCxuP0gIwPb4lV8HjuIhg1eO0g8wMa4FT8Jzof8yAMqIJLDmQ1yETIwfpCFPFiqvkFp8KM64VADvII26vFf4P/qgfMBkRse6vz4UOemUkA86/2Kux5f4ZEPHTbiwd+AXTBEPxfiAu0LI6n1hup9noYP0ERAjzhkDw4UGCGf0gDynQuGgxyuAueNm2bBjSwaCHI+xePDB672s+koIEUBclZej+BxNfiI9L4HkkYc7yF3HTaPnQA3WEevsFno149sgpum/BBMC3BufuQoqJoZkEaf3esRar061x7BgKZh8g9xR7BE+C+vMIBT71I89bjOyKExHLBeqDeqV7iiGRIvKm389gackLq9TojXjywxMcteBXAQHhpYadVQj5gDH+BfKFVfOAEewCY3ILCPZqC+sn5NTBCcxoKZonMKmRIP/SDmwWtghHw+v5En9QUCvpCnzKn6PkUQqQOI3fAR10UsnN5ZXaCursFv6KwhHK5vK8EZEj16n2zirocz2486jcP1bnpCBHcjS1rfSM9e0ngchhl2Y6rCb+po8x9G8cSFxRA/6+kHouMuepBGl92Hy1ROf4Zj/CBBgnfmv/pIuMJFs+N6Kf8KCOJpUGAPexp3AcuHA4P/gRVHZynbh7Gv/kbU/xGueIhvJVypK8YVf1t9oK7BJEsQb1SsMkNabeyi0eXwaSqzRtmFW3ZRp3XhVX1+n5HJa1RD3rCvHJNnFB60UQDusfjgKcs6+gDF1WAJauvdG/sKIlcJBtbn/f8bB4v3ZLqWKnmi12L743wTiydAxmHnIYLX+SX3JPllQ5dq4KN1iQIu7/U6V/keYXOriY85TNTQowjm3WWY4e5Yu4pmAR+pWw8SSDtObn297JU71G12zRpItko+vQ9vxH/44tPD3xwpYafVKQxeuugeNdHpgB/SNEux2BydgS69dJewaQu2dMkydoBDXGcHgkddx2rgTY21K5BIql9G44GUFd66j9n+DJPl83htjlT8S7TJt3pszWdtjl/ikRj1U4LuxqO97fGY0gVFUsmWKksNQFZjkXNiqQFYQTrAN3KT0rtgWH9luhnY9YrCIo2vjHNKZs9iAr/4/C9flJg/VdoLtVR01a/iZf5Zmz1YaXH3MWkytj9w5sz+oMmODYYPReqOyV3VamEERfR0eeUlksdmadJKwXYXpfi+ADjPeldhKd4vsrVGL5Up0ZpEcUOLyIH5tQYt2p0xaXFJQqqHD8WrrYkVlpqAowdXsJcerAFHbwncwQIodVhqgqI0PViDZUvrOGJCGhMfU1ZTUoQh0lBB2CQdbPEIPEh8D7iqfTVtnkiYd08sXNniR9AgRO6tWLgVDZ56eHvBr1LjtDVZLLirhOHLZ/F4VA3ETLsMYQcQbaV2G62Bvt2wnL7fCo7DcnpCf1nuyvgaATJzXWeFX8bJI2hz5VacyjdwpMIE9ljdZJ1CrgM2fbR10tYmFWhXD0WT0jEIpryW3inRYLQWAwQgQWQ/BHiwyqaUgy0KZr5UWhWL8ms83qmGLUqT7iLSFYklv9IseEwLGQuLxe5UUwFhcfRvXx//5osfPz1K1orH0HZHmnwBJUmkvoViWNqRjJFdT9gRkwT078tkACscU5JHuoNkng5Fkt1B+fabANpKWffvp0Y6NdsggX/KARiMi6yHrNwEHwTSWUMaXXXxRFEj0S4YOmBFtItnid/ZaA5kt4e6Ey1WYcBDlk/C2giwk80y7dCbGm2RtknV1bpFkl4mHvsh1aJvGWkVy1/JLNam0zOczC8/PfTj8UPfHcbZbENLPsEXWezB9mRLoREsmzSRHSw3czwYDR+KQZfY1pF/++z4Z4c/PyJWprq6xEtprtha/luTS2/7e9wQ8pBA55fqatGlrRW2UrA7lYJzC+0GW6r4oUq6ZxKGAmrVQvkqJRxIBWo74Wct+vHhnqM+cdOlIqkoVOdgYhzeiYOJ/aNv0lKjJkM4fTGgbCJK9PkFxVIjoKixYAgrEbpXS3dHKbCz0+vp9ZEq6btpqHLAyaDCbkQqIo0kTc6lEnqgQISSrRalM/BLPAGE3mKrseI6w6t4rJbWWrwlLILXsEzaG8AZeAO4wm8IL3HUPCFdEfNckHtfSxX579FroIKfkFMfPfXikzZjpsmpOmjZB4dCe7K15Dhq4QsUqYE/OAHka4oA7auRy7yvpnTFcDylwWXwChSHSzNNEGy8Vgs7F4Ls0dUjvQv5QcggTQ6/v5lnAaCV/q5legUyhuDKKf3PW1NjXBWHzHTGpg1kn/YLzy1xBkjqRgv0WbwHKZwwGpfmhafJpE8Y8aGnkLajyd5VJwKCCB4/9XlCbgiTvV2r1UQMLKeO6w5r798kQMbb4xIjsN0qUVubd/aGrEU88JLLJPlJksK4SdzQNIunsK8t2NbWjHj/5KaSv7zOWdLYsy87uymSdBvd/nLbk5lXr2Vcx0v69mj6IOCRFy8HOW3HFzpYueGt9Ivp9BYGP+eQjuTwvzaNERwHFtJ3z5cAC3ctOg4YF7YIiQCuRDDeowEipqcxqLoCfoJjakzZ2byd3pzCiDjP71HWpXH0ved9JVc0RngWPKhg0sZbt9BLXQY/Y8vYf25c5xrlzWaNbXH8DhE6cf4FxrucvwCPmaGrOysjmaurOysXMxeH833D6bEr6TFM38SRJTmTLwZrmRjNjA46MVj2xDLHV8OQjpRqmAlk5tkdTBtEYfv/udEPtI8x17hPUIxjtD7V9W2gU9UsUctycz0tRoNjI0One4jESjB0Pa1Wq5Fx6NFPJ9Mr4Bhgrnpglpq4PkGnJlOaCS38lue1p76jxSqC6JzhNIxn0ANgaFVY88P/jk7c5aKdts4UYgq+7oh3J5LIFVmpnVZPfROyFMgjZNcewuliJY6MCJ1Vq+CUpR1Q3OGy2ZxQiQ6gx4AURKvwswXD2d6fTw9sZBcuwhbCgDDXHmAyvgtzblcHUj+KXNe3nlu8oyDmiPZrLB2AGxZkSyQchm9K+gW0865yxNdo60EKRoqh3QmBGJkAaRGpAWpB5VoRgyXFgxXYHaEtvG1gz2Q3Fy02HBMGojgQLNhufD3eXFVmT2n02ypwUAoZHnGKmVsLtgVdfl+zpgZqanQwUcn3TWfXJzhZhrYdZZNCJPj9wmWFIDWdfnKGJmnn86hym5vpgWWKVMs5RcVUYaMaVtXQT+C+JcytFsICWYi+iK5hualnXF4+//65Oc+50TVosc4pYMxMhxr++H2CQh1Tkrs7gO+Yw4jizQq4iuZcI3GWGsR5nmlYaLMmrLp6P3YZCsS+jPbiQ4Ev+a4+AKxLA76GI9UUrnmj2qhC/79fv01hYeZFSFqOmuvM37sJu0EEo+IkEdmtTfiCQeEo2VVm9h08pjfWKNvgpfTqFYxZcn2eAyNlZ9fTr+ZEGBwxnzoiFR7NBXw6HM3Crb/1ww+3j3GINVUA6cdlIv7buIZK1iCQTLXF2y0lt7kgGvo2d7u6ZEQI4iTqBScxOqBknt/n4M+Z6+fQCXfwUm74FSargGP1RX9+up/SW61l5p9kbjzgXJy8RLCfsldms9fp39lNDketR+fZM+tDDy1V7qqDRbGfgaSkt3RpxkgERdqBO09hvnNbU5jj9s4FjhojmR2bzcTeCvUBRzrAM1u2hwysSajT5/wYnm3lvhm8TNg7G9pFvxruQErdcDbKN+ajP6gd/UHdxUeEYRBePug+g6caB3XBCCr79Z6E9C5q2IwPgmGnkBeRZNfXne30Tq/bqv9Gnr1Jn4tWIy9vUHVgOz+i9FTQjr4oGGaRCDb80FuP2Uq3Hits/CvSaZQGEcZVupUO+qC1A7h0iMK/6KMGCMkP7LtDxz89/PWnR45qn0gBoz0ZdRrQ8ZcY8gJxRDRZOijON+hj/CmB+SVxW7v6+hWUthbFLLn2Ln/tjQgUYBeD0Zdf6IlOcU8YnECDk1FBhulQ9iMY8bY2OS0dgeS3KRgl19LnBqrBJzizvkWZE97p3yTvhwE/vsXuUJbvonI/RjrV3WG36cBS3f0a2NwjAwO/kd5p0UZ49ujRQkqq4o8UfgQrMlgSyGAgqcIo/i1Biivj2rereCR/Ta6JSX109o8Lhc1ACaIaHFbjqEs7iOJXLv0+J1FZUltz2J5248ARBsOjBsxngVhMTegivInqCWClaksEyYp+GSR2P2SV35PRSEi1uqWC4IxFznz0ywAGndJGCrtNA7ANPsEEAhpDoUPQo0Yq2mjGSn4QzbKCs2SzkRARGkFl+B0cJOrhYJQ+AINo/gjEg2iQVeBjK0Z4HJ0F6WMeTjxRnogIqn5NtE1GSCigabJFUq7QN20ARiIoX0ZPYsNGkkU61YJSHdwoOSSLaUjFw5+lYl8xWaTB7MOaFZ2vUBc4VzmDrRY4l2EP18ZSpETSj14kGql4O12M6KWReDRZEBWL9Iwc3R0khvTahezcXHpgBfNEzC4h109hQTMzGzC1pIPSGjQuH0pkaxegnvL74G8Y0i3T12+xNYnZ5Gf6ZKkx1eJKQhDRDvl9sA7aZv6A2fkWtZE8MULBps8NlNLmBcuFA71QiGlDuYmB0TtRiKU5QdHj0RBGulufyS3ez1+fyMDwhiaYWiruxiZKge3yNnkbFWPwfGBktAnEniXCQps0Nb/P9JEzvoV/KNCr/IRFLeY5Mh6RQTrEj6QSe9lfprNd4wSwXe1BtA6neFHbxp0oqnyFtxZm6lRKHA/SZ8OK4B1MbaSzHdlFfguN1MZAWpVKXW18+uQhn0h7XUqR+ipjbaBTWBlJmek9QCsbRXpkrtSdiGofmUgedR0raDfIzQaFitlyAABXkonQbhWNlZRANFU0LCqaUNvUREJNdMWBMPfivVutfFWliJBJMIuBdnyOx/BNS9Up4D7jp/hE+T4SOxSOVVcXv7OmOiJJNH+BiU+gCQlpgIIt9B6D932aSiUiQXQT/6tFgPxXCwi3f7XAH3Ff9VfLGXwouGJsJgyJtVBLXYGEGkuR03ekzdoWlGcQ3372tMCbZEekLWW1NVP5ZJme7VCQTiXuU5aGWY71YMvBmO10MFayulhHaCPWY2vepVDJfs6eleYc2AXdTIVboBHDwOBJiwiJ+nKhDQylWkJhc/hJaNUhkR6eu6AHqpGyhVIicqGIHdjyVwtGD/yrBQAgtBKHBOKXMfittoVwy6BoNT2m5N5O8A2PVAGUukPAOu2JQNgcfVT7RCSPjLsT8Vj7wWLshLblJ8OBUiowb2nxWsiw2lObNxQqDqpIBj1ul93RaCOBdnxYSb/qB7rKp4Sm49CIQOUANKgBv+rT5XvVD/J9IQBuNH61e+vtDr+fIdA4CqN+xVZTsmMxbRpH0WrBvJcXBvg6ztKk80M0n9jcLs3ofIaheFG2EG0FgdGQNQW51tRApW6F9NvSSCpCuu6jR/XIgXYLpy60ut02ihmViAe7o/Bay6Nm9fKHzgjSk+PRwAkVPmuJOa11/NkQ7gcbxRP0TXb8Ijbt4RLGIEDYwfpSZn4oPXE/ffuOLJKMRE+qCTZ+40444q/8LoMYwTct06dVAB5Uo1GKU4QfZQpR+VELjYStGvKCyu+pSFhFWop1ZZpR+U0Le4R1555k17bTUwvZp7PyuyFEEpbYms39NgIjN/ROuqDjqYSK495ZuYqJUx7czNy+JAto8ZbgO2Yz+u0FNrD2nL7LQBikG/gsQKet4V7aqKDQVRb7ShMGKCTOspK0hu4etZC/8m45+6h/Z+2R1VJj7gY4uvu/2UgXq1OjSpi3YDCFt8v7DdsHeYwC/g1gbamijfkb5ogD9kjniPZpoJiua3SNzJ4A0eCorjZqVUCmQ8VOeeDQLsl0kS82JckXxDRgAeSX5YeYia9rNtzY7mXuStkU6Eofw2W6mS6qvpDL59UJs+prbDTSxT95gh6XSyVieHWDEuyRIYE8cvTJ15TOJEV9BFTLzD/DfFzXbu+sXMRkqYR5pHade5Pb2nLXw9e6ugJjBxPm6QTOjBKhD0AJ4/yyCbGlJkRWjzrE+MZ9bLfVlFMkFVMFonsll++ko5AYidL9/5mLX8rSuPwK72UNp9x7r7yMOkRx6fWBiuVdrtSvP1Eyzx+wzr54ECTylADmvcpn/fiUvoCmxTMpcbVF0YyeLAXwgwSHKr1ad+Ea6lUTahcenVZneR360f8JYB+rgX+cdlSBVK5r32UadLO8UCAR/soUVqrMzsaCtLN1+U/SYzydyvCkyBWjLK5XQuMgXlcZVhvND5urBKkl5kfyqUWY1uYJme5JPIQPpdBYcLNKBQzYH2bXjHeChXe1kh8lF4MiWDvoyDC1pnH35rGH2kKuRp+8FBIBzutKDT+eUosuVYuhoysm0XbA3+hrcNHGuvSAroU5OeLAcnpyDPMRDj+Wd68lrj/VurAvoBbD0RVKvm9s7wVnvJ/AmX8B9Cg7vEpZOHcBBA0JiwBpB/6zFCT6acHy3fFkoKUg4qEMpSai24kjBQrKK3BrBcMRhNhAxTySij2mi26Y6cUhPgtNV+/YDx8t/0BVm76owhbYCgeORkoKjmd5JwLn7aHeUFT9kYLn6+aydCtOgbtRSzWxTMfx7Fru/CYb0YhLTb1wIBo1FGWrG1lUb+Fmf3axT7wWmqtfuju7vmMPhDL2ttpJHe+icI0nA9Fu1WgliCJpeSNUtjakkNGShhylum01lmOKyWbwgJO7MB/bemz3XronK4j5IoJDo5JSZ5tqI52BdrUJ/UhRuYZ9aEVRIQ2tWozrgLEUD3VEuozNt8JX5KQMgRcN8brxcymKii1pR6NuaeghjBIZkikfMl4Tz21lFu6kNyZQl/l0JrMywPmH0y9eZtefpCfHRfrKcTxKDYlHioCioNa7Q6QdfgmMZS0uhqfuKJwpOTc2LBNDn1vNPL+fHxzLLV0xwqT3vbdO0FyEDFgeGFvbWXnucDjkfpHGw5HkF9EwJwcQd/b7tTt73b9mvzHCj6iJfuPdQaiaLIxraY5DGe3VYwf3Ok6Ym5dvZOOayddxzBwhZLySoweoktqiG5JaiBQTxvNAyylBb9xdPQq6PKhhRXi0Ntjd6Hzt8nOYiYITRRyo+xSlQskkysJUkYFoKfGJrDTo++6yCol/kwqLzIzGBjlkr6Bpq14eJoORi9G2xer32/5Ax8XxospDsAfblTItI3cELf+pUVXVNj92IK1bjEYsVrenaEiS6eVDkLAcEVHfLXQ/Uw4r4bAy7A4zdTfshg+bOdwx5SfNUoPfWeSGX6lycpl+cNL1X+kj28SuBf1hVCbKDC64i4ysJke4FQK/bHsXu3q6E0kQ96xtdfgp5roM65yKt0tROhoIqtGDByKxru6UmMBQhxo6QWIfTwhdBibIU7CKZ1B3HUQLfSyuH5AKm/8ccHLLe+uEXOeMndCLEp2geerykqETq7XAg/HMGbPvqPFZI8GtAjapb0lf3EKhlMzzMAUzWUFmZray99fQWu7cKhpFba1SmkES279FRwqzWgtPxtuDIgOX2QvD6E1BF3rvnxLSeugTgiqqUtNBIGjTwfaYhTNSOFgxLsre4HanAfKxp5gG+cal/JXBSmADJDPChi5DJWDj9iRsZhB2Nl5kF6+lF2fy/VM76zO5N6vp7af5x88yY3d3VmfYNrOqIuwEaU+AIgMSlwAl/3gbGi+YpsrJBxILjUoEo7UhZH9JnSDRh65qmUlNL11Irz3EHHHM+w5dyKKIMcRG5uJql+zMARPQ4Ff441ASOmJ2NYptpBU+oBXFRrtApHRu3Eir9jK8AhuA9kDUOLb88Bu8LWIg/Up64zZfrxjv/TMLT9KrA5iibfUd7BehTFi8jmqhla30yM30rfH8uYcVD+zD1Y3jw4ofd5u4+ynSNO7iMoMcYXeQiOoB5v4LP6PcUSXjHxneSCwAFO67xcOGiQCCgkn5QAh7eQ5QA2gDrpeUXUh4pF7MgiclWqiFNyG1KRY/lQh0NcdPqom2aPxUU0ckHFZjzeTXr73kYAyRJHBdPexY2VQPbJxQ0r3Pq8KSmX/CEFvKStYFs3CyYA7gmfToQhwpqGWpkS6XeNIa69F7DSVqayOxk7VJYEXQqxM4DS0qQ5MelMFSA/s81VNj6eqx8+9e/G1TyEeTP9PPGhSWaoT8JR27pJRUXa3JVSht4118wRDhlRlWekGX8O+5cheX+loH0LdTeNuQAvtkUV/wqko5GVFPgcjdUuVSXApm6hYO/V0JNakmTqqfJrsAU35ANYLwrQVU0pxyjUwJvCy7cuikihXJWbWE51eZar+GUtGqyknKrwaSglfOLVXoyyTPHqKCQA5/H36A/rT/+5qRIpbyvIHT8p8bF/dO2YrBAJ5CN9TZeJx+MYFNj32MphNJvWnMqb65mHt0IffoMpGkpZI3HgUG9zL1WGuZlQudoB09Scqrobmdzflc30B64iryKSSPp5df4QxOLols38iFEDMjstySm0luaR3rvNrK3lnMzm5hku2l6fSNSWJcRtMXxnLbN6GiF5YAXuXvzuT7+tKDa5R9+fqBYELQKuPWQNBqTwaikpEVY4HzCKiL0UUL2Z+V8wyB0vOJXen9RAGBupju8GYhLbI550Ykhv4V/wP2Slc8kbIKj8KTXS2dBTYUnL+TiROmtEu171KE6JBwdt9/sotyRLVrgRO03gNdXdHeI1hWdpxoOdmFdjCf4SkEx9mhKEaY+wHat9rsp1oSDqLGZ87U+Vz2Dnhkh84zZzwujzBSjsT+o+VU7ak/S7Jlhzc/tXTUdmhvmvcRxWth93bY5i675umO1e30GbURRA3LlfuJyvViORicsCNJqqnvE/EuNZHqtVoE/bXYrW6nwZe+pCu9qRU9eo7lwwi1hVsjjMf0p9BRezsWEm72GgwHW5BiaNcMXZ8nAu0tIlPfN3AehsVDsqfFZU/2wj9x/BXHX0DyQh2fyx9HWtyGle2CVQV0CvXYQyBccrOUCMXYajO0GupphmZDvc3QLo2vGdqmwTUb0JRqydYIqahJUyiOMDZWm+yxh7G92mQvYx93WF3NvnOBYNIa7rEd9J05oz/3wrPNJiAjKLEmP1MiF0CWeE9NuKeZESLeWxPubTYib7MpJWzXF7EwA2tPtadKAWyYZzOUBqpVXQ2Vq6v3w7+c7DWZsup2THiAWGxlPyPnYLFVsKlEqIWeFmBoemoTDnTxruUN4LSK7abtHNuf4RzVsVYGDejqxdq9UBvjRfKuwMq8OXerrRO2FstpIIFNVTH11PFkVzxVZVdiTVXoFsNsnl3pAT6mC6NvKL34qxd/RZuYMQDRDFmhs0I90nVyF9okiSsbgXWdtHWddCD7d4jTwrboMAm3li4HsNYFmYQ74yAacS5hYyAaaFB18MEEoqIL/dccsBFg7ndbwl3KiHUU20mFErh0/2GXv36ysXayLIxoIGeGkffSBzTV3VXQEKJ5iXbscjzvazCqBkzASULB+6Js3VS8O9SRTFE6U1MUIJp9+qomq6u1n+IWCBYEQ8QYuzBteUHOiCx09AIK6o1hdjwxzFr9pfuYYexFJX8qVfInEA/coqsjLfqBpFk77g6/+6MhFMyDRKniMZYcDp0RZ+2nMS9c5KRKqWh3X6Ji1KtghaqreR0OumTxUCAWUqOBIBAQ1QHMO/b0udoW6I5q5CsW/q9fNgaLSBYtWovhRNc4hDqH115j5eX9szUWdnItmylEkB41DNs5ACewy0PHDLfrbuYTxyVOGxccLqazRscWwmXDPJZGGlxssecrX+tKpt6ED7SjdkcIFU34CvFhvwbAmTOF0B/w2CSTISHqCMTa1fCP+njNb0RFOO53axdpMxBVQb9MDZinptw3I43bV3bQpzpUNVow4nIo3BbAY6pFdYTVaCrw0wFXq9vhaXI5/PUVoZws8mdu5yPjW4lVNrA7nClXuDfh6D5DJ8GiA9jREawNxsO9IDxQqSMhvOAT5VvFD4ApEY9Gf4x3KU2KS8sKBwW/+uz4j59+VhDhQbEC/6slUu9xnCAbLZHNt1lhP09R0xDh6VPM8Yu3i1r6dvI848y/lOWebGB+/Oaw0mI2s4ExoBBFURWoFQrAA0wPMGxaDBmLUlNUq0Mlo+9CwxWy9zb4xKRIT3jQ2L64ZBsG+d141YaXtMZbMOV/XzNdIdF9/9RVcxkM8HBtAKTczPDFzPxzo5y4m5AOkPboyhucAzxXBNzyka95568o6YHX+WvPC621SsxJCrhvmi1tcY3XUry2JW9ruC5WtBasOcUSw3sozefMooF5oqUKq2ANfH2QH1L4UCpMj+F9CdgRk7kJuVLQtTmDJYAAqOvogIf3NNYWB4b3vUuApWp1NYlp3jPT75Tc22UlvfoO518ptwBynEAQBNi2IhWAOFOBJX7fRm4m0ztRsrpa29YHFZdNNGDY0C3yu4l6tMVD3Um0FfkuBlDAmfm1DGsUCxfkktw1Vl+MHbtZnIqFTaLhya4vSw3ErNFQElgIi7biv+UEJoPDuBVqCD9xjmen4FlL1BQh19UGeiS9xJcsUim1ivbzz1oLduNLjLlcq1DIQcWJCkwbvCxRSVNU7NInS2Lcqfhd0Kv2Vu+219RtUTUbcwD7wvGQA9HBAYcGnPCHOmAPWDGTssygrsaS3Qn1UHeCUqmWMlmRHpnJ/4AxAOip5E/8A47fcFScv/BGCMwa7vDnr0FuS8Cet/KJbFfUk0g4yKFfHNJaDnp8ye+IalAYP6uZWSaH4gL2+ahpxx1DL1LRA/UFPTowVwKqfgLtARZmeHPAFwMXhQWLzn/l7D5q9isYTTAeP2HV7qilWobMaD6DCagUUs325hgr4RQrN/FxoS5YWJQI4L1cdvMQ4GTbI/xQQ4Mea2uWvebjWjkttQiwS0MnkjU1XMX0EoMqeXHI5reAY82KQeWC3vSGR20sytnC0QT3MBg4efSBBD/uEmgzAiCZ/Qctsm+LYSuaRxHdyyjQlkMbRvQjD4NVOABNtOQosG+LTWeEoaCbFo4ILa8h0T/BMbbFXBUeHQVJiA2JfYtNpfTAN00lTXvg1/H2BGzi4zDiQBRKIRytCI0W7kP0YYokopiDIIgQCM2moBPa28JNRyRxlxWOHtrTGsubeMNKRw99/LUWwWDLmbqiFWtpy1Y424Cx5XJlRx2Mhr+Do2gvA5feOtq4RRsfd+hkuhWnGCqi/ZLYLoGxiIgfwuYrvjeGCDvSTRfjyaCorAXbwQIUpoVTNytW6gHmCAsbolYYNgW1yQ1yeI6/fFjwkuPdSZUrf3B4EAmAZjXa/nVK7SQPytORcBOOhaJ4REIoCI3+ZkGFMr2NYcSzoZ2VdXSYId81dF23ow8fF+joDp45w0XjKfUsCP3xWCiQsuK8yN7QoR3hN8TZoBptmq0oiIlJLCEAK4hdmJKxOzm8ApQrCBYTSWGAT2nu18FlZGkcP0+hnM9ENPk1Z3s3hGShNuyiujb1SBu5AojEMh7O8bagS8Ql4W/lw5IcbwP+99tOXPmURDWabKB1PGtovyenmt1boGTMptsuIqhWBqu1OF5Ik4gWApWSuBSW3az2gu2BaG0EZriq5GU7f+5sPyWkJnrmC+ZyQQ7E+Go0ACsLccAoUS7IAY26bJQDWJRS4Q1wUaSlBRSRlhWGKAemiqZK/18OY3DqvzeKwSnb6VMVxDA49SEhDE5zXwVBBtDcBIMMVBntWAocMQlThWdTqb0CJ6QgB62GQCUYHoVdPdhNmCKlCK+UYt8prZ9fywQxKG/FQtUwZHlxKAOGHOFGAqG72BIR0KzGSlVKSosHw9Y3mXfs0UuUG1W1fVZAsDBwD9NZg19uQUA/gxm/sP9KDw3mBkWEQY5BgyZ6Sxu5oScFOpfy0Z+Px09iMC0QnWG3fBFVOwHRP+v9OmylCPrIACDk8ZNSxwLlbVhJD3mxT28ilFADKVW0AkxEhKphaWI1CpvkTzRpGIlUKyE/76Oauga0DM2lYK4lv3RITafBIZeIVVw4+JDPaoGlLyGqNOcdAjKmMyEcTZ0cX96vq9SgMGgsxTNqJwu1YuUwOxXpqjrIpjZs7INhB2aX0Obm6cX02GthhDywkH45wR4t2f6l7OJLNu3858acqLtyMXN1NTM6nL+8iMGQ5xcYbzSLxuz0rczQJLuHZkYHd9bv68Eey8HGKrUyk9+eiITJ2p8ZELORpoaQJZU2iGS8+sV3GSGUmIFP0C8z2m2CNW53GDQqiJXIuWlvjcx30Uuhg+P1Ya2KGcul4kYwz78i11Fp00fNB77G2kMjpWPGIUP+fTyRSgQiMHLgwwDFi4LHMdvWDXD82lmKexdnhoUi0nKH3bb3dmMt3xiyJtyafZcugQmhQjEo1b1rweD7GwPSy4WKRKtk9MMWAGiwNv/JaCmpoiDCZjJaCjjZlpjdvUnOZsQq0DsjDAbl1VmRaMY8+i7ikSsWKrsiujwJVT+6GC3nD9ouKUdinghbs/IHFQ6lZexf96Q7Mu+/4MeXqn/FLDC/llYeYefy3D3Z9XMlNwE/003Az3QT8PN7bwKw4Xg0fESEfmGTDhppgMkHroNiUF6ZLm8V/fZW+bOCGSBNt7daYjO9uXh3yiKUmeYWOVWPoT1nifYUoR3lEpi2Bu+Dzc2V064pZ1Hti/BUWJx1zz8XXZMIBDBMEBbhSYQXblkBMRxhK9it2qdmHR5p/fkrhm74Wb9m+bnENQuab4py+tXIz8V3HPq4St6sUHd2RdqLKrtew1CfXBiNRhW6Oym5t3AT/iUQ3avCXziaaPtMNvNxdxtpsUufnV9yh1HYWiWOzV1K63oRdOXQLgB/2ZvCi+uKO0DFCrXFOcOqZXh2REndQR5cWiEOOGrwu8JpJ4swA4n9heSFP0pLy1DYAuTmvt57GGFDP8bbPwRLUvF2E5ZgMx/9dDIMVPZRkjzrMAGatMjgyniRT3+bFIyUWu4Ywvh8e71Xiof16xio/tEHbkQH7KDcqDFMqs2k8mzVfsGoMR5q2dOX403vZdgyuKd+DEMbH/8gjhJnDE3vyhuLu4XuP8aIv5+p3gUOZqul+nO3ksRaU0FkrqPd7ykdrKxV4rE1pfjZ4iuMQ5HU3u58ZUQs4x0GNfJfcIkRioRdfItBPZS9xqC4e9o1BmkysKpgN5gwC3qsGCUCLPSHqW0hi089l7/UBXj3Ot/Gqf74hMQwdmy/3CRr8/sx+Pr2eHCPhKU9rs0CVP74uLY3JkAikcYGMBfAd1ItJVmXv3A0ofeHicdSxPbLxJKhBN2ZkM3XIcwEhS72fP9lB7jtAsfpr3SlBvEi9C0OCSo7RDQ5kDhc4g257f+gJu2YEUq+1PJLJYOokSm8yNMzXh49Zocy3wV/EaKIRKBWUXOPSTKMAk4YgBDqQu6hlYyETMGr6QMnpcBPwqoHHSlwJXDYeCv4bVgG0+NbIwyyhxWJpFMAJAsFBbj+RBEh7UTwtEuZoUvZx9u57cHcnWvp5WV0r9v6LTv3Ro+uhhG0JaA12M6lf/Sdyy0tZyYm0hdmORhdbukBKx8xy8r4Uvru+ez6hdzIOY6xnn+8zrG0MOJOX79wwJ4chbqZ8YXc9pziFAHGoTz8lo6/0I8ekU4mMKPkZS6KQ+dyYIZyGQT0oOKheB3oxP5qm/NEYc4lAFqWLJnr7G8fmOvsb61/c8Q4fZk58RTOkkzvJUl0iEEmBE3Ek8nvQngzY1qd3+feKrnlhcybixzfjhdnZ31cLML7c3TxKwYAAz8MrqUnLsFs5wcHs9ML/+gb5YBNKRflteJSY7j670YyN/t3VuYxJ9P1vuz6Dcyps/IQYyfJiLQUqt1oDPv3Zfw2t5V7sJ1ZWSLXy9H3IA0ntkoPLMDoKOuZBIeztCHWc+ozvB2kEemZs2TRU7DSPL+IhRcf7KzOpBevZ+ZvUd6o2fTi3dzQKmLn8L387H3F7VUwJsbQavbBAiAd4ywMGQF/1J+/tv7PjTloJTf4JP94i3PLOdP3n6Qn7kN76ZUL0FJ6YAwqY2DOoSd6E7ffQBOUn2olPb9GF96je0dp497kCFZCl71XDEBK0IpkINZUgAx7w4bdVhBf4f6jJ7GYub5ruTerH2UxedPubN/IjPZnhi6n7w+iLv/KLF8UAPVAYvJgMN+PPsCwLvk7a+mRbV6O3Nt3ueUlXlEolhl5m9va0tdlL9RmH8vjmB/6M+B3YYXsbCQJM1lkU2jkd4C/KKXkJ3cHg5YfzmntQJdaftT1SlWvoOMWY+wGS4F2VytMAeP+sDqyrCaonITYboDBBLyRnSr7QfJZJJ6KLFGp9gKD0naeBY7rY9GUCRzWh/IC6R5ZHEbFoNXTalN8HkNteq60NsaPsRSqMSqqiVFxNHWiDFtdsi5V228oViItltTHmecF+B4GTnJBZYDTNB7khbG7618ZJGVXHbGeJq8f1izSOUaGxqXcoZr3se1xKa8odniCiZLOMKQmUnaFlVyeSkG6v9C5CNm3/WXcmXR0Y0dnqWJE7+VdHJiUWjSpllnAeiur9RPV+kngOvR1QHF7cDqhAfyJAygwy2ZtWVIl+y/AWoMLB+JVSSNuBWayzgvi2L4CI26JFMAAa6qvzgouJA1za+xQn7rd+4H/jdz+V8Evkph7qRSOMW6dUIWSEwoGulTaQTRjZe70T8Zqo0IvgeecvNcspNKoFubr2eIhQ5fscqwUgWog7wAHGg/KNptMT3Zzh03mR+Vs8/8LfJLoWAH3AgA=';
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
ver: 72, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy,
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
if (old && old.getAttribute('data-v') === '7020') return;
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
['.eld-sc-cardbtn', 'display:inline-block;margin-left:4px;cursor:pointer;padding:0 4px;border-radius:3px;border:1px solid rgba(201,162,74,.5);background:rgba(30,24,15,.85);color:#f3d88e;font-size:9px;vertical-align:middle;']

];
function dualSel(s) {
return s.split(',').map(function (p) {
var c = p.trim(), alt = c.replace(/\.eld-(?!(?:pc-mode|skin-frost|skin-crimson|prose-on|vn-off|sp-folded|sp-mini|b-locked|hp-low|sp-qbar|sp-qbtn|sp-ctxbar|sp-ctxbtn|dlg|sys-line|dm-t-|tod-|vn-|live-tag|diff-|arr-|is-injured|is-fav-high|emo-|audit-|onboard-|wx-|sc-cardbtn)\b)/g, '.custom-eld-');
return alt === c ? c : (c + ',' + alt);
}).join(',');
}
var cssEl = doc.createElement('style');
cssEl.id = SID; cssEl.setAttribute('data-v', '7020');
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
var _ELD_NPC_FAC={"切莱丝特":"v","比安卡":"v","索蕾娅":"v","佩特拉":"v","缪琳":"v","洛蕾塔":"v","瓦妮莎":"v","珂赛特":"v","娜塔莎":"v","洛伦佐":"v","尼希尔":"m","蜜铃":"n","铃薇":"n","雪糯":"n","米霜":"n","青芽":"e","铃露":"e","空条馄饨":"d","莎拉":"m","娜娜":"d","小红":"d","艾拉丝":"d","艾莉希亚":"h","薇薇安":"h","蕾娜":"n","塞拉菲娜":"n","阿斯塔莉亚":"d","米娅":"d","卡琳娜":"d","莫甘娜":"m","贝阿朵莉丝":"m","莉莉姆":"m","赛西莉亚":"h","莫里斯":"h","莉莉安":"h","玛莎":"h","加雷斯":"h","菲奥娜":"h","露露":"h","卡蜜拉":"m","芙蕾雅":"m","丝缇娜":"m","巴尔萨泽":"m","希尔薇娅":"e","艾琳娜":"e","芙洛拉":"e","塞拉斯":"e","维多利亚":"d","巴克":"d","托比":"d","索林":"n","灰鼠":"n","克劳德":"n","露娜":"n","莉亚娜":"n","蕾欧娜":"n","巴顿":"n","奥菲莉亚":"h","伊莎贝拉":"h","莱拉":"h","可可":"n","芙兰卡":"n","艾薇琳":"h","奥萝拉":"e","诺薇娅":"n","夏洛特":"s","克洛伊":"h","塞壬娜":"s","帕芙":"s","萨菲拉":"m","希尔菲":"n","露蜜儿":"m","布蕾尔":"n","克蕾雅":"h","洛琳":"h","赛琳":"h","索菲亚":"h","诺拉":"h","绯莉娅":"d","莉薇娅":"d","雷娜塔":"d","塞薇拉":"m","瓦伦蒂娜":"m","梅菲丝":"m","芬里尔娅":"m","艾尔菲娜":"e","洛蕾莱":"s","掌柜白露":"n","绯夜":"n","希娅":"s","莉兹":"m","艾丝特尔":"d","爱茵莱斯特":"d","卡珊德拉":"h","格温多琳":"h","艾莉诺":"h","洛兰":"h","科莱特":"h","奥古斯都":"h","罗莎琳德":"n","温蒂":"n","蕾雯":"n","扎哈拉":"n","阿斯特丽德":"s","玛格达":"n","赫莲娜":"h","希尔达":"h","贝琳达":"h","玛琳娜":"s","阿黛尔":"h","瓦尔基娅":"m","西格莉德":"m","涅菲莉娅":"m","阿莱莎":"m","索兰雅":"d","瓦莱丽亚":"d","布伦希尔德":"d","赛蕾娜":"n","黛安娜":"h","塞西尔":"s","萝丝":"s","维拉":"n","瓦伦":"h","蕾蒂西亚":"m","芙蕾丝":"d","奥德里奇":"h","朱迪思":"h","克劳迪娅":"h","维奥莱特":"h","米拉贝尔":"h","米拉蕾娅":"s","维斯珀·暗潮":"m","巴博萨":"s","卡特琳娜":"s","潜渊老杰克":"s","卢克蕾齐娅":"m","老木匠汉克":"n","妮可拉":"m","希露":"h","菲尔":"e","露西娅":"h","奥蕾莉丝":"d","伊芙琳":"m","希尔芙":"e","塞莱斯蒂娅":"s","阿斯特拉":"n","米蕾娅":"h","贝拉":"h","修女艾玛":"h","梅琳":"n","琴音":"n","莉莉丝":"m","瑟琳娜":"m","维克托":"m","薇尔":"m","克拉拉":"h","老约翰":"s","霜翼":"d","莫瑞丝":"n","夜璃":"n","蕾拉妮":"n","蒂芙尼":"m","黛西":"m","布伦达":"n","雪绒":"n","风铃":"n","米露":"c","翠蔓":"n","赤璃":"m","希波吕忒":"n","米莉亚":"n","阿塔兰忒":"n","伊丽丝":"n","维蕾娜":"d","露米娜":"d","缇娅":"d","莓糖":"d","巴尔克":"d","绯晶":"d","珀光":"d","赤岩":"d","翠鳞":"m","汐雅":"m","糯糯":"m","玛格丽特":"h","克莱尔":"h","安洁":"h","佩妮":"h","叽咕":"n","洛蒂":"n","菲莉丝":"h","珊妮":"s","芷兰":"n","枫影":"n","露芽":"n","银枝":"n","粟米":"h","烈影":"h","白果":"h","小铛":"m","幽璃":"m","织月":"m","莹泡":"m","绯蕊":"n","晴羽":"n","沙琳":"n","星璃":"c","幽纱":"m","炽绒":"n","凛晶":"n","碎岩":"m","瑶瑶":"n","塞勒涅":"c","星岚":"c","璃月":"c","星遥":"c","绵朵":"c","绒雪":"c","诺克蒂娅":"d","菲雪":"d","伊瑟琳":"d","灵罗娃娃":"h","格温":"h","米莉":"h","雪莉":"d","烬翼":"d","卡洛琳":"s","玛拉基":"m","德拉科":"m","莫德":"m","艾玛":"h","白露":"n","汉克":"n","老杰克":"s","维斯珀":"m","泡芙":"s","小泡芙":"s","格雷":"n","艾斯特尔":"d","塞西莉亚":"h","赛勒涅":"c","赛壬娜":"s","赛拉菲娜":"n","赛拉斯":"e","赛西尔":"s","赛薇拉":"m","塞琳":"h","塞蕾娜":"n","希尔薇":"e","艾尔菲":"e","银枝婆婆":"n","阿瑶":"n","贝阿特丽丝":"m","维蕾娜·圣罗兰":"d","艾莉希亚·圣瓦伦丁":"h","奥蕾莉丝·蒂娜":"d","贝拉·冯·海因茨":"h","洛兰伯爵":"h","玛莎大婶":"h","大副老约翰":"s","珊瑚姬":"s","诺艾尔":"h","露丝卡":"d","薇奥拉":"e","汐琳":"s","瑟兰":"m","瑟莉丝":"d","法芙娜":"d","莫妮卡":"n","温妮":"h","格蕾塔":"s","艾米雅":"h","丝黛拉":"m","布兰琪":"h","奥莉薇亚":"e","伊索尔德":"h","凯瑟琳":"h","尤菲":"m","希尔瓦娜":"e","卡西娅":"m","海伦娜":"s","星汐":"c","阿丽亚":"c","维罗妮卡":"m","米洛拉":"s","艾尔莎":"n","伊莲娜":"n","绯雪圣礼使":"h","圣诞老人":"h","女圣诞老人":"h","莉薇":"e","塞拉菲尔":"c","奥蕾拉":"c","玛尔戈斯":"m","伊芙蕾":"m","克洛维斯":"m","维斯塔":"m","墨尔维斯":"m","卡拉":"m","阿撒托莉":"m","玛尔菲":"m","梅根":"h","花婆梅根":"h","麦饼摊阿婆":"h","鲍勃":"n","车夫鲍勃":"n","老车夫":"n","艾达":"h","卖花婆":"h","鹿裔卖花婆":"h","皮特":"h","鞋匠皮特":"h","老修鞋匠":"h","达伦":"h","码头工达伦":"h","里昂":"n","吟游诗人里昂":"n","阿杏":"s","渔娘阿杏":"s","老吉姆":"s","吉姆":"s","奥莉":"e","露西尔":"h","克里斯汀":"m"};topWin.__eldNpcFac=_ELD_NPC_FAC;
var _ELD_FAC_THEME={
h:{ic:'⚜️',lbl:'帝国/圣殿',ac:'#e6c065',bd:'#8a7243',fg:'#f5deb0',bg1:'#19130a',bg2:'#382a14'},
d:{ic:'🐉',lbl:'极北龙域',ac:'#ff9f5a',bd:'#a85420',fg:'#ffe0b2',bg1:'#1a0d06',bg2:'#42200c'},
m:{ic:'🩸',lbl:'永夜暗影',ac:'#eb6585',bd:'#8c2842',fg:'#ffd4e0',bg1:'#1a0910',bg2:'#3d1221'},
e:{ic:'🌿',lbl:'翡翠林海',ac:'#7ce0a0',bd:'#3c7d54',fg:'#d4fae2',bg1:'#091710',bg2:'#163825'},
s:{ic:'🌊',lbl:'碎星沧海',ac:'#6ec6ff',bd:'#3a7aa8',fg:'#d6efff',bg1:'#08141f',bg2:'#14314a'},
c:{ic:'✨',lbl:'星辉/天穹',ac:'#d2a8ff',bd:'#7652a8',fg:'#efe0ff',bg1:'#130d21',bg2:'#2d1d4a'},
v:{ic:'🪞',lbl:'镜海白城',ac:'#4dd0e1',bd:'#268091',fg:'#d6fbff',bg1:'#091820',bg2:'#123444'},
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
return bk||'红玫瑰与白荆棘_世界书_V7.0.2完整版';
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
out.push('<details class="eld-a-card eld-ac-retail"><summary class="eld-a-sum"><span>🏪 '+esc(nm)+'</span><span class="eld-a-sub">['+esc(ps[0].replace(/^门店[·•]/,''))+']</span></summary><div class="eld-a-body"><div class="eld-a-top"><div><strong class="eld-a-nm">'+esc(nm)+'</strong> <span class="eld-a-k">· '+esc(ps[0])+' · '+esc(ps[1])+'</span></div>'+(_rNetVal?'<span class="eld-a-rev">💰 周净 '+esc(_rNetVal)+'</span>':'')+'</div><div class="eld-a-bar"><span class="eld-a-bl">口碑</span><div class="eld-a-bt"><div class="eld-a-bf" style="width:'+Math.round(_rRepV*20)+'%;"></div></div><span class="eld-a-bn">★'+_rRepV.toFixed(1)+'/5.0</span></div><div class="eld-a-gd">'+ps.slice(2).map(function(x){return '<div class="eld-m-full">'+esc(x)+'</div>';}).join('')+'</div></div></details>');
}else if(kind==='est'&&ps.length>=7){
var cls='eld-ac-est',ic='🏰',mL='民心';
if(/魔威[：:]|魔仆[：:]|巢规[：:]|魔窟[：:]|魔巢/.test(mm[2])){cls='eld-ac-lair';ic='👹';mL='魔威';}
else if(/龙威[：:]|巢律[：:]/.test(mm[2])){cls='eld-ac-drg';ic='🐉';mL='龙威';}
else if(/采血领民[：:]|血律[：:]/.test(mm[2])){cls='eld-ac-bld';ic='🦇';mL='威望';}
else if(/雇员[：:]|商誉[：:]/.test(mm[2])){cls='eld-ac-shp';ic='⚖️';mL='商誉';}
else if(/泊位[：:]|港誉[：:]|港建[：:]/.test(mm[2])){cls='eld-ac-prt';ic='🌊';mL='港誉';}
else if(/船员[：:]|士气[：:]/.test(mm[2])){cls='eld-ac-sea';ic='⚓';mL='士气';}
else if(/自治法[：:]|自由自治领|化外领|自由王城/.test(mm[2])){ic='🏕️';}
var _morSeg=ps.find(function(x){return /^(?:民心|威望|商誉|龙威|魔威|士气|港誉)[：:]/.test(x);})||ps[3];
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
var _ELD_LOC_MATCH=[["ven_doge_plaza","ven_doge_plaza","维涅齐亚·圣星钟楼总督广场","圣星钟楼|白镜总督广场|白镜总督府|总督广场","v"],["ven_auction_house","ven_auction_house","维涅齐亚·星镜跨洋大拍卖行","星镜跨洋大拍卖行|星镜拍卖行|星镜金行","v"],["ven_opera_house","ven_opera_house","维涅齐亚·镜海假面大歌剧院","镜海假面大歌剧院|镜海歌剧院|假面大剧院|假面歌剧院","v"],["ven_glass_island","ven_glass_island","维涅齐亚·炽窑星琉璃工坊岛","炽窑星琉璃|星琉璃岛|炽窑工坊","v"],["ven_silver_harbor","ven_silver_harbor","维涅齐亚·银雾西港","银雾西港|维涅齐亚.*西港","v"],["ven_horizon_tower","ven_horizon_tower","维涅齐亚·望彼岸巨灯塔","望彼岸巨灯塔|望彼岸灯塔|东岸远征栈桥|远征栈桥","v"],["ven_shadow_alley","ven_shadow_alley","维涅齐亚·锈铃水巷暗市","锈铃水巷|沉潮暗阁|鸦面会|黑天鹅暗礁|黑天鹅号|黑天鹅夜船","v"],["ven_canal_villa","ven_canal_villa","维涅齐亚·运河水阁与水上商馆","运河水阁|水上商馆|水阁私产","v"],["ven_sunken_ruins","ven_sunken_ruins","维涅齐亚·潮汐沉城水底遗迹","潮汐沉城|白玉水底遗迹|沉城遗迹|沉没古水城|海月珊瑚环礁|海月浅湾","v"],["ven_grand_canal","ven_grand_canal","维涅齐亚·黄金拱桥大运河","黄金拱桥|维涅齐亚|镜海白城|镜海自由群岛|大运河","v"],["est_baron_west","est_baron_west","晨露领·白石男爵庄园","晨露领|白石男爵庄园|白石男爵堡","h"],["est_viscount_mid","est_viscount_mid","银溪南岸·子爵商道庄园","银溪南岸|子爵商道庄园|狮心子爵堡","h"],["est_count_inner","est_count_inner","紫薇晴坡·伯爵大庄园","紫薇晴坡|伯爵大庄园|紫薇晴坡伯爵堡","h"],["est_holy_grant","est_holy_grant","白百合圣赐庄园","白百合圣赐庄园|白百合圣辉堡","h"],["est_holydk_fort","est_holydk_fort","圣焰龙堡大领","圣焰龙堡","d"],["est_freehold","est_freehold","灰风自由自治领·灰风自由寨","灰风自由寨|灰风自由自治领|灰风自由领","n"],["est_drg_cliff","est_drg_cliff","霜焰悬崖栖巢","霜焰悬崖栖巢|霜焰栖巢","d"],["est_drg_keep","est_drg_keep","赤曜秘窟龙堡","赤曜秘窟龙堡|赤曜龙堡","d"],["est_blood_manor","est_blood_manor","绯雾暗夜庄园·绯雾血堡","绯雾暗夜庄园|绯雾血堡|绯雾庄园","m"],["est_shop_mid","est_shop_mid","金穗微风商行","金穗微风商行","n"],["est_guild_cross","est_guild_cross","鎏金驼铃商行","鎏金驼铃商行","n"],["est_ship_sloop","est_ship_sloop","“星帆号”单桅武装快船","星帆号","s"],["est_ship_brig","est_ship_brig","“破浪号”双桅武装商船","破浪号","s"],["dg_mossmine","dg_mossmine","一阶·苔石狼嗥古矿窟","苔石狼嗥古矿窟|苔石矿窟|荒草狼穴|废弃苔藓矿洞|灰岩狼穴","n"],["dg_sluice","dg_sluice","二阶·潮蚀沉钟旧水闸","潮蚀沉钟旧水闸|沉钟旧闸|沉船旧闸|断塔毒蛛地窟","s"],["dg_sunspire","dg_sunspire","三阶·炽沙日轮太阳碑廊","炽沙日轮太阳碑廊|灼沙太阳碑廊|太阳碑廊|炽沙碑廊","d"],["dg_frostlair","dg_frostlair","四阶·冰脊古龙眠寒窟","冰脊古龙眠寒窟|冰脊古代龙眠秘窟|古龙眠寒窟|冰脊寒窟","d"],["dg_starabyss","dg_starabyss","五阶·太古星辉裂隙深渊","太古星辉裂隙深渊|星辉裂隙深渊|深渊裂隙地窟","c"],["abyss_canyon","abyss_canyon","深渊峡谷 · 堕落龙渊","深渊峡谷|极北深渊裂谷|堕落龙渊|诺克蒂娅的龙巢","d"],["und_prison","und_prison","铁棘塔B1潮汐水牢","铁棘塔.*水牢|潮汐水牢|B1.*水牢","h"],["bld_broken_spear","bld_broken_spear","罗布尔·断矛酒馆","断矛酒馆|断矛酒肆|罗布尔酒馆","n"],["bld_silver_bell","bld_silver_bell","圣都·银铃旅店","银铃旅店|“银铃”旅店","h"],["bld_broken_anchor","bld_broken_anchor","潮风港·断锚水手酒馆","断锚水手酒馆|断锚酒馆","s"],["bld_bridge_inn","bld_bridge_inn","银溪渡·桥头旅店","桥头旅店","h"],["bld_shadow_lounge","bld_shadow_lounge","夜宴王都·星月暗影酒廊","星月暗影酒廊|暗影集市酒廊|暗影酒廊","m"],["bld_royal_palace","bld_royal_palace","圣都·圣辉皇宫与蔷薇御花园","圣辉皇宫|蔷薇御花园","h"],["bld_grand_cathedral","bld_grand_cathedral","圣都·大圣堂中枢与白百合禁区","大圣堂|白百合禁区|圣母寝殿|白荆棘圣殿","h"],["bld_guild_hq","bld_guild_hq","圣都·冒险者协会总署(星盘母殿)","冒险者协会总署|星盘母殿|圣都冒险者协会","h"],["bld_magic_academy","bld_magic_academy","圣都·皇家魔导学院与星象魔导塔","皇家魔导学院|星象魔导塔|魔导学院","h"],["bld_maid_manor","bld_maid_manor","圣都·白石专属女仆公馆","白石专属女仆公馆|白石女仆公馆|白石女仆协会总馆|女仆公馆","h"],["bld_dew_contract","bld_dew_contract","圣都·晨露自愿契约所","晨露自愿契约所|晨露契约所","h"],["bld_auction_hall","bld_auction_hall","圣都·鎏金穹顶大拍卖行","鎏金穹顶|大拍卖行|皇家商会总行|万国金秤大道","h"],["bld_ironthorn_prison","bld_ironthorn_prison","圣都·铁棘塔海崖重刑狱","铁棘塔","h"],["bld_gwen_shop","bld_gwen_shop","学者巷·莓霜针线屋","莓霜针线屋|甜心裁缝铺","h"],["bld_rusty_key","bld_rusty_key","罗布尔·锈钥匙地下黑市","锈钥匙|罗布尔黑市|地下黑市","n"],["bld_dwarf_forge","bld_dwarf_forge","黑炉街·索林矮人锻造坊","矮人锻造坊|铜须铁匠铺|黑炉街","n"],["bld_palemoon_keep","bld_palemoon_keep","血雾带·苍月孤堡","苍月孤堡","m"],["bld_elf_throne","bld_elf_throne","翡翠林海·精灵树冠王庭","树冠王庭|银叶王座|精灵王庭|精灵王宫","e"],["bld_obsidian_throne","bld_obsidian_throne","黑曜魔宫·绯月王座厅","绯月王座厅|黑曜魔宫(?!·夜宴王都)","m"],["bld_molten_hall","bld_molten_hall","赤焰王庭·熔金殿堂","熔金殿堂|龙眠黑曜宫|玫瑰露台","d"],["und_sewer","und_sewer","圣都旧城排水道·古墓","地下排水道|旧城排水道|旧城区排水道|圣都排水道|沉钟暗市|旧日地下墓穴","h"],["und_crack","und_crack","黑暗森林地裂暗道","地裂暗道|黑曜地裂","m"],["und_blood","und_blood","绯雾暗渠秘道","绯雾暗渠|苍月秘道","m"],["und_drow","und_drow","幽暗地渊·黑曜蕈城","黑曜蕈城|幽暗地渊|暗月渊都|主母议会殿","m"],["und_temple","und_temple","沉没星辉神殿地下裂隙","沉没星辉神殿|星辉裂隙深渊|星辉祭坛","c"],["bld_bell_tree","bld_bell_tree","绯铃花海 · 听风铃树","听风铃树|听风古树|听风铃","n"],["bld_honey_gallery","bld_honey_gallery","绯铃花海 · 晒蜜玻璃廊","晒蜜玻璃廊|原木风栅|晒蜜廊","n"],["bld_salt_pavilion","bld_salt_pavilion","绯铃花海 · 岩盐石桌花亭","岩盐石桌花亭|岩盐花亭|石桌花亭","n"],["bld_bell_village","bld_bell_village","绯铃花海 · 花藤角魔木屋群","花藤角魔木屋|悬铃风车廊|角魔木屋","n"],["bell_meadow","bell_meadow","绯铃花海 · 晨露牧风原","绯铃花海|晨露牧风原|绯铃角魔聚落","n"],["bld_mirror_ice","bld_mirror_ice","寒镜雪洼 · 寒镜蓝冰台","寒镜蓝冰台|蓝冰台|镜面冰台","n"],["bld_snow_brewery","bld_snow_brewery","寒镜雪洼 · 霜米冰窟酒坊","霜米冰窟酒坊|冰窟酒坊|雪兔酿酒坊","n"],["bld_frost_rice","bld_frost_rice","寒镜雪洼 · 冰泉雪米梯田","冰泉雪米梯田|雪米梯田|雪米田","n"],["bld_rabbit_igloo","bld_rabbit_igloo","寒镜雪洼 · 毛皮雪屋群","雪兔毛皮雪屋|冰崖雪屋|雪兔雪屋","n"],["snow_rabbit_hollow","snow_rabbit_hollow","寒镜雪洼 · 霜米冰窟","寒镜雪洼|霜米冰窟|雪兔洼","n"],["bld_oak_dewhall","bld_oak_dewhall","铃兰荫林 · 巨橡树心集露厅","巨橡树心集露厅|树心集露厅|集露厅","e"],["bld_lily_moss","bld_lily_moss","铃兰荫林 · 铃兰晨露苔台","铃兰晨露苔台|晨露苔台|铃兰苔台","e"],["bld_pinecone_granary","bld_pinecone_granary","铃兰荫林 · 树顶松果储粮屋","树顶松果储粮屋|松果储粮屋|松果屋","e"],["bld_fairy_spring","bld_fairy_spring","铃兰荫林 · 萤火聚灵泉","萤火晨露聚灵泉|聚灵泉|花苞藤亭","e"],["lily_fairy_glade","lily_fairy_glade","铃兰荫林 · 橡果微光谷","铃兰荫林|橡果微光谷|妖精微光谷","e"],["amber_post","amber_post","风语长原 · 琥珀商道驿站","琥珀商道驿站|古巨石阵|琥珀驿站|风蚀巨石阵","n"],["sunken_temple","sunken_temple","风语长原 · 沉没星辉神殿遗迹","沉没星辉神殿遗迹|星辉神殿遗迹|星辉遗迹","n"],["wheat_bridge","wheat_bridge","风语长原 · 麦穗岗与断桥村","麦穗岗|断桥村","h"],["ash_outpost","ash_outpost","风语长原 · 灰烬营与蚀月哨","灰烬营|蚀月哨","m"],["moonlight_altar","moonlight_altar","翡翠林海 · 月光祭坛与生命泉眼","月光祭坛|生命泉眼|精灵圣泉","e"],["sigh_outpost","sigh_outpost","翡翠林海 · 叹息古林巡逻哨所","叹息古林|叹息巡逻哨所|精灵巡逻哨所","e"],["glow_flower_valley","glow_flower_valley","翡翠高原 · 荧光花谷","荧光花谷|星露花亭|月华共鸣灵池","e"],["mist_deer_valley","mist_deer_valley","翡翠高原 · 雾隐鹿谷","雾隐鹿谷|百草雾屋|苔藓茸角工坊|灵泉暖浴池","e"],["hot_spring_drg","hot_spring_drg","极北龙域 · 炽泉栖谷","炽泉栖谷|龙翼温泉镇|巨龙熔泉","d"],["rotbone_hills","rotbone_hills","荒野 · 腐骨地穴与灰岩丘陵","腐骨地穴|灰岩丘陵营地|灰岩丘陵","m"],["harpy_cliff","harpy_cliff","魔境东缘 · 风啸云崖与羽冠悬巢","风啸云崖|羽冠悬巢","n"],["slime_cavern","slime_cavern","无垠大平原地下 · 虹光钟乳溶洞","虹光钟乳溶洞|凝胶秘沼","m"],["dream_abyss","dream_abyss","永夜魔境 · 裂梦迷渊","裂梦迷渊","m"],["purple_mist_valley","purple_mist_valley","永夜魔境 · 紫雾幻谷与魅影庄园","紫雾幻谷|魅影庄园|夜昙幻梦汤屋","m"],["bone_wastes","bone_wastes","永夜魔境 · 永眠骸骨荒原与冥府骨殿","永眠骸骨荒原|冥府骨殿|骸骨荒原","m"],["bld_dawn_plaza","bld_dawn_plaza","圣都 · 青铜钟楼与晨曦广场","晨曦广场|青铜钟楼|白荆棘圣像","h"],["bld_healing_house","bld_healing_house","圣都 · 圣都施疗院","圣都施疗院|白百合救济院|施疗院","h"],["bld_inquisition","bld_inquisition","圣都 · 异端审问庭驻所","异端审问庭驻所|审问庭驻所|抑魔黑曜地牢","h"],["bld_goldscale_hq","bld_goldscale_hq","圣都 · 万国金秤大道与皇家商会总行","万国金秤大道|皇家商会总行|金秤大道","h"],["bld_knight_arena","bld_knight_arena","圣都 · 圣银骑士团演武场","圣银骑士团演武场|圣银演武场|骑士团校场","h"],["bld_grand_theater","bld_grand_theater","圣都 · 圣火湾大剧场","圣火湾大剧场|圣火大剧场","h"],["bld_royal_library","bld_royal_library","圣都 · 皇家大图书馆","皇家大图书馆|绯红丝绒夜宴沙龙|白石执事行会","h"],["bld_sunken_market","bld_sunken_market","圣都 · 下城沉钟暗市","沉钟暗市","h"],["bld_iron_shackle","bld_iron_shackle","罗布尔 · 南门泥街与“铁枷”奴隶场","铁枷奴隶场|南门泥街|铁枷商会|奴隶场","n"],["bld_robul_guild","bld_robul_guild","罗布尔 · 冒险者协会大厅","罗布尔冒险者协会|罗布尔协会|边境协会大厅","n"],["bld_graystone_market","bld_graystone_market","罗布尔 · 灰石百族杂货市","灰石百族杂货市|灰石杂货市|百族杂货市","n"],["bld_goldwheat_inn","bld_goldwheat_inn","橡木开拓镇 · “金麦穗”酒馆与早市","金麦穗酒馆|金麦穗|橡木早市","h"],["bld_drg_forge","bld_drg_forge","龙脊王城 · 火山地热锻造坊","地热锻造坊|万翼栖廊|龙脊锻坊|鎏金宝窟鉴赏行","d"],["bld_shadow_alchemy","bld_shadow_alchemy","夜宴王都 · 暗影炼金工坊","暗影炼金工坊","m"],["bld_mirage_tower","bld_mirage_tower","绯砂绿洲 · 千帆沙港与赤狐幻蜃楼","赤狐幻蜃楼|幻蜃楼","n"],["bld_core_anvil","bld_core_anvil","铁砧堡 · 地心天砧大熔炉","地心天砧|大熔炉","n"],["bld_star_library","bld_star_library","阿卡迪亚 · 星辉大书库","星辉大书库|星辉秘塔书库","n"],["bld_gear_wheel","bld_gear_wheel","科洛诺斯 · 星轨巨轮工坊","星轨巨轮","n"],["bld_alchemy_spire","bld_alchemy_spire","奥蕾莉亚 · 琉璃炼金圣塔","琉璃炼金圣塔|琉璃圣塔","h"],["bld_velvet_loom","bld_velvet_loom","维尔薇特 · 银梭纺都华服圣殿","华服圣殿|银梭纺都华服圣殿","h"],["bld_azure_feast","bld_azure_feast","蔚蓝港 · 东海饕餮渔火大食街","饕餮渔火|东海大食街|蔚蓝食街","s"],["bld_star_sanctum","bld_star_sanctum","星陨悬庭 · 星母圣殿内殿与母池","星母圣殿内殿|星辉母池|星穹王座","c"],["wonder_cathedral","wonder_cathedral","奇观 · 白百合星辉大圣堂","白百合星辉大圣堂","h"],["wonder_council","wonder_council","奇观 · 万族议会穹顶","万族议会穹顶","n"],["wonder_lighthouse","wonder_lighthouse","奇观 · 太古海神灯塔","太古海神灯塔","s"],["wonder_dragonhall","wonder_dragonhall","奇观 · 赤曜星辰龙殿","赤曜星辰龙殿","d"],["wonder_goldtower","wonder_goldtower","奇观 · 金秤圣贸总塔","金秤圣贸总塔","h"],["wonder_starship","wonder_starship","奇观 · 太古星帆旗舰核心","太古星帆核心|太古星帆旗舰","s"],["wonder_bloodtemple","wonder_bloodtemple","奇观 · 永夜绯月圣殿","永夜绯月圣殿","m"],["est_npc_ironoak","est_npc_ironoak","铁橡男爵庄园（加雷斯领）","铁橡男爵庄园|铁橡石堡","h"],["est_npc_crystal","est_npc_crystal","琉璃泉伯爵庄园（艾薇琳领）","琉璃泉伯爵庄园|琉璃泉庄园","h"],["est_npc_goldwheat","est_npc_goldwheat","金穗白玉公爵堡领（格温多琳领）","金穗白玉公爵堡|金穗白玉堡","h"],["est_npc_blackreef","est_npc_blackreef","黑礁海崖侯爵庄园（卡珊德拉领）","黑礁海崖侯爵庄园|黑礁海崖庄园","h"],["est_npc_eveningwine","est_npc_eveningwine","月光晚风子爵庄园（艾莉诺领）","月光晚风子爵庄园|月光晚风庄园","h"],["est_npc_silverbridge","est_npc_silverbridge","银桥伯爵河谷堡（洛兰领）","银桥伯爵河谷堡|银桥河谷堡","h"],["est_npc_whitelaw","est_npc_whitelaw","白石天平庄园（奥古斯都领）","白石天平庄园","h"],["est_npc_blackthorn","est_npc_blackthorn","黑荆棘巡礼庄园（薇薇安领）","黑荆棘巡礼庄园|圣银黑荆棘小堡","h"],["est_npc_whitedew","est_npc_whitedew","白露百合圣庄（赛西莉亚领）","白露百合圣庄","h"],["est_npc_whitelion","est_npc_whitelion","白狮曙光堡庄（克蕾雅领）","白狮曙光堡庄|白狮曙光堡","h"],["est_npc_dawnwind","est_npc_dawnwind","晨风羽箭猎庄（洛琳领）","晨风羽箭猎庄","h"],["est_npc_moonpigeon","est_npc_moonpigeon","月影白鸽小筑（赛琳领）","月影白鸽小筑","h"],["est_npc_goldstar","est_npc_goldstar","曜金星辉庄园（索菲亚领）","曜金星辉庄园","h"],["est_npc_quietbell","est_npc_quietbell","静铃符文小庄（诺拉领）","静铃符文小庄","h"],["sky_halo","holy_cap","白荆棘天穹光环","白荆棘天穹光环|天穹光环","c"],["sky_rift","rift_lake","界隙高空时空裂缝","界隙高空|时空裂缝|时空裂隙|裂隙天瀑","c"],["sky_fall","sky_fall","悬空天瀑·虹环灵池","悬空天瀑|虹环灵池","c"],["sky_thermal","sky_thermal","龙域地热升流航道","地热升流|升流航道","c"],["sky_keep","cloud_keep","断云赤棘空堡(空坪)","断云赤棘空堡[^\\n]*空坪|断云空堡[^\\n]*空坪|空坪","c"],["sky_sat","sky_sat","七浮岩·云牧草甸","七浮岩|云牧草甸|云雾暖泉|星辉矿簇|太古禁殿","c"],["sea_fogreef","sea_fogreef","沉雾黑礁湾","沉雾黑礁湾|黑礁湾|雾锚暗坞","s"],["sea_wreck","sea_wreck","迷雾沉船坟场","迷雾沉船坟场|沉船坟场","s"],["sea_atoll","sea_atoll","星陨环礁","星陨环礁","s"],["sea_crimson","sea_crimson","赤礁自由港","赤礁自由港|碎礁黑港|碎礁深海沟|东海暗礁带","s"],["sea_brokenanchor","sea_brokenanchor","断锚流放岛","断锚流放岛|流放岛|黑旗议会|血潮角斗场","s"],["sea_tidewhisper","sea_tidewhisper","潮歌雾礁市","潮歌雾礁市|雾礁市|海渊浮市|潮汐暗拍亭","s"],["sea_sailbay","sea_sailbay","风帆荒湾（自由建港锚地）","风帆荒湾|风帆湾|荒湾木栈","n"],["sea_mermaid","sea_mermaid","海底人鱼宫殿","海底人鱼宫殿|人鱼宫殿|千丈光珊瑚塔","s"],["amber_wine","amber_wine","晚风谷·琥珀酿酒镇","琥珀酿酒镇|琥珀酿酒|晚风谷酿酒","h"],["whitedew_abbey","whitedew_abbey","白露溪·圣泉修道院镇","圣泉修道院镇|白露溪|圣泉修道院|白露百合","h"],["birch_farm","birch_farm","白桦农庄·溪谷伐木村","白桦农庄|溪谷伐木村|外围村落带","h"],["herb_village","herb_village","百草坡·药香村","百草坡|药香村","h"],["lily_valley","lily_valley","三叶草谷·铃兰村","三叶草谷|铃兰村","h"],["windmill_town","windmill_town","云絮原·风车牧羊镇","云絮原|风车牧羊镇|牧羊镇","h"],["coldpine","coldpine","寒松堡·矿冶镇","寒松堡|矿冶镇","h"],["mistpine","mistpine","雾松里·温泉驿镇","雾松里|温泉驿镇|雾松","h"],["starfall_mine","starfall_mine","落星矿镇·辉石谷","落星矿镇|辉石谷","h"],["sea_azure","azure_port","蔚蓝港·鲜鳞湾","蔚蓝港[·•]鲜鳞湾","h"],["freshscale","freshscale","鲜鳞湾·渔火村","鲜鳞湾|渔火村|白沙赶海村","h"],["seabuckthorn","seabuckthorn","沙棘驿·驼铃镇","沙棘驿|驼铃镇","h"],["holy_cap","holy_cap","圣都·圣辉城","圣都|圣辉城|圣城|白石之都|圣辉皇宫|蔷薇御花园|圣都皇宫|大圣堂|圣母寝殿|白百合禁区|白百合|圣银骑士团|白荆棘圣殿|圣都演武场|圣辉演武场|皇宫演武场|圣裔|内寝殿|晨曦广场|青铜钟楼|红瓦平民坊|钟声里|圣火港|圣火湾|晨露集市|晨露百货|金鸢尾|学者巷|常春藤|白石市政厅|高等法院|白石女仆公馆|白石专属女仆公馆|女仆公馆|白石执事行会|执事行会|晨露契约所|晨露自愿契约所|施疗院|救济院|收容所|慈幼|审问庭|督查院|巡查司|银铃旅店|白石工坊街|铁棘塔|金秤大道|皇家商会|铸币局|大拍卖行|皇家魔导|魔导学院|魔导塔|圣都大图书馆|皇家大图书馆|绯红丝绒|假面沙龙|官署|检控司|度支司|典仪院|审计署|白石天平|黑荆棘|月影白鸽|静铃符文|圣银蔷薇|圣枪白石|协会总署|星盘母殿|审判石碑|圣都内城|圣辉内城|圣都中城|圣辉中城|圣都下城|圣辉下城|圣都外环|圣辉外环","h"],["oak_town","oak_town","橡木开拓镇","橡木开拓镇|橡木|西境边防|橡木边防|金麦穗|老兵铁匠铺|铁橡男爵|铁橡庄园|铁橡堡|晨风羽箭|羽箭猎庄|青石镇边|晨露领|白石男爵堡|西境开拓带","h"],["root_market","root_market","树根集市·雾隐鹿谷","树根集市|雾隐鹿谷|灵泉林地|鹿谷|百草雾屋|灵泉暖浴池|浣纱溪|茸角工坊|苔藓茸角|古桦篝火坪|雾幕守望哨塔|静谧鹿角林|鹿角林|叹息古林|荧光花谷|星露花亭|月华共鸣","e"],["blood_castle","blood_castle","绯月古堡·紫雾幻谷","绯月古堡|苍月孤堡|绯雾血堡|绯雾庄园|绯雾暗夜庄园|紫雾幻谷|魅影庄园|裂梦迷渊|梦晶断崖|血雾带|夜昙梦雾|夜昙幻梦|夜昙汤屋|梦舞剧场|调香阁|紫晶温巢|血族古堡","m"],["bell_city","bell_city","晨钟城·晚风谷","晨钟城|金穗原|晚风谷|金穗庄园|金穗白玉|金穗堡|公爵堡|月光晚风|月光葡萄|紫薇晴坡|伯爵堡|内环腹地","h"],["centaur_plain","centaur_plain","苍风圣原","苍风圣原|奔雷古高原|万蹄风环都|风息圣泉|千矛竞速|鞍铠圣坊|琥珀商道|风语长原|无垠大平原|麦穗岗|断桥村|古巨石阵|虹光钟乳溶洞|凝胶秘沼|灰岩丘陵|灰岩营地","n"],["aurelia","aurelia","奥蕾莉亚","奥蕾莉亚|琉璃泉城|琉璃泉|百草谷|琉璃药香|药香女仆|炼金公会|炼金之都|琉璃庄园|琉璃堡|曜金星辉|曜金庄园","h"],["dark_palace","dark_palace","黑曜魔宫·夜宴王都","黑曜魔宫|夜宴王都|暗影集市|绯月王座厅|断剑禁塔|暗影炼金|深渊魔导|夜宴暗影斗技场|鬼火赌坊|魔境夜巷|魔王宫|魔族王都","m"],["frostiron","frostiron","霜铁要塞","霜铁要塞|北线长城|驯龙高塔|白狮曙光|霜铁镇北|龙骑停机坪|飞龙高塔|北境防线|霜铁","h"],["world_tree","world_tree","世界神树·翡翠林海","世界神树|翡翠林海|树冠王庭|银叶王座|月光祭坛|生命泉眼|精灵圣泉|翡翠高原|精灵王国|银蜜采花村|星露织风|古树回音","e"],["snake_valley","snake_valley","盘蛇温泉谷·骸骨荒原","盘蛇温泉谷|硫磺暖沼|暖沼|草药岩棚|黑曜哨崖|暖泉浅池|永眠骸骨荒原|骸骨荒原|冥府骨殿|乱葬岗|死灵禁区","m"],["star_well","star_well","星月古井驿（赤狐夜行水驿）","星月古井驿|星月古井|古井驿|沙海观星驿","n"],["redrock_lion","redrock_lion","红岩狮垒·烈阳石村","红岩狮垒|烈阳石村|狮裔部落","n"],["amber_salt","amber_salt","琥珀盐泉村（盐泉海陆聚落）","琥珀盐泉村|琥珀盐泉|盐泉村","n"],["bone_gorge","bone_gorge","枯骨沙峡·沙盗黑市营","枯骨沙峡|沙盗黑市营|沙盗黑市|流沙黑市","n"],["crimson_desert","crimson_desert","赤沙大荒漠·绯砂绿洲","赤沙大荒漠|鎏金沙海|绯砂绿洲|幻蜃楼|烈阳砺刃场|烈阳斗技场|千帆沙港|绯砂夜市","n"],["twilight_pass","twilight_pass","暮色峡谷·风啸云崖","暮色峡谷|魔狼营地|风啸云崖|羽冠悬巢|暖羽织巢|云海晒果|风铃空中邮站|暮色狼骨街|灰烬营|蚀月哨","m"],["sky_court","sky_court","星陨悬庭·星母圣殿","星陨悬庭|浮空列岛|浮空岛|星母圣殿|星辉白玉城|断云检戒台|云幕星障|观星书库|星茶露台|星辉母池","c"],["robul","robul","罗布尔","罗布尔|断矛|黑炉街|锈钥匙|铁枷|南门泥街|灰石百族杂货市|百族杂货市|金秤百族货栈|铜须铁匠铺","n"],["dragon_city","dragon_city","龙脊王城","龙脊王城|地热锻造坊|炽泉栖谷|万翼栖廊|巨龙熔泉|鎏金宝窟|宝窟鉴赏行|龙脊外市|龙翼温泉镇","d"],["silverfrost","silverfrost","银霜镇","银霜镇|凛冬圣脊|寒风孤崖|磐岩矿营|雪狐冰晶工坊|雪山温泉驿|磐岩热酒窟|寒带商镇|银霜","n"],["mirror_lake","mirror_lake","天镜圣湖·银溪渡","天镜圣湖|银溪渡|银溪|银波行旅|银桥伯爵|银桥河谷堡|银桥堡|桥头旅店","h"],["dark_forest","dark_forest","黑暗森林·蛛网宫","黑暗森林|蛛网巢穴|蛛网织命|腐骨地穴|菌灯夜茶|吊篮集市|银丝织造|千丝树冠|暗夜密林","m"],["red_court","red_court","赤焰王庭","赤焰王庭|熔金殿堂|龙眠黑曜宫|火山熔岩带|玫瑰露台|蒂娜皇室|雷炎熔岩裂谷|极北荒崖","d"],["chronos","chronos","科洛诺斯","科洛诺斯|齿轮重镇|辉石深层矿道|蘑菇烤窑|发条城|技师之都","n"],["velvet","velvet","维尔薇特","维尔薇特|银梭纺都|银梭礼仪|银梭大道|裁缝之都","h"],["snow_post","snow_post","雪线哨站","雪线哨站|黑曜堡垒|碎石谷|冻原霜火|霜焰悬崖栖巢|极北雪线南崖","d"],["frost_dome","frost_dome","霜花暖穹","霜花暖穹|极光玻璃村|幼龙托育苑|白龙酿酒花房|白龙家园","d"],["ice_canyon","ice_canyon","冰晶峡谷","冰晶峡谷|极光结界塔|冰晶矿脉|冰晶矿洞|白龙领|极夜冰雷秘谷","d"],["silveranchor","silveranchor","银锚湾","银锚湾|海务总署|百船坞|海风女仆分署|银锚船坞|远洋母港","h"],["rift_lake","rift_lake","界隙天坠湖","界隙天坠湖|天坠湖|无源星湖|裂穹之镜|悬空裂隙天瀑","c"],["arcadia","arcadia","阿卡迪亚","阿卡迪亚|星辉秘塔|附魔之都|铭文公会|星辉大书库","n"],["moonhook","moonhook","月钩岬","月钩岬|垂钓港镇|百竿栈桥|海盐鱼汤馆|海钓公会","h"],["warcry","warcry","战歌原野","战歌原野|霜蹄部落|断崖废堡|战歌角斗场|霜蹄","n"],["tidewind","tidewind","潮风港","潮风港|海鸥湾|潮风海风|断锚水手|靖波海湾","h"],["azure_port","azure_port","蔚蓝港","蔚蓝港|料理之都|美食家公会|美食公会|蔚蓝","h"],["cloud_keep","cloud_keep","断云赤棘空堡","断云赤棘空堡|断云空堡|赤棘空堡|裂云峰","h"],["starbay_main","starbay_main","碎星海湾·人鱼海域入口","碎星海湾|人鱼海域|星光浅湾|珊瑚浅湾","s"],["dragon_nest","dragon_nest","炽光龙巢","炽光龙巢|陨星孵育谷|龙巢暖崖|龙巢","d"],["whitestone","whitestone","白石关","白石关|扼喉要塞|入京关隘|帝国海关","h"],["thunder_step","thunder_step","雷鸣岩阶","雷鸣岩阶|暴风豪饮营|龙脊斗技坑","d"],["anvil","anvil","铁砧堡","铁砧堡|锻造之都|地心天砧|铁砧","n"],["dragon_cliff","dragon_cliff","陨龙圣崖","陨龙圣崖|龙语石碑林|太古龙语","d"],["sea_tidewind","tidewind","潮风港军港","潮风港|海鸥湾","h"],["sea_starbay","starbay_main","碎星海湾","碎星海湾","s"],["sea_anchor","silveranchor","银锚湾远洋母港","银锚湾","h"],["sea_moon","moonhook","月钩岬海钓浅海","月钩岬","h"]];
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
var _ELD_SHOP_LOC_BASES=[
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5a960ab1bdcb6423247672e070c66232a6a48a51/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5a960ab1bdcb6423247672e070c66232a6a48a51/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5a960ab1bdcb6423247672e070c66232a6a48a51/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-3/5a960ab1bdcb6423247672e070c66232a6a48a51/locations/'
];
var _ELD_SHOP_LOC_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["shop_smith", "shop_alch", "shop_cafe", "shop_lux", "shop_mount", "shop_pawn"]);
var _ELD_NIGHT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["amber_post", "ash_outpost", "bell_meadow", "bld_alchemy_spire", "bld_azure_feast", "bld_bell_tree", "bld_bell_village", "bld_core_anvil", "bld_dawn_plaza", "bld_drg_forge", "bld_fairy_spring", "bld_frost_rice", "bld_gear_wheel", "bld_goldscale_hq", "bld_goldwheat_inn", "bld_grand_theater", "bld_graystone_market", "bld_healing_house", "bld_honey_gallery", "bld_inquisition", "bld_iron_shackle", "bld_knight_arena", "bld_lily_moss", "bld_mirage_tower", "bld_mirror_ice", "bld_oak_dewhall", "bld_pinecone_granary", "bld_rabbit_igloo", "bld_robul_guild", "bld_royal_library", "bld_salt_pavilion", "bld_snow_brewery", "bld_star_library", "bld_star_sanctum", "bld_velvet_loom", "est_npc_blackreef", "est_npc_blackthorn", "est_npc_crystal", "est_npc_dawnwind", "est_npc_eveningwine", "est_npc_goldstar", "est_npc_goldwheat", "est_npc_ironoak", "est_npc_moonpigeon", "est_npc_quietbell", "est_npc_silverbridge", "est_npc_whitedew", "est_npc_whitelaw", "est_npc_whitelion", "glow_flower_valley", "harpy_cliff", "hot_spring_drg", "lily_fairy_glade", "mist_deer_valley", "moonlight_altar", "rotbone_hills", "sigh_outpost", "snow_rabbit_hollow", "sunken_temple", "wheat_bridge", "wonder_cathedral", "wonder_council", "wonder_dragonhall", "wonder_goldtower", "wonder_lighthouse", "wonder_starship","shop_smith", "shop_alch", "shop_cafe", "shop_lux", "shop_mount", "shop_pawn","star_well", "redrock_lion", "amber_salt", "bone_gorge", "est_baron_west", "est_viscount_mid", "est_count_inner", "est_holy_grant", "est_holydk_fort", "est_freehold", "est_drg_cliff", "est_drg_keep", "est_shop_mid", "est_guild_cross", "est_ship_sloop", "est_ship_brig","holy_cap","robul","oak_town","mirror_lake","bell_city","aurelia","arcadia","chronos","velvet","anvil","azure_port","freshscale","tidewind","moonhook","silveranchor","frostiron","silverfrost","dragon_city","crimson_desert","starbay_main","ice_canyon","frost_dome","dragon_nest","dragon_cliff","snow_post","thunder_step","red_court","cloud_keep","whitestone","amber_wine","whitedew_abbey","herb_village","lily_valley","windmill_town","seabuckthorn","coldpine","mistpine","starfall_mine","birch_farm","warcry","centaur_plain","rift_lake","world_tree","root_market","snake_valley","sky_court","sky_sat","sky_fall","sky_thermal","sea_crimson","sea_wreck","sea_atoll","sea_fogreef","sea_brokenanchor","sea_tidewhisper","sea_sailbay","bld_royal_palace","bld_grand_cathedral","bld_guild_hq","bld_magic_academy","bld_maid_manor","bld_dew_contract","bld_auction_hall","bld_ironthorn_prison","bld_gwen_shop","bld_silver_bell","bld_broken_spear","bld_dwarf_forge","bld_rusty_key","bld_broken_anchor","bld_bridge_inn","bld_obsidian_throne","bld_shadow_lounge","bld_palemoon_keep","bld_elf_throne","bld_molten_hall","ven_grand_canal","ven_doge_plaza","ven_auction_house","ven_opera_house","ven_glass_island","ven_silver_harbor","ven_horizon_tower","ven_shadow_alley","ven_canal_villa","ven_sunken_ruins"]);
var _ELD_PARENT_BLDS={"holy_cap":{"n":"圣都·圣辉城","f":"h","b":[["bld_royal_palace","👑","圣辉皇宫"],["bld_grand_cathedral","⛪","大圣堂中枢"],["bld_guild_hq","⚔️","协会总署"],["bld_magic_academy","🔮","魔导学院"],["bld_maid_manor","🫖","女仆公馆"],["bld_dew_contract","📜","晨露契约所"],["bld_auction_hall","⚖️","鎏金拍卖行"],["bld_ironthorn_prison","⛓️","铁棘塔"],["bld_gwen_shop","🍰","莓霜针线屋"],["bld_silver_bell","🔔","银铃旅店"],["est_holy_grant","✨","白百合圣赐庄园"],["bld_dawn_plaza","🔔","晨曦广场"],["bld_healing_house","🏥","圣都施疗院"],["bld_inquisition","⚖️","审问庭驻所"],["bld_goldscale_hq","💰","金秤大道总行"],["bld_knight_arena","🛡️","圣银演武场"],["bld_grand_theater","🎭","圣火湾大剧场"],["bld_royal_library","📚","皇家大图书馆"],["bld_sunken_market","🕳️","沉钟暗市"],["est_npc_blackthorn","🖤","黑荆棘巡礼庄园"],["est_npc_whitelaw","⚖️","白石天平庄园"],["est_npc_moonpigeon","🕊️","月影白鸽小筑"],["est_npc_quietbell","🎐","静铃符文小庄"],["est_npc_blackreef","🌊","黑礁海崖庄园"]]},"robul":{"n":"罗布尔","f":"n","b":[["bld_broken_spear","🍺","断矛酒馆"],["bld_dwarf_forge","⚒️","矮人锻造坊"],["bld_rusty_key","🗝️","锈钥匙黑市"],["est_freehold","🏕️","灰风自由寨"],["est_guild_cross","💰","鎏金驼铃商行"],["bld_iron_shackle","⛓️","铁枷奴隶场"],["bld_robul_guild","⚔️","罗布尔协会"],["bld_graystone_market","🧺","灰石百族杂货市"]]},"tidewind":{"n":"潮风港","f":"s","b":[["bld_broken_anchor","⚓","断锚酒馆"]]},"mirror_lake":{"n":"天镜圣湖·银溪渡","f":"h","b":[["bld_bridge_inn","🌉","桥头旅店"],["est_viscount_mid","🏰","银溪子爵庄园"],["est_shop_mid","⚖️","金穗微风商行"],["est_npc_silverbridge","🌉","银桥伯爵河谷堡"]]},"dark_palace":{"n":"黑曜魔宫·夜宴王都","f":"m","b":[["bld_obsidian_throne","👑","绯月王座厅"],["bld_shadow_lounge","🍸","暗影酒廊"],["bld_shadow_alchemy","🧪","暗影炼金坊"]]},"blood_castle":{"n":"绯月古堡·紫雾幻谷","f":"m","b":[["bld_palemoon_keep","🌙","苍月孤堡"],["est_blood_manor","🦇","绯雾暗夜血堡"]]},"world_tree":{"n":"世界神树·翡翠林海","f":"e","b":[["bld_elf_throne","🌿","树冠王庭"]]},"red_court":{"n":"赤焰王庭","f":"d","b":[["bld_molten_hall","🔥","熔金殿堂"]]},"oak_town":{"n":"橡木开拓镇","f":"h","b":[["est_baron_west","🏰","晨露男爵庄园"],["bld_goldwheat_inn","🍺","金麦穗酒馆"],["est_npc_ironoak","🛡️","铁橡男爵庄园"],["est_npc_dawnwind","🏹","晨风羽箭猎庄"]]},"bell_city":{"n":"晨钟城·晚风谷","f":"h","b":[["est_count_inner","👑","紫薇伯爵庄园"],["est_npc_goldwheat","👑","金穗白玉公爵堡"],["est_npc_eveningwine","🍇","月光晚风庄园"]]},"frostiron":{"n":"霜铁要塞","f":"h","b":[["est_holydk_fort","🐉","圣焰龙堡大领"],["est_npc_whitelion","🦁","白狮曙光堡庄"]]},"snow_post":{"n":"雪线哨站","f":"d","b":[["est_drg_cliff","🐉","霜焰悬崖栖巢"]]},"dragon_city":{"n":"龙脊王城","f":"d","b":[["est_drg_keep","🐉","赤曜秘窟龙堡"],["bld_drg_forge","🔥","地热锻造坊"]]},"silveranchor":{"n":"银锚湾","f":"s","b":[["est_ship_sloop","⚓","星帆号快船"],["est_ship_brig","⚓","破浪号商船"]]},"crimson_desert":{"n":"绯砂绿洲","f":"n","b":[["bld_mirage_tower","🏮","赤狐幻蜃楼"]]},"anvil":{"n":"铁砧堡","f":"n","b":[["bld_core_anvil","⚒️","地心天砧大熔炉"]]},"arcadia":{"n":"阿卡迪亚","f":"n","b":[["bld_star_library","✨","星辉大书库"]]},"chronos":{"n":"科洛诺斯","f":"n","b":[["bld_gear_wheel","⚙️","星轨巨轮工坊"]]},"aurelia":{"n":"奥蕾莉亚","f":"h","b":[["bld_alchemy_spire","🧪","琉璃炼金圣塔"],["est_npc_crystal","💎","琉璃泉庄园"],["est_npc_goldstar","🌟","曜金星辉庄园"]]},"velvet":{"n":"维尔薇特","f":"h","b":[["bld_velvet_loom","🧵","华服圣殿"]]},"azure_port":{"n":"蔚蓝港","f":"s","b":[["bld_azure_feast","🍢","饕餮渔火食街"]]},"sky_court":{"n":"星陨悬庭","f":"c","b":[["bld_star_sanctum","🌌","星母圣殿内殿"]]},"whitedew_abbey":{"n":"白露溪·修道院","f":"h","b":[["est_npc_whitedew","🤍","白露百合圣庄"]]},"bell_meadow":{"n":"绯铃花海 · 晨露牧风原","f":"n","b":[["bld_bell_tree","🔔","听风铃树"],["bld_honey_gallery","🍯","晒蜜玻璃廊"],["bld_salt_pavilion","🧂","岩盐石桌花亭"],["bld_bell_village","🏡","花藤角魔木屋"]]},"snow_rabbit_hollow":{"n":"寒镜雪洼 · 霜米冰窟","f":"n","b":[["bld_mirror_ice","🧊","寒镜蓝冰台"],["bld_snow_brewery","🍶","霜米冰窟酒坊"],["bld_frost_rice","🌾","冰泉雪米梯田"],["bld_rabbit_igloo","🏠","毛皮雪屋群"]]},"lily_fairy_glade":{"n":"铃兰荫林 · 橡果微光谷","f":"e","b":[["bld_oak_dewhall","🌳","巨橡树心集露厅"],["bld_lily_moss","🌼","铃兰晨露苔台"],["bld_pinecone_granary","🌰","树顶松果储粮屋"],["bld_fairy_spring","💧","萤火聚灵泉"]]},"ven_grand_canal":{"n":"镜海白城·维涅齐亚","f":"v","b":[["ven_doge_plaza","🏛️","圣星钟楼广场"],["ven_auction_house","⚖️","星镜大拍卖行"],["ven_opera_house","🎭","假面大歌剧院"],["ven_canal_villa","🌹","运河水阁私产"],["ven_shadow_alley","🕯️","锈铃水巷暗市"],["ven_glass_island","🔮","炽窑星琉璃岛"],["ven_silver_harbor","⚓","银雾西港"],["ven_horizon_tower","🗼","望彼岸巨灯塔"],["ven_sunken_ruins","🌊","潮汐沉城遗迹"]]}};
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
  var CUR_VER='7.0.2';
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

})();