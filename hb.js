/* @eld-ver:8.6.2 */
var MAP_ELDRAN_V7_COMMIT = '106f4692afea8549213c83d9000cbbe606e207b2';
var MAP_MIRRORS = [
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_ELDRAN_V7_COMMIT + '/maps/eldran_world_map_v7.webp',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_ELDRAN_V7_COMMIT + '/maps/eldran_world_map_v7.webp',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_ELDRAN_V7_COMMIT + '/maps/eldran_world_map_v7.webp',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/' + MAP_ELDRAN_V7_COMMIT + '/maps/eldran_world_map_v7.webp',
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/music-links@c9cddd373940744eb74690450d0744428c80daeb/eldran-world-map.png',
'/music/eldran-world-map.png'
];
var MAP_LOC_BASES = [
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/music-links@c9cddd373940744eb74690450d0744428c80daeb/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/music-links@c9cddd373940744eb74690450d0744428c80daeb/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/music-links@c9cddd373940744eb74690450d0744428c80daeb/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/music-links/c9cddd373940744eb74690450d0744428c80daeb/locations/'
];
var MAP_LOC_ALIAS = {"ven_blackswan_reef":"ven_shadow_alley","ven_jelly_atoll":"ven_sunken_ruins","sky_halo":"holy_cap","sky_keep":"cloud_keep","sky_rift":"rift_lake","sea_azure":"azure_port","sea_anchor":"silveranchor","sea_tidewind":"tidewind","sea_moon":"moonhook","sea_starbay":"starbay_main"};
var MAP_LOC_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["amber_post", "ash_outpost", "bell_meadow", "bld_alchemy_spire", "bld_azure_feast", "bld_bell_tree", "bld_bell_village", "bld_core_anvil", "bld_dawn_plaza", "bld_drg_forge", "bld_fairy_spring", "bld_frost_rice", "bld_gear_wheel", "bld_goldscale_hq", "bld_goldwheat_inn", "bld_grand_theater", "bld_graystone_market", "bld_healing_house", "bld_honey_gallery", "bld_inquisition", "bld_iron_shackle", "bld_knight_arena", "bld_lily_moss", "bld_mirage_tower", "bld_mirror_ice", "bld_oak_dewhall", "bld_pinecone_granary", "bld_rabbit_igloo", "bld_robul_guild", "bld_royal_library", "bld_salt_pavilion", "bld_shadow_alchemy", "bld_snow_brewery", "bld_star_library", "bld_star_sanctum", "bld_sunken_market", "bld_velvet_loom", "bone_wastes", "dream_abyss", "est_npc_blackreef", "est_npc_blackthorn", "est_npc_crystal", "est_npc_dawnwind", "est_npc_eveningwine", "est_npc_goldstar", "est_npc_goldwheat", "est_npc_ironoak", "est_npc_moonpigeon", "est_npc_quietbell", "est_npc_silverbridge", "est_npc_whitedew", "est_npc_whitelaw", "est_npc_whitelion", "glow_flower_valley", "harpy_cliff", "hot_spring_drg", "lily_fairy_glade", "mist_deer_valley", "moonlight_altar", "purple_mist_valley", "rotbone_hills", "sigh_outpost", "slime_cavern", "snow_rabbit_hollow", "sunken_temple", "wheat_bridge", "wonder_bloodtemple", "wonder_cathedral", "wonder_council", "wonder_dragonhall", "wonder_goldtower", "wonder_lighthouse", "wonder_starship","ice_canyon","frost_dome","dragon_nest","dragon_cliff","snow_post","thunder_step","red_court","dragon_city","silverfrost","anvil","frostiron","cloud_keep","holy_cap","aurelia","bell_city","whitestone","mirror_lake","velvet","oak_town","tidewind","moonhook","silveranchor","azure_port","starbay_main","amber_wine","whitedew_abbey","herb_village","lily_valley","windmill_town","freshscale","seabuckthorn","coldpine","mistpine","starfall_mine","birch_farm","robul","warcry","centaur_plain","chronos","arcadia","rift_lake","crimson_desert","star_well","redrock_lion","amber_salt","bone_gorge","world_tree","root_market","dark_palace","dark_forest","blood_castle","twilight_pass","snake_valley","sky_sat","sky_fall","sky_court","sky_thermal","sea_crimson","sea_wreck","sea_atoll","sea_mermaid","sea_fogreef","sea_brokenanchor","sea_tidewhisper","sea_sailbay","und_drow","und_crack","und_sewer","und_prison","und_temple","und_blood","abyss_canyon","dg_mossmine","dg_sluice","dg_sunspire","dg_frostlair","dg_starabyss","bld_broken_spear","bld_silver_bell","bld_broken_anchor","bld_bridge_inn","bld_shadow_lounge","bld_royal_palace","bld_grand_cathedral","bld_guild_hq","bld_magic_academy","bld_maid_manor","bld_dew_contract","bld_auction_hall","bld_ironthorn_prison","bld_gwen_shop","bld_rusty_key","bld_dwarf_forge","bld_palemoon_keep","bld_elf_throne","bld_obsidian_throne","bld_molten_hall","est_baron_west","est_viscount_mid","est_count_inner","est_holy_grant","est_holydk_fort","est_freehold","est_drg_cliff","est_drg_keep","est_blood_manor","est_shop_mid","est_guild_cross","est_ship_sloop","est_ship_brig","ven_grand_canal","ven_doge_plaza","ven_auction_house","ven_opera_house","ven_glass_island","ven_silver_harbor","ven_horizon_tower","ven_shadow_alley","ven_canal_villa","ven_sunken_ruins"]);
var MAP_SUB_BLDS = {"holy_cap":[{"id":"bld_royal_palace","ic":"👑","n":"圣辉皇宫","sub":"内城西峰 · 圣辉皇宫与蔷薇御花园（伊莎贝拉/莱拉）"},{"id":"bld_grand_cathedral","ic":"⛪","n":"大圣堂中枢","sub":"内城东峰 · 圣母寝殿与白百合禁区（艾莉希亚/奥菲莉亚/赛西莉亚）"},{"id":"bld_guild_hq","ic":"⚔️","n":"协会总署","sub":"下城外郭 · 冒险者协会总署星盘母殿（温蒂）"},{"id":"bld_magic_academy","ic":"🔮","n":"魔导学院","sub":"中城西台 · 皇家魔导学院与星象魔导塔（索菲亚/米拉贝尔）"},{"id":"bld_maid_manor","ic":"🫖","n":"女仆公馆","sub":"中城东附楼 · 白石专属女仆公馆（玛格丽特/克莱尔）"},{"id":"bld_dew_contract","ic":"📜","n":"晨露契约所","sub":"下城外环 · 晨露自愿契约所（安洁/佩妮）"},{"id":"bld_auction_hall","ic":"⚖️","n":"鎏金拍卖行","sub":"金秤大道 · 帝国皇家商会总行与鎏金穹顶拍卖场"},{"id":"bld_ironthorn_prison","ic":"⛓️","n":"铁棘塔","sub":"圣火港南孤礁 · 帝国铁棘塔海崖重刑狱（卡珊德拉/米蕾娅）"},{"id":"bld_gwen_shop","ic":"🍰","n":"莓霜针线屋","sub":"常春藤学者巷 · 灵罗娃娃裁缝甜品屋（格温）"},{"id":"bld_silver_bell","ic":"🔔","n":"银铃旅店","sub":"白石工坊街 · 玛莎大婶的三层石木旅店（玛莎/温妮/奥莉薇亚）"},{"id":"est_holy_grant","ic":"✨","n":"白百合圣赐庄园","sub":"玩家私产 · 圣都内环外缘圣赐庄园（圣辉堡/科莱特）"},{"id":"bld_dawn_plaza","ic":"🔔","n":"晨曦广场","sub":"下城外郭 · 青铜钟楼与白荆棘圣像（莫里斯/露西尔/奥蕾拉）"},{"id":"bld_healing_house","ic":"🏥","n":"圣都施疗院","sub":"大圣堂东侧 · 白百合救济院（赛西莉亚/莉莉安）"},{"id":"bld_inquisition","ic":"⚖️","n":"审判庭驻所","sub":"广场西侧 · 审判庭外围驻所（薇薇安）"},{"id":"bld_goldscale_hq","ic":"💰","n":"金秤大道总行","sub":"下城东西轴 · 万国金秤大道与帝国皇家商会总行"},{"id":"bld_knight_arena","ic":"🛡️","n":"圣银演武场","sub":"中城东侧 · 圣银骑士团演武场（莱拉）"},{"id":"bld_grand_theater","ic":"🎭","n":"圣火湾大剧场","sub":"临海悬崖 · 圣火湾大剧场"},{"id":"bld_royal_library","ic":"📚","n":"皇家大图书馆","sub":"中城学者巷 · 皇家大图书馆与夜宴沙龙"},{"id":"bld_sunken_market","ic":"🕳️","n":"沉钟暗市","sub":"排水道南段 · 圣都唯一地下黑市"},{"id":"est_npc_blackthorn","ic":"🖤","n":"黑荆棘巡礼庄园","sub":"名门封地 · 薇薇安圣赐庄园"},{"id":"est_npc_whitelaw","ic":"⚖️","n":"白石天平庄园","sub":"名门封地 · 奥古斯都伯爵封地"},{"id":"est_npc_moonpigeon","ic":"🕊️","n":"月影白鸽小筑","sub":"名门封地 · 赛琳中城圣赐邸宅"},{"id":"est_npc_quietbell","ic":"🎐","n":"静铃符文小庄","sub":"名门封地 · 诺拉圣赐溪畔庄园"},{"id":"est_npc_blackreef","ic":"🌊","n":"黑礁海崖庄园","sub":"名门封地 · 卡珊德拉侯爵海岸庄园"},{"id":"est_sdc_red","ic":"🔥","n":"赤焰圣冠庄园","sub":"帝都圣龙庄园 · 赫斯缇亚（单脉炽焰红·圣都东崖岬角）"},{"id":"est_sdc_white","ic":"❄️","n":"寒晶白鸽圣庄","sub":"帝都圣龙庄园 · 克莉丝塔（单脉霜雪白·圣都北麓高坪）"},{"id":"est_sdc_black","ic":"⚡","n":"雷曜黑石圣庄","sub":"帝都圣龙庄园 · 雷欧妮（单脉暗雷黑·圣都西北玄岩丘）"},{"id":"est_sdc_frostfire","ic":"✨","n":"辉金霜焰圣苑","sub":"帝都圣龙庄园 · 阿芙罗拉（双脉辉金霜焰·圣都东北白玉半岛）"},{"id":"est_sdc_thunderfire","ic":"🌋","n":"熔穹圣雷堡庄","sub":"帝都圣龙庄园 · 伊格妮丝（双脉雷炎熔穹·圣都东东南白垩海崖）"},{"id":"est_sdc_frostbolt","ic":"🌌","n":"极夜冰雷圣邸","sub":"帝都圣龙庄园 · 西尔维娜（双脉极夜冰雷·圣都西南星辉林坡）"},{"id":"est_sdc_abyss","ic":"🖤","n":"圣渊黑玫庄园","sub":"帝都圣龙庄园 · 索拉娅（深渊魔龙·圣都南郊黑岩幽谷）"},{"id":"bld_lily_orphanage","ic":"🕊️","n":"白百合孤儿院（慈幼所）","sub":"圣都下城 · 院长特蕾莎/大姐姐格蕾丝/修女艾玛 · 领养五位18岁少女"},{"id":"bld_four_bureaus","ic":"🏛️","n":"圣都中城·四大官署","sub":"白石市政厅旁 · 检控/度支/典仪/审计官署（朱迪思/克劳迪娅/维奥莱特/米拉贝尔）"}],"robul":[{"id":"bld_broken_spear","ic":"🍺","n":"断矛酒馆","sub":"罗布尔中心 · 佣兵与情报集散酒馆（塞拉菲娜/莫妮卡/梅琳/布兰琪）"},{"id":"bld_dwarf_forge","ic":"⚒️","n":"矮人锻造坊","sub":"黑炉街 · 铜须索林矮人铁匠铺（索林/艾尔莎）"},{"id":"bld_rusty_key","ic":"🗝️","n":"锈钥匙黑市","sub":"黑炉街后巷地下溶洞 · 地下黑市暗巷（格雷/维拉/莉莉姆/瑟兰）"},{"id":"est_freehold","ic":"🏕️","n":"灰风自由寨","sub":"玩家私产 · 罗布尔西侧化外灰风自由自治领（零皇室税）"},{"id":"est_guild_cross","ic":"💰","n":"鎏金驼铃商行","sub":"玩家私产 · 跨陆二阶商行总号与武装商队"},{"id":"bld_iron_shackle","ic":"⛓️","n":"铁枷奴隶场","sub":"南门泥街 · 法外灰色奴隶场（克劳德/露娜）"},{"id":"bld_robul_guild","ic":"⚔️","n":"罗布尔协会","sub":"主街北侧 · 冒险者协会大厅与觉醒星盘（蕾娜）"},{"id":"bld_graystone_market","ic":"🧺","n":"灰石百族杂货市","sub":"酒馆与黑炉街间 · 露天百族易货大市（叽咕/洛蒂）"}],"tidewind":[{"id":"bld_broken_anchor","ic":"⚓","n":"断锚酒馆","sub":"潮风港南岸码头 · 断锚水手酒馆（格蕾塔）"}],"sea_tidewind":[{"id":"bld_broken_anchor","ic":"⚓","n":"断锚酒馆","sub":"潮风港南岸码头 · 断锚水手酒馆（格蕾塔）"}],"mirror_lake":[{"id":"bld_bridge_inn","ic":"🌉","n":"桥头旅店","sub":"银溪渡七孔青石拱桥畔 · 中环水陆大驿（艾米雅/烈影）"},{"id":"est_viscount_mid","ic":"🏰","n":"银溪子爵庄园","sub":"玩家私产 · 中环银溪南岸子爵商道庄园（牧场酒坊/科莱特）"},{"id":"est_shop_mid","ic":"⚖️","n":"金穗微风商行","sub":"玩家私产 · 中环银溪渡黄金商道铺面与车马行"},{"id":"est_npc_silverbridge","ic":"🌉","n":"银桥伯爵河谷堡","sub":"名门封地 · 洛兰伯爵河谷堡"}],"dark_palace":[{"id":"bld_obsidian_throne","ic":"👑","n":"绯月王座厅","sub":"黑曜魔宫主殿 · 永夜女魔王权座（莫甘娜/贝阿朵莉丝/塞薇拉）"},{"id":"bld_shadow_lounge","ic":"🍸","n":"暗影酒廊","sub":"夜宴王都暗影集市 · 星月暗影酒廊（丝黛拉）"},{"id":"bld_shadow_alchemy","ic":"🧪","n":"暗影炼金坊","sub":"暗影集市 · 巴尔萨泽暗影炼金工坊"}],"blood_castle":[{"id":"bld_palemoon_keep","ic":"🌙","n":"苍月孤堡","sub":"血雾带南崖 · 苍白蔷薇哥特孤堡（蕾蒂西亚）"},{"id":"est_blood_manor","ic":"🦇","n":"绯雾暗夜血堡","sub":"玩家私产 · 永夜血雾带绯雾暗夜庄园与地下血窖"},{"id":"purple_mist_valley","ic":"💜","n":"紫雾幻谷","sub":"魅魔族原生领地与夜昙幻梦汤屋（梅菲丝/蒂芙尼）"},{"id":"dream_abyss","ic":"🌌","n":"裂梦迷渊","sub":"紫雾幻谷深层梦魇圣地（幽璃）"}],"world_tree":[{"id":"bld_elf_throne","ic":"🌿","n":"树冠王庭","sub":"世界神树树冠 · 银叶王座仙境（希尔薇娅）"},{"id":"moonlight_altar","ic":"🌙","n":"月光祭坛与生命泉眼","sub":"圣泉疗愈净化圣所（芙洛拉）"},{"id":"sigh_outpost","ic":"🏹","n":"叹息古林哨所","sub":"高原北缘树冠箭楼防线（艾琳娜）"}],"red_court":[{"id":"bld_molten_hall","ic":"🔥","n":"熔金殿堂","sub":"赤焰王庭主宫 · 赤金龙柱与雪域玫瑰露台（阿斯塔莉亚/艾拉丝/维多利亚）"}],"oak_town":[{"id":"est_baron_west","ic":"🏰","n":"晨露男爵庄园","sub":"玩家私产 · 西境开拓带晨露领白石男爵庄园（麦田/科莱特）"},{"id":"bld_goldwheat_inn","ic":"🍺","n":"金麦穗酒馆","sub":"十字广场 · 农贸早市与犬裔看板娘菲奥娜"},{"id":"est_npc_ironoak","ic":"🛡️","n":"铁橡男爵庄园","sub":"名门封地 · 加雷斯男爵边防封地"},{"id":"est_npc_dawnwind","ic":"🏹","n":"晨风羽箭猎庄","sub":"名门封地 · 洛琳圣赐猎庄"}],"bell_city":[{"id":"est_count_inner","ic":"👑","n":"紫薇伯爵庄园","sub":"玩家私产 · 内环腹地紫薇晴坡伯爵大庄园（葡萄园战马场/科莱特）"},{"id":"est_npc_goldwheat","ic":"👑","n":"金穗白玉公爵堡","sub":"名门封地 · 格温多琳公爵大领"},{"id":"est_npc_eveningwine","ic":"🍇","n":"月光晚风庄园","sub":"名门封地 · 艾莉诺子爵酒乡领地"}],"frostiron":[{"id":"est_holydk_fort","ic":"🐉","n":"圣焰龙堡大领","sub":"玩家私产 · 北线霜铁战略级圣焰龙堡大领（圣·龙骑士专属）"},{"id":"est_npc_whitelion","ic":"🦁","n":"白狮曙光堡庄","sub":"名门封地 · 克蕾雅北境圣赐堡庄"}],"snow_post":[{"id":"est_drg_cliff","ic":"🐉","n":"霜焰悬崖栖巢","sub":"玩家私产 · 极北雪线南崖一阶悬崖龙巢与地热灵泉"}],"dragon_city":[{"id":"est_drg_keep","ic":"🐉","n":"赤曜秘窟龙堡","sub":"玩家私产 · 赤焰王庭与龙脊王城南崖二阶秘窟龙堡"},{"id":"bld_drg_forge","ic":"🔥","n":"地热锻造坊","sub":"城西火山槽 · 巴克龙血锻造坊与万翼栖廊"},{"id":"hot_spring_drg","ic":"♨️","n":"炽泉栖谷","sub":"龙脊王城东北 · 巨龙熔泉露天大浴池（芙蕾丝）"}],"silveranchor":[{"id":"est_ship_sloop","ic":"⚓","n":"星帆号快船","sub":"玩家私产 · 银锚湾单桅武装快船（12船员·2门火炮）"},{"id":"est_ship_brig","ic":"⚓","n":"破浪号商船","sub":"玩家私产 · 银锚湾双桅武装商船（30船员·6门火炮）"}],"sea_anchor":[{"id":"est_ship_sloop","ic":"⚓","n":"星帆号快船","sub":"玩家私产 · 东海单桅武装快船（12船员·2门火炮）"},{"id":"est_ship_brig","ic":"⚓","n":"破浪号商船","sub":"玩家私产 · 东海双桅武装商船（30船员·6门火炮）"}],"crimson_desert":[{"id":"bld_mirage_tower","ic":"🏮","n":"赤狐幻蜃楼","sub":"千帆沙港 · 绯夜掌管的沙海奇幻高楼"}],"anvil":[{"id":"bld_core_anvil","ic":"⚒️","n":"地心天砧大熔炉","sub":"铁砧堡腹地 · 矮人锻造圣地奇观"}],"arcadia":[{"id":"bld_star_library","ic":"✨","n":"星辉大书库","sub":"阿卡迪亚中心 · 星辉秘塔与附魔铭文公会"}],"chronos":[{"id":"bld_gear_wheel","ic":"⚙️","n":"星轨巨轮工坊","sub":"科洛诺斯广场 · 魔导机械巨轮与蒸汽船坞"}],"aurelia":[{"id":"bld_alchemy_spire","ic":"🧪","n":"琉璃炼金圣塔","sub":"奥蕾莉亚核心 · 七彩琉璃圣塔与温泉温室"},{"id":"est_npc_crystal","ic":"💎","n":"琉璃泉庄园","sub":"名门封地 · 艾薇琳伯爵温泉庄园"},{"id":"est_npc_goldstar","ic":"🌟","n":"曜金星辉庄园","sub":"名门封地 · 索菲亚圣赐学术庄园"}],"velvet":[{"id":"bld_velvet_loom","ic":"🧵","n":"华服圣殿","sub":"维尔薇特核心 · 银梭纺都星绸织锦殿堂"}],"azure_port":[{"id":"bld_azure_feast","ic":"🍢","n":"饕餮渔火食街","sub":"蔚蓝港码头 · 东海料理之都美食长街"}],"sky_court":[{"id":"bld_star_sanctum","ic":"🌌","n":"星母圣殿内殿","sub":"星陨悬庭 · 星穹王座与星辉母池（塞勒涅）"}],"whitedew_abbey":[{"id":"est_npc_whitedew","ic":"🤍","n":"白露百合圣庄","sub":"名门封地 · 赛西莉亚圣女圣赐庄园"}],"bell_meadow":[{"id":"bld_bell_tree","ic":"🔔","n":"听风铃树","sub":"高原中央百米古樱神树 · 春末听风花孕圣地"},{"id":"bld_honey_gallery","ic":"🍯","n":"晒蜜玻璃廊","sub":"原木风栅与透明玻璃廊 · 盛放琥珀绯铃花蜜"},{"id":"bld_salt_pavilion","ic":"🧂","n":"岩盐石桌花亭","sub":"花海岔路口 · 以玫瑰岩盐换取花蜜的歇脚亭"},{"id":"bld_bell_village","ic":"🏡","n":"花藤角魔木屋","sub":"弯角木雕山墙木屋群与悬铃风车廊"}],"snow_rabbit_hollow":[{"id":"bld_mirror_ice","ic":"🧊","n":"寒镜蓝冰台","sub":"万年镜面平冰坡 · 换毛期雪兔趴冰散热冷床"},{"id":"bld_snow_brewery","ic":"🍶","n":"霜米冰窟酒坊","sub":"冰崖半地穴恒温酒窖 · 窖藏各年份雪兔酿"},{"id":"bld_frost_rice","ic":"🌾","n":"冰泉雪米梯田","sub":"微温冰眼梯田 · 种植晶莹寒霜雪米"},{"id":"bld_rabbit_igloo","ic":"🏠","n":"毛皮雪屋群","sub":"冰崖避风处 · 厚毛皮门帘雪兔圆顶雪舍"}],"lily_fairy_glade":[{"id":"bld_oak_dewhall","ic":"🌳","n":"巨橡树心集露厅","sub":"千年空心巨橡树内 · 水晶承露池与螺旋苔梯"},{"id":"bld_lily_moss","ic":"🌼","n":"铃兰晨露苔台","sub":"雪白铃兰厚苔林隙 · 妖精低空采露嬉戏台"},{"id":"bld_pinecone_granary","ic":"🌰","n":"树顶松果储粮屋","sub":"树冠顶端松果小屋与藤蔓吊桥 · 自然诞生灵地"},{"id":"bld_fairy_spring","ic":"💧","n":"萤火聚灵泉","sub":"幽谷灵泉与活体花苞藤亭"}],"root_market":[{"id":"glow_flower_valley","ic":"🌺","n":"荧光花谷","sub":"翡翠高原北麓 · 森妖花灵原生秘谷（翠蔓/绯蕊）"},{"id":"mist_deer_valley","ic":"🦌","n":"雾隐鹿谷","sub":"树根集市东北 · 鹿裔亚人温暖家园（芷兰/瑶瑶）"}],"snake_valley":[{"id":"bone_wastes","ic":"💀","n":"永眠骸骨荒原与冥府骨殿","sub":"亡灵国度与大巫妖栖所（幽纱）"},{"id":"bld_snake_spring","ic":"🐍","n":"盘蛇暖泉浅池","sub":"盘蛇温泉谷 · 硫磺翡翠暖泉与草药岩棚（萨菲拉/翠鳞/糯糯）"}],"twilight_pass":[{"id":"harpy_cliff","ic":"🪶","n":"风啸云崖与羽冠悬巢","sub":"哈比族悬崖家园"},{"id":"bld_wolf_camp","ic":"🐺","n":"魔狼战营与赤狼主帐","sub":"暮色峡谷前线 · 狼首战旗营盘（西格莉德/芙蕾雅/莎拉/芬妮）"}],"dark_forest":[{"id":"rotbone_hills","ic":"🪨","n":"腐骨地穴与灰岩丘陵","sub":"哥布林与豺狼人巢穴营地"},{"id":"bld_spider_palace","ic":"🕸️","n":"蛛网织命宫","sub":"黑暗森林树冠 · 阿剌克涅空中银丝宫殿与织坊（丝缇娜/织月/绛丝）"}],"dg_starabyss":[{"id":"slime_cavern","ic":"💧","n":"虹光钟乳溶洞","sub":"沉没星辉神殿地下 · 拟态史莱姆秘沼（露蜜儿）"}],"ven_grand_canal":[{"id":"ven_doge_plaza","ic":"🏛️","n":"圣星钟楼与总督广场","sub":"主岛北侧 · 白镜总督府与圣星钟楼（切莱丝特/佩特拉）"},{"id":"ven_auction_house","ic":"⚖️","n":"星镜跨洋大拍卖行","sub":"主岛西侧 · 双陆跨洋套利拍场与金行（瓦妮莎）"},{"id":"ven_opera_house","ic":"🎭","n":"镜海假面大歌剧院","sub":"运河交汇 · 巴洛克水上歌剧院（比安卡）"},{"id":"ven_canal_villa","ic":"🌹","n":"运河水阁与水上商馆","sub":"玩家私产 · 临运河双层白石私邸与跨洋货栈"},{"id":"ven_shadow_alley","ic":"🕯️","n":"锈铃水巷暗市","sub":"主岛西南 · 入夜沉潮暗阁黑市与黑天鹅夜船（比安卡/娜塔莎）"},{"id":"ven_blackswan_reef","ic":"🎲","n":"黑天鹅暗礁泊地","sub":"东南玄武岩暗礁 · 黑天鹅号赌船与合法假面决斗场（娜塔莎）"},{"id":"ven_jelly_atoll","ic":"🫧","n":"海月珊瑚环礁","sub":"西南荧光珊瑚浅湾 · 琉璃水母家园与星藻圣地（缪琳）"}],"star_well":[{"id":"bld_star_well_obs","ic":"🔭","n":"黄铜星盘观星井台","sub":"星月古井驿 · 赤狐夜茶听沙与井水占缘（阿米拉）"}],"redrock_lion":[{"id":"bld_lion_forge","ic":"🔥","n":"烈阳锻火坛与崖壁比武台","sub":"红岩狮垒 · 烈阳淬火礼与狮鹫驯兽场（塔玛拉/沙琳）"}],"amber_salt":[{"id":"bld_salt_baths","ic":"🧂","n":"七彩钙化盐池与玫瑰盐晒场","sub":"琥珀盐泉村 · 草药搓盐浴与海陆盐商棚（迦娜）"}],"bone_gorge":[{"id":"bld_bone_tavern","ic":"🦂","n":"巨兽肋骨残帆黑市酒馆","sub":"枯骨沙峡 · 赤蝎掷骨骰局与王陵密图（娜迪亚）"}],"inf_crimson_palace":[{"id":"bld_inf_arena","ic":"⚔️","n":"赤血斗技剧场","sub":"猩红悬宫 · 《赤曜血典》公开生死决斗与全城押注圣地（贝洛娜）"}],"inf_ash_citadel":[{"id":"bld_inf_bathhouse","ic":"♨️","n":"炭渊赤泉馆 · 焦骨炙酒坊","sub":"灰烬皇城 · 火山红泉灰浴、冰镇凝霜赤菌酿与下界百晓生（绯黛）"},{"id":"est_inf_manor","ic":"🏰","n":"灰烬黑曜公馆（下界私产）","sub":"灰烬皇城上层 · 自带私有红泉、冥渊锻炉与免疫失眠灼魂结界"},{"id":"bld_inf_forge","ic":"⚒️","n":"千炉铁坊·地核锻炉","sub":"灰烬皇城 · 唯一可锻【狱】神兵与修盾的百米火山巨炉（维尔加/赫拉）"}],"inf_ashen_ferry":[{"id":"bld_inf_ledger_hall","ic":"🏮","n":"往生账房 · 静默灯馆","sub":"暗砂渡口 · 亡魂入籍、低阶还阳委托与渡口安全休整客栈（冥织）"}],"purple_mist_valley":[{"id":"bld_phantom_study","ic":"📖","n":"魅影庄园主殿与书房","sub":"紫雾幻谷核心 · 梅菲丝政务厅与书房（梅菲丝/苏茜）"},{"id":"bld_nightbloom_spa","ic":"♨️","n":"夜昙幻梦汤屋与调香阁","sub":"紫雾幻谷暖泉坊 · 露天绯雾花汤与调香阁（蒂芙尼/黛西）"}],"bone_wastes":[{"id":"bld_bone_steles","ic":"🪦","n":"裂骨古碑林","sub":"永眠骸骨荒原深处 · 古代白骨祭碑与冥府骨殿外围（奈莎/幽纱）"}],"und_drow":[{"id":"bld_drow_council","ic":"🍄","n":"黑曜蕈城·主母议会殿","sub":"幽暗地渊核心 · 发光巨蕈尖塔与暗月织坊（莫瑞丝/夜璃）"}],"centaur_plain":[{"id":"bld_wind_ring_city","ic":"🏹","n":"万蹄风环都","sub":"苍风圣原王都 · 环状青铜风铃石城（希波吕忒/阿塔兰忒）"},{"id":"bld_wind_saddle","ic":"🐴","n":"风息圣泉与鞍铠圣坊","sub":"苍风圣原圣所 · 顶级青铜鞍铠与誓约织锦鞍坊（伊丽丝）"}],"mist_deer_valley":[{"id":"bld_deer_bath","ic":"🦌","n":"灵泉暖浴池与百草雾屋","sub":"雾隐鹿谷家园 · 蒸汽白桦灵泉与草药木屋（芷兰/瑶瑶/露芽）"}],"warcry":[{"id":"bld_warcry_arena","ic":"⚔️","n":"战歌角斗场","sub":"战歌原野霜蹄部落 · 巨石兽骨露天大角斗场（布蕾尔/奥格娜/乌尔莎）"}],"frost_dome":[{"id":"bld_frost_winery","ic":"🍷","n":"白龙花房酒坊","sub":"霜花暖穹内景 · 玻璃花穹雪莓酿酒坊（雪莉/爱茵莱斯特）"}],"sea_mermaid":[{"id":"bld_coral_tower","ic":"🪸","n":"千丈光珊瑚塔与潮音圣殿","sub":"海底人鱼宫殿核心 · 发光巨珊瑚圣塔（塞壬娜/洛蕾莱）"}],"inf_crimson_spores":[{"id":"bld_inf_spore_market","ic":"🍄","n":"红伞集·树冠菌市","sub":"绯伞菌都 · 暗红夜光巨菌树冠吊桥集市（莫莉亚）"}],"inf_obsidian_gate":[{"id":"bld_inf_gate_hall","ic":"⛓️","n":"黑曜星门海关大殿","sub":"焦铁要塞核心 · 跨界黑曜传送星门与禁离哨关（刻尔维娅）"}]};
function isLocImgOn(){
try{var v=topWin.localStorage.getItem('eld_vn_cdn');if(v==='0')return false;}catch(e){}
return true;
}
var MAP_LOC2_BASES = [
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-2@626695d8bf0e066b84de960be73967a5d9af6aed/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-2@626695d8bf0e066b84de960be73967a5d9af6aed/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-2@626695d8bf0e066b84de960be73967a5d9af6aed/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-2/626695d8bf0e066b84de960be73967a5d9af6aed/locations/'
];
var MAP_NIGHT2_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["bld_royal_palace","bld_grand_cathedral","bld_guild_hq","bld_magic_academy","bld_maid_manor","bld_dew_contract","bld_auction_hall","bld_ironthorn_prison","bld_gwen_shop","bld_silver_bell","bld_broken_spear","bld_dwarf_forge","bld_rusty_key","bld_broken_anchor","bld_bridge_inn","bld_obsidian_throne","bld_shadow_lounge","bld_palemoon_keep","bld_elf_throne","bld_molten_hall"]);
var MAP_VEN_COMMIT = '2a4d5ac23ecd63572a09b015742de4a6f4f7e945';
var MAP_V710_COMMIT = 'cdd703f58eddc1ed4c628d6ab652cbe2c939c0ea';
var MAP_V720_COMMIT = 'c8964200d64d21ce4faae2969c6fbe6b3f395947';
var MAP_V730_COMMIT = 'bc733588db1498cfa39e9400596be5258af57908';
var MAP_V730_LOC_BASES = [
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_V730_COMMIT + '/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_V730_COMMIT + '/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_V730_COMMIT + '/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/' + MAP_V730_COMMIT + '/locations/'
];
var MAP_V730_DAY_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["est_sdc_red","est_sdc_white","est_sdc_black","est_sdc_frostfire","est_sdc_thunderfire","est_sdc_frostbolt","est_sdc_abyss"]);
var MAP_V730_NIGHT_SET = MAP_V730_DAY_SET;
var MAP_V760_COMMIT = '6ace9bdfb00088d9a871beca5900426ae8461ecd';
var MAP_V760_LOC_BASES = (MAP_V760_COMMIT.indexOf('__') === 0) ? [] : [
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@' + MAP_V760_COMMIT + '/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@' + MAP_V760_COMMIT + '/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-7@' + MAP_V760_COMMIT + '/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-7/' + MAP_V760_COMMIT + '/locations/'
];
var MAP_V760_DAY_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["bld_phantom_study", "bld_nightbloom_spa", "bld_spider_palace", "bld_wolf_camp", "bld_snake_spring", "bld_bone_steles", "bld_drow_council", "bld_wind_ring_city", "bld_wind_saddle", "bld_deer_bath", "bld_warcry_arena", "bld_frost_winery", "bld_coral_tower", "bld_inf_forge", "bld_inf_spore_market", "bld_inf_gate_hall", "bld_lily_orphanage", "bld_four_bureaus"]);
var MAP_V760_NIGHT_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["bld_phantom_study", "bld_nightbloom_spa", "bld_spider_palace", "bld_wolf_camp", "bld_snake_spring", "bld_bone_steles", "bld_drow_council", "bld_wind_ring_city", "bld_wind_saddle", "bld_deer_bath", "bld_warcry_arena", "bld_frost_winery", "bld_coral_tower", "bld_inf_forge", "bld_inf_spore_market", "bld_inf_gate_hall", "bld_lily_orphanage", "bld_four_bureaus", "dark_palace", "dark_forest", "blood_castle", "twilight_pass", "purple_mist_valley", "dream_abyss", "bone_wastes", "bld_sunken_market", "abyss_canyon", "und_drow", "und_sewer", "sea_mermaid"]);

var MAP_INF_MIRRORS = [
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_V720_COMMIT + '/maps/inferno_map.webp',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_V720_COMMIT + '/maps/inferno_map.webp',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_V720_COMMIT + '/maps/inferno_map.webp',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/' + MAP_V720_COMMIT + '/maps/inferno_map.webp'
];
var MAP_V720_LOC_BASES = [
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_V720_COMMIT + '/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_V720_COMMIT + '/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_V720_COMMIT + '/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/' + MAP_V720_COMMIT + '/locations/'
];
var MAP_V720_DAY_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["inf_crimson_palace","inf_ash_citadel","inf_ashen_ferry","inf_crimson_spores","inf_gray_mycelium","inf_obsidian_gate","inf_basalt_abyss","inf_starfall_wastes","inf_magma_sea","inf_blood_bazaar","bld_inf_arena","bld_inf_bathhouse","bld_inf_ledger_hall","est_inf_manor"]);
var MAP_V720_NIGHT_SET = MAP_V720_DAY_SET;
var MAP_V710_LOC_BASES = (MAP_V710_COMMIT.indexOf('__') === 0) ? [] : [
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_V710_COMMIT + '/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_V710_COMMIT + '/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_V710_COMMIT + '/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/' + MAP_V710_COMMIT + '/locations/'
];
var MAP_V710_DAY_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["w_eldran","w_fogbelt","w_venizia","w_eastfog","ven_blackswan_reef","ven_jelly_atoll","dg_bloodcrypt","dg_goldtomb","dg_abyssal_trench","dg_celestial_vault","wonder_abyssalthrone","bld_star_well_obs","bld_lion_forge","bld_salt_baths","bld_bone_tavern","sky_halo","sky_rift","sea_anchor","sea_starbay","est_lair_cave","est_lair_citadel"]);
var MAP_V710_NIGHT_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["w_eldran","w_fogbelt","w_venizia","w_eastfog","ven_blackswan_reef","ven_jelly_atoll","wonder_abyssalthrone","bld_star_well_obs","bld_lion_forge","bld_salt_baths","bld_bone_tavern","sky_halo","sky_rift","sea_anchor","sea_starbay","est_lair_cave","est_lair_citadel"]);

var MAP_WORLD_MIRRORS = (MAP_VEN_COMMIT.indexOf('__') === 0) ? [] : [
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_VEN_COMMIT + '/maps/world_atlas_overview.webp',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_VEN_COMMIT + '/maps/world_atlas_overview.webp',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_VEN_COMMIT + '/maps/world_atlas_overview.webp',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/' + MAP_VEN_COMMIT + '/maps/world_atlas_overview.webp'
];
var MAP_VEN_MIRRORS = (MAP_VEN_COMMIT.indexOf('__') === 0) ? [] : [
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_VEN_COMMIT + '/maps/venizia_map.webp',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_VEN_COMMIT + '/maps/venizia_map.webp',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_VEN_COMMIT + '/maps/venizia_map.webp',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/' + MAP_VEN_COMMIT + '/maps/venizia_map.webp'
];
var MAP_VEN_LOC_BASES = (MAP_VEN_COMMIT.indexOf('__') === 0) ? [] : [
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_VEN_COMMIT + '/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_VEN_COMMIT + '/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@' + MAP_VEN_COMMIT + '/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/' + MAP_VEN_COMMIT + '/locations/'
];
var MAP_VEN_LOC_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["ven_grand_canal","ven_doge_plaza","ven_auction_house","ven_opera_house","ven_glass_island","ven_silver_harbor","ven_horizon_tower","ven_shadow_alley","ven_canal_villa","ven_sunken_ruins"]);

var MAP_LOC4_BASES = [
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@a662a00422d26196e0a5b602b60fd18abcf194bb/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@a662a00422d26196e0a5b602b60fd18abcf194bb/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-4@a662a00422d26196e0a5b602b60fd18abcf194bb/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-4/a662a00422d26196e0a5b602b60fd18abcf194bb/locations/'
];
var MAP_LOC4_DAY_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["amber_post", "ash_outpost", "bell_meadow", "bld_alchemy_spire", "bld_azure_feast", "bld_bell_tree", "bld_bell_village", "bld_core_anvil", "bld_dawn_plaza", "bld_drg_forge", "bld_fairy_spring", "bld_frost_rice", "bld_gear_wheel", "bld_goldscale_hq", "bld_goldwheat_inn", "bld_grand_theater", "bld_graystone_market", "bld_healing_house", "bld_honey_gallery", "bld_inquisition", "bld_iron_shackle", "bld_knight_arena", "bld_lily_moss", "bld_mirage_tower", "bld_mirror_ice", "bld_oak_dewhall", "bld_pinecone_granary", "bld_rabbit_igloo", "bld_robul_guild", "bld_royal_library", "bld_salt_pavilion", "bld_shadow_alchemy", "bld_snow_brewery", "bld_star_library", "bld_star_sanctum", "bld_sunken_market", "bld_velvet_loom", "bone_wastes", "dream_abyss", "est_npc_blackreef", "est_npc_blackthorn", "est_npc_crystal", "est_npc_dawnwind", "est_npc_eveningwine", "est_npc_goldstar", "est_npc_goldwheat", "est_npc_ironoak", "est_npc_moonpigeon", "est_npc_quietbell", "est_npc_silverbridge", "est_npc_whitedew", "est_npc_whitelaw", "est_npc_whitelion", "glow_flower_valley", "harpy_cliff", "hot_spring_drg", "lily_fairy_glade", "mist_deer_valley", "moonlight_altar", "purple_mist_valley", "rotbone_hills", "sigh_outpost", "slime_cavern", "snow_rabbit_hollow", "sunken_temple", "wheat_bridge", "wonder_bloodtemple", "wonder_cathedral", "wonder_council", "wonder_dragonhall", "wonder_goldtower", "wonder_lighthouse", "wonder_starship"]);
var MAP_NIGHT4_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["amber_post", "ash_outpost", "bell_meadow", "bld_alchemy_spire", "bld_azure_feast", "bld_bell_tree", "bld_bell_village", "bld_core_anvil", "bld_dawn_plaza", "bld_drg_forge", "bld_fairy_spring", "bld_frost_rice", "bld_gear_wheel", "bld_goldscale_hq", "bld_goldwheat_inn", "bld_grand_theater", "bld_graystone_market", "bld_healing_house", "bld_honey_gallery", "bld_inquisition", "bld_iron_shackle", "bld_knight_arena", "bld_lily_moss", "bld_mirage_tower", "bld_mirror_ice", "bld_oak_dewhall", "bld_pinecone_granary", "bld_rabbit_igloo", "bld_robul_guild", "bld_royal_library", "bld_salt_pavilion", "bld_snow_brewery", "bld_star_library", "bld_star_sanctum", "bld_velvet_loom", "est_npc_blackreef", "est_npc_blackthorn", "est_npc_crystal", "est_npc_dawnwind", "est_npc_eveningwine", "est_npc_goldstar", "est_npc_goldwheat", "est_npc_ironoak", "est_npc_moonpigeon", "est_npc_quietbell", "est_npc_silverbridge", "est_npc_whitedew", "est_npc_whitelaw", "est_npc_whitelion", "glow_flower_valley", "harpy_cliff", "hot_spring_drg", "lily_fairy_glade", "mist_deer_valley", "moonlight_altar", "rotbone_hills", "sigh_outpost", "snow_rabbit_hollow", "sunken_temple", "wheat_bridge", "wonder_cathedral", "wonder_council", "wonder_dragonhall", "wonder_goldtower", "wonder_lighthouse", "wonder_starship"]);
var MAP_LOC3_BASES = [
'https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5cafc9816b6a270855687a82d55bfa83ea582725/locations/',
'https://fastly.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5cafc9816b6a270855687a82d55bfa83ea582725/locations/',
'https://cdn.jsdelivr.net/gh/zihanzhang590-create/eldran-assets-3@5cafc9816b6a270855687a82d55bfa83ea582725/locations/',
'https://raw.githubusercontent.com/zihanzhang590-create/eldran-assets-3/5cafc9816b6a270855687a82d55bfa83ea582725/locations/'
];
var MAP_LOC3_DAY_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["star_well", "redrock_lion", "amber_salt", "bone_gorge"]);
var MAP_NIGHT3_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["star_well", "redrock_lion", "amber_salt", "bone_gorge", "est_baron_west", "est_viscount_mid", "est_count_inner", "est_holy_grant", "est_holydk_fort", "est_freehold", "est_drg_cliff", "est_drg_keep", "est_shop_mid", "est_guild_cross", "est_ship_sloop", "est_ship_brig"]);
var MAP_NIGHT_SET = (function(a){var m={};for(var i=0;i<a.length;i++)m[a[i]]=1;return m;})(["amber_post", "ash_outpost", "bell_meadow", "bld_alchemy_spire", "bld_azure_feast", "bld_bell_tree", "bld_bell_village", "bld_core_anvil", "bld_dawn_plaza", "bld_drg_forge", "bld_fairy_spring", "bld_frost_rice", "bld_gear_wheel", "bld_goldscale_hq", "bld_goldwheat_inn", "bld_grand_theater", "bld_graystone_market", "bld_healing_house", "bld_honey_gallery", "bld_inquisition", "bld_iron_shackle", "bld_knight_arena", "bld_lily_moss", "bld_mirage_tower", "bld_mirror_ice", "bld_oak_dewhall", "bld_pinecone_granary", "bld_rabbit_igloo", "bld_robul_guild", "bld_royal_library", "bld_salt_pavilion", "bld_snow_brewery", "bld_star_library", "bld_star_sanctum", "bld_velvet_loom", "est_npc_blackreef", "est_npc_blackthorn", "est_npc_crystal", "est_npc_dawnwind", "est_npc_eveningwine", "est_npc_goldstar", "est_npc_goldwheat", "est_npc_ironoak", "est_npc_moonpigeon", "est_npc_quietbell", "est_npc_silverbridge", "est_npc_whitedew", "est_npc_whitelaw", "est_npc_whitelion", "glow_flower_valley", "harpy_cliff", "hot_spring_drg", "lily_fairy_glade", "mist_deer_valley", "moonlight_altar", "rotbone_hills", "sigh_outpost", "snow_rabbit_hollow", "sunken_temple", "wheat_bridge", "wonder_cathedral", "wonder_council", "wonder_dragonhall", "wonder_goldtower", "wonder_lighthouse", "wonder_starship","star_well", "redrock_lion", "amber_salt", "bone_gorge", "est_baron_west", "est_viscount_mid", "est_count_inner", "est_holy_grant", "est_holydk_fort", "est_freehold", "est_drg_cliff", "est_drg_keep", "est_shop_mid", "est_guild_cross", "est_ship_sloop", "est_ship_brig","holy_cap","robul","oak_town","mirror_lake","bell_city","aurelia","arcadia","chronos","velvet","anvil","azure_port","freshscale","tidewind","moonhook","silveranchor","frostiron","silverfrost","dragon_city","crimson_desert","starbay_main","ice_canyon","frost_dome","dragon_nest","dragon_cliff","snow_post","thunder_step","red_court","cloud_keep","whitestone","amber_wine","whitedew_abbey","herb_village","lily_valley","windmill_town","seabuckthorn","coldpine","mistpine","starfall_mine","birch_farm","warcry","centaur_plain","rift_lake","world_tree","root_market","snake_valley","sky_court","sky_sat","sky_fall","sky_thermal","sea_crimson","sea_wreck","sea_atoll","sea_fogreef","sea_brokenanchor","sea_tidewhisper","sea_sailbay","bld_royal_palace","bld_grand_cathedral","bld_guild_hq","bld_magic_academy","bld_maid_manor","bld_dew_contract","bld_auction_hall","bld_ironthorn_prison","bld_gwen_shop","bld_silver_bell","bld_broken_spear","bld_dwarf_forge","bld_rusty_key","bld_broken_anchor","bld_bridge_inn","bld_obsidian_throne","bld_shadow_lounge","bld_palemoon_keep","bld_elf_throne","bld_molten_hall","ven_grand_canal","ven_doge_plaza","ven_auction_house","ven_opera_house","ven_glass_island","ven_silver_harbor","ven_horizon_tower","ven_shadow_alley","ven_canal_villa","ven_sunken_ruins"]);
function isMapNightTime(tStr){
if(typeof topWin.__eldIsNightTime==='function')return topWin.__eldIsNightTime(tStr);
var s=String(tStr||''),m=s.match(/(\d{1,2})\s*[:：]\s*\d{2}/);
if(m){var h=parseInt(m[1],10);return (h>=19||h<6);}
return /深夜|午夜|子夜|夜晚|入夜|星夜|月夜/.test(s);
}
function hasLocNightImg(ndId){
if(!ndId)return false;
if(MAP_V760_LOC_BASES.length&&MAP_V760_NIGHT_SET[ndId])return true;
if(MAP_V730_LOC_BASES.length&&MAP_V730_NIGHT_SET[ndId])return true;
if(MAP_V720_LOC_BASES.length&&MAP_V720_NIGHT_SET[ndId])return true;
if(MAP_V710_LOC_BASES.length&&MAP_V710_NIGHT_SET[ndId])return true;
var cid=MAP_LOC_ALIAS[ndId]||ndId;
return !!MAP_NIGHT_SET[cid];
}
function getLocImgUrls(ndId,wantNight){
if(!ndId||!isLocImgOn())return [];
var bIdx=(typeof topWin.__eldBestCdnIdx==='number'&&topWin.__eldBestCdnIdx>=0&&topWin.__eldBestCdnIdx<MAP_LOC_BASES.length)?topWin.__eldBestCdnIdx:0;
var order=[bIdx];for(var bi=0;bi<MAP_LOC_BASES.length;bi++){if(bi!==bIdx)order.push(bi);}
var out=[];
if(MAP_V760_LOC_BASES.length&&MAP_V760_DAY_SET[ndId]){
  if(wantNight&&MAP_V760_NIGHT_SET[ndId]){for(var n76=0;n76<order.length;n76++)out.push(MAP_V760_LOC_BASES[order[n76]]+ndId+'_night.webp');}
  for(var d76=0;d76<order.length;d76++)out.push(MAP_V760_LOC_BASES[order[d76]]+ndId+'.webp');
  return out;
}
if(wantNight&&MAP_V760_LOC_BASES.length&&MAP_V760_NIGHT_SET[ndId]){
  for(var n76b=0;n76b<order.length;n76b++)out.push(MAP_V760_LOC_BASES[order[n76b]]+ndId+'_night.webp');
}
if(MAP_V730_LOC_BASES.length&&MAP_V730_DAY_SET[ndId]){
if(wantNight&&MAP_V730_NIGHT_SET[ndId]){for(var n73=0;n73<order.length;n73++)out.push(MAP_V730_LOC_BASES[order[n73]]+ndId+'_night.webp');}
for(var d73=0;d73<order.length;d73++)out.push(MAP_V730_LOC_BASES[order[d73]]+ndId+'.webp');
return out;
}
if(MAP_V720_LOC_BASES.length&&MAP_V720_DAY_SET[ndId]){
if(wantNight&&MAP_V720_NIGHT_SET[ndId]){for(var n72=0;n72<order.length;n72++)out.push(MAP_V720_LOC_BASES[order[n72]]+ndId+'_night.webp');}
for(var d72=0;d72<order.length;d72++)out.push(MAP_V720_LOC_BASES[order[d72]]+ndId+'.webp');
return out;
}
if(MAP_V710_LOC_BASES.length&&MAP_V710_DAY_SET[ndId]){
if(wantNight&&MAP_V710_NIGHT_SET[ndId]){for(var n7=0;n7<order.length;n7++)out.push(MAP_V710_LOC_BASES[order[n7]]+ndId+'_night.webp');}
for(var d7=0;d7<order.length;d7++)out.push(MAP_V710_LOC_BASES[order[d7]]+ndId+'.webp');
return out;
}
var cid=MAP_LOC_ALIAS[ndId]||ndId;
if(!MAP_LOC_SET[cid])return [];
if(MAP_VEN_LOC_SET[cid]){if(!MAP_VEN_LOC_BASES.length)return [];if(wantNight){for(var vni=0;vni<order.length;vni++)out.push(MAP_VEN_LOC_BASES[order[vni]]+cid+'_night.webp');}for(var vdi=0;vdi<order.length;vdi++)out.push(MAP_VEN_LOC_BASES[order[vdi]]+cid+'.webp');return out;}
if(wantNight&&MAP_NIGHT_SET[cid]){var _nb=MAP_NIGHT4_SET[cid]?MAP_LOC4_BASES:(MAP_NIGHT3_SET[cid]?MAP_LOC3_BASES:(MAP_NIGHT2_SET[cid]?MAP_LOC2_BASES:MAP_LOC_BASES));for(var ni=0;ni<order.length;ni++)out.push(_nb[order[ni]]+cid+'_night.webp');}
var _db=MAP_LOC4_DAY_SET[cid]?MAP_LOC4_BASES:(MAP_LOC3_DAY_SET[cid]?MAP_LOC3_BASES:MAP_LOC_BASES);
for(var di=0;di<order.length;di++)out.push(_db[order[di]]+cid+'.webp');
return out;
}
function mapFacCode(f){
if(f==='人族')return 'h';if(f==='龙族')return 'd';if(f==='魔族'||f==='地渊')return 'm';
if(f==='精灵')return 'e';if(f==='海洋')return 's';if(f==='奇观')return 'c';if(f==='镜海')return 'v';return 'n';
}
var MAP_UI_META = {
ice_canyon:{sn:'冰晶峡谷',m:1,lp:'t'},frost_dome:{sn:'霜花暖穹',lp:'r'},dragon_nest:{sn:'炽光龙巢',lp:'t'},dragon_cliff:{sn:'陨龙圣崖',lp:'t'},abyss_canyon:{sn:'深渊峡谷',m:1,lp:'t'},
snow_post:{sn:'雪线哨站',lp:'b'},thunder_step:{sn:'雷鸣岩阶',lp:'t'},red_court:{sn:'赤焰王庭',m:1,lp:'t'},dragon_city:{sn:'龙脊王城',lp:'l'},
silverfrost:{sn:'银霜镇',lp:'l'},anvil:{sn:'铁砧堡',m:1,lp:'b'},frostiron:{sn:'霜铁要塞',lp:'r'},cloud_keep:{sn:'断云空堡',lp:'r'},
holy_cap:{sn:'圣都',m:1,lp:'r'},aurelia:{sn:'奥蕾莉亚',lp:'l'},bell_city:{sn:'晨钟城',lp:'b'},whitestone:{sn:'白石关',lp:'l'},
mirror_lake:{sn:'银溪渡',lp:'b'},velvet:{sn:'维尔薇特',lp:'b'},oak_town:{sn:'橡木镇',lp:'l'},tidewind:{sn:'潮风港',lp:'r'},
moonhook:{sn:'月钩岬',lp:'r'},silveranchor:{sn:'银锚湾',m:1,lp:'r'},azure_port:{sn:'蔚蓝港',m:1,lp:'r'},starbay_main:{sn:'碎星海湾',m:1,lp:'b'},robul:{sn:'罗布尔',m:1,lp:'b'},
amber_wine:{sn:'琥珀酿酒镇',lp:'r'},whitedew_abbey:{sn:'圣泉修道院',lp:'b'},herb_village:{sn:'药香村',lp:'l'},lily_valley:{sn:'铃兰村',lp:'t'},windmill_town:{sn:'风车牧羊镇',lp:'l'},freshscale:{sn:'鲜鳞湾',lp:'r'},seabuckthorn:{sn:'沙棘驿',lp:'b'},coldpine:{sn:'寒松堡',lp:'l'},mistpine:{sn:'雾松里',lp:'l'},starfall_mine:{sn:'落星矿镇',lp:'b'},birch_farm:{sn:'白桦农庄',lp:'l'},
warcry:{sn:'战歌原野',lp:'t'},centaur_plain:{sn:'苍风圣原',m:1,lp:'b'},chronos:{sn:'科洛诺斯',lp:'r'},arcadia:{sn:'阿卡迪亚',lp:'b'},
rift_lake:{sn:'天坠湖',m:1,lp:'b'},crimson_desert:{sn:'绯砂绿洲',m:1,lp:'r'},star_well:{sn:'星月古井驿',m:1,lp:'l'},redrock_lion:{sn:'红岩狮垒',m:1,lp:'l'},amber_salt:{sn:'琥珀盐泉村',m:1,lp:'b'},bone_gorge:{sn:'枯骨沙峡',lp:'t'},world_tree:{sn:'世界神树',m:1,lp:'l'},root_market:{sn:'树根集市',lp:'t'},
dark_palace:{sn:'夜宴王都',m:1,lp:'b'},dark_forest:{sn:'黑暗森林',lp:'t'},blood_castle:{sn:'绯月古堡',lp:'r'},twilight_pass:{sn:'暮色峡谷',lp:'r'},
snake_valley:{sn:'盘蛇谷',lp:'b'},
purple_mist_valley:{sn:'紫雾幻谷',m:1,lp:'l'},dream_abyss:{sn:'裂梦迷渊',lp:'b'},bone_wastes:{sn:'永眠骸骨荒原',m:1,lp:'b'},harpy_cliff:{sn:'风啸云崖',lp:'t'},rotbone_hills:{sn:'腐骨地穴',lp:'b'},mist_deer_valley:{sn:'雾隐鹿谷',m:1,lp:'r'},glow_flower_valley:{sn:'荧光花谷',lp:'l'},slime_cavern:{sn:'虹光溶洞',lp:'b'},

sky_court:{sn:'星陨悬庭',m:1,lp:'t'},sky_sat:{sn:'七浮岩',lp:'l'},sky_fall:{sn:'悬空天瀑',lp:'r'},sky_thermal:{sn:'龙域升流',m:1,lp:'t'},
sky_keep:{sn:'断云空坪',lp:'r'},sky_halo:{sn:'圣都光环',m:1,lp:'r'},sky_rift:{sn:'高空裂隙',m:1,lp:'b'},
sea_anchor:{sn:'银锚母港',m:1,lp:'l'},sea_tidewind:{sn:'潮风军港',lp:'l'},sea_moon:{sn:'月钩渔场',lp:'l'},sea_crimson:{sn:'赤礁黑港',m:1,lp:'t'},
sea_wreck:{sn:'沉船坟场',m:1,lp:'b'},sea_atoll:{sn:'星陨环礁',m:1,lp:'b'},sea_azure:{sn:'蔚蓝港',m:1,lp:'l'},sea_starbay:{sn:'碎星海湾',lp:'r'},sea_mermaid:{sn:'人鱼宫殿',m:1,lp:'b'},sea_fogreef:{sn:'沉雾黑礁湾',lp:'b'},sea_brokenanchor:{sn:'断锚流放岛',m:1,lp:'r'},sea_tidewhisper:{sn:'潮歌雾礁市',m:1,lp:'t'},sea_sailbay:{sn:'风帆荒湾',lp:'l'},
und_drow:{sn:'黑曜蕈城',m:1,lp:'b'},und_crack:{sn:'地裂暗道',lp:'r'},und_sewer:{sn:'圣都暗渠',m:1,lp:'l'},und_prison:{sn:'铁棘水牢',lp:'r'},
und_temple:{sn:'星辉裂隙',m:1,lp:'b'},und_blood:{sn:'绯雾暗渠',m:1,lp:'r'},
dg_mossmine:{sn:'一阶·苔石矿窟',m:1,lp:'t'},dg_sluice:{sn:'二阶·潮蚀水闸',m:1,lp:'l'},dg_sunspire:{sn:'三阶·炽沙碑廊',m:1,lp:'b'},dg_frostlair:{sn:'四阶·冰脊寒窟',m:1,lp:'t'},bell_meadow:{sn:'绯铃花海',lp:'b'},snow_rabbit_hollow:{sn:'寒镜雪洼',lp:'l'},lily_fairy_glade:{sn:'铃兰荫林',lp:'t'},
dg_starabyss:{sn:'五阶·星辉深渊',m:1,lp:'b'},
w_eldran:{sn:'🏰 艾尔德兰大陆',m:1,lp:'b'},w_fogbelt:{sn:'🌊 星蚀绝雾航道',m:1,lp:'t'},w_venizia:{sn:'🪞 镜海白城·维涅齐亚',m:1,lp:'b'},w_eastfog:{sn:'🌅 东方未知雾海',m:1,lp:'t'},
inf_crimson_palace:{sn:'👑 猩红悬宫·赤曜王庭',m:1,lp:'b'},inf_ash_citadel:{sn:'🔥 灰烬熔炉大城',m:1,lp:'b'},inf_ashen_ferry:{sn:'🏮 暗砂渡口·魂灯镇',m:1,lp:'t'},inf_crimson_spores:{sn:'🍄 绯伞菌都',m:1,lp:'b'},inf_gray_mycelium:{sn:'🌫️ 灰烬枯菌谷',m:1,lp:'r'},inf_obsidian_gate:{sn:'⛓️ 黑曜星门回廊',m:1,lp:'l'},inf_basalt_abyss:{sn:'⛏️ 玄武岩熔柱矿场',m:1,lp:'b'},inf_starfall_wastes:{sn:'☄️ 古星陨焦土',m:1,lp:'t'},inf_magma_sea:{sn:'🌋 熔岩暗海·焦铁浮岛',m:1,lp:'t'},inf_blood_bazaar:{sn:'🎭 无尽血契暗市',m:1,lp:'b'},
ven_grand_canal:{sn:'黄金拱桥大运河',m:1,lp:'t'},ven_doge_plaza:{sn:'圣星钟楼广场',m:1,lp:'t'},ven_auction_house:{sn:'星镜大拍卖行',m:1,lp:'l'},ven_opera_house:{sn:'假面大歌剧院',m:1,lp:'r'},
ven_canal_villa:{sn:'运河水阁私产',m:1,lp:'l'},ven_shadow_alley:{sn:'锈铃暗市',m:1,lp:'l'},ven_silver_harbor:{sn:'银雾西港',m:1,lp:'l'},ven_glass_island:{sn:'炽窑星琉璃岛',m:1,lp:'t'},
ven_horizon_tower:{sn:'望彼岸巨灯塔',m:1,lp:'r'},ven_blackswan_reef:{sn:'黑天鹅暗礁',m:1,lp:'r'},ven_jelly_atoll:{sn:'海月珊瑚环礁',m:1,lp:'l'},ven_sunken_ruins:{sn:'潮汐沉城遗迹',m:1,lp:'b'}
};
function getMapMirrorsByKey(mk){
if(mk==='world')return MAP_WORLD_MIRRORS;
if(mk==='venizia')return MAP_VEN_MIRRORS;
if(mk==='inferno')return MAP_INF_MIRRORS;
return MAP_MIRRORS;
}
function getMapBgState(mk){
var bag = topWin.__eldMapBgAll || (topWin.__eldMapBgAll = {});
if(!bag[mk]){
  if(mk==='eldran' && topWin.__eldMapBg) bag[mk] = topWin.__eldMapBg;
  else bag[mk] = {status:'idle', okUrl:'', idx:0, cbs:[]};
}
if(mk==='eldran') topWin.__eldMapBg = bag[mk];
return bag[mk];
}
function preloadMapByKey(mk, cb, forceRetry){
var mirrors = getMapMirrorsByKey(mk);
var st = getMapBgState(mk);
if (typeof cb === 'function' && st.cbs.indexOf(cb) === -1) st.cbs.push(cb);
if (forceRetry) { st.status = 'idle'; st.okUrl = ''; st.idx = 0; }
if (!mirrors || !mirrors.length) { st.status = 'offline'; st.okUrl = ''; var l0 = st.cbs.slice(); st.cbs = []; l0.forEach(function(fn){ try{ fn(st); }catch(e){} }); return; }
if (st.status === 'ok' && st.okUrl) { if (typeof cb === 'function') cb(st); return; }
if (st.status === 'loading') return;
st.status = 'loading';
function notifyAll(){ var list = st.cbs.slice(); st.cbs = []; list.forEach(function(fn){ try{ fn(st); }catch(e){} }); }
function tryIdx(i){
if (i >= mirrors.length) { st.status = 'fail'; notifyAll(); return; }
st.idx = i;
var url = mirrors[i], done = false;
var im = doc.createElement('img');
try { im.referrerPolicy = 'no-referrer'; } catch(e) {}
var tm = topWin.setTimeout(function(){ if (!done) { done = true; im.onload = im.onerror = null; tryIdx(i + 1); } }, 8500);
im.onload = function(){
if (done) return;
if (im.naturalWidth > 0) { done = true; clearTimeout(tm); st.status = 'ok'; st.okUrl = url; notifyAll(); }
else { done = true; clearTimeout(tm); tryIdx(i + 1); }
};
im.onerror = function(){ if (done) return; done = true; clearTimeout(tm); tryIdx(i + 1); };
im.src = url;
}
tryIdx(0);
}
function preloadEldMap(cb, forceRetry){ return preloadMapByKey('eldran', cb, forceRetry); }
// lazy: preload map image on demand
var MAP_LAYERS = [
{k:'main',t:'🌍 大陆全境',sub:'九大板块 · 六大工艺圣地 · 双线长城'},
{k:'sky',t:'☁️ 苍穹空域',sub:'星陨悬庭3000m · 龙域升流 · 白荆棘光环'},
{k:'sea',t:'⚓ 东海与深海',sub:'四大法外港 · 外海三秘境 · 碎星海湾 · 自由荒湾'},
{k:'under',t:'🕳️ 地渊与暗渠',sub:'黑曜蕈城 · 圣都排水道 · 星辉地下裂隙'},
{k:'dungeon',t:'🗝️ 九大地牢',sub:'一至九阶阶梯地下城（Lv.1–95+ 终局团本） · 三幕机关与首领试炼'},
{k:'world',t:'🌐 世界海图',sub:'三级世界总览 · 艾尔德兰 ↔ 星蚀航道 ↔ 镜海白城维涅齐亚 ↔ 未知东方雾海'},
{k:'venizia',t:'🪞 维涅齐亚',sub:'镜海自由群岛 · 昼夜双面水城 · 12 水陆节点与潮汐沉城'},
{k:'inferno',t:'🔥 炽渊炼狱',sub:'独立红黑里世界 · 炽潮/晦冥双态 · 10 节点（8:1折叠 · 仅死坠/六阶血狱古星门/双大师自建星门入狱 · 禁离铁律）'}
];
var MAP_FACT_COL = {
'龙族':'#e65100','人族':'#f0c960','魔族':'#b359d9','精灵':'#4caf50',
'中立':'#d9b56c','海洋':'#29b6f6','奇观':'#40c4ff','地渊':'#9575cd','地牢':'#ff7043','镜海':'#4dd0e1','炼狱':'#e53935','未知':'#ffd54f'
};
var MAP_NODES = [
{id:'ice_canyon',n:'冰晶峡谷',x:22.3,y:17.9,l:'main',f:'龙族',lv:'Lv.18–35',hub:'冰晶炼金/白龙领',npcs:'米娅、莉薇娅、凛晶、托比',goods:'万年不化寒霜冰块、高纯冰晶',note:'极北西段万年冰壁裂谷，极光结界塔所在。',kw:/冰晶峡谷|极光结界塔|冰晶矿脉|冰晶矿洞|白龙领|极夜冰雷秘谷/},
{id:'frost_dome',n:'霜花暖穹',x:26.5,y:19.2,l:'main',f:'龙族',lv:'Lv.12–28',hub:'白龙酿酒/原初炼金',npcs:'雪莉、爱茵莱斯特、莓糖、含光',goods:'极光雪莓酒、雪莓糕',note:'透明冰晶生态穹顶，零下三十度暴雪中的二十度花房村；前审判之手「白翼叛徒」含光亦静居于此。',kw:/霜花暖穹|极光玻璃村|幼龙托育苑|白龙酿酒花房|白龙家园/},
{id:'dragon_nest',n:'炽光龙巢',x:51.0,y:16.5,l:'main',f:'龙族',lv:'Lv.15–40',hub:'龙族孵育圣地',npcs:'缇娅、莓糖、巴尔克、绯晶、珀光',goods:'地热晶矿、野生龙蛋奇遇',note:'陨星孵育谷，纯血真龙与劣血亚龙卵生孵化圣地。',kw:/炽光龙巢|陨星孵育谷|龙巢暖崖|龙巢/},
{id:'dragon_cliff',n:'陨龙圣崖',x:44.8,y:14.5,l:'main',f:'龙族',lv:'Lv.30–90',hub:'太古龙语/觉醒试炼',npcs:'太古红龙老祖·奥蕾莉丝',goods:'太古龙语残卷',note:'极北最高精神圣地，亚龙Lv.30+觉醒纯血真龙试炼场。',kw:/陨龙圣崖|龙语石碑林|太古龙语/},
{id:'abyss_canyon',n:'深渊峡谷 · 堕落龙渊',x:34.5,y:12.8,l:'main',f:'龙族',lv:'Lv.50–90',hub:'永渊孤皇禁地 · 太古裂隙',npcs:'永渊孤皇·诺克蒂娅',goods:'深渊黑曜晶、永渊烬火石',note:'极北西中缘的无底黑曜裂谷，四百十二年前太古深渊裂隙爆发之地。深红黑焰与裂纹星辉封印长存，深渊堕落魔龙孤皇独守于此。',kw:/深渊峡谷|极北深渊裂谷|堕落龙渊|诺克蒂娅的龙巢/},
{id:'snow_post',n:'雪线哨站',x:43.5,y:24.5,l:'main',f:'龙族',lv:'Lv.16–38',hub:'黑曜堡垒前线',npcs:'布伦希尔德、卡琳娜、雷娜塔、托比、巴尔克',goods:'北境寒铁、霜狼皮',note:'极北龙族国境总关，纯血真龙畅行，无证外族严拦。',kw:/雪线哨站|黑曜堡垒|碎石谷|冻原霜火|霜焰悬崖栖巢|极北雪线南崖/},
{id:'thunder_step',n:'雷鸣岩阶',x:58.5,y:17.5,l:'main',f:'龙族',lv:'Lv.22–45',hub:'黑龙引雷淬兵',npcs:'暗雷黑龙战团',goods:'暴风麦酒、暗雷晶簇',note:'黑曜堡垒后方暗紫雷暴峡谷，龙脊斗技坑与豪饮营。',kw:/雷鸣岩阶|暴风豪饮营|龙脊斗技坑/},
{id:'red_court',n:'赤焰王庭',x:71.5,y:17.4,l:'main',f:'龙族',lv:'Lv.26–60',hub:'蒂娜皇室中枢',npcs:'阿斯塔莉亚、艾拉丝、维多利亚、绯莉娅、索兰雅',goods:'熔岩暖玉、皇室红莲蜜',note:'活火山与黑曜山交汇处的龙族最高皇宫，建有雪域红玫瑰露台。',kw:/赤焰王庭|熔金殿堂|龙眠黑曜宫|火山熔岩带|玫瑰露台|蒂娜皇室|雷炎熔岩裂谷|极北荒崖/},
{id:'dragon_city',n:'龙脊王城',x:67.2,y:20.5,l:'main',f:'龙族',lv:'Lv.20–45',hub:'地热锻造(原初轨)',npcs:'巴克、瓦莱丽亚、芙蕾丝、炽绒、绯晶',goods:'火山炙烤龙兽肉干、龙锻鉴宝镜',note:'双尺度立体龙城，含万翼栖廊、鎏金宝窟、炽泉栖谷与驼铃外市。',kw:/龙脊王城|地热锻造坊|炽泉栖谷|万翼栖廊|巨龙熔泉|鎏金宝窟|宝窟鉴赏行|龙脊外市|龙翼温泉镇/},
{id:'silverfrost',n:'银霜镇',x:36.8,y:24.8,l:'main',f:'中立',lv:'Lv.6–18',hub:'雪狐冰晶商镇',npcs:'白露、雪绒、爱茵莱斯特、缇娅、莓糖',goods:'寒霜魔晶、银狐毛皮、雪山温泉酒',note:'凛冬圣脊雪山温泉谷商镇，雪狐裔与磐岩蛮牛共治。',kw:/银霜镇|凛冬圣脊|寒风孤崖|磐岩矿营|雪狐冰晶工坊|雪山温泉驿|磐岩热酒窟|寒带商镇|银霜/},
{id:'anvil',n:'铁砧堡',x:52.8,y:26.8,l:'main',f:'中立',lv:'Lv.8–24',hub:'⚒️ 锻造之都(正轨)',npcs:'芙兰卡、布伦达、巴尔克',goods:'矮人淬火油、百炼冷钢、北境寒铁',note:'中立山岭矮人铸铁圣地，内藏奇观【地心天砧】。',kw:/铁砧堡|锻造之都|地心天砧|铁砧/},
{id:'frostiron',n:'霜铁要塞',x:60.6,y:25.4,l:'main',f:'人族',lv:'Lv.14–38',hub:'北线长城·龙骑高塔',npcs:'希尔达、克蕾雅、霜翼',goods:'北境寒铁打火石、飞龙皮护腕',note:'帝国北线钢铁雄关与驯龙高塔，正式龙骑士考核点。',kw:/霜铁要塞|北线长城|驯龙高塔|白狮曙光|霜铁镇北|龙骑停机坪|飞龙高塔|北境防线|霜铁/},
{id:'cloud_keep',n:'断云赤棘空堡',x:77.6,y:20.4,l:'main',f:'人族',lv:'Lv.40–86',hub:'圣·龙骑士传奇秘堡',npcs:'维蕾娜·圣罗兰、银龙露米娜',goods:'雪顶赤棘茶、星穹龙鳞',note:'圣都西北千尺裂云绝崖孤堡，传奇圣龙骑与社恐银龙隐居地。',kw:/断云赤棘空堡|断云空堡|赤棘空堡|裂云峰/},
{id:'est_sdc_red',n:'赤焰圣冠庄园',x:83.6,y:26.8,l:'main',f:'人族',lv:'Lv.32',hub:'帝都圣龙庄园·单脉炽焰红',npcs:'赫斯缇亚（亦常偶遇于圣银演武场/晨曦广场）',goods:'红枫战马、焰纹淬火油、崖蜜红茶',note:'圣都东门外5公里东崖岬角（骑马20分钟），单脉炽焰红·圣·龙之子赫斯缇亚圣赐庄园。',kw:/赤焰圣冠庄园|东崖岬角|赫斯缇亚/},
{id:'est_sdc_white',n:'寒晶白鸽圣庄',x:80.5,y:24.4,l:'main',f:'人族',lv:'Lv.28',hub:'帝都圣龙庄园·单脉霜雪白',npcs:'克莉丝塔（亦常偶遇于圣都施疗院/大圣堂）',goods:'极北圣药、冰晶保鲜窖藏、霜丝织物',note:'圣都北门外7公里北麓雪松高坪（骑马25分钟），单脉霜雪白·圣·龙之子克莉丝塔圣赐庄园。',kw:/寒晶白鸽圣庄|北麓高坪|克莉丝塔/},
{id:'est_sdc_black',n:'雷曜黑石圣庄',x:75.8,y:26.2,l:'main',f:'人族',lv:'Lv.34',hub:'帝都圣龙庄园·单脉暗雷黑',npcs:'雷欧妮（亦常偶遇于审判庭驻所/星盘母殿）',goods:'雷纹附魔铁锭、防邪警哨阵盘',note:'圣都西北门外9公里玄岩长丘（骑马30分钟），单脉暗雷黑·圣·龙之子雷欧妮圣赐庄园。',kw:/雷曜黑石圣庄|西北玄岩丘|雷欧妮/},
{id:'est_sdc_frostfire',n:'辉金霜焰圣苑',x:83.4,y:22.8,l:'main',f:'人族',lv:'Lv.42',hub:'帝都圣龙庄园·双脉辉金霜焰',npcs:'阿芙罗拉（亦常偶遇于金鸢尾贵族区/圣火湾大剧场）',goods:'冰火双泉沙龙商脉、皇室高定丝绸、高纯魔晶',note:'圣都东北11公里白玉半岛岬顶（马车35分钟），双脉辉金霜焰·圣·龙之子阿芙罗拉圣赐圣苑。',kw:/辉金霜焰圣苑|白玉半岛|阿芙罗拉/},
{id:'est_sdc_thunderfire',n:'熔穹圣雷堡庄',x:84.4,y:30.8,l:'main',f:'人族',lv:'Lv.44',hub:'帝都圣龙庄园·双脉雷炎熔穹',npcs:'伊格妮丝（亦常偶遇于万国金秤大道/东海圣火港）',goods:'雷炎矿材冶炼、魔导武器坯料、海崖雷炮',note:'圣都东东南9公里白垩海蚀绝壁顶（骑马30分钟），双脉雷炎熔穹·圣·龙之子伊格妮丝圣赐堡庄。',kw:/熔穹圣雷堡庄|白垩海崖|伊格妮丝/},
{id:'est_sdc_frostbolt',n:'极夜冰雷圣邸',x:76.0,y:29.8,l:'main',f:'人族',lv:'Lv.40',hub:'帝都圣龙庄园·双脉极夜冰雷',npcs:'西尔维娜（亦常偶遇于皇家大图书馆/学者巷）',goods:'高阶魔导古卷、符文墨水、星象仪',note:'圣都西南8公里星辉松桦林坡（骑马30分钟），双脉极夜冰雷·圣·龙之子西尔维娜圣赐圣邸。',kw:/极夜冰雷圣邸|星辉林坡|西尔维娜/},
{id:'est_sdc_abyss',n:'圣渊黑玫庄园',x:81.2,y:32.8,l:'main',f:'人族',lv:'Lv.48',hub:'帝都圣龙庄园·深渊魔龙',npcs:'索拉娅（亦常偶遇于沉钟暗市/晚风谷南坡）',goods:'黑玫秘酒、抗暗蚀药剂、隐秘暗线情报',note:'圣都正南10公里黑岩幽谷断崖畔（骑马35分钟），深渊魔龙·圣·龙之子索拉娅（圣渊悖论）特赐庄园。',kw:/圣渊黑玫庄园|黑岩幽谷|索拉娅/},
{id:'holy_cap',n:'圣都·圣辉城',x:79.8,y:28.3,l:'main',f:'人族',lv:'Lv.1–95',hub:'帝国中枢/白石女仆公馆/晨露契约所',npcs:'伊莎贝拉、奥菲莉亚、艾莉希亚、赛西莉亚、薇薇安、罗莎琳德、莱拉、贝拉、玛格丽特、克莱尔、安洁、佩妮等',goods:'全大陆奇珍、大拍卖行、专属女仆、合法自愿契约',note:'白石三叠悬崖山城，顶悬白荆棘光环；中城设白石专属女仆公馆，外环设晨露自愿契约所（严禁非自愿虐待）。',kw:/圣都|圣辉城|圣城|白石之都|圣辉皇宫|蔷薇御花园|大圣堂|圣母寝殿|白百合禁区|白百合|圣银骑士团|白荆棘圣殿|圣银演武场|圣裔|内寝殿|晨曦广场|青铜钟楼|红瓦平民坊|钟声里|圣火港|圣火湾|晨露集市|晨露百货|金鸢尾|学者巷|常春藤|白石市政厅|高等法院|白石女仆公馆|白石专属女仆公馆|女仆公馆|白石执事行会|执事行会|晨露契约所|晨露自愿契约所|施疗院|救济院|收容所|慈幼|审判庭|督查院|巡查司|银铃旅店|白石工坊街|铁棘塔|金秤大道|皇家商会|铸币局|大拍卖行|皇家魔导|魔导学院|魔导塔|大图书馆|绯红丝绒|假面沙龙|官署|检控司|度支司|典仪院|审计署|黑礁海崖|黑礁庄园|白石天平|黑荆棘|月影白鸽|静铃符文|圣银蔷薇|圣枪白石|协会总署|星盘母殿|审判石碑|圣都内城|圣都中城|圣都下城|圣都外环/},
{id:'aurelia',n:'奥蕾莉亚',x:73.2,y:30.2,l:'main',f:'人族',lv:'Lv.5–25',hub:'🧪 炼金之都/琉璃药香女仆馆',npcs:'艾薇琳、索菲亚、菲莉丝',goods:'星辉稳定剂、高纯魔药、药香草',note:'琉璃泉城，圣都西线门户与炼金公会总部。',kw:/奥蕾莉亚|琉璃泉城|琉璃泉|百草谷|琉璃药香|药香女仆|炼金公会|炼金之都|琉璃庄园|琉璃堡|曜金星辉|曜金庄园/},
{id:'bell_city',n:'晨钟城·晚风谷',x:75.5,y:34.5,l:'main',f:'人族',lv:'Lv.4–22',hub:'内环粮仓与酿酒乡',npcs:'格温多琳、艾莉诺、赛西莉亚',goods:'晚风谷红酒、甜麦酒、金穗麦',note:'内环波浪麦海与白石葡萄梯田，毗邻白露溪圣泉修道院。',kw:/晨钟城|金穗原|晚风谷|琥珀酿酒|金穗庄园|金穗白玉|金穗堡|公爵堡|月光晚风|月光葡萄|紫薇晴坡|伯爵堡|内环腹地/},
{id:'whitestone',n:'白石关',x:66.5,y:33.2,l:'main',f:'人族',lv:'Lv.8–20',hub:'内环入京海关',npcs:'贝琳达(巡视)、帝国税官',goods:'军备补给、帝国路引核验',note:'西线进入帝国核心内环的扼喉石关。',kw:/白石关|扼喉要塞|入京关隘|帝国海关/},
{id:'mirror_lake',n:'天镜圣湖·银溪渡',x:70.9,y:41.9,l:'main',f:'人族',lv:'Lv.4–20',hub:'中环水陆枢纽/百拱天渠',npcs:'洛兰伯爵、琴音、烈影、蕾雯、风铃、粟米、白果',goods:'银溪白条鱼、河运商货',note:'烟波百里淡水内海，倒映浮空岛与光环，连银溪大裂谷与铃兰村。',kw:/天镜圣湖|银溪渡|银溪|银波行旅|银桥伯爵|银桥河谷堡|银桥堡|桥头旅店/},
{id:'velvet',n:'维尔薇特',x:66.2,y:48.8,l:'main',f:'人族',lv:'Lv.5–20',hub:'🧵 裁缝与制革之都(正轨)',npcs:'克洛伊',goods:'月光防裂丝蜡、冬绒织锦、云絮羊毛',note:'银梭纺都，全大陆高阶法袍与轻甲圣地，附卫星风车牧羊镇。',kw:/维尔薇特|银梭纺都|银梭礼仪|银梭大道|裁缝之都/},
{id:'oak_town',n:'橡木开拓镇',x:55.5,y:36.5,l:'main',f:'人族',lv:'Lv.1–16',hub:'西线断层崖长城门户',npcs:'贝琳达、洛琳、加雷斯、菲奥娜、露露',goods:'烟熏大火腿、驱兽松油膏、白桦清蜜',note:'西境边防青石长城主镇，墙外接白桦农庄与溪谷伐木村。',kw:/橡木开拓镇|橡木|西境边防|橡木边防|金麦穗|老兵铁匠铺|铁橡男爵|铁橡庄园|铁橡堡|晨风羽箭|羽箭猎庄|青石镇边|晨露领|白石男爵堡|西境开拓带/},
{id:'tidewind',n:'潮风港',x:82.5,y:36.8,l:'main',f:'人族',lv:'Lv.8–26',hub:'东海造船厂/海军司令部',npcs:'海军大提督·玛琳娜',goods:'海船补给、东海海鲜',note:'东海白垩绝壁中继深水军港，帝国东海舰队母港之一。',kw:/潮风港|海鸥湾|潮风海风|断锚水手|靖波海湾/},
{id:'moonhook',n:'月钩岬',x:81.5,y:44.5,l:'main',f:'人族',lv:'Lv.1–25',hub:'🎣 垂钓圣地/海钓公会',npcs:'首席钓圣·露西娅、琴音',goods:'五阶钓竿秘饵、珍鱼悬赏栏(+50%~100%)',note:'绝壁百竿悬崖栈桥与发光海蚀洞，全大陆最高价海钓悬赏点。',kw:/月钩岬|垂钓港镇|百竿栈桥|海盐鱼汤馆|海钓公会/},
{id:'silveranchor',n:'银锚湾',x:80.2,y:52.2,l:'main',f:'人族',lv:'Lv.10–30',hub:'⚓ 远洋海务总署/海风女仆分署',npcs:'塞西尔、萝丝、珊妮、老约翰',goods:'远洋舰船建造、私掠特许状、古海图',note:'通往东海外海三秘境的远洋母港与百船坞。',kw:/银锚湾|海务总署|百船坞|海风女仆分署|银锚船坞|远洋母港/},
{id:'azure_port',n:'蔚蓝港',x:81.2,y:57.8,l:'main',f:'人族',lv:'Lv.4–22',hub:'🍖 荒野料理之都(东海南岸海港)',npcs:'夏洛特、渔火村厨师团',goods:'蔚蓝秘制高汤底、香料、百鱼宴',note:'圣辉帝国东海银锚湾正南的繁华自由海港与料理之都，北接银锚湾远洋航线、南连鲜鳞湾渔火村并西通碎星海湾、西南经沙棘驿通赤沙大荒漠。',kw:/蔚蓝港|料理之都|美食家公会|美食公会|蔚蓝/},
{id:'starbay_main',n:'碎星海湾·人鱼海域入口',x:30.5,y:78.5,l:'main',f:'海洋',lv:'Lv.14–40',hub:'🧜 人鱼海域入口 / 珊瑚浅湾',npcs:'塞壬娜、洛蕾莱、帕芙、希娅、塞莱斯蒂娅',goods:'深海星光珍珠、珊瑚晶、潮汐秘酿',note:'翡翠高原南崖下璀璨星光浅湾，由此换乘水下呼吸魔药或人鱼引渡可潜入海底人鱼宫殿（详见「东海与深海」层）。',kw:/碎星海湾|人鱼海域|星光浅湾|珊瑚浅湾/},
{id:'amber_wine',n:'晚风谷·琥珀酿酒镇',x:78.2,y:34.2,l:'main',f:'人族',lv:'Lv.4–16',hub:'🍷 皇室红酒与麦酒名镇',npcs:'酿酒匠师、晨钟城商队',goods:'晚风谷陈酿红酒、蜂蜜麦酒',note:'晨钟城东侧白石葡萄梯田名镇，专供圣都贵族与全大陆酒馆名酒。',kw:/琥珀酿酒镇|琥珀酿酒|晚风谷酿酒/,sub:1},
{id:'whitedew_abbey',n:'白露溪·圣泉修道院镇',x:74.8,y:38.2,l:'main',f:'人族',lv:'Lv.4–18',hub:'✨ 教廷朝圣疗养圣泉',npcs:'赛西莉亚(偶访)、修道院药师',goods:'白露圣泉水、安神草茶',note:'晨钟城南侧溪谷瀑布疗养镇，紧邻赛西莉亚的白露百合圣庄。',kw:/圣泉修道院镇|白露溪|圣泉修道院|白露百合/,sub:1},
{id:'herb_village',n:'百草坡·药香村',x:70.4,y:31.8,l:'main',f:'人族',lv:'Lv.2–12',hub:'🌿 炼金之都温泉药田村',npcs:'药香村农夫、炼金采药学徒',goods:'新鲜止血草、发光薄荷、安神草',note:'奥蕾莉亚西南温泉阶梯药田卫星村，日日向炼金公会直供鲜药。',kw:/百草坡|药香村/,sub:1},
{id:'lily_valley',n:'三叶草谷·铃兰村',x:64.2,y:39.2,l:'main',f:'人族',lv:'Lv.2–12',hub:'🌼 墙内田园与烟叶蜂蜜乡',npcs:'归化猫/犬/兔/鹿裔村民',goods:'三叶草清蜜、南方陈年烟叶',note:'中环治安极佳的富庶田园村落，盛产老书记官莫里斯钟爱的陈年烟叶。',kw:/三叶草谷|铃兰村/,sub:1},
{id:'windmill_town',n:'云絮原·风车牧羊镇',x:62.5,y:46.8,l:'main',f:'人族',lv:'Lv.3–14',hub:'🐑 裁缝之都原毛牧场镇',npcs:'牧羊人、维尔薇特采毛商',goods:'云絮细羊毛、羊奶干酪',note:'维尔薇特西北风车牧羊卫星镇，为银梭纺都供应雪白长毛羊绒。',kw:/云絮原|风车牧羊镇|牧羊镇/,sub:1},
{id:'freshscale',n:'鲜鳞湾·渔火村',x:80.6,y:62.5,l:'main',f:'人族',lv:'Lv.3–15',hub:'🐟 料理之都渔火卫星村',npcs:'老渔夫、渔火厨师团',goods:'深海银枪鱼、鲜鳞鱼干、渔火酱',note:'蔚蓝港南侧海岸岬角渔镇，十一月举办盛大千舟渔火祭，绕南岸海路西通碎星海湾。',kw:/鲜鳞湾|渔火村|白沙赶海村/,sub:1},
{id:'seabuckthorn',n:'沙棘驿·驼铃镇',x:74.2,y:63.8,l:'main',f:'人族',lv:'Lv.6–18',hub:'🐪 荒漠东缘边贸驼铃驿',npcs:'赤狐商旅、帝国驿卒',goods:'沙棘果干、耐旱水囊、沙海香料',note:'蔚蓝港西南内陆与赤沙大荒漠东缘之间的帝国边贸驿镇，赤狐商队东行入港必经。',kw:/沙棘驿|驼铃镇/,sub:1},
{id:'coldpine',n:'寒松堡·矿冶镇',x:63.5,y:28.5,l:'main',f:'人族',lv:'Lv.6–18',hub:'⛏️ 北线长城寒铁后勤镇',npcs:'寒松矿工、帝国军需官',goods:'初炼寒铁锭、松木炭',note:'霜铁要塞南侧后勤军镇，源源不断为北线长城与铁砧堡供应寒铁。',kw:/寒松堡|矿冶镇/,sub:1},
{id:'mistpine',n:'雾松里·温泉驿镇',x:57.6,y:29.8,l:'main',f:'人族',lv:'Lv.4–16',hub:'♨️ 北上雪山温泉疗养驿',npcs:'爱茵莱斯特(偷溜)、白·龙之子菲雪(炫糕)、雪狐商队',goods:'地热蒸栗子糕、抗寒暖身药剂',note:'北上铁砧堡与银霜镇前最后一处温暖温泉驿镇，常有贪吃白龙少女偷溜来买栗子糕。',kw:/雾松里|温泉驿镇|雾松/,sub:1},
{id:'starfall_mine',n:'落星矿镇·辉石谷',x:56.8,y:45.6,l:'main',f:'人族',lv:'Lv.6–20',hub:'💎 魔晶与古代合金矿镇',npcs:'金爪（狗头人鉴矿盾卫）、矿镇采矿队、技师行商',goods:'魔晶原矿、古代合金碎片',note:'帝国西南边陲矿脉枢纽，向科洛诺斯与阿卡迪亚源源输送魔晶原矿。',kw:/落星矿镇|辉石谷/,sub:1},
{id:'birch_farm',n:'白桦农庄·溪谷伐木村',x:51.8,y:37.8,l:'main',f:'人族',lv:'Lv.1–8',hub:'🌾 墙外免税开拓村落带',npcs:'采药兔娘露露、守夜犬娘粟米、巡林圣游侠洛琳',goods:'白桦树汁清蜜、冷杉木雕、干香菇',note:'橡木开拓镇西侧青石长城外免税村落带，民风淳朴但常遭哥布林与恶狼袭扰。',kw:/白桦农庄|溪谷伐木村|外围村落带/,sub:1},
{id:'robul',n:'罗布尔',x:45.2,y:41.8,l:'main',f:'中立',lv:'Lv.1–15',hub:'多种族共存市集/黑市/法外奴隶场(≤Lv.9)',npcs:'蕾娜、塞拉菲娜、索林、格雷、克劳德、露娜、梅琳、菲尔、妮可拉、叽咕、洛蒂、维拉、赛蕾娜',goods:'百族特产杂货、矮人修械、辣烤肉干、伪造路引',note:'三不管多种族共存枢纽：灰石百族杂货市熙攘易货，南门法外铁枷奴隶场货源封顶≤Lv.9。',kw:/罗布尔|断矛|黑炉街|锈钥匙|铁枷|南门泥街|灰石百族杂货市|百族杂货市|金秤百族货栈|铜须铁匠铺/},
{id:'warcry',n:'战歌原野',x:40.5,y:33.5,l:'main',f:'中立',lv:'Lv.8–22',hub:'霜蹄战兽人角斗场',npcs:'布蕾尔、奥格娜（食人魔巨釜烤娘）、乌尔莎（熊裔暖绒祭司）、玛格达(断崖废堡)',goods:'霸主龙血酒、飞龙皮重甲',note:'中央缓冲带北侧豪迈兽人草原，战歌角斗场五连胜可重塑狂血战魂。',kw:/战歌原野|霜蹄部落|断崖废堡|战歌角斗场|霜蹄/},
{id:'centaur_plain',n:'苍风圣原',x:50.2,y:59.3,l:'main',f:'中立',lv:'Lv.12–42',hub:'🐎 人马圣域/青铜鞍铠圣坊',npcs:'希波吕忒、阿塔兰忒、伊丽丝、米莉亚',goods:'苍原誓约织锦鞍、青铜护蹄风铃、青苹果蜜酒',note:'奔雷古高原，万蹄风环都与苍穹风息圣泉所在，顶配马铠鞍具圣地。',kw:/苍风圣原|奔雷古高原|万蹄风环都|风息圣泉|千矛竞速|鞍铠圣坊|琥珀商道|风语长原|无垠大平原|麦穗岗|断桥村|古巨石阵/},
{id:'chronos',n:'科洛诺斯',x:58.5,y:51.9,l:'main',f:'中立',lv:'Lv.8–26',hub:'⚙️ 魔导技师之都(正轨)',npcs:'诺薇娅、米露、小铛',goods:'发条校准仪、魔导齿轮、连发手弩、避水呼吸面罩',note:'齿轮重镇，内矗奇观【星轨巨轮】，可造发条武装与探险机械。',kw:/科洛诺斯|齿轮重镇|发条城|技师之都/},
{id:'arcadia',n:'阿卡迪亚',x:34.6,y:60.0,l:'main',f:'中立',lv:'Lv.8–28',hub:'✨ 附魔之都(正轨)',npcs:'奥萝拉',goods:'星辉稳定剂、技能卷轴、星辉铭文',note:'星辉秘塔，大书库可启迪【星辉魔导脉】与学习高阶铭文。',kw:/阿卡迪亚|星辉秘塔|附魔之都|铭文公会|星辉大书库/},
{id:'rift_lake',n:'界隙天坠湖',x:61.2,y:64.3,l:'main',f:'奇观',lv:'Lv.8–35',hub:'🌌 炼金/附魔+15%圣地 · 奇鱼池',npcs:'各族采水炼金师、寻宝垂钓客',goods:'星液蒸馏纯露、星液琉璃坠、星辉钻',note:'百米黑崖无源封闭星湖，八百米时空裂缝倾泻悬空天瀑，孕育星液奇鱼。',kw:/界隙天坠湖|天坠湖|无源星湖|裂穹之镜|悬空裂隙天瀑/},
{id:'crimson_desert',n:'赤沙大荒漠·绯砂绿洲',x:73.8,y:74.8,l:'main',f:'中立',lv:'Lv.6–28',hub:'赤狐幻蜃楼/香料商路',npcs:'绯夜、沙琳(烈阳砺刃场)',goods:'沙海香料、赤狐幻术路标、埋沙黄金遗物',note:'鎏金沙海，昼热夜寒；绯砂绿洲由赤狐商盟与烈阳狮裔共治。',kw:/赤沙大荒漠|鎏金沙海|绯砂绿洲|幻蜃楼|烈阳砺刃场|烈阳斗技场|千帆沙港|绯砂夜市/},
{id:'star_well',n:'星月古井驿',x:65.6,y:70.2,l:'main',f:'中立',lv:'Lv.5–18',hub:'🦊 赤狐夜行水驿/观星亭',npcs:'赤狐观星女巫、沙海向导',goods:'星井冰薄荷茶、赤狐指星盘、防沙面纱',note:'荒漠西缘太古深井冷泉水驿，昼避暑夜亮星灯，衔接天坠湖与绯砂绿洲。',kw:/星月古井驿|星月古井|古井驿|沙海观星驿/},
{id:'redrock_lion',n:'红岩狮垒·烈阳石村',x:64.4,y:78.4,l:'main',f:'中立',lv:'Lv.8–26',hub:'🦁 烈阳狮裔崖壁部落/驯兽栏',npcs:'烈阳狮裔长老、沙暴驯兽师',goods:'狮鬃烈火酒、红岩磨刀石、岩甲沙驼',note:'荒漠西南赭红绝壁纯武部落，设烈阳锻火坛与沙驼狮鹫驯兽栏，痛恨捕奴队。',kw:/红岩狮垒|烈阳石村|狮裔部落/},
{id:'amber_salt',n:'琥珀盐泉村',x:71.8,y:84.2,l:'main',f:'中立',lv:'Lv.4–16',hub:'🦎 沙蜥盐泉/沙海南下海路枢纽',npcs:'迦娜、赭砂（沙蜥裔盐晶向导）、海陆游牧民',goods:'琥珀玫瑰岩盐、盐烤沙蝎、天然琉璃矿砂',note:'荒漠南缘七彩盐碱温泉滩，向西贯通碎星海湾、向东直连鲜鳞湾，打破沙漠孤岛格局。',kw:/琥珀盐泉村|琥珀盐泉|盐泉村/},
{id:'bone_gorge',n:'枯骨沙峡·沙盗黑市营',x:70.6,y:68.6,l:'main',f:'中立',lv:'Lv.10–25',hub:'☠️ 流沙法外黑市/古神殿线索',npcs:'扎哈拉、赤狐叛商、荒漠盗墓贼、赤蝎帮',goods:'赤蝎淬刃油、防塌探测罗盘、伪造商盟牌',note:'太古巨兽肋骨阴影下的流沙法外黑市，不问通缉令，毗邻三阶地牢太阳碑廊。',kw:/枯骨沙峡|沙盗黑市营|沙盗黑市|流沙黑市/},
{id:'world_tree',n:'世界神树·翡翠林海',x:23.0,y:59.8,l:'main',f:'精灵',lv:'Lv.12–48',hub:'精灵树冠王庭/月光圣泉',npcs:'希尔薇娅、艾尔菲娜、芙洛拉、希尔芙',goods:'世界树晨露花酿、生命泉水',note:'西南雪崖高原盆地核心，三千米碧玉神树支撑自然结界。',kw:/世界神树|翡翠林海|树冠王庭|银叶王座|月光祭坛|生命泉眼|精灵圣泉|翡翠高原|精灵王国|银蜜采花村|星露织风|古树回音/},
{id:'root_market',n:'树根集市',x:30.8,y:56.5,l:'main',f:'精灵',lv:'Lv.4–22',hub:'精灵贸易口/雾隐鹿谷家园',npcs:'艾琳娜、塞拉斯、芷兰、枫影、露芽、瑶瑶、银枝婆婆、可可、翠蔓、绯蕊',goods:'精灵附魔弓、山茶护角油、灵泉花露酒、灵草',note:'山口贸易集市与鹿裔温馨家园（百草雾屋/灵泉暖浴池/茸角工坊/静谧鹿角林），毗邻荧光花谷。',kw:/树根集市|叹息古林/},
{id:'dark_palace',n:'黑曜魔宫·夜宴王都',x:19.7,y:32.8,l:'main',f:'魔族',lv:'Lv.18–60',hub:'魔境中枢/暗影炼金锻造(暗夜轨)',npcs:'莫甘娜、贝阿朵莉丝、莉莉姆、巴尔萨泽、塞薇拉、瓦尔基娅、涅菲莉娅、伊芙琳、莉莉丝',goods:'永夜黑可可挞、暗影魔导器、禁忌卷轴',note:'永夜极光盆地心脏，魔族最高王权与暗夜工艺晋升总署。',kw:/黑曜魔宫|夜宴王都|暗影集市|绯月王座厅|断剑禁塔|暗影炼金|深渊魔导|夜宴暗影斗技场|鬼火赌坊|魔境夜巷|魔王宫|魔族王都/},
{id:'dark_forest',n:'黑暗森林·蛛网宫',x:14.8,y:26.5,l:'main',f:'魔族',lv:'Lv.4–28',hub:'🧵 蛛网织命宫(暗夜裁缝轨)',npcs:'丝缇娜、织月、莉兹(腐骨地穴)',goods:'暗夜魔导蛛丝、发光毒菇',note:'遮天暗夜古林，高枝筑有阿剌克涅空中网宫，底藏腐骨地穴与地裂暗道。',kw:/黑暗森林|蛛网巢穴|蛛网织命|菌灯夜茶|吊篮集市|银丝织造|千丝树冠|暗夜密林/},
{id:'blood_castle',n:'绯月古堡',x:21.5,y:42.2,l:'main',f:'魔族',lv:'Lv.14–45',hub:'绯月血庭/夜昙幻梦膳坊',npcs:'卡蜜拉、卢克蕾齐娅、蕾蒂西亚、瓦伦蒂娜、幽璃(裂梦迷渊)、梅菲丝、蒂芙尼、黛西',goods:'百年绯红血酒、夜昙香露、血晶',note:'血雾地热带，北为血族古堡群与苍月孤堡，南为魅魔紫雾幻谷与裂梦迷渊。',kw:/绯月古堡|苍月孤堡|绯雾血堡|绯雾庄园|绯雾暗夜庄园|血雾带|血族古堡/},
{id:'twilight_pass',n:'暮色峡谷',x:32.4,y:36.3,l:'main',f:'魔族',lv:'Lv.12–32',hub:'魔狼前线/哈比悬巢',npcs:'西格莉德、芙蕾雅、莎拉、芬妮（银鬃盾哨）',goods:'魔狼烟熏肉排、猛禽风羽',note:'黑脊断穹山脉东缘主裂口，魔狼狂战军团扼守，崖顶栖居哈比族。',kw:/暮色峡谷|魔狼营地|魔狼战营|暮色狼骨街|灰烬营|蚀月哨/},
{id:'purple_mist_valley',n:'紫雾幻谷·魅影庄园',x:24.8,y:45.6,l:'main',f:'魔族',lv:'Lv.5–62',hub:'魅魔原生领地 / 魅影庄园 / 夜昙汤屋',npcs:'莉丝贝特、梅菲丝、苏茜、蒂芙尼、黛西',goods:'夜昙香露、魅魔红茶、紫晶熏香',note:'常年萦绕芬芳绯紫灵雾的魅魔圣谷，主殿魅影庄园由幻梦天王梅菲丝坐镇，山下聚有夜昙汤屋与琉璃调香阁。',kw:/紫雾幻谷|魅影庄园|主殿书房|夜昙幻梦|夜昙汤屋|调香阁|紫晶温巢/},
{id:'dream_abyss',n:'裂梦迷渊',x:19.6,y:45.8,l:'main',f:'魔族',lv:'Lv.14–38',hub:'梦魇原生秘境 / 凝梦紫晶',npcs:'幽璃（裂梦织雾女）',goods:'凝梦紫晶砂、梦境星尘',note:'紫雾幻谷最深处的星紫梦境裂谷，梦魇族栖居于此织梦修行，夜色下浮现倒映星穹的紫晶断崖。',kw:/裂梦迷渊|梦晶断崖|梦魇巢穴/},
{id:'bone_wastes',n:'永眠骸骨荒原·冥府骨殿',x:14.2,y:51.6,l:'main',f:'魔族',lv:'Lv.18–56',hub:'不死冥裔国度 / 裂骨古碑林',npcs:'奈莎（骨殿守灯）、幽纱（白骨书吏）、尼希尔（偶现）',goods:'古代残缺符文、怨灵魂火碎屑、太古碑拓',note:'魔境最西南无垠苍白骨原，深处矗立冥府骨殿与裂骨古碑林，幽绿磷火终年不熄。',kw:/永眠骸骨荒原|骸骨荒原|冥府骨殿|裂骨古碑林|死灵禁区/},
{id:'harpy_cliff',n:'风啸云崖·羽冠悬巢',x:34.2,y:31.8,l:'main',f:'中立',lv:'Lv.6–24',hub:'哈比空中邮站 / 暖羽织巢',npcs:'希尔菲、风铃、晴羽、帕梅拉(通缉)',goods:'猛禽风羽、云海晒果干、疾风加急信件',note:'黑脊断穹东缘迎风悬崖，羽翼族在绝壁岩洞间织满温暖羽巢，承接全大陆最快的跨陆空邮。',kw:/风啸云崖|羽冠悬巢|暖羽织巢|风铃空中邮站/},
{id:'rotbone_hills',n:'腐骨地穴·灰岩营地',x:38.2,y:44.8,l:'main',f:'中立',lv:'Lv.4–18',hub:'哥布林与豺狼人荒野聚落',npcs:'莉兹（哥布林军师）、碎岩（食人魔大姐）、飒牙（豺狼人斥候）',goods:'魔晶碎石、荒原兽牙、劣质铁器',note:'罗布尔西侧荒岩丘陵下的广袤地穴与营地，哥布林、豺狼人与食人魔在此各据一隅。',kw:/腐骨地穴|灰岩丘陵|灰岩营地/},
{id:'mist_deer_valley',n:'雾隐鹿谷·灵泉林地',x:31.6,y:52.2,l:'main',f:'精灵',lv:'Lv.4–18',hub:'鹿裔温暖家园 / 灵泉暖浴池 / 磨角圣地',npcs:'芷兰、枫影、露芽、瑶瑶、银枝婆婆、可可',goods:'山茶护角油、灵泉花露酒、白桦茸糕',note:'树根集市东北白桦雾林中的鹿裔桃源，建有百草雾屋、灵泉暖浴池与茸角工坊，望日举办满月雾灯节。',kw:/雾隐鹿谷|灵泉林地|百草雾屋|灵泉暖浴池|茸角工坊|静谧鹿角林|雾幕守望哨塔/},
{id:'glow_flower_valley',n:'荧光花谷·星露花亭',x:26.8,y:63.8,l:'main',f:'精灵',lv:'Lv.6–20',hub:'森妖花灵原生秘谷 / 蜜酿调香',npcs:'翠蔓、绯蕊、岚苔（雾叶调香）',goods:'荧光妖花蜜露、星光花露、安神香囊',note:'翡翠高原东南发光花海幽谷，阿尔劳涅与森妖花灵在此以花露育药调香，入夜满谷流萤如星河。',kw:/荧光花谷|花灵谷|星露花亭/},
{id:'slime_cavern',n:'虹光钟乳溶洞·凝胶秘沼',x:45.6,y:51.8,l:'main',f:'中立',lv:'Lv.5–18',hub:'拟态史莱姆栖所 / 洁净凝胶产地',npcs:'露蜜儿、莹泡、沫儿（蜜露凝晶）',goods:'洁净史莱姆核心、虹光果冻蜜、星晶水滴',note:'沉没星辉神殿北侧七彩钟乳溶洞，温润微甜的矿泉孕育出通晓人言的拟态史莱姆族群。',kw:/虹光钟乳溶洞|虹光溶洞|凝胶秘沼/},
{id:'snake_valley',n:'盘蛇温泉谷',x:17.5,y:48.2,l:'main',f:'魔族',lv:'Lv.6–35',hub:'🐍 拉弥亚聚落/暖血炼金',npcs:'萨菲拉、赤璃、翠鳞、汐雅、糯糯、幽纱(冥府骨殿)',goods:'暖血温泉膏、热带蜜果干、神经毒囊',note:'魔境西南硫磺地热暖沼，拉弥亚蛇尾族大本营，南接永眠骸骨荒原。',kw:/盘蛇温泉谷|硫磺暖沼|暖沼|草药岩棚|黑曜哨崖|暖泉浅池/},

{id:'sky_sat',n:'七浮岩·云牧草甸',x:43.8,y:31.5,l:'sky',f:'奇观',lv:'Lv.6–90',hub:'浮绒云羊牧场 / 深处太古禁殿',npcs:'绒雪、云羊牧民、太古守殿魔像(深处)',goods:'云绒毛、风铃翼羊奶、星辉钻原矿、反重力星辉碎片',note:'七座公转卫星浮岩：外侧五岩为软萌云羊族的云牧草甸与云雾暖泉，最深封印岩藏Lv.50–90太古禁殿。',kw:/七浮岩|云牧草甸|云雾暖泉|星辉矿簇|太古禁殿/},
{id:'sky_fall',n:'悬空天瀑·虹环灵池',x:52.4,y:38.2,l:'sky',f:'奇观',lv:'Lv.10–45',hub:'☁️ 云端垂钓池 / 星民沐浴灵池',npcs:'星遥、戏水星民与云羊少女',goods:'云海风鳐、虹光云鲤、云雾以太水露',note:'飞泻云海的七彩彩虹天瀑与灵池，星民少女常此沐浴弹琴，并开放专属云端垂钓池。',kw:/悬空天瀑|虹环灵池/},
{id:'sky_court',n:'星陨悬庭·星母圣殿',x:47.9,y:35.1,l:'sky',f:'奇观',lv:'Lv.12–90',hub:'纯女性云端圣域(星母掌权·禁飞艇)',npcs:'星母塞勒涅、星岚、璃月、星遥、绵朵',goods:'云顶星露茶、云绒松饼、反重力星纹、星轨引坠',note:'三千米高空四百年绝尘纯女性圣域，由丰满温威的星母塞勒涅统御星裔与云羊族，唯真龙托翼、飞行亚龙或哈比羽翼强穿云幕星障可登。',kw:/星陨悬庭|浮空列岛|浮空岛|星母圣殿|星辉白玉城|断云检戒台|云幕星障|观星书库|星茶露台|星辉母池/},
{id:'sky_thermal',n:'龙域地热升流航道',x:61.5,y:20.0,l:'sky',f:'龙族',lv:'Lv.20–45',hub:'巨龙高速滑翔航道',npcs:'极北巡空真龙编队',goods:'无（半小时飞越雪峰）',note:'火山地脉喷涌的温暖高空升流带，纯血巨龙跨城通勤高速路。',kw:/地热升流|升流航道/},
{id:'sky_keep',n:'断云赤棘空堡(空坪)',x:77.6,y:20.4,l:'sky',f:'人族',lv:'Lv.40–86',hub:'圣龙骑高空降落坪',npcs:'维蕾娜·圣罗兰、银龙露米娜',goods:'赤棘云顶茶',note:'三千尺绝崖顶层玻璃花房与露台，银龙露米娜偶尔偷偷探头看云。',kw:/断云赤棘空堡/},
{id:'sky_halo',n:'白荆棘天穹光环',x:79.8,y:26.2,l:'sky',f:'人族',lv:'禁飞圣域',hub:'圣都500m高空结界',npcs:'圣殿空防结界灵',goods:'无',note:'悬于圣都大圣堂五百米高空的旋转白金光环，禁绝敌对魔物空袭。',kw:/白荆棘天穹光环|天穹光环/},
{id:'sky_rift',n:'界隙高空时空裂缝',x:61.2,y:61.0,l:'sky',f:'奇观',lv:'Lv.40–80',hub:'800m高空银紫裂痕',npcs:'异界裂隙波动',goods:'异界金属残片、漂流晶瓶',note:'界隙天坠湖正上方八百米处的位面裂痕，严禁盲目贴近吸入。',kw:/时空裂隙|裂隙天瀑/},

{id:'sea_anchor',n:'银锚湾远洋母港',x:80.2,y:52.2,l:'sea',f:'人族',lv:'Lv.10–25',hub:'远洋出航总署/造船坞',npcs:'塞西尔、萝丝、老约翰',goods:'远洋补给、星象六分仪',note:'东海出航起点，私掠特许状办理处。',kw:/银锚湾/},
{id:'sea_tidewind',n:'潮风港军港',x:82.5,y:36.8,l:'sea',f:'人族',lv:'Lv.8–26',hub:'⚓ 东海海军司令部/造船厂',npcs:'海军大提督·玛琳娜',goods:'海船补给、东海海鲜',note:'东海白垩绝壁中继深水军港，帝国东海舰队母港之一。',kw:/潮风港|海鸥湾/},
{id:'sea_moon',n:'月钩岬海钓浅海',x:81.5,y:44.5,l:'sea',f:'人族',lv:'Lv.1–22',hub:'🎣 月钩岬渔场',npcs:'露西娅',goods:'极光冰鳍鲑、金斑珊瑚鲷',note:'绝壁栈桥下洋流丰沛，风暴与微雨天出没传说级巨鱼。',kw:/月钩岬/},
{id:'sea_crimson',n:'赤礁自由港',x:89.8,y:39.1,l:'sea',f:'海洋',lv:'Lv.12–30',hub:'🏴‍☠️ 法外火山销赃港(+25%)',npcs:'黑帆船长·阿斯特丽德',goods:'火山黑岩朗姆、黑市销赃溢价+25%',note:'银锚湾东航半日的猩红火山月牙岛，港内禁火拼，通缉犯出海大本营。',kw:/赤礁自由港|碎礁黑港|碎礁深海沟|东海暗礁带/},
{id:'sea_wreck',n:'迷雾沉船坟场',x:90.6,y:51.4,l:'sea',f:'海洋',lv:'Lv.10–22',hub:'深海打捞带/《逐星之羽》',npcs:'溺亡骸骨水手、礁岩巨章鱼',goods:'古代银币、古海图、星辉演化兵胚',note:'浓雾暗礁海域，配六分仪与魔导潜水钟下潜打捞失落沉宝。',kw:/迷雾沉船坟场|沉船坟场/},
{id:'sea_atoll',n:'星陨环礁',x:89.8,y:64.6,l:'sea',f:'海洋',lv:'Lv.22–45',hub:'灾变海底观测塔/《星陨残卷》',npcs:'残星魁首·阿斯特拉、海渊利维坦',goods:'太古星辉铭板、星辉钻',note:'东海极东星陨砸出的环形黑曜岛，中央星辉泄湖沉睡太古观测塔。',kw:/星陨环礁/},
{id:'sea_azure',n:'蔚蓝港·鲜鳞湾',x:81.2,y:57.8,l:'sea',f:'人族',lv:'Lv.4–20',hub:'东海南岸渔港商埠',npcs:'夏洛特',goods:'深海鱼肉、香料贸易',note:'位于银锚湾正南的繁华商港，北承东海碧涛线、南绕岬角西通碎星海湾。',kw:/蔚蓝港|鲜鳞湾/},
{id:'sea_starbay',n:'碎星海湾',x:30.5,y:78.5,l:'sea',f:'海洋',lv:'Lv.6–28',hub:'发光星屑白沙滩',npcs:'帕芙、希娅',goods:'海晶蜜果露、潮音留声海螺',note:'翡翠高原南崖下湛蓝海湾，夜泛银蓝荧光藻，西侧受人鱼迷雾保护。',kw:/碎星海湾/},
{id:'sea_mermaid',n:'海底人鱼宫殿',x:25.2,y:84.5,l:'sea',f:'海洋',lv:'Lv.15–68',hub:'海渊王庭/千丈光珊瑚塔',npcs:'塞壬娜、洛蕾莱、帕芙、希娅、塞莱斯蒂娅',goods:'深海星光珍珠坠、潮汐避水祝福',note:'五百米深海珊瑚谷梦幻水下王都，避水结界内干爽温暖，陆地伴侣可呼吸。',kw:/海底人鱼宫殿|人鱼宫殿|千丈光珊瑚塔/},
{id:'sea_fogreef',n:'沉雾黑礁湾',x:85.2,y:58.2,l:'sea',f:'海洋',lv:'Lv.14–30',hub:'🕯️ 走私与违禁魔导改装港',npcs:'雾锚黑匠·卡洛琳、维斯珀·暗潮',goods:'消音暗影帆、假港籍铜牌、黑市魔导炮弹',note:'银锚湾东南浓雾玄武岩暗湾，挂三盏幽蓝灯笼或吹三声雾哨进港，专接违禁船改与幽蓝暗渠急单。',kw:/沉雾黑礁湾|黑礁湾|雾锚暗坞/},
{id:'sea_brokenanchor',n:'断锚流放岛',x:95.0,y:44.5,l:'sea',f:'海洋',lv:'Lv.16–36',hub:'🏴‍☠️ 黑旗议会 / 血潮角斗场',npcs:'断锚议长·巴博萨、绯浪双铳·卡特琳娜、阿斯特丽德',goods:'断锚黑火药桶、未鉴定沉船秘锁箱、跨海战俘与亡命水手',note:'赤礁正东孤绝火山群岛，港门拉双道精铁沉链，一切纠纷进岛心【血潮角斗场】签生死状单挑定输赢。',kw:/断锚流放岛|流放岛|黑旗议会|血潮角斗场/},
{id:'sea_tidewhisper',n:'潮歌雾礁市',x:44.0,y:76.2,l:'sea',f:'海洋',lv:'Lv.12–30',hub:'🧜 半淹没海渊双层浮市',npcs:'珊瑚姬·米拉蕾娅、潜渊老杰克',goods:'发光海螺避雾灯、太古鲸骨鱼竿胚、深海7折珍奇',note:'碎星海湾以东浅海珊瑚巨环，水上栈桥浮市与水下珊瑚回廊并存，设满月潮汐暗拍亭，严禁捕奴船靠近。',kw:/潮歌雾礁市|雾礁市|海渊浮市|潮汐暗拍亭/},
{id:'sea_sailbay',n:'风帆荒湾（自由建港锚地）',x:82.4,y:67.8,l:'sea',f:'中立',lv:'Lv.1–40',hub:'🌊 第7类独立港口 · 0皇室税自由荒湾',npcs:'港务看守老舵手',goods:'自主关税、干船坞代修、海陆免税通商',note:'东海无主天然良湾，0爵位全种族皆可圈湾筑堤自立第7类独立海湾港口，最高可升Lv.4沧海自由枢纽并建太古海神灯塔。',kw:/风帆荒湾|风帆湾|荒湾木栈/},

{id:'und_drow',n:'幽暗地渊·黑曜蕈城',x:23.5,y:63.5,l:'under',f:'地渊',lv:'Lv.18–40',hub:'暗精灵母系都城/暗月织坊',npcs:'莫瑞丝、夜璃',goods:'暗月幽影丝、黑曜毒晶、地渊菌酿',note:'翡翠高原正下方千米地底的发光巨蕈与黑曜尖塔之城。',kw:/黑曜蕈城|幽暗地渊|暗月渊都|主母议会殿/},
{id:'und_crack',n:'黑暗森林地裂暗道',x:19.5,y:45.2,l:'under',f:'地渊',lv:'Lv.14–30',hub:'地表↔地渊秘密裂隙',npcs:'暗精灵巡渊暗哨、夜璃',goods:'发光地底苔、暗影矿',note:'连通黑暗森林/永夜魔境与幽暗地渊的隐蔽地下通道。',kw:/地裂暗道|黑曜地裂/},
{id:'und_sewer',n:'圣都旧城排水道·古墓',x:79.8,y:30.5,l:'under',f:'人族',lv:'Lv.2–14',hub:'黑户潜行暗渠/沉钟暗市',npcs:'维拉、墓穴食尸鬼、赛蕾娜',goods:'暗市违禁品、旧日银币',note:'贯穿圣都下城地底，东连银铃旅店后院，深处通往旧日墓穴与沉钟暗市。',kw:/地下排水道|沉钟暗市|旧日地下墓穴|旧城区排水道/},
{id:'und_prison',n:'铁棘塔B1潮汐水牢',x:83.2,y:31.2,l:'under',f:'人族',lv:'Lv.15–45',hub:'海崖重刑狱暗渠',npcs:'卡珊德拉、米蕾娅',goods:'22:00换岗15分盲区',note:'东海海崖重刑狱底层潮汐水牢，暗连海蚀暗渠。',kw:/铁棘塔.*水牢|潮汐水牢|B1.*水牢/},
{id:'und_temple',n:'沉没星辉神殿地下裂隙',x:48.5,y:48.5,l:'under',f:'奇观',lv:'Lv.10–45',hub:'五阶深渊/《黎明断誓》',npcs:'星璃(守殿瓷偶)、露蜜儿、莹泡(凝胶秘沼)、莉亚娜',goods:'泰坦炉心、古代合金、星辉遗兵',note:'大平原半沉遗迹底层，通往 Lv.28–45 太古星辉裂隙深渊。',kw:/沉没星辉神殿|星辉裂隙深渊|星辉祭坛/},
{id:'und_blood',n:'绯雾暗渠秘道',x:21.5,y:41.5,l:'under',f:'魔族',lv:'Lv.12–30',hub:'血族跨陆暗渠网',npcs:'薇尔、蕾蒂西亚、卡蜜拉',goods:'暗渠走私奇货、百年血酒',note:'连接绯月古堡、苍月孤堡与人族黑市的秘密地下血族水道。',kw:/绯雾暗渠|苍月秘道/},

{id:'dg_mossmine',n:'一阶·苔石狼嗥古矿窟',x:51.2,y:39.2,l:'dungeon',f:'地牢',lv:'Lv.1–4',hub:'⛏️ 新手阶梯地牢 · 昏暗矿道/铁轨塌方机关',npcs:'灰鬃霜狼王(Lv.4)、矿窟哥布林头目(Lv.4)',goods:'精铁矿、魔兽碎晶、满配凡铁兵刃、15–35银',note:'罗布尔东侧与橡木镇西侧交界断层岩坡下的废弃古矿窟。二幕无照明强制遇袭，可拉锈闸塌方阻援或撬矿车得补给。',kw:/苔石狼嗥古矿窟|苔石矿窟|荒草狼穴|废弃苔藓矿洞|灰岩狼穴/},
{id:'dg_sluice',n:'二阶·潮蚀沉钟旧水闸',x:81.8,y:39.6,l:'dungeon',f:'地牢',lv:'Lv.5–9',hub:'🌊 进阶阶梯地牢 · 6h潮汐钟/锈链泄水轮',npcs:'旧闸骸骨船长(Lv.9)、暗丝蛛母(Lv.8)',goods:'百炼冷钢、暗影蛛丝、完整魔晶、精铸蓝图、1–3金',note:'东海潮风港以南白垩海崖废弃潮汐船闸。退潮可抄货舱近路，涨潮浅水涉行(闪-10%/火-20%/雷+25%)，转铜轮可冲散骸骨群。',kw:/潮蚀沉钟旧水闸|沉钟旧闸|沉船旧闸|断塔毒蛛地窟/},
{id:'dg_sunspire',n:'三阶·炽沙日轮太阳碑廊',x:69.5,y:70.8,l:'dungeon',f:'地牢',lv:'Lv.10–16',hub:'☀️ 试炼阶梯地牢 · 灼热沙窟/黄铜日晷三镜',npcs:'灼沙日轮魔像(Lv.16)、熔砂巨虫、黄金守卫偶',goods:'赤沙烈焰晶核、星辉秘银、古代符文、魔导主材、5–12金',note:'赤沙大荒漠东北缘、沙棘驿西侧半埋沙丘古廊。全程🔥炽热(无炎抗每幕-8%HP)，校准三面黄铜日晷光镜可熔开封印宝库。',kw:/炽沙日轮太阳碑廊|灼沙太阳碑廊|太阳碑廊|炽沙碑廊/},
{id:'dg_frostlair',n:'四阶·冰脊古龙眠寒窟',x:31.8,y:21.2,l:'dungeon',f:'地牢',lv:'Lv.18–26',hub:'❄️ 极境阶梯地牢 · 绝对极寒/冰棱震落/《裂穹残脊》',npcs:'万年极地冰霜巨像(Lv.25)、霜翼飞龙、雷翼狮鹫',goods:'北境寒铁、极地冰晶、亚龙鳞片、高纯魔晶、15–35金',note:'凛冬圣脊雪山北段、银霜镇西北冰壁裂谷深处。全程❄️极寒(无御寒回蓝减半)，震落冰锥可晕重甲、烈焰融古龙棺削首领20%冰甲。',kw:/冰脊古龙眠寒窟|冰脊古代龙眠秘窟|古龙眠寒窟|冰脊寒窟/},
{id:'bell_meadow',n:'绯铃花海 · 晨露牧风原',x:46.5,y:69.5,l:'main',f:'中立',lv:'Lv.6–16',hub:'🔔 绯铃角魔高原花海/玫瑰岩盐换花蜜',npcs:'蜜铃(Lv.10)、铃薇(Lv.13)',goods:'绯铃花蜜、花海草茶、双生铃木偶',note:'苍风圣原正南向阳缓坡花海，纯女自由氏族绯铃角魔家园；携琥珀盐泉玫瑰岩盐前来最易赢得信赖。',kw:/绯铃花海|晨露牧风原|听风铃树|晒蜜玻璃廊|岩盐石桌花亭/},
{id:'snow_rabbit_hollow',n:'寒镜雪洼 · 霜米冰窟',x:31.2,y:26.8,l:'main',f:'中立',lv:'Lv.6–15',hub:'❄️ 极北雪兔冰谷/消暑按摩换雪兔酿',npcs:'雪糯(Lv.8)、米霜(Lv.12)',goods:'新鲜/三年/五年雪兔酿、寒霜雪米',note:'凛冬雪山西侧隐秘背阴冰谷，纯女极北雪兔裔秘居；换毛期燥热贴蓝冰散热，帮其消暑按摩可获珍藏雪兔酿。',kw:/寒镜雪洼|霜米冰窟|寒镜蓝冰台|冰泉雪米梯田|雪兔毛皮雪屋/},
{id:'lily_fairy_glade',n:'铃兰荫林 · 橡果微光谷',x:26.2,y:54.2,l:'main',f:'精灵',lv:'Lv.6–16',hub:'🧚 森林妖精秘境/妖精之泪治愈奇药',npcs:'青芽(Lv.14)、铃露(Lv.9)',goods:'森林妖精之泪、橡果浆果点心',note:'翡翠高原北麓古橡微光谷，纯女低空微翼森林妖精聚落；纯良爱哭却藏惊人怪力，眼泪外敷内服疗效惊人。',kw:/铃兰荫林|橡果微光谷|巨橡树心集露厅|铃兰晨露苔台|树顶松果储粮屋|萤火聚灵泉/},
{id:'dg_starabyss',n:'五阶·太古星辉裂隙深渊',x:49.8,y:50.8,l:'dungeon',f:'奇观',lv:'Lv.28–45+',hub:'🌌 传说终局地牢 · 重力轮换/残星三碑/团本攻坚',npcs:'泰坦守卫(Lv.32)、霜火九头蛇(Lv.32)、魔龙分影(Lv.45)、星穹裁决偶(Lv.80)',goods:'太古圣遗铭片、霸主核、史诗神兵图、35–100金',note:'沉没星辉神殿底层崩塌井道下（暗连星陨环礁）。单双层轮换低重力浮空与星蚀重压，拆3座残星方尖碑破首领30%壁垒，支持携军势团本攻坚。',kw:/太古星辉裂隙深渊|星辉裂隙深渊|深渊裂隙地窟/},
{id:'dg_bloodcrypt',n:'六阶·猩红灾厄血狱',x:18.2,y:68.5,l:'dungeon',f:'地牢',lv:'Lv.45–56',hub:'🩸 霸主血狱地牢 · 血雾噬疗/三赤月血印碑',npcs:'猩红血狱大公爵残影(Lv.54)、血狱堕落骑士、裂谷血蛛王',goods:'真祖凝血魔晶、史诗暗夜神兵胚材、高阶暗教秘卷、40–90金',note:'永夜魔境绯月古堡与盘蛇温泉谷间黑曜沉骨裂谷深处。非血族治疗-25%/吸血暗伤+20%，二幕击碎三赤月血印碑可封禁首领重生。',kw:/猩红灾厄血狱|永夜沉骨回廊|猩红血狱/},
{id:'dg_goldtomb',n:'七阶·沉沙黄金太阳王陵',x:58.5,y:81.2,l:'dungeon',f:'地牢',lv:'Lv.58–70',hub:'☀️ 传说王陵地牢 · 永昼炙阳/十二星官沙漏/守墓圣女',npcs:'妮菲塔丽(Lv.52守墓圣女)、日轮法老王偶(Lv.68)、熔岩蝎帝',goods:'传说太阳金精、星陨遗兵升阶核、太古太阳铭文、120–240金',note:'赤沙大荒漠枯骨沙峡西南流沙漩涡核心。无高阶炎抗每幕扣12%HP，二幕校准十二星官沙漏直面第一纪元日轮法老王偶。',kw:/沉沙黄金太阳王陵|黄金太阳王陵|太阳王陵/},
{id:'dg_abyssal_trench',n:'八阶·海渊归墟古神殿',x:93.2,y:66.5,l:'dungeon',f:'地牢',lv:'Lv.72–82',hub:'🌊 灭国海渊地牢 · 万米水压/水面舰炮+水下协同',npcs:'利维坦子体(Lv.80)、深渊克拉肯巨妖、归墟噬魂海蛇',goods:'神话海渊神鳞、传奇舰船主炮核、深海星泪神石、220–400金',note:'东海星陨环礁东南归墟海眼。强制水下独立战区＋海陆双线协同：水面自船舰炮压制海面触手，水下突击队潜斩古神锚柱。',kw:/海渊归墟|沉没古神殿|归墟海眼/},
{id:'dg_celestial_vault',n:'九阶·苍穹星蚀裁决圣殿',x:54.5,y:16.5,l:'dungeon',f:'奇观',lv:'Lv.85–95+',hub:'🌌 神话终局团本 · 星蚀禁复技/四象圣纹锁链',npcs:'太古星穹裁决机神·终焉零号(Lv.92)、星蚀堕落天兵、苍穹构装龙',goods:'神话创世星核、全属性突破圣印、终局史诗尊号、400–800金',note:'万米云海极北星蚀裂隙核心，全大陆巅峰团本。单回合禁复用同技，须携伴侣连携与灵体合体技同步击碎光暗霜焰四象石碑。',kw:/苍穹星蚀|旧约裁决圣殿|星蚀裁决圣殿/}
,
{id:'w_eldran',n:'艾尔德兰大陆（九大板块 · 92节点）',x:24.5,y:48.0,l:'world',f:'人族',lv:'Lv.1–100',hub:'🏰 点击下方按钮钻入艾尔德兰五层全境舆图',npcs:'圣辉帝国、极北龙域、永夜魔境、翡翠林海、苍风圣原、赤沙大荒漠、星陨悬庭与东海外海',goods:'红龙酿、雪兔酿、绯铃花蜜、精灵丝绸、山岭精钢',note:'银辉纪元 412 年的核心古大陆，保留 100% 原版高清底图与 88 处精准地标节点。',kw:/^__WORLD_ELDRAN__$/},
{id:'w_fogbelt',n:'星蚀绝雾航道（极东跨洋星隙）',x:50.0,y:45.0,l:'world',f:'海洋',lv:'Lv.1–40',hub:'⛵ 双轨航线：定期星隙客船(15金·2.5日) / 自驾旗舰与太古星帆(1日)',npcs:'塞西尔（银锚湾）、洛伦佐（望彼岸栈桥）',goods:'星隙漂流货箱、无铭星铜罗盘',note:'四百十二年前银辉灾变撕开的极东雾海风暴带，如今随银辉旧约剥落周期性裂出通往镜海白城的季风星隙。',kw:/星蚀绝雾|星隙航道/},
{id:'w_venizia',n:'镜海自由群岛 · 维涅齐亚（12节点）',x:70.0,y:47.0,l:'world',f:'镜海',lv:'Lv.1–60',hub:'🪞 点击下方按钮钻入维涅齐亚水城运河高清图',npcs:'切莱丝特、比安卡、索蕾娅、佩特拉、缪琳、洛蕾塔、瓦妮莎、珂赛特、娜塔莎、洛伦佐',goods:'星纹琉璃、留影琉璃珠、月辉香露、跨洋双陆套利奇珍',note:'坐落于暖流礁湖的中立西幻威尼斯自由水城，白昼优雅繁华、入夜假面暗流全开，汇聚羽蛇/月光蛾/白玉石像鬼/琉璃水母等异域族群。',kw:/^__WORLD_VENIZIA__$/},
{id:'w_eastfog',n:'东方未知雾海（雾海东陆 · 留白）',x:89.0,y:52.0,l:'world',f:'未知',lv:'未探明',hub:'🌅 金色海雾深处 · 未来新大陆留白疆域',npcs:'偶尔驶入望彼岸栈桥的神秘东方来船与远洋商旅',goods:'彼岸异域香料、无字白玉海螺、残缺东海星图',note:'望彼岸巨灯塔以东的浓郁金色海雾带，尚未被任何海图完整测绘——等待创作者未来亲手落笔全新大陆！',kw:/东方未知雾海|雾海东陆/},
{id:'ven_grand_canal',n:'维涅齐亚·黄金拱桥大运河',x:47.5,y:45.5,l:'venizia',f:'镜海',lv:'Lv.1–35',hub:'🪞 主岛核心水脉 · 假面商业街与贡多拉总泊',npcs:'珂赛特（流金贡多拉船娘）、切莱丝特',goods:'公证假面(2金)、威尼斯蕾丝面具、运河甜酒',note:'贯通维涅齐亚主岛的 S 形碧蓝水脉，白日白石金桥贡多拉如织，入夜浮现发光蓝星藻与透明水母。',kw:/黄金拱桥|维涅齐亚.*大运河|大运河|维涅齐亚/},
{id:'ven_doge_plaza',n:'维涅齐亚·圣星钟楼总督广场',x:46.5,y:26.5,l:'venizia',f:'镜海',lv:'Lv.10–55',hub:'🏛️ 白镜总督府 · 假面公证与百人舞会圣殿',npcs:'切莱丝特（白镜女总督）、佩特拉（白玉护卫长）',goods:'白镜假面豁免印、城邦商契公证',note:'大理石临海广场与百米鎏金星顶大钟楼，白天为总督府政务中心，佩特拉常在钟楼檐角抱剑“装雕塑”晒太阳。',kw:/圣星钟楼|白镜总督|总督广场|总督府/},
{id:'ven_auction_house',n:'维涅齐亚·星镜跨洋大拍卖行',x:36.0,y:34.5,l:'venizia',f:'镜海',lv:'Lv.5–40',hub:'⚖️ 双陆套利中心 · 星镜金行与房产交易',npcs:'瓦妮莎（金牌拍卖师）、索蕾娅（常客）',goods:'双陆高溢价奇珍、运河水阁地契、星纹附魔卷轴',note:'彩绘星象琉璃穹顶大殿，艾尔德兰特产运来此地享 ×1.8–2.5 溢价；每周五晚开启戴面具的「星镜秘宝夜拍」。',kw:/星镜.*拍卖行|跨洋大拍卖行|星镜金行/},
{id:'ven_opera_house',n:'维涅齐亚·镜海假面大歌剧院',x:60.5,y:37.5,l:'venizia',f:'镜海',lv:'Lv.10–40',hub:'🎭 水上巴洛克歌剧院 · 昼歌夜谍双面舞台',npcs:'比安卡（首席红伶/鸦面掌灯人）',goods:'歌剧包厢金券、月光蛾调香露',note:'建在运河交汇处的水上华丽歌剧院，白昼一票难求，入夜包厢帷幕之后则是各路假面掮客交换秘闻的温床。',kw:/假面大歌剧院|镜海歌剧院|假面歌剧院/},
{id:'ven_canal_villa',n:'维涅齐亚·运河水阁与水上商馆',x:39.0,y:57.5,l:'venizia',f:'镜海',lv:'Lv.1–50',hub:'🌹 玩家专属私产 · 12金/周租住或380金永久白石地契',npcs:'瓦妮莎（房产交割）、留守伴侣',goods:'跨洋货栈周净利(25–45金)、私密玫瑰露台',note:'临运河独立双层白石私家水阁，一层私人贡多拉泊门与跨洋分店，二层白玫瑰露台入夜可赏发光水母。',kw:/运河水阁|水上商馆|水阁私产/},
{id:'ven_shadow_alley',n:'维涅齐亚·锈铃水巷暗市',x:31.5,y:51.0,l:'venizia',f:'镜海',lv:'Lv.15–42',hub:'🕯️ 入夜暗面 · 沉潮暗阁（鸦面会）黑市入口',npcs:'比安卡（掌灯人）、暗阁掮客',goods:'无记名假面盲拍、违禁遗物、双陆隐秘情报',note:'主岛西南古老幽窄石桥水道，白日静谧无人问津，每晚 21:00 暮钟响起后亮起暗红丝绒灯笼化作黑金暗市。',kw:/锈铃水巷|沉潮暗阁|鸦面会/},
{id:'ven_silver_harbor',n:'维涅齐亚·银雾西港',x:14.5,y:48.0,l:'venizia',f:'镜海',lv:'Lv.1–30',hub:'⚓ 艾尔德兰来船登陆口 · 星隙客船码头与海务站',npcs:'洛伦佐（老舵手）、塞西尔海务测绘书记',goods:'星隙客船返程票(15金)、基础公证假面(2金)',note:'面向艾尔德兰方向的半月白石防波堤深水港，所有穿出极东雾带的定期客船与玩家舰船皆先在此泊岸。',kw:/银雾西港|维涅齐亚.*西港/},
{id:'ven_glass_island',n:'维涅齐亚·炽窑星琉璃工坊岛',x:18.0,y:20.5,l:'venizia',f:'镜海',lv:'Lv.10–35',hub:'🔮 工艺圣地(+10%炼金/附魔/技师) · 独家星纹琉璃',npcs:'洛蕾塔（星琉璃大匠师姐）、虹翎（羽蛇裔星羽学徒）',goods:'星纹留影琉璃珠、破幻星镜佩饰、星隙六分仪、海月微光灯',note:'主岛北偏西独立红砖拱窑与彩绘玻璃岛，日夜窑火通明，可随洛蕾塔习得四门独家【星纹琉璃】造物配方。',kw:/炽窑.*琉璃|星琉璃.*岛|炽窑工坊/},
{id:'ven_horizon_tower',n:'维涅齐亚·望彼岸巨灯塔',x:83.0,y:34.5,l:'venizia',f:'镜海',lv:'Lv.15–45',hub:'🗼 东岸远征栈桥 · 东方来船泊地与防雾改船',npcs:'索蕾娅（羽蛇星象使节）、洛伦佐（独眼老舵手）',goods:'异域残缺海图、舰船防雾改装、无铭星铜罗盘',note:'水城最东端百米白玉鎏金星镜巨灯塔，夜射星光刺破东方无尽金色海雾；东端栈桥通向尚未探明的未知远海。',kw:/望彼岸|巨灯塔|东岸远征栈桥|远征栈桥/},
{id:'ven_blackswan_reef',n:'维涅齐亚·黑天鹅暗礁泊地',x:71.5,y:74.5,l:'venizia',f:'镜海',lv:'Lv.18–45',hub:'🎲 午夜豪华赌船「黑天鹅号」· 合法假面决斗场',npcs:'娜塔莎（月光蛾女赌皇）',goods:'船契豪赌、暗黑情报、秘藏夜酒',note:'东南玄武岩环礁雾湾，不受白昼禁武令约束；每晚午夜至黎明前，黑金三桅赌船「黑天鹅号」悄然浮现泊此。',kw:/黑天鹅暗礁|黑天鹅号|黑天鹅夜船/},
{id:'ven_jelly_atoll',n:'维涅齐亚·海月珊瑚环礁',x:22.0,y:76.5,l:'venizia',f:'镜海',lv:'Lv.8–28',hub:'🫧 琉璃水母栖居浅湾 · 发光星藻采集圣地',npcs:'缪琳（海月引水员）',goods:'发光星藻、海月珍珠、潮汐宁神露',note:'西南澄澈暖流浅湾，满布夜光珊瑚与星藻，是琉璃水母裔的家园与下潜潮汐沉城前的补给泊地。',kw:/海月珊瑚环礁|海月浅湾/},
{id:'ven_sunken_ruins',n:'维涅齐亚·潮汐沉城水底遗迹',x:47.5,y:67.5,l:'venizia',f:'奇观',lv:'Lv.16–45',hub:'🌊 双潮态秘境 · 白昼退潮陆探 × 夜晚涨潮水下激战',npcs:'缪琳（潜海向导）、太古星镜构装体(Lv.38)、镜潮海龙兽(Lv.45)',goods:'第一纪元白玉星核、太古发条核心、古星图残片',note:'沉睡在主岛南侧浅海下的第一纪元白玉古遗迹，白昼浅退可陆探，入夜涨潮接入水下独立战区，五月海婚大典全层大退潮。',kw:/潮汐沉城|白玉水底遗迹|沉没古水城/},
{id:'inf_crimson_palace',n:'炽渊炼狱·赤曜黑曜王庭（猩红悬宫）',x:50.0,y:18.0,l:'inferno',f:'炼狱',lv:'Lv.46–84',hub:'👑 炼狱至高权力中枢 · 赤血斗技剧场 · 赤曜离境通行印审批',npcs:'赫卡蒂娅（赤狱女王Lv.84·完璧）、贝洛娜（斗技女大公Lv.56）、赛芙琳（血契律官Lv.46）',goods:'王庭大血契、斗技重赏、赤曜离境通行印、炼狱爵位册封',note:'十二根百米焦铁巨链悬吊于沸腾熔海之上的红黑哥特悬空皇宫；内设赤血斗技剧场，一切私仇在此公开生死决斗。',kw:/猩红悬宫|赤曜黑曜王庭|赤曜王庭|赤血斗技|血契枢密殿/},
{id:'inf_ash_citadel',n:'炽渊炼狱·灰烬熔炉大城（焦铜皇都）',x:48.0,y:48.0,l:'inferno',f:'炼狱',lv:'Lv.10–48',hub:'⚒️ 千炉铁坊（唯一可熔冥渊残金锻【狱】神兵）· 炭渊赤泉馆 · 灰烬黑曜公馆',npcs:'维尔加（首席大锻主Lv.48）、赫拉（三尾狱犬铁匠娘Lv.26）、绯黛（赤泉炙酒坊老板娘Lv.24）',goods:'【狱】六职神兵/防具锻造、凝霜赤菌酿、火山红泉灰浴、黑曜岩板炙兽肉、灰烬公馆置业',note:'下界第一繁华安全主城，三层火山壁建筑严禁私斗；常驻地狱最惬意舒适的家园与【狱】前缀装备终极锻造圣地。',kw:/灰烬熔炉大城|焦铜皇都|千炉铁坊|炭渊赤泉|焦骨炙酒坊|灰烬黑曜公馆|余烬长街/},
{id:'inf_ashen_ferry',n:'炽渊炼狱·暗砂渡口（魂灯镇）',x:15.0,y:74.0,l:'inferno',f:'炼狱',lv:'Lv.1–42',hub:'🏮 死亡坠落第一站 · 往生账房 · 静默灯馆 · 灰河码头',npcs:'冥织（冥河司账大执事Lv.42）、烬灯（灰河摆渡少女Lv.18）',goods:'亡魂登记、低阶还阳委托、安全休整客栈、3/21–23万灯归烬夜跨界冥信',note:'墨黑静水灰河岸与火山暗砂古镇，排满暗绯与惨白引魂提灯；表界死斗阵亡残魂的默认苏醒之地。',kw:/暗砂渡口|魂灯镇|往生账房|静默灯馆|灰河码头/},
{id:'inf_crimson_spores',n:'炽渊炼狱·绯伞菌都（暗红孢林）',x:18.0,y:34.0,l:'inferno',f:'炼狱',lv:'Lv.15–45',hub:'🍄 夜光菌灵自治领 · 红伞集树冠集市 · 凝霜赤菌酿唯一产地',npcs:'莫莉亚（绯伞菌林女大公Lv.45）',goods:'凝霜赤菌酿（表界族24h减半虚弱）、绯梦菌酒、红伞蜜烤孢子、红伞幽孢精华',note:'巨型暗红夜光伞菌连成的暗黑奇诡森林，清凉幽香，是表界旅者入狱补给救命解热药酿与避暑享乐的首选圣地。',kw:/绯伞菌都|暗红孢林|红伞集|红伞孢雾/},
{id:'inf_gray_mycelium',n:'炽渊炼狱·灰烬枯菌谷',x:10.0,y:54.0,l:'inferno',f:'炼狱',lv:'Lv.12–30',hub:'🌫️ 炭灰菌灵隐居秘谷 · 抗热解毒药草与安神采药亭',npcs:'灰笠（枯菌采药娘Lv.20）',goods:'安神药膏、幽孢解毒散、烟灰菌墨、抗热草药',note:'终年飘落银灰火山雪的静谧低谷，温善怕生的采药娘灰笠常在此替受伤落难者熬制平价药膏。',kw:/灰烬枯菌谷|枯菌谷/},
{id:'inf_obsidian_gate',n:'炽渊炼狱·黑曜星门回廊（焦铁要塞）',x:84.0,y:46.0,l:'inferno',f:'炼狱',lv:'Lv.35–55',hub:'⛓️ 跨界黑曜星门枢纽 · 三尾狱犬军团防务 · 《赤狱禁离令》关卡',npcs:'刻尔维娅（黑曜星门大狱长Lv.50）',goods:'跨界星门通行核验（需王庭离境通行印·7天冷却）、8:1表界锚点直连',note:'扼守所有跨界星门裂隙的巍峨黑铁要塞，大狱长刻尔维娅铁血拦截一切无印离境者；强闯逃出将遭全炼狱通缉！',kw:/黑曜星门回廊|焦铁要塞|星门海关|黑曜星门/},
{id:'inf_basalt_abyss',n:'炽渊炼狱·玄武岩熔柱深渊（炭骨矿场）',x:78.0,y:20.0,l:'inferno',f:'炼狱',lv:'Lv.30–48',hub:'⛏️ 六棱玄武岩柱林采矿栈道 · 玄黑曜与幽火冥晶主矿区',npcs:'玄岩采矿工头、熔岩玄兽(Lv.34–46)',goods:'精炼玄黑曜石、精炼炭渊黑曜、幽火冥晶、赤狱真火核',note:'万千巨型六棱黑曜玄武岩柱林立的炽热裂谷，产出建造黑曜星门与锻造【狱】装备不可或缺的基础稀材。',kw:/玄武岩熔柱深渊|玄武岩熔柱|炭骨矿场/},
{id:'inf_starfall_wastes',n:'炽渊炼狱·古星陨焦土（残骸战堡）',x:82.0,y:78.0,l:'inferno',f:'炼狱',lv:'Lv.45–68',hub:'☄️ 412年前银辉星陨贯破地核巨坑 · 【冥渊残金】与【绯曜星髓】唯一主产地！',npcs:'星陨熔岩巨像(Lv.52)、太古焦骨守卫(Lv.64)',goods:'冥渊残金（表界天价80–140金/锭）、绯曜星髓、赤狱真火核、太古星陨残片',note:'终局高危矿域，未穿【狱】防具的表界探险者寸步难行；成功采掘冥渊残金带回即可直铸全族超阶【狱】神兵！',kw:/古星陨焦土|残骸战堡|星陨焦土/},
{id:'inf_magma_sea',n:'炽渊炼狱·熔岩暗海（焦铁浮岛）',x:48.0,y:80.0,l:'inferno',f:'炼狱',lv:'Lv.20–45',hub:'🌋 焦铁浮舟内海航运 · 熔岩暗海垂钓台（熔鳞火鱼/赤曜残金蚌）',npcs:'焦铁浮舟舵手、熔海钓客',goods:'熔鳞火鱼、赤渊骨晶鳗、赤曜残金蚌（可开冥渊残金碎粒）、赤海商货',note:'广阔暗红龟裂熔岩内海与铆钉焦铁浮岛，可乘耐热黑铁浮舟穿梭南境或在悬铁钓台垂钓大陆绝迹的熔岩珍鱼。',kw:/熔岩暗海|焦铁浮岛|焦铁浮舟/},
{id:'inf_blood_bazaar',n:'炽渊炼狱·无尽血契暗市（暗炉地下街）',x:32.0,y:60.0,l:'inferno',f:'炼狱',lv:'Lv.18–45',hub:'🎭 灰色地下拍卖长廊 · 幻形面具（伪装入人族城）· 黑市偷渡密道情报',npcs:'鸦瞳（暗市黑心女掌柜Lv.38 · 刻尔维娅叛逆妹妹）',goods:'高阶幻形面具、【狱】蓝图残卷、表界走私禁物、天价偷渡暗线情报',note:'不问生死出身的红灯地下暗巷，只要出得起赤币或表界珍宝，女掌柜鸦瞳连绕过亲姐星门关卡的绝密偷渡路都敢卖。',kw:/无尽血契暗市|暗炉地下街|地狱黑市/}
];
var MAP_EDGES = [
['ice_canyon','frost_dome',20,'land'],['frost_dome','dragon_cliff',50,'land'],['frost_dome','snow_post',60,'land'],
['ice_canyon','abyss_canyon',40,'land'],['abyss_canyon','dragon_cliff',35,'land'],['dragon_cliff','dragon_nest',30,'land'],['dragon_nest','red_court',60,'land'],['dragon_nest','thunder_step',40,'land'],
['snow_post','thunder_step',50,'land'],['snow_post','silverfrost',30,'land'],['snow_post','anvil',70,'land'],
['thunder_step','dragon_city',40,'land'],['dragon_city','red_court',20,'land'],['dragon_city','frostiron',100,'land'],
['silverfrost','anvil',60,'land'],['silverfrost','warcry',70,'land'],['anvil','frostiron',30,'land'],
['frostiron','holy_cap',110,'land'],['frostiron','aurelia',70,'land'],['frostiron','whitestone',80,'land'],
['holy_cap','cloud_keep',25,'land'],['holy_cap','aurelia',25,'land'],['holy_cap','bell_city',25,'land'],
['holy_cap','tidewind',50,'land'],
['holy_cap','est_sdc_red',5,'land'],['holy_cap','est_sdc_white',7,'land'],['holy_cap','est_sdc_black',9,'land'],['holy_cap','est_sdc_frostfire',11,'land'],['holy_cap','est_sdc_thunderfire',9,'land'],['holy_cap','est_sdc_frostbolt',8,'land'],['holy_cap','est_sdc_abyss',10,'land'],['est_sdc_frostbolt','aurelia',14,'land'],['est_sdc_abyss','amber_wine',12,'land'],['est_sdc_abyss','tidewind',28,'land'],['est_sdc_thunderfire','tidewind',26,'land'],['est_sdc_white','cloud_keep',18,'land'],['aurelia','bell_city',20,'land'],['aurelia','whitestone',30,'land'],
['bell_city','mirror_lake',40,'land'],['whitestone','mirror_lake',40,'land'],['whitestone','oak_town',50,'land'],
['mirror_lake','velvet',50,'land'],['mirror_lake','moonhook',60,'land'],['mirror_lake','oak_town',70,'land'],
['tidewind','moonhook',40,'land'],['moonhook','silveranchor',50,'land'],['velvet','silveranchor',70,'land'],
['velvet','chronos',60,'land'],['velvet','crimson_desert',80,'land'],['oak_town','robul',30,'land'],
['oak_town','chronos',80,'land'],['robul','warcry',50,'land'],['robul','twilight_pass',70,'land'],
['robul','centaur_plain',70,'land'],['robul','chronos',60,'land'],['warcry','twilight_pass',90,'land'],
['twilight_pass','dark_palace',70,'land'],['twilight_pass','dark_forest',70,'land'],['twilight_pass','blood_castle',60,'land'],
['dark_palace','dark_forest',50,'land'],['dark_palace','blood_castle',50,'land'],['blood_castle','snake_valley',50,'land'],
['snake_valley','world_tree',80,'land'],['world_tree','root_market',40,'land'],['root_market','arcadia',30,'land'],
['root_market','robul',100,'land'],['arcadia','centaur_plain',60,'land'],['arcadia','starbay_main',90,'land'],
['centaur_plain','chronos',50,'land'],['centaur_plain','rift_lake',50,'land'],['centaur_plain','starbay_main',90,'land'],
['chronos','rift_lake',50,'land'],['rift_lake','star_well',22,'land'],['star_well','crimson_desert',30,'land'],['star_well','redrock_lion',26,'land'],['redrock_lion','crimson_desert',28,'land'],['redrock_lion','amber_salt',26,'land'],['crimson_desert','amber_salt',24,'land'],['amber_salt','starbay_main',68,'land'],['amber_salt','freshscale',42,'land'],['crimson_desert','bone_gorge',18,'land'],['bone_gorge','seabuckthorn',22,'land'],['crimson_desert','seabuckthorn',35,'land'],['seabuckthorn','azure_port',25,'land'],
['crimson_desert','silveranchor',100,'land'],
['sea_anchor','sea_crimson',60,'sea'],['sea_crimson','sea_wreck',70,'sea'],['sea_wreck','sea_atoll',100,'sea'],
['sea_anchor','sea_moon',40,'sea'],['sea_moon','sea_tidewind',40,'sea'],['sea_tidewind','sea_crimson',50,'sea'],['sea_anchor','sea_azure',45,'sea'],
['sea_azure','sea_starbay',60,'sea'],['sea_starbay','sea_mermaid',15,'sea'],['sea_anchor','sea_fogreef',55,'sea'],['sea_fogreef','sea_wreck',55,'sea'],['sea_fogreef','sea_atoll',85,'sea'],['sea_crimson','sea_brokenanchor',85,'sea'],['sea_wreck','sea_brokenanchor',65,'sea'],['sea_starbay','sea_tidewhisper',55,'sea'],['sea_tidewhisper','sea_azure',65,'sea'],['sea_anchor','sea_sailbay',35,'sea'],['sea_azure','sea_sailbay',30,'sea'],
['und_drow','und_crack',30,'under'],['und_crack','und_blood',60,'under'],['und_blood','und_sewer',140,'under'],
['und_sewer','und_prison',20,'under'],['und_sewer','und_temple',120,'under'],
['sky_court','sky_sat',4,'sky'],['sky_court','sky_fall',4,'sky'],['sky_court','sky_thermal',16,'sky'],
['sky_court','sky_halo',20,'sky'],['sky_court','sky_rift',16,'sky'],['sky_thermal','sky_keep',12,'sky'],
['sky_keep','sky_halo',6,'sky']
,
['velvet','azure_port',35,'land'],['silveranchor','azure_port',40,'land'],['azure_port','freshscale',12,'land'],
['freshscale','starbay_main',65,'land'],['bell_city','amber_wine',10,'land'],['bell_city','whitedew_abbey',14,'land'],
['whitedew_abbey','mirror_lake',14,'land'],['aurelia','herb_village',10,'land'],['whitestone','lily_valley',16,'land'],
['lily_valley','mirror_lake',16,'land'],['velvet','windmill_town',12,'land'],['windmill_town','lily_valley',20,'land'],
['frostiron','coldpine',14,'land'],['coldpine','aurelia',32,'land'],['coldpine','mistpine',18,'land'],
['mistpine','anvil',22,'land'],['mistpine','whitestone',22,'land'],['oak_town','birch_farm',10,'land'],
['birch_farm','robul',20,'land'],['oak_town','starfall_mine',28,'land'],['starfall_mine','chronos',20,'land'],
['starfall_mine','velvet',30,'land'],
['dg_mossmine','dg_sluice',65,'dungeon'],['dg_mossmine','dg_starabyss',42,'dungeon'],['dg_mossmine','dg_frostlair',55,'dungeon'],['dg_sluice','dg_sunspire',70,'dungeon'],['dg_sunspire','dg_starabyss',52,'dungeon'],['dg_frostlair','dg_starabyss',68,'dungeon'],['dg_starabyss','dg_bloodcrypt',58,'dungeon'],['dg_sunspire','dg_goldtomb',45,'dungeon'],['dg_bloodcrypt','dg_goldtomb',72,'dungeon'],['dg_goldtomb','dg_abyssal_trench',85,'dungeon'],['dg_frostlair','dg_celestial_vault',60,'dungeon'],['dg_starabyss','dg_celestial_vault',75,'dungeon'],
['blood_castle','purple_mist_valley',12,'land'],['purple_mist_valley','dream_abyss',6,'land'],['purple_mist_valley','snake_valley',18,'land'],['snake_valley','bone_wastes',16,'land'],['twilight_pass','harpy_cliff',12,'land'],['harpy_cliff','warcry',26,'land'],['robul','rotbone_hills',16,'land'],['rotbone_hills','twilight_pass',28,'land'],['rotbone_hills','dark_forest',34,'land'],['root_market','mist_deer_valley',10,'land'],['mist_deer_valley','lily_fairy_glade',14,'land'],['world_tree','glow_flower_valley',16,'land'],['glow_flower_valley','root_market',18,'land'],['robul','slime_cavern',24,'land'],['slime_cavern','centaur_plain',20,'land'],
['bell_meadow','centaur_plain',24,'land'],['bell_meadow','arcadia',32,'land'],['bell_meadow','redrock_lion',42,'land'],['bell_meadow','amber_salt',52,'land'],
['snow_rabbit_hollow','silverfrost',16,'land'],['snow_rabbit_hollow','dg_frostlair',22,'dungeon'],
['lily_fairy_glade','world_tree',18,'land'],['lily_fairy_glade','root_market',14,'land'],
['w_eldran','w_fogbelt',24,'sea'],['w_fogbelt','w_venizia',36,'sea'],['w_venizia','w_eastfog',18,'sea'],
['ven_silver_harbor','ven_grand_canal',1.5,'sea'],['ven_silver_harbor','ven_glass_island',2.0,'sea'],['ven_silver_harbor','ven_jelly_atoll',2.0,'sea'],
['ven_grand_canal','ven_doge_plaza',0.5,'land'],['ven_grand_canal','ven_auction_house',0.5,'land'],['ven_grand_canal','ven_opera_house',0.5,'land'],
['ven_grand_canal','ven_canal_villa',0.5,'land'],['ven_grand_canal','ven_shadow_alley',0.5,'land'],['ven_canal_villa','ven_shadow_alley',0.5,'land'],
['ven_doge_plaza','ven_glass_island',1.5,'sea'],['ven_opera_house','ven_horizon_tower',2.0,'sea'],['ven_grand_canal','ven_sunken_ruins',1.5,'sea'],
['ven_jelly_atoll','ven_sunken_ruins',1.5,'sea'],['ven_sunken_ruins','ven_blackswan_reef',2.0,'sea'],['ven_horizon_tower','ven_blackswan_reef',2.0,'sea'],
['inf_ashen_ferry','inf_gray_mycelium',1.5,'land'],['inf_ashen_ferry','inf_blood_bazaar',1.5,'land'],['inf_ashen_ferry','inf_magma_sea',2.0,'sea'],
['inf_gray_mycelium','inf_crimson_spores',1.5,'land'],['inf_crimson_spores','inf_ash_citadel',2.0,'land'],['inf_crimson_spores','inf_crimson_palace',2.5,'land'],
['inf_blood_bazaar','inf_ash_citadel',1.0,'land'],['inf_blood_bazaar','inf_magma_sea',1.5,'sea'],
['inf_ash_citadel','inf_crimson_palace',2.0,'land'],['inf_ash_citadel','inf_obsidian_gate',2.5,'land'],['inf_ash_citadel','inf_magma_sea',2.0,'sea'],
['inf_crimson_palace','inf_basalt_abyss',2.0,'land'],['inf_basalt_abyss','inf_obsidian_gate',2.0,'land'],
['inf_obsidian_gate','inf_starfall_wastes',2.5,'land'],['inf_magma_sea','inf_starfall_wastes',2.5,'sea']
];
var MAP_REALMS = [
{n:'极北龙域',col:'rgba(230,90,25,0.18)',bd:'#ff8a50',pts:'12,12 78,10 82,21 63,23 48,27 25,23 14,20'},
{n:'永夜魔境',col:'rgba(155,60,210,0.20)',bd:'#ce82ff',pts:'8,22 28,25 36,36 35,47 18,52 7,46'},
{n:'翡翠林海',col:'rgba(60,180,90,0.20)',bd:'#7ee08f',pts:'9,53 31,51 35,62 30,72 12,72 8,62'},
{n:'圣辉帝国',col:'rgba(235,195,85,0.18)',bd:'#ffe082',pts:'54,23 82,22 86,39 84,64 77,63 68,54 56,43 53,33'},
{n:'苍风圣原',col:'rgba(120,205,110,0.16)',bd:'#a8e6a3',pts:'36,53 58,53 56,68 41,69 35,61'},
{n:'赤沙大荒漠',col:'rgba(230,130,50,0.20)',bd:'#ffb74d',pts:'58,62 76,63 78,79 62,82 54,70'},
{n:'东海外海',col:'rgba(45,170,235,0.14)',bd:'#66d1ff',pts:'84,33 95,33 95,71 84,71'}
];
function eldMapFindPath(fromId,toId){
if(!fromId||!toId||fromId===toId)return null;
var adj={};
MAP_EDGES.forEach(function(e){
if(!adj[e[0]])adj[e[0]]=[];if(!adj[e[1]])adj[e[1]]=[];
adj[e[0]].push({to:e[1],w:e[2],m:e[3]});adj[e[1]].push({to:e[0],w:e[2],m:e[3]});
});
var dist={},prev={},vis={};dist[fromId]=0;
var q=[fromId];
while(q.length){
q.sort(function(a,b){return (dist[a]||1e9)-(dist[b]||1e9);});
var u=q.shift();if(vis[u])continue;vis[u]=1;
if(u===toId)break;
var ns=adj[u]||[];
for(var i=0;i<ns.length;i++){
var v=ns[i].to,nd=(dist[u]||0)+ns[i].w;
if(dist[v]===undefined||nd<dist[v]){dist[v]=nd;prev[v]=u;q.push(v);}
}
}
if(dist[toId]===undefined)return null;
var path=[],cur=toId;while(cur){path.unshift(cur);cur=prev[cur];}
return{path:path,hours:dist[toId]};
}
var MAP_LAYER_PARENT={
sky_court:'centaur_plain',sky_sat:'centaur_plain',sky_fall:'centaur_plain',sky_thermal:'dragon_city',sky_keep:'cloud_keep',sky_halo:'holy_cap',sky_rift:'rift_lake',
sea_anchor:'silveranchor',sea_tidewind:'tidewind',sea_moon:'moonhook',sea_crimson:'silveranchor',sea_wreck:'silveranchor',sea_atoll:'silveranchor',sea_azure:'azure_port',sea_starbay:'starbay_main',sea_mermaid:'starbay_main',sea_fogreef:'silveranchor',sea_brokenanchor:'silveranchor',sea_tidewhisper:'starbay_main',sea_sailbay:'azure_port',
und_drow:'world_tree',und_crack:'dark_forest',und_sewer:'holy_cap',und_prison:'holy_cap',und_temple:'centaur_plain',und_blood:'blood_castle',
dg_mossmine:'robul',dg_sluice:'tidewind',dg_sunspire:'crimson_desert',dg_frostlair:'silverfrost',dg_starabyss:'centaur_plain',dg_bloodcrypt:'blood_castle',dg_goldtomb:'bone_gorge',dg_abyssal_trench:'silveranchor',dg_celestial_vault:'rift_lake'
};
var MAP_SEA_COASTAL={sea_anchor:1,sea_tidewind:1,sea_moon:1,sea_azure:1,sea_starbay:1,sea_sailbay:1};
var MAP_SEA_OFFSHORE={sea_crimson:1,sea_wreck:1,sea_atoll:1,sea_fogreef:1,sea_brokenanchor:1,sea_tidewhisper:1};
var MAP_SEA_DEEP={sea_wreck:1,sea_atoll:1,sea_brokenanchor:1};
var MAP_COAST_PORTS={silveranchor:1,tidewind:1,moonhook:1,azure_port:1,starbay_main:1,freshscale:1,sea_anchor:1,sea_tidewind:1,sea_moon:1,sea_azure:1,sea_starbay:1,sea_sailbay:1};
var MAP_OCEAN_HUBS={silveranchor:1,sea_anchor:1,sea_brokenanchor:1};
var MAP_SKY_ISLES={sky_court:1,sky_sat:1,sky_fall:1};
function eldMapDetectLoc(locStr,layerK){
var s=String(locStr||'').trim();if(!s)return null;
var cands=MAP_NODES.filter(function(nd){return !layerK||nd.l===layerK;});
var best=null,bestScore=0;
for(var i=0;i<cands.length;i++){
var nd=cands[i],sc=0;
if(nd.kw){var m=s.match(nd.kw);if(m&&m[0])sc=m[0].length*10+(nd.l==='main'?0:2);}
var nParts=nd.n.split('·');
for(var p=0;p<nParts.length;p++){var np=nParts[p].trim();if(np.length>=2&&s.indexOf(np)!==-1){var ns=np.length*12+5;if(ns>sc)sc=ns;}}
if(sc>bestScore){bestScore=sc;best=nd;}
}
return best;
}
function eldMapDetectTrueLoc(locStr){
var s=String(locStr||'').trim();
if(!s)return{node:null,plane:'eldran',layer:'main'};
var infHit=eldMapDetectLoc(s,'inferno');
if(infHit||/炽渊炼狱|赤狱|猩红悬宫|赤曜黑曜王庭|灰烬熔炉大城|焦铜皇都|千炉铁坊|炭渊赤泉|焦骨炙酒坊|灰烬黑曜公馆|暗砂渡口|魂灯镇|往生账房|静默灯馆|绯伞菌都|暗红孢林|灰烬枯菌谷|黑曜星门回廊|焦铁要塞|玄武岩熔柱|炭骨矿场|古星陨焦土|熔岩暗海|焦铁浮岛|无尽血契暗市|暗炉地下街/.test(s)){
return{node:infHit||MAP_NODES.find(function(x){return x.id==='inf_ash_citadel';}),plane:'inferno',layer:'inferno'};
}
var venHit=eldMapDetectLoc(s,'venizia');
if(venHit||/维涅齐亚|镜海白城|镜海自由群岛|黄金拱桥|圣星钟楼|星镜跨洋|假面大歌剧院|运河水阁|锈铃水巷|沉潮暗阁|银雾西港|炽窑星琉璃|望彼岸|黑天鹅暗礁|黑天鹅号|海月珊瑚|潮汐沉城/.test(s)){
return{node:venHit||MAP_NODES.find(function(x){return x.id==='ven_grand_canal';}),plane:'venizia',layer:'venizia'};
}
var skyHit=eldMapDetectLoc(s,'sky');
if(skyHit&&(skyHit.id!=='sky_keep'||/空坪/.test(s))){
return{node:skyHit,plane:'eldran',layer:'sky'};
}
var seaHit=eldMapDetectLoc(s,'sea');
if(seaHit&&(seaHit.id==='sea_mermaid'||MAP_SEA_OFFSHORE[seaHit.id]||seaHit.id==='sea_sailbay')){
return{node:seaHit,plane:'eldran',layer:'sea'};
}
var undHit=eldMapDetectLoc(s,'under');
if(undHit)return{node:undHit,plane:'eldran',layer:'under'};
var dgHit=eldMapDetectLoc(s,'dungeon');
if(dgHit)return{node:dgHit,plane:'eldran',layer:'dungeon'};
var mainHit=eldMapDetectLoc(s,'main');
return{node:mainHit,plane:'eldran',layer:'main'};
}
function eldMapDetectForLayer(locStr,layerK){
var tl=eldMapDetectTrueLoc(locStr);
if(layerK==='inferno')return tl.plane==='inferno'?tl.node:null;
if(layerK==='venizia')return tl.plane==='venizia'?tl.node:null;
if(layerK==='world'){
if(tl.plane==='inferno')return null;
return MAP_NODES.find(function(x){return x.id===(tl.plane==='venizia'?'w_venizia':'w_eldran');})||null;
}
if(tl.plane!=='eldran')return null;
if(tl.node&&tl.layer===layerK)return tl.node;
if(layerK==='main'&&tl.node&&MAP_LAYER_PARENT[tl.node.id]){
return MAP_NODES.find(function(x){return x.id===MAP_LAYER_PARENT[tl.node.id];})||null;
}
if(layerK==='sea'&&tl.node&&tl.layer==='main'){
var sMatch=MAP_NODES.find(function(x){return x.l==='sea'&&MAP_SEA_COASTAL[x.id]&&MAP_LAYER_PARENT[x.id]===tl.node.id;});
if(sMatch)return sMatch;
}
return null;
}
function eldMapGetCaps(st){
var race=String((st&&st.种族)||''),acc=String((st&&st.饰品)||'');
var mts=Array.isArray(st&&st.坐骑)?st.坐骑:[],ptns=Array.isArray(st&&st.伴侣)?st.伴侣:[],allys=Array.isArray(st&&st.队友)?st.队友:[],servs=Array.isArray(st&&st.仆从)?st.仆从:[];
var asts=Array.isArray(st&&st.不动资产)?st.不动资产:[],bagS=(Array.isArray(st&&st.随身物品)?st.随身物品:[]).join(' ');
var actParty=ptns.concat(allys,servs).filter(function(x){return x&&String(x).trim()!=='无'&&!/不在场|留守|重伤休养/.test(String(x));});
var actMounts=mts.filter(function(x){return x&&String(x).trim()!=='无'&&!/不在场|留守|重伤休养/.test(String(x));});
var isDrgChild=/龙之子|半龙人/.test(race);
var isTrueDrgSelf=/龙/.test(race)&&!/亚龙|飞龙|地行龙|龙之子|半龙人|蜥|龙血/.test(race);
var hasTrueDrg=isTrueDrgSelf||actParty.some(function(x){return /真龙|红龙|白龙|黑龙|银龙|霜焰|雷炎|冰雷|堕落魔龙/.test(String(x))&&!/龙之子|半龙人|亚龙|飞龙|地行龙/.test(String(x));});
var hasFlyMount=actMounts.some(function(x){return /飞龙|狮鹫|翼马|天马|龙鹰|真龙|红龙|白龙|黑龙|银龙/.test(String(x))&&!/地行龙|陆行|未系马鞍/.test(String(x));});
var hasWingRace=/哈比|星裔|星民|飞龙|羽蛇|天翼/.test(race);
var canFly=!!(hasTrueDrg||hasFlyMount||hasWingRace);
var astS=asts.join(' ');
var hasStarSail=/太古星帆/.test(astS+' '+bagS);
var hasShip=hasStarSail||asts.some(function(x){return /船员[：:]|周航运利[：:]|舰船|快船|商船|旗舰|战船/.test(String(x));});
var hasHorse=actMounts.some(function(x){return !/未系马鞍/.test(String(x));});
var hasMagSaddle=actMounts.some(function(x){return /【(?:魔导|史诗)】[^|｜}]*鞍/.test(String(x));});
var isMer=/人鱼|海妖|水母|塞壬/.test(race)||actParty.some(function(x){return /人鱼|海妖|琉璃水母/.test(String(x));})||/避水呼吸面罩|避水秘药|避水药|水下呼吸|潮汐珍珠|深海星泪|避水祝福/.test(bagS+' '+acc);
var isCen=/人马/.test(race),hasWindAnk=/苍风银铃脚链/.test(acc);
return{race:race,isDrgChild:isDrgChild,hasTrueDrg:hasTrueDrg,hasFlyMount:hasFlyMount,hasWingRace:hasWingRace,canFly:canFly,hasShip:hasShip,hasStarSail:hasStarSail,hasHorse:hasHorse,hasMagSaddle:hasMagSaddle,isMer:isMer,isCen:isCen,hasWindAnk:hasWindAnk};
}
function eldMapTravelInfo(st,baseH,isSeaOrSky,tgtId,useRelay){
var c=eldMapGetCaps(st);
var wth=(String((st&&st.时间)||'').split(/\s*[·•]\s*/)[2]||'晴');
var mode='步行',mult=1.0,tags=[];
if(isSeaOrSky==='inferno'){
  if(tgtId==='inf_magma_sea'&&!c.canFly){mode='🌋 焦铁浮舟渡熔海';mult=0.65;tags.push('耐热黑铁浮舟航行');}
  else if(c.hasTrueDrg){mode='🐉 真龙振翼 / 托翼之礼';mult=0.20;tags.push('炼狱低空掠飞');}
  else if(c.hasFlyMount||c.hasWingRace){mode='🪽 飞行坐骑 / 羽翼空行';mult=0.32;tags.push('炼狱空行');}
  else if(c.isDrgChild){mode='🪽 半龙翼低空掠行';mult=0.45;tags.push('低空越崖免摔');}
  else if(c.isCen){mode='🐎 人马风裔疾驰';mult=0.50;tags.push('疾驰穿行');}
  else if(c.hasHorse){mode='🏇 跨乘战马/坐骑';mult=0.55;if(c.hasMagSaddle){mult*=0.80;tags.push('魔导/史诗马鞍-20%');}}
  else{mode='🔥 炼狱徒步跋涉';mult=1.0;tags.push('里世界无官道驿马');}
}else if(isSeaOrSky==='venizia'){
  var isVenLag=/^(?:ven_glass_island|ven_jelly_atoll|ven_blackswan_reef|ven_sunken_ruins)$/.test(tgtId||'');
  if(c.hasTrueDrg){mode='🐉 真龙振翼 / 托翼之礼';mult=0.30;tags.push('礁湖高空直飞');}
  else if(c.hasFlyMount||c.hasWingRace){mode='🪽 飞行坐骑 / 羽翼空行';mult=0.45;tags.push('水城空行');}
  else if(isVenLag){mode='⛵ 维涅齐亚礁湖渡船';mult=0.85;tags.push('群岛内海短途渡船');}
  else{mode='🚣 流金贡多拉 / 水巷步行';mult=1.0;tags.push('水城运河网');}
}else if(isSeaOrSky==='under'){mode='🕳️ 地渊潜行 / 暗渠穿行';mult=1.0;tags.push('地下通道禁高空直飞');}
else if(tgtId==='sea_mermaid'){mode=c.isMer?'🧜 潮汐潜游 / 避水下潜':'🤿 寻引渡或避水秘药下潜';mult=c.isMer?0.65:1.15;tags.push('五百米深海结界');}
else if(c.hasTrueDrg){mode='🐉 真龙振翼 / 托翼之礼';mult=0.08;tags.push('高空升流跨洲直飞');}
else if(c.hasFlyMount||c.hasWingRace){mode='🪽 飞行亚龙 / 羽翼空行';mult=0.14;tags.push('跨山空行');}
else if(c.isDrgChild&&isSeaOrSky!=='sky'&&isSeaOrSky!=='sea'){mode='🪽 半龙翼低空掠行';mult=0.22;tags.push('低空越崖免摔·不可直登3000米浮空岛');}
else if(isSeaOrSky==='sea'){mode=c.hasShip?'⚓ 自家远洋舰船':'⛵ 雇乘商船航行';mult=c.hasShip?0.24:0.32;tags.push('海船日夜兼程');}
else if(useRelay){mode='🐎 官道驿站快马换乘';mult=0.35;tags.push('付费换马提速2.8倍');}
else if(c.isCen){mode='🐎 人马风裔疾驰';mult=0.40;tags.push('草原风裔极速');}
else if(c.hasHorse){mode='🏇 跨乘战马/坐骑';mult=0.42;if(c.hasMagSaddle){mult*=0.80;tags.push('魔导/史诗马鞍-20%');}}
if(c.hasWindAnk&&isSeaOrSky!=='sea'&&isSeaOrSky!=='inferno'){mult*=0.85;tags.push('苍风银铃脚链-15%');}
if(isSeaOrSky!=='under'&&isSeaOrSky!=='inferno'&&/暴雨|暴雪|沙暴|雷暴/.test(wth)){mult*=1.35;tags.push(wth+'恶劣天气+35%');}
var h=Math.max(0.5,Math.round(baseH*mult*2)/2);
return{mode:mode,hours:h,tags:tags,wth:wth,canFly:c.canFly};
}
function eldMapCalcRoute(st,selNode,lyr,useRelay){
var locStr=String((st&&st.所在地)||'').trim();
var tl=eldMapDetectTrueLoc(locStr),c=eldMapGetCaps(st);
var wthNow=(String((st&&st.时间)||'').split(/\s*[·•]\s*/)[2]||'晴');
function mkBlock(title,reason,focusBtns){return{curNode:null,routeRes:null,blocked:true,blockTitle:title,blockReason:reason,focusBtns:focusBtns||[],est:null};}
function nName(id){var x=MAP_NODES.find(function(n){return n.id===id;});return x?x.n:id;}
if(!selNode)return{curNode:null,routeRes:null,est:null};

/* 1. Plane Barrier: Surface <-> Inferno (Strict No Walk / No Fly / No Sail!) */
if(tl.plane==='inferno'&&lyr!=='inferno'){
  return mkBlock(
    '🚫 《赤狱禁离令》跨位面封锁',
    '你当前身处【炽渊炼狱】里世界，无法直接赶路或飞行返回表界！须先前往【黑曜星门回廊（焦铁要塞）】核验赤曜离境通行印（或强闯），或至【无尽血契暗市】寻鸦瞳打听偷渡暗线。',
    [{id:'inf_obsidian_gate',lbl:'⛓️ 定位【黑曜星门回廊】'},{id:'inf_blood_bazaar',lbl:'🎭 定位【无尽血契暗市】'}]
  );
}
if(tl.plane!=='inferno'&&lyr==='inferno'){
  return mkBlock(
    '🚫 跨位面绝对阻隔（无法赶路/直飞入狱）',
    '【炽渊炼狱】为独立红黑里世界，即便拥有真龙、飞龙或远洋舰船也无法从表界直接启程！全大陆仅可通过【六阶·猩红灾厄血狱】终幕古星门（7天冷却）、双大师工坊自建【黑曜星门】或表界战死坠狱进入。',
    [{id:'dg_bloodcrypt',lbl:'🗝️ 定位【六阶·猩红灾厄血狱】古星门'}]
  );
}

/* 2. Same-plane Inferno internal travel */
if(tl.plane==='inferno'&&lyr==='inferno'){
  var curInf=tl.node;
  var infRt=(curInf&&curInf.id!==selNode.id)?eldMapFindPath(curInf.id,selNode.id):null;
  var infH=infRt?infRt.hours:2;
  return{curNode:curInf,routeRes:infRt,est:eldMapTravelInfo(st,infH,'inferno',selNode.id,false)};
}

/* 3. World Overview Layer */
if(lyr==='world'){
  var _wCur=MAP_NODES.find(function(x){return x.id===(tl.plane==='venizia'?'w_venizia':'w_eldran');});
  var _wRt=(_wCur&&_wCur.id!==selNode.id)?eldMapFindPath(_wCur.id,selNode.id):null;
  if(selNode.id==='w_fogbelt'){
    var _atOceanOut=(tl.plane==='venizia')?(tl.node&&tl.node.id==='ven_silver_harbor'):(tl.node&&(MAP_OCEAN_HUBS[tl.node.id]||(c.hasShip&&(tl.layer==='sea'||MAP_COAST_PORTS[tl.node.id]))));
    if(!c.hasTrueDrg&&!_atOceanOut){
      return mkBlock(
        '🚫 未抵达跨洋发船港口',
        tl.plane==='venizia'
          ?'当前不在【维涅齐亚·银雾西港】且无真龙破雾直飞，无法直接驶入星蚀绝雾航道！请先前往银雾西港登船。'
          :'当前身处内陆且无真龙破雾直飞，无法直接飘洋过海进入星蚀绝雾航道！请先沿陆路前往【银锚湾】搭乘星隙客船或自驾舰船出航。',
        [{id:(tl.plane==='venizia'?'ven_silver_harbor':'silveranchor'),lbl:(tl.plane==='venizia'?'⚓ 定位【银雾西港】':'⚓ 定位【银锚湾】')}]
      );
    }
  }
  var _wH=_wRt?_wRt.hours:60;
  if(c.hasTrueDrg)_wH=Math.max(8,Math.round(_wH*0.25));
  else if(c.hasStarSail)_wH=Math.max(12,Math.round(_wH*0.4));
  else if(c.hasShip)_wH=Math.max(24,Math.round(_wH*0.8));
  var _wMode=c.hasTrueDrg?'🐉 真龙高空破雾直飞':(c.hasStarSail?'⛵ 太古星帆核心直航（免税高速）':(c.hasShip?'⚓ 自驾远洋舰船穿雾':'⛵ 定期「星隙客船」（15金/人 · 零门槛）'));
  return{curNode:_wCur,routeRes:_wRt,crossOcean:true,est:{mode:_wMode,hours:_wH,tags:[c.hasTrueDrg?'纯血真龙穿雾跨洋':(c.hasStarSail?'星帆免迷航·1日跨洋':(c.hasShip?'自驾免票·带六分仪免迷航':'每周一/四自银锚湾·断锚岛发船'))],wth:wthNow,canFly:c.canFly}};
}

/* 4. Cross-Ocean Eldran <-> Venizia */
var tgtIsVen=(lyr==='venizia');
if((tl.plane==='venizia')!==tgtIsVen){
  if(tl.plane==='eldran'&&tgtIsVen){
    if(tl.layer==='under'){
      var uOutV=tl.node&&MAP_LAYER_PARENT[tl.node.id]||'holy_cap';
      return mkBlock('🚫 身处地底无法跨洋','你当前位于地渊/地下暗渠，无法直接飘洋过海前往维涅齐亚！请先返回地表再赴东海港口。',[{id:uOutV,lbl:'🪜 定位地表出口【'+nName(uOutV)+'】'}]);
    }
    if(tl.layer==='sky'&&!c.canFly){
      return mkBlock('🚫 悬空受阻无法跨洋','你当前身处三千米高空浮空岛且无飞行能力，无法自行离岛跨洋！',[]);
    }
    var curIdE=tl.node?tl.node.id:'';
    var canDepartVen=c.hasTrueDrg||!!MAP_OCEAN_HUBS[curIdE]||(c.hasShip&&(tl.layer==='sea'||!!MAP_COAST_PORTS[curIdE]));
    if(!canDepartVen){
      return mkBlock(
        '🚫 无法从内陆直接飘洋过海',
        '镜海白城·维涅齐亚远隔万里【星蚀绝雾航道】，你当前既不在跨洋母港（银锚湾 / 断锚流放岛），也不具备纯血真龙破雾直飞能力，无法一键飘洋过海！请先沿陆路前往【银锚湾】搭乘定期星隙客船（15金/人）或驾驶自家远洋舰船出航。',
        [{id:'silveranchor',lbl:'⚓ 定位【银锚湾】陆路前往'}]
      );
    }
    var _oH=c.hasTrueDrg?14:(c.hasStarSail?24:(c.hasShip?48:60));
    var _fH=(selNode.id!=='ven_silver_harbor')?eldMapFindPath('ven_silver_harbor',selNode.id):null;
    var _exH=_fH?_fH.hours:0,_wps=_fH?_fH.path:[selNode.id];
    var _mX=c.hasTrueDrg?'🐉 真龙高空破雾跨洋直飞':(c.hasStarSail?'⛵ 太古星帆核心跨洋直航':(c.hasShip?'⚓ 自驾远洋舰船跨海':'⛵ 定期「星隙客船」（15金/人 · 银锚湾发船）'));
    return{curNode:null,routeRes:{path:_wps,hours:_oH+_exH,cross:true,crossOcean:true},crossOcean:true,est:{mode:_mX,hours:_oH+_exH,tags:['跨大陆航线：银锚湾 ⇄ 星隙航道 ⇄ 维涅齐亚·银雾西港'],wth:wthNow,canFly:c.canFly}};
  }
  if(tl.plane==='venizia'&&!tgtIsVen){
    var curIdV=tl.node?tl.node.id:'';
    var canReturnEld=c.hasTrueDrg||(curIdV==='ven_silver_harbor')||c.hasShip;
    if(!canReturnEld){
      return mkBlock(
        '🚫 未抵达维涅齐亚返航西港',
        '你当前位于【'+(tl.node?tl.node.n:'维涅齐亚城内')+'】，既无自家远洋舰船也无纯血真龙跨洋直飞，无法直接飞回艾尔德兰！请先乘贡多拉前往【维涅齐亚·银雾西港】搭乘定期返程星隙客船（15金/人）。',
        [{id:'ven_silver_harbor',lbl:'⚓ 定位【维涅齐亚·银雾西港】'}]
      );
    }
    if(lyr==='sky'&&!c.canFly)return mkBlock('🚫 缺乏高空飞行能力','抵达艾尔德兰后亦需真龙/飞龙/羽翼方可登临苍穹空域，无法直接从维涅齐亚飞抵！',[]);
    if(lyr==='under')return mkBlock('🚫 地底入口隔绝','无法从海外直接跨洋钻入艾尔德兰地渊暗渠！请先返航登岸艾尔德兰。',[{id:'silveranchor',lbl:'⚓ 定位【银锚湾】登岸'}]);
    if(selNode.id==='sea_mermaid'||selNode.id==='dg_abyssal_trench')return mkBlock('🚫 深海隔绝','目标位于深海海底，请先返航艾尔德兰港口并备齐避水装备后再潜海。',[{id:'starbay_main',lbl:'📍 定位【碎星海湾】'}]);
    if(selNode.id==='dg_celestial_vault'&&!c.canFly)return mkBlock('🚫 万米云海天堑','【九阶·苍穹星蚀裁决圣殿】高悬万米云海，缺乏高空飞行能力无法抵达！',[]);
    var _oH2=c.hasTrueDrg?14:(c.hasStarSail?24:(c.hasShip?48:60));
    var _toH=(curIdV&&curIdV!=='ven_silver_harbor')?eldMapFindPath(curIdV,'ven_silver_harbor'):null;
    var _exH2=_toH?_toH.hours:0,_wps2=[selNode.id];
    var _landTgt=(lyr==='main')?selNode.id:(MAP_LAYER_PARENT[selNode.id]||'silveranchor');
    var _fp2=(_landTgt!=='silveranchor')?eldMapFindPath('silveranchor',_landTgt):null;
    if(_fp2){_exH2+=Math.round(_fp2.hours*0.4);if(lyr==='main')_wps2=_fp2.path;}
    var _mX2=c.hasTrueDrg?'🐉 真龙高空破雾跨洋直飞':(c.hasStarSail?'⛵ 太古星帆核心跨洋直航':(c.hasShip?'⚓ 自驾远洋舰船跨海':'⛵ 定期「星隙客船」（15金/人 · 银雾西港发船）'));
    return{curNode:null,routeRes:{path:_wps2,hours:_oH2+_exH2,cross:true,crossOcean:true},crossOcean:true,est:{mode:_mX2,hours:_oH2+_exH2,tags:['跨大陆航线：维涅齐亚·银雾西港 ⇄ 星隙航道 ⇄ 银锚湾'],wth:wthNow,canFly:c.canFly}};
  }
}

/* 5. Same-plane Venizia internal travel */
if(tl.plane==='venizia'&&lyr==='venizia'){
  var curV=tl.node;
  var vRt=(curV&&curV.id!==selNode.id)?eldMapFindPath(curV.id,selNode.id):null;
  var vH=vRt?vRt.hours:1;
  return{curNode:curV,routeRes:vRt,est:eldMapTravelInfo(st,vH,'venizia',selNode.id,false)};
}

/* 6. Eldran 5-Layer Reachability Matrix (main / sky / sea / under / dungeon) */
var curId=tl.node?tl.node.id:'';

/* 6a. Currently stranded on Sky floating islands without flight */
if(tl.layer==='sky'&&!c.canFly){
  if(lyr==='sky'&&MAP_SKY_ISLES[curId]&&MAP_SKY_ISLES[selNode.id]){
    var isRt=eldMapFindPath(curId,selNode.id);
    return{curNode:tl.node,routeRes:isRt,est:{mode:'☁️ 云端星桥漫步',hours:isRt?Math.max(0.5,Math.round(isRt.hours*0.5*2)/2):1,tags:['浮空群岛同层通行'],wth:wthNow,canFly:false}};
  }
  return mkBlock(
    '🚫 三千米高空悬空受阻',
    '你当前身处【'+(tl.node?tl.node.n:'苍穹浮空岛')+'】且缺乏独立高空飞行能力，无法自行离岛飞往地表或其他远方空域！请邀请星裔、真龙或飞行坐骑同伴护送降落。',
    []
  );
}

/* 6b. Currently underground (under) -> restrict exiting only at matching surface parent or traveling within under */
if(tl.layer==='under'&&lyr!=='under'){
  var exitMain=MAP_LAYER_PARENT[curId]||'holy_cap';
  if(lyr==='main'&&selNode.id===exitMain){
    return{curNode:null,routeRes:{path:[selNode.id],hours:0.5,cross:true},est:{mode:'🪜 沿地底出口返回地表',hours:0.5,tags:['离开地下暗渠/地渊'],wth:wthNow,canFly:c.canFly}};
  }
  return mkBlock(
    '🚫 身处地底通道，无法直接穿墙启程',
    '你当前身处地下层【'+(tl.node?tl.node.n:'地渊/暗渠')+'】，只能先沿同层地下通道穿行，或先返回对应地表出口【'+nName(exitMain)+'】后再沿地表赶路！',
    [{id:exitMain,lbl:'🪜 定位地表出口【'+nName(exitMain)+'】'}]
  );
}

/* 6c. Currently underwater at Mermaid Palace -> must surface to Starbay first unless going to nearby sea */
if(curId==='sea_mermaid'&&lyr!=='sea'){
  if(lyr==='main'&&selNode.id==='starbay_main'){
    return{curNode:null,routeRes:{path:['starbay_main'],hours:1,cross:true},est:{mode:'🫧 上浮返回碎星海湾浅滩',hours:1,tags:['脱离五百米深海结界'],wth:wthNow,canFly:c.canFly}};
  }
  return mkBlock(
    '🚫 身处五百米深海，须先上浮登岸',
    '你当前位于【海底人鱼宫殿】，无法从深海直接赶路至陆地内陆或高空！请先上浮返回【碎星海湾】浅滩登岸。',
    [{id:'starbay_main',lbl:'🫧 定位【碎星海湾】上浮登岸'}]
  );
}

/* 6d. Currently stranded on deep offshore reef/wreck without ship and without flight */
if(tl.layer==='sea'&&(curId==='sea_wreck'||curId==='sea_atoll')&&!c.hasShip&&!c.canFly&&!(lyr==='sea'&&selNode.id===curId)){
  return mkBlock(
    '🚫 孤悬外海深域，无船无翼无法启程',
    '你当前身处无商业航线的外海绝境【'+tl.node.n+'】，且既无自家远洋舰船也无高空飞行能力，无法自行跨海离开！',
    []
  );
}

/* 6e. Target is Sky layer -> MUST have true flight (canFly)! */
if(lyr==='sky'){
  if(!c.canFly){
    var skyBtns=(selNode.id==='sky_keep')?[{id:'cloud_keep',lbl:'🏔️ 切至主大陆【断云赤棘空堡】陆路'}]:[];
    return mkBlock(
      '🚫 缺乏高空飞行能力，无法飞天启程',
      '目标【'+selNode.n+'】位于高空苍穹层（星陨悬庭高悬三千米并覆有云幕星障），你当前既无在场真龙托翼、飞行坐骑（飞龙/狮鹫），也不具备高空羽翼（龙之子半龙翼仅限低空掠行），无法一键飞天前往！',
      skyBtns
    );
  }
  var curSky=eldMapDetectForLayer(locStr,'sky');
  var sRt=(curSky&&curSky.id!==selNode.id)?eldMapFindPath(curSky.id,selNode.id):null;
  if(!sRt){
    var sHub=selNode.id==='sky_keep'?'sky_keep':(selNode.id==='sky_halo'?'sky_halo':'sky_court');
    var shRt=(sHub!==selNode.id)?eldMapFindPath(sHub,selNode.id):null;
    var curM4Sky=tl.layer==='main'?tl.node:(tl.node&&MAP_LAYER_PARENT[tl.node.id]?MAP_NODES.find(function(x){return x.id===MAP_LAYER_PARENT[tl.node.id];}):null);
    var ancSky=MAP_LAYER_PARENT[selNode.id]||'centaur_plain';
    var mSkyRt=(curM4Sky&&curM4Sky.id!==ancSky)?eldMapFindPath(curM4Sky.id,ancSky):null;
    var skyBaseH=(mSkyRt?mSkyRt.hours:0)+(shRt?shRt.hours:0)+12;
    sRt={path:shRt?shRt.path:[selNode.id],hours:skyBaseH,cross:true};
  }
  return{curNode:curSky,routeRes:sRt,est:eldMapTravelInfo(st,sRt.hours,'sky',selNode.id,false)};
}

/* 6f. Target is Underground layer -> MUST already be in under OR at its exact surface entrance! */
if(lyr==='under'){
  if(tl.layer==='under'){
    var uRt=(curId&&curId!==selNode.id)?eldMapFindPath(curId,selNode.id):null;
    return{curNode:tl.node,routeRes:uRt,est:eldMapTravelInfo(st,uRt?uRt.hours:10,'under',selNode.id,false)};
  }
  var needEnt=MAP_LAYER_PARENT[selNode.id]||'holy_cap';
  var altEnt=(selNode.id==='und_temple')?'rift_lake':((selNode.id==='und_drow')?'dark_forest':'');
  if(tl.layer==='main'&&curId&&(curId===needEnt||(altEnt&&curId===altEnt))){
    return{curNode:null,routeRes:{path:[selNode.id],hours:1,cross:true},est:{mode:'🕳️ 经地表入口潜入地下通道',hours:1,tags:['已抵达入口 · 地下禁高空直飞'],wth:wthNow,canFly:c.canFly}};
  }
  return mkBlock(
    '🚫 未抵达地下入口，不可隔空钻地',
    '目标【'+selNode.n+'】位于地渊/地下暗渠层，无法从当前地表【'+(tl.node?tl.node.n:(locStr||'当前位置'))+'】直接启程！请先前往其地表入口【'+nName(needEnt)+'】'+(altEnt?('（或【'+nName(altEnt)+'】）'):'')+'后再潜入地下层。',
    [{id:needEnt,lbl:'📍 定位地表入口【'+nName(needEnt)+'】'}]
  );
}

/* 6g. Target is Sea / Underwater layer */
if(lyr==='sea'){
  /* Special: 500m Underwater Mermaid Palace */
  if(selNode.id==='sea_mermaid'){
    var nearMer=(curId==='starbay_main'||curId==='sea_starbay'||curId==='sea_tidewhisper'||tl.layer==='sea');
    if(!nearMer){
      return mkBlock(
        '🚫 深海隔绝，请先抵达碎星海湾',
        '【海底人鱼宫殿】沉于五百米深海珊瑚谷，即便会飞也无法从内陆直飞海底！请先沿陆路前往【碎星海湾】浅湾入口，并备齐避水装备或人鱼引渡后再下潜。',
        [{id:'starbay_main',lbl:'📍 定位【碎星海湾】陆路前往'}]
      );
    }
    if(!c.isMer){
      return mkBlock(
        '🚫 缺乏深海避水潜游条件',
        '你当前既非人鱼/水生血脉，随身亦未携带【避水呼吸面罩 / 避水秘药 / 潮汐珍珠 / 深海星泪】，且无在场人鱼同伴引渡，无法下潜五百米深海！请先于工坊/商铺备齐避水道具或在碎星海湾寻求人鱼引渡。',
        []
      );
    }
    var mRt=(curId==='sea_starbay'||curId==='sea_tidewhisper')?eldMapFindPath(curId,'sea_mermaid'):null;
    return{curNode:(tl.layer==='sea'?tl.node:null),routeRes:mRt||{path:['sea_mermaid'],hours:2,cross:true},est:eldMapTravelInfo(st,mRt?mRt.hours:2,'sea','sea_mermaid',false)};
  }
  /* Coastal ports on Sea tab: if inland on main without flight, route OVERLAND to the corresponding main coastal city! */
  if(MAP_SEA_COASTAL[selNode.id]){
    var mainPortId=MAP_LAYER_PARENT[selNode.id]||'silveranchor';
    if(tl.layer==='main'&&!MAP_COAST_PORTS[curId]){
      var landRt=(curId&&curId!==mainPortId)?eldMapFindPath(curId,mainPortId):null;
      return{curNode:null,routeRes:{path:[selNode.id],hours:landRt?landRt.hours:12,cross:true},est:eldMapTravelInfo(st,landRt?landRt.hours:12,'main',mainPortId,useRelay)};
    }
    var curSeaC=eldMapDetectForLayer(locStr,'sea');
    var scRt=(curSeaC&&curSeaC.id!==selNode.id)?eldMapFindPath(curSeaC.id,selNode.id):null;
    return{curNode:curSeaC,routeRes:scRt,est:eldMapTravelInfo(st,scRt?scRt.hours:10,'sea',selNode.id,false)};
  }
  /* Offshore islands / reefs (MUST have flight OR be at a coastal port / on sea!) */
  var atPortOrSea=(tl.layer==='sea'||!!MAP_COAST_PORTS[curId]);
  if(!c.canFly&&!atPortOrSea){
    var recPort=(selNode.id==='sea_tidewhisper')?'starbay_main':'silveranchor';
    return mkBlock(
      '🚫 无法从内陆直接漂洋过海',
      '目标【'+selNode.n+'】位于东海外海孤岛/暗礁，你当前身处内陆【'+(tl.node?tl.node.n:(locStr||'当前所在'))+'】且无高空飞行能力（真龙/飞龙/高空羽翼），无法一键跨海！请先沿陆路抵达海港【'+nName(recPort)+'】登船或购置舰船。',
      [{id:recPort,lbl:'⚓ 定位海港【'+nName(recPort)+'】陆路前往'}]
    );
  }
  /* Deep uncharted outlaw / wreck zones require own ship, flight, or sailing from outlaw harbor */
  if(MAP_SEA_DEEP[selNode.id]&&!c.canFly&&!c.hasShip&&curId!=='sea_crimson'&&curId!=='sea_fogreef'&&curId!=='sea_brokenanchor'){
    return mkBlock(
      '🚫 危险深海无常规商船航线',
      '目标【'+selNode.n+'】为高危外海禁域/法外绝岛，普通商船绝不肯接载！须拥有自家【远洋舰船】、具备【高空飞行能力】，或先乘船抵达法外港【赤礁自由港】另雇黑船前往。',
      [{id:'sea_crimson',lbl:'🏴‍☠️ 定位【赤礁自由港】'}]
    );
  }
  var curSeaO=eldMapDetectForLayer(locStr,'sea');
  var soRt=(curSeaO&&curSeaO.id!==selNode.id)?eldMapFindPath(curSeaO.id,selNode.id):null;
  if(!soRt){
    var sHubO=selNode.id==='sea_tidewhisper'?'sea_starbay':'sea_anchor';
    var shoRt=(sHubO!==selNode.id)?eldMapFindPath(sHubO,selNode.id):null;
    soRt={path:shoRt?shoRt.path:[selNode.id],hours:(shoRt?shoRt.hours:14)+4,cross:true};
  }
  return{curNode:curSeaO,routeRes:soRt,est:eldMapTravelInfo(st,soRt.hours,'sea',selNode.id,false)};
}

/* 6h. Target is Dungeon layer (9 tiered dungeons) */
if(lyr==='dungeon'){
  if(selNode.id==='dg_celestial_vault'&&!c.canFly){
    return mkBlock(
      '🚫 万米云海天堑，无翼无法登临',
      '【九阶·苍穹星蚀裁决圣殿】高悬极北万米星蚀云海，你当前缺乏高空飞行能力（真龙托翼 / 飞行亚龙狮鹫 / 高空羽翼），无法一键飞天启程！',
      []
    );
  }
  if(selNode.id==='dg_abyssal_trench'){
    var atSeaPortD=(tl.layer==='sea'||!!MAP_COAST_PORTS[curId]);
    var okSeaReach=c.canFly||(c.hasShip&&atSeaPortD);
    if(!okSeaReach||!c.isMer){
      var miss=[];
      if(!c.canFly&&!c.hasShip)miss.push('自家【远洋舰船】或【高空飞行能力】');
      else if(!c.canFly&&!atSeaPortD)miss.push('先抵达东海港口（如【银锚湾】）登船出海');
      if(!c.isMer)miss.push('水下呼吸能力（人鱼血脉/人鱼同伴/避水呼吸面罩/避水秘药）');
      return mkBlock(
        '🚫 万米深海禁域条件不足',
        '【八阶·海渊归墟古神殿】位于东海星陨环礁外海万米海眼，必须同时满足出海与深潜条件！当前缺少：'+miss.join(' ＋ ')+'。',
        (!c.canFly&&!atSeaPortD)?[{id:'silveranchor',lbl:'⚓ 定位【银锚湾】出航'}]:[]
      );
    }
  }
  var curMainD=eldMapDetectForLayer(locStr,'main'),tgtAncD=MAP_LAYER_PARENT[selNode.id]||'robul';
  var mrD=(curMainD&&curMainD.id!==tgtAncD)?eldMapFindPath(curMainD.id,tgtAncD):null;
  var baseHD=mrD?(mrD.hours+2):(curMainD&&curMainD.id===tgtAncD?2:12);
  var dRt={path:[selNode.id],hours:baseHD,cross:true};
  return{curNode:(tl.layer==='dungeon'?tl.node:null),routeRes:dRt,est:eldMapTravelInfo(st,baseHD,(selNode.id==='dg_celestial_vault'?'sky':(selNode.id==='dg_abyssal_trench'?'sea':'main')),selNode.id,useRelay)};
}

/* 6i. Target is Main Eldran Surface */
var curSame=eldMapDetectForLayer(locStr,'main');
var routeRes=(curSame&&curSame.id!==selNode.id)?eldMapFindPath(curSame.id,selNode.id):null;
var rawH=routeRes?routeRes.hours:12;
return{curNode:curSame,routeRes:routeRes,est:eldMapTravelInfo(st,rawH,'main',selNode.id,useRelay)};
}
var HB_TABS = [
{k:'atlas',t:'🗺️ 交互舆图',html:''},
{
k: 'map', t: '📜 版本新志',
html:
'<div class="hb-sec"><div class="hb-h">V8.6.2 开局捏人全面体检 · 猎魔人独立双武器槽（钢剑＋常驻银剑槽）与种族铁律加固（核心 ver 122 · 世界书 677 条）</div><div class="hb-li">• <b>⚔️🥈 猎魔人开局独立双武器槽（<code>cc.js</code>）</b>：开局面板常驻<b>第二武器槽「🥈 猎魔银剑」</b>（含独立品阶/银剑范例/12 枚武器铭文条；非猎魔人职业自动灰禁）；选猎魔人时主槽配置<b>⚔️ 猎魔钢剑</b>、第二槽独立配置<b>🥈 猎魔银剑</b>（互不占副手五印槽），降临自动无缝合并写入 <code>/武器</code> 并完整兼容战斗 0 回合切刃与旧存档自动拆分回填。</div><div class="hb-li">• <b>🐺 猎魔人种族资格全链路收紧（<code>cc.js</code> · <code>core.src.js</code> · <code>bt.js</code> · <code>UID 271</code>）</b>：正式禁止永夜魔族/魅魔/血族/暗精灵、魔物/不死/梦魇/炼金造物（石像鬼/发条偶）、真龙/亚龙/龙之子、炽渊炼狱五族、纯兽躯/元素、傀儡术士与纯灵体转职猎魔人（仅限 22 支凡躯人形）；切换禁忌种族或非猎魔职业时自动卸除猎魔钢/银双剑、五印副手与猎魔徽并防绕过帝国爵位封地黑名单。</div><div class="hb-li">• <b>🛠️ 开局捏人 7 项隐蔽缺陷根治（<code>cc.js</code>）</b>：修复纯灵体切回普通种族后技能栏与芯片样式未恢复、极速场景残留上一模式种族及指定等级未重算属性、开场 <code>isDemon</code> 误伤绯铃角魔/龙之子/人偶、龙之子套龙骑士预设误挂亚龙坐骑与声望、亚龙坐骑提示断链、提交校验晚于血蓝计算、祭司「战牧惩戒」分支说明缺失。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.6.1 19 位核心种族/势力首领「执念 · 短期目标 · 长期目标 · 驻守边界」与防无脑随行铁律上线（核心 ver 121 · 世界书 677 条）</div><div class="hb-li">• <b>👑 19 位种族与势力首领注入完整独立灵魂（<code>worldbook.json</code> 按需触发 · 0 额外常驻膨胀）</b>：为圣辉女皇伊莎贝拉、白荆棘圣母奥菲莉亚、永夜女魔王莫甘娜、血族真祖卡蜜拉与初代圣母卢克蕾齐娅、绯冠魅皇莉丝贝特、苍狼女王西格莉德、极北红龙老祖奥蕾莉丝与第一皇女阿斯塔莉亚、永渊孤皇诺克蒂娅、翡翠精灵女王希尔薇娅、海渊人鱼公主塞壬娜、暗月大主母莫瑞丝、苍风大族长希波吕忒、浮空岛星母塞勒涅、镜海女总督切莱丝特、赤狱至高女王赫卡蒂娅、盘蛇谷主萨菲拉与白鹿长老银枝婆婆逐一补全 <b>【核心执念 / 短期目标 / 长期目标 / 驻守边界】</b>。</div><div class="hb-li">• <b>🏛️ 全局「不可常驻随行」防挂件铁律（<code>UID 154</code>）</b>：明确约束高位统治者即便高好感或结为伴侣，也<b>严禁无故抛弃王座与领地成天尾随主角跑图</b>（禁随意塞入 <code>/队友</code> 栏带离本土）；高好感改以私召留宿、赐信物特权、驿鸽传信、遣特使驰援与到访亲迎/微服伴游呈现，让艾尔德兰在主角视线之外依然鲜活运转。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.6.0 暗夜血猎正式更名重做「🐺 猎魔人」：双剑 0 回合切换不占副手 · 副手五法印与⚡活力/🔴肾上腺素/🧪魔药毒性全套《巫师三》机制（核心 ver 120 · 战斗 V3.28.0）</div><div class="hb-li">• <b>⚔️ 正式更名「猎魔人」与钢/银双剑切换（不占副手）</b>：原冷门「暗夜血猎」正式升级为 2 倍经验独立职业<b>「猎魔人」</b>（100% 向下兼容旧档血猎/狩魔人识别）；主手同时背负<b>钢剑 / 银剑</b>且免除双手武器副手限制，战中 <b>0 回合免费切换</b>——<b>⚔️ 钢剑</b>斩人族/常规兽类伤+18%暴+8%，<b>🥈 银剑</b>斩魔物/血族/不死/魔族/真龙/梦魇/元素伤+35%且附 <code>银毒抑愈2T</code> 并击穿幽魂/史莱姆免伤。</div><div class="hb-li">• <b>✨ 副手改为「猎魔人法印」与 ⚡ 活力值系统（0 耗 MP）</b>：副手栏装备法印徽记（凡铁+8%～圣遗+58%法印强度，专精法印威力+20%且耗活力-10⚡），消耗独立 <b>⚡ 活力值（0–100，随甲重/学派/防御/褐枭回复）</b> 施放《巫师三》五大法印——<b>🔥 伊格尼</b>（扇形群火灼烧+融甲35%）、<b>🛡️ 昆恩</b>（护盾+免疫异常+碎盾爆发反震）、<b>💨 阿尔德</b>（全敌击退断蓄力+失衡+25%受暴）、<b>🟣 亚登</b>（3回合紫光法阵压幽魂/暗夜闪避清零+减速脉冲）、<b>🧠 亚克席</b>（魅惑控敌+反水傀儡互殴+下次剑击必暴）。</div><div class="hb-li">• <b>🔴 肾上腺素、🧪 魔药毒性与四大学派（Lv.5 分支）</b>：剑击/闪避攒 0–3 点 <b>🔴 肾上腺素</b>（每点剑伤&amp;法印+8% · 活力不足可触发<b>愤怒掌控</b>耗1点代施法印 · 死斗致命伤触发<b>不死之身</b>免死回血）；实装 <b>燕子/雷霆/褐枭/白蜂蜜魔药 + 高等猎魔剑油</b> 与 0–100% 毒性系统（毒性&gt;75%每回合掉血、&gt;50%触发剧毒反噬加伤）；Lv.5 起可选<b>狼 / 猫 / 狮鹫 / 熊</b>四大学派并同步接入捏人、工坊配方、状态栏副手与世界书。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.5.1 进卡音乐一键本地缓存与《Ⅶ·云海乐章》开局秒播 · 「困难模式」世界书与捏人自由勾选 · 全卡 NPC 重名彻底排查修复（核心 ver 119 · 世界书 677条）</div><div class="hb-li">• <b>🎵 进卡顶层音乐本地预载 &amp; 《Ⅶ·云海乐章》开局 0ms 秒播（<code>core.js</code> ver 119 + <code>cc.js</code>）</b>：进卡瞬间优先弹出顶层原声预载面板（层级高于开局捏人面板），支持<b>一键将 7 首原声缓存至酒馆浏览器本地 IndexedDB</b>（不占 5MB <code>localStorage</code> 配额、离线可用、自动识别 <code>/music/</code> 已有文件，亦可仅速下开局曲或跳过）；下载完成点击「✦ 进入艾尔德兰」或开局面板按钮的瞬间，<b>0 延迟直接奏响第 7 首《Ⅶ·云海乐章》</b>，并内置开局曲护航不误切，随时可在「工坊 ➔ 热更与视听」管理或清空缓存。</div><div class="hb-li">• <b>🔥 「困难模式」常驻世界书条目（<code>UID 676</code> · 默认关闭 · 开局自由勾选）</b>：新增精简常驻世界书条目 <code>[规则·常驻] 困难模式（高危挑战与拒绝宝宝巴士强度引导）</code>，引导正文 AI 放弃同级喂饭、常态呈现多敌协同与越阶强敌压迫（保留区域生态层次）；在<b>黄金 3 秒速开</b>、<b>完整自由捏人</b>与<b>手札/工坊热更视听页</b>均提供一键勾选开关，自动同步酒馆世界书并兼容旧版未更书自动创建。</div><div class="hb-li">• <b>🧹 全卡 NPC 重名全面审计与去重（<code>st.js</code>）</b>：彻底排查全卡 352 位具名 NPC 与前端各招募/囚犯池，修复 4 处硬重名（门店招募池 <code>猫裔茶艺师·可可</code> ➔ <b>麦茶</b>、<code>半精灵账房·伊芙琳</code> ➔ <b>艾洛伊</b>、<code>退役施疗药师·格蕾塔</code> ➔ <b>玛尔塔</b>；铁棘塔在押 <code>「独眼」巴克</code> ➔ <b>布鲁诺</b>并兼容旧档自动迁移）及 3 处近名（<code>维奥莱塔</code> ➔ <b>卡洛塔</b>、<code>蜜拉</code> ➔ <b>阿曼达</b>、<code>缇娜</code> ➔ <b>茜娅</b>），杜绝误弹世界书与串立绘。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.5.0 全 NPC 四币钱袋 · 独立门店系统重做 · 亲眷委任与在场限制 · 邻领府库与 75% 闪避硬上限（核心 ver 118 · 战斗 V3.27.0）</div><div class="hb-li">• <b>🏪 独立门店环环相扣重做 & 🗺️ 舆图门店定位</b>：供货渠道改为<b>真实解锁制</b>（仅本地散批初始开放，商行直供/跨区调货/自家手作未解锁带 🔒 并附去哪找谁指引与一键签约/跳转）；实装<b>货架存货% 随游戏天数自动衰减</b>，断货/低库存直接拉低周利且补货真实补满；本周大客户定制单改为<b>接单 ➔ 三轨验证交付 ➔ 填入/发送后才正式上锁</b>（预览直接关闭绝不误锁）；新增<b>📣 发布招聘启事</b>（按店铺口碑与老板声望吸引 1–4 位具名应聘者登门）、<b>ⓘ 口碑增减明细</b>、<b>10 处精确单城坐标</b>（告别「A/B」模糊选址），舆图同步显示 <b>🏪 门店图标</b> 并支持「🧭 一键导航回门店」与舆图直开门店。</div><div class="hb-li">• <b>🏠 亲眷全局委任读取 & 📍 老板/领主在场限制</b>：所有 <b>亲眷</b> NPC 现已完整接入门店店长、领地留守人事（大账房/总管家/守备教头）、工坊赠礼/修缮、驿鸽来信与手账羁绊墙；老板设「亲自看店」但本人不在门店所在城时自动暂停营业（周营收 0 金、禁用开门营业，可一键导航回店或委任/招聘店长代管）；领主不在名下领地时，<b>领钱/周结/查账/公仓变现/邻领外交仍可远程办理</b>，但<b>颁布/废除法律、扩建升阶、金库与私仓实物存取、征兵</b>须一键返领亲办。</div><div class="hb-li">• <b>💰 全 NPC 四币钱袋（金/银/圣辉币/赤币） & 🏦 邻领府库全额吞并</b>：所有具名与非野生 NPC 自动配置四币钱袋，伴侣/队友/仆从/奴隶/坐骑/亲眷折叠卡与在场 <code>🪪</code> 名片实时可查；在场名片内置 <b>🤏 暗中探囊（扒窃）</b> 与 <b>🗡️ 拦路劫财</b>，友好栏新增 <b>💸 赠予/零花</b>；状态栏与外交面板同步展示邻领四币府库，<b>⚔️ 征伐吞并</b> 100% 全额缴获。</div><div class="hb-li">• <b>⚔️ 战斗全额缴获 + 实时盗窃带出 + 75% 闪避硬上限（V3.27.0）</b>：敌方战败 100% 继承四币钱袋（7 游戏日防刷），战中妙手空空/三只手实时扣减敌袋且逃跑也可带走；修复 <code>命运双骰</code> 叠闪避破上限漏洞，<b>全战斗总闪避率硬封顶 75%</b>。</div><div class="hb-li">• <b>⚡ 状态栏「精简 / 全览」切换彻底修复</b>：修复酒馆 <code>.custom-eld-*</code> 前缀隔离导致切换无变化的 Bug，点 <b>⚡ 精简</b> 即刻折叠装备/声望/技能/行囊，点 <b>📜 全览</b> 一键恢复。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.4.52 核心引擎纯 ASCII 自解压瘦身（根治满缓存热更无限弹窗）（核心 ver 117 · 战斗 V3.26.3）</div><div class="hb-li">• <b>🗜️ 解决热更刷新死循环（-355 KB / 省 66% 存储占用）</b>：将 <code>core.js</code> 主体升级为纯 ASCII <code>gzip+base64</code> 自解压封装，文件由 1.22 MB（UTF-16 占 2.22 MB）骤降至 <b>750 KB 纯 ASCII</b>，无需重下新卡即可突破手机浏览器 5 MB <code>localStorage</code> 配额上限并释放海量缓存空间。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.4.51 亲眷可折叠美化卡 · 在场自动去重 · 手札更名「版本新志」（核心 ver 116 · 战斗 V3.26.3）</div><div class="hb-li">• <b>🏠 亲眷折叠美化卡</b>：状态栏「🏠 亲眷」条目由平铺原始框全面升级为与伴侣/仆从统一的可折叠 <code>eld-m-card</code> 美卡（支持收起/展开、点名字弹立绘、关系徽章、依赖/好感双进度条、在场/留守徽标与孤儿院直达按钮）。</div><div class="hb-li">• <b>🧹 入亲眷自动去重「在场」</b>：前端自动过滤已入「亲眷 / 伴侣 / 队友 / 仆从 / 奴隶 / 坐骑」六栏的人物不再重复出现在「👥 在场」中，并同步加固世界书 <code>UID 5</code> 防重复规则。</div><div class="hb-li">• <b>📜 手札标签更名</b>：旅者手札更新日志页签由旧称「V7.0新志」更名为「版本新志」。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.4.5 细化全职业技能 MP 倍率曲线 & 重刃破甲双端穿甲对齐（核心 ver 115 · 战斗 V3.26.3）</div><div class="hb-li">• <b>⚔️ 消除 16–35 MP 与 55–64 MP 倍率断层</b>：战斗引擎与状态栏详情窗同步升级为 11 档平滑倍率阶梯（18MP ×2.25 → 24MP ×2.55 → 28MP ×2.85 → 32MP ×3.15 → 62MP武系奥义 ×4.05 → 65–79MP ×4.40 → 80+MP ×4.60），彻底解决重刃破甲分支（裂地碎甲劈/重岳崩山砸/断岳破空斩）蓝耗越高反而同倍率的问题。</div><div class="hb-li">• <b>🛡️ 穿甲词条 1:1 对齐</b>：补齐 <code>bt.js</code> 与 <code>core.js</code> 的 <code>isPierce</code> 穿甲词库（含崩山砸/断岳/裂空/破空/重力碾压/灭世魔龙天灾），状态栏详情窗与实战 50% 穿甲完全同步。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.4.4 修复正则卡亲眷栏缺失 & 真龙伴侣/队友双形态识别（核心 ver 114 · 战斗 V3.26.2）</div><div class="hb-li">• <b>🏠 亲眷栏 & 全卡 custom-eld- 类名对齐</b>：修复 SillyTavern 正则净化加 <code>custom-</code> 前缀导致状态栏「🏠 亲眷：」栏、部分领地/门店副项未显示的问题，白百合孤儿院与洲际局势入口现已稳定呈现。</div><div class="hb-li">• <b>🐉 真龙 NPC 双形态解析修复</b>：修复伙伴折叠卡「年龄｜Lv｜种族·职业」顺序导致此前仅读取年龄字段而未识别真龙（如艾丝特尔 Lv.20）的问题，同步内置全卡 21 位具名真龙血脉兜底表与精准职业魔攻/物攻核算。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.4.3 真龙 NPC / 主角「👤人形 / 🐉龙化」双形态一键切换技能板（核心 ver 113 · 战斗 V3.26.2）</div><div class="hb-li">• <b>🐉 真龙双态技能板 & 熟练度实时互通</b>：所有真龙伴侣/队友/坐骑/亲眷与真龙主角在 MVU 状态栏均可一键切换「👤 人形 / 🐉 龙化」，直观查看 7 大龙脉 28 门龙技的五阶熟练度血条、龙鳞减伤/龙爪倍率/双抗与实时估算伤害详情窗，战斗施放龙技后状态栏进度即时刷新。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.4.2 全卡深度体检与热更/存储根治版（核心 ver 112 · 战斗 V3.26.1 · 世界书 676条 · 352角色 1,997立绘）</div><div class="hb-li">• <b>🔧 老热更卡捏人/战斗回退根治</b>：修复核心自愈引擎 <code>getMf()</code> 漏读老壳 <code>__eldHotUpdateState.manifest</code> 导致老卡黄金3秒开局丢失真魔与战斗回退旧版的致命缺陷，新增战斗 iframe 原地自愈与创作者注释字符串日志自动同步。</div><div class="hb-li">• <b>💾 全卡统一安全存储层 & 大陆世界书域修复</b>：全 5 模块 110+ 处存储写入接入配额自动清理与内存兜底；修复手札大陆世界书域切换异步接口与 TavernHelper v4 <code>enabled</code> 字段错配，清空热更缓存同步清理 IndexedDB；补齐 <code>UID 531</code> 提芙娥斯防重名项。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.4.1 提芙娥斯6张定稿立绘上线 · 遗迹/门店满配额修复 · 灯箱顶部截断与切卡MVU自愈（核心 ver 111 · 352角色 1,997立绘）</div><div class="hb-li">• <b>🎨 提芙娥斯 6 张定稿立绘上线</b>（RM×4 + 自己×2，<code>eldran-assets-8</code> 锁 SHA <code>63c3f3c5</code>），同步校准 <code>UID 675</code> 146cm 成年娇小丰腴曲线人设；根治遗迹锁骰/门店货源定价点不动、立绘灯箱顶部截断与切卡再进 MVU 渲染失效。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.4.0 新角色「提芙娥斯」与灾疫凋零箭 DOT · 12 位角色 46 张新立绘全量接入（战斗 V3.26.0 · 世界书 676条）</div><div class="hb-li">• <b>🏹 提芙娥斯实装 + 46 张新立绘</b>：接入菲菈/含光/清姬/伊丽莎白/特蕾莎/格蕾丝/安洁莉卡/莉迪亚/苏菲/汉娜/露比双画风与苏凝雪新版 RM；提芙娥斯专属技【武器】灾疫凋零箭(26MP)实装枯萎侵蚀 DOT 并联动毒血引爆。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.3.0 深渊堕落魔龙「菲菈·贝薇娅」实装 · 典狱署去重防重领 · 立绘好感实时同步（战斗 V3.25.0 · 世界书 675条）</div><div class="hb-li">• <b>🐉 菲菈·贝薇娅双形态与 5 门星雷龙技</b>：新增 20 米深渊魔龙与龙娘双形态 OC；典狱署在押去重防重领赏；正文立绘好感徽章覆盖全部 8 栏并实时同步；修复捏人武器铭文预览。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V8.2.0 新角色「含光」与异端狩猎高奉献联动 · 誓约残血挡刀AOE与护盾顺序修复 · TT酒馆退卡再进MVU自愈根治（核心 ver 107 · 战斗 V3.24.0 · 世界书 674条）</div><div class="hb-li">• <b>❄️ 新角色「含光（白翼叛徒）」＆ ⚔️ 审判庭异端狩猎高奉献联动（<code>UID 673</code> + <code>st.js</code> 圣殿教务）</b>：新增前【审判之手】纯净少女<b>【含光】</b>（Lv.22 战士·灵巧轻刃·极北霜花暖穹/极光结界塔常驻，完整保留原貌原设与白龙花酿日常）；手札「⛪ 圣殿教务」新增<b>【⚔️ 异端狩猎榜】</b>，接令追猎含光击杀直得 <b>+320 奉献值 / +60 圣辉币</b>、留手生擒押审更高达 <b>+450 奉献值 / +85 圣辉币</b>，亦可选择查明冤案为其昭雪平反或结伴同行！</div><div class="hb-li">• <b>🛡️ 战斗誓约残血挡刀 AOE 与护盾扣血顺序根治（<code>bt.js</code> V3.24.0）</b>：修复誓约/羁绊残血挡刀直接扣血绕过护盾、且在敌方 AOE 时未将挡刀者与被挡者加入免重复结算集导致的「两人一起扣血 + 挡刀者先扣血再扣盾」顽疾；现严格先扣护盾后扣血、AOE 挡刀完全护住被挡目标且绝不二次结算，并同步修复主动护佑/危急截击防 AOE 溅射漏网。</div><div class="hb-li">• <b>🔧 TT酒馆「进卡 ➔ 退卡 ➔ 再进卡」MVU 状态栏不显示根治（<code>core.js</code> ver 107）</b>：将 <code>eventSource</code> 改造成顶层永生单派发代理并把守护定时器全面迁移至 <code>topWin</code>，彻底消除退卡销毁角色脚本 iframe 后旧闭包锁死导致必须重启客户端的顽疾；同步加固 <code>isCurrentCard()</code> 兼容重进缓冲期并在切回卡瞬间触发多段 MVU 状态卡与样式自愈重建。</div></div>'+
'<div class="hb-sec"><div class="hb-h">V8.1.0 清姬与伊丽莎白实装 · 圣都白百合孤儿院领养与家族亲眷 · 洲际局势风向盘 · 战斗三项关键修复（核心 ver 106 · 战斗 V3.23.0 · 世界书 673条）</div><div class="hb-li">• <b>🔥 两位高人气新角色实装（热门地标直连 · 绝不冷门）</b>：自东海跨海寻来的潜龙异种<b>【执炎蛇姬 · 清姬】</b>（Lv.16 法师·430HP/460MP·白袜木履绯樱振袖·Lv.30/高好感执念化龙，逛圣火港/银锚湾/雾松里/银铃旅店/维涅齐亚皆可自然偶遇）与真·傲慢毒舌不洗白的磐岩蛮牛千金<b>【伊丽莎白】</b>（Lv.16 战士·金色螺旋钻头卷与蛮牛双角·露肩金红抹胸礼装裙配高开叉白丝，逛金鸢尾贵族区/万国金秤大道/皇家商会/夜宴沙龙/莓霜针线屋即可撞见）。</div><div class="hb-li">• <b>🕊️ 圣都白百合孤儿院扩建 × 领养审核 × <code>🏠 家族亲眷</code> 状态栏</b>：扩建圣都下城白百合慈幼院，新增温柔熟女院长「妈妈」<b>特蕾莎（34岁）</b>、知心大姐姐<b>格蕾丝（22岁）</b>与 5 位 18 岁 100% 干净身世 Lv.1 零起步待领养少女（含领养后彻底暴露重度病娇极度依赖、畏惧抛弃会自伤求 0 距离贴身陪伴的<b>安洁莉卡</b>，及莉迪亚/苏菲/汉娜/露比）；工坊面板「🏛️ 产业政务 → 🕊️ 孤儿院」自动核验声望/房产/资产/种族特批，领养后零正则变更写入 <code>/亲眷</code> 并在状态栏「🏠 家族亲眷」追踪成长。</div><div class="hb-li">• <b>🌍 洲际局势风向盘（五大国度级大事件 · 100% 自由不按头）</b>：工坊「🧭 冒险探索 → 🌍 洲际局势」上线五大自主演进暗线（人龙二次圣战 / 永夜黑帆南侵 / 赤曜炼狱裂隙 / 镜海维涅齐亚关税封锁 / 圣都枢机暗变），支持随时站队参战、斡旋、发战争财或完全旁观。</div><div class="hb-li">• <b>🔧 战斗与姓名三项关键修复（<code>bt.js</code> V3.23.0 + <code>core.js</code> ver 106 + <code>cc.js</code> V8.1.0）</b>：① <code>圣鳞撕裂爪/逆鳞撕裂爪</code> 正式纳入流血判定并移除切磋模式封锁，与燃烧双 DOT 独立叠跳生效；② 修复战斗技能按钮熟练度条因 inline span 缺失 <code>display:block</code> 显示为空条的问题；③ 彻底根治跨对话缓存与 NPC 卡片误抓导致玩家名变成其他角色（如安娜贝尔）的问题，升级 <code>eld_char_name_v2_</code> 自动清毒。</div></div>'+
'<div class="hb-sec"><div class="hb-h">V8.0.1 战斗操作人姓名误抓根治 · 玩家饰品归位与敌方伪饰品清理 · 全文主题美化强生效热修（核心 ver 105 · 战斗 V3.22.1 · 世界书 659条）</div><div class="hb-li">• <b>🔧 战斗面板左侧操作人显示「........格式」根治（<code>bt.js</code> V3.22.1 + <code>core.js</code> ver 105）</b>：加固姓名校验自动拦截含 <code>格式/示例/模板/占位</code> 与省略号/符号串的占位文本，并自动清毒已被污染的本地姓名缓存；同步对齐 <code>eld_player_name</code> 与 <code>eld_char_name</code> 缓存键，跳过第 0 楼降临门扉与 HTML/状态栏代码段，且新增世界书 <code>UID 121</code> 异步回捞，确保精准显示玩家真实捏人姓名。</div><div class="hb-li">• <b>💍 玩家戒指/饰品词条归位 ＋ 杜绝敌方凭空顶替（<code>bt.js</code> V3.22.1）</b>：解除主角（<code>i===0</code>）卡片漏显 <code>💍</code> 饰品与宝石词条的限制（且不再依赖种族协同才显示）；收窄普通敌方静默自动配饰逻辑且自动配饰不再于敌方卡片误标 <code>💍</code>，同时在 <code>[BattleStart]</code> 解析阶段过滤夹杂的 <code>[StatusPanel]</code>、<code>我方/主角/饰品</code> 行，彻底消除「玩家戒指跑到敌人身上」的错觉与误判。</div><div class="hb-li">• <b>🎨 主题全文美化失效根治（<code>core.js</code> ver 105）</b>：升级 <code>[data-eld-ptheme]</code> 选择器权重（高于酒馆主题 <code>#chat .mes .mes_block .mes_text</code>）并补齐布局/底色/边框/文字 <code>!important</code> 与霜雪/星紫完整装饰线；手动点击 <code>📍主题</code> 或工坊切换主题时自动唤醒 <code>eld-prose-on</code> 不再静默失效；修复 <code>refreshAll</code> 未导出及第 0 楼外正文误判跳过的漏洞，并将美化扫描覆盖全部历史楼层（不再仅限末 8 楼）。</div></div><div class="hb-sec"><div class="hb-h">V8.0.0 悬浮窗退卡清场与手机收起根治 · 全图鉴13资质20专长同步 · 技能熟练度五阶渐深进度条 · 编年史防重与手机故交弹窗根治（核心 ver 104 · 战斗 V3.22.0 · 世界书 659条）</div><div class="hb-li">• <b>🛡️ 悬浮窗退出角色卡自动清场 ＋ 手机收起键根治（<code>core.js</code> ver 104 + <code>st.js</code>）</b>：根治手机端（≤520px）快捷盘 <code>display:grid !important</code> 覆盖 <code>.collapsed</code> 导致收起按钮无效的顽疾；重写 <code>isCurrentCard()</code> 切断退出至欢迎页/切至他卡时的 <code>ctx.name2</code> 与旧 DOM 误判，离开本卡瞬间强制隐藏悬浮球并自动关闭所有弹窗浮层；统一修复工坊速查/驿鸽/热更弹窗关闭键样式。</div><div class="hb-li">• <b>📖 全图鉴与速查同步补齐（<code>core.js</code> + <code>st.js</code> + <code>hb.js</code>）</b>：状态栏「专长 ➔ 📖 图鉴」补全全部 <b>7 项奇诡双刃剑资质</b>（三只手/夜行孤蝠/试药怪胎/魔力过载脉/嗜痛狂徒/铜臭嗅觉/花言巧语）、<b>2 项奇技与双持专长</b>（探囊取物/双刃协奏）及<b>不占槽炼狱血脉特性</b>（13 资质 + 20 专长 100% 收录）；同步补齐教廷内府圣物/破幻星镜/黑曜星门物品详情、手账 0T 规则速查与旅者手札新志指南。</div><div class="hb-li">• <b>📊 技能熟练度五阶渐深血条式进度条（<code>core.js</code> + <code>bt.js</code> V3.22.0）</b>：状态栏技能折叠列表、技能详情弹窗与战斗技能按钮全面升级为 <code>初学 ━━━ 娴熟 ━━━ 精通 ━━━ 化境 ━━━ ✦极意</code> 血条式渐深进度条，五阶按「浅翠青 ➔ 深碧翠 ➔ 秘蓝靛 ➔ 幽深紫 ➔ 炽金流光」逐级加深，一眼看清本阶进度与距下一境差距！</div><div class="hb-li">• <b>📜 旅者编年史防重复/防乱编 ＋ 一键核对重建（<code>core.js</code> + <code>st.js</code>）</b>：拦截第 0 楼捏人门扉默认 <code>Lv.1 纯血人族 未认证</code> 与切页/刷新瞬态空档回退，快照升级为严格单调累进（<code>maxLv / seenTitles / seenEsts / seenPtns</code>）加语义键去重；老存档打开手账自动去重清洗并附带 <b>🧹 核对重建</b> 一键按真实聊天楼层重排时间轴。</div><div class="hb-li">• <b>🕊️ 手机端故交名录弹窗卡出顶部彻底根治（<code>core.js</code>）</b>：为 <code>#eld-acq-modal</code> 补齐与舆图/工坊同级的 <code>!important</code> 视口锁死与顶部安全区留白，内卡锁定 <code>max-height:100%</code> 内部滚动＋底部常驻 <b>「收 起 并 关 闭」</b> 大按钮＋触控/键盘双响应，并接入 <code>visualViewport</code> 与 <code>body transform</code> 根节点自动防顶出兜底。</div></div><div class="hb-sec"><div class="hb-h">V7.13.0 战斗双向「替友挡刀」与「危急截击」暂停抢救 · 亡灵魂火军制与十大种族领地生态（核心 ver 103 · 战斗 V3.21.0 · 世界书 659条）</div><div class="hb-li">• <b>🛡️ 战斗面板 V3.21.0 常驻「替友挡刀」＆「危急截击」暂停抢救</b>：行动栏常驻 <code>🛡️ 替友挡刀·[目标]</code> 按钮，友军卡片新增 <code>🛡️护</code> 快捷选人（支持主角护队友及手操队友 A 护 B，无盾 40% 减伤 / 持盾架盾 +5%MP，拦截本回合单体与 70% AOE/军阵伤）；队友面临致命/重创威胁时敌方回合当场暂停弹出截击卡（85% 承伤，每回合限 1 次，顶栏可切换 <code>🚨截击/⚪免截</code>），高光战报同步入文。</div><div class="hb-li">• <b>💀 十大种族领地军制生态适配（<code>st.js</code> + <code>UID 223/561</code>）</b>：按种族与领地名自动匹配（亦支持领地总览下拉手动切换并持久化），含亡灵（0 耗粮、魂火维系军饷 ×0.30、💀 唤灵起骸招募 ×0.65、士气下限 20 免倦怠）、构装、元素、炼狱（免王冠税、锻造 +15%、支持 🔥 赤币独立入账）、森灵、史莱姆、海洋、游牧、地渊、魅魔十大生态，彻底告别亡灵骷髅发粮饷的出戏感。</div></div><div class="hb-sec"><div class="hb-h">V7.12.0 全卡沉浸美学与交互 8 连升级 ＋ 战斗面板捏人姓名透传修复（核心 ver 102 · 战斗 V3.20.0 · 世界书 659条）</div><div class="hb-li">• <b>🔧 战斗面板自定义姓名修复（<code>bt.js</code> V3.20.0 + <code>cc.js</code> + <code>core.js</code>）</b>：根治战斗面板只读酒馆人设卡名字的问题——现按「MVU 姓名 ➔ 捏人面板输入姓名缓存 ➔ 历史开场白姓名回溯 ➔ 酒馆人设卡」优先序解析，新老存档均准确显示玩家在捏人面板起的角色大名！</div><div class="hb-li">• <b>📱 悬浮球手机端 2×4 黑金快捷指令盘 ＋ ⛪ 教务直达（<code>core.js</code> ver 102）</b>：520px 以下窄屏展开自动切换为 4 列带中文小字标签的黑金指令盘（音乐/切歌/工坊/舆图/教务/皮肤/精排/主题/缩放），告别折行与误触。</div><div class="hb-li">• <b>📊 状态栏「⚡ 精简 / 📜 全览」一键切换 ＋ 非人马隐马铠 ＋ 五维彩色声望胶囊</b>：非人马族自动隐藏灰禁马铠行省出空间；极简模式留精去繁刷图清爽；声望条升级为崇敬金/友善绿/冷淡橙/敌对红五枚语义胶囊。</div><div class="hb-li">• <b>🎭 对话立绘卡锁脸不切头顶 ＋ 实时 <code>♥ 好感</code> 迷你心标</b>：自动匹配五栏伙伴与故交名录好感，说话瞬间亮出伴侣粉金/队友青/故交银好感心标。</div><div class="hb-li">• <b>💥 战斗面板 V3.20.0 伤害/真伤/治疗飘字 ＋ 暴击微震屏 ＋ Buff 剩余回合胶囊</b>：纯 CSS 轻量动画（顶栏可一键切换静默），敌我灼烧/冰冻/中毒/盾势/超魔/破甲回合一目了然。</div><div class="hb-li">• <b>🌦️ 实景天气微粒子（雪/雨/炼狱火星/星尘）＋ 📖 正文字号/行距/烫金首字下沉 ＋ 💎 立绘鉴赏室「❤️ 我的收藏」与「⚖️ RM vs 自己」双画风对比 ＋ 📌 弹窗固定底栏一键发送条</b>：全套 0 Token 沉浸升级！</div></div><div class="hb-sec"><div class="hb-h">V7.11.0 CK3式宗教信仰与帝国方略 · 三币独立栏(圣辉币/赤币) · 地点自动正文美化与悬浮球一键切换（核心 ver 101 · 战斗 V3.19.0 · 世界书 659条）</div><div class="hb-li">• <b>📍 地点自动识别切换正文美化 ＋ 悬浮球展开行一键切换（<code>core.js</code> ver 101 + <code>st.js</code>）</b>：自动模式下实时读取玩家最新所在地并自动切换四系正文美化框（<b>圣都鎏金 / 魔族魅魔星紫 / 极北龙域寒蓝 / 血族与炼狱绯红</b>，三红预设仍优先亮起三红赤红共鸣），支持随时关闭地点自动联动；悬浮球展开行新增 <code>📍/🎨</code> 一键循环按钮，像换皮肤一样一点秒切全屏正文主题！</div><div class="hb-li">• <b>⛪ 全新宗教信仰系统【CK3 式奉献等级 × 圣辉币 × 枢机议会帝国方略】（<code>st.js</code> + <code>core.js</code> + <code>UID 5/6/579/658</code>）</b>：独立于世俗爵位的第二权力轨道（白荆棘正教 / 太古龙裔古誓 / 暗夜绯月秘仪 / 赤曜血典信徒四宗派可选），设 <code>Lv.-1 绝罚 ~ Lv.5 尘世圣范·活圣者</code> 六阶奉献等级，状态栏爵位旁直显彩色奉献徽章，点击直开【⛪ 圣殿教务】面板——含周防重刷弥撒/义诊/布施/教廷周俸、教廷内府 9 款分阶圣职神装，以及 Lv.3+ 可推动的 6 大帝国宗教方略（含《白荆棘绝罚令》《极北停战祈愿书》《亚人归化宽容敕令》等）！</div><div class="hb-li">• <b>🪙/✝️/🔥 三币独立展示栏与透明汇率防混记（彻底解决 AI 把炼狱赤币误记成金币！）</b>：状态栏财富格独立分列 <b>🪙 金/银</b>、<b>✝️ 圣辉币</b>（<code>1=2金</code>）与 <b>🔥 炼狱赤币</b>（灰烬钱庄官方平价 <code>1=1金</code>，表界血契暗市 10% 跨界费），并在教廷内府内置三币一键换汇柜台与 <code>UID 5</code> 严禁混记铁律。</div></div><div class="hb-sec"><div class="hb-h">V7.10.1 340/340 全员立绘圆满满编(+24张至1,944 · 0留空)（核心 ver 100 · 战斗 V3.19.0 · 世界书 658条）</div><div class="hb-li">• <b>🖼️ 接入 <code>eldran-assets-8@d99aa795</code> 补齐全部 6 位新角色双画风 24 张精绘立绘（每角色 4 图）</b>：北境质女小公主<b>【苏凝雪】</b>（UID 652）、《原神》闪耀祈礼偶像<b>【芭芭拉】</b>（UID 653）、《鸣潮》星辉岁主侍僧<b>【菲比】</b>（UID 654），以及三只高等级反差史莱姆娘<b>【珀蜜拉】【汐璃】【炽糖】</b>（UID 655–657）全员实装 <code>💎 RM 精绘 #1/#2</code> 与 <code>🌟 NAI 5·B(自己) #1/#2</code> 四图无缝切画风！</div><div class="hb-li">• <b>✨ 全卡 340 位具名 NPC 100% 全员立绘收官（1,944 张 · 0 留空）</b>：补齐苏凝雪阵营归属与「凝雪」简称触发，灯箱点击 <code>eldran-assets-8</code> 任意画稿精准定位当稿，零正则改动刷新酒馆即自动生效。</div></div><div class="hb-sec"><div class="hb-h">V7.10.0 平衡真实伤害神兵 · 全卡正文整体美化 × 🩸三红专属赤红联动（兼容双语） · 芭芭拉/菲比与三大高阶史莱姆娘入库（core.js ver 99 · 战斗 V3.19.0 · 658条世界书 · 340具名NPC）</div><div class="hb-li"><strong>⚡ 平衡【裂界真伤】特殊神兵</strong>：新增 2 把高阶特殊神兵（【史诗】星隙裂界细剑 / 【狱】赤曜断律重戟），仅将总伤 25% 转化为无视护甲与护盾的紫金真实伤害（不吃暴击翻倍、受跨10级反无双锁1伤约束），专撬铁桶高盾且绝不超标。</div><div class="hb-li"><strong>🎨 全卡正文整体美化 × 🩸三红（TRANS-AM）专属赤红联动</strong>：零正则改动！自动探测三红包裹头尾（&lt;ta_zh&gt;/&lt;ta_hub&gt;/&lt;bbs_start&gt;）并完美兼容中英/中日每句双语包裹（整楼单框绝不碎盒，外语译文优雅斜体副行），自动亮起赤红敕令边框与红金时光铭牌；非三红玩家亦享黑金/霜雪/绯红/星紫四色正文美化（手札一键切换）。</div><div class="hb-li"><strong>🌟 5 位超饱满新角色入库 ＋ 恶毒断骨债母更名「莫妮娅」</strong>：原 UID 623 恶毒芭芭拉更名「莫妮娅」（同步 eldran-assets-5 5张立绘防重名）；新增《原神》闪耀祈礼偶像·芭芭拉（UID 653）、《鸣潮》星辉岁主侍僧·菲比（UID 654），以及 3 位性格迥异的高阶/巨体型史莱姆娘——酒酿金蜜母后·珀蜜拉（Lv.32·2.15m）、星海深渊水母·汐璃（Lv.28）、熔岩焦糖女骑士·炽糖（Lv.35）（均先落世界书，立绘待后续统跑）。</div></div><div class="hb-sec"><div class="hb-h">V7.9.1 五大热修（手机故交弹窗/死亡坠狱/私库防吞/随身物品防污染/防思维链吞面板）· 额外模型解析开关 · 白荆棘信仰与人龙五重死结（core.js ver 98 · 战斗 V3.18.1 · 零正则改动）</div><div class="hb-li"><strong>📱 手机端「故交名录」弹窗安全区适配</strong>：修复窄屏弹窗顶出屏幕顶部的问题，改为顶部安全区自适应滚动布局。</div><div class="hb-li"><strong>🔥 死亡后「残魂坠入炼狱」点击修复</strong>：修复 `st.ended` 拦截导致死亡后点坠狱无反应的 BUG，一键直发坠狱开篇。</div><div class="hb-li"><strong>📦 私库防吞物根治</strong>：取消关闭政务弹窗时的静默自动回滚，存入/取出私库即刻落盘不再两头空（仅显式点「重置未提交改动」回滚）。</div><div class="hb-li"><strong>🛡️ 防思维链 `[BattleStart]` 吞面板自愈</strong>：世界书禁思维链原样输出面板标签；前端自动检测并还原被思维链孤立 `[BattleStart]` 误吞的正文与状态栏。</div><div class="hb-li"><strong>🔄 随身物品防污染 ＋ 「额外模型解析」一键开关</strong>：`UID 5` 严禁自造 `/行囊` 键、全模块双向兼容；捏人与手札新增一键切换「额外模型解析」（自动关闭正文读 UID 5 省 ~4,600 Token，纯 MVU 直渲染黑金锐锋状态栏）。</div><div class="hb-li"><strong>⛪🐉 世界观精简补完（0 常驻 Token 增量）</strong>：在 `UID 219` 补齐人族白荆棘教廷「一约六相」与三派暗流，在 `UID 190` 补齐圣辉帝国 vs 极北龙族五重信仰死结。</div></div><div class="hb-sec"><div class="hb-h">V7.9.0 星辉附魔台重做 · 副手四大生态与剑盾加强 · 13资质20专长双刃剑区分 · 50位核心NPC深度内核扩写（core.js ver 97 · 战斗 V3.18.0 · 零正则改动）</div><div class="hb-li"><strong>✨ 附魔工坊视觉与机制大改</strong>：三步可视化「星辉铭文刻阵台」（①自动锁定主/副手/防具/饰品/钓竿及槽位 → ②「催化剂100%定向刻写」或低成本「🎲灵感盲刻」+ 六大分类独立词条卡 + 8宝石一键选珠 → ③MVU标准名实时预览与互斥警示）。删【轻身/消音】【轻盈】【精准剥离】，实装【嗜血饮刃】【疾步迅影】【魔导汲盾】【反震壁垒】【协奏共鸣】。</div><div class="hb-li"><strong>⚔️🛡️ 副手四大生态 × 剑盾龙骑T0保卫</strong>：副手槽开放短刃（自动25%–34%轻斩连携+主副跨属性融化/感电连招+双刃合击）、轻弩（无视闪避冷枪+断咏速射）、法器（法疗+8%–16%+省蓝10%+法典回流）；副手盾牌常驻减伤（圆5%/鸢8%/塔12%）+受暴击暴伤减半+格挡/弹反/盾技叠【🛡️盾势反击】（下击+30%伤且穿甲35%）；锻造工坊新增副手筛选与全阶副刃/魔典配方。</div><div class="hb-li"><strong>🎭 资质 vs 专长彻底区分（13资质 · 20专长）</strong>：保留6经典资质，新增7项正负双面共存「奇诡异禀」资质（三只手/夜行孤蝠/试药怪胎/魔力过载脉/嗜痛狂徒/铜臭嗅觉/花言巧语）与2项技法专长（探囊取物【妙手空空】/双刃协奏），战斗与商贸全实算。</div><div class="hb-li"><strong>📖 50位高频核心NPC性格内核扩写（首批）</strong>：零OOC保留原内核，为梅菲丝、四天王、三龙子、主城酒馆/商会/工坊常驻与四大法外女首领等50位NPC补足表里反差、口癖小动作、软肋执念与日常戳心钩子。</div></div><div class="hb-sec"><div class="hb-h">V7.8.2 零触发故交名录 · 防重刷周结算锁 · TRANS-AM漏码自愈 · 捏人全维速览 · 莎拉+2典藏立绘 · 龙骑技能去枪化（core.js ver 96 · 战斗 V3.17.2 · 零正则改动）</div><div class="hb-li">• <b>🕊️ 零触发【故交名录】（<code>core.js</code> + <code>UID 5</code>）</b>：自动抓取聊天记录中未入五栏（伴侣/队友/仆从/奴隶/坐骑）的离场「在场人物」与最后好感值，状态栏顶栏新增 <code>🕊️ 故交</code> 按钮一键查阅、搜索、重扫、改好感、置顶与「💬 唤起记忆」；后台通过 <code>setExtensionPrompt(scan=false)</code> / <code>injectPrompts(should_scan:false)</code> 注入轻量好感备忘，<b>0% 二次误触发世界书人物词条</b>，并随命途存档完整冷备。</div><div class="hb-li">• <b>🛡️ 统一游戏周防重刷结算锁（<code>core.js</code> + <code>st.js</code>）</b>：独立门店「📊 本周结账」与「🌟 本周大客户单」、状态栏周一领钱条「💰 一键领钱」及领地周结算汇报全面接入跨模块共享的 <code>__eldWeekLock</code> 周锁（同游戏周已领即锁定，跨入口自动联动去重，移除无限「↺ 重置提醒」改为 60 秒二次确认防误点撤销）。</div><div class="hb-li">• <b>🔧 第三方预设行动选项漏码 &amp; 状态栏吞没自愈（<code>core.js</code> + <code>UID 5</code>）</b>：针对 TRANS-AM 等带文尾行动选项预设在 <code>&lt;/ta_choices&gt;</code> 与 <code>[StatusPanel]</code> 之间粘连导致的 <code>```html</code> 漏出与状态栏消失问题，在 <code>UID 5</code> 补入强空行防粘连铁律，并在前端新增 <code>cleanLeakedFences</code> 清理漏码与增强版状态栏兜底重建。</div><div class="hb-li">• <b>✨ 开局捏人全维实时说明条（<code>cc.js</code> + <code>cc.css</code>）</b>：自由捏人界面新增可折叠「📖 8种宝石加成速查」与宝石镶嵌、武/盾/甲附魔铭文、19 职业分支、开局技能、先天资质与后天专长的实时效果速览条，选什么立刻看懂数值加成。</div><div class="hb-li">• <b>🖼️ 莎拉纯增 2 张新立绘（9 图切换 · 总立绘 1,920 张）</b>：锁定 <code>eldran-assets-7@131c60c2...</code> 无损新增莎拉「💎 典藏特写」与「💎 赤刃立绘」2 张全身 WebP（零覆盖原有 7 张立绘），立绘小窗与灯箱直接 ◀/▶ 切换。</div><div class="hb-li">• <b>🐉 龙骑士/圣·龙骑士技能名去枪化（<code>bt.js</code> V3.17.2 + <code>cc.js</code> + <code>core.js</code> + <code>UID 5/15/180</code>）</b>：将原枪矛绑定技能名统一升级为全兵器自适应命名（<code>龙锋破阵突 / 圣焰龙锋破阵 / 龙炎疾风破 / 双龙贯天终焉破 / 弑龙星陨贯心破 / 白荆棘圣陨灭龙破</code>），底层 100% 向下兼容老存档旧枪名不掉技。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V7.8.1 战斗面板 V3.17.1 奥术超魔三连修 · 窄屏熟练度徽章零裁切（core.js ver 95 · 零正则改动）</div><div class="hb-li">• <b>⚡ 统一【专长】奥术超魔判定（<code>bt.js</code> V3.17.1）</b>：新增 <code>isSpellSkill</code> / <code>isArcaneMetaSkill</code> 统一判定入口，修复开启「⚡超魔ON」后物理平A/战技白嫖无视护盾与元素/史莱姆免疫的漏洞，物理攻击与纯治疗/护盾/辅助技不再消耗或误吃超魔（<code>⚡超魔ON</code> 保留给下一记进攻法术）。</div><div class="hb-li">• <b>🌠 法系【奥义】全面接入奥术超魔 &amp; 群攻溅射全覆盖（<code>bt.js</code>）</b>：法师/祭司/咒术师/三红娘（机械天使）/真龙与太古真魔等法系【奥义】（如【三红天穹歼灭辉】【炽阳圣裁天罚锤】【炼狱星火天坠】等）现可正常触发超魔（+40% 蓝耗、+35% 伤害、穿盾破免）；并将超魔状态清理移至群攻余波结算之后，彻底修复 AOE 溅射目标未享超魔穿盾与增伤的问题；敌方 AI 同步对齐。</div><div class="hb-li">• <b>📱 手机窄屏技能熟练度徽章防截断 &amp; 超魔紫字高亮（<code>bt.js</code>）</b>：重构技能按钮左侧弹性布局，窄屏仅对长技能名做省略号截断、熟练度徽章与蓝耗永远完整展示不再被切为空白棕框；开启「⚡超魔ON」时所有受超魔加成的法术蓝耗立即以亮紫粗体 <code>⚡XXMP</code> 高亮，一目了然区分法术与物理战技。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V7.8.0 全卡「黑金锐锋」UI 视觉大一统 · 根治 TT 关闭聊天重进状态栏失踪 BUG（core.js ver 94 · 零正则改动）</div><div class="hb-li">• <b>🔧 根治 TT / SillyTavern「关闭聊天 ➔ 再继续聊天」状态栏无法显示 BUG（<code>core.js</code>）</b>：重构 <code>ensureChatObserver</code> 支持 <code>#chat</code> 卸载重建自动重绑与 <code>subtree:true</code> 同步防回环（即时捕获「重新处理变量 / 重新读取初始变量」的 <code>.mes_text</code> 原地重绘）；修复事件监听大小写错配并补全 <code>chatLoaded</code> 与 MVU 变量事件；<code>isCurrentCard()</code> 兼容繁体 <code>紅玫瑰與白荊棘</code> 与重进缓存空窗；状态栏 CSS 与悬浮球支持关聊清理后瞬间自愈；并新增 <code>ctx.chat</code> / MVU <code>stat_data</code> 状态栏兜底恢复，彻底告别必须杀 APP 重开！</div><div class="hb-li">• <b>✨ 状态栏主卡升级（<code>core.js</code>）</b>：统一接入四角鎏金锐角角花与顶部暗金微光、25% 战术刻度高光血/蓝/经验条、折叠胶囊左缘分类色锋（角色/法典/任务/资产/声望）与顶栏质感快捷按钮，全面适配黑金/霜雪/绯红三皮肤与 PC/手机双端。</div><div class="hb-li">• <b>🏛️ 政务/工坊/地牢/航海弹窗全面精修（<code>st.js</code>）</b>：弹窗主体统一 3px 锐角金框＋四角鎏金角花与双细线顶栏；领地设施卡新增语义状态左锋条（可升绿锋 / 已建金锋 / 缺材暗红锋）；地牢探险新增氛围顶栏与「①外围侦察 ➔ ②中层机关 ➔ ③底层宝箱」三幕可视化进度节点；远洋出海新增遇险率仪表条与海路航线锐锋卡。</div><div class="hb-li">• <b>🚪 第 0 楼开局降临铭刻面板升级（<code>cc.css</code>）</b>：门扉与星盘纹章升级鎏金光晕与立体按钮，12 套黄金剧本卡片全部实装阵营专属左缘色锋（黑金/圣金/沧海/绯血/翡翠/暗影/星紫/赤沙/炼狱），自由捏人分节与提交栏全面同步黑金锐锋排印体系。</div><div class="hb-li">• <b>🎵 悬浮 BGM 球 &amp; 手札弹窗 &amp; 正文抵达/系统提示微调（<code>core.js</code>）</b>：升级双环暗金悬浮球＋播放态金芒律动光效，统一手札/舆图弹窗锐角金框与金底线选中页签，微调正文抵达实景卡与系统提示条，与 V7.7.10 文末「✦ 命途星盘已铭刻 ✦」融为同一套西幻排印家族。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V7.7.10 文末变量更新西幻单行铭印「✦ 命途星盘已铭刻 ✦」（core.js ver 93 · 零正则改动）</div><div class="hb-li">• <b>✦ 文末「（本轮变量已更新）」升级为西幻细金双翼单行铭印（<code>core.js</code>）</b>：零改动 26 条正则，运行时自动将文末生硬的<code>（本轮变量已更新）</code>美化为严格单行的<b>「✦ 命途星盘已铭刻 ✦」</b>细金双翼铭印（自动适配黑金/霜雪/绯红三皮肤与 PC/手机三态，新旧楼层与开关排版均无缝生效）。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V7.7.9 领地【📯 招兵买马】四锁募民与扩编守备系统（全 8 类资产 · 世界书 653条 · 335NPC · 战斗 V3.17.0 · ver 92）</div><div class="hb-li">• <b>📯 全 8 类资产新增【招兵买马 · 四锁募民与扩编守备】（<code>st.js</code> + <code>UID 223</code>）</b>：政务面板支持花金币（优先扣资产金库）直接招募领民/雇员/船员/眷属/魔仆（+1/+5/+10）及本地征兵/外聘精锐扩编守备，同时以「民心≥50 硬门槛＋繁荣度周募上限」「万民归心/良法最高 6 折＋周额加码 vs 苛政 +60% 溢价且掉民心」「粮食赤字自动禁超募」「升阶繁荣硬门槛不变」四锁平衡，彻底兼顾便捷扩张与治国策略！</div></div>' +
'<div class="hb-sec"><div class="hb-h">V7.7.8 战斗面板 V3.17.0 黑金锐锋沉浸美学重构 · 铁棘塔3F北境质女小公主·苏凝雪(UID 652)（世界书 653条 · 335NPC · 战斗 V3.17.0 · ver 91）</div><div class="hb-li">• <b>⚔️ 交互战斗面板 V3.17.0 黑金锐锋美学重构</b>：保留利落方角战术线条，新增 7 大战区自动氛围主题（炽渊炼狱/极北霜雪/永夜魔境/东海舰战/星陨苍穹/赤沙荒漠/黑金常态）与四角鎏金锐角角花、双阵营 3px 竖锋单位卡、25% 刻度高光血蓝盾条、双层菱形 VS 徽章、左侧 2px 语义分色战报流、分类色条技能键（含紫金王冠奥义与微光连携大招条）及胜负仪典结算顶栏！</div><div class="hb-li">• <b>❄️ 新增铁棘塔 3F 贵族单间北境小公主【苏凝雪】（UID 652 · Lv.6 法师·冰霜控场）</b>：极北雪冠领战败质女，20岁银白长发蓝瞳软萌颜控——审判庭与卡珊德拉连审三天撬不开的软钉子，见高颜值旅者却瞬间滑跪狂抖鸡毛蒜皮情报、背地里用【霜雪微幻术】撒娇黏人求领回庄园！</div><div class="hb-li">• <b>⚖️【典狱署】3F 在押联动 & 防重名墙同步</b>：铁棘塔 3F 贵族单间·01号室与【⚖️ 典狱署】在押名册同步接入苏凝雪（兼容双典狱长提审、坐牢越狱搭线与探监保释三线）；<code>UID 531</code> 防重名墙扩至 335 位（0 碰撞）。</div></div>' +
'<div class="hb-sec"><div class="hb-h">V7.7.7 334全员立绘满编(+56张至1,918) · 铁棘塔双典狱长共治与典狱署 · 龙骑士自捏真龙龙娘与Lv.12/40双新技 · 交互垂钓台V2美化 · 持盾耐久/熟练度根治（世界书 652条 · 战斗 V3.16.1 · ver 88）</div><div class="hb-li">• <b>🎨 接入 <code>eldran-assets-8@09a77661</code> 补齐最后 12 位纯人外 NPC + 苏茜/三红娘双画风共 56 张立绘</b>：全卡 <b>334 位具名 NPC 100% 满编 1,918 张立绘（0 留空）</b>！三红娘 5 图（RM 精修#1/#2 + 原稿#3/#4 + 原设专属）、苏茜 6 图、12 位纯人外各 4 图无缝切画风。</div><div class="hb-li">• <b>⚖️ 铁棘塔监狱扩展 · 官职联动「双典狱长共治」与交互【⚖️ 典狱署】</b>：帝国官职新增 <code>铁棘见习刑官 / 帝国缉捕巡察官 / 铁棘塔联席典狱长</code>（配【官徽·铁棘黑铁缉捕令】），与总狱长卡珊德拉分工共治（她主内狱防务与终审，你主外缉逃犯、生擒押解与 B1–3F 提审管教惩罚）；<code>st.js</code> 新增【⚖️ 典狱署】通缉悬赏榜、在押名册与执刑管教台。</div><div class="hb-li">• <b>🐉 龙骑士/圣·龙骑士全面进化</b>：① 开局捏人解除强制捆绑艾丝特尔，新增<b>「✨ 自捏契约真龙龙娘」</b>（自定姓名/7脉/职业/外貌性格，全开场白与档案动态适配不串戏）；② 补齐 <b>Lv.12 中段护盾技</b>（龙翼回旋御壁 / 圣焰龙翼御壁）与 <b>Lv.40 对单破甲终极奥义</b>（<code>【奥义】弑龙星陨贯心枪(78MP·单)</code> / <code>【奥义】白荆棘圣陨灭龙枪(88MP·单)</code>：×4.6/×4.8 超高单体、50% 穿甲、碎盾断蓄力、骑龙 +15%）。</div><div class="hb-li">• <b>🎣 交互垂钓台 V2 视觉美学重构</b>：四域动态水景渐变顶栏 + 一键水域胶囊、发光耐力进度条、钓竿铭牌与附魔高亮胶囊、贵重鱼/奇物双可视化概率仪、2×3 可视化鱼饵卡片格、分品阶着色鱼获日志与「👑 本轮鱼王」战利品陈列架（同步修复炼狱熔岩暗海结算汇报）。</div><div class="hb-li">• <b>🛡️ 持盾主副手耐久分离根治 + 技能熟练度显性结算 + 13 项世界书触发词优化</b>：彻底修复持盾不扣主武器耐久/耐久误挂盾牌、盾技免磨主手、敌军团补齐损耗；圆木盾/塔盾挡伤池 100% 对齐；技能按钮 0 阶即显 <code>1/5</code>、实时 <code>📈 【熟练+1】</code> 日志与战后累计区块；优化 13 项世界书冷门触发词。</div></div>'+
'<div class="hb-sec"><div class="hb-h">V7.7.0 捏人/战斗回退根治 · 首页版本号同步 · 7曲加权智能切歌 · 全新OC三红娘 · 苏茜与三红娘立绘上架（世界书 652条 · 战斗 V3.15.2 · ver 86）</div><div class="hb-li">• <b>🔧 彻底根治开局捏人/战斗回退到底包 V6.7.0 及首页显示旧版 Bug</b>：<code>core.js</code> 子模块自愈引擎重构为「按模块独立版本校验 + 语义版本容错」，修复 <code>cc.css</code>/<code>bt.js</code> 被统一版本号误判 <code>stale</code> 导致的回退顽疾，并新增第 0 楼门扉 <code>.gver</code> 自动热刷新（免重导 PNG，地狱/黄金剧本与副手盾牌槽全员立现）！</div><div class="hb-li">• <b>🎵 7 首精选 BGM × 自动智能切歌（3 首新曲微高权重）</b>：接入 <code>eldran-assets-7</code> 新增曲目<b>《Ⅴ·深渊方舟》《Ⅵ·古风吟游》《Ⅶ·云海乐章》</b>（权重 1.65× vs 旧 4 曲 1.0×，新曲合计约 55% 不霸屏）；默认开启智能自动切歌，支持播完自动防连播切换与战斗/炼狱/酒馆/悬庭分景柔和淡入淡出切歌。</div><div class="hb-li">• <b>🎀 全新 OC「三红娘」艾克西亚（UID 651 · 652 条世界书）＋ 立绘上架</b>：三无冷脸萌 × 饱和火力派能翼机械天使正式入库（含红哈罗锚点、个人支线《红球停转之前》、双轨契约、60/80/100 专属合体技与 3 门招牌炮技）；同步上架 <b>三红娘（1 图）</b> 与 <b>苏茜（2 图）</b> 立绘，并补全 <code>core.js</code> 正文抵达横幅的 48 张 <code>eldran-assets-7</code> 昼夜实景路由！</div></div><div class="hb-sec"><div class="hb-h">V7.5.0–V7.6.1 战斗护盾与盾牌弹反 · 技能熟练度 · 509全实景 · 13位新NPC（世界书 651条 · 战斗 V3.15.1 · ver 85）</div><div class="hb-li">• <b>🛡️ 副手盾牌体系 + 护甲材质分化 + 18 项标准专长</b>：实装重/轻/布甲分化、MVU <code>/副手</code> 盾牌槽、全员持盾防御/弹反、新增【专长】铁壁弹反与元素庇护盾、LoL 拼接护盾条、双层荆棘反伤与角色独立五阶技能熟练度/极意异变，并根治战斗敌方空白与安卓 TT 360px 窄屏兼容。</div><div class="hb-li">• <b>🗺️ 艾尔德兰 104 节点 + 509 全境实景 + 13 位新 NPC</b>：8 异域升格独立节点、18 细分可点地标昼夜 36 张 + 12 补夜（<code>eldran-assets-7</code>）、34 位冷门 NPC 触发词全修，新增魅影书房侍女苏茜（UID 638）与 12 位纯人外新 NPC（UID 639–650）。</div></div><div class="hb-sec"><div class="hb-h">V7.4.2 领地政务与资产解析根治 · 战斗/捏人/炼狱徽章热修 · 638条世界书口径统合与精修（世界书 638条 · 战斗 V3.13.3 · ver 81）</div><div class="hb-li">• <b>🏛️ 彻底修复庄园/领地资产在政务面板消失的 Bug</b>：<code>st.js</code> 与 <code>core.js</code> 全链路兼容 AI 输出 <code>人口:N</code>/<code>庄园人口</code>/<code>居民</code> 等变体与字符串/分号拼接格式，放松段数容错门槛、精准收紧魔巢判定，并在 <code>UID 5</code> 补齐 8 类不动资产＋独立门店标准段名示范，彻底根治白百合圣赐庄园等领地在 <code>管辖资产</code> 下拉框漏显、漏算 <code>⚡实算</code> 与漏触 <code>+15%</code> 跨产联营问题；顺带修复单一领地开窗报错与状态栏 <code>人口</code> 落底问题。</div><div class="hb-li">• <b>⚔️ 交互战斗 V3.13.3 ＋ 炼狱徽章 ＋ 捏人速开全链路修复</b>：修复 <code>bt.js</code> 治疗/护盾（<code>applyH</code>）、军团战（<code>mkLeg</code>）与炼狱种族伤害/治疗/护盾缩放及重复键值；修复状态栏顶部炽渊炼狱位面压迫 / <code>【狱】</code> 防具免压徽章因变量错名永不显示问题；修复创角黄金剧本「化外自由自治领主」「风帆荒湾自由港主」速开漏挂资产、纯灵体开局作用域报错与括号内禁用竖线问题，补齐舆图魔巢/门店/自治领角标。</div><div class="hb-li">• <b>📚 638 条世界书全库口径统合与精修</b>：补齐 <code>UID 6</code> 初始五维声望缺失的 <code>"炼狱": 0</code>；全库统一「五维声望 / 八类资产与八大奇观 / 九大阶梯地牢」口径，清零括号内违规竖线 <code>｜</code> 与过时旧版本号残留，精简去重 <code>UID 223</code> 重复段落，并为帝都七圣·龙之子（<code>UID 607–613</code>）与 12 位 Lv.18+ 绝恶红颜（<code>UID 626–637</code>）补齐符合 <code>UID 326</code> 标准池的先天资质与专长！</div></div><div class="hb-sec"><div class="hb-h">V7.4.1 捏人全面体检与炼狱规则对齐 · 敌对族门店限权 · 全320NPC资质分支标准化 · 防重名去撞车（世界书 638条 · 战斗 V3.13.2 · ver 80）</div><div class="hb-li">• <b>🔒 捏人面板 11 处体检修复 &amp; 栏B/D 敌对族限权</b>：双向锁死曜角太古真魔职业与种族、新增炼狱王庭四阶爵位、堵死跨势力尊位与苍月血奴路线漏洞，并自动灰禁人族敌对族中环 5 店与银溪渡商行；全库 320 位 NPC 资质/专长/19分支 100% 标准化并更新 <code>UID 531</code> 防重名墙。</div></div><div class="hb-sec"><div class="hb-h">V7.4.0 四画风1,859立绘全员0留空 · 十五绝恶红颜 · 绯冠魅皇 · 舆图分层赶路铁律 · 状态栏立绘小窗（世界书 638条 · 战斗 V3.13.2 · ver 79）</div><div class="hb-li">• <b>🎨 四画风立绘切换满配（320 NPC × 1,859 立绘 · 0 留空）</b>：新增 <b>💎 RM 精绘</b> 与 <b>🌟 NAI 5·B(自己)</b> 双分仓（<code>eldran-assets-5</code> 补齐 34 位新女主 170 张 ＋ <code>eldran-assets-6</code> 实装 246 位旧女主 RM＋自己重绘 492 张，单人最高 7 图切换，男角与纯兽亚龙自动平滑回落 5·B 零裂图）。</div><div class="hb-li">• <b>🗡️ 新增【十五绝恶红颜】＋【绯冠魅皇 · 莉丝贝特(Lv.62·完璧)】</b>：15 位绝对黑暗、绝不洗白的高颜值反派女 NPC（Lv.10–56，含炼狱拷魂女伯爵直爆【狱】神兵）与紫雾幻谷至高魅魔皇，世界书扩至 638 条、UID 531 防重名墙同步至 320 人。</div><div class="hb-li">• <b>🧭 舆图同层与能力合理赶路铁律</b>：彻底封堵表界↔炽渊炼狱隔界直飞/步行、无高空飞行能力强登浮空岛/九阶云海地牢、内陆无船无翼直跨外海/镜海维涅齐亚、缺避水条件硬潜五百米海底人鱼宫殿/八阶海渊地牢及隔空钻地等穿模启程，并附带一键跳转定位入口/港口指引。</div><div class="hb-li">• <b>🖼️ MVU 状态栏点击人名弹出「立绘小窗」＋ UI 缩放根治</b>：伴侣/队友/仆从/奴隶/坐骑/在场/灵体栏具名角色均可直接点击人名打开悬浮立绘小窗（支持小窗内 ◀/▶ 四画风切图、📌 设为常用、🔍 全屏大图与 💬 搭话）；完整内置 V7.3.1–V7.3.2 悬浮球防丢失自愈、MVU 双端缩放、手机小手机弹窗与战斗/捏人缩放锁定。</div></div><div class="hb-sec"><div class="hb-h">V7.3.0 帝都七圣龙子与七圣庄园（14昼夜图）· 审判庭更名 · 炼狱高血脉专属技 · 自定义UI缩放（世界书 621条 · 战斗 V3.13.2 · ver 76）</div><div class="hb-li">• <b>🐉 帝都七位【圣·龙之子】女领主与 7 座独立圣庄园</b>：单脉（炽焰红赫斯缇亚/霜雪白克莉丝塔/暗雷黑雷欧妮）、双脉（辉金霜焰阿芙罗拉/雷炎熔穹伊格妮丝/极夜冰雷西尔维娜）与深渊圣龙子索拉娅全员入驻圣都外环与邻领外交体系，实装 14 张昼夜庄园实景。</div><div class="hb-li">• <b>⚖️ 审判庭全局更名 · 炼狱高血脉专属技 · 捏人与图鉴补齐</b>：全量统一「审判庭」口径；补齐曜角太古真魔/烬火贵裔/冥灯烛裔/夜光菌灵/三尾狱犬裔专属血脉战技与捏人开局配置。</div></div><div class="hb-sec"><div class="hb-h">V7.2.1 世界书全量触发词精修热更（解除24条AND双锁 · 补全镜海/东海/沙漠/炼狱小地标直触发 · ver 75）</div><div class="hb-li">• <b>🔧 彻底解除 24 条新角色/高阶地牢 AND 次级词双锁死锁</b>：清空 <code>UID 562–573</code>（东海6妹/沙漠5妹/王陵圣女）、<code>UID 575</code>（6–9阶地牢）与 <code>UID 595–605</code>（炼狱11位女NPC）的 <code>keysecondary</code> 误锁并将各自专属小地标并入主词，彻底解决初见进店不触发与带出门同行失忆问题！</div><div class="hb-li">• <b>🎯 全面重构小地标＋自然口语触发词（42/42 实景模拟 100% 命中 · 0 误触）</b>：为维涅齐亚 10 位 NPC（<code>UID 549–558</code>）补齐专属小地标触发，并把炼狱 <code>UID 576–594</code> 全部冷门书生词升级为「灰烬城/红泉馆/千炉铁坊/血契暗市/造星门/离开地狱/狱装备」等高频小地标与自然口语，同时验证罗布尔日常闲聊 0 误触！</div></div><div class="hb-sec"><div class="hb-h">V7.2.0 全新里世界位面【炽渊炼狱 / 赤狱下界】· 红黑灰暗32图 · 曜角太古真魔(1.8×) · 【狱】超阶六职神兵 · 死亡坠狱与黑曜星门（世界书 606条 · 战斗 V3.13.0 · ver 74）</div><div class="hb-li">• <b>🔥 全新红黑灰暗里世界【炽渊炼狱】（118 节点 · 447 实景 + 18 庆典 + 4 张高清舆图）</b>：实装 Muse 全新红黑灰暗 1600×900 炼狱舆图、28 张炽潮/晦冥双态实景与 3 大炼狱节庆（锁 <code>eldran-assets-4@c8964200...</code>）；手账新增 <b>🔥 炼狱域（UID 576–605）一键休眠/唤醒</b>，表界游玩 0 额外 Token！</div><div class="hb-li">• <b>👑 赤曜王庭与 11 位首发红黑女性 NPC（UID 531 扩至 297 人）</b>：至高女王<b>赫卡蒂娅（Lv.84 · 曜角太古真魔 · 完璧之身 · 强强逆推攻略）</b>领衔 5 大原创下界种族（曜角太古真魔 / 烬火贵裔 / 冥灯烛裔 / 夜光菌灵 / 冥门三尾狱犬裔），完整打造灰烬熔炉大城、炭渊赤泉炙酒坊、赤血斗技剧场、熔岩暗海垂钓、灰烬黑曜公馆置业与第 12 套黄金剧本！</div><div class="hb-li">• <b>⛓️ 唯三入口 × 只进难出 × 7 天冷却</b>：死斗 0 HP 阵亡新增「🔥 残魂坠入炽渊炼狱」（2A+4A 装备随魂、终生真契灵体随行）；全大陆唯一野生古星门藏于<b>六阶·猩红灾厄血狱（Lv.45–56）</b>终幕；工坊自建黑曜星门需 Lv.30+、双三阶大师（附魔+锻造/技师）与五大极稀材；离境须获极难签发的<b>赤曜离境通行印</b>或强闯遭通缉！</div><div class="hb-li">• <b>⚔️ 独立超阶【狱】前缀六职神兵（×2.15 / 80%）× 位面虚弱免疫 × 血脉压制与渎圣克制</b>：表界全种族入狱承受虚弱（-25%伤/+25%易伤/回蓝减半），唯穿地狱独占【狱】防具 100% 免疫；六职【狱】武器各具炸裂专属 Buff 且全族通用；下界五族显性体征遭人族（除罗布尔）见而诛之、对大陆魔族血脉压制（+35%/+50%+畏惧-20%）、生来狠克圣裔（免疫破魔/碎盾+50%/蚀愈-35%至-45%/渎圣+22%至+28%）；五维声望新增独立<b>🔥 炼狱声望</b>！</div></div><div class="hb-sec"><div class="hb-h">V7.1.0 东海六妹舰队 · 赤沙五村与跑商剧本 · 六至九阶终局地牢 · 45张全境昼夜实景（世界书 576条 · 战斗 V3.12.2 · ver 73）</div><div class="hb-li">• <b>⚓ 东海航海扩充（6 位可招募上船女船员）</b>：新增<b>芙萝伦丝</b>（总舵手）、<b>玛蒂尔达</b>（首席炮长）、<b>斯卡蕾特</b>（黑帆猫裔女船长）、<b>佩拉</b>（珊瑚打捞人鱼妹）、<b>科琳娜</b>（垂耳兔蒸汽船坞大匠）与<b>奈丽雅</b>（浪涛海风女祭司），覆盖银锚湾/潮风港/风帆荒湾/断锚岛/潮歌浮市/月钩岬，彻底告别开船缺妹！</div><div class="hb-li">• <b>🐪 黄金剧本新增「鎏金沙海·荒漠商队大亨」＋ 沙漠五村大丰富</b>：创角一键速开直降沙棘驿驼铃镇随领队<b>雅斯敏</b>启程跑商；深度扩充星月古井驿（<b>阿米拉</b>）、红岩狮垒（<b>塔玛拉</b>）、琥珀盐泉村（<b>迦娜</b>）、枯骨沙峡（<b>娜迪亚</b>）民俗活动与特产，新增<b>5/22–24 星井月泉沐盐节</b>与<b>8/18–20 赤沙流火节</b>！</div><div class="hb-li">• <b>🗝️ 新增 4 座高等级终局地牢（Lv.45–95+ · 九大地牢）</b>：舆图与工坊三幕锁骰同步实装<b>六阶·猩红灾厄血狱(Lv.45–56)</b>、<b>七阶·沉沙黄金太阳王陵(Lv.58–70 · 守墓圣女妮菲塔丽)</b>、<b>八阶·海渊归墟古神殿(Lv.72–82)</b>、<b>九阶·苍穹星蚀裁决圣殿(Lv.85–95+)</b>。</div><div class="hb-li">• <b>🛠️ 两大体验精修（0 正则变动）</b>：彻底修复多资产（龙巢＋庄园）邻领外交串台问题，按资产所属域自动隔离同域邻领；重做状态栏【魔巢】与【独立门店】折叠卡双列网格排版，视觉与庄园卡 100% 统一；全量实装 Muse 新绘 45 张实景（世界总览 4×2 / 维涅齐亚 2 外岛×2 / 7 大新节庆 / 4 座高阶地牢 + 第 8 奇观太古魔渊王座 / 沙漠 4 标志建筑 + 苍穹东海 4 专属 + 魔巢 2 阶私产，全卡跃升至 <b>419 实景 + 15 庆典</b>）与 DSH 全新 22 位 NPC 110 张三画风满配立绘（V7.1.0 新 12 位 + V7.0 维涅齐亚 10 位全员 ×5，全卡 <b>286/286 具名 NPC · 1,197 张立绘 0 留空大圆满</b>！）。</div></div>'+'<div class="hb-sec"><div class="hb-h">V7.0.2 艾大陆重绘版图 · GAL对话框修复 · 魔巢领地 · 化外法典去人族化 · 栏D商店与周一领钱提醒（世界书 562条 · 战斗 V3.12.2 · ver 72）</div><div class="hb-li">• <b>🗺️ 艾尔德兰主大陆高清版图重绘升级</b>：全面换装全新精绘 1600×900 WebP 艾大陆羊皮纸版图（<code>eldran-assets-4@106f4692...</code> · 仅 442KB 体积暴降 88% · 88 处大陆/苍穹/海域/地牢节点零偏移精准锁位），与世界海图及维涅齐亚运河图画风完全统一！</div><div class="hb-li">• <b>💬 GAL 立绘对话框正则扩容修复</b>：彻底修复「同人名较长括号神态/动作描述（&gt;18字）漏触发立绘美化框」顽疾，神态括号上限扩至 <b>64 字</b>，并兼容加粗人名、长句台词与冒号后英文双引号，且弹窗头部支持自动折行不挤压。</div><div class="hb-li">• <b>🔔 旅者状态栏「周一结算拿钱提醒」</b>：名下持有任意资产（领地/自由领/商行/港口/血堡/龙巢/魔巢）、独立门店或帝国官职周俸时，周一全天在状态栏顶部亮起醒目金边结算条，支持<b>一键直达资产结算 / 门店结账 / 官职领俸</b>或「✓ 已领」静默收起（无产新手完全零干扰）。</div><div class="hb-li">• <b>👹 第 8 类魔物专属领地【魔巢】（UID 561 · 0 正则变动）</b>：面向全魔物/半魔物/纯兽种族开放 Lv.1–Lv.4【荒野魔窟 ➔ 暗影巢堡 ➔ 魔物王穴 ➔ 深渊魔城】专属政务面板，配 7 大魔巢设施、3 岗人事（黑窖军师/巢穴大萨满/督战头目）、专属魔巢巢律、0 皇室税与满阶奇观<b>👹【太古魔渊王座】</b>，开局创角按种族自动匹配 11 种专属巢穴名与地貌！</div><div class="hb-li">• <b>🏕️ 化外自治领法律全面去人族化 ＋ 创角新增「栏D · 商店资产」</b>：为化外自治领重写 4 大万族边疆法典类别并自动兼容迁移老存档旧法条；开局捏人新增独立<b>「栏D · 独立商店资产」</b>（6 大业态自有免周租开局，与栏B商行组合自动升级「商行直供」），状态栏零正则改动原生直出魔巢与独立门店折叠卡！</div></div>'+'<div class="hb-sec"><div class="hb-h">V7.0.0 跨海资料片 · 镜海白城维涅齐亚 · 三级世界海图 · 全量防重名防火墙（世界书 561条 · 战斗 V3.12.2 · ver 70）</div><div class="hb-li">• <b>🪞 全新跨洋过渡带【镜海白城 · 维涅齐亚（Venizia）】</b>：位于艾尔德兰极东星蚀雾带东侧暖流礁湖的中立西幻威尼斯水城（白昼优雅商都 × 入夜假面暗流双面循环），含 <b>4 大首发异域族群</b>（羽蛇裔/月光蛾裔/白玉石像鬼裔/琉璃水母裔＋秘银发条偶）、<b>10 位严格公式校准新 NPC</b>（切莱丝特/比安卡/索蕾娅/佩特拉/缪琳/洛蕾塔/瓦妮莎/珂赛特/娜塔莎/洛伦佐）、<b>三大独家威尼斯节庆</b>（千面狂欢周/海婚大典/星藻漂灯夜）与<b>双轨跨海自由度</b>（15金定期星隙客船或自驾舰船/太古星帆免税直航，另增 Lv.1 维涅齐亚假面旅者开局剧本）；东方彼岸严格留白供未来扩展！</div><div class="hb-li">• <b>🌐 舆图升级为「三级钻取式世界海图」</b>：100% 原封不动保留艾尔德兰原版底图与 88 节点，顶栏新增 <b>[🌐 世界海图] / [🏰 艾尔德兰] / [🪞 维涅齐亚]</b> 三级切换、维涅齐亚 12 水陆节点与 20 张昼夜实景槽位，并打通跨大陆自动分段寻路！</div><div class="hb-li">• <b>🛡️ 方案 A 全量 NPC 防重名防火墙（UID 531 · 0 二次触发）</b>：常驻植入正向路人造名法则 ＋ 全卡 274 位具名 NPC 专属保留名录，开启 <code>preventRecursion + excludeRecursion</code> 双锁绝不误触发世界书，彻底杜绝原创路人与既有角色撞名串戏！</div><div class="hb-li">• <b>⚡ 跨海世界书一键域热切 ＋ 星纹琉璃工艺 ＋ 运河水阁私产</b>：手账新增「🌐 活跃大陆世界书域切换」可一键休眠另一大陆纯本地地标（永不爆 Token）；百工坊实装 4 门独家【星纹琉璃】配方与维涅齐亚【运河水阁/水上商馆】私产；新 10 位 NPC 立绘槽已做无破图安全留空降级，后续补图即无缝点亮！</div></div>'+'<div class="hb-sec"><div class="hb-h">V6.7.2 体验与架构跃升版 · 战斗省70% Token · 工坊四类分组 · 数值体检 · 视听沉浸 · 驿鸽来信（世界书 531条 · 战斗 V3.12.2 · ver 69）</div><div class="hb-li">• <b>⚡ 战斗大条目精准拆分（单战直省 ~11,500 字 Token）</b>：将 <code>UID 13</code>（14,060字）精简为 2,518 字高频主纲，原海战/水下、骑乘/龙化/傀儡/灵体、分支兵器/元素反应/暗夜克制全部零损拆入 <code>UID 524–526</code> 按需触发；常驻世界书仍严格维持 <b>5 条</b>。</div><div class="hb-li">• <b>🌹 纵深内容大补齐（UID 527–530 · 0 常驻 Token）</b>：新增露西尔/克里斯汀双宿主、瑟莉丝×法芙娜、光暗姐妹 50/80/100 心结线；新增四大暗教/五星陨遗兵/七奇观万族峰会终局挑战链；新增三大自然秘裔 6 门工坊配方与季节奇遇；新增<b>🕊️ 驿鸽来信 / 领地邸报</b>留守伴侣动态互动！</div><div class="hb-li">• <b>🎛️ 前端降噪与防崩闭环</b>：工坊 15 页签重整为 <b>4 大类二级分组导航</b>（手机端巨幅减负）；状态栏新增异常才亮的 <b>🩺 数值防崩体检器</b>、<b>情境快捷行动胶囊</b>、<b>新手前 2 楼轻启程条</b>、<b>在场 NPC 轻量人物名片</b>与抵达名片 <b>纯 CSS 轻天气微特效</b>；手账内置 <b>📖 0T 规则速查卡</b> 与 <b>☁️ 云端热更中心</b>。</div><div class="hb-li">• <b>🎵 视听沉浸升级（0 外链）</b>：新增纯 WebAudio 本地交互音效引擎（锻造/垂钓/星盘金光/战斗暴击与合体技）与可开关<b>🎧 场景智能自动切歌</b>；<b>🖼️ 12 位新 NPC 三画风满配立绘全实装（60 张 640×936 WebP · 单人全 5 张 · <code>eldran-assets-4@4624aed0...</code>）</b>：露西尔、克里斯汀、空条馄饨、莎拉、娜娜、尼希尔、蜜铃、铃薇、雪糯、米霜、青芽、铃露全员补齐风A双图＋风B双图＋经典槽，全卡由 252 位/1,027 张跃升至 <b>264 位/1,087 张</b>，0 正则变动无缝热更新！</div></div>'+'<div class="hb-sec"><div class="hb-h">V6.7.1 云端创作者注释自动同步升级（ver 68 · 无需重导 PNG）</div><div class="hb-li">• <b>📝 创作者注释与版本号自动无损同步</b>：每次云端热更新拉取新 Tag 后，<code>core.js</code> 自动读取 <code>manifest.json</code> 更新说明，无损追加带版本号的更新日志到角色卡「创作者注释」最顶部并刷新 <code>character_version</code>（按版本号防重复，绝不覆盖旧日志或玩家备注）。</div><div class="hb-li">• <b>🛡️ 双通道持久化兜底</b>：优先通过酒馆助手 <code>updateCharacterWith</code> 写回并回读校验，自动兼容 SillyTavern 原生 <code>/api/characters/merge-attributes</code> 接口；支持跨多版本补齐漏掉的中间更新日志。</div></div><div class="hb-sec"><div class="hb-h">V6.7.0 终极全大陆 361 实景大圆满 · 三大自然秘裔与 6 新女主 · 尼希尔 · 四角色公式终校（世界书 524条 · 战斗 V3.12.2 · ver 67）</div><div class="hb-li">• <b>🌄 全大陆实景由 222 张飙升至 361 张（新增 <code>eldran-assets-4@a662a004...</code> 全套 139 张 · A–E 五批全齐）</b>：覆盖 <b>A批三大新秘境(30张)</b>、<b>B批旧漏画大地标与秘境(26张)</b>、<b>C批圣都/罗布尔/六大工艺圣地与星母内殿(42张)</b>、<b>D批七大满阶终局奇观(13张)</b>、<b>E批帝国十四名门私人庄园(28张)</b>，全部 960×540 WebP 昼夜同机位锁定，四线 CDN 容灾！</div><div class="hb-li">• <b>🌸 新增三大纯女自然秘裔族群 + 3 处独立舆图秘境 + 6 位差异化具名少女（严格公式×门槛）</b>：<b>【绯铃角魔】</b>（<b>开局可选</b> · <code>绯铃花海 (46.5,69.5)</code> · 蜜铃/铃薇 · 玫瑰岩盐换绯铃花蜜/双生铃巫术/男性无特权仅好奇）、<b>【极北雪兔裔】</b>（<code>寒镜雪洼 (31.2,26.8)</code> · 雪糯/米霜 · 换毛期贴冰散热/消暑按摩换雪兔酿）、<b>【森林妖精】</b>（<code>铃兰荫林 (26.2,54.2)</code> · 青芽/铃露 · 低空至树顶飞行/外敷内服过头治愈之泪+惊人怪力）；现存均走原生古法，生理均兼容异族胎生。</div><div class="hb-li">• <b>⚔️ 新增流浪剑士巫妖【尼希尔】+ 四名定制角色严格公式终校</b>：新增 UID 511<b>【尼希尔】</b>（Lv.30 战士·灵巧轻刃，修正 <code>致命要害</code>）；<b>空条馄饨</b>砍除 Lv.1 未达门槛副职；<b>娜娜(小红)</b>严格按 Lv.7 双脉法师公式校准为 <code>HP 198 / MP 300</code> 并砍除超门槛技；<b>莎拉</b>全项达标保留。</div><div class="hb-li">• <b>🔧 繁体兼容补字 &amp; 热更新模块脱壳就绪</b>：<code>_eldT2S</code> 补齐 <code>窪→洼 / 術→术</code> 等高频缺字，<code>core.js</code> 原生支持云端热更新仓 <code>eldran-core</code> 模块接管与本地离线双模。</div></div><div class="hb-sec"><div class="hb-h">V6.6.8 繁体中文全兼容 · 独立门店经营（12昼夜内景） · 三名定制新角色（222实景 · 世界书 511条 · ver 66）</div><div class="hb-li">• <b>🌏 繁体中文全链路兼容（港澳台玩家专属优化）</b>：核心内置超轻量繁简归一化引擎 <code>__eldT2S</code>（1000+ 繁简/异体字映射），全面打通 <b>NPC 繁体立绘识别、阵营名牌、舞台立绘列、<code>「」『』</code> 对话框、222 张昼夜实景、装备/技能/专长/副职弹窗、交互战斗与资产解析</b>，全程繁体游玩零漏图！</div><div class="hb-li">• <b>🏪 全新独立「门店经营」玩法 + 12 张 960×540 昼夜内景横幅（总计 222 张实景）</b>：工坊新增独立 <code>🏪 门店</code> 页签，涵盖六大细分业态（武器防具工坊/炼金魔药屋/甜点茶肆酒馆/奇珍华服阁/宠兽坐骑驿坊/暗巷黑市典当行），顶部实景横幅随游戏时间自动切昼夜（锁 <code>eldran-assets-3@5a960ab1...</code> 四线 CDN）；支持<b>亲自看店 vs 委托店长</b>、<b>商行直供（45%成本·跨区×1.72溢价）/ 自家手作零成本上架</b>、先租后买、四档定价与每周大客户定制单！</div><div class="hb-li">• <b>✨ 新增 3 名玩家定制具名角色（世界书 507 ➔ 511 条）</b>：黑炉街穿越破局者<b>【圣渊破局者 · 空条馄饨】</b>（Lv.1 深渊圣·龙之子）、暮色峡谷南缘法外战团首领<b>【「赤狼女王」莎拉】</b>（Lv.18 魔狼战士）与罗布尔北郊林地幼年双脉真龙<b>【迷途双脉真龙 · 娜娜（小红）】</b>（Lv.7 雷炎熔穹双脉真龙）。</div></div><div class="hb-sec"><div class="hb-h">V6.6.7 全室外昼夜实景大圆满 · 战斗V3.12.1精修 · 灵体触发双闭环（210张实景 · 世界书 507条）</div><div class="hb-li">• <b>🌄 新增 20 张 960×540 实景横幅（总计 210 张 · 92 处全昼夜双态）</b>：独立实装赤沙大荒漠 4 座新聚落全昼夜 8 张（星月古井驿/红岩狮垒/琥珀盐泉村/枯骨沙峡）与全部 12 处室外玩家私产夜景 12 张，锁 <code>eldran-assets-3@5cafc981...</code> 四线 CDN；领地政务横幅同步支持随游戏时间自动切换夜景！</div><div class="hb-li">• <b>⚔️ 交互战斗 V3.12.1 核心修复</b>：修复灵体合体技伤害倍率平方核爆与无单体目标空耗 MP；修复伙伴/敌人 <code>|灵体:</code> 括号内 <code>｜</code> 被拦腰截断；补全敌方 <code>|灵体:</code> 对称实算；修复光暗混居（2天使+1恶魔等）圣疗净值算法；彻底清理旧版残留 <code>Lv.10实体分身</code> 冲突按钮。</div><div class="hb-li">• <b>🧭 天使/恶魔与完璧女宿主触发双闭环</b>：为露西尔/塞拉菲尔/奥蕾拉/克里斯汀/阿撒托莉/玛尔菲补齐精准复合地标触发词，并在 8 处常驻地标补入轻量引路钩子；同步统一 28 行 <code>[StatusPanel]</code> 口径与纯灵体 <code>0 / 0（待继承·未附身）</code> 规范。</div></div><div class="hb-sec"><div class="hb-h">V6.6.6 灵体共鸣大重做·完璧女宿主·沙海四新聚落（战斗 V3.12.0 · 世界书 V6.6.6 · 507条）</div><div class="hb-li">• <b>⚙️😈 多灵体共鸣与合体技（上限 4 灵体）</b>：未附身 0 攻/不可见/72h 离体倒计时；Lv.10–29 短暂投影、Lv.30+ 宿主身侧常驻显形（全属性继承宿主，好感≥60可心念召唤/召回）；同系 100%/50%/25%/15% 防爆伤递减＋混居×0.80内耗；好感 60/80/100 解锁武器自适应合体技（1次/灵体/战＋1T冷却）；新增全员固定 <code>✨ 灵体</code> 栏（含 NPC 面板）。</div><div class="hb-li">• <b>🌹 双完璧可攻略女宿主 & 双轨收服</b>：新增【圣银守誓者·露西尔(Lv.46)】与【绯烬女爵·克里斯汀(Lv.48)】；支持路线A连宿主带灵体同收，或路线B了结誓愿/复仇和平解约后在 72h 内缔结【终生真契】。</div><div class="hb-li">• <b>🏜️ 赤沙大荒漠四座常驻新聚落</b>：舆图主层新增【星月古井驿】【红岩狮垒·烈阳石村】【琥珀盐泉村】【枯骨沙峡·沙盗黑市营】，贯通南下碎星海湾与鲜鳞湾商路。</div></div><div class="hb-sec"><div class="hb-h">V6.6.4 战牧强化·偷袭等级修复·双索引静态内嵌版（战斗 V3.11.4 · 世界书 V6.6.4）</div><div class="hb-li">• <b>⚡ 双立绘索引静态内嵌（零延迟零请求）</b>：将 NAI 5·风A（78 位双立绘 / 330 张）与 NAI 5·风B（193 位双立绘 / 445 张）两份 <code>manifest.json</code> 直接静态内嵌核心脚本，开箱即刻点亮全员 1,027 张立绘与 <code>×3 / ×4 / ×5</code> 角标，免去首次联网探测。</div><div class="hb-li">• <b>✝️ 战牧惩戒全面加强（交互战斗 V3.11.4 ＋ 世界书同步）</b>：神术惩戒与钝器/圣矛伤害由 +20% 升至 <b>+35%</b> 且附带 <b>15% 破魔穿甲</b>；近战平A/钝击自动以圣力灌注（取物/魔攻高者结算，告别刮痧）；施放治疗神术新增 <b>+15%</b> 战地急救加成，攻守兼备。</div><div class="hb-li">• <b>🐛 修复偷袭怪物误显 Lv.1 致经验为 0 的 Bug</b>：战斗解析器新增三层容错——自动纠偏 AI 偷袭时漏写「阶级」列导致的列偏移、自动扫描整行 <code>Lv.X / X级</code>，并可从战斗文字说明栏反捞真实等级，彻底杜绝等级归 1 与 0 经验。</div><div class="hb-li">• <b>🐉 龙之子诞生法则双途径（世界书 UID 439）</b>：明确龙之子既可由完璧纯血女真龙「无垢凝卵」诞生（现有已登场 NPC 如菲雪/瑟莉丝均保持无垢诞生），亦可由真龙化形后与伴侣正常交合孕育子嗣。</div></div><div class="hb-sec"><div class="hb-h">V6.6.3 全员252位三画风终极立绘版（1027张全身立绘 · 单人3–5张 · 三仓全锁 Commit）</div><div class="hb-li">• <b>🌟 实装第二套 NAI 5·风B 全员 445 张立绘（独立新仓零超限）</b>：全员 252 位 NPC 补齐第二套 NAI 5 画风（<b>59 位单图 + 193 位双立绘 = 445 张 WebP</b>），独立挂载 <code>zihanzhang590-create/eldran-assets-3@c7ae52fc...</code>（四线 CDN 容灾），与 <code>music-links@c9cddd37...</code>（208 老角色 4.5）及 <code>eldran-assets-2@626695d8...</code>（44 新角色 4.5 + 330 张 NAI 5·风A + 20 张建筑夜景）构成三仓分流，彻底规避 jsDelivr 50MB 403。</div><div class="hb-li">• <b>🎨 三画风一键全局切换 × 全员 3–5 张自由切图（共 1,027 张立绘）</b>：冒险手账「立绘管理」升级为四态画风切换（<b>🌟 NAI 5·B</b> / <b>✨ NAI 5·A</b> / <b>🎨 NAI 4.5</b> / <b>🎲 跨画风随机 + ↻ 洗牌</b>，新档默认开箱即用 NAI 5·B）；启动自动并行拉取并按 Commit 缓存两份 <code>manifest.json</code>（零 404 探测），图鉴角标实时显示单人总张数（<code>×3</code> / <code>×4</code> / <code>×5</code>），全屏灯箱底栏 <b>◀ / ▶（← / →）</b> 畅刷 3–5 张立绘并可 <b>📌 设为常用</b> 单人锁定。</div><div class="hb-li">• <b>📂 存档兼容与无缝继承</b>：核心升级至 <code>ver 58 / data-v 6630</code>，旧版 <code>eld_vn_pins</code> 锁定与命途存档冷备 100% 向下兼容；配套世界书保持 V6.6.1 原样（501 条），导入新卡自动热洗楼层，老存档无缝续玩。</div></div><div class="hb-sec"><div class="hb-h">V6.6.2 全员252位双画风立绘实装版（NAI 4.5 × NAI 5 · 多立绘灯箱 · 锁 Commit 防 403）</div><div class="hb-li">• <b>🖼️ 全员 252 位 NPC 立绘全覆（补齐 44 位新角色与市井平民）</b>：原 208 位老角色维持锁定 <code>music-links@c9cddd37...</code>；新增 36 位核心新角色与 8 位 <code>UID 330</code> 平民 NAI 4.5 立绘及 <b>330 张 NAI 5（174 单图 + 78 双立绘）</b>与 20 张建筑夜景统一锁定 <code>eldran-assets-2@626695d8...</code>，四线 CDN 自动复用最快线路并防超 50MB 403。</div><div class="hb-li">• <b>🎨 NAI 5 ⇄ NAI 4.5 双画风一键切换 × 零 404 多立绘灯箱</b>：冒险手账「立绘管理」新增全局画风切换（<b>✨ NAI 5 新版 / 🎨 NAI 4.5 经典 / 🎲 跨画风随机 + ↻ 洗牌</b>，默认开箱即用 NAI 5）；前端自动拉取并缓存 <code>portraits_nai5/manifest.json</code> 精准识别全部双立绘角色，单图角色零多余 404 探测。全屏大图灯箱底栏新增 <b>◀ / ▶ 切图（支持键盘 ← / →）</b> 与 <b>📌 设为常用</b> 单人锁定，切换后实时同步对话框与楼顶舞台。</div><div class="hb-li">• <b>📋 词典补齐与无缝继承</b>：补全 8 位平民阵营与称谓、<code>绯雪圣礼使/圣诞老人/奥莉/莉薇</code> 别名及 8 位新增男性词典；核心升级至 <code>ver 57 / data-v 6620</code>，导入后自动热洗已有楼层。世界书保持 V6.6.1 原样（501 条），老存档 100% 无缝继承。</div></div><div class="hb-sec"><div class="hb-h">V6.6.1 命途存档与跨卡迁移合并版（多档隔离 · 世界书对齐 · 一键全导入）</div><div class="hb-li">• <b>📂 命途存档与档案迁移二合一</b>：将开局「命途存档」与「旅者档案迁移」合并为全站共享的 <code>◆ 命途存档与跨卡迁移中心</code>（降临铭刻与冒险手账双端直连），一套界面搞定开局模板、换卡续玩、导入旧 <code>.jsonl</code> 对齐世界书与跨设备文件冷备。</div><div class="hb-li">• <b>🛡️ 三层独立防串档架构</b>：<code>上次开局[自动模板]</code> 仅创角写入、<code>4个手动固定槽</code> 永久锁定、<code>近期聊天档(最多8档)</code> 按 <code>chatId</code> 独立后台静默留档，彻底杜绝多聊天互覆盖与串档。</div><div class="hb-li">• <b>⚡ 智能一键全导入 ＋ 世界书对齐守护</b>：顶栏实时检测当前世界书挂载人设，换绑新版世界书或切档时一键刷正；在已有对话楼层点击全导入自动锁死楼层仅同步世界书与双仓/编年史，0 号楼空白聊天则一步无缝续玩；新增全量冷备 <code>.json</code> 导出/导入（100% 兼容 V6.4–V6.6 旧导出文件），无惧清理浏览器站点数据或换设备。</div></div><div class="hb-sec"><div class="hb-h">V6.6.0 暗教·天使恶魔·命途本地存档·全私产父子切图大扩展版</div><div class="hb-li">• <b>🕯️ 三大新黑暗宗教反派 ＋ 6 位具名首领</b>：新增【猩红渴肉教团】（玛尔戈斯/伊芙蕾）、【永黯虚空圣会】（克洛维斯/维斯塔）、【灰烬灾疫密教】（墨尔维斯/卡拉），与残星教团构成四大跨陆暗敌。</div><div class="hb-li">• <b>⚙️ 机械天使 × 😈 灵体恶魔纯对立体系与双可选种族</b>：新增 4 位对立 NPC（塞拉菲尔/奥蕾拉/阿撒托莉/玛尔菲）及可选种族 <code>机械天使[伪附身]</code>、<code>灵体恶魔[伪附身]</code>；终生唯一宿主同生共死、MVU 直接呈加成后宿主面板并挂附身状态徽章；战斗 <b>V3.11.3</b> 实算双态 Buff/恶魔圣光痛击 +30% Debuff 及 <b>Lv.10+ 实体分身</b>主动技。</div><div class="hb-li">• <b>🩸 血奴上限全面放宽 & 🍺 四维声望酒馆风评系统</b>：血奴限额放宽至 新裔5/男爵15/子爵30/伯爵60/侯爵以上无上限；四维声望高/低将在各大酒馆自然触发赞美歌颂或诋毁造谣风评，MVU 顶栏同步亮出风评胶囊。</div><div class="hb-li">• <b>🏛️ 舆图醒目可点建筑画廊 ＋ 全 13 处玩家私产父子切图 ＋ MVU 协会等级修复</b>：勾选「建筑」后节点亮起醒目可点金边 <code>🏛️N</code> 胶囊，直开建筑与庄园大图画廊并连灯箱赏大图；全部 13 处玩家庄园/商行/舰船（含白百合圣赐庄园）接入正文楼顶父子切图与舆图；修复 MVU 协会 F–S 徽章漏显；统一星璃/米露/阿丽亚归入 <code>✨ 星辉/天穹</code>。</div><div class="hb-li">• <b>📂 降临铭刻「命途存档抽屉」</b>：新增跨聊天本地存档抽屉（含 <code>上次开局 [自动]</code> ＋ 4 个自定义用户保存槽位），一键读写全部捏人表单。</div></div><div class="hb-sec"><div class="hb-h">V6.5.4 182全昼夜实景升级版 · 20城内建筑夜景双仓路由 · 舆图可勾选建筑栏 · 正文父子地标切图</div><div class="hb-li">• <b>🌙 20 座城内单体建筑夜景全实装（182 张总实景 · 76 处昼夜双态）</b>：新增 <code>eldran-assets-2@main/locations/</code> 独立四线 CDN 路由专载全部 20 张 <code>bld_*_night.webp</code>（圣都10/罗布尔3/夜宴王都2/潮风港/银溪渡/绯月古堡/世界神树/赤焰王庭），原 162 张继续锁定 <code>music-links@c9cddd37...</code>，四线失败自动回退白天原图零 404。</div><div class="hb-li">• <b>🏛️ 舆图顶栏新增可勾选「建筑」复选框（默认不勾选）</b>：平日保持极简舆图界面；勾选后立即在 8 座主城亮起 <code>🏛️</code> 建筑角标、展开底部详情卡的城内建筑昼夜实景栏，并在无建筑节点提供 8 城 20 建筑直达入口。</div><div class="hb-li">• <b>🌄 正文顶部抵达名片新增「父子地标双向切图 ＋ 主城下属建筑浏览」</b>：身处子建筑可一键切看 <code>🌄 主城全景</code> 或切回 <code>🏛️ 当前建筑</code>；身处 8 座含建筑主城亦可直接展开 <code>🏛️ 城内建筑(N) ▾</code> 自由预览全部下属建筑实景，全程自动联动 19:00–05:59 夜景与全屏赏大图。</div></div><div class="hb-sec"><div class="hb-h">V6.5.3 终校全通精修版 · 162全昼夜地标防截胡 · 战斗 V3.11.2 · 491条世界书双向闭环</div><div class="hb-li">• <b>🗺️ 抵达名片防截胡全修</b>：收紧圣都跨城宽泛词（修复<code>黑曜堡垒·演武场</code>、<code>龙脊王城演武场</code>、<code>星辉白玉城外环</code>误弹圣都）；调优<code>霜花暖穹</code>、<code>暗影集市酒廊</code>与<code>断云赤棘空堡</code>匹配次序；悬浮 BGM 播放器补齐 <code>testingcf</code> 国内高速首跳。</div><div class="hb-li">• <b>⚔️ 交互战斗 V3.11.2 全技能入库</b>：26 位新 NPC 的 24 门专属技能全量补录至战斗核心 <code>KMP</code> 与群攻/控场/毒刃判定表，彻底消除默认耗蓝或错类结算。</div><div class="hb-li">• <b>📚 491 条世界书地标反向引路闭环</b>：银溪渡、夜宴王都、白露溪修道院、白石关、凛冬圣脊雪山、寒松堡、冰晶峡谷、圣都下城钟声里、蔚蓝港、鲜鳞湾、黑炉街、五大地下城图鉴与苍风圣原全部补齐新 NPC 常驻引路钩子，并统一全书战斗与版本口径至 <b>V6.5.3 / V3.11.2</b>。</div></div><div class="hb-sec"><div class="hb-h">V6.5.2 终极故事大扩展版 · 26 位鲜活 NPC(491条世界书) · 162张全大陆昼夜地标与建筑实景(56室外全昼夜) · 节日盛装联动</div><div class="hb-li">• <b>🎭 新增 26 位强故事线 NPC（0 常驻 Token · 全带地标触发）</b>：含 5 位岁时节日限定盛装奇人（女圣诞老人<b>诺艾尔</b>、极光冰雕匠<b>露丝卡</b>、盲眼花灵琴师<b>薇奥拉</b>、深海拾遗巫女<b>汐琳</b>、千面梦魇女爵<b>瑟兰</b>，状态栏日历倒计时/节期当天自动括号播报出没地点）；高阶孤僻女龙之子<b>瑟莉丝</b>(Lv.38)×隐情太古龙母<b>法芙娜</b>(Lv.62)母女宿命线；5 位鲜活酒馆灵魂人物（断矛端酒娘<b>莫妮卡</b>、银铃猫裔打杂丫头<b>温妮</b>、断锚独眼老板娘<b>格蕾塔</b>、银溪渡算盘账房<b>艾米雅</b>、夜宴暗影侍酒娘<b>丝黛拉</b>）；出逃烤肉战牧修女<b>布兰琪</b>与逃家翡翠二公主<b>奥莉薇亚</b>；以及圣剑姬<b>伊索尔德</b>、血猎×血族姐妹<b>凯瑟琳/尤菲</b>、森/暗双生精灵<b>希尔瓦娜/卡西娅</b>、水闸船医<b>海伦娜</b>、坠星歌姬<b>星汐</b>、失忆日轮遗偶<b>阿丽亚</b>、病弱谋士<b>维罗妮卡</b>、怕深海人鱼<b>米洛拉</b>、寻父女铁匠<b>艾尔莎</b>与断矛人马女骑<b>伊莲娜</b>。</div><div class="hb-li">• <b>🛠️ 前端 4 项体验精修</b>：手账内置图鉴切阵营/检索改局部刷新彻底零回顶；<b>塞勒涅/星岚/璃月/星遥/星璃</b>全部迁回 <code>✨ 星辉/天穹</code> 阵营；状态栏 <code>👥 在场</code> 升级为迷你可折叠芯片，彻底杜绝完整伙伴卡在场被切碎刷屏；日历行自动括号提醒节日盛装 NPC 实时位置。</div></div><div class="hb-sec"><div class="hb-h">V6.5.1 精校完全版 · 白荆棘圣诞节 · 五大地下城(73地标) · 副职重平衡</div><div class="hb-li">• <b>🔧 V6.5.1 全量精校修复</b>：修复五大地牢图层主城反向误判；补全战斗 V3.11.1 五大地牢地下暗处（血族防白昼误晒）、室内长柄与涨潮浅水涉行实算；接入 12/24–25 圣诞商行 +15% / 领地民心 +3 唯一数据源实算；探险页签按所在地自动选地牢、远洋避险委任排重、开局副职门槛即时提醒与世界书 4 处口径统一。</div><div class="hb-li">• <b>🎄 人族圣诞盛典【白荆棘圣诞节】（12/24–25）</b>：嵌入冬月圣火守夜周高潮，圣都与人族诸城立起冬青银松圣树、办红冬青圣诞夜市与壁炉拆礼约会；状态栏日历自动倒计时提醒，节期旅店/酒馆/夜市 8 折、帝国领地民心 +3、商行周收 +15%、圣诞双日赠礼好感 ×1.5。</div><div class="hb-li">• <b>🗝️ 交互舆图第 5 图层【五大地牢】× 73 张专属地标横幅</b>：精准标绘【一阶·苔石狼嗥古矿窟】【二阶·潮蚀沉钟旧水闸】【三阶·炽沙日轮太阳碑廊】【四阶·冰脊古龙眠寒窟】【五阶·太古星辉裂隙深渊】坐标与三幕机关机制，全套接入 <code>dg_*.webp</code> 抵达转场名片、大陆直算耗时与工坊遗迹三幕锁骰。</div><div class="hb-li">• <b>⚒️ 副职高门槛重塑 × 委托收益防倒挂</b>：六艺拆为【民生三艺（Lv.3+·1.5–2.5金）】与【高精秘法三艺（技师5金/炼金6金·魔力≥80/附魔8金·魔力≥120+魔力感知）】，取消街边 15 银拿证；工艺委托纯代工费封顶在同阶冒险悬赏 35%–45%，普通商铺按 65%–75% 回收，珍宝阁寄售限 3–5 件/周。</div></div><div class="hb-sec"><div class="hb-h">V6.5.0 差分胶囊 · 68地标转场 · 情绪滤镜 · 留守实算 · 风闻录 · 开局技能自动补全</div><div class="hb-li">• <b>🗺️ 新增极北地标【深渊峡谷 · 堕落龙渊】</b>：独立拆离诺克蒂娅隐世禁地（<code>abyss_canyon.webp</code>），接入 68 张地标四线 CDN，舆图角标同步新增 <code>🌊</code> 港口与 <code>👥</code> 驻守伙伴显示。</div><div class="hb-li">• <b>✨ 0 Token 前端全面进化</b>：状态栏新增数值变动差分胶囊（HP/MP/EXP/财富/声望/好感）；跨城换地自动弹可折叠 16:9 抵达风景名片；立绘支持情绪/重伤/高好感纯 CSS 滤镜，手账新增 208 位按需检索图鉴与逐条删直链。</div><div class="hb-li">• <b>🏛️ 留守岗位实算 × 羁绊四阶刻度 × 大陆风闻录</b>：留守伙伴按职业/副职/种族自动折算收益（上限 +20%），羁绊墙标注 40/60/80/100 里程碑刻度，手账自动归档近 15 楼【风闻/号外/传闻】。</div><div class="hb-li">• <b>⚔️ 战斗 V3.11.0 × 降临铭刻硬锁</b>：双人连携按双方职业/元素特化招式名与反应（含光暗终焉共鸣/炽霜融爆/双龙耀世等）＋5大地域/天气元素词条；开局高等级自动配齐里程碑技能，等级 1–100 / 金币 0–100,000 / 银币 0–99 / 声望 ±100 全硬钳制。</div></div><div class="hb-sec"><div class="hb-h">V6.4.5 208位立绘×67地标提速 · 蔚蓝港归位东海 · 顶栏上下排布 · 旧档免重捏续玩 · 多人防串台</div><div class="hb-li">• <b>🏰 开局三栏多资产 × 唯一数据源实算</b>：支持庄园/商行/港口/龙巢/血堡跨栏多选开局；状态栏折叠卡与政务面板共用唯一实算公式（同步覆盖 7 大满阶奇观与血堡+商行联营）。</div><div class="hb-li">• <b>🖼️ B+A 全身立绘引擎（208位NPC正式实装）</b>：内置 208 位全员 2:3 全身立绘精准白名单与 6 组简称别名，开箱默认亮图（四线 CDN 自动容灾、路人零 404，含 67 处交互舆图建筑横幅与 Esc 分层关闭）；楼顶可折叠全身舞台 + 对话框智能锁脸 + 点击弹全屏毛玻璃大图；手账随时一键开关省流或自定义直链覆盖。</div><div class="hb-li">• <b>📖 编年史 / 羁绊墙 / 里程碑 / 档案迁移</b>：手账新增自动编年史、好感关系墙与 10 项传奇里程碑，并支持一键导出/选文件直写世界书（含双仓、编年史与自定义立绘）。</div><div class="hb-li">• <b>🛡️ 465 条世界书全量校准</b>：恢复 29 条高频规则 AND_ANY 双词防误触，统一 7 大终局奇观、四季节庆历法、传家本命铭刻规范与法外三港 NPC 档案。</div></div><div class="hb-sec"><div class="hb-h">V6.3.2 独立港口 · 自由王城 · 四法外港入图 · 远洋锁骰 · 三皮肤全域同步</div><div class="hb-li">• <b>🌊 第 7 类独立资产【海湾与港口】</b>：新增 10 段港口折叠卡与全套港口政务面板（Lv.1 荒湾木栈 → Lv.4 沧海自由枢纽），支持 5%–25% 实时关税滑块、六大港建、三岗人事（港务总管/缉私水师长/船坞大匠），并与商行自动激活【海陆免税通商 +15%】，自船靠泊 0 关税半价极速修船。</div><div class="hb-li">• <b>👑 化外终局【自由王城 Lv.5】& 圣都双机构 Lv.2+ 统一开放</b>：自由自治领新增 Lv.5 自由王城（800 人口、全设施 Lv.3 造价 -15%、×1.55、0 皇室税），全面对标帝国 ✦圣阶；白石女仆协会与晨露自愿契约所统一向 Lv.2+ 自由领开放（须签《境外禁虐履约保证书》）。</div><div class="hb-li">• <b>⛵ 远洋高频遭遇锁骰面板</b>：工坊中枢新增第 4 拓展页签【⛵ 远洋】，内置四条东海航线（35%/60%/70%/85% 遭遇率）、恶劣天气 +25% 海怪权重与十二类动态事件锁骰，战斗类自动生成海战/水下衔接指引。</div><div class="hb-li">• <b>🎨 状态栏默认展开＋一键折叠 & 三套可切换皮肤</b>：状态栏顶栏与悬浮条新增【▾ 收起/展开】与三皮肤切换（⚜️ 黑金圣殿 / ❄️ 圣龙霜金 / 🌹 绯月暗红），并彻底修复降临铭刻速开路线错配与种族切换脚本报错。</div></div><div class="hb-sec"><div class="hb-h">V6.2.0 圣龙霜金双入口 · 战斗V3.10防爆平衡 · 商情/探险/手账/暂存单 · 17大心结支线与大陆奇观</div><div class="hb-li">• <b>⚔️ 交互战斗 V3.10.0 防爆重构</b>：多项常规增伤改为加算池（超 +120% 启动边际递减），彻底根治中后期数值膨胀；同步实装舰船改装/任职/奇观【太古海神灯塔/太古星帆核心】海战护盾与炮威联动与水下非水栖禁骑铁律。</div><div class="hb-li">• <b>⚒️ 交互中枢四大新页签（零 Token 懒加载）</b>：右上角工坊中枢新增【📖 冒险手账】【📈 每周跑商行情】【🏛️ 遗迹三幕防 S/L 锁骰】与【📋 跨面板行动暂存单】，一键打包同步叙事。</div><div class="hb-li">• <b>🌹 世界书 457 条深度拓展</b>：新增学者巷双宗师裁缝甜点店主【灵罗娃娃·格温】、17 位核心伴侣 50/80/100 纵向心结支线与庄园共处剧场、满阶【大陆奇观工程】、季度【鎏金苍穹秘密大拍卖会】及五大异域长线扎根闭环。</div></div><div class="hb-sec"><div class="hb-h">V6.1.0 圣龙专精 · 四维商界 · 舰船海战水下 · 化外自治领 · 全资产升阶与多产合并</div><div class="hb-li">• <b>✨ 圣·龙之子独立圣光/破魔七脉 & 人龙双爵位三胶囊</b>：彻底区分普通龙之子与圣·龙之子种族专精；状态栏顶部自动拆分为人族爵位👑、龙庭尊位🐉与帝国官职🏛️最多三枚彩色徽章。</div><div class="hb-li">• <b>⚖️ 第四维声望【商界】</b>：商贸、工艺委托、拍卖与中立城邦独立核算商界声望（20/50/80 享折扣与净利加成，≤-75 亮牌 🚨 被商会封杀），不再万物皆加人族声望。</div><div class="hb-li">• <b>⚓ 舰船政务 + 海战守护 + 水下血战（战斗 V3.9.0）</b>：2 水手操 1 门有效火炮，支持总舵手/首席炮长/水手长委任、炮阶船壳改造与船规定制；海战敌方必攻船体，主角或手动队友消耗本回合行动下令全炮齐发；船体归 0 沉没时常规全灭，人鱼/海洋种族或携避水道具可【🌊 弃船入海】无缝转入【水下独立战区】（三档水下适应度与溺水 Debuff）。</div><div class="hb-li">• <b>🏕️ 化外自由自治领 & 全资产升阶/合并联营</b>：全种族免爵位在人族疆域外自建 0 皇室税、无圣法领地（奴隶仅限罗布尔/战俘，可正常行商）；新增【⬆️ 升阶目标】页签、设施 Lv.1–Lv.3 升级（圣裔领地/双界龙庭独尊 ✦圣阶）、跨产切页保草稿、金库互调与同类资产【🤝 合并扩编】！</div></div><div class="hb-sec"><div class="hb-h">V6.0.1 龙之子七脉 · 5倍大舆图 · 金库双仓 · 留手活捉 · 防炮灰全量修复</div><div class="hb-li">• <b>🐉✨ 全新独立双源【龙之子 / 圣·龙之子】</b>：无父系完璧母系无垢凝卵，血脉前缀直标 7 大龙脉，独立无分支、全兵器免跨职、随级五阶贴肤龙鳞甲（含战盔叠穿人甲封顶85%）、实体半龙翼低空掠行（不可登浮空岛）、三倍食量大胃王，含 16 门专属龙脉异常技与创角快捷预设。</div><div class="hb-li">• <b>🗺️ 5 倍史诗大舆图 & 11 座人族卫星村镇</b>：全大陆东西扩至 2600–3200 km（纯硬核无传送阵，新增官道驿马换乘），蔚蓝港归位人族南岸海港，补标碎星海湾与 11 座卫星村镇（顶栏开关可切）。</div><div class="hb-li">• <b>💰 资产/宝窟金库直扣建房 & 人事单职互斥</b>：领地/龙巢新增独立金库（公仓变现直入、建房优先扣金库），私仓支持单件/批量自由存取，大账房/总管家/守备教头全资产单职互斥灰禁。</div><div class="hb-li">• <b>⚔️ 交互战斗 V3.8.1 & 三层防掉格式</b>：新增【🪢 留手活捉】开关（35%收力+1HP锁血制服+≥15级威压生擒）与【🩹 0HP 重伤休养3天禁出战 & 0 EXP】防炮灰；8 条折叠卡零回溯提速并配完整 JS 兜底重建器。</div></div><div class="hb-sec"><div class="hb-h">V5.9.0 浮空岛纯女性圣域 · 龙血局部显化 · 百工扩容 · 经验药水重平衡</div><div class="hb-li">• <b>☁️ 浮空岛【星陨悬庭】重制（绝尘纯女性圣域 · 星母掌权）</b>：彻底废除飞空艇设定，四百十二年无外人踏足；新增两大苍穹新种族<b>【星穹星裔】</b>与软萌<b>【浮绒云羊族】</b>、五大云端圣域、云端垂钓池与 6 位角色（丰满温威的至高<b>星母塞勒涅</b>、星岚、璃月、星遥、云羊女仆长绵朵、云茶小羊绒雪）。</div><div class="hb-li">• <b>🐉 龙骑士 / 圣·龙骑士【局部龙血显化】（战斗 V3.8.0 实装）</b>：探索常驻【龙瞳洞悉】与【虚幻光翼瞬跃/高空免摔】；未骑龙时战斗每战限开 1 次（15MP·2回合，不占出手），获 15% 最大生命龙鳞护盾、+10% 穿甲且豁免室内长柄冲锋限制（圣·龙骑额外净 1 负面），与骑龙互斥不超标。</div><div class="hb-li">• <b>⚒️ 六大工艺大扩容（新增 31 项造物与 4 门铭文）</b>：新增铁皮硬化药剂/圣光解咒露/龙息抗性合剂/魔导自动渔轮/发条侦察雀/避水呼吸面罩/恒温营帐/鹿皮消音猎靴/百鱼宴等全套造物与【轻盈/汲蓝/聚财/反重力星纹】铭文。</div><div class="hb-li">• <b>🧪 经验药水三重防刷锁</b>：新增 7 日<b>【以太饱和CD】</b>、单瓶经验封顶（低级≤300/中级≤1800/浓缩全生限3瓶且高倍职按1倍结算）及地牢/奇观硬原料（8金/30金/120金）。</div></div><div class="hb-sec"><div class="hb-h">V5.8.5 舆图全地标精准定位与本族自动发送 · 冷门百族群像(新增22位NPC含瑶瑶) · 女仆分部 · 鱼饵降价</div><div class="hb-li">• <b>🗺️ 高清大陆舆图底图上线</b>：接入 <code>eldran-world-map.png</code> 三节点加速直链，无网自动无缝回退离线羊皮纸矢量底图；<b>MVU 状态栏顶栏所在地改为全宽横排</b>，长地名彻底告别竖排挤压。</div><div class="hb-li">• <b>🦌 鹿裔家园【雾隐鹿谷】全面扩容 × 磨角定情</b>：新增六大生活建筑（百草雾屋/灵泉暖浴池/茸角工坊/古桦篝火坪/雾幕哨塔/静谧鹿角林）、<b>互相摩擦鹿角【贴角礼/鹿角之誓】</b>、望日满月雾灯节与 5 位常驻乡亲（芷兰/枫影/露芽/嘴硬黏人灵鹿女瑶瑶/银枝婆婆），并补齐<b>犬裔(粟米/烈影)、兔裔(白果)、狗头人(小铛)、梦魇(幽璃)、蛛网(织月)、史莱姆(莹泡)、花灵(绯蕊)、哈比(晴羽)、狮裔(沙琳)、人偶(星璃)、不死冥裔(幽纱)、火灵(炽绒)、冰元素(凛晶)、食人魔(碎岩)</b>共 15 位冷门种族常驻乡亲与家园建筑习俗！</div><div class="hb-li">• <b>🏛️ 白石女仆协会诸城分部</b>：圣都总馆延伸至奥蕾莉亚、维尔薇特、晨钟城、银溪渡、潮风港、月钩岬、银锚湾、橡木镇与霜铁要塞，新增待聘炼金疗养女仆<b>菲莉丝</b>(58金)与海风膳房女仆<b>珊妮</b>(62金)。</div><div class="hb-li">• <b>🎣 五阶鱼饵亲民降价＋实效增强</b>：精良3银(+1.6%/+0.5%)｜稀有10银(+3.0%/+1.0%)｜珍稀28银(+4.5%/+1.6%)｜传说海渊龙涎圣饵由2金大降至<b>65银</b>(+6.0%/+2.2%，单竿5分)！</div></div><div class="hb-sec"><div class="hb-h">V5.7.0 圣都女仆/契约圣法 · 远程战术优势 · 80+好感挡刀 · 罗布尔百族生态</div><div class="hb-li">• <b>🏛️ 圣都女仆公馆 × 晨露自愿契约所 × 罗布尔≤Lv.9上限</b>：圣都中城新增【白石专属女仆公馆】（玛格丽特、特级政务女仆克莱尔，45–120金，终身唯一主人·禁退换转卖），外环新增【晨露自愿契约所】（公证女官安洁、自愿兔裔佩妮，8–35金，无铁笼无颈环，地位低于女仆）；非自愿虐待即触圣法严裁！罗布尔铁枷奴隶场硬锁货源上限 ≤Lv.9。</div><div class="hb-li">• <b>🏹 六职业远程优势 × 80+好感残血挡刀（战斗 V3.8.0）</b>：游侠远狙先手+25%（苍穹狙击+5%、免多人摸近惩罚、白昼罚减半、91+大失败仅转正面不遇袭）；队伍有前排近战时，敌方近战75%被前排牵制且后排获额外闪避（<b>游侠+18%/法咒祭+10%</b>）；<b>好感≥80的队友/仆从/奴隶/坐骑</b>同享伴侣级 <b>75%残血挡刀</b>（但誓约连携技仍为伴侣专属）。</div><div class="hb-li">• <b>🏘️ 罗布尔【灰石百族杂货市】× 妮可拉盲盒大砍 × 钓竿识别修复</b>：新增哥布林修械匠【叽咕】与矮人女掌柜【洛蒂】展现百族共存日常；妮可拉奇货袋专长爆率由30%大砍至 <b>1%（限定1次，7日CD）</b>；彻底修复五阶钓竿与别名鱼饵识别。</div></div><div class="hb-sec"><div class="hb-h">V5.6.0 纯离线矢量简易舆图 · 真龙龙巢 · 蛇族扩充 · 全库触发大修</div><div class="hb-li">• <b>🗺️ 纯离线羊皮纸矢量简易舆图（0 Token · 0 外链秒开）</b>：切至左侧第 1 页「🗺️ 交互舆图」，内置纯离线手绘风 SVG 羊皮纸山河海域与势力疆域底图（零外部图床请求不卡不报错），支持大陆/苍穹/海域/地渊四层切换、实时状态栏定位与通缉/资产/任务角标、最短路径与坐骑/真龙【托翼之礼】耗时演算及「🧭 一键启程」！</div><div class="hb-li">• <b>🐉 真龙专属【龙巢领地】与四态政务双仓</b>：纯血真龙（及觉醒真龙亚龙）可在极北与雪山开辟【🐉 龙巢领地】写入 /不动资产，点击卡片打开四态政务统筹宝窟魔晶、7 大龙巢设施（熔岩锻炉/极光温巢/龙巢孵育池等）、自定义巢律与【龙眠】修行红利！</div><div class="hb-li">• <b>🐍 盘蛇温泉谷 · 拉弥亚群像扩充</b>：新增绿翡毒药师<b>翠鳞</b>（独制耐寒暖血温泉膏）、墨玉缠卫<b>汐雅</b>、纯白治愈幼蛇<b>糯糯</b>，并全面补强赤璃与全库 151 位 NPC 的两级触发词与 21 处枢纽常驻名册引路！</div><div class="hb-li">• <b>🐉 龙族五阶龙鳞/利爪 × 双形态隔离 × 三大双血脉</b>：亚龙灰禁人类兵器/人甲/六职，直接进化五阶爪鳞（Lv.30+可挑战试炼觉醒真龙一次性补职补技）；真龙龙化自动切换龙鳞+龙爪+巨龙技能组；补齐辉金霜焰/雷炎熔穹/极夜冰雷双血脉与【🔥燃烧】【🧊冻僵】异常。</div><div class="hb-li">• <b>💻 PC / 手机三态自适应修复</b>：悬浮条支持「自动 ➔ 💻PC ➔ 📱手机」三态循环，PC 端状态栏与交互舆图自动无损宽屏放大。</div></div><div class="hb-sec"><div class="hb-h">八大奇观 · 界隙天坠湖 · 月钩岬 · 铁棘塔</div>' +
'<div class="hb-li">• <b>🌌 无源神迹【界隙天坠湖】</b>：大平原东南与沙海交界百米黑崖盆地，悬空天瀑滋养星液奇鱼，湖畔炼金/附魔享<b>+15%圣地加成</b>并伴生星辉钻与星液琉璃坠。</div>' +
'<div class="hb-li">• <b>铁棘塔重刑狱</b>：B1潮汐水牢｜1F放风坪(14:00黑市/周三05:30驳船)｜2F重犯区(女狱友<b>米蕾娅</b>)｜3F贵族单间｜顶层狱长厅；每晚<b>22:00换岗15分盲区</b>。</div>' +
'<div class="hb-li">• <b>垂钓圣地·月钩岬</b>：百竿栈桥、制竿秘饵坊与高价【珍鱼悬赏栏】(+50%~100%)，首席钓圣<b>露西娅</b>坐镇。</div></div>'
},
{
k: 'build', t: '⚔️ 战斗星盘',
html:
'<div class="hb-sec"><div class="hb-h">死斗先手潜行检定 × 双向替友挡刀 × 危急截击抢救（V3.22.0）</div>' +
'<div class="hb-li"><span class="hb-tag">防口胡偷袭</span>正文禁口胡偷袭秒杀或提前扣血，开战由面板<b>锁骰掷 D100 潜行检定</b>(重甲-25%/骑乘龙化-30%/敌高≥5级锁死0%反遇袭/≥91大失败反遇袭)；成功仅主角首击<b>+20%</b>且仅控主目标1人；<b>游侠远程狙击+25%</b>且豁免多人惩罚、91+大失败不反遭贴脸遇袭。</div>' +
'<div class="hb-li"><span class="hb-tag">双向挡刀</span>好感≥80 伙伴享 <b>75% 残血援护挡刀</b>；我方行动栏常驻<b>「🛡️ 替友挡刀」</b>（支持主角护队友、手操时队友 A 护 B，无盾减伤 40% / 持盾架盾 +5%MP，拦截单体与 70% AOE/军阵伤）；队友濒危时自动暂停弹出<b>「🚨 危急截击」</b>抢救卡（85% 承伤，每回合 1 次，顶栏可切换 <code>🚨截击/⚪免截</code>）。</div>' +
'<div class="hb-li"><span class="hb-tag">跨职与同乘</span>强拿他职兵器倍率压至<b>×0.65</b>、禁【武器】技与分支克制；战马/人马 2 人、亚龙/龙化真龙 20 人同乘独立结算防具与护盾，绝不误伤地面友方。</div></div>' +
'<div class="hb-sec"><div class="hb-h">13 资质 × 20 专长 × 副手四生态 × 五阶技能熟练度</div>' +
'<div class="hb-li"><span class="hb-tag">资质专长</span>限装 <b>1 枚先天资质</b>（6 正统 + 7 奇诡双刃剑）+ <b>4 枚后天专长</b>（凡骨 5 枚，分盾体武斗/暴击连击/奥术元素/幸运奇策/奇技双持五大流派，点击状态栏「专长 ➔ 📖 图鉴」可查全 13+20 项详情与获取途径）。</div>' +
'<div class="hb-li"><span class="hb-tag">副手与熟练</span>副手开放<b>盾牌 / 短刃 / 轻弩 / 法器</b>四大生态；所有主动技能均带五阶渐深进度条（<code>初学 ➔ 娴熟 ➔ 精通 ➔ 化境 ➔ ✦极意</code>），升阶增伤省蓝、满阶觉醒专属异变！</div>' +
'<div class="hb-li"><span class="hb-tag">3.0% 圣职</span>未认证常规纯血于<b>✦ 觉醒</b>星盘掷骰认证（<b>固定 3.0%</b> 冲天金光，每档锁 1 次防刷）；战马/亚龙须系独立【🪑 马鞍】方可骑乘（真龙禁套鞍）。</div></div>'
},
{
k: 'fish', t: '🎣 垂钓合徽',
html:
'<div class="hb-sec"><div class="hb-h">西幻垂钓 × 五阶竿饵 × 整数KG × 固定EXP</div>' +
'<div class="hb-li"><span class="hb-tag">双红线</span>鱼外奇物基础＜1%(封顶≤5%)｜贵重鱼(封顶≤10%)；整数KG计市值，EXP按品阶定额(+3/+12/+45/+180/+600)；支持挂机连钓、界隙湖与悬空天瀑云海专属鱼池，100耐力归零锁<b>24h CD</b>。</div>' +
'<div class="hb-li"><span class="hb-tag">15合徽</span>任意两门副职齐达二阶·匠师即亮流金联合徽章，联动工坊+8%/修缮+60%/爆弹+20%。</div></div>'
},
{
k: 'craft', t: '⚒️ 遗兵工坊',
html:
'<div class="hb-sec"><div class="hb-h">五大太古星辉遗兵 · 传闻与掉落链</div>' +
'<div class="hb-li">• <b>《黎明断誓》</b>：断矛诗人里昂 ➔ 沉没星辉神殿底层泰坦。｜<b>《蚀月银牙》</b>：11/15大拍卖/截杀残星/封魔井。</div>' +
'<div class="hb-li">• <b>《逐星之羽》</b>：银锚湾购图 ➔ 沉船坟场。｜<b>《星陨残卷》</b>：星陨环礁海底塔。｜<b>《裂穹残脊》</b>：冰脊龙眠秘窟。</div></div>' +
'<div class="hb-sec"><div class="hb-h">一站式交互中枢（点右上角 ⚒️ / ⛪）</div>' +
'<div class="hb-li">• 集成六大工艺（含可视化星辉附魔台）、自创蓝图、<b>🎣 垂钓台 V2</b>、<b>✦ 3.0% 职业星盘</b>、<b>⛪ 圣殿教务（CK3 六阶奉献 &amp; 金/圣辉/赤币三币换汇）</b>与<b>🏛️ 八类资产政务（内置亡灵/炼狱/构装/元素等十大种族领地军制生态）</b>，关闭即 0 常驻负担！</div></div>'
}
];
function closeHandbook() {
var nodes = doc.querySelectorAll('#eld-hb-modal');
for (var i = 0; i < nodes.length; i++) nodes[i].remove();
if (topWin.__eldHbEsc) {
try { doc.removeEventListener('keydown', topWin.__eldHbEsc); } catch (e) {}
topWin.__eldHbEsc = null;
}
}
function openHandbook(initTabK, focusNodeId) {
if (topWin.__eldCraft && typeof topWin.__eldCraft.closeModal === 'function') topWin.__eldCraft.closeModal();
if (doc.getElementById('eld-hb-modal')) {
closeHandbook();
if (!focusNodeId) return;
}
var m = doc.createElement('div');
m.id = 'eld-hb-modal';
m.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100%;z-index:2147483000;background:rgba(6,5,3,0.82);display:flex;align-items:center;justify-content:center;padding:52px 12px 24px;box-sizing:border-box;margin:0;';
var activeK = focusNodeId ? 'atlas' : (initTabK || 'atlas');
function getMapKeyForLyr(lk){ return lk==='world'?'world':(lk==='venizia'?'venizia':(lk==='inferno'?'inferno':'eldran')); }
var curSt = (typeof topWin.__eldGetStat === 'function') ? topWin.__eldGetStat() : {};
var curLocRaw = (curSt && curSt.所在地) || '';
var detAny = eldMapDetectLoc(curLocRaw, '');
var focusNd = focusNodeId ? MAP_NODES.find(function(x){return x.id===focusNodeId;}) : null;
var initLyr = focusNd ? focusNd.l : (detAny ? detAny.l : (/炽渊炼狱|赤狱|猩红悬宫|灰烬熔炉|暗砂渡口|绯伞菌都|黑曜星门回廊|古星陨焦土|熔岩暗海|无尽血契暗市/.test(curLocRaw)?'inferno':(/维涅齐亚|镜海/.test(curLocRaw)?'venizia':'main')));
var bgSt0 = getMapBgState(getMapKeyForLyr(initLyr));
var ms = {lyr:initLyr,selId:focusNd?focusNd.id:(detAny?detAny.id:(initLyr==='venizia'?'ven_grand_canal':'holy_cap')),subBldId:'',nightMode:'auto',festMode:'auto',showRealms:false,showRoutes:true,showSubs:false,showBlds:false,useRelay:false,lblMode:'smart',scale:1,tx:0,ty:0,imgOk:!!(bgSt0.status==='ok'&&bgSt0.okUrl),imgUrl:bgSt0.okUrl||'',imgStat:bgSt0.status||'idle',pickMode:false,pickClicks:0,pickTxt:''};
function ensureCurMapBg(forceRetry){
  var mk = getMapKeyForLyr(ms.lyr);
  var st0 = getMapBgState(mk);
  if(!forceRetry && st0.status==='ok' && st0.okUrl){ ms.imgOk=true; ms.imgUrl=st0.okUrl; ms.imgStat='ok'; return; }
  if(!forceRetry && st0.status==='offline'){ ms.imgOk=false; ms.imgUrl=''; ms.imgStat='offline'; return; }
  ms.imgOk=false; ms.imgUrl=''; ms.imgStat='loading';
  preloadMapByKey(mk, function(res){
    if(!m.isConnected || getMapKeyForLyr(ms.lyr)!==mk) return;
    ms.imgOk = !!(res && res.status==='ok' && res.okUrl);
    ms.imgUrl = (res && res.okUrl) || '';
    ms.imgStat = (res && res.status) || 'fail';
    if(activeK==='atlas') draw();
  }, !!forceRetry);
}
function getWantFlags(st){
var s=String((st&&st.状态)||'');
return{h:/被人族通缉|帝国通缉|教廷通缉/.test(s),d:/被龙族通缉|龙庭通缉/.test(s),m:/被魔族通缉|魔境通缉/.test(s)};
}
function getStationedAt(nd,st){
var out=[];if(!nd||!nd.kw||!st)return out;
var astHere=[];
(Array.isArray(st.不动资产)?st.不动资产:[]).forEach(function(asRaw){
var asS=String(asRaw||'');
if(nd.kw.test(asS)){var an=asS.split('{')[0].trim();if(an&&an!=='无')astHere.push(an);}
});
[['伴侣','🌹'],['队友','⚔️'],['仆从','🏛️'],['亲眷','🏠'],['奴隶','⛓️'],['坐骑','🐎']].forEach(function(rf){
(Array.isArray(st[rf[0]])?st[rf[0]]:[]).forEach(function(raw){
var sr=String(raw||''),nm=sr.split('{')[0].trim();if(!nm||nm==='无')return;
var aw=sr.match(/不在场\s*[（(]([^）)]+)[）)]/);
if(!aw)return;
var locW=aw[1].trim();
var hit=nd.kw.test(locW)||astHere.some(function(an){return locW.indexOf(an)!==-1||an.indexOf(locW)!==-1;});
if(hit)out.push(rf[1]+nm);
});
});
return out;
}
function getShopPinsAt(ndId){
try{
if(typeof topWin.__eldGetShopMapPins==='function'){
var allP=topWin.__eldGetShopMapPins()||[];
return allP.filter(function(p){return p&&p.nodeId===ndId;});
}
}catch(e){}
return [];
}
function getPinBadges(nd,st,want){
var b='';
if(want.h&&/holy_cap|frostiron|aurelia|whitestone|oak_town/.test(nd.id))b+='🚨';
if(want.d&&/red_court|dragon_city|snow_post/.test(nd.id))b+='🚨';
if(want.m&&/dark_palace|blood_castle|twilight_pass/.test(nd.id))b+='🚨';
var _aRaw=st&&st.不动资产,asts=[];
(Array.isArray(_aRaw)?_aRaw:(typeof _aRaw==='string'&&_aRaw&&_aRaw!=='无'?[_aRaw]:[])).forEach(function(it){var s=String(it||'').trim();if(!s||s==='无')return;var cur='',d=0;for(var ci=0;ci<s.length;ci++){var ch=s[ci];if(ch==='{')d++;else if(ch==='}'&&d>0)d--;if(d===0&&(ch===';'||ch==='；')){if(cur.trim())asts.push(cur.trim());cur='';continue;}cur+=ch;}if(cur.trim())asts.push(cur.trim());});
for(var i=0;i<asts.length;i++){
var as=String(asts[i]||'');
if(nd.kw&&nd.kw.test(as)){
b+=/门店[·•]|店长[：:]|货源[：:]|定价[：:]/.test(as)?'🏪':/泊位[：:]|港誉[：:]|港建[：:]/.test(as)?'🌊':/船体[：:]|船员[：:]/.test(as)?'⚓':/魔威[：:]|魔仆[：:]|巢规[：:]|魔窟[：:]/.test(as)?'👹':/龙威[：:]|巢律[：:]/.test(as)?'🐉':/血律[：:]|采血领民/.test(as)?'🦇':/商规[：:]|雇员[：:]/.test(as)?'⚖️':/自治法[：:]|自由自治领|化外领|自由王城/.test(as)?'🏕️':'🏰';
break;
}
}
if(b.indexOf('🏪')===-1&&getShopPinsAt(nd.id).length)b+='🏪';
if(getStationedAt(nd,st).length)b+='👥';
var qs=Array.isArray(st&&st.任务)?st.任务:[];
for(var j=0;j<qs.length;j++){if(nd.kw&&nd.kw.test(String(qs[j]||''))){b+='📜';break;}}
return b;
}
function buildMapHtml(){
curSt = (typeof topWin.__eldGetStat === 'function') ? topWin.__eldGetStat() : {};
var curMk = getMapKeyForLyr(ms.lyr);
var bgNow = getMapBgState(curMk);
if(bgNow.status==='ok'&&bgNow.okUrl){ms.imgOk=true;ms.imgUrl=bgNow.okUrl;ms.imgStat='ok';}
else {ms.imgOk=false;ms.imgUrl='';ms.imgStat=bgNow.status||'offline';}
var want = getWantFlags(curSt);
var lyrObj = MAP_LAYERS.find(function(x){return x.k===ms.lyr;}) || MAP_LAYERS[0];
var nodes = MAP_NODES.filter(function(x){return x.l===ms.lyr;});
var curNode = eldMapDetectForLayer((curSt&&curSt.所在地)||'', ms.lyr);
var selNode = nodes.find(function(x){return x.id===ms.selId;}) || curNode || nodes[0];
if(selNode)ms.selId = selNode.id;
var calcR = selNode ? eldMapCalcRoute(curSt, selNode, ms.lyr, ms.useRelay) : {curNode:curNode,routeRes:null,est:null};
if(calcR.curNode)curNode = calcR.curNode;
var routeRes = calcR.routeRes;
var routeIds = routeRes ? routeRes.path : [];
var svgParts = [];
if(!ms.imgOk && ms.lyr==='world'){
svgParts.push('<defs><radialGradient id="wSeaG" cx="50%" cy="50%" r="70%"><stop offset="0%" stop-color="#193b52"/><stop offset="100%" stop-color="#0a1a28"/></radialGradient><linearGradient id="wFogG" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="rgba(255,215,120,0)"/><stop offset="45%" stop-color="rgba(245,198,96,0.35)"/><stop offset="100%" stop-color="rgba(255,220,130,0.68)"/></linearGradient></defs>');
svgParts.push('<rect x="0" y="0" width="100" height="56.25" fill="url(#wSeaG)"/>');
svgParts.push('<g stroke="rgba(220,200,150,0.10)" stroke-width="0.16"><line x1="0" y1="14" x2="100" y2="14"/><line x1="0" y1="28" x2="100" y2="28"/><line x1="0" y1="42" x2="100" y2="42"/><line x1="25" y1="0" x2="25" y2="56.25"/><line x1="50" y1="0" x2="50" y2="56.25"/><line x1="75" y1="0" x2="75" y2="56.25"/></g>');
svgParts.push('<path d="M7,12 C15,7 31,7 39,12 C42,19 42,35 37,43 C30,47 16,46 10,39 C5,31 5,19 7,12 Z" fill="#c7b282" stroke="#6b522c" stroke-width="0.5"/>');
svgParts.push('<path d="M46,6 C51,18 47,36 52,51" fill="none" stroke="rgba(186,136,255,0.45)" stroke-width="4.2" stroke-linecap="round"/><path d="M46,6 C51,18 47,36 52,51" fill="none" stroke="rgba(235,210,255,0.55)" stroke-width="0.8" stroke-dasharray="1.6,1.2"/>');
svgParts.push('<circle cx="66.5" cy="28.7" r="7.5" fill="rgba(77,208,225,0.22)" stroke="#4dd0e1" stroke-width="0.4" stroke-dasharray="1.2,0.8"/><path d="M63,27 C65,24 69,25 70,28 C70,31 66,32 63,30 Z" fill="#efe6cf" stroke="#d9b56c" stroke-width="0.35"/><circle cx="61.5" cy="28.5" r="1.2" fill="#e6d8b5"/><circle cx="71.5" cy="28" r="1.0" fill="#ffe082"/>');
svgParts.push('<rect x="76" y="0" width="24" height="56.25" fill="url(#wFogG)"/><path d="M84,12 C89,18 87,36 93,46" fill="none" stroke="rgba(255,235,170,0.45)" stroke-width="1.2" stroke-dasharray="2,1.6"/>');
svgParts.push('<g transform="translate(6,49.5)" opacity="0.7"><circle r="3.2" fill="none" stroke="#d9b56c" stroke-width="0.25"/><path d="M0,-3 L0.7,0 L0,3 L-0.7,0 Z M-3,0 L0,0.7 L3,0 L0,-0.7 Z" fill="#e3c16f"/><text x="0" y="-3.6" text-anchor="middle" font-size="2.2" fill="#f3e7c6">N</text></g>');
} else if(!ms.imgOk && ms.lyr==='venizia'){
svgParts.push('<defs><radialGradient id="vLagG" cx="48%" cy="50%" r="65%"><stop offset="0%" stop-color="#195c72"/><stop offset="65%" stop-color="#113d54"/><stop offset="100%" stop-color="#0b2335"/></radialGradient><linearGradient id="vEastFog" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="rgba(255,220,130,0)"/><stop offset="100%" stop-color="rgba(255,216,120,0.52)"/></linearGradient></defs>');
svgParts.push('<rect x="0" y="0" width="100" height="56.25" fill="url(#vLagG)"/>');
svgParts.push('<rect x="86" y="0" width="14" height="56.25" fill="url(#vEastFog)"/>');
svgParts.push('<path d="M35,23 C42,19 57,19 63,24 C65,30 61,35 52,35 C44,36 36,34 34,29 Z" fill="#ece2ca" stroke="#c9a861" stroke-width="0.45"/>');
svgParts.push('<path d="M37,31 Q44,26 48,28 Q54,31 61,25" fill="none" stroke="#2286a6" stroke-width="1.7" stroke-linecap="round"/>');
svgParts.push('<path d="M12,26 C15,23 21,24 22,29 C21,33 15,34 12,31 Z" fill="#dfd2b4" stroke="#b99754" stroke-width="0.4"/>');
svgParts.push('<ellipse cx="34" cy="13.5" rx="5.5" ry="3.4" fill="#d9b48b" stroke="#e39a56" stroke-width="0.4"/>');
svgParts.push('<path d="M77,25 L88,26.5 L88,28.5 L77,30 Z" fill="#e9dfc6" stroke="#ffd54f" stroke-width="0.4"/><circle cx="84" cy="27.3" r="1.4" fill="#ffe082"/>');
svgParts.push('<ellipse cx="72" cy="43" rx="5.2" ry="3.2" fill="#2c2a3a" stroke="#9575cd" stroke-width="0.4"/>');
svgParts.push('<ellipse cx="26" cy="43.5" rx="6.0" ry="3.4" fill="rgba(77,208,225,0.28)" stroke="#4dd0e1" stroke-width="0.4" stroke-dasharray="1.1,0.7"/>');
svgParts.push('<circle cx="50" cy="38.5" r="3.4" fill="rgba(128,222,234,0.22)" stroke="#b2ebf2" stroke-width="0.4" stroke-dasharray="0.9,0.7"/>');
svgParts.push('<g transform="translate(6,49.5)" opacity="0.7"><circle r="3.2" fill="none" stroke="#d9b56c" stroke-width="0.25"/><path d="M0,-3 L0.7,0 L0,3 L-0.7,0 Z M-3,0 L0,0.7 L3,0 L0,-0.7 Z" fill="#e3c16f"/><text x="0" y="-3.6" text-anchor="middle" font-size="2.2" fill="#f3e7c6">N</text></g>');
} else if(!ms.imgOk){
svgParts.push('<defs><radialGradient id="eldSeaG" cx="50%" cy="50%" r="65%"><stop offset="0%" stop-color="#1e3847"/><stop offset="100%" stop-color="#10202b"/></radialGradient><linearGradient id="eldLandG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#d5c59b"/><stop offset="52%" stop-color="#c4af80"/><stop offset="100%" stop-color="#b49a68"/></linearGradient></defs>');
svgParts.push('<rect x="0" y="0" width="100" height="56.25" fill="url(#eldSeaG)"/>');
svgParts.push('<g stroke="rgba(220,200,150,0.09)" stroke-width="0.16"><line x1="0" y1="14" x2="100" y2="14"/><line x1="0" y1="28" x2="100" y2="28"/><line x1="0" y1="42" x2="100" y2="42"/><line x1="25" y1="0" x2="25" y2="56.25"/><line x1="50" y1="0" x2="50" y2="56.25"/><line x1="75" y1="0" x2="75" y2="56.25"/></g>');
svgParts.push('<path d="M11,13 C18,6 42,5 62,7 C75,8 82,11 81,18 C85,22 86,29 84,35 C83,42 82,47 78,46 C73,45 64,45 55,44 C47,45 38,44 31,46 C22,48 14,44 12,37 C9,31 7,22 11,13 Z" fill="url(#eldLandG)" stroke="#5c4627" stroke-width="0.5"/>');
svgParts.push('<path d="M12,13 C22,7 54,6 79,10 C80,13 77,15 62,15 C45,16 26,15 12,13 Z" fill="rgba(235,244,252,0.52)" stroke="none"/>');
svgParts.push('<path d="M9,22 C13,15 26,16 33,22 C35,26 28,30 16,29 C11,28 8,25 9,22 Z" fill="rgba(96,52,130,0.30)" stroke="none"/>');
svgParts.push('<path d="M11,31 C16,29 31,29 34,35 C33,40 24,42 15,39 C11,37 10,34 11,31 Z" fill="rgba(56,138,72,0.32)" stroke="none"/>');
svgParts.push('<path d="M58,36 C65,35 75,36 77,43 C74,46 65,46 58,42 Z" fill="rgba(214,142,60,0.34)" stroke="none"/>');
svgParts.push('<ellipse cx="70.9" cy="23.6" rx="2.6" ry="1.5" fill="#2c6684" stroke="#6aa6c2" stroke-width="0.25"/>');
svgParts.push('<circle cx="61.2" cy="36.2" r="1.45" fill="#3a3378" stroke="#7dd4ff" stroke-width="0.28"/>');
svgParts.push('<path d="M35,14 L38,12 L41,14 L45,11.5 L49,14 L54,12 L58,14.5 M31,18 L34,20.5 L33,24.5 L31,28" fill="none" stroke="rgba(90,68,42,0.55)" stroke-width="0.45" stroke-linecap="round"/>');
svgParts.push('<path d="M62,15 Q67,19 70.9,23.6 Q74,27 80,29" fill="none" stroke="rgba(68,148,188,0.65)" stroke-width="0.4"/>');
svgParts.push('<ellipse cx="89.8" cy="22.0" rx="2.3" ry="1.5" fill="#8f4a37" stroke="#e3c16f" stroke-width="0.3"/><ellipse cx="90.6" cy="28.9" rx="2.1" ry="1.3" fill="#5e686e" stroke="#9ec5d6" stroke-width="0.25"/><circle cx="89.8" cy="36.3" r="2.2" fill="none" stroke="#66c2eb" stroke-width="0.55"/>');
svgParts.push('<g transform="translate(5.5,49.5)" opacity="0.65"><circle r="3.2" fill="none" stroke="#d9b56c" stroke-width="0.25"/><path d="M0,-3 L0.7,0 L0,3 L-0.7,0 Z M-3,0 L0,0.7 L3,0 L0,-0.7 Z" fill="#e3c16f"/><text x="0" y="-3.6" text-anchor="middle" font-size="2.2" fill="#f3e7c6">N</text></g>');
}
if(ms.lyr==='sky')svgParts.push('<rect x="0" y="0" width="100" height="56.25" fill="rgba(16,28,48,0.38)"/>');
else if(ms.lyr==='sea')svgParts.push('<rect x="0" y="0" width="100" height="56.25" fill="rgba(8,26,42,0.30)"/>');
else if(ms.lyr==='under')svgParts.push('<rect x="0" y="0" width="100" height="56.25" fill="rgba(16,10,24,0.58)"/>');
else if(ms.lyr==='dungeon')svgParts.push('<rect x="0" y="0" width="100" height="56.25" fill="rgba(24,12,8,0.44)"/>');
if(ms.showRealms && ms.lyr==='main'){
MAP_REALMS.forEach(function(rm){
var pts = rm.pts.split(' ').map(function(p){var ab=p.split(',');return ab[0]+','+(parseFloat(ab[1])*0.5625).toFixed(2);}).join(' ');
svgParts.push('<polygon points="'+pts+'" fill="'+rm.col+'" stroke="'+rm.bd+'" stroke-width="0.35" stroke-dasharray="1.2,0.8"/>');
});
}
if(ms.showRoutes){
MAP_EDGES.forEach(function(e){
var a=nodes.find(function(x){return x.id===e[0];}),b=nodes.find(function(x){return x.id===e[1];});
if(!a||!b)return;
var col=e[3]==='sea'?'rgba(110,205,255,0.52)':e[3]==='sky'?'rgba(255,230,140,0.52)':e[3]==='under'?'rgba(195,140,255,0.52)':e[3]==='dungeon'?'rgba(255,138,80,0.52)':'rgba(245,220,150,0.42)';
svgParts.push('<line x1="'+a.x+'" y1="'+(a.y*0.5625).toFixed(2)+'" x2="'+b.x+'" y2="'+(b.y*0.5625).toFixed(2)+'" stroke="'+col+'" stroke-width="0.28" stroke-dasharray="0.9,0.8"/>');
});
}
if(routeIds.length>=2){
var rPts=routeIds.map(function(id){var nd=nodes.find(function(x){return x.id===id;});return nd?(nd.x+','+(nd.y*0.5625).toFixed(2)):'';}).filter(Boolean).join(' ');
if(rPts)svgParts.push('<polyline points="'+rPts+'" fill="none" stroke="#ffd54f" stroke-width="0.85" stroke-linecap="round" stroke-linejoin="round"/>');
}
var invS = (1 / Math.max(1, ms.scale)).toFixed(3);
var stageCls = 'eld-map-stage lbl-' + ms.lblMode + (ms.scale >= 1.55 ? ' zoomed' : '');
var pinsH = nodes.map(function(nd){
var meta = MAP_UI_META[nd.id] || {};
var shortN = meta.sn || nd.n.split('·')[0];
var isSub = !!nd.sub;
var isMaj = (!!meta.m || nodes.length <= 10) || (isSub && ms.showSubs);
var lpCls = meta.lp ? (' lp-' + meta.lp) : '';
var isCur=(curNode&&curNode.id===nd.id),isSel=(selNode&&selNode.id===nd.id),onRt=(routeIds.indexOf(nd.id)!==-1);
var col=MAP_FACT_COL[nd.f]||'#e3c16f',bgs=getPinBadges(nd,curSt,want);
var _bldCnt=(MAP_SUB_BLDS[nd.id]&&MAP_SUB_BLDS[nd.id].length)?MAP_SUB_BLDS[nd.id].length:0;
var _bldPill=(ms.showBlds&&_bldCnt)?('<button type="button" class="eld-mpin-bld" data-mbld-open="'+nd.id+'" title="点击直接打开【'+esc(nd.n)+'】全部 '+_bldCnt+' 处建筑与庄园大图画廊">🏛️'+_bldCnt+'</button>'):'';
return '<div class="eld-mpin'+(isMaj?' major':'')+(onRt?' on-route':'')+(isCur?' cur':'')+(isSel?' sel':'')+lpCls+'" data-mpin="'+nd.id+'" style="left:'+nd.x+'%;top:'+nd.y+'%;" title="'+esc(nd.n)+'">'
+(bgs?'<div class="eld-mpin-bgs">'+bgs+'</div>':'')
+_bldPill
+'<div class="eld-mpin-dot" style="background:'+col+';'+(isSub?'width:5.5px;height:5.5px;opacity:.88;':'')+'"></div>'
+'<div class="eld-mpin-lbl">'+(isCur?'📍':'')+esc(shortN)+'</div>'
+'</div>';
}).join('');
var routeBoxH = '';
if(selNode){
if(curNode && selNode.id === curNode.id){
var _wDrill=(ms.lyr==='world'?(selNode.id==='w_venizia'?'<button type="button" class="eld-map-go" data-mlyr="venizia" style="margin-top:5px;border-color:#4dd0e1;color:#d6fbff;">🪞 钻入【镜海白城 · 维涅齐亚运河舆图】</button>':'<button type="button" class="eld-map-go" data-mlyr="main" style="margin-top:5px;">🏰 钻入【艾尔德兰大陆 · 五层全境舆图】</button>'):'');
routeBoxH = '<div class="eld-map-rbox" style="color:#9be0a8;">📍 你当前正位于 <b>'+esc(selNode.n)+'</b> 区域（状态栏所在：'+esc((curSt&&curSt.所在地)||selNode.n)+'）。点击地图圆点或上方下拉选单即可演算路线；双指/＋号放大可展开全部次级地名！'+_wDrill+'</div>';
}else if(calcR && calcR.blocked){
var _wDrillB=(ms.lyr==='world'&&selNode.id==='w_eldran'?'<button type="button" class="eld-map-go" data-mlyr="main" style="margin-top:5px;">🏰 仅查看【艾尔德兰大陆 · 五层舆图】</button>':(ms.lyr==='world'&&selNode.id==='w_venizia'?'<button type="button" class="eld-map-go" data-mlyr="venizia" style="margin-top:5px;border-color:#4dd0e1;color:#d6fbff;">🪞 仅查看【镜海白城 · 维涅齐亚舆图】</button>':''));
var _fBtnsH=(Array.isArray(calcR.focusBtns)&&calcR.focusBtns.length)?('<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">'+calcR.focusBtns.map(function(fb){return '<button type="button" class="eld-map-go" data-map-focus="'+esc(fb.id)+'" style="flex:1;min-width:130px;margin-top:0;padding:5px 8px;font-size:10.5px;background:linear-gradient(90deg,#2a1f14,#422f18);border-color:#cfa24c;color:#ffecc0;">'+esc(fb.lbl)+'</button>';}).join('')+'</div>'):'';
routeBoxH = '<div class="eld-map-rbox eld-map-block" style="background:rgba(42,12,14,0.88);border-color:#b83b3b;color:#f7d4d4;">'
+'<div style="font-weight:bold;color:#ff9494;font-size:11px;margin-bottom:3px;">'+esc(calcR.blockTitle||'🚫 当前无法直接一键启程')+'</div>'
+'<div style="font-size:10px;line-height:1.55;color:#f0cfcf;">'+esc(calcR.blockReason||'')+'</div>'
+_fBtnsH+_wDrillB+'</div>';
}else if(calcR && calcR.est){
var wpNames = routeIds.map(function(id){var x=MAP_NODES.find(function(n){return n.id===id;});return x?((MAP_UI_META[x.id]&&MAP_UI_META[x.id].sn)||x.n):id;});
var est = calcR.est;
var is24h=(/真龙|舰船|商船|星隙客船|星帆/.test(est.mode));
var fmtH = est.hours >= (is24h?24:10) ? ('约 '+(Math.round(est.hours/(is24h?2.4:1.0))/10)+' 天（'+(is24h?'日夜兼程':'每日行军10h')+' · 总计 '+est.hours+'h）') : ('约 '+est.hours+' 小时');
routeBoxH = '<div class="eld-map-rbox">'
+'<div>🧭 <b>路线演算：</b>'+(curNode?esc(curNode.n):esc((curSt&&curSt.所在地)||'当前位置'))+' ➔ <b style="color:#ffe082;">'+esc(selNode.n)+'</b></div>'
+(wpNames.length>2?'<div style="color:#bfb086;font-size:9.5px;">途经节点：'+esc(wpNames.join(' → '))+'</div>':'')
+'<div>🐎 <b>当前载具与加成：</b>'+esc(est.mode)+(est.tags.length?'（'+esc(est.tags.join(' · '))+'）':'')+'｜天气：'+esc(est.wth)+'</div>'
+'<div>⏳ <b>预计真实耗时：</b><b style="color:#9be0a8;">'+fmtH+'</b></div>'
+(ms.lyr==='world'&&selNode.id==='w_eldran'?'<button type="button" class="eld-map-go" data-mlyr="main">🏰 钻入【艾尔德兰大陆 · 五层全境舆图】</button>':(ms.lyr==='world'&&selNode.id==='w_venizia'?'<button type="button" class="eld-map-go" data-mlyr="venizia" style="border-color:#4dd0e1;color:#d6fbff;">🪞 钻入【镜海白城 · 维涅齐亚运河舆图】</button>':(ms.lyr==='world'&&selNode.id==='w_eastfog'?'<div style="color:#ffe082;font-size:10px;margin-top:4px;">🌅 此海域暂被金色海雾封锁，为未来全新大陆预留的留白疆域。</div>':'<button type="button" class="eld-map-go" data-map-go="1">🧭 一键启程前往【'+esc(selNode.n)+'】（填入输入框）</button>')))
+'</div>';
}
}
var subBlds = (selNode && MAP_SUB_BLDS[selNode.id]) ? MAP_SUB_BLDS[selNode.id] : [];
var activeBld = subBlds.length ? (subBlds.find(function(b){return b.id===ms.subBldId;}) || null) : null;
if (!activeBld && ms.subBldId) ms.subBldId = '';
var dispImgId = activeBld ? activeBld.id : (selNode ? selNode.id : '');
var dispTitle = activeBld ? (selNode.n + ' · ' + activeBld.n) : (selNode ? selNode.n : '');
var dispHub = activeBld ? activeBld.sub : (selNode ? selNode.hub : '');
var mapCid = dispImgId ? (MAP_LOC_ALIAS[dispImgId] || dispImgId) : '';
var actFestM = (mapCid && typeof topWin.__eldMatchActiveFest === 'function') ? topWin.__eldMatchActiveFest((curSt && curSt.时间) || '', mapCid) : null;
var showFest = !!(actFestM && ms.festMode !== 'off');
var hasNtImg = !!(dispImgId && hasLocNightImg(dispImgId));
var autoNt = isMapNightTime((curSt && curSt.时间) || '');
var showNt = !showFest && hasNtImg && (ms.nightMode === 'night' || (ms.nightMode === 'auto' && autoNt));
var baseLocUrls = dispImgId ? getLocImgUrls(dispImgId, hasNtImg && (ms.nightMode === 'night' || (ms.nightMode === 'auto' && autoNt))) : [];
var locUrls = (showFest && typeof topWin.__eldGetFestUrls === 'function') ? topWin.__eldGetFestUrls(actFestM.id, baseLocUrls) : baseLocUrls;
var locBannerH = '';
if (selNode && locUrls.length) {
var lFb = esc(locUrls.slice(1).join('|'));
var lFac = showFest ? (actFestM.fac || mapFacCode(selNode.f)) : mapFacCode(selNode.f);
var lSub = showFest ? (actFestM.ic + ' ' + actFestM.dateLbl + ' ｜ ' + actFestM.sub) : ((showNt ? '🌙 夜色 ｜ ' : '') + (activeBld ? ('🏛️ ' + activeBld.sub) : ('📍 ' + selNode.f + ' · ' + selNode.lv + (selNode.hub ? (' · ' + selNode.hub) : ''))));
var todBtnH = actFestM
? ('<button type="button" class="eld-map-tod'+(showFest?'':' is-nt')+'" data-map-festtog="'+(showFest?'off':'on')+'" title="点击切换节庆盛典实景与常规昼夜">'+(showFest?(actFestM.ic+' 庆典 ⇄ 常态'):('📍 常态 ⇄ '+actFestM.ic+'庆典'))+'</button>')
: (hasNtImg ? ('<button type="button" class="eld-map-tod'+(showNt?' is-nt':'')+'" data-map-tod="'+(showNt?'day':'night')+'" title="点击切换昼/夜实景预览（默认随游戏时间 19:00–05:59 自动切换）">'+(showNt?'🌙 夜景 ⇄ ☀️':'☀️ 昼景 ⇄ 🌙')+'</button>') : '');
var bTitleStr = showFest ? (actFestM.ic + ' ' + actFestM.n + ' · ' + dispTitle) : dispTitle;
var bHubStr = showFest ? actFestM.sub : dispHub;
locBannerH = '<div class="eld-map-banner" data-map-zoom-img="1" data-loc-name="'+esc(bTitleStr+(showNt?'（夜色）':''))+'" data-loc-fac="'+lFac+'" data-loc-sub="'+esc(lSub)+'" data-loc-url="'+esc(locUrls[0])+'" data-loc-fb="'+lFb+'">'
+'<img src="'+esc(locUrls[0])+'" data-fb="'+lFb+'" alt="'+esc(bTitleStr)+'" referrerpolicy="no-referrer" loading="eager" onload="window.__eldPinCdn&&window.__eldPinCdn(this)" onerror="var fb=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);var bn=this.parentNode;if(fb.length){var nx=fb.shift();this.setAttribute(\'data-fb\',fb.join(\'|\'));this.src=nx;if(bn){bn.setAttribute(\'data-loc-url\',nx);bn.setAttribute(\'data-loc-fb\',fb.join(\'|\'));}}else if(bn){var cd=bn.parentNode;bn.remove();if(cd){var ct=cd.querySelector(\'.eld-map-ctop\');if(ct)ct.style.display=\'flex\';}}">'
+todBtnH
+'<span class="eld-map-bzoom">🔍 赏大图</span>'
+'<div class="eld-map-bgrad"><div class="eld-map-btitle"><strong>'+esc(bTitleStr)+'</strong>'+(showFest?'<span class="hb-tag" style="border-color:#ffe082;color:#fff5cc;background:rgba(66,42,10,.9);">🎉 岁时庆典</span>':(showNt?'<span class="hb-tag" style="border-color:#7ea8e6;color:#d6e8ff;background:rgba(18,30,54,.88);">🌙 夜色</span>':''))+'<span class="hb-tag">'+esc(activeBld?'城内建筑':selNode.f)+'</span><span class="hb-tag">'+esc(selNode.lv)+'</span></div><div class="eld-map-bhub">'+esc(bHubStr)+'</div></div>'
+'</div>';
}
var _bldCities = [['holy_cap','圣都(11)'],['robul','罗布尔(5)'],['mirror_lake','银溪渡(3)'],['dark_palace','夜宴王都(2)'],['blood_castle','绯月古堡(2)'],['silveranchor','银锚湾(2)'],['oak_town','橡木镇(1)'],['bell_city','晨钟城(1)'],['frostiron','霜铁要塞(1)'],['tidewind','潮风港(1)'],['snow_post','雪线哨站(1)'],['dragon_city','龙脊王城(1)'],['world_tree','世界神树(1)'],['red_court','赤焰王庭(1)']];
var subBldBarH = (subBlds.length || ms.showBlds) ? (subBlds.length ? (
'<div class="eld-map-blds">'
+'<span class="eld-map-blbl">🏛️ 建筑与私产('+subBlds.length+'处)：</span>'
+'<button type="button" class="eld-map-bbtn'+(!activeBld?' act':'')+'" data-mbld="">🌄 全景</button>'
+subBlds.map(function(b){return '<button type="button" class="eld-map-bbtn'+(activeBld&&activeBld.id===b.id?' act':'')+'" data-mbld="'+b.id+'" title="'+esc(b.sub)+'">'+b.ic+' '+esc(b.n)+'</button>';}).join('')
+'<button type="button" class="eld-map-bbtn" data-mbld-open="'+selNode.id+'" style="border-color:#e6c065;color:#ffe699;background:#2b200e;">🖼️ 画廊大图</button>'
+'</div>'
) : (
'<div class="eld-map-blds">'
+'<span class="eld-map-blbl">🏛️ 本处无下属建筑 · 直达14处33建筑与庄园：</span>'
+_bldCities.map(function(c){return '<button type="button" class="eld-map-bbtn" data-mbld-city="'+c[0]+'">🏛️ '+c[1]+'</button>';}).join('')
+'</div>'
)) : '';
if (selNode && curNode && selNode.id === curNode.id && activeBld) {
routeBoxH = '<div class="eld-map-rbox" style="color:#9be0a8;">📍 你当前正位于 <b>'+esc(selNode.n)+'</b> 区域 · 已选城内建筑 <b style="color:#ffe082;">'+esc(activeBld.n)+'</b><button type="button" class="eld-map-go" data-map-go="1" style="margin-top:5px;">🚪 步入【'+esc(selNode.n)+' · '+esc(activeBld.n)+'】（填入输入框）</button></div>';
} else if (selNode && activeBld && routeBoxH.indexOf('data-map-go="1"') !== -1) {
routeBoxH = routeBoxH.replace(/🧭 一键启程前往【[^】]+】/, '🧭 一键启程前往【'+esc(selNode.n)+' · '+esc(activeBld.n)+'】');
}
var cardH = selNode ? (
'<div class="eld-map-card">'
+locBannerH
+subBldBarH
+'<div class="eld-map-ctop"'+(locBannerH?' style="display:none;"':'')+'><div><strong style="color:#fff2c2;font-size:12px;">'+esc(selNode.n)+'</strong> <span class="hb-tag">'+esc(selNode.f)+'</span><span class="hb-tag">'+esc(selNode.lv)+'</span></div><span style="font-size:9.5px;color:#d9b56c;">'+esc(selNode.hub)+'</span></div>'
+'<div style="color:#cfc096;margin-bottom:3px;">'+esc(selNode.note)+'</div>'
+'<div style="font-size:10px;color:#a89670;">👥 <b>常驻具名人物：</b><span style="color:#e3d6ae;">'+esc(selNode.npcs)+'</span></div>'
+'<div style="font-size:10px;color:#a89670;">🎁 <b>地域特产：</b><span style="color:#e3c16f;">'+esc(selNode.goods)+'</span></div>'
+(function(){var _sa=getStationedAt(selNode,curSt);return _sa.length?('<div style="font-size:10px;color:#9be0a8;margin-top:2px;">🚩 <b>驻守本处：</b>'+esc(_sa.join('、'))+'</div>'):'';})()
+(function(){var _sps=getShopPinsAt(selNode.id);if(!_sps.length)return '';return '<div style="margin-top:4px;padding:5px 7px;background:#1a1409;border:1px solid #c9a24a;border-radius:4px;font-size:10px;color:#ffe699;"><div style="font-weight:bold;margin-bottom:3px;">🏪 本城名下独立门店（'+_sps.length+'家）</div>'+_sps.map(function(sp){return '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-top:2px;"><span>'+sp.typeIc+' <b>'+esc(sp.name)+'</b> <span style="color:#bfb086;font-size:9px;">('+sp.lv+'阶 · ★'+sp.rep+' · 存货'+sp.stockPct+'%)</span></span><button type="button" class="eld-map-bbtn" data-map-open-shop="'+esc(sp.name)+'" style="border-color:#e6c065;color:#fff0c2;background:#2b200e;flex-shrink:0;">🏪 打开门店</button></div>';}).join('')+'</div>';})()
+routeBoxH
+'</div>'
) : '';
var lblCycleTxt = ms.lblMode==='smart'?'🏷️ 智能地名':(ms.lblMode==='all'?'🏷️ 全部地名':'🏷️ 极简地名');
var jumpOpts = nodes.map(function(nd){return '<option value="'+nd.id+'"'+(selNode&&selNode.id===nd.id?' selected':'')+'>['+nd.f+'] '+esc(nd.n)+'</option>';}).join('');
var bgStyle = ms.imgOk && ms.imgUrl ? ('background-image:url(' + esc(ms.imgUrl) + ');') : '';
var statChip = ms.imgOk ? '' : (ms.imgStat==='offline' ? '<div class="eld-map-stat" style="opacity:.82;">🗺️ 矢量海图模式（高清底图就绪后自动接入）</div>' : (ms.imgStat==='fail' ? '<div class="eld-map-stat" data-map-retry="1">📡 离线草图 · 点此重试高清底图</div>' : '<div class="eld-map-stat" data-map-retry="1">⏳ 载入高清底图中...</div>'));
var _isEldLyr = (ms.lyr!=='world' && ms.lyr!=='venizia' && ms.lyr!=='inferno');
var _eldSubLyrs = MAP_LAYERS.filter(function(ly){return ly.k!=='world' && ly.k!=='venizia' && ly.k!=='inferno';});
var _contBarH = '<div class="eld-map-lyrs" style="width:100%;padding-bottom:3px;border-bottom:1px dashed rgba(217,181,108,0.22);margin-bottom:2px;">'
  +'<button type="button" class="eld-map-lbtn'+(ms.lyr==='world'?' act':'')+'" data-mlyr="world" style="border-color:#e6c065;">🌐 世界海图</button>'
  +'<button type="button" class="eld-map-lbtn'+(_isEldLyr?' act':'')+'" data-mlyr="main">🏰 艾尔德兰(104)</button>'
  +'<button type="button" class="eld-map-lbtn'+(ms.lyr==='venizia'?' act':'')+'" data-mlyr="venizia" style="border-color:#4dd0e1;color:'+(ms.lyr==='venizia'?'#fff':'#9eeef8')+';">🪞 维涅齐亚(12)</button>'
  +'<button type="button" class="eld-map-lbtn'+(ms.lyr==='inferno'?' act':'')+'" data-mlyr="inferno" style="border-color:#d9483b;color:'+(ms.lyr==='inferno'?'#fff':'#ff9e94')+';background:'+(ms.lyr==='inferno'?'#5c1519':'#210c0e')+';">🔥 炽渊炼狱(10)</button>'
  +'</div>';
var _subLyrH = _isEldLyr ? ('<div class="eld-map-lyrs">'+_eldSubLyrs.map(function(ly){return '<button type="button" class="eld-map-lbtn'+(ms.lyr===ly.k?' act':'')+'" data-mlyr="'+ly.k+'">'+ly.t+'</button>';}).join('')+'</div>') : ('<div style="font-size:9.5px;color:#b8d8e6;padding:1px 2px;">'+esc(lyrObj.sub)+'</div>');
return '<div class="eld-map-bar">'
+_contBarH
+_subLyrH
+'<div class="eld-map-togs">'
+'<label><input type="checkbox" data-mtog="realms"'+(ms.showRealms?' checked':'')+'> 疆域</label>'
+'<label><input type="checkbox" data-mtog="routes"'+(ms.showRoutes?' checked':'')+'> 商路</label>'
+((ms.lyr==='main'||ms.lyr==='sea'||ms.lyr==='venizia'||ms.lyr==='inferno')?'<label title="勾选在地图节点显示可点金边【🏛️N】建筑与私产图标（点击直接打开大图画廊）"><input type="checkbox" data-mtog="blds"'+(ms.showBlds?' checked':'')+'> 建筑</label>':'')
+(ms.lyr==='main'?'<label title="显示帝国11座卫星村镇"><input type="checkbox" data-mtog="subs"'+(ms.showSubs?' checked':'')+'> 村镇</label><label title="估算官道付费快马换乘耗时"><input type="checkbox" data-mtog="relay"'+(ms.useRelay?' checked':'')+'> 驿马</label>':'')
+'<button type="button" class="eld-map-lbtn act" data-mlbl-cycle="1" title="切换地名密度：智能分级（放大自动展开）➔ 全部 ➔ 极简" style="padding:1px 6px;font-size:9.5px;">'+lblCycleTxt+'</button>'
+'<button type="button" class="eld-map-lbtn" data-map-festgal="1" title="鉴赏全部 8 张岁时节庆盛典横幅，并可一键定位举办城邦" style="padding:1px 6px;font-size:9.5px;border-color:#e6c065;color:#ffe699;background:#2b200e;">🎉 8大庆典</button>'
+'</div></div>'
+'<div class="eld-map-subbar"><select class="eld-map-jump" id="eld-map-jump" title="快速定位并选中本层地标">'+jumpOpts+'</select><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:40%;">📍 '+esc((curSt&&curSt.所在地)||'未定位')+'</span></div>'
+'<div class="eld-map-vp" id="eld-map-vp">'
+statChip
+'<div class="'+stageCls+'" id="eld-map-stage" style="--inv-s:'+invS+';transform:translate('+ms.tx+'px,'+ms.ty+'px) scale('+ms.scale+');'+bgStyle+'">'
+(ms.imgOk&&ms.imgUrl?('<img class="eld-map-img" id="eld-map-img" alt="" referrerpolicy="no-referrer" src="'+ms.imgUrl+'"/>'):'')
+'<svg class="eld-map-svg" viewBox="0 0 100 56.25" preserveAspectRatio="none">'+svgParts.join('')+'</svg>'
+'<div class="eld-map-pins">'+pinsH+'</div>'
+'</div>'
+'<div class="eld-map-zctl">'
+'<button type="button" class="eld-map-zbtn" data-mzoom="in" title="放大（≥1.55×自动展开全部次级地名）">＋</button>'
+'<button type="button" class="eld-map-zbtn" data-mzoom="out" title="缩小">－</button>'
+'<button type="button" class="eld-map-zbtn" data-mzoom="rst" title="重置视角">🎯</button>'
+'</div>'
+'</div>'
+(ms.pickMode?'<div class="eld-map-pick">📐 <b>创作者取点模式已开启</b>（点地图任意位置读取精确百分比坐标，再连点5次标题退出）：<br><span id="eld-map-pick-val">'+esc(ms.pickTxt||'点击地图画布读取 x%, y% ...')+'</span></div>':'')
+cardH;
}
function bindMapViewport(){
var vp=m.querySelector('#eld-map-vp'),stg=m.querySelector('#eld-map-stage');
if(!vp||!stg)return;
function applyStage(){
var r=vp.getBoundingClientRect(),w=r.width||360,h=r.height||202;
var minX=w-w*ms.scale,minY=h-h*ms.scale;
ms.tx=Math.min(0,Math.max(minX,ms.tx));
ms.ty=Math.min(0,Math.max(minY,ms.ty));
stg.style.setProperty('--inv-s',(1/Math.max(1,ms.scale)).toFixed(3));
stg.style.transform='translate('+ms.tx+'px,'+ms.ty+'px) scale('+ms.scale+')';
stg.classList.toggle('zoomed',ms.scale>=1.55);
}
var pDrag=false,pMoved=false,sx=0,sy=0,ox=0,oy=0,pinchD=0,pinchS=1;
function pStart(cx,cy){pDrag=true;pMoved=false;sx=cx;sy=cy;ox=ms.tx;oy=ms.ty;}
function pMove(cx,cy){
if(!pDrag)return;
var dx=cx-sx,dy=cy-sy;
if(!pMoved&&(Math.abs(dx)>6||Math.abs(dy)>6))pMoved=true;
if(pMoved){ms.tx=ox+dx;ms.ty=oy+dy;applyStage();}
}
function pEnd(cx,cy,tgt){
if(!pDrag)return;pDrag=false;
if(!pMoved&&ms.pickMode&&tgt&&!tgt.closest('.eld-map-zctl')&&!tgt.closest('.eld-map-stat')){
var r=vp.getBoundingClientRect();
var px=((cx-r.left-ms.tx)/(r.width*ms.scale)*100).toFixed(1);
var py=((cy-r.top-ms.ty)/(r.height*ms.scale)*100).toFixed(1);
ms.pickTxt='{ id:"new_spot", n:"新地标", x:'+px+', y:'+py+', l:"'+ms.lyr+'" }';
var pv=m.querySelector('#eld-map-pick-val');if(pv)pv.textContent=ms.pickTxt;
}
}
vp.addEventListener('mousedown',function(e){if(e.button===0&&!e.target.closest('.eld-map-zctl')&&!e.target.closest('.eld-map-stat'))pStart(e.clientX,e.clientY);});
vp.addEventListener('mousemove',function(e){pMove(e.clientX,e.clientY);});
vp.addEventListener('mouseup',function(e){pEnd(e.clientX,e.clientY,e.target);});
vp.addEventListener('mouseleave',function(){pDrag=false;});
vp.addEventListener('touchstart',function(e){
if(e.touches&&e.touches.length===2){
pDrag=false;pMoved=true;
pinchD=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)||1;
pinchS=ms.scale;
}else if(e.touches&&e.touches.length===1&&!e.target.closest('.eld-map-zctl')&&!e.target.closest('.eld-map-stat')){
pStart(e.touches[0].clientX,e.touches[0].clientY);
}
},{passive:true});
vp.addEventListener('touchmove',function(e){
if(e.touches&&e.touches.length===2&&pinchD>0){
if(e.cancelable)e.preventDefault();
var nd=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)||pinchD;
ms.scale=Math.max(1,Math.min(3.5,+(pinchS*(nd/pinchD)).toFixed(2)));
if(ms.scale<=1.02){ms.scale=1;ms.tx=0;ms.ty=0;}
applyStage();
}else if(pDrag&&e.touches&&e.touches.length===1){
pMove(e.touches[0].clientX,e.touches[0].clientY);
if(e.cancelable)e.preventDefault();
}
},{passive:false});
vp.addEventListener('touchend',function(e){
if(!e.touches||e.touches.length<2)pinchD=0;
if(e.changedTouches&&e.changedTouches.length&&(!e.touches||e.touches.length===0))pEnd(e.changedTouches[0].clientX,e.changedTouches[0].clientY,e.target);
});
vp.addEventListener('wheel',function(e){
e.preventDefault();
var factor=e.deltaY<0?1.2:0.84;
ms.scale=Math.max(1,Math.min(3.5,+(ms.scale*factor).toFixed(2)));
if(ms.scale<=1.02){ms.scale=1;ms.tx=0;ms.ty=0;}
applyStage();
},{passive:false});
}
function draw() {
var prevBd = m.querySelector('.hb-body'), prevScr = prevBd ? prevBd.scrollTop : 0;
var cur = HB_TABS.find(function (x) { return x.k === activeK; }) || HB_TABS[0];
var isAtlas = (activeK === 'atlas');
m.innerHTML =
'<div class="hb-card'+(isAtlas?' map-mode':'')+'">' +
'<div class="hb-head"><span class="hb-title" data-map-ttl="1">'+(isAtlas?'🌐 全位面舆图 · 艾尔德兰 × 维涅齐亚 × 🔥炽渊炼狱':'📖 艾尔德兰 · 旅者手札')+'</span><button type="button" class="hb-x" id="eld-hb-close" data-hb-close="1">✕ 关闭</button></div>' +
'<div class="hb-tabs">' + HB_TABS.map(function (x) {
return '<div class="hb-tab' + (x.k === activeK ? ' act' : '') + '" data-hbk="' + x.k + '">' + x.t + '</div>';
}).join('') + '</div>' +
'<div class="hb-body">' + (isAtlas ? buildMapHtml() : cur.html) + '</div>' +
'<div class="hb-foot"><button type="button" class="hb-foot-btn" data-hb-close="1">收 起 并 关 闭</button></div>' +
'</div>';
if(isAtlas)bindMapViewport();
var nextBd = m.querySelector('.hb-body'); if (nextBd && prevScr > 0) nextBd.scrollTop = prevScr;
}
function focusNodeOnMap(ndId){
var nd = MAP_NODES.find(function(x){return x.id===ndId;});
if(!nd)return;
var vpF = m.querySelector('#eld-map-vp'), rF = vpF ? vpF.getBoundingClientRect() : null;
if(rF && ms.scale > 1){
ms.tx = Math.min(0, Math.max(rF.width - rF.width * ms.scale, rF.width * 0.5 - (nd.x / 100) * rF.width * ms.scale));
ms.ty = Math.min(0, Math.max(rF.height - rF.height * ms.scale, rF.height * 0.5 - (nd.y / 100) * rF.height * ms.scale));
}
}
doc.body.appendChild(m);
draw();
ensureCurMapBg(ms.imgStat==='fail');
var tsX = 0, tsY = 0, handledTouch = false;
function handleInteract(target, ev) {
if (!target) return;
if (target === m || (target.closest && target.closest('[data-hb-close]'))) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
closeHandbook();
return;
}
var shopOpenB = target.closest && target.closest('[data-map-open-shop]');
if (shopOpenB) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
var _shNm = shopOpenB.getAttribute('data-map-open-shop') || '';
closeHandbook();
if (topWin.__eldCraft && typeof topWin.__eldCraft.openModal === 'function') topWin.__eldCraft.openModal('shop', _shNm);
return;
}
var retryB = target.closest && target.closest('[data-map-retry]');
if (retryB) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
ensureCurMapBg(true); draw();
return;
}
var ttl = target.closest && target.closest('[data-map-ttl]');
if (ttl && activeK === 'atlas') {
ms.pickClicks++;
if (ms.pickClicks >= 5) { ms.pickClicks = 0; ms.pickMode = !ms.pickMode; draw(); }
return;
}
var tb = target.closest && target.closest('[data-hbk]');
if (tb) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
activeK = tb.getAttribute('data-hbk');
draw();
return;
}
var lb = target.closest && target.closest('[data-mlyr]');
if (lb) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
ms.lyr = lb.getAttribute('data-mlyr');
ms.scale = 1; ms.tx = 0; ms.ty = 0;
var fn0 = MAP_NODES.find(function(x){return x.l===ms.lyr;});
ms.selId = ms.lyr==='world'?'w_venizia':(ms.lyr==='venizia'?'ven_grand_canal':(ms.lyr==='inferno'?'inf_ash_citadel':(fn0 ? fn0.id : '')));
ms.subBldId = ''; ms.nightMode = 'auto'; ms.festMode = 'auto';
ensureCurMapBg(false);
draw();
return;
}
var lblC = target.closest && target.closest('[data-mlbl-cycle]');
if (lblC) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
ms.lblMode = ms.lblMode==='smart'?'all':(ms.lblMode==='all'?'min':'smart');
draw();
return;
}
var bldOpen = target.closest && target.closest('[data-mbld-open]');
if (bldOpen) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
var _oid = bldOpen.getAttribute('data-mbld-open') || '';
var _ond = MAP_NODES.find(function(x){return x.id===_oid;});
var _osb = MAP_SUB_BLDS[_oid] || [];
if (_ond && _osb.length) {
ms.selId = _oid;
var _autoNtG = isMapNightTime((curSt && curSt.时间) || '');
var _useNtG = (ms.nightMode === 'night' || (ms.nightMode === 'auto' && _autoNtG));
var _gItems = [{id:_ond.id, ic:'🌄', n:_ond.n+'（主城全景）', sub:_ond.hub||_ond.note}].concat(_osb);
var _lFacG = mapFacCode(_ond.f);
var _cardsG = _gItems.map(function(it){
var _hasNtI = hasLocNightImg(it.id);
var _shNtI = _hasNtI && _useNtG;
var _urlsI = getLocImgUrls(it.id, _shNtI);
var _u0 = _urlsI[0] || '', _fb0 = esc(_urlsI.slice(1).join('|'));
var _fullNm = it.id===_ond.id ? _ond.n : (_ond.n+' · '+it.n);
var _subI = (_shNtI?'🌙 夜色 ｜ ':'') + (it.sub||'');
return '<div class="eld-bgal-item">'
+'<div class="eld-bgal-imgw" data-bgal-zoom="1" data-loc-name="'+esc(_fullNm+(_shNtI?'（夜色）':''))+'" data-loc-fac="'+_lFacG+'" data-loc-sub="'+esc(_subI)+'" data-loc-url="'+esc(_u0)+'" data-loc-fb="'+_fb0+'">'
+(_u0?('<img src="'+esc(_u0)+'" data-fb="'+_fb0+'" referrerpolicy="no-referrer" loading="eager" onload="window.__eldPinCdn&&window.__eldPinCdn(this)" onerror="var fb=(this.getAttribute(\'data-fb\')||\'\').split(\'|\').filter(Boolean);var w=this.parentNode;if(fb.length){var nx=fb.shift();this.setAttribute(\'data-fb\',fb.join(\'|\'));this.src=nx;if(w){w.setAttribute(\'data-loc-url\',nx);w.setAttribute(\'data-loc-fb\',fb.join(\'|\'));}}else{this.style.display=\'none\';}">'):'')
+'<span class="eld-bgal-tag">'+(_shNtI?'🌙 夜色':(_hasNtI?'☀️ 昼/夜':'🏛️ 实景'))+'</span><span class="eld-bgal-z">🔍 赏大图</span></div>'
+'<div class="eld-bgal-meta"><div class="eld-bgal-t">'+it.ic+' '+esc(it.n)+'</div><div class="eld-bgal-s">'+esc(it.sub||'')+'</div>'
+'<button type="button" class="eld-map-bbtn" data-bgal-sel="'+esc(it.id===_ond.id?'':it.id)+'" style="margin-top:4px;width:100%;">📍 切至舆图预览并导航</button></div></div>';
}).join('');
var _ov = doc.getElementById('eld-bld-gal-ov'); if (_ov) _ov.remove();
_ov = doc.createElement('div'); _ov.id = 'eld-bld-gal-ov'; _ov.className = 'eld-bgal-ov';
_ov.innerHTML = '<div class="eld-bgal-box"><div class="eld-bgal-hd"><span>🏛️ '+esc(_ond.n)+' · 建筑与私产实景画廊（'+_osb.length+' 处）</span><button type="button" class="eld-bgal-x" id="eld-bgal-x">✕</button></div>'
+'<div class="eld-bgal-tip">点击任意风景图立即打开全屏高清灯箱鉴赏；点击下方按钮可在舆图定位并生成前往指令。</div>'
+'<div class="eld-bgal-scroll"><div class="eld-bgal-grid">'+_cardsG+'</div></div></div>';
doc.body.appendChild(_ov);
_ov.addEventListener('click', function(eg){
if (eg.target === _ov || (eg.target.closest && eg.target.closest('#eld-bgal-x'))) { _ov.remove(); return; }
var zm = eg.target.closest && eg.target.closest('[data-bgal-zoom]');
if (zm && typeof topWin.__eldOpenPortraitLightbox === 'function') {
var u = zm.getAttribute('data-loc-url')||'';
if (u) topWin.__eldOpenPortraitLightbox(zm.getAttribute('data-loc-name')||'', zm.getAttribute('data-loc-fac')||'n', u, zm.getAttribute('data-loc-fb')||'', zm.getAttribute('data-loc-sub')||'');
return;
}
var sl = eg.target.closest && eg.target.closest('[data-bgal-sel]');
if (sl) {
ms.selId = _oid; ms.subBldId = sl.getAttribute('data-bgal-sel')||''; ms.nightMode = 'auto'; ms.festMode = 'auto';
_ov.remove(); focusNodeOnMap(_oid); draw();
}
});
}
return;
}
var pb0 = target.closest && target.closest('[data-mpin]');
if (pb0) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
ms.selId = pb0.getAttribute('data-mpin'); ms.subBldId = ''; ms.nightMode = 'auto'; ms.festMode = 'auto';
draw();
return;
}
var zb = target.closest && target.closest('[data-mzoom]');
if (zb) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
var za = zb.getAttribute('data-mzoom');
var vpZ = m.querySelector('#eld-map-vp'), rZ = vpZ ? vpZ.getBoundingClientRect() : null;
var oldS = ms.scale;
if (za === 'in') ms.scale = Math.min(3.5, +(ms.scale * 1.45).toFixed(2));
else if (za === 'out') { ms.scale = Math.max(1, +(ms.scale / 1.45).toFixed(2)); if (ms.scale <= 1.02) { ms.scale = 1; ms.tx = 0; ms.ty = 0; } }
else { ms.scale = 1; ms.tx = 0; ms.ty = 0; }
if (rZ && ms.scale > 1) {
if (za === 'in' && oldS === 1 && ms.selId) { focusNodeOnMap(ms.selId); }
else { var minXz = rZ.width - rZ.width * ms.scale, minYz = rZ.height - rZ.height * ms.scale; ms.tx = Math.min(0, Math.max(minXz, ms.tx)); ms.ty = Math.min(0, Math.max(minYz, ms.ty)); }
}
draw();
return;
}
var festGalB = target.closest && target.closest('[data-map-festgal]');
if (festGalB) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
if (typeof topWin.__eldOpenFestGallery === 'function') {
topWin.__eldOpenFestGallery(function(jumpId){
var jnd = MAP_NODES.find(function(x){return x.id===jumpId;});
if (jnd) {
ms.lyr = jnd.l || 'main';
if (jnd.sub) ms.showSubs = true;
ms.selId = jnd.id; ms.subBldId = ''; ms.nightMode = 'auto'; ms.festMode = 'auto'; ms.festMode = 'auto';
focusNodeOnMap(jnd.id); draw();
}
});
}
return;
}
var festTogB = target.closest && target.closest('[data-map-festtog]');
if (festTogB) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
ms.festMode = festTogB.getAttribute('data-map-festtog') === 'off' ? 'off' : 'on';
draw();
return;
}
var todB = target.closest && target.closest('[data-map-tod]');
if (todB) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
ms.nightMode = todB.getAttribute('data-map-tod') === 'night' ? 'night' : 'day';
draw();
return;
}
var zImg = target.closest && target.closest('[data-map-zoom-img]');
if (zImg) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
var lu = zImg.getAttribute('data-loc-url');
if (lu && typeof topWin.__eldOpenPortraitLightbox === 'function') {
topWin.__eldOpenPortraitLightbox(zImg.getAttribute('data-loc-name') || '', zImg.getAttribute('data-loc-fac') || 'n', lu, zImg.getAttribute('data-loc-fb') || '', zImg.getAttribute('data-loc-sub') || '');
}
return;
}
var bldCityB = target.closest && target.closest('[data-mbld-city]');
if (bldCityB) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
var _cid0 = bldCityB.getAttribute('data-mbld-city') || '';
if (_cid0) { ms.lyr = 'main'; ms.selId = _cid0; ms.subBldId = ''; ms.nightMode = 'auto'; ms.festMode = 'auto'; focusNodeOnMap(_cid0); draw(); }
return;
}
var bldB = target.closest && target.closest('[data-mbld]');
if (bldB) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
ms.subBldId = bldB.getAttribute('data-mbld') || ''; ms.nightMode = 'auto'; ms.festMode = 'auto';
draw();
return;
}
var fcsB = target.closest && target.closest('[data-map-focus]');
if (fcsB) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
var _fid = fcsB.getAttribute('data-map-focus') || '';
var _fnd = _fid ? MAP_NODES.find(function(x){return x.id===_fid;}) : null;
if (_fnd) {
ms.lyr = _fnd.l || 'main';
if (_fnd.sub) ms.showSubs = true;
ms.selId = _fnd.id; ms.subBldId = ''; ms.nightMode = 'auto'; ms.festMode = 'auto';
ensureCurMapBg(false);
focusNodeOnMap(_fnd.id);
draw();
}
return;
}
var gob = target.closest && target.closest('[data-map-go]');
if (gob) {
if (ev) { ev.stopPropagation(); if (ev.cancelable) ev.preventDefault(); }
var nd = MAP_NODES.find(function(x){return x.id===ms.selId;});
if (nd) {
curSt = (typeof topWin.__eldGetStat === 'function') ? topWin.__eldGetStat() : {};
var cr0 = eldMapCalcRoute(curSt, nd, ms.lyr, ms.useRelay), cNd = cr0.curNode, r0 = cr0.routeRes, est0 = cr0.est;
if (cr0 && cr0.blocked) return;
var sbList = MAP_SUB_BLDS[nd.id] || [], sbObj = ms.subBldId ? sbList.find(function(b){return b.id===ms.subBldId;}) : null;
var destName = sbObj ? (nd.n + ' · ' + sbObj.n) : nd.n;
var txt;
if (cNd && cNd.id === nd.id && sbObj) {
txt = '【🚪 城内前往】我穿过街巷，径直前往【' + destName + '】。请描写步入该建筑的环境细节与常驻人物动态，并同步推进 /时间 与 /所在地。';
} else if (est0) {
var wps = r0 && r0.path.length > 2 ? ('（沿途经：' + r0.path.map(function(id){var q=MAP_NODES.find(function(n){return n.id===id;});return q?q.n:id;}).join(' → ') + '）') : '';
if (cr0 && cr0.crossOcean) {
txt = '【⛵ 跨洋启程】我从【' + ((curSt&&curSt.所在地)||'当前所在') + '】出发，采用「' + est0.mode + '」穿越极东星蚀绝雾带（银锚湾 ⇄ 维涅齐亚·银雾西港），前往【' + destName + '】。预计全程约 ' + est0.hours + ' 小时（当前天气：' + est0.wth + '）。若乘定期星隙客船请扣除 15 金船票并描写穿雾见闻；若自驾舰船/太古星帆/真龙直飞请免票破雾并描写登岸场景，同步推进 /时间 与 /所在地。';
} else {
txt = '【🗺️ 舆图启程】我从【' + ((curSt&&curSt.所在地)||(cNd?cNd.n:'当前所在')) + '】出发，采用「' + est0.mode + '」前往【' + destName + '】' + wps + '。预计耗费约 ' + est0.hours + ' 小时（当前天气：' + est0.wth + '）。沿途保持戒备并留意风物与奇遇，请顺势描写赶路见闻与抵达场景，并同步推进 /时间 与 /所在地。';
}
}
if (txt && fillBox(txt, false)) closeHandbook();
}
return;
}
}
m.addEventListener('change', function (e) {
if (e.target && e.target.id === 'eld-map-jump') {
ms.selId = e.target.value; ms.subBldId = ''; ms.nightMode = 'auto'; ms.festMode = 'auto';
focusNodeOnMap(ms.selId);
draw();
return;
}
var tg = e.target && e.target.getAttribute && e.target.getAttribute('data-mtog');
if (!tg) return;
if (tg === 'realms') ms.showRealms = !!e.target.checked;
else if (tg === 'routes') ms.showRoutes = !!e.target.checked;
else if (tg === 'subs') ms.showSubs = !!e.target.checked;
else if (tg === 'blds') { ms.showBlds = !!e.target.checked; if (!ms.showBlds) ms.subBldId = ''; }
else if (tg === 'relay') ms.useRelay = !!e.target.checked;
draw();
});
m.addEventListener('touchstart', function (e) {
if (e.touches && e.touches.length === 1) {
tsX = e.touches[0].clientX;
tsY = e.touches[0].clientY;
}
}, { passive: true });
m.addEventListener('touchend', function (e) {
if (!e.changedTouches || !e.changedTouches.length) return;
var dx = Math.abs(e.changedTouches[0].clientX - tsX);
var dy = Math.abs(e.changedTouches[0].clientY - tsY);
if (dx < 12 && dy < 12) {
handledTouch = true;
setTimeout(function () { handledTouch = false; }, 350);
handleInteract(e.target, e);
}
});
m.addEventListener('click', function (e) {
if (handledTouch) return;
handleInteract(e.target, e);
});
topWin.__eldHbEsc = function (e) {
if (e && e.key === 'Escape') { if (doc.getElementById('eld-vn-lightbox')) return; closeHandbook(); }
};
doc.addEventListener('keydown', topWin.__eldHbEsc);
}
return { openHandbook: openHandbook, closeHandbook: closeHandbook };