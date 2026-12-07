const kuva = document.getElementById("possukuva");
kuva.addEventListener ("click", function(){
    isoRoh();
});

window.addEventListener("pointerdown", function(){
    tarinaBiisi();
},{once: true});