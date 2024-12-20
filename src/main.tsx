import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import ArtistTrackSelection from "./screens/ArtistTrackSelection.tsx";
import GetStarted from "./screens/GetStarted.tsx";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <React.StrictMode>
      <Routes>
        <Route path="/" Component={GetStarted} />
        <Route path="/selection" Component={ArtistTrackSelection} />
      </Routes>
    </React.StrictMode>
  </BrowserRouter>,
);
