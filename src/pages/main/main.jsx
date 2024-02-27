import React, { useState } from "react";
import nn from "./main.module.css";
import cnn from "classnames";
import Card from "../../components/pageCard/pageCard";
import { person } from "../../assets";
import { MdCode, MdDownload, MdPhone } from "react-icons/md";
import { MdWhatsapp } from "react-icons/md";
import { MdHomeFilled } from "react-icons/md";
import { MdDock } from "react-icons/md";
import { MdTimeToLeave } from "react-icons/md";
import { MdAccessTimeFilled } from "react-icons/md";
import HomeComponent from "../home/home";
import ProjectComponent from "../project/project";
import StackComponent from "../stack/stack";

const MainContainer = () => {
  const [menuActive, setMenuActive] = useState("Home");

  const cards = [
    { card: "Home", isActive: true, content: <HomeComponent/>},
    { card: "Project", isActive: false, content: <ProjectComponent /> },
    { card: "Stack", isActive: false, content: <StackComponent /> },
  ];

  const menuItems = [
    {
      icon: <MdHomeFilled className={nn.menu_icon} />,
      title: "Home",
      isActive: true,
    },
    {
      icon: <MdAccessTimeFilled className={nn.menu_icon} />,
      title: "Project",
      isActive: false,
    },
    {
      icon: <MdCode className={nn.menu_icon} />,
      title: "Stack",
      isActive: false,
    },
  ];

  const handleMenuClick = (item) => {
    setMenuActive(item);
  };

  return (
    <div className={nn.main_container}>
      <div className={nn.card_container}>
        {cards.map((card, i) => {
          const targetIndex = menuItems.findIndex(
            (item) => item.title === menuActive
          );
          return (
            <Card
              style={{ position: "absolute", top: "10px" }}
              isNotActive={
                targetIndex > i
                  ? card.card === cards[targetIndex - 1].card
                  : false
              }
              isActive={card.card === menuActive}
              key={i}
            >
              {card.content}
            </Card>
          );
        })}
      </div>
      <div className={nn.menu}>
        {menuItems.map((item, i) => {
          return (
            <div
              key={i}
              onClick={() => handleMenuClick(item.title)}
              className={cnn(
                nn.menu_item,
                item.title === menuActive ? nn.active : ""
              )}
            >
              {item.icon}
              <div className={nn.menu_text}>{item.title}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};


export default MainContainer;
