let i = 0;
function animoi(){
    i++;
    if (i == 1920){
        i = 0;
    }
    document.body.style.backgroundPosition = `${i}px 0px`;
};

setInterval(animoi,50);


/* kultainen possu */
const logokuva = document.getElementById("possukuva");

if (Number(localStorage.getItem("määrä")) >= 1000) {
    logokuva.src = "img/iso_possu_gold.png";
} else {
    logokuva.addEventListener("click", function () {
        if (Number(localStorage.getItem("määrä")) < 1000) {
            logokuva.src = "img/iso_possu_vink.png";
            setTimeout(function () {
                if (Number(localStorage.getItem("määrä")) < 1000) {
                    logokuva.src = "img/iso_possu.png";
                }
            }, 200);
        }
    });
}
