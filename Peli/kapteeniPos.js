"use strict";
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

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


async function startGame () {
    colorScreen.style.backgroundColor = 'black'
    raja += kierros
    //Vaihtaa väriä raja-muuttujan arvon mukaan, jotta määrä voi kasvaa kierrosten noustessa
    for (let i = 1; i <= raja; i++) {
        num = randomNumero();
        naytaVari(num);
        numbers.push(num);
        await sleep(500)
    }
    console.log(numbers)
    }



const gameButtonOne = document.getElementById("gameButtonOne")
const gameButtonTwo = document.getElementById("gameButtonTwo")
const gameButtonThree = document.getElementById("gameButtonThree")
const gameButtonFour = document.getElementById("gameButtonFour")
const gameButtonFive = document.getElementById("gameButtonFive")
const gameButtonSix = document.getElementById("gameButtonSix")

const keybindings = lataa();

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

addEventListener("keyup", (e) => {
    switch (e.key) {
        case keybindings[0]:
            gameButtonOne.style.backgroundColor = ''
            colorScreen.style.backgroundColor = 'black'
            if (numbers[varikierros] === 1) {
                varikierros += 1
            } else {
                peliOhiSound()
                alert("Hävisit")
            }
            break;
        case keybindings[1]:
            gameButtonTwo.style.backgroundColor = ''
            colorScreen.style.backgroundColor = 'black'
            if (numbers[varikierros] === 2) {
                varikierros += 1
            } else {
                peliOhiSound()
                alert("Hävisit")
            }
            break;
        case keybindings[2]:
            gameButtonThree.style.backgroundColor = ''
            colorScreen.style.backgroundColor = 'black'
            if (numbers[varikierros] === 3) {
                varikierros += 1
            } else {
                peliOhiSound()
                alert("Hävisit")
            
            }
            break;
        case keybindings[3]:
            gameButtonFour.style.backgroundColor = ''
            colorScreen.style.backgroundColor = 'black'
            if (numbers[varikierros] === 4) {
                varikierros += 1
            } else {
                peliOhiSound()
                alert("Hävisit")
            }
            break;
        case keybindings[4]:
            gameButtonFive.style.backgroundColor = ''
            colorScreen.style.backgroundColor = 'black'
            if (numbers[varikierros] === 5) {
                varikierros += 1
            } else {
                peliOhiSound()
                alert("Hävisit")
            }
            break;
        case keybindings[5]:
            gameButtonSix.style.backgroundColor = ''
            colorScreen.style.backgroundColor = 'black'
            if (numbers[varikierros] === 6) {
                varikierros += 1
            } else {
                peliOhiSound()
                alert("Hävisit")
            }
    }
})

const colorScreen = document.getElementById("colorChangingBox");
let num = 0;
let kierros = 1;
let varikierros = 0;
let raja = 3;
const numbers = []; 
const playerNumbers = [];

startGame();

