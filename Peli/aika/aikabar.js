"use strict";

const countdownelement = document.querySelector(".countdown");
const progressbarelement = document.querySelector(".progress");

let remainingTime = 30; // seconds
const totalTime = remainingTime;
const lowOnTime = 5; // seconds

function countdown() {
    if (remainingTime > 0) {
        // update countdown timer
        countdownelement.textContent = remainingTime;

        //update progress bad
        const progress = ((totalTime - remainingTime) / totalTime) * 100;
        progressbarelement.style.width = `${progress}`;

        remainingTime--;
        setTimeout(countdown, 1000);
    } else {
        //countdown finished
        <code>progressbarelement.style.width = "100%";
        countdownelement.textContent = "Time's over";</code>
    }
}

countdown();