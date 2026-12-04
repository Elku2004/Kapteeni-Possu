// jos logoa painaa niin boom
const kuva = document.getElementById("possukuva");
kuva.addEventListener ("click", function(){
    isoRoh();
});

// asetetaan nappien värit
const napinVarit = [
    "#DB2626",
    "#E88425", 
    "#EDD93F", 
    "#68BF41", 
    "#4695B8", 
    "#543F9E"  
];
const napit = document.querySelectorAll('.keybindings button');
napit.forEach((nappi, i) => {
    nappi.style.backgroundColor = napinVarit[i];
});



let biisi = null;

// taustamusa
window.addEventListener("pointerdown", function(){
  if (!biisi) {
    biisi = asetusBiisi();
  }
},{once: true});

// ääniliuku
const slider = document.querySelector('.slider input[type="range"]');

const volTallennus = loadVolume();
if (volTallennus !== null) {
  slider.value = volTallennus * 100;
}

slider.addEventListener("input", function () {
  saveVolume(slider.value); // tallentaa arvon localstorageen
  if (biisi) {
    setVolume(biisi);
  }
});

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
        button.textContent = "Näppäin on jo käytössä";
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