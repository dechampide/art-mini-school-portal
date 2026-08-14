import {execFile} from "node:child_process";
import {mkdir, readFile, writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {promisify} from "node:util";

const execFileAsync = promisify(execFile);
const portalRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const valueArg = (name) => {
  const prefix = `--${name}=`;
  return process.argv.find((arg) => arg.startsWith(prefix))?.slice(prefix.length);
};
const manifestArg = valueArg("manifest") ?? process.env.ART_MINI_MANIFEST;
const sourceRootArg =
  valueArg("source-root") ?? process.env.ART_MINI_VIDEO_SOURCE;
if (!manifestArg || !sourceRootArg) {
  throw new Error(
    "Provide --manifest=<path> and --source-root=<path> (or ART_MINI_MANIFEST and ART_MINI_VIDEO_SOURCE).",
  );
}
const manifestPath = path.resolve(manifestArg);
const latestVideoRoot = path.resolve(sourceRootArg);
const portalVideoDir = path.join(portalRoot, "public", "videos");
const portalThumbDir = path.join(portalRoot, "public", "thumbs");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const concurrencyArg = process.argv.find((arg) => arg.startsWith("--concurrency="));
const concurrency = Math.max(
  1,
  Number(concurrencyArg?.split("=")[1] ?? 4),
);

await mkdir(portalVideoDir, {recursive: true});
await mkdir(portalThumbDir, {recursive: true});

const tasks = manifest.episodes.map((episode) => {
  const number = String(episode.number).padStart(2, "0");
  return {
    episode,
    number,
    sourceVideo: path.join(
      latestVideoRoot,
      `${episode.key}-rich-image-v2.mp4`,
    ),
    targetVideo: path.join(portalVideoDir, `${number}.mp4`),
    targetThumb: path.join(portalThumbDir, `${number}.png`),
  };
});

let cursor = 0;
const records = [];

const transcode = async (task) => {
  await execFileAsync(
    "ffmpeg",
    [
      "-v",
      "error",
      "-y",
      "-i",
      task.sourceVideo,
      "-map",
      "0:v:0",
      "-map",
      "0:a:0",
      "-vf",
      "scale=960:540:flags=lanczos,fps=24",
      "-c:v",
      "libx264",
      "-preset",
      "slow",
      "-b:v",
      "260k",
      "-maxrate",
      "360k",
      "-bufsize",
      "720k",
      "-pix_fmt",
      "yuv420p",
      "-profile:v",
      "high",
      "-level",
      "3.1",
      "-g",
      "48",
      "-movflags",
      "+faststart",
      "-c:a",
      "aac",
      "-b:a",
      "48k",
      "-ar",
      "48000",
      "-ac",
      "2",
      task.targetVideo,
    ],
    {maxBuffer: 1024 * 1024 * 8},
  );
  await execFileAsync(
    "ffmpeg",
    [
      "-v",
      "error",
      "-y",
      "-ss",
      "32",
      "-i",
      task.sourceVideo,
      "-frames:v",
      "1",
      "-vf",
      "scale=480:270:flags=lanczos",
      "-compression_level",
      "9",
      "-pred",
      "mixed",
      task.targetThumb,
    ],
    {maxBuffer: 1024 * 1024 * 2},
  );

  const {stdout} = await execFileAsync(
    "ffprobe",
    [
      "-v",
      "error",
      "-show_entries",
      "format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels",
      "-of",
      "json",
      task.targetVideo,
    ],
    {maxBuffer: 1024 * 1024 * 2},
  );
  const probe = JSON.parse(stdout);
  const duration = Number(probe.format?.duration);
  const video = probe.streams?.find((stream) => stream.codec_type === "video");
  const audio = probe.streams?.find((stream) => stream.codec_type === "audio");
  if (
    duration < 63.9 ||
    duration > 64.1 ||
    video?.codec_name !== "h264" ||
    video?.width !== 960 ||
    video?.height !== 540 ||
    video?.r_frame_rate !== "24/1" ||
    audio?.codec_name !== "aac" ||
    String(audio?.sample_rate) !== "48000" ||
    audio?.channels !== 2
  ) {
    throw new Error(`Portal encode validation failed: ${task.number}`);
  }

  return {
    number: task.episode.number,
    title: task.episode.title,
    video: `/videos/${task.number}.mp4`,
    thumbnail: `/thumbs/${task.number}.png`,
    duration,
    bytes: Number(probe.format.size),
    specification: "H.264 960x540 24fps / AAC 48kHz stereo",
  };
};

const worker = async () => {
  while (true) {
    const index = cursor++;
    if (index >= tasks.length) return;
    const task = tasks[index];
    const record = await transcode(task);
    records[index] = record;
    console.log(`[${index + 1}/62] ${task.number} ${task.episode.title}`);
  }
};

await Promise.all(
  Array.from({length: Math.min(concurrency, tasks.length)}, () => worker()),
);

const totalBytes = records.reduce((sum, record) => sum + record.bytes, 0);
await writeFile(
  path.join(portalRoot, "public", "premium-build.json"),
  `${JSON.stringify(
    {
      edition: "ART MINI Rich Image v2 portal v6",
      episodeCount: records.length,
      sourceManifest: path
        .relative(portalRoot, manifestPath)
        .replaceAll("\\", "/"),
      sourceVideoRoot: "<external-media>",
      totalBytes,
      generatedAt: new Date().toISOString(),
      episodes: records,
    },
    null,
    2,
  )}\n`,
  "utf8",
);

console.log(
  `Synced ${records.length} premium videos (${(totalBytes / 1024 / 1024).toFixed(
    1,
  )} MiB) to ${portalRoot}`,
);
