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
    let num = 0;
    let raja = 4;
    const numbers = []; 
    const playerNumbers = [];   
    colorScreen.style.backgroundColor = 'black'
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
    console.log(e.key)
    switch (e.key) {
        case keybindings[0]:
            gameButtonOne.style.backgroundColor = 'black'
            break;
        case keybindings[1]:
            gameButtonTwo.style.backgroundColor = 'black'
            break;
        case keybindings[2]:
            gameButtonThree.style.backgroundColor = 'black'
            break;
        case keybindings[3]:
            gameButtonFour.style.backgroundColor = 'black'
            break;
        case keybindings[4]:
            gameButtonFive.style.backgroundColor = 'black'
            break;
        case keybindings[5]:
            gameButtonSix.style.backgroundColor = 'black'
            break;
    }
})

addEventListener("keyup", (e) => {
    console.log(e.key)
    switch (e.key) {
        case keybindings[0]:
            gameButtonOne.style.backgroundColor = 'gray'
            break;
        case keybindings[1]:
            gameButtonTwo.style.backgroundColor = 'gray'
            break;
        case keybindings[2]:
            gameButtonThree.style.backgroundColor = 'gray'
            break;
        case keybindings[3]:
            gameButtonFour.style.backgroundColor = 'gray'
            break;
        case keybindings[4]:
            gameButtonFive.style.backgroundColor = 'gray'
            break;
        case keybindings[5]:
            gameButtonSix.style.backgroundColor = 'gray'
            break;
    }
})

const colorScreen = document.getElementById("colorChangingBox");

startGame();
