// ColorSwatch.jsx
import React, { useState } from 'react';

const ColorSwatch = () => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(!isClicked);
  };

  return <div className={isClicked ? 'clickedClass' : 'normalClass'} onClick={handleClick}></div>;
};

export default ColorSwatch;
