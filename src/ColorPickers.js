import React from "react";
import {useState} from "react";
import "./index.css";


export default function ColorPickers() {
const [selectedColor, setSelectedColor] = useState({hex: null, name: null})
const [focusedIndex, setFocusedIndex] = useState(null);


const colors = [
    { name: "Red", hex: "#FF0000" },
    { name: "Green", hex: "#00FF00" },
    { name: "Blue", hex: "#0000FF" },
    { name: "Yellow", hex: "#FFFF00" },
    { name: "Cyan", hex: "#00FFFF" },
    { name: "Magenta", hex: "#FF00FF" }
];

  function handleKeyDown(e, index) {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      setSelectedColor(colors[index]);
      setFocusedIndex(null);
    }
  };

  function handleMouseOver(index) {
    setFocusedIndex(index);
  } 

  function handleMouseLeave(index) {
    setFocusedIndex(null);
  }

  function handleClick(color) {
    setSelectedColor(color);
    setFocusedIndex(null);
  }

  return (
    <div className="color-picker">
      <h1>Seleccionador de colores</h1>

      <div className="color-list">
        {colors.map((color, index) => ( 
          <div
            key={index}
            className={`color-item ${focusedIndex === index ? "focused" : ""}`}
            style={{ backgroundColor: color.hex }}
            onMouseOver={() => handleMouseOver(index)}
            onMouseLeave={handleMouseLeave}
            tabIndex={0}
            onClick={() => handleClick(color)}
            onFocus={() => setFocusedIndex(index)}
            onBlur={() => setFocusedIndex(null)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          >
            {focusedIndex === index && selectedColor.hex !== color.hex && (
              <span className="color-name">{color.name}</span>
            )}
            {selectedColor.hex === color.hex && (
              <span className="color-code">{color.hex}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};