from flask import Flask, render_template, jsonify
import pandas as pd
import os

app = Flask(__name__)

DATA_FOLDER = os.path.join(os.path.dirname(__file__), 'data')

def load_csv(filename):
    path = os.path.join(DATA_FOLDER, filename)
    df = pd.read_csv(path, sep=';', decimal=',')
    return df

@app.route('/')
def accueil():
    return render_template('accueil.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/donnees')
def donnees():
    return render_template('donnees.html')

@app.route('/carte')
def carte():
    return render_template('carte.html')

@app.route('/carte_stat')
def statique():
    return render_template('carte_stat.html')


@app.route('/data/temperature')
def data_temperature():
    df = load_csv('Temperature.csv')
    return jsonify({'mois': df['Mois'].tolist(),
                    'diurne': df['Temperature_Diurne'].tolist(),
                    'nocturne': df['Temperature_Nocturne'].tolist()})

@app.route('/data/pluviometrie')
def data_pluviometrie():
    df = load_csv('Pluviometrie.csv')
    return jsonify({'mois': df['Mois'].tolist(),
                    'pluie': df['mm_par_jour'].tolist()})

@app.route('/data/humidite')
def data_humidite():
    df = load_csv('Humidite.csv')
    return jsonify({'mois': df['Mois'].tolist(),
                    'humidite': df['Pourcentage_humidite'].tolist()})

if __name__ == '__main__':
    app.run(debug=True)
