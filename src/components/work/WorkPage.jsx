import WorkDisciplineTabs from "./WorkDisciplineTabs";
import ThreeDWork from "./ThreeDWork";
import TwoDWork from "./TwoDWork";
import MotionGraphicsWork from "./MotionGraphicsWork";
import GraphicDesignWork from "./GraphicDesignWork";
import "./work.css";

const categoryPages = {
  "3d": ThreeDWork,
  "2d": TwoDWork,
  "motion-graphics": MotionGraphicsWork,
  "graphic-design": GraphicDesignWork,
};

function WorkPage({ pathname, onNavigate }) {
  const requestedCategory = pathname.replace(/^\/work\/?/, "").split("/")[0];
  const activeId = categoryPages[requestedCategory] ? requestedCategory : "3d";
  const ActiveCategory = categoryPages[activeId];

  return (
    <div className="work-page">
      <header className="work-page__intro">
        <p className="work-page__eyebrow"><span /> PORTFOLIO / SELECTED WORK</p>
        <div className="work-page__title-row">
          <h1>Work<span>.</span></h1>
          <p>Four disciplines.<br />One creative point of view.</p>
        </div>
        <div className="work-page__rule">
          <span>YASHASVI KANDPAL</span>
          <span>01 — 04 / DISCIPLINES</span>
        </div>
      </header>

      <div className="work-explorer">
        <WorkDisciplineTabs
          activeId={activeId}
          onSelect={(_id, path) => onNavigate(path, { scroll: false })}
        />
        <div className="work-explorer__content" key={activeId}>
          <ActiveCategory />
        </div>
      </div>

      <footer className="work-page__footer">
        <span>HAVE A PROJECT IN MIND?</span>
        <a href="mailto:yashasvikandpal@gmail.com">Let’s create something <span aria-hidden="true">↗</span></a>
      </footer>
    </div>
  );
}

export default WorkPage;
