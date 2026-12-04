        //timer
        const progressBar = document.querySelector(".timerAnimate");

        function timerStart() {
            const fullInterval = 15; // täysi aika
            let interval = 15; // sekuntit
            let checkGameOver = false;

            let countDown = setInterval(() => {
                interval--; //  vähentyy

                let progressWidth = interval / fullInterval * 100; // laskee ja kertoo prosenteiksi progress bar-widthiin

                // timerin kulkiessa:
                if (interval > 0) {
                    progressBar.style.width = progressWidth + "%";
                } else {
                    clearInterval(countDown); // resetoi
                    progressBar.style.width = "0%";
                    let checkGameOver = true;
                }
            }, 1000); // 1000 = 1 s
        }
        
        timerStart();
            return;
        }}, 1000)
        return;
    }


            clearInterval(ajastin); // enterin kohdalla ajastin tekee jotain

setInterval(ajastin); // kutsutaan timerin(ajastimen) aloitus
// tää Interval aiheuttaa ton flickering, setTimeout ei aiheuta.
// jos sen ajan määrän pystyis tallentaan muuttujaan ja siitä aika jatkuis seuraavalla kierroksella 
// nii saattais toimia paremmin?



//timer tässä
const timerBar = document.querySelector(".timerAnimoitu");
const fulltimerBar = document.querySelector(".timerProgress");

let ajastin = function timerStart() {
    const kierrosAika = 15; // täysi aika
    let kuluvaAika = kierrosAika; // sekuntit alkaa täydestä ajasta
    
    let countDown = setInterval(function() {
        kuluvaAika--; //  vähentyy
        let progressWidth = kuluvaAika / kierrosAika * 100; // laskee ja kertoo prosenteiksi progress bar-widthiin

        // timerin kulkiessa:
        if (kuluvaAika != 0) {
            timerBar.style.width = progressWidth + "%"; // muuttaa leveyden sekuntien mukaan
        if (playerNumbers.length === numbers.length) { // tarkistaa onko oikein ???? kysymysmerkki en muistanu tarkasti mikä tän idea oli
            clearInterval(); // tää kans aiheuttaa tota flickeröintii jos painallus menee vääärin
        }
        } else { // muuten tulee game over (ja tää ei toimi)
            timerBar.style.width = "0%";
            gameOver;
        }
    }, 1000); // 1000 = 1 s
}