/* ==========================================================================
   演歌大鑑（ENKA ARCHIVE）— 構造化アーカイブデータ
   歴史7時代・有名演歌歌手42名・代表名曲60曲・名作家12名・用語8選・検定15問
   ※肖像権・著作権に配慮し、写真・歌詞本文の転載を行わずオリジナル解説で構成しています。
   ========================================================================== */

(function () {
  "use strict";

  const ENKA_ERAS = [
    {
      id: "meiji",
      order: 1,
      period: "1880年代–1912",
      name: "明治・演説歌の誕生",
      subtitle: "自由民権運動から生まれた「言葉と反骨のうた」",
      media: "街頭演説・瓦版・歌本（演歌本）",
      keywords: ["自由民権運動", "演説歌", "壮士節", "オッペケペー節", "添田唖蝉坊"],
      summary:
        "「演歌」という言葉の語源は、明治20年代の自由民権運動で、言論統制をくぐり抜けるために政治演説を節回しに乗せて街頭で歌った「演説歌（壮士節）」にあります。川上音二郎の『オッペケペー節』や添田唖蝉坊による風刺歌が大衆の喝采を浴び、世相と庶民の哀歓を歌う精神的土壌が築かれました。",
      milestones: [
        {
          year: "1888年頃",
          title: "『ダイナマイト節』『オッペケペー節』の流行",
          desc: "自由民権壮士たちが街頭で政治風刺を歌い、歌本を売り歩く「演歌師」が誕生。川上音二郎の『オッペケペー節』が全国的な大流行となる。"
        },
        {
          year: "1890年代",
          title: "添田唖蝉坊と庶民派演歌への転回",
          desc: "演歌師の代表的作詞作曲家・添田唖蝉坊が登場。政治批判から次第に貧しさや恋、都市の世相など庶民の喜怒哀楽を詠む歌へと広がった。"
        },
        {
          year: "1907年",
          title: "ヴァイオリン演歌の萌芽",
          desc: "街頭の演歌師が西洋楽器のヴァイオリンを取り入れ始め、のちの大正書生節・流行歌へとつながる和洋折衷の旋律が芽生える。"
        }
      ],
      featuredSingers: [],
      featuredSongs: ["oppekepe"]
    },
    {
      id: "taisho-early-showa",
      order: 2,
      period: "1912–1945",
      name: "大正〜昭和初期・古賀メロディとSP盤",
      subtitle: "書生節・ヴァイオリン演歌から近代レコード流行歌へ",
      media: "SPレコード（78回転）・蓄音機・ラジオ放送",
      keywords: ["書生節", "ヴァイオリン演歌", "ヨナ抜き音階", "古賀メロディ", "レコード産業"],
      summary:
        "大正期には『カチューシャの唄』『籠の鳥』などヨナ抜き音階を用いた哀愁の旋律が全国を席巻。昭和に入るとラジオ放送と電気吹込SPレコードが普及し、古賀政男がギター伴奏と日本の哀愁を融合させた「古賀メロディ」を確立。現代演歌へと直結する音楽的骨格が完成しました。",
      milestones: [
        {
          year: "1914年",
          title: "『カチューシャの唄』で初の全国的レコードヒット",
          desc: "中山晋平作曲・島村抱月ら作詞。ヨナ抜き長音階の素朴な旋律が、演劇とレコードを通じて日本中に広まった。"
        },
        {
          year: "1924年",
          title: "鳥取春陽『籠の鳥』とヴァイオリン演歌の絶頂",
          desc: "演歌師の街頭歌唱と映画主題歌が連動し、哀愁を帯びた短調の流行歌が大衆音楽の主流となる。"
        },
        {
          year: "1931–1932年",
          title: "古賀政男『酒は涙か溜息か』『影を慕いて』",
          desc: "マンドリン・ギターの響きにヨナ抜き短音階を織り込んだ古賀メロディが誕生。藤山一郎らの名唱とともに「歌謡曲・演歌の原風景」を築いた。"
        }
      ],
      featuredSingers: ["misora-hibari"],
      featuredSongs: ["kago-no-tori", "sake-wa-namida", "kage-wo-shitaite"]
    },
    {
      id: "postwar",
      order: 3,
      period: "1945–1963",
      name: "戦後復興〜高度経済成長前夜",
      subtitle: "歌謡曲の復興と「演歌の源流」を切り拓いた巨星たち",
      media: "SP盤からEP盤（ドーナツ盤）へ・ラジオ・テレビ草創期",
      keywords: ["戦後歌謡", "歌謡浪曲", "民謡調演歌", "NHK紅白歌合戦", "股旅歌謡"],
      summary:
        "焼け跡からの復興期に美空ひばりが圧倒的な才能で国民を励まし、1951年には『NHK紅白歌合戦』が開始。春日八郎『赤いランプの終列車』『お富さん』や三橋美智也の民謡調、三波春夫・村田英雄の浪曲系歌謡、島倉千代子、そして橋幸夫の股旅歌謡まで、のちの「演歌」を形づくる多彩な系譜が一斉に開花しました。",
      milestones: [
        {
          year: "1949年",
          title: "美空ひばり『悲しき口笛』で衝撃のデビュー",
          desc: "12歳にして圧倒的な歌唱力と表現力を見せつけ、戦後日本の大衆音楽を牽引する象徴となった。"
        },
        {
          year: "1952–1954年",
          title: "春日八郎『赤いランプの終列車』『お富さん』",
          desc: "都会の哀愁と江戸情緒を兼ね備えた春日八郎のヒットが「演歌のパイオニア」と称される礎を築いた。"
        },
        {
          year: "1957–1961年",
          title: "浪曲系・民謡系・股旅歌謡の百花繚乱",
          desc: "三橋美智也、三波春夫、村田英雄『王将』、島倉千代子『東京だョおっ母さん』、橋幸夫『潮来笠』らが国民的ヒットを連発。"
        }
      ],
      featuredSingers: [
        "misora-hibari",
        "kasuga-hachiro",
        "mihashi-michiya",
        "shimakura-chiyoko",
        "minami-haruo",
        "murata-hideo",
        "futaba-yuriko",
        "hashi-yukio",
        "funaki-kazuo"
      ],
      featuredSongs: [
        "kanashiki-kuchibue",
        "akai-lamp",
        "otomisan",
        "rinngo-mura",
        "tokyo-dayo-okkasan",
        "osho",
        "itakogasa",
        "ganpeki-no-haha"
      ]
    },
    {
      id: "showa40s",
      order: 4,
      period: "1964–1974",
      name: "昭和40年代・「演歌」の確立と情念の時代",
      subtitle: "艶歌・怨歌から現代「演歌」へ — ジャンル誕生の瞬間",
      media: "EPレコード（45回転）・有線放送・深夜ラジオ・歌謡テレビ番組",
      keywords: ["艶歌・怨歌", "船村徹", "遠藤実", "猪俣公章", "市川昭介", "港町・盛り場"],
      summary:
        "グループサウンズやフォークなど洋楽系ポップスが台頭する中、日本的情緒と「こぶし」「うなり」を核とするジャンルが明確に「演歌（当初は艶歌・怨歌とも表記）」として再定義されました。北島三郎、都はるみ、森進一、藤圭子、五木ひろし、八代亜紀、ちあきなおみ、テレサ・テンらが時代を彩りました。",
      milestones: [
        {
          year: "1964–1966年",
          title: "北島三郎・都はるみ・森進一・美空ひばり『悲しい酒』",
          desc: "『アンコ椿は恋の花』『函館の女』『女のためいき』『悲しい酒』が立て続けに大ヒット。小説家・五木寛之の『艶歌』（1966）もジャンル浸透を後押しした。"
        },
        {
          year: "1969–1971年",
          title: "藤圭子・前川清・五木ひろしが築いた盛り場と怨歌",
          desc: "『長崎は今日も雨だった』『港町ブルース』『圭子の夢は夜ひらく』『よこはま・たそがれ』など、都会の夜の孤独と哀愁が高度成長の影を映した。"
        },
        {
          year: "1972–1974年",
          title: "ちあきなおみ『喝采』・八代亜紀・テレサ・テン登場",
          desc: "ドラマチックな歌唱表現とハスキーボイス、さらには台湾から来日したテレサ・テンがアジアの架け橋となる艶やかな歌謡演歌を確立。"
        }
      ],
      featuredSingers: [
        "kitajima-saburo",
        "miyako-harumi",
        "suizenji-kiyoko",
        "sen-masao",
        "mori-shinichi",
        "chiaki-naomi",
        "fuji-keiko",
        "maekawa-kiyoshi",
        "okawa-eisaku",
        "itsuki-hiroshi",
        "yashiro-aki",
        "mori-masako",
        "teresa-teng"
      ],
      featuredSongs: [
        "anko-tsubaki",
        "hakodate-no-hito",
        "kanashii-sake",
        "hoshikage-no-waltz",
        "sanbyaku-rokujugo",
        "nagasaki-wa-kyomo-ame",
        "minatomachi-blues",
        "keiko-no-yume",
        "yokohama-tasogare",
        "ofukurosan",
        "kassai",
        "namidakoi",
        "erimo-misaki",
        "kuko"
      ]
    },
    {
      id: "golden-age",
      order: 5,
      period: "1975–1988",
      name: "昭和50〜60年代・演歌黄金期とカラオケ革命",
      subtitle: "ミリオンヒット連発と「歌って楽しむ演歌」の大衆化",
      media: "EP盤・カセットテープ・カラオケ（8トラ／レーザーディスク）",
      keywords: ["カラオケ文化", "ミリオンセラー", "海峡・酒場・望郷", "阿久悠・吉岡治", "日本レコード大賞"],
      summary:
        "1970年代後半にスナックや家庭へカラオケが急速普及したことで、演歌は「聴く音楽」から「誰もが歌って感情を託す音楽」へと進化しました。『北の宿から』『津軽海峡・冬景色』『北国の春』『おもいで酒』『舟唄』『北酒場』『矢切の渡し』『雪國』『天城越え』『酒よ』など、永遠のスタンダードが毎年のように誕生しました。",
      milestones: [
        {
          year: "1975–1977年",
          title: "『北の宿から』『津軽海峡・冬景色』『北国の春』",
          desc: "都はるみ・石川さゆり・千昌夫が日本各地の情景を刻んだ名曲で国民的ヒットを記録。北国・望郷・海峡が演歌の王道テーマに。"
        },
        {
          year: "1979–1983年",
          title: "カラオケブームと『おもいで酒』『舟唄』『北酒場』『矢切の渡し』",
          desc: "有線放送とカラオケの相乗効果で、小林幸子・八代亜紀・川中美幸・山本譲二・細川たかし・鳥羽一郎・大川栄策らが次々とミリオン級のヒットを放つ。"
        },
        {
          year: "1984–1988年",
          title: "『まつり』『天城越え』『雪國』『時の流れに身をまかせ』『あばれ太鼓』",
          desc: "北島三郎・石川さゆり・吉幾三・テレサ・テン・天童よしみ・坂本冬美が演歌の芸術性とエンターテインメント性を極限まで高めた。"
        }
      ],
      featuredSingers: [
        "ishikawa-sayuri",
        "kobayashi-sachiko",
        "hosokawa-takashi",
        "kawanaka-miyuki",
        "yoshi-ikuzo",
        "matsubara-nobue",
        "yamamoto-joji",
        "toba-ichiro",
        "tendo-yoshimi",
        "sakamoto-fuyumi",
        "shimazu-aya"
      ],
      featuredSongs: [
        "kita-no-yado",
        "tsugaru-kaikyo",
        "kitaguni-no-haru",
        "yosaku",
        "omoide-zake",
        "funauta",
        "ame-no-bojo",
        "osaka-shigure",
        "futari-zake",
        "michinoku-hitoritabi",
        "kita-sakaba",
        "kyodaibune",
        "sazanka-no-yado",
        "yagiri-no-watashi",
        "nagara-gawa",
        "matsuri",
        "tonbori-ninjo",
        "amagi-goe",
        "yukiguni",
        "toki-no-nagare",
        "abare-daiko",
        "sake-yo"
      ]
    },
    {
      id: "heisei",
      order: 6,
      period: "1989–2019",
      name: "平成・多様化とご当地演歌、若手スターの台頭",
      subtitle: "美空ひばり『川の流れのように』から氷川きよし旋風・実力派の時代へ",
      media: "CD・通信カラオケ・BS歌謡番組・全国コンサートツアー",
      keywords: ["川の流れのように", "演歌界の貴公子", "ご当地演歌", "実力派女性演歌", "ジャンル融合"],
      summary:
        "平成元年、美空ひばりの遺作『川の流れのように』が時代を超えた名曲となり、香西かおり・伍代夏子・藤あや子・長山洋子・坂本冬美『夜桜お七』・天童よしみ『珍島物語』らが新たな表現を切り拓きました。2000年には氷川きよしが空前の若手演歌ブームを巻き起こし、水森かおりの「ご当地演歌」や、島津亜矢・山内惠介・三山ひろし・福田こうへい・市川由紀乃・丘みどりら実力派が平成後期を支えました。",
      milestones: [
        {
          year: "1989年",
          title: "美空ひばり『川の流れのように』発表・逝去",
          desc: "秋元康作詞・見岳章作曲。昭和歌謡の幕引きと新時代の幕開けを象徴する国民的楽曲となり、美空ひばりは国民栄誉賞を受賞した。"
        },
        {
          year: "1990–1999年",
          title: "女性演歌の華やぎと音楽性の拡張",
          desc: "香西かおり『無言坂』（玉置浩二作曲・レコ大）、坂本冬美『夜桜お七』、長山洋子の津軽三味線演歌、天童よしみ『珍島物語』など、ポップス作家や和楽器との融合が進んだ。"
        },
        {
          year: "2000–2018年",
          title: "氷川きよし旋風とご当地演歌・次世代実力派",
          desc: "『箱根八里の半次郎』『きよしのズンドコ節』で若年層にも波及。水森かおり『鳥取砂丘』、坂本冬美『また君に恋してる』、福田こうへい『南部蝉しぐれ』、山内惠介・三山ひろし・市川由紀乃・丘みどりらが次々と紅白出場を果たした。"
        }
      ],
      featuredSingers: [
        "godai-natsuko",
        "kozai-kaori",
        "fuji-ayako",
        "nagayama-yoko",
        "mizumori-kaori",
        "ichikawa-yukino",
        "hikawa-kiyoshi",
        "yamauchi-keisuke",
        "miyama-hiroshi",
        "fukuda-kohei",
        "oka-midori"
      ],
      featuredSongs: [
        "kawa-no-nagare",
        "shinobu-ame",
        "kokoro-zake",
        "mugonzaka",
        "yozakura-oshichi",
        "chindo-monogatari",
        "kanshajou",
        "hakone-hachiri",
        "kiyoshi-no-zundoko",
        "tottori-sakyu",
        "jongara-onnabushi",
        "mata-kimi-ni",
        "nanbu-semishigure",
        "oiwakiyama",
        "spotlight",
        "kokoro-kasanete",
        "sado-no-yubue"
      ]
    },
    {
      id: "reiwa",
      order: 7,
      period: "2019–2026",
      name: "令和・ジャンル越境とSNS・新世代演歌",
      subtitle: "デジタル配信・演歌第七世代・そして巨星からの継承",
      media: "サブスクリプション・YouTube公式MV・TikTok・ハイブリッド配信ライブ",
      keywords: ["演歌第七世代", "氷川きよし+KIINA.", "SNSバズ", "昭和演歌再評価", "伝統の継承"],
      summary:
        "令和の演歌は「枠を超えた自由な表現」と「デジタル時代の再発見」が鍵となっています。氷川きよし+KIINA.はロックやポップスも自在に歌いこなし2024年に活動再開、真田ナオキ・辰巳ゆうと・新浜レオンら若手「演歌第七世代」がテレビ・SNS・紅白を沸かせています。一方、八代亜紀（2023）・橋幸夫（2025）・松原のぶえ（2026）ら偉大な先達の魂を受け継ぎつつ、昭和演歌がYouTubeや海外リスナーに再評価され続けています。",
      milestones: [
        {
          year: "2020–2023年",
          title: "真田ナオキ・辰巳ゆうと・新浜レオンら「演歌第七世代」躍進",
          desc: "吉幾三プロデュースの真田ナオキ『恵比寿』がレコ大最優秀新人賞。若手がSNSや配信ライブを積極活用し、演歌ファンの裾野を広げた。"
        },
        {
          year: "2024–2025年",
          title: "氷川きよし+KIINA.活動再開・新浜レオン『全てあげよう』紅白初出場",
          desc: "氷川きよしが1年8カ月の休養を経て復帰し多彩な音楽性を展開。所ジョージ作詞作曲・木梨憲武プロデュース『全てあげよう』が世代を超えたヒットに。"
        },
        {
          year: "2025–2026年",
          title: "先達の記憶を胸に、昭和から令和100年へ",
          desc: "北島三郎が90歳（卒寿）のステージに立ち、坂本冬美・島津亜矢がデビュー40周年を迎える一方、橋幸夫・松原のぶえら名歌手の功績を次世代が歌い継ぐ新局面へ。"
        }
      ],
      featuredSingers: [
        "hikawa-kiyoshi",
        "sanada-naoki",
        "tatsumi-yuto",
        "niihama-leon",
        "shimazu-aya",
        "sakamoto-fuyumi"
      ],
      featuredSongs: ["ebisu", "subete-ageyo", "lonely-generation"]
    }
  ];

  const ENKA_SINGERS = [
    {
      id: "misora-hibari",
      name: "美空 ひばり",
      kana: "みそら ひばり",
      romaji: "Hibari Misora",
      seal: "雲",
      era: "legend",
      eraLabel: "礎・レジェンド",
      gender: "female",
      style: "odo",
      styleLabel: "王道・歌謡の極致",
      accent: "#9E1F24",
      birthDeath: "1937–1989",
      prefecture: "神奈川県",
      debutYear: 1949,
      epithet: "戦後歌謡界の女王・国民栄誉賞",
      voiceProfile:
        "天性の音感と豊かな響きを持ち、ジャズ・マンボ・ポップスから魂を抉るど演歌まで自在に歌い分ける唯一無二の表現力。繊細なブレスと深い情感が聴く者の心を掴む。",
      bio:
        "12歳で『悲しき口笛』が大ヒットし戦後日本の象徴に。『リンゴ追分』『柔』『悲しい酒』『みだれ髪』『愛燦燦』そして遺作『川の流れのように』まで、生涯録音曲数は1,500曲以上。没後、女性初の国民栄誉賞を受賞した。",
      awards: "国民栄誉賞（1989）／日本レコード大賞（1965『柔』）／紅白歌合戦18回出場",
      songIds: ["kanashiki-kuchibue", "kanashii-sake", "kawa-no-nagare"]
    },
    {
      id: "kasuga-hachiro",
      name: "春日 八郎",
      kana: "かすが はちろう",
      romaji: "Hachiro Kasuga",
      seal: "春",
      era: "legend",
      eraLabel: "礎・レジェンド",
      gender: "male",
      style: "odo",
      styleLabel: "王道・演歌の礎",
      accent: "#8A3324",
      birthDeath: "1924–1991",
      prefecture: "福島県",
      debutYear: 1952,
      epithet: "現代演歌のパイオニア",
      voiceProfile:
        "凛と通る清涼なテナーに、都会の哀愁と江戸前の粋を溶け込ませた端正な節回し。過度な装飾を抑えた端正な泣き節が特徴。",
      bio:
        "1952年『赤いランプの終列車』で一躍人気歌手となり、1954年『お富さん』はミリオンを超える社会現象に。『別れの一本杉』では船村徹と組み、戦後演歌の王道スタイルを確立した。",
      awards: "紫綬褒章（1989）／紅白歌合戦21回出場",
      songIds: ["akai-lamp", "otomisan"]
    },
    {
      id: "mihashi-michiya",
      name: "三橋 美智也",
      kana: "みはし みちや",
      romaji: "Michiya Mihashi",
      seal: "橋",
      era: "legend",
      eraLabel: "礎・レジェンド",
      gender: "male",
      style: "bokyo",
      styleLabel: "望郷・民謡系",
      accent: "#214A63",
      birthDeath: "1930–1996",
      prefecture: "北海道",
      debutYear: 1954,
      epithet: "ミッチーブームを築いた民謡演歌の王者",
      voiceProfile:
        "津軽三味線と民謡で鍛え抜かれた、空を突き抜けるように澄んだ高音と滑らかなこぶし。「日本の原風景」を呼び覚ます伸びやかな声質。",
      bio:
        "『おんな船頭唄』『哀愁列車』『リンゴ村から』『古城』『達者でナ』など昭和30年代に驚異的なレコード売上を記録し、春日八郎・村田英雄とともに「三羽烏」と呼ばれた。生涯レコード売上は1億枚超とも称される。",
      awards: "日本レコード大賞特別賞／紅白歌合戦15回出場",
      songIds: ["rinngo-mura"]
    },
    {
      id: "shimakura-chiyoko",
      name: "島倉 千代子",
      kana: "しまくら ちよこ",
      romaji: "Chiyoko Shimakura",
      seal: "千",
      era: "legend",
      eraLabel: "礎・レジェンド",
      gender: "female",
      style: "onna",
      styleLabel: "女唄・抒情",
      accent: "#B8475C",
      birthDeath: "1938–2013",
      prefecture: "東京都",
      debutYear: 1955,
      epithet: "永遠の歌謡アイドル・お千代さん",
      voiceProfile:
        "鈴を転がすように繊細で可憐なビブラートと、儚さの中に芯の強さを宿す唯一無二のウィスパー混じりの歌声。",
      bio:
        "1955年『この世の花』でデビュー即大ヒット。『東京だョおっ母さん』『からたち日記』『逢いたいなァあの人に』、そして昭和後期の『人生いろいろ』まで半世紀以上にわたり親しまれた。紅白歌合戦35回出場は女性歌手として長年の金字塔。",
      awards: "紫綬褒章（1999）／紅白歌合戦35回出場（30年連続）",
      songIds: ["tokyo-dayo-okkasan", "jinsei-iroiro"]
    },
    {
      id: "minami-haruo",
      name: "三波 春夫",
      kana: "みなみ はるお",
      romaji: "Haruo Minami",
      seal: "波",
      era: "legend",
      eraLabel: "礎・レジェンド",
      gender: "male",
      style: "odo",
      styleLabel: "浪曲歌謡・祝祭",
      accent: "#B07B23",
      birthDeath: "1923–2001",
      prefecture: "新潟県",
      debutYear: 1957,
      epithet: "「お客様は神様です」国民的歌謡エンターテイナー",
      voiceProfile:
        "浪曲で培った朗々たる張りと明瞭な発音、朗らかな笑顔が声に乗る晴れやかな節回し。長編歌謡浪曲では圧巻の語り芸を披露。",
      bio:
        "浪曲師・南條文若から1957年に歌謡界へ転向。『チャンチキおけさ』『船方さんよ』『東京五輪音頭』『世界の国からこんにちは』や長編歌謡浪曲『元禄名槍譜 俵星玄蕃』など、昭和の高度成長期を明るく鼓舞し続けた。",
      awards: "紫綬褒章（1986）／勲四等旭日小綬章／紅白歌合戦30回出場",
      songIds: ["chanchiki-okesa"]
    },
    {
      id: "murata-hideo",
      name: "村田 英雄",
      kana: "むらた ひでお",
      romaji: "Hideo Murata",
      seal: "雄",
      era: "legend",
      eraLabel: "礎・レジェンド",
      gender: "male",
      style: "odo",
      styleLabel: "王道・男唄",
      accent: "#6B2A1F",
      birthDeath: "1929–2002",
      prefecture: "福岡県",
      debutYear: 1958,
      epithet: "浪曲演歌の巨人",
      voiceProfile:
        "腹の底から唸るように響く太い低中音と、勝負師の気迫を宿す重厚な語り口。男唄演歌の原型を決定づけた声。",
      bio:
        "天才少年浪曲師から古賀政男の勧めで歌手へ転向。『無法松の一生』で脚光を浴び、1961年『王将』が初のミリオンセラーに。『柔道一代』『皆の衆』など不屈の人生応援歌で昭和の男たちの心をつかんだ。",
      awards: "日本レコード大賞特別賞／紅白歌合戦27回出場",
      songIds: ["osho"]
    },
    {
      id: "futaba-yuriko",
      name: "二葉 百合子",
      kana: "ふたば ゆりこ",
      romaji: "Yuriko Futaba",
      seal: "双",
      era: "legend",
      eraLabel: "礎・レジェンド",
      gender: "female",
      style: "odo",
      styleLabel: "歌謡浪曲・伝承",
      accent: "#7B3A4E",
      birthDeath: "1931年生",
      prefecture: "東京都",
      debutYear: 1957,
      epithet: "歌謡浪曲の第一人者・演歌界の師",
      voiceProfile:
        "母の祈りや歴史劇の情熱を一気に劇場空間へ昇華させる、鍛え抜かれた発声と劇的な抑揚。",
      bio:
        "幼少期より浪曲の舞台に立ち、歌謡曲と浪曲を融合させた「歌謡浪曲」を芸術の域へ高めた。1974年再録の『岸壁の母』が社会現象級の大ヒット。引退後も坂本冬美・藤あや子・島津亜矢・石川さゆりら後進へ歌謡浪曲を伝承し続けている。",
      awards: "日本レコード大賞功労賞／2011年公演引退・後進指導",
      songIds: ["ganpeki-no-haha"]
    },
    {
      id: "hashi-yukio",
      name: "橋 幸夫",
      kana: "はし ゆきお",
      romaji: "Yukio Hashi",
      seal: "幸",
      era: "legend",
      eraLabel: "礎・レジェンド",
      gender: "male",
      style: "mood",
      styleLabel: "股旅・リズム歌謡",
      accent: "#28527A",
      birthDeath: "1943–2025",
      prefecture: "東京都",
      debutYear: 1960,
      epithet: "元祖御三家・日本レコード大賞2度受賞",
      voiceProfile:
        "爽やかな若さと粋な節回しが同居する明朗な歌声。股旅物からリズム歌謡・ムード歌謡まで幅広く歌いこなした。",
      bio:
        "1960年『潮来笠』で鮮烈デビューし股旅歌謡ブームを牽引。吉永小百合との『いつでも夢を』（1962）と『霧氷』（1966）で日本レコード大賞を2度受賞。舟木一夫・西郷輝彦と「御三家」を形成した。2025年9月逝去。",
      awards: "日本レコード大賞2回（1962・1966）／紅白歌合戦19回出場",
      songIds: ["itakogasa"]
    },
    {
      id: "funaki-kazuo",
      name: "舟木 一夫",
      kana: "ふなき かずお",
      romaji: "Kazuo Funaki",
      seal: "舟",
      era: "legend",
      eraLabel: "礎・レジェンド",
      gender: "male",
      style: "mood",
      styleLabel: "青春歌謡・抒情",
      accent: "#355C7D",
      birthDeath: "1944年生",
      prefecture: "愛知県",
      debutYear: 1963,
      epithet: "元祖御三家・青春歌謡の象徴",
      voiceProfile:
        "甘く澄んだ叙情味と端正なビブラート。学生服姿で歌った瑞々しい歌声は、年齢を重ねて深い渋みを帯びた。",
      bio:
        "1963年『高校三年生』で社会現象を巻き起こし、学園・青春歌謡の一大潮流を生む。『絶唱』『銭形平次』など時代劇主題歌や抒情演歌にも名曲が多く、現在も全国コンサートを精力的に続ける生けるレジェンド。",
      awards: "日本レコード大賞新人賞（1963）・歌唱賞（1966）／紅白歌合戦10回出場",
      songIds: ["koko-sannensei"]
    },
    {
      id: "kitajima-saburo",
      name: "北島 三郎",
      kana: "きたじま さぶろう",
      romaji: "Saburo Kitajima",
      seal: "北",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "male",
      style: "odo",
      styleLabel: "王道・ど演歌",
      accent: "#A4242A",
      birthDeath: "1936年生",
      prefecture: "北海道",
      debutYear: 1962,
      epithet: "演歌界の大御所・サブちゃん",
      voiceProfile:
        "大地を揺るがすような豪快な声量と、北の海風を思わせる豪放かつ温かなこぶし。一節で劇場の空気を変える圧倒的存在感。",
      bio:
        "渋谷での流し修業を経て船村徹に師事し1962年デビュー。『兄弟仁義』『函館の女』『帰ろかな』『与作』『風雪ながれ旅』『北の漁場』『まつり』など数多の金字塔を樹立。紅白歌合戦は前人未到の50回出場。原譲二名義の作曲家としても活躍し、2026年には90歳（卒寿）の記念ステージでも熱唱を届けた。",
      awards: "旭日小綬章（2016）／紅白歌合戦50回出場（大トリ11回）",
      songIds: ["hakodate-no-hito", "yosaku", "matsuri"]
    },
    {
      id: "miyako-harumi",
      name: "都 はるみ",
      kana: "みやこ はるみ",
      romaji: "Harumi Miyako",
      seal: "都",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "female",
      style: "onna",
      styleLabel: "女唄・うなり節",
      accent: "#9C254D",
      birthDeath: "1948年生",
      prefecture: "京都府",
      debutYear: 1964,
      epithet: "魂のうなり「はるみ節」の女王",
      voiceProfile:
        "喉の奥から絞り出す独特の深い「うなり」と豪快なこぶし、圧倒的な声量とドラマ性。演歌をロックにも通じる激情芸術へ押し上げた。",
      bio:
        "1964年『アンコ椿は恋の花』でミリオンヒット。市川昭介との名コンビで『涙の連絡船』『大阪しぐれ』『夫婦坂』、さらに阿久悠×小林亜星『北の宿から』で日本レコード大賞を受賞。1984年に「普通のおばさんになりたい」と一時引退し、1990年復帰後もプロデューサー業を含め演歌界に巨大な影響を与えた（2016年より活動休止中）。",
      awards: "日本レコード大賞（1976『北の宿から』）／紫綬褒章（2010）／紅白歌合戦29回出場",
      songIds: ["anko-tsubaki", "kita-no-yado", "osaka-shigure"]
    },
    {
      id: "kobayashi-sachiko",
      name: "小林 幸子",
      kana: "こばやし さちこ",
      romaji: "Sachiko Kobayashi",
      seal: "幸",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "female",
      style: "onna",
      styleLabel: "女唄・エンターテインメント",
      accent: "#C06C2B",
      birthDeath: "1953年生",
      prefecture: "新潟県",
      debutYear: 1964,
      epithet: "抒情演歌と豪華ステージの「ラスボス」",
      voiceProfile:
        "艶やかで伸びのある高音と、越後の雪景色を思わせる切なく透明感のある叙情表現。豊かな声量でバラードやボカロ曲まで自在に昇華する。",
      bio:
        "10歳で古賀政男にスカウトされデビュー。長い下積み時代を経て1979年『おもいで酒』が200万枚の大ヒットとなり紅白初出場。『雪椿』などの名曲に加え、紅白の豪華衣装で国民的話題を呼び、近年はネット文化とも融合し世代を超えた支持を集める。",
      awards: "日本レコード大賞最優秀歌唱賞（1979）／紅白歌合戦34回出場",
      songIds: ["omoide-zake"]
    },
    {
      id: "suizenji-kiyoko",
      name: "水前寺 清子",
      kana: "すいぜんじ きよこ",
      romaji: "Kiyoko Suizenji",
      seal: "清",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "female",
      style: "odo",
      styleLabel: "人生応援歌・男前演歌",
      accent: "#B85C1C",
      birthDeath: "1945年生",
      prefecture: "熊本県",
      debutYear: 1964,
      epithet: "元気印のチータ・応援歌の女王",
      voiceProfile:
        "歯切れの良いリズム感と晴れやかで張りのあるアルトボイス。暗くなりがちな演歌の世界に太陽のような躍動感をもたらした。",
      bio:
        "星野哲郎に見出され1964年『涙を抱いた渡り鳥』でデビュー。1968年『三百六十五歩のマーチ』は高度経済成長期の日本を励ます国民的応援歌としてミリオンヒットを記録。俳優・司会者としても活躍した。",
      awards: "旭日小綬章（2019）／紅白歌合戦22回連続出場",
      songIds: ["sanbyaku-rokujugo"]
    },
    {
      id: "sen-masao",
      name: "千 昌夫",
      kana: "せん まさお",
      romaji: "Masao Sen",
      seal: "昌",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "male",
      style: "bokyo",
      styleLabel: "望郷演歌",
      accent: "#2D6A4F",
      birthDeath: "1947年生",
      prefecture: "岩手県",
      debutYear: 1965,
      epithet: "アジアにも響く望郷演歌の象徴",
      voiceProfile:
        "澄み渡る伸びやかなハイトーンと素朴で温かな東北の訛り味。郷愁の旋律をまっすぐ心に届ける清冽な歌声。",
      bio:
        "作曲家・遠藤実の内弟子を経て1965年デビュー。『星影のワルツ』が有線放送から火がつき大ヒット。1977年『北国の春』は累計300万枚以上を売り上げ、中国・台湾・東南アジアでも現地語でカバーされ続ける国際的スタンダードとなった。",
      awards: "日本レコード大賞ロングセラー賞／紅白歌合戦16回出場",
      songIds: ["hoshikage-no-waltz", "kitaguni-no-haru"]
    },
    {
      id: "mori-shinichi",
      name: "森 進一",
      kana: "もり しんいち",
      romaji: "Shinichi Mori",
      seal: "森",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "male",
      style: "mood",
      styleLabel: "艶歌・ハスキー魂",
      accent: "#2F3E46",
      birthDeath: "1947年生",
      prefecture: "山梨県（鹿児島県育ち）",
      debutYear: 1966,
      epithet: "唯一無二のハスキーボイス・連続48回紅白",
      voiceProfile:
        "砂を噛むような切実なハスキーボイスと、囁きから絶唱まで振り幅の大きいドラマティックな表現力。演歌とフォーク・ポップスの壁を壊した。",
      bio:
        "1966年『女のためいき』でデビュー。『港町ブルース』『おふくろさん』で不動の地位を築き、1974年には吉田拓郎作曲の『襟裳岬』で日本レコード大賞を受賞し演歌の地平を広げた。『冬のリヴィエラ』など名曲多数。NHK紅白歌合戦48年連続出場は歴代最多連続記録。",
      awards: "日本レコード大賞（1974『襟裳岬』）／旭日小綬章／紅白歌合戦48回連続出場",
      songIds: ["minatomachi-blues", "ofukurosan", "erimo-misaki"]
    },
    {
      id: "chiaki-naomi",
      name: "ちあき なおみ",
      kana: "ちあき なおみ",
      romaji: "Naomi Chiaki",
      seal: "喝",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "female",
      style: "mood",
      styleLabel: "ドラマ歌謡・艶歌",
      accent: "#5D2E46",
      birthDeath: "1947年生",
      prefecture: "東京都",
      debutYear: 1969,
      epithet: "伝説の表現者・一曲に人生を宿す歌手",
      voiceProfile:
        "艶やかで陰影のあるアルトから鬼気迫る絶唱まで、まるで一人芝居のように楽曲世界を憑依させる圧倒的歌唱力。",
      bio:
        "1969年『雨に濡れた慕情』でデビューし、1972年『喝采』で日本レコード大賞を受賞。『四つのお願い』『矢切の渡し（原曲）』『黄昏のビギン』『紅い花』などジャンルを超えた名唱を残す。1992年以降活動休止中ながら、今なお音楽評論家・歌手から最高峰と敬愛される。",
      awards: "日本レコード大賞（1972『喝采』）／紅白歌合戦9回出場",
      songIds: ["kassai"]
    },
    {
      id: "fuji-keiko",
      name: "藤 圭子",
      kana: "ふじ けいこ",
      romaji: "Keiko Fuji",
      seal: "圭",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "female",
      style: "onna",
      styleLabel: "怨歌・ブルース",
      accent: "#3D2B3D",
      birthDeath: "1951–2013",
      prefecture: "岩手県（北海道育ち）",
      debutYear: 1969,
      epithet: "「怨歌」の時代を体現した伝説の歌姫",
      voiceProfile:
        "哀しみの底から響くドスの利いた低音と、切なく掠れるハスキーなブルース感覚。10代にして人生の陰影を体現した。",
      bio:
        "1969年『新宿の女』で鮮烈デビュー。1970年『圭子の夢は夜ひらく』が空前の大ヒットとなり、アルバム『新宿の女／“演歌の星”藤圭子のすべて』はオリコン20週連続1位という金字塔を打ち立てた。娘は宇多田ヒカル。",
      awards: "第1回日本歌謡大賞（1970）／日本レコード大賞大衆賞／紅白歌合戦5回出場",
      songIds: ["keiko-no-yume"]
    },
    {
      id: "maekawa-kiyoshi",
      name: "前川 清",
      kana: "まえかわ きよし",
      romaji: "Kiyoshi Maekawa",
      seal: "清",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "male",
      style: "mood",
      styleLabel: "ムード歌謡・艶歌",
      accent: "#2A4D69",
      birthDeath: "1948年生",
      prefecture: "長崎県",
      debutYear: 1969,
      epithet: "直立不動で魅せる哀愁のボーカリスト",
      voiceProfile:
        "力みなく直立不動のまま放たれる、深く甘く湿り気を帯びたビブラート。ムード歌謡の気品と演歌の情念を兼ね備える。",
      bio:
        "「内山田洋とクール・ファイブ」のリードボーカルとして1969年『長崎は今日も雨だった』で鮮烈デビュー。『噂の女』『そして、神戸』『東京砂漠』などムード歌謡の名曲を連発。ソロ転向後も『雪列車』『花の時・愛の時』などを歌い、現在も全国ツアーやテレビ番組で活躍中。",
      awards: "日本レコード大賞新人賞（1969）／紅白歌合戦29回出場（グループ・ソロ計）",
      songIds: ["nagasaki-wa-kyomo-ame"]
    },
    {
      id: "okawa-eisaku",
      name: "大川 栄策",
      kana: "おおかわ えいさく",
      romaji: "Eisaku Okawa",
      seal: "栄",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "male",
      style: "mood",
      styleLabel: "古賀メロディ・艶歌",
      accent: "#7A4419",
      birthDeath: "1948年生",
      prefecture: "福岡県",
      debutYear: 1969,
      epithet: "古賀政男最後の内弟子・艶歌の語り部",
      voiceProfile:
        "艶っぽく柔らかな中低音と繊細な裏声・こぶしの緩急。大人の恋の切なさをしっとり沁み渡らせる歌唱法。",
      bio:
        "古賀政男に師事し1969年『目ン無い千鳥』でデビュー。1982年『さざんかの宿』が180万枚に迫る大ヒットとなり大ブレイク。『恋吹雪』『男って辛いよな』など古賀メロディの魂を現代に伝え続けている。",
      awards: "日本レコード大賞ロングセラー賞（1983）／紅白歌合戦4回出場",
      songIds: ["sazanka-no-yado"]
    },
    {
      id: "itsuki-hiroshi",
      name: "五木 ひろし",
      kana: "いつき ひろし",
      romaji: "Hiroshi Itsuki",
      seal: "五",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "male",
      style: "odo",
      styleLabel: "王道・変幻自在",
      accent: "#8E2B25",
      birthDeath: "1948年生",
      prefecture: "福井県",
      debutYear: 1971,
      epithet: "日本レコード大賞2度受賞・演歌界の重鎮",
      voiceProfile:
        "繊細なファルセットから力強い唸り、ギター弾き語りまで多彩な技巧を自在に操る完璧主義の表現者。",
      bio:
        "幾度の改名と下積みを経て、オーディション番組『全日本歌謡選手権』10週勝ち抜きを機に1971年「五木ひろし」として『よこはま・たそがれ』で再デビューし大ヒット。『夜空』（1973）と『長良川艶歌』（1984）で日本レコード大賞を2度受賞。『契り』『細雪』『山河』など名曲多数、紅白50回連続出場を達成した。",
      awards: "日本レコード大賞2回（1973・1984）／紫綬褒章（2007）／紅白歌合戦50回連続出場",
      songIds: ["yokohama-tasogare", "nagara-gawa"]
    },
    {
      id: "yashiro-aki",
      name: "八代 亜紀",
      kana: "やしろ あき",
      romaji: "Aki Yashiro",
      seal: "亜",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "female",
      style: "onna",
      styleLabel: "女唄・ハスキーブルース",
      accent: "#2B4C7E",
      birthDeath: "1950–2023",
      prefecture: "熊本県",
      debutYear: 1971,
      epithet: "演歌の女王・トラック野郎の女神",
      voiceProfile:
        "優しく包み込むようなハスキーボイスとジャズ仕込みのブルージーな揺らぎ。泣きと温もりが溶け合う唯一無二の声。",
      bio:
        "銀座のクラブ歌手時代を経て1971年デビュー。『なみだ恋』『愛の終着駅』でブレイクし、阿久悠×浜圭介の『舟唄』（1979）、そして『雨の慕情』（1980）で日本レコード大賞を受賞。ジャズやブルースのアルバムも高く評価され、画家としても活躍。2023年12月に逝去したが、その歌声は永遠に愛され続けている。",
      awards: "日本レコード大賞（1980『雨の慕情』）／文化庁長官表彰／紅白歌合戦23回出場",
      songIds: ["namidakoi", "funauta", "ame-no-bojo"]
    },
    {
      id: "tendo-yoshimi",
      name: "天童 よしみ",
      kana: "てんどう よしみ",
      romaji: "Yoshimi Tendo",
      seal: "天",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "female",
      style: "odo",
      styleLabel: "王道・人情演歌",
      accent: "#B83B2B",
      birthDeath: "1954年生",
      prefecture: "和歌山県（大阪府育ち）",
      debutYear: 1970,
      epithet: "圧倒的声量と人情味の国民的歌手",
      voiceProfile:
        "小柄な体から放たれる驚異的な声量と、聴く者の涙腺と笑顔を同時に刺激する温かな浪花の人情味。",
      bio:
        "アニメ『いなかっぺ大将』主題歌「大ちゃん数え唄」で注目されたのち、長い下積みを経て1985年『道頓堀人情』で再起。1996年『珍島物語』がミリオンセラーとなり国民的スターへ。2026年のNHK紅白歌合戦にも出場が決定するなど第一線で輝き続けている。",
      awards: "日本レコード大賞最優秀歌唱賞／紅白歌合戦30回以上出場",
      songIds: ["tonbori-ninjo", "chindo-monogatari"]
    },
    {
      id: "mori-masako",
      name: "森 昌子",
      kana: "もり まさこ",
      romaji: "Masako Mori",
      seal: "昌",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "female",
      style: "onna",
      styleLabel: "女唄・正統派",
      accent: "#8E4A65",
      birthDeath: "1958年生",
      prefecture: "栃木県",
      debutYear: 1972,
      epithet: "花の中三トリオ・涙の正統派女唄",
      voiceProfile:
        "透き通る伸びやかさと、少女期から際立っていた切ない表現力。日本人の琴線に触れる端正な節回し。",
      bio:
        "オーディション番組『スター誕生!』初代グランドチャンピオンとして1972年『せんせい』でデビュー。山口百恵・桜田淳子と「花の中三トリオ」として人気を博しつつ本格演歌へ歩みを進め、『哀しみ本線日本海』『越冬つばめ』などの名曲を残した（2019年芸能界引退）。",
      awards: "日本レコード大賞最優秀歌唱賞（1983『越冬つばめ』）／紅白歌合戦15回出場",
      songIds: ["etto-tsubame"]
    },
    {
      id: "ishikawa-sayuri",
      name: "石川 さゆり",
      kana: "いしかわ さゆり",
      romaji: "Sayuri Ishikawa",
      seal: "彩",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "female",
      style: "onna",
      styleLabel: "女唄・日本の叙情",
      accent: "#9E1B32",
      birthDeath: "1958年生",
      prefecture: "熊本県",
      debutYear: 1973,
      epithet: "日本の四季と情念を体現する名歌手",
      voiceProfile:
        "凛とした気品と艶やかな色気、張り裂けるような情念の絶唱まで自在に操る日本屈指の表現力。着物姿の所作まで一つの総合芸術。",
      bio:
        "1973年デビュー。1977年『津軽海峡・冬景色』が日本レコード大賞歌唱賞に輝き国民的ヒット。1986年『天城越え』とともに日本の演歌を代表する二大金字塔を打ち立てた。『波止場しぐれ』『風の盆恋歌』など名作多数。近年はロックやジャズの表現者とも協働し、2026年紅白にも出場決定。",
      awards: "紫綬褒章（2019）／日本レコード大賞最優秀歌唱賞／紅白歌合戦紅組歴代最多出場",
      songIds: ["tsugaru-kaikyo", "amagi-goe"]
    },
    {
      id: "teresa-teng",
      name: "テレサ・テン",
      kana: "てれさ てん",
      romaji: "Teresa Teng",
      seal: "麗",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "female",
      style: "mood",
      styleLabel: "アジアの艶歌・抒情",
      accent: "#B5485D",
      birthDeath: "1953–1995",
      prefecture: "台湾（雲林県）",
      debutYear: 1974,
      epithet: "永遠のアジアの歌姫（鄧麗君）",
      voiceProfile:
        "絹のように滑らかで透明感あふれる歌声と、日本語の母音を美しく響かせる繊細な情感表現。国境を超えて愛される普遍的魅力。",
      bio:
        "1974年『今夜かしら明日かしら』で日本デビューし、同年の『空港』で日本レコード大賞新人賞。1984年からの再始動では荒木とよひさ×三木たかしの『つぐない』『愛人』『時の流れに身をまかせ』で日本有線大賞3年連続グランプリの偉業を達成。日本演歌・歌謡曲をアジア全域へ広めた。",
      awards: "日本有線大賞3年連続グランプリ（1984–1986）／紅白歌合戦3回出場",
      songIds: ["kuko", "tsugunai", "toki-no-nagare"]
    },
    {
      id: "hosokawa-takashi",
      name: "細川 たかし",
      kana: "ほそかわ たかし",
      romaji: "Takashi Hosokawa",
      seal: "細",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "male",
      style: "bokyo",
      styleLabel: "民謡系・ハイトーン",
      accent: "#1F5673",
      birthDeath: "1950年生",
      prefecture: "北海道",
      debutYear: 1975,
      epithet: "日本レコード大賞2連覇・民謡仕込みの超絶高音",
      voiceProfile:
        "民謡で鍛えた突き抜けるような超高音と、軽快なリズムから重厚な望郷歌まで歌い切る圧倒的喉の強さ。",
      bio:
        "札幌・ススキノのクラブ歌手から1975年『心のこり』でデビューしレコード大賞最優秀新人賞。1982年『北酒場』、1983年『矢切の渡し』で史上初の日本レコード大賞2年連続受賞を達成。『浪花節だよ人生は』『望郷じょんから』など名曲多数。2025〜2026年には芸道50年を迎え『カムイ岬』など精力的に活動中。",
      awards: "日本レコード大賞2年連続（1982・1983）／紅白歌合戦39回出場",
      songIds: ["kokoronokori", "kita-sakaba", "yagiri-no-watashi"]
    },
    {
      id: "kawanaka-miyuki",
      name: "川中 美幸",
      kana: "かわなか みゆき",
      romaji: "Miyuki Kawanaka",
      seal: "美",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "female",
      style: "onna",
      styleLabel: "人情・夫婦演歌",
      accent: "#B24C63",
      birthDeath: "1955年生",
      prefecture: "大阪府",
      debutYear: 1977,
      epithet: "温かな微笑みと夫婦演歌の名手",
      voiceProfile:
        "ふくよかで包み込むような中音域と、聴き手に寄り添う温かな語り口。夫婦の情愛や母子の絆を情感豊かに描く。",
      bio:
        "1973年の初デビュー後、1977年に川中美幸へ改名再出発。1980年『ふたり酒』がミリオンセラーとなり紅白初出場。『二輪草』『豊後水道』『遣らずの雨』など息の長いヒット曲を持ち、明るく親しみやすい人柄でも人気を博す。",
      awards: "日本レコード大賞優秀作品賞多数／紅白歌合戦24回出場",
      songIds: ["futari-zake"]
    },
    {
      id: "yoshi-ikuzo",
      name: "吉 幾三",
      kana: "よし いくぞう",
      romaji: "Ikuzo Yoshi",
      seal: "吉",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "male",
      style: "bokyo",
      styleLabel: "望郷・シンガーソングライター",
      accent: "#3B5249",
      birthDeath: "1952年生",
      prefecture: "青森県",
      debutYear: 1973,
      epithet: "演歌界屈指のマルチな自作自演家",
      voiceProfile:
        "津軽の風雪を感じさせる渋みと温もり、語りかけるような絶妙の間合い。コミックソングから泣かせる本格演歌まで変幻自在。",
      bio:
        "1977年『俺はぜったい!プレスリー』、1984年『俺ら東京さ行ぐだ』で独創的才能を示したのち、1986年自作の『雪國』でオリコン1位の大ヒット。『酒よ』『酔歌』『海峡』など自ら作詞作曲した名曲を次々と生み、真田ナオキら後進の楽曲プロデュースでも手腕を発揮。",
      awards: "日本レコード大賞最優秀歌唱賞（1989）／紅白歌合戦16回出場",
      songIds: ["yukiguni", "sake-yo"]
    },
    {
      id: "matsubara-nobue",
      name: "松原 のぶえ",
      kana: "まつばら のぶえ",
      romaji: "Nobue Matsubara",
      seal: "伸",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "female",
      style: "onna",
      styleLabel: "女唄・正統派",
      accent: "#8A3E52",
      birthDeath: "1961–2026",
      prefecture: "大分県",
      debutYear: 1979,
      epithet: "芯の通った正統派女唄の継承者",
      voiceProfile:
        "真っ直ぐ伸びる張りのある声と、切なさを凛と歌い上げる端正な節回し。女心の強さと哀しみを品よく表現した。",
      bio:
        "北島三郎の勧めをきっかけに1979年『おんなの出船』でデビューし新人賞を総なめ。『演歌みち』『なみだの桟橋』『男なら』『蛍』など数々の名曲で昭和〜平成の演歌界を彩り、紅白歌合戦には7回出場。2026年9月に逝去し、多くのファンと演歌界から惜しまれた。",
      awards: "日本レコード大賞新人賞（1979）／紅白歌合戦7回出場",
      songIds: ["onna-no-defune"]
    },
    {
      id: "yamamoto-joji",
      name: "山本 譲二",
      kana: "やまもと じょうじ",
      romaji: "Joji Yamamoto",
      seal: "譲",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "male",
      style: "odo",
      styleLabel: "王道・男唄",
      accent: "#4A3F35",
      birthDeath: "1950年生",
      prefecture: "山口県",
      debutYear: 1974,
      epithet: "北島門下の熱き男気ボイス",
      voiceProfile:
        "男らしい太さと哀愁の滲むビブラート、ギター弾き語りもこなす骨太で情熱的なボーカル。",
      bio:
        "高校球児から歌手を志し上京、北島三郎の付き人として修業を積む。1980年『みちのくひとり旅』がロングヒットの末ミリオンセラーとなり紅白初出場。『花も嵐も』『浪漫-ROMAN-』など男気と哀愁の歌で長年にわたり愛され続けている。",
      awards: "日本レコード大賞ロングセラー賞（1981）／紅白歌合戦11回出場",
      songIds: ["michinoku-hitoritabi"]
    },
    {
      id: "toba-ichiro",
      name: "鳥羽 一郎",
      kana: "とば いちろう",
      romaji: "Ichiro Toba",
      seal: "海",
      era: "showa-golden",
      eraLabel: "昭和黄金期",
      gender: "male",
      style: "odo",
      styleLabel: "海の男唄・ど演歌",
      accent: "#1B4965",
      birthDeath: "1952年生",
      prefecture: "三重県",
      debutYear: 1982,
      epithet: "潮の香りを纏う海の男唄",
      voiceProfile:
        "荒波に負けない図太く硬派な低中音と、飾らない真っ直ぐなこぶし。漁師の実体験が声の説得力に宿る。",
      bio:
        "遠洋マグロ漁船の船員を経て作曲家・船村徹に師事。1982年、星野哲郎作詞・船村徹作曲の『兄弟船』でデビューし大ヒット。以降『下北漁港』『海の祈り』『カサブランカ・グッバイ』など海の男唄の第一人者として君臨。実弟は山川豊、次男は木村徹二。",
      awards: "日本歌謡大賞放送音楽新人賞／紅白歌合戦20回出場",
      songIds: ["kyodaibune"]
    },
    {
      id: "shimazu-aya",
      name: "島津 亜矢",
      kana: "しまづ あや",
      romaji: "Aya Shimazu",
      seal: "亜",
      era: "showa-heisei",
      eraLabel: "昭和後期〜平成",
      gender: "female",
      style: "crossover",
      styleLabel: "超絶歌唱・クロスオーバー",
      accent: "#8F2D56",
      birthDeath: "1971年生",
      prefecture: "熊本県",
      debutYear: 1986,
      epithet: "ジャンルを凌駕する「歌怪獣」",
      voiceProfile:
        "圧倒的な声量・音域・リズム感・こぶしのキレを兼ね備え、演歌・歌謡浪曲から洋楽ソウル・J-POP・ビッグバンドジャズまで原曲以上の迫力で歌い切る怪物級ボーカリスト。",
      bio:
        "1986年『袴をはいた渡り鳥』でデビュー。『感謝状〜母へのメッセージ〜』『帰らんちゃよか』『大器晩成』など魂を揺さぶる演歌・股旅物の名唱に加え、カバーアルバム『SINGER』シリーズやテレビ歌唱で“歌怪獣”の名を轟かせる。2026年にはデビュー40周年ツアーを展開。",
      awards: "紅白歌合戦8回出場／カバーアルバム『SINGER』シリーズ大ヒット",
      songIds: ["kanshajou"]
    },
    {
      id: "sakamoto-fuyumi",
      name: "坂本 冬美",
      kana: "さかもと ふゆみ",
      romaji: "Fuyumi Sakamoto",
      seal: "冬",
      era: "showa-heisei",
      eraLabel: "昭和後期〜平成",
      gender: "female",
      style: "odo",
      styleLabel: "男唄＆艶やか女唄",
      accent: "#A61C3C",
      birthDeath: "1967年生",
      prefecture: "和歌山県",
      debutYear: 1987,
      epithet: "凛とした男唄と妖艶な女唄の両翼",
      voiceProfile:
        "潔い切れ味のある高音と歯切れの良いこぶし、それでいてバラードでは吐息まで切なく響かせる抜群の表現力。",
      bio:
        "猪俣公章の内弟子を経て1987年『あばれ太鼓』で鮮烈デビュー。1994年『夜桜お七』で新境地を開き、2009年『また君に恋してる』で世代を超えた大ヒットを記録。二葉百合子から歌謡浪曲も受け継ぎ、2026年にはデビュー40周年＆紅白出場と演歌界を牽引し続けている。",
      awards: "日本レコード大賞最優秀歌唱賞／紅白歌合戦35回以上出場",
      songIds: ["abare-daiko", "yozakura-oshichi", "mata-kimi-ni"]
    },
    {
      id: "godai-natsuko",
      name: "伍代 夏子",
      kana: "ごだい なつこ",
      romaji: "Natsuko Godai",
      seal: "夏",
      era: "showa-heisei",
      eraLabel: "昭和後期〜平成",
      gender: "female",
      style: "onna",
      styleLabel: "女唄・艶やか和装",
      accent: "#7E354D",
      birthDeath: "1961年生",
      prefecture: "東京都",
      debutYear: 1987,
      epithet: "気品と艶を湛える正統派女唄",
      voiceProfile:
        "凛とした佇まいと澄んだ艶のある声。恋に耐える女性の可憐さと芯の強さを、品格ある節回しで紡ぐ。",
      bio:
        "複数の芸名での経験を経て1987年「伍代夏子」として『戻り川』で再デビュー。1990年『忍ぶ雨』で大ブレイクし紅白初出場。『恋挽歌』『鳴門海峡』『ひとり酒』など端正な女唄の名曲を多数発表し、平成の演歌美人歌手ブームを牽引した。",
      awards: "日本レコード大賞優秀作品賞／紅白歌合戦22回出場",
      songIds: ["shinobu-ame"]
    },
    {
      id: "kozai-kaori",
      name: "香西 かおり",
      kana: "こうざい かおり",
      romaji: "Kaori Kozai",
      seal: "香",
      era: "showa-heisei",
      eraLabel: "昭和後期〜平成",
      gender: "female",
      style: "mood",
      styleLabel: "粋な艶歌・民謡仕込み",
      accent: "#6A3E52",
      birthDeath: "1963年生",
      prefecture: "大阪府",
      debutYear: 1988,
      epithet: "民謡の技と都会的センスが交差する艶歌",
      voiceProfile:
        "民謡で培った確かな発声とこぶしを土台に、大人の色気と洒落た都会味を纏わせる巧みな表現力。",
      bio:
        "銀行員時代に民謡大会で実績を積み、1988年『雨酒場』でデビューしレコード大賞新人賞。1991年『流恋草』に続き、1993年には玉置浩二作曲・久世光彦（市川睦月）作詞の『無言坂』で日本レコード大賞を受賞し、演歌の新たな美学を示した。",
      awards: "日本レコード大賞（1993『無言坂』）／紅白歌合戦19回出場",
      songIds: ["mugonzaka"]
    },
    {
      id: "fuji-ayako",
      name: "藤 あや子",
      kana: "ふじ あやこ",
      romaji: "Ayako Fuji",
      seal: "藤",
      era: "showa-heisei",
      eraLabel: "昭和後期〜平成",
      gender: "female",
      style: "onna",
      styleLabel: "女唄・艶歌",
      accent: "#943A4E",
      birthDeath: "1961年生",
      prefecture: "秋田県",
      debutYear: 1989,
      epithet: "艶やかな美声と自作詞曲の才",
      voiceProfile:
        "秋田民謡で鍛えた滑らかな節回しと、しっとり色香の漂う柔らかなビブラート。妖艶さと清潔感が同居する声。",
      bio:
        "1989年『おんな』で藤あや子として再デビュー。1992年『こころ酒』がロングヒットとなり紅白初出場。『むらさき雨情』『雪深深』など大ヒットを重ねるほか、「小野彩」名義での作詞作曲や二葉百合子直伝の歌謡浪曲など多才な活躍を続ける。",
      awards: "日本有線大賞グランプリ（1992『こころ酒』）／紅白歌合戦21回出場",
      songIds: ["kokoro-zake"]
    },
    {
      id: "nagayama-yoko",
      name: "長山 洋子",
      kana: "ながやま ようこ",
      romaji: "Yoko Nagayama",
      seal: "洋",
      era: "showa-heisei",
      eraLabel: "昭和後期〜平成",
      gender: "female",
      style: "bokyo",
      styleLabel: "津軽三味線・華の演歌",
      accent: "#B03047",
      birthDeath: "1968年生",
      prefecture: "東京都",
      debutYear: 1993,
      epithet: "津軽三味線立ち弾きの演歌スター",
      voiceProfile:
        "ポップス仕込みの明快なリズム感と、澤田流名取としての本格的津軽三味線の響きが融合した華やかでキレのある歌唱。",
      bio:
        "1984年にアイドル歌手として『春はSA・RA SA・RA』『ヴィーナス』等で活躍後、1993年『蜩 -ひぐらし-』で演歌歌手へ転向し大成功。『捨てられて』『じょんから女節』では艶やかな着物姿で津軽三味線を立ち弾きする独自のスタイルを確立した。",
      awards: "日本レコード大賞優秀作品賞・最優秀歌唱賞／紅白歌合戦14回出場",
      songIds: ["jongara-onnabushi"]
    },
    {
      id: "mizumori-kaori",
      name: "水森 かおり",
      kana: "みずもり かおり",
      romaji: "Kaori Mizumori",
      seal: "旅",
      era: "showa-heisei",
      eraLabel: "昭和後期〜平成",
      gender: "female",
      style: "gotochi",
      styleLabel: "ご当地演歌・旅情",
      accent: "#28666E",
      birthDeath: "1973年生",
      prefecture: "東京都",
      debutYear: 1995,
      epithet: "日本全国を歌い継ぐ「ご当地ソングの女王」",
      voiceProfile:
        "伸びやかで透明感のある高音と、日本の名勝の風や海原を目の前に映し出すスケール感あふれる叙情表現。",
      bio:
        "1995年デビュー。2003年『鳥取砂丘』が1年以上のロングセラーとなり紅白初出場。以来『釧路湿原』『五能線』『松島紀行』『安芸の宮島』など全国47都道府県に迫るご当地演歌を歌い続け、2026年紅白にも連続出場を続ける現代演歌の顔。",
      awards: "日本レコード大賞優秀作品賞多数／紅白歌合戦20回以上連続出場",
      songIds: ["tottori-sakyu"]
    },
    {
      id: "ichikawa-yukino",
      name: "市川 由紀乃",
      kana: "いちかわ ゆきの",
      romaji: "Yukino Ichikawa",
      seal: "雪",
      era: "showa-heisei",
      eraLabel: "昭和後期〜平成",
      gender: "female",
      style: "onna",
      styleLabel: "王道女唄・叙情",
      accent: "#3D5A80",
      birthDeath: "1976年生",
      prefecture: "埼玉県",
      debutYear: 1993,
      epithet: "不屈の歩みと情感あふれる王道女唄",
      voiceProfile:
        "繊細な息遣いから切なく張り上げるサビまで、一語一語に深い物語を宿す正統派女唄の極み。",
      bio:
        "1993年デビュー。4年半の活動休止など苦節を乗り越えて復帰し、『命咲かせて』『心かさねて』のヒットで2016年念願の紅白初出場。闘病による休養を経て2025年『朧』で華麗に復帰、2026年は『ちりぬるを』や台湾公演でも喝采を浴びた。",
      awards: "日本レコード大賞最優秀歌唱賞（2019）／紅白歌合戦2回出場",
      songIds: ["kokoro-kasanete"]
    },
    {
      id: "hikawa-kiyoshi",
      name: "氷川 きよし (+KIINA.)",
      kana: "ひかわ きよし",
      romaji: "Kiyoshi Hikawa + KIINA.",
      seal: "氷",
      era: "reiwa-modern",
      eraLabel: "平成〜令和",
      gender: "male",
      style: "crossover",
      styleLabel: "王道演歌×ジャンル越境",
      accent: "#9B2226",
      birthDeath: "1977年生",
      prefecture: "福岡県",
      debutYear: 2000,
      epithet: "平成演歌の貴公子から表現の自由の象徴へ",
      voiceProfile:
        "瑞々しく芯のある伸びやかな声、キレの良い正統派こぶしから、ロック・アニメソング・ポップスまで圧倒的スケールで歌い上げる変幻自在の歌唱力。",
      bio:
        "作曲家・水森英夫に師事し、2000年『箱根八里の半次郎』で衝撃デビュー。2002年『きよしのズンドコ節』、2006年『一剣』での日本レコード大賞など平成演歌ブームの立役者に。令和に入り『限界突破×サバイバー』等でジャンルを超越。休養を経て2024年8月に「氷川きよし+KIINA.」として活動再開し、2026年も『ほど酔い酒』や全国ツアーで輝きを放つ。",
      awards: "日本レコード大賞（2006『一剣』）・最優秀新人賞（2000）／紅白歌合戦24回出場",
      songIds: ["hakone-hachiri", "kiyoshi-no-zundoko"]
    },
    {
      id: "yamauchi-keisuke",
      name: "山内 惠介",
      kana: "やまうち けいすけ",
      romaji: "Keisuke Yamauchi",
      seal: "惠",
      era: "reiwa-modern",
      eraLabel: "平成〜令和",
      gender: "male",
      style: "mood",
      styleLabel: "演歌の貴公子・華麗",
      accent: "#8C3B4A",
      birthDeath: "1983年生",
      prefecture: "福岡県",
      debutYear: 2001,
      epithet: "演歌界の貴公子・華やかな表現者",
      voiceProfile:
        "甘く艶のある美声と繊細な表情付け、軽快なビート演歌からしっとりした恋唄まで華麗に魅せる表現力。",
      bio:
        "17歳で水森英夫に見出され2001年『霧情』でデビュー。地道なキャンペーン活動で全国に熱烈なファンを築き、2015年『スポットライト』で念願の紅白初出場、以来10年連続出場を達成。『恋する街角』『紅の蝶』など多彩な作品で演歌シーンを華やかに彩る。",
      awards: "日本レコード大賞優秀作品賞／紅白歌合戦10年連続出場（2015–2024）",
      songIds: ["spotlight"]
    },
    {
      id: "miyama-hiroshi",
      name: "三山 ひろし",
      kana: "みやま ひろし",
      romaji: "Hiroshi Miyama",
      seal: "山",
      era: "reiwa-modern",
      eraLabel: "平成〜令和",
      gender: "male",
      style: "odo",
      styleLabel: "王道・ビタミンボイス",
      accent: "#3A6B35",
      birthDeath: "1980年生",
      prefecture: "高知県",
      debutYear: 2009,
      epithet: "安心感と活力の「ビタミンボイス」",
      voiceProfile:
        "温かみと伸びのある張りの良い中音域。端正なこぶしと朗らかな語りで、聴く人に元気を届ける“ビタミンボイス”。",
      bio:
        "中村典正・松前ひろ子夫妻に師事し2009年『人恋酒場』でデビュー。2015年『お岩木山』の大ヒットで紅白初出場を果たし、けん玉世界記録挑戦のステージでも年末の風物詩に。歌謡浪曲や落語にも挑戦する多才な実力派。",
      awards: "日本レコード大賞優秀作品賞／紅白歌合戦10年連続出場（2015–2024）",
      songIds: ["oiwakiyama"]
    },
    {
      id: "fukuda-kohei",
      name: "福田 こうへい",
      kana: "ふくだ こうへい",
      romaji: "Kohei Fukuda",
      seal: "福",
      era: "reiwa-modern",
      eraLabel: "平成〜令和",
      gender: "male",
      style: "bokyo",
      styleLabel: "東北民謡・魂の高音",
      accent: "#264653",
      birthDeath: "1976年生",
      prefecture: "岩手県",
      debutYear: 2012,
      epithet: "民謡日本一が放つ魂のハイトーン",
      voiceProfile:
        "東北民謡の頂点を極めた圧倒的な声量、鳥肌が立つほど澄み渡る高音と緻密なこぶし。一声で聴衆を魅了する本格派。",
      bio:
        "民謡歌手・福田岩月を父に持ち、2012年日本民謡フェスティバルでグランプリ受賞。同年『南部蝉しぐれ』で演歌デビューすると東日本大震災後の東北への想いとも重なりロングヒット、2013年紅白初出場を果たした。2026年にはデビュー15周年ツアーを展開。",
      awards: "日本レコード大賞新人賞（2013）／紅白歌合戦4回出場",
      songIds: ["nanbu-semishigure"]
    },
    {
      id: "oka-midori",
      name: "丘 みどり",
      kana: "おか みどり",
      romaji: "Midori Oka",
      seal: "緑",
      era: "reiwa-modern",
      eraLabel: "平成〜令和",
      gender: "female",
      style: "onna",
      styleLabel: "ミステリアス演歌・演劇的",
      accent: "#2E6F40",
      birthDeath: "1984年生",
      prefecture: "兵庫県",
      debutYear: 2005,
      epithet: "物語を妖艶に演じるミステリアス演歌",
      voiceProfile:
        "民謡仕込みの確かな歌唱力に、舞台女優のように鬼気迫る感情表現と繊細な息遣いを重ねるドラマチックな歌声。",
      bio:
        "2005年『おけさ渡り鳥』でデビュー。上京・移籍を転機に『霧の川』『佐渡の夕笛』がヒットし2017年紅白初出場。以降『鳰の湖』『紙の鶴』『雪陽炎』など物語性の強い“ミステリアス演歌”で独自の世界観を築く。",
      awards: "紅白歌合戦3年連続出場（2017–2019）",
      songIds: ["sado-no-yubue"]
    },
    {
      id: "sanada-naoki",
      name: "真田 ナオキ",
      kana: "さなだ なおき",
      romaji: "Naoki Sanada",
      seal: "真",
      era: "reiwa-modern",
      eraLabel: "令和・新世代",
      gender: "male",
      style: "crossover",
      styleLabel: "ノックアウトボイス・新世代",
      accent: "#7F2929",
      birthDeath: "1989年生",
      prefecture: "埼玉県",
      debutYear: 2016,
      epithet: "吉幾三門下の「ノックアウトボイス」",
      voiceProfile:
        "一度聴いたら忘れられない強烈なハスキー＆ワイルドな“ノックアウトボイス”。ロック的な衝動と昭和歌謡の色気を併せ持つ。",
      bio:
        "東日本大震災の復興支援歌唱に感銘を受け歌手を志し、独自のハスキーボイスを磨いて吉幾三に弟子入り。2020年メジャーデビュー曲『恵比寿』で日本レコード大賞最優秀新人賞を受賞。『酔えねぇよ！』『246』など令和演歌シーンに新風を吹き込んでいる。",
      awards: "日本レコード大賞最優秀新人賞（2020『恵比寿』）",
      songIds: ["ebisu"]
    },
    {
      id: "tatsumi-yuto",
      name: "辰巳 ゆうと",
      kana: "たつみ ゆうと",
      romaji: "Yuto Tatsumi",
      seal: "辰",
      era: "reiwa-modern",
      eraLabel: "令和・新世代",
      gender: "male",
      style: "crossover",
      styleLabel: "演歌第七世代・正統派",
      accent: "#2A5C8A",
      birthDeath: "1998年生",
      prefecture: "大阪府",
      debutYear: 2018,
      epithet: "爽やかさと本格歌唱の演歌第七世代エース",
      voiceProfile:
        "澄んだ伸びやかなテナーと正統派のこぶし。力強い演歌から洗練された歌謡ポップスまで自在に表現する。",
      bio:
        "大学在学中のストリートライブを経て2018年『下町純情』でデビューし日本レコード大賞最優秀新人賞を受賞。『誘われてエデン』『心機一転』『運命の夏』、そして2026年ロングヒットの『ロンリー・ジェネレーション』など着実にキャリアを重ねる令和世代の中心人物。",
      awards: "日本レコード大賞最優秀新人賞（2018『下町純情』）",
      songIds: ["lonely-generation"]
    },
    {
      id: "niihama-leon",
      name: "新浜 レオン",
      kana: "にいはま れおん",
      romaji: "Leon Niihama",
      seal: "獅",
      era: "reiwa-modern",
      eraLabel: "令和・新世代",
      gender: "male",
      style: "crossover",
      styleLabel: "令和歌謡・クロスオーバー",
      accent: "#B8332A",
      birthDeath: "1996年生",
      prefecture: "千葉県",
      debutYear: 2019,
      epithet: "令和元日デビュー・紅白3年連続の次世代スター",
      voiceProfile:
        "華やかで張りがありストレートに突き抜ける熱唱スタイル。昭和歌謡・演歌の熱量を全身で表現する情熱的パフォーマンス。",
      bio:
        "演歌歌手・髙城靖雄を父に持ち、令和元年5月1日に『離さない 離さない』でデビュー。2024年に所ジョージ作詞作曲・木梨憲武プロデュース『全てあげよう』が大ブレイクし紅白初出場、2026年まで3年連続の紅白出場を決めるなど令和演歌・歌謡界を牽引している。",
      awards: "日本レコード大賞新人賞（2019）・優秀作品賞（2025）／紅白歌合戦3年連続出場（2024–2026）",
      songIds: ["subete-ageyo"]
    }
  ];

  const ENKA_SONGS = [
    {
      id: "oppekepe",
      title: "オッペケペー節",
      year: 1888,
      decade: "pre1960",
      singerId: null,
      singerName: "川上 音二郎",
      lyricist: "川上 音二郎",
      composer: "伝承節（壮士節）",
      region: "kinki",
      regionLabel: "全国・寄席（大阪発）",
      theme: "life",
      themeLabel: "人生・風刺",
      scale: "リズム語り・音頭調",
      award: "演歌の源流・明治の社会現象",
      labelColor: "#6B4226",
      note:
        "自由民権運動から生まれた「演説歌（演歌）」を全国区へ押し上げた明治の大流行歌。赤い陣羽織に白鉢巻で扇子を振り、欧化主義や権力者を痛快に風刺した語り芸は、庶民の声を代弁する演歌の原点となった。"
    },
    {
      id: "kago-no-tori",
      title: "籠の鳥",
      year: 1924,
      decade: "pre1960",
      singerId: null,
      singerName: "鳥取 春陽（演歌師・映画主題歌）",
      lyricist: "千野 かほる",
      composer: "鳥取 春陽",
      region: "nationwide",
      regionLabel: "全国（大正の街角）",
      theme: "onna",
      themeLabel: "女心・情念",
      scale: "ヨナ抜き短音階",
      award: "大正ヴァイオリン演歌の金字塔",
      labelColor: "#5C4033",
      note:
        "関東大震災後の人々の寂しさに寄り添い、全国で空前の大流行を巻き起こした大正演歌の代表作。演歌師がヴァイオリンを奏でながら街角で歌い、のちの短調演歌の哀愁表現を決定づけた。"
    },
    {
      id: "sake-wa-namida",
      title: "酒は涙か溜息か",
      year: 1931,
      decade: "pre1960",
      singerId: null,
      singerName: "藤山 一郎",
      lyricist: "高橋 掬太郎",
      composer: "古賀 政男",
      region: "nationwide",
      regionLabel: "全国（昭和の酒場）",
      theme: "sake",
      themeLabel: "酒・夜・盛り場",
      scale: "ヨナ抜き短音階（古賀メロディ）",
      award: "古賀メロディ誕生の記念碑",
      labelColor: "#7F3B2D",
      note:
        "日本の大衆音楽史を塗り替えた古賀政男の出世作。ギターの物悲しいアルペジオとヨナ抜き短音階、「酒」と「恋の切なさ」を結びつけた世界観は、その後の酒場演歌すべての源流となった。"
    },
    {
      id: "kage-wo-shitaite",
      title: "影を慕いて",
      year: 1932,
      decade: "pre1960",
      singerId: null,
      singerName: "藤山 一郎（のち森進一ら名唱）",
      lyricist: "古賀 政男",
      composer: "古賀 政男",
      region: "kanto",
      regionLabel: "関東・伊豆（発想の地）",
      theme: "onna",
      themeLabel: "哀愁・恋情",
      scale: "ヨナ抜き短音階（古賀メロディ）",
      award: "昭和歌謡永遠のスタンダード",
      labelColor: "#3D405B",
      note:
        "古賀政男が作詞・作曲ともに手がけた不朽の名作。静かな夜に面影を慕う切実なメロディは、森進一や美空ひばりら世代を超えた演歌歌手に歌い継がれ、今なお日本の哀愁の代名詞となっている。"
    },
    {
      id: "kanashiki-kuchibue",
      title: "悲しき口笛",
      year: 1949,
      decade: "pre1960",
      singerId: "misora-hibari",
      singerName: "美空 ひばり",
      lyricist: "藤浦 洸",
      composer: "万城目 正",
      region: "kanto",
      regionLabel: "関東（横浜・港）",
      theme: "sea",
      themeLabel: "港・戦後の希望",
      scale: "短調歌謡・スウィング感",
      award: "戦後歌謡の幕開け・45万枚超ヒット",
      labelColor: "#8B2635",
      note:
        "当時12歳の美空ひばりが主演映画の主題歌として歌い、戦後の焼け跡に希望の灯をともしたデビュー期の大ヒット。シルクハット姿で歌う愛らしさと大人顔負けの哀愁表現が日本中を驚かせた。"
    },
    {
      id: "akai-lamp",
      title: "赤いランプの終列車",
      year: 1952,
      decade: "pre1960",
      singerId: "kasuga-hachiro",
      singerName: "春日 八郎",
      lyricist: "大倉 芳郎",
      composer: "江口 夜詩",
      region: "nationwide",
      regionLabel: "全国（夜の駅舎）",
      theme: "travel",
      themeLabel: "旅情・別離",
      scale: "ヨナ抜き短音階",
      award: "現代演歌の出発点と評される名曲",
      labelColor: "#9A2A2A",
      note:
        "春日八郎のデビュー曲にして、戦後の「演歌」スタイルの出発点と位置づけられる一曲。終列車のテールランプに別れの寂しさを重ねる情景描写と、控えめながら胸を打つこぶしが絶品。"
    },
    {
      id: "otomisan",
      title: "お富さん",
      year: 1954,
      decade: "pre1960",
      singerId: "kasuga-hachiro",
      singerName: "春日 八郎",
      lyricist: "山崎 正",
      composer: "渡久地 政信",
      region: "kanto",
      regionLabel: "関東（江戸・玄冶店）",
      theme: "life",
      themeLabel: "江戸情緒・粋",
      scale: "軽快な三味線調・和洋折衷",
      award: "ミリオンセラー・社会現象",
      labelColor: "#B34A2F",
      note:
        "歌舞伎『与話情浮名横櫛』を題材に、三味線と軽快なリズムで江戸前の粋を弾けさせた大ヒット作。街角で子どもまで口ずさむ社会現象となり、歌謡曲の娯楽性を大きく広げた。"
    },
    {
      id: "rinngo-mura",
      title: "リンゴ村から",
      year: 1956,
      decade: "pre1960",
      singerId: "mihashi-michiya",
      singerName: "三橋 美智也",
      lyricist: "矢野 亮",
      composer: "林 伊佐緒",
      region: "tohoku",
      regionLabel: "東北（北国のリンゴ村）",
      theme: "bokyo",
      themeLabel: "望郷・故郷",
      scale: "ヨナ抜き長音階・民謡調",
      award: "高度成長期・集団就職の望郷アンセム",
      labelColor: "#2E6F40",
      note:
        "都会へ出た若者たちが故郷を想う「望郷演歌」の原点を築いた三橋美智也の代表曲。抜けるような高音とこぶしが、秋空の下のリンゴ畑と帰らぬ初恋の記憶を鮮やかに浮かび上がらせる。"
    },
    {
      id: "tokyo-dayo-okkasan",
      title: "東京だョおっ母さん",
      year: 1957,
      decade: "pre1960",
      singerId: "shimakura-chiyoko",
      singerName: "島倉 千代子",
      lyricist: "野村 俊夫",
      composer: "船村 徹",
      region: "kanto",
      regionLabel: "関東（東京・二重橋・浅草）",
      theme: "bokyo",
      themeLabel: "母子愛・望郷",
      scale: "ヨナ抜き長音階（セリフ入り）",
      award: "150万枚超の大ヒット・紅白定番",
      labelColor: "#B84A62",
      note:
        "上京した母の手を引いて東京の名所を巡る娘の優しさと、戦没した兄への静かな追悼を描いた名曲。船村徹の温かな旋律と島倉千代子の可憐な語りかけが、戦後日本の家族の記憶を刻んだ。"
    },
    {
      id: "chanchiki-okesa",
      title: "チャンチキおけさ",
      year: 1957,
      decade: "pre1960",
      singerId: "minami-haruo",
      singerName: "三波 春夫",
      lyricist: "門井 八郎",
      composer: "長津 義司",
      region: "chubu",
      regionLabel: "中部・越後（おけさ節）",
      theme: "sake",
      themeLabel: "酒・望郷・おけさ",
      scale: "おけさ調・ヨナ抜き長音階",
      award: "三波春夫の歌謡界出世作",
      labelColor: "#C5892E",
      note:
        "浪曲界から転向した三波春夫を一躍トップスターへ押し上げた代表曲。屋台の酒のほろ苦さと故郷のおけさ節を重ね、陽気さの中にふと滲む郷愁を朗々と歌い上げた。"
    },
    {
      id: "itakogasa",
      title: "潮来笠",
      year: 1960,
      decade: "1960s",
      singerId: "hashi-yukio",
      singerName: "橋 幸夫",
      lyricist: "佐伯 孝夫",
      composer: "吉田 正",
      region: "kanto",
      regionLabel: "関東（茨城・潮来）",
      theme: "travel",
      themeLabel: "股旅・旅情",
      scale: "軽快なヨナ抜き短音階",
      award: "第2回日本レコード大賞新人賞",
      labelColor: "#26547C",
      note:
        "17歳の橋幸夫が颯爽と放った股旅歌謡の大ヒット。名匠・吉田正のモダンな感覚と和の股旅情緒が融合し、演歌・歌謡曲に若い世代のフレッシュな風を吹き込んだ。"
    },
    {
      id: "osho",
      title: "王将",
      year: 1961,
      decade: "1960s",
      singerId: "murata-hideo",
      singerName: "村田 英雄",
      lyricist: "西條 八十",
      composer: "船村 徹",
      region: "kinki",
      regionLabel: "近畿（大阪・通天閣）",
      theme: "life",
      themeLabel: "人生・男気",
      scale: "重厚な浪曲調短音階",
      award: "戦後初のレコード売上ミリオン突破作の一つ",
      labelColor: "#6B2D26",
      note:
        "明治・大正の棋士・坂田三吉の波乱の生涯を、西條八十の格調高い詞と船村徹の力強い旋律で描いた男唄の金字塔。村田英雄の腹に響く熱唱が、高度成長期の勝負師たちの魂を奮い立たせた。"
    },
    {
      id: "koko-sannensei",
      title: "高校三年生",
      year: 1963,
      decade: "1960s",
      singerId: "funaki-kazuo",
      singerName: "舟木 一夫",
      lyricist: "丘 灯至夫",
      composer: "遠藤 実",
      region: "nationwide",
      regionLabel: "全国（学園の青春）",
      theme: "life",
      themeLabel: "青春・旅立ち",
      scale: "爽快なヨナ抜き長音階",
      award: "第5回日本レコード大賞新人賞・ミリオンセラー",
      labelColor: "#305F72",
      note:
        "作曲家・遠藤実が紡いだ瑞々しいメロディと舟木一夫の清らかな歌声で「青春歌謡」ブームを巻き起こした国民的名曲。演歌の大作曲家が持つ豊かな抒情性の広さを証明した一曲でもある。"
    },
    {
      id: "anko-tsubaki",
      title: "アンコ椿は恋の花",
      year: 1964,
      decade: "1960s",
      singerId: "miyako-harumi",
      singerName: "都 はるみ",
      lyricist: "星野 哲郎",
      composer: "市川 昭介",
      region: "kanto",
      regionLabel: "関東（伊豆大島）",
      theme: "onna",
      themeLabel: "女心・島唄情緒",
      scale: "ヨナ抜き短音階（うなり節）",
      award: "第6回日本レコード大賞新人賞・ミリオンセラー",
      labelColor: "#A62639",
      note:
        "16歳の都はるみが放った衝撃の出世作。伊豆大島のアンコ娘の淡い恋心を、独特の力強い「うなり」とこぶしで歌い上げ、昭和40年代の本格演歌時代到来を高らかに告げた。"
    },
    {
      id: "hakodate-no-hito",
      title: "函館の女",
      year: 1965,
      decade: "1960s",
      singerId: "kitajima-saburo",
      singerName: "北島 三郎",
      lyricist: "星野 哲郎",
      composer: "島津 伸男",
      region: "hokkaido",
      regionLabel: "北海道（函館）",
      theme: "travel",
      themeLabel: "ご当地・旅情",
      scale: "軽快なヨナ抜き短音階",
      award: "150万枚超・北島「女シリーズ」第1弾",
      labelColor: "#8C1D28",
      note:
        "北島三郎の「女（ひと）シリーズ」の幕開けを飾った名曲。潮風香る函館の街に降り立ち、愛しい人を探す男の哀歓をリズミカルかつ豪快に歌い上げ、ご当地演歌の礎を築いた。"
    },
    {
      id: "kanashii-sake",
      title: "悲しい酒",
      year: 1966,
      decade: "1960s",
      singerId: "misora-hibari",
      singerName: "美空 ひばり",
      lyricist: "石本 美由起",
      composer: "古賀 政男",
      region: "nationwide",
      regionLabel: "全国（独り酒の夜）",
      theme: "sake",
      themeLabel: "酒・女心・情念",
      scale: "ヨナ抜き短音階（古賀メロディ）",
      award: "美空ひばり演歌路線の最高傑作・145万枚超",
      labelColor: "#6D1B2A",
      note:
        "古賀政男のギターが泣き、美空ひばりが涙を浮かべながら語りかけるように歌った酒場演歌の極致。間奏のセリフからサビへの感情のうねりは、日本の歌唱表現史に残る至宝と称えられる。"
    },
    {
      id: "hoshikage-no-waltz",
      title: "星影のワルツ",
      year: 1966,
      decade: "1960s",
      singerId: "sen-masao",
      singerName: "千 昌夫",
      lyricist: "白鳥 園枝",
      composer: "遠藤 実",
      region: "nationwide",
      regionLabel: "全国（星空の別れ）",
      theme: "onna",
      themeLabel: "別離・ワルツ",
      scale: "3拍子・ヨナ抜き長音階",
      award: "250万枚超・有線発ロングヒットの伝説",
      labelColor: "#2A4E6C",
      note:
        "発売当初は静かだったが、有線放送とスナックの口コミで2年越しに大爆発した伝説のミリオンセラー。遠藤実の優しいワルツに乗せ、相手を想うゆえの別れを清冽な高音で歌い上げた。"
    },
    {
      id: "sanbyaku-rokujugo",
      title: "三百六十五歩のマーチ",
      year: 1968,
      decade: "1960s",
      singerId: "suizenji-kiyoko",
      singerName: "水前寺 清子",
      lyricist: "星野 哲郎",
      composer: "米山 正夫",
      region: "nationwide",
      regionLabel: "全国（人生の行進）",
      theme: "life",
      themeLabel: "人生・応援歌",
      scale: "マーチ調・ヨナ抜き長音階",
      award: "ミリオンセラー・選抜高校野球入場行進曲",
      labelColor: "#C45B1A",
      note:
        "「幸せは歩いてこない」の力強いメッセージと行進曲リズムで、日本中を笑顔と勇気で包んだ不滅の人生応援歌。星野哲郎の言葉の力と水前寺清子の明朗な歌声が完璧に響き合う。"
    },
    {
      id: "nagasaki-wa-kyomo-ame",
      title: "長崎は今日も雨だった",
      year: 1969,
      decade: "1960s",
      singerId: "maekawa-kiyoshi",
      singerName: "内山田洋とクール・ファイブ（前川清）",
      lyricist: "永田 貴子",
      composer: "彩木 雅夫",
      region: "kyushu",
      regionLabel: "九州（長崎）",
      theme: "travel",
      themeLabel: "ご当地・ムード歌謡",
      scale: "ブルース調短音階＋コーラス",
      award: "第11回日本レコード大賞新人賞・ミリオンセラー",
      labelColor: "#294C60",
      note:
        "雨に煙る異国情緒の長崎を舞台に、重厚な男声コーラスと前川清の艶のあるビブラートが絡み合うムード歌謡・艶歌の傑作。デビュー曲にして永遠のご当地スタンダードとなった。"
    },
    {
      id: "minatomachi-blues",
      title: "港町ブルース",
      year: 1969,
      decade: "1960s",
      singerId: "mori-shinichi",
      singerName: "森 進一",
      lyricist: "深津 武志（補作詞：なかにし礼）",
      composer: "猪俣 公章",
      region: "tohoku",
      regionLabel: "全国港町（函館〜気仙沼〜鹿児島）",
      theme: "sea",
      themeLabel: "海・港・ブルース",
      scale: "3連ブルース・短音階",
      award: "第11回日本レコード大賞最優秀歌唱賞・ミリオン",
      labelColor: "#1F3A52",
      note:
        "函館・宮古・気仙沼から高知・鹿児島まで日本列島の港町を北から南へ辿る圧巻のご当地ブルース演歌。猪俣公章の哀切な旋律と森進一の魂を削るハスキーボイスが胸を抉る。"
    },
    {
      id: "keiko-no-yume",
      title: "圭子の夢は夜ひらく",
      year: 1970,
      decade: "1970s",
      singerId: "fuji-keiko",
      singerName: "藤 圭子",
      lyricist: "石坂 まさを",
      composer: "曽根 幸明",
      region: "kanto",
      regionLabel: "関東（東京・新宿の夜）",
      theme: "sake",
      themeLabel: "夜・怨歌・盛り場",
      scale: "ヨナ抜き短音階・ブルース",
      award: "第1回日本歌謡大賞・オリコン10週連続1位",
      labelColor: "#3D2B3D",
      note:
        "「15、16、17と…」と数え唄のように夜の人生を綴り、1970年という時代の倦怠と情念を象徴した歴史的名曲。藤圭子の凄みのある低音が「怨歌」という言葉を世に刻んだ。"
    },
    {
      id: "yokohama-tasogare",
      title: "よこはま・たそがれ",
      year: 1971,
      decade: "1970s",
      singerId: "itsuki-hiroshi",
      singerName: "五木 ひろし",
      lyricist: "山口 洋子",
      composer: "平尾 昌晃",
      region: "kanto",
      regionLabel: "関東（神奈川・横浜）",
      theme: "sea",
      themeLabel: "港・ムード艶歌",
      scale: "モダン演歌短音階",
      award: "第13回日本レコード大賞歌唱賞・五木ひろし再起作",
      labelColor: "#2D4263",
      note:
        "名詞をリズミカルに並べる山口洋子の革新的な作詞と、平尾昌晃の洗練されたメロディが融合。五木ひろしの繊細な歌唱力が開花し、都会派演歌の新しい扉を開いた。"
    },
    {
      id: "ofukurosan",
      title: "おふくろさん",
      year: 1971,
      decade: "1970s",
      singerId: "mori-shinichi",
      singerName: "森 進一",
      lyricist: "川内 康範",
      composer: "猪俣 公章",
      region: "nationwide",
      regionLabel: "全国（母への感謝）",
      theme: "bokyo",
      themeLabel: "望郷・母の愛",
      scale: "情感豊かな短音階",
      award: "第13回日本レコード大賞最優秀歌唱賞",
      labelColor: "#5C4742",
      note:
        "母の無償の愛への感謝を、祈るように、叫ぶように歌い上げた不滅の母唄。控えめな出だしから感情が溢れ出す終盤の絶唱まで、森進一の表現力が極まる一曲。"
    },
    {
      id: "kassai",
      title: "喝采",
      year: 1972,
      decade: "1970s",
      singerId: "chiaki-naomi",
      singerName: "ちあき なおみ",
      lyricist: "吉田 旺",
      composer: "中村 泰士",
      region: "nationwide",
      regionLabel: "全国（劇場のスポットライト）",
      theme: "life",
      themeLabel: "人生・ドラマ歌謡",
      scale: "西洋短調×歌謡演歌表現",
      award: "第14回日本レコード大賞受賞・ミリオン級ヒット",
      labelColor: "#4A2040",
      note:
        "恋人の訃報を抱えながら黒い縁取りの記憶を胸に、今日も舞台で恋の歌を歌う歌手の宿命を描いた傑作。3分半に一本の映画を凝縮したようなちあきなおみの名唱は今なお語り草。"
    },
    {
      id: "namidakoi",
      title: "なみだ恋",
      year: 1973,
      decade: "1970s",
      singerId: "yashiro-aki",
      singerName: "八代 亜紀",
      lyricist: "悠木 圭子",
      composer: "鈴木 淳",
      region: "kanto",
      regionLabel: "関東（東京・新宿）",
      theme: "sake",
      themeLabel: "盛り場・女心",
      scale: "ブルース調ヨナ抜き短音階",
      award: "第15回日本レコード大賞歌唱賞・120万枚超",
      labelColor: "#2C497F",
      note:
        "銀座のクラブ歌手時代から地道に歩んだ八代亜紀のブレイク作。夜のネオンの下で切ない恋に揺れる女心を、甘くかすれたハスキーボイスでしっとりと包み込んだ。"
    },
    {
      id: "ganpeki-no-haha",
      title: "岸壁の母（歌謡浪曲版）",
      year: 1974,
      decade: "1970s",
      singerId: "futaba-yuriko",
      singerName: "二葉 百合子",
      lyricist: "藤田 まさと",
      composer: "平川 浪竜",
      region: "kinki",
      regionLabel: "近畿（京都・舞鶴港）",
      theme: "sea",
      themeLabel: "港・母の祈り・歌謡浪曲",
      scale: "浪曲節＋ヨナ抜き短音階",
      award: "250万枚超・歌謡浪曲の金字塔",
      labelColor: "#6B2D48",
      note:
        "1954年菊池章子原唱の名曲に、二葉百合子が迫真の浪曲の語りを織り込んで1974年に再録し空前の大ヒット。引揚船を舞鶴の岸壁で待ち続ける母の祈りは、平和への願いとともに今も語り継がれる。"
    },
    {
      id: "erimo-misaki",
      title: "襟裳岬",
      year: 1974,
      decade: "1970s",
      singerId: "mori-shinichi",
      singerName: "森 進一",
      lyricist: "岡本 おさみ",
      composer: "吉田 拓郎",
      region: "hokkaido",
      regionLabel: "北海道（えりも町・襟裳岬）",
      theme: "travel",
      themeLabel: "旅情・フォーク融合",
      scale: "フォーク長調×演歌歌唱",
      award: "第16回日本レコード大賞・日本歌謡大賞W受賞",
      labelColor: "#2A5A5C",
      note:
        "フォークの旗手・吉田拓郎と演歌の森進一という異色のタッグが生んだ歴史的転換点。「何もない春」に滲む温かな人生観が、演歌とニューミュージックの架け橋となった。"
    },
    {
      id: "kuko",
      title: "空港",
      year: 1974,
      decade: "1970s",
      singerId: "teresa-teng",
      singerName: "テレサ・テン",
      lyricist: "山上 路夫",
      composer: "猪俣 公章",
      region: "kanto",
      regionLabel: "関東（羽田空港・旅立ち）",
      theme: "onna",
      themeLabel: "女心・別離",
      scale: "哀愁の短音階・ストリングス",
      award: "第16回日本レコード大賞新人賞",
      labelColor: "#9E3B56",
      note:
        "テレサ・テンを日本に深く印象づけた出世作。雨の空港で身を引く女性の切ない決意を、猪俣公章のドラマチックな旋律とテレサの澄んだ歌声が見事に描き出した。"
    },
    {
      id: "kokoronokori",
      title: "心のこり",
      year: 1975,
      decade: "1970s",
      singerId: "hosokawa-takashi",
      singerName: "細川 たかし",
      lyricist: "なかにし 礼",
      composer: "中村 泰士",
      region: "nationwide",
      regionLabel: "全国（恋の未練）",
      theme: "onna",
      themeLabel: "女心・未練",
      scale: "軽快な8ビート演歌短音階",
      award: "第17回日本レコード大賞最優秀新人賞・80万枚超",
      labelColor: "#24557A",
      note:
        "「私バカよね おバカさんよね」の鮮烈な歌い出しで一世を風靡した細川たかしのデビュー曲。明るい高音と切ない女心のコントラストが絶妙で、演歌の表現領域を広げた。"
    },
    {
      id: "kita-no-yado",
      title: "北の宿から",
      year: 1975,
      decade: "1970s",
      singerId: "miyako-harumi",
      singerName: "都 はるみ",
      lyricist: "阿久 悠",
      composer: "小林 亜星",
      region: "hokkaido",
      regionLabel: "北海道・北国（冬の宿）",
      theme: "onna",
      themeLabel: "女心・情念",
      scale: "重厚なヨナ抜き短音階",
      award: "第18回日本レコード大賞受賞・140万枚超",
      labelColor: "#8C1E3F",
      note:
        "着てはもらえぬセーターを編む女性の執念と哀しみを、阿久悠の文学的歌詞と小林亜星の堂々たる旋律、そして都はるみの地響きのような「うなり」が昇華させた演歌黄金期の金字塔。"
    },
    {
      id: "tsugaru-kaikyo",
      title: "津軽海峡・冬景色",
      year: 1977,
      decade: "1970s",
      singerId: "ishikawa-sayuri",
      singerName: "石川 さゆり",
      lyricist: "阿久 悠",
      composer: "三木 たかし",
      region: "tohoku",
      regionLabel: "東北・北海道（青森〜函館・津軽海峡）",
      theme: "sea",
      themeLabel: "海・海峡・旅情",
      scale: "ヨナ抜き短音階・劇的構成",
      award: "第19回日本レコード大賞歌唱賞・紅白の象徴曲",
      labelColor: "#1D3557",
      note:
        "上野発の夜行列車から青函連絡船へ乗り継ぎ、凍える北の海を見つめる女性の旅を映像的に描いた不滅の名曲。イントロのストリングスが鳴るだけで冬の海峡が立ち上がる、演歌の代名詞。"
    },
    {
      id: "kitaguni-no-haru",
      title: "北国の春",
      year: 1977,
      decade: "1970s",
      singerId: "sen-masao",
      singerName: "千 昌夫",
      lyricist: "いで はく",
      composer: "遠藤 実",
      region: "tohoku",
      regionLabel: "東北（岩手・北国の故郷）",
      theme: "bokyo",
      themeLabel: "望郷・故郷",
      scale: "ヨナ抜き長音階（五音音階）",
      award: "300万枚超の超ロングセラー・アジア全域で愛唱",
      labelColor: "#2D6A4F",
      note:
        "白樺、青空、南風——故郷の春の情景と、都会で暮らす青年の郷愁を素朴なヨナ抜き長音階に託した国民的名曲。日本のみならず中国・台湾・東南アジアでも世代を超えて歌い継がれている。"
    },
    {
      id: "yosaku",
      title: "与作",
      year: 1978,
      decade: "1970s",
      singerId: "kitajima-saburo",
      singerName: "北島 三郎",
      lyricist: "七澤 公典",
      composer: "七澤 公典",
      region: "nationwide",
      regionLabel: "全国（日本の山里）",
      theme: "life",
      themeLabel: "人生・民謡労働歌",
      scale: "民謡調・ヨナ抜き短音階",
      award: "紅白歌合戦の定番・国民的掛け声ソング",
      labelColor: "#6B4E31",
      note:
        "「ヘイヘイホー」の掛け声とともに、山で木を切る与作と機を織る女房の慎ましくも温かい暮らしを描いた名作。素朴な民謡的旋律に北島三郎の人間味あふれる声が息を吹き込んだ。"
    },
    {
      id: "omoide-zake",
      title: "おもいで酒",
      year: 1979,
      decade: "1970s",
      singerId: "kobayashi-sachiko",
      singerName: "小林 幸子",
      lyricist: "高田 直和",
      composer: "梅谷 忠洋",
      region: "nationwide",
      regionLabel: "全国（夜の酒場）",
      theme: "sake",
      themeLabel: "酒・女心",
      scale: "3連スロー・ヨナ抜き短音階",
      award: "第21回日本レコード大賞最優秀歌唱賞・200万枚超",
      labelColor: "#B55D28",
      note:
        "デビュー16年目の小林幸子に奇跡の栄光をもたらしたダブル・ミリオンの大ヒット。去った恋人の優しさを思い出しながら盃を傾ける繊細な女心が、カラオケ時代の全国のスナックを席巻した。"
    },
    {
      id: "funauta",
      title: "舟唄",
      year: 1979,
      decade: "1970s",
      singerId: "yashiro-aki",
      singerName: "八代 亜紀",
      lyricist: "阿久 悠",
      composer: "浜 圭介",
      region: "sea",
      regionLabel: "日本海・北の港町",
      theme: "sake",
      themeLabel: "酒・港・哀愁",
      scale: "ヨナ抜き短音階＋沖の舟唄",
      award: "第21回日本レコード大賞金賞・演歌屈指の名作",
      labelColor: "#1D4E6E",
      note:
        "「お酒はぬるめの燗がいい 肴はあぶったイカでいい」——男の一人酒の粋と哀愁を、阿久悠の名詞と浜圭介の郷愁あふれる旋律に乗せ、八代亜紀が慈しむように歌った永遠の傑作。"
    },
    {
      id: "onna-no-defune",
      title: "おんなの出船",
      year: 1979,
      decade: "1970s",
      singerId: "matsubara-nobue",
      singerName: "松原 のぶえ",
      lyricist: "山田 孝雄",
      composer: "船村 徹",
      region: "kyushu",
      regionLabel: "九州・港（船出）",
      theme: "sea",
      themeLabel: "海・港・女心",
      scale: "王道ヨナ抜き短音階",
      award: "第21回日本レコード大賞新人賞",
      labelColor: "#8E3A54",
      note:
        "18歳の松原のぶえが芯のある歌声で歌い上げたデビュー作。船村徹による王道の港演歌メロディと凛とした節回しは、昭和後期の正統派女性演歌の幕開けを飾った。"
    },
    {
      id: "ame-no-bojo",
      title: "雨の慕情",
      year: 1980,
      decade: "1980s",
      singerId: "yashiro-aki",
      singerName: "八代 亜紀",
      lyricist: "阿久 悠",
      composer: "浜 圭介",
      region: "nationwide",
      regionLabel: "全国（雨の街角）",
      theme: "onna",
      themeLabel: "女心・雨の恋歌",
      scale: "軽快な8ビート短音階",
      award: "第22回日本レコード大賞・日本歌謡大賞W受賞",
      labelColor: "#335C67",
      note:
        "『舟唄』に続き阿久悠×浜圭介と組んだ最高峰のヒット作。雨粒を手で掬うような印象的な振付と、軽やかなリズムの中に切なさが滲むハスキーボイスが幅広い世代を魅了した。"
    },
    {
      id: "osaka-shigure",
      title: "大阪しぐれ",
      year: 1980,
      decade: "1980s",
      singerId: "miyako-harumi",
      singerName: "都 はるみ",
      lyricist: "吉岡 治",
      composer: "市川 昭介",
      region: "kinki",
      regionLabel: "近畿（大阪・北新地・曽根崎）",
      theme: "sake",
      themeLabel: "ご当地・酒・女心",
      scale: "艶やかなヨナ抜き短音階",
      award: "第22回日本レコード大賞最優秀歌唱賞・ミリオン",
      labelColor: "#8C2D47",
      note:
        "北の新地や曽根崎など大阪の夜の街を舞台に、しぐれの雨と恋の未練を情緒たっぷりに描いたご当地演歌の名品。都はるみの繊細さと力強さが絶妙な均衡を見せる。"
    },
    {
      id: "futari-zake",
      title: "ふたり酒",
      year: 1980,
      decade: "1980s",
      singerId: "kawanaka-miyuki",
      singerName: "川中 美幸",
      lyricist: "たか たかし",
      composer: "弦 哲也",
      region: "nationwide",
      regionLabel: "全国（夫婦の食卓）",
      theme: "sake",
      themeLabel: "酒・夫婦愛",
      scale: "温かなヨナ抜き長音階",
      award: "ミリオンセラー・夫婦演歌のスタンダード",
      labelColor: "#A84A5E",
      note:
        "苦楽を共にしてきた夫婦が差し向かいで酌み交わす温かな幸せを歌った、夫婦演歌の金字塔。弦哲也の優しいメロディと川中美幸の包容力ある歌声が、カラオケの定番曲として定着した。"
    },
    {
      id: "michinoku-hitoritabi",
      title: "みちのくひとり旅",
      year: 1980,
      decade: "1980s",
      singerId: "yamamoto-joji",
      singerName: "山本 譲二",
      lyricist: "市場 馨",
      composer: "三島 大輔",
      region: "tohoku",
      regionLabel: "東北（みちのく・松島・白河）",
      theme: "travel",
      themeLabel: "旅情・男気",
      scale: "抒情的な短音階",
      award: "第23回日本レコード大賞ロングセラー賞・ミリオン",
      labelColor: "#4D4037",
      note:
        "愛する人を想いながらも一人みちのくへ旅立つ男の切ない決意を歌った名作。不器用な男の優しさと哀愁を山本譲二が渾身のビブラートで歌い上げ、ロングセラーの末に大ヒットした。"
    },
    {
      id: "kita-sakaba",
      title: "北酒場",
      year: 1982,
      decade: "1980s",
      singerId: "hosokawa-takashi",
      singerName: "細川 たかし",
      lyricist: "なかにし 礼",
      composer: "中村 泰士",
      region: "hokkaido",
      regionLabel: "北海道（北国の酒場）",
      theme: "sake",
      themeLabel: "酒・恋の駆け引き",
      scale: "陽気な長調・ポップス感覚演歌",
      award: "第24回日本レコード大賞受賞",
      labelColor: "#21618C",
      note:
        "「北の酒場通りには 長い髪の女が似合う」と軽快に弾むリズムで演歌のイメージを一新した名曲。テレビ番組での軽妙な歌唱から火がつき、老若男女が口ずさむ国民的ヒットに。"
    },
    {
      id: "kyodaibune",
      title: "兄弟船",
      year: 1982,
      decade: "1980s",
      singerId: "toba-ichiro",
      singerName: "鳥羽 一郎",
      lyricist: "星野 哲郎",
      composer: "船村 徹",
      region: "chubu",
      regionLabel: "中部・東海（三重・鳥羽の海）",
      theme: "sea",
      themeLabel: "海・男気・兄弟愛",
      scale: "力強いヨナ抜き短音階",
      award: "海の男唄の金字塔・鳥羽一郎デビュー曲",
      labelColor: "#1B4965",
      note:
        "冬の荒海へ小舟で漕ぎ出す漁師兄弟の絆と気概を、星野哲郎×船村徹の黄金コンビが描き出した男唄の傑作。元漁師・鳥羽一郎の飾り気のない熱唱が圧倒的なリアリティを放つ。"
    },
    {
      id: "sazanka-no-yado",
      title: "さざんかの宿",
      year: 1982,
      decade: "1980s",
      singerId: "okawa-eisaku",
      singerName: "大川 栄策",
      lyricist: "吉岡 治",
      composer: "市川 昭介",
      region: "nationwide",
      regionLabel: "全国（冬の宿）",
      theme: "onna",
      themeLabel: "恋情・艶歌",
      scale: "しっとりとしたヨナ抜き短音階",
      award: "第25回日本レコード大賞ロングセラー賞・180万枚",
      labelColor: "#8B3A2B",
      note:
        "くもりガラスを手で拭く情景から始まる、許されぬ大人の恋の切なさを描いた名曲。大川栄策の艶やかで繊細なファルセット混じりの歌唱が、昭和50年代後半のカラオケ界を席巻した。"
    },
    {
      id: "yagiri-no-watashi",
      title: "矢切の渡し",
      year: 1983,
      decade: "1980s",
      singerId: "hosokawa-takashi",
      singerName: "細川 たかし（原曲：ちあきなおみ）",
      lyricist: "石本 美由起",
      composer: "船村 徹",
      region: "kanto",
      regionLabel: "関東（千葉・松戸〜東京・柴又）",
      theme: "travel",
      themeLabel: "ご当地・道行き・情念",
      scale: "都節・ヨナ抜き短音階",
      award: "第25回日本レコード大賞受賞（史上初の連覇）",
      labelColor: "#2C5E6F",
      note:
        "江戸川の渡し舟に乗って駆け落ちする男女の道行きを、船村徹の典雅な和の旋律に乗せた名作。ちあきなおみの原曲を細川たかしが伸びやかな高音で歌い大ヒット、レコ大連覇を達成した。"
    },
    {
      id: "etto-tsubame",
      title: "越冬つばめ",
      year: 1983,
      decade: "1980s",
      singerId: "mori-masako",
      singerName: "森 昌子",
      lyricist: "石原 信一",
      composer: "篠原 義彦（円広志）",
      region: "tohoku",
      regionLabel: "北国（冬の空）",
      theme: "onna",
      themeLabel: "女心・情念",
      scale: "劇的な短音階・高音跳躍",
      award: "第25回日本レコード大賞最優秀歌唱賞",
      labelColor: "#7A3B54",
      note:
        "渡り遅れて冬の空に舞う一羽の燕に、一途な恋心を重ねた名曲。円広志（篠原義彦名義）のドラマチックな旋律と、「ヒュルリ」と切なく舞い上がるサビの森昌子の絶唱が圧巻。"
    },
    {
      id: "nagara-gawa",
      title: "長良川艶歌",
      year: 1984,
      decade: "1980s",
      singerId: "itsuki-hiroshi",
      singerName: "五木 ひろし",
      lyricist: "石本 美由起",
      composer: "岡 千秋",
      region: "chubu",
      regionLabel: "中部（岐阜・長良川）",
      theme: "travel",
      themeLabel: "ご当地・艶歌",
      scale: "情緒あふれるヨナ抜き短音階",
      award: "第26回日本レコード大賞受賞（五木2度目）",
      labelColor: "#2E5E4E",
      note:
        "岐阜・長良川の鵜飼の篝火と、水に揺れる恋の面影を優美に描いたご当地艶歌の傑作。岡千秋のしっとりとした旋律を五木ひろしが技巧の粋を尽くして歌い上げ、2度目のレコ大に輝いた。"
    },
    {
      id: "matsuri",
      title: "まつり",
      year: 1984,
      decade: "1980s",
      singerId: "kitajima-saburo",
      singerName: "北島 三郎",
      lyricist: "なかにし 礼",
      composer: "原 譲二（北島三郎）",
      region: "nationwide",
      regionLabel: "全国（日本の祭り）",
      theme: "life",
      themeLabel: "人生・祝祭・ど演歌",
      scale: "荘厳な和太鼓×ヨナ抜き短音階",
      award: "紅白歌合戦フィナーレの象徴曲",
      labelColor: "#B01E24",
      note:
        "「これが日本の祭りだよ」——山と海と大地への感謝を、轟く和太鼓と壮大なオーケストラ、北島三郎の咆哮で歌い上げる祝祭演歌の最高峰。大晦日の紅白大トリを幾度も飾った国民的アンセム。"
    },
    {
      id: "tsugunai",
      title: "つぐない",
      year: 1984,
      decade: "1980s",
      singerId: "teresa-teng",
      singerName: "テレサ・テン",
      lyricist: "荒木 とよひさ",
      composer: "三木 たかし",
      region: "nationwide",
      regionLabel: "全国（別れの部屋）",
      theme: "onna",
      themeLabel: "女心・大人の別れ",
      scale: "流麗な歌謡短音階",
      award: "第17回日本有線大賞グランプリ・150万枚超",
      labelColor: "#9E3A4C",
      note:
        "荒木とよひさ×三木たかしとの黄金トリオが生んだテレサ・テン再ブレイクの決定打。愛ゆえに部屋を去る女性の切なさを、控えめで気品ある歌唱が深く胸に刻む。"
    },
    {
      id: "tonbori-ninjo",
      title: "道頓堀人情",
      year: 1985,
      decade: "1980s",
      singerId: "tendo-yoshimi",
      singerName: "天童 よしみ",
      lyricist: "若山 かほる",
      composer: "山田 年秋",
      region: "kinki",
      regionLabel: "近畿（大阪・道頓堀）",
      theme: "life",
      themeLabel: "人情・ご当地・応援歌",
      scale: "力強い浪花演歌短音階",
      award: "天童よしみ復活の代表作・浪花演歌の極み",
      labelColor: "#B5382A",
      note:
        "大阪・道頓堀のネオンの下、「負けたらあかん」と傷ついた心を温かく励ます人情演歌の傑作。天童よしみの圧倒的な声量と温かな大阪弁の響きが、多くの聴き手を勇気づけた。"
    },
    {
      id: "amagi-goe",
      title: "天城越え",
      year: 1986,
      decade: "1980s",
      singerId: "ishikawa-sayuri",
      singerName: "石川 さゆり",
      lyricist: "吉岡 治",
      composer: "弦 哲也",
      region: "chubu",
      regionLabel: "中部・東海（静岡・伊豆天城峠）",
      theme: "onna",
      themeLabel: "女心・情念・ご当地",
      scale: "都節・劇的短音階（半音階の緊張）",
      award: "第28回日本レコード大賞金賞・演歌史屈指の傑作",
      labelColor: "#991B2C",
      note:
        "浄蓮の滝、わさび沢、寒天橋——伊豆・天城峠の深紅の紅葉と激しく燃える女の情念が溶け合う演歌の極北。サビの張り裂けるような絶唱は、国内外の音楽ファンをも圧倒し続ける。"
    },
    {
      id: "yukiguni",
      title: "雪國",
      year: 1986,
      decade: "1980s",
      singerId: "yoshi-ikuzo",
      singerName: "吉 幾三",
      lyricist: "吉 幾三",
      composer: "吉 幾三",
      region: "tohoku",
      regionLabel: "東北（北国の雪夜）",
      theme: "onna",
      themeLabel: "女心・望郷・雪景色",
      scale: "哀切なヨナ抜き短音階",
      award: "オリコン1位獲得・吉幾三の本格演歌転機作",
      labelColor: "#2C4957",
      note:
        "コミックソングのイメージを鮮やかに覆し、シンガーソングライター吉幾三の真骨頂を刻んだ名作。恋しい人を追いかけたい女心を、降り積もる雪の静けさとともに切なく歌い上げた。"
    },
    {
      id: "toki-no-nagare",
      title: "時の流れに身をまかせ",
      year: 1986,
      decade: "1980s",
      singerId: "teresa-teng",
      singerName: "テレサ・テン",
      lyricist: "荒木 とよひさ",
      composer: "三木 たかし",
      region: "nationwide",
      regionLabel: "アジア全域・普遍の愛",
      theme: "onna",
      themeLabel: "純愛・抒情歌謡",
      scale: "流麗な長調バラード",
      award: "日本有線大賞3年連続グランプリ・200万枚超",
      labelColor: "#A64B5E",
      note:
        "演歌とポップスの境界を超えてアジア全域で愛される不朽のバラード。飾らない献身的な愛の言葉を、テレサ・テンの透き通るビブラートが永遠の輝きへと昇華させた。"
    },
    {
      id: "abare-daiko",
      title: "あばれ太鼓",
      year: 1987,
      decade: "1980s",
      singerId: "sakamoto-fuyumi",
      singerName: "坂本 冬美",
      lyricist: "たか たかし",
      composer: "猪俣 公章",
      region: "kyushu",
      regionLabel: "九州（福岡・小倉祇園太鼓）",
      theme: "life",
      themeLabel: "男唄・祭り・気概",
      scale: "太鼓リズム×ヨナ抜き短音階",
      award: "80万枚超・坂本冬美鮮烈デビュー曲",
      labelColor: "#A41623",
      note:
        "19歳の坂本冬美が凛々しい着物姿で男唄を歌い切り、演歌界に鮮烈な衝撃を与えたデビュー曲。小倉祇園太鼓の勇壮な響きと、キレのあるこぶしが胸のすく爽快さをもたらす。"
    },
    {
      id: "jinsei-iroiro",
      title: "人生いろいろ",
      year: 1987,
      decade: "1980s",
      singerId: "shimakura-chiyoko",
      singerName: "島倉 千代子",
      lyricist: "中山 大三郎",
      composer: "浜口 庫之助",
      region: "nationwide",
      regionLabel: "全国（人生の喜怒哀楽）",
      theme: "life",
      themeLabel: "人生・応援歌",
      scale: "軽やかな歌謡長音階",
      award: "第30回日本レコード大賞最優秀歌唱賞・130万枚超",
      labelColor: "#C45D73",
      note:
        "数々の波乱を乗り越えてきた島倉千代子が、チャーミングに笑い飛ばすように歌った人生賛歌。浜口庫之助の軽妙なメロディと相まって、世代を超えた定番カラオケソングとなった。"
    },
    {
      id: "sake-yo",
      title: "酒よ",
      year: 1988,
      decade: "1980s",
      singerId: "yoshi-ikuzo",
      singerName: "吉 幾三",
      lyricist: "吉 幾三",
      composer: "吉 幾三",
      region: "nationwide",
      regionLabel: "全国（男の独り酒）",
      theme: "sake",
      themeLabel: "酒・人生・男の涙",
      scale: "スロー演歌・ヨナ抜き短音階",
      award: "第30回日本レコード大賞金賞・ミリオン級定番",
      labelColor: "#46584D",
      note:
        "「涙にはいくつもの想い出がある」——不器用な男が夜更けの酒に本音を漏らす名バラード。自ら作詞作曲した吉幾三の滋味深い語り口が、働く人々の心に深く染み渡った。"
    },
    {
      id: "kawa-no-nagare",
      title: "川の流れのように",
      year: 1989,
      decade: "1990s",
      singerId: "misora-hibari",
      singerName: "美空 ひばり",
      lyricist: "秋元 康",
      composer: "見岳 章",
      region: "nationwide",
      regionLabel: "全国（人生の悠久の川）",
      theme: "life",
      themeLabel: "人生・永遠の名曲",
      scale: "壮大な長調バラード",
      award: "第31回日本レコード大賞特別栄誉歌手賞・150万枚超",
      labelColor: "#8C2131",
      note:
        "平成元年に発表された美空ひばり最後のシングル。穏やかな川の流れに人生の起伏を重ねた普遍的な歌詞を、病と闘いながら慈愛に満ちた声で歌い上げ、日本の歌謡史の頂点に刻まれた。"
    },
    {
      id: "shinobu-ame",
      title: "忍ぶ雨",
      year: 1990,
      decade: "1990s",
      singerId: "godai-natsuko",
      singerName: "伍代 夏子",
      lyricist: "たか たかし",
      composer: "市川 昭介",
      region: "nationwide",
      regionLabel: "全国（雨の路地）",
      theme: "onna",
      themeLabel: "女心・艶歌",
      scale: "王道ヨナ抜き短音階",
      award: "紅白歌合戦初出場・平成女性演歌の先駆け",
      labelColor: "#7E354D",
      note:
        "端正な和装と気品ある佇まいで平成の演歌界を華やがせた伍代夏子の出世作。人目を忍ぶ切ない恋心を、市川昭介の美しい旋律としっとり艶のある声で見事に歌い切った。"
    },
    {
      id: "kokoro-zake",
      title: "こころ酒",
      year: 1992,
      decade: "1990s",
      singerId: "fuji-ayako",
      singerName: "藤 あや子",
      lyricist: "三浦 康照",
      composer: "山口 ひろし",
      region: "nationwide",
      regionLabel: "全国（夜の酒場）",
      theme: "sake",
      themeLabel: "酒・女心",
      scale: "しっとりとしたヨナ抜き短音階",
      award: "第25回日本有線大賞グランプリ・80万枚超",
      labelColor: "#943A4E",
      note:
        "藤あや子の名を一躍全国へ知らしめた平成酒場演歌の代表作。一途な恋心を盃に映す情緒豊かな節回しと、品格ある艶やかさがカラオケファンから絶大な支持を集めた。"
    },
    {
      id: "mugonzaka",
      title: "無言坂",
      year: 1993,
      decade: "1990s",
      singerId: "kozai-kaori",
      singerName: "香西 かおり",
      lyricist: "市川 睦月（久世光彦）",
      composer: "玉置 浩二",
      region: "nationwide",
      regionLabel: "全国（夕暮れの坂道）",
      theme: "onna",
      themeLabel: "女心・ポップス融合",
      scale: "西洋短調バラード×こぶし",
      award: "第35回日本レコード大賞受賞",
      labelColor: "#5E374C",
      note:
        "ロック界の希代のメロディメーカー・玉置浩二の旋律と、演出家・久世光彦の文学的な詞を、香西かおりが民謡仕込みのこぶしで包み込んだ平成演歌の傑作。新時代の艶歌美を体現した。"
    },
    {
      id: "yozakura-oshichi",
      title: "夜桜お七",
      year: 1994,
      decade: "1990s",
      singerId: "sakamoto-fuyumi",
      singerName: "坂本 冬美",
      lyricist: "林 あまり",
      composer: "三木 たかし",
      region: "kanto",
      regionLabel: "関東（桜舞う江戸の夜）",
      theme: "onna",
      themeLabel: "女心・情念・モダン演歌",
      scale: "ロックリズム×都節・短音階",
      award: "演歌の革新作・紅白定番曲",
      labelColor: "#B2224B",
      note:
        "歌人・林あまりの現代短歌的センスと、三木たかしのエッジの効いたロック調アレンジが融合。「さくら、さくら」と狂おしく舞い散る情景を坂本冬美が妖艶かつ鋭く歌い、演歌を革新した。"
    },
    {
      id: "chindo-monogatari",
      title: "珍島物語",
      year: 1996,
      decade: "1990s",
      singerId: "tendo-yoshimi",
      singerName: "天童 よしみ",
      lyricist: "中山 大三郎",
      composer: "中山 大三郎",
      region: "sea",
      regionLabel: "韓国・珍島（海割れ伝説）",
      theme: "sea",
      themeLabel: "海・祈り・スケールの愛",
      scale: "壮大な短音階バラード",
      award: "第39回日本レコード大賞最優秀歌唱賞・130万枚超",
      labelColor: "#24557A",
      note:
        "年に数回、海が割れて道が現れる韓国・珍島の神秘をモチーフに、愛する人に逢いたい切実な祈りを歌ったミリオンヒット。天童よしみの圧倒的声量が海を割るほどの迫力で響き渡る。"
    },
    {
      id: "kanshajou",
      title: "感謝状〜母へのメッセージ〜",
      year: 1997,
      decade: "1990s",
      singerId: "shimazu-aya",
      singerName: "島津 亜矢",
      lyricist: "結城 忍",
      composer: "村沢 良介",
      region: "nationwide",
      regionLabel: "全国（母への手紙）",
      theme: "life",
      themeLabel: "人生・母への感謝",
      scale: "語り（セリフ）入り情感演歌",
      award: "島津亜矢の歌唱力を知らしめた代表作",
      labelColor: "#873352",
      note:
        "歌手を夢見た娘を陰で支え続けた母への想いを、胸を打つセリフと圧倒的な歌声で綴る名作。島津亜矢の「言葉の重み」とダイナミックな歌唱力が最も色濃く刻まれた代表曲の一つ。"
    },
    {
      id: "hakone-hachiri",
      title: "箱根八里の半次郎",
      year: 2000,
      decade: "2000s",
      singerId: "hikawa-kiyoshi",
      singerName: "氷川 きよし",
      lyricist: "松井 由利夫",
      composer: "水森 英夫",
      region: "kanto",
      regionLabel: "関東（神奈川・箱根）",
      theme: "travel",
      themeLabel: "股旅・男気・平成旋風",
      scale: "爽快な股旅ヨナ抜き短音階",
      award: "第42回日本レコード大賞最優秀新人賞・ミリオン",
      labelColor: "#9E2A2B",
      note:
        "2000年の幕開けに「やだねったら、やだね」のキャッチーな節回しで若者からシニアまで熱狂させた衝撃のデビュー曲。21世紀の演歌界を救う空前の「氷川きよし旋風」の原点となった。"
    },
    {
      id: "kiyoshi-no-zundoko",
      title: "きよしのズンドコ節",
      year: 2002,
      decade: "2000s",
      singerId: "hikawa-kiyoshi",
      singerName: "氷川 きよし",
      lyricist: "松井 由利夫",
      composer: "水森 英夫",
      region: "nationwide",
      regionLabel: "全国（祝祭・コール＆レスポンス）",
      theme: "life",
      themeLabel: "人生・応援歌・祝祭",
      scale: "軽快なズンドコ調・長音階",
      award: "第44回日本レコード大賞金賞・国民的コール曲",
      labelColor: "#B32B2E",
      note:
        "「ズン、ズンズン、ズンドコ」「きよし！」の掛け合いで日本中のコンサート会場とお茶の間を一つにした平成演歌最大の祝祭ヒット。子どもから高齢者まで楽しめる演歌の魅力を再証明した。"
    },
    {
      id: "tottori-sakyu",
      title: "鳥取砂丘",
      year: 2003,
      decade: "2000s",
      singerId: "mizumori-kaori",
      singerName: "水森 かおり",
      lyricist: "木下 龍太郎",
      composer: "弦 哲也",
      region: "chugoku",
      regionLabel: "中国・四国（鳥取・鳥取砂丘）",
      theme: "travel",
      themeLabel: "ご当地・旅情",
      scale: "壮大なヨナ抜き短音階",
      award: "紅白初出場・ご当地演歌ブームの金字塔",
      labelColor: "#A67C37",
      note:
        "失恋の痛手を抱えてひとり鳥取砂丘へ旅立つ女性の心情を、日本海の風と広大な砂の景観に重ねた名作。50週以上のロングチャートインを記録し、水森かおり「ご当地ソングの女王」伝説の幕を開いた。"
    },
    {
      id: "jongara-onnabushi",
      title: "じょんから女節",
      year: 2003,
      decade: "2000s",
      singerId: "nagayama-yoko",
      singerName: "長山 洋子",
      lyricist: "鈴木 紀代",
      composer: "西 つよし",
      region: "tohoku",
      regionLabel: "東北（青森・津軽）",
      theme: "onna",
      themeLabel: "津軽三味線・女心",
      scale: "津軽じょんから節×現代演歌",
      award: "第45回日本レコード大賞金賞・立ち弾き旋風",
      labelColor: "#A92E44",
      note:
        "疾走感あふれる津軽三味線の立ち弾きパフォーマンスで圧巻の話題を呼んだ長山洋子の代表作。伝統和楽器のカッコよさと女性の情熱を鮮烈に融合させた平成演歌の華。"
    },
    {
      id: "mata-kimi-ni",
      title: "また君に恋してる",
      year: 2009,
      decade: "2000s",
      singerId: "sakamoto-fuyumi",
      singerName: "坂本 冬美",
      lyricist: "松井 五郎",
      composer: "森 正明",
      region: "nationwide",
      regionLabel: "全国（大人の純愛）",
      theme: "onna",
      themeLabel: "純愛・クロスオーバー",
      scale: "叙情ポップス・バラード",
      award: "第52回日本レコード大賞優秀作品賞・着うた大ヒット",
      labelColor: "#9D2948",
      note:
        "ビリー・バンバンの楽曲をカバーし、焼酎CMをきっかけに演歌ファン以外の若年層へも大爆発した名バラード。こぶしを抑えつつ演歌の深い余韻を忍ばせた坂本冬美の表現力が絶賛された。"
    },
    {
      id: "nanbu-semishigure",
      title: "南部蝉しぐれ",
      year: 2012,
      decade: "2000s",
      singerId: "fukuda-kohei",
      singerName: "福田 こうへい",
      lyricist: "久仁 京介",
      composer: "四方 章人",
      region: "tohoku",
      regionLabel: "東北（岩手・南部地方）",
      theme: "bokyo",
      themeLabel: "望郷・東北の魂",
      scale: "民謡調ハイトーン短音階",
      award: "第55回日本レコード大賞新人賞・30万枚超ロングヒット",
      labelColor: "#264653",
      note:
        "東日本大震災の翌年に発表され、東北の人々への鎮魂と故郷の誇りを澄み渡る高音で歌い上げた名曲。民謡日本一の圧倒的実力が生み出す清冽なこぶしが、現代演歌に魂の原点を取り戻した。"
    },
    {
      id: "oiwakiyama",
      title: "お岩木山",
      year: 2015,
      decade: "2000s",
      singerId: "miyama-hiroshi",
      singerName: "三山 ひろし",
      lyricist: "千葉 幸雄",
      composer: "中村 典正",
      region: "tohoku",
      regionLabel: "東北（青森・岩木山）",
      theme: "bokyo",
      themeLabel: "望郷・故郷",
      scale: "王道ヨナ抜き長短交錯",
      award: "ゴールドディスク認定・紅白初出場作",
      labelColor: "#3A6B35",
      note:
        "津軽富士と親しまれる岩木山に故郷の母の面影を重ねた王道望郷演歌。三山ひろしの温かな“ビタミンボイス”が全国に届き、演歌シングルとしては異例のゴールドディスク認定を達成した。"
    },
    {
      id: "spotlight",
      title: "スポットライト",
      year: 2015,
      decade: "2000s",
      singerId: "yamauchi-keisuke",
      singerName: "山内 惠介",
      lyricist: "喜多條 忠",
      composer: "水森 英夫",
      region: "nationwide",
      regionLabel: "全国（恋の舞台）",
      theme: "mood",
      themeLabel: "恋歌・華麗な歌謡演歌",
      scale: "華やかなビート歌謡短音階",
      award: "紅白歌合戦初出場作・デビュー15周年ヒット",
      labelColor: "#8C3B4A",
      note:
        "デビュー15年目に悲願の紅白初出場を引き寄せた山内惠介の転機作。恋する二人を照らす光を軽快なビートと艶やかな美声で歌い上げ、「演歌界の貴公子」の魅力を決定づけた。"
    },
    {
      id: "kokoro-kasanete",
      title: "心かさねて",
      year: 2016,
      decade: "2000s",
      singerId: "ichikawa-yukino",
      singerName: "市川 由紀乃",
      lyricist: "石原 信一",
      composer: "幸 耕平",
      region: "nationwide",
      regionLabel: "全国（寄り添う恋）",
      theme: "onna",
      themeLabel: "王道女唄・純愛",
      scale: "情感豊かなヨナ抜き短音階",
      award: "オリコン演歌1位・紅白歌合戦初出場作",
      labelColor: "#3D5A80",
      note:
        "長い苦労と休止を乗り越えた市川由紀乃が、デビュー24年目で紅白の舞台を掴んだ記念碑的ヒット。相手を信じ抜く静かな女心を、繊細かつ伸びやかな王道歌唱で紡いだ。"
    },
    {
      id: "sado-no-yubue",
      title: "佐渡の夕笛",
      year: 2017,
      decade: "2000s",
      singerId: "oka-midori",
      singerName: "丘 みどり",
      lyricist: "仁井谷 俊也",
      composer: "弦 哲也",
      region: "chubu",
      regionLabel: "中部・北陸（新潟・佐渡島）",
      theme: "travel",
      themeLabel: "ご当地・ミステリアス演歌",
      scale: "陰影ある短音階・笛の音",
      award: "紅白歌合戦初出場作・ミステリアス演歌の傑作",
      labelColor: "#2E6F40",
      note:
        "夕暮れの佐渡の海へ悲恋の記憶が溶け込むドラマチックな名作。弦哲也の切ない旋律を丘みどりが演劇的な表情と確かな民謡仕込みの声で表現し、紅白初出場を射止めた。"
    },
    {
      id: "ebisu",
      title: "恵比寿",
      year: 2020,
      decade: "2000s",
      singerId: "sanada-naoki",
      singerName: "真田 ナオキ",
      lyricist: "吉 幾三",
      composer: "吉 幾三",
      region: "kanto",
      regionLabel: "関東（東京・恵比寿）",
      theme: "sake",
      themeLabel: "都会の夜・令和新世代",
      scale: "シャッフル・ビート歌謡演歌",
      award: "第62回日本レコード大賞最優秀新人賞",
      labelColor: "#7F2929",
      note:
        "師匠・吉幾三が弟子の個性を最大限に引き出したメジャーデビュー作。東京・恵比寿の夜の恋模様を、真田ナオキの豪快な“ノックアウトボイス”が痛快に鳴らし、令和演歌の幕を開けた。"
    },
    {
      id: "subete-ageyo",
      title: "全てあげよう",
      year: 2024,
      decade: "2000s",
      singerId: "niihama-leon",
      singerName: "新浜 レオン",
      lyricist: "所 ジョージ",
      composer: "所 ジョージ",
      region: "nationwide",
      regionLabel: "全国（令和の熱唱ステージ）",
      theme: "life",
      themeLabel: "令和歌謡・クロスオーバー",
      scale: "王道昭和歌謡×ロック演歌",
      award: "第66回日本レコード大賞企画賞・紅白初出場作",
      labelColor: "#B8332A",
      note:
        "木梨憲武プロデュース・所ジョージ作詞作曲という異色のタッグが生んだ令和の大ヒット。膝スライディングの熱いパフォーマンスと真っ直ぐな熱唱がSNSとテレビを席巻し、演歌・歌謡界に新しい熱狂を呼んだ。"
    },
    {
      id: "lonely-generation",
      title: "ロンリー・ジェネレーション",
      year: 2026,
      decade: "2000s",
      singerId: "tatsumi-yuto",
      singerName: "辰巳 ゆうと",
      lyricist: "売野 雅勇",
      composer: "幸 耕平",
      region: "nationwide",
      regionLabel: "全国（現代の都会）",
      theme: "life",
      themeLabel: "令和新世代・クロスオーバー",
      scale: "疾走感ある令和歌謡・演歌融合",
      award: "2026年オリコン演歌・歌謡週間1位（複数週）",
      labelColor: "#2A5C8A",
      note:
        "売野雅勇のシャープな言葉と幸耕平のドラマチックな旋律を、演歌第七世代のホープ・辰巳ゆうとが情熱的に歌い上げた2026年の話題作。正統派の歌唱力と現代的ビートが令和演歌の進化を体現する。"
    }
  ];

  const ENKA_CREATORS = [
    {
      name: "古賀 政男",
      role: "作曲家",
      years: "1904–1978",
      works: "『酒は涙か溜息か』『影を慕いて』『悲しい酒』",
      desc: "マンドリンとギターにヨナ抜き短音階を結びつけた「古賀メロディ」を創始。演歌の音楽的DNAを築いた巨匠で、国民栄誉賞を受賞。"
    },
    {
      name: "船村 徹",
      role: "作曲家",
      years: "1932–2017",
      works: "『別れの一本杉』『王将』『矢切の渡し』『兄弟船』",
      desc: "日本の風土と庶民の哀歓を重厚な旋律に昇華。北島三郎・鳥羽一郎ら数多の弟子を育て、作曲家として初の文化勲章を受章。"
    },
    {
      name: "遠藤 実",
      role: "作曲家",
      years: "1932–2008",
      works: "『高校三年生』『星影のワルツ』『北国の春』",
      desc: "流し時代の苦労を糧に、誰の心にも優しく寄り添う望郷と青春のメロディを5,000曲以上作曲。文化勲章・国民栄誉賞を受賞。"
    },
    {
      name: "市川 昭介",
      role: "作曲家",
      years: "1933–2006",
      works: "『アンコ椿は恋の花』『大阪しぐれ』『さざんかの宿』『忍ぶ雨』",
      desc: "都はるみを見出し、うなり節や艶やかな女唄の王道旋律を確立。昭和〜平成の女性演歌黄金時代を支えた名匠。"
    },
    {
      name: "猪俣 公章",
      role: "作曲家",
      years: "1938–1993",
      works: "『港町ブルース』『おふくろさん』『空港』『あばれ太鼓』",
      desc: "ブルース感覚とドラマチックな構成で森進一・テレサ・テン・坂本冬美らをスターへ導いた、情熱と洗練の作曲家。"
    },
    {
      name: "三木 たかし",
      role: "作曲家",
      years: "1945–2009",
      works: "『津軽海峡・冬景色』『つぐない』『時の流れに身をまかせ』『夜桜お七』",
      desc: "緻密な和声と映画音楽のような壮大な構成力で、石川さゆり・テレサ・テン・坂本冬美に時代を超える代表曲をもたらした。"
    },
    {
      name: "弦 哲也",
      role: "作曲家",
      years: "1947年生",
      works: "『ふたり酒』『天城越え』『鳥取砂丘』『佐渡の夕笛』",
      desc: "ギター弾き語りから紡ぎ出される劇的かつ美しい旋律で、昭和後期から令和まで数々の名曲を生む現代演歌界の重鎮。"
    },
    {
      name: "水森 英夫",
      role: "作曲家",
      years: "1949年生",
      works: "『箱根八里の半次郎』『きよしのズンドコ節』『スポットライト』",
      desc: "氷川きよし・山内惠介・森山愛子ら平成〜令和の演歌スターを次々と育て上げた、現代演歌界屈指のヒットメーカー兼名伯楽。"
    },
    {
      name: "星野 哲郎",
      role: "作詞家",
      years: "1925–2010",
      works: "『アンコ椿は恋の花』『函館の女』『三百六十五歩のマーチ』『兄弟船』",
      desc: "船員としての経験から生まれた力強く温かい言葉で、北島三郎・水前寺清子・鳥羽一郎らの名作を4,000曲以上作詞。文化功労者。"
    },
    {
      name: "阿久 悠",
      role: "作詞家",
      years: "1937–2007",
      works: "『北の宿から』『津軽海峡・冬景色』『舟唄』『雨の慕情』",
      desc: "時代を見据える鋭い構成力と鮮やかな映像描写で、演歌を文学と映画の域へ押し上げた昭和歌謡最大の作詞家。"
    },
    {
      name: "吉岡 治",
      role: "作詞家",
      years: "1934–2010",
      works: "『大阪しぐれ』『さざんかの宿』『天城越え』",
      desc: "女の情念や土地の匂いを、一文字の無駄もない研ぎ澄まされた言葉に結晶させた艶歌・情念演歌の巨匠。"
    },
    {
      name: "荒木 とよひさ",
      role: "作詞家",
      years: "1943年生",
      works: "『つぐない』『愛人』『時の流れに身をまかせ』『四季の歌』",
      desc: "繊細で普遍的な愛の言葉により、テレサ・テンの三部作をはじめ国境を超えて愛される名歌謡・演歌を数多く生み出した。"
    }
  ];

  const ENKA_GLOSSARY = [
    {
      term: "こぶし（小節）",
      kana: "こぶし",
      desc: "一つの音節の中で音程を素早く上下に揺らす日本独特の装飾歌唱法。民謡や浪曲に由来し、言葉に感情のうねりと切なさを宿らせる演歌最大の技術。"
    },
    {
      term: "ヨナ抜き音階",
      kana: "よなぬきおんかい",
      desc: "西洋の7音音階から第4音（ヨ＝ファ）と第7音（ナ＝シ）を抜いた5音音階（ペンタトニック）。半音の緊張を避けた素朴で懐かしい響きが演歌の骨格をつくる。"
    },
    {
      term: "都節音階（陰旋法）",
      kana: "みやこぶしおんかい",
      desc: "三味線や箏の音楽に由来する「ミ・ファ・ラ・シ・ド」の5音音階。半音下降（ファ→ミ、ド→シ）が濃厚な日本的情念や妖艶さを生む（例：『天城越え』）。"
    },
    {
      term: "うなり（唸り）",
      kana: "うなり",
      desc: "腹式呼吸の強い息圧で喉を震わせ、低く重く響かせる歌唱表現。都はるみの「はるみ節」や浪曲系演歌で激情や魂の叫びを表現する際に使われる。"
    },
    {
      term: "しゃくり",
      kana: "しゃくり",
      desc: "本来の音程より少し低い音から滑らかにすくい上げて目標の音へ到達させる技法。言葉の入りに艶や切なさ、人間らしい語りのニュアンスを加える。"
    },
    {
      term: "艶歌・怨歌・演歌",
      kana: "えんかのひょうき",
      desc: "明治の「演説歌」が原義。1960年代後半には男女の情愛を描く「艶歌」、世の哀しみを背負う「怨歌」の字も当てられたが、70年代に「演歌」へ統一された。"
    },
    {
      term: "流し（演歌師）",
      kana: "ながし",
      desc: "明治〜大正は街頭でヴァイオリンを弾き歌本を売る「演歌師」、戦後はギターやアコーディオンを携えて酒場を巡る「流し」として演歌の現場を支えた。北島三郎や遠藤実も出身。"
    },
    {
      term: "ご当地演歌",
      kana: "ごとうちえんか",
      desc: "実在する海峡・港町・温泉地・山河を舞台に描く演歌の王道ジャンル。土地の風景と恋の記憶を重ねることで、聴き手に旅情と郷愁を喚起する。"
    }
  ];

  const ENKA_QUIZ = [
    {
      q: "「演歌」という言葉の明治時代における語源は、次のうちどれでしょうか？",
      options: [
        "自由民権運動で政治演説を歌にした「演説歌」",
        "江戸時代の芝居小屋で歌われた「演劇歌」",
        "京都の舞妓が座敷で歌った「艶めき歌」",
        "洋楽を日本風に編曲した「演奏歌」"
      ],
      answer: 0,
      explanation:
        "明治20年代、自由民権運動の壮士たちが言論統制をかいくぐるため、政治演説を節に乗せて街頭で歌った「演説歌」が「演歌」の語源です。"
    },
    {
      q: "昭和初期に『酒は涙か溜息か』『影を慕いて』を発表し、ギター伴奏とヨナ抜き短音階による現代演歌の骨格を築いた作曲家は誰？",
      options: ["中山 晋平", "古賀 政男", "服部 良一", "吉田 正"],
      answer: 1,
      explanation:
        "古賀政男による「古賀メロディ」は、西洋楽器のギターと日本のヨナ抜き短音階を融合させ、のちの演歌・歌謡曲の原風景となりました。"
    },
    {
      q: "日本の演歌で多用される「ヨナ抜き音階」とは、西洋の7音音階からどの音を抜いた5音音階でしょうか？",
      options: [
        "第2音と第6音",
        "第3音と第5音",
        "第4音（ヨ）と第7音（ナ）",
        "第1音と第7音"
      ],
      answer: 2,
      explanation:
        "ドレミファソラシの4番目（ヨ＝ファ）と7番目（ナ＝シ）を抜いた「ドレミソラ」（長音階）や、短調側の「ラシドミファ」（短音階）をヨナ抜き音階と呼びます。"
    },
    {
      q: "1982年『北酒場』と1983年『矢切の渡し』で、史上初の日本レコード大賞2年連続受賞を達成した演歌歌手は誰？",
      options: ["五木 ひろし", "北島 三郎", "細川 たかし", "森 進一"],
      answer: 2,
      explanation:
        "細川たかしは『北酒場』（1982）と『矢切の渡し』（1983）で、演歌のみならず日本レコード大賞史上初の2年連続受賞という偉業を成し遂げました。"
    },
    {
      q: "石川さゆりの二大代表曲『津軽海峡・冬景色』（1977）と『天城越え』（1986）の舞台となっている地方の正しい組み合わせは？",
      options: [
        "北海道・青森（津軽海峡） と 静岡・伊豆（天城峠）",
        "岩手・宮古 と 長野・木曽路",
        "秋田・男鹿半島 と 岐阜・長良川",
        "山形・最上川 と 鳥取・鳥取砂丘"
      ],
      answer: 0,
      explanation:
        "『津軽海峡・冬景色』は青森〜函館を結ぶ津軽海峡、『天城越え』は静岡県伊豆半島の天城峠（浄蓮の滝・わさび沢など）が舞台です。"
    },
    {
      q: "美空ひばりが平成元年（1989年）に発表した最後のシングル曲『川の流れのように』の作詞者は誰でしょうか？",
      options: ["阿久 悠", "星野 哲郎", "秋元 康", "吉岡 治"],
      answer: 2,
      explanation:
        "『川の流れのように』は秋元康が作詞、見岳章が作曲を手がけました。演歌の枠を超えた普遍的な名曲として世代を超えて愛されています。"
    },
    {
      q: "八代亜紀の代表曲『舟唄』（1979）と『雨の慕情』（1980）を手がけた名コンビ（作詞・作曲）は次のうちどれ？",
      options: [
        "阿久 悠 × 浜 圭介",
        "星野 哲郎 × 船村 徹",
        "荒木 とよひさ × 三木 たかし",
        "吉岡 治 × 市川 昭介"
      ],
      answer: 0,
      explanation:
        "『舟唄』と日本レコード大賞受賞曲『雨の慕情』は、いずれも作詞・阿久悠、作曲・浜圭介のコンビによって誕生しました。"
    },
    {
      q: "NHK紅白歌合戦において「50回出場」（2013年に勇退）という大記録を打ち立てた「演歌界の大御所」は誰？",
      options: ["千 昌夫", "北島 三郎", "村田 英雄", "三波 春夫"],
      answer: 1,
      explanation:
        "北島三郎は1963年の初出場以来、紅白歌合戦に通算50回出場（大トリ11回）。2026年には90歳（卒寿）の記念コンサートでも熱唱を披露しました。"
    },
    {
      q: "2000年に『箱根八里の半次郎』でデビューし、若年層にも演歌ブームを広げた歌手は誰でしょうか？",
      options: ["山内 惠介", "三山 ひろし", "氷川 きよし", "福田 こうへい"],
      answer: 2,
      explanation:
        "氷川きよしは2000年『箱根八里の半次郎』で日本レコード大賞最優秀新人賞を獲得。2024年からは「氷川きよし+KIINA.」としても活動を再開しています。"
    },
    {
      q: "テレサ・テンが1984〜1986年に日本有線大賞3年連続グランプリを成し遂げた3部作に含まれない曲はどれ？",
      options: [
        "つぐない",
        "愛人",
        "時の流れに身をまかせ",
        "空港"
      ],
      answer: 3,
      explanation:
        "『空港』は1974年の日本デビュー初期の名曲（レコ大新人賞）です。1984〜86年の3年連続グランプリ3部作は『つぐない』『愛人』『時の流れに身をまかせ』です。"
    },
    {
      q: "元遠洋マグロ漁船の船員という経歴を持ち、船村徹に師事して1982年『兄弟船』でデビューした歌手は誰？",
      options: ["山本 譲二", "鳥羽 一郎", "吉 幾三", "大川 栄策"],
      answer: 1,
      explanation:
        "三重県鳥羽市出身の鳥羽一郎は、遠洋漁船員を経て船村徹に師事。星野哲郎作詞・船村徹作曲の『兄弟船』で海の男唄の第一人者となりました。"
    },
    {
      q: "1993年に玉置浩二作曲の『無言坂』で日本レコード大賞を受賞した女性演歌歌手は誰？",
      options: ["坂本 冬美", "香西 かおり", "伍代 夏子", "藤 あや子"],
      answer: 1,
      explanation:
        "香西かおりの『無言坂』は、作詞・市川睦月（演出家・久世光彦）、作曲・玉置浩二という異色の組み合わせから生まれ、第35回日本レコード大賞に輝きました。"
    },
    {
      q: "2003年『鳥取砂丘』の大ヒット以降、日本全国の土地を歌い続け「ご当地ソングの女王」と呼ばれる歌手は誰？",
      options: ["水森 かおり", "長山 洋子", "市川 由紀乃", "丘 みどり"],
      answer: 0,
      explanation:
        "水森かおりは『鳥取砂丘』を皮切りに『釧路湿原』『五能線』『松島紀行』など日本全国の名所を歌い続け、20回以上連続で紅白歌合戦に出場しています。"
    },
    {
      q: "一つの音節の中で音程を素早く上下に揺らし、演歌特有の哀愁や情念を表現する伝統的な歌唱技法を何と呼ぶ？",
      options: ["ファルセット", "こぶし（小節）", "アルペジオ", "スタッカート"],
      answer: 1,
      explanation:
        "「こぶし」は民謡や浪曲に起源を持つ日本特有の装飾歌唱法で、言葉に繊細な感情の揺らぎと説得力を与えます。"
    },
    {
      q: "2024年に所ジョージ作詞作曲・木梨憲武プロデュースの『全てあげよう』で大ブレイクし、2026年まで3年連続紅白出場を決めた令和世代の歌手は誰？",
      options: ["真田 ナオキ", "辰巳 ゆうと", "新浜 レオン", "三山 ひろし"],
      answer: 2,
      explanation:
        "令和元年5月1日デビューの新浜レオンは、2024年『全てあげよう』で紅白初出場を果たし、2026年まで3年連続出場と令和歌謡・演歌界を牽引しています。"
    }
  ];

  const REGION_META = {
    hokkaido: { name: "北海道", short: "北海道", desc: "函館・襟裳岬・北国の宿と酒場" },
    tohoku: { name: "東北", short: "東北", desc: "津軽海峡・みちのく・南部・岩木山" },
    kanto: { name: "関東", short: "関東", desc: "東京・横浜・箱根・潮来・矢切・伊豆大島" },
    chubu: { name: "中部・東海・北陸", short: "中部", desc: "伊豆天城峠・長良川・鳥羽・佐渡島・越後" },
    kinki: { name: "近畿", short: "近畿", desc: "大阪道頓堀・北新地・舞鶴港" },
    chugoku: { name: "中国・四国", short: "中国四国", desc: "鳥取砂丘・瀬戸内と日本海の旅情" },
    kyushu: { name: "九州", short: "九州", desc: "長崎・小倉祇園・南国の港町" },
    sea: { name: "海原・海峡", short: "海原", desc: "日本海・珍島・沖の舟唄" },
    nationwide: { name: "全国・普遍の情景", short: "全国情景", desc: "酒場・故郷・母・人生の歌" }
  };

  window.ENKA_DATA = {
    eras: ENKA_ERAS,
    singers: ENKA_SINGERS,
    songs: ENKA_SONGS,
    creators: ENKA_CREATORS,
    glossary: ENKA_GLOSSARY,
    quiz: ENKA_QUIZ,
    regions: REGION_META
  };
})();
