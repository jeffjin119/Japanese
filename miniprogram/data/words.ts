import { Word, LevelInfo } from '../utils/types';

export const levelList: LevelInfo[] = [
  {
    id: 'N5',
    name: 'N5级',
    totalWords: 100,
    description: '入门基础词汇',
    color: '#4facfe'
  },
  {
    id: 'N4',
    name: 'N4级',
    totalWords: 180,
    description: '初级进阶词汇',
    color: '#43e97b'
  },
  {
    id: 'N3',
    name: 'N3级',
    totalWords: 300,
    description: '中级词汇',
    color: '#fa709a'
  },
  {
    id: 'N2',
    name: 'N2级',
    totalWords: 400,
    description: '中高级词汇',
    color: '#f093fb'
  },
  {
    id: 'N1',
    name: 'N1级',
    totalWords: 500,
    description: '高级词汇',
    color: '#ff9a9e'
  }
];

export const n5Words: Word[] = [
  {
    id: 'n5-001',
    word: '日',
    reading: 'ひ',
    meaning: '太阳，日子',
    level: 'N5',
    example: '今日はいい日です',
    exampleMeaning: '今天是美好的一天'
  },
  {
    id: 'n5-002',
    word: '月',
    reading: 'つき',
    meaning: '月亮',
    level: 'N5',
    example: '月はきれいです',
    exampleMeaning: '月亮很美'
  },
  {
    id: 'n5-003',
    word: '火',
    reading: 'ひ',
    meaning: '火',
    level: 'N5',
    example: '火事 注意',
    exampleMeaning: '注意火灾'
  },
  {
    id: 'n5-004',
    word: '水',
    reading: 'みず',
    meaning: '水',
    level: 'N5',
    example: '水を飲む',
    exampleMeaning: '喝水'
  },
  {
    id: 'n5-005',
    word: '木',
    reading: 'き',
    meaning: '树，木材',
    level: 'N5',
    example: '木を切る',
    exampleMeaning: '砍树'
  },
  {
    id: 'n5-006',
    word: '金',
    reading: 'かね',
    meaning: '金钱，铁',
    level: 'N5',
    example: 'お金がありません',
    exampleMeaning: '没有钱'
  },
  {
    id: 'n5-007',
    word: '土',
    reading: 'つち',
    meaning: '土地，泥土',
    level: 'N5',
    example: '土を掘る',
    exampleMeaning: '挖土'
  },
  {
    id: 'n5-008',
    word: '人',
    reading: 'ひと',
    meaning: '人',
    level: 'N5',
    example: '人は何人ですか',
    exampleMeaning: '有多少人'
  },
  {
    id: 'n5-009',
    word: '男',
    reading: 'おとこ',
    meaning: '男人',
    level: 'N5',
    example: 'あの人は男です',
    exampleMeaning: '那个人是男人'
  },
  {
    id: 'n5-010',
    word: '女',
    reading: 'おんな',
    meaning: '女人',
    level: 'N5',
    example: '彼女は女です',
    exampleMeaning: '她是女人'
  },
  {
    id: 'n5-011',
    word: '子',
    reading: 'こ',
    meaning: '孩子',
    level: 'N5',
    example: '子供が好きです',
    exampleMeaning: '喜欢孩子'
  },
  {
    id: 'n5-012',
    word: '山',
    reading: 'やま',
    meaning: '山',
    level: 'N5',
    example: '山に登る',
    exampleMeaning: '登山'
  },
  {
    id: 'n5-013',
    word: '川',
    reading: 'かわ',
    meaning: '河流',
    level: 'N5',
    example: '川で泳ぐ',
    exampleMeaning: '在河里游泳'
  },
  {
    id: 'n5-014',
    word: '海',
    reading: 'うみ',
    meaning: '大海',
    level: 'N5',
    example: '海は広い',
    exampleMeaning: '大海很宽阔'
  },
  {
    id: 'n5-015',
    word: '花',
    reading: 'はな',
    meaning: '花',
    level: 'N5',
    example: '花が欲しい',
    exampleMeaning: '想要花'
  },
  {
    id: 'n5-016',
    word: '犬',
    reading: 'いぬ',
    meaning: '狗',
    level: 'N5',
    example: '犬を飼う',
    exampleMeaning: '养狗'
  },
  {
    id: 'n5-017',
    word: '猫',
    reading: 'ねこ',
    meaning: '猫',
    level: 'N5',
    example: '猫が好き',
    exampleMeaning: '喜欢猫'
  },
  {
    id: 'n5-018',
    word: '鳥',
    reading: 'とり',
    meaning: '鸟',
    level: 'N5',
    example: '鳥が飛ぶ',
    exampleMeaning: '鸟在飞'
  },
  {
    id: 'n5-019',
    word: '魚',
    reading: 'さかな',
    meaning: '鱼',
    level: 'N5',
    example: '魚を食べる',
    exampleMeaning: '吃鱼'
  },
  {
    id: 'n5-020',
    word: '本',
    reading: 'ほん',
    meaning: '书',
    level: 'N5',
    example: '本を読む',
    exampleMeaning: '读书'
  },
  {
    id: 'n5-021',
    word: '学校',
    reading: 'がっこう',
    meaning: '学校',
    level: 'N5',
    example: '学校に行く',
    exampleMeaning: '去学校'
  },
  {
    id: 'n5-022',
    word: '先生',
    reading: 'せんせい',
    meaning: '老师',
    level: 'N5',
    example: '先生您好',
    exampleMeaning: '老师您好'
  },
  {
    id: 'n5-023',
    word: '学生',
    reading: 'がくせい',
    meaning: '学生',
    level: 'N5',
    example: '私は学生です',
    exampleMeaning: '我是学生'
  },
  {
    id: 'n5-024',
    word: '友',
    reading: 'とも',
    meaning: '朋友',
    level: 'N5',
    example: '友達と遊ぶ',
    exampleMeaning: '和朋友玩'
  },
  {
    id: 'n5-025',
    word: '家族',
    reading: 'かぞく',
    meaning: '家人，家族',
    level: 'N5',
    example: '家族は何人ですか',
    exampleMeaning: '家里有几口人'
  },
  {
    id: 'n5-026',
    word: '父',
    reading: 'ちち',
    meaning: '父亲',
    level: 'N5',
    example: '父は仕事をしています',
    exampleMeaning: '父亲在工作'
  },
  {
    id: 'n5-027',
    word: '母',
    reading: 'はは',
    meaning: '母亲',
    level: 'N5',
    example: '母は料理が上手です',
    exampleMeaning: '妈妈很会做饭'
  },
  {
    id: 'n5-028',
    word: '兄',
    reading: 'あに',
    meaning: '哥哥',
    level: 'N5',
    example: '兄は大学生です',
    exampleMeaning: '哥哥是大学生'
  },
  {
    id: 'n5-029',
    word: '姉',
    reading: 'あね',
    meaning: '姐姐',
    level: 'N5',
    example: '姉は先生です',
    exampleMeaning: '姐姐是老师'
  },
  {
    id: 'n5-030',
    word: '弟',
    reading: 'おとうと',
    meaning: '弟弟',
    level: 'N5',
    example: '弟は小学生です',
    exampleMeaning: '弟弟是小学生'
  },
  {
    id: 'n5-031',
    word: '妹',
    reading: 'いもうと',
    meaning: '妹妹',
    level: 'N5',
    example: '妹は可愛いです',
    exampleMeaning: '妹妹很可爱'
  },
  {
    id: 'n5-032',
    word: '家',
    reading: 'いえ',
    meaning: '家',
    level: 'N5',
    example: '家に帰る',
    exampleMeaning: '回家'
  },
  {
    id: 'n5-033',
    word: '部屋',
    reading: 'へや',
    meaning: '房间',
    level: 'N5',
    example: '部屋を掃除する',
    exampleMeaning: '打扫房间'
  },
  {
    id: 'n5-034',
    word: '車',
    reading: 'くるま',
    meaning: '汽车',
    level: 'N5',
    example: '車で会社に通勤する',
    exampleMeaning: '开车上班'
  },
  {
    id: 'n5-035',
    word: '電車',
    reading: 'でんしゃ',
    meaning: '电车',
    level: 'N5',
    example: '電車で行く',
    exampleMeaning: '坐电车去'
  },
  {
    id: 'n5-036',
    word: '駅',
    reading: 'えき',
    meaning: '车站',
    level: 'N5',
    example: '駅はどこですか',
    exampleMeaning: '车站在哪里'
  },
  {
    id: 'n5-037',
    word: '空港',
    reading: 'くうこう',
    meaning: '机场',
    level: 'N5',
    example: '空港で待つ',
    exampleMeaning: '在机场等待'
  },
  {
    id: 'n5-038',
    word: '電話',
    reading: 'でんわ',
    meaning: '电话',
    level: 'N5',
    example: '電話をかける',
    exampleMeaning: '打电话'
  },
  {
    id: 'n5-039',
    word: '時計',
    reading: 'とけい',
    meaning: '时钟，手表',
    level: 'N5',
    example: '時計を見る',
    exampleMeaning: '看表'
  },
  {
    id: 'n5-040',
    word: '朝',
    reading: 'あさ',
    meaning: '早上',
    level: 'N5',
    example: '朝早く起きる',
    exampleMeaning: '早上早起'
  },
  {
    id: 'n5-041',
    word: '昼',
    reading: 'ひる',
    meaning: '白天，中午',
    level: 'N5',
    example: '昼ごはんを食べる',
    exampleMeaning: '吃午饭'
  },
  {
    id: 'n5-042',
    word: '夜',
    reading: 'よる',
    meaning: '晚上，夜里',
    level: 'N5',
    example: '夜更かしする',
    exampleMeaning: '熬夜'
  },
  {
    id: 'n5-043',
    word: '今日',
    reading: 'きょう',
    meaning: '今天',
    level: 'N5',
    example: '今日は晴天です',
    exampleMeaning: '今天是晴天'
  },
  {
    id: 'n5-044',
    word: '明日',
    reading: 'あした',
    meaning: '明天',
    level: 'N5',
    example: '明日また来ます',
    exampleMeaning: '明天再来'
  },
  {
    id: 'n5-045',
    word: '昨日',
    reading: 'きのう',
    meaning: '昨天',
    level: 'N5',
    example: '昨日は楽しかった',
    exampleMeaning: '昨天很开心'
  },
  {
    id: 'n5-046',
    word: '一',
    reading: 'いち',
    meaning: '一',
    level: 'N5',
    example: '一つ',
    exampleMeaning: '一个'
  },
  {
    id: 'n5-047',
    word: '二',
    reading: 'に',
    meaning: '二',
    level: 'N5',
    example: '二つ',
    exampleMeaning: '两个'
  },
  {
    id: 'n5-048',
    word: '三',
    reading: 'さん',
    meaning: '三',
    level: 'N5',
    example: '三人',
    exampleMeaning: '三个人'
  },
  {
    id: 'n5-049',
    word: '四',
    reading: 'よん/し',
    meaning: '四',
    level: 'N5',
    example: '四つ',
    exampleMeaning: '四个'
  },
  {
    id: 'n5-050',
    word: '五',
    reading: 'ご',
    meaning: '五',
    level: 'N5',
    example: '五分',
    exampleMeaning: '五分钟'
  },
  {
    id: 'n5-051',
    word: '六',
    reading: 'ろく',
    meaning: '六',
    level: 'N5',
    example: '六時',
    exampleMeaning: '六点'
  },
  {
    id: 'n5-052',
    word: '七',
    reading: 'なな/しち',
    meaning: '七',
    level: 'N5',
    example: '七日',
    exampleMeaning: '七号'
  },
  {
    id: 'n5-053',
    word: '八',
    reading: 'はち',
    meaning: '八',
    level: 'N5',
    example: '八月',
    exampleMeaning: '八月'
  },
  {
    id: 'n5-054',
    word: '九',
    reading: 'きゅう/く',
    meaning: '九',
    level: 'N5',
    example: '九時',
    exampleMeaning: '九点'
  },
  {
    id: 'n5-055',
    word: '十',
    reading: 'じゅう',
    meaning: '十',
    level: 'N5',
    example: '十歳',
    exampleMeaning: '十岁'
  },
  {
    id: 'n5-056',
    word: '百',
    reading: 'ひゃく',
    meaning: '百',
    level: 'N5',
    example: '百円',
    exampleMeaning: '一百日元'
  },
  {
    id: 'n5-057',
    word: '千',
    reading: 'せん',
    meaning: '千',
    level: 'N5',
    example: '千円',
    exampleMeaning: '一千日元'
  },
  {
    id: 'n5-058',
    word: '万',
    reading: 'まん',
    meaning: '万',
    level: 'N5',
    example: '一万円',
    exampleMeaning: '一万日元'
  },
  {
    id: 'n5-059',
    word: '食べる',
    reading: 'たべる',
    meaning: '吃',
    level: 'N5',
    example: '朝ごはんを食べる',
    exampleMeaning: '吃早餐'
  },
  {
    id: 'n5-060',
    word: '飲む',
    reading: 'のむ',
    meaning: '喝',
    level: 'N5',
    example: '水を飲む',
    exampleMeaning: '喝水'
  },
  {
    id: 'n5-061',
    word: '行く',
    reading: 'いく',
    meaning: '去',
    level: 'N5',
    example: '学校に行く',
    exampleMeaning: '去学校'
  },
  {
    id: 'n5-062',
    word: '来る',
    reading: 'くる',
    meaning: '来',
    level: 'N5',
    example: 'ここに中来る',
    exampleMeaning: '来这里'
  },
  {
    id: 'n5-063',
    word: '帰る',
    reading: 'かえる',
    meaning: '回来，回去',
    level: 'N5',
    example: '家に帰る',
    exampleMeaning: '回家'
  },
  {
    id: 'n5-064',
    word: '見る',
    reading: 'みる',
    meaning: '看',
    level: 'N5',
    example: 'テレビを見る',
    exampleMeaning: '看电视'
  },
  {
    id: 'n5-065',
    word: '聞く',
    reading: 'きく',
    meaning: '听，问',
    level: 'N5',
    example: '音楽を聞く',
    exampleMeaning: '听音乐'
  },
  {
    id: 'n5-066',
    word: '話す',
    reading: 'はなす',
    meaning: '说',
    level: 'N5',
    example: '日本語を話す',
    exampleMeaning: '说日语'
  },
  {
    id: 'n5-067',
    word: '書く',
    reading: 'かく',
    meaning: '写',
    level: 'N5',
    example: '手紙を書く',
    exampleMeaning: '写信'
  },
  {
    id: 'n5-068',
    word: '読む',
    reading: 'よむ',
    meaning: '读',
    level: 'N5',
    example: '本を読む',
    exampleMeaning: '读书'
  },
  {
    id: 'n5-069',
    word: '買う',
    reading: 'かう',
    meaning: '买',
    level: 'N5',
    example: '野菜を買う',
    exampleMeaning: '买菜'
  },
  {
    id: 'n5-070',
    word: '寝る',
    reading: 'ねる',
    meaning: '睡觉',
    level: 'N5',
    example: '早く寝る',
    exampleMeaning: '早点睡'
  },
  {
    id: 'n5-071',
    word: '起きる',
    reading: 'おきる',
    meaning: '起床',
    level: 'N5',
    example: '六時に起きる',
    exampleMeaning: '六点起床'
  },
  {
    id: 'n5-072',
    word: '働く',
    reading: 'はたらく',
    meaning: '工作，劳动',
    level: 'N5',
    example: '毎日働く',
    exampleMeaning: '每天工作'
  },
  {
    id: 'n5-073',
    word: 'する',
    reading: 'する',
    meaning: '做，干',
    level: 'N5',
    example: '勉強する',
    exampleMeaning: '学习'
  },
  {
    id: 'n5-074',
    word: 'ある',
    reading: 'ある',
    meaning: '有，存在',
    level: 'N5',
    example: '机の上に本がある',
    exampleMeaning: '桌上有书'
  },
  {
    id: 'n5-075',
    word: 'いる',
    reading: 'いる',
    meaning: '在，有',
    level: 'N5',
    example: '部屋に猫がいる',
    exampleMeaning: '房间里有猫'
  },
  {
    id: 'n5-076',
    word: 'いい',
    reading: 'いい',
    meaning: '好',
    level: 'N5',
    example: 'それはいい',
    exampleMeaning: '那很好'
  },
  {
    id: 'n5-077',
    word: '悪い',
    reading: 'わるい',
    meaning: '坏',
    level: 'N5',
    example: '天気が悪い',
    exampleMeaning: '天气不好'
  },
  {
    id: 'n5-078',
    word: '大きい',
    reading: 'おおきい',
    meaning: '大',
    level: 'N5',
    example: '大きい家',
    exampleMeaning: '大的房子'
  },
  {
    id: 'n5-079',
    word: '小さい',
    reading: 'ちいさい',
    meaning: '小',
    level: 'N5',
    example: '小さい犬',
    exampleMeaning: '小狗'
  },
  {
    id: 'n5-080',
    word: '新しい',
    reading: 'あたらしい',
    meaning: '新',
    level: 'N5',
    example: '新しい車',
    exampleMeaning: '新车'
  },
  {
    id: 'n5-081',
    word: '古い',
    reading: 'ふるい',
    meaning: '旧，老',
    level: 'N5',
    example: '古い建物',
    exampleMeaning: '老建筑'
  },
  {
    id: 'n5-082',
    word: '高い',
    reading: 'たかい',
    meaning: '高，贵',
    level: 'N5',
    example: '富士山は高い',
    exampleMeaning: '富士山很高'
  },
  {
    id: 'n5-083',
    word: '低い',
    reading: 'ひくい',
    meaning: '低',
    level: 'N5',
    example: '低い声',
    exampleMeaning: '低沉的声音'
  },
  {
    id: 'n5-084',
    word: '長い',
    reading: 'ながい',
    meaning: '长',
    level: 'N5',
    example: '長い時間',
    exampleMeaning: '长时间'
  },
  {
    id: 'n5-085',
    word: '短い',
    reading: 'みじかい',
    meaning: '短',
    level: 'N5',
    example: '短い手紙',
    exampleMeaning: '短封信'
  },
  {
    id: 'n5-086',
    word: '広い',
    reading: 'ひろい',
    meaning: '宽广',
    level: 'N5',
    example: '広い部屋',
    exampleMeaning: '宽敞的房间'
  },
  {
    id: 'n5-087',
    word: '狭い',
    reading: 'せまい',
    meaning: '狭窄',
    level: 'N5',
    example: '狭い道',
    exampleMeaning: '狭窄的路'
  },
  {
    id: 'n5-088',
    word: '早い',
    reading: 'はやい',
    meaning: '快，早',
    level: 'N5',
    example: '早く行く',
    exampleMeaning: '早点去'
  },
  {
    id: 'n5-089',
    word: '遅い',
    reading: 'おそい',
    meaning: '慢，晚',
    level: 'N5',
    example: '遅刻した',
    exampleMeaning: '迟到了'
  },
  {
    id: 'n5-090',
    word: '白い',
    reading: 'しろい',
    meaning: '白色',
    level: 'N5',
    example: '白い雲',
    exampleMeaning: '白云'
  },
  {
    id: 'n5-091',
    word: '黒い',
    reading: 'くろい',
    meaning: '黑色',
    level: 'N5',
    example: '黒い猫',
    exampleMeaning: '黑猫'
  },
  {
    id: 'n5-092',
    word: '赤い',
    reading: 'あかい',
    meaning: '红色',
    level: 'N5',
    example: '赤い花',
    exampleMeaning: '红花'
  },
  {
    id: 'n5-093',
    word: '青い',
    reading: 'あおい',
    meaning: '蓝色',
    level: 'N5',
    example: '青い空',
    exampleMeaning: '蓝天'
  },
  {
    id: 'n5-094',
    word: 'おいしい',
    reading: 'おいしい',
    meaning: '好吃，美味',
    level: 'N5',
    example: 'この料理はおいしい',
    exampleMeaning: '这道菜很好吃'
  },
  {
    id: 'n5-095',
    word: '上手',
    reading: 'じょうず',
    meaning: '擅长，高明',
    level: 'N5',
    example: '日本語が上手です',
    exampleMeaning: '日语很棒'
  },
  {
    id: 'n5-096',
    word: '下手',
    reading: 'へた',
    meaning: '笨拙，不擅长',
    level: 'N5',
    example: '料理が下手です',
    exampleMeaning: '不擅长做饭'
  },
  {
    id: 'n5-097',
    word: '好き',
    reading: 'すき',
    meaning: '喜欢',
    level: 'N5',
    example: '映画が好きです',
    exampleMeaning: '喜欢电影'
  },
  {
    id: 'n5-098',
    word: '嫌い',
    reading: 'きらい',
    meaning: '讨厌',
    level: 'N5',
    example: '運動が嫌いです',
    exampleMeaning: '讨厌运动'
  },
  {
    id: 'n5-099',
    word: '簡単',
    reading: 'かんたん',
    meaning: '简单',
    level: 'N5',
    example: '簡単な問題',
    exampleMeaning: '简单的问题'
  },
  {
    id: 'n5-100',
    word: '難しい',
    reading: 'むずかしい',
    meaning: '难',
    level: 'N5',
    example: 'この文は難しい',
    exampleMeaning: '这句话很难'
  }
];

export function getWordsByLevel(level: string): Word[] {
  return levelList.find(l => l.id === level) ? n5Words.filter(w => w.level === level) : [];
}

export function getAllWords(): Word[] {
  return n5Words;
}
