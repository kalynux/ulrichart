import PropTypes from "prop-types";
import nn from "./pageCard.module.css";

/**
 * Builds the transform/opacity/z for a card given its position relative to the
 * active card. offset === 0 is the active (front) card. offset > 0 are upcoming
 * cards parked above the viewport (they slide down from the top when activated).
 * offset < 0 are cards that have been passed: they slide backward horizontally
 * and recede into the background, fading out entirely two steps back.
 */
const getCardStyle = (offset) => {
  const depth = Math.abs(offset);

  if (offset === 0) {
    return {
      transform: "translate3d(0, 0, 0) scale(1) rotateY(0deg)",
      opacity: 1,
      filter: "blur(0px)",
      zIndex: 50,
      pointerEvents: "auto",
    };
  }

  if (offset > 0) {
    // upcoming card: parked above, ready to slide in from the top
    return {
      transform: "translate3d(0, -120%, 0) scale(0.98) rotateY(0deg)",
      opacity: 1,
      filter: "blur(0px)",
      zIndex: 40 - offset,
      pointerEvents: "none",
    };
  }

  // passed card: slid backward horizontally and receded
  return {
    transform: `translate3d(${offset * 7}%, ${depth * 2}%, 0) scale(${Math.max(
      0.8,
      1 - depth * 0.07
    )}) rotateY(${Math.min(depth * 6, 18)}deg)`,
    opacity: depth === 1 ? 0.5 : 0,
    filter: depth === 1 ? "blur(2px)" : "blur(6px)",
    zIndex: 40 - depth,
    pointerEvents: "none",
  };
};

const PageCardComponent = ({ offset = 0, children }) => {
  const isActive = offset === 0;
  return (
    <div
      className={nn.container}
      style={getCardStyle(offset)}
      data-active={isActive}
      aria-hidden={!isActive}
    >
      <div className={nn.inner} data-scroll>
        {children}
      </div>
    </div>
  );
};

PageCardComponent.propTypes = {
  offset: PropTypes.number,
  children: PropTypes.node,
};

export default PageCardComponent;
