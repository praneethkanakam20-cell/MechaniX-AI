import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import "../styles/landing.css";

export default function LandingPage() {
  const navigate = useNavigate();

  const videoRef = useRef(null);
  const containerRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ready, setReady] = useState(false);

  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const animationRef = useRef(null);

  // =========================================================
  // VIDEO LOAD
  // =========================================================

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const loaded = () => {
      if (!Number.isFinite(video.duration)) return;

      setDuration(video.duration);
      setReady(true);

      video.pause();
      video.currentTime = 0;

      currentRef.current = 0;
      targetRef.current = 0;
    };

    video.addEventListener("loadedmetadata", loaded);
    video.addEventListener("durationchange", loaded);
    video.addEventListener("loadeddata", loaded);

    if (video.readyState >= 1) {
      loaded();
    }

    return () => {
      video.removeEventListener("loadedmetadata", loaded);
      video.removeEventListener("durationchange", loaded);
      video.removeEventListener("loadeddata", loaded);
    };
  }, []);

  // =========================================================
  // FORCE PAGE SCROLL ENABLED
  // =========================================================

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    const oldHtmlOverflow = html.style.overflow;
    const oldBodyOverflow = body.style.overflow;

    html.style.overflow = "auto";
    body.style.overflow = "auto";

    return () => {
      html.style.overflow = oldHtmlOverflow;
      body.style.overflow = oldBodyOverflow;
    };
  }, []);

  // =========================================================
  // MOUSE WHEEL → VIDEO
  // =========================================================

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const handleWheel = (event) => {
      event.preventDefault();

      if (!duration) return;

      /*
       * Mouse wheel sensitivity.
       *
       * Increase:
       * 0.0025 = faster
       *
       * Decrease:
       * 0.0008 = slower
       */
      const sensitivity = 0.0015;

      let delta = event.deltaY * sensitivity;

      // Trackpad can generate very large values
      delta = Math.max(-0.08, Math.min(0.08, delta));

      targetRef.current = Math.max(
        0,
        Math.min(1, targetRef.current + delta)
      );
    };

    container.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      container.removeEventListener("wheel", handleWheel);
    };
  }, [duration]);

  // =========================================================
  // TOUCH / MOBILE
  // =========================================================

  const touchStart = useRef(0);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const touchStarted = (event) => {
      touchStart.current = event.touches[0].clientY;
    };

    const touchMoved = (event) => {
      if (!duration) return;

      const currentY = event.touches[0].clientY;

      const difference =
        touchStart.current - currentY;

      const sensitivity = 0.002;

      targetRef.current = Math.max(
        0,
        Math.min(
          1,
          targetRef.current +
            difference * sensitivity
        )
      );

      touchStart.current = currentY;
    };

    container.addEventListener(
      "touchstart",
      touchStarted,
      { passive: true }
    );

    container.addEventListener(
      "touchmove",
      touchMoved,
      { passive: true }
    );

    return () => {
      container.removeEventListener(
        "touchstart",
        touchStarted
      );

      container.removeEventListener(
        "touchmove",
        touchMoved
      );
    };
  }, [duration]);

  // =========================================================
  // SMOOTH VIDEO SEEK
  // =========================================================

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !duration) return;

    let rafId;

    let current = 0;
    let target = 0;

    let seeking = false;
    let pendingTime = null;

    const seekVideo = (time) => {
      if (!video || !Number.isFinite(time)) return;

      /*
      * If browser is already decoding another seek,
      * remember only the latest requested position.
      */
      if (seeking) {
        pendingTime = time;
        return;
      }

      seeking = true;

      try {
        if (
          typeof video.fastSeek === "function"
        ) {
          video.fastSeek(time);
        } else {
          video.currentTime = time;
        }
      } catch (error) {
        console.warn("Seek error:", error);
        seeking = false;
      }
    };

    const handleSeeked = () => {
      seeking = false;

      /*
      * If user has already scrolled further,
      * jump to the latest requested position.
      */
      if (pendingTime !== null) {
        const next = pendingTime;
        pendingTime = null;

        seekVideo(next);
      }
    };

    video.addEventListener(
      "seeked",
      handleSeeked
    );

    const animate = () => {
      target = targetRef.current;

      /*
      * Smooth interpolation.
      *
      * 0.08 = very smooth
      * 0.15 = faster response
      */
      current +=
        (target - current) * 0.08;

      if (Math.abs(target - current) < 0.0005) {
        current = target;
      }

      currentRef.current = current;

      setProgress(current);

      const time =
        current * duration;

      /*
      * Only request a new seek if the difference
      * is meaningful.
      */
      if (
        Math.abs(video.currentTime - time) >
        0.05
      ) {
        seekVideo(time);
      }

      rafId =
        requestAnimationFrame(animate);
    };

    rafId =
      requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);

      video.removeEventListener(
        "seeked",
        handleSeeked
      );
    };
  }, [duration]);

  // =========================================================
  // TIME FORMAT
  // =========================================================

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) {
      return "00:00";
    }

    const minutes = Math.floor(seconds / 60);

    const secs = Math.floor(
      seconds % 60
    );

    return (
      String(minutes).padStart(2, "0") +
      ":" +
      String(secs).padStart(2, "0")
    );
  };

  const currentTime =
    progress * duration;

  // =========================================================
  // STAGES
  // =========================================================

  const stage1 = progress < 0.28;

  const stage2 =
    progress >= 0.28 &&
    progress < 0.6;

  const stage3 =
    progress >= 0.6 &&
    progress < 0.85;

  const stage4 =
    progress >= 0.85;

  // =========================================================
  // NAVIGATION
  // =========================================================

  const enterVehicle = () => {
    navigate("/vehicle");
  };

  return (
    <div
      ref={containerRef}
      className="landing-scroll-container"
    >
      <div className="landing-sticky-viewport">

        {/* =================================================
            VIDEO
        ================================================= */}

        <video
          ref={videoRef}
          className="landing-fullscreen-video"
          src="/videos/landing_scrub.mp4"
          muted
          playsInline
          preload="auto"
        />

        <div className="landing-cinematic-vignette" />

        {/* =================================================
            TOP HUD
        ================================================= */}

        <div className="landing-top-hud">

          <div className="landing-hud-brand">

            <span className="brand-dot" />

            <span className="brand-title">
              AUTODIAG
            </span>

            <span className="brand-sep">
              /
            </span>

            <span className="brand-spec">
              CINEMATIC ARCHIVE
            </span>

          </div>

          <button
            className="skip-intro-btn secondary-btn"
            onClick={enterVehicle}
          >
            <span>
              ENTER 3D SHOWROOM
            </span>

            <ArrowRight size={13} />
          </button>

        </div>

        {/* =================================================
            CENTER CONTENT
        ================================================= */}

        <div className="landing-stage-content">

          {/* STAGE 1 */}

          <div
            className={`landing-stage ${
              stage1 ? "active" : ""
            }`}
          >

            <div className="stage-eyebrow technical-badge">
              SYSTEM INITIALIZATION // READY
            </div>

            <h1 className="stage-headline">
              AUTODIAG
            </h1>

            <h2 className="stage-subheadline">
              DIGITAL VEHICLE INTELLIGENCE
            </h2>

            <div className="stage-divider" />

            <p className="stage-supporting-text">
              SEE THE MACHINE.
              <br />
              UNDERSTAND THE PROBLEM.
            </p>

          </div>

          {/* STAGE 2 */}

          <div
            className={`landing-stage ${
              stage2 ? "active" : ""
            }`}
          >

            <div className="stage-eyebrow technical-badge">
              NEXT-GEN TELEMETRY & DIGITAL TWIN
            </div>

            <h2 className="stage-headline-medium">
              REAL-TIME 3D
              <br />
              EXPLODED DIAGNOSTICS
            </h2>

            <p className="stage-supporting-text">
              Full kinematic decoupling reveals
              internal vehicle mechanics and
              dynamic systems in real-time.
            </p>

          </div>

          {/* STAGE 3 */}

          <div
            className={`landing-stage ${
              stage3 ? "active" : ""
            }`}
          >

            <div className="stage-eyebrow technical-badge">
              AI FAULT ISOLATION MATRIX
            </div>

            <h2 className="stage-headline-medium">
              MILLIMETRIC
              <br />
              SUBSYSTEM PRECISION
            </h2>

            <p className="stage-supporting-text">
              Natural language diagnostic reasoning
              automatically isolates failing components
              with selective highlighting.
            </p>

          </div>

          {/* STAGE 4 */}

          <div
            className={`landing-stage ${
              stage4 ? "active" : ""
            }`}
          >

            <div className="stage-eyebrow technical-badge danger">
              DIGITAL TWIN DEPLOYMENT ACTIVE
            </div>

            <h1 className="stage-headline">
              AUTODIAG
            </h1>

            <h2 className="stage-subheadline">
              DIGITAL VEHICLE INTELLIGENCE
            </h2>

            <div className="get-started-wrap">

              <button
                className="get-started-btn accent-btn"
                onClick={enterVehicle}
              >
                <span>
                  GET STARTED
                </span>

                <ArrowRight size={16} />
              </button>

            </div>

            <span className="get-started-hint">
              EXPLORE 3D VEHICLE ARCHITECTURE
            </span>

          </div>

        </div>

        {/* =================================================
            BOTTOM HUD
        ================================================= */}

        <div className="landing-bottom-hud">

          <div className="telemetry-hud-block">

            <span className="telemetry-label">
              SCRUB PROGRESS
            </span>

            <span className="telemetry-value code-font">
              {Math.round(progress * 100)}%
            </span>

          </div>

          <div className="telemetry-hud-center">

            {progress < 0.85 ? (

              <div className="scroll-indicator">

                <ChevronDown
                  size={14}
                  className="scroll-arrow"
                />

                <span>
                  SCROLL DOWN TO CONTROL CINEMATIC
                  SEQUENCE
                </span>

              </div>

            ) : (

              <div className="scroll-complete-tag code-font">
                SEQUENCE READY // CLICK GET STARTED
              </div>

            )}

          </div>

          <div className="telemetry-hud-block right">

            <span className="telemetry-label">
              TIMECODE
            </span>

            <span className="telemetry-value code-font">
              {formatTime(currentTime)}
              {" / "}
              {formatTime(duration)}
            </span>

          </div>

        </div>

        {/* =================================================
            RIGHT PROGRESS RAIL
        ================================================= */}

        <div className="landing-progress-rail">

          <div
            className="rail-indicator"
            style={{
              height: `${progress * 100}%`,
            }}
          />

        </div>

        {/* =================================================
            DEBUG STATUS
        ================================================= */}

        {!ready && (
          <div
            style={{
              position: "absolute",
              bottom: 90,
              left: 20,
              zIndex: 100,
              color: "white",
              fontSize: 11,
              fontFamily: "monospace",
            }}
          >
            LOADING CINEMATIC...
          </div>
        )}

      </div>
    </div>
  );
}