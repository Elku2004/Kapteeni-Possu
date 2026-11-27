let painallus = document.querySelector("#possukuva");
let tallennus = localStorage.getItem("määrä");
let numero = tallennus;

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
    
});
/*
 if (numero == 700) {
        let testi = document.querySelector("#klikkausmaara").innerHTML = "<p id='klikkausmaara1'></p>";
        let klikkausmaara = document.querySelector("#klikkausmaara").innerHTML = (numero);

    }
*/
