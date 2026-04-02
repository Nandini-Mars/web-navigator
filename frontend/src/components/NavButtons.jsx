import React from "react";

const NavButtons = ({ currentIndex, total, onNext, onPrev }) => {
  return (
    <div className="nav-buttons" style={{ marginTop: "20px" }}>
      <button onClick={onPrev} disabled={currentIndex === 0}>
        Prev
      </button>

      <span style={{ margin: "0 10px" }}>
        {total > 0 ? `${currentIndex + 1} / ${total}` : "0 / 0"}
      </span>

      <button onClick={onNext} disabled={currentIndex === total - 1}>
        Next
      </button>
    </div>
  );
};

export default NavButtons;
