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
  phpImg,
  pythonImg,
  reactjsImg,
  sqlImgImg,
} from "../../assets";
import FloatingBtnComponent from "../../components/floatingBtn/floatingBtn";

const levelValue = { advanced: 90, intermediate: 65, basic: 35 };

const stacks = [
  {
    name: "HTML",
    img: htmlImg,
    level: "advanced",
    desc: "Comprehensive command of semantic HTML — forms, media, accessibility and well-structured markup beyond just divs.",
  },
  {
    name: "CSS",
    img: cssImg,
    level: "advanced",
    desc: "Confident crafting responsive, visually appealing layouts with modern CSS: flexbox, grid, animations and custom properties.",
  },
  {
    name: "JavaScript",
    img: jsImg,
    level: "intermediate",
    desc: "Solid foundation in modern JavaScript for building dynamic, interactive web experiences.",
  },
  {
    name: "ReactJS",
    img: reactjsImg,
    level: "advanced",
    desc: "Extensive use of hooks and third-party libraries to architect robust, component-driven applications.",
  },
  {
    name: "Node / Express",
    img: nodeImg,
    level: "intermediate",
    desc: "Building reliable and efficient RESTful API backends with secure, scalable patterns.",
  },
  {
    name: "MongoDB",
    img: mongoImg,
    level: "intermediate",
    desc: "Comfortable modelling document data and integrating MongoDB into full-stack projects.",
  },
  {
    name: "MySQL",
    img: sqlImgImg,
    level: "advanced",
    desc: "Strong relational database skills — schema design, joins and optimised queries — used across most of my projects.",
  },
  {
    name: "PHP",
    img: phpImg,
    level: "intermediate",
    desc: "Previous experience building aesthetically pleasing, data-driven platforms with PHP.",
  },
  {
    name: "React Native",
    img: reactjsImg,
    level: "basic",
    desc: "Course-level knowledge, actively exploring mobile app development next.",
  },
  {
    name: "AngularJS",
    img: angularImg,
    level: "basic",
    desc: "Fundamental knowledge gained collaborating on a team project.",
  },
  {
    name: "Python",
    img: pythonImg,
    level: "basic",
    desc: "Introductory experience, eager to apply it to real projects.",
  },
  {
    name: "Flutter",
    img: flutterImg,
    level: "basic",
    desc: "Exposure during studies, keen to build cross-platform apps.",
  },
];

const StackComponent = () => {
  return (
    <section className={nn.container}>
      <header className={nn.header}>
        <h2 className={nn.title}>
          My <span>Tech Stack</span>
        </h2>
        <p className={nn.subtitle}>
          The tools I reach for — hover a card to read more.
        </p>
      </header>

      <div className={nn.stacks}>
        {stacks.map((item) => (
          <article key={item.name} className={nn.stack}>
            <div className={nn.top}>
              <span className={nn.iconWrap}>
                <img className={nn.img} src={item.img} alt={item.name} />
              </span>
              <div className={nn.heading}>
                <h3 className={nn.name}>{item.name}</h3>
                <span className={cnn(nn.level, nn[item.level])}>
                  {item.level}
                </span>
              </div>
            </div>

            <div className={nn.meter}>
              <span
                className={cnn(nn.fill, nn[item.level])}
                style={{ width: `${levelValue[item.level]}%` }}
              />
            </div>

            <p className={nn.desc}>{item.desc}</p>
          </article>
        ))}
      </div>

      <FloatingBtnComponent />
    </section>
  );
};

export default StackComponent;
