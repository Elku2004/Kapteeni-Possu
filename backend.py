import json
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS #cors auttaa selainta kommunokoimaan mikäli flaski ja live server toimii eri porteissa
# requetilla koitan vastaanottaa tietoja ja jsonify:lla koitan palauttaa js:lle json muodossa datan 

app = Flask(__name__)
CORS(app)

@app.route('/')
def game():
    return send_from_directory('Peli', 'game.html')

@app.route('/<path:filename>')
def static_files(filename):
    return send_from_directory('Peli', filename)

#funktiota hyödynnetään alahaalla pisteiden järjestykseen. 
def hae_pisteet(pelaaja):
    return pelaaja["score"]

# tässä flask ja fetch toimivat yhdessä. Eli fetch tuo tiedot ja tämä finktio käsittelee tietoja kuten score ja pelaan nimi
@app.route("/game", methods=["POST"])
def save_score():
    data = request.get_json()

    Nimi = data["name"]
    Pisteet = data["score"]

    pisteet = {
        "name": Nimi,
        "score": Pisteet
    }
# avataan json tiedosto 
    with open("leaderboard.json", "r") as file:
        leaderboard = json.load(file)
# listätään pisteet pythonissa listaan
    leaderboard.append(pisteet)
# heitetään päivitetty lista takaisin
    with open("leaderboard.json", "w") as file:
        json.dump(leaderboard, file, indent=4)

# tässä leaderboard metodilla get vie top 20 parasta pistettä yhdistettynä nimeen. Avataan json tiedosto ja järjestetään pisteiden mukaan ja palautetaan
# listasta 20 ensimmäistä tulosta sillä ne on jo isoimmasta pienimpään. Eli fetch koittaa hakea. Funktio täällä käynnistyy ja palauttaa top 20
@app.route("/leaderboard", methods=["GET"])
def leaderboard():
    with open("leaderboard.json", "r") as file:
        leaderboard = json.load(file)
        leaderboard.sort(key=hae_pisteet, reverse=True)
        top20 = leaderboard[:20]
        del top20[20:]
        with open("leaderboard.json", "w") as file:
            json.dump(top20, file, indent=4)

        return jsonify(top20)

@app.route("/game", methods=["GET"])
def poistalista():  
    with open("leaderboard.json", "r") as file:
            leaderboard = json.load(file)
            leaderboard.sort(key=hae_pisteet, reverse=True)
            top20 = leaderboard[:20]
            del top20[20:]
            with open("leaderboard.json", "w") as file:
                json.dump(top20, file, indent=4)
    
            return jsonify(top20)


if __name__ == '__main__':
    app.run(use_reloader=True, host='0.0.0.0', port=3000)
