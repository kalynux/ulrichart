import { useState } from "react";
import SpeedDial from "@mui/material/SpeedDial";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import SpeedDialAction from "@mui/material/SpeedDialAction";
import { MdDownload, MdPhone, MdWhatsapp } from "react-icons/md";
import utils from "../../functions/utils/utils";

const actions = [
  { icon: <MdDownload />, name: "Download CV" },
  { icon: <MdPhone />, name: "Call" },
  { icon: <MdWhatsapp />, name: "Message" },
];

const FloatingBtnComponent = () => {
  const [open, setOpen] = useState(false);

  const handleAction = (type) => {
    if (type === "Call") {
      window.open("tel:+237672745831");
    } else if (type === "Message") {
      window.open("https://wa.me/237672745831");
    } else {
      utils.downloadCV();
    }
  };

  return (
    <SpeedDial
      ariaLabel="Quick contact actions"
      sx={{
        position: "absolute",
        bottom: "1.25rem",
        right: "1.25rem",
        "& .MuiSpeedDial-fab": {
          background: "linear-gradient(120deg, #7c5cff 0%, #22d3ee 100%)",
          color: "#0a0a14",
          boxShadow: "0 12px 30px -8px rgba(124, 92, 255, 0.7)",
          "&:hover": {
            filter: "brightness(1.08)",
          },
        },
      }}
      icon={<SpeedDialIcon />}
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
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
