// src/pages/_ArtifactTemplate.jsx
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ArtifactTemplate({ title, src, subtitles, poster }) {
  const nav = useNavigate();
  const vidRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false); // show overlay if autoplay fails

  // Try to start video on mount (handles mobile autoplay policies)
  useEffect(() => {
    const v = vidRef.current;
    if (!v) return;

    const tryAutoplay = async () => {
      try {
        v.muted = false;
        await v.play();            // try with sound first
        setPlaying(true);
        setMuted(false);
      } catch {
        try {
          v.muted = true;          // fallback: muted autoplay
          await v.play();
          setPlaying(true);
          setMuted(true);
          setNeedsGesture(true);   // show hint to tap for sound
        } catch {
          setNeedsGesture(true);   // final fallback: wait for user tap
        }
      }
    };

    // A short delay helps some mobile browsers after navigation
    const t = setTimeout(tryAutoplay, 50);

    const onKey = (e) => { if (e.key === "Escape") nav("/"); };
    window.addEventListener("keydown", onKey);

    return () => { clearTimeout(t); window.removeEventListener("keydown", onKey); };
  }, [nav]);

  const togglePlay = async () => {
    const v = vidRef.current;
    if (!v) return;

    if (v.paused) {
      try {
        // on first user gesture, try with sound
        v.muted = false;
        await v.play();
        setPlaying(true);
        setMuted(false);
        setNeedsGesture(false);
      } catch {
        // if still blocked, play muted (rare)
        try {
          v.muted = true;
          await v.play();
          setPlaying(true);
          setMuted(true);
        } catch {
          // give up silently
        }
      }
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="video-wrap" onPointerDown={togglePlay}>
      <div className="video-head">{title}</div>

      <div className="player">
        <video
          ref={vidRef}
          playsInline
          controls={false}
          poster={poster}
          preload="auto"
        >
          <source src={src} type="video/mp4" />
          {subtitles?.he && (
            <track label="עברית" kind="subtitles" srcLang="he" src={subtitles.he} default />
          )}
          {subtitles?.en && (
            <track label="English" kind="subtitles" srcLang="en" src={subtitles.en} />
          )}
          {subtitles?.ar && (
            <track label="العربية" kind="subtitles" srcLang="ar" src={subtitles.ar} />
          )}
          Your browser does not support HTML5 video.
        </video>

        {/* Overlay UI (tap to play / sound) */}
        {needsGesture && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                background: "rgba(0,0,0,.45)",
                padding: "14px 22px",
                borderRadius: 14,
                fontSize: "clamp(16px, 2.6vw, 22px)",
              }}
            >
              {playing
                ? (muted ? "Tap to unmute" : "")
                : "Tap to play"}
            </div>
          </div>
        )}
      </div>

      <div className="hint">
        {playing ? "Tap to pause" : "Tap to play"} • Press the physical button to return home
      </div>
    </div>
  );
}
