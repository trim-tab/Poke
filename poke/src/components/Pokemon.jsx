import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import {
  randomize,
  randomize879,
  randomize150,
  getRandomInt,
  nameFormat,
  colorPicker,
} from './helpers';
import PieChart from './PieChart';
import ColorSwatch from './ColorSwatch';
import { Button } from './Button.style';
import { pokeTypeColorArr } from './colors.js';
import { db } from '../config/firebase';
import {
  getDocs,
  collection,
  addDoc,
  getDoc,
  query,
  where,
  onSnapshot,
  doc,
  setDoc,
} from 'firebase/firestore';
// pulls in the Pokedex API
const Pokemon = ({ onColorChange, onIdChange, onErrChange, onInitPoke, onFlip, ...props }) => {
  let number = 1;
  let staticPoke = 2;

  const [pokeData, setPokeData] = useState([]);
  const [pokeId, setPokeId] = useState([]);
  const [pokeVote, setPokeVote] = useState(0);
  const [id, setPokemon] = useState({ number });
  const [pokemonData, setPokemonData] = useState([]);
  const [pokemonType, setPokemonType] = useState('');
  const [colorState, setColorState] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [collect, setCollection] = useState('');
  const [initPokeColor, setInitPokeColor] = useState('');
  const [flag, setFlag] = useState('true');
  const pokeDataCollectionRef = collection(db, 'pokeData');
  const pokeDataCollectionRef151 = collection(db, 'pokeData151');
  const pokeDataCollectionRef879 = collection(db, 'pokeData879');
  let startColor = 'goldenrod';
  useEffect(() => {
    const getPokeData = async () => {
      try {
        const data = await getDocs(pokeDataCollectionRef);
        const filteredData = data.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      } catch (err) {
        console.error(err);
      }
    };
    getPokeData();
  }, []);

  useEffect(() => {
    const getPokeData151 = async () => {
      try {
        const data = await getDocs(pokeDataCollectionRef151);
        const filteredData = data.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      } catch (err) {
        console.error(err);
      }
    };
    getPokeData151();
  }, []);

  useEffect(() => {
    const getPokeData879 = async () => {
      try {
        const data = await getDocs(pokeDataCollectionRef879);
        const filteredData = data.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      } catch (err) {
        console.error(err);
      }
    };
    getPokeData879();
  }, []);

  const getPokemon = async (id) => {
    const toArray = [];
    try {
      const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
      const res = await axios.get(url);
      toArray.push(res.data);
      setPokemonType(res.data.types[0].type.name);
      setPokemonData(toArray);
      // pushes color back to parent then to pie
      onColorChange(colorPicker(pokeTypeColorArr, res.data.types[0].type.name));
      setColorState(colorPicker(pokeTypeColorArr, res.data.types[0].type.name));
    } catch (e) {
      console.log(e);
    }
  };

  const getInit = async (id) => {
    const toArray = [];
    try {
      const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
      const res = await axios.get(url);
      toArray.push(res.data);
      setPokemonType(res.data.types[0].type.name);
      setPokemonData(toArray);
      //
      const myPromise = new Promise((resolve, reject) => {
        startColor = colorPicker(pokeTypeColorArr, res.data.types[0].type.name);
        console.log('color3' + startColor);
        setTimeout(() => {
          resolve(startColor);
          reject('bar');
        }, 300);
      });

      myPromise.then(onInitPoke(startColor));
    } catch (e) {
      console.log(e);
    }
  };

  // get random pokemon
  // then set id to pokedex number
  const getVotes = async (id, collect) => {
    const docRef = doc(db, collect, id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      // console.log('Vote:', docSnap.data().vote);
      onIdChange(docSnap.data().vote);
    } else {
      // docSnap.data() will be undefined in this case
      console.log('error');
    }
  };

  // 1.Check if id is in database
  // if pokemon is in the db a vote is added to that pokemon
  const checkId = async (collect) => {
    let myPromise = new Promise(async function (resolve, reject) {
      let pokeVote = 0;
      // "Producing Code" (May take some time)
      const q = query(collection(db, collect), where('id', '==', pokeId));
      const querySnapshot = await getDocs(q);
      // 2. if id => add vote count to entry
      if (pokeId.length === 0) {
      } else {
        querySnapshot.forEach((doc) => {
          // doc.data() is never undefined for query doc snapshots
          // console.log(doc.id, ' => ', doc.data());
          // if database id matches entry increment vote count
          if (doc.data().id === pokeId) {
            setPokeVote(pokeVote++);
            getVotes(doc.id, collect);
          }
        });
      }
      resolve(); // when successful
      reject();
    });

    return Promise.catch(function (error) {
      throw error;
    });
  };

  // 3. if no id => add id and vote 0
  // function that if pokemon is not in db entry is added
  const popPokeId = async (collect) => {
    if (pokeVote === 0) {
      await addDoc(pokeDataCollectionRef, { id: pokeId, vote: pokeVote });
    } else {
      const dbRef = collection(db, collect);
      addDoc(dbRef, { id: pokeId, vote: pokeVote })
        .then((docRef) => {
          setDoc(doc(db, collect, docRef.id), {
            id: pokeId,
            vote: pokeVote,
          });
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  useEffect(() => {
    getPokemon(number);
    getInit(number);
    setCollection('pokeData');
    setPokeId(number);
    checkId(collect)
      .catch(function (error) {})
      .then(popPokeId(collect));
  }, []);

  // function that chooses whether 151 are populated or 879

  const pokeNum = () => {
    // if (props.is150 == 'true') {
    number = props.number;
    setCollection('pokeData');
    // } else {
    //   number = props.number;
    //   number = randomize879();
    //   setCollection('pokeData');
    // }
  };
  // displays a new random pokemon onclick
  // const handleClick = (e) => {
  //   e.preventDefault();
  //   getPokemon(number);
  //   setPokeId(number);
  //   checkId(collect)
  //     .catch(function (error) {
  //       onErrChange('The system is down! Too much traffic.  Come back later.');
  //     })
  //     .then(popPokeId(collect));
  // };

  // changes opposite pokemon when random number is chosen in container
  useEffect(() => {
    pokeNum();
    getPokemon(number);
    setPokeId(number);
    checkId(collect)
      .catch(function (error) {
        onErrChange('The system is down! Too much traffic.  Come back later.');
      })
      .then(popPokeId(collect));
  }, [props.number]);

  return (
    <div>
      {pokemonData.map((data) => {
        return (
          <>
            <div>
              <img className="pokeSprite" src={data.sprites['front_default']} />
              <div className="pokeName">{data.name.toUpperCase()}</div>
              <div>
                <Button
                  color={colorPicker(pokeTypeColorArr, data.types[0].type.name)}
                  title={'foo'}
                >
                  {pokemonType.toUpperCase()}
                </Button>
              </div>
            </div>
          </>
        );
      })}
    </div>
  );
};

export default Pokemon;
