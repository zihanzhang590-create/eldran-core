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
var _ELD_HB_GZ='H4sIAJtNLmsC/+y9aXNbyZEo+r1/BdwvxqJeyyJFkdTSo5mxPb73dTx7fMOemRs3+nYwQBKUeMVFl6RaLffpF1wEkiAJcCcIAlzAfREBLiCxEAQi+qfYqLN86vkJL7OyTp06BxTV7m5fjyM6om3xHNSpysrMyq2ysj739/p+8/P/1vyrX//z737+L83//qD5l7/9zW8++VffE9+te3VN7Q1Nj+r97QH/w8aGR/X37rc+vN/2qK6urrWlJdBU1xSor3vQUn/r4w8+F9385pPf/e63v/s9fP3pB7ee9fe/6HtcW9sf6Ovv6H7a2n73f/W1BTo7Pu+92x3or336rPYPHc/83X+A/z1tfFT3s9begL8/UBvobOv1d//M39cX6O/7WcM/3fJ9dD2IH/lu1Xb5X/SJL5pf9fR2tjXDm+bPH9x9FWh5ceuOA0S7v6+/8/VfE4LWtu6/5vC9/ld3n3b0P3vZ8rIv0Nva090f6O6/29rT9a2AqP1hgPgzWaHrZV9H6886O7qf9/1T66PWtra2+w/uP2qoe9DQEGh5ALxZ19BY14aPDfUPWx/WtfkDLTbkHI6fARx3X3Q/RRiot+t//uAzh4d//dtfNv/i57//1ffj4u8EemdPq7+/o6e7r/a7su4POOy35tcfcMw/k0mVkYEHO7rVXr0k/fmvP/k5kvTLDz8PdDe3dPpbn/e9An7tDQTaP3zMX/Y987f1vGr2d3YGXn94h7/6X4HOztfN/v6ezk670cvu5/BP78uO7j5o1Pf8dfMzf2cP/PqsB5q2+l+It88DgRfwtrWz52UbPdD73o72fniP/zR3+p8H8HXA3+z/w8veALzn/za/6Ontt3/obn3W0wu/9HV0fh7oFY/0W39HW+BVR3cb/Cr/pF+6enq64S3+86yn57l429fv723xv8bO6K9mRNuHX7lR9ftfofyvaX/Z3YrIrPHf/hJ/7nry5Vcft/f01uBDx5O6jzv+3n+3M9D9tP/Zxx0ffXS761P/px2fffbk3se9gf6Xvd2+ro+/ul3z6Yf+rpZAL8yoD2bk+9Df96y552W//dgCCG7uCiDi+SPIDn9n67NA1+vmvhcdgBH7JUcLaCLxGbzin/YD/VwvPu/o7PQ/le9ae+Azfze8td+0+V91N7/o9P/BL9/0Pm2GeTkftfs7enH8Xljw8l0vQAzEa5Wtngb8vc2vngUCsuunPZ1tfa3+zkDzs/+tvoNG/v7mju5u+RLI2Nbcj68DvcrL1339Pd0BIErv84CcJ7QCFn/a/KwHFoV8Ce1eNz9FXu19bb/s6P7fLzv6OpBo8lVvD2fs1ued8tvn3R1Pn/U3+3sD3RIHnR3AvF09fX32i66OXkBjc3/PKwdCeNfb09us4KDH/7wZ+A5WgETCi47uQCvOAifpd4Dr9be0dAAWnnb29Mh3PS0vO5ufvuzobHNevfZ3Ajgtvcq3ff7O/uYXfqCiMjW5XDm7yLfd8K6lN/BKwQsye1WX+K4PVlP/yy75jta2G/2fB2DZwVLt6aF2OLVXwIYBjqo2kERdzf6W14Q5UBLN3S9aSb5w0eJ92Q+rt1t929oLVPd3qq+QRWktO+8CIHyAC+B1QH3NWQ6m4n3HWU59iYwA1FJfoXB40fE00OOCB1go0I9LSX1Jsqelt6PtqWv4V886+gPAAFXvOv3XvBPEAw541dzeiZzV/LmQtr4Pn/l7X4D87Oxo50h71tMvViCuT3zDWZSW5tNOfxuHo6sDBmgLuDrCaXUSh3cKzLx42fsCViVv7TTs7enn1HwGIoNTrw++UoVTX2dHVwBEOkydA855S/AxSPtOklmCa/oDXS9ojdFyd5D1qqe7DSBsARZqU1rRW1BYzwJgknSq73pA9Haob6DBU5DkYpmJl0hnuT7FOz5xKSnES2SQvmcdqIFg7cKQ3a+REh+STGvr6UIlREM0dwdw7vaTIAfNnNDyIahn0SvXab0BlLIve9WvOvpRgRLT8EHgSQhhGhS5Ef52KUdFf/pB2Hd2gHAi/SD640zEJSQ8CFkkNCgtUvgDBRLgBDtXNKKqBt1a1K1uVaV4RyguWnEf2pwOa72FmwfPYD042oa40+atD3Hcrg7UTwRLe2+g7xlXDaSJW15KSfBhK5DxRYeYVF+/+BNhafejcqTnlo7e1mfA/r1diHOUmziMv7cVRdqHrWAnAdJQr3HQW5/hckcDBVr42zgqVYujtbejqw8o1RYAO8ueevMrvuqRor09rc+bab0KNKAIRjC4ZCdl+SHZ+qSCASZYsbbo/LAN/gCJDRIvYD+BiiXe4gsBKA1mLf7Y/6qDlusLfx83qboBRgeVaDP1+fvFX+18CfA/babDv2EN9Xb5O4WZI2Ynnl71BlptA4gsOWEi4ScdtsHU3vOU5DV/auntgTVdbWs96+h7EbDf9Pk7OtGauvMhLAhYoigO+J+tvX4+Iv7dF+ALlP8N4ozAwgdbEvAHjhLENSoSZ4G2PeU6WbAAPPV1vuxotf9+2S1MJHziywqo3yt+BHoKrUS2EZ8QSNQASkTSdnwlNJOoVxvJadM7FGNkvKhqF1ZuN2cCR2lLcjsmjiLd6C2qem4dkUHhf9rR2uwHDuUaXLzrwP/rlhDgokNXAJDaL175X3LLtJkEojR0+IpysMwHfMUN+54XNqQv+/rRNrdHa4Ml1G5bf2S/wCJFeWGLJXwX6GwHFuslycPtnpa+DlhV3e63XT2d4LDYUKHua/Gj/fWK+B5ffN7Rh9IdVgrnPHxFz4Bgzif4hktCRGC/8qKNryD7DQiUALy1+0AT1pbV9rOAn4PBV5yNVHyDKFFgILq09nIDUDToeAHs1tPzQn0B3PBUuEY2gbs5cfFNWw8wirCs+QtJJtJH/F0PrB+/6w0oc+D5jr5OP5fV3Mki1gSToIVDjO+Ath1/gM6ExnuXx8YBIrlsN1I9ts9uO77O7//tF82/+PU/k1cotc/jT7/8sAM9qmsYu6MV3v/H2swM/I3uFUtsmqWQsTzKUocoFF624MuRIFuLmNtldnbs+zrrUxtVchFzPmsujrJS0hw/YfGjb4pjleK4GYmYmRV9IlRrRk7gn2+KoQ+/uqMAUr2cOCx/jB/YoGztwkBsfaiSO9JXNzzQVHIJBxo9HWbpFT1VBmiM2JURK7HpMWNnkE0WABozVDIjIZabrBSWa9n2tjl1Cs/4YJ7HYVb0UA2gs7IJsuX5b3JTNnDhqUpxWR+4NK5OJWSV3ARAxrYWreEjDtnIrBXbNweCamt9ac2ILwHEAC4Ap+f2zdmhqsG9ckTQaT4lxreO5lm6yI52rNiGMv6RoNMUxwyn0IXaFPAD45snSfEyOQ8gGJkNQAniwzg5A1IB3djx/DUgKWJMwHO4aONj+6xyOcKCb62dEQ88QCkr9kbfLnKQgDprZ5XcHDtZVb9BMCJxfb1YyV0ZoXwtC04A31wHhkd4CkDmEgIQPbZnJU7Z9oxR2NFDA9W0MSJpBITamaMH+puybA1QsFRIzwzWVq722U6qanCPmBZ8sejwhRWZskZn9IkwCy+ayUk5PLw0dreApa3BOc4auRUWvyICsYUR4g74AAhEXRj7eSt5QR2xRMENxjWqQSyeOQWUuUF9cwlI7KycxKYxeKjn0iwcZUdbxtagA4psrZ9nWWbRGg2zsRlj4gRREk4aU+OslMXVDCxiLpTYXrB6vSiKSVAlfCxgMSNzViJhzY4ZhTI7mXAgyuX0pW0zugXsieskm+VMMnhuXEXZ3jD8Z24OGsUVYz7B5gbhS1wx60VYNFXDu5W/vV7mJTIurLlhPRpkhagcnZiRZbfZyriZjPKhI3GQXCh69i+M5TeVXIidDEEjPbFHHxOjQptaAAJYhAuUSAgEoFeGVOk9IlFiT4AkBRWK0/NpVngDwtOBLbIPrGHsDlYKu0LKWcNXIPuAf5GLi0vqZ0glLpTZerLW2J2BtQOrqHrtKJGiKhTBitDjOyxfRnZ7l0izVmatOSDkGqxnErZmeAQZByT18BQK28ihNTqpL6ZrcXmBKDqe5yhaKF2nBDyRIBumqW1HHcGs9cUrYzGqSjpFNyQqpV1bsnB06gsz+nkEWiM0ioCvRTKBHkhVg+EKM12zqlkqaUVTrHBk7V+qQoWQBSMIGFhxyDhMy9aANhbP0DcIzOIo6slrxneH2WwszNqrRxUeJCY89AEs4DSvMghEJTeK61n5Bgj1LnnjhsMdR7PhiCcVTABB5i704rx+tOPmEyHqbUzwdtbBDNs8ZPEN+QHnkBvsARlBtAePHDkjo/DKl5D2oV334BmQWvrQWxBcYnBvU9dQnoic1CHL9sokNMHH8VIlv1Ot0tzSqqo14nsrwVIZ/TRmlWIeOeUOydmDL5w5SNZPQ7jClqMsNyRH1iOz+nEGqAnCW0+dKzJhPl3JDbDEMfCCdTmD37hkkDdQZ4+4uGWz1+WMWMTZpLFV9AgiNh22onvseBBGwEElF7vEVtWITszsmvUkBO/WPsufvWc4kB1sagvkCcy0UkwbY+f0W/WIavBPYnVcwWpijF2dwNBW7oodTxlHM++e43ncmD4TtObTtIZyLBWsHlSJLUqOnbbxuhIDnWO83dEBX8dTMNF3D5guwJqgofTCgbEw/y68KnFYe8DJcYeQoNNJgb8PrYpOr5QQrfjZac4e9jM7JONyHjw+t63lCzaGF4+MtbgVnFVXDGry3DCoAURneZhLqKtNFjxHW3Q4qI9vW/ERfWGTPkNFllxFI3TqlO0lQGYfgpIFaGv1jSDQpBb7Ch4b0wfVys3l+Aqmm1WYbi1VKRSs+UtrYB0UvmOaAdaGQkL/o3JLXoJFrK9GxQdgd0yuW3MFspThfS04FDAfsAGqYFCdcYGd6Ipiks2PWbPbbDIm1mkVCGw6AlKF1rJeuNAzq7TOnbWNUiGbJTPIimdrjcsMOVlct+2O1Boza4CgKktEca9tJbug4Gbw2NqMgDVszJ+w9N47rRBJTNJ5bHIRbRHlYzSoTy+tDSSkFb/gsnHL2ItUweP2z6s0HreBrf0iLCBQV6rG84JkZves2EilMGktXVBT0GxsKovsBWJ6MwgvraW1agPa2UR6h/G8mmXbGWv5QlU1IHxhHeln24Jf9LMFwoAZOpWtkYmDE2z8DNYXmkHAyNWcom4UXeNgSkyT76gooEvkk8morWjdPiaqoUgQnfLdkDUyS84mKl202RPXKV3PDp1Nit2Cwxogq8G00qNT+sqQmdl1cS5ftei12CxsRbkVgtPe2hefLc3hZ1v4JeJm6orNLtTqmbjt+X6mxLavEzgyfifwNOcIHGt+2SNw9KsUsKPwck5zxvog2+IgUWtQonpoQkobWEaIm+S8DYh7F/qvDIy6J+CBRQli2nogZEOS3IZRPM4Omm2FAz2XrABbHc2DIY9uzcQJNAZ1Q4bjETgXaGTERtBw3C9T8ARcPiserDWGUX9WLWRP/M8WLseO4wXDsqNp1Nw3uzg0vviAo0t8BgsYzB7b0TG4RQc4AyH+Dl/HEw+8xk1HBzvKSkic98gXFSrAnnX5Bj4mkEApWCsYUzGvdqz9ty5z+vp9xipSYb/JbTJs9NMz8zgLHtw7tTYsGZDt3tbIKOruhItRquO63pCfcZkG08iITLACyg5VKenxBAaKMMp3qafKHITjHNq222fwA3yjrwzDZ+T3GfNLXGVnVqylsp44R7crt1IL+hwMxutMfm/g3bYncjYfg667OkFKX44rrh9a1jA0OobUID4CgoUDt7QGU1E/w2BkbsW6jN8wvtxvl7LvwAWAMVREkismg3dcls2gTpwGxXDl+oaHFjiBXFtELgp5w/M2i8Ts2MlEGE3Xoy2VM8zkgBUvsdwOLhTyeqAduuMUjJ3bhjVB35D0B1GLOvuaGIU7lC5G3xl1uAMGwkltJWBQFQbvSiHWkJCpX9LiRb+ImzLQxjhYdMC4bjdb2gR2ZM/IHGLH+Utge4dJj4LAiKBjWGTNmF8Dw4OPgP6XvhSDxvrGjn6yJSJHG0EMdAJPIjbGY+y46MKGK/VB0mHSpsPmEHRmlrN6zuEEFSg9e8JOsI11NIrRicQxKrv8lTE7bMtzZX/RxQOu7Rh74LLNheszbGSdL9AjxQ5YNBYmje1V+JUakPl6waYuaC1XLmNsYxhByE0idwJXeKJ2VXkFVbyHjBcMGdtHbCWO4Z75NTZzpZ+FjERRjSrim8Wo/maMjQ6gTQhvKOIxHgOR5V167qQEqTHytqM/ldcH0+j0rUbZ3J4ab7EOl4DOYPwYxSWBldSRvl20lk6Ngq2tps9sS+czdS/fhW/3vpYdCbOjTsbIPAZxU2W27lg65vmW8eaYqADiEIQieYpbaKiWYvraCVpB8QO2tmaALJw5RgtoClkApeFiGrS6HYcKYSwM2RCMd7a1zMb27XX5mbLfLwGu2nbz6liKZRvz2ffrWIzIbQyz4oA+MQdrlL6EVUMeudoFAl7YMeaPb4gnelLBqhxCRA30sR/1WEUsPMiOohQ9IyM2YWZyenQf5Cmy2fhbc3PeSIB2KbO9JXQFt7eBqNXaVeYAXRerQht+P3ktWqrc4fF1cKaAStTaLOWBpd4VaHCSmap4F/G5GTFKV8CXxmTkJpcfFgayKnf5RVOuJ2R6iIv+7i3VKhWeOcQANIVH3hNH5hFkM5gHMOgzPZZhK0nxMdjoNvXNmaQ5jX/rY0tg3QCpbrC2PFlaVRCSwYVcBl5q8C0OdZOdw0P8sDQQQ9Qa7NGNkeoxXUlkkv9GXeJLjy2jmfeesBbfJDTTBbI5gWEr+SSpE04XJ8nHRRf3PrYYfzqkxCzfHIN0gMmKGbyTLiDUCmXcJAGuHVsyFraNwm719xTo/zoL7yi4Sltp19JDSVGTan1QicBNpPR4DPCDnd/AqLgVt1ACDwBARNlBYT/6hjtMMpPKhRl1A9+LF5gmzIsCtvr6IstuvNuoWB2EcUGu4s4Rt3UquQFw9eljRE12g+wKY/jIGDwHVUQGsZK4VQWX29KSYIEwB4vX2F0yDtYI6e+Woy5tEIHW5ptxfFyLCCh5QMLVlzta5aToVukfmkx1pIo2d43BQ3Zyou9e2ZZncAKHB7PL/gAAquRGjXIRcQumsxzYm4IoPKPYnhJ3GEL9Dh+6rCxlerjxPhmlsffgB1CW8AG5+8Cj+nlGP1kn3Q9sA1pOOtZqnpqLJK7MDK9XvbTGciNsKsvKh+ZY/p0Ewd0G8KfzJRZe0JNBEfrh3wAw9+rhXzaz9HW2HngbMGgMpa7xGJ18EA8UxnpGPz9AKMBZ/FZQTE06UPBvAIr7dTYUTW4oPnMnxv/QuAGSYXT3r4kYAcKfixVPVp/bhnPlc0tVnHIWszExjZZ5YhhMRMX2GAak6acxPccTAcBNQWchMmmkksbyG/wBAN0ehS/B3MQvERDK9XSNrybiXxNuhkXMysMYA1vH0BcsE2MopERjBvH9epI0MQdEjU9z9wGgMHeHaHyR9OiCwJ0F7t1fxkSPUgiGruR3WGHOGXoJBGnSLB+A0enE5Kk1yCuwU1Ggxd6AX2XNHeHeRfAtRiA5PUQWpgsM9diAjYiYsu8CPV/tgbAwr1LCIZZcsjuDUcB0Ae1jaQ1SboqeKOgbx/QZhlhmc/rJFXLKyiphRGTUukDxnLSocuiN6RB4Y8I5BxyryRF8k5pMdH09Z29V5IbZ1T59Rh9gXDm3jzISLJTUVrXalenv0oONuEaHT7+FLbI4ijtQFOnhw71rQ8jJl5fe25qN+XgC/Rjig5uHlDlAQr0f7eiJtLIZJNKRXch2nSOQqD6XGVIRPRFGVzBVdgh+mSFXFGxIB8kYBNs4MoD5h68wYn2ZMy5Hrfkd4YFxajtZzW6Cq6dopP23YdsZ2wvWVkrPzYNUsTbXzKQTDjXnl825FZABTkiWZJS+GDOmRyp5jC8ZpQh8Zi2U8UsupWWWbvVClEcvqiIHGJZKC1SA/a0iBH6yYntozBSOxDI09vPCgadkrVIIk8W4TmXJVTYxq18EZTzBncPt0hzu0ww2UFthxwJEp9HOQLlxd1LJosCm22fuvV/bbRGnntyBaudMU1XGCZt+C4Y55uWsz3h8fBRMWymAzjg5w1DA3gmFOghH23rikD7GlMOjBRKXntQS93kiyRtp6arNmmCGRi5xZavxxciankAvTl/HfRRrYEpfishmfK3E4/p8yZjeNqYGMMg1NwxQQF+e4KL7hI9cH0P25E/3jfg0xuCTk/B9RYntwCPfjZ03s2k2tcl583Kbogr0mR7eYFOLNCwqraNR880yduECwX18TGrIpK0h4fPolrk7ixG0xJ4rL6uYhveIh/gCGJtsI0YNjNIWcuXQW5g0Yv9qh9uXthfgPkni1dbypJXEhb1xzdKz1kIC1iMbOWY8rGEHuUANZ+Ana2UDUwXg15UkZ4Hwhp6O64k1DLgE582LDPymL2yC2cxGsqww7qGF6wiVZIULxR05wd7RVuf7Ckqy6TFupofH0Sbfz+iDsyCNoY1xwGOu8I8ZnWLgJuczlcsrgsYKlt3DqyftpHAo2XMHwMF+Bgfn5EzfSBvzzvRZKYVKBuBKFOknPuZuWN8K67ELM5JHxIHLyD/27C+6DqdJ2q/b3J+OG8sphJcT1TNfa7CMHvPWG27mR5ZFa5AJuSWaI0uMWMkL+NscC3P6V51lcu9CqKfqJArObBRk9/T9JAb0ysNWfAR9CWUfAg22fMbYL6A5JVuOBCnknAFE6CFwnE9BRKKdsFrQoxPmxDwgzI0R5UCghKAoQ0WYVSByQifmVR5E5IKo5A0AFdjzatRajnHU7Cwap6XKVQSgs0ZHEfC3IX1sCr93jV19hFCCcOxEeTHhc6WkrybY0J5xmlIXJEU7oYFxmBZtjqegAc4Y1vD8HJse15PbXFqPHhhvLsz0qjG/Bg5xlWB0nwWVRsquLRWmt0BbmoPLwpl2ct2uwCWklygDMpeVqzkUIROrAAGXPZ+5z8xIDrjueJycvx0rNMO7LBjCDhXH0ygnjfK6DPtaBZ48q2+mAPPQFKfH4/5gt8JnuDlYXgdk1IJYNhfG3cHuqoN1Mihi62krXrKWp618WQWBx9fztNfj+L7YaHMeLehCAe2z5UXMAaO42XgWWKXWmLmA/6R7px4BcpaGevRSUmLA5ojjnJFYtw5y1sGeGZ7lWjHCRrZZIQFvVCuiUkgiKuJXrLDDNz92WfYQUARuvMhqzl8ZhRO51+46nyShcZ1XtKE5kEISd0pzlcIMD8FgjBMYEg0XJXjD5sb0NO7GUHSGUOLsT4rzUnJAz3FFOaTtwZjBaZgoSV4cchC1XwVEUOxcGXKb5YZhSeJKOCkYE0WgCMAEn5jT23b0znV+SI7vPg1ZvRJieeBIa3atkj+jZByHKU5D+mlS+ExgmIBdxze2OHdOrOkDgwwPGZyw3RFgTf20iNF0EC2JBHtTtsngPXMi4ao6emJL77grERNtRzsRF88WrGxWJe9estO4kyuCcmwhIZoWEjxs5vSCbDI2CkBXciuYgl8BvwesdM/mzXWnYKr317FTUOggrTMTGBSqyocn0JTM2alJKzYiPtiOsrF9/CZRQAtsdAa+xLU9t8N2Ut60q+ojON7MUZwzmFODo2hFADBHkyy0q2YTm+Vp/fSsUtjST0ZFUI3vtE+AeqnkxuUHuIWYnsfUx3CyCgb3MR1butkbAzQE5lYsDSK5eMeYRbAzckPMJEOfAXIwC522aHYHraEcMjvHlZnZ1dfH3JB4zhDZqZBpdx4aWN3HGZbNetJMJWFYmIJ8wW0MjwC/X6WgKYBPeWiU8sO29q18EHd9eShHYqeW7SX4hlc1rTyFKhxynTpZjNQtDIfpjGdoeynwJQAyI/IG84lP96kNl8gSmqmseT4JACF/T49hhhaRfuRMX4yK9Kx3gqfWx3COudgiAf3DxJgxNW7MLBuRNAztMBFHGWkxaqCfB/V8iS88cvzBWAE3kAtF4dtFL+VGsVE8AI9f6gt5erXa0cTXmNeheFSS1S/fWHMJyvoyd4fgj0phQbVmKEMCPCp4b+2X7VD2xDTScPICnCr9NIbx48ICskd43Sgu0RYmnQ1S9lWdE7UuEPHNOyPbxjB0dWbNX2IQm28po5rYHEStAfRUADUKG+jqTKTY6ixHIf9Sz77FAOEWP3swkbLyh9Z+mgWvBFWT83iIaCJUC5NQkKmc93VjE120Fn//s75r/DOK/FizMTa5iB4Xty7JB8PH2KwqaYUzCO/PQvoK91LNcMgMp/XpOXx7jvoLmAdkHDzCutc3l9FUKO8oe9XKSWS3C43v+z1aamfIMZ4BAebQBLcJJlhuhBaoNxFtNY0NTmPsLCmobq5E9EgW3loHx+xkgE9vAnQrS4+weIlWCYUJCcKvPv7ArqDi6+j7dU/rJ11Pf9tdc/vLD/p7X/OCKp8/6e958d87uu9i2ZrO3/f3YIT27tNA/yf9ga6aWwEMGoGkbOu+dfvjjvaaz588eXKr7tZtUV2l3d/ZF/j4q1Z/f+uzmsDtL7/6QPzQ3/sy8PEHX6klXep/gIpG7opQ9f/UVN/U9Kix7WFLe12grqmp5WFDW+BRU11L4MH9R00P/I1tj/ztTf5A2w9Q1egHHvo7VuL63uN+rxJc9bXfZXS1CtK/fPJf/59/rf+hq/v8bR3/fueZd/VgfPWZcO+p8W91UP76M+LXHZ//VkfO1SQc9RTzv//qX5SiffX+hrZGf2v9/UBrW9P9xgf1/rpHLXX3Gh801LcFGvxN7Q3tDwKPGhqVon3//uBendJDa1vbg7r77Y0PA21trfcCbQ2tTfUP25r8LU2N9a0tgfrWR/cftdYF/N4e1LppNZ5+73Z0twW++G17za3m5lu3fSDIfHW3ff/o+/Qz3+O/QKlAdUZYn+6HlkB/7kjfu/TftxvmByrxd8Ngqjjhzf755//jhxYor5oJMKwvglU5YK32878xd+UPvJIJNAHawW/ihH+VkVxtmoJLyzM3W3tfv+inZyqf09VCT9zZ9fPgO6xqetca6ESGREfF/5KgoII6orF7YXuMzSrrrsqGqrZWZDU5pVSca7PbXcaNCjNg0Q/ulrueO/pBqnokBVKMa4G/DZr9TSJbYvu///Z3v/5npSJqjVtY/58WiY6WkBU7Kb3W39/p72vuAaR83hF49RcpnPqdB//+gvO7jvxDydI/a3yXeIUv/zMzj1jZWOn1/xjP3DTmX4RVbhrwL8ghVcN6GaPa1vpPwhp/QUvr2wz0QzPBX9bOeudY15H7B9bYf9sVnNTYRsMPHtto+Cd/UxM4TnUN9fVt9U33HjUF6vyNLU119fC/9rZ7D/0tre33HjW0tPwF+P17Dv2dV8D3HPd7ronvMrqnwnPDX8IZ+bF28Y+1i3+sXfxj7eIfaxf/1WsXq5EMHsRo+FHY/yjs/yaE/fcQ6x4J/qOM/k8po98vjb+X9P2ryVkwq+//4O7V/X9qbPW3tz56eK+ppclf/6DuYWNj08MH/of1bY2NLe3+h/cD/saH9Q/qG39w9+p7D/0d3avvPe73cq/u136X0T3u1f2/hHulVJ33ecrO+1x1531qukeVJXD/PwdcQh6pxQd81xT98VUfUfdVlT/1VZ+X9nkqk/m8B4d9nhO7Pk9lH191KTFf1alJn+cMYxWyf7S6frS6frS6frS6frS6ftibeX7UOcq5eeUuIPuuG+VmH/fdP+oVQc7FQc69N85dOPKWIPscuuv2H9cdPd/q8iD1KiP3ZUfui5CuvW1HuWjoL3spk+uSJdcdSj/gBUff/06jd95lpN5bdMONQ9dcG6TeEHTtFULf5dqg73VR0I/Zkn+FbMm/9ftqlDTy3/hf/AvqkX/t6ArU9P++v/f2lx90tNf0v34R6Gn3iXTyZszG+qRPNsS8cbsPmT7+jrbUKZn8fU/gb1DV/J2m3bp1+07Xk767XTzjvLbmf7Z9ee9O/Ve3/2ff//3p42+Ky5/BH/Cu/qta+B6A6iK/4NmTF6DjAp9099d0fXrvszv36m7bHkDNs394cu+Rpj37+6bbH8v89VqsDLiV0Fh4jP9zNM3/2UrosWWNDthoWMsF/0lgk9q7KNJq+m5j1rtE1jM/Jt3ziX3S9bSmu+2TNkLWT/ifrix6fF2dyCq8l5/+tDp57lPs47Pbrox7nGxrR9sT142z1FDT8J+P7Rn+5Ccub+pT+OozF+xPA/10YODfejv7OOh3XoGK5pNRJqFpP1FPFtjgfCo895ZP2r54ch1v/ALQ9cu2bvwZWKP7JaqBWz/96fVN/uFJ3bt++nvXfckCXbf/8frGj+sIqp5e0FNPPkXgPpP+Ygs6jC0d13YI78F9/BIm3dLxkydP8MPbvJO7L172PYOXyDu855f9T3Du35KYIp4hSMmxKpF8A82/tGHufgAwdz/4e4JFwNr9AGAFQAi2ajA+5a0/7X7w2WcfYX8f3Wrm7hbl+eBM7O7bsPs2T/dt3677Nqd7u2Ob9+Bj+3DIe5gVuUy5EphzqcpiNpqdBBVq8qX9oStTyeYOpwMV3w5WP+9GVoD/d08cXlTNXO1eTByawcwBjCq8yv7beP9t3v7bvl3/bbJ/u2cFr19dw0PuVU4isbm75Yl7G4v/+I/ujJbHNe4Al6vN/ao29VVtxKmfx65Fdfu2XHQc015Eu/EMkNoc+y7EclZqbmt54s3DePec1HDitbNyQ/yxsyYQYi/p3JQDSOxFUEUqzxqQ4rbL/+K/+Ft/2dMWqGknQdCOghEPq0enpMa89ezWx/ZPWMJU/alN+YkX2L2lafyJJY713LjTsOvWx7J/47RkDJ47vwWcTvDkZGbC+anP+YnKXDk/tSpD86O7zk+f37K581b3LfVI2L990vybX/3rz/Hiuw8c5+Pxl33dj29hhY3YBTtLmsfZW3e6Ht+70/ni8a3+W1/dcTwTamklElh7ZXnR2M/f4q16oZXislAzY+gKD4bz2oO3ZGeqLyO6i2GBPDzhmVl02qk3YlI7MA8ApdcB+IH0iESPVAdxbs84jFGPLdBKdZXsdlkrt8lO962lC2dk6UNRI7WGoXtYxdkT/SkFAKm/Tg6d4yKKdnMXWI9kYdRpxD1T+1dR9MwZrcWmAhrwkgjQ0NwZZMlVhwiOzydwtnhUKcxgVRDszm71ge1mC8rzC3Kc0bCJcKhFA6XolwOy9L/FUEDG2TU5cwTZcToFR9CFNsEzBTmKTy+RQzXknX7Ifxd9KLWxnBZ2kECAsp/Eojwqfm2/XjSw7xtQcGK7+6JFYsya3Wenb50WahDAoSOvY+jBnYwuCA6yi2i5m6nBADG3DTzujDJA7RLnx4MhopF95YW7xQeOUy/a8cO2VrCMR1xtVPTaVJEOv2QBLFhSTmG9/tiGg1g1GCBmE05bOzF9ZcZBrhIisBHDC8XYbXCxuAIHohUvjWSEdo3SuItYTkRGNDxNWGerHCkSeUrcQVDsNKZvLln7ZQd4Oxoh5pie1VdKciHgQHaMwhYHJWhgjU46DVyRCzH/aV59ba0sQcahnJCGZHU9ucNGsKa7wu0U7BAAjy1hzYTImjUacfDkioKIESfCWFYEBGRkzU10EeISQyplAh1EiXiYmKFS1NCB/QMZaRGI2tpnK+t6ftEzmCuaZa/GtLE+ZFyW9cxpNXfzsKaYrPtEvdO2kySujHqKfpVz7e62TkRUZXN5ptwNshMwFVAox7sV1pTBJWqlFo33AOpEniTLyFo4TocfKPdM2Ch1rmNwg6iUfBFdXs7oy1F9M6WvRp0u1YsRJOoJoy7R7ipaIya9nMJrd4TelPJOjZuJHuNLZnxUtuKsIcNpkoyyEJ9bGYpYm43BYf08BRRUVpKIwIl+ht6iUtraNwZmlEXthOakQmVrayw8qp8PelX+89fX6rmVA3d/eNJLVXNYdyLilcTiGJgY9HAJOjI3h6zlmEfGOofEXAogHXYJ906ST83X6Rw2Epdqx26HmkfVOnpuniUK7jZi8TkmyRZWGHEN229DyCOYtlAM8WKga7xDdS4yvKkSlop1XNMQNdo7lZkNo1Bo1+kyRWzb968LTikUrJMiSx3qqXL1uCLmKueCy41ub7M7tVuq8VjJEkib80F9vsRO4x6Ku+O1kkIgkGEMGIDlhjz87cRzpfZiuREzPCth4RLevhLeWczxhLkwxu0idXryvnibOY/x5ozlKChgB13yInmVg1E65Nbd6HdumZc2JChD/ThjhDaUNe/cPy+pbpZC17G6vJxeChu6pcQ1Mu9TuaveXvxYefzrrDkxj5V41srGwZrHcLYvtLd5YJJ/APg3lwew+k80556ecuu9PUaIf4J1uE9jxsYMuxz3yNWntDePBzUF9uJx/g04OmClgzVQBZeSdeBMm9etRPfK4beq7UVpYGARxviBnil6jCNlo1O1kMzwoUvKf6BW4LKRM0/IoRqn3AfySCX7FC59gDde+OjuPVbCGmtYEj824v5Gnta1v5kc57WNlweMyxWgtDl2wBlRxY481Wt/c7DqI88TjB3gb6DGZUa/CFpX09y8cI8nTgHL8YK8kOxiXk8cGGvbyFznXq/OE723V9QbfnX0Cb++a5dKP7k/dMf4HQPXLuFF9b+qv3FtAzhicSGh1uZyM6Znp0CMVVVDy7NkPPF/IViV2ldU3ap6KHUfQaCDalTx6lTXtFf3JxyVBfTdLleJcO8eh/TijQOsjiyqO6uSVFLJtedhq7I4uyri7WTZPWMQ73VxI6H6LLiUmGpdq+qPlLPiYqSqalPXIELZW3GE/QlgPAScaw1GzXLexbEfqGV8ngb6f+N/8Rvuqfb94vX/G3hd0/WcAkZdzzEAwy1IGX+pOgX+sdNSLCFXW+XIrwxV4Xv57isvKL94+vt+f3+AoOBxdP9T3xNXrJ+3+nlnp0/TfDXX/vDE9+VXtGPzE/j8067nGAz3+SSoJFRu+X760+qOb/vEJ9eN+jH0EujsCyhtvgSp1v+y7/GtjrbOwK07vp7n/9bb+fgW/NWBOwR3fK0tfY8/xdpJX33gBeB29QjQo+hbIkw+K8h60Rvo7PHzTwTRcKA7PjC3WwO/C/T3vhbooyBEH3R7PanFvli/bKAQADHos3dbWlv4yVtn2w2x19d/F6YnD+i2ttDx3J/du23/xCOY8J76UsDzfYlNCHlYpIWj72N8xzGIr+gR0AgPdR/7vuJd/MSeEVDf/tuOxHv77Glv7wTlXd0tzrmzDh4ElH2doLJrbn8snjE1+LOPocVdAPhX/tZnTmpge/ftL31Y7srX3l3T1w+fKPWqfMB1PqKaDa4CD2Kv57mNNw4OQnwTjm/DKxrlxl6RFTq6n0Jz0ewDFxrsn5V1393T39H+GtZKDUyHY6OD88DN+IA23wUjCt9Cu0/avqjp4CLGV9Ph+4cnvvcQEQyMTiCZArGKDckgHcTJLzmNRZefdnx2x9cGnjK8EtuiPJWzC57belrvUm7xrzoDXYHu/ppbHV1PMaQOMCJZuu72BtoDvb2B3v/WA+h4jbB09/zMfgkgfeWzJwryhvfc3+VIjb4A337uednv4Oo2kfsnCBNOVMDGd1txxJ5upBXOBv8O4CTgoftlZ+fHEnW+j3z3EKm+r+74HjbW1eHSUr5UxuIopqFsvuBI77rbDcjt9Xf+9462/me+f8Dj9B5YWjsD/l4b/P4u4gRlYT13rynAuodCX33A5eR7u/XOCrWTa/Je3Lnm8+f2zvvu620VIINEFS3qbl8nXn/FhXKNV7CK0auEsC3Wq0Qxzqu21gc22+vH9le4RQNk9j8N+GDAtkAX2CVOdvrP/8evfkcnFL58/vgWxlFv3enn1mXYR1YvC+6xjeFbd/petoApnV9Bo2ylzFZE0c4jXgN42wwVqMCkqLGKV0wtlNFlA/sGu+57/pr3/MelwW9yU/wOyf08RhvW1kTfamDkfl1dXRcvtqmEL0RlWXGFPAUh7N4Dfup9eU7croBlELPkdPDewXVByPktyuJCFvwLG/LLSDb4BRGqy22XuJ4/ER6qGItvgQgsLZzhZGinCkcU3h0fUXVc6XJt7npGZtFAHZxz7kIRV1WSCykGacOsnR6bGPxqbx8hH6sUo0dK9MgNmKNn8AM4OHhX1UaaOoMhvymO/frzu/f+ODD3qPEjn3E5xk4GWHxDT7z9phiiqq8hll/QEwUWPMMiqzuL1saImV4whoo2FGSUCYaY9lFUD0vcxksSgJCBF0jwHwYuzd0xca+I9J18fxyZF44RuUT8her1qD4PteYODTk3wq0RANm2H4EE3pPbXyK8866JckZpC8xtQnURI4hTk+BXYMFRosm9eh9dQ2yODxlDWMhVNWrBhlVOcvyXn//yX5t/+dtf860/exvz8a3/K9DUeK+u7tYde9MTXrXXtT5qwldiRxNetdxvfNT2CF6JrUt41dDqb2+sw7MqePXv4QS+a3vU0tjUCs3ENia8qn/U0tTeBK/E9iV+Wdfa0N6Or2iPFF49anzQ2NpGr5A/EIr2B3UN9xEK2tzED9va6gL3sHuOYmrV1tjQfgvloTys8Nt/FseWvuxoA4NTbnPeulO1y/nF4/r6u/fvvH5878HdR3c6bRnS/tjG0J3Ozx/fQk58CKx4v/HWnWd8OfJO6H6cWiwXXYoB90H/L1rBxMVLEvaCfxoYxJvy+HWi8DcbjcMn8IceWtLT4As97elp60MWxLsbKrkwXgjKryng1zdEoSXGIQtpGgv67ukPYAAb73lD7y11Tp9i881BWH+8svskNgDhcjkHLA0+lx4aYIm9Pw2Ab/j81eNadfaap6kmZrVWNt+EnAc9s6rJKfJvthBEK56lavK1yNyIaGeXmCPavUkMiG6624iIfnS3/kZE1wOi6x8KRIuB+R5WLRa3H1shrNu4xqsVIiFAljF2Yk6em5ETvJ0ylOfYnzPOFiWiaba8/Rz0hvjlfxtnCzZy6RITMfN5LE8OsFvJC0CrFb8AwYRCJzzICjv6cga+RsZfflMpTNJLnO5YWV+ZkehWcWCjm1+RAo00li/i3ENL5tCpOTGjqXOlrsQrKoUs8azss3NEu7fZv3jceO9uHSIa8X0TohsB0Q11AtH0Izs6B2BIFUpuLo7a3Iz4RFbm1ziz4ASi/TJNbG1MDQAUEtt0Nx9xEKJ6FC/Fxe3x+AQIAmtwVOIclObSGg1MHAw8jxcfJ7A5Vj4e34RHEJA4w/A53q17dE6358IgEtUqFjRPpxq9xtsHMoviwYtOno9AjOtKR/jicUPD3YeIz4ab8Xm/DpWVjU+2dcCmtnDC6aNaczdkjcwK5STQSg2Mwga2AfRtL36ddbbZcysOJpWesHBxOOuWBXpiAAUFyOXtVbtK9iShi0P1EY2uYpUgYYmCw6jKnDUaC0O3GzP6alRzzcVGm5qewdGmZmdwg2F9wZxG9uXxyi8e32+g9V8P2LwBjY0uNOrHOez0aMtYHjV25FWbHCA7ak34VFt+ncULSoMT5uwQsK4jATiEZNgIWcw/MoZ5tey1syohiwu8uIQ3B0XXWWFB2ES2qAWjDO+FCg+iBABBHAoTYDQOgWeMjbCpmUp+gngVfkKSX84Yb/D6bWhjFPLCjjoeZOFjNDuPllCOEzoJiUfzSB3CwsRblhqrFCL60ZYkn4p7TbCFDQS+UmmhqbiBqXmWg8ykobXgSqSBtXCfE7H+PWvhXhNqS1uIE9rwKtTVWUASdCgXQW64Utyhi7fB3kLZEk7SzdRcPmepAL3UmqrwcRYI3bcKunNuEL9KJIyJorGcclNTCLj4FbQFUw+sRo+oMRaC/P6ESaC1mR5E8zo6Vclt6xM7zjJR0KGp09LA9AYG4rgeucQtfYBi8FCrvsFVq76pVeJeTVAS6Ffzk0C0P6Q19OBm9NejDm1odNCPNC4u4NXN2bcseC7XzHIUR+C/62NLYF87awUU3GbEKuyQqqSWKM6PHcmtknU6gqH85Si/6D0LXxMzoubkOVH6YlQfH2ArM/z+kQNrO2VObyt4deap0dCykebpQGJLpmlxVLmztL54/OCejaqGG1GFnNpkixu+KBKwylhqC9a+vroh7Qz35eSoDu3rybkWdC4oJ6UIzUhrGpkNcCOsuCOGjJF5fiPDokGGCx8NpIIZwYtPJNdmLukGW7pBAjENf/O7N9jWG1q3eIMMSX/s4xBF0mVBT4TE9eqFDfWGdYlsFVOaeoc7Yhpv0qHRUocaAUDwstyOpnanqbjS0BocilBLIXOEEA3PqhyuZMwRg7sS5r543PQArEOQL3XvYfA6lcHVe4BryEg0r/ZuSyHD7/5FTM/t8GtbrgQB7Zt38aehK+NyVtozDq0IA0MxYxgVIL9BAPzOU5QzYKvBkKEMS62Ai2LTDS8hOS6ANQguUeVqjkcAIkiZ6UP1smHsIDKF12umVoyDNQJB3iiMNN8v4hbh1iLLDTnrREGX5rn+WFM70NSxNPUGYk0dVqN/YBLm+RRIP7HWaFTODuUiXatpLYw6KsJJZyQiOtmMoOabuLVU3+BR88JJtCmIy+6eVBAgDCemhW+yMMJ7EsYnv32RbHVBoCo732OgOnqBLn0DH5breoASBqEr2qhDvB6aJhecleQbjbORt3hv45txtQnglCDjvgCCi/da5SLG5jSyfDxlhOIseKKfXjrEstGiqZ1qCNZmBJQ5mlr0ObpcKOhUNPAbYDUXlPtluz2QHe/WW8POYGESZBoN6FhomFEqCCQTSkGH1BOBmm4mEPq79Q2CQHRjr494je78rNGPNtVVBqsJt5rDSdTRXK2bpdK1+pou8KUrSvRTTsFYCe3Rkaw1u4GfKArdpgtBh3csnh6JG4DncvC7tHjZSBCvGORBhj8NTKvXCv9pQPHIbFRo6mQ0tblGbdx+Lebd2m6tknYLEqvubhOis9GjZ0Q4RVpEDapFJG6x5yFG+5J6vL0N90htywhtIoFC+2Z5Yd2Ui9faPnpojsxYbLa5iqt3OaWPb5lB6eCy3ApaQDT67AZ8ZMXfiADafhrh4ECgEXS0yYpTBBnbPDQHhvX1nDGUV11biQdNnY+m9oQerDGR0uPAHCGNvgFWhfaa6HswgTG8lQONQBaf0byspVPoVnwm6eGkOJPfwTO/8E76zSU7zxnU/wMiS93NZGlARfKwSSqSTZsaMOdKcR3YCaOr2KWQR5cZIAXoPXDWEpuYiRs8JtmCnyVOeegnIckDy9dKXhBs5iT3OPjFtdj4bFVShYdW8WIkmHV4GNQHqFDMZrtcwWt/jjDBD306Dg825hCi8Nkq6YPTYvDlaXYSVD3iasRoaja45vqFRmRnxxLNdoo4Rc04iHzS6KqQsn7wiCTJw7v3b2R9HsS1Ucw5kGyrWpEOvn1WuRxhwbfWzkgt3S3JtmeMwo4eGrDxXimOm5GImVkBkwtXBDjKeHGcY4qhvZWbFI/KPbz4uDiKUbgUN7auotAPehjc20A1wjuUPePFSOtFsBFIt+DSi5zASsS/UyE9gx5G5Wqf7aSMIyXaEdwT2w3AMFNhbKxkjOAnuTl2skozxV/5fVvm6IH+pkxztXmBUIJxpql1cTsgyDxuQeC1l0NvPVsI3xTjeAfwWsRMlexvnaEIqSgdt8DaTEMbcXenMjLdfAiODvjX1soq/WTGplkJr092IoecAzTJAPgX/iMGtcUo/krWqGbOZxHvpSRePhw/0nj0fxPtTMzFSYdZegXsTt4Bv10Z/fvJgvOMzZC3+WIE30Rzps6viBa/60V+J1aiwEffxDBmUHQNk9XjO5Tto1krICQTlACkoW08B7+c6cczXM/OrrHNY2t0EjtBvZRL23/lSxohje62FA8AopkBVTE6Y+U22HFJY0c75kCQZcEBzOX0pW0zuiVwAx/p82UWCWpoqR+FgPJWbEOrZn7tXQTUrmmlh3YrhQngrkpxWXM/uJeQdi3JQRRcGYtRBERfmNHPI/yv+QuWyvNfg2MsXwTzMGlFU9xPWNnU17axEcsm4S82leP2xtywHg2yQtSeDjdbzGRUowRElOWAI2N3C9fH4JzGeQONPIQUVDjLDbKTAU1dLqINXW+v0T+AXRxbPKCCAGaKlyr5HY6RyzQQFO9jvJzVKPlKP42BUIQJLBlXp5q+OaBHdhFmjN3Op/lfwVzl8oDPKJU0U0lsJ3JLz7M8DMYf6PJue3pb+8Az+AsxIj+HfHWCVmruCjgsBvgw3u7oi6OCOWkNcIZfPaA+NBaegsnj9ZIIGb+DDhOIkaFTSTa2RYE3TWQrAzPTYoMHWunyYcJ5oPXtmH50eIdEt+vsDkjt+9zFul/nicN7pDZGh+ttqf0fa7sHPgq800qvpWQwOgpC3AmEkLYgyOPFUZCy5P+CqBaSmGS2EtwUV4PunbHUMgsNyU0PIDT0jZ/wEcxwSApIuiPwLCTcKlt3ov0R3dPH0HciSGG5EJ6tYWUDRMGGpvblPGi4tsNo8WvqLDV1spo6hKZiRnxjsw09oOqNJ9DR5vMVD9RGEk0epyKzxj5N9XVWjy1jQIT2qx408rjGfW8EzmvYIPnq5XZVEPPiTlOVyzk09fgWQyUvrRrQeHiB9tYykYzUqZkueHSpQzUbIIxl8viQMZ+QsSJc7/tRy9FpNLx+tqGfH8Br2t6mxWDOJM3pN3RpN1qd6ag1dElOn1448BxKciwbGzcajQU+vyZh0tRzT3YDogY94MiRkP0LkAaoaIydcyLBcg6GqCvxQBBqRuYQWFqPZdhKUqsU0+IDmpoZzIPhJQnpnHqj/Rnn0Bu4C7QLdv/+zauPe191LvKx4Hal8BZlE/YkFlpmBUgGXkINSGVzd+Q2d77QwjL2IiD7HANlJM62Rs3ktnEZk23MbJoVF8Cutw4mbVrRSjLLcay3wFvB7+gaEQstv9FDRbYYogk5my/2FDX62XYLOMjw2lpe0kRvHH6JKuXwHwmrrX1MtwW65xfBFHdOAgLj1919BJhruOfZqL2O8W3ModcInMf3yMHgNAoguGIlfeIExuGpDoL/8RbbY6IqMvN0xuJelDGM0h1XAbpfae5XRUDE40+na2Drc9/1Sl9VLH4OMr5cSVonRbT4T8/MMt5lCfaCFGLDa7AcABSwOHTQp8cZwC+gBgXawKy+tK6fp9AwP+VXfwpDb9Isr1L3mPbMg2y4mO2Tdo6IU3CoSRSKv/g/ZxugZkFv84fkNk1cPCC4x1nuIPNnviww0zpDil6Sjs5kEoe7jmRyJkcV0/DQG2K4RsXUOSrm3GduDhrFFZzz2IW1sn99pAEvHM7EwSNw5BFfqeAtoheTWzETPAgx8hbMAeNy1JrfQQsc/B5AamlcT8dlBBtmuHFkFAowCqLetuJBB2E6CljoG2GMV19dGvOnMtJgxd6w8CHm+7iPLzqrQUGHpo5hP2wVwfIQD8IuEjMn5Wqj2D7USgqBn2llxQF9Yk7E2hqFLmi6WRegA3bP9nFpgYMjyE6GwMohn500Z5VUQe7NxEkpsPF1DOwvpkmPgx4VmzRgGCdOneDO8JoxMgWTAtPZDPKt3/0TFoTlUNJP8+bIlFgyyR09F1TC3ej9bgybpTxQESx1kCYEWSV3SUE3thHDLZnItnqwEjNeCge4EIrTgBx1FXjQpdGzpo4j3okHNOULO6ASNBP9vnMMLk2uW3MFbsruJ435LK0SfLAVCj3gEgGVtIm3vRsp0Pr8H2MyAs00ezajMI7tSWzYVjx1yh1wDhjBy3I7zp6QOENGPOAcW/7i8cN6m/oP36tKmqRAxFwaa2AdD4VFhmpRHINqmAJTeAvMJCkQ6TUY5VPTYPl/nQW3mLblnDV3noU+pEahjrHv04QTs7OzpFb3MZaxOYjy+HIXtyZR4uFBOKSsCAnwvKexY2tpjc7TwWKo5AYcgtpz13CU3DZ3zOgdPKO+pvNexxk9NAFYX+QGB6bCOdpGnPAmXDoHvAGXtFvU0PD+laQYxZFNH1sdsmbnSDYgNvGBG4Vy42hnkeWOqA1oNHDEgNC0M8TVjJMIxM/5QEPjsGzsLlnbXBVNhUGLgNtvnk/p61M1HzXW/d3/d6+u7u9uS1XCEYsR1MOyvc84hkIdhOjUDFozgNXlAT2zqko42jaqXGYJZBpADe9J7Gg0Q8A7riIxDh8B6WDEpxG+ky10w9TpezYL6Fye3C0QZ+YB73VcUzTW32wO3cMw3f06GY2e85nlhJ6ZQD4dT5IrVUtsIFzlsRF4JTVGchWxzqM45vSK2PKZGmc7uBOA2Rew8MvHkhTUOfAirpLLAiwXbL87qEfWQaSbqZwxjrE83OoX2YR2/tAyKw0QJ3vSM8FyEiATb6MBXOInM1ddGwYcM5o6L0021KpnqNE34nd1BMcXlMUIaJ/UOb7J2Z6j/8HNIsTlTPzHWnjRZ4ZnrdGIvhgzpkeElhbTDkfZaQ7XXS7taOytKdQjPKKm5+YxqrIywyJ7LDem7jkTaIgv0P6HS8BVrLCAGmQnBiPRPgE/K5pRIqcYjVIEiMQhBrDDUUC7kR9k4QglVBJcqDUUyHFdTEZBs8hvbfrjFj3PSYii6WXXIHBmkL8AtgKiq3m3yFD8invjckpWJIA2GG09jaHlFp7Vi+vObqxND02FCVRIxNpcw1CJcDHpmR7oG2eJKXUkyB5T4Pk6SydskTZra2jVT23yfbo6LvEePPRIPJG56dq3aFCMtISvuj9frY9OX+nnQb6w5bJjm2/JTMDCBOh3n3DvY8EcJzdkUiRHwgLlO3rXZOyc48lHtIGnwsbUOi1cHIoSeHi+K4rLYFlKxHLSKK/jRkJkjRIsKrkJY3bAmN2jnghKTP8Ajjja0sMblTwelcWIykyRTeco+qCPLYrDyeAk5ZJsKq1fJWDCOPPCgnpuGa+oT++Yu4N/Gpj05G//aSAMhpYaSFWJo6m41FToNBWhzlqWJT5EjED4vKCgvcU+vkDS1lOkoP59i1tah7C4sz6ZkYBRgpxIAmHTYWVflgYC+wiWMJLBdshxJ3JprTpQYMXG4BMZLjATQ2D7Uccy4cHuAzBYKe1WxwcIAtwIyc1VSnER+cmc8zSdiGO8AwJ2RrAxDmUj3Y0ed4zAgZLyTHki9j2XNy+rpdgePQUo+IaIGqKwUU8pg/cffgvU23uCf0zs+fSFGAOdnFjB2PNilAUvqX9pmSvRmBo2eGGmyujyy+GBa4EgjjHO4aQugL9pD8PYXsXo1uRFFeJhsQDiyaA2BmZYbphgIKwbmV1r6FKFAIUrH4Hi9WgEFd6oGwYezGgSb5rnR03tx4N/tQCNwD6G59hK8uusUoqGBwgaEOn3blZmmBt1z1Fmk2VXYFPs9oeR4Xi/AvH2QOh3bB3ydA38yBodRZwf7bDSrMP1i8egLPQj8LIHAFJuKaAlZi6+McNZlQpSjylRSdIeYsufH4ogaMjnBBB4ito2/MemZ9QwpBHPwLKAkXnkVEZmBLI0OQUPfpXaPRy9fO/pggKgGIKRhXzAr28gifLoZrb2YrjoQ+dtJIiTiB+h6TO8hkNwIaCEIdkVSJRFY/Kw1hh/W8uC87VYV2VzHkbXj2eUjHkBIHmQpKDxrEVsjOUz1LeaNhBJ66eXuHm3Oli5OgOmZelJVrggaKBvcxpNACMerxR2wRas5HfM1DFLLZmRQwzPLKZhdRhjJ5hypYwgMaziS5Po8goRtfgRoZnHI0BFfZ2tKoMEmCbfruE9vt19xHSDxPT0jE+NI0DnmO4S2mWJgppTwweCnkTimh2qAF6G5iDBFZeEx0wuRyhsgu1L42z7guVPreCB44E4fdAmtjohESoRgrughkNQiIPTE8dwGXj7CGtpnGf52Ki1caR5UKTJvzx4dgpHka9h22xfZ6XVJtwOzA7gWH4feh13b3rNp9po1KNcllJUcBuXhIRoUmXpkm2AuFg9oCghQYoWBU8uow+t4ImMj9hmohDSYDGc5sA9M3dnoa0IkYTBwR4Az62SK7HxVYOfGWPhYXNsjfozto+Q0y8XpJVuZtPXmbC2Q2KjT5PYQ0kNdqx5foFtq/hcrcpFJoptAgOb84w2R0OiKGm6fzODu9LEgAIHPjKfwUYwiktmKW9mcqLf/bKjJbcwj2phRI8GZbAbfmdhRUZzuPTVBOHbHJjWozwqER/nMdsY0of7HVUUIAEN8gyMDYwOug17ggw5JJpBWUORdgFomQglAQRbCdqbyUk0K4G25SB4DY4PbuNOk6jzoNuub0axc7u8GViDa2U2cmHLEpGz/fBmZneh+o/xKX40UMnroSQjNh1hE1uKNKFRccDstkQ2G4lbiQHXBgQ/uEN9WPNHiOOVkp7YM4aOpPesZBQRl9Ng2BlHm16Yhv8quTCmseQKKnA8EC4yu0is2PngtjViI0eTuPHg0i4FJxKvRSU4FBwi+c4OuorMokfv95mlWf3H2J5AZyXnSisUBpbDu570RjDysnohcZuipjw5Cc8SHE2bU6fQT40xdGicLdwWCZI2T3lO4ZizOX09Ch9BU0T8eBSxsbxoFg7ReAkNSTOE4JOIRKSKHEYWCutA0WnA9ADbeoPQLy+qqOGBvJyeCJmZAzY9LE4uHc+w7TOag76yXckfK4DI3G+Bak3tTqPXXvGiVuOjcIZSjA/swVKIsvA5oSgTtaER6PUevld2IWYjPkoZ5QG0rcrlJpikuFco6v0JMvEn0Jj4x9Iax+oACHlcyooCpZ5AgdEpKFd/GxEjNOpOzCPJgvHo2Ckdw6NNK54+PKOW90PSKKX8aGWYpTkLGME1ph1lUNCkSSx5sOuUMLS9HBloh2XgjrOLg2bcy3lP9AiDpo4Inyz5KJTPgmHcpOQBb7LCWG5H+pdkVwfn2d4S7TBwsxmLvoNtCC/l/humo6xG0Z/I5SqlddqvUD0g3GpYn9FPBh1zcQQ0VwgLhMZxPaA1sxMzpyQxPFsHeA6otKtuSkjoJdwonY5nMBadPdMTmcrVCCwGa/CIzW2DGwUAYkBg8MKYKJobR3roWN05lUjWPDjWcJx4Rg7iIRcvCUqUciqCfoH8Xk/7pDfm995TbRvc+t8N4/mY4Ak7WmK5ISs+UouVeHJDtXTqnG1nrOULsCRr/hjagu8fOZm/PCGSojj6RAg3h/ijkdmAiePSWC9a8Sxl07FxkXqHjilFhjaCIu0APqREu50UBlso02/qis0uiADS7BCZrCJn7zxOQyvULsEcQGyCJa+vDJmZXWzPs4XB1dQ3MFXTLG0aw1syi79SPMDdEL4T7jgNIVAyRirpQYu9GJeNwWPcu+Gj0TiAJ2Mkps8v6Utz8MiNsSjuqnHc4TbRalZiEBrAamXHg1byQiDT4QeblLidYazFeRbSUIhnVM2PWbPbbDKmUX+aPcQ2/notTJr3mXKx6C2CsT6mYVJc8lLudjlZDLxSKRlxrkKlwGJ1dhJD43tTyG0/EI/C5t/gKaPgFdAD7VbQfViFSx4FQ2pyBqAkTExrwH3KzCIrrIE6uu2I1UQO9wVLMXCwRc6Jne9sjYaN+VPF/WNbKaM4x0ZOMU9+Eq0K8+TALI8JMMA3jqzh6uVTlFBVCvNmedUcTgAjQpcsOWNMDMFo0Mw6cs5jqIjRaIbW8B6sVk0FXPN0Llo6Cc1qxVfSaq6CryBpxTbJI2+mrWdN83Nfjuc9HeHB2v23PFdzrVakQK6Grbl1fLUyrqSb62cbbHqBlTk6Qbck5zGfnz9WiuN4aoa2TU7OPNlAACyAaR7M4S4K326HEbATPhomoANW7LwJeGlO5MHuxvifcuxiex5P+01tUdiW+4qj9B347zzbLUJFN1DGDqZFTIsfbqfUWCsYhonCxGBwFsx6TgerCNU8g2meoTR1CFhkw7AMjcNVawDcUAV1IoaIFtfgHHdQ00eoHjAXKbrOVtfR+cqfce+V7yuz0yiyBeZYoGyf2sLCaKBSls41M5bHBIbZtUr+TC9c4JF7NrpiDl8Yu0v6aREXNzvdr+SWrNi5eDCnt9WcI1EImNSBqw6wPDXYWJU5c81ylRbrcoyf+OAJl2TbvOPcR7ogaxwAbwhNfTxlzcUdM3RqRl9J6utJNjpSuTz4EzdSoF/rqmxe8S248iq2CU2w4j7+OlhGV4xi8SsbxtW+9BH4F7AihcU5EjTWovLQB2bXXe0BWnmvGCjD5TuwLsY/2jE3g6iIIxtWbF9PFLhGsAWvgjRNHUajrzHbTMWDE5On+srkNrjKK/MzzzzOUHe37r2YV+PAVuwNYOgd6S/b2+Y0ZqvfkEQJgJrDVyycNa8ydOgAGlhzR/qiY+TQR7vivAcwayW/wwpzgDE2nYYpCHzCd5xWYIwCStEoPtqp5NcpRYa6dEx5ZfqaOoCmTkijr8Reljj8bA/vnO60S1ITSy9MWssxpS41uLW0d9nU4JGJos6Iitv7TgxnclKEe2sJpI/uNf6dUvpne5RvZ8vMMDb9BjQlRsaOMyLWyjc8WPqSpVbE5n9qQyWFfnEKDpe1M4VprHw10EuRCrqy7hBk9tJJ+y/h4gGDK7MI0kOYB9Ej/DS/yHfuD6mNHr2g4sRGcYUNlPSzS7WUMrY8WjCHTmlMmo/D424sas5fNCaNhmdBQNAisRYSGvVOh9lpDEfmuOqB26dw1WAIVgRV64Pz7GP0GR58i+OBckWIcEn+0kwM69vFWorLYEZdNu0czEmDb0ChGzAna4zhMWvpzFgvsLFhULm3XYEfO7TDjUjRt55IQ3f6+ihSd20C88d5oVFrMGqEHPnDD09SH2g1LBXBv8aCKOnZb4pxdbJYeMkO8xjxNR715iBNpMzNec9RQQ/aNHUYTe1Vk1jQPDMUz+KYNJ6GCA+z3Aj2kUuLPhBQMOhVb5pXaCcjz1ugHZZYIxdfD6pSxd3EanQH6XbGfWLmWxjawuzL/XItrEkYoYKHs9UoHb3GIEH2UAbewNkFiaMuKoAJq/byDRQ6SEWf65OjlEHPjZZTpBroi4ITNuX4xJy34pIszsA7y9KeGIBGdESdszwDIFcKKexykGdcJuf1yLZcJkhEhRiOGehGnaY+a8prPjmaMaJEOcguq9+TtFOK38MSIkKvnTm7MA20c9/wrdU5UGXQ52JAME43B8lYrbX205iitz4lV5PSEmwac2BQ0GY5Q21du4wTKevtMHzCI9Y8G5zg39xjYwN0HhEf5zl59otVtMGYx/kRHsmhXKZCGlQ1gYY0SJUIHGuen4hfwZxY6glHzh9K6DG2HY3rg3t6eAGdLYzL2JJPwaimIlQTkyREuPfZ8Y4Boof3igFeXgDl2MOGm5eGZ3N9J+LD4Hlim/qqFewejlZyExSNJx9T5uHxxgAftAc5gkQA2RUb0XM5I7SrbooJEPkBfZxpfBrpEJ8GXxc7WYnwM2n7xpsL0kNYlXt9yE0KTFopLlXA/bzCDowNEaTUL/cpAoU7v5l0dcIL/IRh73hGTZPBZRWaM9YzOEno/AhrmYFbx04GPNvyErGa+qzJ184JCXmbA0ks5TKHr7Mo+ONRilmAcSx2hLn59dAbAfS4TXVqWt8fl9bR8sW68QA4+e8UCMF6PduregoTaI2MLA2hhyJsbsyOSXDBNxUnahFeASy2MWdmitQAiMFyKcd94m+wMMfYMB2HBkHGQG5GNvTzCeMqStKNAhWkTIyQzNcnoQYmLy9NMAH4sJYy7OoEU16W31RPgntWYSuaQioWQ5XLLXnsgkqqUwE26BaXCC+r7og5Bd+aB92uZ43GFWiTAQV5y4bYZ3Yu2QAhx5N29NUor3n4xeP6+7yIVaM3yi7qz7k9XlktjP8I/bGRdapvUUup4e4sCnG22vZaqNyfDFuZ4zFwBET0iVqOx5TNZ14rcH1GnKobP7F4ljOWpZq5Ip2i5jSHsdIL5llzV9OIj2DNO36iglMihO7lCSB614iECBf6fFqfncF8NVirvDabstXsoExTMaapc8acQDZ1wR92xSkWY/sIBKcmoTQSYEBwbAk3V02aEr9gB3Ges46++ugo1iSDNYrKK3GKjv5mBJUbDh1ftdacQx3KJSm0TmFS63k6Pvl11n1jCk9EQ0na6E1i91DalYNIv5mZnL4EDstmrdonVUtTjqLJekIUnxQp7ONZOrqtrx7SGQ9OzSsk5cwF/EenuvXVFbY/Av/xUGQa/sMG5XVzfk7UeVlwjiEQVORXsCI2YCcnYK1gCGR3VpQ6AP48CyHbJE6FsoSJKJkgJycwIZoZYQxD/ZQGkdu3dvZoet8UxyizA2bOTiZqqVvckjnPgPtSa07mYEg6jVlrrcTM413sBKBYjX5TDMk1b4Z3MTFl/AQQ56xzhV6ailpNDIPx9mPNfqfAoXngAEGwCdYYZvyoEGnmxLwZnaNXnIeSO0Z6hWv3AxyR5RdYagwryM/tcffRPQPN+YtN5TFWA13AgzobwafwADYnXwXhCFjdVm7TKUbjXNJD3jsvfIPESx1+nXXf2PMFFi58gEHPqvplVCTTVShSFhTCzjaGxXF3LNJ/dSISh6haDb4CK1mNp4AKn18SoiizgnWHEud0alJUlIyE2O6IrKxhTu/pZ1cih3JxVJxin9vBohtrBZJw+kWQjl7SIx6mH4+JoDvv0HUk8zgHIKHs5vyuT65S/ScAXRy/je3hEDuDrDxJIQYZU+CfijqHXNSBnDPfoGFGWBLViiIT+sowFZxFLPP6u3psAuvk8pRnJ6CgUERTCaIJgIhH6SYkEnh4zhqDr6EZhBB4R8W6JkrA0dFi6pB+d/wm620Rz66cT/Jz4Zx+HMgsPuAYAArNhkBxsxNd5CTZyb7H6eusGY8bVzPwMeelBrsGS+NNvNSgesF0QIr3AsIXxDj0ZfMPT/pRuQjPQmNZHL4PczkK2CFas2C+xgxOgxpHPb+fUfxi3pOI9cTjxG7iBEF6VtkdswZTeHqOSMfXHZL3cAlEpXE0g9WnlsosNImntC6Cxn4BjS0+cbQhCwtmdEoFAANKys03LsrbyNME7rIb8IGmokBTu9LMqUm8aALwMXmhselxI52yhdjcBT8dPgprDh1jeCCNqYl5pEdgHMfOVO7aEgfcnKu2wFbBGmcl9MRFCVlxeMR7iMErGRrUolXUpZkcQCsFV81SDKMQGzvmyJkamA8nQfsKayS8IUrBXE0L02WhZM4O4QYl1R2b28G6O7wwF9/YvAJLvwaRC92Ws8D5t2nDDU9kkzyBr8dj7JinIF1iaqe6mYbJbvxovdxnIUCtnRhFtnBHxKlNi60ALzzngPZEeUJBAVtFpwh7RmmLQvmIT7uyCXeACtZREFeYglyqkCiBVw7YOeTQ1L40uqYIsSof7JPY9gVGSG7xShkKlnQQxID4RR1Vg79gkrSho4k55nY0QgX8CM+aSkD7l5Mt1IjYz9gq40l4mnk8jLhbGsSxsdPcPpYEVBHkHPxSL3IjO0q5x41nDbKFHBZtoTKloJga6DjY/Ru5EC3m+/WOfjImilSUsRa9mPQ8HiLKSucGKw2vF1FyUMEUXjONShEJ43jqVD0Xq8cyRulKTYDAYoz8UKA5FNIj3OKZjBs7V3RcTikmyIv8HRn7ebSa3oREIlXuEogBJhHpEOxsYgh3EUfiWA48VAQ7ATkILOzkBZY7OwmKaUSVRCoFcRr1QtsnmopEPLYHIoHmr2F9vtIVihl4gAbo7MbA5EhoNFeSbNZQCktB0gDQLQgjezN2+C26RXj0Crhzbk8psOlcu0fChd+6J8uMAWUPcthPeFbs/vFyj/w47Y3ypckd6Z4O+0BssOI25hQPLmN4A3N+kgPuAspgPwAJHe91dpgsXHDikZwn00Rs4ywN/wmhUjipYSPbrJBAdzBVVpUIDiCmQmc9uShAEWan2oH7gkdj0rMsPi6pz9WsODeTPDQ2C6J+MBiSp0W0VuVM4qPsGHev8XBiAlFM8kOPbIP1gdULFeQ5AsONYo3GoN418Q9m8IbTWJlxc9mu7QnWJ/AFNjjj5zLQoq0aRXM9qIjRKvkTc+Yt3/g7ukSXipe4QVYQvEB3Jgp/WFyZiCd2ZozQLgBkzOdE1dWHlNnOzQV+GUH1TkeTq3Au5u3OYkelccoA9tX6wPphW29E5eGdQX7jnh0+nwU/VRyT5l/oxzNc3vPwAtjiqTISaXiqhjq57UoSvpyl9GCxNMpFyhNWdzqUJKgw7qiPx8UGkSsPCoNPYMMF35pXb0VmLcfJN8VltrVYKe1WCvN8J7RgXqXN6UkCF20xrMPtYA00BzxygY+0Qw5KDCDkvMgubp9Gp5xiwypGFGdb0ENTO9bUbu09rrWycTyqqb04q13cekkCXNmpAYswlseSCuAx4X4TL8zXoBwaeQeV77lKX4r7KBDCw7Q4qXmyjqQGzB3P6KfT4IjZQ4hwFfhFg5iqqY9N4WFZ3pDwhVTjGXsqcenQoXWGAUXap0YUnG4RswAuKpfbMHWMpSdk4oW1uaqfXdLXSBoeU4T/sAM+fQylc7B49B1BELmCuRweyeJws2LemM7g+s5fYDbWfIlKI3lm64h5Bb2ail0XNZySseqVHfx+PSxKxUtL8UX3gNebuN94995N5KhXVx2W698+0wd2BYg87aKGetYjk+D1gPW4g9kqZmj0tkIRHDm5yiZmwWamVcNOuUU3O0y2u6SacXkODqFKIFR85OvyjRGxHldK1nbRs9yMQl4syas9VlxgK+tKyhNFoujuU1HZGs2/FXa8JKdFE6KTc5XcsX6ZRAtmbxBDje5JGJdrrJTEoXiZTLlOkZrzaaq4rIeWQFRQ9g7WruI1y/WxRVLgqH3LRVYsGPtlVND5BZzlMmbkGLFLde9FElETZTPGouw0rskaGppKWnvN8iIwfFOf18TDClFjs1jXVh1LE7tWfGuafzl5IcrfiusYga4e/hL319rlbfGQJFnE/BYY+15Fvn/dSBUK61T+urnSLS/kinvvA2v65YxRnrf7E5zEa+6ybBImLqpaFxddB/KisODGWBjW+ZQevUDEX/CE5LPjb4pOjSVe9Rb9sjchtpjVLyaRwDzlV/AHnwvZ+FRDmyAzs3tYTWJgGXPEOZRmNq2cCHPwoKnocOHvhsKONXS/7+1rCjza6HtffUdZaxO6smJhTKzEC4O/U3VHAo1WoHKejtYSOy5Q/Ub4kZ0M0bUPdK0DRvQ4E6FN6+6bDV5g4GYwiznTkQ22lTESEzDCDUUdXcjDy47t5F1RKw/E4X7evvTYKdrY5NYyKt5IQtFaVzA3fNVYV9dFqKPAtHRS+cpCjC6d0i88cuvwnAwQDb2tFCJ2yTJRDhBUukh/oK6x2v4E6H9MIcezbaL6DUAFCNUXJlk6jzZ8aB/zEjaO1FTa6ilr6oMLVZhgouSW0OBqdoWaZHLPvUg9SoC4zFYCDyWWsORw5hB7iy5IXBWHYEDKp8CUu/E9J02K/4RzPlnVUxNgFqG0Lg7hbkrswpiTHObJ49CPNis58J3yMkmEKoRXrsLWygYNz3cbsMSjET814ikzkzHLM2w6x4JOFXY5eehc82Z8yPM9zdfVclArD1xT14FfcPWOsg5y4436YKMFEAqipIMoVLKyemMlh3cWcLCLk6CsPknibV9jmH/mrk9CA5pgpwzlkc3cZR7wHNX0COCzukpDrXLoqfn6Mi32Zd9VxVregRBPCp59G5inSkutrN/yN1avxYUxLMbiLsQiapGcB8UeoKcoy7uYyF2cIrLpczoU96iLMwV27RXPlUB4mdFZ2Dqdodp1+uIMnb23TrPuIit2YZUJXnlkEA2g0zjKcJjmMo9kllJWfA/X5WhBP01WiutmOmOAPwPKUUnDkvC58CGyqeRlBluDomaFYCCS2/cfCXNUIMNbrqFeLZTyH2tTmT8OhO0dbb4NTLrdmh8wz4eh65qP6hv/TlqifMd2BPjEWsADe/zOA0ynz12xUtZTFB/bgrOciNJuBG32in4LG5XLLPasVNqiRYPH3cYOwADRo9t4fnxyH/M+eIcYwg/FGEcpXztBFFeDh/oERgBov9oYTyNusbyKcP9d1xooOOM3cmwhWM6DKCdxiim/nP35DcNqtSUkxKveQCuVCDLLuFupn4a4EFrjvPTF40eUVdB4T1ge76BEncqXYuTQnB5exfH+NDBu8fxKWDRg6P5pYEIu5UKhUkhSSIFqGaHRv4UZNJgvfLgOnKQk1uKBItzvzQ2qBWmk460X5/GqpOC5ObwslfD5HEVCRalTbtBbwbCUj2ifUN7vVQLdutk15Hn4m8DfOsHTRKchllpxkF+FKU19cOGX39ysOGD2lc2Sx5saKF/jHZh1325iDJbY1BLV5EBr/XyCJecRv8Ix4DcmqfhNTeAvR4PWzqLC4hQA4/VhxtnYPp5pXtnx3MHkpNGulK9L4hRMtcqFK01tPQfsinweSbOrDRFV4hxORxMElc7eoBo/DRkrSXG3kT0Tj59DuHKjE+v7uEv7fJ2VWTjXVPl5hxz1FE5Uivnk5nE5LoywtfWqij7eI80nRXMoJGv20D62xM9VGKy/d1XowfO6pF8mo3qoLJTRxq5+EZdlePDoMj/zfMOhZaegjkSCC1+iWk5VoZxriuK8gwFdyaliiwwc9pMZOhutX+47mSauSjeqMgaLjqKiIkcYtOXambEQY5vHqFdXCzeWs9HzcZwkB5xnbyf0szhmasytiE3w6CXmzvGja2wqSnVmaJVWyiv6+Na19WjcChr92A5h0VTVvOEbX3TU7GHDjejiF801PZSBSVxiIjuHb8Xx/BSucdX7D/4CtYNE7jUvGURHDIztFWNnSvKn7YjQpwSTeZzVN3ZwZ4cXCKI9XxSY1AFdnjgSZPlTY+yKfGReIxJ3vyvFTKW0ifvo/CiDs5arsKm5HqrR4iJMe8/T3kCgXZyvx9QLUbdaLHeiSuNDt+19XWEnxVJYSPOLbc+PwQDGfbfyCrqBpAbm8+ZmkNsh9qWLJVjCqPEn18FVDidllUg8nAfydGrga1SugGqHHBdjwOC02Q42BhJucBT6NE7C1lzCCE06NgQf1BhKsWL+OvsBo/1chRmRN1j5He9SioqEw8khrLgWn2L5KywlNpg23hYxojSdR6988xj37ub2zLIwZSu5OT2yTXMFZQUTRSuOf0uX4eoD2yy8oJzId2FbU/7iKMHpray6iNXS2/M80K34TKJMIfh08yVQBdyiaOTJbg3vWUd8g6fpWtsONUs0aqZSleKyr9aHmzBXqaozdjQ0tOLmHeaPhJfN6T1x7dH5Ad4vO3fGKQqi3bmH7R12IHX3/xP35l1xXFm+6P/+FOF+rywoyeTAKFyU2y5Xd9W65Wqvct3qek/PVwshbNFGoAZkl9v4LUAMyZDMkEAmM4hBgmQmyWRYy/4mLiIi86+qj/D2b+8TEScSJFG+9663ussiI06cYZ999nT2ABi0I5DcWmSDf2KTayLNCP9Haq7xdnubs+ger2NJkanLiym2CS7CGY1lHPcKmYU4VmgTqHeXmVUVmLgSrgiGiHns78Vc28fsvXMEQ9K2jJ3zfraZkR47vWCnj5HDeC9uXjz7a9twHjz+2jZib52jwudWBjpedMIaGKEpZ8/HsodLuq1F36lW7y8d3K15nV9VCx/VNT+pbXI0Q2trALgLubNDlZfE5peXvf645gn2awkDQvTxCekZSmoZGjB3O3BlkXL1QkU/1l6SRkhkrb+XzVtsYSZxLtWHXCWzO75iem7OyLk0kTjMtD3pXgTl9iCWEqGyX1yQRIl+mFSWW31TRGPNVfciR+cqlxmuhsx6nZrR8boYdZio9oliJVOHW5BQWmkZnzMzfbgA4KqIqGCRWSRNQRU6pkPaT0LFlmveENdvaDCzC9mLEV0b1QHf6v0l0JPBW/O69QsO1XX1juCAe2NSlLiyNrK/sdaB4muEnuMznCe4V6n9uNMpyxe9rsZiazn2BvoM++XLcns3Y/e/pHaQvoaWEZ8UVKnZ1gd9pb2d403t+hbtRL+5HaGdzUYO+WQ5NpEeEuxR95C+lqh3Ma2QAnF5se26lktgO0y4yGPgE2xjC+iAncizvUmhuEE7ckhyndm1LpHS9kw3+B1t0Mm5vTViLqxgpi/6/QtitJBlydUcxBv6LNoDQdTaW3NLYIs/PPY/k1ZSOCHR6hwcfTTpWN+PVvmBv+QBoukXIp4R62nDw/sPmxq/lqwpJ2eg2lyJ+vtjveq5ckMulTQ1TJlV8fTPK53S1T6vP3cLoVuJK3Iyau9nYOycH4T7H1TcTI/m3gNvv5E55Wy1krBHn+kOWfAcODljb+5ZYY+oXJocldyHMoUs0cHrcx8yFe2HWZBvduCNl55ASho+4oiSnIh4xQV3JgmeyC0yP5jnfifQaNUB1SqTgyvdszNSpjO0UKGG+t0n4FzTVK2Uad2jS3f5Ur6VpZKqI/x6MPuEFvSyuP5j97i0QqhhsjuvKqyzE0gTQaecFjC2fhXWCiQMoWz/uOvwaM+7kEVoQ9uMvoiA8pRULp6DOoCQLGxmODt+JgXt8aXm3KYv33E14Ec+0DXXfq24hhjMrdga7YM1OAqdvH3se0Qwm0tjmlG/OJiPptdlZivRyrJGjokRIEiLpR2Wb0bnsQqNhzj5Fmgse+MAWUh3UrmXp9dmYJBPRaAyuRwrzdqKrYqJwoXlQdLeuNDLmAjomYonJM29W1nGHEZtGqmIa650So5d6VVmxOFA3rx1KAP/HXi16o1aVQfcRLppFfiaA2n3E992PGmqc8xzbm2bD0OKYZAm0MvFtytUdZVQPibnWy1LdSOGVJzBPW1kxO7fld3QXACRq/j8WPn27u4LF3eBHg5XBoNWdMnci4VKkRc4vkeryCPe/hEI2BAWtMkDwDPIc6vyRfMU9LJ5suKin0vzVv3b1g9DznMfyFpqHz9RHpQEfEgqcvfKQTQCe+e4/gXuTcrLKZ/Uvs4BQrJmi1svW9UyJHcMkuSW3RzTrT5T83CFFEcWe+zYbD8qVD7/iYTZecHesSfW/mKBHndfKE6zl+kZH47v75izz+2OXpYtfUl9PKtQe0zq7KogHZUJACLbHl5mL05kC8SySRht4HgyFyk1dHOTuiniBep6SB40W6+2dm66OfTDty/s3+o4tootkDYborqQY8ehNZS/Fdf6ErrFc9mLkYR8BKhJj2eem9lkj7q18busuv6tPr6XWhBFFFsvSVzYG0HcUDWKjHIAmi8oute8QVnHwKkTvRKWJmYRCvN4unLQdc9SFx7Ks1TA4kkPD7+4/7ixudnNQEU6B2Hg98fEN5CApf/UJLoytAKnoM15lSZJz5r58GnDF7WNDQ57Y7qhy4H+DGzW5A4JcZIHVFpDDrSmhsDZ5i8wMyRNO1tHxNjkCWopeuVh7Pad3MtnqiD2YH8BhCtOJcZzc3MT4ZY5vi1v9WAWJAJjly2wuK4ziPSSdDmzCHNxzyKSxnQdmhEcAyZoxaU57ZbSSWUjCX1BpjmxkptS6TK9glgqKUWxt2HOLkrUGrKmnD5zYUibwwXWJ0gAtbvW6Hibp2mkCG/vyS5tSZIHQiCkx4mlBAy5qYw1dECKvzX6Eom0zp6b5zHn7stNCXLNfrWqp+pHdBReXwQ8Yg8yK4lcoffI0SGZOOS9Fwbwxf3m+qd1KqaEZs7YAQ2RqKqwIOI9hHaxlDLOqnudsjdgBwB8V1cSSMNFDoY83Ch7pCxco/MBwGTsHOblnYMsjDGKGsbWaHTltsiXPQWc0UnkHlRQicdJosPDikLdIVyv0ioSkhcqsD1gTRy41XYZfVLZsVm5jQBmF4vXqc6UnCtCuJBFY3LzKJxKoC0rwRRjsJ7l2qBpY7v7OokuZCO7pOJlj1mRPFpHY9Ixdw6so14SaQpysc13Q8GfBez2F++G6d9cnK+kCqFGnr3MjSWy3JfZvWdNLAsw7PMVXWO8umOt7m/1A1Yj9YPweHEcsRLxOHZjc96HEk8bmp/UNTkko5eRAhWb96ZJDsFMtIhL9jwQkbg8KJrj66hG0JdqcKqNDXnJCfj55uGG3Y58BQjVpNkhv8FYAqmEp1GnQGpYK7px6s5LeX2y/YlpR/c4MgmQ9jD9gnWSTq4mHTGjL4ip+nxjaJhnEbsT5YythZTLG0FQx45czin18tycMFAmZuFryFkFwhrOXE20iQyQp1MqNJ0zZSqDd7RPUjhcpqbAGTiGFSrqev/f58dXUez72VYByEnHoNUXs5JDRF3erfjZbz4Bcqg8NQSR2SUdRsjQM8HuZ6RxnLYpV9LtWTOt8Y9X7GirgNT3yP+eP5QfOt5w8eH66jqlCMTjjDjIhdDZB4MMV2w3k6OK1xQLNQmH3sxr/L4Gs53MbebauexuHtZkZs3kCd4lRwMoT728m0v0wKGcBC5JFmJt99OENIHrMtVDDBvfkGTfvUM8CDHKgkjh0kK3krEk7uL8lcfwG+aI/mvLG3OspupOaIw4DOb258RTxq0cKG8dhuQh0NXa3rhq2j5ULl6c51JV4e3eMZfbpcaWqB0uAgmkBBhAIfN8EUW443OgdT1DhHrAIYEPFj6+Cno1PSGJyaSoGJ2J7FxUts9aTpu9fbnnk7mlbqJS9Ak3c3SY6za61X2Ky19+QWeKX1zfkH/46ww+rq1+qCwgkHnG2DXt8JiFCylw2rsGO4pEIJRI1TqmSW8q6u4ZqMfHDdX32ihti1glZJyAnqmAVBfEbCZc+oN447FnTHOCjCrUxWQP/y7W+JEzb8nqKB1LansmLgP2+Dy0yMQ6EyZFRLREYHIBaQ6P4BiejpH8IX2IU6O5uq9MUHCVHNJX4sTgxq3htJ6yQF8UEqbOrsLrfApGZZI/Li8Ws4eTPlHTAXtrHsxbzeGX4kuPSG9repSWKB6ETDh4AOSvWByQ+FYtuKTx6/tN1Q8e1LXcf9RYX+8YuegETSQI562DU2wxzt7uPnDNJRvhG9SEL9NzRmokY4CD3LvGgW47xwHrKGLNjFgDvdbIBu2tvBMjlbo+2rT3kyJdOFnDEry74cK8JPqcXf3kIAC3/5MDtyfOwDSKE0td7e77D7gcbZW1cwbFQbLPBpAVgWfnbq4+cWTYINVgtwt7Gl2yknErMW/3rCJ57sEBTjbRnIll+sn+T9tm15G+SDrh2cFjeyiaJV3Dm6OXetgFfqsO+VZ5I93Dpxij7PfKmqTmRat0h9ToM9u8sP6AL3H/58Qavrn/RX31QxXDzAnos9EXJNfzYSaRey5hnm/jTliFK0p1vtL81CV5Afd5h3ltxlC2u+eTaMlVjQLy4/Kk39rftPYyVmcEKlvUuymcHc32nfHelqiTTHheoPKHOlut9StdgdbzxK3Dbvqv3XFCuva1F+K0g8hZtoIybM4i3S2+PBuEj+z5NnEWfRAJh0LCpnQy25u0I7vm2JYZPaDts54hM77Vtmn24brJTpzSdFDLaeIYJRoTUXsyZk1EpJlmHvGg3poH8lZifHi0MEJryMW74fqLWtBSKUCySPSPs0v5Avvyz57j8451e28bAYTZ4RXcr7XPSGy9T6hsqaaz/o0KDxRTCALXr7ceMCEXQ2HpdVKl38yibBG39cxpyqEtEzF32zzxQMILSOChkxMQ9xpcwi6NBBChl3hpjWfMWbcemlhPRGAEHhSHHWGg/cXlySzpotl4j/aC+Mb5tBnpJl2DNVSWHWDO2TjJLreb3ftE3JmUBAvz3HVgX2yP5ca2lHjASUNFEDWH9rLJmL06B/WVFZRiFjeDQU1cuMZkxSYb82DDRLTCBCnfpLD+7TSiDGeah44U/DGjE3IrJ8AhdFShGByZAIWYOp9pw8PBfo5y6y4202sCQxjudyYJjPbCgYgHxSQe0JLnRtF0PGkNtBP/gd9n34UOaa0Q6PWIcK2tiP9RTr9XtBc2GNU0ffNEPKbNri3RX5T33rk52InAwv5dNuZL3aEyZch7jQxaAqCXejRmI2XILklnHoqpqNvpl3T6wBKgCkjwdHSHIOTqLTwf9fHKmtT1hQeY4E4pkyD1emGCSIDUlsdDFvVQryUetwe9SzOb2MDqJGyCNANHshTskVBiwaHssxlRWlTl0BmiEdMgkVzupUSizHTU0m4OdAMWoqL8oYq52IG69iHFk7R1v0iam51TZqy9DIHmXVJvA+ZwCs9Ijz9duU0SJYzqbD4xezL20uBV6EEH3kE+B8EyFlS10Mkre9yq0jzwhOR+tlWHvI44XzTWP2xpfPzAiXAUWwgOlkqvp5Sgwf7c9KGWq7TizQpMKQhUedCv9ioKxd1p5rKdFDL1dUzTUAFUyUgj5szcnuLUVEMBUKMlLuK46trOzOfbSAm0OH6ZYv5VGtZbMRFiLQ9VYpGxuF/RobIKpSUjyBCZnrzMGjI5WTESMe8pP02iGmIvNqM9wB4hUULDpLFKs9ke4nCgcEnw1WqxnqRJlRKSJFCnG9bRoqQeos0lzUVwVVeBrd7lUJi0YBdlRBW+CjE7foA8ey9fXqba7DRJKM+uAsNvrL5mu1uveaT/0PGIuVx1PbJHNdQ8UkTohWCTeD+cjZpL826GLvaqkauYsrI30qFy2LErwr4L+PYtqVaNvl1EIq0WotnOAdHrACxCs0vZyI7dsX1blY+LDpnDXliM40dqbg1fno0pLqWcJqjbrn54ZHQkoRk/n8SeyyKmX+a2OqDLxHs8QrQ6l03OKue51TmJziaEAtfmOpVENWkeys7iuL6R7IK7ck7BF5ZQMh+LU2Y4jXGJf5VMBDftCbiti71VuWXIDX5kyhxI/+20XzkNkLKVvpDV/+10RkGmZxMRBwwfghd6oMb0fO251dvvOH/025vtRJkQRXCWsCY3ZAvhdzO/qzvMuXvcKnzZ3epWfbI6ztTU1tc2t9QR1nxV/VRl8iMJQxnrkUta2K8SI9zAz9ISJkGh6/AmL7csm2T9MpJslJKRmCuLwR4j4VJ0JWr1tZFkFEdESmLZTp/kxkks9oomOkzbFXCsRJo6RSrViN1J2sGROXTMEnRYiULUs7AzRB50HcotCJY315ld7iLxKQ+LzEj8MjUJ9BBK07WOgKO2NdoJkjVA4KI77BPGa2BmZ+700ajMyyTWyY9FOBUqRwJrVQ5gWcBwsp25FfrM4y6TpEAGjpKSiIsMRwQ89vg6YREBifN6Z0jEETdKSFjDaYkbptNE7em/yNlDjbdWhbnBdWkmBmGyc0dADGP+0oieB9zdd1z42unn+va3XsWIwHdvOfnr7tfWP2yqVhEanDTOPEcWMVkVyYEsv65ZsxfmLCtfd8PZvg4OK2JnoHCJc8PJwWScD++V9bqDWhDHjgENqCcj7hykc+ZGtxFS37WqTwM68i6sVEilQAJz/FyLz3PLpCozGulNHJuKn5owwrkfvLxygkquwURSRPjLmLbrAbi4cdOq33p4l16CpU7qgWtKfJ4JRzRQztSTkuxp5t4WbhJGlzRHUIjjzHOMklDYQJDyTKcgGTNM2YuBy4tZe2LaQK1kA7kHeiPIUZTqggwfP6eJGhUVBuLk9s7B4pCVr0d2y0WW/3H//r//2x9+99H9X//uoz988Pv79/9PL5chnHAf1Na7geQ43ZlZ5J7hiFYoBRwHAJ/HA444mJlWaFAaFG/P0nw0yHf5012KfowfGkRls2frUpYWCRG2Z6zEvHRtbhMjOikIwdz5/XG4qJT4cSEcQXs2cxvn8FWM7MBFxSEuZqq7IIQ2VwLraOausy1rMXC/vjx9fnk2jEUl4ubZKYIC2GWPV+Rl6cVp53DF7MGauHxCzBhDFmv4+HIqS9dWIyHmLFrQHpq9UbW1Es8xOmGetmFjGYq4k+U0BNbMgcos9LzjMtOXmxmSr+Qom72roIIj64BL2xoSx/Sk5Xo9N+HEts0P4opxaxm98ZT1EAt3G1vlXV588tf3v6ptqPsvJ9s79ylGQnFQFWv5gXXUlTsbvkzPEMRCfhpQrja/PH/zpTPf5pd5JGBz7pUkQB8Pksn8YPZi2NrbV+iuUYFIT3YQrmSqEHNy3NzuNaOLUqrF9Qy9PNtw42Hs003x6xYXfPa44+RyJBwPDnIt3o7soarsjPDlxXF57uKMjh7E6yT5LD6cmIZ/leSi5bK+UEnOe73UUnxw4OVLDGM1RrIUMV97KOriz+ww7fVlepCTDbazG/Ykp5qAyRK4fJIx19vNnVOEBihDLqADq870GekDl6dTuXiXBJ8wG1xFaqj2HhJRoMAdMmM8BRuydntgfzk/I4lMZRTNxs8DkkOAOIz5bCj38jQgq8EFZDJqb/Wapx1EYGE61m4VXZryp1///rf/928/8BOV2urmFiIsSltK8IX+pj2/KviPo8l/4ERMdzOykZo5feY4m96VnKnhK4SFOxHcor+RWXZq0BNaugyiGtnePRwx6p+VSxZaqOnsqjWpGJyMZU92c1i4wimOV89tHKGAnZ82wN2CZM+1KbWQ2VWWUgdVmC9X5/MsNvyhQMzNzY7bla2YQFk8kvFwu98+TbuCq1Z93R0f3sXsHiqOx5wHdyz3rF1fpaIiO0RCN7NLLy4zmcuzCQmek5ts5N7NTP3YNk7/j80874LYdJbItnUJXC7TeyTGEg7aL8cJU1ww/e203Ukgk7+Brfr2udtOJOX+FyRXIONcg0ocoR9qeKVCUbL6dwmsYL18vlWOEuU3yaKqS5yupydaciiiJ/DlRUJmME64B3T2cgUExn/ancvUTHYRZauyB6iDhMSpbRlrv89zLVcnH1zhkGHrNIRf8fqUMA+d6Hi73fUym2yXoQpwxVvI5MM5rBPEnmcxiy4WQHi19rheLkZlodaAJKuhrTY+NcyzJXtpDTEcvCx14GOrUlIakFxcdSdLjMTOcC0RPv8wzQ3uqHq91AOxhFgGXrJtQ/Ar47Ot+cd6+9Kqz6bo5+42tXp/6S18u/+w8YtaVP/5r+prNh9iKPGi0Xlr9RRh8bPL5smFCkVV93JOHsnX7T/E9lIPAYbiMJdw4dWE6jWd0BCAdwjC9vQ5yiRF5i5J4FAq0lV2wulo0RWniUFvsvsuL5EGOMd9K2b0RW7iQhcd1Lc8cnaX6G5UNBDkEul4jsjD1RGZkeZRZw93025epg5wahkiMl1cJ0n5BILa4hEOJcNO0IBUpMtU2l2xNX5h9i0iFlMSMjvzNVMpM7GugL45jOCOvl2zd+THtgRUqviEuUh/z1rTo2Kx8FW9dnarVQdvq753re4EfHhQ/bSmpa6x4f6jxqfNtdegAhfSVSIlFI1+gtNkdnGAr/DKmPgXl7wRFUp9cuXMJFem1PisQENprbi5oqO9OABrdeTiMg2vLYnpFDLgCANgTj0jdu+AzMpMRQQFXNECeWcIqttL+s7LuBBVOGRcWLx76GFHmOIr/1XlWgl1WfIr+xLPImF9ZkrSPCiZYuNENp8wFg4/mp4k9eEwAjG3rRV4A6ZfGD/EQpJ+oajUkMngLjA5RNIkKVbW9AxcPoaTVuRAKBORmr+2DQiEYOndngX16KfJR30xuxOJop+7G9V6de9adSD7sKHxSW1T9StxQTZVnVbqb2vA7CX2w07IZao+W/nNyIIWejK4ZUhIjnl8QDIcTFROx4IQp/i9ksjuRLF1MH/NmUM77uWOI1MCG54TEqCqw+XpUSCXeg6xahAJWome+PQGHsAc6DIHl2AOjKREGBQhS2XM9DKLIQ4ksS74AVTc7ZFkJ2raUVJAz9w5e7Jeqs1eXc/NnFvscqtkPR7TTBH5mEDkw/CgGZm2ppLmcCcKAookOLhNKIuBoktwXIplJBWSmfa8ca9uQquA2futOnN++/aZub5UuL9mn/WT4MRG9aHo2PNuPvZK5iu/kQRQqgUZnRj24Ia5fSQ51RD1mV7DHrPPVYDQ3l6bvzwbsiKTxRWw9lg7qcuTLuGhciSvowEujTB79xQBIEl/OyI2HM89jM+BVCCkocyeNiI8BWFxilcCAfx/k93iUyH5kjyD04GSCtgYKXdsMjN8tH0k4FIBgfQKi0t7gsx+Xy62DtFGTmOk20zHlM1b+tHGVKgylMweDqngOL8QoG9Qq749rfJMIOvb8eZHcL65r6UA9R9teG1CJjOPj51YjL9I9kdOOxF8006X+ssASmivkm9mYoSIfJb3euExSb8BqYicUOLytGviL40PhpavO9r6ORZPUOpDToqe9Sm7vWMORwX17fgeE8d2FVjMVZXETQcMgN00rGddVt+qt8mQ6FSx7aGVrKQe3exkv5dV8dt2RTtJEI8ItXQ6F9u2DlY5xf0Q0W0jHKoMBg1rhvTleXMsmkV9ocHL9HZWEoAQgYLBaVSChc2BSRLyCQDAeH88ib4trTr0Wl3Y+Xe5rv6r2qb7j6qbHqjQ37xtHjuCvWj1QmV4CfnNg28S5oNamiCdvYmiZU9n2C6/7PBxx0ZkL7SbKxwzQ3DoW7RfeLFSmp3HDR9UUrxjHZKPRDe6PHlOO5xn/5FBshfj9no/UVyxSLF4P5+2F9uuSv6uYY8o6PCIbyGTJ6h6PNOJqIlEREnvU3vImrWwIkmJJIzb6m2zEr0IKepJuwYj0vDwLRvJZFaQD5nkyY0JQhW7IsRMkHByv48UR1+OJ2dr8gR7eehX3uqrm5vv1zXXVzc8vGaf4W66CWlUVYDjEggq8jtUweQ7HLwZp9Y0uPFtQxLnS/W6gtuh4M98le0CUq2wkM0E/S9BFTUTjLbpYtjBsXanuEL8eIE+NteG80x86OCK6Qa3BicZEWRIhM6t7ii7MOGDk1RGZVchvs6OMXTa/AcdXpftQ6jUxTQdd84Lk6RaEehguGQBT7nASSB4DOSM3qLqVNsMKWeq3OPMkLumy5MF8zwGp9nYuoBAihpqhqiRXNsCUaJcV5TQTXfjpZ6Lfi6tWl3AkF63F2+Vt6q4ho4Ijxqb6v6L5PeWRidyL09+v2KhUCFjN5Tc/UFjf5+PnSJBGPWXvUiY5yo/ldxTeiYXoDYCXgbp6MD+MH5CD13WrUnnYt8SIfry7CLb13HV/ovNSZzq1EHPXgdzF5tn3CxEctK8kZe7XmsUFgudlWiD2eZFUrQ5URw9nW4i4YJPUp+YO52S5sOMpAkV1eJjC+bOmW7yIXleuhU4wS48PCIWILGIQbJjaw1MVIdaPRRn21rdgVuvwr1V/+FDiwf11TVfNn9d3XDfTduRb98ZIb00d9KlkjLxjqkqY6VSLfGNqFHhR43BPcOMolx6dneThOLs4QDtAyks7lB8nReFwj8cQWYwkWG79/OqMjs2Xbb9K5kcnrGHA/ZMj779MPqsjqC28uGAkgkyI8LRWZabyiJnt27EkatmN4mH3D8DT04klQNpGDGR3hHXv/X8MrNip59bs/OimEElkxX27EvUn9kbxZ0h8+7LVK+12PWqZVsdnXbnkdh6CNrEAPSYZ30vWvUvtR80bOTEt8v/UVtf/42W3Crv6DPtk5wGXsKrcNjJ/fCm/a3wlwJ5sWbo1mZJfI/ol5NzNuI4SYmysUyupwdVMJhLuMee7fpsuWOSfDrB9Xan/Kq514dLvCWRjptFx9xGOndNO1MeJ+ed1nlEDPMyKRDszCLCwei4OnltlAMcZyoitUtfEBxywbzhZ82Xipx/TEJO95C2FyULZjolpEvOi89ZwA/qVnkkU/HLaE8bvqR/mp7WNTRft2vaiIAQfP4Qu6nZXsuu0bzyI1bL/GdzoA/2FvTNB8NcYmOLoLqEOCGCcnDJ+CFmQGSfnlHRTewvYV2gCvnVnTxLuJUzldDmXPYBldgVQDmhFLOLEp4iYuoYF8FdZ8q50rPJac49ynTnOgyIa5Iq6pxyw2DFHC+ZSzUnSiQ1S6wrLh9FBXZJBSLBflfHQRADQ9nV3qk9wQXMneHiGWsFLIOruH24xjtlAJYb7PuxuTHDDoEpdnbogFGQAe3LD+LsdKtar7bhntOJsKjAd2999t5bX1U3GR9/8Mn9X3/0r7/+1Kgy7r1171ZdTS00+m/gMXKLo3fuP2x8XHvrTjh45xZLiJ/dued7cethU/UXJDXU1Nd9Ttyh9JXt2Ln/SSPKC5V5jfLHZFcp92eJ3pv/Vd64xaVaS/8r52cDlzYqDl5tKG9QydTJr1726lYtjzii+H5zCzI9l/iWoq0xr50PLnoz0bMYUnmT01tVN3xVR4S53DeafwR31XUt3+RBzvdGX2b41a14RnVNAHUo6F+kPmNnZj6A+Vt8Xd1U0/SNb/L3nM/0YYp9o2gvbj1qJN5UU02LDIWu4JdqU/20qbYeFKz8VS2+flTXQlvYiMjnCt9YXv+3auobnz5UWbzDOk5pbdyhXtWAY5QEjloT/0Beyl0farh9+zq5voW+ID/wtG9vPa5rampsUsXIfWihf3/TZo3VX0JBaPBNm0b0fU7shBCgJW9p/iZIoPuosfHLPNTxN/JGy8N8F3haP75Je48VNjo5zHxTcuaZ18Y/mNuo5hEhUmNz3oy913kFxSv0Vt5KbjU1Pnhan79j2nt3GF8H6iv3NJVe9zKv6pJ/HU6jmtqGFkIiXNnVNeSdF7fNtUt1xs4f565/c/wv/YUKfaNd29KpQffalv4aZ35+4hvP36cPaP52/h59Df2v8kogleYxAP2dr2isbzf1F/6KoyX+7dDe3CLoVz/EyS/O21e9kdpBnWbf877M3/yy61upLKP3JbrKv715PXio4oNZfivkq1en+rXtXjuyM9Ire9Oe6/Xhw2GdOXnPrxxZP//VGvqLnIfL9DF9r650Ga54dVu9ULevz/xO/C1L9D3TXuQBr6ziVe0+p9PwqLmmGuhcEn7duHrN6pDen/4CieEePK35soWIZ0MetK/06G/rE9v8r25xamASgBiKPjZ6tVMf+c6XV7Ss//5c5cB+JLVTg3sv9Eza5XmN1GM9GTQPKG2uG09yxZfk9SNP89Lv5zfSGJ1vgqV57XzjqZzKJaX5k5Ln/jzC+TBwX/iz6IZKXzOgm9K1NK+V+0KH3OsbKZBWlL5ua/xpSfPb6jvkb1lW+rrF+tJd5s/S91IHZ9nrIONmXSzOb6XvhdtIRyMvz5+eig5NJKMRetJe6KmRyq40Ui/0zGyhEq2VGk+98mUMC1/pTG/lJMkKhf29abWqvDpxJfy3wCDvvVQZe00DtzBRqMxpdM0wUkEGc3lVP1I4xevknr93rYhPKJw3kDzWxnE6ecsnJup0y0/ffFTK186v6GovfLQ6FPZrSN6bfNKvD6srA8IGvubsTz5VSm/EAj9h+/3qBw8gxoRK9GHz3/pF9lDJtaoKgfeBOAl8kT+yT73gqHBHfAqV6eP6XuUNWnadPA66+ZiGVHJ1SGdLee/8nYdfqYjWNNY/fCLA09fpPfaWXBy+vsHjuuYW1UWFX4Fynju6sY+Paq91gPnaaDrEg7qmmkd0qJoe+6AN1VB74wiL4VdoKkAqHMz7ki7MJ8rkvfOEMz/08ps5u+MXYX1ZyfQcVEBkJ4SJZfYrDb0gckgyr22rZaMpvdqvM6Q/3xG4f35D92XeBEqvTkAbMq8xpLP8jr23+WHLpRVvmIYXqlpydWl6T/7G5Ven7L28LnSxovRNa7wSuFYWfNNKr3xS7hvFMWg4WV/ylQafQOxv6alM4Ve28QvlJa9uqMvQpeErdr+8xCV+K5iPRF3b3A/JcDgPAlfzZfiUSJ9wfk1bn5KYR9DdyDA9MAhAdQQW7bEeRFJcpjdxH+uRAJiWK9Fc41Zy1X0cd4Zur6/8wuezgGuoN37iu+DSvlDz8s3hilszHBx0DnNd+zz315t84vOR1D945aR83nY3GcLvrHX1C1+Hb/hCzUoHzDW7cWUDfau8ztPgyv5dswzfTZc2hJqTb3df/8W9a15fe9F9ZVp5037DR/oVyx9+/cHvPpY7lm8bnEKXEsJ46w4JB5W3mr54UF0QJq54NwhlN1gUQu7CBw8rb/0fn39eUQ3XxyctzZW3SIoJhY3yCuLqRkX4TjhklBXfCRcbJRV3wuUGfUl/0/EOB2/horDBn6xBHytELJAoc5ikg2BROOgMVlNbEcalCQ9GfYYN4vrhUoPOenGZQeJsSblBh7qU5nCnpMwZRI+61AehAUIVvCZ9jPLa2mCFM8bdO6XFRnHoTmkIvZeFDYJBedigddJ/K+iBM4YeBuoHWumd0N1ScCY/1GiQsBqktARwAbyoT1rJXaOi5E5ZiVFefqes2CBWXFpilJbdKSk2SovvFBc7Q+rRoz7YkYwTDpbybUQQmQXVmNUVtWXVxWpMghitjBg3/ltG/N4oCd0pu8urDLkj+ANS85EhRP8r9QPv888flJc8dNYFABnlZVgF4UT5XaMsfKcibNB6y10M8Me0egOQoBAi8QbwCyLBkRqgrOxhyMOAEgKHQdCV/5aHALhymj6w+/OnDUzyDOIfH1c/+ReSqT+pbnlUQGzs8W8f3mlp/O3Dwm/fqvu84G150tr6Np61tsrPqqoqbtJU2/K0qcFoeFpfLyem+uF/VH373XtvuZeTRZ83Nv26uoZ6ViMW1KqOqem92nvBzz4rdP+quvfZe96rkPsqJK/echsWPXna/Kjg25bGSry88zX9E/7szmP6p/iz7wrfc7/S2wWvtnsL/8O0H5KITvO+86Sp9iv8+1VdM5aBx/dkxZ9VBaXpf1Y5T957i8T5+tqC/yyqr234ouURres/i5pJ9fPWWn3nQeG3CkgF3Fv1Z62todq7he/Kzwfq53vOTJ5WUR+PSNEtKAQoaCL3nn5WWNPY0FLX8LT2PfldFXoPIHzqbMODptrqL+X7huYqrP4p9QuIEfQL8LiOpl/3i4ZmNdX36m7fpunizVdVDc336j4ramm80/CwSmaFr4OFt+XF1zwWP//qMxoRloLPSTAnZGh4+Av1vPBbp0HDw/cARfz59L3/lA34itb3Fv7P6Qiz9vV1FZOeEDrSpt+pedrEi3xPgE0/C7/FuyKSoRlOePIeWvGw9MdnNJh0xw0r8Z87xMOamiu9wQlHv3Np/O8++L9+/Yf7n3zwh1///o9V377l2h0q88VVZQ659jlUpWtfKANFpf+W1rFKVPruLR0DRaV23+iYPip1G/lbnr2qMs86oRsfK7X7NsdyWandsGn2ueu6YXPcdS+YXV/7AgaQSp8dRLPWVeYZOzQ75XWvlHnxunF04+ArASA2v+t6Vna7/C/fcix3lT4J3bXVVfrvpFyLmr5dngEu/6kY3K7giGvkq8y7rnpLU4MrHYXfVXf1rdV0ysorJnZdO6n0qza6PndlXj7tM39umrZZ6btRuKJ45sP4qtLoQ+z/X0Z967srLPGj2pbampbfNdYU1DfWfNrSdKe++pvapv+mqGZzFT2qa/hCvWxtvXWrsIiePBay/XbzVYJGMvHD5iqQm9//20dgjHX1LbVNHq9oeOiyirdlLBDYonoik/LT5REPaBlV6PgO/vq0hrAR3MlP63m4q+SeaDy/Icp+p7kGn9F0aZgvvy78Fu8fVzUXPa5uIYYtD7Gax++885jYZyG1x7+q05+HgrcL1AQll+P7wcowKD2P80l1U0szcYOihqLmJ/V1LQW3vj++VejN8gmN/eQX0syZ5hNMk79+UiVv7j35TANrwxPV8pdV4XfeaS4i3K/9y7/heeHbVVXvhtTHNOwTd5Lh26X8afMvm2uwgobm975jRtRc80sXfIXfepBsrnlPAPyQmZbaEjwCy7gWS/6lsel32KJrUeVRXUvV61GK94CaOThDfyppquGbV31665Z89ja18eMaPZR+3X155518JnePviqqe0hs21mfjpcNDz2s/IuLlH+hD6jLV3VF2En4yjP4zpvDO+/Iv297c/EeOEYS50w9fVB1k2l4J+KahWGWkCxkVnxksNdPHzhAoj/f87bVmXDetv6xqfqr2vrfNnzeWNDccudBdXPtb+7UNX9aW/1vTZ9++c2dli9aSEgmpfgPtTQRNX3iD7UOVaCvCD9biqQ0VSGThzvVNTX573OrO+ZYu3r/NQk8BXkNrNhRLnYgDdQ5Cvw/zT+/9/3xj21Ln9FfgUKSaOm1NX1wS5GHx3TuPmhqqiYANPO/Tmfm7HBuc6TwfffPSpKvnrQ0vKK5RM5xc/kTzYkQv6p5Kmr2rWcPOy/Ta/KR9gCfPqj+4tOqgmu/zc0MZdMv7N4NQOP9vAf0bWHRfzTWNRTcMpw11jV/1PTFr0gifFgVIGUcQZRbw61mtA8/0ulAEczsBdgS9cGj6uY/Nj2tpa+qCvCF3uKdd94OSErvVskK3soFngb4wes7p50BAEnsf1x7HbYG7MQ8upE8RByXjU4zI/zP2BH/w1mjWpGHvGMQqXjpLzWGwoa/FPIcr5lLK4CcWEf1v/wvXHZBS//3b76qIrR49TTVuhUUJBn6tXN47XitrQFzLGIlx1vt8zP74pSzWi2P4x9rZ6TVB+Nrt+jTR3VPqoBir54p3P1Hpu797XSm8rNWcwRZibIXw2ZkQx69Fgy/aWxqrn0tIN6wQLenjwmXqx8+rH99b4G/tg0XvF8p9QVaJaFZ4V/bRu79j9a/nSW+++znubnoq4epa/64tqkqIAVa4UluPp/UoUbQFudh8Y1v1ZPvtaq0gFz+VX2E83ebjtBtIkTuEL+qbZAhNl7qfd8B0hAF/qDhy6qA2FKkNFa2cyY3dq6aeh09bnxYW3XL2lrlpACPSbyqQrhoS/UXzay5Ew326CcYk9w3F34rH/59fmKfQ0W5hplUBjMChirms3GBXt9zen0PvYpieUuvcobozhdT9kYaSSKX525BFKmtb641aHCm2BhX94xQozOc35fSlsobGzUqUzQBqbUrQQC34EG/cmGYyQzCFlKLVmRS1eJdm8pGk6qVTFP6DBaVlVaGikKl+pTzi/1yIV/fZD1a5cFnuNcQUmINJOlkATi9U/QHyrivnKpRg0XBCn0oAYcZ7UFmLIQc710DGiEP3kibZwY1QeIFPq40khxm6snbBlid9JGodxRLlSZ67x6hfucdDwPA/XH9fuVZbfUt30yE0GGdnFHbGlzQ5xAO+wDLTbJHfaji0hW1Rsa/P+ZgniSt2p7OFAeDQYCdcyAjDNI/Tx07tXkoqvS+hLv2bCKKkxMJSYTZLcmQlov3XJ5MmRPdnHhy05uk8zlNtqQyWFTsmzFyC6GMCwd6d53a6/2+OXkChosFg4a5japQuY0L+8W0efGCzi0SPJ9MuUAp9mNbZip7cIJk+NRwaDjXNh8uqjDbonmLJzLgG0UoAp16xMNMnuc2dtz+S3wHMBvtNQfnpaE110795yMXE12v86Eeg5CFJmxFpkB0RBLxeg+/J5+5FJY+pVc/p3cVvpGFqgaEqmKyc1FU28HwLIB6FOwVWOb06oPXVVr3bqiUO/XTsLddGvbOOwFr5iAXX2/lf4j07k3TX+Dn9I+ilCTbFTpDhvxbRK9u37Laj8y+ZXNlw9oZv12sBmReU/UxjF2Pq/9SgPsc/tHUSCMXsFT6c+4yXBggxcsxegHSlfiPMno9YjJcif9Axqyk/90hHfBf6r+p1EhNa6siBN9dIw//qrq+5g+NT1tqIQ4319b/Hr3Xf9Oky8CQ+b9pwumR/F/0yDCwhPt1zX+qbfh949dVAT3ISaWq8GJcW71wR18YtC/8PT9KTo+5atVjafx81ZWne9uYu++ISE1AU3P8+ldPm6purAQVuGt6X7s+1TJ1Chd3+v5DC32BEWgOArx33uHf1BshknpGPwrfz7PHO63uaG0qRWlRnYPAtFSTnKCnWFSLL/hJgrombBf6hnn0pOqG4tf/woG//k0VAPg+/lMkCF0WxFvCN2fxhWjlnpNQWD8m9OrnRFakR4csqeX4vwuXXP2uQr5TJ6vmaRM2oZJ35U4TDsQfapsrMbU7NU2Nzc3/VlNb3VDZQifqDoGhUo6iM8v3JZemtk0Sw0bciaCILEVSAfnFFFFRBERWOvN0mU9u41xnPiQZ0TFRLEgSDqjUQE4+hL+2RZEKErkQIOVx1YT4EQqZr8UxRKGiEbRaoRLuZO/dkjnSpLIXxKY2vz9G3k7JXHLrM29u927JxDD71fXvj83Uczf23v2YPqAOJalRSrIQ00dOus/vj6XiOeL0hkbAVT9jdbjyf04ddqjc59W07d+5Fv/6xpoP6uuvGFauJxFiaGH73dOm3+LQV739dkGB9PHOO/Kv2MAcMgDB/BpCJylA/aTNo3h5uRr+txI9tSDIxLwgh267CxCbiVAc45133KUbRKzczzz6DoXtVZr9P3Dm80nan6+laTJa4R2HJP35pjRJfeiO0oizSsTFGe19EtAcpP7z+yUVRGa8xrV/aWmq/k1VkIb9+omoNEyB3nZBQ2DyQUZ9WPPr+odV19oKX4VvbCbjkVUXLY2fNDaBg6AvYhz4RxiH38Z9lXmolnlO9h4DESIq/ReqNd6u0omgvBO6y2RUmxeuQX9T3fSgqsBjTm8LGuW58VyZ2XWuPtdxOJmgM1Dht+4c3Wcytfd4V7yHuPJ77zsh97JhXu+8deqdvlE4CTelCdpJ0bZJgME9YZvon5tDxGl+57rGVzaMoeEBQx4oUPg3SFDHv0E+bCAaJqdf8O7KTuVfrb1ukxiPvr0WkZzXOip5m8Zv3rxpVzkx34K4jFjue/Gtw9bkkN9WUxImLfw5j19/dwMG/udXcXBhisLHb2lE5BVsG80Pj/+XsO289TELv8faOKeEdVN2u6zW+LGn09BTTPOD1+SH+ux/HyOmTfy0+nHtP0QeCVkV+3J2vapA9aMJ1+rJG8Vrr901mA3y7gyi9a2OS97lBfX0MR2gj34Krcd9wgd8wK7ermhHgD6RO2Blcmv6iJfOw/KS+S9Zs9vjdUt22nnjOkvm20XolR9VUffvF9B/5MDeDhdWXj9YlTbY++HKECuiztbIgdQXoRBXBtHOI5DCkc5fAXX3Dsm5WHv64LcPq9R2wJr0vhffUenINND139eDeyq1OBifoCOA407lHvFRU1Ue7Piljilsq2gqzFvvo6YizeeEfgkIC/SpFleWFPqWr2wm+aDjIR2ovb4Hdaqaqkmpcbp53/mj6JoeKvxQCpW4v8Wy8X4oiP0s9EwLDtlV58ajvM4fTDWvu0PDrNhioKD3vgfFSjoJrh3BXcZvPrz/xw8+VI6XX1beqm6pr26+daeF00+lueRSeuUyPeoUnHjU8rieeoLj3FtfVhqEKU9u3TFa6K+/z48ljD+VFwWRKfsiduvOW9z2rVu/eFj3lVEDD9iqf3r04N3m2pp/+mXes0f/9Ev6MlQUNJQrHmk2z1FaJjc1z/XB2AkQ2T5mRziv4wiSBveuqeor1Dzbsy+1X/Kr15WUmqcLUjTDmjqFBXB7zppOoppHatKeGLg8eW6UlpdZs4ucSS8yZU3GjD8VF4XCRWE8Ia5slBcTN/hFgOacP/H6un/6JZFi4xcPfgkmJLMnig/VoXfD7ELerTLj8izKNczjZv/8ZaqPUyntizjNHT/4JYrqENiW5qijbN90dngWKblSs/IuYrVl9HR91MgejGdHO8yd8ez5uWqkErJ2bEv2ZWlnTSbN6GJ24tzuPXHaIftjtz3wIrs8LvPQP7g827D61ZyU7mP1jlnRObkgoW3x5rA2Yg/vm+sJ1dqc68i27aPc5mjK2j3DAmfnJNccfUP7Rt+YqwT3s1y8y1nZ4aZ1FJfiDzQZe3XLHEpRa+T0fd5txyddlhpwq4kH0DbVDYdQPHZ0Wr6m2RqwDrfNVAfS+OdGN8y9l8gmc5ZBWZCRPjPywjxtg0p/muaVtL9pV/8+P7xpqEJWjG+yTUg5JQnL9qZp8t8fi3cqEoOSwLKydpleZ+Gi3+CCWguCuniR2jGTA2rLzUg8uzZKmnpufDvXNo+KGPGD3HTULXed2zhFRc2JHhTCWELfNCUCHu2qNTGEXszhpL3eLwcCebOOd830c0E9XFFx4TmUMtygHY7g46kLGOedHeYEruklrnK/zZUH0chcHCf88jfSyuDSSqRd9uK5u/ucSU6rTaZ6Wk9kLzZJ3FGNrJ2Ry4uYdZAh5RTpGjlVM9JDOchfGgiHuQQapCeaONL70Ih7wzR0tq8D3QgiVQSkwnVQEQfUiGh/oZrcaGNjs1zflkc2SgwzvYaLnK1eO72mExFaiFPK8G7pbc6+x2WAnLfO+RUKiVyGnDiQC9tOoPbT5o4qYbQ9l13uAlBeWV6xwCuaWIhu1ZF8Q129Aq9aHlNDrY6dXuVO6/G1tdUKvIpp+iTeUFmrQKuXpT7rePMexBeYxaRQ1+fybCy3OYAasRfbBPSggfrNkWlzaIqQxYOzHGZqY65EzZUZMXGArJ1Pm8e0H/1mupOrN/fmOjJ0aMyVSbCwFJL95mLbuaUp4NtAr3wIUXF3zpyfx51T33puZtx+nqH9Qp0K/pwOFep3ts/YfUcWofjC0F/bhnEpcrz01zYwI/opWalIbzDTMXpo9U2ZQwtEdpG4OBKzz0ashVNrcNTujYCsrXVn10ANZZ7UTIoY2RniDW00HDGrXM+QYIvxMbFs4KidmSJWZoCX+fkXWMNaxCj5IRbGHaKmYRhh0qEmiTDKq3IDGawnd+iImOlueuCgPG2rYpe3DfvlS6PCkPxmooChKmaqDyX/0mu4DmVyRt9aCz3E5c1M2t4aoQ8FLYT/0VtJOk3PBVI0FbBmzpSsKoURUzp+ZkZ7iHEDFUpCdw1ZGX0UooWmu82ulKIaqOb00ae/MaQMhxEOg6Mav//kV0YoFARMUI92PAPukFnMdUWRXzRD2xxRQgU+CslHt1lE8cOJ+gCHpkmNTBk/xErdGWJi4YqyAP2Pxj42h2VQJNG+E7pbjpFlKCPIlVo20kwXumkWigpJnVh1Dvi/t27fXCAKkgiCjLmsZKJuZ2aKcIioDKbwrx/8zkyeoGjgYrecBtZfGd5A+8QOE4OBScQ17E8gN9pgRiqR0UMWdhaGPoIclUYZEDEZg8mM7uIGs3vULyKVhV8vIoVvICI5IqWvqlkqo9bH9YxkfbJWwg6ixc6xp1Mxu4RS8stdggeoJkagD5UFgz/E7gaDxr/XPvjEg5d93mfPbNvplHQJflRDkvAv5eroXZpebUvzuyX/HAqWfV5SdjdcVFT0iwC3YBqf6TJKSsL/7UNCjTF7LYlLx+moUVHxM7yV0mIyjqo5h7SERDQCcpSkJhRq+bUP2WsZKUJGzIDwTIQbTnrI51dq0pCgpaGk5Byn54LV5jYQ0iEQN2Btoy+BHoYgp4slQk8hHGyfCMZcQ1JJsiHyR3hC2J49J9njwup/aQ4dgze0tQfAt88S1tBQ9mKHQPrOFy3vhSrMrRh4++lQdu25OTQiw9rng4RnNCwJQrnFM3sSSSKlF+mRJOHc9DBNR5GAMiJIWzGZ0oB5cmR2ndJEzb4Fey8m8+Gshhfm0CqR8mwyCqztHqWezOHBbP+uNdkDgns6QU8YwuPm6Ym9GTNXDnLP1qWgslB5ItBc8SJqDayYg/034lTj44YV68q2dWl8YEAODXxLtmNW/4V7dGjJDmiHo/BYGWi3Er2XmYzVOeQxLD6kAaldRT8C8GtYHAiQhGsOLQdQv3dhMSBsLSDnWsliGruxIpMS8GVuT2XbeUIXKSt2BBDy5Lgq44aZWHfnnVs8InhIgnSaqx3fRhbd8xO1jNlFt/w0yx4QTmFzOz+XmUszeO3wBOhn9uA5/ZQJ0DpoAlg8zYwg9GNizDCP9+gx0GCWpJcpa/woy8WuOJ07WBIpNoLiODAne1bvjo9uvmZXRk4Uy7J3MwQiu3dDOI/AVufUNN5//+1HRMdCOMCvEi4kSzlmwp0F4Bgjf6HifNeZeJqSoG6NnxsqUztkNhqJNIBczyBab84bP86Nw63KPNul0Wkb+YH0RKzU3jiQFlwnFlOcH2RhAlOXkjWgdbOobELsTFi3rCS7fW5NoshjsWHysbhM94tOZ29OolZ4KhKgZjQCQuaG14kVBezZZWTMXDmgrVZ1ewRI3CP+/5zOQDvxsJkec3vFXh9E5lbipCQYsCSgQE2LvCoT0LydI3vaBqGZdRqSrwRUcuDMgROsIxQy6KkMriY5zKc4sZPdG7gRZRuaYAc25mrUt7UHGQ3s7bxfOISPyUEBUxNy1DYwPWaMzPgEpb3jeplK5/UN4a97GsISlLceLImOymS3sFRCO+iUJ0dqnUyyshftRPNR0GBrylpctmJr1JjPVVxgZEWHMEeekhzmX0Beduemyl5cN8NImUxkhs4y5pjoRTUlLuYhfQtvoZ4+FHJiZzrN4YiaHjNU0C15FT+4PI+znspFtFwCET9SrGL8BF8Nztvj89QYxRYZZaC56TTIkXe9HfwJok7QEIM9LdianLZ7e1ic0cs66jIbJ0GHqqZzUbEFQXpGRnLauOEo/UFqobk0nSfNhF4vzQRvJM1szimRVJU7ueixUotm6jnojjbxa6pG/klutvg0jji4dxa9TA/6KiRwrQPRtaTiAf1Eft0blER0iiFG9GKIsE88O+O8w1erIXK9H/N80x5MCkKYwy9YNGfq83wSCaO1koeOiYizymeXx73CifiRVzuRH/nzP9PZRMGdsSNJNGy2H7mGJRHIL1OrpDeZXS/N0yEpVA45ngRwx9ykFSgLuOVLAm7K+4Bb7SsgWZQDbuGAgFvSJuDWuQu4udADWkZ8xypG2vzKmtQY8ArZsSblzCb6DGVQ+jusl0t0HgN6UuKApMG2TjuQXX4l4VnDpOKr4D3LAWb6ueqQr6Wu1oAltqquuviSy3d3L54tjqPLgDn0HKYNsCkf/qldZ2lGEW02bfGuxyW9vvhLyBZIYUgiFapgJAmQuxM3otYDw4aYRYTyEHUl4iPnFsVNhyZpa/UD7BFip66vudMurgxS79dXlpmr/vrq/TqlWAdIxiFCpmw7NJV7PBd9qM9IZLnHtZf1PtVTlGPVAPYZJqXoDWEdKSFc21hXIcOoq4WrQJ4BphNmzVS3OVtrZyz/Q7i1esdybTPeDaLQ50i3tX1oJjPZ4+SN4BtfFBPWibUYMT5QtI911GsJIAtAxUoAukwPWC8XRWLXrCupVG4jY61EkXKbmMDwCM0Fpt+2BeoMTC8yLWxVNORweYkoz652LOxdtgvlgc4mlGwwnDREA0MEcW1Dyx9qa542NcP78bZR+5ea+qcPa91HjiYGojROoJ4lJMgmkzJbl467pl1rNkFtgC7E7Hm+4IGxJWKPxPtRIWJ0jkWNPSsydAPI/jizqLiRO5YIwkT97GdbhAMMA73UiBRr4cd6xSixeTgm/t5+kpVdUYRx0jrIwBDCWOAORsM4eIabAxn78nTETizQoYZULypuOknHFsW6uLw1ROodOrNRO9Jt/BGBu3KiUYdZitKITanEeF29FK6UAg6v4TfEW21RAb0MFn3jGHbibGgJutYZUQQJ7UkDMNtnSN5HJRlUYO2FPssWE9KqbTEKDdOQW9nFVSYX+2h8OouzlN7+yXJFWVF5Eew+MCwCI+aOkCif7U5EOjz+byfay4neMMxYiBBwxeMs33WTDMVtJ3bMtlNUpV9u41uptW5z+CWssocpFlY2LnKpM5SOvVj0ixvFrxc3yu7e6H5pUX3ONegXSZgXs4LV301zZBY0QQ3ghZ9oN/7fUOhOaTAIldrFBeeM73SrkwiCECpWhw08p+ROsCwo6jzMK9ttRLKN8J3SUAU6grFwiY5fxk7vYccG52FAjkwJPkCHyG2OXJ5MsdI6MBkwO9rMTuLI7YcENC4W202Kpdl1aE6vB1AP4IDQOWqmSXYgXQnO+f1m5AhU7BlUQSs6j7V1rWqzLQ2XwDweLnMoBEplJ9ocMhYX+uWd2owSI4DNA+2AY6lBwLuxgRpl9NKHuFbp7oI1gpSqxdUc18qR6ZRjOsVBoakyej685cDnEntSY4tW3p/rGYCMRpx3aMDcviCQgqOMzGcHSTKY/SFGhDbbN00SCReu7gV41obN5ydGaTBQEQyEsLEXz6CKw+8kLiMQvgI1SJqbmA7gxonEhun1XHuMIB64TD0TZU6UGHN/5/J0Ru45rIERRAmMnbs9ibgDiaTzCGE3y+NGGev7fC5cEmFuLUMGWu3Jtfe43zLYJvrAmPQDAYMBK+W5jpTVtwrQ6JUDYZUhvTQ9yur4DVjfIBe4RZmQF0miIeb0ppRAMg82crEtkmEdZOcpw6ScWzy0t2BatCYOgNaOaEtnnHghs3acdDN5SuKTcz3Z228l0jSESZz6pMvsGcoezCuq6qhLCvgkGqdSVi/J8NsoU8yT3EgroiETE9JByO9dq1jPusylZ+bFCyt6TCoZfDafHZnxPq2F2Ed6owbJGKunWWJ4fOfnYjFf6HAsHRNdakBCALFAhHUOR0mRUpdmVt9h9vxcHmF6xD2MX336KT6QiAjzfBvy8kREFh8XdkWIb59ty3rGJo3gH4nudZIUkGubt+ZXSQZQwtEgE6mpdvEZGEF5p2dbFqmYXG72xgdu8NBHV0Vw5Osg0soZR/3HCqv499oHHzx9WNdoCDcUj4Xc/D4tBTFkY1y8djxDMkzAnOvIjY5BILfjUxCwu3oDQlWtGVJwUQqa1GVsVF+biOnEfyG9dO3L9NYMAjSEuel09tmZI7f1WFvqUjfOzSZPAQa5c1Bai3HtJQXEKObKUO1ZYjTKSmDPLi4Teza4UXQC9s+udYMvgPDoelN2SVm4pLr2YdAzZWuWLYf8MEXxCBDozkaakCn3vDO3uo6aXoODpDNxxe6EokA7p2ZqQL7NJhK5MRSEQeTOZA/+iG/a+0n0s7ufS6B9bnY023cmbVBlk29WhG7S8j8AzYNBvp9+fOj+sDNDpCqRsOBev5A6ZIRLGYaB0J1gmC9cfLdG4bIS520Fv1WmKL95T4kSjI20Gf9T0kRI4bZXLH6fZO4+hQdyz+ugLLP2Cmb7sQViUhDIk6fGJ7//1xtZF8ZmjbxR+MY8AiQfOlaW7NgCcUkZ1zkWySGS6/UTCArS30vaFjDxj9VfGCRqEZAEh5CMoeg/mh12Kt1mk1DOFJY9rm6o+7y2uYVaeYK5dJtNHkhhPplH9uLM7FtAYUZnlii5JhOIreK6kHRWlsdpd2GG8i8PhbsISmyehv0/cowJq2k+qm6qrmmpbbpPUNU0BNDogV53PKX2rEDLUloDe5HABsczIPVZakSaKz006k3tzKJoQRvhGFgSJS6JGwxMml0JUj8cA84pHecI1LqLnlzXKMnGZt8GEVG1hKdPHla31P7KWci/17U8ctWc7mkzPoc1x+cI9tbCIgmsuCvWrIrGp3X19d/8sZrW32CITU51HKh+UhdwAdQceFzb9EXtu9UtLU11D5621Lp7i0JKQ8sg7HIXAuVzRkAnh9M6HbIGe8WilIsd6DuXd4v5D5wYXLZGkM+vS+m6RnFZSN31utelyp6XJ3SAqZSxh8bqPolITAsdUsQ/4nGFTmwkwjgLeZJ3uOT1knf5jY7iQKfhTl9mzrQpHAbNyS1PK4rECztdAE4qy8O1ZLq6rCxcHQyWaDeO6H01RrL4XYfCf0By5a8NSHG9J5CI2RjluJowTmNqH9BbgRsuRLnWWEFxkLrQPDc+pDbAfwLQeEYcV0hZBC2R9uEyf/tfYcTEcu7ZWcA+i6GmG8usW/hUq0gq1d2sZJQEBPh/lIT93XzEU4NmK1cJyqeGZdCCULG/8a8xptxjRdshxw5HoaNyXWfxkygIVzifCIMgImHcLSNWWVqirn6VrYWIYSJNXCE33m5uz6Ax6XHpC+NXH/2e0O7Ebj+/me0qZejCMO5/Vvd17BQzqHHbKMZlsBjExdqlir7dNsT173gbwiGIBYwk5s4IdcRY6tk3f4i5Xudqj/lGYNjOJMFn10ZzW+OupZgdq8RuN5TMtfEXnlCgPulD1LtRUILSg2V3i0oLtctt4eEB4eBsneaC2PACiw+jELrTBTUMENEjUkO/zeMXViIZsMePrTaUYoasOPvsMtNlrp7Rtrq2UtgUJH1nfBPOgMv6zHkOZnI0N5Gg19bBqVFQHCoK3wmXFVXoUxShIiAiBZ/f6JKVjFuJ+ezBgdm9Y00sE3MLWEcRa2aEOIA1soHoax4x13Xhm8zytjUXM59PkkabPxMsq2snG31BLQw6CTST0pKisG8mLMwERJRhOiUB8D371sIImBVH8QfgZTFxjLOQiBL9N1cOrL2M1Rm5POm39jdvW8/6cOXTRvQ8rvSHwR1za8qc7cke7gg5hx13H9YyXLcMd9MrdQV+2oFrp2eD9PwG3OrHmXHPsY0rNG6avSPm8gvaQIICbvE8eW7ktiHHjY4K6d5CTnXMFKLqE7kN1nxDIQGv3pmCLWoQBkFxadDvj0n9N4/XoGVEnuF26mKbhDOFrNmeA3PkLPucTuq+J7KKFK2LpawuLkRz0ytizrYSm6TLyJkxe5PZ9gH5RkTWAnNnyE4vFYrig7UQhuDDcrDwbGcv7JipiH61wAohj/+bT4zQ3QpSVz/+xCgOBl0KfXIkE8gedcm4rCFgUBGY2RuTyNLiCc0MBJYtoDfzLVgz7JN2UjrU/eHiKqw271Q/fvKe4Ylw64vmbCzbuWsu75s7u3Zm06EUPEGERP8x/KkrxzFDd0jC5uaP3aM4bAF6MYa/E0mnpb3VK3Yd+MTC8nO9YCgoKpJDnnB5mRnzczp86godPG0SPeztRbAM1tDs5xmiyCiSub74UyULIhgKaiStwPejyxGU3BtUx0NhKDu8CutWWHEIOqTwoOt1pA4H+yHR8gGgxsTclT8aN3IFipBjymPxoexm4sNQ/kxJkc0eJ2W+EBdSSet83xzaEdlUmdBJnByY1PRdDoISdZyQUPR86tfebjPP4EUMFsPqrtqN+36cAASCweBtQ74JEFkBym3FrKkFc6dT3fmJmxXfTmDybMbluYu+mk12m5EXUO2mDgmqbE0Y4ELQc5i+6LSRGIgvD0pSPon1f20b/GvbkItKjkMStVIylH5Ngt6Wu0g+R4Vz0rEDBI7cxEVAzrn49MCHgbV8EesQE8D35Nm1ZWtu2BMSUKWeZ2+lUgRbGBVPh1jfvImvwaa63hVsgs+3hlC0LOqRKAkcFnkRnjii45m1vmmedCkn/u1FR2p03Dh7fXYq3SdA7SLPQwZ2ACiWLKhdR4ckCIpsZmdgBhbPAIy29dycXofdiaQOKWUu5eNJkshGk+ZuP3HyhN1xkh04ynZ0i74SID5uD0XNKJ3TKAz95vaC2XUmyUNyGxfoBbbIYy5pneqAU+HZGLE/QR6lusllFy8b1dpTKSsyJJFsnrmEAcRmmfZrpeTify6tJnBWPwjpUrIryAmT8LyU0nuQzBL9BCTjq2bDXCOxeYp+EN5oRjLN64GGLin9mRUZJoL0/TFUoYH0D7FQUXnYSi9dZo5pgIDKQ0MaHGmpQB1ufZnqs+aOVK+k78HzYnjw8mQHP+Nxa3GZiAn1AGLHkfiQm7eXrMixEBkzepO70x8T645rOomXw1GltEoPLEe6lEojTsFy9isiImWwv4lr/MmM2B292cUYkjwd9eEWZreN9G7FwRPLcOdxHjL99JmENL4eUk5L9M33x26mNOX+P7MNXWx/MbtzjMrfp1PgsyQXkSAQX8o9n8wtdcuIdJSyhyt2/ylCPuCAF3WMTvpQFewx1X8qgoRY41yNBPLlsz4Idokd8+TUPDkQ1i7pm2SY7MVxrm1cf85aI8sIuC9hKUH3wYiwjCAp4uzucXvjRP/4qjPvP8CsylnH214BPDRi59OAhZiJihoSR3jeDL4/kSsOmCDYvA0WFQq6hCSPSwXLnf2/gWqr8EwurD0ipp9jjXyJxzXGuxtmL1gikbIgYucgPQ7SKS8mtm7mZXEX33Ow2/aZ7PCZ2wV8z0V/9seuBPQYlUBeLErAH3bCNltRD0MyQQa6HCC5qeSi20lFtUG3Xk2Eaqo/r7lb8SoiFJcrDXHZE0iJLU4o0yupX3RJpnCjq+hxLwrPZ8Sgo8gSgc+VV34IxriG7MvTFZKvTTCsHvNkH/4CCykbzGKQ9DiYl4m9x7dJaIVi0xYj0ReOINzV5en05elBwJqAT7CCUqv0X+nKeOzPS+xOvf/bWcKVQ5deWP3Ps107VmTTmtyibiHd0n5PDNA0XtEfCQj22g5hjr0dcyci12DW8bG5C3QMmysbl2cXt0NW+xHIxBYxhF6iSvZkzOxpM9tO4csKbSquXARSXaRTWbE1GLy2+0k0V4OD0gRpLAAs0p1Nv/CMcnv2ZjvuF0e3byTGr20ZMqmAzAmIuD1gj64hEIcv+fLOsOd0qF0OLs4RIUTQDn6srmYnzuHBpJvsA7mpC2t0lDhcdrA3YA/GEQY4tCciv9wJA17DEbH0yKDZpPI8MYmziPs6X1aqNtiUVREpSYYk2RTBcyDscUFocT43whUGcgYK5O592lLd8rT5k+qG2vrPPI+NZfO8E5Q6nZRtVa2DpHwEQXXPu+zMmtV78f0xaXG56U4CORMNhTBrndmBZz+dzpYpcml27eZSyzDZcfTO98d5W4Fwqml2BYq7dAiERz9hQT9VVf3TsxvT1x9npun0/n1+KmLA1qrNzH/RFBFneKKL0kaT+h0YwWd5PBOQVHvZtfZAefiRQYoUemwbJdLMXt9xRmcExt017Pkta6bD6pswz3aJPbNWTuq+YGL6xeX5mvL2mTo3z5Y4M9I6HJDb1mSDpCWwZvXM6pz/sXe1LIjbMFJCLg7NoZfm+EoA/8TnRBwjTLH3MxzNFCil/4VLfxYIlf4MvkggNqcrubZRs2fob6f9cop/iCHZHJENIjn4nEcxytwbbhLmiTKLIAuft7YOMz2uAy1kvXS8C3CJRx2H/mh2k+xxoORDuZnl6ycznibpSeEipCv5ziVhC0MAwPAL8Z5S3te9N/UR4Gt8xq+hJO2SPbHqIprxjiFuftb4EUnVPkuKCF/wgdyOZDfHSPgiocohBRwMWFboRZllSOV+CYkpckjorBEEbllRyF7urnE/SVzqg+zFnMwClzKKKQzQRKA7RCal0YeX6W548W+OWZ2kZRHJz/SYo0Qq9mkD7PRzkm5BM4BuUD5Px6kxTycCO1Vi3lwdoZFvBKmhBIf/+IUB2J/SDio6RzEvqDJj7na4IMsTDnjwYV1C+P7YfhZBeOT8PskH6r1faJCHuuTABMGOx0SzYQVvBFcwB0lShUmcvUz120ts8j48tk7gcZjbS+T25+hvKBbHyZ9Os0og+dm9a+YpvM9pb9uPs0tbEooqzI+eDQ3YB0tEm3Oz0yRmwR3lcIAjCnWaFaK+rtKskhu6F2EMid25MhJUtfiRmTnKXszTH9nksbXb4Xcp+v0HvzVKv0cg9wfUurxCwt5Vj0T8i4uDIm9xPJ/X+kOc5LvF+c1LJNyRm69cZs5edxtJOp01uKrPV2WM6Zxhv1b4H9rbu2Z034xkxKdMhfu598oyLrsxcJ8/xIppEj/ESvi/pR57GmVPuwG43Q9mSKmBE2X7OII8B5esw5sEE/2YkMhj3nPr2YYVGVWxC30LhALgBvnSHvYVroWehyBzZU3YXp2zEknpDKg5Oss+ViQPzcdF/MON1e0wvGrd63OkwFTeG+PEZIhG4ClINimDEKo2LuzxPeXXkL2AlxBRhQ8C6L0nI+LsZWYV90F9cbt9gC9U6WBOImAGQSLjmdyLKcRMccwQxyRxDH5k246tOTT6zBo/t/YyJLipRbheu7dDan4YmOSUtlVrYoSARIo4xyhlEOrcRYpDz42oz3DcUKIkny+rbZPmmU0mif+JVTnbc2BnhthXMI2QzplO48OnXzgUm3dDDEwEW+9uaLfD3D7JjU//2DZO/y9QsdMLZvuQQTiuxoqx4al7GkakqSOOwoiakRicjWjQmU78zaGCf21zgtR6X1hDQ9bEgSdw0ST/TOj4Z46KVDY9FumGkpeZQeXGMtljbsXkYp6YmjkUtaJzoNIkTTNByXOalYfm2agRYiceXNcCBDeDaK/h2gCyyTkYiNlDmC/Kx0kO9JkncG1QUnxXk22mBu3FbbcHK7aELMLju8JKSYBEDBzxO9a+ER9Dysrcktkza0YPYTPgERGDMLiDQJjjPXs647hBmc87SCbOxTcDrludOQujPGLxuB/ncw7HJDbHQ8tYsKSeLcGskxoU/zT4k6RSdC4hVm9NZDv2aMJmbPmnE/1iQ0hQuDTMwQ7KOUguyxUZZvIeIgolOUyQq1/Io+sVVAz3Q6WPUx+XmTGQEtJnf9X4+HFdy81MAPOGaOn2y5eX6QFcRGvUWU3TocdubLWo92L+B0c46iIBVuMI8pXy3xHPNFFQ/IMYsmy51Sy9y1wgCpd+mFXzuUKVMwu+8FXR4bgwk7kMdGTPHD7xX3WPqhv+i/73Rend4Ls1TbXVLbWBfPW+pry6tjT8eY3uMBW55rpYRew6LOhpc10NgbDhy+Z/rrlb8/Dhw+JyXw/hIKlJdI7ZQmeUFJVCNR3qu9bGEP7nsnBZ2d3ShxW+LkpKDPc2Aj3gmln4p85n6alYbSQO3zEq9FpznUQjFT5Euq3DdvfUk36Va78w/qP5o9r6uq+aSJX5+EOjJFh8M+e8dc+LTTnEQ2VoE5uGxBXxtjNasruWRLVEeiQEm3SffJaroUz3aG56Q7wO6bSrM7C9SHo7qKUTQgKNra1dRUbzwII8jMgKOB8y2wg4llT19APvKa8Fjwm2vqd7cPyXzmG+IWpy2/ixO2NYBzG7V/n4IV2Jtbicy0xlt1dc0cIedwf60FGIknCmErPPyRERcvHDQvzHQK86ooZ9OmZuTb1RyBEJjLaKMIMlDXVhEz/P9R6IWAKLHTGaqXN7JS3kwWrL4HZlYse98Sa5xpFlAq6oU3L1Ual+HcsOebtDdnsSSyXWsTDEoI210Rc/TpI6Efmxexh/I22AOCTYE11m5NjDBHU3xNxKObgNGNntc+xoKkXA469k2uK6cSOUHOswJMxSLtPEpAV3P1Zh/VdnjEEs+/DScINXipveh9Ut1e9+ZZSVFQc9viqmIu/M3v+q4f6Tugb3QlTmyJkTzsDsZBKkfa70SEIPc3gEtSHUHV88RwLjaszzTGdOJPJ5CLer1gJiokuDjukeUE+eIgyHJI3oopIrnm0RIlqrpyak7wEtxlTWvGUPbvx0lhT2sSR2/GCWJDsnLIJZkjo4OPBCxMGPVmbUiWUsYdcJlw/BBgAqcyN+JM6z1zAQ12U2+xzxDuqOu6REedk6zguDpL+RaghL544e2jQ4b4AyU2OXOEtYgGzlDal73LmWYecewSx9cINH0EIWios1JwJMyaE7znrAGR780kfewfbLSwyXE5I25XJBtSIvxkwn/mKn8y3oJvxG95FS9GolSmfSSrSZFy/oDW6rT45oF4nP/8M8Q3AEGTCdlbu4pbiIyz8cEpeHTTfiEJ65Z7ftKntw+QCn06GTHTB0JmCI/7E8vRETeBX5V7SfIxOUKO9QfSH1ThhcY1NLU3VdS/P9huq60sD1ii1bc+XSXS41XDRw7v8GBEnkJ3T0lZnLs2mNT9AuCfnGXVP8XCfinqrlknLD5dXqDgPZH6aMK+RdOfy/mYpjhnLlMTwoDEq5SbvJa4hkr57mFo/Eh+BmVL/fyCajtF9CA66n+nLTIOdRTp44LbDr4052Z8z1UoDDW3wT2vLKKez3qKScnMvCySDNRvjB3gD9LzvZ455k2o/hKI5uhaI+uLdn1ziZGAjFq7lOuc51whrXEZKPhCYavSfNhvQbofoEnn+Ih7gsQpiSDqafzihoMI3pcUZGzujEiQ+gIRGqM6MgZISgxFm1fIYp2n3Qbn7kyJG89Ju5xnfkTwA8cDEiE4B6MUx6Z5tnnBJ3Sc7Y4n1GJIMtqwMSCq13AXmTlwG87lpHEZiu3UtSvxDZIybkWPfrgOBEvbii2zSNdZAb2zIjGclb4xIyPtEonpO9mHNUDVJ7YwQo2KGH53DrL3kj1het2QvctNNpii467L5dyQmxNTU3JiH12m0aHxE3kBUTpSMLD/jJnsvMkQgt/4AfvFg9lI/V1B7Cagl2HFzp80mDq8TLRZn7PUUKeQnubRG8Rzk/Bzzgu1bdA1lymdpE1BPxIbbbW2tnrqV+J3V50uVIiKo9jFOJ+Wx7HyKZFpcLwLdWZiroz0ItUNCLJWj57UOXxMo1NRGnoR1JUGNPTNOH+cHFKzPSPZKhsv81p3DaYzzquFHwJkcM5aF7nlWPt8rcjlh9K47rBkeyK8l+uY3ouXk2RszF/Ua0XiJUtKUQW+G+OyIszmsTmQQNhpx45HDcY2sLsQCIHGPyougxExm748TsybiTVLnxcBeTkQbYN6biOloRIpO+GbBPJ9kbY48DccyhY/oE5cKmzwSAZmSa5oBLck1o1W9rcAcpcrSGzh42n5o9RJQVsYiIqC2Of0SbEB0KEkWEbk2aCo7LwUKYyrM1dRV8OJRdi5jTONy0XtKRrOg2AQopxvhw/HTyGDQkCPP7Y7kPlutg+sX0QoVsM9XAPY64ua/ZkSOYlJj7wmmesyzQJr75UE4knUPJYQA52v6ZmLmNGcD8d3DOSFbmxekrV5y8myhJR2mlDrIdvfg0rtImyQWzFYlYk8nA5Wkf8tNOnIvLD+5QdlK5TDI7PYP0d4nly9MZ+czs6rcO4hCw6TP5x1wcdz+z23fsZy/t9nN78oWZ7LbgKsufLa3TaOozInIkO7n2F2u7H/cvPDcxcUjIK9Gz3HQ3w3zgRodxmu3vibS1tCM7BNGTb2nlkkz5FKST8ER40Q/3iP2MYLi43EtyI79XtCRC4A+grWAt19/lX399LzYivXuF/vo8712equtgh4R6Mow286vN4HDOF3bmONIJqEvBYbiaE2ejc039fPyn/65uUsyRiJjZWWZDU7kRZcNFh/Qs8a/m+Zn9YgGnVy4rCLxyX1EsgiD7cIhnkPHh088/V64RuDLo6rVjcSIzxu1iOsIf1T6g14ZShvgWG3fVulsGdJ4Mp29ruxGz2kgZbEA+kMt15do6fm5unxnv0HZH0+zMkzkwl3esRFxcIFFjLdlJ202alCtHohPqIbc0K59DmoPOtzxeingIO3IYKg3Q6aU/ioN0RpL0Rxn9cY4/LjOrYISxBZkGaK4+6oupwOXZIGQUosTDnFSQJyKhJsp543DOPh+0tgZySx24t032W8n2XNtCdmdZ5kvnA7unmIVQ5vQ2Ejbxa4kpvtkVLcdVy72rZIeDYZz4ASuZiCDK9DkJQIyQhL5orlU6FeNmmJYZHUKwuXaf6Uhm/eeE7RDLuHeWugZVChUtP53MQLLUeV6xmOjv3Xs5XiFMwfEDCBzcn5dkVTQfnjwMcRdzogVlD5VSpNKuPvMvST528vJJwh3xEkB6o+lzdrFZzh4OuylncXY4cQpxHVFqdIBA9GLAuk5NGniMfyHW9akhBwqReFPnfGihzyNcefSZRMPsgX5cps6QyOds1MuOwB6jU/PZ894A0Qp748QlEDezoukSap6gbPWdmbu9XnIeIXiQIkXg0hiaNFWuFFelQEOJga4ACBRButhN9rWduTzphdUhckyqDTpUGXOUUExyCyJTISpirySNWnaRpO6Jn8qsS4tKjFBF2HNiFK9M1tlUipBw0JwfxK2yZmYRUQf+E+Ns6VJZjoaSgtHSFFZSeHUyNig8YG8rwYYbXMxMs4UnvaYmwI56vmlo0eO0Cvakb8t4HqHlyBbXeb175mtCFMP/jAIQgfrGmmoU5msO5MnKmq2IIXCZGiMRVB0g5UYq/T6of3j/5/cb6r541FL0de2DJ9otC0cYhoJejGFxgOF/gKTWz87Cer73sSMrvWmlFkmOSIrrB1JjiuyJS+OFkQD8iTt3OCfhlrKeDs4boTIGCum7JGb+Q2Y+ZREzV3azB0oANuNzubY25HQjIXZwHgRSrFX/OGHV0lO5SOMjgytRemItdnNuR9iZ4PfFzTSD5sm+FVtVV5pziOlQ4YesOIKkCTIOw4IL3wfx/MMlSoYwSiisn566UjZPRG4VoGDuTuD8pidog7PJ50haQernTKd+MHyZruBNpZwNcdkqvTFdt4aGL8/jmMe82C+Fr3CCUVg+hpZv5nPVqc6VxBzouS3c/Eq+I0eS2/CIxpcUDFL9yEUpC2CFwKNyJHPAS5J6kBPn5GGiTuyEF51BM5G+QEOm3bAqUbkIZfwANkR7ky492UzGkt0hyumwL9mm51JbF7yF9yG/R20TCn5faPw4ea5F83Nu2U5oOnw89QU7ISgqUEaF/reP03+N0N3KINwIg6WVpXcNoTbiWG3uDrls86dT3WJDAgsxq7YZ8XVX9JbOrEeOefNyU3tWZDP7LD+QOySB3CV3EZPlKdG81Y6H7c0yUuv4445Gs6BZOeRy/Mg+WBOqBUMPAX37zNqPs19tREk1ElNK+lc8QQSKPdGs03F4MCbS+fJ67nw628lJVOcHX9lIGLokU8SQ8GN3UCybTJqnKlJbbM7ZnWeXp1Oq+0QCMcAzk7ok4PTKmWlz8W4z1UHCJglFqgWyEkqLya3L9Agc9Za5tjUiQCV0lzO5gp+nhyD1d7y0DreND//1Y8Ma3YJwPL3uCz1ETcC6hi9qPvfc588IW6X6Jumh2eP9m4e0XuMWxVdWEicG6pEeU9sVLtNTr8BsF+a0ZyrHrvoApgZYic8mEM4r/jNstFWz/28ff+JaqlKD9vkKPHCtwTXUrbeSo2bkmRlZIZ5CMohnLjqK5KZXhGhn22LZsVlUMB+ftncz4gZ1M4FsBmht+PBaEbIoCJn4aOte5C6TBL3WGCkSs0yfkdxIbwlNUdV6ekkeIj1n1z7a98TN7peQZTv7YAjf3WWr4qg1e05bj7+7d6zpIwntwU9GOtCS+cHc6DxpMrkejgIcn8F6U4jhc70j8bcTf8Rxe+OShEA+l/trSMZcEhqKIbFWplUqKYXaQ+Wu7nNOB4sRCRlnFXYuFQ3oJASBL7pydlNkJ+Agjj8j0T9Kv8Iqq4U10XWZ7tftNSwyMvYRBKyDDCZfkEeiCh06J6WJOK+ETvBAaTUSXVBaJkEsLl3kDoihEv+343EE2DDZvsFt3JYb7iMGodO0LAESnVgt/GnMVE5dlJvVogk0IYTk/FLuaa/dih3JnKBtb8/IzMzVHpLSIfGt7uv3KgicTqYl+aaKpuMsIb2Ea7n4hDmwgHI1iT04bkWdVFd2fM9OnBJhs9sP7eEDM8VlaCZ7zNVVFYKNbo6R+8Ai4ac9hpj3VaRusnaH7eF9J2yPk7VaS89zWz3iUI148xHCux11uedl94qtmoPdrod9AAtMzIOLr2w4t3uIfgH561uFvXFvERHOSEMKmqwKbGytmM8yNJTr7CYDimMaxoQPd3FF4Q+x3Mww5CtJtH0+bSWjmL2TD85pWhYuROoNdjInVU3SwJV6WCc2BIJSbqtDcoFxVpItez6OhGlE9NenOHT9hfl824OvVGSX2lAo+zTbcZkiyeQAU0htUFMHxFx0CeoA7Qb9nL2Q/qyFU8mw6/X3/7X35s1NXtne6P98ige6gqS2bA22POJQCUk6uSdJ5zQ57zkdmpeSLNk4yJJbkgEncMsGjAc8ghmMzYzBTDazZ7uqzzdJW9NffT7CXb+19jPJkhE059y6dd+qBOt5nj2svffaa6+19hqEKBHdy05fQ/TLgU30O7gBYVbSQBkES86lrY0RAz6anPyqJRMRmNr+lXzP2ezZ+1BTsgktDl9eY8gRfc+z44/V/TiVg2Ji80528zYuhfqeEkvFSahm5TbPSEw0DTPWMXg1IlTCw6foem0IZtAcGVZBiSQ9w6P/eZX+IoQeR+RDc/0LtJQIMJx+fj839lKfo3vz7CzL8TMQTbH3DcOIWAmIPzw3A/0mbP3n9GlAeM2rS0icNQw4EX90TU+xhFm6cRv6z2fDAiF+vxg3ZvBFevM8UkeT2ER43/tWsj2JpkDfPlf70msvcs8vpO89AQKuvob0ZUWATM9l2T6S7guFXrzKvJ42d1d6YRWMNaHypV7ZpLKHc6OjeqA5RjM08AjuCvnHEzKdudGXxljKzg0k9+iIWXpn2ZohyBZSVZzi5SghrluueT2Zez20gghi/qIHN+ccT0oOadyTkzR3560KG3HnZvrCxczbPgSGS7+87kGg6pkBPOV7Zz2iftEDPNDBtNlrMval9C6aQGGNFGgw7hOzmkTsM7gi3bgtt7m4tX4bXiQcVD03tEAcaeFV1PwwQhiyYx6yDHFLubtPIJjcHaVhEosO3owpV+7OsI1McX4K68khhyvfLxH1oGn88EPRB3sFMPWSr0TOQtz7jJwnPlIR/6EzfOtr5wKcddVyvPDBJp7+cNxafpW7c6esABoKAOHpBIwijpFGt9nBu1DYvDijZDfmqsBRD9w3fRStjKZPs9VlwDlq6Tm2RAJBgJ8TB1uHTfnURbnqwMFN/O7lzcwteMVl3s4hTd2bPsRBfzuIkI+6m6PoDjWf38MxTv0BTWZM1I8ajOGNIJqZ5xPgUiuqNdHnq9urlXFLa3fzU48kUgDi4+gpUdVdXs+gDARUjXPm5ns3qXz64SSylIxepMkH8Co6OC+HBFtBZN63gkVGDhsYd9ewSyEzXMKRlWccRMKzZGvgoRJGpvuWcDu0DWnkdsicHAsH8mYYrP/5p9AMzdxDtOv5ARwoE3PIKbQ+j+2jGNZR6S23sISEAk8u5N4sUsX8jYs4qIjZnbmXuT2BgQ/dhEMRf1KrQA0unQFjdq+XeNnMhfPZ+2vZlQdba9dtwUBl04m+SGca9HxKw8I8ZIgKr1z16CEXuGES/WnHo2eOglWwynjPWEBjIkGUcUHYcEA2Ngyy/+Y2AaR86BDJIFDWAkgSPGuOT+RTIdTjzUErYcV6WoP/vKrVVUvKLc7iwZtWPJ91TxQJSny7P7t6DfWXelTeuEkSN+DyTzM0dj97azP7+JZ4YdHRLNno1udz13syLwdJpEDAMj4MVZGlQUmZd2Ydbpt8yqkUeHcnSH6VUunpaS5FHCQJMsI/IWT2wkVLX5NSRA+bT3Q7d+9M/vqUxDWgUukb48KCSwq/zMwKCUn4d+CtsoSdvar2qtDzcNuR31u1m0qbkFsniWpFdAp8QHPI7unXtD9JLuSbeJUrkM7r3OayNWNgWTLxRTkfeXMSl8n7E0TzzgRbYnMMDKgtpocQBqTnYmb4jGGc/yw3uEI4zBH5xwnPiEWh/umlCt9U8bdFQiHstCrkIZAgCeKHiCyJLxHjjJhSow5J1MSMcyZtCTNSS///bRFXfUPTvw3O1ns9+alz9Fhvf+/zeyvkgfA2e2tWOuLkBVdIkiaREXc+iN5LG/TCZm6hFyyghKHjAWZXFrZW7+HN6+X081460vkeDRiljGzOPM29GdOqA5/QaGoCn8AMYGoePn2Xz+cvrcAspJa/1RF9pWNdvCMRBWX+Rv4asTvn0pPz8M0VS+at1bce2oUffkiSeLU4jytNvrHCcVdbr0QrRhjWcZ3ty64+zqzez1/m4GcSKVloOxvW3hvNX11Nr1/m01Jsg1iloXR4fHyVrfuSQGEcsk0AAUpIlA8W+LmT25dz4+uQR3iP2EI8gBY+WCVhLt13AUlp5/pIhsHJ8IAolGl5Hgx1J5NHWoKx7njMfhnAphmyo2o5AoRSdVgiLQwLcVJ27hJjwXqB8V+3hoeM7ccJtEx/DfBbBlP2aJVjToN3EkP5shz25jSvEoeFH5W75NzmdHr4ij4X9njQEvdZAtBaF5ym4+sfPN/94PnyP37w5EjAWBj2yE2wR4i3UuWxihF2XvqRDV2fzhZqvtrGBkVmcEcytSBkBieRxNxn201BIw/RhK21+x7at9KDHvhZ8Atzb8lLoJtIS1x1YaENHU2eEOPGnfTAbeSpvbTxHvceCoNfXoWmQPCYaFR2oze7OiRkOz1AHO4DplySD1DHcX1+VbRwXrnhQSJ6W0vXVVAojzXZFE0RYj8w4TM96+H6qJyFpNO7Uzi5Xs1pNV6P6XOe7x9GzCg6VBgcY3LUGqxfzNy5l9ucAEXKzK6BGjKYHsS/uH/Fs7V2m57Kc4fW4/RZuUwv20BbbmKzd57SiaCT7TEE4cht3syMg27h4L+yrE8Eh9PPDi4j6d6F6fTamMqtxQH25UJWQmjADuTcoEQhIGK9Dk3xTeSMQKhHaKV7erB5n4ndzYWAHP+c21DChHNPuYURa0orI3Wu4i/7RhDsWZ9MIU6Yey6jIW0aZpvY2f6J9FKv5pUXbq+8vPRWf9nQgNRyvD+0v73guPckWdCkXHxF5/GHUmHYexOeQ97h7fKfV2vrFCtDrFqP5BzXdZkIrgYHPU5tCuLLl3eEVpAARi+ml85KiOeH7IQyggDzI2Ni1ab8IiAKs5lkeux5GRvmuSLpdLjCmkPPcctboxi3b9xQYM/bbRZULkGVRFBSCiKxCTcLIUDlDLMwsHoyLwgrllR0hC/ZyTndeoitejh8ImMWyLEKSitpZi3J46Da5X4rBKZc7ySLxeXFVhBfkM8rOLmN4f9oRHWXRSQJFv6Za2P6ZbjpUcax6xVJ0z1KGqttjQnDimvdcbgeStDh7Oq57HwPotCwobfhQq4uY1fmlT/bNrcJ9hiEVCVpc+SCWCXTqsXknLMy2+rmkflndPxlskWjowI+xX2v8lefKR9ptiQxqL8AL9byWoUZTk8MTIlc5M4tIZevGHGuLculXWZhOju6ikw1usWLUDY4OBhWoRzoPjvTi7ChnGhK2WQwuZcVLu/64opmmIEiLbFOcnnHK6KAbMIWk+siOXKUDbzeEJhoPsAA46tVag5T5vOyaoiYhtl+o22VZEmiVcrQxG4Ut+psEAo7ofNTllRCTCDZrAOKMr1PYK8xC7r7zXuYStfUBuyXOKyfkJij+oh778ISyN+AghKKUzIsaJ99/8WRz77/M8cPWUAmJ0mBxLHNORwPbzZrYGWJQafycqycJ1GUmHRcuiBO2FtciUysy8EicXawyTlGG2jN0gLrgmRRPpS0VuNqRNhCpj1MSvkaWq46VdxuFRmOivTNqsx9Sg/B8o+e3+/6fO7MfeDvLSPI/TstA4Y4JWgdUoKqoMwqheK4EblDQDP5WMX6ECpl5t/IRysdVDKfvLel55SQeIhjsryRmSG6OgAfGUQTqNEyLx8aad0yN+9mV9YVp8tYqbHM4YfMIU4xhNNzo5lVEj+vcmBBGK2hy9UVTtg5aE33ifdDdzI9q9n5O57s2mD2IVTHJIAhTibUxzduYpcP31aWMMssa162KAM3ezKvV2VKENOcE8eJTKSUCxMSfp4ay9+4nXk1hOw2DGJ6ZGhrdZHEBTontzbnqUB5mVonVNZOQVdE57NiBVLYU6d7NdHUgLWZWcncPIcP/gqVHF3yrurmGVzdzAEqS4h2bPhGs1XvRbazFV5xhKGXHKooWq3le27TaLRKUaiw3iRgz4VqjYtKpBbiB6totN9mHgDYa285xRZfps6+2lo9L+Z8wLKpOQTzIQjPbaZnJ7IrDzKDPWok4xNqZEb6Xxkc7H3urGaf0REyhMQw9yFF5abG0y9moWzavEESMJGRv/dcKI8O/Tb9Rt9YTFnyvc/yvf2yyQSJbfFHEaD25l3lzUS7iLD4wqX0i8uiR6RFM9tTYrrSvE8zkQOLlBt4zLdRAyRxE2P9iaeO/q9HGCjuOjuqIoVnet+mh+4JS0ncORXA9ux5nLlxFgIL4etIL/LyvFjVcwNdILItkHP4Ik7c9UKFIUHoiYFxWzqq3J1JEiozw/3ELZTrqWjmQBXnPra3ISZYzhAlfO1lW/vZq7DcYs82IVOFcqDOJ46KkQRNkGFq/9uVDU3SIHukC1GumBRP91v87TpHTMqvToBRnrmXmd+EG96Nc6z6IezbmCL2nb6x3yKSVbGBHLh8jmyprLAs+b2twgXtYOpbokDlJ6eIaWfXOE5xzBBI/JzM0Cx9/dADAWHUrJDCPIftvOwRL70SJUw0/ipBL8mvHtFje4Qt8GSun0HQ9BFWfPjqQOQ4DRbRVBoDkEZyNEja4g+0KkEuWoEGvLzh0wSO+c5yemkJp/PdmyRSZyaX4R82dBvy5gvErYR3bIWPo+yI7//Gcn6qT497Nmhe5NxeJrIFJ7HxUWiEWVmQOz+XO9tjhNxTkTPZ6ph6ot+erdVVSLv6Wa/SMSPR7CwsmpHZ1JoPVGxZCLdkX2SG7mfZCDl7Zj491ysmA8BP3i75GzdxJ3EbBAfRfi/1clrocvWQMotCP1QisivP9UDFHLlA9CeZ/os0Ybn1dQuXPvaKpCk4gW2jQTRGZibtjr8T8npAkwC7ucUJOdsIX/SPonWwKVavvdQOer7VdAWr0maKL+ninBBDScFlYJnQOLX5By+lh5XXU3psishRucHhLJckgToweUgnR4cBU1YbB5J+9gA5WRcXOZ7cVTrQc/d64SPFkZrTK1c5Udw4jB/Wr6bnztJ/f1tEePulRzzwXl+d6ZQugWssGeOyK29gOlSwYcRAvu8Frm8GYdkE2szyGyOYuZ1odYi5ln6Iw6QRQP0xOga7/Asj2UfLSHuxcB4rf4EEqSviCZQeG1JXCJw7mBgU6jczOEo7QMyXPpSu+Ay6srV0iWQ4xVjCseLyeZpvMcvmzSPYz1jOpewZvpWFi3CJ6ZF+GjkTkut4ZCfQcvSD9oDIylCavVw8Ekxra+ls7twgDg8SCzcQIgm+IRz5x0z5ht3ABCI9vILALayoNlrlVOm2bphWy/itQrwYxer3vhIXfEWuvqRT8GMwzyA4Vp6lnw/xq3EOnStZWOavEaFR20icKSEh3CToHiHGMzsplEUcrrD27+lTq88LEIvXyOTAsYFfLwGzLLp9YKKgEs5GJLmGvdmZB0q+uL0ELQQ3JO2yQsDDCE+z/ISO68wgB9rs70kPPDICh/02eL+yLqAhUd/gMB2b1+cQppYa2oKvcG/mRo/ucTCSPk/r058dfJS9fp7qq7tKNYgyRn9JR0GWGkgoF1wUD088Kk6lh8NXWiL5NVR5TQLJyYWRivDSiOaDFSO8wS8PZHufECU3JAoEaB54Q8U8SNZN03VmHuKAVKVfcrcL4ZY+XHsLMeHeKzpYwALDMWUZ5xoHGIduQPYMR+lNb/ZlJqntZQ5MOsxxbC/CU5IddPN01IxdwF1Nz1UImNM3kW+e6SgNbWsV4ht6XB+XDJ3SDgKOkbT1cjDzEjek6lSlkr3POBwXjE+QQ5sYTUFy9De+ku/dxLVg7yU4Mo4tMP0mgS+9dhbD6ZulGjju2LEU1ylwKR6XSVZIQ5M/vCKXycBoknXl9JPgoivwY83QKj9/rTzSyhX3xy4zS6aTFqtoggigdvriEboiqjAzYJZivUgY402anplTe/bKeQjA3DDJg5pFOsEWuXobnOGry3JpzJZ2r/PX326tIiKXmcKJhr61eY2v1hYknBlW6fJ5a6xU8KZPz/NIGFCJCo20wEoA6DWFJyhxWYYyEt7hPvrepIDBeYMuDwuFQbLh50NWiWmQVWRzW5xQmxqHZDMymJ2DdzuYxJVL0JE9P8thciEEGEL8f926f0OT+cvQvly7wovZ+0FniJeEdwt1ZQKN8L5peGA8FBUdq3wZItEOqfs4bMfXq5kRrgBu8cx8tve5qHd0w5N3h8/jk8OSYwJy78o4zlUdKqi/bTTforUgNB94C00Yx8vLLIzQb2uMPIjwd3poULi0WuuBD8HtflEasfW5JXQa1eLkvCIhS4peQkT28YJlb/76GAyU+PY89/o1yShg6F/dzE6+FNUZZx6eJPEo+2gTBoeTL+U2th43rmIIw76cI0O4lN9ckyxKmdHbnD1iQMIaZ6dWSVKCwfnLaakF3q1nJH/vFpzCaUnOniWxXqlTfbWmRbeMRyVhHeoB2khcAc6sCg+I+fKuq+RONKABBcZe5haumoiwV/P52H1GToGRJzDAuzGRv9xviXmnEnnP5GaJy3kE22N/LXtSVPuJBTvWAYfqlYXsnad0fMEndO12npOpSFQx8IDz12Cj/Wgz/+gpiWBby9dUII+C+wgFxNX0yyXQyaUFXu1ZGF7Yw9QqqK3wspaBXUVZ4SuCbLmU7uJzTTajJz1/I/v4lmwOINfgPaJOmYFNYXJgFz1yGddTJF1d0cmcog5yI2FNdyLNsOP4U4StG7uWHX0OLS2HhZCGJcMi9aMXZgx+2LvFDC1uP0Yu44I+M7gMy36JPUec/NgVoAwtJNufekRxlp4nOgxLoX54lN9/baHRJtRwU3/Q++EuCvVEYfaqgBlwLBkdRGattbFC5/v/uvX4ro2sgHXmxRFNSmbybXpousL39Q/Q79/pQbaimZEKWFAEEL9zrjc9egFKkEsXJcAut/loWfN+/YMmF8BbaxPpvtVqGCk+6IWh8sA1As2rffkfP4DA6ySMzoJ6FlJ0BajYSmZWFuRuDGGg+kbEBlH7vw5qkgITdierK0Q0PoydD4Dh0Yy9L8n2Mj3wt6GTj0ksbfA7PWLJiYDlw1fEuBCp7WF7r/I+cezS3MgCuIRy7QdV0mKjdwkxnZ+ay5x5SocXJoeaAls0AOvL59eKgCepEDOjw5kbZy2SrfDyK7fgEXLvJrIrDPYjuoSRl5DgZzVXevk1aPD9K7jgXRrLvX1lScZ9H6jLIhZneeTQA5La7totvLx2y0yyB1ZufSE3PqxK0KBWLyJh18YQVVOFDDcMlcyWh8Ev+ZFzJGde3JarMMRLM3PNPCfZEKbgc73Z63CtyD+5pkyRF0YMM1rdmJiNacFxsjmtvMn3zqqeNoZEYQqZcPVNZuaNvM8Nv0Vmlo0hAjw//bhcsiSxaPOPkenOcmjKC0gcjDqCRoJAwgVa96pXK7xBzIzehQEEO0TIsZy9+Srz+mbmjGkQlZu6nl5eRTyDzbXszae5xbOwtQAu9Y1kJiZVWPaZx9CqbEzBHlA8jRbGkHZ9ahwufT4t8xSpS32B737426JfuGglg4zcxm4dVAEfc6OLGkxBWSp7iPgNE+tyFot+hyaxwuf9RJPgzVtLk7kXvQhWbbFDTZ9/mZ+8gJ4ZqS1Tlb97A24m/QAo9/oWu5Gq4BsCvVBF5NV928ecYdl2atYEouIuI6nPVDQ9H27xSBQhWQtox85a+UtIl1bospy/RKg3TycoLSEyWQ2e8YignXt4L33xInvI0zT3LmSGrmKPEqtIRWBkhmDLLBLTpKzPE4c6Aa31xoP0wq38dI9HhIv0xFp6fIlGnl1/5Mn0XiRkR6KzpXFPfnmTOoZ/161X2eHR/I3XHtq/JKjA1+rZoNwSGUMAYqyvZqcHPJkXL+nk9iCw/eu71CtMBGDwRpt3ZRnUhYdZXoqRxzYSB7PIflwMpgcWTTMRNaV1WubqrFABeDfcf5yffZG+OHzgC5MI0EmXvfRWWhR2DXucOLOVhyQkV3u9Hojd/OCrp6fMm0vZtUeQVCaJpI1XU2WEDn9yjbglOjIzw4M+ZJlR0b45ngkbjiqNJdZs9FbmyhQuZWAqWO3Fvz6/Vzcx/LCzox53PnKf3jcndhwqDcr8ddawIO2gYR9Ey04sF2t9zi8iy+zUhqRyTZ8dc8rc+f1iVYBIDxNv6T8xS5frnYHzcHPHkfRiLT/7Bgr11cVyGUtYJC/1CZeoQF65zKEhhrIrRrhSq3Wpcs0/EU9Ew5Udwc6qzlib6ZQ4KF7V6SFiI2/JNb3EOcquTxgpwkkYVr7rnHcRpJU20MpS9tZdsNUMgDhCcAgY+wWGYTmutN0IObCemXucGb2oB0K8vAkDofERddxxjPfskytUIjN8Pz1anqL0wbBGG4wOMgTemH4GYju9kb8+jpdwOpzQUxPyWQ/jsXtzYPDnr2fO9tm1qJIPj5ih16tiYIGTe2qDBMw8zJovIGcI0kBcv5J585rOOU9ueMlQP3ugPr/zILtwA5bkNx57UGf5cvrSHNTr+RtTuecPAdPDi5mbV408s0QXs9NLyEJ76YF8xf5/jcC82ftrHnlFAlzu8SVz+2Vm4KSBA3VmIM+RGWk1Qf3EoY4Pna3lO1srOHpzQ4vpvueezM0n6fUXHlwsDq170tdewxhqFYEw4Oy1vAl3NkZZjppw80b60Xn6z7gKEp9KuPUMPaW5dmZf3sq+eOXJnh2gVl0s/U3y+6n1zM0ZvMheIBHoNbWPrKr5S9N4J55zzvTyOp3seJEjVmZ9wpld7aehcDMkO42+SD8878yNLmde3eFC7LZHhRZyl4e40KWBzMKkMzP1OruxLn3No3Mk4hh/5WJ2YCXd+9YpDjj8Ymkk82w1fX4W5dD/CkMNVRiaPrNOTINLHFbFTs2Z7p/OTL3FO5IioVh6RqO7O5p++cglHj0vYMyH+RZqIDoYy9xzGiegpPLKX769tXm1vASSYvq47W5Y3A+EkOicIl97k2CCrPGrb7fWloi3kpBR8BFcYS5q9TX8rK70ZweXsQhTc/C9vTVq9bPDez1uBmPYAHxlXz5Vvn2T18UhN/OIcG6OJEEc7MgG3YscvHdumlLoRl+u95qYciOlVt+qDADuXlhaw20xAELuAol9g5DkufOvSMIyymbpBBCnQWetHwXLu4i9p4mmQSgsrQFidzKd/ccaMsplLg8AxrUV0+cgN7hQTSN0Vviqaj/xVHirAp+4/rE+k53rycwM+rz8qbrKS5989C9/Ghuhr/56/lRD5T1cF59IKkcGBYjVUFdk3kLvTpCQOIlRMPkeoQUiaGsDVJ8HWFHLzfur/J9IVNbsk80ALbLrw7RTgao6dcNxdl3m0yNGBKLsUxYz2TmoNDMzCxCNhzbxtt5bIWZSmeE76YEeFot0JaA664g09pSNv1YQSDYnBAX1LWrcwGRZ74uYhm+PVzWI/a0NzXHveWvUDDzHG0Q5lFi6McLPkci8tbQuWE//EkMi+nS98AWQmueTNOs1cFnQ+Ynh7OoAAmuwzeLW0ipt/r8t4nazpwd32+tP0yNXFGHkuApmgqFiY9Oj2j3NLfSy3+219Pxg5nWvJOxASaacW+twk6U266HzEd8JnMfgWp+u4cfdAU7fOAwfMmJO1ke3VkZlJMpj+MZNaRBmHxt96ZFX8LnmRd9aIrrXS/hkTDI1m7m5KArf9MyKmAvnXj/MrIwrw2e1DOUpsZfBp4tFsSCXQitaVxOt5vnCgpGrUH6y8OpLS1sbt9HIhSnW2VyAjQfOMbkrpLf9qxXixkTSCRvJZiaWEMjz7KPs+nWJUJC5tka/08SkjAzRmwZfBYQIjsmztdpHS5h5do+YAjoV8r39ubvKXjJ/7dbW2ghiWg6SSH5RMtdwerRhudGQN3WBT3Dvw2Wyg29IGCJmFhfyVGV0UUSh/NXHJBZIBGkZUoWv/hMPzNcuXszOPoOoZfoms2+xypVW7yUBWS5HPLS2W6ujHlkmj6TT5cNnfHhr5Ylc1MIumuoTUNYJVnlJt9bPE+dAiKiMv4d6tlZHcKfHVWXrlH1TcY1PJR2DVCxGEmmYNmRunCH0SS+dEWcvOAePLWQuDMLzfvoi+KrbI2ykfvES0TeJTG1ztFTnxyUSmc4Sh4R073efp4dvQwQfW09fvCxyc/bWPA732VfQmdyawa57PZ27iG4RR2H0uYCDi+ln1+BVt4SQygY4ECheP8zdvSDJobMD57Oj/USeq72fCIwq6oPvEw6+i3AEPpawh+uosQNfGIg6bTWOUacOD41VyLD9lUNIT3z9YRIKYoJC7Sv8N7Pd2fmezLVL5h2DZJ4RvSgT9+l+LAexu319ehCGFT0L7P2H7AJdnsxhdmxn/K0QcNwHI+ADnTuE+pc2ssQUw/7J0GcNIHVUevHB1sZDmIdBaH/z955hvSerafPfe0YM+zADAiID2dVrxCdoB//XHzQDnvSLF5mXr5CN8dYtzPvQJhJKya2Xkk44/RgBdXaOZaYhyUDG6pE7YArZRslqYCkylkfIjUfa9kCMWYLDCSys2cRJbiaIOBhijyE0IjDR2qBHKbu3VlfpyDFCYmVmerK3niEsPme7lD3t0VMVjcMzbXONGH7i/gmlxeEvszbJ0TCHeMoePtNjX48vsGHFSFlM5figQhXZ9aKUIpwRxbpsLkmRog5JvrXSGSXOqaSnMx4gUHIPBxFkUVpcuS5pjnEhMDMnLmGYCA4JA1OxjVusVxZdm7VTid+scXrKIaVHxwksNugjdxCXa/ASNNoW0LKrt7LPltUtwrNJYtNpYvXrKWpd7hrBA5yfJH49P7maPTPokSgh0EEu3lX3COlnb3JnXpIkJ14rKocWG23j68YF5bnI7qCYos15ZAJfuZseeFTepI9oCF9BW3LpEUmOyikOdGhtlmZNlAeyV21kMLu6md28k1m4CEUVByvJbt7Ov7qpyDruRQfe5ogyLlwkaRRUX9o/P6Yuze7OZUcHs2u30yNPJIiJGTMDm4pOyJermXMD6eU1Ag7Nv1qg/5RgDtM/cVS7M0vMMkLkXTyr7JlXLpHY4zNTa1wnLL4P/x09Wyznl/Bx/EA2Xlbxd0jKPz8sUXjKRVdWeo4p2sqaSg/Ne3bgMXu0jA2n1+9mcMPIQeLplUQyhtE7X17qDvyMnHIfA2n3xarcUnrkttEjjItEAM2MzopvnnRKXVGnyrOV2Bg6QYbBAOQWLpOEY9sBSz10SiCI/51Zag33aUNiDTJt0ufhK9ZMzjKiCsA28LgivQgVs/g7ZVfPSSwBkrhzG4PECpKolT333GNNMM7ofH+Gg94sGmPWL3AmZ7P9Z7NnH+pmbQ+H0udX02ff8O0Q7jrLu7Fb1WiJPRoul2ZWYPbAG0RsHuyHt2GqyjQUedp5qJxWHg1RO/Lz0gtpjYPoD3Ik4MfC13KilgWDnLLTvXksGEqpzMit9Pw6HFMmEe/6g07WdN8TYAorF+Vefjh/fQrhGW/czizzDZEhAbPGjrjle9c4PA06cWgVuxw7Gu8NI2EC8dLZ2Zu5zWWwSvYeLAZMBMfyq/QonV8znC10VPIL09gRpHKK492sTqRfX8lOi5nGME02LgnuP8r2TGRWL5CMjWuUty/hyPJiDQWWr2QvT4oQrtyniV1UiRGh8555LkZNzEsuvyVuEKIdO7XnLyJgtTSYHR+E388N02LrHSM35okvviayF/QELJ/7EL3iBUxqsoN3SVL2fUXLh7hdNx47fTWNXq+kT4WLNKGFN9BY7c0/epUbWIZY7f+K2ssOLaSHV5zQU114QcyxhJhB1CAJg4OC1V/lXr/h6+3L+auv6QXcn5Bx4AV0jaN9uE9ZGMtMXafKfj/1CkfZl1d9ELeJUaX2bVFm3jFaue+S+URSaoUw+pFJS/dkM3N7IHOHL6IH3tJj9uE14gnZWHU0/+Ta1uoicGMMvKL4mxPiE244KwLeT/5vhKh3QU/KZlnSlcS2MoP/gH+4XBhy3rHrtHvXr7uONWqOUFd7NOxwayn6bXMchWps+prDvetoqiPauG2YJTYOAvlDqwO5LLM+A9vZez0IjkrkV2w+JO2yWAGLUy4kNAgsy9d2ntV9yc5gzPIuFWzb8ynuKMbuIagi58Pc50GhT1Vo3Ae91m/EdGZu9MDea2wcwtngPaKJ4oAHI5PJF8pvgWaQTXkzo4vaF7BvtQ6ENTLAtsmXlchDTcwZAS7Uu5KEBCS0p4UjOQ3X55LagESHMSVHeuhDg8+QNY33Lo50Pp4eukXipxjCYVX7Ea0JHsZyAztJHzOjCLMq9lM+DoA2bYiQIlorEdgf0GupizoRhXUh2CbywkiGIHkGxfK5JQHJiuVa2euhVEejjzjThCzGwASJxqWkZqvIXCAsE03KLd4gSfnDxOT3k5FLi8g0OeNPrAKxIStbJeP3wlq1FXgt1CwhYN6Fza3VK/RBmUn1jJDsmR69IApBZDWvDeg82oPe7OQc5AHeTrBNVMZJMLZK912QG1iVB7z3qpKNV+jTuhImhHkR3Pjggdh3r1rua/lHTz0SpstPf1jdDh7LI9tEuvd7BXmlbnrsKrHYuDQauJF+eAGZhYnHHD8HUxu24pG7P+z2vkWYAGaGrnrkXpr1cTdwc7ywgHoz8D+C5eiV5QIFabGRlaBj0OhymCRaJSaETKrE2+TxRHqkP3N7jZWSYmL06Gn+5si7z4TMzGME71zoFbNUEZq2VkbZ1PuBJgwjVlj6JAJEZEhqyBaQpDUAjjH4/Es65KE37mPxlE6uO8hsD4WE3N0qE0x9RbAI8AJ7pRwYxT5oQhP4gURXEAtCaBrECEEUIqOzV6nA9ptUy0HS2p48qs4RVrSrw298IL2x/r6nCI6v5VVpgRl34bafbNLZyDriy68zl5//yx94UXhKvvyPHz4Ee8cgq/H9KKMurtzvXyE2KUsS162VLI6HGd8nTrnC/m3wvuj+iYfA7fiLNfODj0/iaR2w3PwdYlbSPWC2CDTEVLjUC8/1+ev5uzecFdWeCp/fU1EToL/1Xk9FrdfL1cXeevgM8b9EZGj02OrMGRLLJh5fBme3tQL3G2WlSOwB/ISG6biC1Dc0nV6/mJ+GVxs4mZqj2oEvyuJcik4TsT+8jGqWEMjrHLHf9/NX51SUIMghG3q4pfTwbRJJ0yOvtlbmM29gdQuPIG6BU3oMi4OQ3IpWEDVHiOa1+Qr49MFTa20ZJ15pTGtJBFtTBstyUfnjgGZyi++LbMqLxBK3SVpjV2EOu4GJHx1EmJpLG2Uxfn/vGcqvjiJR9pVnfDF7wRDeEcEwtwCP23w/kZYzLPUoc3WJyTx7MzO/Ce3UizOZV8/TNx7QTBDSSbOIY0V85KW32cEps1mfz+MLGP4xnszAYzA6nNTGAxQFe3+5XK4VwLMFGJRMG+tmL8Y9X+71M+gWFeTsFnyL/XtMOJWd2/yF9MiiZfj8lqS57P1eKM5okHcmbcO7dwZ2Z3QInxsyq0nYLVGyEIPMMbfOfCBhJ0EcSdfWxqx+ZSB1Z5YNdzFNsMrIGLfThOWnz4NvsxghKSXRwHTu0g1WV/bqd4+ysYWsqXNcUX5QdLkdEcqvDO6sl2Ws3hL9lyi5oLpUFvEqjwhHw1CaK0O3OiwBH2g7anoA3tzrW5kLfYWH467Tuw437WrtirUgNwMNNZ6MfB2MhUPx+DGnS/t11/FgQovFw5Gk1qyF4y1Vf+2KJLoPRqKRllQ88Vk06nT8LhINV9LkdMTDwajDRa3FE5oT9dqpjreJ/uyTJqqikVhb6ii9qahwyatD7YerEpGO+PGIk2q2t2rOVLzz39tjVUeOULNfh75MtgCKVKJb+5X7l8JfHo/EUt+2J1ORWCThdByLdIfjJ2IgD9tqN2mntZZgquWo5oxQU6d3bStCUMa6otEmmovT5lTEOyMxYybaY+2pH4OhfwEshUAeAGXS9u7VUt2dkXirtu1bFc/qd5gerbm5mU5N1YfDtWNhfUYw7LZI6stopING/Xn3N2Gnwz7nAKtg6Zp2JSKprkQMo8JadKj1k9zlqi2ng5AAS9ZR1R6mAvZm8TqZ6o5GqlqSyR8jJ1Mo0RlPtgP2xtb2k5FwE8Hf6G2KRlpT9CeBzBz0NxRPpeId9ONEezh1tBESa9PRCH/k379UtsfCkZONfl9NXU19tddLVYItx9oS8a5YuDHRFgo6a90Bd7XbW1XvdzWF25Od0WB3Y2s0crIpGG1vi1W2pyIdycYWGkIk0fRzVzLV3tpd2RKnx1hKf90ZDIfbY22NAX/nSc2Hf/w1nScJuJOVyfZf8CUUT4QjiUp609QRTLS1xwhkGjWmK0gLdDzyLzRifem1U6c0RzBFtMBh2TC0Lt8FO/8l0v1VPPFtd8IZPeb6VZOZ16LHaLUdbGrl2K/+NjrlLeEvwRCk9/qvRofYZjmAsQxDS1fiIObcWQSx/hBJHUwFU9vwaX+xUrSRGwnzm/RWv423/Cl4Ai1LF4S7/KPKsM5y8WjVXIQjqc9i3VScWqTBfhFJ0eanNpxGU24q65LCmC6aCGCbVNuvflRFCQgn525724cUkivXT+Uvw8ffU4W4/mZrLuukIHeM3nao7WDKSy3LpH/ehrFFnIVLoCBwqUodoFy/RrsTjeqDOxmJfhNuFKj2K+Daw416xW3Lc6SNliWMWHO0KRodR+PRbnrodLjcya7Q59EwNeZwuDktDe3bSKMj2JWKO9xIv2t9Th6Nn/hTJBglxG0NRpMReRHvosE3phJd8nywK2T9TK3rj13JyJ8ivA34MRqKSuNJQl1ijJItwWik0edOnWz0ulPd9E97R9sfjzXu3u3kaaOdHEx1JTG4+DHH3r3yMn7s3xJRF4rS30bLu1OnaEj0GlPcaG2APrSHoxGHu7O95RhDIPDg8UCU/klS13j48WSKpuW0Za9EYsmuRORAV4IXz0nHRAsNiUi769ddmsZrdcxYXXM9O+jcoOVsUmWSRVCg4xh/bm917jZbBVonCweuv5SB/0rYUcXz1IwVaFKP9KnZKKS/RE/cRJPa39imZfTZ2hptj0Uc1r54xqyd0U6z96Iq2bsqv340HgTpc2BSOhMRPGK2umlSaa7cmr4kzkQkyZMv46BTIHkgHovR9o6EQQFKLMXu5maacR02rq7DRktDGEfNYiboz/bZx0uZfWtNegY9slSUMjodMksK2dO29yFlW4PtUVWehqTIOLoX0u3SiMaecHLfp90EqwULm6zHPw3934Ox1FfRYFvSmUy5hBNKNh9MJWhmnfRq795kqkouJlzYLsaR++vRRk/u7hPxqZJr31MqEK88wENodVFdCAvxS7rcYa4l11uqoPg7FhbskILPJi0Fn02m754tKHi6cECYOvoZCX+WcsbCbmNURIOaDx1uAgrEwqdO0T9Vx07QXyqgjjIqoc7FZOrrSCKC4rucnyUSQSKdSf5LM1Jlva917S940XjosKuKpvvLYMtRp4GBwSQo/q+q8YP6/PJrNasEF0Mk46JCLtevXDzWTA9VxBy0Eyfzq8N1yHu4iqp30PJi7WN79wZjhKuOzNXbDpeCvKqzK3mUvrmaiNujxg8dcoiWz+F2IL6C47D7kEOUiPRGlOP8TjSKXIqZc34p+kUUnL5kvGNlIxccH3UcPrx9zIlWGvC22TuUaKUBHMa8qZ/FZyxhzFcyoU9XQk2WO9bRnEyUnJLdsY5Tp6iIPif6DubZPIGaHeCUnXzxzoHg/5L8/SGSOZyHnYf+N0kXrsMVrkP81yMLs5uAsbYSjbf8e3PwxCGf0S2/PtqearasIUrRntGXJBnviFgwIub6VeegqFwV84p/xHqC8FT6qF7MeMkt8eum0wIRdeUidJV1pnn0Ha6IdWBvq/+tGG3fHj+0xz4PhtsiSdkc7hO0/9VMh0Bi0TreVR3du9ejcwGnWhNxYj8T8dipIJ1u0fbgqRMEAo2SNtqpePDYkRRJJmpP0hS0h12uUEWzA4ECLE2GqclEhJiMeFcidYpoVFs8dqSlPdV9KhmLnzhCXHfqnW10UBvhYOLYkc5gNNgSORWKxuNgW5KpaORU6kR7FBwKfUwmSzaltniyuRA5mdi9a3uz6CeSX7O3qX0fWtJlPoh8+i43N3kKAmDBNt+717bbabPvIgg9mVeIK0HId73x8KnM0kLu8aD5kF5dkQePUW0/tvOQo5FF47leVVYMOIqVHR+kspCm9c+n8v399IxoYM8n7GUf9FNZCOAPz+llp/vTE9e2tyshK9DywHKJApeIp0ScTpr+EAlnx0QOpdkoSrHVfKpFm5hVi/bXUkvGdkayWPzTtkw/0zL9vO+vxiL9jEUqug5qxf6aPPSzrBcti4BwacbRJHCfPq1vrpBta/FtI/ERX6c6SKYlSfW/S675bkf2USSI7+MntrGPXFUwkAts55XxUrGMdo7R5MEshZoKOcbTuyLEsWm/FnBwNgbOUscKBE22wQ2KWIi9LkMwGRSeUjVGGu0fQz9Tie8+++HIt5/9+cs/HaxqJXppUtiTBoE9WQVpVKaICCg4KLMWnR1NNv0PPn3/xy++RHtRErGLtxi1tmiszffURoEIiQUKdlMzAv7evYVCKAshmm0BSXZTLYlGqfTA2sMCB0t7amw6HPRTtE8YIa26atWlF6fm1StqRg0hGG35k/meEFKGcgDvIcTJINx6AR1u/qvLboyvCohG9dedQO0/kRAIJZSbNhv/OM2Aca9VqqTLnEbbewFQb8b4qr+wfP4mjM9Gyf3Gz6rOYOooAXdIrXjyeNsPJFai9CGZot0Gh09MtwzN1G7QptZryLnr2BeOtCY/3ZcgOSQY/QP+RAhraU32nDgYCf5hj9ZysnlPwPsJ/ehWPxLNe+ro76f76Ojs1Ajpk5FU8x58wYvKlng0TkV+52uoDgX8ezwF5aBYKijpDfqC/nqU9Njh+HQf9lMwYYfrq3gbwXXSJ312q78n/Xrb3X5+8w74WHvlDwTcfl/A7fN73V7XNlhrAkUr1VCFhnp3Q63bW1UdcJUxRLMz6shXTZ1V1dZzRY99hFD3YkFwzhauVIK2okar4aUh8r+stePu9miitqMVqq3yB/ZotO+jzXu6ElHn73gd0VexNtsIzET8WEQHkcDzewnEAED00ZSo75WqL3pZu0eWRVZAFsBXYyyAzD+98GwvRotsLyarXlisxl9QrMZvK4YBdktxFONHvz50a8GA11Yw4C1VsM7eYl1hi562orPHm5FQ8rs6wiDtACFSnVbtwz8N/KLGT4ii0b/VAa26zl1TrR2gta+p03y17ppazed1VzdoBwLuap8GlNK4mZ/01ftdS13IX+/fYyzR72ppQ/lbtq9JoMTqGvDV1LprqSOf21ev1dS5q2u1gN8d8Ok9xYhz2WPHBF99LSFqrRtI662qCWzDhJoqAzLkU44Qi01VoRjGhP0TPfursSe9qudAoAgO1huvwsHk0SD4KMKWKoK4yl9iKlraEy3RCFOz2lqaMCZn/vqqOqFnVcaeYRjq6mgb1NNuBQh+v8uyBjXhsDfi2w5TTXGY/NCN22akttrtr9MO1NIoa7TaBhqnVkejrdcO0B/ChNpad7Vfo1LVXgsuRFojtS2tFjjCDaFAbRFcqGaEtQ7XZxlugIeLaTIarg3Xhwrr1FnqqBpeo0Zra8RbX2qedSJVV1tApfw1OxIpEHWXbZ7qa3gP1TcAdeoZdRqqadvshDqgsIQ+vjpvcaT1WZDWsky0TatqS1LIVCIYSxIn3tG8h39GwYrSBm6oQgfxziDEP0x93R5jEmnKqs1JtoNacumE1hgT4HVXVmvfUrNuL/1x0+9KefhJ+66yWl7SC+1b9RtfrRhT3eKrbUWLKVwJGQdHZTWNVcO7ymCs5SiOp472cDhKELbGYyncuRCQfguKtFZH6lqI7H+/z4NqBjk8rTG3XJrp0LXz78N2HP822KbYjpr6ArajNlAO2xFoqdvOdtQGthX0VYcDNWXxJyF/tWyrcviT41+SuEzo/DFZFJ1reD9eg04ZZmyqAv7/IV6DF8/1DtJQX0gafDuSBn0+Xe865HBuVOuHbqAO/4LW1jCtJWJa68M5HODT+EBNDQgKHXDVNVp1jdvfYN05LRF/S9CyYVsagvW1xWj+Ow9eOvWJpP8r9eav1WrqQeb/NVDDZN7nNgdaQCD8/vraYO124lVX+sTdEQqfH92DP6EJ8vswJ34/xnyAHqqrNfpA00ClCC5zGsKtYX+oxgJWqKGhLlBT7Ogr3n8kGm3vTMqJUl0jW9lXzWcQhAr+0Q1CWWP22RCqqQ9Z+oxUNwQDteX3abJkdThZv62nOafzXn4gYsi39MF+sjaEW1tqLV22thJdaC3epfWQrFdD8tdVVatDsqa8Q9I6MUSruJWaan1a/Pq0mBTY3+IPVlsxsiFQF2gJf9hS+Gv1HvWlqMXpXrAURfig+n+CD/LhqHo3bwYWHbBV66xKIUQ+P8Ah5KVNW8iahfyRUKu/TJC8VQ07gPR/Tv33OfXf53yPRMM7KBbKOuEj1fU1deUc3D6v3+sPlXtwE2TfBmPhd+oW+Ne7gAwHWgINoW1ABvyFBVtqgq313nJGE6ppCNbW/88c5GqVPkht4G34P2qD8tQGPhKLiWPx1ZOMTGxLQKv1u0k0rAu4SeIhNsan1bPgfKAePKBGIjmd2SQXgYGpJ1nIj1I1dVpdPdQJB+roFbVRg3+J/6shzodEbnqorsdDtY9LEfGsqdd8NXiFI586bMDBX4cuBKKfCnGB94WV1AZaamr9dR+giaAeMWQ/BkqMUK1WR/Kdl4YDDlej88bHs+ADi0aCXK3mr8WDVPvJdhSwogCcVcCveFwDPia974CkAeM94KtG8+iEuMFqfoVmqd96sAk+nvIDNC3EudWDo+BqdkAaat0Bv1LrVXvfEwxqmib/gHRES4R/ZYUJnBqv5q/BOoNDEzhovaA3qtGkoh2SAJQ29e46TEj1+05IoB4sMTPLAY1wkB7qRGlVVwPMoQ/0L5WqKZwAP2GTjxC4lmegprx+bUwQncaKmeJzCkyJn38w8xCwMEK1tfVWnrQ2GKxt8Zc4Vd+lCGJ1ALMbtcx1MQtndlYdrK6uq7d0VhcO17QW4QyZHr1LNvHV0JldD53GtzU+fgKC+8CS1jTwc4A1Ht/SDPuQqvC7at7830I88aIY8LOGfwAdd9CDNHjdtVimUvozjPGDBAnZmf9ay8IVFs2N9dL+lRDEX6fRHvY37ABWLQZG/xMrDmcp14exr/UN0P8xrviZb2Vcqd6OK/WtNcHqOpsswbzRdpUZaLW1iwZvVa2hMmvQu/DpXVQbXQQitfW1ViavIdISCNeWYvKswoMxCsI9ER/8JVnHWkLxSKgItQ28H/tKIlcRBrY28P83Dhb3ZKaWKnms2+H65/kmEU+IjNPOA4JX1+vck84vW7qMBD9alxBwZa9Xe0v3SJs7kviYw4SGHiJYYIdhhrtibRGYBXykbv0gkG5Mbk2N3qt0aNrs2jWQYpX86y7ciP/py8++/e5gETutDmXw0sn3qImOKvqhm2ZpDldVR7DTLN2pbNpCzZ16GTfBoa6zg6FD3sMV9KbC2RlMJCNfRePBlJPe+g67fk+TVesPuKpS8a9gk+/0u5pOu6p+jrfHuJ8idDce7W6Lx7ROKpJKNu9xVBBkFQ59ThwVBCtJB3ijb1J+Fwqbr2w3AzteUTh04yvrnLLZs5rAL7/4w5dF5i+i2ws1l3XVH8Fl/mmXO1Rucd9h3WRsd/DUqd0hmx0bDZ+KVB/Wd9V+hyAo0NMb0C+R/C5Ho1GKtrsqJfcFxHnWeAtLyX7RW2sIcJkirekobmkRHFi90aDDuDNmLS5LSDX0YftqG2KFoyJYdRIr2M0PzmBVdxHcQQFIHY6KkCrND85QydImjtiQxsbHlNSUbMMQ3VBB2SR92uxXeJD4gXDV+GrbPO1h2T2xcHmL3w6DEH1vxcL7YfB0UrYX/So2Tlejw4FdpQxfPo/Ho5FgzLbLADuB6Cq223gNzO2GcuZ+KzgOS+kJ60tyV9bXAMjOdZ1WfhnHD8Lmyqd5tO/oSKUJPOn0sXUKuw64zNFW67Y2qWBb5EA0qTsG0ZRX8jstGopWIkAACKL4IdCDU29K+7RZQ+ZLbb/m0H6JxzsiYYfWaLqIdLbHkl8bFjy2hYyF1WJ3RFJBZXH0b98c+e7LHz87xNaKh2G7o5t8ESVJpL6nYihdlYyxXU+4KqYT0L8tsgGsckxJHuwKsXk6FUl2hfS33wVhK+XcvZsb6TBsgxT+aftoMF62HnJKE3IQ6M4autFVp0wUNxLtpKETVkQ7ZZbknYvnQO/2QFei2akMeNjySVkbEXaKWaabeotEm3XbpL17TYsks0w89qdUs7lldKtY+cpmsS6TnmEyv/rswI9HDvzxW8xmKyz5FF/kcIfaks2FRrBi0sR2sNLMkVA0fCBGXaKtg//2+ZHPv/3ioFqZvXuLvNTNFfeX/tboNdv+ARtCPyTg/LJ3r+rStZ+2UqgrlaJzC3aDzXvkYY/unskYSqhVSeX3aOFgKljZQT8r4ceHPcd9YtOl2lNRqi7BxCS8kwQT+3vPuKMikmzB9MWIsqko0WfnNEeFgqLCgRBWKnSvke6OU2BnJ1fTq0N7dN9NS5V9HgGVdiOoiG4kaXMu1aEnCsQoud+hdQR/jieI0DtcFU6sM72Kxyp5rdVbxiJ6TctkvCGcoTeEK/KG8RKjlgnpbLfPBbv3Ne9h/z1+TVTwE3bq46duPBkzZpucPZ86dtGh0JbcX3QclfSFilTQH0wA+5oCoF0V+jLvqiheMRxPGXBZvALV4dLEE0Qbb79DnAtJ9ug8qXsXyoOSQRqr6uubZBYIWt3ftUSvRMYArj6l/3Xr0ohUxZCFzriMgewyfuHcUmeATt14gT6PnwSFU0bjunnhr2zSp4z44Clk7Gi2dzWJgCKCR058kdA3hM3ebr/TRgwcJ46YDmvv3iRExtviOkag3T2qtjHv4g1ZCTwIsMsk+0mywrhR3dA0qadwbWuotbUJeP/4ppa/uCpZ0sSzLzu1rpJ0W93+cpvjmZev9LiOE+b2aPwg4MGLl4Kct+NzE6zc4Eb6+WR6A8HPJaQjO/yvTCKCY99c+u7ZImBh18JxwLqw25CI4EqE4icNQNT0NIQi3mA9w3FpRNtav51ev4SIOM/ucdalUfjey77SVzTGeBb6VEPSxlu34KWuBz8Ty9h/rF2XGqXNZq1tSfwOFTpx5jniXc6cp8fMwJWtpaHMleWtpQuZC4P5nsH0yOX0CNI3SWRJyeSLYC1jw5nhfg+CZY8tSnw1hHTkVMNCIDNP7yBtEIft/8daL9E+wVzrPoEYJ2h9ovP7YEfEsEQtyc2dbLYaHFsZOtNDJFaEoTu53+m0Mg4nzdPJ9oo4BpqrkzRLjVKfoYskU4YJLf3Wz2t/zdFmpwqic0rSMJ6CB8DAsrLmp/+rOrDLVTutHSlgCl4fjXclkuCKnNzOfn9NI1gK8AjZlQd0ujiZI2NC5zQqePTSVVS8yutyeagSH0CPCCmYVuGzA+Fs78+k+9aycxdoCyEgzNVZJOM7P+3zHgX148h1Pau5+TsaMEe1X+E4SrjhAFuiw2H5pqWfUztvy0d8g7Z+ysFIEdqdEUiQiZAWSE1QKyq3HxisUzxagZ0R2iHbhvZMdn3e4cKYEIhiX6hgu8n1eNOeEnvKoN9OhYO6kOFXp5i9tVBryFtf22SogRobqoSo5Hsms6tjkizD2I56k0ok+O38RY0htZ1++gyN886XUeXW19N9ixypVnKKqqlCowZWVfBP4r51mPc7GAv0QvxFdU3LzT1jeeX8+8f6jORGN6BFnRPEmNkONfz4bYxDHXOSuzuE78hhxPFmFVzb5twgcY4K4LzMNC20XRO2d+9udNkSjH0V7cZDgS/5jj4AoksjvkYi1RSueUOkIUL9/3b9NoeFmVEhaSVqrid/7ybtBhWMSpJEZDfW6QuCwnGyq8zUW3pMr61wtsGJ9PJlxCy5PiOBkbJTq+mX0yoMjppPE5EKj+YCPp2OZuXWv//DD7ePcYg1lgHpx2Ui/se4hnLWIJhMtcbbHEW3uSIa5jb3eTv1iBDMSdQoTmK4T8s8uy/BnzPXz8AJt38iN/gSySroWH3em5/s5fRWK5mZx5kbs5KLU5aI9lP28lT2Ov87tS7hqM3oPO/N+vBD8x7fnk+3xX4mkpLeMKUZKxFUaQfuPKH5zm1cQo7bO+claozO7LhcNvZWqQ8k0gHObL09MLA2oc6c88M420p9s3iZiHc2tQu/GulAl7rpbNTf2I/+kHH0h0wXHxWGQXn5wH0Gp5oEdUEEld1mT0p6VzVc1gfFsHPIi/Zk5zcdbfzOrLvf/A2evdGci/1WXt6i6kA7P0J6KmjHXBSEWWSCTT/M1mOu4q3HChv/mnUaxUGkcRVv5Sh/MNohXDrA4V/MUROE7Af2xwNHPvv2m88OHjI+sQLGeLLqNKjjrxDyAjiimiweFOc7+Bh/xmB+xdzWjr5+BaWd22KWXH2bv/paBQpwq8GYy6/0RCekJwQnMOAUVNDDdGi7AUa8tVWflqPB5PcpGqXUMueGqtEnOrO+h8xJ78xvOu+HgB/fozvI8p1c7sf2jsjOsLtMYLnubgNs6VGAod+gd0a0EZk9fnSwkmr7Rw4/gooClg5kKJiM0Cj+LcGKK+vat0VwJH/DrolJc3TujwuFy0IJogYcTuuoizuI4quUfpeTqF7SWHPanm7rwAGD5dEA5vNgLBZJmCK8jeopYHXVlgqSFf0qxOx+i1P/noy2t0ScPl1BcMqhz3z0qyCCThkjpd1mANhKn2gCCY2p0AHq0SAVrTxjRT+oZkXBWbTZ9hYmNIrKyDs6SCLfhqL8gRhE+0ciHkyDnAof9yPC4/AUSR8zdOKp8kxEoPq10TY9QkIBTdNbZOUKfzMGYCWC+svocTRsJVmsUy0odVQaZYdkNQ2pePjzVOxrIYs8mF2oWdb5SnWJc9VncL+DzmXaw5WxFCuRzKMXRCMVb+OLEbM0iEejA6i4Tc8o0d1JYkivnM9OT6f7lpAnYmoBXD+HBc1cW6OpZR2U0aB1+SCRrZynetpv/ecQ0i3T0+twNarZlGf+5Kiw1ZJKShAxDvldtA7GZv6A2fke2kiZGKVgM+eGShnzgnLhYDcVEtpQamJo9B4IsTwnED0eDiDS3eq13Pz9/PWxDA1vYEyopeZraOQU2N5AY6BBswbPJ0bGmED0rCMstclT89u1HnbGd8gPjXrVP6Gowz5H1iMyxIf4wVTiffaX7Ww3OAG0azyo1ukU39a2dSeqKl/j1sJOnYqJ4yH+bFkR3MFUtne0gV2Ut9RIZYykVV2pa4zPnDzwibzXdSnSXGXUJjqFyiBltvcErd4o6JG9UlcianwUInnIe7ig3ZA0G1IqZsc+AlxLJlp2qmitpAWjqW3D4qKJSGskkYgkOuNEmLtx71apv9qjqZBJNIvBNjzHY3jTvOcEcZ/xE3Ki/NAeOxCO7d27/Z0zdbQ9CfMXmvgETEhYAxRq5vcI3vdZKpVoD8FN/C8OBfJfHCTc/sVBf9R91V8cp/BQcMXYxBgSa+aWOoOJSCzFTt/trc7WkH4Gye3nyWZ6kzza3ppyupq4fLJEz24qyKeS9KmXplmOnUTLoZjr11CsaHW1jtRG7KSraYdCRfs5fVo350AXfDMVbqZGLAOjJyMiJPTlShvYkmpuCdvDT1KrVTrS03Mn9cA1Uq6WlIpcqGIHNv/FgeiBf3EQAIxW6pAAflmD3xpbCFsGotXkiJZ7MyY3PLoKoNgdAuq0JYJhe/RR4xOTPDbuTsRjbZ9ux05qW/9kOVCKBeYtLl4rGdZ4ag20tGwPqsgGPT6vu6rBxQLt6KCWftlLdFVOCUPHYRCB8gGoiwTrI7WmfB+pJ/m+EAAfjF/dgRp3VX29QGBwFFb9iquiaMdq2gyOYr8DeS/P98l1nKPR5Id4PtHcDs2YfIal+LZsIcYKEqOh11Tk2lADFbsVMm9L21PtrOs+dMiMHOh2SOpCp8/n4phRiXioK0qvjTxqzoB86GgHPTkSDR6L0GcjMaezWj5bwv2gUZygr7OjF9C0X0pYgwChg9WFzMxAeux++vYdvUiyPXo8khDjN+lEIv7q3/UgRvTNyPTpVICHItEoxynCRz2FqP7RCI2EVi15QfXvqfZwBLQUdfU0o/o3I+wR6k4/zq5spi/NZZ9M6d8tIZJQYmMqd26IRm7pnXVBR1KJCMa9tXQFiVNmb2ZuT+gFjHhL9B3ZjM49RwMrz/i7HgiDdQOfB/m0tdxLWxUUpspiV3HCQIXUWVaU1vDdoxHyV79bzj7s3Vp56HRU2Lshju7+ORfrYk1qVA7zFgqlcLu827J9wGMU8G8Ea/Me3pjnkCOO2COTI9plgGK7rjE1Mu8FiAHH3r1WrQrJdFDslAYOdkm2i3y1KVm+YKYBBcAv6x9iNr6uyXJj+z5zV8ymwFT6WC7T7XQxUtvirQ2YhDlS29BgpYu/84f8Xm+EieGVNU6wx4YE+pFjTr6hdGYp6iOgWmbmKfJxXb29tXQByVIZ81jtOv06t7Hhq6Gv1dUFxg42zDMJnB0lWj4AJazzKybEjooWtno0IcYb3+GdVlOfIl0xVSC6l3P5zjoKHSMh3f+/c/HLWRoXX+Je1nLKvfPKy6pDVJdeH6hY3uFK/fpjLfNsVnT22wfBIk8RYN6pfDaPT90X0LZ4NiWusSiG0ZOjAH6S4KDSq/QVrqFZNRHpxNHp9JTWoR/63wT24Qr6x+OGCqR8XfsO02Ca5bUEE+GvbWGlSuxsFOSdbcp/Oj3G6VSCJwVXDFncrATjIFlXPaw2zA+b9ihSy8yPzqduw7RWf4vtnsTP+FAMjRU3q5XBgP3T7Jr1TrDwrlbnR9nFYBusR/nIsLVmcPf2sbe0tngbavVLIRXgvLrY8OOpyLZL1e3Q8RWTajtY31Bb5+WNNTHL18KSHLFvMT0+gnyEg4/0u9ci15+R6nBtMLIdjs6W5LvG9k5wRnsZnJnnRI+yg8uchXMHQGBIuA2QNuI/i0FinhYi3x1JBpsLIh7qodRUdDt1pFBB/QrcWcZwFCG2UDG/TsUe8UU3zfT8gJyFtqt39CNHy9+hajMXVdkCO+nAMUhJwfGs34nQeXuguyUa+ZGD55vmsnwrzoG7oaUaW+TjeGold3ZdjGjUpaZZOBiNWoqK1Y1e1GzhZm92vke9Vpqrn7s6Ov8oHggl7G2NkzreyeEajwejXRGrlSBE0tJGqGJtyCGjdRpyiOu2VjgOazabwX0e6cJ+bJux3bv5nqwg5osKDg0lpck2VbZ3BNsijfAjhXINfRhFoZCmVh3WdUAsxQNH2zutze+nr+CkLIEXLfG68bkYRUVLxtFoWhr6GaNUhmTOh4xr4umNzNyd9NoYdJlPrmWW+iT/cPr5i+zq4/T4qEpfOYqj1JJ4ZBtQHNR6Z4iMwy+BWNbqYvjSHU0yJedGBvXE0GeWM8/u5/tHcguXrTCZfb9fJzAXYQOWWWtrW0vPqqqq9P2iGw+3J7+MhiU5gLqz323c2Zv+NbutEX5UTfiNd4WoarIwrqU9DmW024wd3F11zN68/kZv3DD5OoLMEUrGKzp6gippLLolqYVKMWE9D4ycEvzG13lSg8tDJKwpj9Y6tw/O1956CTNRcKKoA3WXppUpmURFmNpmIFpMfGIrDf6+s6zC4t+4JiKzoLFFDnlf0IxVLw2TxcjFatvirK93/RMdb48XVRqC97BdKdEyuCNq+XcNkUiktR4d6NYtViMWp8+/bUg60yuHIGM5ENHcLXw/Uwor6bCy7A47dbfshg+bOeyY0pPmqMB3EbnpV6qUXGYenHz9V/zItrFrofowlIl6BhfsIiurKRFulcCvt72DXT3fiSSYeza2Ov1Uc12CdU7F23RROhoMRaKf7muPdXal1AS2HI20HGOxTyaELwMT7Cm4R2bQdB2EhT6KmwekJuY/+zzS8vt1wq5z1k74RZFOYJ66uGDpxOks8GA8dcruO2p9NkjwfgWbrm9JX9iAUMrmeUjBzFaQmWsb2fsrsJY7swyjqI1lTjPIYvv3cKSwq7VwMt7uVxm47F4YVm8KvtB795Sw1sOcEKioik0Hg2BMh9hjFs5I4WDVuDh7g8+XJshHniAN8o2J/OX+cmAjJLPCBpehIrBJezpsdhC21p5n56+m56/ley9trV7LvV5Obz7JP3qaGbm7tXxNbDP3lIWdJO0pUPSAxEVAyT/apMYLpql88gFiYVCJULSyBewvqxN09OGrWmFS0wvn0ysPkCNOeN+B81mIGANiZK6udtnOnDABBr/KH4eT0DGza1BsK62oJVqx3WiXiJTJjVtp1fsMr8AGoC0YtY4tP/gat0UCZL2WXrst1yvWe//M3OP0ch9StC2/pf2ilAnz16EWWtpID91M3xrNn3lQ9sA+XN04OqjVY7epu59tmsYdXGbAEXaFmKjuE+6/8DPkjj16/CPLGx0LCIV7bsmwaSKIoCApHwlhL84QahBtwHrpsgsLj9yLXfDkRAuV9KYl0hiLn0gEO5vixyOJ1mj8ROPR9nA4Emtiv37jpQRjaE8S13VSHCsba4iNU0q6d3lVODIzjwViR0nJumAWjhfMAT2zHl2JIwW1HBW6yyVOWms9fm+gRGVle+x4ZZJYEXh1EqdhRGVoNIMyOCpon6dOVjg6T7rldzd+uzT20ZTP/LMCwlKFkr90xy5dStq715CrIG3jLr5giPTKDiu/4Ev4d1y5q0t9owPq26O8bViBfXxbX/Rqj3a8PXKCRO7mPV7NqyFTt3Lo70xEkpHE8chnyU7ClD9BjaB8awmVDKdcK1NCL0uuHJxUUZGdVYt4fpWo9ktLKrqnfJLyi4Wk4Mq5eQ98mfSzh6kgkcPfBmfhT/ufV60UsZjnDZ2W/1i78P6UbTsYxFOYhjprj9LPx9D0yMdoOpE0m0ZO9fX53MPzuYcXmSQtFL3xKDC411OP7S+xci3HeEePs/JqYHprfSbX05ceuwI+heXx9OJLzOD4gsr2DS6EmRmV5ZbdTHILq6jzciN7Zz47tYEk2wuT6RvjzLgMp8+P5DZvUsUALQG9yt+9lu/pSfevcPbl6/tCCUWrrFsDoFUeD0Z1RlaNhc4joi5WFy2wP0tnBQLt5CdurfsTjQTq7XRHNgtrke05N9pj8K/4X7RXOuOJlFN5FB7vbO4osKGQ/J1CnJDSLtW2QxGmQ8rZfffxTs4R1WYETjB6D3Z2RrsPoqzecaL5eCfsYD7HKUTH2YEoIsz9idp3utwnmhNVTI1Pnaqu9bqP0qM4dJ465ff6lZFye+w/mk9Unvi9Trbc9ObPzUcrjxpvmnYxxWsW93ba5l634emO6m7+DG0EU8NS5f7M5bpRjgan7EiSkdQPiXhnJJHqdjoU/XW4nT6PxZe+qCu9rRUzeo7jwwi1Q1pjjEf6U+qorQ2FlJu9AcOnzaAYxjVD5xeJYFuzytT3HZ2HYfWQPNnsdSe76Z84fsXxi0hey9Ev9B8Hm32Wle2kVSV0ajnpbiHhUprlRCjWVpuo1ZaTTdRsS3cTtcvja6K2eXBNFjTlWnprjFTcpC0URxiNVSZPusNorzLZLdgnHe7dK75zwVDSGT7p+rT21CnzuZueXS4FGUOJmvLMiVwIWeInK8InmwQh4t0V4e4mK/I22VLCdn4ZCwuw7lRbqhjAlnm2Q2mhWnv3UuW9e3fTv5LsNZlymnZMOEAcrpKfwTk4XGVsKhVq4WQzMTQnKxNVcPGulA3gcartZuwc1+/pHDWxVg8a0NmN2t1UG/EiZVegsmzOnWqbhK3Z8SuRwMY9sciJI8nOeGqPW4s17oFbjLB5bu0k8TGdiL6hdeNXN35FG4UxINEMrNBppR7pPL4DbdKJqxiBdR53dR6vAvt3QNLCNpswKbeWzipirQsyCXfESTSSXMLWQDTUYKRKDiYSFb3wX6uijUBzv9MS7lBGraPaThEqgaX7D7f+688u0U6WhBEGcnYYZS99QFNdnQUNAc2LtOPWx/OuBqORoA04nVDIvihZNxXvajmaTHE6U1sUIJ59/hpJ7t1r/FS3QLQgCBFj7cK25RU5Y7JwtJtQ0GwM2fHUMCvNl77DlrFvK/nnYiX/TOKBT3V1sNk8kAxrx53h9300hKJ50FFq+xiLDofPiNPuX5EXrv14hFPR7rxE21GvjBXau1fW4VOvXrwlGGuJRIMhIiCRKmLe0dMXkdZgV9QgX7Hwf/+yCVhMsnjRmi0nusEhVFcF3BVOWd7fO2Nhj9Ry2UIEmVHD0M4+OoG9fj5mpF1fk5w4XnXaeOlwsZ01JrYwLlvmsTjSYLHVni9/rcuZehs+8I7aGSEiMOErxIfdBgCnThVCv8/v0pkMHaKjwVhbJPyjOV77G1WRjvud2gVtJqKq6JetAfvUlPpmpXG7Sg76xNFIJFow4lIo3BrEMdUcqQpHoqngn/d59/uq/I3eqvqaslBOL/J7aecj41uRVbawO5IpV7k3YXSfw0lw2wFcdTRUGYqHu0l44FIHW3DBp8rvVz8IpkQ8Gv0x3qk1al4jKxwV/PrzIz9+9nlBhAfNSfyvkUj9ZNUxttFS2XybNPHzVDUtEZ4+Q45f3C4a6dvZ80wy/3KWe7aB+fG7b7Vmu5kNjQFCFEdV4FY4AA8xPcSwGTFkHFrFtlpHI2z0XWi4wvbeFp+YFOsJP7W2ry7ZBkl+t1614ZLWegum/edV2xUS3/dfumIvgwAPV/tIys0MXsjMPLPKiTsJ6QTpSVN5gznAuaLg1h/lmnfmspbue5W/+qzQWqvInKSI++bZMhbXei0la1v0tkbqoqKzYM05lhjuoQyfM4cB5rHmPaiCGnj9qTyk8FAsTI/lfRHYgcnShL5S1LU9gyWBQKhbdZQe3tFYa5wY3ncuAUpVmmoS27xnJt9quTeLWnr5LeZfK7UA+jiJICiwXdtUAOpMJZb4XRu5iU3vVMm9e41t/anmdakGLBu6Wf9uox6t8ZauJGxF/hgjKOjM/EYPaxQLF+SS3DFWX0wcu0WcioVtouHxzq+KDcSu0dASKISi+/FvKYHJ4jDupBrKT1zi2Wk4a5maAnJTbWBG0kt8JSKVVqkZP39vtOC2vkTM5UqNQw5qHigwXfSySCVDUbFDnyKJSafqd0Gvxluz225bt9uquYQD2BWOt1QBHaro0KAT/sBR2gNOZFLWM6hHYsmuRORAV4JTqRYzWdE9MpP/QWMg0FPJP8sPOn7DUXX+0hslMBu4I5+/IbktQXveKSeyW4scB+Fgh351SBs56PFS3jHV4DB+TjuzzA7FBezzIduOOwwvUtUD90U9ViFXAlQ/wbagCDOyOeiLhYtCwW3nv3Z6Fzf7NY0mFI8fcxp31Lpahs1oPqcJKBdSw/bmsCjhNKc08XGhLlhYSAT0Xl92+xDoZHtP+KmGAT1qG5a99uNa+1XXItAubTmWrKiQKraXCKoUwJDtbwnHmjSLygXe9JZHYyza6cLRhN5jMHTymAMJfdwlMGaEQLL7Dzr0vh2WrWgfRfR9RgFbDmMY0Y88DFHhEDTRoqNA3w6XyQhTQR8vHBNaWUOmf4pjbI15yzw6CpIQWxL7bjeVMgPfNBY17aFfR9oStImP0IiDUSoFOPYDGiPch+rDFklEswdBUCEQmmxBJ4y3hZuOSeIOKxw98F5rrN/EW1Y6euDjr7UKBlvK1BVWrMUtW+lsI8ZWypUcdSga/iMdRe8zcN1bxxi3auPjDp1Nt+IcQ0W1XxTbdWAcKuKHsvmKvx9DhI5M08V4MqQqG8F2UIDDtEjqZs3JPdAcobAlaoVlU3Cb0qCE5/jDhwUvOdKVjEjlDw4PogNgWI22fZOKdLAH5a/t4UaMhaN4tLdAEBo+54BCmd/GEPFsYGtpFQ4z7LsG13U3fPikwNGu0KlTUjSeipwmoT8eawmmnJgXvTc4tAN+S5wNrtFq2IqSmJhECQVYQezClB67U8IrULmCYDHtKQT41M39jkoZvTTGL1Ooz2cimvxGsr1bQrJwG25V3Zh60EapQCKxHg/nSGvIq+KSyLfSYUmOtBL/+30HVj6loxpPNtE6mTXY7+lTLe4tVDLmMm0XAapTwNq/PV5Io4oWQpWSWArHTlZ7obZgtLKdZnhP0ct2+dzRdkJJTfwsF8ylghyo8VUYAJYX4kBQolSQAx51ySgHtCjFwhtgUXRLCyqiW1ZYohzYKtoq/X85jMGJ/9koBidcv54oI4bBiQ8JYfCr9FUQZADmJggysMdqx1LgiMmYqjybiu0VOiEVOdhvCVSC8Cji6iFuwhwpRXmlbPedMvr5pUQQg9JWLFwNIcu3hzIQyAE3CITpYstEwLAaK1YpqVs8WLa+zbzjPb1EpdGIsc8KCBYC9widtfjlFgT0s5jxK/uv9EB/rl9FGJQYNDDRW1jLDTwu0LmUjv58JH4cwbRIdKbd8mU00kGI/nn3N2EnR9AHAwDI48d1HQuVd6GSGfJil9lESyISTEVUK8REtHM1lGZWo7BJ+cSThkikRgn98y6uaWpAS9BcDuZa9MtRXdNpcchlYhVXDj7ss1pg6cuIqpvzDhAZM5kQiabOji/v1lUaUFg0luoZ2slCrVgpzE61d+75VExtxNgHYQemFmBz8+RCeuSVMkLum0u/GBOPlmzvQnb+hZh2/mNtWtVdupC5spwZHsxfnEcw5Jk5wRvDojE7eSszMC7uoZnh/q3V+2awx1KwiUqtxOS3JdrDbO0vDIjdSNNAyKJKGyCZrP72u4wWSMzEJ5iXGW0uxRq3VVk0KsBKcG7GWyvzve2l0sHJ+ohWxY7luuJGMc+/gOsot+lD9gPfYO2pkeIx48CQ/xBPpBLBdho58WGE4tuCxwnb1kVw/NJRjHtXZ4aDI9JKh12ud3bjLN0YWBNpzb1Dl8SEcKEYlerasWDo3Y0R6ZVC20SrZPTDFoBosDH/yWgxqaIgwmYyWgw4vS01u+8nOdsRq0DvDBgsyqvTKtGMffSdzCOXLVR2tpvyJFX96GK0Pn/UdlE5EnkiXE3aP6lwKC5j//JeuiP7/gt9fKn6F2SB+aW48gid6+fu8c6fyrkJ+IlvAn7im4Cf3nkTgIbj0fBBFfpFTDp4pEEhH1gHzaK8sl3eaubtrfZ7DRkgbbe3RmIzs7l4V8qhlJn2FiVVj6U9T5H2NKUdlRJIW4P7YHtzpbRr2mmofQFPmcVF9/zTtmsShQCWCUIRmUR64dMrAMMBW8FuNT41mfDo1p+/IHTDT+Y1y09FrllgvqnKmVcjP22/4zDHVfRmhbtza7q9qLbjNQz3KYVhNKrx3UnRvYVN+Idg9H0V/srRxNhnejMfd7exFrv42fmVdBilrVXk2NyhtKkXgSuHcQH48/spvKSuugPUnFRbnTOiWqbnqiirO9iDyygkAUctfleYdrYIs5DYn1le+GdpaQkKW4Dc0tc7DyM09GO87UOwJBVvs2EJmvnop5NloHofRcmzCROhSbMeXBkX+fy3UUOk1FLHEOLzve+9UjxsXsdQ9Y8+cCs6oINSo0aYVJdN5bnf+EWjRjzUkqevxJt+n2HrwT3NY5ja+PgHcZQ5Y2p6R95Y3S10/XOM+LuZ6h3gELZaV3/uVJJZay4I5jra9Y7SofJaZR7bUIqf3n6FcaA99X53vnpELOsdBjfy33CJ0dIe9sotBvdQ8hqD4+4Z1xisyUBVxW4IYVb0WLNKBCj0T1PbQhafey59qUvwvu98W6f64xMSy9jRfqlJNub3Y/D1bfHQexKWtrgxC1T54+Pa+zEBOhIZbIBwAXIn1VyUdfmDRBN6d5h4lGK2X08s2ZLgOxO2+TqATFBwsZf7LzfB7VY4zn91V2oSL1q+x5CocpWKJkcSh1e9Ybf9P0WSbmSE0l8a+aWSIWhkCi/yzIyXhw67qcwfQz8rUURHoP2q5nsmybAKOGECQqkLpYf9bCRkC17NHyQpBT4pqx44UmAlMGzcCn4f1oPpya0RguyhIpN0DoDk4KAA1x9rKqSdCp42kRmYyD7azG325+5cTS8uwr1u41x2+rUZXQ0RtHVAK9DOxN97zuQWFjNjY+nzUxKMLrcwK8pHZFkZXUjfPZtdPZ8bOiMx1vOPViWWFiLu9PQqB+zxYaqbGZ3LbU5rHhVgnMrTb93xl/oxI9LpCcw4eZmX49B5q5ChXA8C+qnm53gdcGJ/uSl5opBziYDWSxbNdfbXD8x19tf9f62KSfoye+IpzJKe3ksn0S0CMiNoIp5M/rEFNzO21flt+o2WW5zLvL4g8e1kcbZWR9UivDtHl7wSABD4oX8lPTZBs53v789Ozv29Z1gCNqW8nNdKSo1g9d8OZW72bi3NICfT9Z7s6g3k1Fl6gNhJekRaDtVuNYb92yK+TW/kZjczSwvsejn8DqSRxFbpvjkaHWc908GRLG3Aekl9httBHpGZOUsveoJWWuYXWHhhdmv5Wnr+embmFueNmkrP380NLAM7B+/lp+5rvoCGmBgDy9nZOUI6wVkaMgB/2Ju/uvqPtWlqJdf/OP9oQ3LLedL3H6fH7lN76aXz1FK6b4QqIzDnwGOziduvqQnOT7WUnlnhC+/h90dp696UCFZKl/2+GABKsB9kINZYgAzvhw07rSBeYf/xk1rMXM/V3Ovlj7KYsmm3Nm9khnszAxfT9/uhy788JRcFRD1ATGb7873wAaZ1yd9ZSQ9tynLk3rzNLS7IilKxzNCb3MaGuS7vQ212iTyO/NCfE79LK+QWI0mayW02hVZ+h/iLYkp+dnewaPnpnDYOdF3LD12vrupVdNxhjd3gKNDuGoU5YNw/rY4sqQkqJSG2WWCwAW9lp0p+0PksFk9VlqhUW4FBaZvMgsT1cRjKBAnrw3mBTI8sCaNi0eoZtTk+j6U2P5dbG/FjHIVqjLJqIiqOoU7Uw1YXrcvVdluKFUmLpevj7PNCfI8Ap3NBJYAzNB7shbGz618JJBVXHbWeNq8f0SzyOcaGxsXcoZp2ie1xMa8ocXiiidKdYVhNpO0IK7s8FYN0d6FzEdi33SXcmUx0E0dnXcUI7+UdHJi0SphU61nAusur9Weu9WeF69TXPs3nx3RSA/iJARSYZYu2LBlh+y/CWosLB/CqqBG3RjNZHSBxbFeBEbeOFMQAG6qvjjIuJC1za+3QnLqd+6H/rdz+16Evk8i9VAzHBLeORZSSkwoGOyO8g3jGStzpH49VRpVeAuecfq9ZSKWhFpbr2e1Dpi7F5VjbBqqFvBMcMB7U22y0PbntHTbaH7XTTf8Piiz3mcMVAwA=';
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
ver: 73, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy,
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7100');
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
var _ELD_NPC_FAC={"芙萝伦丝":"s","玛蒂尔达":"s","斯卡蕾特":"s","佩拉":"s","科琳娜":"s","奈丽雅":"s","阿米拉":"n","塔玛拉":"n","迦娜":"n","娜迪亚":"n","雅斯敏":"n","妮菲塔丽":"n","切莱丝特":"v","比安卡":"v","索蕾娅":"v","佩特拉":"v","缪琳":"v","洛蕾塔":"v","瓦妮莎":"v","珂赛特":"v","娜塔莎":"v","洛伦佐":"v","尼希尔":"m","蜜铃":"n","铃薇":"n","雪糯":"n","米霜":"n","青芽":"e","铃露":"e","空条馄饨":"d","莎拉":"m","娜娜":"d","小红":"d","艾拉丝":"d","艾莉希亚":"h","薇薇安":"h","蕾娜":"n","塞拉菲娜":"n","阿斯塔莉亚":"d","米娅":"d","卡琳娜":"d","莫甘娜":"m","贝阿朵莉丝":"m","莉莉姆":"m","赛西莉亚":"h","莫里斯":"h","莉莉安":"h","玛莎":"h","加雷斯":"h","菲奥娜":"h","露露":"h","卡蜜拉":"m","芙蕾雅":"m","丝缇娜":"m","巴尔萨泽":"m","希尔薇娅":"e","艾琳娜":"e","芙洛拉":"e","塞拉斯":"e","维多利亚":"d","巴克":"d","托比":"d","索林":"n","灰鼠":"n","克劳德":"n","露娜":"n","莉亚娜":"n","蕾欧娜":"n","巴顿":"n","奥菲莉亚":"h","伊莎贝拉":"h","莱拉":"h","可可":"n","芙兰卡":"n","艾薇琳":"h","奥萝拉":"e","诺薇娅":"n","夏洛特":"s","克洛伊":"h","塞壬娜":"s","帕芙":"s","萨菲拉":"m","希尔菲":"n","露蜜儿":"m","布蕾尔":"n","克蕾雅":"h","洛琳":"h","赛琳":"h","索菲亚":"h","诺拉":"h","绯莉娅":"d","莉薇娅":"d","雷娜塔":"d","塞薇拉":"m","瓦伦蒂娜":"m","梅菲丝":"m","芬里尔娅":"m","艾尔菲娜":"e","洛蕾莱":"s","掌柜白露":"n","绯夜":"n","希娅":"s","莉兹":"m","艾丝特尔":"d","爱茵莱斯特":"d","卡珊德拉":"h","格温多琳":"h","艾莉诺":"h","洛兰":"h","科莱特":"h","奥古斯都":"h","罗莎琳德":"n","温蒂":"n","蕾雯":"n","扎哈拉":"n","阿斯特丽德":"s","玛格达":"n","赫莲娜":"h","希尔达":"h","贝琳达":"h","玛琳娜":"s","阿黛尔":"h","瓦尔基娅":"m","西格莉德":"m","涅菲莉娅":"m","阿莱莎":"m","索兰雅":"d","瓦莱丽亚":"d","布伦希尔德":"d","赛蕾娜":"n","黛安娜":"h","塞西尔":"s","萝丝":"s","维拉":"n","瓦伦":"h","蕾蒂西亚":"m","芙蕾丝":"d","奥德里奇":"h","朱迪思":"h","克劳迪娅":"h","维奥莱特":"h","米拉贝尔":"h","米拉蕾娅":"s","维斯珀·暗潮":"m","巴博萨":"s","卡特琳娜":"s","潜渊老杰克":"s","卢克蕾齐娅":"m","老木匠汉克":"n","妮可拉":"m","希露":"h","菲尔":"e","露西娅":"h","奥蕾莉丝":"d","伊芙琳":"m","希尔芙":"e","塞莱斯蒂娅":"s","阿斯特拉":"n","米蕾娅":"h","贝拉":"h","修女艾玛":"h","梅琳":"n","琴音":"n","莉莉丝":"m","瑟琳娜":"m","维克托":"m","薇尔":"m","克拉拉":"h","老约翰":"s","霜翼":"d","莫瑞丝":"n","夜璃":"n","蕾拉妮":"n","蒂芙尼":"m","黛西":"m","布伦达":"n","雪绒":"n","风铃":"n","米露":"c","翠蔓":"n","赤璃":"m","希波吕忒":"n","米莉亚":"n","阿塔兰忒":"n","伊丽丝":"n","维蕾娜":"d","露米娜":"d","缇娅":"d","莓糖":"d","巴尔克":"d","绯晶":"d","珀光":"d","赤岩":"d","翠鳞":"m","汐雅":"m","糯糯":"m","玛格丽特":"h","克莱尔":"h","安洁":"h","佩妮":"h","叽咕":"n","洛蒂":"n","菲莉丝":"h","珊妮":"s","芷兰":"n","枫影":"n","露芽":"n","银枝":"n","粟米":"h","烈影":"h","白果":"h","小铛":"m","幽璃":"m","织月":"m","莹泡":"m","绯蕊":"n","晴羽":"n","沙琳":"n","星璃":"c","幽纱":"m","炽绒":"n","凛晶":"n","碎岩":"m","瑶瑶":"n","塞勒涅":"c","星岚":"c","璃月":"c","星遥":"c","绵朵":"c","绒雪":"c","诺克蒂娅":"d","菲雪":"d","伊瑟琳":"d","灵罗娃娃":"h","格温":"h","米莉":"h","雪莉":"d","烬翼":"d","卡洛琳":"s","玛拉基":"m","德拉科":"m","莫德":"m","艾玛":"h","白露":"n","汉克":"n","老杰克":"s","维斯珀":"m","泡芙":"s","小泡芙":"s","格雷":"n","艾斯特尔":"d","塞西莉亚":"h","赛勒涅":"c","赛壬娜":"s","赛拉菲娜":"n","赛拉斯":"e","赛西尔":"s","赛薇拉":"m","塞琳":"h","塞蕾娜":"n","希尔薇":"e","艾尔菲":"e","银枝婆婆":"n","阿瑶":"n","贝阿特丽丝":"m","维蕾娜·圣罗兰":"d","艾莉希亚·圣瓦伦丁":"h","奥蕾莉丝·蒂娜":"d","贝拉·冯·海因茨":"h","洛兰伯爵":"h","玛莎大婶":"h","大副老约翰":"s","珊瑚姬":"s","诺艾尔":"h","露丝卡":"d","薇奥拉":"e","汐琳":"s","瑟兰":"m","瑟莉丝":"d","法芙娜":"d","莫妮卡":"n","温妮":"h","格蕾塔":"s","艾米雅":"h","丝黛拉":"m","布兰琪":"h","奥莉薇亚":"e","伊索尔德":"h","凯瑟琳":"h","尤菲":"m","希尔瓦娜":"e","卡西娅":"m","海伦娜":"s","星汐":"c","阿丽亚":"c","维罗妮卡":"m","米洛拉":"s","艾尔莎":"n","伊莲娜":"n","绯雪圣礼使":"h","圣诞老人":"h","女圣诞老人":"h","莉薇":"e","塞拉菲尔":"c","奥蕾拉":"c","玛尔戈斯":"m","伊芙蕾":"m","克洛维斯":"m","维斯塔":"m","墨尔维斯":"m","卡拉":"m","阿撒托莉":"m","玛尔菲":"m","梅根":"h","花婆梅根":"h","麦饼摊阿婆":"h","鲍勃":"n","车夫鲍勃":"n","老车夫":"n","艾达":"h","卖花婆":"h","鹿裔卖花婆":"h","皮特":"h","鞋匠皮特":"h","老修鞋匠":"h","达伦":"h","码头工达伦":"h","里昂":"n","吟游诗人里昂":"n","阿杏":"s","渔娘阿杏":"s","老吉姆":"s","吉姆":"s","奥莉":"e","露西尔":"h","克里斯汀":"m"};topWin.__eldNpcFac=_ELD_NPC_FAC;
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
var _ELD_P4_COMMIT='e2a7a7f3ebb9b0be7bb8ff5bab207381621c76a1';
var _ELD_PORTRAIT4_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["露西尔","克里斯汀","空条馄饨","莎拉","娜娜","尼希尔","蜜铃","铃薇","雪糯","米霜","青芽","铃露","芙萝伦丝","玛蒂尔达","斯卡蕾特","佩拉","科琳娜","奈丽雅","阿米拉","塔玛拉","迦娜","娜迪亚","雅斯敏","妮菲塔丽","切莱丝特","比安卡","索蕾娅","佩特拉","缪琳","洛蕾塔","瓦妮莎","珂赛特","娜塔莎","洛伦佐"]);
var _ELD_PORTRAIT4_BASES=_ELD_P4_COMMIT?['https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_P4_COMMIT+'/portraits/','https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_P4_COMMIT+'/portraits/','https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@'+_ELD_P4_COMMIT+'/portraits/','https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/'+_ELD_P4_COMMIT+'/portraits/']:[];
var _ELD_PORTRAIT4_N5_BASES=_ELD_P4_COMMIT?_ELD_PORTRAIT4_BASES.map(function(u){return u.replace('/portraits/','/portraits_nai5/');}):[];
var _ELD_PORTRAIT4_N5B_BASES=_ELD_P4_COMMIT?_ELD_PORTRAIT4_BASES.map(function(u){return u.replace('/portraits/','/portraits_nai5_b/');}):[];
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
var _ELD_PORTRAIT_ALIAS={"Florence":"芙萝伦丝","碧波领航员":"芙萝伦丝","Matilda":"玛蒂尔达","绯焰炮娘":"玛蒂尔达","Scarlett":"斯卡蕾特","黑帆魅影":"斯卡蕾特","Pella":"佩拉","珊瑚拾宝娘":"佩拉","Corinna":"科琳娜","蒸汽兔匠":"科琳娜","Nereia":"奈丽雅","浪涛吟唱者":"奈丽雅","Amira":"阿米拉","星井观星巫女":"阿米拉","Tamara":"塔玛拉","烈阳锻炉之狮":"塔玛拉","Janna":"迦娜","琥珀盐泉老板娘":"迦娜","Nadia":"娜迪亚","残帆毒蝎姬":"娜迪亚","Yasmin":"雅斯敏","丝路驼铃领队":"雅斯敏","Nefertari":"妮菲塔丽","沉沙守陵圣女":"妮菲塔丽","Lucille":"露西尔","圣银守誓者":"露西尔","Christine":"克里斯汀","绯烬女爵":"克里斯汀","流浪剑士巫妖":"尼希尔","晨露守铃娘":"蜜铃","巡原采盐娘":"铃薇","寒冰抱坛兔":"雪糯","冰窖守酒师":"米霜","橡果怪力妖精":"青芽","铃兰哭包药灵":"铃露","Nihil":"尼希尔","余生剑士":"尼希尔","Miling":"蜜铃","Lingwei":"铃薇","Xuenuo":"雪糯","Mishuang":"米霜","Qingya":"青芽","Linglu":"铃露","馄饨":"空条馄饨","Sarah":"莎拉","赤狼女王":"莎拉","Nana":"娜娜","小红":"娜娜","灵罗娃娃":"格温","艾玛":"修女艾玛","白露":"掌柜白露","汉克":"老木匠汉克","老杰克":"潜渊老杰克","维斯珀":"维斯珀·暗潮","泡芙":"帕芙","小泡芙":"帕芙","格雷":"灰鼠","艾斯特尔":"艾丝特尔","塞西莉亚":"赛西莉亚","赛勒涅":"塞勒涅","赛壬娜":"塞壬娜","赛拉菲娜":"塞拉菲娜","赛拉斯":"塞拉斯","赛西尔":"塞西尔","赛薇拉":"塞薇拉","塞琳":"赛琳","塞蕾娜":"赛蕾娜","希尔薇":"希尔薇娅","艾尔菲":"艾尔菲娜","银枝婆婆":"银枝","阿瑶":"瑶瑶","贝阿特丽丝":"贝阿朵莉丝","维蕾娜·圣罗兰":"维蕾娜","艾莉希亚·圣瓦伦丁":"艾莉希亚","奥蕾莉丝·蒂娜":"奥蕾莉丝","贝拉·冯·海因茨":"贝拉","洛兰伯爵":"洛兰","玛莎大婶":"玛莎","大副老约翰":"老约翰","珊瑚姬":"米拉蕾娅","绯雪圣礼使":"诺艾尔","圣诞老人":"诺艾尔","女圣诞老人":"诺艾尔","莉薇":"奥莉薇亚","奥莉":"奥莉薇亚","花婆梅根":"梅根","麦饼摊阿婆":"梅根","车夫鲍勃":"鲍勃","老车夫":"鲍勃","卖花婆":"艾达","鹿裔卖花婆":"艾达","鞋匠皮特":"皮特","老修鞋匠":"皮特","码头工达伦":"达伦","吟游诗人里昂":"里昂","渔娘阿杏":"阿杏","吉姆":"老吉姆"};
var _ELD_PORTRAIT_SET=(function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["丝缇娜","伊丽丝","伊瑟琳","伊芙琳","伊莎贝拉","佩妮","修女艾玛","克劳德","克劳迪娅","克拉拉","克洛伊","克莱尔","克蕾雅","凛晶","加雷斯","卡洛琳","卡特琳娜","卡珊德拉","卡琳娜","卡蜜拉","卢克蕾齐娅","可可","叽咕","塞勒涅","塞壬娜","塞拉斯","塞拉菲娜","塞莱斯蒂娅","塞薇拉","塞西尔","夏洛特","夜璃","奥古斯都","奥德里奇","奥菲莉亚","奥萝拉","奥蕾莉丝","妮可拉","安洁","小铛","巴克","巴博萨","巴尔克","巴尔萨泽","巴顿","布伦希尔德","布伦达","布蕾尔","希娅","希尔芙","希尔菲","希尔薇娅","希尔达","希波吕忒","希露","帕芙","幽璃","幽纱","德拉科","扎哈拉","托比","掌柜白露","星岚","星璃","星遥","晴羽","朱迪思","枫影","格温","格温多琳","梅琳","梅菲丝","汐雅","沙琳","洛兰","洛琳","洛蒂","洛蕾莱","涅菲莉娅","温蒂","潜渊老杰克","灰鼠","炽绒","烈影","烬翼","爱茵莱斯特","玛拉基","玛格丽特","玛格达","玛琳娜","玛莎","珀光","珊妮","琴音","瑟琳娜","瑶瑶","璃月","瓦伦","瓦伦蒂娜","瓦尔基娅","瓦莱丽亚","白果","碎岩","科莱特","米娅","米拉蕾娅","米拉贝尔","米莉","米莉亚","米蕾娅","米露","粟米","糯糯","索兰雅","索林","索菲亚","织月","绒雪","绯夜","绯晶","绯莉娅","绯蕊","维克托","维多利亚","维奥莱特","维拉","维斯珀·暗潮","维蕾娜","绵朵","缇娅","罗莎琳德","翠蔓","翠鳞","老木匠汉克","老约翰","艾丝特尔","艾尔菲娜","艾拉丝","艾琳娜","艾莉希亚","艾莉诺","艾薇琳","芙兰卡","芙洛拉","芙蕾丝","芙蕾雅","芬里尔娅","芷兰","莉亚娜","莉兹","莉莉丝","莉莉姆","莉莉安","莉薇娅","莓糖","莫德","莫瑞丝","莫甘娜","莫里斯","莱拉","莹泡","菲奥娜","菲尔","菲莉丝","菲雪","萝丝","萨菲拉","蒂芙尼","蕾娜","蕾拉妮","蕾欧娜","蕾蒂西亚","蕾雯","薇尔","薇薇安","西格莉德","诺克蒂娅","诺拉","诺薇娅","贝拉","贝琳达","贝阿朵莉丝","赛琳","赛蕾娜","赛西莉亚","赤岩","赤璃","赫莲娜","银枝","阿塔兰忒","阿斯塔莉亚","阿斯特丽德","阿斯特拉","阿莱莎","阿黛尔","雪绒","雪莉","雷娜塔","霜翼","露娜","露米娜","露芽","露蜜儿","露西娅","露露","风铃","黛安娜","黛西","诺艾尔","露丝卡","薇奥拉","汐琳","瑟兰","瑟莉丝","法芙娜","莫妮卡","温妮","格蕾塔","艾米雅","丝黛拉","布兰琪","奥莉薇亚","伊索尔德","凯瑟琳","尤菲","希尔瓦娜","卡西娅","海伦娜","星汐","阿丽亚","维罗妮卡","米洛拉","艾尔莎","伊莲娜","玛尔戈斯","伊芙蕾","克洛维斯","维斯塔","墨尔维斯","卡拉","塞拉菲尔","奥蕾拉","阿撒托莉","玛尔菲","梅根","鲍勃","艾达","皮特","达伦","里昂","阿杏","老吉姆","露西尔","克里斯汀","空条馄饨","莎拉","娜娜","尼希尔","蜜铃","铃薇","雪糯","米霜","青芽","铃露","芙萝伦丝","玛蒂尔达","斯卡蕾特","佩拉","科琳娜","奈丽雅","阿米拉","塔玛拉","迦娜","娜迪亚","雅斯敏","妮菲塔丽","切莱丝特","比安卡","索蕾娅","佩特拉","缪琳","洛蕾塔","瓦妮莎","珂赛特","娜塔莎","洛伦佐"]);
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
var _ELD_LOC_MATCH=[["dg_bloodcrypt","dg_bloodcrypt","六阶·猩红灾厄血狱","猩红灾厄血狱|永夜沉骨回廊|猩红血狱","m"],["dg_goldtomb","dg_goldtomb","七阶·沉沙黄金太阳王陵","沉沙黄金太阳王陵|黄金太阳王陵|太阳王陵","n"],["dg_abyssal_trench","dg_abyssal_trench","八阶·海渊归墟古神殿","海渊归墟|沉没古神殿|归墟海眼","s"],["dg_celestial_vault","dg_celestial_vault","九阶·苍穹星蚀裁决圣殿","苍穹星蚀|旧约裁决圣殿|星蚀裁决圣殿","c"],["wonder_abyssalthrone","wonder_abyssalthrone","太古魔渊王座","太古魔渊王座|魔渊王座","m"],["bld_star_well_obs","bld_star_well_obs","星月古井·黄铜星盘观星井台","观星井台|星盘井台|星月古井.*观星","n"],["bld_lion_forge","bld_lion_forge","红岩狮垒·烈阳锻火坛","烈阳锻火坛|崖壁比武台|红岩.*锻炉","n"],["bld_salt_baths","bld_salt_baths","琥珀盐泉·七彩钙化盐池","七彩钙化盐池|钙化盐池|玫瑰盐晒场|草药搓盐浴","n"],["bld_bone_tavern","bld_bone_tavern","枯骨沙峡·残帆黑市酒馆","残帆黑市酒馆|残帆酒馆|巨兽肋骨.*酒馆","m"],["ven_blackswan_reef","ven_blackswan_reef","维涅齐亚·黑天鹅暗礁泊地","黑天鹅暗礁|黑天鹅夜船|黑天鹅号","v"],["ven_jelly_atoll","ven_jelly_atoll","维涅齐亚·海月珊瑚环礁","海月珊瑚环礁|海月浅湾","v"],["ven_doge_plaza","ven_doge_plaza","维涅齐亚·圣星钟楼总督广场","圣星钟楼|白镜总督广场|白镜总督府|总督广场","v"],["ven_auction_house","ven_auction_house","维涅齐亚·星镜跨洋大拍卖行","星镜跨洋大拍卖行|星镜拍卖行|星镜金行","v"],["ven_opera_house","ven_opera_house","维涅齐亚·镜海假面大歌剧院","镜海假面大歌剧院|镜海歌剧院|假面大剧院|假面歌剧院","v"],["ven_glass_island","ven_glass_island","维涅齐亚·炽窑星琉璃工坊岛","炽窑星琉璃|星琉璃岛|炽窑工坊","v"],["ven_silver_harbor","ven_silver_harbor","维涅齐亚·银雾西港","银雾西港|维涅齐亚.*西港","v"],["ven_horizon_tower","ven_horizon_tower","维涅齐亚·望彼岸巨灯塔","望彼岸巨灯塔|望彼岸灯塔|东岸远征栈桥|远征栈桥","v"],["ven_shadow_alley","ven_shadow_alley","维涅齐亚·锈铃水巷暗市","锈铃水巷|沉潮暗阁|鸦面会|黑天鹅暗礁|黑天鹅号|黑天鹅夜船","v"],["ven_canal_villa","ven_canal_villa","维涅齐亚·运河水阁与水上商馆","运河水阁|水上商馆|水阁私产","v"],["ven_sunken_ruins","ven_sunken_ruins","维涅齐亚·潮汐沉城水底遗迹","潮汐沉城|白玉水底遗迹|沉城遗迹|沉没古水城|海月珊瑚环礁|海月浅湾","v"],["ven_grand_canal","ven_grand_canal","维涅齐亚·黄金拱桥大运河","黄金拱桥|维涅齐亚|镜海白城|镜海自由群岛|大运河","v"],["est_baron_west","est_baron_west","晨露领·白石男爵庄园","晨露领|白石男爵庄园|白石男爵堡","h"],["est_viscount_mid","est_viscount_mid","银溪南岸·子爵商道庄园","银溪南岸|子爵商道庄园|狮心子爵堡","h"],["est_count_inner","est_count_inner","紫薇晴坡·伯爵大庄园","紫薇晴坡|伯爵大庄园|紫薇晴坡伯爵堡","h"],["est_holy_grant","est_holy_grant","白百合圣赐庄园","白百合圣赐庄园|白百合圣辉堡","h"],["est_holydk_fort","est_holydk_fort","圣焰龙堡大领","圣焰龙堡","d"],["est_freehold","est_freehold","灰风自由自治领·灰风自由寨","灰风自由寨|灰风自由自治领|灰风自由领","n"],["est_drg_cliff","est_drg_cliff","霜焰悬崖栖巢","霜焰悬崖栖巢|霜焰栖巢","d"],["est_drg_keep","est_drg_keep","赤曜秘窟龙堡","赤曜秘窟龙堡|赤曜龙堡","d"],["est_blood_manor","est_blood_manor","绯雾暗夜庄园·绯雾血堡","绯雾暗夜庄园|绯雾血堡|绯雾庄园","m"],["est_shop_mid","est_shop_mid","金穗微风商行","金穗微风商行","n"],["est_guild_cross","est_guild_cross","鎏金驼铃商行","鎏金驼铃商行","n"],["est_ship_sloop","est_ship_sloop","“星帆号”单桅武装快船","星帆号","s"],["est_ship_brig","est_ship_brig","“破浪号”双桅武装商船","破浪号","s"],["dg_mossmine","dg_mossmine","一阶·苔石狼嗥古矿窟","苔石狼嗥古矿窟|苔石矿窟|荒草狼穴|废弃苔藓矿洞|灰岩狼穴","n"],["dg_sluice","dg_sluice","二阶·潮蚀沉钟旧水闸","潮蚀沉钟旧水闸|沉钟旧闸|沉船旧闸|断塔毒蛛地窟","s"],["dg_sunspire","dg_sunspire","三阶·炽沙日轮太阳碑廊","炽沙日轮太阳碑廊|灼沙太阳碑廊|太阳碑廊|炽沙碑廊","d"],["dg_frostlair","dg_frostlair","四阶·冰脊古龙眠寒窟","冰脊古龙眠寒窟|冰脊古代龙眠秘窟|古龙眠寒窟|冰脊寒窟","d"],["dg_starabyss","dg_starabyss","五阶·太古星辉裂隙深渊","太古星辉裂隙深渊|星辉裂隙深渊|深渊裂隙地窟","c"],["abyss_canyon","abyss_canyon","深渊峡谷 · 堕落龙渊","深渊峡谷|极北深渊裂谷|堕落龙渊|诺克蒂娅的龙巢","d"],["und_prison","und_prison","铁棘塔B1潮汐水牢","铁棘塔.*水牢|潮汐水牢|B1.*水牢","h"],["bld_broken_spear","bld_broken_spear","罗布尔·断矛酒馆","断矛酒馆|断矛酒肆|罗布尔酒馆","n"],["bld_silver_bell","bld_silver_bell","圣都·银铃旅店","银铃旅店|“银铃”旅店","h"],["bld_broken_anchor","bld_broken_anchor","潮风港·断锚水手酒馆","断锚水手酒馆|断锚酒馆","s"],["bld_bridge_inn","bld_bridge_inn","银溪渡·桥头旅店","桥头旅店","h"],["bld_shadow_lounge","bld_shadow_lounge","夜宴王都·星月暗影酒廊","星月暗影酒廊|暗影集市酒廊|暗影酒廊","m"],["bld_royal_palace","bld_royal_palace","圣都·圣辉皇宫与蔷薇御花园","圣辉皇宫|蔷薇御花园","h"],["bld_grand_cathedral","bld_grand_cathedral","圣都·大圣堂中枢与白百合禁区","大圣堂|白百合禁区|圣母寝殿|白荆棘圣殿","h"],["bld_guild_hq","bld_guild_hq","圣都·冒险者协会总署(星盘母殿)","冒险者协会总署|星盘母殿|圣都冒险者协会","h"],["bld_magic_academy","bld_magic_academy","圣都·皇家魔导学院与星象魔导塔","皇家魔导学院|星象魔导塔|魔导学院","h"],["bld_maid_manor","bld_maid_manor","圣都·白石专属女仆公馆","白石专属女仆公馆|白石女仆公馆|白石女仆协会总馆|女仆公馆","h"],["bld_dew_contract","bld_dew_contract","圣都·晨露自愿契约所","晨露自愿契约所|晨露契约所","h"],["bld_auction_hall","bld_auction_hall","圣都·鎏金穹顶大拍卖行","鎏金穹顶|大拍卖行|皇家商会总行|万国金秤大道","h"],["bld_ironthorn_prison","bld_ironthorn_prison","圣都·铁棘塔海崖重刑狱","铁棘塔","h"],["bld_gwen_shop","bld_gwen_shop","学者巷·莓霜针线屋","莓霜针线屋|甜心裁缝铺","h"],["bld_rusty_key","bld_rusty_key","罗布尔·锈钥匙地下黑市","锈钥匙|罗布尔黑市|地下黑市","n"],["bld_dwarf_forge","bld_dwarf_forge","黑炉街·索林矮人锻造坊","矮人锻造坊|铜须铁匠铺|黑炉街","n"],["bld_palemoon_keep","bld_palemoon_keep","血雾带·苍月孤堡","苍月孤堡","m"],["bld_elf_throne","bld_elf_throne","翡翠林海·精灵树冠王庭","树冠王庭|银叶王座|精灵王庭|精灵王宫","e"],["bld_obsidian_throne","bld_obsidian_throne","黑曜魔宫·绯月王座厅","绯月王座厅|黑曜魔宫(?!·夜宴王都)","m"],["bld_molten_hall","bld_molten_hall","赤焰王庭·熔金殿堂","熔金殿堂|龙眠黑曜宫|玫瑰露台","d"],["und_sewer","und_sewer","圣都旧城排水道·古墓","地下排水道|旧城排水道|旧城区排水道|圣都排水道|沉钟暗市|旧日地下墓穴","h"],["und_crack","und_crack","黑暗森林地裂暗道","地裂暗道|黑曜地裂","m"],["und_blood","und_blood","绯雾暗渠秘道","绯雾暗渠|苍月秘道","m"],["und_drow","und_drow","幽暗地渊·黑曜蕈城","黑曜蕈城|幽暗地渊|暗月渊都|主母议会殿","m"],["und_temple","und_temple","沉没星辉神殿地下裂隙","沉没星辉神殿|星辉裂隙深渊|星辉祭坛","c"],["bld_bell_tree","bld_bell_tree","绯铃花海 · 听风铃树","听风铃树|听风古树|听风铃","n"],["bld_honey_gallery","bld_honey_gallery","绯铃花海 · 晒蜜玻璃廊","晒蜜玻璃廊|原木风栅|晒蜜廊","n"],["bld_salt_pavilion","bld_salt_pavilion","绯铃花海 · 岩盐石桌花亭","岩盐石桌花亭|岩盐花亭|石桌花亭","n"],["bld_bell_village","bld_bell_village","绯铃花海 · 花藤角魔木屋群","花藤角魔木屋|悬铃风车廊|角魔木屋","n"],["bell_meadow","bell_meadow","绯铃花海 · 晨露牧风原","绯铃花海|晨露牧风原|绯铃角魔聚落","n"],["bld_mirror_ice","bld_mirror_ice","寒镜雪洼 · 寒镜蓝冰台","寒镜蓝冰台|蓝冰台|镜面冰台","n"],["bld_snow_brewery","bld_snow_brewery","寒镜雪洼 · 霜米冰窟酒坊","霜米冰窟酒坊|冰窟酒坊|雪兔酿酒坊","n"],["bld_frost_rice","bld_frost_rice","寒镜雪洼 · 冰泉雪米梯田","冰泉雪米梯田|雪米梯田|雪米田","n"],["bld_rabbit_igloo","bld_rabbit_igloo","寒镜雪洼 · 毛皮雪屋群","雪兔毛皮雪屋|冰崖雪屋|雪兔雪屋","n"],["snow_rabbit_hollow","snow_rabbit_hollow","寒镜雪洼 · 霜米冰窟","寒镜雪洼|霜米冰窟|雪兔洼","n"],["bld_oak_dewhall","bld_oak_dewhall","铃兰荫林 · 巨橡树心集露厅","巨橡树心集露厅|树心集露厅|集露厅","e"],["bld_lily_moss","bld_lily_moss","铃兰荫林 · 铃兰晨露苔台","铃兰晨露苔台|晨露苔台|铃兰苔台","e"],["bld_pinecone_granary","bld_pinecone_granary","铃兰荫林 · 树顶松果储粮屋","树顶松果储粮屋|松果储粮屋|松果屋","e"],["bld_fairy_spring","bld_fairy_spring","铃兰荫林 · 萤火聚灵泉","萤火晨露聚灵泉|聚灵泉|花苞藤亭","e"],["lily_fairy_glade","lily_fairy_glade","铃兰荫林 · 橡果微光谷","铃兰荫林|橡果微光谷|妖精微光谷","e"],["amber_post","amber_post","风语长原 · 琥珀商道驿站","琥珀商道驿站|古巨石阵|琥珀驿站|风蚀巨石阵","n"],["sunken_temple","sunken_temple","风语长原 · 沉没星辉神殿遗迹","沉没星辉神殿遗迹|星辉神殿遗迹|星辉遗迹","n"],["wheat_bridge","wheat_bridge","风语长原 · 麦穗岗与断桥村","麦穗岗|断桥村","h"],["ash_outpost","ash_outpost","风语长原 · 灰烬营与蚀月哨","灰烬营|蚀月哨","m"],["moonlight_altar","moonlight_altar","翡翠林海 · 月光祭坛与生命泉眼","月光祭坛|生命泉眼|精灵圣泉","e"],["sigh_outpost","sigh_outpost","翡翠林海 · 叹息古林巡逻哨所","叹息古林|叹息巡逻哨所|精灵巡逻哨所","e"],["glow_flower_valley","glow_flower_valley","翡翠高原 · 荧光花谷","荧光花谷|星露花亭|月华共鸣灵池","e"],["mist_deer_valley","mist_deer_valley","翡翠高原 · 雾隐鹿谷","雾隐鹿谷|百草雾屋|苔藓茸角工坊|灵泉暖浴池","e"],["hot_spring_drg","hot_spring_drg","极北龙域 · 炽泉栖谷","炽泉栖谷|龙翼温泉镇|巨龙熔泉","d"],["rotbone_hills","rotbone_hills","荒野 · 腐骨地穴与灰岩丘陵","腐骨地穴|灰岩丘陵营地|灰岩丘陵","m"],["harpy_cliff","harpy_cliff","魔境东缘 · 风啸云崖与羽冠悬巢","风啸云崖|羽冠悬巢","n"],["slime_cavern","slime_cavern","无垠大平原地下 · 虹光钟乳溶洞","虹光钟乳溶洞|凝胶秘沼","m"],["dream_abyss","dream_abyss","永夜魔境 · 裂梦迷渊","裂梦迷渊","m"],["purple_mist_valley","purple_mist_valley","永夜魔境 · 紫雾幻谷与魅影庄园","紫雾幻谷|魅影庄园|夜昙幻梦汤屋","m"],["bone_wastes","bone_wastes","永夜魔境 · 永眠骸骨荒原与冥府骨殿","永眠骸骨荒原|冥府骨殿|骸骨荒原","m"],["bld_dawn_plaza","bld_dawn_plaza","圣都 · 青铜钟楼与晨曦广场","晨曦广场|青铜钟楼|白荆棘圣像","h"],["bld_healing_house","bld_healing_house","圣都 · 圣都施疗院","圣都施疗院|白百合救济院|施疗院","h"],["bld_inquisition","bld_inquisition","圣都 · 异端审问庭驻所","异端审问庭驻所|审问庭驻所|抑魔黑曜地牢","h"],["bld_goldscale_hq","bld_goldscale_hq","圣都 · 万国金秤大道与皇家商会总行","万国金秤大道|皇家商会总行|金秤大道","h"],["bld_knight_arena","bld_knight_arena","圣都 · 圣银骑士团演武场","圣银骑士团演武场|圣银演武场|骑士团校场","h"],["bld_grand_theater","bld_grand_theater","圣都 · 圣火湾大剧场","圣火湾大剧场|圣火大剧场","h"],["bld_royal_library","bld_royal_library","圣都 · 皇家大图书馆","皇家大图书馆|绯红丝绒夜宴沙龙|白石执事行会","h"],["bld_sunken_market","bld_sunken_market","圣都 · 下城沉钟暗市","沉钟暗市","h"],["bld_iron_shackle","bld_iron_shackle","罗布尔 · 南门泥街与“铁枷”奴隶场","铁枷奴隶场|南门泥街|铁枷商会|奴隶场","n"],["bld_robul_guild","bld_robul_guild","罗布尔 · 冒险者协会大厅","罗布尔冒险者协会|罗布尔协会|边境协会大厅","n"],["bld_graystone_market","bld_graystone_market","罗布尔 · 灰石百族杂货市","灰石百族杂货市|灰石杂货市|百族杂货市","n"],["bld_goldwheat_inn","bld_goldwheat_inn","橡木开拓镇 · “金麦穗”酒馆与早市","金麦穗酒馆|金麦穗|橡木早市","h"],["bld_drg_forge","bld_drg_forge","龙脊王城 · 火山地热锻造坊","地热锻造坊|万翼栖廊|龙脊锻坊|鎏金宝窟鉴赏行","d"],["bld_shadow_alchemy","bld_shadow_alchemy","夜宴王都 · 暗影炼金工坊","暗影炼金工坊","m"],["bld_mirage_tower","bld_mirage_tower","绯砂绿洲 · 千帆沙港与赤狐幻蜃楼","赤狐幻蜃楼|幻蜃楼","n"],["bld_core_anvil","bld_core_anvil","铁砧堡 · 地心天砧大熔炉","地心天砧|大熔炉","n"],["bld_star_library","bld_star_library","阿卡迪亚 · 星辉大书库","星辉大书库|星辉秘塔书库","n"],["bld_gear_wheel","bld_gear_wheel","科洛诺斯 · 星轨巨轮工坊","星轨巨轮","n"],["bld_alchemy_spire","bld_alchemy_spire","奥蕾莉亚 · 琉璃炼金圣塔","琉璃炼金圣塔|琉璃圣塔","h"],["bld_velvet_loom","bld_velvet_loom","维尔薇特 · 银梭纺都华服圣殿","华服圣殿|银梭纺都华服圣殿","h"],["bld_azure_feast","bld_azure_feast","蔚蓝港 · 东海饕餮渔火大食街","饕餮渔火|东海大食街|蔚蓝食街","s"],["bld_star_sanctum","bld_star_sanctum","星陨悬庭 · 星母圣殿内殿与母池","星母圣殿内殿|星辉母池|星穹王座","c"],["wonder_cathedral","wonder_cathedral","奇观 · 白百合星辉大圣堂","白百合星辉大圣堂","h"],["wonder_council","wonder_council","奇观 · 万族议会穹顶","万族议会穹顶","n"],["wonder_lighthouse","wonder_lighthouse","奇观 · 太古海神灯塔","太古海神灯塔","s"],["wonder_dragonhall","wonder_dragonhall","奇观 · 赤曜星辰龙殿","赤曜星辰龙殿","d"],["wonder_goldtower","wonder_goldtower","奇观 · 金秤圣贸总塔","金秤圣贸总塔","h"],["wonder_starship","wonder_starship","奇观 · 太古星帆旗舰核心","太古星帆核心|太古星帆旗舰","s"],["wonder_bloodtemple","wonder_bloodtemple","奇观 · 永夜绯月圣殿","永夜绯月圣殿","m"],["est_npc_ironoak","est_npc_ironoak","铁橡男爵庄园（加雷斯领）","铁橡男爵庄园|铁橡石堡","h"],["est_npc_crystal","est_npc_crystal","琉璃泉伯爵庄园（艾薇琳领）","琉璃泉伯爵庄园|琉璃泉庄园","h"],["est_npc_goldwheat","est_npc_goldwheat","金穗白玉公爵堡领（格温多琳领）","金穗白玉公爵堡|金穗白玉堡","h"],["est_npc_blackreef","est_npc_blackreef","黑礁海崖侯爵庄园（卡珊德拉领）","黑礁海崖侯爵庄园|黑礁海崖庄园","h"],["est_npc_eveningwine","est_npc_eveningwine","月光晚风子爵庄园（艾莉诺领）","月光晚风子爵庄园|月光晚风庄园","h"],["est_npc_silverbridge","est_npc_silverbridge","银桥伯爵河谷堡（洛兰领）","银桥伯爵河谷堡|银桥河谷堡","h"],["est_npc_whitelaw","est_npc_whitelaw","白石天平庄园（奥古斯都领）","白石天平庄园","h"],["est_npc_blackthorn","est_npc_blackthorn","黑荆棘巡礼庄园（薇薇安领）","黑荆棘巡礼庄园|圣银黑荆棘小堡","h"],["est_npc_whitedew","est_npc_whitedew","白露百合圣庄（赛西莉亚领）","白露百合圣庄","h"],["est_npc_whitelion","est_npc_whitelion","白狮曙光堡庄（克蕾雅领）","白狮曙光堡庄|白狮曙光堡","h"],["est_npc_dawnwind","est_npc_dawnwind","晨风羽箭猎庄（洛琳领）","晨风羽箭猎庄","h"],["est_npc_moonpigeon","est_npc_moonpigeon","月影白鸽小筑（赛琳领）","月影白鸽小筑","h"],["est_npc_goldstar","est_npc_goldstar","曜金星辉庄园（索菲亚领）","曜金星辉庄园","h"],["est_npc_quietbell","est_npc_quietbell","静铃符文小庄（诺拉领）","静铃符文小庄","h"],["sky_halo","holy_cap","白荆棘天穹光环","白荆棘天穹光环|天穹光环","c"],["sky_rift","rift_lake","界隙高空时空裂缝","界隙高空|时空裂缝|时空裂隙|裂隙天瀑","c"],["sky_fall","sky_fall","悬空天瀑·虹环灵池","悬空天瀑|虹环灵池","c"],["sky_thermal","sky_thermal","龙域地热升流航道","地热升流|升流航道","c"],["sky_keep","cloud_keep","断云赤棘空堡(空坪)","断云赤棘空堡[^\\n]*空坪|断云空堡[^\\n]*空坪|空坪","c"],["sky_sat","sky_sat","七浮岩·云牧草甸","七浮岩|云牧草甸|云雾暖泉|星辉矿簇|太古禁殿","c"],["sea_fogreef","sea_fogreef","沉雾黑礁湾","沉雾黑礁湾|黑礁湾|雾锚暗坞","s"],["sea_wreck","sea_wreck","迷雾沉船坟场","迷雾沉船坟场|沉船坟场","s"],["sea_atoll","sea_atoll","星陨环礁","星陨环礁","s"],["sea_crimson","sea_crimson","赤礁自由港","赤礁自由港|碎礁黑港|碎礁深海沟|东海暗礁带","s"],["sea_brokenanchor","sea_brokenanchor","断锚流放岛","断锚流放岛|流放岛|黑旗议会|血潮角斗场","s"],["sea_tidewhisper","sea_tidewhisper","潮歌雾礁市","潮歌雾礁市|雾礁市|海渊浮市|潮汐暗拍亭","s"],["sea_sailbay","sea_sailbay","风帆荒湾（自由建港锚地）","风帆荒湾|风帆湾|荒湾木栈","n"],["sea_mermaid","sea_mermaid","海底人鱼宫殿","海底人鱼宫殿|人鱼宫殿|千丈光珊瑚塔","s"],["amber_wine","amber_wine","晚风谷·琥珀酿酒镇","琥珀酿酒镇|琥珀酿酒|晚风谷酿酒","h"],["whitedew_abbey","whitedew_abbey","白露溪·圣泉修道院镇","圣泉修道院镇|白露溪|圣泉修道院|白露百合","h"],["birch_farm","birch_farm","白桦农庄·溪谷伐木村","白桦农庄|溪谷伐木村|外围村落带","h"],["herb_village","herb_village","百草坡·药香村","百草坡|药香村","h"],["lily_valley","lily_valley","三叶草谷·铃兰村","三叶草谷|铃兰村","h"],["windmill_town","windmill_town","云絮原·风车牧羊镇","云絮原|风车牧羊镇|牧羊镇","h"],["coldpine","coldpine","寒松堡·矿冶镇","寒松堡|矿冶镇","h"],["mistpine","mistpine","雾松里·温泉驿镇","雾松里|温泉驿镇|雾松","h"],["starfall_mine","starfall_mine","落星矿镇·辉石谷","落星矿镇|辉石谷","h"],["sea_azure","azure_port","蔚蓝港·鲜鳞湾","蔚蓝港[·•]鲜鳞湾","h"],["freshscale","freshscale","鲜鳞湾·渔火村","鲜鳞湾|渔火村|白沙赶海村","h"],["seabuckthorn","seabuckthorn","沙棘驿·驼铃镇","沙棘驿|驼铃镇","h"],["holy_cap","holy_cap","圣都·圣辉城","圣都|圣辉城|圣城|白石之都|圣辉皇宫|蔷薇御花园|圣都皇宫|大圣堂|圣母寝殿|白百合禁区|白百合|圣银骑士团|白荆棘圣殿|圣都演武场|圣辉演武场|皇宫演武场|圣裔|内寝殿|晨曦广场|青铜钟楼|红瓦平民坊|钟声里|圣火港|圣火湾|晨露集市|晨露百货|金鸢尾|学者巷|常春藤|白石市政厅|高等法院|白石女仆公馆|白石专属女仆公馆|女仆公馆|白石执事行会|执事行会|晨露契约所|晨露自愿契约所|施疗院|救济院|收容所|慈幼|审问庭|督查院|巡查司|银铃旅店|白石工坊街|铁棘塔|金秤大道|皇家商会|铸币局|大拍卖行|皇家魔导|魔导学院|魔导塔|圣都大图书馆|皇家大图书馆|绯红丝绒|假面沙龙|官署|检控司|度支司|典仪院|审计署|白石天平|黑荆棘|月影白鸽|静铃符文|圣银蔷薇|圣枪白石|协会总署|星盘母殿|审判石碑|圣都内城|圣辉内城|圣都中城|圣辉中城|圣都下城|圣辉下城|圣都外环|圣辉外环","h"],["oak_town","oak_town","橡木开拓镇","橡木开拓镇|橡木|西境边防|橡木边防|金麦穗|老兵铁匠铺|铁橡男爵|铁橡庄园|铁橡堡|晨风羽箭|羽箭猎庄|青石镇边|晨露领|白石男爵堡|西境开拓带","h"],["root_market","root_market","树根集市·雾隐鹿谷","树根集市|雾隐鹿谷|灵泉林地|鹿谷|百草雾屋|灵泉暖浴池|浣纱溪|茸角工坊|苔藓茸角|古桦篝火坪|雾幕守望哨塔|静谧鹿角林|鹿角林|叹息古林|荧光花谷|星露花亭|月华共鸣","e"],["blood_castle","blood_castle","绯月古堡·紫雾幻谷","绯月古堡|苍月孤堡|绯雾血堡|绯雾庄园|绯雾暗夜庄园|紫雾幻谷|魅影庄园|裂梦迷渊|梦晶断崖|血雾带|夜昙梦雾|夜昙幻梦|夜昙汤屋|梦舞剧场|调香阁|紫晶温巢|血族古堡","m"],["bell_city","bell_city","晨钟城·晚风谷","晨钟城|金穗原|晚风谷|金穗庄园|金穗白玉|金穗堡|公爵堡|月光晚风|月光葡萄|紫薇晴坡|伯爵堡|内环腹地","h"],["centaur_plain","centaur_plain","苍风圣原","苍风圣原|奔雷古高原|万蹄风环都|风息圣泉|千矛竞速|鞍铠圣坊|琥珀商道|风语长原|无垠大平原|麦穗岗|断桥村|古巨石阵|虹光钟乳溶洞|凝胶秘沼|灰岩丘陵|灰岩营地","n"],["aurelia","aurelia","奥蕾莉亚","奥蕾莉亚|琉璃泉城|琉璃泉|百草谷|琉璃药香|药香女仆|炼金公会|炼金之都|琉璃庄园|琉璃堡|曜金星辉|曜金庄园","h"],["dark_palace","dark_palace","黑曜魔宫·夜宴王都","黑曜魔宫|夜宴王都|暗影集市|绯月王座厅|断剑禁塔|暗影炼金|深渊魔导|夜宴暗影斗技场|鬼火赌坊|魔境夜巷|魔王宫|魔族王都","m"],["frostiron","frostiron","霜铁要塞","霜铁要塞|北线长城|驯龙高塔|白狮曙光|霜铁镇北|龙骑停机坪|飞龙高塔|北境防线|霜铁","h"],["world_tree","world_tree","世界神树·翡翠林海","世界神树|翡翠林海|树冠王庭|银叶王座|月光祭坛|生命泉眼|精灵圣泉|翡翠高原|精灵王国|银蜜采花村|星露织风|古树回音","e"],["snake_valley","snake_valley","盘蛇温泉谷·骸骨荒原","盘蛇温泉谷|硫磺暖沼|暖沼|草药岩棚|黑曜哨崖|暖泉浅池|永眠骸骨荒原|骸骨荒原|冥府骨殿|乱葬岗|死灵禁区","m"],["star_well","star_well","星月古井驿（赤狐夜行水驿）","星月古井驿|星月古井|古井驿|沙海观星驿","n"],["redrock_lion","redrock_lion","红岩狮垒·烈阳石村","红岩狮垒|烈阳石村|狮裔部落","n"],["amber_salt","amber_salt","琥珀盐泉村（盐泉海陆聚落）","琥珀盐泉村|琥珀盐泉|盐泉村","n"],["bone_gorge","bone_gorge","枯骨沙峡·沙盗黑市营","枯骨沙峡|沙盗黑市营|沙盗黑市|流沙黑市","n"],["crimson_desert","crimson_desert","赤沙大荒漠·绯砂绿洲","赤沙大荒漠|鎏金沙海|绯砂绿洲|幻蜃楼|烈阳砺刃场|烈阳斗技场|千帆沙港|绯砂夜市","n"],["twilight_pass","twilight_pass","暮色峡谷·风啸云崖","暮色峡谷|魔狼营地|风啸云崖|羽冠悬巢|暖羽织巢|云海晒果|风铃空中邮站|暮色狼骨街|灰烬营|蚀月哨","m"],["sky_court","sky_court","星陨悬庭·星母圣殿","星陨悬庭|浮空列岛|浮空岛|星母圣殿|星辉白玉城|断云检戒台|云幕星障|观星书库|星茶露台|星辉母池","c"],["robul","robul","罗布尔","罗布尔|断矛|黑炉街|锈钥匙|铁枷|南门泥街|灰石百族杂货市|百族杂货市|金秤百族货栈|铜须铁匠铺","n"],["dragon_city","dragon_city","龙脊王城","龙脊王城|地热锻造坊|炽泉栖谷|万翼栖廊|巨龙熔泉|鎏金宝窟|宝窟鉴赏行|龙脊外市|龙翼温泉镇","d"],["silverfrost","silverfrost","银霜镇","银霜镇|凛冬圣脊|寒风孤崖|磐岩矿营|雪狐冰晶工坊|雪山温泉驿|磐岩热酒窟|寒带商镇|银霜","n"],["mirror_lake","mirror_lake","天镜圣湖·银溪渡","天镜圣湖|银溪渡|银溪|银波行旅|银桥伯爵|银桥河谷堡|银桥堡|桥头旅店","h"],["dark_forest","dark_forest","黑暗森林·蛛网宫","黑暗森林|蛛网巢穴|蛛网织命|腐骨地穴|菌灯夜茶|吊篮集市|银丝织造|千丝树冠|暗夜密林","m"],["red_court","red_court","赤焰王庭","赤焰王庭|熔金殿堂|龙眠黑曜宫|火山熔岩带|玫瑰露台|蒂娜皇室|雷炎熔岩裂谷|极北荒崖","d"],["chronos","chronos","科洛诺斯","科洛诺斯|齿轮重镇|辉石深层矿道|蘑菇烤窑|发条城|技师之都","n"],["velvet","velvet","维尔薇特","维尔薇特|银梭纺都|银梭礼仪|银梭大道|裁缝之都","h"],["snow_post","snow_post","雪线哨站","雪线哨站|黑曜堡垒|碎石谷|冻原霜火|霜焰悬崖栖巢|极北雪线南崖","d"],["frost_dome","frost_dome","霜花暖穹","霜花暖穹|极光玻璃村|幼龙托育苑|白龙酿酒花房|白龙家园","d"],["ice_canyon","ice_canyon","冰晶峡谷","冰晶峡谷|极光结界塔|冰晶矿脉|冰晶矿洞|白龙领|极夜冰雷秘谷","d"],["silveranchor","silveranchor","银锚湾","银锚湾|海务总署|百船坞|海风女仆分署|银锚船坞|远洋母港","h"],["rift_lake","rift_lake","界隙天坠湖","界隙天坠湖|天坠湖|无源星湖|裂穹之镜|悬空裂隙天瀑","c"],["arcadia","arcadia","阿卡迪亚","阿卡迪亚|星辉秘塔|附魔之都|铭文公会|星辉大书库","n"],["moonhook","moonhook","月钩岬","月钩岬|垂钓港镇|百竿栈桥|海盐鱼汤馆|海钓公会","h"],["warcry","warcry","战歌原野","战歌原野|霜蹄部落|断崖废堡|战歌角斗场|霜蹄","n"],["tidewind","tidewind","潮风港","潮风港|海鸥湾|潮风海风|断锚水手|靖波海湾","h"],["azure_port","azure_port","蔚蓝港","蔚蓝港|料理之都|美食家公会|美食公会|蔚蓝","h"],["cloud_keep","cloud_keep","断云赤棘空堡","断云赤棘空堡|断云空堡|赤棘空堡|裂云峰","h"],["starbay_main","starbay_main","碎星海湾·人鱼海域入口","碎星海湾|人鱼海域|星光浅湾|珊瑚浅湾","s"],["dragon_nest","dragon_nest","炽光龙巢","炽光龙巢|陨星孵育谷|龙巢暖崖|龙巢","d"],["whitestone","whitestone","白石关","白石关|扼喉要塞|入京关隘|帝国海关","h"],["thunder_step","thunder_step","雷鸣岩阶","雷鸣岩阶|暴风豪饮营|龙脊斗技坑","d"],["anvil","anvil","铁砧堡","铁砧堡|锻造之都|地心天砧|铁砧","n"],["dragon_cliff","dragon_cliff","陨龙圣崖","陨龙圣崖|龙语石碑林|太古龙语","d"],["sea_tidewind","tidewind","潮风港军港","潮风港|海鸥湾","h"],["sea_starbay","starbay_main","碎星海湾","碎星海湾","s"],["sea_anchor","silveranchor","银锚湾远洋母港","银锚湾","h"],["sea_moon","moonhook","月钩岬海钓浅海","月钩岬","h"]];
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
var _ELD_PARENT_BLDS={"holy_cap":{"n":"圣都·圣辉城","f":"h","b":[["bld_royal_palace","👑","圣辉皇宫"],["bld_grand_cathedral","⛪","大圣堂中枢"],["bld_guild_hq","⚔️","协会总署"],["bld_magic_academy","🔮","魔导学院"],["bld_maid_manor","🫖","女仆公馆"],["bld_dew_contract","📜","晨露契约所"],["bld_auction_hall","⚖️","鎏金拍卖行"],["bld_ironthorn_prison","⛓️","铁棘塔"],["bld_gwen_shop","🍰","莓霜针线屋"],["bld_silver_bell","🔔","银铃旅店"],["est_holy_grant","✨","白百合圣赐庄园"],["bld_dawn_plaza","🔔","晨曦广场"],["bld_healing_house","🏥","圣都施疗院"],["bld_inquisition","⚖️","审问庭驻所"],["bld_goldscale_hq","💰","金秤大道总行"],["bld_knight_arena","🛡️","圣银演武场"],["bld_grand_theater","🎭","圣火湾大剧场"],["bld_royal_library","📚","皇家大图书馆"],["bld_sunken_market","🕳️","沉钟暗市"],["est_npc_blackthorn","🖤","黑荆棘巡礼庄园"],["est_npc_whitelaw","⚖️","白石天平庄园"],["est_npc_moonpigeon","🕊️","月影白鸽小筑"],["est_npc_quietbell","🎐","静铃符文小庄"],["est_npc_blackreef","🌊","黑礁海崖庄园"]]},"robul":{"n":"罗布尔","f":"n","b":[["bld_broken_spear","🍺","断矛酒馆"],["bld_dwarf_forge","⚒️","矮人锻造坊"],["bld_rusty_key","🗝️","锈钥匙黑市"],["est_freehold","🏕️","灰风自由寨"],["est_guild_cross","💰","鎏金驼铃商行"],["bld_iron_shackle","⛓️","铁枷奴隶场"],["bld_robul_guild","⚔️","罗布尔协会"],["bld_graystone_market","🧺","灰石百族杂货市"]]},"tidewind":{"n":"潮风港","f":"s","b":[["bld_broken_anchor","⚓","断锚酒馆"]]},"mirror_lake":{"n":"天镜圣湖·银溪渡","f":"h","b":[["bld_bridge_inn","🌉","桥头旅店"],["est_viscount_mid","🏰","银溪子爵庄园"],["est_shop_mid","⚖️","金穗微风商行"],["est_npc_silverbridge","🌉","银桥伯爵河谷堡"]]},"dark_palace":{"n":"黑曜魔宫·夜宴王都","f":"m","b":[["bld_obsidian_throne","👑","绯月王座厅"],["bld_shadow_lounge","🍸","暗影酒廊"],["bld_shadow_alchemy","🧪","暗影炼金坊"]]},"blood_castle":{"n":"绯月古堡·紫雾幻谷","f":"m","b":[["bld_palemoon_keep","🌙","苍月孤堡"],["est_blood_manor","🦇","绯雾暗夜血堡"]]},"world_tree":{"n":"世界神树·翡翠林海","f":"e","b":[["bld_elf_throne","🌿","树冠王庭"]]},"red_court":{"n":"赤焰王庭","f":"d","b":[["bld_molten_hall","🔥","熔金殿堂"]]},"oak_town":{"n":"橡木开拓镇","f":"h","b":[["est_baron_west","🏰","晨露男爵庄园"],["bld_goldwheat_inn","🍺","金麦穗酒馆"],["est_npc_ironoak","🛡️","铁橡男爵庄园"],["est_npc_dawnwind","🏹","晨风羽箭猎庄"]]},"bell_city":{"n":"晨钟城·晚风谷","f":"h","b":[["est_count_inner","👑","紫薇伯爵庄园"],["est_npc_goldwheat","👑","金穗白玉公爵堡"],["est_npc_eveningwine","🍇","月光晚风庄园"]]},"frostiron":{"n":"霜铁要塞","f":"h","b":[["est_holydk_fort","🐉","圣焰龙堡大领"],["est_npc_whitelion","🦁","白狮曙光堡庄"]]},"snow_post":{"n":"雪线哨站","f":"d","b":[["est_drg_cliff","🐉","霜焰悬崖栖巢"]]},"dragon_city":{"n":"龙脊王城","f":"d","b":[["est_drg_keep","🐉","赤曜秘窟龙堡"],["bld_drg_forge","🔥","地热锻造坊"]]},"silveranchor":{"n":"银锚湾","f":"s","b":[["est_ship_sloop","⚓","星帆号快船"],["est_ship_brig","⚓","破浪号商船"]]},"crimson_desert":{"n":"绯砂绿洲","f":"n","b":[["bld_mirage_tower","🏮","赤狐幻蜃楼"]]},"anvil":{"n":"铁砧堡","f":"n","b":[["bld_core_anvil","⚒️","地心天砧大熔炉"]]},"arcadia":{"n":"阿卡迪亚","f":"n","b":[["bld_star_library","✨","星辉大书库"]]},"chronos":{"n":"科洛诺斯","f":"n","b":[["bld_gear_wheel","⚙️","星轨巨轮工坊"]]},"aurelia":{"n":"奥蕾莉亚","f":"h","b":[["bld_alchemy_spire","🧪","琉璃炼金圣塔"],["est_npc_crystal","💎","琉璃泉庄园"],["est_npc_goldstar","🌟","曜金星辉庄园"]]},"velvet":{"n":"维尔薇特","f":"h","b":[["bld_velvet_loom","🧵","华服圣殿"]]},"azure_port":{"n":"蔚蓝港","f":"s","b":[["bld_azure_feast","🍢","饕餮渔火食街"]]},"sky_court":{"n":"星陨悬庭","f":"c","b":[["bld_star_sanctum","🌌","星母圣殿内殿"]]},"whitedew_abbey":{"n":"白露溪·修道院","f":"h","b":[["est_npc_whitedew","🤍","白露百合圣庄"]]},"bell_meadow":{"n":"绯铃花海 · 晨露牧风原","f":"n","b":[["bld_bell_tree","🔔","听风铃树"],["bld_honey_gallery","🍯","晒蜜玻璃廊"],["bld_salt_pavilion","🧂","岩盐石桌花亭"],["bld_bell_village","🏡","花藤角魔木屋"]]},"snow_rabbit_hollow":{"n":"寒镜雪洼 · 霜米冰窟","f":"n","b":[["bld_mirror_ice","🧊","寒镜蓝冰台"],["bld_snow_brewery","🍶","霜米冰窟酒坊"],["bld_frost_rice","🌾","冰泉雪米梯田"],["bld_rabbit_igloo","🏠","毛皮雪屋群"]]},"lily_fairy_glade":{"n":"铃兰荫林 · 橡果微光谷","f":"e","b":[["bld_oak_dewhall","🌳","巨橡树心集露厅"],["bld_lily_moss","🌼","铃兰晨露苔台"],["bld_pinecone_granary","🌰","树顶松果储粮屋"],["bld_fairy_spring","💧","萤火聚灵泉"]]},"star_well":{"n":"星月古井驿","f":"n","b":[["bld_star_well_obs","🔭","黄铜星盘观星井台"]]},"redrock_lion":{"n":"红岩狮垒","f":"n","b":[["bld_lion_forge","🔥","烈阳锻火坛与比武台"]]},"amber_salt":{"n":"琥珀盐泉村","f":"n","b":[["bld_salt_baths","🧂","七彩钙化盐池与盐晒场"]]},"bone_gorge":{"n":"枯骨沙峡","f":"m","b":[["bld_bone_tavern","🦂","巨兽肋骨残帆黑市酒馆"]]},"ven_grand_canal":{"n":"镜海白城·维涅齐亚","f":"v","b":[["ven_doge_plaza","🏛️","圣星钟楼广场"],["ven_auction_house","⚖️","星镜大拍卖行"],["ven_opera_house","🎭","假面大歌剧院"],["ven_canal_villa","🌹","运河水阁私产"],["ven_shadow_alley","🕯️","锈铃水巷暗市"],["ven_glass_island","🔮","炽窑星琉璃岛"],["ven_silver_harbor","⚓","银雾西港"],["ven_horizon_tower","🗼","望彼岸巨灯塔"],["ven_sunken_ruins","🌊","潮汐沉城遗迹"]]}};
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
var _ELD_FEST_LIST=[{"id":"fest_aurora_dragon","ic":"❄️","n":"极光龙祭暨赤焰试炼","dateLbl":"1月15日–17日","dates":[[1,15,3]],"fac":"d","jump":"dragon_city","loc":"龙脊王城 · 赤焰王庭 · 霜花暖穹","cids":["dragon_city","red_court","frost_dome","thunder_step","bld_molten_hall"],"sub":"万年极光垂落雪脊 · 极光冰雕台、熔泉宴与驼铃大市（魔晶寒铁翻倍 · 露丝卡限定现身）"},{"id":"fest_ven_carnival","ic":"🎭","n":"维涅齐亚·千面狂欢周","dateLbl":"2月14日–20日","dates":[[2,14,7]],"fac":"v","jump":"ven_grand_canal","loc":"镜海白城·大运河与总督广场","cids":["ven_grand_canal","ven_doge_plaza","ven_opera_house","ven_auction_house","ven_shadow_alley"],"sub":"七日七夜星纹琉璃灯海、总督府百人假面舞会、发光花船巡游与沉潮暗阁假面盲拍"},{"id":"fest_white_lily","ic":"🌸","n":"白百合圣咏节 & 春巡礼","dateLbl":"3月15日 / 4月12日–14日","dates":[[3,15,1],[4,12,3]],"fac":"h","jump":"holy_cap","loc":"圣都大圣堂 · 白露溪 · 树根集市","cids":["holy_cap","whitedew_abbey","root_market","world_tree","bld_grand_cathedral","est_holy_grant"],"sub":"大圣堂白百合花海与浮花马车春市（庄园药草名酒+30% · 薇奥拉盛装巡游弹唱）"},{"id":"fest_elf_spring","ic":"🌿","n":"翡翠世界树·春露繁花市","dateLbl":"4月15日","dates":[[4,15,1]],"fac":"e","jump":"root_market","loc":"树根集市 · 世界神树 · 铃兰荫林","cids":["root_market","world_tree","lily_fairy_glade"],"sub":"世界神树荧光花藤与晨露水晶市集，精灵丝绸/花蜜/魔药全线云集"},{"id":"fest_ven_marriage","ic":"💍","n":"维涅齐亚·海婚大典","dateLbl":"5月18日","dates":[[5,18,1]],"fac":"v","jump":"ven_doge_plaza","loc":"镜海白城·黄金拱桥与潮汐沉城","cids":["ven_grand_canal","ven_doge_plaza","ven_sunken_ruins","ven_jelly_atoll"],"sub":"白镜女总督百桨礼船投戒入海，触发一年一度潮汐沉城深层古库大退潮12小时"},{"id":"fest_desert_spring","ic":"✨","n":"星井月泉沐盐节","dateLbl":"5月22日–24日","dates":[[5,22,3]],"fac":"n","jump":"amber_salt","loc":"星月古井驿 · 琥珀盐泉村","cids":["star_well","amber_salt","bld_star_well_obs","bld_salt_baths"],"sub":"银河倒映古井占缘夜市＋七彩盐池百灯共浴（泡泉回50%+3日免暑·伴侣共浴好感+8）"},{"id":"fest_founding_tourney","ic":"🦁","n":"狮心圣辉建国祭 & 骑士比武","dateLbl":"6月21日","dates":[[6,21,1]],"fac":"h","jump":"holy_cap","loc":"圣都演武场 · 晨钟城","cids":["holy_cap","bell_city","bld_royal_palace"],"sub":"女皇检阅皇家蔷薇骑士团与金穗骑士比武大会（优胜赏30金、精良/魔导神兵与皇室举荐信）"},{"id":"fest_star_tide","ic":"🌊","n":"东海噬星大潮","dateLbl":"7月20日–22日","dates":[[7,20,3]],"fac":"s","jump":"moonhook","loc":"月钩岬 · 碎星海湾 · 东海诸港","cids":["moonhook","sea_moon","starbay_main","sea_starbay","sea_wreck","tidewind","sea_tidewind","silveranchor","sea_anchor","azure_port","sea_azure","sea_tidewhisper"],"sub":"双月极退潮浮现百年古礁与沉船宝滩（垂钓奇物翻倍·港口关税暴涨 · 汐琳限定现身）"},{"id":"fest_desert_fire","ic":"🔥","n":"赤沙流火节 & 烈阳驼舟大会","dateLbl":"8月18日–20日","dates":[[8,18,3]],"fac":"n","jump":"crimson_desert","loc":"绯砂绿洲 · 红岩狮垒 · 沙棘驿","cids":["crimson_desert","redrock_lion","seabuckthorn","bld_mirage_tower","bld_lion_forge"],"sub":"千盏赤金天灯、沙海风帆舟竞速(赏35金)与烈阳锻火比武夜（沙海特产+35%/商行+20%）"},{"id":"fest_ven_lantern","ic":"🏮","n":"维涅齐亚·星藻漂灯夜","dateLbl":"9月15日","dates":[[9,15,1]],"fac":"v","jump":"ven_grand_canal","loc":"镜海白城·全城运河","cids":["ven_grand_canal","ven_canal_villa","ven_jelly_atoll","ven_shadow_alley"],"sub":"无月星夜全城熄灯，亿万发光蓝星藻与水母上浮、万盏琉璃莲花许愿灯顺流漂浮"},{"id":"fest_harvest_wine","ic":"🍷","n":"丰收金穗节 & 晚风谷酿酒祭","dateLbl":"9月28日","dates":[[9,28,1]],"fac":"h","jump":"amber_wine","loc":"晚风谷 · 晨钟城 · 铃兰村","cids":["bell_city","amber_wine","lily_valley"],"sub":"敲开头桶圣辉琥珀红酒与烈火陈年麦酒，铃兰村蜂蜜麦饼大赛与秋收篝火夜"},{"id":"fest_deer_lantern","ic":"🦌","n":"雾隐鹿谷·满月雾灯节","dateLbl":"10月15日","dates":[[10,15,1]],"fac":"n","jump":"mist_deer_valley","loc":"雾隐鹿谷 · 灵泉暖浴池","cids":["mist_deer_valley","root_market"],"sub":"银白满月下百盏鹿角琥珀提灯照亮古桦温泉溪，伴侣贴角定情与雾灯夜游"},{"id":"fest_blood_masquerade","ic":"🎭","n":"绯月假面夜宴·霜月主祭","dateLbl":"10月31日–11月2日","dates":[[10,31,3]],"fac":"m","jump":"dark_palace","loc":"夜宴王都 · 绯月古堡 · 苍月孤堡","cids":["dark_palace","blood_castle","bld_obsidian_throne","bld_shadow_lounge","bld_palemoon_keep","est_blood_manor"],"sub":"猩红满月年度最高规格暗夜假面舞会（血酒奇货+40% · 瑟兰限量售千面幻纱面具）"},{"id":"fest_thousand_boats","ic":"🏮","n":"鲜鳞湾千舟渔火祭 & 百鱼宴","dateLbl":"11月12日","dates":[[11,12,1]],"fac":"s","jump":"freshscale","loc":"鲜鳞湾·渔火村 · 蔚蓝港","cids":["freshscale","azure_port","sea_azure"],"sub":"百艘渔船橙红鱼油灯排成海面灯河，夏洛特坐镇百鱼宴擂台与7折秋海鲜夜市"},{"id":"fest_christmas","ic":"🎄","n":"白荆棘圣诞节·圣夜颂歌日","dateLbl":"12月24日–25日","dates":[[12,24,2]],"fac":"h","jump":"holy_cap","loc":"圣都晨曦广场 · 人族全境","cids":["holy_cap","bld_grand_cathedral","bld_silver_bell","robul","oak_town","bell_city","mirror_lake","aurelia","velvet","silverfrost","mistpine","est_baron_west","est_viscount_mid","est_count_inner","est_holy_grant"],"sub":"冬青银松圣树与红冬青圣诞夜市（8折/商行+15%/民心+3/赠礼×1.5 · 诺艾尔发红袜盲盒）"}];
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
if(_ELD_FEST4_SET[fid]){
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
topWin.__eldIsNightTime=_eldIsNightTime;
topWin.__eldGetLocBannerUrls=function(cid,ignoreArrToggle,forceNight){
if(!cid||!_eldIsPortraitCdnOn())return [];
if(!ignoreArrToggle){try{if(topWin.localStorage.getItem('eld_loc_card')==='0')return [];}catch(e){}}
var bIdx=(typeof topWin.__eldBestCdnIdx==='number'&&topWin.__eldBestCdnIdx>=0&&topWin.__eldBestCdnIdx<_ELD_LOC_BASES.length)?topWin.__eldBestCdnIdx:0;
var order=[bIdx];for(var bi=0;bi<_ELD_LOC_BASES.length;bi++){if(bi!==bIdx)order.push(bi);}
var urls=[];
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
  var CUR_VER='7.1.0';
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