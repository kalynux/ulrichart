import { useState } from "react";
import PropTypes from "prop-types";
import nn from "./radialMenu.module.css";
import cnn from "classnames";
import { MdMenu, MdAdd, MdDownload, MdPhone } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import utils from "../../functions/utils/utils";

/* place a point on a circle; deg measured from +x axis, y flipped so the
   top half of the circle (0..180deg) sits above the trigger. */
const polar = (deg, r) => {
  const rad = (deg * Math.PI) / 180;
  return { x: Math.cos(rad) * r, y: -Math.sin(rad) * r };
};

/* evenly spread `count` items across the top 180deg arc (left -> right) */
const arcAngles = (count) =>
  count === 1
    ? [90]
    : Array.from({ length: count }, (_, i) => 180 - (i * 180) / (count - 1));

const MAIN_RADIUS = 116;
const STEP_MS = 55;

/* contact action icon size (matches .contactAction) and the required 4px gap
   between adjacent fanned icons */
const CONTACT_ICON = 40;
const CONTACT_GAP = 4;

const contacts = [
  { key: "cv", label: "Download CV", icon: <MdDownload /> },
  { key: "call", label: "Call", icon: <MdPhone /> },
  { key: "whatsapp", label: "WhatsApp", icon: <FaWhatsapp /> },
];

/* radius that yields exactly CONTACT_GAP px between the edges of adjacent
   icons fanned evenly across 180deg: chord = icon + gap = 2r*sin(sep/2) */
const contactRadius = (count) => {
  if (count <= 1) return CONTACT_ICON + CONTACT_GAP;
  const sep = Math.PI / (count - 1);
  return (CONTACT_ICON + CONTACT_GAP) / (2 * Math.sin(sep / 2));
};

const RadialMenu = ({ sections, onNavigate }) => {
  const [open, setOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const items = [
    ...sections.map((s) => ({ ...s, type: "nav" })),
    { key: "contact", label: "Contact", icon: <MdAdd />, type: "contact" },
  ];
  const angles = arcAngles(items.length);
  const contactAngles = arcAngles(contacts.length);

  const handleContact = (key) => {
    if (key === "call") window.open("tel:+237672745831");
    else if (key === "whatsapp") window.open("https://wa.me/237672745831");
    else utils.downloadCV();
  };

  return (
    <div
      className={cnn(nn.root, open && nn.open)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        setOpen(false);
        setContactOpen(false);
      }}
    >
      <ul className={nn.items} aria-hidden={!open}>
        {items.map((item, i) => {
          const { x, y } = polar(angles[i], MAIN_RADIUS);
          /* clockwise reveal over the top => sweep left -> right (i=0 is left) */
          const delay = i * STEP_MS;

          if (item.type === "contact") {
            return (
              <li
                key={item.key}
                className={cnn(nn.itemSlot, contactOpen && nn.contactHost)}
                style={{ "--x": `${x}px`, "--y": `${y}px`, "--delay": `${delay}ms` }}
              >
                <div
                  className={nn.contactWrap}
                  onMouseEnter={() => setContactOpen(true)}
                  onMouseLeave={() => setContactOpen(false)}
                >
                  <button
                    type="button"
                    className={cnn(nn.item, nn.contactBtn)}
                    aria-label="Contact methods"
                    aria-expanded={contactOpen}
                    onClick={() => setContactOpen((v) => !v)}
                  >
                    {item.icon}
                  </button>

                  <ul
                    className={cnn(nn.contactItems, contactOpen && nn.open)}
                    aria-hidden={!contactOpen}
                  >
                    {contacts.map((c, ci) => {
                      const p = polar(contactAngles[ci], contactRadius(contacts.length));
                      /* anti-clockwise reveal => sweep right -> left (ci=0 is left) */
                      const cDelay = (contacts.length - 1 - ci) * STEP_MS;
                      return (
                        <li
                          key={c.key}
                          className={nn.itemSlot}
                          style={{
                            "--x": `${p.x}px`,
                            "--y": `${p.y}px`,
                            "--delay": `${cDelay}ms`,
                          }}
                        >
                          <button
                            type="button"
                            className={cnn(nn.item, nn.contactAction)}
                            aria-label={c.label}
                            title={c.label}
                            onClick={() => handleContact(c.key)}
                          >
                            {c.icon}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>
            );
          }

          return (
            <li
              key={item.key}
              className={nn.itemSlot}
              style={{ "--x": `${x}px`, "--y": `${y}px`, "--delay": `${delay}ms` }}
            >
              <button
                type="button"
                className={nn.item}
                aria-label={item.label}
                title={item.label}
                onClick={() => {
                  onNavigate(item.key);
                  setOpen(false);
                }}
              >
                {item.icon}
                <span className={nn.label}>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        className={nn.trigger}
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <MdMenu />
      </button>
    </div>
  );
};

RadialMenu.propTypes = {
  sections: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      icon: PropTypes.node.isRequired,
    })
  ).isRequired,
  onNavigate: PropTypes.func.isRequired,
};

export default RadialMenu;
