import { useEffect, useRef } from "react";
import nn from "./main.module.css";
import HomeComponent from "../home/home";
import ProjectComponent from "../project/project";
import StackComponent from "../stack/stack";
import RadialMenu from "../../components/radialMenu/radialMenu";
import { MdHomeFilled, MdAutoStories, MdCode } from "react-icons/md";

const sections = [
  { key: "home", label: "Home", Comp: HomeComponent, icon: <MdHomeFilled /> },
  { key: "projects", label: "Projects", Comp: ProjectComponent, icon: <MdAutoStories /> },
  { key: "stack", label: "Stack", Comp: StackComponent, icon: <MdCode /> },
];

const MainContainer = () => {
  const panelRefs = useRef([]);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const center = vh / 2;
      const fade = vh * 0.55;

      panelRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();

        // distance of the viewport centre from the panel body (0 while inside)
        let d = 0;
        if (center < rect.top) d = rect.top - center;
        else if (center > rect.bottom) d = center - rect.bottom;

        const opacity = Math.max(0, Math.min(1, 1 - d / fade));

        // leaving upward -> drift up; still below -> rise from the bottom
        let dir = 0;
        if (rect.bottom < center) dir = -1;
        else if (rect.top > center) dir = 1;

        const ty = dir * (1 - opacity) * 72;
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const navigate = (key) => {
    const idx = sections.findIndex((s) => s.key === key);
    panelRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const menuSections = sections.map((s) => ({
    key: s.key,
    label: s.label,
    icon: s.icon,
  }));

  return (
    <div className={nn.page}>
      {sections.map((s, i) => {
        const Comp = s.Comp;
        return (
          <section
            key={s.key}
            id={s.key}
            ref={(el) => (panelRefs.current[i] = el)}
            className={nn.panel}
          >
            <div className={nn.panelInner}>
              <Comp />
            </div>
          </section>
        );
      })}

      <RadialMenu sections={menuSections} onNavigate={navigate} />
    </div>
  );
};

export default MainContainer;
