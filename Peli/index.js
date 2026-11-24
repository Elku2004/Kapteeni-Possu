function peliOhiSound(){
    playSound("sounds/röh.mp3");
}

const kuva = document.querySelector("kuvapainike")
kuva.addEventListener ("click", function(){
    peliOhiSound();
});
