import { Modal } from "antd";
import React from "react";
import { themes } from "../../../lib/constants";
import Theme from "./Theme";

const ThemeModal = ({ open, onClose, theme, setTheme }) => {
  return (
    <Modal
      open={open}
      onCancel={onClose}
      // title="Change Theme"
      className="p-0 overflow-hidden border-2 rounded-2xl border-primary-light"
      width={700}
      wrapClassName="p-0"
      classNames={{
        body: "p-0 !bg-transparent",
        content: "!p-0  !bg-transparent",
        header: "text-center text-lg !text-primary rounded-t-lg  !bg-transparent",
        mask: "!bg-transparent",
      }}
      footer={null}
    >
      <div className="bg-primary/5 text-lg rounded-t-lg text-center text-text backdrop-blur-[9.6px] shadow-[0_4px_30px_rgba(0,0,0,0.1)] py-3 w-full">
        Change Theme
      </div>
      <div className="grid place-items-center grid-cols-1 md:grid-cols-3 gap-x-3 gap-y-2 p-2 min-h-80 bg-primary/13 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[5.8px]">
        {themes.map((themeItem) => (
          <Theme 
            key={themeItem.name}
            gradient={themeItem.gradient} 
            theme={themeItem}
            colors={themeItem.colors} 
            onClick={() => {setTheme(themeItem); onClose()}} 
            isActive={theme.name === themeItem.name} 
          />
          ))}
      </div>
    </Modal>
  );
};

export default ThemeModal;
