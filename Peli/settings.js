const keys = document.querySelectorAll(".keybindings button");

keys.forEach(function (button){
  button.addEventListener("click", function(){
    button.textContent = "press a key";

    window.addEventListener("keydown", handleKeydown);

    function handleKeydown(event) {
      button.textContent = event.key;
      window.removeEventListener("keydown", handleKeydown);
    }
  });
});
