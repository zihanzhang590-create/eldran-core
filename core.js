/* @eld-ver:7.3.2 */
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
var _ELD_HB_GZ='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';
var _ELD_ST_GZ='H4sIAAAAAAACA+S9+VNjV5Io/Lv/CvXrZwONCu1CQNMdbnfN2N9rtx22p99MVNdUCEkU6gLEIJXLNSVHIChALBL7KrFDsVSxb0JiiXD/Jx7d7SfPn/Blnrz36t4rCSh3v++bFxPuLnS3czLz5Hby5MnT/LzdFwmG2k2B9vDzzsAnzZ+Ew5VVr771dpq+/uz3jRWBVv8DX6e3OfIgHHnuD4bgz8vWQEUDvhBq9X/S3OgP+WqeBiIPWwNtgfbI715+5q+EL6sags2V7IWPPmJ/8J2PI5HOYNPzSKCywu+NeB98W1HV2NhY4a61WyuqOgOR553t6mdV9FVnoC30baCyinUYhl5Yf77OgDcSkLusrCCYqhrweU3Q3wj90+9wqT7Ncof0SiTwXeSTUHsEGmqsqGHoNj940entMGsvTL961RT67kE4+O/B9qf1TaFOf6DzAdwx/SLY1hHqjHjbI99r33/1IuiPtNTbrNYPG9q83z2gS6fd2vEdXHc+DbbDs47vTN7nkVBDk9f37Gln6Hm7v7412B7wdj542un1BxE1m8fqDzw1/9JWa3NYfSbrh+ZfWpusdVa3CZuuaiBI6m3QVDjUGvSbfunx1tqdDvnBA2znebjeBd12eP1+BB77bWgGjB80e9uCrS/r/zEQAoC85v/xdaj9aSRo+vqT/2EOBzqDzQ2+UGuos/6XfrfPXeejb4ACgXob9NfA6NHi9Yde1FtN0IHJ5oF/Op82eSutZvyvxu2qangOLT0IB1oDvkh9e6g9AG22R7yAfqv3Zeh5xMSGTiVdi/9Vc2sA2+0Mtj+rtzb4g+EOeLMe7zb85Xk4Emx++cBHw1Uf7vD6Ag+aApEXgUB7g7c1+LT9QTASaAvX++BxoLPhqbej3l1AHQYsEgm1sVs0CNo76qCyOxqKOvwOp92mwhiJvNJQwqEQ80Ug+LQlAqzR6lfo1uwI1PrcDa2BSASJANAy+tfgaLRB58QU1gZg8M7mVqBjS9DvB0yQJR+oNwOtrcGOcDDc8KIFkGPNBICUyGUqTN8ZyOZ73hkGCDpCQUYHPTzleabAh7+0N9kCNruBjRwaNnLiiKusJLMFQ03LW8H2FuCkSAPy9YMWIpGtxt4QCT33tTzwMtVT3+ZtD3Y8b/XiRQGlenz6beCVFiqn12G3eVV8mpvV18O+zlBrKyNDvY1RV+6tQN4HL+uZuMFQNT0LFigsf4tIMbDYB3QPmKvF+20QOpPZVg94h7f9wUuVuzoJu47vVKCaQ6GIYWSUlyOhjvraAh/ipYYJ8bI8B2KzD5oi7VolYxhxZZSwC92wujXDeqfawPFWaG0NOH2OkmNbxAAGhrfDrbvHW0Gq1LA7/Pbm0sPeFoh4X+mUBCM3Ckc9/sNUgFPHpXUkf0b5V5vsCAIfqcoSKKQZF5kudgNVgaYem7UEVYFf/Xa3qkfrmlxun66jmtCzV3Lb8ksOX63DWadv3m532mqVVuqaAlavp6COvE1hlQJPO4P+BvznAahBuAP6Ar563tYeru8MdIDNrHSZbc2dVYwsjvJkCISBWM+b3rNtR6Ft5+1tt3pfvJLNIEBhsurRtVr9Vk8Jajq8wAb+O3SSsR9T+HkbdPXylUFCNFxrZRyhZ/S/zfC0BpGAaNqY0dMBVBN+3mEY81qvvcnepCeCF4jgL/qwgI0iC02OJofutQdNrzRKxakxf8q1Qcn4veGWAJDXHgDt4CmSFLmnpuYmq8dtUOROV6HrJp+30/9Kz7fWZmtdqYF02L0gz+UHEt2J2iIW0ssxGh/qHbR98EFH26syOtAmN1ZChosgq/W67Q6PXmU6bT5roKB8Au66OqMvZPQAdHDVAy95m1oD/lch1IiRl/U1DpeisNtB63lbwQoF/FqRNuLCXALGaAqLFfGvlnZFCsprcwEOJUaCWZYSpJHR9XrqbG7nPdQ3wFwDzw2M7avz2p1eg2Nht9lsGl1u99nL0A+aRUF6hQ60wnK1iOp7W/RiC+EPdgYIHVJiTGuVNAwG+27XmAqUeeNI6cjuAAHwlhaAJpvvFgGAfk2ee9lNhAHmOa0Gyvud3mZHrZ7yNlAqzfoPW0O+ZwW2dNk1T0Mdr/5277vYDujo1972qqzzrHE4VEHTgOd9qnHD6zSkY5OROww2kaLEwLh8zia7KuwBh8/mbr7N8Q62eSPhV2VUptddB/beqDL135rQA5Df93j97jqv8Xl7SHkeAAVcW/AfYAJmVLeBkupW9kLKc1utzG36kXJp6N0J5v5vZAeDyizqq4znpoIQ6oiE73T1Sk/t9EajQVVOTXWeZl37plZvE4iS0kuwnY0d66wMgzMXWacBCuNzfw+9aGTu8LPtxV62Zu6llaZibiihkx1uey3MCvQ6+W7Vg956sW1z2m+zbeAq6pgWWLbJWlteEm9lWsPsSduJqaMzoLiY6BZamRuvlWR4gTHPXbRGjjF6PYbIiNZAOazFBkoFDKh5L4ca/GgT/F9h6cIsF3mqDCOVnqbcNWEr6QWVigfQxFGvnO9mEQS4pqMzqJ/OgbNrczaUdBUKPFjeKQi26+JrOnbyAzuVmjs4XQ6P3V7e0Qk4/G5v4D7kMkw2tDwI7Pn9L5WZacjvhXlkKBxk1GkOfgc+diFa2IDvW7U3WgPNEf0dcjh0t2SlprtXIIX2rsKPZW/7v23RPpBlRdfyvwOp/YHv6u02Z63T47BabTpYCnRnUT+32WV2mGs89irtW1qNrb1frE+1T43WpfgN1d1VAlEmDK7qaXV7wPYW9tUNokmNTobAGb01sFtQA/j8Hl6nMfSnjEIZCFhoWXmnwQDK39i1Lp6LoVy7MZ7rcVV93xTyv2TQdPgQtoAONHPR01sIWaCey2MYOa2lQ7Omfab4+vROWygUacERhkdBYClvOOCnyVJnAFi3Ex+BYQ+2QWN/CDwNNgVbwUiVx0If3EUPqPyrMEszmGSt9+687VtwfM23POwo/5BZACN9bukIfcjyrWH4rMzTwpTeGN8r35sBNoduXurRfhl+BiqzuRP4QM/b91kKsdma7LW0FAK3bE7dUogaUvF4PT7NCkbA3exquLV/GHrVujXXgv259W2QFnPZ5yrtzLc1wWaPOuPlszltzQZEHC6Xu/Yu0IEV9RE0m7fg8MsN2WFK6FZjkXWOJo/ffWezNKfXNt1kbwb/xzjZbPLV+jS2231X08Apt9KmpN9ga3Iwz1XXd53H5wx41L5dzU3FQ+frDLaFQ+3vz2p+awD4i7Ga3+q21pVkNa/H6XapnkvA4/P5nXdBoGG25oAz4Lvr/WJ2071RjuGMzRSxnM1prbP6DQi56ux2h/VOFIxM5wX+tRmacvptAbu3MOOqg7fu0XAR2zkcNrvNCGfA6vZ5XBq2sxbLeBEhixjP+EZpl9VvcxXcx1v7LwyIt7090FlwATsD6F18G9DabW+4A6wyTq+DoXqb21Kns+RuT5FP79TMLvROQ/Fapsb/ZWbcbq0129x2c63bXOO2V+kdZ5/VC/MwYzBL6xNgpB7NnM4ncLmqyvtRRcQwBduevnovf7XgJWAg3fhE/sj4KNT0F6RqcxAcRyRWKX+0CUNfdznAhZiSzq9kxDV2qh8n3RcaMqCOKbCEtwmG53kkIDv/isevuvkqAMy3RX/MpY9kldFckU5vO8xywQeKoPZiA+Yxu81Oc43TU2Vy2vX36sBlJ80mD/yDwLfwaZhW7H9m2Id5neCEqXEZDRX+PRRqK0EFQt/F4p4d+qSFkutwdXpiMJRsVnOdudZcU+uuKicGNrvZVusyu1zEvhpFXBdoMAQVS9Dj+9vtPkm9TlMQYDYnSJ/TbLc6KTXijnYYje7RTMHF8d1h+W4Hz+M019rNdagbPFV3t1MOPH0zKm39wJcN5RcttdJy6xqjk60x6l6nOGGxKGtii8XCCEA87ex4ZfDYy0xCbCWeFAfZtMk2xQEId5PL43DfK9en2VZnbTZTPLdAQ3+dr7auqcRKkEFnF2XclFfPxYHt++aiaIlYYt2n2eprrvXcB1mnz+Gx1Zox3wQ+qjL4kDr7Q7NSEmGn1cysmR1MkB3ZVbXehlXrcoHiwuI3a7lWH9gp1iqgMqyoVjz2UklXDp/DVvDcNXxghEs/e2TJKiYbZYEVMoJcHkOYyVUcwy5mA+rqRfBZ8EHplVhvubDYbdliuDRQd5+guj5EWsh5aPbbm6xG4ExNGvfXXme7fbKAgmpwK53uAHxlmPP47eocxGf3+5vtdzZbgnXBffeAG6dr2udwu7Th8buczGKAaz0w/bIa1qBwvleIqALI1ns0XALkQFOtw9PcoE+UstXaPTqQKxowc7Il4PXXeDs6wDB/0hJs9VdiEiTIzweYX/nJVx//wzdfNz764NWz+ormUOfTQIU5Ul/x4/z4T5kRkzSZk7qWK8zPXtRb6HdUmohxw8sWc0uo9SXcnIgJy5vc8kpUup4TXw8KySFuKRnl1tPc3glcSD1XUX5+hrs6FLovpf6xqDiUkNaSXHqNSy5F4Rd/PBCVFhPSxHJU7B2VdraiXPpAiL2NCn2TQvcA/uGOtqFvvOCXp6Eb7vggKmzOCjtLeEFdc+erMmRRLtED7+LFwmBUiB0IPe+oLW59E2ETXr+RJtLCfD/CRs+l3BifSnO976Q3fRaYKwDL1FcIS3v5bJY/fwfQ8EcXFd+bGY28rb6WQNtLRqX/XNrcMRFiRCMFycQ+N9Ct0Ijb2BCnrsXkQD47fxtlVrr446n8xRt+egha2OR6B8TBQ/HgPCql0/CLn58Wti+i/GIMnvCZbYYyYS5MDUvzc9z6NrewzF9MR/mZZT47ys8u4YW41g3f5S+GpKl0tPCOkJoVU/3QDowAdiImBhDso21+bT6qgDSekd6MIDrSmzl+YQzuXwk7Y9CwMDogjPdE1V/cUSoq5E74s17pahTxFHL7+ctFcWRYxlPIrnK7q/zijExyfnEfHkLHKr2hLfF6QNg65vbmgXoKvQPtvhawwMSV6S2TNPda2p2UWZL9hoHf5af7VZacveESK+LNzu3kpjEXp+LIE/CET8eBv8b45Qsp1cdluqHVM27kjDvfQD7SDY5uCAhsGAghvfyzBgKeSnNbfPc7LrsbFTe74Rr64bIT+ITfT4Cs8Hs3MpJRwJfbv+RWJuWOQRDw4v4DoxeP4W0YGOx7722Uu+4SJpfEkzd8/EYmD8I2s8WlFrnc4F0DFQn4WmTdMYe6gx/s4jJxGij6rQAPQir/Aoks3N6bgQtlFIXNMf4kJe5n+en9qDQZl8Y3uOE5BAvHRj+sRwP80QpBFZWubsSrvagYv+AWFqNyv/emjoojNzLGL6zwyytcf18+t6Pi6A2CdlVk/9QkrsWEywXCkX5HufiZtLCtopE74Q4mxel+YeAiKmSzCK+YSglXpRnwNu3Imi8MQjoOPCjNHgFX5TMLYnpFgdEXCj2TIUxMm/jpOWG0Tx4F9jvKJbcU8MTJeXFigc/sR/nMJOo5kHGgLT87FxVO3kqpa+4ix5TDShcqWhBqhFK4TkprAF/vOOhLkGeQkwMVMGoS2RII8XaWP1znslMqbDCVDLXJ0E2MmsT+HS6eYtC1P29tLTIqOtWpE2wdfxTQ0NPbMOwlR7oMNzcHwy0ynMk1E7fYLY1PGOEEWkjj29zROw0A0lFaOl7kL65Rf0iT8/iLv9rDsUTwVpMo1KfnePtnaW1mDpFbTs/JksX40z1kY9Sxy918ZoUbWVORU43W84gsm+k3JnFzQOobNyLDJUbyl6gwN5H9lkHG4M9CislKaraoRZgQwlRNptBIijkLq31gu4sGcxU4LvuaS+1GYUQ17XzwuIF5IN989vCrJ3/8+POH4IVU8HN7Ute8hetfAcwqzBXC0bU4sG+BP9JEBq+3uvj0gIU0Bl6PJOCWhRs5Evdn4Dp/uSzun1gAdik2UyH38PCfv3zyu395gh01PnrVhhmo5jbvd/Uesw8nkuYOmDZZvzezJzYXewSTDXxm0z/0WNlDu5We2ut0T11Wemxzyc+d+uf0lB7V0SPb9wAig/FPbvuTh//8zVcfP/nm498p/thfQs87272tiryMm/iBIdDPqjYC510Zgom4iZvq43t6lYfhllCHMjw7JtTi2Rnlmf95+9NAqF1+PLPARi82I96oXs63oZdexRVMgZ67SfMnQ4Ux+9MX//LxPz588tUX//TNQwZs0F9fgbO9CnM7qICbMWBPAEeKgcx0eGF+UwEjgvols2/6sW/SpEoEu1IlhV2pslRhxhSkeofL3PptfcUfvq1x/tg1YXNWmNtC7WGY/oTrH1Vw8R7pOCFN7ktHW8L1eiW85f7hnLjorzOOKmAJ/rQXoRkYkw4vuTfT+Iqn8IodXxHWYyBV3PmW8HYZ3sJXbPYfzpH5hg6rKh6b5VjQI4x/OsxOs8tcZ7bZHiOxEPPQ80ir9wXDHbwEbn0a/gd9KriLp+vQA+g6YfJQpcDRAKhXsAHwRMGcn95FOpzG+MlrEGkZf7dVwd9mBwLY9QQApxmIyV1cCbFT/uAE/AWZDDangQ6oVSePuP3X3GEvoCouXbDX3AU8gVbnhwC3MNTNz58g0d5Mc71X+JrdWo4cNvjPDkRx4WxZQxOYw2OyEiOKrPYyg9BmPpME3NE+Z94oBNKqRYU/+N1hIBCOTKab+OLmHG7I3y4scemsTKDaAoHcQCCHVUegvxvaQMHUOer203NwnMH3YC84dS/sZGAGQyCCipKOR9k7+r4OMui9sAGD137sSqMjAEM4cv5j1wJ7H9hTejMNitNIayujtNtca/ZoSe1tehkOE/ctxvKZNHmUXOJQw4N0T0juA0VhCIhBEe/MoExGjypndiSj06Un498Fd+gyM8j1DvFDA2L3Pr7gsBaQVQaCi2+jHV94gy84reWpgZyH1HAxahiU08M/PfzjN4pyspKqG50zIQxdO8IyDPSOuLoL0FaYm+BhOOCtMAMx4bm0sCrtrAuvz4SbHH82/NPlMLd/wWUnEbSlJbmB1Ak/MAZf568mfrqMSSs54e0Qlzjm4v1c78Z/dI3y8VluOPvT5Ty+H5/9j64xbi8O74s3SX6Ktdmf4xe6+OSAOHoFjlI+d04t88sZGCAybMLJMr8w+h9d5JYAHjZZo5/82JX4cXYZFbewGeOTy8i/qRkudSIMJw0IMY3E774R13q5TJ8YP+CHu5HnZmakrksuluaGxoWTVZPd+qFJPNnk313z8Wnuskvo3uMus/xk7qfLFD8cA5ToI25vlUuAJ3YAKP1HV4x55H3c2gGfTsGHgIk0e8ZtxbjkEDeyz/UmAHkBVHr/MTeS4CfP8jcL/OC6eHKhwcpOdibOpg3zJ2AagN1QFgdXpbltQgfjmgwf6DCfHYPmpRWYnW3BMPLJLvCQYBTE+ClYSNQwoAkHhvi1LnDq+OQw3JdiN/AmDkd6gO/K0ZsWmlQh/CP76H4llviRUalrCYdn9A0Xn6MB5kZm4JHJZv0QFTDQCRDlL7sBJz69IyxtiIlxECsNQg7ZKL8xwWug0MlfAeoKe4cGdIjfwIkTkgfc+mE+OwSGE7oV5l9z+33cQQwV2N4hQMQnFkV4eX6ET2fF5LnJ5mJiaoLZLJeB3kGud4XsJszWEX0Yw5F15FjQmXtDwkD/T5dxuwtAf9MtJPvBWxRnRkArwoyPtCIXOwdx+OlyQIOGk9DomzXhLBGGnkHGH3bzIyd6JuMyC1zqCjpFGN7KKACf0Xf8Lrhju8TeFpVTGWsNS9sH0Jq4uQZ3kGHWN/mzLWA2aAIcZOAxGE64xFDMzAhKEeM07uIMSWBHEritSALxYFVYv9QA75JFhXk3MLj5TI7GSZjLcUcZwzDAhA8GQKZXGoSwHwaAnz4A+ggjg8LYPHxoAS4DrQAOKdgpZJGRfdZWSurvl1J9ssgu3YiJAW4/x+0twDvE+qgtkhtcOg4fCrtj3PI6NM3lssK7d6Zak3CYAwyFoXdAOTKCFnATwI8XT1/ns5uANPC2gpab0BrLmcrZEH7ijdi9bdRqE2A8cXCSB2L2rdDfIyx0YQO5G2m3GzwzwDafSfC7OVIRhJ20MCflZkF0xPgO8lduAycFvQOgPYGjxasD0GHcepYwZYOfVIGSpm642LzwJsbdDMMd6CWfXednJzQjVEuorN+YgGHzmSEyHjh13Fsg8J9jQpciJlx2UB4lNuEH9iZAhe0bPn6CAn5wgjpuvR/10FwCWkSlxUSPv0rDU2l8CYgJv0FF8wMTIFD4ORsb8eqdUW8zmJDj9i/4QVB7cQCLeJhw1mDikSMCaRPwKXiQFnJgQKpRFGcnwIcp4rchbvo1vc2dr0hdOQk8IICbfB6UnyWc2fVnEe6FVZndJrekOZxlYTxues4iTKaFbtBQSbQeiVVuZFp2ZYAVR5ZROxNVEvuoFJn1hSkCP7ihgb2OYjYT6IbT4AMk+eshcWVY2LrilzYMkJN3L8XADUgJo8fcVlrKAmcNARYwR0DzsrQh7QyDshPjh9AtDulhArSPeHoAtkq8WUCmgHkr6NDRLHiBaEE2TsCCSgvL+csdqWsZ47MDIPsxgEE8uUFd1rsFalnYiYGW0Osom2zap/ZRzqkPlLX1Ewz3TWwZ6Y6+1xQIQj4zIKRGgF0xWhHbF95dSjM73OAWETqfOeFnzoiw+YsD8SaFrNSf4BaHZF0eP2AG8gIZCjCBHkeY8et9J82PAg/zXRvizSiXmNLCKpvv4WETt9GPsT7wpw5XgDZySPFqz0KRX+AK8OMBUwP4+Uy/tHIu24zjFNgDfvUNd5Gj7+lbaAX0BVAMHeW1t/zBpKnaZgdqUhSDptDAIdAHGQNwc7iuBCLeu8WNzSKCgymcrrw+41KLfG6FoYDuVbNSOuJpIPKn0Mv/FXhZ2Rn5zG9uDTw1+70vv/E+rXrFfDBf0N9Y4Q80VzREOl+y0hK+xkio438H22u+Dra2wpvfBjrbP/qo+B4WjWDFGb6L3PG4sqoBu/k6gimflZW+jz7y1fhg1vGZvyoaZZ1XNXzv80Z8LZWBqlfff0DVJkxY3+IJzG+ffGt7UlENLVRXwF+Cnv1EjOBHa0U1oNXwwfcFrFtDXj+g/VWotbUYb0RU7uL/+fqLP9Z0eDvDgUoZg9aQz9v6dSTUCbNqROGzSKCtsjwREQGMoegwkBvH+w3fa6AKA2HKQGUONf2FICsFR/hOOMwMkzCjcLD5ZSU2pyMqLSJ989XHvzdGA8LB1mdsTiLlXqN53rjhVnvymQUhl9GHBaSeKyUKwGd3+MwKuxKuZrhMDwe8y+aD83viwBF3vCIenLMb2gAwiMjzl0pTpBEt/Nw8eJHwNjggUu+4RQ6XTr6xkHtUYQ4HWlvBrLAlATGVAsgsaETnzvAPOiLgEQ4vWqR3l2gdY/vQizccqLd7zJ3B8DOURHCW4kLsAPqxiIdZYegStDmTWDC69c3e1nBAnQt3BH0BIkZyBIjBH82hCDMdriGGGvmQIwRz/NqstH1D9MjtC8vdYK75kyN6rFmrkCkAyoG7OOH2x7m+A3KzRjFyhvZ48FDqvZHDaFzvKcyIFQqIp+vQk2xPMNyb7qFwKXg7O9LsMS7c7C0IS8cWGjyZDg57gQ6g9ph6XxcXklxmz4KQz5+UIUV76IUyVeWGZ6TUjvh6EEAGwmsoIaXT4PaKYCdWFmXmkEPCasAI3pjqpyvNyiPGXlR6CD1xKfsGh58oK16vCUcDFuF4Gr5WGGV2CTQwaGPufFMhCcAFvApAQa8WHVHxHnS8O8n4JLUjDI0K83sKSdwySYgeOJFJ7bC3sjdkSUuTxBfyhiOMJjh3h2FbBRc4RWYWPr1PBE2NRN8eT2NUQU9q7BjdjosjCxhbdNTTW8ybYF6DRQ5hn56D76mSpK9XSO4r1Ezsg4tr4c43xIEsN7fFrx4wPkuNKkJiVZjjKomUOMXIjYXDhYIxcv9VSkQ6nwc0ISO/zB0gV+CLkHTSmo+GO1TdoK4LqSG18SX8Ro4YoTzPz/Bre/zijHpDWXJRZIY5HOL5Pnc5ZQHHBEMXrEkLvz+OWMqLhks3CinIpeUS5+LViQUQQr2itGvBdcKZETD/SCfwUKXYjDCwLZPF6ZTJArxPPMLtrXDxdS67y5TOaA/8W5pHQr6At13DI8C26KuxsCw45xo2MQx+idBjcSCNyKeJEMnEofZ5cOwOTiyqx2OhG8A+wtGeolPmtlSVSg0D7uhPxizkkWJ873jHgo6RovksNLEC2QPGU0jk0cmQOpuwyJNH5HmNatFyj8/LQuXtDAJiBD6zjA7oUALkA8fEaHfAkcZpB3uRSMNe5XbXFU1DK16ADNwAh0xvanJ9QvbQAjLAp/fhGz79ziLNHvFz44Cf2DeCpBH7T0DRcLiWIXPP3DWoE9Tm2VVgFsYmbMENvpHSRxZaCCSNq+gVA01QD+yjATxfQX4ThpMGnlFXVphZVuNgsspFZQtTxcQMoA7THFJzQCZZ0fUdcAszwsmmcJnF2TnTzxYyWNz5Hs4z5k9gho4zUvMHMiVgiIXNITQj13Pc7hq0SrYCfE55hpJJEuKEMj95Jp7sQlvgcALr5mFWMvBOblHmb6YyuMsN/vItNEfKEBgdXGp+8lq4nADY8leyANDEm5iqEF6G6SFgcZMDQstNkw/C9aWkdJe4spHPQSvzqmVBGBXFQiZS9hVgToFxMSDezVt0kqf6cKo2uM4l3vKDq/zAkNw8mVqtXeYuu+BfRo5pYWoYHpEhRqZk7jUlXWBIcGEjnzkAunAXx0AXYWcGpv8K2HoZpoCbdDUqxuZxmqrRkYi8RjEAaWGwuPi2tDbHJfoR9sG3IAQYX5vb5kaH+d0NfvAde8R6Ul0wnPteJQAWYesYeaSXTTvZgg6MgHhyAfMCcfQKGaSrmxuN4/JpDKbUF1L/CExZgVzYosKHv/+nP/7jwy/++OTLrx5+/VANyVb4nz5pC4XDbcH2gKzZuqTZsx/OxaFJYH7wp7gZmFStg+oVdpaA8TFsjxEvxu2t39Y7zIH2bzXWALHfXgFbBo5BPruOBJ/e5Q67cWlnYeUHUEEjSCzWIiBSCVwg9G7ys0lccBavtrgV+ABsYZbrPa6CHkIhjDRXMAUXg2/+OuPAODfMjnqvcMVi7uyvM3Zcc7xKCtlNDKSNXSneZQVGsNgiJs4PcytSbwJ4iov3VKhRe0A/3PpccQzz2WGGPIimON8la7CZTZz8z2QIeYx11SnIewh51Q0AeRbmrrjFbZTTk+kfzt0tGIM4HAVZhZGidipxLQx+pc6r7a4PLfzxa7yaSItXe1qE566F7kuu71waXyUMub1hfuqE3B6M0us1vLg6RAiTKQCEKVVMzogA54NLXevxft4OLnGnMuwDDHOh+wrVzMwGQCO7nqtjXG5QHnkrLv65FfRtTsKfvFdufVNMjPOXoO3ToOGEy9kfzv9zaXIDEwB6duEFYCA23N1JfnDGgjOSiTT0xM+dY+9TaQ321CK4jsLrA0CXX8ZlZzXXBjCWSTKyns+tYWT1Miu8e8NP9xMNKDqAUaNEP6CVz+T4hVEd8iwjsdUbpKUxLpVi2IPeRUcYaMoyiUArF5jeg1FnFXW7zPdcf4rrewcKGL5THWJUccMzP5z/uPD6p8yIkFvA4BVoLua+ylTgrlfg2gI3+LVDKd0P7GERFxPQMb+W1VBC6wYT72NL6QP8UOX97Dx8B+6iMIAEAAslZPc5cBMZrwi5CeQY3dBHvJ2F9ap8dpKwX9/BaDWjsrjWLc3P0dIUEcDuYYHualXw3TLzaxJ/hI1Ffu+Gy06BwOPgD89htGYwhTHL9R1gKT6xSm1WwqBhjlVmAPgLqJDiBm+41CpYby3uDCBKI5AmdmXs0hkcz+UMd9MjizjLO4DRhu5RvlPXQrbAL/AhtzEm5Ci6kwPrpCNFE3Tm93W+7CDnn+vdJTlgOVlC7JpLvkbzPnRIVHCi/LtUNnDZZSKw9URku9UeVBs7W0BAmPgiEbYzaG/Bjs69E6ZnKqWFRdk/nZ55gApAWD4BMiDHp+OY4pM4AJJoqIAyhFj2boGEoQWY3Acljeh2XwJcctokGzhpZkvcXJMmY5WAL3cxhR0dLnOjyR/O2SpftaUWBO6T37Pl9vSSsDHN9S8gdIpS0VIT1fR6mmgq9syjBJkrnKgB6qwYSwBQsxM6Wj4NtfojobYmWaP0kC5F/pij+IOsUZJD0typrE6Rq2qtCj3dOo3CL+6z1cw57ngFF+ThDht2kKzZLpAsoDo/eyl0z0GjlfzMMi17kX7h90eAAA9s9g8//dLCJWKg2tEq781iK5cjGvriugZLWEF9wQAESEGLEgeBNw7ch2zFVInKdzJv0vtsAQtu2uxWlhyA9EETB7NhA4mY1Hlbn0Q6MaVSZrm3RChal70a51aX8GMmS0SlWsw58NgVKtXKoqfOQtQpA87r0pdM9AbBlRQOj3GOkByqpDi6vLrBguvyVKIag/JgrUaGwVHhEiPgkOhpA3CI+wvIDww+uARFQ0k+GD6NH+DqXCYHTclaWjPTgJeZB11hZ4RxWpEw1I44M6IjjC/QGgjjVvIn33qft8oz8YsF2RdJCNsXKM7zXWDOuL5jSsck4niYSXZVm5DnD7tIiyikqrMSqVAnbmeVJphuk1kJA8F0n7se4o+nKrnEFOZagj8Fc8z1BD/YZSEvDQQVDIV4uIKOkU5EtWTi4ilwNBF/Rg4U28NFvmtT2IlhA+k1EHAUPwKWCRt3ADbnnEkXksnDyKQw2LaOhTCd64lGXZHnP4M51TCm+MHqhLB9Yvrh3ISrlruT+eyUrL/RdLsMnot2BvbDuTQLM49zfjcHHjS0w2Zqqi4GWYO5eG82fzWBo9y1RetJGJdbTXKHY6o5LuePAJRCdofr7clfbXMDYwWcXnQGfM+esEUylrdknBjLBtjF0kpUA2zVygBlUoAMaZewcKaogG/wltgKcIV2EQHsUT53VkhDYVEYMrhahwJmP8TdQmq2gIE3EmptfaLJANGKpMaGOnB4XVajCZXlmKWNqGaYfUaJxRo0NMIlu0CK0UZFBVxzuGhU40zcMASC83voa0KaugFsucR5AQFKCX3if0pD0L/D7c3nL1he82qPyWLC7QADq+T0ySaPu5rgBhL8QBeX3qIFeGIjFtVRuUbvs5b012DWiAKzMIqmWU9t6l8O3zzWL35867Z/6g23VIYjnVQ2u6XRbnO7bQ633W1raA51VuLNYKO1IfhreKemNdD+NNLSEKyurnrV8q+NeMvX4u38JOQPfBypDFY1tDR+7o201ATbnrdWtpht7traWretrqrheznkX9nym9/8xopbNrQLMJ94OyOVVa+CzZW/+Liz0/uyJhhmf5U1hydPAq3+j9nr+GpVVen7jY8eN8j9lH5B263X78dbbNkg4n1q7gx0VL36AEHAX3I9b1oBalRBbPjAV9PxHAj2Cj6ph/9HoxXiCkxGtyrMuJBTLy/hYBM18LOtsup7+Aha9cm0+43NXuWrCbcEm1lzGoCangdbGUifBzqfBvyVyvqTtncET2mpSlkFqiAw/9DIdOh/Lm1mTaC8wVEUcpeggQk+eY582M935TD00ntoqqhWmqquMEkrF6jvxPMtXI9buIEPuYsztkA5htmnvhrghodeX0ulAnBlMGIO+r8DMP9ANKn4sWuS/md6VFFdCc+qbVXVFY+ho2CkJoJrUib1lQrARv4OHwLtkBqFm5rGwPHNY65VMcSEmrh/TtDyAzd8coMfGeH65vLZJKAMPh7OwZaSMKGw5C/HQI64gU2+p5eteQzDNyh40/18+q14PQHzfZMNursiiTPZPSbowfTo64g38jz8pbc90PrYBHNz06//qcPvjQT+5O0MYv2w38DNLv7dChgoIrBM7AFcnlRzWhDY1CD+YLkQGKQZPOO7YtwIeBLTOCbxfm7oBp19MJgDa9zgMq0P62gmD/ofav4SCrZXVvy5vULPRT5vq+/zULvf+/KT0PP2iD/0or0yEpZ5KawsMUbCwLj4Jd590dYYrmljC2EWbmyr8hFgA54e+NNgqWFeA+48OLxgRB9XWeRPWjSfVP7Z/8pmtn9f9efwrx7V/3Q5/xh+4E24pbzve975aWNL228r2VLiZ+2Rypa2R7bHZpu1qlp7y85uWdzWKlCR9Kn/c29H4ysMqVTU23CaNlxRb0cVPFBR7zDjrLOi3on3JyvqXegq7FbUu8ECzWxU1Neiat+Gv9/LbYVeNL4AKLDNRy8QgsfRqK2q3kqSBY9VoSJtjCH/9A6/1sWfDnHxA7QZ6SW0PNReZ6Dt08ZKbLWx0fbRR4jlrz1Vv630PMCfVfWVlfATW/2wNhqtrfqV3VmtPJMJ4/eTwmwGZd9Zie1Z7M4qc4usR9mGOHb7Q7jNoIRHjY1w8crvr65ugCtrg7ogXOn3/8YK6PmrEW9TRVU9DHJ1C0gLdzDCz5whk41tASlNVk+91co2LQxuwdwW7gpbSUx6gcc3GcJQr6P/dyDwrPXlN5io/bm381kgAkZDZqsXz1BH/aO3LYAvfYbb8mqgN2nmhHEZ/OO02R/YbA9e2GTChQMBf6NifNgyNssAf1JR/eKZTJnAt5/5v2vEFz/URn8VE8TeaQr++1eBjkbsj5KpPvpI/VlDaVe/aMRV5qrf/vF5W1Ogs9L4mI09G8rQi3CjdvUX2LujoOs6FV3H3v1Uhf3FM3mhvUZefce35KENtEa8jZWVnZ9+6HZWPbB5aPwIr8ZG60cfVbLP8BAJtpYYjRau2TJrVRVro7rR5tZ9atN9iqvTmk9p8aDwqVP3qf2jj9Q3aSVGfdGle9FxWx8M3EIXdt2XLt2XtBCm+VbuVf3Y0/ABUYoxfJv3u8oH4JbSBWg4l8vMHisCE2hu/pzt5i287zJrZSVSg0sNv6q0VbPvLDYr6JhK4pTfNLqsv3XXW6uqCpr0C1Zuo8YbDgeftle++t4MQ/2KfVrP/jWrPdarv8wtoQg9/U0jAOuDKTtd/rrxged72ZDJ7b968az+xTNK9/0GPAQtMz9iNHtsJujq6Y8ZWbEe//neKIO/f4qpDf6nn/nNXl/kjyEzSMv/HVkqMDnVJ6k8/Yx+MAHyVlQzfIpSVH7/lOWCGDD+WfkppWj33skppeC5d2ZKKQjumZby1cNPPvvy4deNrz5gG5vrH33wigU9cG0nf7MnXO6hpYqtgudQ7bR+KHaN5i962QwpEgx04n6dDjCObL8Q7t3BaYVmOcAi/1pNsrVMTdC8wmwzWx8/NoeeR2D63zWASci7b3ChPD4tzR5xvefUqQl7NSndxvmZZW79UDzZoPUZBgi4xN5gp7rOCeBrFxa4+Bl3OUILCxba6KCF3cNgrysBe4XZDhCa8c4MLv4vvbbgosY8pp+NS/1JWuTg91Msu0GDDXVNyeQA8l9nbDVWnKT1j+Qv1+2uDxHoAqDqBBzpMpnDlNCBMQsuV42vciPD3PCUheZifHxWmlyXYbch7DYivM2jgV5HYhkB/TTPZrbhTT52hstHB9PCAIwMy3eTl212h6SdLR1GBCONj4yR3YULW3OvheUTXAWkpA95BAe7yqDIZzL562VhOMldTli4eBbT5EeGpakDC056l14Dinx8ySJs7HIjGQx+/B3xLYyiMLQnXbwVrq8sWhroh7B3S4yBnzov5Pq4eJ+aE2TAH+5z/X3cxhjOEuJ9/OQ+XvZuFKEvDuzjfBmaGV+V+vtxcW1qFHhCbmBgA3iIi3fpkLUWcWaR+GjR0sOfyXDr/TQvwN3Zvee4Qrm+yV308iOjXKKfH54GIMAtozEXN9fyVxMYeYxvs7TTUXHgqNQIEgpcYhATpHH19/oCpBVmFmJPpiBZ9xsthzxayXlubxFTgPoGUbpwkeZdD4yLKlclh1THmqQx0AllQuZEIUPuxGgFe4QLbhMxbi3GL55xgzdl+BM4E1cT2BIWPwjE6GGyODIsLO2CIOqwI8VhtxWw0y6AIS8ytpNXewBlzDnZVe+XRQhfndnSQaLIHS1MoELkDmLcKC5c4FQzkxE3Xz8oUiyFME3sUuhO4uwPkaHsrOs5kHFhKWXRAs0vTMso2hFFu5NQrC2gqMv60uMrj2bp1S1VCGlr7nLGol0mK0ikjhKEAK1wyFInKx2utwd3/ZTWNire6roboM422BzdgZ1+oc4hD5QGZVXD3IKlDnjoGbpV+dJtLcWXrEtgTW5xvAwmyIF7KxgbvbzgB4akiWMdJor9LceKMiYySGzz/3tgQukz8mDE3kLngA/hQCNgAFC6GuUOXusxKSzzr7zB5IOJmDS+jXnWb2+0xtjNEHGXNMZGfWeRsjmW0mXXqu0NkB1qF+Xl5BQGQDq8BAP84U9XacyiGti21jjxwkqFMfjNq3LKgJQVK3IgrB5DrwVoSQUQB9lcd6hoLd0t0tImtHSLqdLrtSJU7DV2LSq1eGErg4rKP1p2QFB2JwuoEAvZSRic99NmZaRblyh8h0wb0HLUuApoycNlL4OWGjvHNIDdIbk2yOm5kBwqoOVAtBw0Qg53aRm3COkljcArOLIVbCG7KTt4bCHKol/XVhDW0cgpK4wSUXS7Rr8z6FVwtURw1ni0RGAUcZQjgiJR6Gomh6Xtd+LFa/Qo+pbAbqLQDPTDTWli+T293buc24VRaWfMgptytt8ZPF0CQvF3qfe7vF7yH0FcCHxpMsbt4v4iHez/H/oTOvxUv1fGj0FJ3p8BQWdZBFHXTb3l+o6kySFpMaHDyH0/f1aPwZ2ag60iI3CLCcY2cUAofzHL9SYA0Gqb9cMfwMPYkWI31R74iZjuMAe2P4cPy6gQCX6vJYnVkVsZ7kgEzX0cNhXDn+9CaPxzjUK5jw5SlIxmYNxMlRBkCgVcBQrY7PBbRt6OlBFPz8Tz/Qfwu5TGwUwiVsiIvAqVCoUCR9kLzJ9QqUBqyPVfTw1paVTLNA3BLdPIruESm7tAI4dV/Y2T09QicMznX5abKaSmpI0DmE/QzgfMJ8MJ3rhFmLvCVNfRODLTxLWFvF2x65hbWC7EFu5jZA0cdM/ZggKUjXKIQUoAqZH9/NU2Hz+xiKfLwvplNbdxxb9egmlqjhtNYHiip/ce5hXQA35ATz0dxxSl5AA3Ogho4U1WuIih3CO+ngfE//4muJzsFHumCg1oVZofmLVriEGgEpDABaAoZLmwlZ1l4ArG2ZFcMgqHMW6o3SMMXOSzm4XhfS+sqXWqtQboYxb4HYQ4eYvbSmFygfs+pm5Yokt5KmiRx9wklmFCixiYxjuxUO0sCMRtNMAc2cspIgBuWN/OckcpvL82mb9ZAbv+MwnAjSQoWU9+uppEzVG4CwRYOr6DJu9NCRXf8kQp75qBhiIcMM+qj2lJTXqEtHIBvIUOy9yVmOjj12ZRt+5MgPzc4cFptWVh4wTuuKatOaWl5v7atAwNi1w4yrBS6ebQ0m3lDLqixCJc+mLKozD8ZVzZ7qScPbW+yWbqLHeVJant0jzyDpuiIwwlntAwFFD7uTbF9R6uLdGFIsjytN2jhj9rdbIj505SjiR8J3XFKE0SU3nOt0CBCLtjcIlqKt1FOZI/nMuZ01S3jjKjqUheNfnK2lsFaWNUc5ID7PToPGDM1Ey+JihIOhSh02TvYNCCMhgp9we5A2/piCd/RyMBd8AOWDANkr0OPZUeFraD5y2oDUzYWu5WTTgoD2nmRNg65rtisuc1uWvgb3eB/PlsksqLsdJf56sWqnxJFMWY6gIWH+H6NrhsGhM39274xddI4K557roLbXf3FSY1sbxVtODzr+lbjF+MvBG7Zhws9e2H81pU6n3nXOIE7eYMbr4YOhTexIQ3uXxuXZrN8UNvNMP84/zkT5kRVr6BtdvzDvfYT+9yR8eoveI9qCvjs9zaWwsLTEEPmNE0dKitwwhuLZdYVkafUsKpHKJu2AsD7mQDTmLitGsc0L4N7H5viFUklWMjuIeJSjm+nVCHUcYrvYR7CjFdUBleYpnuXRxXxjWWUlzkNPrk4lkvQKjS4a8z9hqbi+vd4mdGqG4BeGEsz2ZyQ+ibxADd8gnXl2LJecviZh84ZSBTP5w7uMPu/NUcFm2NXcIdcfMNNzJW7XB9SPE1Id4HXwIRb3qxhg+LeGK46XqlIHgjFyocmM2bSosn+5g3x2LzOB4sVP/ffSCS+7gGEHsL01KQTXUg+OQ2P7huIfPI92wLV/M/4J4vNoXCTSPzJ8yJZoaT3eazvdzBa6k7x08Nw1yRWoV3CgMys6KVETltfO4d+HDoaDMZoRWT/+5jsp3BvaZDh/z0Nr/QRbVHPv3y10BVIbXHL/ejHABlFcpbqIYUTlUw2RzH5/MvqTQOjZ/GGO0VdNTrN5TTjHmboOkXMI0Kq0Rl4v/F6S8bE2gHt1+X9mUcP5v4w0NkJMSbfvHqCgXieIpP74NtAHfwAW2YmmKTbA85jXbMXpu+wruZIfgN80vx5II0lhP0GaAA0AKHj48UBoLVKdHqJ1xiY+YRrVcv7vXixsdxR+n/LcOh2HaLdnh+/kD8mJoACuEej40xcb5LiJ3iUCQ3ufgZUt7CXXZzmUy17RsLLROxkAeoHhgQfrjbJp4sSQur3OqiHBCqzIOszo3i7L5KNdrprYI0sHLU4mlSuNqhZVmc3rFV2v/q2ii7mr9cBKJzu6u42JpI/p1GgBlpKoze1SdMYs0kYXpGSF1X2zGkBOYBfnOZNyASCNvrA5iqgakGCJlu4vq7uOFp8XQIt43OLmEcShYFNigFUUiVMAtU0xbjTxPLLOOWAdebEKbfkvMmzs1zl4fvPQD2ew7A/TS8+5aRuY3iNFHwYKAJ9wrNz8ANZkllqlODuKc2O4naYQXnCbhJejOB27ZYoSs8tYcIQtyZv0oAwxNZ2AbgCeiCFQz74LH5A7lcvZz7wu/ipnMhd86KbxZi53IoUzNPZy+KiYFC3OniCAYWY3vZHJfpsai/9CH01KLdRVthMbV4d5U/jUFDypiX2ipbiIfRBAZnf8VQ2AvrTcruW30aB6u+KOfVuK0m6kPfr1zY6O5+qaoDf9rHL6Yt4vRrMQFTgbP3BMJlNVGHChCyXGyu8fvjWGm6OCFCEyjh9nBLoxZ1/Co1aNHvhtF0jtvv5tbhmXCyLL/F1hFnLjBhO7XosH6qDWbintnxtDB3hYG9s27+CCtZlYLJVTJ4IxwVWIM/nRAut+UGj67F0R7dyqUN5z/7F7TCb6G9faiOgU0RMmW5XwMbllvbH+fnp8XsWzpLAWCzsFkc22CX6eX6B9QHtwONu4RyrJIHpQfQcOoWMEuOpZOSf0nS8pkN3DKLU5Ke3fz1KdglBVxhqFvoG4RhlvpHCKQ7iKjwtEWF7BbGMiYz0XIJ3RK7B3QQY5p+Ooth6GnctSKM9qE6gMvBLiT13rEJvXYV7ulrDIPe9PKJ82KRKIZbFQOLVjrulgktVOSUYvlJlqgj9h+bHAWIiFmBbfmzI+LIOyhZTiDMGvGRoRWHJsWZibKA8ZM5cKUx+yLzRpYggkY/1lghDtrqPxFSR0AzAYMUtwmxsHaO1WHIPz0aeF/KDU7xyfN8bh2dm+kLMAOAIXVuspkoYsn2b0zw07vixGutqrnMSr0ZsXcU9xyWBbSIlPxJDJXUyJGYPORgKqiGzRigTInKDjcLyN4JOE1a0F+YPCLTB/9yicF8ZlLOgwTqJ5a4wWWuK6Ey5vBbIX0JOgImo++rq/WDbb+fiMtlgk4WhW2sHH+AW2FZ76Bn+LkDmBYLqyp0crmN+VFu+EYHnV2z6qkJXGJcOn0kDh4KE2ulwStezLh1DZclusH4ginhr9LiyjDBgslSmhw47rILtW5vnB8YosquIHUqd6ynsfa4plTN7RRWZanYFOrQw/omPQZWADkevOBGkya3iagNbEGWADQr2CswQLiRuifOz2ww9bqJFZE1HgOraVvCYyhDb9lby64CvPxh7B5LylqbbXcVeQ6s/xKewz3G+307txo9BtpTyo1dgoXEgquJ/dv1TQlmU5SNaqrPxZkcv9ANBkJcHZLXGKRDNCYWDMIeL/JHc/lMDG7d20bKpWk0wCpFNIdwizctY7BdsFhmiEqe7r3l99TwBHd4KA6fYe7T4Lq4OQ6aHxdPqOJd8q0wdkDFke6vB0qOArGnxeDaFlZPQbUqRZgUMAAP8XQ5n41LFzfi2qRFGBrFP+LJKTIwiSIoL7aaqhqJiZgwvyesvENnT+sQaDnG5Sq9XG5I8LhbH4CUYwW+jT2YvRE3UV3kD018ugsglH3x5DxM2SgUDebuT44am73GDj0JezOaYDZV98VazOPjBXrbNTmhGk5XTwrBHfEH7MwNJh1GC3y3FBAOYNCc4KKCRcNCQJN7oH3Jn8UiVxahvwcdOAs/NwXDM8a/jgM25fDAugo008iNYClaJrcFT1GbvmHTTHruWHVlZexlWYDfuPxRtHKrW4/Uc6CyJDk3Khcysjlhug2jZbd++PCfv6zETfMrZw6rtQpuw4CC0pQmY1g1g2qYSBuH3PjwJ7/X+vCM5FSNGd14rQ9fRj/dMWoGF99icPb1Hj0VjEY/AFN3ZY8eF0QTwHXavIlu1PFYt+z1AblQVDf3dv4yOE/lQLxH2pPGcbKR21SNle2Hu8kQ2eWaCxobpMoycoQsQ5YSRoAtvNndRZln7AP+eAApLJcGYRZJDtPQmi7WAtNwzN25P7Kd8ICd+PRLrEEPE12rqZCighV8Yvs4QeraRN9Q1TwODcPXlcsJvjWN+X2g1PjVwCQElIU738Ilu9FRuCBX0MQS5+7QSCjJ5AGUlGTtOro21eyWde6SS70WukUXjKnkV4lEyCdzZxYqRaBbWTasN+uTD0jSsXiEvY5EHWY7BVEHgN9D1mmSTY+B+YESBTKwEJfLWpQqXYYMTu0KMK3XWvjjA27hDZ6SiBdURGLphgW1CvoPi3OAviC+1jJ5CbydLrYDfegHVuRvEhocdcA8BHNAWVI/OKk2AXNmhgFKcP/F2DA/PGCDXzbrX2f+8O0PRwAuMEMhXDicQV2S28cUo8FDEWbCXfP8bBJkqEwQQCOQmq8KimRuC1U01vhU5+QaD1cf1XK62MoKTBEdpC7YmQSTYPcJCgChUpt3p6yYsd+zE+I+LltKc+fS7CG3j3X0CsFoVqoLUwVSoBonsQDjTQ/W3Z7dkHpvSit0jftAX8GbBUXYd4D7leQMIe1ehPIqMrXotmK5os+/xMKKmUnw0qngOQhq/hI8qxxuOricy1+eSKsL3Po0Bnz6R2zc+jZYASyX3M9EPr1UGK/NeTRRb6aBcbCQ2rHMthjVzQwD5bFmY/+gMBCX6yXcag2oiiu1lr8Ywlqi2ot7canFYPz0Y5zM4XSkf0Po2eUG9vNXaYyH486iaX7qXA6cTi6J3ezslr5ePp3AqofAGXYrLr25rbT0Bs4T429wXAyrb7gEnb0QpuZwjY/lkrEa/XrWtZcIuqEsrsdwhUVugn0s9swXWJmVtwbFxR3M6hx/+aQ0bnXLiK/2MDxc1Ng7Y2ceZPLg0h7EuN1Zh1XYHOcGtzBBYzInLaxiNKmnV9xfIK9YWL80eMBgkcTzLf4EvNBpVrTO4cLYukqFt5tMj50jtNd7CDBRIbZ/t9tCOIHpn8mVmUbrSVPE64Up6QHIYV8+sw7jy8p4JWHKDDAg+nQyBNVNBGIuJbG0P51JxHQ/JYhJ24c4ab84Ey4ngAH0c7b/XEqcsxz2BQw2nq7jEahMjOXli801LEk4NQZcCTKAa03spFQ6HLVkHqGtOLO9eOVHvrW7yu2OFjxu0AS7r4vUQEFnF4LHbKWBzco3cP2ZwYfnvvbeYI1UNr0AI2V3tnAHfWo6DTh74s1bWnqg1Q3cPdd//MBm/dBCCddx7iqHVfkojJpL4EFJ2zeFRR95c9sArVbIh70qO3UnYri4w6qfARTanQE/9o1rE3JLZZ5rl3pKbZosLxksakUniShVHLO63axMzMFgFzanqDN2tmuIqrIRyJgaPzkKU8Z9wNtCdSUtVJLRQp67EX5PUVZw6U2fZfabsV2MzHcvuRf0ViUIiBKWVD2GsMEs4b45wonVCc6hVlA2qKnOJxtJLebcwjy3FrPIRTeVqpOxEX5w1kJpkRauvwv05M8kgG7iTBfCahKuLQXS6Aq26/bwFK3GlCcDoSaTYfaIH1xXiUFroRoy0PKGjgEmzrCq5XwXGBB1GYNNiA5i4sKycVpqL3JmS29xNkzU5DRROUZjL7cwYymV5qh1BBiSXO8QlmaUkYiTQbNSMhAqf9qracdcn0lavCHR14YSimRXFR+SXTWxWIe9uyhj+PZJ+R3olBPlwu5DRZRxr7ZRmGmHmnYssSj+xZCQPucOF3/sXf6Zmkeb0otjV1YTYaAMXK2RBG6jik0AE2L6W7LfVG2tcbPJU1cOLmk6ocs+vQv0lbvZ7o58awMOxcnK98TEhpv+/gZMVo2zQet9WUhJvy8J+X24qzxS9hrreyIl7h+iJtsESC9+PmephwdhW4YFp/Jspm7SEw5z3Pg7aXxb5jGPEQn9Hqq7sPibmew2dHRBtTIY2Iql5P0w+JuZqxwHlUDuDgkqg6K9xvW+KEoLc1iatX9B2Fg0jpD1fqbXENxVjEdiCroSu2b4mTPcZQbWgd8fYbdGcR/HWRyeCZOHNqs0lwA30VPwmceTJtptQDsNpKkz7nQYt1XQoYyJVSAH+srZVYs4sWARcuBKnbzFSt4Y68fTM+TccWk8Z6jg4i6q4KKeaIOlyekXNKj8UjfXQONCEtyo0Q1hpKuw1cai5gEVutTPJA/6qOhLARdwqpn1q7SBeamSJbHSzi5oZ0GlAy9ow5Ky72LYGBsDusIUlJ+KV5ifBtq+DvmeBSLa2jDFPph4lRNScXaCYJw2WtCiIdhrZssHfo6WKbP9Wds8W3IkhwEG3ITZkyYadNODe4T9it1o/vAIRosQUbNecZuOzO1/oy0zbsDSh++1s0cGN54flz3CtVU6xHVqOJ/NYlxoPYGnhMprLzQxvGWdQlx9i9NJ7XjF5sWTVUKTH01z8T2qhFgtb077GbKqY2PjugvM6agbtT4K9UdBHhN1WxZ+2gSm8/k1W7lAg8qMR3ExN6at8WOTRjyKw7f32xCmk7772Gt1z5ow9A5rKTBpsZC0qUiowKJvS2l2FK9cWBZHrzT5i8WDJ9ea79/hX8sih/GUTEJY2wIlZtiuc39Tck/kKHTDICaHlwpLUecFTbuziL748gkeGji7JE2l81fbQIIyptql27qnC7BoA1Nl149KeykFtVt6J+MtQSpFN85TRFUeG8AljUdcUgVn1JyDM9JuL98zhrMUzDK73sPKQCyh20KxWW7sCsT4zu1acn1X3K/FtixJk6DX56XZU5m3i7ZlVZfdw/XfacOWuqcN48lZPO4GD51kG7Us2m1aMOEEWgrdF7gTpcxmrZ+/RwtjSpGAr0UOKDEFhTVP+MQU13vFrV/IE/L89Q0/mpULeLAzYXRBSY0f4SyqLyHXfyuq5qLNmrBwS1kBZsmXF8LBpt5ZYA9oYQCDjcMxlFkFBN0i6iUeDhDvE9e6dcun2iUPTcRUn7ShlHuLYT6lcTmX8rVombTORVUrWA5xXD4dY2SYnQ9avC9Y6FlixzQZwfEYo9iG3LFCyZvedSF2UDJziCUFEGi0J4nSycXXQKfZYsLQDvWptRK0sRctJpRZQjaQ57bUF2NCK1EPXCciXzVW8Deug0uxGfHmgpQhn1zlT4eEqxkhNSszocyagxN4lB/MdA5eUwGiUiUD7PqBLi59pGU+uTYbzBjiOzqHnWwGgALq2MJPdnEn03AhnKzSoX4lK/kxIMWbRfwB/s/ldqnQnecO8O4oYgATCWgbO7ncLlWQCUHAg0vgBWM1Jil1LqX78FSbxAqek5w6L720dM/wsAK3srTGbDAWdwCOG1CWjekaj55c028/1woWmFJVsqopubRUHT35YAC2zsBnJlnnRaxc93PJq62dJ5cxZvMJPKIsu57PjtMRwdqJnOwJYnWEUvDKg3H9htsHVdD1PsDaDCVRCoHdUspCwYASGwcS1CV43mA+0ODv5jCPl2YfLO2Rj8Okc4niANYPb88WohqRSH52XraccbewKlxtl+Idrctt4Ig7q2TdIx1K8eTwaLhSqXXCVC+fyWjPqaDTvbnsVKnsOi1+fGycz2zLTDa6wWVG78KvOCHNeo80kbLI4XL14aGFjiK00KldUj+e2yre9KMeVZaLpLl1yroHq0h590JyH8840qWHanEjI066nc+NCTeTws1lqRmTRjuVrMKj4Uh7ufJyyljNLEtri8hzrLYSP9MrdvXi5vLud6hMuzZg0otV/rDG4TABRS46nQpTNKnQ8WKp48ZLLJPaNBkfGgvmKMVmhY2s2tJYSoiJjvs8PWe2N4kn3i8lyQUgWMD7AHmXASlVyw+8bIAY5lWJt3K0MXYmH5UDppsbGTJOguxFlR5KqdSSo+C8b5E/zE7ANY0Nk4WAMPHLIzBGCBU5D1x3F/d6hdIbNPkLu7Rojyf20CnBvbtcvC+f27k7anbXavTtXEWr6HTgi8I988L2jXg2SEe10KlBEtuFJ+8Hg6kPfIDpNOyIVJjzgXaQT3pkizOyN+wNtoY6ZX8Yo0OTRzArElcTP7sgcnFRNV1ZMrWWYVFNZOrdQt3/nSoiCyvvMPl2OAlT4FuLw5UqBaf4TsUAA6igXagXbF9T97J8+TeiAq17Ei2MVWSL6z+VLodWRgffZidlR4p1ToQ2VJDFGTLTxaRly1U1ZvqRzCpuK9o/v6PIW8ndDD+n7C31ScXpbql8izUELqaUPRClcWDJMbRfkZjtrkJ1dJCremR84Vf+clY82aKmbi/JXHbbkYwdg+OOor4sfEgL5rTOXKb2Mj+wzfX2yoaC+XZ3TBnKMVTZIZE9xpMlLDcLve1dCDc5zZ4dXaEoNh8iDgBDIq6s6QvxakdAV0jPWY6LHO9XHeyuVTuik1b5FBexpZegd2AuGoEyJSqRMn2oPgp18TQKx/NzFU5xoUNapubn9qSueSxPOXxBpQ8xoZLq2rnKV/FSZUEcSnDJJaxqmL0Qr/axquXKWqlKlO47dNJ9ZeS9alLioMRO0YCBcmJF/PQSUrIwGaEk7kwI2TdCrh9AKFOosQx/WQyovC+/6dCRa4eyoljcwWA++5bKM7Kt7Am1eISSKeqUi1TCJ3KdRhxEzKtPLOHnmXLl1lF2h0aF3DhlEpVQzXIA13a31BdrZzVxHr1wxUokyWfHQ40yGdk1Z764fo+kFkoWmBul7bqYOHM0J2QPjQxXDKiRt0pr3aLdvDqoDQcDF20z2y0PtXRxA5Tgz+LS0jFWh144KQWv9V6irVko1ca2dje4ww1am0MfZ+0ADbJ25ex95q6qGSDFO3UNTC3F9qTZY37wrdi9fYcxKGmxy4q3IWuQnSbLaMtdHPOpG+o3f7mIaUKba/zkNTcyjHEimPSU3eOnO0dg4IKLn8nRxb1dcXUIq0sm9o1GrXgU3s/JAJ7ihqel+REs9r+3Kyxheitt1+Inz4TsMSJww1yQlQ0hN8enTsgJLGny2MIS+vzXV8L6JZC9VBlEWxn9Q4F81eIIucx7VkYsjqDcPSnK526ociNxIUGtXavD5a/+EcxwZXNUru8I9FOZCn/Kccdn3AhWRASLalGOJe7FZOf1S3Ft7o7Sh6Wo4Pw/VuBQWjmTgCURsIKDWVTAb5IhOYy7FyZ6mNE8RL8u8+bumOJtFgbX/8X5KZ28FW1QKMw80CRSbgTrG/OU2R5fCpvwUyPS5ChgjPzbvyO8PsM0+7VJafYUAzzxBXEzpt+gaCy8AqAKy90SoMpqTxFFyD9imzfKFGCh093/bgVYyha10dpjA4cYCsE6//aqLIphvm+FlvsXYylNe6pPR8V2Cr5opuf/H9qXqj50X6r/bcWgNEMg53XY//5DgPEPXyj0rLAaKHTvCj3rIEjC8A6fHDes+DmKQh29o8LAHL1eVH2DAhhOZQM5WvSzuDB9xA0e63RmIYUNmuAuju7qlFx+PMime8BSEgKzfvezPkCp7C2XwcKDOO3GfeZIiZ5d8XqNqooI3dPiSNqw8lS0/HlbKRIYwzordVjtsCp5MMP2FoyosbIu2LqGKn0HwvF0ofDEYprry90FQMlqFRY8Vr7nzFKyiEUBOk8BKEcLbdegbDhucFnqWiIe1GzpmFZzAzDqvXAjdM/RiJg+MpHKAsUNrEQbMOQ1a8aOyGKgh+ZnxO4T48aOokVbLI15vIhL4YeXcn0NtjG/FKkLypL1aSmlObUzSqZjcEvLUEoYGFYAmseKTWwHk8fKNn+BHnG3wPwLGWK+C89b3Tqmw7Z/97y5Wcsxm7PgqQEhUILYpIJPDhsNo924XQ3DUa8H1feNu9AYKACFEweF6upgDpIwsI07Rj8yacvx6FlIejMn9CbJFRJ7MjppLgOLlDoXbi7lT4isWlhsHraxy050YRCBVeQT58QjZCr0QIiT88A3fGYfg+hdO3iABPBKz2YZUDS8zN4XN99IKzldUQYj49pcDCirBijcyzw4gxvlqRSOHiQMIadwEwK/uANN8qcT/OG6QefIE2TNpjOCQPnIWBnCgo7oegw4Tjo6N0LocimC71JlTNo+lAs69fToFmuvpflRdI2OB8SRYXEEZu+9pVMJbi1NVrLSxZ1qs7A9HJcFChpL2ebJalsQZfnB9fyVjqpHc7jgtptGf6tnXbge1DFcGci1IJWV6UJVKMPI262qZXG2kCAQGDShlbOcVhdBWPjJnBZYmLj3DuBmsOOEdDSGuxhfJ0qzpHbjof4ree8hssVRvED6srNwANjNWNWpYVXMtAROv35NO2YpEQuNNCusSeBrVQyrsk/pmZgYfTALrlEez4XWw+4sEqdbCjOUthplah4Vs5ZGV+mMCOWloL/Tc0zmoyhEijlu49vc0TvxcAfUszB3zdZqjfvZ5fmiNqhuGArM65hdorVerDcPEqnXGcp5N0wdkaIGPw4En8tOlWb+WuuHKFUTuLnT3UK3gZHkkqcsEVQ7MNlVMXlEa8DyzitmB4yYkIGr1VZpGRbPjqW1Rcw6e7uNggBmEqsYKdc6LezEtFoFRLcORFQftDP/KCP2XmOSBZ3toVF/JfaMUz0Z1Ii9GyUdDE1JmZK7xqkBrESdGtUb2Mk0Bwz3dpZLLnGjCaH7Aq0rA95mb0GLPJjienv5oxSfXJXmtrVJ8cr2qWFpZovLzojDZ2J3Hw8GPXdO5rrcZvHrPakvi97T4XE5j8lx215x1EJgi2On0IClLLNT5A+7ARxHE5SACTodo4O95/w8lhQWszHaF8wnVvn9FJ9eot5gKop5bawFcXNcHDii2Wi1Bx3yD+Qzxj/5p6+/+eLzJ988/PzLP3z8zcOvG8FFV+xT0cGrmu365SNvxsPULOJ1Lz+tHoWp6mfwvsIdAZ9ytCk74cmiLu1hUXksaflj14TTygZBIW+pA1t0657vU4lKsw7lUuChmD2dyGTRBMHjNso51hybpajCu44hsvycdZXS20yLa4c8NsTaCQuaOLLzDS2aNZa4vTQSjrtPfCibdPV/9BAI/bEUMsewUBI7BMKiiSDFHXrcPnjcUDgP2dca8Lb/0dsWqAyrhybLZ0OH2bnvNZ2BjlavL1Bp+ddHIOd/fvTnSmjycXUUrsb+/PjPVdDm4+r/aXlqxpfhy7bKqgb9gdefdHqbI38IfBtoDReOm2/99nNvR+MrOgnZalbqwlrNyp5rq5llysIfShHAE7phrmwFCa38uLPT+7ImGGZ/2XHwA/tibLjqt+rP+kePq2qg8YdeX0vhAPiw3Hk40tmow5KkPtIID2qC7f7Ad180V1ZQJKOi6heNjQ9sv3XW6x+yFGrlocPwcHhZ89CufyhuxvIXy8pDG55d/8lXH//DN18Xw+urehVsrvTVPHuBx3Q/e1ETCYQjgG9nVRWj3yO4+bhwhnrhnjkCg6A/wpw91J3N7Qs9b4/8zvu0MChtOCQlCSxHpgdwSwYjs/ZGaWIHlVbDCq2DEWIp4hLzvzWGAWw8I9vyr5U11b+t+nP4V4/+OvPdP//qMfyq/LO/uup/WuSh6fS++CzS+G+//bdHtsfy9/Vh879FXsK9SnZ0+Gftkcp/e2R/bLZZq6JRW1W9jb5sD33p7Wxk3xd4+RHwcOXjR/8KzFv1+FeP2B89C7Nvg+F/DMDHln8Fzq/8bT2p5ChpwiipkihJXRTPFk6vSTH4RX8w4/ZmOApT7ir49IdzPKtl76zqt5hdS+PIIKv66CMLNzAW5eJdUX56MypNrkdhlhPl40tRYSkV5S4n4P/bUWniOMoNT8F7PVF+YTrK9Wai/EB/FHcujCzD456otLgblaYOosLoSVQan3gkvL3hF/oeR4XJI3i+HBVXE1FxbS5Kq3NRWgyPUnJKVEhdQwMJuDsOL19HuQX4oAv67IO/PRlpPB7FRf93b3TAN3wA/ElUikYt0tQZkHK+/rH8DiN6VRUxoDwabY0FlcPa0CgYoPIj+GfscTUSSTMa1E97WxUw6KP2tseNlfKPaNRaVQ1coOP0NgOfN3mffuoNV8If1ObYs8yYwDcRlTnlR8Sh4Y7WYKSywlJRZY6EIo1W87Nw4xdNfwn4IjXPAi9ZW9AfsHwltvOXRmvDX379LFzTGmh/Gmlp+Et1tdzDs8Zn4Ud/eVx4NQivBn/NOlbeDqpvdzSyB4+CCos3ANa/6KjyhdojwfbnAUaFZ42NjR1VrwCs6kYA49Gzxw1NnQHvswY6ZD7o/67xmapsOohyHXJfv2m0f/QRvMFUj9wpqlf4ItwahDGAZ9XKy/TpL0DvC0dsJ//ekNgzL64OgYXjM2vAhMC3wJLApZidu8q228XByF8D7wDbAPcojIB9VJWGmf6TRw5e0GuoloDv2Rcv2r9uCXV8GugEIxUxt4Z8MGIAPAJXpKew+s/glnj6Op/dBDXwC8MtBTW5v2ZvazhAjOl73vmHkE9hBupENg3yy8amwiFgYVXbfWdUdt/JXzMagtcidA9E+cw2t7fO/pyvRvMXb/j4DfszPRTFs8MXBqNS7zj7M5nDD1hG7WIUJzTpZW4hFRVHhrl0T5RLXeMkYyElEzhcVQIlkLWwwsmvKqoeWRW2Um7+cK69qyIKggbmhtFDZSSQPWIaEHPM1N47i9IBSFGsv7G8EuWyr7nUbhRrL8AVHYcU5Zen8Q9e4U12VBL+EXaWAN9V9h1DW0aDOpXt1vcfMCz+4bOvP33y1Re/Zz74M8UvrjDf47Tj5qZ68J7NkaZ6a43THG4NgStnRd/umeLOKs3cdRIxtGSvsVNLtXJLNrklsgNKS3cdBAwtOWpc2BKCRi3Z5ZbIlKio3XH2LrTkrPFQSy65JYfSErNBakvsii0Mn+NGpo1FPraNNwt0chOd7CpMVuYnqgPwu48/+0YZgfZQe4A1jdnGG6e4E2t8mzJKxJMLFlRmZr2+/Xlrq5zNhn3QSJibOwMBNV8SmnsR6mxTIKWQFC5Eze+L8xN4ckZqVWnOor1poYadrGEiqLVGGZLmoAyhLh/h9FyE0aUyjhunaquG+1HaCE935V5sxEpu6sUl99Lp7Sz0oma0s526GJw6GsDN+9qOih5R83XEFFaZKeTWAx1Bn9r6SAI6wNYprEITI2AtbetFj6j1WmIUmeXccuutgadK4+CYiPsnKndggcSzJHKHnkaGR9S4S8c7dj3PPPznLxtfWWEOZcNwnh2DeQ6W2OiEWa71e82b3/zx488fNioRyQpzBQ0a/mB0xR+MBPCDwK3QdvTlF1/8ofHVB9b6R1Tw1lA2uAPnou04Sf4OBYQV9V7d5K/2pIVxLHpJ7zjUd5z0DoabszuYTbKwUtSOXWlHG3hmkWv5BRe9IBc4nh6TjqfUF+z4gvv7x+YPbASyIb6NL+JiTDsC9R38lAHqH4OGhJFBYWxe7s9mV9vzyB3qwqKUQKe0IwONoe/sjjh3IR0vsVcKQNXKjbDUAG51K38xLJ4QPG495HYZcn0okKHIIHeyHmUq4Mrr4SEdziIdz7C3iuHCXq8OaQOudHiDb7mKqSDcrAg3y+h6jOZkWrlYW242LvJb4lBCnFig3HOk2+IOvuhmzSFpgROsiIaD0CiOYBLtSgxCitVSHBjjZ2ZAE7PXPNSsizGP/B5thMXlL9AqR4zOdiu9x4joUEgzdwXwYaTmGIOQCqNRzx6GkgsBdRKg6q5b+Wzko3V83WMtBQGTWXDEuL4pYb6fy7xRWYtet7PX3dYC42xfyHsAjkeJu+QXGcFcQDAlPvbNVw8//prkDiNjoNVf4P7hYCTQFq7H5aMMDuPMJiaiYr6aYeOi4eAXYxlwfH8yjjsKJtJcJgZ3Kl0gHFUVj1lgBgTsBa5IK72VOsWl5BErxUeeGKJf+jxtVndPWNoFHxdhpP1NI+tozwkouw4qO0AFI6BCVaJSfMny7eUCXnpv4miTzy5JUzfAecZHp7jJnBJkEKPimJEMoAMAdNUUINRWEy6QiAU98jcLXHaKJnzUXSG5inkguFMV1AxWaeihF/KZCQAPX9gbklZOf8AS6/ju5iyHazHli2DL0DmRfBroiNPJdZEmdllc75bCs3f7OZW4jR64bG8IvOcqRFUrS7EZrvdUBjl7I5ysAlyKNfvqs3/45kkJS4MuGUgt2JujN3oT4lBEcA/XFLtG+NmkyJZX9EZCtjRq3cmiFxxaIwECenOJTcpi7CzS/WuH0lQaFwpB+PYTRWqbOjt5CzChipUNhEer4wqaHRNmTt7Skpess7XqUNHZg7PoLJHOJmVE2lin/wFoMXlEpkm2XKSKmQayeYo0MWGCudPUpqyIlNdJxc/NY5YjOFU6zekuoznlxTsqEYKRXFJxNoOKIwu5vi2udZNGBNUpA2FzGNSsqg4Zg5TUie6CTlRTJpduiJlv14ncZTeWwLzs5k9jQjKHDDKBm9cAfOZiy4uK/MWNODTJDffeqhwNGqfUeqRRFaq1MPBR1zioCYKCXzpmR6v3GGCUDzfv6hJX2Cm264dY+PZqW0yxXXZaJek2KMl76kNNTY7bjkMvrQNR3A9xcyNLxyIdhWAyDNBfnslpwERV6YYJn15VFlNRKfhSVm2WqftfWmECv00Ni5tAzSHuakqvGD0/WzESOXXAMqSBw1Eg2DIEkmqgX6Pyvv5f/1JK4+WzY8L11S0aD7xK/ugtLqiW03W5U2hEp6PKqjtgMpBXPpNR/bEijTd3AvJAQy8rqbL67Gob1Cf0jfYSGJjkv4SyIg0EiLBdWmOy8LtdpfUVqAqha0xIDoAWwrcLisipUUTOUi4cKBekJ+gXxd0iBWtj3zhdBf2Co3GHesG+Qa2zrARWJ+UO9YI958ZhMPn9FM6x30N7YFcrZzg+6SNx+KxYdWgFlfoR4zDTmhOnrvmFa2nj8u+hDUrmohdrBvFqi7ucKqsW/u7yXkqot9FtRC/ofSS6WGzRn87ucL091GYZyf3sj/9QSnKF7l1u7RgLQM9dM34umhKzhDwhdSQd97I5hVFylWOw38qyX6d5oSC22pRBJgYeVWbrZBVxuo6xhJ0tdBlIZh1OrWNRkFm57NDkEYAODYtLFwwyjcy6C22m0pQ/LM4Py5a9jIfBjvQUuq9gMoqAkPA5yG+oY+LqKRJX6B0nKafrMnKqmNvcrjJzJByIkkLrVAe++HhPNLy60tkyangerzwTwjN6MzF0YBGTnS2he44yd8vIsKH0NzKvLhe6qAebtoviLE6t7NYaUdGViipOfS/qy6Hpy1jqSSObtTUafDS54ij1R+PadqkbyhLnLnLc1SrGC3vPK6XYHp/czl/9v8y9aVdbV7Yo+j2/wsk4FUlGBiQQJjgqj1QlVZV7kkpeknPrvue4PAQIQxkQheSuLI+BwALRg+kRfWMwNo1pjJBoxsj5J+doN/qU8xPubNbupC3sVNW5942RYEl77bXmXGuu2a255hyTzmk0I+Z9bB4MAjQLrDvUW2RMnBVLZLoYHC2dnXlpYFVsRv0Uoyn8ZWtDsL019KdAJNhOx7faUXuZObVUlKcrKkIcZqeA4qJMrSAGpf1klK9GyKllaXg1ChtW3j+Iin1LBwzCja4dbYsTDMt5fFP4u6aGiB0kpB9jJqv5JflkMoqpLtMUIQdfQFdAaXXSD1p5VG/zXsN9f++xzWhy52vMN0HCMwqyVhnaxbjLN0tR4efufC2lt6N6iryoENxvTqHNe4zb0BL5OtQafOwMNzW7nsAf45S83E0fG5pDoXZ67LqB2/Wu3/pzGVgGLnfYDx9/BR9vCMjv/rr8pvNuCTrjHCXOMHwLl6Cr0FGDINQ4xTcLMHQ+/ftAS/DrplZnRAtCaNFOiiIi0kKchdPB94/hq9LJIR+DP/G4vU/xF5Cr+b9Mrd/684/1t40fa/AT/Fsmjp5atIMhdMYzY3rs1w/MW2556MDc3RIy/8in6O56828V/Fuj+bdK8XKT+Ucf/WicJjmdj696vCUtIdfVCk9Jveuqt7Kk0XW1qrykpcly2oehIo2ByL/CqrmeRNofP6FzOX8k1PanptbS75uamx//EHgAG+njjwt/K8W3Q62R4KPIOx47XdpaOoLN9XcamsKNdx547jhKxHI46zDYog4g+bLeBStTH2zA5ayj1QnqJGx5GdvceGrCpTkUqP8dPPw+YkRX3PObMXQ3hP1PwpFAC90aDD5qDNwPR4BA6NQERIg2Ae2Bh/7/8f03fyylKXYK1JpDdYHm7yOh9sDdIOL2JTAq5z0EF1930MkxvAlT8bgtGGrAXkpxML/fDy1aaoPtDhcAAD+bMHuqnYQCGH4L0YYjpZh7aeqQKNXdGAj/LhBpuns/6C/jFE3K5L7c9Uo7jYyUKn1v5Y6YcQTaEKbhP/WXf/wxfDbQ/dCPANN5o+mbk79eszR1/drvqayEDj40xnc9ET37cY9amlNXN8Kw/GIhGsK4KwEYu9fLbzCUpvdtIHNZW/CjG/r5dUPYQtDWsYmk7ZYvLJbPQh205GGiyKaGx/i+mQafWsIbmjCK57ew+TDEoZaPxmtL8ZxN2/yffPKJCHEKRfymeIja0lYj/sIafkHRMLx4tcyaXESPNpEQ7pYfMEjihjXI4Z41wsHoh4nkHsY5uFz4qggKwB+Ak5Xx2ZhyNlJmbnmzosYDUwDd4Cu/BkRciAx+uVE0gKA+GAFIvwvVG7sQSB5my/8LI5ycYh/l/Y7biRfJ8fHHec8KfvgQGoM0c9g+AHHryB9VnNOX3frPjpj759OBGz+fJqM/n83dLnNhyBWvaFso1Oy/dbu0LtQK5OFk9Ny4YSlB3c1b+sfbxku1MK9E0G789F2g9Z7/mqcgSgV6LgxS0QMc8DEsDO9xinIwBx2BpNY/y6lx4zO5j43YJDpj17/yQbnxlc7hjcbrC8bnVydGn0YPejxENFrGnl6MlVDSqSh7daOs7UXZF2xETxghNkQj9/zOsBGxZ3Yti7g96F53LBu93KysyX9Pc5sb71lnwPRyRf7LRk0KY1DLBJle9ua/bBSj0V/On2zL7Jr6ophEFCD3fq2Rh+uJTijt924Q+YQpeoeoKRAO+vU4jVsmTUt/XRin4WDgqwd+/PWms8xcOAH1mps1/xFfiVZEv/zyS1dZE4ODTXFmbBsvR73RgrZea9sy8zNAzIW4UQDq/fagAYs5z/47YbFrXAwWc9uisIAwaGFIyszZ8M3ta0RgDzO6JyDCgKvVfPghPnTDpq/BD9EoLkVpK/zQeq/Gbh3c2KAG/7hpLWror5sno4b/cSM4NfjnqYWZtoeam1GcfdMK0qI9VO9GyeN+GGlEfeCr+3X3HruRJ/wAnFLwioY2v/YLcsomNoMcNy0+ihqnuU343mPHTYv30fq8HawXRzRq+glDSW5aj2hq9E8ulztyCRCGfV4EimINLgPD9I7x0eXSd8Bv/LfK3eWlVW5PqdcNVubtWzCZpbQQGNBIiyHaVLsx6sRb6uM2vD7YSEjz78CyEpYNaGk+sFhLcGVKiQwitSW4QvgvjuoqjYR+1/QoWO/0asC0Wd/3lFs7aBAdwL8Ek00PD38TCgEvKONj8Sietic3+Z+tKAcHkEWXPBfEDORCEuOmp9TjwxhdQ1aHvgMCc2pimsECQq4PtThdV1G9I570KSGtBS8+LFA7Im1mmRV5WOKPtGFE5UMG+FFev5GH7ramunvYqPx2fkin0ReFdD66hs3+gn0BJI9AmXU90V7+ix7SKOIwIy1+fFZKLoRbJtvSOr7RRotNvK1v8nvAz2sc+FBco6HGEXcraOU1MID73t2acveDQDOGzT9qq9Gibm5xu9u0fY05K2kzzVybzQS7GyL+tvZPnVVXeVlJnuEPXuOXihqvWPrmsL+h7VZD5La7wd98CYbNZsxIg7zrbyhtaS0p+oYTHj+6Rm08LlfedKDJJaajQUxFA3A8mIp7d2kuGkrbrsJHy4Q0iMmgsMgGK+afOstLK7wlSPXINq/CJrhO7Nndyii2NgCK5f7Wy5BstcGy3N9Q/g48ywnR8ndi2togMC3XUOV1h++IbN7yA8A6tgG/tq9uCNOHODXr8rXGQ3gG+jkOTEwSae5mbSkOXlJe6qvhj65fOwN5bQJGG/7ocgX8tYZGHqBAzjxfyGf3I43fATmRV0gjyGYMv/Y7sqmMuvHccUN3ADz67/AA4LWKR2DbPSrFefW4xOja9wKjuLkJuNytJ02wLGAtPQ6232kJNLU63CATgzUazO6GpmAztHDwYnGf7uYHhiT2uP9IxjeZyNu9CgUpe1wgr+uCNbo/q1TZGJSnhoFPKuldzGiVTsNX4+LEX0K1psZqbCCbmoXG8tyWurOm7saMlmBX1fw9lzn+EgJx4LgCpj4Yx5H7YTNshmX/FEgdk6mfHmbPVyk0jz7QzSfKbIqeWP5A+SEz3dnMELbjD3TDaf0wN0vHOfyBfqMcbPgbf7h9u/BySXuDIJtAe3uBLXervQGY+W1ETXwEpG58AE1trgRF2t1N9Y/yfXKaU1GLmNbvqdz685PbJa4fn8CHp/jhKV5RMTvahGT1oxdNN+CE1QbdtFlCxsUmeaRfnNJ464Ov/c62W57bhZ7BMhdQlB8a3NR9bvBF+PG0Sy/tf/neuOLUBpBYLt4gtfmpCZKS30Q4gnX9Jey/hTHEPx3nzmdAleaTCPNn7SGsj7T6SvsB44FM31Kp7PmS9k1KpKWdFf3ZwQTekNKePX8uz+2afsDKDMMpHlMfQu/d6Fjr0+jO1JPeiV41W31GgRM6utohKX7oGcIPJhXgHuoT95o+hdnQtIB7ZAaTflDrh99v3Wu67W4P+luDD698F7z7xaM2p+PPztKrN10/gl3w0zH+dZT8pdZ08aj0asnNP//Lk6dOV/TWj7d//JGuHf3447987HCVOMCSwFfsbie5bv6Lgx3V7S28doIq2oPs7GsRLN36VNx0corOSlzcGxItU0GLcaGKWYiyuO64gWRR23LT+ZfaEgd04CipNbXDn3odrpq/1BoqD/LH0rb74UYn8kjadCWOO44SvFCC/5peZ54JTYBkBcMsc5TQK8w3zW2BeTY/YPaIf4j1wf/M2NpuVTBhlwCrKoGvlfxVY1oOh3YHznwPDiDNdzuTPArW/Q5WPtJUz5460fw9Xa+iE/LdEcLYEUpJs7S46XDUYP+GmzYatW2H3mMBk9NFDmEbBzS5N5/muRutmLhDjAvQh80wLtMLzpDrRhAMzCvvcFBakcQh8hyVoXw/JRLlZ//2wx/u/I9vfqPdINB2cmNbOQXZ1jfSbVb4VgFf0CPuDt/jCwGJabkPI9/xBGp8H/O9Tr50Vn/9rQveFm2wcCy1wTqy8V4sSLL2Ept5vF9/C7zkfA0b41heb7m7EQaDIRtxNPwXh9Oi4jXGQnB5CS4vw1XpI7h8BXApk+e51SEu/VAMLvW8l24UYAkfZXGF4NJA8lz3EUgV1QzSdQbJq98JESyO2sL4Bki+8iIgycev5d3nylYM3gWbruhcqasxvH29su30VJoAqhIAVQmAfAxQpTZHgtVi209oijBeRXxpwXUUQ2G8xsEEDhXvUg6XMJHISJeOez48SudZbvpAWV/AEm2dO05PlQmkCgbJK+aIv7dQuB5PksH1CSyepnICq5pWrsKrgcVt9VzSnHezKFhST0c2NYmTtdmhdM1Ig3tWyCqZoCoEQXm8DFmlRlGaDOLlY4ryMlw8XTqlY7QqwcW1yOX9jPws4fT4ikwXx7ZS7WRqV51H6pgxlyCr1CBjwqr0WQ+nzXv6/9yhG7DwAIz6d5+7md63PXrTmec/yMpNB2q/iP86Q+913KOP804uSmz0N9999sff/uHO55/98Jn/yQcaFxXp45TkOV6KgD29AJbIQ9gUvaNl8uRGWW58rQQegnXyCBOs9EuJt+pZRkp0lYlqZadj0ulLpzyewawqZdLwFBZXAToK38PMBz63hblkU+fQmTKQlHoygm+Azu4paDVIxehiAE9u+sjpNTgxtPZya2l9PXuCd6aU/h3pootBl4YHsRha76izyvTOba2iZM8gAM6FaxhJSueKPyO2WAwREO4ZBJzN+JrnpowLQxK+3vJflSkvL+ArfCqGMcqTuT2MNBnfl/p4q9kijVDsH0iHL6U3b5SllNOrzU4+vrmZTWhIMRVplFO2mE5cyIvP5KEN9XieMMUfFrYIx8RiGRb3wDstBo7mqSmTuvex0Dspt/rK5l5Mqmc70lC/PDFw2RLDSPCyvLkl977CxUOGZyxePtZScgFTZR/uQlMAiZbaFmu1f1B5eYJRp9NHjIyaWHBWVRbijoHDxxtMpIS7kunG9cVf4B/pdFdKdFhwp8nC5EDKQcag5N0TfsBT4/H+inOkFcNb6ZlQL8YxJdDFArQsTt0IX+8oTHVudgZxKIqykgFIu6TBLkxlmpknfLntbcr+qCkcWv0LmiGlfwZ2gLbmsDvLlIEh+EcgvHsiTy0BQZfxjQ/ElBJKDvB70kVcHsB4bExoXISgL84weezLC9h0pI5UFcETF3UVg2Gl+SVsWJSgOUoRmmO0JzSsqhRIitKUnBbn5S4gwutJCBFeiY4y/Roqo8dUKzK6GOjJiVF58gTL5O0ssWOAkkAV3bOIYv9LjIDd2b5kKWfOscv4m1xqlXOev4NXMS7Y7VC/lDwEFDSE86lYnksDFQNrzY0dENZcpQx+EAV3MY4QHyHesKbqRjfzKXnpVB5YBpRxMohZUc5B4lNFlxS75ia5sxHURYuuKtfs4zIvMDe55CYtbHGUOYpWwNy5o57t4TRVVZlRJmoWuqqgZtavgOzl+Q6NV0sDE5T0B/c1og0sCcvUjiTKaDeNYMJ5Xm6kc9rOl6yysvAa623sxaTJXuiyOGdmNRcmCblt0d2Kqc/jvUomgUUWzt4A2ISkeUl3n8M4uLBxXlJWtTWsZja1EnS0pLvPqQ4W7kRpsEftObj+K8rlNwj8F6SsMjkFUqfYgs52YITs7nOuZ/guHjzYhWCcTmBFJJiIoihmUz1oGsCaxHaV2DagiAy+yldIvVL3gTw5BdQITMvMg2ERcxN7Zbm1EX0RQY3Ivczo7FUQrpklX7aGwCJhDQeHpD3Y9ifFdypSD8i3zDxmjU2v5cZnLlnJuUQ21S9SoxEKcnLf4ErMetmOEcTKNgqQttKZYmKlH7BC6/wkpz5NMbYwTSBg5HQcCyLysvp+5YT1ZOqnmgoFyoRuC8ECKZ1DuPNh25mUdgNhoylYRMljDJE8myUdynaTUlln7QWMIkUbM/aKYzSd121Xdi83NweahTSXZlQphZYNqvhgaEMZ6kFFidNQqheLyumYEytMn65duwRRqScpdb/GHlbTufGY01tuXVe9IcIy8xbUK9SHEt3vgSaQANBX8q2UfoFp3bsz0uKi87qNDqVsTCNWfWswfbxduRjbfBdiimVsMNKe9irVsynhIvGoQ8GuGx7MzfUUEK4OBvW1ByQHVhs0f8di4o2T2Tm8Lbf3DFdoaLeInDEhar4ogq6NxUUkAyuizHd181dTJJY7uNwwZRh7yDkq4imBchnnDBJrPJLS+VNFdR6yuq2sDLzEzHGzHainP39eIFz0hurFsbzyggfHBCGwMu/Q/TO7sFsZVCWZlHYOnVXVNkQLTH4Q9nKfdPqGlxK2L2CEV5EWtst4SQVGezGNan1iOeX+JNAuCtG5RaxuZ4+kvN+by0wrL2I4W7qhb4OktPZGSg9L5/3ZzJq8cEzkXUw1Enc7zvuRE2YSyrNegM95vdxGX9jG1PrS+Bowfl60LbCgusr4dx098RXYvZApiCIJ/gJaNVYFpMl2pxoHrWmTlq+6CGa5rRQ22ZsEZqb0riivT9+hGyixc2nomdTTj/vx+bA0fJKHGxGo8IJoigHIyeQLvNzyLMGiZT2hrB+jJwO3JS2spt1vyvsZEJS5nuGSAmGpe0ygw9zcPnv/yBmSt3B6Q5FQFwY66BXQeqsuRW99AbtdG1T7h/HD82F7YTm3ikZxZkyZGGCWyrgoryaVkUOMFJOwGkYhp0meo9XUNwXdCX5aBEX0QJ334gX9ZbRmiZ0WcBsDz5kzVGxHEswrGTCnt/oyVFHQaHwG/UrpHgDVdi+CSFZ6N+Sul3KCPQ1YU2h8DfT4eVCBEFtlMSmwpUYMFyhD2KIngyKyAhPoo863Pe7BjzhuX1KJDcgHm3h1HBe9UGswEKQ3eVzMP4G+iGKLrrvw0Dd8uEs2alUxg428kMI3ypJ3fK2AorUbPl98/8Od33z1uXBqNwREHhu1d1cZ38uBdDo6drib6ijx6znmUsHrgHWhcARdpu3BB5Tm4X7bPXRVNoRC9TV4wfh+axMVbtpQ9ncc7vv/T+Qx//z9/YaGGse//t7hvotNHVyFSNobhoGcvvJ//X2ZutIP0vguvlHlvvs/A82YiqM+GMbUkKOb0GMJdPSvv4d+QZarh8vKwA7AqR71Y6LX6X15chuHFI7LxlB7WGT5gVl++RpWnPQFRmdkiNGpYnQqygmdCoGOT6CjISNtYw8CGY9XwwVrhuHPjA+nfJG6k/wbNWUsvNUaGspJTO3c5zaUG34QDwfjR8Dfpf5F9fCkgvQUQJXbSPF1Kf46mxnTsGoLhCP3RdYeZWIOkMrDa9SCl7eS8SpnvCoEXuhL1TGDbgRmlfoqSWuHJrSUdBoTcu8msYjp+ttcfEvZeSNQ9DKK6LE2LRS0wroH2kvqeRxWxom532GZoYlLw+eBluiIM7aoo8vqCObh0vAZ7LGQXaWP8KkS+FTnrROMnIs/F9joyyRjbZrnGj6iasxMIhe/4OH4oQkZr0520CbXsSSNDGJWM20t0D7YOQRVWU5Mqntdcv+mNNGtLg+UVJX/ClOrJF7qNBhsr+UdNbiLWWspe5q+oy4YNZ9AjUnQJ1C7Xoga5TDnhdJRG+ymXxk1vnHJJVjFiIPdArVKsU4aZrg/TQ3NyHF6NFHJlbKbISPTS2hpyFHmU8IuN56BWeIbXIzdf8w+/zk1bMXPZyHFqvwtRgNpW0ynQ4Sy10yKnaechzc3vm1dNDruItQYfgbKBn5cPkr0hRVaN2Kw+9TVuLSm4/XX+4H29seEWPZ0BHOy9fQoiwemTbZ1xJh5ysUuY9RwmyNqlfmoZdLy/EgBamvPTHhhBddMWtkehZEwZ1v+/qrW9pc8uQcNy7BoZAas+LfZzKS6cy5PngGymN2aal0b1cUBn5ZA+71ghBeKMt7lkt1SqlNDZnjLssN8jEulz36HAaUrm0MFuGB3jIsAu5zBNrFvZH2DqyVeqgPWg/mUqavc7DA/AWNI6hjU8tUD3LWwDIG6eww4hVDgUo2sa4BT4R+GvdKyhRhyCgc0g66cglL4VmMOBqtLASEJKHcSQAdME9w6m+rLzYxcAW0nm06jD298Vx6IoUABred0XN3Z1qCtj4QeBtsZ2Je7GPXxalpaHtf5cq+FLyOxmkDNlzeYb3B+q2CWsTsBqSV6pUxaH8VijZThWT06RrFCoyOpb8bk+Ki0cwSC1qHfsQahbxL8dcHm5gDDzvXMgUiyqX68bb81qXPiY8tcV7AC4PNZ2ZXXxK7AhitkxsrYWxQAOumDlndyCDYUWmfjx+pkj/aahSHre1veHUZa2ppUsU4evsvtLfxrYxXT2KcOQUG18uNaQCAkFqkHR+KkjxqKL1OWraAJzyohPH2MYqWG4nmSXNRWjpzNnJnxy17M5/bnML/a3D4CddStYHpsQq5CbG0dN5j45wOstzJ4sF/lvVF0jW8eSDuzMKKUHsdl2RxCz9zkHvSNvaZHNAwfBtrreSE5M/n2C1RfSX02UePAqHXfeAlRj8+eNWtmQQFrvnzP52I76jjZKjsX2fMX8uI6emBWngFMWAVyexy2FFVFX5YSa1J6W9mKqSvbxu6PhHmh6Dq2Og+sfEWD/0WPlRarGH5NdPryeNbgq9z0ov3Gv5RprVEBSXq7CDugCpGAnLS7qA50oTvdqFEBSIQbA/VCRFIdR5FMM7kgZfqEoJzuzOdiFWI1vEKa5GOT6cvFxvJXQ945uhwZzmsK9ihYR6LApLWEJC5Fxwu5YwmZxugm8o255JUSj4ZLXaA10Myktd+be76I17tTS8As5dSuti4TuzoyVRZxUiVE4yd5pIX3wbFSbx4y2CMjg3eUus54LPVoD3nzeo96uJHHH6p0BTt5iCVh6C3EaG0OVDVM96V1glr3q2kuBZEb71CPunAndcXlvnWd9EDFrmcFADfXwQQsWzazxWluNVTHd6xbyKoCVPneR7uh7hhPHogz4Ig8Ifu9eQpOpXUts6kx6c0Cq2llosQyDYOF3k31To0ijLStmnkR2W0lxXowu8DOYfZ0VhqK6/zhxLqILKwqBUVW5yMHyjC+m8cf8Kd36AQakVXAqmRT51LfAldA5WXjqozEpbel1T1oaQiw7//wrUmA1bYHWusaecWOgcKHpES3NHycr+JUWoy9ymp7TTs3loY5yUcnN6VbRBJYKHN7Su8J6tBrp0oyT1p5KnSO3g9LNMEgoX9pfEc5G1Uyc8zR5e11RhFmAvSabGo2tzJvMPK7oVZmHVxf+3BDPXtBfMxqwQqkvNWWNcrn4eoFFkcpQAq7EwR4vJmb6Ua/yc4UmjOHGwU6qEffZah9rm0gXgNpBAw6H1mQRkZyPcPIFUlGoxVI/RTYsNBFqJ0VUimVAo0L5d3E5KWqXUWlSV/KV0rhfeDSBeY58Oh3MfgN6SQO2lL2bAhgBbYq9b2SBrbQ1z3zEjGhjpn3w07yYo/aRmrWddPMKOi/GicrYIRWGeWrtt9DzJzy14d6FLYdjaJsdiinafViXnkRy2beFnMzIIcjxYdZJrfHJDC9L9GJRfwFGeFyBt0mqx14ljKcUjbPQEjrlnngfrNYpN1nSLnDg9LOfG46puH4XBBghUWJ8BUTwm8m5MW5QgKMvUNskS3HfA1tTCC8+KDcd4YMjsC64qSznfEd4OdXfjq+AvKZ6a/iPzrGfDBHiGFmAVi97nOoCzXXm5Rd0B6xTnH3sZQe03Db6LPgJkRyhbeIe0i8m68gjekco3svN9HDGYBRZbPbXIbPYX8u9+b0PztibJnrhcKhE2l+ihVKDE+ax70Gayy/fVFiNvea2tuFjsuMB/MN7+zm0MsjzNcFRs4rFq7a4vsqEF2wiZ/1Fiwcdvcu7k5vMndHRtc7KA9OyIO9gn/CJAApLw+A8NWNqJDYU+rFnHzYr8bGgSlg0tLUtuZXGLM4FapY7F4XKjoGKFrZXmLLRr8waX5Y8BcMphcz8uQMU3jBylR4rMpFNjWHperoRdxNZFMzh1P3umBtgSSxtBYxVFY0XIbg+vy735sEV73hROGkOZw2X1cy1u1cKMUEl72SYfKfmOsYofE4nin0oug8BA/jKesxrlXslXz8GlQN3TvE+fHNPharyqGtaKA+1CIcfHSXkisHiMWk2lt2lkgxKSbPTiovTy6xREQ2Zyqip2Vzs6B3Xd9llNNUnBwTH+CziTz/l0WxskexMRQJt/GGw6nq2ub6iwLHmU0dxwqrr9lr7y3SZihPVTwwvGAiu9KkMtQLf+XefspVVcQXBtbf6RhOy+5zLGg4koJ1lft7pdP1bHq2DGuV9Y/ARpV2Vljvx4XdjIGJo6OHQZws6GjNpe0jtXNffrOkEen6rGUJhbJYUUwO0Ov5XgE12W91YmKmdjpUV/Z68nDTXZjSTi+er42/lXZOoFssP98zpIwvitsymLZzgD+b5bhmw3l8OtcxeciQAWwtYhUsw0OmCTqfxaS57rU3aez5pclDZhR/i70ClmMnDAx75j87+jBL2MYaMBgl/eI/O/pB71R3UrmXp7mxLoaTFw7mAZOGrcwL82FzSMfvobGEMLmUPVYa29TFwZmtMe21FwfsUShAb2zzHXI8Nq5kxnh/gMaLQUWJLVC42B8gxY5hudTDU+Sn7NVKIj0ioIOvMEy4LymdpmGFdZwCzRHNZaXlEucKI2LfzW1aNt116wFPvvrFbxdghb1pcsJItWwxzoTuVeE1+CbCyfnbuKYi9IyRSxc7IOyc1Y2wRLBuJVW/+uJ/fevCPWlsugqTgfNv39756rM/0YUTKnPQJ10sqbuz6tYY0AHFV8CWQQ9Tah1P/DtmKSgrKSXPQHVApS82jsEla8gHgevLiUklfib1bWJ8MjRLzUNLrEt/Ma92xHMd3crZltTbpySO5D6sDiOtPZMnQQfu/c+OTqNQZR+ejaZf4ICdWwVA4Kg755w4Hk/M55MISucp7rr0MsYGdGOqTgRla16dGpZ3qCgI9DQxo4Mi953qLiFRIRqNrZUCUKiG7IW010fH4XmgyGNxeb4Ds8bvrKGldnYBoAhN93xZGt5H5wCeko5DB9mzQX14kPFSYoqnR57rwHXsmFVOewtnIv5a3hsFi0BNvwKlDKApAAILCQ8dALq5+QWMClg/lM5O5IGY0jvAA4g+AJSRBDY4ew6kAyyLvEvafAz0YgyltjrKGTzdKISGPMB4z3YeHRowuDozYp0YPFNfPIAhcy+62XcgrR/gTVZQMDn+gPqQeztAAMrPLvgrAj0PswiW+YCSSQCy0vhuNtWRTWWwlmgCaDymkWCHPLiinr2WBifJnl8nIyWTPZsA/LlPBOo8jvUr+6aV1U0zkjwjZlSREuLrmDxwlZ3ZjLPhw/7mm8/vFO4TBGV1URoZUN5kpPP+vCUZSfHDbCrNd5PxvoDcvy5c0OR+yJ6g71sHTt14IQ2PXqnw/eoKX8HELTTzGr2ZsW0RWLSzgx6UtWdS90Hh2qzNSScTudkRaeCiEKC5Tb4djcbo4hCWKX02LL1ZkhM7mISCvMYgdeX+pNx1AkuoDnbjdJBXFbRk6TwGm0oHFeOL1tLoIU4cFW4YsjEx5etut83EYO1HgEM+eIZFXkw+PjRFljswjjP1QpofkZd68EiX3TK7aDUbm2f8Df5+3o/RB90HsNfVizPYhwWgiLdh71IYkhUUFXfTFDMvnl5YEHl3EOmavjIT4jnnPYpVdTNrpmlY52lAl+ceVtnMJx70HxWSDotaIVs1gWvmKrx36bQ3e7oFui/XUsCqpvF+uXeVO4AZkvaMHYxO17UN9K5MdAPEwJgxUHsvZjcxqKlAqxTeEgSMtOHRZFpcxIGPd7Pp52gEMpAT3bnpRTpSm8f9fzqMEfTMTOiRtAcLtJ1L9mTPVqX4EdsreNsfgOhOyimYqgvLxKB9YjMxdPsYWWVq3Y6EWacRCmJ3PJvBbZsbO88tDErxY2Z8sOlg7/AhFU5YP8YbCT44gM4TXfKDOqBsdWk6nCaiYtvq805pc46ZejbVi5MKI8aPUKYQJoXTybrWTkKeS5rgFj+PPBNmDE0JoIHqMMABI61sI4icW50ixDAweXgUcwguZ6SxQTyHoWowGEUPlDz8OpfsRscraZqaipfB0sXxN+rgaj79ffXNb/UprgvgIcvmkHqE8XgOd6gNK7ZyHORZBs96MjF5XNwvkDsyqPHG169c85b/6uezOVT99jD48EpJJX/l81R03RPp9AxDL3ySxNEy6uGi3B9Ho3whJk+PqRcJCWs3j2BsNfQEQuiiC8OOyFZA3+T5CV793BuV+0CGjSMeqEx9XYPpfUCb+hqTKIfaa0oq3W3toZoSjxZmBdugpzub6cimB+jQ2AK/tJiGp1YEyuErPJXHd/HAK7bOi7V/AcvB8WNCSIBEHt/UOwYhhMhQH9LJAXpWp5ZYy5IPVkDlMSDGkmUmiMsJ4HLtlgfw2MERlEAFwMLc5k32tWrLZF/jyVZebcsHZ2rHgJwal1+ArjXJOjk23Bz6+TSp9q9zB+rxgLJ0WFnOwkUmKxr3Mf3sLYd9i5M/TCXd+zZRZZpflRfXczMr0umJ1Hf+82lMx6nSjNO1akLqmgdoDREj6gK+jhF6edTFAhC3znm/iFc01sID+KGsgL1zeK4eHqFcBE1hYkbKHHPFaXZeMyPIxFFCjb/lLs3ajbQzK70hatvPoMU2OAFtsmfdqD0Mr6In+XRJPe+S4ytFl6nEY1knVpBAq5MG0lqcN0ZCaUvl8eJSsRcQbfnhUWllQRqdBqMWFSu7PUIcUx5aV9IHzOOVgVdlSt/rMik+XpY7uUA9kfCQ+pZhMD7xQ7vr4lWuY1FdXlffHnAYBgrzXszPDsiZEUK3dAFG+lbBHMjpC5hC9VC790ceB1QNKUziCsYCA+g6FZTpSjIIaRV0AbLLwLjVlgR+zqa2pcxbeRj0vh2AC+U4JmgeyZ50qT0HwN2QLDamsdgv6FkvM+zKonNNdB7DIgGzU/c2c9P70vEyHuDuTKuH83J/r7IVg69m/Ly+wo1V4rXQIK1/Pg3K00Mw9erRMCi2BTToBYwZKH6Zj8GZ4s7nhZIOexQjbl/L26vy5La8nEDDkdgdktubePYEONssWiLJKTAx5YmkenFSnNa8FloDk0bpfyP1HYAA03mCkjlEdX98V+pJAxv25XGGCqapvW65b0wdOlZmn0kDW9I5XqaRxtalVJe8MCXFD4gHDqGGQvaNFI9nccftgIiXTjvUwedq/wsYFakMtYdBMWpiRJ57bQN+eel1HzOACutuSa3n4sewW8AyKIKBJx+DKjOlYSjJ4Bs21JmyhjZB/2GhCWJejU/AAFJiVMkswjIhvEP9yPxg0vqSQEQsZpSNXeVwF6VIxyaozsgu5tdZOdOHwmg6K1npyFUL5KpsuBsYRLDC+ZSF59sgVHu2QCvVQp4EfWm7vwLRFvuLJwG50tohyCaFoiyuXMMIXuIQKAyzqS7W5DAuAJSxkTP1GfCiNUAP0e5bAmbAXJGpVo9ssqBUbccJKrRIbIo11Fz/Y3QohlDrkZGoe5uiCTWmV1HOgCKyrM6k52BBwFKDFurhNkw5mLYYQUJn42XS+ro6ca4O9QI35TPx3MwzwEDqOOXpBB4gv32X6ATosXQ7pVaDFhoSHJYkn47LwJUO19XDQzH1pgAr9urAvOem3+IydCdz68eCIjlUvp6uS2PxuzEg/i7haKdwDLpOOQ3aGOB+6zeBSKQ5+H0k0B65jR6Gvgu6Rz2FTiM64VOPu2BJ7FAp9VoFzAe388zLAj2NA3MKuBiF7pie0ZIJEtK3l3bcjXqaOcCHPTvI3JJp3mEDvXg4vzOb6xlWBnZQSPcdoaZz8lY9GsmmE9nUnjQ0CyJG2d9BtkIxQwbfu+hSxqcxqAEs7oszTI5FppBFc/O9W3UTkUZWfMx6m4YQ6m3Kxks05kj/MultHGfA9l72dAlIkhFCpSj9gkLqUN9DJKgz6EBdXn5PjY3NQeA1NtNeUlFtnfZr13Ha+WS0bxMtoY6ubHqZD3uZ2lBXG5X4VKrvDKcd2NjJPkeJmeUiszTmYTjewBAbIGxfwRJA3/KERQGosGz7a9dt+Bg7CvJpSzgOjGd0iY8Y+BW8cIG6zkIMj7DJKcBeAxNWIADkpVMF1YW35pAmYcSDbbY2CZsOqWd2BNWB4VG1c9+WCX9ip45xDIm8P4PptTT4LMEdpNSzaqax0x0w3BdznR1gg8mTJ+x2YSVTPTrEgBIwH+PPccrxxDeObrZneBQKS4SBO8AhD1MW9Uoj59JyFhQlFZoK4tYu88qpJTSKO2Z1KDWwWISbo4xE3CDBCjzd5A3BwIfObmlklN02fC6vno/BFHIoYuEJe55PBI+viyhPGvRm/cnssihgRxy2UGA2Tj4D6KW12dx4h7EeILC2eoWV2NMBDa7wfR3S3zFGAwMggKWsjKoXcZRkfSvS4BJgJ80hdfD77NhmqwVD4I+weCz0ZeYtn9ixFq+eAYOOM3YS2YtlARt1zBafTivMZkwEnIsdSedb4m2Q2cQ8DNcKOkiGcp0vlIk47l4wAKcz7zIoDHZHqy0l16T1HitlVOi8m2fvmo85RccKugXGnsl9r8VB9uEGECYG9ixuA2ljj7sDyCmmx3KxbTwePp0F+1nd7SV37wCxmCPyn5p4hIUpX/MZUklXolNLduvdu4u2L9FCwXqTEp18y9EdFr4wJh9ssunDwUwI2fG62pvm0ArcfcdvpOEpVijwaapTHr+QhuLy6xX1YuhdSrRh3lD3HC9kVmp0tlBtmmUMGfCyBOkdw3MNcqaUAYORj47LQHfGOkbUFWqmxxj4QfRwYeEH1cV2lG5wSalu847PW3fmq9bQmCI2lpIZBpPPHGQDxgZVaFxAXsCBO1TPThchrFNblj4P3msVNiwAnXOFLICOLFEyoxVvoopsJoZKAukGBssz/Ee6XqIdPxFnGJ6CN/jYlPUSmH8Al/Bld5QE3OU8rjv7wL4Rx8gDSyKk19SH7mYSR89HMfloS3R/9hx0zvdXShhM+A8YwiXOJA0bT3GlxOxIxMutIBjPY3iASnybgpJxTlFbXu/lIHp0dZKC9r5eitxcCvnpWloZHrSZfYOzCHjJ6EJRjPeKnstdG5oCDKDpFybQo7uOgUS6kMFinOhZMnQTGIzXA9uYvMTS4KG8vX4Ju6myVUnwhLnAtCIKMC+zznX0+AGcfUNJYdvkRUzeXkE/q0Y78vaGutEt9a1SkliNXtiCorNfYknL0tim1DOvxmZBpb9MMcljOzyboG/CPCGRaBagLvbL8zaA8Aadgs10bj5hZ3bHAr+MnSllehAFLAi67DPryvkQiH9lfE7pPJEHV0ScDa2SRdjnayqePAE5tY0HPuQLKND3GGQ+VOYmoHjm5md4e+6t4H1ZpqHeMbkXfTnK6UupZ5hw2hUsn4hbDEAH7ugDn96XzpdtpDg6ee1sJKGTfPPtnR/+32+/IHaEyYXDLU2RRi1Ya5xiX+hqONbvwDHix1qYUl17oCGiXR4TcTYOSu//HQU5uVsC7XebWgEATC0YCmHqvt4LeWhd6ga+8VLtiOMFrnHQVGOAnZTAc8/c2LY82SN3rEuDE6h+ZUaVzl51eapMBda8vICOpJ0jVlvA1pUTI6T78SE/lkkzl53AD89XGPL8ytp9a2pXistVMzkoq5tSooMBwlq2bgcjxABhgA7tKZyhQHNdox5nuMWxXxRrBM0xEPFNvz43/LtpUiqNSan0ikmRhsl6okx60lKnPHmG981n8JidD31A5VS2zzEk9xxrQfLUgImcTfeXse9J6drGYuGgkY93gMnJpr8xK/Z1tvk+8saq9Py5qL+7/1LtXOP74XjCRfXJ8bAntovneR0b4kd9JuoCDUH9etEezwTtHnXgLejYGM6J0S69+7Ctci+69WnBWL2RbtO0lJumpVJMC6w6qAi81vIcmIQHdOH2mZR6gWEZoAdNZTjuH0zxXLKbkssMKd2L8Epual+N9cHGzsV6jGlQ5+aUrjW81DpESn76BV1UwlB64BRq3xtogKmy3nTm4uuIenJLio/n4hfS+U6uGx3W6l4XTwkeHHXOQG/Z1L4xH833H+kxR4McjkTMPre+B/YQToc0OCTPDYIloZxyKK6YEf6lLDfxVjoaMCbGV2WamCqNXnZArQdLEoMXsXYqKL7DA1I33oxQ+zqldDfSwdQhB0igq4iKke+CdSa96JHmEuLUiCwAPBUbnDBRCgAA3IWuuTDUXHZUyaTQf554q6ydAgI4afvnSuxIyfRg0de+V7Ae+CMlvMm9mFEn90RkvT45LaH7rRFz8DtFay1J8TOaGEqolXt5YWEtL3cxERdzGBO5mGal4hMxK3gmOrKee/k6N7aEfxdQxPLNcUopAyOBUhzPsCEEkl1eWFHSZ3S5+SQ3s48Mtn8MT8gTs7m5DnuWAvxE6e3hXmEcqug6gC7H7qQyvsmHpXpOZwAHxkNH3+QM/kjIgCREuID/nDwD6WJMT1vgYas2O1PzOt+dnZKOj+X5TgxLxehoUkaleEo6GwMLxJipXjC658vkvg7KQarTj4kJV2pMWDmbklJd0t54GbLXtZh8cg5a+S5me9qfkQ7EvZSfwdwZxxsP0vYaGvOxKY7dFiE5pLKgFgwqy+khg4mp2g5WjJkDzQxeUy9ORIlYLCC7hD5nuhCRiw9SBLxDGrhQU1tMQzA3fC5PTvQJ2pzzSm+C9xGDYi4SjeLr//vmj4b4amgPtXIkIC9rbqKnjJdWnh9F0dgaqaly195/TAFyLfebI6y2RgKP4EO5T6fWJg4xR/NgaJcpBvr6+TQBO0NOb8mp5TKMunm+CGYrlUOnrj1e6ptKL2PfpCSIvqu1vhvv86VyYyG0kOQN2Kdl6uBzGR1tF/LhvtYtg1zh1bv16t1WGty4TQSx0pUrKs7LTLRMXKCaSufG0qJL6AC79Bld+rQuPV7rBH/73Ze/NWa4OfSQ55d8FGB7gcBxuNuE+v8g1Cw00/Zg2+c1JeWgLkWa2tCYOZaXTv99ClvRhifGjlo0fSO3hXTxCuVW/hqA+g9v47HwUYxGglkt10YqL9dH8vBI7PskrffYGInMGhpkvkddXhbn0/qSNN3lAEssMTsW02+YieEqxHDlpdereTgc9a/fBdtqKkCJtSCIrWmrznXwgP/Ruw6N/mM6Tr9Cz8Sz9aEfNPGy5Wbw+o3yakHuHxTDVvm0YX1i2GuIpRi5snDkKl/+yJX6yNlMPNcBkm0QbN3s2VyZuIpyuOGwrvbXv//u+zt/+PK7L7QFb2xqD96paw62i+syFIvyE64HGDfqIZjUF2pHTBnedrgfBu4Ga8Dqg7ZAIIcvlOQOXps63smNzyAM8uCi2jGFhzIEJ6iTsWMlOWXYAxztSdprlbE2OH6jltxEGx9TsM3EQWrLQwPy4hzIbtDoBQhVAgRdVIJpUEljsn6ANzjXDpWhntzqDPkCNK9DpRgf6coy/t372sVcbfxcR4d0dsIZZjFqJD0l7Uznjw/8cvIV6mhTC1L/c+VwBZk/8/RevKxEk6IfjSbTxkwUhSQMM9FmXYn9c3l6SDsa3oP1FWBc11biIolRykuDOBPXqmki0P19DOx7L3s2RLtLowbTMZe+FnkM4X9++e2db777/IvvdKbwIASmV11zE3IWB/uxwezLdWSkBJmuI0NS/xrNT6QpggVLQMVXd1aueLxAl2e6iGX9G+eIasWry+tKZgbUcSwi524NBjX7JMo6eFvgMd9jb8PtX6Flxkj1ylPrGMWUXstmpulUBY0q9WhJsEYOZKAYCGMbhrwGBrmhYcydQXFiqJjvDUsbI7nZYaoeIjBgfQhVUaA80KpmZqWdQ9jE+DtpecINsXgApkbuecKEA+mJCLyvUgO+UouzBhP7TSdzITBJ0Vc1FlMPN1FtoT2N3pyORUG3BvAVJuA1ASXcBmsbuYlJSggjIFcON2D68QDrcJsqBKIKwzrTv09VXCm5wj5iXUkxQU5KXFTYiIgBXfiwTD+PimEBM5vSyK6y2c9Hq7AUV8BWu4J2Gyz+xYh6eGJCoNJEP9svMOru+BiPTUYGMSX7xrQ6NSztvDXop/O1egTrsSrtZspI+5klVGDFV0WUNykdrDKYMEA9K6ovAN0/soAv4n32YjDdmGNEcwDy/UA2OPBQdn7ZBLzPBLxm3EqDw9nT2Su/vQKmFyZJwquaGukMxKW5NGjqUh9wo0OYcU857oPs+YU8godXeAp6sk/5lxhqtLTMRO/Np5vcchp0V2QqI69xUxOEuc6MejHKJiJynZ01NpscBRnYv28MtXEGdq3KdDDyJ73OQhiehu888Dhu5GU5x9c+D0QCWDPNXC74HdnN9dG0KsFcOSRkLjOMv+LT0McfW6vrhEqxgIZLKywbuvHUXCpJ/PoE29Tcuu0OB5u/xEsNTwvq4uqwv1+mdB3md2ZKt1aawvfCv2sPtXxPJUGMclOh+xE/FgUqrI7EucvVIwzjp+pI5h+oOlJhNSKcQ1EdVasUKxC6cyfYXP+D93ssvqG1d9zMe6iVMod+uJR5Tf4PWoEgrrfZ5DfV+nzC5VfhRyzzaalC1NoCDcPNTXVBrAHZpBcAamptDbbrj2qbSjwuo0TNj09/DF/9lzK3Vrr5w7Lc1CbI1yj8n5u4uAWmSc3tKMgqOT0ivmByjcwxfxF1/mgIlwWaSNuX9f4ydspE2VtjaXyTfTs1zjJ2YETZmxFl90WU3RZ5b5APBN5gaznKrD/K9nyUzZa8N5D5wAts+0bZ8I2y5RtluzLvBbac8RWy+6LMkKKsR+S1JTNS8+K5XFqVxL8h4iz9omwMRNlAKMCmDQfSLZMoGCRRNkWi4gDH+gLaMvACm0lRFj1RNozysQBtXrPPNLBCD1v9ZXizYK43iprL5LblJTdWoaKPegGqWx5vxW0XSKf3qkLVcrc9rwMzCTlv/RnLYmEVLegt3F6X19ZMYda2bQXdmujP2hSoOr8tyXHR9sf6Eqy5VIqFtW5Ce1Gjs73uBz8CdBP/GNWIMPvZa3SCTqzKvScOvfHXofqgv0wo9qKMLnSBC4r+AaJoOnGLsp6X3yYUDhN9kcIT5Tgja5u795uacf2IPerr19b+gx/m4ib8bwbSYrBpLZEC2WYUPcPLuBvAnISh2dyKsuJjaUCmGdIkWUZRNpMsLdCCYmsR4QK+atSBcoQjdxwlrS1c1wn+Rd4IAgE5gftvoVb8DHvDDYQIYhb+inpPQDg1SDw38Y8ZtWx6HyPS5vqBkBxuMfU14l83zRLW3Kuhebu8BFaZKxoFZi5qrAFNASsEcHCmSLoj5TBx/w5kbcSJ36Gxi0zOcCRURwZGXH17INxAKKrw/l6DkDY1WBE2r/gUzE5+7amvg+13gyTKTdKpvtZvFfAw4ldYgrCYUHPXPv5ji/8JyNn6WpLQhULqkesJNrrFJQ5v+x9RtTnu16Yu3iMq2f4hvRIW77ieaL3TEkObG5bn/jB0akK3vjYfWwT9t4HW+qb6AJBQnjhmkgk2N7Dvx7TW6PhJvlUnt0AK/3TMWxgtbh8aovvSULcwLDEtaZz8QWSBlWsWWEdMnr+AltnUIZm+ybecBIGdH7s8FJ6XA/WDgELJpO4lwHg1vCPQGnOag3F/8coclqxbadX55RAxEQx/+enYWhSRj3b4q3imF0f8r8XhJDzk7/jQpvrhXZi1AsXl1l296OFdUfPwUlWlVS92qGkZolwhahTQgaZyIBW0tkSj0F7UqbdI9abwb5H6/WVoiw8sRdldHNXEPB3jaAKZRXiU/aSCiSBAbugE7GroYzuOzfFwZP0gyk7uKN+zQ8GJP8L/SuIoqva9wWdgc1v7+RN2w5VxsBsS7hROGc2dz6DWofSfmt4Q7BGoxC8QuUmx43gWvy8PDbAHC01NIAbmknTmZdCFsAVrnIzDTQfggKGT53EgSOEA070gPpMXJJsezSW76cU/4Xt4VNaXzM31yPFRes/Oe6Ekp5StLuC30sUS6A9gbik7y9TniwzsEyW+gUV9KBsOZmmkDWPDl1vb6gRjrrkLTA0+UZ0/fkXaGJd7p1lUF+wl/MPUryFMhZyd2uyhFwfdF1Uul9ga+iPYI/So3GUuy2f1ehUSbKPriQ57I1fILM5Mf48S4Pv7bW3Nj5Gt/ber+8EQc+TPwmCrfFP7F0FTsGWCYDkFQ3qx3HBjm8NlrAHJQ3iM/6L0I1nhbq5tppQtoI+xLsCqAC6vo0S0pnVijxLHsl+pxPzJwNFACcxNHcKLlK9KzG7ekOidyM3Nce/QkTJzhnckKVEILTXCQpXmGRhl+xyvCtJzYpzW1y1w+MoBDnGTbW6Oz/PK+BQf8FD3ujS4CmCioDQ62XjLd/zeDUfBKwXQeDmrNOjaysw5+t82D2Aui8HA7jvQsdXEIg6DhzvvgKHwFdsZEVUo9l8qyRFxuCDypVgmpQhNg7pXhzLzizqUyY1unaAjbX4jeqC0AcjMvrAslX0MN5ay5gXbJxo13qOS52SgtPqNw5z36I11N6M3ek/vra3dbzq5eI/uhPJl9MdvAmfSDYmw31Z70J77scklI7Xq9jIMB21dH6KxHI0aMMCPND52pGOCFtAtjxtDZeg8wFta6bt9y1TOmT82tTor3NBH8wOs5qxVACfbA++VlDj1Zj63TS3oRjS+YegKlwsM+KvlwFB12+I7YLUInmZmAC9hgwE47XVvjTP/Edob8KjSl/+ITQjkz15kwpoNURe6G8ay8H7bjvDcrEhH5TZjCMjKS31e0IiqfDiIPoCOOB70ubWfrzpb7paSoKCp02fu22BroDny2A9GRimfuHz8sbNwwj7VH7tg2KpqRI37uIuwiErvYMHXOyNtpeJg9urfWkvx1O0qLO9VXKWr0Av/xQOfq2LaCTQUdQjZVQMm08yZ+6cBr2p46Zi0RnBqycK5WV5jag9A4NOrTiIcmL4KWByebfrqvYkHeTUe3YsQCTwydjIVc0Vvg7VTBgK6hsbiNZTesD1K8d9oVMxOazDip7bXEOBrCMg1eOUaNtKZ0ZNIG5hq7r+11vytFQwksI3AMgPDzE1v1tBfWsga/MMHm/iHDjLhf1Yc8I8bxquB/6n1t3URM8g6JXhAM0DTC7Sh1hpjuj/1WL2HtSTjgRP8JoB2/R8iLc1OnhN28LrD92t/eBRhVomVbwv9cb8PRr4K1fH7/9beHP7Q7JzTXJsOYTvXAYdwoA+WqvrSQKAtCxePNsWtkT9G/B9+aDfYl+E/gg0d+aGpJWhxAuoVM/NboVaCN6WnDtn3x2PcBzj9lyHhBEDdpEcwOMJ7h+9Fo/SPKGOdj2BDrT8YrnNSC/YIerQK8FEYHufT7+Q+b6JRM3MF70H07mMA4szulZ/P5q44MBVrB5gtV0RyVNMjVwkviE5Wjk/rmx5cqWsOwP78CBC5Bsr4tVrC46MrwNkD1+oargXqIvAQHjxoCj681tRyVzzCn8AS+QgUIoCZFtxV4jA9bAjU+T9qNf0AeGnNEUXg7Xkv1OLjhlrLj4izeAk+0gvhyOPmoP8jjui4VhuKREItNVVtj2589GvHByWOTwFGZNhFxzKPA3RdiEJ7sCHY3h5sbwvBIjwGJELXtJ8+In8/2Gr+j5oDf3v80ZVQK/7g/+ghiLXQQyaIb5taf1vf+vHHhb85I41NYRe+FcTsdv6PxLLT73g08FkEjL3a+5Gg80eHAPZHrE79o+NH3Sz80RHFLw1NzRHgwb8JhZqDgVYuSV7b6qeeQBeG7f9HkAZoNTbUagRH5wutj/zwS7ixqQGrwVL7cJGR3dCQCJDH1FrD5LY+Il93q+tJbavt62LFoY9W9E4Ub2Q7ztOnVATbNAQueml9UxgLZ/t/dLTCFP7ouPFUrLkdIdcF2j76te2T1hZ4zbLon5ZBO/vGQHZaa6ZA0Zb/htsCrQWv/C0UghH+a3F8EJTTYd6Dn5ZhU/GaAxmpxWD60//pyr8PG+888P59RX/51YJ6v2j2gQ7/p2Dw3pcg5cNCQda9G5EwOzc0Hzb6en8MX5VODuEvfHvicXuf4i/yXCL/l6n1MsFGW/K55mO/7vluEX5vd0vI/KOXf6w3/1ZBvwmpUQxEaXTTeQuTBKUHME9HMplNj0vxbTxWX3t5W3dTP2zyP2y56XzigKYOsM8d0N5R43HjEbyjxut2wJuOmgr8fdxRUwnf49uOGh/Gga07aqrg+9pL+PfprYeIwG3QDVw15TqXfsxl7J2Pr1Zc95a0hK5WeErqXdceNrks0hjZ0J8aP2tu1g4hP9BOId+/3PKfCootf8AHk0BaLE+xP5Cdodq/BOsiIDnhe2ntY7K6tXX5hp6Vwo5outvqfAImxQM8gRStap48feo2HD7Nwbu/HD79iMxMyG79i+eOIx8FGEZHAYc0UNCgZjitTgloiRbRA9dN7ZMFEdwBmFy25knb/Vq7V4Fb3BQf6Aw2EmhoqMEf6FM0+iRQBxqYwwFPgg/x3/p22Ll4SusGhhL5Q6D9AW4m/OEpql4257s2s1twwstUEWhufq8D3j/ZF8LG14sd8DLpkX88gFCg519sfnjNb6JM9z1tp+kNYaG0idS0uIAfXtPI6tY92BCm76Vaa5g/y8S+/2zC94efByOBpuYwTJj7bqi5vqb8qaFtFy5ngBczoC2lDbEgiEws2icDtLwtURzQgE4aT11WqAOl5q90UmLCIm8A7Mh4yr0Rlobpp9m8gVJ84EKeY0c5HBng/oeXVZsTf34QA09ZSJswbmksvd9mMUK8GCHrvnrvOQ4VnePQL5vj0PvOccgyx9YtSYoARZR98Zm5lAkotyFTCmG8rXu4oSbeaLHRYy8syY8rrCl18zM7a+9a80LSTyJtOo0iMjuzV6x4ZmfORiDS2ie2MIaJ0rJjpNfoJv9iqlaChYhAU+UyGFzwR947xKuGBjrJYT29rMeSXtZTJL0svJs9GxQYVZtSpdOvl6XwxIQ66Q2RV4lwwLMkmN/EiTQ6rSVJr77CyQuleEZOHkprs0rnDoBsKkEAelywNijKEHAst3w2B5jlnuvJ7dcuLKsk0jwXTQvcOyYPLhRk78RYepFy9fiNfHSMqzS8hNGB+70ANKduK5b+mF/hnvlqHeU0HM+m0njpeHQapiB7nuSuAHgs1zu+qF5M52IX+PViPjc7p+fkDgOtM77LaYyholtBUqpbXJRKHlmWUCQr9RVJNw4d0Kt56K5PvSMFK+fUTmzlOhbp9uHpAGKYmOaqxyKbk4C4PcDRsuaU0fLzBXXjuZ6b+o1liURWXG+RqiXau0WX6LIM/ZxSlYGFjjDFHVU1wuOkpUP8vWMLrx2N72vg3wUWEXxs4gOYVH11URralBN6kv7BfQsGooKCp9pa7kffOBRMeklZCHlxSd56rcYHYCyMxh89MFiBKPVTZc6OvvpK3hvn7OgAI6yLPD+H1/fmMVuHMhWndEFT0vC0KcAaeJ1NYlhKjYZDTnRzNqQrZVf4SgBeld54pmcR5IRJB5tS9wDu2uEtkXDx8KU0OMkJufR0nvLUkjwRh90L023kPUyc/HyapACibu4BMxzEjqSdBGZ1PFpT1mKccUdO7eqDY1681C5eFX4Rw1Ti/af6KNJpF/OPbHpIHXwOrxfmioTnlCQT/sI4+NWUyY8pONZDBZ2npXgCE5b1rUGr7BkVg4LduRuDbYotp95K4wgW7gPK5ImZSEfSvGXxtm78WBreZZgwkWl8nXc25qdITFsTSMJSFF7FTnRjtsrUEOWd38pLRwT9xUQLU5oMne1fucaJy0y0UanhqB6mlGQCk/0P9Kqdy9wLJb1DecBHqfJ2hoCM8du5iQslmbTcrr48Wx9lnuTs0vbwlYhkI9ursKy4oPFBrBdBIHa+lgc6kQT7lrkjeWpKVDkZWme641xm2dNZzuEh951iv4MTlmv7tmka9JuxRHeYnWNoqQiIFeXWKbxG2Q8og6819YHU9wpFQnKKktoNAHwoEjizELF7uauPpGI3J3oRewcwxBzGhyJtpn6TWk8oJO5S6zeRzbkbxgZhO/G1Mqw3aEnFB1JybhdLiO5sG7fFaXXF1V+RoIoJHrclXVgWN6tBNqNxvbMgnZ7Ip+NKpgtrGi6/wtBpYp5qYg/eyZ2NYPnuiYQyZJ8OyeOzzY/BWb7wllp6q0gKGtOUe/SsHdNDuJE2nilzMbVjSu0DColhPH1HpzSS4BwIulTKS+CQd7X7mk2Gpt9998UXduxwYBI0FExmiRkLM/J8F55IY2KyRLl+++wnYAZLnB+Zs48R22GeIhJNvTlRXvUDWzJnnuRr9yAROe2nMokFwrMnoGZiymPpLCOlJzDs4fRQHwk3ZHoxN7PG18c5QWJu+q2UHsb6dFNLRvazt32YqHtxHYACLptNdUiJHoZd2tlSXmEiXmXmnJL2vaTXhzBJLZbEovJ/s9168i/KMfIMs+lwYuKebaSNviT0hlPSPyjPX2AGSYPLcsfcE18MYT6OqhxNKKZUmdqUN5KmmeInDCLmPaIqtpxXkGNQEPm1WYSDOuP7yJgdgxIUlIkTaLqAg8jRVWoOw6F03TscQCOnUtnzJWm4D2NuV8dzy+e5qR1pvgcjqtKvspkzDbCkqGLESXHwUjQmy+YTb2UiDnwAkEZpdLD58+ms2r8uDb/IzXXAWxiZiiGOsLJrp2psmg/e8WIJZ82mCB4Oycf734lJeMRZs83JsuXeDrxGTAutxgZArKHSmImj5KJi51e+elDqvSL3j4Gsw8x/C8/xagusDqfvvphXd2PZkxecgQC2A6nNes7Yz778zmTqUGGGoKhUyvUPzNU1CgozeDmxP94ttK1SurIAa6PpN9U2tVL06mRK70u+nJp7NVakTCnnwuNyx1jqj9KMU1l64knHK8rLQ5ENzlqVgewHvcTs/da794X9s/tcmT5UhwekuS5dgXtmRVBU6am0V+CQEoa1MoYVenmU7RE9x//JGRYP6d2AsaClOtzDD00KnFF7Ij6odkxwnUyeEVAvORkbvj24K8+PYFISSqdZWFDXvpJIbag1aKqqy6XsRbYEUfjw0FKKQhThrNCsV9971tQ1FZ6Vj19jmgIYKH4ECjTdNbYWM9Mrz/Z3qxurKLsSL/GOY89gbixlftcoDsMpHThK7jKE69ofhyMPgk16oTNOaEL1M2xrb4gKOL6qIqXbenqo5EteydG9HtMSy7NTosQID1dYX0RHGDbUEHCCPYBHZIY5T0ojC/BBvUhipn6+jJfqFBrNUYw4zAAVjFkRN2gPV0zlOSPtgbaWwN/EAs8c56ZBAB5T1iZROCxVUC7m8nKQeAnSqH2mmyWxsXcZ88/pTllMTSaVM7Sk1BFkdDg7mNBd4IC9g0YnUjVi2CCqTvOj6s5m9nQE7yQJxJpDoYhRMcwgksyoqYSsuJdurvfDBFxVaV/YjQs0FlQ0wh7NVdG4mT5oYTkV3QOjZIb1uwm58UTuOQipGTQjtXRQeEcrFZcPp/jCOhAjVVsY0NM4c+Y0fT1DkWCLqPD9PNczJCXP1fi5XoXEqOAkFtNXfXlxHHr9sjIkPfNKfAE33XYn7ZWDvBJwen0jzpfDUMEroJhhsYzRTVxXKjWiVzMWDJ3sIWV9G+QfpRjFF0GGZVOz6s4aiKU8OWSjd52+UTt7Qd0ETkhpe1Y4PyxYaxbVy6xpEZGx2qT0v2Z9C7OpvMlotiqoUyk977Sys6yeT+r6VvkVs5b1TlVKJIPCFKPbDB0rRUIybcYkUOowl3iCv3Iu7ive8it6Nm7lfA05AWWQVHaXqXBIYZUFkG2ctFFOPNdVpb2zXM8wWJqYqwbUAdIv1IvRXFcf0Ja614UGydASVn6A7dUxwGkcUVk7XACznOsuoOgceSElZjC5MCWfzKsIIepkU40VvoWp3yfUtyy67MB+21y2yf5PS1uYmz6ziEVTjlfgPatNS7nFeFJsM4xVagmWBNVVkgWDKcCY6jgFGE8Q2McnB3jfF/TnxQtKmhQDMSyEqra50ajkRdjOYM675QFk0JTklNe0MK89Dy5nxqW1l6CeWUziqksTjtGLjP1lCccEckbCMVMqV85sDWiBMUSZitJ4t/NNHBQec/JTQYCU/BQ0MTDe3zfPGG5cgIdSLtvmGaPcerqx5rOuyLXrIuVVWjqP6enP9NnG8kRc2IJ0OE44a0lyaEqHak5Yz+lVi6RANbI522VBZZGKUMB2WEsXpNql/ZU9HQX9UxlflGO7lqRe13yXoUtpybJnQ7wZtFpW9ZRkVR0/473GWbJA+mNutY1BoEFkiCTxOTcqp+RGx+RQP3TGg2HqEeJcxkaLH0A/lpRavrwJyMs2bmgZ6715GRLzESFio3ToQgUBGXi8y2nW3kPIYboy2mSs62K6suFJVE9TlOmiOwmauag7HluXEpjav0i6VVtPjV5N1eyp0SnSa1qiEt19oFEkLhHsGsz7TJe0zQl6Y6t40X98hC0JGX2mHebkeAS7doGaLk1L8ThwedZD8tIvmh077CKyEKuep81TbvHpWJPakytHPh3X/DZmnw7xKaX/JaYHplzYWmr/Fb2qmZ7/Wp+O6nyK1Rw8mLc88wwzJhHyWGyc+lUylPmMlEmwUKWRgaLZscWbWo7s90mQ7am2I1ShBfd1ql1nhQ4hrr+QX8cDc8xmelFPJpJDgmQK3OmXU6tI9PGMYSEO9WPiOrIT0bOVSnGCcM5jZ58hvtqSITrfUVTorCXnhai7AsBsn0D/+dVXpPNtdfIZtCiePbNI9RWvVn0FTUWw9ocW2eyXR/vkw3OS5Oig4coq6A/XCvRwGk0lfaz2HMj7YyDk7Uu1TA3rpVrenUNT25jCD5N+biRDNERFPkYeW4zig9JQBn/rT3K2fE7mhCVABnp5M+INgqUEZ6XD1PvnO3LfGQ8KKoR6eMJZtOSpuBSH5U2jI8xELpbl9V3qER6LUXLlGGVWu1zy5RdwYcnHGwUZAkhQWhogNLw7A1uqZxAWXpd2YMnBhuHceIgveYbVnkNx3rFH9bMoUZBIu0eHN/by75Py4vKP11ZdGJT3M/ksRaz7yYGy3cs+wQKs9UMEbRUrbFeRXZUmxySuFnnu8PQps4gmbUpU0OTaIXoREXbKoReP3HFcTURkwCetTpntBhVbnnudTfeDTq++PdCrgsM8stTidLDC60ilVS6pllJRkLw3r1qKCX+9HIe5yEOuM4Myou8CWd7FgNy1o+ucoI5TjRR15RUnI2dRoMw+E5kdqUAK2hcgOAlzzi/CpQ1RSnVsyb2ULY4UW6HhUUEVcnVZ6rhgji5rVQXbwil6NQjqDM+c90SJv8L1tld4NCoXKU3Xe9XlAWZDbPRwb7Rv10kUkOzkR6SDq7vz6u62PN9laDu9fVhMahm01gt05x+e6BVlpfgZHR/2YVacxLSedzK/YpShORg6oMfmqEQ9P1Emu+0rxoiDNPaYZvbV1Zht3RhzkR/KrItuaCzGtbPDZWJYPd85BwqF/cvcOJtZVZc3oRUMjXVbTINI6W3dxS+PdqvP3ohsQBMz2dNZXP6pDc5gjx75nWVRPn6iG4tD7o2+d65sMXcEAuZAmt43184opjUUsG5T+Qw1Nq3uHhf64bE839mO1HEKw8CEi7Mi2CN0uA6fleQU0v0gVa5M0rkm29VDK9L2yC85QEI7fm1SZB/cOZN2Tgr3rfdSbu2142K5zLS6kxJF7knm4K4kNZd9QrQslDOQ3DmsKrOfDmvQDPTiRbe+MxBiebohcHeROvTNifx2wLJhvflc3E4xFKdQl1SmEbyPJGThri6/XBZzjaHc/AoWIrBWpSEVgs5ldlM4AJ0lcMEFHpiHRLmmlafhK8DvPoit0KsiYTbzXPwC8x2L1PG/qFSNXREurlYDRiemXD95i1YMrSRXPUTyGe+QF+ZgSJ31QtcwgH7YBZYCLPI/vZoN6/jSm11lfM/Oy3EpAxbIcc0kLLm4NyofHyunk7D11I4Jzh+KqYmTa2xa65Yl6r+051nzxZZUYYxHYgZ8uXFpc2b67Xc/mI6Q2pqCooby8Rs8bD7AUriwi+TldS2F85i1ODT73yuq7COTpJUF6EP4Lyv14LJ3RpZRjQ+OJmMYgEHkeqje3Pw6BnyMLEgjmLdDjyFrf1wfqrsn0jvuY5P5Bfw7pFftHt+wq9pdVaRqNzD+7MVOoed1QQ/0oyFAAcAcc8lE9sw+1s+n4cQd4i5MnKhHs3olQLax9aMSNbGHoSrpV9JgH5pGlJ0NVhiB0Q5J7ocjoRZxCnZ0LMUPqCgPnm+CaIHPsGD50Y2V1uMSr/1xCb9eUGoeu2OkuQFGwgyvFilVbkTMMWCgQmAZQHHQcwW5LK9uahdghnVVNnb18y4wTbUDTMAMDxv2UxjaMLynn/+s2hWX95Tbl/GG10le5q0idncp/aV2AcGCsw5DIPZksLixHi5CAWdYIjSlo9KMd98aQ/fDQVNYoxLblZbH8Y29cfXNMnzWT0JOLccCVYxWZVWRY4E1DA8rQAu7uzx4Dl9jgLF6L20iznqvq+OpXazpQjGdyKq0Yw26A6NT3Og0Z7CiikEYBae8mtHPYNPW06pyy4lk5XsF0VF35nha+XgZ2BGnsBMj5ofS6QcdHHTAoTJotM0vAQsRmR/Jb5WHLKFpZoeFJxm4wCfnTBXS8IB6ton5mahIOJ9SKK9fX0dPH6VYMMdD7GBFGv0kgwNJcNa0CAn96AJzNAwuiUiTkUFYAWDl7IriECw0j2HLpF9RmGo38Al0Zok6Xwnl9BA0BD79QLqkU5WfT5OsZ5WxlofOhpPzK+VK4giAB6FZbglKAUA3Blkl5LJ9WOwRmBJFGUspMt9pP8GOtMaKSIlZuWMDz8mO11ga8TGPNg1q/zqyuTSyKCw+ln4FGjcmn+85FJO6tCbNz/P2EKUIXy+xW0DIoOM1lIk9w8gWU+O8ciDD1eMBFLEY6WFin7zmYG/yjF0pZ1ZUYuapWFgxcVKCzpjDEyYPy8kHUkKBiwih7Vtmn35evTcRzihPThnWh6AvL1cVRIkRmwPAMFlofBPULHPBVFN1dCEDdL/BHPaEuethhA0cgWMmKU4U6zJxJUUc4TDFKVxsVfFyW/OCQ7nQwN2I5XvuNN8BHYOJOliUcZdVGKIKvBu7NoflQGGHLK7ntgaw/mjiDdJPfJDDulC5HerBSErWZWAZ90ZFf6fDRH425RDR6LeEehWYDt1M/3lFPHR/B0+/KeIPV4BrPawsCHs/BluLGTlVQyXDgeZeWP19u5j1FQuQr6F9G1/HXmGPAJGRQXFJBR9vfmEPe7uAlg2Z1vmEnVlLlGtLUqwKCY88HRGZfBi5jmF5eghMVt4/yHNW49JgSne3cSUnkShc85Xr1bTQgr1YVo8mfwElicg9Zs+9J3LXkvUgptq6Lnz2R2xasOzpMd4KlEAY/b/pcTPjJ/0GN60MG2Jyhjym6GswLnbAoqyMghEhD3QCC7DowoaN5rP1g6IlCOKRaZIyaeVRVR7018i7a44BpcMdUxUoMLLQxUJVoFj8ZzNUSmh4DU1Tq5Gph5WauTtWo8qrC5dfxepapclZorGuz77//osf7vzwJeZTfvJBEBOXfvCkGbQklN9fPSj1/HSsp7AHieNwt4Xavg48wmiLlsCj3wXqvsK2+qKTHKf85N+G2sQH3I/QGImVSBl694revT8dK+PHIGMwTG5pWe/dU2Xq3puXbwzHFgP49BFAWeAhUAXBWJS5zTLK60yVrmvEZ2XxIgoyStke5SZRLLIzvh3lOwpl7r/WVD7VYKwQMFbADGyPAIxI+aYZwDiMQhi9Pi1gTgfS49GhrDJDCQJfnjjkYzsG0vxLlP9BmMCWJKxmzsFylbqPc89XBFKmX6JccsYWlUqBSuVPx9nTXUAFfTsTPToqPp8JlQq9Mni5doFGRwVvaAhUqr0mVMxBUQwa/4LuATM2SmbMipNImryDRa+V1y/kyR4xEwW/R/kffNerI+ZDxP5j7gV606bfUsojdXW8DEUHcDb40UKxdkj6xHoBxelYVlTrWAIvaAjUfd4EyiKbxsbqUWRvmTK3iNXaegbl+RF7zDkjNJc1iYrmBwtigdyNoebHP8CYlC7xg9vuDxrag8HCPSgihMY2pd1NHaPr/6w9aI4pNfagz3YPGvOljUCGIm/C8v/GTSiKMXN94sUhHU5vtR2cFWIeKr3GPiw39qH3//Y+RMfNigguR1pNnhm70ZZQK7WJ9xiE6jUwqi7//8t2BPx8Px3/1+LoKK8YRrubluvybeitLDfRlXkbwqffYx0EDWmsQoE+Cfvdad50jIJ1G9I/CHwVI/7LZ6zqH5gxpAjc6/Xtd81bPZvqYC52ciovTWLStK1FQ9z4/uHNnk0PUP+APfSMpdtMItd2F3mqC6SZV9/tVWaSM9/1EzNg+qX43s6megkm9WhNTs4hrWAM+qVqQIWvQC5V6Yhf9/0z9gGXEwQ2TaWD8EX9l6iFf5s3tpRM8vKtbWElz5cnueW3mMvThBAV0XkvGeQxSdpqM1fVBIgOmf6LCTLvP0CcFcWl6/CAMjGAdJPefge3uq4FmZfbcqtPLJKU5gtrvcEavGPjcqto3jIWFabhxjYbfXZuD09qx9K5eWNlvL9QlsKH3zT97TKhikb44iJni9SHqfRdsss8BkF7qrShyPdMY3nzBzMJR5ESUvP+mIf8xHYPVWsx1IbWU2XaQ2JIX/nfJydtFc8lUewyNYvREEnz3NuRUJVPnxUdxus68/lEX4J/WPIxLw4HAzakMjghL8fl7RdoEF+8AqPRxJvceDEbUGy839xskmy/pVvB/OGHpmA73ZTIjaUc/yRlDXahARN5igzqKmeYqnWYiKUIoKosQLGZ6bjEhPEYtOGpzAfs71OE3L+Ijrx2aiDDjT4ksOPJ+jVEmI/Rh6XR8PeaFsVjXRVpeF/dnbKbAI0fm3RHukhRMAHvLfR8f6+W4S2+lYAvYkTm1JR5ClBi0hx4DRqo9JkIs/zyORC7z4ulzZgIvMbuq/LZTcJ/v6pV+Q9KM9zetc31hdubHTnsgTDrQlXl/7y9Ki2PC/eB2b/hvUzbsrWtqi7h/kpmV55LsGmPJalNI1E1wKIqVKUhcT7x/ZNUKFuSlfdSMNPZ9D5oeBh0ZzIIKn2X6kQm+vNU2+tEfw9FMVW0tUdsbW30T89t0mGm7u1x1wbbI40Esfvhve8bm9rCVHIxEA5+HWjC0o7l/zSyIT+v2ruLh4Q6UfoMCDzlOggImA6Cx3e5U6qyEAyriDeZ5WJzmQ11YdIbe1k36PPte/4kLPuiJj02Ht8X8QMmVD3m2fZ6dVxxCnRcK7yXWpJV3kJcr3v/AelV9Qull63ZL+9vYEYGjvqkIrCWnWqQmM+gsUrzClfZ6dsmdm1Slsyb5R81k33/N3l3c6CpvZhLDINGTVZype+f5RID0XD2BqPtzWy7/FK2bdKldWbqq/7HNGir5oPxsUP9ystDe935MvW+2uDvlf8ME5knKJcZBbMdn5i1oLxnUf70LpcY8oEUXtO3SAd720Aj9wqzyeR7N8H/cnR9/zABf/DUVO+uPhgJ1kUo09pXD5xYIMFdFwhj4uam8B/AfNUrqYncbvyQEmRSUkWtpEIwjJkgnfxSNFrGNjoW/VCPRqLsnI6a/eBaSSWXXr3OZ+kQ/c7QY5nZaRflf4xXbd+sb7+LL2oQmJwEdi9ydtKwlu3zqwc/lt7kxKMlrrImKriiZxu1SzXvcxdkHnXx1JSxAyZqPuKIKv070kWXkj5RXi0BKrCbxXOcmzQGGkbN/poo69ZRVqujrLBE2UEbLWTeUcsXMwEXoF7JMLK/K8oqYdTs9YqabfgoGzjRPKd31KzjRfPEZ9T4ZGYVBZBUCEjIGxg1n79FdVU4avYRRs2ujCjbn1HzmUGU9dyoWW+JmjloAQxePfGjJ7+KCVomnweZvNzNDzh9cqC93W86qryFD29Ho6afSmEALdcutL6kGgLll29+QPUOoCWWO8gv09TU9kVDA1hJzqCWR/1D+BSNwh8qaoIp08PBgJHINNjQANIkEkIpw26BpyJtfb3fhBO95MZeAswBMLk+veCP1Jfiv9FoJXbjxzZ1gdbWUGtYT1sPg/j1fQCN3Kash/SxoTkUanc6EepS4J+Y+/Aaduoq89ImMUML/xO82A9BjH/cTfXNQXMyRXh6DVrmpamsw6KAxMOgqTMccT9sBGao1eYA6MtNHC9QX/9Ze7sTZtr1BP9S4THbAl3M+ETG2EdUOIaYoOPmoxrno48/flTaetMJf0oc/z7lKIFPf6WqCTUOrgHZHtSpjLr6q4nN3Pr3qUf/6+ptndG4bgCYJX7nX1uMEn5/bdEr+LmokNfTDwTs4cjHH8OUcjgS3jwei7luiGcPGz/++GEjZcfM/wmzbOqTDuMV5J/+TXM9FepBktIJVGOrYJs4boqQ2xqd2SIB3RRpK41fUUNy3NRyvNRYWPPNz7/7vfXXWqxgAb/k9dzYBj3/4Vv69YvvaVwXVXHM2x33294DaC0wzgbywkcm8AsfkmC6acnXZINg4SOB5TfffG4HjIas/kj74LLD+avAw9+CDvEOnLUQMBucCx+ZcC58aMK58KGOc+EjE842wGg464+0DzrOefVjLYWd/o+UeHUXVnf9oKC86xVMMv3PqfHqbguLApmc5r/sFpbPvF2G2cjb7MWHKAz3lCFr0+pKfHrdCh2K2D+L2rF4h6AjppWL/bsLyZrwpjUt43gt8TYHGxlfwHI3Pdl4ZtPvTaJdLNBJGQ81mCinogaTKUOe8bxYd0jvWI+Wrh+L5nz7X+uO8kAYT0DHML7Aw/xytbhJsEPQQ/QOUaU479fnbF7vI+9l3Cf4bk8PJk1b6Zb3ROHTKIaTLncYUNE10H7bTnBHYSfJHtOcgJqjzzR+KTYbjVTQlg/55YMJbTQOsNXCeqN84QY/mXXvvL6II0Bnzps1f44ykbrMOOU1R/MA5aLY2aTBEPMqoKQ7bEJ85reYFtGomdu4WL03WxZzq8qzvShnVolepvqLUQJfPfDb2D5tYa0EqQaHy30nUl/uz1cEsQOXDvGXLW3fhtojBsxIxwSlKQo6KkLuQBdFcGOvSCs928mtDpGOPPY2Nz4rn5xH1fFZdWxe/CalDFPp448/LGNvYJQjSaPm4OiosjIkTy9GOXMpWAe9uSQ0nNyGbvPQD/mfIKQ1hIpWDhZ43+9gGWrCVAy2pg0LptBUsM1XY8yNUBZrcBLQMK6xiB4nTlgp28vRaAXoL1b54/HWFFlbFjNYycoiQCqq8sWUt7LGgyqky13XHnyIdrllTE8Ve67+LRysByNd92JRI+0baraaT4seiC/wutcdCbQ3gVLqKXfri1tjrDOGLwZgRixoV/nQn9fWHgq3FTyorOarA5fh7bqJvuU81Ktryl306leB2iCmLqdTlD+0McTiRCUaxVMl7Xil8InQ22ssq+Ct0R6Io5eeZfKX4Jvil74lKZmWXy7Lc5vSKiZnwniXP1qR85TnCfQqXBlu+hUe2dOnHx5FrK85POXZdPqnYwzO4VhsRx6ViISh2AA4h8erNa+UBl9hri4Qzc31lLof/v3qAX1qDjxE75mbbxl9Jb7xRq7RNrQwhGqpgm++0utuRr3Kn69iuQPNzd9H6rFHKlxJrQpthjrXk7pSDIMufBRqcz0xOuFqh6G20lYS3Ci74Q0nVXD1e280faqL8RtNJSWaqhO864c92HRbCHOztNX2d/CuMDZqW773w7f8Ois/lplMDlRkWr53PQmV6rvFqI4CT4T5cSOk7xnrYy6pcuMplT8Jf20eD4OND/qsY0ETV0jbZUZP8LM20NMPtII/ZX/muPsi2EVssONB4AkMwtvXKHLnM/w1XpPDJqLj6LIObtY/CgZvfL+pbeSp5f1qoNtonlexTa1PtWm1zEbsldK5UwSg/03eu381dW2L47/7V6S9n5oEAnlAEEIjQ+05p72ntr2t59w7hvUw8tiB1JBwkgh6jGMAivIGBUQeii8UtQIqylvG6P1PWvbeyU89f8JnzjXX2o9kR9D23M/9jm87JHvv9Z5rrrXmnGs+ImWhEWHQ4OtfbyWi94HJqditq7FaUQY3gqC4lW3UukN33uUL8Lt8vQBpHJQvwDUSqEBR47QvmaYHiA6iNXJGYkono3JEHuXUuTX5xZ0c6UpxOpLTf1wk5SwD0rYSgGJkeuMkO5vcXDgIkwwHT2kAIpYKs4ljpVOqNB6ReZahDbK0zaHZ+twsp+xyRG7miIzNkWtiTl+XHYDPNIKqJh0p2nzYZTrCgsUiG1wieK2g99SnLxGDkJUROBixA467oKitZDRkFM2GcaV8V2vKYG9bjdbC/t2ssV7J2ImXS3LPIhLV6tObyOHsbY1zOp2T/Dky6LTqIMXk62A91Bi2D6oV2TvBrKWqtTM9GOvgQuhaeCyGAu70bbUEp9hX59oMGFSrbyNYWdDxTuICaNG9rZ2cMiyoyVgHIyf//Cd3XPvgbHJgIxUoc8IHgGQxejLPNjnyHQlbND6h1e7Em5zmT5LxaPdEqsatsazzu/BkBedUNZCf30odwIeXwvp3bdU4D0WjIxP1HLq6GH6WI5WmHJEnVn02LAckWQDE4iwAPtuQE+CsbcI40pL9+Fup5Q/n26v/j1fbkv9lO+ylQ6lqQZKVAvoAADCCj0K7tgX1KosPRaDa3EBUWWUpuWlBXG9pc/KcX+ngaTHuqAktB3BwWpaElqUYY9G54dZmjtwN5Mj/Qk6Z2GAjY1KJA0wt+8Dvos0wFuRyUNxdb40Dz4nkcvFxiUB98KpcaWMeQ1F+RVmmkFG7K98zqNzexQlm5N+3oU6L6T0wLEpmOXwCA0wGsV69ToxW8eRHtf+xPLdJ56Mu18ZZbcpBGuSAZHeLyy5Ce52Fs7A9eDEWSrcF3IXNR+rESi7fjx4pcvLVOfhxu1pTMLEB3gCvJYc+1Z786IZNP5M9xxQkWMs5dXIOnnKFyV1leVZ9O5CDf+rbhzl54Y3aP+t2dcSBnXWTJ49cofeGfHsAWpDSYfjIXHrk4AdbJ9cebhfzWw3VX51Qe/pz5MPd7cIQRukLAffe9hizErl2TZ1/5Xa1hdJnpSwMZPaqvN6DUFXu9rldYcgcipwNuOXe1/mxBbcrmk11AlvlLjxZRsXoZ7fkexNuV0RKJELwlc4RKNYWSqYwFyNs6EbQ7epEQwM34RZWnc1Aidt3UUDlyrSGonhv3L1UuPUqJ8/ekbdgeLD2Qwl2862sQ9/DALEo9n3jkXJzEE8t5dUk1gT8vlteWt3bnoG3dCgZaYX3vqvy6FqONJKx8ZZUEtpbfZzfeZSDGcAfMrt0u6RMBHljN9pNT2L/E2zQ5B0nR/4ZYQZYiDy3OjoMJ2ThFqoiXpEnlqCbGCzLLV9dkzfHAZRxDIiKEL6bX1ouTM4B1FJYHZJu689z5PwePuoTJL98UpjYwmmS51aASoYXtysUTbUh9tzplnv7yY88YNYK3qM/2UDkymbaoRkscfk5+uR/1Y9zDz+QiLsTpD1/ne95qby4i8RXfnYQGhUTTYe8/PAmjrDwZLswfpleIE8nlcZL/CebSLaNL+boBxJDiSxONbyrc3fl27M5elIXnsMLTlm6JQVjFSahTRSwK1e49RK2YP5CP4SMGE8LRmkOppXTnqBFHp0q4C4KTZXTngDo7LbNXRTMKceCET3V37UntysdajNrllJApJzphX7cLopeJIZlDF2Uox9YzyhucJOrlhxxtdB38ooCDQmXKDnyieLm7D0OnXkQyZELkRw5+GDLAz1xQEnmgCNH3jjgye3SPVsA8jCL/ZzmzsLtIk8RVK1wE5HTnEQgYOGHYwg1YAhUkBN4xhAH9hDm7h8qM/j6z/EfchoJPRU+8gH8Bgf5OXzCPUpzKc8mUPMnn+M/2jfoOvfFDhkNjthz/Ie+wfCFY3O2sxq9mud0h+PwQt/cLuYRHDdJkzvwnP7EPf0C9l5qPMQkKqWSj3CUU9FpyRtMSp02onbgO96c4rEBpwUQA0gNMHKAuKvvDaeJ9tnussftGJbc9x41USE6ejBqMeY/SxHb2TlidzbR6RbA040T48AApiOcVIGOc0q8jRECbUhswEFMgqfTWN2ZoJVuSI2BPzEoh7CSopwxh88oBuGBc32mjvh4R3zUEd8HdMRXpiNeAzXMTmj6fviw4YXTIemI4IzOGuFkmBKcDXulsWQmdS4dkSrtzrLzxBNKJl3MIFc4aoMefcAEnDVq55gGLqoETr3JmN3HL9+RpIT/LUjLq71wiua0+xR+b8OvYPi9EL9i4rdUqMgjr8/xK7CyDGfCmnz7vdozUXfYlnbb+EtXt+vX7aHGX7dnD3bpWByBvHT9Z1NnSWXFzJAylrY51ha8iK5p2RberUzs2os91dqVu9fka1f3tjAAM7qTKPb7as8PzirDY4Vrw5RqdqNqpxhF6B7+7aDd2umondyCqv0b8tBmuTzKrREAOXlAt1s7brSrj7vVwRfywCt5Z8Nu7SgQnaUUetfQx8Tty+XykGs7rmvFyEq7taM9O7rb6b1BVCx3W/cuj3Z28qlPDpyV1YX86qrd0kvjJWS1YHZOw+ydccKfoHjhDAZb8VI0aJBpmzWcMkkNXaCYdoUOnz/Cq3NxX83rYdsZi6Wq37aLJLpq54lMcC5SDDvWR+6/KVN3/0/ub8DjqPe6cn9j7hQf8qWFOHj4MHDE2sWA1gomUQsXTemsIUxsFGv/Eru15BFgz0oXMg7aRpxcVG/iGpl87CJlqEYCB/ZX/kZkBu632nZrENxohZA9CvpEIcYQWZXhq8myEHEsVqWIqeXZGOFplQuvoPRcjFPRh0GcCjRWUoxd0V7UOo7Etl6Mk9FWzbG7PX0ojIDSC2rEkAGSnOrRv2gUjqhf1Ea8jZ6RMTWY6dIhC7AIea12pmifcjmPy1F02eisdBgAjlQ5arpV1CPqlLspCmVdkTjti5H4pzWHD38En+juKAPMi/niiK+jovXBro/EYjKtjwiqp3gOHxZVwsnXZHiuTga0N88ZvINiGC5aMavWhRIRdkP+h0iKqR+6Olv5IVVygya0ES1u0fQkoL2jJ0PJoAfv7b6VOujhL+1ng+TQ75t0KgqPraHMfxD2OrTCumzT+EXIN1k2A9rjHBz1iBDzoU5YuO++vAtluZw1qE2FeUszTAW2VX4ycPOMOXmbNCUxuuVjNGi7FDkZFKnm2U5oLSSqNfedULLJW12DlgNc4yD7mRQzqiQIeJSocjZnIQdA+WSQlalGfXVI4NUkOmAmTgZPe13wf3Wdy1ddc8YFX1kB/rXeD5/r/ew7zJL2HT976SrSOBu0gljtmdYvkrFUsFSBtVHgAM/CFE0rxYsUi1X4Ggk5KmkFplPnYB4cRYOrqPN7TKW8PphuQiZTQa5+WuGtr3SY9VidFT6/k59ozbBlsw5r+lLGcdF+zqGfLnu1iEXo8hF66HEKDREo8ddUAichHfs02NCEJlABB715/fDqMSi5omsNbxVLrfL6nRWeak+tX6sq0XoyqKO6ztASumPNHgOi4MlzLBo1lMAvbOS1FQaKWaQDOX34sP7McjsR2Ly+MO6KDsIlgyKFs1K0JNr9z2g66CZNdnRRtnBHsNs8evWAen2GPvEjGhvlGijcuoBVBPNK98VaZ30uI07wvhh0N/S+VPiqAXwC+BUIugoH6xouJz+CyanBFY/+k3yzofOGpAwaXL1UQK+BAC3KZ7Kxb4JC1ZYFl3diPHiR2nau5RspGWSzejTorYMNnxWpZjHpnU1oF2Jc4AyHcHs0DFYDBhsToHsF9bpCVK/NEs5M2cLeepEPBSzHU0k4ZR3UmUxW6jTupFwIw7fSpuLFWJwHqvY7A2IMbS1pwHhWbygSyWogbDxktbj1IVdq/YfJw0pgRrWessJsgQssFKZouVydB2dDW8cXuRIPAsugA4Qo7BLACGhgcWntB/SuuERPAlqfXAjrb+OZs4Fyc4naQafSMbG+G5pqjEtdPPs8TVU1gao6wECmzL6f9CSSJCV8nXFFPXwkH5LZT4MerkhHoI8lOsqww2XWOVXIFjpAkG/PpvmBDEDvVfAj4zS0cMZZAU1Tg+mirHDMVPBzxJgVFU647IWoQLvTVDJd4fBWst0aL33dXo+HM/1aMRTlw/kvXlGIj2c/O1KPeotrY5+dOr6lrU4HqOtc+9kKfrwZuiuoETOeQnZMYOhuMURxyCNVgkccP3uqOEx5IlTwlSTxbXk/0qZJO8D8DDh0PQbkpVhpiG/IYWAiXcQfDTZ4mi6StxQbsrMr1ym+it3VRva3sfaA1xUJ2P+tISx5QvX2SwFj6SO89NSoDR1+vujd2xjbW5+h0l6PXjpcL9VHi0vXitKDNnkQg+gp608KCy+otKGwVBOtC0lFhX288MzdX9dHbUrXovxgJb+zU+gedyhdd+W1BSfW46k+wiryAB2CVcViUX9tDKrCship0KaMPlef7RagyOiwgy6LMUDb7BsqT4V9ovSR8BEfML3Fpz5jgDh4q5PFAGbQJUtyZfJHdXLUXgxEBkGy6pcXMUq8vRhQDEoor1i7jwKHxVf2YmgIUJBqC8BAubxi54PkBVlwFnspLdbavl/vudPMsWF5dM2696SCIg+P569PWfd+b/eeOrG4T+95NaNTyvC86D0ZcMndc4haJb1nXOS7e6956gHgWveelH9hdva2Vqx7jzkAhEv97+o9KRIpkw+U7Wda7+kaaGAxP3zPbk0H79P7gT7l1X3l5hPl9dMysGeaPoVnt5RbPWUwp+8pgnAfzGGKT/nNbuis1nuGM/LwC/lFl92a2t0H75nxIfppHb1bHnPQHfx1FFVZ9p5cEu+POdzx7cMXovfkUhnt/TbnS3tP2+a7u28MOmXdfRHOB7e/MsAnb3n7AF9EVFIfbbG2+MplQWFQ7Ga1ckkSss/SNUSCLDMCFrMtf+2BMjdsPQIeu/rdIyCFOTP6UNXy6OzexovS7pc7yTT+3nCgim8VYrSxdn6EIq8aFF/bKjRWlrmRDXJPvp9JiWwoyEJe8Edg8DlrXUJMMe6642RFMMEY4UasCF/wt1FUVgkf4LlR1Ijv8CwElgcZJwoCdQKZSB1OQ+u1+iqssjTyJvTZNhSp0RRDzNNtyOK1yPJprZ6jCgV2VseckexHtQDeXx0qNRWlGRr3q4kpJ5RU5a2wyGF5fBnrIu2AEjga+6VnsTxOjLWRXLKka8ZZ0bPsWxvd7b8TZnoW6+VurI5dvL6zNi1HGUmFXsohGKIm8VDNGRSPs9LxLlFCUQaSWxsSueAEWJ+yjC97Z+Kk0j4ysYfDAcUZf5jL4VOrlGjDFK+PM9eG0X3ESwKkMCsyq1QonMqcSzqNkKLWAUkYYVxK0zXxaLPq05sivi0Rp0BmH4tijAdGF3rCkUgdUJUWm3MTj3GKNEDvqjo7a1lD9EioPhYrroGRNqwCTkT09qqzfbwCf1EfYpKn3idqYIyRibpXN7rl4RGk4OZHHBimBAjdn9bwHYiHgUllss/JyXat4hpRcV29h1PfvN56Xu+tXhvZzhe2R2BoDgzhRPX2CYdnk1edGjvA6/WVMhS83joDP7Hes7c5SaESHfL1xUqy7ICKSUUxv/rYWQRKqjdUL4WjRfUaOQ2K0tp3u9A14yDtJFLdcFpPTF2kriHCGYaf1mxQUO6bJdfilgVCdQ3+OijADyc0kTpZyr8Bs+beW+9SnzOTNC0qNvpSKKzfl1feGqRdWAWieh168xxiRa72qiPLFllqAuioAbPsrT+3zuJl60UXIaFc5HMpFA0Wr7smT0BjKEv6z4yzSpC9yVsbKNmam3z+gNfv1CVoGbwjYNJTV3M4/o9vpXZ897ia4bDAp9NnGrPpCxd5PnY5gKP4LhvKOpyNhiIOynL4MP1WAweozM0WvVZjDMLJoY9Yg86mr861haW0wyoL8smiD45j6XToQnU8w36LG8JAJkDPs0goziaLj4HTZ2DXizBtB8l5kQuOoedFqIDwMRMGyA+Yv9Ae6NDHzZYfE5KZPvrxo6eepJUGEaEU+TyU+TIElfHBFV0l6Nf17v3tJUwGBtxCQigS6OoGRYaiJtcspItg1mjgRtXnyaRauwChrn/X2n6wnpMtBzeFIF2H92lGCh2oGTL5EUYipD3xHs18k84eqBlSb+PGG1zp1lIbpFxrmQtJRvyyC3oNBwCFBVA5HbEPjWr+hAeS+QuekuYvbCcoQmoUMDhZlyqCiLl6p1hHtBkgWaOJN9ZK+QxDASiWHwkumP3aJxilY/8ZLLpPcDV3RtMa4EogdPiwW53eAZZPHusjRW70xzP3QL7bw+cDK3UCZVPKaaJpBYW5XVra254hxz3vKsUdFJGzHdbaCvoRXtp9VyGirN0kbiIHi9C/fQpxwpJfxKC+4PoArtfNx6ZSTgEcmAvBPliQ4m4uLZp7gFFfurb0yxvLxrlNBL8EIu+gd9eBBy7Ttpi9luOWPh1OhBKRP4XS6XgmlaRLC6OHB2fTO/OyjqGhs0u7KqXt3QX0ozNwsQUya9Fh6NBvDcEWjA9YjBmSZkMtzDlb4yEjdd1yvJrKEDXOLcL/qy2UCbq9PpgmWPW+2pzP71SmFsyLu/j8weDNU6tOvuSpqvNQEZwuvMqihYT4b7hXwXVklY9RJiXUcQvQUJmiWyKHIBsqSWburGCETgVjmzVivoIT1siV4+FXQUuQzWQFAoSBs4L6LsxEUGr9TehCsFRM1sRvP/XbWi7iLlk1TY46XQT+ZUeFz2lFrTjqTZlqINMBBe1en6lkLZT0ekyfGMFTgQIDPq42vHs6kcpkTXcK7JrBmC2STnUmT+Hl6T5bsdU2y2iHkr3w8GF0AlWtWaU7iwAp5rfCUUoCVns5FUhG0fDB4w+UUoMsH6bpZB6r9Q/n24NiQis1CFSKQXJfKFIWsUt0o0qUpNTWUObPSWQ5vwx1HkAZIol9stBey+V4moUSm5ZG0ip18Ik6NEKl7dqByu7s+CUo8pLsHa3jgfc19pE4XuH36k/cAMmAGpV6TYICT6dPhNpLKUMksn1Yv0GewoxFSCPBY0rIZkq/ktEF3bj6DN+ZZjp99hd/lkgjpsJbL+6g0tmT5xJBr5HFRzsTzGUoTGYrxR87RUuonuAzVsG174sKCE0trYixf5osAxLEGR6VYt/BIKVgmZ0Bl6U2DRV1zgo+HmGuBL1ISF9KLYBHaFIotv/K0rXAI2ZSFDnhi6B0U7GTrBRJ5OFnGDNr9r45G9uf7EhJDz/DcF/M6NgqI3PswAJa3hvizgwCJShip8sRMqthap0l+0YTj8tsCoPN67PzaIwi5q7dWWm35Wx2wwVipR0Yb/j2ZUe13QBLnq906+VBKIDOz1/ptxxR36a8dN8SdmRsjTYGD/D+hD+IuToXi5FmFnsifamL2YAm/q50aFLgj4JBb5PDbkOHa9pH5nENmHTtw1HIpAkiAnrpo54m7apQv/ZzXioVMxG1ZZI0OM29E0dgEhoWzxFekxBpFRWxwL2fZ8bpEgTIKXXpnqMIE5gjjH/OP34Oyfm+10r/oMMSvv+cn7r96/oo2W0gzq33OZio/vESxpZbfaT07ToAB0THrJaBkwW5pZh9xKVYdcbJAiuSee1Paxi1buopSoegNUpSJt6wydAFNjpMUGK3P0ww3DFZ/CANPnTXEigIOGboVJjcLQeTiQV+vwEgGFtUtu4RTEZnAVQEb3npjQAL9s0aLMSkVfk8n/y0xiNv1ogB18jXF4sWC/WPru7KLQbtvrJ08yhO4WuL+QMot0887cdFxTwH2J3lgE/KKQeA/uw9gI9xOywFsUDMGw8Kj27K68/VnqWy8/DzzATWd/sBCz2+qs4u4TTQV/TX9HBVTAHrYZk5YB2B3Qkj9D3iwS6t8RP6srf9EHEZvSavwi+bKtoKsQaOnkKwai1BLyGuzICDsQ8NFEWmNQSwtZskoeVa0Njj4soBuaFuXANM5x/jfhQHf6UW6qWIXwq/owUu8defqoX6UmmbeNlHAU+N4VIdhbmuImRw2jkAw0dqo6Jxxggc9ZZWexOqJUEcSeVslfZKk+IXFqzyAmXiAZLB/ondJJ3mlSN/YVH53KP82uLe5mMyDC2pGUuV1GyeFY1bKa39n/PXF1RAUECcl1OwHZZUL4oamnDYK/EzYxmrf0jFkw67G89eJ2wSmEBMZZP9p7VC925h+kkV5afP2EV+lJV0syz7V9LpkSvq9E5++Kry4BZy6st30CJ5Z4nt7pawLcsx7l91fqDHRvtOZc1+OE88Vkmdo5OIH4KQAeLdpkd2tqrSSJOX1sb2LiODoK97r91i2Wtq5qVVPX1NFt7y3Kat0HUX1l+VBkFzl95bQZ3ZfPLrvZL1cgNGQAGhyf7cVpjYgvb16Ys0SN6Y54MbR50567ZhT9ullskQHrbS7cK16+VaPui9b/EIb/XgRsPM1cla3YYRpefnYbNTphbU7m276fJt/8bIuL3cmCaWyNqdTN/5mArTV+AYNiyJso0V30Iz65Jybd0Y0UzcEWfQNS8zdMc49Y7C9FjNz13j/r2tN+gfy7nfgim5Y34H2iCxY7SGL0Ea82b9rmaY8XyZqbt9BZeXway+DDgbQtE6vPZ8z4vzku19UbOVt9W30nNl3Sd/+K9v7Psc4XRHW7qhb2hRGrDzxTuNuK09wA29Zrpdbj4erRpNuvl8uJWBLjhDdUBJnojvgC2SPVS55oavGA3NS1ZueSwr1T0wsOpWLU2u4/I1WJnbCrdeAgdT6dNxLeo/EjpYYwZFBwuULrI8t8GyIepZHDexWCjc4P2QvRD1jj4NenI5oYD0qdDKdVqTRurLpcKD+fzrh/LzqcL9K/nnj0QX6kP6abqfJMtN1qo5tXtF3dzNkTVoTnmEvotyRHfl5IFnysjdnDwyCN+5xDhBrgINYsCP9PsH4ycOYmbnolkzFr8Li8V3sQMaGzWzKF+9AbRKvqs3v7S4tz0GQ1f6buytP7cUSnBCsmcL3UMM7MoDPLw4y0/Vrd1T5hfc6uIO/OiJzuKNSriH57rTAf7r4rrVAf7r4qRtQNC4WrANYR3C35nRkAWVLNg/NMLwBLxOp2aIFhAPLoEcAfHAv2S1LFVaCpc3CHmEi4sHhJjAJSSiAfHgErLUgHhwaULVgPbkEuLVgHhwCZFqQDy4SOgaoB9NQS4gHjQ9uYB40C3tAtqTSxdlBvRHly4kCuiPLi7mDPBfl5DcBcSDq0gYFyh6dzEkDLC/Zr/+sTbyzuv1MMtDKbK/5WH4m1A6y6VJ+1lUlLGnKLamaI4lgvvaTbiaE21mQ7rTUO6MqzndVmxJxxKge6yntPaYBwsHfD+K0i0mkYMXJtei4AKRSrvDxH1o9hhtzooIE+UBh4GmDP+RvQBV/LRmr8S3ZDxbVAozVECvsBi+fgdg5w057U7dgCGUSDB3p5qlYySVjIQI1PpGwoInaOL+7+ItyaAUqSbsOxr0QE+AaYJpPAnH5QWHluR0Bhz2KkMK62MonDFm0dVAUYJrl3sXzFWJ1QM9r5KvbVokwoKAxKB8rcteybv3TsO+dtg9sP98H8nlhAmR2axPNyZimGDwJ6yZFWGCwSbtkraZaYJo+0V75WmhwOMis0QWd8dOwrcAn26029GaQRetuVyNi/VUaxnG6AaEMX0DfCEfrCJBdK3Snu+/hY5USAUhQCJhUhSFeoCPRUcGzPlqQJSloTMO2k5ODQNc6KW5Mczl7Aps6yurcEzmh/vl3t78m1ewpdtJahAwSJ5Pnc/CZ+bSDz7T9LJ65a1NrJcvDDqimvgb8dK/dHXbAVl5YBkGJ3IbhCG4/nvKyxpkyhRYEUdhUZN4NVcFzV7tVR91Kzen4BN368CEoHbnGZ43h6vjkr3x0CVrc1fCntaT8ew3kWzQ7CcOcwuPbc4m+xEUR5nd+xXlqEPZotnxW1GOWibSQnJLWNqlorDlmbLBfBT7b3ayPUR0E5f7GbGoCcjO98FS0pfh80pObhkaile0srOTNg3P1J6iHJplGqvOYFa/X2Aas8m9ydzbYHTv4rLXMpjNHOkK9DVYAlfaC1OLuG0aEgQgyQUt4hbziHgAZGY+9XD94NQYMY7B5H3wc+AhCs+YA/m9rYcHwUmug/4ec0n6YMZpwvPExUXKZQDJXLuKMnhJoicx16g8CXeISvuf/4TOSpgoZn/okZvCg20FxCEow0tqzwaDrtBWOyiATc5kDgBd8onxPsA1qNyVgpgE+9YgJv1kExxVjIt4YECSo8eDAZL8pvBorU7WuPx28ODb6BP5xhAN9YBoSl5C3gOQZIRVCkK6NbEGIelXW5xWDpiX6/J69976CLlRcxjBDO9OvEn5F0Ka7M4Q0uS36aCQptFya8IDgJk7VXkfhGXqnxZwZpy3NZxJEd4Szjz4IgMyQFtzNPc/DnCKzEkAf48dmIatbs3Lb+8diCRAqfx7wZspuFpsDexmrwxeM4/alrsvuaK2ItDk9XWALaSrSy/Yacbc/B5gP2aOYt8H1krXVmF8k8Ga6eseGNakYLjUt7drDev/X5xpBEOMsEhbMfl9O/BWXOQvzQqMOoudlpJRKf1d9lw0nnK0opQhDjzjqVAYhSifx5PwnjmZioYSgNJSMnMuLZ2InchkHJryc1z3YChKoA9DbvyTldANQzjAKwUkZEJTuysjJb6Ing94XMCTpdLS8VBLIBZKZCT0D8Sc3uivJ1rRUTC9QhMB3gyFpvkKg9fgw6kL7fDAa48weYvXFflMykQwOS21o5ta1AOOpNrCKZJteFzNbe0nzmUhZ3N7SlMWFW0dD8WhCNCBUGPs21T06w4pnY5HpUCV1xX7JpVKBOyhc9kUJH6ZYpqhrtgJwD6sN3YynsQflM3Az19DCfxB9g0rZcFKIC+qZVG5Y1CPaPZUvA06z+woWkKJr9ulJE+Bt//AIcDvHwEOdph+uyv076mwplHjCh1PY47QqRDAATrfnghdkNLNKEOCrzCRDFihL2A6PsMgP1Sx9N05qCPVARQ3Toojnvkq9JUD5taZy8HfTz1NngC+uSSqlwHdkOvwYT4nTVyxlb+SYo70WToUozFLX4d/oJFJX6fjLccxggu9ooDrTwAj6a94v/KVBAy49vYdgAAVcRETki0EMenEuQxeAeJwxLOY7JZ4LHsqhU+drd8lQ+3UBIY//CLJRg096Wz9LJ7OXuAAgHznwm3xbBYFfOwL4Oc3ABTIiU9Q9GtAE/0Negcv2fR3GJQnE0+ctcMLSsH8Hle05YtowB5tAdo/k2lDhxXw6Uu8sgxk0+ckePkukjonELwjdeFbxDIplLbjy5dSCyIu7AqGmf8BJ8jBFxEeMpFE6hzqhdCvKakzfjYOKezHlNAeb5EwFp54YDOOMZQwKyBjwC6db7ezN4ZmlO2rVJbhTEu6/aTUFrgYwcnUFlo4/o8AStphoQNaRTsgIZ5ptbt+SME2DUhv5w/2S8yjIMtYnTWOAS34DB9Zt4u+8f46L9JXBEZQy9CoZ9Uaa7ykR/uEhfVNPHL2s3NJrMThvIg2SORJKRX5TIQ1dhSZI6EFo7Na6e+SgXeeWyGPROQzB32Xnz5tnl93fnBCnX+VUwe35amFHDAl+eF+eFGfrKKkX375hF7cZ1ysZCZxLh7BcsrOUn6mi8XqujGvTD1GJ8OFqXWM2iXfm0A/wbOzWqFzyUx7PI3F1J4d5eU0VL2NP/LDp4Vbr9T719HzN88cg9Mry2g/l1u+upK/MsC9TcvLNzA2BX2jF62BbCgdCl/IZLCM0NrH6Gr0k3/QU5iZ5i/qwh20PeAlwwk4ESPpC+1Z7NzQE3XzfnUFsi+DL9jYni5yv+Q8f0sqEc3CPkwNYedHBgvTr3OFrStIArAXkZf1KJRozsJRFWlFmL1eU9YH0HT//jzWrry8h/GSWYdy9Bm1cOa2RQ0RKQETG4c62OUtm65h9ckGjgSAn3/QLV99xY0psEhrKnGhWYwGOaL74ziRMD3y/IgycgPnqHs8J690I6m8OckKdaalyNlmJrZwQ6eYAts8eqfHS7LZt/TJfeZMowj01ByNBz2N8PdThlMi3hN8wIhPqJiBn0/D+xn02UcmE4izTrEQcKMJGnJ5zjSG01LobOOlSwYbtUvF6y5KS8HuLFkbuES1495kTxE7jred0olEKiMFNVE66ybVzffTw4c/Eu/ajooXLPwTbMa0ADOhDuk/W48lEo5//+7rr6oZCeEwZTPZ2cHuYQ6AegyeOqRvpYiDfCiaNxYmnhZyuWx78MRfvjv19cnmU384+c2Xx0794bvTlJ1RCWdyuZJk9GtHlObFZIDnxTOPu71FrobpSczsbfTbKzHcc/NXx04W1VtpJw0AOAHRc0HAkOZqaw9k26vb2l2wfbCneJKCwuMz/LrwfOAF8FTTGoZ0dGoERNkJNkh2orBLE+blEK9Fvv3DiS++0foCIDmDQvpGHUpEeh0NYm5xEWhMQRcKQu8espw2pkFd7BtGBiQ/eUW+Ir+ORjMOWAqutgtspK0hEUYenadCAr9auQhbRuQsHLd2Ze5poatfGXxS6B1Wbm7AmRLKSGh0m45j9OoYI6QiISDNUpwKJD89UBe6R4YtLpfD5xap7TusMlvSAq8S4wUZKvV6ylaL84UeNHkoNU+QBoNqxQ31gQZ/Y5kWwrwBPbvPE/Cz1jRZfkO9K+xhpgXM8MLrZ5YGBGNB+9JXZ3H3GKtJdbPeWUAyv/Qwv9ydX17ASK9rC/n+zV+3hzhP1j8Ir3tbvYXpsV+6xpTppULXjJtkm790XT8w3GH/HVe3n+xtLcDWTa6GuZgaQZdkR+Xhw7yfn9bmch8JHCjpMHajpDLoS+HeFikwyLOzhVtodr40Ja/37a1P5DefyQ+v8MS5B3A0uzHE58y0snETkEceXVZGx9TN5ffCIpzuo9TfSm9JJ/Nri9AH28/9Cz4bPAA88bbg+X15exMV+Le7AM4Ha06YZQt0Em0jUunzqn094g/U+InqIJ6FEz0GDkYLxY7tllQLyGdRrRdQUhglASlj0RdA8EPlMBz+0CDxjxmzoTaW6UDIXUmD0HHcuPC0uXBRrgD9aPtccwLYLOAqOpGytdsNwd2biZ/9HNpxtGbbEkDecW+k7ZkgsrfVfz8npS8A2S5FsnAQ26vhdKuKxKoykXQK2CmnqzlzAV1mZA4fNrUS1ClOZxMkV1OBU6l2tC435tQpU9Yei4D7+amTXwZ5fxpJn/Uo312akwfrGCuWzDjhn952ECpCF8ba+KPQCYeIF5ktNrJ3RRIdzC3vCSTiv5Q6pEQGZscJ09YSBJ4kmQU+HD9w9DiXPtmOVlHVKAMbmKWg8+yxWt4Zl/uHi6zvi5OdAWHOE2Ln9Z+D1gd1kzgbkYfX4UedSHScwNnn0XpZz9kHR5EtPzQu9y/nu4ewOv6I9vpG6YgYGJY/idRF0CHqhy1Le9YDfgNVKfe+Loyv47jW++zk4hfyigHhfQtjhXI5wyekVEPJrJ3ZxJbWqty5kn/QSyph71ErjL+1XJXGHVR+/ijf1WtZK5zQrVLbhffrLZDJO4vc7cfQXct6RRVW/UWol+xcQX0OMMitloPJY4yz8i+YE9TzwbAOvEmD5Cf40UfvbFpZ+xHV7B7fwsDMZUBhCWLqj4Z/J6VsKHji22N/PPVdkY9pY5AFdHHJ62CqX1QAyXyyPKWtHdf0aZ7tjHYg4E76ZTgRPK1TBQ4jHeBkoQi62Omaf9y9t0FxEIbouB1iaIk5+unDw8f0wXwg28+cpk7wHsFhgaoafJHHQhFGDFTa0Z4M1mQROy3MQPGoYIBHqFQj8wWg1565+hurGREUgBs5+3Vn8rvWVPvnUhq5BhdP5ScsHjInktkgbGqfhzIO+HFRdSwFNkGUJxZlsHMKY/e2vDmpDDxUf3wketieRj4jaGY6XPD162hQo3gpUzHRS0qJLOvhw+yHuas9Gmzw41ITPf0UfbVzvkkThzqd5mMzyKgIVqMYgHU5rRiTm4pi5OM4lM5+lepkJwA8akLcr479tflP3379l2++C54+dLElYGdCHrtL00dHZ3hA5nCGxpU5F84ETgsZkIbxLm2NuWjtw08onkil4SGSSp3FH9rxz1xysXbC8X+wVrhRlo2FqphRJnblgXtaM0K8ZM/AlGOd6VBU0qoIRTt4FY+f20hRURm5r67e17vJJFIa2+uyd6QuhKjj57KtWkVCeESVjd+w4UJZfQS4vrYg965p1Yl8Zy4d4mjffOzLL5tPHTvefPIPp44F0fWVWNoWAaJNmU9HMAAN0D3MHPmvdb7mP/zXqW+PYfp7l+ZerNN/SrcH+QTqUaWbW5iwoSX+qWGyNZFDiyZy0BNPw9cz1ThmPXaHRgF9RAEzRHMlxVq4VI6Ehqd5vjMG2kgIKmizCoUznxtrMQeeaUlziiaagqOhJV3dgluqmIfDh02SChQqfpXKxiOSs8lu+zTTHkoCJXQhIQU/jqQAFwOosOup9zR+fPTnqdFP3ZjhKJrdaEyv/dNovAPojlAmE/yYU2EwENjDeNN8OFA9bLt20p372BYNZUM8a/BjeyXmhc9H2VO2Erpeaf/UDTUfxRsYQZXYzRP3dfgHExjKnw2GfrCzwTgF4oBols7DWjnFgGsnL41ixgzwE+pLKFbNoGQT7wFoOaHV6WNgu0bUt93q1oCdyblQQIvp4zdt+cdX5L7pQte8Mr/g8JxysgxcWotZJgeY/8gnu4X1HeX2Al7qYQ4S/LrsP9/qZnvL5efK7Cq0kn98VR770X4Gum/qusV8AF4i0iB4qeNmjPkho4HKqjQUtQu2hEmTg8EfMBRGmRn9AVrDKWV5MIHjUziVBl6jiqNVbaROqvc38rdIVKqPhRqxgz9gzA198g1zb8QICvn1PuPWUIZWqQkAmbMHAcBZI1tTZvBIqsPYM2cJmR3mHSiDarPQ2L7D0w+g46E0rHV+FImbTIdVL8Op82VgHWkI+WpDjeFQ5GwL02wN/Js35PV7wo1toXRLPFkFW0Kgrv08wJ/VyyuJxjN4IRaIJaTzjT/AURSPXYAqk1kpmQ3ARhCRqsJStlOSko2hBJyoVfGs1JYJRCBZSje2hNoDtVAnlq7qTMMb/sEmjJtMDKqrysT/gfKmaj9mxw+dErv/CacS0UZtG0IrPCgOS23Tpsz9mN9ZQoHCwKIy0yM/vyUPT/663SevvaRXG864CWhAVxXubdjQed1Yn7zxBgpAFfLodXVr+tgXv273882tLATKDyh8LpsFbhK98ADo2cvHxZgYziZ1LAHMgf0VugeQb2lJSNq8tYei0XiyJeBrP2+rE9Bg4Glg0GE4xdk/fufVhLfnefItvHUVI1+9mETHfPTKsIq6dOB+Ag0Xt+prLJ5IWPb0iGVPYc8bFLC+90zuXXjvjlh1IiMlo+/RiZ9n7ok+jF4vdHX/Ln2IJKRQ+sBzpiFwg9QgQZeU9V71yabeEbbo+dIvmVy+0nlThuWKNfNVjq9eaDwayrRKUdu/1YZqor66Rt4vllxbvl/k2hF2gvNVrbTsvF4PJKc6pHQskeoM4L1HI22hfEGZ9s5I3BWPnj9RtIFawMbDlgqOEfNXegE1q22nURUkApXAntoCX84AXI7a9I+wwfNoe/bvk3YnBmDKJIBacXhcfr9zn42UK+ob3hoPlVx/GA52LYmfcnR6ixP/P7/48xfNnx1DmvVQh5SM/yMeCnDb1zs2dWtVedNb2Bnb25xRhq7Jw1N2F22HwCK0wqIcHcrvLObXFjFa6tuu/O4E7FaF2TeFqUXl8SxpVcqbj2AbsrvCATvACYUI3ePHkHmcUebmlVvzhZlpeel+vm8DYfTr9oyyPCpfXwS21A18JlQBXHZhYkbZeKv03VRuPodn+eUsoD2q0F579UvXmLGTP61h9tm3+YVdZR2lyL9uD3n9hWvX3Xubm790dfuq/WheOruaf/v21+3Zvc1H8ugy8KPK8ChkKNy+r9zeLXT1oz8Ur2n0cvc1TJ3qzXf1yiPz6sQ8Cn1fdP3S1fNpOH1UG9lx4KShz0/e5vtWoIc2t83o+owPkexrKQda9y9wECLweodRIE5g6X0u913d23oK44Bs+d21fN9TgCV0XNm6Byw45Cx1rAaZUb4/12WDTnlhtMrU3b3thzxyIBs5daPbjkwPzKJyaxtjE4wOwQjVx0/kzVHbf0/ZaMT5F91okvtqkk1gfuAF1uoDgDKMLty/in3o/TG/3E35savDrwCoe5vPfukakkdR7gDfgXkC8O+tDxemlvL9bzF24fRV+dpmfhP95BS6ZtTt/r2th790DfMWb1+GHiJof77VhQQiNKtO70BXOQzhpTA5hx48bj8gn3tQP4KRhU1WBofl4ZtwkgJIteYoDKKyeX9vaw1G6K2u/7lrHDACQApl1Z4d9el1gKQ61q/euEwmm1AcHZvQXYObLFy5/SYrxSb/n/ND0wws3oDHY1Nmlgo35uFgAJjyvgK2orHsyqqyPKy8XoLJy++OKS9fAXIWJvoK45fRPmJtDSf+Zb+ys6TMTBVu4X0MhYRUZ1/CeBj45mAJQjb8/vBJYaNXHl1jEO9DT0Kvh1Aff30E64FKXmBt8jy8XsdIz6/X1Me30ByvdxFQ1zD91Be8z77VrT7uBhDh9O+to/dDdfBHxNSBHsAjbQkb8vMBehEj0J5ZfTy/tzOqjjxTr69QDhgjLFxbTb0HsuRXnysr63sbvehnEa3qV+QFWKLAXcBa6qHZy68+Vu72QV3ytS6bzw9TVOvHEBVQ0d7mEGSDPhZ61gHFyC/D3vbq3tsH+mxAD6nv1GveQyiqzPUhsg5fRjQf7FF+vA+NAHDU6bew9gl91aE5dW4ekPLXnbm9zQkqgpvbkxkUf/WuIzAHJpW+G/LEw8LVGwRhZe0F9AuRrKsLII9lN27zsrfm81NbynYPxrl6OIfFp+5CkvL6qbL9DOOGQt9gAVDsz+Wr+RUo1WO/dAglEtL5dr4Xjw/Y5OFrKkpGRtD50vhtNFLZHjVvx+rWaOHpEKUAVP976suOn16KzVdeXwdWLd89tLc+w7YGD6UzAO3g8ievTjD+wttpDFC+tzEoPx9jmO035517APW44Qf227fThacw93cn82M7sDrgHUvUmGtHY531AWzjSr8opldfa8jMRk+IiZvs9R3YQuk+YW99oDA9BuPCzVnuuw0JcFYATJS+scLkrhinLurEy12vH7JV+jyuSr8T+8FU5BzAJbhqPJhS43fBAmdJ6+t7b+86vJC3lgphEitFTq0cXq/f5feYkzB063qfo8HjamAp3noX1MkK3bihzC07Gvyueq0PNT5MwVjvo+tQncdVT9X5IIl1gqDp8EJ9R1hSba0Lkp0EdOi9wwf1UCdgDJXeOpG0DhUe8fNSNfWGUtB7h7cOklg3auogqVaUejXp8AII4B/rBxTze0SxGzcc3lqAoI/KQWu1ojUYAVSJadQcdLLWz9P4EHxQtIGV9NcZRkeTDgM84jpSxwboN/THgBdQQa3L6/GxGuoZ6AyosbczDOef3LcF1AUTGvTDYiSqgyEBogjuHDbl5orSPwi140birbWhf/EJjkR+mzL4hBYEnLPKxDKerTtzXszqa7DJQ5vokGJ7E458+FzjwQobbIW5ddTKXeuVX61gvfi5rsG2t303v7wqj77ML0/B5yP4GRDQpi7cyS/fVrduQwkYAEUiprUIu44yBXTHCB46s7cIa+HclGcB3dgaran2fMIOWlpxNEzlUY86ck3fJUgZT/cbYqNrL4IGAMcGayDfPYH8wtsdFsfYRML1Ps/3b1LbBgBC4xiuZGIe9lJIp120jzswyD/oVrdvu5Wb0+rYVUaQzAA4ayphi+a6B6sbNm+1n45X3Lz1vRmdC718C0cReuMw1D1DpypSXn6oqM/PtnycDzp8KQGOpQnaDX7uX6j3QL46LR+dzhb5EEsr+SaiXJlX5xegXD2VM+AUbCPywDyAFhHqzQDgl9qzrvbQrlKYRoSzNdR/gpg6hlcktiN+fIFTq9KLrzXwut2njKwVnq5g7+qoOOpeAI358Frp7ULh1kvIQ72HalC7AFtlmgXQMdLd4BoORDNyRxLo0wGB/bZXHniSf/xIfnpDfFNn17WZtlXWf2IYIOABHosGVMCjd2tLuTK6t/4QJh9IQ/Ptj9oDFNOStrOaL74cMDGVgBFsS2Neagrj3UA/0z2RA7BDSzVf1jlgpjAJSOWuKTjK0Ksa2wAeDmPPel+rEy8RWNAE5KoEbGM+19Ttpco6yll0d8qyAf6wtiju9YN5gBvrIfQDv5fejVL/p69gKnxUXq+rW9ewaagQk6BdVmHf1fyDHkJCtWcJ3e+xanlz3a+VV/2FB4vy0qo2aqoTV/XmBtQJh5gYNa+z6DaVJfEK87tzQOWrPQPK/RVRIU9S5jbltccoHpod4ECG+kTq3vpKYeENrFhldQtd2mFBbE7fKFqAvw8IHzU2ebybsRBAbT9DC6n5V4D3cu9ldRWjpcmbE+Z9Qnn+SJ5elLuGYYHgkXzrJZD08rVRYC0YcgDzD6ABytFTXY8n89RdAKXNw5YLUy8CnNrYVvueMsobjw0fWz4U8AE2/hv3RSI7cGpZKoHoJ4w3IVIxsY7qZZst1Dv6UCRi07QsYRXJu0PsYwPrw1U8m7qn4IsPeDvI1vAJP7C6sQ4RRazw6g7LggdPvQ+XD6xM2E4xgt1Qd+H2HRTSwWvvawTHyCDwoGzQdX7cc9jaRUDBpBhI7MLCCoAbAQ3TxmAtL91Rl6Zwv+i7pdycsv21ptoLjYqlpm7ep3wOtf+JW+1+BiuZYQcQfvQdtk/U6QUiG5Kg/7N3IK2GZVK3dnkmeXRKvTlFbvD8nk+UgSnUJr5HmLv6DDmSacCUmVX52lZlHfrKG3mM/A47rLeuqCP9jsLU00L3LiWOASW0hLURNqIbONYV2Mxm36Lfx58QI+ThAXS2NDUqdz1Suu5SXdeV2Tk2nCe7gBfYBtQH3Zkcgtbd+fErsDeLfYCUiws3thzAqzA3fiz38ihSb8AaPt8qTHR7P//GRBBsTuRf3JN7B+W+NyV4jADtfvbznQkAmFuZW4SnwoMRfH/5BJ9n1+AvAAP+Qj4UuPYOoicbd/7+M3jEftFRAeUrIUcQuaA7w/LQTQdmcwoiF+YC6sJUPGYmXjuUzV555UqNngWaraS+sVz9T5RJ2KXePsRqCDQiJ3TNkFPdGseZAkB8/g3A2qlRymxhx6RMli/skX4bR7OX3coUcm7y5lVgg+SRq0Xr+Rbsh6MoYhnoESe+181oH+8RG7l3QmXxhefYlgOdvl4ZoDAPsBznXu6t35aH7+F0IZ0CBW2HbbVur4+TWcKPPiMkR6ENNza4dk99yBh4BwVGcSt3ryt3NwqzV4H7gePg5jV5YUEZ7OfV1rl9Xps6uCTvXpa3NuXZHeiNsox+3Qx1kKM3eW6TFzri9iHt5fPBekSuV57+EcUjDx8DZ8aKIeLeeCK//NGt3kfSC1XJN94Cgr0YU8deAQrf6SncGJcXrsHSU3e3YMszIpr6eFC++qMZbg1uXz20tqJMvMFD4skUpB0u9O4Wem8I+CnTMzD3+ZU1tzK9iPKB+RHeX6/HXYO0qtfr9tm4T3/Gi6JMZmmVRsoeUSUeYMbzMCPdn9bU6/Ny74qoC2bQZyu8nINdDMYEvG6+b15ZR6zWJlIkuvMTM7BlKOvLUMn028KLbWhC1ONz+2oRiH5bqbM/Vg3RrihLuH8ZJm55E6UsKxO4kc7BXNYrA7fc5L0Y9wu38A/ozr++CyggL+zACmG7ueF8OhtPciweWhfyBzivH0zg5WP3672dcbn3RWH9QaFrPv+4z4zOPPvmsrzwCuWOV95QUVjMf62rPmKQQAL4CuOX849vwJlCwGWCPKDRCl39AApKHsAI1fDGJBloujE7pgzf1xLzc3N47gzBcQsf5LVnwOpx2OHSGZoqzD6VeyegA9TE8o3C5Bx8U1bhMIOKlOVZlH6+6VNmritD/cr1J/CRygDe/LRWI2+sFqb74Bk2VC/Keq4Nw064t31d7t0SDT1YUu5MyY9uwhFKUws96V3JDz+Dz0Ax7YzAmQzHE6yxwr03hQd3YDKg8a6nsNXClO1ekx+uopn8lT7guJRXT+WHN5XJNbQznDNhPJAdSIs8fLK3swuHIs2E0v0G4MdEN8iV22r5dwMXDkRNfvOZzWNTJrbcR3ytNvXRFs5h14380j3Ym37dnqUs8tiIuvVY6YdTaxdYK5LCcj7fU2lTBiblnRdA2iKPAe8oMnwL1M964cmWcuutvHMfDl46HZTZXWXons1rU368l7+2CicFAM3m17bvsSH11RbA2wac2Sdu+O7GXR4Q1FbouoFHF8MvFFmtrckveoma8dgAJkCpIiHP8BbID3e9B21CbfnHD+AsoiMf5b7QxuYEyqQJXcf6EFQDXb90XRdofkhEA+88eyKoS9+5gj23wjqTy+lJ1ZJwlw9l/kMYK+n5/4NpUnHrgOps6kv01X4ilJE01R5oKpSOkkMkvP+HapwXD30d/kGKZKvPShcyDr01Z6nKyVnnRUNHz56pZguvNF88S0EP49nq1kr4Ey7qjaZDwjpA6iOib+QCqeQCGMdXFYEM5jvcfa5T+YVSOJVF6wgfv2E0j0G7gLGx+xemn8Y6zi9WPqWbKxyG9onfuKCmDSrbiOt6AV584LAx3SUhXMrdw/9+A8Q4cAcdAnWfIUfn8VT0QrCMfgDTMWCKOdp9U6VBO+FQ5fvd2B/xhWojEdONvSfq9fvwDs0uKiu9Qve+4wKdnEwWAUS7qb0Ju8+p1FkpaSvMjMK+YdRVAeqFUXp4I2E79oVNnevO7yzBxsEuzdlYsUvxZPu5rC0eDX4MQ2Oz9ffiC1XI8rGtPRGKSK3QMykd/Dj/dhwvAHpfFSaW8svDwEGoL7aUB13q6n1s81EPXgowkQ5eEDFaHXdWJi/AL+yoRS6LnQjapgs9+9jWEUqck1AbAy8Ti3cBg2KKGSSkB1EM5INoAljWU1lu8zAhvlH/5MMupvnyyPLPnWdx4GcNo9zvrly7e+Y7azAYPHv48Ee4AzXZzdhJjkQbzW9GXPXVeWNeT6PQjindUgxaCdZXt4cqHdqGx5VetHeROVBuGXj02+360JGQ3y/uwvmkwJFLKCb3rchDG4XeYUA95fY9EkAh0TG7qi51qfPPNcREsRzf1A4ZVrjQ0Gk8ZDSlsFrriCF85zIntEa5SsxRpkbJdTKZMiUqq5QuR6GEVymMD5sOhDMRNEYs1mZg32BDnNSnw3hnbqVSxYwpcErZfliy4x8SvgAvlV6na5bJ3H9cy7HO0AU4a13w+EWSHbqnT9vpmoppxA1tMA24AnAlo4OoAsfc4LNve1tX97ZGWC6mDGs/c6b0nE3HoK0Sw4fT6RicY2fQ8IE/MsOH0tKhTmEb8q0gJuCbkYhwJdu+DWa+FSfkRdJQoDQ0QfkI0nM5zATDV6bu2k2uEkOdJ7FwGzPcdGPkRNT33vw+U3EaNj/HGcfpv8FG5jxTibHu4NdNKtJQLJfTs3Nzssy3TicHKfdQmmwLQMsumC8pwMbpikfwwXsGVcADUE0T/INX4NXYBSH3C4VHHotrxqZl38oucTeImlZte8sfMtlMsNTgxBwwsugDmwPcFJl1K3NkCVsnTEs8kZXSjuMpaDmU1NtAjXZmnXNSSrdIUfaKxjjVaHHJddF/04ntMBjuUqPRVNuJc+kg8yRBwTn5F65SC1ANJb7LptKhFqkaevYFUDgOOzTZ3BnGrOhWAsOVsfLGuJjv0D0sTyPURqMeyWumEULe+t9CI9SHpYaYvwyNMDRmU1a38muXSUdgb/2mOjm0t/EIr376rsGuiRzkkWoPnMVv9tZfyqMrKLXvu8rpCnl7UhkfMZMMlj00aSdFGqT6mKcxEU9KmnpStd9vedaSaoiyvq6OPAGuCVUr1rtg+wZeEC35Rx/h5TnpN8xcAQZYmfsR79XnVpS712D3V2eXYATALsqPB9UtvH7AVdG7WLi8SCwUbcK/dHX/5YvPbP4aL4p2gdvE4MH3p5l4eBHYY+Cb1K151EFg+xju3/eGeCGvzwtPP/cvNHiAJcIbp9N4W7G1ecZGHaAbHrwJgXIwBpun2mdTH9/Aq/BhDczd1iAsoVH8VtqKrNQBaQxUYOUoHiS0b7KjdmCJ2iuRIOEqyFwFC5cnwFvw4xCeFoA9wyiowLAWTKtCP28+uDuQkA4lP6BHVBA7NboCnRpXXi2STEZ+uyb3riCrzjAGtWZer1WqPdvq4AuGuL+5z1xv7AM6zUu+ey/AMT29w8dkVMrSxgQDBfz/XccUT8akdDL1AWPiJcuMKdpQW18T5htBuSaB+uTBqcK1oXpsmQFhYkEAoWcHg3jy4faRLgq9/rTGQXJvEdCyBBY6AcRZGhxAW6bl4312LPId31ikqvnxUbLxVBbvMZWTGdKEtELn8mhJ/eaMGsqPAta4VQYJzNl1GJYHF9vojtThvb3HbyPgsXbtJQsaLRcZVW9WaEWywOF8X/bXSmG9zuv11H/40ca5FPO5UcuPtlLLC9thG8WEK/SsKwN4DZ5fekJUktr3Ym9zk8WsQ/MrdW5eef4AT0Y4e24vIM2OF8cDizY6JjwHOPKMHAvXxzWfeHWWB54y1VvomkAq8OFNpe8mKYMCUiuTq0xqOETnH/AMysQbdeJF4cFIYfxyYbYLo/fCUAtd3dBjPAwN+mHI9Sy9gXMdT7Sx4b31QXnzijz7nAup3RT/z40eEzan8rvX5auvCUaoDLA7p9zcQM8vo4OFni4VFVr7PDY6PgFJChNdePHesyFf21L6h/E+fvS6AU46l3UgUIXro0gcWM3pz133bcDjKa8Hgcfjw9vclK/fgg6hn2aik4VlACSRcgYuSVNak3g1setG06J4pNJuY6sZxQznq5NtfB04xBcgC5m7cJ3Rtf26M2djDKyFwRVnWWF6Z3rwctjc+b2NeeRR2ZQSuAvPbpG0leBO+KvbM5iY6g8Fap0GVEIJQn2OBAykDk72C5gKCl24TKm0yw+vaEAuyp3LFWdvEhlMcJd0MQnbJQnCEnNuiJJG4aBZq81s5WMq/ZSXzmilnWbPgAeYGwKDNaBN4jDifKuSqay0v0yMLlhQ0efyK7V/Q+57Ji9fgTlVt6bzK92oMtA/Lo/9KI8/BZDSLoWrf/wp+vdmOEDLEk+MyWn1ySYs/WNfIKE5sKgMXVfmugov52DDgoUvL2/kX9wrJy3TXZr9LiKz30yOWhimcMAy0xRtIydzE1ojxk39g4gd6wZR8MNtkdBxeO9CkS2SFS3xLxIalR5eqCZrOLz+twiM2t9bYESmj5rH+EzQaLv6eSr7l3bonYTeOiThYIkHFIdENJKHMocPwx90fZQSsoNM7PzXySBzLtiMxi3HW9rgnVwHNqdisRPMZp5yNB5ifD4vsh+bD9maUcCFkWU89kZD7fsWxazN4ZY2uxMH7oXCxp7sVxryNndI6eZI61mtdaOAgcwJo0l0y5UJnrajxCiebInEqn/IRKVEvAONzmPoC/aC8QuUML6mQ53VLfFs67nwuYyU5paAdmE+2x5Pojssq2D0x6G5E1GWDH1LMvcnRTHo9SwBj27k+1cpfep8NkgT2oTTWQ1fT4Vacjn20hZKxlGngyZZvFUDKDKw46OspeNItbfag/v5X9kTMgFLQ0AhqY+21M1dtR/NE0RkgEQoa9FigvmEeZ9GifLYW39eXV0NTTvKmFw3Oex/tVeWSay042m/eV19toxGiiMrys0V3lsYDNFQcBIjvTXUX7ixhAYky1vUsrCTjvw/vrKK/MuurLgxNMFHmEQ/l3cvA+Ge3x2D3VgdeKN0dXPahGbTbswub07KQ73Ej6HVpAEp9O9OnIX3JN+l+pi/iHw/wmHACCjGB/I+9vcpcz8KbhAPXh3pORWJim/MWskG+GU7UoP8hVkTDr/463zK7XuaSI6sXJ9R3DZOpbmtpFY4uHBa6xvBBwgEwjXRN0HFsO24CvrxcYmPAMZcfSwGoa0jwRIa2qDxF270o/XYic++sgHA82vL1JC5Ws5Ka9WKDew032vw8l/75jmjQ0yencVpXNpQu98S3SNEZ+bhCnhxBNq9jQp6m/ehLLc9G1gkMSAS+FyAJyaFDNz6bsuPB/NLb+WlGTKO4hl/7l+woZCP6aSjH/f+LmWuH+YEaxJCP5ZIgj+dTPgQMsogbDgiaDGO9IfQhPTD6avWVLaK+ZCp6gyzi+IZG6Lj8gZprqJQklvbcFD+HjQWNpq5kIxURZiUbvw2IPOQ8nxB7pvd25kDsCuvFgvXBn6vppg5b1VaSqRC0XKyqFqg+0O6LCHqCUtki75hU9bZbnF7St0eR+Jve1PuewMrTBk0SJSchwK/aR7ggOfzgMsPJVzDjL+dX7Bas310GHyofM+y7bPCVv0o2Z0Wbk8Xtm4po2NMJsQ4Z51iabL/PNeLUiE0tXgq974yGaLbnU5LCRvtL79BxmYiLf+3Cp3EfcrIaxu58EBTxtfrwMCjfl3vK66IBxs7zKh8/w5u5h6b/PBmYfytkKH0H3CvqCvdKyxcNVj17zfgC1DBxX4NTJBGVGEEdZP9347ATDbUogTX7/fr4tsB239K4WPoZR/OpId7mzcK86+UyT6OZ7wwoZg8tkxYhgg5X4Rov3EQQNax7kzY8suTyHIzPXrqy+/RCBL9QPPvCy2Nj2jSorgWQWzksU2e21Sml5XpzfzlHf3Qez7EgWaoowhwSv8gZC4F3Pvd04Ub6mOl93QkNIIzz3I+uUETN0+5tplffexG/WNmX4TyR6ZgjIqTN57AKxp5cQMvMgRDt6a9eOoSRUTq+ajULtQJ5dvXSMioX/eN9aEVJEenPo/tz8dt6upd5faYbhjLu1wOoMJWmYFwb33CdvxPJ23KjefKxFugQUnymt+dRREE6xYOhJS4C703Co+uYn9J9fXttDyP41RW1uWHzITj/mU03n+9Bt+5wGZ+Qr4xBA3nr72CY1fenFBWZuXZVWX2JZANmsBUm6zfV7pQlszW/A8B7aOiuvj/DhFDZD8RAzl6ymQz//6v1U/44VQKwzIEPS72yAIziBcWCjQouNwf3qnI4KJ0URU+f5vqzAR5sSIBZys5Sc1IzNUe5vhDhH13oZdSrarKYEbCuJGNVi473sPrTxEHJJSsapizD76J8UPF6J/EJ/nqvPXCExD5BIEOZdtJls4lkK0klyWa3tIzWaiuwV8XgXq4pJ3qSEIRFpgOakh1JqVoE4tyNoe3Vurj+fzrbjvPARkSHZV2ZsX3861ee6Xwy9qK4qJcrga1cv8YPy9FHeisxCkcBPGf0h5howywGMtTiyLNbicbQvVhvllzg31z5krIVgUZtMielIZx9q5d/3VnTgNKW0ta84BST1duvFclflAEgjFcJaxhmF8kU09pLs06g0gC/2frZ7Ae4TtNAGAdoROrhuGTlIKPnVC/QPNKwEeJRyJt1BG+MuiAfNUYvgBjBjbq2A8pUL8xLGQTvLcDIQc/LC7QV84iD3P/T9GTXTOk3hsjoQhGWuL4xr9QyCWhMgYJTuJdD4RfOpwPiGNFBQSelYaS1TMiVqFd1eY4K69PIEPGInyzcM4X6gxdYCGHUbMvnvzB8Mwff5OeH3yUF1YLMxja7+fZce3b7bHC0+ss49jI/15tQJMCIADHqAFoNF2B495x+m85J1All85UOrnqHxZwCpiSZh7TwauEmklgKAqjhjtkZr70mMzwt6ocOrV5LWnX9vOdCf0KlHQK+TKxC11CdIVvqbK4b61cN3HuKalSmWrlKFVUtlgh8e8w11bH/daWPHCPDnr2GNCiMzf//fNsWyLISmo3wezFtHf+PcNR4u9ftQmcgG+WCOD6+xfJoMOQic/B9xcB5jjF319yO3O50x6X3X7GyYJqMB3Gk0EoKDIjWbn5CKZmJoBTlYNlypDDFTVlU+bmC9NjFtnSpmzywk154EVpNuud9z33z6LdF31/lUoN6xoayP5gjh/7AEiBOZWO9pNlfJJqgkHuPqz9JIv5wuBMTsQ0P6XOSkf0ZFnXpuEjtVHkUbS75Ki5JnNFaajICBFxYx4Le+rrLJzPAXwZ84UVp4srZttnoMjvo/NDlNs13SJ2Jw0oAqsEqHR15orS82P+9ShwFITfunoFx/Jw/B//zjzWyw9WlDnyWE+P1RhGd3JIeKwv/i7uaH74H7xgqAvX18OkF9nE1Hojv/MFg1AKQo+ucz8q9x4YVfLJxyv5bhOKrUt3gOdTXlyDtN/jsqDOX3JbAGebcvea8Z6gyD847I7q/IJd0CaoXoIasH1bxWWm3hSmVksKGIXi+bXbpEikbo0zw/sZq4VrFPcjcQjERDR04QQGRYgC1W1qy+60aIbbNby+wryLcHU4KJVfvS8vDzVpT9UUeDbAqQ9buVzjb7Rc4280IBDrhvE1oZbNcdGQgUS1Cw9tmJ2QmzBdy4uLhG9JxXf55VH4aLnJ38/JaXklNfL5zfVvDIypwDzUayL6Xqg1yQ+vsJug64uQAehBue8JkYREte9LEFI2nD126wR19L6WrzPfqjolz5WnDHY7OsMBk/8+u9jKDKLlzpI8cIf0F1BywrTO0GMdcwKID/e65Lv3YFOjmMAGyxxsW3DI7/acWewbs8iTZiaViMNJVhOrqfX5GstPptG7Z9R/JFQ6sVb2h0z5iOZRHfxRfTZoUKMSfL3ms1ZeesN91uaX7hnJes7LW3OPWjLOHfnv0XZgDURl/GT+3kgdqpfC0foySH19wQZU/972MFquM0JP7HV9RO4hsnEiT4MJYBxbrlQAc2hEpDHP76N4adiLGe1K3eJCVVPPmsQr0oiwMRbpk+1t9e6tw+lxAyYdamAQN2yIfPR9V+X1y0Jkax5Vk/6hSI2wSE0QbdQcGpeg+4xGv1KWZBByjlxU+8/5Jxs2IyOCjlr6brEeaVVaDVAnlhg6/cu3ypqoDxacNVaND9mUoZ786zWie/D+lVHEBot6XGsG6h7OgXsbxlXCGACjOWKJNVCkFdkKYGa1EJmRs0yNG1LSqWSzvVJEy+QaHt/FE4kLp0IdUjqpeeE3fEONnhMoyDif3SfZ4ayOtIayX0RR1yQqxYAd4r0xhAd8l84Q9BSLnj5DgZI+MrNGVBewZtoIS1WJWtEpeauRO6I3Ek1VeX3O6rSEGjFozf5uG+8yFwtm18HvYDcafD5vXdEi/vjoO8UznG2IZ6sxLnJ+9zqgh93AONi0dMnaxXDgIHciurLoyCIybv2Plcu98tgICfbzSyvyziTdnuM5t9Kt9r3Gu4CbK3SuayZEcu8C7pHrI6Tmqz7tVu+u5gd61J6NUooe6LDM/+clLMk2g4SlDDsdM+fRWFoEEbG032cqHFVN30eBtc5UfO/GV3zhIo1k2+HDybaPhF0mW8GxjmCsrUmP0N2GtpJejxNj1LWFzhcn+ijR6/GwsHPtkWyQwruFzjs8Li3SG3rXZC+Ma3HEOirgi1vL6WV1s8BPNIV/SScylmp0f5Ky36TSwD/FsywPRkriwLM3vSMjjNXJZBtU/7kgtcHCUmKM7/Afw0GmYMM+8zXsdeqB0EXJYx0hKHvOIv4A4l1VqCPEL3M6klWZ9rNCm5ipxOspsVBEpJg0475qj/wxFDEHKKFvp5NtZ3DDStpNFZ1LJ0RF0CtzGywMA47MoLWMMuOAx+ax1eCx3xmPZlsD7JEf97UenRRMh6LxcxkUduie0Fvj0aiU5DmMhCJXHYicS2dg4bcD2PBavT2ViePcBNJSIoSxkMy8q+QJM92CT+NtLba0FJPSaSndDhVGLgQ/TqaqxCfofjpiOU7zIFF2D8sB5gO2eiiVSuIX9AyQBJaMwPlNPHkiCqdP6TdHtjWecWqgIuCg8xfbR/E2jAYfSmYFnIo/o+94KoDR300pcDZbV0UHN8yG4ZvY8k0fObSLa04xtwpVMYytiBNkkabB3w9N15lah6WRzMAG1BbIwPEIyF5d79Q/VqXScewclqv/pFFcObDojsZaEMYwRal08GO2e4SDDIp4zB7Lwt4UPpeVHN/b+Vx9j7a/39vhh29o39tz+FJ8gci2kiCrCDYbKZn9KhWV8JiOhYV1BNuskrAfhaszrfEYhqZi+TNlGnZBRraYqUmRG9AqeR5rbndebLcsTIsMKkiedzaWzWLZxKVLQu5LtSNeVXNQBr+343x+D2fqx0eN7vnp/DK6uCkSPtbyIAsmLZ1aQK6QxbKs9dfU+2osVnTxgW26VCoTy0T482C7YBE/gfuK14Dsng+PpMJjJJAsW1yGajZF5cj3MNO0mF6A/LGOSrsbfmBRFl0OmuBZsjfxte0vAq6v1hvxeopg6LPYFQ0cdk1JKBnDxsH3XXslHJeV9k+MjSHrFUpXtWArABlHgycqtbiAgazx+WtdMNAjoZDPqet5GYGhDQjY31QC8LMxIcVwS/+kMcuijnLS0cPb95rHmW4Jhxw+v9/lq0FX2B5XtZ8aKr2LK9NS3Qe3VPeeLdW/d0tePzqgduEmp7dUghP6qqg3moM1RI6YVO2ElyggZI4GYUab7NZYyeP1oLcl5gDs6bi6+Uieu6ps3dPE6qyOeqgiv3bbmGttCYUc8KEq1oEiDHRLQZnreOZ6j03pv7W3dYvnrS/NWsuz1nlshZkx9OlPWetMWVmWWo8N7WaAW6QstcYsTqcusS/2b2W+aEp0/HtQD+6qPu8H2j6X8zpdzXiFSqJ2LrrUs5nknHjNilJMXULpam7PJi21VRh1T9dX7FGcJFZmiocPnxekLvIxdI5AQ67mtNT+eZk7AHJdWBq11pSMxDFW8lmZSgpvp99VCSWzSjoiVsMsiVIrhB8kZxB3zpHWDEZjjEeYbfILOLECdtTOvraZH+qVN8fsrtTZAE7Q0aDfFQ3YaXJ+7l9AL9jMgR8W5WwRFkYPnpvPyam5oTAso6LSPo9W/J/z169T4a3be+s3ydO5oXBtSeFaY+HRFer2dpd686oyOC4DV8oKG8W6sOawEmWoW5nrR5/d8sMrRnGwob6hMVZffm0Rvstri8r4Lav6fFgfalhPvdFq9UGtpfUNsPqUl4+Zn43lvfUtY32ZVJtUJjQrV/RoT2cR/Vj/gRseGSL5J/kVJcNiQ3M3ODiWmVemySF5doeaY4uJ7T0MnnSVUEkifoQIfIcXY8c3aFY27xfuz6nzC/LaC6oJl5YA6OACB+jezjDnnPUaxvqpL6NDeEGwdFe+sks14PLBiT18mC0CgSC0NqC2Wg86WGdIjmD1GFDthkA17r6cOfJmtbrJqXiOfFfnyB86vzTHZcIgCLsVOjRha0LzR04FK+16tE1YGV/Gs0G2Qkp2iJA2SaHq1Fl9Z9DLisB6RZRMSzoebcQ/VUAntaOFFF7TnWtLZoCiaJdCWYfP5Y2lnZqvNEY6sT6YpEGhd8eNqhHk3r4kXAn1B7s4jqnJzrkz1JGpqfGFvRGmI2M4J/WcPq+3wRPBnIBDUQ/5k0gBfRbPXtCzeSGDp9rv47o2jF4LCd21UHVSu7+m7O++wYbj0XTJXEawVG8ULGlyLGwuWuqx0CqkIJvP9Lm2Epnl+W+Dv798kuQFaS4PhWZT6YxBIIqtwoKBv6WCTN7Hg0oy0++UZFJlTqdh5CysJzZfLPTknXHyQPPpE62hZIsU5SGBtdCw6bhRyKMV4wunyuvHMcQ/LU7Ajxg2loDeFtTST0MC69VH8BkNmtqgT81oYOlEDiGePCcRNNt0vSPM1CZlKDA09epkJog5hBzsl64xR1MAHT5MbeXI6ZF4GV2TH97MwdnE3iavolByuwfOjxxeGb/oylGMKecvXddP/+375PfpMxdrXN5azyV3C+qnnGnExiykd22wlNuC6TaDwlO6DT0IEuzfcTxIcDak29AC/6LITE7HsgHNh6t+nSzEtaikiWbzDvffTv/NU9VwpuL7aKW8sep22TUWW6jXCaGhFEi3XcIJEpPLbHwvoZtSxAveOD8YfR4Nb7QxkHgbUhgeiWqcViia0VHUxbA5w8YCrJ+Ol9B0sWgdkj4PmnvSVNR8/f+ccJ10efi+I9VFG8L1/9uE60zrRd65odx7QCj+6/asPLdIuvboGGH9snx9QLk7Sm4T0Nc7adZPvJF3JjFGGCvlpoXhpoXhpkXgNq4P8k1s3lHbAfwYw5pZibOXA25cbGNMtkea27mgNsNcw128hD9QYQletP9ZupAJmryJYnuCAO5Iajbtmaz2GInqn0PptPbckfyOQdeeDMX9YTt++CaezGgjodr2635HsjmaaNHN3anhA5TKZDGiuFaO9/IABSGnwbqeBrRfMUhBo4ioXlCMvoyM/a882ShedzZZZ3IAthIMGwUMy9bKUvepFPNAnWYEEOb1J5JZMwJQixrRRsdE7ItkLGXylPAVdPBkjDwkuHiG4yU5wiIL1dNei80ZM4krhdrvpGyTsR/lMul8JlWZ9IdOYUxyB+8DkAD0UJ1NZUOJP8YTUsbZVPotUFPjQeUO1qUKn1PUFjbVdlyr7rhVfcaPgdpaf2mFoUTim3iE6jQTB1YDxPGZ7yoMKUJQm8v56uuAm6eRV/I+i4lCxxXobOBd8NAHVWZ4DsaUrN6XtyfllRfq1lM0qHowcoxpifDq2s4lsnGmnFVJY0Z3PKNDbrvWM2A67zJ3sw9GjhtKHn930bAoik4O3j2rDjt2Sl57SZ10QPnSzmHNTtENdGsw1yUP3M3v7BjrLw8ILGXRwvFyTRwrakKHpDEBjb3nnlKlcHjsbfUqg/0Y2Gz2bWH2Ta2nlqlXwz4s1jVescVhPYcSfwIGCfUIHH8HOsYVC0X+zC84AdWCB8SxpjIJeKGHl6Clt2V4frhi5rULn0+1Sm0SO1tIZVlTWIbf/RzjoylSEDpdwkAm2/iIYpFgrA3v6dg1HbthxfEePox/P+LeI+EtAs8MEJxMIeoas/8d72PL+MH/O3pFqfIWFeJv5KflEl3rfpTQdV6c+5BCZd1E1wo30eQdGt1EM9M79dmgunXLSATsa6JSZH2L7DCyr8Zwy7XGcMtVFyjgcrGGGjJ7CaF7sx/4XdnWYCx7OhaBVyGYemh3heCJ67zaL2mucr6pRU855fZw6y0OU9ilLG1lkWNBVlGTL1B0pYsnDy6+oltd8RnreEeSvo2iDDVy/B2thMs0E35HO+FyDR2D5emthF/4dxxOzGNBSy4e90nMezToZ4a5EcAidLJI32pNxroN4Uit5GOqsI1mQfvHR/97Cr1CQSFdh6rxN7qDbwklqjriUif/jK/JNqv7eEwxXMjHIs4yPuP9ZqGLLpQRsEDVwwiMTlwAeKT6aC3DW0gxWPZh6wBSkwv4Q9ZCC6FtdC6TRb0z4IsYFWxQaXvv4Og+qdbvj5Qsr9I1G42nJbbIAiTY0pYuk2RRP0xrsf0srMXfaLJW5u7RKnx7kd9nnzfUWDxdpVKz0jtSX11N1F9bhqeL1kmRWKzkqg9lPFXaRymRiLdn4pnGzlboeBUbUCCZ4v7dNO1zAM87LOeO1Df4Q1FNpVzIOZDDOd1+9oxTs3n0mY0eSy/NSnwg1AgfCJlWqPQsXc5+2KoCfq2qHVhv/hlf9VXFBliydLwlS6e+WniAmBjWlsBv6FBUSvwO/THbWoTqa+E/Xbk5XBuubTQbZb/DDtCkWNy4n3fzD1WVD9dHImX0P2/csalvu9WtAbn3lfpqizk6QoVP0i7QvH7uDJNrpb3NTbX/iUH702HK2fQ7SsCp3hJAvZ/IQ90azy9fpTuKX7q6SakPFeJnRvfeDmsahhjhsm+MA4LpxTE/5bq6vP1fZ8ZQGntHM2PotRndGu9t35UXrhWuDamLg+p9DHEOFDxFU7XRjcGXcaDa3V6PUTsXLyZ0oyKjbi4pqoVa8AgX4maUHrLAU9yNJTciocichm8ld490swS4IY93sxtI4wfzPaSQw0oJsnG1F7ZGlFsjys3n+afjdpc9P9OF4fTG36j90/BaYAHP9zYG1bc78ArPhelFZWlQHl7DzA961Ccb8Jq/MmA/o9X8J2BNRQsllHhak/zx4WvEc5oiSGEoI+H+4NtQ5/v6Pyi6dqVwWXysWhBDCkiJ11ZzD+S7PTCUvfVrytRofmlpb3sGxlS4h0qlFENUeb2mLtzBcO/3JnDQrx8qsxTScgUvzJZ2EU7XrquPH6LPj9V1NEBhOXlxQPv1qwg85j2DB/ube0AFeZjS5xPozxqvch8LQHYyMHZaArFTByJBSQNiZxEQI63EuTO1ZxSLO8u7CGbuUw3efwHf+BzxuoAMFZAceqJu3lfWV/MYThmHVthazk8D6DbhVe1eUS//qHa/VW8+Q+Dc2lVuLqv9G8CQitFhXZ/jfZ+otGSMEX2MbBDaECP6ED8oIEVD+AjwFmbVrBqPxAz0PmgfkTyR8uZ5Q0M2datPftFFAQ0xwurmLrq37btVGH9LQfFq/Dy2eJFTbl+9tpkcYN+N1kXqpbCVlR4ZTEwuo2EWOoyZnUXvNTNTyuQ02hywRY2BpFcfoq+42VW5f1c4j1l7qbzpz7955c7v7uTXn5L5tJg97Yhy1/KrxKKUJjsdaOIrIRZedpC1d8BOAPD5K20kCHdri1IeXYY20XMYA5ze3aVBXFIbk3CAMJEG2afgGEktAvu4tzmBFYkFiNFnu6fQLIzFAzQMbuJNYfYqHxVtXfqg/GJQpgQxJv7RckjGTdVt3FLdxg3VbdxO3cbNtGhcwqgO547FglW27uElOrsvg2Mp/7gH/byzLUx+BWfVjD7C/NgOnK58hJ2m8dWL8XWWjq6z7NjoPp96QFuuvLWJrpBYP+ThV+TJiHqzt7OLFgCAcL3rYlBFt8Dvcrv/L7DkGr9pI5+I6vZNeWNVHn1JN3b5nVX0nr+Lppu6SrzPZTIfwQOYBeDSj3jjCf++psJAKflqa0qVROs/XC9zX7dpCAed1Ps0k02nki1lQaybDTbUhwh+KzbjPa28M4lgM9xUEQjNN4MGsFGDH8pIsCv6qlDmrCXvX1fC+2OPhzeFp212sfZ/2Xvz7iaubFH8/3wKhf4FSbGxJXnAmAhfIOkkfTM9IN3vPZrL0lCy1ciSW5INJMpv2YBHPGKDjW0wBhsbCLYB40EeWCv3mxBXlfRX34/w9j771FySB8jt3LW6by5WnTp1hn3O2WfPm8at4w/4QqJC88ArecCgfO/gZjt8zSEObWFehedj0vQjDHS1Oi/2TefetMlzGxT9CqnUmfFcWw/mmx17ubP2EmriJaMlRVpcz28NUhHmYMAkGYubAKu9x+6r2i3DYOW+A/XZBJaMtBxJNAnxAuCPeEKRozUa3CKmEL8FLHYrAr4gHPE/VB2r9HqDbgWuuE82W83Q1cH1fcTUgwml4oGmAhOqCgVqqkNa1LrIUSajApZx2yE/g/vilfjmmdw+x3LX4/K+pyEJV5oYEGaU/QCboTPLvfsZKBxlf0sl4sUi8PEomYFkqGEvQTKDNYFATY2JbKlkjtZwP/d20/wcQA9xL+TxEcw7/OYejmeyFdFNjQMGhmkE0Jyxbyd7K/e4Q564QxmqxPUVaWRR6m1zVMKknooTWXFhXJrbQmc2ttWl0TmaVMwBJIUybzwX6jEpFwd6dzaGxYEeTLTVOSB2rIoznQQca2y795FDtdo2IPW7XQQ2Mv5KJuO3ntY93gs8MAVumTubSKF8891pB4AImU+mg4BFOVVyEhYCk4h9fvIrh7wwLQ92qNfAQfKXvlPQz5a4OYql+QI5dALGKU13cOdmNDHYJUzsO0TvRAOD3QckzW4CQ0pwzXXdFweWlAij6d9wcKHwHmAlLoxJd9bFiW0x28MHxcwkfrNRBZLJPQCs53VuGxj9Prm7U3FSRyuM32xUzdEjzEPLeEmZB2Y8+IIvKOiDNQuVxwjHDw86pP5bcncXBhvYfCKNbL+X8MjJ4JGkwFKb7Wl4HC8ZRexseH1AAfahVPLaz9LrBXnweuEsInuLyhqMhGsEwRyVtWDCJLF/Sh6Zyrdey7f3IWPjq60wI53qSs9/jh6rqHaUXRaCTRRgGhki60lylDgwu8zivfxIW+7GGj4C4zixLbctygsvHG9HW8vf3llxiF2dUIjOzWtr8sg8VIZbRBeHFfX5He3y1gJxWu/bMsPpAHgz7IrJzEY2gIhV5/rNyS8dlWVVMHL8VfXL6knt5ykWlKP9BZNRKnYjGK5j8wFejX23MUZFxdvW4SoqggvzpqPSewyfMGDQ3UVp/qm43u7Aci+rJL5sQwPMbAewdMiK3l1kLyvwXf7ZmLTWnu/sg5HlujoAYhTlHu/OdgQa82CBmYQSjY3RNMb4hxKWLIBi4bNI+2zISMs6YO5YXWxfhbPMpk+zdjA3TeRB2/soqIT8JPuPzTa+0JrweP+3y57iTuvd/CxKrhqvx1tjp8IKVlZVCSZtl3Ld6jRDtpp/9abNA2QXZmgLYOwfJaLt+fOKkRw6EkypG4C5xOMbdJKfnFf3iFJeWcW+6Kc3sI/Yi2QgHqbylw5Mds66w1yfk1n0qDeGc21656zg6IeNk9e5ZRMsnCWppvOeCwV0vVZ+j25sxS6OffsesoJDO+jlWCAXuL5HAlzdO8AhKbAgwXubrlmwWeMJV2pSybCH7Zi3HRsOaXlU7u61RCo+8CgbI+ZEBLvz4SM3AIuuYrD4mXFEsMyCSRsS2rkx28F3gR60kKJECQeCoOIgbw3814v5EwDJEPpHoy0aLIuHaoIqO8ycCwJAYa6oQ7u4StREgjXhatK9qQZ35qC5BWjlIhq+Yx6YtDeSLErrW9PAkYJ29wxwgJABL7vEx9fkuaFc/wu5e91dqL3mZGwPKeVgW3R3yhPL+eFtR0M63ZSqLS8vKyvTUsRdWyfOT+y6izfN3RlMCndij6IKnO/ufNE78Rc41VSgRSjO7FmJKuDraWJ0wREI3gfZh4YzxeL2F9rzTPeISc6ggW+BqAXS+c62A7M5vl4lSgcNC7uXkZS+s4ZJPuBAO34jysfQ4Xsi2TEZFpoV7VWk5AuZromgz+Oh7Cr93UAbIdnIiCK4LMUNU9aXXe93FQGgyL7zKRCXO+vdDtWCR4sXttVnRgqa3dEH5jUraHlUbQout7slkt25xr31991PdW4bqL9ZjPk12Ef7BG1VmekqnOd8a7fU3Uc2rER6M6HNK5ZW3AErD4eiUOZHGMD/Kp7zsXJvOR8rdhNiKt7kQGahhWipkzKuM2KpgQUqmvzH2oC4dg+9P7GQyKfBbvKpZEWNrOhxJ2p7eZFA5Nob+SUwHK9ZUYqKetDbdPkmKwoR7YZqr6mpcsxysN3DXrSwuk/vUwpwVhRlRSOzlByZqDw2vjswPgy3+uymhYKLvDsFx+3zrNZ6kQL0WyEDHz3e+SM04fdH3hMVFylKxRWQYuJM8G4lqxizvbS2C0v1gzZruYyR5niy6feR+MIczJalgRm+ZbBcYTExCwSIPWA+jCsFc2EA4/YqP/rcPiWGrhvb+Wr5MVi8Xi1HSJGcGpFEIr03OzmsecRGykVjh4vNATebQ1xfwTk49JNQV9FlGpcuQrJii4DGoB9oGULTAZYgNNWQaFLzg6bCQZs0GqUXU8y2Al+zlBrHtVaEc4CLhDQmkDt8mOoZQuxcbICbs8HP30SiGL3LzsAD8wIgW2RuFE0p0E+QNeP+kQ0hJcS+DPupqAwITCRqcLAs6QLWcB//ydKQH+1HmHk7vUqx6J6XYc2tA2fVtK4ymQ95hcIOmFH0ztc+QU9M/VjZ5+hFCcPVbHKTAJk9jKfOtSv4rN1nMmqn7lpdYtfG+uS3TWmWLQVhdhqYwiimgOUrXa+8/BwRytnmpqYYi5eJb5Xkrw24wfz7Fl9YMx7bELzsQuTTNbLyV5RNmvb4z37x7XcXz/2f7z47a4KJ3hufwSR1pQxPHgeJ9h2ARfXQTxdYBLZAyl+1uWhYH919j1cSE/OGgH9E/aGC+Om0Y5/AHIbUWG/Uh829hK78NYZ7iceFB/yf9hhSv1xREm0wkwl45GlaDPnsDBan+6BW1XtQBy7tjCjGGtaZqqoFnHFcuFxIWF5gniZ2JYLBzFU15NGIL8xi5dy/7ZAnxsTsKOpJUW7YJc8BYbK+pJ+6etupO5oFYXfqEJtpbmwPKDswnoYzrVSDSucAYEDrpRqjaSC4LsZ/ML7+v4k4vm6MhvHlt5fj/g8/1L2GAij+uj6p/wYesUUhFsFv2GHUv2YFmEyXnVckQtRfbOV1cV3i6abC58WKQ3BuBc9K/Ic4tfV/v/1mL239oG+LfaNmZbiI6ojTCbxWECR12HZZsPlqrYv9wqht6FbI+xUunwrE/YzIQawFD3GgTpDOYQMuxVkqB4D9jlMuj7VxqbUNCHXp7mL+4Q0Wd76brVAcayD9weuHkoFImuV4+kDZDrzXg5lbvEvCQ6vlb5UW9Ro2N8tZvEQhr3EKpHzOTY+Kvdn8xIo4soDKgIVxsWtF3hjIDc6i2dc9HhBcnB0VH73aQ2BnkxqEJWiwJKczDvOoqgdR86ejkL1jUu6ek+f782MvoV/MxcYikqNxzuo8mokBa7UwKnWviwMYZlvc2mCZhbNiF2o6SUPO7MvwKKMefH2JROltzJwOmVJ58iYAA13V50YwqBUz7C6X+nulqcmdjUfywrT2hbwxBMBhnOxKOctzN0kD2tnq39lYlSfg2wlutNKblbvXd7JzuaXrueU50tT07mzMigM90BK1AVQrNAFskjjcBuCXugaBpt1Z65Hur9AHbQcWknkjSVVGVmWRkVUbGMg92mFibF87/pG2k3RzQu7uBWaYU7XEU9OFgD4rhxjzgYcg1cDkcDacL0NQSHIhfmJnUQkl4WCRJDCVEzd8HM4ydy6bmJmA7a/gBPA+UIMrXDGH/wx57LQZVccqj/lUSVakSgiGPTaePOaAiBZLArPw7h0hjIkG7l1HlfTmgNVy1paC2rubDdzJHxIi3cvFi9j1kCn2ot5z00JhwMGDxQIuRHrOsMnjOzsbY0jU6HA1SwTxy6o4NA+1Ea3yV5SATX/77oNo2vOU4OrY34wmlqX+WUAl0p3nZFfKLyBlGu19NBMr3XAANbLttiBXOG+ZA+VMN5+I7c8BE8obHYD36OJC4oVlqacEKXSDSWOb4swk3Wm7msLt28XGFsOU6OgHA1GeblI5RyHmd+EdrBIR5hxIGrHLSD+29s4S9okOA5gDAPMlrCoYxcouahWOps75h3BlIFJxlEWtCvgi3rBN1Cpe0+fDEJ0sapXPE/EElLhUBwurLxwNkb5Eo0mIIilqL28TnIoM7pmViEKiUF65qazY2SEtTlA6El1kbKhGK4gBsmESHxlNmj8oJlYqquM1pIs27A6MTknbFa7KXPdLNV8Tw/0NicQl9z4z4RY5LD7lsDDb8VUgMKSF1/99R4DIXsMR+CFuOAKAQzTat/gRwLyGeATYJ7sfgcp/whGwJuSyZjLStjsR1SzIrjXFl7qpCas6WHX1emBmvgwX0wsFDzODi4WH0us29PCGF40s49D+d/U7E1tH3yexVVHmyLW2SffeOModRLEC7ZW//UaJyivEhFBaT2o11idtiaTfhhyylTBwwZFx9zfqpPOJJha6w0ARNnJRBrvKkcX1+7EIbnSaoxDm1/oJpX6cLSG1ZZWD01fvly6rLHNgmNO5m4RugfgHUl9lUcSBRcA4mrOTdW3qY+F/6tqYAI9RNzBNt3T7EbBUaHBW9RHxJEB2j1/bWetDBohPr1sDdQlJEIzrW7/L+tYrciZaYZJT+P1UXHCV68tiwdje11m32nugHG1MWRHjhpKA6gWuEpWfb4uzQ1LvNWR2FDmROLhIrpqUJE0VUFD+J8ZoM3dgjPP6fBY/A36pt3NnY8ZWtMSCt6tXgzGdNImTSjWZKjwXFHCQ+JGkmKUXDWme+TsEtvJGE2vQOy7442VQB7G0rufLl74MM3kvtPEXQYAnU+Y5+OcvXiVYW8tZQcDE22osx5YoPMG/n7h0YylhrapBteB1SYmbf+uivx9XeEvsPgk1BJKnE2HhJIZpjbrdhz1XIvA/RXiNAb2+xdORIjnUn7/87uK3Zz797MxZi5NmQt26ibI49Kg6aRoAqjls8glGm6B9jCeldaXGENSV1Zq6d5+neX1k9yUXgOkGyyX7iiwMrjsShdH6wGPpxeameipT1hHOlbfOW+2pdemLfHUVlZ5ajzL+YKD+NNKJKRvnZDjx4kQPc0umn5RExgQ3XQBEHgNTfrmdH17L5J+PiIubGXHgZW5xNCNOPsq3jWbkx23im16MdJnJ9S1KS8sZcbBL7L6Wyc09Em/dysgzm9JkXyb/5Of88INM/n5fRuy7Lr64lpG3e6T+W5lcz4tc7woPzMu9zaNpSnmISEEJWuH16SVzdFzel2Tu3aOLVO+m7agyUQ/2Rhde3+6CQXYXW3K9606SFtvDUci2wxDA0ls41IlRZy2oSQz0N1hNoFqoqNHlFKupCekHWQAfOdXTzzPMMwdjlmWe5CRwYzCUy/LNM0GRnc1ZATju5rwWrqpE2yZx4JH8cMihz1zPB2WXvR5otaoyT1G7t+LSUzvGgtms8zXkyBm7wrR0yFhpb3bjpfbO7lQWY3eQzGXBadhON2jlDN0Z3AkZw2CzN4jn2IWeObQPhjj/8MbO5hJwELnBWWlkpRg/XVzIXiVUBwV1m8JEUim65ovJdv45c8ZsxMtzRMG5aLyhRH3qO5b7w31gEAAAaliatyNam79XEKAGT57vL8/defoO8w2o82UHivGe7GQFrrC/lwP1gnufIKj0BuywIu8izpOL/qEyVFNVdQyZ65pAZVVlFbHh7wqfYE24hu1i9VhQhtriMCqGGs3jJrEPjpsyXHK5mKmaNXcqvbQBpgLSYjCtAPYpuNdtVakDW/UuGpICyUuL5MfEu6xA1tUZew4e+QjmkqqJwQAYjfUMrRvFtVZOEu6efzKnbydzK8L786jqfsbno9SLbs9GVF4DK28muaGc6G1deJTdpAaNqXcVFuxHwEniTFrK3GIfiwxgXMcmIXnJbET3P387j487SO4hrT3Itw3vrPX/2srVtCQV+bW1j+nTu6XsIN1Iv7XuoWrfvvkaTZlKhtBwA+3bWFRrZ0HDG5YYkNU5ZJMozUYA+l9Tc1lHIQmLwbzmXUdej8KAXUbO6ux55INPHbSmpOOGkVf+JiMPIT21y8hZnT2OHJ3DuDZ+vlXezJI2Hob/n6PesqM+KftwZ2P1Pc8AeOhdZwB19joDlqrGYTUYgEl4OIVnXAQtbXLBrYGpLuxBj6GcC9wv/2xp5fuQM9KsGRC+IbvR9yVwVOyhC28Jl3MvdFko4uN0kiqQ0UKukvBFHFgkIxHaDpQeXKutCD6qCkZF49yvtivZCBWIXXEXVikpGDoaZwY9LCunRR7A04uibxoa5Hkcnr2qngh0bDSYQwCAd4UF8kWuG2nJykB1xdEaO1WU/Ze+Yz6vR6CcQt4an4d9qZL1ER/zUzJEPb2iExzpo50alh2zvg8MyjNZAL08Mi+uzor3enayL2E98iMb+dYH5fK1TaBfy6U7d+XBDpT8DreJg/0Y4WRgUbX0kYY6cB2Z4Yw0NckiILSZInjqLOz/59MKA6sMlQHGur+CzkAbq/LzO/LtWZWvavpLIBkvkLWJ+AhDx/FEsjEQg6Zdb8cfYNM8pgsTzuys9eVWXv1jsxf9txme39kcl/q7SSkIkHabcj+9P+FIhV7z+92ZL0+bVb9N+mjF+75t4GYJCV8i1dxEGrEClsFYDQ+1YiiRjqZjKl5sKktHm+xshVFb7LO9irCl+K6ho/fKnFtylmrEclOSD27vtHKNt9K4/xVPLy5l3M8BOLq7e9X+w9RYdG9Ba9JOdPdhgr1JRicOzTP7xodorsBsMsW+28zgiMGJ9A1loRgGf1JYRPsstZxFsZxZjCkym2//2VECFwhvrymg05+zg6R7CVu9xPl2rP0gokyhOhwKefSXg0dbdN4+26HI/L9tHXEUTXRk/C4MD7ZS3gNGsMHjA00fYZvmkI2roZ5YsRqdH7OJ6mz1SGUi+f+amrnnkLrfSP2zjnLHTnZmZ2OMr72y5BbC7n1xTYfeVTOKes4j4cBVCw6BM+WotDeM/K+pkRGHuNmaH0VR7M7aOHPl6p8Vt9vljinY7Wg/u7AA6HrfNHmBUSaFVBrIlL0PskiMNW8NBVnzeSoqKitL/+Ct9Pl8gtu01lXBmmDQoxoQVAqCEmXmMWejctOzcA3CihNzohoJv5cJp4R02sY54p3mWwGExFGYb7Wv2nvMMt9IoKZa0AwmIkfDYXIAX3KQyB3WGQNnLz9GE1Amc3TsTxRo4tFcHxp0QK53AVew+WqiOb2/PUyhS8nuSBrN5oezpHvioc5JKVvMHhQd7xRF7bsNHxqB1RL2M/63P3fg8KXuJ+JGVuzrxKCnna90FHispYTprZjfD86Ij9RikMsSxu0dyUZTgWAMbuU9DBXTsvDkn2VHSXA6hAGJctvbjgocmDQ6mutaEgf7xOyobjzuD6xGXqqzzhnMt0y25oASE8m0vc8mvIMLuikpnNBbp9MX7JrBVzbfwaKk9m54bRcQMoquooAnbvLonuRlLk13vGuygpQQD6MwYZo3LK6viAND+da2d20Y3UaPwDruORBDjeJsJY1fw5gXg10wFls7aZ7CANcu1fBl3G+3VGlAFcxgFv7qotJfFK6kk4FzrJC7HZZwG4ASvg80j9ffzGkZnW4ovCNzkSCXGkZYMTEx+trohGo7a8+l+w9/r97LuAK/F5dlHIveS/kDnZuy2Us5jchRdVNuvIQWS2itFLt6Dt98HUheEtLcV1mInUn7oU5ZMnE5tZuPGu8leVaIkdMs/07zeUsnTweatIS1Xk+pGoO5CtNns0SVX8bTyoCxeqnXA21VedyKWQ4QL98lExFdM6U6q23q42MaehmQGV8zGrUcbbjd6jDOwLC0eRk4UUBoeiPkZFpxCGYNMo9VMjNLxPzwsiGR1in3sDq8CNepWr5aNe2SrQVzOqn6q7Ke9ma+f9Q2xk9RqxOddbLXG7RYJ+/X7vm35AYV82hjcFKrjTQCOyUE6pxvx4cdTpYX/SlmM8ALCl7RgVACUdvly8I1VCyzjVwgoCDperuD+ggLsXRAJcmgA6WsxPmRSr2pHgRJ3a5jFboPwhtaRQJkYJtbXZSzb1RFGnTWFKCA5WjmgtHb7j7Rv01GU+/oM8ADxaCJT/+GPH9TXJgElKTvA4g7xqHeH3Hk3oxAFannodR9U18FdlLMXczWnA5VmnyHD3SrvY9Y3gFvlSf4jrG8rR6nFYp1UhcXYuysXUc5Btx0q2gmK7W20X5DhffQvDQ5pSlKAUVdxgXkJl1Yu7cbeWEWYi0/9vJs+Vd7cEBl1KPxBFn8T9kQH2FgS85us2TDsKXEwSEeV1MblNAC5/bclbSSvoDFnVGkjbc75Nu94qMlaXICYxeynATwTTD6wxkUlyj5CNSiE/4qz26Z6RE2rN38s7Hc025oN7eKptd07vIP74kzdxwl1brzZrjWtTBKhPwPkIxAHye/SMR24PCkm1MYfHry59zKFI0ytzAtdt1SgMGlenifxHkaMgyV1HMbKdvJn1HWREBjd5li+RE8wY5YfjoLE6bQt9xYpbM193pczj52WERoKvhQZMUvTq29/UV/31PITEuQtYJmhRaTPmZsDyNzwf+7tZiXBr/ZOLMsPKSE7YHbM4TB1W1CU6kqLwWIhxxAZvgPeT3wI3DFfwgJDpP27phmtlHrMUizqvfsQGql4xi9daReFzDY6lPpqFFwxCS3jKd9Iw4uIsplVvJkH2+j1DSwb//i3v4Z3BuzZBB7HuDkiImzSCnV3GqGnJK/VXCoLof+kpEWBxCh664a6d6b3ytflf6dRoVK7y0qlJndCjfH6wVMr865inD9t8G/+T/9/pvPP/v2m4vfnfns7Gfnzu6NtQrX8xggpq81Bitc/5dLu3mgVHp9R7zeI5dVR5SGQOrTRHMQU9DbJGEbBr7cffiw+rtg4KZycWgr92ZQHOjNP13iXghX0PEAOuUpkpXuvhOSIZvOpJ7W3PUt6ox+F+4MPSh6JqQbU/LUbEYaHxW3Xkhbk7C5M/KDZXljSxxtl/ofFhlGuP5UIt6c8rsU2H6FpFCdFx1AStTCs6FEs1qoDL3O62PP5dLa2s72g4zYlRUXlL7QI6Std2dtnMGbPlXCI3n9GEz30/ozsNVdtBNgfUu9pWzhgOEO+Oxr+LQaFfY1KngNXeLvSGP6ZCh9OpAMu+KJUqZJKkW9UGlSCJmTw+6RakaGSAgBU1gROlpReYwsECrCvmobL+/34wpSkA+kCKY2fCNgEJyqjvnDS5IN2w5hNsEd5UhcOmSvoWXqmVsoZs2PtMG+RgZPCJUhrmJpID0asXmAezJcfwRbQjIlnigQ/bqmgAFa/0sHDUl61ArUpk7g+8Euiue98JnOEtwpOsaRAdC1B/ZCqAhXBwR9i5WmKKQVhaOQcuMMRZuJoE41N0JbV01GIJa0zOHfhHV8V2Zg9B6yReRmD+hIXn6YbxvNvVlHS+fJpZ21m+JUP5L+jOHCW3r9trS0trPeTktL/B3TB7LIPXoMa2sAbUMIc1IZtlpKiBUIn6ocHPOtZBCMhZuKGJaFuUkFIIiwErlCwU0FTcmgZtyt+DTxAiHechBDZAvHUmNlRuzXj0s7ONMfCwSFmJHnCDUIoUsMI2qgjOFdcchZYro8nA5WWZunQxrMimuPMYXTWH+5ODOZm+twlXg96GxCXe2n1xReRvpe6Xay9sovJLqeyuEqFde6kDHvzMImBHrQZgjFeG9i6wnPIJHbugnsGXKU/A4tcX7kpNuR6Ig6DKyBGEq/X5Gtud2l0oQ6kZi6jXUXlrfUKf/8885aK5wIph+YuSNOLOeeP5a6bmESxO3H4uIUC4j1CgblOH8qgBres2kgzi4ADdfF5E8sZ2nXoNgzhVkm+1d/bR1UXo2LS/dyi7fFttXcw+e/tg7lXt+QHsC0JqTx5fzky9wW9J2Vnj/K33uIhaMPaAlZtskXueVZcaAv3wYfDubbOqmFX1uvOeF69roN8/DRPLK9fB6YWezFNWkyC3QmZrkcH82PzgPFklscwoyq7Ic4MLOz8YhcRPN3V/NjLzAY18CQ1D+WHx/MjQ6Iix3iwgwacrW9QV1q+3x+bCrXOpqbBnCt5OYeYd4SVic3PStv3OVD8xmHVsFB3K2AOHsbhiYu3JMXXmD4rbEVjDz2+A4GH9u8BswDQrO3W+pfhdWE7ZWbu5Z7hPlR9B8i54pxS7rEzun8cFs5+buW02TKyd8VUCAluFbbl673YIbonhXgT/hgK4rmizwQI463LeN58Qi5YKkyGQAK/lPhrnOik6SijmWnSMeME9ImUBEa5yx5z6w4ZIgB/i9m/F/MuJkZJyLAHKxZv6c4Icd21u+VLQ//Ttny8MHY8pbE1UC9pgZtOZP2//nb/3Py888unvn2+3Of7ZEjh1bOpBlLbvhYY8hb/pJu8Cum1EZWnEfyK/9r6uPzv6y+bX14AX6Vu8/7LsBr6e6yGnW05VQg/Bd/eX5iFS6nDF5QE/MZ6fVqfmKbnp5y1pP1pn71ReCHMxhgopT9/KYx5T8Po0onr7KYzLgsiYhDn53hdCAW+jyQTEZTiTjxxgAnBQIIqX3maK9V0pAzte7JVEpIA0HoLoskkp8FQg26SMMJHic6kMhk4KnsEsD+Q+i8KZl2Hj6sK0gJAafbrSwrzrM+6C86B2yOxfTgrZSm0qUu5KD/0sBiXPPXsII/YoiEdCAScbPQtfXBw4frg2UNDIonPO4fWZnyrIDXrcJZfXccfmGTKetE49SMsiCqTx+U+5kvn/qmqTnVgMUYTeOnDzCkBvwbwmgYLsH9I4963fJZJHIGtqFOFV6ladSPVZXiti5LQg3MXoS7qM5bVetxH1FHr26WTwNXC21TFoMDtmm4RFxfhn+lyS78d3S2HIB2HsVJUO71QrHXA6XOC27d9j8jhJi84s9wUJjAooUp0UvV4/OVUF/Kutft29Snwd9KFKXGXmmINqX872tDm8J+6JDF4cNX2Lbz882ri46CQzh3Je3ng1Ejo/BHS/ItZvUjULDxaBMs/ekAe6H4f6aaKPqL05XrWt/ZGsaEVmUNzbHYF00lznL16evAFRY1dLIbyHH52gK8EFBjTXUAP2LmuF9WWf1QIB5PxM9FhWSJ061jxYAkRjZcmnwKTCm0JM+1QZ+oC5/o3FkfQ6EzPnaroW6Q4EyZEKzR6sJodME5yBbF4sJqOAFbR7Oc+O8xnPB6fJUVZDjh9VZ5j+1mOFFVE6wUWH1fpLKqqvKfazgRVrx7mLUEiVf2YCMBlRCBnPAf9eiMWpTCao/BG4mbwbjtjSqAYQJuSe7vRCEaoSXnR8ApKoOJtbh3yYVVQIh1LBisDh2zMZboemowllBsJfYRrLHGd0wIVlhtIaTljdzqdUze0vpU10FjIp5KY7AixWWqQjkyv7a2Od17MIFo+W80gagM1ISDNUZ/xZD3qM/7LiYQNUKoSgjamkC8nXgNDDDmsMGUpw/7pbEphOD6NqOHn43lHw6xdz2kqaL9QrQx4JY/V5dVl3n3aewQrhaESJWdsQNL50n2Ctm5XNeSQTmvIGeunVfTf1L9mSe5F9NK/csCbCoh+SWLRcYIMC2SEH9UDB7oCi7qzMUMHaS2FbHnkYQZuF5j1O7WDe3olHirPoK9RDuvXFzfktteA7KV7l3Pd/Y5SnxVHykJMhW5NDLja2u5uRtKg91OxWoDpoRedwuv6TbIzT0Gvg16YXMr5I2Dzi+c8GBBUfncvuCEEvARu1py/NfU0CyOpmdavn1XXOjKt73J333iwPApvB1oWRMLqlSRcqp8yqkpZ2dKN10SDrs4FVFHZlG7iKKM9iF0V+1RJPx+dBzvx4xCXSBAe7CkYnZAHFjF3bQ4IPb1AGX2/3vhH7FrRlwY90o/T7M0sKqVxW5ps1hWLG+pr7SitNKUVypWv/+8UqoQk0hAuOxj9XZ+e3jNx+A93PKx+gIakqO2GhL555/pGwJH8XxQmpqDkawmRYfeKr/GnAdW8AZ9lXZ+pkxDZkNbFFKbRKrgeraTywOaYUooNCiipVW0UeSKgCPWaaTo3NBEyhqi6TonnWvCIQBeNOlafyW9fpq/d9dJx4dtBGOsWZNvlzlrs+ZwdsZGSaOpag4mqsNlJ8EDU3RJQ50oc2RbV4UCXRU0KyQ9dRoTo0OGuqrvMhgSHNoAp9JiufNmUlq+SePSiwlZWMxniLi7xsqlpWVMPdE/Kw48MoyW+8z/S4z4LzGiQYyItJNZhEg7DU/D61Xa/r9X4WHL71R42HIw4WEkmmpQRIeRFBNw/BGKzpLbRDIR9oeFtBBKn0mEWQlwpF9H434mNkDTHHgwSVlKGwKpPwbS/nLx/rX8rWH5zkvp+jPNooRUI6ymLq8SEBSJpHAqUI8yESyIQIfftgjJZDQMzJmHZAaJoP+PX579AtjuT8+et9a7kMlorz0XjuPof4TRQJXadLJZKE0GLtcmgmVx+BG/VGttoDQYSAlQozQlBL5qqfWUxpqTAvsRCsQaa5nNzU/HSWQVDERRZEIDOnXyS4vlU1AlJYJll1Qxa+QUfMfErNqHqpAJ2zwdT/t522WRpCDUHTt2rFaVinlK8R3ACaq5goH6Ul7VfYQDMvJ9SghjH6nzSitxgAvzGEG5pL7pw4d5h5/4PYcPf2haCfePuhH7nfFEXMDIHOZZ4+AJIgC0U/7znlJPWXWpt8xX6ivzXDgPa1DGoImDYPDkdWqgTjXUqaI6BGmsxO3nddJA9Kkp85QCAw8VcYnK0sESZSLwEzvWgnL6FNFYk7EJYPYMbUS0NuAnG5lNI7B9TjanE2cEIQbLUg+0OAO7k9SA3I59bSS3teB0n+BjDwVSaRakF/vCnVNXAwRSKRbj2VEXs1Lv7aOMBYb6sUv9EOBU63V/7NINA8uqoFAZYVJoPB3+wu+KpFDm28jWEn4LVxoCzazDD/2Y6O/wYTq69OSu020p9jMkRGMul7ey0nPERTWPGFpxu8urYRfVuuh41/kqVWuwaOp0+KtE6JJ+DJkM1QOMEYifhpn7P1SqHT7M5kcHM5Mxbztq83IacFDyXfUNl6E/xSwuEgjxzLsORrKXSd2t4uS8OLnEkRFbuubkd4lETDms7DdgyWg8IiTjCWed+qvWZaqSunQVXuO/llfJKIsaxf5YXlKcE3jNf9TCRfQldfKXAMpi2STc+p6jqbOXrhpfUr/R1Bnow/iGelVad7P/Geb6VTDmV6ZtmCom5XXIHSPiyyfS+ChczL+syjce54eBY18QX07kX2xKLx5Ar7qPCQhvx9qYC/K1nzH//MwTuXXol9WdLEpE7D7i4Pmvqd5eB3pFjN+Fb8R7D6T1O7+sipvXoAzFKysvlY+dSHm+fEWiAF6oHnpo9KwQw0SUuxoSRbBy0TTMJuOgABxBzWhFXUIsdtqYBmFSZO7qklvsELueAaksTk0Zg0Fqq8C5f24uZOqa1s+mc3X/2HevyksAYGr30mRX/tYT8eXP5STDKgeAY0bm9Tvl+eEVKfu0yED4/rAZibZzbIaCW+nalrTWo99QmMlIt6Ngf3WM5F/dl9uewaqWSws3851DufHeIqPBvWMzFL6l7EBi2WMID7a9xNlO6PYfmzf5ntu8Jr1ug0K5+wnssCKDgF1vMwY6C5Yh2B6O3N11uX9RbnvNOuqis6KOB4YnP1knWxPzSFQrMo2CYLladWSJQcIR5LReCMkMIjCcb7vuO4uRGLbEhUZWMJvFaMr/YZBTFaECFIVO+WE2ugMSiUzuLLSSBYQu6KtOZ+BisMMLkhmeC1tsRK9FzBa4NbmzdRdOGmaVcevs8awia7iXGPIwDVwXN68INoGPi+d0L1GpU5PGqDQZLWKQmIwSaJJRgIzLljyus5bW4h2LdK7bZhOKrVPyyHy59PpmbvG2Tugf33M0PIJX5KtEvQIt/K0LZ2cUwFxRBS4U/QEGGYklLh+5WovI0yiGCnqOeaptxFA+wVftNUd78umC9dirxaqsgiqjBKiSRED6WZB09oi30l2WFGCsKcFlCrgX0y0YMZAIwZiOebZLP6SDXFRJL2vDOTYK6YA9/4wm3oxXJVKKbL0SlyhjPJM3MKYr1zoo9kywheUkGQnUDJ8Cojn9KbMCRwKyxNmA8nSjUWOBERgC1OuoKxNRRffNntozKh+I+NO0D+qzUaVW8sEBo0Y4C3xa1E66rMpW48rkeo8cyOk+QwVdQRt/ReXATppK/9bRMb2sU0ErTWGSIbF/g6IOil0rO1uTaD15czvf2k0HWFGAqGpPPleOxpRJ7l/CX8jEviZcJVTZAoEtLQaTnXLkll/nO/vg6lLULxhcTqdjcaGs8+4g2e1q+wLh2OZA+8k7k3TrKh+nrR9Xmb59O4AhbjiHxbB+OcDQdYTKKLwNHAq3eQMp5OJe7M4jeC/uYnau3L96dGm/1wDJovSyqL20Ig2CukB4KbeRRmtoF5SN4TSheLl/aWd9Cf4VJ7OwscR2JMHzs68Vi2nTUTp4XrRD1MiBxNKIDI/gQuHUOL+okg8RZHxtjFoNuOztxIiDkJ64dSs/seIyYja3s/ZD7cxZKRPkPuAQUwhWafQBHUEWiAGKpZ4JeCLM6rDuKTqCilTx3YCgcBgcCAp3XAAGynJpxCfV01+nlQEv/J8pqFf4WFVFZeQ4tGcMNOoLauEUjZp1umHMHb0dWHeIbZPS84dSL5qC597cBxhBs3geDUUWGOmlziWMjij5QGkcp5464al7F1+WirDvaKAAvh7uYRqorQV5eTG3QMHc9V2XOBEBb03mWkel0RWH+vJrjaKEU5TrX0WX9dZNcnGPNKa/TsSFq8ok/hyIKR7xW5PiRFZcGP/sf3+HdUvUBj+7woMIcHAcfONEonH4UxQ7kWJnY1i6N0V7WVxfIT0PFMoLo2YT8H+pbv7nqm5qGUvzG1mBI6Y06W8wuGX2Ft9WA/8typtixKSJLrVSogfR/Cgk++9Q+WMdmrtADC2z/gcuHFX/k0ygxRfpdgC/N5xhzy6WFRB1B/Rh4Mt4NP0pYDpVVRMI6X6qlsDOf/s3J8/r8eMHpk/9qI7hjNB3Kb/2MU8Jj58e/0At9kOl8x4U7pI/cm6uO99xC8UiE2NONjas4L3A53E5EE9/0+insrJ0MtroUqT50fQ5P02ziFV8nKLHUzOZDBWo86JimlkmQ0/qS6qrSx8IY8NO3RwA5wAvC2k/FpUBaUULggP1XVCqsMjyVKSOnRQs6Xqme9l1/Dqrft4hUzjRd0zZZBwNtcvGQ+L87zBrt1KIuwSJQSF5sTEQjesk5WeUL5PAO6Bm8E9Kwd8SQXz+qkUpiLUobf/lass5f/lOdjy/fTeTf3Qf/wC7CKQX/OJqQmxb1S18mqw/eTlwSfC7yuXJKahEq5+hP1SkqhdVCMJ8XdQZU3x81XLCX6FKq6KpL9LJk/7y3HSr3NufkW8+yT8f2clmM/LGojTZBc9y/03ooG1n/QFmVR+e5x3w2QQD9ZS/mx6x2+aU2vZ3zUmBZYtkIALoydlF6Anal0YHnJmMUgwF8osNpxvI0XLxWqt4Y1qaXBQfPdMDAd7RYJXGv4+HhGSatf0nbAS4xtzCTG6xTRVhCaGTaFnNDrAQ+mMiqS0l7UesoZLA/K7WP/ixAv+NqpHjyubjcnWrZY3RxmcPrto1x6qPemzT7lIOJTYj9Czu6pBGFsXFdWal2KXI0jfEgTtQKGZHdtY2cnO3gC3e2by7s7ks9YyJAw/Evmnp9hLz7SRzIH2K3sL8HWBfPA4mGqqWIlnzQ2eQATXvkp6iWUtY1EwHSV0JG5nceWdJM9o+Aad7waE0wPNbwNy/ainDCpgoUTMnbGZHz20sgsPnNuoSdkmYTAscYHLjk9+f++Lin749ZRJR/q3IVP+myG7/ppPdBv6UCNp6S7PaKOPeXAbik5HecIIuFRkwHx7s51OJK35lPwJiCAEigcO/s35TfD6YEft68CGb1Z+fTEaroZX/iQ4CawLuDLXpfZkcUzBBY9Q1wVvjCRU8A8WzrNlHXFNYlsFuTHcjDvRK2UF1RhSAFHBL7ka3GjyezY92BNszDPvpsoztxdKY+ZFb7eTQyvY89cJ3Mt+fFxw7a1kaDXDP/NSysaqr8o/NXhqo2PeKbnEoQVZ7spUQodg3gEkc2KVOCAAqiO3zYvtr8S7825dbnYcP0Vd4fEDOzhEyQJfba1M7a8Pii/sOb7UDo7GyLssxFe32XQq+Ij1Ap2azwTqmYnawfUD3xIfaZXPgXXFMqDzqM8bi83m9vnfZFcFQTaTgrgDe4BG7XPA+VXeCfuFZvtTHbRzI7c8Z8PtpjX77TaEfHm6B10s72ZH82Ao8yl1P8XDmX91HN3i2guoc1GUzbxI2ftoeuKLc9Du3vS12LSFvDTOv8JSwEHPIuS30AnuLvu1356Ft2BLi8p1fVvV0RG7xtnxt89fWIXGwHzt7PpO/91C690Zc6iD3c/gajx6HMBEd7EKnVsgVvlX6eVpqnZNuPtGDNzc9C/sT2v7HZttum8+w95hKLVl/KvlVNJX2nzpz8pvTX1z89OS5k+c17ArkMHpB6gjzU8lM5kP1s4IuZUCjamj6VBJ9ydQHv/o50Il1+oeyuKq7CLK0f59qdS0qxqLXIunoSNlnGEnB6BpBniexS3mMXHHvemFcBOI5EDvdcMn/4YdKmIlk/Tks/PYS3Av7ISbdxw+GDSKe0LFqjxEbVHoDnkBhbOB7txuCtmm+tQNdOyZviwNj7PzrNqzYe0fcekgTNqGKXdBBkdCqBgqwADbgAd7phDpoAICupbkJOMkFTiqiidk74vqGuPUCY1uww4qRIaZn4WqQJ7vFN9fhI7g1cj23MGhE3xIe5d47eB/pJ80Od25xlQLYEDKha4iQD+Zd4yixVz3O2MvAkOEadexszGKwm/b5/PV5nBHDETQNQFoaucnE67aqF737BPOOSGGsD1WQXgDe6Jqmrj0LtOhhsRxNLoKHdou9kqw/wg4GS5mmHBGL/sDGOtyn0/NIXUPy9AKgYYAAqvu656Tr7RgQpHMovzUozjwVB2YQ6m+ul1dI98fzk2tAqONtfHcFsXLnRm55Vr/Q+mVWVTRcQbE73Q4E7y5qmYBJJ7OHRoPJAm1WK6oewoL6Vg8WywNWJIB4Hw9x75SDToIeO7GoSexmAeDpNydcLurOM0uF+BWj0THI1dmLuHaJkXayDFjQROwq+kcyfEax0lAtYJOtzfiB75hX8LDgasy7xC642t5wn3UoDBcyV81AuDoSYS3bm10YvyQgd7xEm6fOoVz3S9yC7d1yVwecdbio4RFJjNZ2okQURNmGWg1AsNLUiHirNz+8khu+h2hnu3snu4ASOow7w4ytuIyK0Si0mLsl0LIN4lQAixKBTA4k5D0DP9CGiQWzYfwU8e/MiwZ4aK/HU+ZBFQSbF+0Xx9vuGUdFmQd9VhViXPMZZN9HovFA7E+MleQBdhlmnAVSkkds7uyTerbMZLW71nUwzboxpLP9FTeygCRlIWqTxya7OUWgl8dviFNZGRZR5TYw5E+vdGNKzI4QGJFJEO9N7EdIUBjZVBdCNrtfpjxusLU9G0sVpHdhqXbWunNb83p2iUe2JjlTOWBj4Mbe3h/R81VoPzAzh5N+cI1PfWsy/3wEP4Dtjn+k8VG4C+W21/BpfmNImpiUHw6hdyagZnn2OXxSzmNUshZxA/Xdynf2Qyty9xPsb2CGzoW0cBM+hS6x5ckucWI7174tT73S0e0wD9qW/K6e/hn2szKPjXY6T3rxGXpH3btvkJbBM8nxYItKN2elyW7WLFO4sT1OzACdaiLz0C6hV9y8hvOlcUO30vMN/JDq68ZItppKVK1xpi/gIr664sHG3k62O+SfH2MWFN1EcCQAELYLlVa72FnUu7raO9YGgse8zPt4xAHTpvaMskMFFL00YenxNXS1xca7VIAq3HW3RRlysBsMbxjycWPAIRFlIY298hYzalsPJDl55uZuAV7m4QPvDjq8DnLyZAr5kVuOIgQmn9q4ThaiVz1rKhHFiyMl/Ol0TAjE0Qb6Tyj1jAVCgqv8PIzEdeH8f0Cv7gsfn2d/yutL0fhcrfMfAONfVstZoV7LAC2dSn5NDfKQI9Sci7dX4uYNMn+aU0mWrpa+qqM/muJCx3UxZpD4xbrzF2pder5QmwjjC93KN1+kG2NMZoZ8ogL9w4epMW6tp5iEBuLfRUOXgAl0cYl5FTSjNLEL3aAjFKuLiIG93uLsTaH4k2/HR9BqtsDCA4Fe5SA0T0Q8EfRSD14IjG10qXAGEkhnfc03Cb1CnhLuya5Oqe9hfrLV4fNgeHm80lTQ1Dk1LkbHNvWiqVZ7X255HTpkyf2IlUCiAVri4gkaJsW04xW4JbhZUqf5gnNn3qA9n624XzTTmvGd5Pcjw1zaHMcMvmcvpeAxdSllie2SUvl0vtwsvc1PJkNHrRZq0zQ2m0WBOF4w9C5w0EeCoUBSU3eTvU4zgHD37BURJkdV/Kffo5+6ncrhEyW2rt6CuICXuj7VaY0QDNdohFqw7DJuRpV9UVtVpl2oSSOXpyTRgruDx2hgW+WdgvMGtdQ8RgGMbl8Xsi3aPYCv4XQ54fjQiF0+D6Y/YGTzYyTO1HNhNAZy7yPGbwju1mMCxvFsvyl2rcjd68AIqQeZy4X2mKpWvab1Zw9TOD/sIGEksfOovFEOUh1TsChPgJp1J9qhjAGOGpwj1EYXjZFiCftLfNqBLIIBHlxFNm6HINEcXtHUMv2Se1d7XLMAWcWUZ/ZizauyFAaNhDFS6kENd7kesoSztSV0P+3ZVkm3K4yWYpZLyXRpcfspPXOnKSgNITTZ9P5lE/V7sYn6rbzYAalZvNh11imqEoAI29+bRZSeK3xHuygFcf0O7aKsQ9urXZTAnlTLqMDlz1Lp9x1l71QigQQ7t67ifRhp8ngCyk4dNDvmbkR7GuoeYVSSQh8pt70XA8TYZjZS8uNy4mSwD4N/jF9Dte/Aorwwndu+I4/fwEjLk0tAI6K2YeZOrvOp9HKD6cLa0HN69SG+Yvkxf8U8Lq3ig2mp6w4JPVEqjBUYB74XoqkmcDTAAmEh98gkANR9OXUOD+XUaTl1WU4dluu7IwUBkvGT89LzGXljSn6+nlvYlu5s4VCfj8kvF5is4OlUOcaHfjqFA+98CkTNznq39Oq2uH0TJzexci5xSYiL7T/Lc23iQO/OxjBGCGOxocS5kZ2NDUNQq986YC+tFe1GaeSN2DONeIkNS2rdyM11/V7DbNDG/x2iFPPAiiAUrpcV8Mz/qGEYgczuGMfJwlpcjET9yulHq74v0ZiwqGmipSG0NcRwrJEoBsvgr78MX/FDyXFLbRQI6FAeVvzEo/ga4NMJvwkb6Vr0KFln/l24qlQ7r72/wMaoC+0hfJoMRNIpxUSUP55n319QUwkl/Xavj2sQ9EMd9kMtS0brT8XCKf6CPylv0T3jc3rFfirlfw40x9LfCOkv4/RSezbUONsEx1FXgz2rbTcE4vUC75g/qOoW3Yj/dPbbb8oY6nexnykWywD4VZcN2Nyqwas2s301UBaET1jsX60lgoLHZvIem+l6zBM8rywAEJstX8aZ5e6PPx3XtvblhrPxQJNb/+A3jZQCFJ+MxVxuCv3LFhyuV78GqdLLDX5dIGN4SaxLqRDyhwKxELs5P0PPQHgFld2ljVc/Bxrdz1IULT8UF3tZLF36WQZsp7jWpgS6+IYl2nOZX7trPaq0jvJLFc02VdoQSLagr5EQRnsC9aPDhy83lAGSSX8B77EITqf6UoshwvIRs2n42fTUQLoNTZjJSjlthU029B8wa95dSBEeW1grMbWtiXXKc13r4tDYeWDXai9kxKH5XNdTjC/Y9YSKFHMIXdDhSxgzQj8NjG5d92M0hPLZ3h5naTodq3VyezAWFhMTRKwtigOP6BIiExtnaVOiqdaJL+Beymal7pvO0kZU9kFR7mk3vE8m4OFVz85WX7k83y/3d7KyP9e6hBBsStjIkUSdSw3xgkOCtU43oJ96JlNRqtWi8q8DKCAoB3LY+qLECb1wXld7mw4koxhR+CP03a0or8QKXg88lcYCl8/VOn9t7aEZ0vTgas1tzeONv7Es9czkh9sYXQDziiVC52hiczcofppKPbD0HoHmcDRdizOIpr5sbPqOsbHi2j1xYoviS8J9LW+9BJ4zP7wirnXkupbyY1MYDANoD0ZhySMviM5CJcn0Rn7sJXwoT4yWK7Fdu50/1Ro2nxDgq/Z2fJgvGjSLMTgVUkEaWc+3PjAsF20XvlDio2fS0ghfKB6smVYIO9KFbFYeAdAGyGHe09YNmAMzw8BgFPAfgEgHM2g2f/sN/FsUck6+v4ywIrDAK2rVBIBYIJpU9+3QOgcB0YoqCIjoI5oJIcv0RSQhYt0zoKD9+EYHBwo2MN/GgUKfq9sWegcqJPwV2jbAIVaeS5zS3RWnW7erSKsmbr7IXesWN7P5R1NIua0+REMK866iEcN/u0AIaHS2oeR7j6SpWZzMs7Hc0nWx55nU/0Bc6pBuTogdt/J3n6D2e2F+Z3MQtph132CUBxVsA7eBwlQ2j24TomEmAyEOiNHhO2ud0uiA2N4HJ1kHOai3NKSc+6Uh8c11Djl5vS3X90i3neBHqok7smuA0jcOwJHuXacB6OBDL6kYj0v7Gg6qf4N0imLbgLy18MuquIDmplALWikCtvzdh7mVHvHhdfgNjXHF2sAoTQQ3zLUNeIuwuLEi9o2Lm11WEIaT9SoEB7sVhKnjRzRinTEbtP04yOTJVdh8ymaD6upmo8r732zSfWDURrGp7HM0xDHuLmKQ4L/tm8V2F2vj19bB3OsZ+caS3H8TGvtlNXfrmjg/KY93igszv7YOAQzFxSkTNIByUaHxuJNDA7XMM5OcNzSyLsrW6eyE14YNBKCQJicUfDTdKj+9o9tANHl5eEW3feTeJ3L2oTj5SM4+xs4MU6feqbjI1LFCFlMoUU3MJdTxSpx4iKZoGOZzSlydht1iRr9wlSvo9452iIhHlTcGcoOzlhlPdOpwL1RUL0l8uNG962EB2keem8H009nHgCTFrru62VLP+G9RNMIvpUetUv+cOLCGTPXO5niubUQc7JLnt2iiCnZYUpAq48htWdD3hggmH+W2u/no2J2i38Ssf7GjnY5swblNPspf38LsWqwZcakNvlLPPezm5XvSzW5YV8pDSyjA+dNxhahlLjJG3umEd0/hY4Tdc9op7Rr0c1dKrxQLHnOFB4+5EtXYRuAWbExtSXZDxKIqur+i80BRSn4ANmCPDia6gCcX098kLiOJjTkYPhUiKhlcij8CSBp/1ZLJeDmJmWoOogzLb6tYhJdM+qWAyz5CQVJoEgJpV0WpN5J066M/20fEhhZVl2fhbDOTAiZaMIRTIJQ2hnIWYAD+Q4kW7kueW34sTf7s4lGEcZ5lccWT8ZdVJyYRcTOliyHY++69M7RYsHt4yyQ8oyjhgW8tlJ1TbnsmX1soJxoOmiBxFjbkYjRuM1DJXwfiKn0Gx/Agw2xuqi8yTHh76MTbnzuYzLCvMz+2Ik8sSA86990NnPMi3cBb1FDcKQgMoh+dNvSfkwgnpw2N41RpBk5ob990WrMu7D72yw1Fhn65ge2jxw5CiuUkJtx3H6hfKtILC/qMFqaDDkK75WiXtL7i0vAK4St1Cxi8w6ANUk7y58uBWExIn2wJRGN+Xegw4suP6MUPSvAwnfSBAocxpSc2wFh5XYMlLuCp66EQ6+klSdqpVORGwKadYxya4hoWjbjMjOnhwxo/p3yXjvgtTF4plH4Rjaf98PcT/zG0FJ166NjZ6gd6FSnjbXZxANJ/1YMsSecA5SjYmsQyxrA6SirwEW7X273y5rC0wiL01LpYg94q1uK0Q7wHZMs0HAGxswMl1iMr0siiPP9KbJs1NuZVTZ6WHflOJJul8WXgy3EYfbeRD2t/BYXizBzrqXdnq0NceCi9bssN9subT1BurTZmYGrhij2XjKAx+9qItHFTHpnKvV6S59qY5cnxD0xQ1etMTQk2Qvbx4oWAJ1hlEy/eHH3eau9osol93ylm7FJ52AdsOiYINZGjarQQYu4ZuEkOIW0MifdGYSWqPnrbOsxyVXSb0s/wix2AeYQ22BG4lQ/ZB4baXfvMDYWcJbCZMNmMshWNKytEIiznEqxtrnvMomdAYOrdA5Io5ztkHekhR2M07j9UBX8DV/yHfPBDpShY/+o0LkfD6QZYLM9HxwMhhLIaNyYSqgAAWtwT1AW1gqcB6hza1VJWCESq7LI889NrtbkgS7hmgEw6GW3yF95OplQVCsVgb+ULQMc2TdRYMKKjxQqbEKlqNjgIVZa0TT5TYgZvJcA3YJefKRgpC5U4VRN5/qjoe+ExrVPtHre3PmFqxmDyZDJpo94EXhYoZ6bYpJ+1qm0h5qiDa+PTRKNfnb7iuyb84OeBe10CoF9GROqC77IyJCPNZRhYKUalhPgFA8fsVkCLD6b3SCyp7/HB9J7d9WoF9mSqgXdFJiMY6Ab1A5bxDOuXo2RvpT2/NbiTHc9g1NTXq5ncm0Hp5SsuKRV+cKuftQhx/lmu75a0+SADzLH08i4GGpAfXMvAT+nRWEaeGJRedWeQD335RL65kJHuL+afztu0FxZS5mEzSkWpUE5ceCY/8VR88UJroI6BrNZVLi2tAVedQYnRw+sZNPAeH9VXQ8jV8jZNHTFZtSo0Xp0Xe7MZ+JO/26FvAGpdDAF/loJmGgM4e2Xs9PSTtnu+CSYNuyee4tsnpeyeeEoLFF9OcgU0W+94IGZviBPPM+LiLenuinx3K7+2hS+yNzKYW3JiEiYmT73iRcAVAt+bn5ykz3M3hzJyx4j8ZB25vYlV4PCxFkJuZlLsWMIieHFtLQN/pLUebKv/Ge8x9/qZdGdR3uzE1Rfbb+b6u3eAVZweYR3/PCc+Xsjkx97keu7KW6PAKmZ2NnukB5tQDNUyudk34tII7CBxfjIjLz+ECuJ8uyphdxtBhZMmmUyGZDD4J3ejJ0OQyGhrLWffZGDk+A6mmet5kaHZZhA023dxZ7FwGxtD+AcIWRgfDgFGCrOB0eM0cDsPr8CH1vGo562cImRkcjf78A95AmR0m2rhWYaEJvgH03rKy88ouyd3K8iQU0Emd3s7d+saAIQBsm86NzmJ4Mr1P5NHxmBs1kGoh5rr4TMk9szk2gfhsGTktiU4PRlxeFZcuy7dH83kXmTlm5t8j0uPFrAMnSUmOjP5p2vwCRxJsX8KhraAXkCvpnNLqxkS71o71xCGLQIAGoxwQAZFz/dg201ix+hjtN6OGU4BWtZGd8EO8sYbafnlLkgCv8nd68dvYA1slk7BGDzWM1vjkfGMtLWQf9SfoVDQmdzIeG74XoYymWV2stn8CwY5eaYtI915zj+QnvdmMOXOWkeGlB7sz9piRnw5Ye1ZhzJhF06+zGCg5yfTOABpejYj3Z3HAaBE6sko9pXr62DzvLuFs8vfu5sfvs7HgFL95Ts4WNxuWAMO98wTcf0VK2vvlu6OY2PyYLd86zqCCXFA5xA5omRImJMh4U6GYwV5ZFXuep3BMArwZ2dzkf3ZZn/QfAP/ALJ4PQgnq13uX8ygRw38wTMMqBNmIk3Os1ncmsqIs7O4oekU5V5PQCXl4U4n/CcudGMd9I25s4iDkJYnxPaljNjzAPHGnUWGS25v5yeKYgPAKbC5AYVkSOqNmx7nTYJ3uJ75L3ER9sX2OozT2hrD7RpWbo5f0mHlxquIkbWrHZkpd+lF5sUgIMJGpXDpxYZoOCzE4fEbNAcg6sEmR2yqNB5Vs2FacDorTlyOf+2/mFL8JFx1tRhB9sX9DP4/kBxS/yyA5lWubcTN1JH/hqH+Xef/IwOs0k9/vXChxF2uNnXJzzJ0MFCxhpW+E5f97FkfDgqrq5pmNX4TVFMiO8FPtVjVSFM8K1XZz1pHQwH1NnNdTNF1xUGpUC6su4s6Uub4B0oEAK0mo2H0NbEARqKnYOy+ozf6D1mJ+iVbcvWJ9WLXDCN49K1ggfoZIivbz9gL/WdYoH7GGrX7DBGTESxQYByy7Xf0Rv+hcXp4WowwU59Yl7YzV4kWQ8OGpoy9GAarn+Nu3+s3AZC8TN+LjqmHD7O7Hi5OuIEBU8IJH4VrXSGt+AZkcjomgHVrTeERZk0pIpxP/F4ytmAH4ZJbf34pH/OP8VTtRTyetfHoT+7jNHLtVJeUHP9ATe8bjjZ9FYx5/cYdXcc0VzjkqSkM/bd2DQUdhq2MVZ6skXLEpgqXvqHmFbH80zs72RlpbNhQh2R3b8eH863jua6nSivw0cw9KBJvdzjVfBZ8oD6bgU5M/2NtgEgpwCT5sZe2Y33cSToneWJKzj62Gyu5IaEqbGoKg2ZOTNmMlneHGufVRalnBsbNRsxKeffqoAF3opDFZVgiWkXYOdqKuE0h1Q2CmLBH8B61EcRU1lR5avYhiFG8tyxSGBuz+WBN6GgkYhVc2HvujmZRMPtr6yBxpio+LXGyyCu9AE/iL1GVm53Jt07l5rooJ6AVMMxSQxxYpKCTGMdAg1Mdc1dAx+jxEfnxBspLdNva6RBnbhDrQt1xSanmalVitxJ1hjIDwx9Nkw1fPOWPwpzwSLEf0dL4N43+eErRA/zI1AD89imNfxln71iY+biWPR2rlXh1LoZ//Qmuu/+PXAx50pvzePVdKCf5aSzsh7bgXsM7tTQZY08sDY7zuME1671l+azUbZ8KjEKhbC++4rj9woEUAMvxB1+V71jlUdP+aYTdQVIjT+EMzyGBMjzTdgFQ6sOc2ydlDQdqBM9xo5xFaSAWNsRIS8Zs3VGKJQ2lQB0NQMFconHvz+EBjjnZmqbREKzWWRKP2qQAVcRB1kkoSFjvynrAEQRisasHHoDP4ktrk+6g1mmDL2oix6qDNRb3Mb17mUcVc3KDZcolwFLWaHhDUz+S2bk8sQxEojyxBicaLc/Zuf7HJpDXKztbd+0QAMc0W7eAxiQDdqy7cYd0xGgGvvqSRxdjSAQQ9s7aS3FgSQ12gGlIVBRAtr10C3zIb32V2la0n6lw6GQs5j//wXmnVY7hLHXq5Qq/rKJ4/0a3fG0LDSmyD13AugH/U3Wp0e28UApNWOUe0IReGqE0gbTExFOo6EL7juzwUbUJq5wEmlBlGMr3cCFCGdRyIdvTO3pM/d4qVMHvdZIPaGKgFwNo6CqyifSOer1qM1ZBDDSjl5kozcB7+Vo/VWfN9I0CSLTxWMU3CFWdvEVpSF+RzapvtEYDrEXiA62ogppfVqXVF/j++QgQEy74Mn+9J7e06vWwBj7gafwuNgRahHNX0v7C14bBpjulHR6Hyhg1RuEc821jcd3FW4d/r3Sm3iFRjNbl9usj0H7IWlNsuXVbU7sihHQgGkvZeHPrxNM8Z7yK3iuOVXqqBeUI61LIfsKT6KoowKgEUB3vQhHF8U6HEZpT0BXZD9Ri0kF9+MO1e8A77wAHzGL70QKxjOutQBfeETeyQBKgZmRpHMNAIPGgzRvPPuCUyady9pWCJFA9QkMtlDAYJ2RVEoSjSYGtRC0ZGxhyS1OnFirht7uOTTm11UAy4YhCoOlQuRrlhfYJRXfRrkYo9V7Q3Y77u2Rgux6JxlsUR2Oli4yxbdtrp9py7Ziv3LeT3UhE6tfaEvTIPiE2bW5ywHXZZeO5CBfLqUD8C6ZCNmN2nHsi4oDd8JdovOwi8vqfC+mvEiH4Ii4kv0/GUoj2la8U3K+0HNdUIZzq1Ws9+IVmKjLqQaid09EwDK/0ovDHQMjvbOASIZQ/Tb5EyQ9JxUiqxblG6Nzt/pF/CgUXgwEgoC5ehp/O41pDP6kcMU//hrj15RoXjQGPlW8bVh4eTBdquyWaCgE/kobtHy7Qurz8LHenU7q7LN6b5hI3DEdDknX+XLgDaj2KMC/UPoDg7jbaNTDBXaGGGoDdvlifDMQLQQGtAW8sETterJHwpYsRtLpQWgkbR8NkcySQK9QKCgWgJQ1gceNysFtTuvYzXHWFmgAe92IoFo1ECgwDZcoTk/LcGLquFWnjkiA0FZrJxmJ+YpuY4ww9cBe6QvsslkiE4faLJ7SlajTOjIl9xW0UQhdqJdWQaDLsJhNw+geQsHiymR++XqiJ+uZoLMxFO/atSGNT4lqHOLBaeBTRpospmJAGnZQROg+WpddPd2shmIzWF2iAROqoAljf5vJ1+GXXWkoIXEwBLgsGrtq3ZbZ9OdiXTJ7Fv3SZzPNO+H11plnV7glOFreX3TrQr13tHjaE2aJ4fzvSbJ296/DUM1O7l2NoMTtT29ffK38+6vXAxXJGCISv1rmsXVdQ19jAxVA0DaxkjHdPRUAKoo9iuTjwMtf/QpzryEjZFWn5fkbsvJe7vqLbUnXOVCzaKLBPknHUDIsds6i1Qqbi6TzXkGV2stOos9tZ65Oeb2TE9a3882sZqXUeCg2NBeEOu3gZbi0hxbTMDx/nn3dmco+uwS9DxXBSCDReDASvplhFg+7OUDGZSLNGG6KxGFWdmEB9pdjdC4yOtNJuUOwZ+wgkGWLGa67WBoqVdU42AJh8/Cpc2LWmztw8S+5u24Qk0XtD57yWJu+tY7pdw7jN10qt+bZyF5iN+XasLbx1DLd0rZko0CbNLkQiPP6CKS7S6PVmQwl9mfoGZX/noswvVSOCDh8uUMvkV2esx2qdFdL2pecZDDX7E6S8/MXIMhf7oJTlflfmoXBE7GsjS6S0+8egn1nyUhUS0nkVwjKjI8nQHtGlNMwiS951oM9C90vHP7YmHSRcRGe5smiIJzMkck8TRim03vEPNBrUNpYSm5TJcRlftESFy0eijfWqsWf6SLxRIcB1clbde8yogoZcuNKGF83JmPIlTZ7Id/2nQf5l0FDMLEyVDwEqlCyMWZs11jtSyVCRZo1NBmJp28EnhYiQTArJpgQsx1XMh3xEKTrkQN9RoLABIIF6fE7EsQSN0+LhxGXaG99F46fD8cOHrWWudEM05cavoLlE0n+IpaWBlcXyMkylkQYCHhgNwfVXJx/yX9Fr86/Ov6pi2b86M/hgjuzATM/iftZSUyAJfNs3ibCAHrSRoBrpgcmPr/ihBO7QSNrlPs7qpwr0XAoV2V6kPpXaAOT4FWw5GHf/GIzbfs4XGdqIX3EfL1LJtp+f1KDl2AV5rge/8EMz2tQOHzY8lv29WUhePcu4+UQSWipTNnQk2BCGVnEQSaEx0SK4uAd78As3/lPGeMQyziH7/wpXeiJ06a+AlvjOMsc8YKfkh0SikUUK7XPkXg8gczGxrdi/2ZhSs28At4ZJRH2iUPLOSFW4+rglZD8Ln5FqCMB+qvU4kInFsMx/8HgoZYjx4Bv2s2YpuluUKiEU9hzz2HRVoe/KJBvV2HkNwZiCUe0hrgazcURT4aiQZHaFFl1PkVGZmXc+HK3BuEUErwXJQv28anBeKJosrKeCMgusLG4xFuaaV6tzmuUuJF9SPGB+KzvjqiJ2xhjU6Ngx697a8wZ6H+vI7VnVpSmiHCmU0af6WFW1fTT4g+xOjHioGOyWGMzRC5iD7yNRqUm5aWvda+rFoGwVPEHPUVVvUclFV/tIV82SHM06+Poypxst+jL3wtnJZikMbpf8JJsffen4JGjcOCgoCrF8618H4p94WEDso8GjPhYQm0W246G22cryemooZ5NzyW80zbf3Zsgdh00UdpdxolAQwGh06MbHJysOzcPEOJr4VIilA5jc3FlCJ1RXbAqP+dtOY3JeXaxkQpuDUvJnAisbOOcOPuQsKBl4KCWayYdSQpwgS8WtTR2atJu6UkxTN4bV+UDXN49ehabMFl6l7jfe1r3bDvnlgnhtXr/O5HX775/zNd7JztGehOLvkviqPNc6qhZ9Iwistra8tb/xoNHzqv3nnY1h8flYbnlOGfrlhrKm5qCqPJDn+nguV3muDSo71ErJaItmmLCxoqVzPcACHT6seml/4vdADQUo6U88ptUrGEH0WKAmaEw5EvT6vD4bsBwN+IK+oEGdX23rjWCH19+OP8DTDeudfzSVf3gj9/wxgI6HBRuah2WGVw7TUv/75+hQtZPtxzgjraOGGtrKY6IOqfuJuJFFn+ruRXlkKZ99LL1e/bV1yFVS4fH8++duqesOvJRvT8rdc/CfOJllL70+fKnm22HHpBh+CANoaux8mKoqQ9XVRUxnqizxUNl1YsqPVLWn+0UxYWCJDHYzqVG2LTMncuTHXmK8i64xsWcit3gDY55jvpeNTXGwi0od9qHEtXz0obKwEDkbSiQF072vDJOFQccU4lvrGMVsplN/uuubA8nwN0pQlWAgmTwd0F1gW5MUhJ8iHKsffNXC7q9wMhqLnUrEm1m2Z8fb+yOWi06L0ypNdku3u3hDIXR1+pw3hfizhGaiNljizI+tMCQSPGFGls5dye6aSLAmXM2j7YsD1xCUHRNiz5udtZeqczSbbxqol6+E+mgiDtSKlYwp4j3nCXhsjbYCFWFf9R6MtoruvOrC20yoCHmr97zNbi05yNc9t4xBKaSxfnmjgzyencxRM5UORCIsDBL7VRYIhdJ1TkeRyPhmleR5k8MuiybEwwKhOf3CtNMat8aJXqxdrzFmkJ1PL1kU4pqtdcHyo30+jLnrDdey4fIZRozFJbbj8FbB914ffvjRBS0Ms3VDsb2CgQdGVsT2WXZGCm3lEl26cNhF9SjjPiO0qLk2uujQlAAGlJ8POf5z1EBElVNAhHKMmrMxw/2FxdY+ltegu9CgFsXOrN2g+IVx6MQRm0F9dqVJN6iOifws0u6GangGvwtcZQB0UNgjUxVMG5tGX2Cqs7PWI28um+qEkonL8XOBK0UJuwJmCOGKSp9Xb8OoOy3qMz/KQ/NiZ6vNClkYMD2ZHRfSsDqMHtPlneEEt0JmGyu6nKY1plduzI+iBzTznQ4EU/oqPGPBCdUkUaeQZlIXjMN81u+EORTcR0dgtQuupx9g8H4HrBgbsvOTDFyGYkCHROyqj0Dx0tDNxqympSuSAasycjwBzHc0fbW27Nhxikks96xIrW3SgwE44fl7DzX0rO+bQliIEw/k591wMfBDoxyhXNtIbnBW7HkgdQ2KA3Broju1fG0dY5veWcdwIBThefJnbpnW2wmfoelq3yuMGbq4nt8a1PYtMywwmBqUkJ2vPui3IkuzxnzgbgtBDPn//ZcYM+NULIwPKnZyl15Mn25OntpLPA303rjyx6/89AX66f8xEGKvFNO0hmjT583c+MFWE8jrCdgduhd/FomcDsS5b0jo22Q45T/vFDun88NtaC71cjs/jNZX6J+1uImWaQMvc4ujzgtQGSNI6uIF0NcGP4tQIB5PxHFWGKaYGnXTLE4X/1qbIYyON8AHo8rs48KV9OlzfjaQT5Q266ih86y0xHuhFu0sQt831SPS8rt4sfvjyirFwEuZc88DcSJLrkDio1c41d5R8eF1cfEWDDt37SYLm8YBAYiR6pBXEtqP3+7FEnSoMc+swQIXjJ6mQMXULYIHJ/YFTAxb+kSNiFdRatYEueuo7fOspjLZBm2yDXyy1Z7jH+j2xr7yHlJ2MAMT4gl6j/p89hKighRZ0XQhNUKoSggWMDi/9ciR61qSry3srPVjpIRHr6SR9dyjdkow4/A5xME+Eq1IS8tAREjDfQ4vZo8lKpNCp7DEa8N9aB8wlZVuL6FFWUooQz06Bk/ApLbduxGVxtxeghCpsqHUtDxD+u6LkhA0FAFjE+KwmRVXOUuB86idjzOdSNNL5LrXejCTDkv6pzslmYzPrdTpxpfwWTQcE07ghcCUWPbcwzFKw8B5QOoOv6O25M0sAEccHmKTaFNji3OqiSdWokmKw22MUNfSjxVEAtxWDUdFSwpTlUdemr8tdlBUWoZiFTq0wITWOIVFKJHdwgZUGn0qdNv8oAH4Axgm/wiABQXaLr66n1gX8/BhNaTKCX9FlbtwYo9CltgoBThKBNP92w7x4X2EMlsqV0UVZvTQQjt/ABuGECpe6AefWnNTvTI13ehVDPxOc1AjD8EEYKMBiwm7lQbN4iCpvQDDaJicu3ZPGVu45PvQCWqf0gMhodC1Lmfn6NipB0AB2BfvAWC4S80Qa3gPEFMkC1LfQzplGsi+4CBrKAwyNkftTH2iO0/7mLJNdgucdlJoAu7ONGmMq/Musx2ZY9jk3n2xfX7nzYLLW2U7KWtYEUVDpV6SJfvP3GIQ4zMGw5G4pOY9YnoCuqVM2gKjVB8Qv053sEt6FgP0LB0Cu49x/EfmKUoy60qtznuiIE9s8XfpC9rWYpRR+DF+ETEpDlGmWoQSBoyGQOp/AU+ZvFrn3KXZp68d+c5O5r+QPeKt+qgAc87paFOglrBC1kZiLRrl5S01k05AkH/VkiJOhn6fD4bLLl1wM2IK6K4rX7X4sZFPKurwT4m3Fsi3WKP/vLcU/q+sutRXVgEUXlItqamCopoqKGtWy7DIi/RxcxJWlMbDCCcYKAws/jG0eB6bv+BmlYCpMVVKCi0fQyf6St83XTJVam669DH0qlYSrmBvbA51LleBXvHtBfcRPjb3xwpYOCBYMC+cc3PTad6UCs6qUmObIUAaH7sIZn6/r85b5qv1lXls2gTYahG642m/pc9SIH0YxWpeO1Nn+h11+DB+jYqXv7NnZ50HFqLW62bVIoHQp9FUiPqmnmNAwCKE9Lo2BQ6l+JKikKsH5BM+KHcpXGcnw/DqQ97E4cMfKvV524CvzkWb/Pw9IEegmpACo+aPaD26mTQVjb+UFtTKvLsj6gDc7FQSztpLcrb/ttRqAHiuyYZfcZgm7MAT3rq9JFrjdL6NjD5ULRzzqkjdg9YHtjoeQjZ4OJ1GHFFcNv6fo86SEEWUUvATPJ7wsG3U/L/SV/c0fJViP8/m3hyPpktMpxKa0p3dj7FPLD7bjNS9ReZoYzpSML+4xVME5kAbr865+9BV0aCzhD4yw2/X+xwQafRIU6NiKgYnGK278BRq9mPhaNJ/6Ij3EIH3E3YJqpc5N81423Vr746Pe+7Uy3PgwUm1SVdaotEA6sJzVLlf2k0A3IJEm24ceNSxsU/8dAuyKIUqIUCY2UDMI37dPU2fvQcnP5sxIZJW46VR9yeod5gSZlalg4LlQOhh4kom7aKwnW6W25noaUM9+AVDY4invIQlIGJECeAst9NtTPVXS3Dc297jp1B3eKWNaf3+M5s07dlM5dAJmBuS/gzVsqFiHuTWBzsbq0BIEVJlE6KAjEZBK79/MZGAvLFsegF3LqURZQsdBp60WBJAJCPt5YAYVFUNVgnMbOp7/8mzZz87d/Hcl5+dOXtekdHBTagrLsP0GBdZ2r7v/Ua5Dys+972twJB/oYrIrqShIu+VJaSx91uM4R3Ovy0hX0P2fTD6wxmhieXmEB8tSZMTLBcF/Syj4JjW3ByG1+zm380AzF7yFK4MRCqOHijFfNH8s8RGWuywWLABJriBE7KzpSWVJXBzK7f9SIhY9vdiEiKSUrOONJaAU9VMDsK7hnImxNBkJnr6G2rSwaLKilRYVx3YIfFFK6mVsDrehrw20Jpfl6UTf4xeEcIun1u1f7Eoz7gMSZpsxSClLI+HYYyG3BuKI6I4lRU7O3h0S33ty5d4bMtc95iusjzdytVOrLLhOGIfgRTg1Gg8rYyTxFDWEMF8sCQZsgGoKhZS+qZpoYzRNC0SxwAC4XI51Mgz6YBNq5q02jg8/poTpXDzGJ4/QdKJiecKCggxlwFbccJrDuKQTMpwFSkxm3h28hWs85dvv/n0szMXvz75nf9HgFXtj3EW0J0lFFMd7UiUreaUd5Yi0V1b4fN4SiNXap20h6SRFXmip8Tn+YitGDMhKPEBONjjUo84sPpray+Fb5emXrAU8X3On0rxNuTdDg05eBKHhYWdzXH5yXp+emUvvdFX0s2J3PKMoTvyy8MsBVP9O+s3d9Y2qFPYt7zP0U2HOPMUQ3a9XpVn78ttGCiP9+mr0fpERXV7HyVZyT/CGL1sc9ybhZ1UUlFFk2ahY3FQ0EU4Wc+7GOx2kHsegyN6HEoLb5RpKV1AqTz54LP//V2Jl+aUfz6C3v9vUOdrBOFAL2BPinOjnxPqxBVArvNJYSNrPSxLw5zNpCyApKQm+ZE2uIS9Hg9FWXko9j2zriTAHPOh6AaQamhi/fMA3TwLASz48hpmIdDAWs1HQHElKVcIwW8e8xKsLmLIZUNnvC04hwPPqTOg9/hkn6w5KDQhRS1E534VvGpX2PTUFEUrzLfBKX3FUnnCc/stHYxZYgl1+jgnIUBzmnit7BPmSig9WGOpC6iXSmVCDKuUeKsIdCj4nm8rqSDYYlSB16vQQu7NujyxjAGDflIisl0O+3VHUX/x64rx4ldvzJJ9XpkVoaMVlceMEWc93oi38nghsw2mlrEmjzxkvgN4EHV2fMXVl/LdDTi1FLlO3uiCLYbmXbpz+GvrEEbfaJ/P33soLq5jiGwWuc/xdvIxuvyPrSghOro8lFEEtscvqyZMh4juH5vdlH0d07RqMllGzsI6yK82AHnnn40pt3abPkfhgSgOHfjw9g4kj6BfQRQg4/LWeMJCfekffJXeoCdU+gevzyN4jroZvAoqvsqqilMqmArXLpw1WqvCHsU4+wzE4mxnbu6auDorz99kRAPsKLLw1k+2KFEiVIR9gUqraRtRJQR0RQmDrYcY9exg4kEyHCGJ4vhALvusBAWL2WG4O3IL08pXegmj+lm3oiiCM7yz3r6zdgfDqgM7wmaUe/iMqen5jCJXdDkmzfYSl081R2NpxQ+f2wX8Ea5z5oKm6Y8RMkr4P3rCXWxzCRw+vFtbTjrT8kCPPDTOv1KiB6pimYMpAFB6czmB2UIP2RhQoIWhLii3ca9GPKFj1R5tF0V8IWCxmEaJYJTJaLIsZSndNvw4so/0BZBNLFc9WxQW4ItvMLSOgIM3uAXUKsvFq2NlecuM6ySKQrozC6fTYd5AYvsyWYEaml1fkUemoFkyw2B8KXyM1ZfGxdUFpuXkzRhEYw4mGzPwpFrgCJcprGNS+DsKjlm8y0As9u0lP/oRcqxcD4+GGTHSicDF8iNiDTf/jkelVFrkEfgSl2qxUmkab6pbSw5F4N5lOCcMkdnI4HUd8nnBnKE5JiFAt4HNrIN4fKWaBRIs2j+PEMPrwQi/SzSd8PBz0/Qtj5EJvIQ6R6rDZ9lknqXNJJuUSZqcHjD71u0lzjFx3YV+btQRKdpxKk3a7HJvxpR11tc9wttxq9p5NsGfTDNMJrQZtvgtnt9Gu2wKwWnmbIwl3Ixfc2rQshSVXmxKIhShJwMEkwkFgsm9gDCpwHC4y1HIWhKTQdmaQlI6Omv+MSV3mDUXl5JHy5qvSkk0pWZlcnN9FEzQunzJhBX8zGhXXYD6sLLHyJBYDyRWUzlO4T2ACSsRmEiFSayG2P5a7JlQ95lisGwaK+uMbzbroM8I2qlIYm5XVWSBGVeZcRLKPFRdBBdssLpllGbOjUoLQzmS+7blQJrblXPhCCpcSi8m2eHkHeuhBo8cZsm9nM6kejx7pxw7GxvSjYGdNWSoaXq0ttSLBWZQZgXVqegPKqiCbIwkENKPEerwMQb3MMQgjZAzDwQF/eiofcvooBM2OmVsjYF0KpPBlOyWSMWNPIojC6blZw7yLFkrrKeLZZwtbYR7XkArNDYjrHbCD2V/59No3MM0GhVAP0V/Ivj4ErNJxJRrwGYpCSYJ3bMeFHUrdINhKS3IHV8cYTW5TxBDdu49MAInDmBuFakKC0GPrQHXf031LwKnfRM3DkvuZBaG0QLsVxjG+Q47DwoSSefmHgFHZisKe9txi+hR6rqoMIzqKjLttL04jLhhEofRB0wgpuy23QViVhmTaYyqfOmL73RSI4CjqZ5JuqSaVSmQVbeeQeGd/Lt9CDIT6M2+QFYWw+qYoGN9YM7Jv5clYKf+wesFfqfatJZ2SjzGfaJBta/aC/87bjQys35RE6jwVfiOk8WC1iFSocjw3et1oMMchvn8O89/YokNtg9LLBtTFCZVR3UOxvI8gnJyps1hx7+whkZHlJvIdZ1jhzXvj9ayonxxyM9uot0xHYHOV2pUXd0x01PJ3HaZ0cri9DOxfTa3Pfz/2HvzrqaybVH8fz9FrDOKJJXQ2pQHKjJsqvEdu6tWeX+Xw2WEZAMp0nCSAHrFMUBFGukUFAQsREXQUkRFQUAZo+43qcreSf665yO82azdZieAWu++d8fv3FuSvfdq5pprrrnmmms28K8yex1pB+99HBwxT7k3m1p/q0w/xePy/R5kTi/gdA0sag7THaz2K3feYSqJ2XfEbWzEaN0sZmsthGbIfeBAfn19WcFzsHBlsTcBHSUdNrMiQAPmEF55kV7bpJAA6loRtxympZKMb7VUzO7VUMF0GcJeArZpnZDMxSUU4s/uztyuvd/vvCXaHr+h0naSPeiB9zEPc3rgjcrl+D6LWRyxNfimszS80yI2hgwMvliZF7atm2xhQ5zX2aO/92BeQ9Eq8SJgVBY+lCfbUL77Lspep114xTBPnK/Mi78obZz4TUIa/m7yJ477ga/SZkuPZ5tajE+S3/B0Op5Un9BWixLbi0NerD1x2mebWNN/wevXshf4UeZz6Rnr8UpL/U13QTAGv0iWWa1/qlSrHI37G5KJGlGkttr+NdfxX1Bv0vztPgxkcr7pKLAfFwHBXcCJFMQUfzhAUsq3AQCXvsL7dsxtwAj0+KCYcNKo0lDpAfnF367n19PwSh+wC9OOxa8wQyv/YvFZpOSB/a0DlXwdcJ7ogJNDBx451JhGWltutzZffIRGedHcE8YDU2cxTxkKZ6bOZr52OHCZIAAqxDPOYhgVdquBjUKBQ77cLqo5hX2lDSooTbrlgyGIvfWTpv3kFNmWr3oMfesXPRx9DhR0AhPZgkV6XYuVz2cLLLrf4uv6dY4wsHfbacoMpAvDUK9PgU2y7hSZIjtxkTNVroBhG4+eI5niLGoefYYVIiQ3O/sezQighmsZrsR1dHv5p8FxgvhtrRYXNX6wgIcjCKjkaGZ0ctPXoh75hIRBVvQwmvR1KcwreaA70hMiKy1OtKOtid8Y5LtQ6G02hpV7e5TBB+nF2fTIdZut3Wi3wB5BF6Pn/I3MTnEtilVeVCSWslstwcuPlPGptfnsWCecFGBLYbcrVHmRWr+Us1x5OA81OpMTEuXeJw4P6/RFKjDRvOhH8tv1k9mcVpZv8G2K1g+37Mn0LsGexh3g580R6qOizNIHcJq8Y0Eu4VDerGjXVJyOAv1LKFmkYRTDAyA3aWORR67ZDEfvymY4k6MOylb9lgHP3ruPOUjpDXcGvZTxFaPD45AH+1PrK8ovXdnOmdTmIlTAl92DmeV3IMil1++q3TJnFFmqfRW23RIWodvsxIy88gqlyetTiMjul+T1YWiBU06qqB3A+9DeCXSO617g+pwhPPV+Gt6LwXOkayneKJ2WQA7TNmJrvGtTuGxY3rt1LlJUdEHlj+ppq6hI35iAZdLmBKzduDlpjnS62QqB8UMyEvYZIFITQLh2did0wL+/ojzwsVJtATsUzHviAIE+/XKdL7PSfU9gsXIqXwV+b9zB2XmH/q1sLmJyh9SSefdt22SqvqG+7MB+22O/vHSdQZH7XghoJq+h48/wwz86u1j8hB/M31i9janfu59xBA0Uzq8uMKypVTEePLXMr2fvPtLaRE/MaXTvxKQf11/xpZ0e4MFjnC2TABdpMYjxH8FCqV01GF2kRY9FZ7p0IfaJkUc4g4EVi+qULV3Xjml6U3xKg+HnSYyiW87ZStOG+NUXGqT4Ry8hfQ1gM7QEXHqLYgkUFRmzMh/0lZe586+Kj6P7wg59q47MygKTBFOUMn5fGcTcQ5mlq0j0bIalbaYGaLX7Do1m9NGZw/J/IslgsyrFXPhoivn9F9Jew7Ac+8oAcJfSewcXy4N7bgqRYW1/W2RSyJyusI+K8LYQicNpAhy5ScMxscb2vEHQxeTmAtp98N5ulJH44OLe0olFdSx5jDBpc66fccQ1csE20H1xjO4eAZThF4BuvCm4OSEaMlwIWKOiuLSd8uO2h4+wuMgT4cOjQYJ0DGShzj8KqBYacKNqEM+7Hn2v82hLHo/mec7mYX+7ejRPtLboXuln+cHglR6OBfTPx/3tR/zJhPGzv/2Ev8UHKxN+HeWo/Hh/ojpbtJ8EZPhyg1jz9db8NWdlrnN6NZrW5H5TI2uBPJn7UQ2GBSKU8mpdeX3b8p3iP1Nd+cMNyzdy0Ieqs5253+gYy1dk2KeTxVr5ejd2YV2CBVXfQvm5RYyWPaoL2y31YhVweI4jHXQvyA+uZse65MXJ9NqD9NomW2zNKjNzqQ/3lMFFXW3ubw2GkmZvV22ezfwxETZqxkTOEItjCYCAZKJnAeEFeFBc3zg9ibAxwmB+Q3A4oMkba3Lv22zXG3mxVzt6mVN25PZeXI8LA3oJ2qWAsGiBCy9bwbC/RkZtTNStiXlfV+zdU0DMyzFn31a6tN+nB4n/9zwFsSj96w2gHrLAe9Alr14lsX8y9a7P6RELhuYbygA9yiMg792Qu1fgcKXcm1XuWALCcO5383jhnZYBPtCaSEKr1vGXwegJNAelJcMI17jPaX2m5ylr0uMrQFN/dPYj2V/v5lMRptpZvULBMm44Sh3wVd64oowPywP3UVJc61H6H0E78NWQYh63N8GCjgBEwEj0gMJoduaPS/6tR1GM1vdfOJDl+b6oyDemuERz1SbFk6GAP2wdo8AljZQxikNbfIeH1s4+efZXHPjS9ezU23OxZikqP59QZh+iUDe9wItNXpyAf6EBZfytvDig3F6Wb/am1h4dOiYvzmYnumGC1BiZ5iEfRW6OFKyOeEcO5HbXFuhAbplgw6WEUJkzleEIrt8lvweNyhAJ3asm72/21Yc2YxGAWHhJ6s9qhOP84V72ayFCTfVMTCcQ9gZCfD8Ly9jHm0hNIIxZ7pDyx+9n716T+++n16/LvXfxuECpcGHt4GlDnQSMXza9lp0Yyfb04+mzaht8LM/2Hfirv2Kv37x9N5QfKAtU5TI9Xso8v4Gwezt8z+oAU8NLHtC/IxZog3ETl2GYgpJ+RbZDiTcohYvhIymaAnbZ5FTFklXCtTLRPfv27Kuyhpb458z4TbruX5uB06DyHLlEbuo5O7ZuFHq2DvTm/9qvR+nTU1hxbjmN2TLt44XYjTlmA5n5x+kHSxhZ6/Vt3mCRE9xcSK12lqKuZ2pKIz3gD+mhnuzEDF7VjC8o91fhPZxgDQGDdnYxXjiCG6lr2RlSrGk0pO25rooIscA5Q3eayGZZdP4kiHzbvwX7i//AX/d/rZoHUCjOMgdfaNHhFtorgf/EsZZPYfgu1mK9d4m1CFkzJkTBMHIE1a4y1qKaaLpt0pfZLGE4CcaieuTnba9kLSi0eUGL5tTLZr6QQ6B2sLKDf61nBbQTazZcUHOEotcYZgk1hGHc5jrnlnR5xya2pNGWQiTuxGyLL+VRVhERJAYbWhzlduJfCFNklFoeqx5KK6/w5vl2r+6s9xHbloTjAxIh9qJSj/FbFL8w6nNYzx77GImmPc7CU/JmDDN665kedGPRen/joXjc54J//BdLQgn6i25tbMuZ7nsij3bhxaDpRSXZIuXX0xQVXUBf9fSTNaf4CSzJqWlr4rEE1Dzpj0ikga9xpjaWUx8eUhrGGXn4BiZSXL+eWh9y1uZaPMWb3ZdywK2JN9cilPi30tZQKp4Q6QoiqjU1vLHNcYt2UdFIUZEBSm0RRyOcn9Bt/EhKZ/hSddmglPWHw+ebziYbxD3ooXDY5S6pv0jXnnRyFLe4YelkJGF3cryEwR0rzcEkvdBpO7lkYNSPR/Mgizq9FDm00pne6EvPdylLy/Jqb/b2pvOy3ZFTbVSLQCla5FBSWE1tLvv4jrz6HJ2/ctsSR1TRmClgpWgPDqDpJ8sYu3JkQVmf1YG89xB164+W01OL0KpoQY9xqYJDw5UX32oV2SBSuX0X6jrh2K3OqwO9PM9iMMzDrYmLrnjUmwjHkn9TD/1/ky5itDPsBogKG4c/1KSzFhqJxV1YLOQrqwp9Q4WF4FcV8njcl1CfgC9rQrVAw9SwHi60Rv1UCyiJR7XklMr0M/nRNbQyUGdXLykucP0E1qn6n6UAIBV+uzRycetQ+REsf+gbvxEuPwFGn5t99KXGH6pFkoVnXTHa0UGPzrqg1IBqJacbr1BD0VaJ6M6f8Gk91viba4uKTI88QLIP9Cf0mipgPwNcP5vR9bNAl18d7M8WtPib2fLCgpOfESeXdxkSe17WpzbSDPCcgm3WFWiNq/Oq7Zyw/2IhcfT6Ar01lOmnHB2R5BMuADuCca2aLctEMpB6IB1fHkKqytOhyMeMV6vki98ap/Hifk05Q1SPAxc2buuHoNYXJVD1sfIKgK/kT/jWEjFdHZFRZhQk1dJaf1YKH4kmTWTF5zIA6HRrfS7DbtawaSxXg+TAIcThJ3Yl5pj7iYfaTrUmC/bFRbbXH5fV+oTHPJ0ei27V57Hotrs8FqUeefOjn7v5O/d0NBaVbMAgN4TD/kaEgqvm9FfnrQ9pXea2WR8yNbpdR3E7O9I/K/zJ3sIpPzRVkPFaxBSL3pwkQyj60XltdVINU9+rKh04j62ICvLx+oH2puImf7wN+sOliD+PxwLNUjB32W33oGdpRjP4g9MeZwSOxtCFMBxrl8g0TjPpNNZCURt3AzhTrbzCa821UbJ9GZ1zYAjNxXH+iHeHPWt2Rom76C5Ij+Vv0UZsFctvj63hy44zwBuwDKDgqLeZBhck64mbZMnY2VcqD99R3vZ+bA54Cwz1sI4phJzG9rYXX8QORrzWUfreZXuG5WHUtbicHq1Vj9P9uSBO+pulzwbx0C2GGGNjD9/5VIjtVxTjuSnUYoK6qKjJnziH5sMkyX7KICYf8CAyS1eVGwt5ByGOdWIhWJJTe0PBC39mgmrjqaxMVf+IxWSM5C3SdOTeiH4T9tdL4Z1GO7KkHY/ACmZ9Jx5XhS6cZzXQJAWaaa+g+YN5CzQD8lvrQYoA3LBwYtre4W0tMEaqqIsjqo6As12TxZjDJuC6Ib5UCJ078tuqHWg4sG8/JmhyGW5JoU7bV1jRTVOsqgr4D2Eq/76GuKmwSa69w3XJlI1RGfFYIXBkR7R7TUR7QNvobi19LEtQu0ZW8FFdD936lLWtjRzWtJE6CixoRzKUROCy053yyCDGFJ/uY+swpfcOG0x9kW/R2w3Ctjdtc91bpcZynHyQqzC1mmbn15EalTxCS4pBRVA4YeUonhOI14M0ku57wpGVcZsefpG+8k7uWZeHX6dW+zPzt/7oHMjdqv/oBFR0Ks9mt9CE7kSgy7HCCu6ptwkw/Xm4mkVW+BwCoMVlSLcRdsiL99JPZ1SfYPKon1pWhubSYwuYTWd9LbP4gc0n2e6KDjw2zqAUAST7fAwbI41DviY5/w76jpqaZF9loxkOVl1fU3o3UVnev5DamJC7e5W+h9m7jzQvkcLJ6sTwc0xon0+Q1c5kfg5qZ+Yj0s6wog3tD59PaCmdQOqSkofaOH63KGub8mYngZ4/KbIzsBMEvzgULS9DNmIAEW2stpYMKvJKBiAgw9jLy3ic2qXdp0O6LxfSfZ8B0n0fDam96CWg9bOMawT3k4HtXkDiJAr7zNiNtSaZEKzWdp8E8iMHCLifnRIA1n02sO77DLDu+xNgFYRgAvaTQWUb1uE7sKGZwS1gX3ug5IDp3sz/9V5r9povDirDI+lHmLBH5KajnVbp65Q/jLMpLbNbZtmZxVl06Jt+prFkvBUHcaNnLf10nJOUoNdg77rYLyisBmcXIpfjAeMbZfxt+vV6en1G8PK3vZnOcaMVL5RPrQ5m3r6Wrw/iZbu6EBCq2Tl4/0fnFds8WB+vnNGwJdUHD+TefOZsJvY33ra76/xrsbumhwcz48NsnIxXvRSZCBY6TG/mYbf8qAftCeZ6oBj75qKMU8NzX8s4Vm5sylO/sEf3NnZg+cV12IFtO0T9fi9eEkGf0GF6oZNByO05p0/06BxxiCyFZDeEthD4vLYGAxX0MfZCGeiSB2+n1t+qLZXWYN/dc7XQpzjLdyNta9v4ljvkR8tSuXZtls32i+1kulWN1b84CKPFIEMwnFEMqWKbqJF97dXtv9CBac+nKnygZxhbKynWTLrfz6G+4NnDk7+x5c+owkDoUUvH8Jsx+WkDgANAdmyRqcz+rLIrt8OPTMRhzsCoEYRJFdISsqhCjDSn9hWKkiFuIe3DnlzXOL9dmkmTVkEo8Vmz8Jf9+4Pl9fvJLb5h79d7y2xc4yosTlz7bLBsrznZ5hCsChRhObdN7QnQi736xDTQQiqUlpAxSbjQbOxcW4D0C8DgbVN+bcE+m4O2MWzynpwTisWmu+Fr/346tpiFAdUGwtZCaRsGSl/7vy7b57f1v2EWn36yBv8vP76SejejHqL/n+DRbCyibly9fFQTka74fui/hU2HoiqXVi/LPoXHjc4JJk07q2DSasOfn0eH9CQ6jMJPg13nz88n8vJncYn3sewZmbFowpyhQ/BivDNsTUjB077duVeByEOqPju3/rp8T1nQllsTIMCd9+ypqC8POCutd6cq92bDMuTenM6VgpXvmH3rHRq1e+o92Sexdo2X631AwxaGL/rZBq+HpvKxeoGUoqLdoh8zx1d7z7na1+ztRIHfp0cdIhk63uvbbA1QVu3jI3eJUPSzbRJCR5VHI8nsQD8xarkdPsdeYWatqVXcH3agXrU7dzUAEX/t/8hzF6cxun1XXuyFI0hq7Qablyjz75Htq1ZLnvKKL5Wxt//1flqzW/LsMaa9xbglBvul422eii0TtDXGQ8Eq/KcYFgG8SUo4Fa2RaKKyvCHuEP/pKt2cmyctj64NUmxdYyvsjpocWAIdqo2GaC50A2e3bY6N7rbLcwwH1OcOzdQMM5x/CSfD31ay408xILQ7zyFz/B5FWjZYlXHVmwuAZLcxJbLpvW4EyQY4BdwsEkncfwLJHM8K430f4UI3QTLlXPayRRkTPvVmTTz+GZBuTPBFpn4unIL1teKKsi9/W0ltLmIQZlvE03SpFn0uzx754a/K0thvK/zOU5Fem8+H/LE5h8V2D+vfXOBQjIh9jcb5g5HOdzwJaJD3UZOAFYU93589CRyQ0WJd6eJfuJJ/W0k/7sq8WYLPeVbBrYcOozWlC2OjbTzCJQRTMrkMf+1nQzh5Gm0mXRy5HPullWDgKi4s1D/Fn3Y4D2QR+VETQTVVk8o8U2FNP4dyEQw3r+lT0l+fwO7w7w+6YXeddCEZ95/jl+R4A7LoD55Eaz2+8whjqm0r7HQnnm34wPEmkida1w208lGezSo3ZuThCWVqmczSNaeoJn+0UdIcbo3uUuJLIhwKSK7iferW+V8bU3S9KS4rx95RuGjjNReFEKYbSc5nr7zsgWXJ2i6t9Vgi+T2qifFKaboz0znOd22Z5XfoymgoJMLw2mWG3/muRDvSvm2fZ+yDRMcldEoXNu88XBEBfXUIVcoYhZtCw/XPyTf7P9VEh3tMSNDh79fXABeD6feLyvRTZXgktfaI8W9jmsUoZFCr7YgOPgESWuKSyUuOKxCm8ZNNPQAq8cWnHKsayEecKNMSNu9TUZWQokHOXc4No7fd8M1sZ9enNhzwx5OYKLaw45rVcwMkjDUHpsqFwU1eQdF08Lb9ac8c4Q0jWmMY8h+A/G094PGc94Xd3DQF7cMNJJPIsWgrpGxxmb4P8tKY/GFF7l5ii0j6lkyGjUnZQokTsaA/vD2p/4IVZeFYQkLvlduYpCM7/jxXKBceMWo3tkNNBOIxJBfiqBT/sA4n47A//oPpMshcqyEWS26PRrGkzTIX0IPo5si8WXEAIeEoHMZhaM5wrhzI3AZfOdWbSt1a4lIAnfgPwWG8TTojBVxubz1U1rLE8zKEzQW3WnbdVIMEJFvCviM/nj136kTduW9PnD5+6Ny3Z2u4fAAjbdV2dOR8Lq+t2iXa/8SbooIuc3n2nhGH5umXGb0nT31QhhaUjTHKmz2H4gElqcbsH8/X/+jsUm4vyZ0b8F7puoV3Qmu3lXsj6ed9lAfBJrTOx/H9LWWOABIMktyRM4e+O3dW7IBl3v1uiy9fXnt/pyegJqODHzCT6ixBwzk2+M6D8spcpm+N9uVASTKfLb1RfNnGGDB8Koyhpsxb7q3w7qm1xOIsAHuSIU8a4IbGbODmoMQEN+ZJqzt56ASQXLJ2OyPgydzScR4ttC2u47xdIGH1TmU776PPF7rn96p+8iPpVx+yo6t/dN7M3BjMjr5F/+U+vI619YQPnBTBZLYBDDu+m331p2eU6al03zulk0zH72JYWKBpdg3VgkTB0i1JtEgBdpmwB0Q4pn+xg4R7Oe61vFh44SgLs8q9TQIBu8cw3ZZAThoNRMg7Eu0mI8AxPK5ITUVttbOGU+7U0nTr8+jwOGwSXRm89sKY3uHMt0eOndb4E/CzWowRXogZYTWk2HBujGXWWHLjZL7uc8VLkMIP+sqLiiIXkT6BWsvcHR3qB37pKRcebxEKvxS3xwKVaGpDt4kf/AlUvHoRI25vrNnnamo76EOsdHTwUEKN0VhcOuxvNDrKGvdcdPJsrnZS+udoTLW9pwhV2KgRz5YWSVfocnqa2rTTqlBc7TJjP38KWiRZYIK4rQYvaAsYFt2x4AVewUI9GFZ9EPCHqvvUNkGsrGnsDtp2EmuxlzVC0Yg63rgITZ43XFAo6W/kWNMljVLkLIIEwmr29lv5zYCzEkPoYmLyamdqczG9seisNHAZnuZakSvQ6YGpbfE4T5w2mZ3ZAY4UADs7rI87d2lxEGl4KLKPcrtX+WVaW7Xxklhr0l0o0aQpAi85VwcpfuypYDDhgq3ey2TobfInfoiFL6rECCCcavbthgI5VNXRAW+ZTKU2KX7Rbrla6ZQJVPPulBoaTrT4oJlq+xzO1EHLV4L66iItR1qT5szQkRYNPPQdO9Fy0EeNig4C/uj3Md/uWLCknskI1iANCf5CTeFGC42fu5D06aUw0vYUhtnSX4H0BL0UFSFIBgr458ytIQdGz3CkF16D/MAUUcqRyTCU5vB9tsWRH73MLM9lHw5l7z4hIw2tNZV0KIa+oSkmpTy1XVwcwzH2z2B+RoK1IRT1OL9knSp/4veBOIb3+RLXOzz4o4djsQgdaH/vmzuwP31lNX1F9Y6jw69bR8zh2IUtkghYDmtQRyw3oYTOdvalVp/jDV4hW1htJQIxIFaileTrbDIetXGv1yJwGyYPg28f8B8oc1YySg76vt4HL/nSVn+JVmpQMrhvbwNe0zQ0+Ov/yvFnc5TcCJygEsOdQ551iwENsMIu124mGZc+y7xmNPpxu+HIIm61C9yxcKN4louxaxavh9YEzA4mUbJeqBAy/AnpoO+v+2BdULUjlFhZc9DT9wa75E4Opf+2GpQwcEJK+kuoDYrdIHAtmq92uji5GgchF0ZnD36R33WjYo0U3E777QPIL/X+rtOjgufWthJxmUPA7DKR7A6QFWjyxyMmZB3BNznIonL5sGOHG8CKvDgur/amNu+h/NL/KP3sMSDGlZ14JZZS4QGrPbLzhmmwOxmg1vgXdv1ZrSoc6aGl1LulUrlzJj22wLFweGsxXJ5Z86bFo1sFFvA65bnl7ORb/HFvJPv05p8RamBbkQaAmUYNAQbU+AJRNa6AGlZA7Ez4QfcG/NiLVM2s0Iabj807mIXLL95lXmKmO7LMG+qCg/r91FovvkByFyckIbo3hhr0+xTTnXRFWUOZ3/Zy0ZgbY99f9/orpKo8ST1UhxLg0Fa/b7tBYFDW+VtwgMms/crWhy7l+WP57kIp0LrcvVKaffIsO3ofVzqZLmKebL5zNDtaexDbJlk2WuBUh9uA6g/OdI1IOReDGY3anO20CrnwpyevMdh43zL4AH7ndwA3HfnEiqDAmZgYzqAF2uX8OH0saYc42/z3MZtk85Y9DOUPzlzBhrbOyt0suSBpjT52MJrloRlYwVxCWNDc+AAbLi92VXTsw8otXPXWPCVy7Z/SKgHDdlDO8xOYQenEabQFpo0b3pJIJZzn88s/St88grN4Lz3zWhWAVNEn0zmut37itBCBUa5DWUXuvZ5PGILlI9rtfpMee6VJQ9trUFzBjbyQ+xfklTn5Xr8ytJJ9uiT3Akqnt9uMOXk97EXb1FV/1PV5uSFrCalZWGUg/KaEhp5kjv9fFf5/jSp8l36soggo0agU/8gou18cNCTNwiPj8frwlmFwvziIC3ZSW6m6TjwQbjsSi9THqp2FQuja4yY3S2i9LqGrDWtXZHUBfDwci7YmgD17DnxpMWYRT3mgYF9GPHNC5VizOQiAeK/mCMUc49NLpXhTNz5cyvHveXVTQH3OiHGbSq6uZuavgYwD5R2esi+d7q0F9+3dl5JayCOORiJIUVO40DFp+5HHvoZN/q9VNtERnR+Tri1/EPnfJ6cRSamN+5hAAC9A38O+DttjdvS53LsO7LH8y0znSOpdN2beXR1MPxjKPLxCWbENOOeMAsCYDXG1P+W2c29erw2rkNQULsaoMl/YqECtgk27HuSZJBdNZZJIlvCbjg4MsIVBnIyygaUZP3IGNmFg0cfYDr+BdrQTq9qIKlE4tdCr+ghYYWyjxDWpbXmOMm9GjKrj7PR0+tpSeujX9M0l5ZenFEFUnwFrRxFEpm1Pthcq+3LjvDJZZJ6OZhY6HaUO5c4T5fZAZnHJCBO+XHmpwDHw+Vj2w93U2lB26mnmWv9vK3BC4rz0Sl9nuveliHf6sf5cAcyYhEGw42E4EtrFMbXNzp0TrI6XAF+Kw5HOuBZ4uJS+mCQHSpzGMoMyMZP50Jeen8iOvv3P8QpP9teJ9NoLzNd5l54PlKlx5q3JU7StweNjfvEn3Z7+PnmLYgdbLk5Ta49Sa7dYsOBh/Z+4Ps2/bRnllwZ/ABchnUkZNuP28RE3sDqu/5vvYFGScxCuc+5ibWA038YaInglYC841IoZ2uAky/HUGHHnQhEp7r4UCEv++DE8lQK7Mn+rMj75oq3hcNVl8QpbFMlKDX0FY6eiEnZ0xA9kqQaAS3I8d0ydchZq412wv5HzpB72N0KXbm9DgmL0YdWzSXoTjwV9QSkJDPBMLEhvUEoJRX0t/nhC+h74HzwQIx5/mx1fpvzpqID+zp/0lcq/XMneGk3feaVc/VXkbIGS6f63SmcXlaRL6IYEGlBFvvGVdXRwTfclM7aqgnF/u0s796vj1XCo6UzUjG4NAOypNikO+5V00CcS2cbqfd8dO/tD3ZlTR9WbImO52o4O/XNZbRWO/BLAA0UqMQmZF2CojNWXROFHtLkytwEvKtSghDch+Y+3VZZ5w61xiX4E/OFIJUF9mcHeDY2XcNs26rztjZ5DVoaSmNSOAD986Ni5s6gXDRrs73U1vuFquOEw1INDsRgxVcQhE2iizRKMr28H3C7Vll9t7Ef4jQ0matSq0VpMe0x3XKEkuzDQ/YH4ztPe1FaMrXyD02MZsGj4eMyQxug+h2DWusBkFSuv0JRr6T0cd9mRVu6aVp4/UAauKNNr/7XR5cyHuwKQ+xAoT7m4Y3RYMYKw5q/rKowSN7TLE4dJtloDzRd9OcFGU6uj2dubbqRk8bskEYtIdrFFhUrtgltTmTlh58NEWMMDcE52cohd7aamPQmLOu5ziWrmNSuUcqV/T3xV89vK750PauFXqbumAgN0K3eXtURP7cdjgQqfieuTQwopekrQt3l6AQR2sbwFrZyOxcIqudBvn88ZijZI8WjMWa39Uh0xtCKJ5ovwGf/N+RQPNaBNKv3J+Qi0GvGH4bP4AZw6cYw7Oe/HIHU8Crex61DibPNFy1fuOZQ4A71YPnHHagdu+p+4cZESPtzEkJZPRQOSC9a6SvlengOvOv1egRtRFTmCJIUrjHfDlPn9xQbTt7I6lnm/6HQfFFdnARA7fHHSrocj1QdAdvJGQtGEnsJ8r/EqTqVFKPKVS6tVVgL13F+51M7xxb7KchqPYM16e2Ve8aoYu7byb/cl+C1daPK3JpK4R/BWUWVZ3bD8/G2S2GMaEpjqmqcPd6uEx6Muf6jq8eFw1BffXmjx+AC90EWL+u4nf5jfwa5ZpbWTDDSpwWjhG4OJhbTcIdC5053LZv45MzLjqHF6iC2ew7vfGqxGl78eZy2plxIUyI8onpps9Dj/9j2K0J0bhvBOAiQ3eTx4uCiA7XF++6+nRd404i92MAx1/T694FCu9st3pjED2+Av24UJwMjtixmhZaZsWOzUmIM3bDg2yv1TBu7aW1YKUjnHGMhsTsndc46KvQ55aRjTIVxfkQeXHUeOim4sDJd7RHo1yCf1raEwCRlnSOtVQELZhkBS9d8lB3CKFrqLKWXBFyf2U6UDhBDJE+O5+ywEbQ2xqduEBcykrfF8vO342JbItENrCZnH8VBUSthEHdX3O4vRmh5ztJktUXL2x2bdkuC4r8YJp7jM3Kb8bl2IjgbFKaW+6X7JHzSzbcE0nI70r5t4s1lr2Kb27GibikstdtvU59yDzDvMnvw7zB7bHaZq13GxVhkJ6HgxM2O0sKeBmsfnUseljQXOv9m7C8qVZ/LaczjZX3mGnsePnqQBe5WGwmJ0cObPTt6F7/K9+8q7O+hpQTcL3Dmq13N7gHXx+0QXCGyptZvIwKCLzpvZlxvKy/viqsDaC9T458zAAHcGACpvXxnKs1UDXr1uwmJDuviVTc1wE4PlSB+VoQXgTXi+H38LH9Nrj3Uiwa0E5MXe69lbM04jHvuepN7fNXI9alZwLY8T2R4gV+ebPDbklCuv5Pe3slOYxBDzqwPDLuWDjYNzrvzROWA8/riOHK3Y2+T+o3MQ02quz8IDIDG1Ooj3PdcHoZw6UmZo2nJT06+oIItALi83snNvCFi9JF+D/dHZpbs+GG6TWcsjMqj09KTeLSHc7DvQ91B+8U5eG8uOvqXIMAgJJ45PrQ85So3x7h1qVLCpzA1xUZhZXEqtrsGAM4PzcncfzHjm7ofMi5cAYfr9CAxZ7r2rvBiG30r/hNL/xrHHkVp/n371IdP3ggunH65ARRoRm66oo4VxZoZWlNVuefA2mtHcXlZuL/3t+8ziLJrpkpehvHoFtl5jAjpdNGBjGF4hKlNVr4y1ZxPHatAvNc17boO240JPYrvFeI5CAPhtxbz/N4jd3224oKSZETYxPMsqe7ZOMl0xw9gxLeejO0ZJgMaiVbOEAM0HeyhpAD6k5Ys0EYyYb/ZpNU+5kFe0RTO1Ji9OsjV1en04+3QAHRsX8Xbco604lNWcDhJAelPr3cpAH1dA+6oH9+Thm8rYB45AlJ6+ke0ZzPYM42Lomkzf/QDrVHkxZukVYFP6NpWhudT6XGq1X3DAsbdAHumxGZSNh4dx5fFa3uxJL9zgTC+oNVufUKZ7s7eeyK+eATPKvBlW7g9j2MaxyczoPWX1Bbaz/By7ADhpJShrD4DCeP/BrKxTy8qdJUdpan1d7p8V0ZYoQZRyp0eZ/hWv0nrWHBUH8FLXUYPSS2vitD8qhWsdqdUhxzc/tgQBLz/54yG8Lj7oEAuPDmAwAcw6MOGqcPcdYszKwxMwtD86rzg1MZlvCn3Hxez9PaqfckHGagKxvCQWDYRDgWafRhpSm2rV75PaSpL+OMhZFNM+6VYdBoQrWmv9t2FfsoTUYYlkUZH20+Ws4awdUKRWyJNcXD0SU6ZBflWCTgdJOGfWtyYll1OraD2Qq2qM+GkAd4uO6+PFLVBK7Vuto8mOh3OEx/hh1lLB2aPpDAW+B9Zw2O1tPeyLH7YoSoyZVUNBTVPiP8e4Ql1J/DDpSEisSpwOH/a5Wg9zWSdekUjxuog/BLOBGrL/ddgHH38GcQ8ejrfRU7hNSFKHQRL0USGcTFTSu0prgFhdtTX/DqTlrv2qhv6UwukPTuZsIOOtPwKc3EeV9Wr/Lk8//G2l1FCO+4iFg4fjJ0QnERT61C5cog+PW3Ti9lLhkz6uU81/aspVyxwtP21UasdiKuLt5ljMEeCg/qjU4HMdPnPo5JEf6o4eOneohuAnu2x3AdxH0UKEOiK5ECcaWioqYjQe9O1T8wqFg9gDg179kR1xbeiokpSq1HAjzOHZ5oQPuy1JNOeKygldVBYwJZAuLltEX71YwmguG49g4wx9Nf+hXgrXrURjdtPyr9mFsjKm6zneVrLPkekawKDywDjHXqRWR2FvNXoFkuisWTB5gBa14yI9YSIKNm2GxugeGsZFWyeK1N5dRO7VwIOpF+aF0FIpPzsENTpYCACJBGlUtM5zKdoaRAMZnjESRyhTPQMNvDfT89RRmll+IL8YKOU4dELWcFSUidS/LJZkH98hF9MnuA1Rbb7G5Bi06C/qcqY27qY2lkHekIfvy4OzKsw83oaQFKassKvP8WSt4aOWhQV56boY6eIbrqiODHEFI1XNwD9moDCkHY/Hu8upvr8h975VHUBQ+EP6wZRPQgAeHMH0t+KKlD62e3e5eP4wk6lyZQbIQ375i9LfCT2HogkpnnSUwlPm6nshKoGETxKsGTUOLgMoYaM3sU6MMgT0ROStGeWpHXMycGV8XiNQDYK4FIm1STkQIC3k6d7SGDWDAHHXBnAoXS6gziI5WNpNT14TFDjfl71+q5TnKrX+VN4YNgoWn2fDp/svwgnb5eFQX8xZiBWlMTR7IxrEMH40dF0U2FWrMqXDcIqS/FG3URbYpQsDZmfAaH38UCC5xS4LhfBCTN1l1TqqQkVC9T1z4OjphE/9bLcXiJY01TIM1e2N/g2VC1AVWKY3eix4gXfoY9GkC1+W13rLywSnTCRP5uzo0TP+9twEXSdLslfWgbjRFFX9jeaoNdgB32pgRRXuk1raK3pra47qrZNO+vQhE7XAu78Z36GeRGgb0MPSh5+1iJTZrofp6RUgc4wRvriIUZ1nMM055lFdHeLLZmViNLM8D+d/UROzElPNzGwnHHW5pjI5Lj+axkzFa8+5vl5BBEeAGhwSQfRF4UK4caSeofvZrlGg8czyY70qhnTo6BAPHJ1BWf6Q6X2H1sHcTOdkpvepBjJnguUQJ2iKufxBAxFKwg+tJJyo068W0VYTBqepxev8OThShkc01KAf5vQUombqaXptM9M1hhYZg8PAEq0I4mrK0irgBbHz/iV23f8kPTUDh/4c7HDxzOCtbM8QhoygaYCzRurDm3T/C2sXdnihBlKreAIDjGRWXgB08kiv0v8IHtUGBEa4sDw8kPnwzjQIQoQl2gGfbNJjL8lKH0iOrPPlEfj/AYCTKZm+AdGqlvu8hAC6JMaOd1YT8VUSet3WQwKIbvm4QSIYOBZt24IbQKHiULRN5QZqHRtukGhRF5VayI4niPacbuOdk7MDGEMi4ku0wPrDD95EGB/K6YE7Rr+5gsizrFVCFqwL2GpwUga60o825NU7mNfwQ6e8ei979X1q9SoIz0B9ysRMeugFt8JYpg09EabNXLkxnQKRYH0NzpGouqH5Ta+9hg2S5wcO6PAJ94aNTnnkBS8GnnrnDuYjKIWPhLeYDjVZqzofoo7NdAQDIZ2zimJ2E6K2CDNAjBfPhKHESf9JF7TgNjZsyhBs+7oGqtSK/uORqM+2EM05nFygrLfcrR2o2pvORER6wKMAl8syneQegGUMOecxS5bpRQ10Cv3DkKSk5LD7WIUXT6IH/O7N6YZftDcdDcWTF32o7tduiy2ExyltjbllKT82EBH0xGtVbW7ryW9vOr3lwZtzVqhTL2rYTH37aX88mfCJAnaTzi2ZN+Z25M5cFbfmdtPWLN7z7uwF7BScKu3iAWA4SrnT2rV9GF8DnDgA7BB5bFOoxakd4s825ez58CsBr3N2/bNNJagx6l/gcCi4+VtekUsKHqxYC4BZNhBNVuFJnJibz8V9Lsv2zgC2IL9iMPLexV8wlSd9wZYQ4+RZ3lna1w+CpRj96uYEnNknK2s7MNoN7ESbI3LvE36lmtegf4xYxzgit05nYjLUBYhz4i3XNudg8KxPmxIpHHZW01xRjhr48w84U5lmrNpwr2wq+FV5yX53JZAJtvk93xw3hGOxuIs6QY06w0ffD5a5ES4M5e5zqb/IUoI+V+0yrdij21qwxhQ/vkuX9RGeAZIkIL4EIAi+k7Gk5BOAwPlW7n4LR0In9+1x4iF05VV6apnDssvTSxw//bcV+cZmtgdm7b75vAq7s+iHgg1tDKTWu7NTb0E483Cj8AWaHX0LRxJgU0m/Vp307qz+h8Pr9koLRmCcNE0VZ+FVhujzxKJoqqJ8JcfTRhzLpXSuG3TYhCvSDE8yQIgu8vADpqhax6j9YyaffP0jl+ScM5SkqxAIOcpn284E0ygwWM6kVainzJslYQlNWXxKM5vTyvKN7K8TrPqVxxYxIPcOMLIDZh+KboPZcyxLA8PHWnaiV/K8nWXf+VyWeT4nlfH5z5nLuD503rBnMLz59h8eHIsd3lASzmQIcg00oW4UJyN2qSixgDrxlte8+hnDRysKblFYgCOHE81gZ26zcHC0Yge8xkqBdIfCgZ0FBQrx3WV7o8Y6EHd+ecGGgmKtyW2SEJQ00BDVsyGilph5xxclC00fFBDzByjZUwjf3pbYSZIG9nBaU+qM5xm/uC9pn9TdiUrg9mSelD073AA4SLlPpJhOJA+X5a6UxrLchXK4LGelWF59/FKBDnP9ZC94L4TIKBjDaCBO1Cky0PgFkK6FcGv3DdvOx32ZFg3cF7vQKNIh1IA5vHcHJCnB2XyrmyMoot0cUXEbOqxv9vE32yskVAC4vcFQXKfUAqWDmJobCRQECsGhgjj/h8NBvD21CnuFbgvQdra+WbuSCApopUAZReAg2fLbAEpsWpveAguC7oiOGE9IMIpETX1zrQaq1NBwxGcfUqM+WILWd1+5oHu0Iv6XVn88frGoqL4Z6ewf9ORUzfi4VIM/cDSUCHDgDSHwxkONR3SJF54AL4aznXiBQOkIbG+CJVRopbd9DwJcmQ/LqbIcrNnvc5YdjJ9LQhPfl7Bgg32rv0tYotpN5u7u6pOtkXq6vrN8B0nT20L5oMqMRopq68XG2I7FKrQ/YRrwk1LyWBQlTbeXIq1/X+YTDXl4DLrc+F24LWcmIqGoa4/XZZ7B423mszG/EhgEzJPMecIf9ZknM+KPflVT7oX/K9nvrSjZU1sjeq0Vx/xQ/GBZURHNY1ySoIGDPtFSUZEAnmKmHBFk2RCPRX7yaXDyeLxUwIvfTlPhYirGhoH4C2TxS9q8+biSKGPiwofLdrI1ErLPtkhwOHLlvCJJn7vQjtnG1YAXmEc85VWahZ/5ZCb5nUj1PkH1wIsTqlUnqx3iUvsJ/wWfC6gPI+MclRpcVMs4AD+u3eNtOEElLbEWKA8/9+vBQ1V4StQuEOivDlSZwob6CK15FHzKnSV5fc3pgakGMdRVTD7LR+h8gXYpjPtqDHY6yQcMJ+PEWOI0nig8zJz582n+zGcGspBys8uJKiwD2XxTRjenR3Bq8+K3uJxogMoRU1B1OFLDaZ2IjMMVpAQFfsopYJpcKliMDRmUn9iCcbGa1qgoS/a6DRaSdBm5ituDBT4TZRqgsSdShOsndz5dkHLrkTz1i2WaPYZp5pmhoGX2Ddy4nr37iKtiL9s/TEhhf/tW+y4UKdbOEVzBZucNB/xJH3+13U2xFSgCO2o4ulW5qGpUGcBLeuL97Uf8ycROtlwEx+dDqNRtFxsTwFIgvYQP35RgsB7z/XlMayZWEqXahn4BvoTP8lxAkuOeNA+LCxyUxK5RnstwNI8Yln3QJa9eJekrvGMFYWO8ZYtZxrgj8RZ1lql8jl8NbWiNzT76ajd53IgGFwYGVcN3xFtOSJpUyk810BbubC5sE69nQv/hrHZKVARvVPitP9gGb8ksWXv3cwzGRtax6q9KJ8jEjRJdkxjDyPnKcnBkjVsabAUsx4Dk/DBStE05yi84qAxg4HwoWlJXJ4WDZxsuuC3PJWi643KSvVQe66SftzaKArz9bLCL+tlkF/Uz2kX9nNcuStSlO5FYm/PzwAyo2RpkjJMoIKbyefywEM30PQ/08M35f92khYIXtkYApjQRCKDy6oyJUWhnDPqYZ/TwTT9k5FnOJsjqQBb/saVxK6YNpYpbWxpV+LRaNpy7rgFkIK2ALVMWrQGkUPhTDkHYl8qPsSkVhEA0+V3OeQYLkytgXUO4reyTZGhqSpWioxeO+6hJ9NPjC3gQ27477jPIeZZx5ZP4AJzv/AF6EE2FI2U+kzTurZMunPC5DDI7Dpykdixcg+DUuovzf0dIa93urwhJopdWFHd0jOzzWqvzCY+G6vNVVJeXVFRWlJSJRrRL9famHwsex+qkwI/5T6hYHcokkj/mnM/qIhe//9Hnwm/a6czwYH88yy2gBXmsg8PVj0Y5izrY3vmszt8GsFALHhfCrMmATIaIETwgIbK+8QlagEcYu+HABJMI77ApeCD0a8vnpx91MdbYvleUA/o9/aOoVIzFBfn/9CMKqFoNnxk4LmkQUPHr5z06UQ/sUZyzZNw5b+gyJM/S8iHyCp6ziMuYTlrkTVX3jzMRdb0c2AcL5sC+Wl4SVZ/rJGZYGge+wv7UpXTZfAbDWcpzBJMHe9Jr804PLS2QvjI9r8nUEQHlIxnPLknrv63ID37JdI5T3JgTHmdqbc1dUFazSmt1ia1kcmyjOKFd5FMFvhc1cnfx+yiGy0jUWCin1ncJf1ca1rOmtKm0KHG8jKJK8yFOX2eVOSvPayC1yhzi86rorTRj+7J+QjJtoDQ+u41J4MG6g+JoONCBwbScpCPzjqri+0LDdvB9oUGKaxjHKnZ7aRJV1fQ1L7zYDu6k7d/BMbww+/VHkv+q85Z9ZaKShYElSeFLhemkzqz9XMzYNhVyVxnqI7sxNVZMLVRhTa2A+CmuVPHzLhNHwgZseJKxyLmYV3Ruw6rslxurMVJrtzJLV9GgduQmWzglVbWz3Hsr8/6Zw8kwiawr7rzHn7pI43YmOCLBEUKb4UgeaQmEbZziSGOBKaaWnLQ3nsjdG/3h8AnrpQGWtBgk5LzakUECwnnKR30VMmOH+UKxjAZVVKSZIVjtFFWRDRvVKOyEPxQtTL/tuPCMVIj1VTsPQ3Fg1x4ff4SfRs7fEIsFPT5RER+I7A0FGmE/CZ7UivCjtjasBc9dgNkv/XvQ8/fEV8CXtagiOaXcbpuXPpt3ujOF3qo3Fz7cBSxe24Wb5iq/rdA+kwMhbnP73B7YmH7NTsw4q3YZvWoZEyhCd3RcumwTVrW+WdscTOo8l/2NgttjaFJ9RyTBNKBxC+1BVMLp13mV/ggHPLVqCxCIS//NbhcgZwZgqXAF9W2V9ogBafmBMmf5LmEKuUo0/EtK7fiXcmjBj8sWboW9eO0NjnChHJXCglgPhcN8khSvkbvSj5L6i7Tucl7U6KStG5EVKCN4JHYkSunqQTOHJOikwIlCcjgOjLhN/ISvIZKkUuVlpjLQgjrUSOMZqcWHDiD/nHl0D03L0y/XmcXII73ortb3JL1xh4NeAbf9exTdVZeuy30vuBRzY20wxJLTk9cwt/zwQ9RcakvZ43SjV9riB+XOe/ghGPvqkDw8gCYl3QvZqwto+9g9hwbteuN29pj/tdH192h5iUP19TCyRnEJ7mDrfjv4/mtj6u/RCqoNQ7HUTq0+z9ut6p6iuXLAjvT3KLYP2LYYaDJqqzBU5uHYBRc/esk5X9/+gHAjoWRSChqldXXOOcSM3UbGc9e2DVe3tthFk6+bWkld9PD9DMDalt8RS20hv9hq1km0HZcatwFUWNIVElzFABI8GyQ+/pwPNmhIlfnKtwdhcjs+gkmzj6BWSYUyGT8LLEJ7bQddMr4jxAUbz8TCW9rtNhZjRBgNLLWSuhH7A8mTMQPu1O+2Frvclo49ISwkj+bKKcHGU76jP578/ttTJ+tOn/n27Lc58aHyuD0GG48FyYbRUluz14WmyegIA4Cdl6TmY0EUgI4aIwrBP3vLK4rLy4vby9mKG1nzURoaDvEUdOjloSOk593Ade0w3ORPHK23kbaO6qGSDE95DTRLjaGRhNhwQVhLqv2cDtj2w/43aj/8lL8fDs2sXJtJz8x1sH+C8n46MzvQkb6/nF5/L493K0MP7CCojybUHTzYeByDgVaXl1WWaVeRwcazgVir9pIhri6voKdSZXU19eF+h9y7Ji+qzRPA7EdEc8JVRXfxcl+5x2CfycdsfzQYi7jcX6GdprcuXuHjCah2bVHWXQkNqi3728/ouh54jw3h9hZAF1btOERWmFjWg0PXxd6Imp5MLAyfr5zPxtzAQd/XFW4uhnFyUh8eyy9mtGwZ6G++uag8f4gMHourIQCUm6sYR2CxF0Su9NQreWANzfmnn8nvbme7epTbAxiJYaRXeX1bud+TWVxy1Bz2J5NhCRZTPFnrkLt7lb4b5B14L/Pitty1knnwHGPeVGkXrip4ew4I8P45c7PTIb97nV54DSQAe2R+4Kafopd//wISzOhC6v11eANkll6/nbk6AIAyiOiersIBrWTvPXDIG51K7wS6hQlA1K4nFxw8TG44b9eZ+evptU15eDw7sZ5ZfSKPYqjY9MxrrpbaGJa731gwlZ1dFzjSoIEPGj60yGna/FVY5k9HEGc4lhcH0h+GYH1kXtz0yMM300NLgIjseH6olfH7qY1HmXn0D+UIWcr0mtz9mkNPQ/3s5EhmfFh+cV1epLifQysgI6TX5jODL5Sl5f8cL8fcRh7iQ0DRZPWOJqLlImBS7qzu1Yhu8i7FoiVyU25cByC477zAZmfX5N4n6FC12QNQyC+vCGDX+7Ndo+hZCHLUxAyPyWYqb805MvOPMWjC5Hh68Xn27kp24mX+Cb37Xr7RJ2+sZbs2gToyj7vkxddAUdmu58roY+gBPVIx/+ki+yA6StHP8eb7UhEyvri84kuyXcbYJOn1+fT6c8xDvjlFrq1X9PRbBuQcqNBJ/iYGJc68WAZkp+cnYBLyQooeMz1r6eHB9AISMeBIHu1i2U+fl4paIf7dsH7Zo32Rhx+l1h8Kp+Hyfb93ju7Zxy62tjOpk9+tIQfHIQFI5cV7W0BqBaA8L2hl2hc21nbsLwOgyveVOeDZAJUKx+hjEe5aWbxREGOL99KLLzEH9mA/LFnl/SJbmQN55wGBXOreKrcfCkAqEBAVDtgYxrLTPch3aLXLa7eBOJlHirVMB7D8u7b3EkojlcTGvQRqJUPsDdbDa9o7vDDIiD9+sRJHe9kaI4xEY8H6W1AuK+yR1hRrMct4XEkoo4P1LXQCPAvF6MwIp054xzd6PlHW1jNNbdfJ2i+tAayu3W7Cy5NS+4lYUBJy/rZkxETLyXNbDyoqtRdj4FrDwE6e024km6BfTOjoo9d5R6A2ol/IYkU0YSgE3b9tD7r/iEVN0P2bCbp/g68E3b8VhA4byXNnC5XPxgNbw5KIBwxgQBVt8hMok55A3R1RQMJlEYlBBgkkfFiwhBL/bSEMU0EiHRKGtXooBtPFU8J9Cf4pAYCIJhiavMOHYk5SSriMlXw+ZyPGw0O3U/PrQDyWSDhB7tyNH6gQ5Y/k0TaSLfP3+PZsa0tL+CJd51oHrILaWOY2NeKDNyIOkJXcE/mNfq3TdTq+jcUaDwWMZHM6rq/V+DbmCwpR0e3OGJQ0TZmoqc1ZSxwnDd4SYIIrxPPzBCxlxxTi20fTkW2giWKiG9B0REdTYBtYCuDQA9vFUcCMooAZQwFEUKCEIDqGfnwETl4MUTkbDAXcuQghjPi3jELAUblVbFB5cVbGYN3+fCEHuJpeixYRtuzMMW2h1xSI3MiFDPV0dhprbAzrrk3GPWB3zqstNwSbDuJSNOk0sdJT7VGzHqlQ9frWi7m1STG1ReVAXEJDLe1aJHk2V4MQjcBMUUypf7RK8YtnKRUCnP+cf8Fw6omm4mgEb0noeqZQsUgj3Zg1hrco14gG/upB8GTE5yII8Gof/pRQIgcRoQH1CxzJX7l3JbM8nx1dc3rrki3H1LjU2pYJBRORULIJPv9H1PwZ9yz4HAkF4WMM8LZ7txmRmsL1GOrH+UaJb44IFgQCVlKDE4dG4DaSPzb90Ys4VSuVFt/ZH06drjv3/53+dktNDI2FVqheB11zYRDcyr+dOrmNVnDIeitUh/J0i3HhRSvMOq7bI3CcD2HQEryASJ51b9l0RNUS5WlA1xZRnGJEcDXAUwIUW+nCH0j5X1Wo8w3EfLbJdykUrAT6rHN6juJERGPtGPcDNqpKJAgvCjfHgpWEHC/KEviAY/RC6xL8hj/ecFtluRdIrpIHWBJVPZ3RsR/B8opdFg0SYd6qxQ5c6QzHAhhs06vtk5VUwCv2ikomFVjelXtK0Ng4FmiudMrd3Zjdy6sxTL65ENw7auXehBsUS6PMrunKlEcvXgtplV4BrnM4azS/QCqWjnSSbhuwEl02cFte7lpd7/7kdxGYlgTeyV6Cw7a8Nv7bCpwhYGaiHmcH3te24K/fVsqzE29d6N2KU4gORco0xi5Kz89k3lDwQHcHVM7e3qxEkwoCG9APbcDCVNZGMLmnQDQ7W6anllMfpqBFeouW65VO9rCFg4rS9w6b7EDH+vWVSvnda4zEt/BaedPVIQ8/TD+4icj/faKb3KBH5lKrGFIQe4ZhlzSi0ERmHADSqPx8opKnBwvLPZ1wxlRLRiU297jstMbW4puV4aeO9I1n6V9vMGrSUxPwLx4EN+6L4Frq/QpmToRPI5z3iRGK4UpXJ5XOLn7HmMSsPIBKPMu9n8bRcjQlRrnXmVqbV+5d5XCVjGpAFAYuerek3HmO8S+XVlPvuuXuQRgMIJ8jSPEsZN6sAEgcTSq1PpFafQRllP4NKjYgjwzhMZ5qObg/XHx88U5BpjiE1PQz5dksp1zLvLlG3ybROCZAtjF0S+91KkMDysy0PD+WWl9n8A1TTrEzxLprkeLNnHkOxvZhColh9T5pPCZ1isBgKnDyNNAFn2SZMjgaBwZ2XUYFHwDo2LvvSx64kWKg0P59Xzq4CA3IS4GfNsbS60Pp5x/kuZvKwJV03wBPIJ6KH9+BepnZcflef/ruOkxyevIaR3yS++aVq92o9OL4Y5aoZDpCRFCopeup1RvKnXfKvVmMwsPRs0wXVDhir7rkAIOGGFLy4oBye3n7kaRQBVNrF/BJP05bNvpYixQtDvovwgnD+DouEf+yvE1IqPS0vGwLQSuYkcfyHjg5eoGaX7a2NFJkGl2wOGRzNVF/yIYvHkIlcdMhFFEPbVeWPWSWZQ9psiyZxWFzWhAEwRsPWXgjFPFS5wbOiBF1ffhF3CMa+SO0UKLzSHxS+SQ+QpVwGzAWwTHxmbamLfkmlszhmvjSdCT0U7xk9lxX+m6k3k+jWX1OMTw5QrGVBXlgLb3Qmd5YyyxdhXY1mLQdDuQTXnzsQpTbGO+NOax7i2Ys/Nxt4OgCaXAEQxQKlu70aEak0Cxw4o6OPe4SlNcvSEFXOVS35/iHts3xD5k4fr41olJtKAHSaYOvNLX2CpCt3afwHLntd4yxMQeTCTAZ+MGQYqhA4OHyh+709Rl58QFensOc33uQXh+GErx9cDWxfWhEx7xUJzCOOmgkMfWNRpEU6pEw6gB8bY1UZs4ipDfxdR0InZ+7BDqAojq7lHubjBTMFny7Jz19g0AfQDVj/3vgwKnVMQYBfgNt/+d4eck+jCo4P6b0TTC9y90LsNOlu+cpuemkGEKkkbYMC1i4Gn55m35+J317Ti/L1EO77DqgEQpRpOJJlTA1Yaza/MiBjg3LR7kxBdsC7SgqqhtjsaA5lKBhM0mt9yvjc2KGN4dgRmHfyL6aVpbXcTMZWMOvq6silevIrzzr2fFXma5+pW9UHnmGOeDH16FhZeCm3DeGNLG2lllcgLWR2ZyAf/FT75300y55+CYsKqV3olSe60kPD8rdq4CTUvnRPIw6O/tB7u5LrS5zOGIRq/j9KPa/NAwLBNCijL0lYw2cDfnDovzgF9zVaPcRIY3t9p3cLUa70rHbQNQlE08kzVbtpuwjhNxArDHxVVnJfneeFTT6WKwgo1SQmcXpdZQ6BDvrewc7KrOznawelrqEHLIwK28MG8hlC+bJfQLvI4PGXiTpryscHCmEM+sW5pqosV8cZ94J9UGEcbBMk7e+HafHsK6jXanVflgPKOlNvRWCEYs8Zp7LWEPO60UZC4iBQTEM2si8uSqCevu6kAazD66lNpa4HYwd0LOWD2EMqohq2ssh6jmSNd6SjXY5clYl9Agjw/S4NCanW81Q7ETpSlCSahdqXH6CJJbnM+8flwpJFFjXPYzzDWwW+cDgbVxAq93pK++MswdLSrl5XRn7YFz3GP5TlfZYquc9hLcQDssNK0gYV2khOLexOoQgRVEdtunPFAtRcyqzNhgOw2FT956BB4/LZeHsbmTtHpfKG+HNUTbiy7ODVZeVlFeWuY27AS1Ky1HzUJ6FemvJdDjS9mXgQpnlx7nno0/Z4HjLyNmXaIeAM86bLmVpWZmAA851vBh+McV8z+ExywdISg6gaofxMOESZZAvnQ4AwX3pJvFefWeopvRu4uFJ/aofn+grkGV6YUj7mvRfMH6kAWTuPAUy0oq0+xsl7Uj1z5mbfQ7KXLmQXnsBIou60lhqOYiZJzywwIudwh3CX5/QvrrVY1yvMt2JXsjE7qEFkgBUArHZ9rVFJdbRzV6KF70AMwiw4MbRez0NPG7tkdz3ChaI5RzEO45j53AOGCPq256SUPzexhrTzyWaTXPzoVy7pEMWu6Tz5dBNW+KQr6yqIRZ3sQVcqAIe8c83Lp1CsT23iGdMHz0eN9V04b9f7Sn35BQONPnjR4AzHkIjuFCF211UdqEB/qeq3E7Fg6y/++nY6bpTZ45+e+ZsjvuxyYFZkoKa+zF1xjowS3a3urYYQoXNq/GX6aHS0pe7BiH/0lRSKAcNAIl8FLX5mFE+/oNQ0JORrVRtl6mMTqvyM26XD5TeFYqI/RY4uojgvDrE6Ry2YCp5JFniGCSFwmGdvyK8gXCIFjPqZAZvwwle/5QMAQ/3OtNrjwESWBzZ7mec5oK+tvgvilWuS93qNxgZHVmYxeGboJQI5Kw8HiZs6TAWjC26PJ99OkCCTZeyPqtcG4ZFpjz7AAsmfftuavUGx85GefFaXykLkpjX4vmIcSMTC9OyXM1Qa0uQ4UZNwyeIgkIRoK7C+tgRn3oogU9V+ilYmMxukyA4ZThPszK+lh1dYxUZK8R2sr/w6UiIgFy7c52EL9JvAcA6E33+SB4ZylG1DaCx0ViXowKtSxywNSl9T+T1NRGknac0r7qI2kfRmyd9CLPWKGOb8lB3KYZO3kDLICT36SV57qZJJrHnlKnVNdYmMD62OUuqZgYtGWmL/WaPOmOtLUd84iXa21WX7y+r3LO3rErdi33l25y0359dN8wZoUge7EF0bTlbDi6Y6XltFAIcpDDtVSVIgq8C5OrhAbSjIiEO2qIVCGvpTRfK5vvxvJla7cNux8czvZjl2lKoomTvPiF1ouKTAAVxVCcJwIi2PRecWyqozW3mYbfy/gG3h9G3YYHB7t8ziFrjvqfy+ydbTa3NXNoYzOgzC1JdcXsMk1A77byd2iO+S1Ck8lK00pm++x7T64z08sUZctnph/L9K04vqjMr91SUlXkbLuCFxoL8shNkqPRUv6ei7MvfVtAk6FGPpwIQCg9L/fLwCia4mn6I928zL9MzrzHpwWUvuttSV6nVHmV8GG3MNibTT95lZ99u3QnXgSnNLD8y9ILxy8ZepoduyDNDqXfAAde5r5Y4j0p+9FQefqS8WUnP/ZLueiHPjomuKg7oXSmrmFQBGKYyuYyZlDqf/rYCh4ZM7zvPnn04wO7XIL8hHNByMN5ILWfePFKmpglZSxgoenFTHYTaMrxNT9//9l9Pe8pxBBzXPb25LncOGvFEqdMx0Pnac+MIMEK5YQhYe7UfB7o2bzMEC7bQ6nGhCzgS7BPlZWXQ3coDefBX6xwBUqGksddEUwt1CiScnn+Ec7i8inm0dLztF53CCTh79zpHfkcU0Xl85YWngjCm9iDaeTSfHn7OPdSHg9QDx2hPr79QpnuhHx1/Wg/Y5sxMZrYzO/Uh27WYnXj92wo+dd/SkLjQpUxPacNE+CW/cd4nZuTV68r9VXnzqtr6XhX+3nep96Oe8n2InvSVRWjLswdxh1nu36xA7czmOzzU9z51XlZv7NrLfLBoaiwOdLUdHfC2BFYSqQ61HLpaIVih37WGwxzYXBPX2stKoiyoYZgUfMIla0OxRUXbbNLJsKeH+9M3J0Vl7sFt1nO3N50v7NtnFzcUvfLPk9v/eaPb//mt3P7PF3D7P291+z+/fbf/8+T2f57c/s9bvGbx8zeIU0pFaxp7w0/nTR7953WPfrU8+vRD6+IRffXPq17954VX/3ndq/+8yav/vMWr//xn9+o/bwg1pTm3n6/KJQ5fPoLB7XSuJzN/hW4lkPLUGfFfpLDHYqQY9njlFQkTpACiPYjdvPDyse8h7sVQUuyFMBMAiAhXNsD5E6nEaVEC40lStGK7rRJKuTHlzQAHMuMvqKMnxYpDVSChixdHWH40aLvvaml+tupN0yCpnglSy3mWU4CdUP66XmCrjCi5exn2bBZTWBFh502GRwguPjKYnsc0SHxdiRjm60rKSqiJEvzJdH9K2hMYF8j1mtoCiomJUdtXbvcqv0xrLTRcMF5oTk0hvwU5kYpmRlDtLs/dl2fW5O7V9KMNnJul67j1mGkAIRzMjj6Xe9fl7rnMizmh2IJ662ul7OZXinslPClj71CYuT/8eVLf5FOemf3vcIJ09zt8+njvO7sLUVJAFjdJoXg4Fovod5SwkGztkgINxU3h4kQ4lkTNATrjklUPLLF2p7euKepzFaqHVGOtp2d0q2uKFK4eiSWTsbz1tdvKH3LZOCYb/vYfPhwXhuByViOT/qEE05F0r6C2F3NQVvJL5flj+e4CvEw/WVP6bjgNa+UHXispkF0X35J66j2UBqpgEtLXirwyl+lbg3/le/28SOAYrdzvyV5dSL0fVJVZKjBOhgMV1tS30DfLQzPcOhM9j8Hr5N4zb0ZUAwsX4B3H8AqzwUIleC8SWPLVu3J/Q94Yzs6upzbvKQNdUALGwOknMfRA32B6o5Myr07wMvm9c5r7+L3zXmZxCVu48QxkG/k6iemPr2D14VeZF+OYVGR6On1tKT30a/rmkvLLU7TUp7ogYFzthS90GYPnQUZR5uloZqHTUepQ7jxRbg9g8/ooUAueWp9jaTw9P5EdfZu9PYC1ZjuhIp4p4BS6sSx/6Mp2jqFJA6vWAc98b2asCUcadND9dQIViGuPWRTllzwvmeV3jgMGFovORIu/ZO92s6ZeMFA1vSsOQZt6zjhGthiTynRn6v0QCGTy4qSj/EtHBgq960ZAV9FzKPPwSmp1TERWp345mVlqcxG4OaeNzU534uUKzUhm8z0c+1Lrg+hUNND3R2c/DwrRN3eT6UF5fVvuvftH543s1PXs+5Hs4zuYyoxEPsyU+bwvDVvW+IIyP4WZREfx7g1ExS9h+lFpwuRD84BmH3evAWqEKwuxVGOWLyONKyvP0l2/8jSiczSlBFOuzXwedugo3XJJYHWeap6UbfDOHwrxvraobsy6Kxm/yPbFgdb4Tz5xIUHmb2eBBfkbJTSwxZsal1MKB+vaonXBcCNJms4yZ5Vd+YRNeS81Xw1VKp3laPYfC5TUx4IXSwJhfyJBOWwZJKpVDBDGGhpELXfV5QBlrpTcl7QjMF6mXGyRYg0O0x0KIf1swE/itapGdboTGG0oIsVaky774t79ZXkMZ5IwpDzoOrstdFELO0IY16DBn902yhhQDWtnd4C1MxIc1xNNp4F44piM3Yy7QiX/D05EIJiPao9saxqg/o4mAcsTJo/oU2DE6J+Ayj+Ltg+U5eUDieTFsG6hFU34krae+lpB2Kii/tC+emcVTcH2qBlreuvQs9eCQOwQc7/7o0ELcuANuYBhpLL/GZiOS+yuD7T7P3ugkQYYKyocNLKKJHz5hFsojHsXu0NBQTf8V5KULiSPxKJJKZr0wTb4ELZY2GhhV1Vu9MnDdxwnDx1z7Ptt5RBIU/DnsAPVaiCzbNwuKSlx5kPjdxJQ3kmg3RP+aKgBRGTzkM3TklPYhWcMELibpKjhdq6ZLvV3x1Svw0iiYtsjrcChVpjH+vvkfdSZ82B4sPKjl5nlOTYiSi8MyiNDINpkXtwmn811eeoDCbAYXEAeHURprYqdclWPG7wWvJxnplpC0URxICz54ypLtVvPHJDFtKSx4v88dhhtCRSjPkdnh5H8h0EsjD4v1VsV4PNapfG41xov3G5rPLxFw1Qip2XWW0Ujxv2xJeL7X2dPnSyhoCKuLTdKaLyuRZ0DYveXLvPBk8i2Ne6GFmugj1ofPFTR5ZIaI0l82Hp3NXfiJfgSpPUMNVx0QTvuP5m2EEd/KnmZ4v3oFOaPx/PIMIe2lmHgS13AHw9uX4rRapAcc+gj5JhD8XgIqGxr3KoFXYXN0FtDxQmAViIzWycHg7Dp/RR8/TF0VkomgSYKdG4uh33bdRqL16OJopTM3+EZ/HwqXn86VnCoWiHsivilhX9PdzswwtajwdT7QeXKM+XNYnrkqrPKQDTa5qFFubnsLa/AXHjGSbEbRnuoOcSB94WTH7444i/gBtneTCtYutDirNKr/Ethd8SWEIbfLkbVm27PL14CMel3+y1nk7n6ppZD7b6aWvj7bSInhA5UsAZGtL7SAiPaWPqLe5EL9omaqy7bhE+sqXGmNpZTHx6SsnXgnbPWW+PExMbDN+DN75NjsNvSu9T69dT6EJUiUwNnbW1usL14g/uSzZhq4g0ARi2PRjxwVqicBjD3NCWgOqMmyYVXJlUgbDmJM/aZqCOH8FOEiIQuikEqml77e+KrGpAOXLWumn+H7d9d63HX0N9S4mzRSFGRK3Koo0OvoYZKPON2u3G+2O8sGvFAuWqny+mJHKKAFm5OKYKGRZptUcuxaD7HTdiZBJVEY+hNykkGWsQVA1Ws5j8m981KssQSlxfcAFYhpKidYlRFtgO53U8RV2bQri/7ZDO7+h4NPjdnUZ/z4DomZryyqvTPcag7GC3ZjWefrMOX1MZN5fZyuq9H7l1Hzc3wndTqDbl3MjPyPv10HHWIk9e4STKnGb2aneqEltPPb2Hpl7cxvs69uUzPU8wPeOcd+gjdvisv9jKBpWeey4tvU+8ek2XSfGp1MrN5U77+RoXninOXx0XYFjZZqLkRDaytyTcn5OErmc6r4gIAilnz11P1bxPG6vLIIAxBtUg1VP82YV8dEcsd972Te3+Vu18rrxfkF+8yL2dLU2s3srPCFooKimpQmrWE6fVRjCk4ci0zfyvT90rpnFfub6BFLI0TFa49a2z9bsQFGcko92Z5dkpFikVlHAC+gcq2zi62WiJxdlDeWJNnf8F/e9+m1tfl/lnAHAm1u3ZsPJvD0QTz8geDR+AX75IqRRlpCXZLpLjc0BTabQR+Vm8jMGVAgvzH3Xau5GZdUsMFw/bPSvuGU8JJG7cT8biVJADt1MV2oM0Q5b3UfF4pYDd9LiraWc6Fgk5nOF7gNTuxfZZaQgGnl05bdrsTZomob4xY0eivP6V6yhMe6XlLPGJjddCaE3O5AEq2xqRWw0td5JeoDGM73Ag82EbmgPcliYvRwNmAFJXySx2mYluIV02xZHGgSQo0F7fXa7gJRMrzcmwg2dZgcSTRqKb/yAXzCLZ3vp6V15YzM0WJiJS78R+LJDT82sEnd1TPv3jHnDi9fhNdv1bvpG8PqLzyZvrXF2yuzF6TdIbPC4DtOTzRFGuPFoCGvldr0tn0Qnb2Tfbeg+zsWwxauvEOOJcGkzJ+XxmcYXss2Bfk4YcY/6iSK9MgtKLQljIhYE/39ZLzRRemdixhYtDgkwpi6t6AQ+BIHPWBBUu06+7KN8dID8WBqGGKKz5lis9Cc0cwCEQsjpw/YTvLFQh7Rd5ZftgJuzJeh/Adb+9U6v10prMbNphsTz9ezhCC5OGVnPm19o75Zmzl5QJw8MxybLQCfQt3hPuz2acDFMHsMpzWygphmrQjBn0WcpcaYgXwta5NioPMqD5FYsE6jHhleVWftJYJ5LyoCyQSlpdN9ZYXwEdthNJm91ZKm2YW4QwMylAB2yjh4eXhKbGGBsFT2gzm9YHInm1RHM/ZHpyzPfloRx5+mnmxrgw9UN7cYH7giAi1W8nPCYCvgFaPmMMR7PAnKW6h27zlbJkInBCFFi/QtsXQCBE8tLaiIqhI/5TA6wS0BGNtMw/1J6fH8N2DXWG6zpNSezVdVnOcQ2Iiwoq4kt4b+AsZuuTHpgZDrLna2LyLI2MSUpH1wepYveqwwEMGPMMvgLXJHzrTjz6g6+LgAxCQBV/rvSP39qTHFriZ9NXnyB1h5jaGMUzcQDdyPbeRQ7Ine/rxenptExowjsOmb64sNJ/vb6bXpzHk5eYv2c5J9NQissi87VbGMU4dN6qsrqaHnhg1n7ya861kpuFmO91LLLC1nADVcanXQRPbF7qMlbzQjb2sUGAzb68vDsYixUJvwUFEIvb3M0G0YIEjkx/O7Gq8EVh/eckY2xU7AsejafKpIss5PwAd/UEKt0jxjg5+ado4oDCCcKTJHz8fi4eD9bFYM6XG221cfVBVL95KW7dW+nwo2bTbonx3UFxGBNpN/9rqxYUQMfRCfnAVA6XCnvMGjnBL2e5b2cfX5f4nSt8NR9teh76ZD83RBt7LZJN9AIeXXovCnCNZOhz6FCBtwAs2nqw/ISX9vryDBkG4Nc6Bm6r0OhQBiKsWFYkfGGYMgx+KOEA04N1Ulne2bY2dz17y4CwMXxWm1rXh0lA0oXkLlOpbN0k8sMRh0aPv8spV+dF89u51Xc6ZmWEWLMbXAseni2eTcR+PQ1tKGHrajkd/L5F6yMydq21KuNyVly5XGXQ2mqpG08/Ic8vZybf4495I9unNPDsiDDw3fHNNcy0qPATwHp+TnAvovTguO5w5W6U65LjUdjYstSQxYwGdMPQ3O1Gvt9fXJbBSXWsoyOr1mlrm67utiiW1fYTZ2Hse6E74W/AOUS+bi5hW9yW1aI2w2G111/rYdUw0hQFcRE9eSuZ21lfGP85jrgdHvvXsIkr2OnSZNwosCrdUqMO0bh6g+l3Y6zrEcxUVV53xQtBn6BvxSfW+C3k8olWGWfKJAjUhilu3W3IHgMpDUcy5oBdr9YkxSyWAfLfXEYioSjiJrDo7OqSSQCwSgdaE9okrY65UTGSRSPqjSUdHB7Tk85VXlKs/99OPg76/lpWV4c9ARLfRrkH7p/W1WtUy22GFDBqHqvu+3u8oKnK0fuPbX7ZPG5y6gMm5Iww7RdSJ7Ys3bVI09B8hPzBPwq5UEgwl0K4oiC3pj/BZ/8SaBv2FeKZ59niqHJcdl7W+6WrnEo9eaxq6z9MyH74NTYsXRDrmti87VJ8kHPqeCjH0ffvLtjn0ULQB9qjY/9tD/2bfnnLb8aoTaztgrTwTdShxHHkN/OMr/fe/17iqK9Ht/35PhzwzlL3yuANEOeDeHbxBdmQfwlHoSUem/4q8dt0t9MCBiEbpAg69UcKnAQm4RFQUmGBhaJolqeW0Gn/M+BEHpzJeFrKb2xM+C0OglDfuav5b6bL5Kj6icl3z121GHtEc+gYaVBlEM3EI6BPe1TSHaouKxA9R4KCvAnZlFR5tsYpCYqVe4sEQldTD6bS56vLly9ZB7aZC26IzlbGytr3VbSQ9Q7P6b0Eql3ZZ0CgYeGvtTolwl7UP/sv/5nLhy9YDkphwIR3Rz61kYNjuQNT0h6JOL5KyRmjbqWjYJ70OyxWxdalgwCfzQqnWEI7UIjo2b52Ez+0pJVtD6nag5nNRSR76rdiOmK0v8QqUxiqA6qJS/IdzJ44L7QWJX3hw6h3B8N4rr1IbN9PT9x3f1B/EKGNIKs5vSusPOpR7s2jJO/Yoe/2W/vW8/hVPjpyOZ3U1+2S9NDN/Te69W8pCVemPx446YPMq5Y2JVW4ONJLF2Pvy3HuDRGyjyIrH9Q09v2h5b0Adj0GjFY9zmyBha9OwzVY2rlAcHdaL2R7w4q2RWLzYn6AYNKqe3omKqO45lJynxRkBD5Qzc9mJbnlwOAVoXr0q3+wXng0jN6FMavMe3Wn0wFGYY6BwqB5uBO1wSTbObN5Upmf4SPtH54gayOcmzgxUudqNMPcvoN/n+Ft0LOlfoNx3V5zqvcGunVwcoMlHUArr58BonoOganTCZwxCL5qDGKxBjn4ucxDd6uNoDfbyOew+jpoNPz6/3Qdio+pPtPuwp06cFeTb+tX59uaPy7bmO1Sp4/oxbjXQqC5Q0oW9u4ErMn20tIpd0faOAg0s1MqUiKY+dqGwOYa1NHXnNeHsZEvgO3/AfNHE72qwcC0ZmeItXCuFuQUIE+FQQHKVu8U5rYP8uOwwjTrD4kaM3Hopv2XJd1Doe384DPy68FgMBe1tJaAna1hoeIVV1ZDQ4rGAvQW20eAPGBsATNiTh1ZW1fXk7jyYh84UPNv3haj1BZxCbDIIsjwWi/pc9QW71HJCMYDuKkzadzEsldRT4JUjsXAs7otFq51/aWiQyg5UoPWAViZQ8Gu9P9DcSMHBuEjF/vKG8jIqclnYETQ2fpd3m0UQG+OhoFCQQlGhyAUUfWe1QjHOsUqrZ6WkeckYPqD44K1riHznyyVX5IPwLWn+Bh/ONUl4ngQuyZmRv/OZnHoB4H8xWn2UJGPHY+2AQz/wZOyt+TsTrtXZ5rTkCeiPhpYTLQZZPZZpCPgQ4hpYS7SUCC3QKCrdsKGioobAbkzh3vydevxmaRHL/eO7oqJoxAyS7sf8j++QEEA+NtUTDyTqwozhFBgEHAJZN1z4Jhhqc9DE+74AYRUlrMqGsHShCv8pbo/7Wyrxn6pG+LGn5UJVxH8B/fSAnVSW7y2DF7E2Kd4QjrUXX6zE+9iqFn8wCMiFldhSuRe+f4EyEfVpsiTKhx1vssmHk1jTEIAXl0KBSozC9Mjp9cOvv/zVH9zf0OAUMxlKnN7r273blor2nsVskvm+YHeClgOHfNRQdUWly8wY0eC4NZwMWXij+hrbKPBJDdaDebO9dYHDBXqpz9NNfYF+6vN1BCzHVw5S6CH477C3LnLI53R8k2jxR9VZptVPUUyxLJz5iQ0E/F/7Md4dv9trZA1/+Wt9YK9U4cRgoXDSiyaLE6H/kCoP0OT+J+bjxkoo8mI3B1Wlp8P5DXCuZAwoETOkfMEPXzjIYcb3BXrJALtI1CfhXQ6HbAtJ7eI1PsIO/QXIm4kA0o3HafgC3FD91BCgT2KYgg4rK1ouOPYBqDrgf4UnZpPFKi4wJFYARsfPf2kokw4E9xLpwpcQfHHovQNKSbyn4RykG2beCNE57JtSWE8H8Q7FuLDMfYtODgDG9+1T14tYK8r0U3ngXbZ7UO5dwkvotbH0rzfSGFnpimjakLbBHG0EUVYcijSqGeCl1vy2iFierJZJtEFGI7X+WSJHQSBU8cpbsJS6y2KyAKl1i7L122kx0SqK5ZUCEJ2aiNgYzS8CaEOoa2zYWlCIqpJk42eXJBujuiDZ+KcLko1RHDD8x3Jh407kwjbV4thy5v+OPDKBsZn5nfa6BKsdBeFNipsvlO1KuC41xGMRYctQSVujN+mvr3QGmvxw4MGrBfLNYF+RsrwCjT8eaDLcn0fK3PCf7a0Q2uXNLmYWH+Hl7siL9NhCpu+DvDQmf1iRu5cy79ezPcPsH5u5NqlMP7Nfy4CdRNTfAthx+dG0xGHQ+TCs5duEdUeoxT4TTbHkEb5BOwJIEv0loj5/O8y9Y9sV+Uqf0VX+v5t78+6mjmxR/H8+heh7myNheUzIpWWEnxlCuBcC1ya8d5dx07J0ZKutqSV54CJ+y4Z4NoaEwYANxmAzBWwHDDYe18r7Jh2fI+mv7o/w20OdUUe2yfDeW1kxOjXs2rWrateuqj0AuaxKNgCQnsJZ/2dwCZWNJl/ne4eVmZfsvVLZ/CHX91w4oopbvYbFK0TcMnbaZrxWC2/JD66q44/ZQ6j6+Aa+pBMwCY1vnGV+IDgqZZemd83vQW9oEtaUINp/dhjB0uTubcldXE+E1Ma7rBKqOMr8Grq0719SZgbUuwNbqx+AtrmVJ2wvr7y5p04/vYgSgdy9bx/8ES8wEiz5TuhvCnc2Uv7YhopECg7Vxv0IR7YnG8jLslhT4YgH/q8gLcZtoAcTScMTeCZwdHv4mQDFwEkf3c3ocVziwFHoPvy1hrShC5t4oDPSipwEsUy2JAKpUEVXKpKRzwG93UYl85UJpaapSTdbDMvdcvBoAqZvPIS6sdid2itsgXYULdCOlrJgQHeLIBEMvcovLqoPN1m1zQihWKI6LwwyiH+tTvdvLa/kXmJ8VfTk0jeYu/rx557Rf07dmnHxBEE3UbUlTGWAUrhIdBsESonE7CkpGVYn6XQULyZt3Op3N271uxo3TWPCQWFChBpAR5pWbYlTiZSMT6XH+X59b7GCHbSO9Kx3pmcJZQf9id5Vf/akZAui19KOD/Q4k2imsQKDzjFTZ1kdQcPMg+XdzAZ2LMxRl6RiDeKWdtNlY7Bbo1FjJBq9xITSmZMpjRrDLndndsgWjCeITCPYTS5WYS7IqbTt+2RIuKaiXlmLNtlKNlegyGQH6FwKlhMMDGoupT+5QkUXPpgXEU6nHDICy2RJm2jZkvZbxkYvwxSxKQ+0pD3Uc/hRMnCGmKDd7OQAbyekffu6jadrnVmjAuX99fz1fvXpPUl3NluyG9Swc+2L+ny9eP6Lin+rqBKKYkODmogKPfCbccXEuP5O74Zhd3cbj/S8a3gsUjUWhx41wf6iTg82u9TxvnxPnzL4UHk+kp/bUOYeAP+Im57oHQpojtpKFWPYOi1qndiWxnyiJQZOcAI3UsyLO7BtCKNpTx384eFDunh8OKF1n26Nwqcb3vfhIRwSMN97MZnRfqVi/KvWtCKP/x5LkmFHQsf1gcKWaIEcxyWROUnTPiSHYZgI1U95gwi2pRLxi3jmhxboQNOBdvS11L9PAUSPRGknSEizX/csIiCZGSIPfyDTmNT4sBgDSPjd+GJjct8+20zCRBoFkCt0L9fpiN/IEAc3mMuQfhi9X6cj5eW6TbupZBPkNNPAmhMqYnLa9JyCVQymooGJ+dG0X5ivXTC7x7nQ3HQhfaGxeX/dhaYLlZaMyoiQNGMg2zAt4TcG9dHf5K8U0bwz3ejHw3Fn0jT/KXV37lo0RxdSLYH4lImh28Y7Tgl+z2n3XyZTEuAUkU75YqfvMy9L2HKoPuOLy10uDHhHt8InG8+IFeURZ90qb/UXHq/ggL5t2Zw3yFKED7hLnQCDkrZIJqbpAzpFyYCTCO5jGnu72nzIYry09Hy4Yr28eHy46Lz61PfhyvF2xhuRZj4kMXycBQL4kHKaI82/pv1FT33tXuJRNbocDNIP/GGJ1g9Vag0V3ZaoH6lyJJpocTdBVrP3Ms40nxRIJoEopMNeiWeFWtx+03LG35EJlx+E87b3YsCPQjBHuDwelZFqbimAaz5Q0ZaSw/5vGk6J7DMtfwWJD76BJ0epQCjRFUcu63fg/hfNB21xUtE99ABicjx0tC0SBd4dIFjaScPZtAGxSMmdiXYzFowh1WZ1fjIWPmi3FS4pPeK4W89jJk1RdFXY0i4ig7/JPfgWBPNtZhMI6sqNYeXG6NbqLe2sTC4prn4UZ4UZOOSts+665XhsKOPSOdm1TSP4Cq8fHU1NGZHm2R9doMtPU6bOmDJmLwgkiJCt7Y6CNR9LMG7bxxFUXKemgRiMI6mduHJv78ERCCRv06nmjV3YTrafNPEa/DKxDULGfErDfBsTqDaWK5S+wkdRLIiqSu0nK4Rmjn65Zk4kFXeaNxq3bU/7eSKRMpXbXJgZarumLeXZHhmNb5gANEFltHG2MJIrGiFCGP1bf1zW0RdlDamoZndiUU2xXFRDglFNCckoGfVf3h17pFii2xchTbSmZi8rnRkjZOqRV46TApYPL6C8QvlK3P1pSqOcxzxLS5O8qBEAAC6m5GAHGUNwMZHcYEtNpCPIK3xSiwybuHwRWZ3kBVYrpzD9Ir0u+KprvNoPFkuRhLobnlZtUgTS6Uhr3I2vl5APMiPyu1grKsYi16jBH4Ixt6EKh210PMbQpR2HztsE0JqBt+vXBbrWsK006g6bwJUsQ1ANPaS0foyR06X8BXRTd/x6h+oAJ1+3Zs5+xYwabwD2Xl428HIsIHqajDaj4gfNfNbuQ0e6uYlFpf++M8NlX+7WBdLV5rnMzoRRoteSam1Q1d4nwG7ZmJo5ZCWH30RBw+RQpPvk7ynnnzTL+SdJHDxZJOfr3bMrtuPaQbnCo7EG/NC40c4exczHgZPFOkQ69BK0y63dVT4uKjfeavdgpXBkgUdDkr92j6XlrOGMpmig1BiTSpmyfseCJ1XUxS/rZpA0K0Tp28GvVsoyQy6FLHn5fLD1cYifDotRFiKi51Mcxpm3Hq1+qUG9vQr0UnpvKLPrTo2jSGolFqd9GqU04d6RRgywFILK8nLu9gumDntMFWj+1j6z7IKhww4sXFvptyqWXO2Apjy/pdy8fqEy9xz4zFLTP9Ye+JovpPe7m/58IX4h1VzmYfciCIeCsseaqpv1H8atyeXLHbBBXbkiCa0R8+XgN/Hfg0ftOIqobyKnLuLuD8vTxMi+iRMn+yZuZ2VerVvidt5y7VV0Z23cR7MOEqQd9TsNRJ0T/X1Cb3MvVxSjFU037E5caigWlxpIXGooEpdYOGig15cGvX2Br3FcNLI0CS+dbLD0x3R+tPbJnGH0C6pDRd0VDh4o4VAP37/0bgABeAgr+omXA1fMTQlCijdw0/1iCuS1MGMR83MxgUNKdz7hcsP8xsH31JmmgC8UrtVOt9HOBj+J+SfhaAnwYe2QDMneiPWVc6rzQkUdrqALIVg8ES9agnqrq1CHxnuxLWmHgb6Iv1vHcFD3bxqrj+pC1aoqvXIVhlIoqo4xQYYnSlU/oNc+oLn4DgL1qN3n1zFcy3RP/tshp1WPIbDmIXtrZQXK4dr4a4uomp+byc/35ntHt5YfmKv+Y30ya1RH214qqD+lRNLHOgLRBn8le9TO4j/XXmfxBvn+ehZ9O96eyqIj6IHvsoWJpdzVsaz6qFeZmcwq/QuQoAU0hD5oIOXTHVGcpICbwYuUyac/LRU27hdefac8/UGzyKr7vMpXoiCeCd/cFAXr3G4N02y2EmNvAHHf3IZi5vYJ3GdVHjvIYmglQdR9hgiJpupqDvhqqjDCgROOxFWrAB3l8Z38zXUndOzAivGykKOupsoHM8Pj8Rhe5c9meHwL9+Esv5h/DyPw0Xlq4HRIZk77qZK2nP9MjqkG3c1ldR53na+kvypP3b9Wao0C9xaTCqO0/9gD0q6tUcukcmOryI0yp2GN1ol/dQdTufVxVPRfuE0O6q+PF8ZfGIEgMpGYpSkOEOjYP3MzNaKZGqOZwq0P6IN95ZXSd+3z6hqQMqur1cnBf1PHZ90YnnJ81oMIVP+b7/MqigV9f5HQINbVJDVJZZLZZzi6zicWAqic6qxAlcbOBj0yJoyu/htGFMoOvtcc7PNCpm9lYRj+brMa0f0/VCZuw5WBFwHkShf/9ErMSjgvZuTFMC+3eqPwCgPJVlGiEZkUmBJgu5//0GpEn/Xk0NxAUVynUWppFLVgBF7hGd1en1N37GLh5evCrcdGZY6fx6k7V55d0IJKm1um1B0rq8M9+WvrRd2mVOd1hGEGplZy0z0YpaDvBZBfHZ1VBlbdn50+60GQgLweCJVA9g0qMy/z77/NL6LNCWc7wyak0FN8NBCUgQuNA00GaSk274c/BtrK0DzwclMbHNmBUrE8wN6/Y985lACHOXDaJDnfukPBv8DqAYa+yVV5KFq7a3dAAAaDMAO89aEI4C0yI3+6oE7i7OYNrbgJTqculpU314kt1AIJIyRv3Heszek71n5z27k2pe9UGyPO3hl1IA6lb1Mb1hYpLaG9We+ssrIE9FCHgNmKNYpcGEcSGSKnILOEQaUwEfYJzaklZIaXKzxtLSFecY7A2rq6WnjSr3+ymZqRSx4AjFzyA6B/sjcA45N8Ahif5O4QBjA39NIEAd3K6Z/IdSstbNceck+TJHd9myzui+kq2XyPjJHcSVfP4kBqcmjHi3f7XXPqdLoVNXWeufbvB1aRX3qBXlrGnwOQ3Oqb3NhLDsTyVoS9MK6gdmhna/k2KgP3PgAaba3fyT/rz03cBRa0fz+MZBwN2fqG0F/EvancxD0MIo9B59+g7tvaw/z0bXVsFr34rT9Wlp/lHsJG+gQ6h3FONvt/7unNbfTmVtEZE88TdGK9edv8hsKGdT/3XMXG9gufgxOLGMp745bSNwuAMfgGRj7tUd/MIpjhF2jPJwLCAuye/PxDI6rijftbKyPYy4X+rWWMBVPofZ/re27yPobPHkwJpguxzhF07qgp8+VWnwNJ2fsjuyIkWqBWYLLBfEOKOoin5XQajpuWi0Nblrvpcox/XoyEfFVe8eGjMb3S7L2c4iO9TwqEw3IwI4dQa7SE6yM4A+7aTk0r7K05ULWj08Ire7Z7VaL7Dd2ag96XYK73zWLkqeEpZgtURjjVwMDXFMXk749uu/jJiJTAHvS48kvv8psDVcqNJXV2jQebZzDMRjH2mxPq8rI6eMPqJwhPEc+fqo9u4rPM5BCGyKIRVPr7lLmP+F60h7QGTapl5lCZ6AqyPBAKCYfA5ugputIYOdQIJ1IwOlLhNsbxkryBaLBNjl0CkfLqGoXwkuPBNrzglziajOTNyEEYPNjcleVB+ApESNs//7QX1gi+yCbaIffu/dzNfvjqSGcSMcgdeKUMTkADwKckbziCw688ulr4/ha02JGBr/zzoUL/97zwoFHCF6NSIiPF6LHD0+gyMRDCxKXv0Mnm3LQy+L3kxWivPhFlFYS1/M1ZyRvqiKM/TEjuHc9vflTHnuQWn0jezsQlnIkSujddHCn0vin0DkhwyDX7yySqiIiImUAL2s/wOpS8FhrWGlSFYsJcIJAxrOR2Fb3rijWsjeG1uIR3bRpVmzkeppnt8bTvbQzyCIzmFd+8huppiSEx8IHLBt8p4FgRVKtTZUpKy3FToAT0dNvSEYkSyU/LMPlCmlt3zOPpuld3RIpp3mJonkBUTmXceNZWgcNqOoPMR9XpftbHBKkazZLp9RYtk8Vzzad2uRQvuVJilGielrfKhvfCdOacQ/zJdkrE2O3RS+ewzulAql3OoCufc5CfgkpYqCKV6Cqt5NZdQU9AYiqmGuUoqa7pFfGySDi0CyTP+c0HGCPMeVVVlVcXrTRQRwNJlqMOUIjKZMpcmyuTRaObIO9HfCvkcBg60RqJV1ZXVXmKoibvEcHPB13q/A04MbJ/XF7QqNz/YoSXNW3vcKCcnKKDGHSlS7wrefdIhZ4hjJVO8VmZF2PLcU2ZHT+SgJyIP75HokBXL9hoXRzyACA9QeLk2oMLHLLUd08AHRGvDIFQsMXD/qo6EKDw8b3MSC2T/oixD4fv4GybfE1xxhAwEkIE1waZd3pFGXypDr9Xl+cLT77dWltQ5ycghdTEn1GMcqCpHoubhVmW1rVet0T+uwGDq4ueFAYGMKD3cp9y/Y7R85aOS2Lr4UB0IHUAIXPX3hRu9xil0nI0isR4u1nouY1PL/df6odvUSQVSbcTFQ1fyKz+T/IxGv7PvFQXbmO89uEZ5foPQtQBvIcwIjRsZDwo+ee9hfFVdKo3/EOh9xYzWo7Vnl98rtwc08KC8bGGQodVcseFSC9cNOyxSqrbxftKXCrXgs+IFXe+eMV1NmQa/OfP/Ff9ieMXG858c+544+6WFUBvyNCyslQ2llbnscClBr8WKhcbr2CisQ2sdu0bKlM+LsJfdXIQ/47PVgLIJsl0lVJdBalSs4dAQ/dQN+c8tJ7AF1NEH9Dy6kidklu93LZH97VvFaQ7/2embRvE2At7Jd5Y/bT0954neKyp9DTV4LZHlzcA/kgghDeXE0vqg8Us/F+YeJFV3y8VJjb465V2HUdtaZdOnV8F/rsB/WmRM5US4h0IGycCKZh2ifiRRLzD7pV1T7GLs/N29/r2JN29PrGz+jTGM2j5q4NVeCAhtppAIpuFLwp9jFrryVRG2rfPlJCWA5I14HBri3/bfiA4fH3xCigYgPi8120KUSwKiHiXMKDhMG+CrS379rW2VLQB9eTQYSajR1BTT4e5TyJCsV5gA8yMBhObPmAw+T8d4AVQkYIywOJoYOuqD/gw0C+3ow/esZYGvzPx8drFQ4GSta+KdCImOy2hSuW79fzmTeXGaOHVgpgk3aiaoDeD09pfzZdq4WgikXLzrhKIhxIxt2c/7iH6fIpk/G6ucsgvOqpnwhALjeDOxo4Yq0aeTsT5x7EW8tCvP88gKBh7UfSfU6Mz5B99egUfWD++y714lx98BYwNGKE6tgS4IzemhoHNHuYPbB03AYyA+QBXw8MnsH+oG5MwF9Vrwxj2l7n/2AuU7ydfq3PvASrwZZRMBj+iO/ynPwAz5QbZH41ZA0zuPJtIRP08YrRXpYV+pBCWaPg8l0VBfo2t8lZ5v9BfseTOk6jrQvlNJWmsARDv/kKtCWfAvn1uhkE38NrPauNnjfHzC4/nstFqzS9tlirDmqvCNzvxu9r0u8b0+wvqPHcRUmqNgYaB++fU2Fvz9Cv0PFEGPiijd5WbQ3AwV4fXOZAULCKePYKxHz9//OtzO+4K1KJ5P+BqGtPWqUazDOchD2MMFaPQjqI0VSzlTMThyUqoVmTKtK7itt8DJ87BJbyIeb+k9rzSgzRjuxykGY6VZVwzpM2xbcEZpZE8qLGzmx0IDvZQxMcLxdsWyfhooXmRFj4CWMdgIyFfebW3JWNJhE8pDidqyRtDdVxE3itMEn2ErLcLTom8xVzZhShA8qZZGGhwlAbO/37iwHnrttvwWwgEgmvKQQBulwzOlxiY8w0eje9RRWv0+M7Gtkgyfd6R2zc47LUNu9tsbV47THREAxzcEv1iYzUCr6QBk1ORuOzXkdKuYIwEix5cOilCzcg4tljkeDh8NEAZ2tt2OikMXV1ZF7DdrfVbPqkMEttgs/gKBOtK/et0oJtK8V1LrveH3NU5LCvjmYYLwqEokaFCkFe494FBBQNxmLnnInJKa0V5+s5oBTMMdwb/WJvAO57CBAjy91BaHvxoYHawqqryIHrYtCJRU1ljNKkMTBdu9Rrt8LdmXNR5iqNY/33ivYtvOWDTAcYg4pCQIF643QsMUR2eVb4bxnNW7vVrLfw7z5syCSvNvefg1rhrrWyyl0U+KvBk089b/KmfuPC6fuZl/sdprTBOugpYvV6JW4ZTgB7sXeSmaG/FIyMdY4wMwQK0TYkTWzLa5CH+ekpoInGsI5c6eE+9O57vvY19Hh1Q1vCkxNfWHPeYqZB79BpWo/Lxg3EBO7DiajoSyGSiMnCIVKYZ9//Be9Bz3uLhN/QNyX7jlbCiFjOW3ijYZ7ONQhSM3iBBmd4H4HJ1bqym3hlV735kA3YLTaAExadhoq6NKoMDysim+uapencAoze/Wc1fm8wvTtGtoVnZ00IlOJ6zS3uDTv+cmtl0qQuLeA88dEu9/sig0sis0v8Ozta5l5vq4GKhdxOK5Z/2KTMDlSqgurBY+H4Kq8HZtndAxWMa3rLsSDtqqxSJBCZvh5Cyy8/Eyc+jS0MG4nShQzfhq3gZzrNJjKYprrWY8YP9hTuTv038av38y+dV/EE3/Hj+HVwAvPkyXcPbFqoa8DcdYrfZuEKtxfvWMYd9K9R6psF/7JuvTxw/8/XFsw3HG4+f2+XGFWoVYoutNjmb6Grnxk4Av8Q7qZMh8ilt2bjgD+xN5dXV5V3VGs9JCZ7zz6nxhyRI053r1vKQ8vEO37zq6z43N858h1kL57Lmg7hUh64ZnIW+5HinuP+QlIF+mIr6i55U5ta6RR406iQy6x7I9T1X741VKjOT+ef9GGV8/DEn5SbewoyU+E3RVLsxmOjg2uriBtpIgDA19iS/NA+VleXl/PNvWYyXUBJrqvbWeD9zcModT/B2lJKDtDkfa+W9mXoBW3M8wTSmtwko5AHKiZlNLDieKJOAZK4mJpcLowgETaxRwqgKwYpQS7QO+AqLtXwvJTUTNTBXMExWADcagKXDD0TFC4jZscYajetybQEN8lJXR4cAy63lHkBRVHk8AKzCuuxdyGWHRgTHMq08ceOz85ITi8gW7X37JWR2OxFJt5UHA58WkAkrUfTxM3H5S/h9FOqX8GqB4NEjF4NnLMP1kIC38Ykk/kIIbh1L5mKmgvwYAJVtzWnX+WF820r5UaEzDkJUZyBqCxCz1wQsm91L9vyR9NFEPE6vaUWIaN3AqvY2bUWveD8nF48a7qUoAMyGSGZviu718XcDDZwzDUOp1vJAV6BdVyANtrWfg9EvHXQPa2SwBOvca+X37dur/ayg8C1yCJLEok61UsaZdo2u2hOLZrm18ABfgkc2Cj1Dwr8MeaZFV6f3XxQ27iuTT5XFuz8t5San4Iufp/Lzd3JX1+hMNViYXsXXd3qL3Vp+owx8V1i/qcy8Um7MYO3Na+rg3c/URw8Kk8tby6uoJXH/A66IgdX84ix85mbvKh9XMUbDzTGl/7p64+bWygw3ozmodbrRwwgE9h0hdYx1I2Ek2hoSeHSEmXnM4+045k8d293OEDgXSAFY2hxSx/TDRiR9NnrM7+44xmUloVlM/o493mBH6lTnMT/kRju9fz0mh4/5678599XFfz9zZLsNqd1o9d8TLdSkXk1vuYXAuY801H999KuLx+rP1TdRCxXtzXBCwtCTJeHHDfhHUgS+NBhTT1GB8JhdRXMbbUzodioQlMXxJS53NcAXANiubJ3EuZyJ8+rp7SaeYc2Sr5JbK6rDybn+27mXH4vrmPEtqspKpVymqGru/jr8wqqFiVeE8OQkAdpcyyrz30NCMSpUliva8Fj9DoGpD8YBXaIbQIEvmOFZyIOvYlpQWa5oASblrq4DwrmVJ7YcQeuvksf8PIxtyaoy/hVq2+/mCVle7fHGT+tFYkaRmKXI8W4o4xYDj5qj1VWe/Zwv/hFTMdXYnj7mpxlZR38r0u3pokOuYbDFlQ/76e3tii3aq1Es3VSN2eReDNsJRKPUkJih6XayPwzCEmcMSr2m3RziCEgPUNW1px9PX8RGWI2ZSUcPaqN3lfUn6shLUmAeK4y/UJ9PqMM9qG3yelrteZ6fni086TdJaHvEszwH0CQhA0bP5DkKxzIRlVlPk1Q4ue/aSVBdHM/NrCErnVwwS2xh8viJa2F0/KclM8MFtoIPcqicnZ+8o9y4x9WIEdVJQnnbJZT7QIJYQQGPQtm5mkzYNbvU4XvKjcfK9WmugiU9eB82CpKWWKv4eR1PKhTpKf/8KUhE+YFXuds/MqkwbOn6E7zLBexG72IA1dsv6HbNrQ3xgSqQGzWmX3j3qFL/yA2+QvERfmPqjRn89ogLuQmGjAea0aHCZI96/Qkcs1CN68dVpe997vZb7ely5CXIWKxwjp65B/vV2/zmKbhYmZunpZvHg2dnXPfiJWRdoA4ryuPTIynCgnSJq4juNfgHK+kpw/j2iKuHs06LLOX6QG7luTrUA9hS+7R6AEPz5FFufGedBC4SNEeEr3aMXkckpu5Ucmf0WUhQxRIwx3almcYDgLO3p3dr9TqrfTFYvFtfuYn763APKSP2zosIY9492rRBbdMbo1ydcaBheMDDkBtbwIPDWo96e0Ppe6PMPNcJzkPC+reVMDKk3DvKVwxoFz6wisuPsUMdl+EX7M+dJ0MZT4MyZekF45e/tp5b/ZajLQJOrAio3h8B6sL+n5tZYbTgHG6bzPmNDZBN1Dvf5d+P5V/dyq0821q+rcyuq99Ouf4+NHuwiuOb4ZvD8GbuOUyiWZdwh+9Ch20gd1xfVsZWWX0QJoIy+IEuDnCx2Y7VkwPq92tImc1rGAH48WJ+9LlYD8A0nt2F4RbKOnRm+NVHbHKQw+cDXvd4vqYBoIN2T/7WQ5686GqeaAhcASj9aQ/EqGVkeSFOZ+qLBal6B0GqHgSpen+q/hcIUvUWQaoeBKn6UoJUgx/ycF/Ej3/Hj78mWljCwo9oJ12BYR4+SRomJtks+sZEfOXglyAwUwslXoMBiY6UfCYV8rupRb/fauqSzWrJPO8lD8jTlcrVHuXbaXVyXnn6gxZQBYpRHu4vo2PZ3MhL4B1QKZtbnVcnB+E7NzaSzT/v3fr4GMWdWy+0zb++oiXQSq5f4WeaZoeQoJCj/XbyIw61v8zhPbECTyvdcshd49GG5qtE9BIKAoI6+/al6JHxswrt9RFwgZb8XLJOM00hHlzR7vHxv7psopej9DZNRKlo00UUED88PpGt5VoyBazTdlgxA1asGJaea8k0y7cNnyDf0iB7I+n6FqjlYH5D+QJR2AyQgIQq2uNQLfFLN8whqxuWrPivqNzYrvWSu5ZuZ4qmBUlhswdZRwOPjJPZg1llkC+XUAr559TolEvpfwtiEEi+GEoO5Iq+IeB28AMq5nv6hHghzlq4FzA/3g4silho/nLrIeSAVM3LjxVCyd6d9imzoFSvvTyQCQuubpKUxM7O9ZXJFdhTiyQjYDoVrKYOchNqIBYhpm3s9D7Ntz/8Pl2JkU4qqhAX6i7vr7BJzLhgPv9RBCG/MW5+HNUCBY7m52dF+L2lt+rC8tbHPrbk1RWpenKrg4wMtcnrgnpu7Pv6K4BJZNCtaFhwQFh3F8y83SaYaHJJkViiSSUIYWITdlrY5KAiyw/KQv+2diUuUWV5BYE1tnv3EFuuM08tpNrT2zB5ABfejYWdkbgLNoueIEyK4mSDhDQfGC283Nhavru1OZ67vwE16SyPtNWnJKqYL/TnN/sKPVPqtWG8twZZZnUJ5TtUfptRVt6g0tXDWYztuHYHB2uhF4HPPMe5/Phq7v6q0g/izC11HGUuFFsAjfc3lZVvlYk3ZQeqoJWywoMbWxvXcwBx7gPdx4HQ4cZTmjoBC/3jujiXKctXxSmNJ1ZWnRvJPfkuq0xs5Ps2sur9D7mFgSzkgZCuXn0NuGV5AcAZMDc2pEyN4bc6fx1QUOc2s1vL19T3c8rbl4JLbDOr8ToZDUCAgNnCmz74lYUpARtRVrm5DL8Kr9cwQZldhOzbuRE6TubebuR632fVJ88Kbwayyq1ZBRp8NJ5VbrzNj/2oPO/PogbGm1XgZbME+OmUsrCMoNSeF1gTul54czWb/3EFIOKWBSXgH2w9NzKuzCximjoypKzNwpEqW7i3qQyNKn0j6oe+LD7IIYj+BaXvWm7xcZYPXYie0ree5Rd4og+0jGRZ+C6LIWU3hs08k+YZ0nxmslIZm1IGH5rXN086WICFngf5TXLHM36jkodImf0ORD++qBJ1iI3gGWb8MawzcYSgyD+FW725oVG+ihUnnLElZaAfjhzkGRir441636w62qs+QTeG6t11mEycxaIWClnEG5Wbg+q7O1xSoNh3Pb/4EWAWnvRiAWr0p6UvYdHjkZ5ap1UIoihMxvzKD7mhl2RjtgM6W+sv1cFFlrbpOhj2NxaX78Nq1891vB6FxDyvBb7moyDx23BEjobwELL8hsTpel2cBrlWlzCZ7VjMiVHTsYh54WlA4zWCMA7Ss9g2YJJOz+FSnntgeZqiEd5afQW9/22epkqKwru9/NZYn5yMBGGkg6lAmAK9otqHXawUKh74x8v1fPyPFzaCQBS2Ah/vCF6+ofDBP1fstxbwj8MNPuJb+Wd3Wg6g0UJ5MBDP4u+OZKvlNz6o0wdACURSnn8V6wqEfJBHuR30L2b+bVE30F7WDO+SpI5nKk1qeaiw1+igsX3pRKMfX8UaK/gpkBThtI8KZO7LvcIta52IxVlcwOOr0jw51Xc2Gsp6VdxAuUDmKBxATpRrqJGf6q/xUQDt2tDtWyfgQhDK3NiditZENIR5mtUv4Y/aByBLuanzXlM3A6iscaoT41vU7tHEbFcanbo1uoPQtDeeyMiCXOFOv65GaG7LiwU93nDSjz/Kw3xICXcervJc1sv5rehhKfYCRJQnJ3x28ttsJUzmE0yHRkTT7y5KIoNBgK89wTINy/zhpFb9aFsg3iqn+VksTjpP7nIQXKAcGWB6JK1xJ5MM4zhpmqjSvn3m+cPqIGlE5ZAbRgGH9ihM4WwNqk3iqB32f3ZAe5UwV/GXAFNWXSvG5bMDXkl58ij/tK8a5Dp8eL46R26RtMd/E3Zi6Wju0oIJf5MklEW8EjCowq1liU2f59fwbRX2z/lxqdl7MRixTMlgQrelL0IPZxds5AIszspYsFRlgxSilsABawWD6ME4Ulbt2f/5AXbzGTkEsHSCQQkHiiEgyEo0Ud1mjUpQGPrTB/RZYKUZYOb5gXeakosNAJCvJP3ayL8lE7CNCDj8WJlYUV/CcfiF8vQd0m10XHlyTZn/HiiQvzqiPtzUqYpK8lRGCExwlkD9/ndI5DYrkdsciaypDyGJbQ0j1dqQam1EtS+qiGptkUP6Ov2sxGo3aNpmpanWGmQARdssFG0LoiIQKhzxxoi3qWUOdUsRk9m1ZGHLrIJ1yJZyOtCtY1h9oAhBOF0XV9DQrD7AWD58tLU5p65Os1rVV2elUlHriCw40mSwk4EOWFDUDeUgI13vr29sPH7u4rmTxxsam2zbS3M2a8qtgC3DezHeXe8XVbe5zIh2AiJu56Eq47jV5ISou97Yuup32rrqHbeuetq66s1bV/1OW1f9NltXvX3rqt/91lVPW1c9bV31pq0L+4rZMD2hyxW0v4h+h8/XW3YhvZrXKOq9GD5bb1Qtx0oMFH6IXane2JWMlrmkdV+q/233JWrBvjMhvrXFo89diHbWWlhWOhOVOSduMj90kHGKlwhX09dL0aIqlR1MyV169WQiidlXSrSdJM0lUwbMoUybXlv7MoPvaifNTi4gPsz50KIxyazpXhNKusp7LIAmXX5aL6hkm+a3YssDXExffbGK9jIJY23FKv5mqGjSq0PtHieBQfr7636ygiftV2CFsLnAzsIK1zQu9MCDEoU+B0msQJMyxq3OLf20lO8ZVx/e9KGRFyWKlxqP7jBIDn7tDwaiQVKpPR7EZ0O9816cmrTMU1/7w7EMlamuspSA+hqouJz5n359LdK0ownvvDpFpY5kg5z0kyZpcY/5/CnOW6MDW6sz0OcLcd3pgWVnEHdgfOLj+nRzYqXYP9Z60eTcRCTUKxx4ZT05on8Bpe/11uotdehp4f6M+mGQKanevS8M+6h6GZ2BiKZi4deh2uONZ+gyAKCiQeDkAuOLfG3lFiqBDj1FxVMozhZ5iA3Rzo8WgPgGRZgwH1QGevjk5api6z2K/jGyWRi4rsxcZ+w087ZKrsJ+g3GYTchhA2juQPh9v+BybAPa3lrtU4eew8mwWn097SITxGLwwnQRYR42GS3iN3dJbxipq19kVZo1uvGwzCHSOG4yjBWAZXcAMN/silk0T2p1Y1361ML/foIZtCFhXylhzo7hxVIyTHSz4pUAom3Z0FQ8kGQHfIafUZOTYksxq487Y8ayj2PzcvFX1RatFVsaM/4q2ynDMChOpiKdJ+PH0HHw5SsiLS1Hz3a0WL+h2JmOTFEatKcnWSlX4qziFOwHTysdsIUEupyEnGAUGaclhqd8FIqfCnSxyYLuT6cp+4/1yctX/rE2Udtc2eo1xfjUi/y56eee4UPNZVn4d+Rwc9m/WsrVigaPyemgc4uYY2/1QupCvLkMAblMkPBNLGqYjZt3LnI9AMDSHsdUzYOzY6YujTNw9uzoXJI2Bi7GHetqO7WdfFYL+RVR7CO6Tkj7rZ8UUZV7hUTwWHObqJ1mP2fyJY1oBgruSlxx3tcKT3qV5Wu6j1P13R3i6sCkqUU2vS4TSNWxrgF/6E77aw56tALCbuNwzcE66e89zyRdjZ1+mfZWHm2ct8Xjb6Tu1jlCV1t5sqOlnMO/Fk3wrraz28vNUO9M3I/FgCgtWh+q9u3Tk+RODJOsCxIXvRFdlNi717yomyLNtcbFl7HQydwUm/HoMIvUiAmqDZhfCzvr9MBt634LGnobHhi01AwqXBalogWD5HGm1pFtqRUJdVsdsJtRZomLTxHF1kAG1WzdJFIfQbIwASvSqERqWOx6W/SaMMza2Qgx0b0WF08H0Uft0f9I8bUe/EpDss0CCovaDKCKknawfzqSSETlQFzwhUT7udQRv6PQ3pbEtxDGo6Q5bbelPOs17oQyjqwtzQbfUEerZLNUdm+VVb57gVawmzeVwZecpD3oCAtenMvUJY8xG7GbmUTmvL/KG48JDoujUzTJI3ypEsn4tREnU3RgJBFvNSll4sACVwcwzKIiGRQVUViHX39DJ7iZ82V++N25HxMwhJ6QXVsa/U4rog5r+BwnR53JlwWW2l9d8QWcdEHGbjnhN9lqAuhKNknGE2XLCThQEvp8ntR/8mmv5YSNP5898gnnSYNniE41yDE/tP9H8obKdq6EAWoj9H3AcA3YJB02hGt28kwBci5LuD9p4unwY6vgiCIjQj9MUu4oSJqFiQ/KzCK6p8B0ciMH8iIJnXrVWx+wKrFzn1vaTVlPrdPaxJHxOG5JmqD/sTBwA+Tg3NgC7Uc4ISzaYXjeUntWpTI4Cp0GAQtjgzXSdoMHAmHX6pFMnvqdOOPOOKi355Ubd0viUPTMpbe4I+T8wjV15EVJyPn3C7Qxf0BzwenRSuG96Id76sqTrdUl5facMrCySxLsckM1kwjEz/KWREfGunlgKuxkmF5i+zizrRDEHPEkbiLuEmDrEAhJztbzu3nbjeAugdEkULz3+Jz3IxaqP31P4nravsSofMrGRN0zdibqcUfma8EYObcUZ4zH/Eb3i1ljPOZhUOIhI8YGP1Z+c+YT+Y1x+ND2yjNFe2VL6xmHjfJMhXnm00ZpTfKxxv52VsGo1oZOFMVP9F2IfRLdLKJTAmPdAzbFOd3e7ggdEjHuHxTTpqdxBmvqjjR7gEfJGW11WvO0ABqOKxcVhJ/3OrEFgao+HYv5FB67OZ6Jq4hf/Kr1GYk7Lk9ULnRYnenM2ZPFIxtohdSisT17smhsbUm/fGxZMa0UE0Dk6wirHdZ/6bW8t2h0aXBL84mT8V/EJk7GiUsQsvSrRMMsrxazBVisJ7eXtuMa24iUZBsOTfIKR+jMSGgGa1h6agmqPbGYj5z8dD7CFxbOC0hs6W/uwRLglUSrh5FxWjJbq2O2e0COFfYpK8aYXm2BVCfMeslxXXxVtCy62r+yGcVCKbNJrLer7avttzpoHqDgJvIVnOWhOmCAsAAhSHdW1W05Rc0eiYZORXQtKv3QAIfVUEgO0YSAksXToSWkXevEM+YHs5ZoKN3UEiLrpyq+Z4hn8IwLaa2JRIh//GfmEr6VsOTZ9mW0s8jvGz8wuq2QT3WmLQ98nMTNoSd+j8cL0vV/lnAiJxre31Tthf8qDh7w1sCf5iZCoHk/4KmpssrdfiQlnZ63NQITndIWntztkbsr/lbmRyxqSTbT4NDMvBz3iRrev/mwjLeTEs4HougDD6EQ2cWK4aJ8JsHSfH+pj7enaLgh0ba0vtrdlQ3OX2pYMA3nZUVe7rbwbfYBXtUPrMD6YjGTrmsYgs2wYmibJWRZP5V/hqWDh5tydySehZ3OU0LzRudoJ7ZlaOnMiRNFay126UQVHpBPnNDfKE0fzm+UxQXg5OZN1neaHycR8K7eJrUzihE+QOs27kbCpQ/ZasUyJ03HTFEEr57qoG3zMVNkHaiS6g5Q5IFaqqsvI/xCfEXb8IVrD+inHytPGKdKzK61TKETn/xIyffXzgQQDTieWIhh63rKlguMUKpVqpOUuYe5V1OSz6FAFF//61AvgkoIv64SOz2H0yk6Q8Sm+bGspArOFbOLrE4YYxNxvFD/jH1IYKLSmHQ6jAnkWQfljGVQzng7TYNyxjIokFOOib/nUIgGSoigv9M4gCiLWog8Gmd2Hg3HTZbfasiRhSNnaNiWM8jBhtJPn1AZeUequqrEy6esR0hpPxfB5/IS79R1Um7kde6HEVTZ/biBqq/LIMc/ZU/D4mmT7CAdyYiv7HWS5mAHPYBwRYRz+2Oh5/GOEIyBUJae6JV5XERcUBMIfH2ErKGXHNKBbtIdgIZTsox4kQkjvnO+Rb/zxX1CXfLRu8rM3a3lAQyFQyVLAeU5xVakaOhmQpcn2o59BTlAImNf9Mgx3aM8ntYhYD9Xbu1M77Ykzmu6/2AfzyXqShw3cDv4PDsahNMSqYznCb9wgDjVoPvkmJvOb9zd7lGbtlVT6n8n4rK+qRovS9raFZu33gBqdr8GJDfUsVcGqsBlb9w1t6dVN/mPKivWMOHbu0Hz+/bvxCL0p/IiHDRPtvozj65/ADz4xKfoIJDGk6iHz+MG0bZ9JaezQh8qlL+ZUX8cUHtW+dHcVe0q/Ww+an62V4YfWx/SEQO6ZMUrTi3Bo8eM1VM8QmnAY8ygnagvyLl6a2v9/s4jYS0tWZQXOFG78IOdqMGQGDRnxHzSwuklorxQMToVCi9rtm+y3v2AtvgY2cJTSuEIj1Jo2uHMjIyBy72dU66+UG9/YANmdizssqyfMInTrv84gROZRFnIB4ZOGWdTItNViZ6h8z3jpsyvZVmrOQoTAgOFGFkZswtnU7KoYFutxcpU7IlJbrA7mTM2tlq9l2IzGLynzAygWQIpILqKVCU1z3NFalps1GVy/oYqKdC27oOOPtgLXWH8hbuETmuZ5BGuyp6+c5VS1NxGi2vfPqQT/DoZDyc8lw2WRZtkfvPm1jo6cFPfodmTHhUpEnfblb++ScswDT/zmsDpemAe6pBTDpvSffdCuflIuXnTZS0ElCA1MaBAfuieMDXre5d7MWYrmAmkIkg19NSNvsSX5/OvhoTWjpggsUTqmN3Jtzm9mErGw7/lqGvSB7Bc7ERDGGMBV5b9iZ8OER2hc5Gkv8SqIoauhV0Zmc0/f5Z7soCGXhtDyNne3cHwcSubOOVhsSz3VCLFJibQFGf5oTKxriz0omuth0/VqdnC/Sc/LeUXH6ojQ/hWsdCfGxso3JuCHIAjzOVLb/4OePzcM4yuOWA3XxjeWp5VNkZ+7hnREWLHDmhR+X4G/XiMjSgrbwCB768qLyZzDwaUuRnAS5mfYmS2VkfgaFEYn8svPt0GGZYjHJDJjb6EphGZDQMH/Fx5gzhQev5pL/q2m3gimlweRsvIx8tAAq1JdBBsrGSTLoTSt4x2P3cGt5bfoDLWxoSyNA0Vlbl7AIEMG4fsIoJpRlhuL4Nx5ijBeJWm+wJJu1adEfcbIK0MS2UAA+WWEZjNNNGagvFm8gQBqOgJHp+eWVWUW9Xs4b3a6qCyjGcm3WjoFEEvCMPTyNuGJ/Lz35JZ6IPc6hpahlGiWH8hOdwYTKQ0r4gLyvpHKw9q7QikQl/rq78lkMJQA2VodK5zP/Yjgdmw3k9gBTIshZV8Y549NsKMsbgeUwe/U+9+VPonlGEOG8awscApuRVID9T26C7rWqL+kiqsdZcDwWDGR9wOOtyzCqIg2s7IXT6hXo6WmKOPJW8oFYlGYYdcG4LtVV1YVJYHC3c2pSu+kruJDrtnNT/4HqO+CcBQG76wtga18OyusvwGLRhKgiQJQYeJXnZe3UUKYGAWBgvieu7lIrq0uPlCXZ02UAa2gLvUYm5iDoALCFhu8Zk6uKljRZ1X5j7oFZW5Qdjb0GJ1ZlG6UsvXpuH6VAovI/HmC3gduTOvQJAezuMZRGSnZGS1ZbaS1srYvENlTLZVppLWyoSqQ21Kt1XnskICoAp2OR09jcwNwuTcWhnhSORirVNpsWrWJ0lGMnZKCm+BdoCr/SBwwoEE90tg27c/4MtPmemtFudpayqRTjfInRxD6K6LSs7jUbzcqeTx7iSW/MfaQ5SFQOIRYMW2BlIpwDrsF3KrpT7n0au9GTTt4IGWtKWMx9qlyR40rbSqi0KL7hKs2lEqxA3FMUNMZelPMDzVVSjMqnPv0cXgQL/Ss8bCva6yygc6wXVNONLNgBlnu3UmnQt/7uk1H7bg7MVzXJl4BGdEi73m5s38+ms86c5/VIfHjcBbv95w00xF3bOoHjvMMOu03882fIIrRLMemAjCY46tY4brtRT7pdF16HLuN4mLVDLkjoNmq9WrS9GtcjDamcbEo2jaekruBCTdaCrCvlX0a+QKjoZC0Yoh66uknxLJOhhlPfGzgk8uRbfQ1myPD/V0YoHukmDY0rgkGM4mMEJWBPGhU/4Pv5W2LGVI+CpLcYvOXUrKPr2EN3gaRE7/0Yb6L8/t5FBFwCe1Mq6ATmFjl8giDEnYJErwyxEJt4kg7Kl+i0svioJGNw82U39vW4D9rOzd6ya0Ktrga98+4ze/JzBQD2BBLh3PdMUb2xLJr+QUqm97Ra7mFySI41pPeDXIQTdtA3vRtarZx3nqaCLWkvCH5Iwc5ElACe6ip+4KjvyJxBQ/6Wnb9GSiL8aLQQTBMUvc3MC+fW7xy3g8yM0+UvreF24t4z0fbMocgRhKaqOJyxTjr/E61ZJEyDUJqVAEU330bf5pH4dr+wSYGLXNGSCwRmXmVe75vfz1eeXNs3xPnyNMERjuUzC9N5Vff8G2kCguOUHVADjh6vHUHdTszVKnk3htVOLtED3fxpL73fpQ/OYDUVdVcdBXrceMTp1NYLCX493+kk2qS6/V+e+BrKj/Zup9pfrhqvr2YxaS8Z/cYH/+6VVlDX5RUfXOU/wojL9CPyH4a3Igf30a9fgmlrIAkeLuAOC5N+IFDjsf1xBLhOjy/EwolMYMsYC1xUcLJBGqaIF11C6H9GXCDokrWuVYI2agNr3V0yB5gODouEuzysNhdrTz/ZiLAwTjhdbUu8KdD8r70Ur1+pPcjcdmzzl9Ls23Knp9ZjjopuLRCElSzAIy7Otl+iNIpLo747hXYiMfPUQzCC1iLgCjOX2WfOCgb2Y0BBr/IEJrceVYJA5l0I/x91PYLiGpXRY+KNYqEEZFdC2LfembzT341lXtKjwZZ5MYhqDfq0Za43DMORJo5avXZ1fxsDO5wkG6DI8UQ0+5tt0MCGWaEZADVtTxx+r1KSabsCRa6FdH4Iw6QtE7n3O7GEx0815+4J3dnQa6xhbjIOQi9IfBnjA4Ihg2/eMjLqOOvFZuLCn9fdi5v+DLwp0PPm6h+qcl/lEDQDGLTbSr1efsH2N+rQZ/sqn4Z/ATDovoM37prXDZMXhfF9H+UsnN/QWvAyZf6QWEg46/WPrwF5cgkejFde4UTBk4+/BMgk6VVbmO/y8c8Vz/VG71moIx1KrY0bx6dxwj8DzcdJ3/rKK6pqLGJbzxzT2CusL/II//j4/UnucM3yYdslvr3FxPbuqN8IdNM1odupV7CnNsgKP3/JYO5Xlao78RQg6fgJgEuvy3s4M78hLO7jAuC14ZyKT9tALgR0njR9jfhfUj+yF1Mn8stf63Nudya3PWNc5pv9tKR/fn/HmI2T2tOhtjL69BF1f6Cts9cxBr3zAlJCL+0pVOGs+Mh/Ys4azCRNfPXkmQznAeJtptjYQz5xJwimPXN5XsvhGd2ZjzhUcb5cY4shGKNa8O3tVCyQ/afOMofR90Fzr5nptbH/uUm2O5tR7hMXRreRVdgA28AlQZIgeAIDepCNpV6WLQ+ENEnB/V29DXv2iM6FHUjNZjDGpLoUBE4EJqSZReeab2PoHDBZ6V3b+J8GbszXhmuTnInlYV4A/69lz3RZXvc3w1+SP2d7Kn8MM99KeGbtPQnwBhlpvszd2Z1XsDPNCRMe2GvzAVfl/OwnMaT5Zm6hL2u+AvyE9AeDjVEWy/5C+iuR4OTv9d0npF3HV2m0fB5IJO0F/XCk1V7xQXzpuq8WuY1bl3KOzxpapNfiH1evrDRaoa4BmlopiLBpFGC05RxZCXVNNFZqoGucmNu1tr9zTXu5rfxaMpjFzHLiVB9grCJ7pVPNNuSoSzmeg4apSEjlw62hZIxfzuvVhu3z6sFogfSSR0ZeaOtExF2FflYf/BL3Q/j1jMsebeHarK3Ul0wQlT+eKR/yJPFk3IKdGFBRz6zMlwMmwNRMjrI2sRcmMsbB7GiG10uD7kZ5CAQtKjVRBJyWAG36zNfrZwoUk+tyiADLrkmOqFAt3lpvKGgB4I4Yth2F+MGf889Dl0X3TusJ/TRFWgT+iX7aDCXXgACIzufPT6di1iA8TeWFNNsYvwHZvA6/VGnCi7aePTm9BvcIAUMHXSGY9GE2HtStt4S4K25v89Xi3Z6ojpZcw9W30Jee7y4NbmQ2Xljjo8k3v9TEChtReJo+m0XeTg4OGGyEFOwXFt1Unom1OZea5FZ++VfDjqdRy4ffDDFogB5izEqA41CWZd+Q/DhXsfcleXc1eHKnNPxvLXHrB3Zsh94VLvzxV6HigzP+YXZ/HdB/Dte8GhmmCbBMZKS11XHSHEtR6WFn3WRFRd9ISATiMhs0lip5Xq0AjUwp2DPOeSeyE65Hvxal78INpJzU08aZs1d5u8hRrylNBPwfV68ev608cbjcWsK6lYMCZvdfn5ZxwlmRGSyvC0CBMadkQguDhG1kmuMld+bkO9u1594I8sbNlmDBXRei1milEWZwZdoFAx3Io31qkpTsXGWIJz+V3sdJQHMDc24KJyYZTe/ljaAapUpnFwboynIT8eDs0e/IJH3KSqYqbE/z051KMzUxDlLSjZxVN9QZkVen/NubTyE4VWO81gfG71st6xaQ669YsSGOn/PV6D9J98Zrsa4QuRytxgv7L2kbRabpRV69TTV7kLvZGYVzrstfmheXSFOfQWZ+yN+cL9b5WNOeVjH2fl56+rD6fJach1/WQPY5C/9ZB9/opjOGOb6MjwwiiSvi/EKc7CWK9ra+UtrtH3j7dWBlkmV/pW+bwjvFDCyf3NDFNDRJajwqRqZhXaoQ77/cdBsgnoJGlXspwN+LOuIkrbj67DsRvkRPXGTdg6hQf4ss//v7KDwserx2FC6w4sdfkUT9NSmdiSYf7B5g7dFptmHU7YShaiXSbO5TKJt9XMJklKfpXf2BCeYW71wl8kuImdCZfDw49NrfME0mPWMU8Wx9e25KlEOm3c9B0w3/TRlfr+qgrdrzXwltjxbr+N+/CKKCveqEgus9CGOMHW6tOt1SWd7eU3+mCtIbMfegp04TZ4Nd38QSrjb+H5oNrk2gB/oRSP57D5Xle1a2t13bpfDKIXBW33hp03m9VWMnxosf4meNPK9/TBCSy/vgoky/Wuba3NQP1K4a9UKFABc2J6cdNDL7fW7+sKOXRNSm8Z5VyIVW6IhqKpXmlXc8XxgOOxRCwOByJRGAh+BdZkIO0xlTM1UyORZ7lYL5Y5zHUcJI7tBQ5z5RLiBixzk6xNo8t8RR1+r45Oa1tEb4ldgsUCmCA0rg/IQw+5/QHAonWhWCe+TN31SZq72TE+sImpw3Ml96JHnRxynDEaSCPBAhUN63gSoSztYoGl0NOjTDxyGGpY4cBtgbUj6xpbUjbGacZ+QO/EcyPAKmE5o5t7YuWGhgpkN/0ZmFdzGfxh7RThw2kQWLByfVg3SgZGoI70558/xZdV3LhKH5Y9psssYPj0rOUxI4uKPAOvlMEJIQeSmg+zXea2sCiUm9cxKtfyM343RgGSGBKq/Axdp+P6qHpnQelZ42B4sP9hzK6bo8i6plagCj71whx5eDP3Zgi7gd6Z74tnWDM29pM9+ftlWUSc8k2vyMAGcTX/Hzjl4w8iBvo11hYyM3Kd2ni1OHpX9Gm3XoLFJpzNGmemzzya02A3S9vsOtgn0dux6a1M3CEy+RwuG8jr05XaPRT9LUEvLq2yXz+pyJ1iX8j45U5U6sPoGvjOlzE/X2REXA1AuhwjAHakymOtKU17M9QSw5fC0zJUDuF7YtpteyVGJ6QxPxasiEYAj50CgGPBtBwV4TT1esI8G2CJlmMJVhtNJI/C2TWCg1nc9k6tZSo6A1F2AAOQK6BjfgBcB//DukTj8AyH/0HrcJ8EMgpaAEyOKCvjElmoYPPs1BDwLG3OYX5ad6BnazRk0LN1F/RsRTK17paerVZ6tlrp2eq5DH8qWjHA4NeBmKzRBN+Wi/rYuos+sinK0XYAhG/ImUwq0tKRkffts367JRiyQHkXkKBdLBisJXT4ULXzaLs2BD6M5NL+H/5gEi9Igu0n8Vc1dQCTUb2so0XzNCGc3kCpZv/evRktgGGtJhJpNcgVQpFPgh2robma3US5qJKT4WkimdkdSYLhcigraIK1UO0HN2hd00PbyZ3aNLzEiqpB3ITNVfkGbDdV9fOOXl1P2b6+NsmhK8HMpaSho0J6FPqyK2n+5AgnQvGWNTioPUHOgU7GM24B0Ftd5UElik+BG04mElEdbvgsfOn4bVuvJRAxRiR8BL52Vy+VCBnVGhKhM51yKhUJyY692RaUKXrnZXtwTsv4OPEfqB/4a6JFr4oRf2wDEziS2ol6gRZjTLD4bigQai2HpWPg3Hoy9ItmBMCJYnRiEySKVrzrqYmIBIkNXLYELN41gABvmgYFOESVrTemQdnWtaBjEzKTyqIrr7uCPYaCQbrJZj/V7L+Mv31m470zqUjrkWgorSeKby/bDPnMBkRek9WQr8iOyGuyS/IVWSp5Nasqn9XI6krtFXK+EtlhzconQ93+eKS2lNfI39H94+7GA+8Y9PHmCwdDinCcI6kghvWNytoWHwj7cdeOymnk//RD24wDYVEmnPLH5S7Xl5DZIAdCcgrQgUQQ4tDA028KW8xutANflgzxS+1nAhJ6qk7vUCyWbuXzH0L04B/umaZPjyik5DQMNmmeUUkA6sE/FRm5OwOnz4wcByKiudz6Ouo03h2Agw/7SwqEdfs+fNfMXf34c8/oP6duzbpyb+/lFxdBfkf3Wv33t5bv5u6Mbn189nPPdeETd34NgOFRq/ZKLaMRCNWnz0GbSDav1JEJlx+ULF7STYOQTGXK2WrFZjjLhnSZcNGlCD5d1RzwOs9WjLdldqbMoP0IqIRd8cI19c4iG/mwSQ1qm6DhWwbtaLazBHboTRr6iprdUjZrS0WV7eJU0sSWzCGuqfNiV2B5bdugHayMjhJdJKQfVzXoEp5TvfFOfRngLhPv1GZ7NKqBRp+xnoqWS2RcjLY63ouhjiR2tkmi7nglwt8rMcIOkeDbq6gX7VV7/f50Ozr+aGRt86b2qmboMTTLMNFQc+Zb8oVjdklD6HiK4QbaCW6gfa/fb+v8vn2UKl0MyWFkcxI60QcoTYH2ZtNPRsNz+VO7YgNg60egnTwmXeGlBilFPk2u7DFokG5vhppW0/lPCgFi80tAKvkl9NDJ1PvXm3OUMgH/xcYcJa09/++ZcnhwYHQb0ngnBp24voyk9ZjkO+OcHoknYav6hcd0WJRdkfZI+d8MtXD4/E/LqU60mcYgNjEZBB63bUPpipTcJzTgZBcS8VzuisDUDnakAR78TFNZMgkKAB8zpxyHwYBvwkJctsHs9VZ5SkmnyUirnIiXYygZvS+cRj4azR0qAaE1ECU6iOsS+LTSgU2WWltLdhYBtIJsLs5iUFTz3UN21zZVGfP9zllg4yk4EjTKGU9diQxUo/FeDMdO+M0Fvk4Gv0SFb2SP4Yw1DzLOtckx2TB0vPi3E36jd5q76EziVKJLTh0NoLM0ANNuKkTAJfTdISBE0RE3dajoqTsuLlvCQT/i2RSPNUPduETcCKDuJe1ldAocDsJvTBJz0sWSLpb724l9++IxK05G7Jq/nRA+oC31xIfmnHcPUB6qxOXUV+dOn/ITytqFrXQoFOl0pTOXorL/D6FIGm/VfOGo3F2Lf8q7UoGkD//UtsKPz5LdtajZ0CbjQcFX/XkVJCTgABaOJrrKL/kCHZlEbTIQCoG0Uw6U930O+X84DBs1NWl56C9FHG+mzY8j1xQOQsLlSBDfvL+bkbwB+PUvfwqEvgAphO27LkbSZz9HvX2nGfI5TBGQEEvkYHO8L18M1vsJUF2Nz22B9HUgcuA0bFkRKxg9GWFsk6U9MaCDKe/F4JFtWmkp0UzLNu20lGoI5AR/dRn8C/8fAam13i+5DqWTgbg2ysFENJHyoSMBLHvYf6BO+pdwOBj4t4Dk09I+pzS56mCNhFRvCX4u10joTKA2DDJqeTry37LvIA0uKmhQpTLpUCU2c1jSjUEPtXRkMgmYiHhr8Qf++IMrGA2k0/4/4A0eykAtGUjTbm7QcuYPyDc6I3KXSMbPeMz/B6lMTgdx3pRJppxwIKhlhYOUJbop5qGvJtntOgCoGoj/Cb5aEik4F5RrtEAjsyD0jr//JVwlHwx9TlMXciJBsh3RWgeSYl+5O4clQ0MV3xsOVcJ6OgxEM68ra9OijYNA8AMHtOUiloo6+UoZ/Vjou64MCh3F3A8judV7P/dcFZCLPMiZOHYGOhRIahdsGbReLXFgPFBV63hLhCKOVj9ovs90Lh4CmujFyTn6tsWFl3+Pzc36LuqUm1uyeGPfrvL255bob3VuAUDMSjqjJfdCA5XyTrxx8l5s21XhtgiaedBO0Bn1wP+2g6LmrgKRENqhDzfQAG7uET7GDFzPzY1rzi2GeOdpAzhtVjhY+5D/T6h8NPXEtbU+BkcsdWRC2bjDDg/Ud8MgkRYGbrjKag5Y/Ba4yj7Dzzv9cOLMrd1SP7ygZ0k3Q6w+QCCnXcrDgfz0ND9/IY6EUe7FO6V31gpN6Ff8c+r2oguxBzweLCqDLxGP63dQLKbzH+paYFOjW+v9ytwT9X1vHjVHX24t31bv3VJXR3K3p/LvF0BcZo0iEhCNdx09rqDZho98tCOrSoRdZm57NHxEhvOHfBTLkkGOqC1xSI+SZd2WUB6lQdIVDd9yx9P+UCJonRN48JP+RbDLGOIKHYLablKr9FfVRg7pD9q1kbIyTzzdFGmuYJ0Yd/Fj2tHw8XSQUce2uNzxTpgH6NJRBjHBLcFxL5Towt24qGLpPkGu1hcTiRNJOc4UjsQjmXOBFi+wbEFsU/UjrTHY5IqpD+kVNEpfBeKhlkSi3ToC2xYVncdegtR/PAqyXzxz5NLJkFuyktNz2WLMaXl4iNGIBFMyrHsBwi0BK4ZBiCGrsYISyq4obJWuR9kVtA8Sj9VAID8ACLGKQBJvA4+2RaIhNxUWSiWZbn+VF06dVVQoFLKNWibREWxL49lB8hoHIDoow3aAmXhrpv8UcwYIWg3ToduvZzRVNQN2EYD9v2qhNYf0/8LDx+UkdCDSKftQ0EQ5syROaLzrgBFf9/r9MUSK31dD5ww0rSkC2337DJNwWwkT2uWZbs+h6ppdFf6v8swlLCywCgbiQTmKr9oevCCVsTvH+PICpobV6LdUpwFwsH3bHtushwFO8VqyV0eawMLEBQDZAXoX2mZ6d8b5gr8l0Q0zXMxpG/7AFKF2cQe2W/9UpSURumSZpjHISMGXnGrMdIQiCZ63XrHmQbRnM0avMMf14pyx8mI4HuDz1n/IlzD4A/r2zF1dKwx8l81fn9djPGgHHd3sE7e0ysL9bzFOduHWG/XuQHFZzVySyqrDPcryYBbjkz+czqqTK+qTheIqZOpJ5fNPe3NrD7PK4IfCw5dZ+OlQOBABkU6Av3s/d7M/m7v2sTD7KquMvSguHgTWJGCT5kg2f+uhMrHhUJCtqHV5mkmoeeLtSGtW6aY4uTB7yRpFbGd7UWclBeOSORpIhdwlGR2qRgE8bZYQbPbxitsE63a3BTJ+p7mGGSyi7MWfFhvnmJzGSeXHDIddrQLy8XbA2M3MzlG5rlj35Z9BE4esabTbidsd2S/ycO+zyVTYzEWUdwSaGdkTBMknEscOEpppPwh1DvgRY0Z6AnvviGuvyjHDm5KTC/gYzd6Y4+N0JxmUSHCYuoyKGk4FvJhba1lLMa8ztAyGZ9FWVkgOJkLyNw0njyZiyUQc9xvnWmGqBTKoCIiGbEynhwiWEkSCmERE48anLZA+6ndngoa9TBPNOPZ2o5sTWwpUFpfw6NC+tEH7MpJu2xZYUQEDVr0N1r8nWjBYeClItmwDzjkbnHMYiHVbpIpLGNCO2aAd64jjRdy28JzKGBDP2yCeT1wKtG6PoEMRns04oNksDgT9rae/5+jvMfp7XqyxkJw5Awwfnw8dV0uI/YhJDi8EIc9lUZtvx/fuDVWgYOjRTUfaMrEozjn9nkrHDVqnTPxjaPtdMM26C83upgvpC43N++s8F5ouVJpzKlsjXpOLfty3NHNUOHqKlzlMtcV1O9T058PNZYftcd1occT8UBfNW6CLlWxLwaGILqT3u5v+DCeaLMaE81TCErOUZduEEmVr9+j3Jnh3YL4mMTiQdlWSwUsP046ZidVl0E7GB60ZFyTBMN2NxIsYQzhWF8biol+sI/yHw8Ydg6b3iNOi1ADo69BOf1PG70D+LgtJ8Tlkauo3ImkYEN+JdF2xui4z6QTBnWl3znPZkXQGt7DTzpxjIZ6umrbLvmQQkKkzBoZXhPtAXOAl8DNzHzuG1rxfhWOIQe2E5fkSWJpYmh1JS9avwrGTIO2EYn2pRSK2GDt+evLvsECSlgWigIQ71FOKP1l5mbvOx8beWbS1HnqbZVsST6nasd1zQoFaINjudydjdcniJfQ//odUpvMxC2OinFisLmbL+dTlHQCK77S8EUOn9WzemmiQ+WpBbGpCHPzkbdEb4pBAAk5TCAMA0c6oh1bcs0vJ1FEO/X9HxhT3UMUXPKxb3ggHl9I3O0YZXS87TFENLl02HYMMv++uy/qtk0//5TWOPj7jpxePTD793HSl9v8HCHDkFDJnBgA=';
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 78 && doc.getElementById('eld-float-bgm')) {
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
ver: 78, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
if (old && old.getAttribute('data-v') === '7300') return;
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7300');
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
var _ELD_NPC_FAC={"赫卡蒂娅":"i","贝洛娜":"i","维尔加":"i","赛芙琳":"i","绯黛":"i","冥织":"i","烬灯":"i","莫莉亚":"i","灰笠":"i","刻尔维娅":"i","鸦瞳":"i","芙萝伦丝":"s","玛蒂尔达":"s","斯卡蕾特":"s","佩拉":"s","科琳娜":"s","奈丽雅":"s","阿米拉":"n","塔玛拉":"n","迦娜":"n","娜迪亚":"n","雅斯敏":"n","妮菲塔丽":"n","切莱丝特":"v","比安卡":"v","索蕾娅":"v","佩特拉":"v","缪琳":"v","洛蕾塔":"v","瓦妮莎":"v","珂赛特":"v","娜塔莎":"v","洛伦佐":"v","尼希尔":"m","蜜铃":"n","铃薇":"n","雪糯":"n","米霜":"n","青芽":"e","铃露":"e","空条馄饨":"d","莎拉":"m","娜娜":"d","小红":"d","艾拉丝":"d","艾莉希亚":"h","薇薇安":"h","蕾娜":"n","塞拉菲娜":"n","阿斯塔莉亚":"d","米娅":"d","卡琳娜":"d","莫甘娜":"m","贝阿朵莉丝":"m","莉莉姆":"m","赛西莉亚":"h","莫里斯":"h","莉莉安":"h","玛莎":"h","加雷斯":"h","菲奥娜":"h","露露":"h","卡蜜拉":"m","芙蕾雅":"m","丝缇娜":"m","巴尔萨泽":"m","希尔薇娅":"e","艾琳娜":"e","芙洛拉":"e","塞拉斯":"e","维多利亚":"d","巴克":"d","托比":"d","索林":"n","灰鼠":"n","克劳德":"n","露娜":"n","莉亚娜":"n","蕾欧娜":"n","巴顿":"n","奥菲莉亚":"h","伊莎贝拉":"h","莱拉":"h","可可":"n","芙兰卡":"n","艾薇琳":"h","奥萝拉":"e","诺薇娅":"n","夏洛特":"s","克洛伊":"h","塞壬娜":"s","帕芙":"s","萨菲拉":"m","希尔菲":"n","露蜜儿":"m","布蕾尔":"n","克蕾雅":"h","洛琳":"h","赛琳":"h","索菲亚":"h","诺拉":"h","绯莉娅":"d","莉薇娅":"d","雷娜塔":"d","塞薇拉":"m","瓦伦蒂娜":"m","梅菲丝":"m","芬里尔娅":"m","艾尔菲娜":"e","洛蕾莱":"s","掌柜白露":"n","绯夜":"n","希娅":"s","莉兹":"m","艾丝特尔":"d","爱茵莱斯特":"d","卡珊德拉":"h","格温多琳":"h","艾莉诺":"h","洛兰":"h","科莱特":"h","奥古斯都":"h","罗莎琳德":"n","温蒂":"n","蕾雯":"n","扎哈拉":"n","阿斯特丽德":"s","玛格达":"n","赫莲娜":"h","希尔达":"h","贝琳达":"h","玛琳娜":"s","阿黛尔":"h","瓦尔基娅":"m","西格莉德":"m","涅菲莉娅":"m","阿莱莎":"m","索兰雅":"d","瓦莱丽亚":"d","布伦希尔德":"d","赛蕾娜":"n","黛安娜":"h","塞西尔":"s","萝丝":"s","维拉":"n","瓦伦":"h","蕾蒂西亚":"m","芙蕾丝":"d","奥德里奇":"h","朱迪思":"h","克劳迪娅":"h","维奥莱特":"h","米拉贝尔":"h","米拉蕾娅":"s","维斯珀·暗潮":"m","巴博萨":"s","卡特琳娜":"s","潜渊老杰克":"s","卢克蕾齐娅":"m","老木匠汉克":"n","妮可拉":"m","希露":"h","菲尔":"e","露西娅":"h","奥蕾莉丝":"d","伊芙琳":"m","希尔芙":"e","塞莱斯蒂娅":"s","阿斯特拉":"n","米蕾娅":"h","贝拉":"h","修女艾玛":"h","梅琳":"n","琴音":"n","莉莉丝":"m","瑟琳娜":"m","维克托":"m","薇尔":"m","克拉拉":"h","老约翰":"s","霜翼":"d","莫瑞丝":"n","夜璃":"n","蕾拉妮":"n","蒂芙尼":"m","黛西":"m","布伦达":"n","雪绒":"n","风铃":"n","米露":"c","翠蔓":"n","赤璃":"m","希波吕忒":"n","米莉亚":"n","阿塔兰忒":"n","伊丽丝":"n","维蕾娜":"d","露米娜":"d","缇娅":"d","莓糖":"d","巴尔克":"d","绯晶":"d","珀光":"d","赤岩":"d","翠鳞":"m","汐雅":"m","糯糯":"m","玛格丽特":"h","克莱尔":"h","安洁":"h","佩妮":"h","叽咕":"n","洛蒂":"n","菲莉丝":"h","珊妮":"s","芷兰":"n","枫影":"n","露芽":"n","银枝":"n","粟米":"h","烈影":"h","白果":"h","小铛":"m","幽璃":"m","织月":"m","莹泡":"m","绯蕊":"n","晴羽":"n","沙琳":"n","星璃":"c","幽纱":"m","炽绒":"n","凛晶":"n","碎岩":"m","瑶瑶":"n","塞勒涅":"c","星岚":"c","璃月":"c","星遥":"c","绵朵":"c","绒雪":"c","诺克蒂娅":"d","菲雪":"d","伊瑟琳":"d","灵罗娃娃":"h","格温":"h","米莉":"h","雪莉":"d","烬翼":"d","卡洛琳":"s","玛拉基":"m","德拉科":"m","莫德":"m","艾玛":"h","白露":"n","汉克":"n","老杰克":"s","维斯珀":"m","泡芙":"s","小泡芙":"s","格雷":"n","艾斯特尔":"d","塞西莉亚":"h","赛勒涅":"c","赛壬娜":"s","赛拉菲娜":"n","赛拉斯":"e","赛西尔":"s","赛薇拉":"m","塞琳":"h","塞蕾娜":"n","希尔薇":"e","艾尔菲":"e","银枝婆婆":"n","阿瑶":"n","贝阿特丽丝":"m","维蕾娜·圣罗兰":"d","艾莉希亚·圣瓦伦丁":"h","奥蕾莉丝·蒂娜":"d","贝拉·冯·海因茨":"h","洛兰伯爵":"h","玛莎大婶":"h","大副老约翰":"s","珊瑚姬":"s","诺艾尔":"h","露丝卡":"d","薇奥拉":"e","汐琳":"s","瑟兰":"m","瑟莉丝":"d","法芙娜":"d","莫妮卡":"n","温妮":"h","格蕾塔":"s","艾米雅":"h","丝黛拉":"m","布兰琪":"h","奥莉薇亚":"e","伊索尔德":"h","凯瑟琳":"h","尤菲":"m","希尔瓦娜":"e","卡西娅":"m","海伦娜":"s","星汐":"c","阿丽亚":"c","维罗妮卡":"m","米洛拉":"s","艾尔莎":"n","伊莲娜":"n","绯雪圣礼使":"h","圣诞老人":"h","女圣诞老人":"h","莉薇":"e","塞拉菲尔":"c","奥蕾拉":"c","玛尔戈斯":"m","伊芙蕾":"m","克洛维斯":"m","维斯塔":"m","墨尔维斯":"m","卡拉":"m","阿撒托莉":"m","玛尔菲":"m","梅根":"h","花婆梅根":"h","麦饼摊阿婆":"h","鲍勃":"n","车夫鲍勃":"n","老车夫":"n","艾达":"h","卖花婆":"h","鹿裔卖花婆":"h","皮特":"h","鞋匠皮特":"h","老修鞋匠":"h","达伦":"h","码头工达伦":"h","里昂":"n","吟游诗人里昂":"n","阿杏":"s","渔娘阿杏":"s","老吉姆":"s","吉姆":"s","奥莉":"e","露西尔":"h","克里斯汀":"m"};topWin.__eldNpcFac=_ELD_NPC_FAC;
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
  var CUR_VER='7.3.2';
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
  var EXPECT_VER='7.3.2',REPO='zihanzhang590-create/eldran-core',TAG='v7.3.2';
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
