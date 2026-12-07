import type { Language, Spot } from './nearby';

const coastOffice = 'https://www.pref.kanagawa.jp/docs/ex5/kaigan/index.html';
const bathingAreas = 'https://www.pref.kanagawa.jp/docs/e8z/cnt/f6464/r8kaisuiyokujyou.html';
const municipalCourse = 'https://www.city.fujisawa.kanagawa.jp/bunkazai/kyoiku/bunka/bunkazai/course.html';
const fujisawaAudit = 'https://www.city.fujisawa.kanagawa.jp/documents/34137/r7teikikansa_2.pdf';

type Management = { party: Record<Language, string>; text: Record<Language, string>; source: string; contactOnly?: boolean };

const management: Record<string, Management> = {
  'inamuragasaki-park': {
    party: { ja: '鎌倉市・鎌倉市公園協会', en: 'City of Kamakura and Kamakura Parks Association', zh: '鎌倉市與鎌倉市公園協會' },
    text: { ja: '鎌倉市の海浜公園の一地区で、園内の管理窓口は鎌倉市公園協会です。', en: 'The headland is part of Kamakura’s municipal seaside park. The Kamakura Parks Association is the contact for park maintenance.', zh: '這裡是鎌倉市海濱公園的稻村崎園區，園區維護由鎌倉市公園協會受理。' },
    source: 'https://www.city.kamakura.kanagawa.jp/koen/p_kaihin.html',
  },
  'shichirigahama-beach': {
    party: { ja: '神奈川県藤沢土木事務所', en: 'Kanagawa Prefecture’s Fujisawa Public Works Office', zh: '神奈川縣藤澤土木事務所' },
    text: { ja: '七里ヶ浜は神奈川県藤沢土木事務所が管理する鎌倉海岸の一部です。砂浜の維持や海岸利用の許認可を県が担当します。', en: 'Shichirigahama is part of the Kamakura coast managed by Kanagawa Prefecture’s Fujisawa Public Works Office, which maintains the sandy shore and handles coastal-use permits.', zh: '七里濱屬神奈川縣藤澤土木事務所管理的鎌倉海岸，沙灘維護與海岸使用許可由縣方負責。' },
    source: coastOffice,
  },
  'koshigoe-beach': {
    party: { ja: '鎌倉市（海水浴場）', en: 'City of Kamakura (seasonal bathing area)', zh: '鎌倉市（季節性海水浴場）' },
    text: { ja: '鎌倉市は夏季の腰越海水浴場を開設します。浜の隣にある漁港には作業用の区画があるので、散策は浜と公共の道を使います。', en: 'Kamakura opens the seasonal bathing area at Koshigoe. For a walk, use the beach and public roads around the working harbor.', zh: '鎌倉市負責開設腰越的季節性海水浴場。鄰近漁港有作業區，散步時請走沙灘及公共道路。' },
    source: bathingAreas,
  },
  'samuel-cocking-garden': {
    party: { ja: '藤沢市・江ノ島電鉄', en: 'City of Fujisawa and Enoshima Electric Railway', zh: '藤澤市與江之島電鐵' },
    text: { ja: '藤沢市の庭園で、指定管理者の江ノ島電鉄が運営しています。', en: 'This is a City of Fujisawa garden operated by its designated manager, Enoshima Electric Railway.', zh: '這座花園是藤澤市設施，由指定管理者江之島電鐵營運。' },
    source: fujisawaAudit,
  },
  'enoshima-sea-candle': {
    party: { ja: '江ノ島電鉄・江ノ島遊園事業所', en: 'Enoshima Electric Railway’s Enoshima Garden Office', zh: '江之島電鐵江之島遊園事業所' },
    text: { ja: 'シーキャンドルは江ノ島電鉄の江ノ島遊園事業所が運営案内を行う展望灯台です。', en: 'The tower is operated through Enoshima Electric Railway’s Enoshima Garden Office.', zh: '展望燈塔由江之島電鐵的江之島遊園事業所辦理營運及參觀服務。' },
    source: 'https://enoshima-seacandle.com/faq/',
  },
  chigogafuchi: {
    party: { ja: '藤沢市（文化財散策コース）', en: 'City of Fujisawa (heritage trail information)', zh: '藤澤市（文化資產步行導覽）' },
    text: { ja: '藤沢市は稚児ヶ淵を文化財ハイキングコースの一部として案内しています。公開の通路を使うと、奥津宮側から岩屋入口へ歩けます。', en: 'Fujisawa includes Chigogafuchi on its municipal heritage trail. The public path connects the Okutsumiya side of the island with the Iwaya cave entrance.', zh: '藤澤市把稚兒之淵列入文化資產步行路線，遊客可走公開步道，由奧津宮一側通往岩屋入口。' },
    source: municipalCourse,
    contactOnly: true,
  },
  'enoshima-iwaya': {
    party: { ja: '藤沢市・藤沢市観光協会', en: 'City of Fujisawa and Fujisawa Tourism Association', zh: '藤澤市與藤澤市觀光協會' },
    text: { ja: '江の島岩屋は藤沢市の施設で、藤沢市観光協会が指定管理を担い、入洞の受付と公開を行っています。', en: 'The caves are a City of Fujisawa facility. The Fujisawa Tourism Association manages visitor operations and cave admission.', zh: '江之島岩屋是藤澤市的設施，由藤澤市觀光協會負責指定管理與入洞接待。' },
    source: fujisawaAudit,
  },
};

export function managementFor(spot: Spot, lang: Language) {
  const entry = management[spot.slug];
  if (entry) return { party: entry.party[lang], text: entry.text[lang], source: entry.source, contactOnly: entry.contactOnly };

  if (['yuigahama', 'zaimokuza-beach', 'katase-east-beach', 'katase-west-beach'].includes(spot.slug)) {
    const fujisawa = spot.slug.startsWith('katase');
    const city = fujisawa ? ['藤沢市', 'Fujisawa', '藤澤市'] : ['鎌倉市', 'Kamakura', '鎌倉市'];
    const party = { ja: '神奈川県藤沢土木事務所・' + city[0], en: 'Kanagawa Prefecture and the City of ' + city[1], zh: '神奈川縣與' + city[2] }[lang];
    const text = {
      ja: `砂浜は神奈川県藤沢土木事務所の管理区域にあり、夏の海水浴場は${city[0]}が開設します。`,
      en: `Kanagawa Prefecture’s Fujisawa Public Works Office manages the coast. The City of ${city[1]} opens the seasonal bathing area.`,
      zh: `海岸屬神奈川縣藤澤土木事務所的管理範圍，夏季海水浴場由${city[2]}開設。`,
    }[lang];
    return { party, text, source: coastOffice };
  }

  const affiliate = {
    kokuzodo: { ja: '成就院', en: 'Jojuin Temple', zh: '成就院' },
    'moto-hachiman': { ja: '鶴岡八幡宮', en: 'Tsurugaoka Hachimangu', zh: '鶴岡八幡宮' },
  }[spot.slug];
  const party = affiliate?.[lang] ?? spot.name[lang];
  const text = affiliate ? {
    ja: `${spot.name.ja}は${affiliate.ja}ゆかりの参拝施設です。見学は現地の公開範囲に沿って回ります。`,
    en: `${spot.name.en} is a place of worship affiliated with ${affiliate.en}. Follow the visitor route marked on site.`,
    zh: `${spot.name.zh}是與${affiliate.zh}相連的參拜場所。到訪時可沿現場標示的開放區域參觀。`,
  }[lang] : {
    ja: `${party}が参拝の受け入れを行っています。公開区域や授与・拝観の案内は現地の掲示をご覧ください。`,
    en: `${party} welcomes worshippers and visitors. Follow the notices at the entrance for access to the grounds and visitor services.`,
    zh: `${party}自行接待參拜者與訪客。開放範圍及參觀服務請留意入口公告。`,
  }[lang];
  return { party, text, source: spot.source };
}
