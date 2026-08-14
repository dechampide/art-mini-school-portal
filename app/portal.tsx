"use client";

/* eslint-disable @next/next/no-img-element -- external media URLs and bundled art intentionally bypass the Next image proxy. */

import {useEffect, useMemo, useRef, useState} from "react";
import {areas, episodes, type Episode} from "./episodes.generated";

const featured = episodes[8];
const hostedDemoUrl = "https://art-mini-school-portal.dechamp.chatgpt.site/";
const configuredMediaBase =
  process.env.NEXT_PUBLIC_ART_MINI_MEDIA_BASE_URL?.trim() ?? "";
const mediaEnabled = configuredMediaBase.length > 0;

const resolveMediaUrl = (path: string) => {
  if (!mediaEnabled) return null;
  const cleanPath = path.split("?")[0];
  if (configuredMediaBase === "/") return cleanPath;
  return `${configuredMediaBase.replace(/\/$/, "")}${cleanPath}`;
};

const episodeImage = (episode: Episode) =>
  resolveMediaUrl(episode.thumbnail) ?? `/areas/area-${episode.areaId}.png`;

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
};

export function ArtPortal() {
  const [query, setQuery] = useState("");
  const [areaId, setAreaId] = useState<number | null>(null);
  const [selected, setSelected] = useState<Episode | null>(null);
  const [mediaSrc, setMediaSrc] = useState<string | null>(null);
  const [mediaLoading, setMediaLoading] = useState(false);
  const [mediaError, setMediaError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const selectedVideo = selected ? resolveMediaUrl(selected.video) : null;

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return episodes.filter((episode) => {
      const matchesArea = areaId === null || episode.areaId === areaId;
      const haystack = [
        episode.title,
        episode.area,
        episode.teaser,
        episode.summary,
        ...episode.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return matchesArea && (!normalized || haystack.includes(normalized));
    });
  }, [areaId, query]);

  useEffect(() => {
    if (!selected) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  useEffect(() => {
    const controller = new AbortController();
    let objectUrl = "";
    queueMicrotask(() => {
      if (controller.signal.aborted) return;
      setMediaSrc(null);
      setMediaError("");
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
      if (!selectedVideo) {
        setMediaLoading(false);
        return;
      }

      setMediaLoading(true);
      void fetch(selectedVideo, {
        cache: "force-cache",
        credentials: "same-origin",
        signal: controller.signal,
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error(
              `動画を読み込めませんでした（${response.status}）`,
            );
          }
          return response.blob();
        })
        .then((blob) => {
          if (controller.signal.aborted) return;
          objectUrl = URL.createObjectURL(blob);
          setMediaSrc(objectUrl);
          setMediaLoading(false);
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted) return;
          setMediaLoading(false);
          setMediaError(
            error instanceof Error
              ? error.message
              : "動画を読み込めませんでした。",
          );
        });
    });

    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [selectedVideo]);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video || !mediaSrc) return;
    if (video.paused || video.ended) {
      try {
        if (video.ended) {
          video.currentTime = 0;
          setCurrentTime(0);
        }
        await video.play();
      } catch {
        setMediaError("再生ボタンをもう一度押してください。");
      }
    } else {
      video.pause();
    }
  };

  const seekTo = (nextTime: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(nextTime)) return;
    const bounded = Math.min(Math.max(nextTime, 0), duration || nextTime);
    video.currentTime = bounded;
    setCurrentTime(bounded);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const changePlaybackRate = (nextRate: number) => {
    const bounded = Math.min(Math.max(nextRate, 0.5), 2);
    setPlaybackRate(bounded);
    if (videoRef.current) {
      videoRef.current.playbackRate = bounded;
    }
  };

  const openFullscreen = async () => {
    const video = videoRef.current;
    if (!video?.requestFullscreen) return;
    await video.requestFullscreen();
  };

  const chooseArea = (id: number | null) => {
    setAreaId(id);
    requestAnimationFrame(() =>
      document.getElementById("episodes")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      }),
    );
  };

  const moveEpisode = (offset: number) => {
    if (!selected) return;
    const nextIndex =
      (selected.number - 1 + offset + episodes.length) % episodes.length;
    setSelected(episodes[nextIndex]);
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="ビジュ＋プラス トップへ">
          <span className="brand-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <strong className="brand-wordmark">
            <span>ビジュ</span>
            <span className="brand-plus" aria-hidden="true">
              ＋
            </span>
            <span>プラス</span>
          </strong>
          <small>中学校美術</small>
        </a>
        <nav aria-label="メインメニュー">
          <a href="#areas">6つの入口</a>
          <a href="#episodes">動画をさがす</a>
        </nav>
        <a className="header-cta" href="#episodes">
          1分アートへ
          <span aria-hidden="true">→</span>
        </a>
      </header>

      {!mediaEnabled && (
        <aside className="oss-media-notice" aria-label="公開版のお知らせ">
          <strong>OSS PREVIEW</strong>
          <span>
            この公開リポジトリに動画素材は含まれません。教材設計・検索・UIを
            メディアなしで確認できます。
          </span>
          <a href={hostedDemoUrl} target="_blank" rel="noreferrer">
            公開中のART MINIを見る（ChatGPTログインが必要） ↗
          </a>
        </aside>
      )}

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span>1分</span>で、美術の見え方が増える
          </div>
          <h1>
            アートって、
            <br />
            <em>おもしろい。</em>
          </h1>
          <p>
            小さな案内人「センくん」と、1シーンずつ専用に描いたイラストで、
            色・デッサン・デザイン・彫刻をめぐろう。60秒の発見がはじまるよ。
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => setSelected(featured)}>
              <span aria-hidden="true">▶</span>
              今日の1本を見る
            </button>
            <a className="text-link" href="#areas">
              6つの入口からえらぶ
              <span aria-hidden="true">↘</span>
            </a>
          </div>
          <div className="hero-stats" aria-label="サイトの特徴">
            <div>
              <strong>62</strong>
              <span>テーマ</span>
            </div>
            <div>
              <strong>60</strong>
              <span>秒動画</span>
            </div>
            <div>
              <strong>372</strong>
              <span>イラスト</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="paint-splash splash-one" aria-hidden="true" />
          <div className="paint-splash splash-two" aria-hidden="true" />
          <button
            className="featured-card"
            onClick={() => setSelected(featured)}
            aria-label={`おすすめ動画「${featured.title}」を見る`}
          >
            <img src={episodeImage(featured)} alt="" />
            <span className="featured-label">
              {mediaEnabled ? "PREMIUM PICK" : "OSS PREVIEW"}
            </span>
            <span className="featured-play" aria-hidden="true">
              ▶
            </span>
            <span className="featured-title">
              <small>No.{String(featured.number).padStart(2, "0")}</small>
              {featured.title}
            </span>
          </button>
          <img
            className="hero-mascot"
            src="/mascot/senkun-celebrate.png"
            alt="元気にジャンプする案内役のセンくん"
          />
          <div className="mascot-talk">いっしょに見よう！</div>
          <div className="scribble" aria-hidden="true">
            ぐるっ
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="ART MINIの楽しみ方">
        <div>
          <span>WATCH</span> 見る
          <b>＋</b>
          <span>NOTICE</span> 気づく
          <b>＋</b>
          <span>CREATE</span> つくる
          <b>＝</b>
          <span>ART MINI!</span>
        </div>
      </section>

      <section className="section areas-section" id="areas">
        <div className="section-heading">
          <div>
            <span className="section-kicker">CHOOSE YOUR DOOR</span>
            <h2>
              どの世界を
              <br />
              のぞいてみる？
            </h2>
          </div>
          <p>
            むずかしく考えなくてOK。
            <br />
            「なんか気になる！」から選んでみよう。
          </p>
        </div>

        <div className="area-grid">
          {areas.map((area) => {
            const count = episodes.filter(
              (episode) => episode.areaId === area.id,
            ).length;
            return (
              <button
                className="area-card"
                key={area.id}
                onClick={() => chooseArea(area.id)}
                style={
                  {
                    "--area-color": area.color,
                    "--area-pale": area.pale,
                  } as React.CSSProperties
                }
              >
                <img src={`/areas/area-${area.id}.png`} alt="" />
                <span className="area-overlay" />
                <span className="area-number">0{area.id}</span>
                <span className="area-icon" aria-hidden="true">
                  {area.icon}
                </span>
                <span className="area-content">
                  <small>{count} VIDEOS</small>
                  <strong>{area.name}</strong>
                  <span>{area.description}</span>
                </span>
                <span className="area-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="section catalog-section" id="episodes">
        <div className="catalog-top">
          <div>
            <span className="section-kicker">ALL 62 MINI LESSONS</span>
            <h2>気になる動画をさがそう</h2>
          </div>
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <span className="sr-only">動画を検索</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="例：色、デッサン、彫刻刀…"
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="検索を消す">
                ×
              </button>
            )}
          </label>
        </div>

        <div className="filters" aria-label="領域でしぼりこむ">
          <button
            className={areaId === null ? "active" : ""}
            onClick={() => setAreaId(null)}
          >
            ぜんぶ <span>62</span>
          </button>
          {areas.map((area) => (
            <button
              key={area.id}
              className={areaId === area.id ? "active" : ""}
              onClick={() => setAreaId(area.id)}
              style={{"--filter-color": area.color} as React.CSSProperties}
            >
              {area.shortName}
            </button>
          ))}
        </div>

        <div className="results-line">
          <strong>{filtered.length}</strong>本のミニ動画
          {areaId !== null && (
            <button onClick={() => setAreaId(null)}>しぼりこみを解除 ×</button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="episode-grid">
            {filtered.map((episode) => {
              const area = areas[episode.areaId - 1];
              return (
                <article className="episode-card" key={episode.number}>
                  <button
                    className="episode-open"
                    onClick={() => setSelected(episode)}
                    aria-label={`${episode.title}の動画と解説を開く`}
                  >
                    <span className="episode-image">
                      <img
                        src={episodeImage(episode)}
                        alt={
                          mediaEnabled
                            ? `${episode.title}の動画の一場面`
                            : `${episode.area}を表すプレースホルダー画像`
                        }
                        loading="lazy"
                      />
                      <span className="premium-badge">
                        {mediaEnabled ? "NEW PREMIUM" : "MEDIA OMITTED"}
                      </span>
                      <span className="duration">
                        {mediaEnabled ? "1:00" : "OSS"}
                      </span>
                      <span className="card-play" aria-hidden="true">
                        ▶
                      </span>
                    </span>
                    <span className="episode-body">
                      <span className="episode-meta">
                        <span
                          className="episode-number"
                          style={{background: area.color}}
                        >
                          {String(episode.number).padStart(2, "0")}
                        </span>
                        <span className="episode-area">{area.shortName}</span>
                      </span>
                      <strong>{episode.title}</strong>
                      <span className="episode-teaser">{episode.teaser}</span>
                      <span className="episode-summary">{episode.summary}</span>
                      <span className="keyword-row">
                        {episode.keywords.slice(0, 3).map((keyword) => (
                          <i key={keyword}>#{keyword}</i>
                        ))}
                      </span>
                      <span className="watch-line">
                        動画と解説を見る
                        <b aria-hidden="true">→</b>
                      </span>
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <img src="/mascot/senkun-wave.png" alt="" />
            <div>
              <h3>まだ見つからないみたい！</h3>
              <p>言葉を短くするか、別の入口を選んでみよう。</p>
              <button
                onClick={() => {
                  setQuery("");
                  setAreaId(null);
                }}
              >
                62本をぜんぶ見る
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="ending-banner">
        <img src="/mascot/senkun-wave.png" alt="手を振るセンくん" />
        <div>
          <span>ONE MORE MINI?</span>
          <h2>1分の発見を、もうひとつ。</h2>
          <p>見るたびに、作品の中で見つけられるものが増えていくよ。</p>
        </div>
        <button onClick={() => chooseArea(null)}>動画をもっと見る →</button>
      </section>

      <footer>
        <div className="footer-brand">
          <strong>ART MINI</strong>
          <span>センくんと学ぶ中学校美術</span>
        </div>
        <p>クイズなし。気軽に見て、感じて、つくってみよう。</p>
        <a href="#top">ページの上へ ↑</a>
      </footer>

      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <section
            className="video-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              ref={closeButtonRef}
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="動画を閉じる"
            >
              ×
            </button>
            <div className="modal-video">
              <div className="modal-media-stage">
                <video
                  ref={videoRef}
                  key={selectedVideo ?? `placeholder-${selected.number}`}
                  src={mediaSrc ?? undefined}
                  poster={episodeImage(selected)}
                  playsInline
                  autoPlay
                  preload="auto"
                  controlsList="nodownload noremoteplayback"
                  disablePictureInPicture
                  onContextMenu={(event) => event.preventDefault()}
                  onLoadedMetadata={(event) => {
                    const nextDuration = event.currentTarget.duration;
                    event.currentTarget.playbackRate = playbackRate;
                    setDuration(
                      Number.isFinite(nextDuration) ? nextDuration : 0,
                    );
                  }}
                  onTimeUpdate={(event) =>
                    setCurrentTime(event.currentTarget.currentTime)
                  }
                  onPlay={() => {
                    setIsPlaying(true);
                    setMediaError("");
                  }}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                />
                {mediaLoading && (
                  <div className="media-status" role="status">
                    <span aria-hidden="true" />
                    動画を準備中…
                  </div>
                )}
                {mediaError && !mediaLoading && (
                  <div className="media-status media-error" role="alert">
                    {mediaError}
                  </div>
                )}
                {!mediaEnabled && (
                  <div className="media-status media-omitted" role="note">
                    <strong>動画素材はOSS版に含まれません</strong>
                    <p>
                      教材本文、62テーマの検索・分類、画面設計とプレイヤー実装を
                      安全に公開しています。
                    </p>
                    <a href={hostedDemoUrl} target="_blank" rel="noreferrer">
                      公開中のART MINIを見る ↗
                    </a>
                  </div>
                )}
              </div>
              <div
                className="video-controls"
                aria-label="動画プレイヤー操作"
              >
                <button
                  className="video-control-button play-control"
                  onClick={togglePlayback}
                  disabled={!mediaSrc}
                  aria-label={isPlaying ? "一時停止" : "再生"}
                >
                  <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
                </button>
                <button
                  className="video-control-button skip-control"
                  onClick={() => seekTo(currentTime - 10)}
                  disabled={!mediaSrc}
                  aria-label="10秒戻る"
                >
                  <span aria-hidden="true">−10</span>
                </button>
                <label className="seek-control">
                  <span className="sr-only">再生位置</span>
                  <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    step="0.1"
                    value={Math.min(currentTime, duration || 0)}
                    onInput={(event) =>
                      seekTo(Number(event.currentTarget.value))
                    }
                    onChange={(event) => seekTo(Number(event.target.value))}
                    disabled={!mediaSrc || duration <= 0}
                    aria-valuetext={`${formatTime(currentTime)} / ${formatTime(duration)}`}
                  />
                </label>
                <button
                  className="video-control-button skip-control"
                  onClick={() => seekTo(currentTime + 10)}
                  disabled={!mediaSrc}
                  aria-label="10秒進む"
                >
                  <span aria-hidden="true">+10</span>
                </button>
                <output className="time-control" aria-live="off">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </output>
                <label className="speed-control">
                  <span className="sr-only">再生速度</span>
                  <select
                    aria-label="再生速度"
                    value={playbackRate}
                    onChange={(event) =>
                      changePlaybackRate(Number(event.target.value))
                    }
                    disabled={!mediaSrc}
                  >
                    <option value={0.5}>0.5×</option>
                    <option value={0.75}>0.75×</option>
                    <option value={1}>1×</option>
                    <option value={1.25}>1.25×</option>
                    <option value={1.5}>1.5×</option>
                    <option value={1.75}>1.75×</option>
                    <option value={2}>2×</option>
                  </select>
                </label>
                <button
                  className="video-control-button"
                  onClick={toggleMute}
                  disabled={!mediaSrc}
                  aria-label={isMuted ? "音声をオン" : "ミュート"}
                >
                  <span aria-hidden="true">{isMuted ? "🔇" : "🔊"}</span>
                </button>
                <button
                  className="video-control-button"
                  onClick={openFullscreen}
                  disabled={!mediaSrc}
                  aria-label="全画面表示"
                >
                  <span aria-hidden="true">⛶</span>
                </button>
              </div>
            </div>
            <div className="modal-content">
              <div className="modal-meta">
                <span
                  style={{background: areas[selected.areaId - 1].color}}
                >
                  No.{String(selected.number).padStart(2, "0")}
                </span>
                <span>{selected.area}</span>
                <b>PREMIUM · 1 MIN</b>
              </div>
              <h2 id="modal-title">{selected.title}</h2>
              <p className="modal-teaser">{selected.teaser}</p>
              <p className="modal-summary">{selected.summary}</p>
              <div className="learn-box">
                <span>この動画でわかること</span>
                <ul>
                  {selected.learningPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="senkun-note">
                <img src="/mascot/senkun-wave.png" alt="" />
                <div>
                  <span>センくんのひとこと</span>
                  <strong>{selected.takeaway}</strong>
                </div>
              </div>
              <div className="modal-keywords">
                {selected.keywords.map((keyword) => (
                  <span key={keyword}>#{keyword}</span>
                ))}
              </div>
              <div className="modal-nav">
                <button onClick={() => moveEpisode(-1)}>
                  <span aria-hidden="true">←</span>
                  前の動画
                </button>
                <button onClick={() => moveEpisode(1)}>
                  次の動画
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
