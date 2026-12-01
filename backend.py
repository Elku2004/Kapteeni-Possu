

app = Flask(__name__)

## sivustot flaskin mukaan, pitää liittää jotenkin html-tiedostoihin


@app.route('/leaderboard.html')
def leaderboard():

    return 'Leaderboard'

@app.route('/settings.html')
def settings():
    return 'Settings'

@app.route('/about.html')
def about():
    return 'About'

@app.route('/')
def home():
    return 'Home'

if __name__ == '__main__':
    app.run(host="0.0.0.0",)