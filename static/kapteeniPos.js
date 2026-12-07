"use strict";

// jos logoa painaa niin boom
const kuva = document.getElementById("possukuva");
kuva.addEventListener ("click", function(){
    isoRoh();
});

// musiikki
window.addEventListener("pointerdown", function(){
  outoBiisi();
},{once: true});

function randomNumero() {
    return parseInt(Math.floor(Math.random() * 6 + 1));
}


const colors = lataaVarit(); // palauttaa listan väreistä
function naytaVari(num) {
    colorScreen.style.backgroundColor = colors[num-1];
}

const keybindings = lataa();
const gameButtonOne = document.getElementById("gameButtonOne")
gameButtonOne.textContent = keybindings[0]
const gameButtonTwo = document.getElementById("gameButtonTwo")
gameButtonTwo.textContent = keybindings[1]
const gameButtonThree = document.getElementById("gameButtonThree")
gameButtonThree.textContent = keybindings[2]
const gameButtonFour = document.getElementById("gameButtonFour")
gameButtonFour.textContent = keybindings[3]
const gameButtonFive = document.getElementById("gameButtonFive")
gameButtonFive.textContent = keybindings[4]
const gameButtonSix = document.getElementById("gameButtonSix")
gameButtonSix.textContent = keybindings[5]
const gameButtons = [gameButtonOne, gameButtonTwo, gameButtonThree, gameButtonFour, gameButtonFive, gameButtonSix]

gameButtons.forEach(function (btn, i) {
    btn.style.backgroundColor = colors[i];
});

//Kun painetaan
function keyPressed(e) {
    //Jos painike kuuluu valitsemiisi painikkeisiin
    if (keybindings.includes(e.key)) {
        //Mones painike valittiin
        let pressedKey = keybindings.indexOf(e.key);
        //Vaihdetaan painetun painikkeen väri pois
        gameButtons[pressedKey].style.background = 'black';
        //Vaihdetaan väriruudun väri vastaamaan valittua väriä
        colorScreen.style.backgroundColor = colors[pressedKey];
    }
}

//Kun päästää irti painikkeesta
function keyLetGo(e) {
    if (keybindings.includes(e.key)) {
        colorScreen.style.backgroundColor = 'black';
        let pressedKey = keybindings.indexOf(e.key);
        //palautetaan napin väri
        gameButtons[pressedKey].style.backgroundColor = colors[pressedKey];

        //Jos painike on oikein; Tarkistaa listasta painetun painikkeen numeron ja generoidun listan arvon
        if (numbers[varikierros] === pressedKey + 1) {
            varikierros += 1;
            score += 30 * kierros
            scoreDisplay.textContent = `PISTEET: ${pisteet(score)}`
            playerNumbers.push(pressedKey + 1);
            //Jos kaikki on oikein, aloittaa uuden kierroksen
            if(playerNumbers.length == numbers.length) {
                clearInterval(countDown);
                timerBar.style.width = '100%'
                kierros += 1
                aika -= 10
                startGame(aika)
                clearInterval(countDown);
            }

        //Jos painallus on väärin
        } else {
            kuluvaAika--;
            timerBar.style.width = oneSecond * kuluvaAika + "%";
            score -= 5
            scoreDisplay.textContent = `PISTEET: ${pisteet(score)}`
            roh();
            if (kuluvaAika == 0) { //Hävisit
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

//startGame funktion sisällä. kuinkaMonta + kierros on värien määrä joka näytetään.
function startRound (aika) {
    //Vaihtaa väriä raja-muuttujan arvon mukaan, jotta määrä voi kasvaa kierrosten noustessa
    if ((kierros + 1) % 2 == 0 & kierros != 1) {
        kuinkaMonta++;
    }
    let i = 0;
    //Tekee kierrosten verran värejä, sekunnin välein
    const pelaaPeli = setInterval(function() {
        if (i >= kuinkaMonta) {
            buttonsActivate();
            colorScreen.style.backgroundColor = 'black'
            colorScreenText.textContent = ''
            clearInterval(pelaaPeli);
            timerStart();
            return;
        }
        num = randomNumero();
        naytaVari(num)
        colorScreenText.textContent = i + 1
        numbers.push(num)
        i++;
        }, aika)
}

//Näyttää annetut pisteet ja palauttaa pisteet että se tallennetaan
function pisteet(score) {
    if (score <= 0) {
        score = 0
        let naytascore = "00000"
        return naytascore;
    } else if (score < 10) {
        let naytascore = ("0000" + score)
    } else if(score < 99999) {
        let naytascore = ("000" + score).slice(-5)
        return naytascore;
    } else {
        return score
    }
}

//Aloittaa pelin ja ottaa painikkeet pois käytöstä ettei pelaaja häiritse värien muuttumista
function startGame(aika) {
    buttonsDeactivate();
    startRound(aika);
}

//Game Over ilmestyy, kun tätä funktiota kutsutaan
function gameOver () {
    buttonsDeactivate();
    const gameOverScreen = document.getElementById("gameOver")
    gameOverScreen.style.display = 'flex'
    windowBlur.style.display = 'flex';
    let userScore = document.getElementById('displayUserScore')
    userScore.textContent = `PISTEET: ${pisteet(score)}`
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

const windowBlur = document.getElementById('opacityhider');

const playButton = document.getElementById('PelaaPeli')
playButton.addEventListener('click', (e) => {
    gameIsOn = true
    beforeGameBox.style.display = 'none'
    windowBlur.style.display = 'none';
    startGame(aika);
})

const beforeGameBox = document.getElementById('beforeGame')

// Määritellään muuttujia
const colorScreen = document.getElementById("colorChangingBox");
const colorScreenText = document.getElementById("gameRounds")
colorScreen.style.backgroundColor = 'black'
let num = 0;
let kierros = 1;
let varikierros = 0;
let kuinkaMonta = 4;
let aika = 1000;
let score = 0;
let scoreDisplay = document.getElementById("score");
//Hyödynnetään voittoehdon tarkistamisessa
const numbers = []; 
const playerNumbers = [];
//Värit, painikkeet + keskimmäinen ruutu
//const colors = ['#DB2626', '#E88425', '#EDD93F', '#68BF41', '#4695B8', '#543F9E'];
let gameIsOn = false;
//Ajastimen muuttujia
let countDown;
let kuluvaAika;
let progressWidth;
let oneSecond;