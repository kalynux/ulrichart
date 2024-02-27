import React from "react";
import nn from "./stack.module.css";
import cnn from "classnames";
import {
  angularImg,
  cssImg,
  flutterImg,
  htmlImg,
  jsImg,
  mongoImg,
  nodeImg,
  person,
  phpImg,
  pythonImg,
  reactjsImg,
  sqlImgImg,
} from "../../assets";
import FloatingBtnComponent from "../../components/floatingBtn/floatingBtn";

const StackComponent = () => {
  const stacks = [
    {
      name: "HTML",
      img: htmlImg,
      level: "advanced",
      desc: "I possess a comprehensive knowledge of HTML, encompassing a wide array of tags such as main, article, section, pre, link, a, textarea, form, p, and h(1-6). While proficient in utilizing div for styling, I am well-versed in exploiting the full spectrum of HTML tags for enhanced semantic structuring.",
    },
    {
      name: "CSS",
      img: cssImg,
      level: "advanced",
      desc: "My proficiency in CSS enables me to adeptly handle diverse styling requirements. I boast the capability to effectively craft visually appealing designs and layouts, leveraging my in-depth understanding of various CSS properties and techniques.",
    },
    {
      name: "JavaScript",
      img: jsImg,
      level: "intermediate",
      desc: "My JavaScript expertise, though not yet fully explored, has equipped me with the competence to undertake a wide range of dynamic web development tasks. While I have not dedicated extensive focus solely to JavaScript projects, I possess a solid foundation in this language.",
    },
    {
      name: "ReactJS",
      img: reactjsImg,
      level: "advanced",
      desc: "In ReactJS, I have honed my skills by extensively utilizing various hooks and implementing features and functionalities offered by third-party libraries. My adeptness allows me to effectively architect and develop robust applications using ReactJS.",
    },
    {
      name: "Node/Express",
      img: nodeImg,
      level: "intermediate",
      desc: "My proficiency in Node/Express enables me to construct reliable and efficient RESTful API backends. While I continue to enrich my knowledge in this area, I am capable of delivering secure and scalable backend solutions using this technology.",
    },
    {
      name: "MongoDB",
      img: mongoImg,
      level: "intermediate",
      desc: "Having recently delved into MongoDB, I have successfully utilized its structured approach in approximately 20% of my previous projects. Drawing from my experience with other database structures, such as Firebase, I have seamlessly adapted to working with MongoDB.",
    },
    {
      name: "MySQL",
      img: sqlImgImg,
      level: "advanced",
      desc: "With a substantial 80% of my projects built on MySQL, I have established an extensive proficiency in leveraging this relational database management system. My foundational knowledge in MySQL was acquired through formal education.",
    },
    {
      name: "PHP",
      img: phpImg,
      level: "intermediate",
      desc: "Although my recent focus has been on utilizing modern API endpoint technologies, such as Node, I boast previous experience in developing aesthetically appealing platforms with PHP. While my current engagement with PHP is limited, I possess a solid foundation in this technology.",
    },
    {
      name: "React Native",
      img: reactjsImg,
      level: "basic",
      desc: "Although I have completed courses in React Native, my practical application of the language remains pending. I intend to further explore this technology and apply it to tangible projects in the near future.",
    },
    {
      name: "AngularJS",
      img: angularImg,
      level: "basic",
      desc: "My initial exposure to AngularJS occurred during my early immersion within a company team while collaborating on a project. Although I possess fundamental knowledge in this technology, my expertise is yet to be fully cultivated as I have yet to dedicate significant independent learning endeavors to comprehensively understand the language and its capabilities.",
    },
    {
      name: "Python",
      img: pythonImg,
      level: "basic",
      desc: "While I have undergone introductory courses in Python, I am yet to apply the language to substantial projects. I look forward to harnessing the capabilities of Python to bolster my programming repertoire.",
    },
    {
      name: "Flutter",
      img: flutterImg,
      level: "basic",
      desc: "Following my exposure to Flutter during my academic pursuits, I am keen on leveraging this technology to initiate and execute innovative projects in the near future.",
    },
  ];

  return (
    <div className={nn.container}>
      <div className={nn.stacks}>
        {stacks.map((item, i) => (
          <div className={nn.stack}>
            <div className={nn.img_container}>
              <img className={nn.img} src={item.img} alt="img" />
              <span className={cnn(nn.level, nn[item.level])}>
                {item.level}
              </span>
            </div>
            <div className={nn.content}>
              <div className={nn.name}>{item.name}</div>
              <div className={nn.desc}>{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
      <FloatingBtnComponent />
    </div>
  );
};

export default StackComponent;
