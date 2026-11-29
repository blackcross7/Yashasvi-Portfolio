import { useState } from "react";
import ThreeDWork from "./ThreeDWork";
import TwoDWork from "./TwoDWork";
import MotionGraphicsWork from "./MotionGraphicsWork";
import GraphicDesignWork from "./GraphicDesignWork";
import WorkDisciplineTabs from "./WorkDisciplineTabs";
import "./work.css";

const categoryPages = {
  "3d": ThreeDWork,
  "2d": TwoDWork,
  "motion-graphics": MotionGraphicsWork,
  "graphic-design": GraphicDesignWork,
};

function WorkSection({ onOpenArchive }) {
  const [activeId, setActiveId] = useState("3d");
  const ActiveCategory = categoryPages[activeId];

  return (
    <section className="work-section" id="work">
      <div className="work-section__topline">
        <p className="work-page__eyebrow"><span /> PORTFOLIO / SELECTED WORK</p>
        <span className="work-section__counter">01 — 04 / DISCIPLINES</span>
      </div>

      <div className="work-section__heading">
        <div>
          <h2>Work<span>.</span></h2>
          <p>Four disciplines. One creative point of view.</p>
        </div>
        <button className="work-section__archive-link" type="button" onClick={onOpenArchive}>
          Open work archive <span aria-hidden="true">↗</span>
        </button>
      </div>

      <WorkDisciplineTabs
        activeId={activeId}
        onSelect={(id) => setActiveId(id)}
      />

      <div className="work-section__panel" key={activeId}>
        <ActiveCategory />
      </div>
    </section>
  );
}

export default WorkSection;
