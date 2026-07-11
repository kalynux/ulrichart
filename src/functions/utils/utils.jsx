import my_cv from "../../assets/document/Ulrich_CV.pdf";

const utils = {
  downloadCV() {
    const link = document.createElement("a");
    link.href = my_cv;
    link.download = "DEV_Ulrich_CV.pdf";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },
};

export default utils;
