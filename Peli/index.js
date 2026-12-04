let painallus = document.querySelector("#possukuva");
let tallennus = localStorage.getItem("määrä");
let numero = tallennus;

// indexBiisi soi vain etusivulla
const etusivu = window.location.pathname.endsWith("index.html");
//taustamusa
if (etusivu) {
    window.addEventListener("pointerdown", function () {
        indexBiisi();
    }, { once: true });
}


if (numero !== "Null" ) {
    numero = Number(tallennus);
} 
else { (numero = 0); 
}

painallus.addEventListener("click", () => {
    numero ++ 
    console.log(numero);
    localStorage.setItem("määrä", numero);
    let klikkausmaara = document.querySelector("#klikkausmaara").innerHTML = (numero);
    


if (numero >= 1000) {
    document.querySelector("#klikkausmaara").innerHTML =
        "<p id='klikkausmaara1'>" + numero + "</p>";
}

if (numero >= 1000) {
    document.querySelector("#possukuva").src = 'img/iso possu gold.png'
}

});


