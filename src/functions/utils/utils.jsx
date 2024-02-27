import React, { Component } from "react";
import my_cv from "../../assets/document/Ulrich_CV.pdf";

export default class utils extends Component {
  static downloadCV() {
    const pdfUrl = my_cv;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "DEV_Ulrich_CV.pdf";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
