import { Pie } from 'react-chartjs-2';
import Chart from 'chart.js/auto';
import { updateChart } from './helpers.js';
import React from 'react';
import { useEffect, useState } from 'react';
import '../App.css';
import img01 from '../../static/images/img01.png';
import { addDoc, doc, getDoc, collection } from 'firebase/firestore';
import { db } from '../config/firebase';

let lcolor = 'grey';
let rcolor = 'grey';
const PieChart = (props) => {
  const [lcolor, setLColor] = useState(props.leftColor);
  const [rcolor, setRColor] = useState(props.rightColor);
  const [lVote, setLVote] = useState('');
  const [rVote, setRVote] = useState('');

  // retrieves color when new pokemon appears

  let data = {
    labels: [rVote, lVote],
    datasets: [
      {
        label: 'My First Dataset',
        data: [rVote, lVote],
        backgroundColor: [rcolor, lcolor],
        borderWidth: 0,
      },
    ],
  };

  let options = {
    plugins: {
      tooltip: {
        enabled: false,
      },
    },
    hover: {
      mode: null,
    },
  };

  useEffect(() => {
    if (props.lefty == 'true') {
      setLColor(props.typeColor);
      setLVote(props.id);
    }
    if (props.lefty == 'false') {
      setRColor(props.typeColor);
      setRVote(props.id);
    }
  }, [data]);

  useEffect(() => {
    setLColor(props.leftColor);
    setRColor(props.rightColor);
  }, [props.leftColor, props.rightColor]);

  const colorUpdate = (color, number) => {
    return (data.labels[number] = color);
  };

  return (
    <>
      {' '}
      <div clasName="title">Win Record</div>
      <img className="pokeball" src={img01} alt="pokemon" height="50px" width="50px"></img>
      <Pie data={data} options={options} />
    </>
  );
};

export default PieChart;
