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

//Kun näppäin painetaan alas
addEventListener("keydown", (e) => {
    switch (e.key) {
        case keybindings[0]:
            gameButtonOne.style.backgroundColor = 'black'
            colorScreen.style.backgroundColor = 'red'
            playerNumbers.push(1)
            break;
        case keybindings[1]:
            gameButtonTwo.style.backgroundColor = 'black'
            colorScreen.style.backgroundColor = 'orange'
            playerNumbers.push(2)
            break;
        case keybindings[2]:
            gameButtonThree.style.backgroundColor = 'black'
            colorScreen.style.backgroundColor = 'yellow'
            playerNumbers.push(3)
            break;
        case keybindings[3]:
            gameButtonFour.style.backgroundColor = 'black'
            colorScreen.style.backgroundColor = 'green'
            playerNumbers.push(4)
            break;
        case keybindings[4]:
            gameButtonFive.style.backgroundColor = 'black'
            colorScreen.style.backgroundColor = 'blue'
            playerNumbers.push(5)
            break;
        case keybindings[5]:
            gameButtonSix.style.backgroundColor = 'black'
            colorScreen.style.backgroundColor = 'purple'
            playerNumbers.push(6)
            break;
    }
})

//Kun päästetään painikkeesta irti
addEventListener("keyup", (e) => {
    console.log(e.key)
    switch (e.key) {
        case keybindings[0]:
            gameButtonOne.style.backgroundColor = ''
            colorScreen.style.backgroundColor = 'black'
            if (numbers[varikierros] === 1) {
                varikierros += 1
                score = pisteet(kierros);
            } else {
                roh()
            }
            break;
        case keybindings[1]:
            gameButtonTwo.style.backgroundColor = ''
            colorScreen.style.backgroundColor = 'black'
            if (numbers[varikierros] === 2) {
                varikierros += 1
                score = pisteet(kierros)
            } else {
                roh()
            }
            break;
        case keybindings[2]:
            gameButtonThree.style.backgroundColor = ''
            colorScreen.style.backgroundColor = 'black'
            if (numbers[varikierros] === 3) {
                varikierros += 1
                score = pisteet(kierros)
            } else {
                roh()
            
            }
            break;
        case keybindings[3]:
            gameButtonFour.style.backgroundColor = ''
            colorScreen.style.backgroundColor = 'black'
            if (numbers[varikierros] === 4) {
                varikierros += 1
                score = pisteet(kierros)
            } else {
                roh()
            }
            break;
        case keybindings[4]:
            gameButtonFive.style.backgroundColor = ''
            colorScreen.style.backgroundColor = 'black'
            if (numbers[varikierros] === 5) {
                varikierros += 1
                score = pisteet(kierros)
            } else {
                roh()
            }
            break;
        case keybindings[5]:
            gameButtonSix.style.backgroundColor = ''
            colorScreen.style.backgroundColor = 'black'
            if (numbers[varikierros] === 6) {
                varikierros += 1
                score = pisteet(kierros)
            } else {
                roh()
            }
        case "Enter":
            if (gameIsOn === false) {
                startGame(kuinkaMonta, kierros, aika)
            } else if(playerNumbers.length == numbers.length) {
                console.log("Kierros ohi!")
                kierros += 1
                aika -= 10
                startGame(kuinkaMonta, kierros, aika)
            } else if (gameIsOn === true) {
                console.log("Restarted!")
                kierros = 1
                aika = 1000
                startGame(kuinkaMonta, kierros, aika)
            } else {
                startGame(kuinkaMonta, kierros, aika)
            }
    }
})

//startGame funktion sisällä. kuinkaMonta + kierros on värien määrä joka näytetään.
function startRound (kuinkaMonta, kierros) {
    //Vaihtaa väriä raja-muuttujan arvon mukaan, jotta määrä voi kasvaa kierrosten noustessa
    kuinkaMonta += kierros
    let i = 0;

    //Tekee kierrosten verran värejä, sekunnin välein
    const pelaaPeli = setInterval(function() {
        console.log(`Kierros ${kierros}`)
        num = randomNumero();
        naytaVari(num)
        numbers.push(num)
        i++;
        console.log(i)
        console.log(kuinkaMonta)
        if (i >= kuinkaMonta) {
            clearInterval(pelaaPeli);
            return;
        }}, 1000)

    }

//Näyttää annetut pisteet ja palauttaa pisteet että se tallennetaan
function pisteet(kierros) {
    score += 30 * kierros
    let naytascore = ("000" + score).slice(-5)
    scoreDisplay.textContent = `SCORE: ${naytascore}`
    return score;
}

//Aloittaa pelin ja muuttaa gameIsOn todeksi, kun peli käynnistetään
function startGame(kuinkaMonta, kierros, aika) {
    if (gameIsOn === false) {
        gameIsOn = true
    }
    startRound(kuinkaMonta, kierros, aika);
}

function restart() {
    kierros = 1;

}
// Määritellään muuttujia
const colorScreen = document.getElementById("colorChangingBox");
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
let win = true;
let done = true;
let gameIsOn = false

