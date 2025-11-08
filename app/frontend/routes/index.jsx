import React from 'react';
import Home from "../components/Home/Home";
import Sunny from "../components/Sunny/Sunny";
import Winter from "../components/Winter/Winter";

const routes = [
  { path: '/', element: <Home /> },
  { path: '/sunny', element: <Sunny /> },
  { path: '/winter', element: <Winter /> },
]

export default routes
