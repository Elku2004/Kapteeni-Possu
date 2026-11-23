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

function startGame () {
    const playerNumbers = [];
    let number = 0;
    let x = 1;
    let raja = 4;    
    colorScreen.style.backgroundColor = 'black'
    let numbers = setInterval(function(){
        console.log(`kierros ${x}`)
        number = randomNumero();
        naytaVari(number);
        numbers.push(number);
        console.log(numbers);
        if (x == raja) {
            clearInterval(montaKertaa);
            return numbers
        }
        x += 1
        }, 500)
    }
    console.log(numbers);
const colorScreen = document.getElementById("colorChangingBox");

startGame();
