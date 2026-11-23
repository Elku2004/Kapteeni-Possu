const oletus = ["a", "s", "d", "f", "g", "h"];

function lataa(){
  const nappaimet = localStorage.getItem("keybindings");
  if (!nappaimet){
    return oletus;
  }
  return JSON.parse(nappaimet);
}

function tallenna(nappaimet) {
  localStorage.setItem("keybindings", JSON.stringify(nappaimet));
}