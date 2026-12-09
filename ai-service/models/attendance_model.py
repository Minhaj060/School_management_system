
import numpy as np
from sklearn.ensemble import IsolationForest


# Demo attendance dataset
# Each value represents attendance percentage
training_data = np.array([
    [95], [92], [90], [88], [85],
    [94], [91], [89], [87], [86],
    [93], [90], [88], [84], [82],
    [96], [89], [85], [83], [80]
])


# Create anomaly detection model
model = IsolationForest(
    contamination=0.15,
    random_state=42
)

model.fit(training_data)


def detect_attendance_anomaly(attendance):

    if not 0 <= attendance <= 100:
        raise ValueError("Attendance must be between 0 and 100")

    result = model.predict([[attendance]])

    if result[0] == -1:
        status = "Anomaly"
        message = "Unusually low attendance detected."
    else:
        status = "Normal"
        message = "Attendance pattern looks normal."

    return {
        "attendance": attendance,
        "status": status,
        "message": message
    }
