import React from "react";
import nn from "./project.module.css";
import cnn from "classnames";
import { person } from "../../assets";
import FloatingBtnComponent from "../../components/floatingBtn/floatingBtn";

const ProjectComponent = () => {
  return (
    <div className={nn.main_container}>
      <div className={nn.notice}>Most of my projects are incomplete...</div>
      <div className={nn.container}>
        <div className={nn.project_card}>
          <img className={nn.project_img} src={person} alt="project_img-1" />
          <div className={nn.project_desc}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga
            deleniti sapiente, voluptas qui quasi sit suscipit non dignissimos
            eos eum?
          </div>
          <div className={nn.btns}>
            <button className={nn.btn}>See Result</button>
            <button className={cnn(nn.btn, nn.cta)}>View Repo</button>
          </div>
        </div>
        <div className={nn.project_card}>
          <img className={nn.project_img} src={person} alt="project_img-1" />
          <div className={nn.project_desc}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga
            deleniti sapiente, voluptas qui quasi sit suscipit non dignissimos
            eos eum?
          </div>
          <div className={nn.btns}>
            <button className={nn.btn}>See Result</button>
            <button className={cnn(nn.btn, nn.cta)}>View Repo</button>
          </div>
        </div>
        <div className={nn.project_card}>
          <img className={nn.project_img} src={person} alt="project_img-1" />
          <div className={nn.project_desc}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga
            deleniti sapiente, voluptas qui quasi sit suscipit non dignissimos
            eos eum?
          </div>
          <div className={nn.btns}>
            <button className={nn.btn}>See Result</button>
            <button className={cnn(nn.btn, nn.cta)}>View Repo</button>
          </div>
        </div>
      </div>
      <FloatingBtnComponent />
    </div>
  );
};

export default ProjectComponent;
