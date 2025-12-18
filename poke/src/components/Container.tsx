import '../App.css';
import { Pie } from 'react-chartjs-2';
import Chart from 'chart.js/auto';
import Pokemon from './Pokemon';
import PieChart from './PieChart';
import { useState, useEffect } from 'react';
import img02 from '../../static/images/img02.png';
import Auth from './Auth';
import Logout from './Logout';
import Rotate from './Rotate';
import Scape from './Scape';
import { randomize879, randomize150 } from './helpers';

function Container() {
  const [typeColor, setColorState] = useState('');
  const [id, setIdState] = useState('');
  const [lefty, setLefty] = useState('');
  const [righty, setRighty] = useState('');
  const [leftCount, setLeftCount] = useState(0);
  const [rightCount, setRightCount] = useState(0);
  const [lastClickedLeft, setLastClickedLeft] = useState(0);
  const [lastClickeRight, setLastClickedRight] = useState(0);
  const [errMsg, setErrMsg] = useState('');
  const [is150, setIs150] = useState('true');
  const [isCat, setIsCat] = useState('true');
  const [isClick, setIsClick] = useState('false');
  const [number, setNumber] = useState(0);
  const [flag, setFlag] = useState(true);
  const [initColor, setInitColor] = useState('');
  const [newPokemonLeft, setNewPokemonLeft] = useState(0);
  const [newPokemonRight, setNewPokemonRight] = useState(0);
  const [leftColor, setLeftColor] = useState('');
  const [rightColor, setRightColor] = useState('');
  const [flip, setFlip] = useState(true);
  const [pokeNumberMessage, setPokeNumberMessage] = useState('There are more than 151 Pokemon');
  const [catMessage, setCatMessage] = useState('I want Cats.');
  let isOn = true;

  useEffect(() => {
    if (flag && initColor != '') {
      setLeftColor(initColor);
      setFlag(false);
    } else if (initColor != '') {
      setRightColor(initColor);
      setFlag(true);
    }
  }, [initColor]);

  const leftCounter = () => {
    setLeftCount((leftCount) => leftCount + 1);
  };

  const rightCounter = () => {
    setRightCount((rightCount) => rightCount + 1);
  };
  const handleColorChange = (value) => {
    setColorState(value);
  };
  const handleIdChange = (value) => {
    setIdState(value);
  };

  const handleErrChange = (value) => {
    setErrMsg(value);
  };

  const handleInitPoke = (value) => {
    setInitColor(value);
  };
  const handleFlip = (value) => {
    setFlip(value);
  };

  // takes in the l+r count and returns a number and letter ie "0l"
  const alterKey = (key, letter) => {
    return key + letter;
  };

  // changes state of lastClicked bool
  const lastClickedSet = () => {
    if (lefty === 'true') {
      setLastClickedLeft(1);
    }
    if (lefty === 'false') {
      setLastClickedLeft(0);
    }
  };

  useEffect(() => {
    if (is150) setNumber(randomize150());
    else {
      setNumber(randomize879);
    }
  }, [isClick]);

  const clicker = () => {
    if (isClick == 'true') {
      setIsClick('false');
    } else {
      setIsClick('true');
    }
  };
  const handleLeftClick = () => {
    clicker();
    setNewPokemonRight(number);
    // sets local storage to have a key sequenced 0l... and the color value
    leftCounter();
    setLefty('true');
    setRighty('false');
    lastClickedSet();
  };

  const handleRightClick = () => {
    clicker();
    setNewPokemonLeft(number);
    // sets local storage to have a key sequenced 0r... and the color value
    rightCounter();
    setRighty('true');
    setLefty('false');
    lastClickedSet();
  };

  const handleOptionClick = () => {
    // changes button message
    // flag to change the helper function "Randomize" used in Pokemon in
    if (is150 == 'true') {
      setPokeNumberMessage('There are only 151 Pokemon');
    } else {
      setPokeNumberMessage('There are more than 151 Pokemon');
    }
    // boolean to set if clicked
    if (is150 == 'true') {
      setIs150('false');
    } else {
      setIs150('true');
    }
  };

  const handleCatClick = () => {
    // changes button message
    // flag to change the helper function "Randomize" used in Pokemon in
    if (isCat == 'true') {
      setCatMessage('I want Pokemon');
    } else {
      setCatMessage('I want Cats');
    }
    // boolean to set if clicked
    if (isCat == 'true') {
      setIsCat('false');
    } else {
      setIsCat('true');
    }
  };

  return (
    <>
      <div className="container">
        <div className="flex">
          <div className="error">{errMsg}</div>
          <img className="pokemonLogo" src={img02} alt="pokemon" width="250px" height="92px"></img>
          <ul className="list-group list-group-horizontal ">
            <li onClick={handleLeftClick} className="list-group-item">
              <Pokemon
                onColorChange={handleColorChange}
                id={id}
                onIdChange={handleIdChange}
                onErrChange={handleErrChange}
                is150={is150}
                number={newPokemonLeft}
                lefty={lefty}
                onInitPoke={handleInitPoke}
                leftColor={leftColor}
                isOn={isOn}
                onFlip={handleFlip}
              />
            </li>
            <li className="list-group-item">
              <PieChart
                typeColor={typeColor}
                id={id}
                lefty={lefty}
                righty={righty}
                lastClickLeft={lastClickedLeft}
                pokeInit={initColor}
                leftColor={leftColor}
                rightColor={rightColor}
              />
            </li>
            <li onClick={handleRightClick} className="list-group-item">
              <Pokemon
                onColorChange={handleColorChange}
                id={id}
                onIdChange={handleIdChange}
                onErrChange={handleErrChange}
                is150={is150}
                number={newPokemonRight}
                lefty={lefty}
                onInitPoke={handleInitPoke}
                rightColor={rightColor}
                isOn={isOn}
                onFlip={handleFlip}
              />
            </li>
          </ul>
          <div class="botNav">
            <button class="botNavButton" onClick={handleOptionClick}>
              {pokeNumberMessage}
            </button>
            {/* <button class="botNavButton" id="catButton" onClick={handleCatClick}>
              {catMessage}
            </button> */}
          </div>
        </div>
      </div>
    </>
  );
}

export default Container;
