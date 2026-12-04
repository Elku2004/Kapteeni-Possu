// jos logoa painaa niin boom
const kuva = document.getElementById("possukuva");
kuva.addEventListener ("click", function(){
    isoRoh();
});

window.addEventListener("pointerdown", function(){
    vauhtiBiisi();
},{once: true});