import records from './nearby.json';
import enodenCoast from './enoden-coast.json';

export const languages = ['ja', 'en', 'zh'] as const;
export type Language = typeof languages[number];
type Localized = Record<Language, string>;
export type Spot = typeof records[number] & {
  photoNote?: Localized;
  operator?: Localized | null;
};
export const spots: Spot[] = [...records, ...enodenCoast];
export const pathFor = (lang: Language, slug = '') =>
  `${lang === 'ja' ? '' : '/' + lang}/nearby/${slug ? slug + '/' : ''}`;

export const groups = {
  enoden: { ja: '江ノ電の海岸散策：稲村ヶ崎・七里ヶ浜・江の島', en: 'Enoden coast walk: Inamuragasaki, Shichirigahama and Enoshima', zh: '江之電海岸散步：稻村崎、七里濱與江之島' },
  hase: { ja: '長谷・坂ノ下・極楽寺', en: 'Hase, Sakanoshita and Gokurakuji', zh: '長谷、坂之下與極樂寺' },
  coast: { ja: '由比ヶ浜・材木座・腰越', en: 'Yuigahama, Zaimokuza and Koshigoe', zh: '由比濱、材木座與腰越' },
  valley: { ja: '佐助・扇ガ谷・源氏山', en: 'Sasuke, Ogigayatsu and Genjiyama', zh: '佐助、扇谷與源氏山' },
  center: { ja: '鎌倉駅・小町・大町', en: 'Kamakura Station, Komachi and Omachi', zh: '鎌倉站、小町與大町' },
  north: { ja: '北鎌倉', en: 'Kita-Kamakura', zh: '北鎌倉' },
};

export const ratingSampleDate = '2026-12-07';
export const ratings: Record<string, { score: string; count: string; url: string }> = {
  "inamuragasaki-park": {
    "score": "4.1",
    "count": "89",
    "url": "https://www.tripadvisor.com/Attractions-g303156-Activities-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "shichirigahama-beach": {
    "score": "4.1",
    "count": "189",
    "url": "https://www.tripadvisor.com/Attractions-g303156-Activities-c61-t52-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "hasedera": {
    "score": "4.5",
    "count": "1,789",
    "url": "https://www.tripadvisor.com/Attraction_Review-g303156-d319981-Reviews-Hasedera_Temple-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "kotoku-in": {
    "score": "4.3",
    "count": "3,153",
    "url": "https://www.tripadvisor.com/Attraction_Review-g303156-d319975-Reviews-Kotoku_in_Great_Buddha_of_Kamakura-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "yuigahama": {
    "score": "3.8",
    "count": "41",
    "url": "https://www.tripadvisor.com/Attractions-g303156-Activities-c61-t52-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "kosokuji": {
    "score": "3.6",
    "count": "13",
    "url": "https://www.tripadvisor.com/Attraction_Review-g303156-d8317448-Reviews-Kosokuji_Temple-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "kokuzodo": {
    "score": "3.3",
    "count": "14",
    "url": "https://www.tripadvisor.com/Attraction_Review-g303156-d7743980-Reviews-Kokuzodo-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "gokurakuji": {
    "score": "3.7",
    "count": "109",
    "url": "https://www.tripadvisor.com/Attraction_Review-g303156-d1311115-Reviews-Gokurakuji_Temple-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "jojuin": {
    "score": "4.0",
    "count": "117",
    "url": "https://www.tripadvisor.com/Attraction_Review-g303156-d1547889-Reviews-Jojuin_Temple-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "kuzuharaoka": {
    "score": "4.0",
    "count": "41",
    "url": "https://www.tripadvisor.com/Attraction_Review-g303156-d8150474-Reviews-Kuzuharaoka_Shrine-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "sasuke-inari": {
    "score": "4.2",
    "count": "158",
    "url": "https://www.tripadvisor.com/Attractions-g303156-Activities-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "zeni-arai-benten": {
    "score": "4.1",
    "count": "437",
    "url": "https://www.tripadvisor.com/Attraction_Review-g303156-d1311052-Reviews-Zeniarai_Benten_Ugafuku_Shrine-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "tsurugaoka-hachimangu": {
    "score": "4.2",
    "count": "1,650",
    "url": "https://www.tripadvisor.com/Attractions-g303156-Activities-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "komyoji": {
    "score": "4.2",
    "count": "73",
    "url": "https://www.tripadvisor.com/Attraction_Review-g303156-d1311104-Reviews-Komyo_ji_Temple-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "kuhonji": {
    "score": "3.4",
    "count": "18",
    "url": "https://www.tripadvisor.com/Attraction_Review-g303156-d1311102-Reviews-Kuhonji_Temple-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "zaimokuza-beach": {
    "score": "4.1",
    "count": "31",
    "url": "https://www.tripadvisor.com/Attraction_Review-g303156-d9718907-Reviews-Zaimokuza_Beach-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "engakuji": {
    "score": "4.3",
    "count": "511",
    "url": "https://www.tripadvisor.com/Attraction_Review-g303156-d1311082-Reviews-Engaku_ji-Kamakura_Kanagawa_Prefecture_Kanto.html"
  },
  "kenchoji": {
    "score": "4.4",
    "count": "550",
    "url": "https://www.tripadvisor.com/Attractions-g303156-Activities-Kamakura_Kanagawa_Prefecture_Kanto.html"
  }
};

export const labels = {
  ja: {
    home: '御霊神社', index: '鎌倉の周辺観光スポット', language: '言語', map: '地図を開く', source: '鎌倉市観光協会の施設案内',
    lead: '長谷・坂ノ下から、海岸、鎌倉駅周辺、北鎌倉へ。エリア別に見どころを選び、最寄り駅と拝観時間を確認できます。',
    about: '見どころ', visit: '遊覧のヒント', facts: '基本情報', address: '住所', operator: '管理・運営', station: '最寄り',
    hours: '開門・受付時間', fees: '拝観料・利用料', access: '交通・地図', route: '見学の順序', etiquette: '見学時のお願い',
    reviews: '来訪者の評価', reviewsLink: 'Google マップで口コミを見る', nearby: '近くの見どころ', photo: '写真提供・出典',
    schedule: '開門・受付の案内は施設ページでご確認ください。', price: '料金・特別公開の案内は施設ページでご確認ください。',
    donation: '志納', adult: '大人', child: '子ども', priceDetails: '対象年齢や別料金は施設案内をご覧ください。',
    beachOperator: '海水浴場開設：鎌倉市', beachAccess: '海岸への散策と海水浴場の営業は別です。遊泳する日は開設期間と当日の案内を確認してください。',
    beachFee: '砂浜の散策は無料。海の家などの施設利用は別料金です。',
    quiet: 'お参りの通路を空け、撮影・立入の表示に従ってください。', coastQuiet: '波打ち際では波の動きを見て、現地の遊泳区域と立入の表示に従ってください。',
    faq: 'よくある質問', qStation: 'どの駅・停留所から歩きますか？', qHours: '何時に見学できますか？', qFees: '入場料はいくらですか？', qHighlight: 'どこを中心に見学するとよいですか？', qNext: '続けてどこに立ち寄れますか？',
    walk: (n: number) => `徒歩約${n}分`, footer: '御霊神社｜坂ノ下参拝案内',
  },
  en: {
    home: 'Goryo Shrine', index: 'Places to visit around Kamakura', language: 'Languages', map: 'Open map', source: 'Kamakura Tourism Association visitor information',
    lead: 'Start in Hase and Sakanoshita, then choose the coast, central Kamakura or a Kita-Kamakura temple walk. Each guide has access and visiting details.',
    about: 'What to see', visit: 'Planning your visit', facts: 'Visitor information', address: 'Address', operator: 'Site management', station: 'Nearest stop',
    hours: 'Opening hours', fees: 'Admission', access: 'Getting there and map', route: 'Suggested visit order', etiquette: 'Visitor etiquette',
    reviews: 'Visitor reviews', reviewsLink: 'Read reviews on Google Maps', nearby: 'More places nearby', photo: 'Photo source',
    schedule: 'See the visitor information page for opening and reception details.', price: 'See the visitor information page for admission and special exhibition details.',
    donation: 'Voluntary donation', adult: 'Adults', child: 'Children', priceDetails: 'See the visitor information page for age bands and supplemental charges.',
    beachOperator: 'Seasonal bathing beach operated by the City of Kamakura', beachAccess: 'The shore and the seasonal bathing beach have different access arrangements. Check the season dates and posted conditions before swimming.',
    beachFee: 'Walking on the beach is free. Beach huts and other facilities charge separately.',
    quiet: 'Keep worship routes clear and follow posted photography and access rules.', coastQuiet: 'Watch the surf near the waterline and follow signs for swimming areas and restricted access.',
    faq: 'Frequently asked questions', qStation: 'Which station or bus stop should I use?', qHours: 'What are the opening hours?', qFees: 'How much is admission?', qHighlight: 'What should I see first?', qNext: 'Where can I go next?',
    walk: (n: number) => `About ${n} min on foot`, footer: 'Goryo Shrine Visitor Guide',
  },
  zh: {
    home: '御靈神社', index: '鎌倉周邊景點', language: '語言', map: '開啟地圖', source: '鎌倉市觀光協會景點資訊',
    lead: '從長谷與坂之下出發，可走往海岸，也可前往鎌倉市中心和北鎌倉。依區域挑選景點，再查看交通、開放與參觀資訊。',
    about: '景點特色', visit: '遊覽建議', facts: '基礎資訊', address: '地址', operator: '管理單位', station: '最近車站或站牌',
    hours: '開放與受理時間', fees: '參觀費用', access: '交通方式與地圖', route: '建議遊覽順序', etiquette: '遊覽須知',
    reviews: '遊客評價', reviewsLink: '在 Google 地圖閱讀遊客評價', nearby: '更多周邊景點', photo: '照片來源',
    schedule: '開門與受理時間請查看景點資訊頁。', price: '參觀費及特別開放資訊請見景點資訊頁。',
    donation: '隨喜奉納', adult: '成人', child: '兒童', priceDetails: '適用年齡和另收費項目請見景點資訊頁。',
    beachOperator: '季節性海水浴場由鎌倉市開設', beachAccess: '海岸散步與海水浴場開放是兩回事。下水前先查看開放期間與當天標示。',
    beachFee: '沙灘散步免費，海之家等設施另收費。',
    quiet: '請讓出參拜動線，並遵守現場的拍攝及進入規定。', coastQuiet: '靠近水邊時留意浪況，依現場標示辨認游泳區及禁止進入的區域。',
    faq: '常見問題', qStation: '從哪個車站或公車站步行？', qHours: '什麼時間可以參觀？', qFees: '入場要付多少錢？', qHighlight: '參觀時可以先看什麼？', qNext: '接下來還可以去哪裡？',
    walk: (n: number) => `步行約 ${n} 分鐘`, footer: '御靈神社｜坂之下參拜指南',
  },
};

export const stay = {
  enoden: { ja: '海辺を朝から歩くなら片瀬江ノ島駅や江ノ電江ノ島駅の周辺が便利です。島の岩屋まで歩く日は、島内の往復に時間を残しましょう。', en: 'Stay near Katase-Enoshima or Enoden Enoshima Station for an early coastal walk. Leave time for the round trip across the island if visiting the caves.', zh: '想一早沿海散步，可住片瀨江之島站或江之電江之島站周邊。要走到岩屋的話，請預留島上往返的時間。' },
  hase: { ja: '長谷駅周辺に泊まると、翌朝に坂ノ下や長谷の寺社へ歩けます。', en: 'Stay near Hase Station for an early walk to Sakanoshita or the temples of Hase.', zh: '住在長谷站周邊，隔天早上可步行到坂之下或長谷寺社。' },
  coast: { ja: '海辺の散歩を優先するなら由比ヶ浜や材木座、腰越方面を中心に回るなら江ノ電の駅近くが便利です。', en: 'Base yourself near Yuigahama or Zaimokuza for beach walks, or near an Enoden stop if Koshigoe is the focus.', zh: '想多走海岸可選由比濱或材木座住宿，以腰越為主則可住江之電車站附近。' },
  valley: { ja: '鎌倉駅西口周辺を起点にすると、佐助と扇ガ谷を別々の散歩に分けられます。', en: 'A base near Kamakura Station’s west exit makes it easy to split Sasuke and Ogigayatsu into separate walks.', zh: '住在鎌倉站西口周邊，可將佐助與扇谷分別安排成兩段散步。' },
  center: { ja: '鎌倉駅周辺は、小町や大町を歩き、翌日にJRや江ノ電へ乗り継ぐ拠点に向きます。', en: 'Stay near Kamakura Station for walks around Komachi and Omachi, with JR and Enoden connections the next day.', zh: '鎌倉站周邊適合步行遊覽小町和大町，隔天也方便轉乘 JR 或江之電。' },
  north: { ja: '鎌倉駅周辺を拠点に、JRで北鎌倉へ。朝から寺を歩く日にも移動を組み立てやすいです。', en: 'Stay near Kamakura Station and take JR to Kita-Kamakura for an early start on the temple circuit.', zh: '可住鎌倉站周邊，早上搭 JR 到北鎌倉，從第一座寺院開始走訪。' },
};

export const enodenWalk = {
  ja: '稲村ヶ崎の展望台で海岸線を見渡し、江ノ電で七里ヶ浜と腰越へ。片瀬では橋の東西で浜を選び、江の島では展望灯台か島の西端の岩屋まで足を延ばせます。',
  en: 'Start at the Inamuragasaki lookout, then take the Enoden to Shichirigahama and Koshigoe. Choose a beach on either side of the bridge in Katase, then continue to the island’s observation tower or the caves at its western edge.',
  zh: '先到稻村崎展望台看海岸線，再搭江之電到七里濱與腰越。抵達片瀨後，可選橋東或橋西的沙灘，上島後再前往展望燈塔或西端岩屋。',
};
