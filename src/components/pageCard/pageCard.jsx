import React, { Children } from "react";
import nn from "./pageCard.module.css";
import cnn from "classnames";

const PageCardComponent = ({
  isActive = false,
  isNotActive = false,
  children,
  style,
}) => {
  return (
    <div
      style={style}
      className={cnn(
        nn.container,
        isNotActive ? nn.in_active : !isActive ? nn.hide : ""
      )}
    >
      {children}
    </div>
  );
};

export default PageCardComponent;
