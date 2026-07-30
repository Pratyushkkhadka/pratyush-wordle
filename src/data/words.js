

const words = [

  "apple",
  "crane",
  "plant",
  "brick",
  "house",
  "table",
  "chair",
  "water",
  "earth",
  "light",
  "music",
  "river",
  "cloud",
  "stone",
  "green",
  "smart",
  "phone",
  "world",
  "heart",
  "dream",
  "train",
  "bread",
  "power",
  "money",
  "happy"

];



export function getRandomWord(){

  const randomIndex =
    Math.floor(
      Math.random() * words.length
    );

  return words[randomIndex];

}