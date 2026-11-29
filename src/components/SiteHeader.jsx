import { useEffect, useState } from "react";

const socialLinks = [
  { label: "ArtStation", short: "AS", href: "https://www.artstation.com/yashasvikandpal", external: true },
  { label: "Behance", short: "Be", inactive: true },
  { label: "LinkedIn", short: "in", href: "https://www.linkedin.com/in/yashasvi-kandpal", external: true },
  { label: "Instagram", short: "IG", inactive: true },
  { label: "Email", short: "@", href: "mailto:yashasvikandpal@gmail.com" },
];

function SiteHeader({ backgroundVideoRef, onNavigate }) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [navigationVisible, setNavigationVisible] = useState(true);

  useEffect(() => {
    let previousY = window.scrollY;
    let ticking = false;

    function updateNavigation() {
      const currentY = window.scrollY;
      const movement = currentY - previousY;

      if (currentY < 48) {
        setNavigationVisible(true);
      } else if (Math.abs(movement) > 2) {
        setNavigationVisible(movement < 0);
      }

      previousY = currentY;
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(updateNavigation);
        ticking = true;
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  function followInternalLink(event, path) {
    event.preventDefault();
    onNavigate(path);
  }

  return (
    <header className={`hero__header${navigationVisible ? "" : " hero__header--hidden"}`}>
      <a
        className="hero__wordmark"
        href="/#top"
        onClick={(event) => followInternalLink(event, "/#top")}
        aria-label="Yashasvi Kandpal home"
      >
        YK <span>YASHASVI KANDPAL</span>
      </a>

      <nav className="hero__nav" aria-label="Portfolio sections">
        <a href="/#work" onClick={(event) => followInternalLink(event, "/#work")}>Work</a>
        <a href="/#experience" onClick={(event) => followInternalLink(event, "/#experience")}>Experience</a>
        <a href="/#skills" onClick={(event) => followInternalLink(event, "/#skills")}>Skills</a>
        <a href="/#education" onClick={(event) => followInternalLink(event, "/#education")}>Education</a>
      </nav>

      <nav className="hero__socials" aria-label="Social profiles and email">
        {socialLinks.map((link) =>
          link.inactive ? (
            <span
              className="hero__social-link hero__social-link--inactive"
              key={link.label}
              aria-disabled="true"
              title={`${link.label} profile link not added`}
            >
              <span className="hero__social-short" aria-hidden="true">{link.short}</span>
              <span className="hero__social-name">{link.label}</span>
            </span>
          ) : (
            <a
              className="hero__social-link"
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              aria-label={link.label}
              title={link.label}
            >
              <span className="hero__social-short" aria-hidden="true">{link.short}</span>
              <span className="hero__social-name">{link.label}</span>
            </a>
          ),
        )}
      </nav>

      <button
        className="hero__sound-toggle"
        type="button"
        onClick={toggleSound}
        aria-pressed={soundEnabled}
        aria-label={soundEnabled ? "Turn background sound off" : "Turn background sound on"}
      >
        {soundEnabled ? "Sound on" : "Sound"}
        <span aria-hidden="true">{soundEnabled ? "♫" : "♪"}</span>
      </button>
    </header>
  );
}

export default SiteHeader;
