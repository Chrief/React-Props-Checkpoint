// players.js
// Array of player objects
import image1 from "./assets/Kilian.jpeg";
import image2 from "./assets/Cristiano.jpeg";
import image3 from "./assets/Halland.PNG";
import image4 from "./assets/Salah.jpeg";
const players = [
  {
    name: "Kylian Mbappé",
    team: "Paris Saint-Germain",
    nationality: "French",
    jerseyNumber: 7,
    age: 25,
    imageUrl: image1,
  },
  {
    name: "Cristiano Ronaldo",
    team: "Al Nassr",
    nationality: "Portuguese",
    jerseyNumber: 7,
    age: 39,
    imageUrl: image2,
  },
  {
    name: "Mohamed Salah",
    team: "Liverpool FC",
    nationality: "Egyptian",
    jerseyNumber: 11,
    age: 38,
    imageUrl: image4,
  },
  {
    name: "Erling Haaland",
    team: "Manchester City",
    nationality: "Norwegian",
    jerseyNumber: 9,
    age: 24,
    imageUrl: image3,
  },
];

// Export the array to use it in other files
export default players;
