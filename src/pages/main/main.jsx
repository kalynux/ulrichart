import { useState, useRef, useEffect } from "react";
import nn from "./main.module.css";
import cnn from "classnames";
import Card from "../../components/pageCard/pageCard";
import { MdCode, MdHomeFilled, MdAccessTimeFilled } from "react-icons/md";
import HomeComponent from "../home/home";
import ProjectComponent from "../project/project";
import StackComponent from "../stack/stack";

const menuItems = [
  { icon: <MdHomeFilled className={nn.menu_icon} />, title: "Home" },
  { icon: <MdAccessTimeFilled className={nn.menu_icon} />, title: "Projects" },
  { icon: <MdCode className={nn.menu_icon} />, title: "Stack" },
];

const cards = [
  { card: "Home", content: <HomeComponent /> },
  { card: "Projects", content: <ProjectComponent /> },
  { card: "Stack", content: <StackComponent /> },
];

const NAV_LOCK_MS = 850;

const MainContainer = () => {
  const [menuActive, setMenuActive] = useState("Home");

  const targetIndex = menuItems.findIndex((item) => item.title === menuActive);

  const containerRef = useRef(null);
  const lockRef = useRef(false);
  // keep the latest active index available to the (once-bound) wheel handler
  const indexRef = useRef(targetIndex);
  indexRef.current = targetIndex;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const handleWheel = (event) => {
      const dir = event.deltaY > 0 ? 1 : event.deltaY < 0 ? -1 : 0;
      if (!dir) return;

      // if the active section's own content can still scroll, let it.
      const scroller = el.querySelector('[data-active="true"] [data-scroll]');
      if (scroller) {
        const canScroll = scroller.scrollHeight > scroller.clientHeight + 1;
        const atTop = scroller.scrollTop <= 0;
        const atBottom =
          scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
        if (canScroll && ((dir > 0 && !atBottom) || (dir < 0 && !atTop))) {
          return;
        }
      }

      event.preventDefault();
      if (lockRef.current) return;

      const next = indexRef.current + dir;
      if (next < 0 || next > cards.length - 1) return;

      lockRef.current = true;
      setMenuActive(menuItems[next].title);
      window.setTimeout(() => {
        lockRef.current = false;
      }, NAV_LOCK_MS);
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <div className={nn.main_container}>
      <div className={nn.card_container} ref={containerRef}>
        {cards.map((card, i) => (
          <Card key={card.card} offset={i - targetIndex}>
            {card.content}
          </Card>
        ))}
      </div>

      <nav className={nn.menu}>
        <span
          className={nn.menu_indicator}
          style={{ transform: `translateX(${targetIndex * 100}%)` }}
        />
        {menuItems.map((item) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setMenuActive(item.title)}
            className={cnn(
              nn.menu_item,
              item.title === menuActive ? nn.active : ""
            )}
          >
            {item.icon}
            <span className={nn.menu_text}>{item.title}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default MainContainer;
