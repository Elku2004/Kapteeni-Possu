let i = 0;
function animoi(){
    i++;
    document.body.style.backgroundPosition = `${i}px 0px`;
};

setInterval(animoi,50);

const kuva = document.getElementById("possukuva");
kuva.addEventListener("click", function(){
    kuva.src = "img/iso possu vink.png";
    
    setTimeout(function(){
        kuva.src = "img/iso possu.png";
    }, 200);

});