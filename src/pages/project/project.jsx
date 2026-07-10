import nn from "./project.module.css";
import { person } from "../../assets";
import { MdArrowOutward, MdOpenInNew } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import FloatingBtnComponent from "../../components/floatingBtn/floatingBtn";

const projects = [
  {
    title: "Realtor Dashboard",
    desc: "A responsive property-listing platform with search, filters and an admin panel for managing inventory.",
    tags: ["React", "Node", "MySQL"],
    img: person,
    repo: "https://github.com/kalynux",
    live: "#",
  },
  {
    title: "DevConnect API",
    desc: "A secure REST API powering authentication, profiles and messaging for a developer social network.",
    tags: ["Express", "MongoDB", "JWT"],
    img: person,
    repo: "https://github.com/kalynux",
    live: "#",
  },
  {
    title: "Portfolio Engine",
    desc: "This very portfolio — a fast, animated single-page experience built with Vite and CSS modules.",
    tags: ["React", "Vite", "CSS"],
    img: person,
    repo: "https://github.com/kalynux/ulrichart",
    live: "#",
  },
];

const ProjectComponent = () => {
  return (
    <section className={nn.main_container}>
      <header className={nn.header}>
        <h2 className={nn.title}>
          Selected <span>Projects</span>
        </h2>
        <p className={nn.subtitle}>
          A few things I&apos;ve built. Some are still evolving — that&apos;s
          half the fun.
        </p>
      </header>

      <div className={nn.grid}>
        {projects.map((p) => (
          <article key={p.title} className={nn.card}>
            <div className={nn.thumb}>
              <img src={p.img} alt={p.title} />
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className={nn.thumbLink}
                aria-label={`Open ${p.title}`}
              >
                <MdOpenInNew />
              </a>
            </div>

            <div className={nn.body}>
              <h3 className={nn.cardTitle}>{p.title}</h3>
              <p className={nn.desc}>{p.desc}</p>

              <ul className={nn.tags}>
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              <div className={nn.actions}>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className={nn.primary}
                >
                  Live demo <MdArrowOutward />
                </a>
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  className={nn.ghost}
                >
                  <FaGithub /> Code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <FloatingBtnComponent />
    </section>
  );
};

export default ProjectComponent;
