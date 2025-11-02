import pandas as pd
from sklearn.linear_model import LinearRegression
import joblib

# Sample dataset
data = pd.DataFrame({
    'distance': [5, 10, 15, 20, 25],
    'car_type': [1, 2, 3, 4, 5],   # Coded car types: 1 = small, 5 = premium
    'fare': [80, 140, 200, 260, 320]  # Example fare values
})

# Features (X) and Target (y)
X = data[['distance', 'car_type']]
y = data['fare']

# Train the model
model = LinearRegression()
model.fit(X, y)

# Save the trained model to a file
joblib.dump(model, 'fare_model.pkl')
