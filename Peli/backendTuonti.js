console.log("TOIMII!");
const top20 = document.querySelector("#top20");
async function haeLeaderboard() {
    console.log("Funktio käynnistyi!");
    top20.innerHTML = "";
    const response = await fetch("http://127.0.0.1:3000/leaderboard");
    const pelaajat = await response.json();
    console.log(pelaajat);
    const lista = document.createElement("ol");

    for (let i = 0; i < pelaajat.length; i++) {
        const pelaaja = pelaajat[i];
        const rivi = document.createElement("li");
        rivi.textContent = pelaaja.name + " " + pelaaja.score + " pistettä";

        lista.appendChild(rivi);
    }

    top20.appendChild(lista);
    console.log(top20.innerHTML);
}

 haeLeaderboard();