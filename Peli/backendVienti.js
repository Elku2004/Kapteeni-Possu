const submitpainike = document.querySelector("#submitUserScore"); 
/* otetaan muuttujaan elementti josta käyttäjä klikkaa lähettääkseen scoreen liittyvän nimen*/

submitpainike.addEventListener("click", async function(evt) {
    evt.preventDefault();
    /* kun käyttäjä klikkaa lähetä niin sivun uudelleen lataus koitetaan estää*/
    const Nimi = document.querySelector("#nameInputSpot").value; /* otetaan muuttujaan käyttäjän syöttämä nimi*/
    const Pisteet = pisteet(score); /* otetaan piste muuttuja toiseen muuttujaan*/
    console.log(Nimi)
    if (Nimi == '') {
        window.location.reload()
    } else {
        const response = await fetch("/game", {
            /* Viedään flaskille muuttujien arvot json muodossa. Flaskin funktio tallentaa ne erilliseen json tiedostoon*/
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: Nimi,
                score: Pisteet
            })
            
        });
        window.location.reload()
    }
});

async function poistaYlimaaraiset() {
    const vastaus = await fetch("/game");
};
poistaYlimaaraiset();