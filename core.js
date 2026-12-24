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
var _ELD_HB_GZ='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';
var _ELD_ST_GZ='H4sIAJFbLWsC/9S9aXNjx5Eo+l2/Ar6+agAimthBEjSkkOW2pTuSpVBrPHODpjtALCREEOAAYC9DdASX5gLu+87m3ly6ubNJENwi5H+iwdk+aX7Cy6w6OwCSLXtevBe2mgfn1KnKzMqtMrPqhFtigVQkHjOEYsmWROiL8BfJpMnc+tSfMDz+6g8+YygafBhI+MOph8lUSzAShz8voiFjNTaIR4NfhH3BeKC8PpR6FA01hWKp37/4KmiCN83VkbCJNHjwgPzBNp+nUolIXUsqZDIG/Sn/w6dGs8/nM3oqHDajORFKtSRi8mtm+lYi1BR/GjKZyYBJGIWMF0iE/KmQOKTJSGEyV+Pz8kjQB+PT62SxMS3igLRJKvQ89UU8loKOfMZygm744bOEv9mi/mH4pLUu/vxhMvKfkVi9ty6eCIYSD+GO4TeRpuZ4IuWPpV6q27c+iwRTDV67zfZxdZP/+UP60+WwNT+H34n6SAyeNT83+FtS8eo6f6CxPhFviQW90Ugs5E88rE/4gxFEzV5pC4bqLb+1V9idtoDB9rHlt7Y6W5XNY8CuzdUUEq8dukrGo5Gg4beV/gqHyyk+eIj9tCS9bhi22R8MIvA4bnUYMH4Y9jdFoi+8fwrFASC/5X89jsfqUxHD4y/+lyUZSkTC1YF4NJ7w/jboCXiqAvQdoEDIa4fxqgk9GvzB+DOvzQADGOyV8E+ivs5vslnwf+Uet7m6BXp6mAxFQ4GUNxaPhaDPWMoP6Ef9L+ItKQOZOpl0DcHWcDSE/SYisUavrToYSTZDSy/erf6xJZmKhF88DNDp8iab/YHQw7pQ6lkoFKv2RyP1sYeRVKgp6Q3A41Ciut7f7PUoqMOEpVLxJnKLToL6jjyp5I6Kos6g0+WwyzCmUq0qSjglYj4LReobUsAa0aBEt7AzVBHwVEdDqRQSAaAl9C/H2WiCwSlT2KqBwRPhKNCxIRIMAibIkg/lm6FoNNKcjCSrnzUAcqSbEJASuUyG6bmObIGWRBIgaI5HCB208JTmGYUPf+uos4fsDh0bOVVs5MIZl1lJZAuCmpq3IrEG4KRUNfL1wwZKInu5ozoVbwk0PPQT1eNt8scizS1RP/5QUPLi06ehVjVULr/TYffL+ITDcvNkIBGPRgkZvHZCXXE0hbwPX3iJuMFU1TVGFAqL7yJSBCzyAr0HzNXgfxqBwUS21QLe7I89fCFzV4Ji1/xcBiocj6d0MyM1TsWbvRUKH+JPFRPiz9IciN0+rEvF1EpGN+PSLOEQmmn1qKb1TrWB8y3R2hZyBZxF57aAAXQM74Bbd8+3hFSxaXcGHeHi094USvlbNUqCkBuFw4v/EBXg0nBpFZU/vfzLXTZHgI9kZQkUUs2LSBeHjqpA00q7rQhVgV+DDo+sR6vq3J6AZqDyeGOr2LfYyBmocLqqtN07HC57hdRLVV3I5q9U1JG/LilToD4RCVbjPw9BDcId0BfwVktTLOlNhJrBZprcFns4YSZkcZYmQygJxGqp+8C+nUrfrtv7jvqftYpmEKAw2LTo2mxBW2URajr9wAbBO3SSfhxDsqUJhnrRqpMQFdfaCEdoGf0fMzzRCBIQTRsxehqAypMtzbo5r/A76hx1WiL4gQjBghcVbCRZqHPWOTXNHta1qpSKS2X+pN86JRP0JxtCQF5HCLRDZYGkiCPVhetslR6dIne5laHrAv5EsFXLt7awrarYRDodfpDn0hOJ7kRFAQtp5RiNDx0dtH3kYXNTawkdaBc7KyLDBZBV+D0OZ6VWZbrsAVtIUT4hT1WV3hfSewAauLzAS/66aCjYGkeNmHrhLXe6JYUdA63nj4IVCgXVIq3HhbgEhNEkFivgXzXtChSU3+4GHIrMBLEsRUgjouuvrLJ7XPdQ3wBzOTzXMXagyu9w+XWOhcNut6t0uSPgKEE/6BYFqRUdaInlKhDVD7bohRYiGEmEKDpUiRGtVdQw6Oy7Q2UqUOb1M6UhuxMEwF9cAOrsgVsEAMY1VN7LbiIMsM6J6igfdPnDzgot5e2gVMLaF6PxQKPClm6H6mm8ufUf974L7YCGfrGm1pLOs8rhkAVNBZ6/XuWGV6lIRxYjdxhsSooiE+MOuOocsrCHnAG7J3yb4x1p8qeSrSVUpt9TBfZerzK17xrQAxDbV/qDniq//nksLj0PgQKuUPwHWIDp1W2oqLoVvZDS3FYhcpt2ptwqeifA3P+D7KBTmQVjlfDcZBDizankna5e8aWd1mhUy8qprqoyrOnfEPXXgShJo0RiZO7IYCUYnLjIGg2gzM/9PfSCmbnDz3YUetmqtZdamgq5oYhOdnocFbAq0Orku1UPeuuFts3luM22gauoYVpg2TpbRWlJvJVpdasn9SCG5kRIcjHRLbQRN14tydCAMM9dtEaO0Xs9usiI2kA5bYUGSgYMqHkvhxr8aAP8J7G0sspFnirBSMWXKXct2Ip6QcXiAXThqFXOd7MIAlzenIhol3Pg7Npd1UVdBYUHSzsFkZgmvqZhpyCwU7G1g8vtrHQ4Sjs6IWfQ4w/dh1y6xYaaB4E9X/5WWpnGg35YR8aTEUKdcOQ5+NhKtLAa29vUN6KhcEp7hzocmluiUtPcU0ihvivxY8nbwacN6geirGh6/k8gdTD03OuwuypclU6bza6BRaE7ifp5LG6L01Je6TCrW6k1tvp+oT5VP9Vbl8IWsrsrBaIMGFzV0ur2gO0t7KuZRIMcnYyDM3prYFdRA/j8Hl6nPvQnzUIJCEhoWWpTrQPlHxxaE8/FUK5DH8+tdJtf1sWDLwg0zQGELaQBzVLw9BZCKtRzV+pmTm3p0Kypn0m+Pm3TFI+nGnCG4VEEWMqfDAXpYikRAtZN4CMw7JEm6OzrUH2kLhIFI1UaC21wFz2g0k1hlaYzyWrv3XXbu+D4Wm552Fz6IbEAevrcMhD6kKV7w/BZiafKkl4f3ys9mg42p2ZdWql+M9kIKjOcAD7Q8vZ9UiF2e52jgqZC4JbdpUmFyCGVSn9lQJXBCHnC7upbx4epl61buALsz62tQVosJZ/LtLPc1gVZPWqMV8Dusod1iDjdbk/FXaADK2ojaHa/4vCLHTlgSeiRY5FVzrrKoOfObumaXt11nSMM/o9+sVkXqAiobLfnrq6BU26lTVG/wV7nJJ6rZuyqyoArVCmP7Q7XFU5dIBFpSsZjH85qQVsI+IuwWtDmsVUVZTV/pcvjlj2XUGUgEHTdBYGK2cIhVyhwV/tCdtO0KMVw+m4KWM7uslXZgjqE3FUOh9N2Jwp6pvMD/9p1XbmC9pDDr6y4qqDVPTouYDun0+6w6+EM2TyBSreK7WyFMl5AyALG07co7rIG7W7Ffbx1fGVC/LFYKKG4gIkQehdPQ2q77U82g1XG5XUk7rV7rFUaS+6pLPDpXarVhdZpKMxlqvxfYsYdtgqL3eOwVHgs5R6HWes4B2x+WIfpg1lqnwAj9WjmND6B220u7UcVEMMQaapv/SB/VfESMJCufyK+pH8Ur/sRqRqOgOOIxCrmj9Zh6OsuB1iJKWn8SkJc/aDaedK8oSID6hiFJfx1MD0tqZDo/Esev+zmywAQ3xb9Mbc2klVCc6US/hiscsEHSqH2IhNWafFYXJZyV6XZ4HJo71WBy041mzjxD0NP4dUkzdj/yrAP8TrBCZPjMioq/Gc83lSEChR9N4l7NmuLForm4aq0xCAo2W2WKkuFpbzCYy4lBnaHxV7htrjdlH1VirgqVK0LKhahx8vb7T6Veo2moIDZXSB9LovD5qKlEXf0Q2h0j24UFydwh+W7HbxKl6XCYalC3VBpvrufUuBpu5FpGwS+rC6dtFRLy605RhfJMWqa0zhhoSirYouFwghA1CeaW3Uee4lFiL3Ik8Igm7rYpjAA4alzVzo996r1CdurbGELjecqNAxWBSqq6opkgnQ6u6DiprR6Lgxs37cWRU3EInmfsC0Qrqi8D7KugLPSXmHBehN4yazzITX2h65KqQi7bBZizRxgghzIrrL11mWtSwWKleQ36blCG9gp1CqgMmyoViodxYqunAGnXfHcVXygh0u7eiTFKgY7rQJTKoLclbowk7swhl3IBnSoZ5HGyMPimVh/qbDYbdVimBqouk9QXRsiVWoewkFHnU0PnKFO5f46quy3LxZQUHVupcsTgrd0a56gQ16DBBzBYNhxZ7dFWBfc90pw4zRdB5wetzo8fpeTWQhwRSUsv2y6HBSu95SIKoBsu0fHRUAO1VU4K8PV2kIpe4WjUgOysRorJxtC/mC5v7kZDPMXDZFo0IRFkCA/H2F95Rfff/7HHx77aj5qbfQaw/FEfchoSXmNP8+N/ZIdNggTF0LbstHS+MxrpddpYbydGVi2Whri0Rdwc7ydW95kllfSwvUs/6qPG+pnlobSzPoCs3cCP4TOqzQ7N81cHXIdl0LPaJrvHxTWhpiFNWZoKQ1X7HEmLbweFMaX03zXiLCzlWYWDrj2t2mue4LryOAf5mgbxsYf7PIUDMMcH6S5zRluZwl/0KGZs1UZsro4TLnXyC3t5XM59uwd9MYenRtfWgiO/migIdT0gmD530ubOwYKGMVRAnJwn8l0SDgyGxv85DU/lMnn5m7DbKWNPZ7Mn79hp/qhh02mK8P3HfIHZ2lhYQGu2Lkpbvs8zb5uhydsdpuATCHnJgeEuVlmfZtZXGbPp9Ls9DKbG2FnlvAHv9YB7+XP+4XJhbTShpuf4ed7oB+gIA7CD2YQ7KNtdm0uLYE0lhXeDCM6wptZdnEU7l9xO6PQMTeS4cY60/IVczSf5i5O2NMu4WoE8JSpCC346wy3dczszQFNJCqGYoEGsIuUVxa2DMLsK2F3QmQUcg3TsctO9ciMMnPDDK7wNzu3E1G4GGXnF/jJXuQieMIu9MKsj7LL58J8N5PtgF5PmeFT5myDWezTklxDWAo2kJdbWP5V5IWnwuwW2/GOye2m+c0O+A3jMLlxfMLuDwIHs3s3IpJpwJfZv2RWJsSBgT3xxz+N3KlQoEGUy1mUS7avjcn2UnLTawmEgWXpan1TdXtvGn5Ic8FtjrIn8/x+jp3aTwsTvcLYBjMwi7RHCmsn5yjDHq1QqNLC1Q1/tZfme8+ZxddpcdwPx5EZHmUXV9jlFaanO3+xI+Poj4DmkuTyvYFfa+cuFymO9DrN9J4Ki9syGhcnzMEEP9XDZc7TXC6H8PLz89xVcTa6TfOQ7pVJWOgFThJmjoA38tlFfmFFgjEQjzeKEA5OGdipWW6kW5wFcp1mhrYk8PiJOX58kc3up9nsBOogkD+gLTszm+ZO3grz18z5BRHclTZUYtzFPkLJXQ8JawBf15jwpjvNtQO3H8iA0S6RuYAQb2fYw3UmNynDBsu0eJMI3fiIge/ZYXrnCXSxlmi0QGFr1JpGPDX8oaChpbdu2j+Em8ORZIMI59CagXndIYyN6+EEWghj28zROxUAwtGCcPyaPb9GLSBMzOEVe7WHc4ngrQ6haL4/w9u/QuRlqGVL0ZIShW7hjYHfzAjdY3oomcHh/CXqs03kq2UQHvizOE+EYH6moEdYRcH6RkR9eJ5Y2NVuMHgFs7QKrJR7xczvpmGqVP18VFtNzPYPXz36/smfP//mEZhuIzu7J7TNWZmeFZhdo8XIHV3zmX0r/BHGs/h7q41dyFipKsDfw4Nwy8oMH/H70/A7f7nM759YAXahfdoojvDo37978vv/+wQH8tW0NmHZpqXJ/9xbaQng6svSDGsN20sLeWJ3k0fgoeMzu/ZhpY08dNjoU0eV5qnbRh/b3eJzl/Y5fUofVdFH9pcAIoHxLx7Hk0f//sP3nz/54fPfS07Mj/GWRMwflQRhzMBm+vmTN7KaAY9XmoLxXgMz2c12dkkPkw3xZml6dgzC9BaTm5aeBVti9aF4THw8vUhmr32av5Fdi6fxF37Jf5oHBXazwJ70K3P2l2//7+d/evTk+2//9YdHBNhI0GvEJZLREgPZvhkF3gVwhHYQhmY/LAqMMCOoOLL7hp+7Jwwyq5NfsgiQX7KQGC1Yt+N1ui3Rp17j10/LXT+3jdtdRktTPJaENUPSW2NkejuF40FhYl842uKu103QyvPTGeWiv087zcAS7PsuhCYzKhxeMm+msEml0sSBTbj1dvA2mLMt7u0ytMImdsdPZ8h8/YdmY61FDKDUYNDQaXFZ3JYqi91ei8RCzOMtqaj/GcEdjDizPgX/hzEl3Pn36zACKDFu4lCmwFEG9CYod3giYc5O7SId3rezE9dgckT8PTYJf7sDCODQEgA8TSAmc37Ftb9nD07AnItksLt0dEB1OXHE7L9iDrsAVX7pnDTzKHgCrc4OAW6uv4OdO0GivZliuq6wmcNWihx2+J8DiOLGJaaKJrDwxQofQhRRn2X7oM98dghwR8ObfSMRSK3vJP5gdweAQDgz2Q7KFzdncEN8d3GJWciJBKpQCOQBAjltGgL909AGCs6fodJ+fwbeKjgVpIFL02AnC24/BRFUlHA8QtpoxzrIoltCJgya/dy2gBYepnD47Oe2RdIe2FN4MwWKU09rG6G0B1bylWpS++teJJOU+16357ML1OFjBg9VPEjvcUP7QFGYAsqgiHe2TyRjpSxnDiSjy60l4z8Fdxgy28d09bP9Gb5jHxs4bQqy0kQwvdtooBffYAOXrTQ1kPOQGm5CDZ1yevSXR3/+QVJONqrqRmYNCEPbDrcME73Dr+4CtEZLHTxMhvxGCxATnguLq8LOOvfqlLu5YE8HfrkcYPbPmdwEgra0JHYwf8JmRuHt/NX4L5ftwsoF97afGTxmenuYro3/ahthe2eYgdwvl3PYvnfmv9pGmb1eaM/fDLGTpM+eC3axjR3K8CNX4AHlL85oz+xyFiaIGjbuZJldHPmvNupvAB52UaOf/Nw2+PPMMipubrOdHVpG/p2fZuZPuIEhHUJEI7G7b/i1LibbzfcesAMdyHPT00LbJdO+wPSPcSerBoftYwN/ssm+u2Z7p5jLNq5jj7nMsRMXv1zOswPtgBJ9idlbZQbBxToAlP6rrZ242t3M2gG7MA8vAibCzCmz1c7A8nl4n+kaBOQ5UOk9x8zwIDtxmr9ZZPvW+ZNzFVYOamd6yXpg7gRMA7AbymLfqjC7TdHBYCDBBwbM50ahe2EFFk9bMI3sUBu4PjALfO97sJCoYUATZvrZtTbw1tihAbgvtN9AS5yOhQzbdkFbWumaB+Ef3ke/anCJHR4R2pZwekbeML2zdIKZ4Wl4ZLDbPkYFDHQCRNnLDsCJXdjhljb4wTEQKxVCTtEovzFAM1Do1F8B6nJ7hzp0KL+x7/e4oQNm/TCf6wfDCcNyc6+Y/W7moB0V2N4hQMQOvuah8dwwu5Djh84MdjcRUwMsNpksjA5yvcvlNmGJjOjDHA6vI8eCztzr5zI9v1z2OtwA+psObqgHFhL89DBoRW5iiWpFpv0MxOGXy4wKDRdFo3vGwOVWceoJZOxhBzt8omUyJrvIzF/BoAjDWxEF4DP6HrsL7tguZW+rzKmEtQaE7QPojd9cgzvIMOub7OkWMBt0AZ4v8BhMJ/zE+Mf0MEoR4TTm/BRJ4EASeGxIAv5glVu/VAHvFkWFeDcwufnsBZ0nbvaCOcrqpgFWcjABIr0WQAh7YALYqQOgDzfcx43OwYtW4DLQCuCQgp1CFhneJ33NCz09sKYXRXbphh/MMPsXzN4itKGsj9piaINZ6IUXud1RZnkdumYucty7d4YKA3d4ARhy/e+ActQIWsFNYIbX+Pev8rlNQBp4W0LLQ9EavTCUsiHs+Bu+Y1uv1cbBeOLkDB3wubdcTye32IYdXNwIux3gmQG2+ewgu3tBVQTFTlicFS5mQHT43h3kr4sNXBR0ZUB7AkfzVwegw5j1HMWUTP6QDJQwecO0z3Fv2pmbAbgDo+Rz6+zMuGqGKigq6zcGYNh8tp8aD1wT7i1S8FuwCkoSEybXJ84SWckDe1NAue0btvcEBfzgBHXceg/qodlB6BGVFhE99moBngpjS0BMuAYVzWbGQaDwdTI3/NU7vd4mMCHH7Z+zfaD2egEsysMUZxUmleJSf8EAfAoepJU6MCDVKIoz4+DDFPBbPzP1irZmzlaEtgsBPCCAm/o8KD9gafaYnhzCvbgqstvEljCLqywMgk3NWrmJBa4DNNQQWo/BVWZ4SnRlgBWHl1E7U6oM7qNSJNYXlghs34YK9ioajBlHN5xOPkCSv+7nVwa4rSt2aUMHOfXuhXZwA+a5kWNma0HIAWf1AxawRkDzsrQh7AyAsuN7D2FYnNLDQdA+/PsDsFX8zSIyxXg76tCRHHiBaEE2TsCCCovL+csdoW1ZGF/gMiD77QADf3KDuqxrC9Qyt9MOWkKro+yiaZ/cRzmnY6CsrZ9gNG58S0939L0mQRDy2Qw3PwzsimGI9n3u3aUwvcP0bVFC57Mn7PQpJWz+/IC/mUdW6hlkXveLurz3gBjIc2QowARGHCbGr+udMDcCPMy2bfA3I8zgpBpW0XwPDBiYjR4MxYE/dbgCtBEjfld7VhpuBa4APx4w1YGfz/YIK2eizTieB3vArr5hzi/o+/Rd6AX0BVAMHeW1t+zBhKHM7gBq0vAEXUIDh8AY1BiAm8O0DSLiXVvM6Awi2DePy5VXp8z8a/ZihaCA7lVYOm+hPpT6S/zFv4RemBKpr4KWaKjeEvS/+MFfb24lPlggEvQZg6GwsTqVeEHOYwj4UvHmf4vEyh9HolFo+TSUiD14UHgPT1ogJxo8T93x2GSuxmEep7BO0mQKPHgQKA/AquOroDmdJoObq18G/KlAgylkbn35ET2iwYCHQjyB9e2Tp/YnxjLoocwIfyn05BIxgouosQzQqv7opYJ1NO4PAtrfx6PRQrwRUXGI//P42z+XN/sTyZBJxCAaD/ijj1PxBKyqEYWvUqEmU2kiIgIYQ9FgIHaO96tfqqBKAmFKQGWJ1/1IISsGR/JOOCwEkyShcCT8woTdaYhKMy8/fP/5H/TRgGQk2kjWJMLFKzTPGzfMamc+u8hdZLVhAaHzSooCsLkdNrtCfnFX00y2kwHeJevBuT0+c8Qcr/AHZ+SGOrILItLyQuqKakQrOzsHXiS0BgdE6BqzinHQiTdW6h4ZLclQNApmhUTs+fl5gMyKRnT2FP+gIwIe4cBrq/DuEq1j+z6M4k+GvI5KSyKSbERJBGepl2s/gHGs/GGO678EbU4kFoyuN+yPJkPyWrg5EghRYgwNAzHYo1kUYaLDVcSQIx9ihGCWXZsRtm8oPS72ueUOMNfsyRF9rEoliBQA5cCcnzD7Y0z3AXWzRjByhva471DouhHDaEzXe1gRSxTg36/DSKI9wTjuQieNg4K3syPMHAMBwdZxS8dWOnkiHZwOhQ6g9oh6X+cXh5jsnhUhnzspQYpY/Jm0VGUGpoX5Hf5VH4AMhFdRQlhYALeXBzux8lpkDjHWKweMoMVkD/2lStdh7EWmB9fZK+Te4PRTyvLXa9xRxsodT8HbEqPMLIEGBm3MnG1KJAG4gFcBKBjVqiEq3oOBdycIn8zvcP0j3NyeRBKPSBJKD1zIzO+QVrkbakmLkyQQ9ydThCa4dodpWwUXeJ6aWXj1PhE0OcR8ezyNUAU9qdFjdDvOj6xgbNFRX9gi3gTxGqxibPr9GfieMkm6u7ihfYmag/vg4lqZsw0+k2Nmt9jVA8Jn8yOSkNgk5rgaQkq8x8iNlcEMwCh1/2VKpBItIVXIKChyB8gV+CJUOmkyR8Udsm6QEz5ySG1sCd8RI0Yoz3PT7Noe+3paviHlUiSZIQ4Hf7bPXE5awTHB0AXp0srujyGWYk5v6UYiBXVpmcEz/urECgihXpH6tWIab3oYzD/SCTxUoX2ay2yLZHG5RLIA71MeYfZWhOk9JrdLlM5IJ/xbnEfigZA/puIRYFv01UhYFpxzFZvoJr9I6LEwkEbJp4oQicSh/bPg2B2cWGWPx0pvAPtwR3uSTpndklUq7RhwR3+y3Uo9UozvHe9Y0TGSNJ+VLqxA9oDxJBJVamRIXk1YxcUj8rxKtai5J+AnofIYgYAyAptdRge0fxDkA+dEb3fAkcZlB2lISUOaMrvrkqahqSxABm6AQ6Y1NRfdXO7QCjLALuzDO+zCO6swc8TOjgF+fPcwkobvOQFFw2AuQ+Se2WtQJ6jNc6vALIRNSCYN3hEWjqw0w0c1rqRXdDRBPbCPBvBsBfmNGxjS8YycWSFmWY6DiSoXlS0sFQenAXVY5lA1B2QSFV33AbM4zZ1scpc5XJ0T/WylBos528N1xtwJrNBxRWr5SKQETDG32Y9m5HqW2V2DXqmtAJ9TXKFkhyjiFGV24pQ/2YW+wOEE1s3DqiTzTuxR5G+iMpjLDfbyLXRHlSEwOrjU7MQ1dzkOsOWvRAGgC2/KVEp4GZaHgMXNBRBa7Jr6IEz3vLDQxq9s5C+glznZsiCMkmKhJlL0FWBNgXExIN7NW3SSJ7txqda3zgy+ZftW2Uy/2D01tWq7zFy2wb+EHFPc5AA8ooYYmZK417TSAUOCixv57AHQhTk/BrpwO9Ow/JfA1sowDbgJVyN8+xwuU1U6EpFXKQYgLUwW07strM0ygz0Ie99bEAKMr81uMyMD7O4G2/eOPCIjyS4Yrn2vBgEWbusYeaSLLDtJQgdmgD85h3UBP3KFDNLWwYz0Yl60HZbU50LPMCxZgVzYo8SHf/jXP//p0bd/fvLd948eP5JDssZg/ZOmeDLZFImFRM3WJsyc/nTG908A84M/xUzDomodVC+3swSMj2F7jHgRbo8+9TotodhTlTVA7LdXwJaBY5DPrSPBp3aZww5M7Syu/AQqaBiJRXoEREzABVzXJjszhJlk/mqLWYEXwBbmmK5jM4wQj2Ok2UgUXDu88/dpJ8a5YXXUdYUZi9nTv087MOd4NcTlNjGQNnoleZdGjGCRJCauDy9WhK5B4Cmmt9MoR+0B/WS0RXIM87kBgjyIJj/XJmqw6U1c/E9nKfIY66qSkK+kyMtuAMgzN3vFvN5GOT2Z+unM04AxiMMRkFWYKdqPCXNhcDV/VuZwf2xlj1/hr/EF/mpPjfDsNddxyXSfCWOrFENmb4CdPKFuD0bptRqeX+2nCFNTAAjT+iqx1AGcD2b+Wot3Swxc4oQ07RmCOddxhWpmegOgEV3P1VHmok+ceRsm/zwS+nYXxZ96r8z6Jj84xl6Ctl8ADcddzvx09t9LExuY2e/chQbAQGS6O4bYvmkrrkjGF2AkdvYMR59cUGFPewTXkXt1AOiyy5h2lkthAGORJMPr+Ys1jKxe5rh3b9ipHkoDGh3AqNFgD6CVz16wiyMa5EkZX9QfoakxZn6eYA96Fx1hoCkp9AGtrDB9JUadZdQdIt8zPfNM9ztQwPCe7BCjihuY/uns58VXv2SHuYtFDF6B5iLuq0gF5noFflvhBrt2KCz0AHtY+deDMDC7llNRQu0GU97HnhYO8EWZ93Nz8B64i1wGCQAWisvtM+AmEl7hLsaRYzRTn/InlHxVPjdBsV/fwWg1oTK/1iHMzdLUFCWAo5IEustkwfeIzK+q6OE2XrN7N0xuEgQeJ39gFqM1ffMYs1zfAZZiB1dpnyaYNCyBymaAv4AK80zfDTO/CtZbjTsBiJYRCOO7InYLWZzP5Sxz0ymKOKk7gNmG4VG+56+5nMIv8CKzMcpd0OjOBVgnhRRYHPEkkHjRTD1/0Y5Ob+IaZiCHY6+Oc9snhp/ODJgD2J3I5yZFaqAguHV6QO3P/HQmzIAdP2N3L8AeQT/E75ExO8iiZ9uVy1+NI6RtWzQ6i6vc1SHmcFRm7lLSDVByuR2mqzN/tc1kRhWcniVCgcYnJORMqgD0bqbIzm6SpJXZ2UYxoHaf5iVBDaoDwuh3SeDrdA/JpxjVITmY3fzFqZLUJWsayr5q8QRfgnql3PyMgoE/FY9Gn6jyqSqfWM2RTtRGbpueIUXfhSRhZaYmr9EqOhUaKqdYVCiSCMCAmNE5fK1jMRq+xQUFessw1rgweQPYwkpEQYBWTj0J1tMp6Nlh9uby56SIb7XTYDVgRWpmlapQh8g6V+NMZpDNtDGwCiTpLMpGZI0kc43WAhTVfuCDgZ8D6g4ZXUttOr64GKrVhhKfehxf+pMNpmQqQU9ubfA57B6P3elxeOzV4XjChDcjPlt15HfQpjwaitWnGqojZWXm1oa/+fBWoMGf+CIeDH2eMkXM1Q2+b8DHL480tURNDRa7p6KiwmOvMle/FANopoZPP/3UhlXD6nDmF/5EymRujYRNv/k8kfC/KI8kyV8pgvfkSSga/Jw0x6Zmc/H7vpraanGc4g3Uw/qDQbxFgnApf70lEWo2t36EIOCVeKQsjaf6ZBCrPwqUN7cAwVrhFS/8l04b+RVw7WAFhmFRrxgQxS7K4bLJZH4JL0GvAZF2n9od5kB5siESJt2pAKpriUQJSN+EEvWhoEmK5qpHR/CknsxSTNVIwfzaV4Pz/t9LmzkDKFRQu9zFJfiHFD7R4zzsYdsucCHTdWgwlkldlRkNwso56jv+bAuj24s38CJzfkrC/aNYyxUoB2545A80mCSATZGUJRJ8DmB+TWli/Lltgv7fUGMsM8GzMru5zFgLA0VS5SmM8BrkJkbARnwPHwLtkBrKTVVnYEbyWLlQCDFFjd8/o9CymRt2aIMdHma6Z/O5IUAZ3Fr0aJaGwDxb85ejIEdMZpPt7CIRxAF4BwVvqoddeMtfj4P3bLDDcFdU4gyOSgOMYKh5nPKnWpLf+WOhaK0BPF3D7/61OehPhf7iT0TwCJtP4WYb+26FbdukBBaJncFgv5whRmDn+/CCZBZxydN3yra1M8MzzMAUzklvD9N/g6ZzHVTCGtO3TLMtGpqJk/51+Y/xSMxk/GvMqOWigD8a+CYeC/pffBFviaWC8WcxUyop8lJSCtinksC4+CbefdbkS5Y3kbCylRndMtUANuASg5EGBwm8BKZrF/w1Zn271mwVX2lQvWL6a7DVbnG8NP81+UmNF1YstXCBN+GW1D7QkvjS19D0mYkE5r+KpUwNTTX2WovdZi5T33KQW1aPzQwqkr4a/Mbf7GvFBYrRa0enZ8DodaAKzhhhFYI+nNHrwvsTRq8bfnftGr0esEDTG0ZvBar2bfj7Uuwr/sz3DKDAPmueIQS16bTd7LVRyYLHslBRbYwBtIUddq2Nfd/P9B6gzVhYQstD+0uEmr70mbBXn8/+4AFi+btK82emyod4afaaTHCJvX5ckU5XmD9xuMqkZyJhgkGqMMOg7BMm7M/qcJktDaIeJXsyyO2P4TaBEh75fPCjNRgsK6uGX7ZqOb1iCgY/tQF6wTLE22A0e2GSyxpAWpiDYXb6FJlsdAtIabBVem02UtvbtwWeItzltoYwhQyPb7IUQ62O/rdQqDH64gcse/zGn2gMpcBoiGz1rBF11J/8TSFs9BXuDCmH0YTpE8Jl8I/L7nhotz98ZhcJlwyFgj7J+JCkEKmnfGIse9YoUib09Kvgcx82/FgdS5FMEGlTF/nP70PNPhyPliY8eCBfltMiht/4MGdj/uzPLU11oYRJ/5jMPZnK+LOkT51LAfZuVnRdQtJ1pO2XMuzPGsW0VbmYy8JW4tSGoim/z2RKfPmxx2V+aK+k80fx8vlsDx6YyGt4jjmJzKfTym+StDCbSR9lPrtH86pd8yrmelSv0lCc8qpL86rjwQO5JY1ryg3dmobO28Yg4CpDODRvujVv0rCy6l1xVPnlyuqPKKUIwzf5n5segltKf4CGc7st5LEkMKFw+BuyoUxp77aoZSVVjoG7T0z2MvKe1W4DHWOinPKpz237zOO1mc2KJv2W7Pgu9yeTkfqYqfWlBaa6lbzqJf9a5BG98pWlIZ6iTz/1AbCBeDRIf/7O97DypWjIxP5bnzV6nzXS4rkfwENQM3MNoVmthULnpX8syIpe/OelXgb/UI+JwmD9V0GLP5D6c9wC0vL/j5wvrD61Kd/6r+gFESC/sYzgU5Dw/UM9yazqMP5V2d5itPvgVG8xeO6d5y0GwT2TvN8/+uKr7x499rV+RPbWeWs+asWFK4mU5m/2uMs9tFTtq+A5lLlsH/NtI/nzLrJCSkVCCax+bwbjSKrvsRIelxWq4JpVvFodIpkBVQjKaLFbbLW1lnhLymsU2jJY0rf7BtNOvVPCzBHTdUYHNeCoBmnYXnZ6mVk/5E82aLSTAAIusT+SkLMGAL46TMf0njKXwzRMZ6Vlw2rYKwnsVUVgN1ocAKEF70xjKm3plRVDhHNYzDEm9AzRkCG7P09yhSps6NC0NBNA/vu0vdyGi7Se4fzlusP9MQKtACovwJEuExdYYJUZtWLwd2yVGR5gBiatdC3G9s4IE+si7HaE3U4Jb69UQa8hsYiAdplnt9jxJtt+isHYgykuAzNDqkfEIOhuv7CzpcGIwkjnR8TI4cYw8ewrbvkEY+o0hSrOYF9bCRTZbDZ/vcwNDDGX41amN4dFp8MDwuSBFRe9S68ARbZ3ycpt7DLDWQx+/BPxVWaR698Tzt9y11dWNQ20U9i1xbeDnzrHXXQzvd1yhl2HP9xnerqZjVFcJfR2sxP7+LNrowB9PrOP62XoZmxV6OnBUPXkCPCE2EFmA3iI6W3TIGsr4MwC8VGjpYU/m2XWe+i6ALcidp1hvH99kznvYodHmMEedmAKgAC3jM45v7mWvxrHIrnebVLENcJnjorNIEWBGezDckPMpVyfg7TCyoLvzCqSdb/ZcoqzNTTH7L3GhHp3H0oXhjzfdcK8yHJVdEo1rEk1BjqhRMhcKGTInRitII8wfD3ezqy1s69Pmb6bEvwJnImpNxIQZvuAGJ1EFocHuKVdEEQNdlRxOOwKdupwMvIiYTsxdgooYwZ3V75fEiFsOr2lgUSSO5qGRoXIHLQzI1n4jUvNbJbffPWwQLEoYZr2S65jCFd/iAytdbieBRnnluataqDZxSkRRQei6HBRFCsUFDU1FFp8xdksHiuWhZBslmaXs1Z10FmRSA0lKAI0BitKnah0mK5OrKEvrm1kvOUoNqBOytWP7sBOG/Z2ihOlQlnWMLdgqQEeRoZhZb702IrxJRkSWJN5PVYCE+TAvRWMjV6es5l+YfxYg4lkf0uxooiJCBLZI/sBmNBktDgZ7W9hcMCH4kBnQAegcDXCHLzSYqIkzVbeYCpvvF0Y28aqxbc3amPsIYh4ihpjvb6zCrkLUiDhUKvtDZAd2i/Ky8l7mADh8BIM8Me/XC1gTUJm21buwh82uguc3bwqpQyosiJ7gbnVYxhVgZaqAMpBdvcdKlpNd6uwtAk93WKqtHqtABVHuUONSgX+sJdAReYfNTsgKLsTCiqUhRxUGFz302YlpFtTdneHTOvQcpa7FbTE6XKUQEuOnWNSbbdf3Aj//owb6lfQciJaTjpDTk9xGbdyC0sqgZdwJPkgLrcpOngkMWTVZokkhDU0cokKo0gU3aHS7wR6GVw1EVzllWoiEIo4SxFBkih0NYcGhO13/Pkr9Ci6l8BuotBkeuCmML78gd7uXc7t4oiwM2rFEvftdzpPlwIh+bt09Lu8Xuo/grhQ8IWJdmYXq/U1sP+/6E9o8JP9XhE/AiX1/nQIukoiiLpu8i3TfSRM9AuvBzUYee7nz2oxuFNzkB0nCNzrQcI2vYBQ/nyG6RoEQMvsto9/Ag9jR2i/KauES8R0hziwPRf4sIQKEeB6bYiyOnIrwR2JoLqP0yZj+OtdCJV/rlIo99FBkpJRTYyHqBIKmUQBt0IBuwOuReQdSBn+/Sl/tv8QrotpHMzLk1M7qFchU0E5zSN3juXLMhWoGnL/f08NqWlUQTQNhVukkUPFJXaPQiOnTb7Gxen8a+CYb74rtVKYnxQ2DmA9QeuIsToDF3hjVm72CgvHRnqRmcavrdTb5duOmcVlJbZwHyOr46B7rhYkoOy0Ig+kBJAa3s9fbbO9J1b+/TK3flnGbFyxr5ZgmXrBjAxieKKz6x7mFdADfkBPfaGXy61yQxlmpA/QwpvkfA+Ccif/ag4Q/+eb4FKyU+iZSjSgWWk2M+NQEYOCSoEELgBFIcqFveQqAzMYp0fiySo4jb26Iy64zHk+t6lM7wdhTXunxwUB+lhTeQchTt7iJi1YXGAV9eQNKbwsTQU18uz+MDA25jdJEgOL4sYXy1yKQNxGA6w4u5ykBMDtn9s55mge769N5G9WwK7/SgIww4O09EV8ujqEmkO5CwRYOr6DJh9MCRnf0kQp7ZqBhqI4YA1/N9GSqvIIYeUceAsdltkrfrCbXZtB3bozDvJzhwen1pZKGTLuX6SF7sWl5v7atAQNC1y4/OUyeGoy3Zxquq2cwlAoVm2YjaXKQ5n+Eq5sxxAPi8DuY4zT4EqdVIIh8XK7dB15h03REIYWntBpUFD7tTbF/QGuLaULjSCLy/ZKOfxZIcrOR7WWj8SDzsSQM7uLldPcxRk5QUJxWUUPQiUepCE/mFHU/fkR09OGJjV3wWQ7rfKV1nOdf+1w03pOzOjvrrLv26EjaTaK1XsqZog6zkj0QigcyjJPKiHVRk/JEQJiONtjM9AxtOOKu/PuHpduTWDfd7OvF6z81Ct+ECzX6QcC4bYZ6IASEEA+ZmCK31xj98fwHKTCOKRKPzF7WJenRh3fmu+zaovQVINDx8LsOjzjTpbFVmT5Pn2OdRLzr522L9U+BBZ+ji2AYkB7etrBHuF2zGIwuYvqTO5IYQ32/Th3uS12eHTNj3RqAgZ2DHnun9PAGjGZ6wvo4wCnImRSlE0FG+4Z3h9j56b43Ft6Ch/AZkXHh1ShstkupicjP7gdaCzOuyDbUWhUjk6nJm5QdC5dNOcOrho39Taf3cC6Twzyde7mr9/zczK4XH8HrIFgmoWeYQrSHUSUeNoqQ3YLY+lzCHSVQm/xHRkNxFgds5BD728Ki8W4kW4s64affW1I6r1jA5Yuy3BPXaP3cdPFDp4VikQh3LIYWNXScbdMqKGipg7PUCDxcb7n2OBUIKLMCmwLTgjlyDsoWUogLCrxEaHl+yf46fGSgLETF+BsY9Az+0aUIAqNdq5xmzP01XPCzR8BzTjU2rcJMbd2hlucqIk7ynwo5fom2aGz/MU6i+X450zXFmBIBzfYDdRRIGVT4+zULj/+Sq1qLnNCV5bvGgHgSwNaQEr2pB2VFFiYoUNms1uxVgRQokRFm038oDsB5+b32OUetm8djxEipgn+ZQb78tkJMf0I1B9cYvqWmbZBmTEH3nILl6Aj+M3uD9XV2sl23E/Exb1uJ6+5bTz+7ADP2SGjg55hZw/Y6WVuVYZO3DMyN8IM3Gigc6iCDSp/Ad3BhSO+75AbXysOXuEa4tbQCckvwfyCKWGvFviVAQoL5ihUqSfmsg21blcvm+mnx5OA1Mncsb6AB2ip9lvdTmFZlgpNoQY93KTTqWMFkOO+c2ZkyOAxUGoDW1BLAJoV7BUYIHYGtGovO71B1OsmHuuj8hjIwSxFPIYS9MadRB2XuENsMMMett8jkqO22Q53gedAxi/iOdxjvj90cJveY6Cl3MzoJVhIPDVkcP92fVOE2SRlI5vqM376gl3sAAPBr/aLrr1wiMbEiqvm49fs0Ww+2w637m0jxf1VKmClkyD68fAQunogxee4V46e27H3lt27kRny8JAfOMWUQ986vzkGmh/XLHTb9tBbbvSA7vC7vx4oOguUPa0611YJWoBqlXYSSmAAHvz75XyuVzi/gcWllesfwT/8yXtkYCqKoLxIEEM2EuPt3Nwet/IOnT21Q6DmGLe7eJRKF1e9Wx+AlOM28o09bmKLchM93OdjA7vQBhCKvvjQHDd/jatlYu7+4iy3O8phEfqa25tWLZboETV4oNDYmEJvhyoVq+J0+bhLPAT3gBwcSaRDb4HvlgKKAxg0F7ioYNFwN9vEHmhf6s/iTk0r19OJDpyVnZ2E6RllX/UCNqXwwEOP6ErjYhjPUyFyq3iK6qipXbXouSPYQc5iE2UBrgGowoCJJgyg5UApEjA7Iu7Gs7t+AQU+dOawffzo378z4V6VlVOnzWaG2zChoDSFifYK0It0I46wcciMDXzxB7UPT0hOjxRCN17tw5fQT3fMms7Ft+qcfa1HT089Qj8AM+aiR49xCFhHL6nDlR2o43Hz7asD6kLRw19u5y+d81QKxHtkG1SOk526TWV4PNtABzVEDnpPbYNkWUaOEGXIWsQIkCiBw1OQ8CEvsMcZpDA91o1aJCxFGRyy0lAKbmhVcczdIXfRTlSCnfjyOzxIDRa6NoMSGcZtaO37uEBq20TfUNY8ThXDV5VKxd9aPfAhUKr8amASCpSVOdvCOMnICPygrqCB5Kvu0EgoydQDKCrJ6vCVOsNzS3ipaITFSm/RH4SpxKaURMgns6dWugNIE9DRhXm0MT8q6bhny1FFRR1WO4qoA8AfIOt0kU0fA/MDJRQyuEiBoK2gQqEEGaTkhSp6ZWWPD5jFN1xHhvyge7eWbsgWTkX/4Z440BeUr9VMXgRvl5ts/Oj/iexUn4AOR5ywDsHUK6mlASfVzmGoegCgBPefbx9gBzJ2uLLb/j799dOfjgBcYAaJBP+9NJBFXXKxj5H9vkMeVsJtc+zMEMhQiSCASiBVbymKZHYLVTQeVCGvyVUerjaq5XJ/g6YJlohOqi7IwXoTYPcpFACCSZ3uwt3jmOsj1zPj/H43qunZM2HmkNnHzeBmCTG63xQj3POgGifwFIGbTjw8amZD6LoprtBV7gN9C1oqirD7AMsExcC8ugSotIqcf+2xffzld9ZvvsPTAbIT4KXTU7tAUPOX4FldYK3P5Wz+8kRYXWTWpzDg0zNsZ9a3wQrgmT89ROQXlpT52pxDE/VmChgHdwMfi2yLhTrZAaA8HjzQ08dlesVtSrdaA3oUCe0tf96PB2Kof9yLS60646ed46ELXI70bHCdu0xmP3+1AB4VKeibYifPxMDpxBLfQQ4g7e5iFwZx6z5whgO8ljK7x0YYBJ0nwt/guCikmNhDCZ5Zwszl5CweikJSOOSgOS3rOooE3VAW19vBGbaKXZCX+c45hZXJGU2guJiDGY3jLx73zaxu6fFVH9XO9b9j9k7JwX3ZPLi0B+3M7ozTxm2OMX1bLJ5EcSEsrmI0qbOL31+kXjG3fqnzgMEi8Wdb7Al4oVNk57XTjd/UkKnwdpPosTOE9noPAaZUaN+/222hOIHpn74osYzWkqaA15Ul6QHIYXc+uw7zC/iC7MKSGWBA9OnxhnTzPxBzaQjPp6MH6xLdT/MywvYhLtrPT7nLcWAAac2G4XbxixhShfd4O57oSrazQ/fqipKfu8fUidxiFQsOdTS4SLFt6aklYRd6nqO0lz6nqYImfAoWRylqkpecpNqMHu5KQcaSiokRWPPsc9s3Vrq730o3xlup66mHv7Igm1y8WLhEnSKpfiXOZ9Ea4lulGBClWNJdhxQbzC53z1KcyGktF8jWUmGj7D2RiJQac2Zxjllrt4pHH0h7/9uH2b4ZK02nWZmeNhD0X0kAzcqP/oBFNvy2KqTRHJulqf0qSCeUJgNFTSTDzBEsb2ViYHBu/lpFBhqf1zDA+CmeLTDXBhpQjsMTj/6gnV9c1q+rHAXeWPHSeN1KQ0wvikEGR6nMgrVYekxtyQiSTFc/HpcjItFLNbKN7dzmruZQe9EaX3BAwdTR7AMNTKrXwgWyK4sPlV05Ia3B3lOQab59VXkHOqVEWalalUQZa/z1wkwrG9VziUeTnfdzC2fM4eufu5Z/peZRp4Jx7kpqIoz0gK8wPIjld+3jwIRcbzc31GMos5V7iPffdgE/qT+syfjfBfrK3Wx3R55eh0NhkvuemNixWPQfwGRVv5yx3ZeFpLKNopDfh7tKI+XA6tAPQorfP0RNtgmQnv96zpKPcMW+dBmT0mwmF3dyhxfM2DthbFvksUo9Etrau7uw+IeZ7DZ0NFGhEhjYC6XkwzD4h5mrFAcVQe4OCSqBoqPc/aEoCouzeIhezyK38Vo/Q7b7mV5ddFIyHoOTMBTfNs1On2J1IlgHdn+Y3BrB+p/TXnjGTRzabcLsIN9zXKn4tmNDBlqlQitUhMlT5v0AluPQo/EHV4EcWK6VW7Xy44tW7gJcqZO3eJ4SBqvxDEOxpkYYu9Dt/PMU7PyTzxXFA6LoFXQoXclFWdA5NwRu1MgGN9ymlGhZ6ZmLeCUPqV0KHXTTzYIKLl0b1PqZ7GBezKIkmhzkB61IMTnxBy10k+p1BvTBHaArrKHYyV6jpT7U9DgeaAyl1HsKC30w/uqCm+8l57j30gIdmvUCe01seebXaJkSZfPq7knOjDoMMOEG3PljoJNueHiPuFWhG80eHsFsUUTo9yvE8i6R2/9BW6Yv3NPGn9XLHwI3nuKdO8LkIP2UxuRAPpfDwMb6IH6rQUwe0JXNLYF2fvUtrofU89U+x5+sUjTZkQWmd4+eoFEmFjX+ClnVsLE+ccCMDNFh5H11dDwapTDQYUvCT4sHNT6/qgQQNKjIeDSw4/kYv8kxOqHHozD+eL9CQo303cdey7WOsGDHPThEWqxU2mQkZGDRtyXVK2LAbXGZH7nKX66XnjzxxK+eHfaVKHIYEMgOcmtboMQUtD/QlNwTORp7IBBTh5duSKaDK5p25zX64ssneHT7zJIwuZC/2gYSlDDVbk3JpyZCoI6slEyAFPdSFLVbvAL2liiLpBvnaEhQnBvAZQE/NEBP/kLN2Tct7HaxnaO4SsEyqes93FF6PAntrDS4yIxegRjTuAN+GlIMOhAmJt9WHJxkuq6Y9XNx0Za/vmFHcuLmIHJ6oybyorI1roK9K+Le8oKdYurUsJVZynGwkro85w42tQaFPKDRT4yoDLTjvEogaDJF+P1PcEL5tQ5Njkgd11WFhbSZaWkreTsWjelzVrQoheaCqtx0RwwIA2pjeo7d8AA5yb+w5pjrXCIHqurBqdSH6nQFMsp2uq51rv2gaHkEyXxS0NihbTwZtQvEeol/BXSaKSQMrX6fXCtCG0dBxLREnkxHntvy+/qqPUo9MK+UfGV4nrM+2Uc/hkcFhh1aZd/3c1fT3PyMyIQia/aN46Hb4A0fvKKbG4ttR3BoJ7pwW6Wa+cR93+BV9u5onDqqVwAUEFkrO9HGnEzBD+5klR6/XfSUAAIkf/MaL8BGXm4XC+9U3gHeHRskwNnEbxLCIJfbxTZ7Igj5bAYb6Hd64hfFFrrx/MnBFfyiyfxZ8fj5PUOIEtxS/oDoadw4AhyXkXJj9DceEr+mLW1XCxaoW1myymgFXbE9+uKhgySYymYnyOAFrFz1a8mr3pcvHpFEfE48TDi3ns+N0Y95qJ190VvAnRfF4BUn4/oNsw+qoO1DgLXrtlspwb9iykLCgFZvZQbpkOCdCTPv0SjsXmCxIvVQSW0X2wsLkyW6VrR9fHtJBD1/AslPvmwjlhUtrnJX28V4R+2W6Tjizh2496j5kKw9HuJcrH6Im+xis1n1GZj0OzxMbrJYCZEaP7Z9jM1ui0w2ssFkR+7Cr7DqxnaPXHhJ5DAnd3hopYeGW+n5ukIPfmGBv+lBPXp1gcetkgI4WloMVpEWF3ND+8xqp7YGTo0bNeJUt7MXo9zNBHdzWcyrVmmnojv8VBzpKLV1XZqr6WVh7TXyHNm3yU538W1d+I2vjneoTNs2YGGEJwjg+QkDFCjqxqE/CP6q3vHU8GKxDwMVyQXZVWltlQVzFmMzh5wKVG+7lcIQ9GB+8mVBsm0Ev2hAXQAKC3gf+K0sCkixcwLAEwOIwfcefCtGpNpP6dmmlWC6meF+vaPsKNhFUkylFp0F130PEMAULMa9NwxWCoSBXR6GOUKoqPPAdLQxr1ZoDleVpN2lmUk8N5h+z6Nrl+nFL3LfHVm5K+V2O1fRVCE9TFbinjlu+4Y/7ZO/xcnPtaHrlX0D04+LL3CP4QWsGSAfM4B1AX4ujZ7JTgL4ojdMPiIu+sMYQYBl/fEkvzr4qw9bKtywrdnyLJ+TUHDeEh3dSof/J522xK28wwrDgSFYJt268bzYNnPJdyoEGEAF7UJHwf5VZ2qU3lpOqUBzY5QW+hNqCveWFt9qXUIH32YnRUeKDE4JrTudBldRRBdTLVvqxCSiH6lZxb0T+2d3bCAvWrL9a47UoWPSje+3nKoDgzHnk1Khd3EcSAUA3ZRFme2uTfD0kwvyx52Uq/zlDH+yRbu6/binknsrROwIHHccGERCTDSpSnORJc51YjPbTFeXaCiIb3fHkqEUQ5WcEtFjPFnCo2xgtL1z+nW3optQyXqIcgAYEn5lTXvIj3oGNJv0XaW4yPlhO4/vyuxQOqmVT+EBObQRjA7MRWegxPEXSJluVB/KnnuVwqn8tQqn8BAFmsqk397Goy8GzumxClg1RvfMu0vvEJZlge8fZIaW8MSE3Dl/tY8nZqysFTvlwnOHTrqvjHzQeRc4Ke3v0YCBciIHBGglpOimZ4oSvzPO5d5wFz0AQolDIErwl1WHyofymwYd8VwSsuGWOejL597Sox/IwdT09IdK1ckGLvEADHhFPAMCJxGLhweX8PVsqaPcxK+EXYzRapMiqlkM8tnvlvpC7SxXB6MXLlmJIeqz44HJ2azomhNfXLsRTA0lfmOmf4TuScTiiqNZLneoZ7hCQPW8VVzrFmxZ1ECt+4RHwV6a3dJQC+c3QAn2tFdYOsaTpxZPisFru5doq5Jp6tjW7gZzuEHzN+jjrOEHZzXZlQ9Zu8pmgCreyWtgaqF9T5g5Zvvekm/23moMilrskuKtdYvod8kIbZnzY3b+ho6bv8RP4GL9zcQ1MzyAcSJY9JTcyKQ5ozBzzvSeitHFvV1+tR9Prhjc1xu1wln4MCcDeIoZmBLmhvEgwb1dbglr+OieFHbilMsdIwI3xAVZ2eAuZtn5E+oEFjV5JPmAPv/1Fbd+CWQvdsSCvYT+oVXwssUhX0P8oFMXCiMody+K8hc39FQIyoUUanU+B1MkPcNYxkfWqEz3EeinEqcHSB8mOWWG8bQFsKhW9iCLtVK7XVjRuX7Jr83ecaxCMSq4/scOTxBWTgVgSQRMcTArNDbmv5cmJgiSA1iiPd5JjOYh+nXZN3fHFG+zMJgj5ucmNfJWUIWtrDzQJNL8ORkbizHJRkYaNmEnh4WJEcBY/vwX1hKvTQgz7zHA07vIb7ZLu7BwARiIxxuVdAjXsct1rkNP3MAOOzSmS3k4C9Z6XSNcZpY2L9hjTVdwLmmbIKq0015u6ojpO9YwjVLnAV0w50d3DUp9HjwltCNjLQqBRbvHTRuhkXYQimDhVw4c+t2ESInOXfySJ9k7znVM8cMLutB7Qf7ntg3nzPzrKhsdsMxpk5LFA44GDCmQzfvYu4oq3Qfc8ZSyvfj1AtN9cRcARfckW5meRdzLV3SrsgJdpQKUs4E4tGLJCNO3LLQt0QS8mjybM6CXuY5ZZBfiQrBDA3oxcOgr8HHx+apPbq8vrHdgfThA4EII6FEBmJXmMtu4CeaBQX3CgJZewptZrmuIKj6+M6th3RKwCPNn3M2l+AqdLjUssADEWnWH7RsZIpA9dvCMEoTqRS0Q8jdQ6Wck8Si6xRuwbiVAUU0cac9vvhFWLjT7TPWzZHcToGwqoHB7Vt807v2ju/u1INHv8+Iy6/UOfon7/Th7uK4TMNEdVtXRUwikl/SbXa1odtbb8ZvHR2d6CN1uicvdMkMJ24fiGRWdnZrUzDV+xBwU4XGGHx7gh8FX7yqeOLz1tJWim3fv1BHKjjcMAiriKe1cIdt1KWVhsZ2/0lCVfqhydwG1a+c6d92nYbgSkKtBKqorLKojOApm3mGT1airgQoCBYO6r2Lee/U1CAs7caEGlny0HXe6HA8KR6O4MePVYHGWVO+l0L4lbqdAtjjqVUhf0ucGgD2EVV0qVsXaG+D061d0ExBNzeNC4ngSt0MS8NUqhpzXRQt2sFTuYIbJdubxCzNa2F0F4nTLXtPiKrLEMQ6FrKXSVRqNSbPQTPcG23lMdWVBQET+ejJ/uMMM4pdKSWZGv0VP9A7VITTdVGAWd2aJZnbw5CqQSK3OkE7OJOqIKmrwg0DwmdxkceavsH2MUjWO+1U8DfQ2MJKVzgwpDVJPTG6VHzqiGR+xFp/YAT0mNAxeod54PsCfHgtrr3En3dttFARm4QAPZpB+a7SwCwutJBA9GhBRfdDNhkdZvusaU6r0lECV+iuyDY5ukUeN2LVR1JqqdskX3QhHOwC8yWeo1QGaiQUGGO7tDDO0xIwMch3n4hdNZ5bsjgbczNo3z3R1sUfz7NCqMLutLpOUCuoHhOktJjfND5zyHd1sbhU/g9s/z2UGSu1/u94TunPoKhwel3IPnLdtf0MtBLa4/T10YC3J7OIHfWEYwHFkkJbkgE7HWEDXGTs3yr16w+fa6VYn/ADi/jy7sERHA8cTq1hID/zmGJ85or5nWSV6nx+JXyv64l8f//DtN09+ePTNd19//sMj8u1WyT4VfMJBtQOx9Dpbfyyzlb/uIh+Mo3jJ+hkWHMnmUED6SAI5K9YqB/IBdHJKF34Y0kYmQSJvsaMfNVmODzlcQxV1dkvw0AgdPdvVqgp59dppFZrqAF5JFd51oKn110RRi288KtwOXauLrFEs6PKNnJRuVUVUex3FkXDefXZcyRKL/9Hj5LQH3IkcQxaO5Dg5q2q92OvU4qb5CmEgGvLH/uxvCpmS8udXxK/M0O+UlSdCzVF/IGSy/q0G5PyvNX81QZe1ZWn4NfrX2r+aoc/asv9trbdgY/rdPf0nBhP+cOrr0NNQNKl8uCr6lHxcjH5TxWaRjrrDr2LSXXg2C6mLgz80IYjf+oGFoQ0k1KT9UiF+WCqzz7cPmD+TL701tebCz+bJH2NLJXwaLKnUp8hXFSOxYOj5t2ETSMY0k+01mn/j8z20f+byah+ub6oeOnUPB5ZVDx3ah7DczZ8vSw/t+BWsL77//I8/PC6EN0A+zBgob3yGH/xpfFaeCiVT5IuRZkK/GrhZq3yNSblnScEkaD+GRB5qv1eHX6n7vb9emZQmnJKiBBbjUBks0iVkVt8oTuxISv/pu0iKshTlEst/KB+y+5upvOwz8hW7v08///dPxM/YlZn/t/QVu4T/2Vcp33989h819lrxfW/S8h+pF3BP+bLdf4hfsSNflrPTN2Px7/wJH3lf4eUa4GFTbc3fgHnNtZ/UkD9aFibvRpJ/CsHL1r8B55s+81KVnKaaME1VSZpKXRq/UkI+m5sW/2B93c2AGV776QxPfNw7NX+GdXR0DglU5gcPrExmNM30tqXZqc20MLGehhVOmu1dSnNL82nmchz+204L48dpZmAS2nWm2cWpNNOVTbOZnjTWsQ4vw+POtPB6Ny1MHqS5kZO0MDZew729YRe7a9PcxBE8X07zq4Npfm02TePwaZr2StM0dJqbv4YOBuHuGDS+TjOL8EIbjNkNfzuzwlhvGtN7795ogCdfHqMUSqetwuQpkHHOWyu2IQQ3az7mGWvyKeqG9KFSLkDhGvhntLYMiaSaCTpOrMkMzFkTa6r1mcSLdNpmLgMO0HB5k47H6/z1X/qTJviDmhxHFpkSeCYlM6b4iHJnsjkaSZmMVqPZkoqnfDZLY9InfqmsMfSC9AXjSR9o/dFnq/7xd41J6eN4P+L3WckIjb7GZM2PtUpT+i1XMrDma64UHh95UBOR2LsaP4vYbA7EY6lIrCVEqNDo8/maza0AVpkPwKhprK2uS4T8jdX0U1WR4HNfo6xominlmqWvn+IH6KAFUTvioKha4Y1kNAJzgB8NlRqL3zsFnc8dkX2de/185xy/2g/Wjc2uARMC3wJLApdiHd4q2XzRCwb+GngH2Aa4R2IEHMNcHGb6P/mzsSmtdmoIBRq/fRZ73BBv/jKUAAOVskTjgcf4udyPCj9XCyoJDzPo26Kf+AQV8BvdLd23W8P+aDIkfyLz63hAYgY6iGgWxMb6rpJxYGFZ0z3XK7rn4tuEhuCxcB2ZNJvdZvbWyZ+z1XT+/A3be0P+TPWn8QtEi31poWuM/Jm4wBdI7dzrtPhh9MV5kZ5JcxEMYvhRUJFxW43mGpvERdLNn87Ud2W8QK7ItzMBfZlvQNQoj4BUky8pn6aFVVBuB2ncfL28kmZyr5j53TRuvIVf6AUBQuzyFP7BX9iEICRCTPsXrdHLjwjAf/zq8ZdPvv/2D8SzbpS8XfL15ru+hhKu84JPbEnVeW3lLksyil9qtqHH1ig5qVI3d32pBHpylDtoTxViT3axJ6rdpZ7u+lAI9OQsd2NPCBrtySH2RA2EjNod3+aAnlzllbQnt9iTU+qJWBa5J/JL/kI2fgm+fRtvKnTyUDo5ZJhsxPuTJ+D3n3/1gzQDsXgsRD/+Pb0sbLzHrTVj2zQrzJ+ck8omYqy9+HU+sSIFx6AzYQknQiG55gm6exZPNEmQ0kATplvn9vm5cWFxlZlflbqzqm9aaccu0jElqK1cmpJwRIRQk1N8f8bD7NLzpjbey73q7qfphkd6VxzFTlnJQ0dxi6Mk/AllFLkqlezIwpDTUQY3aaoHKnhEu6+iTGETmULsPdQcCci9Dw/CANg7DZbQ5Q6wlrr3gke09wrKKCLLecTeo6F6qXNwOfj9E+X76dez7OkQcoeWRrpHtHO3hnccWp559O/f+VptsDKyY5DOgSE6JylOcsHa1fZS1fKHP3/+zSOfFGfEL6WTSaOfTAe64gUhAX7WnYBrVA/03bfffu1r/cjmraEn8+nON2zGFWYMl77PUUDI6aOrm+zVnrA4hqdz0TZOuY2LtsEgcm4HM8KLKwX9OKR+1OFkEo8WG7hpA/EkxqlR4XhSbuDABp6XtZaP7BRkXdQaG2KGNYZAPYdLEaCeUeiIG+7jRufE8ewOub9KcUBNsJMWwUj9iEBjQDu3w8+eC8dLpIkCVIXYCUnvMatb+fMB/oTC49FC7hAh1wb4CIoEchcZUaQC1/4WD398v45Hwx1Pk1aFcOGoV4d0o5VweIOt3IVU4G5WuJtldCpGLkRauUlfHjIvYiu+f5AfX6T1o0i31zvY0EO6Q9ICJ9gQDSdFozAuSWlXZBLmyaFPmVF2eho0MWlWSbt1E+YR2+GUZvuY8yvUKkeEzg4bbUeI6JRIM3sF8GH85RhDixKj0ZErCUpuBNRFAaXxBPkbKcLROjavtBWDgMgsuFhM9yQ318Nk38isRZs7SHOPTWGc7XOxjvd4hHKX2JAQzA0Ek6JeP3z/6PPHVO4w3gVa/ZnXVWmJpEJNSS8mhbI4jdObWEyGNSe6zUe6E+r155Vi+4lerAoeX2Cy7XDH5AbhMBtrSbgFBOwZJlWl0YodN1/0LPjCs9l1MS1trSU5IEj6XKFR3KMwvI72nALl0EDlAKhgBmSoihxpW/Sc2VJhLK03cbTJ5pboF031j97jZkJaBIgYFUaCRACdAKC7XIFQfeyhQiISysjfLDK5SbqUo8MpBRLEA8HdZqBmcDduJ22Qz44DeNhgr19Yef8TngWLbTdnGMywlD6tU4TOheRTQUc5nbouwvguidbdckLe3X6OCSyHAFy218/MX5sRVbUstU8zXe9FkHM33MkqwCVZs++/+uMPT4pYGnTJQGrB3hy90ZoQpySCe5gpbBtmZ4Z4kjTRGgnR0sgHZBU0cKqNBAjozSV2KYqxq0D3rx0KkwuY/gPh2x8sUNt0sJO3ABOqWNFAVKp1nKLZQXVBU5rIEnW2Wh1KOrtvBp0lqrOpMqLaWKP/AWh+6IiaJtFyUVVMNJC9skATU0yw/pH2KSoiqTlV8bNzWKkETpVGc3pKaE4xJUe3gmN8lqo4u07FUQu5vs2vdVCNCKpTBMLu1KlZWR0SBimqEz2KTpTLnpZuKDPfrhOZyw4Amb3sYN+3c0MXyCDjuAEFwCcutpgqZM9v+P4JZqDrVuWo0zjFsox6VSjvecZHbWOgJigU7NIx+fRSpw5G8eNHbW38Cn5glVk/xBP6rrb5ebJTRq0kPToleU99qNp7fdvnkorrQBT3Q9ygdDUICwiqoxBMggH6y9MXKjBRVXpgwadVlYVUlDb2l1SbJQ4oLq4wgd8mB/hNoGY/czWpVYyVv1oxUnJqgCVIA4ejQJDkApIq06NSeY//5f8W03j53Ch3fXWLxgOvkj16i2nSUrru4j10otFRJdUdMBnIK5vNyv5YgcabPQF5oFMvKqmS+uxqG9QnjI32EhiYyn8RZUU1ECBCdlqMisLvcRfXV6AquLZRbigDWghbK4rIpVJErmIuHCgXpCfoF8ndogrWTt5xuRX9grNxh3rBsUGtk1oDctLBHeoFR74Yg8lk9+dxjf0B2gOHWjnF+Vk44gdOC1WHWlDpOHwvrLRm+clrdvFa2Lj8Z2iDovWkhZpB/ojYna7RP0feiwn1NrqN6AV9iEQXii3607kdpquT9llEcuWQaCT5fSSc+jd/KpQgSSApYWfVfUgujQcX5Uh1C/wAjYA8ed4PtjcttxFjc1IWTAx4alJ3keTjxhdFRmM73uHOUCIiaZAobmgfa6YOl9NiNKvjHZPbTcsHnqRF8YRF2OHyPcYNN6W+icdCL0zJSNTcCv8oGS6bhVyGo/F4gjw2V6Mk1fu0t61g/82WpA8uP4bLahHy+k9tn5nqy3DJbSwzJeFXsgwDAkYvguA1ib80wJDc0p/8TaFvIjFTSkogNkmR3pSYJRXzWCRp9dfkJ8z5CU1htdotjpd4B6RHf2d6o+Zvfw3WKje9eAV/rWLouEmK9GLIjeqMFz452dVUYyfJLktTXH2TZsAsQfU9J73XoL7nEl+OqG+6yU0lPGwyvfjE7ihrips/cdrLguZPHK6yBvMnHltZU0QTrcc0b4M/9S8wa+bWVOJFK4mr+1Lx5n+LxMofR6LRFz/4n4YSsQcPCu+V49vxWCr0PHXHY5NZmktjKBp8Eo4kG548tT8xlonTYQpgojQAkHwVNMPMBENhnM4AmZ2QzMKal7FN9UsVLtG4P/hHePg4pWRGG31qDC3hpK81mfI3kfr+0PMGf0syBQxCYqOg3SUCJPzPfP/n8bd/LickNomoReMBf/RxKp7w14cQt69AYZgaEVx83UgyP/AmkOJFcygexl7KcTCfzwctmupCCaMZAIDbKsxeSpkMAMOnYdpkqhxPSZg+IZxqafAn/+hPRepbQj4rPUyBmzpiO99K6YVUOdd3yra1KymMcJIM/zuf7cEDuFbQ/Y0PASYJBNUvE/35UNPU/KnP7nJBB79Rxje3ij37UEY1zUlX1UmYfnEiwkmUSgCm2Ou2agql6v0ikJm1Leijajn/FE5qGFo7NmHpYtOXFKdPwx1kypOEIyPhF/i+mgdfatKTEczAfwHChynKOpraqivHaLok/FVVVWJ5QjzlU+Uz68pjSv5Umz4lmWw6eXVUNZkJPxbJZFqafsAkZ7U2SdmozVAq/VAmacQ8pdmMr4pJPbwBmsxKI+Dc1YhV3fIzp9cOJIBu8JVPAREzIoM/qksmAIOhFED6fTyoSCGwPFDL94HVCSZRjnT3UZzoJBkfPNA9K7jxG2gM1sxY9AGYW6N+VDHxZq35r7Z2yy+XA9W/XM6nf7laqLWasVyCzmhzPB711dSWB+IxYA8TRc+CAkuOkvmsRr6sVV6qA7oShrbg1ff+WKPvob0gyww9FyaZ5QQlPoaJoTJOspTqogGw1PI1m51QrkmQSKktIJk0+SdNhyk/SbZNabzxWrl+e670qfQgJzjTaSuN56ThPy6XTdPYTRqP7oKbNOKjpEOVFDnhkUafKalU26gDSGLNDXQvh4+UXj5zefXvScEx5T0tBVQvO/UvKycMK4NqCKR62aF/WTlaXH5ZT2wNdVV9kXoiNCCNn0rsYW6VGSXRWE3YJ0my74Sb/MmQT87G1qg8Lfl1cfGYDPm/furDu5+ZrOpjcNGv+cz7c9dq2pn+6quvzNYIBQebImWKNl5JO9IFbR3atlb1M0DMjLiR4rGWREiBRX1q6p2wFGtcChZ125KwgDFoopBY1Webqtt7xUw9VXStYMJAq3l/8xt8aAGh9+JFOo1TUR6DG7FGb7F5sGADL/5jIXPhJf9aKDG89I8FwfHiPy81yjQRj0bRnH0bA2uRiActaHksz1IN6A983RJofGFBnfADaEpRV4SbfdIdoikbXxg/08QPvCb18wSsTIzptOoWJoM/0wZZvfKV2ZIq0b+yIr7/AKp3lEuzzLa/99XYLLZyj8UOi0FHua22BihQTqiHVUSEgmKbSgsmhB3lbtqGEhUbiSb4e1gOicsRcK3c5TZLGZKznMxdqq4MyYp/cVRzeSr+x8jzUNDkMEsKX/u+3abtICx2AH8JTEV6ePb7eBwE2EozVmlMhM1v0T87aZq3I8uw+WuRA2GOiZr/zF5ud2NRnGJg498DV5gk20rBAu4LxptM5k/QJyOK5HcEaali6FmBr5BqVhua1LMyX6oZy5ieUYCf6/pNPbM0RwKN2MhWq6+jUvoidVTPH2KzH7EvgOQ5eKDmVunlH+U6IrH4KdXkw2flZP1do1oQasdX2kgFQbWyZDaCEvYa8aFYt04apywxcKW9MIClsd5rszz1R7FO9XmzV0qI19B2tUTmFJqVNaso11yEwJZwytec+J3J8wmdVmKE8IZDueP0OsSpjyZ94eaacKrWEvZFb8EwqsaMuH31vnB5U6ys5BsmePz8IWljN5t15MB1kkiOsEiKMKgpIEVjPaFFuLz5E7jUECQsEoMUJ4W1mP/OZCt3OsqQ61HXfQJCUEF0qiVGUYyFAUWbL3YbkrEiWNp8YdsdeNoIorY7MY2FRUxtEqp03uE3IqubfgBYxtbvk+SqWlyvEPVKHfA65SE8A6caB0btRnjus7pyHLzMVu720kvzpya/ro1faUMvzWa/r05xo/2kxkoXwPi8JdXwPbATCeVIDBnFmkefMZ+94DfHjNXyqv35/8SyHeuYn8OC7Hk50tVuFkeXfhesZKMR0HI1rRGYFljivAglnjT5IzGjBQxZyCvBbAlHYCXvNRrpZNE+LdGnivm0W/5MVsxkXbub4UhloN0MRjYQ8spBqHJuc5CdHgY9yeX28cCIXA5+KpXKP8brVI359oF8dg4asws7/N46v9+utITFkPfXVE//GAdzYDTA+hxWtKmWpBo2ZTn+Elgdzyq9PMlfr5GqGXJBthqQg8MwwkgvyPFLF935iyFsRy/IloKNE2GORFrpBblHjjjBe/SitrawmjsRFtnGn0gULMBqEmFQ5rWImngJSFV/BE2L1OCnEpZI8Lk+kCZFAqW6RbkwvOZvrbVl5r+2wsVLvHiJNeHq6JhoWX0Y+pJXXeJSC7pp1tRpikLyXN6pIOnWp9/4TM019trCcJ7VDBzlgwafyYEy+CEG36Qq88SPj5U9Bc0AiabSHbnNR5ogK/lUjCOqrh+Tvhos7/vpTLieBf+X2R3BqVRdSw9hfpi1t9INTNWrfmWz+etl6RfTm2P2VuVnx5O4JUF6NjbGLuyrbnAbu8xwlo4pDyH3rnQs9al0p+pJ7kT+8h7/iuQ0ZXSl/AVe9AzhhcoFaER/ojHyO6CG5AU0krUr8Q/qfHC/pjFSa0mEfLHQM8P3ofpHz5tNxr+Zyv8f5t78q60rSxj9PX8FyeuyJJDRAMIEh2KlktTwOqnKl6S7vvcSl5cAYegAokAeUpbXQmCBmMGMRmDABoOxGcxghJjWSv8nVbr3Sj+l/4S3h3PuIF1hp6q6v7dWYnTvPcPe5+yzp3PO3qV1ru9Amf/xCP91lP1Hvemkf3lpWd2f/uX+A6cr+u13N777js75f/fdv1xxuMocoP5jFbvrAK66f3Gwd7mzjedOUEVniD10bYKlW7+KqwVO0ViZi1tDomUqaDNuMDAL0ZbWHNeRLOrb6pz/UV/mgAYcZfWmcvhqwOGq+Y96Q+VB/ljecbur2Yk8khZdmeOmowxPceNfU3XmmVAESFYwTI+jjKow3zSXBebZeofZI/5DrA/+Z8bW8W0FE3YZsKoyeKzkR8m0HA556cR88QQgzfcVkzwKNfwaZj7S0sjuNVH8Hf2lohFyuBHC2BBKSbO0qHM4arB9w7cajdqWQ5evgMnpIi+ujdeYfJIP8nyEVkzcYcYF6MOmG5epgjPsuh4Cq7DkLV5FK5LYRZ53MZzvXESi/Pjfvvntzf/7D7+Sh3vlSm7u8NL5t8Zmuj4GTxXwgG5sd9f3fFY3MacO4qFU3Daa2sNwajMvnNVffOmC2qIM5u6iMiLn8LMeZfUFFvP5v/gSeMn5KhbGvvx+r7sZOoMum7E3/IvdyQOrkrEQXH6Cy89wVQYIrkABXNrMee7ZKEdWLgZX9nyADvvGcE9t6SnBJUHyXQsQSBXVDNI1BsmvH9cWLI7KQv8GSAFvEZDUo1fqziNtMwZ1waYrOlbZZzG87vh0y+mrNAFUJQCqEgAFGKBKOUaC1WLZD2mIcCtZPLThPIqucCt1fxq7ivdqB8t4c3+8V8c9Hx6t5yw3t6+tPcEsGT3bTl+VCaQKBskvxoif2+gkDQ+SwfUJLB4mL4FVTTNX4ZdgcVk9VCOHtSoKltLfnUnN4GBtdGu9j5WRXStklUxQFYKgfH6GrFJSlJRBPH1MUX6Gi4dLp3Q8SEZwcT5Dde9EfZhw+gJFhouPnVH6OipXnUfqGJCOIKuUkDFhVQasm7jmNf0/t1MGLDwIvf7dm2Wm+rb7ZTrz/AdZuWkX7GfxX2f4nfZo9H7eykWJjf7qq49//8lvb3768Tcf195/T3JREZxIS57jeWVY00/AErkLi2JgwqPOrHtyU6tl8BGsk3sY0WBISbzJnp0oiV6PSBhxOqmcvnCqUycYxsCjjM1i7HKgo67v8apxwG1hLpnUOTSmDSeV/hPBN0Bn9xWUGqF8IDGAJzd36PQbnBhK+7m0sraWOcbrDNrQNuapJdCVsRHMRzEw4awy1bkhk/r0jwDgHBeekaRoafgascV8NIBw/wjgbMbXPDYezs1D+Pq9v/BoLy7gEX4VwxjlycIuHv2Y2lMGeanZIo1Q7O0rBy+U16+15ZTTL0cnH9/c4w0oSAch0iinbDGdvlCXHqqj69mjRcIUXzzZJBwTSx6MnY3HzQ0czUPjUfr2MNcmKbf6zOaez2TPtpXRIXV6+LIphp6gsrqxqQ68xMlDhmdMXj7WmLX0xavswQ4UBZBoqm2xzg6NaC+O8UDY3CEjk008cVZVFuKOZ/qO1plICXftpA/nF9/AH+V0R0l0W3CnwcJoHNr+iUHJO8f8gYfG5/8FByUqhrfWP529mMIYHBdPoGRx6kb4BiYwYen8Y8ShKMraCUDaq4z0YlC3k0XCl8veoNhiUuGQ4aVphLShx7AC5JzD6vRow6PwRyC8c6zOLgNBe/gwNmJKuUeGuZ5yEVeH8agkxgssQtAXZxib7cUFLDpSR6qK4ImT+gzPqSmLy1iwKEHzASIojgexoGBVpUBSZAfiOBQvdgARnk9CiPBKdHv0G2KMHlOtCKFgoKcmJtSZY8xCs73MjgGKulJ0zSKKQy/wcNr21iVT+fgcm4y/zqWecUjRt/AqxgWbHR1SkgeAgkQ4n4rVhTRQMbDW3OQ+Yc1JQOCFyHkGGhF9QrxhTrPrfcyn1OVTdXgFU0PDYBCzoiBfxKeKTik2zUVyZ+OoixadVU6Jw1HUYWxyyQ2a2OIo8wE3AXPPdvZsF4epqsqMMlGz0FUFNbN+BWSvLnZLXq0MT1OUDVzXiDawJE6BTul/58cpjypNN9I5LedLZll78grDWe/GlJkBaLI4Z2Y1FwYJuW3R1YqRReMD2kkCYxifvQawCUnzlO48gn5wYuM8paxqS6web8gMLzSlO48ozQSuRGWkP9u/f+0XFDxrBPgvSFltZhakTrEJne/ObW5AE5wu6G08eKQXwTidxoQDMBBFUcyk+tE0gDmJ7WixLUARGXxVoJB6lb59dWYWqBGYlpkHY27Y6V1PbnVcn0RQI3IvTnT2KgjXzJIvm0NgkTCHI6PKLiz74+IrFakH5NvJIsYkTK/mph5fMpMLiUxqSMQiIhTU5J7BlZj1sh0j02uTjQKkrfWkmFjpBSbJWpyh9RpPMbYwTCBg1HQc8w3xtAZ+4YT5ZOqnkMUFyoRuC2FS1J5RXPmw7ExKu4GwURQsouQRnms8mycdynaRUmY9WeFUG3qNNmbsJR+sdF6zndnd3MICaBbKQppRpZg1Nqjih9F1bbQfFSWO+5a9WNJOJ52Y5O909eoliCr9SaXvFbbwLJ2bijn9Xuu86gURlsdvQL1CfSjR9w5oAgkAfSXfKOnnGDW170RZWnJes9GhtPU5xGpwFYaPlyvnOlnsRUwxSjwegqW1SuHiyzhPJ+pQsOrGRnIL/QWEq4NBbe0CyYHVBsXfMpl4GHx+AS+y7D7EGRrdKSJnTIiaz3Cja2NpCcnAiijzXd38lYrESjdnfKOQPnf5+ng8JVD2cKAOMcecspoIuaI6D1ndVtaGX2Copvlu1NMfPSoQLnrB7MWR+vQ5d47X9GFm3qL7n+zAamVQtWRS2T5wVlXbEC0w+RFYy4PK6WueSli+gBHeEniy5eEpFRjtxiTVBsR0qkNJoF0UogtLmDzGHkl1byB3Mqc9j+Fo6Ya+DZLK6mslPaacD2VOVtUnR0TexVQjcez6fAg54UlCezgA8DmveW30hS2MXKtMrQLj50nbBAuq18PvdfTEI7B7IVMQRRL8BbRqzApIk62ebBy0pg2avuoimOU2U1hkdwaYmTbwVHt1+hbdQIudK6MPlf4hXI+PxpSx4zzciECFF0QqBiAnk8/x3PnDBIuWtYS2doSeDFyWNLFSu99Q905AUOb6x8oKhKXuMYEGcwt77P0jZ0jexOkFRQRL6Gh/QEDrr7oUvbUn2OzqSHZoDH88GrMXlgvP0Cg+mdSmh5mlMi7ayxlt/ACPdykYbLqQ0yTP0WoanIXmBD8tgiJ6oM4H8O7sClqzxE4LuI2B5+MzVGzHE8wrGTCnv/oyVFHQSD6DfqV0P4BquxZBJGsD62rvCzXBngYM2T+1Cnr8IqhAiK22lBTYUiGGC5QhLNF/giKyAuP2o863NeXDn9jvYFKLDav7G3irEye9UGswEKSa3C9eDUdfRLFJ11146Bs+2CEbtaqYwUZeSOEbZck7tVpA0fLGzGdff3PzV59/KpzaTUERYiI7sKNN7eZAOh0eOdwtDRRp8RzDHOBNnYZwVwRdpp2hO3QD+3bH9+iqbAqHG2vw7t/t9hbKi7Cu7W073Lf/V+QHfv317aamGse//sbhvoVFHRzkX9kdg46cAe+//saTfToE0vgW1qhy3/r3YCvekm8MdWEstokNaLEMGvrX30C7IMuzByva8DbAmT0cwsiKc3vqzBZ2KRyXzeHOLhGAA0b5xSuYcdIXGJ3xUUanitGp8BI6FQKdgEBHIqNsYQsCGZ9f4oIpOfA148PRGJS+JL+jooyFv1qioR3Hsj17XIbyjozg5mD8EPi7MrSUPTiuID0FUOUySnxNib/KnExKrDqCXZHbIqCGNr0ASOXhNWHBy1/JeHkZrwqBF/pSdcygGYFZpT5LyuqBCS0tncYIuDtJzBG29iYX39S2XwsU/YwieqxNEwWlMKq2rJQ9j8PMODHYMkwzFHFJfO7IGCQcTCE7sZIdx2g4Ep+RfgvZVQYInyqBT3XePEHPufgjgY0+TSqGfn8k8RFB2R8ncvEL7o4/mpDx62QHZXLdy8r4CIYSknOB9sH2AajKamImu9urDm0o033ZleGyKu8vMOpB4oVOg6HOel5RIzsYJpJCFukr6oJRCwjUmAQDArVrhahR0GCeKB21kT56y6jxZSjOcCZ6HOkTqFWKeZKY4fo0FTQjx0GKRKI0CjyEjEzPUCGRo1CDhF1u6gRGieMyMXZ/nX/0U2rMil/AQopV+UuMOpJLTKdDhHLATIo9pxz4Mje1ZZ002u4i1Bh+BsoGfpw+isGDCdDWY7D6OMOyxOvPt4OdnT8QYpnTcQyX1N+vLe2bFtnmIWPm84pVxqjhMkfUKvNRO0mri+MFqK0+NOGFCdJO0trWBPSE4ZTy11e1XF/qzC4U9GBOphOw4t9kTmay2+fqzBkgi+FkKZWkkbwT8GkLdn4fivBEUdypXLJPSfVIZMY2LSsswLhUBuxXGFC6tjFagAs2x7gIsL0Mtol9I+sbeVbmpzQb/RjAlJrKzY/xFzCGlO4RGSAa4K6HaQg2fM+A0xEKnKrxNQl4ckUnsUrLEmLI6TigGXTtFJTCN5I5GKwuBYQkoNxOAB0wTXDpTGow93i8BLSdTDqNPrypHXU4hgIFtJ7Tqez2loS2MRK+G+pkYF/s4KmPl3PKypTOlwcsfBmJ1QRqvrzBqF+LmwWjjM0JSC2nVzzK2gTmQqKQqtnDIxQr1DuS+kZMjU8o24cgaB36xWUQ+ibB3xBqbQ0y7JwuFIgkkxrCi7CbMzonPrKMdQUrAIGAlV35TewKbLhCZqxNvkEBoJM+aHnHB2BDoXU2dZSd6ZfVLAxZX9vqzhjS0uZMFtPQYF0ub+Ff688wbnTqABRUKz+uBwTCYpL6sScOvSZRfJGyLAUpPKuE8AwwipUSxfMkuaitHDlzcmbGL3OxmNtbwNBHC3sI1GGfhvFoCbkKsbR13GDgHw2z3srgwXpVdyfQNb6xr2zPQ49KegqnZWMUPXMzu9A2tpoelxjeDXY28kRyKOCt56i+kvpsosbhCeu68ROivoA9a5ZmQQFrvnzN52Lb2SmyVbYvMufP1aU19MA8fQgwYZKlrSlYUqhQnPZoL3eU7ZXc7LaS3tI2Y9mnWwYPiHTxdJ1MqMmF7CIw9KcSi+f9VoqsYiykAA3kca6Rl7m5JfvlfynrWqUsTVS7CFOgNEycnjg73ItOdSM0PCDR1RxsFIKSkiWJaHfJJ8rJoBCXcz35vKxCzIlfyJR8bE4Gc7HJ/DlRtw8vR4ZjDIJVCjaSyOJkzdOEE9L9XO1eRtYxsYHcYyFZUuaTuDQE24OtTGB7A7lHS4C7mloGlqmmduS8TO/oyFRZhEqVEJAf5hEYNELp8PKQwRYZGbxe1HvGfWUPd5FDr/VnD9bzuESVrmYnDzATA9VCjFYXQGHDeDyyEdS9X85xBPbcVHf2sBfXU29cHVzTSQ8U7UZWA3CJ7U/DtGVONjnCpER1atu6kKyKQFXgXXQcao7x5I44RIW4yI+JfS1qTqV1LjOpSeX1E1bWPCKPIXWD2VRNScWMTEe0rFp5Etl5pcT6MVzg9kHmdF4Zjetc4tg6iSyyKgVFVucjByox1s3jEvjqLZqBJLIKmJVM6lwZfMJpxnjaOPUR8eot5dkulDTE2Ne//dIkxuo7g+0NzTxjRxuYyRizFx/lKzqVFpOvstpe385NpmFM8tHJzep2kQJ2ysKuNnCMmvTqqZbMk1m+Cp2vD8EUTTNI6GWa2tbOJrSTBebr6tYaowgjAdpNJjWfe7posPNb4XZmHZzE8mA9e/ac+JjVjhVI+astc5TPybMXmJOgAClsThDg0UbucR96T7Zn0ag5WC/QRH36KkMddHUd8RpOI2DQ+PgTZXw81z+GXJEkNdqC1E6BJQtNhDtZLeUk9Sj1pmcuVfAqKk1aU75qCvWBSxcY6cCj38bg15XjOOhMmbNRgBXYqjL4UhnelCmIh7lh5v2wkvzYolxIrbqGejIBWrDkZAWM0CqjAtX2a4iZU/78UIvCwqNetI1u7TSdvVjUnscyJ2+KORuQw5H6wyyTyytjq5htKTXK/AUZ4coJOk+edeOOylhK2zgDUa3b58HbrWKSdh4i5Y6NKNuLubmYxPGRIMAKiyoRKCaEX0+rSwuFBBh7i9gii475GlqamP52RB08QwZHYJU4aYdnahv4ecmPRyUgn5n+Kv7aPRmAMUIMT54Aq9c9Dw3h1kaTygs6JCYD7DtS0pMSt/VBC25CJFf4iziJRN18NWlS5xh9u7npfg7RiYqb3eIyPA97C7nXp3/rjrF9rmfjhEaUxVlWK/GQ0iKuNZhj9c3zMrPR19LZKTRdZjwYEHR7J4e+HmHEPmHk/GLiqi0esALRBYv44UDBxGFzb+PuVJO5OzK6gRF1ZFodGRD8EwYBSHllGISvbkqFxZri9PTZ2BQwBYwqmNqS3oVJi2uhisXuNaGo4zFFK9tLbNroFybND7Pqgdn0/LE685gpvGBmKnxW5QJzsh8ecUVcTWRZM4fL7vbC3AJJYkYbYqisaLgMwfXpV78xCa5Gw5XC6Tg4YrWuZKzZOVKKCS57JcPkRTGnD0ETcuqk0Jei8xDckqewpDhXsZfq0StQNXQfEceqNntarCqHnNFgY7hNuPnoRiUH7RaTSSlv7OyRYlJMnZ/RXhxfYo+IcKuUu0qGW7Kgd01fZRR0UOwfEx/gHYo8L5hFsbJHsTkc6ergBYdD1bvFac8Ejo83dBwrrB5nv73PSI5Qnqq4b/jCOG8LDMXoAPyrDgxRJKkiHjGwAU8nOXMw5hEbT8G8qkMDyulaJj3v4dzCsFCV7aes9+PEbsTAxNHRw6OcLOhozpWtw2zPnvp6WRLp2rxlCoWyWFFMDlD1fN9ANjlkdWViKGXaWtd2+/Nw0x2ZyvYA7rJNvVG2j6FZzPHaP6pNLYk7MxhXb5h/m+W4tOF8AZ3rmPxkyAA2lzD5jOEnk4IuYDFprvntTRp7fmnykxk5l2IvgeXYCQPDnvlb9yBQoba+CgxGSz//W/cQ6J3Z7VTuxWluspfh5ImDccC8qk8XhfmwMarjd9eYQhhcCu+oTG7o4uDM1pj224sD9isUoDe58RY5HpvSTiZ5fYDGi0eLEpugcLFXADMhJ4eyB6fIT9m3lUR6REBHMK02Ztg6TcMM6zgFWyPScSWD/XJwf7HuFjYsi+6adZsnX/3i2gVYYWtSThixUC3GmdC9KvwG30Q4OcUtpzKDlvH80sU2CDtndTNMEcxbWdUvPvvfX7pwTRqLrsJk4Pzblzc///iPdO2E4pAPKhfL2Z15Tn5OpyxgyaCfKbWG+/7d83Q0K6kkz0B1QKUvNiUT804B11cTM1r8TBncwFPKUCy1CCUx1/zFYrY7nuvu0842lYFBLXGoDmJiBmX1oToDOvDA37p7jPxwg7hDmn6OHfZsFgCBvW6fc2Rn3DdfTCIoPae46tIreEKgD2PpISibi9nZMXWbovZDS9OPdVDUwVPdJcS+HzK2nhaAQqkbL5TdQdoUzwNFnYyri90Y1nl7FS21swsARWi65yvK2B46B3CvdApzr5+N6N2DjFcSszw86kI3zmP3vHY6UDgS8Vfq7gRYBNn0S1DKAJoCIDB/5+g+oJtbfIJnA9YOlLNjdTimDQxzB6INAGU8gQXOHgHpAMsi75Icj+EBPEkpZ0c7g6/rhdCQHxhv2y6iQwM6zz4etw4M7qwv7UOXued97DtQ1vbxPisomHwKgdpQB7pBAKoPL/gRgV6EUQTLfFg7SQCyytROJtWdSZ1gCr8E0HhMkmC3OvI0e/ZKGZkhe36NjJSTzNk04M9tIlDncUwbNzinPdswI8kjYkYVKSG+hqlWn7FLm3E2PNl/+MOnNwvXCYLybEkZH9ZenyjnQ3lTMp7ij5lUmm8o460BdWhNOKLJ/ZA5Rg+4Dlx2/bkyNlFSEfhFCV/ExCX0+BX6NGNb4njR9jZ6UFYfKn37hXOzuqAcT+fmx5Xhi0KAFjb4jjQao0ujmB3w4ZjyellNbGMoCvIdg9RVh5Jq7zFMYXakD4eDfKugJSvnMVhUOqh4ymg1jX7ixGHhgiEbE2My7vTZDAymXAM41P2HmIXB5ONDU2SlG09zpp4ri+Pqcj9u7LJbZgetZmPxTL3G9+dDeAahbx/WevbiDNZhASiiNqxdOoxkBSWLq2mWmRcPL0yIujOCdE2PzIR4zHmNYjLLk1XTMKzxMKDLcxeT2+UTD/qPCkmHRa2QrVLgmrkKr13a882cboLuy8HOMZlgfEgdeMYNwAgpu8YKRqfr6jp6V6b7AGJgzHhcezdmNzCoqUCpFN4VBIxk92gyLS1hx0c7mfQjNAIZyOm+3NwSbawt4vo/HcNz9MxM6JOyCxO0lUv2Z86eKfFDtlfwzj8A0ZdUUzBUF5aBQfvEZmDoDjKyytSaHQmzTiMUxL545gSXbW7yPPdkRIkfMeODRQdrh7eqcMCG8NSR4IPD6DzRJT+oA9pmr9ThpIiKbWUf9SgbC8zUM6kBHFToMX6IMoUwKRxO1rW2E+pC0gS3eD3+UJgxNCSABqrDAAf09HQLQeTgx3RODI8nj01g+L+VE2VyBHdjKF0DnqUHSh57lUv2oeOVNE2p4p1gxtD46+zIs3z6+/wPn+hD3BDErZaN0ewhnspzuMMdmCiRT0OeneCOz0lMnRK3DNTuE9R442slV/3eX/x0toCq3y4eQSwpq+RH3lVF1z2RTv8YtML7SXxmJnuwpA7F0Sh/ElPnJrMXCQVTpo7jCWtoCYTQRS8ePiJbAX2T58d4AXR3Qh0EGTaFeKAy9UUNBvkBbeoLDE4c7qwpq3R3dIZrynzysBUsg/6+zEl3Jj1MW8cW+JWlNHy1IuCFR/iqTu3gtldsjSdr7wKmg0+RCSEBEnlqQ28YhBAiQ20ox/voWZ1dZi1L3X8KKo8BMeYUMkHsJYC98q4H8NiRcZRABcDC2OYN9tVqy2Bf5cHWXm6p+2fZ7mE1NaU+B11rhnVyLLgx+tNpMju0xg1kj4a15YNKLwsXlaxoXMf02u+FdYuDP0aZlAc3UGVafKYureUeP1VOj5XB859OYzpOlWacrlYTUld9QGuIGFEX8HU8p5dHXSwAcemcD4lTi8Zc+AA/lBWwdg7OsweHKBdBU5h+rJwccaJXdl4zIziJo4SaesNNmrUbZXteeU3UtneCFtvINJTJnPWh9jD2DD3Jp8vZ8141/rToNJX5LPPEChJodcpwWp72xvNQcqp8fpwq9gKiLT82oTx9okzMgVGLipXdGiGOqY6uael95vHa8EuPNvjKo8SnPLnjC9QTCQ9lcAU64x0/tLsuXua6l7Ira9k3+3wYA4X5AAZQBuTMCKFbugAjfalosV1gPDCE2QN5+488Dqga0mGJEjwRDKDrVODRlWQQ0lnQBcguA+NWTgm8zqS2lJM36hjofdsAF8px4FlD45nj3mz/PnA3JIv1OcyxCXrWixN2ZdG+JjqPYZKA2WV3N3Jze8rRCm7jbs9lDxbVoQFtMwaPZvz8gcKFVea30CDNfz4NqnOYIzx7OAaKbQEN+gFjBoor82Y4U9z5olDSYY3iudtX6tYzdWZLXUmg4UjsDsntdTxzDJxtHi2R5CyYmOp0MntxXJzW/BZaA5NGG3qtDO6DANN5gnZygOr+1I7SnwY2HMjjDBVMU7t96uBkdvRIm3+oDG8q53ilRplcU1K96pNZJb5PPHAUNRSyb5R4PIMrbhtEvHLanR15lB16Dr0ilaH2MCJ6TYyrC69swPeWYzZuZAAV1tWSWsvFj2C1gGVQBANfPgZVZkrDAyUjr9lQZ8oa3cC83iQ0Qcxn49PQgZKY0E6WYJoQ3tEhZH4waINJICIWM9r6jnawg1KkewNUZ2QXi2usnOld4Zk6K1npyFUL5KpsuBsYRDDD+ZSF+9sgVPs3QSuVB58EfcnVX4Foi/XFg4BcafUAZJNGZy1KruI5XuIQKAwzqV7W5PBcAChj42fZh8CLVgE9RHtwGZgBc0WmWv18kwWlajtOUCHPY9OJQ+n6n6RNMYRaPx+JurfpTKFkehVeBhSRZXUmvQATApYalMgebMGQg2mL50hob9yjrK1lp8+zowPATXlPPPf4IWCgdJ/ycAIPUN+8TXQC9JgxmQKsQQmJBB9OUk+nVOBKB2vZgwMx9KZjVuzVgXHPzb3BaehL5taOBEXygflGujSN2akmgfh7haOdjmPQpco50MYA929/FYxEWkNfR4KdkRvoYRi8oNvUs+g0oh2+7FEvTIkdKuV+q4B570aeeVmgp/HxnAIuRgd4TN9oygQJ6ctLbnejnmY+5sOeHWRuyTSvsOEB3Jzfns/1j2nD2yikBw9R0zl+kz0cz6QTmdSuMjoPIkbb20a2QieHDL530atNzeGhBrC4L84wRBaZQhbNLfB21U2cN7LiY9bbJEKot2nrL9CYI/3LpLfxOQO29zKny0CSjBAqRenndLAO9T1EghqDBrIrK++osbE5CLzGZtjLKqqtw371Gg4774wObqAl1N2bSa/wZi9TG+pqEwrvSg2e4bADGzve47NiZrnILI15GPY3PMoGCNtXMAXQtjptUQAqLMv+6jUbPsaOgnzaEo4D4xtd5SMGXoLXLlDXeRLDLWxyCrDXwIQVCAB1+VTbXgE92XykSRjxYJutzsCiQ+qZH0d1YGwi27Nny4Q/tFPH+AyJuvcYg2xJ+CyHO0ipZ9VMstNtMNyXcj3dYIOpM8fsdmElM3t4gAdKwHyMP8Ihxx3fOLrZHuJWKEwRHtwBDnmQsqhXkpzLvSwoyiqkCuKWV3rV1DIaxd3zOpQSLBbh5lNG4vQgwQo83eQNwYMPPX3K+AS7bXhfPns+CUPIBxILd9jzfCK4fV1EeZLQm/Uns8uigB3xsYUCs3HmIUCvrM7nprqN+QCBtTkgrMT+bihQwrd2SH/HMxp4AAJYytOJ7EUcJdngU2VkGbBTFpA6uD47ttlqwYPwh5jdEdoy85YP7ViLX4+DQdsZ24nMxYqAjRpmi0+nFWYzJgLOxQ6V801RG2Q2MQ/DtYIOktFcz3NtOo6rFwzAuZO3GRQGu6PZVpKrylq/lTIqdN7No3c1wJyi+ym6BSYfqoOvxEb2wToQJh7sWdoC0sYWd4aRU8xN5mJbuD18Og/2c3ZngNy9w8RiDsl/auIRFqZ8NWBIJV2JTi3bzffADtq+RAsF801KdPINn+6w8IVJdX+DTR8+zISQHa1lB9J8tAJX39FrZWyWFQr8mupRpy6U0bj66mn2YvRtSrRh3lDzfF7IrNTobKHaNMp4ZMDPEmRgEvc1yJniAQajHh55QHfGbIjUFGqmR3jwg+jhwsIPqoutKN3gUlJ95hWfN+/MV61HY4rYWNrJGJh85kM2YGxQCrUnyAv44A4lnNJFCOvUlqnPg/dqhQ0LQOdcIQugLUuUzGjFm6gicxJDJYF0A4PlGf4jXS+R20/EGcZmoQZvm7JeAuMP4BK+7I5SgLucx3VnH9g3Yht5eFkc7DW1obuZxNbzYUw93BTNnz0CnfPdlRIGE/4DhnCJM0li4yuulJgdiXjFFQTjeQw3UIlvIwY0pqgtrw3wUXp0dZKC9q5eitxCCvnpalobG7EZfYOzCHjJ6EJRjLeLHqm961IBBtD0axPo0V3Dg0S6kMFseehZMnQT6IznA8uYvMTKyIG6tXYJu6myVUlwh7nAtCIKME+zznX08wM4+oaSwrbJ85i69RT9rJJ21K317HqfMviMQsVKemELivZ+iSWtKJMbSv9iNjYPKv1likke2+HRBH0TxgmJRFqAutj35i0A4Q06BZvp3LzDzuyOBb6HnSke/RAFTAi67E/WtPNREP/a1ILWc6yOPBXnbGiWLMI+X1Px5QnI2S3c8CFfQIG+xyDzpjIXAcUzt/iYl+fuU7w1yzQ0MKkOoC9HO32h9I8RTjuC5RNxiw5owx194HN7yvmKjRRHJ6+djSR0kj98efOb/+fLz4gdYYjhrraWSLM8rDVFZ1/ogjim3sA+4kfymFJDZ7ApIq+QiXM2DorM/xUdcnK3BTtvtbQDABhgMBzGAH4DF+romtIHfONFtjuO17imQFONAXZKAvc9c5Nb6ky/2r2mjEyj+nUyofUMZFdmPVlgzStP0JG0fchqC9i6amKcdD/e5MdMY5ZU9/Dj0VOGPD/17eBqtjfF+WSZHLRnG0qimwHCZJNuByPEAOEBHVpTOELB1oZm/ZzhJp/9orNGUBwPIr4e0seG35sGpdIYlEq/GBRljKwniqenLPeoM2d46/wxbrPzpg+onNrWOR7JPcdkbTw0YCJn0kMe9j1pvVuYzRc08qluMDnZ9DdGxT4RLt9KXn+mPHokEmTuvcj2rPItcdzhogTCuNkT28H9vO518VIfiYZgU0i/ZLTLI0GrJzv8BnRsPM6Jp10G9mBZ5Z736cOCZ/XG+0zD4jUNS6UYFph1UBF4rtUFMAn36drtQyX1HI9lgB40e8Ln/sEUzyX7KMTMqNa3BFVys3vZ2CAs7Fys3xiG7MKC1ruKV1tHSclPP6frSniUHjhFdvA1FMCAWa97cvE1RD25qcSncvEL5Xw714cO6+xuLw8Jbhz1PIbWMqk9Yzxab9/TzxyN8HEkYva5tV2wh3A4lJFRdWEELAntlI/iihHhN57c9BvlcNgYmECVaWCqJL1sg1oPliQeXsTkhqD4jg0rfXgzIjvYo6T7kA5mD/iABLqKKFvwDlhnyvN+ZSEhdo3IAsBdsZFpE6UAAMBd6JoLQ815AbWTFPrPE2+01VNAgDPYa7FD7aQfszIOvoT5wJcU9ib3/HF2ZlecrNcHpy18uz1iPvxOp7WWlfgZDQyF1cq9uLCwlhc7GI6LOYyJXEyjUvGhGBXcEx1fy714lZtcxn+foIjl++MUWAZ6AqU4fsKGEEh29clTLX1GV5yPc4/3kMEOTeIOeWI+t9Btz1KAn2gD/dwq9EMpF4fR5diX1KY2eLNUj+wM4EB/6OibeYwvCRmQhAgX8J/jhyBdjOHpCN5tl6Mzu6jz3flZ5ehIXezBY6l4OpqUUSWeUs4mwQIxRmoAjO5FjzrYTZFIdfoxMeFKyYS1s1kl1avsTnmQva7G1ONz0Mp3MObT3mNlX9xL+QnMnSm88aBsraIxH5vls9viSA6pLKgFg8pyesBgYsC2/afGyGEu8dhs9uJY5HDEDI/L6HPmHOzxEToB71CGL7KpTaYhGBvelycn+jQtzkVtIMHriEExZ3FF8fX//uH3hvhq6gy380lAntbcdL+Hp1ZdnEDR2B6pqXLX3/6BDsi13W6NsNoaCd6DH96ATq0tfMQczYPRHaYYaOun0wSsDDW9qaZWPHjq5tESmK2Ur5ia9vmpbcqNim2TkiDarpZtN9/mq+XGRMgjyeuwTj3ZkUcqOtou1IM92SyDXOHXm/XrzVYa3LhDHGKlK1eUPZOZqEdcoJpN5ybTokloAJsMGE0GZJM+v3WAv/zqd58YI9wavsvjSz4KsL1A4DjcHUL9vxNuFZppZ6jj05oyL6hLkZYONGaO1OXT/5zFUrTgibGjFk1P5LZQLl6i3MqfA1D/oTZuCx/GqCcYVa/syevVe/JxT+z7JK33yOiJzBrqZLE/u7Ii9qf1KWm5xQcsYakjtcsbZqK7CtGdt/xaNXeHvf75q1BHTQUosRYEsTQt1YVu7vCvA2tQ6K9zcXoLLRPP1ru+08LTlnuM12+0l0/UoRHRbVVAdhsQ3V5FLEXPlYU9VwXye67Ue86cxHPdINlGwNbNnC14xFWUg3WHdba/+M1XX9/87e+++kxOeHNLZ+hmQ2uoU1yXobMoP+J8gHGTPQCT+iLbHdPGthzuu8FboRqw+qAsEMjBcy25jdemjrZzU48RBnVkKds9i5syBCeok7EjLTlr2AN82pO01ypjbrD/ZhniRPaPgdgex0Fqq6PD6tICyG7Q6AUIVQIEXVSCaVBJfbJ+gDc4Vw+00f7cs8fkC5Beh0rRP9KVpf9bt+X1XNl/rrtbOTvmOLN4aiQ9q2zP5fcP/HLmJepos0+UoUfawVNk/szTB/CyEg2KvjWaTBsjURSSLhiJDutM7J2rc6Nya3gX5leAcU3OxEUSTykvj+BIXK2mgUD39xGw793M2SitLkkNpm0ufS7yGMK//+7Lm3/46tPPvtKZwp0wmF4NrS3IWRzsxwazL9d9oiTIdB0fVYZWaXwiLRFMWwIqfnb7aYnPD3R5potY1r9xjCiZc3ZlTTt5DOo4JfpuD4WkfRJlHbwj+APfZu/A5V8h42OkBtTZNTzFlF7NnMzRrgoaVdnDZcEa+SADnYEwlmHYb2CQGx3DCBp0TgwV890xZX08Nz9GOUQEBqwPoSoKlAda1eN5ZfsAFjG+Jy1PuCGW9sHUyD1KmHAgPRGBD1RK4CvlOWswsV/3MBcCkxR9VZOx7MEGqi20ptGb070k6NYAvsIEvBRQwm2wup6bnqGwMAJy7WAdhh83sA62KLkfqjCsM/3nbEVJWQn7iHUlxQQ5KXFRYSMiBnThwzL83CseC3i8oYzvaBtDvLUKU1ECtloJ2m0w+Rfj2YNjEwKVJvrZeo6n7o6OcNtkfAQDs6/PZWfHlO03Bv30vMoewnw8U3ZOPKT9zBMqlACbT3mT0sEqgwkD1LOi+gTQ/SML+OK8z24MhhsjjUgHIN8PZIMDN2UXV0zAB0zAS+NWGRnLnM6XfFICpheGSsKrmpJ0huPKQho0dWUQuNEBjLjPi+sgc36hjuPmFe6CHu9RFCaGGi0tM9H78+kmt5IG3RWZyvgrXNQEYa7nJHsxwSYicp3tVTabHAVx2L9uDndwHHaZIDoU+aOebaELvnbdvONzXM+LdY7VPg1Ggpg5zZzp9y0xzvXeZIJfzh8SNmcIxrf4NXzlijXHTrgc02i4ZE7Y8PUH5oRJ4u19LFPz7Q13V6j1d3ip4UFBSlsd9neLl67D/NZ46dZ8U1iv69ed4bavKTGIkXQqfDtSi6mBCnMkcQTz7CEe46ccSeYXlCOpMCcRjqFIbCqTvAqEbt4MtTZ+4/8aU3DI8o66vI8yCzm0w1nIa/JfyDRBnCqzpdaUpvM+Z06Fl5ih05KLqL0NCna1tjSEMH1ji54GqKW9PdSpf6pvKfO5jEQ13z34rqv0XzxumXX5fU9udgPkaxT+z01ffAumSc2NKMgqNT0uHjDExskRP4hsf9SFywJNpON3jbUedspE2VtjKVzHvp0ap4cdGFH2ZkTZfRFlt0VeDfKBQA22lqPM+qNsz0fZbMmrgcwHKrDtG2XDN8qWb5TtyrwKbDljFbL7osyQoqxH5JUlM1J68VwumSvxL4g4S78oGwNRNhAKsOnAjnTLJAoGSZRNkajYwLFWQFsGKrCZFGXRE2XDKB8L0OalfSbBCt9tr/XgzYKFgShqLjNblkpuzEVFP/U0VN/6/BU3XCCd3ikXVdutzrwGzCTk/PZPmBwLc2lBa12dDXllzRRmLdtR0KyJ/qxFgarzy5IcF2W/ayzDzEvlmF6rjtLd0yLubPimFgGqw3+MnEQYA+0VOkGnn6kDxw698BfhxlCtRyj2IgMuNIETiv4BomjacYuynpdfJtzVRfRFCk+UzxlZy9y63dKK80fsUZ+/js5vamEs6uB/M5AWg02WRApkm1G0DJVxNYA5CV2zuRVlxcdSgEwzpEmyjKJsJllKoAXF1iLCBXzVyAbl6IrcdJS1t3F2J/iLvBEEAnIC91/C7fgb1oYbCBHELPwrsj4B4dQg8dThP2bUMuk9PJG2MASE5HCLoa8Rf900Sph5r4bG7fJEWB5XNArMXGRaA5oCVgjg4EiRdEfKYeL+NcjaiBOfobCLTM6uSLiBDIx49s2+cAOhqML7e01C2tRgWti8FFQwOvkZqL4Idd4KkSg3SafG+lqrgIceP8dEhMWEmrv+h9+31d4HOdtYTxK6UEjdc93HQt9yosMbtfco5xy3a5Md7x5lW3+fqnSJOq77snWaYihz3fK9tgsaNaHbWJ+PLYL+SbC9saUxCCSUJ46ZZEKtTez7Mc01On6Sb7IzmyCFfzziJYwWdwAN0T1ltE8YlhicNE7+ILLAvNIC646pixdQMpM6INM3+YaDILDzY4e7wv1yoH4QUCiZsrsJMF4N7wiUxsjmYNxfvDQfS9attOr8pIgYCIYffjyypkbkrR1+FN/0FIn/tTSWhI/8jB9tciDeglErUFy+vaWnPrwlMh9eqqq06ykPpZYhkhaiRgENSJUDqaC9LRqF8iLFvEWqt3R9gtRf60FbfHg5yu7iqBTztI0jBTKL8Cj7SQUTQYDc0AjY1dDGVhyL4+bI2n6UndxRvmeHghNfwv9a4jCaHXyN38DmtrbzR2yG8+NgMyTc6ThlNHf+GLUObejUVEOwR6CSWoFIHZ0dx734PXV0mD1YaGoCMTCXpD0vgy6ELVjjZBzqHIADHp08jwNBCgeY7gUJmLwgmfRELtlHFf+I9XCrbDCZW+hX4xNUz857oSVntc1e4LfKxTLoD2Buadsr1ObzE1gnWnwdU/tQNByM1UgLxoYvt3c0CMZccwuYGvyibH9cRVmfUgfmWFQXrCX8h6lfIkzpnJ1y9NCLg+6LKpdLLA39E6wR+uR1mZPzWb1ehQTb7Lqvw97MeTKLM9PfoAT4+nZHR+sPyNb+29X9UJg58sddYKv8of4/BE3BkgmB5RQK6ylzu5o7HC5jDkgewmf8i9KPZIW7tb6VQraAPsa6AKsCOL2OMlGa5ok9SnyWvaQSoygDRwMlMDd7ABUpXpUY3bwu0TuRW1jg1qEh7fEZ3pGkQCE01QgLJYlnYLStc7wqSN+JcVqrW+AIeAEOcZNtYYH38zy8iw94ZHd7JVwFMNGhNNrZeMN3/N4OR0GVAmj8HFsadG3t8Tn63zb2YSyLwcDuO9Cxs4kl7AY3d94CQ2EV2xERuSj2XmjJcbG5IOKlWAalCE2DuteAMvOzBpTJzW6doCMdtcbpgfImIDP79LKU/LGruZw1L1g+0ahRjxKfk4HSXmts5rxDa6y7Ga1RPb21js5a087FOzQnlC+jPa4JnEk3JLpqbbUH+b0Wi1zSU7tuL0N3UNb1PhrL0agBA7yk/rEhHRO0gL71ufGoDO0H+MsrAze+NSV15p8t7c4KN7TRegdzOss84GR74L2SMqdeLOC2yQjdjMY3dF3hcoEBX+oFhqrbFl8Bq0XwpJkBvIQNBuC01/w1zvxPaG/Ap8pA/ic2IZA/+5EJSxuiIXyrC5PD19o2hPtmRRry2vQhIPOWB/ygEVUFsBO9Ax1x3Ohzy9elzrZb5SQoaOj0kfsy1B5sjfxQC0ZGOe+4XLniLBywj/TPLui2qhpR4zZuISwi3ztY8I3OSEe52Jgt/Ut7Oe66lcL0luIslUIr/C9u+JSKYSfQUNQhZKUGTKaRM7dPHZZKvHRM2iM4tGTh1HlrTOUBCPxa6iTCgeGrgMnh0aZHfx1u5NX4dC9CJHjPWMmU0hW9DdZGGQhoGgqLaii9YXmU499oVIxOeyhSS2WvIsBXEZCrUOUqFtKZ0f1IB5hq7r+01/ylHQwksI3AMgPDzE01a+hfmsga/Ic3NvEf2siE/1lxwH/c0F8N/E+lv2yImEHWKcEHmgGaXqANtdcYw/2Rz+o9rCcZD5zgV0G0638baWt18piwg9fddbv+m3sRZpWY/7bQH/ebUOTzcAPX/7fO1q73zc456dp0CNu5ATiEA32wlNuXOgJtWbh45BC3R34fqX3/fbvOftf1e7ChI9+0tIUsTkA9b2Z+KdRK8Kb07AH7/riP2wBn7WVIOAFQN+kRDI7w3mG9aJT+iGTW+Qg21deGuhqcVII9gj6ZBz4K3eN41jq5zTo0ah6X4D2IgT08gPh4p+Sns4USB4Zi7QazpUQERzV9cpXxhOhk5fioseVOSUNrENbnB4DIVVDGr9YTHh+UAGcPXm1ouhpsiMBH+HCnJXT3akvbLfEJX4El8gEoRAAzTbirzGH62BRsqP2g3fQC8JLFEUXg7XkV6vFzU73lJeIsKsFPqtAV+aE1VPsBn+i4Wh+ORMJtNVUd965/8EvHe2WOjwBGZNhF+zL3A3RdiEJnqCnU2Rnq7AjDJPwASISvylcfkL8fbLXaD1qDf/nhg5JwO76o/eAuiLXwXSaIL1vaP2lsv3Kl8J0z0tzS5cJaIYxuV/uBmHZ6j1sDH0fA2Ku/HQk5v3MIYL/DHNXfOb7TzcLvHFF8aGppjQAP/lU43BoKtnNi8vr2WmoJdGFY/r8HaYBWY1O9JDjaX2i/VwtvuppbmjAnLJXvKtKzGwoSAXKfsjQMbvs98nW3u+7Xt9tWFzMObbSjd6J4Idt+HjygVNimLnDSyxtbujB9du13jnYYwu8c1x+IObcj5IZgxwe/tP3S3gbVLJP+kQfK2RcGspOlmQJFWf63qyPYXlDlL+Ew9PBfS1MjoJyO8Rr8yINFRTUHMlKLwfTH/+n8v3ebb97x/32pf7lqQdZfNPtAh/9jKPT970DKdwkFWfduRLrYuSF92Ojr/a6rVDk+gH/h6b7P7X+Ab9SFRP6b2TWPYKNt+Vzzh1rd890m/N7utrD5pZ9fNprfVdA7ITWKgahMbDi/xSBB6WGM05FMZtJTSnwLt9VXX9zQ3dR3W2rvttU57zugqAPscweUd9T43LgF76jxux1Q01FTge+nHDWV8BzfctQE8BzYmqOmCp5XX8DfB9/eRQRugG7gqvHqXPoHTmbv/KG04pq/rC1cWuEra3RdvdviskhjZEN/bP64tVVuQr4ndyHfPenyHwtSLr/HG5NAWixPsT2QneH6/wg1REBywnN5/Q9kdct5+QN9K4cV0XKr3XkfTIo7uAMpStXcf/DAbTh8WkO3fj58+haZmZDd+oPvpiMfBehGRwG7NFCQUDOcVqcElESL6I6rTv6yIIIrAIPL1tzvuF1vVxW4RZ34QXuwkWBTUw2+oF/R6P1gA2hgDgd8Cd3Fv42dsHJxl9YNDCXy22DnHVxM+OIBql42+7s2o1uww8tUEWxtfacN3j/ap8PG6sU2eJn0yD8eRCjQ8y8WP1SrNVGm+3u50vSCMFFyIKUWF6yFapKsvv0eFoTpuVyWhvGzDOy7jyY83/00FAm2tHbBgLlvhVsba7wPDG27cDqDPJlBOZU2xIIgMrHIXwZoeUuiOKBBnTQeuKxQB8vNj7RTYsIirwNsyPjKrRGWhuknbd5gOX5wIc+xoxw+GeD+h6dVjklt/iEGHrKwHDAuaUx9rc1khHkywtZ19c5jHC46xuGfN8bhdx3jsGWMrUuSFAE6UfbZx+aEJqDchk0hhPG27sF6NvFano2efG4JflxhDambH9lZ1rXGhaRXImw69SIiO7NXrHhkZ45GIMLaJzbxDBOFZceTXhMb/MaUswTTEYGmymkwOO2PunuAVw0NdJJjenhZnyW8rK9IeFmomzkbERhVm0Kl09vLQnhiQJ30uoirRDjgXhKMb+JYmZiTQdKrSzh4oRI/UZMHyuq81rMNIJtSEIAeF6oPiTQEfJZbPVsAzHKP9OD2qxeWWRJhnouGBR6YVEeeFETvxLP0IuTq0Wv18AhnaWwZTwfuDQDQHLqtWPhjrsIt89U6imk4lUml8dLxxBwMQeY8yU0B8Ji0d2opezGXi13g48Vibn5Bj8ndBbTO+K6k8QwV3QpSUn3iolTy0DKFIlhpoEi4cWiAquahuzb7lhCsHFM7sZnrXqLbh6fDiGFijnMfi2hOAuLOIJ+WNYeMVh89ya4/0mNTv7ZMkYiK6y+StUTWLTpFl0Xo55CqDCw0hCHuKLcRbictH+D77k28djS1J8G/BSwi9IOJD2BQ9WdLyuiGmtCD9I/sWTAQGRR81dakP/rCocOkl6SFUJeW1c1X2fgw9IWn8Sf2DVYgEv5UmaOjP3up7k5xdHSAEeZFXVzA63uLGK1Dm41TuKBZZWzOdMAaeJ1NYFgKjYZdTvdxNKQSTwlfCcCr0usP9SiCHDBpf0PpG8ZVO7YpAi4evFBGZjgglx7OU51dVqfjsHphuI24h4njn06TdICoj1vACAexQ2U7gVEdD1e11RhH3FFTO3rnGBcvtYNXhZ/HMJT40Knei3Lay/wjkx7NjjyC6oWxIuE7BcmEf6EffDRF8mMKjvVTWuc5JZ7AgGWDq1Aqc0YpoWB17sRgmWLJ2TfKFIKF64AieWIk0vE0L1m8rRs/UsZ2GCYMZBpf45WN8SkSc9YAkjAVhVexE30YrTI1SnHnN/PCEUF7MVHCFCZDZ/slVzlwmYk2KiWO2YOUlkxgsP/hgWzPCrdCQe9QHvBWqrp1QkDGuHZu+kJLJi23qy+P1keRJzm6tD18ZSLYyNYzmFac0PgI5osgEHteqcM9SIKDK9yQOjsrspyMrjHdcSyzzOk8x/BQB0+x3ZFpy7V92zAN+s1YojuMzjG6XATECq91CK9S9AOK4GsNfaAMvkSRkJyloHbDAB+KBI4sROxe7R0kqdjHgV7E2gEMMYbxgQibqd+k1gMKibvU+k1kc+yGyRFYTnytDLMOWkLxgZRc2MFEottbxm1xml1x9VcEqGKCx2VJF5bFzWqQzWhcbz9RTo/V0yntpBczG668xKPTxDyziV2okzsbxyTe0wlt1D4cki9gGx+Do3zhLbX0ZpEQNKYh9+lRO+ZGcSGtP9QWYtnu2ewgUEgMz9N39yjjCY6BoEulvAAOeVe7r9pEaPr1V599ZscOh2foCvQT0KxwLxpDkiWAm3E0ZI41RkyGOQiHlQLtBzgQ3/DWZjD5d+YYlEcMZKycnSjpaTzMcHqg317DBHOz4j6AEb7szSBG2l5ag36ATWZS3UqiH71Y+9MoqigWgRGfq39LhxEe1aERdfECozqaAgczJjJKsxGQGZf/Ol5SigMmiX+vKq8o95lQ+vxOuf9v3ePq0CSwVAww9+QRxvMcG+QbAcygeWgQ+/4tEVprbQIEA3SEXT/Fq+8ijPTrNYwte7GY3YlljjEkLjJJDjI7MKKcd/Mw4C0MDjFNAPP5dbxHvXqajc2ZI04DzB4+HgRAA1gIK0WgNgeeVge6sfLWOTzmBaTG+vAnN//mJwzMnQR8fSUYI2BnQ53vweMPdIMfpx1ABDTkcVRUYp4c/XVgFWp8iIdsMqCv8fH82eXc7Ia6nmTxw8k7OMobXa7GoNu8c65Nx4Gf0ERJQvzyK3My5Y4WkQ0SVUhYwfsYX1xdTqgra3lJTCotNojMNliQXebpE2ijINvgW9V1CpzEKjrDoGwf5/opiOciJVWRKZt0xbzzBz0Bi3K8h0UWn+C/o3oqhKl1u1QIVUVSIWROnmUutguj6j/RrSfqArgeXtxJJjJn9gZUQE9dSw3iXRxgK4fzenhVvGyTiumpO4DZofxPv1RGBlHS0JUXYFcIjMwBdLsrEm4TphUw9fg+RTqbxAukF4vwGyYs32S0pnqT2nlBul6qXpC/A5vTE0NiXEJQL8aeFcn/YMrCQoABo8DYqiLxSAmGT+TZTe0AzDCv2vqOKXEiGI0/SMzwktxeCuXF2K5+ufyZXcYOmT6xIL3bXgoaKZhFbO5S+gMFYewZdg8qgYj15yerAyXS4AWolRgxXpfBpMVj3OWUjkorbig2h2+LbN5sK2qxHWVlCmvsTmVfr5hyW86eWlI+VIk0b1VFEpGsos5tm2n1bUkhE5sMMIZEp0XEoURk5jO8LL85wIayKYFihDYWdIqbmONrARSGDU0L7eVj3TJJ22aMqba3rewtE2rO7KRQj1aAHfG9INFjvn1yzUhch1nJWf/AK0yLy8BCxHW6BMb5zUOW0DSzw0KxjBN8fM5UoYwNZ8828NA7ZV7Qhl5pL4e0V6+uaa9P+NyaSZop2xjmi8uAjBbyOjWqCzBdUiPnH1kWwmx8BGYAWDkrbqzXol4KSyb9kmx/sGB28QirCJ6YAPkOugyLeKRLvKOO4oWFiEeIzZFHgEaJV0scAvCgbXt1nQBVbwB0fQSj2AnFAyPAIVMi142SSqAwofUEKzJP2Cfm1e51NRVXj1ZZtcLzqIalkx1aQzaXRhaFER3TL9WZLYzo0X8gBnV5VVlc5OUh4ru+Ws4eYABZIYOOVjEGSv8YskXQX2jmQNnNHg1jMCiMTm1inzzn6sIrHrESL7OiMjNPxWi1ieMyTqrN5GExkpASCowkhHZwhbWhvCCawkZUZ2aNUMCCvvwcqhUlRmwBAOPkPwroCaYo1KaUE0IGADvnGCgL2BIGBIEe1rEHNkTJ+MZgdxyeljIWpvhcrK2C7LUNNMT6MdgY0HS+fizCUSujQ0rijQguSNeYWXEnqsADB6sLGGMZVgiokpuYWTabeI30Ex9hXRnGHgQAal7sE4Fp3J0Q7Z2OEfnZxJjFA94W/VkYe0TSbE8x/edFRpKWqBh+kxmFM8ABdJ4+4fUZj8HSYkZOIaYp5SCNPdfQBnfwKi3lSAE6QasaWoU1AkRGGVgvCYvmz4+WJC0rS2hpnjZkWufTdkY3Ua4tSbEqxLf5ASEwmgVOr0CH5Bxh2vxDXj/Ic8CqGkmBRSPWFYXHE9EX6N4qIi1DFIL6m7lYyR7O/AxKEuYQs+eBY7V32TIxV6ut80Ih25hNC5Y9N8lLgW5lc9poM+Mn/QYXrQoLYgajbXFcNsNbDpPydEI7joE9DyzAEhDKr9tkAdvQjpwOWdAkXU/Io6o86K9SwDmzYR3fV/c3TKH1QIsHJZxD67H4z5xQfLaxVTylOnimrB5Y4rKSrW7m7hjiLy/YZn5owKuVJmNdsq6Pv/76s29ufvM7vKR+/70Q3gZ9734raEkov9Hg+PFIjwsCEsfh7gh3fBG8h7lJ24L3fh1s+BzL6pNOcpyCPnwZ7hA/cD1CYSRWImVo3S9a9/94pE0dYbofMKeWV/TWMQWr3rw/7xIH9i06COg9gLLAXaAKAq3BvHvosjylD6gRv7WliyjIKG1rgotEMXLZ1FaUHb8e959rKh9IGCsEjBUwAlvjACNSvmkEMPNbIYx+YTL4q3QgMVujgLLKDCUIfHX6QKbvQyDNb6L8B2GqeOAmrB6fY5KpvqPco6cCKdObKMfxskWlUqBS+eNR5nQHUMF409P9OiqY415HpUJPt+CVuxI6Kuj2FqhU+02oiGR2JlT4DcgtCzbayaQVJ3ETfRszCWivnqsz/WIkCt5H+Q/W9euIBRCxvy48R8t87g2dI88+m/Kg6ADOBi8tFGuHZEDMF1CcjmVFtY4l8IKmYMOnLaAscmx2Y/bIG+3hPC8wnuriuD3mfM2eY0VFRfH9J2KC3M3h1h++gT7pDtp7N9zvNXWGQoVrENSxXP8o2/46Rtf+WWvQ7EEx1mDAdg0a4yV7IEORF6H3v3ERigj37FRaGtXh9FfbwVnhlZk2jXXoNdah///0OsyeHytPe1l9RlpNnhmr0ZZQK+XA+wxC9RsYVXv//7IcAb/Aj0f/tTQxwTOG18FM03X5MvRXek10ZV6G8Os3GFxGIo2hfdAnYb86zYuOUbAuQ/qDwFcx4j9/xKr+gRFDisC13th5y7zUM6lu5mLHp+ryDN5E2VwyxE3gH17smfQwtQ/YQ8sYD9Mkcm1Xka+6QJr59dVeZSY58waqGAHTm+JrO5MaIJiyh6tqcgFpBZPCXqoGVAQK5FKVjvi1wD9jHXCMVmDTFI8NK+pvohb+bV7YSjLJ00c5NDnNLl6QNCFEkcneSQb5TJK22sxVpQDRIdPfmCDz/wPEWVFcuo4Na9OUrDS99RZudS0gXTq23OpDiySl8eJMuJ63LFwuFc2bxqLCtKu5w0afXdhVZ45zk+ncojEz/p8pS+HHr1r+cplQRSOcc9nhHTXRTWXgklXmMwjaVyW7It8z9eXP78wkHMU9O+n9MXf5oe0aqpZJ0Q2tp8q0hkSXAe/fJydtFc9lEUE4NZ89eKokzWNvR0JVAX1UdBiv6cznQ30K/mHJx7y4KxS0IZWRaXUlrm49R4P44iUYjSbe5MbTLoBi8+3WVpNk+4SOWvCPb1pCnRQsLzeZcvyTlDVYhQZM5CkyqMvLMFXrMBFLEUBVWYBiM9NxiQnjM2jDV5kP2N+nCLl/Fh357dRAhht9SGDHk/VriLAAow9TI/H3mybFZ50VZWwvuzNrNwCSH5t0R4okVTAA7yz0An+vluEvvpSAL2Jo/9lZ8xCgxKQx8Bs0UBkwEab38jEQq8+P8SKZCPzG6qsK2A3Cf7+qVfkPSjNc3vWtjYXLmx057IEw60JV3n/eWlVWpoT7wOzf8F+mbdnaVlWXcH9OPsSmPcb5N/VEIVaLqlCVhsT5MPBPUqFsSZaz3GbSe6DhYZoYk0FQGbhUJzLRn6/aXif6eyiKqaKjM2Jra6N/emGDNjN1b4+7PtQZaSaI3Xe//7q5paOL4tgGu0JfBFswXq73n0Y25OfNDuzgJqFOlAEDAp9XBwEB00HwBS53SlUWgmEV8SazXCwus6EuTHpjLesGfb59z7+EZV/UpMfCU3vi/IAJVZ95tP1+HVccAh3XCv+llmSVvxDXa/5/QHpV/UzpZWv2q3vreMyNjw5SZG3LSjVILGDQWKV5hqvs9G0TuzYpS+bF8o+ayYH/c7z7vQemGIyNoUioIUKn/z+/48SgHe6GYBdeJm7p+i1o/3p0P3HfgD/SpS266CPDfIS68HaSkytFox42cTAQTfZwPMq+vajZjSjDfLn0iIoBS4PotoMWPWafR5T/GFVtazZ23sKKEgKTjWVXkW/MdckbaJ/f+a68ji/Dlbk8LRQESL8BZxf+IOAuuA3n4qHxsP0aNXuIo9rQNmbZSx9rL5c5i6f4jmND6eKiZnM3yqpJlLWSKPP7KPu3ooW0HzU/FGBbyWCxhyDKQjRq9hNEzVZPlFXCaJ6bMGqWitE8hhPVfxV0XiE6J5dJ1LxJEdX1hajZkRI123tRVtKjZsdqlJWBqJm5F3Tr128Z+fJD5qDG9mmI6cbdeofv6gY7O2tNWzjf4scb0ajpVTl0IC92QulLQm9QMIPWOxRcA0pibI38mGAtHZ81NYH26AzJS/vvw69oFP6hCDp4Px8MKePWXKipCfhQJIwCkM2lByJGQmOtCSeq5MZWgry0MZIDVaiNNJbj32i0EpupxTINwfb2cHuXHiMBOqnVCRwKuU1XbOhnU2s43Ol0ItTlwG3xos1VbNTl8RP1m6GF/wlebIcgxn/cLY2tIfPNHfh6FUrm3YlqwAiUxJygqLMr4r7bDFxOBoIB6L0mVhZsbPy4s9MJI+26j/9SlDvbaHDM0cT1xHsUpYi4m6PuXo3z3pUr98rb65zwT5njP2cdZfDrzxSio8bBAUc7QzqVUVN/NvGPb/9z9t7/Lr2hcxDXdQCzrNb55zYjXuSf2/RwkS6KGvfgPQF7V+TKFRhSPqaBeQ8mY67r4tvd5itX7jbTVaz8V3ilSx906K/gsvOvWhspKhSSlE6gkl+CzuaoE0cRa3QuigRUJ+5I1Vh4ax1mE7O8rcewKPAmr4XmDmjht1/S28++pvYpMmjeIrjd8Q6wyXNBNgAWfiLZUWc55muDQuEngQfmb7XpT6Kjf5I/XDZYfR68+wloBW/BSp5xscGq8JMOeOEnE+A2TUrA9U/yh4A7L3KwJaTX/0hwX3dhXN/3CgL7luD14n9OdF93R5cIjcoBHjzfYuDUGx68h95hz8tFSMAHDFmHjCjy0TUrdCji/iSiBmMu5O6YDBT8d4cQNuFNM+rhQyWiNp+IMB7AvDB9WX9o024d0R+GZqW7LhImuk0jYTLdjTC+F2sOaRYjEVMyNNnC0VPlfEhHEROH2dZFosa6pqzGohIeUcPsvH0SAEqGatsIkj82kuw3oUBZLE0PxYBvpsjDvHGo7k/L3qxn3aN8pB5/mRXSvLaI70BjzrqaP0WZplxmnPKKo86MMoX5Bwl/YhcF836T1eqPay3qdjRq5gwuVnnN2vbCM+3hblSdfqycHEUvU4dFL8HP79Ta2AMdXTJUrITD5b4ZafTW5utQ2IBLh/h3bR1fhjsjBsxIdQSl6WBlVJziAdURwY29JCXybBtT+qQornNual49Po9mp+azk4vinZIyzIcrV973sIMhyofToubzllHt6ShYYFG+YRbFfLxJKDizBc3moR+uvY+Q1hAqMmwvcKpfwzTUdFHQ3poODGxDQ8F2UI0xNkLPqsFBQAu0xsLsnThg5WyYRqMVIPqtHN/nrykytyzLMOKYhdlXVNX4UNdyN3SG7qKBa+kA8/ag5ftvXaFGsGl1K5gKySfUAKVNTB/EA1T3uyPBzhZQ3nxetz6TNcak4vGnIKBvwbEqgP6Ajs5wV0fBh8pqPnp8GZKuOvRN5eFZXeN1UdXPg/UhvE9OXtjfdjDEwiMbjaJXWrpnC78I/bbGMuT+GvlBuG77V8jrjDXFm8FlJZlWX6yoCxvKs32Hm5Kx/N6KnM+bJ2lpYrjo57jlR7++uRexVnP4vJl0+scj3Nzns5yOPJIQt7iwAHAJn18Wr+Qs3CDFYIAongL8/fwO/WoN3kUHmJtvKXwunnjV1sjVKwyGegqrnK8cultRbanN12DcwdbWryON2CJFE6VShbp1g+t+Qzkeoyz8FO5w3Tca4RCU4Y7ydpKpKFahhpPC6tb6r7d8pEvY6y1lZVILCd2qhQXXckPIWbMglIs5dEso5fVtX9fCU37wm+88JtUcdYy2r133w+X6ajFC1sAXoaZfD+trxvqZ49xcf0Axabq+MPeHhxX3B619QRFXWK4yoyV4LTt68J6MwuT5E5/bLYJdxAY77gS+QCe8fI3IgwHDYeE3eSwiOo4ua+dm1aCg8+Z3G9pmHlperwa6zeZxFcvU+lUOq2U0Yi+1nu0iADUUHY0GGg2x/o1eGgwYyFFDuzbmZmUdZAS1clfnug4O75kVryD2Ao0KvGNZvILY0eQKeZ0zX7JMDygYrFdEzYqToTJFWRWKagtHyusnUT5rIVQ8V5FBbCsYQkwQYJ5WV51H+MNgWkHUFMaBoq8wf4gdy6XCsFDWeYU+AHLlojeKV/MXkkJvi7IyGeWroULLLQq53wL61Tpj/tv8CCtLq9p8LwauBjz8ZYDoN1aDyaFIigtGTAHJVitbK0BDO45lR55FORN5UVArihBqW4Xew9vBrLBftAjE3rbSs4G6srY5E6Xc8pNC/Y7ypS87yDgY4h0CTbeXfl5zaFZJIylcrgvs2qY7wsVaCT/z8UY23lbJI9P0+9ttJmKpNHgENlbrvFRzAK0yc3IWVUekXth0hxTDf/2Np0V/4apzYiel6HjBHzB2+ZQ49Uad2kHrR+nvBv6Lv/BK39Qb8Q7MIbKNVuRX3UqioksX8MtugMPloEh+FboD9m/hIP9TezXPQx52ynZCWe2P4jX7kZdRPu8QZd3DDmbTAkB9BIZYMnqwb00lYZx1DouYFjDbr0K3PrvXUf4vPp3f/rexzwfvhculvlU40O8wAObh42C6bbVGk/kSD9N5g8ZkV6RgHwFp/VabS5T8vTE8t8zMs1UvAbaYkWBGL5JPsZi//iQdzW6fqzNnxHuOwH6aOibMyBvwDlNLL8RGlXWMpS5cKze2TibBekRdOF8W4qA+2y9W21zGVFXsBRapZD76ke0ZUhcvcIJJt/sqeNdmet95LApmuf4TDOlZi+0abXK6XW1gXVlIsyg0nLuUNicK36AEfPbc4qRR5KQBsddRe78p2NlW48mln2tTu9HswA7+UfoW4I/H3RyGia0RHYhWokr8BHMGA5vvAvMfd0+p56g2vQC/opiCYyepnQ9G4X/tfDWqrL3RBpIe950WMEw92YmV7PhDzBilLA5CD6HOeng5spMdGYjCH+xdTb1Qtlc9YE113sLm+6a0noEoJ6/wuDFoVOcPNZ7M6TgdIe/H5OMeTOP7fSgCiCQxsymOqrqc8LjroXCw4fsajxI/zI6vedyNkfBdsJk8uRc7eGry5ZyyMuVxN4RaW4PwlgUIVGsLtoexFGktvN/lcd/FU8gepi1sOtIFNRaXlaOnHndXc7ARd0Vj27m5/SjmzzwB9GDtB1thAOdn1RTAXg8j1oiwHz9XZ4ZQXKn709gSWO4eZfsgczoPT53B9oZmeE70KWNHUT6uiJ3fCrfXYM6l7NlzzIOFf/hOlscd6mpAw9eDlyqnEf5WQtpIhKWlL2AGKCihBxMFb2N27ShmfJ7aBjAxPJlH6TtS0pMwlC0YghZHeDm7vZObXoBRw2Q66IdTUltRDhMAL40JUvZe5KZOcJowG0bsJTx43MHGcBtSz5OYEh/AST16CpS1i7vEL46RuCJdHdAN1ujd0mKH6v4Azj38gY/IneDb1mG2Z099vYx6VjY5BJ3KiWbpjuEjAMPci9PcZC8/QJm7XBu3qF+kUUOb3IjyH/gYbI3gVGOS8oVlZTEZ5V/a2hY84JR13goDrvK+WB2HSIvm5vaABYsH/sPEiBHMAEtr+LKo/gt6FPHAajx5wcCi+i8YdNpy8uSFz4pS+KdN41n/5XF3Btusx844BFXU8sB/PG6OFyXRMgeLivIfWM/oS/BwHIcom6wAO4dMgI5kvIQoB0zwCNsdUafwAlGOLxDl2/+0PPCaPtSk2/lRvqoPvzxu49o7EA9d543qd909br5Gzs3KO+RR/QY5Diz88Ty4/l69fV6k+kahKHaGfLXtobslLNfhPW6UIYMEvghiD+UeCT42Gb4z8U39tcPtaHFgyHP/z2iJK+n5AWqx/PccDZ44psNVx3y8Bvm4UDvbMJ2ZEMoAuNA520jktaFYBZHD/pNvsbkbtfYpDgzF1LTJTzVlPXMJv9maF0F5/RZA/AIQPwPi/zsA8RcBxGfS+0gW8fsrV0wPeoo1qfx/bx4n05TgbDjKzDW7wrc7G0JlDlfReRIfCiZdzqA4ONIGEP0dE/C9+ZSFBXHZJJifdebifj01Hyr8D2yUKIq0E9W3AMRWg9g1EFsZYgMET2IoqQWxu1LUmGq111D+4Y4smgt2ou9g/a075v7pdPj6T6fJd9vIyo9nXrjiI+HvZUhppItQY63JgWc99tDVrncBtYyUI+2cbkTum4l2iOgpmqex6yc/8Zaf+EheQvnFRNfve/6kzi7/S/RPoPNpK93RP+VO5rKg2/A8INxXroCFoHtB9V7wE/dw3/KdOsKP1yWFPKD9GBGD9PvQD11OJjaXHto930NwnwuUI8OHVSiemO3iqtQXpcmQ1Suhuljrl5VIQbSrw+aufSXW4OxqsZIvipEgtiuF/najFGluBhqsuUFnBdVo8+m+DjgqH0Y1oVbI7mQx1sWMYqSEYaEH79mALV1JOmfQX0WjXrczb+fDVeY0DQhqEXg8pbQap7aY2zoYcTe08PmbhpaPKsCkhVfsyO4CZcvqxZYJi6z0S75sSewW+m3AbWzvlSuySeBfdabf5e01+pP3BjrELXkTC5Ii0d4cZUUK0YEYsUQL3PnyCJGNS9/4BLpC4xdg+XhxE+Gr0B3+8W8d39dydKIvO8ON8LM52PW/mLqcemXDF2N+I/0xVMxEljgHv5Tx32FsYGFdvpMQjAi/UK0+FVaWY5oK7Kv4ZFBGBpfok6ekibccSJPoCDV8USu/Wme7Ve+htRzLAavsikBNzE9j5Nu5Gfk01GTeDJXjUXD+6mYESlBeI6ojU+yIZlrvwExw1iXMueT2l1fccMNbqiDeVmMmpuoAvYdZ0t/jax/vi5hng1cQtd7V/Lv2pnBt4amz65IGRBE6HVYmH0JNTaX+60wcZeakP8485EqrAl5LLZ8fppuJyVJRnBkr9VWXOa2Hz1yl/oBLmPg3gaUSwPq5CjNezG/F6HcW3efAKrwTAhDqiZ+wxr+HW3ESOps+qv2wDs9z1zj5yReAR6/pZBreE/Zdpa9XfQHMUeWtDOhNtTZ/UWuQuqGAM7ljy14ToaBk+Lix0VQD3xDmlaUmvUd+B6XoyhXjN5V24WCL9uqRKzqZlky7uq4y2ZPs94+NnbUePleK8VbWnkjzQMQ3HtQm5vmVEKHYqdj7Fmd9qSGYV9680oH1u800IWAxbSQbsJT6y2H45OCX4tCVOgk0ke6p3KsnfLqJovkLwWxYHrFVpI+rjysYLfBAy/pdkaYva+X5OAo/7sKI4fJr2+1bX4baa2lWf1nrqwKGT1XKKWo5JtSqDpgXONEQskcTsvpgEE5A7qUMdalsXp8lnJmilX3VshwahL8Kt9/uArgIGAylbuakwmgUrLQufzHml4GmA5TXglqnlNTcLoZq14fw+nt2i9tAuUyHHyYPG4EZ1SGlyrTAJRXKc/XRaJUXZ0Nfx/fFiQIcLNOBBCRhtxyMGn1Y3Hr/NQYobglJjQ6TG8f6q5au72uKzSUeVfims0mu7w/rKsxLXf72e+uuVtRcrQIKpBOob7OBG9r55KxhfuDhWVQf2iMf1XoteWKbWu8UMWqKrHNu0CXSwgn2bJkfKAD6WKkQGd9CDzdcpdC1SL2WVxTETKmQI+aiuPstLGjW0hwuS83OUqevjLg1bkt5MEkZa/F6NXQ9gvyXj+h0RNlPIvWXvvzW6LXLoLdOO+kAbd3u+L5UiDcTuFIbsdIpFMcPRO42KEohj1oJijghe66KMRUfoYHfh0KCLb9NtanTBViABofd+aBeypWG9IYWAH7krcJf1n7orbvPV79LMql+3PA8e6Rc9DrcbXyZqKkDQ7jXOP6vD+tD3mC140GNufY1UXt2rASjl72OZ47HM6l5ru3zGrXrq0PVjfm1K2XtoRJlaEA5TaupF7m111zbVDlU0VgVDOVV9ovK88uY4kzt3lCe7WbPznKxSafavawcrbmwHW/5NWrIC3oINtXU1BiobIKmsO5/LU2tlahjW9rLixxUGRtx8uYWDEEu+Ybrc2W/rH2t/prf8aBA6pOBIoa3vD1/gGl0+VqcOv1Kmx5z5A8ijSBfUVQ2MI64I3+gaJTQKAdL/Hhf29h35I+GHAreZ4cxUHt3HQJJUZFjrxfqYpgI93LoRQSw8RFl7Mgeet4dV0YmsxOz9tBnLla0qY23QC+aGZtVR5Yk9HzRQoktIGkVQE9W3uXQ62EHYHDtoedjhzA7mZNde+ixBAzh9sBl0POpBnX6mXr6Uoee3daDG9mRFYe9HvwW6AcT6v5TdeaFerhZZOw5PPrLOXWupwjlJDZxCN9COXQKI5uOAbA69EQzyshr5XW3w17bfQvd01UgDDo3tlyccjC2LafetoOe4yu+nXJEFL/V1xJ6jg+J93LSS4XQF2Okunlp4ufyXanEtqlDTycKRpB821aqW1IUkq1WRMX7NNQaCYK5CgJL/AT7Ulh2BbKcjLs7X5TWtpIddh0bwgf8e102VgYv4Pd12SI+w2/pz3oXPNFPZOhnLGmFCme06i+1K3JddGHMtqlKhb6Pap1uUxGfTZGPKo0SV9GfY8dlzVon7qIJeI1RqSgtLHD9bS3RXl5BU75SmxK23NPcFm+mFYyjGS6jiC03M7fGbqsC0MyzYhR5a2u8FXbpmBlFiti2RjWnVKHr5I9yodJ6XWXOy4zPvALsiTR9FKY2KMtFTSV6JgdEIYxkKDudUJ0simgUfzWHWttcRq5lC3bvi5owVlgUzRuuVB/uut3uMg+VTKcdJlWqUAsgrYR3lTEGZzIt1RlQzMDWxKO9qEl46xsaqkAPKRRl1IAQGvG4lkyIBgJ5LTSFvNV+2QIpwhZtTjuOKSOjKLGXRp0YYxsUmx+P8BmExeC0Op1wCTVNb7hCNlxV7RXalmi3WrQ7Fy/hO42501EtmXRitgZuNyGjdUz3uXT1T7TrL1QgRbtVJv0x1ZPBnAQH6mzaqUxslPGxYmiYj9BkD9ZdeUPJ7QarQ/WNee2aNcvpPkyDkljMdc87efectxZdthPTWNVQ9WGDUBB/PCqBikoiyXExbSsEqz4MVDU4pD6Ph/G/KNTXQTn3ZFLd2hZdfsj1nmUvJnK9g3itNZd6quyem7wb2AQSahWGohqmKn1xbXTHpkhFDd6ZxSKZ1JZ9ER9Ru+EyQDv4t6FgY23+qqnz1ugGRAH8dA0gn+vV+cFODxiukS50/pJbzH2zvuUvX4U68NnrvglsGH99e+M6Zh0U5cjri+B+HQliRlJTFScXuXKF/5aDaq8uJPMeyzG3y/Tw+9Shq04kWLMrggaQhMFpTSCX1xGG2wZFjeJ1u+psXtZ8e8OS+lD4UVr+kjfnODxWkYuKnvUNsyqngTetM/J+WF4G8KW3mt1QJt9PqOG3wa7Pg9CYQC7PR2zsrXnefiqXD7Wa9v/ybhlZLrvz5qB1i1FcoLsn8mM/cJmh/Lq5492A5MPB4qQtbz7+nG5CwXfqhs+Qi1PHYlfzZ3TzZWfknbrhIxXiiLA46GW7PVust64f2kmDRG3LmG6gVjmoQra/RdGzvkIhY32DciuPWNEidFH/pbVIkQYE1Ks+3Owcshgzei2/CW4YsuJg40J4W/88IJ1Nf6zNcwC7b95t7NRHqWA4rlzxYAqXx+eY3YVOCmI4g4VnynKPGHxsFJPEOgvGDc/upvox9P32duZ0nuMeXFZLxHfgwAXU2y5Gsdu+uKwS66Ie9g9weB/M65NXySXRhFGVqrONGuoRhvrCM4we3n1i+M1t+xbHZ4X/naNMLaeUi94ifct5uPUr22u3nwRbG34T7Oxs6Qq3s7/YfAnXVXdpWQIMb7e59V0qZsBuUMRcNfdvQWE9yjjL3+YgMEn8gdXoQlEkeIvi7Fx/z6ym3vpVOddhtVZcA/zfbcGuWo/PDwMOi9VfGfUHXJhd2rIm8yWEOvsmN3vgEiuVm7oHDQH/F03mLQmkZJNLG1eEXTlSEgrUzFugznTlOeidUoKXsbvSVUo6RymZjLpWXCo0VLRIUTyV8mKimSzFAaHhLGXY5YlidBh+GfyhttBDUSc2noyNMuFdLKD/OmeV4X38/E6p31XjfEf3pc9vqVkJNX1eyytUNkrRDBYQt6FD/5NwV8TiqCXfrblYQ2f4bvs3uCP1Ft7IQrqAOV25grEvyvVLhq688ZDTVOosVKrKfUKv4jtu8MIbqCnUr6gcfnPp+hS1+tm9jlo5L2U6umUSI3HrPBRBIpFgXJU1+WtzsOtf29EE+zx49x22k9sRptzmBNoJp1Pq1nP1YC17cODQxRLtXojtILSR6BkvLYJNZ+6LLTkZtuM34ui4aTrLjJakbtrZ+Umwo1CVQvXTj+2bTHs65st7s17Lh0hX4Vs+Lst7T37Tezp1yq8D0ufeGfnidmutz2yg4jlgLGWqyceK81/ele3hdqzfChYejqSuvDojbQw1fQ2AhWqLLC4kf33oSqtcpQI6eTgcGm0NfR66BXOIFzgkBy0rpEORvIgTeshrnQVr14F64MhLTKlAF7MoM+BTa0G6/EpJg1aGxYXPmoL5crDPlk8nZ8fXHDIrHd90gHYdrjJHSbTEYdqqKMOkvfDu8zvlDhPeolwhpxGxeznvpS2QibSyDeA7MFvTs5dys7j+dlMTH/GgX3zw4n6kRndkljl1f977tbW+OqejBMOt6C8p3gpYf/qLX0Ih3cKtMWr/0lun7zkY+weuB4XeB9YCLCasywqdZOjt0LH83SBakp6OvCo2ZPDX+Un2poJyoG2vOPPmjq73/tfS+hZ8ziYO1YEhJ/lS17cp7fRzNXHhhJmT/dkRmosyenGCEtaA7fpwURYZvi704xGm6JjdpNyPNeKTOvWGxtgw8A1U0T/zdlQxtxufYEaVb3jZFlccDzq4nZu+YFTHkj+lxnh0lO03Elvs0h5b1uuv+r2/+PFIZA+qkHhUKBMbeZTL3bLHvtgKlLsUedRM1xCLLbbNAaRzurDocBUbON54foeRS67AIJiZBQ+PHa08+v/Ye9PmJrJkYfg7v6KaiUbSWLYlWTKy3IIAumeaO003t+HOPO9DcwktJVuNLXkkgWHaHWEbjPfdYLyAWWxsNtuAwba8Rcz8E1pVJX3q+Qlv5slTmxYvQN+ZG+/bEY1VVWfNkydPZp5cHuee3JHWXmIyToLh+8kxBOHtCWl2RYUf67kEAFkHsM8xRcgTnm2nOM5gstHNWcQvjOi5An8ZnImoYAscZVTlWHEdZsFxbgYIzKmvJy81liGDlsWkzSrVgyYh5TcOCAdtI1529ENrGHg4P/sU9eAVQx4xuEsPXOeq/6pQTQ4K+8QbEsq4ZMzXZM1Nt+Ytss3CARg86g6rnTMO8pizsNk70CzpWEjhIpRZykzGGlix3AmnqwPOScvnFpOGkTeOjGmRxqefZFcXtByVBS1jrYKWzauisbmFrf9zZnhOAQQFxHk9DiSqoHm1qqELq6UMXzNZo+LHeDRmtVTiKWaDHY4fSBo5bvn7aq5tJzfxtJzK02scIj81CoZZUm4oGPTATRBms/235Md3UcRbuo9eT1uLjOIWhW1JUWPvprM97QLRk7KqvXCeOPiCNgdvI36w+DSkSRL01HLFmjRyj4WtMZpkZEn1fe+0FNn2mmloYVPP3pIXmTSdFnKtD2D/lWsQNA/pwEalzEWK37AU7JcRmAFlpCMfNyE3tgH968sXqhGdEccHd452LsX7Bpq2Qz2Tsx2Q0s1c53Cpnvd7WZY/w7vtSGiYSxx5xAmY0m5mBhNrj88pbZsW0/XH3p2RA12pOY0tkkcdudfxOeUmbuZejhm2RMnO8q/umLtcqb5GBjQ3OsQZjIHHnOkwUaY1NzFU9b511JPZeIcBNmx7bZiCi7ld0AZvso0edwVIYybWu3XDHPRKLN29m7i9DK57JcBZEwhXRyL7mpTxtrGAvC9o/niCt55+l1V//tX/OVtsLx9kJ+BV/Rd+R0uLemf/hWpHZSt+MCqvF3OPZ7JvZ6WX47lHN7Mvn6hD8AZ0WrqX5FyZ7Z2S+4dalLZlJb3Tklmby3WstshP0Du+hU5drlpqoNgyXNGg+3oQmTb4fnB/jkKEmFzAEKgzc5XKwhb8oSRzmbWXBfighrvkZmU+/tfOzc58/K+dcxA+lZXQogirhrP8mdlTF2FGVBYZ7VMdPqfNptno+9QfdnUVfOoP/ialFSnXvnAJSpWw7FzgUQUfu6rq8Kk/7KqSxKf+sGvaEp/2y67qTXzqD7uqK/GpP+ykTfHRH814w6f+0Gw4fOoP3QnBp/2y67oNn/7Trku1Pv2nnes9fPyvXVUL+NQf9jxJ35f3bGcY4mP/muOURhopZJrTwZwyxNDeThnBs4FEisvHexmbljA1zTc0vRRp8O9pUmq/1NBo9jG4APUu2i8lGvOdDNgHGB4bKW0M5qJphffHUF5nKgR4YJI6BUsNlVmsJiZPM1VttP0+xHQPwMihled/pq5DE39ftZThUyyayquFBX4Po8Jq+IjZiXlHNotNt+0MNDSwsFSaE0goHgsFUnm7ngWD1fR456J1Mb8YqiDsO+Z3wEiAN4VlPBOPidet2iebzWe1lBu+sDEGgkljEd1ECdVDFqljztyUuntg5OVSZ7rIR9gQ8NEvdbZayvjwdvV5aALqgePndKSlRbWuNns86HbWDBMMcd80i2v8YDDX/1kjZpqWy/KTpeyCetdtJ48NFiDcQnoHH19uNGnWusFQWi0tVXY2Uq1nmGMlIIzpHeALxcpSP6hDK7Nku++ipzDd7PlIh0VGTNAOiAvwjYJk+dS6NHUmqFgoPo2PKwa0iDQtLRbKa4rZrPu7pY6O7Ls3IDHwjLo+g6rs/LWU3ULRWeA1LS9rV9pIY7t8Y9D5cZw/kcjyS2ubBZCVh8OmLMrMAxwzIvxj3Mk6ZHeU2BBHYbUl9dHclCHJMUsYbUhQa7vIy7bg7vjZUnvo5+KeQIQ99WeiqbOhlN8c8gNLq8E3bMctR1HqN0dqyStRjfoXcwyPvBJupjlwwb+qE0I8DCTPVAzWIz/Ono3REHWYuN0vqpuagGw7CJbSNTRfVwpGxtBQfUQHBAtdUvNCTXEqoRnts+YMHod7Bdo2eyOaPOEM/oh2rp8qgdks4JmKvgYnqTJLbnwByabhgwpIChWGuMWC2+wDmVl4FNw/uDRGjGMwOQh+9mDqYorqiams94GT3D7yAGtJFhXGZcLzxM41ciUAyeJyqXVQ7at/YuGt+CekEGWWP/0R3pPEuzf0KOLM/kgBJRyV+xeV9nUGXdUIZL8AJl1ZJj0irbXvB7rkznsQ4BqMVgpBTHrR4iAmQzwTHBXMf7FvQFLMnv0Bkly+eVYeG+tc2u7dPxl9Ko300VT3iabk4HwAQJJ9eiEISelcHIRkiljktLLCugxLa22YIJylArEawQzPNlRE/4aQJpN8hDTFJ9gvpGm23NFiPycU6uIOhK/MjKkIpjI9fQkws+h8RYkBRbcrxi9Ia2sAW/iuLL5ixJUFENsHeWAhqA4Ca7l1IzeaZrBmVln7hjXZoyx2ZXYeFoX1/ydILMEQ05QQZaBwG/umDA86pc5bmY1WNActwVTpEl9CjIXFxLnUlXA0bq1HoTcKIsz5QBBl+q9BELZHk2fi4UADoLQYS15JiKcip5JJq2biFtUjxqg1MGYMN7pOiegwGfTxRgEJmerKYk+KDafD13wOO4gIILKeDNT5IoGGpIie/Mw9XX88VY8hyOgRuvDxbih89bcY4Bp/nL/eBD946yEm/jvtoS/FZAg/J8QmDICFBmCheGMwTqK2w36psenUlRSUvNQU12yL1L5OBqJQBdgSaDHyfTz83VUxkYiGRV+50x45G483+CyBK6k4fPwmzgyJ7JFTgH3YbuRMNIZ/UFUAf/4caMA/KE1goyzGMZTFeCBU7wS0o3Z7PtoIg2eGsXWBhu+axBj/Ak//iVOAv38AOFhg+S32wH/Eg9qVtT1wMoElAucDAAcYfFND4LqYuIQqDXgLC8mAFTgNy/ElBgKnhsVzV6CN+FVgAHFRrNHkt4FvrbC2IGjDv184jjt8+GQXqV0GdEOpI0f4mhzndlD8kW6+xS8TgQjNWfwu+CPNTPwuEa07iYGf6RH1LX8EGIl/Rq3qtyLIg9rTOQAB2m0hJsTqCGLiKRCJAflxOupvdbHropHU+Tj+aq4/Fws0UReYXeR0jM0aRtJc/2U0kbrOAQDlrgQbo6kU6pvYG8DPswAUKIm/oOp3gCb6E4wOHlKJcxjLOxltuGyBB1TKeBz2cN3psM8SrgNWNJlsRNdSePUNXlSw/LPwcC4Uv6Ii+NX49e8Ry8RAwoIP34h1iLhAFQwr/yMukJVvIjxkQg3xK3jLS39Nn5qjl6Pwhf0xfWiK1omY3UL9wVYcQ69jUUBGn0W81mRhTwzNqNi38RTDmbpE0xmx0fdTCBdT22jB6N98qGGFjQ5oFb4KH6LJeov9xziQaUB6C/9h+fnnWnarDAVBujXMAT0nDC/ZsPPe8fHafqK3CAy/VqBWL6p1VvuznkwHNtbZaOjyl1di2IjV9hMalVPMg3joSzUdmDXPvhw9R2wVcnerBKLc9DLFDiDvdoyKeOGCeX0rs71jysybFqV3UxqfawEeGURyeFCerqCGFzN2s4fKi3ZWM9lwJRrCevLWYnaylcXzH5mRx+cxfFlufA0j+0sPx+SlkezUlFbpSizZFE1gNaV9S349AU1v4h9p9lnu7hvl0TDGFOSFI3B6pRoCUUCqSunWcvZmD49jB3IuRr2ld/SgdZAKJALB68kk1lGNPDEDA/3JPm7PTU7wB2XuPhqdYk1MrnwplLjelMJ6wM8+GsV5w2ykmQF5YASn1DbaIi23AeOXSd9mlZoTYujyJSZ0VsLsmeXFDIaJzO6s5qa26VXlxYu1ajj1S+Go31EL/37BlkCNqg4vMK463l7i6wvwfBGD0ZBBKi6xTcUb3Jd+QynHxdpgQgxcrv35Z4ON/s/5aBomzLHYClAJMVo7HU3WqpGTIoxbPNUQT4p+TRHKhkltc/Jz5Mhn6rNGgFA9zl8B7SJ8TQauin+pP9HQYP2Pc999W8FOXKupmMnPADabOYvPCfh1VfxeDFkpOJB5HzLloqpVSTX5T/3XufPfnbl0/qszZ785cf6rcxeoODtUL7a0FHzGgC3EmP0U8/GyeETwGF3I+7PLxMnMerelDJOPXfr2xJm8dsssdE0GBwb6RPoM3+yNTb5UU0Vjkx12G/sVjVGuQvwNf+1ITnkFPAS0juE7eusDD3OKTZISgCMHxML3oFL7+69OnT6rjQVAchFVrLU6lIhTOebH0uodi/ELOmeq5pBQ5ILxG7TF3mGyDQoAkxcE6btwOGmFrWBvvM5mWh9QsxVi1C74wBXjPwUBlS/D6WSRp5/lWrvl3qe5jn75zrqFpYBE76JEFHOpRRjfEQoAJxPnTBM5oENbGMQNKEJLC/6uExvPYZOpgh54kxiq29Co01GyWVwvDA3FExY4/DQZNHOr8fpqPLUlegjyDvTiLofPw3rTNLE1XnvQwSxFmT2s08MMRwnGKqtIb235w2OSGbXNRlcEktnF2exSW3ZpDlMdrc5lu9O/bvZxEaa7Fx4zGx25iaFfWofkicVc62QlaaZ+aR3eN9wr5bejyubTzMYckFRl/m62X/W7QtDF2Mly5Agf5xfulpbPVBwoGDAOo6AxGEvu4QZdvlKixr+vSovj0lpXZm0sm34uzd7kH6cfw0lWiVlzJifk9TuAPNLgkjw4pKSXDoRFuNzHaLxlzoJBZlcXYAzC++45lwA/AJ6o6335SNpMownoZivAeX/dqf5nKjqpfSNS6euqvT3q8VV56JAmFp/zCAaGX0sMiP0WNAvIV6RZJ6CkahgOJ3+RsQCCHyqF4fAPTRL/MWM2tMYK7Qu5y2gSOo4bN562FnYq5aM/Gp271ABSCTDhzcgIWiyGVIOXSPz7Gvqx1qcaG4Ab4mG2mpJ+lAYr/npFTFwHLlcMpeAgtlTA6VYeipQnQ4k4SB82+6XkdfTsTR45YurFrzNotuPwuYIqnMfss7Wmkjojx/pjOaW+Pn/mGz8fTy0ZfR3j1OVSbH8DY9ViSRv8r/fth4YwNp+eNRYGYVWzsqTynQztoYarLN7cKeR5vxGvig1JWB0bLFudn6V0BLEVX3D0uJI404RG7hV429AzRSkQ2c8KaWtU6u7P8z7M/2zzqWblAXZe/8lf/KA+rp6NKPLq8KNBNFw9havPE2CxkbMX1jxfRuhc6l7KtvVhc/wn+isalQnqxLD+GeQu/Fa1fSBZ2m894x1whVLH29zoGs5rrctCseugrDoh1JYzyaGlxfBKjIVAsktZmMdRYavy/ZvZxx1kx3KAVmH+9aWaNFJQ6eWTbGtH0VbhhK4XG68fbLTAH28tcP/mvgdF21WbKDZehHoB5fLra4CppLQSTH1hXJXfYE3QSgOjzvIuDYoS/2ef7dq1vPoCRBhKFl0KFEVBTOPR8O+MmAr4T31/4g/nz+2SphZjN/E2mL0MVUA2n7x/iLTjnr7Ai13UDgSkpN8EG/wXdK7AauQD8P42s9bKTtfsfFtm/QG+YDmA4bjtY2iJJbrpxew8vTAfyJaLF2gQfERwWOBFO9/kkUCIMQNlFnRfgD2ZJ32q3jl4VDDAI1QqUPgC0Gu/uc0QaxkRFIAbuvxdc+xcfbzpazGBUoOdf+UnLB4yp2IpPxC1rwNJK/yxU3PsCxBBVL/lFbBwDmPnnpS+LffMKi+eqCNsSqCc4TcLHXZ4+13Yr3G8VCif6SXbLVb0yBH2h8VhO+av8eBWU0f6BQYh5XKTpj202czHpp9xEaxFdQLF62nVmJpRrUbB+wKJ1LfxZnYCwE9N5/ntiT9f+uP33/3X2XP+C4d+qvNZmE7EYteMNgX0IF2d4wKNPXklmPRdUFUmGsbbtT1mp70PfwLRhjiI7JZQPH4Z/xDFZ/nioZ9g9G+sF+52IGTS85icc2xH6nmodaNqYyxJWHJsMxEIi1oTgfBV3sT8S0G6NZKbeCoPPFJWHunDZAocTey1W67Grwdo4FdS9VpDqq6FGhsdEXCjrDwBXF+dkzpWtebUcpixncPvxDffXDp/4uSlM1+dP+HHCB3q1i6Shs1U+EII42MD38O8y/5c7br01f85//0J/H7g2jw8Y+KPiSY/X0A9d9ulOqZsqIt+YVhsTeVQp6kc9I8X4O3FCpyzHjRa44A+o0jNancF1eq4Eot0bBd4uYsG3khVVBCxCgSTXxtbMUfJrktwjiYch6OhLlFRhyRVXYcjR0yaCtTBfRtPRUOi7bhF+CLZFIgBJ3S9QfQfDsUBF31o1+jwOmoPH3s/PvhFJRY4hrbpmtBr+SIcvQp8RyCZ9B/mXBhMBGgY75pPB5oHsmshy6fDQjiQCvCi/sOWMiwLr4+xX6kyGHqZ5YtKaPkYXlioXInFvHDfBX80gaH02WAYBzsbjEugHhCXxGuwV84z4Foo/pO6Ygb4qcYnqIVMoiIQ1ea0ndALah7ErgFlu03Z6LEwPRfqM/H76B0hO39T6prItc7IM3NWx3kbK8CVm1jkdg9u6tzTndzalnxvDu/AsATpSe2W93fbGG258VKeWoFesvO3pKEXloswfNPQi6wH4CUiDYKXBm7GmB+TGqiK1YaqFlUsYcpXv/9HjPFcYkV/hN5wSVkZ/MDxKRhPgKxRztHKHaoWvZ5a/hQKi95IoBYH+CMGk9YX37D2RoygjAQHmbeGMrRLTQBIXt4PAC4bxZoSk0dWHeaevEzIbDVToCQaPUJne05PP4BOBhKw1/lRpF78WYuNMhi/VgLWoZqAyx2oDQZCl+uYXaLvd86A0+MI1jYGEnXRWDmQBF910zWAP2uXNxKOJvH+yBdpEK/V/ghHUTRyHZqMpcRYygeEICSWB8VUsyjGagMNcKKWR1NiY9IXgs9iorYu0ORzQ5tYu7w5AU/4D3ZhJDIRaK48Gf0b6psqPFgcXzSL7LokGG8I12pkCF1VoDpstbQgT7/Ibi2iQqFnQZ5sl17elfpv/7rZJa2+pkcBV9wENOCrcg/XBYzSM9Qlrb+DCtCENDisbEycOP3rZjcnbiUhUHpCwSupFEiTGOMAQM8eDudjYjAV07EEMAfoKwwPIF9X1yBq69YUCIejsTqfq+maUK1Cg4GnhkGH4RQX//gV0XG8bM5S0LyNW4CQ0qvbGIGIHhlW0ZD2PU7g4aLFxhqJNjQUHenRoiMFmterwvrhc6lj7sADKTaIpBgLH2AQ7ycfqmMYHM61tn2SMYQaxEBi32umIXCNWCPCkOS1DuVpWh8I2/R86xcsLt/pvCvDdsWW+S7HRyd0Hg4k68Ww8Dt3oCrsqq7l42Kf3aXHRTGsgBJcK6+nbed0OuBz/KqYiDTEm31471FLJJRvKBPtDEXt0fC1U3kEtAhsHGyr4ByxfJkTULNCuICWEyFoBGhqHby5CHA5JugvgcDz1CCWH2IWG2YWSDYAt2J12D0e2x6ElJtZG55qDxVcfxgOdu0TP+Xo9FZP/L+c/tPpS1+eQJ710FUxFv1bNODjDmL3BWVjRX7XkdsayqQn5b5OqX/cYidyCCJCPWzKwb7s1kJ2dQHTFm23ZnfGgFrlpt7lxhfk+SmyiZPST4AMWexBnwXghEqEttETKDxOytMz8t2Z3OSEtPgo27WOMPp1c1JeGpSGF0AsrQQ5E5rQsozLXXcoNbj0egrQHg0gO9/80jpkHOTfV7H41HZ2bkdeQy3yr5t9Tk+uc7gyk07/0trmqvCgD9bUSnZ7+9fNqUz6iTS4BPKo3D8IBXL3Hsn3dnKt3eh+7zTNXmrrxK/jHdnWDmlgRhmbQaXvq9ZfWtu/CCaOaTM7CZI0jPnpdrZrGUYoVArGwDJ8iuSERiXQBXaOgxCB19GPCnECS8dLqetWZuMZzAOKZXdWs13PAJYwcHnjIYjgULIwbA0URv3+dKsAg3LCbOXxB5nNWXK1pZnTMNosKPTAKsp3NzHo7mAfzFCZfyqlB4V/jAs04+yrNvRbe3ObLWC25xW26gKAMozOPbqFY+h4kV1qo/I41P43ANRM+vkvrX3SIOod4D0ITwD+zFp/bnwx270tzc7nJm5JnelsGiMt5Fonlc3uzMbsL639vMd7N2CECNr3d1uRQYRulYktGCqHITzkbk+jj/q9xxSbCNpHMLL8ZXJvv9R/B05SAKnWndK9DrKlnH6U2ViFGTorvO9bRwEjAKRQV2nfUp4NAySVoW5l5AYKfPd6oDp65NNdQyW5gVXKPa3SWherxRb/nzN9EwwsTp/DIciTi7mRGTgYAKZ8rICt6FG2vCIv9ctvF2HxsjtD8us3gJy5sa7c6A20bl9dxYV/3S1vLcqT47m7eB9DqeyUqdcwHwa+adiCUAzfzz7NrXdIg6sM4l0Yi+JtH1pTrw1gO9DIK2xNmoHHYUy59nZVmb+LadM6FgB1DctPY8H77LttynwbgAiXP7OGUaKU3heIqT3tgEfaFjaU5xN0Ikag058yP5PZGlQGnivDy1QC5ggbV6jyOqBIduWlvLyWWe/AeFToeroszcEWBekC9lI7rV52ZV5+0EW5VQWXB5bI7cHYy9BQJt0HxWCMufY1QDFyXs5srmS2H+urASOksdOo+QihqjzdhcjafwPRvLddfvEIOgHgKBPbsPcJfZW+aWV6BpDy163pTHqMqiBxezqJ6q+ONQRmz225a0Qam83dGiEIy6uvYFyIZK2tAHmsu36P1707kx3fkDfbMYHD7DRWH38An+S3z+TN50r6CSAubgC20NLSrewy1Gq3/HwINRLitSZOi0d7BKm/U0HNyADG+hi9hy4Gm4NmcqxsDOae9dEXgOo/xr+5+vfXKvGV1tZAVMu29WXWJhlpcNB3BqAt3P4URATmn9uewEyBmfVe6eUQw2yPuez0Y2inEv4Avd2eyD2DtX9wOzu0BbsDnrFGlbl1dLVY68E+bnar1fTm3YbCbPaEmEhkh7eAhNJ9QmatJzcxBPNC4ix13YMPcFYATOSuodztHXWeuqoTL3edHihW5nLYyzw2HAezKLOClGCvcuCXKo8dNjj7tLaW2X5gdUJZN1XCT6wWxVCxOp0eu8dh/gSUEWiBtcZhr2FfnF47tMkqjYzI00vWGo/dq42hyoVfMOni4Bo057B7qTkXfGKDIGhandDeUfbJ7bbDZxsBHUZvdUE7NAiYQ5mzWv20Bg0e9fBaVV5DLRi91VkNn9gwqqrhk1ut9ea21QkggP/ZOKCax6FWGxmxOt0AQRfVg97cam8wA2gSv1F3MEi3h3/jU3BB1RpW01NtmB0tOkzwqP1oNZugxzAeA15AA2670+FiLXgZ6Ayokdnqh/NP6toA7oIpDbphMxLXwZAAUQQphyDfWZa7e6F1JCROt4CBVMc4EnkEufcpbQg4Z+WxJTxbt6adWNRVI0h9afTa3kzDkQ+vqxzYYI2Qm15DI9bVDunNMraLr6trBMwburRCuejh9VF8DQgoKHP3s0v3lI17UAMmoKSX0CSe7UWgOvI48B0DeOhM3SWshXNTmgJ0Y3u0qsLxOTtoacfRNOUn7cpAp04lyHZNd64X6NqLoAHAEWAPZNvGUF7Y3lKeP8hj4TpeZrvT1LcBgNC5vDwMOxBoKXwnKtpFt1WV2cdtyua9SvnOhDJ0izEkkwDOqjIg0dz2YGVdcFZ46HhF4q3TZozA8XobjiJ0WTe0PUmnKnJeHmioy8NIPq4HHb70AY6lMaIG77vnvA4oV62Vo9O5SDnE0jJOROSbM8rMHNTzUj0DTgEZkXpmALSIUO96AL+U9jWlnahKbgIRTqjxfo6YOoRXJMJRDz7AqVXmxMcqeNzskgdWc8+WcXTVVB1tL4DHnO0svF1gqUHXaPTQDFoXYK/MsgAGRrYb3MKBeEbiSlisCwT2dofU8zQ7/0R6NqK+U6bWtJUWyryfGyYIeIDHogEV8Ojd2JBvDmbWZmHxgTU03/4o7cAxLWqU1XzxZYWFKQOMYCSNhXLADKz3duieyArYoX01X9ZZYaXwE7DKreNwlGHcIEYAZvtxZB1vlbHXCCzoAkqVAbaxqELK5mJZNZXMuztlxQB/WF/s9hMTvU4/ZiOEceD7wrtRGv/ETfwKL+W3a8pGJ3YNDeIn6Jc12HUr+7idkFBpX8RwUKxZ3h3L4Jt7vCAtrmizpjZxV6fXoU04xNRZ8zbzblPZJ95gdmcauHylvUd+tKw2yD/J02lpdR7VQ1M9HMjQnvo1s7acm3sHO1Ze2cCgTVgRu9MJRR3I9z41kIMgjbYxEQK47efo3zLzBvBe6rihrGAaECk9ZqYT8ssn0sSC1NoPGwSP5LuvgaWXOgdBtGDIAcI/gAY4R0eFF0/m8QcASsHBtgszLwKcWt9Uup4xzhuPDRfbPhTZGgj/yCP1Iztw3OwrgejvGFhb/Yofq6ldRmyh3cFZ9SN2TdsSdpG008de1rAx3MKzqW0c3rhAtoNiNZ/zA6sN21DTY+Te3GdF8ODxunD7wM4EcoqpWfracvfuo5IOHjveIjgGekEGZZOu9iDNYXsXAQWLYmCxc3PLAG4ENCwbg7W0eF9ZHEd60XVXvjMu/LmqwgmdqltNST+iclal+2ml0vYcdjLDDmD86D3m0Ma80ssr8AnGP3UfvlWxQsrGDi8kDY4rd8YpVpTH8bncM47Gtw8Jc1eeo0QyAZgyuSJ1bpRVY0CpgXmUd9hhvXFTGei25saf5dp26OMQcEKL2BphI8ZKYkMBYja1jQHL/o4YIfX3YESS8UGp9Ync+oDaGpanptl0nu4AXmAf0B4M53Yf9F6ZHb0JtFmlA2SLmxvZsIKswmJdsdJLg8i9gWj4ciM31ub8+qyJIUizVModvVLXuwI8RoC2PX9/fwwAVilPL8Cv3OMBfH79FH9PrcK/AAz4F8qhwrWjF3i8zyuzj57DTxwXHRVQvwxK+FEKut8v9d2xYjGbyuTCWkBb+BWPmbG3VjndIS3frNKLQLdlNDZWqvupfBuo1PYsNkOgUUvC0AwllY1RXCkAxNdnAdY2jVNmGzsiJlN8Yw90CxzNXrfJ4yi5SelbIAZJA7fy9vNdoIeDqGLpaVdPfGcl432cRwWKgYK21XMvsS8rxhi82UOxr2E7Tr/OrN2T+h/iciGfAhWFI4K70unibJYab5gxkoPQRyV2uPpQmWUCvJUiwFfKD4blB+uUvh6Ogzud0tyc3NvNm62udDkFpXdR2rkhbaSlqS0YjbyEwY8MbVA0JGk6zSsdrXQh7+VywX5EqVeaeIHqkdl5kMxYNUTckafS6xeVyiNkvTA1y/o2INirIWXoDaDw/fbcyKg01wlbT9nZAJJnRDRlvle69cIMt5pKlxd6W5bH3uEh8XQcvh3JdezkOkZU+MkTk7D22eXVSnliAfUDMwN8vE5HZRXyqk5npUvgsY+ZLIo6mcUVmin7CdBHmPEyzMXy76vK8IzUsay2BSvoEjDR+Zv7MCeQdbNdM/IaYrW2kOrHyuzYJJAMeW0JGpnYzr3ahC7UdlyVLjcC0SMURsRizRDvirqERzdg4ZbSqGVZHkNCOg1r6ZV77lZS/EukF5VqEK3K7NsHgALS3BbsEEbNDefT5WiMY3Hfmqp/gPP68RhePra9zWyNSh2vcmuPc60z2fkuMzrz4uklae4N6h1vvqOqsJn/XF1x1KCBBPDlRm9k50fgTCHgMkUe8Gi51m4ABX3uwdSL8MQ0GejpMDUk9z/SPmanp/Hc6YPjFl5Iq89B1OOww63TN56beiZ1jMEAqIulkdztaXgnr8BhBg3JS1Oo/XzXJU8Oy33d8vBTeEl1AG/+vlolra/kJrrgNxBUJ+p6OvuBEmY2h6WODbWjx4vy/XHpyR04QmlpYSQdy9n+5/AaOKatATiT4XiCPZZ7+C73+D4sBnTe+gxILSzZTqc0u4JOzje7QOKS3zyTZu/It1fRLW/ahPHAdiAvMvs0s7UDhyKthNz2DuDHVDcolQtu/t4ghQNTk00/FxyCPLZRedRVLyhPNnANW0eyiw+BNv26OUVFpKEBZWNe7oZTawdEK9LCcjnfUSbIPbelrVfA2qKMAc+oMtwG7mct93RDvrstbT2Cg5dOB3lqR+57KDgF+cXDbOcKnBQANMGjke+hPuXNBsBbAMns80p4X4lUHhBUyLWO4NHF8AtVVqur0qsO4mYcAsAEOFVk5BneAvtR6XWgC6WQnX8MZxEd+aj3hT7SY6iTJnQd6kJQ9bT+0jqsovkhNc1l8+VTfl37zg3sudPSxZYW/VOFqEYxhjr/qfr26OX/k1lSce+AilT8GwzKeyqQFDXTHugqkAhTOBu8/4dmbD8dMmbP1nsrkmn8su0nw0AvX6xgG6+wXDRF6ZSiqYr6MvgnmDcazYaEDYDMR9SxUQCbggtgnF95CAqY73D3uE7lF0rBeAq9I1z8htE8B+0CRmD3L8w+jQ2cX6x8QTdXOA3tFb9xQUsbloacX9er4MUfHDamuySES6l7+E83QUx4s98p0PAZcjSfjIev+0vYBzAbA2aYo903lRmsEw6VHezG/qgr4A6FTDf2jrDT48I7NIvaWOEVunOXC3SKxJYHEO2m9g5Qn/Pxy2JMyE0OAt0w2qoA98I4PbyREE6cFpTptuzWIhAOdmnO5opDisaarqSEaNh/GKbGVuuv+ReqUOSw0NQQCIn1MDIx4T+c3R7FC4CON7mxxexSP0gQyqsN+XGrsvII+3zSjpcCTKWDF0SMV0fKyvQF+IYdtShlsRNBI7owssPC1UDDFRGtMfAyMZ8KGAxTzCAhO4h8IO/HEqBoO2WliIcJ8Y32Jx92Mc23R4q/br6ME79smOVed+Xa3TOnrH6//zLmoAUKdNxixk6KtldrfjLiqqvaGXE6alXrmEKSYrBKKH51e6jMqhE8bvSiPauFfaW2gUO/3fYGjgY8HvUunC8KHLmEYlLXstS3nuvoB9ST7z0kBRQyHVMrymKrMvNSQ0xUy3Gidsiww1ULndpDRleKYnsdMYRTLvOH+jA3iTnGzCi5TSYzpkRjlcLtqBrhlanOh8f3hTMhdEbMt2Zg74Ag3taXw3hnXsykijlT4JIyelhA8Q+pkdx+LrxO1xx5efSvuhPNgetw1trh5+kYO3QvXLDQNRWziOtbZxZwOZBKBnvRBI7FimbvMhu3MhsDrBQzhrVcvFh4ziYi0FeB48OFRATOsYvo+MB/MseHwtqBZtU35HuVmYB3RibCHmv83p/8Xj0hfyILBfqGLiifwfeWFiwE05fHH1hMge4CzWewciNz3KzEzFFo753+Ifn7C0D8rBetF/4bCJntYhkmAIK/lWQiDdVaWvTi3J0s+b3NxkHKgz/GGn3Qsx3WS/SxedqjIfzhvIgm4D5o5jj8D48gq7ELQh7VB488ljWGLcuejf3Mg9hpVrVNdV8lU0l/ocOJOWFW3gu2BkgUmXcrC0MIpBOWJdqQEhPWk3HoORDT+0CLduadc0ZM1Ilh9ojOOBXocclt0T/qxLYaHHfVzOaNp64k/CzwAiUn42+4SS1ANdBwLhVPBOrEChjZaeBwrBbo8lJzEItiFAZMBsPqG/OC7WJ7WJpHcIfDDtFp5hECTu/H8AjeoFgT8ZTgEfqGBHllI7t6g2wEMmt3lNt9mfUnePXT1QlUEyXIoxUOOIvfZdZeS4PLqLXvusX5Cmnztjw6YGYZio7QZJ0UqhG9EUdtQzQmauZJFR5P0bOWTEPktTVl4ClITWhasdYK5BtkQXR8H3yCl+dk3zB5EwRgefoF3qtPL8sPOoH6K1OLMAMQF6X5XmUDrx9wV3Qs5G4skAhFRPiX1rb/Ov2l4KlyomoXpE3MkvhogqmHF0A8BrlJ2ZhBGwRGx5B+P+zjlZwuJ/x63z1X4wCRCG+cLuBtxUb6okADoBsevAmBejAHwVHhEpT5EbwK79fA3FYchAU8iqeYtSKrtU8eAw1YOYr7Ce2PW9A6sMDslViQYDkULoeNyz/Ak/9wAE8LwJ5+NbjzIHqB6ufNBw8HPiQCsQ8YEVXEQQ0uwyKMym8WSCcjba9KHcsoqjOMMVo1Mbz96CFzs7EPGDOvuTspwCk9u8+nZB49n5Ju4ZNeIsQvmJh+8HNWHkfTmKw7vMdOpfDVtXkmioePkW+jvPCQmVpMkgVgsWUssRwWX3EIlpgqy8qRh2wWMhQMmm0t8cSy2g4qmRWzpa52Oh3eD6e6nIE2kzQ3p7qFTgHCEYGy4+Ta1+QevKHNLj6lA1zpepVJp1lCHvQMUqZn5JePkWgDWbw3h+wk3mn2LAhEwRz7oMZGZpqbipqJcXVRWiyPd+Rax5BBmb0jd90hO0XAQfn2ClNo9RFpBnZWHnunjL3KPR7Ijd7ITbViAj6Yaq61DUaMdNpguoQM+eI7OHKQ2A71Z9Z6pfRNaeol159WUtaiSnTmT49nd4alW28JRnhPvTMt31nHoCSDvbn2VgVtLbscAlF2wJHcWCveCbevS50bcnc/XhUPDhvgpAsA+wJV0BvGc6vYmr5vfSSA+CG/7QXxg08vnZaG78KAMAAssXCq0Tp8IrsB3DWmb8fVR5MkafR6iYbKLALbcCgBX6uINfJ9YFXfAMfC4hDrMpjw69a0wGSrIr5AXJqC5Z1sx3tL8+Az6zMoPrElJXDnnt8lRSDBnfBXN7U3yXsfCtRqDaiEEoT6HAkYSK2cI1VhqjKPajSPMos0e1MDcl7plpb84sfVAia4i7oEzwgZQVhkYepQCaZGftVaMzugmGo/47WTWm2bOcbbPtaGwFAc0CZNDQll5bF4StxbXUO6f7RBufFG6V6Xup5LSzdhTZWNiexyG95md49KQy+k0WcAUqJSuPtHn2HgYIYDtC1hXQB5lKdp2PonTiMP1LMg9w3L062519NAsGDjS0vr2VcPSyly9OBUn0Sb89GcUhGfCQ5Y5jWhEXLyhKA9YiTqH8RcFO8QdRLcTQYjEnfM5bnJFDvufyN9RuHhhRachsPr30WX0XRgXQZ55WmhqJN+o1vl1/HUfzXB6EQMJCGqsX94JlH4iP7bUOfIEfgHo/LEtRy+kWvfxfwsTNwl9Ls4WdcIzxQE7lI8EjnF3LmpRO0hyo9NVfaSQKHYJdS9YPo4h6XW0PqeVbHopWBdo8WGE3dCZeNI9qoNZS9dFROXQvWXtd4LcmKHwjGMGJX0X7CgMiMaqwtFKn5MhsWG6FX0h45gVM/rxjdQw/iYCDRX1EVT9VeCV5JigjupWVTPzqZoDCM1FctCexK6OxVmn2FsMRaZIy/5rF7E59D9T/8sJs5fS/lpQY/jclbA2/OBupYW9tAYiEXR3IAWWX2qAFAkgeKjGuAqCMsVTqTnf2a/UOG92AcckvJkQ0nvKN1oOa+GHG8IpIr02MDClRykU+I8MmsvKyoqoGtrCW/g41bLny1lJT6WWfC0Tw8rz5fQf25gWb6zzEcLkyEeCk5i5Lf6unMji+jbsLRBPasuvKF/8W1K6De7TeF+ugQf1Vv3pbRzAxj37M4QUGOl553c2sZ5E1pNi7G4lL4t9XWQyIQOfQak0N/bcBUOyL6L3ognj30/ymHAGCgmqvExdnfJ0y9UgQ0PXh3pOReJNlnMkUYA/BKOOlG+MBtp4RtPtVO+91DTFpED5nOhQIeCyqK259KjCZxVMKENigADnAEhmToolX1hdLgcBnC4wG+dSVWH1dFrG0iVBQ190MRzI93o0XTqy28FgHR2dYk6MjfLxVytWZVyXeBEBi+ktXeOizqopKkpXL/FdaVtmxgeVZ1jnq4KKI45O/fQaCz9COpyf6ieBVJNIWfPlUrqapDTVdc9ab43u7gtLU6Sww4v+L57TkDFE7OThoNY7m6Vp7txMaCAqohiH0kZpfMHH8I/GRQBR1UmjGP7IXRr/HDGqj6eKmdxTcqbg+zyclJAPFxaJ2tKVJRxDxAOyk/BXGGnyeuxUHmIaY5G7wEW98kv56SuqczWNIBdfrOQ6+z5VF0xF9PyhNgQD4RLULWwGxj+gK5ECDuCIvlHrwvyGiMT98aVzVHk+jbTUtc72Gdyr0HbYzvk+6h1gJOdrwNuP+h4rJ8JtjNzxfZsF50CH6pIK9r3ZdV/+hj5QubuTeQ27sqDQ7lbI1xk1lmV45b30x2oDULz/2dSxxuTc7TFZiuq/SL68hH6LxNP+e+qbVJ1/ANvBQorge51b9dAckebr4433DgMKDqsqPToPlJxhyDN3smNbqvKk+590orqQlpRJHxAsfF9BL4A+5vva2+CNKIK46SPW353FFayxo0pmD0eDyIJA81Yj/AXMXgCA6XDmTSbSY/kZt7It7s4nvHKhGLS0BJhGSLkTB6ifeQkgJ9jwxkTsku3UdZmtt00lk/RCXL7wOzvCS1NgDiupd/Lg9jAvCBNp+WJJXkinb2xpR96L/s40Axt5AFO7u6FwoWAO9jdUbDGGym8OyJtEZx5RdeTO9lwl4nOdHZlvhJtYpnPCyoemdErGvONPIVHdDziTkfknIShNjvw1CVWiEzG0dBaNXGT7nWSdlG/ghrqQs88jk5dDuFPJwVl5YF8b0h31uRDLgVQ1X+WgTCzNiac/OMZQR55KY9tA/NJKtfszhTqHtiwcCJkWJzrGMk9uYXjJXPM7QlpBucpL69Js8yt4NENdCh/uwrvuaZmZkwa6YOOs51v4NiV0mPy8pQ0tSJPvQa2QdOUaov1adUKJflrLSYO8D4KmjD/e+gWQnvpFij4UDKV/I/f9s78x/NxjKzvd9jZTxZbX31gyQX9qnj7466X63b6rjaFv7+PNyf9vFqeZrOeAncmRRb+DUt8FWLv7Rg5U2uqzJ8UMRNdbbEwEgeIRJMn+qiGP1UsAAUnYvxQMcbMcImuaqdXjU5DcSpgQKkmUqJz1WM9KWSJpy8aLStQXeOpDkE7XMVObcSgCkt1BS3Em2OY9xnzJk1jFnZlfib7ts3CS0CBhqtlFuZZ9v5uh6VMjRVaj3qilpYqtBT9Q/SaGLZiAA2bGrSG/ykcEXbKAIvZAbUksyzvZ03AG+TEmjuRmwuXQbFyKKDlCqRvmLmrc/jXrWkNKI11CS0qh5fu2vioCmJzqAjGcJWwhmF+njI9roXZavYjC/yX+i9hP8J7WgDAOkIn1gzDJzEOL5uhfRXNywAfRZ7bsFZH+DK/FcpV1AFHhFnIanXshy/QvimJPDw3ASMHf1hql29teVHP/qXoye4X4gfGSKiCyXI4vvE3lDVHNWOCDzaSXfeFXzqc94ljeRVUPCtMTqkXRKxCX5/0KKuvLyBDxjx8KxIwLtAcuM6SmKK1WTT2o+E3//lRtmfwUppbyU1isrD3U6Pau3tDuWfDrODQwL+vhZrJKA2AY7RKM7pTwHFvvfDfLTbgSn6+WGbj5mhYwabClKzFmF1YGbRMmkK1MlpdQ2EW340pCz/WDM6mrWtBv8L7+2P63SfZufFtYlHt2zA8e1Ezuj1b5fZy08/IvMfUKkepvLr5RnJ/hbUudtxvbEg9D+mgZz99Wr7XS3/9OtXY4Gc1tStg9mCinX9NcpT467eNKk7Au6IIYP/r6ZjfaijE1+CHnwDmuMQ//Fxpa2m54LBbLBdtLNEDs6s744eKamFkK9NPYGkmfbhULbBNGXLYw6Zi8vRMbmKoSLGEqZg0d0fqeVVYrDjlPSD9zKO+GI+qUGtYXVNDNvHT/NgHQKqYU2ZtOlMiTqamGOQhrZrOsDwkDM4U2EqLnWkrs4bPlAy3iem4UUbRLpHD5pbMDSWgISNE1KvySNDhrS4SEA3gy4QvbDiR3zAjn768WIS2DzG41ux+2GU0oAjsEuDSlcmbcvuL7NtBkCgIv3W7Co7lwejf/oNFUZceL8vTFEWdflZgYs7bfWoU9fz36uXMj/+DNwvVQa8XFj3PT8PtDH3imwXVGgijjE6/kB8+NpqJU9xRiiemGlsu3geZT37VCd8+xS1BtafgmgDONmY+pl8Q5MWsBuqozMxZVN4E7UrQKrNrI7/O+Lvc+EpBBaNSPLt6jyyIlI1R5gw+WWzjGtX9yBwCMxEOXD+FgfrDwHWb+tJNwgzdcFv7tzdZxAtuqga1siuPpKW+49qvCkpl6ePch1Cq1Og7rdToOw0IJLphikRoJT2qdmRgUS1q1DAsTshNmK6VxU3CSVL+JX5pFD5WavH3CrxZ2jqN4lBzwxuDYKpiHho0EX+v2jNJszfZFdDwAhQAflDqekosIXHtezKEVAxXj103QRsdb6VhFu9T5+S51ZTBl0QXOGDxD0LFlicRLbcWpZ77ZLiAmhNmboZR1FhgOvzxsFV68BCIGmUZNXiLYN+qhLx7NMf8eI150R2T8YYonGRVkSq3y1VbejGNESfDnqOBwoUt5hPHrI5oHZXeF8rzXoP9lCrXa3FUpcV3PI5qdvGhka3nsnxx6VH7jGtHMWU0CqyBqETsxk+N1AGvGAx7SyD18JwAXH9msx+9qRmjp9K6LmL3ENk4k6fBBDCObVeqgCU0JtJY5tNYXBpoMeNdaVhcqWoa2XH1EXlEIIx5hmSZjY7MGpweI7Do0AKDuIEg8tl33ZLWbqgqW/Osjusv8uwH8+wD0W/KqkkJehxjjHVUlA1CyZGrav8583RdMAoiGDyk6y4bkdZksQnqzBJDp9+cVFaFXbDhimPVaJ8g97Vn364S34P3r4wjNnh5414zcPdwDjxcN+4SJgAYXeQKPFRC9ShWgDCrZTkMXWYm1vAlEY9dspSpCQ+5ace5aEPD9fOBq2IipkWGN7xDU55TqMi4ltrjs9VWEaoPpE6H0cgkLEZAHOKjMaSs281YCEaKVS9cpOQ9n5lFI2oLRDNthoU2RPUYKLveKB3RE6mmyp0uW0VCRFMY9LDe3e+4xMWCOZztLuJGjcvlrM7bxIeP7aqe4WJDNFWBqW2zO8OAHhaD4CBo38XiYW99+7kT0a1EBxZQcOuel290SEMDpNjPLi5LW7fp9hzPueU2pest3gXcWaZzXXNrkTrmkEauDZB9r/KsTXmwku1pV9rXCzl64MOS/+s1LLFGg4alhDgdMZfRRFoEEYm0PyR/by0//kMYROvk73+oxEd84CqNWOORI7HGz1RfQbaDI1f9kcbjepLlRvTfczpsmDetMXAt/6OLPjodDpYKrSmU8lPKscA1q8OuZR/DiI/sgUkt1sjV38ObSq2kk7XNkhHREv5XoiFZ1H7uj2LqbDwB8lM0xcpg9h4OPMvxXQrCXG1Mt0HtX/FTHyxVIqZpDv4h6GcGNuw138NOm57LWq154moA6l4pEhMf8a48cDXAL3OuxsqTTZdVM2JmC69/iQRC6heTSdy3TaE/BELmpBn07kKs8SISrJjF1NCVRIPaEIzK3AdLDYAzM5gro87Y5xAcQhUe+83RcKrex37y497t0FnBRCAcvZJEZYcenbs+Gg6LMV7CyChy04HQlUQSNn4TgA2v1ZviySiujS8hNgQwP49ZdhUdQWZb8EW0sU5IiBExkRATTdBg6Lr/cCxerr6C4SdCRedpniTq7mE7wHoAqYda8Ri+QW/1GIhkBM6z0dipMJw+he+sqfpo0qaBioCDAUmEz6KNmNA7EEupcMp/jfHMqQIm8DZ9gbO5eFN0cMNqGN6pJN/0kkM7v+U4c/Uvj2C+P1ygIt80+Hug62pT77A1YkkgQI2+JByPgOwVXpv+sjyeiOLgsJ7381r1yoFlHDS2gjCGJYon/IcZ9Qj6GRTxmD2RAtoUvJISrT9Y+Fr9gP6oP1jgDydoP1ha8CH/ApGREj9rCIiNGEt9Gw+LeExHgqpbBCNWMaBHwYpkfTSC6ZJY+WSJju1QkG1m6lItDWgVu4YtN9l+aipamTYZNBC7ZqstWaRoFz//rOp9qXXEqwoOSv8PLNX7D3CmHj5mDBlP55cx7Eqe8tHNA/+brHTcgFyBItvS7anyuqqK7Oj8A9t0qVQiv4YaY4JRwTx5AumK04Dsjg/P7sHj9pMuW70M1ZyJSrHvQWZpMTEH5SNXyyyV8Ac2Zd7loAmeBbSJ721PHnBdbmfI6ciDoasIVTRI2FUF6U0MhIPTXUsZHJdlls+NnaHoFUiU12EvABlrjSMs1tlBgKxyedx2mOjRQMBl0+28jMDQJgTib7wB8LO2QYwgSf+8NsUyYXLW0cH7d5rnmagLBqwuj8fuqsLwzA57hYc6KryLK9FT9Qf3VH3AnrwH7snpwaDIdiRyek8FOKHvCq/RD6wmdNRkaqdGLgJG5pgfVvS4pThW8hwyGAGIBaV6Nqqkn0jTt+SNh5panbXhhSayq/eMpVYXUckBL8ojV1GFgaESqHA1L+x1CHL33czGXV7WW1jUzYtWO4Tc5BDGmaei1aairIjbIaDDDEiLVMRtLIKsmVma1WMumS+aGq7+h19POKq87AbevqXFabNfwitUUrVz1aVezKTnxGtW1GLqGkr7paZUrKi1CuPu6fqK/VRPkmL+iUeOXFNZXZRj6ByBjuyXEmLT1yXuACicXmEmVdNnZI6xkS9LNJLbntitEfrMGrkaKjbNgsypqvKD9AzqnXOoPokZAqMh5pP8Ck4snwWtszvT2b4OKT1ksccv+3CBjvk99rDPQovzvnsOIzOzoHJYlYtFWBmjSqZfUqBtQ2XYRnm1XQ6t+j9nhoep8sa9zNodir5tqOwuqOw2Vh5cpmFvtip3bsm9oxJIpayyUa0Lew4bkfva5OlujCMtzd40qoMN7fUNsfayqwvwXlpdkEfvFmvPhe2hhfX4O61VF7Ra2F4Pa09+Pc9iPyxl1jaM7SXjjWKJdKHc0KMpkUL0Y+MHaXigj/SfFOuSPIoN3Y1wcCyxSEG3+6SpLeqObSZGexg86SqhjFT8CBF4Dw/Gga/TqqQf5R5NKzNz0uoragm3lgrQ3jkO0MxWP5ec9RaGumksg314QbD4QLq5Qy3g9sGFPXKEbQIVQWhvQGtuBwb9ZkiOYHUYUG1ERTUeUpsFl2atVlKg6xaKp9xCMbr5pTluEwZBoFYYZIPtCS1GNlUss+gZIGFnfBNN+dkOKaAQAW2RAhXxyzpl0Ouqyd7yOJm6RDRci/+UA5/UhK5ReE13pTGWBI6iSQykrC67M5KwafG7GOvExmDSBgV2z2VUpbJ7e7JwBdwfUHGc03ELl87QRqaqyhV0hpiNjOGc1Eu6nM4aRwhLAg6FHV5WMg78WTR1XS/mhAKOCo+L29owfi2g2q4FKmLa/TUV3/0GG45H0yVzCcWS16hY0vRY2F24MIpesTR3bD0TVxoLdJbXvvd/ev0k6QsSXB8K3cYTSYNCFHuFDQP/Fioy+Rj3q8lM7KrJpMZsNsPMWapJ7D5f6ckHY+PJzxOn6gOxOjHM09Rq6UoTUaOSR6vGN06504NziH6R/wFfYipTAnqjX/t+AT6wUX0Gr9GhqRHGdAk9K20oIURjV0SCZqNud4SFGsUkJSumUZ1J+rGEqgf7pXXIetyHkR7GN1ooDIn6MLgqzd5pgbOJPd2+hUrJzXY4P1rwyvhVawvlPbL90jp84b9/iP2QuPhTld3pdvxcWYf2KRdrsbMi2rtG2MqN/kSjweAp0YhR7Qj2uxwPIpwNiUZ0vf9JLUyBsFI+La6ofp2sqmvRSBP95a2V/33hvx3lNRd//0O4TFpfqbRbNBFbNa9TlYaiL9H4My6QurjMufdnDJ2JeME75wejy6HhjTYHUm/DF4ZHajO2Yiia1FHUzrA5yeYCop+Ol9B1vmodPn3tN4/keF733v855TrZ8nC6I1aHa4LefzflOrN6kbZG5IePCcV/3ZySphfI1h4jIqzdkIZ75AeDFC8B44+TZf3YO2nrNuatYrUqaWNU0saopE1QadwfFC/XTFGbAPyYV5m5h7OHfRIuRhhjTaFLTVxRm2Thyn76Gf9AgwV40fQn8XrSb4pwif2pDPDVmObMnkxpP0Nh/XUgkdB+X42dY9C1xAJRT9CCL85GY0ltJtTaXsO/GrsUbqjT/dyp433USqYwy7VWj49yHxWhpMGtnia0VzX4gk4RYb2iOvsSOvY/889G9brtePFCVsBWgmGtCsOSrbKvezSKZaBNMwKofvWYGd6EANSjxrTRMRE5HYvETSESvoUBnolQaAQ7L3CyoERQLULtNLmxO2Mh9UrBfU5MHTeOo1QhXc6kJmOewHnMk23lYwAWgH5UpOKpQMMfog1i0na88J2vqsqBxh1sSL932dTWgqbWTmrNnSzWnvGlz+32FDYYaGg4Gw1Rm2bmoNgEcX7muwrDF1VR29LiqnaDNE8zL+NjVhcKI1ZglIHd4KFPqsT0rEwoWXkkbd6Wll8pG8/QoerxwAlmJcKba7zSkIoy46wymjPG4Rnsq7RoIwOh8wELgfp44KSh5sndqwbVqhjdYPdVtVpwUNLqaxqkFeoXDg5btqnDwHgG061Sz4Ps1pax/dKAwFpFejhZqosTeV3okDR+QGfv6WfUKBwemY0Oubcbk21Nbeem3rkdbmZeDXRY3dd4xRaF/Rxo+CMISGhHYP0r8DH2SCD0J37BCajm3yeOHS/xAS/08BK08LYMzw97xLx34fX5erFRZGcLmSxrBsvwd69g7eiK5IdBFwiQsUY+o0jIH2nEezp2TcduWHG+R47gv5/xiIbwFILfDBCcTSHuGov/Fe9jS8Rm/yuGQyl35lXiTxSg5We61v2sQbd5se3BCpUMXexWQxdTxGIMXcxc75TnvcrGXSMTsKeLSp73LYrDKL4aUwC7jSmAy69TEuB8CzUU9hpU25u9wG9P1fsjqQuREDyqiqlZiz0Av7jNq+VnLUbOWTeGyClFw4uTOPzCLmWJlIVO+FlDx12+vCtdPHlw8+Xd6qqvsY1dPulkFHWooZO79BIs0U1wl36CpTo6AdvTWQZ/4f+TcGKe8BeV4pFOYtljfg9zzA0BFmEIRXrnNjnr1gRDbtHFTGFrzYr2w8f+MY7hoKCSbkNV+5EhyusCDeVXo2Izf42PscZi9/H4xXAhHwnZSsQx95iVLrpSRoUFmh6GYHbqBYBD9IbdDG/hi8GzD3sHkJrCkh8qrrRQrY2uJFNodwZyEeOCDSZtB07Y7RLdHk+oYHsV7tlwNCGyTeYjxZa2dZkmi8Zh2otNl2EvfqTLWom7x2IpxfNiEbucgdr85SrUmhXekbqqq8IedwmZLlwthiKRgqs+1PGUay/FhoZoUzKarG2uh4GXswn5YnEe2E2zPgfw7OI5d9Rb4wmENZNyVc+BEs6FpssXbZrPo8vs9Fh4aVYQA6FKjYGQrIdGL9Pl7IftKpDXyptA9Oav8VHfVWyCBVvHWbB1vBVqBIixfj0z/YcPKCw2fILxmH0tAl43/KcbNwfdQXet2Sl7Fz/AvDTwe0Tc/lBT+aA3FCph/zlyX1C225SNHqnjjfJmgwU6QoNPsi7Qwn1u9VNMpUw6rXQ/NVh/Wk0lj39CDTi1WwCog6k8lI3R7NItuqP4pbWNjPrQIH5yMLPdr1kYYtbFriEOCGYXx2Jn6+bylt/OjaEwH4zmxtAhGEMOZzYfSHOduc4+ZaFXeYRpt4GDpwyfAt0YfBMFrr3S6TBa5+LFhO5UZLTNJUO1QB0e4aq6GbWHLBkSj1/JnUgoW6ThXcHdI90sAW5Io23sBtL4wnwPqephxQbycbXkNgbkuwPynZfZZ6MWuyU72Yop3kbfKd0T8JhjSbgz673K9hY8wu/cxIK82Cv1r2Lhx+3K03V4zN7ssVzUWv4jiKZqDwWceELT/PHpa8xzgrIaYXodNfzB94Hmg8Y/yLt2pRROfK5aYj1KkojXVtOPpQftMJXMWqc8PphdXMxsTsKccg/RqJTyWmLy97n7mIL84RhO+u2sPEVpFpfxwmxxB+HUOazMz2LMj5U1dEBhJXl1QPu1Wwg8Fj2DJ6CbfowVOcyaGcSai8KrWYcXAUSDV3MevEL1JKQzC2fUgNtKhwFmIVINEX4Btfhy8LaA41SB1vdUST+S11aymM0XZ5HbWMpOAJTS8Ki0LSs3Xiht28qd5wiHuzvynSWlex1kT3V22NbXeLWnNlowx5A+RzYJbYohfYoflA+hJngUxAizFVaVQ2S+eB9EMkRHqLQnXl+foGx0Sa9aKZ8eJvhM72AI2667udFtyslW5eGprfMCb7u8Gt3YB4kNV4e8YrCYQx75RtxeQh8sjA0zNYWBaibH5dsT6F7A9i/mMV6ZxbBwUytS944aJ2b1tfyuO/vuTWV2Zyu79ow8pdXV006jSje/Ncz7ctxCZ5f6lhAL7zXIsdtnIQC4PGUC6bwrtf0nDS5BnxgkjAFOH+5iL+6e9dtwVjDtBbmi4BzJAgLHmEmPYUPqXsPkp23j6AHG0tEZJjf2Ljd1i8+KqJQ+KY86KdMHdU78ZdEpGelnpZF6VhppZ6WRclYa6WbevFT/OZzYGqbVkDce4n05uxqDEyg7346x3Bm1kt7AsTSpzzA7tAUHKZ9hs2l+R9X5NRfOrrnk3OjqnkZA1FXaSGPUIzYOqf8NBS2i0WS2dtDYHxCuY02dVN6F726h9X8Dp63ROwKFP1Q270jrmF6eLueyWysYIX8HvTR163eX3eQpgmcty/+kn+bGw/ygXsHAFLncVYX2oN4PN8HcM0IawkHn6r5IphLxWF1JEOsegjXeAMFvWTBeyUpbtxFshkspAqH5EtAANurwQ2UGdhtfHkheLirmVxeI+Tji/rQaTZvdodG4DaIAX0i8u/zglfzA+Hsf4VE72i5Iw1uYO+HlXfnhY4xptbog9T/M7rQp8xsU6AoZ0tnJbFsPpju9+zqz9hpK4iGj5+RZWs9tDdErzLOA2TCWNgFW+w/T59krwZ37wDH5isSQjFwtjzeJsRLgjzhCkaNeHW6RvDC+JYxzqwKuIGzx33lq3E5n0KbCFfFkszUfuga4forweTChZCzQVGJCnlDAWx3SA9RFjjJ1FEiH24LyHM6LN9LOc6VjnqVOx+X9REMSrzUxIMyq+ADI0JnmjvwMFELFj8l4bLdgezwgZiARqt9PPMygNxDwevPYFjfzqYbzua+b5icAP8QdjifHMO3tzj0cz3QrkhuvAAPDVAFoudifSY9kn9xSpu5QgiRp/Z08tiT3tQlumNQzaSotLU7K81vot8ZQXR6fp0k1CMBSqPPGfaFtk0ppsC+zMSoN9mCep85B6daqNNtJwCkMY/cpUnhWFw06/XEHQRF1vpup8wt36z7PBR6DAlHmziZyKN+ePYUZdVDOZNcNsCgny07AQmAOqz+e+EZQFh8qQ7e0Y+BD0md+VHzPq7H8gJX5B8jhYzBO+eEt7seM1gR7RIT9iECdaEuw94DkuU2QPQmu2a770uCyGkw09RsOLhTeB6ykxbvynXVpaltK9/BBMYuI32xUgURiHwDreZvdBpm+X+nuVP3R0eBiH6MqtpX3IGCRsFcU88OHlkzpIw3MYI7z1vZcRz+y5S5fVf6WqXY7/jFeU1UtVDSLwSaKhIzsfCEeCGUC5j9Zupcba8veXMNHEHumtpW2JWXxlfB+vLXy/Z13gtTVCS/RC3dtTRlbgMJAAw0BQ/Hi+VaHsrVIcsKnNCHwuJBpzmz1M9oAspwytgEsmDbXb0+cFtwVHhg5/vL8ffWE/vMkix7R8Yop01QDB4wrsfkACXv/bQymUAWys4deAbnvFaq8TnzCyDYTS/LCM2m9A/mgoefG7F+Cy4GF5OUVaQZEtU1pdpoqQOdeQXrdhuaE6VsgtbAhTE0h9e9AwDF3C5hNKN7YGE1hWHp4U8VLgWiPYeHZSKZYjkNTp05WVb6zzGBBIFBersNRAnwFaQ+lxW7oh3LeYGSEByuwcBwDdPXnwYnmviInGx3VCq5pvE6H01vsEibo9njEvPsa9RQx3G0UvbvWDpDcxt3s4izhBkavUWOyXrigmnmhKfyMhhnMqRu/oJv39IKGPOp7t4fVGKAvgGDsQyIQC9P71wKmkGbdYQbF6TT6hJsDkjZ9dK5l9CTGyRsciwkWlrJkE0uRvk8xhg4i1bKL1f0EuZahHfTTK5Fh2dgjAe74R8AhIbIwt/ubbr6+zusIu3VlW9jBMOb9rQ1BXhlXuvsKYu1+8CgbI/mh9PcWL8duAnldxXDns5NIeZkNjj4ktNRi1m8fAz1oIUmh/j8IgqqLd2Houj7MAACkhs4FNDuiwbKInnlQZZuZM/cAKExzdHgPY39vJOgNV9PtkWYylh/2tQQLuMsdVY0DJu2MJHZlYQszmNEV497Jy4A4A+tglZ60K/PD2YFXSve6rVR7VxIN+8iGBmjR3alMreRGt4X6VKop6ausrKio0LObta+TQCN1TcCC5CZmMZ/ZsX1K4Djfvdn9j2KbcarJwFVxdxnGfPPOxVWaGD/sGAg+BRuIph+7RZ4vhfNa9npo4LsmETnCO9sCJiJ8u0osEJrGda8gh3hnTaD078JvxBKZOvxE/DHmcULDmP1qSlyhvGMi6HI4KD/IQLfgRXaS8UFwVkobeWlL9jzetf2PiujOZ8B0Zta7Bc0ERQ94tdWfTxN0w5lD+UtW0nSmOi862t6mNMW2NaLWX/fe1Nlt4AjnMGjVUD+hCRpbMttL2M651m65u5+MMIklZ6qINyxXswALD3uiVM5CGMB/7p6t0L2/bIVVe6nmVHdo4LLQxNFuoTTWjFeqZ5F2pkGql9buofsiviTuaaibnALZq0b26kln7uWY+kokbm1HeQ2CyFv2KkmvetBdcqWXvQoR64aXOTMzlRimf7uH2DfW8x3oGSOBPu8tYM0iH8+acdOxQkOySAnGrJTtiZGg/AGa8Psjn4g9i+zKnpXQuuFM8NAkg418U14dv+zGQeffypiDoPEEyJ8iJ0N+nFWWoWR0xGRUwcI1lohd+oGpGq6VTNMA0uWb3PjL4tkaDN0Una+euoGFktXTV+yS7iESj6f2Z8KFJcuLaGVo7HBiCXBkCdL6O5yDYJyEtorWvHEZgveqd+dop3hIz1qZCrCklcn6eJOWszIZDhbJ8GC/lGS2APiZZXsgC2ZqJskCODYD7MQjR6igFv6FFWO1kmLD6XBLy2e8QGkfuyg6YOtV0NlOf/JTdXSUA4ZRN7tMnKv372M8x638ORLF+Fb7676lRevU5jMk7WysS3zXlGIJMRBQp0BqimJ6Tw6xOvXjH3FjnrvS1NTAQiLiVzWxZz0ulP/A8n1hNtsiHCE7Mvh0zbLuNXWxUw7/ua+/O3vp/P9z9qtzeTAxOlwzmCSvVSAGc5Do9QAsmhN2qsQisAVS/2rNRcPGAN77JO1MvRcCAQvvjVQCSrsG+wTpKaSF86I+itB39Nb2mug7D/0NdDTlMGX3uKbmUmBX5fDIM3GYUpaZjAoPwM5p54kBXPoeUS/pC2eqqZRxxjGxuZSStMQ88/j5CMar1q6fjkZcYRYO5f5tQZm6K6XH8X4MNW5dyjwc3evLxqlrp4aG0SzONvlVFJ0bwwEVA2Mp2NNqMSh0HgAG3FCyMZoCluRS7G/mz/83HsPPjdEwfvyuOeb/7DPDZ3gBr8/UJYx14BFbFBsiWIdtRuNn9gITpbL9ioe59outvCF0RyzVVHq/FNIQnFvJvRL7W4za+r/ffbuftv5mbIvV0QLvX8K70lNxJM8IkuPYdkXwynWflf3CwFzoOcb7FZtPBmJ+xiwg1YKHGJzyyC+wAdtxluoGYL9jlK5hbVJubQNWVp5Yyj26yUKLd7MVimEJPMd5+VAiEEmxND6HVHTgvX7YNfvH5LQrNO706IGNAblZPtplimqMU6BLx+zDcakvnZt6J40tohp9cVLqeqdsDGaH5tDc5x6P+SzNjUuP3+wjdm/eBQKLwV+Qf8w8zKPaDYKWGxtVxremle55ZWEgd/c19IvptljQaTTKWF1A8yAQPhbH5e51aRAjKUtbGyxrbFrqwhsuuhlFm7AO3Mp4/7m+TLrmNmZGhWKbMt0LwEBv5PkxjFvEbHcr5YE+eWY6s/FYWXyo11A2hgE4TNZ7V8lSmU3TgDJbA5mNVWUK6k5xY4W+tNK9nknPZ5dvZFfm6Y6jL7MxJw32QEvUBnB/0AQIEtJoG4Bf7hoC3jCz1iPff0cV2j5Yi+SMJDQlkqdAiWROCL9P+zsM31pMwiJ0knunlO4+EBc5d0hSJx0I6JZwmDHxuAmS9UxRVUQ2ZAQKk8YifWJ7UY0WILBgAZithxu8jaaZx06RsIhA7a/hBPA80Pznr+VHeAw5iqn7PTXuGpem6ol4xGDYUcRZIz/mXcENcr526yMhjLHk793Aq8jNwUKLyaIc1P49KeBM/owI6X4OXqSuh/PC6xmd8wo4DNh4sFjAzcsvGTV5ciezcReZGgOtZrH+/74qDS9AaSSr/BPl2DKevgdgmvY9JTg6DjajqRV5YA5IiXznJdkT8gNInUZHP82kkG/4gAvYomhB3k7OCgE1Mb1PpY6XQAmVjVtA9+jgQuaFZSCnHBh0gvGrQHam7WkCdWAviqIUpszAP5iY8lSTJoGJDX4rnsEaE5Gf5kZndhnrx9beUsaqGChAfoxXvoSekoGKigUmwtEct/wu7A5Eqo6ywEQBV8QZLhKYiJd0uTAKIwtM5HJEHAE19NCHRU4Xj4boQkHnSYgj2dVOukj8ITK0ZtYBKotCqcNm0lLnLXlpijJOGIIfQzFaQYyBDJP43GzKemg39cyul6CmjMAm7MAAhISucFRmu19rKXkY7a+Pxy/bDpjsdJfN4lI3C7MZXgUGQ158+z+3BYjtNW2Bv8VMWwBoiM777r4FMHUdbgFWZe8t4P4XbIHCnEuFyWp0dCemmsVRLczipCE1UVWBFdeOB2beyWgxfVDpMDNaWHwkv21DJ1740MiSyhwcqz+a2Tr6KZmtqgoh29om39sRKgXiWIH3yt3eUQOvig1iKGVktRrrEkWZpN+GHSqqYeCKIzP2Nxq03PEmFp3BxBE2clUGO8pRxPX78RWc6DRHMcyP9WNq+RhbQmqrUJ9MtT4tX+auEDCS5XwvkVtg/oHV10QUaXAJKI7u5FK4NnUN4X/p2uQBHgMrYCZm+fZjEKnQVMvzOckkwHZPtmfW+lEA4tPr1kFdRhoE8/rW7bG+daqeiVaY9BR+P70uucp1FQ3Bhv2vs2G198E5FjFhRIobSgCpF/mdofJyW5oblvvaUdhR9UTS0BJ541EeLE1BQSl+mKDNPD4xlOfLOawG8lJfZ2ZjtqhqicXn1o4Gc8ZgUifZdZ0qPJdUcJD6kbSY9kumTL78GwJb/aKrNegbV/zxd1AGqbSh5+bLp8NM3wtt/EUU4SkvuRj88xenGo/r6jlRxNzKWri+q1F4gn+/sBrGUsZa1eImweeyMhuva6W/v69ylhWrEqoPJE7Fw+IJjMQZtdmOOK5F4D9VeY0xm77D3ZEkPdSfT5+99N33X371/bkC57y4hrrxihj0qDnnmQCqO+rxCUaboH0MGaR3pYWJM7zz5XVvu0Dz+rxYTa4AMwyWa/ZVXRgcd6QKo/WBR/ulK0119E5dR9hXzuPOaofPanzlOl7ldvgc6viDgbpTyCcmi/ifwo6XpnqY5yn9pDwheXAzxLjjYQ6V19u50bUWzJ++tNkiDb7OLo23YMr1tvEW5UmbtNOHwQxbsv1L8vJKizTUJXW3t2TnH0sjIy3K7KY83d+Se/oiN/qgJXe/v0XqvyG9am9RtnvkgZGWbM+rbN87HnuVOxRHU5TVDomCGpfA6TJq5mi7fCrN3McHkKje67bDk8c9FDdLcLr2Vgyys7ggnbdhJ+nhG4RS1g+mGIXO0tEszHe/ohan3niCeQPVYpXXkDbK6w0ZB1mCHlm03c+TiDPHUpZInPQkcGIwkstSijNFUTGjrBJw3MtpKexxo/GPNPhYeTQsGJOT80EVS1AOvJqnwrGrYdju2tNigsU/Z0b71TXkxBm7wsxjKFjpX/aSpfYv7rh3E3eQzWXxRximm27lTN2Z3MiYwFAEN0jm2IOfOXwAgTj36GZmcxkkiOzQnDz2bjd5enclu0esDooamsJEkkk65nfT7fxr5owJZ1fmiYOz0nhD8brkWZbewfbBIAAAeFkmr3K9zX9XEOANnrIwUJm98+wj5hvQ5ss2FJM92c4KXGN/mwN1ou2AIHA7A8WoIu8ixvNH/s4d8no8NShcewNuj9tDYvjHwifoDXsZFmvbgpKQ7g6j3Uhj/rhJ7YPjpiSGXC+WV6wwPSZ9LAJMFaS7wbQKxKfgftHKbQBb9R43JCXyU+6SAhHPshKJNWeLS/AoRzBXRF0NBsBorGNk3ayuLZQk4ez5F0v6xXRuu8j+PHC2n8n5qPWi07MRL69BlM9nueE98duGsBh7aQ0akx+rLDiIgpPUmbSU2aV+5hFuXscmMXE53xjtfz86T04KpPeQ1x7k2kYzawO/tPJrWtKK/NLaz+7Tu+X0EJ1Iv/Xdg+fAPtk6T5lMhNBwA+3EWOBiS0nDG5b7jZU5XCQXVhEF6D9n5tNCKQ2LybzmY0deh8qAPUbOyux75EPPBFpTuuOGkbt/k5GHkJ/aY+SszD5Hjt5T/DZ+oVXZTNNtPAz/H+POiqMuOf0os7H6iWcAMvSeM4Ay+50By0YiFBoMwCQcnMMzL4KeGbckamA2g+Kgx2i9Jc6Xf7W28lPoGWnWDAhoZ/AJFY6qXXFplLBa9sOXhSIuzidpChk9qiYpX6TBJTISIXSgDNB6aVXx4SkZDYtLvzpWshGqELtmK32lpFLoaIwZ9LDEiwX6AJ5BEp230CDPITj2e/VEoGOjwTDxALxrLFYrSt3IS7oD1VVHvcWuoorXdNW4nA6R0sY4vS4Hq6mx9REXc+QxBba8ZlAcGQNampYdE3sPDimzaQC9MrYgrc5J93oy6dewHrmxjVzrg0qlfRP410r5zoQydAs1v6Nt0tAARrYYXNIsfeThW7iOzHBGnplmnu9teUEaDZbq//t5hcFVRsqAYt1/h+4yG6vKyzvK7TlNrmr6SyARK5GYhydDN3YciycaAw3QtPX95ANsmsfyYMqZzFp/9t2bXzf7cs/vEp3PbE7KA910KQiQtuWl9/l0ypEq483v2e9Pn8q/+m0yBqQ98GkDJ0tIPI1ccxPdiJWwDMZiuKlVQ4lUNNWg0cWmilS0qZitMN4Wu4oeRdhSbM/owPsVzgvSUurMclOCD27/vLLX6Tbjv+oLxbWMB9kAR/d2QDp4eJKCu7dgYV5GdJthir1pxicOLzD7xkdorsBsMqX+28zgiMGJ7hsqQg0Y9EcVEYsnIuUiSsGexVgSc7mOF0IZHCC8vaaA4f6cbSTDR0D1Msv7ux0fosoUq8OhkMN4ODj0ReftMwxF4f9965iway4bc70wPBTV8n5g5BLcPtB0OUOaw0Wc8YzMSqHReU2RwL2FLptMJf/Pmdl7gty9Iw/MCZVCJj2b2bjL115d8gLG7lNJTYc/9mYU7znLw4HrBTQE9pTgLm4Y+c+ZsTFB2mzNjaMqNrM2yVyiBuak7Q7l1gxgO9rPLi4CuT4wT15ilAkxmQI2Zf+D3CW2ltNLwbVcjqoqt9v+O6fb5XKJtry19gS9waBDMyBwiyL3GB59wsWo7MM5OAZhxUk40YyEP8mEk2IqVcQ54qPmWwWMxFGYb7Wr2llTMN9IwFst6gYTkaPhMHlILwukcod1xtjIK0/QBJTpHIWDqQLzZDTrZ6Y7IOvHgCt45Xr8SupgOEwhK8nuSB5P50bTdPfEo1nTpexu9qDowKZe1H7c8KERWC3xION//+IWDl/ufiptpKX+Tgx22fnGwIE3XC1j91bM7wdnxEdaYJDLcoLtn8hGk4FgA5zK+xgqZt7g+R0rjpLidBhD+WS3t4UqHJg8Pp7tWpaG+qX0uGE8tkOFRl6as873mFKXbM2BJMYTqeK+j/ANDuimhHjMaJ1ONdgxg5+K1INFSe7f8LpYIMAoulwCnejlUR3JD1t+eOtj49EnxVgYlQkPecPS+jtpcDjX2vaxDaP7ZTms474jFXhVZyt5sh2DQgx1wViK2knzKPW4dsn60zF/saVKAalgBrPw1xB4/JJ4LZUInGcvudthGbcBKON4oHuO/mbOv+h0Q2H9mIsEudQwxoqpidHXxqBUy6y9lO8/+nf1AsYV+Hdx/cWxGL19DxncffO9fVNIHDV338bLaLGE1koN18/jlzOBxGUxxX1+xYbvU34oU5GINyf38lHjvSTOiQ3kNMvr6T5vqcSpQJOek9TpsGuxdz2YIZnlIjwdS6kDxuJ2pwPa8jhsqlkOMC9nE/GIoRm7wWqb+vg9Db0C2IwzjEetRBtumzaM72FY+rxMkigQNKMRciKlOgSzBpnHKpmZxRv88LE+njJc7mFx+BA+rt3y+bTMOkUtmFMJzV+V9bQ/8/2jRYPg7Gp1YrBOdjqDBdbJB7V7/i2lQdU82hyUstBGGoGdFAPHLe8nRwULS339DKPY4wEFn2hDqAGIi6VEwjVULbPNUiCQIPlGh0B9hMWGVEBjyaAD9V2Z5XONe9M8CBIGrGMFuj9ENixUCZCBbXZ1SUnvaBdp0FlTgAJVo5kLhjebeGr8mogmP9JngIdSQROfgQ1loVdanAaSZOwDmDsmod4fE7I7Y1BE7nkkd/caiwAmNdh2szWnTZUi3+EPOtU+RQzngNPjCH5kDOdCj9Mq1TqpiysxKKo7nnSraCYrt7YRvuGF9/CCPD2jX5QCiWrGBeQmXVi6rxtlYRaDLHf39bnKb/bhgMq4R/MOKvA/ZUN8jCEhubjN8skCSklDwzwipT4o8Srs2/PXUmrYeha/RdU23r6FmecfL8vTUxjcj8WihzrB6N++R3WJGodee3XM73HslXwcYcPazT2/m33WDe1mV9H0mvZd7tE9afaOUFZt2G+mY10PNETE/wOC0Bvjo+8SqRskPLl3BoMOT7/IvpuhUWYXH0pdIyowuFYPz5MYzzSFwYR6biNnO/0CdU0ENHaWqZYfwWNsi+UepmHCFPKUG6t0tmbfTirpJ0KBCk0DH6qs+MGpt3ewqN/7iilZEIWspFlhgUkfM7aHkVnhf5seFNLkNxtjloWH1fA3cHqGMKh2keBN2pWXCsTDArAZ/sNOB/wIXPMfRoYj7/auRjfb8DlM2qzqfTuQFvJxjN8qrzNEMy/0qRS8Ko2Y5pbxhDfS0BKSXGYlT/bxRS41TeLb/y+9/SukN2bJIPU8wMmREFegpdTSZ5nSBv5WQZa6BOMhIy8NIkE3HDXyvZ1/V7kq9W8aXSm1v+hK+eJW+EqsTsQM2lyqCNd9F/zR/+V/ffvHr7779tLZ778699X5c/sTrcJ1PAZIXm1dwArX/eXyXh4obqer3Oksb9YcUeoDyS/jV4KYZbxInq1RkMttR45ov0sGbqqUhreyO0PSYF/u2TL3QriGjgfQKc+Cq3Z3VkyEinQm97Rmb2xRZ/S7dGfoQdEzJd+cUWbmWuTJcen/Ze9du5rKsoXh7/UrouctklQiJNxEqMij1sXqtqp81Oo+76B5HDvJDqQJCZ0E1FPUO8ASuchVUEBQREHQUkBFLkF0jDr/xMreST51/4R3zjXXvmYnIFp9+hmjz6mW7LXXXpe51ppr3ufuc3l3FjZ3Z+b+emZnV5rskYcfFBlGsOlkLNqe8DkU2J5BUqjeiw4gLrXwfCDWrhYqQ6/3lrPnMnlrK/3mfqfUl5JWlL7QI6R7ML11h8GbPlXCI3l9GG32i6ZzsNUdtBNgfd1eN1s4YLiFcusa5VqNCusaFbyGLrdzqDV5IpA8JcSDjmjMzTRJbtQLueNiwJz/c59UMzJEYgCYworA0YrKY2SBUBEsr7bw8v44riAF+UAK8WnBNwIGwanqmD+8JNmwrRBmG9xRtljLYWsNLVPP3EQxa26iG/Y1MnhioBRxFcv059GIzQPck8GmI9gSkinRWIHw0DUFDNCGX9hoSPLDLqA2dQLfT/ZQPO+Hz7S7cKfoGEcGQMc+2AuxIlgtiPoWK01xOisKx+nkxhmKNhNBnWhvhbaumIxA8jLvBn8X1vFDmYHJu8gWkZs9oKPM+oNc92T27TZaOs+upbduSHPDLGk7Mlx4S2/fkte20ts9tLTE3zF9IIvco8ewlgbQFoQwJ5VhqyXESIEAo8rBMd9KBsFYsK2IYVmQm1QAgggqkSsU3FTQlAxqRp2KTxMvEKMdBzFEzuNYavKZEev149IOzvRHBL8YMfIcgWYx0MIwogbKCN4Vh+0u0+Vht7HK2jxt8mhK2nqEqXumhsukhdns0nWHy+tBZxPq6n16TeBlpO+Vbqf8XvmFRNdTGVyl0lYfMua9KdiEQA9aDKEY701sPeEZJHK7XgN7hhwlv0Nd9k/tdDsSHVGPgTUQQ+n3K7I1t/pUmlAnElO3se7C8rrtmadP01tdcCKYfmDhtjSznn32SO67icnv3jySVudYQKyXMChbw0kBNbznk0CcNQIN18fkTyxXZd+oNDCH2QWHN3/rGlVe3ZHW7mZXb0ndm9kHz37rGsu+uibfh2nNyHfWc7MvsrvQd0p+9jB39wEWTt6nJWRZBp9n1xelkaFcN3w4muvupRZ+67pqh+vZ6zTMo5zmkRrk88CMUs+vyrMpoDMxu+GdydzkMlAs2dUxzKTJfkgjC+mdh+QimpvezE09x2BcI2Py8FTuzmh2ckRavS6tLKAhV/db1KX2LOem5rJdk9l5ANdGdukhZvxgdbLzi5mdaT60cuPQKjiI+xUQp27B0KSVu5mV5xh+a2oDI489uo3Bx15fBeYBoTnYLw9vwmrC9souXc0+xMwi+g+Rc8W4JX1S73xuvLuM/F3LaDJl5O8KKJByGKvtyz8PYBLggQ3gT/hgK4rmCTwQI463LeN58Qg5YKk6OwEo+E+Fs96OTpKKOpadIh0zTkibQEVonLPkA4vSmCFK9r+Z8X8z42ZmnIgAc9Bj/Z7ihBzbWf+qbHnwX5QtDx6MLe+IXRGaNDVox7mk70/f/78nvv7y4rnvf7jw5T45cmjlXJKx5IaPNYa848/JZp9iSm1kxXkkv7K/JD5r+HXzXdeDRvhV5mwob4TX8vS6GnW046QQ/LOvLDezCZdTJ15QM8ud8qvN3MwbenrCWU/Wm/rVaeG/zmGACTf7+V1rwtcAo0rGr7CYzLgssZBNn77glBAJfC3E4+FELEq8McBJgQBC6j3TcNcq6aeZWvdEIiEmgSB0loZi8S+FQLMu0nCMx4kWYp2d8FTaArA/BJ23xZP2khJdQUIU7E6nsqw4zya/r+gcsDkW04O34k4k3Q7koP/c/AXsOeU1rOCPGCIhKYRCTha6tslfUtLkL21mUDzucf7IypRnBbxOFc7quzr4hU0m8icapWaUBVF9+qDcx3z51Ddt7YlmLMZoGj99giE14N8ARsNwiM4fedTrji9DoXOwDXWq8CpNo36syo3bujQONTC9D+6iem9Vrcd5RB29ulm+EK4U2qYsBgds06BL2l6Hf+XZPvx3crEMgNaA4iQo93qh2OuBUnujU7f9z4kBJq/4ExwUJrDoYEp0t3p8zohNbta9bt8mvvD/XqIoNfZKc7gt4ftYG9oU9kOHLEpKLrNt5+ObVxcdBYeA2dr5YNTIKPwxLzsVs/oRKdh4uA2W/pTAXij+n4k2iv5id2T7ttO745jxqbS5PRI53eayl6lP3wqXWdTQ2X4gxzNXV+CFiBprqgP4EXOu/brJ6geEaDQWvRAW4y67U8eKAUmMbLg8+wSYUmgps9QNfaIufKY3vT2FQmd87FdD3SDBmTAhWKPVhdHognOQHYrFRb7hBGwdzXLin2M44fWUV1aQ4YTXW+U9tpfhRFWNv1Jk9ctDlVVVlf+zhhNBxbuHWUuQeGUfNhJQCRHIcd9Rj86oRSms9hi8kbgZjNPaqAIYJuCWMsO9KEQjtGT/FDhFZTCRDuceyaIKCLGO+f3VgWMWxhJ9TwzGEoqtxHsEa6wpPyb6K/JtIeT1nezmz5jepOuJroPWWDSRxGBFistUhXJkfuvqtjv3YQLR8U80gagUaoL+GqO/YsB7tNz7ISYQNWKgSvRbmkC8m3kFDPAsQA04v8yDYXlqDiG4/YbRw79M5R6MsXcDpKmi/UK0MeCWP1WXVpd639PYIVgtiqEqK2MHlgiT7BVSS9m+NYNyXkHOXDuvJs6k+guPs8/nlfqXRNhUYvwbFouMEWBaJCH+qBg80BVc1JmLGTrI3RvSwEMZU1S9wqjdXTva0XF5qz6FvUQ7r0za3s10vwJkK9/9Odc7ZHOVV33699fdBiMIZMa3trJL15QG++2K1QZMCb3uVl7RbZBdegR8G/TC5lbIGwedXzjhwYKi8rmd5oQS8BF7WnL8Y25sEUczMJ+5NS2t9OW63+amH9swfApvB1rWxIIqVaScqnLl1JSxM6WbLgmHHZyKqCezqD1EUUb7ELqr9ikS/jg6jo9jRqEuEKA9WFIpNSKNbOJuWh2RhgaAMvv/vPCP1Lcgrdzxyk/nWdpS1cpir8RSLG+U113urnBXmvIzRZrePz+TKsQkEhAu+0iTld8eXvMReA+3fKSpgIbkqKWGJPP0KX1D4CieV0lTczCS1aTo0Fvl15gTpYpef3mllZ8p05BZ0BaF1CahKriereTygGaYEgoNimhpFW0UuSLgiHUaKTo3NJHS5nCy3k7nmnAIgBdNurZfyq+e5O5O2+n4sI1gjDVr8u0y5zvWHM7OWShpNFXNwUR1uOwkeGCKLnmsF2WObOuqUKCrgmaFpKdOY2J0yFBX9UMGQ4JDC+BU5lnuvJ2V12/QuPRiQkpLjIi7b6pMXlvH1BPDi9LIQ8Nouc/8v8WI/xYjGsSISDuZRYi00/A0vNqk7f+vKjzs+BcVHnYcTHgYCieaFdFhKMEEHF9B0Xlym4jHgr6gmBQDyXOxICsBjvTbcNTHxAZomgMPJimLu1lIfCUkfWXSvau5m+OZ2y/kn3/RLEpINcJq6vIqAUERi4snhSaUiWBBCDr8vkOMx8NBYM48JDOI+X1ffXP+NLDdX5xvyK/X2NmpvfY01uHof4TRQJXaZLxddMeFS7Uxf2kUfkRbavMbcPuFhAg13AlRONNR63FH2uMi+xEQIq21zObmpzoSWfmFMIpMaEAnT3yTZ/nkV0kJf2mLKmYNnYTvmJhV+1AVMmGbp6JJH2+7NBQXxfpjx47VqlIxjxvfAZygmsMvNLl5VecRDsjQDwkxiH0kGpRWogAX5jGCckl90yUlvMPPfZ6SkkOmlXD+qBuxzx6NRUWMzGGeNQ6eIAJAO+lr8Lg9pdVub2m5u7zU09gAa1DKoImDYPDkdWqgTjXUqaI6BGmsxO3nddJA9Kkp9biBgYeKuESlSb9LmQj8xI61oJzlimiszdgEMHuGNkJaG/CTjcyiEdg+J9qTsXOiGIFlaQJanIHdTmpAbse+NZHdXbE7j/OxB4REkgXpxb5w59TXAIHkxmI8O+piVuq9fZSxwFA/c6gfApxqvc7PHLphYFkVFCojjIutp4KnfY5QAmW+rWwt4bd4uVloZx0e8mGiv5ISOrr05KzXbSn2MyCGIw6Ht7LSc8RBNY8YWnE6y6phF9U66HjXl1eq1mDhxKngmVigRT+Gzk6qBxhDiJ6CmfsOKdVKStj86GB2dpq3HbV5KQk4KP6h+oZL0J9iFhcSAjw3rY2R7KVyf5c0uyzNrnFkxJauPX42Fosoh5X9RnlnyxV7Pfu31mF6FQ+zkFDsT95LCmICr/mPWrhlzrdc+bOAQlY2OqfSbDhxDpowvqFGlY+d6pLzUZ7xR3zKgNVBvpvqZv6/V59idvSFx5musV830ykUR+Sev5af34e+dB/x4f9jbnDQhi4Jd6bhG+nufXn79q+b0uurUIayjY0Xysd2JPtevCQ+nBcqBw7aPC9GMAnknkY8IaxcNEmwyTBHgO2vGYyoEMZiu4VZDqbs5W4m2dXrUt8vQKZKc3PGQIwaHDnnzU11TF0T/C06V5fXuntVVgHwUruXZ/tyNx9LL56WkfyoDOCduzUL8C7LjW/IqSdFBoKLZTEMvoZWg8hbVBwBW09psRdW7++vb/BFfn1VftUNhZn+x7CkRQYB28xiDLT58oZguRuz09uZ4dVM9yvWUR9tTnU8MLzM422yrDCPRLWZ0u5LlplUdwkb+Hk/p2wCeKnSdWp/13fPXuxCtbxKtUuUWeiFE75Dfn6HBgrcnzpRv9nEDAgCMjDLowzyQOiAvup15hwGqzM/GZ05sMVW9NHD3Hi7s+ndadjbmEPFqbM+yxfQAhZmx9U0cF2UuCLnFz4unuPbpdJiJv2IOx4uYn4XDxNo4mGAjMOSGKzPL63FGwWpOqfFJpS65jITy2XyqxvZ1Vs6EXd037HfCF6hM7EmBVr4Wxe8zShuuKyKFyjWAQwyFIldOnKlFtGVUeji9xzzVFsIXcrF8mqvObZRuS40jbUSqCpfLGOUd1SSwEM/C5JFHvFWOoHrhrEmRIcpvFxEt2DELiEEIzpW0SrZjg5yYSWZqgWf1ComBWtuEQ2aGWdGhANZNsVaKM84464Zi5HtGpUGZtjCcgKExEeGTwHRnPqC2TwjueSyN6P02GjCV2AEhnDsOlrCREIQht9Xe0ZRO5E6mqxdfTYqkFyfHDBGgr3Ap0WtgkurLPWLTIr10IZ83S+ojipo0a4I2NlJU6m9ejqml3QKV6UpTKkjDe9QjD2pbyO9O4u2gjfe5Lr66QAr4n5VycfnytGYMsn3l2cXMiivCVaJVZZAYEuLoVPnbNn1V7neIbi6FGUDhlLTaRQcKNmbHiUrVW1fIBy7bWgteHuWbl3l42T+x1Wmb9+NYEAXzk8wrF8GMHQcoTIK5gKHwmneQAqBth8r6xDei3sYWSv3rx5dWu81QLIoqytqHazIPqCu77B6G2m0hnZBWZgJE4rPDK+lt9fgX2k2BRtL6kGaN7f4SrEPNh2lg2cBO0yNHEgIi8jwCC4UTo1zRyr5EEI2z8KE04DL3s1M2AjpSbs3czMbDiNmc9prD2lnLp8yQXIfDjEFHJUn79MRZGEHoFgemIEnwqy2/D1FR1CRoX0YEBSangNB4QULwEBZLo34pHr667RS8ML/m0JYBY9VVVSG6qA9Y1jNcr8WPNCoR6YbxtzRu5Ftm9Q9Kz97IA+i4XP27T2AETSL59FQlAcjvYzVxegI1ydK4zj1xHFP/Yd4blQEy48KBfD1+ADTt+yuZNZXsysUulzftcuOCHh3Nts1CTy2TX35rUZRwinKDm+ig3bXa3LoDrUmv41FxSvKJP4kRBT/791ZaSYlrdz58j/PYl2X2uCXl7nLPAfHwTdOKByFP0WxE6kxdsblu3O0l6XtDdJqQGFmZdJs8PxvRcX/vYoKymv/O9k8I6Y0aSswlGPqJt9WI/8UVUUxYtJEl+ZTogfRcygk+7+gqiN/aM4CEaPM2g64cFRtRzyG9k2kyQD83nyOPTtYDjyUlNOHwjfRcPILwHSqYkII6H6qdq/2//W/7DyLxY+fmD71ofKBM0JnEz7tY54AHT+t+0Qt9kGlBg+KMsn7NrvUn7t+E8UiM1N2Njas4G3k87gkRJPftfqorDQZD7c6FNl1OHnBR9MsYgMepVjp1ExnJxWo86JimllnJz2pL6muLlkejA07dXIAXAC8LCZ9WFQKpBUtCA60vFGpwuKoU5E6dlInJJuYpmHP8ets2HmHTL1C3zHVinE01C4bDwmvz2KOaqUQdwkSg2L8YqsQjurkwueUL+PAO6Ae7A9KwV9jfnw+06EURDqUtv98peOCryydupN7M92Ze3gP/wC7CKQX/OJKMWxblaR/EW86cUloEX2OsszsHFSi1e+kP1SkKtNUCMJ8HdQZE/Of6Tjuq1ClVeHE6WT8hK8sO9+VGRzuzNx4nHs2kU6lOjM7q/JsHzxnhm9AB93p7fuYQ3x8mXfAZ+MXmihbNT1it+0Jte2z7XGR5UZkIALoZVKr0BO0L0+O2Ds7lWIoyDzfsTuBHC2TrnZJ1+bl2VXp4S96IMA7GqzS+A/RgBhPsrb/gI0A15hdWciudqsiLDFwAu2I2QEWA1/F4tpS0n7EGioJzO9q/YMPK/DfqAioUzYfl2Tn25EYLVr24Zhcc6z6qMcyySxlDGIzQj/avuvyxKq0us1s8voU6fWONHIbCqXURHprJ7t0E9ji9Ovp9Ot1eWBKGrkvDc3Lt9aYJyMZv+gT0hbm7wD74nEw0VC1FLeZHzqDDKh9j2QM7Vp6nnY6SOpKWMjkGuyudrT0AU630aY0wLM5wNzPdJRiBUwLqBnPtbOj5zQWweFzGqX3e6QHpgUWmNz4xA8XTl/8w/cnTSLKvxaZ6l8V2e1fdbJb4Q8xv6VvMKuNMu7X60B8MtIbTlBLkQHz4cF+Phm77FP2IyCGACASOPzp7RvSs9FOaWgAH1Ip/fnp7NRqaOV/oIPAmoA7Q236vQxsKXSeMcaY6K3xBAqegeI5xazjiyksy2g/JneRRgbl1Kg6Iwq3Cbgle61fDZXO5kc7gu0Zhv10ObX2Y1fLvKbzrcLQprSBeuE7me/PRlt6K0WjAe6Zn1o2VnVV/v56kAYqDb2kWxxKkNWe7SJEKA2NYMoCdqkTAoAKUs+y1PNKmoZ/h7Kby/AhesbeGcmklggZoIPp1bn01rj0/J7NW23D2KOsyzJMvPpmmkKNyPfRhddsno2Jh21sH9A9cUi7bA68K46JlUfLjZHnyr3e8g/ZFf5ATajgrgDe4CG7XPA+VXeCfuFZdtBH3RzIPc8Y8IdpjX7/TaEfHm6BV2vp1ERuagMeM31P8HDmXt5Dp2+2guoc1GUzbxI2ftoeuKLc0Dn75o3Ut4a8Ncy8wuNiAdWQc1sZBPYWPbmnl6Ft2BLS+u1fN/V0RHb1Vubq69+6xqTRYezs2ULu7gP57ltp7To5W8PXePQ4hInoYBc6tUKO313y03m5a0m+8VgP3uz8IuxPaPvvr7v32nyGvcdUavGmk/Ez4UTSd/Lcie9Onb74xYkLJxo07ArkMPr86Qjzk/HOzkPqZwUdqIBG1dD0yTh6TqkPPvVzoBPr9Q+lUVV34WdJ7r7Q6uapGItei6SjI2WfYSQFY0n4eVbAPuUxdNm554VxEYhnIXKqucV36JASVCHedAELv2+Be+F9iEln3cGwQcgTOFbtMWKDSq/gEQpjg/IPuyFom+a6rqMjw+wtaWSKnX/dhpUGb0u7D2jCJlSxBzooEkjUQAEWwAY8nDmdUBsNANC1vDQDJ7nASUU0sXhb2t6Rdp9jJAd2WDEOwvwiXA2Z2X7p7c/wEdwa2YGbGCJhaA2P8uBtvI/0k2aHO7u6SeFaCJnQNUTIB7OMcZQ4qB5n7GVkzHCN2tI7ixjapWc59/MyzojhCJoGIC2N3GTidUvVi95ZgPkCJDCyhSpILwBvdMRS156FFfSwyIUmh7jDe0UaiTcdYQeDJQhTjkie/sDCFrpcp+eR+8Yy8yuAhgECqO7rX5J/7sHwF71jud1RaeGJNLKAUH/7c1mFfO9ObnYLCHW8jac3ECv37mTXF/ULrV9mVUXDFRR70+1A8O6hlhFMOpl9NOqPF2izWlH1EBbUt3qwyBWwIgLifTzEg3M2Ogl67MRiBLGbBYCn35xwuag7zywV4leMRscgV2ct4tojItiJUmBBY5Er6A3I8BlFBkO1gEVuMuMH5ce8ooeFEmO+FFahxPaH+/KHwnAhc0wUgtWhEGvZ2uzC+CUB+foLtDLqHcv2v8At2NOf6bsOZx0uanhEEqOrhygRBVF2o1YDEKw8NyHdHMyNb2TH7yLaedOfTq2ghA6jrDDzJi6jYjQKLeZe6aIsQxYVwKJEIJO7BPmKwA+0YWKhWxg/Rfw78xkBHtrr8ZR6UAXB5kX7xfauf8FWUepBD02FGNc85Nj3oXBUiPyBsZI8nCzDjItASvL4xL1D8sCumax21joOplk3BjC2vuImVpCkLERt8khcN+YI9Jk716S5VAYWUeU2MMDNoHxtTkpNEBiRSZDuzryPkKAwsqkuhGw+IPG9haUK0ruwVOmt/uzusp5d4nGcSc5UBtgYuLF39yb0fBXaDyws4aTvX+VT353NPZvAD2C74x/5ziTchZnuV/BpbmdMnpnNPBhDX0RAzZnFZ/BJGY/IyFrEDTR0M9c7DK1k+h9jfyMLdC7klRvwKXSJLc/2STNvsj1vMnMvdXQ7zIO2Jb+r55/CflbmsdND50kvPkNfoLv3DNIyeCY5HmxR+caiPNvPmmUKN7bHiRmgU01kHtolDEqvr+J8adzQrfxsBz+k+roxknWkEkPqDtMXcBFfffHQWu9me2yZp48w54duIjgSAAjbhUqrfews6h07rd1IBf8xL/O1nbDBtKk9o+xQAcUgTVh+dBUdS7HxPhWgCnfdn6cMOdgNhjcMeXQx4JCIspDGXnmL+aPzDyS5NGaXbgJe5sHypkdtXhu5NDKF/MRNWxECk0/tjk4Wolc9ayoRxWchIf7hVEQUomg3/AeUekaEgOgoa4CROBob/g/06mz8rIH9KWtyo6m1Wuf/AIx/3SxjhXotA7R0Mv4tNcgDbFBzDt6ey8kbZN4jJ+MsOSt9VU9/NMWFjutizCDxi/UNjbUOPV+oTYTxhU7lm9PJ1giTmSGfqEC/pIQa49Z6ikmoED0bDrQAE+jgEvMqaEZpYg+6QUcoVhcRA3u9xdmbQtEW392ZQKvZAgsPBHqVjdA8EfFE0MsDeCEwttGhwhlIIFPiefUV8pRwT/b1ykMPcrNdtnIPBlPHK00FTb1d42J0bNMgmmr1DGXXt6FDlsqOWAkkGqAlLp6gYVIEN16B216bJXWa5zN3XfVb89mKs0E7rRnfST4fMszu9ijmqz3fkoDHREsiL5JJQuXT+XKzZC4/mQwdtVqoTdPYbBbzoK5goFngoI/4A0JcU3eTvU47gHDvXA0hJkdVvIU/ole2lcrhcyWSrN6CuIBPtj6xZ43oD9ZohJq/9BJuRpV9UVtVpl2oSSOXp6SMgruDRyRgW+WDQtH6tUQ0RgGMbl8Xsi3aO1yt4XTZ4fjQiB3lHgz2z8jmR0icqefCaAzkfI+ItgG4W4+JGLWy54bUt5Hp3wZGSD3IXC60z8Ss6jWtP3uYsPjBdRJGEjuPyhvlINUzBYvyBKhZd6JtyhjgqME5Qm100YggeUFuiU87kEUwwIOryO5YIUg0h1c0tUy/5NzTHtcsQFYx5bn9WPOqLIVBI2GMC3pQw12uh3RxttZF99O+bZV0u8JoKZZ3KZkuLW4/pWfuNAWlIWAkm96/baL+VWyifi+fbUBqeT7bOusUVQlAhO2/mkWUniv8QLsoBXH9C9pF5Q9tv3ZRIntSLaOES18mkh87ptzJWAwJdm5dxfsw0uTRGJSdPGguyL2I9iTUPcKoJIU+Um57L4ZDsczjo2SD5cTJ6BCGurhzFdW+I6uZlfnsm9uZO9cwrvDsGtCIlPLxN0xN0iXdn5f7bpNkE0W/mw84m70fyqhGOCqw2E7IIjI2n/ooox7KqP0yfesk9EfSfHZZfraQ2ZnLPNvOrryRb+/iyJ5NZV6slGFo4ydzOMDeJ0ChpLf75Ze3pDc3oCQ3s3Eh1iJGpZ6nmaVuaWQwvTOOwa1YWCNpaSK9s2OIx/R7x5olwNPWkifeSgPziGTYsOSunexS379qhAjaxf+C+ME8sCLYgStZRTzAP2roQiQbOsY+sogMF0Nhn3KU0UTvG7QMLGpnmNcQGg5iJNFQGOM88NffBC/7oKQurzZy9zr8hRU/9yiOA/h03GdCLboWPUrClD+KV5RqDdr7RjZGXVQK8Yu4EEomFHtP/tjAvm9Us+DEfVav6zQI+qAO+6GWxcNNJyPBBH/Bn5S36GvxNb1iP5XyPwntkeR3YvKbKL3Ung01zrfBcdTVYM9q281CtEnkHfMHVXeiG/Efzn//XSnD4w72M8Hc8IH5dFiAzalar2oze68GSv3wCQtbq7VEUPBYTN5jMV2PeYINygIA5djxTZSZ4f74U522tS81n48KbU79g880UoqteyIScTgpai1bcLgrfRqk3JeafboYvPCS+BC3GPAFhEiAXYNfopsfvILKTnfrla+B4Pax7DrrD6TVQRYGln6WAg8pbXUrMRq+YzniHObXzlqPKnqj1EhFEyW5m4V4BzoOiUE0DlA/Kim51FwKSCZ5Gt5jEZxO9aUW/oKl0mXT8LHpqTFgm9swCZNy2grbX+g/YKa5e9AVPCyuVmJqW5PRlGX7tqWxqQbgvWobOzEbfd8TDI3X95iKFNsGXbzcFgyaoJ8GBmau/zEcQGHr4IDdnUxGau3cuItFdMTcBlur0shDuoTIXsbubou11drxBdxLqZTcf8PubkXNHRRln/TD+3gMHl4OpHeHyjLLw5nhXlb2p1qHGIBNCRs5FKt3qNFJcEiw1slmdDrv7Kxwa7Wo/FsBuf0yoG3zX7js0AtnXLW3SSEexmC4n6IjbkVZJVbweuDJHREuXai1/9Y1QDOk6cHVmt1dxht/Z10eWMiNdzO6AOYViQUu0MSWrlHoL5V6YJkphPZgOFmLMwgnvmltO8t4UmnrrjSzS6ER4b7O7L4ABjI3viFtXc/2reWm5jCUBNAeC7ehsczEc/hXfrGDGo/5ndzUC/gwMzNZpoQl7bf/VGvYfKLAV+3dnXG+aNAsho9USAV5YjvXdd+wXLRd+EJJD3+R1yb4QvE4w7RC2JEu2rDyCIA2QA5TdnbtwByYTQXGcoD/AEQ6mEGzuVtv4d+ikLPz/WWEFYEFXlGrJgBg7AF1347cAlJJgYIOmmguyMCBfQ/exswjPUOwGVnfDCJYY21M2bprY9LbnzlEMtvd2aGHOojAj0Qbd6zW4EDNUndIFc8+BIDoIUBvYKF7tnAUK2jkCIXprR0DBOBTtmEydx/Kc4u56QfZjQHpwc/wG77l6pyRSRou0oGvU7A9cK7XgDkfkqaf5u+RYLxJhdBov3KydRSzRlUyqphoSw6YzOym9PweBwxWX+7mgKHK6mGGDoE2C55B8w1Abcqzyy5Pb9id+rN2r1sanMSmUs/Q/MNwuDgJD/+9uVFso7A2fusazb5ayFxbywzfgMZ+3czevCotz2bu9EorC791jQEMpdU5EzTgilWh8aiXQwN1mwuznFkx0tjKBunthdeGbQKgkGdnlIMz35V5clu3TWjymfEN3SbJDD7OpB7A3sikHmFnhqlT71RcZOpYIYVpaqgm5mu5/lKaeYAGUBhKcU7anIfdYsYTcOcoeOK2dkiIi8rsjGRHF/NmPNOrQxJQUcXm+HCtf88jAZd0ZmkBU/ymHsFplvqmdbOlnvHfohiBY8+HXfLwkjSyhWxf+vWdbPeENNqXWd6liSqnf43PilhES17pox332YfZN/18dAz56Tcx61+63kNHtuDcZh/mft7FDEasGWmtG75Szz3s5vW78o1+WFfK9UkowP5TnUJ9MccMI5F/3LuvoCXi3nnDlHYNWqHL7svFQpZc5iFLLoc1/gbIWgsDT5IYEFWjCowv6/welJL/Anp1n24NujAbF5PfxS4hLYhx7r8QQyq95sYfAtJwZzo6O72cFkq0+1Fy4rNUZ8FLJnNRwGXtFx8X20Qh6ahwe0Nxpz7CrnXUYWhRdbQVz7cz2VOsAwMHATdrDJcrwgB8h2Md3IM5u/5Inn3q4JFacZ6lUcV/7tdNOyZqcDJRvyGg9t69M7RYsHt4y0QRkyiKgG/zSBB7pvuXzNWVMiI2oAkSuGBDDkaMtQM5960QVQkJOIYHGWZ7W1ORYcLbw8ffPb3OJFVDvbmpjczMiny/9727gXNepBt4e1jJj24JDCJ07BaEikYHcLLvzQ17fvj6vQd4qbnI+C41s83yyEaYr4yEVu/dB6ouivTCouei8eKojXBrGZq8bG84NORBSEldZ4PjEbRBei/+fEmIRMTkiQ4hHPHpolIRl3hEzwwrcal0vDDFpGL6NGyAMZa6Bl0O4PCaoBDr6eUa2tFTpBjANFxg/ILidRQOOcxsUkmJxl0o3yVDvjyWww2lp8PRpA/+fu47hkaIcw9s6d1hID3lGzPSG3Y7AGZ/OYAEcu8IBXvfncUyxj7ZXBX4CFforcHM63F5gwV/qXWwBr1VrMV5m3QXaJN52OdS73WUk05syBOrmeWXUveisTGvak2zbsv1IgUs31kHLhGHMXQLuYKel1AoLSyxngbTu9ellQfyq+7s6HDm9WMUn6qNGVgsuEcvxDENfXprQt65kZmYy75ayyx1M6OGuk9MUNWr40yZCgLWgbdFweOvsgi8bQ7jnW9KZzK3/Ni5OqxyIljHAjomijWho2ogCmI1GbiJK5Z3xqS7k7ASVZ++6xpnQf/7TXk8+O0NwDxCG+wIXL2HrWMO7a3Y5DYodhdsJszaoWxF48qKoRBLXgNrm+2fypN6IzD1ludxlDodzh/pYRsw977DVfBXuOw7XA4/VLKB9a9O41I4mGyGxfJ8WicEEMpqSJJQoAIAmGf5ri5oPniaoc7hPY0wRSFUZZUul5/efHU+GVm1A2SS8XCbr/B2MsX8V8gCawNSADq2aSK5/CEdwVXYOkXV4MBBqMrLf1NuinDvrQT4ClaJbvyh0oDLrlpf80dFlQiPSZ3WsM7asIFpsPzxE/G4heYsdxW5caYzo5+1qtkafIPogT61DilnwBZBj+g9aoEtKmuqPDXvgS0U67U8VGFhNuCvCRwNhfJPV4FcwSlGiYwtZ99s02ylhdvp1EKuaw7uS0bmGmbL5FfSyCrF1YAvSDqgKF54XcP+iCbc0TDpIKLftfp4mNhoQokNa/+R0YTcrNAd/SZqqMMi3ukK1DAO8JnLq7N6/MtPf0l89v+Q1SOPOtvQCbdLYxndu3DhQtsNXgzXYHfHI+yJxaG11xmsxT5amg1dDmpcXZtHWXG+CPok1OVV5ccqj5qWFDDSEcI2nsIplgIipViiAwAg1kdes86KEhRqRE+dOek4DxUYNLhtxyOWFjLFsnaQ71AzrFgLjfv9bDBgD5HGLInibDji0bBFDg4FjeRnTl+4m+u6AwTJQW1A1P6BOrvy/t3PzMOJAvY/N/XC2vZjjwCMF4GWOylETzPSTjtFzkIJFL8GTjEWgC+iYvyHeCRxyJA/UZ+18KKonixV+6GLs4xFyMyaijCmWIQKFQdG8RRcZHCGLopfCQGfvZlo0DJ5ejk3+wJQSGdmejcz9zIzsZnpe6WkiRSjTueP/FMouOgXYINevAQ/7XVaQz99ovif8hi70tCk9GKrE53K+17Bqua6x5WH+/OF2u4IY9bqaPJiazhYoPXM+i/Z273y9Lp0d74z/XoVG1xYklLXpJlnynPhDqj1MMK8UPsAguk3yG/MPsy+Gi3UUHMscuViE9AkhaCAorhrayh0LDwabCTYcjGE3JDSStA4mu613MNhEjgXagXZP2hJA1jUuByzszAQ+epTaf12oSaC8aaLgQjQNQWGkX21gH4bS1OZJ3PF2mgRxbZCM9lZzc28IWloJz1wC4tC+ywSiwUvtgrRmLZUrcaZ9Y5lHk9Kb1YARIVaSTTH2gy7yQSc4RFoJff4dW7850JNNLWHI8GLgXgskSjQijw1J21dl0Y2C48i3HYxARPSoJMwQuf+uvzqyV4t+OPhpgINYJqerevZoZvy9ptOeoBfVq0lROFiAjhXv3DFui0zT3qwL1nyVf6lwyQbO+4rrzfNqnZfcMpTju7VgX7tavexIczi/PfbkWbVyJ7DU89M7X6OYZ7MZ59ogNci7SHzWXSUaW7puDnq89BRrRnLOWsd+dOorM/DqlbVKurzsXut+TKBW0qPSOnC+jNGw0qiTt3iBv0m8R2SyRfCzOpFuzxLSgrUMmntjfVYrfNi0rq0gcGwUb1J8cb2FbvOHewDN0uKosyDG+bR14rxjPGm/8rvY+JXqkJEtFehOzp1VznKlxxKw8wJddqGiqb+FyyLHYnVUBVfGg7wuMdEJmhEokIj1H2i0S6WbhdsUiazKHzRERYvHQm3NqnCu+SRaKviFKDaaeiEe8kjGHwNGXNcacOLdiDs+Zc0eRI36z/18y/9hmImMVQ+BKhQXFEmPWgFmjseKNKssUkhkrQcfFwMifG4GG8DJjBwBZMVHFGKDtvQMgUoMwCI0ITPsSiWoLAhGoxdor1xNhw9FYyWlOSXOZLN4YQTv4LmYnHfYRbBDlYWy0sx6lYSCD+gRkXHX+x8yH9Bm5C/2P+iskt/sXfig9kIlIkSoj7WUpsQB/bmu1hQRPuckF81CmXc3WUflADuDSUdzjpWP1GgZzdUZHuR+lRqA5Cjl7Flf9T5oz9q+TlfZGgjetlZV6SSZT8/qfFNsAuyi/Of9kEz2tRKSgyPpX9rF+NXzjMVTiwOLZUqGzrkbw5CqziIuNga6xAd3D7Of9qJ/5QypqGUM0m+v8BVEAu0/AXQEt9ZZotKdkr+KxZrZU7FQ7bsqxEkSmfeKPIMC9E4+wZwa5BYx+OF4nyHqoLVdXnRfZilbaJZgP1U67EhV4MRHP7D46HoYsaDb9jPmuRvL4cWMRD0HPNYdFWh70ppnuvTNA5UQzAmv5V9WOcymRWKfsNinMmJ8sQiRUZl5mP5cLQGo3msseZPgz6XqgKhkOM5pv7kKLPAyuIWYxExeLV6u5n1xmxPdYcVteXvJTculuQZ/R+OHcvfW/veQB9jHbl8Ul2aIkKLQsH/qo9VVVsHjjnI7kTnSEUA6zKoFwqI998jprlJDmgprTX1Ykwf6vF7jqqiKTzx1apEdl+ZLVg8xEUbX1+mKdUCNXDVaTqVIo/5vszjVG7yhc2c3RcFDAGWmuVbIfo5JfU+6j9abkrqzVeW11OjPlgnZP7Y03x3d4F0qGyisLuME4UCAR3X0PaCT1YaW4aJcTTxhRhJCpgHxe6iE6orNnnS/r7TmF1WFyse0+aglPxJzRetcgeHOOtSUqIvYewIS9GhzRO+t5qnUkzzNFrof6LriHu12Ds78xmT+t95Dw++sWVerEhXl/WLSnZRf/yaL2g6tUQbEIrPxvFVWbZrUi36ThRZbW0ta3/nQaPavOdpemdcejaVXV9Sc4I3l7a1+1U5fWZpiMd4zyx1Q2WbWike7tCk+TsbWpj3AyxQSYlqR8dSyalASX7uMa1eQc9iloPcEIrM7y33lluA5ahQ7i/3G2Tq1ZaqJCsk/u7OfTzKsN65h3O5B9eyzx4B6Li70NgyLDO8spmW+o9fozY8nRpGFUnXpKGGtvIYwEvufyztpNDqrX81M7GWSz2SX23+1jXmcFV4PH/82in33YaXmVuzmf4l+E+aTbGX3nJ8qcbh46l4i6iUADQ1VgroqspAdXURlVJVnp+0Rcqhqqp9XSaKHoEFONpL1VSuF4zbclMv0HS2b0oamMmuXsNYKBgHbue1NNpHpQUy1Wt5agKlQTF0PhCLi+bEO3yYLDwKphbZ3UaHqIVe/eluahfiwe8U+2y/EI+fEnS31e4sBeehyAfqB2c62GUVjIcjkZOxaDvLAmF7d28i71bT/Lcpvz1vKIB66q95U4g/XTQTtUGXPTe1QVmZj5uRpX1PGrsm5K8JVvMoPNLIVQTl9Rlp4G1664VqvsbmmwRS5YzYFI5FldRFBpqliOmDR/BYKjOFimB59T6UmUV3XnXhbSZWBLzV+95mN9dsZI2YXUezYXlqOLNznWzS7MzKJpEUQiHmUcF+lQqBACZzKxIxx6zkabA0qUITo75X6F5QaweuDbvse2vXJYvSd4jFcPY/bdTiJ+SvOFtMtN2c2JB6FtkmLrTXXLo8H7DMTSipPCd2qEGy+mhXuwBFZZ6N2f570kDSlJFNaRlayO8scGssqWuIBSTqLzSoVak3ZTUojtEPHz9iMagvL7fpBnV9JreIlLShGh6Ss8IVBiIbuTiYqmC8d5bohuqktwYyr9dNdQLx2KXoBeFyUTKL9iyq1/W62IpgRWW5t86UjJ5vZ/WZn7WxZam3y2KF8tghPdEbFZOwOoxg0gWM4+SvQvQaKzrspjWmV5jn1a4HNLNME/wJfRUeakhNa6NXKzIZCAZQOO+zwxwK7qMjsNoF19MHMPi4A1ZU8uygxYVLUAz4iohR9REoUhq6My+xn2HpioSurAzVxYAVDiev1JYeq6NgApT4Wr4/Amc4d/eBhj/1fZMVsDRzP/OsHzA3PzTKEcp2T2RHF6WB+3LfqDQC1xoaq2WubqNT8u1ttKim0AyzT7nb7GAvfIYW8kMv0TF4dTu3O6rtW6YeRqGC5uNKtij6aB2KZCvfbJabAPoxVs8P36DZ8clIEB9UNOZ0X0yeao+f3I9Jsvtiq3D5qzM++gKtIL8SAuwVFyqj+uXrdq7CttTn8HoidofGW1+GQqcE5loFrQe+jwcTvga71DufG++2u+2ZF29y41t2JZUz/JBGXmRXJ+2NUBm9RXXWmPS1aiVC7Hk0GovirDC+ADXqpFmcKv61NkMYHW+AD0aVoEfFy8lTF3xsIJ8rbdZTQw2s1OVtrEVteeCHtiaWbNrBi52fVVbxVpqVOQ/cl2ZS8uN5eXZZevgSpzo4KT34WVq9CcPOXr3BXKQ4IAAxUh2Ka4fZkm4NYgnApdk8s+Y8uKCnlAIVU7cIHpzYaZgYtvS56v1W4TbrZZz11HYDq6lMtlmbbDOfbLWn7hPd3nivgMU825cxH6f3aHm5tbymIMlUNM5XjRioEv0FLKVuPrRl+9YyV1fSW8Noh/rwpTyxnX3YQ5HhbOU2aXSIBB3y2jpQAfL4kM2LYd+JDCTrcxYxdXwItbxzKfnWGto2JsRS1IaiaSpGo+/fi+ozBuUUxVCVBSmlBQjUd1+UhKChiOiHiMNm0QnLWOy6hz18nMlYkl4iW8zyHdpYtF7dKensLHcqdfrxJXwWDkbE43ghMJWSNXl/jOIncSaNusPvqK3M6xQARxofY5PoVoOCcKqJR0SkSUrj3YyS1uKGFkQCdCuyUdGSwlQzEy/M3xY7KCotQ36JNs0JMd8nsQglspdRZqXRGFC3zQ8aOUfA+DZHACwoXnbw1f08fzFLSlSD9eO+iipn4Yhc5ltWz6YfJYLp3i2b9OAeQpktlaOiCkNxaWEcPoENQwgVL/SDT629rUmZmm70Kgb+oDmozhswAdhowAPCbqVBM1cStRfg6AyTc9buK9Qal0MfPk7tU1w/JBT6tjOpJTp26gFQAHb6IwAMd6kZYs0fAWIK6y8PPaBTpoHsNAdZc2GQsTlqZ+pz3Xl6jylbhKXCacfFNiEcN00avRY+ZLYTSwyb3L0n9Syn3644vFWWk8o32lb0Reol6TpQEmZNWM4YDEzDrAQsZFJ7uqVMsnujjB0Qv06Sv0dcNQP08joEfhwD8EwsU0QE1pVanfdELjRs8ffoC9rW3LzIg4tfREzMQpSpZv/NgNEsJP438JTxK/X2PZp98sqW6+3NzL2UZlNHvFWfFmDOOR1tMoMPKmRtKNKhUV5et5l0AoL8TEeCOBn63eAPlrY0OhkxBXTX5TMdPmzk84p6/OPy1gL5Fmn1NXjd8P+l1e7y0gqg8OJqSU0VFNVUQVm7WoZFXqSP2+OwojQeRjjBQGFg0c+gxQZsvtHJKgFTY6oUFzs+g070lX5oazFVam9r+Qx6VSuJl7E3Nod6h6NAr/i20XmEj835mQIWDgjmKoVzbm87xZtSwVnlNrYZAKTxmYNg5vOV13tLy2vLSz0WbQJstWgc0aQvr083kD6MYjWvnakz/Y4qKcGvUTHyN/Zsr/fAQtR6naxaSAh8EU4EqG/qOQIELEJIr/lS4ODGlxRxRD0gn/NBOd1wnZ0IwqtDvImSkkNKfd424KsL4TYffw/IEagmpMCo+SNaj04m7kRTLKUFtTLv7og6ACc7lYSz9hNV9Z8WExUAz/XK8CsK04QdeNxbv58IqZzOtxCiB6rFY14VqXvQFsBSCUPIBg+n3Ygjiguv/3vS7gqQv46Cn+DxuIdto/b/nbyyr+GrFHsDm3t7NJx0mU4lNKU7u59hn1h8vh2p+zyZo4UhR8HEICb3Bianoo1Xb9976Kpo0O6ij8zw2/M+B0QaPtLWqhhuwQlGWys8hZo1VzAc9x0+4j1M4P2cXYLqZc4NJd713dy/g8C+O/Xy4LVwUi3ijLv0OYz5wnNU+b60mwi4BYk23TjwqGNjn/voFmQ+oCohQJjZQMwjft07vq61pwM/mxExlFS90aj749Q7TAlDotNBwXIg9DDiNJN2keezkyVlIHraUA9+wdAY4ilzsciBjCgBnOW0O40xemsJjvvbe/wU6g6vvDOv339mA6N9G40cPg5zQ9KfoVo2VExg0HU/vbMJhBQhVTYhcnc1Clr5/YtBgzI766YXcOdS/G+20EHgSYtF70Uy0loOiH7pqiswMLOJH3wnzp//8sLFC998ee58gyKjg5tQV1yKobAusni7P/iMch9WfOEHS4Eh/0IVkV1OQkXea5H8sBG8w/m3LkpTy773h//rnNjG4nBJD9fk2RkWd4p+lpLrcX4cLsNrdvPvZY5VNJ3iQfNiFQwcT2xknlUUS9fCBDdwQtK7WjR4Aje3OXsfCZFFejyjhIik1KwjjSXgVDWTg/CuoZwJMTSZiZ7+phx3amVFKqyrjjkTn3eRWgmr423IawOt+W1pMvZV+LIYdJQ7VWuUvPBfXIYkz3ahCziL2WUYoyHOFusZ4TmXknqvc99hfe1LLdxzONs/paucme/iaidW2XAcsQ8hATg1HE0q4yQxVL5KkA+WJEMWAFXFQkrfNC2UMZqmReIYQCBcLocqcyYdsGhVk1Ybh8dfc6IUbh7D8+dIOjHxXEEBIYaDYitOeM1GHJJJW60iJWahzk6+gnX+/P13X3x57uK3J876fgRY1f4YZTFxWPBQ1V2KRNlqMhi7G4nu2opyj8cdulxrpz0kT2xkZgZc5Z5P2YoxHb+rHMDBHtcGpJHN37oGKQKOPPec5XYZsv/kxtuQdzs2Zktv9cqTI9mVlfTrO5nH27n5jf30Rl/JN2ay6wuG7si7CgM9zQ2nt2+kt3aoU9i3vM/J1zZKQYYh0xbvZbpXpfkJ3md5jdYnut73DFFAtdxDjIDANsfdRdhJrooqmjRzzMdBQRfBeBPvYrTfRk5WDI7oNyavvFWmpXSBWc1m73/5n2ddXpoTZtqZ3si8RZ2vEYQjg4A9KRKWfk6J5jbWIQ8xwuMoAbzXtzCOkjarat5ldnM5N32dYprR8JcxstLmKsaTMHTJ24JjMPKMOgNyi8/u8ZZNXtuSFmYpHzaGMFNnp3aFTc/NYSismTe5bjgkL1kIbHjuuambIguNhel1duYxcBLMSRRoTjOvlGVi/ljy/S0WfIl6qVQmxA61y1vl8fDTCC26Kgie8uZzDBE3spB9u52ZWc/2PbH/xKMiXbwU9OlOgv7e1RXjvateWK73vLEqAkcrKo8Z3ek93pC3sq6QWQPTiuQHXT5sRsE8Qgw7PdLmi8z0DhwaiiuX2emDo4LmT7pjwDKMYhi53N0H0uo2xv9ggaRs72YfYWypqQ0KRPX3130eiokG2+PXTROiQTzD0nx185wNmkiUUZOwDpmXO4A7c79MKZdmtz4c8IfmT8bLU4gfQSP7MEDG4a3xBMUmN6bM9HsC7v/wlntEz1Eng5f946VYrlBNN2GPYqQgBmJpsTe7dFXaXMws32B3NuwoMnfWT7YoTSBWBMuFynzTLyIKCOiKDgRbDzDi1cakc2S3QQK9OyPZ1C8ulOulxgF1Z1fmla/0Aj71s35FT0MJlNJbtzFmDHADbEbZB78wLTmfUeiyLpyz2Vzh0sn2cCSpODNztfxXcJsyfyxNfYuQcR7y+Y54OzvpCXexBQ4uKdmrLTud6czIQGbsDv+KmnZq0QMOJn9H4cmlGAbmLpS1SBdxxDKPq+bkUR4ADocpdAhGnZ2aKElZSqcFO4zcG30BVAvL8cIWBc6zusHQOAEO3uguSxxYa1AT8JYZ00cXunx7EU6nzbyBpJ51spI0NLu9kZmYg2bJCoKxhfAxVl+7I22uMCUjb8YgmaI0SFaJtOrIA4OHS2abJi7+jSWqamh0XxQike9bfOhUx7FyEzwaZsQoFwIXC0WMNZz8u5AArbJo6qzF0rb2RLPjx1hLLVZyJ/GmurlmU+TdfYZzwhCZhQhc1yGfF8wZmmMMOtrQv07ZiMVWquVBgoUy+omcA3k9GOHZWNtxDz83bThLLtZX50h1+CzbzLO0mGSbMkmTBwAG1721xhkWrjrQz406Ij03TqVNm1327ZSyzvq6R3g7TlU5zib4k2mG8Zg2ww5fnvus0W4Z7WGMJcw5uV4z59eCKrovtsURZNCsAVzxmAKu+H7gFVcANt5ns2JqlEjE+TFRlXim+fFBldie+TE0leCXaqRIJ1fwwCzyFyQeywcoM1NVQdoUVHYNmc7qIcFqKgckuA9YYCWCBekEiXaXel5JAzPqzlFMdE1jZZ3x7ZM/6HOits/jGBhdlQFguHJm7YNCBFW4zyUFrG4pJXF0ohbAUI70s2U5S02ZX86lDajBcF+Ms+PGO9ZDDR45zOL7OW9x9cANztnSOzvytZH0FnKoND1aW+olD2ZQlg+qk+H/UkHlZ2MkCYt+jFCHj9G/jyH6aYScHSAo6EdH7eeNDjpho1PG1iokEyxLYGkoFv9SCDRrN39rkg+4WegQfcz/m0U6h/V0sHDt7la4uUU062IzwmrHfVD2Nz6N1n1Mo1UB9BN0l4GPW5iRH4aBBQaQYhUqCJz1oOgvoRtAXa156BpfHGE1uRcMQ1/OfZD2B8pTWBUU/R5Li6h/zA2vAut6AzcOCzhpli7RAryvdIlzElY+AyTjpRxklrKld9dvEoVJXReVLlFdRUictJYvEZ9O8iX6gEmYlN22t4QpX2hjGqMqsDl9VieGATia6pnENaqdkgJZdesZNMjxv+kCqRUGvdn7JZ9pyDfFN6XC/ltpDHbqf3i9wMFUm9bSSivG+Em0UC6v9sL/1RmttvK/qBEqyivK68gEQOsQ6Upk4e4O2tBFDKNL/Y2Ha8uLjPQepk0Wth1MTI36EQwhdQQFz0w9wo5/YZWHjsw2EeA6V4b8MIVay4o2w5b55QYa8tIR6H3J6F3TMdPTvdwYmFG/phRpuHdYblkghdGU7+58emdDnn2CDPD9XkROq8Av92HS9d1ROCzy7e1M6kFufpthGwvCWLMz2VuuoFpG19TU7ZEmuxBO4s4b1jaV40woTKgIwIAB+DdXM6m3zONdOStcbWA4Ksn4XkfF6D0MHxi0C2R2bxmFErc51+og/KyU0Fbtvbu9wfb25A1lbyfJQRwzRjMcZndBiYLlSEFEKI6htWRch9JQScTQGCIweGNGXti2ZgOFDVFSBJdW7sJYy7xVhosAUZnwUF2hrI/WCiQWbFfVIMUwrK3P48ZfLMot/82INPzdLCTOCIBX2WXLHs83t+mfREH3dDaeVJ7Q+IllheFsW+xS4qzPMti3cNkthJURCUjzObR0L2oqICXhJMxB4AG867VXtcYEQg28SmO9dTF9I1xWVFPCJX1OGTYInlXmoiCa0sqwt1B+CePNEgBdPqjGvR7qVFC6gH4RLmnhgFW4shfYheHGoiKMGk+/iHwmPrAM7rdOFNt1Aj/RCZyDEq1HbcbpVJeK+GEkFY2dYIQkZQEL1GE8lLKQhdqhUE587VklWmyiwFhlpxKyJxw44cvvop5Sv9RaQIGlFzG9UOWVlHbD9JY4LJZxwvSGOCyWfaE2Hxb1SoYCHtLfZBbz0cJHVpu8N4/mXfaV+46aqtuaMA1F3whokKSdiPTI64l5H+UTEJaRR48TzQNLpTq56U4Ap8ysDGJUrTlPUazTIWvgdtNPnacBw6dqImNzfr48dRXzzNJ7hWlnTQvcwYg9Es0QmLRzx+0R95t/XifZQ1R5JHEJjTMEffTIQtaj5ar1KCX5zqzMZ0avW1zdekU/udBciV4Qmghd4oHjR7mkhJ9Xp1KDzhgTn6dTS7mJLuAE4MogPyUUUlHSQspu4qLcF+gezYAo9T22uUgKb3eqHUHzvB9RsOon+3ZWXr9B+g+1H2rZRRmAqAM1FZQN1VnGPs5iUvgCc0FUYJNfbaqKJYr7iQ4ZLHa1bhYjg0AXqXORRq9ZTEfrymI6d8ZtLEPGBg08d/c+hkRnJdQZ9OIhnZzNZZOGBtI7m/K97lzXXPrtCnyAhSwPOxBqmZ1ppVtCfzwzhq/cslsGRUrEJG2+QGrx+gwCsuc5c5PQtUARsBXQDqICsW+KZYBfpu8pK0l6dxbK+eTZLmoV403iWRHoLF2KQGNSdnN+wEMaFikpUTOHKdxUSYl28QDKZJcP4G9++ahOZ5qJBxsBJkz26QZjirC8XwVOjVBd7g0clGAtYrOBsWVtQKtnnu+Q5inT/xjOKSUVkOH369u4MNvoC0qmFQbXQTV3SP++zYt4dlMrjl5au05DkfpX+WjuXEMnmZGHmDRUySZKqI1k0ZhphqUMxdgRQHf/vExjTW/x+SBDsrSTm15Q20SvxVl0hcSwz9dfkIZNi1bg0q+WgTZrbdNR6AfAnqxdJYxaa5sWRc2gIWGYE8NolLPwyvk54GnJ1q6rHJjWFDFgMH31nW6R4KVmZbZXxN7LITF+4NOjnQFshh0Bh9YiPwIlJfr8EMd9Xo+z8Kk42L4v7vy2Zctu8hx/tKPkyfvy0Fw6dTO79jNuejJZUu9R3WhV5YS6Z7TZGXP3fOCWwWaVHXP5wDvm3T0mmIZp2ao8MHCH3HcbD8uDu04W78Hc/r62STHTs+L+HNwzgacwYQtgy09fYpMWru3PcwLdMcaW0UiDrnU9eUQ8iXNPhw/FCeMRjkldc4194Trfom2gq98EUxTCUEZWAdyoBBib4g3pZP3mEB8O9ZI82PVwAPOIAuEqXOpIcB/DtlDWH2lT0x5wotQPWVmXdte51COPXHcBthsT/XAeN9Hepnlwn6cHnQd3JBbQXp8RLp0Skgn9a+HSt0Kbj2USvfQFbLpwhGVyVRwTLn0HwPDlh+2t5/kk7bX5jtxaIiGHVfAmXSqh/KC29XZKomd6x/zV6+2UO87cJ3KipODCPg1pzPJOWVHBNRdd7hFTpELx6LqpKDoxvRo5/vcsSw9+zk10Syt3MqkHmdRbZlXEMtul39yVh1Y0oTfLpmZ0/lSX0ogCExG9XIvWyOxnAUPAnYAoo70VxnuFzpiW7ikR0Ye/K2wXDeyX9Dol9W3kul9JK30qY1Wmtmvh5QG9H/Hj3odegjqjPxprvgy3+MnkOPko4mJ9VhAtt3p5ZUURSi7PuntfaS/ezQ4xFM9yW2L22Je3mBXcg25p62c1EZ7dxc8EW2/KhCWNAkl3Q+rZBNZJvjsv3zbFR6FEM4XT2gXaE0nMzWWavwdmz4ZmY7ksMPwyXmVqn5mlNbSjenQV9hSmLYRtf72HeB5pYVbauspiR9ywldkw8d/rq/LkiDR4H4nBVK88sEC5/3T5bPAGU/JVwYgAV2jRbtEMTIiLwt6zOILG6IdtiNV8h8sLzSkusrXqEOPJcECImOfIYclmShDFqa1sI0va1S/N/4ITX7uuprx/NiXPP0S6bXaZDpu0MkV5B+XJDWllUL61Lo31pVMLJ76RVuZzUz2wQEoAR+OUv0CEjTtYmfF7+VNbKR3Qn9q0wDqVAhd40y7DGVyfZm4A6i6j1KsGZ2hyXYc2Y60wYu40qD0r4XcLRz9RU/cYvzMgnUDEHeAJWuAY++ieaAhEMDUK7vzJ+7npa9LA/czOdalvGjmCieewBeHsIEOhLALG25pN5aZGc70DyFvW7QOPFbihA8eE8krBeEOHvDUextOZkB4dZVrfQMS5H7xn9gdpoCMP4H8vFGgBcQOWoTEFRU3B9Z5EbVCMHIGXTIwUsEpCooiNzESsGYlWVFVU1ZkjLfxjbnKMKetTc8Dwyc8QS+QnLLFC63q6Zu/AZMJRocqQvIqgI98BLHVfRbZq2uHsjUVCA9mlR5kHa5S5lC5YxARjy+mtrjKU5MzMqFsP8ENmuDc3NYeKlsll+f4WlAOTqouf835q7eIRx5gwlnwD+ZmmxHYKiRALXNB1p1JlpkMnJIGq278O6z+EmmPVRxXlPgsd6bGROorxr9BeKfyPc67EaGFZrM2sNYm1cXIyxqm9CGIExc4x1qaYTBrcPQsfYWD2YlEtLPG+T7Iasdh4oHlziqqY1Gk4qPc42cFjfhIv2/HL0GUl0RQ6UWGqKV3YwH2ec2pJo3csYiHqLSF4tifMYPdcGicpEBuJzqYVZ7mfcBDcNBiplkeKw87mC9Qb3+rTfNcOcG2JOD/YIgy9KLtH/y6Kbwj0eainwjqmn+GOM+EUg4+IildMzmuGB8140y80FUjWxmwrM/2PpfFuStmmK6hllkSFRTElJZfRdTvzOGXnPwEl2VWBTDyWgC+/Azafydcb7OnX6+k3DzH80tScNHIDfqR3rqd3hu2N+fZK8Rbnj3nDbYi3NOIo8W+tpZlTPMFj6auJ0uIFEqWhVVO0taREN0r1EEdbnT52hPUvmUgZ3tT9pJO7CpHIn5vPJ0Nci3kiEnE4S/1XmNKSMYdcBxsRv2tNWDGHP2I0w1pkETGsZ9dOZmXe7oZOLzEXCQyCsbAEtKjdzSJd1tozr/szS93y2rq01Ze79db+kxVXqTSqRlTkLVJkJfxMaS736La09Qx9oVhb/EMt/KLyIRuYtLKhfkiGh/KtaWlhHTNWKytgQ/fE8xin8WR74oojHnUnIrHkHxUO/I/iFQzThd3A8mPj8Ic1aW+ERmJxB1YL+zx14c9ZZU6i1YVdLuePyNxjYUO4EXYba1gLRNmgvGoEQMSjTgX5yrNPpYVrqM1X1kGrybWlAhvW9/6/igEAJfx2qAvr1EYl4LCE8OeCflwCGxh73eJjbxqEcCNuLnjWpJSdnezRfjEohlDGY3eiKjMcbRcpp23Cp/bYILQ0lpQYHmmCzA5PSGhfKgP7K4zrr0Zw/ZWDS1Am+1cTWIQWsnAwweSvCJOf1IuLmTOoS9vaAuP5Hi5ER6A9rqxrgVzhh9HPQZ59QmH9DNm9XfpTZbTg4jkl/LB1fAU2Ul3B5OTMIApVnMyJvD3O5puXmtyBjVta8Cvf8xoopNh8AYOv5akxodQUi9sqXznfUm3t/vNi5FQ0adhWxEHBgM62+/NRa4sKTX29BtwOFJwafmJXfI2pn3i44/v2ZNG+qMr++qO6ap/wWKDTb6J79flNdN9dfhNlPdI1xX4eovfU0xexqGgxDGbAf1JowlHQp3n9XXT7tXz2+W36w4ZG9+vhbGWv+XvF7agsnjlCFdrodRSGKOfGXAtc6o5uX1t3lADofYp4wJCR+OCc/KXmI81CvAP6w6OIP8/EAi1iMP/Y7ZclMzWjGtZVKdmCozF0vovELonMBE01ndR/hUQx3gbA/Wy+QB1japzZoIwv2jD248okvURFXm/KyvjvE6aY0aLEm+QG758ZmC/uwfyeAMowFJy1ZXrNaov0mu+mxpjFYFd/mTRyW97oO2iST9MY/HCOWewzFe3tLzBGtWUK0Jtrcj8mS5dGUCrisLvUVlmi+Y8z4qTQIn60EQ/fpBFjUOeR2x86YusTRXBuDrcZRl1S0iwkLqCZLqM5P2QSdx7QJLJrP8s3lgtOgjNg/CAY7u9w0h0OXrY2Lf0npwOmBBD56snPI4JfjLxvmB5TSnJTXmF9evRAsxhoYXcFWz9Yt0ALAL/dD1QEwIaIE8P1DqWNgBjZhxo5onDziLfDSWa5ZbOIFK4LjBRGJ4rCNmM1oZqqaszz49CpLOGbjs/wQydbYoWppz8MUsXTFZd/eLpi2tkYThDZCg4jq01badi0NepFd3PtoChB6RpRwYG6Hr75IWdbnTmcaf3uKHKgbclwEgeXm+2SRocwGPZsP1lpyX23yXDpcKFDbzUJy97Uy7WyTglCeOfB3rmYC0sz9eIYLs/EaBhInJAYE/kEhuuBGsn0P6aQwHhNj6xmrm5LvTvSyMv01kB26eZvXYP5V/VvXQCKLvnp/B4yy/ch6PJMooIVfovIyB8Hq5lohY9BAJpcczRbXZu0cjfzZE7xpmW+6DPr8vBiZmIZ87TspLIrb8iMkYygiOFhlg96Axb8dCcl971FGfTAcvr1lNTTJ/c/zE0vqK4TxROU8bHm2Z0+m2L2LncKozsrAxmefYTkV2i092xKzewDJJKYPNFBUaJ5XcvMJ+8TTviD4gfD2cfhHwlHvR4887ohonXS3td4ecFrHKhZmLvXQ/NUdWEfPtKq/JFWfYSRVh14pNZ0Eh+tQASpfrgfPNieZdycbId9ZOjG2pO0Ecx2ah805AUbUKMffSfAWKssxlr1EcZa9TuMlW8Ew2A/eKhk/TlyG24f43CLWKbWlNYY1FHC0UpzjpTDx+WR0cwCpoXhKcrYtSj3d0lvJskIldAtoezsyjx6uc0+VVEyKpuBNuhNZZ5MUioMdKXr2+HInUWPoBw2zA93UF8iT25kXu5kduY4Lt/oy3ZN6u1foX56ayi78VK6PoQ6bOUg4KjmF6H8t66rlumQDi5JUaEl+oM1+QrFvMvEWpFseRUuveRXYWZkKDs5Qma9qEFlAXjgoMPyZh/2SAu9qKZf7IVq5LCKBEkDrX0jwVi+8VaauUduzsp1OTFq44njmGkMqvvxOZWCTvlaTazKg93S0K30zobSXlkDdtyz2Ah9cia4B/eZeqXueVsdmAjJN90yXXyH95NpVDG5PnwcZotxbWA64xjFwzJ3HjmDK1dxMU6j4kMlJdAzzK2dSaQMQtOPwffT6iHLrG/5I/L+OHoUb9H4jZD8sAkA5ZybWKFdZk3kf5Lf4QFTLxiT4qkbwiBDaAubZAj6Paf0FY4yc9JibHtFvm+XYJX5z8COc+k3seT/UV0d9Pqrmd92qPJopcfCt6vc5IVUZQFla5HDPqdgljxw47B9ih1gv1jLHQwTLSZ7aAvrkzRzkcD7s9m4f2EwqKYpzGZXWXCo+kC5FXncgskyOXRUqGYshPFiVtT8lkY4+7DBOSoc9VQJll4khOIzj1Pwn/Toanp7TuE+/6/A0WQPoVxcfcQ28eBKpFj5H0HT4aiCpRUt04fguPFFjqTZzcqRtNLwx8fRYS1tCoHww8au4ednUwXxM9d+HRQ9IzLmTRhzMnBcjMq29oQYPOs7lK9DQxxS99Gx9VFvhSdoia3ZQAA7V1SU+70Be61Z6ahgb7KdQuxNGTZZeOr3Rt9ah3qxmKJg+iDUruJyrQ9o2ITweT/7wPXQVCFUz4FSUnKI92PE+ErveTpx1aSMV3g3O27j+alRIW5xNUBdpY8D3hLh6Ee7JLi8qIAoj9CBxr2p0fw/xl1hRK3pLbwf3kMuacUDhWATHxUOyANR4ppb09JKH7Ag6dQNssuQl3YR7SvmPphRVZ7Y+PvurGrw46ow5G7fndUb/pzpcJXvmZKrKR4O1uE/R+AQQElSxKVob40mar2huI3/T5OF5qls1MypFkCxdPAst2L7KPwBegTrba0c6MdMfscUDdtpigjHQiMAs/jMplpTYdLpT6W+x79u5iafYAhgpz5jLb0dWwY4OnUme2SEUsQpIJHEqySQzPMD0Ou82LQ0MxxDSlw3WVXRHma9mdM6fwT46bMzMcM0B0JzJ3Wk3PPpr5vptysYwtcShgzyiv2Zw1UhPfxFXpv4dZPKXOWZ1BLCUd14WGVsWb/53hucaF52IHDih9w67fcGJ4XxM1n1OegXHq9fNzOPurOv1uB1ga1586FNb8XnwIharxdwXwNw76zDX7Y/dcfWQYnCsfn3himz1TsQUNmXirFfAbCaM3oh4QFzLmiUkxT8CewO/57WjIMvipeTceECFTLnDSD2TrsS7X4sc3Ezn31LpzRHkH34URGWLhCv6Qban8hP5+Ubc9LIlDyzzkybVceaZiHaJKp+mXqXG/4mEQkHRMeRKuVu+vvrGaZ442q0iW0WAliv02FhYZmujHJ4y8974YiROEltPZZIfo0yUdSfzHZluyZJC5Rd30Z3OF0lHlq1WHr1/aN9hvKr9s0wWAf+jYvou8ztpmm6PKr11jDKTzGyMgsONrAojQ18qPEI9ZgQocN311MAi6HM7oo8+0QeGU2nFgj+FkZDBEIaar3VpoNXAIS2uGjwtKIPGKTxlcV3MKjE4Q/hW0LMlZjtTFPgtA8FVUKMBikdNDWMHlsjY7mu7g9tOCDEk5h7s7jzk9n6H67wlA2zj8Lk7lxF2m/oljU7ZYzxhVGKMbT0adj+lo7SyEgdtlqb5qC1V3oyiRiLXWssAVe2/420NiG92ZR61shWj71LJiP6PFfhxLexoBDZH1l92QyySCwhogfELcx7kJt8lk/1cq8KpRvLqSYC8RhuF4ZRWQS8i7gYJ4X4aYPmw/hVKBZL7m+PYk2LY85HDwSVLftq0wYbCWdh009Ddahy5I3MqfO3UjxylKslLgbQ1/sEcLsd4jkx4HC6/fCxmnibjiFcLnjfkvuf4kuebIv4Tv1w/sL331688OW3Z8+cuPDl+QaqH8BYTI2dnXmvvY11n/D2P1AtUtTtqsDdM2pTvcWy43elmTfy8LL8eoKlIl5E8oDl/cWMDs92fuvqlm+tSV2voVzuvokKkNQt+e5o5lk/i21vEYHlYHh/T5ojgBsGt9ypcye+unCe34Aed7XT5A9W0BLd7goo+b3gB6ykskrQcJ51uP24tLmY7U+xezlQmixk5a0nX/YxBwygCXNo8Li97nJ3RaMpGmORsSdp5EnduKExi3FTWFo2bkw9dfG7E9/Clks27mcGtJh7Ol+j7bDJ/ZiuC9xYfTO5rvvoN4Qu3n2Kr/UopXv/rWsse2MoN76BPrD9qHu09KYOfMdjjuxjMOQ8bfT3np2TZ2cy/dtyFzNqnsbAoLCnyb1QjSUER7c00SYGyJjfeiDcufnwe+Qwy3PRpMNCB0denpfvvmVDwO4xULMp3o+6B1qZhx1a9LUCxnA5WhvKG+vtDZRGpZEtt7aONpfNIneQzvMrgiH7z3156puzKn4CfNaIUaKLISP8DHdsJD/KLokEqXFmWO1zxEtxhx/3eUtKWq/g/oTd6nF2diovqNDl5V5TrSxKT9waCqxGcwca9J8WEijZdCNEnO5Yi8/R3HHch1Dp7KSphJuisbh4UmjSO1vq71x0FGypt7OMutGYYhXOAhlho3o4m1pkwjiH3dXcoXKeXDL0iRH6hbN64pYFJIjXavCyeoDh0H0TvEwnmMvfIop1PP5QhIvqJYgfqyKx45adxNqsaY1wtFWZb5wHpy4YVSacFJoo2nBpk9h6HocExGru1ob0atBei0FUMddzvR2Y/MzrFXutDsvQMjfy9Gt2Fyxtm8v+7VmDjZXVwHEHwM0O5+P2NDscbGtQRnr5Vp98b1Y9tfHSWHvSWSx3nyEGK3PQDbIIot8HgwkHXPVu2obuZiFxOha5omxGGML3Lb5DUCFvV3V2QiltU7FDjF+xOq7mfUobVPUQFEOhb9t80Ey9dVpc1kHbZ3z3XWxtO9WeNCbbbW1Th4deTd+2HfexRnkHASH6dcx3KBYs9dM2gjPIpgR/4UvuigmNX7ic9Gm1MNbyDEZj0oqAeoJeSkpwSLod8I+5m8M2jMBgyyy/BPqBdkQZBbDCYIsj98nwRFp4nl1fzD0czk0/ZlYQamvK1mFR1HVN0VYq8LWDqmPAvoE5THnHxhoKR132T0loSa+oPBDHEDGf4nmHByF6MhZrZQztu/7FmurM1a3MVcVvizG/Tg0wJ2OX9wgjb2LW4Bt+3LiUN9fVn956hiqyYlaa6kmEzYBQidYyf1mDpaSFi7Yag1m3eBh+uUao8dhrCSTHfUeroJC0olohmmRBzWBVZQj1IKGQ4D9GEUrzpMg4OL5LdEL9AucWneLxg08ch2jLOLRVpjOj7h+nE1gWrjYuosSgRpGXi5HTEJ2H9gSsDibGMWssGDCEhHjcd6wKzgX77BTLVau6jml3g1XCHps8cEuJXRf4VkwKpawN5v/PYc2br7c7KGEWhaHmFlYP7knbPShYYxJku/X1AdsvvTttdynDc6pXCdeWsMF8Ytiy7wGsQLMQbzUA6xSW5AGL1SsEHSvYAFSklUlpqy/99i7SLwMLmaePADCO3NQLfpSKT1jpkdwKDJN9nwmqjR+26s9stmDLDK+lt9fKpK65zMQyxVOhq0WnnTLnwopH93JOd9ulxfXcnQ38cXc092Ts93BX35e3OiDTqM5JXfFRjyq+6YprOr+Z8IXmp3ZQTaVqQ2eBzSeWbITCpdXt7HPMXsZM34a7gVG/n071YQFud84hcdK9KRzStBwGpW+5J+QRLLV3+uwIVccqhXKxrkBaB8XVATC02SPZahIYu3PpJjAw2dQvZO3nkJ89kqaXy2CvSz2bZbnHT3Pj9/GkM8NATD1MSj2jC7ALoW2gZaNFuDq8BhRPZdrXCJQLMVjRqAVvp36QP/7MnWs0bNSdDD2A34Vdkw0sHz8RLL4iJvvSSYE+sR9MHsukQ5TA++uYRf5u0x2G9AflLiCrUnvtIaJccGuNP7IRmKXhOTjBVIObqNx4AxcuHXaFdOzHj9vo05tLmJBTGphRPwKEbWNppL/FHDrfnkXDV3ZxQykjqbhbd2H6R+5fwuGs3M3MvVQIIIX0yXZNaq1/e5aTwEjXIa0i9V0vRAzB8eHt9rzKTLxQqaH9NYgNLNqk0VVpYFnaXJTuDsjDm7kna1IfgHR2v80Y84HDXbRPWfWB9NNeXd4KJmYhkQH36OESekZz/FsU/i8jCv9EY6tYbI5oVIwfMBjr4eO6tEnIMp7xR/aMlnr4OB7YO+pJ1WTigUjHqVirP1ZvLxZp1Ro2+Zkf/RqFrjSsqsguBvDxZCzangD07Kr51GQtwp8KjIK87JDnhI9jLUb3dF6u5H3EtM2za2WoqZscKaMI6XS6Wch1yplwi9Xc2souXQMaB+rbXJ5P7c69Cff96UuZWMjFWSMe6KY5UoxN2n/0qqNwyR+rs4iwZz9Iwq4i+eHvzCKQ0q/vY4h5VIDuwr0O12Nu/JnUtwPo0ftptms0vd2D2VS3hjIPhrMPr7JMxzqYU8x5QMy68Msfou2sLOiiYCaSmiNHMN7JYQsRqJmwuaTFAmaUiyoySSRLqaSzE4M0YSAgPW1gakZAzEDmCET66NuhEmhH5ViVRhSKwq6G79RmQAJjCyGuQWxLa5R9NaoXHedmZzPX1jLDv2TG1uR7T1gUSm0FzB21IjAte7JUqFTlxwqlbZF9Mp5d7rKV2eTbj+Vbg9mVNf2YsHDzuQxs4LOJ3JvpdGo4N/Mke23g103gkCjVt9zflel7zmNmHtR5KYA5czBWcjwCLKFVLEzLjMt5Ac/oCJBSHFg6/Vmg6bKUtIxyYKmziGagDPKZpanc+MZ/T5a7cr9MZVKrlOIcn2s8Sjhyc3oN9Wpw+Qhf/E7a03d3brL4sybFaTq1kE7dJMKCpvXPUJ8Wvrb09EtICOAhZDwpjU1/fRxAA6vB+n9YB4uUnI3BOk8XazFGozZWF1sqAXfBiXbM0QWcLEX6IsBdCLeKceePgYgoxL9BrhTQlfFdnf7JF22PROp+4kXYIk9XqesrGPs+KmJHpwTYlkposiSF/cYMG+fha9QFC02UKfOk0ARdOt2hBIvzhp+eT7KSeCzoC4pJQIDnYkFWglRKOOprE+IJ8WvAf/DAEPHkRm5yneXERgH0V0LSVybdu5q7OZ65/UL++Ree2gNqZgY25K5uVpMpoUMJNKBq/dzn6eykL50/GqFVF4wLlxwq36/MV4WhKjNRcnqFYLDfd4hxuK/E4z6eyjTm9331zfnTF899/4WiKdLXa+zs1F57Gutw5j/CeKBKLeaicsMYamP+0ij8iLbU5jfgRoEa1HAnROFMR63HHWmPi+xHQIi01rJR/0TDPgSNl1LbFuK8/c2ewh6Gk5jWjA385IlvLpxHuWhQZ+CuifF1quHQSfgOmGI+Y/YhTpkNjbdZijHarQb3iWIsrzT2A/zGBhMNyqfRRkx8y3Rc4ST5CDD9AX9Py97ccQRb+RyXxzRh3vCZmC7RzX0K46t2gTkNNl+gKdfaLrC75DUqdc/Kzx7Ig1fl2dTfX3fbC8GuyMh9OCiXl+sYbWaI4FgLf+soDhIntEsLh2mY2gMtV3x5ASvTW+O5W2+duJP579JErFW0ik/JRWqXdUno4ebDVEkjg8An8/TzqqbmUhIOddzn4J8ZzywXypX9JfFZw6+b77oeNMKvMmdDOQZ5lqfX1VRAl87EAuU+A9ZnHh9M0FOKjryzy0Cw8+PN98rZWCyibBf2G807W67Y69m/ioeD+ioeDqHxKPuT9xI2YqsQgdf8B6DhxPmWK38WMC4aDc+ptBtOnIM2TK+oWeVzp1NVlYgJH94+uAm/jwZEBxxSZcu6CXhuZd3cfFL8UzzKohgp1yt17SijWX1NG1Pemsjurtidx7nOC/Oz++JMLB5pra8BosfdGo4mtOzTlXodmrKJoMpnDvUrTyl85/zMoXSOBVW1XjYfjlO19jxuXnSEUtYbEa/zR/gtXm4W2hNJRO6E4+tMxxLOjdAh8sshlMAsxbQ0eM0kXC7l3MKnLh9ORyn48nKbywfghS7alLI/CREqg+uuTm0nGWhWIpHCOxomVlITR0Dndmc+fvjH3OicrcHuYvjsAiptG/AzprV12RuZXCjBYsOxrcqabHLZ//g10r5dr3URg/iQnMwXwEVVYdgu+5f/eZanxGKIwWoMw93vZpdt8s8D0u1ZTK41dG+/Y4Jh5PdFGMy0Uha4cWbCRjct8HvSwIwOLfZ5yoCcJk/47NsZqWfRVl5pk9ZGMBb+9U1paN126gvejQlTUo+4X3WEhb89HGHUwTkmripCWuyDkqj7n7rAKT8HU6KUEcWKC/uh1zqOELcnBvP2mTa0OWqjZswVMG5tFVmjmuKgLTGbDLUlRB5nwlExYRHIUruoTNZmWhjLFjIhybvYWjQTgDO+BjuwX9nFt9L2Dqf5dBJPlvek5zm9UO2tOdKw2zK/vEWVZKPufql4r/slLrb9c++XisL3S0WB++UMP6sEBPR+mJvTm8aziRrn51Dmpc4FGNfc9LJ89amUegYs+dWn6JO78DgD0KvVVeazA2Y9d2ca3kt378vbt9FFgqkEqHOUi+f3AOfi3VQ3UFrp1BgiMOiiayz3/LX8/D6X8Zt7gS/+MTc4SJ3BAOWNF7r6ZI6AOtO3cNhwX/xCNmJ4icFxZC/l4WXATciYT27Ay0zqkbZJ8CoBQq/veu7mnF0Px/7H6d1pPdZjzXKs5bIj2gPganiT5oaYcvOFtHszN4NJ6jA1NiDsMuJIbJRw47euQT3f4jj1RXlls/O3riHMmLgzDw8AxPTWECpqrg9BPWWmhNDU46bk3lCGzMONPH+dW3zFBqvVJP3Vb13dms+CTg1M4hmePqO3N729huMmo//+h9LqtpSayI1vsPglOBLK+Z3eGbaV6YOd25TYVTPZG1zDl11ZS2+lYMLZoSWppx9WPDv9Jrv6HEaY2R2FKUt90/LqCPyWB6bkgVe2Clt6Zzfz4k22f5UqZx5uwodsRmRzoswW5pkd3pS3eqShW2j/cmtdvrX2x6+zK/NoX8v876Stq3D16hOMaaQBWbHQCVGQqqLrVZ8NGCukaSONd25IvXGhJ37dYohATgD8umm8/0P89nfqNItsZbgxC62ygp7Ni8x0wzB3TLu4cFtPCbC5qJ+ZokoWGns4qRt8WM0HaNgwfL3J29O45JxeUQ/NTEpauUNm0JmdkdyTQXT5W0G1tks9cUir2W2MAOlL7/TI/z9379rV1pEsDH/3r1DmPEGSEULgOJMjssPCxkl83tjxAcd+nkMYlpA2oKDbSOLiMV4LbHO/x9jYgIOxwdiODcTG5m7WyvknGfaW9OnMT3jr0vumC+CZ5F3vemZWsHZfqqurq6uru6urRga5AhpGPX6ojE+qU+/ZT05qbjjTP5rpH8fJ0DOTevAe5qm6OpXVKuCmDu6rY0sHO0sHm0NCAk69A/ZITc2jbjw+jjOP5/J+f+rZMIf5wOOunfvq3EDmx+fK65cgjNJvx9VH4+gJcGomfeehurmKcNZfYROAJ80EdfsxcBivPxh1c3ZdvbdmKz3Y2VGGFoRPIIoOpN7rV+d+xjuw/m1b+Wd4G2urQ+2lLXHJF5FD9baDzTHb59/FAkCXK754EO95v7CJiUc7JxgAFh0YUFM8hB1jyirj96Frf+++adfVZL7ik74Ro/d9xNiego7VAmq5Oxrxh4L+VklnDbldM8eX5HZ30hcHPYvcpCedmqW/eEPW1nguJCXddI6VSBYV6T8d9joO2QBF6oU+ycW1vSxFkuMkN74WSMIGsbEtKTvsesXsnbR2/hC/BOge0XBjvCQGpbS2tTq67ngmR3mMn+HjJdh7tNSQL3UQDWecrrYzUvxM1gmHOXJmMKAfcfguM63wkCN+hg43SK1KXAqdkRxtZ7isHe825HhD2BeE0cCjrf84I0HmD6Duwcc37fQVahea1BnQBCUqhIOJp+uO0jpgVkd93V+AtZz1J+von1LY/cGWmi1bXI1nQZJLVNmo9hdl7smvG6WmctxGNBQ4E78gGgmj0qc14RBtFDtFI04XFb4ocZ1K/qeuTDOp0eOPRuQOLKYRPt8YizECGjRWy02S40xN1cWzXzdUV12uqiP8yaDaeQjtI2jaQQ2RXogDDZCKipiMX0intaAyoQC2wKhX/pMNcW1oyEunoQS4GcawtjUhYbPuRGuuqpwwVGWBUwL54kaW6msUS5jtXONhBM7YV/I/1Mrhdb1ohW6Z/nUnUFfGWC3ftLtP29I9I+inHATn1OrB5h1YW83P+Uh11k2PioEX9e0ifWFsA7ZJBmB0gQz9oqUTVWrXCWL3SpDB1ArLQoBUyt82wY02VgJAI0EeFdB5LAWsUbRs4REjdYSCkDPSIHvT/S9spen1x8rqSCl7SxO6hq3cI0K7slqSeXqP3oY+x2WIavP9I7s1xYeeDvvB7oOD3XXQN5TxR8rogoYz97cpKIco6ufmK9xZ6/SoZ2VBWesTPV15yxW1niGtoKea/fY/01Ho0gf3x3XCrqUPKwPvtJcbqPwh/2C8H6EAj05geFNxt0mZHa4TDh4/DGOp3pwH9lB++Ukd6oaWg5GEHE/aSuErfWtPqEqg4ZMGayWNjcsASdhaTcwTsw4BLRF769Z0WsMc7FmdXtYZVMcgLoej7XIOBsgLBZrPAkZgECFu2oQOhUMF0mVpDllwUzO3BQcuD2b6fizlsTrYeaHsjpsVi99nwaeLK6IJG9RhV1eXspgVtTG0VyMeRAd31HVDFThRrwmlM7CLkn0Rp1kXOGEoA9ZXfJHGeJU/ecQqC4XwJktbZbU62oGKjOfuLIEjlxKSlp1vLRCQ9DNh6KrTFfl/8HABqoLIdEXOBzp5hT4fSTowsazeVeYRkjKRvJizokdqfB250ZkuujM3d4C50YZU+412pHXYAF9HYEVhQnpRD3lEifnNSLPekwvFd2KSgZM1NAAqdnB/QANIom9o2MiCwFTX38NGFd1Nr6xkumfgB163bt7El9Z7D1KvV9D+cH0Z6KEXVscnoLAyPpJ+v5XumUIrgtFxkAa4T7CIfViLxfBmj25ADp0NHTG4WqQ/bXRFnTyDG/AHjZERxfINsgYRhpYGDnXKYOKi76IDIDjNgC3hJfMm10GVetF+PByR8hai4QLNB8q6ypy6QtbRUhMWsaWqAS+HqS5F8kBlF8uYYhJj4BZLQh00Cu1Dl+SkbMuXWYEH16IFzHflNMMJHS3VwXjymoTHhfo1UTYzUTxEc2BCCq4KjAUtsXl9wbHPmdodLZeOVNzZjbo29KJGnqHvuOSLJxOSKJBv0BmSdWJ3gByQuCpO7Q7L1BbpPLtdQJ1Dh0o/uAQcqimcT4c+jzEZ8MQOYIMUqzkY0wNXJ2tbcmQG/EpAco7UqG1x445zSISbR+GRlUS26KiY8S4CHb8jmbKFr9C4Wy/HJXNnLMGku7oYjYKXcJ2W8rTfOBJjHLystCz4hiJZis5oJu+Dzj/jre9CNxcDL/CKb+A5J2n36mgYL+Yx9shp8JkYDG0C4pi4yvT4boFAraQPiRwK2StprChsAvzzV9DJLCNWabqXshQ8Web+1OkFNkGYX/HNU1MoGo07qBE8kWP8KP8LjxPxQofFkkP7RVeklF1xwjJjq481Yc1RJyQtbjmCqwGWJCQ+BiQIv4vRpCwJREA/VnrfgUpp57aL7ajEbrxOza6z82Flbo29BP+6oQzvZ/ph1B5Z9V3QDkQ75GVkd+Rgpzcz+05ZXC9moJADYO+8A5UGxFTSp1enczs+PgTl93ilhSAwD5q+lc+SVSYfyySiaKgifKTPw0YSy6F275jOwIhWdLI0wwghuehpDwhF7Vpcax+DSxRqH6Ukh0GguDGHoZBzeJW3MSE0DuksB3c5rKX02zVhAkmBJUrT+3Pq+nDm5/t8dKRMraCr2w+gyAcI+2DkGMKevcSZBD7WyiPwE8mr+Ux6ruaKzKs5cTCv/p6BMBuDV01rBuNbaP3hzrHa4QomQalDlOsAhLZQXAzni46GBbSBz0rm2c8Uri4/dInCAuyTl3gGG3NalYPq8g+QNdkcSGew7DJVcCDomjTB8p7I8x7KaT+2rgi0jbYlj8lCUNLEQ1QvDxPFotYVX5Q8bPiggBg/IMmpw+jtikUvkjZwiiPtUWM8zpjjvK5naasTlcDlyToopz5wAWD3v5KIT5pInvHkzpRmT+5EOePJmSlZSf/8VIEGcx/Idbo6g2QNiO/nkSbaEJl4vBO0a6Hc5stD2IWkL/OiSfpiEzpH2sQxQo7s/QCWlBtDgaNOnqGIfvJMxfPwYWOrxHl5j6AhB1guEIwbnHpIaSjHDAoKhZBQARz/M6EA3r5kK3uHnTai0Vxjq36kGRDYyn4PPb0n3fKcHzU2HabrkAlBZ8xnzTsk6EWirrG1XkdVbmo6K+V/S98YcKP1zkkHNI/mg//Z5ovHrxUVNbYin/2VvuyaGRCXavL5q4MJP7+4FwpvPNh81tB44QvoYtrbiQREyiBgRwtMocNmevtXoMB5JCyn6XIwZ7/KmXbQfy4JIL5ys2KDbWu/3axRfUR2rs7Ki23hRjr+z8oHTdMVo6gnHrORkwa9xOzUrUTD9gpGpr0oJ89HUNN0usiH8VceSQAq5j4YeuOXofackQgHI45TLod1BL9pt+6NOUlQEChPOucFX0SyDmbYFzlZV+aC/7s/dZW7T9XXiVbrxTY/GP/CU1RE4xiXZQDwhSQgFRUJ5MlZwlnBlk3xaPiKpOPJ/XFRARfmXaLCJVSMDYvwF+ji1/Vxk7iSKGORwmc8H7I0ErFrYzJsjhw5SaTpcxP6Nts8G/AC5GxxWYVuIWTdmck+O3K9JLgeZHFCswrjY4e43HHB1yk5gPvQJUa13OSgWuYO+HDuftOOA+SORWNQHn5+angN1PBxa00g0ic/q7D4C5SIrBX5jwrUe2vKzra9GIYa1FBHCT1WPEv7C7zXZtpXopfDGd5g2Jkm5hKXcEdRzMKZsy9xNu8ZyMLCybbmmrIMbPO5h25ezuLQFqRvSRnxAJUjoaCd4chNlwwmMndXsBIUuJJTwDK4VLAEATkN2iAE82S1zFFRluz9mrJY0mGWKs5iLPA7caYJm/xMinhdcRY6C1J/XFRmf8oa5mLTMDuNOPX5AQz3ZR4sclVs5fibCTnk6zhq3YUiJfo+givkWXlDfl9S4ty8qylCgSKwooYiR5WLaEZZfrzkI9nfcdaXTHzIkovoSBJipS27CEwgSx60EhKmuNFLh/X+LaqDibojVNvULuCXkLK+D9HkuCXdtLqTvRHkA8pjGYoUUMMyj3uUzVukfYU++ICwOR47YpTR4UA8po0ylc8xqKcFrblVotx8g8dAdLzQI6D2bj8euyDrWil/1QEsXNkcCBNkcGPwb/ZKu0xF7F4t1Rdoh1Qya9TTfohC38i6TvvltYNO3CyjnVyF2X+U5MmhUbbDwkAbUDkKLOeDnuLddjUnsDcJoMDVYMTd0CCHArVNnc6sbzde/TvsZG9RwLrhh6ONKoBuP5jsKn6w2FX8gHYVPxS0qxB18YzRHm23/z44A2mORhkdpAmMqXyBBxhIZsovgD3k2f9/N2jBQOfRBMBgAYIAVF4bMdELfY9BmQV6D3nGJqPAdLZg1gC6+Hex5qOENpQqaYs1a/jptfJI7oYm0IH0AnmFsoAGmELhf2UThG1p8hhBaSj4I8kvc/YzWJjeADU0hdo9/5IOTaA0LTrS+Y1EIPGBDjWfBLXty28kk56X1a9CGh+g86XPTx8CVCjskSzauKtB7rwgOUw6O3actHYsXIfo1DtLCucjpvVO50kikmilDdUdgyKnXdnVeYdHXZWk8soyd7m33O0RQJz6M5yW7w7djjXI/u8K71CxOpRJJL/L2Z81hK999Z3kwDx9d2b6yL89yy2ge3drgM3Vd2Y9ixo43v6swdcOuBCEYgfirOuAzIZIEdwgIbE+lwQvwCf03bRhgkGENAQFH0R+ffpc+c5QY83wXaIc8O+l70SlEiwu2P/Kd6ig6jUkK3Jc0qSgYu7vu3WiFvgpYc6Uceak0GVIgaklIfEO3WeRlLHstOg+vuGvNWFtvnx2GibMZ6freUpU/F47MdPU+OwktqdNpRvWPRiOUoEtmDLan9pethfT1ALtK93/hkylEFHekvHokrb+64by+Kd09zQ5jLhQbD/Y3nYeqqtla2sNiaN0coRRktAv8qkC34uapbv4XY3v5BN1WZxTL13H317TfNYPbbxZhzguJpHXuokz5pk3Z+a5TKzmzWE+l0Zer5XaN4wdkmUBpf7lW5gEHbJXUOwNv3A2maaSdmRdUTV6dzYdh96dTXJcpzhWybeWJvGomnIL4otwcCXt+BK24YeLX184+b8N2XLaIyplCbAkHfhSYdqps2i/HDXDpkLOClN9FDcWYCUEoQJr6gXET3GlitknLBIJAeSRSeYil6Mu0XgeUZV/uvExxsH2j+m1W2iQNzFJ+x4Cw9d8Az+m917a7IyTCLfgLLj9aQg3H2eAwzJsIfQRDhfQlkDZxiEONx8yxATJTmvjhdy10RcKXci+NMCSWQYJOUkfZJCAeH4rUVuHmcHCeKFaRp0qKtLNELLEuK6yIVCdwy74gpHD+bcDJ56ZC7G+ZudhKg7iuljiTPhplvxN0WigWBIV8YPY3lSgGdaTwEW9CH/qcyO74OVOGP3S7wPF3ydOglzW3QnklHI68yRKedIMY2wDqisXP1wFsl59Hg6aq/y6QetMDoa4zJ12FsPC9HPm/ry94oT5VR5TAlXorq7rN/L4U2xs1RcHy3GeI/+NgrPYBFJLI5ZgHtClhf4hKuHwG7LK+IQNnlY1BgziMH6z2TbomX6YKlxBS63QP9ETJX9QyBzpOkZ08tpRGZA78F8KngM/bmRJK2zFld/gCCdKtRwSzFoVCvFOUiSjdKUf7sZrNO9yEuoM1jaMyA4pI2QkNiRKGceDVglJ2Mn+C4fp4dgxkjbxC1JTOEmlyjyWMgBB62q4uUaOSWhA/o/5xYdompr6ZYdFjDIxgM9dBp+ndu+xtxuQtt9H8LnbWp8yuMqlWBrrnSGRnJq5jVGbx5/gyaU+lYvtTnzVsvJevbcHP4Rg3xxTxkfQpITjg2+9U3qX0CDWAJ41SNTC/+z2fB8pc9s0W3GzaBSX4Da2Ds6H3//szn4fKafa0JWs2gebrwo2q5m366bgsCJ9H0H4QO0ss3wmbQX6yDsT7XTwp4se9xrLHzBuOJhMygGztq6NOfuWyLeQ8di1H+OpTHv0muWtjFZJm/SQXwO4thd+yKFBKKy2Ws8k2r+Rm4+BVEg2DiS4igkl+DZpfJxdCDcApOl8ZcfDMHmcN0ZJ6xsjvZKGZTJeCyJCT86HXTL+QYQLNNdEQ0fa7TaXoEcJHS2tkrYQ+/zJi1ET7bT8vBa7DMugnlAWktW5ekqg+Vup+ruLX5379mLDpZpztedyHMMUeDYVaD4fIBvGrNq6vS6AJqMj9PxzVZZbzwdQAao2uxKBP5+UlZeUlZV0lHGYGRTN1dQ17OK30KCLu46YXnWC1M1H4RZforoxj7ZVbfhIMX0VNNAsNftEEWpDp7CW1Nq55M/bDtvva+3wV+F22Cerens+Nb/Upc5MK3u/qHtz6YWRrtSj9dTOnjLdq449zodBYyShreCB5m/QC2Blmcfr0a8iA821/mibnsgYV5aV01epurl58P5RlzKwraxo4AlhfodAY8JVRXPxMqms2GSfydtsXyQQDTucJ9FO09UQL5d4ACodR5R1egGgBtnXUWOc9UA6AsLlzY9P4PTtEFlhYtli7Lqh9oa1uERiYkhSGe+NGcAX0p/LnVwM/WwcvH+qrM7rbvLxver+ivrqCQp4LK49IVYnN/Ed8soAqFyp2dfKyDa+5J57qWzdzfT0q3dH8CX3xID65q76qD+9smarO+NLJkMyTKZ4st6m9A6og8P0uuhhevWu0rORfvwKfWZU6BeuGnqnPhPo/WN+stumbL1JPXsDLABrZGHk5l7gK+GhZ8gwd54d7PVBCrBZaudu+tYIIMoo4vNWDQ+Aknn42KbsdqsD9/FZiUBEa3rmmY27yYALNp1e7ktt7yvj05n7O+nN58od9BGZmn/D1Q52x5Xet1mUyizsCBrp2ECGTg/dZZI+fuVZ42cQaPoh+fhcGUm9H4P5kV6dLFbGJ1Nja0CIzHRhrNXpRwe7i+llfF/GHnbUuW2l9w37nIX6mZmJ9PS4stqnrJDDv7EN0BFS28vp0VV1bf2/p8swqEkxySHgaLJ6RxPRMuFwJXdUP9GZbuYBOaEkdlOH+wAJbrsgspmFbWXgeaZ7Jr3fD1gov9wUyO4MZXru4Msk0KPuz3Of8gzlj0u29PJTfHQ9M51aeZV5sJG5/0vhAX2wpwwPKrvbmZ594I700x5l5Q1wVKbnlXrnKbSAL9ow8OEKv2GyleI7qcm9UuEruqSs/GOyXUbfBqmd5dTOK4zwuz9LT+NuGnF3TMT5rNxg+Un0RppeXQdip5bvwyAUxBSwU/q3U+OjqWfIxEAj5U4P637GuJTXC/VvODvnlJ6jjC8e7DwRjw7LTv/WfefUaX6il3ckDfb7cczGfgwAU2Xl4RGYZiNQVhA1j57Dxtq2Tz2AVNlpjw2+TVhpeNx5KvzcqivDh1Js5WFq5RcMSTs6BFNW3VthK3Ng7wIogK6emX2n3n0iEClHRDQ8YGGYysz1o9yh2a5s3wXmZBkp5jJtwAqv2q7rqI14SYy7CFUvY+wKNEIyrR0u6GTYF7/mxd7eyPYxRKqxEP0x1MsOVaUSLdGYVcfjSuIwOtAYox1gLRSjPSPsOiGNb/QkUTafWqXDtfPplw4Aq+u3m5B4Ue64EA3IQs8/lo6YiF28fHSnInJHCXqsNHXs4mX9RrIF2sVIbhIlF+yBBsS4kMWKaMJwGHb/dTzs/haNWLD7Lwt2/wW5hN1/HYodAilwZwuVa+P+o3FJxP0mNKCKPvgJ1Ekv4NkdcUDCkaUSgw7iT0hY0E0Rv45QhqkgsQ4pw3o9VIPp4inhvA5/3IAQ8QRjU7D7UMxOhxIOcyVJsjejPy07NGBN9sejiYQd9M6PMIMKUeA47m0z2TJ/ham1bbFY6Bpd52Z3WEO12eO0AJEgRfgRyWb3RGGj3+zhuhQ/xmSNB/1mtrkUN+Zq/BjjBYWo6HFHDEpahkzU1McsFsdBg1RCTEiFeGGZgKXyCYX48cl09hhkImfIJjKdNcjkPwaV/Nh1/3Fp5LeSyG+lkB8J5HcTRufxHR+hU5BCVC4PhfzOXIIQRXxHvmJmd7waNai82Cujl15foSfLXM2oRZMIIdtzTFsomTwQm6WQqZ4hTqPNzSHjaZN5DfgoJ+nIBSFPA3E5krRbROm3HRHrOdJh1RvbruXWpoOpIyr74zIaaunXIsna3BOESBhGinzS/LVNjl+rJR/osP+z/xv6UU60lETCeEtC1zOHFQs3041Zc+iIcs1o4K9tBC+GJQdhgFf78I+bPLiLJ954vsAuvNWHN9Pry5k723ZXQzJ2XnNIqy+ZUDARDiZbIPtvEWs2rlmQHQ4GIDMKdPvoIysh9QPX83g+zjdKfHNEuCASMJOa7Ng1QreZ3mPTP0YRu2alEpNqv/72UsPl/3Pp3JEnMdQXmqFGHXyaC51gKP/17cVjQMEuG1CoDgXoFf3Ci1YYdZy3Z2E7H0SnB3gBkax1Hgk6rJ0SFQBgnBaRn1MkcCXg4waO9TrwB3L+yXJtvIGZa1uk68GAF/izwV5cjQMRiXag3wBYqLzIEC5Ubs4HvEQcF+oS+IF9dAF0GX7DP65Qu7fMBSzn5Q66I9pLZ/T0gWi5xCqLBokwbpViBfbaQ1E/Outz6euklwq4xFrhZVaB6e095UZj46i/1WtXensxrI9LF5h8cyGkdyRbehNtUC2NsLimK1PuvUgW2iolAa1zJGuksEIqpo58kW4bsBJdNjAsFzetzXdf8sswDEsC72Svw2Zb2Z7+dQP2EDAykWJ7F97XxvDXrxtlmfvvHPi6FYcQHxSpc+j7JLU8n35LzsecXVA5c3ffiyYVhDaQH2DAxFS3JzCqnyA0P7ZMza4fvJ8FiJSKluteO7+whY2KOriFILvwYf3OhlfZeoOevJ69Ud/2dCnjT1KPJ5H4v93vpWfQE0sHm+iSDFuGbrubUWkiMw5A6Y7y6r6XhwcLK/3dsMfUSkZkNve4Yc/2zcM3K+MvbKnhl6mfh5k0qdn78Bc3gruPhHMe7X4FQ6ZB1gQHfGGCorvDzRm1u4fTmJIYjgNIiXu5vTnsLXtjYZK77Afby+rDW+zujkkNhELHJ1tr6r1X6D9vbfNgq1fpHYXOAPHZAw2PQvrtBqDE3mgOdu4fbC5CGXVol4qNKBNjuI2nWjZuDycfX7yTkxp2QTP3Un25wLGW0m9vU94MGsf4yTaGbulddnVsRJ2fU5anDnZ2GH3TkJMzHTHvYnK8lUNOQd/ezyIzbD6iE48ZgyPSPVO48zTxBe9kmTNoEz2AjiHX8YAPELR9cvpj7riZY6DQp6c/tnER6pCLHMfsTqV2xlKv3itLk+rIzdTgCA8g7oqf3oN66YVp5eFQ6sEODHJq5jZ7jFEGl9VbvXjoxf6LsrwaGQQRTmXW+g42h9V7W+rDhdTsivC+Y7mgwh67tCkHFDT5oFFWRtS768f3RINHMPX5HMYY2+mshT4akyMlAd812GGYk+Myya+s1ISMh55Zie1BgIKhOLLSQZLjK1BrYlusmZypGIpFVZ6ricaqPHKxCg+JW6pQRa06ri5bZdVlq3RdlsziEJzuBEHIxqos2QhFXNS4STKiR04Jc8Q9olk+AgS3ISPxS5OT+AlVQu0gWITExG9amo6Um1gyR2piomVL6CN/q/xyXR0cPtibQ7P6nGK4c4RiG8+Uke3Us+7U7nZ67RbA1XHSVzjQT3jy8ROiXGC8NuaI7iPAZMlzp0miC6LBFgxJKES6vVg3IgWwIIm7uk453aivd8oBRxlUzy/xq44t8assEr/QHNG4NpgA7bRJKj3Yfg3E1u9TeIyc+VeMqSkbswkIGfjBmKKrMZDhyvveVN+8svIYL89hzB8+Tu2MQwlePriaWD50pmNZajAYey0zs5iWonMkuYojitqAXkcTlYWzcAlMct1AwpDnDkEO4KjuHvXhPhMFw4Te7U/NDRPqI3jMOLQHEvhgc4pRgN/A2/89XeY+jV7JlqfUwfvM70rvM1jpUr3LWkBs6kK4mZaMLLRwNvz0LvXqXuruklGWuYdW2R0gIxQiT6czGmPqylil9ZMdpZqmjzo8C8sCrSgaqZuj0YDVFZlpMTnYGVKnl8QI74/BiMK6kXk9p67v4GIyso25m5sihuPEzzzqmenX6Z4hdfCOMvESgz9P7wBgdWRSGZxCntjeTq88g7mR3r8PfzFr4F7qRY8yPgmTSh24X6os9afGR5XeTaBJqbK4DL3OLLxXegcPNtfZnanwdbp3B9tfG4cJAmRRp96RsQaOhvJ+RXn8E65qtPoIl6j51p3cJUa/0sm3gGhTJp5IWq3aLdELiLj+aHPipMf9qbPADLrzVMwgs1aQXsDhtZXahDgb3IIVlcXZh8we1rqEHvJsQdkdN7HLEcKT2wTZRwaNA8jSfy63sacQDql5uNTEE/uVaZadUB9UGBvrNAXr55P06BbyTs/B5hDMB9T0Zt8JxYhVHqvMZaqh5HWhjgXMwKiYOm0W3lwVUb3bJ7TBzOPbB7trDAd9B/RvFyIYoyq8Ig6wi2v2hIu3ZHd6bDmzElqEnmFcTOqTFq/c67CjdiU4SbMLNU8/wRLry+m9p6VCEwXR9RD9BIOYRTkwehcn0GZv6uaWefRgSqmTferUe/O8R/eBmrbHWj2vIbyEsFtfmEHCuEp34XeM2SEUKfLqcMz3TNEggdOEtclwGDabxusZ+Ch2OLIkuxNFe7FDk42QUs1GfAVWsEqPu8zrcZpXA5qUWVvNqgIT9cc1y+ZIX5dBCqXXn+buj/6VBY6XjJx1iVYI2OO87VHX1tX7sMHpw4vh1VmWe7Ziq36ArGQDrraZNxMOUQbl0iU/MNzHTlLvtTRTNXVgHzdPWq6xfaJcYMvUszE9N+nrNGdSB9L3XgAb6UU6fM2yvqX6x/zkoI1C1j1Lba+CyqLNNNZavkDP9cUwwUvs4jmErzGh5zq1bdyAOteNr5BJ3AME0gA0Bsmz7OuTSsyjyQHyN/sMRhBwwYVjoC8FMm57URl8DRMkax/EK47tw/EcMXvkzrtLQvX7GHPM2JfoNs2tVbl2SVVZdklXy6CZ9kSV5KloisYdbAEXLIdP/Odzh8GhCM8p/KFSZnGxk2o68O/JU2XFOYUxJvxZkIxVaAQXLHc6izydTfA/7cjt23iAz++unL/U8G1N9bma2pznx5YHzLIc0J8fU2N8BpYV1qmhPYpYIXjNfyt9eLPactYh5h9bSorDQRNCwp99fSFhVEj+IBb0ZRYrFccVKnfmNP0Zl8vH6sAGedR9BxJdeIDdHGN38EcIlQKaLEkM0kJhs865iK8/FKTJjGcyo3dhB29kJYMgw1321PZTwAQmR6b3JbvJp9yY75qY5YbWreVBz2jLwiIOUwJywp8z87ibsKRDX9CL6Ppy5sUIKTY96s6CenscJpn68j1MmNTdBwebw+x7F/XF24OlrEiiX/xXE+aFTEzMrOlqxVqfgow3njT8C6qgOAjQZmFj9KykbUogq8LYBQuT2WMyBMcK5mFWp7czd7b5iIwPxD5kfeHdkVABuXb3DilfdL4FCBtC9NWiMjGWc9Q2gsZGUz22crQuwYDu6uBzZWdbOHnmIS14XETwUfXmQR/DqBfq1L4y1luK/mV30TII2X1uTVmatOgk+SXlweY2nyYwPY45StrJDFoy0hL7+SltxNpiZyWRiPZ2lWWferynPvFUaGuxVHbMQfvtZZ9pzIhEymg/kuvI0bJxwXT/G7MSYKMD0wFNgyT8ykGvHh9BOypS4gAWzUCYS297UDf/FPebB5uD2Oz0dHoAw9tmFSp3f3JaaJ148EmIgjpqsARQRF+eDx1bKqiPbfpJr7r3mOGh72eYYLD694/iqfHgC2Xv+VFDm2cs8xjMGCMLWl1JRxSjz9rzvXbqCEvXoYj3esRrTz3Yw/AcEwN8cYZSdu6J8uim3YXHmd5T5R6Pq6kTLzSeKb90gw6Vmh0qLvd8/OsGmgQt9heXA0HhY21IGd/AADlzT/D+bf6X1PwbdJp+w4XPbampg81+dXocbcx2Z1LPtzIL745uhOvAkKbXF02toP+yqV9SY8PK/NjBFkjAHW4rFudeKYsvlPFF9e1GaumnVM+qsjAlmir/zGhK3USn7CAw1Zl1jMTS/eLXDdg0pAe2ik+dxg72vgH9DfEAyIF4M0FOv11UZ+eIWGuZ9w/UlX2tExpkSE3NPTr3vy8Vl2EPOHpwan9H6R4104liJkNZZfuVuQeJlhi1A8yUWl5Eaq5vYkQcowefinZgL5p50Ac9ACQRWdoZb6wWlxPuWjsCzuJyavwVt9AYClALIM2UxbnUzqo6NwDtGD3RW0CY8/Pphe7M7PtMz0rm/ptfN/Cr90e9O8961LlZEIGwMGFcpRsYCs08Avfnlc0+9dGmsn9Lg/6Jhv/A1sHeneKy0x7PrxupmysAq/gUUgwDTb/dgNrp/S3cXg+8sN/Q7s46PBKwb13WU7b6ri5IdQNP0yGeHsZSLwRz5cu2UIjjWeqKU4fHHWGVCR2W4BdOnjy8U1R0TJB2xj01PpSanBGVuQWn9cS5o+Xq4a/s8nnwxPfxV+kB/lXzA/yrRz3Av3rIA/yr2Q/wrx7/Af5VeoB/lR7gX816v4rZnyNNKaikpe9NV65a3tZfNd7Wa+XxdT1AF5/4av6q9r7+qnhff9V4X3/V8r7+atb7+qu/+/v6qyanT/oz86sVucwhFWIYXNiW+tPLN+l+ADlPGxHfNXJALHqKDog3XtOyTkcxtBrwgyu8Bhx8gqsilBSrEowEICIch41wJDQqcUmUQM+O5Dc436IFpZwYvGKEXYpxDp6W0xGHTTvKwcdW7Ot4cTTvCqgH7DiqNf0sR3sjIMeussYA4oQiUQ3AcsCEUnrXYfVkhYGPBPK960JlnotPjKaWMaAJXxwihfnikOKL6Ys6Z1luMukcA/oFGrZ+gADFxMBo8NW7A+pPczqEpk7z1eLsLMpb0NioaHoCD8CVpUfK/LbSu5la3MWxWevDRcDKA4jhKIenV3qX0qtL4ogJ6u1sl/KDu1JcteBLndpCteLR+O8TxKLQMZb1JRwOkPEQDr/++Xdw+a4m6SiwpEUOxkPRaNi4LYSJlNdCyN9U0hIqSYSiSdzD47NYsq+BKdYBu/mWiOQ4rB5yTXY9IzZTQ0v48OrhaDIZLVhfvzf8OleMY9jQc3+VsF/oDMteiUL6azeGiOjdwHNXjCbn5UT11VPlwTNITD3fVgeH7aa58jXPlQPQIlfe0UHRHpQGrmAWMuaKsrGUHtyGv8rDIZ4ksKFVH/Vnbj072BvVjpU0ZOyMBx4dU9vi5FcZm2fozPTcB5edW0+/ndBMHRxAd+zDa4zrCJUgXYSi40tw9dGusjueWdg52H+ojvRACegDB5JDJwCDo6ndboqheJ+nyW/dc9zGb90P0ytrCGH4Jeg2Sh8pzE9vYvXx1+nVaaiemZtL3V5Ljf2cmlxTf3qBNvNUFxSMWwOQQ9ciuDNjEqVf3Ek/67aV2tR7z9W7Iwje6AWeRx/sLLFenFq+n7nzLnN3BGstdENF1O5hP7i7rrzvyXRPoXEBH3IDnfkGy1wTNhf4VPbn+3iUt/2UlUJO5HFJr2/ZPjOJWHzWs/JT5kEvn5kLAaoFasQu6EPPsYPIKmJGnes+2BsDhUxZmbGVfWxLQ6GtXkR0E9/wpJ/cPNicEj7OqV0OS3SwvwLSnANAZua68ZqDRiS9vwcbsIOdUXzeMzL49+4h7hSSb2mS+UF9c1cZePD37uHMbF9mbyLz9B4GJSKVD2PevRpMwZI1/UxdnsWYgHfwFgxUxY9h+PH4gtmHxgENMB7cBtKIRyUkUs3xesw8rm68TPX8zMOIz5QpuI96e/73EYe20iOnBFbnoeZBOYbs/Pow2dceMcxKTyTj19jS198WvyKJqwEyRKsFEeRrltHUFe9MHHY5FGhojzQEQs2kado99op85RN5yrsIfCVU8drL0AA/6nc3RgPX3P6QL5GgaJSMEtUqAQyjTU2ilrPihp9i0MnO6/pmFK81rsXkaJPNcptBRK/1+0i91g407c4E+v0Jy9G2pCN/cdenngImLEnoUgFy1R6LXAThgwjGNajztccmGSOqU632A6hWI8PGOdFyCZgnjmGVrbQ7rOT/hwPhDxTi2rPHGgao/0GDgOWJkmeNITBT9A8g5R/F2595CsqBRPJayLCViiSkZN4383pBWKgivuDpRnsFDcHxuBlruhrwjW0WAbFBjOLsiwSyiAMp9BgLfYb930HpuMwP54F3/+/uaLgJ+ooHDjpbhRNSIeUWCuPaxQ+ToKAT/nMn5c7k2WgkKUeSEiyDTzAY+dY7WFXV4UFl/J7tYtV52+lfN6pAm4J/ztjwgAt0lt27brfbXoiMX8rAeReBdy/4IsEmUJGtXbYOS05hB+4xQOFukSOme7JWul7/KKq9/wsnyo/d03Lsarm1r7/NPMLTa+4Md1ZZ/CW9vsTmPKlno8rEGKg26dW79HpyR5l9TwosPvNX7oyitlbBz2O1ty94QXejwEjFgpFEiT8k++KaSM03n9k1imVKY8X/+8RhJOYvwfMcQxyGC28GsTC+Pqk8qgDv17zm7V5b/HC4bfHQEYCpRA5kPreKhM3rYyws/Ufttxfd5N7DceRCCcAbYtoYkLi/foM3nsS2bXEnQKyDNuol+Kigax7NW5HIOHp1tTbiIvwSdOoZbLrmADjOP5i3kEZ/KHtZPO8YHOaLxwvoMFVH6zCQ0+D3xQPH12L0GqTHVP0TekxVPB4ELjuatlpBx+EG4R3B1iC7cRdPxjDhrO+QR3UdrcSFcmfMXmFU+c/DH7fFgujMuQSPjwzrcJEIBDFuimO1ydwzk1hVh1RXD/+eS+Q4ZIEK2W72spN0N3t57MbF2X5ngbihN/I446urs8PO/+D9EzowHNmy17vqYJM4r4wPQ8pvM1OwYlDawU7fwc4YlaKLa3t9fa7rtniT83qePtXFmwCNeu6N+OAYQzkAtEioiRotECokWY6zQGwmavJ20BWuwiwRURyJBiv73Pb3iZOFoovj7IyEi4oc4aquLqOG5nivxul04njxK6ZIuBjKVdod9uJwFblHcHKACjRT0S1VYucjhZ4BgnQVXBKJ4ttEdlkfE8fkVLGS/7E8BvSSXY84gGcAWIWIojWKPvrYquDuEPnvmEcrsczz/czmHpoP7i/gmcTjPgzzd3NTHVpix2nQW7JCzjzfgZyD3Un17npqsF8Z2MHTh/F7B5vDysBMemIv9WIaz8FmbjNIMs64cysz2w2QU69+xNK/3EVvLQ+X0v0vMNrcvS18cXL3gbIywAyWmn+lrLw72HpKdi7LB5sz6f1Jpe+ths9N+4liB1Fbi9Bs/z4iAGxvK5P3lfGb6e5b4hAbimVHU6bq5xLm6srEKHRBs280VT+XyF8dCcsND24pAz8rvW/UN884OnnpwfZwZkFY1lBBUQ1K80lXaucOeqibuJ1e/jE9+FrtXlYf7aJ9JfUTDw37t9mW2kwLMrlQHy7w6JSKgH0YQnp8GA+MunvYBoZUslFld1tZ+An/Drw72NlRhhaAcqSYnfhgU8wciSaEly8QOAu/WNJrHGXmJZD4yHG5jg70E3XM1k7U0QF9gl4jO/M9TLaehzR1mpYwPnhu+lY8+cUVTXwetZoBnIboB+zIRXkXgS+4kn1E2UVFH+bB/9AnTNhfkDUfYkkrx4J+u4t2DPlWJ4w50Ngcziajr/Fb7d010ZG+j6QjAmsAaHaMDAIkOZqSeg0XNVFYKzD17UwzyOA8agKkuxPXIv5avxyRCysJlmJHqAgt0WSJv0X2t5Z0NOq08YfLCkpsYNm2QEk40awFk8hF8yzCu9rIB7BZ+z7yORAuc+KfrN3Y+Bsb7z7xiHl1iyVxamcSHxJt3kvdHdFk5WTq51U2fuU3eLQPLYhA3r1koiXaETkEG8qvtP8212tDb5pzzzILbzMPH2cW3qELzN0tkFw6Tur0I3V0nq17YF1Qxp+gNx0vV6ZO6EUBlnpf4J4aHCBT/h4MFOhmZtDxkw+l1MMRm6CR2K6CCJZp1T1RaIyRH0r8EdMQl/8rQ1wL4M6iS4FoHCV/Iu8olyPu5QVH+Uk3rMp4pM/3lAOzB3tz6e5eWGAy/UN4wUAEUsY3csY3u3WMXmJsFHQiHooHjyx72jqkbWHc/mgh82KE/GHdgB2H5zBK0w7fdCaD0qWORAHkNrTLcdAZta9wNNCA/pOykhqT2WX8OQkN/kQiK7GlMSsB5GgepbTVedTBQyurcCYBZaqAMNzcvQIyJdrUJGRKu8lY2x8+dSyO4zE7hWN2qhDvKOMv0qs76thj9e0wywNbWBwduX9IAH6HnEyRcDiLDV6R41l8W7BcXiECOzFxEuVvP6JrRAjuWntREVSkP25ITgAk6Gu7tatX7MWm/GJsCoM/XpQ7KunClb3mkRARNqleSjfJFzLWKExNHYdoa6UZvIP9LBJRUfTB7Ni8ZcvCh4xQxldBtCnvu1OL7/Eh3OhjUJCFXBu4pwz0p6aeMZjUrVcoHWHkdsfR6dhIL0o9p1lC8rvo1NOd1PY+ADD3I0/bXFmc3u1Npnbm0IHi/k+Z7hl890NskX7Xq06j1zMGqm5upsaem0/veDYXmsnMw635zg+i/qP1BKiOU70BQBxf6TJXckEz+XWFw/b7jSWBaBgfI+mzLhDOf8cQQCsM2DL5YM+uea+A+VeQjRGuWBHYu0mLpKksl32AdORrORST411dnGhZOKAwonC2xRe/Go2HAo3RaCsFWvvIPPugqlG8jZZuvfTVYLLlo6wDZBt5+UOknfQ379muUCLGVpXHt9DtJqw5b2ELt5bp/THztE8Zeq4ODtvaP7EZi/nYEi3gA8w2mceweRnIOvRlv4g2mzEEyBuQwAaAjRfkpE8q2GlQhNvi7AaowqhD/mS4alGR+IFOq9CVnvAqQx3+iMryynasvvPeSxldgO5rytSO3l3qiq40H0FSY+kmjQemOEx6fAm7cUtZXM486DP0nPl5FsGifzHYPl2rTcYl7oc+ldCRcT4Z/ZVMx0NW6VyZp4TD6b1+o8J0ZqMf1ejnM8rSembmHf54OJF5MVlgRYSO5zoDrmutxwMPgXyxZCdTdUoX22WbPWep1Locl9trQ3Isif7vaYdhpHzIEXFHY0MCKzW0BQN8RFxXz3L9o+yDJQ0+4mxuvQB2F3wxvAczyuYSps15XStaJ6xO25z1Ej9EEqDQHYhoyUWhwWolD/+4ipEDbIXms4M42WUzdN4IiChcUqEO87q1g1q+sDm1ie8KKq497QpCm8HPRZb2litYXCygMs6yJArUBckL2key0w9cHoygB3+jWJsk+iy7gfhOl80f1g7hZLJM7OqS3f5oOAzQxOkTV8bImxgWIZH0RZK2ri6AJEll5WXaz0/pxxfSv3s8HvzpDxt2xnVow7OzXa9ZF9uyMQPgUPX0qXJbUZGt7XPp9KcevXPaBKanAiFYKVBSEilldyCYQEOYAFYzPiHbyOJjBSNBfNOgFhdX2G7YbugN0V3Ede6qDhr6UgAy77RNoEUC8YkV9g2b9pyl7fPTp8rydq5djgT/FvTZTZk8ZsHENziV4I9U+pfv6xyVXnwj/ai/S5kfy9x82gWaCginLpb/XZknoOk/70oP3VS2+5zimNMf1gdSNGoAJeKZeowcoPXXggtj0yrLsUuasyZzJvZEkyusQ7Z2JKQsfqf4IM5K/tfryJMrMvHsWH/c2IpToDX4OQDU+L+VJgC0CWl1rcH6oiLxQxT4QiqHRUfDR+dFUUgw4nXuDLFEI2y+Witu3LiR3amPqNCxmEqTG3yY3OY085kJrPFb8MX1E1lkFPKprf5DOe5Edhv8L//NFTI3svV/MeBi8aefR6l4IM1Bk/IFI3YXKlw6ox2nomkZcNmyb/Gs06JSpy6yhmjFugwQ8Y53wNYW1ESbFulC429otvw4KqMxectRsygHFovI8a8vX/hG7MRJlcBNwMAEOj7eeH2wO5mae2T7vPEL9L+EfGH/vLTxC5v6cAEtK6cWM30/GrlXjVzcBXGgks3NzPOd0vTybWXgQSkrCKXfna+2gSAuZSHLx0c2NFpEr+TK0p5Ju8tzKBOPG4tTYTXp4YjWH9PpTDzOMEFb1IfhmFB2b5KHET7jybtZibeFo/ESX4K8c2hnznY8VOldQi1wTui7uDmaX8rc71VGxw+AzJu3lMkhYWk+MQllDvYf0vl8P2zr2DsEOzFhIGgXSXpeen9SnZvn7dnfuyc0FyeTODJQ5VYv4jz0DF/ETb9DQ/+hZxQV7KZdOwM/8SGH4HgFH5BDxp4mUmBToxkBsL5M5MXredPtfPXvdT1v3MJX12Erv8c9fLX1Iv73v4dHalT8gffw+bkTRwWFtHENfLzx47JthTYIWr++i2dfmFceUtKBrTtBKjJ/xNrEEpj3vP3bmBzRKlOIjsZoZ2F65ytNzbksNLsY83/p81svTTitDgvXk9Ef3ii1kQNQwDARCvplR5lT7Dm66F1NPkrj+VdJM/q0vJ5/eBHFL6HQV7DtB3l9eF9MBfPf+0NL2Q5zIQmras5yxechtgMIo8nnNwMASuRnD72sdm6Ru/JghC6LW2HpT6LWn0CjzhNbjZWvaERyNB7apB4thxF0VmA4s2sh2d1ILinORkPRuBSNVNr/ralJ9nxWjjfhehn/obmNPn9rM7lN4iLln5Y1lXmoyA0tjHvzlwWXWUSxOR4MiMM+KCoOJYFEX2ZbVJjHWOPVWjlpnTKmDFQfXA1N4S+lXHZFOQh5SWseZFxukXFvBFKSY8Z+KVkeWQLC/2m2YHAno99EO4CGPpDJ2FrrlxZaa6PNAZsT0B51LcePBop6LNPklxDjOphLNJWILAAUD5AQUFFRk/8jDG7d+qW2lWTVEMv99cuiokjYipLxrvSvXyIjgDJsqSc+SK+FEcMhMCk4hLJxCf95INhuo4GX/gSaKWpY3qaQ3FmBf0o64r6YF/9UNMOPU7HOirCvE99NgTjxln3igYRouxxvCkU7Sq558W6xIuYLBIC4MBNj3k8g/0+oE1GbFquYQtRxJVskHMS6Jj8kXA/6veifZtHu8sGvf/t3X+DTpia7GMlg4tIn0kcf5eWiT2oxzl6hHGxO8LK/SiJAleVeh1UwogFoWygZzJKNWjLCOCRLc2OCEYVdDf4zh7TSWKCZxkPaaSzUEIgcqQy00Cr474yrIVwl2W2fJ2K+iDbKNPvJvyOWha07iQG/788+9ATGaZ+YRcO//Xuj/xO53I5uFGFbF0mWJIJ/k72f0eD+N0Yqxkqo8mIzX2gHeDb75yC5klHgRIwd8Sf++JONHjBIf8JXCyAuEo1JSMuRkO1BuUMk4yes0H8CfTPhR74ptptyQBpqWU1+yhLdFHzoLY912k4Dqgbi/w5fLCZLNFqgsyA/9I6//63JI38W+IRYF3KCkGMzWgeSknpP3fmCbkt5IcTHOp+Xwnz6Au8DzBPL2rZo5DOg+OnT2nwRc0Wde6GMbGV6R5WBNbxQ3Z5K/TycQp8zNwVok0N7qx8GJFlJMNysxcaW2wrb1WF5siIl1QYFjdz2R6kchyKhqVeuQ0tpqyy6UZfbjijbeByIiTZRrKAWgOTUVcTmSGEVQO9CQ3PT0YpCRNMkm393TbI5YiiSzX+4ItkcwQ7Df6wXNn+IXthOLk9zjWq+pBdyINis8k5PdmO1alDe5Lj1cjRfCcf1png0LO7lvbQ0upK+Rq/d3+KDDQ8ek5OtPNvuewoqNL64v8V0Fxz2OOG/vDccaGO2sJJeWcSLyonV1NSz9OB7ZW1Keb+h9K6l93Yy/eP8XjF9e0ade5l/LgN1EhFfDKjj8KGZhM10wMO4lh0T1w8iLbaZaIkmz/Jt0FkgkmgvEZF8HTD2tmNX5OtpJlcZkMtqMAIA6VqXbVkGNtBwZu5lumdIWXzOfv2U/Z9TvcvCRU/E6k8p4hYRndidlXHzKvzIztxUpx+x70T10TjeChMwOz6GyK/zA8HRwLgwvcv/CHpDkzCnBNH+s80IIyV3Hkru3Hoi2DCeZRUwK1FWd9HZd9+Gstiv3us/2HkHtE1tP+b3y8qr++rCkwbUCOTOoiL4I24T7DDl26G/cVzZyJDhECoSKTiIFfejKXg42UBflsWcago64T83WeQdAt0fjRk+kpO+s4fDT/ooOkji7HFGjyO2+s5C9+GvNdgHHdhEfO3BZpQkiGWsMeqLB9wd8WBSvgz0dhiVzEcmlJqgJh38glPulP1no8C+kQDaeWJ3Km7wi6Cz+CLobP7hWxxFR3SgEQy+SK+vqw/32UzLCC5XoDpPDHqg/FJd6DvY3E49x8iT6FmjdyB1c+vv3SP/mL+zaGMGQbc9FQWeLgClcJLo9vSUEgxnp8RlmJ1kn5A7mbRxqzreuFUda9y02/88l//CCTu6GLTe/H8Tjct47XeOD9M/yjUWg9aRnlX56Vng4l6/brZVXTpvzwov1tiKl83IScRpfBmvS8z4Jb5a1zBzYnkHi4EjC3M8GnuuNSxGajeemXRqNKoNhkLXmFC6cDKlUWPY5c7kEdlC8PhRaPg7yfkk8IIcT2R9nw8IV0HUK2vRuqyS9W5UmbIB5i8F0wkGBq1wEh9cwd2Bl785hNMph4LAwiwJEy0bE5JlbPQyTJGsi/DGhJN6Dj8KhhQQDNrJj87xdMJeVNRpXMPqwhqNAR/spUf71Cf37bobzoLdoIbz127Q+bXhyqfuP7s9wuhpcEBTUaEHkhlXTIzod84OGHZHp3HhzKuG06JVY3HoUR2sL+rCQL1Nne5Nd/cqAw+V5eH0yntlZQbkR8R03ZyngOY4q1Axhq3ToiKf2NKET6jAwAlJ4ECKuXAFzhrCUMJZCX94+JAuTi8ytO5jq1b42MLzPtyEQwLmuxpiSe1XPMy/Kkwz8twfMSUZdjBwTh8obIkmyDmcEsnzxPYBuQmGiVD9kDsIf0s8GmnAPT+0QBuaNnzXXEH9+xBAdEmUyAcJafavXYsISGaByMPvS9bGNDksxgAS/jC5WBsrKsriJEykUQC9Qvf/mwhKRobYuAEvQ/oX6Bc4ESwp0d8Ym0rWQU49Daw5wR2WE6brFKxiCBUNTFjCp9biKdb3Zncl39fXfZ/4vrb+ZOX3dd+XWjJKg0LTDINuw7SE3xjuRL+Av5FD8/ZErYSb4/aYif8p9XjuMzTHA/YKAvEhjKG/Vc7LEnyf0ypdp2cRICmC7XJDu/eUizVsOVCV9EbkDhuGAqNT4fO134oZ5RR7XY+r7FOnS0hA76FizuVnLcIL0qVSgEFNWyST0PQCnUL0GJEI7mUauzpavChiXDT1vDhjXTx5vDjpXDrre3HmuNojtUgzL5IYPi4BAbxIOc2x4Q8JKeeqr9VFMqpc14NB+4E/rNFKUKXCMDdtDElIlTOhaKOjDrLqXdeR07x2XywGRCF77FLcK1Tg8puQk1JbsqnkM9hvuxp8EirBHPvvXEhGqjnsPpzzPndLXG6Svqv5RmR/2/gDaHzwDTI5RAUC0Y4ISlkpj/RvMG+0xU5F95gCiMmRwNmWYAhkt49gaTuN/Gb6iEVcbo+2mrFgDKk2m6bji01hfJ/l1yKv9ojjbt2Pmawe0XVcY6uImfwqNXMbFPNDuAkUdWV8SBkfOdi5o+2VyUXAzS2xV1iETd4e22FbtseGYSntk22HNIK38PrW0dSUEYOb/YP5OiRimUqDZcyv0kkRoXejRyrWvC3BiFZbw2iETU0DMRhHsjGxpV7fhy0QaN6mXc2rbGU71nreJGvwyyQ2CBnzLg3zs4RAmTFdofQN3opiQbRLaj3vFmY4+uGaOZHMtYlvNGnbmpCYkchyymEuzAK1VTONch6OjCY3TADqoDK+17UIkhsaIQIYF1m/XNbRF2UNraj8eGpRea5eVE6KUXkBzSgWkq4fTzxSlMXDi5DZWV29iy3MjBEy9cglR8jayosHUC5haSXO/jQDSM5jmaWl2V1oEQAAGuKyv40M+7mYSK7JSo0mgigrvPZGGRZxuQFFnd0FolaOY3oD3S54y8pd2g9WS5GEuluUZo0pfIlEsDniwNtLyAedEeVduBmNPFFqlOMPIZhb0IQja3ScxtAl8g6dqw6g1TtNseh1C9is0mgHawJXsAxBNeyQEvo2Rk4UevveSd2R9A5VAk7eTu1p9g0zarwAZPfyuoFX3gKip7FQPRp+EOezKR86Nk3Nrit9D/ILXPZybZ0gHS3O6+zcFTV6LakiC6ra8xjELT8MZglZyoEJUdEwOXjoPP9H6vnnzXr+eVIHz+fo+Xr3so20ce6gXuHURAN+aNLoaA9P5u3A+VwbIh16Adqldu8pW+vK+GvtHKwQjqzwaEjy1/GxtOw18qMpGig0xmRSpuzdteBJFXX1y7oYxMwGUfpy8C8bZZkhF0KWvC7OHGwN8tVhLspCRXR+iAMv89Kj1S80qFM7QC+lZ1xZ2svXOKqkVmJx2odRSlPu89KIARZCUNncTE09Y+qwB0uB5u/twyhbMcyzAgtXQ/qpiiVX26Apy3eUidHvS1PLIGc26v5nd8Zb/33ipKPuL99Hvo/XFzvZVQbCoXDV4bqyev2HcWpy/XobLFA3btiF1Yj5cPC7yB8ho44cRbQ3keMNuPrD9DQJsu8iJMm+i2SLMpfWLXE6bzn2yjmzNs6j2QYJ0s5K+QaiMh/9vcJu8yOuKEYrlKg5nrpUk6su1ZC6VJOjLrFyUEO3LzV6+wJfY7toZGkaXiJWY+mPaf9o7ZM5w+gXVIeKulsX3FDCph6+/9mzAQTgJKzoJx4O3DA3JQgp7sBN54tx0NeaGIuwxMUEDnHdkYLNAfyNg++sNLGAN9BUoe1uQ+01Eqn552FrCfBh7pAOyd5h9ZnzTfv37kqcQd8HYPIEXfiq0VXmQRsaV0NLLBsG+oad3MNAOQ8mjNlHdaGqx6NX9qBr+5zqmVdTytBsoeqn9dqnNZfLfqAetbs8ioEsFrrTtwfzzXoMDrQK2Qfb21AO58YPjaJqemUxvdqT7hk52JwxV/2fvbkuozq+U6WC+lVKMFHd5gvVSKXs4bgL/7n1sgtPkB/sdaGvvan5LnTM2z/ZlZndSN0c61J/6lEW57qUvjVI0EK9QR80kPKFthAyKeBmyCJl7smvG5n3DzIvJpUnP2uviyo/8XgLFMQ94asJUbDS4dAw7eoqxVgIQNxXU1DM3D6BO+VxZoPMhVYQROUpREg0VVl+2lvuQY/z+XAkqeoBdJRHd9MTe/nQyQaWi5eFHJXlHi9whtPpNLx8X0ry+GYewF5+Pf0WRmArP2sgO8SSFySqpE3nv5CTpQFHfXGl01HpLeh7yVn5v0q1RkF6C6bC+NW/dIO2m9Wohakc2CpKo+QFmKOV4l/dWVJqbxoN/demyGH46HRm+pnhmD8ZDFua4tBpeftnbqZcNFNuNJO58w59Ym+/UHpvfVJWDlpmWZk6N/BndXrJgYH7ppeciEDZn72feChK7oN1QoNEV529zl5sN/twRlfmJEIAlW/a3WjS2F6jxwyE0dV/w4hC2YG3msNznsj0rawNwd9DZiO6Y4fKJG24MsgigFxq458uO4sSzgsbeWHMS+2MZ15giE0PJRoxG0EoAbYn+Q/NRvQhTg6mDRTFcRqlFkZRcw7vEp6qs+tz6pFdzDx/mbnzyKjMkcU49ejKS2tauF1zy5R6ZGV1qDt9ay+n25Safx6h2/f57dRCN3qN730G5FdHlpT+HcepC5ecCBKQ10NEEsjeAWXxefrt7fQ6vjnh7PywCSn03B3y+WWQQtNAkwGaivUn4Y+BtjK4CrLc1AZ72qdULA+wTx7Zd3btzm7n8y2SnG9doeBfEPUAQ1/kPE6KY207HhCAwSDMAO+8ywF4h55EP1lT55C7eUHLbYLTqYvFJfWVYgm1QMLYse8f5K3N6UfWfjWVvzalH1UbY3HeHclDHEo/pDbMLTJawvdmPUvK9gbQQx0EYSvmKEphHEkUiJyCwhIGldz2ZzM0pxbQGZ5vM9tagl8ij8DcurmTedynf/IzNSOXXrMbufSmXf/kl+3GJ71vNz7JdR8MYGrwuQkCukjTP1HqllrEbnYwMk2TPPZpsjgvpqNk8zkyxrgmWz2LM6S5wSMP3rPPmuMXEs1oqfPUdvIkiIr0xjP0ODK9DEBSO69SY885MMZrEYbAOII6op2DzSk0Bu6ZARod7N1NP+1Lzd4DEXTyJIxkBB+y9Q6i74P786nZ+xheG8Nxv0Lbt92H6YUpdWwJPdLtPVI2n6YewkL6GDqHcSf2+/7e3ZN635PaQcdCzCfoVHh/ynyHwg/r/t59Exs7Kfznza5jkOP3d5TeJQCMwRAwJmS3+moJwQw9w/d8IlQmwO5Orz404s2NPzjYHsZervUdbGJsjkzP21TvssmTFl57MCWYLiQ6h9FRoWbMl9pZBpKyJ0N2q0e0QKvAWI35hBRtEC/IiQRsNy0Hh1lZjrrrYf7ZEAx4PS7x4aUxvVHvuh7nLb3X7mtqkv1JOYBWowXc+MAe8Njv1LTCrvLTniMd8N04cditEp1v6K856H4JeL13CSMBDc2zWKAywkEEhgSmqBK//TRl4ysjMgKb6balN96k9/s9yviGurTLg80cDNwoxn5/Vt3cVAfGrT5vcBex/ET9aQKvZeYGMWQRjaDS16usbOF90QmyGjSZlpmDCKJbwxJfgLxTQao5moVuNEbOIZqicRgde2YK4yrZXb6Qv0UOXwOV8uYuhVSSI/4WPOC3c3QPuysp+2HwYHFXNgfgyxcka//0kx6YI3gjG22F3HsPUhN98NWWSEbDXop5PjCLwcEHn9tdTUEcfuWnm5kf70CLbUn4Si8PZvp+5IkHjRK+GK8PBSnG1RxaQPd/vgAmbkyiw8iVBWXgR7sL42B6RfxJUNbSE0t2V6Atgr4dIblnOr2/pY49Tq0/trvao9eQE+3oqnN9ONPzKtPTb4dNrtn3I1FFRKhL+hrx/QzPQ7vLQsMKg6pQTDwX8CWNV3LHiqZ0wxpmxPDAW8DbMY1q1nM8TDO/x9O+D3mQR2A0L+XmOVRFUwyJgRdcWfDzBYDKgWp1EExJCTliclyPXlsbMUw9tnJBBuYLaG62MY/Z9SPdqSamuXKhOX0hOZ504F5bBQmr2QyyHFUX+tgeE7RqfJZMt7f4Mllc13xolwvJkhsFRon4tKRZNjzxJZKX88QDbKVEjGodunYZ61zwxVtlDOmevAz5caiEhdzxaEdhI7dON10BCVaM18ohMl3TK+JhkXDO5otdlswbGCMAtMfjcemqlQbqrC/GetRpChkYi5trc2V60eggyCcRX7fc1ASdaA5GSss8HmdOPNkTIiz0gE1dHYcdI/t65QmNxv3Phnla0/IOG8q5edqIQVc6xL2S64Q90z2IUaQpXibLYmw5ohmz40cMkBORmU/YOQo7P1oXmzwASFeQyFwncIJDlvrmMaAj4kchEAp+pwdAB/lupBbbP8ZYdEN3kdvmXlLcJwSMhBBhh0HnXdhWBp6rQ2/VzdXM49sHu2vq6ixHgk9tP6XozUBTPUoxK7OsrWu9bgz+rQbDToueZPr7MdTxZq8yetfoeWPbNbH0cGAw0DqAkKlbrzJT3UaphBwKITFe72e6p/Dq5cFzffMtisSDiVaiouHXl83/ST/Gh/+Lz9W1KYxkPbSojP4sVB3AexBj5cJCxoOSXu7JTO+gg7ihnzM9d1jQchTr9PqyMjGmhWnibQ2FcirljguVXrhoOGHVVA+LvxS9VqIFAxEz7krujGuvSdZIV779P1VfnWuo+fa7y+dqjzetAHpNkqaVpbIxtdqrfddqJC10KTZuDlCvH/sGipWtdfirzg3g3+mlUgBZZzcdpZR5INVe7yTQ0D20zbkCrUfxxhTRB7RcOlLfyM0ubtvpvJ4tmBmxq8mWQxBjj+KleGL168Zv3Y9xW1PqrCvHZY8ObwD8GV8ATy5nN9SZ9S74LzP7rEt9u5GZfc9fL7TjOGpLD17/te9vNegbijynFFDvQNn4yhcHtotGzkQjbdkeRk/kuuu6ku0qPjtJdxVP4qwqAcoixk7OfRXui4qlxhft6oIvCkWLVuuxeNJeVGRKSMg+uzUAbHOjdGg/EBzevrgEFAwIe8XlMIWMFQVE/EEY0KYmXgSbG4uKmhvdLUA9OfAFk9EpqKmnA++TipBrF1gDnFFjEtOnDSH/76d5ArjjUAZEHA1sZdlpLwZe5Xb0waturJHyEx+PXZwUuFb7cieiYTnfFCpVJvfS+xPK+EjmxZpgkk40TdCbQbaWyvhQrSkUjcYdvKr4IoFo2OE8iWuIzk/BpOTgKp9LoqN6JgyxsAhur20Ls2nkhWiEf1Q3krd5/XoGQcHYi6L/mB9ZJF/fC9t4wbr1JvXsTXrgBQg2jBw/tgG4ozSmhkHMfsEf2DouAhiRcAZnw8PHsH6o7+eAF9VbQxiGlaX/2DPU7+deqitvASrIZdRMBrbQtfuTn0GYcoPsj8ZsASa3X4pGQxKPGK1VCWEfKZQlGj7ndVGQb2M9Lo/rU/0WS24/j7YulF9XkMYaAHHvL8yakAOKihwMg07gtZ9lxs9y4+enTud1o9Xyf7ZZqgxzzoN3duJ3mel3uen3p9R57iKkVBgDDQP3j/mx12b2y3Q/VvrfKSP3lIlB2JirQ3sc2AcmEXOPEOznrpy7ePnIVYFaNK8HXE0T2jrViMuQD3kYw2gYhe8oClPFUs5EHGZWQtWdLNa6ist+N+w4BzbwIIaCoOtBc7FdDpoL28pirhnQeOxQcEZpJA9a7BxnBYKNPRTx8kRxtQSTXppoLqSFlwBWMthgwFtS5mpMWhLh0x6BHbXdFUZzXETeJZ4keglZVwfsEnmJuXEMVYD0TbMyUJNXG7jyx6kDV6zLbs3voRAIqSn7AXi2ZnClwMBcqXFqco8qWqN5t9e2BGOJK3mlfU2etbbmeIttltcOEx3xAQ4uiZJYWI0gIgnA5JtgRJZ0pLQjGCPBYgeXiImwKTKOLRY519R01kcZ2t12IiYeutq6bByy3msvhsQWWCy+BsW6VP+64OukUnzWkur5OXVzBcvKuKfhgrApiiapEORl7r9jUH5fBDj3clCOa60oT94YrWCG4c7gf3Zn8YwnMwuK/H3Ulge2DMw+83hKP0NvkVYkykvLjSaV/oXMnR6jHf7WHhe1f8NRhX+bfWvjUw5YdEAwiJgapIhnpnpAIKpDS8rkEO6zUi9fauG4mW+K7Vhp5S0HG8ZVa3ufXSryVoGZTd9v8ae+48Lj+sXn6V8WtMLIdG6YvS47twy7AD34tsiN09qKW0baxhgZQgRoixInNiY15iH5+o2wROK4PTZ14L56bzrdM4V9HulXdnGnxMfWHIeWqZD66SXMRmXrnXEA279tqzvjSyZDMkiIeLIe1/+B+9BzXuLhN/QNyT7+QryiFhxLdxTsfziLQhQc3CBBsd4HkHIY5h32kHdH1Htb/IDdQhMoQbFWmKi7I8pAvzK8r756ot7rx2i6r3bSt+bS6/N0amg29rRQCbbn7J7doNM/5hf3beraOp4DD95RR38yqDS8pPS9gb116vm+OrCe6dmHYuknvcpif6kKqK6tZ36cx2qwt+3pV3GbhqcsR9KO2ipEIoHJ60Gk7OZTsfNz6tqQgTgd6NBJ+A4ehjM3idE0xRkWHD/Ql7k79/vEE9b3v7xfxR90wo/734E1wJsP0zW8s0IHA/6mTewhC1egOXfdqs6zbgWav62Rqr+7+NW5by82XKo5V3vu8jEXrkCzUFuyapOziY5WbuwrkJd4JnU+QP6RLQsX/IG1qaSsrKSjTJM5cSFz/jE//ZAUaTpzPdgcVLbu8smrPu9TK9Msd1i0cC5bPohDdeiaIVnoS460i/MPu9LfB6yo3+jZix1at8iDRqWdnnX3p3qX1ftjpcriXHq5D6M+Tz/ipNTsa+BIERHdVLvWH23j2ur6e3wjAcrU2OP0xipUVjY308u3WY23oyZWV+Yqd53K42A6EuXlKC77aXGubua1mXoBS3MkyjSmuwko5ATKCc4mERyJFtuBZLY6JpcNPeL7TaLRjhEC/O5AY6gS5AqrtXwuZa8namCuEJhsAG40AFOHL4hyJxCLY000Gsfl2gQa4KmujgwClgeb3YCiqPKoH8OUW6a9DaXs4LCQWKaZJ058jp5yYhJlRd8+fAqZ3U4EEy0lft+HBRfCShQN+tuI/CX8Pgv1C3i1QPDokYvBM5ZNVZCAp/HRGP5CCA4dS5ZipoJ8GQCVs5rTjvOb8G4rLqFBZwSUqHZfKCvYyUcmYF1dH9F7/mDibDQSodu0HES0bmDV7Dazit5wfUIuHjXcC1EAhA2RLLspOtfH3zU0cPlpGIg3l/g6fK26Aam/pfUyjH7hAHJYI4kl2OZeK19U9JH2002hSOQAJIlJHW+mjG9bNbpqVyzay621GbwJHn6f6R4U/mXIMy26On3wLPP+gTL3RFm/9+tGam4evvh6Kr16N3Vzl/ZUA5mFHbx9p7vYg81XSv9kZm9CWXyhjC9i7f1b6sC9U+pPM5m5zYPNHbSSePAOZ0T/Tnp9CT5TS/eUrR2MNzAxpvSNquMTB9uL3IzmoDbfiR56089eEeLVbBsJI9FSE8WtI3BmtdPVVi3Fq4+3Mvgu++IAlhaHeLW+2QgmLoWqJUdbNZe1C8ticm7sdPnb4t+0V0uQG2p3/VAtN1VLVd9d/rrhP749c9iC1Gq0+h/RRmpSr6a33EjgHGdqqi6e/bqhuupyVR214G6thx0ShlEsCD9iwD8TJ/CFwZh6igaE1dkmmodYY0K34z6/LLYvEbmjBr4AwGFlK+2cy5nIV0+m6pjD6u3eUm4tpw4np/qmUs+3cuuY8c2pykalXCanaurBHvzCqpnZF4Tw3BwB2t/tUlZ/hIRcVKgsV8zCY2cSgakz04Au0Q2gwBdweBfkwVcuLagsV7QAs6du7gHCqe3HWTmC1l/HqiUexpaYp5h/BVpOOpghS8qcrsgFvUjYKBK2FDnXCWUcYuDRcrTM4zzJ+eIfwYrx2tZEtUQcWUl/3YnWRM4m13iwxZW/kOju7UZW5FKjWKKuDLPJvRi24wuFqCHBoYlWen/ohynOGBS6TZsY5Gg+M2jq2t2Huy8SI2zGzKSjC7WRe8reY3X4ORkwj2Wmn6nLs+pQN1qbvFxQu5fTC0uZx30mDe2EuJbnYJCkZMDomTxH4VhGQzLbaZIJJ/dd2wmq69OpxV0UpXNrZo2tiTx+4lwYmf51wyxwQazghRwaZ6fn7irj97kaCaJKuzDetgnjPtAgtlHBo7BstjoTdvU2dei+Mv5IGV3gKljSiedhI6BpibmKn6O4U6GoRenlJ6ARpftfpKZ+YVJhCM69x3iWC9iN3MNgoFPP6HTNoQ3xaQ/ojZrQz7z5qVT/SA28QPURfmPq+CJ+O8WB3CxDxg3NyGBmrlsdfQzbLDTj+mVH6X2bmnqtXV0OPwcdiw3O0TP3QJ86xXeeQooVO5gtHTwezJ0R3YuX0HWBOmwoj1ePZAgL2iXOIjrX4B9spKcM4d0jzh7OuiCylNH+1PayOtgN2FL7NHsAQzPzKOOTViawkaI5LHy1YyQ2IjF1p5Q7o3MhQRVTwBynlDiNBwC5t7vnYGeUzb4YLJ6tb0/g+jrUTcaIPasiWpbrhMY2aG06PsLVGQcahhkehtTYGm4cdrvVqfdK7ytlcVknOA8J29+WwsiQce8IHzHgu/D+HZx+jB3auAw9Y3/uzAzFzAbFysYzxi99ay+1c5sjBwJObAioPhgG6sL6n1rcZrRgH57FzOn370E3Ue9Opt+OpV/cSW0/PdicUpb21Nvztt8Glz7zcKwuvHMY2k8tAxMt2YQ7fBs6bAO9Y3RTGdth80FgBGXgHR0c4GTL2lbP9as/7iJl9m9hNNtH6+mRZTEfQGg8vQfDLYx1aM/wL2+xyUEO7w943uP+mgaANtrd6TsPmXnR1TzREKQCUPrDLojRyshyQ5xIVuUqUlV5FKkqUKSqpHjVP6FIVVkUqSpQpKoKKVI1EuThuogf/4EfP0QbWcPCj1A7HYFhHl5JGk9MurrQNybiK/u/BIWZWihwGwxItMXlb+MByUEtSpL1qUtXl5bMfG93gj5dqtzsVm4vqHOrypOftegpUIzycH0ZGetKDT8H2QGVulI7q+rcAHynxoa70ss9B1uPUN2580xb/Kvcjb5mcv0KPxPEHUKDQon2++mPONRScZ77RDfuVjrlgKPcqQ3N19HQNVQEBHWKiuJ0yXjKrd0+Ai7QksQlK7WnKSSD3a1OL/+r6yZ6OUpv0VQUd4uuooD64fSKbC3XkilgXciGFTZghXNh6bmWTLN+W/MB+i0NsiuYqGqEWnme31C+QBQWAyQgoYrvcaiW+KU/zKFXN6xZ8V9RubZV6yV3LdHKFE0IksJiD7qOBh4FJ4sHs8kgHy6hFvKP+ZF5m9L3GtQg0HwxLBroFb2DIO3gB1RMd/cK9ULstXAtYHl8GFhUsfD5y52HkANaNU8/Ngil9+60TpkVpSrt5oGesODsJk1JrOxcX5nbhjU1RzMCoeNmM3XQm9ACMQcxbWGn+2k+/eH76VKMdOL2IC7UXV5fYZFYtAE/fywCao9Pmy9HtaB3I+nVJRFKbuO1urZ5sNXLL3l1Q6ru1M4AI0Nt8rygnhvrvn4LYFIZ9Fc0rDggrHtrZtmepZhoekmOWqJpJQhhdh9WWljkoCLrD8pa36HvSmyiyuY2AqttdZ0gsVxpZi2k2pMpYB7AhVdj8c5InAWbVU9QJkVxeoOENO8fyTx/f7B572B/OvXgPdSkvTzSVmdJNDFf60vv92a659VbQ3huDbrMzgbqdysLmekVZfsVGl09XMI4hbt3cbDWehD44jLy8qObqQc7Sh+oM3fUadS5UG0BNN5OKNu3ldlXxac90EpxZmb84P1oamVBWXlH53GgdDhwl6bOwkTf2hP7MmXzptilMWN1qSvDqceTXcrs+3Tv+y71wbvUWn8X5IGSrt58Cbh18QSAPWBqbFCZH8NvdXUUUFBX9rsONm+pb1eU18+FlDiEq/E4GR+AAAG7Mq964VcXsAQsRF3KxCb8yrzcxQRlaR2yp1LDtJ1MvX6f6nnbpT5+mnnV36XcWVKgwZ+mu5Tx1+mxX5Tlvi60wHi1A7JsiQA/mVfWNhGU2v0Ma0LXM69udqV/2QaIuGRBCfgHW08NTyuL65imDg8qu0uwperK3N9XBkeU3mH1XW8XXsghiL41pfdWav1RF2+6ED2ld6+Lb+CJPtAykmVtsgvDo74fMstM4jOk+eJcqTI2rww8NM9vZjqYgJnumfQ+ueOZHi/lIVKWJkH144MqUYfECO5hph/BPBNbCIr8k7nTkxoc4aNYscMZ21D6+2DLQZ6BsTqeqPcuqSM96mN0Y6je2wNm4ixWtVDJItmoTAyob+5ySYFi72h6fQtgZh73YAFq9NeNL2HS45aeWqdZCKooMGN6++fU4HN6Y3YEOgd7z9WBdda26TgY1jdWlx/AbNf3dTwfhca8qgVx5q0gydumoBwK4CZk8xWp01W6Og16ra5hstixPCdGS8cc4YW7AU3WCMLk0Z7FsgFMurCiDCziXZr5aopG+GDnBfT+97maKqgKH/fwWxN9cizoh5H2x31NFLQUzT6y1Uph4oF/XFzPy/+4YCHwhWAp8PKK4OITCi/8cyP71AL+yXOCj/iW/sWRkH34aKHE74t04e+2WLPlN16o0wdA8QXjzv8l5hUo+aCPcjvoX8z822JuoN2sGd4lyRzPVJrM8tBgrzaPxfa1r2olvBWrdfNVIBnCaR9uFO6bPcIta6WIK5lbwOn1aJ6cqtprDWM9DzdQIpA5CxuQr0o01MhP9UW8FMB3bej2rR1wIQjFDuyOuzkaCmCe9uqX8EfrA9ClHNR5l6mbPjTW+KYd41tUnNDUbFsCnbrVOvzQtCsSTcqCXE3tkm5GaG7LhQWdrqaYhD9KmniT0tT+hcd5XS8nWdHDUuwFiChPTviyyZ/1VsL0fILpUItoSo6cJHowCPC1K1imYbHUFNOqn23xRZrlBF+LRcjmyVECiguUoweYTrvWeL4nGcZ20sSo9qIiM/+wOUgCUfncAaOAQ3sWWLirHM0mcdS+kE6d1m4lzFWkAmCKyyrEuJw67bIrj39KP+ktA70OL55vrpBbJO3y34SdmDqauzR/VKqzC2MRlx0EVObOpp2fPq/u4t0qrJ+r0/Z6V4M/aGFJf1R/S5+DHnIXLOQCLHJl2F+oskEKUUvggLX8fvRgHCwuc5785DS7+Qx+DrB0gkGJPBRDQJAVraO69RqVoDD0pxfos8ZGMyDM0/1vNCOXLABAvoL0ayH/lkzAFiLg0CNldlt9DtvhZ8qTN0i3kWnl8S1l9UegQPrmsPpwX6cqGslTGaEwwV4C7fvfIJFbrERuyUtkzXwISZzVMFKtBanWQlT71ENUawl+rs/TUwVmu0HTFitNtdYgAyjaYqFoix8NgdDgiBdGPE0tzlO3EDFZXNstYplNsD7PSrng69QxLDudgyDsrnMraGiWnWYsH/50sL+i7iywWdXXl+yFotYRWXCk6cFOEjpgQVF/KAcZiSqpqrb23OWGy+fP1dTWZS0v9V1dplw3LBmuhkhnlSSqHnKYEWoHRBz5h6qYYzCTE6LOKmPpqjpq6arKu3RV0dJVZV66qo5auqoOWbqqspeuquMvXVW0dFXR0lVlWrqwr5gN7AlddtP6IvrddKXKsgrp1VxGUVdD06Uqo2oJVmKg8EOsSlXGqmS0zCWt61LV77suUQvZKxPiW5E7+tyFUHuFRWQlkiGZcyKm54d5dJzcKcLV9PmSM6kKZfvjcodePRaNYfaNAm3HyHLJlAE8lGzRa2tfZvAdrWTZyQXEhzkfWjSYzJruMqGkm7yHffikS6L5gka2Cb4rtlzAhfXZF3a3Ftsx1lbY/VfDRJNuHSpO5FMY7L+97KNX8GT9CqIQFhdYWdjgmsaFLnhQo9B5kNQKfFLGuFU67L9upLun1Yf/b3Nf2h3FkSX63b+icE+TVVZpNfjRJRINwhjzGhsaGM/0ETKuJatUo9pclVoYiXckbCEJIcDGbGbfMTaCNlgIJOCcnn8yVlaVPvX8hHeXyMi9JHmZ946PRVYsNyJuRNy4N+IuZ2Jo5EWJ4qUmIh0GacmP1WQ8lySV2p1JfDaUg4/i0qRtXv5YTed1KtPe5igB9U1QBU3/V1XuRVp2tOD9d6eoNFDar5VU0iT1jpjlTyFvnZxcXrwDYz5UkE4PHCeDuANjiY/r082JE2P/WBpHk3MbklCvcPKhU3JE/wLGxA/Li2er07dXLt2pzk8xJqvnLwnDPqreRDIQ4VRs/C5Uezx9D10GAFQ0CLzyhPuLdO3lWVQCnb6NiqdQnC3ysDeEOxUtAPENinrCdNCYHGPJK9TG1nsU/WPmzcrkrHFnlntnmre1chX2G4zTbOscNoDmDtS/r5+EfNuAtpcXJ6rT90EybK/+cDNEJohe8MJ0EWFusxkt4m8ekmwYsSsvslrtGt0oLHOINI6bDHMFYNkdAKw3t2IWrZNOaaxLP83wv+swg7Y47KMB5uwYXqyswUK3K14JIOaRDU0V4iV2wGf5GbU5KXYUc/q4s1Ys+zi2bxe1rdOzV1xpTPjbXFKGZVBcKmcHdxfeR8fBI0dFWkXL7RtIOH9Dsb0DuicN2pNJTswFyCp+wX5QWhmAIyQ+5MfkJHNIOB0xPLUdUHxPfIhNFqQ/nZ7Rf7y6MnL0H0uXO3tbM1FbjE9Z5NOen8dObO1tGoV/Z7b1Nv2To1ynaPB9rZL0bxFz3K0eKh8q9DYhoJANEr6J5SyzcfvJRa4HAFgl4ptqenD2zZTcOANnz47+Jelg4GI8sKG+PY34s07Ib8nhGNF1QkV1/qSIqjwqRELEmdtD7fSqnMmXNKIZKLgmdsX/XFu5NW4sfCF9nFafniOqDkSaWmTT6ybRqS7WNeAf0ml/x5aIWUDYbWzr2NKl/NfYPUWqsdOX7Wzl2cZ1651/K3WtzhGG+ppLA4lmDv/qWeBDffsa881Qb29BxWKAlIQ5hraNG2WSNohhkiUjcTialazEhg32Td2T7e20Lr6sjU7mpthMRML0qBETVBcw1Qw76/fA7Rp+Ag29LQ8MZqqOCpeeVLRgUCL+2OpuiK1satjpgN3eZea4WIrwWgNZWHMNk1DdjWhhBLZUUInUstiNJmRNmGZTNsKeSK/F3uUgxmg++nd7r/XgqwLJLgsoLOoygPIkrWL/1F0s5rR4QdCFYv/Bcrfqy7T3lfAthPsRaE477CjPeo2rdRln1pXmgm+po7WyWSq7txo1vnqAVrBvzhhT33GS+aAjLHhxLdOQItZqxGHqRf0TtS1ayAsKi7PjWeRZvlTJ6qo542SKDoQkG20npUycWKDqAIZJVFZHVhGZdfj6HJ3g6p80qfA9+A4mYAg9wbsmDqh+O6ILa8R8F0eXzZcFlnqnveU9kHSBx07sUm22mgC6lU2SUaJM7AKBkrrP8qT8ZGkvsctFn/d1r0OetGiGGNR+La9C+38kb6hs50o9QG2EiXkM14BNkrAhXLOTZwrgc5nD/bvJnp644WQckWVE6NuIyz0JnObK5XnjzjN0T4Hp5EYO+EViOmXVs/NYlch5LKyspWyk029v4sxEfI8kk9F/sTJ5Gvjg2qkndB7hgnBoh6G8VR1bVJpAFPoIGCyMDXaAjhsUCIRda0Sxeer3o4yr96H6zWPj9PnAPnieuWSLq0KuP/miOvMgEHL9pyd0MM+jueDNk63Ce9H3F6svby0vPje+mTMmX64RBWs8UO0oAvazOVEc0J2HB6bCSYbpAcfH3oZMEFPE3XiIhAPAdiEQ4pyd8rv92M3iKYHRJJC9j8T8zyNmqtd/JnE981zirqznYKLhWScTjXhA/1gQRs4NooyFvGoN30saC/kIgxIPGXk2+HHSm73rpDeW8GGelXs9Z2Uis9fnoNzbYl/5dFA6k2Kssd/IKhjV2tCJovhE34U4JjFMD56KGOseeuPNGY4OZ0lIxLh/UMxcnpYM1jOc7Y0AjdJ0c3c688wAGr47FxWE74/7kQXRVbkcvXQKxW6OZxLy0ItftT+zBd/ticqFPruzou/b7Z3ZeAZSPXO7b7dnbl1Jv3xuWTEtiAhg57uoV6vs/+C9vMEzuzS5wXRid+EXkYndBaIS1Fn6CmiY+VUvWYDNursxt10wyUY2kGz4NMk7HKEzIaEVbPYy0klQ3YleOrJ7/XSELyz8N5A40h9dhC3AO4l2D3fGb8ssL55y3QNyrLD17BhrefXFy4Ow6hXfffGhZ1sM9X/oMoqFUnaT2OhQ34eNjzpoHqDgIfIhyPJQHXqAsKBDkO6vqpvYQ81251J7slKLSgoNIKymUlqKFgSU9C6HRMq81ino9gezRC5V6UmkyPqpje8ZCjrKuJCWKRZT/PEX/Qi+lTDn2fdBbtDj940fGMNOyHsGK44HPk7i5tATfyQSBe76LwFO5ETD7/S0R+G/li2box3wp7eHOtD7DvTTVGXVhlVEJUnPDY3AxKDMjacNR7Thls+bVOxFJ/FmJhxamSOFmKgR/TyGZaKDlPBJPIc+8BAKoV3sGC7KMgmW5vtLOd8Rz3RDomtrfbi2Kxtcv9SwIBr+24q83C3j2+y3eFU/+RL2F7OZdF3DEFyGFdMNtpBj/7R+ClsHhZvmcLYwCiddJEDzRlK0XQ0JWkXftcuz1/JHdrWhgLxrl3yjtP3wf6P0FgDJLVraPmh/nETAa3qbNGUUK3yAOWw8jYRLH7LVyuu7bWKmKIJXT13Qtl3MFFmb25SuzRR5oJPqym2Ev7C/om34hXsP8CfFyl2WVInZnY4ltGvdj5R8f+2PANGAr8RCBFvqKTsuMFLljNKlGHNXaw+vK6bXVoVdmoPsia4OETA/hQUq2By1O8AahBm0DT0K9fe6EQ7LkDA+6INxyHOifK8D5XujgzaU73WgHHKaMfH3RLRoIIDB/EVYBjYUNQgZ13tXx7XvAcnvLOSEwndX72+4q7Xk/uBnS6iM+77c3hbwaqnJ6Cb9B7P41B3wxtyl1GZ+qH0/g+q2L16j2uoC8OC32UuweJYkG0YlFvBC3qWYznHQewdXRDjfvFgZu7EqhHRZ0xAEWQric+KP6N7d2zyqbJ88b9w5D/wuakc/PUdX4IEzy5aaaEz2/JbsE0/3qn2Cs1Yhg1r0enFzzLhxU0LAGKOwOlbFS18JVxfdMbAf5YC6CsfmawSfZ3G/cAyiNPF88isCsCz7pd+LuZv11+cbPRzT0WVL/Y9iQZMHl/V6Y+4gcUDKBlB7+gfo5OvqqYdWV4GSnT5vb8+sbvPR1OTV4uAbsin7G/Iv2qjysdnTgukLVj6UyBd8oHO71vOKTzpDoh4+MFsoafjOTNz2BKpkP7pT/dtkdWyRn51D7aHgh+eT9odv48QN51M09oCuKfGS0EyIyKirMiUint0j1vpYDbcCnYtnl19dknh2JJqXYEC/91unqOmgl6UPXA4i8gkVI0lJeB5z/SaL1nm0T8doD5EgJRwUL9DcwZ9yWFNR+3HOOPag+s08G/Wys92QY72nicUM/XkXLjxi7yAfCCVl7CuLzFArekuuj12wZX6saWbNkzDFGDzDytLtbo1tyaKCa3d5FYzYO5G23+14zTowOuUoBZGdumjcmURVfVLKC3nUB01vbB7VJTZ0sjlEQzUNaFv6ZaMf7Jlt5cKDcICeZ5MSEe67bj8NBSkvNtBs2rgR8QRfuwvpYmTEIjF0+NTfnFl+hU7Nqk/RFEhGCsoWwm6FqH+paLAM343awEndqAgNyC+Hzcu+emCcuWacORNyFgJMkOoUYKA+fVGYX008rT045Sqox8tZxBp6r0b/2guP6w+nhSaLWCD5Yvl9t+Nre7oXS9ZjuEP8s72ROy47cimMO4A7y/3sTYz1QOpgtqQG7CoiwGYokpm79fv3areeoPHT62mkVU/PYUi1l29wycNmWRhrRYxdvozmKQtXjcuvjCfj6G7q6u3q9bsrl279/Xn92dXqzDTe3z85Xjs1uXLxOuTQST3e+LD26cfPYyfQXQWcvk9OLC/cNV7P/Dw2IzvEzg7QyvCnO+jb4tSM8fIRdODrY8aDK7VvJ425O9Av4/F17szy4gyw2ysX5urPbjfoDJ/7Pp2pnfwOmsbOvLb6gD9fPsI+UHr99jj6e7t8SzS5cAKtBW8sAArMJtFprrWTbfoBxsQC2sKcm1peeIQKSq8vG89vQkVj7iJAIGO/afeRblsRjhu9ZIEpSrLQZuqDQNKa1UmEzA/cxQmlCWAgnzEDq5kWWk+y0EveEaArMiESk5ltnty23gifvk6njU28MknKlxhBzwAnbiJtO3G5/vhLMpX8tra4hNZSlCj2X0pLH0gWy6anwCfGqxdOGpQZiJdTH8vdn4iX0f1+ExpiS+rHvhUwG/b7LqxAxpawk08/Zi+GsGIc7riqU19Vz78wjl82TnAoLYaNBfZoGUA9YDsi3bglcmqgWmfXSDyZ1GNE7WDAY4vAuqE9iTYUEyrXaJ148oYSTZWzuRyckEvTcLxWnzwzFqZWzr1RjsYCTxMJe2yxPvUTRkITgKE2/MLaJtSVe+eNhUeo1U8gRUX02PDsXnXqjaxI/TPm5mVFY24Kjh80tLzzTDnaybd96e3lMt6h4YUNkCPywt2CICOcx5NMmKFkpIZNrpLOyti8T2VMdlWmks7K1FWf2pTuqs5lxSFNFdysLzrImJuC9bP8coYDaIvtSKXFwn51hdgY6zCjqAxovrZ4HLg84PHxSAPK+s08Plg02Z4YcSllysVKZb82yKFvzoeo5GOUQpv9Su4cLmHJfyxdRXYFmBIBVpw8wAoCrG2qYBYd9TmPHpvtoOmQjScqjjIR55CujKFFoFPLEVoMB1BTX8YNaX6kS/kTTEJ7G3KV1bmf0P/d5HFjbIn5ZqlPyZKQIH+2npDoa++Z23SQBKqfx8btUgoILbySjcvXQLhyGBO+OVN/9QOKiI9fVE9csKJC/XqrQjuupNtLGdjKsjl0Xx7uX4efPruSkogQYw/8YocbdRT7paFf6G7pNwnaExgPxkft0ulyxHPlmcwNVjBxB9pd7tEGoZNhtGNgxx/yjrOFQ3VQKF3I+rCkUiKZriLTJT5bWITwXJE6syMxVCLJx4cDwbAZbCAYziYwgmmDc3xQ+7PqxC0f9wo+GVJQnYNHSlpMlogmPwLeT92xf/sHB1fz9iHgk84TV0CPpfkjZK6EKOwRJfhZg7jMYhION9Xhb4pCdJHI7rJDj/bF2QnIhg1h6lZLH/zauNH65stuBhqBXpC/wb1DhQN9xdKHWhl1i6Mi13RakcR53U792q8lw0TsN6DfT7sD7vKOYj5RVFOariV5EVBC2PMO28JhKRGZ4pPeXW33+XIzHk4iCA6oEeYGNm4Miy/rZrt295ox8dPK2QW0VluYEuFxoaQ5m7hNMTgY71MzScQDUxALHpjVa1/Wb09wLLF1wMSQYv4AgTQadx7W7l+szz42Ht2rj034whRRy9bT04vX668esKEe8i1+UE0Afn2NRLq2mMZQ5Y9KeCMT8LCFblnzpXfCcip+84noamvZEmuXAY3L+4oYiWTnsBrYZPX5D9XHXwNaUTnLNvrW6vyx6o8vRiEZ/6lNHa/fPmYswRcVrZ67jT9WLjxEJxb4dWWyPnsTlcwuPx8FiBQUBgDPPRLPQzj4gtmxYopuh/emUhXMEBvY3Hy0QYqplgTso34tJbcJe8ttyWj5A5iBqt5ON3jknoBDtz6/a1w9wV5gvj4V4ui1eFd0/enKuXnjp5Ot1dlbtdM37G5dJkKm4090Scxw0IfCtRnil5gE6OyI5OaL2uU56Wu3EFXYAkXGDwbWRKwFIDQf7SMHLeg4GK1ULsyLuE9cOZ8tQBl0svv1dWyXOmnew33rffIWFi90n4ljmbhb+/bLUHto5dYFttdgCPJCMpspgLzRHc/wneW9Yyh1XHnJEaQsdwnTt7m220YFeZoZ4ANeVi/cqM5eZ7QJM5cnx6szICzOUGjJ+9wuRrp8c7E++dTt6wH9Not5EHwROmtgNw0crgqb/ts1LlOd+cE4/dw4PoGD+wyNbs7Nx7iF9r8/548OAIpZbD/cXr3PzhseL3XgJ9sxvwufILWhQ/PnPwp/ElOXJIv2WSs39xnK5VceygLCe8RnjjF8FhIoEqOY5UHBkgEhhFcSDKqpLbTz33DGa8ev1xa/MDDAVxt7Qa+ev4DhYa6+CX3ybkt7R0tHSLiKm7sGdYVzPJ7/v12rjt1n+C7ukH0u1+bGatcfCWfNtKKr02drt2GNTXJomd/S2zkva3SGQZ1D72+MAsn/re59jVxYs6+GEUEr43pFpR0AH4GWeXC+C9M8dpLpZ5sXtP+X38zVluace5zTfredjr65+edWJve061yEvbkD/S/JHbZ24iD2vmXnRkj8pTud1HG5H+aNv79+Dd0DRxWBOsuzlWg3k03rB4sgq7Ffllb2LYieVuz5wt2KcfoCkhEKhF6dOm/GOZ9yOW4xJualf5f62JnlFxPGmVO1pTHhznJ5YRH9U00+hK4yRI5OQD48EXSoNcSg8UOEQz8p25D7XzRG+PA0Y44YI65SnAoRVY9aEqVf3quO3wLhAiXi8G/CvFlnM8osZ6bYDagB9EEez13vtcU24fPFH3G8V8ZWvr+Izr7Qpxcau1PPalfGa+fuytEADfQlTGuhL4yF35ey8JpGydKOXer9GugL0hNgHvYMJPuPqB6cy1hl8jvQtEJcOg7bZ8HmH03gX6oslttXC1oWLXeoZs+6wqsUjsTK7TanhbKefEEotwM8q1QOc9Faz2rBL+QV0pJ2ulEsdyA1OX1+eemi6RfWdAq4o4xh1djfIfBeSfiJPv/29tsSQTYTA0eFiFT3kR198XJeDW/Achs3YrV4obtYlJq2AxWNirAjxW3qlvekE0Is5ltzwypVteES+oeEpXy4+6/kZqEHKSX6VwChz54MkmEmniWXhKzixo0xs7kNw4mRcL1VZZDQhVLErCCSSkkdH3vtTqBwoymxsCiABDpwTmWh+HCzrbzFoMdT+HSXVr0948+tm2D4YnDbVE4TVQE/qV92ggpf1nFAMPqakfXdKq4WiA35ng6v/+pVm8B77gO4UNbSxvqbkDc4gApYOhU9YuJEmGLSMZ4o0tH8nxfaFVcdsbysteeqryDNXZhafnPVeHmueuJO7Yd7AgrtvWwB7XrdLAdHtrZYDvJYjXurS0HHkcad+2bo8HElhrPexVHFp+aXgQ2wZ2GPuvCR/m6oPn9i5eJ87dhC7dh0a+3WqfoX37LrYMh9EKpemlsZ+9a487f6s7v4AAP9nXjAcYTgmATCSltd6lxQx80RBrM+SyLkK5rpo0dDyOxR2KNidXoGauHJQW5dyfcNCflRvIAXH4Q7pbeHF22v6QuSj1CLnxKKHbhfD3+8/aOdB6zNLLU7HD0mV2r1x/c4hC93SGlCaREWNJyIgHAhRnYpoaZQfe519fyr9s1/ZGbLtWKoiDlqsVKssrgy6AKFiuFR/PoVNcWp2BhzcCE1xB4xeQJrpyZDVC6N3Nsfg71zKk0mBefGeBnyK9703S3v8YzbtEDsmPh/x4dGJDEFVt7RJTd7KjeUXdv018ilretkWt04g/k5O85KsbY1GJYXJTDT/3mhA/F/5Z7raoQvRFprU8eNpRekXnK6qV1iT+7yELrKsO90OGvr04/RT+P0j7hiTz9eufSl8XrOeDHBWfXHs9WrN8mjxayU7GEO6mevskNaIYZzb4sDOm8MD/d9qEBBAE6Nh5Zf/oh79Kcbyy+nmCc3JhZZ3hEuEkFyf3SHsSHCnlFh0tFyMu1Qh53S4yS5GHTitFuZz4b+szIectvXZkHsBj6xevoMHJ3CPXnTpv/TtEU4II34LGjpXVHypyhNK03iSIb1B4c7DFscml24YFuZiQ7ZKFfIxt62M5kkLvlh/fVr4bbk7Dj8RYTbyJnwh3vihq11XkAyoBrTZCG+9pX2FCsV66Zvs/2mj67U32lrkU6Xgbbkdw6rLurDO6LJe1ARX+bADVGC5cXby4vPJdmrv56AvYbEfvo24IXb4N105nuliX8Ls/x2m909fiEXj3LY4/FQe2h58ZXzvJhCE3/z9IaTd3TU3MnwwwxEd5kPrfrYBEhg9VeLgLLa+NLy0h2o3yqcaQpNJiBOjC9uevq75VeXpGYMXZPSW0YzF2LdF8KhaGpcWdNa8RVwIo5wuul4NgcTwW+9Jg9kPplypmkHI/IcF+tensNex4fjaMxw2CsHsBuwzW28Ns0u0xUMJ3/ypnlEjAecEswWwAKhef2W3MeQTxoALFoXGm7il224McX0hXqKBTaxdHit1B6MVa9M+64YE6SV4ICKVl+8iJCXDjHDsjI2Zly+5jPVsMOB2gJpR9J16rnx+gKt2Hl0nTs3A6QStjP6YCdSbqmKQHbPp0C8epvgD6uJCAdDU0CCjdkT0mIWCEF15nj9/m18WcWDK1hYjtgus4Dg07NWxN5Z1KiZfGhMXRZ8IOnbMNllagubwjgziyGjFu7xuzEykESQUPdmepbE9ZPVc0+MsSWO1AbnHwaUOnMSSdf1l1AFn3phjVw9U3s0jcNA18GXxDOsvTduyZ6c0TIvIqR82ysykEHczf8DUj5+EDLQ6a65kZmQS2zj1eLJ82JMa3VhKw7h0VFLZno3Ynq0DTO3zX5tYwq9HdveysQdIqPP57KBXBId7XyLQpMV6cUlo6lSUtEGxbmgq9ogatdh6Ad859Ptzxe6CPoAnW7G8HQD5eZ8pmyqUaYSeXwp/EiDyil8T6yEXa/E6CEzr2LBllwW+rFadGosWNFyItajrCdshwGWaDlfZP3NYmkHyK5ZnExv26u1prcMxnPsnQQgt8DAVADcBf/DvkTLZZ1j06DpckwBHgX15q/MGC8vKGRggc2zxz3oZ7C9gv1p3QefmVzKwmdmDfjMIJoya8VnxonPjBOfmcgI/GnJYPS7j+N5zcQJvi17xphZwxjZ1mJHPwDCN2RdL2cTA7q2caPzd1iBKYs3DwEK+sWGwVpCmQ51LHf0m1MQwzAj/X9WkyW8IEn278avdhoAJqOe10DCdIMgPLJAqV51wwbdjK7XabJEZg2y0/cYzK9aDW2p3Paznkp+VpHFkr42lCTTzVBW4ARroXIPHtBS08M8yf3atFyYiqpJPITtVfkGbC1Vpbwjq8uUxvXNRQ5DSepHSpaOCulRyG0XaN/jCydLwYBNOKg9QZ5rdhf0sAAYbW+LoBLFeuCmS8ViTsJN74Nfsn8N6yXiWWtG0t3wa231ysWUVW1/MbV3UCuXsynNdzQNQdlCS464I0c65seP/kD9+L8XE7IqhqNxTUy8u7wa9uIJa06w+FowkMo0w9ax+pzZnfpFKwLg5DB0rg0ShdJd89LEjiSJDIw4oumuGUCcD00LAxw/yTUa26Q09Hvn24TGqHIorUs/pe8jY1DpcRke9aoj+B2zW6ftLWcz3blURSaK31E2x4nZbXOiNoOcmMdEJ2oz+Yl5jICipjlSzGmddLTzKHkGya6yZ7XdqWG1kO0Mcmn4O/omXNt84B2DnG++cLC4CN81Uk5izNmcZh7x8bSKp3ZOqyD9pw/zMI6nRZl0WS1oQ6EPIHO/Fk9pZegOJAIThxaMqi2mLvt4jn8QGH+W2tfjCrpRrqxSLF/JsPyHECP4h0dmKrZjF8paBSabNM+oJACN4J8WXRvWQfrUtQIgEe3MXr1CncbzkyD4sDOfeFoaxuG7Zu3Yi5/HTv739bN3Q7UfL9afiYD2+Hq3cL527uTyi3s/j80Kh62PlwAYilqdRzu5G/HU9spBaBPRFlUG9HTzFsXhwts2CaWy3szmIy7LULZR09OeSxF8uurYHPVfrRgMyu7pl0GrCCjALPbJF9Vzz9jahm1bUNsEbcp0NGhpZOrqM5oKjBX1t5XRUVcqKmZ7U0nfWrHHX6bBi1OB+bWGESVY5Rw5umxKiqsmdAXl1GhhUG4DPGUKg+Zqz+VM0OjQNNKSOELWs2g0Ez2cGijhYHsUGk5Uof5HFe6wT5jy/jYaRX/bBlWt9KNXigOsU97T39YLI4ZmGSZaON75khy12P2lUHciXrjxfoIb79+gqq7Bb9xIqcrhlJZGMqegh3eA0hPv77V9cjciI+sdiguAaxzxfnLnc5S3GqR4HG4cfcvCQaW/F2o6Lb/XFZ/CZTRPivcB2uZky/zr7SqCbJz/x60qIog9aXFZGMSwBbMLOP6IjQmzhOlsoQTnyS+UpWHnDGX7s82fW7rb8PMvDtFLtFnBMCh5DbiSsIvqD2UDibkJnEw0spGRoSysv+RABeDBZ4XKkgFNHIiNPWUnTAH8pl6IGzFYYtG2SBALWcpmtGKhGYORyLFwGnn5sw8oAEImniM8iDsN+OnEAxv4ZDKBg0UAGWCghcAERU3vL2R37NJnsV/C7ANaWwa+/YCmR7oCMlDXJXo4nd+l2gt8XEp+gFrZSMPSujMPMg72aXnNMgs8/Pku1Rqd6XBYL+4pDmnlHXF0twVg+m2FCLiC/iEEhBy6cqYBed6jC+JGJJ1UsZ89hXwv1C0oRDIA6gZSMUa3sukkfGOSWJMhZkex3Oe7Nm4s5J19sqKffL5LeBF21BM/TPeubwHmoUpBK3948KM9KnXZvFVVtqayg6GKfiSnqW+nshW8+oqlc9pwJ/5pHirHSzH805mBj3dLw52oftCnITcfa9/UBglFkJLSueJQ85FYfEAvdpbiqRSwJM2A+dgmyH97G5ym1KTjNT4IOVG9T8WZ60knIWEkm8SH6a/uKNE4fP3hT/HUe8AqsKnV4Wxl3yZUrvdbIZtgiQAbF5CDzfHheTi5XSVAXR2xsAPSx/Hs5o/gXMk6wchkhNEgy3wHQBdF0cPJ7gatJAKaSTRoJxHUEBzmansT/Av/dwNruV1VQlsrpXjBnOVkMVcsx9CQHstuUzd3KX9Ip5Px/xVXYmbaJkrT2rZ0KIj1RHKT1qGgMX1nGhjJ5kr2P7TYFppc1KKgSk3K1lZsZpsiTSe3JgZ0vQgLEa8W3uYfb4eSuXilor6N12zIqCR0SDOvV9C85W2kG4NZbUgk489CXn1badIqSVw3TYotJx1PmlnpJGWJYYp1GOsoDYc2Q1etjv8JfiWKZWDem01coL1XEkbHv/+QbtO2pDbR0oWcbJIMPMzWAaU4Vh7ONsVSI8VHga2tsJ+2AdLs+8rZtGhjCyB882Zzu4itUr3y0Dj5YmVi1pgSioS172dqixd/HjsmIHt8kNkotg4DipfMWzAdbT0DpLrNbZ2+VznIh5j1k/ZLR//iKcCJLE7utRsWF37iIy5H3Wuo02xvyeHPu1HlxsJF7rcSLgAQk5LBXOBZaHWleRCvhaKH+9ZUuC+Lthh0EgzmIvC/S5oznTtgJ4QK59XXaKU2dw1fTCZna3MXTFcQ03zy9AGcPiccrL1V/RNqCF2/FVp+dQrkoOrMZeP1OXYPUH16AtjGlcnToaaOzQ4r/1DTu/jz3HEQC2tLZ6vzD+jtMMwQ2zcTyJsh4+pk/eZNfqPCPlKPag+eGuN3ndCEEsR/X//mWQh7D/349pkx9R32Y/Yc8q4kpKFCBDZ1cvnVcWPuVvWn8Tqqd363vPBN9eLZ6uJM7Zvr9Z+eAE/Laj/EIFqPLzIynd3Qjrx8I6kqpkN2arsj3a2BkKDtwLJkNSNqKxwUIrBs2BEMIhgk3aPwVXShoqaKSeeaQOlM+YMgl3nsKwwIaodJ91Ft68xula/Ondmmpkih0pPtbWHFlbD3xWtHemclyV3HtrjczkFYB+gUUAM2IayATJYqDuFp7KkYPCbINcdiQ3GxpBUYw9lCVj8YT0SBZAtk26p3Z/JwyHmxD+ktNEsfxgupRLHY75yBhkXF4HGUwPXvzAHvV9C7j+xOhRUnOiMjDotLx+tAnmYkWdZg3wsQYQVIMUxCHkmNE5TQSEVmK7geZbfQOUg01gSB9AAg5FviJbyy29GXzaXCVFhofujDalsURMM2KpRKuWZNLw4k+yooOyhRSwAiaRaOA8zEqy35KdYMILQdlsOwKjN62nqhd1mA/W+d0JpP+l9R+BgpwQCyg1oMGU3kMwP7hBa2Pj3iO1lVzWOn+BE0ddDqpjNF9HbjRss621XC1u1mfTiytb1jTYX/2qwfwcKiV8l4Ianl8Ok5greYGg7nfb5hgKXhtMwNGjQATvY3HLHLxBfgePeSuzriBDYmbgDIjtPjTYPlPVjgW/hEcRhWuFjTrv4DUYTa3gE02v9UJVFMHXEs0zxklOGXVj6gD6SyRV63UbHngbVnW8OosJmN4ppx0mIQD/AN6s/aEQwfgN4ha8eWVia/Gq3PPpZRAkxBR9pm4pHWunLpS4y0vHL2UfX8pLesadNIZasnxoyFqVGMcH315mj1ysvqrSfeKmSPSeXrt8drS1dHjan5lavfjcKnT+F4Flg6Af78pdqZ46O1L16s3H04apx64C2eBNIkYJN6x2j97FXj8mufgmzqLPlpRqHpy3WgYpqO2yKtwuolkxFxnG1AxZIyzIu+I15OhQMJHeovATxzlRBs9hKKxwQrYPfFddVvrWEGsygb8NNhiJzXKrioVMzwOdVaIB9vB6zTzO5ek+uKfd/8LjSx1ZlGp5243dFUkYdnn4unwmYOI78juqlrkSRwPtkCDpC6WVGBqfPpHxFmxCeQ94GC+fSbt3wP+TkRz9Pqzfu+IA+S1YcCwtQIalP4FYhibqdjL+Wj/tB0DPBh7qyUliymtH/Zv3tHMV8qFvC88a+VplrAg4qQWkjGJD5EuI0kIsTGIlo3Pn3xyg41rCcto5YeWnHsG0ba/DoKtHpLRCS0D1zQPshW+hoC8xSwYG13wfrfxQSGmw6C5Mq24Bx0wTmIoTwbdspbwoL2vgva+wMFvIhrCM+vjAXxExfET4pH4pnGHfQpwqsZJ3R0FCeC/m6nvwfp7/v09xOxx1KavhcIPr7x+e6WFHvdUnyu8VOREVGbr7A3bEi1IGMYkfYdfXo+h2tO3lPJvkHrlIl/LJW8Q7ZVd6g33HOocuhA7ztdkUM9h1rtOa2ZbNTm5B3PLdNmFERP8XyGqa7IYFt7Pt3W27TNHRmMNkdehbpogwJDbGWDBw5mc6jyTrjnU5BoRjGqWKQVtpijLBsQBJTtfEvem+Ddgf2axKJA5lWJjpcethNTz3fpaMwSg9asC5Jkmu5GCh7CkM53pbG4GBcr8r69zbpjMJUTcVkETYDch2782zJ+B/QPOVCKbxbXr/9GKE1Dx1dD3VC+a8iOOoFwf9wdjIz4os6iFm7c2XMcyJP6Y2sci46AbIOxenhUONvDDR7QPzv1cffQmfer+phiUKv18pOAXtpImruTjqxf1cdBgrRaF7cHbRJxxLj7J5N/hw1ScmwQAzjc6bEg+uSkZeGuGFtkj6JB9PSPo2zwEQmqnV87JRRdiyf71XAp31XybqF//melSdIxB2GinHy+K+/KWe/2jgPGV9ve2EO//Ww/mmiS+WpBHGqCHVz3sRhNcVAZAacnhSFk6GSUwfneWiNn6suH/v/DY4p7KO8FDyuAHwDBJfhmxyojlafT5Bf/yIhNDLK8j4dG5K1TTH5FLdEnZn1GUWSKSbnpaOf/BQHQeEA39gUA';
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
ver: 71, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy,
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
if (old && old.getAttribute('data-v') === '7000') return;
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7000');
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
return bk||'红玫瑰与白荆棘_世界书_V7.0.0完整版';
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7000')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7000');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
  var CUR_VER='7.0.1';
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