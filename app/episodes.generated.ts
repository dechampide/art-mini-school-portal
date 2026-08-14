export type Area = {
  id: number;
  name: string;
  shortName: string;
  icon: string;
  color: string;
  pale: string;
  description: string;
};

export type Episode = {
  number: number;
  key: string;
  title: string;
  areaId: number;
  area: string;
  teaser: string;
  summary: string;
  takeaway: string;
  keywords: string[];
  learningPoints: string[];
  video: string;
  thumbnail: string;
};

export const areas: Area[] = [
  {
    "id": 1,
    "name": "造形の基礎・色・構図",
    "shortName": "色と構図",
    "icon": "◉",
    "color": "#ff6b82",
    "pale": "#fff0f3",
    "description": "線や色の動きを見つけて、画面の見え方を操ろう。"
  },
  {
    "id": 2,
    "name": "観察・スケッチ・絵画",
    "shortName": "描く・見る",
    "icon": "✎",
    "color": "#13b8a6",
    "pale": "#e9fffb",
    "description": "よく見るコツと、鉛筆や絵の具の技を試してみよう。"
  },
  {
    "id": 3,
    "name": "版画・彫刻・工芸",
    "shortName": "つくる",
    "icon": "◆",
    "color": "#ff9f32",
    "pale": "#fff6e8",
    "description": "刷る、彫る、組み立てる。素材から形が生まれる瞬間へ。"
  },
  {
    "id": 4,
    "name": "デザイン・情報・映像",
    "shortName": "伝える",
    "icon": "▣",
    "color": "#745ce8",
    "pale": "#f1eeff",
    "description": "文字・写真・映像を使って、伝わる仕組みを発見しよう。"
  },
  {
    "id": 5,
    "name": "鑑賞・文化・社会",
    "shortName": "味わう",
    "icon": "◎",
    "color": "#1978d4",
    "pale": "#eaf5ff",
    "description": "作品をじっくり見て、自分だけの気づきを言葉にしよう。"
  },
  {
    "id": 6,
    "name": "学び方・安全",
    "shortName": "進める",
    "icon": "★",
    "color": "#25a966",
    "pale": "#eafff2",
    "description": "アイデアを育て、安全に楽しく制作を進めよう。"
  }
];

export const episodes: Episode[] = [
  {
    "number": 1,
    "key": "01-line-shape-plane",
    "title": "線・形・面",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "一本の線から、世界が生まれる！",
    "summary": "まっすぐ、ぐるぐる、ギザギザ。線の動きが変わると、同じ紙の上でも気分やスピードが変わって見える。",
    "takeaway": "線の動きから形をつくってみよう",
    "keywords": [
      "線",
      "形",
      "面"
    ],
    "learningPoints": [
      "囲むと形になる",
      "形が集まると面になる",
      "線・形・面を組み合わせる"
    ],
    "video": "/videos/01.mp4?v=6",
    "thumbnail": "/thumbs/01.png?v=6"
  },
  {
    "number": 2,
    "key": "02-size-ratio-volume",
    "title": "大きさ・比率・量感",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "センくん、巨大化！？",
    "summary": "同じ形なのに、大きさが変わるだけで見え方は大変身。センくん、いきなり巨大化です！",
    "takeaway": "何を大きく見せたい？",
    "keywords": [
      "大きさ",
      "比率",
      "量感"
    ],
    "learningPoints": [
      "大きい＝強い？",
      "くらべると比率",
      "平面がふくらむ！"
    ],
    "video": "/videos/02.mp4?v=6",
    "thumbnail": "/thumbs/02.png?v=6"
  },
  {
    "number": 3,
    "key": "03-light-shadow",
    "title": "光と陰影",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "影が勝手に動いた！",
    "summary": "ライトを動かしたら、センくんの影がびよーん。光と影は、形の見え方を一瞬で変える。",
    "takeaway": "光をどこから当てる？",
    "keywords": [
      "光",
      "明暗",
      "影"
    ],
    "learningPoints": [
      "光に近いほど明るい",
      "明暗が立体をつくる",
      "落ちる影にも向きがある"
    ],
    "video": "/videos/03.mp4?v=6",
    "thumbnail": "/thumbs/03.png?v=6"
  },
  {
    "number": 4,
    "key": "04-space-negative-space",
    "title": "空間と余白",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "何もない所に何かいる？",
    "summary": "何もないと思った白い所から、センくんがひょこっ。余白も、作品をつくる大切な形なんだ。",
    "takeaway": "余白に何を感じる？",
    "keywords": [
      "図",
      "地",
      "余白"
    ],
    "learningPoints": [
      "主役が「図」",
      "図と地が入れ替わる",
      "余白が呼吸をつくる"
    ],
    "video": "/videos/04.mp4?v=6",
    "thumbnail": "/thumbs/04.png?v=6"
  },
  {
    "number": 5,
    "key": "05-perspective",
    "title": "遠近感",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "センくんが小さくなった！",
    "summary": "センくんが奥へ走ると、どんどん小さくなった。平らな画面に奥行きを感じる見せ方が遠近感だ。",
    "takeaway": "奥行きをどう見せる？",
    "keywords": [
      "重なり",
      "大小",
      "消失点"
    ],
    "learningPoints": [
      "重なると前後がわかる",
      "遠いものほど小さい",
      "線が一点へ集まる"
    ],
    "video": "/videos/05.mp4?v=6",
    "thumbnail": "/thumbs/05.png?v=6"
  },
  {
    "number": 6,
    "key": "06-composition",
    "title": "構図の基礎",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "主役が迷子です！",
    "summary": "主役を適当に置いたら、画面のすみで迷子になった。形をどこへどう置くか考えることが構図だ。",
    "takeaway": "主役をどこに置く？",
    "keywords": [
      "主役",
      "位置",
      "流れ"
    ],
    "learningPoints": [
      "真ん中は堂々",
      "三分割で視線をキャッチ",
      "斜めはスピード"
    ],
    "video": "/videos/06.mp4?v=6",
    "thumbnail": "/thumbs/06.png?v=6"
  },
  {
    "number": 7,
    "key": "07-balance-contrast",
    "title": "バランスと対比",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "画面がかたむいた！",
    "summary": "大きな形を片側だけに置いたら、画面がガタン。見た目にも重さとつり合いがある。",
    "takeaway": "どこで差をつける？",
    "keywords": [
      "重さ",
      "つり合い",
      "対比"
    ],
    "learningPoints": [
      "大きさと色に重さがある",
      "同じでなくてもつり合う",
      "差が大きいと目立つ"
    ],
    "video": "/videos/07.mp4?v=6",
    "thumbnail": "/thumbs/07.png?v=6"
  },
  {
    "number": 8,
    "key": "08-rhythm-repetition",
    "title": "リズムと反復",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "形が踊り出した！",
    "summary": "同じ形を並べたら、勝手に踊り出したみたい。形や色のくり返しは、画面にリズムをつくる。",
    "takeaway": "どんなリズムを刻む？",
    "keywords": [
      "反復",
      "間隔",
      "変化"
    ],
    "learningPoints": [
      "くり返すと流れが生まれる",
      "間隔でテンポが変わる",
      "少し変えるとおもしろい"
    ],
    "video": "/videos/08.mp4?v=6",
    "thumbnail": "/thumbs/08.png?v=6"
  },
  {
    "number": 9,
    "key": "09-color-properties",
    "title": "色の三属性",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "同じ赤が別人に？",
    "summary": "赤を暗くしたり、にごらせたりすると、まるで別の色に見える。色には三つの変身スイッチがある。",
    "takeaway": "色のどこを変える？",
    "keywords": [
      "色相",
      "明度",
      "彩度"
    ],
    "learningPoints": [
      "色みを変える「色相」",
      "明るさを変える「明度」",
      "鮮やかさを変える「彩度」"
    ],
    "video": "/videos/09.mp4?v=6",
    "thumbnail": "/thumbs/09.png?v=6"
  },
  {
    "number": 10,
    "key": "10-color-wheel-relations",
    "title": "色相環と色の関係",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "色のチーム分け開始！",
    "summary": "色相環を回すと、似た色や正反対の色がすぐ見つかる。色の位置関係は配色の地図になる。",
    "takeaway": "どの色と組ませる？",
    "keywords": [
      "近い色",
      "反対の色",
      "組合せ"
    ],
    "learningPoints": [
      "近い色はまとまりやすい",
      "反対の色は強く目立つ",
      "三角で選ぶとにぎやか"
    ],
    "video": "/videos/10.mp4?v=6",
    "thumbnail": "/thumbs/10.png?v=6"
  },
  {
    "number": 11,
    "key": "11-mixing-color-scheme",
    "title": "混色と配色",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "色を混ぜたら事件です！",
    "summary": "いろいろな色を全部混ぜたら、センくんのパレットが大混乱。混色には順番と少しずつが大切だ。",
    "takeaway": "どんな色チームをつくる？",
    "keywords": [
      "混色",
      "主役色",
      "アクセント"
    ],
    "learningPoints": [
      "色料は混ぜるほど暗くなる",
      "白と黒でも表情が変わる",
      "配色は色のチームづくり"
    ],
    "video": "/videos/11.mp4?v=6",
    "thumbnail": "/thumbs/11.png?v=6"
  },
  {
    "number": 12,
    "key": "12-color-emotion",
    "title": "色が感情に与える効果",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "部屋の気分が変わった！",
    "summary": "部屋の形は同じなのに、色を変えたら気分まで変わった。色は見る人の感情や印象へ働きかける。",
    "takeaway": "どんな気分を色にする？",
    "keywords": [
      "暖色",
      "寒色",
      "明暗"
    ],
    "learningPoints": [
      "暖色は近く、元気に",
      "寒色は遠く、静かに",
      "明るさでも気分が変わる"
    ],
    "video": "/videos/12.mp4?v=6",
    "thumbnail": "/thumbs/12.png?v=6"
  },
  {
    "number": 13,
    "key": "13-material-texture",
    "title": "材料と質感",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "触ってないのに触れそう！",
    "summary": "絵なのに、木はざらざら、金属はつるっ。見た目から感じる手ざわりや材質感を質感という。",
    "takeaway": "どんな手ざわりを表す？",
    "keywords": [
      "材料",
      "表面",
      "質感"
    ],
    "learningPoints": [
      "材料には個性がある",
      "線で手ざわりを描く",
      "光り方で材質がわかる"
    ],
    "video": "/videos/13.mp4?v=6",
    "thumbnail": "/thumbs/13.png?v=6"
  },
  {
    "number": 14,
    "key": "14-image-style",
    "title": "全体のイメージと作風",
    "areaId": 1,
    "area": "造形の基礎・色・構図",
    "teaser": "同じリンゴが四変化！",
    "summary": "写実、単純化、誇張、幾何学。同じリンゴでも、見せ方を変えると別の作品みたいになる。",
    "takeaway": "自分ならどう見せる？",
    "keywords": [
      "選び方",
      "統一",
      "作風"
    ],
    "learningPoints": [
      "何を残すか選ぶ",
      "強調すると個性が出る",
      "ルールをそろえると作風になる"
    ],
    "video": "/videos/14.mp4?v=6",
    "thumbnail": "/thumbs/14.png?v=6"
  },
  {
    "number": 15,
    "key": "15-sketch-roles",
    "title": "スケッチの三つの役割",
    "areaId": 2,
    "area": "観察・スケッチ・絵画",
    "teaser": "一枚の紙が三変化！",
    "summary": "スケッチは完成作品の前だけに描くものではない。観察、発想、伝達という三つの役割を持っている。",
    "takeaway": "今日は何のために描く？",
    "keywords": [
      "観察",
      "発想",
      "伝達"
    ],
    "learningPoints": [
      "役割① よく見る",
      "役割② 考えを育てる",
      "役割③ 相手に伝える"
    ],
    "video": "/videos/15.mp4?v=6",
    "thumbnail": "/thumbs/15.png?v=6"
  },
  {
    "number": 16,
    "key": "16-pencil-basics",
    "title": "鉛筆の基礎",
    "areaId": 2,
    "area": "観察・スケッチ・絵画",
    "teaser": "鉛筆が五本に分身！",
    "summary": "鉛筆を替えたり力を変えたりすると、一本の灰色から驚くほど多くの線と面をつくれる。",
    "takeaway": "どの線を使い分ける？",
    "keywords": [
      "硬度",
      "筆圧",
      "持ち方"
    ],
    "learningPoints": [
      "Hは硬く、Bはやわらかい",
      "持つ場所で動きが変わる",
      "筆圧で濃さをつくる"
    ],
    "video": "/videos/16.mp4?v=6",
    "thumbnail": "/thumbs/16.png?v=6"
  },
  {
    "number": 17,
    "key": "17-drawing-basics",
    "title": "デッサンの基礎",
    "areaId": 2,
    "area": "観察・スケッチ・絵画",
    "teaser": "コップがゆがんだ！？",
    "summary": "見えた縁だけを追いかけると形がゆがみやすい。最初は全体の高さ、幅、傾きを大きく捉える。",
    "takeaway": "全体と細部を往復しよう",
    "keywords": [
      "比率",
      "陰影",
      "質感"
    ],
    "learningPoints": [
      "比率を測る",
      "見えない中心を考える",
      "明暗で立体を起こす"
    ],
    "video": "/videos/17.mp4?v=6",
    "thumbnail": "/thumbs/17.png?v=6"
  },
  {
    "number": 18,
    "key": "18-how-to-observe",
    "title": "観察の仕方",
    "areaId": 2,
    "area": "観察・スケッチ・絵画",
    "teaser": "見る場所を変えたら別物！",
    "summary": "同じ物でも上、横、斜めから見ると形は大きく変わる。観察は視点を動かすところから始まる。",
    "takeaway": "いつもの角度を飛び出そう",
    "keywords": [
      "視点",
      "比較",
      "発見"
    ],
    "learningPoints": [
      "特徴は比べると見える",
      "まず大きなまとまり",
      "近づく、離れる"
    ],
    "video": "/videos/18.mp4?v=6",
    "thumbnail": "/thumbs/18.png?v=6"
  },
  {
    "number": 19,
    "key": "19-motif-composition",
    "title": "モチーフと構図",
    "areaId": 2,
    "area": "観察・スケッチ・絵画",
    "teaser": "同じ三つの物が別の物語に！",
    "summary": "描く物をモチーフという。同じモチーフでも、見る位置と画面への入れ方で印象はまるで変わる。",
    "takeaway": "どこから、どこまで見せる？",
    "keywords": [
      "視点",
      "切り取り",
      "主役"
    ],
    "learningPoints": [
      "視点の高さを選ぶ",
      "縦と横で流れが変わる",
      "切り取りで近づける"
    ],
    "video": "/videos/19.mp4?v=6",
    "thumbnail": "/thumbs/19.png?v=6"
  },
  {
    "number": 20,
    "key": "20-paint-types",
    "title": "絵の具の種類",
    "areaId": 2,
    "area": "観察・スケッチ・絵画",
    "teaser": "同じ赤が三つの顔！",
    "summary": "透明水彩、不透明水彩、アクリル。色が似ていても、透け方や乾いた後の性質が違う。",
    "takeaway": "表したい感じに合う絵の具は？",
    "keywords": [
      "透明",
      "不透明",
      "支持体"
    ],
    "learningPoints": [
      "透明水彩は紙の白を生かす",
      "不透明水彩は下を隠す",
      "アクリルは乾くと水に強い"
    ],
    "video": "/videos/20.mp4?v=6",
    "thumbnail": "/thumbs/20.png?v=6"
  },
  {
    "number": 21,
    "key": "21-paint-tools",
    "title": "絵の具と用具の使い方",
    "areaId": 2,
    "area": "観察・スケッチ・絵画",
    "teaser": "水入れが一瞬で泥色！",
    "summary": "筆に前の色が残ったまま次を取ると、絵の具も水もにごる。色替えのたびに根元までやさしく洗う。",
    "takeaway": "道具を整えると色も整う",
    "keywords": [
      "筆",
      "水加減",
      "片付け"
    ],
    "learningPoints": [
      "筆は役割で持ち替える",
      "水加減が発色を変える",
      "パレットに作業場所をつくる"
    ],
    "video": "/videos/21.mp4?v=6",
    "thumbnail": "/thumbs/21.png?v=6"
  },
  {
    "number": 22,
    "key": "22-mixing-layering-gradient",
    "title": "混色・重色・グラデーション",
    "areaId": 2,
    "area": "観察・スケッチ・絵画",
    "teaser": "二色が出会って大変身！",
    "summary": "パレットで混ぜる混色、乾いた色へ重ねる重色、少しずつ変化させるグラデーションがある。",
    "takeaway": "混ぜる？ 重ねる？ つなぐ？",
    "keywords": [
      "混ぜる",
      "重ねる",
      "変化"
    ],
    "learningPoints": [
      "混色は少量ずつ",
      "重色は光を重ねる",
      "グラデーションは橋をかける"
    ],
    "video": "/videos/22.mp4?v=6",
    "thumbnail": "/thumbs/22.png?v=6"
  },
  {
    "number": 23,
    "key": "23-brushwork-effects",
    "title": "筆触と表現効果",
    "areaId": 2,
    "area": "観察・スケッチ・絵画",
    "teaser": "筆あとがしゃべり出す！",
    "summary": "筆が通った跡を筆触という。なめらかに消すか、勢いよく残すかで画面の空気が変わる。",
    "takeaway": "どんな動きを残したい？",
    "keywords": [
      "筆触",
      "にじみ",
      "厚塗り"
    ],
    "learningPoints": [
      "平塗りは面をそろえる",
      "にじみは水が動かす",
      "かすれは表面を見せる"
    ],
    "video": "/videos/23.mp4?v=6",
    "thumbnail": "/thumbs/23.png?v=6"
  },
  {
    "number": 24,
    "key": "24-chance-techniques",
    "title": "偶然を生かす技法",
    "areaId": 2,
    "area": "観察・スケッチ・絵画",
    "teaser": "絵の具が勝手に模様を作った！",
    "summary": "水や空気、重なりに任せると、手で正確に描けない形が生まれる。偶然は発想の相棒になる。",
    "takeaway": "偶然の中から何を選ぶ？",
    "keywords": [
      "偶然",
      "発見",
      "選択"
    ],
    "learningPoints": [
      "マーブリングは流れを写す",
      "スパッタリングは粒を飛ばす",
      "デカルコマニーは押して開く"
    ],
    "video": "/videos/24.mp4?v=6",
    "thumbnail": "/thumbs/24.png?v=6"
  },
  {
    "number": 25,
    "key": "25-collage-mixed-media",
    "title": "コラージュと複合表現",
    "areaId": 2,
    "area": "観察・スケッチ・絵画",
    "teaser": "バラバラ素材が一枚に集合！",
    "summary": "紙、布、印刷物などを切って貼る表現がコラージュ。もとの意味や質感を組み替えられる。",
    "takeaway": "何と何を出会わせる？",
    "keywords": [
      "切る",
      "重ねる",
      "組合せ"
    ],
    "learningPoints": [
      "材料ごとに声が違う",
      "重なりが空間をつくる",
      "切り口も線になる"
    ],
    "video": "/videos/25.mp4?v=6",
    "thumbnail": "/thumbs/25.png?v=6"
  },
  {
    "number": 26,
    "key": "26-printmaking-principles",
    "title": "版画の原理",
    "areaId": 3,
    "area": "版画・彫刻・工芸",
    "teaser": "右向きの形が左向きに！",
    "summary": "版にインクをつけ、紙へ圧力をかけて像を移すのが版画。同じ版から複数枚を刷れる。",
    "takeaway": "版のどこが紙へ移る？",
    "keywords": [
      "版",
      "刷り",
      "反転"
    ],
    "learningPoints": [
      "凸版は高い所が刷れる",
      "凹版は溝のインクを使う",
      "刷ると左右が反転する"
    ],
    "video": "/videos/26.mp4?v=6",
    "thumbnail": "/thumbs/26.png?v=6"
  },
  {
    "number": 27,
    "key": "27-woodblock-multicolor",
    "title": "木版画と多色刷り",
    "areaId": 3,
    "area": "版画・彫刻・工芸",
    "teaser": "一枚の版から色が増えた！",
    "summary": "多色刷りは、色別の版を重ねる方法と、一枚の版を彫り進めながら刷る方法がある。",
    "takeaway": "色の順番をどう設計する？",
    "keywords": [
      "木版",
      "見当",
      "重なり"
    ],
    "learningPoints": [
      "明るい色から刷る",
      "見当で位置をそろえる",
      "彫り進みは戻れない"
    ],
    "video": "/videos/27.mp4?v=6",
    "thumbnail": "/thumbs/27.png?v=6"
  },
  {
    "number": 28,
    "key": "28-carving-tools-safety",
    "title": "彫刻刀の種類と使い方",
    "areaId": 3,
    "area": "版画・彫刻・工芸",
    "teaser": "一本ずつ違う線が出る！",
    "summary": "丸刀、三角刀、平刀などは刃先の形が違う。太い溝、細い線、広い面を役割で使い分ける。",
    "takeaway": "刃の前に手を置かない",
    "keywords": [
      "刃",
      "彫る方向",
      "安全"
    ],
    "learningPoints": [
      "丸刀は柔らかな溝",
      "三角刀は細い線",
      "平刀は面や仕上げ"
    ],
    "video": "/videos/28.mp4?v=6",
    "thumbnail": "/thumbs/28.png?v=6"
  },
  {
    "number": 29,
    "key": "29-sculpture-basics",
    "title": "立体表現の基礎",
    "areaId": 3,
    "area": "版画・彫刻・工芸",
    "teaser": "横から見たら別の形！",
    "summary": "立体は前、横、後ろ、上から見え方が変わる。どの方向から見ても形がつながるように考える。",
    "takeaway": "ぐるっと見て確かめよう",
    "keywords": [
      "量感",
      "重心",
      "構造"
    ],
    "learningPoints": [
      "量感は塊の感じ",
      "重心が安定を決める",
      "構造は中の骨組み"
    ],
    "video": "/videos/29.mp4?v=6",
    "thumbnail": "/thumbs/29.png?v=6"
  },
  {
    "number": 30,
    "key": "30-clay-modeling",
    "title": "粘土による塑造",
    "areaId": 3,
    "area": "版画・彫刻・工芸",
    "teaser": "塊から形がむくむく出現！",
    "summary": "粘土を付けたり削ったりして形をつくる方法が塑造。柔らかいうちに全体を大きく動かせる。",
    "takeaway": "大きな形から育てよう",
    "keywords": [
      "芯",
      "接合",
      "乾燥"
    ],
    "learningPoints": [
      "芯で姿勢を支える",
      "大きな塊から始める",
      "接合面をなじませる"
    ],
    "video": "/videos/30.mp4?v=6",
    "thumbnail": "/thumbs/30.png?v=6"
  },
  {
    "number": 31,
    "key": "31-wood-stone-carving",
    "title": "木・石などの彫造",
    "areaId": 3,
    "area": "版画・彫刻・工芸",
    "teaser": "塊の中に形が隠れている！",
    "summary": "木や石などの塊から不要な部分を取り去る方法が彫造。完成形を想像しながら少しずつ進める。",
    "takeaway": "材料の声を聞いて彫ろう",
    "keywords": [
      "材料",
      "荒取り",
      "仕上げ"
    ],
    "learningPoints": [
      "材料の向きと硬さを見る",
      "荒取りで大きな形を出す",
      "道具は材料と工程で選ぶ"
    ],
    "video": "/videos/31.mp4?v=6",
    "thumbnail": "/thumbs/31.png?v=6"
  },
  {
    "number": 32,
    "key": "32-paper-cardboard-wire-cloth",
    "title": "紙・段ボール・針金・布",
    "areaId": 3,
    "area": "版画・彫刻・工芸",
    "teaser": "平らな材料が立ち上がった！",
    "summary": "紙、段ボール、針金、布は、折る、曲げる、張る、組むことで空間をつくれる。",
    "takeaway": "材料の得意技を組み合わせよう",
    "keywords": [
      "曲げる",
      "組む",
      "支える"
    ],
    "learningPoints": [
      "紙は折りで強くなる",
      "段ボールは方向がある",
      "針金は線で空間を描く"
    ],
    "video": "/videos/32.mp4?v=6",
    "thumbnail": "/thumbs/32.png?v=6"
  },
  {
    "number": 33,
    "key": "33-joining-fixing",
    "title": "接合と固定",
    "areaId": 3,
    "area": "版画・彫刻・工芸",
    "teaser": "くっつけたのに崩れた！",
    "summary": "のり、接着剤、テープ、ひも、針金、継ぎ手。材料と力のかかり方で適した方法は変わる。",
    "takeaway": "力のかかる向きを読もう",
    "keywords": [
      "接着",
      "結ぶ",
      "継ぐ"
    ],
    "learningPoints": [
      "面を広くすると強くなる",
      "仮止めで位置を確かめる",
      "乾くまで動かさない"
    ],
    "video": "/videos/33.mp4?v=6",
    "thumbnail": "/thumbs/33.png?v=6"
  },
  {
    "number": 34,
    "key": "34-craft-use-beauty",
    "title": "工芸と「用と美」",
    "areaId": 3,
    "area": "版画・彫刻・工芸",
    "teaser": "きれいだけど持てない器！？",
    "summary": "工芸では、使う目的と美しさが結びつく。見た目だけでなく、手や体との関係を考える。",
    "takeaway": "使う人の動きを想像しよう",
    "keywords": [
      "使う",
      "美しさ",
      "材料"
    ],
    "learningPoints": [
      "形は使いやすさをつくる",
      "材料の美しさを生かす",
      "丈夫さも設計する"
    ],
    "video": "/videos/34.mp4?v=6",
    "thumbnail": "/thumbs/34.png?v=6"
  },
  {
    "number": 35,
    "key": "35-process-finishing",
    "title": "制作工程と仕上げ",
    "areaId": 3,
    "area": "版画・彫刻・工芸",
    "teaser": "最後に時間が足りない！",
    "summary": "材料選び、試作、本制作、乾燥、仕上げには順番がある。完成日から逆算して見通しを立てる。",
    "takeaway": "完成から逆算しよう",
    "keywords": [
      "計画",
      "試作",
      "仕上げ"
    ],
    "learningPoints": [
      "材料と方法を先に試す",
      "戻れない工程を見つける",
      "乾燥時間を予定へ入れる"
    ],
    "video": "/videos/35.mp4?v=6",
    "thumbnail": "/thumbs/35.png?v=6"
  },
  {
    "number": 36,
    "key": "36-purpose-audience-conditions",
    "title": "目的・相手・条件",
    "areaId": 4,
    "area": "デザイン・情報・映像",
    "teaser": "同じ案内が全員に届かない！？",
    "summary": "誰に何を伝え、どんな行動や気持ちにつなげたいか。目的と相手を決めると形の基準が生まれる。",
    "takeaway": "誰の、どんな場面を助ける？",
    "keywords": [
      "目的",
      "相手",
      "条件"
    ],
    "learningPoints": [
      "相手によって見やすさが違う",
      "場所が情報の形を変える",
      "時間も大切な条件"
    ],
    "video": "/videos/36.mp4?v=6",
    "thumbnail": "/thumbs/36.png?v=6"
  },
  {
    "number": 37,
    "key": "37-composition-decoration",
    "title": "構成と装飾",
    "areaId": 4,
    "area": "デザイン・情報・映像",
    "teaser": "模様が増えすぎて主役が消えた！",
    "summary": "形や色をどこへ置くかが構成、その働きを豊かにするのが装飾。まず全体の関係を決める。",
    "takeaway": "飾りは何を助けている？",
    "keywords": [
      "組合せ",
      "調和",
      "装飾"
    ],
    "learningPoints": [
      "繰り返しはまとまりをつくる",
      "余白が模様を呼吸させる",
      "強調する場所を一つ決める"
    ],
    "video": "/videos/37.mp4?v=6",
    "thumbnail": "/thumbs/37.png?v=6"
  },
  {
    "number": 38,
    "key": "38-lettering-form",
    "title": "レタリングと文字の造形",
    "areaId": 4,
    "area": "デザイン・情報・映像",
    "teaser": "同じ言葉なのに声が違う！",
    "summary": "文字は内容だけでなく、太さ、角、丸み、傾きによって強い、楽しい、静かなどの印象を伝える。",
    "takeaway": "文字にどんな声を持たせる？",
    "keywords": [
      "字形",
      "太さ",
      "間隔"
    ],
    "learningPoints": [
      "まず字形の骨格を見る",
      "太さをそろえる",
      "字間は見た目で調整する"
    ],
    "video": "/videos/38.mp4?v=6",
    "thumbnail": "/thumbs/38.png?v=6"
  },
  {
    "number": 39,
    "key": "39-posters-signs",
    "title": "ポスターとサイン",
    "areaId": 4,
    "area": "デザイン・情報・映像",
    "teaser": "情報を全部大きくしたら読めない！",
    "summary": "ポスターやサインでは、最初に見る情報、次に読む情報を分ける。大きさと位置で優先順位を示す。",
    "takeaway": "最初の一秒で何を伝える？",
    "keywords": [
      "優先順位",
      "視線",
      "可読性"
    ],
    "learningPoints": [
      "視線の入口を一つ決める",
      "遠くから読めるか確かめる",
      "サインは一瞬で方向を示す"
    ],
    "video": "/videos/39.mp4?v=6",
    "thumbnail": "/thumbs/39.png?v=6"
  },
  {
    "number": 40,
    "key": "40-pictograms-diagrams",
    "title": "ピクトグラム・図解",
    "areaId": 4,
    "area": "デザイン・情報・映像",
    "teaser": "三本の線だけで人に見えた！",
    "summary": "ピクトグラムは、物や行動の特徴を単純な形へまとめ、言葉が違っても伝わりやすくする。",
    "takeaway": "何を残せば伝わる？",
    "keywords": [
      "単純化",
      "象徴",
      "瞬時"
    ],
    "learningPoints": [
      "特徴を一つ選んで残す",
      "似た形と区別する",
      "図解は関係を見せる"
    ],
    "video": "/videos/40.mp4?v=6",
    "thumbnail": "/thumbs/40.png?v=6"
  },
  {
    "number": 41,
    "key": "41-illustration-comics",
    "title": "イラストレーション・漫画",
    "areaId": 4,
    "area": "デザイン・情報・映像",
    "teaser": "一枚の顔が急に叫び出した！",
    "summary": "イラストレーションは文章や情報を助け、漫画はコマの連続で時間や出来事を伝える。",
    "takeaway": "どの瞬間を切り取る？",
    "keywords": [
      "誇張",
      "連続",
      "コマ"
    ],
    "learningPoints": [
      "誇張で気持ちを見せる",
      "シルエットで動きを確認",
      "コマの大きさで時間を変える"
    ],
    "video": "/videos/41.mp4?v=6",
    "thumbnail": "/thumbs/41.png?v=6"
  },
  {
    "number": 42,
    "key": "42-logo-packaging-advertising",
    "title": "ロゴ・包装・広告",
    "areaId": 4,
    "area": "デザイン・情報・映像",
    "teaser": "箱を変えたら中身まで別物に！",
    "summary": "ロゴ、包装、広告は、名前や商品の特徴、地域のイメージを形と色で社会へ伝える。",
    "takeaway": "見た人に何を約束する？",
    "keywords": [
      "イメージ",
      "特徴",
      "社会"
    ],
    "learningPoints": [
      "ロゴは覚えられる印をつくる",
      "包装は守って知らせる",
      "広告は注目の後を考える"
    ],
    "video": "/videos/42.mp4?v=6",
    "thumbnail": "/thumbs/42.png?v=6"
  },
  {
    "number": 43,
    "key": "43-product-design",
    "title": "プロダクトデザイン",
    "areaId": 4,
    "area": "デザイン・情報・映像",
    "teaser": "かっこいい椅子に座れない！？",
    "summary": "プロダクトデザインは、道具や製品の形、材料、仕組みを、使う人と目的に合わせて考える。",
    "takeaway": "使う瞬間を観察しよう",
    "keywords": [
      "機能",
      "使用者",
      "安全"
    ],
    "learningPoints": [
      "行動を細かく見る",
      "さまざまな人を想像する",
      "形と材料を機能で選ぶ"
    ],
    "video": "/videos/43.mp4?v=6",
    "thumbnail": "/thumbs/43.png?v=6"
  },
  {
    "number": 44,
    "key": "44-environment-space-design",
    "title": "環境・空間のデザイン",
    "areaId": 4,
    "area": "デザイン・情報・映像",
    "teaser": "近道を作ったら大渋滞！",
    "summary": "教室、公園、駅、街路などの配置、光、色、材料は、人の動きや安心感に影響する。",
    "takeaway": "誰が、どう動く場所？",
    "keywords": [
      "場所",
      "動線",
      "公共性"
    ],
    "learningPoints": [
      "動線を線で見える化する",
      "異なる過ごし方を共存させる",
      "自然と環境を生かす"
    ],
    "video": "/videos/44.mp4?v=6",
    "thumbnail": "/thumbs/44.png?v=6"
  },
  {
    "number": 45,
    "key": "45-photography-basics",
    "title": "写真の基礎",
    "areaId": 4,
    "area": "デザイン・情報・映像",
    "teaser": "一歩近づいただけで主役交代！",
    "summary": "写真は目の前の世界から、位置、距離、時間を選んで一つの画面へ切り取る表現だ。",
    "takeaway": "何を、どの瞬間に残す？",
    "keywords": [
      "光",
      "構図",
      "権利"
    ],
    "learningPoints": [
      "距離と高さで関係が変わる",
      "光の向きを読む",
      "焦点で主役を決める"
    ],
    "video": "/videos/45.mp4?v=6",
    "thumbnail": "/thumbs/45.png?v=6"
  },
  {
    "number": 46,
    "key": "46-video-animation",
    "title": "映像・アニメーション",
    "areaId": 4,
    "area": "デザイン・情報・映像",
    "teaser": "止まった絵が歩き出した！",
    "summary": "映像やアニメーションは、画面の変化を時間の順に並べ、動き、出来事、気持ちを伝える。",
    "takeaway": "次の一秒に何を起こす？",
    "keywords": [
      "ショット",
      "時間",
      "音"
    ],
    "learningPoints": [
      "絵コンテで流れを考える",
      "ショットの大きさを使い分ける",
      "動きは変化の差で生まれる"
    ],
    "video": "/videos/46.mp4?v=6",
    "thumbnail": "/thumbs/46.png?v=6"
  },
  {
    "number": 47,
    "key": "47-digital-expression",
    "title": "デジタル表現",
    "areaId": 4,
    "area": "デザイン・情報・映像",
    "teaser": "画像が十枚重なって迷子！",
    "summary": "撮影した画像や描いた形を、レイヤーで分けて移動、変形、色調整し、何度も試すことができる。",
    "takeaway": "編集の跡も整理しよう",
    "keywords": [
      "レイヤー",
      "編集",
      "出典"
    ],
    "learningPoints": [
      "レイヤーに役割と名前をつける",
      "元データを残して編集する",
      "画質と形式を目的で選ぶ"
    ],
    "video": "/videos/47.mp4?v=6",
    "thumbnail": "/thumbs/47.png?v=6"
  },
  {
    "number": 48,
    "key": "48-appreciation-basics",
    "title": "鑑賞の基本",
    "areaId": 5,
    "area": "鑑賞・文化・社会",
    "teaser": "同じ絵なのに感想が真逆！",
    "summary": "作品をよく見て、気づいたこと、感じたこと、考えたことを結びつけるのが鑑賞の基本だ。",
    "takeaway": "どこからそう感じた？",
    "keywords": [
      "見る",
      "言葉",
      "根拠"
    ],
    "learningPoints": [
      "まず事実を見つける",
      "感じたことを大切にする",
      "事実と感じをつなぐ"
    ],
    "video": "/videos/48.mp4?v=6",
    "thumbnail": "/thumbs/48.png?v=6"
  },
  {
    "number": 49,
    "key": "49-artist-intention",
    "title": "作者の意図と工夫",
    "areaId": 5,
    "area": "鑑賞・文化・社会",
    "teaser": "この色、偶然じゃなかった！",
    "summary": "作者は、表したい主題に合わせて形、色、材料、技法を選ぶ。画面の特徴から意図を想像できる。",
    "takeaway": "選択の理由を想像しよう",
    "keywords": [
      "主題",
      "材料",
      "背景"
    ],
    "learningPoints": [
      "主題は作品の中心",
      "工夫は効果と結びつける",
      "材料も意味を持つ"
    ],
    "video": "/videos/49.mp4?v=6",
    "thumbnail": "/thumbs/49.png?v=6"
  },
  {
    "number": 50,
    "key": "50-dialogue-critique",
    "title": "対話と批評",
    "areaId": 5,
    "area": "鑑賞・文化・社会",
    "teaser": "『好き』と『苦手』が同時に出た！",
    "summary": "同じ作品でも経験や注目した場所が違えば感じ方は変わる。違いを聞くと、自分にない見方を知れる。",
    "takeaway": "違いを見方のヒントにしよう",
    "keywords": [
      "違い",
      "根拠",
      "深める"
    ],
    "learningPoints": [
      "まず相手の言葉を受け取る",
      "根拠を作品へ戻す",
      "比べて言葉を具体化する"
    ],
    "video": "/videos/50.mp4?v=6",
    "thumbnail": "/thumbs/50.png?v=6"
  },
  {
    "number": 51,
    "key": "51-japanese-art",
    "title": "日本美術",
    "areaId": 5,
    "area": "鑑賞・文化・社会",
    "teaser": "一枚の中で時間が流れている！",
    "summary": "絵画、彫刻、建築、工芸など、多様な作品が地域や時代、人々の生活と結びついて生まれてきた。",
    "takeaway": "昔の工夫を今の目で見よう",
    "keywords": [
      "表現",
      "伝統",
      "文化"
    ],
    "learningPoints": [
      "画面の読み方にも特徴がある",
      "自然や季節を形にする",
      "工芸は生活と技術をつなぐ"
    ],
    "video": "/videos/51.mp4?v=6",
    "thumbnail": "/thumbs/51.png?v=6"
  },
  {
    "number": 52,
    "key": "52-world-art-comparison",
    "title": "諸外国の美術との比較",
    "areaId": 5,
    "area": "鑑賞・文化・社会",
    "teaser": "遠い国の模様に同じ形を発見！",
    "summary": "異なる地域の作品を並べると、色、形、材料、用途の共通点と相違点を具体的に捉えられる。",
    "takeaway": "違いの理由まで見てみよう",
    "keywords": [
      "共通",
      "相違",
      "多様性"
    ],
    "learningPoints": [
      "まず同じ観点で比べる",
      "環境や生活が形に関わる",
      "優劣ではなく理由を考える"
    ],
    "video": "/videos/52.mp4?v=6",
    "thumbnail": "/thumbs/52.png?v=6"
  },
  {
    "number": 53,
    "key": "53-heritage-traditional-crafts",
    "title": "文化遺産と伝統工芸",
    "areaId": 5,
    "area": "鑑賞・文化・社会",
    "teaser": "百年前の技が今も動いている！",
    "summary": "文化遺産や伝統工芸には、作品や建物とともに、材料選び、道具、技術、使い方の知恵が残る。",
    "takeaway": "何を残し、何を変える？",
    "keywords": [
      "地域",
      "継承",
      "創造"
    ],
    "learningPoints": [
      "地域の材料と環境を見る",
      "技術は人から人へ伝わる",
      "保存には調査と修復が必要"
    ],
    "video": "/videos/53.mp4?v=6",
    "thumbnail": "/thumbs/53.png?v=6"
  },
  {
    "number": 54,
    "key": "54-art-in-life-society",
    "title": "生活・社会の中の美術",
    "areaId": 5,
    "area": "鑑賞・文化・社会",
    "teaser": "教室を見回したら美術だらけ！",
    "summary": "製品、建築、服、標識、広告、街の空間など、形と色の工夫は生活のさまざまな場面で働く。",
    "takeaway": "身近な形は何を変えている？",
    "keywords": [
      "生活",
      "社会",
      "働き"
    ],
    "learningPoints": [
      "使いやすさを支える",
      "気持ちや関係をつくる",
      "情報や価値観を伝える"
    ],
    "video": "/videos/54.mp4?v=6",
    "thumbnail": "/thumbs/54.png?v=6"
  },
  {
    "number": 55,
    "key": "55-museums-exhibitions",
    "title": "美術館・博物館と展示",
    "areaId": 5,
    "area": "鑑賞・文化・社会",
    "teaser": "置く場所で作品の意味が変わった！",
    "summary": "美術館や博物館では、作品の実際の大きさ、材料の光り方、細部、空間との関係を体で感じられる。",
    "takeaway": "展示はどんな見方を案内する？",
    "keywords": [
      "実物",
      "展示",
      "保存"
    ],
    "learningPoints": [
      "学芸員が調べてつなぐ",
      "並べ方が物語をつくる",
      "照明と距離で見え方を守る"
    ],
    "video": "/videos/55.mp4?v=6",
    "thumbnail": "/thumbs/55.png?v=6"
  },
  {
    "number": 56,
    "key": "56-copyright-portrait-rights",
    "title": "著作権・肖像権",
    "areaId": 5,
    "area": "鑑賞・文化・社会",
    "teaser": "ネットの画像、自由に使える？",
    "summary": "作品を生み出した人には著作権があり、写真に写る人には肖像に関わる権利や利益がある。",
    "takeaway": "作る人も写る人も尊重しよう",
    "keywords": [
      "作者",
      "人物",
      "許可"
    ],
    "learningPoints": [
      "模写と公開は同じではない",
      "引用には目的と示し方がある",
      "人物の撮影は同意を考える"
    ],
    "video": "/videos/56.mp4?v=6",
    "thumbnail": "/thumbs/56.png?v=6"
  },
  {
    "number": 57,
    "key": "57-create-theme",
    "title": "主題を生み出す",
    "areaId": 6,
    "area": "学び方・安全",
    "teaser": "『何を作る？』で頭が真っ白！",
    "summary": "主題は、感じたこと、考えたこと、願いなど、作品を通して表したい中心の内容だ。",
    "takeaway": "心が動いた瞬間を集めよう",
    "keywords": [
      "感じる",
      "考える",
      "目的"
    ],
    "learningPoints": [
      "心が動いた場面を思い出す",
      "身近なものを集めて比べる",
      "問いにすると深くなる"
    ],
    "video": "/videos/57.mp4?v=6",
    "thumbnail": "/thumbs/57.png?v=6"
  },
  {
    "number": 58,
    "key": "58-ideas-planning",
    "title": "発想と構想",
    "areaId": 6,
    "area": "学び方・安全",
    "teaser": "最初の案だけで決めちゃった！",
    "summary": "発想で可能性を増やし、構想で主題に合う形、材料、手順へまとめて見通しをつくる。",
    "takeaway": "案を並べると選べる",
    "keywords": [
      "広げる",
      "比べる",
      "見通す"
    ],
    "learningPoints": [
      "連想で枝を伸ばす",
      "組合せと変形を試す",
      "小さな案を複数描く"
    ],
    "video": "/videos/58.mp4?v=6",
    "thumbnail": "/thumbs/58.png?v=6"
  },
  {
    "number": 59,
    "key": "59-iteration-improvement",
    "title": "試行錯誤と改善",
    "areaId": 6,
    "area": "学び方・安全",
    "teaser": "失敗した案がヒントに変身！",
    "summary": "試行錯誤は、材料や形を試し、効果を確かめ、主題へ近づくように改善する学びの過程だ。",
    "takeaway": "一回で決めず、小さく試そう",
    "keywords": [
      "試す",
      "確かめる",
      "直す"
    ],
    "learningPoints": [
      "小さく早く試す",
      "ねらいと結果を比べる",
      "原因を一つずつ変える"
    ],
    "video": "/videos/59.mp4?v=6",
    "thumbnail": "/thumbs/59.png?v=6"
  },
  {
    "number": 60,
    "key": "60-reflection-explanation",
    "title": "振り返りと説明",
    "areaId": 6,
    "area": "学び方・安全",
    "teaser": "完成したのに説明できない！",
    "summary": "作品の意図、選んだ方法、途中の変化、結果を確かめ、次の制作へ生かすのが振り返りだ。",
    "takeaway": "作品の変化を物語にしよう",
    "keywords": [
      "意図",
      "工夫",
      "変化"
    ],
    "learningPoints": [
      "最初のねらいへ戻る",
      "工夫を具体的に示す",
      "途中の判断を記録する"
    ],
    "video": "/videos/60.mp4?v=6",
    "thumbnail": "/thumbs/60.png?v=6"
  },
  {
    "number": 61,
    "key": "61-presentation-collaboration",
    "title": "発表と共同制作",
    "areaId": 6,
    "area": "学び方・安全",
    "teaser": "全員が同じ所を作っていた！",
    "summary": "目的を共有し、役割を分け、互いの案をつなぐことで、一人ではできない表現をつくる。",
    "takeaway": "違う得意を一つの作品へ",
    "keywords": [
      "役割",
      "対話",
      "尊重"
    ],
    "learningPoints": [
      "最初に完成像を共有する",
      "役割とつなぎ目を決める",
      "意見は理由と一緒に伝える"
    ],
    "video": "/videos/61.mp4?v=6",
    "thumbnail": "/thumbs/61.png?v=6"
  },
  {
    "number": 62,
    "key": "62-studio-safety",
    "title": "用具・材料・活動場所の安全",
    "areaId": 6,
    "area": "学び方・安全",
    "teaser": "机の端から道具が落ちそう！",
    "summary": "用具の破損、材料の注意表示、机の広さ、床や通路を確認する。危険を先に減らすことが制作の準備だ。",
    "takeaway": "止まる・確かめる・片付ける",
    "keywords": [
      "点検",
      "保護",
      "片付け"
    ],
    "learningPoints": [
      "刃物は進む先を空ける",
      "機械は指示と保護具を守る",
      "塗料や薬品は表示を読む"
    ],
    "video": "/videos/62.mp4?v=6",
    "thumbnail": "/thumbs/62.png?v=6"
  }
];
