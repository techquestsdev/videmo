"use client";

import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Subtitles,
  PictureInPicture2,
  Settings,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider"; // still used for volume control

type Props = {
  videoSource: string;
  captionsUrl?: string | null;
  title?: string;
};

export default function CustomVideoPlayer({
  videoSource,
  captionsUrl,
  title,
}: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // playback & ui state
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0); // in seconds
  const [duration, setDuration] = useState(0); // in seconds
  const [showControls, setShowControls] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(false);
  const [isPiP, setIsPiP] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSeeking, setIsSeeking] = useState(false); // whether user is dragging range
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // ---------- Helpers ----------
  const formatTime = (t: number) => {
    if (!isFinite(t) || t < 0) return "--:--";
    if (t === 0) return "0:00";
    const mins = Math.floor(t / 60);
    const secs = Math.floor(t % 60)
      .toString()
      .padStart(2, "0");
    return `${mins}:${secs}`;
  };

  // Add debugging logs to key functions and lifecycle hooks
  const debugLog = (message: string, ...optionalParams: any[]) => {
    console.debug(`[CustomVideoPlayer]: ${message}`, ...optionalParams);
  };

  // ---------- Event handlers ----------
  const togglePlay = async () => {
    const v = videoRef.current;
    if (!v) {
      debugLog("togglePlay called, but videoRef is null");
      return;
    }
    if (v.paused) {
      try {
        await v.play();
        debugLog("Video started playing");
      } catch (e) {
        console.error("Play failed", e);
      }
    } else {
      v.pause();
      debugLog("Video paused");
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const newMuted = !isMuted;
    v.muted = newMuted;
    setIsMuted(newMuted);
    if (!newMuted && v.volume === 0) {
      v.volume = 0.5;
      setVolume(0.5);
    }
  };

  const handleVolumeChange = (value: number[]) => {
    const v = videoRef.current;
    const newVol = value[0];
    if (!v) return;
    v.volume = newVol;
    v.muted = newVol === 0;
    setVolume(newVol);
    setIsMuted(newVol === 0);
  };

  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current || isSeeking) return;
    const percent = Number(e.target.value);
    const newTime = (percent / 100) * duration || 0;
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
    debugLog("Range changed", { percent, newTime });
  };

  const handleRangePointerDown = () => {
    setIsSeeking(true);
  };

  const handleRangePointerUp = (e: React.PointerEvent<HTMLInputElement>) => {
    if (!videoRef.current) {
      setIsSeeking(false);
      return;
    }
    const percent = Number(e.currentTarget.value);
    const newTime = (percent / 100) * duration || 0;
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
    setIsSeeking(false);
    debugLog("Seek completed", { percent, newTime });
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((e) => console.warn(e));
    } else {
      document.exitFullscreen().catch((e) => console.warn(e));
    }
  };

  const togglePiP = async () => {
    const v = videoRef.current;
    if (!v) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
        setIsPiP(false);
      } else {
        await v.requestPictureInPicture();
        setIsPiP(true);
      }
    } catch (err) {
      console.error("PiP error:", err);
    } finally {
      setShowMenu(false);
    }
  };

  const toggleCaptions = () => {
    const v = videoRef.current;
    if (!v) return;
    const tracks = v.textTracks;
    if (!tracks || tracks.length === 0) {
      setShowMenu(false);
      return;
    }
    const track = tracks[0];
    const enabled = !captionsEnabled;
    track.mode = enabled ? "showing" : "hidden";
    setCaptionsEnabled(enabled);
    setShowMenu(false);
  };

  // ---------- Video event wiring ----------
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onPlay = () => {
      setIsPlaying(true);
      debugLog("Video play event");
    };
    const onPause = () => {
      setIsPlaying(false);
      debugLog("Video pause event");
    };
    const onTimeUpdate = () => {
      if (!isSeeking) {
        setCurrentTime(v.currentTime);
      }
    };
    const onLoadedMetadata = () => {
      debugLog("Video loaded metadata", { duration: v.duration });
      if (isFinite(v.duration) && v.duration > 0) {
        setDuration(v.duration);
      }
    };
    const onDurationChange = () => {
      debugLog("Video duration change", { duration: v.duration });
      if (isFinite(v.duration) && v.duration > 0) {
        setDuration(v.duration);
      }
    };
    const onCanPlay = () => {
      debugLog("Video can play");
      if (isFinite(v.duration) && v.duration > 0) {
        setDuration(v.duration);
      }
    };
    const onSeeked = () => {
      debugLog("Video seeked", { currentTime: v.currentTime });
      setCurrentTime(v.currentTime);
    };
    const onError = (e: Event) => {
      console.error("Video error", e);
      debugLog("Video error occurred");
      setHasError(true);
      setIsLoading(false);
    };
    const onLoadStart = () => {
      debugLog("Video load start");
      setIsLoading(true);
      setHasError(false);
    };
    const onCanPlayThrough = () => {
      debugLog("Video can play through");
      setIsLoading(false);
    };

    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("timeupdate", onTimeUpdate);
    v.addEventListener("loadedmetadata", onLoadedMetadata);
    v.addEventListener("durationchange", onDurationChange);
    v.addEventListener("canplay", onCanPlay);
    v.addEventListener("seeked", onSeeked);
    v.addEventListener("error", onError);
    v.addEventListener("loadstart", onLoadStart);
    v.addEventListener("canplaythrough", onCanPlayThrough);

    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("timeupdate", onTimeUpdate);
      v.removeEventListener("loadedmetadata", onLoadedMetadata);
      v.removeEventListener("durationchange", onDurationChange);
      v.removeEventListener("canplay", onCanPlay);
      v.removeEventListener("seeked", onSeeked);
      v.removeEventListener("error", onError);
      v.removeEventListener("loadstart", onLoadStart);
      v.removeEventListener("canplaythrough", onCanPlayThrough);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSeeking]);

  // fullscreen state sync
  useEffect(() => {
    const onFullChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFullChange);
    return () => document.removeEventListener("fullscreenchange", onFullChange);
  }, []);

  // PiP events
  useEffect(() => {
    const onEnter = () => setIsPiP(true);
    const onLeave = () => setIsPiP(false);
    document.addEventListener("enterpictureinpicture", onEnter);
    document.addEventListener("leavepictureinpicture", onLeave);
    return () => {
      document.removeEventListener("enterpictureinpicture", onEnter);
      document.removeEventListener("leavepictureinpicture", onLeave);
    };
  }, []);

  // close menu if click inside container but outside menu — implemented via stopPropagation
  const onContainerClick = (e: React.MouseEvent) => {
    // clicking container should not toggle menu inadvertently
    // keep controls visible
    setShowControls(true);
  };

  // close settings when Esc pressed
  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        setShowMenu(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Initial video setup
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !videoSource) return;

    debugLog("Initial video setup", videoSource);
    // Ensure video is loaded
    v.load();
  }, []); // Only run once on mount

  // when source changes, reset and try to load metadata
  useEffect(() => {
    const v = videoRef.current;
    debugLog("videoSource changed", videoSource);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
    setHasError(false);
    setIsLoading(true);
    if (!v) {
      debugLog("videoRef is null on videoSource change");
      return;
    }
    // Reset video element
    v.currentTime = 0;
    v.pause();
    try {
      v.load();
      debugLog("Video load() called");
    } catch (err) {
      console.error("Error loading video", err);
      setHasError(true);
      setIsLoading(false);
    }
  }, [videoSource]);

  // ---------- Render ----------
  return (
    <div
      ref={containerRef}
      className="relative bg-black group rounded-md overflow-hidden"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
      onClick={onContainerClick}
      role="region"
      aria-label={title ?? "Custom video player"}
    >
      <video
        ref={videoRef}
        preload="metadata"
        className="w-full aspect-video bg-black cursor-pointer"
        crossOrigin="anonymous"
        playsInline
        onClick={(e) => {
          e.stopPropagation();
          togglePlay();
        }}
        key={videoSource} // Force re-mount when source changes
      >
        <source src={videoSource} />
        {captionsUrl && (
          <track kind="subtitles" label="English" srcLang="en" src={captionsUrl} />
        )}
        Your browser does not support the video tag.
      </video>

      {/* Loading indicator */}
      {isLoading && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="text-white text-lg">Loading video...</div>
        </div>
      )}

      {/* Error state */}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
          <div className="text-center text-white">
            <div className="text-xl mb-2">⚠️</div>
            <div className="text-lg">Failed to load video</div>
            <div className="text-sm text-gray-400 mt-2">Please check the video source</div>
          </div>
        </div>
      )}

      {/* Controls overlay */}
      <div
        className={`absolute left-0 right-0 bottom-0 p-3 bg-gradient-to-t from-black/95 via-black/60 to-transparent transition-opacity duration-200 ${showControls ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
      >
        {/* Progress bar (native range: reliable and draggable) */}
        <div className="w-full mb-3">
          <input
            aria-label="Seek"
            type="range"
            min={0}
            max={100}
            step={0.01}
            value={(() => {
              const p = duration > 0 ? (currentTime / duration) * 100 : 0;
              return Number.isFinite(p) ? Math.min(Math.max(p, 0), 100) : 0;
            })()}
            onChange={handleRangeChange}
            onPointerDown={handleRangePointerDown}
            onPointerUp={handleRangePointerUp}
            className="w-full h-1.5 appearance-none bg-white/20 rounded-lg cursor-pointer"
            style={{
              // simple thumb styling fallback; your CSS framework / tailwind may override
              outline: "none",
            }}
          />
        </div>

        {/* Controls row */}
        <div className="flex items-center gap-3">
          {/* Play/Pause */}
          <button
            aria-label={isPlaying ? "Pause" : "Play"}
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            className="text-white hover:text-primary transition"
          >
            {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
          </button>

          {/* Volume */}
          <div className="flex items-center gap-2 group/volume">
            <button
              aria-label={isMuted ? "Unmute" : "Mute"}
              onClick={(e) => {
                e.stopPropagation();
                toggleMute();
              }}
              className="text-white hover:text-primary transition"
            >
              {isMuted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>

            <div className="w-0 group-hover/volume:w-24 transition-all duration-200 overflow-hidden">
              <Slider
                value={[isMuted ? 0 : volume]}
                onValueChange={handleVolumeChange}
                max={1}
                step={0.01}
                className="w-24"
              />
            </div>
          </div>

          {/* Time */}
          <span className="text-white text-sm font-medium">
            {formatTime(currentTime)} / -{duration > 0 ? formatTime(Math.max(duration - currentTime, 0)) : "--:--"}
          </span>

          <div className="flex-1" />

          {/* Settings (menu positioned inside container to keep alignment) */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Settings"
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu((s) => !s);
              }}
              className="text-white hover:text-primary transition"
            >
              <Settings className="h-5 w-5" />
            </button>

            {/* Menu: absolute inside container (keeps alignment even in fullscreen) */}
            {showMenu && (
              <div
                className="absolute bottom-14 right-3 z-50"
                onClick={(e) => {
                  // prevent outside click handler (container) from closing immediately
                  e.stopPropagation();
                }}
              >
                <Card className="w-64 shadow-lg border border-white/10 bg-black/90 backdrop-blur-sm">
                  <CardContent className="p-2">
                    <div className="text-xs font-semibold text-muted-foreground px-3 py-2">
                      Video Settings
                    </div>

                    {captionsUrl && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCaptions();
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/5 rounded-md transition text-left"
                      >
                        <Subtitles className="h-5 w-5 text-white/70" />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-white">Captions</div>
                          <div className="text-xs text-gray-400">{captionsEnabled ? "On" : "Off"}</div>
                        </div>
                        <div className={`w-2 h-2 rounded-full ${captionsEnabled ? "bg-primary" : "bg-gray-500"}`} />
                      </button>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePiP();
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/5 rounded-md transition text-left mt-1"
                    >
                      <PictureInPicture2 className="h-5 w-5 text-white/70" />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-white">Picture in Picture</div>
                        <div className="text-xs text-gray-400">{isPiP ? "Active" : "Inactive"}</div>
                      </div>
                    </button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Fullscreen */}
          <button
            aria-label="Fullscreen"
            onClick={(e) => {
              e.stopPropagation();
              toggleFullscreen();
            }}
            className="text-white hover:text-primary transition"
          >
            <Maximize className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Click catcher (inside container) to close menu when clicking outside the menu but inside player */}
      {showMenu && (
        <div
          className="absolute inset-0 z-40"
          onClick={() => setShowMenu(false)}
        />
      )}
    </div>
  );
}
