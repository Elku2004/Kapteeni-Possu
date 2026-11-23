// palauttaa NodeList
const keys = document.querySelectorAll(".keybindings button");

// iteraatio NodeListin läpi
keys.forEach(function (button){
  button.addEventListener("click", function(){
    button.textContent = "press a key";

    window.addEventListener("keydown", handleKeydown);

    //TODO estä saman napin laittaminen
    function handleKeydown(event) {
      button.textContent = event.key;
      window.removeEventListener("keydown", handleKeydown);
    
    }
  });
});
