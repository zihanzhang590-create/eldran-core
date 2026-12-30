/* @eld-ver:7.7.10 */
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
var _ELD_HB_GZ='H4sIAAAAAAACA+y9aXNbyZEo+r1/BdwvriU9y+JOierRzLQ9nvs6nj2+Yc8SN/oqGCABirzioktSrZYb/YIbSIIkwH0BAS7gvogEd4IgCET0T3GjzvKp5ye8zMo6deqcA1HqzR5HdETb4inUkpWZlVtlVX3m7/T97uP/Uf+b3/7THz7+l/p/f1j/69//7nef/Kvvie9ORXltU3VtXaW/Keh/VFNdV1lR1fioKlBXXl7e2NAQrC2vDVaWP2yovPPRB5+Jbn73yR/+8Ps//BFaf/rBnebu7hddj8vKuoNd3S3tzxqbHvzvrkCwteWzzgftwe6yZ81lf2pp9rf/Cf73rKau/JeNnUF/d7As2Bro9Lf/0t/VFezu+mX1P97x/aI0iL/w3Slr87/oEi3qX3V0tgbqoaT+s4cPXgUbXty5bwPR5O/qbn3914SgMdD+1xy+0//qwbOW7uaXDS+7gp2NHe3dwfbuB40dbe8FRNkPA8S3ZIW2l10tjb9sbWl/3vWPjXWNgUCg6mFVXXX5w+rqYMND4M3y6pryAH5WVz5qfFQe8AcbLMg5HL8EOB68aH+GMFBvpX/+4KnNw7/9/a/rf/XxH3/z/bj4O4He2tHo727paO8q+66s+wMO+978+gOO+S2ZVBkZeLClXe3VTdKPf/vJx0jSLz78LNhe39Dqb3ze9Qr4tTMYbPrwMS/savYHOl7V+1tbg68/vM+L/newtfV1vb+7o7XVqvSy/Tn80/mypb0LKnU9f13f7G/tgF+bO6Bqo/+FKH0eDL6A0sbWjpcB+qDyzpambijHf+pb/c+DWBz01/v/9LIzCOX83/oXHZ3d1g/tjc0dnfBLV0vrZ8FO8Um/dbcEgq9a2gPwq/yTfmnr6GiHUvynuaPjuSjt6vZ3NvhfY2f0Vz2i7cMvnaj6429Q/t9tetneiMi867/3Bf7c9uSLLz9q6ui8ix8tT8o/avk7/4PWYPuz7uaPWn7xi3ttn/o/bXn69EnFR53B7ped7b62j768d/fTD/1tDcFOmFEXzMj3ob+rub7jZbf12QAIrm8LIuL5J8gOf2tjc7DtdX3XixbAiFXI0QKaSDSDIt60G+jnKPispbXV/0yWNXZAM387lFolAf+r9voXrf4/+WVJ57N6mJfdqMnf0onjd8KCl2WdADEQr1HWehb0d9a/ag4GZdfPOloDXY3+1mB98/9Ry6CSv7u+pb1dFgIZA/XdWBzsVApfd3V3tAeBKJ3Pg3KeUAtY/Fl9cwcsClkI9V7XP0Ne7XxtFba0/5+XLV0tSDRZ1NnBGbvxeats+7y95Vlzd72/M9gucdDaAszb1tHVZRW0tXQCGuu7O17ZEEJZZ0dnvYKDDv/zeuA7WAESCS9a2oONOAucpN8GrtPf0NACWHjW2tEhyzoaXrbWP3vZ0hqwi177WwGchk6lbZe/tbv+hR+oqExNLlfOLrK0HcoaOoOvFLwgs3u6xLIuWE3dL9tkGa1tJ/o/C8Kyg6Xa0UH1cGqvgA2DHFUBkERt9f6G14Q5UBL17S8aSb5w0eIu7IbV266WNnYC1f2tahGyKK1luywIwge4AIqDajFnOZiKu4yznFqIjADUUotQOLxoeRbscMADLBTsxqWkFpLsaehsCTxzDP+quaU7CAzgKWv1lygTxAMOeFXf1IqcVf+ZkLa+D5v9nS9Afra2NHGkNXd0ixWI6xNLOIvS0nzW6g9wONpaYIBA0NERTquVOLxVYObFy84XsCp5bbtiZ0c3p2YziAxOvS5opQqnrtaWtiCIdJg6B5zzluBjkPatJLME13QH217QGqPlbiPrVUd7ACBsABYKKLWoFBRWcxBMkla1rANEb4taAhWegSQXy0wUIp3l+hRlfOJSUohCZJCu5hbUQLB2Ycj210iJD0mmBTraUAnREPXtQZy79SXIQTMntHwI6ln0ynVaZxCl7MtOtVVLNypQYho+CHwJIUyDIjfC3w7lqOhPPwj71hYQTqQfRH+cibiEhA8hi4QGpUUKf6BAApxg54pGVNWgU4s61a2qFO8LxUUr7kOL02GtN3DzoBnWg61tiDst3voQx21rQf1EsDR1BruauWogTdzwUkqCDxuBjC9axKS6usWfCEuTH5UjfTe0dDY2A/t3tiHOUW7iMP7ORhRpHzaCnQRIQ73GQW9sxuWOBgrU8Ac4KlWLo7Gzpa0LKBUIgp1lTb3+FV/1SNHOjsbn9bReBRpQBCMYXLKTsvyQbH1SwQATrFhLdH4YgD9AYoPEC1pfoGKJt/hCAEqDWYs/dr9qoeX6wt/FTap2gNFGJdpMXf5u8VcTXwL8T4vp8G9YQ51t/lZh5ojZia9XncFGywAiS06YSNikxTKYmjqekbzmXw2dHbCmvbZWc0vXi6BV0uVvaUVr6v6HsCBgiaI44H82dvr5iPh3V5AvUP43iDMCCz8sScA/OEoQ16hI7AUaeMZ1smAB+OpqfdnSaP39sl2YSPjFlxVQv1P8CPQUWolsIz4hkKhBlIik7fhKqCdRr1aS06YyFGNkvKhqF1ZuO2cCW2lLctsmjiLdqBRVPbeOyKDwP2tprPcDh3INLspa8P/aJQS46NAVAKR2iyL/S26Z1pNAlIYOX1E2lvmAr7hh3/HCgvRlVzfa5tZoAVhCTZb1R/YLLFKUF5ZYwrJgaxOwWCdJHm73NHS1wKpqd5a2dbSCw2JBhbqvwY/21yvieyz4rKULpTusFM55WETfgGDOJ1jCJSEisFspCPAVZJWAQAlCqdUHmrCWrLa+BfwcDL7iLKRiCaJEgYHo0tjJDUBRoeUFsFtHxwu1ALjhmXCNLAK3c+JiSaADGEVY1rxAkon0ES/rgPXjd5SAMgeeb+lq9XNZzZ0sYk0wCRo4xFgGtG35E3QmNN7bPDYOEMllq5LqsT29Z/s6f/y3X9X/6rf/RF6h1D6PP/3iwxb0qEowdksjlP/nyuQk/I3uFUuuG/mIvjjEDvdRKLxswMLBMFuJGZsFdnrk++rSp1YqZmLGzKUxN8TyKWPkmCUOvskNF3MjRixmnC1po5EyI3YM/3yTi3z45X0FEO9y4rD8ObFngbKxDQOx1b5i5kBbXnNBU8wkbWi0dJSll7TDAkCjx2/0eJ5NDOtbvWwsC9AYkbwRi7DMWDG7WMY2N43xE/jGD+M8AbOiDy+A9somyBZnvsmMW8BFx4u5Ra3nWr85kZAVM6MAGduYM/sPOGSDU2Z81+gJq7W1hRU9sQAQA7gAnJbZNab6PIO75Yig08yhGN88mGHpHDvYMuNryvgHgk7jHDOcQhdqVcAPjG8cp0RhagZA0M/WACWID/34FEgFdGNHMyVAUsSYgGd/zsLH5mnxepCF35hbgy54gFJmfEDbzHGQgDorp8XMNDteVtsgGLGEtporZm70yFUZC48C35QCwyU8BSDTSQGIFt8xkydsc1LPbmmRHi9t9FgaAaF6xtCeNlCQtQEKdhjRznrLije7bOvQM7hLTAu+mLP5woyNm0OT2miUReeM1JgcHgr17Q1gabN3mrNGZoklbohAbHaQuAMaAIGoC333ykxdUEcsmXWCUUI1iMUzrYAy3autLwCJ7ZWTXNd797VMmkXn2cGGvtFrgyJra+eX7GzOHIqy4Ul99BhREk3p4yMsf4mrGVjEmM2znbB3vSiKSVAleiRgMWLTZjJpTg3r2QI7HrUhymS0hU1jfgPYE9fJ5SVnkt5z/Wae7fTDf8Z6r55b0meSbLoXWuKKWc3BovEM71T+1nqZkci4MKf7tfkwy87L0YkZ2eUmWxoxUvN86FgCJBeKnt0LfXGgmImw4z6opCV3qDExKtQpAyCARbhAiUVAALpliEfvEYmSOwIkKahQnJ5PsOwACE8bttgusIa+3VvMbgspZ/bfgOwD/kUuzi2ozZBKXCiz1VSZvj0JawdWkXftKJEiD4pgRWiJLXZVQHZ7m0gzl6bMaSDkCqxnErZGdBAZByR1/zgK29i+OTSmzaXLcHmBKDqa4SiazZdSAq5IkAXT+KatjmDW2tyNPjevSjpFNySL+W1LsnB0arOT2nkMaiM0ioAvQzKBHjj0guEIM5VY1ewwxYY3WPbA3L1WhQohC0YQMMh6gDCWOKPaCMbcEGrIEiM7A2zW/KesdaOKDRIQLsrA/HGCN2c4fDEzhCtZaQMkepukccLhjKBZcCRSCg6AFNMXWm5GO9hycogQ8hYOeD1zb5Kt77PEmmzAeeMWS0DGDq3BYwf2yCi2rvJI9ci2c/AzkFda3xsQWWJwd1XHUK5YnNQei9aaJDRB40S+eLXlVWZOOeWpjfjeSLLDM+0kbubjLgnlDMZZg8+e2kjWTiK4thbnWaZPjqzFprSjM6AmiG3t8FyRBjPpYqaHJY+AF8zrSWzjkD7uEJ014tyGxV7Xk2L5Xqb0jZxLBLGJqDm/w456YQQcVHKxQ2B5RrSjZSVWkhC5G7vs6vQdw4HUYOMbIElgpsVcWh8+p9+8I6phP4nVEQWryWF2cwxDm5kbdjSuH0y+fY7nCX3iVNCaT9Psy7DDsHdQJaooOXbCwutSHLSN/mZLA3wdjcNE3z5gOgtrgobSsnv67Mzb8KpEYK0Bx0ZsQoI2J9X9LrQq2ryYR7Ris5NMqWG7Ao31ncGAoiwswWycb+gDRyiDB1fdA2aWkDeBQ/Nx+okQuw+k1HOkJsGmmDUGInrfDfSiZ9e+uiSORqseZnDyxtie8ihThIYzl+SspQFFPqWntPiFIDLApeK8JETcxIwUQTxyK5ggQislsQe9WBCxsXkzO23uL7ClvZIQcbLYvJ6yKJK41BJJpAuw+/uAgw3ebHOjU8ACYgAKoQsLFlSnY/N6bICd7BYzCyXB4VGTJgqiuAwOMA9AN8AMiXLG6OS7QFooGCNxMMW41B5m42MAldqLSjYADNY26NfoCDtJlIRNxFlV6ICHRy3RMDgDRi92mLgEM+bdGAMvE2xBwBjQUIIHjfW+GPWlgIcQRhFCtrxLy+Tt2GvoaFXE89iYJUWWe1G2Dx4hfNBvX+ZdLM+tH/36jO0kJXxqLypdQbSDY5aH3+fZUqokcFb0yy3F0QHOjCCrxfbfay2Cw4cyB234Ye3yGBsfzEANyfPRebMfOwQ+Y1c3xtGlR2fz4HBH54tmfztFiwVQG1G3dauFh9lVzmE1CaKg/eK03HhV9FHPe7WjSW3mgh1eCQsqkgez2wNGU8dLMPlfdgb9LxXMjCecZgsOhgId5pdIoLo+XFDddqGTMn3aTIHFwto8d4u09R4ttl3GwDGcSYM/mile75WBgWeAjcfbI/KSx0ZhT+tZQn+VjZzCB2C1DEmOXgHa4F6f+qkV7XbEZVzhTMuBylrMN3egryTM8JRqkqCTlOmHfnF6hX6+Jm7WWfgcUdgf1kY2zcSgNrtOzZAFU8sIy/gJcCSYw/uwdkAdlGlrYVB6ZdhX+Eif2PP6DY6YopB0U4pWXzksZrPmzLXZswq+lO31Ak/2RYRrhX5D6hp5b3leNACXbmzVnM5SEALKy4DOMB9wrzwwqHFOgZ35JcXbnRk2pzbZWFwYQh4Q2EQMzDYylrTshXa2TIaUbTyh2XV5SR4mrE4kI8WvuNuwPVimT64AgjxrU4lcWgw4q+Cm98hcjxlDe/rMMUvvvNXBk8Qkd4KNzaGbpzTGWMXJtbmGhDQTF9z43NB3Yh54nKFPj0vBwwvmbg4sFPAHVJfCDZJxuWPGB4vZMXPhgqqC68DGL5G9wA5eD0OhubDijU3Y+/NviUssX7LNM3PxQrXlUerM72inm4JftNNZwoAROZG1kYn5UgMDBj1MLlrdnKLuwZeI3UlMU1hOsfCvkU/G5i1Pxhm+Q8ERC2O8cztiDk5RHA9FE4ZDkqW8Glfyg0WK7azNGiB4QPZp8+PaUp9xtu3gXL5qMSBksbA5z908nPbGrmi2MI3NNrAl1zE3bGq2TDtLWEHFp8q2YSmBI7dGBJ6mbYFjziy6BI52cwjsKAJIJxl9FXQZB4lqg5eiRUaltIFlhLhJSbHnTPD5KwOjbre6YFH2hywjIGJBktqEUVxxJPSLs3taJlUEtgJNujSFEaPRY6gM9jx55gd6LI1eXHwQPfPdgtBpx6dmAhRGPzoonoXs2lqxhMuRHdOCYdnBBLpGt0ePaHzRgKNLNIMFDH6lFUPSucsMOAMh/pYwkmurpUQEFGOX8yyPxHmHfFGhAuyZ1wPQmEACpWAuYbjauNkyd9844hWlUzg8pMJ+U5vkOWonp2DFgFX5VrcIlgzIdndtZBR149fBKN4tM/duin6dBt9Tj42yLMoOVSmhc3AwwzdQrrXDAgfhKIOm4eYp/ABttKV+aEYhNX1mgavssyWwybXkOTkuZaDPwSMvFVNx72la9kTG4mPQdTfHSOnrESWqhqELGBpjblQhMQiChQO3sAJTUZvhPg+Yl9eJW8aXqUxS9u05AND7ckhyxWRwj8suz1AnToBiuHG04VFbTiDH7ruDQu6dT4tF4pZHNBrF2MDBhsoZRqrHTORZZgsXCoWVoB5GOmmfa3oT1gS1IekPohZ1donwr3OXUoy+NWRzBwyEk9pIwqAqDO6VQqwhIVNb0uLFwBM3ZaCOvjdng1EqUUjaBNamiX62jx1fXQPb20x6EAZGBB3DYiv6zAoYHnwEDHBpC3GorK1taccbIii/FsY9JOBJxMZInB3lHNhwZJV5XCtjvQ86MwqX4IrYOFCAAi+FHWMd82AIvenkESq7qxt9qt+S50rqhoMHHDvd1sAFiwtXJ9ngKl+gB4odMKfPjumby/ArVSDz9YKNX9BaLl7H2Vo/gpAZQ+4ErnBtiHhStjy8h4wXjuibB2wpgZH0mRU2eaOdRvRkTvWUsGRuXhsYZkM9aBNCCTlEI3EQWe6l58z3khrjynKGxq+03jRG1cDLnN5RnTKMcMRW0IvPLQisHB5omzlz4UTPWtpq4tSydJ6qaVIOfDtTBtxxI3DMcX/ssMBWbUuHgklEBRCHIBQpYrSBhmo+rq0coxWU2GMrK+Di6pNHaAGNIwugNJxLg1a3QvwR3GZANkQfbGORDe9a6/KpkkolAfZkNLh1LG0T6jOX79ax6MWv9bNcjzY6DWuUWsKqIfdS7QIBz27pM0e3bNW4smw9DiGiBvrYnXdZRSzayw7maWOCjNikcZbR5ndBniKbjbwx1mf0JGiXAttZQFdwcxOI6tWuMr2y1GYA2vC7qZJo8cQbR1YxtDWXptpG/gpY6m2RXDtP1MO7iM/1mJ6/Ab7Ux2K3xVRhYSCr8piqqMr1hMy8c9Dfma3iUeFn+7i3R/Hnd2zR8c05I3wFYFAzLX7GllKiMdjoFvWNyZQxgX9rwwtg3QCpbrG2XAmwHgjJ4BLBt/AbHOo2O4fvnsLSQAxRbbBH1wa9YzrycyX/DTnElxZfRDPvHfsGPP/CSGfJ5gSGLV6lSJ1wutj5kw66OFOExPgTEWVTaOAIw1qrKTGDt9IFhFq2gJFd4NrhBX12U89ue9vTHupXl1BGu1eUpVCSHkr2r1TrvUrka/RQS8QBP+44pntthEfBfgAPAEBE2UH7KtSGO0wySdWBGTU3yo0XCszSjpi2Oscu195uVCz3YnQ7sYeb8tzWKWZ6wNWnxoiayzWyK/T+A733HFQRGcRKTqwHLqelJcECYQ4Wr769oO+tENLfLkcd2iAGtY2BEfxciQkoeUDC0ZczWmWffvDoH5qMN1JFeTN67z47Pta2byzLMzyKw4PZZTUAgIqZIb2QQ9yC6SwHdmd3C88ovqPEHfpQv0NDh5WlTI/C6DT2DvwAyhIakLsPPKqdn2nHq6T7gW141Fs41moKsIMkjqQ3t1e9sMIyg2z8khX2jeGrtxIEt3PBn77Ks+islgqL0A9vA8BUVMK/bHLhq8tK4G3AoN53WMJjtFPtXFDoq2fa+R5CAc7ie0ExPmZDwdsAFFXlFhS1TiieOs8c/dC4AZLhdsJfEzEChG+LFVfCtNOGcxyVkar4UNn8G51AyzzZDyaiYnv0A9K0k7iW4TlW4KagsxAb0w9T+uIA/gCAbg5BSzA3sSUCQmn0jvHVM04lws2wiFmhH2Ngqxj6ws2evogSjenF8tUUaWIOiBqf5u4DQGFs99H4Ip/cAYHzgI17J422amDo4tUWy07bQy+AIE0ZhT0wOu2YPNUGeQV2Kgq0+ABut0wf4OZw+A1GIDk9RIK7Awz1RJaFiLiysQ093+yAsDBuDoVDLLlkexKjgOks2sfSGqS0Py2Z1daOqBmGWKYy2vENcsrSMmFEHFZwgOI6xOZx6PWJCHhjwjkHHKt5Zzz/h0x0bTVjbVVk+tnNLjWjBhhXzuyijAQL5XDDq3blySLpwcYco0PT97BF5oZwi58iPXy4t+2420eRpPe2YmE+kUQ/hvjg9iFleqVQ7wdbWjJtDflUnvRwINtxREui+lwmn8a0ZBRdwcOCTfDrM3JFwYa0kYxBsLUDHZi//wYj1tcZ/XrInNkSHhintn1gxElw9YCitP/WLDtjc9bcONQyMyBVzPUVI2WHQ42ZRWN6CWSAHZIlGaXNxfWJweIVxpf0fAyambMFbMmltDwA4V2I8lSbd1N2YQWTfzkqwP5WEQI/mfEdNGayB2IZ6rtXwoGnPNh8BPNwuU5lqWU2OqVdhGU8wXk8xqE5nAfFSu19otNoJffdmv6hJKhh1c1TZ3KN5baIA6XOQLV9XNSTzMcm3oBhjimPq5MuHx8F08YhQKcfn2IoYOeYQh2Eo00tuU+NMZv7YJbEpStrz3lUU/JGWrpqUwaYobFrXNlqfDG2oiXRi9NWcR/F7BnXFmKyGl8riYQ2k9cnNvXxHgxyTfcDFNCXK7joPDwp10efNfmTXT0xgTH41Bi0LyqxHfjk6S4zxmWaja9z3rzepKgCNdOia2x8joZFpXUwZAwsYhcOEJwnc6WGtLI/sPn8hrE9hRG05I4j5TWXhnLEQ2IWjE22FqcKen4DubLvDUwasX+zxe1LywtwHtJza2t5iFXiYsROizFnk7Ae2eAR42ENK8gFavgMfjKX1jAXC35dSnEWiK5p6YSWXMGAS3jGuDiD37TZdTCb2eAly464aOE4nSpZ4UJxR46xd7TV+b6Cksd/hLk+0RG0yXfPtN4pkMZQR9/jMVf4x5gfZ+AmX50Vr28IGjNccCUAKIeYpXDIW3MHwMF+Bgfn+FRbS+sz9vRZ/hCVDMCVzNFPfMztqLYR1eIXRuwKEUfJQMenrv1Fx7lfSftVi/vTCX3xEOHlRHXN1+wtoMe8McDN/NiiqA0yIbNAc2TJQTN1AX8bw1FOf88xUecuhHpgWaLg1ELB5Y62m8KAXqHfTAyiL6HsQ6DBdnWm72bRnJI1B8MUcj4DRGgRcJxPQESinbCc1eZHjdEZQFiJbJA2x37zWE6GijCrQKTbj86oPEiZVlQBUIE9L8+bi3GOmq05/SRfvIkBdObQEAL+JqINj2N7x9je09kShCM7you59Et5bTnJ+nb0k0N1QVK0Eyro+2lR52gcKuCMYQ3PTLOJES21yaX10J4+cGGkl/WZFXCIPYLRecxeGinbllSY2ABtafQuCmfaTiPGHBsqRBlwdl28mUYRMroMEHDZ89R5HFFyQKmTx3L+VqzQiG6zcAQ7VBxPvZDSC6sy7Gtmpynr5RAwD1VxejzuD3YrTwAahtqAjDIQy8bsiDPY7TmzLIMiYzIdLm8uTphXBRUEHl+/or0e2/fFSuszaEFns2ifLc5hki3FzUYugVXK9MkL+E+6d+rpSntpqKfaJSV6LI44yujJVXMvY+7tGNEprhVjbHCTZZNQoloRxWwKUZG4YdktvvmxzS73AUXgxosDI1c3evbYuwHGoXKzwoQ0ERILRmII5obW7nkYFphNGPqJW6aALS6XUvv6epYoRm2QOaMRI5oGpaWtY0alMbEDZiY/ogFkPV0u00/T8J9MAnCcSZVocpxRt6Dck9Ibt3Azxewkjw1h8BVWClpUSlSJTQ9radwmorAR0cqJi1cdrU31jf42NTCUtQ8y6aM5bXjBmNjESaFrmcNNgMyEsid4iDkgpynclY1E9SzfLoV6JtBheEGbn4fGIhljs4A7/bEI5odQnAQ32I1YjKfyjLyxTvU8dZ7hlQhxHaGXKJFJlOEJ4BBSWYiS3iNKxjTj5wpKNlmmH2QZTug4ixPKZgFn0AQA9UgN8Kjw9Ln7TN5sxnb0jERCv5kE051N3qgn83AjeXEeFi0MpmxVgRsaGWPhUTBnQXyCwQduACa6Hu6LM3LQ0ZLYwNVzQ7i1DEVachj+SShxJcexW4ki5yUCXikXvwJpY06tFK9OKdHKJuRJRDtJCX8YjE6w2fmmJZc8oytaTy/Ds3nHbHsQxI52ksOdElAbySQbKFhAuY9qSrg8JzZLpwOiX2CdX8EjeUvrnjMv1+wkYecBoY6aTYqq2SQPidq9oAgYHgKgEZeRKzw5hh6Ya2Ou1OFRb+4EdgrGGmjis1EM+HmOkRFoyoGT8TEzPigabM6z4V1sk8yidT00CS1Rbk9vAdO7U+q8J1fdxy5wzmAq9w6hhQjAHIyxyLZ6CMcoTGgnp8XshnY8JAKmPItiFEyHYmZENsDt4fQMnhuIpjwwOE+3WprL2vShITBvZqEXycU7xgyRrcFb4mFn1AyQg4e3aPttu9fsy+B65Lgyzra11WEnJK6jt9YqTDtzDMGjOjpjl5euMxqSMCxKAdzwJoa+gN9vDjGPe6GXcgwpnYtt7JpXYdzR52E6iZ0yWIl8M9NLK9f9Tja5TuwjANQtDIdnAU7Rrlbg4/nPsQE8jAMqg9fhskJCM35pnI8BQMjfE8OYfUekHzzV5uZF6t1bwVOvlbJPh1oiAX3/5LA+PqJPLuqxNAxtMxFHGVkoVAHV4VWeLzwK6oAhCi4+1yvCb5+/lkkAem5PnziVtoC89MEbRMBizNlRvGXJ6tcD5nSSMvqM7T74o5idVS1Vyn4BbxnKzd2CtU0xOoE0HLsAh1k7iePeQHYW2SO6qucWaHua0n+VPXP7IgoHiFjy1l0LvR+6OjVnrnGDgqcLoKZd70XFC/RUANWza+jGjh6y5SmOQt5Su3yDwd8NfmRv9NC82jd30yx8I6iamsGzt6AfYRIKMpVrMpzYRPe7wd/d3FXC96aonjkVZ2Nz6E1zz4H8a/yMT6mSVjj6UA5W0BKPQJBVo01MY+n5GU8GvwQZB5+w7oWpU9hS8hCUCzyc4REs73Zpqa0+2zECBBh9o9zeG2WZQVqg7iTD5TRWOImD9SGobizFtNgllJp7R+y4h09vFNQ/Sw+yRJ5WCYWALQhb2pusGzxKJpLh746Td450VRwy1QNrUBvpcR1/08d2geBoeFHKxNc9I7TRhulE4czXPaMs/IblesCM1w6uaSUj84R32EpMG8lppztyIeFpfZDeNl45VF3NuM8HTmerF2RkAacuc+52HWgZDg644FuDnBkHtgBtel/cFQnAPNj+N5jQLA4E8G04nNlpBH4DNvgaLIPBI3N2iA0tgVeOKAHNFy7w7bhRzNaJ57X4NMwTRcJ12rz2nkBBkF2pWDLNgyCgtDx5IF30zBUL9lYKXFRHx33CN8TMrO1eLRkh0DnQm3i6AhZuX4QjPqrP7bONY3A+9N6cedCnX0/DGO7TqLfl2oPPDp1h6vzSCB7YONJWMzTAW/EpzgmOp6He1z0T+ujx1z2TYH/RSYFi4VBP5PXFAQoJEvJheUCPHJkYVmYjq2V4gsuWZII7QPQ3BTs7X3u5ozUYeMZvvFA1gtxCYnlkSuNsSxsu0LniuHm9oPemHYsPtNRqn5ZJWZG6bApQBqpVP44Ccos3MXPhwigsgIRj2zNaZIFvIGBtVKfhnWJuUps9Y4droOtxXQ5ugpVrTaBEYpwzd7DZ397d0Qa642VAPSo6Jx2XMLs5trLvrsmwLl7hhEqnsMmYvMyVw/MmIylKKqeWzky60XFjzJtYzk/qYmYhwPbCX3LteVP00PI56je34mCJlAaPu5XAU0qGOc8yxIjp8YbaHoWFleRXBisNVLhDFguv2yuMobhVdcf3tuz8P3Sqxjf0tUnwZGwG8LjpmAgoYmegjK/X0TYHkbJ5AC1dLjydwUa6bw7jeX3FUX+qXHDkABNL7MvKZDRzwLaxULjODvPDREj1dNQ4PMQz1UrIAAZC6xBWJhjBkupsfBITQi53sPnRnNjuAucNDCPLHcNM38llntm7kVRyG52XYTkgxmypep52IO4Uc+dNFTNDxtUApk7F8CStbXiNRtG9B/EfW6GUX7r/IK2PXIhT/nwDAY9GrcQo11E7XWMTs6wwVYYuZmoG43aFKQ+Hcpi6/IFAq2LMTJzZQQVMQuSpjWgOL0fNab4rq2gEFThKeeRsmbrQs9sCON4M2XJvWs9u0a4WFAq/NjdSzNwonqwnROUkO/6A6qxE5IrCcrg8ePoFv/QgD1YKrhwliqgGuMhW5UqBb60Ck2qpLRnfEyYOj/q7g1r81oSRG7kJRdehOSnOy24xGDAkcjCGmwzcbrdXEy8HjJpDMVSiwBX9O8aESHbZQUKHcTXJhBPZBad+P56foNsc8NjlTrKseDWmHNZ66rh+zwEylWMmmWOT4FLZL8vHUdAMF1ymAcIJ5YtzeDR0MKzFKbGA7xlhlHL3CgPlsWmwBaglPxwFJZEyffjYGDvHOwfm0lZe3VPnRWnupAN/qzvnYS9jq91iZlg6KWL53hya/HivY98RnObsLOYbHOco4lJCCIhe+La32H1cf4M4xU173Cs/LmU8dr3AaJVX1/JyzzkjKbbAHCnmls3E4FeXFCQC40l1XkHQw+9oUZEQQL0LfsRGUgis8TFqRoFwiteStFKuThKgykMRz/zdJcxcLHXenuM4GsblK0ZB5ncQjeFTDDyom9xgQU73Glu9eJJRYhV8ejCiqHExt2r29FIXuFa3evWtazYNxv4pj9RcW0dyxUbvlx99YF0L7Gvp+m1H4ydtz37ffvfeFx90d77mtwR/9qS748V/tLQ/wLuYW//Y3YG5MQ+eBbs/6Q623b0TxO369vrGQPudex+1NN397MmTJ3fK79wTVwY3+Vu7gh992ejvbmy+G7z3xZcfiB+6O18GP/rgS/We4sof4Jpu5zXnlf9YW1lbW1cTeNTQVB4sr61teFQdCNbVljcEH1bV1T701wTq/E21/mDgB7iq+wce+jteL/+9x/1e98pXln2X0dWrvf/lk//+//xr5Q99ZfXf1p2Gb73IUb3t0XvRofsqxPe6/bH0xYel7oR8r3sU1eMP6tV8//6bf1Feoqj0Vwdq/I2VVcHGQG1VzcNKf3ldQ3lFzcPqykCw2l/bVN30MFhXXaO8RPHvDyvKlR4aA4GH5VVNNY+CgUBjRTBQ3Vhb+ShQ62+oralsbAhWNtZV1TWWB/2OHiodPTyqq62uLC8P1FYHKisag9VNfn+wsq62rrG2qSFY21DVVFVXU1f90NFDldpDQ+PDqqqaR48CDRXVdY8am/xVdQB0eXlNXW1DsKay5pG/qeZhXfkjdw8/zIMEb3tVQgUS33L4oQXbtx3pez+T8X7D/EDPYdwymCqleLV/+vh//tByynnrjPvWF/edK6UuPSl92UipCz6c92o4FivOjgtiMT/3lNWqteqSqAXZWtcQaGooLy+HhVHnf/SwoiHY6AfMl1dXgtx/VF1bAYv+jqsHdUncdfX7ANyp4Oe/b7p7p77+zj0f2Be+8nu+f/B9+tT3+AdbPw8Vdqv9UdfPtx3pO66fbzvM91o/D8veYzDn+qn9UdZPiciVr2TUyFdq69nn3q73lchl8HkDOr4SwRNfyfCEzxsg8LldcF8JN9dXwo/0ed02nzuA6nuLj+Qr5ZH4Sl5t4/PeNOOUFbVOWfETLf+maIlPXqhXu/ucd7v7XJe7+9y3u7/tLQbXOxquVzZKPs7hvCvdp1zC7lNvXvc5YhjIi5IZP/mXf/5RnyxTTUj5ThZgPtjZ3oFPZP0or5R960F/AIvrW474gxlf7zOuU49U/vj2dOVfzJ6u/MvY05V/SXu68v3sgcofxR4osfXs3dn17uaVDDtSId5rVN/2uhHwTycyPEE/Kmvw8zwBeeUDim3rBRA7L5PvyT5r84Ns81sNubxt8P/JL119dYO81O5z6T1H56avU2dXlrLvK0va9xUlrfOKv6h1rjJvxV9sNVb8ZVZjxV9yNVa832qs+FFW46t6AgxfmsH3WRqC3BF9VY9H7f/E37SBKkA7+E289eDJ+/JmWwWe0ZoBE+tFN33TQ0ptDfTF16CfnxVqb2ymska09rpbMPfO/5KgoKeVRGVnNMyVP+VJWPKkBXkTcOS7gsqjgY6zuc4H/Wj54vMvPNPU8S3ElnNFV/xIVviPQ7O/SWRLbP/H7//w239SDM27zgjnX1ok2qFVaTTRbUD+7lZ/V30HIOWzluCrH8c4/a6Df3/B+V1H/qFk6bca3yFeoeV/ZeYRK/vHc2i+5Zg/CqvcNuCPyCGeYd2M4bW1/ouwxo9oab3PQD80E/y4dtZbxypF7h9YY/9tv+WlJgRU/whuvb+2ttKPmxGVgcrairraYLm/pqG2vBL+1xSoeORvaGyqqKtuaPgR+P17Dv2dV8D3HPd7ronvMrrrre/qH8MZ+ekV659esf7pFeufXrH+6RXrv/or1mokgwcxqn8S9j8J+78JYf89xLpLgv8ko/9Lyuh3S+PvJX3/anIWzOqqH9y9qvrHmkZ/U2Pdo4rahlp/5cPyRzU1tY8e+h9VBmpqGpr8j6qC/ppHlQ8ra35w9+p7D/0d3avvPe73cq+qyr7L6C73qurHcK/so+i4iNRz36iA7aPVlu1KJ5g9lkDVfw24hDxS70r3lXijxOe9UdvneQjX573e2ed6SMnnvufY57pg2Od6iMTnffnI57nk1ee6ctWD7J+srp+srp+srp+srp+srh/S6rr/k85Rr/nmYDX6ES/0DqTyMInzWTL1yQr7Vmb7xmr70mh5i7B1nbbjWl88mBvsauby+UPlPbj7nPOaOzrwLIXjDnn1UQbrJ17yofP6f8814kTrBkwRw6PqeMgzKDNa1fPBsp/2oKNXcROd/fIBwEsnOTBDmSNNvjsDo7d2vAxY57H4kuVq5EPr8hrxeIXrLl+gAYgG5fpWvlDl3YWIm7aW1laLJF1Bf8NL+xHtRuCWF9QvLmbxp8xta6PvhpbOxmZY/J2YIyeOcbsP8sNcWpq6LVorDxg5L3t0XXGoXpVMf3f5rb+aKPMN/4QF3tnGd78w00OQSXy96gzy8zM8IURkpODfTR3PRMYKftHxOUfCCGed5pauF0GZQuJvaaUUkp+OGP4Vjhje/xvf7VTOXv/O/+JfUI/8a0tb8G73H7s7733xQUvT3e7XL4IdTT5xBrses7E+6ZIV8bC11Yc8c/2WutQpmfxdT+BvUNW8LBS6c+fe/bYnXQ/a+DHtsrv/K/BFxf3KL+/9r67/+9PH3+QWn8IfUFb5ZRm0B6DayC9ofvICdFzwk/buu22fVjy9X1F+z/IA7jb//ZOKulCo+e9q730kD32X8ftLkiEWHeb/HEzwfzaSWnwxRHfGhfDpCfwniVXKHqBIu9t1D4+KS2Q1+/GkOp/YJ23P7rYHPgkQsn7G/3QcPcdi7zEz4b38/OfeIyyfYh9P7zmOqcs+qt7eR9X79lH59j4q37ePirf3UfGOPpBwjS2BJ8L5r//4t598/EeqGArhPx9Z1PrZzxye4afQ6qmDDs+C3XRjwL91tnZxMtx/BeYGJ4xCkFDoZ+rVAhY4n4ooRMMngc+flOLzXwHpfx1ox5+Bzdtfokq78/Ofl67y90/K3/bT31lTVdF17x9KV35cTlB1dILOffIpAvdU+r4N6Pw2tJTsEMrBFf4CJt3Q8rMnT7DhPd7Jgxcvu5qhENcB7/ll9xOc+3sypojNCFJ+8YHPBw0lmm/h4C8sqNsf1gLY8P9/R/AIeKEAAAZoCEAvLJ/y6p9CvadPf4F9/uIOnb2izCWcj89nDRLggwTcgwTec5CAMojVPfQuWAXaI+O9ZeLfYlV/oUAM82ogvDR4ENPwvphpeAtqCNr3ERpu+paaZNWt1K3is6hyT6LKO4eqUnOoeit1bdpWcdpWuWn7fkMElCEkfjyUfR/h+D64qrwVV5UcV5VuXFV6J1JZCleV74GrSo6rSjeu3m+IgDLEu3B1uxJ4H1xV3Iorjio3pryzqCiFqPfAE0eTG0vv1X3g4btw9B5KDrWT9bOl3VTVZKHZTtKjKl9YDR3ZmpZWsTtQ8W1j9bN2VCHw/86JQ4Fn5mr3YuJQDWYOYHjwKvsP8P4D7v4D79d/QPZv9azgtZQAdloHZBbWtzc8cW7l8x//wZnV9/iuM8jvqFPlqVPpqSOuC3rsUMb37kllzTHtRrQTzwCpxbFvQyxnpfpAwxN3Ltrb56RuqZSclRPij+w1gRC7SeekHEBiLQIPqVxrQJppbf4X/+xv/HVHIHi3iQRBExpU+L7A/Lj0Gu403/nI+glfnVV/Cig/8TeR74RC/Itu+bMrtt35SPavn+T13nP7t6DdCV6IfDZq/9Rl/0Qvk9k/NSpD8xu57Z8+u2Nx5532O+pdUv/2Sf3vfvOvH/ue+GC2MgDz+Iuu9sd38FGU+AVdpn/nftvjivutLx7f6b7z5X07OkM11bvX7vBanVBLCdtQNb3vBu97589F3pGdqfEc0V0c3zTEK8/O5ux66plnqgcuEqC0FIAfyKiQ6JGerpze0ffj1GMD1FLDRVa9SzOzzk52zYULe2QZR6JK6rOTzmGVgJfoT3mzkfpr5dDZYTJRb/oCn5CZHbIr8eic9at4p84ercGiAgYxJBHkjWc2Eey4l8DZ3EExO4kPuWB3Vq0PrFCjoHxy3ey/sUfDKiKoKCoo77TZIMsYpBgKyDi1ImeOINuBN8ER/Mp1Fj5VkKPENSVytOyelknZ/VAMU/ShPGdm17ACpQKU3RS+o6Ti14ptigo3h3jbZCat4MQKeYoayWFzapedvLFrqIFQm4786UkX7mSEVXCQ9e6Zs5oaEBVzW8NbzFEGqF3i/HhAWFS6mWeZfsCBs8YHdmBT1ON3aNP9hxIVnRZVZNBTsgDeQVk4NHunzfiajVg1ICpmE02bW3FtadJGrhImtRDD3/ax6uBicQRPRS3+mpUe2dbzIw5i2VFpUfEkaZ4uc6RI5CmxV0Gxk7i2vmDuFmzgrYismGN6SlvKy4WAA1lxWksc5KGCOTRmV3BEb8X8J/iDeSsFCTIOZYd1JatrqS02mGTZAYXbKeArAFau3bTx5IgEixGVS0+dRBdhfjGk8rKjjSixJyBmqLxDacP+gYw2C0Rt7LKlVe1qzjWYI6Jvrca0vtqnXxe0sxMvd/OtHTFZ50X5dt1Wkrhy50f0q1xX76xr7wqpbC6vineCbG8aCSiUW9sV1pQBdqpVzMzh/d788TsXoHb0XXSovFRkd/iBcnGIhdIkOzyj63SdICqXiggaKU+32F2ql41I1BNGHaLdcQmJgFF5JUeRd+regeiRPzAka3HW8GbiirrKFdFOHCkZ1oJ91/u0tS2jcIkGkZM0lJctwPTc6exElLKrKsWHfIRI0d7qBqkAQHmaxwbAveEqZYC8rtfJ0N69Xkse2o9oKYJDSUUW9fjzN/TwjYLgD+SmjVwo8nVKp7khdnQsHu3Xzg9hjShDin0e0U/fG1T7G7t6z6QiNu0NIGmysJUVFh3SznvdRtXz1yUtiaU9Z394nlg1JPAu3Jhb14nDxmLQ/QXoCC/3Xoy7tJh9FNmhYtNRh/psJQ1QX0qrs8GEVOxWPdTtql7XMjMsmXXWEeLNNvo28GkWx7DdFoR8n8xSOxH+Qu4K71Cdi9xEUwlLr5yUqIg2w1vNBQtGYTKUshYUxWhdASQ4Rblw2Duu2NmTc0H+v57Ed2KsTq2a6q6fZAmkzXmvNpNnJwkXxZ27gpJCoPJgDBiAS0wHf9u7hvYCzwyCLJCwcB1q3X5ki0vr6nXn9LBeY6ffIhSsf5REi/Ng4tjoktcnqRyM8jez6kQ/VqSNQ2mlg7mhHZ3pkTVFqmI1yrKQVDfykVKsjjW5VJfiHO0P18i8z8AznoZkmyDFTA94LF9dGqMz+ITRSkHfW3G5Js/qu1pftljqp5gd4w0A/8ZiDz6bNJ9xSe1nuAfH88usMSK8CT5OfxLX1ybZ9YhLcz2jDDC8DkBgL5HgbcCVBD8I7C0PXEpumz1t/pgrOrA2v3mSWKQJhy+TJva0s5zL/FTSaVQb1IjuO/ToB+rTZRZyZgg59PAv9zJdUsm664Ea4Psg+GA0vn+Rxzva2ca2GR90tpF3Qlhtxkb4g9+LPfr1Ej6fMLzHGVHFjrw7wmqzt+wj3x7MSf60AHg/2kXYvJngBpxzPHHXhBwvzF9XnrvSknv6yiYy17nbb/beAmS1npz0qY/IAK/x92PcbjCO7Lo1yOphZtMn3hvhz7DjA4nuFeq6XUhi99CnvvDx1SW+h9Kb5va2Cr73KiKrh+iAT7273Duq47IiibH9bzLjAmiwFKGtxwjwXGpEbemycp96TTlLLDtWTKtorV5/ZDUe5+Nab3ABvrSVY1jVHo1S4q4k0cXCAHaBrzaTlhnYYskVL7bklUpyyqM+GI4e/gL2AAbjF6lz0yLhba9ewWR1ETvwafOr7OgG3xbanKT3z1zrx5WLYEnuAXwqffRYS23iowL8bTbnmM6MBdtVtd7Yowf6vG0cSQ22+p1Nqo/nOWnjynsQY3keuXOJZlc2g1DgyuN09EqQdyg1K0Kggx6Rc6FP1lezLWzTCOTIZsFjKrgzNmQ8Tt/Dp+np+TQPgT/wZHBYJlOC3eTYSQafJ+hNs9SMEwnem22kZlYfnvM2Um6+ESN5noMrgQglU8Q2Ko4B4xGQL2bvvFG4cnDfB+pN/s+C3b/zv/gdjzl1/er1/xt8fbftOYV+255jKJX7gjKS6rnT5iO7phDVjrrKBSZKTXFRn6OmciGjDE9juSz70g30r579sRsEDsHL99z9z3xPHHkBvNbHra2+UMh3t+QPT3xffEmZKj+D5p+2PZcb5wQqqbk7vp//3NvxPZ9oUmpU3JMOtnYFlTpfgKjqftn1+E5LoDV4576v4/m/dbY+vgN/tWA2wX1fY0PX40/xoYUvP3ADcM87AvQo+pYIk98Ksl50Bls7/LyJIC8OdB83txuDfwh2d74W6KPAYxd0W5opRD5Qt6ygEAAx6LMyMxob+I0jdroRYq+r+wFMT15M0thA15L8suKe9RPftYBy6ksBz/cFViHk4dXRHH0fYRnHIBbRJ6ARPso/8n3Ju/iZNSOgvvW3tfvm7rOjqakVzElvtzjn1nL4EFCCH9sYvHvvI/GNR6KefgQ1HgDAv/E3NttHIpra733hw7cxfE3td7u6oYnyuIUPuE7kLFjgKvAg9jqeW3jj4CDEt+H4HhTRKLf2iqzQ0v4MqotqHzjQYP2sSIj2ju6WptewVu7CdDg2WjgP3I4PqPNdMKLwLdT7JPD53RYujHx3W3x//8T3DiKCydsKJFMgVrEhGaSFOPklp7Ho8tOWp/d9gY72IBSJdDB+hKUNvgMdjQ/oTNVvWoNtwfbuu3da2p7hNhrAiGRpe9AZRIMt2Pk/OgAdrxGW9o5fWoUA0pc+a6Igb3jP3W221OgK8rS7jpfdNq7uEbl/hjDhRAVsPDMLR+xoR1rhbPDvIE4CPtpftrZ+JFHn+4WvApHq+/K+71FNeTkuLaWlMhZHMQ1l8QVHetuDdkBup7/1P1oC3c2+v8drhFywNLYG/Z0W+N1txAnKwnruXFOAdReFvvyAy8l3duueFeoxx+TduHPM59v2zvvu6mwUIINEFTXK75USr7/hQvmuW7BaaUluIWyJdY8oxnmVlfnAunv92GqF27JAZv+zoA8GDATbwIKxT+V9/D9/I+4w/uL54zu4d3Lnfjc3ZaM+8sPwFcu1/jv3u142gHN3tYTm21KBLYn3dw/4U+2bRiRLT1yK55L1bMGcLaCLApYQdt31/DXv+c8LvWhbG6NRffcK418rK6JvNVRXVV5e3sbfIlMCauKRaCM6qK0viLCY1XvQT70vTnM37fwSn426JDeY9w7ONEJ+Oss25sDC42DCX1gxom8vwBR590oQSLw2qc8ci5iJGItvewoszZ5yR4HvTot35jDewEdUQyl8OAqGxKbQlO2d5i9AcR+ZHucWQQ0xSACzlTssYswv4TCEfAy8YoyE6JHpMYZO4QdwueE/bS1NndFTcr/97EHFn3um62p+Af7bMDvuYYk1Lfnmm1yEHnCOsKtZLZll4VN8IG5rzlwbNNKzel/OgoLMN8EQEz6K5OOLUYm8BCCiZ7fFDz3XxvYwR5vizfv+PDgjXHVy0nmB6oerXjjV5i42udvC0RYAWVYigQT+vNODJ7zzrolyen4DDHNCdQ53DcCBXVrDt4OJJhWVPqRGfNAY6dP7ruitMWn+WqNaFieNip543w0QHBCljx6LUfXRN/r+KHj4QHZzaIwwwlkK6t4clmnxLXw1cRywxBm5otxHYwKdHj2u0EYW2Dh/Vb54HcZHZJdWy2Bx4cObqR4YRfii8ztl+Nw2cEFmGF9Cvc4K9zi8CZX4cPwlLny3ND8KhAaDXTmE+88f//pf63/9+9/yjAUr++Lxnf8rWFtTUV5+576VqwFFTeWNdbVYJBIxoKihqqYuUAdFIuMCiqob/U015XjMuJg5gPljWaCuoaa2EaqJ7AsoqqxrqG2qhSKRdYEtyxurm5qwiFI7oKiu5mFNY4CKkMURiqaH5dVVCAXlZGDDQKA8WIFQEPoR/JqquqoaHJEzDjUM1FQ33UEpL4+e/v6fxCH0L1oCQFSZsHHnvidf4/PHlZUPqu6/flzx8EHd/VZLMjY9tpB2v/Wzx3dwfT2CBYZjN3MhwzsBwMATL6Pn9mBNQf8vGsFw149P2U74655eIxYx5obobzaUgCbwhxZZ0NLgCz7r6Ah04cIaYldnxUyUjc1hnC6ZhM5B6kJNjPdn0zQW9N3RHcStuF42No/e6+E5NcXq670gVWBC3+TGsAKITP4OLvicWqSHJXe+7gHf+Pmrx2Xq7EOuqiExq5WCMRCxP7Sz5ZCcIm+zgSCaiUsQp9BNGS4eRLSd78IR7Ux3AUTXPqhBRNc9qLwV0ZWA6MpHAtFiYL4bX4aPVw4vEdYtXNPjhIAs1/OEHPvT+umcRDTN1nrecArxy//WT2ct5Jo949pCTMx8ZgVWMD6ImLoAtJqJCxC3KEqjvSy7pS2eQWtcC4sDxewYFdKLi9rSpES3igML3fytRagUYlc5nHtkweg7MUYnQ+pcqStRRO9fSjwrGUMc0c6Eoc8f11Q8KEdEI75vQ3QNILq6XCCafmQH5wAMKXjJzbkhi5sRn8jKl/wN4/Aoov06TWytj/cAFBLbuLT7D4iDENVDMUAoJvokRkE2mL1DEudgCiys0MDEwcDzKAuTWB3foB1Zh08Q+zjD6Dl0A5VxsXAoJapVLIRcnYaoGOjAzubEhxudfIeUGNeRWPX54+rqB48Qn9W347OqHFWwhU+2sQeiHCecPigztiPm4JRQuQKtVAH1CNQB9G3OfXVpJwxllmxMKj3hy+rRS6cs0JI9KChAVG8uW6+PjxG6OFS/oNFVrBIkLJm1GVWZc4jGwi0S/nxwyDEXC21qohlHm5pnxs2g1VljAtmX7wt8/riqmtZ/JWDzFjTWONCoHWWw04MNfXEINJ5ld3KArN0hwqda86tLIw3Wzqgx1Qesa0sADqGINpMs5o0w2N67D/P1CFlc4LkFWOMYqs3OCkvPErVgaurxPKx9lAAgiCNRAozGIfD04UE2Plm8GiVehZ/IdNAHjvDp2vU+PXslrMOjXhY9QmP6YAHlOKGTkHgwg9QhLIy+YYfDxWxMO9iQ5FNxHxJsYQGBRSotQipuYGqu5SBzAmktOFICYS1UcSJWvmMtVNSitrSEuHgHfjXFlqcASdChXASZ/mJui2XGyIpE2RJN6ROgPpNcPl/CH6CZpNZUhY+9QMbmwapH3Tndi62SSX00py8eOqkpBFziBuqCAcvfL3WIGn02bKTGEPPzq0a6F52G+fFiZlMb3bKXiYKOkDqtEDgUwEAc14PXmJwEUPTuh/CfgSP0dc7mtNU5lE0CHOopOg8/SNyrqZYC/WqmJYj2R7SGHt6O/krUodU1NvqRxrlZ6E27fMPC53LNLM7jCPx3bXgBvAZ7rYCCW4+Z2S1SlVQTxfmRLblVsk7EcMtscZ4nuFxCa2JG1Jw8u1Obm9dGetgSvipuHO+Zm4fGxKaCV3ueIRpaVgq5OpDYkgmnHFXOfNPPHz+ssFBVfSuqkFNrLXHDF0USVhk73IC1ry2vSTtjoQCGBfAipXOiOozktVGU1FwLnrGNRTa8Sz+BUoRqpDX1szVwjsyELYasnaM5nQwXPhpIBSN2YiSTkmvProGB2PExumyEafg7u6EdD7GNAVq3MBEh/bGPfRRJ4Cgk0cgBZxq61PEB9CN8gHrc1pQqpkIADO4mHRbYah9iGnOJaLTD/RABQPCyzFZI7S6k4iqE1mBfjGoKmSOEaHRK5XAl95cY3JH6+/nj2odgHYJ8KX8Hg5erDE62hjlzbfas3iUj0bjZuSeFDEgMslWmt8A+xIfMiYAjcdC2goB9N/r1lLRnbFoRBvriej8qQBa+MfrAmz5BOQO2GgwZOWOHS+C1WHRDt+0oC9YgeEnFm2ke14ghZSb2wV7XCzkUA9cj2EFsHFAPrfW9FQIBc/FW5wB5SPPdHG7Fb8yxTJ+9ThR0hdRps6WRkNpBSB0rxC5Ru+MG6WkkpA4bon9gEsb5OEg/sdZoVM4O0EdmF5qZs0O2irATs4mIdl42qPlabi1VVrvUvPAbLQrisquQCgKE4eiE8E1mB3lPwvgEAzh5Qra6IJDHzncZqLZe4N4UurVc1wOUMIiWToBqoA6BsmJy4SlJvqEEG3wDhhCgQa2Cz9BzyLgvgOAa6/hkub4+gSyfONQjCRY+1k6ubWJZaAmpnYYQrPUYKHM0tag5ulwo6FQ0XG4iTR1Q7has+kD28BSnX3oKFiZBFqIBbQsNc+MFgWRqPOiQSiJQ7e0EQn+3sloQ6M+LU3yjnvMaGDNm/81d7WBdXWWwmjClI5pCHc3VupHPl9TX+sohhh8u0ejSTjgF43m0Rwcvzak1bKIodIsuBB3ggp0cUAfmdAajH5bFywbDBuh3Hnf4umcCClmhH/P4Vre/7lE8MgsVIXUyIbV6iOo4/Vo8QWC5tcoBApBY5Q9qEZ01Lj0jIizSIqpWLSKYoQycfnWJkmRvEsQ43yO2LCO0iQQKwVqbzYMKEdZNIVfS9tEi02TGYrX1ZVy9i4fayIYRlg4uyyyhBUSjT61BIzMxIMKCu2mEgwOBRtDBOsuNE2Rsfd/o6ddWM3rfleraSjyE1PmE1J7Qg9VHD7UEMEckRG2AVaF+SPTdm8TI5NJeiEAWzWhe5sIJdCuaSXrYhzXI7+AZlphns75gndgA9f+QyFJ+O1mqUZE8qpWKZN2iBsy5mFsFdsKYMXYp5NH1GZAC9B44a8l1PFMQPiLZgs2SJzz0k5TkgeVrpi4INmOMexwLKxhTgMqny5IqPGAM7gbOOtoP6gNUKGaNXi+BjEBJsZpCn47Dg5U5hCh8NvJa74QYfHGCHYdVj9iLmJB6riXk+IVGZKdHEs3K08GKgYXrbRB8oQGW4GbWoyrCs0eaOPFcVWmhOLOEua58EtQLYDI6awxEUAWDWZKVJpdxvo8yPjcE6vqbHLg84ChkWO+F2QslmNePR15yM5j9k8yWaeDyJ7YoswXjoVLaZNe05X2wbs3dNyhqcIgrVfgAisHsQvtr7MJJkWImiSHXjbkaFn7DY71JpMfJG2N7CgDCNbv7prKcDQ+aUyswJkoh51Q4l3CWQg/wYEKdEqqD8wnCgcs2U5EcUkcNqR14KMVPqFCQMz2Ftjoozwzimh+mAFqVW87brWtCBt/eTitckaCs4jdSXIGI4mELLj1K0ar/Rpu70efmzfhaGd/dWAeLUyUU2YuIlWgaycLVYLGwZJ4k9b05kO0k/WAM/XpIj+w6aYUuFafVQ6IVfmenMeVxKY8yZWnPpliNl2JyQm6KqRMrSTEvqkNibD5qSO3AQzGe/2N5emB0Y2Bg5dSm2MMaS1dX3rq6qt9JMenq2YHTS+3NNts6LEGuwxQb3gDvwNy91iI9ZSizEguYTH5YUCmGRn/2yowPYHwC5PrMAZJo4cTs2zNgUU7vmAvn0LCUmCNa1RGt9NgAun6zhWJmQVKpqsS6kpNwU0lOpiSJvLgNERQ0MIwakh14SCTfQichmI+A8UxePY41OimEYDWSqfJ2IVh9qxAcH4MZqv0rricYV6BrwN30EgurZ9bYUd44O8cAx1i2DDUTSLerPK6zyLZLIMLCQq9mfAydhZM4gjA7CENLVxQZ93CRr7OM3IUgM9ojHwGJFRWCiqDpwemNjrCTBEgrHjYfBkIaN1tVzhXnmamHnMqMBUU5rm0x6SFDSB0+pHbgoajykj3FzwdnQCXjlBKXGM0QwrKa07Sq/B00rX4nTaVvzDdCiKbF3Ii2mgN+AzR7aYobO4kbmKG+vYGb873TZbTZLSibSbuXIfS/UtCWwHnAXSmk2sEMS+dQN8Z32FJam4uj8QE9nM3x+oceUiI1o/N1kphseRe3V3niNVvvFfQstTY9s3TTU52toCfHsx2895AgJCFAN0ntoPQKbehoJWdU3aDCDvsyXJDW8j2Ryrp3ULP8ndRU+5eWCkiToxkMAu0kvdTkq+oC12IiX7zaMrcGy9jBltETZpeXDjruL+DuPiccnk+LYjxUf7OlzQ2xtR3t6IzMR+M4Vbze8wrV6Pwjop1IyF/Ka6ktbXmeLaVuJZw6IY+9okxMLkRAqW1jerAdEsPzgUNqBx7C8S0EsleS6xSZ12P7im1ZwYNBVe8Sq7fZKyLmzwPo0og/W0PBshP20gqP8kytUDYxmJSLGIgEzz9KWFRoxUEF30CER0fmoQ1mPkTTLNKH629xAn7FgGi2oPWHtZFNJ8XQv4rOV5QTyTDn92SXXd3AYGCjA8vrszM21RziU52Rm17qzAinWt+ccYjyX49clTBePHgPqaCEZH+SdtYReItsMBUOBG5gUAjvYR3ZLI8eVN3qEPOEFZtyIPAo4lomjrtvnhavBxE9sF7wkHzyhG1O6tktsEgUKWrEYsbZEgCJJuPmpjF+ogZoMQqbGROf5wngRvvXuSHcmz/keu9mHvrBfQe+B4HBJd6h7FmPJUD+FDM3FHHiNt0xMDb+fRjRznDfoXizCwJKP1A0bXhHpFaBGzkexcpKHj02yUyz42WaKf46MaydzhpDe9pAgeZq8QyhBHefx1dpMwEjITyuCHIZzyw606W+ySUAmVDBOMxbbe2hCKkoADbmoDLUIfyqIwOWcXVkNvWtXnNpmX4y4hMsD7wVURmIwieCAfAv/EcMagVX8FeKUYeMmUvEez5ljBwjv0lfAKuBjcnSS2Bm8g7iecAI7vqNZe3vEDl+5KKzxFrInjq0h5Yux5CPvo7JDWHRteophsylKXM6ScciQhgxn4ZfTrWjSR59m1ph60ewPkNS8YakcRUipNEhZvEBIBpn2yFpk4WkoA+BlNEWNo35DYEbaKTNFFgsHEID6yAClAfXKORl/tDbCBgqUUuLbBezo8BdxdxiyPnhXEKhkiQPSR8tpM1Oaucx/tfMBTu84r+Gh9lVLiT9g5C+tK6tbGIldpmCv9h4hkchp/u1+TDLzlvT4cFMIzUfouN/GOFRrZuQUJGzgwipOZ1hmV523BNSl4uoQ+oxJLTkwRaOLT4wbKQo2RAess+ucTt2KkRHUsjehQks6DcnIW29R4ttI8yY0TGT5n+FM6Bd+YwOU8ZhCuuJk51kitCHEJZiehsgL0/xF2JEftfkzTH5hMBhccAH6XHBnLQGOMMv71EfIRYdh8lrPdccMsXjEuim7fiQ8HaBmWmxcdvtQP0YtT9ofdsBYbqchES3424SkNpVpGvLb/c0MWek0pLa/7myveejdBxa6WV0RIauuiDuBEJIKwnk8dwQSFnaFQNRLSQxyWwl5YFMCH3nFPwQoU4tJ4SCAzSCEY1IAckHBo9GbLZYVhFGJed3tGHcUSFIYbkQns1+JS1KwUZI7cv+COHajka4VlRmGVInG1KHCKmYEW0stqEPDMiBXzo0SfMVH1RHEk1eF0PWrXVbDFg2lnUiAgUY2qly78u7TSUkn/RCB8N4WujksHg9jQFgnnhUvJKxTtB4WmaXbSwSyUidGumsS5faVLMAwgwHbhbpM0m5g4zrfXfetHUaDa+drmnne1BMqby0GIzJlDExoK2l9RkM7WvpebPvmraCtOye69IV2xa1cBOisVhsJSRhCqn3ulgVhMXDP8h/tH4B0gAV9eFzTiRYzuEIdSU+CEKwj/aBpbX4Gdq6xVxaNKCpGWHwaOx4qn2rD3md9qU+nz+updy4qqrbVx/fkyl3kI+FN4vZNyibsCex0M6WgGRGPn8XpLKxPXiPb8mghaXvxED2KaGABNsYMlKb+nVc1jEu0yw3q61mzL0xi1a0koxCAu/U5bXgd9wwIRZaHNAiOTYXoQnZXp01xRD9bG0WcJCh2FxcCIneOPwSVcrlRiSsNnbxECLQ/WoOrF37piNg/PIHdYC56gpX+mYpxrcwh3tJwHk8HxgMTj0Lgiue10aPYRye1i34/wyme0RURWaeODP53orej9IdVwFuyqT5bksMRDz+dLKiH/M68RttWdkH4CBj4VLKPEb/XDs5NQoTGHk525ZCrH8FlgOAgk4c6NOjM8AvoAYFWs+UtrCqnR9iuP4kgWlxwtAbMwrL1D0eBuVb77iYrZuEbBGn4DAkUSj+4v+croGaBb3NP1KbNHHxgeAeXfJtM/7NlwWePz0jRS9JR3dOEYc7rpziTI4qpvrR7e5cjUoqUDHnPmO9V88t4ZyHL8yl3dL7j2CTA8HAI7DlEV+p5sIJ7m1klowk35ocfAPmgH49ZM5soQWendQBqfkRLZ2QeS0ww7UDPZuFURD1lhVP/jla6GtRzGK5udZnTuT+oxkfYNF9zNJ2Xs9krwYFHSF1DOtjIweWh/gQdpGYOSlXC8XWpV2kEPidXSzXo41Oix34GqELam/XBeiAVVg7X7TA0fU87sMQEd/JI83pkSrIvWcJUgpsZBVDp3Np0uOgR0XqFhjGyRN7E6Z/RR8ch0mB6WyEeULo7jEL32CQ4uTKGBwXSya1pWXCShIMhg/W+o38FUaVl6ZAmhBkxcw1bcWztTgmasU21YujMLs/u4cLITcByFFXgQtdIfoOqeOIMvGBpnx2C1RCyEC/7xy3nMdWzeksN2V3U/rMJa0S/LAUCn3gEgGVtB7T8zf6IWh9/o8+FsPwljWbIRjH8iTWLCueOuXbchwwgpdltuxMMXGDC/GAfS3b548fVVrUf/ROVVIrBSIGF82eVbySJdZXhuIYVMM4mMIbYCZJgUjFYJSPT4Dl/9UluMWUrGevufNL6ENqFOoY+z5J2jv51omQ5V0KLaI8vt7GuAZKvAQPb45ZIQF+xmP4yFxYodtsYDEUMz02Qa25h3CUzCZ3zKgMvlFf020rR2daZBSwPscNDjz2Y2sbcYMd4dK+wI4HoBCX1dXvXkmKURxb97HlPnNqmmQDYhM/uFEoY/pbcyxzQHVAo4EjBoSmfDGuZuzjAfyWDaio7xcw3LTJVdF4FLQIuP3G+bi2On73FzXl/+3/qygv/2/3pCrhiMW8iv2ClX04jEIdhOj4JFozPLSrnS2rEo6SyYrXlwQyDaBu+kvshGiGgHdcRWIcPgLSQU9MIHzHG+iGqdN3pRDRrTgyh0jcCcg3KlFT1FTebg5V4OZ9VbnMUZn2GYWkdjaKfDqSIleqjNhAuMrDg1AkNUZqmcKTKLsmlkQi2PgI28L8IMzJhoVfOJKkoM6BF3GVXGdhuWD97V4ttorBtcOMPoI7/JgALE5OWacKFlm+RwTwnUfRwHISIBNvowGc5/ciLTvSiDhmQuq8QrJiyDvDELURv6sj2L6gvGyR9rXsy5Nk3LXm4Tvirqoz8Z8r0TmfEZ0yh2LaXFyfGBRaWkw7Os9OMrjuMmlbY2+Mox7hETUtM4NRlaVJFtthmWE1E5VAQ3yB9t9fAK5i2VnUIFtx2tVAgwlvajpTIqwYjVIEiMQhhV0B7fpVL4vG6PAYwYVaQ4Ec18XYPGgW2daiPybu8kzleTS9rDsW7RlcXQBbAdHVM4bIUDxGr1+PyxsXoQ7mYJzE0XKLTmm5VXuDy6JHSIUJVEjMXF/BUIlwMembPqiNvcSUezLJHlPg+eqS7rdC2qysoFU/vs6z9yhF4OEjl8QTR7wc2UzVipGW9Hn785X56E4K7TzMF7Zcdmz9DZkJePEi+t3H3PuYNUbIDRkTR6ZggfI8vxJ5/Od47xDawONRfXyVFi4ORWn9/Gwfj84XpEQspPTCKu5txlYo7bqYGdWnevSpHeqJoMSkcOCIgw0tula8wouqMKIymWMTGYo+aMNz4mowcJLwop20dpOECePMs7PqrWHf5IaN9Jax3ft1z5jrrOrXPVEwtNRAqkqckIrLkApdSEWovZblFaYiRiB8XlDQ7stMP0fSVlKkoPJdi1tah7C4L30yTxmjBBmRGs4mokq2Jg0E9hEsYSSD5ZBjfuLCijdQYMaHoYkMFxjJPrD9qGOZBm31gTuU+W1vfIAgwPSozHQxnxCRH74Xzr0ky3gHBGwNYmUcykK6Ez3OGIENJZ0+48c/KxzevLwN1vLoKUDBN0TUEIWFejpIVPXoPVBv7Wn9Obnj02bjDHRyEvdO9bl5Fr6m/u1EKTsac5f1XhiHBXT55fC4KZUZto1xDid1QbuK7DCiby5jdMtOgbKJF50HxJNBrfdMskw/wUBY18+2zb5rFQIUrnwEitdTwoVjx8mJmZDEW8j1Y0jtx4V/9YJdgX0Mz7Gl1FeXylW7PEDA9/ErbldmeGKiwlZmYwVHYFPkAEeR4Xi/AvHWQOh3bOzzJG5sZA4NIc4Ptlh+yub6uSNQFtoBeNk9ACm3FNASM+YGDL7VK6kg9ZgSlSTtIRKB+QFwgoZ8TgCBH1zZhP/YxKQahtQTZ7AsYGQeOZWRGYGskJyCC7/K3cQcvXzv6YICoBiCkRcVg19fTRKl7na2dmM450PnbTCMk0gcoOnTv4JDcCGghCHZDUiUOX1sv0wfeVPGwjNleM3o+gyMrh1NKudoBYDkQZKCxnPl8WF2dUZ9q8nEsbR2co2bd8u9xZtTYFqWHmPZC4IG+jYm0ATQE4lidhtsweLVlnF4xA4XjNg+hmfm0rA69OFjPIihjCAxrOIrJNHlFiLq5c6EZh6PABX11aXnmmfANPl21e9KtkRMV0tMT0z61DgCdI5J8DwvSM205wNBT+I4ixWqAF6G6iDBFZeEx0yuBylsgvXzI2zzgl2dmOE92wOx+xA5X8qERKhECO6sGg5BIQ5OD8/GA28fYc2P8Nx/C7UWjkIuFIXkXy482xdjk69h2WxfXUqrTbgdmMvKsfwu9Nru3sSKT7XRqEe5LKWo4DYuCQlRxWPpkm2AuFjeoyghQYoWBT9yQg3N8LGMj1hmohDSYDGcZChVFOqKEEkUHOwe8NyKmTwbWdb5/Rgs2m8Mr1B/+uYBcvr1rLTSjct0KRPWckgs9IUk9lBSgx1rnF9gXQ+fq7eOk4limcDA5vyci60hUZTUVt3O4I7DI0CBPR+Zz2Aj6LkFI39lnGVEv7sFW0tu4OmK2UFtPiyD3fA7iyoymsOlLScJ30bPhDbPoxKJER6zjSN9uN/hoQAJaJBnYGxgdNBp2BNkyCHzZyhrKNIuAC0QoSSAYCtBfSM1hmYl0LYQBq/B9sEt3IUk6lzotu5vl6nA/Pp2sAZXCmzwwpIl4iTno9uZ3YFqceWimu1PRw/YRIyNbijShEbFAS83JbLZYMJM9jg2IPhxfuqD0kcxIpjc0fsOpPesnDMgLqfBsDOONi07Af8VM1FMbs9kVeB4IFyc9yCxYp0SVZJ3OXJCEjcuXFpX3YskXXHTPQoOcSTHCrqK8wZ17/aZpVn95/iOQGcx4zhsJAwsm3ddh57AyLvUssl7FDVV87XGT6Cfu3rfvn46e08cm7J4ynU235jKaKvzmDR0OkspTIiNxTkju09ZTNIMIfgkIhGp4mQTi0Q1oOgEYLqHbQwg9ItzKmp4IC+jJSPG2R6b6Bf3GRxNss1TmoO2tFm8OlIAkTm7AtUhtbsQFbvFi/raAIUzlMcGwB7MR+hsLicUnU+rrgF6vYPvlV2IqZiPMmB5AG2jeL0OJinuFYr3DIT/AwXDmGiuj86zjTN04yJneM9wIg8Kgbt7vdQCtCr+sbDCMd+Dt7zAcleULI0GSo7uT3CMuRbTI0POIz0kfTBmHT+hCzxoY4sfPJxUnzhA8inPGdDqMfLTJs8ZVca0IhEKKkMSky4K2M84WJ6QDMbDUnHG4sUVFdwTekeECQOrtpgfy/so3M/CUdzI5EFxstRYZsumAbe9wzNsZ4F2IbhpjY9/gv0IhXKPDlNWlud5ClymmF+lPQ3VS8LtiNVJ7bjXNikHQbtF8JGUBK4ZtHi24sa4JIZrewFvEMhvqxsXEnoJN0qwo0mMV1+easmz4s0gLBiz94BNb4KrBQBi0KD3Qh/NGWsHWuRI3V2VSA65cBzCcRJnchAXufizKEQp+1WUz3FNVNJe6q0nAytU+wfTA7ajmHgePmYHCyzTZyYGyzCJEBMo+S1cbPPMXLwAa/PunyMb0L7OPjPIj1JRpEcbjeAGEv/EtMNlvAFHW82ZiUvKuGMjIj0PnVeKHq2FRWoCNKRkvK1DDMhQNuD4DZuaFUGmqT4ya0Ve33mChlaonYc5gGgFa19b6jPOtvlSxXOG4I5qa3jIy8iv6/0b8vxvMbeHOyZ8t9x2LCKgiPTDlAst1mJcxFuSV05pNBoH8KQPxrWZBW1hGj65wYbHIwh3uJW0fCkxCBVgtbIjzMYWyLT5wSIlbnnoKwmeqdQX4VlXM8Pm1CYbi4eov5A1xCb+WhKmkPub8rWoFMFYHQ5h4lzqWu6I2ZkO/LUWMvQcj7UAi5VbiQ417zx8avmKeInO1QDeTxC+AXqgbQv6Ee8vlpdIIDWJATY3MVGcp2Gb6ysogQ9m8PjzUBJoB6ufhHDxip+ujOHlafrgCHqTi3O4L7x5wMYzQlDznE/MoqCMXJZdAe13z5bQyQxuQ+bj4M+LFBfr0KU5FNVnThRvk20c6rlpNniCh3XH0IgxjveMwrCYEbjisRUUBBxbcoLF7IxRWDb6k8DT0CVLTeqjfTAaHmY7sA+FqzgOEbLM/h1Y+CEV8JCrc1HTPlWpPqBDStTxfg4IbbErU+dO7HWJB375hO3oT8R4bHj3DU8NXSkTGZfLUXN6FYuWRpQzr9rpGpuYZQWOTlBTqRk8VMw/i7kRPLpPuzTHp67kIwAWwDT2pnHThu/uwwjYCR8NT8ECVqw0DSg0Rq/AzMdwo3L2e3MG09jHNyhKzF3TIWqnx9I8uS5G9xmiuO5NixAav2GLMnHNcBQmChODwVn40nVFkYrQkGuwkGuokDoErNd+WNH6/rLZA16vgjoRskQDr3ea+8PpA9Q0mPo0v8qWV9HXuzrlzjLfxmYn88gWmNKBamJ8A2+nBu20cG5zAr2ORPrB8TiSvICkxpNuU2L9SjN3Mc4Pj9OJFG7svOUIeTorr0sDCgvVfTRuTids23V8UltKaaspNjRYvN6TJ13Mm4Jxw/ftCstYJzLKcrv4a28B/TcK4C+t6Tfy3CC1gHUlzNTBsL4yL8+PY0rezQ4gh/c6yU9LpPGiBRr/YMtYD6Nmjq2Z8V0tmeUqwpLECtJC6jAhao0paioe7EA+PTpFvobjzSl+fRIPTpQ/KH8n5tXgMR3Pe0vOzOamMYEp7rdkXgKgRv8Ni14aN9YBlHzEnD7Q5myrhxpti6PjwHLFqy2WnQaMsYk0TEHgE9pxWvHDZnh+mR1sFa9WxbkX3qVt/yvTD6kDhNQJhaiV2AAT9yhZw9sXxVjvdBFLz46Zi3HlsS7whWnDs7baJdnELYYqbqvswM/YmIgRlxFIv6io+W/K3aibQ3wPXKaTsYkBUJ0YTjs6EwFavkvC0tfscElkDByuqaTQLk7ASzO3xjH3la8GKhT5o0urNkGmru2zAnlcPNf4vhPIAGEvzB9g06s5vt2/T3W0+Qt6T0jPLbGevHZ6rb5+hDUPZo2+ExqT5mPzuBOLIfsvGpNGw2PlIC6RWLPJEPVO92LRGLbMcTySZp03VyMo+IiH+mgaT1lGJ+Lhe9w0IleEiLFcXRvJfm0zV0bBHEzDu0zbZ/zT4CxQvAfsy7t6/7C5cKqvZtlwPyjOe45okRUP4lal6FtLpqE7bXUIqbsyiknn/M0Gs3deObdM97BQH6j7F3LglONhqvTUN7mEOlm8mdaKDemJFR4q5yCNHoLl4rp1xIW2kDpMSO01JLEQcs1QfIsbl/AIRbSfZQaxj0xa9IGAgoWvuuD82Tqy+tyv1sESq+Hi66Env9xJrBpnZG9rxCdmvoHxMEzZ3C2UwZqEEYp4z5Ma2qNijCxc7stoHXi/IHHURQUw4UM7fNeF7mSg5trYEKXd0yFmpBroi6wda+X4xES53IK85413dkkbaQAa0RF1zuIkgFzMHmKXvTxNMzWjxTblMkEiKsSwjTkn6kLqd0gp5pOjGSNKlDux5JOAJO2UFwFhCRGhV07trZtq2u6vfm91DlTp9TkYEEzM9V4yOcvM3TTm9a2Oy9Wk1ATLxOjpFbRZPKO6jq3J0UPzTT804WFunkJO8K/vsOEeutoEP2c4eXZzHtpgEOT8AM/xUAJUNg2qmkBDGhzmCRxzhl+utYSJtNQTjny1L6HHgPh8Quvd0aKz6H1hoMaSfApGQypCQ2KShAjn5jw+XkP0cL+7yG8qQzn2qPr2peHakd+K+TDintykvsoEu0fni5lRCuGT0ynXSGGLvGbED968MEzNAWLsIX5BK4V8HxRr8UEt8/9z9+ZNcV1Zvuj//hTpuLcM2FhAChBGTStcVe7rilsuV9jV1fc+PTeRgpREG4EakGS10xEgiZlkRsxiEKMk5jmTIcL3m1TlOZn5V/VHeOu31j7n7H0yE1Rd3S/ivW6XyMyzzx7WXntNew3Hye5V/ZJNzZ7TgAEI04PYoulB0q3Q22w/x7itJ18cCouC7Wv+mblLcII5nUiQqnqGDpKLyuhpx9fFWoWb5P2tTAcaegQz+vS+7naDE9c9kpzfx/qp8w3kgYYKuNPqu+Z3YR7Rv0fcn72IC7f6pQoo9opf/nwEnjA9LvaN1OCyumFmyazCb1H06UXFupvgnybmIRSjChxNXHR9MZogK+jyK3sTDrnJfTcbit3db410OfYLpokDuJbjaBjAlaZlLY6k9k+lAW2Gdbzp6Uf8C9L/dT2XvCdE4ywiqf2L9kFv8mxcCJ8YNYTPJLtd/3+hdyQNcwK0XoJHemLfOtuBC83Ui8xFsOoUTY9vYhdPuxPxJTeMQwqkSeZn6hanh4ukaSHFHrwjPnAb3yMyrgKba3xwq5Kqe2uvKCnRP3YCsl+Nc774HyqD1zksvMxvtVeJr02V1s1JzA+pP6tjXrLoFYmruemVoTI4OQqNpEp3TVypnknSEZSlSlr2TGqX2ZxnfX5IRen17KTZaxrJb4fOhN3oPtJR5JOE3zbrksnpDiTb5ggN3olu6I87BOjVZH+3wMIe3bKHh+D/RmeVM0BrV9ceyCI6xCL6muFjaA0c8pdVFRUD88nsdMSdZXKGZAuGltJjdScs9QQdTLMPPJTxzk5kPqYzCr42swtN/nU/+B6Gnn6VnvOCRLSisnJOjZqyP0jmhqew95ddtreGF6M8S+0f2xOkvbwu0suaShZmLZjNzVMq1kvlBN9zJCmh7FdvJUqE9+8Mmzd0SP9Jtij71ay13kH/saFyi/5Dg4v51OiIyh855gUyyKxEybBO0cDa2SHRBVaN1WGVQo0wcg/lVGHzFs5JC9F8SXZ2aEGyMoERLgLEkeJ4Pb2yJsuDPYx9Q1Cldqe3SLrFpc7BPukyRam+YxpS4jmL0rOTqe1VdEKzeDWuwtP5lOvVXb2Tre0Q7ekJ7Bu0s6+86BGtALAowZyKEstGLT2zGvAPSCV+I1t+AJXJ3kjd7qb4RGeLz1WoOQL9z3aU047kj8RPJGzqZglid6MT6tjuzyIT6MyBRCyqHO/93dZqh5vrLjW4Zu+dKf/Fl50qgnxkBWnw5mJCDezDdgl7lK8IZO+ZVMZs7tAIh9w+pimBzjGm2H2vJCMrTV2Fvk6uYYiVNuuiTzR1VzXnV1XmcSYLRBNSLyDfCJRU/tD+Xnv2uRS2AJS5zoc92Yt6HOxu7Onl2o5E9A2JqAnJ7kqVZSEOiHGGJbJ7CDMkDV6HesRNZ4CwXulQnnvqR/rdKeJGDvo4Jpv3jyd5hC8Yg6Yiq5GpmOgkRaJddHJqRP98lJqeTp4N0cuMS6VOpqWyy3CpVFcmJTiJeyFCRSSP+nLwhx1udCxCHDISVfL9RryToCN7bbWf5OuVljX1kntSJpPpaUE35b2/NazdOqXbNhG5JlvHBwrb+3aCiExyYwj5YCcurO4+REgdtpMGDsGEFw55KzaWGh/QJwC7jFbz1dh5B3gRBbujRXohooMgkhroQ7U7AkHfYcQa7ElubSqcILInybvomEGlpC/CUCJq6lsdOi3QS3ereDK9cjcxbxWd4Y8S8B//Uj1XrHSCmovEtnE0JiahsS+upDr2dFN0dIHYkWLP0UWVgfFsUPHysfPU8DPc7km635EVpLvkfLh8K3hGom++Xr+7QG6rEPIsRIPe7pm0ttnHJw7fSf0mCt5kHLvu3izIRNMrk2IFwh2Al4wJrYha86W+XCjyjX0MrcYHBF7J8yUxXgOCTkJBVhZi6Y12HCOtMLkkJncnr0WweRsQ0fuKSBVeQNX94oQ6O/V5scHyk5rv8UpEn6EX2qSXYhfOblRi/wEEv1RCnK5fuvGQ2tzEg1hj76mkHy+CJL01isCYo0UtiQ/ue+hEShIQzg4sSTdT/f1K8O55JxnT4AFBiiotY2TNyAvDo0i4W+pZt93PnLhvOrlyJoFgWvJsTmq9gbxHxM1fdCsXoeM4wZ5YtVBodNb7DHdfHdMo6tN9am12YetI1ls4RHrfnXa1mHHNRUgDWER6IeGZMER9of5YmOZm9B2l49VF4PN3eILQINrckTV3VzIL2suZ1NAGBWfbiXB7CXyCpdl9LXwbBaNPubdPQEdIsaNz6UVwrEBRQO+YvspxQCTITq/HpcEzEaQoASX6aesdSPXNXH7sfCdMHQpOCskX0m+R5K9jgBp4jhfHdFBTgyvJ+BjhRapnD4d2/y1Etelz+IXKSmZeSx502llS6vSVJEd3hPZAZSYO7EzZmh1UdxLI/t2bapsiGq6vGcYjyUGw/RxTnvA8mvQNieiDRWT8xMkKCovolC+idx1xu4zIopECwKiWEQ490DI36YRCyWTlsuUVVxJlNx0u9ZDe6JQ9VzW6aJM7Z+l3mYRLlpm0IrCChwUvocUu7xn57bT3kvN8hUEQXnwO2+C2m4xQhxPJQCSFSFZ12OvoVX7Dq6nD84O0xAdOii+AiS+uJC42pWoAOF73LhtfNpP92ypgm7O9wiNeYMn3sZ6pVoNdhD65LSIKIMxeTbuElC8Wsrh9jGztb45xfKPD7DSM0lOxGejPmxdKrAnKfV35lSJymRcOGkVlqg7YhuC2F1uh7YDZnkSEgSUpCuJdIXXJNbqMSdSJzZ3dig/GdlijOKOnuJQZHFCPtk9F6UWeqjZSIreNHWRnJ3uzN3kak7wp2MTWNZwslLR+m1zst3aGmC++UTPqHXEpKwuItKfKZZ6vQXFty7NQF+2y3XPjyCmtgUw4n75O7CytI36RfH2EkeNdUq0p2eHFNGRuRMT4oo8Q8fUfIUhDC+YsR16WrVDTw6d6SZrX/dbYMRL07r/8+YjYCElNDvf6QWJ5soU4ZLkIcdMVMtMQYTD9bDP5dpL2GE4Q52cQ5Dy2qIwTA7t6ngN7cp8aStAWkS1ijvli6fGkV53pSaA9DHmTw65zbfLlOZbVM2+3LicuFhLxw2y8Ubn0XvTjPpwDWWGapUlenEJ0mFkTQy8KKuy/gnMtncr4gjgiAk5Hi2whvIDtXQtztS7eIvbyaI2+EhAIAp6cq8E6ooM6ooMnIrDQAahZJlr4rN6vq69XVFKTr2n/2mA8FY7M+ychWaVXXGQZcUG6e1hqJ0ZMnB1JEH9J/CI1eKbxRVIxcM6cNyBKHHcpJxc6SbvrhrPM0qq1OihP06+Hk92TILfOCPbLZat10ifxgNBy+ROxRSLArv2MXuT8AK9T+2twEZpcc0mv46gk7nF4g5OwpicPxJ5onVykFpdcbUQAhYPorADjODOCGcOd+8waEWZctEY3E8et6al2j9ZqOxCRDZAhI/puFOluv9W14XCTLuzo1iDsIptG4EEou1jCnC8jaDmLvckrfOAYYFCaig0wCJo0bS745fUarC5GWa7/sKHJI7PvY0RiJ8NU37FWJU0340gKWGkFOR/4iJpoamELz+3YoFuWRLcsuaO568ROa9YlHNuZaXt8WcIWcKhnuiBYtW2lep7pfsLunkT0LYnoo0V8Y0X0kSI+O1aEBYMxYmUo4T6ypiduvlff+KT6bj2qvOuYoZu7fj4S2yV9S0gpmqC4HGdENfgww3A5Jj3bWnlJfcB46ghGqKxFnBhOSxcip7m3bKbpkK/JplK9nEOSVjNwKM31gytzlkHQpeNfIAtx/GZhLkZ+q+mebIG0kjNWxbH1IHpFEkdCeZlAaL3Vs2cfsqOMvh4+pon4soyDGm3RLWeCCHqAQBqH8mIftKUGl6wVXHPau15mIR3eEemUS85ogPeupuvrHqAC5OOwCj5JTZ4gL8zwXOJkz44dEt8gualzNvX8EBk7d0+VK2y5yE0V731dbfeiYqAFs96OtdpBsqLd3Qquut9mdbbKCInYqnaGMdmZGevFBeuYJ/beAt+NvqVfQHR5UyDOTh4aidKlP28c2PnRA68L/LUjLu7KgBrJlNv7dtyzCO5227sLyqOG75nEIVEu5HSo4AQSZTpcsc43k6MzkGLnLpAWjb1CrM4YsXx7cgR8Z60VorNv/eMDyXOvRFkm1CNqwvJF3wGtGFno+7Chb05PpKY73ZIsLOLeEDNQxeVmoHLTeWcwGkBm09NlxFYywyxC7MNCq1leMjW4RqKPd+s2/Fzs9Ok9tsHuDIqBILm3Rf+5Mm++LvHpBj0MoCYvOW/YYgNLkysVLb9CioCtYe3EiUSr8gcsvE2+jqnqikTOdk+xTe5KpjutbXjoIknLDFR5MfOQ9JMppHo6ownUiIwhvUfUH0QyRrcgZr2eciqfEWmErkIN9jg+fWceG6d27vun1c2hFnUH95yUInoXWQeGkt3E8ruTo8eqnlyFiK5sduXi0ZmOV+VGSUDEHg6jo/MeiWLEGWOBXqkDK22s/TjePMPp6Tcq1RO/YW97qgOIPJTyUev5QL50UmAEOsaHJcRRiXsXpxLrqDteaUEaUbjp9kyr02XEaeB80eFvf5c6e6eiAxkmfzmdspZe4gDGRlkoiaXOtlKDfTJdHCJUGPWgRrSUvrJNDXBnNsnqK5cPhCQzPuCVUdQhol3wqf2I6B1H9G4dl7u5i+R2Z0TvxTubtMOIuhFdVHMc+/mIDjbSwhHPhfsblxwq1QLfc+xyiVHUS9UPxwzfbqlsMywMAXLbQ/buILFyZwh1RU7kvw3hZnbXAIgeNxR4Ydc46kjfXEmckt4bdIknQLC7JMhCsCAWRUuHa8+M682dfv3K3ovL29gaJpv0Hzrg5cM4w9NiZyBMQcU7HR8jrQTP2zo9SQ7us255iGiR0XNJ7+pbradhauCN6NA1dsMrhqeXWGd5BIl1OT0uH7obnDPvetm1ksu2I6ifOhQiXt6zW1fVFNmXO196tvv77NnnJBGvwAU+1d1ZoO0IRl54ZfUOkxygBIxdNpoPP5c7EHfXkvEDe+ZA3yCYOIWlsxVOncfZ8/Tyqe+4JWMn6kierVmnY9bsvBaSIbffuOYiGErNTljYZ63tCXdZsiDJ/pE43hYd0lprE5OQvohkfM46ZwbKBcDcc4rdHN2SWpJ29wSRCgkJQP5drsZqd71UWjerr9ZpLLl+AT3zZAyrnIKbf3IyrruCuZsYUan/usZR3sDNAxjRt9Y5s1IIYa5fVftBltuuYVTs08eKKCc69pTlN/sOVWE/lcCd9tWHXy33w00PQvVO4T4kepFLh2gnBDUu+q7cacuk9lKxjl+X1/DjEnVwBW6ds+NDyYtRpz+FSVId5miBFq7qdZ6+NJKKjM9DyY3SOR+wxw8B+EMOqtwT25ISXrmeH+63XnRbL4/swz5sMOtfCj94LXKNItVBZWapozVkxGudQpwrzzJ1tKVltfDgENHBYcDvkpJV+fgz+6YgS+kqB3xXVa5yq4jBnjEZReDX7Jv/YN0qmZqcQC0niJwlazsmlanoobXzTApaS8FqKOOMRFAAzL6ttkPoA21HiPvsX7SW9pMzvTTCJeWqDODdD9U3OsGFKt83kcP1E8mDqSeeLze5jA43oVBy1jXIPT8rKy5+IKATZxjX+sUnCxCd2JUnrLF5OOeK1c/euYWO3JTmxNKVN7Z0jTrCvcT/YYpEfg6VwZNmRQC1x/qsrRPcOnSvw016cUMP9ctcckT/YoAK/u6aq7sMrjt76z7vJeYh9TEBwTKHCVS4UEIxxf236G18zIXV6TMaUNy7EcfTs+aZGvgR1rzzCnbdbrbonj6DB9fkYXLExTCfW7m98Tpx3GO/PHF91sVKnziLpmcXZXi+WkGa+uT0bnJ6M7W/n7oYsgaPSY/0cMtZPHUe8TuguzkKqrPlo9Ozp2XJTUev5UxN5zr7SR+kMRFRUGnpVLLF2VeXZqPLmYTOSbAo9UCs9g2rq0OrCqKyrvGAKZJTnp0AzcxUdcgFMdhB8MzMNFekJW6ozp5qUvI0Zkk4mQMgvoigkYCbGlLPNFnk5qD8/1jOSQNiSChpJpNU+RQP2pXfoS+xZC4kMhPs9b8OeB0ej2oRkG7+SKOYWns36rLsRdO7Q5J/2345JPnD0rtHZqJIJzlkL2dPbIMAtDsNGk7LnGKPkPPN9PQazmVnzN5dSJzOp7b2k6TPEHPUokLc+RnwUMEdbhXBpTaVd08hkNDt658pcVQBw59yLqgne/z3uYH9P7VGHS9adj0V3p4ebU0dPKeu8z8Jlv3ClUTZS7SD8CQ9hqQjXM0Z4b7HZ9b5ka/cr5RAsWfGxatLHExVv7HFRPwIPWvZguXQIGVH1xsSQOzxZdhK+tbhhs4dwhWqe9JikPLZaQe5antr90J7l5uTZM8WYIsUkUp1N4oCajDjWuNLmJb3RaXE20UcIaP/1DiqFGgZY7ERT5rCqtxc6uIIut5uNxOhOcalHyo/K3asXqWX7USxjpdq5O4RO/oK4/25tSfN4V50aPjqx72ht2OxRGxBLBCSjxVC/xLubhCE+HaeMMl3Bwgf0+M2Pammq3jbp6NW30ur/SD1fMplwgcj4myiyjWwQJ9uj7r0EfKJhCGezUCtG54DztNnmf7SDrId7HZbm7Me8DMgFdG/GPANtTR6ETAku0NNW2rTcLy8VO5hc0DWrNuebDu3BiYkryCk9YNeWKIJvkox2OzlElEefDd78WSjLb3yUkNxMV5xjsseq2sdeZlmVzS/B45kcaP6Zi+yxZQppHrFxFWWNn9M6Ao879+yzhaVRYgxXOKd1S7tvQAb3+1Ozi7IUO5KfHqOwMoEJ3KUmulJfz5yPf+zZCrNQUd9yd+1hKTHoziOYx3W3HxGVlJ/Wqad09SzbjfvqHjSuvA5i6IUX44so8g5JPylb9zuvlDMaHHVPpx2U4ki/RLnbbok8ZKXFNQFggEvlfEzI9lnlsSeORDQiJVTroaksO8MSX4nO77uXQsb2Tp1ZkwSnVg01ZUCccu5veTYpPV6G3z1VezSlJz2yTQWyRMXtwp7bxre4SOzyuo/HkcoD98dWgPjkitTTmniYtbuWcqaU9Nk0NBj65REk5G3k69sJBVGReml4CphzyXX/s9HTEUEsH8j+8Qzx9UrO/8X5D9VoaCc9lQinpPLs8mVARc/HUVEXpU54X5lcQU+QJzkVHxnQTClA9Z2UGjmZDfZdSY6Mue5h09W4nQ/cf4aF4ocWe2d5QxoRowvmWAxNuZu472mcPiuyhGGyztVe0cdd9mVsgpT9s6WnFaTFMa2ICOkDrZJAMYl48Us1EBhA6MnqdftLIc4VVHP6QiD4/fNo3TqgpvpHslDiJ4OtP4M5kqg9rbjsIsQXJyWScbAxrV1Up/JnWh6ZCbZ3efJEDxo8tmmdXqSTX6ApZ5ZWLL/BapX7cKpVwU59T1D1ujpAVywjcwm27aS705hURo8gVb+ejvNvoipCyXKJo5H7P5lWSsxK1oopDh+F30ew+vCio5pWcUMaEe0TwwSLG/2lbFZd5oavw83aDqTSrVOOt3oObEClijKOMCm9IpzxJcz5VllO3CW8fHU5mbidAqXnwutBPuMHCAyNLVi8Q5++NGp1OCaXIjaB8R4+tIje7yjRNrdyI1ccqB0Bxi0IRmWvcAG/5k36e59a3NK+D/SC4+2JTe5EsjRGpbUNZG4mGCb4AICYFjGcb10WYhjhXbGgvfYrMiGyfMlVzBETpbebsy1bSS5e45kLbQtI+e8n61WV2cyNp+MHaEOy+40X/oN+uDx59ah5MZ5cnQObkWk40XH7L4hmnLqfCR1sKjbWvSdinifdHBHfJ1nqoX365ofhpsczdDe6APuQu7kCBzadWz+jfLLj6tPsF+dCUCIPjrBNaVILQN91s4zXFkcu3qhoh+r70gjJLLW283mLbYwkzh33IN8i7PbVnuvnjlC5b1/FSMSJ64E7kVQehdiKRGq5NsLkijRD5PKG3bPBNFYa9m9yNG5SiK+zNy83SWqkGTZqMNEtUcUK5k6bsGF0krL6VdWvAcXABsTEpsqPg5CxXFIe0mo2HDNGxKJCg1mdj51MaRrozrgI94ngZ4MHvF1awoOobp6R3CA+xMpStFhpjtdonXAf4PQc3SKHXG6ldqPO51yv+iVmStKyxPe1xNIvnt3I7kTT/a+o3aQvgZeI11CsUovvaZysssE3ONN7XoWkjO91mYX7Wyq64BPlmMT6STBPm6179HbkpVLTCukQCQuNt1wVkm8BRMu8qwZgu34PDrgwNVU95ZQ3OJk1wHJdVb7mmRySk51gN/RBp2cJzeGrPklzPRtr7kgRgtZllzNQbyh16KdEETtXeToVJoch+di/+MxJYUTEi2/QvSEJh3r+xGRL/gkPyDb13yXZ8R61FBbXdvU+EQyP56cgWrPbBMS/HwkEnpqrEuV6QxK/sdylYmJSyKLBZBfMF1D3S2EbiXhj1vR5F4cxs65foRRQcWNd2oRFIiaGnqlglaWZpLDz/XAFniXn5xxBOmssEeanM2l1NGep5AiOpg9fztT0V6YBflmB1FNsTE4jvERR9KWsS6oeqKUbL8keCI/4ly/L4xJoBHRARWRySEk6fkZ+0xvRYUa6nefgHNNk1u7XYuM0UNnlD90mfhDBy8HsyG0oJeFtT91jEor+ERvdYjd0j0Szk4gjR2dclrAyFomrBVIGEKp3lE3cCw550IW4dStU/oiilTEmQqV69cBBOeuqcHU6BmkwONevKkFCenLd9wE+CcDdM3hJ4prqGK446u0D3b/MHTythGUWl6yFkc0oz6rLwb8smWXdpxbMXDXETEC5IxgaadIL+yrXYqoCJ/FkeT6PiopbB+n351mzRAnr4pAZY1wEoPxVXt8WUwULiz3t5LrF3opRgE9U/EZKdXlVse0BlFf03VHljoh0qvMiLMTePPWoQz8d+AV0RtFVAfcRLqJCHytvpj7irEdD5vqHPOcW5/zlyWKYZAm0L2oitwrL+PgpTvBSpFrxFAlxzujVtdQsndHdkOLskK9lfMjFSO5sydc3AV6MFhZXGxHF63d8RIUQU5O79IqfMTbHIGADWFBmzwAPIVaHarmDU9BM3qrFV/7WJpH9HcjvyxxfjdA1hJ+8FCFpWVxqGLYO8f1B7gmKQ8lP6m9zAFCKv9IeCRb1eIkd/ST5JZ6M6JbfSbmEG0mjizJkSOr7bBAOYOarmX5uodVgQQfJmJTBo7vbVuzK8ln3eJQpicd9axCbeNW+4GXGEClF4PItouHqYsT2QKxbBJGB3A8mYuUBXRzk7op4gXqeogPmpHM1s5NN4ebG/vCQYNOtKDYAmmzIaoLOXZiBkv8W5E1dswhxxKnJt7iqsczz0XsZae6tTGjAt0QQoPvHc+LIoqtlyST7I0gkX4aRUZJMy3cjqOYvIA71jFw6kSvhKWJWYTCPJ6uHHQ9eM+FhwreE7B40kPtveoHjc3NbhZduFBPHP58RHwDCSJ7Ty2iKwNLcAp6M6fSuOqZ/2sfNdwLNzY47I3phi4Hmlmk7ZfbJMRJLQNpDTnQnhgAZ5u7wMyQ+PlsDVkqXp7YMzGtxGWybTv97nl6ZgYBcv29+RCuCiS7Ls3Nc3Vf2k9Ob8pTPZweyYzZZQssrv0MIr0UjokvwFzcuQCP9fYDqwvHgAna9bK0dkvpeLBLURKQaU786qZ8TcSWkL9ByuntrluzC8qzPTZnnT53YUibk4j1wSdjfD7ZvkrH2zqNocxRW2dqcUNyzhECIX3n+LGAIT0Rtwf2SfG3h98h0e/ZinU+7tx9uXkGs+xXRP2qvkSH4fVFwCP2ILOi56nxEbh47r9STvHy3Iv9ulfdXP+oTsXm08wZO6AhElUVFkS8h9Bu/FgZZ9W9TvkV2AEAf6YrCaThIiWcDzfK7ysL1/BcEWAycg7z8vZ+CsYYRQ3HV2l05eXIlz35nHFW5B4ECE5Pk0SHHysK9JhbpCHvOEoPL7oSkhdyvdlnj+1LnAPX+CT0OU6NzMptBDD7uniM6kzJuSKEC1l0XG4ehVMJtGUlmOI4rGfpVmja2O6eF0QXUl07pOKljliRPFxDY9Ixt/ftw24SafLT428+LSn+RVGy7e2nQfqbnuYrqQKokWfv0iMzKe7L6ti1x14LMHRX3Kw7FnG/qy+wGqkvhMcLo4g5n57GbryZM1DiUUPzw7omh2R0M1Ikn7G9eHwZM9GyvLDngYjEN4pFc7yMahQb6dInWtmQtzUGH10fbiTbkD4N6WFodki3NjKDciiTqLWWHpvx6MapOy/l9cn2J6YdHaNIbEbaw+Rb1kmQsw2Zo6NviakavjE0zPOu5ItteFfPH7u8EQR15NDlnG7smtj9oEzMwteQvcaDGs5kFgtAUMXphMqUxdn+lcE72iMZ5RLHE+AMnDcHKupa77/PjS4T2AkK+SAnz/rtnnF7a4Coy6cVv/jy90AOlTaTIDK7qMMIjtlj7H5GGsdpq3Il3Zy1Yhr/yLGjEQGp8ZP5nF+ULzre3G1qbG6pD9UpRWB6mhEHqdle9MAgcz6ZnJm3toYVr7ku1CRYcjWvMX0NZl8wt3lFUv7zDKyJz1pbJ3i2NVxEQ9uvd9IznXAGJ4FLchfam700IU3gShx3EsPGOyTZd2wTD0JeJEGkYJnIXjPJi1PJBsw5+I/gN8wJxjy9rG8caSxUOYI2tzuhMeIwmN57JZ4ybvVzeeowJA+BrM5pqwMJdmmqUkgAV02bB8rFi3P1SxEWGsJ63SaRraJ2uAgkkBJgAIWs8wULfuivQOs6Bwj1gEMCHyx8dBn0anJMsh1LYWQ6E6lXUdk++3XM6u5Jr7xML3YQlaJXuJmjw2Tb6Ij7Ky5/+QGdKX6QvSF/MWulPwiHapUFBDLPyHMJTGHhgrMpJbtXYUeRpMalUnmbadIVsZNa8rXR0YDqe3WYtkWsEjJOkZ4djVQXia5xhUVUs3jONKeYUYW6eNnJ369r/MiZt4RxSMdSnouJSx9i40mLnFljwqSIiJZdWC4grcEhHMPTEZI/pA9xarSW95QJCq6SA/pKnCxA0/ZgTE+Tpi8KRR9ml+F1PgGjMskfiYuF1MFLQ9R0wB7xwTxiDb4TX3pkl7Inh2mJ4kHIhIMHQDq9hT5/GE9D45PqptCdO3Ut1fcb6+sdIxedoLEZwnl7/xRbjLO3swdcc8lGUJwCr4yNdXPaaySjjxNrtY8C3baPiuzDLntqyO7rtofWaW/lmRip1PXRm+TelkgXThLjGd7dYIGvEBhXiDrZL4Lb/8m+2xMnhB3GiaWudvbMAy5HW1UVmEKBw9TzPmRi49m5m6tPHOn9SDXYaceeRhftrWl7Zi7ZuYwCIPv7ONlEc8Ze01f2f9q02g/1RdIJT/UfJQeiKdI1vDl65VNc4Ed0yEfkiXQPn2KMstcta5K6fRHpDuWdpjZ5Yb1FRvGxu8Qanlbfqw/VqlxQXEQrFX1Lcj0fZhK5X81Y55u4E5ZQoKBUGC8rvTwE03eYV6cCyna38hItOQFBkXxJnPTae2/s3bj9ogsqW9S7KZwdTvWc8d6WqpNMeJ6v6hs4W631K12B1vPE7YMO+jf57IR07awX4rSDSKG8hFLSziLdLU6c9cNH9nwTcdDaIBLKhPyxsa1U91aya8ca2bCi+7R99nNU97Jb31g9uG5KzpzSdFCPduwIZeZnosmX4/ZYlzTTzCMe1CM+kEeI8eGn+SFaQ3q6A66//e1OtTPJXNc7yi7l8+zLP3uO15+tJXc3OdXE4BLu19qmJDrTECpbQk1ekgkxhSABWHbrARNyMRSWZZMqTTOLskV8oidyVg5t8S5rp9UTDyS8gAQeOjlF4l6DS9jFoSLkYpl5Z4/GrVm3prNYT0RgBB5cDzrCQNvbxMks6aKp6U7tAfGN80mrq4N0DdZQWXaQjBGp121Wxx4RdyYlxQU+dx3YF9vG0yMbSjzgSgQiiCL8bms8ufwK6isrKNdZ3Cwu1sSFLCYrNtlY++sWohXGSPkmhRU5QsVwpnnoSNFSKzomt3ICHEJHFYrBkQlQiKnzqVb82N/LEWod163YqsAQhvvtlwTG5Py+iAfXSTygJb8aRtPRLbuvjfgP/D57LnRIe4QnByJktRXxH+X0m6G9sMGopunpQ/GYtto3RH9R3nvnVv8LBAX27rAxXwL1y5Uh7xIZtLRMT6jx73PrxwHZJenMQzGVDGnyHZ0+sASoApKfKrpNEHL1Fp6PenkJYWTJrgN4gAnulDEJUo/nx4gEpN8MWa+hxoioh5qT09PJfu/SLElsYPklbII0A0eyFOyRbE2CQ6nnU6K0SJZ22I/GJkEiuWRlqUSZ6ail3RzoBixERZlhhunxfXXtQ4onaeumSJqefaXMWLtxAs2npN4WWYPH+I30+NOlT0iihFGdzSdWZzy52J8JPejA28iLJ1jGgqoW9pixxxGVLo8nJPezER3yOuLca6yvbWl8cMeJcBRbCA6WyvatlKD+3vTkgVY6oeJqBaYMBOpGsan2KgrF3Wnmsu1jJA5/NklDFaHSXwwxZ9bmBKfDHSgCNVrkQvTLru3MWtlEGtKF0cQx86+yoN6KiRBrefbeGPzP+3sVHSqvUFoyggyRXdbLUCiTkxWjUMyu8tMkqiH2YivaCewREiU0TBqrrP9tJRwOFCwtzq0W64lhVW4XSTx7um4fLjhh0M9IcxFc1VVgu/t1SZC0YBdlRBXOhFhyeh9pv9+9Sxy3JmMkoTzPBIZprM6y3ZEsP+lfdDxiLheqR8bahpr7igi9FWwS74ezYWtxzs0KzF41chVTXn4lHboBO3ZF0LiAb9uwps9U3y4ikVYL0Wx7n+h1ESxCs4upru3ks81PVAns6IA16IXFOH6k1sZg4mxEcSnlNEHdtvfCI+PZFjTjlZfYc1nE5Lv0xjPoMtOdHiFafpXamlXOc8uvJLKaEApcu2s71XVCVJPmoewsjusbyS64K+ecI0EJJTNYnDLDaYxL5SrgieCmfQZu62JvVW4ZcoPfNWH1xf5y2qucBkjZil3I6v9yOqUg0/kGEQcMH4IXeqDG9Pvqit3d6zh/9CbftBFlQhTB2Yz9cl22EH43czu6w5y7xxHhy+5WR/TJ6jhTE64PN7fUEdY8Dj1SicVJwlDGehSoEfarxAg38LOslElQSTa88ZW6YJOsKSPJRikZibmyGOwxEi5Fl6J2TytJRtOISJl5nYydpEdJLPYKvztM2xVw7JkYdYrKDl3JF6QdHFoDRyxBB5UoRD0LO0PkQfuB3IJgea9epF63k/jkwyKrazpx/BLoIZSmfQ0BR62rtBMka4DARbfZJ4zXwMzO2u6hUZmXSayTiUU4FSp3EWtVDmBZwHAyLLuZhayjdoukQAaOkpKIiwx2CXiSo2uERQQkLhYUJxFH3CghYQ3GJG6YThO1p3+R+5QabywLc4Pr0tQ4hMkX2wJiGPMXh/TiQu6+48I3GVvRtz+SiRFFP33g5MyuDtfXNoVUhAYnqrbOkV5GVkVyIMuvq/bshTXLytdnwVTPMw4r6laJ/tQNJweTcQ7uXBEtJIp6jn7bAWhAnXFx5yCdMz28iZD69mV9GtCRd2ClQhoEEpinz7X4PJR84bgdZUYjvYljU/FVE0Y4b4OXy1pQyTWYSHoHndu4DEwCcHHjJp7jpDEdaBEjsUVY6lhx15V4nwlHNFBOf3os+Zut3Q3cJAwvao6gEMeZ5wRKS4IBBClPvRAkY4Ype9GXuJhNjk0GCI6/CCD3QHcXcr0et0OGnz6niQYqKgKIk9s9B4tDJvBO2S0XWf65uvqfvv7mt7+u/uK3v/7m899VV/93L386nHDvhOvdQHKc7vgs0ntyRCuUAo4DgM/jPkccTE0qNCgrFm/PMj8a+F3+dJeiP00fBIjKps7WaACitUiIsDllz8xJ19YmMaKT/BKYO38+Cl4rI35cAEfQzjfp9XP4KnZtw0XFIS7WcUd+CdpkBNaptJ3sbKvKHOxPJ05XEmeDWNTMtHV2iqAAdtkzEq7wRCRcMbW/Ki6fEDNGUFQHPr6cPt+11UiIOYsWtIdWd1RtrcRzDI9Zp5wuhaGIO1lOQ2BP7avkrSvPEvGe9NSAvCVH2epeBhUcWgNcWleRIpTzr1jnrekxJ7Ztrh9XjBuv0RtPWQ+xcLcxIs988clPqh+HG+r+zSk+xX2KkVAcVMVavm8ftqfPBhOxKYJYiUkDbqjNv+HffOnM2PxyjwS8eZWTBOjjQTKZ609dDNq7ewrdNSrQ1ZnqhyuZyv25NWptdlvRBSkl6XqGJs7W3XiY5Okb8esWF3z2uOMk3SQc98OLMDnwLHUwLR0ifHlhVH53cUZHD+J1kpATL45Nwr9K6l8MMB0hleS828veywcHXr7EMJbHSZYi5psciLr4MztIe40kk0hX1cZu2C851QRMlsDlk7i1hhyKCA1QhlxAB1adyTPSBxKnE+npdgk+YTaIjEpWWyeJKFDgDpgxnoIN2TudsL+cn5FEpqoYpKbPiySHAHEY6/lA+t1pkawGF5Bb0eRGt3X6jAisL8GPS1P++MXvfvN//eZzk6iEQ80tRFiUtjTDF/pvknPLgv+Spoo+4ERMdjCykZo5eeY4m34mdRqCGYSFOxHcos+oZjHR7wkt7QGiGqnuXRwx6p+VSxZaqOnssv1SMTgZK/myg8PCFU5xvHp6/RBFuE3aAHcLkj1XJ9RCZpdZSu1XYb5cYdyz2PCLAjG3VBRuVzbGBcrikYwfOeGlK7gKfotS7YwP72J2DxXHY669MZJ+3qavUlGRbSKhb1KLbxPxeOJsTILn5CYb9T7iE39qHaX/sJnn7RCbzmZSre0Cl0Rsl8RYwsHku1HCFBdMfzltcxLI+Dcwom+fu+1EUqrvkVyBNN4NKnGEfqjhlQpFye7dIbCC9fL5VjlKlN8ki6ouccpOT7TETkRP4MuLIjBgnHAPeNHNBdkY/2l3EsdTqQXOm7iPOq0o3dAat/d6PNdydfLBFQ4Ytk5D+BU7NUR1ouPtdvu71FabDJWPK94CJh/OYR0j9jyLWbSzAMKrTY7qNShV5RsNSLIa2urAtwHrbDG5uIoYDl6WOvDjy8CkOWjeBEZ3ssRIkvFOL6Oa5KWVXG3UA7GE8Ti8ZFsH4FfGZ1vzj/X2JaLP5trH7jZFvE96C2P3axvvhVFS9N9CWTYfYijxouE5e/kUYfGzr62TCxWKqu7lnHz8l+0/xPYyDwEGpmEuQYoFaie9xmY0BOAdgrA9eY7UZV2vEiRwKBUpk52o9LVjM5wmBr2pCrIOL5EGOMc9S1b0bXrsQhcd1Ls8cmqH6G5UNBDkEnm2gsjD5SGZkeZRlxzsoN1MHO9zPj1ARKaL6ySp5kZQWzjEoWTYCRqQipQ4jrkrtkcvrJ4FxGJKERhnvkhbPbOmgP5mEMEdPTtW99CfWmegUk2PWQv0edaeHBaLheZ06u1WRAdvRN+7iDsBAw9Cj2pa6hobqu83PmoOZ0EF9DymREooGr0Ep5ephT6+witn4n+99EpUKDPkyqmXQASdzwo0lNaKmys62gt9sFZ3XSRi8NqSmE4hA44wAObUOZTs7pNZeblTHdECeWcIqpuLZhJjjAtRhUPGhcW7hx52hAm+8l9WrpVQl6XCi1HAA0Wy4hOS5kHJFOsnsvmEsXD40fQkqV+NEYi5bSCDaiL2NvB/xksk/cK1soBMBneBWwMkTZJiZU9OweVjcMvu2hfKRKTmz619AiFYejdnQT16afJRI2Z3bObax+5GRTL3LqID2cCGxofhplBOXJBNVaeV+tvos7qJ/bATcrmqH33j/ciCFnrSvxGQkBzraJ9kOJionI4FIU7xfWkmtR3F1sH89coacFM1ujIlsGGFkABF5hKnh0Xp4xWIVf2oekH0xNAbeACrr93qX4Q5sOtYhEERslSidS+zGOJAZtYEP4CKO50qJblMO0oK6Jk7Z0/WO25NLq+lp85tdrlVsh6PaR0T+RhD5MNgv9U1aU9sWYMvULBcJMH+TUJZDBRdhOPSeFxSIVkxzxs3cxMiAmbvu+rM+W7sM3P96sd19fXZyL9+EpzYqB5UMl7p4GOvZL4b7yUBlGlBRieBZP+6tXkoOdUQ9RlbxR6zz1URoX1ydS5xNmB3vbxeAWuPvX2cOGkXHipHMhsNcGmE1b2rCABJ+ptdYsPx3MP4HEiFdBoKmTq71vOD4hSvBAL4/251iE+F5EvyDE77SipgY6TcscnM8NLmoYBLBQTSIywu5gkyez3p8TWINnIauzqs2LiyeUs/2pgKVQa2UgcDKjjOFAL0DYro2xOR3wSyxo4334fzTbWWsNM82vDahExmHR05sRg/SPZHTjtRfNVOl5m1xSW0V8k3U+OEiHyWd7vhMUnfAakuOaHE5WnXxF8aLwy8zna09XMsnqDUh5wUPetTanPbGowK6iend5k4tqnAYi7yKm46YADspmE/b7d7lr1NhkQnVxjIiCBpQ9+8YL+XZfHbdkU7SU6MCLVYLD2+ae8vc5GtAaLbgWBJZXFxwJ4ifXnOGommUO60PxHbTEkCECJQMDgNS7Cw1feShHwCADDejCfRtyWiQy/iws7c5br6x+Gm6vuhpjsq9Ne3zSOHsBctX6gMLyWmefAqYb5YSxOkszdRtJKTcbbLv3b4uGMjSs63WUscM0Nw6FlIvvVipTQ7jxs+qKR4xzokL4lulDhZoR322X9kkNTFaHKtlyiuWKRYvJ+LJRdaMyV/17BHFHRwyFjIyxP6BcaaaA/88EV6n9hF1qz5JUlKJGHcdncrEmevXyA3jGMwIg0P77KRTGYF+ZBJntyYIFSxvUvSLBNJIMXRyPHkbI1PsJcfTeWtPtTcXF3XXB9qqM2yz3A3fQNpVBWk5nTaKvK7pILJd7D4/Ti1psGNbgakAJkkPM//pKT4F0ah7SIpnl7AZoLed6CKmglG23Qx7OBYu1NcIn48Ty+7Oe6RTfMC9F2MIMhaTo3Pz6yNFet82GcGxCAZ5h3cLJzERdghMTu9vK1sx4QzTuIZlYGFeD87z9CJNIkBPDPbBlBcmOk+7qXnX5L6ReCFcZOFQOUmJ8Hi4yB59BSFclunSIFTFeqnBtx1J07mrfNxONaOrwmYpA67ZqwaSrfOE7VKt0cJJXVXX+r52sfSKuICj3S/3emIPFUlAHVkud/YVPdvJOO3NDrRfT4ZP8OKocLK3lO6NwPL/n1u/BRJxKi/1MWMda5yWMldpmeWAfojKKafjhdsFKMn9KPL3jUJXrZfBO3E2UWq51mmjRibM3OqUxA9wx1MYmzCcTMVyWn0Rn7dfqnhWKx49kwrTDtvt0TjE+XS0/vGZlzwSXoUa/uFpAKxumKEimrx4/PW9pluFiKZX7oVOMF2PDgkViKxmkH6Y4sOzFgHWtVGZ9si7sCRTLhH9C8GWtypD9V83/wk1FDtpvbw24CGSHdNn7SrxE28Y6owcpkUeL8SNSpM1OjfDVjRLkjzO29IcE4d9NE+kFLjDsVXflEYBQa7kD1M5NyOPTOrhGv35fsBJbfDe/agLznVaSTT7zohsZFGo0dKbogPCddneW8ihZzcuqFHrqPdRB9yRw08OZF0D6SFjIuEj9j/jZVEfCkZW7Fn50R5g9omK+zck8hAqzuKe0Xm74njbnuhPdey7Wcvki8OxR5E0CYmocdF63sR0d/UvtCwXSfGLv9LuL7+qZYAy3f0mfZJ3gMvKVYw6OSHuGp/K8yyi29XA7pFWqoyIULm5JwNPU7iotR4PN3ZiUoVRukMsf2zdY9J8ukYTt7QhKm+e324xFuS7biZdqxNpGvXNDjllXL+wj7vEuO9TAoEO76AkDE6rk7uG+Ukx9mMSDXTFwSnXTB4+GLzxSPnKJOw1F2k9kUZu6kXEvYl58VwKDBBHZGfZCqmHPeo4Xv60/SorqE5265pIwJC8AtEfKdmny3Pop35o1rLzbPZ1wObDPrmg4FiX+DjjOoSBoUoy/7FwP8Z50Jvk1MqAop9KuyLVrtrInMnz9hmoJUwdy8EgUrsLqAcVa6zGxN+RVTVES6L28+UA6Znt9McgJR5z3UqEPelgSF71nU6alN3j3R8Obup5miJxGcza4rLR1FpQdKFSEBg5jgIdGAouxo+tSe4gLkzXDyDroAFhY2Ws3mw9MG6g30/stan2GnwmB0insFwyIA2cog4Ox1R69U23HNMERblIlFdw10nu6NethchP8c9JLMle3dIzz9YQslY9vWT7FhgpexWh7t1lCHVb49LlJZAfYebGhrFgZu78rwrgVIVpS5KDQ0FpAWI4dsJe/a51TMtJX7Zx/JgCX6DUk9WKgbIr5jQShxxQa1TqYU+DnpasLtd+SB18BZRvJx9C6oDyq7vEP2nVYAolf58ZG32JYdXlSS5PwvD0toM8FEGW94TZ03YJstVq4NpKfWLDkltWB6yznutzQlelmE6ZlDBxs6tQHW403QnKXoDymEhYwHgNgwKlb2ko8/a9mzL4u42f6JEixcriHM9WkMkJe3EYA8uHYmvt58nO6AQcd5TZHyAlwMR/5Fl2JA5Fz2na6Gdm7Y62lOb55kg9nIWrbYl4p2qNFP7O1x+c3oi4bY+b0xBiEgmyqifvC/ucBGBD+01CshqSTqAnKHm+9U1dS2h2nB9FsyUgpeI+3vWjY2aYz0AUJmh9XE2tG4VwF+s6a+XYKZYHStcBXaY7RPR5zQAQI2yRl3W6BYgI9F2HctI3rHZKwWoSUCn3pDEiZ1vaXiQxmcbcGCm9e91p1fkcpQnrvJrtL9ji5mb04LL7sy7dkqc9tE4ESBgWIWDhG/l6gJBKNvnQJeed5gg6UZrQMWgwla4scSnBfcRBvRskkQYWganV7pQbUt1tHWXQLpPqq1PFlJEMrDVfiQltkEuO2fTMzPYRc7xwsWgOBkWYQCN0rZtH+y7aWGQBm32goYmOi0pGGX5svDk2WbieMqTqnqRo1uoqiRf3Owmqgf6yxfkWPDOM5UG/nWbFY8lN4ZU/uhVnDCg9PFxej0O38jeHYQ5PX9nvxhIdQ2nW5/pbNlbKXHj01biMNZSZzIO9xhZqEgdHoZnYFtEx7WIjiYRfdO52Zs1F/iRzO2PJM4m8dPYRWph3H8CiMUTwjY9zXICIObNP7OPFzhfUReXV9zi4qOM+CWSvu1G6dWIbxrmBjYDdMSRB212ni+SeUPeTrJ4dg4KkNpHIVKOspidTJN2S+O6yA0DKFtzXEm8Y5nvMrtwYHb3rIFjeh926e7VRAzEuDSoEJYgjAKUXdKLPdSBxXEBDtYTdFRFNlpa8GQ8tbnNV3qkJB6mLibSE3vW6qjdPSEVsIA+p0P22L61uUj6DUIqioKcm/k6/ANJIzobBjou4f6KcyainqFLcxfXIJPPTiKLCM+JNCf29ePMwAx/8Hwu+Ir8LPEF/Bjfgnz4fA0Xe6dj8JodGOSFTacWMAhBl5A1PXFAiwD52ABqEhhTm0up3oF0xzDM/rpYqG10xN3miL4XEX0jIvouZOX3zQ9RWD0bVaW5n77CyQYB7RJLpLWxyNU0uzXb0PX3QCufzh99ERAZmsuMH6Q6EZuVXhS8wYXMK5L2paq4FKhjhDOpjdBfsxJXqv+tpEMB5jjzR1SVxsFLy3xlZvVOmZvzxowPBEvvS7xsCndrOy4lRbFXNObCejxZBD8+XyLYWBuD7o9IjLWxCO+9aL+LRUdr1qteBUoGgEwRrqNdg1DdWeOE6L21IAFhnFKw3erspv6kshppGc4c21Ot7fCwIpFJlIixIWvoLLWKQMBUdIsWBJNJ24U9NZSIvU2cYAgEUbR2+4mattkRfasj7naoT/QzqbcGKt1rCj2tfvC0Jlxf9+hBTv5sv9rCSlW1LxESy94DdXx5Bfvesl/Asw3qVbAnPTVIeqOqqwdjcs84lr/6GqkOolupaDdsb1ICrxOxf1zPz01Aknw3z86QmJ08V/yw2MATfh/dccUv2VwZwx57zRRrTmZElAJCnkyCy215SdpRdTb9egKBPSOHGFsSlU+/wb7wDQFRL1Ws+HjdevnCbh1DzUB66sxMZizX/7ALT18ge+7pEvqcOid8SHa8s7oOrZO9RPzIma/ButyNiLifjO1svNNcV1sXaqi+F2rJpgiocB9SycZVdI0jbrWlVmCJd7y9JG9kafmVe8yxba7vx5+mRzhBBFNhfTBJtSemQU/ekZLqkEx6FvAMIf8s4UMWWIkn4kt/bu212vdIBfA8Q+IkXUHGYoXAWNDSKr1KDJiLbxm2IZ6PtBI5ndTG9Js+dDDTKhKtT4r/+egGPN47jqzovpCPisoSObvp0anks5Pk9D4dfVfN5LLwclegjyZu6pBZjqLWHvMhD9R97oz1VaEBSda9xBDeiPwOU2J0WyZIWAL56DSWHt9Ktz63OmPWdke6bQMJBHhnJJe96yiWueMRfb8jantIQ23fi+iNDby6E2oO1bdoRcd9VMK1oZHSMrcjISjArGcbkJrmLlgbER9V91LiSswyBXlJWUQirf16x0vOS4O9GqcDhqQ5813pthFmQ/0vZCWSOA8nlWSWyUOEsdBc+lzrIjWkTuR1mNOX9t3wKjwSo8R15AUsLTeyF2GqziASAaN+ZJlRfle1CJ3BVflCwu2ZORQemD/WQhxQ04f5i6zPUbuMVeJSgvRAzi/i1kUHDyUUiMdI2NV3D7xDifpKRBbhmK2aW3bXSxT2Jqzki7PkWitHGDqkJttuRny/RvS9NXAFgcOoSqcXSjfRRVmFJtcIE62ZOZBwkp/eHMNsMr/gZTctlnTpV9oijBzgf5rg1AGlJUHd81vGQ25ABKFsw2pE8J4dEqozqCuBf+YCcoAbyQsCz7cj0DFEaDmOi9zCJ8yrekeLYbzxMpGUcQiNKtzH6oMXmFyuJcPSx3ZlGLiSxY8qOPsOR+QVpUc3PDHGm5YfqQy7G5co0IxhEnWD6PYo0k9KdQZcOaxfuHgieiLbNpmM9S+mJ9chq2wd2xvL4FMLfTCAdw1aPXN0dOz+CX0F1vEKyEx0D9r19H56BBYvpG47bCfRPkO7VlTKhxERHR8i+hMD0x6E7j0IVXPe20ySxLvBvtZHLo/jmovTpkmh4mpKZNZJIzmmN+D2l+qaQ+w+qtW8SV0MMvnRhpZCglyOq4t+Rz6ZtrfpndMiMaYIzFJTfVIgTYiS1rXccglRkgo2uhuE3qGyRhHxebNG1Ca9N+7ap7RBuhCPe9qqbxiql+wOO0YJrvEx1pHaX3Xl3pOL9MSoyJXp8zmk5BFE7xAban96pCM93G0CGBehiZOJFG338w1herIgwjR7cQNeF4vPkTt9BsE99FSApKAlHuHx2dTFCSie0OOBqF7mRodxRB87ooPP5GGIMydO9m+hUFM2PZzv65Qli50zlOb0rNvJ6ecoT9eFNJVfjTkZt2Ib0K1T3bsqfyg76oH/x3tYTTqJo5IH+wDCNHT6BlS7fVliuNh8AnOUcqFpO4IyuUXcf8T1bpHEGMcryVd7Mn3kvI8jOwS8Z/v77LkZNsDzaJrQYQ1Mp1s7rJUT+s+oLc9xvPq8CE08nsIp2JwyKG1CMSS7IiQ4ccJhSiaTZSy68LviRNPjm8og2RlLxd6KtRNavQCJFnF0xDj1BkILsbvz8dQBjNrWcRshkQyLFOGbs2jmLFTAQEJaMj6WuuhMxHat1UElCbFMiYGQfqpDZpc62kIm3LFF2hOtbpkfLSI+pIiImUo2peinD767+cHjUFPgq89/X/3Fr//HF98GqgK3P7idV1eDEtgNTxHtmceZt6prGx+QkB4sLsxj747vCm8bD/Jqm0L3SM2vqa+7ezevsCxnO07M85B+yCss9xr5x2Thzf1aqvdmPvKNe71Ma2k+cr42hDH29eLMhvIkrylc69RGLc/dquU+ZwMlCQJVGkuNpWhr9LUz4KI3Ex8phpRvcnqrUMPjuvq8whvGaOYI7qrrWp76IGc80ZcZzN2KZ1TXBFCXFJuL1GfszMwAmNniSaipBkbFG8Zmymv6MNeNUbQHefcb65/SxtMiS0oy8Eu1CT1qCtfjZvFGrhZP7teRpNfSiKylFcZYXv95NfWNj2pVBc6gjlNaG3eoXA04v5jAUWtiDuSVyyvLNReabHVzbU01bRi1yj6U04YXR4u/vBX7WOQVfnZ5KwbaXU7VWFJyeVOFgtL4fbq904iI0YrLWyoNztjrLL14G1FSmqWl6iUv9OAOHZInnK22JHhJQ29LghVZmhlr1RuXZ2ms9sPApxK9V3fuBrYUZ22hY655SrR38x7UNTU1NlXXh74P+86//v77NmsMfQ8PrQY/fhqv5z0O00lv8ZE3swmqHN5vbPzeRyPMRt5oPhLnQlnrx5i097MiO06hGWNKzjx9bczB3EY194liNDb7Zuw9Vpbt2nBzGFS0Qm/lrSSvqfHOo3r/jmnP3WGMDtRbLtksy/aw5Uldfd29+y3VD0NAXXMdTqOacEMLIRHiquoafITRbZN1qc7Y/nE+MzfHfJhXG2r63r3eN0bL2vIu7gVarmgp8nANKelIo24KDsZ4Zp8G0Mx2Zo9GQ/MRMWBCzurHykm9zMfp9WcSaYrcLGHfbuoPCOiNLaQPNn0PNCo1t0N7kkfQD9Xi5F/37aveSO2gzpxve2/6N788eytVCq5aUuCZ2+vrwUMVA2b+VigqrE71pe0uHdkZKWdv2u/cU/WTMBzKgjp5137POLKmoKU1JF7b1FjzfXV9HWQGg7SbjzK6NHiGr62wIFgnfX36OzFb6lxNf+ADXnlFrnZ36TTcb64JAZ1Lg5eNe4eofvW9xqZ7YR+f0h+ges+dRzXftxDxbPBBO6NHs60hn5uP8rh+I0m6DEVDXsrs1CDffsFUK81sFpQF9sMCowb3HujlTm/4Gqmf9YqdPKC0yTaeFPQt9fUjv/pqJPsbaYzOmGCZr50xnip8WVrmn5T8bhZ79MPAfWCWOiwpu2RAt+5ema+V+0CH3OWNFEgryi7bGrN2nL+tvkNmy/KyyxZr1CTzz9J4qIOz/DLIuKWxrvtb6XvhNtLRyCvGpNcLQhMpO4GetAd6/YryjEbqgV4+p6RUa6XGU4+Msi7BjM70Vk4lk5Kg2RsKySttkj83h8Db+LPAwPccRvdLG7TcByrisJU7jbIMcz9U3yhTztWPVLf3Orlt9s7flFwe9A0kP2vjOJ18YIiJOt0y6ZtBpYx2pkVDe2DQak1NYVXYe+In/fqwujJgKD3FORqxwE/YThrQHYgxmhr1we2Mp6bIbqhcnqpC4L0jkZz3/CMb6gWn7nXEp5JyfVzjkW/Q8mzyOOjmAxpSydWGjud7ZnYezGlxqGmsr30owNPX6f3sLfl6MHuDB3XNLaqLClOBcn53jCAGH9Ue6wAz2mg6xJ26ppr7dKiaHhjQhmqoPXGExWAOTcW9DZOaLoYo43vmCWcm9PzNnN0xRVijdIxeKASI7OSZY5k9o6GX6ReSzKVttZIBZZn9OkOaRSnA/f0N3Ye+CZRlTkAb0tcY0pm/Y++pP7dsWcUV0/DyiZZmLk3vyWx8I3PK3sNs+SUryq5aY0Z2wfLiq1aa8coNY5QPMlSwh4+aiOtU41B41EI/Ctka5NU2hUMPHLNO+VWtTVXOEH59Wh7Lws6FsUGL/Grr/VDTw6eOAdqYsPHEVbRNRUPp5k2NLTzifaJf/gF9z/wTMJURX1tDU75emlMNZTDVhomPuMAp9lEq83GWhOwG+TSU4Xv1jU+q79YjCDAbI7idtYE5w5KKLFBrrq97gAsF4sANPh3KfORXSYOZljWnRkRG01I/R3Vberp7MGcbUzsszd1QV+bKghk3Db4yB6bd3YBl1ubmkQ4GfUcxczONDTSAn6WtuVOmZOHmkdTTCAKojuSs/aynnLterjdxf9bzhmFarmidJQg9M9kUogfdXnO+YUQ442r1yleMUDftDTUvYw4ZSZAQDq2LOtna+5LlvM8rRkYV/YWckzJyc7zPEGZqh8w3jA6veEPNSgdMlt3I2EBjldlijjP2L8syjJg3bQg1J2N3L3/jdpbHWUNeM6blm/ZVL+Ey1e/Kn82BtsTYlOyvmI4I7/OG5uiSOSffDLJ6iGcO4m+RGavDI139jj/4LGgiWeaCM0cqyRgpyxsaDEyUyegux7SKM8Hse8fnPRvMtjO+Vy7dGf8csrhSZk7LfJ59XsV+CPtaZPfDy1yPNvtLXuE16W4N33zx+W+/Er+GH5GhVkv5m1dIelplXtO9O6H8ICkonxXD7lh8rQS1/u7UVub9t7t3K0JIFfSwpbkyj+S3kmDgRgWJP4GKYGGwJFB+vTB4PVBaURi8EaA36TMxuGBxHjx5GsziBvpYJaSNkJAcJDGq+Fqw2BmsJlwRhDTIg1GfwQCJb8GyAHG76+WB62WFpTcCxNbKaA6FpeXOIHqWYn0QGqCkgtekj3EjHC6ucMb4rLDseuB6SWFZCXovDwYIBjeCAVon/VtBPzhj6GmTTaCVFZZ8VgYlwYQaDRJUg5SVAi6AF/VJK/ksUFFaWF4auHGjsPx6gLSistJAWXlh6fVA2fXC69edIfVsywbsSDwLFpexB0AxKvGpMUMV4fLQdTUmQYxWRjoU/i0n1StQWlJY/hmvssQdwUzg7EeGEvpfmQm8u3fv3CitddYFAAVulGMVhBM3PguUBwsrggFa7w0XA8wc0N4ApLOVkKYJ+BWjIJAaoLy8tsTDgFICR4CgK//eKAHgbtD0gd13HzUw0w+QBPVV6OE/1DXU/j7Ucj+fBLkHv6ktbGn8TW3Bjx/U3c3/UH6JRD7Eb5GIfK2qquImTeGWR00NgYZH9fVyYkK1/1L14083P3Adgq6RgvBFqIZ6ViPmh1XH1PR2+Hbxd98VuJ+qbn9303tU4j4qkUcfuA2vPXzUfD//x5bGSjwsfEJ/gt8VPqA/17/7qeCm+5berjiz3Qf4H6ZdSzoIzbvwYVP4Mf4+rmvGMvDzbVnxd1XF0vRfq5xfbn7whFShcP6/XqsPN9xruU/r+tdrzY1NLd5aQ4V3Cn5UQMrn3kLfRSIl4c8KPpWvd9TXm85MHlVRH/fr7rbkFwAUNJHbj74rqGlsaKlreBS+Kd+rSm4ChI+cbbhDiur38n5DcxVW/4j6BcQI+vn4uY6mX/d3Dc1qqjfrPvmEposnj6samm/XfXetpbGwobZKZoW3iws+kQdPeCz+/fF3NCKMtnfrGsKEDA21f6d+L/jRadBQexNQxMdHN/9VNuAxre8D/L/TEWZt9JWJSQ8JHWnTC2seNfEibwqw6WvBj3h27VGDwAm/3EQrHpY+fEeDSXfcsBL/FJIU19Rc6Q1OOPqTS+N/+/n//uKb6t9//s0Xv/tD1Y8fuCbgSr/CpizTWX8HL8n6QNmKK03PKMdAXGn4dji24krNn8WxQlfq15UfeFcHlT5DsX4PVKm5PjiXSJWas4N2VZKtG74ZyfaABdasD2CLrjRM0trFSaXP7qxdGWV7pG56so2j39PkBIBcv2TrWV2hmBP9wLlCqTQ0VPfSpNI0ebhXG/pmeTch/l/l5iMDQ9zblkqf0eoDzR5Z6ZglXLujvrGaca8y465T184rTdVeN6xlzMswA/rnppn9Ko2r3QwLoH9vMq13Olp/8JMneH37xefVv/r682//8Plvq37UsL3ERPASD69LNAwsMdCuxNj0Et8oX//DP3z75dfffCHDOMehRDsBJRrSlxioWZKJjSUZCOgf8NdffPF7GSxX92aH2usMkerff/3NH76lHjTQ0osaTJwTTh89DEff2kmgr96VkDOH/woYf/2rLz7/XfWX//jLzClnjJlz4d/+z/9d/Ztvf/sF+nDpc4lLkUs8Goy3fPLNr8Mt4ZqW3zbW5Nc31nzb0lRYH3oabvqfigU2V9FPdQ331MNIJC+v4Br98kB48IfNmdyJVPza5irM63df/xpSTl19S7jJY/wNtS7f/1DGAre8Vk88T766DP8OnYUqdFyIT9/WEHGBqGEybh4uk3cTw+YnxKYLm2vwGk2Xhvn+ScGPeP6gqvnag1ALSV/yI1bz4KOPHpAsVEDt8Vd1+nFJ8Sf5aoJSyPJWcWUQbJvH+X2oqaWZWPu1hmvND+vrWvLzfj7KK/Bm+ZDGfvh30syZ5kNMk99+WCVPbj/8TgNrw0PV8u+rgh991HyNEC38w9f4veDDqqpPS9TLNOxDd5LBT8r41ea/b67BChqab/7EUkVzzd+74Cv40YNkc81NAXAtSyBqS/AT+H9WLPlD06OwhynvgSIf6DjyY0NjbbiS95MIKSi3Y6PkfVdVQhVekxr6ZV1LlR9HmwvdMAvpXdpFIkV6FEdEgqEiV2Uy+S/NA/HXx/nnDuD2Bf1eFcx5WYxexB9jlTuE5uqYh6JruD7Nby4gXNA32dkVnQo01Ho04AeXBPxwrQ4qU4ZZhYiAgyVuXI1CE+e7K6c+DjfkwBXHfi24Iu2AK1pyrYhetSWSWW4lYiTgN1Kv66nSI1kSNBtZey/J7GokAjUTeUa8nH+XJoTTc41F9BxSuXbIgcX775DfiKvtkHtNoHbI+e7uEDGgHDsEpw/ZHWnz0UfqA41KtM5zFsG2rces2TfeinxLkvdy0BaM400nHMo1nbCDLNIG0+EPCgi6I5cAT5eSbrttSUvMeM/xTcqYNzfMNe+wBkYSiHPMW9yFZObSyiC68lOOIeRdRXdr7+UYwbm4kjG4mTEE/5JjBOddNQbofI5RmAXQEHrPqvkVTCMHy/qHxqbfomFW6aalvuoS9sYLlfaKQgnfUeeipf4az0h/dot+dLmc732XFmV533l22ftSakcsRNnGNiUx9eW9j3d+1uloV4BabTqYZEhm43F+0qeDA+u0MWYjbbCyjz6iD7woV97TAIIWvmXz/vJb8rrfKHFbPcGhcw/W+6/7su78y/QmhVOpzUlbksJgJRp9BQmz6n0mU+9169PwbmOm32VZOP8OO5c7Y5acQbt4XAeu8u2mJ+M5S/IdmP8RbvlV6GFzfnOLmj4p9mFHuKNfSRJtuZZcjdrjAwUs5RWGamr8z9PL29ZImzxXp53E48+bmkJPr9U181+nqTU7mH4zVHDL/Vh5+7vChy0NOZpLdn9uLh/RnJSapznapyfmrIFebi8f0Z4U/8e5+o93JOL90j9/rLyt7jpIs8/1znHU6llLHbxIxFblTe0HjHcndO/bqvzs85saQJBr9zrgdcv3A71bcO1fGusa8vMCDiBDNS3QFZ5WAUbXahobakIt+QwAWVZBhqqlIdhHH6mN+sERznFYScIjhPuwCNOeWYN0KJUUIunOaOJ0KXE6ZLXHFcN13/cssjSjrxofNRB0aJP/Xx+9rvnXTfd+db+uvraqKH0+iTRbG4Mks/fgSyymXgQSuy+AwtNL34br7/I7ehueSWyKfo2kX7/CHxJzUwt9/ENm95HUzDJ+J/E4c6T7IWeoKmPQSMTZxGvNjQ/C2WBVlJyZw5BSzpLL+2AC8SH+Q6Ii/nDx0Uh6+ij5rD9idWzTp4iqNs617DOAhsVlW0SOBecGOq3sH+qf8q5XudufezGq42TvZvrkbSR5cZpefxeB2Ep/UK3zZDty9XqzrkbbnMkOrnEz8ya5F6eO06+il87/n+i3b0DaiqyRLntrlAuyvuY/9vaQAwvJQo650qwzd5hkYIJD1Ycf5nt7HYlo0OEvzlAFLiH5tgrUxH+0qem3LaGmb0lCpFlpBTTVwHjxE2r+CeiJ9s79uodV2ruEXs2X7QZyYw9N3P7L6VTldxFraE1yVVhd6+onyZIesS7e8p+xDvyRwp4Ru2sCmaYvA+yXjU3N4ffAig+L3nuvvqL1hmpr69+n26I/tw7m36rEpfDWaURqChf8uXXo9j9H/nI289N3H186WF3zV8TAi1DbY+cU+pS18jIiSaAjpFNbr9/pSPA+B9nsSs8qnW0WpN8gyxvSX59ag8coZ3K2HpGfkBgtuqW+4JOqBM4tlbonGbEjellu5+3l2eTKgBoTCMSYRLzbXfmvwg2y8nVjkYWCwbWfN3xfVSS3xjiQI89TL6bSI+cObnJHSmDHe5X4p9CjzpXex0LvsFR6Hwu1Y1OpfS7UTlCl9rlQDl+l/ClUB6FS/S3UDkSl9rnQwdBK50OhjmCV+pdCxoZK/reQ4VPJ/2oQqfQ+ZtM+/tAUehyu/03D3Ubi9yQGNIe/pI6+DYe+bvr2+6eFLfdaflNb+Kg5/E2YJEclb9VUZQhiskNPWu5X5fsELXv8MD2+L4KWsjwW/d/NH9/++ehPrYvf0aeigttBUkPz7Ml9VxQjMZHY7sYy13N78Ki+pQo+Ny2he818iQx7mjtHQ7f48YNAAEI8pu2YazyvEaLHNddkNwp+lEEysuPYxwuSvCbvJg9cfK287CZGlnvQvMwcMaBONE9YWgME1eYwZlBzzcMbb6zB7oCwEbtvi8h1oChgd0/QB+J3yaVTd8RgsT6i2AoTZ/3J9ZjdP090P9tYHj3nry5Fd8d+cxagV5EtjoVYGptYB41NvWL6ztjXg5ljqyb+Ub3zYowiXBurcqas919qQFOapA57rP2XVnvUHhrNMgohtAbC/oBQADrlyHr/8jy9vu32XmZCjh8m1y9y7A+fLq/rgU5kAkycTBAPAYkRQHl9s+GaX3QPIL1MDz+mpxXGyELci4S4C//4NFj8C0zCmYU77OiyykVunQ8D54967cNuNSqhvdFtZ1/i+CXn45y3NifSbSPp9Qvqnhf3k7M282y4+jzOhtDRP4Ybfhu6V1X0z8SG/E6UEZ9LYyTT0zDid2Is+O+KxvK5UzpV4G8+BtfNzeSqxum3E8glPr3/X3wMTDSVJPZZj4EDTWcEFCfX7bYybaTr6Tpxe68wehcDriSoSs5tpFtHVXNvJHf6U68DvgqzgJ6URxN6mRVx9GLYybOhy/BFmejcEcf2OJHhzDZScJ3N0BAYcWrcPp5XJyvriGJ7T7dOEZKiyJl/35zBXVKtmyzV6Dj8xNlu0SxWZwLKXHw2Yx8f0xREaJBKF3lIVrV0EbC24qjNcbxgd73URRLVSibq9ArKXllyrcQkSLFRSXUvAkoyPkKnzZjw34TSxRXGcWagWNFOlImHeX43C4D+SrQWTSkXWpeUGrzsaA0p1D20zkbbP/rIww9l6c7L+A3m6PfnAcHg5Tzg5yPJ+0jQSE7GrxcXF2NDDjYBrN1pY6Ym7mrzYDhBzrolVeE636DYGdfbFvUhr5LPanq6kyi+6BCKkzto4nRAEy6t9HNGTqF3IlW1rPbT5FqvMS9PZNIYl0uyk28nSXkhwm1HF2l0j+KZuBifSO2fUBM0HBhMt84Fr1VYrdGMrforGGSpcUhT0W6rf04aIgl961wm6v11TLI0+J/EJJ1elOyaDeP8v3lSoDueKbplqAaflpTxcKZE+aFLBXON8NFHRfbUfnp6LcJ/3kTs3Un6BEsH/VHMkKThAmcqJebW0qNP8uy2Q6vnNSnu9vboJ9fVRFifrPoK3nEPQj/kIwSCvzTR6a/NZ/n8Y+4yWFAU9PSZB3wBQf8oL7n7LCxX4p9CGqyS/udqI0oCzqYN/CpUX/NN46OWMJSB5nD979Bj/dMmvwYgNw9+m6rd3cr2se0C83L96iuMwstUit81PvmbtQp3nQ++/yWN+X1+S10LqU9N4VBzY0Ph3caaR82/bCFBRinFP9Y8avqd6wXQBIh8E26Wb3fwfri2soWWIF/+gL4qpUf+4RvuttLfe6X7CZ6dhYQj3ONPN7V9aPhdiNT0ulpxnfghp02+wdXfG+SCQKzqjiHz1g/XSBWsFcz+UO1kwdWL8+b0wQdFHwdKrgV+jwuTwC9DTU11pGkGvn3UdJcYT+DvPv37wG/kNAR4c2paAr9rDPxTqP574j30iTBMPkCn/bAg8HFRrguhjz4iDPvQr8WplTj7Rb8EApB/3mbPug2adBbFzfZ2W3q0La9QXkiczVtnI1Z3NBV7ay29QCZIzf8C6WMdiZpLJM7be2PEdOz+5dTBYeoIiYeFq6YuRq3pV5K58S+nbemFOMpldket81bq833SlNNYksQ7axEerhb8UtJk/wXpsPuQKLJzD/UXM7wbkNx3Ky7pIu3uEWvwnZ6uklNB8upv58qzXn+n3s19bm1OEeCyLoLGyfupMEdCUu6DM4S6PWSdad5P39FkCrLcwBn7X/X+++9uNSfDPElPxNNTXLKTt082rkgEKSlYwAlCpYNMBEgcx9wKmlwKz8MHK7qXOL+we5dRUJWFO1SYYbMrdkeTJRInczJ6It6v0nsyFlmDWyQYEMKgjBaniU3E21GXi/b9ohOJnNs30hOHPx+JB1Cy7dzqf0EAVEmHkcR/TPnBjK/REv053lHteWkVxUm5uCaEnHjMt5dAPCfpKPFspC2dnUcZh4tpAo8fW3yh42qXx2cNVLl01u58tZ0HLQleI1LwIPwp779LO+oaWuhvqD7Qwoaoq8hEBpqwPepRE3VX5d7LKjW34e43LVX58vCjj+SveGsoekhfCm75oifcZoVaI3XN7fb7ZRV3fov/vSYcN3jTRVqXwEpnHonl9kxjsxnf0LHnNqaNX3g3RAJZwU8OJK9fC/wTLtkDXz8ONz2uCz8JsOuAgp2CknsNL7OufvKrR01V/2XX7DfdYQBzHuyjj/jPlRB3WmUFODu4OD/zstxwYF6aGjXU8nVNONTw9aOW7DMvuGXc6zd4/WWG7BZUem3zTd9X/dI9Esl3NQRqqF+tQzYVpxvN1de4/6f/u8mzB3fWFcqPPvpQW4xaYnZi6BFEFGTtOUidn6sa7gND0EyOt7hiuds2G1zch4HArTxhlHLJyenkcxXoZqo5SgRPiGJynkTgcyG4Pi6aXj9EqcGJudRUK1Fr9ND1hmuVt6W2jlwWqneO4kpdXFlYm1xlns7FrY52UNL3nMLrCZDpi04obEzyLpmOvXuBW7qjLY+109RGp+yTc5DRwQ3oPVptb2bSb9Lr58IGkA+6641HUl2ymuM4ZSKfz9e+gAlwjreh1nrc29yfvMrMx84y8gqYMOP/FBbCyvSTe4K/rMIpvoV/FG0rL85mzkNLV1Gp0NUUevIxKc1lguWGNunccphvlwQzXy/N9jYdNvPNYGnmmxUFGj36yjUGqHnf0q01yiyloU9epTnRW2wl0O86pYQn6ql0vUGK+vZocq0ficdb5yBpVOZnmh6AIZq4kFy/oPGUAUKqsv+5tU9HrD+3RqlrLhiPCy8uejZ9iMonq1wPQFboYzdMST1ugw0srGlqbG5meiIKC5iPaIsCGqUvEuBEY7xtgioZ2wJjl0PGsxYakwklgQ0BI3WB2gI/H5XY48u+xgwSAQegtrz28xHqLzglz92XCTL21oA1tJY4bi2ypqfxioPAPx/ZLzfoIyymTOgIFt85Oi6pihlqrss2S68FfgVofMrgCHzB3IsVmT/KmQIDZV31XstvYNWtcnip6Z6bncMQk3Pec2+htHaKVxL70Rs5zVzW4Rhf1flkZ0piBH+sei+/MtJ33YClm9lZhxKhhY7ObFuxMSU2y04VehoTEY5ErF/svkVuanv7eP4SAitkU+ccLmkVDYq9IdasjmjqYF8iY4VPMc1kUsnLdeTONzOKhKn3OmPcdjDvE9GTuXHBJ3miZ2jULAOwYrXUrv8uA48ULLUGxkm3yAUeASGqQ0WfJ3f2hJC4NkphTkp3fH5m9Uy7UCNkph+h/+1OS7dcVuS2OX1Hrq39wtn6W95GV+ap7VUeHr8OPww1tQBj9dMbiXz4oU9+kR6vll3kRV16UW8acos28PtKKo6SJCw8E4E0xpmnO7yjRqCHVERLSeVLHHeStga9M4OhEz6g2JCzV/b4oog1Am8UAD9GxUeXqMBcz1QFBbhHz6XoCno4mcOL7Ueo06mTQo1h+LaXSFZ6dFNf018lXQg30FmBzgdoVjBJrJ+TYJVp0c4pfvgC+ET9zyUe6FPMyyYpKM7a+KXJVktK/TwhWKoT/tIKkiMc/OEeSI/SpPsPs0vjfnUhW5KdbJqDGiP8A4kzd7+8Rf9TwkxxYfWTh83ujxxffNvr4Tvt5Qf/6/0kB0Grv05+cN9hfne1zID2dD7+SpnB2VdhlZ7kkCE7mLZAiboGnBz5oPHLTwBLkSdElPCJFj9dJms8+F/+jkTa4CsoNowQGJKxi7+cTnmH8k+dLwKyQDnV/ENutSTvKjFA0NfHmB0GTszBx5pdEvzH9yDB3zA4SabwkeB81UN25FbXedh3g666vf21GqBJJUdxoSWw0eiqj8MzO833r7CBC0O7fREJJpKdJ6yWad0ikbtMEiSGMJ1U6mcjQ3J4BaNq9znqT58Thdx2SSWKMTkX3C61vFQj1cknrTy51nsJEc1GI7PQlUxCeekUclBLzybjF0KyCh/J01jiZEDIiy5AkPChtHwNYNZgfyK2gqKQDGzlx1okd7/2yxNcok7GE8f7qd5ocv0EwokUUdO2gdixvizqgsYxZRJvCUpAzTpzkSdJwyYhjfgzMWTM2WH5kgVFWdcZKdLDcWpsLEe8DJSY6UmOIA6TJDAd6409mfGv4m/SkScuZpiYzNgp81lmeszsoBDvARcIyelNe75TzpvyfCRoxMZoJ/Q16qsTudg6OSTRgzZG+VRyUUTadJKg4QhxcKQDwUiRoCTokaiGvIv9cLikwcUOkBsEWRJ0Xom3qGy9s5eIDfFGr1vzQ7RwGjVxMsvGYsFAkdVSr9usjj0EKW5eQOR4O0Eit94BASbXORCEkqNgYqkSS4J/q1zSQqKNottiN67943sKJ9K4MKtVMVMwCVZhqFv4x5BNglU55BH4Z/3hXourl0oMzy2vcWV+hnqo9UTqoWld0mWxh8GqfGcAvmA3WmZIYeaJc17UV0lIhV4LfuSlflKlm2nod1kx23lueuRFViRA4FYQRG7+pItkwf8fyGQO0/gPi2VBT5wKsjwV/I9LZln6yimc5eZ/2aU1l/C+l3Amdpoy46LIsc1cfVHkSXJ+s412UfRH/zXRY3VJJEf9j+9zQfTHy66HHn9ZRV3eeuwaT0uyXwz90dvWx5dcCj3+0osOv+RKqPyaY88q+1Qug74Jh2ruh+7U1de1PA3Q2Wuq+yGQj+NFui7JIfg3HKJ/maHTXxX7WuAYwZiU5RJ8ecjQtcCvHjURF2ypfxpobkHIdbg20NgQ+Ja6v1vfGGqpa7gXEK/S5sCTuhaCRws9QHJib/sutdD4RScji4jYJL7z/6oRPE2Qr2v+xgnkNam1vpFZj6BaunaL16z2S05Q3p8m2nA7Sowr+XYLDHZh2T59a28s56mDhRdu5XLpwUOXFpaJWw8SwcgJFIOSchAd7LN2nonLQNbjxDjhKTq5b9D9VivN3JXbcSK7kqC4uuebxxpC4nhU2LdcrWcy8azWMOgD561i6oM3RPthIs7X7C9dwRUiYfpZK/0rwVAoNStul46nhvijEawSp/t2z1K6tS09GU0NnmkX3ca1dPkdHY35NNzjnQnk85eCwKd/H0C2KHZxCf9Qx1jd2ECNQy0BTs2CH5qVX8zDEHoKNDYpOoVnQH06d3LSMhHfcTVTXjCaCRiIixG/omObGQEs6O+3+fp46UcfGZKd05s6Ge/BbfTzpPAZGOxxm5/0s8AmW3v3QqkCbK/VLb95WhcKxbH3p626gblI1ID31OcvcRTRrNziiOzTfJLrF9bipDhp5EB8mRedu5wnQFnIZeqehozqr4TqbPWTk2t4RLPntLj5eMbxrRMrNprD1O3uHA+gVAAGNLUWpxeWhj1fDueN9zWmmyP4vDfKazKOyZMQcWQcgq9EWQr8nvPG4rw8eNTc4h6JlsbAt6KaBO7WNdGDRw2kWjQH7jXicNDThjA9fcr8SE6H8B6fKuYeEHHyvRLVTX3or0B480UH6Utyo/zbVaKoPQgG4m3U1Sz7oN2Or+e5fTiC1YsdeK5l9TX/z8F6X9+EaeKzJhNVOrAf5V2DkGinEhhobb4VLc0zcceVEqu7yqU690hQxGFj0z7oMVN9z6SjgShTGRVAybz8PklZFVsCei7F1lijD41rcwktteHww0Dj3bvNpNCEAwhzKeLMbq7g0kyKQICav4ckw77JJhZLgapIxPhRcoYXsNTjXse4EhB9dKUf7tFAb+6o4ApXOWtjCVmlOPksbZlr+2HP9XmYiHhDL6WA8Oob60gcT4kSkJx6If3B+27xOdMPlxo6xI+vvy6zEF4pEYhqJbxBo2vmZoavBf4QaroXbiHxjqVO3gIQoK/+8ds/BO4TAw7gvDpbla9Eyw9NVynO7aMIiv+GUGUFgtNuld9O5KT8KbgleKpnAVVYOjDKjnNdnXQ8Esdx0aZwwF5ukLwIV9DXHAIyv+DevBDGckaH3Fbfy+2ELiAhTi2tG3tL74opirfNWY5smxx+6U+kOuJZcKvkJFxAo9iGY6hR4qN1cpha6bBnumkt1skYa38z6uZMu3sDBnHeBCWqcWCMuFK6Ahtu45TtkmPwM+/flHLPlk20drIEeKEmcSI8g3rAifKkNe7lGCZsUfbQKuBs8Qeu8fYnT2VEbMllqXqc3FAKWZQ+SW+xRkl/30enlGa5fOA+pF51hPzy0Z2qHMh4y/tYmQVhuYrZLe9jpVYtTbMHNd/HMjDO5TNHi0uu32hhX5UCfhmZZ9wMQvnv5dlw6z8rUQ5PUFtoqKEG87vCbGYmVvXefkDvqv3mdfKO8yfZc+k92347jQpVEx/ggI+I9ajKlyFuyR/HTFjwST526Bb+8X4rCUoHQEGRZbxGuWR5ZyBdujFlDN1ogZBwV1xqvsRs4Sq1cjous1zc1Yn4P2r6l0nMQ/VN4VDt08CdcMDVpb7+BuJnXUszaUmhGk/ipN2CaTLso/OaZnWZ2w073Tiuw7XKAny113BtjnNwlTnh0SVgpGe3HnmWJLfeYlZ4ekSrIRyu/aKh5SqsNvRGPgz1LXjNRza0mo8Ft7RMv5X5WRpy+UpqpqdZrvTigTPogAKvJi6pyUci+TId1YKeyPeCgr9Jeb1EjpdI12R8QClIfJFln83gg6a7ZUjz1tGuXEfIGzDySnt/3OvfKtq717xKK+XhWNxCtCRum0gUGI7TU0eWu4LbZ/HuYqbvCfrCxAUguVRgL6Oqq0YkzzbzCkSR9EVC6H6/VvuhDmpNF1VIoFTRTxQq3MrPk0AZraVCCiV5ducVANs+yXPvyNzNYx3eUCzUIBlXZe81J59ecc8QRdmy+o+eklyf6Z/varH09rcPwzV1ofrKQFlx8QP9PZ9mTR1ccV+pkTBo1UgVo+khuh7lU0Wcsri+n/USuJGIX8nRnMHUaO/rr6Bdj7p3oMqDQdPldK+FXFqpvUvSZ79fleYEo6ntIzeKJ3GKi209Tsd1QcOFt7qNzemolUVbPTl3z1/WW1pCUzVVjkgXhJRA9KwuWn/l7e17uGmJOsPB7u+5L6JTqN3htUi4vT27kIgfZnUiIfk+PftKVlqEgPvRudT/Q9qbNjd2Xuei3/Mr9nVKtnQoNQaOrcSDZCVx6tiWKnac3EqlVK1W2+5jWe2jbjnHubm3AJIgARITSZAgCXAA5xHgTBADWSX9kw7ePXyKf8Jdz1rv3thgs1tQp0oDCW7s/e53WOtZ07NKEXsUyFuY4lq1LQiubE1VtxCLf4E9yCvml2J9JOP5qILwq48syGdgaqtCzzJ7fGWufaAf0/2CL8T1SJAA5LqpABm4zkzNv4Yk58nsgHeuuOOfeVWpm8fD/oW9tZgvTZj7vQcpvsWZewnS6DzzLwcbL7glOog732qrSxrcf/yH5//y3dxVm+EX1OZdeOX3QKrtkijhqb3VVvwWXiHx9+MnD2gqPjNAcP+UA0gkP589+ORd2sEE9hA/wqccvOp0vrxt8BsYH/7qb/7hp+/9/AN4E5/99pHx8MkXhDz+8OTzT+Fi5C8+1A9B647/y5Oktzks7w4e4QYf0eBojb5NfP2v7kpE1qjn7gTbf+3I/MaL34FD26N5ye7wXeDbGq8LmGQUP5T/uUi0u+3wkq/KHPiG2S4v/3/vyIGm3fDjbzDA27qIjaeHrg1O3xQjnH7oygqX67pD8vp6n0H08FUW0UOYYg87wDyfjpdDeToaH7oOSTeMGmDX5FPjzbaHSzu3yBgi24jsoQfeXseBom/Q2aEnSQ22BvrPMPEfYvzf7z79+19dFO93Ufpu5TsxXzx6iI+/fwdU6RRvnXrv3bsO0KucYHcmlJuN4RcTyr8JCvv7dKlDxFsDQmDud2b568+6RcPCiuCiYV0YcIfXLt6Zwtfp7rrtxxL36IuARTCUlFX4oKteDg3IucIOpWtnh4TTxS3r12IMSPRXbifTvfrWd4GSt3zb+QM42b+kxX3wxTO43b989tmDf6MdKp72f3/y+aOntNz/+8vHtOOf/Nvn7HN/25P1T+hoP3jMIVX073K/LhlWL4h0dGjxi7NOz7rP4e7K1e/5Wsd879bHulfM7Y/9rU46Q0x3b1eVOnYWdjWcIfxSrdrbox73jFW76Wa7Vmu0N+hO2g2/FVUrKwF48Tfm4JM/YQ/wQpmMVbkzfUgGoj1cQaym2RT6AqlqF/c8PcTvoadnoLScna7Aay/sVR0L4sglEnVpM8m24zHI9gBDw0ZUGhRIdqzKbDmFcaeOjCcXV9/acx0r4LnQz55HUs/nVzsq0F+8/Qvbra09PuxSe7DueNLWHR+6uuPDLnXHh6904T55wYf74fdfLR5/2AETZXo6RKO4ap+4vtoPv9lZ++FLdBu/t+s0fMJewyevcBu+6b9IK7S+t3r6unQj0lT51OaTV6nNJz5P4qNX50D91m+DfyD5TNr0fvO+8ezxoy9I5ug8p6dvdZrjXtuA/+cvvn0+7Dcf/BeTY0WgeyE4ydJuH/9vkzgrDU3lEXKZl0Traa6XR4vi/qgMTDEfjZjEYvDhK7WRP9Lkj6r8y60jede83k6nbp+QB89on0C3fPCtMYrc4Mnv6AacB/d9d6k6K9/aT/B5MtrfoofcNp/ZGnj8VGhI5aNbeKhdp4zrXOapl8hZcWXdKWFdQNuugO5EXd7IfY/xnCj+0kqUKG8N30qCpzUUGKDGa0BJb3W+jby0785+Il9v44gVLNZ+wG+F38EQHPBb+Oyn+6uuPBJ6V4tXh1Wd+CKg0S5ObzmIVGyfTwy/+4RqTqu1FZXZsDaX5bj4kZ7uLZSukB4RTaofRc8pNuDUuYkhZSJLO/3CrJfoaTJXrSpnPzSLMhCQu7gnTB3RxC5+r4cnTlNn/1dj0pCsIL+b4GWL+cNvX88gVX8SNX55WT9CToSwP3i1KpRUGbD+vvf5ww++ydiVhoau5vz9Fx9IIAyPkUAYfhLVqe94ZyRMX+U+tTOdlhnPPvg+3fyHb9J/RBX0hN969+5Hfd971A/DZGp6av1TT7vdoczkGbdV16tcKa62eJk75dNXaDT9tG/WMBylfSGI+6LIZJTwPd1h5q23/BrSb1drJfnYryQxbW7isMvs1c7/RRZ2N/tFmNrclxf0RF8V9EQ/dIWe5Lo70Il0+Pi3n3zffcAP3R88j4JHg+fHGHTD9oK4P7x0VfAE1zHx0gnEUH7y/se/fO993U38d+9+7wHZIE+/9/YzpkmqSSLwRqs2bcfHVOH6e2//9tnv6fRyN+i/+N27Bj3iD99723j2LuTbTNH41eC9oDl3pG7yJB342r/43l9/+viPxkNw8n7/O7/95J2njx5+5we3Pvvtd35A3xy8Fwoa5ty4WdxXmXlnPGOS/Tt3ZG/eqKu6Ss2i8cDMoUod/Wck+by4ZaipJshl51eswry6PMHf4nWD/iJlCmi3d+9/PTVI9Bj3ezXnhHm4ruILZu5KTeyQ3P7rAA3k9mg+e/ydHzyPrBl//ckP8BgZET0TwZrigd0sy+gQJ+MBcgVeSqXGrdo2mTMyXqs+5oyTlZAkiOEfO93krx/ScvxAD++vA/wbj+WTH6BglAbJwzPCAwYJZRkxwgo3WboLiW+o34kddTQmI7NyK1bpwFoc/Wt9p5eOUj/Luk6r5ByNtFXdNFf16PD9T37QxcximP6X815LhuVEhp1YiqnHpgJOsegU9gJWvWLV1lrVhLVYtoc3SOUYH/04YCYmzSKNIWFG4JWgIZr5bXOzoY6H6Qok0cZOzfS0lYirpXGAy8YSvao5G5eKR710/N/vGT3fap/dN5w1JPeR7qFtWzHMyYKKnbeujpzdA+igQsHJRdUkGlNAPyZ2rcacKsdRNn9KK7vCPCk7xpBhHdel6wy2lzCtta62jIH+Xlo5fNbb2//zj36Mn0BWNpc3ftV7L0SHBJ/wxgx3sQt5jLceiFO2hsxD/9g5VvvywTNS0tvv6bP25jN6DPnwH//+AyMc7n1hT5q5GzVRIuhjLt2YuYqZjNoTx9gB1SiAU2MeUC2xLiPD57UZQDJxX9H4Jldovmk8ATKZ1dS87ogRsIqX6ng54BzmWvUxulFPKNDTH+gJBenLKjNB2xgJmNdkvJ8HCNTY0Xnr5NrJZf3vBGjDoKZV30S10tGUuhl5ntjsDxp0KlyKmUnrKmqn1lVtS03t0HBa1QlnIUu7mb5CQAnfInh1MxKwExWU4xUjhGINOn8T8/Rl+o6ztqQmVq3VqPHHp4Y9WaAZMXoGgm8YJm3s+iX8YOmEPFzuap2QHbFChr06zMvJILxnX8To4XIByQtCdzIub6Qc+p6HNJFVvDq1S4j/qGada1EbTukaJH6pS5oD1VjFAp/UVaFpHdLe2yT09t85FkN6k8pCe1tVDjPNu5ObRAvF8yokyOGWM54yl0elCCxqrs+rUq73b8l0U2sj9tmO2jxVRxkVO2hV67D6Mmp8iYTBm9hjA/3ht7BxXufAhLoR24u5tur6xnfyv43e8K2bJTRFiu/a2aY5d2Vv812KJMZuaJwirej4GYMGWk/G51WyJotsHhVUgYyLurM2D2PUx84YEMNWy0TzqKo2iuAMXhsJCIYnO4puFRAoL2ZyADmVJwt2atpsrAZk0KpaZYmZgJQsFGhsTjojL0M/45+JYyFTdObP7eym0fuH/2NY+3P0piTqkRCQKtHfw/1vGCTV6UjA/xZLwPCZWbIK1/SCmovxeNjOHKvmmvGrXxiKjOX9Vfzhcqt1vW2E6aZ25bB1lVDxMTtxgvmZ2DTPo7gkPgY5RR+S+pqIkIVFVjVkZnbfOtunoaIR7Niq2tykr+MtrssYwM0yoqo0n3S8MMmQAfZI0T5bYTalKjLKy3mndGGuZto7/eWbYGkUm0BWytuhRu/fGvbZuZnP0GQ4+TPZr95OhVHrblURl3q/Yv/99I/3SCSczqpq/KtL9H8qFs30tirWfJJS1riwR+8HmReft8825TTQrgkH1UmUrB20W5q9Qbkkzfjyqd2s2Nmks4a7PY/k6B9VLqn4hqodYnZSJSszoa4vzUnMEf0JGasbu+b0AcRFI0Kqm+7gTCfUYRY4YRtpOnQ3FWmY+ZgdianUmbVMEubMrE/Zl3vW5LA5MedUS2alYE8XSSmbIzFaPFo5eyRJItcZT1o55MfIXsXyXNVp98PEn55WO+NOPUMGsnk8DDVaWFa1UVU47GZJFudoSdi0rYLxtnlCt6QFUcUdc6JhR3OAPd81nPkTOo0qm+JylqR5uOlio5et4leXwZDKXKoywAXdXx5k+B8jz8BNx5JyU+TxxDa95Wal3lDlK2x9/iKtkZnJ0oRjTy9lrcSafTFBn5vZQxIEkL3pNaswRcLCGZ8AvEFRaeK/GoW2Nu3vDblK1v9WJL3t8VMIO4MOJD2ZtNXakTm9/N/HNoN01z4QtE7Ngwa2Pk/WPmnLN3v6B0hh0FNDb98PDb3VIbb9b6xix6RSsO/cyeNLrxdQh7a+T2LOTGV0gfL1gtqZp0vpYITCgb4g3QcwbiLCcIilr1oedqZnVOboV2HBnSzak1ESNDacgrGANbZi1UdIDpmrV/TkW3ohrPWCTxsM3Au52mBoqCv4lN4xZLE1zhH6snfo2kfPnr4z9KPg/QeDgwMD3lLZpU2nmSUUoLJpIxTGGlm1Cm15QiEG1FMPYYCMnSwGeNXXaBYAhnN1Z52m7djoHzBormX69dbFiqRKGA4tD26IiEQ2xXcLBQEkeJkMXp32t2VrzC5w6YkWMlHvoUY/wb1ruuYffmYQNGrdlP8yFPjLMA1PpVesnZu/7A38ZZ/8ZpevW9UZgltCtSvDJ4RD36dfb72jyo4affiTwG4VH5d3a2/Nbzji7a1F5wMnhtDK8SzD0/K8HU3KUQcKemHnEfihHSWb5+6T7M5odYmAj9xPq2NZXXk2icHW1aqKT9EVRsCQq61GwkzNqsuSqqzI595AMaTqoTcYDwPHyZyBxCrPkwpEkTiul4ZJcjdm7J7SGf4kEyJ1/To+uU0aEbk5/IKQM5tXKJ8Yi+HK+RPC1vRF8COXS+Ll5uKKObq/ExmxJiqoCyXTZ2YaUnJ7HQbU+6HnkRmSgiKgrHLJnF0wR3at5qJfBHWgfM9kuGNOncgi3mb4wD7PmFtFCDyfvGQ7YpvmUp5Dp7mLncBMBp7cCKjiOs2e+ysdB0JkYDBNzun1fD61asDqO46QgKF9SC/qLGyoRk3FL8zUmEW6K0F7eMlKXKmjnIfBXKt1xxDRpDanrNqWX0Bpo1WbqOVFtT1DrxUYhJ+X9k6rusjWxUnSjGyTPQy4TYcVRZw1UtR499K6WYoD3UWiYt+S4m1VCfNkZLKfT5W0zMCLszQka/DQLJ+bExuAVBMRPQKp7SCdaeYn1XVJrUexN4vr1uiR/hN/KOhO36wvaKCWMjVrrZ5ZuRPaJ0AZDJ70XWWxsUv5U2i7Bjo5aih5ViGzxFzee3Nw6GcfEXJJzb7l7omA8eJ36aXt1BhORXEdTuXoIW5FXx+6/XVata/zffcGAvjvkEHmDcdyCWTO0A7qJ6lm7d7QkLF/19KYiLlDe2aUQwJR2gho7dIT6n+jQ+u9So6v39Yqxq/Chr09Zm8n7kDxhI7VyoqsG5L/FipmNQu3CENIkosS7+FuQiv2yIUqTDDynQIapQmZKGCDkmJiREwPtPZvnJlDK4ED4SyMouvn/nyrVva+S5iERoDcQbU5jp6yJN4yFRogbXNza9hKjxOUBfj+Ot9reH+h653Nc8iLxDhtQEHQaiYK+3ApQjgacYn0Jbqz3OQZ4CT/vDI1ZYifh/5IeJo2OeyQONrYOgtxFc+byxeMuQF1SDOojZRufzaWUye7SI+WIs1y3jweJ/jX7SIUSgyrWYVDTpHFnJgUXQ7gv1UXPU7TK9i/rd/nr+mEySPpr6Fewyldebre3t4CIK6k4E7whIIYvjJ895EpM0EisG4ebina3AIi5H92pWImh+kiWiLsOT554GZd38EXEjRLUXM2qcbISFvTSj61YkfydIZVccws7tBXAqy1rs1kqdXYMI9XRT2Dmr9J8LogL2UmE8502SBDcv5CpU7p1fRBCgX69eHAMpbpnF/ov/x5ZSZuIPOV56MnxJpMS2Z3ZbGE2bR1VrHJAEjW1BJGJhNye77U2KWT3/Fm7TZq/HagMWiIzA0IzCL55EQieh2B/rbmnNK5lYBnETCb9xT+MGgWSHutmksj5kINkbT4uHmYZD0f2yH5/OGP21iFPhTUAfXufiooByWuvFu/Afn13wt7yG+gK+SX2zZkC8nL+PVLx7uqOFf4J2PGrwZ4Psj2lLempbU2amZ+m17feP/L3+iNeZcT1yADzNwp0apBFY3GkVE7kxaR1KrW4J5KJuQC3aSBZ9RcLTl7SWBKtqf1NJevnNwCe7KTsv31Nnr48N7Dp+4TA/LZJ341b6/tW/UVEm3eetGxIGvScCHBg88eeQOuNOzxMxTB8iw4paY1dy0p4KJdrYMD2uTmZgP+qURC3+Peb2gJvOeJd2vkUMUv2c8MDmlYOpWG8dHP/w53Kx7B/+HUR+G+SGzTqGBfsOCQw2puN9smS/qItWq0C31wbgxic8ItGEkY7//dz4yv83pA/g1JY+rFdTBOaMNel5FpsDRCg/RZ7i83EAY7ERTdwiqUGXdMPI9tfIVaZPC8zV3Z8ZX/jEzyx5ukKDMbsAeyK2a16n689dWlZDO0rrLsT5nUKlyGY4TuDfTTK/zxKcmEbcLg9Cz6LPh1XnvIafTZOAkHgjhGf/8bpMFSTrGqjjUQcerzdnkDuzxbkQnQwQI9DUnx3prTh6qc1A77+RN4XugTuia1JkKIzkVAe62c2LSzNRaQilkS8NCiKzk1nTQJRcc28d/xmty/Ox0e0bLB+PDH7H3VkoC2OgjjYpP25g0zLWvPC9t6cMAgQO2KB37bScMvPVzPXTWBVLSxS3u0ameT2A/O5jEN14rug27t7Boq6aZhFmvm2pHa2G01bxBiaWRQ/wC/NbupaEgzcauZd3KL1vAVifJWdQ8uj1yFe9JMoFFIdkRFi3bzAIW7iRSvMNxmdnNHMCj9OhAMDAUDpEAMMb5o8QgbkQoBuqMtSYdqskD73xou04eyhlpj80thyrwZAvWW2Hu8Zw2NEEWo0h/D/j+65iOOMmk6RA/uFFn07ggjScbbzp66ipE0MPrYBP2GwzDfQLM4UnELFfuyYuWOb7mfu9Y//feCZMzQD7DsZfcJboZVxPJBNa5UJsXaoBNT4KP+4H0IDx4Ifg/1IrNz7ohM61sqJXSXSmk7E/q7UimCf/zSi5bUOhXAs0Fo11zKwuMXB7QDzhmC3jZXx9X4GO0Cti0F25SX7fUYnfqA3awHVHWEvivfop3zs1/9o57+gDzKnXZPYHJWI2Sm4CLYkdelgMwUcI5r7ckzYePNRMm0kAvYvzNina2q2rjMNX3lp09+apiTDQRtxGzxe4LFIqBvNuBjg5s5cSJarFXLEQq6tTDwdpujGdUYJsCtNQqrYL2+s0nhQRILS5UTKjVj/PKXRu9AEO7qvVGSaeKO60qqSKzazzhJsK3PsCeG6fjSItAegdiBq1f2CeNP2SfwweglwbYfhs2QAhCX15N7wEkyZFj1MaxQpkKfoNpwdVxOAQ2bD0wPvEU4bhtFzyy7+/iIG0a7ghjKsSvIw3M0WFL7npXrHMZU85h2sRm/aV2n1Oapd+xZTPYOaZPxlidHv5532X06aAP9wRfdjF0f1j7CYBI9laggNgPH/cheN5ezbdCo1YgGW25PYEQRCCvQu7Fc7x3yi3VQhF6PEnqBnKSzzy6tzjPMX7h1hnvv9XpnONTVGc4U+Az7jAvxYQfkzeSF4AHxBz4v4mrjGNLxNgrs8LKwVL4THMZ2nJlrJJTztjbe+3vDvp4h5akvx4Jl1t/9eSe0k3HJ32795ThmHnkmhHWYoINGkgin6TBvHWy1qicB3qyX+kyvNkjLMQagk30N58TskcBMCT7CYjq5Jill5i6ss23Epi7XEIYoL+qqwOKOL1Dc3+ktleA0IhITOzJ/CLsKYVp+R9XyIgHpsSqbIkRtJ0e8wKZsGhIF1sI1Lb0qrtvnWXlzei9Zk/bDrXLJvp6TZ7RnfdKcTJilMbORIcQO+dfIwM6UrzxfLNG5p999q0QX0GnTF8AL4b3P5Q62czRnZzedfJkjeQWnhII/vVdSnCkqw2pErD1SV5s0jdiyExdwNqxmOhbVu3O2CfIuvmdXvtQXwpjefmf44ztT/IGcNSeywtkTervJmL3Aps+U6DAbsAA4riz5PeH14A9/+OxPP+mQWWI903C8i37/u58++k37GkyDeBq2U2Y+QwpDlU8DHfe3GrtoTEA2FtkJGyknV1aRBkxd8VO4k+iULpyRHX8QVXdFTE/aN/t+55U0a/OFWuBej6XoQpkeVViVfBhaJtp/5lEVfgQ27bwl1osb55Cqz1aBmzo5BxchJ+jDtjup0+pzuBChfKD86hiCtFfXXhK//FXWApsyOSw7FqesVrGi53RWxRxtNYtWbge5oO4uMifZzB6LoSdkbsfanyPU6Y4zKedNMrLkkAbkhAW8oSFgjXKLLjTnzCKEage6hqKszdwpjPU2cp2dnjAY8KRcfEltAxJY9TO1fmQWC8gkFbkpl39HVvI77xpBb88U5JFit8Iq8H0fDtLYvpf4wshlH30CN8ft7WH6a+tqCUxEBEHWKjA1E2tIoODRQ9pVY0ipcmfUvlmyt0dlRvWA/qtZ9IkFFFrlL8TeF/PZLE9as8jAoimwyhGVrsNSuytjxpDtTDKOTrrITLL7VXXJGSGUM+K6wIXpxzs+PH/BQWjmUG/HMdLaHIHn0FAPoY8lM3qBzo5rxc5vhwfw7V4fuJAVIjVAq+cba2/YWyktj49XYf7HSLft0gQTcGX3DCDj68L5PqB4lkTi5YfFsx7xpAJqhOIL4k9jRT6bpF9IUMgmdhayZAtrF1JvOEjoRcYF25OsVx61jiO2Q6rpujm9bDe3ugELbR9SsDsf0rQrWCWHJERW2MaofiuRp9998Ps//BXNaOb9wAe+F+JXcdE+wejslJOLmod1s1CkEyqMzYhUHOYkDoE5Ypnp4XctSEmMkfFdKMAjHD/nrOmoWj2nW4HUeIJASkEdTSAhnDbwZMosxrlv6RnsstoNxM/ZsrYFxVsTPSLRAoM2n/GG26oeWukKYoo1+CKdmQuztoda/9kxZp/Sh5T2UJB3JeNVXpqAbJhA6L4sko5ouksF7M85iMY3BsZfH5UGkfkmYcrQ20P998UAFgspKBFU3lSpKAuX9knCp1a9goSNQzJ+x9lRycIV6IksHyYEhPF0PcnXutpJP+EoQwDgW+27wfvdRq29V9LPYheNWS85MSQNYCGwCF/nDX5lbfTjMS8EjRfdECnuPJ02JGKs49OuK+HPK8kV4+cETPu/unz/TWyVy+O3+ALsXnQ1m3mJWXMbDIphg2duginOCA0G2UACSrnr+239wUaxEe4b4Bvkt/UN/uFn9FUZEW0WvGXf/TBuyZwYoNHQSXuDBq8cJgoiO3dJJw3nqka4uyl1QNondnVq1qfQsiPb5BdGfrC9PixOlO6szlI7wwgRtBf2FgeGJ7nTxq0Nlib5vmSfIZr5JvKKwl9dqnLSmt5+qx3hDnF2iO4LXEcTYoAHrn80z/KAy4ujXqoPmebm2TXNlrb3oDPgVukf4BTJfZEk5uSlcziMOW1USJJYhTMrPubhJ2tzWcXONYQ723doIq/q9tEl2DDpOYcxklT0Ahzo1ptdZ7JoCEHj04f7jiQezniB7KjVuprd7UP3HDLhLEQb1+qQRrOyY/5j2REsUkcQjdIh+PlYzo8eQdHCzYyd9eUARlRCmOjOCmbVqFkLdY8JOiDla7rkTYOMqCYH9TFQgm0fNPOowAnoll8+knmsX6OmuUi44MYqHXRwerxAChOQMiBdBMRPBm72sSORiWTt3iCuoEvWIOedhVHYK7q8+tRuHmg2IGZ5CUgxlZkcV43ZrhZjroGtDq9UW/4NX6nxOtQ8LXIDtVfIe/UJRY5eTBr/+PeG4H0x81xLpHHWul4POPMrKjMZaNVJuKQDpLKcxYuAkCgGhBAlIFiZHigpM+J6UkvjcMMI8bFvIOggToB7+ABL1ymgxfctv9LKGc/zkcDzuYu2kCWpIekwhIqTBmfMEHirci4cfZZLsQvpOAPwyc5Jg0TpgWFmD+3KknbelpPm7BmQe7OMaggS/OLahPjXo8qO0NloVdcIFUucSLv7kEK0X5Gpwrbk/Hgarv6hcUXjbrvnBZLI1UgVLi++ru7she70YVRkTRxmGQbiVze7Lx7q0y5fFpCcy6OzFEm7I5cJylHO2f681NGJ11snhEn2Resq8Y9/L8PuVJrh0KuVZncBv2yi/S66vXcH6kZuxOapWG9YQVIXtW1xU3jv6oqT1CwT/yCL1xo9Iolun++bc7RC43SUdXEDGvrFJkWcq1IOLAtO4RL5QYVL82BbbZW93uZyM/s6gWTdYhEpH/M39sSC1cybk4kAfcEaTlsksXavWo0JuGu2ynRXzhumWR87oitQXHLEttFOUeS0BJ+8ZbPO1pBvtBMT5EPH3dmt468k1TbmCN8B2Q3DRqRf4Vlg3zVkhijeUB+Uql5ong1xmHaf+uXtCj4ske72huxmzmi+dhJngiLaqXNkuHu2oXd/n5VX0MH8F3B1wBo5sKL79tm5vZ4LqLFNK1qxRgr8C71gLGHToYueI49PHV0Dak8c0B9lbDJOzmyG+aJtGrbZCYDRCX/dExcmC8lvbdPreY5fsbOtERwqbBfOggr30dl47+cfIKk7F+XDxDEd0TA6fzxgniwgTVy7hY4y4qGGSuKbeyep/9uFzmUIBMm4HGnuSAQwKD2Q/MAayQBbkXlQsmrb8F3zKMk4of+66LMaAwD34f+BMMDJYNvgjctbDKitK/0m/fiRbB9n4RxnEynUOEq+mwz2t78OE/i+NyI3g6p97f1+2MhB3zdkokIhqMXNU4ZNibaf4neP/kQr+OTzTx988ScP3VYqXJZxoY7GVHaUJJqO67mTjT/FNkm20DR47k2aQJS5x5fs7ShnFOVR78trgh1f3SLVCeM3mwSB8MaxuhlznT3dBMG5NohsU0k08IYieNkavUDTgsqht8HoxfvCgb6wIQebcIM5uaKTXKZIbB6K/UCvSl9p2w+kC/1Ihr7gGoEdroj+PoQY+vuHbrsibk2UDEcHhiY0PvMv1yDWs/9+n999PrIjoRI6NSBmq7SL7oA8yKYdOVAr6QBJavM0gag1iJ2HEwCJSxMBNomBolV1OOBEVpEdl98JeB0bEO2Gf4L57ki4wPUMdD3lDRoQ1DelXu2Rs5e0K1GS44o05lEO6TzVqpM/saMTvpmMvqasCOqAuTPuwm52ggK1+7CtETBAIzJ5DKbOWcK1UxC5ZIXUp2hm6K17wyRbWda+ICXfDN0b+jrPOeGeLYBkPjpMsUM7mhS7gL97SDirpJZW+UFpWCWFokxkpzYPDtylzb0ynsG+7mTQpn53/4t483BrBqReIxQacsN+9Ky+vkGjHfEbImU/pmJV+pnVHNJAqjExMto7XWvCn3359NEdTzdCA8Hg1/n7waBWaPJ1JPVJ3jaNqFkOmAtbpG2QEC9pYAsVCfkTdtRfmximwSAllAT6XSZx348eDt0f6AsHg/fu3WufJqSgJSbtsy2/QU/zpKU+OPHj7QNE8o4lIcyAVmPKKq4GVG7DGZuWd02KmWQSyE3vIpttbQkp7r8ED1BXwmdqCruO9oC4qNhnGYJgcLbm6HzLxJFwNSPbvjgk7ENtOIbvDxrSxdJ1LbOtSV+hOyK74XxfpUr29DBBGrFqh/ru3sSSXQ4TmpCeXdvn3xukr2tOZMxM75i5OpfI8YPgIy/l4OsiLJ9eUfGCHBtxv8FYePH+AcMPJuCW9sEJ/OoDFPJXiKpOYCFp4mIlkKlCUkjEFmDfcAKDWUnDSBw+pG2NmT1NWMMLTmyaBBjyS883SIpxfkREJVB6hIt9CZ2SGIsP+bZyPlXsgIQh4RXtYjw4gGNZbeb9UY5uyncKMwzwchW8lbADf5030BvmpuAsXiOWSb+jKG6XBLVKnbna/7AOGRA0fvKR4cyfkwRxfSZJ3rtmeRJeiaVVumnniYa2Cr/X0/eeIWLZWczQlewGiaPwubiCXBs2EEHPqUny2VPJzQl4rBFnPE0XS3s8JE3mCcil6YVIujHDhpXcRUJP9FqlR9HqdfJYtlpfv3agJKTqOa6uZnF3ptmEOVOv+SWgU4zAVd8b7BHAT7MEEUqLWo3joHPGcI9DtmZkNYAVxMcJrnbIoe5tOWrtRMwlZJlCKa2NOKU68n6XozS51iHaHkuZtj5ycg130FKpIwwRLFa03/MVJ3ooKf1dVWVxmFFnO7DY97QAM4FE/FqAXuTrPAHYftriQ0GkbtOSi0ayFxZV4xj5tnP7nIjH+BkxuPgF8DNhHYJxMfzqxZEgfmi15Nxh+VEscqMyebkZPe2dcP8brcZGoIf+b87P4Ec47WaW1HhGpSb0icpV0P6IlTi9iEqteq8gwUANcHhsvEHwRt41kktMiI6utIar9vqwwBXj/S9//WuC6jnogXwGU5rbQaiQhQUtG/znnNaMaN51lKZdnOq83BseIgAKIuwXIZhQIOmE7VG5kh1KW4Ku908VKqF7+98I9PQH3+ixZjPmyPY74aAkyXMdyBLN0irmsbjOIiUur4VOkbB4ONMeXw7YixFzNP4O3Yyk6jt9dE9Zg55wGJ/0hIfekPPij7fpwAPvhlvKhf+ui5BeC8yE7iETjqkJY4eE7u042cArbM9woStmdAmg2L6cUrNjIpkkFnSIniPshMM5PI5owwM6vp/UriT3+HPSOvAIacMX8UjY513o7aqseMZwS3X34JBL7KoYtBL7qlWmIrXuLZLc8Suk6HCZ+20XPM7vxIKdXWo1tsi8d/M/I3U7fk6aXds4JG7SBai9o5x9fe1Wj5BSrR5aw2WOzunrzLkKNOTstZW4cq8jnVsds5L7tD1kHP4vtJq75qRbOiLc0qSKzJSmPaZlaY9he8rKnqqdor6a1IsdOVWxnD1dNY+beMGlZQi45KpIMgjVTZr3plOIuW92vmdeFEDBvJ6GWt88VJmqnFqbtFJhzqP/CRBwoovMaiXgD6kHzLlDuoA5LJtl8zBpnpcB4c1i3JneVScH7QL5qQkV3yc0D55AUv14ky5ATHbP8GtCTzdJXTVs0fPLry6lCBvcyvMr9Mqt2o72b4qxKlsXf6geqUrSxZKcTaB5xTgXAN7nhRS+sz7v7N44uw1nZsSZZc22hnvTkGjyaFXN2QzuIl5dORAAf5fHqKXgrQce52Kc9FqrNkv3giFGX56/gSPZXWEWGrU1QgjWZFktT8tFqHFIFzovym5aGRpeljAHvYlcZ99seauPi8zlirO3Q6NXpyV9p52ifbNHFqG+CLQTN3nzrK4mEEqmTcmpQO1qrf5AGKY/3AnzKzRwegM88SRLjyZQjNvIRhoKhIZwYVALB/M8CvQll3S1sPmldnwGiL+2DUf/YYJsRr8Q8Sn7+/09XLvKKQWeJ8HVVoz0YbIzAAAIupol+O7sHUmEQyyHVwKLN9uwgiNr+khWR4Tq64QmYkFvxo09Z/5U3B/4Vj8mYzAoMDeu1mbEJ6K2ynbmhNaTDp3vjq8kD8PtBrEIQ2H/IL6BoQ/fGtKTpL/WTbkQU122qhs4GoTS9pJeWl/QEHIblZl36XheKPpRG4tuNhmK59TlGgg5tEs60eHJrJ6ozJGXJWMmE5opJRGB42FlRee7L+YAnLJJ+kS+juyu8ZSKLnqRDZS+c2INE5SmGSa0E9mAFybmVWaVxC7HRfNWc8pcbQhZDVfgoyAN+0QcqKmSoA9xYQo8BTWPz86EkYmYZj9MyFv6C6phO270EeyCDeJ3whCK35gjwSh/EjaKuSMxLekDd8u3/XQ9BtA/GaqcPCPmDRAIIW4YcNugp2dxhtqD1XF1kyeMax1OccUztoXoP/qrBkg9hswUDQWqeTsqp13Kne3LEZVCszBshb7QfZ8p3q9NcS01YDh+8IufuKUB4bCXYRAKceQYWfAcpJHot1cdrUEFvqSTZXqYhcq4w1klLnFCpv3eCDGw8NBAgP41fBXZyCJ/O0SmqVeI7UXUWS6M0Si0FLqjYr+n+9KrIEEQZC0LFOTANgiPxFHzd+/9lGCiXVkyS2M60QRJLzzfkn3IwoBz00BLEauqdF3wp1tov5r5ADiKEzrU1I6kLTrTx2Ym64xNd0KkgfCrIVJ3VEUvZmJ7neLE3SLvJ+8q/jufn39pzUytwdQTvwtnKPg8Lv/06JOP2vNlXU9Yi2WrVpVbviQ1oe9HoeDAr/sG7ofbfhSW8fWY0dcX/p/vG4iBbFfMRShmY2joDfx1aAhJPvKcgCZjAWxdWQnIURIfk1O4UNGMtV2XzFlSBsznoGvB9fmlrxWQ7OjfkvZN1jw5pc916LHMVpAWEF2otukDbA+d8eHtEk1vRuCgfNWR9+kXqYihZJMSLrWvR8Bywdlx0A2RaAB6u1k0Mxn7BsVc3/3Ns78KDanDPHR7Q8cp5LFC6ECPRaKjWzomd5E7Cs2S9vTQsAdIIB3mteuJXeXMtzGxap3kZTyoswUzyiaJctSC0q4dm+aSw7RNluHcOARuY5Y+kbYZEhVVG2fOyI5mppLqr4l50L5WU2ZyQ6E6tgtNlcsZwpfi0wNJOTS6Tnbyxjs6XlH5Io0a2cfJKDoH1uvmaKatsPiQBiQnlH4JSCqVjr6zQ3q1FBC1FpBzrbGYP2+abHof1QEGdFM18xeYQh4cOzt20dmjM28WhcmEusemrUKZ8IR9faVfQxiMeLYYewCcIkp0fS0j1yW6AUMGQL/aZ1vwaPEAEDu9qWpvA5fezxggiVvjbbBE6GXezF3YIOyNm/lV4Sojw0a2OA7M1YmZOOo2x2bqSqss67iO9JPErmgej8HN09Suc3EgJBGMu8EF0oezUxgJ3yyAhovyk6QIaU9EI2LmrjnxkgAPMBuYgVLTzngaV++tGM+Xabss5lXzGFnyqyX+QO5EqtTaPZMrODqLIcKvN6Vjnr6qAvSViaVEdcub2OVrcw7VPb2G4mPRqk2KTWftzSH5uhoP0GX0BPqKnd0hVRSwltZROrxxRkstO0hPkuTw0z/XcDqQDlscV+UNaycNfwxpUgIGjAT0VCNc/gIm8BKSkhL7FJuG8JVMlc6mSl7hPUIhgz7VsR4ZZJZPcfHIPkl2Jdkys+xkdDOuJaEZ6u16UjREh5KDAaYH5JptUHqsGFnxuVnXqXYc69a9Af7GFgCWYLyN45XoqMyNiUqlbQeb0s2cFJFl30RJ5tuRqDqcBztEfhuscThXBX+J8S1Xim9sOuPgrhHGB2Qgi3SWMcZiAonsUzvW9orcW/OMrGbeF3Fi1UdRFCrDY4UKuSV/Kpy1rgtsp0IltQVEJxMm2GJyK3QxApG8ZWC5+WWQi3dvM8x9K6gTNKTRA72wObdgJTgTTidJLTTphHRgNmZUTHB4r61FdV4wEvnd/DL6AbWdawu30Ezo1Wimu9zfvWUNSTFy6cJRLenOT76BSw5pe/AApo8+f/zvjx/waXQT+oSx2Y+NzOUoEDXbWki3Q8pWsXW9bS7OwdzdiJpXc9biKFJz9yc1E+pOVB014B8Ab0UaPpyFpjnfaDXmnUIM/omRJrvlYyhDU9FxCBoEB5gSjo7P9Z6Vrmi3aXafoTlLH47YSP0bnQHresN1EV037cI4UibgbIgl7MI1fkH+YTphrZyqkYxz0OCPsglregS5bZUUeyYnre15Z+aC7kuLoaIXnmNJALkmII0dqEbGXC0hHd1fjhdHp+H0sXC+BMxKjssESdqdrdmz12onFmg1d+lPyJ6xGntW9jRgnhXwpxKNZWYLpnE6HbAyw/Z5AbdQO0Uw/dBndB3cb2B0cL1iIFVDJpAqX3hTLJaUO5rUCNi/J4fNgzU6jwwHdxdhD8SqYO2z83WzMWxFK1z953rDuCBY73vGAaq2pW8Y6oeZX140iyvcbHhBldd0L5PxPWf3WojVAyKR6QpVHYOndycNZR3fw/pltuDagJrq2H961YX9TYS2DvKwt5d23NyVajbUSVWWAKbNQpNEBVqbLW0KXVNX0jqZdZM0faF4ObfITszM0dL6D3BbEItDPr2ijqJSNSaki/7TAblE0L42q9PthtzQLjeAB4lLOwj6LzwW/6P+lSALfZo56rBG9Kd0sP0T9q86DRrjluRhjjH5TciwgUZqC2MyAgwnHPTlSkkyxXaT8T9nNSC8t8jZoDAi3EJ8roCr1O3LSlfzq9lW5q7MUtx4T8s+tlHvFIBudJUBUKuWNA9KbqaF512pVp3durmBVFAogewUisRQNraK/ElSevEFUatiIYcHb/OViXrXHJnZlGrOamyQrehI9h++ePTHR58/+4dHD7/84unjJ5+TUf7o/zz87MtPH3kfeXkdnCyku7pwpgSnxXiF/m6J4FIRidAcqpXxQgfm19D2hfORzOllhhrCytRF0KuktZH3LAHCJP2Yy2JcKurmV6zalcg1dblpJ2r8sVhv2A/zUfF5uC5+X2ieo5u0J82zOhwhvAvaWV8rK+4+Q+TAH6GnQw1ULyZuraJpcHVOT1xK16z4mBulx4lG3ST7JLVPqQ/QXWQZKIJ9L4GAWCxF+4kZx/yZyVn/SwW4RcIEtMnWGDLDtWOnwI6Wdv2HphjcbpIFoKKLSIJePYM0IElN9ix7TMiqtsQplKVHHiJzDeLiVHM601mqlV8bV4CtBX4fOBaxI5YvzOVR8TuBsMXT/1YxOkjyhueMQYRMV6HA+G6MMJTUIh2pSENKezgqtT2msgdCestgZffGqTZJQrZuSp1wo/fVcGPgflfxpZL+Ovx4SyUC87ogdxJl56yCZukCZO0Xo8b/Fwq93R8MwqT29oJ7xo/GfLlUvqqyeKjv7eBAUMx5qWcjkW2E3+5HcsxhXhKeWtW6VTvBiqW5USRYabllhtB2ta7m2WhNzgXUcESNlnSKthBXkWGpYudqYSegGQYyKVXjxFhOkECEU3K5AEJTK3g3j3eFxVe4D+5xX6FaMuEUI64YK4j8ap/auoYR2M3JKOaxH4mKXTuok2Rg1s4RVhmLwRtBRhUnrLnSNIzKvP7eoMhUefrt+dZF+sUTyc+lN590xpPAaKR5M0lVvuFy0Kg1tSKpwl/nSdDaEwuESJjHIYHp2c6qrSuj3+MMUTcjMMXBKqqjsmA0o61BaG52IYCIExO8OdE8KLKRrs3GnBgx6vSo1ViUOIeZnKJFdGauvTsJ3JFsNrQxWc8ZA2zv87nwRIQ6XAcG2hx3ouPed3naZieY59F3IOAwYKPcGa6aE8zZCgVRjkuqv/CwgbwN5ng3iY1SpJ9IWfsVkiFqYQ8ZZ/Mn6mzXyaNUzd3sPGS4lEFSdQjXojl7hm3tQlsUpteSrNpx0sF6FN9zw5OcXU+PUKSpr2JqPGOfrWip6ppLevIJGlerZoIwfJnTRDHI3ZoWGjIwER20+dthFXMkBtqJm30zdYlMjYkdoYvzXSH+kUTKCINqySaFxzE/bxdzQIeLIaTorlknEIDsf8Jp2RQZUjpopttp80cYHmkP48e/+AW+AMJgQKAy8PJsXF5eZ5LpcgUpB54zgr80pEbTiayYK5uEAfw1Ys/no1KUPoViBU5TJuuEtmrXBy593iFXBThyOIisct6jnccKb/FPjz5578tPHz8xRBtKSbyzckqvIixbnEjHiTWSAhWQ7gUA2LGEpvoyF89QJ0K72qXh0SzamYq0G5DhbRs00QBzLxAo6VnzFcRIzEFbLcadQQrhpiGtDNNequAG+uDP7h0QfzZXJc5KuazBASB8dLcru28g3Pfg0aedKYGuZ8sVPyxR2gIIcme3RpvJ2Rp1NlHLQhYQ2Uy4jAwikUBHDVVNynftYtGZGYGonxmx58bxQ2HPOmUW0uNTp4jrnaVpe6Ip19BzJbIicpNe/z3IPDjkJ+mX971f0Is+ViWw4IVfyBwywv08h4HQ28EwB1w6okbhgT73r0P8V+2K6nTvaSjBu5E5yP4baCKk9zZyAptFMqDMU8LcE3ofSJzX3bKs2odY7edXSUn5ac+6aeuwZNx6CkfMXdo28WTnV0lLdtBgm5UM4Xr/CYQEmUyQtYWd+MsHvzEIatEk3clDIre1KzDO9C77/YPPH//6EdOYtIG57r5SOTPn07pDWmrFvmmqiVVV3fJGSZJQD4BJDFVc1wcwy3zy1uuBpZJmid3T8P8zY5xLl/LbB188ePjs0Rcf06z6LATI6GTCe542ezZgZWmrgbNI4IPjEZD5bKV3YcVvjNNTvx2tJayRyKITnSEoAULL5JyKFcn88IrW0OoCZt3NuBCjqYldEqL6Fb78w6cPnj36sfsi//T42W89M2dsAUzp9M6FZZp74fxDrNjnVTR+8fizz/70ywf0/p8b4pNzOaAe/OFxwJugp4HfP/riN4/eefDs2RePP/ny2aM2iUdaergXdCwExueiTJ2ukGlkzHRCPEoghPet3OsVswhbouakdbMujd6BkI71euFS7c+7BTqgVAaMdp0wZKErinQ3E72d2EmE56zeQt5cG/MK5D3Y1VFMjhrtpFEeOcumMNcYO+sLWiLxi6HoON5BOX1bTD8YGAg/CAb7fBFH3H0zT1j8vivh3yNc+TcGUFziCoiYnVFuqgnvaQztPfqrzBsCotvzhCXe7A3SLXyZG+/TNdj/NEG5uiSuSLWCvj480Hn9j/FErgkLeCmKAWTk0VfZyEVqCWnZKneKr6QIICD/oy/ceZsPeGiwbCWUoHNqGIO+GertvPhv8EyJY6WiwLHZFGxU2JU1yZN4MzzkfkUUBAkJ4/4Aqcr+Ph361b4WEobFGnJOue4RF5MdV7sxfvzBz2nbXVnR6+58V1XDD4YR/9k89e9OcYMaPZy3P6oTZNnbJRNLf5HUv8sywCGEBZwk6miKi5Xifv/m13m3GY27xhwRQGU49Oz2tHOY8zzFnFglfrtMxYkIpZ8HCvRXJtBF0Hizb+Be/9sD9+/1v+ULbosOD4gGZ+90et+aOkIWWCFrpta8W9CFAeauX6Hf1eW+WawErNwlqLBJp9K2Whpp1WNqs0nL6vlK4VPwGl3EcjRTvpELOVVl2plFfaR51jDe7A3dC78dHrg35B+igIqAQAqpAVwzKwWzuGKfnamxI3N2nZRbwLyIm4tTIE6d2qUr5IlO7KZjMOtlczmvmAj09kjwWrEjO7VPVxh0Emgk/X33wh0jYTATECjDcqqZJsRE591cnYKy4rpwkISbs+CQMYspkv9q4wx0dqPx1tWkebrXY45MIOQT2eN2kmw/pI/U4bxaGrfPj0Scw497Osu8BCtWdgxFzBICbwwj7DSCNPXuiaE0Hel51DzfUwmmVb/cp1lAFK+N56Z6DDluoD6PX4g49e9MEaqdNBFs+YZCMr3+m+m55TR3SFx66FeXZP6ry21YGfER4aslcKY3qz1+pqaa9had1NOOKhbYJz5YyubiagqVhuzONot7ZMvImVGJih1NyncEsr6JMu7a2lti+OBdaIfgi4OGVNpKmxZ/aIENQn7+Tz4yQveHyFz92UdGbzDoSeirCxkAcuD5uWwh4KECmDkbk8RS6QpkmSRg2QPaXW7BtmFdRZEkLvHD0ia8NkIb04Zwwh08eqzWT9XRsVXf66CZ+5i0zC/Dv7jFtKFFwt7e87FpHLYA/WEGPxcrPm448esgJxaen7uBoWxRQQ63wGWrPtOp6fBVD3TwsFGHj9Y0abHQrK06SWTUP+2UXhdZkMDQswYy/blxqFABSl4E1c1QyNjZTXi3wlpD0CFFBl3CRR3u7vfKV1FXEg63SUN9gCLkuvIYPnRXdp7M3B6pn+sPcKFaMa9PVeZIsKl2oTOzt8/eXa2SIS3mOG1CsfPpvmCdaiKLGCqGzV29Gh937gnMQDAY7DHkOwESK9hyh3lzflUdjeqYn6RZcXQCg2c3Lo9d7FW7Mqbi+zDtuH0UexNAk2HHlzF8TUST9wpxCeUzDVr6PyOZNq+0TkhCWZxgKH+YBHfjcp6AsIa6/EFyziWnBzkMPuK7WzSTbZBg7UzK6KWIDU7FRobtzW5yDfbcCj/eTcj59m0o1ICmd0mSCK8nYJsHR/z7THhzdRJ/ueSiRjeNM9Hhp/LnBHjM8DQOebDHicSeLJhdF+cEBAWbCfuoZAbgaVy0ornu+N4o/Qa5wGHOTlXU8SRp8qI1fGUnL+zhMU3kjMYEmZRK0TlNwdGvyqsq1hTGDWf3BneBL/LykosIhpFU2JxxC6uS2nTTlcN4bWcxQzNvxjOog82ftd0lPEGvqG/s/VH/A5rOB5+E/CjZA3K61NHLUqqdAJkVJ2mSQI+ttgk2z4MvTPh0tZPMl/WAOuf+N8x4lgTSV5cwhZK1r/Ohe4Nh6dlHDwgIJ8UFWXBkpWLr8NVtQmn2pMSReZFNt66O8GuhYJbWwWNR597JlQw6ChJuLq+Z8UsRMirVTewULUu0tiV4mU1po1Xu4GM66bR2goOcV0RCypAmaa7zpz5lDSfsUt7avUGXqtUzAo9kd2sNXlxHOo/7IcvPDpeQT6+HDI9SooOtjtP/F8uwxU5L9tGlSuWtxjz0LOEiAgKFNRDmr43JE+kocTlyQyo5we6tnU7+Rw1xxtRkQ4CEJh5yLRLgy5EJALvikbpqqKszUe3S20UeY99cOpGc/3O2GhkjIF7CKMGfgxFnjODn2vB/+bV5caGsBtnGK29gPnzCrsMCFmEmJmpIEuF5MTh+IiEOuCDYvQ0VFQp6guSWlgoOuuvfhWmr95kErNtCzH+OfeJLMq7xPFBsbYxCRMoLcTlze9PpLCb2bkqNBsx7rpOR3HOo2+giaE/dWxhDrv3cWbsS8NeoBG7VogQ6y07YZyvmYUgGyJMuB0gilfQkTFnIpQh7hRB6+ODXD+8PvUwIFfxcxzJTunscS6aXSr/Umgyh+/rLF2hewRIiiOAOCldNIOrxyTPJqoLCGgex2dwVfdOCskiDDp9b8liFMuhAyLCJ5An6eoynrcYCutybKGh0IfJ/yP3f9TCey5/5ImemvbZvTm7ZsSMzvmfOHQoZC9abKb5fcj8CCNb2kXDytqlXOQxmXl6qY2zHsLDz94TM6AXExGECPSGL69ZcXo1HVKSBXNZTLsiVFIFqjGwqzdzJnJ364UyFRs/ChMXH7Np+2yl3Yu1FpZdLt5RkMqiAjImpy1FyjkIcDvLdOsPtpENfcLC0jFaOmRP+ZXPTnr1GBpPfZR9w5m/M6WnScHY6EbDSBZQBZk40qSfHhDFfoEpuk2loyhHhaZb0dQ5W6mtK3O2QISVhSHCnTe+yYNcdByT53AgPkQGR1DP3L7949uDZl08/evD5o8/+tZ2xAdId4dSTZdVXB8n4CELqXses+raZuPnqkqw4Z2GUprzdfhrBJTs58vpydkCLSxU7dqrrcNlx9Y5LoOctBcqpFjgVqODJIQge/wkLdkpVfX9uKtClfH2+uECn988r83EDvlbfyDoDTXFJhie5KNf4UL87R8hZztUD3AS4Ym9HA4Ph3xpkSOGOkWkSzZz1XXCZ/cL3DWvl0FwcNidmVRM9X6X43NA7sbbfut7W2T7z16q5Jm2rkYCMNkxYILkSu2azaY6uPE9sDgQRDSMj5OZcZQ5UbiOA/xWWvd4U6HSA1K0ACozD/W8EQv1vIBcJwqax4USm1XjmvxqTcoq/zgfvDQVBuys9lvgpRrsrBqiFwBTEnZzG95zIsKrl/JMWMg/c7IIAU05Phn4p1AIaH0pkVriuCjVCTy7jN50B+V6b7zYjzT0ke0pnXye6zRHgMD7vr0xFqCS8jWZ815A0PzN3Qai6w5Mi4As5kOW4vTdD4ItAlSsKuBhw4K12lVm9AgobQkzxc9rOPoHAVw69xVnunnMf3K7vcUtYjAJBGa0UkjQQ2A7xObno/VZtDFn8ezPmKFlZJPLr42o6ifbS2+tWbYvQLWQGthuMz0aOLubhtDkW6MldzVSmyOU/nWAA/qeauxXdo3irqLKujofbTc07wQE/POtHCF9dWiNxlEeunBI+0H/vBA3yoR85sECwCnmxbNjAAwORfVYhU5jgLKr619jlfX5pXiHj0DkpOqfL9DMMi8vK68usPiA/K7ENQpLkHK1t9NJeO5RSVFF+6BeUtM7WSDY7Swsmk0uq8yRXFPplVuhe3x0yq6/L9CLmGOTanReeBFOtcKHqF/bNCphQK5fm8XBnSpGmhkWEl64eHJKyd31HEv69vUHBW1zP1776fZzk+723L++Tcke+fKNVb74qGilMj/7xCjSyRxc5rxX5h1b5WKVOVbwuOWW63M+LK7vdglznCXrwBYyv83383zaDLXOns3MBvNJoG3VQsqM5FHmm18zzboqJnhel8pjX3BzZNePTunZhYpW2ALTBbbSHdUVqYTtDkLWyD2xvLpvFitwMW3N6iXOsCA+tFAT+IWLVE0ZWrRc+B5GEzt7ICSUoPoXIFrYI6c+o8xrsG2QJkVR4L4C7j9cFzrbqm4gHTRSsaJIDqnQw51AwgyKRXB2EfpGY1AxxTRLX4MfLVn7bldFNkH8y/79+CS9rV/ou0PjwYMIpkU1zdgod5eJZrlGqo9Q51mBCrm46jhYMDSX5fJmRPRonugLOSy2PgW5n9QznCtZQ0tnRzUNWQxxMNLft2NDxsPTJkObcmkK7tqqiGXTx0M/Ks+NpbAFOpPkLrsJIqXi+3WKNfuZSwf+MuEVqiX0zkzFnz9qAiwb5z7Qd/9nyWltoSJeptOqa+hP+xcO8BObBippJmallSGlC0yxQbiXNyoeqOW2EOIkH4VpMwbfo4So+ALuyDAcxZwhzoDzH5Is+9wTCBn29933YZj5tlcreHcz8Glhbc8eiSglAMinbqVjfqI8hY2V5TY0vqdQ5fAb8RNQgpI9QCHN5Yi3U3TQotTVMmNgp7AW8tDq1BKc8avH4Pu7XuRyT1Bw/Wp4FT2pzDW6dalry05BPUq3SuQSsPpy1h09owCq//vpCv9cQERTuD3Oxg04OkmC5FsMs3kMkoYTDhEBbm8RbsoJ6kX6o7XG6R6s+A1FC9uyPn/z+94+fdecCWNHE2tbBQauWRCDaJ531MF157NVWi3kv7n9ohIsYAVifRpBv6fwdyUzTXQc6HmLIa0tUs/8+a4EUUvrhVr2tFb7vjoIDvro6HAEzGUty2G66euLfH//2wef/Tv/+pv9+8J2HXzx68OxR4LZ5/3DwwaP+8K8f+hOm4neEi3XFrquCvnz6+CFN4ee/e/qjh/cffvrpp72DHXcIB8lMonPMHjqj7x5Y1lRm4k4fQ/hHA+GBgfv9nw513KKvz/CiEbgDwsyiP/16lj4Vr43U4btOhYS5PEoyUu+H+Jh5HvXRTY460Rvjfz394NFnj//4BZkyP3vf6Av2dpect9POYtMJ8UzjKj4NqSviZedtyelaUtXC3MlsYRzfVrm+LTM27SzsStahRxZtlUtkt0NauiUksNhAdaRJmZnKPX6bn57VRsD1pOpP32t/yu+Cj2luOz49QeK/3BzuG5ImPcbzsboBTvWEzvHjZoulda+fokALK+c96H3XIKogmUoTyl+QIJc8LNR/JBP6iBpWY0Ydzn8jyBEERktFO4ORhg7YCCUuwxLpKCuNazTtfaSO6MrskRfxJlxzu70zgZwXP+r3h2OTQm0NPjt6VbRkyvDU5iP0jedzIKV6PpbFz6AN0D0GZ2MqftneCTo2xNpKJ7h10mhLKwEe9m3K6ldlyQ0bUmYpwTRxaSHdj03YztAZ7yDGPvxqiOD1I9L76YNnD975ozEw0NtuOpPUTV29M/vxHz//+A+PP/cCojJGZk5oQtnJIMj63BjXdGJZMtwm3RhfwSHAuJlvZ6azJhJ8HkJ01VxFTXR/0HXdY9YrDZThENJIlbxGqrQRzc2GAvpO+mpM5Z0PrfTu66ukcIdK4sQPX3sJURGskvTBwYEXIQ59tLGoTyzvEk6d8PQQfACQMl3pI0mevUOBeCmz9hbqHXSMu8/tJuEmL6TJfiPTEJ7OI39pU3rFgGSmiz3hLGUBspRdSveCG5aRHhS8s/wPN/gJ/q46vb4kAgzJlTvu+0AzfPKDDvEOtT/YZ3iakKwpTwvqN2rXmPmFv/jpOl6oG33jz5HS8mojRWfSLEbUzT79BdHqqwu0g72IfWudIXvk+fio9+be3tJaxNMfroi7tZu60hBtd89x5EX14OkBptOhkx0w/ErAkPxj+bQrJfAy8a9lP1cmaCjvSn0R9W4Z3JMvnn3x4PGzpx9//uBxf+Buw5a9uRJ01xzH7jZw439J2STyK2z0jcVWc8GnJ2iV/J0J/EK8bWp5otzwdLWOYYD9Yd54Qbx7TWG+SYpjhBLyyKZFQek0aY+8hkT2ZsMpXUgOQXdSf9LgNphVlz76LqmvO9uKI4JPniQtcOrjkX0042UpIOGtsAdreaMB/z24EyvLNpIMauyETycC9K89N97uZLaPtBE6ukNuL5u1ZUmNk4FBULxc6wz6tU7Yp3VE5IPQxCfvybIh+0akPk3Pt9IhnorQbZd80/T6iiJk+JUeMzIyoxMTH8BCoq3OioI2I4ASs2p1OKbaHb7aOJJfvbvU+OHbA4AOLMVlADAv0JUu0nZOSbokM7a0v0Yigz2rSSmF9t8CeJNfA/s6tmPtLxBybZH55RHAP8+PvWoS3KoXD7ot0LPOnJlDFa8Lb40nyHRnj8KZfbPsmhpk9uZpouCHzi4j6i+8ETslc+kGkXY6TamSq+6jGifkt90O7BAhn/miaXxEvEJWDJSOLDLg58Zb9QsBLd8iD168HjrHCt1KTjB3XFzZkZOGVImDkoz9X7Qo5FfwokXIHmV+DmTAxza9A9nXqu6h6on0EPvtze2m56k/qrauYi5C1NfDOVVcsaMTqGQqrb8JvbWxOEQ/vuUrFGzXEjz7+089ESthahJOmSMhqLFmF+iLt4uLNxbl9q3atORfM4XTCe+j4a6KN7li6NZ2v+XV46VS5bg5seGmbnAlu0b26xGS56o5Q8ql3WOJrV4SVLSkgK1I350SFde+Jj4HGQyceOFq3EvzELUAqBxj8aLlMQsZ6ZnjDVJz40l3Or4A66Y7kbe3FUiN6zMBqzHH2RgnXIiDFombDenlLBOo4gs0BgTJfaDVH61BDFJwtG87t3dzQ42TUNbCIq6Zeznxj2QTqkMhogw0B+NLZY/LwUKZysi2DgWfZ+ztuFrA4ab3JRvJTJVpokAxxofj9cVj0JAizK8udQt5DgfTbywvdMk2Sw3EcSTNfduKX8ClxNoXSfPMskCL+M2HcrbiHkouA5BmYKqMEUjfL95kA+06fZ2KcysSJXSUZvXMHk7gqwVNmyQBZjMeN+cqgVZjAvy0s9IFLYoYylHVqVfshUXQ3xXXW41F+ZqKTZpnBQBs+pr8T5Vy3tc0s3n02prbV5UxE6my/LW1Helhg6+RkCPs5PlfzPIk4i88NnFxSMkryTN02sKcJ7s6jAvsfy/WzLUjWSFAT47S6nZSklNQqyATYX9S2uDIDpeUeyE36syKFiIE/oJms39JLP/u8L34iPy319vfP85/aTV0ONgVoW0M4xv5i5ch4ZwDdsJ5roOCWaSak2ajc63bTEkkRU3Fxc3OmA2XSkSUHRfDcmepf5UGuji9Eqyg6ZV4Ra8AQc7hkMwgpsvWqRFM9Z2w8gUSM0ZPLx3hDx59AjZtbQxxFBuxan9aBmyeOtO3RbpSVrtVQxpdSnBdp7bmrlW5aXyXljtV42Qel9paUiAJ8tuVUVpusqQ8HImb0B2ctSX5OtAcbL71XD/qIaz4eag/gP5K8fPeYEC65w3QD9f4oVXfhCLMr8owIHP9T92fD7SaaWCUInOMb2zLQKTURCdvnC9b12nzMOmsDSNuW5k0K1Ensmofrct46Xxg9bSyEMlcK4Owif8sNcXdhWi5rlr3D2Z2ON3Qno1MVBDVJ1wCECMkpS++1Cq/FOPLuHdZKoNic18800Vmk9e02wHL+O6MutKaQsXHTycjEJa6dlYsBvpzLy7HbwhXcOEMgIPv1yZZFcuHBw9H3M2yWEH2uTaKNO3qSOcr6bbvmpdPCHckS+DObuRwvKY3hTiFtI4YNf4JAfTS7UR0UpNveoy/JdX1C0MOlDQq50MLex7lytMjUg1zAvnRqqJbJYh7PXYEzhidX7GvEwGSFdbulScguvOi+RHqLaBsTjTVcaJNziMCDyhSAJdPocmlOpXiRRRoaBjoAUBsEdDF7nn93+B1iF+SaYMbasYcDYrRrbBSZ6iItRIaNbtEqHv2dZV1/70+IzQUbicxSlYm22yaIiQcVCtpRJV9bhaBOsifyB37WsJmKrKj5VJ4SbkrDnaD3gfSB4p3QxeBmQX28NS29QA4Ua9jGL7qcXoLzqSP1NsZoYNgixu9Oz3zFSWK4R/9/sHjzwOfPXn44NnjJ58/DdzCyj5fEc9AqzpDEFQfIJ1GqpvIf/bpx//j488f/+a3z+7926NP/uCLsnCFYSjYrjHs5aZr5TOQWo80w36+d7fZMOGIiqR+gBpTsCeCxqtTAeQTjx5JoxntPU2vGKEBnhSydwlmfis3n/aIoQ3jmQbAqrDsRCLgdCMQm16BgBRv1bcXrD56Km/TdIjBjRR9Ypa4BRD7mZD3xZf5HJpXp2Z+U4c0l1HTocsP2XCESJPNmIUHF7kPkvmHIEqddpRI2E556qFsHojbKD5KSBTntzZLC2xXtkBaQebn4qj/YHQwXSGbSicbItgqd2O5bmayresCxrEi/kvRK0wwKl1jusu5GtXnSmoO/NwWHr9Sx5HjBts+vaTnoDoJLkp5ATYI2lKOMAeyJOkOcuJcHia6iVVsV2fQSORekCELXlmVmFy0ZTon2BDrTW7ZxmbyLFkdkpyu+pJl2vJ6mco63L6jbxHe/PlbxvO5a181P3PLjsLS4ePpf2G3BEUXyujS/2iO/muE7r8bRBphsP/d/vuGSBtJrFbHGU9tvr7U7TWksBCjiizqtoYib+nMtsUxL54zf2LG9+yR24XcISnk7ruPmqy2ES291HWGbXeM1P794z2NRkGjcsVl7sI62xapBUcPTXq5aZ4WpGeeRjVSUyptlejdkIlmNnLIYCzWbuN1tJoeZRLVlfRLLxKFLmSKeCQ36dQX2ZUKGuvyiMTnbB+NtBrz+vbFImqAF+f8SMC9KzPTOoUxVR1G96j6hL4CrIRyxdxhqzaFRL119D5WqACV0l1mcoU+r2WA+rlprfH+3/3MMKcPAY4XdjpKD589evrs8ee/efjrdvp8E42R9+edyArZofblafclrXekRXHISurEID1qM3q5wgN+6hW47cJMe+b1FeUvcG/N0qZqzqKcV/Jn2GmrR/8/f/aR56mqpq3rDWTgmmm01gqYlWkVH0Gz0TI6FbXdRRdo7iNC247k7ZklEgVObsE6rksaVHeAbBHb2ujY11qQpSDIJEfbn0XuKUnIa58iBTHLQpNwI/2VtqkTnXEW1uRD0HPGTnH9eEGNHQDLjk7AEX58zF7FaXPpmpaee1kfmQsXUtqDX3nTQZaspJ3pFbJknHGuAswt4n2rqOHzsiPxs1t/xHV7OSEhkK9L/BrIeDKFiA0ZhqRaWVZpUgq9hjpdvSM5HSpGEDLOKvxcuhrQJQRBLrpOdtNiJ+BunE5Gom8rv8Ka1cKcjbVqk35/DUNG3n00A+ZZHYN/85aIesuVc9KaiHkl/AIPktYnot/sH5AiFk8u8g1IoZL+twoFFNiw2O4iGnfolfuIQ6hRk1cAohOvRSeNmebURR/SjtacHgghnM+d6NVJ1MxfyJhgbZcXZWRqc5xb+MWREe2Lq6BwulIT8k1dTccsIQnuZTyrkqtoV1M8QeJWyqW6sgonVrFBgs2KnlvZM1XlNjRz42pzU5dg4zaX4D4wCfxE86h53wR1k3mctbKnbtkek7Waa1vO4bgkVKPefIr23ZEO7rXZvfKbKj3mZdgH8ILFFWjxjV03uofqF4i/iU34G09KqHAGDSlksm6wcbihRuroLe0mu8kDJTENz0QOd+/QW1/nncUs8JUQbV8vmJUURu/ywbmXDoTfAvUGJ5mTqSY0cP3tXSc+BJol53BYuMCYleTQWimAMI2E/s48l67vq61ye37RbWlmRHpDoe3T0nCrSsjkDEOo7tKl7hRz0yWYA7Qa9OvSjdzPXG0Iw277fiKUSO5ZhXmwX8Zv8NwE+tnrNlCewBK91LpOeeOjyXHqvk5EALXjNScyYo1swE3JKbRQvrzGsCNiR1Z2T8fH6To4Jm5K1s0qgkKxA4JU3IRqU6J5XmOiAtJYM6hqBFXC9gEe3ZhAGjQzw+pRoklPMv11Hl0W8xlh5MPtxiu0lCAYVkcbdubEnaP1MhfLMn8G2BSj5zxGcCWAf3inCP8mcv133GkAvWa+isZZSYwT/KMNt8USZmkJbWnNw6SMED8fZ70ZRGdg2q02mU2076MX0u1JPAXu8cnHVOPYPppU6/vYgPUzWF/+DWBGZuX4SLsvXHR8ap4V2qdLVeoA1rSVZ6JySOUM2+m0SzTH2ww32EW5grM3JdNpp0+8d+m6N5DE0cFZWrrydwjqoFSVonhRJYS6JcwbMNcjaHieu0JL7pEd4ZMSJY04OVlzpQtNG1FaVpPT5kUMxHDqZDEAoupiHL850c2AuF9cggdSTDfRNrB/md/FkFH4mQI94D61aQhjn4eK3OQ2++ay1VxFFQmTqtsTFUKkt0NR3CBUCvPQZYjvZK/twzBZS9NrEkQHNmPJZZeSHWKK+1P4NYcoV44vkfR47b7lUIoh5CsA1Eu/EtGFiPukxghHauE/McxR304U8OZgr6gXVmxS6Y/CratTu1TqikBDD0C3g+dh3FEY6T3WSqzBYXM8rG03RlVA1PGNdo2iH2iGjI7v8sCZtXSUM5EgEFDnxGTryClfmJZQBxQ34d3ZG3MFVXHmxQ7a1J3HwIN+kQDlo1vmKL5DIxQOMMdpuN+QGRP3o4FkeI9E0zyaAkrt6ZV+qxEdvaplfXdbcxZ2hSkA/DiJCO+TIx3LiyTkRSDVbkhhTDrRG7pebefQpSQ9TZOPwWt2cF4OIVsBM++F7CKvhw2Su/u4pJABlyCy7pKDRg3drYFflXakilURHXph0+j+zd7k+BDIeRLQf+wAnqHiOtiuy3EolKkd9BRqlnF8NGBNy9PsShUNBfYn7fNL+qKzNA1FRWC3uG6uTuHFJ5ZRUMR/0qtAN6wOA5itRwnLmpNj1kbDqm21GosdZKBy6MRf5IIGt59SUsCDSVK4lg+4lAt8YzL96cTjycyCdWuV8TnvAnonMkR5LwgMx8gySYj981UakK6hA5NBf1cLIE3wxLDS3qODA/BM8uGglfDveloDdPDtlZZb3MWDD61UPruVKEJKvDpu1efx/WpE943LkbmBkn+aocyGtXJj7a1IFRapZulG1yyjJ+lJgkwKEJaxMtSXcLPcry7R//dkQbScboG3NkX2q1ylCgW+ihAkGTKCn0CZXZn2PSsnl7i0+SS37fVhZ3FBeA3Q1XYpKxBcWviZxRoZSfhv/EJnwm7m9VkVef7pbz7+H37vpvYm2E2yqGriU2AFzZTdhTM6n2QXciRe9wokfW3fXPk7BnZlE0+LfuTDSSiTzyeEZmmKM7GZAwNui8IEaEAi02Zy2EvOP7QTNdrDzMifpX1GEIWeTx9q+qaery5pC+Gk3UMfAiFJkDpEdEk8AccZgVLvO9KwGJdqmpEB+verS4T6JgrPE5tDwYB0OB7q/DwUDvbIL7RvrZVNeRA3L5gjS5pMRsR8wN5LB3Tyxq5EpcUyaOj4Ba1apVVfxydnV+ooSiqd42jYUTrJZvjAPs8Yvf1v0Nv09b+BNICFMmr6ZsecmRrSQgb4b4MkX0mtS3UkWFDKS848wZ1RlSujNlcymVv1iwCdwtdXkmReXZYR0uSIFdTdwJA2rXjDsI9rJGbV98z6hjPL5GfClCyynRNr19NOvq6as9LGnHOD2KWhfXisvrr2fQlRGFO2yUCwJYTlgw1+fsjqrJ1twh7hM9JB8QBZuFUnY07FJqUXO9kw0AxbJKHamecPPvnT06cfP3zw+Z+efN4ZDODUDDlRA8wAoV0dPqaFpAgnnecuHAv+AMafV5IT3vHjBlrteg3gLQ+U7daZcxrYSRLluyrY2zGC2hwWPCqxZPumoJJz7lx08kEL77MQ0PoXnKbjJx8FfvZR4G/++aOATQZGJRmQSHBAhLd25bGLEXlersqGr8+FhUZo4N37WswgRrJQETEDTSSc+5y7KdsoQDIBfbHp3MoTXOJn2V+Ye19fAjdFWnjVBUJ7PhqHNsZSScVX0ad25vpbxD30Dj7Jw1Mg+5hklHUdteoTIrZVnBDuFksu6Qfo7nF3fjVbOK9cMkFCr1Vd1KRQAX+zKZoicD+w4GtX1vdIk2wcbXno2gI01+mO0RcMtGvOnfEkOKNIqfBwvMnRa9CcNkvr9s0UJJK52YA05GEGwH+xMRdoNVbpt+7KoV2ePj/KDHIOtC8Sa5UOSCO4YjsDEg77ZtnMQm5B8c9duRPBdPpW4gpN9yYLqpHRvbWYYF8CskKhgTyQ0YSwEJCwbsJTvIyeEaB6hFc6EsHhPZS8m8l+Uf/c21BowvlJdiXlb2nltc7V+DKWAtmzO5kinDD3fI2BtmmYbYKz41OqGjWC8sHbQflw5sL98P59tJbj82F8dcy892RZ0KRMn5I+fl0pjHxv2uewd/i4fJ0fGNRQhqBaRHqOu75MkKuhQI9bm0L4cvCOthUsgPS0qo4IxfM2F6GkQDCfykhWm66LgCnMaZIqc9TFgTnSIp2UK7I53B63fDTuQvtehAJnvjNnQfcS1E0EpaUgGpvwbWEE6J5hPgDrNvOCseJrRUf7xcrtuNlDnNXD9Im8syCONSmttJn1NY+Da5ef2yNjsqM5Nou741aQWpD3e7i5jVf/6LG6yyKSBYv6zEbGDYa3K8qYu16LNLei5N3ejpsJYEVYN4vSQyEdtuqjVjkCFhpO9PZKyHUwtlbW9WwvlE1wxSCsKmmbIwFi3UxrAJMz6gfbOvLI+BkP/punDw1SFagpjp06+UNdI82ZJJ70l8FLtrzR06bTkwRTEhf2aBW9fCWJs3ElQTuzUrDSdXSqcTNeRLKhwMHLCmWie6sYBW0oN5rSORks7mWFuwtfzBleGijaErsil0+8FgroJuxLub6jR47OgXdvBBDNCgxjPK3T7TBloSC7hgg0bI5799ZNloStUl5N8kYRVeeEUOQJjS34WgmxgOS0DjjK3Gdi93qz4JbffItU6b6B/s4gDvsnhHPUfePoGjKBwvdxoVBxSocF472ff/Dxez//v5k/pIJOTtICibnNmY6HD5ufWFk46HRfjtoYmaIE0hF0AU/YBUIiU01RLMKzg0POHG2QNdUK+4JkUV5XtPYiNCKwkGUPi1IOQ0uoU/N2a2Y4uiS2qTv3aT8E2z9uf7/Fsj28gf274pHcf2NmwAS3BB1ES1BNyqxbKGY95g4ZWhvHauhDW8ksn8sf/XJQ23zyeUd7TqHEA4/J1bVZJLkaR40M2AT6DPNk22vrZi6vWbWmRrq8Kw22OcKwOaQohvb0Ttqsk/mZZ2JBJK3hkfUaN+xM+Nt94vOJkhmpW+VSwGokrG24jskAA08m3MdLyzjlyVWdCXPFtuaszxl4EzHP6jIl4DTnxnFiE2nnwpTQz9PNnKVV83QC3W14iCo10apfkrlAerJ1U6YLuuvUOqW7dsp2BTuff1eghT099LuGeGoAbYo1c3kUfwj36Obo0nfVTc/gr7d7gMoS4j4d+41mayiIbmc1XnHQ0EsPVVzaaziRVXob4x1xqLDfpL+zF6qfF5VELcwPdtEYz4tbGOz8BbfY4mDq5mmrPibpfNhlCzsg86ERjt6ozSmrtmUmIvpNslP6zbz2v/JyyPcp1a1DUiETaAyzASvKXsiq4004m26WyAImMfKfkcnu5NDzwrl7sFiyONFDJzouh0w2cQf/KAhql9d0NROdItrFkzPqeFb8iLRo7ftpM1173gss5ACR7PgeR6PiZHETsH4jMEj/DoEGih9tpTVTuBm9UBPrAikJndMFOJ6RPXNpBAYL7ddUFH15jutub6BJEtsycqYv4sZdx5qGBNQT8WxHOyq7lCOj0kyOE1rotlKx3QNVivs434ZAsOgQbXx9l3PtN/PI3OLKNhFTt+1AFyemJUmCJshLtX8+d21IG+SAPEKcK22J59YtPl9kxiSnPgWgXFw3yzcow1saZdcP7b7rBYLv9DeuW0SzKk6QA8pnZkudheXr7+03LugE07OFBcrJLRBo59I4bnHMIxD+HHNik/76ugoBNGr+kSI9h/O8Ohkvg8ISJh5/3aCX7NeA+LEDAgsC5uIwSNNT7PgIDULIcRsskqn0Dtg00qNB2ha/ZlYJetHKaIDlvZomIObSlapWoZ3XlsmkNnNXqA+bWIW9eQzeSlTH9oSYZUdq/6+vnIWYy3uWaAdyVq9IbKFILJuGR5idBfbYjj0S8Sj3NHMmZx3Tk+jnQKteh7Xr6nrdjhmNZjeR0YzOpv5+oJLLQntLzoU5sWFxErI1XFY7UUkZwP7k4+IsLSMmsQqBA7bfmSi3he7WDymzKPJDNyKbO3KJipm5QPwn5vg0TZjdbPpQeuaUrCkUgb0gg+gdGUx2Fv5OycdxQwh27csp0W20X9w/itehw7E6f2L8IvBTw3Wwam+m1JJe7ogwlBZc3i4TGacPf2JGJXXVk8oskDjqlhzOFyTpHwTIQzs5UgYsWTsQiDrcQk/Wy0vmk8uTQrfXo6iRYqZmVctzo7gskh+aebUzQv98dQl6++ouv3g0NNguShfiGl/HOKt2jtShWwdGEuRjxwjfJJDZBNnM9htvsPZxotUhcC3PIYRJbwD3RzqDvPzJlLV7hbYXlTGs/CQZUnNSCaQyEzqEwL2DCaDQc81Emk6ApC+9rlwJeXKlVZ0hG04DSxRWzI7RfEtaNh8e2f28y/mqzg7fOsNFUKJKjdObsyBZxK9cBNqNf7CTEFknSnOVS0DItFrVEXs0AeVBZuE1KJJQG8LMP+2WbzgNLCBUsgbiFnZUe3flVukdj2FZLe/vN+IlKdaN+woveE1CX/JQ4DGkZ9A4aofqaII/yjJ1rnRhKc+ToNHHSIopYSEs0+h2wfHMRQpdCYc59v4dHPhrXrCxeI3aCBwH+KyKneXz7WMnylaCbkSTa+SbDW9p+2K1Ci8E30juyw6BAG94muV9Utdmgok2xyMqvusRhz1PbLwz2G+gUV8iSWpzcQc0tXSjFmqFo+ZSxK04SKkxWp9xK7FrLY7R93WsUr9EF28/425BthrIKJe9KBWe+FUjlQjTV/qY/O7fC7YFJDcXRivCmZQRQhYjqsFn41Z0nyS5Z1GAoDl+TpcF0Kybpmu4DHNAvko/SWwXxi39Yf4CZsL6KSkWQGAUplxBrzHBOHwDcmaYpVfdxMwc3fuKiUmTzGM7jUpJLtB1SNVkJhGrieRhYBaW0W+e5Si9WqsO8w1PbGalQ6fcB4RjZG2dJMwTREi1VqUro4dMx4XkE/TQJqApmxzPy9ac6A3CgtEZFDJmKiy/yeBTjRG8TmyTvgF1x4WlCKegpDgrk6w3DU1+sibBZOxosnVF+wm5aA11rCat8tGZrkjr1tzPzDIkc0WL3zQBA2infAmIXBFXWJswS0MvMsb4kKrijj6zc2MwgPnGZA8aPusERyS/CmR4OitBY860O3MWL1p1MHK1WzjRq7du5jm0VhE6M6zS7JifKxXY9GCM34QHKqzQaAusDYBo23iCE5dtKK/hHeLR6zkZBvcNmk2KhEGz4aMJv8WUYBfZTosbatPNYdmkEtYOqtsBEmsz8JEdjTBNLowAz4j/88rGkiHzZ9K5bMzxYkZfS4cEyXj3SVcW0KD3VajA2P7/23vTrraubFH0u3/FNjWCpEKolxBgzIhJUskrpzlxzj2VuHw91GyBYiFRkjAQ4zfAjk1jGje4BRvbseMuNu5iejxG3X+SQg2f6vyEO5u1dqMGhOOq9954d4zEaO+9mrnWmmuuOeeaDavoSOVLELF2SNzH4XZ8vZqfpArILZ56Vhh+zuodaXiyc/g8OjkMOSZQ7l05j+eqhArV3yaab9BaAJqPvkFNGMXLyy9Mwm9jjDwU4e8MwaDw0mptCH0Ibo+w0oiszw2h06AWJedlCZlT9AIiko8XWvZu3ZhGAyW6PS++fg0yCjL0r24VZl6y6owyD8+AeFR49BYNDmde8m1sEG9c2RCGfDknx/FS/u0aZ1HKT92m7BGjHNa4cH0VJCU0OH85y7WQdxua3PppHp3CYUlOnwaxXqhT3QHdopvHI5Kwjg8h2nBcAcqsih4Qz2q7ruI7Ub+CKDD9srhwVUeEesXtJvcZPgUmn6AB3s0LW5dHDDHvRCLvueJ94HIeoe2xJ0CeFF4PsGDHutGhemWhcOcXOL7QJ3Tt9hYlU+GoYsgDPruGNtqP3m49+gVEsM3layKQR8l9hADiau7lEtLJpQVa7ftoeGEOUyugNsJLWgZyFSWFLwuytVK6i88V3ozO3LObhcfzvDkQucZ+AuqUH33LTA7aRU9exuspkK6uSDInqAPfSBjTnXAz5Dj+C4atm75WmHqOWloKC8ENc4ZF6EcWJgx+MLxJDC3efkxexgv6/NgyWvZz7Dng5KevIMrAQpL9qZMVZ7lnQIfRUmgEPcrvvTbQaB1qdFP/efjdXRSCQGHqRcAMdCyZGsPMWmvTpc73/z3/+K6JrCDrTIvDmpT8zJvc+GyD+9OvUL9/ZwizFc1NNqAFhR/jdz4czk2dQyXIpYscYJfafLSsuD79SuEL4M21C7kzq140Uvx5GA2VR68BaC7l4798hQRekjA4C4IkpEgFKNtK5lcW+G4Mw0CdmWQbROX/OqRwCky0O1ldAaLxbuy8HxkeRdv7nGwvP4T+NnDyEYmFDX5niC05MWD5xBU2LsTU9mh7L/I+UezS4uQCcgm12g+KpMVa7xxieuv6w/ypX+DwwsmBppAtGkXry+fXKoDHqRDzUxP5m6cNki3z8ivz6BHy0y3MrjA2gtEltLyEAD+puXLLr5EG37uCF7xL08U3rwzJuO8h6pKIRVkeKfQAp7a7No8vr83rSfaQlVtfKJ6fECVgUKsXMWHXxjhUE4U0NwyRzJaGQS/pkXIk51/c5qswjJem55p5DrIhmoI/HC7cQNeKrSfXhCnywqRmRiuNicmYFjlOMqflN1vD90VPG+OsMEWZcPXX/Nyv/L448QYzs2yMA+Bbs49rJUsci3brMWa6Mxya/AIlDkIdRiNGIOYCjXvVpZTeIOan7qIBBDlE8LFcuPUq//pW/pRuEFW8fiO3vIrxDN6uFW79Ulw8jbYWiEtnJvMXZkRY9rnHqFXZuI72gOxptDCNadevn0eXPreS/wVTl7r9n3/190UPc9FCBpm8jbt1TAR8LE4tKmgKSlLZA4zfcGGdz2LW78AkNrhdHygcvHlzaab4YhiDVRvsUHNnX27NnMOeCakNU7V19ya6mYwgQMXX8+RGKoJvMPRMFTGv7pszxBnWbKdmTCDK7jKc+kxE03PjLR6IIiBrIdqRs9bWJUyXVuqyvHUJUO8ZnKCwhJjJauyUkwXt4oOfchcvkoc8TPPwQn78Ku5RYBWhCBqZYbBlEolhUtafAYd6AbXWGz/nFua3ZoecLFzkLqzlzi/ByAvrj5z54YuA7JjobOm8c2v5LXSM/l3zrwoTU1s3Xzth/4Kggr5WT8f4lkgbAiLG+mphdtSZf/ESTm4nBrZ/fRd6RRMBNHiDzbuyjNSFhllbipHHJhKHZpEjeDGYG13UzUTElDYp+av3mQqgd8O9x1v3X+QuTnR8pBMBOOkKl95wi8yu4R4HzmzlAQjJXpfLiWI3PbiD8JT/9VJh7RFKKjNA0s57oTKGDn9yDbglODLzE2NuzDIjon1TPBMyHBUaS1yzqfn8let4KYOmgl4X/uv2uKSJ4budHUG88+H79DMP2Y5DpEF5doM0LJh2ULMPgmUHlou0PmcXMcvs9Q1O5Zo7PW3lufN42KoAIz1ceAP/sVk6X++MnkU3dzySXqxt3f8VFeqri7UylmiRvHSGuUQB8splCg0xXljRwpUarUuFa35fKp2INnaHehw9yU7dKXGMvapz48BGzvM1Pcc5Kqxf0FKEgzAsfNcp7yKSVthAK0uF+bvIVhMA7AhBIWDMFxia5bjQdmPIgfX8w8f5qYsyEOLlt2ggdH5SHHcU473w5AqUyE/cy03Vpij9eUKBDQYHGQbemH2KxHZ2Y+vGeXyJTocXZGpCOuvReOynh8jgP7uRP33GrEXlfHjADL1eZQMLPLmvb4CAuYVmzecwZwimgbhxJf/razjnnMWJJU397ET1+Z2fCws30ZL85mMn1lm+nLv0ENXrWzevF58/QJgeXMzfuqrlmQW6WJhdwiy0l37mr7j/X2Ng3sK9NSe/AgGu+PiSvv3yc+ikgQfq3OgWRWaE1UTqxw51dOhsLt/ZXMGjtzi+mDvz3Jm/9SS3/sKJF4vj687ctddoDLWKgTDQ2Wv5LbqzEcpS1IRbN3OPzsJ/2lUQ+1SiW8/4LzDX1sLL+cKLV87C6VFo1UbS3wy9v76evzWHLwrnQAR6De1jVtWtS7P4jj3nrLnldTjZ8UURWJn1C9bC6ggMhZoB2WnqRe7BWWtxajn/6g4VIrc9KLRQvDxOhS6N5hdmrPnrrwsb69zXM+wcE3Gcf2UjdmAlN/zGyg449GJpMv90NXf2PpbD/lcIalSFYdOn1oFpsLHDKtupWXMjs/nrb/AdSJGoWHoKo7s7lXv5yMYePS/QmA/nm6kB62AMc09pnBAlhVf+8u3Nt1drSyDJpo9ld8PsfsCERHKKdO0NgglmjV99s7m2BLwVh4xCH8EV4qJWX6Of1ZWRwtgyLsL1h+h7Oz9l9LPD9zJuBmHYKPrKvvxF+PbN3GCH3PwjwLmHIAniwY7ZoIcxB++dW7oUunGmOHyNTbkxpdaZVR4Aunvh0mpui34k5DYksb9iSPLi2VcgYWllC3ACsNOgNeDBgrVdxP6ksKaBKSysAcbuJDr7zzXMKJe/PIowrq3oPgfFsQUvjNDa4HYEPnA2uBz+D2z/XJ8rPBzKz425XfTJ63DBJzf8S5+mJ+GrJ0iffFDeSXXxE0jlmEEBxWpUV+TfoN4dIAFxEkdB5HsSFgigDfihPg2wIUDNexyeDzgqa+HJWz8ssu3dtFN+R5O44Ti9zvPpZCMCVvYJi5nCQ1Rp5ucWUDQef4tvg64GNpPKT9zJjQ6RWCSVgOKsA9I4VDP+GkEA2RwQFKlvReMGIsuyL2AaDh53NLP9rQnN8d5zfkoPPEcbRDiUGLrRws+ByLy5tM5YD/8CQ8L6dFn4HJKa5zMw6z50WZD8xERhdRQDa5DN4ubSKmz+vy/i7ebQEN5tr/+Sm7wiCCPFVdATDFUam4xq90txYZj8bq/lno3lXw9zwg4sSZRzcx3dZKHNIOp82HcCz2PkWn9Zwx93Ryl94wT6kAFzsj61uTLFIxEewzdvcYNo9rFxJjf5Cn2uadE3l4DuDQM+aZMMzeZvLbLCNze3wubCxdcP8ivnheGzWIbalNjLyKezRTEjl0ArWFcdrZ7RhQUhV6n8ZODVl5Y2N25jI+euk87mHNp44DnGd4XwdmS1gd2YQDohI9n8hSUM5Hn6UWH9BkcoyF9bg985YFImx+FNs7sBhQiKybO5egaWMP/0J2AK4FTYGh4p3hX2klvX5jfXJjGm5RiI5Bc5cw2lR5vgGw1+0+T/AO99qExh7FcQhoCZxQt5qDK1yKLQ1tXHIBZwBGkeUoM7+IETzdcuXizcf4qilu6bTL7FIlda0AUCMl+OOGFtN1ennLxMTk6nS4fP+YnNlSd8UYt20VAfgDJOsMhLurl+FjgHQERh/D0+tLk6iXd6VJW3Ts03FdfoVJIYJGIxgkhDtCF/8xSgT27pFDt7oXPw9EL+3Bh63s9eRL7q9iQZqV+8BPSNI1ObHC3F+XEJRKbTwCFhuve7z3MTt1EEn17PXbzMcnNh/hke7vdfoc5kfg533evZ4kXsFuMoTD1ncPBi+uk19KpbwpDKGjgoULx+ULx7jpNDF0bPFqZGgDx7XR8wjCLqg/sDCr6L4QjcJGFPNEFjHR9piDprNI4Rpw4NjVTIaPvLh5BMfP1uEgrGBEW1L/PfxHYXng3lr13S7xg48wzrRYm4z47gcgC7e+aMDMKwIrPA3ntALtC1yRx6x2bG3wgBxX3QAj7AuQOof2mjAEwx2j9p+qxRTB2VW/x5c+MBmoeh0P7rP4YmZE9G0+Z/DE1q9mEaBEAGCqvXgE9QDv2PPykaPLkXL/IvX2E2xvl5nPfxt5hQim+9hHRC6ccAqNMPSWYa5wxkpB65g0wh2SgZDSxZxnIyuXFy204UY5bQ4QQtrMnEiW8mgDhoYo8mNGJgorUxp1B2b66uwpGjhcTKzw0V5p9iWHzKdsl72ilTFZ1Hz7S3a8DwA/cPKM0Of/m1GYqGOU5T9uCpjH19foEMKyZrYirPjwlU4V3PSinAGVas8+biFCnikKRbK8koUU4lmc54FEApPhjDIIvc4soNTnOMFwJzD9klDCeCQsKgqdjGPOmVWddm7JTjNyuUnnJc6NHxBGYb9Mk7GJdr7BJqtA2gFVbnC0+XxS3C0xlg02Fi5fUUtM53jcgDnJ0Bfn1rZrVwaszJUUJQB7l4V9wj5J7+Wjz1EiQ59loRObTIaBu/bpwTnovkDopT9PYZZgJfuZsbfVTbpE8qGL4CtuTSI5AchVMc0qG1+zBrrDzgvWoig4XVt4W3d/ILF1FRRcFKCm9vb726Jcg63ouOvikCZVy4CNIoUn1u/+y0uDS7+7AwNVZYu52bfMJBTPSYGbip4IR8uZr/cTS3vAbAYfOvFuA/IZij6R87qt25D8wyhsi7eFrYM69cArHHrafWuAFYfA/9d2S2WMov4ab4gWS8LOLvgJR/doKj8NSKrqT0nBa0lTSVTpj3wuhj8miZnsit383jDSMFiYdXHMkYjd7p8lI68BNy8n0MSrsvVvmW0sm3jU5mXDgCaH7qPvvmcafQFXQqPFuBjYETZAIZgOLCZZBwTDtgaQhOCQzif+c+tIb3aeNsDTKr0+eJK8ZMzjyiBoRt9HFDbhFVzOzvVFj9kWMJgMRd3BgDVhBErcKPz53GBOOEzvfmKOjNojZmeYEzc78wcrpw+oE0a3swnju7mjv9K90O4V1nbTd2qwossVPBy6W5FTR7oA3CNg/mw1szVSUainnaaaiUVh4bgnb456UX3BoF0R+jSMCPma+lRC0LGjklp3v9WNCUUvnJ+dyzdXRMmcF41+90subOPEFMIeUi38tPbN24juEZb97OL9MNkSYBk8YOuOWfrlF4GuzEojTssWxrvDeBCROAly7cv1V8u4yskrkHgwETwLH8KjcF59ccZQud4vzCMHYMUnmd4t2sXsi9vlKYZTONCZhsvCS496gwdCG/eg5kbLxGefMSHVlerGGB5SuFyzMshAv3aWAXRWJE1HnPPWejJuIll98AN4iiHTm1b13EgNXcYOH8GPr93NQttnYYuTZPdPF1oXBOJmA54MboFS/QpKYwdhckZfcnsHwYt+vmY6vb1+JycfpUdJEGtHD5W7yurUeviqPLKFZ7PoH2CuMLuYkVK+qpzr0A5phDzGDUIA6DgwW9nxRf/0rX25e3rr6GF+j+hBkHXqCuceoM3qcsTOev34DKHg/0io6yL6+6UdwGRhXaN0WZ2WG0fN/F84lJqQXCyCMTlu7J2/zt0fwduogefQOPhQfXgCckY9WprSfXNlcXETemkVdkf3NAfMANa4Pf9cH/jSHqbagnJbMs7opjW+nBf5B/uFwact6y56R9z4k9x1oUS7g3noha7EoWfpscR1E1NnvNYt/Tle1OtJQNs8rGwUD+qNVBuSy/Poe2sz8NYXBUIL9s88Fpl9kKmJ1yUUJDgWX52vazui/TE0oa3mVDnXX78Y5i+icMqkj5MPc5sdB+ERr352HjN2A68zeH0N5r+jwKZ2M/AU1kBzw0Mpl5IfwWYAbJlDc/tah8hPatxoGQRgaxbeZlI+ahBuYMAGfq3QhCAia0h4UDOQ2vzzm1AYgO00KOdMKHZrcma2rvbRTp/HxufB7ETzaEw1UdwWhN6GHMN7Az8DE/hWFW2X7KTQHQZjURkkVrIQJ7/LKWuKhjUVgKwSaRF41kAJKnqFj+cYlBMmK5UvN6CNXR1CPKNMGLMXoBRONqUrNRZC4RloEmFRdvgqT8bmLy7mTk6iIyTM75J0aBWJOVjZLxrrBWbAVaCzFLGDDv3NvN1SvwQZhJDU2C7JmbOscKQcxqHvBLHu3n4cLMQ5QHaDuhbaIwTkJjq9yZc3wDK/KAD18VsvEKfFoXwgQzL4wb7zwQ8+4Vy31t69EvTg7T5YE/pG5HHsvJ24S797gYeblubvoqsNh4aTR6M/fgHGYWBh7z/I9oakNWPHz3h7v9zCKaAObHrzr5Xpr0cTfx5nhhAevNof8RWo5eWS5RkFYaWRU6hhpdCpMEq0SEkEgVe5s8vpCbHMnfXiOlJJsYPfpl69bkzmdCfu4xBu9cGGazVBaaNlemyNT7Z4UZRlxh7hMIEJAhrsFbgJPWIHCEwWdfwiGPeuMzJJ7CyXUHM9ujQoLvboUJplwRXAT0AnslHBjZPuiCwvAjEl3BWBBM01CMYEQBMnr/KhQov0k1HCSxeKZLnCOkaBeH3/nR3Mb6bk8RPL6WV7kFYtyZ237yFs5G0hFffp2//PzPf6JFoSn5+C9fvQv2TqOsRvejhLp45X7vCrBJBZC45lcKeDzMuT+w8hX2b2P3WPcPPATejr9Y0z+46SSelYAVn90BZiU3hMwWgIYxFS4No+f6sxtbd29aG7zOBrfH2eDzw9+gy9kQcLmoOttbT5wC/heIDIwetzpxhsCysceXxtltrqD7jbBSBPYA/YQm4LhCqW98Nrd+cWsWvdqQk/F1KR0f1cS5VJwmYH9oGcUsYSCvH4H9vrd19aGIEoRyyIYMt5SbuA0iaW7y1ebKs/yvaHWLHkHUAqX0mGAHIb4VbQBqjiGa1541oE8femqtLeOJVx3TIulQLKuxLBeFPw7STGpxt8gmvEgMcZu4NXIVprAbOPFTYxim5tJGTYzfP4bGt1anMFH2lad0MXtOE94xgmFxAT1ut0aAtJwiqUeYq3NM5vu38s/eonbqxan8q+e5mz/DTADScbMYxwr4yEtvCmPX9Wbdbqfbr/nHOPOjj5HRoaQ2TkRRZO8v18q1IvBkAYZKpo11vRftnq/4+inqFgXk5BY8T/49OpzCzu3ZudzkomH49BakucK9YVScwSDvzJiG99MptDuDQ/jHcb0ah91iJQswyBRz69Q7EnYQxDHp2tq00a8MSd2pZc1dTGGs0jLGbTdhW7NnkW8zGCEJJdHobPHSTVJXDsu7R97YTNbEOS4oP1J0vh1hyi8M7oyXZaTeYv0XK7lQdSks4kUeEYqGITRXmm51ggM+wHZUZADe4uv5/LkzpYfjnpN7jrTuifUmI5ibAYaayqifhpLRcCp1zGpTTuw5HkoryVRUzShtSjQVcfytV00PHFITaiSbSn+YSFgtf1AT0UaYnO5UNJSw2KC1VFqxYr041HG1wp993IQjoSY7s13wpqHBxq8Ox4840mp36rhqhZrxmGLNpnr+K550HD0KzX4a/jgTQSiy6QHlBPXPhT8+riazB+OZrJpU01bLMXUgmupLInkoq92qnFQioWykS7Gq0NTJPWVFAMpkbyLRCnNxUp+KVI+a1GYinoxnvwmF/4ywlALZgZRJqa9XsgM9aiqmlH1z0Kx+jtOjtLW1wakp+rDYti0sZwSH3almP06o3TDqAwOfRa0W85wjWCVL17onrWZ700kcFa5Ft1g/zl0u2rJaAAlwybod8SgUMDeLrzPZgYTqiGQy36j9WSzRk8rEEfaWWLxfjbYC/C2u1oQay8KfNGbmgL/hVDab6oYfffFotqsFJdbWLpU+0u8fGuPJqNrf4nH7mnxBr8sFVUKRY53pVG8y2pLuDIesAbvf7rW7HEGPrTUaz/QkQgMtsYTa3xpKxDuTjfGs2p1picAQ1HTr972ZbDw20BhJwWMyK1/3hKLReLKzxe/p6Vfc+I/H19MPwPU3ZuI/4JdwKh1V043wprU7lO6MJwFkGDVOVwgW6Lj6ZxixXHplcFCxhLJACyyGDQPr8nmo58/qwCep9MGBtDVxzHZC4ZlXEsdgtS1kamVpF39brPwW8BdgCMF7+Ut+iSdjajqZgi/yV4uFrbZgnQGZCbxIb/oQLoe1As79Sc0eyoayZajWXqkU7PEW2BStstWDqcjXoT5smbsAtKYfDs1wy0YTIaYpqmY/TA5AcWgR5uEjNQt0Adqwak3ZoayNC+NMwhwhInK1dvHDkQAgrBg9Kr80Xji1Vjj3YhDVy/BHpJE79Uvu2ZNBkeXt7Ezh1NggeqXfPpVfugPS/mBhFaSAW8Xpia3T64OcMgGPnauYZSW3Oj7IpzweQz/+nJubH+QrAMzx9uviIJpKP1+nvFyU627plNOBmQb0QdgMi2Gl9HNvzmAWzJUbg1uXMUxBhQraulow/Q2uHU1CuPNQ1gVTwIhzoBMXQbWWopGYKlmpG6nvicRAukV8sGfUxGfRFp6+djGL8WiLrFiGYkc7AYGiGC8PNnaLpSuVGICHHovNnukNH0hEoTGLxU6pdYD2qC2WUG82ZbFjCmHjc6Yr1fe1GkrA5ouFEhmVX6R6YfQt2XQvPx/qDRs/Q+vysTejfq3SVqbHRDjBjWdg+wFzl4mEEmqL257tb3HZswPwT7y788tjLXv3WmnagBqFsr0ZHFzqmKW+nl+mjv1nOmHDovC3xfBucBCGBK9xiluMDcCHeDShWuw98cgxgoDhwceOBPyTga7x4Zv+LEzLScN+V5OZ3rTa0ZumxbPCUReBIcHxZDuxR1ForY5pq6uvZzecfbCcraJMpgIKdB+jz/GYda/eKu6/TOnA5Use+AnADgfNUxuuQKt4hE9tWiH5EnuiJloFjUJ6UkOfsVginlQtxr5oxoydAUkw9yIqmbuqvX4iFULybcFJ6Umr+IizNQCTCnNlV+SSWNNqhiafxwEnWaYjlUwCHVKjSKqqLMXetjaYcQkbVZewwdIAxkGzOBPwp3z28SXPvrEmPCPhNFTkMpJg6iWZPivlfXDZWCieEOVhSOIowu75+LEpcBr0Wanvk3aA1YCFrUYWBob+X6Fk9pNEqDNjzWRtzM1l2g5l0zCzVnhVX5/JOvhyxYbbRWMbTnS1OIt3n7BfGF9dD4pgwvyAXk6ri+JSm6lfxmaPUi2+ohMF2WeztGA3F3w6Yyj4dCZ393RJwZOlA8Kpg59q9MOsNRm1a6MCGtR2+EgrokAyOjgI/ziO9cFfKCCOYyghzvZM9lM1rWLxPdYP0+kQkM4M/YUZcRjvnG3tJS9aDh+xOWC6Pw5FuqwaBoYySPJPiMYPyfml12JWAS6CiMcFhWy2E1Q82QYPDmBw4sCNnbDYDruOOKB6Nywvrn2yvj6UBFy1wCFlsQnIHT29mS74ZmsFjhUaP3zYwppKi92CMSIsR+yHLawIhTes4Kd3rBWlUiRg0EvWkWLB2UvaO1KYUsHzU5YjR8rHnI7BgMtm73A6BgM4gvMmflaesbQ2X5m0nK60mCx7srstk646JXuT3YODUETOidzBNJt9WLMbuX0rGQ9QMPu/Zv54GOQm6xHr4f8JEpLtSIPtMP118sLsBWCMrSRSkf9qC/Uddmvd0uuueLbNsIZYCvaMXJJMqls1YETSdkJygVDOQfzul7ieSHga3VAvqb2kluh160mGCLqyAbryOsM8uo80JLtxb4v/jRht3h5fxZMHQtFONcObw94H+1/MdBhJLLaO7xxd9fVOyQUMxtIpYKHTqeRgCE63RDw02AcgwChhow2mQseOZkG6EnsSpiAetdnCDW0WDHZgaDIKTaZVYDJSvensINCozlTyaCSeHRjMJFN9R0FyyO7YRje0EQ2ljx3tCSVCEXUwnEilkG3JZBPqYLYvnkAOBT5mMlWbwrEeDX2NuMD0zbiB7dBSptLOpxq2dvrTItlqbgYwLUMoCiwHvRF/5LZsP0yPhOoVcB3W8oSJ7sazhOdGnAaWJFOK0YIjh1WzR9tcrdAuCdWRODxE4vs0aTqC0jT1EOlqyxyOxIkKwm9oD3ZPtKGhVYWzVtFenoRxRPe7bNHGRiwZhXeu+nrxsdUyOMi//rk2C1zrCazWmxbAIgXKMFoaXrYymK0ogMWTwIOchBcNbZGu1pO11D7JOgNWGcDg4vuonBgejU6QVp2yZlFzUEJb6+tNJBZg3wNo4UQpYOXq4b8v/jZ098gg/Ny6/Bb2/42WI4Ns2ioe0MJndZEfnFoj7UgrH1tanPlXGNdElM0vLRQfj+kPudWVShUnxqEih6iQPY4u5y5cKy/7241LUBSPwIfDoigq8FbPSuAW7xYf/Kh/KTyer9ThhWVsBU5crRW2WKpU9vwYAgdSj/w8uDUyAs8Y/u75BXPZn0egLGqcdBhmR6oMBGO0YMsUsCL/6rIcuTmMxSAHt8BfxgB7JRN/mdrCX89hZ4fTaugYq2lgzSsyAwJrBD24cF/Qg79l2kqPKiYNZIbHxzz9bEHSIJHxe0DG7/f9TUPF7xEVK2KbwMu/ZQ5/z1gJyMcgXJqztDLcJ09Kuh02UW26jAcW9dNsd8IKOPsvk+0/31YyYeH0i1RfmWRCVXmfUYFyMQxfCmnELIzo7L2hUGupMHJyDxGoEyXCgUk2MNQxAgGTrQkarBrBY4SHoPO+NKVijDDaL8PfQ4nPP/zq6MEPv/3460OOGBzFOsHu187ufgeqZHiKgEwhc67XArak1aQexU9ffPnRx9heIqumK7eYMLaorc0X0EaJGgUXKDQAzTD49fWlihiSbxXTAmbUhGiJFa7VBxaPMhykSBBjk3DAT1bO4ghh1UWrNlkcmhevoBkxhFAi8rX+HhCSh9KB71E/wIOwywISbvor1QKErwKIFvHXnsbaX6uZFtTR2mGz0Y+TBBj16hAlbfo0mt4zgLIZ7at8Yfj8WRQ/ayXbtZ+OnlC2C4A7LFY8c7zzq1A6i6UP8xTt1YRHkOd4aLryDza1rMGnn2VfVI1l9u9Lg4gbSvwJ/6iAtbAmdX2H1NCf6pRIf1ud3/UB/BgQP9JtdU3wd/8+4Mp6FED6jJptq8Mv+KIxkkqkoMgf3M3esN9T5ywph3rXkpKukDvkCWJJpxmO/ftwP4XSZrg+SXUCXP1u7nNA/O33yLYHPPRmB/hIuevx++0et9/u9rjsLlsZrD5/xUo+qNActDcH7C6H12+rYYh6Z9CR2wudOQJBqug0jxBvQ3BBkJsoXak0bEUFVsMFQ6R/SalN3dUprNWGFQo4PP46BfZ9oq2uN52w/oHWEfuq1GYngJlOHVMliACexwUg+hFEN0yJ+N4o+oKXgTpeFl4BXgC3T1sAnn944SwvBotsLsarXlrM5ykp5vOYiuEAB7g4FqNHjxy6saDfZSrod1Ur2GRusam0RWdnxdmjzQgo+XkTYJDSAYjUpHjd+E8zvfB5AFEU+NfrV7xNdp9X6YC19zUp7oDdF1DcLru3Wenw271uBVFKoWa+k6v3h0hT2BP01GlL9IcAbChPpHxN/FVWV4PPF7AHoCO33R1UfE12b0Dxe+x+t+wpCZxLnRkT3MEAIGrAjkjrcvj8ZZjgc2iQYbpxFaQ3qIr3Jjhhv6Nnjxf3pEv07PdXwMGg9ioaynSFkI8CbHEAxA5PlamIxNORhErULBCACSNy5gk6mpieObQ9QzA0NcE2CMJuRRA8HpthDXzRqEt1l8PkqwyTB6+OTDMS8No9TUpHAEbpUwLNME6lCUYbVDrgD2BCIGD3ehQo5XUZcEGNqYFIzABHtDnsD1TABS8hrHG4bsNw/TRcnCat4UA0GC6t02SoI2q4tBqxmOoKVptnSaSaAiVUyuPblkghUbeZ5inooz0UbEbUCRLqNHth22yHOkhhAX3cTa7KSOs2IK1hmWCbOgJVKWQ2HUpmgBPvbqujnwlkRWEDNzuwg1RPCDULOPVNddokwpR59Uk2g1p16ZjWaBPgsjd6lYPQrN0Ff+zwu5EfvlM+b/TyS3ihHBS/8asRY7wRdyCGLWbxxlQ7OBq9MFYF3zWGkpEuPJ6649FoAiCMgdiMV5IApMeAIjGv2hQBsv/FPidW08jhSUWK81WYDnnxsxu24/jBUKdgO3zBErYj4K+F7fBHmsrZjoC/rKDbG/X7auJPwh4vb6ta+JPjH4cywDJ3vk8WRXINu+M14JQhxsbh9/ybeA1aPNsOpCFYShrc25IGOZ+2nQ45PDe88tD1N+G/SGt9RGuBmAbceA776TTu8PmQoMAB5/UpXp/d02zcORHVEwkZNmykORQMVKL5Ox68cOoDSf8P6M0TUHxBJPP/4fcRmXfb9YGWEAiPJxgIBcqJV1P1E3dbKNwe7B75E5ggjxvnxOPBMXfAg9erwAeYBigFcOnTEI1FPWGfAaxwc3OT31fp6Kvcv5pIxHsyfKJ4fbyV3V46g1CooB8DSCh9ep/NYV8wbOhT9TaH/IHa+9RZsiY8WQ8GYc7hvOcfGFDnIHwwn6zN0VgkYOgyFgO6EKvcpfGQDIoheZocXnFI+mo7JI0TA7SKWvF55bR45LToFNgT8YS8Roxs9jf5I9F3WwpPQPYolyKAp3vJUlTgg4K/gw9y41G1M2+GLDrC5pWsSilEbg+CA8gLm7aUNQt71HDMUyNILkfzNiD9n1N/N6f+bs53NRHdRrFQ0wmveoO+ploObrfL4/KEaz24AbKDoWR0R90C/doJyKg/4m8OlwHp95QWjPhCsaCrltGEfc2hQPDfc5CLVXontYGr+f+oDWpTG7hBLAaOxR0EGRnYFr8S8NhBNGzy20HiATbGrQRJcO4IIg+ogEgOZzbIRcjABEEW8mApX5PSFER1QkcTvII2fPgv8H8+4HxA5IYHbxAfvG4qBcTTF1TcPnyFRz502IwHfxN2wRB9V4oLtC+MpNYf8QU8Te+giYAeccgeHCgwQgGlCeQ7FwwHOVwFzhs3zYIbWTQQ5AKKJ4APXO0701FAigLkrPweweNq8BHp3QGSZhxvh9uLzWMnwA166RU2C/0GkU1w05R3wLQA5xZEjoKqmQFpDtj9HqHW87p2CQY0DZPfwR3BEuG/vMIAjs+leHy4zsihMRywXqg38ilc0QyJH5U2QXsTToh3txPiDyJLTMyyXwEchIcmVlo1+RBz4AP8C6V8pRPgAWxyAwIHaAZ8tfVrYoLgNBbMFJ1TyJR46AcxD34DIxQIBI08aSAUCkQ8VU7VnRRBpA4gdiNAXBexcHpn3pDX2xQ0dNYUjfpiFThDokc7ySZuH5zZQdRpHPS56QkR3I0sqa+Znv2k8TgIM+zGTJ6fe2nzH0TxxIXFED999APRcRs9SLPLHsBlqqY/wzG+kyDBO/M/AiRc4aLZcb2U/wAE8TQpsIc9zduAFcCBwf/AiqMvoe3d2NdgM+r/CFc8xLcSrnjLcSUY84W8TSZZgnijcpUZ0mpjF80uR0BTmTXLLtyyC6/WhV8NBANGJq9ZjfijgWpMnlF40EYBuMfig6cq6xgAFFfDFaitf3fsK4hcFRjYgP//bxws3pPpWqrMsQGL7ffzTSyeABmHnYcI7g1K7knyy4Yu1dB76xIFXN7rXlf1HmFzq+n3OUzU0KMI5t9mmNHeZKeKZgHvqVsPEkg7Tq7PJ3vlDnVzcLMGki3eT+zBG/GvP/7w4OeHKpgAdguznh66R013O+CHtPpTLDZHd6hHL90jzCXDbT2yjB3gENfZofBh15EGeNNg7QmlM+oniVQoa4W37iO2P8JkBTx+myOb+gRdVqwetDhyfJ+KJ6mfCnQ3lRjoTCWVHiiSzbTVWRoAsgaLnBNLA8AK0gG+kZuU3oWj+ivTzcC2VxQWaddnnFOyqBcT+PFHf/q4wvyp0iqqraarfhUv80/a7OFai7uPSGvEvaHBwb1hk4kkDB+KeI/IXdVuYQRF9HT55SWSx2Zp0UrBdhel+L4AOE+fq7QU7xfZWrOfylRoTaK4oUXkwIJagxbtzpi0uCQh+eBD+WprYoWlIeToxxUcoAdryDFQAXewAEodloawKE0P1nDV0jqOmJDGxMdU1ZSUYYg0VBA2SfvbPAIP0l8BrmpfTZsnHuXdk4zWtvhxNAiReysZbUeDp37eXvCr0jhtLRYL7iph+HIglUqooaRplyHsAKKt0m6jNdC3G5bT91vJcVhNTxisyl0ZXyNAZq7rpPBNOn4Iba7cilP5HI5UmMB+q5usU8grxaaP1ittbbKhTrUjkZF+czDljfROSYQTjRg/Awkiu7jAg1U2pexvUzAxrNKuWJQfUqluNWpRWnQ3qZ54MvOpZsFjWshkVCx2t5oNCYuj//zs6Ocff/PhYTKEPYK2O9LkCyhJOvsFFMPSjkyS7HqijqQkoH9fJNtq4ZyVOdQbJs8HKJLpDcu3n4fQVsq6dy810q3ZBgn8U/bBYFxkPWTlJvggkH5A0uiqhyeKGkn0wNABKxI9PEv8zkZzILvt6E23WYUBD1k+CWsjwE62+LVDb2qiTdom1dfrFkl6mVTy62ybvmWkwTV/JYtrm07PcDI/+bDjm6MdXx7E2YyhJZ/giyz2cGemrdS+mk2ayMRamB2HE9GOJHSJbR36zwNHDxz86JBYmfr6Ci+luWJ79W8tLr3tr3BDyEMC/arq60WXtnbYSuHebBbOLbQbbKvjhzrpvUwYCqjVCOXrlGgoG2rshp+N6OaKe476xE2XjWcTUJ1j7XH0M46194+h85YGNRPB6UsCZRNB1E8/VCwNAooGC0Z4E5GttWyQlCG+MLOaWx2vk67Nhir7nAwq7EakItJI0uR7LaEHCkQo2W5RukPfp9JA6C22BiuuM7xKJRtprcVbwiJ4DcukvQGcgTeAK/yG8BJHzRPSEzfPBXm/ttWReyu9Bir4Afm80tMAPmkzZpqcuv2WPXAodGbaK46jEb5AkQb4gxNArtgI0J4Gucx7GipXjKayGlwGp1lxuLTSBMHGa7ew7y3IHj390vmWH4QM0uIIBlt5FgBa6Q5epVcgYwiunNL/nr80yVVxyExnbNpA9mi/8NwSZ4CkbrRAB1L9SOGEP4I0Lzyxh63FyYgPndC0HU32rjoREETwaN9HabkhTPZ27VYTMbD0HdV9IXfeJEDGO1MSI7DdOlFbm3d2Fm5EPPCTRzG5EZPCuEXc0LSKp2ggFo7FWhHvH99Sti6uchJB9hotXF8XOeyNLqXFt+fzL1/JsKcX9O3R8k7AIy9eDXLajs91sIpjG7nnM7kNzA3AEU8pHsbKDAY4PfMwd/d0BbBw16JPinFhy5AI4EqHU/0aIGJ6msOqKxQkOC5NKpvrt3PrlzBg1NOfKCnZFIam4H0lVzRJeBber2BO0/l5DOIgYwOyZew/125wjepms8a2OLyNiCw69xzDwc6dhcf86JXNpfH8leXNpXP5c2NbQ2O5ycu5ScxuxoFXOdE1xjKanshPjDgxlvz0IocfxIinlImbCWT+lzuYVYuyWvxzbRhoH2OucZ9oLhpkSItu12SlGk6kIsfUEow/UI7yJecfoLzwGW//VyENRiWbv1+YO7cD3lRC5BrA/3/JjjWOcttNW2m7ak7fR2MHssDUtZX4HPESx1KR3gx+twGumt9o7IGVd5QYjSkgAv7T2JcO9bTgP62dIR6iYcQBWjQ4IUoaN7GWsbAmBex2xuGBGpVHYCyMNNpwfiKILe7WboBHRITwuswguvRoDT39ShA+asqlFreLji3DYcf3cI2d4iLO2uyKqp32P3hC7pjbZ/+Dz+OJuYO2klWOxEIeX0SuciymRiIumhYBMhxxNiMz0mo4urSNKjiUWkidIh9oC1c6s0lERbsZ+A91OsEymMNBb9gb1mBuivqivtY6/ZiW84tz1cdnfDiViOqDbPY1+4xT6danXQTp8ArkwFkwkJxvkKcB/ve/5288UQRRvno7/+oyc4TGUNMW88lfCpdYQ+gGl61RxgEBAUgD0xWJRWKVoPhaDWVSSXKoMfQhdpOkogdqIKOq5ifc1/NFqFvV7Pyrysr9bUZ3DqO4rLt2JiuIy/3tVqtRLOvXeX/TK5DH4CTqhzOohesTdACn5qAAv6U05PF1tVlFBL9BzgE9iN5Y8AfDWty4nnt2Vzzkls4KHyr439GNfJVoO9adRYTF112p3nQG5VArtd3u8bWgEIdSWWHlZ+DnrSQDE5patQpOWdoBxR0um80JlYjlfwTHMHGH+NmC8fXvzeXOrCFytFgwQt3V+5gd+Oys29WFS0mhdIdWi8/uKLjmov0GSxecxhYUBCUchm9K7jm086Z2VkNDx/0UHR1zzdCRzcc3sAnIRgDUgq9sJ9wTPCasyvYshIX3BHAphfVnQOcBPoyMtS9cwuCwQZKG26VcjIbTVoGXUq3jaTftJEkPYmFXMGDY0M0OPpG3hmYKq9OcvUtjgGSTQgnz29mLCkFqkjfkDJ0nXotHVVxfz51ZpND5nORcTBU2qmFVA/3MhjolzO0WwgJZiL6IrmG5qWdcXpY4/rk+B2iTxzQrN/Q6fXDWlRKT/b9NU+4Fyrp7B/YAJlWkAPgCrrI515hKSwPifOlM/ztYp/fBV//7uaR/myBTyxqEMtlYqtNScR+IXVVyvhj4CZ/gUyfOKPmn9zhdQ/7GKQw5MXKhOPYS00sBp/98eGtmmBJSruTnHudv3ufs2bxEgHCFy9cLN+jf6+ucQEKPp9fyDmxSZ6qtzl23vyxbA+y53IauYDFSCZEo6M4TmO/ixiXMSn/nLMd5k/KXzWaSuIVGk+P64EEn28Pj0KRn0uf8CBL/at8Mjm8ciwTaRVc/7kAqAuHwkG/M56XOWIZ1r0MRdEg4HqJHH5J9DsOGMc/26j0JhaKoYTM+CB0CRaICnviz7k56p9dt13+jGqFFn4t2o3rBoH3Fdoj5KWlHXxQMjEwUDX7orSdtlVtPljb+KalZK4MI46rcShd90NoBXOqggG36qAFCck39suPohwc/+/DQYe0T6YS1J6OaFTr+BAM8IY6IJiuHsfscI2p8SGB+QizKtu7HJaWtZaHErr7ZuvpahMWxi8Hoyy9U133cE4bi0eBkVJBBqZS9CEYqFpPT0hXKfJGFUXItfW6gGnw6mIp8gbwnvNO/SeYIw1t9gd2herGHyn0T71a3h92mA0t192pgc48MDPxGeqfF1uLZo0cL6c3LP1KwLazIYGmxw0IZFUbxn2nSpRvXvlPFqGufkbd0Rh+d/f1CYTNQgoQGh9U46so+6/iVS+/kty5LamsO29NuHDjCYHjUgDkQSibVtK5VNFE9AawUp0VYy8QnYeKHI1b5PZOIR1SrWwp+g5oAn/gkhGEitZHCbtMAjMEnmEBAYyjUAT1qpCJGM1bxg2iW71wqNhuPEKERVIbfwUGiHgwn6ANwUOaPQDyIBlkFPrZjTOaJ68Cez8GJJ8oTEcHbKBNtk/GASmiabJH0vfRNG4CRCMqXiePYsJFk0TVPSakubpRiJIhpyKaiINF9ymSRBrMHa9Z0vkJd4OHlDLZb4FyGPdyYzJJe26ChgK/ZVCfd1eqlkXi0WBAVy64+OB8LsNS5lbOF2dncmSXM7HR9AdliCuSdv7YGU0tqca1B4/KhyLJyFuopv438iEFY80PDFluLmE1+pk+WBlMtriQ4de2Q3wProG3md5idL/CChCdG6Pz1uYFS2rxguWhoAAoxbag2MTB6J0p5NCfImz8Yxdi0q9eKz+5t3ZjOw/BGp5laKu7mFpfrt6FLLn+Lv1kxprsBRkabQOxZIiy0SVPz27UhjgDCPxToVX7CohbzHBmPyDAd4oey6d3sL9PZrnEC2K72IFqHU7ysbeNOFFU+xYtUM3WqJK+G6bNhRfBauDHe3YnsIr+FRhqTIM5JJZs2Pn3ykE+kvS7FLH2VsTbQKayMpMz0HqCVjSI9MlfqTSe0j0wkD7uOlLQb5mbD4tbLsg8AVzLpyHYVjZWUUCJbNiwqmlZjajqtpntSQJgH0BSgUb6qU0SAQJjFUCc+p5L4pq2uD7jPVB+fKF/Fkx3RZH19+TtrtiueQYs8mPg0WrWRiiTcRu8x3O6H2Ww6HsbIFX+1CJD/agHJ/68W+COu0P9qGcSHEqsHitwUTrZRSz2htJrMUhyKeIz0jHwGsUFGfxu8yXTFY1mrrZXKZ6r0bIeCdCpxn7I0zHKyH1sOJ20nwsmK1cU6QhvJflvrNoUq9nNS06lhF3RZHm2DRgwDgycthjPq3oQKLZJti0TNAaOhVYdEenjugR6oRtYWyYpYw0K53fZXC6qN/2oBAAitxCGB+GUMV69tIdwyKFrNTCrFX6f50lnErq94rYl1UINsjheufSKSR/4m6VSyc385dkLb8pPhQKkUSr+yeC1kWO0p5o9EysMgk42h22V3NNtIoJ0aU3Ivh4Gu8ikhB9iiEYHaAWhSQ0E1oMv3ahDk+1IA3GiPb/f77KSdJpFachRa30xpKiYR4GnTOIp2C2aqPnuGLQQsLTo/RPOJzW3TjM5nGIqX5ffSVhAYDVlTkGtNt1Tpolo34Ihn46QgPnxYj5Nrt3CyYavbbaMIielUuDcBr7XMp1Y/f+iOIz05mggdU+Gzlkrb6uXPhuB22CieoK8LU+ewaQ+XMIa8ww5WF/Jzo7npe7nbd2SRTDxxXE2zPS53wjH65XcZsg++abm5rQLwsJpIUFQ+/CiTfsuPWiBAbNWQyVt+z8ajKtJSrCsTg8tvWpA/rDv7uLDyNnfpYeHJdfndEBAQS2xcL/44zkG/ZAnSBR3NplUc9+bSFUx1dv9W/vYFWUCLLgjfMUD0j8+xgZWn9F3G5iHdwIEQnbbWEiUF8um69YzNqLTQ1Rh7KhMLKCTOt4r0h0wktMD90gSm8GB4c+WB1dJg7ga4vHs/2kiBqVOoWhi6cDiLRjB7DVsK+Y4Sng5gbaujzfojZnoFlknnkvZooJjuPXZ7/ScA0eCorzdqWkDOQ2VPdeDQfNJkbyQ2KskcxEhgAeSh5Ydk1du53cxdJdMnXRFkuLM000o1EHEF/IbLw0Bzs5FW/sET9rhcKhHIK2uUJpfsneQxpE++pt0myeo9oFp+7hfMqnn19ubSOUx5TphHqtjZ18WNDbcPvnq9JTZZJszTiZ4ZJSLvgBLG+WVPB0tDhIyzdYjxjfvIdqspp0gqq0rE+VpshEhvITESJf7/Z+xTKNfy4ks0HzGcfDveExn1iuL+4h2VzdsYcdx4rOSf3mc9fvkgSAyqAMyOCmn9SJUuy6bFMyl2tUXRbDMtJfCDVIdqvkZ36RrqVdNqDx6nVmd1vfrh/wlgH2mAf5x2VIvUrn/fZhp06+FIKB391BT9rsrOxoK0s3WZUNJjPLGq8KnIKaN8rldCG0azLQhaSbfWCVJLDJHkXcswLeaJmO5OPAYTADMaCw5XqYEp+90sHFUqMxzgC07Jo5InVBmsXXRkmFortUTQbEAirubANhYQ2vBTWbVWswbRdijYHGhy0ca6cJ/uUjnF8ZnF3PlJzCo89kheWBqHKg8YbzQQUsvh6IlkdhrbjuBMDRM4c8+BHhXGlimX9jaAoL1zGSCdwJNWgkQ/LVjmO5oJtZUEZpURH0UQTnGkQEF5b2ytYTiCEBuomEdSsUd0Owwz/WyUz0LTfTX2w0fLP1D9VmLKc9JmhQNHIyUlx7O8J4HztmMgklC/oRQ4ulU/+bVQ6goKVrtIx/H1leLpdbb1ExedeuFQImEoysaBsqjewq3hwrMh8Vpos77v7e75kh2lqrgFaCd1qoeiyh4PJXpVozEziqnVbeXZKJqSJkgacpjqxhosRxSTafM+J3dhPrb17CYDdHdWEppKpEdAxaXONjXGu0Odagu6u6PCDfvQiqKSGlq1GNcBQ752dMV7jM23w1fkpAzxYQ0ZK/BzJYqKLWlHo24Q7SGMurpCDNz83a2Rabw6nt3IP7yTW5tG/eaTa/mlM5jCDG+PXxRWH+fOT4kk1FN4lBrSh5UBRWkdtodIO/zSmM1BXBZfuqMUfl4Feao4OYYp2JC3O7Wcf3pva2SyuHDZCJPe9+46QRsLsvq4b2xtc+mpw+GQ+0XaMsYzHyeinMdH3OPv1e7xdTfAvYZAZOa3MpOObA+DXvSGocFMaVBecxDdxIAeU3/AcczcqXxj7FK+kx1qVlZHMVC5kBArzhNAmtHQw5DEShgpGk8OLYcUvXH39Cvow6VGFeGi32R3YzQJV5Dj5pScPeLo3aMoNcowCRa7yizeKwlaZONB37eXakhQPK+wwM0Ib5BYdguahh/VYTKYyBgtY6xul8/2O3ouj4BXHYRdmL5UaRkZKWj5D82qqsaC2IE0jjHawFjdnvczJD0tWLUhiRJVhhRt9gU1U9IqLcshxWLNarOPhmRyMalcyR9x+93NWM/jdkVcqjYVM/cVY0ovWN6yqZCiArMORAVwU+o0hm66qu1QOOIN1MN8JhqoxbvNOFKP6pNtacDvrKiAX9mdLYfpIrUyo2NicsPBKKplpT00UhQjg87hy4WaRLa9jdMU3S6lSebQyB78FHNdReDIpjqlAiIRCquJ/fviyZ7erJjASJcaOUbCMk8IXaumyQ28jmdQ9wtH9yssrrMVChtS7XNyy7vrhPyijZ3QiwqdoHXs4oKhE6u1xD19cNAcGMD4LHe58Z12bLULeKXmKnduA8V7sgwF0slGmPlrG4V7K7npBfiNJmcby5R2mRQgX6DnnFlBiDzG7RGRkdTsdmd0n6Pr0p2nifRH+iShsq/SFBEI2hSxOWjpLJUOVoyLMkG53TmAfPJJ/tp8/uaFrcsjtcAGiGeEDX1EK8DG7UnYzCBsrj0vPLuae3Zta/jS5uq14uvl3NsnW49+yU/e3Vy+xqahdTVhLMjNAhQZgb4CKFuP3kLjJdNUO0lBAqJRjnCiMYKCBClmJPrQRTiz+7mFs7mVnzFnLksRo2cLKKyNsleRuDgnxyLABLQ3Fg6YlJSXxAaN+hvpR8DkTyFthoFw6XKNkX7tZnglFhadoYRxbFtjr/EujoEMKrm123x5ZbSqyD98nFs+gylrl9/AfhFqmWc3UMG2tJEbv5Wbn9o69XPNA3t3xe3UmBLE3SZu1sp0ttv4SCJv3RsmQruP5ajSzyjB1cmAd4Y3EgsAhYfmedgwEUBQMEkxiLMvTgFqAG3A9ZJSIInh1ItZhKekTY3wJqK2JFPkDpQ6rqZjiVRfS1c8GlWTrRTIRXvJ0XfiGeBK+4Vrjg/YXKHu3MmNzpKfe8wQW6rqKEpm4XjJHMAz3UgIwa6klqVB+tjj6WusR+81lGhsjCePN2aAQ0E3fuA+tDA8LXoUHksD7PNsf4Olp9/Ovwfwt00hp3z+TD8bUOxsEJKs9OSV8mZ9vSahot4CLR1KhgivzLDSCzJx2MGgQZhMaB1A307hXklXAcfL+oJXdcrxuNp3IIVhXRSXAmKKIiK49KTVjJo+rn6Y6QFM+RoVMiKYAqCSFoXByKjAy6orh1EJsCJFJ6jg6lul2g+RbKKudpLyg4Gk4IU+crXaHmEqCOTwt7H76D/0v64aKWIlV0s4Lf+5dm73lK0cDOAzdDOotUe559PY9OT7aDqd0ZsGib6w/qz44GzxwUUiSQsV744MvxAzZRrT9iorFzlGO/o8qQFHZzfX54pDZ3LTV5BPIc1GbvElzuD5Bc4eTlwIMTObq6v5H6fZy6W4sIp1Xm4U7jwrXN+Awym/MJO7eZ4Yl4nc2cni21tQ0Q9LAK+27l7bGhrKjazAKqBCLpwWtMq4NRC0xuOhhGRuxVjgPALqYvTJRfZn6TRDoPR/YFcGPlAcDkc53eHNQvp4c5KleBLT0fwP2Cs9qXTWKrzBjve0dZdYqHA+cyZOmB4327lNEaJDIrrJ3uM9lG+yU4uUo/Ue6ulJDBzCsrLjdNvxHrQyOoCnEBxnHQn0ZPwa2rfa7H1taQdR48FBb8Bl74JHdpsbHPS4PMIEPJ78S1tfY98fJdmyw5tv27oau7Q3rXuI4rVxPBPY5i67FtoEq9vpM+p1iBpWK/ctlRvAcjA4YaWTUbNfpVM9ajo7YLUI+muxW91OQ/CUirFTTK3o4dIs70aoLdwaYTymg4eOOjuxkIirosGwvw0phnZh0/NROtTZJrL+fg7nYVQ8ZPrbXPbMAPyTwl8p/AUkL9L1kfxxqM1tWNkeWFVAp0i/PQICJzdLma+MrbZCq5H+Vmg2MtAK7dL4WqFtGlyrAU2plmyNkIqaNMVeimJjjZl+exTba8wMMPZxh/X17LoXCmes0X7b/sDgoP48AM82m4CMoMSa/EyZuwBZUv0N0f5WRojUQEN0oNWIvJhw1ADtx8koA2vPdmYrAWyYZzOUBqpVXw+V6+v3wr8OSmKfyVp1KzE8QCy2qp+Rc8AshTtuKhFbp78NGJr+xrQDY3o08gZwWsV203aO7Y9wjupYK6PE9Axg7QGojQGCeVdgZd6c29XWCVub5QSQwJa6pNp3NNOTytbZlWRLHTodMZtnV/qBj+nBcEvKAP4awF+JFmYMQDRDVuikUJn0HN+GNkniyiZ2PcdtPccdyP51AMMM09KmwySchnocwFp/DLJvFreSmlShte4UiEZRMiUyRh6DBlUHH0ycPXIvbOZQGuZ+uyXcpoxYR7GdVCiBS/cXu/z1LaeJrA4jmh+aYeS99A5N9faUNIRoXqEduxzPTg0m1JAJOEkoeF9UrZtN9Ua6MllKjW4K+0azT1/VTH299lPcp8GCYEwwYxemLS/IGZGFrgFAQb0xzLQrhtmov3QfMYy9rOS3lUp+C+KBW3R1qE0/kDRb0u3hd783hIJ5kChVPsaKw6Ez4qT9BOaYjR9XKa399ktUjno1rFB9Pa/DfpcsHgklI2oiFAYCojqAeceePlJjod6ERr6S0X/9sjFYRLJo0doMJ7rGIXgdfnuDlZf3j9Zk1Mm1bKaYcHqYSGxnH5zALg8dM9yuu5VPHJc4bVxwuJjOGh1bCJcN81gZaXCxxZ6vfa1rmXoTPtCO2h4hVDSQLMWHvRoAg4Ol0O/z2CSTISHqCiU71eg3+njNb0RFOO63axdpMxBVQb9MDZinpto3I43bU3XQfV2qmigZcTUUjoXwmGpTHVE1kQ19u8/V7nZ4WlyOoK8mlJNF/sjtvGd8q7DKBnYnmg71WaXzGI7uALpglh3Ajq5wYzgVHQDhgUodiuBVqSjfLn4ATOlUIvFNqkdpUVxaGlAo+OmBo998eKAk6IRiBf73hKKnJSVrN7ZI+nOrwl60oqYhpN+HWWCM8Z5WlBR+ffgWhZZuR5ysib75/KDSZjZYgjGgEEVBHagVirgGTA8wbFrQMIvSUFarSyWT+lITILKmN3gcZUlPuN/YPl1CghQP0ubWzbvsNo533cYrQuV/XTVdr+EzXjQZ75nIlOLSFXM9DDhx9QyIvfmxc/m5p0bBcTupHUDv17U5OCl40IiByEe+QZ+7DMC/2rr6tNQQrsIkZYEdp+nTVtt4d8WLXfFKh+tiRWsJElA0Sbys0lz8LBqYx9rqsArWwNf7+SGLD5UCtRneV4AdUZubkEsHXZtzGAMImN+7Cx52aCyWAg54xyXAUo263sQ07/mZN0rx10Ult/wG51+ptgBynEAhBNi2Mp2AOGSBR95pZ7eSVaMoWV+v7fP9issmGjDs8Db53UROKGYSmuF8mQQo4BD9TIb5SkZLsglvG601yX70LF8loyZZ8XjPJ5UGYlZxKGkshEXb8d9qEpTBP98KNYRbPkc0VfDwJfKKkOt6BD2WavoTlrGURkX7+UetBbvxJUbdb1Qo6KziRI2mDV5WqKRpLrbpk0Uz7lT8LulVe6t3O2DqtqyajVmCPdFUxIHo4IBTBI78ji7YA9Zu+MgHReseNZnpTasdvWlKpl3JGkg6wGb+AmMA0LOZb/kHnMfRhDiQ4Y2QoDXc4c+fgSCXhj1v5SParqjHkXBQ/ARxaisSG/AlvyOqQYFcrWbumfy3S/jpw6YddwSddkUP1Bf06MBsOagLCnWGWLrhzQFfDGwVFixjCJSTe6jZT2E04VTqmFW7yJZ6GrJQOgATUCukmlnTEdbKKVZu4v1CXbKwKCLAe7ns5iHAUbdL+KGGBj3W1oymzee3ckKqFWCXRo5lGhq4iuklBnny45DNbwHHWhWDDgaDFxgetbEoJ0tHE97FYODk0QcSfr9LoM0IgGR217TIvi2GrWgeRWI3o0CDD20Yifc8DNbpADSJiqPAvi02nTOGgm5aOCK0vIZE/wQLGUu6ajw6StLQG1K7l9uW6XGGWiqaQsGvo51p2MRHYcShhKmUbigEv46GMl3oABaKYgBeK0LbjjBrMVgESTfHd1HMoSlEYIpWUygQ7W3p3iTKuQ0iJDp2hQryBt+AEImO948SImp4NWNjtCOubFsMRyDwv1yu6qjDieiXcGLtZuDSX0obt2jj/Q6dzMBSFNlGtF9xU0hgLCIOi7AfS+2Ob8KOdJPQVCYsKmshkLAABc/BmCc4COoB5ggLG2KJGPYOtckNctCUP71bSJmjvRmVK79z0BYJgGa32/lZVu0mv9YT8WgLjoViq8QjKC9N/GhBRTS9TWKgttHNpVV0WSLvQQwoYEfPSi7Q1RseHOSiqax68ogjkkpGQlkrzovsDcMMIPyG6CdUI6bZ4IJ4mcESArCSMIwyXuNRDnoB5UpC+MSzGGVUmg52cRlZGsfPUyjnM53IYAFzoBxqwy6qa1OPJJQrgCgtoxQdjYVdIloMf6seLOZoDNjkL7px5bMS1WiygdjxrKEtoJxqdjCCkkmbbgeJoFoZrPbyKC4tIoYLVMrgUli2swAMd4YSjXGY4bqKl/T8ubuzTwhX9MwX09VCT4jxNWgA1hZ4glGiWugJGnXV2BOwKJWCTuCiSAsNKCItMgyxJ0wVTZX+vxxcou/fG1uiz3air4bIEn3vEljiBPdVEvoBzVQw9EOd0f6lxBWWMFX4llXaK3BCCnLQbggfg0Fr2NmGHbUpfo3wCyr3XtP6+aFKaInq1i9UDXNblAeYYMgRbiQQupMzEQHN2qxSpYy0lDBsfZNZyC79dLlRVdtnJQQLwykxnTV4RpeEWTS4Rwi7sdzoSHFExH3kyEBo2rewVhx9XKKaqZ4m4GjqOIY4AwkbdsvHCbUbEP3AwGdRK6VaQQYAIU8dl6oYKG/DSnogkj16E5G0GsqqohVgIuJUDUsTq1HaJH+iScMAqloJ+XkP1dQ1p1VoLsWgrfilS2pIDS7RRKxSwsWKvIZLLIQJUaUZ8CiQMZ0J4bQb5Hq0s0pTg8Kg2BTPqMQsVZ5Vw+xsvKduP5vosJEQBoO4voC2Ok/O5SZfCePlMw9zL6bZp6gwvFB49oJNQv+5NivqLp3LX1nOT4xtXXyGUfPnHjLeaJaQhZn5/Oh5dtDNT4xsrt7TQ3BWg401b1UmvzMdj5LnADMgZuNODSEr6nYQyXj1y+9AIihYA5+gX4J02gRr3OkwKF4QK5Fz094ame+yl0JVx+vDyhczlkv9jmCef0Cuo9amD5sPfI21h0YqR/JDhvyrVDqbDsVh5MCHYZjz0pB+zLb1Ahw/dFfi3sWZgaeddO3vte3YjbV6Y8iacGv2bboEJoQKJaFU77YFwzs3BqSXC5WJVpnEuy0A0GBt/jOJSlJFSdzTTKIScLItMbu7k5zNiFWinkYYDDqukyIjmXn0PcQj1yxU9sR1eRKqvncxWs4ftF1RjsSEQrZW5XcqHCrL2D/sSsVk3n/h9y9V/4Dpwn6orGPCzuW5e7znu1ouDL6jC4Pv6MLgux0vDLDhVCJ6iPUZwhSERhpi8oHroBh0XKZLX0W/9VX+qGCqYNOtr5YBU28u1Zu1CJ2nuUXO6WZoz1mhPUUoUbkE5jfDe2Rzc9WUcMpJ1A4jPDUWZxX1d2W3KQIBDBOERXgS4YVbVkAMR9hKdqv2qVWHR1qN/oDBM77Tb2O+q3Abg2afopx+g/Jd+VWIPq6KFzDUnV2RdqbKtrc11CcXRmNTha5YKu4t3IR/CiV2ey8gHFS0fSabeb+7jZTdlc/OT7jDBGytCsfmNqV1vQi6gGj3hN/vTuHFdcVVoWKF2uKcYQ00PDsSpO4gzy+tEIeBNfhr4bSTJZmBxH5P8sLvpaVVKGwJcnNfOx5G2NA3qc53wZJsqtOEJdjMez+dDAOVfVQkzzpMgCZtMuQ13vfT3xYF49dWO4YwauJur59SUf3WBqq/94Eb0QE7qDZqDF5rM6k827VfMGqMUlv19OUo4LsZtgy5qh/D0Mb7P4gTxBlD09vyxuJuoff3MeI7M9XbwMFstVR/bleSWGsqiMx1oneH0uHaWiUeW1OKnyy/wuiIZ3d3NSxjkhnvMKiRf8ElRiQedfEtBvVQ9RqDoiFq1xikycCqgt1gwizosWKUCLDQ76a2pSw+9Vz97hfg3e18G6f6/RMSw9ix/WqTrM3v++DrY5HMrk8UnGb9PIEG/gUIFyNVFjZe9RBBMEquzGLEQVDl9l3cnMXo5syUsAObMrET+KKcn6C3tTAUVPD3cxTVroNLUT8meIo9Ok9hXvfOVHiXy96Z0tYcKr//Jd8d8yenVmP/eLn4LrKtIsv6J47jtXPSBixF4p7MPB1J010ZmQR2YDIzDNPA9552gNsuaBv9la73IFZGvsAhQWWHiOMIkqZLvKHQD1+rGTsmMJMvKUUaDgY7xAtVeCczZipGO7hMGDV1pRe8esrsw0fsUObL8PdCRJUI1y5q7jKljVHwjQKQQo3MPbSTjZkp1Dx94BQy+EkYhfXLwX1Bt87wR4a55NtEDH+JFemop9BkFgoyceOxIoJNirCGF/KjFwqP3hbfjhTvXM0tLqK75saPhdnXetxDjHcvAW3Adi78Y+hUcWExPz2dO3udw0QWF+6zUhpzIk0t5O6eLqyeLY6f4owIW49WOcodxsIaGhYO/ecnoG5+6mHx7aziFOkAoDz8lo7k0I85ViSur1Qj9vVQpj5aXFjbHpQVRaDe/YqHosNgeISXbzkBGiYTA/BlyYqJ/f72jon9/tb+N0eSc/WZM6rhfMm8dfIQN+BjJJ3KZL6M4N2daZ1+m/1VKS4+zL8+xzEoeZk2V6fEcuycfI5fMQAYUmRkJTd9AeZ9a2SkMPPwH0MTHFQt66KEbVxqEvHgzXj+1vDm0lz+2nzxxlBh9Sbmwlr6GeObyUjSlGLBaGn990X8NrtRvP82v7RATr0TO6APZ2zLnXkIo6N0fhIcTj+I+M85/fD+mEakp4STRftgpXl+ER/P3d9cvpZ7diM/N2/Me4h4OvbT1vV7ituvYLSV0eXC/YeAfoy9MGQE/MHw1tXVf67NQivFkcdbjzY4kaIzd+9xbvqeSJ3IORZha2z9dAuazZ2ZhJYKt1/jDGntXV/NvVzKza2QZcTEbnHcvFk52Jy49NgtIiBpaEe6kGwpwYndIcV2C4mvcBvSk1jT4tDV4uvl97KmvHc3397MTwznRy/m7o3gpc/l63yjBOQEqcv9ka1hdDKHFdm6s5Ibf8sLUfz1TXFxgRcWiuXHfy1ubOjrshvys0cobvrpUI9hWlGQj+DRzra3MKFlpqpGFgH40UqXQuRWY7gVAuqmMQLyVgjvBuTVgKDvFmOMEEvJbYBWmEI8/m4GqarmsJpGodMAgwl4I99Z9YNkSEmdIXK9ZTtL7JQ7eRY4ppRF4xU5pBRl99I9/zhcj0ELrNWm2FCG2vRca22MU2Qp5VJrqonRlzT1swi/VLkuVdtrCkhfvpgnK4wM+SUGTnJPVYDTuFny9tnexbQKkrJLmFhPk3cZa6LpVCP79Upud6172KS9kvcdO9bBREmnK5IClG1hJde6SpDuLXViQ7ZubxW3OTNzGNX01+glv42jnNKIlvoyl99AbbW+pVrfClyHvvYpbg9OJzSAP3EAJdb+LAxlVLIXBKw1eAYhXlX0DVBgJr1+EN/3lPgGSKQAxllTlXbXcIFtmFtjh/rUbd8P/G+UEj4Nf5zBDGqVcIxx65gqlOJQMNSj0g6iGatiA3I82ZgQeiw87uQ9eCmVxmsEvs4vHzJ0ya7tShmoBvIOcKCxqWyzxfRkN3fYYn5UTrb+b3Nl3JrVGQQA';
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 86 && doc.getElementById('eld-float-bgm')) {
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
'@media (max-width:400px){#eld-float-bgm .eld-blbl{display:none;}#eld-float-bgm #eld-bgm-pb{max-width:70px;min-width:42px;}}',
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
ver: 93, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
(function injectStatusCss() {
var SID = 'eld-sp-global-style';
var old = doc.getElementById(SID);
if (old && old.getAttribute('data-v') === '7710') return;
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
['body.eld-skin-crimson #chat .mes_text .eld-var-seal-star', 'color:#ff9eb8 !important;text-shadow:0 0 6px rgba(255,140,174,.55) !important;']

];
function dualSel(s) {
return s.split(',').map(function (p) {
var c = p.trim(), alt = c.replace(/\.eld-(?!(?:pc-mode|skin-frost|skin-crimson|prose-on|vn-off|sp-folded|sp-mini|b-locked|hp-low|sp-qbar|sp-qbtn|sp-ctxbar|sp-ctxbtn|dlg|sys-line|dm-t-|tod-|vn-|live-tag|diff-|arr-|is-injured|is-fav-high|emo-|audit-|onboard-|wx-|sc-cardbtn|sp-pname|pp-|var-seal)\b)/g, '.custom-eld-');
return alt === c ? c : (c + ',' + alt);
}).join(',');
}
var cssEl = doc.createElement('style');
cssEl.id = SID; cssEl.setAttribute('data-v', '7710');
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
    _oVal.onclick=function(ev){ev.stopPropagation();var _oClean=_oFin.replace(/^【[^】]+】/,'').replace(/[（(][^）)]*[）)]/g,'').trim();var _oTm=_oFin.match(/^【([^】]+)】/),_oTier=_oTm?_oTm[1].replace(/·传家$/,''):'凡铁';var _oRd=/圆盾|圆木盾|木圆盾|轻盾|小盾|护臂盾/.test(_oClean),_oTw=/塔盾|重盾|大盾|壁垒盾|城盾|巨盾/.test(_oClean),_oShMul=_oRd?0.80:(_oTw?1.35:1.0);var _oShp=_oRd?'圆盾（耐久×0.8 · 弹反+10% · 反伤40%）':(_oTw?'塔盾（耐久×1.35 · 弹反-10% · 破防留60%）':'鸢盾（耐久×1.0 · 攻守均衡 · 反伤35%）');var _oBaseM=/圣遗|准圣遗/.test(_oTier)?0:(_oTier==='狱'?6500:(_oTier==='史诗'||_oTier==='禁忌'?4500:(_oTier==='魔导'?2200:(_oTier==='精铸'?1000:400))));var _oBp=_oBaseM?(Math.round(_oBaseM*_oShMul).toLocaleString()+' 点（基准'+_oBaseM.toLocaleString()+'×'+_oShMul+'）'):'∞（永不破损）';var _oSk=/圣遗|准圣遗/.test(_oTier)?'【盾技】白荆棘圣盾天幕(28MP·群)':(_oTier==='狱'?'【盾技】熔炉焦盾震(24MP)':(_oTier==='史诗'||_oTier==='禁忌'?'【盾技】不动圣壁(22MP·群)':(_oTier==='魔导'?'【盾技】星辉护盾墙(16MP)':(_oTier==='精铸'?'【盾技】举盾撞击(10MP)':'无（仅基础持盾防御与弹反）'))));var _oRows=['<div class="dm-row"><span class="dm-tag">副手盾牌</span><span class="dm-tag">品阶：'+esc(_oTier)+'</span><span class="dm-tag">当前耐久：'+_oDur+'%</span></div>','<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.17.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_oShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_oBp+'</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_oSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>'];if(typeof openDetailModal==='function')openDetailModal(_oFin,_oRows.join(''));};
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
[/铁皮硬化药剂/,'🛡️ 战术魔药','战中饮用立即凝结 25% 最大生命值厚实岩肤护盾（战斗V3.17.0实算）。'],
[/圣光解咒露/,'✨ 净化魔药','战中饮用回复 40 HP 并一键清除毒/血/燃/寒/晕/迟缓/抑愈（战斗V3.17.0实算）。'],
[/龙息抗性合剂/,'🐉 抗性魔药','整场战斗对龙息及巨龙吐息伤害减免 25%（战斗V3.17.0实算）。'],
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
rows.push('<div class="dm-row"><span class="dm-tag">'+esc(hit.k)+'</span><span class="dm-tag">'+(isApt?'先天上限：1 枚':(hit.k.indexOf('不占')!==-1||hit.k.indexOf('Boss')!==-1?'血脉/Boss 固有（不占槽）':'战斗V3.17.0实时实算'))+'</span></div>');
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
rows.push('<div class="dm-row" style="border-color:'+(matched?'#3c7349':'#5c4b2e')+';"><strong>✦ 本族专精职业微幅加成（≤10% · 战斗V3.17.0实算）</strong>'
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
rows.push('<div class="dm-row" style="border-color:#8a7243;background:#16110a;"><strong style="color:#ffe699;">📖 资质与专长构筑法则</strong><div style="font-size:10px;margin-top:2px;">• 每名生灵限装 <b>1 枚先天【资质】</b>（默认凡骨，可通过五大奇遇/秘药重塑）+ <b>4 枚后天【专长】</b>（凡骨可装 <b>5 枚</b>）。<br>• 脱战于安全城镇或自家庄园可随时调整专长槽位，战斗 V3.17.0 实时实算。<br>• <b style="color:#ffb4a8;">种族血脉不占槽位</b>：龙之子五阶贴肤龙鳞、曜角太古真魔【赤曜真魔解放】/【渎圣赤火】、炼狱四族双倍血脉与三阶【狱血技】均直接归属种族天赋生效，绝不强占 1 资质 + 4 专长槽位！</div></div>');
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
dk_form:['🐉 龙血局部显化（战斗 V3.17.0 实装）',['<div class="dm-row"><strong>🛡️ 离龙步战专属（15MP · 2回合 · 1次/战 · 不耗出手）</strong><div>未骑乘飞龙/真龙时可于战斗面板一键开启（骑龙中自动互斥灰禁）：<br>• 立即生成 <b>15% 最大生命值</b> 龙鳞光铠护盾；<br>• 持续 2 回合内攻击额外 <b>穿甲 +10%</b>；<br>• 豁免室内/地牢空间限制，室内照常触发长柄冲锋 +10% 压制'+(isH?'；<br>• <b>圣·龙骑士特权</b>：开启瞬间额外净化自身 1 项负面并照破敌方暗影潜行':'')+'。</div></div>']],
dc_scale:['🛡️ 贴肤龙鳞皮肤甲（'+skT[0]+' · '+skT[1]+'）',['<div class="dm-row"><strong>🐉 另一套皮肤（含帅气龙角战盔）</strong><div>可随心念瞬间覆满全身并收放全覆面龙角战盔，涂装对应自身血脉（双血脉呈华美混色流纹），<b>永不磨损</b>且不占防具栏。随等级自动进化：Lv.1幼鳞18% ➔ Lv.5坚鳞32% ➔ Lv.15魔鳞46% ➔ Lv.30古鳞60% ➔ Lv.50+太古逆鳞72%。</div></div>','<div class="dm-row"><strong>⚔️ 叠穿人族护甲算法（战斗 V3.17.0 实算）</strong><div>• 裸装 / 宴会卸甲 / 外甲破损时：享 <b>100% 皮肤甲完整减伤</b>；<br>• 叠穿人族防具时：总减伤 = <code>min(85%, 1 - (1 - 人甲) × (1 - 皮肤甲×0.5))</code>；<br>• 战斗内可开启 <b>【🛡️ 龙鳞战盔解放】</b>（15MP·2T·1次/战）：获 15% 生命护盾 + 10% 穿甲，且 2 回合所有攻击强制附带本命龙脉元素'+(isH?'（圣版额外净 1 负面）':'')+'。</div></div>']],
dc_wing:['🪽 实体半龙低空翼（龙之子常驻词条）',['<div class="dm-row"><strong>🗺️ 低空高速掠行</strong><div>背后可随时收放三米实体半龙翼，跨河越崖、高空坠落绝对免伤，在四层舆图中激活专属【🪽 半龙翼低空掠行】赶路档位（快于战马）。</div></div>','<div class="dm-row"><strong>⚠️ 高空升限铁律</strong><div>受限于低空平流层与耐力，<b>无法凭自身飞抵 3000 米高空【星陨悬庭】浮空岛</b>（登岛仍须纯血真龙托翼或飞行亚龙强穿云幕星障）。</div></div>']],
dc_blood:['👁️ 双源龙血（'+(isH?'圣·龙之子':'龙之子')+' · 独立无分支）',['<div class="dm-row"><strong>🩸 当前血脉加成（战斗 V3.17.0 实算）</strong><div>'+blDesc+'</div></div>','<div class="dm-row"><strong>⚔️ 独立体制与生活生态</strong><div>• 脱离人类六职、无需协会认证，全兵器免跨职惩罚，空手自动覆出同阶半龙利爪；<br>• <b>三倍食量大胃王</b>：龙血代谢极旺，日常饭量常人三倍，料理恢复更佳；<br>• '+(isH?'<b>至高圣龙裔</b>：享圣血破魔 +35% 与【圣龙裔尊位（凌驾世俗百爵）】，全大陆唯一可双持帝国庄园与极北龙巢。':'<b>人龙双宠</b>：极北龙庭虽嗔怪龙母却暗中宠爱，帝国亦视作天眷贵胄，可封爵置庄园并开辟极北龙巢。')+'</div></div>']]
};
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V7.7.10 / 战斗 V3.17.0）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V7.7.10 / 战斗 V3.17.0）',[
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
  rows.push('<div class="dm-row"><strong>🛡️ 副手盾牌机制（战斗 V3.17.0 · 按挡伤池计耐久）</strong><div>盾型：<b>'+_shShp+'</b></div><div>实际挡伤耐久池：<b style="color:#9ee8ff;">'+_shBp+'</b>｜当前耐久：<b>'+durInf.dur+'%</b>（【资质】磐石铁骨额外+20%）</div><div>专属盾技：<b style="color:#ffe699;">'+_shSk+'</b></div><div style="font-size:10px;color:#bfb086;margin-top:3px;">• 持盾防御：完挡常规物伤与箭矢（由盾池承伤）；重刃/破甲/高阶触发重压破防；毒/火/纯法穿透（【专长】元素庇护盾可挡40%~55%法伤）。<br>• 持盾弹反：仅弹反近战物理，成功0伤+反伤30%~40%+致失衡+回8%MP；失败受120%易伤（【专长】铁壁弹反降为105%且胜率+15%）。</div></div>');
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
'<div class="dm-row"><strong>⚡ 实战机制（战斗 V3.17.0 对齐）</strong><div>定位：'+kindStr+'</div>'+exNotes.join('')+'</div>'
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7710')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7710');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
  var CUR_VER=((topWin.__eldHotManifest&&topWin.__eldHotManifest.version)||(topWin.__eldManifest&&topWin.__eldManifest.version)||'7.7.10');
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
  function getTag(){var mf=getMf();return String((mf&&mf.tag)||'v7.7.10');}
  function getExpectVer(k){
    var mf=getMf();
    var mv=(mf&&mf.modules&&mf.modules[k]&&mf.modules[k].ver)||'';
    return String(mv||(mf&&mf.version)||'7.7.10');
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
      var ver=String((mf&&mf.version)||'7.7.10');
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
      var ch0=doc.getElementById('chat');
      if(ch0&&typeof MutationObserver!=='undefined'&&!topWin.__eldCcHealObs){
        topWin.__eldCcHealObs=new MutationObserver(function(){setTimeout(upgradeStaleCreatorIframes,180);});
        topWin.__eldCcHealObs.observe(ch0,{childList:true,subtree:true});
      }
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
