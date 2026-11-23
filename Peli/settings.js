// quearySelectorAll palauttaa NodeList
const keys = document.querySelectorAll(".keybindings button");
// lataa-funktio palauttaa listan kuudesta näppäimestä 
let nappaimet = lataa();


// asetetaan näppäinten merkit html:n buttoneihin
keys.forEach(function(button, i){
  button.textContent = nappaimet[i];
});

// iteraatio NodeListin läpi
keys.forEach(function (button, i){
  button.addEventListener("click", function(){
    
    // otetaan talteen vanha merkki
    const vanha = button.textContent;
    // prompt
    button.textContent = "Paina näppäintä";
    window.addEventListener("keydown", painallus);

    function painallus(event){

      // jos näppäin on jo käytössä > älä tallenna
      if (nappaimet.includes(event.key)){
        button.textContent = "Näppäin on jos käytössä";
        setTimeout(function(){
          button.textContent = vanha;
        }, 2000);
      } 
      else{ 
        button.textContent = event.key;
        nappaimet[i] = event.key; 
        tallenna(nappaimet); // localStorage-tallennus
      }
      window.removeEventListener("keydown", painallus);
    }
  });
});

document.querySelector(".reset").addEventListener("click", function(){
  
  nappaimet = nollaa(); // poistaa localStorage -talletuksen, palauttaa oletusnäppäimet

  // vaihdetaan merkit html:n buttoneihin
  keys.forEach(function(button, i){
    button.textContent = nappaimet[i];
  });
});