const oletus = ["q", "w", "e", "a", "s", "d"];

function lataa(){
  const nappaimet = localStorage.getItem("keybindings");
  if (!nappaimet){
    return [...oletus];
  }
  return JSON.parse(nappaimet);
}

function tallenna(nappaimet){
  localStorage.setItem("keybindings", JSON.stringify(nappaimet));
}

function nollaa(){
  localStorage.removeItem("keybindings");
  return [...oletus];
}