import './App.css';
import { Pie } from 'react-chartjs-2';
import Chart from 'chart.js/auto';
import Pokemon from './components/Pokemon';
import PieChart from './components/PieChart';
import { useState, useEffect } from 'react';
import img02 from '../static/images/img02.png';
import Auth from './components/Auth';
import Logout from './components/Logout';
import Rotate from './components/Rotate';
import Scape from './components/Scape';

function App() {
  return (
    <>
      <Scape />
    </>
  );
}

export default App;
