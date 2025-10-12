import React from "react";

function Message({ who, meta, text }) {
  return (
    <div className={`msg ${who}`}>
      {meta && <div className="meta">{meta}</div>}
      <div className="text">{text}</div>
    </div>
  );
}

export default Message;
