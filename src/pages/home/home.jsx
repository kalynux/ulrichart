import React from "react";
import nn from "./home.module.css";
import cnn from "classnames";
import { person } from "../../assets";
import { MdDownload, MdPhone, MdWhatsapp } from "react-icons/md";
import utils from "../../functions/utils/utils";

const actions = [
  { icon: <MdDownload color="var(--nn-black)" />, name: "Download CV" },
  { icon: <MdPhone color="var(--nn-black)" />, name: "Call" },
  { icon: <MdWhatsapp color="var(--nn-black)" />, name: "Message" },
];

const HomeComponent = () => {
  const handleAction = (type) => {
    if (type === "Call") {
      window.open("tel:672745831");
    } else if (type === "Message") {
      window.open("https://wa.me/237672745831");
    } else {
      utils.downloadCV();
    }
  };
  return (
    <div className={nn.container}>
      <div className={nn.titles}>
        <h6>Hello! I am</h6>
        <h4>Fante Ulrich</h4>
        <h3>Junior Web App Developer</h3>
      </div>
      <div className={nn.body_container}>
        <div className={nn.img_container}>
          {/* <div className={cnn(nn.pointer, nn.p1)}></div>
          <div className={cnn(nn.pointer, nn.p2)}></div> */}
          <img className={nn.my_img} src={person} alt="me" />
          <div className={nn.img_card}>
            <div className={nn.card_text}>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Culpa
              sunt doloremque ad dicta dignissimos soluta ex cupiditate rerum
            </div>
            <img className={nn.profile_pic} src={person} alt="me" />
          </div>
        </div>
        <div className={nn.btns}>
          {actions.map((action, i) => {
            const styleName =
              action.name.replace(" ", "_").toLowerCase() + "_btn";
            return (
              <button
              key={action.name}
                onClick={() => handleAction(action.name)}
                className={cnn(nn.btn, nn[styleName])}
              >
                {action.name} {action.icon}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HomeComponent;
