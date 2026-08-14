import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const {default: worker} = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: {accept: "text/html"},
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", {status: 404}),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("ART MINI portal renders its finished product surface", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>ART MINI｜センくんと学ぶ中学校美術<\/title>/);
  assert.match(html, /aria-label="ビジュ＋プラス トップへ"/);
  assert.match(html, /class="brand-wordmark"/);
  assert.match(html, /ビジュ/);
  assert.match(html, /プラス/);
  assert.match(html, /アートって、/);
  assert.match(html, /気になる動画をさがそう/);
  assert.match(html, /372/);
  assert.match(html, /OSS PREVIEW/);
  assert.match(html, /この公開リポジトリに動画素材は含まれません/);
  assert.doesNotMatch(html, /Your site is taking shape|codex-preview/);
});

test("all 62 lesson records remain indexed without bundled media", async () => {
  const episodeSource = await readFile(
    new URL("../app/episodes.generated.ts", import.meta.url),
    "utf8",
  );
  assert.match(episodeSource, /export const episodes: Episode\[\] = \[/);
  assert.match(episodeSource, /"video":\s*"\/videos\/62\.mp4\?v=6"/);
  assert.match(
    episodeSource,
    /"thumbnail":\s*"\/thumbs\/62\.png\?v=6"/,
  );
  assert.equal((episodeSource.match(/"number":/g) ?? []).length, 62);
});

test("custom player supports seeking without exposing download controls", async () => {
  const source = await readFile(
    new URL("../app/portal.tsx", import.meta.url),
    "utf8",
  );
  assert.match(source, /type="range"/);
  assert.match(source, /\sautoPlay\s/);
  assert.match(source, /if \(video\.ended\)/);
  assert.match(source, /video\.currentTime = 0/);
  assert.match(source, /video\.currentTime = bounded/);
  assert.match(source, /onInput=\{\(event\) =>/);
  assert.match(source, /aria-label="10秒戻る"/);
  assert.match(source, /aria-label="10秒進む"/);
  assert.match(source, /URL\.createObjectURL\(blob\)/);
  assert.match(source, /NEXT_PUBLIC_ART_MINI_MEDIA_BASE_URL/);
  assert.match(source, /動画素材はOSS版に含まれません/);
  assert.match(source, /controlsList="nodownload noremoteplayback"/);
  assert.match(source, /disablePictureInPicture/);
  assert.match(source, /onContextMenu=\{\(event\) => event\.preventDefault\(\)\}/);
  assert.match(source, /aria-label="再生速度"/);
  assert.match(source, /videoRef\.current\.playbackRate = bounded/);
  assert.match(source, /event\.currentTarget\.playbackRate = playbackRate/);
  assert.match(source, /<option value=\{0\.5\}>0\.5×<\/option>/);
  assert.match(source, /<option value=\{2\}>2×<\/option>/);
  assert.doesNotMatch(source, /\scontrols\s/);
});
