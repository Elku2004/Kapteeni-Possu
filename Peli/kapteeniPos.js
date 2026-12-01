"use strict";

// jos logoa painaa niin boom
const kuva = document.getElementById("possukuva");
kuva.addEventListener ("click", function(){
    isoRoh();
});

window.addEventListener("pointerdown", function(){
  outoBiisi();
},{once: true});

function randomNumero() {
    return parseInt(Math.floor(Math.random() * 6 + 1));
}

function naytaVari(num) {
    switch (num) {
        case 1:
            colorScreen.style.backgroundColor = 'red'
            break;
        case 2:
            colorScreen.style.backgroundColor = 'orange'
            break;
        case 3:
            colorScreen.style.backgroundColor = 'yellow'
            break;
        case 4:
            colorScreen.style.backgroundColor = 'green'
            break;
        case 5:
            colorScreen.style.backgroundColor = 'blue'
            break;
        case 6:
            colorScreen.style.backgroundColor = 'purple'
            break;
    }
}

const gameButtonOne = document.getElementById("gameButtonOne")
const gameButtonTwo = document.getElementById("gameButtonTwo")
const gameButtonThree = document.getElementById("gameButtonThree")
const gameButtonFour = document.getElementById("gameButtonFour")
const gameButtonFive = document.getElementById("gameButtonFive")
const gameButtonSix = document.getElementById("gameButtonSix")
const gameButtons = [gameButtonOne, gameButtonTwo, gameButtonThree, gameButtonFour, gameButtonFive, gameButtonSix]
const keybindings = lataa();

//Kun painetaan
function keyPressed(e) {
    if (keybindings.includes(e.key)) {
        console.log(e)
        let pressedKey = keybindings.indexOf(e.key);
        gameButtons[pressedKey].style.background = 'black';
        colorScreen.style.backgroundColor = colors[pressedKey];
        console.log("oikea painike")
    }
}

//Kun päästää irti
function keyLetGo(e) {
    if (keybindings.includes(e.key)) {
        colorScreen.style.backgroundColor = 'black';
        let pressedKey = keybindings.indexOf(e.key);
        gameButtons[pressedKey].style.backgroundColor = '';
        if (numbers[varikierros] === pressedKey + 1) {
            varikierros += 1;
            score = pisteet(kierros);
            playerNumbers.push(pressedKey + 1)
        } else {
            roh();
        }
    }}

//buttonsActivate mahdollistaa näppäinten uudelleenkäyttöönoton
function buttonsActivate() {

    //Kun näppäin painetaan alas, painettu näppäin muuttuu mustaksi ja teletappinäyttö näyttää painetun värin
    addEventListener("keydown", keyPressed)

    //Kun päästetään painikkeesta irti
    addEventListener("keyup", keyLetGo)

}

//Ottaa painikkeet pois käytöstä kun värejä näytetään
function buttonsDeactivate () {
    removeEventListener("keydown", keyPressed)
    removeEventListener("keyup", keyLetGo)
}

/*Enter -painiketta painaessa tarkistaa: 
    1. Onko peli aloitettu, jos ei aloittaa sen 
    2. Jos numerot on oikein, jatkaa seuraavalle kierrokselle 
*/
function enterKeyEvent (e) {
    if (e.key === "Enter")
        if (gameIsOn === false) {
            startGame(kuinkaMonta, kierros, aika)
        } else if(playerNumbers.length == numbers.length) {
            console.log("Kierros ohi!")
            kierros += 1
            aika -= 10
            startGame(kuinkaMonta, kierros, aika)
            clearInterval(ajastin); // enterin kohdalla ajastin tekee jotain
            // tää pitää korjata
        } else {
            roh()
        }
}

addEventListener ("keyup", enterKeyEvent)

//startGame funktion sisällä. kuinkaMonta + kierros on värien määrä joka näytetään.
function startRound (kuinkaMonta, kierros) {
    //Vaihtaa väriä raja-muuttujan arvon mukaan, jotta määrä voi kasvaa kierrosten noustessa
    kuinkaMonta += kierros
    let i = 0;
    //Tekee kierrosten verran värejä, sekunnin välein
    const pelaaPeli = setInterval(function() {
        if (i >= kuinkaMonta) {
            buttonsActivate();
            colorScreen.style.backgroundColor = 'black'
            colorScreenText.textContent = ''
            clearInterval(pelaaPeli);
            setInterval(ajastin); // kutsutaan timerin(ajastimen) aloitus
            // tää Interval aiheuttaa ton flickering, setTimeout ei aiheuta.
            // jos sen ajan määrän pystyis tallentaan muuttujaan ja siitä aika jatkuis seuraavalla kierroksella 
            // nii saattais toimia paremmin?
            return;
        }
        num = randomNumero();
        naytaVari(num)
        colorScreenText.textContent = i + 1
        numbers.push(num)
        i++;
        console.log(i)
        }, 1000)
}

//Näyttää annetut pisteet ja palauttaa pisteet että se tallennetaan
function pisteet(kierros) {
    score += 30 * kierros
    if (score < 99999) {
        let naytascore = ("000" + score).slice(-5)
        scoreDisplay.textContent = `SCORE: ${naytascore}`
    } else {
        scoreDisplay.textContent = `SCORE: ${score}` 
    }
    return score;
}

//Aloittaa pelin ja muuttaa gameIsOn todeksi, kun peli käynnistetään
function startGame(kuinkaMonta, kierros, aika) {
    if (gameIsOn === false) {
        gameIsOn = true
    }
    buttonsDeactivate();
    startRound(kuinkaMonta, kierros, aika);
}

//Game Over ilmestyy, kun tätä funktiota kutsutaan
function gameOver () {
    removeEventListener ("keyup", enterKeyEvent)
    buttonsDeactivate();
    const gameOverScreen = document.getElementById("gameOver")
    gameOverScreen.style.display = 'flex'

}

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

// Määritellään muuttujia
const colorScreen = document.getElementById("colorChangingBox");
const colorScreenText = document.getElementById("gameRounds")
colorScreen.style.backgroundColor = 'black'
let num = 0;
let kierros = 1;
let varikierros = 0;
let kuinkaMonta = 3;
let aika = 1000;
let score = 0;
let scoreDisplay = document.getElementById("score");
const numbers = []; 
const playerNumbers = [];
const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'purple']
// pitää lisätä kutsu timerille koska poistin sen et voin pullaa ja unohin miten  se tehään ok
let win = true;
let done = true;
let gameIsOn = false

/*function intervalTesti () {}
    setInterval(function(){
        console.log("moi")
        return;
    }, 2000)

let se = intervalTesti();
setTimeout(function() {
    console.log(se);
    clearInterval(se);
}, 10000) */
