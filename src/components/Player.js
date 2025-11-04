// Player.js
import React from "react";
import Card from "react-bootstrap/Card";

// Player component (shows a single player)
const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  const cardStyle = {
    width: "18rem",
    margin: "20px",
    borderRadius: "15px",
    textAlign: "center",
    overflow: "hidden",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
    background:
      "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(235,235,255,0.95))",
  };

  const imageStyle = {
    height: "250px",
    width: "100%",
    objectFit: "cover",
    objectPosition: "top",
    borderTopLeftRadius: "15px",
    borderTopRightRadius: "15px",
  };

  const titleStyle = {
    fontWeight: "bold",
    color: "#0d6efd",
  };

  const textStyle = {
    fontSize: "0.95rem",
    lineHeight: "1.5",
  };

  // On hover, we’ll use inline style logic
  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 8px 25px rgba(13,110,253,0.3)";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
  };

  return (
    <Card
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Card.Img variant="top" src={imageUrl} alt={name} style={imageStyle} />
      <Card.Body>
        <Card.Title style={titleStyle}>{name}</Card.Title>
        <Card.Text style={textStyle}>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey #:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

// Default props (used if data is missing)
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: "N/A",
  imageUrl: "https://via.placeholder.com/150",
};

export default Player;
