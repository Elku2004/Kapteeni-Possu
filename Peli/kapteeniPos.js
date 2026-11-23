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
    const playerNumbers = [];
    let num = 0;
    let x = 1;
    let raja = 4;
    const numbers = [];    
    colorScreen.style.backgroundColor = 'black'
    for (let i = 1; i <= raja; i++) {
        num = randomNumero();
        naytaVari(num);
        numbers.push(num);
        await sleep(500)
    }
    console.log(numbers)
    }

const colorScreen = document.getElementById("colorChangingBox");

startGame();
