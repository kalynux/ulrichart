import * as React from "react";
import SpeedDial from "@mui/material/SpeedDial";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import SpeedDialAction from "@mui/material/SpeedDialAction";
import { MdDownload, MdMenuOpen, MdPhone, MdWhatsapp } from "react-icons/md";
import { my_cv } from "../../assets";
import utils from "../../functions/utils/utils";

const actions = [
  { icon: <MdDownload color="var(--nn-black)" />, name: "Download CV" },
  { icon: <MdPhone color="var(--nn-black)" />, name: "Call" },
  { icon: <MdWhatsapp color="var(--nn-black)" />, name: "Message" },
];

const FloatingBtnComponent = () => {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleAction = (type) => {
    if (type === "Call") {
      window.open("tel:672745831");
    } else if (type === "Message") {
      window.open("https://wa.me/237672745831");
    } else {
      utils.downloadCV();
    }
  };

  return (
    <SpeedDial
      ariaLabel="SpeedDial controlled open example"
      sx={{
        position: "absolute",
        bottom: "1rem",
        right: "1rem",
      }}
      icon={<SpeedDialIcon />}
      onClose={handleClose}
      onOpen={handleOpen}
      open={open}
    >
      {actions.map((action) => (
        <SpeedDialAction
          key={action.name}
          icon={action.icon}
          tooltipTitle={action.name}
          onClick={() => handleAction(action.name)}
        />
      ))}
    </SpeedDial>
  );
};

export default FloatingBtnComponent;
