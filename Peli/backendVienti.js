const submitpainike = document.querySelector("#submitUserScore"); 
/* otetaan muuttujaan elementti josta käyttäjä klikkaa lähettääkseen scoreen liittyvän nimen*/

submitpainike.addEventListener("click", async function(evt) {
    evt.preventDefault();
    /* kun käyttäjä klikkaa lähetä niin sivun uudelleen lataus koitetaan estää*/
    const Nimi = document.querySelector("#nameInputSpot").value; /* otetaan muuttujaan käyttäjän syöttämä nimi*/
    const Pisteet = score; /* otetaan piste muuttuja toiseen muuttujaan*/

    const response = await fetch("http://127.0.0.1:3000/game", {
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
  
});

