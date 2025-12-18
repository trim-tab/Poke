import React from 'react';
import PieChart from './PieChart';

function ImageCat() {
  return (
    <ul className="list-group list-group-horizontal ">
      <li className="list-group-item">
        <img src="./src/assets/cat1.jpg" id="cat" alt="cat1.jpg"></img>
      </li>
      <li className="list-group-item" id="pie">
        <PieChart />
      </li>
      <li className="list-group-item">
        <img src="./src/assets/cat2.jpg" id="cat" alt="cat1.jpg"></img>
      </li>
    </ul>
  );
}
export default ImageCat;
