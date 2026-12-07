// jos logoa painaa niin boom
const kuva = document.getElementById("possukuva");
kuva.addEventListener ("click", function(){
    isoRoh();
});

// asetetaan nappien ja värivalitsimien värit >>

// funktio palauttaa listan väreistä
let napinVarit = lataaVarit();

const napit = document.querySelectorAll('.keybindings button');
const valitsimet = document.querySelectorAll('#variValitsimet input[type="color"]');

function paivitaVarit(varit) {
  napit.forEach(function(nappi, i){
    nappi.style.backgroundColor = varit[i]; // keybindings -buttonien värit
  });
  valitsimet.forEach(function(valitsin, i){
    valitsin.value = varit[i]; // värivalitsimien värit
  });
}

paivitaVarit(napinVarit);

// kuunnellaan värivalitsimia ja päivitetään värit
valitsimet.forEach(function(valitsin, i) {
  valitsin.addEventListener("input", function(){
    napinVarit[i] = valitsin.value;
    napit[i].style.backgroundColor = valitsin.value;
    tallennaVarit(napinVarit); // tallentaa päivitetyn listan localstorageen
  });
});

// reset
document.querySelector(".resetColors button").addEventListener("click", function(){
  napinVarit = nollaaVarit(); // poistaa localStorage -tallennuksen ja palauttaa oletusvärit
  paivitaVarit(napinVarit);
});




// äänet >>
let biisi = null;

// taustamusa
window.addEventListener("pointerdown", function(){
  if (!biisi) {
    biisi = asetusBiisi();
  }
},{once: true});

// sliderit
const sliders = document.querySelectorAll('.slider input[type="range"]');

const volTallennus = loadMusicVolume();
if (volTallennus !== null) {
  sliders[0].value = volTallennus * 100;
}

sliders[0].addEventListener("input", function () {
  saveMusicVolume(sliders[0].value); // tallentaa arvon localstorageen
  if (biisi) {
    setMusicVolume(biisi);
  }
});

const sfxTallennus = loadSfxVolume();
if (sfxTallennus !== null) {
  sliders[1].value = sfxTallennus * 100;
}
sliders[1].addEventListener("input", function(){
  saveSfxVolume(sliders[1].value);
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

document.querySelector(".resetKeys").addEventListener("click", function(){
  
  nappaimet = nollaa(); // poistaa localStorage -talletuksen, palauttaa oletusnäppäimet

  // vaihdetaan merkit html:n buttoneihin
  keys.forEach(function(button, i){
    button.textContent = nappaimet[i];
  });
});