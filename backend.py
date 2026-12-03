import json
from flask import Flask, request, jsonify
from flask_cors import CORS #cors auttaa selainta kommunokoimaan mikäli flaski ja live server toimii eri porteissa
# requetilla koitan vastaanottaa tietoja ja jsonify:lla koitan palauttaa js:lle json muodossa datan 

app = Flask(__name__)
CORS(app)
def hae_pisteet(pelaaja):
    return pelaaja["score"]


@app.route("/game", methods=["POST"])
def save_score():
    data = request.get_json()

    Nimi = data["name"]
    Pisteet = data["score"]

    pisteet = {
        "name": Nimi,
        "score": Pisteet
    }

    with open("leaderboard.json", "r") as file:
        leaderboard = json.load(file)
        
    leaderboard.append(pisteet)
    
    with open("leaderboard.json", "w") as file:
            json.dump(leaderboard, file, indent=4)

    return jsonify({"viesti": "Pisteet tallennettu :)"})


@app.route("/leaderboard", methods=["GET"])
def leaderboard():
    with open("leaderboard.json", "r") as file:
        leaderboard = json.load(file)
        leaderboard.sort(key=hae_pisteet, reverse=True)
        top20 = leaderboard[:20]
        return jsonify(top20)

if __name__ == '__main__':
    app.run(use_reloader=True, host='0.0.0.0', port=3000)
