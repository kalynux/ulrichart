import PropTypes from "prop-types";
import nn from "./pageCard.module.css";
import cnn from "classnames";

const PageCardComponent = ({ isActive = false, isNotActive = false, children }) => {
  return (
    <div
      className={cnn(
        nn.container,
        isActive ? nn.show : isNotActive ? nn.behind : nn.hide
      )}
      aria-hidden={!isActive}
    >
      <div className={nn.inner}>{children}</div>
    </div>
  );
};

PageCardComponent.propTypes = {
  isActive: PropTypes.bool,
  isNotActive: PropTypes.bool,
  children: PropTypes.node,
};

export default PageCardComponent;
