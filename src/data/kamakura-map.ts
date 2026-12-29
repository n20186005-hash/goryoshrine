import { spots, pathFor, type Language } from './nearby';

export const prefix = (l:Language) => l==='ja' ? '/' : '/'+l+'/';
export const url = (l:Language) => prefix(l)+'kamakura-travel-map/';

export function guide(lang:Language) {
  const t=(ja:string,en:string,zh:string)=>({ja,en,zh})[lang];
  const paid=t('要拝観料','Paid admission','需付參拜費');
  const grounds=t('境内散策・志納','Grounds · donations welcome','庭院隨喜參拜');
  const shore=t('歩道は無料','Free from the pavement','人行道免費看海');
  const notes:Record<string,string>={
    'kotoku-in':t('大仏の周りを一周。胎内は別料金で、受付終了時刻は入口で確認を。','Walk around the bronze Buddha. Check the separate fee and last entry for the interior at the gate.','繞青銅大佛一圈，若想入內，在門口確認另收費用與最後入場時間。'),
    'zaimokuza-beach':t('川を渡ったら東へ。海岸の弧を眺めながら材木座の町へ向かいます。','Once across the river, follow the curve of the bay east towards Zaimokuza.','過河後順著海灣弧線向東走，望著海岸走向材木座街區。'),
    komyoji:t('海から町へ入り、山門を見上げてから当日公開の堂へ。帰りは鎌倉駅方面のバス停へ。','Turn inland for a view up at the temple gate. Visit the halls open today, then use the stop for Kamakura Station.','離開海岸往內陸走，抬頭看山門，再依當日公告參觀殿堂。回程找往鎌倉站方向的站牌。'),
    daigyoji:t('参道の草花を探してから本覚寺へ。花には触れずに色を数えてみましょう。','Count the flower colours along the approach without picking them, then continue to Hongakuji.','和孩子數數參道兩旁有幾種花色，不要摘花，再出發前往本覺寺。')
  };
  function point(slug:string,x:number,y:number,walk:string,stay:string,entry:string) {
    const spot=spots.find(s=>s.slug===slug);
    if(!spot && slug!=='goryo') throw Error(slug);
    return {x,y,walk,stay,entry,
      name:spot?.name[lang]??t('御霊神社','Goryo Shrine','御靈神社'),
      path:spot?pathFor(lang,slug):prefix(lang)+'#manners',
      source:spot?.source??'https://www.trip-kamakura.com/facility/detail.php?id=30',
      detail:notes[slug]??spot?.tip[lang]??t('鳥居前の踏切では止まらず、境内では写真も動画も撮らずに参拝を。','Keep moving across the crossing. Put cameras and phones away before entering. No photos or video inside.','平交道內切勿停留。進入神社前收起相機及手機，神社境內禁止拍照與錄影。')};
  }
  const routes=[
    {id:'A',color:'#95382a',title:t('人文｜坂ノ下から大仏へ','Heritage · Hase and the Great Buddha','人文｜從坂之下走向大佛'),time:'3–4 h',
    lead:t('初めてなら江ノ電長谷駅から午前中に出発。小さな社から観音堂、露天の大仏へと視界が開けます。大仏から駅へは徒歩10〜15分。','Start at Enoden Hase Station in the morning. First-timers can follow the change in scale from a small shrine to the Kannon hall and finally the open-air Buddha. Walk back to Hase in 10–15 min.','初訪可在上午從江之電長谷站起步。從小神社走進觀音堂，再到露天大佛，視野逐漸開闊。由大佛步行約10至15分鐘回長谷站。'),
    plan:t('通常拝観は各受付へ。あじさい路が目当てなら長谷寺の当年の入場方法を先に確認。待ち時間が長ければ下境内を中心に。','Use the regular admission desks. For the hydrangea path, check Hasedera’s seasonal entry system before leaving. Stick to the lower gardens if queues build.','一般參拜到各寺窗口辦理。想走繡球花小徑，出發前先查長谷寺當季入場辦法。久候時改看下方庭園。'),
    points:[point('goryo',26,315,'7–12','15–25',t('参拝無料・収蔵庫別','Free worship · treasury extra','參拜免費，收藏庫另計')),point('hasedera',40,269,'8–15','45–65',paid),point('kotoku-in',74,226,'10–15','25–40',paid)]},
    {id:'B',color:'#266043',title:t('生態｜北鎌倉の谷と苔','Ecology · moss in Kita-Kamakura','生態｜北鎌倉的苔與谷'),time:'3–4 h',
    lead:t('JR北鎌倉駅から朝の木陰を巡り、池の水辺と苔の石段を見比べます。明月院の谷から車道へ戻って浄智寺へ。駅まで徒歩約10〜15分。','Leave JR Kita-Kamakura in the morning to compare shaded ponds with mossy steps. Retrace the valley lane from Meigetsuin to the main road for Jochiji. Allow 10–15 min back to the station.','早上從 JR 北鎌倉站出發，沿樹蔭觀察池畔與石階上的苔。離開明月院須折返大路再往淨智寺，最後步行約10至15分鐘回車站。'),
    plan:t('各寺で拝観料を。6月は明月院の行列次第で後庭園を省き、雨なら苔の石段で引き返します。','Pay at each temple. In June, skip the inner garden if the line is long. Turn back before slippery steps in rain.','各寺分別付費。六月排隊久就略過內庭，雨天在濕滑苔階前折返。'),
    points:[point('engakuji',178,30,'1–5','40–60',paid),point('meigetsuin',236,77,'12–20','30–50',paid),point('jochiji',153,87,'15–25','25–40',paid)]},
    {id:'C',color:'#13587c',title:t('海辺｜滑川を越えて材木座へ','Coast · across the Namerigawa','海濱｜跨過滑川到材木座'),time:'2.5–3.5 h',
    lead:t('海を眺めたい晴れた午前に江ノ電由比ヶ浜駅から東へ。滑川は道路の橋の歩道で渡ります。光明寺バス停から鎌倉駅東口へは待ち時間込みで30〜50分を確保。','For sea views, start on a clear morning at Enoden Yuigahama Station. Go east across the Namerigawa on the road bridge’s footway. Budget 30–50 min including the bus wait from Komyoji to Kamakura East Exit.','晴天上午從江之電由比濱站往東看海。從公路橋的人行道跨過滑川。由光明寺站搭巴士回鎌倉站東口，連候車預留30至50分鐘。'),
    plan:t('散歩に予約は不要。先に帰りのバスを確認し、波が高ければ海辺を省いて駅からバスで光明寺を往復。海水浴は開設期間と当日の旗に従って。','No walking reservation. Check the return bus first. In rough seas use the bus both ways from Kamakura for just the temple. Swim only in season when flags and lifeguards permit.','散步無須預約，先查回程巴士。浪高時從鎌倉站搭巴士往返光明寺，略過海岸。只在海水浴場開放且旗號與救生員許可時下水。'),
    points:[point('yuigahama',122,331,'5–10','20–35',shore),point('zaimokuza-beach',227,359,'20–35','15–30',shore),point('komyoji',280,388,'8–15','20–35',grounds)]},
    {id:'D',color:'#67417a',title:t('親子｜大町で門を探す','Families · gate spotting in Omachi','親子｜在大町尋找山門'),time:'1.5–2.5 h',
    lead:t('鎌倉駅東口から昼食前にひと回り。子どもと小さな庭の花や門の屋根を見比べます。妙本寺から駅まで徒歩15〜20分。','Start at Kamakura East Exit before lunch. Let children spot garden flowers and compare roof shapes at each gate. Walk back from Myohonji in 15–20 min.','午餐前由鎌倉站東口出發，和孩子找庭院裡的小花，比較各座山門的屋頂。由妙本寺步行15至20分鐘回站。'),
    plan:t('庭と門を見るだけなら予約不要。狭い道では手をつなぎ、ベビーカーなら本覚寺で駅に戻ると奥の石段を避けられます。','No booking for the grounds. Hold hands on narrow streets. With a pushchair turn back at Hongakuji to avoid the steps farther on.','只看庭院和山門不用預約。窄路牽好孩子，推車家庭可從本覺寺回站，避開後段石階。'),
    points:[point('daigyoji',196,232,'2–6','10–15',grounds),point('hongakuji',225,270,'5–10','15–25',grounds),point('myohonji',282,253,'8–15','20–35',grounds)]},
    {id:'E',color:'#81530f',title:t('里歩き｜扇ガ谷の奥へ','Valley lanes · rural edges of Ogigayatsu','鄉野｜深入扇谷小徑'),time:'2.5–3.5 h',
    lead:t('静かな谷戸を歩きたい朝は鎌倉駅西口へ。石畳から住宅地の小道へ進み、山裾の岩壁で折り返します。海蔵寺から駅まで徒歩20〜30分。','Choose Kamakura West Exit for a quiet morning in a wooded valley. Follow paving stones and residential lanes to the rock walls at the foot of the hills. Return from Kaizoji in 20–30 min on foot.','想在幽靜的谷地散步，可早上由鎌倉站西口出發。循石板參道與住宅巷道前行，在山腳岩壁前折返。從海藏寺步行20至30分鐘回站。'),
    plan:t('一般道で往復し山道には入りません。浄光明寺の収蔵庫は公開日と雨天休止を事前確認。閉まっていたら参道から海蔵寺へ。','Stay on public streets both ways. Check collection opening days and rain closures before visiting Jokomyoji. If closed, continue to Kaizoji without taking a hill trail.','來回走公共道路。事先查淨光明寺收藏庫開放日與雨天休館安排。未開放就從參道續往海藏寺，別抄山路。'),
    points:[point('jufukuji',144,183,'10–15','10–20',t('参道のみ・志納','Approach only · voluntary offering','僅走參道，隨喜')),point('jokomyoji',194,143,'8–15','15–30',t('収蔵庫別料金','Collection ticket extra','收藏庫另收費')),point('kaizoji',103,122,'12–20','25–40',paid)]}
  ];
  return {routes,t};
}
