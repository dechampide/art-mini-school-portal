import {readFile, writeFile} from "node:fs/promises";
import path from "node:path";

const portalRoot = process.cwd();
const videoRoot = path.resolve(portalRoot, "..", "color-theory-video");

const early = JSON.parse(
  await readFile(
    path.join(videoRoot, "public", "art-pop-series-v2", "series-data.json"),
    "utf8",
  ),
).episodes;
const later = JSON.parse(
  await readFile(
    path.join(videoRoot, "public", "art-mini-full-v1", "series-data.json"),
    "utf8",
  ),
).episodes;

const first = {
  number: 1,
  key: "01-line-shape-plane",
  title: "線・形・面",
  hook: "一本の線から、世界が生まれる！",
  outro: "線の動きから形をつくってみよう",
  keywords: ["線", "形", "面"],
  scenes: [
    {
      headline: "線が動き出した！",
      caption:
        "まっすぐ、ぐるぐる、ギザギザ。線の動きが変わると、同じ紙の上でも気分やスピードが変わって見える。",
    },
    {headline: "囲むと形になる"},
    {headline: "形が集まると面になる"},
    {headline: "線・形・面を組み合わせる"},
  ],
};

const areas = [
  {
    id: 1,
    name: "造形の基礎・色・構図",
    shortName: "色と構図",
    icon: "◉",
    color: "#ff6b82",
    pale: "#fff0f3",
    description: "線や色の動きを見つけて、画面の見え方を操ろう。",
  },
  {
    id: 2,
    name: "観察・スケッチ・絵画",
    shortName: "描く・見る",
    icon: "✎",
    color: "#13b8a6",
    pale: "#e9fffb",
    description: "よく見るコツと、鉛筆や絵の具の技を試してみよう。",
  },
  {
    id: 3,
    name: "版画・彫刻・工芸",
    shortName: "つくる",
    icon: "◆",
    color: "#ff9f32",
    pale: "#fff6e8",
    description: "刷る、彫る、組み立てる。素材から形が生まれる瞬間へ。",
  },
  {
    id: 4,
    name: "デザイン・情報・映像",
    shortName: "伝える",
    icon: "▣",
    color: "#745ce8",
    pale: "#f1eeff",
    description: "文字・写真・映像を使って、伝わる仕組みを発見しよう。",
  },
  {
    id: 5,
    name: "鑑賞・文化・社会",
    shortName: "味わう",
    icon: "◎",
    color: "#1978d4",
    pale: "#eaf5ff",
    description: "作品をじっくり見て、自分だけの気づきを言葉にしよう。",
  },
  {
    id: 6,
    name: "学び方・安全",
    shortName: "進める",
    icon: "★",
    color: "#25a966",
    pale: "#eafff2",
    description: "アイデアを育て、安全に楽しく制作を進めよう。",
  },
];

const areaIdFor = (number) => {
  if (number <= 14) return 1;
  if (number <= 25) return 2;
  if (number <= 35) return 3;
  if (number <= 47) return 4;
  if (number <= 56) return 5;
  return 6;
};

const episodes = [first, ...early, ...later]
  .sort((a, b) => a.number - b.number)
  .map((episode) => {
    const areaId = areaIdFor(episode.number);
    const area = areas.find((item) => item.id === areaId);
    const number = String(episode.number).padStart(2, "0");
    return {
      number: episode.number,
      key: episode.key,
      title: episode.title,
      areaId,
      area: area.name,
      teaser: episode.hook,
      summary: episode.scenes[0].caption,
      takeaway: episode.outro,
      keywords: episode.keywords,
      learningPoints: episode.scenes
        .slice(1, 4)
        .map((scene) => scene.headline),
      video: `/videos/${number}.mp4?v=6`,
      thumbnail: `/thumbs/${number}.png?v=6`,
    };
  });

if (
  episodes.length !== 62 ||
  episodes.some((episode, index) => episode.number !== index + 1)
) {
  throw new Error("Expected a continuous 62-episode catalog.");
}

const source = `export type Area = {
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

export const areas: Area[] = ${JSON.stringify(areas, null, 2)};

export const episodes: Episode[] = ${JSON.stringify(episodes, null, 2)};
`;

await writeFile(
  path.join(portalRoot, "app", "episodes.generated.ts"),
  source,
  "utf8",
);

console.log(`Generated ${episodes.length} episode records.`);
