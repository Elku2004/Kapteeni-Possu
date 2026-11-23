// palauttaa NodeList
const keys = document.querySelectorAll(".keybindings button");

const keybindingList = []

keys.forEach(function(button){
  // lisätään painikkeet listaan
  keybindingList.push(button.textContent);
});

// iteraatio NodeListin läpi
keys.forEach(function (button){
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
        const i = keybindingList.indexOf(vanha);
        keybindingList[i] = event.key
      }
      window.removeEventListener("keydown", handleKeydown); 
    }
  });
});