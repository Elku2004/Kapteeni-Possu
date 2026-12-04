const top20 = document.querySelector("#top20"); /* Haetaan div top20*/
async function haeLeaderboard() {
    const response = await fetch("/leaderboard"); /* Tässä käynnistetään flaskin funktio, joka hakee top 20 parasta pelaajaa */
    const pelaajat = await response.json(); /* Promisesta muodostetaan json tietoa*/
    const lista = document.createElement("ol"); /* luodaan järjestettylista johon myöhemmin lisätään pelaajan scoret */

    /* alhalla on toivottavasti saatu jo 20 parhaan lista */
    for (let i = 0; i < pelaajat.length; i++) {
        const pelaaja = pelaajat[i];
        const rivi = document.createElement("tr");
        const nimirivi = document.createElement("td");
        const pisterivi = document.createElement("td"); 
        nimirivi.textContent = pelaaja.name
        pisterivi.textContent = pelaaja.score
        rivi.appendChild(nimirivi)
        rivi.appendChild(pisterivi)
        top20.appendChild(rivi)
    }
    /* meillä on div joka on top20 tähän on for loopilla appendattu li elementteineen divin sisään top 20 parasta tulosta*/
}

 haeLeaderboard();
 
