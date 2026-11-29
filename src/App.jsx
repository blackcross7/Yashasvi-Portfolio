import { useEffect, useRef, useState } from "react";
import Hero from "./components/Hero";
import SiteHeader from "./components/SiteHeader";
import PortfolioSections from "./components/PortfolioSections";
import WorkPage from "./components/work/WorkPage";
import WorkSection from "./components/work/WorkSection";
import "./App.css";

function App() {
  const backgroundVideoRef = useRef(null);
  const [isGlitching, setIsGlitching] = useState(false);
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    function syncPathname() {
      setPathname(window.location.pathname);
    }

    window.addEventListener("popstate", syncPathname);
    return () => window.removeEventListener("popstate", syncPathname);
  }, []);

  function navigate(path, { scroll = true } = {}) {
    window.history.pushState({}, "", path);
    setPathname(window.location.pathname);

    if (!scroll) return;

    const hashIndex = path.indexOf("#");
    const sectionId = hashIndex >= 0 ? path.slice(hashIndex + 1) : "";

    window.requestAnimationFrame(() => {
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  function startBackgroundVideo() {
    const video = backgroundVideoRef.current;
    if (!video) return;

    video.currentTime = 1;
    video.play().catch(() => {});
  }

  function loopBackgroundVideo() {
    const video = backgroundVideoRef.current;
    if (!video) return;

    const shouldGlitch = video.currentTime >= 16 && video.currentTime < 19;
    setIsGlitching((current) => (current === shouldGlitch ? current : shouldGlitch));

    if (video.currentTime >= 29) {
      video.currentTime = 1;
      setIsGlitching(false);
    }
  }

  return (
    <main className={`site${isGlitching ? " site--glitching" : ""}`}>
      <video
        ref={backgroundVideoRef}
        className="site__background-video"
        src="/media/intro.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={startBackgroundVideo}
        onTimeUpdate={loopBackgroundVideo}
        aria-hidden="true"
      />
      <div className="site__video-shade" aria-hidden="true" />
      <SiteHeader backgroundVideoRef={backgroundVideoRef} onNavigate={navigate} />
      {pathname.startsWith("/work") ? (
        <WorkPage pathname={pathname} onNavigate={navigate} />
      ) : (
        <>
          <Hero isGlitching={isGlitching} />
          <WorkSection onOpenArchive={() => navigate("/work")} />
          <PortfolioSections />
        </>
      )}
    </main>
  );
}

export default App;
