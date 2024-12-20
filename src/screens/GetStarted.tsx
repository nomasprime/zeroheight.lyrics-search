import * as React from "react";
import { Link } from "react-router-dom";

function GetStarted() {
  return (
    <>
      <h1>Lyric detective</h1>
      <p>
        Get the lyrics from your favourite artists, and see how much they use a
        certain word
      </p>

      <Link to="/selection">
        <button type="button">Get started</button>
      </Link>
    </>
  );
}

export default GetStarted;
