export type Locale = 'ko' | 'en' | 'zh';

type LocalizedString = Record<Locale, string>;
type LocalizedList = Record<Locale, string[]>;

export const COMPANY = {
  nameKo: '오호바이오',
  nameEn: 'OhooBio',
  established: '2022-10-26',
  businessNumber: '759-8802466',
  address: {
    ko: '경기도 오산시 수목원로 88번길 35 B동 2320호',
    en: '#2320, Bldg B, 35, Sumogwon-ro 88beon-gil, Osan-si, Gyeonggi-do, Korea',
    zh: '韩国京畿道乌山市树木园路88街35号 B栋 2320室',
  } as LocalizedString,
  phone: '031-671-9442',
  email: 'OhooBio@naver.com',
};

export const SHOPPING_CHANNELS = [
  {
    key: 'naver',
    name: { ko: '네이버 스마트스토어', en: 'Naver Smart Store', zh: 'Naver 智能商城' } as LocalizedString,
    url: 'https://smartstore.naver.com/ohoobio',
    color: '#03C75A',
  },
  {
    key: 'coupang',
    name: { ko: '쿠팡', en: 'Coupang', zh: 'Coupang' } as LocalizedString,
    url: 'https://shop.coupang.com/A01356852?platform=p',
    color: '#FF4500',
  },
  {
    key: '11st',
    name: { ko: '11번가', en: '11st', zh: '11街' } as LocalizedString,
    url: 'https://shop.11st.co.kr/stores/1142671?pdpPrdNo=8690058673&deliveryType=01',
    color: '#FF0000',
  },
];

export const SOCIAL_CHANNELS = [
  {
    key: 'blog',
    name: { ko: '네이버 블로그', en: 'Naver Blog', zh: 'Naver 博客' } as LocalizedString,
    url: 'https://blog.naver.com/lc_ohoo',
  },
  {
    key: 'instagram',
    name: { ko: '인스타그램', en: 'Instagram', zh: 'Instagram' } as LocalizedString,
    url: 'https://www.instagram.com/ohooland',
  },
  {
    key: 'youtube',
    name: { ko: '유튜브', en: 'YouTube', zh: 'YouTube' } as LocalizedString,
    url: 'https://www.youtube.com/@ohoobio',
  },
];

export const MEDIA_ARTICLES = [
  { date: '2026-05-28', url: 'https://www.nongmin.com/article/20260528500399' },
  { date: '2026-03-18', url: 'https://www.nongmin.com/article/20260318500699' },
  { date: '2025-02-05', url: 'https://www.nongmin.com/article/20250205500599' },
  { date: '2024-03-20', url: 'https://www.nongmin.com/article/20240320500763' },
];

export const MEDIA_SOURCE = { ko: '농민신문', en: 'Nongmin Newspaper', zh: '农民新闻' } as LocalizedString;

export type ProductCategory = 'control' | 'material';

export interface Product {
  id: string;
  image: string;
  name: LocalizedString;
  nameEn: string;
  category: ProductCategory;
  target: LocalizedString;
  usage?: LocalizedString;
  volume: LocalizedString;
  features: LocalizedList;
  purchaseUrl: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'ostoper',
    image: '/images/products/ostoper.jpg',
    name: { ko: '오스탑퍼', en: 'Ostoper', zh: 'Ostoper' },
    nameEn: 'Ostoper',
    category: 'control',
    target: {
      ko: '고라니, 멧돼지 등 지상 야생동물',
      en: 'Ground wildlife such as water deer and wild boar',
      zh: '河麂、野猪等地面野生动物',
    },
    usage: { ko: '1g/평', en: '1g per 3.3㎡', zh: '1g/坪' },
    volume: { ko: '200g / 500g / 1kg', en: '200g / 500g / 1kg', zh: '200g / 500g / 1kg' },
    features: {
      ko: [
        '스위스 주파수 기술 — 동물 신경계에 직접 작용',
        '냄새·독성 없음 — 인체·환경 완전 무해',
        '비·수분 시 효과 증폭 — 물리적 파동이 수분 매개로 전달',
      ],
      en: [
        'Swiss frequency technology — acts directly on the animal nervous system',
        'Odorless and non-toxic — completely harmless to humans and the environment',
        'Amplified by rain and moisture — physical waves travel through water',
      ],
      zh: [
        '瑞士频率技术 — 直接作用于动物神经系统',
        '无气味无毒性 — 对人体和环境完全无害',
        '遇雨水效果增强 — 物理波动通过水分传导',
      ],
    },
    purchaseUrl: 'https://smartstore.naver.com/ohoobio',
  },
  {
    id: 'ostoper-f',
    image: '/images/products/ostoper-f.jpg',
    name: { ko: '오스탑퍼F', en: 'Ostoper-F', zh: 'Ostoper-F' },
    nameEn: 'Ostoper-F',
    category: 'control',
    target: {
      ko: '심각한 야생동물 피해 지역 (강화형)',
      en: 'Areas with severe wildlife damage (reinforced type)',
      zh: '野生动物危害严重地区（强化型）',
    },
    usage: { ko: '2g/평', en: '2g per 3.3㎡', zh: '2g/坪' },
    volume: { ko: '200g / 500g / 1kg', en: '200g / 500g / 1kg', zh: '200g / 500g / 1kg' },
    features: {
      ko: [
        '오스탑퍼 대비 2배 농도 — 극심한 피해 지역 집중 대응',
        '동일한 안전성 — 무독성, 환경 오염 0%',
        '경작지 전체 + 경계 외곽 15~30cm 살포 권장',
      ],
      en: [
        'Double the concentration of Ostoper — intensive response for severe damage areas',
        'Same safety — non-toxic, 0% environmental pollution',
        'Recommended over the whole field plus 15–30cm beyond the boundary',
      ],
      zh: [
        '浓度为 Ostoper 的 2 倍 — 集中应对严重危害地区',
        '同等安全性 — 无毒、零环境污染',
        '建议全田撒布并向边界外延伸 15~30cm',
      ],
    },
    purchaseUrl: 'https://smartstore.naver.com/ohoobio',
  },
  {
    id: 'okiper',
    image: '/images/products/okiper.jpg',
    name: { ko: '오키퍼', en: 'Okiper', zh: 'Okiper' },
    nameEn: 'Okiper',
    category: 'control',
    target: { ko: '두더지, 지하 설치류', en: 'Moles and underground rodents', zh: '鼹鼠、地下啮齿动物' },
    volume: { ko: '500g', en: '500g', zh: '500g' },
    features: {
      ko: [
        '지하 활동 동물 특화 — 두더지, 쥐, 땅속 해충 기피',
        '토양 내 파동 전달 — 지하 경로를 통한 광범위 방어',
        '2026년 판매량 +385% 성장 (검증된 효과)',
      ],
      en: [
        'Specialized for underground animals — repels moles, rats, and soil pests',
        'Wave transmission through soil — broad defense via underground paths',
        '+385% sales growth in 2026 (proven effectiveness)',
      ],
      zh: [
        '专为地下活动动物设计 — 驱避鼹鼠、老鼠、地下害虫',
        '土壤内波动传导 — 通过地下路径形成大范围防御',
        '2026 年销量增长 +385%（效果已验证）',
      ],
    },
    purchaseUrl: 'https://smartstore.naver.com/ohoobio',
  },
  {
    id: 'ssaestop',
    image: '/images/products/ssaestop.jpg',
    name: { ko: '쌔스탑', en: 'Ssaestop', zh: 'Ssaestop' },
    nameEn: 'Ssaestop',
    category: 'control',
    target: { ko: '까치, 까마귀, 꿩 등 조류', en: 'Birds such as magpies, crows, and pheasants', zh: '喜鹊、乌鸦、野鸡等鸟类' },
    volume: { ko: '100g / 500g', en: '100g / 500g', zh: '100g / 500g' },
    features: {
      ko: [
        '조류 신경계 자극 기피 방식',
        '소용량(100g) 텃밭부터 대용량(500g) 농경지까지',
        '작물 직접 접촉에도 안전한 무독성 성분',
      ],
      en: [
        'Repels birds by stimulating their nervous system',
        'From small gardens (100g) to large farmland (500g)',
        'Non-toxic ingredients safe even on direct contact with crops',
      ],
      zh: [
        '通过刺激鸟类神经系统进行驱避',
        '从小菜园(100g)到大田(500g)',
        '直接接触作物也安全的无毒成分',
      ],
    },
    purchaseUrl: 'https://smartstore.naver.com/ohoobio',
  },
  {
    id: 'baemstop',
    image: '/images/products/baemstop.jpg',
    name: { ko: '뱀스탑', en: 'Baemstop', zh: 'Baemstop' },
    nameEn: 'Baemstop',
    category: 'control',
    target: { ko: '뱀(파충류)', en: 'Snakes (reptiles)', zh: '蛇（爬行动物）' },
    volume: { ko: '1kg', en: '1kg', zh: '1kg' },
    features: {
      ko: [
        '파충류 감각 기관에 작용하는 천연 성분 방식',
        '농촌·전원주택·펜션 등 뱀 출몰 지역 특화',
        '2026년 판매량 +264% 성장',
      ],
      en: [
        'Natural-ingredient approach acting on reptile sensory organs',
        'Specialized for snake-prone areas: farms, country houses, pensions',
        '+264% sales growth in 2026',
      ],
      zh: [
        '采用作用于爬行动物感觉器官的天然成分',
        '专为农村、乡间住宅、民宿等蛇类出没地区设计',
        '2026 年销量增长 +264%',
      ],
    },
    purchaseUrl: 'https://smartstore.naver.com/ohoobio',
  },
  {
    id: 'healthb',
    image: '/images/products/healthb.jpg',
    name: { ko: '헬스B', en: 'Health-B', zh: 'Health-B' },
    nameEn: 'Health-B (Penergetic SoilPlus)',
    category: 'material',
    target: { ko: '토양 노후화·연작장해 농가', en: 'Farms with soil degradation or continuous-cropping issues', zh: '土壤老化、连作障碍农户' },
    volume: { ko: '별도 안내', en: 'Contact for details', zh: '另行说明' },
    features: {
      ko: [
        '유익 토양균(Trichoderma) 포자 형성 +91% 향상',
        '제초제 사용 후 토양 미생물 회복',
        '연 1~2회(봄·가을) 처리로 수개월 효과 지속',
        'EU 기준 적합, 유기농 인증 농가 사용 가능 (사전 확인 권장)',
      ],
      en: [
        'Beneficial soil fungi (Trichoderma) spore formation improved by +91%',
        'Restores soil microbes after herbicide use',
        'Lasts for months with 1–2 applications per year (spring/autumn)',
        'EU-compliant, usable on certified organic farms (prior confirmation advised)',
      ],
      zh: [
        '有益土壤菌(木霉)孢子形成提升 +91%',
        '除草剂使用后恢复土壤微生物',
        '每年处理 1~2 次(春/秋)，效果可持续数月',
        '符合欧盟标准，有机认证农户可用(建议事先确认)',
      ],
    },
    purchaseUrl: 'https://smartstore.naver.com/ohoobio',
  },
  {
    id: 'healthp',
    image: '/images/products/healthp.jpg',
    name: { ko: '헬스P', en: 'Health-P', zh: 'Health-P' },
    nameEn: 'Health-P (Penergetic FieldSTIM)',
    category: 'material',
    target: { ko: '폭염·가뭄 피해 농가', en: 'Farms affected by heat waves and drought', zh: '高温、干旱受灾农户' },
    volume: { ko: '별도 안내', en: 'Contact for details', zh: '另行说明' },
    features: {
      ko: [
        '폭염·가뭄 스트레스 상황 식물 생존율 및 수확량 개선',
        'EU 기준 적합, 스위스 공인 인증 제품',
        '아이·반려동물 있는 밭에서도 사용 가능 (독성 0%)',
        '⚠️ 오스탑퍼와 혼합 사용 절대 금지, 별도 사용',
      ],
      en: [
        'Improves plant survival and yield under heat/drought stress',
        'EU-compliant, officially certified Swiss product',
        'Usable even on fields with children and pets (0% toxicity)',
        '⚠️ Never mix with Ostoper — use separately',
      ],
      zh: [
        '改善高温、干旱胁迫下植物的存活率和产量',
        '符合欧盟标准，瑞士官方认证产品',
        '有儿童、宠物的田地也可使用(零毒性)',
        '⚠️ 严禁与 Ostoper 混用，须单独使用',
      ],
    },
    purchaseUrl: 'https://smartstore.naver.com/ohoobio',
  },
];

export const CASE_STUDIES = [
  {
    id: 1,
    region: { ko: '경기도 일대', en: 'Gyeonggi-do area', zh: '京畿道一带' } as LocalizedString,
    crop: { ko: '고추 농가', en: 'Pepper farm', zh: '辣椒农户' } as LocalizedString,
    problem: { ko: '고라니 반복 피해, 수확량 40% 감소', en: 'Repeated water deer damage, 40% yield loss', zh: '河麂反复危害，产量下降 40%' } as LocalizedString,
    product: 'Ostoper-F',
    result: { ko: '적용 3주 후 야생동물 피해 제로', en: 'Zero wildlife damage 3 weeks after application', zh: '使用 3 周后野生动物危害归零' } as LocalizedString,
  },
  {
    id: 2,
    region: { ko: '충청도 일대', en: 'Chungcheong-do area', zh: '忠清道一带' } as LocalizedString,
    crop: { ko: '무화과 과수원', en: 'Fig orchard', zh: '无花果果园' } as LocalizedString,
    problem: { ko: '멧돼지 출몰로 과실 피해', en: 'Fruit damage from wild boar', zh: '野猪出没造成果实损害' } as LocalizedString,
    product: 'Ostoper + Ostoper-F',
    result: { ko: '경작지 전체 살포 후 멧돼지 접근 차단 성공', en: 'Wild boar access blocked after whole-field application', zh: '全田撒布后成功阻止野猪靠近' } as LocalizedString,
  },
  {
    id: 3,
    region: { ko: '강원도 일대', en: 'Gangwon-do area', zh: '江原道一带' } as LocalizedString,
    crop: { ko: '전원주택 정원', en: 'Country house garden', zh: '乡间住宅庭院' } as LocalizedString,
    problem: { ko: '뱀 출몰 반복', en: 'Repeated snake appearances', zh: '蛇类反复出没' } as LocalizedString,
    product: 'Baemstop',
    result: { ko: '살포 후 뱀 출몰 0건', en: 'Zero snake appearances after application', zh: '撒布后蛇类出没 0 次' } as LocalizedString,
  },
  {
    id: 4,
    region: { ko: '경상도 일대', en: 'Gyeongsang-do area', zh: '庆尚道一带' } as LocalizedString,
    crop: { ko: '인삼·약초 밭', en: 'Ginseng/herb field', zh: '人参、药草田' } as LocalizedString,
    problem: { ko: '두더지 피해로 뿌리 손상', en: 'Root damage from moles', zh: '鼹鼠危害导致根部受损' } as LocalizedString,
    product: 'Okiper',
    result: { ko: '두더지 활동 중단, 인삼 생육 정상화', en: 'Mole activity stopped, ginseng growth normalized', zh: '鼹鼠活动停止，人参生长恢复正常' } as LocalizedString,
  },
];
