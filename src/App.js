import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import SingleMovie from "./SingleMovie";
import Favourites from "./Favourites";
import "./App.css";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movie/:id" element={<SingleMovie />} />
      <Route path="/favourites" element={<Favourites />} />
    </Routes>
  );
};


export default App;