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
            colorScreen.style.backgroundColor = '#DB2626'
            break;
        case 2:
            colorScreen.style.backgroundColor = '#E88425'
            break;
        case 3:
            colorScreen.style.backgroundColor = '#EDD93F'
            break;
        case 4:
            colorScreen.style.backgroundColor = '#68BF41'
            break;
        case 5:
            colorScreen.style.backgroundColor = '#4695B8'
            break;
        case 6:
            colorScreen.style.backgroundColor = '#543F9E'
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
            score += 30 * kierros
            score = pisteet(kierros);
            playerNumbers.push(pressedKey + 1)
        } else {
            kuluvaAika--;
            timerBar.style.width = oneSecond * kuluvaAika + "%";
            score -= 5
            pisteet(score) 
            roh();
            if (kuluvaAika == 0) { //Peli ohi
                timerBar.style.width = "0%";
                gameOver();
                clearInterval(countDown);
            } 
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
            clearInterval(countDown);
            timerBar.style.width = '100%'
            kierros += 1
            aika -= 10
            startGame(kuinkaMonta, kierros, aika)
            clearInterval(countDown); // enterin kohdalla ajastin tekee jotain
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
            timerStart();// kutsutaan timerin(ajastimen) aloitus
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
function pisteet(score) {
    if (score <= 0) {
        score = 0
        let naytascore = "00000"
        scoreDisplay.textContent = `SCORE: ${naytascore}`
    } else if(score < 99999) {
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
    let userScore = document.getElementById('displayUserScore')
    userScore.textContent = `SCORE: ${naytascore}`

}

//timer tässä
const timerBar = document.querySelector(".timerAnimoitu");
const fulltimerBar = document.querySelector(".timerProgress");

function timerStart() {
    const kierrosAika = 15; // täysi aika
    kuluvaAika = kierrosAika; // sekuntit alkaa täydestä ajasta
    oneSecond = 100 / kierrosAika // kuinka paljon progress baria vähennetään sekuntissa
    // Aika alkakoon!
    countDown = setInterval(function() {
        kuluvaAika--; //  vähentyy
        if (kuluvaAika <= 0) {
            timerBar.style.width = "0%";
            gameOver();
            clearInterval(countDown);
        } else {
            timerBar.style.width = oneSecond * kuluvaAika + "%"; // muuttaa leveyden sekuntien mukaan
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
const colors = ['#DB2626', '#E88425', '#EDD93F', '#68BF41', '#4695B8', '#543F9E']
// pitää lisätä kutsu timerille koska poistin sen et voin pullaa ja unohin miten  se tehään ok
let win = true;
let done = true;
let gameIsOn = false
let countDown;
let kuluvaAika;
let progressWidth;
let oneSecond;