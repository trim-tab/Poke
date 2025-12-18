import React, { useState, useEffect } from 'react';

const Scape = () => {
  //
  const isLandscape = () => window.matchMedia('(orientation:landscape)').matches,
    [orientation, setOrientation] = useState(isLandscape() ? 'landscape' : 'portrait'),
    onWindowResize = () => {
      clearTimeout(window.resizeLag);
      window.resizeLag = setTimeout(() => {
        delete window.resizeLag;
        setOrientation(isLandscape() ? <Rotate /> : 'portrait');
      }, 200);
    };

  useEffect(
    () => (
      onWindowResize(),
      window.addEventListener('resize', onWindowResize),
      () => window.removeEventListener('resize', onWindowResize)
    ),
    []
  );

  return <div>{orientation}</div>;
};

export default Scape;
