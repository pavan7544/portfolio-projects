from flask import Flask, request, jsonify
import joblib
import numpy as np
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allows access from your frontend

model = joblib.load('fare_model.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    distance = data['distance']
    car_type = data['car_type']
    prediction = model.predict([[distance, car_type]])
    return jsonify({'fare': round(prediction[0], 10)})

if __name__ == '__main__':
    app.run(debug=True)
