# Kapteeni Possu on valmiina lentoon!

## Tietoa pelistä
Kapteeni Possu on selaimessa pelattava väri- ja muistipeli.
Itse Kapteeni Possu on lentokoneella lentämisestä haaveileva porsas, joka tarvitsee apua värien näkemiseen - porsaat eivät näe punaisen sävyjä kunnolla.

Peli seuraa YK:n kestävän kehityksen tavoitteita hyvä koulutus ja eriarvoisuuden vähentäminen - annetaan kaikille mahdollisuus opiskeluun ja autetaan heitä tarvittaessa!

## Miten pelata
Pelissä on kuusi nappulaa, jotka voi ohjelmoida sopiviksi näppäimiksi asetukset-sivulta. Värejä tulee näkyviin ruudulle. Tehtävänä on muistaa värien ilmestymisjärjestys ja toistaa ne näppäimiä painamalla. Virheistä vähennetään hieman aikaa, ja peli loppuu, kun aika loppuu.

Sivustolla on myös /about.html sivu, jolla kerrotaan suunnilleen samat asiat, kuin tässä tiedostossa.

## Teknologiat
- Main game - JS
  - lista värejä ja niiden randomisointi
    - listan pituus kasvaa kierrosten jälkeen
  - värien vaihto
  - user input
    - tarkistus, täsmääkö se värilistaan
  - aika
    - game over, kun aika loppuu
- Asetukset - JS
  - näppäinten uudelleenohjelmointi
  - äänentason säätö
- Leaderboard - JS, Python + Flask, JSON
  - user input nimelle
  - pisteiden tallennus
  - leaderboardin katselu
  - top 20 pisteytys

## Tekijät ja työnjako
Metropolia syksyn 2026 opiskelijat Elias L, Elias S, Elias T ja Asla

**Työnjako**
- JavaScript: Elias L, Elias S, Elias T, Asla
- Leaderboard ja serveritoiminto/backend: Elias S
- Asetukset ja musiikki: Elias T
- Graafinen suunnittelu: Asla