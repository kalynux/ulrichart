import { useState } from "react";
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

const MainContainer = () => {
  const [menuActive, setMenuActive] = useState("Home");

  const targetIndex = menuItems.findIndex((item) => item.title === menuActive);

  return (
    <div className={nn.main_container}>
      <div className={nn.card_container}>
        {cards.map((card, i) => (
          <Card
            key={card.card}
            isNotActive={i < targetIndex}
            isActive={card.card === menuActive}
          >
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
