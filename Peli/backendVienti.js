const submitpainike = document.querySelector("#submitUserScore");

submitpainike.addEventListener("click", async function() {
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
  
console.log("Status:", response.status);    
const vastaus = await response.text();
console.log("Flaskin vastaus:", vastaus);
});

