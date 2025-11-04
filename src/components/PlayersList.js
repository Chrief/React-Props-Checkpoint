// PlayersList.js
import React from "react";
import Player from "./Player";
import players from "../players";

const PlayersList = () => {
  const listStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    animation: "fadeIn 1s ease-in",
  };

  return (
    <div style={listStyle}>
      {players.map((player, index) => (
        <div
          key={index}
          style={{
            animation: `slideUp 0.5s ease ${index * 0.1}s forwards`,
            opacity: 0,
          }}
        >
          <Player {...player} />
        </div>
      ))}
    </div>
  );
};

export default PlayersList;
