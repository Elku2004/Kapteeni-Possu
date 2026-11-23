const oletus = ["q", "w", "e", "a", "s", "d"];

function lataa(){
  const nappaimet = localStorage.getItem("keybindings");
  if (!nappaimet){
    // palauttaa kopion oletuksista
    return [...oletus];
  }
  // muutetaan merkkijono listaksi
  return JSON.parse(nappaimet);
}

function tallenna(nappaimet){
  // muutetaan lista merkkijonoksi ja tallennetaan se localStorageen
  localStorage.setItem("keybindings", JSON.stringify(nappaimet));
}

function nollaa(){
  localStorage.removeItem("keybindings");
  return [...oletus];
}