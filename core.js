/* @eld-ver:7.11.0 */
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
var _ELD_HB_GZ = 'H4sIAAAAAAACA+y9aXNbyZEo+r1/BdwvriU9y+JOierRzLQ9nvs6nj2+Yc8SN/oqGCABirzioktSrZYb/YIbSIIkwH0BAS7gvogEd4IgCET0T3GjzvKp5ye8zMo6deqcA1HqzR5HdETb4inUkpWZlVtlVX3m7/T97uP/Uf+b3/7THz7+l/p/f1j/69//7nef/Kvvie9ORXltU3VtXaW/Keh/VFNdV1lR1fioKlBXXl7e2NAQrC2vDVaWP2yovPPRB5+Jbn73yR/+8Ps//BFaf/rBnebu7hddj8vKuoNd3S3tzxqbHvzvrkCwteWzzgftwe6yZ81lf2pp9rf/Cf73rKau/JeNnUF/d7As2Bro9Lf/0t/VFezu+mX1P97x/aI0iL/w3Slr87/oEi3qX3V0tgbqoaT+s4cPXgUbXty5bwPR5O/qbn3914SgMdD+1xy+0//qwbOW7uaXDS+7gp2NHe3dwfbuB40dbe8FRNkPA8S3ZIW2l10tjb9sbWl/3vWPjXWNgUCg6mFVXXX5w+rqYMND4M3y6pryAH5WVz5qfFQe8AcbLMg5HL8EOB68aH+GMFBvpX/+4KnNw7/9/a/rf/XxH3/z/bj4O4He2tHo727paO8q+66s+wMO+978+gOO+S2ZVBkZeLClXe3VTdKPf/vJx0jSLz78LNhe39Dqb3ze9Qr4tTMYbPrwMS/savYHOl7V+1tbg68/vM+L/newtfV1vb+7o7XVqvSy/Tn80/mypb0LKnU9f13f7G/tgF+bO6Bqo/+FKH0eDL6A0sbWjpcB+qDyzpambijHf+pb/c+DWBz01/v/9LIzCOX83/oXHZ3d1g/tjc0dnfBLV0vrZ8FO8Um/dbcEgq9a2gPwq/yTfmnr6GiHUvynuaPjuSjt6vZ3NvhfY2f0Vz2i7cMvnaj6429Q/t9tetneiMi867/3Bf7c9uSLLz9q6ui8ix8tT8o/avk7/4PWYPuz7uaPWn7xi3ttn/o/bXn69EnFR53B7ped7b62j768d/fTD/1tDcFOmFEXzMj3ob+rub7jZbf12QAIrm8LIuL5J8gOf2tjc7DtdX3XixbAiFXI0QKaSDSDIt60G+jnKPispbXV/0yWNXZAM387lFolAf+r9voXrf4/+WVJ57N6mJfdqMnf0onjd8KCl2WdADEQr1HWehb0d9a/ag4GZdfPOloDXY3+1mB98/9Ry6CSv7u+pb1dFgIZA/XdWBzsVApfd3V3tAeBKJ3Pg3KeUAtY/Fl9cwcsClkI9V7XP0Ne7XxtFba0/5+XLV0tSDRZ1NnBGbvxeats+7y95Vlzd72/M9gucdDaAszb1tHVZRW0tXQCGuu7O17ZEEJZZ0dnvYKDDv/zeuA7WAESCS9a2oONOAucpN8GrtPf0NACWHjW2tEhyzoaXrbWP3vZ0hqwi177WwGchk6lbZe/tbv+hR+oqExNLlfOLrK0HcoaOoOvFLwgs3u6xLIuWE3dL9tkGa1tJ/o/C8Kyg6Xa0UH1cGqvgA2DHFUBkERt9f6G14Q5UBL17S8aSb5w0eIu7IbV266WNnYC1f2tahGyKK1luywIwge4AIqDajFnOZiKu4yznFqIjADUUotQOLxoeRbscMADLBTsxqWkFpLsaehsCTxzDP+quaU7CAzgKWv1lygTxAMOeFXf1IqcVf+ZkLa+D5v9nS9Afra2NHGkNXd0ixWI6xNLOIvS0nzW6g9wONpaYIBA0NERTquVOLxVYObFy84XsCp5bbtiZ0c3p2YziAxOvS5opQqnrtaWtiCIdJg6B5zzluBjkPatJLME13QH217QGqPlbiPrVUd7ACBsABYKKLWoFBRWcxBMkla1rANEb4taAhWegSQXy0wUIp3l+hRlfOJSUohCZJCu5hbUQLB2Ycj210iJD0mmBTraUAnREPXtQZy79SXIQTMntHwI6ln0ynVaZxCl7MtOtVVLNypQYho+CHwJIUyDIjfC3w7lqOhPPwj71hYQTqQfRH+cibiEhA8hi4QGpUUKf6BAApxg54pGVNWgU4s61a2qFO8LxUUr7kOL02GtN3DzoBnWg61tiDst3voQx21rQf1EsDR1BruauWogTdzwUkqCDxuBjC9axKS6usWfCEuTH5UjfTe0dDY2A/t3tiHOUW7iMP7ORhRpHzaCnQRIQ73GQW9sxuWOBgrU8Ac4KlWLo7Gzpa0LKBUIgp1lTb3+FV/1SNHOjsbn9bReBRpQBCMYXLKTsvyQbH1SwQATrFhLdH4YgD9AYoPEC1pfoGKJt/hCAEqDWYs/dr9qoeX6wt/FTap2gNFGJdpMXf5u8VcTXwL8T4vp8G9YQ51t/lZh5ojZia9XncFGywAiS06YSNikxTKYmjqekbzmXw2dHbCmvbZWc0vXi6BV0uVvaUVr6v6HsCBgiaI44H82dvr5iPh3V5AvUP43iDMCCz8sScA/OEoQ16hI7AUaeMZ1smAB+OpqfdnSaP39sl2YSPjFlxVQv1P8CPQUWolsIz4hkKhBlIik7fhKqCdRr1aS06YyFGNkvKhqF1ZuO2cCW2lLctsmjiLdqBRVPbeOyKDwP2tprPcDh3INLspa8P/aJQS46NAVAKR2iyL/S26Z1pNAlIYOX1E2lvmAr7hh3/HCgvRlVzfa5tZoAVhCTZb1R/YLLFKUF5ZYwrJgaxOwWCdJHm73NHS1wKpqd5a2dbSCw2JBhbqvwY/21yvieyz4rKULpTusFM55WETfgGDOJ1jCJSEisFspCPAVZJWAQAlCqdUHmrCWrLa+BfwcDL7iLKRiCaJEgYHo0tjJDUBRoeUFsFtHxwu1ALjhmXCNLAK3c+JiSaADGEVY1rxAkon0ES/rgPXjd5SAMgeeb+lq9XNZzZ0sYk0wCRo4xFgGtG35E3QmNN7bPDYOEMllq5LqsT29Z/s6f/y3X9X/6rf/RF6h1D6PP/3iwxb0qEowdksjlP/nyuQk/I3uFUuuG/mIvjjEDvdRKLxswMLBMFuJGZsFdnrk++rSp1YqZmLGzKUxN8TyKWPkmCUOvskNF3MjRixmnC1po5EyI3YM/3yTi3z45X0FEO9y4rD8ObFngbKxDQOx1b5i5kBbXnNBU8wkbWi0dJSll7TDAkCjx2/0eJ5NDOtbvWwsC9AYkbwRi7DMWDG7WMY2N43xE/jGD+M8AbOiDy+A9somyBZnvsmMW8BFx4u5Ra3nWr85kZAVM6MAGduYM/sPOGSDU2Z81+gJq7W1hRU9sQAQA7gAnJbZNab6PIO75Yig08yhGN88mGHpHDvYMuNryvgHgk7jHDOcQhdqVcAPjG8cp0RhagZA0M/WACWID/34FEgFdGNHMyVAUsSYgGd/zsLH5mnxepCF35hbgy54gFJmfEDbzHGQgDorp8XMNDteVtsgGLGEtporZm70yFUZC48C35QCwyU8BSDTSQGIFt8xkydsc1LPbmmRHi9t9FgaAaF6xtCeNlCQtQEKdhjRznrLije7bOvQM7hLTAu+mLP5woyNm0OT2miUReeM1JgcHgr17Q1gabN3mrNGZoklbohAbHaQuAMaAIGoC333ykxdUEcsmXWCUUI1iMUzrYAy3autLwCJ7ZWTXNd797VMmkXn2cGGvtFrgyJra+eX7GzOHIqy4Ul99BhREk3p4yMsf4mrGVjEmM2znbB3vSiKSVAleiRgMWLTZjJpTg3r2QI7HrUhymS0hU1jfgPYE9fJ5SVnkt5z/Wae7fTDf8Z6r55b0meSbLoXWuKKWc3BovEM71T+1nqZkci4MKf7tfkwy87L0YkZ2eUmWxoxUvN86FgCJBeKnt0LfXGgmImw4z6opCV3qDExKtQpAyCARbhAiUVAALpliEfvEYmSOwIkKahQnJ5PsOwACE8bttgusIa+3VvMbgspZ/bfgOwD/kUuzi2ozZBKXCiz1VSZvj0JawdWkXftKJEiD4pgRWiJLXZVQHZ7m0gzl6bMaSDkCqxnErZGdBAZByR1/zgK29i+OTSmzaXLcHmBKDqa4SiazZdSAq5IkAXT+KatjmDW2tyNPjevSjpFNySL+W1LsnB0arOT2nkMaiM0ioAvQzKBHjj0guEIM5VY1ewwxYY3WPbA3L1WhQohC0YQMMh6gDCWOKPaCMbcEGrIEiM7A2zW/KesdaOKDRIQLsrA/HGCN2c4fDEzhCtZaQMkepukccLhjKBZcCRSCg6AFNMXWm5GO9hycogQ8hYOeD1zb5Kt77PEmmzAeeMWS0DGDq3BYwf2yCi2rvJI9ci2c/AzkFda3xsQWWJwd1XHUK5YnNQei9aaJDRB40S+eLXlVWZOOeWpjfjeSLLDM+0kbubjLgnlDMZZg8+e2kjWTiK4thbnWaZPjqzFprSjM6AmiG3t8FyRBjPpYqaHJY+AF8zrSWzjkD7uEJ014tyGxV7Xk2L5Xqb0jZxLBLGJqDm/w456YQQcVHKxQ2B5RrSjZSVWkhC5G7vs6vQdw4HUYOMbIElgpsVcWh8+p9+8I6phP4nVEQWryWF2cwxDm5kbdjSuH0y+fY7nCX3iVNCaT9Psy7DDsHdQJaooOXbCwutSHLSN/mZLA3wdjcNE3z5gOgtrgobSsnv67Mzb8KpEYK0Bx0ZsQoI2J9X9LrQq2ryYR7Ris5NMqWG7Ao31ncGAoiwswWycb+gDRyiDB1fdA2aWkDeBQ/Nx+okQuw+k1HOkJsGmmDUGInrfDfSiZ9e+uiSORqseZnDyxtie8ihThIYzl+SspQFFPqWntPiFIDLApeK8JETcxIwUQTxyK5ggQislsQe9WBCxsXkzO23uL7ClvZIQcbLYvJ6yKJK41BJJpAuw+/uAgw3ebHOjU8ACYgAKoQsLFlSnY/N6bICd7BYzCyXB4VGTJgqiuAwOMA9AN8AMiXLG6OS7QFooGCNxMMW41B5m42MAldqLSjYADNY26NfoCDtJlIRNxFlV6ICHRy3RMDgDRi92mLgEM+bdGAMvE2xBwBjQUIIHjfW+GPWlgIcQRhFCtrxLy+Tt2GvoaFXE89iYJUWWe1G2Dx4hfNBvX+ZdLM+tH/36jO0kJXxqLypdQbSDY5aH3+fZUqokcFb0yy3F0QHOjCCrxfbfay2Cw4cyB234Ye3yGBsfzEANyfPRebMfOwQ+Y1c3xtGlR2fz4HBH54tmfztFiwVQG1G3dauFh9lVzmE1CaKg/eK03HhV9FHPe7WjSW3mgh1eCQsqkgez2wNGU8dLMPlfdgb9LxXMjCecZgsOhgId5pdIoLo+XFDddqGTMn3aTIHFwto8d4u09R4ttl3GwDGcSYM/mile75WBgWeAjcfbI/KSx0ZhT+tZQn+VjZzCB2C1DEmOXgHa4F6f+qkV7XbEZVzhTMuBylrMN3egryTM8JRqkqCTlOmHfnF6hX6+Jm7WWfgcUdgf1kY2zcSgNrtOzZAFU8sIy/gJcCSYw/uwdkAdlGlrYVB6ZdhX+Eif2PP6DY6YopB0U4pWXzksZrPmzLXZswq+lO31Ak/2RYRrhX5D6hp5b3leNACXbmzVnM5SEALKy4DOMB9wrzwwqHFOgZ35JcXbnRk2pzbZWFwYQh4Q2EQMzDYylrTshXa2TIaUbTyh2XV5SR4mrE4kI8WvuNuwPVimT64AgjxrU4lcWgw4q+Cm98hcjxlDe/rMMUvvvNXBk8Qkd4KNzaGbpzTGWMXJtbmGhDQTF9z43NB3Yh54nKFPj0vBwwvmbg4sFPAHVJfCDZJxuWPGB4vZMXPhgqqC68DGL5G9wA5eD0OhubDijU3Y+/NviUssX7LNM3PxQrXlUerM72inm4JftNNZwoAROZG1kYn5UgMDBj1MLlrdnKLuwZeI3UlMU1hOsfCvkU/G5i1Pxhm+Q8ERC2O8cztiDk5RHA9FE4ZDkqW8Glfyg0WK7azNGiB4QPZp8+PaUp9xtu3gXL5qMSBksbA5z908nPbGrmi2MI3NNrAl1zE3bGq2TDtLWEHFp8q2YSmBI7dGBJ6mbYFjziy6BI52cwjsKAJIJxl9FXQZB4lqg5eiRUaltIFlhLhJSbHnTPD5KwOjbre6YFH2hywjIGJBktqEUVxxJPSLs3taJlUEtgJNujSFEaPRY6gM9jx55gd6LI1eXHwQPfPdgtBpx6dmAhRGPzoonoXs2lqxhMuRHdOCYdnBBLpGt0ePaHzRgKNLNIMFDH6lFUPSucsMOAMh/pYwkmurpUQEFGOX8yyPxHmHfFGhAuyZ1wPQmEACpWAuYbjauNkyd9844hWlUzg8pMJ+U5vkOWonp2DFgFX5VrcIlgzIdndtZBR149fBKN4tM/duin6dBt9Tj42yLMoOVSmhc3AwwzdQrrXDAgfhKIOm4eYp/ABttKV+aEYhNX1mgavssyWwybXkOTkuZaDPwSMvFVNx72la9kTG4mPQdTfHSOnrESWqhqELGBpjblQhMQiChQO3sAJTUZvhPg+Yl9eJW8aXqUxS9u05AND7ckhyxWRwj8suz1AnToBiuHG04VFbTiDH7ruDQu6dT4tF4pZHNBrF2MDBhsoZRqrHTORZZgsXCoWVoB5GOmmfa3oT1gS1IekPohZ1donwr3OXUoy+NWRzBwyEk9pIwqAqDO6VQqwhIVNb0uLFwBM3ZaCOvjdng1EqUUjaBNamiX62jx1fXQPb20x6EAZGBB3DYiv6zAoYHnwEDHBpC3GorK1taccbIii/FsY9JOBJxMZInB3lHNhwZJV5XCtjvQ86MwqX4IrYOFCAAi+FHWMd82AIvenkESq7qxt9qt+S50rqhoMHHDvd1sAFiwtXJ9ngKl+gB4odMKfPjumby/ArVSDz9YKNX9BaLl7H2Vo/gpAZQ+4ErnBtiHhStjy8h4wXjuibB2wpgZH0mRU2eaOdRvRkTvWUsGRuXhsYZkM9aBNCCTlEI3EQWe6l58z3khrjynKGxq+03jRG1cDLnN5RnTKMcMRW0IvPLQisHB5omzlz4UTPWtpq4tSydJ6qaVIOfDtTBtxxI3DMcX/ssMBWbUuHgklEBRCHIBQpYrSBhmo+rq0coxWU2GMrK+Di6pNHaAGNIwugNJxLg1a3QvwR3GZANkQfbGORDe9a6/KpkkolAfZkNLh1LG0T6jOX79ax6MWv9bNcjzY6DWuUWsKqIfdS7QIBz27pM0e3bNW4smw9DiGiBvrYnXdZRSzayw7maWOCjNikcZbR5ndBniKbjbwx1mf0JGiXAttZQFdwcxOI6tWuMr2y1GYA2vC7qZJo8cQbR1YxtDWXptpG/gpY6m2RXDtP1MO7iM/1mJ6/Ab7Ux2K3xVRhYSCr8piqqMr1hMy8c9Dfma3iUeFn+7i3R/Hnd2zR8c05I3wFYFAzLX7GllKiMdjoFvWNyZQxgX9rwwtg3QCpbrG2XAmwHgjJ4BLBt/AbHOo2O4fvnsLSQAxRbbBH1wa9YzrycyX/DTnElxZfRDPvHfsGPP/CSGfJ5gSGLV6lSJ1wutj5kw66OFOExPgTEWVTaOAIw1qrKTGDt9IFhFq2gJFd4NrhBX12U89ue9vTHupXl1BGu1eUpVCSHkr2r1TrvUrka/RQS8QBP+44pntthEfBfgAPAEBE2UH7KtSGO0wySdWBGTU3yo0XCszSjpi2Oscu195uVCz3YnQ7sYeb8tzWKWZ6wNWnxoiayzWyK/T+A733HFQRGcRKTqwHLqelJcECYQ4Wr769oO+tENLfLkcd2iAGtY2BEfxciQkoeUDC0ZczWmWffvDoH5qMN1JFeTN67z47Pta2byzLMzyKw4PZZTUAgIqZIb2QQ9yC6SwHdmd3C88ovqPEHfpQv0NDh5WlTI/C6DT2DvwAyhIakLsPPKqdn2nHq6T7gW141Fs41moKsIMkjqQ3t1e9sMIyg2z8khX2jeGrtxIEt3PBn77Ks+islgqL0A9vA8BUVMK/bHLhq8tK4G3AoN53WMJjtFPtXFDoq2fa+R5CAc7ie0ExPmZDwdsAFFXlFhS1TiieOs8c/dC4AZLhdsJfEzEChG+LFVfCtNOGcxyVkar4UNn8G51AyzzZDyaiYnv0A9K0k7iW4TlW4KagsxAb0w9T+uIA/gCAbg5BSzA3sSUCQmn0jvHVM04lws2wiFmhH2Ngqxj6ws2evogSjenF8tUUaWIOiBqf5u4DQGFs99H4Ip/cAYHzgI17J422amDo4tUWy07bQy+AIE0ZhT0wOu2YPNUGeQV2Kgq0+ABut0wf4OZw+A1GIDk9RIK7Awz1RJaFiLiysQ093+yAsDBuDoVDLLlkexKjgOks2sfSGqS0Py2Z1daOqBmGWKYy2vENcsrSMmFEHFZwgOI6xOZx6PWJCHhjwjkHHKt5Zzz/h0x0bTVjbVVk+tnNLjWjBhhXzuyijAQL5XDDq3blySLpwcYco0PT97BF5oZwi58iPXy4t+2420eRpPe2YmE+kUQ/hvjg9iFleqVQ7wdbWjJtDflUnvRwINtxREui+lwmn8a0ZBRdwcOCTfDrM3JFwYa0kYxBsLUDHZi//wYj1tcZ/XrInNkSHhintn1gxElw9YCitP/WLDtjc9bcONQyMyBVzPUVI2WHQ42ZRWN6CWSAHZIlGaXNxfWJweIVxpf0fAyambMFbMmltDwA4V2I8lSbd1N2YQWTfzkqwP5WEQI/mfEdNGayB2IZ6rtXwoGnPNh8BPNwuU5lqWU2OqVdhGU8wXk8xqE5nAfFSu19otNoJffdmv6hJKhh1c1TZ3KN5baIA6XOQLV9XNSTzMcm3oBhjimPq5MuHx8F08YhQKcfn2IoYOeYQh2Eo00tuU+NMZv7YJbEpStrz3lUU/JGWrpqUwaYobFrXNlqfDG2oiXRi9NWcR/F7BnXFmKyGl8riYQ2k9cnNvXxHgxyTfcDFNCXK7joPDwp10efNfmTXT0xgTH41Bi0LyqxHfjk6S4zxmWaja9z3rzepKgCNdOia2x8joZFpXUwZAwsYhcOEJwnc6WGtLI/sPn8hrE9hRG05I4j5TWXhnLEQ2IWjE22FqcKen4DubLvDUwasX+zxe1LywtwHtJza2t5iFXiYsROizFnk7Ae2eAR42ENK8gFavgMfjKX1jAXC35dSnEWiK5p6YSWXMGAS3jGuDiD37TZdTCb2eAly464aOE4nSpZ4UJxR46xd7TV+b6Cksd/hLk+0RG0yXfPtN4pkMZQR9/jMVf4x5gfZ+AmX50Vr28IGjNccCUAKIeYpXDIW3MHwMF+Bgfn+FRbS+sz9vRZ/hCVDMCVzNFPfMztqLYR1eIXRuwKEUfJQMenrv1Fx7lfSftVi/vTCX3xEOHlRHXN1+wtoMe8McDN/NiiqA0yIbNAc2TJQTN1AX8bw1FOf88xUecuhHpgWaLg1ELB5Y62m8KAXqHfTAyiL6HsQ6DBdnWm72bRnJI1B8MUcj4DRGgRcJxPQESinbCc1eZHjdEZQFiJbJA2x37zWE6GijCrQKTbj86oPEiZVlQBUIE9L8+bi3GOmq05/SRfvIkBdObQEAL+JqINj2N7x9je09kShCM7you59Et5bTnJ+nb0k0N1QVK0Eyro+2lR52gcKuCMYQ3PTLOJES21yaX10J4+cGGkl/WZFXCIPYLRecxeGinbllSY2ABtafQuCmfaTiPGHBsqRBlwdl28mUYRMroMEHDZ89R5HFFyQKmTx3L+VqzQiG6zcAQ7VBxPvZDSC6sy7Gtmpynr5RAwD1VxejzuD3YrTwAahtqAjDIQy8bsiDPY7TmzLIMiYzIdLm8uTphXBRUEHl+/or0e2/fFSuszaEFns2ifLc5hki3FzUYugVXK9MkL+E+6d+rpSntpqKfaJSV6LI44yujJVXMvY+7tGNEprhVjbHCTZZNQoloRxWwKUZG4YdktvvmxzS73AUXgxosDI1c3evbYuwHGoXKzwoQ0ERILRmII5obW7nkYFphNGPqJW6aALS6XUvv6epYoRm2QOaMRI5oGpaWtY0alMbEDZiY/ogFkPV0u00/T8J9MAnCcSZVocpxRt6Dck9Ibt3Azxewkjw1h8BVWClpUSlSJTQ9radwmorAR0cqJi1cdrU31jf42NTCUtQ8y6aM5bXjBmNjESaFrmcNNgMyEsid4iDkgpynclY1E9SzfLoV6JtBheEGbn4fGIhljs4A7/bEI5odQnAQ32I1YjKfyjLyxTvU8dZ7hlQhxHaGXKJFJlOEJ4BBSWYiS3iNKxjTj5wpKNlmmH2QZTug4ixPKZgFn0AQA9UgN8Kjw9Ln7TN5sxnb0jERCv5kE051N3qgn83AjeXEeFi0MpmxVgRsaGWPhUTBnQXyCwQduACa6Hu6LM3LQ0ZLYwNVzQ7i1DEVachj+SShxJcexW4ki5yUCXikXvwJpY06tFK9OKdHKJuRJRDtJCX8YjE6w2fmmJZc8oytaTy/Ds3nHbHsQxI52ksOdElAbySQbKFhAuY9qSrg8JzZLpwOiX2CdX8EjeUvrnjMv1+wkYecBoY6aTYqq2SQPidq9oAgYHgKgEZeRKzw5hh6Ya2Ou1OFRb+4EdgrGGmjis1EM+HmOkRFoyoGT8TEzPigabM6z4V1sk8yidT00CS1Rbk9vAdO7U+q8J1fdxy5wzmAq9w6hhQjAHIyxyLZ6CMcoTGgnp8XshnY8JAKmPItiFEyHYmZENsDt4fQMnhuIpjwwOE+3WprL2vShITBvZqEXycU7xgyRrcFb4mFn1AyQg4e3aPttu9fsy+B65Lgyzra11WEnJK6jt9YqTDtzDMGjOjpjl5euMxqSMCxKAdzwJoa+gN9vDjGPe6GXcgwpnYtt7JpXYdzR52E6iZ0yWIl8M9NLK9f9Tja5TuwjANQtDIdnAU7Rrlbg4/nPsQE8jAMqg9fhskJCM35pnI8BQMjfE8OYfUekHzzV5uZF6t1bwVOvlbJPh1oiAX3/5LA+PqJPLuqxNAxtMxFHGVkoVAHV4VWeLzwK6oAhCi4+1yvCb5+/lkkAem5PnziVtoC89MEbRMBizNlRvGXJ6tcD5nSSMvqM7T74o5idVS1Vyn4BbxnKzd2CtU0xOoE0HLsAh1k7iePeQHYW2SO6qucWaHua0n+VPXP7IgoHiFjy1l0LvR+6OjVnrnGDgqcLoKZd70XFC/RUANWza+jGjh6y5SmOQt5Su3yDwd8NfmRv9NC82jd30yx8I6iamsGzt6AfYRIKMpVrMpzYRPe7wd/d3FXC96aonjkVZ2Nz6E1zz4H8a/yMT6mSVjj6UA5W0BKPQJBVo01MY+n5GU8GvwQZB5+w7oWpU9hS8hCUCzyc4REs73Zpqa0+2zECBBh9o9zeG2WZQVqg7iTD5TRWOImD9SGobizFtNgllJp7R+y4h09vFNQ/Sw+yRJ5WCYWALQhb2pusGzxKJpLh746Td450VRwy1QNrUBvpcR1/08d2geBoeFHKxNc9I7TRhulE4czXPaMs/IblesCM1w6uaSUj84R32EpMG8lppztyIeFpfZDeNl45VF3NuM8HTmerF2RkAacuc+52HWgZDg644FuDnBkHtgBtel/cFQnAPNj+N5jQLA4E8G04nNlpBH4DNvgaLIPBI3N2iA0tgVeOKAHNFy7w7bhRzNaJ57X4NMwTRcJ12rz2nkBBkF2pWDLNgyCgtDx5IF30zBUL9lYKXFRHx33CN8TMrO1eLRkh0DnQm3i6AhZuX4QjPqrP7bONY3A+9N6cedCnX0/DGO7TqLfl2oPPDp1h6vzSCB7YONJWMzTAW/EpzgmOp6He1z0T+ujx1z2TYH/RSYFi4VBP5PXFAQoJEvJheUCPHJkYVmYjq2V4gsuWZII7QPQ3BTs7X3u5ozUYeMZvvFA1gtxCYnlkSuNsSxsu0LniuHm9oPemHYsPtNRqn5ZJWZG6bApQBqpVP44Ccos3MXPhwigsgIRj2zNaZIFvIGBtVKfhnWJuUps9Y4droOtxXQ5ugpVrTaBEYpwzd7DZ397d0Qa642VAPSo6Jx2XMLs5trLvrsmwLl7hhEqnsMmYvMyVw/MmIylKKqeWzky60XFjzJtYzk/qYmYhwPbCX3LteVP00PI56je34mCJlAaPu5XAU0qGOc8yxIjp8YbaHoWFleRXBisNVLhDFguv2yuMobhVdcf3tuz8P3Sqxjf0tUnwZGwG8LjpmAgoYmegjK/X0TYHkbJ5AC1dLjydwUa6bw7jeX3FUX+qXHDkABNL7MvKZDRzwLaxULjODvPDREj1dNQ4PMQz1UrIAAZC6xBWJhjBkupsfBITQi53sPnRnNjuAucNDCPLHcNM38llntm7kVRyG52XYTkgxmypep52IO4Uc+dNFTNDxtUApk7F8CStbXiNRtG9B/EfW6GUX7r/IK2PXIhT/nwDAY9GrcQo11E7XWMTs6wwVYYuZmoG43aFKQ+Hcpi6/IFAq2LMTJzZQQVMQuSpjWgOL0fNab4rq2gEFThKeeRsmbrQs9sCON4M2XJvWs9u0a4WFAq/NjdSzNwonqwnROUkO/6A6qxE5IrCcrg8ePoFv/QgD1YKrhwliqgGuMhW5UqBb60Ck2qpLRnfEyYOj/q7g1r81oSRG7kJRdehOSnOy24xGDAkcjCGmwzcbrdXEy8HjJpDMVSiwBX9O8aESHbZQUKHcTXJhBPZBad+P56foNsc8NjlTrKseDWmHNZ66rh+zwEylWMmmWOT4FLZL8vHUdAMF1ymAcIJ5YtzeDR0MKzFKbGA7xlhlHL3CgPlsWmwBaglPxwFJZEyffjYGDvHOwfm0lZe3VPnRWnupAN/qzvnYS9jq91iZlg6KWL53hya/HivY98RnObsLOYbHOco4lJCCIhe+La32H1cf4M4xU173Cs/LmU8dr3AaJVX1/JyzzkjKbbAHCnmls3E4FeXFCQC40l1XkHQw+9oUZEQQL0LfsRGUgis8TFqRoFwiteStFKuThKgykMRz/zdJcxcLHXenuM4GsblK0ZB5ncQjeFTDDyom9xgQU73Glu9eJJRYhV8ejCiqHExt2r29FIXuFa3evWtazYNxv4pj9RcW0dyxUbvlx99YF0L7Gvp+m1H4ydtz37ffvfeFx90d77mtwR/9qS748V/tLQ/wLuYW//Y3YG5MQ+eBbs/6Q623b0TxO369vrGQPudex+1NN397MmTJ3fK79wTVwY3+Vu7gh992ejvbmy+G7z3xZcfiB+6O18GP/rgS/We4sof4Jpu5zXnlf9YW1lbW1cTeNTQVB4sr61teFQdCNbVljcEH1bV1T701wTq/E21/mDgB7iq+wce+jteL/+9x/1e98pXln2X0dWrvf/lk//+//xr5Q99ZfXf1p2Gb73IUb3t0XvRofsqxPe6/bH0xYel7oR8r3sU1eMP6tV8//6bf1Feoqj0Vwdq/I2VVcHGQG1VzcNKf3ldQ3lFzcPqykCw2l/bVN30MFhXXaO8RPHvDyvKlR4aA4GH5VVNNY+CgUBjRTBQ3Vhb+ShQ62+oralsbAhWNtZV1TWWB/2OHiodPTyqq62uLC8P1FYHKisag9VNfn+wsq62rrG2qSFY21DVVFVXU1f90NFDldpDQ+PDqqqaR48CDRXVdY8am/xVdQB0eXlNXW1DsKay5pG/qeZhXfkjdw8/zIMEb3tVQgUS33L4oQXbtx3pez+T8X7D/EDPYdwymCqleLV/+vh//tByynnrjPvWF/edK6UuPSl92UipCz6c92o4FivOjgtiMT/3lNWqteqSqAXZWtcQaGooLy+HhVHnf/SwoiHY6AfMl1dXgtx/VF1bAYv+jqsHdUncdfX7ANyp4Oe/b7p7p77+zj0f2Be+8nu+f/B9+tT3+AdbPw8Vdqv9UdfPtx3pO66fbzvM91o/D8veYzDn+qn9UdZPiciVr2TUyFdq69nn3q73lchl8HkDOr4SwRNfyfCEzxsg8LldcF8JN9dXwo/0ed02nzuA6nuLj+Qr5ZH4Sl5t4/PeNOOUFbVOWfETLf+maIlPXqhXu/ucd7v7XJe7+9y3u7/tLQbXOxquVzZKPs7hvCvdp1zC7lNvXvc5YhjIi5IZP/mXf/5RnyxTTUj5ThZgPtjZ3oFPZP0or5R960F/AIvrW474gxlf7zOuU49U/vj2dOVfzJ6u/MvY05V/SXu68v3sgcofxR4osfXs3dn17uaVDDtSId5rVN/2uhHwTycyPEE/Kmvw8zwBeeUDim3rBRA7L5PvyT5r84Ns81sNubxt8P/JL119dYO81O5z6T1H56avU2dXlrLvK0va9xUlrfOKv6h1rjJvxV9sNVb8ZVZjxV9yNVa832qs+FFW46t6AgxfmsH3WRqC3BF9VY9H7f/E37SBKkA7+E289eDJ+/JmWwWe0ZoBE+tFN33TQ0ptDfTF16CfnxVqb2ymska09rpbMPfO/5KgoKeVRGVnNMyVP+VJWPKkBXkTcOS7gsqjgY6zuc4H/Wj54vMvPNPU8S3ElnNFV/xIVviPQ7O/SWRLbP/H7//w239SDM27zgjnX1ok2qFVaTTRbUD+7lZ/V30HIOWzluCrH8c4/a6Df3/B+V1H/qFk6bca3yFeoeV/ZeYRK/vHc2i+5Zg/CqvcNuCPyCGeYd2M4bW1/ouwxo9oab3PQD80E/y4dtZbxypF7h9YY/9tv+WlJgRU/whuvb+2ttKPmxGVgcrairraYLm/pqG2vBL+1xSoeORvaGyqqKtuaPgR+P17Dv2dV8D3HPd7ronvMrrrre/qH8MZ+ekV659esf7pFeufXrH+6RXrv/or1mokgwcxqn8S9j8J+78JYf89xLpLgv8ko/9Lyuh3S+PvJX3/anIWzOqqH9y9qvrHmkZ/U2Pdo4rahlp/5cPyRzU1tY8e+h9VBmpqGpr8j6qC/ppHlQ8ra35w9+p7D/0d3avvPe73cq+qyr7L6C73qurHcK/so+i4iNRz36iA7aPVlu1KJ5g9lkDVfw24hDxS70r3lXijxOe9UdvneQjX573e2ed6SMnnvufY57pg2Od6iMTnffnI57nk1ee6ctWD7J+srp+srp+srp+srp+srh/S6rr/k85Rr/nmYDX6ES/0DqTyMInzWTL1yQr7Vmb7xmr70mh5i7B1nbbjWl88mBvsauby+UPlPbj7nPOaOzrwLIXjDnn1UQbrJ17yofP6f8814kTrBkwRw6PqeMgzKDNa1fPBsp/2oKNXcROd/fIBwEsnOTBDmSNNvjsDo7d2vAxY57H4kuVq5EPr8hrxeIXrLl+gAYgG5fpWvlDl3YWIm7aW1laLJF1Bf8NL+xHtRuCWF9QvLmbxp8xta6PvhpbOxmZY/J2YIyeOcbsP8sNcWpq6LVorDxg5L3t0XXGoXpVMf3f5rb+aKPMN/4QF3tnGd78w00OQSXy96gzy8zM8IURkpODfTR3PRMYKftHxOUfCCGed5pauF0GZQuJvaaUUkp+OGP4Vjhje/xvf7VTOXv/O/+JfUI/8a0tb8G73H7s7733xQUvT3e7XL4IdTT5xBrses7E+6ZIV8bC11Yc8c/2WutQpmfxdT+BvUNW8LBS6c+fe/bYnXQ/a+DHtsrv/K/BFxf3KL+/9r67/+9PH3+QWn8IfUFb5ZRm0B6DayC9ofvICdFzwk/buu22fVjy9X1F+z/IA7jb//ZOKulCo+e9q730kD32X8ftLkiEWHeb/HEzwfzaSWnwxRHfGhfDpCfwniVXKHqBIu9t1D4+KS2Q1+/GkOp/YJ23P7rYHPgkQsn7G/3QcPcdi7zEz4b38/OfeIyyfYh9P7zmOqcs+qt7eR9X79lH59j4q37ePirf3UfGOPpBwjS2BJ8L5r//4t598/EeqGArhPx9Z1PrZzxye4afQ6qmDDs+C3XRjwL91tnZxMtx/BeYGJ4xCkFDoZ+rVAhY4n4ooRMMngc+flOLzXwHpfx1ox5+Bzdtfokq78/Ofl67y90/K3/bT31lTVdF17x9KV35cTlB1dILOffIpAvdU+r4N6Pw2tJTsEMrBFf4CJt3Q8rMnT7DhPd7Jgxcvu5qhENcB7/ll9xOc+3sypojNCFJ+8YHPBw0lmm/h4C8sqNsf1gLY8P9/R/AIeKEAAAZoCEAvLJ/y6p9CvadPf4F9/uIOnb2izCWcj89nDRLggwTcgwTec5CAMojVPfQuWAXaI+O9ZeLfYlV/oUAM82ogvDR4ENPwvphpeAtqCNr3ERpu+paaZNWt1K3is6hyT6LKO4eqUnOoeit1bdpWcdpWuWn7fkMElCEkfjyUfR/h+D64qrwVV5UcV5VuXFV6J1JZCleV74GrSo6rSjeu3m+IgDLEu3B1uxJ4H1xV3Iorjio3pryzqCiFqPfAE0eTG0vv1X3g4btw9B5KDrWT9bOl3VTVZKHZTtKjKl9YDR3ZmpZWsTtQ8W1j9bN2VCHw/86JQ4Fn5mr3YuJQDWYOYHjwKvsP8P4D7v4D79d/QPZv9azgtZQAdloHZBbWtzc8cW7l8x//wZnV9/iuM8jvqFPlqVPpqSOuC3rsUMb37kllzTHtRrQTzwCpxbFvQyxnpfpAwxN3Ltrb56RuqZSclRPij+w1gRC7SeekHEBiLQIPqVxrQJppbf4X/+xv/HVHIHi3iQRBExpU+L7A/Lj0Gu403/nI+glfnVV/Cig/8TeR74RC/Itu+bMrtt35SPavn+T13nP7t6DdCV6IfDZq/9Rl/0Qvk9k/NSpD8xu57Z8+u2Nx5532O+pdUv/2Sf3vfvOvH/ue+GC2MgDz+Iuu9sd38FGU+AVdpn/nftvjivutLx7f6b7z5X07OkM11bvX7vBanVBLCdtQNb3vBu97589F3pGdqfEc0V0c3zTEK8/O5ux66plnqgcuEqC0FIAfyKiQ6JGerpze0ffj1GMD1FLDRVa9SzOzzk52zYULe2QZR6JK6rOTzmGVgJfoT3mzkfpr5dDZYTJRb/oCn5CZHbIr8eic9at4p84ercGiAgYxJBHkjWc2Eey4l8DZ3EExO4kPuWB3Vq0PrFCjoHxy3ey/sUfDKiKoKCoo77TZIMsYpBgKyDi1ImeOINuBN8ER/Mp1Fj5VkKPENSVytOyelknZ/VAMU/ShPGdm17ACpQKU3RS+o6Ti14ptigo3h3jbZCat4MQKeYoayWFzapedvLFrqIFQm4786UkX7mSEVXCQ9e6Zs5oaEBVzW8NbzFEGqF3i/HhAWFS6mWeZfsCBs8YHdmBT1ON3aNP9hxIVnRZVZNBTsgDeQVk4NHunzfiajVg1ICpmE02bW3FtadJGrhImtRDD3/ax6uBicQRPRS3+mpUe2dbzIw5i2VFpUfEkaZ4uc6RI5CmxV0Gxk7i2vmDuFmzgrYismGN6SlvKy4WAA1lxWksc5KGCOTRmV3BEb8X8J/iDeSsFCTIOZYd1JatrqS02mGTZAYXbKeArAFau3bTx5IgEixGVS0+dRBdhfjGk8rKjjSixJyBmqLxDacP+gYw2C0Rt7LKlVe1qzjWYI6Jvrca0vtqnXxe0sxMvd/OtHTFZ50X5dt1Wkrhy50f0q1xX76xr7wqpbC6vineCbG8aCSiUW9sV1pQBdqpVzMzh/d788TsXoHb0XXSovFRkd/iBcnGIhdIkOzyj63SdICqXiggaKU+32F2ql41I1BNGHaLdcQmJgFF5JUeRd+regeiRPzAka3HW8GbiirrKFdFOHCkZ1oJ91/u0tS2jcIkGkZM0lJctwPTc6exElLKrKsWHfIRI0d7qBqkAQHmaxwbAveEqZYC8rtfJ0N69Xkse2o9oKYJDSUUW9fjzN/TwjYLgD+SmjVwo8nVKp7khdnQsHu3Xzg9hjShDin0e0U/fG1T7G7t6z6QiNu0NIGmysJUVFh3SznvdRtXz1yUtiaU9Z394nlg1JPAu3Jhb14nDxmLQ/QXoCC/3Xoy7tJh9FNmhYtNRh/psJQ1QX0qrs8GEVOxWPdTtql7XMjMsmXXWEeLNNvo28GkWx7DdFoR8n8xSOxH+Qu4K71Cdi9xEUwlLr5yUqIg2w1vNBQtGYTKUshYUxWhdASQ4Rblw2Duu2NmTc0H+v57Ed2KsTq2a6q6fZAmkzXmvNpNnJwkXxZ27gpJCoPJgDBiAS0wHf9u7hvYCzwyCLJCwcB1q3X5ki0vr6nXn9LBeY6ffIhSsf5REi/Ng4tjoktcnqRyM8jez6kQ/VqSNQ2mlg7mhHZ3pkTVFqmI1yrKQVDfykVKsjjW5VJfiHO0P18i8z8AznoZkmyDFTA94LF9dGqMz+ITRSkHfW3G5Js/qu1pftljqp5gd4w0A/8ZiDz6bNJ9xSe1nuAfH88usMSK8CT5OfxLX1ybZ9YhLcz2jDDC8DkBgL5HgbcCVBD8I7C0PXEpumz1t/pgrOrA2v3mSWKQJhy+TJva0s5zL/FTSaVQb1IjuO/ToB+rTZRZyZgg59PAv9zJdUsm664Ea4Psg+GA0vn+Rxzva2ca2GR90tpF3Qlhtxkb4g9+LPfr1Ej6fMLzHGVHFjrw7wmqzt+wj3x7MSf60AHg/2kXYvJngBpxzPHHXhBwvzF9XnrvSknv6yiYy17nbb/beAmS1npz0qY/IAK/x92PcbjCO7Lo1yOphZtMn3hvhz7DjA4nuFeq6XUhi99CnvvDx1SW+h9Kb5va2Cr73KiKrh+iAT7273Duq47IiibH9bzLjAmiwFKGtxwjwXGpEbemycp96TTlLLDtWTKtorV5/ZDUe5+Nab3ABvrSVY1jVHo1S4q4k0cXCAHaBrzaTlhnYYskVL7bklUpyyqM+GI4e/gL2AAbjF6lz0yLhba9ewWR1ETvwafOr7OgG3xbanKT3z1zrx5WLYEnuAXwqffRYS23iowL8bTbnmM6MBdtVtd7Yowf6vG0cSQ22+p1Nqo/nOWnjynsQY3keuXOJZlc2g1DgyuN09EqQdyg1K0Kggx6Rc6FP1lezLWzTCOTIZsFjKrgzNmQ8Tt/Dp+np+TQPgT/wZHBYJlOC3eTYSQafJ+hNs9SMEwnem22kZlYfnvM2Um6+ESN5noMrgQglU8Q2Ko4B4xGQL2bvvFG4cnDfB+pN/s+C3b/zv/gdjzl1/er1/xt8fbftOYV+255jKJX7gjKS6rnT5iO7phDVjrrKBSZKTXFRn6OmciGjDE9juSz70g30r579sRsEDsHL99z9z3xPHHkBvNbHra2+UMh3t+QPT3xffEmZKj+D5p+2PZcb5wQqqbk7vp//3NvxPZ9oUmpU3JMOtnYFlTpfgKjqftn1+E5LoDV4576v4/m/dbY+vgN/tWA2wX1fY0PX40/xoYUvP3ADcM87AvQo+pYIk98Ksl50Bls7/LyJIC8OdB83txuDfwh2d74W6KPAYxd0W5opRD5Qt6ygEAAx6LMyMxob+I0jdroRYq+r+wFMT15M0thA15L8suKe9RPftYBy6ksBz/cFViHk4dXRHH0fYRnHIBbRJ6ARPso/8n3Ju/iZNSOgvvW3tfvm7rOjqakVzElvtzjn1nL4EFCCH9sYvHvvI/GNR6KefgQ1HgDAv/E3NttHIpra733hw7cxfE3td7u6oYnyuIUPuE7kLFjgKvAg9jqeW3jj4CDEt+H4HhTRKLf2iqzQ0v4MqotqHzjQYP2sSIj2ju6WptewVu7CdDg2WjgP3I4PqPNdMKLwLdT7JPD53RYujHx3W3x//8T3DiKCydsKJFMgVrEhGaSFOPklp7Ho8tOWp/d9gY72IBSJdDB+hKUNvgMdjQ/oTNVvWoNtwfbuu3da2p7hNhrAiGRpe9AZRIMt2Pk/OgAdrxGW9o5fWoUA0pc+a6Igb3jP3W221OgK8rS7jpfdNq7uEbl/hjDhRAVsPDMLR+xoR1rhbPDvIE4CPtpftrZ+JFHn+4WvApHq+/K+71FNeTkuLaWlMhZHMQ1l8QVHetuDdkBup7/1P1oC3c2+v8drhFywNLYG/Z0W+N1txAnKwnruXFOAdReFvvyAy8l3duueFeoxx+TduHPM59v2zvvu6mwUIINEFTXK75USr7/hQvmuW7BaaUluIWyJdY8oxnmVlfnAunv92GqF27JAZv+zoA8GDATbwIKxT+V9/D9/I+4w/uL54zu4d3Lnfjc3ZaM+8sPwFcu1/jv3u142gHN3tYTm21KBLYn3dw/4U+2bRiRLT1yK55L1bMGcLaCLApYQdt31/DXv+c8LvWhbG6NRffcK418rK6JvNVRXVV5e3sbfIlMCauKRaCM6qK0viLCY1XvQT70vTnM37fwSn426JDeY9w7ONEJ+Oss25sDC42DCX1gxom8vwBR590oQSLw2qc8ci5iJGItvewoszZ5yR4HvTot35jDewEdUQyl8OAqGxKbQlO2d5i9AcR+ZHucWQQ0xSACzlTssYswv4TCEfAy8YoyE6JHpMYZO4QdwueE/bS1NndFTcr/97EHFn3um62p+Af7bMDvuYYk1Lfnmm1yEHnCOsKtZLZll4VN8IG5rzlwbNNKzel/OgoLMN8EQEz6K5OOLUYm8BCCiZ7fFDz3XxvYwR5vizfv+PDgjXHVy0nmB6oerXjjV5i42udvC0RYAWVYigQT+vNODJ7zzrolyen4DDHNCdQ53DcCBXVrDt4OJJhWVPqRGfNAY6dP7ruitMWn+WqNaFieNip543w0QHBCljx6LUfXRN/r+KHj4QHZzaIwwwlkK6t4clmnxLXw1cRywxBm5otxHYwKdHj2u0EYW2Dh/Vb54HcZHZJdWy2Bx4cObqR4YRfii8ztl+Nw2cEFmGF9Cvc4K9zi8CZX4cPwlLny3ND8KhAaDXTmE+88f//pf63/9+9/yjAUr++Lxnf8rWFtTUV5+576VqwFFTeWNdbVYJBIxoKihqqYuUAdFIuMCiqob/U015XjMuJg5gPljWaCuoaa2EaqJ7AsoqqxrqG2qhSKRdYEtyxurm5qwiFI7oKiu5mFNY4CKkMURiqaH5dVVCAXlZGDDQKA8WIFQEPoR/JqquqoaHJEzDjUM1FQ33UEpL4+e/v6fxCH0L1oCQFSZsHHnvidf4/PHlZUPqu6/flzx8EHd/VZLMjY9tpB2v/Wzx3dwfT2CBYZjN3MhwzsBwMATL6Pn9mBNQf8vGsFw149P2U74655eIxYx5obobzaUgCbwhxZZ0NLgCz7r6Ah04cIaYldnxUyUjc1hnC6ZhM5B6kJNjPdn0zQW9N3RHcStuF42No/e6+E5NcXq670gVWBC3+TGsAKITP4OLvicWqSHJXe+7gHf+Pmrx2Xq7EOuqiExq5WCMRCxP7Sz5ZCcIm+zgSCaiUsQp9BNGS4eRLSd78IR7Ux3AUTXPqhBRNc9qLwV0ZWA6MpHAtFiYL4bX4aPVw4vEdYtXNPjhIAs1/OEHPvT+umcRDTN1nrecArxy//WT2ct5Jo949pCTMx8ZgVWMD6ImLoAtJqJCxC3KEqjvSy7pS2eQWtcC4sDxewYFdKLi9rSpES3igML3fytRagUYlc5nHtkweg7MUYnQ+pcqStRRO9fSjwrGUMc0c6Eoc8f11Q8KEdEI75vQ3QNILq6XCCafmQH5wAMKXjJzbkhi5sRn8jKl/wN4/Aoov06TWytj/cAFBLbuLT7D4iDENVDMUAoJvokRkE2mL1DEudgCiys0MDEwcDzKAuTWB3foB1Zh08Q+zjD6Dl0A5VxsXAoJapVLIRcnYaoGOjAzubEhxudfIeUGNeRWPX54+rqB48Qn9W347OqHFWwhU+2sQeiHCecPigztiPm4JRQuQKtVAH1CNQB9G3OfXVpJwxllmxMKj3hy+rRS6cs0JI9KChAVG8uW6+PjxG6OFS/oNFVrBIkLJm1GVWZc4jGwi0S/nxwyDEXC21qohlHm5pnxs2g1VljAtmX7wt8/riqmtZ/JWDzFjTWONCoHWWw04MNfXEINJ5ld3KArN0hwqda86tLIw3Wzqgx1Qesa0sADqGINpMs5o0w2N67D/P1CFlc4LkFWOMYqs3OCkvPErVgaurxPKx9lAAgiCNRAozGIfD04UE2Plm8GiVehZ/IdNAHjvDp2vU+PXslrMOjXhY9QmP6YAHlOKGTkHgwg9QhLIy+YYfDxWxMO9iQ5FNxHxJsYQGBRSotQipuYGqu5SBzAmktOFICYS1UcSJWvmMtVNSitrSEuHgHfjXFlqcASdChXASZ/mJui2XGyIpE2RJN6ROgPpNcPl/CH6CZpNZUhY+9QMbmwapH3Tndi62SSX00py8eOqkpBFziBuqCAcvfL3WIGn02bKTGEPPzq0a6F52G+fFiZlMb3bKXiYKOkDqtEDgUwEAc14PXmJwEUPTuh/CfgSP0dc7mtNU5lE0CHOopOg8/SNyrqZYC/WqmJYj2R7SGHt6O/krUodU1NvqRxrlZ6E27fMPC53LNLM7jCPx3bXgBvAZ7rYCCW4+Z2S1SlVQTxfmRLblVsk7EcMtscZ4nuFxCa2JG1Jw8u1Obm9dGetgSvipuHO+Zm4fGxKaCV3ueIRpaVgq5OpDYkgmnHFXOfNPPHz+ssFBVfSuqkFNrLXHDF0USVhk73IC1ry2vSTtjoQCGBfAipXOiOozktVGU1FwLnrGNRTa8Sz+BUoRqpDX1szVwjsyELYasnaM5nQwXPhpIBSN2YiSTkmvProGB2PExumyEafg7u6EdD7GNAVq3MBEh/bGPfRRJ4Cgk0cgBZxq61PEB9CN8gHrc1pQqpkIADO4mHRbYah9iGnOJaLTD/RABQPCyzFZI7S6k4iqE1mBfjGoKmSOEaHRK5XAl95cY3JH6+/nj2odgHYJ8KX8Hg5erDE62hjlzbfas3iUj0bjZuSeFDEgMslWmt8A+xIfMiYAjcdC2goB9N/r1lLRnbFoRBvriej8qQBa+MfrAmz5BOQO2GgwZOWOHS+C1WHRDt+0oC9YgeEnFm2ke14ghZSb2wV7XCzkUA9cj2EFsHFAPrfW9FQIBc/FW5wB5SPPdHG7Fb8yxTJ+9ThR0hdRps6WRkNpBSB0rxC5Ru+MG6WkkpA4bon9gEsb5OEg/sdZoVM4O0EdmF5qZs0O2irATs4mIdl42qPlabi1VVrvUvPAbLQrisquQCgKE4eiE8E1mB3lPwvgEAzh5Qra6IJDHzncZqLZe4N4UurVc1wOUMIiWToBqoA6BsmJy4SlJvqEEG3wDhhCgQa2Cz9BzyLgvgOAa6/hkub4+gSyfONQjCRY+1k6ubWJZaAmpnYYQrPUYKHM0tag5ulwo6FQ0XG4iTR1Q7has+kD28BSnX3oKFiZBFqIBbQsNc+MFgWRqPOiQSiJQ7e0EQn+3sloQ6M+LU3yjnvMaGDNm/81d7WBdXWWwmjClI5pCHc3VupHPl9TX+sohhh8u0ejSTjgF43m0Rwcvzak1bKIodIsuBB3ggp0cUAfmdAajH5bFywbDBuh3Hnf4umcCClmhH/P4Vre/7lE8MgsVIXUyIbV6iOo4/Vo8QWC5tcoBApBY5Q9qEZ01Lj0jIizSIqpWLSKYoQycfnWJkmRvEsQ43yO2LCO0iQQKwVqbzYMKEdZNIVfS9tEi02TGYrX1ZVy9i4fayIYRlg4uyyyhBUSjT61BIzMxIMKCu2mEgwOBRtDBOsuNE2Rsfd/o6ddWM3rfleraSjyE1PmE1J7Qg9VHD7UEMEckRG2AVaF+SPTdm8TI5NJeiEAWzWhe5sIJdCuaSXrYhzXI7+AZlphns75gndgA9f+QyFJ+O1mqUZE8qpWKZN2iBsy5mFsFdsKYMXYp5NH1GZAC9B44a8l1PFMQPiLZgs2SJzz0k5TkgeVrpi4INmOMexwLKxhTgMqny5IqPGAM7gbOOtoP6gNUKGaNXi+BjEBJsZpCn47Dg5U5hCh8NvJa74QYfHGCHYdVj9iLmJB6riXk+IVGZKdHEs3K08GKgYXrbRB8oQGW4GbWoyrCs0eaOPFcVWmhOLOEua58EtQLYDI6awxEUAWDWZKVJpdxvo8yPjcE6vqbHLg84ChkWO+F2QslmNePR15yM5j9k8yWaeDyJ7YoswXjoVLaZNe05X2wbs3dNyhqcIgrVfgAisHsQvtr7MJJkWImiSHXjbkaFn7DY71JpMfJG2N7CgDCNbv7prKcDQ+aUyswJkoh51Q4l3CWQg/wYEKdEqqD8wnCgcs2U5EcUkcNqR14KMVPqFCQMz2Ftjoozwzimh+mAFqVW87brWtCBt/eTitckaCs4jdSXIGI4mELLj1K0ar/Rpu70efmzfhaGd/dWAeLUyUU2YuIlWgaycLVYLGwZJ4k9b05kO0k/WAM/XpIj+w6aYUuFafVQ6IVfmenMeVxKY8yZWnPpliNl2JyQm6KqRMrSTEvqkNibD5qSO3AQzGe/2N5emB0Y2Bg5dSm2MMaS1dX3rq6qt9JMenq2YHTS+3NNts6LEGuwxQb3gDvwNy91iI9ZSizEguYTH5YUCmGRn/2yowPYHwC5PrMAZJo4cTs2zNgUU7vmAvn0LCUmCNa1RGt9NgAun6zhWJmQVKpqsS6kpNwU0lOpiSJvLgNERQ0MIwakh14SCTfQichmI+A8UxePY41OimEYDWSqfJ2IVh9qxAcH4MZqv0rricYV6BrwN30EgurZ9bYUd44O8cAx1i2DDUTSLerPK6zyLZLIMLCQq9mfAydhZM4gjA7CENLVxQZ93CRr7OM3IUgM9ojHwGJFRWCiqDpwemNjrCTBEgrHjYfBkIaN1tVzhXnmamHnMqMBUU5rm0x6SFDSB0+pHbgoajykj3FzwdnQCXjlBKXGM0QwrKa07Sq/B00rX4nTaVvzDdCiKbF3Ii2mgN+AzR7aYobO4kbmKG+vYGb873TZbTZLSibSbuXIfS/UtCWwHnAXSmk2sEMS+dQN8Z32FJam4uj8QE9nM3x+oceUiI1o/N1kphseRe3V3niNVvvFfQstTY9s3TTU52toCfHsx2895AgJCFAN0ntoPQKbehoJWdU3aDCDvsyXJDW8j2Ryrp3ULP8ndRU+5eWCkiToxkMAu0kvdTkq+oC12IiX7zaMrcGy9jBltETZpeXDjruL+DuPiccnk+LYjxUf7OlzQ2xtR3t6IzMR+M4Vbze8wrV6Pwjop1IyF/Ka6ktbXmeLaVuJZw6IY+9okxMLkRAqW1jerAdEsPzgUNqBx7C8S0EsleS6xSZ12P7im1ZwYNBVe8Sq7fZKyLmzwPo0og/W0PBshP20gqP8kytUDYxmJSLGIgEzz9KWFRoxUEF30CER0fmoQ1mPkTTLNKH629xAn7FgGi2oPWHtZFNJ8XQv4rOV5QTyTDn92SXXd3AYGCjA8vrszM21RziU52Rm17qzAinWt+ccYjyX49clTBePHgPqaCEZH+SdtYReItsMBUOBG5gUAjvYR3ZLI8eVN3qEPOEFZtyIPAo4lomjrtvnhavBxE9sF7wkHzyhG1O6tktsEgUKWrEYsbZEgCJJuPmpjF+ogZoMQqbGROf5wngRvvXuSHcmz/keu9mHvrBfQe+B4HBJd6h7FmPJUD+FDM3FHHiNt0xMDb+fRjRznDfoXizCwJKP1A0bXhHpFaBGzkexcpKHj02yUyz42WaKf46MaydzhpDe9pAgeZq8QyhBHefx1dpMwEjITyuCHIZzyw606W+ySUAmVDBOMxbbe2hCKkoADbmoDLUIfyqIwOWcXVkNvWtXnNpmX4y4hMsD7wVURmIwieCAfAv/EcMagVX8FeKUYeMmUvEez5ljBwjv0lfAKuBjcnSS2Bm8g7iecAI7vqNZe3vEDl+5KKzxFrInjq0h5Yux5CPvo7JDWHRteophsylKXM6ScciQhgxn4ZfTrWjSR59m1ph60ewPkNS8YakcRUipNEhZvEBIBpn2yFpk4WkoA+BlNEWNo35DYEbaKTNFFgsHEID6yAClAfXKORl/tDbCBgqUUuLbBezo8BdxdxiyPnhXEKhkiQPSR8tpM1Oaucx/tfMBTu84r+Gh9lVLiT9g5C+tK6tbGIldpmCv9h4hkchp/u1+TDLzlvT4cFMIzUfouN/GOFRrZuQUJGzgwipOZ1hmV523BNSl4uoQ+oxJLTkwRaOLT4wbKQo2RAess+ucTt2KkRHUsjehQks6DcnIW29R4ttI8yY0TGT5n+FM6Bd+YwOU8ZhCuuJk51kitCHEJZiehsgL0/xF2JEftfkzTH5hMBhccAH6XHBnLQGOMMv71EfIRYdh8lrPdccMsXjEuim7fiQ8HaBmWmxcdvtQP0YtT9ofdsBYbqchES3424SkNpVpGvLb/c0MWek0pLa/7myveejdBxa6WV0RIauuiDuBEJIKwnk8dwQSFnaFQNRLSQxyWwl5YFMCH3nFPwQoU4tJ4SCAzSCEY1IAckHBo9GbLZYVhFGJed3tGHcUSFIYbkQns1+JS1KwUZI7cv+COHajka4VlRmGVInG1KHCKmYEW0stqEPDMiBXzo0SfMVH1RHEk1eF0PWrXVbDFg2lnUiAgUY2qly78u7TSUkn/RCB8N4WujksHg9jQFgnnhUvJKxTtB4WmaXbSwSyUidGumsS5faVLMAwgwHbhbpM0m5g4zrfXfetHUaDa+drmnne1BMqby0GIzJlDExoK2l9RkM7WvpebPvmraCtOye69IV2xa1cBOisVhsJSRhCqn3ulgVhMXDP8h/tH4B0gAV9eFzTiRYzuEIdSU+CEKwj/aBpbX4Gdq6xVxaNKCpGWHwaOx4qn2rD3md9qU+nz+updy4qqrbVx/fkyl3kI+FN4vZNyibsCex0M6WgGRGPn8XpLKxPXiPb8mghaXvxED2KaGABNsYMlKb+nVc1jEu0yw3q61mzL0xi1a0koxCAu/U5bXgd9wwIRZaHNAiOTYXoQnZXp01xRD9bG0WcJCh2FxcCIneOPwSVcrlRiSsNnbxECLQ/WoOrF37piNg/PIHdYC56gpX+mYpxrcwh3tJwHk8HxgMTj0Lgiue10aPYRye1i34/wyme0RURWaeODP53orej9IdVwFuyqT5bksMRDz+dLKiH/M68RttWdkH4CBj4VLKPEb/XDs5NQoTGHk525ZCrH8FlgOAgk4c6NOjM8AvoAYFWs+UtrCqnR9iuP4kgWlxwtAbMwrL1D0eBuVb77iYrZuEbBGn4DAkUSj+4v+croGaBb3NP1KbNHHxgeAeXfJtM/7NlwWePz0jRS9JR3dOEYc7rpziTI4qpvrR7e5cjUoqUDHnPmO9V88t4ZyHL8yl3dL7j2CTA8HAI7DlEV+p5sIJ7m1klowk35ocfAPmgH49ZM5soQWendQBqfkRLZ2QeS0ww7UDPZuFURD1lhVP/jla6GtRzGK5udZnTuT+oxkfYNF9zNJ2Xs9krwYFHSF1DOtjIweWh/gQdpGYOSlXC8XWpV2kEPidXSzXo41Oix34GqELam/XBeiAVVg7X7TA0fU87sMQEd/JI83pkSrIvWcJUgpsZBVDp3Np0uOgR0XqFhjGyRN7E6Z/RR8ch0mB6WyEeULo7jEL32CQ4uTKGBwXSya1pWXCShIMhg/W+o38FUaVl6ZAmhBkxcw1bcWztTgmasU21YujMLs/u4cLITcByFFXgQtdIfoOqeOIMvGBpnx2C1RCyEC/7xy3nMdWzeksN2V3U/rMJa0S/LAUCn3gEgGVtB7T8zf6IWh9/o8+FsPwljWbIRjH8iTWLCueOuXbchwwgpdltuxMMXGDC/GAfS3b548fVVrUf/ROVVIrBSIGF82eVbySJdZXhuIYVMM4mMIbYCZJgUjFYJSPT4Dl/9UluMWUrGevufNL6ENqFOoY+z5J2jv51omQ5V0KLaI8vt7GuAZKvAQPb45ZIQF+xmP4yFxYodtsYDEUMz02Qa25h3CUzCZ3zKgMvlFf020rR2daZBSwPscNDjz2Y2sbcYMd4dK+wI4HoBCX1dXvXkmKURxb97HlPnNqmmQDYhM/uFEoY/pbcyxzQHVAo4EjBoSmfDGuZuzjAfyWDaio7xcw3LTJVdF4FLQIuP3G+bi2On73FzXl/+3/qygv/2/3pCrhiMW8iv2ClX04jEIdhOj4JFozPLSrnS2rEo6SyYrXlwQyDaBu+kvshGiGgHdcRWIcPgLSQU9MIHzHG+iGqdN3pRDRrTgyh0jcCcg3KlFT1FTebg5V4OZ9VbnMUZn2GYWkdjaKfDqSIleqjNhAuMrDg1AkNUZqmcKTKLsmlkQi2PgI28L8IMzJhoVfOJKkoM6BF3GVXGdhuWD97V4ttorBtcOMPoI7/JgALE5OWacKFlm+RwTwnUfRwHISIBNvowGc5/ciLTvSiDhmQuq8QrJiyDvDELURv6sj2L6gvGyR9rXsy5Nk3LXm4Tvirqoz8Z8r0TmfEZ0yh2LaXFyfGBRaWkw7Os9OMrjuMmlbY2+Mox7hETUtM4NRlaVJFtthmWE1E5VAQ3yB9t9fAK5i2VnUIFtx2tVAgwlvajpTIqwYjVIEiMQhhV0B7fpVL4vG6PAYwYVaQ4Ec18XYPGgW2daiPybu8kzleTS9rDsW7RlcXQBbAdHVM4bIUDxGr1+PyxsXoQ7mYJzE0XKLTmm5VXuDy6JHSIUJVEjMXF/BUIlwMembPqiNvcSUezLJHlPg+eqS7rdC2qysoFU/vs6z9yhF4OEjl8QTR7wc2UzVipGW9Hn785X56E4K7TzMF7Zcdmz9DZkJePEi+t3H3PuYNUbIDRkTR6ZggfI8vxJ5/Od47xDawONRfXyVFi4ORWn9/Gwfj84XpEQspPTCKu5txlYo7bqYGdWnevSpHeqJoMSkcOCIgw0tula8wouqMKIymWMTGYo+aMNz4mowcJLwop20dpOECePMs7PqrWHf5IaN9Jax3ft1z5jrrOrXPVEwtNRAqkqckIrLkApdSEWovZblFaYiRiB8XlDQ7stMP0fSVlKkoPJdi1tah7C4L30yTxmjBBmRGs4mokq2Jg0E9hEsYSSD5ZBjfuLCijdQYMaHoYkMFxjJPrD9qGOZBm31gTuU+W1vfIAgwPSozHQxnxCRH74Xzr0ky3gHBGwNYmUcykK6Ez3OGIENJZ0+48c/KxzevLwN1vLoKUDBN0TUEIWFejpIVPXoPVBv7Wn9Obnj02bjDHRyEvdO9bl5Fr6m/u1EKTsac5f1XhiHBXT55fC4KZUZto1xDid1QbuK7DCiby5jdMtOgbKJF50HxJNBrfdMskw/wUBY18+2zb5rFQIUrnwEitdTwoVjx8mJmZDEW8j1Y0jtx4V/9YJdgX0Mz7Gl1FeXylW7PEDA9/ErbldmeGKiwlZmYwVHYFPkAEeR4Xi/AvHWQOh3bOzzJG5sZA4NIc4Ptlh+yub6uSNQFtoBeNk9ACm3FNASM+YGDL7VK6kg9ZgSlSTtIRKB+QFwgoZ8TgCBH1zZhP/YxKQahtQTZ7AsYGQeOZWRGYGskJyCC7/K3cQcvXzv6YICoBiCkRcVg19fTRKl7na2dmM450PnbTCMk0gcoOnTv4JDcCGghCHZDUiUOX1sv0wfeVPGwjNleM3o+gyMrh1NKudoBYDkQZKCxnPl8WF2dUZ9q8nEsbR2co2bd8u9xZtTYFqWHmPZC4IG+jYm0ATQE4lidhtsweLVlnF4xA4XjNg+hmfm0rA69OFjPIihjCAxrOIrJNHlFiLq5c6EZh6PABX11aXnmmfANPl21e9KtkRMV0tMT0z61DgCdI5J8DwvSM205wNBT+I4ixWqAF6G6iDBFZeEx0yuBylsgvXzI2zzgl2dmOE92wOx+xA5X8qERKhECO6sGg5BIQ5OD8/GA28fYc2P8Nx/C7UWjkIuFIXkXy482xdjk69h2WxfXUqrTbgdmMvKsfwu9Nru3sSKT7XRqEe5LKWo4DYuCQlRxWPpkm2AuFjeoyghQYoWBT9yQg3N8LGMj1hmohDSYDGcZChVFOqKEEkUHOwe8NyKmTwbWdb5/Rgs2m8Mr1B/+uYBcvr1rLTSjct0KRPWckgs9IUk9lBSgx1rnF9gXQ+fq7eOk4limcDA5vyci60hUZTUVt3O4I7DI0CBPR+Zz2Aj6LkFI39lnGVEv7sFW0tu4OmK2UFtPiyD3fA7iyoymsOlLScJ30bPhDbPoxKJER6zjSN9uN/hoQAJaJBnYGxgdNBp2BNkyCHzZyhrKNIuAC0QoSSAYCtBfSM1hmYl0LYQBq/B9sEt3IUk6lzotu5vl6nA/Pp2sAZXCmzwwpIl4iTno9uZ3YFqceWimu1PRw/YRIyNbijShEbFAS83JbLZYMJM9jg2IPhxfuqD0kcxIpjc0fsOpPesnDMgLqfBsDOONi07Af8VM1FMbs9kVeB4IFyc9yCxYp0SVZJ3OXJCEjcuXFpX3YskXXHTPQoOcSTHCrqK8wZ17/aZpVn95/iOQGcx4zhsJAwsm3ddh57AyLvUssl7FDVV87XGT6Cfu3rfvn46e08cm7J4ynU235jKaKvzmDR0OkspTIiNxTkju09ZTNIMIfgkIhGp4mQTi0Q1oOgEYLqHbQwg9ItzKmp4IC+jJSPG2R6b6Bf3GRxNss1TmoO2tFm8OlIAkTm7AtUhtbsQFbvFi/raAIUzlMcGwB7MR+hsLicUnU+rrgF6vYPvlV2IqZiPMmB5AG2jeL0OJinuFYr3DIT/AwXDmGiuj86zjTN04yJneM9wIg8Kgbt7vdQCtCr+sbDCMd+Dt7zAcleULI0GSo7uT3CMuRbTI0POIz0kfTBmHT+hCzxoY4sfPJxUnzhA8inPGdDqMfLTJs8ZVca0IhEKKkMSky4K2M84WJ6QDMbDUnHG4sUVFdwTekeECQOrtpgfy/so3M/CUdzI5EFxstRYZsumAbe9wzNsZ4F2IbhpjY9/gv0IhXKPDlNWlud5ClymmF+lPQ3VS8LtiNVJ7bjXNikHQbtF8JGUBK4ZtHi24sa4JIZrewFvEMhvqxsXEnoJN0qwo0mMV1+easmz4s0gLBiz94BNb4KrBQBi0KD3Qh/NGWsHWuRI3V2VSA65cBzCcRJnchAXufizKEQp+1WUz3FNVNJe6q0nAytU+wfTA7ajmHgePmYHCyzTZyYGyzCJEBMo+S1cbPPMXLwAa/PunyMb0L7OPjPIj1JRpEcbjeAGEv/EtMNlvAFHW82ZiUvKuGMjIj0PnVeKHq2FRWoCNKRkvK1DDMhQNuD4DZuaFUGmqT4ya0Ve33mChlaonYc5gGgFa19b6jPOtvlSxXOG4I5qa3jIy8iv6/0b8vxvMbeHOyZ8t9x2LCKgiPTDlAst1mJcxFuSV05pNBoH8KQPxrWZBW1hGj65wYbHIwh3uJW0fCkxCBVgtbIjzMYWyLT5wSIlbnnoKwmeqdQX4VlXM8Pm1CYbi4eov5A1xCb+WhKmkPub8rWoFMFYHQ5h4lzqWu6I2ZkO/LUWMvQcj7UAi5VbiQ417zx8avmKeInO1QDeTxC+AXqgbQv6Ee8vlpdIIDWJATY3MVGcp2Gb6ysogQ9m8PjzUBJoB6ufhHDxip+ujOHlafrgCHqTi3O4L7x5wMYzQlDznE/MoqCMXJZdAe13z5bQyQxuQ+bj4M+LFBfr0KU5FNVnThRvk20c6rlpNniCh3XH0IgxjveMwrCYEbjisRUUBBxbcoLF7IxRWDb6k8DT0CVLTeqjfTAaHmY7sA+FqzgOEbLM/h1Y+CEV8JCrc1HTPlWpPqBDStTxfg4IbbErU+dO7HWJB375hO3oT8R4bHj3DU8NXSkTGZfLUXN6FYuWRpQzr9rpGpuYZQWOTlBTqRk8VMw/i7kRPLpPuzTHp67kIwAWwDT2pnHThu/uwwjYCR8NT8ECVqw0DSg0Rq/AzMdwo3L2e3MG09jHNyhKzF3TIWqnx9I8uS5G9xmiuO5NixAav2GLMnHNcBQmChODwVn40nVFkYrQkGuwkGuokDoErNd+WNH6/rLZA16vgjoRskQDr3ea+8PpA9Q0mPo0v8qWV9HXuzrlzjLfxmYn88gWmNKBamJ8A2+nBu20cG5zAr2ORPrB8TiSvICkxpNuU2L9SjN3Mc4Pj9OJFG7svOUIeTorr0sDCgvVfTRuTids23V8UltKaaspNjRYvN6TJ13Mm4Jxw/ftCstYJzLKcrv4a28B/TcK4C+t6Tfy3CC1gHUlzNTBsL4yL8+PY0rezQ4gh/c6yU9LpPGiBRr/YMtYD6Nmjq2Z8V0tmeUqwpLECtJC6jAhao0paioe7EA+PTpFvobjzSl+fRIPTpQ/KH8n5tXgMR3Pe0vOzOamMYEp7rdkXgKgRv8Ni14aN9YBlHzEnD7Q5myrhxpti6PjwHLFqy2WnQaMsYk0TEHgE9pxWvHDZnh+mR1sFa9WxbkX3qVt/yvTD6kDhNQJhaiV2AAT9yhZw9sXxVjvdBFLz46Zi3HlsS7whWnDs7baJdnELYYqbqvswM/YmIgRlxFIv6io+W/K3aibQ3wPXKaTsYkBUJ0YTjs6EwFavkvC0tfscElkDByuqaTQLk7ASzO3xjH3la8GKhT5o0urNkGmru2zAnlcPNf4vhPIAGEvzB9g06s5vt2/T3W0+Qt6T0jPLbGevHZ6rb5+hDUPZo2+ExqT5mPzuBOLIfsvGpNGw2PlIC6RWLPJEPVO92LRGLbMcTySZp03VyMo+IiH+mgaT1lGJ+Lhe9w0IleEiLFcXRvJfm0zV0bBHEzDu0zbZ/zT4CxQvAfsy7t6/7C5cKqvZtlwPyjOe45okRUP4lal6FtLpqE7bXUIqbsyiknn/M0Gs3deObdM97BQH6j7F3LglONhqvTUN7mEOlm8mdaKDemJFR4q5yCNHoLl4rp1xIW2kDpMSO01JLEQcs1QfIsbl/AIRbSfZQaxj0xa9IGAgoWvuuD82Tqy+tyv1sESq+Hi66Env9xJrBpnZG9rxCdmvoHxMEzZ3C2UwZqEEYp4z5Ma2qNijCxc7stoHXi/IHHURQUw4UM7fNeF7mSg5trYEKXd0yFmpBroi6wda+X4xES53IK85413dkkbaQAa0RF1zuIkgFzMHmKXvTxNMzWjxTblMkEiKsSwjTkn6kLqd0gp5pOjGSNKlDux5JOAJO2UFwFhCRGhV07trZtq2u6vfm91DlTp9TkYEEzM9V4yOcvM3TTm9a2Oy9Wk1ATLxOjpFbRZPKO6jq3J0UPzTT804WFunkJO8K/vsOEeutoEP2c4eXZzHtpgEOT8AM/xUAJUNg2qmkBDGhzmCRxzhl+utYSJtNQTjny1L6HHgPh8Quvd0aKz6H1hoMaSfApGQypCQ2KShAjn5jw+XkP0cL+7yG8qQzn2qPr2peHakd+K+TDintykvsoEu0fni5lRCuGT0ynXSGGLvGbED968MEzNAWLsIX5BK4V8HxRr8UEt8/9z9+ZNcV1Zvuj//hTpuLcM2FhAChBGTStcVe7rilsuV9jV1fc+PTeRgpREG4EakGS10xEgiZlkRsxiEKMk5jmTIcL3m1TlOZn5V/VHeOu31j7n7H0yE1Rd3S/ivW6XyMyzzx7WXntNew3Hye5V/ZJNzZ7TgAEI04PYoulB0q3Q22w/x7itJ18cCouC7Wv+mblLcII5nUiQqnqGDpKLyuhpx9fFWoWb5P2tTAcaegQz+vS+7naDE9c9kpzfx/qp8w3kgYYKuNPqu+Z3YR7Rv0fcn72IC7f6pQoo9opf/nwEnjA9LvaN1OCyumFmyazCb1H06UXFupvgnybmIRSjChxNXHR9MZogK+jyK3sTDrnJfTcbit3db410OfYLpokDuJbjaBjAlaZlLY6k9k+lAW2Gdbzp6Uf8C9L/dT2XvCdE4ywiqf2L9kFv8mxcCJ8YNYTPJLtd/3+hdyQNcwK0XoJHemLfOtuBC83Ui8xFsOoUTY9vYhdPuxPxJTeMQwqkSeZn6hanh4ukaSHFHrwjPnAb3yMyrgKba3xwq5Kqe2uvKCnRP3YCsl+Nc774HyqD1zksvMxvtVeJr02V1s1JzA+pP6tjXrLoFYmruemVoTI4OQqNpEp3TVypnknSEZSlSlr2TGqX2ZxnfX5IRen17KTZaxrJb4fOhN3oPtJR5JOE3zbrksnpDiTb5ggN3olu6I87BOjVZH+3wMIe3bKHh+D/RmeVM0BrV9ceyCI6xCL6muFjaA0c8pdVFRUD88nsdMSdZXKGZAuGltJjdScs9QQdTLMPPJTxzk5kPqYzCr42swtN/nU/+B6Gnn6VnvOCRLSisnJOjZqyP0jmhqew95ddtreGF6M8S+0f2xOkvbwu0suaShZmLZjNzVMq1kvlBN9zJCmh7FdvJUqE9+8Mmzd0SP9Jtij71ay13kH/saFyi/5Dg4v51OiIyh855gUyyKxEybBO0cDa2SHRBVaN1WGVQo0wcg/lVGHzFs5JC9F8SXZ2aEGyMoERLgLEkeJ4Pb2yJsuDPYx9Q1Cldqe3SLrFpc7BPukyRam+YxpS4jmL0rOTqe1VdEKzeDWuwtP5lOvVXb2Tre0Q7ekJ7Bu0s6+86BGtALAowZyKEstGLT2zGvAPSCV+I1t+AJXJ3kjd7qb4RGeLz1WoOQL9z3aU047kj8RPJGzqZglid6MT6tjuzyIT6MyBRCyqHO/93dZqh5vrLjW4Zu+dKf/Fl50qgnxkBWnw5mJCDezDdgl7lK8IZO+ZVMZs7tAIh9w+pimBzjGm2H2vJCMrTV2Fvk6uYYiVNuuiTzR1VzXnV1XmcSYLRBNSLyDfCJRU/tD+Xnv2uRS2AJS5zoc92Yt6HOxu7Onl2o5E9A2JqAnJ7kqVZSEOiHGGJbJ7CDMkDV6HesRNZ4CwXulQnnvqR/rdKeJGDvo4Jpv3jyd5hC8Yg6Yiq5GpmOgkRaJddHJqRP98lJqeTp4N0cuMS6VOpqWyy3CpVFcmJTiJeyFCRSSP+nLwhx1udCxCHDISVfL9RryToCN7bbWf5OuVljX1kntSJpPpaUE35b2/NazdOqXbNhG5JlvHBwrb+3aCiExyYwj5YCcurO4+REgdtpMGDsGEFw55KzaWGh/QJwC7jFbz1dh5B3gRBbujRXohooMgkhroQ7U7AkHfYcQa7ElubSqcILInybvomEGlpC/CUCJq6lsdOi3QS3ereDK9cjcxbxWd4Y8S8B//Uj1XrHSCmovEtnE0JiahsS+upDr2dFN0dIHYkWLP0UWVgfFsUPHysfPU8DPc7km635EVpLvkfLh8K3hGom++Xr+7QG6rEPIsRIPe7pm0ttnHJw7fSf0mCt5kHLvu3izIRNMrk2IFwh2Al4wJrYha86W+XCjyjX0MrcYHBF7J8yUxXgOCTkJBVhZi6Y12HCOtMLkkJncnr0WweRsQ0fuKSBVeQNX94oQ6O/V5scHyk5rv8UpEn6EX2qSXYhfOblRi/wEEv1RCnK5fuvGQ2tzEg1hj76mkHy+CJL01isCYo0UtiQ/ue+hEShIQzg4sSTdT/f1K8O55JxnT4AFBiiotY2TNyAvDo0i4W+pZt93PnLhvOrlyJoFgWvJsTmq9gbxHxM1fdCsXoeM4wZ5YtVBodNb7DHdfHdMo6tN9am12YetI1ls4RHrfnXa1mHHNRUgDWER6IeGZMER9of5YmOZm9B2l49VF4PN3eILQINrckTV3VzIL2suZ1NAGBWfbiXB7CXyCpdl9LXwbBaNPubdPQEdIsaNz6UVwrEBRQO+YvspxQCTITq/HpcEzEaQoASX6aesdSPXNXH7sfCdMHQpOCskX0m+R5K9jgBp4jhfHdFBTgyvJ+BjhRapnD4d2/y1Etelz+IXKSmZeSx502llS6vSVJEd3hPZAZSYO7EzZmh1UdxLI/t2bapsiGq6vGcYjyUGw/RxTnvA8mvQNieiDRWT8xMkKCovolC+idx1xu4zIopECwKiWEQ490DI36YRCyWTlsuUVVxJlNx0u9ZDe6JQ9VzW6aJM7Z+l3mYRLlpm0IrCChwUvocUu7xn57bT3kvN8hUEQXnwO2+C2m4xQhxPJQCSFSFZ12OvoVX7Dq6nD84O0xAdOii+AiS+uJC42pWoAOF73LhtfNpP92ypgm7O9wiNeYMn3sZ6pVoNdhD65LSIKIMxeTbuElC8Wsrh9jGztb45xfKPD7DSM0lOxGejPmxdKrAnKfV35lSJymRcOGkVlqg7YhuC2F1uh7YDZnkSEgSUpCuJdIXXJNbqMSdSJzZ3dig/GdlijOKOnuJQZHFCPtk9F6UWeqjZSIreNHWRnJ3uzN3kak7wp2MTWNZwslLR+m1zst3aGmC++UTPqHXEpKwuItKfKZZ6vQXFty7NQF+2y3XPjyCmtgUw4n75O7CytI36RfH2EkeNdUq0p2eHFNGRuRMT4oo8Q8fUfIUhDC+YsR16WrVDTw6d6SZrX/dbYMRL07r/8+YjYCElNDvf6QWJ5soU4ZLkIcdMVMtMQYTD9bDP5dpL2GE4Q52cQ5Dy2qIwTA7t6ngN7cp8aStAWkS1ijvli6fGkV53pSaA9DHmTw65zbfLlOZbVM2+3LicuFhLxw2y8Ubn0XvTjPpwDWWGapUlenEJ0mFkTQy8KKuy/gnMtncr4gjgiAk5Hi2whvIDtXQtztS7eIvbyaI2+EhAIAp6cq8E6ooM6ooMnIrDQAahZJlr4rN6vq69XVFKTr2n/2mA8FY7M+ychWaVXXGQZcUG6e1hqJ0ZMnB1JEH9J/CI1eKbxRVIxcM6cNyBKHHcpJxc6SbvrhrPM0qq1OihP06+Hk92TILfOCPbLZat10ifxgNBy+ROxRSLArv2MXuT8AK9T+2twEZpcc0mv46gk7nF4g5OwpicPxJ5onVykFpdcbUQAhYPorADjODOCGcOd+8waEWZctEY3E8et6al2j9ZqOxCRDZAhI/puFOluv9W14XCTLuzo1iDsIptG4EEou1jCnC8jaDmLvckrfOAYYFCaig0wCJo0bS745fUarC5GWa7/sKHJI7PvY0RiJ8NU37FWJU0340gKWGkFOR/4iJpoamELz+3YoFuWRLcsuaO568ROa9YlHNuZaXt8WcIWcKhnuiBYtW2lep7pfsLunkT0LYnoo0V8Y0X0kSI+O1aEBYMxYmUo4T6ypiduvlff+KT6bj2qvOuYoZu7fj4S2yV9S0gpmqC4HGdENfgww3A5Jj3bWnlJfcB46ghGqKxFnBhOSxcip7m3bKbpkK/JplK9nEOSVjNwKM31gytzlkHQpeNfIAtx/GZhLkZ+q+mebIG0kjNWxbH1IHpFEkdCeZlAaL3Vs2cfsqOMvh4+pon4soyDGm3RLWeCCHqAQBqH8mIftKUGl6wVXHPau15mIR3eEemUS85ogPeupuvrHqAC5OOwCj5JTZ4gL8zwXOJkz44dEt8gualzNvX8EBk7d0+VK2y5yE0V731dbfeiYqAFs96OtdpBsqLd3Qquut9mdbbKCInYqnaGMdmZGevFBeuYJ/beAt+NvqVfQHR5UyDOTh4aidKlP28c2PnRA68L/LUjLu7KgBrJlNv7dtyzCO5227sLyqOG75nEIVEu5HSo4AQSZTpcsc43k6MzkGLnLpAWjb1CrM4YsXx7cgR8Z60VorNv/eMDyXOvRFkm1CNqwvJF3wGtGFno+7Chb05PpKY73ZIsLOLeEDNQxeVmoHLTeWcwGkBm09NlxFYywyxC7MNCq1leMjW4RqKPd+s2/Fzs9Ok9tsHuDIqBILm3Rf+5Mm++LvHpBj0MoCYvOW/YYgNLkysVLb9CioCtYe3EiUSr8gcsvE2+jqnqikTOdk+xTe5KpjutbXjoIknLDFR5MfOQ9JMppHo6ownUiIwhvUfUH0QyRrcgZr2eciqfEWmErkIN9jg+fWceG6d27vun1c2hFnUH95yUInoXWQeGkt3E8ruTo8eqnlyFiK5sduXi0ZmOV+VGSUDEHg6jo/MeiWLEGWOBXqkDK22s/TjePMPp6Tcq1RO/YW97qgOIPJTyUev5QL50UmAEOsaHJcRRiXsXpxLrqDteaUEaUbjp9kyr02XEaeB80eFvf5c6e6eiAxkmfzmdspZe4gDGRlkoiaXOtlKDfTJdHCJUGPWgRrSUvrJNDXBnNsnqK5cPhCQzPuCVUdQhol3wqf2I6B1H9G4dl7u5i+R2Z0TvxTubtMOIuhFdVHMc+/mIDjbSwhHPhfsblxwq1QLfc+xyiVHUS9UPxwzfbqlsMywMAXLbQ/buILFyZwh1RU7kvw3hZnbXAIgeNxR4Ydc46kjfXEmckt4bdIknQLC7JMhCsCAWRUuHa8+M682dfv3K3ovL29gaJpv0Hzrg5cM4w9NiZyBMQcU7HR8jrQTP2zo9SQ7us255iGiR0XNJ7+pbradhauCN6NA1dsMrhqeXWGd5BIl1OT0uH7obnDPvetm1ksu2I6ifOhQiXt6zW1fVFNmXO196tvv77NnnJBGvwAU+1d1ZoO0IRl54ZfUOkxygBIxdNpoPP5c7EHfXkvEDe+ZA3yCYOIWlsxVOncfZ8/Tyqe+4JWMn6kierVmnY9bsvBaSIbffuOYiGErNTljYZ63tCXdZsiDJ/pE43hYd0lprE5OQvohkfM46ZwbKBcDcc4rdHN2SWpJ29wSRCgkJQP5drsZqd71UWjerr9ZpLLl+AT3zZAyrnIKbf3IyrruCuZsYUan/usZR3sDNAxjRt9Y5s1IIYa5fVftBltuuYVTs08eKKCc69pTlN/sOVWE/lcCd9tWHXy33w00PQvVO4T4kepFLh2gnBDUu+q7cacuk9lKxjl+X1/DjEnVwBW6ds+NDyYtRpz+FSVId5miBFq7qdZ6+NJKKjM9DyY3SOR+wxw8B+EMOqtwT25ISXrmeH+63XnRbL4/swz5sMOtfCj94LXKNItVBZWapozVkxGudQpwrzzJ1tKVltfDgENHBYcDvkpJV+fgz+6YgS+kqB3xXVa5yq4jBnjEZReDX7Jv/YN0qmZqcQC0niJwlazsmlanoobXzTApaS8FqKOOMRFAAzL6ttkPoA21HiPvsX7SW9pMzvTTCJeWqDODdD9U3OsGFKt83kcP1E8mDqSeeLze5jA43oVBy1jXIPT8rKy5+IKATZxjX+sUnCxCd2JUnrLF5OOeK1c/euYWO3JTmxNKVN7Z0jTrCvcT/YYpEfg6VwZNmRQC1x/qsrRPcOnSvw016cUMP9ctcckT/YoAK/u6aq7sMrjt76z7vJeYh9TEBwTKHCVS4UEIxxf236G18zIXV6TMaUNy7EcfTs+aZGvgR1rzzCnbdbrbonj6DB9fkYXLExTCfW7m98Tpx3GO/PHF91sVKnziLpmcXZXi+WkGa+uT0bnJ6M7W/n7oYsgaPSY/0cMtZPHUe8TuguzkKqrPlo9Ozp2XJTUev5UxN5zr7SR+kMRFRUGnpVLLF2VeXZqPLmYTOSbAo9UCs9g2rq0OrCqKyrvGAKZJTnp0AzcxUdcgFMdhB8MzMNFekJW6ozp5qUvI0Zkk4mQMgvoigkYCbGlLPNFnk5qD8/1jOSQNiSChpJpNU+RQP2pXfoS+xZC4kMhPs9b8OeB0ej2oRkG7+SKOYWns36rLsRdO7Q5J/2345JPnD0rtHZqJIJzlkL2dPbIMAtDsNGk7LnGKPkPPN9PQazmVnzN5dSJzOp7b2k6TPEHPUokLc+RnwUMEdbhXBpTaVd08hkNDt658pcVQBw59yLqgne/z3uYH9P7VGHS9adj0V3p4ebU0dPKeu8z8Jlv3ClUTZS7SD8CQ9hqQjXM0Z4b7HZ9b5ka/cr5RAsWfGxatLHExVv7HFRPwIPWvZguXQIGVH1xsSQOzxZdhK+tbhhs4dwhWqe9JikPLZaQe5antr90J7l5uTZM8WYIsUkUp1N4oCajDjWuNLmJb3RaXE20UcIaP/1DiqFGgZY7ERT5rCqtxc6uIIut5uNxOhOcalHyo/K3asXqWX7USxjpdq5O4RO/oK4/25tSfN4V50aPjqx72ht2OxRGxBLBCSjxVC/xLubhCE+HaeMMl3Bwgf0+M2Pammq3jbp6NW30ur/SD1fMplwgcj4myiyjWwQJ9uj7r0EfKJhCGezUCtG54DztNnmf7SDrId7HZbm7Me8DMgFdG/GPANtTR6ETAku0NNW2rTcLy8VO5hc0DWrNuebDu3BiYkryCk9YNeWKIJvkox2OzlElEefDd78WSjLb3yUkNxMV5xjsseq2sdeZlmVzS/B45kcaP6Zi+yxZQppHrFxFWWNn9M6Ao879+yzhaVRYgxXOKd1S7tvQAb3+1Ozi7IUO5KfHqOwMoEJ3KUmulJfz5yPf+zZCrNQUd9yd+1hKTHoziOYx3W3HxGVlJ/Wqad09SzbjfvqHjSuvA5i6IUX44so8g5JPylb9zuvlDMaHHVPpx2U4ki/RLnbbok8ZKXFNQFggEvlfEzI9lnlsSeORDQiJVTroaksO8MSX4nO77uXQsb2Tp1ZkwSnVg01ZUCccu5veTYpPV6G3z1VezSlJz2yTQWyRMXtwp7bxre4SOzyuo/HkcoD98dWgPjkitTTmniYtbuWcqaU9Nk0NBj65REk5G3k69sJBVGReml4CphzyXX/s9HTEUEsH8j+8Qzx9UrO/8X5D9VoaCc9lQinpPLs8mVARc/HUVEXpU54X5lcQU+QJzkVHxnQTClA9Z2UGjmZDfZdSY6Mue5h09W4nQ/cf4aF4ocWe2d5QxoRowvmWAxNuZu472mcPiuyhGGyztVe0cdd9mVsgpT9s6WnFaTFMa2ICOkDrZJAMYl48Us1EBhA6MnqdftLIc4VVHP6QiD4/fNo3TqgpvpHslDiJ4OtP4M5kqg9rbjsIsQXJyWScbAxrV1Up/JnWh6ZCbZ3efJEDxo8tmmdXqSTX6ApZ5ZWLL/BapX7cKpVwU59T1D1ujpAVywjcwm27aS705hURo8gVb+ejvNvoipCyXKJo5H7P5lWSsxK1oopDh+F30ew+vCio5pWcUMaEe0TwwSLG/2lbFZd5oavw83aDqTSrVOOt3oObEClijKOMCm9IpzxJcz5VllO3CW8fHU5mbidAqXnwutBPuMHCAyNLVi8Q5++NGp1OCaXIjaB8R4+tIje7yjRNrdyI1ccqB0Bxi0IRmWvcAG/5k36e59a3NK+D/SC4+2JTe5EsjRGpbUNZG4mGCb4AICYFjGcb10WYhjhXbGgvfYrMiGyfMlVzBETpbebsy1bSS5e45kLbQtI+e8n61WV2cyNp+MHaEOy+40X/oN+uDx59ah5MZ5cnQObkWk40XH7L4hmnLqfCR1sKjbWvSdinifdHBHfJ1nqoX365ofhpsczdDe6APuQu7kCBzadWz+jfLLj6tPsF+dCUCIPjrBNaVILQN91s4zXFkcu3qhoh+r70gjJLLW283mLbYwkzh33IN8i7PbVnuvnjlC5b1/FSMSJ64E7kVQehdiKRGq5NsLkijRD5PKG3bPBNFYa9m9yNG5SiK+zNy83SWqkGTZqMNEtUcUK5k6bsGF0krL6VdWvAcXABsTEpsqPg5CxXFIe0mo2HDNGxKJCg1mdj51MaRrozrgI94ngZ4MHvF1awoOobp6R3CA+xMpStFhpjtdonXAf4PQc3SKHXG6ldqPO51yv+iVmStKyxPe1xNIvnt3I7kTT/a+o3aQvgZeI11CsUovvaZysssE3ONN7XoWkjO91mYX7Wyq64BPlmMT6STBPm6179HbkpVLTCukQCQuNt1wVkm8BRMu8qwZgu34PDrgwNVU95ZQ3OJk1wHJdVb7mmRySk51gN/RBp2cJzeGrPklzPRtr7kgRgtZllzNQbyh16KdEETtXeToVJoch+di/+MxJYUTEi2/QvSEJh3r+xGRL/gkPyDb13yXZ8R61FBbXdvU+EQyP56cgWrPbBMS/HwkEnpqrEuV6QxK/sdylYmJSyKLBZBfMF1D3S2EbiXhj1vR5F4cxs65foRRQcWNd2oRFIiaGnqlglaWZpLDz/XAFniXn5xxBOmssEeanM2l1NGep5AiOpg9fztT0V6YBflmB1FNsTE4jvERR9KWsS6oeqKUbL8keCI/4ly/L4xJoBHRARWRySEk6fkZ+0xvRYUa6nefgHNNk1u7XYuM0UNnlD90mfhDBy8HsyG0oJeFtT91jEor+ERvdYjd0j0Szk4gjR2dclrAyFomrBVIGEKp3lE3cCw550IW4dStU/oiilTEmQqV69cBBOeuqcHU6BmkwONevKkFCenLd9wE+CcDdM3hJ4prqGK446u0D3b/MHTythGUWl6yFkc0oz6rLwb8smWXdpxbMXDXETEC5IxgaadIL+yrXYqoCJ/FkeT6PiopbB+n351mzRAnr4pAZY1wEoPxVXt8WUwULiz3t5LrF3opRgE9U/EZKdXlVse0BlFf03VHljoh0qvMiLMTePPWoQz8d+AV0RtFVAfcRLqJCHytvpj7irEdD5vqHPOcW5/zlyWKYZAm0L2oitwrL+PgpTvBSpFrxFAlxzujVtdQsndHdkOLskK9lfMjFSO5sydc3AV6MFhZXGxHF63d8RIUQU5O79IqfMTbHIGADWFBmzwAPIVaHarmDU9BM3qrFV/7WJpH9HcjvyxxfjdA1hJ+8FCFpWVxqGLYO8f1B7gmKQ8lP6m9zAFCKv9IeCRb1eIkd/ST5JZ6M6JbfSbmEG0mjizJkSOr7bBAOYOarmX5uodVgQQfJmJTBo7vbVuzK8ln3eJQpicd9axCbeNW+4GXGEClF4PItouHqYsT2QKxbBJGB3A8mYuUBXRzk7op4gXqeogPmpHM1s5NN4ebG/vCQYNOtKDYAmmzIaoLOXZiBkv8W5E1dswhxxKnJt7iqsczz0XsZae6tTGjAt0QQoPvHc+LIoqtlyST7I0gkX4aRUZJMy3cjqOYvIA71jFw6kSvhKWJWYTCPJ6uHHQ9eM+FhwreE7B40kPtveoHjc3NbhZduFBPHP58RHwDCSJ7Ty2iKwNLcAp6M6fSuOqZ/2sfNdwLNzY47I3phi4Hmlmk7ZfbJMRJLQNpDTnQnhgAZ5u7wMyQ+PlsDVkqXp7YMzGtxGWybTv97nl6ZgYBcv29+RCuCiS7Ls3Nc3Vf2k9Ob8pTPZweyYzZZQssrv0MIr0UjokvwFzcuQCP9fYDqwvHgAna9bK0dkvpeLBLURKQaU786qZ8TcSWkL9ByuntrluzC8qzPTZnnT53YUibk4j1wSdjfD7ZvkrH2zqNocxRW2dqcUNyzhECIX3n+LGAIT0Rtwf2SfG3h98h0e/ZinU+7tx9uXkGs+xXRP2qvkSH4fVFwCP2ILOi56nxEbh47r9STvHy3Iv9ulfdXP+oTsXm08wZO6AhElUVFkS8h9Bu/FgZZ9W9TvkV2AEAf6YrCaThIiWcDzfK7ysL1/BcEWAycg7z8vZ+CsYYRQ3HV2l05eXIlz35nHFW5B4ECE5Pk0SHHysK9JhbpCHvOEoPL7oSkhdyvdlnj+1LnAPX+CT0OU6NzMptBDD7uniM6kzJuSKEC1l0XG4ehVMJtGUlmOI4rGfpVmja2O6eF0QXUl07pOKljliRPFxDY9Ixt/ftw24SafLT428+LSn+RVGy7e2nQfqbnuYrqQKokWfv0iMzKe7L6ti1x14LMHRX3Kw7FnG/qy+wGqkvhMcLo4g5n57GbryZM1DiUUPzw7omh2R0M1Ikn7G9eHwZM9GyvLDngYjEN4pFc7yMahQb6dInWtmQtzUGH10fbiTbkD4N6WFodki3NjKDciiTqLWWHpvx6MapOy/l9cn2J6YdHaNIbEbaw+Rb1kmQsw2Zo6NviakavjE0zPOu5ItteFfPH7u8EQR15NDlnG7smtj9oEzMwteQvcaDGs5kFgtAUMXphMqUxdn+lcE72iMZ5RLHE+AMnDcHKupa77/PjS4T2AkK+SAnz/rtnnF7a4Coy6cVv/jy90AOlTaTIDK7qMMIjtlj7H5GGsdpq3Il3Zy1Yhr/yLGjEQGp8ZP5nF+ULzre3G1qbG6pD9UpRWB6mhEHqdle9MAgcz6ZnJm3toYVr7ku1CRYcjWvMX0NZl8wt3lFUv7zDKyJz1pbJ3i2NVxEQ9uvd9IznXAGJ4FLchfam700IU3gShx3EsPGOyTZd2wTD0JeJEGkYJnIXjPJi1PJBsw5+I/gN8wJxjy9rG8caSxUOYI2tzuhMeIwmN57JZ4ybvVzeeowJA+BrM5pqwMJdmmqUkgAV02bB8rFi3P1SxEWGsJ63SaRraJ2uAgkkBJgAIWs8wULfuivQOs6Bwj1gEMCHyx8dBn0anJMsh1LYWQ6E6lXUdk++3XM6u5Jr7xML3YQlaJXuJmjw2Tb6Ij7Ky5/+QGdKX6QvSF/MWulPwiHapUFBDLPyHMJTGHhgrMpJbtXYUeRpMalUnmbadIVsZNa8rXR0YDqe3WYtkWsEjJOkZ4djVQXia5xhUVUs3jONKeYUYW6eNnJ369r/MiZt4RxSMdSnouJSx9i40mLnFljwqSIiJZdWC4grcEhHMPTEZI/pA9xarSW95QJCq6SA/pKnCxA0/ZgTE+Tpi8KRR9ml+F1PgGjMskfiYuF1MFLQ9R0wB7xwTxiDb4TX3pkl7Inh2mJ4kHIhIMHQDq9hT5/GE9D45PqptCdO3Ut1fcb6+sdIxedoLEZwnl7/xRbjLO3swdcc8lGUJwCr4yNdXPaaySjjxNrtY8C3baPiuzDLntqyO7rtofWaW/lmRip1PXRm+TelkgXThLjGd7dYIGvEBhXiDrZL4Lb/8m+2xMnhB3GiaWudvbMAy5HW1UVmEKBw9TzPmRi49m5m6tPHOn9SDXYaceeRhftrWl7Zi7ZuYwCIPv7ONlEc8Ze01f2f9q02g/1RdIJT/UfJQeiKdI1vDl65VNc4Ed0yEfkiXQPn2KMstcta5K6fRHpDuWdpjZ5Yb1FRvGxu8Qanlbfqw/VqlxQXEQrFX1Lcj0fZhK5X81Y55u4E5ZQoKBUGC8rvTwE03eYV6cCyna38hItOQFBkXxJnPTae2/s3bj9ogsqW9S7KZwdTvWc8d6WqpNMeJ6v6hs4W631K12B1vPE7YMO+jf57IR07awX4rSDSKG8hFLSziLdLU6c9cNH9nwTcdDaIBLKhPyxsa1U91aya8ca2bCi+7R99nNU97Jb31g9uG5KzpzSdFCPduwIZeZnosmX4/ZYlzTTzCMe1CM+kEeI8eGn+SFaQ3q6A66//e1OtTPJXNc7yi7l8+zLP3uO15+tJXc3OdXE4BLu19qmJDrTECpbQk1ekgkxhSABWHbrARNyMRSWZZMqTTOLskV8oidyVg5t8S5rp9UTDyS8gAQeOjlF4l6DS9jFoSLkYpl5Z4/GrVm3prNYT0RgBB5cDzrCQNvbxMks6aKp6U7tAfGN80mrq4N0DdZQWXaQjBGp121Wxx4RdyYlxQU+dx3YF9vG0yMbSjzgSgQiiCL8bms8ufwK6isrKNdZ3Cwu1sSFLCYrNtlY++sWohXGSPkmhRU5QsVwpnnoSNFSKzomt3ICHEJHFYrBkQlQiKnzqVb82N/LEWod163YqsAQhvvtlwTG5Py+iAfXSTygJb8aRtPRLbuvjfgP/D57LnRIe4QnByJktRXxH+X0m6G9sMGopunpQ/GYtto3RH9R3nvnVv8LBAX27rAxXwL1y5Uh7xIZtLRMT6jx73PrxwHZJenMQzGVDGnyHZ0+sASoApKfKrpNEHL1Fp6PenkJYWTJrgN4gAnulDEJUo/nx4gEpN8MWa+hxoioh5qT09PJfu/SLElsYPklbII0A0eyFOyRbE2CQ6nnU6K0SJZ22I/GJkEiuWRlqUSZ6ail3RzoBixERZlhhunxfXXtQ4onaeumSJqefaXMWLtxAs2npN4WWYPH+I30+NOlT0iihFGdzSdWZzy52J8JPejA28iLJ1jGgqoW9pixxxGVLo8nJPezER3yOuLca6yvbWl8cMeJcBRbCA6WyvatlKD+3vTkgVY6oeJqBaYMBOpGsan2KgrF3Wnmsu1jJA5/NklDFaHSXwwxZ9bmBKfDHSgCNVrkQvTLru3MWtlEGtKF0cQx86+yoN6KiRBrefbeGPzP+3sVHSqvUFoyggyRXdbLUCiTkxWjUMyu8tMkqiH2YivaCewREiU0TBqrrP9tJRwOFCwtzq0W64lhVW4XSTx7um4fLjhh0M9IcxFc1VVgu/t1SZC0YBdlRBXOhFhyeh9pv9+9Sxy3JmMkoTzPBIZprM6y3ZEsP+lfdDxiLheqR8bahpr7igi9FWwS74ezYWtxzs0KzF41chVTXn4lHboBO3ZF0LiAb9uwps9U3y4ikVYL0Wx7n+h1ESxCs4upru3ks81PVAns6IA16IXFOH6k1sZg4mxEcSnlNEHdtvfCI+PZFjTjlZfYc1nE5Lv0xjPoMtOdHiFafpXamlXOc8uvJLKaEApcu2s71XVCVJPmoewsjusbyS64K+ecI0EJJTNYnDLDaYxL5SrgieCmfQZu62JvVW4ZcoPfNWH1xf5y2qucBkjZil3I6v9yOqUg0/kGEQcMH4IXeqDG9Pvqit3d6zh/9CbftBFlQhTB2Yz9cl22EH43czu6w5y7xxHhy+5WR/TJ6jhTE64PN7fUEdY8Dj1SicVJwlDGehSoEfarxAg38LOslElQSTa88ZW6YJOsKSPJRikZibmyGOwxEi5Fl6J2TytJRtOISJl5nYydpEdJLPYKvztM2xVw7JkYdYrKDl3JF6QdHFoDRyxBB5UoRD0LO0PkQfuB3IJgea9epF63k/jkwyKrazpx/BLoIZSmfQ0BR62rtBMka4DARbfZJ4zXwMzO2u6hUZmXSayTiUU4FSp3EWtVDmBZwHAyLLuZhayjdoukQAaOkpKIiwx2CXiSo2uERQQkLhYUJxFH3CghYQ3GJG6YThO1p3+R+5QabywLc4Pr0tQ4hMkX2wJiGPMXh/TiQu6+48I3GVvRtz+SiRFFP33g5MyuDtfXNoVUhAYnqrbOkV5GVkVyIMuvq/bshTXLytdnwVTPMw4r6laJ/tQNJweTcQ7uXBEtJIp6jn7bAWhAnXFx5yCdMz28iZD69mV9GtCRd2ClQhoEEpinz7X4PJR84bgdZUYjvYljU/FVE0Y4b4OXy1pQyTWYSHoHndu4DEwCcHHjJp7jpDEdaBEjsUVY6lhx15V4nwlHNFBOf3os+Zut3Q3cJAwvao6gEMeZ5wRKS4IBBClPvRAkY4Ype9GXuJhNjk0GCI6/CCD3QHcXcr0et0OGnz6niQYqKgKIk9s9B4tDJvBO2S0XWf65uvqfvv7mt7+u/uK3v/7m899VV/93L386nHDvhOvdQHKc7vgs0ntyRCuUAo4DgM/jPkccTE0qNCgrFm/PMj8a+F3+dJeiP00fBIjKps7WaACitUiIsDllz8xJ19YmMaKT/BKYO38+Cl4rI35cAEfQzjfp9XP4KnZtw0XFIS7WcUd+CdpkBNaptJ3sbKvKHOxPJ05XEmeDWNTMtHV2iqAAdtkzEq7wRCRcMbW/Ki6fEDNGUFQHPr6cPt+11UiIOYsWtIdWd1RtrcRzDI9Zp5wuhaGIO1lOQ2BP7avkrSvPEvGe9NSAvCVH2epeBhUcWgNcWleRIpTzr1jnrekxJ7Ztrh9XjBuv0RtPWQ+xcLcxIs988clPqh+HG+r+zSk+xX2KkVAcVMVavm8ftqfPBhOxKYJYiUkDbqjNv+HffOnM2PxyjwS8eZWTBOjjQTKZ609dDNq7ewrdNSrQ1ZnqhyuZyv25NWptdlvRBSkl6XqGJs7W3XiY5Okb8esWF3z2uOMk3SQc98OLMDnwLHUwLR0ifHlhVH53cUZHD+J1kpATL45Nwr9K6l8MMB0hleS828veywcHXr7EMJbHSZYi5psciLr4MztIe40kk0hX1cZu2C851QRMlsDlk7i1hhyKCA1QhlxAB1adyTPSBxKnE+npdgk+YTaIjEpWWyeJKFDgDpgxnoIN2TudsL+cn5FEpqoYpKbPiySHAHEY6/lA+t1pkawGF5Bb0eRGt3X6jAisL8GPS1P++MXvfvN//eZzk6iEQ80tRFiUtjTDF/pvknPLgv+Spoo+4ERMdjCykZo5eeY4m34mdRqCGYSFOxHcos+oZjHR7wkt7QGiGqnuXRwx6p+VSxZaqOnssv1SMTgZK/myg8PCFU5xvHp6/RBFuE3aAHcLkj1XJ9RCZpdZSu1XYb5cYdyz2PCLAjG3VBRuVzbGBcrikYwfOeGlK7gKfotS7YwP72J2DxXHY669MZJ+3qavUlGRbSKhb1KLbxPxeOJsTILn5CYb9T7iE39qHaX/sJnn7RCbzmZSre0Cl0Rsl8RYwsHku1HCFBdMfzltcxLI+Dcwom+fu+1EUqrvkVyBNN4NKnGEfqjhlQpFye7dIbCC9fL5VjlKlN8ki6ouccpOT7TETkRP4MuLIjBgnHAPeNHNBdkY/2l3EsdTqQXOm7iPOq0o3dAat/d6PNdydfLBFQ4Ytk5D+BU7NUR1ouPtdvu71FabDJWPK94CJh/OYR0j9jyLWbSzAMKrTY7qNShV5RsNSLIa2urAtwHrbDG5uIoYDl6WOvDjy8CkOWjeBEZ3ssRIkvFOL6Oa5KWVXG3UA7GE8Ti8ZFsH4FfGZ1vzj/X2JaLP5trH7jZFvE96C2P3axvvhVFS9N9CWTYfYijxouE5e/kUYfGzr62TCxWKqu7lnHz8l+0/xPYyDwEGpmEuQYoFaie9xmY0BOAdgrA9eY7UZV2vEiRwKBUpk52o9LVjM5wmBr2pCrIOL5EGOMc9S1b0bXrsQhcd1Ls8cmqH6G5UNBDkEnm2gsjD5SGZkeZRlxzsoN1MHO9zPj1ARKaL6ySp5kZQWzjEoWTYCRqQipQ4jrkrtkcvrJ4FxGJKERhnvkhbPbOmgP5mEMEdPTtW99CfWmegUk2PWQv0edaeHBaLheZ06u1WRAdvRN+7iDsBAw9Cj2pa6hobqu83PmoOZ0EF9DymREooGr0Ep5ephT6+witn4n+99EpUKDPkyqmXQASdzwo0lNaKmys62gt9sFZ3XSRi8NqSmE4hA44wAObUOZTs7pNZeblTHdECeWcIqpuLZhJjjAtRhUPGhcW7hx52hAm+8l9WrpVQl6XCi1HAA0Wy4hOS5kHJFOsnsvmEsXD40fQkqV+NEYi5bSCDaiL2NvB/xksk/cK1soBMBneBWwMkTZJiZU9OweVjcMvu2hfKRKTmz619AiFYejdnQT16afJRI2Z3bObax+5GRTL3LqID2cCGxofhplBOXJBNVaeV+tvos7qJ/bATcrmqH33j/ciCFnrSvxGQkBzraJ9kOJionI4FIU7xfWkmtR3F1sH89coacFM1ujIlsGGFkABF5hKnh0Xp4xWIVf2oekH0xNAbeACrr93qX4Q5sOtYhEERslSidS+zGOJAZtYEP4CKO50qJblMO0oK6Jk7Z0/WO25NLq+lp85tdrlVsh6PaR0T+RhD5MNgv9U1aU9sWYMvULBcJMH+TUJZDBRdhOPSeFxSIVkxzxs3cxMiAmbvu+rM+W7sM3P96sd19fXZyL9+EpzYqB5UMl7p4GOvZL4b7yUBlGlBRieBZP+6tXkoOdUQ9RlbxR6zz1URoX1ydS5xNmB3vbxeAWuPvX2cOGkXHipHMhsNcGmE1b2rCABJ+ptdYsPx3MP4HEiFdBoKmTq71vOD4hSvBAL4/251iE+F5EvyDE77SipgY6TcscnM8NLmoYBLBQTSIywu5gkyez3p8TWINnIauzqs2LiyeUs/2pgKVQa2UgcDKjjOFAL0DYro2xOR3wSyxo4334fzTbWWsNM82vDahExmHR05sRg/SPZHTjtRfNVOl5m1xSW0V8k3U+OEiHyWd7vhMUnfAakuOaHE5WnXxF8aLwy8zna09XMsnqDUh5wUPetTanPbGowK6iend5k4tqnAYi7yKm46YADspmE/b7d7lr1NhkQnVxjIiCBpQ9+8YL+XZfHbdkU7SU6MCLVYLD2+ae8vc5GtAaLbgWBJZXFxwJ4ifXnOGommUO60PxHbTEkCECJQMDgNS7Cw1feShHwCADDejCfRtyWiQy/iws7c5br6x+Gm6vuhpjsq9Ne3zSOHsBctX6gMLyWmefAqYb5YSxOkszdRtJKTcbbLv3b4uGMjSs63WUscM0Nw6FlIvvVipTQ7jxs+qKR4xzokL4lulDhZoR322X9kkNTFaHKtlyiuWKRYvJ+LJRdaMyV/17BHFHRwyFjIyxP6BcaaaA/88EV6n9hF1qz5JUlKJGHcdncrEmevXyA3jGMwIg0P77KRTGYF+ZBJntyYIFSxvUvSLBNJIMXRyPHkbI1PsJcfTeWtPtTcXF3XXB9qqM2yz3A3fQNpVBWk5nTaKvK7pILJd7D4/Ti1psGNbgakAJkkPM//pKT4F0ah7SIpnl7AZoLed6CKmglG23Qx7OBYu1NcIn48Ty+7Oe6RTfMC9F2MIMhaTo3Pz6yNFet82GcGxCAZ5h3cLJzERdghMTu9vK1sx4QzTuIZlYGFeD87z9CJNIkBPDPbBlBcmOk+7qXnX5L6ReCFcZOFQOUmJ8Hi4yB59BSFclunSIFTFeqnBtx1J07mrfNxONaOrwmYpA67ZqwaSrfOE7VKt0cJJXVXX+r52sfSKuICj3S/3emIPFUlAHVkud/YVPdvJOO3NDrRfT4ZP8OKocLK3lO6NwPL/n1u/BRJxKi/1MWMda5yWMldpmeWAfojKKafjhdsFKMn9KPL3jUJXrZfBO3E2UWq51mmjRibM3OqUxA9wx1MYmzCcTMVyWn0Rn7dfqnhWKx49kwrTDtvt0TjE+XS0/vGZlzwSXoUa/uFpAKxumKEimrx4/PW9pluFiKZX7oVOMF2PDgkViKxmkH6Y4sOzFgHWtVGZ9si7sCRTLhH9C8GWtypD9V83/wk1FDtpvbw24CGSHdNn7SrxE28Y6owcpkUeL8SNSpM1OjfDVjRLkjzO29IcE4d9NE+kFLjDsVXflEYBQa7kD1M5NyOPTOrhGv35fsBJbfDe/agLznVaSTT7zohsZFGo0dKbogPCddneW8ihZzcuqFHrqPdRB9yRw08OZF0D6SFjIuEj9j/jZVEfCkZW7Fn50R5g9omK+zck8hAqzuKe0Xm74njbnuhPdey7Wcvki8OxR5E0CYmocdF63sR0d/UvtCwXSfGLv9LuL7+qZYAy3f0mfZJ3gMvKVYw6OSHuGp/K8yyi29XA7pFWqoyIULm5JwNPU7iotR4PN3ZiUoVRukMsf2zdY9J8ukYTt7QhKm+e324xFuS7biZdqxNpGvXNDjllXL+wj7vEuO9TAoEO76AkDE6rk7uG+Ukx9mMSDXTFwSnXTB4+GLzxSPnKJOw1F2k9kUZu6kXEvYl58VwKDBBHZGfZCqmHPeo4Xv60/SorqE5265pIwJC8AtEfKdmny3Pop35o1rLzbPZ1wObDPrmg4FiX+DjjOoSBoUoy/7FwP8Z50Jvk1MqAop9KuyLVrtrInMnz9hmoJUwdy8EgUrsLqAcVa6zGxN+RVTVES6L28+UA6Znt9McgJR5z3UqEPelgSF71nU6alN3j3R8Obup5miJxGcza4rLR1FpQdKFSEBg5jgIdGAouxo+tSe4gLkzXDyDroAFhY2Ws3mw9MG6g30/stan2GnwmB0insFwyIA2cog4Ox1R69U23HNMERblIlFdw10nu6NethchP8c9JLMle3dIzz9YQslY9vWT7FhgpexWh7t1lCHVb49LlJZAfYebGhrFgZu78rwrgVIVpS5KDQ0FpAWI4dsJe/a51TMtJX7Zx/JgCX6DUk9WKgbIr5jQShxxQa1TqYU+DnpasLtd+SB18BZRvJx9C6oDyq7vEP2nVYAolf58ZG32JYdXlSS5PwvD0toM8FEGW94TZ03YJstVq4NpKfWLDkltWB6yznutzQlelmE6ZlDBxs6tQHW403QnKXoDymEhYwHgNgwKlb2ko8/a9mzL4u42f6JEixcriHM9WkMkJe3EYA8uHYmvt58nO6AQcd5TZHyAlwMR/5Fl2JA5Fz2na6Gdm7Y62lOb55kg9nIWrbYl4p2qNFP7O1x+c3oi4bY+b0xBiEgmyqifvC/ucBGBD+01CshqSTqAnKHm+9U1dS2h2nB9FsyUgpeI+3vWjY2aYz0AUJmh9XE2tG4VwF+s6a+XYKZYHStcBXaY7RPR5zQAQI2yRl3W6BYgI9F2HctI3rHZKwWoSUCn3pDEiZ1vaXiQxmcbcGCm9e91p1fkcpQnrvJrtL9ji5mb04LL7sy7dkqc9tE4ESBgWIWDhG/l6gJBKNvnQJeed5gg6UZrQMWgwla4scSnBfcRBvRskkQYWganV7pQbUt1tHWXQLpPqq1PFlJEMrDVfiQltkEuO2fTMzPYRc7xwsWgOBkWYQCN0rZtH+y7aWGQBm32goYmOi0pGGX5svDk2WbieMqTqnqRo1uoqiRf3Owmqgf6yxfkWPDOM5UG/nWbFY8lN4ZU/uhVnDCg9PFxej0O38jeHYQ5PX9nvxhIdQ2nW5/pbNlbKXHj01biMNZSZzIO9xhZqEgdHoZnYFtEx7WIjiYRfdO52Zs1F/iRzO2PJM4m8dPYRWph3H8CiMUTwjY9zXICIObNP7OPFzhfUReXV9zi4qOM+CWSvu1G6dWIbxrmBjYDdMSRB212ni+SeUPeTrJ4dg4KkNpHIVKOspidTJN2S+O6yA0DKFtzXEm8Y5nvMrtwYHb3rIFjeh926e7VRAzEuDSoEJYgjAKUXdKLPdSBxXEBDtYTdFRFNlpa8GQ8tbnNV3qkJB6mLibSE3vW6qjdPSEVsIA+p0P22L61uUj6DUIqioKcm/k6/ANJIzobBjou4f6KcyainqFLcxfXIJPPTiKLCM+JNCf29ePMwAx/8Hwu+Ir8LPEF/Bjfgnz4fA0Xe6dj8JodGOSFTacWMAhBl5A1PXFAiwD52ABqEhhTm0up3oF0xzDM/rpYqG10xN3miL4XEX0jIvouZOX3zQ9RWD0bVaW5n77CyQYB7RJLpLWxyNU0uzXb0PX3QCufzh99ERAZmsuMH6Q6EZuVXhS8wYXMK5L2paq4FKhjhDOpjdBfsxJXqv+tpEMB5jjzR1SVxsFLy3xlZvVOmZvzxowPBEvvS7xsCndrOy4lRbFXNObCejxZBD8+XyLYWBuD7o9IjLWxCO+9aL+LRUdr1qteBUoGgEwRrqNdg1DdWeOE6L21IAFhnFKw3erspv6kshppGc4c21Ot7fCwIpFJlIixIWvoLLWKQMBUdIsWBJNJ24U9NZSIvU2cYAgEUbR2+4mattkRfasj7naoT/QzqbcGKt1rCj2tfvC0Jlxf9+hBTv5sv9rCSlW1LxESy94DdXx5Bfvesl/Asw3qVbAnPTVIeqOqqwdjcs84lr/6GqkOolupaDdsb1ICrxOxf1zPz01Aknw3z86QmJ08V/yw2MATfh/dccUv2VwZwx57zRRrTmZElAJCnkyCy215SdpRdTb9egKBPSOHGFsSlU+/wb7wDQFRL1Ws+HjdevnCbh1DzUB66sxMZizX/7ALT18ge+7pEvqcOid8SHa8s7oOrZO9RPzIma/ButyNiLifjO1svNNcV1sXaqi+F2rJpgiocB9SycZVdI0jbrWlVmCJd7y9JG9kafmVe8yxba7vx5+mRzhBBFNhfTBJtSemQU/ekZLqkEx6FvAMIf8s4UMWWIkn4kt/bu212vdIBfA8Q+IkXUHGYoXAWNDSKr1KDJiLbxm2IZ6PtBI5ndTG9Js+dDDTKhKtT4r/+egGPN47jqzovpCPisoSObvp0anks5Pk9D4dfVfN5LLwclegjyZu6pBZjqLWHvMhD9R97oz1VaEBSda9xBDeiPwOU2J0WyZIWAL56DSWHt9Ktz63OmPWdke6bQMJBHhnJJe96yiWueMRfb8jantIQ23fi+iNDby6E2oO1bdoRcd9VMK1oZHSMrcjISjArGcbkJrmLlgbER9V91LiSswyBXlJWUQirf16x0vOS4O9GqcDhqQ5813pthFmQ/0vZCWSOA8nlWSWyUOEsdBc+lzrIjWkTuR1mNOX9t3wKjwSo8R15AUsLTeyF2GqziASAaN+ZJlRfle1CJ3BVflCwu2ZORQemD/WQhxQ04f5i6zPUbuMVeJSgvRAzi/i1kUHDyUUiMdI2NV3D7xDifpKRBbhmK2aW3bXSxT2Jqzki7PkWitHGDqkJttuRny/RvS9NXAFgcOoSqcXSjfRRVmFJtcIE62ZOZBwkp/eHMNsMr/gZTctlnTpV9oijBzgf5rg1AGlJUHd81vGQ25ABKFsw2pE8J4dEqozqCuBf+YCcoAbyQsCz7cj0DFEaDmOi9zCJ8yrekeLYbzxMpGUcQiNKtzH6oMXmFyuJcPSx3ZlGLiSxY8qOPsOR+QVpUc3PDHGm5YfqQy7G5co0IxhEnWD6PYo0k9KdQZcOaxfuHgieiLbNpmM9S+mJ9chq2wd2xvL4FMLfTCAdw1aPXN0dOz+CX0F1vEKyEx0D9r19H56BBYvpG47bCfRPkO7VlTKhxERHR8i+hMD0x6E7j0IVXPe20ySxLvBvtZHLo/jmovTpkmh4mpKZNZJIzmmN+D2l+qaQ+w+qtW8SV0MMvnRhpZCglyOq4t+Rz6ZtrfpndMiMaYIzFJTfVIgTYiS1rXccglRkgo2uhuE3qGyRhHxebNG1Ca9N+7ap7RBuhCPe9qqbxiql+wOO0YJrvEx1pHaX3Xl3pOL9MSoyJXp8zmk5BFE7xAban96pCM93G0CGBehiZOJFG338w1herIgwjR7cQNeF4vPkTt9BsE99FSApKAlHuHx2dTFCSie0OOBqF7mRodxRB87ooPP5GGIMydO9m+hUFM2PZzv65Qli50zlOb0rNvJ6ecoT9eFNJVfjTkZt2Ib0K1T3bsqfyg76oH/x3tYTTqJo5IH+wDCNHT6BlS7fVliuNh8AnOUcqFpO4IyuUXcf8T1bpHEGMcryVd7Mn3kvI8jOwS8Z/v77LkZNsDzaJrQYQ1Mp1s7rJUT+s+oLc9xvPq8CE08nsIp2JwyKG1CMSS7IiQ4ccJhSiaTZSy68LviRNPjm8og2RlLxd6KtRNavQCJFnF0xDj1BkILsbvz8dQBjNrWcRshkQyLFOGbs2jmLFTAQEJaMj6WuuhMxHat1UElCbFMiYGQfqpDZpc62kIm3LFF2hOtbpkfLSI+pIiImUo2peinD767+cHjUFPgq89/X/3Fr//HF98GqgK3P7idV1eDEtgNTxHtmceZt6prGx+QkB4sLsxj747vCm8bD/Jqm0L3SM2vqa+7ezevsCxnO07M85B+yCss9xr5x2Thzf1aqvdmPvKNe71Ma2k+cr42hDH29eLMhvIkrylc69RGLc/dquU+ZwMlCQJVGkuNpWhr9LUz4KI3Ex8phpRvcnqrUMPjuvq8whvGaOYI7qrrWp76IGc80ZcZzN2KZ1TXBFCXFJuL1GfszMwAmNniSaipBkbFG8Zmymv6MNeNUbQHefcb65/SxtMiS0oy8Eu1CT1qCtfjZvFGrhZP7teRpNfSiKylFcZYXv95NfWNj2pVBc6gjlNaG3eoXA04v5jAUWtiDuSVyyvLNReabHVzbU01bRi1yj6U04YXR4u/vBX7WOQVfnZ5KwbaXU7VWFJyeVOFgtL4fbq904iI0YrLWyoNztjrLL14G1FSmqWl6iUv9OAOHZInnK22JHhJQ29LghVZmhlr1RuXZ2ms9sPApxK9V3fuBrYUZ22hY655SrR38x7UNTU1NlXXh74P+86//v77NmsMfQ8PrQY/fhqv5z0O00lv8ZE3swmqHN5vbPzeRyPMRt5oPhLnQlnrx5i097MiO06hGWNKzjx9bczB3EY194liNDb7Zuw9Vpbt2nBzGFS0Qm/lrSSvqfHOo3r/jmnP3WGMDtRbLtksy/aw5Uldfd29+y3VD0NAXXMdTqOacEMLIRHiquoafITRbZN1qc7Y/nE+MzfHfJhXG2r63r3eN0bL2vIu7gVarmgp8nANKelIo24KDsZ4Zp8G0Mx2Zo9GQ/MRMWBCzurHykm9zMfp9WcSaYrcLGHfbuoPCOiNLaQPNn0PNCo1t0N7kkfQD9Xi5F/37aveSO2gzpxve2/6N788eytVCq5aUuCZ2+vrwUMVA2b+VigqrE71pe0uHdkZKWdv2u/cU/WTMBzKgjp5137POLKmoKU1JF7b1FjzfXV9HWQGg7SbjzK6NHiGr62wIFgnfX36OzFb6lxNf+ADXnlFrnZ36TTcb64JAZ1Lg5eNe4eofvW9xqZ7YR+f0h+ges+dRzXftxDxbPBBO6NHs60hn5uP8rh+I0m6DEVDXsrs1CDffsFUK81sFpQF9sMCowb3HujlTm/4Gqmf9YqdPKC0yTaeFPQt9fUjv/pqJPsbaYzOmGCZr50xnip8WVrmn5T8bhZ79MPAfWCWOiwpu2RAt+5ema+V+0CH3OWNFEgryi7bGrN2nL+tvkNmy/KyyxZr1CTzz9J4qIOz/DLIuKWxrvtb6XvhNtLRyCvGpNcLQhMpO4GetAd6/YryjEbqgV4+p6RUa6XGU4+Msi7BjM70Vk4lk5Kg2RsKySttkj83h8Db+LPAwPccRvdLG7TcByrisJU7jbIMcz9U3yhTztWPVLf3Orlt9s7flFwe9A0kP2vjOJ18YIiJOt0y6ZtBpYx2pkVDe2DQak1NYVXYe+In/fqwujJgKD3FORqxwE/YThrQHYgxmhr1we2Mp6bIbqhcnqpC4L0jkZz3/CMb6gWn7nXEp5JyfVzjkW/Q8mzyOOjmAxpSydWGjud7ZnYezGlxqGmsr30owNPX6f3sLfl6MHuDB3XNLaqLClOBcn53jCAGH9Ue6wAz2mg6xJ26ppr7dKiaHhjQhmqoPXGExWAOTcW9DZOaLoYo43vmCWcm9PzNnN0xRVijdIxeKASI7OSZY5k9o6GX6ReSzKVttZIBZZn9OkOaRSnA/f0N3Ye+CZRlTkAb0tcY0pm/Y++pP7dsWcUV0/DyiZZmLk3vyWx8I3PK3sNs+SUryq5aY0Z2wfLiq1aa8coNY5QPMlSwh4+aiOtU41B41EI/Ctka5NU2hUMPHLNO+VWtTVXOEH59Wh7Lws6FsUGL/Grr/VDTw6eOAdqYsPHEVbRNRUPp5k2NLTzifaJf/gF9z/wTMJURX1tDU75emlMNZTDVhomPuMAp9lEq83GWhOwG+TSU4Xv1jU+q79YjCDAbI7idtYE5w5KKLFBrrq97gAsF4sANPh3KfORXSYOZljWnRkRG01I/R3Vberp7MGcbUzsszd1QV+bKghk3Db4yB6bd3YBl1ubmkQ4GfUcxczONDTSAn6WtuVOmZOHmkdTTCAKojuSs/aynnLterjdxf9bzhmFarmidJQg9M9kUogfdXnO+YUQ442r1yleMUDftDTUvYw4ZSZAQDq2LOtna+5LlvM8rRkYV/YWckzJyc7zPEGZqh8w3jA6veEPNSgdMlt3I2EBjldlijjP2L8syjJg3bQg1J2N3L3/jdpbHWUNeM6blm/ZVL+Ey1e/Kn82BtsTYlOyvmI4I7/OG5uiSOSffDLJ6iGcO4m+RGavDI139jj/4LGgiWeaCM0cqyRgpyxsaDEyUyegux7SKM8Hse8fnPRvMtjO+Vy7dGf8csrhSZk7LfJ59XsV+CPtaZPfDy1yPNvtLXuE16W4N33zx+W+/Er+GH5GhVkv5m1dIelplXtO9O6H8ICkonxXD7lh8rQS1/u7UVub9t7t3K0JIFfSwpbkyj+S3kmDgRgWJP4GKYGGwJFB+vTB4PVBaURi8EaA36TMxuGBxHjx5GsziBvpYJaSNkJAcJDGq+Fqw2BmsJlwRhDTIg1GfwQCJb8GyAHG76+WB62WFpTcCxNbKaA6FpeXOIHqWYn0QGqCkgtekj3EjHC6ucMb4rLDseuB6SWFZCXovDwYIBjeCAVon/VtBPzhj6GmTTaCVFZZ8VgYlwYQaDRJUg5SVAi6AF/VJK/ksUFFaWF4auHGjsPx6gLSistJAWXlh6fVA2fXC69edIfVsywbsSDwLFpexB0AxKvGpMUMV4fLQdTUmQYxWRjoU/i0n1StQWlJY/hmvssQdwUzg7EeGEvpfmQm8u3fv3CitddYFAAVulGMVhBM3PguUBwsrggFa7w0XA8wc0N4ApLOVkKYJ+BWjIJAaoLy8tsTDgFICR4CgK//eKAHgbtD0gd13HzUw0w+QBPVV6OE/1DXU/j7Ucj+fBLkHv6ktbGn8TW3Bjx/U3c3/UH6JRD7Eb5GIfK2qquImTeGWR00NgYZH9fVyYkK1/1L14083P3Adgq6RgvBFqIZ6ViPmh1XH1PR2+Hbxd98VuJ+qbn9303tU4j4qkUcfuA2vPXzUfD//x5bGSjwsfEJ/gt8VPqA/17/7qeCm+5berjiz3Qf4H6ZdSzoIzbvwYVP4Mf4+rmvGMvDzbVnxd1XF0vRfq5xfbn7whFShcP6/XqsPN9xruU/r+tdrzY1NLd5aQ4V3Cn5UQMrn3kLfRSIl4c8KPpWvd9TXm85MHlVRH/fr7rbkFwAUNJHbj74rqGlsaKlreBS+Kd+rSm4ChI+cbbhDiur38n5DcxVW/4j6BcQI+vn4uY6mX/d3Dc1qqjfrPvmEposnj6samm/XfXetpbGwobZKZoW3iws+kQdPeCz+/fF3NCKMtnfrGsKEDA21f6d+L/jRadBQexNQxMdHN/9VNuAxre8D/L/TEWZt9JWJSQ8JHWnTC2seNfEibwqw6WvBj3h27VGDwAm/3EQrHpY+fEeDSXfcsBL/FJIU19Rc6Q1OOPqTS+N/+/n//uKb6t9//s0Xv/tD1Y8fuCbgSr/CpizTWX8HL8n6QNmKK03PKMdAXGn4dji24krNn8WxQlfq15UfeFcHlT5DsX4PVKm5PjiXSJWas4N2VZKtG74ZyfaABdasD2CLrjRM0trFSaXP7qxdGWV7pG56so2j39PkBIBcv2TrWV2hmBP9wLlCqTQ0VPfSpNI0ebhXG/pmeTch/l/l5iMDQ9zblkqf0eoDzR5Z6ZglXLujvrGaca8y465T184rTdVeN6xlzMswA/rnppn9Ko2r3QwLoH9vMq13Olp/8JMneH37xefVv/r682//8Plvq37UsL3ERPASD69LNAwsMdCuxNj0Et8oX//DP3z75dfffCHDOMehRDsBJRrSlxioWZKJjSUZCOgf8NdffPF7GSxX92aH2usMkerff/3NH76lHjTQ0osaTJwTTh89DEff2kmgr96VkDOH/woYf/2rLz7/XfWX//jLzClnjJlz4d/+z/9d/Ztvf/sF+nDpc4lLkUs8Goy3fPLNr8Mt4ZqW3zbW5Nc31nzb0lRYH3oabvqfigU2V9FPdQ331MNIJC+v4Br98kB48IfNmdyJVPza5irM63df/xpSTl19S7jJY/wNtS7f/1DGAre8Vk88T766DP8OnYUqdFyIT9/WEHGBqGEybh4uk3cTw+YnxKYLm2vwGk2Xhvn+ScGPeP6gqvnag1ALSV/yI1bz4KOPHpAsVEDt8Vd1+nFJ8Sf5aoJSyPJWcWUQbJvH+X2oqaWZWPu1hmvND+vrWvLzfj7KK/Bm+ZDGfvh30syZ5kNMk99+WCVPbj/8TgNrw0PV8u+rgh991HyNEC38w9f4veDDqqpPS9TLNOxDd5LBT8r41ea/b67BChqab/7EUkVzzd+74Cv40YNkc81NAXAtSyBqS/AT+H9WLPlD06OwhynvgSIf6DjyY0NjbbiS95MIKSi3Y6PkfVdVQhVekxr6ZV1LlR9HmwvdMAvpXdpFIkV6FEdEgqEiV2Uy+S/NA/HXx/nnDuD2Bf1eFcx5WYxexB9jlTuE5uqYh6JruD7Nby4gXNA32dkVnQo01Ho04AeXBPxwrQ4qU4ZZhYiAgyVuXI1CE+e7K6c+DjfkwBXHfi24Iu2AK1pyrYhetSWSWW4lYiTgN1Kv66nSI1kSNBtZey/J7GokAjUTeUa8nH+XJoTTc41F9BxSuXbIgcX775DfiKvtkHtNoHbI+e7uEDGgHDsEpw/ZHWnz0UfqA41KtM5zFsG2rces2TfeinxLkvdy0BaM400nHMo1nbCDLNIG0+EPCgi6I5cAT5eSbrttSUvMeM/xTcqYNzfMNe+wBkYSiHPMW9yFZObSyiC68lOOIeRdRXdr7+UYwbm4kjG4mTEE/5JjBOddNQbofI5RmAXQEHrPqvkVTCMHy/qHxqbfomFW6aalvuoS9sYLlfaKQgnfUeeipf4az0h/dot+dLmc732XFmV533l22ftSakcsRNnGNiUx9eW9j3d+1uloV4BabTqYZEhm43F+0qeDA+u0MWYjbbCyjz6iD7woV97TAIIWvmXz/vJb8rrfKHFbPcGhcw/W+6/7su78y/QmhVOpzUlbksJgJRp9BQmz6n0mU+9169PwbmOm32VZOP8OO5c7Y5acQbt4XAeu8u2mJ+M5S/IdmP8RbvlV6GFzfnOLmj4p9mFHuKNfSRJtuZZcjdrjAwUs5RWGamr8z9PL29ZImzxXp53E48+bmkJPr9U181+nqTU7mH4zVHDL/Vh5+7vChy0NOZpLdn9uLh/RnJSapznapyfmrIFebi8f0Z4U/8e5+o93JOL90j9/rLyt7jpIs8/1znHU6llLHbxIxFblTe0HjHcndO/bqvzs85saQJBr9zrgdcv3A71bcO1fGusa8vMCDiBDNS3QFZ5WAUbXahobakIt+QwAWVZBhqqlIdhHH6mN+sERznFYScIjhPuwCNOeWYN0KJUUIunOaOJ0KXE6ZLXHFcN13/cssjSjrxofNRB0aJP/Xx+9rvnXTfd+db+uvraqKH0+iTRbG4Mks/fgSyymXgQSuy+AwtNL34br7/I7ehueSWyKfo2kX7/CHxJzUwt9/ENm95HUzDJ+J/E4c6T7IWeoKmPQSMTZxGvNjQ/C2WBVlJyZw5BSzpLL+2AC8SH+Q6Ii/nDx0Uh6+ij5rD9idWzTp4iqNs617DOAhsVlW0SOBecGOq3sH+qf8q5XudufezGq42TvZvrkbSR5cZpefxeB2Ep/UK3zZDty9XqzrkbbnMkOrnEz8ya5F6eO06+il87/n+i3b0DaiqyRLntrlAuyvuY/9vaQAwvJQo650qwzd5hkYIJD1Ycf5nt7HYlo0OEvzlAFLiH5tgrUxH+0qem3LaGmb0lCpFlpBTTVwHjxE2r+CeiJ9s79uodV2ruEXs2X7QZyYw9N3P7L6VTldxFraE1yVVhd6+onyZIesS7e8p+xDvyRwp4Ru2sCmaYvA+yXjU3N4ffAig+L3nuvvqL1hmpr69+n26I/tw7m36rEpfDWaURqChf8uXXo9j9H/nI289N3H186WF3zV8TAi1DbY+cU+pS18jIiSaAjpFNbr9/pSPA+B9nsSs8qnW0WpN8gyxvSX59ag8coZ3K2HpGfkBgtuqW+4JOqBM4tlbonGbEjellu5+3l2eTKgBoTCMSYRLzbXfmvwg2y8nVjkYWCwbWfN3xfVSS3xjiQI89TL6bSI+cObnJHSmDHe5X4p9CjzpXex0LvsFR6Hwu1Y1OpfS7UTlCl9rlQDl+l/ClUB6FS/S3UDkSl9rnQwdBK50OhjmCV+pdCxoZK/reQ4VPJ/2oQqfQ+ZtM+/tAUehyu/03D3Ubi9yQGNIe/pI6+DYe+bvr2+6eFLfdaflNb+Kg5/E2YJEclb9VUZQhiskNPWu5X5fsELXv8MD2+L4KWsjwW/d/NH9/++ehPrYvf0aeigttBUkPz7Ml9VxQjMZHY7sYy13N78Ki+pQo+Ny2he818iQx7mjtHQ7f48YNAAEI8pu2YazyvEaLHNddkNwp+lEEysuPYxwuSvCbvJg9cfK287CZGlnvQvMwcMaBONE9YWgME1eYwZlBzzcMbb6zB7oCwEbtvi8h1oChgd0/QB+J3yaVTd8RgsT6i2AoTZ/3J9ZjdP090P9tYHj3nry5Fd8d+cxagV5EtjoVYGptYB41NvWL6ztjXg5ljqyb+Ub3zYowiXBurcqas919qQFOapA57rP2XVnvUHhrNMgohtAbC/oBQADrlyHr/8jy9vu32XmZCjh8m1y9y7A+fLq/rgU5kAkycTBAPAYkRQHl9s+GaX3QPIL1MDz+mpxXGyELci4S4C//4NFj8C0zCmYU77OiyykVunQ8D54967cNuNSqhvdFtZ1/i+CXn45y3NifSbSPp9Qvqnhf3k7M282y4+jzOhtDRP4Ybfhu6V1X0z8SG/E6UEZ9LYyTT0zDid2Is+O+KxvK5UzpV4G8+BtfNzeSqxum3E8glPr3/X3wMTDSVJPZZj4EDTWcEFCfX7bYybaTr6Tpxe68wehcDriSoSs5tpFtHVXNvJHf6U68DvgqzgJ6URxN6mRVx9GLYybOhy/BFmejcEcf2OJHhzDZScJ3N0BAYcWrcPp5XJyvriGJ7T7dOEZKiyJl/35zBXVKtmyzV6Dj8xNlu0SxWZwLKXHw2Yx8f0xREaJBKF3lIVrV0EbC24qjNcbxgd73URRLVSibq9ArKXllyrcQkSLFRSXUvAkoyPkKnzZjw34TSxRXGcWagWNFOlImHeX43C4D+SrQWTSkXWpeUGrzsaA0p1D20zkbbP/rIww9l6c7L+A3m6PfnAcHg5Tzg5yPJ+0jQSE7GrxcXF2NDDjYBrN1pY6Ym7mrzYDhBzrolVeE636DYGdfbFvUhr5LPanq6kyi+6BCKkzto4nRAEy6t9HNGTqF3IlW1rPbT5FqvMS9PZNIYl0uyk28nSXkhwm1HF2l0j+KZuBifSO2fUBM0HBhMt84Fr1VYrdGMrforGGSpcUhT0W6rf04aIgl961wm6v11TLI0+J/EJJ1elOyaDeP8v3lSoDueKbplqAaflpTxcKZE+aFLBXON8NFHRfbUfnp6LcJ/3kTs3Un6BEsH/VHMkKThAmcqJebW0qNP8uy2Q6vnNSnu9vboJ9fVRFifrPoK3nEPQj/kIwSCvzTR6a/NZ/n8Y+4yWFAU9PSZB3wBQf8oL7n7LCxX4p9CGqyS/udqI0oCzqYN/CpUX/NN46OWMJSB5nD979Bj/dMmvwYgNw9+m6rd3cr2se0C83L96iuMwstUit81PvmbtQp3nQ++/yWN+X1+S10LqU9N4VBzY0Ph3caaR82/bCFBRinFP9Y8avqd6wXQBIh8E26Wb3fwfri2soWWIF/+gL4qpUf+4RvuttLfe6X7CZ6dhYQj3ONPN7V9aPhdiNT0ulpxnfghp02+wdXfG+SCQKzqjiHz1g/XSBWsFcz+UO1kwdWL8+b0wQdFHwdKrgV+jwuTwC9DTU11pGkGvn3UdJcYT+DvPv37wG/kNAR4c2paAr9rDPxTqP574j30iTBMPkCn/bAg8HFRrguhjz4iDPvQr8WplTj7Rb8EApB/3mbPug2adBbFzfZ2W3q0La9QXkiczVtnI1Z3NBV7ay29QCZIzf8C6WMdiZpLJM7be2PEdOz+5dTBYeoIiYeFq6YuRq3pV5K58S+nbemFOMpldket81bq833SlNNYksQ7axEerhb8UtJk/wXpsPuQKLJzD/UXM7wbkNx3Ky7pIu3uEWvwnZ6uklNB8upv58qzXn+n3s19bm1OEeCyLoLGyfupMEdCUu6DM4S6PWSdad5P39FkCrLcwBn7X/X+++9uNSfDPElPxNNTXLKTt082rkgEKSlYwAlCpYNMBEgcx9wKmlwKz8MHK7qXOL+we5dRUJWFO1SYYbMrdkeTJRInczJ6It6v0nsyFlmDWyQYEMKgjBaniU3E21GXi/b9ohOJnNs30hOHPx+JB1Cy7dzqf0EAVEmHkcR/TPnBjK/REv053lHteWkVxUm5uCaEnHjMt5dAPCfpKPFspC2dnUcZh4tpAo8fW3yh42qXx2cNVLl01u58tZ0HLQleI1LwIPwp779LO+oaWuhvqD7Qwoaoq8hEBpqwPepRE3VX5d7LKjW34e43LVX58vCjj+SveGsoekhfCm75oifcZoVaI3XN7fb7ZRV3fov/vSYcN3jTRVqXwEpnHonl9kxjsxnf0LHnNqaNX3g3RAJZwU8OJK9fC/wTLtkDXz8ONz2uCz8JsOuAgp2CknsNL7OufvKrR01V/2XX7DfdYQBzHuyjj/jPlRB3WmUFODu4OD/zstxwYF6aGjXU8nVNONTw9aOW7DMvuGXc6zd4/WWG7BZUem3zTd9X/dI9Esl3NQRqqF+tQzYVpxvN1de4/6f/u8mzB3fWFcqPPvpQW4xaYnZi6BFEFGTtOUidn6sa7gND0EyOt7hiuds2G1zch4HArTxhlHLJyenkcxXoZqo5SgRPiGJynkTgcyG4Pi6aXj9EqcGJudRUK1Fr9ND1hmuVt6W2jlwWqneO4kpdXFlYm1xlns7FrY52UNL3nMLrCZDpi04obEzyLpmOvXuBW7qjLY+109RGp+yTc5DRwQ3oPVptb2bSb9Lr58IGkA+6641HUl2ymuM4ZSKfz9e+gAlwjreh1nrc29yfvMrMx84y8gqYMOP/FBbCyvSTe4K/rMIpvoV/FG0rL85mzkNLV1Gp0NUUevIxKc1lguWGNunccphvlwQzXy/N9jYdNvPNYGnmmxUFGj36yjUGqHnf0q01yiyloU9epTnRW2wl0O86pYQn6ql0vUGK+vZocq0ficdb5yBpVOZnmh6AIZq4kFy/oPGUAUKqsv+5tU9HrD+3RqlrLhiPCy8uejZ9iMonq1wPQFboYzdMST1ugw0srGlqbG5meiIKC5iPaIsCGqUvEuBEY7xtgioZ2wJjl0PGsxYakwklgQ0BI3WB2gI/H5XY48u+xgwSAQegtrz28xHqLzglz92XCTL21oA1tJY4bi2ypqfxioPAPx/ZLzfoIyymTOgIFt85Oi6pihlqrss2S68FfgVofMrgCHzB3IsVmT/KmQIDZV31XstvYNWtcnip6Z6bncMQk3Pec2+htHaKVxL70Rs5zVzW4Rhf1flkZ0piBH+sei+/MtJ33YClm9lZhxKhhY7ObFuxMSU2y04VehoTEY5ErF/svkVuanv7eP4SAitkU+ccLmkVDYq9IdasjmjqYF8iY4VPMc1kUsnLdeTONzOKhKn3OmPcdjDvE9GTuXHBJ3miZ2jULAOwYrXUrv8uA48ULLUGxkm3yAUeASGqQ0WfJ3f2hJC4NkphTkp3fH5m9Uy7UCNkph+h/+1OS7dcVuS2OX1Hrq39wtn6W95GV+ap7VUeHr8OPww1tQBj9dMbiXz4oU9+kR6vll3kRV16UW8acos28PtKKo6SJCw8E4E0xpmnO7yjRqCHVERLSeVLHHeStga9M4OhEz6g2JCzV/b4oog1Am8UAD9GxUeXqMBcz1QFBbhHz6XoCno4mcOL7Ueo06mTQo1h+LaXSFZ6dFNf018lXQg30FmBzgdoVjBJrJ+TYJVp0c4pfvgC+ET9zyUe6FPMyyYpKM7a+KXJVktK/TwhWKoT/tIKkiMc/OEeSI/SpPsPs0vjfnUhW5KdbJqDGiP8A4kzd7+8Rf9TwkxxYfWTh83ujxxffNvr4Tvt5Qf/6/0kB0Grv05+cN9hfne1zID2dD7+SpnB2VdhlZ7kkCE7mLZAiboGnBz5oPHLTwBLkSdElPCJFj9dJms8+F/+jkTa4CsoNowQGJKxi7+cTnmH8k+dLwKyQDnV/ENutSTvKjFA0NfHmB0GTszBx5pdEvzH9yDB3zA4SabwkeB81UN25FbXedh3g666vf21GqBJJUdxoSWw0eiqj8MzO833r7CBC0O7fREJJpKdJ6yWad0ikbtMEiSGMJ1U6mcjQ3J4BaNq9znqT58Thdx2SSWKMTkX3C61vFQj1cknrTy51nsJEc1GI7PQlUxCeekUclBLzybjF0KyCh/J01jiZEDIiy5AkPChtHwNYNZgfyK2gqKQDGzlx1okd7/2yxNcok7GE8f7qd5ocv0EwokUUdO2gdixvizqgsYxZRJvCUpAzTpzkSdJwyYhjfgzMWTM2WH5kgVFWdcZKdLDcWpsLEe8DJSY6UmOIA6TJDAd6409mfGv4m/SkScuZpiYzNgp81lmeszsoBDvARcIyelNe75TzpvyfCRoxMZoJ/Q16qsTudg6OSTRgzZG+VRyUUTadJKg4QhxcKQDwUiRoCTokaiGvIv9cLikwcUOkBsEWRJ0Xom3qGy9s5eIDfFGr1vzQ7RwGjVxMsvGYsFAkdVSr9usjj0EKW5eQOR4O0Eit94BASbXORCEkqNgYqkSS4J/q1zSQqKNottiN67943sKJ9K4MKtVMVMwCVZhqFv4x5BNglU55BH4Z/3hXourl0oMzy2vcWV+hnqo9UTqoWld0mWxh8GqfGcAvmA3WmZIYeaJc17UV0lIhV4LfuSlflKlm2nod1kx23lueuRFViRA4FYQRG7+pItkwf8fyGQO0/gPi2VBT5wKsjwV/I9LZln6yimc5eZ/2aU1l/C+l3Amdpoy46LIsc1cfVHkSXJ+s412UfRH/zXRY3VJJEf9j+9zQfTHy66HHn9ZRV3eeuwaT0uyXwz90dvWx5dcCj3+0osOv+RKqPyaY88q+1Qug74Jh2ruh+7U1de1PA3Q2Wuq+yGQj+NFui7JIfg3HKJ/maHTXxX7WuAYwZiU5RJ8ecjQtcCvHjURF2ypfxpobkHIdbg20NgQ+Ja6v1vfGGqpa7gXEK/S5sCTuhaCRws9QHJib/sutdD4RScji4jYJL7z/6oRPE2Qr2v+xgnkNam1vpFZj6BaunaL16z2S05Q3p8m2nA7Sowr+XYLDHZh2T59a28s56mDhRdu5XLpwUOXFpaJWw8SwcgJFIOSchAd7LN2nonLQNbjxDjhKTq5b9D9VivN3JXbcSK7kqC4uuebxxpC4nhU2LdcrWcy8azWMOgD561i6oM3RPthIs7X7C9dwRUiYfpZK/0rwVAoNStul46nhvijEawSp/t2z1K6tS09GU0NnmkX3ca1dPkdHY35NNzjnQnk85eCwKd/H0C2KHZxCf9Qx1jd2ECNQy0BTs2CH5qVX8zDEHoKNDYpOoVnQH06d3LSMhHfcTVTXjCaCRiIixG/omObGQEs6O+3+fp46UcfGZKd05s6Ge/BbfTzpPAZGOxxm5/0s8AmW3v3QqkCbK/VLb95WhcKxbH3p626gblI1ID31OcvcRTRrNziiOzTfJLrF9bipDhp5EB8mRedu5wnQFnIZeqehozqr4TqbPWTk2t4RLPntLj5eMbxrRMrNprD1O3uHA+gVAAGNLUWpxeWhj1fDueN9zWmmyP4vDfKazKOyZMQcWQcgq9EWQr8nvPG4rw8eNTc4h6JlsbAt6KaBO7WNdGDRw2kWjQH7jXicNDThjA9fcr8SE6H8B6fKuYeEHHyvRLVTX3or0B480UH6Utyo/zbVaKoPQgG4m3U1Sz7oN2Or+e5fTiC1YsdeK5l9TX/z8F6X9+EaeKzJhNVOrAf5V2DkGinEhhobb4VLc0zcceVEqu7yqU690hQxGFj0z7oMVN9z6SjgShTGRVAybz8PklZFVsCei7F1lijD41rcwktteHww0Dj3bvNpNCEAwhzKeLMbq7g0kyKQICav4ckw77JJhZLgapIxPhRcoYXsNTjXse4EhB9dKUf7tFAb+6o4ApXOWtjCVmlOPksbZlr+2HP9XmYiHhDL6WA8Oob60gcT4kSkJx6If3B+27xOdMPlxo6xI+vvy6zEF4pEYhqJbxBo2vmZoavBf4QaroXbiHxjqVO3gIQoK/+8ds/BO4TAw7gvDpbla9Eyw9NVynO7aMIiv+GUGUFgtNuld9O5KT8KbgleKpnAVVYOjDKjnNdnXQ8Esdx0aZwwF5ukLwIV9DXHAIyv+DevBDGckaH3Fbfy+2ELiAhTi2tG3tL74opirfNWY5smxx+6U+kOuJZcKvkJFxAo9iGY6hR4qN1cpha6bBnumkt1skYa38z6uZMu3sDBnHeBCWqcWCMuFK6Ahtu45TtkmPwM+/flHLPlk20drIEeKEmcSI8g3rAifKkNe7lGCZsUfbQKuBs8Qeu8fYnT2VEbMllqXqc3FAKWZQ+SW+xRkl/30enlGa5fOA+pF51hPzy0Z2qHMh4y/tYmQVhuYrZLe9jpVYtTbMHNd/HMjDO5TNHi0uu32hhX5UCfhmZZ9wMQvnv5dlw6z8rUQ5PUFtoqKEG87vCbGYmVvXefkDvqv3mdfKO8yfZc+k92347jQpVEx/ggI+I9ajKlyFuyR/HTFjwST526Bb+8X4rCUoHQEGRZbxGuWR5ZyBdujFlDN1ogZBwV1xqvsRs4Sq1cjous1zc1Yn4P2r6l0nMQ/VN4VDt08CdcMDVpb7+BuJnXUszaUmhGk/ipN2CaTLso/OaZnWZ2w073Tiuw7XKAny113BtjnNwlTnh0SVgpGe3HnmWJLfeYlZ4ekSrIRyu/aKh5SqsNvRGPgz1LXjNRza0mo8Ft7RMv5X5WRpy+UpqpqdZrvTigTPogAKvJi6pyUci+TId1YKeyPeCgr9Jeb1EjpdI12R8QClIfJFln83gg6a7ZUjz1tGuXEfIGzDySnt/3OvfKtq717xKK+XhWNxCtCRum0gUGI7TU0eWu4LbZ/HuYqbvCfrCxAUguVRgL6Oqq0YkzzbzCkSR9EVC6H6/VvuhDmpNF1VIoFTRTxQq3MrPk0AZraVCCiV5ducVANs+yXPvyNzNYx3eUCzUIBlXZe81J59ecc8QRdmy+o+eklyf6Z/varH09rcPwzV1ofrKQFlx8QP9PZ9mTR1ccV+pkTBo1UgVo+khuh7lU0Wcsri+n/USuJGIX8nRnMHUaO/rr6Bdj7p3oMqDQdPldK+FXFqpvUvSZ79fleYEo6ntIzeKJ3GKi209Tsd1QcOFt7qNzemolUVbPTl3z1/WW1pCUzVVjkgXhJRA9KwuWn/l7e17uGmJOsPB7u+5L6JTqN3htUi4vT27kIgfZnUiIfk+PftKVlqEgPvRudT/Q9qbNzV2X/nD/8+ruE+mPLELu68kloZMNi+ZSeqXxK7JMlOVStm4TeKe2N3+uXFmeeaZkgCBBNoAgQCJRexLI4ldSAKq7HfS0V3018xLeM7nnO+9uhJ0t9yp8oKku3yX8z3nc/Z80B4D8pZKcfXKNhhXqmKUt+GLv1U9yE3ml2R9BON5SgXho6dYkEfBVFqFWmW2+Mpae0A/lvuWLcSxSBAD5LwpnRTcxmzFu4fE50ntgHUut+tdeaNYNY9GvBvbtpnPDZj73IUU3+LMPQdptJ7554ONW2aJlsKdbzTFJQ3uv/7LtX95Hu6IzcAtsXkXXvkcSLWZEiV1atvairfhFWJ/7z4epKX4TEOB+yfsQCL+OTz48feIggnswX+Eb9l51Wp8eVPjGWjv//Yn//Tzt3/5HqyJw58OaQ8ef0nI44vHjz6BiZFvfKBegtYd/4/LSdtrWN7tPMIDPqDB0R59G//6398ViKxQz90Btr9vifzGxO/Aoc3RPIc6PBd4SONVAZOM4kfyPweJdkYOz7lV1sAzzGZ6+f93Rww0UcO7L1HAm7KIlacHjg5Od4oSTn90pIXLdZ0heXW9RyF68CKN6AFUsQctYJ5Px/OhPB2N9x2DpONG1dk0+UR7vWnhUsYtUoZINyJ9aNCldRwouoPODr1JcrAV0B/Gwr+P8f+g8/Dv3zso3mui9DzKc2K+HHqAr39wB1RpZW+tcu97dx2gFxnB7gwoN2sjtwPKXwaFvX26jEP4W3UpYO41ZnnzzzpFw1IVwUHDKjHgDqtdpDWEr9Xc1W7HEvPobcAiGErSKjzQVW2HAuScYYfUtdNDwulilvVKMQYk6pb2YLoXP/ouUPKGh5zfg5H9K9rcwS+HYXb/avizwX8jChVL+38+fjT0hLb7/371kCj+8b89Ypv7my6vf0xHe/Ahu1TRv8u5XSKsbrF0dGjxsrNWy7rH4O7w1e96Wsd8t+1r1Sum/Wtvq5NWF9Pd5GrEjxqLewrOEH4pl+2dMbf2jFW56YRcyxWiDXqSMsNvh4zVVR1W/M152OSP2QK8WCBlVZ5MX5KCaI8U4au5upLyBZLVLuZ5eonXQk/vQGo5G12B127RqvIFsecSgbpETEJ2PAYhD1Ro2AxJgwKJjjWS243sRKOKiCcHV7fRXMsOuCb002fB+LOFtZYM9NuPv0VuTenxfofSg2XH46bseN+RHe93KDvef6EJ9/EtG+77P3gxe/xRC0yU5WlhjWKqfezYat9/ubH2/efINp63YzR8zFbDxy8wG77uvUgJtJ43uno6NCPSUnnE5uMXic3HHkvi0ItjoD716uDvSTyTUr1fH9CGHw59STxHxTk9eaNVHXfbBvy/f/Pt42FffvBvB8cKQ3ddcBKl3Tz+3yZwVhqayivkMjeI1pVcz/cWRbxeGahinjJi4ovBly+URl5Pk9er8ru2I3nXuraHUzdPyOAw0Qlky3vfGqPIAx7/iR7AcXA/cLaqNfOt+QaPJaN5F72kXX1mbeDhEylDKl+14aFmnjKucypPPYfPiinrTg7rANpmBnQr6nJH7nmNa0TxplYiRXl7pC0InvZQYIAxUQFKeqN1NjJpz5O9hXxdwhEtWLR93auF31EhWPdq+Gyn+/uOLBKKqsWqw6JObBGQaOcnbQYiI3zAJ4bnPmlczRjrq0Zy09pakePiRXqqt1CiSHJEJKl6Fb0nV4NR5yaMkIkUUfq5Wc3T22St6mWOfrjKyUBQ3MU5YUaJFnbpu128cKp09v/UpjSJCvKaCZ63mT/69vkMkvUnXuPnp/XD5UQI+70Xi0IJlUHV37cfPXjvZcquNDR0JOfnX74njjC8Rhxh+EtEp3rinZ4wdZXz1tZwWq549t4P6OE/ep3+I6KgK/DG9+5+1Q/cV/0oQKqmK9Y/caXbHcJM3tEuul5kSnGkxfPMKZ+8QKKpt71cwrCX9pYT9zbLZJTwXdVh5o03vBLSq1crIfnQKySxbE7gsFPZqxn/iyjsTuhFKrU5kxf0RLcKeqI/OkJPct0d6EQ6fPzbT3/gvOBHzh+uRcEtg+fFGPTA5oY4fzx3V/AGxzDx3AXEUH76zoe/fvsd1U38T9/77iDpIE++++Ywl0mqSCDwZr0yY0fGjez1d9/8dPhzOr3cDfpv/vQ9jV7xxXff1Ia/B/42m9N+e/+ez5wvGTcZ4g587d989/ufPPyz9gA1eX/wnU8/fuvJ0IPv/LDtu0+/80O60++/59Pe/T/dRi1pFDLm3GL9hlhSiTiUNOpG4OzcFvxRCNkohyQa11xLvu608w7phKTpf28op5U1cglZNblrHm6Y8xPWdcKIzYPjEco4K1ipURH4RmTCjK/DF8N5ExoxK83v8+MhKDE1n9F+233PP0Cj43ejnlb9clvr6x0gpknc//s6Tad9Tp89/M4PnwXXte9//EOxfHuGYxfHjciBvNY7NGav7uCMozmjFgR6aR3l9x/Qdv4Q3QTv/euT7+v8yR1zlyY/Pxlu/shD/Jj+t6RWYzdPawwJWFghcWAXq0Zy3krskVA3c0HaP7f0IUJi+BZ5uZHNWidV74jN/DhG9PEPaQsao1eNRLIxgSrEjcO0mUk2DsP4Y2HVOgXs8raqN4oz9uwyfUkCl66kTVHFuatFq7Iuw6WJR1HHbH3MLlzXq/F6bYHt3AUbcgs/QXGqrBvho0Z5QwG5dNGMhRpLSZqYET5pZA5bFj6Upv/+Ty17e5FBtusravWwY/r/riZ2neVVW3C9TyLWjEUbMwXI1NEkLYq1VLBHNukCc41GFaR3WTsztF4oknaUlMWql6uN9QUSri8jlWfZfY1uxGA8R4AW3aqukqSk06HheGxFrVjBOqQl2NG+yWgu/eODubJu5ip2oVCvLXkPDuOkyG3qcEmmjaKcr3/zs/e0Xr1P770/oPf19t+iKTmGjETm6zcZK3IGj+nSmPX0ab0SM5dHCV7ZV7scrxyxFq/s+Li5sYB1mUNhX8lbQmrtRpr+sPdnpSCzsZkjWkB7vZ2FenUflMKlBlGQL1ymdTGuZ4gesUyn11yELioUQLSiRv7zP997y69Z1WXrakn7b40+9mpGaYHGiQWLjRK0Oq3iz2DYmbTUgvOuL3L3Js/NYIgYjczNzIRgmVu4Nq727OixXGyQMnGAYiK0/8ZElS4gsqId4w1lBYema0xyYNzyurl88yyYpn+M1IExvdtYOG5MxI3IhVHbMmdm9Ppl1C5O6kZ51Jy/0nFj9QL1Y27Kf6FxyMfxsFHJaQOa+fTaiIxj0DSRUIzQob0RxtmpbhnJSUy6u0uj9TETu0T6tC9an8ZV9kAZQmRCH0DWqYO/BCfdPZKVk4qU9L0cXyOUI6ZobUXMsRvigvIT6VeEmAFRY/NGgR57ac7NyY20irwvoZdzyf1F/VkOtfl0LiPv5fJ0TK3NCm0BMYpGMGkuJMyjCSsxQStnXlzYBZScNK6qRmXO3tkgnVJ7+2eaOanqIopQsItFus6MpIhD0UcakYeGnR22T9eNYsxcq6nXktiLZJzRach7I7CKm2gjcFxzUkrQOX/yOHXI/D8I0A3N80JDlye5JfJlYOom1cx05siojBmFBaQ7X57Uqxea8zS/92kxKYHoLU9J/P81lJPE16eXchjgy83tekmG/mtdFWRthatBCB1NmKs5I1niMTaPfZP9bZG6IiuNxqzXtOkjakPv2tYXCHnfPb/W3ePT6V9wOmN6AdUqqwtGbpz0EvrHqs2/3hXoMWpr9sSJ/82Bnh6IXZ81t0hq5RvtUtr3cind36mUnq9hMxHeEd5SqyCFjt6iy4eGn7zV/+NPBgYGB+8PuAtj57caV6Sp7TZGd+lggTvMl+ydGfCFZMxKVxsbCS3QQ0x7zTq+pmnKZDGLYlKu0+jX7HWTFnHG1kft011j68QoJY3wU5Ie3wfFpeyppDGx3MjCbayoBtvU1xuQApp0Eo3EKrEAOneNzL4dDNI5tTZrRuicZJV6xuQh/WNORduf0e0+g4SpeVWgZ8D8QnR9TIRSrV/HjdEd9YzksVlMtz+gR0W5MuMBgSX3YQtgLmok48ZFAbWxE0fGzrixuyBPspJBO5eT0SAm4ihlzYzK3+jJejLf/pLeZ8HZvt779CohHoIwxO9csT2T0P7pF5ostfa3fv1vA00STrhXxVa1XxKD6P364p3XAQwujt5ovRiCJXsNi1ZtmUS57GMn4ju3y0Qdz4PGQQ4wPKfi2i8/eBfE+loLyZvpczroyKhlKicaYUrXhNQ9qI2JzN38xsKZndoCsz1aoVn9JRhziCJuFYLWDtHftpGESc4KFa3CkUikuwnaXZ1q1RxL0jyt3RtaPWNiXAUPXc3SNwh+yJ6TyDYii2b6kvHgBRF6IzzT2B434ieCrqz0qjkX+Ss4A3GEyxM7n7dyq7Sv9dqmUTghajbCZwzoeWEFUJlzp3UamqBmAj3/u7pXFkhYL8/SuggwdOBexAjXSCbRibSLh7SueJp7DnShZlpJ0OzmDmrfkTT1kCoiYypALwohMesZGLib8wi/afIf+opIQciAqOBFjOj7T4a/fPzojz98tpRXC4GztjGCAry5VVoOuLuil2ZhUhbl+7q6gWhEwdcApJ7MwHsljR0GJS5ND0OdJDbLk6vjRhSQHUeOS94KzjLnD4nNEywxI6vOwQ4bpXEzWKWRaIFekjVXT1mfqiA1YmfcnNy00sdQr+iP7DUg4OkBySzvbsLOVo4bqVFz6RQw6aZqBONc+jdDksvvE1YBZ1Iy1kiH/HSXVdk2l50hlGfNmafoVZQ/B2/JXiM3UzxC52H2MI28dHmB6zskJhrur//p7V/+6q23f8ECvJ20vDvQdkLgzRRtK7Funk3J84xY2N64NDZPjRJx/MjffTb898ODH/7np3/3x+G/19WnT7/62P348cdP2GEyjG/A80icF2IYKRN0vXxoTx3p9D8zs4Uag8ktoXF5D6TM3Km5VTPic6SoyTpZ6wkrOwNosDlPV9rFaegntYVGNmzO5+ow/hXdZAOZgWhcMm/Bdfb1JT0QShupZxPTrGtFG7OHVpRuzCKCiqcrOmW9sl2vHHA1aoJPuRyxKl3UPF1UQ9REjB571UqMPDpl5g5bVd9oZ9tL7L0XvJdIorF1BFThymQ+yaJmh87N4gzqpO3vGsEKqqgRZk8RMcbsxIGxXTB2w8RRvTtMslVjKRToVre7TOTOexlRx8zDLa2V6/ZqvcADLAMU9E/FecGzcoxfLMe/vnBf++2EN93IrO5uia11M3wJ7hD6tW+2jNoInWBhJbqBIuWzxsqUly2KBgMZEL5BCx+S40WaCarbOVKd3gQFJPD1ReCev/dzGaSKPrs4QnEc7sxHihgLfrk80C/XWeNp43jPGtsmGEBYCHnQGwf0cMYF6sm9PIOIsTyBvNPUlct3If0EV16HaUxW9ZA0aPtiuoWIvp2AGiDkWq+kSURYo4f1m4JDpBVzLlyvbBq1S2s/o5uH1XolL0XJdWsnRPRGe2ykVnRvp1noLUd5c3VWx1/BZat62pi9pqtEOaRRorbG+jJs+bt5WnhSa8yVFFKLwyeQKa6S5hrJ4LJAe9E0ePZh1areklj9bRKr/55flWJtZVzRDs7Y7JEmk7cOiqgSIkuQIsAwR5Qva2EUGKTFKo3gSCPccpRo+YzNuLU/Zhwl5eJG/hw5vPTxco7+JjwN8ssU2G4So6EhUoC/dx+LEibBEaOSNqtLwCTlUeMo2BmLIBVMbVQKAMosTDUOR2jTUGJf1dKPC26Skd4eu/bRk+F7Q8i3/Egzp7bNyL5RrNkTp+5jcTtTAUuzOA0Tyvc7v/lHlmNgazASJKflItpZq9ih+Jrd1ryERRRlrl2ax9UWXpWcN88jYgEz0zfGZF6WmVg11nV5sVFdUKa97AqtHwTCIZCOTnfSRsgLCNoZkSqdKyu7ALmNkN9NEl8MTyMECGAFqSVpqrSIRHekWSI4NpkiYhBqAjGoF3TIvbN5aGHeY6F99Lt3BoeHPxtC4vXw7z/S3HNCMzDHIi2b4zAA6KvuuUqsmmsX9vUsTUxuJKhgHZIIzsLVdVBUknojSJIaNs+bBbrFXj9oPuFwk9jJrYHYxSI2YGnMMfMlXEtCh3Q4pt3JFlhEYU1vsQBaUCUUmRd45/4R6+wfKW2dT8ea9pGOrMTs5Eca3cORMGz/Xc6g20JqWoAEJE88SRwE6I0Frwgir/h93miIEBQhCbHxStjFKovKXs3KhbT/7nmzjzT1XyO8CIy5UtR+8dvfaLCilY9ptoINGulUIz3lLmCHBPMsu881k2Tj7Z0RKH+FIOlMhJRobKRTlMuNvaq8XaNJNSaSzOM8h4XUNl68gH/gI6XT02KYmWTTXskmFFoDmHgrqPJsZcu8F1AbzNNr5JucIbzOfZh/wOc8zDEQweam/flJ0xIO0zdzbGHjwrdfXUD5NJH6jcUxtKNKloAtQkusPUWLtLNQbEl+kaIWDMGxEp0mDG1Mrhk1rubk77bPxuzT3YCPsG5j7gY0Ehmlq4jbGpFxXNLrA0pgEwypM0jDptUYJ+xdNomExxfbhc79W0LH94pCB8q1mpj0B9kZt3dgVSMpZETOaV70rFZeECXwZSSLdCWBSilmhdWZJfKeIMZGmjStkdDws+k1IWNSO6D7lqu6LBkkNKlvemOrRCdUb8zMWge0MJPmzhWthPZsfEZ7Np2HFj4CdciIjkDRp0fgdEWqtCT0AqRPXCXMSMrMPaVLSQU5tkJn5tiqlT2mi+iKLtieYZiNjFtHVTE/2gRKl/OwJnRp/UZh2Vo9USEqwShyCeTd63SWiJ9BZyf5yy4duEx2IgwKCOJu2Yfb1qaqFGlE1qBVXlWJ6egkIhqrJ2Jvoa+sbETZXsQEECU+UlUFQNjOAiUyAxN8Y4u4gmOomb9Gs8absHF1JN9IKzTz6JiIS74hAdjITRgbIWNlRn0TTxpbSXHd8DcdHPUl5J87EuI2QbMrhCka1dP2p3/tq98sG/GDlqPOd9HeEfs009fW6iHNw2VhpNU+C85297xGi2HO79k3K2aq0oVUd1KK0F5whfCxvRKnfdaxeekzXDKV7VIHJRUhxCDolZ5g1PakkQ/RH8H4RujGGL8wV/a7oFvPJBvBVaM0pjDxyZyxCEsFgqfmM139GIe/77UuYp/27LLf91oXLgmXIUzBZqIsuzAXqNrRmDA5YyJJGjMAcW689zW9UV7vf0038ml/4DW6hUaZEb2b/gt9fCJpxCe7CO+bsbxO+IB2SafHmZNBIwkqUUvNLOIGGGZCqCEC3+FEtavb9xo9Bir43g2p/t29r8nAGukqiR45pSJI1FAPs0S54DvhXdhYokVaNB3UEi4TQDTnLzvU3w814VPgpYpTsfFf2BQsaoqRgdU4zKyN6RNtWHOLfUiQDJflagBNHu79Rv6S2JN9ugo7xDI8jISOcMa3SLTloRttE9KMO7dFxNwJbmFsoqko4QV7eU23i3N2vGgG9+3RBM9zMmvfTNhXV4gxopNkZbLW1IhxPaM3ZnP2xKGRCRNL0+3JI3s3aFzsiLmKFiyAAU0GOUZN5hIxE+sk1uG5je7hPG0vYoX3KvQPbZKuKJJPmdODC0wYqz83bp+WgaELK1Yh0yHonBfWD41wfbopAFhfbBMAje15M3rZtt7E8d9//11ZdUJXcgtj4Yq5HibNtF5eBj7Bgd6zElN/gYSKwlt8mOK/q8ZqQiyOyHCq15Z0oTAhfcyLeYHE7UJh3J5vrI9bh1EeN42VZLF9fmLndxsTMTFIs+Vpw1qch6F9knTcHJ/coj0yZUZ3jJszSJfMFr3BjJzQhBszezyaV5PP/fcCkHtinvVqTCwQXR/g9C5q5xQyJIjwg2OAMglnr4UE8bJMZcBGuwiEGlwlfs9mzUSC9O6uAGia4AurwPx45ohEQoh3S1SJC4mZpUVW97XJ6vs04G8nq11fytwko3hntrDtt6iI088LZOi6w/90K4Bhcpbo3g5NEqXYhRI9ECaw3D6pL4SmGDtG6rXT+vUGCW86wlN6vTperyZ0Y+u0sXSuO0U6orBRbleNXAVH20m/4/MUZ1wRRJ7j1hWxeiNY83qCSROl/7bFDMicZZ7OdCRYQDnaVrcaC2Fw+1TOOl1HzRBS1aMH+IZWlt8Du8dVgR4vlv3/XZ15qhnpTdjfaKI34wxWshgWgTvuu+YEfAwN/+Tfh4cePXn4+NEHXz7+/Ivh1588GHz0Awkrdoajq6sfPvrXoQfDct0ThD9/9dknH+L677Veb54gc5hkGYFmtRCbE8YNVHLaZt9rGlz8T/PwrfI+u+qXrKMAGBXNQYoV6TrG9FUjmCZuauY3CKGbc6doAbf5QtXXpSqR/FZ1FeEWOJRJr/fcPTYvo627g2NUdb/MrlHJ8NLPTmoE1+Q82qfbQhT8S2xV/QLAVlg36dTGYffA7jkkIg1fiAM1Zo5oEWQzSyqSRL6GcpycpL8RauMce/hiJ7cgIUlTZV8k0mNEZQsf1UlVXBpT8/gQTcv+eWjoTz9//OBPru9qeleWALZHZ42Mi2O8Jn4i6Bam3QuVE+6NjCHOQEsJQt+pNhY3kduzSOwu9my8oin1PplqjM8A0bJFRuvzadbOjFCBlS/YhU3aDiIHa+TSnNlspIMvUePcrU3vaIgYIcg+fykRPxCjBMeDUcg+Zn7a3w1+/sXfa80lTq2Yx3lhia/GTxozEaN46fJYjaSFUd6GdlBqeb+MCKqdPA3GeX148MMHnz5++GDoCczztx2Nv/vV8ODwV08+GHw09Nnv3Z8vicROreMFQo5iMWru50cffYSgOffw1ZLGRMVrVIBJZ/PItYo1x9PirYfuS1tbq0gvbNoQeZ147t2oADF9tPCwB58NDT76+dDgn4Y++YehRzQxdyjlsJUal12ApCVER4+PRppbEc6hLiGdQ7RsHOnIUVoLGkdBrxhz4tFOEd8Bp72zpQ/uCld6cO/BkztD3JBFw08lVoRDJAg0WTQnFxjXxhjN9Fs7cdGpSP9FWEhwlRi0HHL5vjF3bpzFwJ0Pt4GLdcK4ooCKBkm/+Ac0O0QQZolgp5kuAk/IrFjQsrklAiHFOBEPJsa9uScYDrXHeMLmXMRcyYkM52nHgJKrwfplhGNQqlZuypwYMedKJIVksB0dKYlnEERgVYriHzRqa7QgbhjCAIIPxMDDwj9YVZjB/+ZAwIerPYeFecedjuT7P/Z3+x/0+R4E7t275xJNZs2Mr8ryyyiECSY0hU6il6Idu7IugSAvgq0yBvqFx0vEQcqq9s9DH38AcJlFmS4rOw+rXi6q3ddcZ4rgXGX3LyWtfaBd5QTnXErtWSaoP5s/1xyTVgermIoq8GRsHOhGbuPrC/ejglMEaTyISpbnY2+EnYOlPKT7LcPv/PRPv+8WsRulcazCyr61mrWq0yja7QxJhKQRn7AqO8SogfbDZ6RjukZzEsTsdlIDxqTSU6g2vnBm7YcQmZfbsMZK3u8R2Hm9aI0k0IZ9I0Ff4jLSkK4X7dMiYHs1Yo1F1fe1aRi4ODEBv96MyveuSQ0ho4u7VuhQWhA1JwcORbrc0YgKmUhNc3kYGCptOlEMHczMDlY8hQ6PZiJK025D5d/Vur5F7DFcIQJ8xT6stsyvGVtbZq4IT+JhmoQTcdH6TYEdMOy7sMZXreooTGAc/wfa3AgRcbUj695Xw9GIBJCNRAYVcw3kSHjGZEQ2WZ4/n+z8TXJp4fUPn/zqi6HPPvvVnx5+9tktePjk7S8JDA79Ymh4sOUCRVX80mbBHnaIgPGl4AuiQcvY3v8lAE4qQUCQhIdxefK2jjWeDKIL1sF8M2oAbvyEER61Ttf0pocxHLfmAXZI6pin6LYizzHTVbhl4HsumsdVaz6jyzN0+zpsTO7R88VVQcLSDmaQGQwr/aiMyV0pzyhd0cy6qVVdJHKjWRLgtm+y9Do0aMgVOwUysTUNRpyTKpTyra36JWKbvHDOu30OornexHsqYaM0Bm7H/O3OTfVsJum55YhubR0aybJuzMzQQ/GFijTY5SCzHOnWJUicK5g/dEmOw2Jz1C0+HqYJ89wesJtnpR5HZ3vv0jys0XG1r6NuhFZjAel7oHm64IokxKbzE5xocO+HDpBMt7yG2BUOBbUSJchiOgjIF4bS4O5MVw8iGGeXadtIdHZ195J+wWEjwNV7N7B0rZ0SXSjzF6GY0rjcrHAIoxTCrvbEiSxp/WrRPFkXYI0Ci6kEmAvbipQb7+33f6LJwkuOMqmRhLHVU/mdgncQidJ0SGbNuRgBVYSZiosfrbuvOhPLTdcpsxDh2O2MZOHYjOyb84eKQNR4Tg+Mw0zjYKFeKbyEOqBZrozJs0UHNS6269c7Ru3SDO6IqxRHioeAyB4a/9xNU6CFlqxcyJqjE34hA2GHfMsYaV1kr8xS2b7JKWWOA3XlANrryHFAS/K9Ch15c2OO0wWyz+EUQELRIIl0BAMJc2OsAxbAJ1DeBkgUP6lXSdUv0IJYx5n61azmHup/+ZdffOAcaGel2GmTLdQr49bYudgI5YngIsJUmC/9lSLEp6KK4CnzeLRoar/5mSbeCtIXMZbqKoMt9tpqv/61Jq4zMWjQzhHbaQLrzSO7vC9+41aZ0vOqthlStZqv1rVfEX//j18P0jMfwQziGYr2bCWt0UZa1R2rqr6DY9xVR6R5zcI1bbka4V1Ypp0qHQT56MlXXw69++ng8PsfPxn6kt7vAkdO4lCX/e0DusJVbuNl++pK1AzlriG1tDrdVLqefPXx8JdDQ5z55t7FRxR+nOyKlUCvRKIgkFt8zk5ciOsasnFzDHIqudCYSALq8JeSHWNElo2dKfkJK+CqbPc+H3ry4fDQvzdHmFglbZ5HJXg0K4ymXpmqV8+t7LSRegqrQSlJ2LeRXmyE4/A4Q2VzlDlM+OePBz8Z+sSrU8JjKgOQR9GTHWGtakC/O/jlJ6+/0UxlAGCyLkPN42Gdhq3EgTVdsiMTDMMmCYZ53qFIrzZLGAtndj9DL3F3W3v3V7/SvNlTsk1EMEQZwnoh7Feekn7r6ORg0q0a5vC/3/NuqM7zcswyg8MffjI4POiijVbt0gyRHIq7DNyYnkQWFSe2mstB7e0PPsCeSYnlThRQ9/GwLcfzgpVfSsPK+iSiPJu1d2Yk64kOO4LM6J/JI6wlx6qYSxmkG1wXjDDcPIiaBKshSR2hKWyj9EU4aueDOvE23aomG/sxthWFRFe1R89h47/YtmoL4hi0o8fEUuCw4oA2XbxCer1aNSbzOumZ9cqObmyUzFxWPAdiqSTtE7a7mwMzftHMX2JQIsE5d4XnQfSr5KaE9sG7ukgtxLUj5qcDSZfMskGUw090pzhZrmRF13WbhMrZhYoT4nFYx9cSVPUiG53cgIi2q1nZCK37i3/XZO0RiQgBM+XdFndDMO7quFW5kRWBm4oNb3bh2py/QjCoKKrFQ0JAQhq08LTYYokgzAICqd7QN9BuLo6JBfG246NVq5jLKZTYqazz/jBA4amaiXVUSeGHm6WskT2VAYjS+2x6Dd6K7Gn9etsorjLHfTadr5cPSf/BaodP1HfrohPBNFE4YqU5alzOud5tdIOvbNuTI9YIwjkkNV9yvOXdjdAEjcNKTNSr+2hJgiBltLFDtXuu1iLSiuVXB3u7tA97nebTEF/KNo/GIo3ptDF7CM86a1HtJ+puiw36gEfZj09wMbtgVS4JXMitsoV0RMzFOcjqgynad5d+/QFSzzKN6hiuie7AIhvPW9EJSccQj7UEy0vkrpwj9wQpkocaSv8zj3doMUD5OI7WTd66WUPNJOPqSIWpIrnUPF7UBdu6AbKutYkOKC0/5iHxT2BbIGwlfTyIwEzMGPESSBigu4PFTpyptFDtnX/8hUasV8FCidWRQ+F8JSHNXDhBl8RBGg8JaGJCdmn0pexNFh6HJVEU7uXyezpZ5syhmb424bmYtidnjOspDvyJmnMRoElhjTwoXVKGVXCf53yynJkmYgbJwRt82MifcTBWTIbonQEMZIt08ECr3smImQx8iZAXcgc03JI7wInKbWviZBB6gumbaVKjX+CzXYnDHpICKCTysbdujMuq7AgSYDPJvwoFesYiwtrMngJF8FsMwhv5GEYTL3Uw0nbA1/2KRgR6jbs6rBQ+ta8KMjoU++UBsnYbd81FMl7il9gqooWbmnfsL8d5NEgenhbo02ivZMQ4Lzcp5NpmnLTi0riMzEqvWvmnBKu+r5703FGqdzm53KRqbMEBzaPD/UgreunKYpjeybnTUpjyW4pEeC2CIYkegGGKOOIRGIGE6BFtWVGEKEs+kWTJ3I5D/rZ0NqCJ/OI4jdmiZk5ljfBZ/bLU2HsKi0M2C3vt1KpZmuaovj2rNm8UIuj9zQeJ02J2tX4NqIJxQ3viXDftHOevdPcif6ndN8xxXEyYgc6S4Ita2wudaPeUd+wcrPb8wb80jZnj+ALdt+0lDENU+CcjV8IFTi5oRHLLzeiGjIw51CysFVKDj8Y3tUrrTePRG9kJY3pBR7kZ+p+VuyDRguCOehWRJ11+vatX7/L7kK6RnIRQypWMa4LJZzpSLkILBHSIH3rnBNbHlVlIq0WUWmnauBl9Ft3q9Wl0KiAfdwjNTRGWt+Mb0L+nd2k49fIke+fiHJU4gbuuZuhG3Y4WWb0NErzU6PxNLgATTe8ifHNyDX60Pz/R7KksrYjW1ecjSEqEXb1AMb9EVF4uT7WOC42NVZjkDzMqxWs7RKo5vVwuIH6BTCMelztSrt+9wIG/vIucydRE7eFaI39dv74BEo3uGTXYEUgXNbJX1uE85yGH/ppj0X+XHdentYjf46h5VgYHOdxWGil3sgzBKJ1Pd//DnSmYKF2lMvBeV1mXb3DkzyscGH9Htt90s/7GS+fknY0ieBVqE9mzUygBQAJYVA+SuyI+lWJ2H/ng9JNE1CO8glGqU7MgYo1cmWWVSq2ryFXhiWapbGzmYKhZH9WlEJEdKdGjdGX251pfCjfZ8RmztqbLoBFRA44ZlbCdO5UoDs6JCYBjlG8dzDNAnUNiImAq61NtmhQpUghhYyUKMVBHI3byyLha1377K03sVn9hYF+/3tEC9FDB+8Bu0WO2Am2ZZyFc4qhbEF9sFmukC5Ijr9LaElPG+JoYTDEL1vEkYhDrSceL046JB9ijOft0lWA3aWoqRkGpIC9XU5fHWIUSBO9QqNb9D5p9ekZYhRaDtG2hV5dS2zKFm1nCoL+f//lenya2468vjPESbaWZ2DFynnxTtcfZfZofeF5kwT7dktNAVBPwGcehxuy5tXjFEcLTWPGVE0RNpWKNdTxN1TYo5OEoqBxidQiYJyeN6wtzCmtEP3Gy5Z458xTsohYk0U1PaMxEjcMUcMJOiAPNckawZmbCdjBsxE/FtGBWp+2LfWtqxJycb5TzZjFrz+RIKJujYdo8xG+NxtgCE7PSKPIvtIrtIZiX4+bqMzPG7kSjCtBuHo1AjGZXkHWfPexkS5bmaUu4PlcZBUuujumRtCHIs5+sSRyF9neam9jFPfmgATjY6Hm7+PWFz28kL4zCJquGKXmR5n2NvAMPHY/JQ1WEiLPd3lxXuRFW3WSKFhw0vZwihdQ+n4RtPnVIjAC8N7FuZaeJWTQmJtnYfyPaq8f92O13LaqeWRH3tidOwOyQOMah9tZ6yZxZ+euxzX16ak9LqrSqC9Db59YF8Pe/0cK2vTM2wkckUtippBavGQNnbBzAOhVPqi7L14vG7gJdSgfDH9B7fPQcwLjJIMMh5r7GykhjZtZIln4bUFmiYO2xEDEaG5UNw7prGhfDaptcCCi54JEGfZJ7BWnQ398RfErsvrg0gW9g8P79vj5/a2kCiWHTSFVGVZZKEXrq5jzno3cRBkjasVzTY+SWLKD103r7mo51RzeU1HYaDm3PXdntsk0a747XLR+5ldQecl+q9Ur9g4gk7tdvCpyKT8NDDuTuzd9263/bI59QBog1eRVizcNHPROEmYfa5mikxqS0QlsafyfRKXLyXNKi84ETQ2jliGM1jcKCHYrJUQcKukV5KjGEiefuk+ysqCrDgue12Enl3cQG65drRmSaroDRia+2alEzPmdc5I3iqnzvDhRDKh+6g3ExcITUGXCswgKJQHS6xvWQxLMheRrXapl2kqwTCAOR6Xj4NoqhXGzJBMFnti5hNx0P48qFY8LW0NGrEWI1UqqTO8TN0/MbwVFrErExUH1mZ8AldzagQL3jR7T9P2jCoKxCHsVoRuFI9LKgFpTvqgx3rGkjuITZjDy1z5LmNkJ5vfyS9YgdWkt5Dyd+/HXhH2LegeEtNq/289n0WktcE020sbhp1JCgYsbHLZJdUaLhZYS+lNIuBnO01l1NWJOxNW1Vtr0MSimtSkUtLBk7szQt/T4CySUCibWL45gEZIt1lzvRwvWGuec3zHwE6C4YEv2WBG+9TJhHwsOzz6bzimdg4swNNYTVFs7EvU4cUY1AGtQhEyEzZVznjY2WaBH8xF82S97Qw1DtpXhJgs5aO7XSx0QnQBkMnlqK5rQ4zW9FkJgr+6/f7//FB18j3vJWUKv33jujTHB7f/vttGvfZHru9en4bz97WlGQmkDmLFFQL3E1yW4A/SJ3/tqcP7Rnx7iuaYgIgZ6rdfk59aEzW95Gu1TRfhtQ7sE7UDyC2ldXZd+QLb1YNMspmEUYQhJfVLHFpVO6TPwFjHxhNSXhxBkHsAwLIpbsJcnUhyFOotnYTereS5iERoAGKMbWBPISib05VmZze0QsyADf32S6NfcXur6xdSYGWCJAQdCc0nhuLQdhdD2q2YkLRNPfZJyAr+lpTew89COH/Mehh0Q4FXIxYkQy5sq5m0WvcoalTBznhnPO3YU3bLbTTZBAYhHhkt5jRqdElgP4b1eVg7RLa3PPmwvXdMLklfSrv1tr5C9dWa/iGYpcqs5lCt54A+eVcTNKLLBqHm4jJktAhPzPLhbN2Ihk9YDmJB8nHLc2dnFDdIprgMWMcVLS1pWQj6/awQx7HMbN3C5iYVhqXZuxfL22aR6tqUgqDlJA9IInLkAjRXLhHA7RBadwml93YkmxjRyj2CyMF+FKIbweXX6WZE60n9pZbGEqYZ0WbVIAYhVjGSOTBWlfL2P8opHZdVetHTV+O9DoUykRusAs4k+NYFDtI9Df9jwMzVFYFgGzpTID/XDfzB4j0mB51FysIPwhMmEexlTFGeLP77/bxCrIsGDUIXmf8q2gHPTpZWp9CfLrlaQKRn59nfrrhYRkMl750jJXI8JtymNh7bd9vB4ILudZi4vezOzQ9LV3vvqjIsw7Aw9JAZNoc/Hhoi3QbEJYUr2MRAkiG7lAAuZlRc21fGM/Bkwp/jNZ5sJlI73IlmwVJHZX7K5+R+iavX4gzgR3vxDEFdlseoo/a3r3nShqWYVG/sqav5YoZ5Gurp9KPE2O5/6PnogDZd0aPZTCRqxGxaHpFGvaB7/8R461LsH+4fU2cQJtMwUPSYWuypIodVr1LnGm3QdxwiwYjLKD55uMGpCXIGlM3bgOygkR7HUB5dKXRzle39Xcn68g3G9FUPQIK1tg3DH5LLz5tVOPY/7SjqxKUb9n4S0SlMlN6AOpVbNcdr7e/vpCSrLXL1NsT5lSIlyGo/nv9fXSFJDnnNkhDE7vou9832SUhZxGn4oQcyCIo/Uixqscb+TKxpECIqhMUNiUICFZgGYN0sOYW+PTnDk0CqpCDXIOblbwDcf1ChOic6F8dbpKG5O2v4j+ISm6mjZmYiah6PAW/jtRked3JsODijdo77/L1lfFCeBeil4b4Sl766ZeWXItL36pDBXQvKWheLZTmpd7OJa7chRFI8Yv7LGynYqBHhpbRzRcRNNNZs3Ta4ikm5o3vA8ullrSLVUFMxUNaTZiXWUa6SWu0EA61z5MHmmYAFHosbKOCqihnH31FMFx0TjvMMxm9tWuYFD62OfT+306Su0pN2oqAi8swiwTGpEkHaqpLNG/NVKgL5XrWyQ2TwpL5g1K9Hvq3WkKIQpTpR8D3h8d9TF2K0KmlWV5PYbm7r5xGUaATg+roC85DAs1YzMnXkb7omilj9rMzx3Ln957PlJm6I8+N5TYDW1VKbqcYMvSoBVTSFr9gCRk0kAkE19qCXLJsBaR4r9LpDSNCb0diRRvCrWMTrzRDHhQxstcTsHiFwG0A87ph9yWLHOJQ3awjXjZJ+K6fVVFxVK6V+4iymmG9qhcejewx2GYUpCCeKbgIuiR104qMnCOo+25sc/IYdkIyQVu0LBRmZC1plt+/vjnmjlVg9NG1BavJVg0AroTWcsJCaFx6temCQW1bQys3eZY0qiNEOBWEoVFsNpfjgGV4EZOGoka8VnE1HX3+WCuluo2bI7riKtIwW0wkFKaVG4jXCLY1qNJTAdtAtEIRxiujyo6YfwpdAIbjNoSkP0IdIb4hFvIVJ4BI0m/hopvtENJ5GihZerahJwCGjYfmC5Yi3DcNnOuWnb38REzjDIFMZRjU5CL52iwHNKjtNzGIUoEEBWbkRtUpNo6cY89s8nufqUytlly1PTcywa4BqTvryjl1INMXPaeilcQxMB+P6lq0gSNSowosCXSRLwIUgOK+Xp3S8U/I7lhXI8RegGfpLPvhDV5zjDf0HaGu+91u2fY39EZlugqr3IhNmxdxTXxhGAB8To+OYGMCxG1ocAWK0sznLIdHIZ3G7PX6IrFZI34Zymroy7HhiU3vvfLVmgn45Lf2n45CpslV4VA9l1ygTgRTtNhxnq6XS8f60ysF+pMr9VIyjEGoJN9DePEXElgpjgfoTFx8QozfW6d7nCxkHUnSUIlvj0nZw6WD3ZOwyMxuSvrB7erJy9UOCC9Fhk2mxU7Nuo6NoVoiBVYi9coBJHbsM9SMnOal0rydF9uFfL29by8o7nqUygll0eeHSF28L9aEnqmG9wsCfueXaIL6LSpC2CFcOdzsQtyDqXt1JYbtN7Io2upopX4nKSnYli1IEpDTW7RMnrTDVs21X1y6gqZfvzMjmypt9yYLr0z/PGcKSnMx2cNxTEQPaHIzanC9bGnANcdakNLPojLvAa/+OKz//hpC88S7ZmG4170+Z9+PvTHlmLNytKwE0eRHk5D0Fueb9X2iAqhY5GesBlHoSQkiat4X2+qOIqZeZyoqKKwvG4kpuybA6/xSspvelwtMK+H43ShLI+RXZN4GNomoj+zVIYdgVU7d4vV5kbYperRVWCmjs3DRMgRa9Dtjqu0++wuhCsfKL88Dift5bXbiUx+lb0AUcZGhGJxyipFK3SGqoCsjtavclZ6Fw1tHCoyp1jNHg9b2yH6yTqYR8CXk7qqatpyjJgcUl1OmO4ODQ7rtc7ywmeXwFRb0DUEZWX2TmbcUlbXwwz6XC7H0d5otFs9lVhatMMRvimXf0d28jvf05pJeVl5pZOvFfPeDwNp+MANfGHkcoAw8K0Je2eEfq1fLqP2LEGQ9aLEjXJyOEYPblcOI6TKWVH7ZtneGZMVVQP6n6uchy2gW2TmXPR9UZ/NwpQ1hwgsKY8lid53RsxoQs7E4+ikC89EvFx5uTFKKGfUMYFDYYCrNuJZP999SGZ/d2vNc5HmcDz7+7tQjt8MnXNbh1zr3YE+3N3tAReyQyQGaPc8Y+0OuDul+PHRGtT/1lRbp1BK6BURgr9ZYYNOKzSejaDLFdDoMLIo9jQW5HMx+oCWF0zEjcUU6cLKhNQd8KH4CI9L0oRVtSbxIzZdqomqObNiX213AhaaNiRfZzakGYexSgyJn7SwzTE1K+GnKn50LfmO/p5nQjwVB+1zzbhGOmQeVtGLYWfGm0gmfgisEfNMF78rRkpsjJTvbBYWYW6kAD68dkaPQi2CSQIpWaM0ia5WRMBTcTMX4er2p9DLKjduFqDbkwQF87dDUqfNHW69fGglivApVmCLbMyem5V9NCyfG+eqtuqQEg1xeW7Bq7w1uhCM7h+QTVIeTWergP05BlF7qWP81VGpD5Fv4qb0v9nfO6BSmVlDUhXwmajiIWYuzZPEGanVIgI2Dkn5nWBDpQTg0n9J8zk7p2WUAgB8rdvSwpMs/a3o7v5Ap15rd0rqXdL2pppvIJEvgo3AJnyT0XjKWrNmze1K6I6L9OO2Uu9eU8Kd5d35Ai6JNF7nwqh3qTXtYFAUG7xz64Qkoea/zwnxjFLuur8pP6QofaBHOgJkdtQD/ukXdKuMSBKEtJ6BgOTYx4DHiJQlaO9+MysfLDt9QSdNMl6N8JU0M1Q2scsTszptZFeIV/OEueTOxogYUTrTOvPNCCOuy9ZOW+wYngI+aSewBPH3ZfsU3szXEVcU+PoC5alndt5oerj9HB2CVq7ELKtoVQHwwKWozdMM4LJUGeZQH9T+Pr2m1VL6HmQGzCq9fRwieaDSSqcuUK2V1rRWJE5iZU+tyLiLn5yK5wzhTg8atJCXVbt0YU+c4D3ckogmwI5uRewqkkVBCBqfOtx3BPFwxAt4R6XS0eruHDrnMBWToGBpOEgSzUqNe49li7PIKIE1So+PZ+NpL3psLKVRtj172thY0TGiPJeouKsNM2p0LFYRvL9XQQto6cGp+nYqkBGS/s9Ixo5cSg9PejY4MrcR1BtzOfaxnZrnYS6LuYT9q1WkA6J0DbTyT82rHMhm8VqaDkIllRaKhQOzcKNLL0PVyZDfDNxMM6EBz1TxzWHU2ruBX0H13eRyQYtj0FdUj+gT1JuXrgScea5LR0gzNmHU5r5FQQwuPeryPynyS2I+harFpMki7tXDFNl7MaX95mea4H2n1K5oIi8tMqVLWSldsDLnhCBkRpUjX56AGYZDjL0DMaNA1SrvopVBq5w7/kg71yxo4TBZdJ5iQxih4pjGETME3socC0ffpeOaNKYC+GTjpMY1pszUoV1cVsZbVZYJjWKQX0GMX0ybYP9uNgidjXp5Hemp7CdS5j7JDpOlAllKylgpqf5Q6VuJFruKXC3VRV5VdnZDdnowqtSNYxiIj050X8Tfo0y+zCA5lkdFKUoJdxaOcs4OFqQZqFi9VUCYRF/UL6O/+ZkMu1VoBvwvFpqdOfxS0eZcpEVmK+rmGhAnor1hB0lcVHZUxyJnrm46zxxNQaJ4rbES90w7MOdphyboKKvkBtRjCE8JOzfyaaQ9NbIXiA/KXphPd4ztgtKakzF5GIqoTkzTzQj5WLixJxetqwx6adANKA9CHGvvsl6bhLlmu0BP5bhhWvXxEl2B5JIS60a7OeHT4nxyt806XUe80W5Y9XgJb6G2JXeYQ0RRAnnbjRHoiPQRlgW2XbtVSjU/N1NRG82rIQbTzkO/XKrgwxLsjDbcEsrQaaOngiKaoXOkuLu6oft8j5aXVc78W7hat0afWqED+/TM3kjrxvgWStqMZvkDTTActenQhc4Qx2eUrgG1J5/Sj6pdBY9T8tux0qLTSMJeGBW9XvXEBVAO36Nt0/Rcw6/o2dYoDhXnqiIKKtBDZ+PtX74nrT34MLFPRySMih/XzeNFhIkrs1ApKRZqiCR+uHuSer+d61yGgFZMiOd2+kHoqtkLSySNxqahjFllB7ZrHiUpJ/RfB32WwwDgHvzfFwA4ud9UeCMyiz5j+1LNpBd/ku7TWDzD2UQINY6S5yH3m2XJIlCBB9wRORFUzWsHuP+Rz3OHLJTfD7G4dSIdZpp2ij8N/Qft4ONHnwx++R8uui0WOS0D1TOM1BhxNOXXcxYbP4W3iLfQMrjmTemrZkSW7Z0QRxRl0HRFFf1LkJhGbXVSflMx1E3bPDJuxh1jTydOcM4NQjYyBxq4QxG8jKoNyQ10K3EIjCbeE9B7ApocbMIN5tSqCnKZJrZ5KPqD1CVs6g+oReFBMnSDowS2mCJ6e+Bi6PU2O1RFwVsXym20BOXQ6Tbn3a772M/egR6v+Xx0V1wlqFGfXgWlOUl3QB7cBM5YTejotXIS5WKn8VFrJAqQuDypexu+6Y3gGqLjMrs6qlgi2I9jFGCf2AhzrlQcpmeu2OoOGhDUs6Ru7lFjP2YXQ8THURyklJayp43MsR2a9Kxk6BV5hU85zBsTDuxmI6hUkXGxrXR5hIm0PEXXkJwDyyUtpDpNK0Oz7g4Qb2Vee4tLvu6/1/9NhmPCm62MaKfpMIUPpTOiaiTlbdEBSUJaSTYnC9kqzX19d0lzN43nfk9nPGhLzd07EXcd2lZA8jX8/n7H7Ufv6um5rzU9fv0k7MeNcJn+ZjGHMJByWJQMTxqvSMJffPVk6I63a/4+n++bzIDP53Qi5NsR1Cdx2zSiq4JuLm6TtEFAvISBLRbF5Y+K23Lb5AgNBiGh6dCdKnHPjx/0D/T1BHy+Zl041ekmOmWfbnsVerctorG6qnx9coCI3zEnhBpQr01buTXdSG82xmdUYVFRk0wCuYk9RLNxlwKn20AHzGd6WvUWFRMV2yz9YAyN7Xk637JwxFzN4I7HDwn9UCmOgYH7UAi9RQiha9It9EREN5wdGPG8PTNCkEa02v6eu4lYosuhQhPSQ9E7fK6RvK40guNmYtdMVzlFjl8EG3k+DVsXYfnEqhHJyrER8xuUhdvP1zUvmIBZ2gMnuB1rE1DIr2BVrcBClWhjLYFUFeJCwrYA+0ZQ4ob4F5TEkUMia6zsSdQaWWyEZ4iBIb70bBNNfxEfETSiO1x9N+QN6JTAWHwpLTH5fBrhp8QMuXUlmxifPtVu5/931GF3lgFeuohZsSLJdeOT+yTVGkvX8GXSZyTF7aEybfzUkf6HVfAAn/bTD7TGwhlxEMdmEpN+Mi09ZLwnGtIq8HZXz9uasOXGUpKuZDNIBInPuVXE2rCCiGYgqvkWWyo3d0g357EGGxMJuph2UjiVjc4RCXRe5pa1X19YsT0E9ISujcQYrS+XKACp9fQqA0pUsp4jxuUcni49FEidqVa8HLCRC3LTWF+XAH7U4F44546xqLEqEcNdUuFdxw7i6yhnO6A1EuF8azdoLiPKFEJpfbSRryLudyVEi2sdXuNAcZq2OnJyTXAJqCFewhDNyDzoPVNshA4lpL+jrCx2M6poB2b7rhRAoVP4EptSgCbyTQYtqYjE+30I3aYtF4lkLy4ZtSMpPseBeIyf4YOLoCazSViHYFwYH10/EtgPKpjyucP2I1nkBmWs+GH0trcCvSiVr3fR/82FWfwJo93sstTgVycqXbT2bkSI00SM+Jo7BXEGOi0kMTYmEMzIvUZiiQnR0ZXWSNneGBG4or3z1R/+QFA9DTmQSWJJ0+iBLcwCBbMzSQlrhjfvOkTLLkZ13u5NFxEABRH2CxJMyBJ3AnkUL4VCpd23d6mQCd3d+5re1et7rcuaS5qjO28FfK+pzl7pVXOZVmkN64jycWkJuES9v7VT1ng40h436/ZS0ByLvEUPI676Vg89U/agKxDAN12BftV1wOtvU44HpoY24cK/qySkV2tUeQ+RcID56NixfWlHSAfmgl6S6IoVXQYoti+mjblx4UziCzqkAYsRDufwKKgUD8j4Xil0SofBG5PWgkdIGt7GIwGPdaG7o7TiWc1J1UUJHmQ1hSGV2FaNynyc614nzh25RIgOp7m3m+BxficX7dRyvbZN6r0T/xms2pEzkuxKxyF2k8hC7JXS9vW1kz1CQrV8aI0UpCWDXGfOo8iHPXdtRS+d60jmlset2AEag/M4vDfUr/bMKSd1xEpOWtNLJIrM+IoyO25fNsewM22lTozdnLqaxIsdPDHCaXumbB5dYYLLK2BwsTXhZGCqW7TuV41s2JnZ2b55nqXlgoWNxDoXXVQlYLhYY2P2vJFeMi+vdQJOdJFZLupel7qOToPpJVhh6QLzMGaeFQDhzVwETQWOn7aXtaoFaWBwO2MmHYCY1L7mlYSubJK8auiiZxdfX0gSNlElTJabO/XKrrJvirIqpMtF6kpGMeZgSY4mcDrPIBYA1ufFOO7ZWGjs3TT2ao3Z0cYcS7Z1PJuGxA0li+ZcEk8Rq64cCIA/bhskpId2gLkIybV6ZY6eBUWMbl64gSHZ2WFmGpV1tAOcKhgrM3IRchwS2daLUltWkoaXIsxBM5Hr7Jttd/e52cpKsbG/S6M3TvLqSbs5+2afNEJ1EcpO3GTQHX5yl2sEXnIoUDNbq1cPQPWHOWFhlQZOM8Abj1P0agLFeIwQUr/u78eFPsUczLMQ0Jdc0tHGZpab/hkg/sqO21XZy0Q8wn6gt4tzVzmkwLUkONKKkT5UdgYAUkWK4Htjv6QqWbLm8EJg8XoTVrzRbIZeL4/y9SivcLyoiHFzv7FwIuYP3NWLxbjvE5gbMdZnxSZibBfs5DHtJx06zxPFa0BPFL/B1YyxDgBEMtws3OBx97EJ/QHvIJi7olYDSg+g39NSEOVJx1GnVN3VrxZJ3dZJutAaxzCh9x2EJKnKblifT5PiNkZywSnHcyvpx9hccqLJkDxnXKyjIIcySUdbLJnlYzR2cNsexqKqUko0CMPD6qqKd19KAzilYvSN3I7oLu715WlAl5LAGoIGklDe2uBgWkrMofAd/KIZ62oanYC4WA1n4KvuWsqAGs8L+hATpsBTlObx6JlQMuHT7OWi3a3yC6JhJ6L1EOyCDuI1whCK35wnxig/STWK+ZKolvSFQ/JNO10XVx4jRZWDZ0S9AQIhxA0FboduEnaG3IO1CeMmQxjXOpzmjGeQhcg/+lUBpC5NVoqGAtG8E5LTLunO9sWoEZ+Amkek0OMf8KjivUoVV1wDiuN7v/qpkxoQCLgRBn4/e44RBc9OGvF+u9nRClTgJhUs0wW/i0+7w1glJnFCpr3uCDGwQH+fTv9qnoxsRJG/6R/w1Ed3PerMF8ZpFIoL3ZGx39V56pWPIAiilgUKsmMbBY/EUPOPb/+cYKJdXEbpLwk0QdALr7dEHzIz4Ng01eIqURX86STaryXfA47igI6Wrhrci6IVIvUFXgyROitVdDsSm5OZeX5sbpH5yVzFfuex8y+vm/F1qHpid5Fm9E2LC+rYN9fLup60lgpWpSyPfE5oQs+P/b6+P/T0DXjr64PHV8NaT0/g/7yjwQeyUzSXIJi1/v7X8Gt/P4J85D26KsYC2Lq6qsowio2pkT03QklrpyqRsyQMuJ6DygVX55duyyLY0UuS9k3KPD6h75XrscBakGIQHYi2macgDxXx4VKJKm9G4KBw2RL36WWp8KGkYuIuta9HUeWCo+MgG4IhXZo5mcmkfYNkLvTn8PcbhxnI9pryU8hrpaADvRaBjk7qmDxFnihllpSlh4bdRwzpMNPsaaPqbUyuoRIxjwd5tqiMskWsHLmgRLXjM5xymLBJM5yfAMOtzdE3vMJpVQVz8xQFQ6UylWpztEBaMQIlYpsGsmM7aaOS1qReikcOxOTQqDzZqRv36LhJ5UtcSH8KWVW5aL1aNceSTYHFh1SXmFD6oEsolfK+s0F6La+LWNPlXCss5o2bJp3eU+oAA7opm5lzLCEPjo0de0Zuty1uVnqP01itbAE1B68v1TSkghGvFmMP1VCX9AwZuUrR1TUZgLTwgUWLBwDf6U1ZWRs49X5Wkx45IAPujmumz+nN0sBPapWh3SCTOA7M5bEZLXUaYzN9qUSWdVRF+El0TySPW8HNldSOcbHPLx6Mu8EFV5XkovL8MN2IT6q/JERIWSK4xSEHXhLgAWZDZaD4TGMigav3pdqo1LhElPxanr+QJ5EotfZO5Qr2zmKIsOtNK5+nJ6sAHUvCcRHdMhMpqorkEM3gY1GvqJKb1v48gq/LEZ0uozfQLXZql0SRbi1vIHV485S2WihILZLE8NM/1zA6kAxbmjAKm9ZuAvYYkqQEDBgJqKWGu/wWJnADkmLi+xSdhvCVLJWKpopdYh5+v0bfOjVDeZApPsW5kn0c64izJefYyOhEXEtAM8Tb9ZQqCuoVclDA1IActQ1CjwUjCz4n6jre9GO1PRvgb3wRYAnK2wSmREdlflxEKpEddEonclL10rgJoVS+t6PGyRyfq6w3xbjNlOIZm4o4uGuEkT4ZyBKdZYwxF0Ug+/SutbMqz1Z1RtaS7wg7sapjSAqV4bFABd+Sn1AcN8t6arSlB1trJUxUi0mvoqf2REVIBpqblwc5eLe9wty3gjo+pFbAenI2Zs4vWlGOhFNBUotXdEJaMBtXVIyye68pRVVcMAL5nfgy9GgKHRjri21oxv9iNNNZ7O/+ioKkGPnpFILDy3mjvA2+4xm4xJA2Bw9gOvTo4X8+HOTT6AT0IUC3kvBiI3MlBETNuhbC7RCylatf75hL81B3N0Pm5by1NIbQ3IMpVQl1N2SUarAPoG5FAjacxStzoVavLTSyYdgnRq/YLB9GGpoRmgCj4Q7LqiHn9T4Xco9KXCBDc+Y+7LGR/De0b77edExE11d2dgIhEzA2hKN29hofEH+YiKIH1Giy8bTGX6Wi1swoYtuKcbZMTlk7C43Zc/RsXM4boXPXsCSAXBUgDT81aklzLY9wdG86XsSITNiJI6n5opvFNKcJErc7Xbfnro3dsF6/2qOfED1j1fat1IlunmbxU57GMrsN1TiR0K3kiH2WxSOM3Rwq/dB3dB3Mb6jo4FjFUFQNkUBG4dxdYtGknNHER1Fre2rEfLpO55Hh4N4S9IFwGVX77EzVrI1YoSJn/znWME4IVnTPOMCobKsH+nuh5heWzNwqHAhLi0ZhHZGEEfCmxt61HSnRR104Ml1hlLmzy24Cwjqyj/1LbsO0ATHVQn9q16X6mzBt5eRhay9R3PylcVUzjsuyBVBtFq+IVaAF/fKWlGvqiFvHUk6QpscVL+cW0YnJedpa7wFuMmIxyCdWjVJIssak6KL3dIAvEbSvzKlwu37HtQup2dJG8uMf/o7H4n3V7wmy0LfJUos2or6lg+1dsN+rMGiM22lwFWpVIQMaETZpAzICDEeafHltztLYWkU1wL23xNGgUCKcRHzOgCtW7YtiR+urqq3MX5r5iPa24n2so97JAB3vKgMg1WBSRVq41hXu+WpuIhQUQiA1jSQxpI2tIX6ShF5kUcSqaMiB++31ykS8qxqZ3JRUYYNUUXmyv/hy6M9Dj4b/aejBV1+iqyYp5UP//uCzrz4Zcr9y4zo4WEiimm/3wmymCC7nEAjNrloZL/eXXSfxKPFI5swKQw2pyhTqpD2UnMpm300GwsT9uJbFhGTULayiqDrzNeNiy45W+GvR3kAPCyGxeTgmfo9rXtpdpjTztApDCFNBM+prddWhM3gOvB56OtRA9aLiVoqqDK6K6YlI6poVGXe89DjRyJuUhr5iU+oBdBdehhLBnknAIcbtornimDcyOeWdlE7/I+0N0mR7HJHhyrCTZUNLM/9DlRjcuUJR/9ASgqDXTsENiFOTPssWE9KqLTEKpRLohZLfYnZxomo601lCo5lXxBWo1gK7DwyLoIiVc3NlTOxOKNjiyn8rF7pP/IbXjEGELFc2y/hunDCU5CKhT6Ck9rBXamfcSD2VorcMVvZuGuUr4pD1m3wr3Oh+MdzoG+iwZZkqSrO5Q48jMK8ScqfGpTe3EZ+jCxC1nwtp/+33v9nr80Gldmmh2dzOE0vlySqL+Hve9PX5RJ2XfDa0Ig282YvgGG6Q1Fin41e1KsfYscQqDMioSgt6mJKyXfXLBVZaY/O6MRI0xvIqRFsKV5FiKe3ydFVhIBk3KhwYywES8HBKLBdAaHwVc3PrrjD7CvTAPO5JVItFG7mgw8ayTs9q59RWFYwANaPzzcc/7NVU59zOmo6Rglk5g1tlPAxrBClVHLDmcNMAMvN6u33CU+Xt7eutkvRzxxKfSzOfakzEgNFI8iZjRuGG00FD1vSqhAp/kyFGa08uEiLhOg5RLM9Oyti+1HrdmiHo+0eqOKqKKq+satNNaG5uUYfHiQu8NUIZlMhGuDYrc6LEGCelOlquwM9hxqZpExuz1+6TBO5INBuBNESw9LG+z+fCZRHG4QYw0NZEIzTh3uvtUu05EDAYsFLeGCmbk1yzFQKioPpJSx02FG+DOt5JYKMk6XOrVeIhxuI+Is4Wjo3TvUYGqWoOsfOQYVKWbgiIg5w7BVk70BaJ6ZUYi3acdFQ9iuw77knpJ3ZQNEhSX4aNiaR9uqq4qtusSRafoHG5bEbj6J6FMFEMcq+imIYMTFgHEX/TrWKOhlF2gvvHSF9cKRfnuULsI9G4FkCpJZsEHvv8XCpmhw4nQ0jSHfeUljbRSKaPTiinmWr8wF9heCQ9uPMQnri5ZwICFYCX5yIyeRVJptIVJB14XvP9WpMcTWnrShjAmyP2bCEkSenTSFbgMGV0XLkZ7fjAJc5a+Krb6cQHZwbTaOuxwiz+eejjt7/65OFjTaShpMQ3Vk9oKlJliwPpOLBGQqB06V4gLVBUqS9z6VTaH7pleFQV7WRR2g3I8HY0WmiAuVsFlNSqeRJixOegtBbtTieF1KYhqQzVXrLg+npgz+7uE3s2ZyXOSbqsxg4gfHW3KbunL9AzOPRJa0igY9ly2A9zlCYD4g6AaPvR2B5rbCGXxekoG4JCJByoVDPKMbnXzuUas6Ng9bOjNrfqRZ7DCVchPTpp5HB9Y3nGnrySa+i94lkRvknTfxs8Dwb5KfrwjvvBqiZJVSKw4LpfSB3SAr28hrr/TV+AHS4tXqNAX4/zaz//qkxRreY9BSWYGrkG2V+BJvyKthETeJUjBco8Icw9qehA/LwOybJo72exn1kjIeUte9ZJW4dlre0t7DF3yraJJZs7AbeUwTaLScL13hMIDjIVJW0LlPjrwT9q0q3xzjokqmk592ZTVPb54KOHfxjiMiZNYK66r3BHadiLeRz2zZUxuWaUt91RosWgDICLGBoRlR8gzfzapocqlbRKbJ6G/Z8rxjVbt305+GB46MsPaVU9GgJ4dCzqvk+pPdzMTGkNHEUCGxyPgNRnK7EHLX5zgt767cpaQhsJLjVCswQlUNAyNi/909ykNbS6gFp3MyGF0dA1NerktH71xSeDw2jLJxP554fDn7pqzvgiKqXTnLMrtPZS80+6ILlWRW87QU1sck4NqMEvHuruAj3RPx/68o9Dbw0OD3/58OOvhj29xhPSVzarfCFQPpdk6VSGTC1pJqJiUUJBeM/OvVoyi1RLVDVpnahLrbvPr3y9rrtU2fPaQAeESp/WzBMGL3RYkepmosiJjUR4z1ob8ubcmBcg7/sdHcXYmNYMGuWRM28KcI5xY2NRcSSeGJKOIy0lp9vZ9GBfX2DQ5+vxeBzx9K0MYfEBh8O/TbjyJxpQXPQSiJiNUU6oCdM0hvY2/SrrBofozgJhide7ffQIT+TGO3QN6J8WKF2VwBXJVlDXB/par38Xb+ScMN0NUdQRkUe3spKL0BKSstxXzCzGCSAg/qMn0PqY93ho0GzFlaBiahiDvu7vbr34J3in+LHiIeDYVBw6KvTKisRJvB7od25RHfZGd7WBPhKVvT3K9atsLcQMcxXEnHLeIy4mPa5yo7373i81NG4MXXdmuyprXjAM/8/WiZc6xQyqdXHc/pgKkGVrlyws/SKhfxcFgEMwCxhJjNI0JytFvPbNbzJOMxpnj9kjgMxwyNmdmcZh2rUUc2CV2O2SxUZQSvq5oEDdMnmESIzXe/ru9b7ZN3Cv9w2Pc1tkuC4SnK3T3LwSUWDZlBlfdx9BF+pcu36VPhsXB2auqFvpC5TCJplKZLU8iha3W1e0ra6tFDYFt9FFOE0r5Rm5FKcqzjTmkB9pnta017v99wJvBvru9XuHKKBCF0ghOYDrZjFr5lbt01NjvGTObZBw083ziLk0jcKp03t0hbyxEb5pGcxGwVzJGFwItH0kmFa4ZMcP6AqNTgKNpLfnXqBlJAxmdIEyzKeuEoSY6Lyba9MQVpwXjiLh5hxqyJi5OPF/Y/MU5ezGIvXLKfNkv8scnYTLJ0j8PKv0h0TJOFwwlifss5Kwc9hxT+a4LsEqen4uTygXeG0EbqdRhKl3XhhKlSM9C5ln+0aUy6pfHNAqwIvXxHPTXZocN5Q+j5wLO/VSpjDV1jIRrPn6/bK83oepteUwd3BceunXF6T+Gxc70DIio1KvlsCZIlZ74tSYvrK36aSetGSxQD/xwFJWF9fiyDRkc7aZ2yddRs6MES3aoZjcI5D1daRxV9bfEMUHcyEKwY33Ncm0lTYtXtcCK4T8/p9+oPkH+tE/9QOt2+dzOfTluQwAMfD8XtYQ8FIBzByNSWwpf4limcRg2QLaWWzBjibtZJX/ML8Fq43qYO5COKkdPHZkbJwYpSOrut9SZu5DkjK/DvyqrdKGYgn7+8/GZ3DYdPphFn/nip7acGLXQUwsLD93A0MhUUEObeCyXp1tlXS41QUdPGzk4Re4LyZraNZ2lTgy8p9286+KLIhhqFVDMf15NKdUQMn1oDoRCkk7tQXrVkBJCDqkiKCLOqjDoX43fRV5JYFAs2ioB1D4HVMew4fO0s5jyfaRemv9AS6Ui+b1iZEsCTZVJnSu7O3Rd9fKpEiLOk5EKHo+PRdVp64QRQwRw+qu2o0PW2kCK+Dz+bo0uUcntgKSO8yYC2tGaUz5/CTMir0TGDybcXnsoq/axXEjcgDVjttHsTUBZTLsyAqGrwrRZNxEXEL5XAYt8ZdgsllXWgUkIS1OMJTXTYKncTqPLlVDnfpBcs4lpgcxDJ7Cd21lJpsgwdqdktFLEhuMirUk65udxBrsOxl+TE2I+fYQFHJAE3vESaSuJ2CbC0e8dCZ1c1UQfyHvoEYnjDPaYqfyxgS4leFpHPJityaS09fTPD8jICjYTKqPSmQA3sZJK6rWnXQItkZqKC5wmLbjReNoiiR5zhq5tGPn9si4KuSMxgTJuBGncxqHod8orBnhK6m40di7wVNgi7y44CSCEQQVXs06iVUxpbqpzGFMu7GUpJU3I0nkwXL3amUu4QV6QX5j9497B2k5Bz/2e1GyC+RUqqMbpVQ5BjLLTdEioTy2sUOweQH1wqSerjKSeaIekOfc+5oZSRFD+voCqlCs8k3Gf+9+QHr20Qt0qUlxThocaakgHb66WVCaLSkRRF6kEvXLEj5ms2Z+A3Us0PUvQao4OgoSbi6sm5ELYTJGfK7DNtpK2hK8TMWV0ipP8FQ6adV2fPc5roiYlCZN0hzjT3XaGona+Yy1d4MuVWunBB5J71YSPLeBcB7nS+afLSYhj1z3a25JiZZqdRz+v1SALnaSt0sXRjxj1RYgZwkXERDIrqNg/vq4vJGOEqcj1ySTE9W9ldHJ+6p+jpiaqgmQUIWHHI0E+HJ0EsAuVzIua8blqYh26e0ir7FvLhrBtPd71hoZI8BfwijBG4MRYYzgrbXhvfmV6+JCWN1nHa+wifXwMLsWDViYmaiofgmE581g/4m4OGCCYPM2RJTf5zKSNinlu+/sfweqraIzcVg3mZj3HHvYl0Rc430osbU5BhYpE+J0Zk8/d4liYuum5GhAvec8GYk9h7gNLaHsqfMIrd/Rn1tzV3Rvjorelouit6adsM1W1EO/DJAXXQ6QeCrpTVgyv1Mi7AVM6MHgHx4M9D+PCWW9tY5lpVT3OOZMz+V+8XUZQuf5l7fKvKJKiCCCO0q4qgKibj15LrJqQGBNoLDZ/CXdaUFYJFAOn1vyWNkCyoGQYhPMEPR1K57Wa4v12qluIqHRgcj/Jc//novxnPqZt2tm2usH5tS2HS6ZkX1z/lCKsWC/ucT3c55HAMHaKUlN3mbpVXaDmRcXxhHIMSDV+bv8ZugcbOIwip6QuQ1rPmNMBI1gDbGsJ5yQKyEC5TDpVKpyJ9fsVC/nUmj0LixYZNyuHDSNcsfWfkh6uXRakkwGpcuYuHQ5Us6RiMNOvrYz3Aw69DgH8yto5Zg85g9bW/bcNSKYvCZ7vbFwY87MkISzE1HdSmSRBpg8VkU92SeM9UKp5GYxDVVyROo0S/g6OyvVNXnudsiQkjAkaqfN7DFjVx0HJPhcC/STAhFTK/e7Xw0PDn/15IPBR0Of/b4ZsYGiO1JTT7ZVXe0j5cMHrnsdtqo7ZvTm6wvS4hqLY7TkzfbTcC7ZsdFX57N9il0a4aNGeQMmO87ecQrouVuBdKpFDgXKunwIjMd7wnytXFU9n5sKdMhfny0t0un939WFiAZbq2dkrY6miATDE1+Uazyo31kjxCynqzo3AS7aOyH9fuBTjRQpPDE4Q6yZo76zTmW/wIBmrR6aSyPm5JxxhZ6vknyuKUqsHNSvd1S0z8K1cbUubasRgIw2TNgguRJUs3Vljq0+i271+eANIyXk5sxIPjXSmzr+l11xe1Og0wFCt3QkGAd6X9P9va8hFgnMprbZCM4YE0l0u+dT/E3Gd6/fh7K70mOJ36I1u2KgtBAqBXEnp4n9RnDEqKS9i+Y3nzrRBTqXnJ7y/1pKCyh8KJ5ZqXWVrRB6cip+0xmQ+5r1bpPS3EOip1T0dbTTGAF24zN9JYtSSsIlNO3vNAnzM9PnhKpbLCkCvhADWYjY+7MEvghUOayAkwH73mhmmVWLKGFDiClyRuTsYQh8Zf8bHOXuGvdR2/VtbgmLUcApo4RCjAYC3SEyLxe9U6+MI4p/f9YcIy2LWH51wpiJob30zoZV2SZ0C54BcoPyWUvTxTycZo0FenNHK5XMcfpPKxiA/anikKJzFNuSKqvG0UizqXkrOOCXp7wI4esLazSC9MjVE8IH6vdW0CBfepEDMwQrmxHNhhU8VCCyT4ukChOcRVb/Opu8zy7MS0QcNo5zjZMV+huKxUXx1XlWD5CfFd1BQZLYPO1t6MJeP5RUVBF+6BcUs07XiTc3lhdNLi5pnMU4o9DLs/z3eu7gWT0dhhdxjUHO3bn1Jqhq2XOjem7frKISavHCPBppDSlSpWHh4aWr7/dL2rt6IjH/7m6f4C3O52te/Q5O8kB3++U9ku7Il2/Wq1cv8kZKpUfveAUa2WNLHNeK+EOrcGTET4xIVWLKVLqf61d2ugU5xhP04NO1bzI9/N9mBVuunc7GBdSVRtuop3k7lEaSZ2LdPOskmehZTjKPec/N0T0zMqNyFybXiAQgDdrRHvYVoYXNCEGWyh6wvbVi5oryMJDmzDLHWBEeWs0K/IPHqiuAqFrXfY5CEip6Iy0lQfEtWLZUi5D+jCquwb5BlBBxhbd1PH2iKnC2Xt2CP2gya4Vi7FClgzmPhBkkiaSrKOgXDEvOEOckcQ5+pGBldhwefYXin1z/X03CjdqVvgs0PryYcEpwy5ybRke5SIpzlKpIdQ7XuCBXJx1Hs5qCkny+zOA+jRNdARckl0dDt7NqkmMFK0jpbOnmIbshBiZa26Zv6GhE+mRIc25VQruyZoSS6OKh3pVhw9P4IoxIC+echRE3IplmizX6m1MF/xJ0ktSiB2Yyac6dNgEXDfJfiBz/xXJbWyhIlyzWq6r0J+yLhxlxzKMqajJuxlfApQlNM0NpC5qVL42rGc3PQTxw12IJvkUPV7EB2MUVGIg5Qpgd5WkuvugxT8Bt0NM94ME2CwkrX3CfYGbWUbU1fSSilAAkF2U7Ee0b+TGkrKysGxPLRvwMNgN+I3IQEiUkwlwcW4tVJwzK2B4hTNzI7utuWJ2xDKM8cvH4Oc7tnI5JYo5fLe+CJfVqHWadckLi0xBPUi7TuQSsPpyzR45pwEZm49WZfrcmLCjQG+BkBxUcJM5yxYaZvfuJQ0kNEwJtzSLeEhXUjfBDpY/TM+rVWbAS0mffffz55w+HOzMBrKrC2tbTp/VKDI5oD3dWw3T4sZtbLeq9mP8hEc7DBGA9EkHuUvE7Epmmug60vESTaYtXs3eApUAcIf0wq7ZLhR84o2CHr8oOh8NMxhIbsa8cOfGfDz8dfPSf9O8fewd8bz34cmhweEhvV+8f3B8c6g384YE3YCpyh7tYZew6IuirJw8f0BI++tOTHz8YePDJJ5903295QsBHahKdY7bQaT33UGXNSE7eaWMI/Lgv0Nc30PtJf8sjeno01xuBJ8DNLPLTK2fpW7HaSB6+Y1SImitjxCMVPUTGzbOQp9zkWCN0o/3rk/eGPnv45y9JlfnFO1qPr7uz4LzdZhSbCojnMq5i05C8It52JksO15KsFq6dzBrGUbvI9ZDM+ExjcU+iDt1i0VYhT3o7uKWTQgKNDaWOVFFmLuUeaa9Pz2JDdyyp6tu3m9/yXPA1rW3Lt8cI/JeHw3xD3KRLezZe1VBTPapi/LjZYn7D7aco0MJKuy96x1GIigimUgXlz4mRSxwW8j9iUXVENas2axwuvBTkCAKjrSLKYKShHDZSEpdhiXSUlcY1qux9sArvylzJ9XgTrmlv70wg5/ZXvV53bExKW6OeHU0VLZmSvLSZIN3xbB5FqZ6Np/A3ygaoHoNzYSNy0aQE5RtiaaUC3FrLaEsrAR52e8nqF0XJjWiSZinONDFpIdyPVdhW1xlTEGMfnho8eL3w9H4yODz41p+1vr7uZtOZmGrq6p7ZD//86MMvHj5yHaIyRq6ccAVhJ4Mg7XNzQpUTS5HiNuX4+LINAoxbmWZkOksiwed+eFfNNeRE9/oc0z1WvVhDGg4hjXjebaRKhGhu1Qyg75gnx1TmfGgl9l5dJAVaRBIHfnjaS4iIYJGkDg4OvDBxyKPNJXVimUo4dMKVQ7ABgMt0JI8kePYOAeKGzNrbyHdQPu4ep5uEE7yQIP2NVENYOkve1KbEqgbOTBe7zFnSAmQrO+TuWcctIz0omLK8L9f4Dd6uOt2eIAIMyeE7znwgGT7+YQt7h9i/36O5kpC0KVcKqhk1c8y8zF/sdC0T6kTeeGOkFL/ajNOZNHNB4+aAfoG3+vIc7WDPw99aZgiNPJsYc2fu0paSIq78cFhcGzV1JCGa5p6j4G3x4MoBLqdDJ1vXvEJAk/hj+bYjIfA89q94P2cmKCjvcH1h9U4a3OMvh78cfDj85MNHgw979bsVW7bmitNd1Th2yMDx/8WESOQjdPTNpfrVokdO0C55OxN4mXhT1XJZuebKauXDQPWHBe0We3ebwryMi2OE4vJIJURAqTBpt3gNseytWiN/LjEEnXH9KY3bYJad8tF3cX3V2VYMEXzyJGiBQx9LdmnWjVJAwFt2H9ryZg32e9ROLK7YCDKosBE+EdXpX3t+otnJ7ABhI3R0+51eNusrEhonAwOjeL7Uue+VOgGP1BGWj4ImHn5Pmg3pN8L1aXm+lQxxRYRqu+RZplcXFH7NK/S4IiNXdOLCB9CQiNRZUBAxAihxVa0Ww1Szw1cTR/LUOwuNH2kfAGRgPiIDgHqBrnTBpnFKwiW5YkvzNmIZbFmNSSq09xHAmzwN0HV41zpYJORaJ/XLLQD/LDP+okVwsl5c6LZI7zptzB4akarUrXEZmerskT21b1YcVYPU3gwtFOzQqRV4/aVuxG7eXL6Bp51OUzzviPuQwgmZHacDO1jIZx5vGh8RN5EVA6Ujiwj4+Yl69VxAy7eIgxerh4qxQreSY6wdJ1e2xKQhVOJpXsb+O8UKeQqutwjRo1yfAxHw4S33QPbUy/vIeiI5xHZ7c+fKtdSXyvXLsIMQ1fUwTuVW7dAkMpnyG69Dbm0u9dOfb3gSBZu5BMM/+8RlseKmJuaULEmBGmtukW5sTy7eXJLH1yszEn/NJZyOmY5GOkre5IyhNnJvs+rxVhmFiDm56YRucCa7QvYbQeLnxtUsCZdmjyXWeolR0ZYCtiJ8d1pEXPOayDx4MHDiuSNxL8xD5AIgc4zZi+LHzGSkZ447SFUbT7rT8QXYN9WJvElWKGpcndWt2jxHYxxzIg5aJG7VpJezLKARWaQxwEnuAa1ebw18kIKjPeTcpOaaMUFMWTGLiKrcy4F/xJuQHQoWpaE5GF8qNC4HC2kqozvKFXyWtHcixiION82XdCQzXqCFQokxPhyvzh59miRhfn2hWsizO5g+/f/svXl3U1e2L/o/n2KHGkFSuVFjy20cXkKSSr1KUjmhzr1Vh+IyZEluClnykUTjwrxhA+5bsME2NhgDpsemx7bcjFHnm6Ss7q86H+HN35xrd7IMgpNT773x7hgJ1t579Wuu2a3ZML5QLtuMNXCPI2bu97ODb6BSYuoLo3mOskCb+P5DeXVVP5TsBiDJwNIrGIHk/WIgqzH99JUpTsFNlISjzKy9yl0YQtV5FTZJLpgzg4OZa6vu3c1hxKe9KlnQenGH8mwtn1rNzV1H+LuFO7ub16Vaum8k82oeDDZVkz/ppWmjmops3rudvfY4vdqfgaksV7v9QHLYoBohOeKdDP1LZmUE9y88NlFxiMsr4TNk2sKaj5Z0GOdY/76wkbn9THYIrCff0qp0UmJTsLEKS4THI5IGRyBcTO4luJHdKloCIXAFFc1+n7v84tf3oiOyNq/A3zrOY7ub6jpYR6EmD2MZ+d5iMDjnCzuJea4uBSdhak6Ujc61SjMlNynpy4OiZmeeDUXlRpQVFxekZfF/lQS6OL1yWUHLK/cVVcIIsg2HWAZxuGxlGsGhvoeyM/OEZrSyKjrCX4WbEU1bCUN8i427aqtZBmSeFIdv6ymJWD1c0yTRpVyuK9PW6e30ypZ2iLZ7bIONefTQ1mICSSx/bvUSbTdJUgYfiUaohfztG1Id3BxkvjvTfvhDZAdfe/1u5FcafF3lcUv2vBr6sY0fu6llEMKZWzIM4Fxrr49n3btb4+BRFjjG+N37MhBxNVHGG69vZrfHM09H87cv4N52dSSz2pvvuZV7dkfGS+cDu6eIhWDmjRUEbOLP4lNc2hUt+1Wr/MEcHU4ltGchEx5EqWE9AIjmFdcXi2mVFYtxMc5dNjYBZ3PLfabOmY1sE7SDLePWmesaVyFULPHpZAQSpc60isVAfzDu5XiGUAXPvwLDwe2ZQVZF8uHBQxG3c1OkoNxrJRSpsKsX7VNSad9VXD4JuCNWAkWzkUPxOr4sgVOI6ohQY10QsF4qnYgyarIsj/YNka6jmhwoSVTOhxbyPNyVr1wUb5gXwB+7a8hWicC9RnQEthidXcxtD7kJV2QfrhsIojQtmpVDLWCUM8Nb6edDZnAeQXjgIoXhshA0KapMKfZygZpiAw0GECCCcLGPjPxv0DoMviXRBg2qiDmKKUa2wtUUs4rYKwmjllsirvvqxxJrf2W15q3zmUaMYpXJMpsKEeLzpBfHcatsUbMIqwP7iennlpSwE6sC0VIUWlLOigNoUHAgeaAYGkq4mJljDc/GfTUANtSzDcPiPU6zYEv6npRpEVqLaHGXiptnvsNF0fd/dATao+5ILBhItseiCXcBr2zRFfEK7K5NEQuqDpAyI1VJ5COhE78+EW1vbUtWngk3d1puWdjD0OsxfQyrOOnayisEtb645bPGe9eTDRMfsSqmHwiNKbwnLo1vXXbDnvjSM0k0o7Sn44uat4YXheRdYjM/SM2nNGJIw/hKMcDp+Zv5nh7EdCMmdnwRCFK0VR+OWC3hqQygsaHBu2P0JrPEKYBYzwS7Ly5mUWiuv8zMLKsrzZvw6VDuhyw4AqUJME5CgwvbB7H8wyVKiiBKMKwdnxpcNg9ETxTfS5wozu/GVdrg3Oo9BK0g8fP6JevBsEW6gjWVMjbEZau0xng9MzG5uz2PcSyK/lLoCgcYlawxpdlcXVLnSnwOrLEtjPhKtiPHCbYtdEmtwdoIYlHKBFggMLEc8RywkqQW5MTpcZiokeyC6Z1BI5G2gEPmDLcqEbkIZOwLrIn0Jk2avJn0JbtDmFMnX7JN94xcprIPhS1aNsH5g0v7+dq2xZufY8tegqTDx9M6Yd0FRTnKKNf/3mn6V/PWN3hgRujxN/jrNcE2Ylidfj5hkM2Px7pVmjgWYlQ911VaQ8G3dGZNdMybl599kRl8lLtY6MjtFUfu6nr4ZJlCtORSVxa2pUWktsKP0RuNgkalo8vpN9lX9wVrQdFDi76ylXk5LznzFFcjPqWSVonmBku0zOY0LBgXNgr5daSavsRBVBfH9y0kBF2CKaJLTtKpCuVWV5FYl0ckOufcs4u7m7Oq+YUF+ABfv2blBPRWOTJtfr4/vXYB2aNSw6oEohJKiWtPdzcuw1DvDnIfp+EBKq67HMkV9HxjAlw/J63VvvzN91rmylMwx3MPbK6HyXAi2R5tDbaY5vNbSIz8eDbfs0hyaO7ty9JdWouYRfGVlfiJAXtsTKnt8tVYQ69AbefjsGdGXlGuwLk1l5bTW1fhziv2M6y0VaP/3fc/GpqqtfHs9l1Y4GbGkVrLnVm9kh68iGSjK8hUZKqL3iC5jyDtXM9MbuoGoYL89Fz2eUrMoEpjyK4DrDUbXCtENgZEJjbaVityg0gCX1sIKQKzzG0R30hfCUzzvVP5udvyEuE5+16i/MB8uv8JeNlLw1CEP3/OWsUrmRvbtPWcy/pZZu6NuPbgkYEOuGRxPH9lkSSZ/AB7AU5fx3zX4MNnWEfit+5/xH570xKEQKrL/TU445Ex3NiQYEiklXGVCkqh9lCZq9uM00FihEPGWYWeS3kD6gFBYIuujN0U2nHrgGOPSPSh+MunolpkrvbtboxY9TXMMjL00QpkXqUweGcBinLpeE5SE3FcCSvCA6a1oGinv0acWAy8yA0QQSX6n52fh4MNo+0SbuOeGu4+ohDa3JApgKMTrYU9jJmKqYs8pLbUnAYTQnw+Z6JPv+jNzLyRMUHaXrkuI0svD3AKv0FYRFvuVeA4vbohwTeVNx1HCRniXMZX06O3kK5m4QUMt8b0UFfZ+RfZhU1CbNne19nJV+k1TkNzbSC9vKxcsNHMW8Q+yBDz0zsDn/dlhG7KPJ/MTr7U3fY4WGvm9r380wExqIa/+WWCu2fqcs+M7jWznB7vNyzs3ZjgwiKo+N2H+u0evF+A/oaXoW98sQQPZ4QhBU5WCTae3k1fTCG3tG7sJh2KYRr6hA13VZ3rP2by1yfBX0mg7e25zOoYRq/Hg9OL1vhcCL3BRuYkqkkYOL8JdaJDoFXKP70gscA4KsnT7OI8AqYR0n8wy67rj9P3Vsz1RbalqYuSGwppn25c2F0jzuQVhrD2kIrqS8xJlyAO0G7Q440daS9za1Mi7JrtCVIivJedn0X0y8Ed9DuEfPYqDZSBsIQu7W6PGeOjxcmnLJmIwNQObOR7LmYv3oWakk1oQXx5jyFH9D3LTj5S9+NUDoqJnaXszi1cCvU9IZaKk1Aty22ekZhoHmasE/BqRKiE+0/Q9eYwzKA5MqwaJZL0jI7/xwyyLM5MSEQ+NDewSluJAMPpZ3dzEy/0Nbqzws6yHD8D0RR7X/MYESsB8YcfLEC/CVv/B/oyILzmzBoSZ41inIg/uqmnWMIq3UBa2szTURkhfj+fNFYQmYEJWnMkNhHc976RbE+iKdCPz0xfevN57tlI+s5jAGDqFaQvKwBkeq7K8ZF0Xyj0/GXm1bx5utKrKTDWBMpTvXJI5Qznxsf1QHMMZmjgIdwV8o8uy3Lmxl8Ycyk5N5DcoyNm6dK6NUOQLaSqOMULKSGuW6553Zk7PUh4Pr2OlNwXH0g8KSHSuCcnaW7pjQobsXQzPXIl86YPgeHSL667Eah6YRBP+d5lt6hf9AAPRJh2ek3Gfj+9iyajsEYKNBj3y8uaROwzuCLduC2383Z36xa8SDioem54lTjSwqsoThAqjnnIMsQt5W4/hmBye5ymSSw6eDPGXLmlURua4vwUVsohxJXvlwh7fHTechBFL+wVwNRLvhKhhbj3GesnPlIh/+ELfOtr5wKctVVCXpiwiac/HLfWX+aWlkoKoKEGoNLB8zCKOEYa3WaHbkNh8/yCkt2YqwJHPXjX9FG0MppezVaXB85RSy+xJRIQAvycONg6bMrnrshVBwg38btXdzKL8IrLvHmANHWv+xAH/c0QQj7qbo6iO9S8PjfHOPX5NVkxUT9qMIY3gmhmnl0Gl1pWJflWe9Tt1cakpbXb+bmHEikA8XGGehhOnqm7vJ4hmQiw2g4RjJF87w6VT9+fRpaS8Su0+Bi8ig7O2yHBVhCZ941AkZHDBsbd1exSyAyXcGSlGQdd0lS2Bp4qQWS6bw23Q3uARuVvNhbHwoG8HgXr3/8EmqGFO4h2vTIIgnL5AXIKba3g+CiGdVx6y62uIaHA45Hc67dUMX/jCggVMbsLdzK3LmPiwzfhUMSf1C5Qg2sXwJjd6SVeNjPSn727md24t7t53RYMVA6d6It0pkHPpzQqzEOGsPDGjFsPucANk+hPJx49cxSsgl3Ge4YCmhMJogwLwoZjZBOjQPuvb9GAlA8dIhn4S9oASYIngpXSHj15gjiTfDhoJ6xQT3uADL5VknKLs3jwoRXPZ90TRYIS3xrIpmZRf61H5Y2bJnEDLv+0QhN3s4s72UeL4oVFpFmy0W2tICfpiyESKRCwjImhKsLJcv/2Fvl/X8wJlVMp8G5fJvlVSqXn57kUcZAkyAj/hJDZq1csfU1LET1sPuHt3J0L+etzEtcAWW1vTAoLLin8MgsbJCTh38E3yhJ2eUadVcHnodYTv7ZqN5U2IbdFEtWG6BSYQHPI7vlXdD5JLuSbeJUrkOh1bmfdmjGwJJn4itBHPpzEZfL5BNJcusyW2BwDA2qL+WGEAem5khm9YBjnP80NbRAMc0T+SYIzYlGof3qpwjeV/e0tgRBOWiXyEEiQBPFDRJbEF4hxRkypUUcSFqOoCjNSQ///7S2u+obnfx5arvO4JcNxnf291+cpkweC2+zisnTEyQuukSRNIiPufBC9lw7oyE5utVdSLCMMHU8wu7G6m7qDN6/W0896iaTzPRogShnZXHiSez2hVfk/pdlU+z+FGcDcCnz6rvbnpzZgFlLD32oJvxJZF+9IREFZuZGfJXbnUnp6Bb65Ysm8m3rjplP48USSxKu3K7jS5BsrkLuaOiVaMcCwjutiXzb1KJO6m7/Kwc8kUrLgdjasvTOen0mlt65KGnO2DWKVhtLhMfkqWfclgcI4ZJsMBCAhUT5Y4OdObl3NTW5BHuEzYgvxAFx4L0XCXLpvRHKxkwwDynCPMJRpeR5o7kokTgQD0a5Y1H4ZwKYZcqJqOAKEUnVYIi2MCnJSdu4SY8F6gfGfi6PDxvHjBFqmvwb4LYMpe5jimNPgncRQviSHvQeaR4nDwo/KXXJuZz49ek1fC3s8aIn7LAForRtOy/Htj+7vf3R//ccf3TkSMFZH3XIT7BbkrVR5rGKEnZdOsqHr09lCzVvTUK/QDO5I5lYFzYASScx9tt0UMHITTkBebDq30oMe+FngC2tvyUugm0hLXHVhoQ0dTZ4A48ZSevAW8tRObX/AvYeC4Bcz0BQIHBOOym73ZlPDgrbTg8Th3mPMJfkAdRjX11dFC+edGx0ipLe7dl0FhXJbk03REiH2AyM+07O+TJJk42hLp7fnQLlePtCqPW7T5zw/MIqYUURUeDjG4qg92LqSWbqT27kMjJRZ3gQ25GG6Ef/i7jX37uYteirNHVqP02flMj1sA225ic0uPSGKoKPtCQThyO3czEwCb4HwX1vXF4LD6WeH1pF0b2Q+vTmhcmtxgH25kJUQGrADuTQkUQgIWW9BU3wTOSMQ6hFa6Z4eHN6nYncz4hfyz7kNJUw495RbHbOmtDJS5yr+sm8MwZ71xRTkhLXnMhrSpmG1iZ0duJxe69U88qLcIy+n3ugv6+uRWo7Ph/a35xz3niQLWpQrL4kefywWhr03wTnkHT4u/zFTU6tYGWLVeiTnuK7LRHA1OOhxalMgX768I7CCBDB+Jb12UUI832cnlDEEmB+bEKs25RcBUZjNJNMTz0o4MM8USifiCmsOPcctH41i3L5xQ4Ezb7dZULkEVRJBSSmIxCbcLIQAlTPMwsDqybwgrFhS0RG8ZKcf6NZDbNXD4RMZsoCOVVBaSTNrSR4H1S73WyZjyvVOs1hcWmwF8QX5soyT2xj+j0ZUd9lEkmDhn7k5oV+Gmx5lHLteoTTdo6ShytaYMKy41p2E66EEHc6mLmVXehCFhg29DRdydRm7saL82fa4TbDHIKQqSZsjF8QqmVYNFueSldlWN4/MP6PjrxNBjUgFfIr7XuZnniofabYkMbC/DF6s5bUyM5yeGJgSushdWkMuXzHi3FyXS7vM6nx2PIVMNbrFi2A2ODgYVqEc6D670IuwoZxoStlkMLqXHS7t+uKaZpiBIi2xjnL5xCukgGzCFpPrIjlylA283hCYaCZgGOPLFDWHJfN6WDVETMPygNG2SrIk0SplamI3ilt1NgiFnVD/nCWVECNINuuAokzvE9BrrILufvMBptLVNX77JQ7rJyTmqD7j3tuwBPLVo6CE4pQMC9oXP3x14osf/sTxQ1aRyUlSIHFscw7Hw4fNGlhZYtCpvBwb/SSKEpOOSxfECXuDK5HLW0JYJM4ODjnHaAOuWVtlXZBsysei1ipcjQhbyLiHUSlfQ8tVp4rbrSLDUZG+ZZW5T+khWP7R8/tdX8lduAv4XTSC3L/XMmCYU4LWIiWoCsqsUihOGpE7ZGgmH6tYHwKlzMpr+WjFg0rmk/e29JwSEg9xTNa3MwuEVwfhI4NoAtVa5sV9I61b5ubt7MaW4nQZKjWWOXyQOcQphmD6wXgmReLnDAcWhNEaukxtcMLOIWu6T7wfXsr0pLIrS+7s5lD2PlTHJIAhTibUxzdu4pSP3lKWMOssa161KAN3ejKvUrIkiGnOieNEJlLKhcsSfp4ay9+4lXk5jOw2PMT02PBu6i2JC0Qnd3dWqEBpmVovq6ydAq6IzmeFCqSwp04PaaKpAWuzsJG5eQkffGUqObrkXdXNM7i6mQNUthDt2OCNVqvOg2xnG7zjCEMvOVRRtErL99yi2WgVolBhvYnfngvVGheVUC3ED1bRaD8v3MNgZ99wii2+TF1+uZvqF3M+QNncAwTzoRFe2kkvX85u3MsM9aiZTF5WMzPS/8rkYO+zlMo+JRIyjMQwdyFF5eYm08+XoWzauUESMKGRv/eMlIaHfp5/rR8sxiz53qf53gE5ZALEtvijCFB787byZqJTRFA8MpV+flX0iLRpZntKTFea93lGcmCRcoOP+DZqkCRuYqw/ddfS/3UIA8VdZ8dVpPBM75v08B1hKYk7pwI4nj2PMjcuQmAheB3rRV6e5yk9N9AIoW0ZOYcv4sRdz1UYEoSeGJy0paPKLU2TUJkZHSBuoVRPRTMHqjj3sb0NMcFCQ5TwdYht7ZdnYLnFnm2CpgrlQJ1PHBcjCVogw9T+52vbmqRBdksXolwxMZ7ut/jzdY6YlE9dBqO8cCezsgM3vBuXWPVD0Lc9R+w7fWO/RSSrYgM5cPkc2VJZYVnye1uFCzrB1LdEgcpPzxHTzq5xnOKYRyDxczLDy/T1YwkCwqhZRwrzHLbzske89EiUMNH4qwS9JL+6RY/tFrbAnbl+AUHTx1jx4a0FkuM0WIRTaQ4AGsnRIGmLP9KqBLloZTTg5Q2fJnDMS+vptTVQ59s3SaTOTK/DP2z4FuTN54hbCe/YMi9H2RHf/+31/FyfHvdsyLzIubVOaAtOYpPj0AizsiDX/yB3sccIuaciZ7LVMfVEv927qRSkXZ3Wq3TMSDS7DItmZDa15gMVWxaCLTkXmeG7WTZCzl5YST/oFZMBwCcfl/yNm7iTuAWEg2i/U72cFrpUPaSsouAPlYjs2jM9UDFHLhD9SWbgCi1YbmvLwqVPvCRpCk5ge3AQzZGZSbvj72V5PahJgN3c28tC2whe9I+idbApVmdfaEfd32m6glVpM8WX9O0DQYaSgsuAMsFx6vAPTaVHlddTemKO0FGpweEslyT+WjB5SCdHxIAxq40DST+9h5ysb99yPLkZIui5O73wkeJIzemNGU4UNwnjh62Z9IOL9N/f3iK8/dpDnnivt9Z0SpfANZaMcdmN1zAdKjgwYiDf9xzXN0OwbAJuZvmNAcw8TrQ7xFxLP8Rh0gyg/hifgF3+yFj24TrSXqz2Y+dHSJC6Jp5A6YlhdYXAuYOJQaF+M0PjdALEfOlj8YrXwCu7a1MkwynGEo4VV/tpvcUsmw+PQD9DOZeyZ/hWFi7CJabHBmjmjEiu45GdQEvRD9oDIitDafZycUswrd21i7lLQyAeJBZuI0QSfEM48o+Z8g2ngRFEenQDgVtYUW20yqnSbd0wrpb5W4V4MYrV730lLviGXH1Jp+DHYJ5B49h4mn42zK8mOXSuZGFZmSVEo46ROFNCQrhJo3uIGM/spFAScrjG2r8nT6w+LwAs3iOTA8cBfrUGyLLo9gGJAkqgjUhyDXuzC/eUfHFrDVoIbkjaZYWAmwGeVvkxkevMEAfaHOhJDz40Aof9PHS3otavIVHf0CiRzesPEKaWGtqFr3Bv5kaP7nEwlu6n/RnIDj3MXu+n+uquUk2ihNlP6SDIUgMJ5QKL4uGJR8Wp9HD4Skskv/pKj4kgObkwUhFOjWleWDHCG/zqYLb3MWFyQ6JAgObB11TMjWTdtFwXViAOSFX6JXe7EG7pw+wbiAl3XhJhAQsMx5R10DUOMA7dgJwZjtKb3unLTFPb6xyYdJTj2F6BpyQ76OaJ1EyM4K6mZwYC5vxN5JtnPEpT201BfEOPW5OSoVPaQcAxkrZeDGVe4IZUUVUq2fuUw3HB+AQ5tInRFCBHf5Mb+d4dXAv2TsGRcWKV8TcJfOnNi5hO3zLVALljx1Jcp8CleFIWWQENLf7ohlwmA6JJ1hXqJ8FFN+DHmqFdfvZKeaSVKu5PXGWWTEctVtEEEUDt+MUteEVUYWbALMV6kTDGhzS98ECd2Wv9EIC5YZIHNYt0giMycwuc4curcmnMlnav8tff7KYQkctM4URT392Z5au1VQlnhl262m+NlQre9Ek/z4QHKlGhkRZYCQC9pvAEJS7LUEbCO9xH35mWYXDeoKujgmGQbPjZsFViGmIV2YNdTqhNjUOyGRvKPoB3O5jEjSnoyJ5d5DC5EAIMIf4/F+/e0GT9MnQuN6/xZvZ+FA3xkPBuwa6MoBHeNw0PjPuiomOVL49ItEPqPg7H8VUqM8YVwC1eWMn2PhP1jm548v7weUw5LDkmIPduTIKu6qOC+tuG8y1aCwLzwTfQhHG8vMzqGP22xsiDCL/UQ5PCpdVmD3wIbg2I0oitzy2h06gWJ+cVCVlS9BIgso8XLHvz1ydgoMS357lXr0hGAUP/8mZ2+oWozjjz8DSJR9mHOzA4nH4ht7F1uHEVQxj25RwbxqX8zqZkUcqM3+LsEYMS1jg7lyJJCQbnL+alFni3nrH8nUU4hdOWXLxIYr1Sp3prTItumY9KwjrcA7CRuAKcWRUeECulXVfJnahfAwhMvMitzpiAcEjzetl9RqjA2GMY4N24nL86YIl5pxJ5L+SWict5CNtjXw17UlT5iAU72QGH6o3V7NITIl/wCd28ledkKhJVDDzgyixstB/u5B8+IRFsd31WBfIouI9Qg5hJv1gDnlxb5d1ehuGFPUytGrV1vKxlYFdRVviKIFsqprvyTJPD6E6v3Mg+WpTDAeAaukPYKTO4I0wO7KLHruJ6iqSrazqaU9hBbiSs6U6kGXYcf4KwdROz2fFn0NJyWAhpWDIsUj96YYbg+727zNDi9mPsKi7oM0PrsOyX2HPEyU9cA8jQRrL9qVsUZ+kVwsOwFBqAR/ndVxYcbY4abur3ej/eRaGOMMwhFTADjiXjQ8istTlR6Hz/n4uPbtvQClhn3hzRpGSm36SH58u83/4I/f5SD7IVLYyVwYLCj/idD3rT4yNQgkxdkQC73ObDdc3z7Y+aXADvbl5O96WqYKR4rxeGyoOzNDSP9vUffwSC11EY0YI6FlJ0BajYSmY2VuVuDGGg+sbEBlH7P49qkgITdiepDUIaH8fO+8HwaMbZl2R7mR742xDlYxRLB3ypRyw5EbB89JoYFyK1PWzvVd4njl2aG1sFl1Cq/aBKWmz0LiGm83MPMheeEPHC4lBTYIsGYX35bLbI8CQVYmZ8NHPjokWyFV5+YxEeIXduIrvC0ACiSxh5CWn8rOZKr78CDr57DRe8axO5Ny8tybjvAnRZxOIsjxx6QFLbzS7i5eyimWQPrNzWam5yVJWgSaWuIGHX9jBVU4UMNwyVzJanwS/5kXMkZ57fkqswxEszc808I9kQpuAPerPX4VqRfzyrTJFXxwwzWt2YmI1pwXGyOa28yfcuq562h0VhCpkw9Tqz8Fre50bfIDPL9jANPD//qFS0JLFo84+Q6c5CNOUFJA4GHQEjASDhAq1n1aMV3iBmxm/DAIIdIoQsZ2++zLy6mblgGkTl5q6n11OIZ7Czmb35JPf2ImwtAEt9Y5nL0yos+8IjaFW252APKJ5GqxNIuz43CZc+r5Z5gtSlXv/3P/7trU+4aCWDjN3CaR1SAR9z4281mIKyVHYf8RsubwktFv0OLWKZ1/OpJsGbd9emc897EazaYoea7n+Rnx5BzwzUlqXK374BN5MBDCj3apHdSFXwDRm9YEXk1X3Tx5xhyXZq1gSi4i4jqc9UND0vbvFIFCFZC2DHzlr5KaRLK3RZzk8R6K0QBaUtRCaroQtuEbRz9++kr1xhD3la5t7VzPAMziixilQERmYItswiMS3K1gpxqJehtd6+l15dzM/3uEW4SF/eTE+u0cyzWw/dmd4rBOxIdLY26c6v71DH8O9afJkdHc/feOWm80uCCnytng7JLZExBQDGVio7P+jOPH9BlNuNwPavblOvMBGAwRsd3o11YBeeZmkpRh7ZUBzMIgdwMZgefGuaiaglrdUyM8uCBeDdcPdRfvl5+sroka9MJECULjv1RloUdg1nnDizjfskJFd5PG6I3fzgraOnzOup7OZDSCrThNImq6gyQoc/niVuiUhmZnTIiywzKto3xzNhw1GlscSejS9mrs3hUgamglUe/Ov1eXQTw4+jHXW485H79L4HYseh0qCsXGcNC9IOGvZBtO3EcrHWp/8tsszObUsq1/TFCaesnc8nVgWI9HD5Df0nZulyvTPYDzd3kKTnm/nl11Cop96WyljCInmtT7hENeSNqxwaYji7YYQrtVqXKtf8M7F4JFTREeis7Iy2mk6JQ+JVnR4mNnJRruklzlF267KRIpyEYeW7znkXgVrpAG2sZRdvg63mAYgjBIeAsV9gGJbjStuNkANbmQePMuNX9ECIV3dgIDQ5psgdx3jPPr5GJTKjd9PjpSlK741qdMCIkCHwxvxTINv57fz1SbyE0+FlPTUh03oYj915AAZ/5XrmYp9diyr58IgZepUSAwtQ7rltEjDzMGseQc4QpIG4fi3z+hXROXdudM1QP7uhPl+6l129AUvyG4/cqLN+NT31AOr1/I253LP7GNP9K5mbM0aeWcKL2fk1ZKGduidfcf5fITBv9u6mW16RAJd7NGUev8wCnDRAUBcG8xyZkXYT2E8c6pjo7K4v7W6A9OaG36b7nrkzNx+nt567cbE4vOVOz76CMVQKgTDg7LW+A3c2BlmOmnDzRvphP/1nXAWJTyXceoaf0Fo7sy8Ws89furMXB6lVF0t/0/x+bitzcwEvsiMkAr2i9pFVNT81j3fiOedMr28RZceLHLEyW5ed2dQATYWbIdlp/Hn6fr8zN76eebnEhdhtjwqt5q4Oc6GpwczqtDMz9yq7vSV9raBzJOKYfOlidmAj3fvGKQ44/GJtLPM0le5fRjn0v8GjhioMTV/YIqbBJQ6rYqfmTA/MZ+be4B1JkVAsPaXZ3R5Pv3joEo+e5zDmw3oLNhAdjGXtOY0TQFJ55a/f2t2ZKS2BpJg+7rkbFvcDQSQ6p8jX3iSYIGt86s3u5hrxVhIyCj6CG8xFpV7Bz+raQHZoHZsw9wC+t4vjVj87vNfjZjCEDcJX9sUT5ds3fV0ccjMPCeYekCQIwo5s0L3Iwbt005RCt/tyvbNiyo2UWn0pmQDcvbC1htuiH4jcBRT7GiHJc/0vScIyymaJAojToLPGh4KlXcTe0UTTIBiW9gCxOxnP/mMTGeUyVwcxxs0N0+cgN7RaRTN0lnkraz51l3kq/Z+6/rG1kH3Qk1kY8nr4U1Wlhz556V/+NDFGX311/Kmayru5Lj6RVI4MChCroa7IvIHenUZC4iRmweh7jDaIRlvjp/o8wbIabt5X6ftUorJmH+/4aZNdH6ed8lfWqhuOi1uynm4xIhBln7KYyT6ASjOzsArReHgHb+s8ZWImlRldSg/2sFikKwEVrSPU2FMy/FqHQLI5ASiwb1HjBkbLel/ENHx3urJe7G9tYI57z8VxM/AcHxDlUGLpxgg/RyLz7tqWQD39SwyJ6NP1wiNANc+madWr4bKg8xOj2dQgAmuwzeLuWooO/9/e4nazpwd321tP0mPXFGLkuApmgqFic9Oj2j3Jrfay3+1semUo86pXEnagJGPO3S24yVKbddD5iO8E6DG41ieb+HF7kNM3jsKHjJiTrfHdjXGZifIYvnFTGoTZx3ZfeuwlfK5503fXCO/1EjwZi0zNZm6+FYVvemFDzIVzr+5nNiaV4bPahtKU2Ovg08WiWIBLgRXtqwlWK3xhwcBVKD9ZePW1td3tW2hkZI51NiOw8QAdk7tCejuQKhM3JpJO2Eg2c3kNgTwvPsxuXZcIBZnZTfqdJiZlbJje1HvLIERwTJ7dVB9tYebpHWIKiCrkewdyt5W9ZH52cXdzDDEth0gkvyKZazg92qjcaMibWv+nuPfhMtmh1yQMETOLC3mqMv5WRKH8zCMSCySCtEypzFv3qRvma1euZJefQtQyfZPZt1jlSqvzkIAslyNu2tvd1Lhbtskt6XSZ+EyO7m48lota2EVTfRqUdYFVXtLdrX7iHAgQlfH3cM9uagx3elxVjk7JNxWzTJV0CFKxGEmkYdyQuXGBwCe9dkGcveAcPLGaGRmC5/38FfBVt8bYSP3KFOE3iUxtc7RU9GOKRKaLxCEh3fvtZ+nRWxDBJ7bSV66K3JxdXAFxX34JncniAk7dq/ncFXSLOArjz2Q4uJh+OguvujWEVDaGA4Hi1f3c7RFJDp0d7M+ODxB6rvJ8KmNUUR+8n3LwXYQj8LKEPVpLjR35ygDUeatxjKI6PDVWIcP2V4iQnvj64yQUxASF2lf4b2a7sys9mdkp845BMs+IXpSR+/wAtoPY3b4+PQjDhp4F9u59doEuTeYwO7Yz/tYRcNwHI+AD0R0C/antLDHFsH8y9FmDSB2Vfntvd/s+zMMgtL/+e8+o3pPVtPnvPWOGfZgxAkID2dQs8Qna0f/xG80YT/r588yLl8jGuLiIdR/eQUIpufVS0gmnH6NBXXzAMtOwZCBj9cgSmEK2UbIaWIqM5RZ045a23RBj1uBwAgtrNnGSmwlCDobYYwiNCEy0OeRWyu7dVIpIjhESK7PQk118irD4nO1SzrRbT1U0Cc+0nU1i+In7J5AWh7/M5jRHwxzmJbv/VI99PbnKhhVjJTGVk0MKVOTUi1KKYEYU63K4JEWKIpJ8a6UzSpxTSU9nPEhDyd0fQpBFaXHjuqQ5xoXAwgNxCcNCcEgYmIptL7JeWXRt1k4lfrPG6SmHlR4dFFhs0MeWEJdraAoabcvQsqnF7NN1dYvwdJrYdFpY/XqKWpe7RvAA/dPEr+enU9kLQ26JEgId5Nvb6h4h/fR17sILkuTEa0Xl0GKjbXzdHlGei+wOiiXaWUEm8I3b6cGHpS36mIbwFXQk1x6S5Kic4oCHNpdp1UR5IGfVhgazqZ3szlJm9QoUVRysJLtzK//ypkLruBcdfJMjzLh6haRRYH1pv39CXZrdfpAdH8pu3kqPPZYgJmbMDBwqopAvUplLg+n1TRocmn+5Sv8pwRymf+KotrRMzDJC5F25qOyZN6ZI7PGaqTWuExTfhf+Oni2W80t4OX4gGy+r+Dsk5fePShSeUsGVlZ4TCreyptJN654dfMQeLROj6a3bGdwwcpB4eiWRjGH0zpeXugM/A6fcx0DafZ6SW0q33Da6hXGRCKCZ8WXxzZNOqSvqVHm2EhtDFGQUDEBu9SpJOLYTsNZDVAJB/JeWqTXcpw2LNci8iZ9Hr1kzOcuMyjC2wUdl6bdQMYu/UzZ1SWIJkMSd2x4iVpBEreylZ25rgnEG57sLHPTmrTFn/QJnejk7cDF78b5u1nZ/ON2fSl98zbdDuOss7cYupdEWuzVcLi1swOyBD4jYPNiJt2GqyjgUedp5qpxWHg1RO/Jz6rm0xkH0hzgS8CPhazlRy6qBTtnp3iQLhlIqM7aYXtmCY8o04l1/FGVN9z0GpLByUe7lR/PX5xCe8catzDrfEBkSMGvsiFu+M8vhadCJQys74Hin8d4oEiYQL51dvpnbWQerZO/BYsBE41h/mR4n+rXA2ULHJb8wzR1BKuc43k3qcvrVtey8mGmM0mLjkuDuw2zP5UxqhGRsXKO8eQFHluebKLB+LXt1WoRw5T5N7KJKjAid98IzMWpiXnL9DXGDEO3YqT1/BQGrpcHs5BD8fm6YFlvvmbmxTnzxdTk7oidg+dKL6BXPYVKTHbpNkrL3G9o+xO268cjprW7weCR9KlykCSw8/oYqT/7hy9zgOsRq3zfUXnZ4NT264YSeauQ5MccSYgZRgyQMDgpWfZN79Zqvt6/mZ17RC7g/IePAc+gax/twn7I6kZm7TpV9PuoVjrIvZrwQt4lRpfZtUWbeM1u575L1RFJqBTA6yaSte7yTuTWYWeKL6ME39Ji9P0s8IRurjucfz+6m3gI2JsArir85AT7BhrPM7/n0/0KIehf0pGyWJV1JbCsz+A/4h6uFIecdB86XHzh34GSD5mg+1R4JOcq1JP22OY5CNTY/6yg/0JbsiDTsmeY+BweB/KHVgVyW2VqA7eydHgRHJfQrNh+SdlmsgMUpFxIaBJb12Xev6meJzkDU8i4ZaD34Oe4oJu4gqCLnw/zMjUKfq9C493qt34jpzNzogb3XxCSEs6E7hBPFAQ9GJtPPld8CrSCb8mbG32pfwb7VOhHWyADapl9UIA81MWc0cMHeFSQkIKE9bRzJabg+l9QGJDpMKDnSTR/qvYasabx3caTzyfTwIomfYgiHXR1AtCZ4GMsN7DR9zIwjzKrYT3k5ANq8IUKKaK1EYJ9fr6Uu6kQU1oVgm8gLIxkayVMoli+tyZCsUK6VvB9KdTT+kDNNyGYMXibReD+p2SoyFwjLhJNyb2+QpPxxYvKHycj7i8i0OJOPrQKxIStbJeMPglp1FHgv1CohYN7Izm7qGn1QZlI9YyR7psdHRCGIrOY1fp1Hu9ebnX4AeYCPE2wTlXESjK3SfSNyA6vygPfOKNl4gz5tKWFCmBeBjY+eiP30qu2ezT984pYwXT76w+p28FhuOSbSvc8jwCt10xMzxGLj0mjwRvr+CDILE485eQmmNmzFI3d/OO19b2ECmBmeccu9NOvjbuDmeHUV9RbgfwTL0WvrBQrSYjPbB49Bo8thkmiXGBEyqhJvk0eX02MDmVubrJQUE6OHT/I3x95PEzILjxC8c7VXzFJFaNrdGGdT73uaMIzYYemTEBChIakhR0CS1mBwDMH9L4jIQ2/cx+IpUa4lZLaHQkLubpUJpr4j2AR4gb1UDoxiH3RZk/EDiK4hFoTgNIgRAiiERpdnqMDem1QLIWlpT7QpOsKKdkX8JgfT21sfSkVAvtZT0gIz7sJtP94h2sg64quvMlef/e43vCm8JF//8cePgd4JyGp8P8qgiyv3u9eITcqSxLW4kQV5WPB+6pQr7J+H7orun3gI3I4/3zQ/eJkSz+sDy60sEbOS7gGzRUNDTIWpXniur1zP377hLKtyl3l97rJqP/2t87jLajweri721qMXiP8lJEOzx1FnzpBYNvH4Mji73Q243ygrRWIP4Cc0SuQKUt/wfHrrSn4eXm3gZKrbtCNflcS5FF0mYn94G9UqIZDXJWK/7+ZnHqgoQZBDtvVwS+nRWySSpsde7m6sZF7D6hYeQdwCp/QYFQchuRUtI2yOEM2bK2Xw6YOn1uY6KN7+kBaMB1qSBstyRfnjAGdyix8KbMqLxBK3SVpjV2EOu4GFHx9CmJqp7ZIYv7/3DOdT40iUfe0pX8yOGMI7IhjmVuFxmx8g1HKBpR5lri4xmZdvZlZ2oJ16fiHz8ln6xj1aCQI6aRZxrIiPnHqTHZozm/V63V6/4R/jzgw+AqPDSW3cAFGw91dL5VoxeLYAg5Jpe8vsxbjny716Ct2iGjm7BS+yf485TmXntjKSHntrmT6/JWkue7cXijOa5NK0bXp3LsDujIjwpWGzmoTdEiULMcgcc+vCRyJ2EsSRdG1zwupXBlR3Yd1wF9MEqoyMce9asPx8P/g2ixGSUhINzuembrC6sle/e5SDLWhN0XGF+YHR5XZEML8yuLNelrF6S/RfouSC6lJZxKs8IhwNQ2muDN3qqAR8oOOo6QF4c68WMyN9hcTxwPkDxxsPtJyKBpGbgaYaS4S/DURDzbHYSadLO3fgdCCuRWOhcEJr0kKxYOW/nwrHu46GI+FgMhb/IhJxOn4VjoQqaHE6YqFAxOGi1mJxzYl67VTH00h/PpMmKiPhaGuyjd6Ulbnk1bH245XxcEfsdNhJNdtbNGcy1vk/26OVJ05Qs982f50IYhTJeJd2jvuXwl+fDkeT37UnkuFoOO50nAx3hWJnokAPe2o3aue1YCAZbNOcYWrq/IE9RWiU0VORSCOtxXlzKWKd4aixEu3R9uQfAs2/w1gKB3kEmEk7dEhLdnWGYy3anm+VvKrfY3m0pqYmopqqD4frnYX1FcG0W8PJryPhDpr1l12/DTkd9jXHsAq2rvFAPJw8FY9iVtiLDrV/krtcteV0EBBgyzoq20NUwN4sXieSXZFwZTCR+EP4bBIlOmOJdoy9oaX9bDjUSONv8DRGwi1J+hNHZg762xxLJmMd9ONMeyjZ1gCJtbEtzB/5918r2qOh8NkGn7e6trquyuOhKoHgydZ47FQ01BBvbQ44a8r95VXlnso6n6sx1J7ojAS6Gloi4bONgUh7a7SiPRnuSDQEaQrheONfTiWS7S1dFcEYPUaT+uvOQCjUHm1t8Ps6z2pe/OOr7jxLgztbkWj/K740x+KhcLyC3jR2BOKt7VEaMs0ayxWgDTod/h3NWN96rbtbcwSShAsclgND+/J9oPN34a5vYvHvuuLOyEnXOU1WXoucpN12sKmV47D62+CUtwS/NIYAvdd/6V/aoy3heDRGX/RfDQ6x2qJ9JmDm4QVPxY9iO5xFYO434eTRZCC5B9QOFytFZ7yBDkWj3up3seBPgTNoWbogsOYflYbhlosXQi1TKJz8ItpFxalFWoevwknCC9SG02iqnMq6pDBWktYIgCjVDqsflREahBPRozJrw9kLm9mR591QL9MflUbuwpP0yuNuleWtfzp7YagbXum3LmTWlkja786mSAq4mZsYzV/c6paUCSA7M8iykk4NdwuVBxm6dC+9sNgtVwDI8fb6bTdMpZ9tcV4uznW3dsFdiUwD5iRcls1wcvq5N33IgrlxvTt/FWEKilQw9tWB9DfYO16E5tajSQ8tgQDOl63YhLCzEIzUUumVOoB9z0W64g3qQ3kiHPltqEGW77BaxfZQg15xD4idaCUACiFeHh3sBkdbLNJFD50OV3niVPOXkRA15nCUc2odwj3hBkfgVDLmKEcKYetzoi125qdwIEKHryUQSYTlRewUzb4hGT8lz0dPNVs/U+v646lE+KcwH2V+jDRHpPEEHT9i7hLBQCTc4C1Pnm3wlCe76J/2jtbfn2z45BMnLxtho0DyVAKTi510HDokL2Mn/zUecaEo/W2wvOvupinRayxxg7UB+tAeioQd5Z3twZM8AhkPHo9E6J8EdY2HP5xN0rKct5z3cDRxKh4+cirOm+ckUhekKRF5cp07oGm8VyeN3TX3s4NoH21noyqTKAICHSf5c3uL8xOzVZy/ROHE9Zcy8XMEHZW8Tk3YgUb1SJ+ajEL6S/TETTQqHAV8UkKfLS2R9mjYYe2LV8zaGaEEey+qkr2r0utHYgGgbwcWpTMexiNWq4sWldaqXNO3xBkPJ3jxZR5EyRJHYtEo4aFwCKhqn634pKmJVlwfG1fXx0ZbQxBHzWIl6M/e1cdLWX1rTXoG4rRUlDI6wjRLCn7W9vYhZVsC7RFVnqakSBG6F/Lj0oganHFy3+fLaawWKGy0sjA09f8ZiCa/iQRaE85E0iXcXKLpaDJOK+ukV4cOJZKVcrniwnEx2IZzbQ3u3O3H4hcmV9fdKpiwPMDLKfVWXWoL9ku4ykNcS67oVEHx2Sws2CEFn05bCj6dTt++WFDwfOGEsHT0Mxz6IumMhsqNWREOajp2vBEgEA11d9M/lSfP0F8qoMgxlVC0PZH8NhwPo/gB5xfxeIBQZ4L/0opUWu+cXYcLXjQcO+6qpOX+OhBscxoQGEgA5Z9TjR/V15dfq1WlcfGIZF5UyOU6x8WjTfRQSQxOO3Fj5xyuY57jlVS9g7YXex89dCgQJVh1EJFyuNTIKztPJdrom6uROFZq/Ngxh2gqHeUOxIhwHC8/5hBFKL0RBT+/E60ol2IBg1+KjhQF56eMd6ww5YKT447jx/fOOd5CE96zesfiLTSB41g39bP4isWN9UrE9eWKq8Uqj3Y0JeL7Lskn0Y7ubiqir4l+gnk1z6BmB7h9JxsPcDD7Pyd+fYzkJudx57H/RRKS63iZ6xj/dcvGfEKDsbYSiQX/Z1PgzDGv0S2/bmtPNln2EKXozOhbkoh1hC0QEXWd07lAKlfJ/O7vsZ9APBVeqhc1XnJL/LrxvIyIunIRuMo+0zp6j5dFO3C21f9WiLYfjx/bo18GQq3hhByO8jN0/tVKNwPFonW8q2w7dMitcwHdLfEYsdDxWLQ7QNQt0h7oPkNDoFnSQeuOBU6eSJJ0pc4kLUF7yOVqLmtyINiBpckQNRkPE5MROxVPdhOOao1FTwTbk13diWjszAmSHJLvbaOD2ggF4idPdAYigWC4uzkSi4FtSSQj4e7kmfYIOBT6mEjs2xTmeiLwE2BB8Jv1AJdTS4liJ59ruA7znwadrZZmCNISDKLEcvAb9Uc/loeP8SODehFYp708Z8O77UmGcytME0uSKIRoxZHTrpWHmjyN1C4L1cF2egi2f2ZI00FI09xDsK0pcSzYzliQflN7dHpCZWWNYaK1mvHyPM0j9LnHFaqoQMkQvfMcOqQ+Njq6u+XXPzbniWs9h2qn4mqwwEAJAUvLy0YZZiMEsPYo8SDn6UVZU7Ct8Xwptc+LzkBUBjS59s+4nJoez06hVhOzJqE5KMCthw7ZUCyN/QCBhRtSwMbMsb+9/bnn9vFu+pm/ukPn/3rD8W4xbVUPsPBJvZUHt9HIYeDKR44Gd+Yl4pqospm11dyjIfMhndooVnF0mCpKiAq9x8H19OXZvWV/vj5FRUECH/SqolDgpfr1wb29nbt/yfySfbRYrMPL62iFKK7RilgsFSs7OYTBkdSjf+7ODwzQM8LfPbtsL3tvgMpC42SOYX5gn4kgRgta5oAVmZdX9Znbw1h0S3AL/LIG2CtY+KvcFn49o5PdHA8HToqahva8KDOgoEbhg8vLCh/8e6KpkFQJamAzPCHz/LMBqEEHxr8QMP7ls383QPEvAMWi0Kbg8t8Tx/4iUEnAJ0OYWnA0yrjPn9fxdrMNa/NlPLGo3yY7Ik6C2f822f77d0omIpz+EDuzRzLhqnLOuMBeMQwvlTRiF0ZM9t5SqLFQGDl/gBHUuQLhwCYbWOpYB0GLbQgaohoBGZEpmLwvL6maI832981/oRLff/Hjie+++NPXPx2tbCFSbCLsswbtPlsJlYwsEaEpMOdmLWJLGm3qUXz64fdffY32IslwvHiLEWuLxt78QG0UqFGwQYEuakaGf+hQoSKG5VvNtoGJcES1JArX/SfWHpJxsCJBzU0fB/0U5SxmSLuuWnXpxal59YqaUVMIRII/me8JIGUqR/Ae+gGZRLleQB83/9XVAgyvahAN6m95HLV/CicaoKMtp8PGP87zwLjXSlXSZS6j7b0MUG/G+Kq/sHz+bQifjZKHjZ+VnYFkGw3umNrxxOnWHwPxJEofkyX6xBAeSZ6TqZnKPzrUeg2hfo7PQuGWxOefxUnEDUR+gz9hglrak4NnjoYDvzmoBc82HfR7PqUfXepHvOlgLf39/DPiyjo1AvpEONl0EF/woiIYi8SoyK+89VXNft9Bd0E56F0LSnoC3oCvDiXd9nF8/hnOUyBuH9c3sVYa11mv9Nml/p716W13+fjNe8bHyl2f31/u8/rLvT5Puce1Z6zV/qKVqqlCfV15fU25p7LK7yphimZn1JG3ijqrrKnjim77DHEbgg0BN1G4U3E6ihrthoemyP+yUpu7O6iJVpt2qKbS5z+o0bmPNB08FY84f8X7iL6KtdlKw4zHTob1IdLwfB4aoh9D9NKSqO8Vqi96WXNQtkV2QDbAW21sgKw/vXDvLUabbC8mu15YrNpXUKzaZyuGCXZJcRTjR58+dWtBv8dW0O/Zr2CtvcXawhbdrUVXjw8jgeT3tQRB2hECpFqtyot/6vlFtY8ARaN/q/xaVW15dZV2hPa+ulbz1pRX12heT3lVvXbEX17l1QBSGjfzb/ru/SpY2+yr8x00tuhXNXSgfMG9e+LfZ3eN8VXXlNdQR95yb51WXVteVaP5feV+r95TlDiXg3ZI8NbVEKDWlANoPZXV/j2QUF1pjAzpxsMkvVFV3Jtgwf4LPfuqcCY9qme/vwgM1hmvQoFEWwB8FEFLJY240rfPUgTb48FImLFZTQ0tGKMzX11lreCzSuPM8Bhqa+kY1NFpxRB8PpdlD6pDIU/Yu3dM1cXH5MPVkW1FaqrKfbXakRqaZbVWU0/z1GpptnXaEfpDkFBTU17l06hUlccCC+GWcE2wxTKOUH2zv6YILFQxwFqn67VM18/TxTIZDdeE6poL69Ra6qgaHqNGS0vYU7ffOutIqramAEv5qt+JpIDUXbZ1qqvmM1RXD9CpY9Cpr6Jj8y7QAYYl8PHWeooDrdcCtJZtomNaWbMvhkzGA9EEceIdTQf5ZwSsKB3g+kp0EOsMQLOApa89aCwiLVmVucj2oe67dYJrjAXwlFdUad9Rs+Ue+lNOvyvk4d+07yuq5CW90L5Tv/HVCjFVQW9NC1pM4sbUIBwVVTRXDe8qAtFgG8hTR3soFKERtpDYjCtJGqTPAiItVeHaIKH9Hz5zo5qBDs9ruji/D9OhX/x8CNtx+rtAq2I7qusK2I4afylshz9Yu5ftqPHvKeitCvmrS+JPmn1VcqxK4U9Ofx1IEMvc+kuyKDrX8GG8BlEZZmwq/b5/Eq/Bm+d6D2qoK0QN3neiBn09Xe8jcqAbVTrR9dfiX+Daasa1hExrvKDDfqbGR6qrgVCIwFVVa1XV5b5668kJhn3BgOXABusDdTXFcP57CS9RfULp/0K9+Wq06jqg+X/xVzOa95abEy1AED5fXU2gZi/yqt2f4r5zFF4fugd/Qgvk82JNfD7M+Qg9VFVp9IGWgUrRuMxlCLWEfM3VlmE119fX+quLkb7i/YcjkfbOhFCUqmo5yt4qpkEQKvhHFxBltdlnfXN1XbOlz3BVfcBfU3qfJktWC8r6XR2tOdF7+YGAOt/RBztlrQ+1BGssXba0EF5oKd6llUjWqSn5aiurFJGsLo1IWheGcBW3Ul2lL4tPXxYTA/uCvkCVFSLr/bX+YOjjtsJXo/eob0UNqHvBVhThg+r+C3yQF6Tq/bwZWHSMrUpnVQpH5PVhOAS8dGgLWbNmX7i5xVfikDyV9e8Y0v+m+h9C9T+EvocjoXcoFkqi8OGquuraUgi31+Pz+JpLJdw0su8C0dB7dQv8632DDPmD/vrmPYP0+woLBqsDLXWeUmbTXF0fqKn75xBytUsfpTbw1P9vtUFpagMvicXEsXjrSEYmtsWv1fjKSTSs9ZeTxENsjFerY8H5SB14QI1EcqLZJBeBgakjWciHUtW1Wm0d1AlHaukVtVGNf4n/qybOh0Rueqiqw0OVl0sR8qyu07zVeAWSTx3Wg/DXogsZ0b8VwgKfCyuq9Qera3y1H6GJoB4xZR8mSoxQjVZL8p2HpgMOVyN64+VV8IJFI0GuRvPV4EGq/ZuNFLCiAJyV36d4XGN8jHrfM5J6zPeItwrNoxPiBqv4FZqlfuvAJnh5yY/QshDnVgeOgqvZB1JfU+73KbVelecDh0FN0+IfkY5oi/Cv7DANp9qj+aqxz+DQZBy0X9AbVWtS0T4SP5Q2deW1WJCqD10Qfx1YYmaW/RrBID3UitKqthqQQx/oXypVXbgAPoImLwFwDa9AdWn92pggosaKmWI6BabExz+YefBbGKGamjorT1oTCNQEfftQ1fcpglgdwOxGDXNdzMKZnVUFqqpq6yyd1YZC1S1FOEPGR++TTbzVRLProNP4rtrLTwBwL1jS6np+9rPG4ztaYS8yeX5fxYf/O4gnHhQDfFbzD4DjO/Qg9Z7yGmzTfvozzPGjBAk5mf9Sw8IVNq0c+6X9CwGIr1ajM+yrf8ewajAx+p9YcfgSuj6Ofa2rh/6PYcXHfCvDStVeWKlrqQ5U1dpkCeaN9qrMgKutXdR7KmsMlVm93oVX76LK6MIfrqmrsTJ59eGgP1SzH5NnFR6MWRDsifjg25d1rCEQDzcXwbb+D2NfSeQqwsDW+P//xsHinszUUiVOdjlc/3W+ScQTQuN08gDgVXU696Tzy5Yuw4FfrEsIuHLWqzz790iHOxz/JacJDT1EMP87phk6FW0NwyzgF+rWBwRZjsWtrtZ7lQ5Nc3C7BlIs3s8dwI34T19/8d33R4uYAHYos55OvkeNd1TSD93qT3O4KjsCnWbpTmUu2dzUqZcpp3Go6+xA8zHP8TJ6U+bsDMQT4W8isUDSSW+9x12/psWq8fldlcnYN3BZcfpgcVT5l1h7lPspgndjka7WWFTrpCLJRNNBRxmNrMyhr4mjjMZK0gHe6IeU3zWHzFe2m4F3XlE4dLs+65qyRb1awK+/+s3XRdYvrFtFNZV01R/GZf55V3lzqcW9x3VrxE8C3d2fNNtMJGn6VKTquH6qDjsEQAGeHr9+ieRzORqMUnTcVSm5LyDOs9pTWErOi95avZ/LFGlNB3FLi+DA6owGHcadMWtxWUKqpg97d9sQKxxlgcqz2MEufnAGKruKwA4KQOpwlDWr0vzgbN63tAkjNqCx8TH7akr2QIhuqKBskj5v8ik4iP9IsGp8tR2e9pCcnmiotM1vh0GIfraiocMweDorx4t+FZunq8HhwKlShi9fxmKRcCBqO2UYOw3RVey08R6Yxw3lzPNWQA730xPW7ctdWV9jQHau67zyTTp9FDZXXs2tfU8klRbwrNPL1insleIyZ1ul29okA63hI5GE7jdHS17B77RIc6QC8TOAEMXFhR6celPa500aEsNqhzWH9tdYrCMccmgNpptUZ3s08a1hwWPbyGhIbXZHOBlQFkf/+tsT33/9hy+OsSHscdju6CZfhEniyR+oGEpXJqJs1xOqjOoI9G9v2bZaOWcljp5qZs8HKpI41ay//T4AWynnJ59wIx2GbZCCP+0zmoyHrYec0oQQAt0PSDe66pSF4kYinTR1gopIp6ySvHPxGujdHjkVb3IqAx62fFLWRgSdYvFbTr2FI026bdKhQ6ZFklkmFv0p2WQeGd3gWr6yxbXLxGdYzG++OPKHE0d+/x1WswWWfIovcpQ3tyaaCu2rxaSJTayV2XFzJHQkSl2iraP/+uWJL7/76qjamUOHirzUzRUP7/+twWO2/SMOhE4k4Fd16JDq0nWYjlLzqWSS6BbsBpsOysNB3XuZIZRAq4LKH9RCgWSgooN+VsDNFWeO+8ShS7YnI1RdYu1J9DOJtff3nklHWTgRxPJFCbOpIOoXH2iOMjWKMgcivKnI1kY2SM4Qn51OpVPDB3XXZkuVz9wyVDqNwCK6kaTN91ofPWEgBsnDDq0j8JdYnBC9w1XmxD7Tq1i0gvdavWUoote0TcYbghl6Q7AibxguMWtZkM52+1qw92vTQXZv5deEBT9ln1d+6sKTsWK2xTn4ueMAEYXWxOGi86igL1SkjP5gAdgVGwM6UKZv84Gy4hVDsaQxLovTrCIujbxAdPAOO8T3lmSPzrO68608KBmkobKurlFWgUaru4Pv0yuhMQxXX9L/XJwak6qYsuAZlzGRA8Yv0C1FA3Tsxhv0ZewsMJzyR9DNC88dEGtxNuKDE5pxotne1UQCCgmeOPNVXD8QNnu7w04bMnCcOWH6Qr7/kBAab43pEIF2D6raxrqLs3AF4MDPHsXsRswK4wZ1Q9OonkI1Lc0tLY2A+0c3tfyVlCQRFK/R7NyWymFvdSnN7UxmXrzUw55eNo9Hw0cNHrz4fiPn4/jMHFZuaDv9bDq9jdwAEvGU42FsTCPAad+D9O2LRYaFUwufFOvG7gEiGle8OXbWGIhanvrmsCdQx+OYGtN2t26lt6YQMOrpHU5KNo7QFHKu9B2NMpw1f64hp+niIoI46LEBxTL2H5vXpcb+ZrPWtiS8jYosuvAM4WAX+ukxM3htd204c219d20kMzKU7xlKj11NjyG7mQRelUTXiGU0MZoZHXAjlvzEWwk/iIinnIlbEGTmyRKyanFWi39s9hLuE8i1nhPDRYMNaeF2zVaqzZFY8GS4AOK/3AvyBfSPQF75jB/+7wIaRCVbXM4ujLwHbooBcgnD/3/JibXO8p2HtthxNZy+T7R8mSSmrqnA50i2uCUWPJXAdxfBqv2NwR445USp2dgCIuCfijPxQGcD/mlsDcgULTOu4U0jClHQuI21bGk2pIAPXXF64EZ1EtjSDBxtoZ8YYoO3sYPGoyJCVHnsQ/SY0Ro6z2p19NFQLjV4PUy2LMRO7uEqWtVFnLPeEwq3lv/KF/C2eKvLf1Xt87V461wFuxxsCfiqg/out7SEg0EPL4saMpE4l5UZabSQLuOgKg6lFFSn6Q98hIvRbBZRYTdD/0GnU7dnzM11Vc1VzcaYa0PVoerGgyaZ1tcXa3VGaHxzLBIyJ1lfXV9tXUqvuewqSEeVAg6sggXl/AE8DfG//7l4/bGmkPLMrczLq8IRWkNNO+yUv3Bcag+pG2xbhR4HhAQgY5ieYEuwpdgofgoHErEoO9RY+lCnSceiX5aARsOGn/CZzh8CHWHDzn9fWflsk9Wdwyoum66d0SLi8tnDTqdVLDtr8v62VySPESU6SzSoQerz6GichoMC/dalIV91W5NTRfDrlhzQ3fDGoj8Ia3F9Lr1yWz2k1/qVDxX9X9kBvkq13dKRBMDidVvsVDwBOdTJbR/2VTdAiINUlt24R/y8k2VgBlOnUcGtl66k4pUel8tNlZjlf0hkmLlDfHYgvv7dhXTfJoCjwYEIdTPLyA7cP+/1tGErOZRuTyq3sqRhz1X7ZY42osYOCIL6OCzftPQzaudN6ayGAY6fc3R05Jphki3km9gEsBE0asVXHmbYUzwm7cq7WQiHnAniUrJbK4TnaXyIjPVZcwGDIwZJBmwXcjEGTDsVXOpqHd9h20nS8UFLs6euxnKg6yuFIud7prOpCcneZTBAepNKCfNz/xWNR2qTN/QVmmReS2aV29pK973l0PmS5FwtFRo1oKqMfyYDrfqYDzsYCvRC/EV1TdvNPWN7ReL4x9YCgU0GaVaum3XOEK0rRCaf/zzBuRc46+4SnQEkVeQA+Gpce9bcYCodZYD5wpX+Z7BOvwRf/c/nkv5pgkwpexBIJFtirY6i50CdqgL6YuEnqhWfOtqnZZ7elXQNmesXEHJi4HJu6AXSSxGn/6w3P93LCSk3MguPMjeWJXu2bBEBXPbqXPY6/zu3JQkkzHh6DR/BJrXGmg56D36+J1sDnbn0tqlgsWIJlSho6TGtd257Clnpl/olzpsuf7lcNolbaTQlrg8Ind4eyKFNz2Su+XEg//2+WRzfJBYJtQtXP+lAVwQS8dDf2OmlyVg2m16HKuiQcjyERx/QvoRhQ8yzT8yelEJR1XBZH5QOgSNREU/8245WfmfWPWz+hhqhwVyLw1b1gkX7inaY+Slox9wUBEZmjEY/zNajruKtRwsb/5bVrMWHSPMq3kobfzDaIVg6wgHbzFnTCNk19fdHTnzx3W+/OHrM+MQ6YePJqmaljr9BgCfAiGqyeBi77xFR4wse5jfMorzT/bigtHNPKLGZN/mZVyosTrmajLn9SnV9RnpCKB5jnAIKelAq7RMMI9bSoi9LWyDxQ5JmKbXMtaFq9Om7WPAH8J70zvymM0cIb/UDuoN6sZPL/aG9I/zusbvMwXLdT4xhS48yGPoNfGfE1pLV40cH6833fuRgW6gowzJihwUSYZrFv8ZZl27d+9Ywoq79lr2lE+bsyn/ZUbgsmCBijMNpnXVxn3V8ldLv81vXSxp7Tsez3DpxjMHyaAzmy0A0Go6bWkUb1lOD1cVpFdYy8k0z88NBp/49EWkPhp1eXfDrNgT4yDcBhIk0ZkqnzRhgC32iBSQwpkJHqEcDVbTwihX9oJqVO5eizbYHGdEoLCPviJCEv2uO8AfioOwfCXkwDnIqeDyMmMyjc8SeLxDFU+UZieA2yobb9HhABThNb5H1vfzNmIAVCeovI6fRsBVl8TVPQak2aZRjJKhlSMZCJNF9K2iRJ3MANUuir1SXeHh9BQ87iC7TGa6IJlmvbdFQ0NdkrJXvas3SQB4NDoDinqsPycdCLHV6oz87P5/uW0Nmp7lVsMUcyDszu0lLy2pxo0Hr9kFk2einetrPA5cQhDXT0+twNajVlGf+5Ciz1ZJKilM3iPwB2gfjMH/E6vyACxJZGKXzN9eGShnrgnKhQBcVEtyw38LQ7N2Q8nhNwJvfH0Rs2tRsbuVu/vpEhqY3OCHYUvPWN3g8P/dMefwN/nrNmu6GGBljAdGzDrDUJi/Nz7M9EgFEfmjUq/4JRR32NbKSyGYm4keT8Q85XzbabnACaNd4UK0TFd/TtvUkqirf4iLVjp2KyavN/NmyI7gWrmjvaAW7KG+pkYooiXO6ks2Yn7l44BP5rOtilrnLqE14CpWBymzvabR6o8BH9kqn4hHjoyDJY57jBe02S7PN6tbL8RkNXEvEg++qaK2kBSLJPdPiovFwSzgeD8c7Y4SYu2AKUKG/OqipAIG0ioFWPMeieNN08Axxn7EzQlF+bI8eCUUPHdr7zplsa0/AIo8WPg6rNlaRNDfxe4Tb/SKZjLc3I3LFnx1qyH92kOT/Zwf9UVfof3Z046HA6oEjNzVHm7ilzkA8HE1yHIr2FtYzCg0Sg4yzTfQm0dbeknS6Grl8Yp+ey6kgUyXpUy9Nqxw9i5abo65zzdGi1dU+UhvRs67GdxQq2s95Q6eGLviyPNREjVgmRk9GDGfo3pQKLZhsCobsAaOp1Uod6Om5k3rgGklXMKliDSvldtOfHVAb/9lBA2CwUkQC8GUNV28cIRwZiFbTY1ru9YRcOqvY9UWvNVEHGmR7vHDjE6M89jeJx6Ktn++FTmpb/2QhKMVC6RcXr5UMazy1+IPBvWGQ2cbQ6ymvrHexQDs+pKVf9BJeFSqhT7DBQAKlD6A2HKgL15jyfbiO5PvCAXhhj1/ury5n7TSL1DpHYfQtmKZoEgFZNoOjOOxApur+PrEQcDSY/BCvJ5p7RzMmn2Epvie/l7GDxGjoNRW6NnRLxS6qTQOO9mQ7K4iPHTPj5JY7JNmw0+t1cYTEeKz5VIReG5lPnX750NEOfHIiEjgZps9GKm1nlXy2BLdDo6Cgr7LjI2jaJyWsIe/QQWo1szCYnribvrWkF0m0R06H42KPK51IjH79ux6yj74ZubmdauDN4UiEo/Lho570W/9oBAJEq5ZM3vr3ZHsoDFyKunpicP2bEeQPdecfZTd20lMPso/n9O+WgIAosT2XuzQsQb/0EqwLOpGMhzHv3bVrSHW2fDNz67JewIguSN8RIPrSMzSw8ZS/67F5WDfwZYCprbNASQE+3bSecVmVFqYa40BxZEGFFH0rin/YRMII3K+bwGTv9+5u3Hc6yuzdEJd395KLFZgmhiqFoWtuTsII5hPLkQLfUcDT0VibDvJhvYRMr8QymVzSAWMotnuPD73+UwMxxnHokFXTQnIelD37Dw7mkzZ7I3VQWeZgRgIFwEPrH6L73s59yNoVM30yFUGWO0s7rgzXBD01fsvlYU19vRVX/srX7PN4wowgr21ymly2d9LJkLn4hnabJatfANQyC0+QVXPm1u7aCFKeM+SxKnb+VW5721tNX6uqCmyybJBnIj07SAQ/AiSs6yueDo6yIBtnmyPGG+/xd+2mvkS6sqpAnC/FRoj1FjpEQuL/f8Y+hXMtv30B8xEL5XvvPZFVr6juLz5S2fwOI47rj7TM02XR4++dBItBRQbzXoW0SVJ1l2Xb5tkUu8amGLaZjoLxk1QHNV+Ft3APzarxcCfIqdO9v1792P+iYR8vo3/c5VCLlK5/f8cymNbDwUA89K0t+t0+JxsF+WSbMqGOj0Gx9uFTwSlDPjcrwYbRbgsCK+nGgwrVMkOk8657IK3FF7TdnfgsJgB2MFYcrlYCU/ZfZuG40h7DAbng1HlU9oTaM9Y2Jhm21gotEQwbkKCnvuYdFhDG9GPJcKlmDartQF19Ta2HD9blZb5LlRTHfW/Tk2PIKjz0UL+wtE5VJzBVoZpAeO84OoOJ983tvcMZ7+XhLDwjfJQdWudc2u8YCOyd9wyklXjSYiMxqYXIfCcSgaaCwKx6xEcVhFORFCqo3xs7S5iOQsQWLObTsdhDvh2mlV4ZFFpou69GP0Ja/g71W4Epz3mXkwiOgUoKyLN+T0L09khXMBL+A6fAMa362a+FU1dwsNq3TI7nNnIXt8TWT110moUDkYilqBgH6kXNFm72Zld61GulzfrLqY7O34uj1D5uAQaljnVyVNnTgcipsNWYGWLq/rbyYhTNSRN0HHKM67aUOY5rNtPmz9zShZ1sm9lNuvjurCA0lUqPAMWlyTZVtHcEWsMNcHeHwg19GEWhpKZWHdZ9QMjXI23tndbmD9NXcFKW+LCWjBX4XAyjoiWDNJoG0T6GqJkNZuAWb+cHJnB1PL+debCU3pyAfvPxbGatDynMcHv8PJt6lJ4cV0mox0FKLenD9gyK0zq8e0QG8Ysjm4O6LJ5a0rL3UiRP5caGkIINvN2F9czTu/mBsdzqVeuYzL4/rBPYWLDVx7K1td21p5WVlfp50W0Z2xNfR0KSx0fd439i3OObboCfWAKR2d/qmXT09hD04lQzNZgoDMprD6Ib6TJj6ndVnrR3qr+xdqm/0zs0rKxOIFC5khCLrhONNGGAhyWJlTJStFIOI4cUv/F2ntXgwxUOacpFv7bci2gSnjqJm1NAexTpPaBpJcowERG79li8FxO02MaDv79bqmFBcVITgVsA3iKxfOjQDPjYf0wWExmrZYzT66l2/Rd63hsBb/8hfIDpyz4tg5Giln9VHw6HW+rQgW4cY7WBcXp9v8yUzLRg+01JldhnSqH66jrDlHSflvUptbTUh+ureUo2F5PilfxBr99bj3o+ryfoCRtLMb2sWVN60fbuWQpdVBDWgbEADqWJY/ima78TSiTegj3sNNGCLT5uxYE99l9sRxm+i6KCfiXfbznMF6nFGR0bk9tcF4JaVreHBkaxMugSvlypSfS23+E0xbdLcZY5DLRHP9Va7yNwJGOtugIiEmgORz7/rD3aeSqpFjDYFg6eZGFZFoSvVePsBn5QVtD0C4f7FYqbbIUmhlSfuaXlD+uE/aKtnfCLIp3AOvbtqqUTp7PAPb272x4YwPqsn3LrO4NsHVbj1TVX6ZFtiPdsGUqoU4wwM7Pb2bsb6YlV+g2Ts+11TrvMCpAf4DlnVxCCx7g1oDKS2t3urO5zfF36/mVi/ZG5SFD2FVsiHoKxRGIOWrhKhZNV8+JMUF5vmkY+9jgzu5i5cTl/daCUsRHgWccGH9EiY5P29LHZh7C7+Sy7MpNemc33Tu2mZnOv1tM7j/MPn2TGbu+uz4pp6MGSIJbkZjUUPQJ9kaHkH+5Q4wXLVDpKAQIxMEdzpCIIQYIVMzr48EW4sPvp1f70xj3kzBUpYrA/C2FtULyK1MU5OxYRJMDeWDlgclJeFhsM7G/FHzU2fwrdZpgQlynXWPHXh0yvwMKiNRCxzi0/9Ap3cTLIOi29eUsur6xWFZkHj9LrfUhZu/6GzotSy6xch4JtbTs9fDO9OJ6/cK/kiX284nZ8SKvDaVM3a3t0tu/wkQRvfaqZEe1nIkcVfoYEd1APeGd5o0MBgXDPokybFoIQCpIUkzj7/AKBBuEG7JcuBbIYzr3YRXhO2lRBb4LhhmiM3YFip8PxlkjsTENbeygUjjZyIBfjpUTfaU8QV3pWueZUE5ur1J3vc6NzZBYeyYgd++ooClbhdMEa0DPfSCjBrqCWo0z3sQf1tdbj9wZIVFS0R09XJIhDgRs/cR9GGJ4GMwqPo4zOefJsmaPzbLn87sJvl8ZO+fKZf5ZB7CxTkqzuyavLm4cOGRIq9BawdCiYIr2yj5VfsInDewwalMmE0QH17VbulXwVcHpPX/TqoHa6PXzmyxjCumgejcQUTUVw6YyHE+H46fAXiU6ClJ+gkFHBFAiUjCgMVkaFXu67c4hKgIocnaCIq+8+1f4aTEYOlo5S/mpBKbjQB1drnBHBgoQOfx5ahv/Qf8xYMWIxV0uilv/YHPlwzLZ3GMRnmGZQmw/TzybQ9Ngv0XQ8YTZNEn12ayV3vz93/wqjpNWid0eWX4BMPY3p4X12LniST/QkqwEH53e3FnI9femJa+BTWLORfvsCKzi5KtnDmQthZmY3lcpcmhAvl9xqCnVebGeXVrJz20ScMqvT6RuTzLiMpvvHcjs3qaKftoBe5W/P5nt60gMbtAtQyDXHFa6yHg0MreJ0IKIzt2ouRI8Iu1h9csH+rF2UEWhnPy3Xuj7VKisr9+IdOSysj7cnWWqPIh3N/6Cz0hmLJ53KG+x0Z1NHgYWK5DMX5IT0uMnWdxRhPKSim3xyupPzTbYakXKM3gOdnZGuoyirdxxvOt0JK6MvQYWInB2JwJPxJ2rf6So/0xSvZGzc3V1V4ylvo0dxm+vu9nl8ygS8PfrHpjMVZ36to61yevOnpraKNuNN4wHGeE0Sz4SOuafcCG2C6uX8GXodxob7lfsTl+tCOZqcstJJhJM/xmOd4Xiyy+lQ+NdR7vS6LcFTisZOsbVihktzfByidkhrDPFIB08dtbaikIqrYozh8yZgDOPCpvOreKC1SWX9/Z7oYUg9JM42ecoTXfRPDL9i+EUoL9j2lf7jaJPXsrOdtKsETsGz5UESOKVZznxlbbWRWg2ebaRmg12N1C7Pr5Ha5sk1WsCUa+mtMVBxk7bYSyE0VpE4Wx5CexWJLoE+6fDQIXHdCzQnnKGzrs9rurvN5y56drnUyHiUqCnPnLmLgCV2tix0tlEAItZVFupqtAIvEo5aRvt1NCSDLU+2JosN2LLO9lFasNahQ1T50KFP6N9KTmKfSDpNKzEQEIdr38/gHJCl8L2HSsXWOdtEDM3ZinglYnpUyAFwO9VxM06O69dER02o1aPEdHahdhfVRoBgORWoLIfzXbVNxNbkOEcosOFgNHzmRKIzljxYrkUbDsLpSNi8cu0s8TGdCLekdeFXF35FGoQxINEMrNB5pTLpPP0O3KQjVzGx6zzt6jxdCfbvCDHMtCxN5piU01BnJbHWX5Psm8RRCkfD1FpHjESjEJsSWSOPUYPhSiFMkj3yEzrMgTit/bu28B1l1D6q4xSmEti6P5brv/4kaSL3HyPMD+1jlLP0EU2d6ixoCGBepJ1yfT7vazASDtgGpyMKORf71k3GTgXbEklOjW4L+8arz1/DiUOHjJ/qPo02BDHBrF3YjrxCZ4wW2roIBM3GkGlXTbPCfOk9bpn7npJ/KlbyTyQeeFVXR5tMgmTYkr57/N5fDKBoHXSQ2jvHotNhGnG+/BxyzLafDnNa+3dv0V7QK2GHDh2SffjcoxcPBqLBcCTQTAgkXEnMO3r6KtwSOBUx0Fc09N+/bTIsRlm8aU0Wim5wCFWV/vIyp2zvr53RkFtquWwx4cwwkWjnM6LAHh+TGWnX2ygUx6OojYeIi43WmNDCsGxZx+JAg81WZ770vS5l6W3wwCfq3QARhoFkITx8Ygygu7tw9J/5XDqToY+oLRBtDYf+YM7X/kZVJHL/rnaBmwmpKvxla8C+NPt9s+K4A/tO+kxbOBwpmPF+INwSAJlqCleGwpFk4E+feQ57K30Nnsq66pJATi/ya2nnF4a3IrtsYXdC8cAZp+48htl9CRfMPQS4sq25ojkW6iLhgUsdDeKqVJU/rH7QmOKxSOQPsU6tQfMYaUCp4LdfnvjDF18WBJ3QnMT/ntPMtKRs7SYWSb9r1MSLVtW0hPT7IkmMMe5pVUnl14e3EFo6KtvZmugP33+nNdkNlmgOEKI4qAO3whHXiOkhhs0IGubQyvbUaguzSX2hCRBb01s8jpKsJ/zc2j5fQpIUT9Jm/sZtcRvHXbf1ilD7jxnb9RqecdFkvWdiU4qpa/Z6CDgx00dib2ZoJLPw1Co4vktqp6GfNbU5WBQQGjUR/VFu0Beu0uBf5meeFhrCFVmkJLHjvHzGblvvrmSzi17pSF1UdBYAAUeTxGWV4eLnMIZ5sukgqqAGXn8uD0k8FAvUZnlfZOwAbWlC3zrq2p7DmIaA/N5t9PCexlpixAG/dwtQqsLUm9jWPTP9Rsu9fqul199g/bX9NkCfJ2EINWzXHp2AIrLEI7/vZDeyVaMqeeiQcc4/1zwu1YDlhDfp323ohGMmwQzn91EaBRHR3+phvqKhgmzC74zWGhU/epGvoiGbrHi685tiE7GrOLQ4CqHoYfy7nwRl8c93Ug3lli8RTTUQX0avGLmpRzBjqca/ERlLq9CMn782Wii3vkTU/QqNg85qbmg0XfSySCVDc/GOPkU0k07V74Jejbdmt122bvdUcwlLcCAUC1YCHCqJihDJP9JGZ8DZQR+FUDQeCEcTp+LhI6finEy7mDWQ7gCb+CPNgYaeTPxJfhA9DkUUQaY3SoI2YEc+/5YEuTideaeQ6HItfBqIg+MnKKqt6dCAl/KOsQYHcnXauWf23y7gp4/ZTtxxOO2qHrgv6rES2XKgCwq0BkS6kcNBXyxsFQruYQi08we42W9pNs2x2EmncZGt62nYQulLWoBSR2qYNR0XrZzmlCZ+2VEXbCxEBHqvb7t9CkTqPnD8VMMYPWobRtN2+q2d09UKdEqDJxNlZVLF9hJBnvyYsv0twVijZtHBIHiB5dGYi3a+cDbNHzAZojzmRJp/2S0wVoSGZHfXdOh9OyxH0T6LyIfMAgYfxjQiv/A0RKdDo4kUnQX6drhMzpgKennjGNHKHjL+UyxkS9RTIukoSENvSe2+17bMjDPUUNQUin6daI3TIT5BMw5EbKVMQyH6dSKQaIMDWCCEALxOjPYwxmzEYFEo3R7fRbOHplCBKRptoUCMt4VnkzHnOwAhcuSDQEG/wbcAROTILw8SKmr4fsbGsCMubltMJJD4Xym376ybI6HfE8X6kInr/lLGvFUbv+zU2QwsxpFtVPtFD4U+GIeKw6Lsx2IfxjehI9MkNJZoVpWNEEgowMFzEPMEk+AeaI1Q2BJLxHJ2uE1pUIKm/ObjQsqcOJUIS+WPDtqiD8Cw2239bTLcwX6t59pDDZgLx1ZpD0JeGr3kgCKa30YRqG1wdy0FlyX2HkRAgXJ4VkqBtlPN3d1SNJYMnz9eGYxFg4GkE+ui94YwAxi/JfoJ12gxbHBJvEyghBpYQRhGPV7jCQl6QeUKQvi0JxFlVDcdbJMyemnMX5ZQX894JIEC9kA53Ea5qm4sPVCoVCBRWo9SdKKl2aOixci3/YPFnGghNvmHDux8Ugc1XmxCdrJqsAXUl1ocjKhk1GXaQWKoThnW4b1RXBpUDBeqlMBWON5lAdjcGohUtNMKHyx6SS+fO1rPKOGKn+Vier/QE2p+ZcYASws8ISCxX+gJnvW+sSdoU4oFncCm6BYaVES3yLDEnrBVtFX6/3JwiTP/3NgSZ1znzpQQWeLMxwSWOCd9FYR+gJkKQj8ctNq/FLjCMqQq37JiZ4UopEIHhy3hYxC0RpxtxFGb49cov6C93mtGP3/dJ7TE/tYvXA25LfYGmJCRY9xAEKaTMyMBw9qsWKWEbilhOfo2s5AP9NOVRsPGOStAWAinJHjW4hldEGbR4h6h7MbSgwO5ARX3USIDwbRvdTM3+KhANbN/moATsdMIcUYSNp2WryPhDgL0L7t+G3JyqhUwABh57LSuiqHyLlQyA5H837VdzW8TRxS/569YeglpTfiouCSFHFBLT1C1vWDUQ+wkrqmJTexAGylSQgsOiSEE0UJIgFKS1lAJCxpIglEs9U8p2fX6xL/Q9zEzO7Petb3EHFDw7sybr7czb97vffR4JJITo8OFUUEFhIg0VcPSJGr4SfIrmjQMoKpKyNc9VNPTnIbsuRSDNvDN91JDqrlE02aVFS5W5DXssxAmRpVmwHOwjXlCCKfdINej9ipN1QtNsSl+oxLTrzwL4+xCOvfRcTbRYSMhDAaxXEFbnb8X7Ov/COPlK2X7+SL7FNVnK/Vnz9kk9N2bFVF3a8H5bdspXWvceoZR81fLzDfKErJ++6Ezd5MddJ1Scbe65oXgDOsba95CJj81kR4hzwEWQEzjTsWQgbodZDJe/WYMJIkXa5ATPBAk1SdE41S/pnhBrkTJTT3Vhe+mh0JVx+vDyheTy6V+RwjPUyh1dEr6rHngK9EeiARH8kOB/KvsRGFiOA0jBzkMw5z7Q/qx2DYJ/Zg6HyS9izMDTzvp2j/Z17aZ/eHEUDRharEWTYIQQoXGodRky4KJ9sRg6+VCTVerfOb9FgD2YDX/+UzQrcIX9zSfCeqcpCVmN9rN2WQsn3oa+6DpuKZFRjJz9DmSkTu+VObS3n0Sqnb9Gi3nD2gH3iMxoVDfoLVHhUPwHXsqkorJ/P4S3b9VT2G6sKlgHRM2Ls/di7l4J4BBnACDOAEG8baAARLOZka+YX2GMAWhkQ7z9oHrYGk6LgP0tTzU1/rYwlTBBuqrMmB65LKThV6h8zQpck43jd7BAHqWUKJyCcxvhjiySS5MCWdNo3YY+9NhcVZRx5vQFMEA2gRhEZ5EeHBYVkAOx775vlb1atDrj7QancLgGXEPjYkHoDFo9inKeQhKvBkK8cYVCMBQczFL2plaLdEaapMLo7GpRRBL4LeFH+HJ4UxUXEA4qKjvTJLp7tdGyu7gs/MLbjADn1bAsdmitKcXQRcQhROei6bw4roCKrT2Q21xzrAGGn73Z0jdQZ5fqhCHgdX8tXDayZJM22LP0X1hr3tpyA7rY25uq+1hhIS+zabeh0sK2ZTBJUim66eTNlDZRuD27PUJ2OSYDHmNeD/9HbAwfm3YMYRRE6PCT9kRD7WB6l0fuM4O2EDYqDF4bZ+h8hxS/4NRY5Ta0NOXo4BHGbYMueodw0Cj+wdxhiRjIN1SNhbYwuTeBPH2QnWLfrBYLdWfrUqSaE0FUbjOTLYpneiMKsnYSik+3QxhnEgXokHDMiaZjmEQkQ8AYiTTI4cYxaAWQmEMioaoYAzSZGBVIW7wxiz2Y0u/EWChPe+2fhGfWg7HfqG/Uedbn+rubyTa2JF+2CSr+e2GXD+WzEc+UXCavfMECHwAhhsjVRYSDz1EsBs+yGyMJAiqPBQBORsj5MxI2IGkDHECHzTLE/S0E4GCCu5dogiDg/2sPyZkih5PpjDXPZVNRFz2VFatOVTu/pJHE/7k1Crxj5eLschjgSLrSY7j1T5pA5ai657MPJ2cIKyMTAJPYDIzDNPAuGcM+h0Texv9la73cK1MnsIhQeV+EccRbpqHxBMK/fD1aD6GCczkQ0qRhoPBBhFQhWcyY6al28HlE6ip8wO8Xsrss9/FoMzpxDlxRZUMNyRqRkxpo198R6CTQo3MLQyRjZkRap5ecAoZfCWMwn6UgztFqDP8kWEuGU3E8JdYkY56Ck3WS0Em7j21RLBJEdZwyZlbqj+pubWi++iOvbmJ7po7v9RXNry4hxjvXnb0E6Sz9HbmslvZdBYX7avLHCbSrayzUhpzIt2o2H/8XK9edecvc0aExpMqR7nDWFgzs8Kh/2YJ6jo3ym5txToo0gFAefi/dCSHdsxYkbi+Uo14KUeZ+mhxYW1zeFcUgXqPW0coOgyGR3hR4wRomEwMui9LBib2u/Ceif0uDF3oH+dcfWZGNZwvmbdOHuIaPyYnsvn86SRid8Y6/bfy0nI3y87GAseg5GXard4Qy9E++Rw/4g5gSJHia3txCea9USzWb5ffzpQ4qFrhECVs41LXkQ9ezTsPZne3Vp27D917M/XqfcyFtfUnxjeTkaQpxYJuaf3vJr5b2XHXa85WhZx6S23YhzO22VfKMDpK5ye7w+kHkf85px/ixzQiLyWcLHoJVprnF/lxYX13+6797J6z+lDPe4h8eu1xY3nNOnzUwmgrc9v19TKwH3MvDBk7/tds40713ZsVoOIWnzae7HAixYP22lN7cU2kTuQci/BpNB4/ALL2letAqf77Bs6QordctV9s2auvyTKiFJXHzY+Vg80J0CMqI+DWMIT7wviAjyeiMUWrhcRH+BnSL7Gm7swdd2O7K2vK3+5u7b5TmnXmbtlrRQR9fl1mRAm2E9xd1ouNWXQyhxVpPHptz9d4IdyXr9zNCi8sFHPmX7o7O966RNl+eoTi5kc61McwrSjcj+BnjG1vYUKbTFV1EQHk0SBQiNxqNFQIdjclCEhUCLEBCQ2I/b1XjxHS60MDVGEK8bhnASlUcximUUhpfTA6r8udoS+kQErqDJHrrZDy2SmneBY4plSvkhU5pBRl9/I8/zhcj6YFVrUpNpRWm353WhvjFPX6pdSOamL0JaV+FuGXgutStX1GQPrmxZwOGBnKS9w5KT2FdE5Js+Tt09rFNIRJ2SVMrKfhXcaaaDrVyH49yO1usIdN2oO879ixDiZKOl3RLcBq2VdyrQvq6T6/ExuKdftC3OZM4XBE6a/RS76Fo5x1AC31ZS6/nzqrdYZqnRG8Dm19Zh0+gtMJBPC/OACftT9fhvKjZC8IXKt5BiFfBfoGWDCTnx6F63uPzzdAMgUIzkpVer4DAFubW71Bb+patwP/9FvCl4nP85hBLYjHmLd+GBVKcSg4nBulL4hmLMQG5OL4gYzQY+FxJ3Fw/y6NMALD+c1DhibZtd1q6qq2vUM/0NhU0hwwfsXMBgfMn9b04P9x8862mlYEAA==';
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
if (topWin.__eldBgm && topWin.__eldBgm.ver === 101 && doc.getElementById('eld-float-bgm') && doc.getElementById('eld-float-bgm-style')) {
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
'<span class="eld-btn" id="eld-ptheme-btn" title="正文美化主题一键循环（📍自动随地点/三红 → ⚜️金 → ✧紫 → ❄️蓝 → 🩸红 → ⚪关框）">📍</span>' +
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
  ptBtn.textContent=(cur==='auto'&&!la)?'🎨':m.ic;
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
ver: 101, toggle: togglePlay, next: nextTrack, openHandbook: openHandbook, closeHandbook: closeHandbook, destroy: destroy, resetPos: resetOrbPos,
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
if (old && old.getAttribute('data-v') === '7110') return;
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
['.eld-multi-coin', 'display:flex;flex-wrap:wrap;gap:4px;width:100%;margin-top:4px;'],
['.eld-mc-pill', 'display:inline-flex;align-items:center;gap:3px;font-size:9.5px;padding:1px 6px;border-radius:2px;cursor:pointer;line-height:1.45;white-space:nowrap;transition:filter .15s,transform .1s;user-select:none;'],
['.eld-mc-pill:hover', 'filter:brightness(1.18);'],
['.eld-mc-faith', 'background:linear-gradient(90deg,rgba(48,40,20,.9),rgba(32,27,15,.92));border:1px solid rgba(232,202,118,.52);color:#fff2cc;'],
['.eld-mc-red', 'background:linear-gradient(90deg,rgba(56,14,20,.9),rgba(34,10,14,.92));border:1px solid rgba(232,72,88,.55);color:#ffc4cc;'],
['.eld-mc-zero', 'opacity:.62;'],
['.eld-faith-pill', 'display:inline-flex;align-items:center;gap:3px;font-size:9.5px;padding:1px 6px;margin-left:4px;border-radius:2px;cursor:pointer;vertical-align:middle;line-height:1.45;white-space:nowrap;user-select:none;transition:filter .15s;'],
['.eld-faith-pill:hover', 'filter:brightness(1.2);'],
['#eld-pt-toast', 'position:fixed;bottom:58px;right:14px;z-index:2147483002;padding:6px 12px;border-radius:3px;background:rgba(16,13,10,.95);border:1px solid rgba(218,176,92,.65);color:#f7e8c0;font-size:11.5px;letter-spacing:.3px;box-shadow:0 4px 18px rgba(0,0,0,.6);pointer-events:none;opacity:0;transform:translateY(6px);transition:opacity .18s,transform .18s;'],
['#eld-pt-toast.show', 'opacity:1;transform:translateY(0);'],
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
['.eld-ac-prt', '--asbg:#0b1f24;--asbd:#3ea0b5;--afg:#c9f6ff;--asub:#7ec6d6;--abbg:#091418;--abbd:#255b69;--abl:#4ec4dc;--adiv:#183a44;--ak:#78b3c2;--arfg:#ffe082;--arbg:#1d2414;--atbg:#0d2128;--atbd:#214f5c;--abf:linear-gradient(90deg,#1f8a9c,#62e0f5);--abn:#bcebf5;--av:#cff5fc;--axbg:#071104;--axbd:#16333c;'],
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
cssEl.id = SID; cssEl.setAttribute('data-v', '7110');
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
map.pos_angel=['⚙️ 机械天使 · 伪附身与多灵体共鸣（V7.11.0 / 战斗 V3.19.0）',[
'<div class="dm-row"><strong>✨ 递减共鸣加成（至多 4 灵体 · 100%/50%/25%/15%）</strong><div>• <b>1/2/3/4 名机械天使</b>：战内临时 HP/MP 上限与全伤 <b>+15%/22.5%/26.2%/28.5%</b>｜额外减伤 <b>+8%/12%/14%/15.2%</b>｜受疗与克暗/恶魔伤 <b>+20%/30%/35%/38%</b>（零副作用）；<br>• 与灵体恶魔混居时双系常驻 <b>×0.80 内耗</b>，并中和恶魔 -15% 圣光痛击；硬上限防爆伤。</div></div>',
'<div class="dm-row"><strong>⏳ 72h 离体死线 × 三阶显形 × 60/80/100 合体技</strong><div>• 未附身 0 攻、不可见不可触且仅存 <b>72 小时</b>；附身后全方位继承宿主面板：<b>Lv.10–29</b> 短暂投影，<b>Lv.30+</b> 宿主身侧常驻肉身（好感 ≥60 可心念召唤/召回，远离百米拉回，战中每战替挡 1 次致死伤 50%）；<br>• 好感 <b>60/80/100</b> 解锁武器自适应【天使合体技】（+45%/75%/110% 伤＋圣盾/净化/圣愈；每灵体每战限 1 次，多灵体共享 1T 冷却）。</div></div>'
]];
map.pos_demon=['😈 灵体恶魔 · 伪附身与多灵体共鸣（V7.11.0 / 战斗 V3.19.0）',[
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
var _ELD_NPC_FAC={"赫卡蒂娅":"i","贝洛娜":"i","维尔加":"i","赛芙琳":"i","绯黛":"i","冥织":"i","烬灯":"i","莫莉亚":"i","灰笠":"i","刻尔维娅":"i","鸦瞳":"i","芙萝伦丝":"s","玛蒂尔达":"s","斯卡蕾特":"s","佩拉":"s","科琳娜":"s","奈丽雅":"s","阿米拉":"n","塔玛拉":"n","迦娜":"n","娜迪亚":"n","雅斯敏":"n","妮菲塔丽":"n","切莱丝特":"v","比安卡":"v","索蕾娅":"v","佩特拉":"v","缪琳":"v","洛蕾塔":"v","瓦妮莎":"v","珂赛特":"v","娜塔莎":"v","洛伦佐":"v","尼希尔":"m","蜜铃":"n","铃薇":"n","雪糯":"n","米霜":"n","青芽":"e","铃露":"e","空条馄饨":"d","莎拉":"m","娜娜":"d","小红":"d","艾拉丝":"d","艾莉希亚":"h","薇薇安":"h","蕾娜":"n","塞拉菲娜":"n","阿斯塔莉亚":"d","米娅":"d","卡琳娜":"d","莫甘娜":"m","贝阿朵莉丝":"m","莉莉姆":"m","赛西莉亚":"h","莫里斯":"h","莉莉安":"h","玛莎":"h","加雷斯":"h","菲奥娜":"h","露露":"h","卡蜜拉":"m","芙蕾雅":"m","丝缇娜":"m","巴尔萨泽":"m","希尔薇娅":"e","艾琳娜":"e","芙洛拉":"e","塞拉斯":"e","维多利亚":"d","巴克":"d","托比":"d","索林":"n","灰鼠":"n","克劳德":"n","露娜":"n","莉亚娜":"n","蕾欧娜":"n","巴顿":"n","奥菲莉亚":"h","伊莎贝拉":"h","莱拉":"h","可可":"n","芙兰卡":"n","艾薇琳":"h","奥萝拉":"e","诺薇娅":"n","夏洛特":"s","克洛伊":"h","塞壬娜":"s","帕芙":"s","萨菲拉":"m","希尔菲":"n","露蜜儿":"m","布蕾尔":"n","克蕾雅":"h","洛琳":"h","赛琳":"h","索菲亚":"h","诺拉":"h","绯莉娅":"d","莉薇娅":"d","雷娜塔":"d","塞薇拉":"m","瓦伦蒂娜":"m","梅菲丝":"m","芬里尔娅":"m","艾尔菲娜":"e","洛蕾莱":"s","掌柜白露":"n","绯夜":"n","希娅":"s","莉兹":"m","艾丝特尔":"d","爱茵莱斯特":"d","卡珊德拉":"h","格温多琳":"h","艾莉诺":"h","洛兰":"h","科莱特":"h","奥古斯都":"h","罗莎琳德":"n","温蒂":"n","蕾雯":"n","扎哈拉":"n","阿斯特丽德":"s","玛格达":"n","赫莲娜":"h","希尔达":"h","贝琳达":"h","玛琳娜":"s","阿黛尔":"h","瓦尔基娅":"m","西格莉德":"m","涅菲莉娅":"m","阿莱莎":"m","索兰雅":"d","瓦莱丽亚":"d","布伦希尔德":"d","赛蕾娜":"n","黛安娜":"h","塞西尔":"s","萝丝":"s","维拉":"n","瓦伦":"h","蕾蒂西亚":"m","芙蕾丝":"d","奥德里奇":"h","朱迪思":"h","克劳迪娅":"h","维奥莱特":"h","米拉贝尔":"h","米拉蕾娅":"s","维斯珀·暗潮":"m","巴博萨":"s","卡特琳娜":"s","潜渊老杰克":"s","卢克蕾齐娅":"m","老木匠汉克":"n","妮可拉":"m","希露":"h","菲尔":"e","露西娅":"h","奥蕾莉丝":"d","伊芙琳":"m","希尔芙":"e","塞莱斯蒂娅":"s","阿斯特拉":"n","米蕾娅":"h","贝拉":"h","修女艾玛":"h","梅琳":"n","琴音":"n","莉莉丝":"m","瑟琳娜":"m","维克托":"m","薇尔":"m","克拉拉":"h","老约翰":"s","霜翼":"d","莫瑞丝":"n","夜璃":"n","蕾拉妮":"n","蒂芙尼":"m","黛西":"m","布伦达":"n","雪绒":"n","风铃":"n","米露":"c","翠蔓":"n","赤璃":"m","希波吕忒":"n","米莉亚":"n","阿塔兰忒":"n","伊丽丝":"n","维蕾娜":"d","露米娜":"d","缇娅":"d","莓糖":"d","巴尔克":"d","绯晶":"d","珀光":"d","赤岩":"d","翠鳞":"m","汐雅":"m","糯糯":"m","玛格丽特":"h","克莱尔":"h","安洁":"h","佩妮":"h","叽咕":"n","洛蒂":"n","菲莉丝":"h","珊妮":"s","芷兰":"n","枫影":"n","露芽":"n","银枝":"n","粟米":"h","烈影":"h","白果":"h","小铛":"m","幽璃":"m","织月":"m","莹泡":"m","绯蕊":"n","晴羽":"n","沙琳":"n","星璃":"c","幽纱":"m","炽绒":"n","凛晶":"n","碎岩":"m","瑶瑶":"n","塞勒涅":"c","星岚":"c","璃月":"c","星遥":"c","绵朵":"c","绒雪":"c","诺克蒂娅":"d","菲雪":"d","伊瑟琳":"d","灵罗娃娃":"h","格温":"h","米莉":"h","雪莉":"d","烬翼":"d","卡洛琳":"s","玛拉基":"m","德拉科":"m","莫德":"m","艾玛":"h","白露":"n","汉克":"n","老杰克":"s","维斯珀":"m","泡芙":"s","小泡芙":"s","格雷":"n","艾斯特尔":"d","塞西莉亚":"h","赛勒涅":"c","赛壬娜":"s","赛拉菲娜":"n","赛拉斯":"e","赛西尔":"s","赛薇拉":"m","塞琳":"h","塞蕾娜":"n","希尔薇":"e","艾尔菲":"e","银枝婆婆":"n","阿瑶":"n","贝阿特丽丝":"m","维蕾娜·圣罗兰":"d","艾莉希亚·圣瓦伦丁":"h","奥蕾莉丝·蒂娜":"d","贝拉·冯·海因茨":"h","洛兰伯爵":"h","玛莎大婶":"h","大副老约翰":"s","珊瑚姬":"s","诺艾尔":"h","露丝卡":"d","薇奥拉":"e","汐琳":"s","瑟兰":"m","瑟莉丝":"d","法芙娜":"d","莫妮卡":"n","温妮":"h","格蕾塔":"s","艾米雅":"h","丝黛拉":"m","布兰琪":"h","奥莉薇亚":"e","伊索尔德":"h","凯瑟琳":"h","尤菲":"m","希尔瓦娜":"e","卡西娅":"m","海伦娜":"s","星汐":"c","阿丽亚":"c","维罗妮卡":"m","米洛拉":"s","艾尔莎":"n","伊莲娜":"n","绯雪圣礼使":"h","圣诞老人":"h","女圣诞老人":"h","莉薇":"e","塞拉菲尔":"c","奥蕾拉":"c","玛尔戈斯":"m","伊芙蕾":"m","克洛维斯":"m","维斯塔":"m","墨尔维斯":"m","卡拉":"m","阿撒托莉":"m","玛尔菲":"m","梅根":"h","花婆梅根":"h","麦饼摊阿婆":"h","鲍勃":"n","车夫鲍勃":"n","老车夫":"n","艾达":"h","卖花婆":"h","鹿裔卖花婆":"h","皮特":"h","鞋匠皮特":"h","老修鞋匠":"h","达伦":"h","码头工达伦":"h","里昂":"n","吟游诗人里昂":"n","阿杏":"s","渔娘阿杏":"s","老吉姆":"s","吉姆":"s","奥莉":"e","露西尔":"h","克里斯汀":"m","赫斯缇亚":"d","克莉丝塔":"d","雷欧妮":"d","阿芙罗拉":"d","伊格妮丝":"d","西尔维娜":"d","索拉娅":"d","莉丝贝特":"m","莫妮娅":"n","苏凝雪":"h","芭芭拉":"h","菲比":"h","珀蜜拉":"m","汐璃":"m","炽糖":"i","德丽莎":"h","达芙妮":"n","尤金妮娅":"h","帕梅拉":"n","罗薇娜":"e","卡门":"s","法蒂玛":"m","娜奥米":"s","莎乐美":"m","米涅瓦":"v","奥黛丽":"m","罗克珊娜":"m","蕾吉娜":"d","耶洗别":"i","苏茜":"m","Susie":"m","三红娘":"c","三红":"c","艾克西亚":"c","Exia":"c","飒牙":"m","荒原笑刃":"m","赭砂":"n","盐晶向导":"n","绛丝":"m","暗网巧织":"m","金爪":"m","金瞳鉴矿":"m","奥格娜":"m","巨釜烤娘":"m","乌尔莎":"n","暖绒祭祝":"n","沫儿":"m","蜜露凝晶":"m","岚苔":"e","雾叶调香":"e","奈莎":"m","骨殿守灯":"m","芬妮":"m","银鬃盾哨":"m","虹翎":"v","虹彩星羽":"v","赫拉":"i","熔炉犬匠":"i"};topWin.__eldNpcFac=_ELD_NPC_FAC;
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
var _ELD_P8_COMMIT='d99aa7951e9eeb620c278da82bb2976921428ef2';
var _ELD_PORTRAIT8_RM={"三红娘":4,"苏茜":2,"飒牙":2,"赭砂":2,"绛丝":2,"金爪":2,"奥格娜":2,"乌尔莎":2,"沫儿":2,"岚苔":2,"奈莎":2,"芬妮":2,"虹翎":2,"赫拉":2,"苏凝雪":2,"芭芭拉":2,"菲比":2,"珀蜜拉":2,"汐璃":2,"炽糖":2};
var _ELD_PORTRAIT8_ZIJI={"苏茜":2,"飒牙":2,"赭砂":2,"绛丝":2,"金爪":2,"奥格娜":2,"乌尔莎":2,"沫儿":2,"岚苔":2,"奈莎":2,"芬妮":2,"虹翎":2,"赫拉":2,"苏凝雪":2,"芭芭拉":2,"菲比":2,"珀蜜拉":2,"汐璃":2,"炽糖":2};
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
_eldRenderFaithBadge(card);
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
var _ELD_PORTRAIT_ALIAS={"凝雪":"苏凝雪","Florence":"芙萝伦丝","碧波领航员":"芙萝伦丝","Matilda":"玛蒂尔达","绯焰炮娘":"玛蒂尔达","Scarlett":"斯卡蕾特","黑帆魅影":"斯卡蕾特","Pella":"佩拉","珊瑚拾宝娘":"佩拉","Corinna":"科琳娜","蒸汽兔匠":"科琳娜","Nereia":"奈丽雅","浪涛吟唱者":"奈丽雅","Amira":"阿米拉","星井观星巫女":"阿米拉","Tamara":"塔玛拉","烈阳锻炉之狮":"塔玛拉","Janna":"迦娜","琥珀盐泉老板娘":"迦娜","Nadia":"娜迪亚","残帆毒蝎姬":"娜迪亚","Yasmin":"雅斯敏","丝路驼铃领队":"雅斯敏","Nefertari":"妮菲塔丽","沉沙守陵圣女":"妮菲塔丽","Lucille":"露西尔","圣银守誓者":"露西尔","Christine":"克里斯汀","绯烬女爵":"克里斯汀","流浪剑士巫妖":"尼希尔","晨露守铃娘":"蜜铃","巡原采盐娘":"铃薇","寒冰抱坛兔":"雪糯","冰窖守酒师":"米霜","橡果怪力妖精":"青芽","铃兰哭包药灵":"铃露","Nihil":"尼希尔","余生剑士":"尼希尔","Miling":"蜜铃","Lingwei":"铃薇","Xuenuo":"雪糯","Mishuang":"米霜","Qingya":"青芽","Linglu":"铃露","馄饨":"空条馄饨","Sarah":"莎拉","赤狼女王":"莎拉","Nana":"娜娜","小红":"娜娜","灵罗娃娃":"格温","艾玛":"修女艾玛","白露":"掌柜白露","汉克":"老木匠汉克","老杰克":"潜渊老杰克","维斯珀":"维斯珀·暗潮","泡芙":"帕芙","小泡芙":"帕芙","格雷":"灰鼠","艾斯特尔":"艾丝特尔","塞西莉亚":"赛西莉亚","赛勒涅":"塞勒涅","赛壬娜":"塞壬娜","赛拉菲娜":"塞拉菲娜","赛拉斯":"塞拉斯","赛西尔":"塞西尔","赛薇拉":"塞薇拉","塞琳":"赛琳","塞蕾娜":"赛蕾娜","希尔薇":"希尔薇娅","艾尔菲":"艾尔菲娜","银枝婆婆":"银枝","阿瑶":"瑶瑶","贝阿特丽丝":"贝阿朵莉丝","维蕾娜·圣罗兰":"维蕾娜","艾莉希亚·圣瓦伦丁":"艾莉希亚","奥蕾莉丝·蒂娜":"奥蕾莉丝","贝拉·冯·海因茨":"贝拉","洛兰伯爵":"洛兰","玛莎大婶":"玛莎","大副老约翰":"老约翰","珊瑚姬":"米拉蕾娅","绯雪圣礼使":"诺艾尔","圣诞老人":"诺艾尔","女圣诞老人":"诺艾尔","莉薇":"奥莉薇亚","奥莉":"奥莉薇亚","花婆梅根":"梅根","麦饼摊阿婆":"梅根","车夫鲍勃":"鲍勃","老车夫":"鲍勃","卖花婆":"艾达","鹿裔卖花婆":"艾达","鞋匠皮特":"皮特","老修鞋匠":"皮特","码头工达伦":"达伦","吟游诗人里昂":"里昂","渔娘阿杏":"阿杏","吉姆":"老吉姆","绯冠魅皇":"莉丝贝特","法莉谢尔":"莉丝贝特","赤狱女王":"赫卡蒂娅","赤曜焚冠":"赫卡蒂娅","黑曜大锻主":"维尔加","暗砂摆渡主":"冥织","星门大狱长":"刻尔维娅","审讯女官":"赛芙琳","绯伞女大公":"莫莉亚","赤冠圣焰":"赫斯缇亚","白雪圣咏":"克莉丝塔","黑曜圣雷":"雷欧妮","晨辉双圣":"阿芙罗拉","熔雷女爵":"伊格妮丝","极夜星冰":"西尔维娜","圣渊暗冕":"索拉娅","断骨债母":"莫妮娅","伪善白莲":"德丽莎","血账修女":"德丽莎","欺雪绿茶":"达芙妮","剥皮金丝雀":"尤金妮娅","坠崖笑鸦":"帕梅拉","枯叶疯精":"罗薇娜","赤海剥帆":"卡门","沙海榨水":"法蒂玛","溺歌暗礁":"娜奥米","黑蛛毒寡妇":"莎乐美","碎瓷毒娘":"米涅瓦","血浴屠爵":"奥黛丽","篡魂冰后":"罗克珊娜","暴虐赤鳞":"蕾吉娜","赤链焚魂":"耶洗别","Susie":"苏茜","三红":"三红娘","艾克西亚":"三红娘","Exia":"三红娘","能天使艾克西亚":"三红娘","荒原笑刃":"飒牙","盐晶向导":"赭砂","暗网巧织":"绛丝","金瞳鉴矿":"金爪","巨釜烤娘":"奥格娜","暖绒祭祝":"乌尔莎","蜜露凝晶":"沫儿","雾叶调香":"岚苔","骨殿守灯":"奈莎","银鬃盾哨":"芬妮","虹彩星羽":"虹翎","熔炉犬匠":"赫拉"};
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
var r8f=(r8===1&&_ELD_P8_NO1[canon])?(canon+'.webp'):(canon+'_'+r8+'.webp');
vs.push({id:'rm8:'+r8f,style:'rm',label:rLbl,urls:_eldMakeCdnUrls(_ELD_PORTRAIT8_RM_BASES,r8f)});
}
for(var z8=1;z8<=p8z;z8++){
var z8f=(z8===1&&_ELD_P8_NO1[canon])?(canon+'.webp'):(canon+'_'+z8+'.webp');
vs.push({id:'ziji8:'+z8f,style:'nai5b',label:'自己·新绘#'+z8,urls:_eldMakeCdnUrls(_ELD_PORTRAIT8_ZIJI_BASES,z8f)});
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
  var KEY='eld_prose_theme',LOC_KEY='eld_prose_loc_auto';
  var ORDER=['auto','gold','violet','frost','sanhong','off'];
  function get(){try{var v=topWin.localStorage.getItem(KEY)||'auto';return ORDER.indexOf(v)!==-1?v:'auto';}catch(e){return 'auto';}}
  function isLocAuto(){try{return topWin.localStorage.getItem(LOC_KEY)!=='0';}catch(e){return true;}}
  function refreshAll(){
    try{
      var chat=doc.getElementById('chat');
      if(chat)chat.querySelectorAll('.mes').forEach(function(m){applyProseFrame(m);});
      if(typeof topWin.__eldSyncPtBtn==='function')topWin.__eldSyncPtBtn();
    }catch(e){}
  }
  function set(v){
    try{topWin.localStorage.setItem(KEY,String(v||'auto'));}catch(e){}
    refreshAll();
  }
  function setLocAuto(on){
    try{topWin.localStorage.setItem(LOC_KEY,on?'1':'0');}catch(e){}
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
      var locs=doc.querySelectorAll('#chat .eld-sp-loc');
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
  return {get:get,set:set,cycle:cycle,isLocAuto:isLocAuto,setLocAuto:setLocAuto,detectLocTheme:detectLocTheme,getLatestLoc:getLatestLoc,getActiveLocLabel:getActiveLocLabel};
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
  var ptApi=topWin.__eldProseTheme;
  var pref=(ptApi&&ptApi.get())||'auto';
  if(pref==='off'||!doc.body.classList.contains('eld-prose-on')){
    txtEl.removeAttribute('data-eld-ptheme');
    var oh1=txtEl.querySelector(':scope > .eld-pt-head');if(oh1)oh1.remove();
    return;
  }
  var midAttr=mesEl.getAttribute('mesid'),mid=(midAttr!==null&&midAttr!=='')?parseInt(midAttr,10):-1;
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
if(doneEl&&doneEl.getAttribute('data-eld-pv')==='7110')return;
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
var doneMk=doc.createElement('span');doneMk.className='eld-prose-done';doneMk.setAttribute('data-eld-pv','7110');doneMk.style.display='none';txtEl.appendChild(doneMk);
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
  var CUR_VER=((topWin.__eldHotManifest&&topWin.__eldHotManifest.version)||(topWin.__eldManifest&&topWin.__eldManifest.version)||'7.11.0');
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
  function getTag(){var mf=getMf();return String((mf&&mf.tag)||'v7.11.0');}
  function getExpectVer(k){
    var mf=getMf();
    var mv=(mf&&mf.modules&&mf.modules[k]&&mf.modules[k].ver)||'';
    return String(mv||(mf&&mf.version)||'7.11.0');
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
      var ver=String((mf&&mf.version)||'7.11.0');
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
