const submitpainike = document.querySelector("#submitUserScore");

submitpainike.addEventListener("click", async function(evt) {
    evt.preventDefault();
    const Nimi = document.querySelector("#nameInputSpot").value;
    const Pisteet = score;

    const response = await fetch("http://127.0.0.1:3000/game", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: Nimi,
            score: Pisteet
        })
    });
  
const vastaus = await response.text();

});

