const submitpainike = document.querySelector("#submitUserScore");

submitpainike.addEventListener("click", async function() {
    const Nimi = document.querySelector("#nameInputSpot").value;
    const Pisteet = score;

    const response = await fetch("/game", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: Nimi,
            score: Pisteet
        })
    });
    const data = await response.json();
    console.log(data);

});
