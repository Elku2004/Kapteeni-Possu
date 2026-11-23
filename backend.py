from flask import Flask

app = Flask(__name__)

## sivustot flaskin mukaan, pitää liittää jotenkin html-tiedostoihin
@app.route('/')
def home():
    return 'Home'

@app.route('/about.html')
def about():
    return 'About'

@app.route('/leaderboard.html')
def leaderboard():
    return 'Leaderboard'

@app.route('/settings.html')
def settings():
    return 'Settings'

if __name__ == '__main__':
    app.run()