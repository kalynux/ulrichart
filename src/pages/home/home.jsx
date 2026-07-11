import nn from "./home.module.css";
import { person } from "../../assets";
import { MdDownload, MdPhone, MdOutlineWavingHand } from "react-icons/md";
import { FaWhatsapp, FaGithub, FaLinkedinIn } from "react-icons/fa";
import utils from "../../functions/utils/utils";

const stats = [
  { value: "3+", label: "Years coding" },
  { value: "10+", label: "Technologies" },
  { value: "20+", label: "Projects" },
];

const socials = [
  { icon: <FaGithub />, label: "GitHub", href: "https://github.com/kalynux" },
  {
    icon: <FaLinkedinIn />,
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
  },
  {
    icon: <FaWhatsapp />,
    label: "WhatsApp",
    href: "https://wa.me/237672745831",
  },
];

const HomeComponent = () => {
  return (
    <section className={nn.container}>
      <div className={nn.intro}>
        <span className={nn.greeting}>
          <MdOutlineWavingHand className={nn.wave} /> Hello, I&apos;m
        </span>

        <h1 className={nn.name}>Fante Ulrich</h1>

        <h2 className={nn.role}>
          Web Application <span>Developer</span>
        </h2>

        <p className={nn.bio}>
          I craft clean, responsive web experiences from front to back —
          turning ideas into fast, accessible interfaces backed by reliable
          APIs. Always learning, always shipping.
        </p>

        <div className={nn.actions}>
          <button
            type="button"
            className={nn.primaryBtn}
            onClick={() => utils.downloadCV()}
          >
            <MdDownload /> Download CV
          </button>
          <button
            type="button"
            className={nn.ghostBtn}
            onClick={() => window.open("tel:+237672745831")}
          >
            <MdPhone /> Get in touch
          </button>
        </div>

        <div className={nn.socials}>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className={nn.social}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <div className={nn.showcase}>
        <div className={nn.avatarWrap}>
          <div className={nn.avatarGlow} />
          <img className={nn.avatar} src={person} alt="Fante Ulrich" />
          <div className={nn.badge}>
            <span className={nn.dot} /> Available for work
          </div>
        </div>

        <div className={nn.stats}>
          {stats.map((s) => (
            <div key={s.label} className={nn.stat}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeComponent;
