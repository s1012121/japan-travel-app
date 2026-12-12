import {
  BookOpen,
  Check,
  Compass,
  ExternalLink,
  Luggage,
  Maximize2,
  Plane,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  Star,
  Trash2,
  Volume2,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

const CATEGORIES = [
  { id: 'all', label: '全部詞彙', emoji: '📚' },
  { id: 'dishes', label: '必吃美食(有圖)', emoji: '🍜' },
  { id: 'cafe', label: '抹茶飲料(有圖)', emoji: '🍵' },
  { id: 'konbini', label: '超商結帳必聽', emoji: '🏪' },
  { id: 'pronouns', label: '禮貌敬語口語', emoji: '🙇' },
  { id: 'numbers', label: '數字與日圓', emoji: '🔢' },
  { id: 'basic', label: '基本救急', emoji: '👋' },
  { id: 'places', label: '入門地點', emoji: '⛩️' },
  { id: 'spices', label: '客製化忌口', emoji: '🥢' },
  { id: 'food', label: '餐廳點餐結帳', emoji: '🍣' },
  { id: 'transport', label: '電車與交通', emoji: '🚄' },
  { id: 'shop', label: '購物退稅飯店', emoji: '🛍️' },
]

const INITIAL_WORDS = [
  // 🍜 必吃美食（含實拍圖片）
  {
    id: 'jd1',
    category: 'dishes',
    zh: '日式拉麵',
    ja: 'ラーメン',
    kana: 'らーめん',
    roman: 'Rāmen',
    homophone: '拉 麵',
    toneTip: '豚骨叫 Tonkotsu（東空茲）、醬油叫 Shōyu（修由）',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Soy_ramen.jpg?width=600',
  },
  {
    id: 'jd2',
    category: 'dishes',
    zh: '綜合壽司拼盤',
    ja: 'お寿司盛り合わせ',
    kana: 'おすし もりあわせ',
    roman: 'Osushi Moriawase',
    homophone: '歐 蘇 西 摸 哩 阿 哇 塞',
    toneTip: '迴轉壽司或築地市場點綜合盤最省事',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sushi_platter.jpg?width=600',
  },
  {
    id: 'jd3',
    category: 'dishes',
    zh: '炸天婦羅定食',
    ja: '天ぷら定食',
    kana: 'てんぷら ていしょく',
    roman: 'Tempura Teishoku',
    homophone: '天 普 拉 踢 修 庫',
    toneTip: 'Teishoku（定食）代表附白飯、味噌湯與小菜的套餐',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tempura.jpg?width=600',
  },
  {
    id: 'jd4',
    category: 'dishes',
    zh: '章魚燒（大阪必吃）',
    ja: 'たこ焼き',
    kana: 'たこやき',
    roman: 'Takoyaki',
    homophone: '他 扣 呀 踢',
    toneTip: '現烤內餡超燙！加蔥花叫 Negi-mayo（捏gi美乃滋）',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/TAKOYAKI_(17069188).jpg?width=600',
  },
  {
    id: 'jd5',
    category: 'dishes',
    zh: '大阪燒 / 廣島燒',
    ja: 'お好み焼き',
    kana: 'おこのみやき',
    roman: 'Okonomiyaki',
    homophone: '歐 扣 摸 咪 呀 踢',
    toneTip: '豬肉花枝綜合口味叫 Mix（ミックス）',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Hiroshima_yaki_by_woinary_at_the_food_court_in_Hiroshima_Airport.jpg?width=600',
  },
  {
    id: 'jd6',
    category: 'dishes',
    zh: '日式牛丼（牛肉蓋飯）',
    ja: '牛丼',
    kana: 'ぎゅうどん',
    roman: 'Gyūdon',
    homophone: 'Gi-u 洞',
    toneTip: '中碗叫 Namimori（並盛）、大碗叫 Ōmori（大盛）',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Mid-size_Gyudon_at_Sukiya,_CapitaMall_Taiyanggong_(20201021140649).jpg?width=600',
  },
  {
    id: 'jd7',
    category: 'dishes',
    zh: '炸豬排飯 / 豬排丼',
    ja: 'カツ丼',
    kana: 'かつどん',
    roman: 'Katsudon',
    homophone: '卡 茲 洞',
    toneTip: '里肌肉叫 Rōsu（ロース）、腰內肉較嫩叫 Hire（ヒレ）',
  },
  {
    id: 'jd8',
    category: 'dishes',
    zh: '日式烤雞肉串（居酒屋必點）',
    ja: '焼き鳥',
    kana: 'やきとり',
    roman: 'Yakitori',
    homophone: '呀 踢 偷 哩',
    toneTip: '店員會問醬燒 Tare（他咧）或鹽烤 Shio（西歐）',
  },
  {
    id: 'jd9',
    category: 'dishes',
    zh: '烏龍麵 / 蕎麥麵',
    ja: 'うどん / そば',
    kana: 'うどん / そば',
    roman: 'Udon / Soba',
    homophone: '烏 洞 / 搜 吧',
    toneTip: '熱湯麵叫 Atatakai（溫かい）、冷沾麵叫 Tsumetai（冷たい）',
  },
  {
    id: 'jd10',
    category: 'dishes',
    zh: '炭烤鰻魚飯',
    ja: 'うな重',
    kana: 'うなじゅう',
    roman: 'Unajū',
    homophone: '烏 拿 揪',
    toneTip: '裝在漆器方盒裡的高級鰻魚飯，配山椒粉超香',
  },

  // 🍵 抹茶甜點飲料
  {
    id: 'jc1',
    category: 'cafe',
    zh: '抹茶拿鐵',
    ja: '抹茶ラテ',
    kana: 'まっちゃらて',
    roman: 'Matcha Rate',
    homophone: '媽 恰 拉 踢',
    toneTip: '京都宇治與東京咖啡廳必點，無糖可說 Sugar-free',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Matcha_latte_in_tall_glass.jpg?width=600',
  },
  {
    id: 'jc2',
    category: 'cafe',
    zh: '冰的 / 熱的（點飲料必選）',
    ja: 'アイスで / ホットで',
    kana: 'あいすで / ほっとで',
    roman: 'Aisu de / Hotto de',
    homophone: '愛 蘇 爹 / 吼 偷 爹',
    toneTip: '日本咖啡廳點完品項後一定會問要冰還是熱',
  },
  {
    id: 'jc3',
    category: 'cafe',
    zh: '生啤酒（居酒屋第一杯）',
    ja: '生ビール',
    kana: 'なまびーる',
    roman: 'Nama Bīru',
    homophone: '拿 媽 逼 嚕',
    toneTip: '喊「Nama hitotsu!（拿媽 ヒー偷茲）」就是來一杯生啤',
  },
  {
    id: 'jc4',
    category: 'cafe',
    zh: '冰開水（餐廳免費提供）',
    ja: 'お冷や',
    kana: 'おひや',
    roman: 'Ohiya',
    homophone: '歐 ヒー 呀',
    toneTip: '日本餐廳常稱冰水為 Ohiya，續杯直接說 Ohiya kudasai',
  },
  {
    id: 'jc5',
    category: 'cafe',
    zh: '去冰（不要冰塊）',
    ja: '氷なしで',
    kana: 'こおりなしで',
    roman: 'Kōri Nashi de',
    homophone: '扣 哩 拿 西 爹',
    toneTip: '不喝太冰時跟店員說這句，Nashi 就是「不要」',
  },

  // 🏪 超商結帳必聽（聽懂店員三連問）
  {
    id: 'jk1',
    category: 'konbini',
    zh: '【聽懂店員】需要塑膠袋嗎？',
    ja: 'レジ袋はご利用ですか？',
    kana: 'れじぶくろは ごりようですか',
    roman: 'Rejibukuro wa go-riyō desu ka?',
    homophone: '聽到「Rejibukuro（雷吉布庫洛）」＝問袋子',
    toneTip: '要袋子回「Onegaishimasu」、不用回「Daijōbu desu」',
  },
  {
    id: 'jk2',
    category: 'konbini',
    zh: '【聽懂店員】便當需要加熱嗎？',
    ja: '温めますか？',
    kana: 'あたためますか',
    roman: 'Atatamemasu ka?',
    homophone: '聽到「Atatame（阿他他咩）」＝問加熱',
    toneTip: '超商買便當或炸雞必問！要加熱就點頭說「Hai（嗨）」',
  },
  {
    id: 'jk3',
    category: 'konbini',
    zh: '【聽懂店員】有集點卡嗎？',
    ja: 'ポイントカードはお持ちですか？',
    kana: 'ぽいんとかーどは おもちですか',
    roman: 'Pointo Kādo wa o-mochi desu ka?',
    homophone: '聽到「Pointo Kādo」＝問集點卡',
    toneTip: '觀光客沒有集點卡，直接微笑搖頭說「Daijōbu desu」',
  },
  {
    id: 'jk4',
    category: 'konbini',
    zh: '請給我免洗筷 / 湯匙',
    ja: 'お箸 / スプーンをください',
    kana: 'おはし / すぷーんを ください',
    roman: 'Ohashi / Supūn o kudasai',
    homophone: '歐 哈 西 / 蘇 噴 歐 庫 達 賽',
    toneTip: '買超商便當或布丁需要餐具時主動跟店員拿',
  },
  {
    id: 'jk5',
    category: 'konbini',
    zh: '不用了，沒關係（超商萬用回覆）',
    ja: '大丈夫です',
    kana: 'だいじょうぶです',
    roman: 'Daijōbu desu',
    homophone: '戴 揪 布 爹 蘇',
    toneTip: '不管是問袋子、問集點卡還是問收據，說這句就代表「不用了謝謝」',
  },

  // 🙇 禮貌敬語口語
  {
    id: 'jp1',
    category: 'pronouns',
    zh: '不好意思 / 借過 / 呼叫店員',
    ja: 'すみません',
    kana: 'すみません',
    roman: 'Sumimasen',
    homophone: '蘇 咪 媽 セン（Sen）',
    toneTip: '日本第一名萬用神句！叫服務生、借過、小道歉全靠這句',
  },
  {
    id: 'jp2',
    category: 'pronouns',
    zh: '非常謝謝您',
    ja: 'ありがとうございます',
    kana: 'ありがとうございます',
    roman: 'Arigatō Gozaimasu',
    homophone: '阿 哩 嘎 偷 狗 宰 媽 蘇',
    toneTip: '結帳或店員幫忙後點頭說這句最得體',
  },
  {
    id: 'jp3',
    category: 'pronouns',
    zh: '拜託您了 / 請給我這個',
    ja: 'お願いします',
    kana: 'おねがいします',
    roman: 'Onegaishimasu',
    homophone: '歐 捏 該 西 媽 蘇',
    toneTip: '指著菜單或要袋子時加上這句，禮貌度滿分',
  },
  {
    id: 'jp4',
    category: 'pronouns',
    zh: '非常好吃！',
    ja: 'とても美味しいです',
    kana: 'とても おいしいです',
    roman: 'Totemo Oishii desu',
    homophone: '偷 踢 摸 歐 伊 西 爹 蘇',
    toneTip: '對拉麵店或居酒屋師傅說「Oishii!」，師傅會超開心',
  },
  {
    id: 'jp5',
    category: 'pronouns',
    zh: '對不起（誠懇道歉）',
    ja: 'ごめんなさい',
    kana: 'ごめんなさい',
    roman: 'Gomen nasai',
    homophone: '狗 麵 拿 賽',
    toneTip: '不小心撞到別人時使用',
  },
  {
    id: 'jp6',
    category: 'pronouns',
    zh: '客滿了 / 賣完了（聽懂店員說這句）',
    ja: '満席です / 売り切れです',
    kana: 'まんせきです / うりきれです',
    roman: 'Manseki desu / Urikire desu',
    homophone: '曼 塞 踢（客滿）/ 烏 哩 踢 咧（賣完）',
    toneTip: '餐廳門口看到「満席」代表客滿、「売切」代表售罄',
  },

  // 🔢 數字與日圓
  {
    id: 'jn1',
    category: 'numbers',
    zh: '1（一個 / 一份）',
    ja: '一つ（いち）',
    kana: 'ひとつ',
    roman: 'Hitotsu (Ichi)',
    homophone: 'ヒー 偷 茲（一 踢）',
    toneTip: '點餐數量說「Hitotsu（一份）」最自然',
  },
  {
    id: 'jn2',
    category: 'numbers',
    zh: '2（兩個 / 兩份）',
    ja: '二つ（に）',
    kana: 'ふたつ',
    roman: 'Futatsu (Ni)',
    homophone: '夫 他 茲（尼）',
    toneTip: '兩份餐點說「Futatsu（夫他茲）」',
  },
  {
    id: 'jn3',
    category: 'numbers',
    zh: '3（三個 / 三份）',
    ja: '三つ（さん）',
    kana: 'みっつ',
    roman: 'Mittsu (San)',
    homophone: '咪 茲（三）',
    toneTip: '三個人進餐廳比三根手指說「San-nin（三人）」',
  },
  {
    id: 'jn4',
    category: 'numbers',
    zh: '4（四）',
    ja: '四（よん）',
    kana: 'よん',
    roman: 'Yon',
    homophone: '永（Yon）',
    toneTip: '日常報數或算錢常念 Yon（避免與死同音）',
  },
  {
    id: 'jn5',
    category: 'numbers',
    zh: '5（五）',
    ja: '五（ご）',
    kana: 'ご',
    roman: 'Go',
    homophone: '狗',
    toneTip: '五百日圓硬幣就是 Go-hyaku-en',
  },
  {
    id: 'jn6',
    category: 'numbers',
    zh: '6（六）',
    ja: '六（ろく）',
    kana: 'ろく',
    roman: 'Roku',
    homophone: '洛 庫',
    toneTip: '平穩短音',
  },
  {
    id: 'jn7',
    category: 'numbers',
    zh: '7（七）',
    ja: '七（なな）',
    kana: 'なな',
    roman: 'Nana',
    homophone: '拿 拿',
    toneTip: '報時間或價錢常念 Nana',
  },
  {
    id: 'jn8',
    category: 'numbers',
    zh: '8（八）',
    ja: '八（はち）',
    kana: 'はち',
    roman: 'Hachi',
    homophone: '哈 踢',
    toneTip: '澀谷忠犬八公就叫 Hachikō',
  },
  {
    id: 'jn9',
    category: 'numbers',
    zh: '9（九）',
    ja: '九（きゅう）',
    kana: 'きゅう',
    roman: 'Kyū',
    homophone: 'Q',
    toneTip: '跟英文字母 Q 發音幾乎一樣',
  },
  {
    id: 'jn10',
    category: 'numbers',
    zh: '10（十）',
    ja: '十（じゅう）',
    kana: 'じゅう',
    roman: 'Jū',
    homophone: '揪',
    toneTip: '十日圓硬幣是 Jū-en',
  },
  {
    id: 'jn11',
    category: 'numbers',
    zh: '百 / 千 / 萬（日圓金額單位）',
    ja: '百 / 千 / 一万',
    kana: 'ひゃく / せん / いちまん',
    roman: 'Hyaku / Sen / Ichiman',
    homophone: '햐(Hya)庫 / セン(Sen) / 一 踢 曼',
    toneTip: '1,000 日圓是 Sen-en、10,000 日圓是 Ichiman-en（約台幣 2,100 元）',
  },

  // 👋 基本救急
  {
    id: 'jb1',
    category: 'basic',
    zh: '你好（白天問候）',
    ja: 'こんにちは',
    kana: 'こんにちは',
    roman: 'Konnichiwa',
    homophone: '空 尼 踢 哇',
    toneTip: '上午 10 點到傍晚前見面萬用問候語',
  },
  {
    id: 'jb2',
    category: 'basic',
    zh: '晚上好',
    ja: 'こんばんは',
    kana: 'こんばんは',
    roman: 'Konbanwa',
    homophone: '空 邦 哇',
    toneTip: '天黑後進居酒屋或飯店櫃檯時說這句',
  },
  {
    id: 'jb3',
    category: 'basic',
    zh: '這個多少錢？',
    ja: 'これはいくらですか？',
    kana: 'これは いくらですか',
    roman: 'Kore wa ikura desu ka?',
    homophone: '扣 咧 哇 一 庫 拉 爹 蘇 卡',
    toneTip: '指著商品問價錢，店員通常會按計算機給你看',
  },
  {
    id: 'jb4',
    category: 'basic',
    zh: '我聽不懂日文',
    ja: '日本語が分かりません',
    kana: 'にほんごが わかりません',
    roman: 'Nihongo ga wakarimasen',
    homophone: '尼 紅 狗 嘎 哇 卡 哩 媽 セン',
    toneTip: '店員連珠炮講日文時微笑說這句，對方就會改比手畫腳或拿翻譯機',
  },
  {
    id: 'jb5',
    category: 'basic',
    zh: '廁所在哪裡？',
    ja: 'トイレはどこですか？',
    kana: 'といれは どこですか',
    roman: 'Toire wa doko desu ka?',
    homophone: '偷 伊 咧 哇 兜 扣 爹 蘇 卡',
    toneTip: '車站或百貨公司找洗手間必備',
  },
  {
    id: 'jb6',
    category: 'basic',
    zh: '可以幫我拍張照嗎？',
    ja: '写真を撮ってもいいですか？',
    kana: 'しゃしんを とっても いいですか',
    roman: 'Shashin o totte mo ii desu ka?',
    homophone: '夏 新 歐 偷 踢 摸 伊 爹 蘇 卡',
    toneTip: '在神社鳥居或晴空塔前請路人幫忙拍照超禮貌',
  },

  // ⛩️ 入門地點
  {
    id: 'jpl1',
    category: 'places',
    zh: '車站',
    ja: '駅',
    kana: 'えき',
    roman: 'Eki',
    homophone: '欸 踢',
    toneTip: '例如新宿站叫 Shinjuku-eki（新宿駅）',
  },
  {
    id: 'jpl2',
    category: 'places',
    zh: '便利商店',
    ja: 'コンビニ',
    kana: 'こんびに',
    roman: 'Konbini',
    homophone: '空 逼 尼',
    toneTip: '日本 7-11、Lawson、FamilyMart 統稱 Konbini',
  },
  {
    id: 'jpl3',
    category: 'places',
    zh: '藥妝店',
    ja: 'ドラッグストア',
    kana: 'どらっぐすとあ',
    roman: 'Doraggu Sutoa',
    homophone: '多 拉 姑 蘇 偷 阿',
    toneTip: '松本清、大國藥妝都屬於這類，結帳記得帶護照辦退稅',
  },
  {
    id: 'jpl4',
    category: 'places',
    zh: '飯店 / 機場',
    ja: 'ホテル / 空港',
    kana: 'ほてる / くうこう',
    roman: 'Hoteru / Kūkō',
    homophone: '吼 踢 嚕 / 庫 扣',
    toneTip: '跟計程車司機報目的地時使用',
  },

  // 🥢 客製化忌口
  {
    id: 'jsp1',
    category: 'spices',
    zh: '不要芥末（吃壽司必備！）',
    ja: 'わさび抜きで',
    kana: 'わさびぬきで',
    roman: 'Wasabi Nuki de',
    homophone: '哇 沙 比 努 踢 爹',
    toneTip: 'Nuki（抜き）就是「拿掉、不加」，不吃辣必背',
  },
  {
    id: 'jsp2',
    category: 'spices',
    zh: '不要蔥',
    ja: 'ネギ抜きで',
    kana: 'ねぎぬきで',
    roman: 'Negi Nuki de',
    homophone: '捏 Gi 努 踢 爹',
    toneTip: '拉麵或牛丼不想要蔥花時直接說這句',
  },
  {
    id: 'jsp3',
    category: 'spices',
    zh: '不吃辣 / 不要美乃滋',
    ja: '辛くないもの / マヨネーズ抜き',
    kana: 'からくないもの / まよねーずぬき',
    roman: 'Karakunai mono / Mayonēzu nuki',
    homophone: '卡 拉 庫 乃 摸 諾 / 美乃滋 努 踢',
    toneTip: '吃大阪燒或章魚燒不想要美乃滋時很好用',
  },
  {
    id: 'jsp4',
    category: 'spices',
    zh: '請問有推薦的嗎？',
    ja: 'おすすめは何ですか？',
    kana: 'おすすめは なんですか',
    roman: 'Osusume wa nan desu ka?',
    homophone: '歐 蘇 蘇 咩 哇 南 爹 蘇 卡',
    toneTip: '不知道點什麼時問店員招牌菜，Osusume 就是推薦',
  },

  // 🍣 餐廳點餐結帳
  {
    id: 'jf1',
    category: 'food',
    zh: '請給我這個（指菜單點餐）',
    ja: 'これをください',
    kana: 'これを ください',
    roman: 'Kore o kudasai',
    homophone: '扣 咧 歐 庫 達 賽',
    toneTip: '手指菜單圖片再說這句，點餐零失誤',
  },
  {
    id: 'jf2',
    category: 'food',
    zh: '麻煩結帳（買單）',
    ja: 'お会計お願いします',
    kana: 'おかいけい おねがいします',
    roman: 'Okaikei onegaishimasu',
    homophone: '歐 凱 踢 歐 捏 該 西 媽 蘇',
    toneTip: '雙手在胸前比個小叉叉（X）也是日本餐廳示意買單的招牌手勢',
  },
  {
    id: 'jf3',
    category: 'food',
    zh: '可以分開結帳嗎？（各付各的）',
    ja: '別々でお願いします',
    kana: 'べつべつで おねがいします',
    roman: 'Betsu-betsu de onegaishimasu',
    homophone: '北 茲 北 茲 爹 歐 捏 該 西 媽 蘇',
    toneTip: '和朋友或旅伴一起吃飯想各自結帳時超實用',
  },
  {
    id: 'jf4',
    category: 'food',
    zh: '外帶 / 內用',
    ja: 'テイクアウト / 店内で',
    kana: 'ていくあうと / てんないで',
    roman: 'Teikuauto / Tennai de',
    homophone: 'Takeout / 天 乃 爹',
    toneTip: '日本消費稅不同（外帶 8%、內用 10%），買咖啡或麵包必問',
  },
  {
    id: 'jf5',
    category: 'food',
    zh: '請問有中文菜單嗎？',
    ja: '中国語のメニューはありますか？',
    kana: 'ちゅうごくごの めにゅーは ありますか',
    roman: 'Chūgokugo no menyū wa arimasu ka?',
    homophone: '揪 狗 庫 狗 諾 Menu 哇 阿 哩 媽 蘇 卡',
    toneTip: '觀光區餐廳多半備有繁體中文菜單',
  },

  // 🚄 電車與交通
  {
    id: 'jtr1',
    category: 'transport',
    zh: '轉車 / 換乘',
    ja: '乗り換え',
    kana: 'のりかえ',
    roman: 'Norikae',
    homophone: '諾 哩 凱',
    toneTip: '在東京或大阪車站看指標找「乗り換え」就是轉乘方向',
  },
  {
    id: 'jtr2',
    category: 'transport',
    zh: '出口（東口 / 西口 / 中央口）',
    ja: '出口',
    kana: 'でぐち',
    roman: 'Deguchi',
    homophone: '爹 姑 踢',
    toneTip: '日本大站出口超多，出站前先確認 Google 地圖建議走哪個口',
  },
  {
    id: 'jtr3',
    category: 'transport',
    zh: '車票 / 新幹線',
    ja: '切符 / 新幹線',
    kana: 'きっぷ / しんかんせん',
    roman: 'Kippu / Shinkansen',
    homophone: '踢 普 / 新 幹 セン',
    toneTip: '人工售票櫃檯叫「みどりの窓口（綠色窗口）」',
  },

  // 🛍️ 購物退稅飯店
  {
    id: 'jsh1',
    category: 'shop',
    zh: '請問可以退稅嗎？（必背！）',
    ja: '免税できますか？',
    kana: 'めんぜい できますか',
    roman: 'Menzei dekimasu ka?',
    homophone: '麵 賊 爹 踢 媽 蘇 卡',
    toneTip: '未稅滿 5,000 日圓可辦免稅，結帳前先出示護照正本',
  },
  {
    id: 'jsh2',
    category: 'shop',
    zh: '可以刷卡嗎？ / 感應支付',
    ja: 'クレジットカードは使えますか？',
    kana: 'くれじっとかーどは つかえますか',
    roman: 'Kurejitto Kādo wa tsukaemasu ka?',
    homophone: 'Credit Card 哇 茲 凱 媽 蘇 卡',
    toneTip: '刷 Apple Pay 可直接說「タッチ決済で（Touch 結帳）」',
  },
  {
    id: 'jsh3',
    category: 'shop',
    zh: '我要辦理入住（Check-in）',
    ja: 'チェックインをお願いします',
    kana: 'ちぇっくいんを おねがいします',
    roman: 'Chekku-in o onegaishimasu',
    homophone: 'Check-in 歐 歐 捏 該 西 媽 蘇',
    toneTip: '日本飯店辦理入住通常需提供所有入住者護照影印',
  },
  {
    id: 'jsh4',
    category: 'shop',
    zh: '可以寄放行李嗎？',
    ja: '荷物を預かってもらえますか？',
    kana: 'にもつを あずかって もらえますか',
    roman: 'Nimotsu o azukatte moraemasu ka?',
    homophone: '尼 摸 茲 歐 阿 茲 卡 踢 摸 拉 欸 媽 蘇 卡',
    toneTip: '提早到飯店或退房後想繼續逛街時超好用',
  },
]

const PACKING_ITEMS = [
  { id: 'jpk1', icon: '🛂', title: '實體護照正本（購物退稅必隨身帶）', note: '日本免稅規定必須出示實體護照正本，手機照片無法退稅' },
  { id: 'jpk2', icon: '📲', title: 'Visit Japan Web 入境 QR Code', note: '出發前先填好入境審查與海關申報，存好兩張 QR Code 截圖' },
  { id: 'jpk3', icon: '🚇', title: 'iPhone 錢包新增 Suica / ICOCA 交通卡', note: '直接在 iPhone「錢包」加值，搭電車與超商感應秒刷超方便' },
  { id: 'jpk4', icon: '📶', title: '日本 eSIM 或漫遊上網卡', note: '建議選 SoftBank 或 Docomo 線路，地下街與地鐵收訊最穩' },
  { id: 'jpk5', icon: '💳', title: '日本高回饋信用卡 ＋ 少量日圓現鈔', note: '百貨超商全可刷卡，但神社參拜、拉麵投幣機仍需日圓紙鈔與硬幣' },
  { id: 'jpk6', icon: '🔋', title: '行動電源（請務必放隨身登機包）', note: '查電車轉乘與 Google 地圖很耗電，行動電源不可託運' },
  { id: 'jpk7', icon: '👟', title: '日行兩萬步的超好走運動鞋', note: '東京與大阪車站轉乘步行距離長，好穿的鞋最重要' },
  { id: 'jpk8', icon: '🛍️', title: '輕便折疊購物袋與小零錢包', note: '日本塑膠袋全面收費，且百圓、十圓硬幣使用頻率極高' },
]

function SakuraCorner() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -top-2 -right-2 h-24 w-24 text-[#D97B84]/25"
    >
      <path
        d="M84 22C88 30 96 32 104 30C98 38 100 46 106 52C96 52 90 58 88 66C82 58 74 56 66 58C72 50 70 42 64 36C74 36 80 30 84 22Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="85" cy="44" r="3" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M52 16C54 21 59 22 64 21C60 26 61 31 65 34C59 34 55 38 54 43C50 38 45 37 40 38C44 33 43 28 39 24C45 24 49 21 52 16Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  )
}

function JapanCultureIllustration({ type }) {
  if (type === 'train') {
    return (
      <svg viewBox="0 0 80 64" fill="none" className="mx-auto h-14 w-16">
        <rect x="20" y="12" width="40" height="36" rx="8" fill="#FCEAEA" stroke="#4A151B" strokeWidth="2" />
        <rect x="26" y="18" width="28" height="14" rx="3" fill="#FFFDF8" stroke="#4A151B" strokeWidth="1.6" />
        <circle cx="29" cy="40" r="2.5" fill="#F2B8B8" stroke="#4A151B" strokeWidth="1.4" />
        <circle cx="51" cy="40" r="2.5" fill="#F2B8B8" stroke="#4A151B" strokeWidth="1.4" />
        <path d="M24 53L30 48H50L56 53" stroke="#4A151B" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }
  if (type === 'walking') {
    return (
      <svg viewBox="0 0 80 64" fill="none" className="mx-auto h-14 w-16">
        <circle cx="40" cy="32" r="20" fill="#FDF6F6" stroke="#B53843" strokeWidth="2" />
        <path d="M26 18L54 46" stroke="#B53843" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M34 38L44 24L48 28L38 42H34V38Z" fill="#F2B8B8" stroke="#4A151B" strokeWidth="1.6" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 80 64" fill="none" className="mx-auto h-14 w-16">
      <path d="M18 36H62V46C62 49 59 52 56 52H24C21 52 18 49 18 46V36Z" fill="#822730" stroke="#4A151B" strokeWidth="2" />
      <path d="M28 28C28 24 31 22 31 18M40 26C40 22 43 20 43 16M52 28C52 24 55 22 55 18" stroke="#D97B84" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

const STORAGE_WORDS = 'japango_words_v2'
const STORAGE_STARS = 'japango_stars_v1'
const STORAGE_PACKING = 'japango_packing_v1'

export default function App() {
  const [activeTab, setActiveTab] = useState('words')

  const [words, setWords] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_WORDS)
      const parsed = saved ? JSON.parse(saved) : null
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_WORDS
    } catch {
      return INITIAL_WORDS
    }
  })

  const [starredIds, setStarredIds] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_STARS)
      const parsed = saved ? JSON.parse(saved) : null
      return Array.isArray(parsed) ? parsed : ['jp1', 'jp2', 'jk1', 'jk5', 'jsp1', 'jf2', 'jsh1', 'jd1']
    } catch {
      return ['jp1', 'jp2', 'jk1', 'jk5', 'jsp1', 'jf2', 'jsh1', 'jd1']
    }
  })

  const [checkedPacking, setCheckedPacking] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_PACKING)
      const parsed = saved ? JSON.parse(saved) : null
      return Array.isArray(parsed) ? parsed : ['jpk1', 'jpk3']
    } catch {
      return ['jpk1', 'jpk3']
    }
  })

  const [category, setCategory] = useState('all')
  const [onlyStarred, setOnlyStarred] = useState(false)
  const [query, setQuery] = useState('')
  const [speakingId, setSpeakingId] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [previewItem, setPreviewItem] = useState(null)
  const [failedImages, setFailedImages] = useState({})
  const [toast, setToast] = useState('')
  const audioRef = useRef(null)

  const [draft, setDraft] = useState({
    category: 'dishes',
    zh: '',
    ja: '',
    kana: '',
    roman: '',
    homophone: '',
    toneTip: '',
    image: '',
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_WORDS, JSON.stringify(words))
    } catch {
      // ignore
    }
  }, [words])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_STARS, JSON.stringify(starredIds))
    } catch {
      // ignore
    }
  }, [starredIds])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PACKING, JSON.stringify(checkedPacking))
    } catch {
      // ignore
    }
  }, [checkedPacking])

  function notify(msg) {
    setToast(msg)
    window.setTimeout(() => setToast(''), 2500)
  }

  function fallbackDeviceJapanese(cleanText, itemId) {
    if (!('speechSynthesis' in window)) {
      setSpeakingId(null)
      notify('連線忙碌，請點卡片右下「Google 翻譯」聽發音')
      return
    }
    const voices = window.speechSynthesis.getVoices()
    const jaVoice = voices.find((v) => v.lang.toLowerCase().includes('ja'))
    if (!jaVoice) {
      setSpeakingId(null)
      notify('網路語音暫時忙碌，請點「Google 翻譯」聽發音')
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(cleanText)
    utterance.voice = jaVoice
    utterance.lang = 'ja-JP'
    utterance.rate = 0.88
    utterance.onend = () => setSpeakingId(null)
    utterance.onerror = () => setSpeakingId(null)
    setSpeakingId(itemId)
    window.speechSynthesis.speak(utterance)
  }

  function speakJapanese(item) {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    const cleanText = item.ja.replace(/（.*?）/g, '').replace(/\//g, '、')
    const audio = new Audio(`/api/tts?text=${encodeURIComponent(cleanText)}`)
    audioRef.current = audio
    setSpeakingId(item.id)

    audio.onended = () => setSpeakingId(null)
    audio.onerror = () => fallbackDeviceJapanese(cleanText, item.id)

    audio.play().catch(() => {
      fallbackDeviceJapanese(cleanText, item.id)
    })
  }

  function googleTranslateUrl(jaText) {
    const cleanText = jaText.replace(/（.*?）/g, '').replace(/\//g, ' ')
    return `https://translate.google.com/?sl=ja&tl=zh-TW&text=${encodeURIComponent(cleanText)}&op=translate`
  }

  function toggleStar(id) {
    setStarredIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  function togglePacking(id) {
    setCheckedPacking((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  function handleAddWord(e) {
    e.preventDefault()
    if (!draft.zh.trim() || !draft.ja.trim()) return
    const newItem = {
      id: `custom-${crypto.randomUUID().slice(0, 8)}`,
      category: draft.category,
      zh: draft.zh.trim(),
      ja: draft.ja.trim(),
      kana: draft.kana.trim() || draft.ja.trim(),
      roman: draft.roman.trim() || '自訂拼讀',
      homophone: draft.homophone.trim() || '點擊右側聽發音',
      toneTip: draft.toneTip.trim() || '自訂筆記單字',
      image: draft.image.trim() || undefined,
      isCustom: true,
    }
    setWords((prev) => [newItem, ...prev])
    setStarredIds((prev) => [newItem.id, ...prev])
    setDraft({ category: 'dishes', zh: '', ja: '', kana: '', roman: '', homophone: '', toneTip: '', image: '' })
    setShowAdd(false)
    notify(`已新增並加入必背：${newItem.zh}`)
  }

  function deleteWord(id) {
    setWords((prev) => prev.filter((w) => w.id !== id))
    setStarredIds((prev) => prev.filter((s) => s !== id))
    notify('已刪除該筆自訂單字')
  }

  function resetAll() {
    setWords(INITIAL_WORDS)
    setFailedImages({})
    setStarredIds(['jp1', 'jp2', 'jk1', 'jk5', 'jsp1', 'jf2', 'jsh1', 'jd1'])
    notify('已恢復預設日語旅遊單字庫')
  }

  const filteredWords = useMemo(() => {
    const q = query.trim().toLowerCase()
    return words.filter((item) => {
      if (onlyStarred && !starredIds.includes(item.id)) return false
      if (category !== 'all' && item.category !== category) return false
      if (!q) return true
      return (
        item.zh.toLowerCase().includes(q) ||
        item.ja.toLowerCase().includes(q) ||
        item.kana.toLowerCase().includes(q) ||
        item.roman.toLowerCase().includes(q) ||
        item.homophone.toLowerCase().includes(q)
      )
    })
  }, [words, category, onlyStarred, starredIds, query])

  return (
    <div className="relative mx-auto min-h-screen max-w-md bg-[#F9F3F1] pb-24 text-[#1E2933] shadow-2xl">
      {/* 頂部京都漆器茜紅 × 櫻花粉金畫報看板 */}
      <header className="sticky top-0 z-30 shadow-md">
        <div className="bg-gradient-to-r from-[#4A151B] via-[#691E26] to-[#822730] px-4 pt-4 pb-3.5 text-white">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-serif text-xl font-bold tracking-wide text-[#F6D5A8]">JapanGo</span>
              <h1 className="mt-0.5 text-lg font-bold tracking-tight text-[#FFF8F6]">
                {activeTab === 'words' ? '日語旅遊隨身卡' : '日本隨身指南・避雷與行前'}
              </h1>
            </div>

            <div className="flex flex-col items-end gap-1.5">
              <div className="flex items-center gap-1.5">
                {activeTab === 'words' ? (
                  <button
                    type="button"
                    onClick={() => setShowAdd((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#F5C6C6]/50 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#FCE4E4] transition active:scale-95"
                  >
                    <Plus size={12} />
                    新增單字
                  </button>
                ) : null}
                <Plane size={19} className="text-[#F6D5A8]" />
              </div>
              <span className="rounded-full bg-gradient-to-r from-[#F6D5A8] to-[#E5B880] px-2.5 py-0.5 text-[11px] font-bold text-[#4A151B] shadow-sm">
                東京・大阪・京都自由行
              </span>
            </div>
          </div>
        </div>

        {/* 櫻花暖杏色詞庫狀態列 */}
        <div className="flex items-center justify-between border-b border-[#E6D3CE] bg-[#F3E7E4] px-4 py-2 text-xs font-semibold text-[#593E3B]">
          <span>
            🎯 {words.length} 個日語實用詞｜已背 {starredIds.length} 詞
          </span>
          <span className="rounded-full bg-[#FCF9F8] px-2.5 py-0.5 text-[11px] font-bold text-[#691E26] ring-1 ring-[#E2C9C3]">
            Google 日語真人發音
          </span>
        </div>

        {/* 單字分頁專用搜尋與分類條 */}
        {activeTab === 'words' ? (
          <div className="border-b border-[#E8D8D4] bg-[#F9F3F1]/95 px-4 pt-2.5 pb-2.5 backdrop-blur-md">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#947A77]" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜尋：拉麵、塑膠袋、不要芥末、退稅..."
                  className="w-full rounded-xl border border-[#E2CECA] bg-[#FCF9F8] py-2 pr-3 pl-8 text-xs text-[#1E2933] placeholder-[#947A77] shadow-sm outline-none focus:border-[#B53843]"
                />
              </div>
              <button
                type="button"
                onClick={() => setOnlyStarred((prev) => !prev)}
                className={`inline-flex shrink-0 items-center gap-1 rounded-xl border px-3 py-2 text-xs font-bold shadow-sm transition ${
                  onlyStarred
                    ? 'border-[#B53843] bg-[#B53843] text-white'
                    : 'border-[#E2CECA] bg-[#FCF9F8] text-[#593E3B]'
                }`}
              >
                <Star size={13} className={onlyStarred ? 'fill-white text-white' : 'text-[#B53843]'} />
                必背
              </button>
            </div>

            <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-0.5">
              {CATEGORIES.map((cat) => {
                const active = category === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
                      active
                        ? 'bg-gradient-to-r from-[#A62C37] to-[#C94A55] text-white shadow-sm'
                        : 'border border-[#E5D3CF] bg-[#FCF9F8] text-[#593E3B] hover:bg-[#F3E7E4]'
                    }`}
                  >
                    {cat.emoji} {cat.label}
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}
      </header>

      {/* 分頁一：單字卡片列表 */}
      {activeTab === 'words' ? (
        <>
          {showAdd ? (
            <form
              onSubmit={handleAddWord}
              className="m-4 space-y-2.5 rounded-2xl border border-[#E2CECA] bg-[#FCF9F8] p-4 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-[#691E26]">新增日語單字卡</p>
                <button type="button" onClick={() => setShowAdd(false)} className="text-[#947A77]">
                  <X size={16} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                  className="rounded-xl border border-[#E2CECA] bg-white px-2.5 py-2 text-xs outline-none"
                >
                  {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.emoji} {c.label}
                    </option>
                  ))}
                </select>
                <input
                  required
                  value={draft.zh}
                  onChange={(e) => setDraft({ ...draft, zh: e.target.value })}
                  placeholder="中文意思（必填）"
                  className="rounded-xl border border-[#E2CECA] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#691E26]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  value={draft.ja}
                  onChange={(e) => setDraft({ ...draft, ja: e.target.value })}
                  placeholder="日文（必填，如：ラーメン）"
                  className="rounded-xl border border-[#E2CECA] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#691E26]"
                />
                <input
                  value={draft.kana}
                  onChange={(e) => setDraft({ ...draft, kana: e.target.value })}
                  placeholder="平假名標音（選填）"
                  className="rounded-xl border border-[#E2CECA] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#691E26]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={draft.roman}
                  onChange={(e) => setDraft({ ...draft, roman: e.target.value })}
                  placeholder="羅馬拼音（選填）"
                  className="rounded-xl border border-[#E2CECA] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#691E26]"
                />
                <input
                  value={draft.homophone}
                  onChange={(e) => setDraft({ ...draft, homophone: e.target.value })}
                  placeholder="中文諧音（選填）"
                  className="rounded-xl border border-[#E2CECA] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#691E26]"
                />
              </div>
              <input
                value={draft.image}
                onChange={(e) => setDraft({ ...draft, image: e.target.value })}
                placeholder="美食圖片網址（選填）"
                className="w-full rounded-xl border border-[#E2CECA] bg-white px-3 py-2 text-xs outline-none focus:border-[#691E26]"
              />
              <input
                value={draft.toneTip}
                onChange={(e) => setDraft({ ...draft, toneTip: e.target.value })}
                placeholder="使用場景提醒（選填）"
                className="w-full rounded-xl border border-[#E2CECA] bg-white px-3 py-2 text-xs outline-none focus:border-[#691E26]"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#691E26] py-2.5 text-xs font-bold text-[#F6D5A8] hover:bg-[#4A151B]"
              >
                儲存並加入必背
              </button>
            </form>
          ) : null}

          <main className="space-y-3.5 px-4 pt-3.5">
            <div className="flex items-center justify-between text-[11px] text-[#7A5E5B]">
              <span>目前顯示 {filteredWords.length} 張單字卡（美食圖可點擊放大）</span>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 rounded-full bg-[#FCF9F8] px-2.5 py-0.5 text-[#6E5350] ring-1 ring-[#E5D3CF]"
              >
                <RotateCcw size={10} />
                重置詞庫
              </button>
            </div>

            {filteredWords.length === 0 ? (
              <div className="rounded-2xl border border-[#E8D8D4] bg-[#FCF9F8] px-5 py-12 text-center shadow-sm">
                <BookOpen size={24} className="mx-auto text-[#947A77]" />
                <p className="mt-2 text-sm text-[#593E3B]">沒有符合條件的單字卡</p>
              </div>
            ) : (
              filteredWords.map((item) => {
                const isStarred = starredIds.includes(item.id)
                const isSpeaking = speakingId === item.id
                const catMeta = CATEGORIES.find((c) => c.id === item.category)
                const hasImage = Boolean(item.image) && !failedImages[item.id]

                return (
                  <article
                    key={item.id}
                    className="relative overflow-hidden rounded-2xl border border-[#E6D5D1] bg-[#FCF9F8] p-4 shadow-[0_6px_18px_rgba(105,30,38,0.06)] transition"
                  >
                    <SakuraCorner />

                    <div className="relative flex items-center justify-between gap-3">
                      {/* 美食實拍縮圖（可點擊放大給店員看） */}
                      {hasImage ? (
                        <button
                          type="button"
                          onClick={() => setPreviewItem(item)}
                          aria-label={`放大查看 ${item.zh} 照片`}
                          className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E2CECA] bg-[#F3E7E4] shadow-sm transition active:scale-95"
                        >
                          <img
                            src={item.image}
                            alt={item.zh}
                            loading="lazy"
                            onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                          <span className="absolute right-1 bottom-1 grid h-5 w-5 place-items-center rounded-full bg-[#4A151B]/80 text-white backdrop-blur-xs">
                            <Maximize2 size={10} />
                          </span>
                        </button>
                      ) : null}

                      {/* 中間主要文字資訊區 */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded-md bg-[#F3E7E4] px-2 py-0.5 text-[10px] font-bold text-[#593E3B]">
                            {catMeta?.emoji} {catMeta?.label}
                          </span>
                          {item.isCustom ? (
                            <button
                              type="button"
                              onClick={() => deleteWord(item.id)}
                              className="rounded p-0.5 text-[#A63A3A] hover:bg-[#FDECEC]"
                              aria-label="刪除自訂單字"
                            >
                              <Trash2 size={12} />
                            </button>
                          ) : null}
                        </div>

                        <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#4A151B]">{item.ja}</h2>
                        <p className="text-xs font-semibold text-[#7A5450]">{item.kana}</p>

                        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="font-mono text-[11px] text-[#9E353E]">{item.roman}</span>
                          <span className="rounded bg-[#FCECEC] px-1.5 py-0.5 text-[11px] font-bold text-[#691E26]">
                            {item.homophone}
                          </span>
                        </div>

                        <p className="mt-1 text-sm font-bold text-[#1E2933]">{item.zh}</p>
                      </div>

                      {/* 右側茜紅櫻花音波發音圓鈕 ＋ 必背標籤 */}
                      <div className="flex shrink-0 flex-col items-center gap-2">
                        <div className="flex items-center gap-1">
                          {!hasImage ? (
                            <div className="flex h-6 items-center gap-0.5" aria-hidden="true">
                              <span
                                className={`w-0.5 rounded-full bg-[#C94A55] transition-all ${
                                  isSpeaking ? 'h-4 animate-pulse' : 'h-2 opacity-60'
                                }`}
                              />
                              <span
                                className={`w-0.5 rounded-full bg-[#C94A55] transition-all ${
                                  isSpeaking ? 'h-6 animate-pulse' : 'h-3.5 opacity-80'
                                }`}
                              />
                              <span
                                className={`w-0.5 rounded-full bg-[#C94A55] transition-all ${
                                  isSpeaking ? 'h-3 animate-pulse' : 'h-2 opacity-60'
                                }`}
                              />
                            </div>
                          ) : null}

                          <button
                            type="button"
                            onClick={() => speakJapanese(item)}
                            aria-label={`播放 ${item.roman} 發音`}
                            className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#D96B74] to-[#B53843] text-white shadow-md ring-4 ring-[#F9E4E4] transition active:scale-90 ${
                              isSpeaking ? 'scale-105 ring-[#D96B74]/50' : ''
                            }`}
                          >
                            <Volume2 size={20} strokeWidth={2.3} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleStar(item.id)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition ${
                            isStarred
                              ? 'bg-[#FCEAEA] text-[#8F2831] ring-1 ring-[#E8A5A5]'
                              : 'bg-[#F4ECEA] text-[#947A77]'
                          }`}
                        >
                          <Star
                            size={11}
                            className={isStarred ? 'fill-[#C9444F] text-[#C9444F]' : 'text-[#BCA5A2]'}
                          />
                          必背
                        </button>
                      </div>
                    </div>

                    {/* 底部小撇步與 Google 翻譯直連 */}
                    <div className="relative mt-3 flex items-center justify-between gap-2 border-t border-[#EFE1DD] pt-2.5 text-[11px]">
                      <span className="line-clamp-1 rounded-full bg-[#F6ECE9] px-2.5 py-0.5 text-[#634845]">
                        💡 {item.toneTip}
                      </span>
                      <a
                        href={googleTranslateUrl(item.ja)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 font-bold text-[#691E26] hover:underline"
                      >
                        Google 翻譯
                        <ExternalLink size={11} />
                      </a>
                    </div>
                  </article>
                )
              })
            )}
          </main>
        </>
      ) : (
        /* 分頁二：日本文化禁忌與打包清單 */
        <main className="space-y-5 px-4 pt-4">
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <ShieldAlert size={18} className="text-[#B53843]" />
              <h2 className="text-base font-bold text-[#4A151B]">日本文化與旅遊避雷須知</h2>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl border border-[#E6D5D1] bg-[#FCF9F8] p-2.5 text-center shadow-sm">
                <JapanCultureIllustration type="train" />
                <p className="mt-1.5 text-[11px] leading-4 font-bold text-[#1E2933]">
                  電車內切靜音、不講電話
                </p>
              </div>
              <div className="rounded-2xl border border-[#E6D5D1] bg-[#FCF9F8] p-2.5 text-center shadow-sm">
                <JapanCultureIllustration type="walking" />
                <p className="mt-1.5 text-[11px] leading-4 font-bold text-[#1E2933]">
                  不邊走邊吃、垃圾帶回飯店
                </p>
              </div>
              <div className="rounded-2xl border border-[#E6D5D1] bg-[#FCF9F8] p-2.5 text-center shadow-sm">
                <JapanCultureIllustration type="onsen" />
                <p className="mt-1.5 text-[11px] leading-4 font-bold text-[#1E2933]">
                  泡湯全裸入池、毛巾不進水
                </p>
              </div>
            </div>

            <div className="space-y-2 rounded-2xl border border-[#E6D5D1] bg-[#FCF9F8] p-4 text-xs leading-6 text-[#593E3B] shadow-sm">
              <p>
                <strong className="text-[#4A151B]">• 無小費文化：</strong>
                日本餐廳、計程車與飯店皆不收小費，直接付清帳單金額即可。
              </p>
              <p>
                <strong className="text-[#4A151B]">• 結帳把錢放托盤：</strong>
                支付現金時，請將紙鈔與硬幣放在櫃檯的小托盤上，不要直接塞進店員手裡。
              </p>
              <p>
                <strong className="text-[#4A151B]">• 退稅密封袋勿拆封：</strong>
                藥妝與零食等消耗品辦理退稅後會裝入密封袋，離開日本前不可拆開使用。
              </p>
            </div>
          </section>

          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Luggage size={18} className="text-[#B53843]" />
                <h2 className="text-base font-bold text-[#4A151B]">
                  日本行前打包清單（已完成 {checkedPacking.length}/{PACKING_ITEMS.length}）
                </h2>
              </div>
            </div>

            <div className="space-y-2">
              {PACKING_ITEMS.map((item) => {
                const checked = checkedPacking.includes(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => togglePacking(item.id)}
                    className="flex w-full items-center gap-3 rounded-2xl border border-[#E6D5D1] bg-[#FCF9F8] px-3.5 py-3 text-left shadow-sm transition active:scale-[0.99]"
                  >
                    <span
                      className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${
                        checked
                          ? 'border-[#691E26] bg-[#691E26] text-white'
                          : 'border-[#D1B7B3] bg-white text-transparent'
                      }`}
                    >
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-xs font-bold ${
                          checked ? 'text-[#947A77] line-through' : 'text-[#1E2933]'
                        }`}
                      >
                        {item.icon} {item.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#7A5E5B]">{item.note}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>
        </main>
      )}

      {/* 美食大圖點餐彈窗 */}
      {previewItem ? (
        <div
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm overflow-hidden rounded-3xl border border-[#E2CECA] bg-[#FCF9F8] shadow-2xl"
          >
            <div className="relative h-64 w-full bg-[#F3E7E4]">
              <img src={previewItem.image} alt={previewItem.zh} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="關閉大圖"
                className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-5 text-center">
              <p className="text-xs font-semibold text-[#7A5E5B]">{previewItem.zh}</p>
              <h3 className="mt-1 text-3xl font-extrabold text-[#4A151B]">{previewItem.ja}</h3>
              <p className="mt-0.5 text-sm font-semibold text-[#7A5450]">{previewItem.kana}</p>
              <p className="mt-1 text-sm font-bold text-[#B53843]">諧音：{previewItem.homophone}</p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => speakJapanese(previewItem)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#691E26] py-3 text-xs font-bold text-[#F6D5A8] active:scale-95"
                >
                  <Volume2 size={16} />
                  播放給店員聽
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="rounded-xl border border-[#E2CECA] bg-white py-3 text-xs font-bold text-[#1E2933]"
                >
                  關閉視窗
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* 底部原生 App 感導覽列 */}
      <nav className="fixed right-0 bottom-0 left-0 z-30 mx-auto max-w-md border-t border-[#E6D3CE] bg-[#FCF9F8]/95 px-6 py-2.5 backdrop-blur-md">
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('words')}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1 text-[11px] font-bold transition ${
              activeTab === 'words' ? 'text-[#4A151B]' : 'text-[#947A77]'
            }`}
          >
            <BookOpen size={18} className={activeTab === 'words' ? 'text-[#B53843]' : 'text-[#BCA5A2]'} />
            <span>日語單字卡</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('guide')}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1 text-[11px] font-bold transition ${
              activeTab === 'guide' ? 'text-[#4A151B]' : 'text-[#947A77]'
            }`}
          >
            <Compass size={18} className={activeTab === 'guide' ? 'text-[#B53843]' : 'text-[#BCA5A2]'} />
            <span>禁忌與行前</span>
          </button>
        </div>
      </nav>

      {toast ? (
        <div className="fixed bottom-18 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#4A151B] px-4 py-2 text-xs font-medium text-[#F6D5A8] shadow-lg">
          {toast}
        </div>
      ) : null}
    </div>
  )
}
