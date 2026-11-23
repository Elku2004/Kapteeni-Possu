// palauttaa NodeList
const keys = document.querySelectorAll(".keybindings button");

let keybindingList = lataa();

keys.forEach(function(button, i){
  // vaihdetaan button-näppäimet
  button.textContent = keybindingList[i];
});

// iteraatio NodeListin läpi
keys.forEach(function (button, i){
  button.addEventListener("click", function(){
    
    // otetaan talteen vanha painike
    const vanha = button.textContent;
    // prompt
    button.textContent = "press a key";
    window.addEventListener("keydown", handleKeydown);

    function handleKeydown(event){

      // estä saman napin laittaminen
      if (keybindingList.includes(event.key)){
        window.alert("already in use");
        button.textContent = vanha;
      } 
      else {
        button.textContent = event.key;
        // päivitetään keybindingList
        keybindingList[i] = event.key;
        tallenna(keybindingList);
      }
      window.removeEventListener("keydown", handleKeydown); 
    }
  });
});

document.querySelector(".reset").addEventListener("click", function(){
  keybindingList = nollaa();
  // vaihdetaan merkit html:n buttoneihin
  keys.forEach(function(button, i){
    button.textContent = keybindingList[i];
  });
});