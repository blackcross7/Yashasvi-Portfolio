import { useRef, useState } from "react";
import "./Hero.css";

function Hero() {
  const backgroundVideoRef = useRef(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);

  async function startBackgroundVideo() {
    const video = backgroundVideoRef.current;
    if (!video) return;

    video.currentTime = 1;
    video.volume = 0.55;
    video.muted = false;

    try {
      await video.play();
      setSoundEnabled(true);
    } catch {
      video.muted = true;
      setSoundEnabled(false);
      video.play().catch(() => {});
    }
  }

  function loopBackgroundVideo() {
    const video = backgroundVideoRef.current;
    if (!video) return;

    setIsGlitching(video.currentTime >= 17 && video.currentTime < 19);

    if (video.currentTime >= 29) {
      video.currentTime = 1;
      setIsGlitching(false);
    }
  }

  async function toggleSound() {
    const video = backgroundVideoRef.current;
    if (!video) return;

    if (video.muted) {
      video.muted = false;
      video.volume = 0.55;

      try {
        await video.play();
        setSoundEnabled(true);
      } catch {
        video.muted = true;
        setSoundEnabled(false);
      }
    } else {
      video.muted = true;
      setSoundEnabled(false);
    }
  }

  return (
    <main
      className={
        "hero hero--active" + (isGlitching ? " hero--glitching" : "")
      }
      id="top"
    >
      <video
        ref={backgroundVideoRef}
        className="hero__background-video"
        src="/media/intro.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={startBackgroundVideo}
        onTimeUpdate={loopBackgroundVideo}
        aria-hidden="true"
      />

      <div className="hero__video-shade" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <header className="hero__header">
        <a className="hero__wordmark" href="#top">
          YK <span>YASHASVI KANDPAL</span>
        </a>

        <nav className="hero__nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="mailto:yashasvikandpal@gmail.com">Contact</a>
        </nav>

        <button
          className="hero__sound-toggle"
          type="button"
          onClick={toggleSound}
          aria-pressed={soundEnabled}
          aria-label={
            soundEnabled
              ? "Turn background sound off"
              : "Turn background sound on"
          }
        >
          {soundEnabled ? "Sound on" : "Enable sound"}
          <span aria-hidden="true">{soundEnabled ? "♫" : "♪"}</span>
        </button>
      </header>

      <section className="hero__content" id="about">
        <p className="hero__eyebrow">
          <span className="hero__status-dot" />
          3D ARTIST <span className="hero__separator">/</span> ENVIRONMENT ARTIST
        </p>

        <p className="hero__name">YASHASVI KANDPAL</p>

        <h1 className="hero__title">
          Worlds worth
          <br />
          getting <em>lost in.</em>
        </h1>

        <p className="hero__description">
          I build immersive environments and detailed 3D assets through form,
          texture, light, and visual storytelling.
        </p>

        <div className="hero__skills" aria-label="Specialties">
          <span>ENVIRONMENT ART</span>
          <span>HARD-SURFACE MODELING</span>
          <span>TEXTURING</span>
        </div>

        <div className="hero__actions" id="work">
          <a className="hero__button" href="#work">
            Explore my work <span aria-hidden="true">↗</span>
          </a>
          <a
            className="hero__contact-link"
            href="mailto:yashasvikandpal@gmail.com"
          >
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer className="hero__footer">
        <span>MAYA · BLENDER · SUBSTANCE PAINTER</span>
        <a href="#work">SCROLL TO EXPLORE ↓</a>
        <span>BA ANIMATION &amp; DESIGN · 2024–2027</span>
      </footer>
    </main>
  );
}

export default Hero;