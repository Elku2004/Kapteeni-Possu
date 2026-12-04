let i = 0;
function animoi(){
    i++;
    if (i == 1920){
        i = 0;
    }
    document.body.style.backgroundPosition = `${i}px 0px`;
};

setInterval(animoi,50);

let klikkaukset = localStorage.getItem("määrä");
if (klikkaukset < 1000){
    const logokuva = document.getElementById("possukuva");
    logokuva.addEventListener("click", function(){
        logokuva.src = "img/iso possu vink.png";    
        setTimeout(function(){
            logokuva.src = "img/iso possu.png";
        }, 200);
    });
}