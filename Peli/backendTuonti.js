const top20 = document.querySelector("#top20"); /* Haetaan div top20*/
async function haeLeaderboard() {
    top20.innerHTML = ""; /* Tyhjennetään top20 sisältö, ettei vanhoja tietoja jää sinne muhimaan*/
    const response = await fetch("http://127.0.0.1:3000/leaderboard"); /* Tässä käynnistetään flaskin funktio, joka hakee top 20 parasta pelaajaa */
    const pelaajat = await response.json(); /* Promisesta muodostetaan json tietoa*/
    const lista = document.createElement("ol"); /* luodaan järjestettylista johon myöhemmin lisätään pelaajan scoret */

    /* alhalla on toivottavasti saatu jo 20 parhaan lista */
    for (let i = 0; i < pelaajat.length; i++) {
        const pelaaja = pelaajat[i];
        const rivi = document.createElement("li");
        rivi.textContent = pelaaja.name + " " + pelaaja.score + " pistettä";

        lista.appendChild(rivi);
    }
    top20.appendChild(lista);
    /* meillä on div joka on top20 tähän on for loopilla appendattu li elementteineen divin sisään top 20 parasta tulosta*/
}

 haeLeaderboard();