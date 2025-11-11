import React from 'react';
import Home from "../components/Home/Home";
import Sunny from "../components/Sunny/Sunny";
import Winter from "../components/Winter/Winter";
import Leaderboard from '../components/Leaderboard/Leaderboard';

const routes = [
  { path: '/', element: <Home /> },
  { path: '/sunny', element: <Sunny /> },
  { path: '/winter', element: <Winter /> },
  { path: '/leaderboard', element: <Leaderboard /> }
]

export default routes
