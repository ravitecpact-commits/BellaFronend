import React from "react";

const Background = ({ gradient, className, theme }) => {
  // Use gradient background from theme or provided gradient
  const gradientStyle = gradient || theme?.gradient || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
  
  return (
    <div
      className={className}
      style={{
        background: gradientStyle,
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
      }}
    />
  );
};

export default Background;
